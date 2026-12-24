import type { Random } from "../random";
import { area, type Case, fromCases, slope, solve } from "../tools";
import type { Idea, LessonCoach, Level, Made, Mistake } from "../types";
import { an, BOLTZMANN, capital, CHARGE, G_EARTH as g, num, PEOPLE, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "nothing-happens", habit: "everyday", name: "Neutral, so nothing happens",
    thinking: "The thing is neutral, and no charge passes through it. Electricians wrap wires in such stuff so that nothing happens. So it seems that it has no part in the story, or that nothing about it can show.",
    why: [
      "Comb dry hair and hold the comb over crumbs of paper. They jump, though paper is neutral and an insulator. Something in the paper does answer the comb.",
      "One cubic centimeter of plastic holds about 50,000 coulombs of plus and just as much minus. They cannot leave their atoms, but they can shift a little. With so much charge even a tiny shift leaves a layer on the faces that you can measure, and that layer has a field of its own.",
    ],
    fix: "Read \"insulator\" as \"the charges stay at home\", not as \"the charges do not react\". Ask which way they shift.",
    always: "Neutral means that plus and minus balance. Ask which way each one shifts.",
  },
  {
    id: "polarized-is-charged", habit: "change", name: "Took polarized for charged",
    thinking: "Polarized sounds like charged. The field pulls at every atom, and P is an arrow with a plus end. So it seems that charge must sit wherever there is a P, with plus wherever the arrow points.",
    why: [
      "Print a page full of plus signs, and a page full of minus signs on clear film. Lay one on the other and shift the film by a millimeter. In the middle every plus still has a minus beside it. Only along two edges does something stick out.",
      "So a P alone leaves no charge behind. A change of P does: at a face, where it ends, or inside, where it grows or fades from place to place.",
    ],
    fix: "Do not ask how large P is at a place. Ask whether as much goes out on one side as comes in on the other.",
    always: "Net charge shows only where P ends or changes.",
  },
  {
    id: "wrong-thing-fixed", habit: "limits", name: "Held the wrong thing fixed",
    thinking: "κ was the right number, and a rule for it came to mind at once. But there are two rules, one for a steady charge and one for a steady voltage, and in a text the two cases look nearly alike.",
    why: [
      "Think of a tub that suddenly gets three times as wide. If no water can come in, the level falls to a third. If a tap keeps the level where it was, water runs in until there is three times as much. One tub, two different endings.",
      "A battery is such a tap. It keeps the voltage and sends whatever charge is needed. Cut the wires, and the charge has nowhere to go. Then the voltage has to give way.",
    ],
    fix: "Say first what cannot change. Battery connected: the voltage. Wires cut: the charge. Parts side by side share one voltage, layers one behind the other share one charge.",
    always: "First question: is the battery still connected?",
  },
  {
    id: "upside-down", habit: "sums", name: "Put it the wrong way around",
    thinking: "You had the right pieces, but they went together the wrong way: multiplied where the physics divides, added where it multiplies, or with plus and minus in each other's place. That happens easily with a rule that is remembered and not pictured.",
    why: [
      "Take an extreme case, a filling with κ = 1,000. It covers up nearly all the charge on the plates, so field, voltage and force must almost vanish. If your way makes them a thousand times larger, it is turned over.",
      "The other end is empty space, with κ = 1. There every rule must change nothing at all. For a direction, ask what a plus charge would do: it moves along the field, so plus shows where the field comes out.",
    ],
    fix: "Before you calculate, say in words which one must come out larger. A filling weakens the field and raises the capacitance.",
    always: "Try κ = 1,000 in your head. Does the answer move the right way?",
  },
  {
    id: "part-left-out", habit: "part", name: "Counted only a part",
    thinking: "One part of the setup stands out, and you worked with that one. The rest is easy to miss, because it is only mentioned in passing: the air beside the slab, the second layer, or one of the numbers that has to be multiplied in.",
    why: [
      "Climb a staircase in which some steps are high and some are low. To know how high you have come, you need every step, the low ones too. The voltage across a gap is such a climb: each millimeter brings its piece, whatever it is filled with.",
      "Then a test. Make the part that you counted very thin or very small. It cannot matter as much as before. If your way still gives the same answer, something is missing.",
    ],
    fix: "Go from one plate to the other and name everything on the way. Then count every piece once.",
    always: "Walk from plate to plate and name every layer.",
  },
  {
    id: "glass-like-metal", habit: "limits", name: "Treated the insulator like metal",
    thinking: "In metal, charges move until no field is left inside, or until they have spread out. An insulator in a field gets charged faces too, so it is tempting to say that all of this happens there as well.",
    why: [
      "In metal nothing holds the charges back, so they go on until the field is gone. In glass every electron sits on a spring. Take away the last bit of field, and the springs would pull everything back. Then the layers that canceled the field would be gone too.",
      "Measurements say the same. A gap filled with window glass still has a seventh of its voltage. If the field were zero, there would be no voltage at all.",
    ],
    fix: "For an insulator the field is divided by κ and never becomes zero. Its charges shift, but they stay with their atoms.",
    always: "In metal no field is left. In an insulator there is always some.",
  },
  {
    id: "chi-for-kappa", habit: "names", name: "Mixed up κ and κ − 1",
    thinking: "Two numbers describe one material, and they differ only by 1. χ compares the covered charge with what is left over. κ compares the whole charge with what is left over. It is easy to put in the neighbor.",
    why: [
      "Test it with nothing at all. Empty space has no layers, so its χ is 0. But empty plates still hold charge, so its κ is 1. That 1 is the space itself, and it is there with or without glass.",
      "Take air. Its κ is 1.0006 and its χ is 0.0006. Swap them, and you are wrong by more than a thousand times.",
    ],
    fix: "For everything together use κ. For what the material alone adds use κ − 1.",
    always: "The whole effect goes with κ, the material's own share with κ − 1.",
  },
  {
    id: "whole-field-shrinks", habit: "direction", name: "Weakened the wrong part of the field",
    thinking: "\"In glass the field is κ times weaker.\" That was true for the slab between the plates, so you divided the whole field by κ, or the part that runs along the surface.",
    why: [
      "Between the plates the field went straight through the faces of the slab. There a layer of charge lies across its way and covers up a part of it. A field that runs along a face meets no such layer, because nothing sticks out there.",
      "Suppose it did get weaker along the face. Then carry a charge one step along the surface in the air, where the field helps you more, and one step back inside the glass, where it holds you less. Every round would give you energy for nothing.",
    ],
    fix: "Cut the field into two arrows, one straight through the surface and one along it. Only the first is divided by κ.",
    always: "Straight through the face: divide by κ. Along the face: leave it.",
  },
  {
    id: "bends-like-light", habit: "names", name: "Bent it like a ray of light",
    thinking: "Light that goes from air into glass stands up straighter, closer to going straight through. A field line is also a slanted line that enters glass, so it seems that it should do the same.",
    why: [
      "A ray is the path of a wave, and it bends because the wave runs slower in glass. A field that stands still does not run anywhere. Its lines are only a drawing of which way a charge would be pulled.",
      "Follow one line with numbers. 700 straight through and 100 along the surface become 100 and 100 in window glass. In the air it leaned by 8 degrees, and in the glass by 45. It leaned over. It did not stand up.",
    ],
    fix: "Leave the rule for rays with the rays. Work out the two parts of the field and put them together again.",
    always: "Field lines lean over in glass, light rays stand up.",
  },
  {
    id: "two-cloaks", habit: "viewpoint", name: "Counted κ twice",
    thinking: "There are two charges, and each of them has a cloak of polarized liquid around it. So it seems only fair that each one brings its own factor of κ.",
    why: [
      "Ask what one of them feels. Ball B sits in the field of ball A, and that field has been weakened once, by the cloak of A. The cloak of B lies evenly around B itself and pulls at it from all sides alike, so it adds nothing.",
      "The work tells the same. To bring B closer costs its charge times the voltage that A has made there. In that voltage κ stands once, and the force is only how this work changes from step to step.",
    ],
    fix: "Take one charge as the maker of the field and the other as the one that feels it. Divide that field by κ, once.",
    always: "One field, one force, one κ.",
  },
  {
    id: "powers-of-ten", habit: "units", name: "Lost a power of ten",
    thinking: "Your way was right. But the numbers come in centimeters and millimeters, in micro, nano and pico, and one of them went into the formula as it stood, or a power of ten was miscounted.",
    why: [
      "Areas are the worst trap. A tile of 1 cm by 1 cm fits 100 times along each edge of a square meter. So it takes 10,000 of them to cover it, and not 100.",
      "Or take a capacitance that grows by 10 pF for every centimeter. For every meter that is 100 times as much. If the centimeter stays in the sum, the force comes out a hundred times too small.",
    ],
    fix: "Turn everything into meters, square meters, volts and coulombs first. Add up the powers of ten in a line of their own.",
    always: "Meters, square meters and coulombs first, the formula second.",
  },
  {
    id: "sign-decides", habit: "direction", name: "Let the sign decide the pull",
    thinking: "Between two charges the sign decides: like ones push, unlike ones pull. So with something neutral it also seems that a push is possible, or that all must turn around, or stop, when the other sign comes near.",
    why: [
      "The paper has no sign of its own to begin with. It takes its two ends from whatever comes near. Bring minus, and its plus shifts closer. Bring plus, and its minus shifts closer. The near side is always the opposite kind, and near counts for more than far.",
      "Try it. A plastic comb that went through hair is minus. A glass rod rubbed with silk is plus. Both lift the same crumbs of paper.",
    ],
    fix: "When the charge changes its sign, the shift in the neutral thing changes too. Two changes cancel, and the pull stays a pull.",
    always: "The near side is always the opposite kind, whatever the sign.",
  },
  {
    id: "strong-is-enough", habit: "cause", name: "A strong field is enough",
    thinking: "A strong field pulls hard. For a single charge that is right, and it does not matter whether the field is even. So something neutral, with its two ends, should also be pulled hard where the field is strong.",
    why: [
      "Put a speck between two wide plates with a thousand volts across them. Its plus end is pulled one way, and its minus end just as hard the other way. It is a tug of war between equal teams: the rope is tight, and nobody moves.",
      "Something is left over only if one end stands in a stronger place than the other. That is why crumbs jump to the edges and teeth of a comb, where the field changes quickly.",
    ],
    fix: "Ask for two things: how strong the field is, and how fast it changes from one end of the thing to the other. Without a change there is no pull.",
    always: "Not only how strong. Ask how uneven the field is.",
  },
  {
    id: "grows-evenly", habit: "scaling", name: "Let it grow evenly",
    thinking: "Twice as much of one thing, twice as much of the other. Charge and voltage do go together like that, so it is natural to go on in the same way. But here something enters more than once.",
    why: [
      "Take the pull on a slab. Twice the voltage puts twice the charge on the plates, and it also shifts twice as much charge in the slab. Twice the charge pulls at twice the charge, and that makes four times the force.",
      "Distance is the same story. Twice as far from a small charge, its field is spread over a ball with four times the skin, so it is four times weaker.",
    ],
    fix: "Find the square or the root in the rule before you scale anything.",
    always: "Count how often the changed thing enters, and multiply that many times.",
  },
  {
    id: "half-forgotten", habit: "part", name: "Forgot the half",
    thinking: "Each coulomb costs V joules, so charge times voltage seems to be the energy, and all of it seems to go to one place. For the battery that is right: it does pay the full price.",
    why: [
      "The first bit of charge on empty plates costs nothing, for there is no voltage yet to work against. Only the last bit costs the full V. On average it is half. In the same way the bricks of a tower are lifted, on average, only half its height.",
      "With a slab it is similar. Of what the battery pays while the slab goes in, half stays in the plates as stored energy, and half does the pulling. If the slab got all of it, nothing would be left to fill the plates.",
    ],
    fix: "Write down who pays, what is stored and what does work. The three must balance.",
    always: "The battery pays Q V. Only half goes into the store.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Gave a number from the middle",
    thinking: "What you worked out is true, and you need it on the way, or it belongs right beside the thing that was asked. After the work that it took, it feels like the answer.",
    why: [
      "Take plates that hold 10 units, and κ = 5. You divide and find 2. That is correct: 2 is what is left over to make the field. But if the question is how much the glass covers up, the answer is the other 8.",
      "Names help here. Left over, covered up, added by the battery, there in all: these are four different charges, though all are in coulombs. So even the unit does not warn you.",
    ],
    fix: "Before you answer, say what your number is in a full sentence. Then compare it with the last sentence of the question.",
    always: "Give your number its name, then read the question once more.",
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
  const text = (v: number) => (s.unit === "°" ? `${num(v)}°` : s.unit === "times" && v === 1 ? "It does not change" : `${num(v).replace(/^10⁻/, "1 × 10⁻")} ${s.unit}`.trim());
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
    spot: "The gap between two plates is filled, all of it or a part, with plastic, glass or metal. You want the charge, the voltage or the capacitance.",
    teach: [
      "Think of the voltage as the height of a staircase that leads from one plate to the other. In an empty gap every millimeter is a step of the same height. In metal there are no steps, only a level landing. In glass there are steps again, but each one is κ times lower.",
      "Take a gap of 10 mm with 10 volts for every millimeter. Empty, that makes 100 V. With 4 mm of metal, 6 mm of steps are left: 60 V. With 4 mm of plastic for which κ is 4, you climb 6 × 10 and then 4 × 2.5, so 70 V. With the plastic all the way, it is 25 V.",
      "In all four cases the plates kept their charge, because no wire led anywhere. With a battery it goes the other way around. The battery insists on its 100 volts. So if the steps get lower, it sends more charge until the staircase is as high as before. For a gap that is completely filled, that takes κ times the charge.",
      "Either way there is more charge for each volt. That is what a larger capacitance means.",
    ],
    see: {
      demo: { plot: "slabvoltage" },
      guess: "The slab is 6 mm thick with κ = 4, and the plates have 55 volts. Now make κ twice as large, 8. Will the voltage fall to half? Guess first, then move the slider.",
      saw: "It falls only to 47.5 volts. The 4 mm of air keep their 40 volts, whatever the slab is made of. Only the piece inside the slab was halved, from 15 to 7.5. Now make the slab 10 mm thick, and going from κ = 4 to κ = 8 does halve the voltage.",
    },
    plan: [
      "Ask what cannot change: the voltage if a battery is connected, the charge if it is not.",
      "Go from plate to plate and name the layers: air, slab, metal.",
      "In air take the old field, in a filling divide it by κ, in metal take nothing.",
      "Field times thickness for each layer, and add.",
      "Check: a filling must bring more charge for each volt, never less.",
    ],
    say: {
      ask: "No charge can pass through glass. How can glass help two plates to hold more charge?",
      points: ["The field shifts the charges in the glass a little", "Layers of charge show on its two faces", "They cover up a part of the charge on the plates, so field and voltage are weaker", "Less voltage for the same charge means room for more"],
      model: "The charges in the glass cannot leave, but they shift a little. So next to the plus plate the glass shows a layer of minus, and next to the minus plate a layer of plus. These layers cover up most of the charge on the plates. The field gets weaker and the voltage lower, though the plates hold as much as before. So a battery can put more on until the voltage is back.",
    },
    step: "A number for each material",
    before: { lesson: "dipoles", what: "two plates that face each other, the field between them, and Q = C V" },
    make: (r, level): Made | null => {
      const who = r.pick(PEOPLE), [stuff, k] = r.pick(STUFF);
      if (level === 1) {
        const kind = r.int(0, 3), unit = r.pick(["nC", "µC"]), a = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30, 40, 50]), volts = r.pick([6, 9, 12, 24, 48]);
        if (kind === 0) return sum(r, {
          q: `A capacitor hangs on a ${volts} V battery and holds ${a} ${unit}. ${who} fills its whole gap with ${stuff}, for which κ is ${k}, and leaves the battery connected. How much charge does it hold now?`,
          unit, v: k * a, why: `The battery keeps the ${volts} V, and for each volt the filled plates hold ${k} times as much: ${k} × ${a} = ${num(k * a)} ${unit}.`,
          miss: [
            [a / k, "wrong-thing-fixed", "You divided by κ. That is what the voltage does when no battery is there. Here the battery holds the voltage, and charge flows in.", `${a} / ${k} = ${num(a / k)} ${unit}`],
            [a, "nothing-happens", `The ${stuff} brings no charge, that is right. But its two layers weaken the field, and the battery answers by sending more.`, `Still ${a} ${unit}`],
            [(k - 1) * a, "stopped-early", `That is what flows in through the wires. The ${a} ${unit} from before are still there.`, `(${k} − 1) × ${a} = ${num((k - 1) * a)} ${unit}`],
            [(k + 1) * a, "chi-for-kappa", "κ already counts everything, the empty space too. Nothing has to be added to it.", `(${k} + 1) × ${a} = ${num((k + 1) * a)} ${unit}`],
          ],
          hint: "The battery stays, so the voltage stays. κ tells you how many times as much charge there is for each volt.",
          sol: [`The battery is still connected, so the voltage stays at ${volts} V.`, `Filled with ${stuff}, the plates hold ${k} times as much charge for each volt.`, `So the charge is ${k} × ${a} = ${num(k * a)} ${unit}.`],
          sense: `The additional ${num((k - 1) * a)} ${unit} came out of the battery, and none of it out of the ${stuff}.`,
          // The filling covers up a part of whatever is on the plates. What is left uncovered must be as much as before.
          proof: () => solve((q) => q - layer(q, k) - a, a, 20 * a),
        });
        if (kind === 1) {
          const V = k * a;
          return sum(r, {
            q: `Two plates are charged to ${num(V)} V and then cut off from the battery. ${who} fills the whole gap with ${stuff}, for which κ is ${k}. What is the voltage now?`,
            unit: "V", v: a, why: `The charge cannot leave, and the field between the plates is ${k} times weaker. So the voltage is ${num(V)} / ${k} = ${a} V.`,
            miss: [
              [k * V, "wrong-thing-fixed", "Something does get κ times larger when a battery holds the voltage, and that is the charge. Here the charge is stuck, and the voltage falls.", `${k} × ${num(V)} = ${num(k * V)} V`],
              [V, "nothing-happens", `The charge on the plates has not changed, that is true. But the layers on the ${stuff} cover up a part of it, and so the field is weaker.`, `Still ${num(V)} V`],
              [V / (k - 1), "chi-for-kappa", "You divided by κ − 1. That number is about the material alone. The field goes down by the whole κ.", `${num(V)} / (${k} − 1) = ${num(V / (k - 1))} V`],
              [V - a, "stopped-early", "That is how much the voltage has dropped. The question is what is left.", `${num(V)} − ${a} = ${num(V - a)} V`],
            ],
            hint: "No battery, so the charge on the plates stays. What happens to the field between them?",
            sol: ["The plates are cut off, so their charge stays the same.", `The filling makes the field ${k} times weaker, everywhere in the gap.`, `The voltage is field times gap, so it is ${k} times lower: ${num(V)} / ${k} = ${a} V.`],
            sense: "Pull the filling out again, and the old voltage is back. No charge was lost.",
            proof: () => area(() => (V / 5) * left(k), 0, 5),
          });
        }
        const cut = kind === 2, low = a, high = k * low, [thing, start, end] = cut ? ["plates that are charged and cut off", `the voltage falls from ${num(high)} V to ${low} V`, "V"] : ["plates that stay on a battery", `the charge on them grows from ${low} ${unit} to ${num(high)} ${unit}`, unit];
        const [test, sample] = r.pick(SAMPLES.filter(([, , least, most]) => k >= least && k <= most));
        return sum(r, {
          q: `${who} tests ${test}. When it fills the whole gap between two ${thing}, ${start}. What is κ of the ${sample}?`,
          unit: "", v: k, why: `${cut ? "With the charge stuck, the voltage falls by the factor κ" : "At a steady voltage, the charge grows by the factor κ"}: ${num(high)} / ${low} = ${k}.`,
          miss: [
            [low / high, "upside-down", "A filling cannot have a κ below 1. That would mean that it makes the field stronger. Turn the fraction around.", `${low} / ${br(high)} = ${num(low / high)}`],
            [k - 1, "chi-for-kappa", "That is χ, the part that the material adds. κ also counts the empty space, which would be there without it.", `(${num(high)} − ${low}) / ${low} = ${num(k - 1)}`],
            [k + 1, "chi-for-kappa", "The 1 for the empty space is already in this ratio. You added it twice.", `${num(high)} / ${low} + 1 = ${num(k + 1)}`],
            [high - low, "stopped-early", `That is the difference in ${end}. κ says how many times, not how much more.`, `${num(high)} − ${low} = ${num(high - low)}`],
          ],
          hint: cut ? "The charge is the same before and after. How many times lower is the voltage?" : "The voltage is the same before and after. How many times larger is the charge?",
          sol: [cut ? "The plates are cut off, so the charge is the same and the voltage falls by the factor κ." : "The battery holds the voltage, so the charge grows by the factor κ.", `κ = ${num(high)} / ${low} = ${k}.`],
          sense: "κ is never below 1, because empty space itself has κ = 1.",
          proof: () => solve((x) => left(x) - low / high, 1.0001, 50),
        });
      }
      if (level === 2) {
        const kind = r.int(0, 3);
        if (kind === 0) {
          const d = r.pick([4, 5, 6, 8, 10, 12, 20]), b = r.pick([1, 2, 3, 4, 5, 6, 8, 12, 15].filter((x) => x < d)), per = r.pick([5, 10, 15, 20, 25, 50, 100]), V = d * per, now = (d - b) * per, metal = r.pick(["copper", "aluminum", "brass", "steel"]);
          if (r.chance(0.5)) return sum(r, {
            q: `Plates ${d} mm apart are charged to ${num(V)} V and disconnected. ${who} slides in ${an(metal)} sheet ${b} mm thick that touches neither of them. What is the voltage now?`,
            unit: "V", v: now, why: `There are ${per} volts for each millimeter of air, and the air that is left is ${d - b} mm thick: ${d - b} × ${per} = ${num(now)} V.`,
            miss: [
              [b * per, "stopped-early", "That is the voltage of the millimeters that now are metal. It is the part that has gone.", `${b} × ${per} = ${num(b * per)} V`],
              [V, "nothing-happens", "The sheet is neutral and touches nothing. But its charges move to its two faces and wipe out the field inside it.", `Still ${num(V)} V`],
              [(V * d) / (d - b), "upside-down", "The voltage cannot rise. A part of the way has lost its field, so less is left to add up.", `${num(V)} × ${d} / ${d - b} = ${num((V * d) / (d - b))} V`],
            ],
            hint: "How many volts were there for each millimeter? In how many millimeters is there still a field?",
            sol: [`Without the sheet there are ${num(V)} / ${d} = ${per} volts for each millimeter.`, "No charge can leave the plates, so in the air the field stays as it was.", "Inside metal there is no field, and so no voltage.", `The air that is left is ${d} − ${b} = ${d - b} mm thick, and ${d - b} × ${per} = ${num(now)} V.`],
            sense: "It does not matter where in the gap the sheet is. Only how much air is left counts.",
            proof: () => area((x) => (x < b ? 0 : per), 0, d),
          });
          return sum(r, {
            q: `Two plates are ${d} mm apart. ${who} hangs ${an(metal)} sheet ${b} mm thick between them that touches neither one. By which factor does their capacitance grow?`,
            unit: "times", v: d / (d - b), why: `For the same charge there is a field in only ${d - b} of the ${d} mm, so the voltage falls to ${d - b}/${d}, and the capacitance grows by ${d}/${d - b} = ${num(d / (d - b))}.`,
            miss: [
              [(d - b) / d, "upside-down", "That is the factor for the voltage, which falls. The capacitance is charge divided by voltage, so it grows.", `(${d} − ${b}) / ${d} = ${num((d - b) / d)}`],
              [d / b, "part-left-out", `You divided by the thickness of the metal. What counts is the air that is left, ${d - b} mm. A very thin sheet must hardly change anything.`, `${d} / ${b} = ${num(d / b)}`],
              [1, "nothing-happens", "No charge crosses the gap, that is right. But inside the sheet the field is gone, and that lowers the voltage.", "As much as before"],
            ],
            hint: "Put the same charge on the plates with and without the sheet. How does the voltage change?",
            sol: ["Put some charge on the plates and leave it there. In the air the field is the same with or without the sheet.", `Inside the metal there is no field. So voltage comes from only ${d - b} of the ${d} mm.`, `The voltage falls to ${d - b}/${d} of what it was.`, `Capacitance is charge for each volt, so it grows by ${d} / ${d - b} = ${num(d / (d - b))}.`],
            sense: `The plates now act like two plates that are only ${d - b} mm apart.`,
            proof: () => d / area((x) => (x < b ? 0 : 1), 0, d),
          });
        }
        if (kind === 1) {
          const [w, h] = r.pick([[10, 10], [10, 20], [20, 20], [20, 30], [15, 20], [25, 40], [5, 10]] as const), soft = k <= 3.5, t = r.pick(soft ? [0.05, 0.1, 0.2, 0.5] : [0.2, 0.5, 1, 2]), A = (w * h) / 1e4, C = ((k * EPSILON * A) / (t / 1000)) * 1e9;
          if (C < 0.3 || C > 150) return null;
          return sum(r, {
            q: `${who} presses two metal foils, each ${w} cm by ${h} cm, onto the two sides of a sheet of ${stuff} (κ = ${k}) that is ${t} mm thick. What is the capacitance, in nF (10⁻⁹ farad)?`,
            unit: "nF", v: C, why: `C = κ ε₀ A / d = ${k} × 8.85 × 10⁻¹² × ${num(A)} / ${plain(t / 1000)} = ${num(C)} × 10⁻⁹ F.`,
            miss: [
              [C / k, "nothing-happens", `That is the capacitance without the ${stuff}. Its shifted charges make room for ${k} times as much.`, `8.85 × 10⁻¹² × ${num(A)} / ${plain(t / 1000)} = ${num(C / k)} × 10⁻⁹ F`],
              [(C * (k - 1)) / k, "chi-for-kappa", "You used κ − 1. The empty space also holds its share, and κ counts both.", `(${k} − 1) × ${num(C / k)} = ${num((C * (k - 1)) / k)} nF`],
              [C * 100, "powers-of-ten", `A square meter has 10,000 square centimeters, not 100. So the area is ${num(A)} m².`, `${w} × ${h} = ${w * h} cm², taken for ${num((w * h) / 100)} m²`],
            ],
            hint: "C = κ ε₀ A / d, with the area in square meters and the thickness in meters.",
            sol: [`The area is ${num(w / 100)} × ${num(h / 100)} = ${num(A)} m², and the gap is ${plain(t / 1000)} m.`, `Empty, the plates would have ε₀ A / d = 8.85 × 10⁻¹² × ${num(A)} / ${plain(t / 1000)} = ${num(C / k)} × 10⁻⁹ F, or ${num(C / k)} nF.`, `The ${stuff} makes that ${k} times as large: ${num(C)} nF.`],
            sense: soft ? "Rolled up, such foils fit into a small tube. That is how many capacitors are made." : `A square centimeter of it has ${num((C * 1000) / (w * h))} pF. Real capacitors use far thinner layers, and many of them.`,
            // Put one coulomb on the plates, find what is left uncovered, and see how many volts that makes.
            proof: () => 1e9 / (((left(k) / A) / EPSILON) * (t / 1000)),
          });
        }
        if (kind === 2) {
          const V = r.pick([10, 12, 20, 24, 30, 40, 50, 60, 80, 100, 150, 200]);
          return sum(r, {
            q: `A capacitor is filled with ${stuff} (κ = ${k}). It is charged to ${V} V and cut off from the battery. Now ${who} pulls the whole filling out. What is the voltage then?`,
            unit: "V", v: k * V, why: `The charge stays, and nothing covers it up any more. The field gets ${k} times stronger, and the voltage is ${k} × ${V} = ${num(k * V)} V.`,
            miss: [
              [V / k, "upside-down", "That is what happens when a filling goes in. Here it comes out, so everything runs backward.", `${V} / ${k} = ${num(V / k)} V`],
              [V, "nothing-happens", `The charge on the plates stays, that is right. But the layers of the ${stuff} were hiding a part of it, and now they are gone.`, `Still ${V} V`],
              [(k - 1) * V, "chi-for-kappa", "You used κ − 1. That gives how much the voltage grows, not how large it is.", `(${k} − 1) × ${V} = ${num((k - 1) * V)} V`],
            ],
            hint: "The filling was covering up a part of the charge. What happens when it goes, and the charge cannot leave?",
            sol: ["The plates are cut off, so their charge cannot change.", `With the filling in place the field was ${k} times weaker than this charge would make alone.`, `Without it the field is ${k} times as strong, and so is the voltage: ${k} × ${V} = ${num(k * V)} V.`],
            sense: `The energy grows too. ${who} has to do work, because the plates pull at the filling.`,
            proof: () => V / left(k),
          });
        }
        const C = r.pick([0.5, 1, 2, 3, 4, 5, 8, 10]), V = r.pick([6, 9, 12, 20, 24, 50, 100]), v = (k - 1) * C * V;
        return sum(r, {
          q: `An empty capacitor of ${C} nF is connected to a ${V} V battery. ${who} fills its gap with ${stuff} (κ = ${k}) and leaves the battery on. How much charge flows out of the battery while the filling goes in?`,
          unit: "nC", v, why: `Before there were ${num(C * V)} nC, afterward ${k} times as much, ${num(k * C * V)} nC. The difference, ${num(v)} nC, came from the battery.`,
          miss: [
            [k * C * V, "stopped-early", `That is all the charge at the end. ${num(C * V)} nC of it were there before.`, `${k} × ${num(C * V)} = ${num(k * C * V)} nC`],
            [C * V, "stopped-early", "That is the charge from before the filling went in.", `${C} × ${V} = ${num(C * V)} nC`],
            [(1 - 1 / k) * C * V, "wrong-thing-fixed", `You let the charge fall. But the battery holds the voltage at ${V} V, so the charge grows.`, `${num(C * V)} − ${num(C * V)} / ${k} = ${num((1 - 1 / k) * C * V)} nC`],
          ],
          hint: "How much charge is on the plates before, and how much after? The battery sends the difference.",
          sol: [`Before: Q = C V = ${C} × ${V} = ${num(C * V)} nC.`, `The battery holds ${V} V. With the filling the plates take ${k} times as much charge: ${k} × ${num(C * V)} = ${num(k * C * V)} nC.`, `The difference had to come through the wires: ${num(k * C * V)} − ${num(C * V)} = ${num(v)} nC.`],
          sense: "The filling itself brings no charge. It only makes room.",
          proof: () => solve((q) => q - layer(q, k) - C * V, C * V, 20 * C * V) - C * V,
        });
      }
      const kind = r.int(0, 3);
      if (kind === 0) {
        const d = r.pick([4, 5, 6, 8, 10, 12]), b = r.pick([1, 2, 3, 4, 5, 6, 8, 9].filter((x) => x < d)), per = r.pick([10, 20, 25, 50, 100]), V = d * per, inside = (b * per) / k, air = (d - b) * per, now = air + inside;
        return sum(r, {
          q: `Plates ${d} mm apart are charged to ${num(V)} V and disconnected. Then a slab of ${stuff} (κ = ${k}), only ${b} mm thick, is put between them, as wide as the plates. What is the voltage now?`,
          unit: "V", v: now, why: `The air keeps ${per} V for each millimeter: ${d - b} × ${per} = ${num(air)} V. In the slab it is ${k} times less: ${b} × ${per} / ${k} = ${num(inside)} V.`,
          miss: [
            [V / k, "part-left-out", `That would be right for a gap that is full. Here the air, ${d - b} mm of it, keeps its full field.`, `${num(V)} / ${k} = ${num(V / k)} V`],
            [air, "glass-like-metal", `You gave the slab no voltage at all, as if it were metal. In ${stuff} the field is weaker, but it is not gone.`, `${d - b} × ${per} = ${num(air)} V`],
            [V, "nothing-happens", "The charge on the plates is the same, but the layers on the slab weaken the field inside it.", `Still ${num(V)} V`],
            [air + b * per * k, "upside-down", "In the slab the field is weaker, not stronger. Divide there by κ.", `${num(air)} + ${b} × ${per} × ${k} = ${num(air + b * per * k)} V`],
          ],
          hint: "Two pieces: the millimeters of air with the old field, and the slab, where the field is κ times weaker.",
          sol: [`Before, each millimeter brought ${num(V)} / ${d} = ${per} V.`, `The charge on the plates stays, so the field in the air stays. The air is ${d - b} mm thick and brings ${d - b} × ${per} = ${num(air)} V.`, `In the slab the field is ${k} times weaker: ${per} / ${k} = ${num(per / k)} V for each millimeter, and over ${b} mm that makes ${num(inside)} V.`, `Together that is ${num(air)} + ${num(inside)} = ${num(now)} V.`],
          sense: `It must lie between the ${num(air)} V for a sheet of metal and the ${num(V)} V for an empty gap. It does.`,
          proof: () => area((x) => (x < b ? per * left(k) : per), 0, d),
        });
      }
      if (kind === 1) {
        const [other, k2] = r.pick(STUFF.filter(([n]) => n !== stuff)), b1 = r.pick([1, 2, 3, 4, 5]), b2 = r.pick([1, 2, 3, 4, 5]), all = b1 + b2, v = all / (b1 / k + b2 / k2);
        return sum(r, {
          q: `The gap between two plates is filled by two layers, one behind the other: ${b1} mm of ${stuff} (κ = ${k}) and ${b2} mm of ${other} (κ = ${k2}). How many times as large as for the empty gap is the capacitance?`,
          unit: "times", v, why: `For the same charge the voltage falls to (${b1}/${k} + ${b2}/${k2}) / ${all} = ${num(1 / v)} of what it was. So there is room for ${num(v)} times the charge.`,
          miss: [
            [(b1 * k + b2 * k2) / all, "upside-down", "You averaged the two κ. But what adds up from plate to plate is the voltage, and in it κ stands below the line.", `(${b1} × ${k} + ${b2} × ${k2}) / ${all} = ${num((b1 * k + b2 * k2) / all)}`],
            [1 / v, "stopped-early", "That is the factor by which the voltage falls. The capacitance grows by one over it.", `(${b1}/${k} + ${b2}/${k2}) / ${all} = ${num(1 / v)}`],
            [k + k2, "wrong-thing-fixed", "The two layers lie one behind the other. They share the charge, and their voltages add. The two κ do not.", `${k} + ${k2} = ${num(k + k2)}`],
            [Math.max(k, k2), "part-left-out", "That is only the better of the two materials. The charge has to put up a field across the other one as well.", `κ = ${Math.max(k, k2)}`],
          ],
          hint: "Put the same charge on the plates, empty and filled. Add the voltages of the two layers.",
          sol: [`Put a fixed charge on the plates, enough for 1 volt in each millimeter of empty gap. Empty, that makes ${all} V.`, `In the ${stuff} each millimeter has only 1/${k} V. For ${b1} mm that makes ${b1}/${k} = ${num(b1 / k)} V. The ${b2} mm of ${other} have ${b2}/${k2} = ${num(b2 / k2)} V.`, `Together: ${num(b1 / k + b2 / k2)} V instead of ${all} V.`, `The same charge at ${num(v)} times less voltage means ${num(v)} times the capacitance.`],
          sense: `It has to lie between ${Math.min(k, k2)} and ${Math.max(k, k2)}, and it lies closer to the smaller one than the plain average does.`,
          proof: () => all / area((x) => left(x < b1 ? k : k2), 0, all),
        });
      }
      if (kind === 2) {
        const C = r.pick([20, 50, 80, 100, 120, 200, 300]), L = r.pick([10, 12, 20, 30]), x = r.pick([2, 3, 4, 5, 6, 8, 10, 15, 18].filter((q) => q < L)), f = x / L, v = C * (1 + (k - 1) * f);
        return sum(r, {
          q: `Two empty plates, ${L} cm long, have a capacitance of ${C} pF. A slab of ${stuff} (κ = ${k}), as thick as the gap and as wide as the plates, is pushed in from the side until it covers ${x} of the ${L} cm. What is the capacitance now?`,
          unit: "pF", v, why: `The filled part gives ${k} × ${num(C * f)} = ${num(k * C * f)} pF, the empty part ${num(C * (1 - f))} pF. Side by side they add up to ${num(v)} pF.`,
          miss: [
            [k * C, "part-left-out", `That would be right for a full gap. Only ${x} of the ${L} cm are filled.`, `${k} × ${C} = ${num(k * C)} pF`],
            [k * C * f, "part-left-out", `That is the filled part alone. The empty ${L - x} cm hold charge too.`, `${k} × ${C} × ${x} / ${L} = ${num(k * C * f)} pF`],
            [C / (1 - f + f / k), "wrong-thing-fixed", "You treated the two parts like layers one behind the other, which share the charge. Here they are side by side. They share the voltage, and their charges add.", `${C} / (${num(1 - f)} + ${num(f)} / ${k}) = ${num(C / (1 - f + f / k))} pF`],
            [C * (1 - f), "glass-like-metal", "You counted only the empty part. The filled part is no short circuit. It holds even more.", `${C} × ${L - x} / ${L} = ${num(C * (1 - f))} pF`],
          ],
          hint: "Think of two capacitors side by side, one filled and one empty. Both have the same voltage, so their charges add.",
          sol: [`Think of the plates as cut into two pairs, side by side. The covered pair is ${x} cm long, the open pair ${L - x} cm.`, `Empty, each centimeter has ${C} / ${L} = ${num(C / L)} pF. So the open pair has ${num(C * (1 - f))} pF.`, `The covered pair would have ${num(C * f)} pF. Filled, it has ${k} times that, ${num(k * C * f)} pF.`, `Both pairs have the same voltage, so their charges add, and so do the capacitances: ${num(v)} pF.`],
          sense: `It must lie between ${C} pF for empty plates and ${num(k * C)} pF for full ones.`,
          // Charge at one volt, centimeter by centimeter: the covered ones need more to keep up the field.
          proof: () => area((s) => (C / L) * (s < x ? 1 / left(k) : 1), 0, L),
        });
      }
      const V = r.pick([6, 9, 12, 20, 24, 30, 50, 100]), v = k * V;
      return sum(r, {
        q: `An empty capacitor is connected to a ${V} V battery. ${who} fills its gap with ${stuff} (κ = ${k}), then takes off the battery, and then pulls the filling out again. What is the voltage at the end?`,
        unit: "V", v, why: `With the battery on, the charge grew to ${k} times as much. Then it was cut off, and without the filling this charge makes ${k} × ${V} = ${num(v)} V.`,
        miss: [
          [V, "nothing-happens", "The filling went in and came out, so all seems to be as before. But while it was in, the battery sent more charge, and that charge is still there.", `In and out again: ${V} V`],
          [V / k, "wrong-thing-fixed", "The voltage would fall if the filling went in after the battery was off. Here it went in while the battery held the voltage.", `${V} / ${k} = ${num(V / k)} V`],
          [(k - 1) * V, "chi-for-kappa", "You used κ − 1, the added charge alone. The charge from the beginning is there as well.", `(${k} − 1) × ${V} = ${num((k - 1) * V)} V`],
        ],
        hint: "Follow the charge through the three steps. In which of them can it change?",
        sol: [`Step one: the battery holds ${V} V while the filling goes in. The charge grows to ${k} times what it was.`, "Step two: the battery is taken off. From now on the charge cannot change.", `Step three: the filling comes out. For an empty gap the first charge meant ${V} V, and now there is ${k} times that charge.`, `So the voltage is ${k} × ${V} = ${num(v)} V.`],
        sense: `The energy came from two places: from the battery, and from ${who}, who had to pull the filling out against the plates.`,
        proof: () => { const q = solve((x) => x * left(k) - V, V, 30 * V); return area(() => q / 4, 0, 4); },
      });
    },
  },
  {
    id: "where-charge-shows", name: "Where the charge shows", concept: true,
    spot: "Something is polarized, and you are asked where there is net charge: on which face, around the waist, or somewhere inside.",
    teach: [
      "Picture a line of people, each with one bucket of water. At a signal everybody hands a bucket to the neighbor on the right. Everyone gives one and gets one, so in the middle each still has one bucket. Only at the ends does something show: the first person has none, and beyond the last one stands a bucket too many.",
      "The buckets are the plus charge, and P is how much of it is handed through each square meter. If P is the same everywhere, nothing changes inside. At the face where the arrows of P come out, plus shows. At the face where they go in, minus is left. Along a side that runs beside the arrows, nothing is handed through at all.",
      "Now let the people farther to the right hand on two buckets instead of one. Somewhere in the middle stands someone who gets one and gives two. That person ends up a bucket short. So inside, too, charge can be left over, wherever P grows or fades along its own way.",
      "In numbers: 3 in and 5 out leaves −2. Divide by the volume between, and you have the charge in each cubic meter. Nothing is ever made. Add up all of it, faces and inside, and you get zero.",
    ],
    plan: [
      "Draw a few arrows for P. For a field that pulls evenly they all point along the field.",
      "At the faces: plus where arrows come out, minus where they go in, nothing where they run alongside.",
      "Inside: put a small box in your mind and compare what comes in with what goes out.",
      "For numbers: in minus out, divided by the volume of the box.",
      "Check that all the charge together is zero.",
    ],
    say: {
      ask: "Every atom in a piece of glass is polarized. Why does charge show only on two faces?",
      points: ["All atoms are stretched the same way", "Inside, the plus end of one lies beside the minus end of the next", "So inside it cancels", "At a face there is no next atom, and one kind of end stays bare"],
      model: "All the atoms are stretched the same way and by the same amount. Inside the glass the plus end of each atom lies right beside the minus end of the next one, so any small region holds as much plus as minus. Only at a face is there no next atom. There the last ends stay bare, plus on one side and minus on the other.",
    },
    step: "When the shift is uneven",
    before: { lesson: "dipoles", what: "what a dipole is, and how something neutral can have two ends" },
    make: mixed({
      1: [
        (r) => {
          const thing = r.pick(["block of glass", "bar of wax", "cube of plastic", "brick of porcelain"]), [way, plus, minus, sides] = r.pick([["to the right", "right", "left", "top and the bottom"], ["to the left", "left", "right", "top and the bottom"], ["straight up", "top", "bottom", "left and the right side"], ["straight down", "bottom", "top", "left and the right side"]] as const), ask = r.chance(0.5);
          return {
            question: `A ${thing} lies in an even electric field that points ${way}. On which of its faces does ${ask ? "plus" : "minus"} charge show?`,
            right: [`On the ${ask ? plus : minus} face`, ask ? "The field pulls plus along with it, so plus sticks out where the field comes out." : "The plus has shifted away from there, along the field, and the minus is left bare."],
            wrong: [
              [`On the ${ask ? minus : plus} face`, `There it is the other way around. Plus moves along the field, so it shows on the ${plus} face, and minus shows on the ${minus} one.`, "upside-down"],
              ["On all of them, because every atom is polarized", `Every atom is, but on the ${sides} the shift runs alongside, and nothing sticks out.`, "polarized-is-charged"],
              ["On none, because it is an insulator", "Its charges cannot leave their atoms, but they do shift a little. At a face that shows.", "nothing-happens"],
            ],
            solution: [`The field points ${way}, so it pulls the plus in every atom that way, and the minus the other way.`, "Inside, neighbors cancel each other. Only at a face can something stick out.", `So plus shows on the ${plus} face and minus on the ${minus} one.`],
            sense: `The new charges make a field of their own, from the ${plus} face back to the ${minus} one. It weakens the old field inside, as it should.`,
            because: `If minus showed on the ${plus} face, its field would help the old one, and a filling would make a capacitor worse instead of better.`,
          };
        },
        (r) => {
          const thing = r.pick(["a wide glass plate", "a block of plastic", "a slab of mica", "a thick sheet of rubber"]), part = r.pick(["a small cube deep inside", "a thin slice in the middle", "a grain of it far from every face"]);
          return {
            question: `An even field goes through ${thing}, and it is polarized evenly. Think of ${part}. How much net charge does it hold?`,
            right: ["None", "As much plus has shifted in on one side as has shifted out on the other."],
            wrong: [
              ["As much as one of the outer faces", "At an outer face nothing takes the place of what has shifted. Inside, the next atoms do.", "polarized-is-charged"],
              ["A little plus, because the plus ends point along the field", "The plus ends do point that way. But right behind each plus end lies the minus end of the next atom.", "polarized-is-charged"],
            ],
            solution: ["The field shifts plus a little along the field, by the same distance everywhere.", "On one side of the little piece some plus leaves it. On the other side the same amount comes in.", "In minus out is zero, so its net charge is still none."],
            sense: "This is why a polarized insulator can be described by its two faces alone.",
            because: "Slide a page of plus signs over a page of minus signs. Any window that you cut in the middle shows as many of the one as of the other.",
          };
        },
        (r) => {
          const stuff = r.pick(["glass", "mica", "plastic", "porcelain", "rubber"]), plus = r.chance(0.5), touching = r.chance(0.5);
          return {
            question: `A slab of ${stuff} stands between a plus plate and a minus plate${touching ? " and touches both" : " without touching them"}. What shows on the face next to the ${plus ? "plus" : "minus"} plate?`,
            right: [`A layer of ${plus ? "minus" : "plus"}`, `The plate pulls the opposite kind of charge in every atom a little toward itself.`],
            wrong: [
              [`A layer of ${plus ? "plus" : "minus"}, which has spread over from the plate`, `Charge can spread through metal. In ${stuff} every charge stays with its atom, and what shows is only the shifted kind.`, "glass-like-metal"],
              ["Nothing, since no charge can move in it", "None can travel. But each one can shift by a tiny distance, and that is enough for a layer.", "nothing-happens"],
            ],
            solution: [`The ${plus ? "plus" : "minus"} plate pulls at the ${plus ? "minus" : "plus"} in every atom and pushes the ${plus ? "plus" : "minus"} away.`, "All the atoms are stretched in this way, and inside their ends cancel.", `At the face next to this plate the ${plus ? "minus" : "plus"} ends come first, and nothing covers them.`],
            sense: "The layer lies close to the plate and covers up a part of its charge. That is why a filling weakens the field.",
            because: "The slab is pulled toward both plates. That can only be if each plate has the opposite kind next to it.",
          };
        },
        (r) => {
          const [way, along, through] = r.pick([["from left to right", "the top, the bottom, the front and the back", "the left and the right one"], ["from bottom to top", "the left, the right, the front and the back", "the top and the bottom"], ["from front to back", "the left, the right, the top and the bottom", "the front and the back"]] as const), thing = r.pick(["glass cube", "wax block", "plastic brick"]);
          return {
            question: `A field goes straight through a ${thing}, ${way}. Which faces show no charge at all?`,
            right: [capital(along), "They lie along the field. The charges shift alongside them, and none sticks out."],
            wrong: [
              [capital(through), "Just there it shows. The field goes straight through these faces, and so does the shift.", "upside-down"],
              ["None of them. Every face has some", "Charge shows only where the shift goes out through a face. A shift that runs along a face leaves it as it was.", "polarized-is-charged"],
            ],
            solution: ["Every atom is stretched along the field. The field goes straight through two faces.", `These are ${through}. There the last ends have no neighbor, so charge shows.`, "Along the four other faces the shift only runs beside them. Nothing comes out and nothing is uncovered."],
            sense: "In the formula it is P cos θ: at 90 degrees the cosine is zero.",
            because: "Push a deck of cards straight forward on a table. It sticks out in front and is missing behind, but its two sides are where they were.",
          };
        },
      ],
      2: [
        (r) => {
          const [ball, one] = r.pick([["A plastic ball", "ball"], ["A glass marble", "marble"], ["A drop of oil", "drop"], ["A grain of sand, nearly round,", "grain"]] as const), [way, front, back] = r.pick([["to the right", "right", "left"], ["upward", "top", "bottom"], ["to the left", "left", "right"]] as const);
          return {
            question: `${ball} sits in an even field that points ${way}. How is the charge spread over its skin?`,
            right: [`A cap of plus on the ${front}, a cap of minus on the ${back}, nothing around the waist`, "The shift goes straight out at the two ends and runs along the skin at the waist."],
            wrong: [
              [`Plus evenly over the ${front} half, minus evenly over the ${back} half`, "It is not even. The more slanted the skin is to the shift, the less sticks out, until at the waist there is nothing.", "polarized-is-charged"],
              [`A cap of minus on the ${front}, a cap of plus on the ${back}, nothing around the waist`, "Plus is pulled along the field. So the plus cap is where the field comes out.", "upside-down"],
              ["Evenly all over, and more plus than minus", `The ${one} is neutral. Nobody gave it any charge, so plus and minus must be equal.`, "polarized-is-charged"],
            ],
            solution: ["Think of a plus ball and a minus ball in the same place, and slide the plus one a tiny bit along the field.", `On the ${front} a thin cap of plus sticks out, thickest in the middle. On the ${back} the same cap of minus is bare.`, "Around the waist the skin runs along the shift, and there nothing sticks out."],
            sense: "On each square meter the layer is P cos θ: full at the tip, half at 60 degrees, zero at the waist.",
            because: "Hold two equal coins on top of each other and shift one. The gap between the rims is widest in front and behind, and closes to nothing at the sides.",
          };
        },
        (r) => {
          const [way, back, head] = r.pick([["to the right", "left", "right"], ["to the left", "right", "left"], ["upward", "bottom", "top"], ["downward", "top", "bottom"]] as const), grows = r.chance(0.5), thing = r.pick(["a plastic block", "a slab of glass", "a piece of wax", "a ceramic plate"]);
          return {
            question: `In ${thing} P points ${way}. It is ${grows ? "weak" : "strong"} near the ${back} and gets ${grows ? "stronger" : "weaker"} toward the ${head}. What net charge is there inside?`,
            right: [grows ? "Minus" : "Plus", grows ? "In every small piece more plus goes out ahead than comes in from behind." : "In every small piece more plus comes in from behind than goes out ahead."],
            wrong: [
              ["None, because every atom is neutral", "Each atom is. But the shift differs from place to place, so more passes one side of a small box than the other.", "nothing-happens"],
              grows ? ["Plus, because P points the way plus moves", "Plus does move that way. But where P grows, more of it moves on than comes after.", "polarized-is-charged"] : ["Minus, because P is losing strength there", "Less P ahead means that less plus moves on than arrives. It piles up.", "upside-down"],
            ],
            solution: [`Draw a small box inside. Plus moves ${way}, in through its ${back} side and out through its ${head} side.`, `P is ${grows ? "larger" : "smaller"} on the ${head} side, so ${grows ? "more goes out than comes in" : "more comes in than goes out"}.`, `The box was neutral. Now ${grows ? "plus is missing, so it is minus" : "it has too much plus"}.`],
            sense: "The rule says it with one sign: the charge is minus the growth of P along its own way.",
            because: grows ? "It is like traffic. Where the cars ahead go faster than those behind, the road gets emptier." : "It is like traffic. Where the cars ahead go slower than those behind, the road fills up.",
          };
        },
        (r) => {
          const stuff = r.pick(["glass", "plastic", "wax", "porcelain"]), who = r.pick(PEOPLE), right = r.chance(0.5);
          return {
            question: `A block of ${stuff} stands in a field that points to the right. Its right face shows plus, its left face minus. While the field is on, ${who} saws it through the middle and takes the ${right ? "right" : "left"} half away. What is the charge of that half?`,
            right: ["None", "Every atom kept its own charges. The new face shows just as much of the opposite kind."],
            wrong: [
              [right ? "Plus, because it has the plus face" : "Minus, because it has the minus face", `The cut makes a new face, and there the opposite kind shows. A block of metal would really be charged, but in ${stuff} no charge crosses the middle.`, "glass-like-metal"],
              [right ? "Half of the plus that the block had" : "Half of the minus that the block had", "The face does show charge. But every atom in this half is neutral, so all of it together must be zero.", "polarized-is-charged"],
            ],
            solution: [`In ${stuff} each electron stays with its atom. So every atom is still neutral, only stretched.`, "The half is made of whole atoms, so in all it is neutral.", `Its old face shows ${right ? "plus" : "minus"}, and the new face at the cut shows the same amount of ${right ? "minus" : "plus"}.`],
            sense: "Out of the field the atoms spring back, and both layers disappear.",
            because: "In metal, electrons would have moved from one half into the other, and then the cut would keep them there. Here nothing ever crossed the line of the saw.",
          };
        },
        (r) => {
          const [thing, end] = r.pick([["A rod of frozen wax that stays polarized", "end"], ["A rod of plastic that was polarized while it set", "end"], ["A long crystal that is polarized by itself", "end"]] as const);
          return {
            question: `${thing} shows plus at one ${end} and minus at the other. It breaks in the middle. What do the two pieces show?`,
            right: ["Each piece shows plus at one end and minus at the other", "At the break the ends of the atoms lose their neighbors, so two new faces with charge appear."],
            wrong: [
              ["One piece is plus and the other is minus", "Then charge would have had to move from one piece to the other. In an insulator each atom keeps its own.", "glass-like-metal"],
              ["Each piece shows only the one old charged end", "Then each piece would have a charge in all, though it is made of neutral atoms.", "polarized-is-charged"],
            ],
            solution: ["Before the break the plus ends inside were covered by the minus ends of the next atoms.", "The break takes away this cover. On one side plus is bare, on the other side minus.", "So each piece has two charged ends and is neutral in all."],
            sense: "A bar magnet does the same. Break it, and you have two magnets.",
            because: "Break it again and again down to single atoms. In the end each piece is one stretched atom, and that has two ends as well.",
          };
        },
      ],
      3: [
        (r) => {
          const outward = r.chance(0.5), thing = r.pick(["plastic", "glass", "wax", "resin"]);
          return {
            question: `In a ball of ${thing} P points straight ${outward ? "away from" : "toward"} the center everywhere, and it is equally strong at every distance. What net charge is there around the center?`,
            right: [outward ? "Minus" : "Plus", outward ? "Plus is carried outward on all sides, and nothing brings any back." : "Plus is carried inward from all sides, and nothing takes it away."],
            wrong: [
              ["None, because P does not change its strength", "Its strength does not change, but its direction does. Around the center it points outward or inward on every side.", "part-left-out"],
              [outward ? "Plus" : "Minus", outward ? "Follow the plus: it moves with P, away from the center. What stays behind is minus." : "Follow the plus: it moves with P, toward the center. There it gathers.", "upside-down"],
              ["None, because the ball is neutral", "The whole ball is. The opposite charge sits on its outer skin.", "nothing-happens"],
            ],
            solution: ["Think of a small ball around the center. P tells how much plus passes through each square meter of it.", outward ? "On every side plus goes out, and on none does it come in." : "On every side plus comes in, and on none does it go out.", `So ${outward ? "minus is left" : "plus gathers"} around the center, and the outer skin shows the same amount of ${outward ? "plus" : "minus"}.`],
            sense: "What counts is the whole flow out of a region, not only how strong the arrows are.",
            because: "A charge put in the middle of a ball makes the arrows of P point this way, and it draws the opposite kind of charge around itself, as in a tank of oil.",
          };
        },
        (r) => {
          const up = r.chance(0.5), stuff = r.pick(["a plastic with glass powder in it, not evenly spread", "a glass whose make-up changes slowly from side to side", "a resin that is denser on one side"]);
          return {
            question: `The gap between two plates, plus on the left and minus on the right, is full of ${stuff}. From left to right its κ ${up ? "rises" : "falls"}. No charge was put into it. What net charge appears inside?`,
            right: [up ? "Minus" : "Plus", `The sum ε₀ E + P is the same all the way. ${up ? "Where κ is larger, more of it is P, so P grows from left to right." : "Where κ is smaller, less of it is P, so P fades from left to right."}`],
            wrong: [
              ["None, because no charge was put in", "No free charge was. But an uneven shift leaves some of the material's own charge over.", "nothing-happens"],
              [up ? "Plus" : "Minus", `P points to the right and ${up ? "grows" : "fades"} on the way. So ${up ? "more plus goes out ahead than comes in" : "more plus comes in than goes out ahead"}.`, "upside-down"],
            ],
            solution: ["Here D = ε₀ E + P starts only on the plates, so it is the same everywhere in the gap.", `The share of P in it is 1 − 1/κ. That ${up ? "grows" : "shrinks"} from left to right.`, `P points to the right, away from the plus plate, and ${up ? "gets stronger" : "gets weaker"} along its way.`, `So ${up ? "minus is left over" : "plus is left over"} inside: ρ = −∇·P.`],
            sense: "If κ were the same everywhere, charge would show only on the two outer faces.",
            because: up ? "The field must get weaker from left to right as κ grows. A field that fades along its way ends on minus charge." : "The field must get stronger from left to right as κ falls. A field that grows along its way starts on plus charge.",
          };
        },
        (r) => {
          const [thing, way, front, back] = r.pick([["A thick plate of plastic", "to the right", "right", "left"], ["A block of wax", "upward", "top", "bottom"], ["A slab of resin", "to the left", "left", "right"]] as const);
          return {
            question: `${thing} stays polarized ${way}. In its middle P is even. Toward the ${front} face P fades slowly and reaches zero just at the face. Where is the plus charge?`,
            right: [`Spread through the region where P fades, before the ${front} face`, "There more plus comes in than goes on, all along the way."],
            wrong: [
              [`On the ${front} face, as always`, "A layer on the face is as large as P just at the face, and there P is zero.", "polarized-is-charged"],
              [`In the middle, where P is strongest`, "In the middle P is strong but even. As much goes out as comes in.", "polarized-is-charged"],
              ["Nowhere, because P ends in zero", `P had to shrink on the way. Every bit that it loses is plus left behind.`, "nothing-happens"],
            ],
            solution: ["Charge shows where P changes, and only there.", `At the ${front} face P is already zero, so no layer lies on it.`, `On the way there P shrinks step by step. In each step more plus comes in than goes on, so it is spread through this region.`],
            sense: `All of it together is as much as the layer on a sharp face would be, and the ${back} face with its minus balances it.`,
            because: "Cut the fading region into thin slices, each with an even P. At every border the plus layer of one slice is a bit larger than the minus layer of the next, and the difference stays there.",
          };
        },
      ],
    }, {
      2: [(r) => {
        const L = r.int(1, 9), step = r.not(-6, 6, [0]), R = L + step, w = r.pick([1, 2, 4, 5, 10, 20]), v = (-step / w) * 100;
        if (R < 0) return null;
        return sum(r, {
          q: `Inside a block P points to the right. At one place it is ${L} µC on each square meter, and ${w} cm farther to the right it is ${num(R)}. How much charge is in each cubic meter between them, with its sign?`,
          unit: "µC", v, why: `Through each square meter ${L} come in and ${num(R)} go out. That leaves ${num(-step)} in ${num(w / 100)} cubic meters, which is ${num(v)} for each cubic meter.`,
          miss: [
            [-v, "upside-down", `The size is right. But where P ${step > 0 ? "grows, more plus leaves than arrives, so minus is left" : "fades, more plus arrives than leaves, so plus is left"}.`, `(${num(R)} − ${L}) / ${br(w / 100)} = ${num(-v)} µC`],
            [-step, "stopped-early", `That is the charge in a box with sides of 1 square meter that is only ${w} cm wide. A cubic meter holds more.`, `${L} − ${num(R)} = ${num(-step)} µC`],
            [-step / w, "powers-of-ten", `You divided by ${w}, as if these were meters. ${w} cm ${w === 1 ? "is" : "are"} ${num(w / 100)} m.`, `(${L} − ${num(R)}) / ${w} = ${num(-step / w)} µC`],
          ],
          hint: "Draw a box with one square meter in front and behind. What comes in, what goes out, and how many cubic meters does it have?",
          sol: [`Take a box with a face of 1 square meter on the left and on the right. It is ${num(w / 100)} m wide, so it has ${num(w / 100)} cubic meters.`, `P says how much plus passes: ${L} µC come in on the left, ${num(R)} µC go out on the right.`, `${L} − ${num(R)} = ${num(-step)} µC stay in the box.`, `For each cubic meter that is ${num(-step)} / ${br(w / 100)} = ${num(v)} µC.`],
          sense: `P ${step > 0 ? "grows along its way, so the charge has to be minus" : "fades along its way, so the charge has to be plus"}.`,
          // Follow the shifts of a hundred thin slices, each neutral before, and count what is left in all.
          proof: () => { let stay = 0; for (let i = 0; i < 100; i++) stay += L + (step * i) / 100 - (L + (step * (i + 1)) / 100); return stay / (w / 100); },
        });
      }],
      3: [(r) => {
        const R = r.pick([1, 2, 3, 4, 5, 6, 10]), P = r.int(1, 12), v = (-3 * P) / (R / 100), thing = r.pick(["plastic", "wax", "resin"]);
        return sum(r, {
          q: `In a ball of ${thing} with a radius of ${R} cm, P points straight out from the center. It grows evenly from zero at the center to ${P} µC on each square meter at the skin. How much charge is in each cubic meter inside?`,
          unit: "µC", v, why: `P grows by ${P} / ${br(R / 100)} = ${num(P / (R / 100))} for each meter along x, and just as much along y and along z. So −∇·P = −3 × ${num(P / (R / 100))} = ${num(v)} µC.`,
          miss: [
            [v / 3, "part-left-out", "You took the growth along one direction. P also spreads out sideways, along the two other directions.", `−${P} / ${br(R / 100)} = ${num(v / 3)} µC`],
            [-v, "upside-down", "The plus moves outward on all sides, so minus is left inside. The plus shows on the skin.", `3 × ${P} / ${br(R / 100)} = ${num(-v)} µC`],
            [-P, "stopped-early", "That is the size of the layer on each square meter of skin, not the charge inside.", `−${P} µC`],
          ],
          hint: "All the plus that has gone out through the skin is missing inside. How large is the skin, and how large is the volume?",
          sol: [`Through each square meter of the skin ${P} µC of plus have gone out. The skin has 4 π R² square meters.`, "What went out is missing inside, so the ball holds −P × 4 π R² there.", "The volume is 4/3 π R³. Divide, and −3 P / R is left.", `−3 × ${P} / ${br(R / 100)} = ${num(v)} µC in each cubic meter.`, "It is the same everywhere inside, because in P = c × (x, y, z) each of the three parts grows at the same steady rate."],
          sense: "With the plus on the skin the whole ball is neutral, as it has to be.",
          // Another way: a small box somewhere off the center, six sides, with P = c (x, y, z).
          proof: () => { const c = P / (R / 100), [x, y, z, s] = [0.002, 0.003, 0.001, 0.0005], out = (c * (x + s) - c * x + c * (y + s) - c * y + c * (z + s) - c * z) * s * s; return -out / s ** 3; },
        });
      }, (r) => {
        const [a, b, c] = [r.not(-8, 8, [0]), r.not(-8, 8, [0]), r.not(-8, 8, [0])], v = -(a + b + c), tell = (n: number, name: string) => `its ${name} part ${n > 0 ? "grows" : "falls"} by ${Math.abs(n)}`;
        if (v === 0) return null;
        return sum(r, {
          q: `Inside a block P changes from place to place. Count it in µC on each square meter. For every meter that you go along x, ${tell(a, "x")}. For every meter along y, ${tell(b, "y")}. For every meter along z, ${tell(c, "z")}. How many µC of charge are in each cubic meter there?`,
          unit: "µC", v, why: `∇·P is ${num(a)} ${b < 0 ? "−" : "+"} ${Math.abs(b)} ${c < 0 ? "−" : "+"} ${Math.abs(c)} = ${num(-v)}. That much flows out, so ${num(v)} is left.`,
          miss: [
            [-v, "upside-down", "That is how much plus flows out of each cubic meter. What is left inside is the opposite.", `∇·P = ${num(-v)} µC`],
            [-(Math.abs(a) + Math.abs(b) + Math.abs(c)), "upside-down", "You added all three as growths. Where a part falls along its own way, plus is left behind, so its sign turns around.", `−(${Math.abs(a)} + ${Math.abs(b)} + ${Math.abs(c)}) = ${num(-(Math.abs(a) + Math.abs(b) + Math.abs(c)))} µC`],
            [-a, "part-left-out", "That is the box with only its two sides along x. It has four more.", `Along x alone: ${num(-a)} µC`],
          ],
          hint: "Take a box with six sides, and ask for each pair of sides how much more goes out than comes in.",
          sol: ["Through the two sides along x, y and z goes the part of P that points along each of them.", `More out than in: along x ${num(a)}, along y ${num(b)}, along z ${num(c)}.`, `Together ${num(a)} ${b < 0 ? "−" : "+"} ${Math.abs(b)} ${c < 0 ? "−" : "+"} ${Math.abs(c)} = ${num(-v)} µC flow out of each cubic meter. That is ∇·P.`, `What is left has the opposite sign: ${num(v)} µC.`],
          sense: `In all ${-v > 0 ? "more flows out than in, so minus is left" : "more flows in than out, so plus is left"}.`,
          proof: () => { const box = (s: number) => [a, b, c].reduce((q, n) => q + (5 * s * s - (5 + n * s) * s * s), 0) / s ** 3; return box(0.1); },
        });
      }],
    }, 0.4),
  },
  {
    id: "layer-from-shift", name: "From a tiny shift to a layer of charge",
    spot: "You know how many atoms there are, how much charge moves in each and how far. You want P, or the charge on a face, or you go backward to the shift.",
    teach: [
      "Push a long row of books on a shelf 1 centimeter to the right. At the end 1 centimeter of books now sticks out over the edge. It makes no difference how long the row is. How heavy is the piece that sticks out? As heavy as 1 centimeter of books.",
      "A polarized solid is the same thing. All its plus moves by δ against its minus. Out of each square meter of face sticks a slice of plus that is δ thick. How much charge is in it? As much as in δ cubic meters of plus. If each cubic meter holds N q coulombs, that is N q δ. This product is P.",
      "The sizes are wild. A cubic meter of a solid holds billions of coulombs of plus. The shift is less than the width of a proton, about 10⁻¹⁵ m. One is as huge as the other is tiny, and the product is some millionths of a coulomb.",
      "If the shift is slanted to the face, the slice is thinner. Slide the books along the edge, and nothing sticks out. Only the part that points straight out counts: δ cos θ, and so P cos θ.",
    ],
    plan: [
      "Find the plus charge in each cubic meter: N atoms times q for each.",
      "Multiply by the shift in meters. That is P, in coulombs on each square meter.",
      "Is the face slanted to the shift? Then take only the part P cos θ.",
      "For the charge on a whole face, multiply by its area in square meters.",
      "Turn coulombs into µC at the very end, times a million.",
    ],
    say: {
      ask: "The charges in a plastic move by less than the width of a proton. How can anybody measure that?",
      points: ["The shift itself is far too small to see", "But a solid holds an enormous amount of charge", "So even this shift leaves a layer that can be measured on the face", "P = N q δ is the product of a huge and a tiny number"],
      model: "Nobody sees the shift itself. But a cubic meter of plastic holds more than fifty billion coulombs of plus and as much minus. If all of it shifts by a fraction of a proton's width, some millionths of a coulomb stick out of every square meter of its face. That much charge is easy to measure, for example as a lower voltage between two plates.",
    },
    step: "Counting dipoles: P",
    before: { lesson: "atoms", what: "how small atoms are, and how many of them there are in a piece of matter" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const kind = r.int(0, 2), who = r.pick(PEOPLE);
        if (kind === 0) {
          const rho = r.pick([5, 8, 10, 12, 15, 20, 30, 40, 50, 60]), d = r.pick([0.1, 0.2, 0.3, 0.4, 0.5, 0.8, 1, 1.5, 2]), v = rho * d, thing = r.pick(["a piece of plastic", "a glass plate", "a crystal of salt", "a block of ice", "a sheet of mica"]);
          return sum(r, {
            q: `Count only the charges that move in ${thing}: ${rho} billion coulombs of plus in each cubic meter, and as much minus. A field shifts the plus by ${d} × 10⁻¹⁵ m against the minus. How many µC show on each square meter of the face that the shift goes straight through?`.replace("by 1 × 10", "by 10"),
            unit: "µC", v, why: `P = ${rho} × 10⁹ × ${d} × 10⁻¹⁵ = ${num(v)} × 10⁻⁶ C, or ${num(v)} µC.`,
            miss: [
              [v * 1e-6, "powers-of-ten", "That is the number in coulombs. The question asks for millionths of a coulomb, so multiply by a million.", `${num(v)} × 10⁻⁶`],
              [v * 1000, "powers-of-ten", "Three powers of ten too many. 9 − 15 is −6, and 10⁻⁶ C is one µC.", `${num(v * 1000)} µC`],
              [v / 10, "powers-of-ten", "One power of ten too few. 9 − 15 is −6.", `${num(v / 10)} × 10⁻⁶ C`],
              [rho / d, "upside-down", "You divided by the shift. But the farther the charge moves, the more of it must stick out.", `${rho} / ${d} = ${num(rho / d)}`],
            ],
            hint: "Out of each square meter sticks a slice as thick as the shift. How much charge is in that slice?",
            sol: [`Out of each square meter of face sticks a slice of plus, ${d === 1 ? "" : `${d} × `}10⁻¹⁵ m thick. Its volume is that many cubic meters.`, `Each cubic meter holds ${rho} × 10⁹ C, so the slice holds ${num(rho)} × ${d} = ${num(v)}, with the powers 9 − 15 = −6.`, `That is ${num(v)} × 10⁻⁶ C, or ${num(v)} µC.`],
            sense: "Some millionths of a coulomb on a square meter is what fields between ordinary plates need, so this is a sensible size.",
            // Cut the shift into a hundred small ones and count the charge that crosses the face each time.
            proof: () => { let out = 0; for (let i = 0; i < 100; i++) out += rho * 1e9 * ((d * 1e-15) / 100); return out * 1e6; },
          });
        }
        if (kind === 1) {
          const P = r.pick([2, 4, 5, 8, 10, 12, 20, 30, 40, 50]), A = r.pick([10, 20, 25, 40, 50, 80, 100, 200]), v = (P * A) / 10, thing = r.pick(["glass block", "ceramic tile", "plastic brick", "crystal"]);
          return sum(r, {
            q: `A ${thing} is polarized with P = ${P} µC on each square meter. P points straight out of a face with an area of ${A} cm². How many nC (10⁻⁹ C) of plus show on this face?`,
            unit: "nC", v, why: `${A} cm² are ${num(A / 1e4)} m². ${P} µC × ${num(A / 1e4)} = ${num(v / 1000)} µC, or ${num(v)} nC.`,
            miss: [
              [v * 100, "powers-of-ten", `A square meter has 10,000 square centimeters, not 100. So the face has ${num(A / 1e4)} m².`, `${P} × ${num(A / 100)} = ${num((P * A) / 100)} µC`],
              [v / 1000, "powers-of-ten", "That is the number in µC. One µC is 1,000 nC.", `${P} × ${num(A / 1e4)} = ${num(v / 1000)}`],
              [P * 1000, "stopped-early", "That is the charge on a whole square meter. This face is much smaller.", `${P} µC = ${num(P * 1000)} nC`],
              [v / 10, "powers-of-ten", "One power of ten went missing. A square meter has 10,000 cm², and one µC is 1,000 nC.", `${P} × ${A} / 100 = ${num(v / 10)}`],
            ],
            hint: "P is the charge on each square meter. Turn the area into square meters first.",
            sol: ["P points straight out of the face, so each square meter of it carries P.", `The area is ${A} / 10,000 = ${num(A / 1e4)} m².`, `${P} µC × ${num(A / 1e4)} = ${num(v / 1000)} µC, and that is ${num(v)} nC.`],
            sense: "The face opposite has as much minus, and the sides that run along P have none.",
            proof: () => { let q = 0; for (let i = 0; i < A; i++) q += P * 1000 * 0.01 * 0.01; return q; },
          });
        }
        const k = r.pick([2, 3, 4, 5, 10]), P = r.pick([1, 2, 3, 4, 5, 6, 8, 12]), [what, tells] = r.pick([["the charges shift twice as far, and in each atom", "twice the shift"], ["the charges shift half as far, but in each atom", "half the shift"]] as const), f = tells.startsWith("twice") ? 2 : 0.5, v = P * f * k;
        return sum(r, {
          q: `One solid shows ${P} µC on each square meter of its face. ${who} takes another solid with as many atoms in each cubic meter. There ${what} ${k} times as much charge moves. How much shows on each square meter of its face?`,
          unit: "µC", v, why: `P = N q δ. N is the same, q is ${k} times as large and δ ${f} times: ${P} × ${k} × ${f} = ${num(v)} µC.`,
          miss: [
            [P * f, "part-left-out", "You counted the shift and left out the charge. More charge in each atom puts more into the layer.", `${P} × ${f} = ${num(P * f)} µC`],
            [P * k, "part-left-out", "You counted the charge and left out the shift. The shift decides how thick the layer is.", `${P} × ${k} = ${num(P * k)} µC`],
            [P * (k + f), "upside-down", "The two changes do not add. The layer is as thick as the shift, and it is filled with that charge, so they multiply.", `${P} × (${k} + ${f}) = ${num(P * (k + f))} µC`],
          ],
          hint: "P = N q δ. Which of the three has changed, and by which factor?",
          sol: ["The charge on each square meter is P = N q δ: how many atoms, how much charge in each, how far it shifts.", `N is the same. q is ${k} times as large, and δ is ${f === 2 ? "twice" : "half"} as large.`, `So P is ${P} × ${k} × ${f} = ${num(v)} µC.`],
          sense: "Think of the layer as a slice: δ says how thick it is, N q how densely it is packed.",
          proof: () => { const N = 5e28, q = CHARGE, d = (P * 1e-6) / (N * q); let out = 0; for (let i = 0; i < 50; i++) out += (N * k * q * d * f) / 50; return out * 1e6; },
        });
      }
      if (level === 2) {
        const kind = r.int(0, 2), N = r.pick([2, 3, 4, 5, 6, 8, 9]), z = r.pick([1, 2, 4, 8, 10]);
        const moves = z === 1 ? "one electron charge (1.6 × 10⁻¹⁹ C)" : `the charge of ${z} electrons (1.6 × 10⁻¹⁹ C each)`;
        if (kind === 0) {
          const d = r.pick([0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1, 1.2, 1.5]), v = N * 1e28 * z * 1.6e-19 * d * 1e-15 * 1e6;
          return sum(r, {
            q: `A solid has ${N} × 10²⁸ atoms in each cubic meter. In each of them ${moves} shifts by ${d === 1 ? "" : `${d} × `}10⁻¹⁵ m, straight out of one face. How many µC show on each square meter of this face?`,
            unit: "µC", v, why: `P = N q δ = ${N} × 10²⁸ × ${num(z * 1.6)} × 10⁻¹⁹ × ${d} × 10⁻¹⁵ = ${num(v)} × 10⁻⁶ C.`,
            miss: [
              ...(z > 1 ? [[v / z, "part-left-out", `You counted one electron in each atom. ${z} of them shift.`, `${N} × 1.6 × ${d} = ${num(N * 1.6 * d)}`]] as Sum["miss"] : []),
              [v * 10, "powers-of-ten", "One power of ten too many. 28 − 19 − 15 is −6.", `${num(v * 10)} × 10⁻⁶ C`],
              [v / 10, "powers-of-ten", "One power of ten too few. 28 − 19 − 15 is −6.", `${num(v / 10)} × 10⁻⁶ C`],
              [v * 1e-6, "powers-of-ten", "That is in coulombs. Multiply by a million for µC.", `${num(v)} × 10⁻⁶`],
            ],
            hint: "P = N q δ. Do the plain numbers first, then the powers of ten.",
            sol: [`In each cubic meter ${N} × 10²⁸ × ${num(z * 1.6)} × 10⁻¹⁹ = ${num(N * z * 1.6)} × 10⁹ C can shift.`, `It shifts by ${d} × 10⁻¹⁵ m, so P = ${num(N * z * 1.6)} × ${d} = ${num(v)}, with the powers 9 − 15 = −6.`, `That is ${num(v)} × 10⁻⁶ C, or ${num(v)} µC, on each square meter.`],
            sense: `The shift is ${d < 1.7 ? "less than" : "about"} the width of a proton, and yet the charge can be measured easily.`,
            // Another way of counting: sheet by sheet. The shift uncovers only a small share of the last sheet of atoms.
            proof: () => { const n = N * 1e28, sheet = n ** (2 / 3), apart = n ** (-1 / 3); return ((sheet * z * 1.6e-19 * (d * 1e-15)) / apart) * 1e6; },
          });
        }
        if (kind === 1) {
          const P = r.pick([4, 8, 12, 16, 20, 24, 32, 40, 48]), v = (P * 1e-6) / (N * 1e28 * z * 1.6e-19) / 1e-15;
          if (v > 3 || v < 0.02) return null;
          return sum(r, {
            q: `A field makes P = ${P} µC on each square meter in a solid with ${N} × 10²⁸ atoms in each cubic meter. In each atom ${moves} shifts. How far does it shift? Give it in femtometers (1 fm is 10⁻¹⁵ m).`,
            unit: "fm", v, why: `δ = P / (N q) = ${P} × 10⁻⁶ / (${num(N * z * 1.6)} × 10⁹) = ${num(v)} × 10⁻¹⁵ m.`,
            miss: [
              ...(z > 1 ? [[v * z, "part-left-out", `You counted one electron in each atom, but ${z} of them shift. So each needs to go less far.`, `${P} / (${N} × 1.6) = ${num(P / (N * 1.6))}`]] as Sum["miss"] : []),
              [1 / v, "upside-down", "You divided the other way around. More charge in each cubic meter must mean a smaller shift for the same layer.", `${num(N * z * 1.6)} / ${P} = ${num(1 / v)}`],
              [v * 10, "powers-of-ten", "One power of ten too many. −6 − 9 is −15.", `${num(v * 10)} × 10⁻¹⁵ m`],
              [v / 1000, "powers-of-ten", "Three powers of ten went missing. A µC is 10⁻⁶ C, and N q is in billions, 10⁹.", `${num(v / 1000)} fm`],
            ],
            hint: "P = N q δ. First find N q, the charge that can shift in each cubic meter.",
            sol: [`In each cubic meter N q = ${N} × 10²⁸ × ${num(z * 1.6)} × 10⁻¹⁹ = ${num(N * z * 1.6)} × 10⁹ C can shift.`, "The layer on each square meter holds this charge times the shift, so the shift is P divided by N q.", `δ = ${P} × 10⁻⁶ / (${num(N * z * 1.6)} × 10⁹) = ${num(v)} × 10⁻¹⁵ m.`],
            sense: `A proton is about 1.7 × 10⁻¹⁵ m wide, so this is ${num(v / 1.7, 2)} times its width.`,
            proof: () => solve((d) => { const n = N * 1e28; return ((n ** (2 / 3) * z * 1.6e-19 * d * 1e-15) / n ** (-1 / 3)) * 1e6 - P; }, 0, 10),
          });
        }
        const P = r.pick([4, 5, 6, 8, 10, 12, 15, 20, 30, 40]), th = r.pick([20, 25, 30, 35, 40, 50, 55, 60, 65, 70, 75, 80]), c = Math.cos((th * Math.PI) / 180), v = P * c, thing = r.pick(["crystal", "block of wax", "plastic block", "glass prism"]);
        return sum(r, {
          q: `In a ${thing} P is ${P} µC on each square meter. One of its faces is slanted: the way straight out of it makes an angle of ${th}° with P. How much charge shows on each square meter of this face?`,
          unit: "µC", v, why: `Only the part of the shift that goes straight out counts: ${P} × cos ${th}° = ${P} × ${num(c)} = ${num(v)} µC.`,
          miss: [
            [P, "part-left-out", "That is right for a face that the shift goes straight through. Here a part of the shift runs along the face and brings nothing out.", `${P} µC`],
            [P * Math.sin((th * Math.PI) / 180), "upside-down", "You took the part of the shift along the face. That part only slides alongside. The part straight out goes with the cosine.", `${P} × sin ${th}° = ${num(P * Math.sin((th * Math.PI) / 180))} µC`],
            [P / c, "upside-down", "It cannot be more than P. A slanted shift sticks out less far, not farther.", `${P} / cos ${th}° = ${num(P / c)} µC`],
          ].filter(([v2]) => (v2 as number) > 0) as Sum["miss"],
          hint: "How thick is the slice that sticks out, if the shift goes at a slant?",
          sol: [`Cut the shift into two parts, one straight out of the face and one along it.`, `The part along the face brings nothing out. The part straight out is δ cos θ, and so thick is the layer.`, `So each square meter carries P cos θ = ${P} × ${num(c)} = ${num(v)} µC.`],
          sense: `At 0° it would be the full ${P}, at 90° nothing.`,
          // Move one point of the face by P and look for the place on the old face that is nearest to it.
          proof: () => { const t = (th * Math.PI) / 180, far = (s: number) => Math.hypot(s * Math.cos(t), P + s * Math.sin(t)); return far(solve((s) => slope((x) => far(x) ** 2, s), -2 * P, 2 * P)); },
        });
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        // Only stuff in which nothing but the electrons shifts, or the sum would not be true.
        const [stuff, k, n] = r.pick([["polyethylene", 2.3, 3.3], ["Teflon", 2.1, 6.4], ["polystyrene", 2.6, 3.4], ["paraffin wax", 2.2, 3.1], ["diamond", 5.7, 10.6]] as const), E = r.pick([0.5, 1, 2, 4, 5, 8, 10]), P = (k - 1) * 8.85 * E, v = (P * 1e-6) / (n * 1e29 * 1.6e-19) / 1e-15;
        return sum(r, {
          q: `${capital(stuff)} has κ = ${k} and ${n} × 10²⁹ electrons in each cubic meter. In it the field is ${num(E)} million volts per meter. By how much do the electrons shift on average? Give it in femtometers (1 fm is 10⁻¹⁵ m).`,
          unit: "fm", v, why: `P = (κ − 1) ε₀ E = ${num(P)} × 10⁻⁶ C on each square meter. Divided by N q = ${num(n * 16)} × 10⁹ C that is ${num(v)} × 10⁻¹⁵ m.`,
          miss: [
            [(v * k) / (k - 1), "chi-for-kappa", "You used κ. Only κ − 1 belongs to the material. The 1 is the empty space, and in it nothing shifts.", `${k} × 8.85 × ${num(E)} = ${num(k * 8.85 * E)}`],
            [v / (k - 1), "part-left-out", "That would be the shift if P were ε₀ E. How willing the material is, κ − 1, is missing.", `8.85 × ${num(E)} / ${br(n * 16)} = ${num((8.85 * E) / (n * 16))}`],
            [v * 10, "powers-of-ten", "One power of ten too many. 29 − 19 is 10, and −6 − 10 is −16.", `${num(v * 10)} × 10⁻¹⁵ m`],
          ],
          hint: "Two steps. First P = (κ − 1) ε₀ E. Then P = N q δ, with all the electrons counted.",
          sol: [`P = (κ − 1) ε₀ E = ${num(k - 1)} × 8.85 × 10⁻¹² × ${num(E)} × 10⁶ = ${num(P)} × 10⁻⁶ C on each square meter.`, `The electrons in a cubic meter have N q = ${n} × 10²⁹ × 1.6 × 10⁻¹⁹ = ${num(n * 16)} × 10⁹ C.`, "P = N q δ, so the shift is P divided by N q.", `δ = ${num(P)} × 10⁻⁶ / (${num(n * 16)} × 10⁹) = ${num(v)} × 10⁻¹⁵ m.`],
          sense: `Compare that with a proton, which is 1.7 fm wide. Only the outer electrons really move, a bit farther, and the inner ones hardly at all.`,
          // Try shifts until the layers that they make leave just the field that is there.
          proof: () => solve((d) => { const p = n * 1e29 * 1.6e-19 * d * 1e-15, sigma = 8.85e-12 * E * 1e6 + p; return layer(sigma, k) - p; }, v * 3, v / 3),
        });
      }
      if (kind === 1) {
        const P = r.pick([5, 8, 10, 12, 20, 25, 40]), A = r.pick([2, 3, 4, 5, 6, 8, 10]), th = r.pick([20, 30, 35, 40, 45, 50, 55, 60, 65, 70]), c = Math.cos((th * Math.PI) / 180), v = (P * A) / 10, thing = r.pick(["wax rod", "plastic bar", "crystal rod", "glass bar"]);
        return sum(r, {
          q: `A ${thing} with a cross section of ${A} cm² is polarized along its length, with P = ${P} µC on each square meter. One end is cut off at a slant, so that the way straight out of the cut makes ${th}° with the rod. How many nC (10⁻⁹ C) show on the whole slanted end?`,
          unit: "nC", v, why: `On each square meter there is only P cos θ, but the slanted end is larger by 1 / cos θ. The two cancel: ${P} µC × ${num(A / 1e4)} m² = ${num(v)} nC.`,
          miss: [
            [v * c, "part-left-out", `You used P cos θ and the area of a straight cut. But a slanted cut is larger: ${A} / cos ${th}° = ${num(A / c)} cm².`, `${P} × cos ${th}° × ${num(A / 1e4)} = ${num((v * c) / 1000)} µC`],
            [v / c, "part-left-out", "You used the larger area of the slant and the full P. But on a slanted face only P cos θ shows on each square meter.", `${P} × ${num(A / c / 1e4)} = ${num(v / c / 1000)} µC`],
            [v * 100, "powers-of-ten", "A square meter has 10,000 square centimeters, not 100.", `${P} × ${num(A / 100)} = ${num((P * A) / 100)} µC`],
          ],
          hint: "Two things change with the slant: how much shows on each square meter, and how many square meters there are.",
          sol: [`Each square meter of the slanted face shows P cos θ = ${P} × ${num(c)} = ${num(P * c)} µC.`, `The slanted face is larger than the cross section: ${A} / ${br(c)} = ${num(A / c)} cm².`, `Multiply, and cos θ cancels: P × cross section = ${P} µC × ${num(A / 1e4)} m².`, `That is ${num(v / 1000)} µC, or ${num(v)} nC.`],
          sense: "It must be so. What sticks out is a slice of the rod as long as the shift, and its volume does not care how the end is cut.",
          // The slice between the old and the new end surface, added up strip by strip across the rod.
          proof: () => { const side = Math.sqrt(A) / 100, shift = 1e-9, slant = Math.tan((th * Math.PI) / 180); return area((x) => (side * (x * slant + shift - x * slant) * (P * 1e-6)) / shift, 0, side) * 1e9; },
        });
      }
      const [stuff, dens, M, el] = r.pick([["ice", 917, 18, 10], ["salt", 2170, 58.4, 28], ["quartz glass", 2200, 60.1, 30], ["frozen carbon dioxide", 1560, 44, 22]] as const), d = r.pick([0.1, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5]), N = (dens / (M / 1000)) * 6.02e23, v = N * el * 1.6e-19 * d * 1e-15 * 1e6;
      return sum(r, {
        q: `A cubic meter of ${stuff} has a mass of ${num(dens)} kg. One mole of it, 6.02 × 10²³ units, has ${M} g, and each unit has ${el} electrons. In a field all the electrons shift by ${d} × 10⁻¹⁵ m on average. How many µC show on each square meter of the face that the shift goes straight through?`,
        unit: "µC", v, why: `There are ${num(N)} units in each cubic meter, with ${num(N * el)} electrons. Times 1.6 × 10⁻¹⁹ C and times the shift, that is ${num(v)} × 10⁻⁶ C.`,
        miss: [
          [v / el, "part-left-out", `You counted one electron in each unit. There are ${el}, and all of them shift.`, `${num(N)} × 1.6 × 10⁻¹⁹ × ${d} × 10⁻¹⁵ = ${num((v / el) * 1e-6)} C`],
          [v / 1000, "powers-of-ten", `The ${M} g went in as if they were kilograms. A mole has ${num(M / 1000)} kg.`, `${num(dens)} / ${M} = ${num(dens / M)} moles`],
          [v * 10, "powers-of-ten", "One power of ten too many crept in while adding them up.", `${num(v * 10)} × 10⁻⁶ C`],
        ],
        hint: "How many moles are in a cubic meter? Then how many electrons, how much charge, and at last the shift.",
        sol: [`A cubic meter holds ${num(dens)} / ${br(M / 1000)} = ${num(dens / (M / 1000))} moles, so N = ${num(N)} units.`, `Times ${el} electrons that is ${num(N * el)} electrons, with ${num(N * el * 1.6e-19)} C.`, `P = N q δ: this charge times ${d} × 10⁻¹⁵ m gives ${num(v * 1e-6)} C on each square meter.`, `That is ${num(v)} µC.`],
        sense: "It takes a field of some million volts per meter to do this. That is a strong field, but it can be made.",
        // One gram of it instead of a cubic meter: a cube, its number of electrons, and the slice that sticks out of one face.
        proof: () => { const grams = 1, volume = grams / 1000 / dens, face = volume ** (2 / 3), charge = (grams / M) * 6.02e23 * el * 1.6e-19; return ((charge * (d * 1e-15)) / volume ** (1 / 3) / face) * 1e6; },
      });
    },
  },
  {
    id: "left-over", name: "What is covered and what is left over",
    spot: "The charge σ on the plates is known, and κ too, or the field. You want the layer on the filling, the charge that is left to make the field, or the field itself.",
    teach: [
      "Think of a debt that is partly paid. The plate shows 10 units on each square meter. Right beside it the filling shows some units of the other sign. What the field gets to see is only the difference.",
      "How is it divided? For every 1 unit that is left over, the filling covers up χ units. That is what χ means. So the plate's charge comes in packets of 1 + χ units, and 1 + χ is κ. With κ = 5 each packet has 5 units: 1 left over, 4 covered. Ten units are two packets: 2 left over, 8 covered.",
      "So two things can be asked, and one division gives you both. Left over is σ / κ. Covered up is the rest, σ − σ / κ, and that is P.",
      "The field in the filling is made by what is left over: E = σ / (κ ε₀). In a thin gap of air beside the filling nothing is covered, and there the field is the full σ / ε₀. That is κ times stronger. This is one reason why sparks inside an insulator begin in small pockets of air.",
    ],
    plan: [
      "Write down the charge on the plates, σ, on each square meter.",
      "Divide by κ: that is what is left over.",
      "Take it away from σ: that is P, the layer on the filling.",
      "For a field, divide what is left over by ε₀.",
      "Read the question again: is it the layer, the rest, or the field?",
    ],
    say: {
      ask: "The filling covers up a part of the charge on the plates. Why can it never cover up all of it?",
      points: ["Something has to hold the charges in the filling apart", "That is the field inside, and it is made by the charge that is left over", "With nothing left over there is no field", "Then the springs pull the charges back, and the layer is gone"],
      model: "The layer on the filling exists only because a field pulls the charges in every atom apart. That field is made by whatever charge is not covered. If the layer covered everything, the field would be zero, the atoms would spring back, and there would be no layer. So a bit must always be left, a small one if the material is very willing.",
    },
    see: {
      demo: { plot: "slabvoltage" },
      guess: "Make the slab 10 mm thick, so that it fills the gap. The charge on the plates never changes here. With κ = 1 the field in the slab is 10 volts per mm. How many are left at κ = 2, at 5 and at 10? And does the last step from 5 to 10 cover up as much as the first one from 1 to 2?",
      saw: "It is 5, then 2, then 1 volt per mm: a half, a fifth and a tenth. That is the share of the charge that is left over. So at κ = 2 the slab covers up half of the charge, at 5 four fifths, and at 10 nine tenths. The first small step did the most, and even at κ = 10 something is left.",
    },
    step: "Easy numbers",
    before: { lesson: "gauss-law", what: "the field of a wide flat layer of charge, and the field σ / ε₀ between two plates" },
    make: (r, level): Made | null => {
      const [stuff, k] = r.pick(STUFF), who = r.pick(PEOPLE);
      if (level === 1) {
        const kind = r.int(0, 2), rest = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), s = k * rest, P = s - rest;
        if (kind < 2) {
          const ask = kind === 0;
          return sum(r, {
            q: `Two plates carry ${num(s)} µC on each square meter. The gap between them is full of ${stuff}, for which κ is ${k}. ${ask ? `How much charge shows on each square meter of the face of the ${stuff}?` : "How much of the charge on each square meter is left uncovered, to make the field?"}`,
            unit: "µC", v: ask ? P : rest, why: ask ? `Left over is ${num(s)} / ${k} = ${rest} µC. So the ${stuff} covers up ${num(s)} − ${rest} = ${num(P)} µC.` : `The field is ${k} times weaker than without the filling, and it is made by what is left over: ${num(s)} / ${k} = ${rest} µC.`,
            miss: [
              [ask ? rest : P, "stopped-early", ask ? `That is what is left over to make the field. The layer on the ${stuff} is the other part.` : "That is the part that is covered up, the layer itself. The question asks for the rest.", ask ? `${num(s)} / ${k} = ${rest} µC` : `${num(s)} − ${rest} = ${num(P)} µC`],
              [s, ask ? "glass-like-metal" : "nothing-happens", ask ? "In metal the layer would cover everything. In an insulator some field must stay, to keep the charges apart." : "That is all the charge on the plate. The filling shows a layer of the other sign right beside it.", `All ${num(s)} µC`],
              [ask ? (k - 1) * s : s / (k - 1), "chi-for-kappa", ask ? "κ − 1 compares the layer with what is left over, not with the whole charge on the plates." : "You divided by κ − 1. For each unit that is left over there are κ units in all.", ask ? `(${k} − 1) × ${num(s)} = ${num((k - 1) * s)} µC` : `${num(s)} / (${k} − 1) = ${num(s / (k - 1))} µC`],
              [k * s, "upside-down", "The filling can never show more than the plate that pulls at it. Divide by κ here.", `${k} × ${num(s)} = ${num(k * s)} µC`],
            ],
            hint: ask ? "First find what is left over to make the field: σ divided by κ." : `The field is ${k} times weaker than without the filling. And the field is made by what is left over.`,
            sol: [`With the filling the field is ${k} times weaker, and the field is made by the charge that is left over.`, `Left over: ${num(s)} / ${k} = ${rest} µC on each square meter.`, ...(ask ? [`The rest is covered by the layer: ${num(s)} − ${rest} = ${num(P)} µC.`] : [])],
            sense: `The two parts, ${num(P)} covered and ${rest} left over, stand to each other as ${num(k - 1)} to 1. That is χ.`,
            proof: () => (ask ? layer(s, k) : s - layer(s, k)),
          });
        }
        const [test, it] = r.pick(([["A sheet of ceramic", "ceramic", 5, 10], ["A sheet of plastic", "plastic", 2, 8], ["A pane of old glass", "glass", 3.8, 10], ["A layer of resin", "resin", 2.5, 6]] as const).filter(([, , least, most]) => k >= least && k <= most));
        return sum(r, {
          q: `Two metal plates carry ${num(s)} µC on each square meter, plus on one and minus on the other. ${test} fills the gap between them and shows ${num(P)} µC on each square meter of its face. What is κ of this ${it}?`,
          unit: "", v: k, why: `Left over is ${num(s)} − ${num(P)} = ${rest} µC. The field is as many times weaker as ${num(s)} is larger than ${rest}: ${k} times.`,
          miss: [
            [k - 1, "chi-for-kappa", "You compared the layer with what is left over. That is χ. κ compares the whole charge with it.", `${num(P)} / ${rest} = ${num(k - 1)}`],
            [s / P, "part-left-out", "You compared the plate with the layer. But the field is made by the difference of the two.", `${num(s)} / ${br(P)} = ${num(s / P)}`],
            [1 / k, "upside-down", "That is how much of the field is left. κ says how many times weaker it is.", `${rest} / ${br(s)} = ${num(1 / k)}`],
            [rest, "stopped-early", "That is the charge that is left over, in µC. κ compares it with the whole.", `${num(s)} − ${num(P)} = ${rest}`],
          ],
          hint: "What is left over to make the field? How many times weaker is that than the whole charge?",
          sol: [`Left over: ${num(s)} − ${num(P)} = ${rest} µC on each square meter.`, `Without the filling all ${num(s)} µC would make the field. Now only ${rest} do, so the field is ${num(s)} / ${rest} = ${k} times weaker.`, `That factor is κ = ${k}.`],
          sense: "The layer is smaller than the charge on the plate, as it must be, and so κ comes out above 1.",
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
              [E0, "nothing-happens", `That is the field for an empty gap. The layers on the ${stuff} cover up a part of the charge.`, `${s} × 10⁻⁶ / (8.85 × 10⁻¹²) = ${num(E0)} kV/m`],
              [E0 * (1 - 1 / k), "stopped-early", "That is the field that the covered charge would make. The field that is there comes from the rest.", `${num(E0)} × ${num(1 - 1 / k)} = ${num(E0 * (1 - 1 / k))} kV/m`],
              [E0 / (k - 1), "chi-for-kappa", "You divided by κ − 1. The field goes down by the whole κ.", `${num(E0)} / ${br(k - 1)} = ${num(E0 / (k - 1))} kV/m`],
              [E0 * k, "upside-down", "The filling cannot make the field stronger. Divide by κ.", `${num(E0)} × ${k} = ${num(E0 * k)} kV/m`],
            ],
            hint: "How much charge is left over on each square meter? Divide that by ε₀ = 8.85 × 10⁻¹².",
            sol: [`Left over on each square meter: ${s} / ${k} = ${num(s / k)} µC.`, `A field between plates is this charge divided by ε₀: ${num(s / k)} × 10⁻⁶ / (8.85 × 10⁻¹²) = ${num(E * 1000)} V/m.`, `That is ${num(E)} kV/m.`],
            sense: `Empty plates with this charge would have ${num(E0)} kV/m. ${E0 > 3000 ? "In air that would make sparks, for air breaks down at about 3,000 kV/m. The filling prevents it." : "The filling makes it weaker, as it must."}`,
            proof: () => (((s - layer(s, k)) * 1e-6) / EPSILON) / 1000,
          });
        }
        if (kind === 1) {
          const E = r.pick([0.2, 0.5, 0.8, 1, 1.5, 2, 3, 4, 5, 8, 10]), P = (k - 1) * EPSILON * E * 1e6 * 1e6, D = (P * k) / (k - 1), plate = r.chance(0.4);
          return sum(r, {
            q: `In a sheet of ${stuff} (κ = ${k}) between two plates the field is ${num(E)} million volts per meter. How many µC ${plate ? "sit on each square meter of the plates" : `show on each square meter of the face of the ${stuff}`}?`,
            unit: "µC", v: plate ? D : P, why: plate ? `The plates must carry κ ε₀ E = ${k} × 8.85 × 10⁻¹² × ${num(E)} × 10⁶ = ${num(D)} × 10⁻⁶ C.` : `P = (κ − 1) ε₀ E = ${num(k - 1)} × 8.85 × 10⁻¹² × ${num(E)} × 10⁶ = ${num(P)} × 10⁻⁶ C.`,
            miss: [
              [plate ? P : D, "chi-for-kappa", plate ? "You used κ − 1. That gives the layer on the filling. The plates also carry the part that makes the field." : "You used κ. That gives all the charge on the plates. The layer on the filling is less, by the part that is left over.", `${plate ? num(k - 1) : k} × 8.85 × ${num(E)} = ${num(plate ? P : D)}`],
              [D / k, "stopped-early", "That is ε₀ E, the charge that is left over to make the field.", `8.85 × ${num(E)} = ${num(D / k)}`],
              [(plate ? D : P) * 10, "powers-of-ten", "One power of ten too many. −12 + 6 is −6, and that is a µC.", `${num((plate ? D : P) * 10)} µC`],
              [D / k / k, "upside-down", "Do not divide by κ here. The field that you know is already the weak one, in the filling.", `8.85 × ${num(E)} / ${k} = ${num(D / k / k)}`],
            ],
            hint: "ε₀ E is the charge that is left over. How many times as much is covered, and how much is there in all?",
            sol: [`Left over is what makes the field: ε₀ E = 8.85 × 10⁻¹² × ${num(E)} × 10⁶ = ${num(D / k)} × 10⁻⁶ C on each square meter.`, `For each unit that is left over the ${stuff} covers up κ − 1 = ${num(k - 1)} units: ${num(P)} µC. That is P.`, ...(plate ? [`On the plates are both parts together: ${num(D / k)} + ${num(P)} = ${num(D)} µC.`] : ["This layer shows on each square meter of its face."])],
            sense: plate ? "This sum has a name of its own, D. It counts only the charge that was put on the plates." : `On the plates there must be more, ${num(D)} µC, or no field would be left.`,
            proof: () => { const s = solve((q) => q - layer(q, k) - EPSILON * E * 1e12, 0, 4000); return plate ? s : layer(s, k); },
          });
        }
        const s = r.pick([10, 12, 15, 20, 24, 30, 40, 50, 60]), P = r.pick([4, 5, 6, 8, 9, 10, 12, 15, 16, 18, 20, 24, 25, 30, 32, 36, 40, 45, 48].filter((p) => p < s && s / (s - p) <= 10 && s / (s - p) >= 1.5)), V0 = r.pick([60, 100, 120, 200, 240, 300, 400, 600]), v = (V0 * (s - P)) / s;
        return sum(r, {
          q: `Empty plates carry ${s} µC on each square meter and have a voltage of ${V0} V. They are cut off. ${who} fills the gap with an unknown plastic, and on each square meter of its face ${P} µC show. What is the voltage now?`,
          unit: "V", v, why: `Of ${s} µC only ${s - P} are left to make the field. So the voltage is ${V0} × ${s - P} / ${s} = ${num(v)} V.`,
          miss: [
            [(V0 * P) / s, "stopped-early", "That is the share that was covered up, so it is the voltage that has gone.", `${V0} × ${P} / ${s} = ${num((V0 * P) / s)} V`],
            [V0, "nothing-happens", "The plates keep their charge, but the layer beside them has the opposite sign and hides a part of it.", `Still ${V0} V`],
            [(V0 * s) / (s - P), "upside-down", "The voltage cannot rise. Less uncovered charge means a weaker field.", `${V0} × ${s} / ${s - P} = ${num((V0 * s) / (s - P))} V`],
          ],
          hint: "Which part of the charge still makes a field? You do not need κ for this.",
          sol: [`The layer covers ${P} of the ${s} µC. Left over are ${s - P} µC.`, "The field, and with it the voltage, goes with the charge that is left over.", `V = ${V0} × ${s - P} / ${s} = ${num(v)} V.`],
          sense: `From this you can also tell κ: ${s} / ${s - P} = ${num(s / (s - P))}.`,
          proof: () => { const k0 = solve((x) => layer(s, x) - P, 1.0001, 60); return area(() => V0 * left(k0), 0, 1); },
        });
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const V = r.pick([0.5, 1, 2, 3, 4, 5, 6, 8, 10]), t = r.pick([0.5, 1, 2, 3, 4, 5]), A = r.pick([20, 50, 80, 100, 200, 400]), E = V / t, plates = k * EPSILON * E * 1e6 * (A / 1e4) * 1e9, v = (plates * (k - 1)) / k;
        if (E > 10) return null;
        return sum(r, {
          q: `A sheet of ${stuff} (κ = ${k}), ${t} mm thick, lies between two metal plates of ${A} cm² each. A supply holds them at ${num(V * 1000)} V. How many nC (10⁻⁹ C) show on one whole face of the ${stuff}?`,
          unit: "nC", v, why: `The field is ${num(V * 1000)} V / ${plain(t / 1000)} m = ${num(E)} × 10⁶ V/m. P = (κ − 1) ε₀ E = ${num(v / A / 1e-1)} × 10⁻⁶ C on each square meter, and the face has ${num(A / 1e4)} m².`,
          miss: [
            [plates, "chi-for-kappa", `That is the charge on the metal plate. The face of the ${stuff} shows less, by the part that makes the field.`, `${k} × 8.85 × 10⁻¹² × ${num(E)} × 10⁶ × ${num(A / 1e4)} = ${num(plates)} × 10⁻⁹ C`],
            [plates / k, "stopped-early", "That is ε₀ E times the area, the charge that is left over to make the field.", `8.85 × 10⁻¹² × ${num(E)} × 10⁶ × ${num(A / 1e4)} = ${num(plates / k)} × 10⁻⁹ C`],
            [v / k, "wrong-thing-fixed", "You divided the field by κ once more. The supply holds the voltage, so the field in the sheet is V / d, whatever fills the gap.", `${num(v)} / ${k} = ${num(v / k)} nC`],
            [v * 100, "powers-of-ten", "A square meter has 10,000 square centimeters, not 100.", `${A} cm² taken for ${num(A / 100)} m²`],
          ],
          hint: "The voltage and the thickness give the field in the sheet. Then P = (κ − 1) ε₀ E, and then the area.",
          sol: [`The supply holds the voltage, so the field in the sheet is V / d = ${num(V * 1000)} / ${plain(t / 1000)} = ${num(E)} × 10⁶ V/m.`, `Left over is ε₀ E = 8.85 × 10⁻¹² × ${num(E)} × 10⁶ = ${num(8.85 * E)} × 10⁻⁶ C on each square meter.`, `The ${stuff} covers up ${num(k - 1)} times as much: P = ${num((v / A) * 10)} × 10⁻⁶ C on each square meter.`, `The face has ${num(A / 1e4)} m², so it shows ${num(v)} × 10⁻⁹ C, or ${num(v)} nC.`],
          sense: `The metal plate beside it carries ${num(plates)} nC, more than the layer, as it must.`,
          proof: () => { const q = solve((x) => (((x - layer(x, k)) / (A / 1e4)) * 1e-9 * (t / 1000)) / EPSILON - V * 1000, 0, 1e7); return layer(q, k); },
        });
      }
      if (kind === 1) {
        const t = r.pick([1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), v = (3 * t) / k, [flaw, where] = r.pick([["a thin flat crack full of air", "crack"], ["a thin flat bubble of air", "bubble"], ["a thin layer of trapped air", "layer of air"]] as const);
        return sum(r, {
          q: `A plate of ${stuff} (κ = ${k}), ${t} mm thick, separates two pieces of metal. By mistake ${flaw} is left inside it, lying across the field. Say that air breaks down at 3 million volts per meter. At how many kilovolts between the pieces of metal does the ${where} begin to spark?`,
          unit: "kV", v, why: `In the thin ${where} the field is ${k} times as strong as in the ${stuff}. So the ${stuff} may have only 3 / ${k} = ${num(3 / k)} million volts per meter, and over ${t} mm that is ${num(v)} kV.`,
          miss: [
            [3 * t, "nothing-happens", `You gave the ${where} the same field as the ${stuff}. But at its faces the ${stuff} covers up most of the charge, and the air does not.`, `3 × ${t} = ${num(3 * t)} kV`],
            [3 * t * k, "upside-down", `It is the other way around. The field in the air is stronger than in the ${stuff}, not weaker.`, `3 × ${k} × ${t} = ${num(3 * t * k)} kV`],
            [(3 * t) / (k - 1), "chi-for-kappa", "You used κ − 1. The fields compare with the whole κ.", `3 × ${t} / ${br(k - 1)} = ${num((3 * t) / (k - 1))} kV`],
          ],
          hint: `ε₀ E + P is the same on both sides of the face. How much stronger does that make the field in the ${where}?`,
          sol: [`Across the face the sum ε₀ E + P stays the same. In the ${stuff} it is κ ε₀ E, in the air just ε₀ E.`, `So the field in the thin ${where} is ${k} times as strong as in the ${stuff}.`, `It reaches 3 million volts per meter when the ${stuff} has 3 / ${k} = ${num(3 / k)} million volts per meter.`, `Nearly all the thickness is ${stuff}, so the voltage is ${num(3 / k)} × 10⁶ × ${num(t / 1000)} = ${num(v * 1000)} V, or ${num(v)} kV.`],
          sense: `The ${stuff} alone would stand far more. (Very thin gaps of air hold out a little longer than thick ones, so this is on the safe side.) Such sparks slowly eat an insulator from inside, so cable makers work hard to keep air out.`,
          proof: () => solve((V) => { const E = V / t, s = solve((q) => q - layer(q, k) - E, 0, 100 * E + 1); return s - 3; }, 0.001, 200),
        });
      }
      const [other, k2] = r.pick(STUFF.filter(([, x]) => x !== k)), s = r.pick([10, 12, 20, 24, 30, 40, 50, 60]), v = s * (1 / k2 - 1 / k), P1 = s - s / k, P2 = s - s / k2;
      return sum(r, {
        q: `Two layers fill the gap between a plus plate and a minus plate: ${stuff} (κ = ${k}) next to the plus plate, then ${other} (κ = ${k2}) next to the minus plate. Each plate carries ${s} µC on each square meter. What net charge, with its sign, shows on each square meter where the two layers meet?`,
        unit: "µC", v, why: `The ${stuff} ends there with +${num(P1, 5)} µC, and the ${other} begins with −${num(P2, 5)} µC. Together that is ${num(v)} µC.`,
        miss: [
          [-v, "upside-down", `The size is right. P points away from the plus plate. So the ${stuff} shows plus at the border, and the ${other} shows minus.`, `${num(P2, 5)} − ${num(P1, 5)} = ${num(-v)} µC`],
          [P1 + P2, "polarized-is-charged", "Both layers have charge at the border, but of opposite kinds. They partly cancel.", `${num(P1, 5)} + ${num(P2, 5)} = ${num(P1 + P2)} µC`],
          [P1, "part-left-out", `That is only the end of the ${stuff}. The ${other} begins at the same place, with charge of its own.`, `${s} − ${s} / ${k} = ${num(P1, 5)} µC`],
        ],
        hint: "Find P in each layer first. At the border one layer shows its plus end and the other its minus end.",
        sol: [`Both layers have the same ε₀ E + P, namely the ${s} µC of the plates.`, `In the ${stuff} ${s} / ${k} = ${num(s / k, 5)} are left over, so P = ${num(P1, 5)} µC. In the ${other} ${s} / ${k2} = ${num(s / k2, 5)} are left over, so P = ${num(P2, 5)} µC.`, `Both P point away from the plus plate. At the border the first layer shows its plus end, the second its minus end.`, `${num(P1, 5)} − ${num(P2, 5)} = ${num(v)} µC on each square meter.`],
        sense: `The field gets ${v > 0 ? "stronger" : "weaker"} when it passes the border, from ${num(s / k, 5)} to ${num(s / k2, 5)} in units of charge left over. ${v > 0 ? "A plus" : "A minus"} layer does just that.`,
        proof: () => (s - layer(s, k2)) - (s - layer(s, k)),
      });
    },
  },
  {
    id: "field-at-a-face", name: "What a field does at a surface",
    spot: "A field goes from air into an insulator, or out of it, straight or at a slant. You want its strength inside, or the way it leans.",
    teach: [
      "Draw a slanted stick that stands on a table. It has a height, and its foot is some way off to the side of its tip. Now make the height four times smaller and leave the way to the side as it was. The stick leans over much more. A field line that enters glass does just this.",
      "The height is the part of the field that goes straight through the surface. There lies the layer of shifted charge, and it covers up a part. So this part gets κ times weaker. The way to the side is the part along the surface. No layer lies in its way, so it stays as it was.",
      "For the lean, compare the two parts. In air it may be 100 along for 400 straight through, 1 in 4. In a material with κ = 4 it is 100 along for 100 through, 1 in 1. So the tangent of the lean gets κ times larger: tan θ inside = κ tan θ outside.",
      "On the way out everything runs backward. The part straight through gets κ times stronger, and the line stands up again.",
    ],
    plan: [
      "Cut the field into a part straight through the surface and a part along it.",
      "Going in: divide the first part by κ. Going out: multiply it by κ.",
      "Leave the part along the surface alone.",
      "Put the two together again with Pythagoras, or take along over through for the tangent.",
      "Check: inside the insulator the line must lean over more than outside.",
    ],
    say: {
      ask: "Why does only one part of the field get weaker inside glass, and not all of it?",
      points: ["The shifted charge shows as a layer on the face", "This layer works against the part that goes straight through it", "Along the surface nothing sticks out, so nothing is covered", "If the part along the surface did change, a round trip along the face would give energy for nothing"],
      model: "The field is weakened by the layers of charge on the faces. Such a layer appears where the shift goes straight out through a face, and it works against that part of the field. The part along the surface only shifts charges alongside, so it makes no layer. It must also be the same on both sides, or I could carry a charge out along one side and back along the other and gain energy every time.",
    },
    step: "A coin and a loop",
    before: { lesson: "flux-and-circulation", what: "what flows out of a closed box, and the work around a closed loop" },
    make: (r, level): Made | null => {
      const [stuff, k] = r.pick(STUFF), deg = (x: number) => (x * 180) / Math.PI, rad = (x: number) => (x * Math.PI) / 180;
      /** The part straight through, inside: the layer s on the face takes away s, and s is itself κ − 1 times what is left. */
      const through = (air: number) => air - layer(air, k);
      if (level === 1) {
        const kind = r.int(0, 3), n = r.pick([20, 30, 40, 50, 60, 80, 100, 150, 200, 300, 400, 500]), big = k * n, thing = r.pick([`a flat plate of ${stuff}`, `a flat block of ${stuff}`, `a thick sheet of ${stuff}`]);
        if (kind === 0) return sum(r, {
          q: `In the air a field of ${num(big)} V/m goes straight through the surface of ${thing} (κ = ${k}). How strong is it just inside?`,
          unit: "V/m", v: n, why: `The part straight through the surface gets κ times weaker, and here that is all of it: ${num(big)} / ${k} = ${n} V/m.`,
          miss: [
            [big, "nothing-happens", `The ${stuff} is neutral, but a layer of shifted charge lies on its face and covers up a part of the field.`, `Still ${num(big)} V/m`],
            [k * big, "upside-down", "An insulator never makes this part stronger inside. Divide by κ.", `${k} × ${num(big)} = ${num(k * big)} V/m`],
            [0, "glass-like-metal", `That would be so in metal. In ${stuff} some field is left, or nothing would hold its charges apart.`, "No field inside"],
            [big / (k - 1), "chi-for-kappa", "You divided by κ − 1. The field goes down by the whole κ.", `${num(big)} / ${br(k - 1)} = ${num(big / (k - 1))} V/m`],
          ],
          hint: "All of this field goes straight through the surface. What happens to that part?",
          sol: ["The field goes straight through the surface, so it has no part along it.", `This part gets κ times weaker: ${num(big)} / ${k} = ${n} V/m.`],
          sense: "The missing part ends on the layer of charge that lies on the face.",
          proof: () => through(big),
        });
        if (kind === 1) return sum(r, {
          q: `Above ${thing} (κ = ${k}) a field of ${n} V/m runs exactly along the surface. How strong is the field just below the surface, inside the ${stuff}?`,
          unit: "V/m", v: n, why: `The part along a surface is the same on both sides: ${n} V/m.`,
          miss: [
            [n / k, "whole-field-shrinks", "Only a field that goes straight through a face is weakened by it. Along this face nothing sticks out, so nothing is covered up.", `${n} / ${k} = ${num(n / k)} V/m`],
            [0, "glass-like-metal", `In metal it would be zero, on both sides. In ${stuff} the field goes on.`, "No field inside"],
            [k * n, "upside-down", "Nothing makes this part stronger. Out along the face and back below it must take as much work as it gives.", `${k} × ${n} = ${num(k * n)} V/m`],
          ],
          hint: "Think of a thin loop: out along the surface in the air, and back just inside.",
          sol: [`This field lies along the surface, so no part of it goes through.`, "Carry a charge a step along the surface in the air and back just inside. All in all this must take no work.", `So the field is equally strong on both sides: ${n} V/m.`],
          sense: "If it were weaker inside, each round trip would give energy for nothing.",
          // Look for a field inside for which a round trip of a charge gives no energy.
          proof: () => solve((inside) => { const step = 0.01; return inside * step - n * step; }, 0, 10 * n),
        });
        if (kind === 2) return sum(r, {
          q: `Inside ${thing} (κ = ${k}) a field of ${n} V/m goes straight toward the surface. How strong is it in the air just outside?`,
          unit: "V/m", v: big, why: `On the way out the part straight through gets κ times stronger: ${k} × ${n} = ${num(big)} V/m.`,
          miss: [
            [n / k, "upside-down", "That is the way in. Here you go out into the air, where nothing covers up the charge any more.", `${n} / ${k} = ${num(n / k)} V/m`],
            [n, "nothing-happens", `Between inside and outside lies the layer on the face of the ${stuff}. It adds a field of its own.`, `Still ${n} V/m`],
            [(k - 1) * n, "stopped-early", "That is what the layer on the face adds. The field from inside is there as well.", `(${k} − 1) × ${n} = ${num((k - 1) * n)} V/m`],
          ],
          hint: `The part straight through is κ times weaker in the ${stuff} than in the air. Which of the two do you know?`,
          sol: [`Straight through the surface, the field in the ${stuff} is ${k} times weaker than in the air.`, `Here you know the weak one, ${n} V/m. So in the air it is ${k} × ${n} = ${num(big)} V/m.`],
          sense: "The extra field lines start on the layer of charge at the face.",
          proof: () => solve((air) => through(air) - n, 0, 200 * n),
        });
        const t = r.pick([20, 30, 50, 60, 100]), parts = r.chance(0.5);
        return sum(r, {
          q: `A field in air has ${num(big)} V/m straight through the surface of ${thing} (κ = ${k}) and ${t} V/m along it. Inside, how strong is the part ${parts ? "along the surface" : "straight through"}?`,
          unit: "V/m", v: parts ? t : n, why: parts ? `The part along the surface stays as it is: ${t} V/m.` : `This part gets κ times weaker: ${num(big)} / ${k} = ${n} V/m.`,
          miss: parts ? [
            [t / k, "whole-field-shrinks", "Only the other part is divided by κ. Along the face no layer of charge lies in the way.", `${t} / ${k} = ${num(t / k)} V/m`],
            [n, "stopped-early", "That is the part straight through, and it does shrink. The question is about the part along the surface.", `${num(big)} / ${k} = ${n} V/m`],
            [k * t, "upside-down", "Nothing makes this part stronger. It is the same on both sides.", `${k} × ${t} = ${num(k * t)} V/m`],
          ] : [
            [big, "nothing-happens", "This part meets the layer of charge on the face, and that covers up a part of it.", `Still ${num(big)} V/m`],
            [t, "stopped-early", "That is the part along the surface. The one straight through is asked.", `${t} V/m`],
            [k * big, "upside-down", "An insulator makes this part weaker, not stronger.", `${k} × ${num(big)} = ${num(k * big)} V/m`],
            [big / (k - 1), "chi-for-kappa", "You divided by κ − 1. This part goes down by the whole κ.", `${num(big)} / ${br(k - 1)} = ${num(big / (k - 1))} V/m`],
          ],
          hint: "The two parts have two different rules. Which part meets a layer of charge?",
          sol: ["Treat the two parts one by one.", "The part straight through is weakened by the layer on the face, κ times.", parts ? `The part along the surface meets no layer, so it stays ${t} V/m.` : `So it is ${num(big)} / ${k} = ${n} V/m.`],
          sense: `Inside there are now ${n} through and ${t} along. The line leans over more than in the air.`,
          proof: () => (parts ? solve((x) => (x - t) * 0.01, 0, 10 * t) : through(big)),
        });
      }
      if (level === 2) {
        const [n, t, c] = r.pick([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17], [1, 1, 0], [2, 1, 0], [1, 2, 0], [3, 1, 0], [3, 2, 0], [2, 3, 0]] as const), u = r.pick([10, 20, 30, 50, 100]), T = t * u, N = n * u, air = k * N;
        if (c > 0) {
          const v = c * u;
          return sum(r, {
            q: `In air a field has ${num(air)} V/m straight through a flat surface of ${stuff} (κ = ${k}) and ${num(T)} V/m along it. How strong is the whole field just inside the ${stuff}?`,
            unit: "V/m", v, why: `Straight through ${num(air)} / ${k} = ${num(N)}, along still ${num(T)}. Together √(${num(N)}² + ${num(T)}²) = ${num(v)} V/m.`,
            miss: [
              [Math.hypot(air, T) / k, "whole-field-shrinks", "You divided the whole field by κ. The part along the surface does not get weaker.", `√(${num(air)}² + ${num(T)}²) / ${k} = ${num(Math.hypot(air, T) / k)} V/m`],
              [Math.hypot(air, T / k), "whole-field-shrinks", "You divided the wrong part. The one straight through meets the layer of charge, the one along the surface does not.", `√(${num(air)}² + ${num(T / k)}²) = ${num(Math.hypot(air, T / k))} V/m`],
              [N, "stopped-early", "That is only the part straight through. The part along the surface is there as well.", `${num(air)} / ${k} = ${num(N)} V/m`],
              [Math.hypot(air, T), "nothing-happens", "That is the field in the air. Inside, the layer on the face has covered up some of it.", `√(${num(air)}² + ${num(T)}²) = ${num(Math.hypot(air, T))} V/m`],
            ],
            hint: "First find the two parts inside. Then put them together at a right angle.",
            sol: [`Straight through: κ times weaker, ${num(air)} / ${k} = ${num(N)} V/m.`, `Along the surface: as before, ${num(T)} V/m.`, `The two are at a right angle: √(${num(N)}² + ${num(T)}²) = ${num(v)} V/m.`],
            sense: `The field in the air was ${num(Math.hypot(air, T))} V/m. It got weaker, but not ${k} times.`,
            proof: () => through(air) / Math.cos(Math.atan2(T, through(air))),
          });
        }
        const v = deg(Math.atan2(T, N)), before = deg(Math.atan2(T, air));
        return sum(r, {
          q: `In air a field has ${num(air)} V/m straight through a flat surface of ${stuff} (κ = ${k}) and ${num(T)} V/m along it. By how many degrees does it lean away from straight through, just inside the ${stuff}?`,
          unit: "°", v, why: `Inside there are ${num(N)} V/m through and ${num(T)} along. The tangent of the lean is ${num(T)} / ${br(N)} = ${num(t / n)}, and that is ${num(v)}°.`,
          miss: [
            [before, "whole-field-shrinks", "That is the lean in the air. It would stay only if both parts got weaker alike.", `The angle with the tangent ${num(T)} / ${br(air)} is ${num(before)}°`],
            [deg(Math.atan2(T / k, air)), "bends-like-light", "You made the line stand up straighter, as a ray of light does. Here the part that goes through gets weaker, so the line leans over.", `Tangent ${num(T / k)} / ${br(air)}: ${num(deg(Math.atan2(T / k, air)))}°`],
            [90 - v, "stopped-early", "That is the angle between the field and the surface. The question counts from straight through.", `Tangent ${num(N)} / ${br(T)}: ${num(90 - v)}°`],
          ],
          hint: "Find both parts inside. The tangent of the lean is the part along divided by the part through.",
          sol: [`Straight through: ${num(air)} / ${k} = ${num(N)} V/m inside.`, `Along the surface: still ${num(T)} V/m.`, `The tangent of the lean is along divided by through: ${num(T)} / ${br(N)} = ${num(t / n)}.`, `The angle with this tangent is ${num(v)}°.`],
          sense: `In the air it leaned by only ${num(before)}°.`,
          proof: () => deg(Math.acos(through(air) / Math.hypot(through(air), T))),
        });
      }
      const kind = r.int(0, 3), th = r.pick([5, 8, 10, 12, 15, 20, 25, 30, 35, 40, 45]), tan = Math.tan(rad(th));
      if (kind === 0) {
        const v = deg(Math.atan(k * tan));
        return sum(r, {
          q: `In air a field line comes in ${th}° away from straight through a flat surface of ${stuff} (κ = ${k}). How far from straight through does it run inside?`,
          unit: "°", v, why: `Inside, the tangent is κ times as large: ${k} × tan ${th}° = ${num(k * tan)}, and that belongs to ${num(v)}°.`,
          miss: [
            [deg(Math.atan(tan / k)), "bends-like-light", "You let it stand up, as a ray of light does. A field line leans over, because the part that goes through gets weaker.", `tan ${th}° / ${k} = ${num(tan / k)}, so ${num(deg(Math.atan(tan / k)))}°`],
            [th, "whole-field-shrinks", "The direction stays only if both parts shrink alike. The part along the surface does not shrink.", `Still ${th}°`],
            [k * th, "grows-evenly", "It is the tangent that gets κ times larger, not the angle.", `${k} × ${th} = ${num(k * th)}°`],
          ].filter(([x]) => (x as number) < 90) as Sum["miss"],
          hint: "The tangent of the lean is the part along the surface divided by the part straight through. Which of the two changes?",
          sol: [`Take a field with 100 straight through in the air. At ${th}° it has 100 × tan ${th}° = ${num(100 * tan)} along the surface.`, `Inside, the part straight through is 100 / ${k} = ${num(100 / k)}. The part along the surface is still ${num(100 * tan)}.`, `The tangent of the lean is ${num(100 * tan)} / ${br(100 / k)} = ${num(k * tan)}.`, `That belongs to an angle of ${num(v)}°.`],
          sense: "It can come close to 90° but never go beyond, because some part always goes through.",
          proof: () => deg(Math.acos(through(100) / Math.hypot(through(100), 100 * tan))),
        });
      }
      if (kind === 1) {
        const a = r.pick([30, 40, 45, 50, 55, 60, 65, 70, 75, 80]), v = deg(Math.atan(Math.tan(rad(a)) / k));
        return sum(r, {
          q: `Inside a block of ${stuff} (κ = ${k}) a field runs toward a flat face, ${a}° away from straight through. How far from straight through does it run in the air outside?`,
          unit: "°", v, why: `Outside, the part straight through is ${k} times as strong, so the tangent is ${k} times smaller: ${num(Math.tan(rad(a)))} / ${k} = ${num(Math.tan(rad(a)) / k)}, and that is ${num(v)}°.`,
          miss: [
            [deg(Math.atan(Math.tan(rad(a)) * k)), "upside-down", "That is the way from air into the insulator. Going out, the part straight through gets stronger, and the line stands up.", `${k} × ${num(Math.tan(rad(a)))} = ${num(k * Math.tan(rad(a)))}, so ${num(deg(Math.atan(Math.tan(rad(a)) * k)))}°`],
            [a, "whole-field-shrinks", "The part along the surface stays, and the part straight through changes. So the direction must change.", `Still ${a}°`],
            [a / k, "grows-evenly", "It is the tangent that gets κ times smaller, not the angle.", `${a} / ${k} = ${num(a / k)}°`],
          ],
          hint: "Going out, the part straight through gets κ times stronger. What does that do to the tangent of the lean?",
          sol: [`Take 100 straight through inside. At ${a}° there are 100 × tan ${a}° = ${num(100 * Math.tan(rad(a)))} along the surface.`, `Outside, the part straight through is ${k} times as strong, ${num(100 * k)}. The part along the surface stays.`, `The tangent is ${num(100 * Math.tan(rad(a)))} / ${br(100 * k)} = ${num(Math.tan(rad(a)) / k)}.`, `That belongs to ${num(v)}°.`],
          sense: "Outside, the line stands up more. Whatever the field does inside, near a material with a very large κ it leaves the surface nearly straight, as it does with metal.",
          proof: () => { const out = solve((x) => through(x) - 100, 0, 5000); return 90 - deg(Math.atan2(out, 100 * Math.tan(rad(a)))); },
        });
      }
      if (kind === 2) {
        const inside = Math.round(deg(Math.atan(k * tan))), kk = Math.tan(rad(inside)) / tan;
        if (inside <= th + 5 || inside > 80) return null;
        return sum(r, {
          q: `A field line in air reaches a flat plate of an unknown material ${th}° away from straight through. Inside it runs ${inside}° away from straight through. What is κ of the material?`,
          unit: "", v: kk, why: `The part along the surface is the same, so the tangents compare like κ: tan ${inside}° / tan ${th}° = ${num(Math.tan(rad(inside)), 4)} / ${br(tan, 4)} = ${num(kk)}.`,
          miss: [
            [inside / th, "grows-evenly", "You compared the angles. It is their tangents that go with κ.", `${inside} / ${th} = ${num(inside / th)}`],
            [1 / kk, "upside-down", "κ cannot be below 1. Put the larger tangent, the one inside, on top.", `${num(tan, 4)} / ${br(Math.tan(rad(inside)), 4)} = ${num(1 / kk)}`],
            [(Math.sin(rad(inside)) / Math.sin(rad(th))), "bends-like-light", "You compared the sines, as one does for a ray of light. For a field the two parts give the tangents.", `sin ${inside}° / sin ${th}° = ${num(Math.sin(rad(inside)) / Math.sin(rad(th)))}`],
          ],
          hint: "The part along the surface is the same on both sides. Express each lean as along divided by through.",
          sol: ["The tangent of each lean is the part along the surface divided by the part straight through.", `Along the surface the field is the same. Straight through it is κ times weaker inside, so the tangent inside is κ times as large.`, `κ = tan ${inside}° / tan ${th}° = ${num(Math.tan(rad(inside)), 4)} / ${br(tan, 4)} = ${num(kk)}.`],
          sense: "The line leans over more inside, so κ comes out above 1, as it must.",
          proof: () => solve((x) => { const n = 100 - layer(100, x); return deg(Math.atan2(100 * tan, n)) - inside; }, 1.0001, 80),
        });
      }
      const E = r.pick([200, 300, 400, 500, 600, 800, 1000, 1500, 2000, 3000]), n = E * Math.cos(rad(th)), v = EPSILON * n * (1 - 1 / k) * 1e9;
      return sum(r, {
        q: `In air a field of ${num(E)} V/m meets a flat face of ${stuff} (κ = ${k}), ${th}° away from straight through. How many nC (10⁻⁹ C) of shifted charge show on each square meter of this face?`,
        unit: "nC", v, why: `Straight through go ${num(E)} × cos ${th}° = ${num(n, 4)} V/m outside and ${num(n / k, 4)} inside. The jump of ${num(n - n / k, 4)} V/m times ε₀ is the charge: ${num(v)} nC.`,
        miss: [
          [EPSILON * n * 1e9, "glass-like-metal", "That would be the layer on metal, where the whole part straight through is stopped. In an insulator some of it goes on.", `8.85 × 10⁻¹² × ${num(n, 4)} = ${num(EPSILON * n * 1e9)} × 10⁻⁹ C`],
          [EPSILON * E * (1 - 1 / k) * 1e9, "whole-field-shrinks", "You used the whole field. Only the part straight through the face makes charge show there.", `8.85 × 10⁻¹² × ${num(E)} × (1 − 1/${k}) = ${num(EPSILON * E * (1 - 1 / k) * 1e9)} × 10⁻⁹ C`],
          [(EPSILON * n * 1e9) / k, "stopped-early", "That is ε₀ times the field that goes on inside. The layer accounts for the part that is missing.", `8.85 × 10⁻¹² × ${num(n / k, 4)} = ${num((EPSILON * n * 1e9) / k)} × 10⁻⁹ C`],
        ],
        hint: "Take the part straight through, outside and inside. A layer of charge makes the field jump by its charge divided by ε₀.",
        sol: [`The part straight through is ${num(E)} × cos ${th}° = ${num(n, 4)} V/m in the air.`, `Inside it is ${num(n, 4)} / ${k} = ${num(n / k, 4)} V/m.`, `So the field jumps by ${num(n - n / k, 4)} V/m at the face. By Gauss's law a jump times ε₀ is the charge on each square meter.`, `8.85 × 10⁻¹² × ${num(n - n / k, 4)} = ${num(v)} × 10⁻⁹ C, or ${num(v)} nC.`],
        sense: `The formula P = (κ − 1) ε₀ E, with the ${num(n / k, 4)} V/m inside, gives the same.`,
        proof: () => layer(EPSILON * n * 1e9, k),
      });
    },
  },
  {
    id: "charges-in-a-liquid", name: "Charges in a liquid",
    spot: "Charged balls or ions sit in oil, water or another liquid that fills all the space, and you want the force, the field, the voltage or the distance.",
    teach: [
      "Drop a plus charge into oil. At once the molecules around it stretch or turn so that their minus ends lie next to it. They wrap it in a cloak of minus. The cloak cannot be as large as the charge, or nothing would be left to hold it. It holds all but one part in κ.",
      "In water κ is 80. So of 80 units of plus, the cloak hides 79, and from outside one unit is felt. That is why every old answer still works, with the charge that makes the field divided by κ: its field, its voltage, and the force on another charge.",
      "The second charge has a cloak as well. But a cloak lies evenly around its own charge and pulls at it from all sides alike, so it does not help and does not hurt. The second charge feels the weakened field with its full strength. One field, one κ.",
      "Everything else is as in empty space: twice the distance, a quarter of the force. And the rule is for a liquid, which can flow around the charges. In a solid the charge sits in a hole, and the answer depends on the hole.",
    ],
    plan: [
      "Pretend that there is no liquid, and work out the force, field or voltage as always.",
      "Divide by κ, once.",
      "Mind the distance: field and force go with 1/r², the voltage and the energy with 1/r.",
      "Check that the liquid makes the answer smaller, and that κ = 1 brings back the old one.",
    ],
    say: {
      ask: "Why does salt come apart in water, but not in cooking oil?",
      points: ["Salt is held together by the pull between plus and minus ions", "In water this pull is about 80 times weaker, because of the cloaks", "Then the bumps of heat are enough to keep the ions apart", "In oil the pull is only about 3 times weaker, and that is not enough"],
      model: "Salt holds together because its plus and minus ions pull at each other. In water each ion wraps itself in water molecules that turn their opposite ends to it, and this hides nearly all of its charge. The pull is about 80 times weaker, and the ordinary bumps of heat keep the ions apart. Oil hides only about two thirds of the charge. The pull stays strong, and the salt stays whole.",
    },
    step: "Two charges in oil",
    before: { lesson: "electrostatics", what: "Coulomb's law, and the voltage around a charge" },
    make: (r, level): Made | null => {
      const [liquid, k] = r.pick(LIQUIDS), who = r.pick(PEOPLE);
      /** The charge that is felt from outside: the charge itself and its cloak. */
      const felt = (q: number) => q - layer(q, k);
      if (level === 1) {
        const kind = r.int(0, 2), f = r.pick([1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), big = num(f * k), pull = r.chance(0.5) ? "pull at each other" : "push each other apart", balls = r.pick(["Two small charged balls", "Two charged glass beads", "Two charged grains of plastic"]);
        if (kind === 0) return sum(r, {
          q: `${balls} in air ${pull} with ${big} µN. ${who} puts both into ${liquid} (κ = ${k}) at the same distance, and they keep their charge. What is the force now?`,
          unit: "µN", v: f, why: `The liquid weakens the field of each charge κ times, so the force is ${big} / ${k} = ${f} µN.`,
          miss: [
            [f / k, "two-cloaks", "You divided by κ twice, once for each charge. A ball's own cloak does not change the force on it.", `${big} / ${k} / ${k} = ${num(f / k)} µN`],
            [f * k, "nothing-happens", "The charges are the same, but the liquid between and around them is polarized and hides most of each charge.", `Still ${big} µN`],
            [f * k * k, "upside-down", "A liquid weakens the force. Divide by κ.", `${big} × ${k} = ${num(f * k * k)} µN`],
          ],
          hint: "The field of the one charge is κ times weaker in the liquid. The other one feels it with its full charge.",
          sol: [`In the liquid each charge gets a cloak, and the field that it makes is ${k} times weaker.`, "The other charge feels this field with its full strength, for its own cloak pulls at it from all sides alike.", `So the force is ${big} / ${k} = ${f} µN.`],
          sense: `${k > 20 ? "In such a liquid charges hardly notice each other any more." : "In an oil the force is weaker, but still easy to notice."}`,
          proof: () => felt(f * k),
        });
        if (kind === 1) return sum(r, {
          q: `${balls} in ${liquid} (κ = ${k}) ${pull} with ${f} µN. They are lifted out into the air. They keep their charge and their distance. What is the force there?`,
          unit: "µN", v: f * k, why: `In the air no cloak hides the charges. The force is κ times as large: ${k} × ${f} = ${big} µN.`,
          miss: [
            [f / k, "upside-down", "That is the way into the liquid. Coming out, the force gets stronger.", `${f} / ${k} = ${num(f / k)} µN`],
            [f, "nothing-happens", "The charges are the same, but in the liquid their cloaks hid most of them.", `Still ${f} µN`],
            [f * k * k, "two-cloaks", "You multiplied by κ for each of the two charges. It counts only once.", `${f} × ${k} × ${k} = ${num(f * k * k)} µN`],
          ],
          hint: "Was the force in the liquid weaker or stronger than in air, and how many times?",
          sol: [`In the liquid the force is ${k} times weaker than in air.`, `So in air it is ${k} times stronger: ${k} × ${f} = ${big} µN.`],
          sense: "Air counts as empty space here, because its κ is 1.0006.",
          proof: () => solve((x) => felt(x) - f, 0, 100 * f * k),
        });
        const test = r.pick(["a new cooling oil", "an unknown clear liquid", "a cleaning fluid", "a liquid from an old bottle"]);
        return sum(r, {
          q: `${balls} ${pull} with ${big} µN in air. In ${test}, at the same distance and with the same charges, it is ${f} µN. What is κ of the liquid?`,
          unit: "", v: k, why: `The force is κ times weaker in the liquid, so κ = ${big} / ${f} = ${k}.`,
          miss: [
            [1 / k, "upside-down", "κ is at least 1. Put the force in air on top.", `${f} / ${big} = ${num(1 / k)}`],
            [Math.sqrt(k), "two-cloaks", "You took a root, as if each charge brought its own factor of κ. There is only one factor in the force.", `√(${big} / ${f}) = ${num(Math.sqrt(k))}`],
            [k - 1, "chi-for-kappa", "You took 1 away. κ compares the two forces as they are.", `${big} / ${f} − 1 = ${num(k - 1)}`],
            [f * k - f, "stopped-early", "That is how much force has gone, in µN. κ says how many times weaker it got.", `${big} − ${f} = ${num(f * k - f)}`],
          ],
          hint: "How many times weaker is the force in the liquid?",
          sol: ["Charges and distance are the same, so only the liquid makes a difference.", `It weakens the force κ times: κ = ${big} / ${f} = ${k}.`],
          sense: k > 60 ? "That is as large as for water." : k > 15 ? "That is typical of a liquid whose molecules are strong dipoles." : "That is typical of an oil.",
          proof: () => solve((x) => f * k - layer(f * k, x) - f, 1.0001, 500),
        });
      }
      if (level === 2) {
        const kind = r.int(0, 2), q1 = r.pick([5, 8, 10, 12, 15, 20, 30, 40]), q2 = r.pick([5, 8, 10, 12, 15, 20, 30, 40]), d = r.pick([2, 3, 4, 5, 6, 8, 10]), F0 = ((COULOMB * q1 * q2 * 1e-18) / (d / 100) ** 2) * 1e6;
        if (kind === 0) {
          const v = F0 / k;
          return sum(r, {
            q: `Two small balls with charges of ${q1} nC and ${q2} nC are ${d} cm apart in a large tank of ${liquid} (κ = ${k}). With how many µN do they push each other? In air 1 / (4 π ε₀) = 8.99 × 10⁹.`,
            unit: "µN", v, why: `Coulomb's law gives ${num(F0, 5)} µN for empty space. The liquid makes that ${k} times smaller: ${num(v)} µN.`,
            miss: [
              [F0, "nothing-happens", "That is the force in air. In the liquid each charge wears a cloak.", `8.99 × 10⁹ × ${num(q1 * q2)} × 10⁻¹⁸ / ${br((d / 100) ** 2)} = ${num(F0 * 1e-6)} N`],
              [v / k, "two-cloaks", "You divided by κ for each of the two charges. It counts only once.", `${num(F0, 5)} / ${k} / ${k} = ${num(v / k)} µN`],
              [(v * d) / 100, "grows-evenly", "You divided by the distance once. The force goes with one over its square.", `8.99 × 10⁹ × ${num(q1 * q2)} × 10⁻¹⁸ / (${k} × ${num(d / 100)}) = ${num((v * d * 1e-6) / 100)} N`],
              [v * 1e-4, "powers-of-ten", "The centimeters went in as they were. In meters the distance is a hundred times smaller, and its square 10,000 times.", `${d} cm taken for ${d} m`],
            ],
            hint: "First the force as if there were no liquid, with the distance in meters. Then divide by κ, once.",
            sol: [`Without the liquid: F = 8.99 × 10⁹ × ${q1} × 10⁻⁹ × ${q2} × 10⁻⁹ / ${br(d / 100)}² = ${num(F0 * 1e-6, 5)} N, or ${num(F0, 5)} µN.`, `The liquid weakens the field of the one charge ${k} times, and the other feels this field with its full charge.`, `F = ${num(F0, 5)} / ${k} = ${num(v)} µN.`],
            sense: `For comparison: a grain of salt weighs about 1 µN${v < 1 ? ", so this force is tiny" : ""}.`,
            // The force is how fast the work changes with the distance.
            proof: () => { const work = (x: number) => (COULOMB * q1 * 1e-9 * felt(q2 * 1e-9)) / x; return -slope(work, d / 100, 1e-5) * 1e6; },
          });
        }
        if (kind === 1) {
          const v = d / Math.sqrt(k);
          return sum(r, {
            q: `Two charged balls in air are ${d} cm apart. ${who} puts them into ${liquid} (κ = ${k}). How far apart must they be there, in cm, to feel the same force as before?`,
            unit: "cm", v, why: `The liquid takes a factor of ${k} from the force. Coming closer by the factor √${k} = ${num(Math.sqrt(k))} brings it back: ${d} / ${br(Math.sqrt(k))} = ${num(v)} cm.`,
            miss: [
              [d / k, "grows-evenly", "You let the force grow evenly as they come closer. It grows with the square, so they need not come so close.", `${d} / ${k} = ${num(d / k)} cm`],
              [d * Math.sqrt(k), "upside-down", "Farther apart the force gets even weaker. They must come closer.", `${d} × ${num(Math.sqrt(k))} = ${num(d * Math.sqrt(k))} cm`],
              [d, "nothing-happens", `At the same distance the force is ${k} times weaker, because the liquid hides most of each charge.`, `Still ${d} cm`],
            ],
            hint: "The force must grow by the factor κ again. How does it grow when the distance shrinks?",
            sol: [`At the same distance the force would be ${k} times weaker.`, "The force goes with 1/r². Three times closer means nine times as strong.", `To win back a factor of ${k}, they must come √${k} = ${num(Math.sqrt(k))} times closer.`, `${d} / ${br(Math.sqrt(k))} = ${num(v)} cm.`],
            sense: "They have to come closer, but by less than the factor κ, because of the square.",
            proof: () => solve((x) => felt(1) / (x * x) - 1 / (d * d), d / 100, d),
          });
        }
        const E0 = (COULOMB * q1 * 1e-9) / (d / 100) ** 2 / 1000, volts = r.chance(0.5), V0 = (E0 * d) / 100, v = (volts ? V0 * 1000 : E0) / k, unit = volts ? "V" : "kV/m", empty = volts ? V0 * 1000 : E0;
        return sum(r, {
          q: `A small ball with ${q1} nC hangs in a large tank of ${liquid} (κ = ${k}). ${volts ? `What is the voltage ${d} cm away from it, counted from far away?` : `How strong is the field ${d} cm away from it, in kV/m?`} In air 1 / (4 π ε₀) = 8.99 × 10⁹.`,
          unit, v, why: `In air it would be ${num(empty)} ${unit}. The cloak hides all but 1/${k} of the charge, so it is ${num(v)} ${unit}.`,
          miss: [
            [empty, "nothing-happens", "That is right for air. The liquid lays a cloak of the opposite charge around the ball.", `${num(empty)} ${unit}`],
            [empty * (1 - 1 / k), "stopped-early", "That belongs to the charge in the cloak. What you feel from outside is the rest.", `${num(empty)} × (1 − 1/${k}) = ${num(empty * (1 - 1 / k))} ${unit}`],
            [volts ? v / (d / 100) : (v * d) / 100, "grows-evenly", volts ? "You divided by the square of the distance. That is the rule for the field. The voltage goes with 1/r." : "You divided by the distance once. The field goes with one over its square.", volts ? `Divided by ${num(d / 100)}²: ${num(v / (d / 100))}` : `Divided by ${num(d / 100)}: ${num((v * d) / 100)}`],
            [empty * k, "upside-down", "The liquid weakens it. Divide by κ.", `${num(empty)} × ${k} = ${num(empty * k)} ${unit}`],
          ],
          hint: `Work it out as if there were no liquid, with the distance in meters. The ${volts ? "voltage" : "field"} goes with ${volts ? "1/r" : "1/r²"}. Then divide by κ.`,
          sol: [`Without the liquid: 8.99 × 10⁹ × ${q1} × 10⁻⁹ / ${br(d / 100)}${volts ? "" : "²"} = ${num(volts ? empty : empty * 1000)} ${volts ? "V" : "V/m"}${volts ? "" : `, or ${num(empty)} kV/m`}.`, `The cloak around the ball hides all but 1/${k} of its charge.`, `So it is ${num(empty)} / ${k} = ${num(v)} ${unit}.`],
          sense: `The cloak holds ${num(layer(q1, k))} nC of the opposite kind, and ${num(q1 - layer(q1, k))} nC are left to be felt.`,
          // The voltage as work along the way in from far off, the field as the slope of the voltage.
          proof: () => (volts ? area((x) => (COULOMB * felt(q1 * 1e-9)) / (x * x), d / 100, d / 5, 4000) + (COULOMB * felt(q1 * 1e-9)) / (d / 5) : -slope((x) => (COULOMB * felt(q1 * 1e-9)) / x, d / 100, 1e-5) / 1000),
        });
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const T = r.pick([290, 295, 300, 305, 310, 320]), z = r.pick([1, 1, 2]), v = ((COULOMB * z * CHARGE ** 2) / (k * BOLTZMANN * T)) * 1e9;
        return sum(r, {
          q: `${z === 1 ? "A plus ion and a minus ion, each with one electron charge" : "A plus ion with two electron charges and a minus ion with one"}, are in ${liquid} (κ = ${k}) at ${T} K. How close, in nanometers, must they come before the energy that binds them is as large as k T, the typical energy of a bump? Here e² / (4 π ε₀) = 2.31 × 10⁻²⁸ J m and k = 1.38 × 10⁻²³ J/K.`,
          unit: "nm", v, why: `The energy is ${z === 1 ? "" : "2 × "}2.31 × 10⁻²⁸ / (${k} r). It equals ${num(BOLTZMANN * T)} J at r = ${num(v)} × 10⁻⁹ m.`,
          miss: [
            [v * k, "nothing-happens", "That is the distance in empty space. The liquid makes the pull and its energy κ times smaller.", `${z === 1 ? "" : "2 × "}2.31 × 10⁻²⁸ / (${num(BOLTZMANN * T)}) = ${num(v * k * 1e-9)} m`],
            [v / k, "two-cloaks", "κ went in twice, once for each ion. It stands only once in the energy.", `${num(v * k)} / ${k} / ${k} = ${num(v / k)} nm`],
            [Math.sqrt(v * 1e-9) * 1e9, "grows-evenly", "You used 1/r², as for the force. The energy goes with 1/r.", `The root of ${num(v * 1e-9)} is ${num(Math.sqrt(v * 1e-9))}`],
            ...(z === 2 ? [[v / 2, "part-left-out", "You counted one electron charge for the plus ion. It has two.", `${num(v)} / 2 = ${num(v / 2)} nm`]] as Sum["miss"] : []),
          ],
          hint: "The energy of two charges is q₁ q₂ / (4 π ε₀ κ r). Set it equal to k T and solve for r.",
          sol: [`The bumps have k T = 1.38 × 10⁻²³ × ${T} = ${num(BOLTZMANN * T)} J.`, `The energy that binds the ions is ${z === 1 ? "" : "2 × "}2.31 × 10⁻²⁸ / (κ r). One κ, because the voltage of the one ion is weakened once.`, `Set equal: r = ${z === 1 ? "" : "2 × "}2.31 × 10⁻²⁸ / (${k} × ${num(BOLTZMANN * T)}) = ${num(v * 1e-9)} m.`, `That is ${num(v)} nm.`],
          sense: k > 60 ? "Ions in salt are 0.28 nm apart. So in water they are almost free as soon as they are a few molecules apart." : `Atoms are about 0.3 nm apart. In ${liquid} the ions feel each other ${v > 5 ? "over many molecules, so they stay together in pairs" : "over several molecules, so they pair up more than in water"}.`,
          proof: () => solve((x) => (COULOMB * z * CHARGE * (CHARGE - layer(CHARGE, k))) / (x * 1e-9) / (BOLTZMANN * T) - 1, 1e-3, 1e3),
        });
      }
      if (kind === 1) {
        const f = r.pick([60, 80, 90, 100, 120, 150, 180, 200, 240, 300]), m = r.pick([0.5, 2, 3, 0.25]), n = r.pick([1, 2, 3]), v = (f * n) / (k * m * m), closer = m < 1;
        return sum(r, {
          q: `Two charged balls in air push each other with ${f} µN. ${who} puts them into ${liquid} (κ = ${k}) ${closer ? (m === 0.5 ? "at half the distance" : "at a quarter of the distance") : `${m === 2 ? "twice" : "three times"} as far apart`}${n === 1 ? "" : `, and gives one of them ${n === 2 ? "twice" : "three times"} its charge`}. What is the force now?`,
          unit: "µN", v, why: `The liquid divides by ${k}, the distance ${closer ? "multiplies" : "divides"} by ${num(closer ? 1 / (m * m) : m * m)}${n === 1 ? "" : `, and the charge multiplies by ${n}`}. That makes ${num(v)} µN.`,
          miss: [
            [(f * n) / (k * m), "grows-evenly", "You let the force change evenly with the distance. It goes with one over the square.", `Factor ${num(1 / m)} for the distance: ${num((f * n) / (k * m))} µN`],
            [(f * n) / (m * m), "nothing-happens", "The liquid was left out. It hides most of each charge and makes the force κ times weaker.", `${num((f * n) / (m * m))} µN`],
            [v / k, "two-cloaks", "You divided by κ twice. The own cloak of a ball does not change the force on it.", `${num(v / k)} µN`],
            [(f * n * m * m) / k, "upside-down", closer ? "Closer together they push harder, not more weakly." : "Farther apart they push more weakly, not harder.", `${num((f * n * m * m) / k)} µN`],
          ],
          hint: "Change one thing at a time: first the liquid, then the distance, with its square, then the charge.",
          sol: [`Into the liquid at the same distance: ${f} / ${k} = ${num(f / k)} µN.`, `The distance: the force goes with 1/r², so it becomes ${closer ? `${num(1 / m)} × ${num(1 / m)} = ${num(1 / (m * m))} times stronger` : `${m} × ${m} = ${num(m * m)} times weaker`}: ${num(f / (k * m * m))} µN.`, ...(n === 1 ? ["The charges did not change."] : [`The charge: ${n} times as much on one ball, ${n} times the force: ${num(v)} µN.`])],
          sense: v > f ? `${1 / (m * m) > k ? "The short distance wins" : "The short distance and the larger charge together win"} over the liquid here.` : "All together it is weaker than it was in air.",
          proof: () => { const q = Math.sqrt((f * 1e-6 * 0.01) / COULOMB), work = (x: number) => (COULOMB * q * n * felt(q)) / x; return -slope(work, 0.1 * m, 1e-6) * 1e6; },
        });
      }
      const R = r.pick([0.5, 1, 1.5, 2, 3, 5, 10]), V = r.pick(k > 10 ? [10, 20, 50, 100, 200] : [100, 200, 500, 1000, 2000, 5000]), v = ((k * (R / 100) * V) / COULOMB) * 1e9;
      return sum(r, {
        q: `A metal ball with a radius of ${R} cm hangs in a large tank of ${liquid} (κ = ${k}). A thin wire keeps it at ${num(V)} V, counted from far away. How many nC are on the ball? In air 1 / (4 π ε₀) = 8.99 × 10⁹.`,
        unit: "nC", v, why: `In air the ball would need R V / (8.99 × 10⁹) = ${num(v / k)} nC. In the liquid the same charge makes ${k} times less voltage, so it takes ${k} times as much: ${num(v)} nC.`,
        miss: [
          [v / k, "nothing-happens", "That is the charge in air. In the liquid a cloak hides most of it, so more is needed for the same voltage.", `${num(R / 100)} × ${num(V)} / (8.99 × 10⁹) = ${num(v / k)} × 10⁻⁹ C`],
          [v / k / k, "wrong-thing-fixed", "You divided by κ. That would be right for the voltage if the charge were fixed. Here the wire holds the voltage.", `${num(v / k)} / ${k} = ${num(v / k / k)} nC`],
          [(v * (k - 1)) / k, "stopped-early", "That is the charge in the cloak around the ball. The ball itself holds a bit more.", `${num(v)} × (1 − 1/${k}) = ${num((v * (k - 1)) / k)} nC`],
          [v * 100, "powers-of-ten", "The radius went in as centimeters. It has to be in meters.", `${R} × ${num(V)} × ${k} / (8.99 × 10⁹) = ${num(v * 100)} × 10⁻⁹ C`],
        ],
        hint: "How much charge would the ball need in air for this voltage? What does the liquid do to the voltage of a given charge?",
        sol: [`In air a ball with the charge Q has the voltage Q × 8.99 × 10⁹ / R. For ${num(V)} V that takes ${num(R / 100)} × ${num(V)} / (8.99 × 10⁹) = ${num(v / k)} × 10⁻⁹ C.`, `In the liquid the cloak hides all but 1/${k} of the charge, so the same charge makes ${k} times less voltage.`, "But the wire holds the voltage. So charge flows onto the ball until enough is left uncovered.", `That takes ${k} × ${num(v / k)} = ${num(v)} nC.`],
        sense: "It is the capacitor with a filling once more, with a single ball instead of two plates.",
        proof: () => solve((q) => (COULOMB * felt(q)) / (R / 100) - V, 0, 1e-3) * 1e9,
      });
    },
  },
  {
    id: "energy-and-pull", name: "The energy, and the pull that comes from it",
    spot: "A slab or a liquid is drawn into a capacitor, or you want the stored energy, what the battery pays, or the work to pull a filling out.",
    teach: [
      "Think of a shop. The battery is the customer who pays. The capacitor is the store room, and the pull on the slab is the worker who has to be paid too. Whatever is paid in must turn up in one of the two places.",
      "At a fixed voltage V the slab moves in a little and the capacitance grows by ΔC. The battery sends the charge V ΔC and pays V joules for each coulomb: V² ΔC. The store room takes only ½ V² ΔC more. So the other half went to the worker: F Δx = ½ V² ΔC.",
      "So the pull does not need the field at the edge of the plates at all. You only ask: how much does the capacitance grow for each meter that the slab moves in? For a slab as wide as the plates it is (κ − 1) ε₀ × width / gap, because each new strip of slab takes the place of a strip of air.",
      "Without a battery nobody pays from outside. The worker is then paid out of the store room, and the stored energy falls. The pull at each moment is the same formula, with the voltage of that moment.",
    ],
    see: {
      demo: { plot: "slabpull" },
      guess: "The plates are charged to 1,000 volts and cut off. The slab has κ = 3, and at the start it is pulled in with 0.89 mN. How hard is it pulled when it is halfway in, at 10 cm? Guess, then move the distance.",
      saw: "Only 0.22 mN, a quarter. With half of the gap filled the capacitance has doubled, so the voltage has fallen to 500 V. The pull goes with the square of the voltage. If a battery had held the 1,000 volts, the pull would have stayed at 0.89 mN.",
    },
    plan: [
      "Is a battery connected? Then V is fixed and it pays. If not, Q is fixed and the store pays.",
      "Find how the capacitance changes: ΔC for each meter, in farads per meter.",
      "The pull is ½ V² times that, with the voltage of this moment.",
      "For work and energy compare before and after: ½ C V², or ½ Q² / C if the charge is stuck.",
      "Check that what is paid equals what is stored plus the work.",
    ],
    say: {
      ask: "With a battery connected, the stored energy grows while the slab is pulled in. Does it not go toward higher energy then, against its nature?",
      points: ["The battery also takes part and gives energy", "It pays V² ΔC", "Half of that goes into the capacitor", "The other half pulls the slab in"],
      model: "Only if you forget the battery. While the slab goes in, the battery has to send more charge, and it pays twice what the capacitor gains. Half of this payment is stored, and the other half does the work of pulling the slab. If I count the battery along with the rest, the energy does go down when the slab moves in.",
    },
    step: "Work one through: how hard is the pull?",
    before: { lesson: "electric-energy", what: "why a charged capacitor stores ½ C V², and how a force can be found from energy" },
    make: (r, level): Made | null => {
      const [stuff, k] = r.pick(STUFF), who = r.pick(PEOPLE);
      if (level === 1) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const V = r.pick([500, 800, 1000, 1500, 2000, 2500, 3000, 4000, 5000]), c = r.pick([2, 4, 5, 8, 10, 12, 15, 20, 25, 30]), v = 0.5 * V * V * c * 1e-10 * 1000, story = r.pick([`For each centimeter that a slab of ${stuff} slides in`, "For each centimeter that a plastic sheet slides in", "For each centimeter that oil rises between them", "For each centimeter that a glass plate is drawn in"]);
          if (v < 0.02) return null;
          return sum(r, {
            q: `Two plates are held at ${num(V)} V. ${story}, their capacitance grows by ${c} pF (1 pF is 10⁻¹² farad). How large is the pull, in millinewtons?`,
            unit: "mN", v, why: `The growth is ${num(c * 100)} pF for each meter. F = ½ × ${num(V)}² × ${num(c * 1e-10)} = ${num(v / 1000)} N.`,
            miss: [
              [2 * v, "half-forgotten", "Half of what the battery pays goes into the store. Only the other half pulls.", `${num(V)}² × ${num(c * 1e-10)} = ${num(v / 500)} N`],
              [v / 100, "powers-of-ten", "The growth went in for each centimeter. For each meter it is 100 times as much.", `½ × ${num(V)}² × ${num(c * 1e-12)} = ${num(v / 1e5)} N`],
              [v / 1000, "powers-of-ten", "That is in newtons. One newton is 1,000 mN.", `${num(v / 1000)} N`],
              [v / V, "grows-evenly", "The voltage counts twice, because it sets both the charge and the energy of each charge.", `½ × ${num(V)} × ${num(c * 1e-10)} = ${num(v / V / 1000)}`],
            ],
            hint: "F = ½ V² times the growth of C for each meter. First turn the growth for a centimeter into the growth for a meter.",
            sol: [`${c} pF for each centimeter are ${num(c * 100)} pF for each meter, or ${num(c * 1e-10)} farad per meter.`, `The pull is half the voltage squared, times this growth: ½ × ${num(V)}² × ${num(c * 1e-10)} = ${num(v / 1000)} N.`, `That is ${num(v)} mN.`],
            sense: `It is about the weight of ${weight(v)}. Such pulls are small, but easy to measure.`,
            // Let the slab move a tenth of a millimeter and settle the accounts: what the battery pays, less what is stored.
            proof: () => { const step = 1e-4, more = c * 1e-10 * step, C = 1e-10; return ((V * ((C + more) * V - C * V) - 0.5 * ((C + more) - C) * V * V) / step) * 1000; },
          });
        }
        if (kind === 1) {
          const pay = r.pick([2, 4, 6, 8, 10, 12, 16, 20, 24, 30, 36, 40, 50, 60, 80, 100]), V = r.pick([500, 1000, 1500, 2000, 3000]), ask = r.pick(["work", "store"] as const);
          return sum(r, {
            q: `Two plates stay connected to a ${num(V)} V supply while a slab of ${stuff} is slowly drawn in. During this time the supply gives ${pay} µJ of energy. ${ask === "work" ? "How much of it does the work of pulling the slab in?" : "By how much does the energy stored between the plates grow?"}`,
            unit: "µJ", v: pay / 2, why: `The supply pays V² ΔC. The store takes ½ V² ΔC, and the other half pulls the slab. Each half is ${num(pay / 2)} µJ.`,
            miss: [
              [pay, "half-forgotten", ask === "work" ? "Then nothing would be left to be stored. But the capacitance has grown at the same voltage, so more is stored." : "Then nothing would be left for the slab. But it was pulled in, and that takes work.", `All ${pay} µJ`],
              [pay * 2, "upside-down", "More cannot come out than the supply paid in. Take the half, not the double.", `2 × ${pay} = ${pay * 2} µJ`],
              [pay / k, "wrong-thing-fixed", `κ tells how charge and voltage change. How the payment is shared out does not depend on it.`, `${pay} / ${k} = ${num(pay / k)} µJ`],
            ],
            hint: "The supply pays V² ΔC. How much more is ½ C V² afterward?",
            sol: ["The plates take in the extra charge V ΔC, and the supply pays V for each coulomb: V² ΔC in all.", "The stored energy ½ C V² grows by only ½ V² ΔC.", `The other half does the work on the slab. So each half is ${pay} / 2 = ${num(pay / 2)} µJ.`],
            sense: "The two halves together make up what the supply gave. Nothing is lost.",
            proof: () => { const dC = (pay * 1e-6) / V ** 2, n = 1000; let store = 0; for (let i = 0; i < n; i++) store += 0.5 * V * V * (dC / n); return (ask === "store" ? store : pay * 1e-6 - store) * 1e6; },
          });
        }
        const U = r.pick([2, 3, 4, 5, 6, 8, 10, 15, 20, 30, 50]), stays = r.chance(0.5), v = stays ? k * U : U / k;
        return sum(r, {
          q: `An empty capacitor stores ${U} µJ. ${stays ? "It stays connected to its battery" : "It is cut off from the battery"} while ${who} fills the gap with ${stuff} (κ = ${k}). How much energy does it store then?`,
          unit: "µJ", v, why: stays ? `The voltage stays and C is ${k} times larger, so ½ C V² is ${k} times larger: ${num(v)} µJ.` : `The charge stays and C is ${k} times larger, so ½ Q² / C is ${k} times smaller: ${num(v)} µJ.`,
          miss: [
            [stays ? U / k : U * k, "wrong-thing-fixed", stays ? "That is right for plates that are cut off. Here the battery holds the voltage and sends more charge." : "That is right with a battery, which holds the voltage. Here the charge is stuck, and the voltage falls.", stays ? `${U} / ${k} = ${num(U / k)} µJ` : `${k} × ${U} = ${num(k * U)} µJ`],
            [U, "nothing-happens", `The ${stuff} is neutral, but its layers weaken the field, so ${stays ? "more charge flows in" : "the voltage falls"}.`, `Still ${U} µJ`],
            [stays ? (k - 1) * U : U - U / k, "stopped-early", stays ? "That is how much was added. What was there before is still there." : "That is how much has gone, as work on the filling. The rest is still stored.", stays ? `(${k} − 1) × ${U} = ${num((k - 1) * U)} µJ` : `${U} − ${num(U / k)} = ${num(U - U / k)} µJ`],
          ],
          hint: stays ? "V stays the same. Use ½ C V²." : "Q stays the same. Use ½ Q² / C.",
          sol: [stays ? "The battery holds the voltage, so use ½ C V²." : "The plates are cut off, so the charge is stuck. Use ½ Q² / C.", `The filling makes C ${k} times as large.`, stays ? `So the energy is ${k} × ${U} = ${num(v)} µJ.` : `So the energy is ${U} / ${k} = ${num(v)} µJ.`],
          sense: stays ? "The additional energy came from the battery." : "The missing energy went into pulling the filling in.",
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
            q: `Two plates, ${W} cm wide and ${d} mm apart, are held at ${num(V)} V. A slab of ${stuff} (κ = ${k}), as wide as the plates and as thick as the gap, has just begun to slide in. How hard is it pulled, in millinewtons?`,
            unit: "mN", v, why: `ΔC / Δx = (κ − 1) ε₀ W / d = ${num(grow, 4)} farad per meter, and F = ½ × ${num(V)}² × ${num(grow, 4)} = ${num(v / 1000)} N.`,
            miss: [
              [(v * k) / (k - 1), "chi-for-kappa", "You used κ. But each strip of slab takes the place of a strip of air, which had capacitance of its own. Only κ − 1 is gained.", `½ × ${num(V)}² × ${num((grow * k) / (k - 1), 4)} = ${num((v * k) / (k - 1) / 1000)} N`],
              [2 * v, "half-forgotten", "Half of what the battery pays goes into the store, not into the pull.", `${num(V)}² × ${num(grow, 4)} = ${num(v / 500)} N`],
              [v / V, "grows-evenly", "The voltage has to be squared. It sets both how much charge there is and how much each charge gives.", `½ × ${num(V)} × ${num(grow, 4)} = ${num(v / V / 1000)}`],
              [v * 100, "powers-of-ten", "The width went in as centimeters. It has to be in meters.", `W = ${W} instead of ${num(W / 100)}`],
            ],
            hint: "How much does the capacitance grow for each meter of slab? A strip of slab comes, and a strip of air goes.",
            sol: [`When the slab moves in by Δx, a strip of area W Δx is filled. It gains κ ε₀ W Δx / d, and ε₀ W Δx / d of air is lost.`, `ΔC / Δx = (κ − 1) ε₀ W / d = ${num(k - 1)} × 8.85 × 10⁻¹² × ${num(W / 100)} / ${br(d / 1000)} = ${num(grow, 4)} farad per meter.`, `F = ½ V² ΔC / Δx = ½ × ${num(V)}² × ${num(grow, 4)} = ${num(v / 1000)} N, or ${num(v)} mN.`],
            sense: `It is about the weight of ${weight(v)}. The length of the plates does not matter.`,
            proof: () => { const L = 0.3, C = (x: number) => area((s) => (EPSILON * (W / 100)) / (d / 1000) / (s < x ? left(k) : 1), 0, L, 3000), a = 0.1, b = 0.2; return ((0.5 * V * V * (C(b) - C(a))) / (b - a)) * 1000; },
          });
        }
        if (kind === 1) {
          const E = r.pick([0.5, 1, 2, 3, 4, 5, 6, 8, 10]), space = 0.5 * EPSILON * E * E * 1e12, all = k * space, ask = r.pick(["all", "atoms"] as const), v = ask === "all" ? all : all - space;
          return sum(r, {
            q: `In a sheet of ${stuff} (κ = ${k}) between two plates the field is ${num(E)} million volts per meter. ${ask === "all" ? "How many joules are stored in each cubic meter of the sheet?" : "How many joules sit in the stretched atoms of each cubic meter, and not in the field itself?"}`,
            unit: "J", v, why: ask === "all" ? `½ κ ε₀ E² = ½ × ${k} × 8.85 × 10⁻¹² × (${num(E)} × 10⁶)² = ${num(v, 4)} J.` : `The field holds ½ ε₀ E² = ${num(space, 4)} J, and the atoms κ − 1 = ${num(k - 1)} times that: ${num(v, 4)} J.`,
            miss: [
              [ask === "all" ? all - space : all, "chi-for-kappa", ask === "all" ? "You used κ − 1. That gives only the part in the stretched atoms. The field itself holds a part too." : "You used κ. That counts the field as well. The atoms hold only κ − 1 parts.", `½ × ${ask === "all" ? num(k - 1) : k} × 8.85 × ${num(E * E)} = ${num(ask === "all" ? all - space : all, 4)}`],
              [space, ask === "all" ? "nothing-happens" : "stopped-early", ask === "all" ? "That is what empty space would hold with this field. The stretched atoms hold energy too." : "That is the part in the field. The atoms hold the rest.", `½ × 8.85 × ${num(E * E)} = ${num(space, 4)} J`],
              [2 * v, "half-forgotten", "The field, and the pull on each spring, began at nothing and grew. So on average only half of the full force has worked.", `2 × ${num(v, 4)} = ${num(2 * v, 4)} J`],
              [v / E, "grows-evenly", "The field counts twice. It has to be squared.", `${num(E)} used once: ${num(v / E)}`],
            ],
            hint: "Empty space with this field holds ½ ε₀ E². The filled gap holds κ times that. Whose is the rest?",
            sol: [`Empty space with this field would hold ½ ε₀ E² = ½ × 8.85 × 10⁻¹² × ${num(E * E)} × 10¹² = ${num(space, 4)} J in each cubic meter.`, `The filled gap holds κ times that: ${k} × ${num(space, 4)} = ${num(all, 4)} J.`, ask === "all" ? `Of these, ${num(space, 4)} J are in the field, and ${num(all - space, 4)} J in the stretched atoms.` : `Take away the field's own part: ${num(all, 4)} − ${num(space, 4)} = ${num(v, 4)} J sit in the stretched atoms.`],
            sense: `A liter of it holds a thousandth of that. ${all > 1000 ? "Lifting a small apple by one meter takes about 1 J." : "It is not much: one joule lifts a small apple by a meter."}`,
            // Charge it up in small steps: the work for each cubic meter is the field times the added charge on the plates.
            proof: () => area((e) => { const per = EPSILON / left(k); return (ask === "all" ? per : per - EPSILON) * e; }, 0, E * 1e6),
          });
        }
        const C = r.pick([20, 50, 80, 100, 150, 200, 300, 400, 500]), V = r.pick([500, 1000, 1500, 2000, 3000, 4000]), v = 0.5 * (k - 1) * C * 1e-12 * V * V * 1e6;
        if (v < 1) return null;
        return sum(r, {
          q: `An empty capacitor of ${C} pF is held at ${num(V)} V by a supply. A slab of ${stuff} (κ = ${k}) that just fits is drawn in until it fills the gap. How much work do the plates do on the slab, in µJ?`,
          unit: "µJ", v, why: `The capacitance grows by (κ − 1) C = ${num((k - 1) * C)} pF. The work is ½ V² ΔC = ${num(v)} × 10⁻⁶ J.`,
          miss: [
            [2 * v, "half-forgotten", "That is what the supply pays. Half of it is stored between the plates.", `${num(V)}² × ${num((k - 1) * C)} × 10⁻¹² = ${num(2 * v * 1e-6)} J`],
            [(v * k) / (k - 1), "stopped-early", "That is the energy stored at the end, ½ κ C V². The question is about the work on the slab.", `½ × ${num(k * C)} × 10⁻¹² × ${num(V)}² = ${num(((v * k) / (k - 1)) * 1e-6)} J`],
            [v / k, "wrong-thing-fixed", "That is the work if the plates were cut off, so that the voltage could fall. Here the supply holds it.", `${num(v)} / ${k} = ${num(v / k)} µJ`],
            [v / (k - 1), "stopped-early", "That is what the empty plates stored before. The work goes with the growth of C.", `½ × ${C} × 10⁻¹² × ${num(V)}² = ${num((v / (k - 1)) * 1e-6)} J`],
          ],
          hint: "By how much does the capacitance grow in all? The pull does ½ V² ΔC of work.",
          sol: [`The capacitance goes from ${C} pF to ${k} × ${C} = ${num(k * C)} pF. It grows by ${num((k - 1) * C)} pF.`, `The supply pays V² ΔC = ${num(2 * v)} µJ.`, `The stored energy grows by half of that, and the other half is the work on the slab: ${num(v)} µJ.`],
          sense: "If nothing holds the slab back, this work becomes motion, and it shoots in and swings out on the other side.",
          proof: () => { let work = 0; const n = 500; for (let i = 0; i < n; i++) { const a = C * (1 + ((k - 1) * i) / n), b = C * (1 + ((k - 1) * (i + 1)) / n); work += V * (b - a) * V - 0.5 * V * V * (b - a); } return work * 1e-6; },
        });
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [oil, ko, rho] = r.pick([["transformer oil", 2.2, 880], ["silicone oil", 2.7, 960], ["olive oil", 3, 910], ["castor oil", 4.5, 960]] as const), d = r.pick([1, 1.5, 2, 2.5, 3, 4]), V = r.pick([1500, 2000, 2500, 3000, 4000, 5000, 6000, 7000, 8000]), v = (((ko - 1) * EPSILON * V * V) / (2 * rho * g * (d / 1000) ** 2)) * 1000;
        if (V / d > 2800 || v < 0.3) return null;
        return sum(r, {
          q: `Two wide plates, ${d} mm apart, stand upright with their lower edges in ${oil} (κ = ${ko}, ${rho} kg in each cubic meter). A supply of ${num(V)} V is switched on. How many millimeters does the oil rise between them?`,
          unit: "mm", v, why: `The pull ½ V² (κ − 1) ε₀ W / d carries the weight ρ g W d h. The width cancels, and h = (κ − 1) ε₀ V² / (2 ρ g d²) = ${num(v / 1000)} m.`,
          miss: [
            [2 * v, "half-forgotten", "The pull is half of V² ΔC / Δx. The other half of what the supply pays is stored.", `${num(2 * v)} mm`],
            [(v * ko) / (ko - 1), "chi-for-kappa", "You used κ. The oil takes the place of air, so only κ − 1 is gained.", `${ko} instead of ${num(ko - 1)}: ${num((v * ko) / (ko - 1))} mm`],
            [v * d, "part-left-out", "The gap counts twice: a narrow gap makes the pull stronger, and it also leaves less oil to carry.", `d used once: ${num(v * d)}`],
          ],
          hint: "The oil rises until its weight equals the pull ½ V² ΔC / Δx. How much oil stands between plates of width W at the height h?",
          sol: [`The pull upward is ½ V² (κ − 1) ε₀ W / d, just as for a slab.`, `The raised oil has the volume W d h, so it weighs ρ g W d h.`, "Set them equal. The width W cancels, and h = (κ − 1) ε₀ V² / (2 ρ g d²).", `The numbers: ${num(ko - 1)} × 8.85 × 10⁻¹² × ${num(V)}² / (2 × ${rho} × 9.8 × ${num(d / 1000)}²) = ${num(v / 1000)} m, or ${num(v)} mm.`],
          sense: "The top of the oil has to stay between the plates, and far from their upper edge. This was once a way to measure κ of liquids.",
          // Where is the energy of plates, supply and lifted oil the lowest?
          proof: () => { const E = (h: number) => 0.5 * rho * g * (d / 1000) * h * h - (0.5 * V * V * (ko - 1) * EPSILON * h) / (d / 1000); return solve((h) => slope(E, h, 1e-6), 1e-6, 1) * 1000; },
        });
      }
      if (kind === 1) {
        const C = r.pick([0.2, 0.5, 1, 2, 3, 4, 5]), V = r.pick([100, 200, 300, 400, 500, 1000]), U = 0.5 * C * 1e-9 * V * V * 1e6, v = (k - 1) * U;
        if (v < 1) return null;
        return sum(r, {
          q: `A capacitor filled with ${stuff} (κ = ${k}) has ${C} nF. It is charged to ${num(V)} V and cut off from everything. How much work, in µJ, does it take to pull the filling out?`,
          unit: "µJ", v, why: `It stores ½ C V² = ${num(U)} µJ. Without the filling, the same charge stores ${k} times that. The difference, ${num(v)} µJ, has to come from your hand.`,
          miss: [
            [k * U, "stopped-early", "That is the energy at the end. A part of it was there at the start.", `${k} × ${num(U)} = ${num(k * U)} µJ`],
            [U * (1 - 1 / k), "wrong-thing-fixed", "That is the work if a battery keeps the voltage. Here the charge is stuck, and the voltage rises while you pull.", `${num(U)} × (1 − 1/${k}) = ${num(U * (1 - 1 / k))} µJ`],
            [U, "part-left-out", "That is what is stored with the filling in place. You also need to know what is stored without it.", `½ × ${C} × 10⁻⁹ × ${num(V)}² = ${num(U * 1e-6)} J`],
            [2 * v, "half-forgotten", "The stored energy is half of charge times voltage, before and after.", `2 × ${num(v)} = ${num(2 * v)} µJ`],
          ],
          hint: "The charge stays. Compare ½ Q² / C with and without the filling.",
          sol: [`With the filling it stores ½ C V² = ½ × ${C} × 10⁻⁹ × ${num(V)}² = ${num(U * 1e-6)} J, or ${num(U)} µJ.`, `The charge is stuck. Without the filling C is ${k} times smaller, so ½ Q² / C is ${k} times larger: ${num(k * U)} µJ.`, "Nobody else pays, so the difference is the work of pulling.", `${num(k * U)} − ${num(U)} = ${num(v)} µJ.`],
          sense: `The voltage rises to ${num(k * V)} V on the way. The energy you put in is all there, in a stronger field.`,
          proof: () => { const Q = C * 1e-9 * V, empty = (C * 1e-9) / k; return area((f) => { const c = (x: number) => empty * (1 + (k - 1) * (1 - x)); return slope((x) => (0.5 * Q * Q) / c(x), f, 1e-6); }, 0, 1) * 1e6; },
        });
      }
      const L = r.pick([10, 20, 30, 40]), part = r.pick([0.25, 0.5, 0.75]), W = r.pick([10, 15, 20, 30]), d = r.pick([1, 2, 3, 4]), V = r.pick([1000, 2000, 3000, 4000, 5000, 6000]), gain = 1 + (k - 1) * part, grow = ((k - 1) * EPSILON * (W / 100)) / (d / 1000), first = 0.5 * V * V * grow * 1000, v = first / gain ** 2;
      if (V / d > 2500 || v < 0.03) return null;
      return sum(r, {
        q: `Plates ${L} cm long and ${W} cm wide, ${d} mm apart, are charged to ${num(V)} V and cut off. A slab of ${stuff} (κ = ${k}) that fits the gap slides in along the length. How hard is it pulled, in millinewtons, when ${num(L * part)} cm of it are inside?`,
        unit: "mN", v, why: `By then the capacitance is ${num(gain)} times as large, so only ${num(V / gain, 4)} V are left. F = ½ × ${num(V / gain, 4)}² × ${num(grow, 4)} = ${num(v / 1000)} N.`,
        miss: [
          [first, "wrong-thing-fixed", `You used the ${num(V)} V from the start. No battery holds them. The voltage falls as the slab goes in.`, `½ × ${num(V)}² × ${num(grow, 4)} = ${num(first / 1000)} N`],
          [first / gain, "grows-evenly", "You let the pull fall like the voltage. It goes with the square of the voltage.", `${num(first, 4)} / ${br(gain)} = ${num(first / gain)} mN`],
          [2 * v, "half-forgotten", "The ½ is missing. The pull is half the voltage squared, times the growth of C.", `${num(V / gain, 4)}² × ${num(grow, 4)} = ${num(v / 500)} N`],
          [first / (k * k), "part-left-out", `You took the voltage for a full gap. Only ${num(L * part)} of the ${L} cm are filled.`, `${num(V)} / ${k} = ${num(V / k)} V`],
        ],
        hint: "First find the voltage at this moment: the charge is stuck, and the capacitance has grown. Then use F = ½ V² ΔC / Δx.",
        sol: [`With ${num(part)} of the length filled, the capacitance is ${num(1 - part)} + ${num(part)} × ${k} = ${num(gain)} times that of the empty plates.`, `The charge is stuck, so the voltage has fallen to ${num(V)} / ${br(gain)} = ${num(V / gain, 4)} V.`, `The growth of C is (κ − 1) ε₀ W / d = ${num(grow, 4)} farad per meter, the same at every place.`, `F = ½ × ${num(V / gain, 4)}² × ${num(grow, 4)} = ${num(v / 1000)} N, or ${num(v)} mN.`],
        sense: `At the start it was ${num(first)} mN. The pull gets weaker on the way in, as in the graph of the lesson.`,
        // The energy that is left in the plates, and how fast it falls with the way.
        proof: () => { const C0 = (EPSILON * (W / 100) * (L / 100)) / (d / 1000), Q = C0 * V, U = (x: number) => (0.5 * Q * Q) / (C0 * (1 + ((k - 1) * x) / (L / 100))); return -slope(U, (part * L) / 100, 1e-6) * 1000; },
      });
    },
  },
  {
    id: "neutral-drawn-in", name: "Why neutral things are drawn in", concept: true,
    spot: "Something neutral, a slab, a speck of dust, a crumb of paper, is near charges or in a field, and you are asked whether and which way it moves.",
    teach: [
      "Hold a steel paper clip near a fridge magnet. It jumps to the magnet, though the clip is no magnet itself. Turn the magnet around, so that its other end faces the clip. The clip jumps again. It becomes a magnet of its own, and always just the one that fits.",
      "With charges it is the same. Bring a minus rod near a neutral crumb, and in every atom the plus shifts a little toward the rod and the minus a little away. The near side is now plus and the far side minus. The near side is in the stronger field, so its pull wins. With a plus rod both change their sign, and it is again a pull.",
      "But the two sides must feel different fields. In an even field, between two wide plates, both ends are pulled equally hard, one to each plate, and nothing is left over. So look for the place where the field changes from point to point: the edge of the plates, the tip of a needle, the teeth of a comb.",
      "In numbers: the shift grows with E, and the leftover grows with how fast E changes. So the pull goes with E times its change, which is half the change of E². It always points to where the field is stronger, whatever its sign.",
    ],
    see: {
      demo: { plot: "slabpull" },
      guess: "Things are drawn to where their energy is lower. Set κ to 1, then to 2, then to 8, and look at which way the curve slopes. Is there a κ for which the slab would be pushed out?",
      saw: "At κ = 1 the curve is flat: a slab of empty space feels nothing. For every κ above 1 it falls all the way in, and the larger κ is, the more steeply it begins. No κ of an insulator is below 1, so in air a slab is never pushed out.",
    },
    plan: [
      "Ask which way plus and minus shift inside the neutral thing. The opposite kind always comes nearer.",
      "Ask whether the field is stronger at one end than at the other. If not, there is no pull.",
      "If it is, the thing goes to where the field is stronger.",
      "Changing the sign of the charges changes nothing, because the shift changes too.",
      "In a liquid, compare the two: the one with the larger κ wins the strong place.",
    ],
    say: {
      ask: "Why does dust collect on a screen that is charged, when the dust itself is neutral?",
      points: ["The field shifts plus and minus in each grain a little apart", "The end nearer to the screen has the opposite sign", "Close to the screen, at edges and points, the field is stronger, so the near end is pulled harder", "It works for either sign of the screen"],
      model: "The charges in each grain shift a little when it comes near. The end that faces the screen gets the opposite sign and is pulled, and the far end is pushed. Wherever the field gets stronger toward the screen, the near end feels more, so the pull wins. If the screen had the other sign, the ends of the grain would change places, and it would still be pulled.",
    },
    step: "A speck in an uneven field",
    before: { lesson: "dipoles", what: "how a neutral piece of paper gets two ends and is pulled by a comb" },
    make: fromCases({
      1: [
        (r) => {
          const [rod, one, other] = r.pick([["A plastic comb with minus charge", "minus", "plus"], ["A glass rod with plus charge", "plus", "minus"], ["A rubbed balloon with minus charge", "minus", "plus"], ["A plastic ruler with minus charge", "minus", "plus"]] as const), bits = r.pick(["crumbs of paper", "bits of cork", "grains of pepper", "flakes of dry tea"]);
          return {
            question: `${rod} lifts neutral ${bits}. What would the same thing do with ${other} charge?`,
            right: ["Lift them just the same", "The shift in each bit turns around along with the charge, so the near side is again of the opposite kind."],
            wrong: [
              ["Push them away", `The ${bits} have no fixed sign. With ${other} near, their ${one} comes to the front, and that is pulled.`, "sign-decides"],
              [`Nothing, because they answer only to ${one}`, "They hold plus and minus alike, and one of the two is always drawn nearer.", "sign-decides"],
            ],
            solution: [`Near ${one}, the ${other} in each bit shifts closer to it. That near side is pulled, the far side is pushed, and near counts for more.`, `Near ${other}, the ${one} shifts closer instead.`, "So the near side is always the opposite kind, and the bits are always pulled."],
            sense: "The force goes with E², and a square does not know about signs.",
            because: `Exchange every plus and every minus in the whole scene, in the thing you hold and in the ${bits}. All forces between charges stay as they were, and what was neutral is still neutral. So they must still be lifted.`,
          };
        },
        (r) => {
          const [sheet, held] = r.pick([["A sheet of plastic", "at the edge of two charged plates"], ["A thin glass plate", "at the edge of a charged capacitor"], ["A strip of mica", "with one end just between two charged plates"], ["A slab of wax", "at the opening between two charged plates"]] as const);
          return {
            question: `${sheet} is held ${held} and let go. It can slide without rubbing. What happens?`,
            right: ["It is drawn in between the plates", "Next to each plate lies shifted charge of the opposite kind, and near is stronger than far."],
            wrong: [
              ["It is pushed out", "The charge that comes nearest to each plate is always of the kind that is pulled.", "sign-decides"],
              ["It stays where it is, because it is neutral", "It has plus and minus in every atom. They shift, and at the uneven edge of the field a pull is left over.", "nothing-happens"],
            ],
            solution: ["The field shifts plus toward the minus plate and minus toward the plus plate.", "So on both faces the nearer charge is of the opposite kind, and each plate pulls more than it pushes.", "At the edge the field gets stronger toward the inside, so the pull points inward."],
            sense: "Energy says the same: with the slab inside, the same charge makes a weaker field, so less energy is stored.",
            because: "Think of pulling it out again. Charges of opposite kinds lie side by side then, on the plate and on the sheet, and you have to drag them apart. That takes work, so by itself the sheet goes the other way.",
          };
        },
        (r) => {
          const speck = r.pick(["speck of dust", "tiny bead of glass", "droplet of oil", "grain of flour"]), V = r.pick(["1,000", "5,000", "20,000"]);
          return {
            question: `A neutral ${speck} floats in the middle between two very wide plates with ${V} volts across them. The field there is even. What does the field do to it, leaving its weight aside?`,
            right: ["It pulls the two ends apart a little, but does not move it", "Both ends feel the same field, so the two pulls are equally hard and opposite."],
            wrong: [
              ["It drives it to the plus plate", "Its minus end is pulled there, but its plus end is pulled just as hard to the other plate.", "sign-decides"],
              ["It drives it quickly to one of the plates, because the field is strong", "Strong it is, but equally strong at both ends. Then the two pulls cancel.", "strong-is-enough"],
              ["Nothing at all, because it is neutral", "It does get stretched. Only its place does not change.", "nothing-happens"],
            ],
            solution: ["The field shifts plus one way and minus the other. The speck has two ends now.", "In an even field both ends are pulled equally hard, in opposite directions.", "Nothing is left over, so it stays where it is."],
            sense: `Even more volts change nothing about this. Only an uneven field moves something neutral.`,
            because: "Its energy in the field is the same at every place between the plates. If moving gains nothing, there is no force.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), wall = r.pick(["a painted wall", "a wooden door", "the ceiling", "a pane of glass"]);
          return {
            question: `${who} rubs a balloon on a sweater and holds it against ${wall}. It sticks. Did ${wall.replace(/^(a|the) .*/, "the surface")} have a charge before?`,
            right: ["No. The balloon shifts the charges in it a little, and that is enough", "The opposite kind comes nearer to the balloon, and near is stronger than far."],
            wrong: [
              ["Yes, the opposite charge of the balloon", "Then a balloon of the other sign would be pushed off. But every rubbed balloon sticks.", "sign-decides"],
              ["No, it sticks because rubbing has warmed it and made it soft", "Rubbed with something that leaves no charge, it falls down, warm or not. What holds it is the shift of charge in the surface.", "nothing-happens"],
            ],
            solution: ["Rubbing gives the balloon a charge.", "In the neutral surface the like charges shift a little away from it and the unlike ones a little closer.", "The closer ones win, so the balloon is pulled against it."],
            sense: "In damp air the balloon loses its charge after a while, and then it falls.",
            because: "The balloon sticks to any wall in the house. It would be strange if all of them had been charged beforehand, and all with the right sign.",
          };
        },
      ],
      2: [
        (r) => {
          const slab = r.pick(["plastic slab", "glass plate", "sheet of mica", "wax block"]), n = r.pick([50, 60]);
          const [change, why] = r.pick([["The wires at the plates are now swapped, so that plus and minus change places", "one swap of signs"], [`The battery is now replaced by a supply whose voltage turns around ${n} times a second`, "every turn of the voltage"]] as const);
          return {
            question: `A ${slab} is being drawn in between two plates on a battery. ${change}. Which way is it pulled now?`,
            right: ["Still inward", "Charge on the plates and shift in the slab turn around together, and two changes of sign cancel."],
            wrong: [
              [why === "one swap of signs" ? "Outward, because all signs have turned around" : "In and out in turn, so on average nowhere", "All signs did turn around, those in the slab too. So plate and layer are still opposite kinds.", "sign-decides"],
              ["Nowhere, because the layers in the slab need time to build up", "The electrons follow in far less than a millionth of a second.", "nothing-happens"],
            ],
            solution: ["Next to the plus plate the slab shows minus. That is a pull.", "When the plates change signs, the charges in the slab shift the other way.", "So plate and layer are again unlike, and the slab is still drawn in."],
            sense: "The formula has V² in it, and the square of a minus is a plus.",
            because: "Follow the energy. ½ V² ΔC does not notice the sign of V, so the slab gains the same by moving in.",
          };
        },
        (r) => {
          const [place, near] = r.pick([["the tip of a charged needle", "the tip"], ["a thin charged wire", "the wire"], ["a small charged ball", "the ball"], ["the sharp edge of a charged plate", "the edge"]] as const), sign = r.pick(["plus", "minus"]), speck = r.pick(["speck of dust", "grain of pollen", "tiny drop of oil", "crumb of cork"]);
          return {
            question: `A neutral ${speck} floats near ${place}. The charge there is ${sign}. Which way is it pulled?`,
            right: [`Toward ${near}`, `There the field is strongest, and the end that is nearer to ${near} is of the opposite kind.`],
            wrong: [
              [`Away from ${near}`, `That would be so only if like charge came to the front. The nearer end is always the opposite kind.`, "sign-decides"],
              // Field lines point toward a minus charge, so there this wrong thought would lead to the right place.
              ...(sign === "plus" ? [[`Along the field lines, and they lead away from ${near}`, "A free plus charge is pushed along the field lines. Something neutral goes to where the field is stronger, whichever way the lines point.", "sign-decides"]] as Case["wrong"] : []),
              ["Nowhere, because its two ends cancel", `They would in an even field. Near ${near} the field changes quickly, so the nearer end feels more.`, "nothing-happens"],
            ],
            solution: [`The field gets stronger toward ${near}.`, `In the speck the end that faces ${near} gets the opposite sign and is pulled. The far end is pushed.`, "The near end stands in the stronger field, so the pull wins."],
            sense: "With the other sign on it, the answer would be the same.",
            because: "The energy of the stretched speck gets lower as E² grows. So it moves to where E² is largest.",
          };
        },
        (r) => {
          const slab = r.pick(["A short glass block", "A small piece of plastic", "A short bar of wax"]), V = r.pick([1000, 2000, 5000]);
          return {
            question: `${slab} lies between two very long plates at ${num(V)} volts, far from every edge and touching neither plate. Is it pulled along the plates?`,
            right: ["No, not in either direction", "Far from the edges the field is even, and its lines go straight across. Nothing is left over along the plates."],
            wrong: [
              ["Yes, farther inward, as when it went in", "The pull came from the uneven field at the edge. Here there is none.", "strong-is-enough"],
              ["Yes, outward, because it wants to get back to where it was", "Nothing pulls it out. If it reached an edge, the uneven field there would even hold it back.", "upside-down"],
            ],
            solution: ["A pull on something neutral needs a field that changes from one place to the next.", "Between long plates the field is the same everywhere, except near the edges.", "So here no part of a force along the plates is left."],
            sense: "Energy agrees: when the whole block is inside, moving it along does not change the capacitance.",
            because: "By symmetry left and right look exactly alike from the middle. So nothing could decide which way it should go.",
          };
        },
        (r) => {
          const k = r.pick([2, 3, 4, 5, 10]), what = r.pick(["a slab of plastic into a capacitor", "a glass plate in between two plates", "a grain of dust toward a charged wire"]);
          return {
            question: `A certain voltage draws ${what}. The voltage is made ${k} times as high. How much stronger is the pull at the same place?`,
            right: [`${k * k} times`, `The charge is ${k} times as large, and so is the shift that it makes. Both count, and ${k} × ${k} = ${k * k}.`],
            wrong: [
              [`${k} times`, `That counts only the charge. The shift in the neutral thing has also become ${k} times as large.`, "grows-evenly", [`${k} times the voltage, ${k} times the pull`]],
              ["It stays the same, because the thing is still neutral", "It is neutral, but its two ends are now pulled farther apart, and by a stronger field.", "nothing-happens"],
              [`${2 * k} times`, `The two effects multiply. They do not add: ${k} × ${k}, not ${k} + ${k}.`, "grows-evenly", [`${k} + ${k} = ${2 * k}`]],
            ],
            solution: [`${k} times the voltage makes the field ${k} times as strong everywhere.`, `The stronger field shifts the charges ${k} times as far.`, `And it pulls at these shifted charges ${k} times as hard. Together that is ${k} × ${k} = ${k * k} times.`],
            sense: "In the formula it is the V² in ½ V² ΔC / Δx.",
            because: `The energy stored between the plates, ½ C V², is ${k * k} times as large at every place of the slab. So its slope, the force, is too.`,
          };
        },
      ],
      3: [
        (r) => {
          const [oil, near, the] = r.pick([["oil", "a charged needle", "the needle"], ["castor oil", "a thin charged wire", "the wire"], ["pure water", "a small charged ball", "the ball"], ["alcohol", "the edge of a charged plate", "the edge"]] as const);
          return {
            question: `A small bubble of air floats in ${oil} close to ${near}. The ${oil.split(" ").pop()} has a larger κ than the air. Which way is the bubble pushed, leaving its lift aside?`,
            right: [`Away from ${the}, to where the field is weaker`, "The liquid is drawn to the strong field more than the air is, and it crowds the bubble out."],
            wrong: [
              [`Toward ${the}, as everything neutral`, "Everything neutral is drawn there, but the liquid more strongly. The place goes to the one with the larger κ.", "part-left-out"],
              ["Nowhere, because air has nearly no charges that shift", "The bubble itself hardly answers. But the liquid around it does, and it presses toward the strong field.", "nothing-happens"],
            ],
            solution: [`Both the liquid and the air are drawn to where the field is strong, near ${the}.`, "The liquid has the larger κ, so it is drawn more strongly.", "It moves in and pushes the bubble out, to where the field is weaker."],
            sense: "A cork in water does the same with gravity. Gravity pulls it down, and still it goes up, because water is pulled down harder.",
            because: "Compare the energies. A strong field holds the lowest energy when the best filling, the one with the larger κ, is in it. A bubble there takes away good filling.",
          };
        },
        (r) => {
          const [thing, n] = r.pick([["a tiny glass bead in water", "glass"], ["a living cell in water", "the cell"], ["a small plastic ball in water", "the plastic"]] as const);
          return {
            question: `Light is a field that turns around hundreds of millions of millions of times each second. A narrow laser beam shines on ${thing}. For light, ${n} has a slightly larger κ than water. What does the beam do to it?`,
            right: ["It draws it to the brightest spot and holds it there", "The pull follows E², so it does not mind that the field keeps turning around."],
            wrong: [
              ["It shakes it to and fro, and on average nothing is left", "A free charge would be shaken like that. Here the shift turns around along with the field, and the pull stays the same way.", "sign-decides"],
              ["It drives it out of the beam, to where it is dark", "That would happen to a bubble. What has the larger κ is drawn to the stronger field.", "upside-down"],
            ],
            solution: ["The field shifts the charges in it. When the field turns around, so does the shift.", "So the pull keeps its direction: toward where E² is larger.", "E² is largest in the brightest spot. There it stays, and it can be moved along with the beam."],
            sense: "This tool is called optical tweezers. Biologists hold single cells with it.",
            because: "Take two moments half a swing apart. The field and the two ends of the bead have all changed sign, so each push and pull is exactly as before.",
          };
        },
        (r) => {
          const [e1, c1, e2, c2, f] = r.pick([[10, 2, 20, 3, 3], [10, 4, 20, 1, 0.5], [30, 1, 10, 6, 2], [20, 2, 10, 2, 0.5], [10, 3, 30, 2, 2], [40, 1, 10, 1, 0.25], [20, 1, 20, 4, 4]] as const);
          const plain = c2 / c1, strong = e2 / e1, say = (x: number) => (x === 1 ? "Just as strong" : x > 1 || !Number.isInteger(1 / x) ? `${num(x, 2)} times as strong` : `1/${num(1 / x)} as strong`);
          return {
            question: `At place A the field is ${e1} kV/m and grows by ${c1} kV/m in each centimeter. At place B it is ${e2} kV/m and grows by ${c2} kV/m in each centimeter. How strong is the pull on a speck of dust at B, compared with A?`,
            right: [say(f), `The pull goes with E times its growth: ${e2} × ${c2} = ${e2 * c2} at B and ${e1} × ${c1} = ${e1 * c1} at A.`],
            wrong: ([
              [say(plain), `You compared only how fast the field grows. The shift in the speck also goes with the field itself.`, "part-left-out", [`${c2} / ${c1}`]],
              [say(strong), "You compared only the strength of the field. Without a change from end to end there would be no pull at all.", "strong-is-enough", [`${e2} / ${e1}`]],
              ["None at either place, because the speck is neutral", "Its charges shift, and in an uneven field the two ends are not pulled equally hard.", "nothing-happens"],
            ] as Case["wrong"]).filter(([t]) => t !== say(f)),
            solution: ["The shift in the speck goes with the field E.", "What is left over of the two pulls goes with how much the field differs between the two ends, so with its growth.", `Multiply the two. A: ${e1} × ${c1} = ${e1 * c1}. B: ${e2} × ${c2} = ${e2 * c2}.`, `B compared with A is ${e2 * c2} / ${e1 * c1} = ${num(f)}.`],
            sense: "E times the change of E is half the change of E². So one could also compare how fast E² grows.",
            because: `One centimeter farther, E² grows by about 2 × ${e1} × ${c1} = ${2 * e1 * c1} at A and by 2 × ${e2} × ${c2} = ${2 * e2 * c2} at B. The pull is the slope of the energy, and that goes with E².`,
          };
        },
        (r) => {
          const slab = r.pick(["A slab of plastic", "A glass plate", "A bar of wax"]);
          return {
            question: `${slab} is halfway in between two charged plates and is drawn farther in. Deep between the plates the field points straight from one to the other. Where does the pull along the plates come from?`,
            right: ["From the bulging, uneven field at the edge of the plates", "Only there do the lines bend, so that something is left over along the plates."],
            wrong: [
              ["From the strong field deep between the plates", "It is strong, but it points straight across. It pulls the two ends of each atom toward the two plates, and not inward.", "strong-is-enough"],
              ["From the front end of the slab, whose charge the plates attract", "The front end runs along the field, so no charge shows there. The field deep inside is even on both sides of it.", "polarized-is-charged"],
            ],
            solution: ["Deep between the plates the field is even. It goes straight across and cannot pull along the plates.", "At the edge the field gets weaker toward the outside, and its lines are bent.", "There the two pulls on each stretched atom do not cancel, and the rest points inward, toward the stronger field.", "The part of the slab at the edge is drawn in and takes the rest along."],
            sense: "The energy gives the size of the pull without any knowledge of the field at the edge.",
            because: "The pull at a steady voltage does not depend on how far the slab is in. So it must come from something that stays the same all the time, and that is the edge of the plates.",
          };
        },
        (r) => {
          const [left, right] = r.pick([["left", "right"], ["right", "left"]] as const), speck = r.pick(["speck of dust", "bead of glass", "drop of oil"]);
          return {
            question: `Two charged plates are not quite parallel. On the ${left} they are close together, on the ${right} farther apart. A neutral ${speck} floats between them. Which way is it pulled?`,
            right: [`To the ${left}, to the narrow end`, "The same voltage over a shorter way makes a stronger field there."],
            wrong: [
              [`To the ${right}, where there is more room`, "Room does not pull. The field is weaker there, and neutral things are drawn to the stronger field.", "upside-down"],
              ["Straight to the plus plate", "Its minus end is pulled there and its plus end to the other plate, nearly equally hard. What is left over follows the change of the field.", "sign-decides"],
              ["Nowhere, because the field is not strong enough to tear charges off", "No charge has to be torn off. A small shift in an uneven field is enough.", "nothing-happens"],
            ],
            solution: ["Both plates have one voltage all along, so the field is the voltage divided by the gap at each place.", `On the ${left} the gap is narrow, so the field is stronger there.`, `A neutral speck is drawn to the stronger field, so to the ${left}.`],
            sense: "Tilt the plates the other way, and it goes the other way. Swap plus and minus, and nothing changes.",
            because: `Think of the speck as a tiny bit of filling. The capacitance grows most if it sits where the gap is narrow, and at a steady voltage things move to where C is larger.`,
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
        { value: 4, why: "The plastic brings no charge, that is right. But its layers weaken the field, and to keep the voltage more charge has to flow onto the plates.", mistake: "nothing-happens", work: ["Still 4 µC"] },
        { value: 4 / 3, why: "You divided by κ. That is what the voltage does when the plates are cut off. Here the voltage is kept, and it is the charge that changes.", mistake: "wrong-thing-fixed", work: ["4 / 3 = 1.33 µC"] },
        { value: 8, why: "8 µC is what flows in. The 4 µC from before are still there.", mistake: "stopped-early", work: ["(3 − 1) × 4 = 8 µC"] },
        { value: 16, why: "κ already counts everything, the empty space too. The 1 does not have to be added again.", mistake: "chi-for-kappa", work: ["(3 + 1) × 4 = 16 µC"] },
      ],
      solution: ["The voltage is kept the same. So the field between the plates must stay as strong as it was.", "The layers on the plastic cover up two thirds of whatever is on the plates. Only a third is left to make the field.", "For that third to be 4 µC, as before, there must be 3 times as much in all: 3 × 4 = 12 µC."],
      sense: "The 8 µC that were added came from the battery. Take the plastic out, and they flow back.",
    },
    // Plates 10 mm apart are charged to 100 V and disconnected. You slide in a metal sheet 4 mm thick.
    "9q9j15": {
      idea: "filled-gap", level: 2,
      typed: [
        { value: 40, why: "40 volts belong to the 4 mm where the metal is now. That is the part that has gone.", mistake: "stopped-early", work: ["4 × 10 = 40 V"] },
        { value: 100, why: "The sheet is neutral and touches nothing. But its charges move to its two faces, and inside it no field is left.", mistake: "nothing-happens", work: ["Still 100 V"] },
        { value: 1000 / 6, why: "The voltage cannot rise. A part of the way has lost its field, so less is left to add up.", mistake: "upside-down", work: ["100 × 10 / 6 = 167 V"] },
        { value: 25, why: "You divided by the thickness of the sheet. What counts is how many millimeters still have a field.", mistake: "part-left-out", work: ["100 / 4 = 25 V"] },
      ],
      solution: ["Without the sheet there are 100 / 10 = 10 volts across every millimeter.", "The charge cannot leave the plates, so in the air the field stays as it was.", "Inside the metal the charges move until the field is gone. So 4 mm bring no voltage.", "6 mm of air are left: 6 × 10 = 60 V."],
      sense: "It is the same as if the plates were only 6 mm apart. Where in the gap the sheet hangs makes no difference.",
    },
    // Glass is put in an even electric field. Where can you find net charge on it?
    "1k1o5m": {
      idea: "where-charge-shows", level: 1, options: [{ mistake: "polarized-is-charged" }, null, { mistake: "nothing-happens" }],
      solution: ["In every atom the field shifts plus a little one way and minus the other.", "Inside, the plus end of each atom lies beside the minus end of the next one, so there the two cancel.", "At a face there is no next atom. Where the field comes out plus sticks out, and where it goes in minus is bare.", "On the sides that run along the field nothing sticks out."],
      sense: "Both faces show equally much, so the glass as a whole stays neutral.",
    },
    // A solid has 5 × 10²⁸ atoms in each cubic meter. In each, a charge of 1.6 × 10⁻¹⁹ C shifts by 10⁻¹⁵ m.
    a2r0eo: {
      idea: "layer-from-shift", level: 2,
      typed: [
        { value: 8e-6, why: "That is right in coulombs. The box asks for µC, so multiply by a million.", mistake: "powers-of-ten", work: ["5 × 10²⁸ × 1.6 × 10⁻¹⁹ × 10⁻¹⁵ = 8 × 10⁻⁶ C"] },
        { value: 80, why: "One power of ten too many. 28 − 19 − 15 is −6.", mistake: "powers-of-ten", work: ["8 × 10⁻⁵ C = 80 µC"] },
        { value: 0.8, why: "One power of ten too few. 28 − 19 − 15 is −6.", mistake: "powers-of-ten", work: ["8 × 10⁻⁷ C = 0.8 µC"] },
        { value: 8000, why: "You turned 8 × 10⁻⁶ C into thousandths of a µC. One millionth of a coulomb is one µC.", mistake: "powers-of-ten", work: ["8 × 10⁻⁶ C = 8,000 nC"] },
      ],
      solution: ["When the plus shifts by δ, a slice as thick as δ sticks out of each square meter of face.", "In each cubic meter there are N q = 5 × 10²⁸ × 1.6 × 10⁻¹⁹ = 8 × 10⁹ coulombs that can shift.", "The slice has 10⁻¹⁵ cubic meters, so it holds 8 × 10⁹ × 10⁻¹⁵ = 8 × 10⁻⁶ C.", "That is 8 µC on each square meter."],
      sense: "Eight billion coulombs times a shift too small to imagine gives a quantity that a simple instrument can measure.",
    },
    // The plates carry 6 µC on each square meter, and the gap is full of plastic for which κ is 3.
    "1ovn8ul": {
      idea: "left-over", level: 1,
      typed: [
        { value: 2, why: "2 µC is what is left over to make the field. The layer on the plastic is the other part.", mistake: "stopped-early", work: ["6 / 3 = 2 µC"] },
        { value: 6, why: "Then nothing would be left to make a field, and without a field there is no layer. Only metal covers up everything.", mistake: "glass-like-metal", work: ["All 6 µC covered"] },
        { value: 12, why: "κ − 1 = 2 compares the layer with what is left over, not with the 6 µC on the plate.", mistake: "chi-for-kappa", work: ["(3 − 1) × 6 = 12 µC"] },
        { value: 3, why: "You divided by κ − 1. For each unit left over there are κ units in all, so divide by 3.", mistake: "chi-for-kappa", work: ["6 / (3 − 1) = 3 µC"] },
        { value: 18, why: "The plastic can never show more than the plate that pulls at it.", mistake: "upside-down", work: ["3 × 6 = 18 µC"] },
      ],
      solution: ["With the plastic the field is 3 times weaker than without it.", "The field is made by the charge that is left uncovered. So a third of it is left over: 6 / 3 = 2 µC.", "The plastic covers up the rest: 6 − 2 = 4 µC on each square meter."],
      sense: "Covered to left over is 4 to 2, that is 2 to 1. And κ − 1 is 2. It fits.",
    },
    // In a block of plastic P points to the right, and it is stronger on the right than on the left.
    zneg54: {
      idea: "where-charge-shows", level: 2, options: [{ mistake: "nothing-happens" }, { mistake: "polarized-is-charged" }, null],
      solution: ["Draw a small box in the middle. P says how much plus moves to the right through each square meter.", "On the left side of the box a little plus comes in. On the right side P is stronger, so more plus goes out.", "The box was neutral. More plus has left it than has come, so minus is left over.", "In letters: ρ = −∇·P, and here P grows along its own way."],
      sense: "If P is 3 on the left and 5 on the right, the box is left with 3 − 5 = −2.",
    },
    // A field line in air hits a flat piece of glass at a slant. How does it go on inside?
    oky4oc: {
      idea: "field-at-a-face", level: 2, options: [null, { mistake: "bends-like-light" }, { mistake: "whole-field-shrinks" }],
      solution: ["Cut the field into two parts, one straight through the surface and one along it.", "The part straight through meets the layer of charge on the face, and gets κ times weaker.", "The part along the surface meets no layer. It stays as it was.", "So inside, the part along the surface weighs more than before, and the line leans over toward the surface."],
      sense: "With κ = 7, 700 through and 100 along become 100 and 100. The lean grows from 8 to 45 degrees.",
    },
    // Two charged balls in air repel with 400 µN. What is the force at the same distance under water, with κ = 80?
    "1qxd0qo": {
      idea: "charges-in-a-liquid", level: 1,
      typed: [
        { value: 0.0625, why: "You divided by 80 twice, once for each ball. But a ball's own cloak lies evenly around it and does not change the force on it.", mistake: "two-cloaks", work: ["400 / 80 / 80 = 0.0625 µN"] },
        { value: 400, why: "The balls keep their charge, but in water a cloak of turned molecules hides nearly all of it.", mistake: "nothing-happens", work: ["Still 400 µN"] },
        { value: 32000, why: "Water weakens the force. Divide by κ.", mistake: "upside-down", work: ["400 × 80 = 32,000 µN"] },
        { value: Math.sqrt(2000), why: "You divided by the root of κ. The force carries one whole factor of κ, not half of one.", mistake: "two-cloaks", work: ["400 / √80 = 44.7 µN"] },
      ],
      solution: ["The water molecules turn their opposite ends to each ball and hide all but 1/80 of its charge.", "So the field that one ball makes at the place of the other is 80 times weaker.", "The other ball feels this field with its full charge. So there is one factor of 80: 400 / 80 = 5 µN."],
      sense: "The force has nearly gone. This is why salt comes apart so easily in water.",
    },
    // A sheet of plastic is held at the edge of a charged capacitor and let go.
    "1va4sri": {
      idea: "neutral-drawn-in", level: 1, options: [null, { mistake: "sign-decides" }, { mistake: "nothing-happens" }],
      solution: ["The field shifts the charges in the plastic. Next to the plus plate it shows minus, next to the minus plate plus.", "So the charge that is nearer to each plate is always the opposite kind, and is pulled.", "At the edge the field gets stronger toward the inside, so the pull points inward, and the sheet is drawn in."],
      sense: "The energy agrees: with the plastic inside, the same charge on the plates makes a weaker field and stores less energy.",
    },
    // Two plates are held at 2,000 volts. For each centimeter that a slab slides in, their capacitance grows by 10 pF.
    xcs27u: {
      idea: "energy-and-pull", level: 1,
      typed: [
        { value: 4, why: "The ½ is missing. Half of what the battery pays goes into the store, and only the other half pulls.", mistake: "half-forgotten", work: ["2,000² × 10⁻⁹ = 0.004 N"] },
        { value: 0.02, why: "10 pF is the growth for each centimeter. For each meter it is 100 times as much.", mistake: "powers-of-ten", work: ["½ × 2,000² × 10⁻¹¹ = 0.00002 N"] },
        { value: 0.002, why: "That is right in newtons. The box asks for millinewtons.", mistake: "powers-of-ten", work: ["½ × 2,000² × 10⁻⁹ = 0.002 N"] },
        { value: 0.001, why: "The voltage has to be squared. It sets both how much charge there is and what each charge gives.", mistake: "grows-evenly", work: ["½ × 2,000 × 10⁻⁹ = 10⁻⁶"] },
      ],
      solution: ["10 pF for each centimeter is 1,000 pF for each meter, or 10⁻⁹ farad per meter.", "The battery pays V² ΔC, the store takes half of it, and the other half does the work F Δx.", "So F = ½ V² ΔC / Δx = ½ × 2,000² × 10⁻⁹ = 0.002 N, and that is 2 mN."],
      sense: "It is about the weight of a fifth of a gram. A light sheet that slides easily would really move.",
    },
    // A minus-charged comb lifts bits of paper. What would a plus-charged comb do?
    txvbtd: {
      idea: "neutral-drawn-in", level: 1, options: [{ mistake: "sign-decides" }, null, { mistake: "sign-decides" }],
      solution: ["Paper is neutral. Near a minus comb its plus shifts a little toward the comb, and this near side is pulled.", "Near a plus comb it is the minus that shifts toward the comb.", "So the side near the comb is always of the opposite kind, and the paper is pulled in both cases."],
      sense: "The force goes with E², and a square does not change when the field turns around.",
    },
  },
};
