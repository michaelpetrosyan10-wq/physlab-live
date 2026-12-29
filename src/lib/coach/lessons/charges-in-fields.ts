/** The coach for "Steering charges". */
import { area, moving, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { capital, num, PEOPLE, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "one-change", habit: "part", name: "Found one effect and missed the other",
    thinking: "You found one thing that matters here, and you got that step right. But there's something else that counts too, or the same change does a second thing somewhere else. It's easy to miss, because one result already feels like an answer.",
    why: [
      "If you run twice as fast on the same track, you're done in half the time. But in a magnetic field the track changes too: twice the speed also makes the circle twice as long. Count only the speed and the faster one wins. Count both and it's a tie.",
      "This lesson is full of pairs like that. A stray needs less force and also gets less. A lens pushes twice, once inward and once outward. A beam gets squeezed and then spread. Each time, the answer comes from comparing the two.",
    ],
    fix: "Write down two lines, one for each thing the change does, and don't put them together until the end.",
    always: "When you've found one effect, ask what else changes.",
  },
  {
    id: "magnet-does-work", habit: "everyday", name: "Let the magnet change the speed",
    thinking: "You've seen a magnet pull a nail and make it fly, and a strong field does push hard. So it's natural to think it speeds a charge up, or that the charge loses energy in it.",
    why: [
      "The magnetic force on a moving charge is always exactly sideways. Tie a stone to a string and whirl it around on smooth ice. The string pulls hard the whole time, but the stone doesn't get faster or slower. It only turns.",
      "That's why every accelerator needs electric fields too. The magnets keep the beam on its path, but only an electric field can give it energy.",
    ],
    fix: "Sort the forces first. The electric one acts along the field and can change the speed. The magnetic one acts sideways and only turns the charge.",
    always: "Magnets turn a charge. Only electric fields speed it up or slow it down.",
  },
  {
    id: "not-in-step", habit: "scaling", name: "Assumed it grows in proportion",
    thinking: "Twice as much here, so twice as much there. In R = p/(q B) that works for the momentum, so it's tempting to use it everywhere: for the mass, the field of a lens, or the opening of a microscope. Or you knew there was a power in it, but picked a different one.",
    why: [
      "After the same voltage, an atom with 4 times the mass has only 2 times the momentum, because it's also slower. So the mass comes in as a square root. In a magnetic lens the field works twice, once to turn the electron and once to pull it inward, so it comes in squared.",
      "You can test it on something you know. If the radius grew in proportion to the mass, carbon-14 and carbon-12 would land about twice as far apart as they really do, and every measured age of old wood would be wrong.",
    ],
    fix: "Ask how many times the thing acts, or write down the rule with its square or root. Then put in the factor.",
    always: "Is it a root, a square or a cube? Check before you scale.",
  },
  {
    id: "push-along-field", habit: "direction", name: "Pushed it along the field",
    thinking: "Gravity pulls along its field, and an electric field does the same to a charge. So you'd expect a magnetic field to push along its arrows too, and a charge in an electric field to end up where the field points.",
    why: [
      "If magnets pushed along their field, a proton at rest next to a magnet would start to move. It doesn't. The force needs motion, and it's at right angles both to the motion and to the field.",
      "With both fields at once it gets even stranger. The charge starts out along E, but B turns it, and on average it moves sideways. You can see something similar on a weather map. The air doesn't run straight into a low, it goes around it, because the turning Earth bends its path.",
    ],
    fix: "Draw two arrows, one for the motion and one for the field. The magnetic force is at right angles to both. Find it with your right hand, and reverse it for a negative charge.",
    always: "The magnetic force is at right angles to the motion and to the field.",
  },
  {
    id: "sign-decides", habit: "direction", name: "Lost track of the signs",
    thinking: "A lot of things reverse here: a negative charge, swapped voltages, a force pointing the other way, two arrows taken in the wrong order. You knew that something reverses. But one sign got lost along the way, or you counted one where two of them cancel.",
    why: [
      "For a single push, one sign is all it takes. Send an electron and a proton side by side across the same field, and they're pushed to opposite sides. If you forget the sign, your electron goes where the proton should.",
      "But often a result takes two steps, and both of them reverse. Then the changes cancel, as in −3 times −3. In crossed fields both forces change sign with the charge, so they balance at the same speed for plus and minus. In a magnetic lens the turning reverses and so does the pull on it, so the push still points inward.",
    ],
    fix: "Go step by step and count the sign changes. One of them reverses the result, and two leave it as it was.",
    always: "Count the sign changes. One reverses the result, two cancel.",
  },
  {
    id: "equal-means-cancel", habit: "adding", name: "Thought equal and opposite must cancel",
    thinking: "Two pushes are equally strong and point in opposite directions. In a tug of war nothing would move then. So it seems the two should cancel here too, or one of them must secretly be stronger.",
    why: [
      "Start with 100 coins. Pay a quarter of what you have, then receive a quarter of what you have. You end up with 93.75 coins, not 100, because the second quarter comes from a smaller pile. Do it in the other order and you get 93.75 again.",
      "Two pushes cancel only if they act at the same place, for the same time, on the same thing. In an electric lens one of them lasts longer. In a pair of magnets one of them catches the particle farther out.",
    ],
    fix: "For each push, ask where the particle is and how long the push lasts. They cancel only if both of those are the same.",
    always: "Equal pushes cancel only at the same place and for the same time.",
  },
  {
    id: "more-is-better", habit: "limits", name: "Expected more to be better",
    thinking: "A stronger lens focuses better, a field that changes more holds more tightly, and a wider opening lets more in. All of that is true as long as you're far from a limit, so it's easy to take it for a rule.",
    why: [
      "Put on glasses that are much too strong and you see worse than with none. A row of lenses that are too strong throws the particle across the center, a little farther out each time.",
      "In a ring, the same change of the field that holds the beam up and down can let it slip away sideways. And a wide opening shrinks the blur from the waves but makes the blur from the lens grow, eight times as large for twice the width.",
    ],
    fix: "Ask what gets worse when you turn it up. The best value, or the limit, is where the two effects meet.",
    always: "Turn it all the way up in your mind and see what breaks.",
  },
  {
    id: "swapped-sides", habit: "names", name: "Mixed up the two of a pair",
    thinking: "Two things go together as a pair here, and you took one for the other: in and out for up and down, the blur from the waves for the one from the lens, the foot of an arch for its top, or half the distance for all of it. You know both, but they sit close together in the question or the rule.",
    why: [
      "You can tell them apart with an easy case. In a uniform field n is 0. Two circles through one point meet again, so sideways there's a push back, and that fits 1 − n = 1. Up and down nothing brings a stray back, it just keeps climbing on its corkscrew, and that fits n = 0. So n belongs to up and down.",
      "For the two blurs, imagine closing the opening almost completely. Now all the rays go through the best part of the lens, so any blur that's left must come from the waves. A narrow opening gives you wave blur, and a wide one gives you lens blur.",
    ],
    fix: "Before you use one of a pair, put in 0 or something extreme and see if it does what you expect.",
    always: "Try the case zero to see which one is which.",
  },
  {
    id: "adds-plainly", habit: "adding", name: "Added what should add as squares",
    thinking: "The two numbers go together, so you added them, or subtracted one from the other. For prices, or for steps along one line, that's exactly right.",
    why: [
      "Walk 3 m east and then 4 m north. You're 5 m from where you started, not 7, because 3² + 4² = 5². Things that don't depend on each other often add like that, like the two short sides of a right triangle.",
      "Two blurs do, because they rarely push a ray the same way at the same time. And in a ring it's the squares of the swings, 1 − n and n, that add up to 1, not the swings themselves.",
    ],
    fix: "Ask whether the rule adds the numbers or their squares. If it's the squares, then square, add, and take the root at the end.",
    always: "Square first, then add, then take the root.",
  },
  {
    id: "beside-the-point", habit: "cause", name: "Picked something that isn't the cause",
    thinking: "Your answer sounds sensible, and it does have to do with the subject. It may even be true. But it's not what sets the limit here.",
    why: [
      "Imagine your reason went away. If nobody lived near an accelerator, it would still have to be large, because its particles need a large circle. If the tube of a microscope were perfectly empty, the picture would still be blurred.",
      "A real cause changes the number. R = p/(q B) contains the momentum, the charge and the field, and nothing else. The blur contains the wavelength, the opening and the error of the lens.",
    ],
    fix: "Find the formula or law that gives the size of the effect. The cause has to appear in it.",
    always: "Take your reason away in your mind. Does the effect go away too?",
  },
  {
    id: "mass-decides", habit: "names", name: "Thought the mass decides",
    thinking: "Heavy things are hard to move, and light ones get blown around. So it seems the mass should always make a difference to how something moves.",
    why: [
      "It does when a force has to change a motion. But at the speed E/B the two forces cancel, so there's nothing to change. There's no mass at all in q v B = q E, and even the charge cancels.",
      "Watch leaves and logs on a calm river. After a while they all drift at the speed of the water. The mass decides how long that takes, but not how fast the river runs.",
    ],
    fix: "Write down the law and see whether m is in the result. Often it cancels, or it only sets the size of the loops.",
    always: "If there's no m in the result, the mass doesn't matter.",
  },
  {
    id: "units-slip", habit: "units", name: "Lost track of the units",
    thinking: "You had a sensible number, but a small label on it got lost: centimeters, millimeters, millions of volts, or turns where you needed radians.",
    why: [
      "The formulas in this lesson only work with meters, kilograms, seconds, coulombs and tesla. Put in 50 for 50 cm and you're off by a hundred or more, even though all the digits look right.",
      "Turns and radians can fool you more quietly. One full turn is 2π radians, so if you mix them up you're off by a factor of about 6.",
    ],
    fix: "Change every number to meters, seconds and radians before it goes into the formula, and change back at the end.",
    always: "Meters, seconds and radians first, then the formula.",
  },
  {
    id: "upside-down", habit: "sums", name: "Turned the fraction upside down",
    thinking: "You had the right numbers, but you multiplied where you should have divided, or the other way around. That happens quickly when you have to solve a rule like R = p/(q B) for another letter.",
    why: [
      "Imagine making one number huge. In an enormously strong field the circle has to be tiny, so B goes on the bottom. With an enormous momentum the lens can hardly bend the path, so the focal length has to be long, and p goes on top.",
      "If your answer moves the other way, the fraction is upside down.",
    ],
    fix: "Say it in words before you calculate: more field means a smaller circle, and more momentum means a larger circle and a weaker lens.",
    always: "Make one number huge and see if the answer goes the right way.",
  },
  {
    id: "lost-factor", habit: "sums", name: "Left out a number in the rule",
    thinking: "You had the right idea and the right letters. But a rule has plain numbers in it too, like the 2 in √(2 g L), the ¼ for the error of a lens, or the 0.61 for the waves. They look like decoration, and one of them got lost.",
    why: [
      "Each of those numbers is there for a reason. The 2 in q/(2 p) is there because half of the inward push is used up keeping the electron going around the axis. Leave it out and your lens is four times as strong as the real one.",
      "Try your rule on a case you know. In the lesson, half a tesla over 5 mm gave electrons from 200,000 volts a focal length of 9 mm. If your rule says 2 mm, something is missing, and you'd never see that from the letters alone.",
    ],
    fix: "Write down the whole rule before you put numbers in. Then check that each plain number in it shows up in your calculation.",
    always: "Copy the whole rule first, plain numbers included.",
  },
  {
    id: "slow-formula", habit: "limits", name: "Used the slow formula for a fast particle",
    thinking: "p = m v and energy = ½ m v² have always worked for you, for cars and stones and slow protons too. And nothing in the formula warns you when it stops being true.",
    why: [
      "By ½ m v², an electron that has gone through a million volts would fly at almost twice the speed of light, and nothing can do that. Near that speed the momentum keeps growing while the speed hardly changes.",
      "There's a quick test. Compare the energy of motion with m c², which is 0.511 MeV for an electron and 938 MeV for a proton. If it's more than a few percent of that, you need energy² = (p c)² + (m c²)².",
    ],
    fix: "Compare the energy with m c² first, then choose the formula. R = p/(q B) itself is always right, as long as p is the true momentum.",
    always: "Use the slow formulas only if the energy is tiny next to m c².",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "Your number is right, and you need it. But it comes from the middle of the calculation, and it feels like the answer because it took some work to get.",
    why: [
      "The radius isn't where the particle lands yet, because the spot is two radii from the slit. The factor by which something grows isn't the thing itself. And an angle isn't the number of magnets.",
      "The last sentence of the question tells you what it wants, often with the unit. If your number is called something else, there's one more step.",
    ],
    fix: "Say what your number is, with its unit. Then read the last sentence of the question again.",
    always: "Name your number, then read the last sentence again.",
  },
];

const Q = 1.6e-19, PROTON = 1.67e-27, C = 3e8, G = 9.8, TAU = 2 * Math.PI;
const TRIPLES = [[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17]] as const;
const TIMES: Record<number, string> = { 2: "twice", 3: "3 times", 4: "4 times", 5: "5 times", 0.5: "half" };
type Arrow = readonly [number, number, number];
const cross = ([a, b, c]: Arrow, [x, y, z]: Arrow): Arrow => [b * z - c * y, c * x - a * z, a * y - b * x];
/** Follows a charge in steps that are small compared with one turn: w is q B/m, e is q E/m along y. Stops at `end` or after some time. */
const fly = (w: number, vx: number, vy: number, stop: (b: { t: number; x: number; y: number; vx: number; vy: number }) => boolean, e = 0) =>
  moving({ vx, vy }, (b) => [w * b.vy, e - w * b.vx], stop, 0.001 / w, 60_000);
/** A circle of radius 1 through the slit, turned by some degrees: where does it cut the plate again? */
const lands = (deg: number) => { const t = (deg * Math.PI) / 180; return solve((x) => Math.hypot(x - Math.cos(t), Math.sin(t)) - 1, 0.5, 3); };
/** The waves from all over a round opening add up to nothing for the first time at this number. */
const firstDark = () => solve((x) => area((t) => Math.cos(t - x * Math.sin(t)), 0, Math.PI, 200), 3, 4.5);
const PLACES: [string, Arrow][] = [["east", [1, 0, 0]], ["west", [-1, 0, 0]], ["north", [0, 1, 0]], ["south", [0, -1, 0]], ["straight up", [0, 0, 1]], ["straight down", [0, 0, -1]]];
const nameOfWay = (a: Arrow) => PLACES.find(([, b]) => b.every((n, i) => Math.abs(n - a[i]) < 1e-9))![0];
/** Pairs of atoms that differ only in mass, in units of mass. */
const TWINS = [["lithium", 6, 7], ["boron", 10, 11], ["carbon", 12, 14], ["oxygen", 16, 18], ["neon", 20, 22], ["magnesium", 24, 26], ["chlorine", 35, 37], ["potassium", 39, 41], ["copper", 63, 65], ["strontium", 84, 88]] as const;

const ideas: Idea[] = [
  {
    id: "the-circle", name: "The circle tells you the momentum",
    spot: "A charge flies across a magnetic field, and you're asked how big its circle is, how long one trip takes, which way it's pushed, or how large a ring has to be.",
    teach: [
      "Draw two arrows on a turntable, a short one and a long one, both starting at the center. They turn by the same angle in the same time, even though the tip of the long one moves faster. A magnetic field does that to the arrow of the momentum. It turns long arrows and short ones at the same rate, q B/m radians per second. So slow protons and fast ones all need the same time for one trip: 65.6 billionths of a second in 1 tesla.",
      "How big is the circle? The particle keeps moving while its arrow turns. In the time of one trip a fast one gets farther, so its circle is bigger. Work it out and you get R = p/(q B), with the momentum on top and the field on the bottom.",
      "Close to the speed of light something changes. More energy still makes the arrow p longer, but the particle hardly gets faster, and the field needs more time to turn it. R = p/(q B) still holds, but each trip takes longer. For a ring with particles like that, energy in electron volts = 3 × 10⁸ × B × R. Since magnets have a limit, the only way to get more energy is a bigger ring.",
    ],
    see: {
      demo: { plot: "cyclotron" },
      guess: "At 5 million m/s and 1 tesla the radius is 5.2 cm. You're going to double the speed and then look at 2 tesla. What will the radius be there? And what will happen to the time for one trip?",
      saw: "At 10 million m/s and 2 tesla it's 5.2 cm again, because both the momentum and the field are doubled. And the time for one trip, which is given for 1 tesla, doesn't change at all, whatever the speed.",
    },
    plan: [
      "Find the momentum. If it's slow, use m v. If it's fast, use energy² = (p c)² + (m c²)².",
      "For the radius, R = p/(q B), with only the part of p that goes across the field.",
      "For the time of one trip, if it's slow, 2π m/(q B). The speed doesn't matter.",
      "For large rings, energy in eV = 3 × 10⁸ × B × R.",
      "Check that more momentum makes the circle bigger and more field makes it smaller.",
    ],
    say: {
      ask: "If every trip takes the same time, why can't a cyclotron keep speeding protons up forever?",
      points: ["The times are equal only while p = m v", "Near the speed of light more energy means more momentum but hardly more speed", "The circle grows but the proton hardly gets faster, so a trip takes longer", "It falls out of step with the voltage in the gap"],
      model: "The trips take equally long only as long as twice the momentum also means twice the speed. Near the speed of light the momentum keeps growing, and so does the circle, but the speed hardly changes. So each trip takes a little longer. The voltage in the gap keeps its old rhythm, and after enough trips the proton arrives when the push points backward and slows it down.",
    },
    step: "How large is the circle?",
    before: { lesson: "electromagnetism", what: "why the magnetic force is q v × B, at right angles to the motion and to the field" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const [motion, m] = r.pick(PLACES), [field, f] = r.pick(PLACES), [who, plus] = r.pick([["A proton", true], ["An electron", false], ["An atom that has lost one electron", true], ["A muon with a negative charge", false]] as const);
          const c = cross(m, f), way = (plus ? c : c.map((n) => -n)) as unknown as Arrow;
          if (!c.some((n) => n !== 0)) return null;
          const right = capital(nameOfWay(way)), back = capital(nameOfWay(way.map((n) => -n) as unknown as Arrow));
          return {
            question: `${who} flies ${motion} through a magnetic field that points ${field}. Which way is it pushed?`,
            right: { text: right, value: right, why: `The force is at right angles to the motion and to the field. Curl the fingers of your right hand from “${motion}” to “${field}” and your thumb points ${nameOfWay(c)}.${plus ? "" : " For a negative charge it's the opposite."}` },
            wrong: [
              { text: back, value: back, why: plus ? "You have the right line but the wrong end of it. Your fingers have to curl from the motion to the field, not the other way." : "That's the push on a positive charge. This charge is negative, so the push is reversed.", mistake: "sign-decides", work: [plus ? "Field first, then motion" : "Right hand, but no change for the minus sign"] },
              { text: `${capital(field)}, along the field`, value: field, why: "An electric field pushes along its arrows. A magnetic field pushes at right angles to them.", mistake: "push-along-field" },
              { text: `${capital(motion)}, so it gets faster`, value: motion, why: "No part of the magnetic force points along the motion. It only turns the path.", mistake: "magnet-does-work" },
            ],
            solution: ["The force is q v × B. It's at right angles to the motion and to the field, so only two directions are left.", `Curl the fingers of your right hand from “${motion}” to “${field}” and your thumb points ${nameOfWay(c)}. That's the push on a positive charge.`, plus ? `The charge is positive, so it's pushed ${nameOfWay(way)}.` : `The charge is negative, so reverse that: ${nameOfWay(way)}.`],
            sense: "The push has no part along the motion, so the speed stays the same and the path is a circle.",
            // With the arrows written as numbers. The push must stand at a right angle to both, and form a right-handed set with them.
            proof: () => { const found = PLACES.find(([, p]) => { const [d] = [m[0] * (f[1] * p[2] - f[2] * p[1]) - m[1] * (f[0] * p[2] - f[2] * p[0]) + m[2] * (f[0] * p[1] - f[1] * p[0])]; return d === (plus ? 1 : -1); })!; return capital(found[0]); },
          };
        }
        if (kind === 1) {
          const a = r.pick([2, 3, 4, 0.5]), b = r.pick([2, 3, 4, 5]), R = r.pick([3, 4, 6, 8, 12, 15, 24, 30, 60]), value = (R * a) / b, who = r.pick(["A proton", "An electron", "A helium nucleus"]);
          if (a === b) return null;
          return {
            question: `${who} moves on a circle with a radius of ${R} cm, far below the speed of light. Another one has ${TIMES[a]} the speed, in a field that's ${TIMES[b]} as strong. What is the radius of its circle?`,
            right: { value, why: `R = m v/(q B). The speed gives a factor of ${a} and the field a factor of 1/${b}: ${R} × ${a} / ${b} = ${num(value)} cm.` },
            wrong: [
              { value: R * a, why: "That's what the speed does. But the field is stronger too.", mistake: "one-change", work: [`${R} × ${a} = ${num(R * a)} cm`] },
              { value: R / b, why: "That's what the field does. But the speed is different too.", mistake: "one-change", work: [`${R} / ${b} = ${num(R / b)} cm`] },
              { value: R * a * b, why: "A stronger field bends the path more, so it makes the circle smaller.", mistake: "upside-down", work: [`${R} × ${a} × ${b} = ${num(R * a * b)} cm`] },
            ],
            typed: { unit: "cm", hint: "R = m v/(q B). Which of the two is on top, and which is on the bottom?" },
            solution: ["The radius is R = m v/(q B).", `${capital(TIMES[a])} the speed multiplies the radius by ${a}. ${capital(TIMES[b])} the field divides it by ${b}.`, `${R} × ${a} / ${b} = ${num(value)} cm.`],
            sense: "A fast particle makes a wide curve, and a strong field makes a tight one.",
            proof: () => { const wide = (w: number, v: number) => fly(w, v, 0, (q) => q.t * w > Math.PI).y / 2; return (R * wide(b, a)) / wide(1, 1); },
          };
        }
        const B = r.pick([0.2, 0.4, 0.5, 0.8, 1.2, 1.5, 1.6, 2]), v = r.pick([1, 2, 3, 4, 5, 6, 8]), k = r.pick([2, 3]), T = 65.6 / B;
        return {
          question: `In a field of 1 tesla a slow proton needs 65.6 ns for one trip around its circle. How long does a proton at ${v * k} million m/s need in a field of ${B} tesla? (At this speed it still counts as slow.)`,
          right: { value: T, why: `T = 2π m/(q B). The speed doesn't matter, and the field is on the bottom: 65.6 / ${B} = ${num(T)} ns.` },
          wrong: [
            { value: 65.6 * B, why: `You multiplied by the field. A ${B > 1 ? "stronger field turns the proton faster, so it needs less time" : "weaker field turns the proton more slowly, so it needs more time"}.`, mistake: "upside-down", work: [`65.6 × ${B} = ${num(65.6 * B)} ns`] },
            { value: T / (v * k), why: "You had the fast proton get around sooner. But its circle is also bigger, by the same factor.", mistake: "one-change", work: [`65.6 / ${B} / ${v * k} = ${num(T / (v * k))} ns`] },
            { value: 65.6, why: "You're right that the speed doesn't matter. But the field does.", mistake: "one-change", work: ["The time is the same for all: 65.6 ns"] },
          ],
          typed: { unit: "ns", hint: "T = 2π m/(q B). Which number in the question isn't in it?" },
          solution: ["T = 2π m/(q B). The speed isn't in it, because a faster proton also has farther to go.", `The field is ${B} times as strong, and it's on the bottom: 65.6 / ${B} = ${num(T)} ns.`],
          sense: `So it makes ${num(1000 / T, 2)} trips in one millionth of a second.`,
          proof: () => { const w = (Q * B) / PROTON, turn = fly(w, v * k * 1e6, 0, (b) => b.t * w > 4 && b.vy <= 0); return turn.t / 1e-9; },
        };
      }
      if (level === 2) {
        if (r.chance(0.5)) {
          const v = r.pick([1, 1.5, 2, 3, 4, 5, 6, 8, 10]), B = r.pick([0.2, 0.3, 0.4, 0.5, 0.8, 1.2, 1.5, 1.8]), [who, m, q, text] = r.pick([["A proton", 1.67, 1, "It weighs 1.67 × 10⁻²⁷ kg and has a charge of 1.6 × 10⁻¹⁹ C"], ["A helium nucleus", 6.64, 2, "It weighs 6.64 × 10⁻²⁷ kg and has two charges of 1.6 × 10⁻¹⁹ C"], ["A nucleus of heavy hydrogen", 3.34, 1, "It weighs 3.34 × 10⁻²⁷ kg and has a charge of 1.6 × 10⁻¹⁹ C"]] as const), R = (m * v) / (1.6 * q * B);
          return {
            question: `${who} flies at ${v} million m/s across a field of ${B} tesla. ${text}. What is the radius of its circle, in cm?`,
            right: { value: R, why: `R = m v/(q B) = ${m} × 10⁻²⁷ × ${v} × 10⁶ / (${num(1.6 * q)} × 10⁻¹⁹ × ${B}) = ${num(R / 100)} m.` },
            wrong: [
              // With two charges both slips lead to the same number. The forgotten charge is the likelier one.
              q === 2
                ? { value: 2 * R, why: "The nucleus has two charges, so the field pushes it twice as hard.", mistake: "one-change", work: [`${m} × 10⁻²⁷ × ${v} × 10⁶ / (1.6 × 10⁻¹⁹ × ${B}) = ${num((2 * R) / 100)} m`] }
                : { value: 2 * R, why: "That's the width of the whole circle. The radius is half of it.", mistake: "swapped-sides", work: [`2 × ${num(R)} = ${num(2 * R)} cm`] },
              { value: R / 100, why: `That's in meters. In centimeters the number is a hundred times bigger.`, mistake: "units-slip", work: [`${num(R / 100)} m`] },
              { value: R * B * B, why: "You had the field on top. But a stronger field makes the circle smaller.", mistake: "upside-down", work: [`${m} × 10⁻²⁷ × ${v} × 10⁶ × ${B} / (${num(1.6 * q)} × 10⁻¹⁹) = ${num((R * B * B) / 100)} m`] },
            ],
            typed: { unit: "cm", hint: "R = m v/(q B). Use meters, kilograms, coulombs and tesla, and change to centimeters at the end." },
            solution: [`The speed is ${v} million m/s, far below the 300 million m/s of light. So we can use p = m v.`, `p = ${m} × 10⁻²⁷ × ${v} × 10⁶ = ${num(m * v * 1e-21)} kg·m/s.`, `q B = ${num(1.6 * q)} × 10⁻¹⁹ × ${B} = ${num(1.6e-19 * q * B)}.`, `R = ${num(m * v * 1e-21)} / (${num(1.6e-19 * q * B)}) = ${num(R / 100)} m, or ${num(R)} cm.`],
            sense: "In the lesson a proton at 5 million m/s in 1 tesla had a radius of 5.2 cm. Compare the factors and you'll see that this fits.",
            proof: () => { const w = (Q * q * B) / (m * 1e-27); return -50 * fly(w, v * 1e6, 0, (b) => b.t * w > Math.PI).y; },
          };
        }
        const E = r.pick([0.5, 1, 1.5, 2, 2.4, 2.75, 3.5, 4, 5, 6, 8, 10, 12]), B = r.pick([0.4, 0.5, 0.8, 1.2, 1.4, 1.5, 1.8]), findE = r.chance(0.35), R = (E * 10) / (3 * B), short = Number(R.toPrecision(3));
        if (findE) return {
          question: `Electrons fly in a ring whose bending magnets have ${B} tesla, and in the magnets their path has a radius of ${num(short)} m. How much energy does each electron have, in billions of electron volts?`,
          right: { value: 0.3 * B * short, why: `Energy in eV = 3 × 10⁸ × ${B} × ${num(short)} = ${num(0.3 * B * short)} × 10⁹.` },
          wrong: [
            { value: (0.3 * short) / B, why: "The field goes on top here. A stronger field can hold more energy on the same circle.", mistake: "upside-down", work: [`0.3 × ${num(short)} / ${B} = ${num((0.3 * short) / B)}`] },
            { value: 0.3 * B * short * TAU, why: "You used the distance around the circle, 2π R. The rule has the radius itself.", mistake: "swapped-sides", work: [`0.3 × ${B} × 2π × ${num(short)} = ${num(0.3 * B * short * TAU)}`] },
            { value: B * short, why: "That's the momentum divided by the charge, in tesla meters. Multiply it by 0.3 to get the energy in billions of electron volts.", mistake: "stopped-early", work: [`${B} × ${num(short)} = ${num(B * short)}`] },
          ],
          typed: { unit: "billion eV", hint: "Energy in electron volts = 3 × 10⁸ × B × R." },
          solution: ["These electrons fly at nearly the speed of light, so their energy is p c.", "With p = q B R that's q c B R in joules. In electron volts the q cancels: 3 × 10⁸ × B × R.", `3 × 10⁸ × ${B} × ${num(short)} = ${num(3e8 * B * short)} eV, which is ${num(0.3 * B * short)} billion.`],
          sense: "An electron's m c² is only 0.0005 billion eV. That's tiny here, so we could leave it out.",
          proof: () => { const p = 1.6e-19 * B * short, mc2 = 0.511e6 * 1.6e-19; return Math.sqrt((p * C) ** 2 + mc2 ** 2) / 1.6e-19 / 1e9; },
        };
        return {
          question: `A ring has to hold electrons with ${E} billion electron volts. Its bending magnets have ${B} tesla. What is the radius of the bend?`,
          right: { value: R, why: `R = energy / (3 × 10⁸ × B) = ${num(E)} × 10⁹ / (3 × 10⁸ × ${B}) = ${num(R)} m.` },
          wrong: [
            { value: R * B * B, why: "You had the field on top. But a stronger field makes the circle smaller.", mistake: "upside-down", work: [`${num(E)} × 10⁹ × ${B} / (3 × 10⁸) = ${num(R * B * B)} m`] },
            { value: R * B, why: "That's the radius at 1 tesla. You still have to put in the field.", mistake: "stopped-early", work: [`${num(E)} × 10⁹ / (3 × 10⁸) = ${num(R * B)} m`] },
            { value: (Math.sqrt(2 * 0.511e6 * E * 1e9) / (3e8 * B)), why: "You used the energy ½ m v². These electrons fly at nearly the speed of light, so their energy is p c.", mistake: "slow-formula", work: [`p c = √(2 × 0.511 × 10⁶ × ${num(E)} × 10⁹) = ${num(Math.sqrt(2 * 0.511e6 * E * 1e9))} eV`] },
          ],
          typed: { unit: "m", hint: "Energy in electron volts = 3 × 10⁸ × B × R. Solve for R." },
          solution: ["The energy is far above the 0.511 million eV of an electron at rest, so energy = p c.", "With p = q B R, energy in electron volts = 3 × 10⁸ × B × R.", `R = ${num(E)} × 10⁹ / (3 × 10⁸ × ${B}) = ${num(R)} m.`],
          sense: "The whole ring is much bigger, because there are straight sections between the magnets.",
          proof: () => { const pc = Math.sqrt((E * 1e9) ** 2 - 0.511e6 ** 2), p = (pc * Q) / C; return p / (Q * B); },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const K = r.pick([3, 5, 8, 10, 15, 20, 25, 30, 40, 50]), late = r.pick([["half a trip", 0.5], ["a quarter of a trip", 0.25]] as const), share = K / 938, N = late[1] / share;
        return {
          question: `A cyclotron keeps the rhythm of slow protons. A proton in it now has ${K} million eV of energy of motion. (Its m c² is 938 million eV.) How many trips at this energy does it take until it's ${late[0]} late?`,
          right: { value: N, why: `Its energy is ${num(share * 100)}% more than at rest, so each trip takes ${num(share * 100)}% longer. ${late[1]} / ${num(share)} = ${num(N)} trips.` },
          wrong: [
            { value: 1 / share, why: `By then it's a whole trip late. The question asks for ${late[0]}.`, mistake: "stopped-early", work: [`1 / ${num(share)} = ${num(1 / share)}`] },
            { value: late[1] * 938, why: `You haven't used the proton's energy yet. Divide by the ${K} too: the more energy it has, the sooner it falls out of step.`, mistake: "stopped-early", work: [`${late[1]} × 938 = ${num(late[1] * 938)}`] },
          ],
          typed: { unit: "trips", hint: "The time for a trip goes as p/v, and that's the total energy divided by c². By how many percent has the total energy grown?" },
          solution: ["The time for a trip is 2π R/v, and R = p/(q B). So it goes as p/v.", "And p/v is the total energy divided by c², so the time grows in proportion to the total energy.", `The energy has grown from 938 to ${938 + K}, which is a share of ${K}/938 = ${num(share)}.`, `On each trip it falls behind by ${num(share)} of a trip. To be ${late[1]} of a trip late it needs ${late[1]} / ${num(share)} = ${num(N)} trips.`],
          sense: late[1] === 0.5 ? "When it's half a trip late, the push in the gap slows it down." : "When it's a quarter of a trip late, there's no voltage as it crosses the gap. After that it starts losing energy.",
          // From the true speed and the true circle.
          proof: () => { const turn = (k: number) => { const g = 1 + k / 938, v = Math.sqrt(1 - 1 / g ** 2), radius = g * v; return (TAU * radius) / v; }; return late[1] / (turn(K) / turn(0.001) - 1); },
        };
      }
      if (kind === 1) {
        const [name, mc2, Ks] = r.pick([["A proton", 938, [200, 250, 400, 800, 1000, 2000]], ["An electron", 0.511, [0.2, 0.3, 0.5, 0.8, 1, 1.5, 2, 3]]] as const), K = r.pick(Ks), B = r.pick([0.1, 0.2, 0.5, 0.8, 1.2, 1.5, 2]), pc = Math.sqrt(K * K + 2 * K * mc2), R = pc / (300 * B), cm = name === "An electron", unit = cm ? 100 : 1;
        return {
          question: `${name} has ${num(K)} million eV of energy of motion, and its m c² is ${mc2} million eV. It flies across a field of ${B} tesla. What is the radius of its circle?`,
          right: { value: R * unit, why: `The total energy is ${num(K + mc2, 4)}, so p c = √(${num(K + mc2, 4)}² − ${mc2}²) = ${num(pc)} million eV. Then R = p c/(3 × 10⁸ × B).` },
          wrong: [
            { value: (Math.sqrt(2 * K * mc2) / (300 * B)) * unit, why: `You used ½ m v². With ${num(K)} against ${mc2} million eV that isn't good enough anymore.`, mistake: "slow-formula", work: [`p c = √(2 × ${num(K)} × ${mc2}) = ${num(Math.sqrt(2 * K * mc2))} million eV`] },
            { value: ((K + mc2) / (300 * B)) * unit, why: "You set the total energy equal to p c. That works only if the energy is many times m c².", mistake: "slow-formula", work: [`p c = ${num(K)} + ${mc2} = ${num(K + mc2, 4)} million eV`] },
            { value: (K / (300 * B)) * unit, why: "The energy of motion isn't p c. For (p c)² you need the square of the total energy minus the square of m c².", mistake: "stopped-early", work: [`${num(K)} × 10⁶ / (3 × 10⁸ × ${B}) = ${num(K / (300 * B))} m`] },
          ],
          typed: { unit: cm ? "cm" : "m", hint: "Find the momentum first: energy² = (p c)² + (m c²)². With p c in eV, R = p c/(3 × 10⁸ × B)." },
          solution: [`Compare the energy of motion with m c²: ${num(K)} against ${mc2}. It's not tiny, so p = m v won't work here.`, `The total energy is ${num(K)} + ${mc2} = ${num(K + mc2, 4)} million eV.`, `(p c)² = ${num(K + mc2, 4)}² − ${mc2}², so p c = ${num(pc)} million eV.`, `R = p/(q B) holds at any speed. With p c in eV: R = ${num(pc)} × 10⁶ / (3 × 10⁸ × ${B}) = ${num(R)} m${cm ? `, or ${num(R * 100)} cm` : ""}.`],
          sense: cm ? "Electrons like this come out of radioactive atoms, and you can sort them with magnets that fit on a table." : "Hospitals send protons of up to 250 million eV into tumors, and the magnets that steer them are taller than a person.",
          // From the speed: γ from the energy, then m γ v.
          proof: () => { const g = 1 + K / mc2, beta = Math.sqrt(1 - 1 / g ** 2), m = (mc2 * 1e6 * Q) / C ** 2; return ((m * g * beta * C) / (Q * B)) * unit; },
        };
      }
      const [a, b, c] = r.pick(TRIPLES), v = r.pick([1, 2, 3, 4, 5, 6]), B = r.pick([0.1, 0.2, 0.4, 0.5, 0.8, 1]), along = (v * b) / c, across = (v * a) / c, T = 65.6 / B, step = (along * 1e6 * T * 1e-9) * 100;
      return {
        question: `A proton flies at ${v} million m/s into a field of ${B} tesla. It comes in at a slant, with ${a}/${c} of its speed across the field and ${b}/${c} along it. How far along the field does it get in one turn of its corkscrew? In 1 tesla a turn takes 65.6 ns.`,
        right: { value: step, why: `One turn takes 65.6 / ${B} = ${num(T)} ns, and along the field it moves at ${num(along)} million m/s. That makes ${num(step)} cm.` },
        wrong: [
          { value: v * T * 0.1, why: "You used the whole speed. Only the part along the field carries it forward.", mistake: "one-change", work: [`${v} × 10⁶ × ${num(T)} × 10⁻⁹ = ${num(v * T * 0.001)} m`] },
          { value: across * T * 0.1, why: "You used the part across the field, which makes the circle. The part along the field carries the proton forward.", mistake: "swapped-sides", work: [`${num(across)} × 10⁶ × ${num(T)} × 10⁻⁹ = ${num(across * T * 0.001)} m`] },
          { value: along * 65.6 * B * 0.1, why: "The field goes on the bottom. In a weaker field a turn takes longer, not less time.", mistake: "upside-down", work: [`65.6 × ${B} = ${num(65.6 * B)} ns`] },
        ],
        typed: { unit: "cm", hint: "There are two things to find: how long does a turn take, and how fast does it move along the field?" },
        solution: ["Split the velocity. The part across gets turned in a circle, and the part along the field feels no force and stays the same.", `One turn takes 65.6 / ${B} = ${num(T)} ns, whatever the speed.`, `Along the field: ${v} × ${b}/${c} = ${num(along)} million m/s.`, `In one turn it gets ${num(along)} × 10⁶ × ${num(T)} × 10⁻⁹ = ${num(step / 100)} m forward, or ${num(step)} cm.`],
        sense: `The corkscrew is ${num((2 * 1.04375 * across) / B)} cm wide. Protons and electrons spiral along the Earth's field lines like this, and they light up the polar sky.`,
        proof: () => { const w = (Q * B) / PROTON, turn = fly(w, across * 1e6, 0, (q) => q.t * w > 4 && q.vy <= 0); return along * 1e6 * turn.t * 100; },
      };
    },
  },
  {
    id: "sorting", name: "Sorting with half a circle",
    spot: "Particles come in through a slit and go through half a circle, and you're asked where they land, how far apart two kinds are, or how sharp the spots are.",
    teach: [
      "Push an empty shopping cart and a full one, equally hard and over the same 5 meters. Both get the same energy, because that's force times distance. But the full one is slower, so you push it for a longer time, and it ends up with more momentum. With 4 times the mass it has half the speed and twice the momentum. So the momentum goes as the square root of the mass.",
      "A voltage does the same thing to atoms: they all get equal energy, and the heavy ones get more momentum. Then the magnet turns each one in a circle of radius p/(q B). After half a circle the atom hits the plate, and that's two radii from the slit. So heavier atoms land farther out, by the root of the mass.",
      "What if an atom starts at a slant, by an angle α? It lands at 2 R cos α. For 5° that's only 0.4 percent less, whichever side it started toward. So a beam that opens a little still makes a narrow spot, and that's why the plate belongs right at half a circle.",
    ],
    see: {
      demo: { plot: "halfturn" },
      guess: "Two kinds land 2 cm apart, and the beam opens by 5° to each side. How wide do you think each spot is? Now open the beam to 10°. Will the spots be twice as wide?",
      saw: "At 5° each spot is only 0.38 cm wide, and at 10° it's 1.52 cm. That's four times as wide, not twice. At 12° it's 2.19 cm, more than the 2 cm between the spots, so the two kinds overlap.",
    },
    plan: [
      "What do all the particles share, the energy (same voltage) or the momentum?",
      "With the same energy, p goes as √m, and so does R.",
      "Get the radius from R = p/(q B). The particle lands at 2 R from the slit.",
      "For two kinds, subtract the two landing distances.",
      "For a slanted start, multiply by cos α.",
    ],
    say: {
      ask: "Two kinds of atoms get exactly the same energy. Why can a magnet still tell them apart?",
      points: ["The magnet responds to momentum, not to energy", "At the same energy the heavier atom is slower but has more momentum", "The momentum goes as the square root of the mass", "More momentum means a bigger circle"],
      model: "Because the size of the circle depends on the momentum, not on the energy. After the same voltage a heavy atom is slower than a light one, but its momentum is larger, by the square root of the mass ratio. So it goes around a bigger circle and lands farther from the slit.",
    },
    step: "Weighing atoms",
    before: { lesson: "electric-energy", what: "what a voltage is: the energy each coulomb gets" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const [n, root] = r.pick([[4, 2], [9, 3], [16, 4], [2.25, 1.5], [6.25, 2.5], [1.44, 1.2], [1.21, 1.1]] as const), R = r.pick([10, 12, 15, 20, 25, 30, 40]), land = r.chance(0.5), heavyFirst = r.chance(0.3), value = (land ? 2 : 1) * (heavyFirst ? R / root : R * root), plain = (land ? 2 : 1) * (heavyFirst ? R / n : R * n);
        return {
          question: `Two kinds of atoms, each missing one electron, go through the same voltage and into the same magnetic field. ${heavyFirst ? `The heavier kind moves on a circle with a radius of ${R} cm. The lighter kind has ${n} times less mass.` : `The lighter kind moves on a circle with a radius of ${R} cm. The heavier kind has ${n} times the mass.`} ${land ? `How far from the slit does the ${heavyFirst ? "lighter" : "heavier"} kind land, after half a circle?` : `What is the radius for the ${heavyFirst ? "lighter" : "heavier"} kind?`}`,
          right: { value, why: `At the same energy R goes as the square root of the mass, and √${n} = ${root}.${land ? " They land two radii from the slit." : ""}` },
          wrong: [
            { value: plain, why: `You had the radius grow in proportion to the mass. But at the same energy the heavier atom is also slower, so only the root counts.`, mistake: "not-in-step", work: [`${land ? "2 × " : ""}${R} ${heavyFirst ? "/" : "×"} ${n} = ${num(plain)} cm`] },
            { value: land ? value / 2 : value * 2, why: land ? "That's the radius. From the slit to the landing spot it's the full width of the circle." : "That's where it lands. The question asks for the radius, which is half of that.", mistake: land ? "stopped-early" : "swapped-sides", work: [`${R} ${heavyFirst ? "/" : "×"} ${root} = ${num(heavyFirst ? R / root : R * root)} cm${land ? "" : ", times 2"}`] },
            { value: (land ? 2 : 1) * (heavyFirst ? R * root : R / root), why: "More mass means more momentum, so the circle is bigger, not smaller.", mistake: "upside-down", work: [`${land ? "2 × " : ""}${R} ${heavyFirst ? "×" : "/"} ${root} = ${num((land ? 2 : 1) * (heavyFirst ? R * root : R / root))} cm`] },
          ],
          typed: { unit: "cm", hint: `Same energy, so p = √(2 m × energy). What does ${n} times the mass do under the root?` },
          solution: ["The same voltage gives both the same energy, and p = √(2 m × energy).", `${n} times the mass means √${n} = ${root} times the momentum, so ${root} times the radius.`, `For the ${heavyFirst ? "lighter" : "heavier"} kind the radius is ${R} ${heavyFirst ? "/" : "×"} ${root} = ${num(heavyFirst ? R / root : R * root)} cm.${land ? ` It lands two radii away: ${num(value)} cm.` : ""}`],
          sense: "Real atoms of one element usually differ by only a few percent in mass, so their spots are much closer together.",
          // Really speed both up with the same push over the same length, then let them turn.
          proof: () => { const end = (m: number) => { const b = moving({}, () => [1 / m, 0], (q) => q.x >= 1, 0.0005); return m * b.vx; }; return (land ? 2 : 1) * R * (heavyFirst ? end(1) / end(n) : end(n) / end(1)); },
        };
      }
      if (level === 2) {
        const [name, m1, m2] = r.pick(TWINS);
        if (r.chance(0.6)) {
          const R = r.pick([20, 25, 30, 40, 50, 60, 80]), f = Math.sqrt(m2 / m1), value = 2 * R * (f - 1);
          return {
            question: `Two kinds of ${name} atoms have ${m1} and ${m2} units of mass. Each atom is missing one electron, and all of them go through the same voltage. In the magnet the lighter kind makes a circle of radius ${R} cm. How far apart are the two spots on the plate?`,
            right: { value, why: `The heavier kind has a radius of ${R} × √(${m2}/${m1}) = ${num(R * f, 4)} cm. That's ${num(R * (f - 1))} cm more, and the spots are two radii from the slit.` },
            wrong: [
              { value: value / 2, why: "That's the difference of the radii. The spots are at 2 R, so they're twice as far apart.", mistake: "stopped-early", work: [`${num(R * f, 5)} − ${R} = ${num(R * (f - 1))} cm`] },
              { value: 2 * R * (m2 / m1 - 1), why: "You left out the square root. At the same energy the heavier atoms are also slower.", mistake: "not-in-step", work: [`2 × ${R} × (${m2}/${m1} − 1) = ${num(2 * R * (m2 / m1 - 1))} cm`] },
              { value: 2 * R * f, why: "That's where the heavier kind lands. The question asks how far apart the two are.", mistake: "stopped-early", work: [`2 × ${num(R * f, 4)} = ${num(2 * R * f, 4)} cm`] },
            ],
            typed: { unit: "cm", hint: "The radius goes as the square root of the mass, and they land at 2 R from the slit." },
            solution: ["The same voltage means the same energy, so the radius goes as the square root of the mass.", `√(${m2}/${m1}) = ${num(f, 5)}, so the bigger circle has a radius of ${R} × ${num(f, 5)} = ${num(R * f, 5)} cm.`, `The lighter atoms land at 2 × ${R} = ${2 * R} cm, the heavier ones at 2 × ${num(R * f, 5)} = ${num(2 * R * f, 5)} cm.`, `The difference is ${num(value)} cm.`],
            sense: `The masses differ by ${num(100 * (m2 / m1 - 1), 2)}%, and the landing distances by about half of that. That's what a square root does to small changes.`,
            // With real numbers all the way: 2,000 volts, then the field that gives the lighter kind its radius.
            proof: () => { const u = 1.66e-27, p = (m: number) => { const v = solve((x) => 0.5 * m * u * x * x - Q * 2000, 0, 1e7); return m * u * v; }, B = p(m1) / (Q * (R / 100)); return 200 * (p(m2) / (Q * B) - R / 100); },
          };
        }
        const V = r.pick([500, 1000, 2000, 3000, 5000]), B = r.pick([0.05, 0.08, 0.1, 0.2, 0.25]), m = r.pick([m1, m2]), kg = m * 1.66, p = Math.sqrt(2 * kg * 1e-27 * Q * V), R = (100 * p) / (Q * B);
        if (R > 200) return null;
        return {
          question: `${capital(name)} atoms with ${m} units of mass, ${num(kg)} × 10⁻²⁷ kg, are each missing one electron. They go through ${num(V)} volts and then into a field of ${B} tesla. How far from the slit do they land, after half a circle?`,
          right: { value: 2 * R, why: `p = √(2 m q V) = ${num(p, 4)} kg·m/s, so R = p/(q B) = ${num(R, 4)} cm, and they land at twice that.` },
          wrong: [
            { value: R, why: "That's the radius. After half a circle the atom is two radii from the slit.", mistake: "stopped-early", work: [`${num(p, 4)} / (1.6 × 10⁻¹⁹ × ${B}) = ${num(R / 100, 4)} m`] },
            { value: 2 * R * Math.SQRT1_2, why: "The energy is ½ m v², so p² is 2 m × energy. You left out the 2.", mistake: "lost-factor", work: [`p = √(m q V) = ${num(p * Math.SQRT1_2)}`] },
            { value: (2 * R) / 100, why: "That's in meters. The question wants centimeters.", mistake: "units-slip", work: [`2 × ${num(R / 100, 4)} = ${num((2 * R) / 100)} m`] },
          ],
          typed: { unit: "cm", hint: "Start with the energy, charge times voltage. Then p = √(2 m × energy), then R = p/(q B), and finally 2 R." },
          solution: [`Energy = 1.6 × 10⁻¹⁹ × ${num(V)} = ${num(Q * V)} J.`, `p = √(2 × ${num(kg)} × 10⁻²⁷ × ${num(Q * V)}) = ${num(p, 4)} kg·m/s.`, `R = p/(q B) = ${num(p, 4)} / (1.6 × 10⁻¹⁹ × ${B}) = ${num(R / 100, 4)} m.`, `They land at 2 R = ${num((2 * R) / 100)} m, or ${num(2 * R)} cm.`],
          sense: `They fly at ${num(p / (kg * 1e-27) / 1000)} km/s, far below the speed of light, so ½ m v² is good enough.`,
          proof: () => { const v = solve((x) => 0.5 * kg * 1e-27 * x * x - Q * V, 0, 1e7), w = (Q * B) / (kg * 1e-27); return -100 * fly(w, v, 0, (b) => b.t * w > Math.PI).y; },
        };
      }
      const kind = r.int(0, 2), [name, m1, m2] = r.pick(TWINS);
      if (kind === 0) {
        const f = Math.sqrt(m2 / m1), open = (Math.acos(1 / f) * 180) / Math.PI, plain = (Math.acos(m1 / m2) * 180) / Math.PI, R = r.pick([20, 30, 40, 50, 60]);
        if (f > 1.09) return null;
        return {
          question: `A mass spectrometer has to separate ${name} atoms with ${m1} and ${m2} units of mass. The lighter kind has a radius of ${R} cm. The beam opens by an angle α to each side, which smears each spot out toward the slit, down to 2 R cos α. At what α do the two spots just touch?`,
          right: { value: open, why: `The heavier circle is bigger by the factor √(${m2}/${m1}) = ${num(f, 4)}. Its spot reaches down to ${num(f, 4)} × cos α, and that's exactly 1 at α = ${num(open)}°.` },
          wrong: [
            { value: ((f - 1) * 180) / Math.PI, why: "You had the spot grow in proportion to the angle. Near 0 the cosine is flat, so a small slant does very little.", mistake: "not-in-step", work: [`α = ${num(f, 5)} − 1 = ${num(f - 1)} radians`] },
            { value: plain, why: "You left out the square root, so the spots seemed farther apart than they are.", mistake: "not-in-step", work: [`cos α = ${m1}/${m2} = ${num(m1 / m2)}`] },
            { value: (open * Math.PI) / 180, why: "That's the angle in radians. The question asks for degrees.", mistake: "units-slip", work: [`α = ${num((open * Math.PI) / 180)} radians`] },
          ],
          typed: { unit: "°", hint: "Where does the lighter kind's spot end, and where does the heavier kind's spot begin?" },
          solution: [`Call 2 R of the lighter kind 1. Its spot ends there, and the rest of it is closer to the slit.`, `The heavier kind's radius is √(${m2}/${m1}) = ${num(f, 5)} times as large. Its spot begins with the most slanted atoms, at ${num(f, 5)} × cos α.`, `The spots touch when ${num(f, 5)} × cos α = 1, so cos α = ${num(1 / f, 4)}.`, `That gives α = ${num(open)}°. It doesn't matter how large R is.`],
          sense: `So the beam may open by many degrees, even though the masses differ by only ${num(100 * (m2 / m1 - 1), 2)}%. Half a circle focuses that well.`,
          // Send out slanted particles and see where their circles cut the plate.
          proof: () => solve((deg) => 2 - Math.sqrt(m2 / m1) * lands(deg), 0, 60),
        };
      }
      if (kind === 1) {
        const m = r.pick([12, 14, 16, 20, 24, 28, 32, 40, 56]), R = r.pick([20, 24, 30, 36, 40, 45, 50, 60]), z = r.pick([2, 3]), value = 2 * R * Math.sqrt(1 / z);
        return {
          question: `In a mass spectrometer, atoms with ${m} units of mass that are missing one electron move on a circle with a radius of ${R} cm. Some atoms of the same kind are missing ${z === 2 ? "two" : "three"} electrons. They go through the same voltage and the same field. How far from the slit do they land?`,
          right: { value, why: `They get ${z} times the energy, so √${z} times the momentum. But the field pushes them ${z} times as hard, so the radius is ${num(Math.sqrt(z))}/${z} = ${num(Math.sqrt(1 / z))} of ${R} cm.` },
          wrong: [
            { value: (2 * R) / z, why: `You counted the stronger push from the field. But the voltage has also given them ${z} times the energy.`, mistake: "one-change", work: [`2 × ${R} / ${z} = ${num((2 * R) / z)} cm`] },
            { value: 2 * R * Math.sqrt(z), why: "You counted the larger momentum. But the field also pushes them harder.", mistake: "one-change", work: [`2 × ${R} × √${z} = ${num(2 * R * Math.sqrt(z))} cm`] },
            { value: value / 2, why: "That's the radius. They land two radii from the slit.", mistake: "stopped-early", work: [`${R} / √${z} = ${num(value / 2)} cm`] },
            { value: 2 * R, why: "The mass is the same, but the charge matters too, and it comes in twice: in the voltage and in the field.", mistake: "one-change", work: [`Same mass, same place: ${2 * R} cm`] },
          ],
          typed: { unit: "cm", hint: "The charge q comes in at two places: in the energy, q × voltage, and in the radius, p/(q B)." },
          solution: [`The energy is q × voltage, so ${z} times the charge means ${z} times the energy.`, `p = √(2 m × energy), so the momentum is √${z} = ${num(Math.sqrt(z))} times as large.`, `R = p/(q B), and q is ${z} times as large there too. So the radius gets multiplied by √${z}/${z} = ${num(Math.sqrt(1 / z))}.`, `They land at 2 × ${R} × ${num(Math.sqrt(1 / z))} = ${num(value)} cm.`],
          sense: `So an atom missing ${z} electrons lands where one with ${num(m / z)} units of mass and one missing electron would land. People who run these machines have to watch out for that.`,
          proof: () => { const land = (q: number) => { const v = moving({}, () => [q, 0], (b) => b.x >= 1, 0.0005).vx, w = q; return -fly(w, v, 0, (b) => b.t * w > Math.PI).y; }; return (2 * R * land(z)) / land(1); },
        };
      }
      const a = r.pick([4, 5, 6, 8, 10, 12, 15]), R = r.pick([20, 25, 30, 40, 50, 60, 80]), cos = Math.cos((a * Math.PI) / 180), width = 20 * R * (1 - cos), wide = r.pick([2, 3]);
      if (a * wide > 30) return null;
      const value = 20 * R * (1 - Math.cos((a * wide * Math.PI) / 180));
      return {
        question: `All the particles in a beam have the same momentum and move on circles with a radius of ${R} cm. The beam opens by ${a}° to each side, and after half a circle the spot on the plate is ${num(width)} mm wide. Now you make the opening ${wide} times as wide, ${a * wide}° to each side. How wide is the spot now?`,
        right: { value, why: `The spot is 2 R (1 − cos α) wide: 2 × ${R * 10} mm × (1 − ${num(Math.cos((a * wide * Math.PI) / 180), 5)}) = ${num(value)} mm.` },
        wrong: [
          { value: width * wide, why: `You had the spot grow in proportion to the angle. But near 0 the cosine drops like a parabola, so ${wide} times the angle gives about ${wide * wide} times the spot.`, mistake: "not-in-step", work: [`${num(width)} × ${wide} = ${num(width * wide)} mm`] },
          { value: width, why: "Half a circle focuses a spreading beam well, but not perfectly. The bigger the slant, the more it misses.", mistake: "more-is-better", work: ["The magnet brings them all back together"] },
          { value: value / 2, why: "You used one radius. The particles land at 2 R cos α.", mistake: "stopped-early", work: [`${R * 10} × (1 − ${num(Math.cos((a * wide * Math.PI) / 180), 5)}) = ${num(value / 2)} mm`] },
        ],
        typed: { unit: "mm", hint: "A particle that starts straight ahead lands at 2 R, and the most slanted one at 2 R cos α. The spot is everything in between." },
        solution: [`A particle that starts straight ahead lands at 2 R = ${2 * R} cm. That's the far edge of the spot.`, `The most slanted one lands at ${2 * R} × cos ${a * wide}° = ${num(2 * R * Math.cos((a * wide * Math.PI) / 180), 5)} cm, whichever side it started toward.`, `The difference is ${num(value / 10)} cm, or ${num(value)} mm.`],
        sense: `Opening it ${wide} times as wide lets more particles in, but the spot gets about ${wide * wide} times as wide. So you always look for the best compromise.`,
        proof: () => 10 * R * (2 - lands(a * wide)),
      };
    },
  },
  {
    id: "round-lens", name: "Why a round lens always focuses",
    spot: "A lens made with a voltage or with a coil. You're asked whether it focuses or spreads the beam, how strong it is, or what happens to its focal length when the field, the length or the speed changes.",
    teach: [
      "A puck slides over smooth ice between two children with straws. The first one blows it to the left for one meter, and the second one blows it to the right for one meter, equally hard. If the puck speeds up on the way, it's slow going past the first child and fast going past the second, so the first has more time and wins. If it slows down, the second one wins. An electric lens works like this, and there the inward push is always the one that catches the electron while it's slow.",
      "A magnetic lens uses the same field in two steps. At the mouth of the coil the field starts the electron turning around the axis. Inside, the same field acts on that turning and pushes the electron inward. Twice the field gives twice the turning, and also pushes twice as hard on it, so the lens is four times as strong. Reverse the current and both steps reverse, so the push still points inward.",
      "In letters, 1/f = (q/(2 p))² × (sum of B² × length). A large 1/f means a strong lens and a short f. The momentum is on the bottom, squared, because a fast particle is harder to turn and also gets through sooner. Both B and p are squared, so no minus sign can ever make this lens spread the beam.",
    ],
    plan: [
      "For an electric lens, ask which push comes while the electron is slow. That one wins.",
      "For a coil, 1/f = (q/(2 p))² × (sum of B² × length).",
      "If something changes, find what happens to 1/f first, then flip it over to get f.",
      "If the field changes along the way, square each piece first and then add.",
      "Check that a stronger field makes f shorter and faster electrons make it longer.",
    ],
    say: {
      ask: "If you reverse the current in a magnetic lens, all the forces around the axis reverse. Why does it still focus the beam?",
      points: ["The lens works in two steps", "First the field starts the electron turning around the axis", "Then the field acts on this turning", "Both steps change sign, and two changes cancel"],
      model: "Because the field works twice. At the mouth of the coil it makes the electron turn around the axis, and with the current reversed the electron turns the other way. Inside, the field acts on that turning. Now both the field and the turning have reversed, and two changes cancel, so the push still points inward. You can see it in the formula too, because it contains only the square of B.",
    },
    step: "How strong it is",
    before: { lesson: "lenses", what: "what the focal length of a lens is, and why a short one means a strong lens" },
    make: (r, level): Made | null => {
      const F = (B2L: number, p: number) => 1 / ((Q / (2 * p)) ** 2 * B2L);
      if (level === 1) {
        if (r.chance(0.35)) {
          const slowFirst = r.chance(0.5), a = r.pick([2, 4, 5, 8, 10]), b = r.pick([12, 16, 20, 25, 40]), push = r.pick([20, 40, 80, 200]), length = 1, inward = push * length * (1 / a - 1 / b);
          return {
            question: `An electric lens pushes an electron inward over 1 cm of its path and outward over another 1 cm, both times with a force of ${push} units. ${slowFirst ? `The electron speeds up: it goes through the inward part at a speed of ${a} and the outward part at ${b}.` : `The electron slows down: it goes through the outward part first, at a speed of ${b}, and then the inward part at ${a}.`} How much inward momentum is left at the end? (Momentum is force times time, and time is length over speed.)`,
            right: { value: inward, why: `Inward ${push} / ${a} = ${num(push / a)}, outward ${push} / ${b} = ${num(push / b)}. The difference is ${num(inward)}, inward.` },
            wrong: [
              { value: 0, why: "The pushes are equally strong, but they don't last equally long. In the slow part there's more time.", mistake: "equal-means-cancel", work: [`${push} − ${push} = 0`] },
              { value: push / a, why: "That's only the inward part. The outward push takes some of it away again.", mistake: "one-change", work: [`${push} / ${a} = ${num(push / a)}`] },
              { value: push / a + push / b, why: "The two pushes point in opposite directions, so you have to subtract the second one.", mistake: "sign-decides", work: [`${num(push / a)} + ${num(push / b)} = ${num(push / a + push / b)}`] },
            ],
            typed: { unit: "units", hint: "Momentum is force times time. How long does each part take?" },
            solution: [`The inward part takes 1 / ${a} units of time, and the outward part 1 / ${b}.`, `The inward momentum is ${push} / ${a} = ${num(push / a, 4)}, and the outward ${push} / ${b} = ${num(push / b, 4)}.`, `What's left is ${num(push / a, 4)} − ${num(push / b, 4)} = ${num(inward)}, inward.`],
            sense: slowFirst ? "If you swap the voltages, the pushes reverse and so does their order. It still comes out inward." : "The electron is being slowed down here, and still the inward part is the slow one. So the lens focuses either way.",
            proof: () => { let p = 0; for (let i = 0; i < 1000; i++) p += (push * (1 / a)) / 1000 - (push * (1 / b)) / 1000; return p; },
          };
        }
        const k = r.pick([2, 3, 4, 5, 0.5]), f = r.pick([2, 3, 4, 5, 6, 8, 9, 10, 12, 16, 18, 20, 24, 36, 40]), thing = r.pick(["field", "momentum"] as const), value = thing === "field" ? f / (k * k) : f * k * k;
        return {
          question: `A magnetic lens has a focal length of ${f} mm. ${thing === "field" ? `Now you make its field ${TIMES[k]} as strong everywhere.` : `Now the electrons that fly through it get ${TIMES[k]} the momentum.`} What is the focal length then?`,
          right: { value, why: `1/f goes as the square of ${thing === "field" ? "the field" : "1/p"}. So f is ${thing === "field" ? `divided by ${num(k * k)}` : `multiplied by ${num(k * k)}`}.` },
          wrong: [
            { value: thing === "field" ? f / k : f * k, why: thing === "field" ? "The field works twice: it starts the electron turning, and then it pushes on that turning. So it comes in squared." : "The momentum counts twice: a fast electron is harder to bend and spends less time in the field. So it comes in squared.", mistake: "not-in-step", work: [`${f} ${thing === "field" ? "/" : "×"} ${k} = ${num(thing === "field" ? f / k : f * k)} mm`] },
            { value: thing === "field" ? f * k * k : f / (k * k), why: thing === "field" ? "A stronger field makes a stronger lens, and that means a shorter focal length." : "Electrons with more momentum are harder to bend, so they meet farther away.", mistake: "upside-down", work: [`${f} ${thing === "field" ? "×" : "/"} ${num(k * k)} = ${num(thing === "field" ? f * k * k : f / (k * k))} mm`] },
            { value: k * k, why: "That's the factor. Now use it on the old focal length.", mistake: "stopped-early", work: [`${k}² = ${num(k * k)}`] },
          ],
          typed: { unit: "mm", hint: "1/f = (q/(2 p))² × (sum of B² × length). What happens to 1/f, and then to f?" },
          solution: ["The strength is 1/f = (q/(2 p))² × (sum of B² × length).", thing === "field" ? `${capital(TIMES[k])} the field multiplies 1/f by ${k}² = ${num(k * k)}.` : `The momentum is on the bottom, squared. ${capital(TIMES[k])} the momentum divides 1/f by ${k}² = ${num(k * k)}.`, `So f is ${thing === "field" ? "divided" : "multiplied"} by ${num(k * k)}: ${f} ${thing === "field" ? "/" : "×"} ${num(k * k)} = ${num(value)} mm.`],
          sense: (thing === "field") === k > 1 ? "A shorter focal length means a stronger lens." : "A longer focal length means a weaker lens.",
          proof: () => { const meet = (B: number, p: number) => { let x = 1, lean = 0; const n = 400, dz = 1e-3 / n; for (let i = 0; i < n; i++) { lean -= (B / (2 * p)) ** 2 * x * dz; x += lean * dz; } return -1 / lean; }; return thing === "field" ? (f * meet(k, 1)) / meet(1, 1) : (f * meet(1, k)) / meet(1, 1); },
        };
      }
      const [kV, p] = r.pick([[100, 1.79], [200, 2.64], [300, 3.36]] as const), P = p * 1e-22, a = Q / (2 * P);
      if (level === 2) {
        const L = r.pick([2, 3, 4, 5, 6, 8]);
        if (r.chance(0.4)) {
          const f = r.pick([5, 8, 10, 12, 15, 20, 25, 30]), B = 1 / (a * Math.sqrt(f * L * 1e-6));
          if (B > 2 || B < 0.15 || f < 2 * L) return null;
          return {
            question: `A magnetic lens needs a focal length of ${f} mm for electrons with a momentum of ${p} × 10⁻²² kg·m/s. Its field covers ${L} mm of the axis. How strong does the field have to be?`,
            right: { value: B, why: `B² = 1/(f × length × (q/(2 p))²) = ${num(B * B)}, and the root is ${num(B)} tesla.` },
            wrong: [
              { value: B * B, why: "That's B². The field comes into the formula squared, so take the root.", mistake: "stopped-early", work: [`1 / (${f / 1000} × ${L / 1000} × ${num(a * a)}) = ${num(B * B)}`] },
              { value: B / 2, why: "You left out the 2 in q/(2 p).", mistake: "lost-factor", work: [`q/p = ${num(2 * a)}`] },
              { value: B / Math.sqrt(1000), why: "One of the two lengths went in as millimeters. Both have to be in meters.", mistake: "units-slip" },
            ],
            typed: { unit: "T", hint: "1/f = (q/(2 p))² × B² × length. Solve for B², with both lengths in meters, and then take the root." },
            solution: [`q/(2 p) = 1.6 × 10⁻¹⁹ / (2 × ${p} × 10⁻²²) = ${num(a)}, and its square is ${num(a * a)}.`, `1/f = 1 / ${f / 1000} = ${num(1000 / f)} per meter.`, `B² = ${num(1000 / f)} / (${num(a * a)} × ${L / 1000}) = ${num(B * B)}.`, `B = √${num(B * B)} = ${num(B)} tesla.`],
            sense: "Iron can handle about 2 tesla, so you could build this. For half the focal length you'd need 1.4 times the field.",
            proof: () => solve((b) => (Q * b) ** 2 * (L * 1e-3) * (f * 1e-3) - 4 * P * P, 0, 20),
          };
        }
        const B = r.pick([0.3, 0.4, 0.5, 0.6, 0.8, 1]), f = F(B * B * L * 1e-3, P) * 1000;
        if (f < 4 * L * 0.5 || f > 60) return null;
        return {
          question: `In a microscope, electrons from ${num(kV * 1000)} volts have a momentum of ${p} × 10⁻²² kg·m/s. A magnetic lens has a field of ${B} tesla over ${L} mm of the axis. What is its focal length, in mm?`,
          right: { value: f, why: `1/f = (q/(2 p))² × B² × length = ${num(a)}² × ${num(B * B)} × ${L / 1000} = ${num(1000 / f)} per meter.` },
          wrong: [
            { value: f * B, why: "The field has to be squared. It starts the electron turning, and then it pushes on that turning.", mistake: "not-in-step", work: [`1/f = ${num(a)}² × ${B} × ${L / 1000} = ${num(1000 / (f * B))}`] },
            { value: f / 4, why: "You left out the 2 in q/(2 p). Half of the inward push is used up keeping the electron going around the axis.", mistake: "lost-factor", work: [`1/f = (q/p)² × ${num(B * B)} × ${L / 1000} = ${num(4000 / f)}`] },
            { value: 1000 / f, why: "That's 1/f, the strength, in “per meter”. Flip it over to get the focal length.", mistake: "stopped-early", work: [`1/f = ${num(1000 / f)}`] },
          ],
          typed: { unit: "mm", hint: "First find q/(2 p) and square it. Multiply by B² × length, with the length in meters, and flip the result over." },
          solution: [`q/(2 p) = 1.6 × 10⁻¹⁹ / (2 × ${p} × 10⁻²²) = ${num(a)}.`, `Its square is ${num(a * a)}.`, `B² × length = ${B}² × ${L / 1000} = ${num((B * B * L) / 1000)}.`, `1/f = ${num(a * a)} × ${num((B * B * L) / 1000)} = ${num(1000 / f)} per meter.`, `f = 1 / ${num(1000 / f)} = ${num(f / 1000)} m, or ${num(f)} mm.`],
          sense: "The electrons fly at more than half the speed of light, and a few millimeters of field are still enough to bring them together.",
          // Follow a ray through the lens in thin slices and see where its lean brings it to the axis.
          proof: () => { let lean = 0; const n = 2000; for (let i = 0; i < n; i++) { const u = (Q * B) / 2, inward = u * B * Q - u * u; lean -= (inward / (P * P)) * ((L * 1e-3) / n); } return -1000 / lean; },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const B1 = r.pick([0.2, 0.3, 0.4]), B2 = r.pick([0.6, 0.8, 1]), l1 = r.pick([1, 2, 3]), l2 = r.pick([1, 2, 3, 4]), sum = 2 * B1 * B1 * l1 + B2 * B2 * l2, whole = 2 * l1 + l2, mean = (2 * B1 * l1 + B2 * l2) / whole, f = F(sum * 1e-3, P) * 1000;
        if (f < 3) return null;
        return {
          question: `The field of a magnetic lens rises and falls along the axis: ${B1} tesla over the first ${l1} mm, ${B2} tesla over the next ${l2} mm, and ${B1} tesla over the last ${l1} mm. The electrons have a momentum of ${p} × 10⁻²² kg·m/s. What is the focal length, in mm?`,
          right: { value: f, why: `Square each piece and add: 2 × ${B1}² × ${l1} + ${B2}² × ${l2} = ${num(sum)} T² mm. Multiply by (q/(2 p))² and you get 1/f = ${num(1000 / f)} per meter.` },
          wrong: [
            { value: F(mean * mean * whole * 1e-3, P) * 1000, why: "You averaged the field first and then squared. But the strong piece counts for more than its share, so you have to square first.", mistake: "not-in-step", work: [`average field ${num(mean)} T over ${whole} mm`, `1/f = ${num(a)}² × ${num(mean * mean)} × ${whole / 1000}`] },
            { value: F(B2 * B2 * l2 * 1e-3, P) * 1000, why: "You used only the strongest piece. The other two bend the path too.", mistake: "one-change", work: [`${B2}² × ${l2} = ${num(B2 * B2 * l2)} T² mm`] },
            { value: F(B2 * B2 * whole * 1e-3, P) * 1000, why: `The ${B2} tesla act over only ${l2} mm. The field is weaker over the rest.`, mistake: "one-change", work: [`${B2}² × ${whole} = ${num(B2 * B2 * whole)} T² mm`] },
          ],
          typed: { unit: "mm", hint: "The formula needs the sum of B² × length. Work out each piece separately." },
          solution: [`The pieces are ${B1}² × ${l1} = ${num(B1 * B1 * l1)}, ${B2}² × ${l2} = ${num(B2 * B2 * l2)}, and ${num(B1 * B1 * l1)} once more. Together that's ${num(sum)} T² mm, or ${num(sum / 1000)} T² m.`, `q/(2 p) = 1.6 × 10⁻¹⁹ / (2 × ${p} × 10⁻²²) = ${num(a)}, and its square is ${num(a * a)}.`, `1/f = ${num(a * a)} × ${num(sum / 1000)} = ${num(1000 / f)} per meter.`, `f = ${num(f)} mm.`],
          sense: `The middle piece alone gives ${num((100 * B2 * B2 * l2) / sum)}% of the strength. That's why the iron of a lens squeezes the field into a narrow gap.`,
          proof: () => { let lean = 0; const n = 6000, step = whole / n; for (let i = 0; i < n; i++) { const z = (i + 0.5) * step, B = z > l1 && z < l1 + l2 ? B2 : B1; lean += ((Q * B) / (2 * P)) ** 2 * step * 1e-3; } return 1000 / lean; },
        };
      }
      if (kind === 1) {
        const B = r.pick([0.3, 0.4, 0.5, 0.6, 0.8]), L = r.pick([3, 4, 5, 6, 8]), turn = a * B * L * 1e-3, deg = (turn * 180) / Math.PI;
        if (deg > 80) return null;
        return {
          question: `A magnetic lens also rotates the picture. Inside, an electron at a distance r from the axis goes around it at the speed u = q B r/(2 m). The field is ${B} tesla over ${L} mm, and the electrons have the momentum p = m v = ${p} × 10⁻²² kg·m/s. By how many degrees does the picture rotate?`,
          right: { value: deg, why: `The angle is u/r times the time length/v. That gives q B × length/(2 p) = ${num(turn)} radians, or ${num(deg)}°.` },
          wrong: [
            { value: 2 * deg, why: "You left out the 2 on the bottom. The mouth of the coil gives the electron only half the turning rate of a full circle in this field.", mistake: "lost-factor", work: [`q B × length/p = ${num(2 * turn)} radians`] },
            { value: turn, why: "That's the angle in radians. The question asks for degrees.", mistake: "units-slip", work: [`${num(a)} × ${B} × ${L / 1000} = ${num(turn)}`] },
            { value: turn * 360, why: "One full turn is 2π radians, not 1. So divide by 2π before you multiply by 360°.", mistake: "units-slip", work: [`${num(turn)} × 360 = ${num(turn * 360)}`] },
          ],
          typed: { unit: "°", hint: "Angle = (speed around the axis)/r × time in the lens, and the time is length/v. Which letters cancel?" },
          solution: ["The electron goes around the axis at u/r = q B/(2 m) radians per second. The r cancels, so all the electrons turn at the same rate.", "It's in the field for the time length/v. So the angle is q B × length/(2 m v) = q B × length/(2 p).", `q/(2 p) = ${num(a)}, so the angle is ${num(a)} × ${B} × ${L / 1000} = ${num(turn)} radians.`, `Multiply by 180/π and that's ${num(deg)}°.`],
          sense: "All the electrons turn by the same angle, so the picture is only rotated and stays sharp. But if you reverse the current, it rotates the other way.",
          proof: () => { const m = 1e-30, v = P / m, u = (Q * B) / (2 * m); let angle = 0; for (let i = 0; i < 1000; i++) angle += (u * (L * 1e-3)) / v / 1000; return (angle * 360) / TAU; },
        };
      }
      const n = r.pick([2, 3, 4, 5, 8, 10]), f = r.pick([10, 12, 15, 20, 24, 30, 40, 60]), who = r.pick(PEOPLE);
      return {
        question: `A coil makes a long, weak lens with a focal length of ${f} mm. ${who} puts an iron shell with a narrow slot around it. Now the field covers only 1/${n} of the length, but there it's ${n} times as strong. What is the focal length now?`,
        right: { value: f / n, why: `B² is ${n * n} times as large, over 1/${n} of the length. So 1/f is ${n} times as large, and f is ${n} times shorter.` },
        wrong: [
          { value: f, why: "You found that B × length hasn't changed, and that's true. But in a lens the field works twice, so what counts is B² × length.", mistake: "not-in-step", work: [`${n} × 1/${n} = 1`] },
          { value: f / (n * n), why: `You counted the stronger field. But it also acts over a shorter distance now.`, mistake: "one-change", work: [`${f} / ${n}² = ${num(f / (n * n))} mm`] },
          { value: f * n, why: "You counted the shorter distance, which does make the lens weaker. But the square of the field outweighs it.", mistake: "one-change", work: [`${f} × ${n} = ${f * n} mm`] },
        ],
        typed: { unit: "mm", hint: "What happens to B², to the length, and to the two multiplied together?" },
        solution: ["The strength 1/f goes as B² × length.", `The field is ${n} times as strong, so B² is ${n * n} times as large.`, `The length is ${n} times shorter. Together: ${n * n} / ${n} = ${n} times the strength.`, `So the focal length is ${f} / ${n} = ${num(f / n)} mm.`],
        sense: "The iron doesn't use any current at all. It just squeezes the same field lines into a narrow space.",
        proof: () => { const strength = (B: number, length: number) => area(() => B * B, 0, length); return (f * strength(1, 1)) / strength(n, 1 / n); },
      };
    },
  },
  {
    id: "two-blurs", name: "Two blurs that pull apart",
    spot: "You're asked how sharp an electron microscope can be, what limits it, or how the opening, the wavelength and the error of the lens work together.",
    teach: [
      "Make a tiny hole in a piece of cardboard and look through it at small print from close up. Through a 1 mm hole the print gets sharper. Through a hole a tenth as wide it gets dim and blurry again. A wide hole lets in rays that don't meet at one place, and a very narrow one makes the light fan out. The best hole is somewhere in between.",
      "An electron microscope has the same problem. Call the opening α, the angle in radians from the axis to the edge of the beam. The blur from the waves is 0.61 λ/α, so it gets worse as you close the lens. The blur from the lens, which bends the outer rays too much, is ¼ × error × α³. That one gets worse as you open it, and much faster. Doubling the opening halves the first and makes the second 8 times as large.",
      "At 200,000 volts λ is 0.0025 nm. An atom is a hundred times bigger, so the waves alone would be no problem. But a round lens always has this error, and it forces you to keep the opening below a hundredth of a radian. Then the best you can do with both blurs is about 0.23 nm, the size of an atom.",
    ],
    see: {
      demo: { plot: "lensblur" },
      guess: "At 200,000 volts and an error of 1 mm the best opening is 7.7 thousandths of a radian, and the blur is 0.23 nm. Now you're going to make the error a hundred times smaller. Will the blur get a hundred times smaller too?",
      saw: "It only drops to 0.07 nm, about 3 times smaller. You can now open the lens 3 times wider, to 24.4 thousandths, but no more, because the lens blur comes back as the cube of the opening. In the graph each blur is a radius, and the two add as squares.",
    },
    plan: [
      "Which blur do they want, the one from the waves, the one from the lens, or both?",
      "The waves give 0.61 λ/α and the lens gives ¼ × error × α³. Put all lengths in the same unit and α in radians.",
      "If the opening changes, the wave blur goes as 1/α and the lens blur as the cube of α.",
      "At the best opening you can't shrink one blur without making the other grow more.",
    ],
    say: {
      ask: "The waves of these electrons are a hundred times smaller than an atom. So why is it hard to take a picture of atoms?",
      points: ["A short wave shows small things only through a wide opening", "A round magnetic lens bends the outer rays too much", "So the opening has to stay narrow", "Through a narrow opening even short waves fan out"],
      model: "Short waves aren't enough. I'd also need a wide opening, because through a narrow one every wave fans out. But a round magnetic lens bends the outer rays too much, and no other round lens can make up for it. So the opening has to stay very narrow, and then the waves fan out until the blur is as large as an atom. People only got around this with lenses that aren't round.",
    },
    step: "Two blurs that pull apart",
    before: { lesson: "diffraction", what: "why a wave fans out behind a narrow opening, and fans out more if the opening is narrower" },
    make: (r, level): Made | null => {
      const [kV, lam] = r.pick([[60, 4.87], [80, 4.18], [100, 3.7], [200, 2.51], [300, 1.97]] as const);
      const waves = (mrad: number, l: number = lam) => (0.61 * l) / mrad, lens = (mrad: number, c: number) => 0.25 * c * mrad ** 3 * 1e-3;
      if (level === 1) {
        const k = r.pick([2, 3, 4, 0.5]), which = r.chance(0.5), old = which ? r.pick([0.1, 0.12, 0.15, 0.2, 0.24, 0.3, 0.36]) : r.pick([0.02, 0.03, 0.04, 0.05, 0.08, 0.1, 0.16]), value = which ? old / k : old * k ** 3;
        return {
          question: `In an electron microscope ${which ? "the spreading of the waves" : "the error of the lens"} gives a blur of ${old} nm. Now you make the opening of the lens ${TIMES[k]} as wide. How large is this blur then?`,
          right: { value, why: which ? `The blur from the waves goes as 1 over the opening: ${old} / ${k} = ${num(value)} nm.` : `The blur from the lens goes as the cube of the opening, and ${k}³ = ${num(k ** 3)}.` },
          wrong: [
            { value: which ? old * k ** 3 : old / k, why: which ? "That's the rule for the lens. The waves fan out less behind a wider opening." : "That's the rule for the waves. The blur from the lens gets worse with a wider opening.", mistake: "swapped-sides", work: [which ? `${old} × ${k}³ = ${num(old * k ** 3)} nm` : `${old} / ${k} = ${num(old / k)} nm`] },
            { value: old * k, why: which ? "A wider opening makes waves fan out less, not more." : "The blur isn't proportional to the opening, it goes as the cube. The outer rays are bent too much, and they also come in from farther out.", mistake: which ? "upside-down" : "not-in-step", work: [`${old} × ${k} = ${num(old * k)} nm`] },
            { value: which ? old / (k * k) : old * k * k, why: which ? "Here the opening comes in just once, not squared." : "The rule has the cube of the opening, not the square.", mistake: "not-in-step", work: [`${k}² = ${num(k * k)}`] },
          ],
          typed: { unit: "nm", hint: which ? "The blur from the waves is 0.61 λ divided by the opening." : "The blur from the lens is a quarter of its error, times the cube of the opening." },
          solution: which ? ["The waves give a blur of 0.61 λ/α, with the opening α on the bottom.", `${capital(TIMES[k])} the opening: ${old} / ${k} = ${num(value)} nm.`] : ["The lens gives a blur of ¼ × error × α³.", `${capital(TIMES[k])} the opening makes ${k}³ = ${num(k ** 3)} times the blur: ${old} × ${num(k ** 3)} = ${num(value)} nm.`],
          sense: which ? `At the same time the blur from the lens becomes ${k > 1 ? `${num(k ** 3)} times as large` : `${num(1 / k ** 3)} times smaller`}.` : `At the same time the blur from the waves is ${k > 1 ? "divided" : "multiplied"} by ${k > 1 ? k : num(1 / k)}. What you gain on one you lose on the other.`,
          proof: () => (which ? (old * waves(6 * k)) / waves(6) : (old * lens(6 * k, 1)) / lens(6, 1)),
        };
      }
      if (level === 2) {
        const mrad = r.pick([3, 4, 5, 6, 7, 8, 9, 10, 12, 15]), c = r.pick([0.5, 0.8, 1, 1.2, 1.5, 2]), kind = r.int(0, 2), w = waves(mrad), l = lens(mrad, c), both = Math.hypot(w, l), value = [w, l, both][kind];
        if (kind === 2 && (w / l > 4 || l / w > 4)) return null;
        return {
          question: `Electrons from ${num(kV * 1000)} volts have a wavelength of ${num(lam / 1000)} nm. ${kind === 0 ? "" : `The lens has an error of ${c} mm, and `}${kind === 0 ? "The" : "the"} beam opens ${mrad} thousandths of a radian to each side of the axis. How large is ${["the blur from the waves, 0.61 λ divided by the opening", "the blur from the lens, a quarter of its error times the cube of the opening", "the blur from both together? The waves give 0.61 λ/α, the lens gives ¼ × error × α³, and the two add as squares"][kind]}${kind === 2 ? "." : "?"}`,
          right: { value, why: [`0.61 × ${num(lam / 1000)} / ${mrad / 1000} = ${num(w)} nm.`, `¼ × ${c} mm × ${mrad / 1000}³ = ${num(l * 1e-6)} mm, which is ${num(l)} nm.`, `Waves ${num(w, 4)} nm, lens ${num(l, 4)} nm, and √(${num(w, 4)}² + ${num(l, 4)}²) = ${num(both)} nm.`][kind] },
          wrong: [
            ...(kind === 0 ? [
              { value: w / 0.61, why: "You left out the factor 0.61, which comes from the opening being round.", mistake: "lost-factor", work: [`${num(lam / 1000)} / ${mrad / 1000} = ${num(w / 0.61)} nm`] },
              { value: w / 1000, why: "You put in the opening as a whole number, but it's given in thousandths of a radian.", mistake: "units-slip", work: [`0.61 × ${num(lam / 1000)} / ${mrad} = ${num(w / 1000)}`] },
              { value: (0.61 * lam * mrad) / 1e6, why: "You multiplied by the opening. But a narrow opening makes the waves fan out more.", mistake: "upside-down", work: [`0.61 × ${num(lam / 1000)} × ${mrad / 1000}`] },
            ] : kind === 1 ? [
              { value: 4 * l, why: "You left out the quarter. It's there because the spot is smallest a little in front of the focus.", mistake: "lost-factor", work: [`${c} × ${mrad / 1000}³ mm = ${num(4 * l)} nm`] },
              { value: l / (mrad / 1000), why: "You used the square of the opening. The blur goes as its cube.", mistake: "not-in-step", work: [`¼ × ${c} × ${mrad / 1000}² mm = ${num(l / (mrad / 1000))} nm`] },
              { value: w, why: "That's the blur from the waves. The question asks for the one from the lens.", mistake: "swapped-sides", work: [`0.61 × ${num(lam / 1000)} / ${mrad / 1000} = ${num(w)} nm`] },
            ] : [
              { value: w + l, why: "You just added them. But two blurs that don't depend on each other add as squares, like the short sides of a right triangle.", mistake: "adds-plainly", work: [`${num(w, 4)} + ${num(l, 4)} = ${num(w + l)} nm`] },
              { value: w, why: "That's only the part from the waves.", mistake: "one-change", work: [`0.61 × ${num(lam / 1000)} / ${mrad / 1000} = ${num(w)} nm`] },
              { value: l, why: "That's only the part from the lens.", mistake: "one-change", work: [`¼ × ${c} mm × ${mrad / 1000}³ = ${num(l)} nm`] },
            ]),
          ],
          typed: { unit: "nm", hint: `Write the opening as ${mrad / 1000} radians.${kind === 0 ? "" : " A millimeter is a million nanometers."}` },
          solution: [
            ...(kind !== 1 ? [`Waves: 0.61 × ${num(lam / 1000)} = ${num(0.61 * lam / 1000)}. Divide by ${mrad / 1000} and you get ${num(w, 4)} nm.`] : []),
            ...(kind !== 0 ? [`Lens: ${mrad / 1000}³ = ${num((mrad / 1000) ** 3)}. Multiply by ¼ × ${c} mm and you get ${num(l * 1e-6, 4)} mm.`, `A millimeter is a million nanometers, so that's ${num(l, 4)} nm.`] : []),
            ...(kind === 2 ? [`Add them as squares: ${num(w, 4)}² + ${num(l, 4)}² = ${num(both * both, 4)}, and the root is ${num(both)} nm.`] : kind === 0 ? ["The opening is on the bottom, so a wider one would help here.", "But then the blur from the lens would grow, as the cube of the opening."] : ["Half the opening would make it 8 times smaller, but then the waves would fan out twice as much."]),
          ],
          sense: `An atom is about 0.25 nm wide. ${value < 0.15 ? "With only this blur you could still see it." : value < 0.33 ? "This blur is about as large as the atom itself." : "With this much blur you can't see single atoms."}`,
          // Waves: where the light from all parts of a round opening first cancels. Lens: the narrowest place of a bundle whose outer rays are bent too much.
          proof: () => { const wave = (firstDark() * lam) / (TAU * mrad), error = Math.min(...Array.from({ length: 401 }, (_, i) => { const back = (i / 400) * c * (mrad / 1000) ** 2; let most = 0; for (let j = 0; j <= 100; j++) { const t = (j / 100) * (mrad / 1000); most = Math.max(most, Math.abs(c * t ** 3 - back * t)); } return most; })) * 1e6; return kind === 0 ? wave : kind === 1 ? error : Math.sqrt(wave ** 2 + error ** 2); },
        };
      }
      const c = r.pick([0.5, 0.8, 1, 1.2, 1.5, 2, 2.5, 3]), best = (l: number, e: number) => { let at = 1, least = Infinity; for (let i = 0; i < 6000; i++) { const x = 1 * 1.001 ** i, b = Math.hypot(waves(x, l), lens(x, e)); if (b < least) { least = b; at = x; } } return [at, least] as const; };
      if (r.chance(0.5)) {
        const k = r.pick([16, 81, 256, 625]), root = Math.round(k ** 0.25), a0 = r.pick([6, 7, 7.5, 8, 9]), b0 = r.pick([0.18, 0.2, 0.21, 0.22, 0.24, 0.25, 0.28, 0.3, 0.32]), blur = r.chance(0.5), value = blur ? b0 / root : a0 * root;
        // Best opening and least blur belong together: they tell the wavelength, in thousandths of a nm, and the error, in mm.
        const wavelength = (a0 * b0) / 0.61 / Math.sqrt(4 / 3), error = (0.61 * wavelength) / (Math.sqrt(3) * 0.25e-3 * a0 ** 4);
        if (wavelength < 1.9 || wavelength > 4.9 || error < 0.4 || error > 3.5) return null;
        return {
          question: `A microscope is set to its best opening of ${a0} thousandths of a radian, where the blur is ${b0} nm. A new corrector makes the error of the lens ${k} times smaller. ${blur ? "How small can you make the blur now?" : "What is the best opening now, in thousandths of a radian?"} (At the best opening the blur from the lens is always the same fraction of the blur from the waves.)`,
          right: { value, why: `With ${root} times the opening the waves blur ${root} times less, and the lens blurs ${root}³/${k} = 1/${root} as much. So both drop by the same factor of ${root}, and the balance is kept.` },
          wrong: [
            { value: blur ? b0 / k : a0 * k, why: `You had it change in proportion to the error. But when you open the lens, its blur comes back as the cube.`, mistake: "not-in-step", work: [blur ? `${b0} / ${k} = ${num(b0 / k)} nm` : `${a0} × ${k} = ${num(a0 * k)}`] },
            { value: blur ? b0 / Math.sqrt(k) : a0 * Math.sqrt(k), why: `At this opening the lens would blur ${num(Math.sqrt(k))}³/${k} = ${num(Math.sqrt(k))} times as much as before, which is far past the balance.`, mistake: "more-is-better", work: [`√${k} = ${num(Math.sqrt(k))}`] },
            { value: blur ? b0 : a0, why: blur ? "With a smaller error you can open the lens wider, and then the waves fan out less too." : "At the old opening nearly all the blur now comes from the waves. So it helps to open the lens wider.", mistake: "one-change" },
          ],
          typed: { unit: blur ? "nm" : "thousandths", hint: "Say you open the lens s times as wide. The waves blur s times less. The lens blurs s³ times more, but its error is smaller. When is the balance the same as before?" },
          solution: [`Open the lens s times as wide, and the blur from the waves gets s times smaller.`, `The blur from the lens gets multiplied by s³ because of the opening, and divided by ${k} because the error is smaller.`, `The balance is the same when s³/${k} = 1/s, so s⁴ = ${k} and s = ${root}.`, blur ? `Both blurs are ${root} times smaller: ${b0} / ${root} = ${num(value)} nm.` : `The best opening is ${a0} × ${root} = ${num(value)} thousandths.`],
          sense: `The error is ${k} times smaller, but the blur only ${root} times. That's why it took such good correctors to see single atoms sharply.`,
          proof: () => { const [a1, b1] = best(lam, 1), [a2, b2] = best(lam, 1 / k); return blur ? (b0 * b2) / b1 : (a0 * a2) / a1; },
        };
      }
      const equal = (2.44 * lam * 1000 / c) ** 0.25;
      return {
        question: `Electrons from ${num(kV * 1000)} volts have a wavelength of ${num(lam / 1000)} nm, and the lens has an error of ${c} mm. At what opening are the two blurs equal, 0.61 λ/α from the waves and ¼ × error × α³ from the lens? Answer in thousandths of a radian.`,
        right: { value: equal, why: `Setting 0.61 λ/α = ¼ × error × α³ gives α⁴ = 2.44 λ/error = ${num((2.44 * lam) / c * 1e-9)}, and α is ${num(equal / 1000)}.` },
        wrong: [
          { value: Math.cbrt((2.44 * lam * 1000) / c) , why: "You took the cube root. But the waves have an α on the bottom, and when you multiply both sides by it there are four of them.", mistake: "not-in-step", work: ["α³ = 2.44 λ/error"] },
          { value: ((0.61 * lam * 1000) / c) ** 0.25, why: "You left out the quarter. On the other side it becomes a 4.", mistake: "lost-factor", work: ["α⁴ = 0.61 λ/error"] },
          { value: equal * 1000 ** 0.25, why: "You used 1,000 nm for a millimeter. It's 1,000,000 nm, a thousand times a thousand.", mistake: "units-slip", work: [`α⁴ = 2.44 × ${num(lam / 1000)} / (${c} × 10³) = ${num((2.44 * lam) / c * 1e-6)}`] },
        ],
        typed: { unit: "thousandths", hint: "Set the two equal and bring every α to one side. Then you need the square root twice." },
        solution: ["Set them equal: 0.61 λ/α = ¼ × error × α³.", "Multiply by 4 α and divide by the error: α⁴ = 2.44 λ/error.", `In nanometers: 2.44 × ${num(lam / 1000)} / (${c} × 10⁶) = ${num((2.44 * lam) / c * 1e-9)}.`, `Take the square root twice: α = ${num(equal / 1000)}, or ${num(equal)} thousandths.`],
        sense: `At this opening each blur is ${num(waves(equal))} nm. The very best opening is a little narrower, because the lens blur grows faster than the wave blur shrinks.`,
        proof: () => solve((x) => lens(x, c) - waves(x), 0.5, 100),
      };
    },
  },
  {
    id: "ring-holds", name: "What a ring needs and what it gets",
    spot: "The field of a ring gets weaker or stronger toward the outside, and n tells you how fast. You're asked whether strays come back, how often they swing, or in which direction they get lost.",
    teach: [
      "Imagine you move to the country, where life is 1 percent cheaper, but your pay goes down too, by n percent. If n is less than 1, you have something left at the end of the month. If it's more than 1, you run out. A particle that strays outward by 1 percent is in the same situation. The bigger circle needs 1 percent less force, and the field out there gives n percent less. What's left over, 1 − n, pulls it back.",
      "Up and down it's a different story. No current flows between the poles, so if the field gets weaker toward the outside, its lines have to lean, at the same rate n. The force is at right angles to them, so above the middle it points a little down, and below the middle a little up. That brings strays back with a strength of n.",
      "So you have 1 − n sideways and n up and down, and both have to be above zero. They always add up to 1, so neither can be large. On each trip around the ring a stray swings √(1 − n) or √n times, which is always less than once.",
    ],
    see: {
      demo: { plot: "guidefield" },
      guess: "At n = 0.6 a particle swings 0.63 times in and out on each trip, and 0.77 times up and down. For what n are the two equal? And what will the readout say at n = 1.2 and at n = −0.2?",
      saw: "At n = 0.5 both are 0.71. At n = 1.2 the beam is lost sideways, even though it's held more tightly than ever up and down. At n = −0.2 it's the other way around.",
    },
    plan: [
      "Find n: by how many percent does the field drop when you go out by 1 percent?",
      "In and out, the particle needs 1 less and gets n less, so 1 − n is left over.",
      "Up and down, the lines lean at the rate n, so the push back is n.",
      "Swings per trip are the square roots, √(1 − n) and √n.",
      "A negative number under a root means the beam is lost in that direction.",
    ],
    say: {
      ask: "A field that changes a lot across the tube holds the beam well up and down. So why not make it change ten times as much?",
      points: ["Up and down the push back is n, so more change does help there", "In and out the push back is 1 − n", "With n above 1 a stray gets less force than it needs, and drifts away", "What one direction gains, the other loses"],
      model: "Up and down it really would be held better. But look sideways. A particle that's 1 percent too far out needs 1 percent less force. If the field drops by 10 percent there, it gets far too little and drifts out more and more. The two pushes always add up to the same number, so whatever I give one direction I take from the other. To hold both tightly you need another trick, magnets that squeeze and spread in turn.",
    },
    step: "Two wishes at once",
    before: { lesson: "magnetostatics", what: "why going around a small loop adds up to nothing where no current flows" },
    make: (r, level): Made | null => {
      /** Turns the ring by angles until a stray, sent out slightly slanted, is back on the circle: the angle in degrees. */
      const back = (n: number) => { let x = 0, lean = 1e-3, t = 0; const d = 0.002, pull = (u: number) => (1 + u) - (1 + u) ** (2 - n); do { const m = lean + (pull(x) * d) / 2; x += m * d; lean = m + (pull(x) * d) / 2; t += d; } while (x > 0 && t < 40); return (t * 360) / TAU; };
      if (level === 1) {
        const n = r.pick([-0.5, 0.2, 0.3, 0.4, 0.6, 0.7, 0.8, 1.5, 2]), out = r.pick([0.5, 1, 1.5, 2, 3]), ask = r.chance(0.55);
        if (ask) {
          if (n < 0) return null;
          const value = out * (1 - n);
          return {
            question: `In a ring the field drops by ${n}% when you go out by 1% of the radius. A particle is ${out}% too far out. How strongly is it pulled back in, as a percentage of the whole force? (A minus means it's driven out.)`,
            right: { value, why: `It needs ${out}% less force and gets ${num(n * out)}% less, so ${out} − ${num(n * out)} = ${num(value)}% is left over.` },
            wrong: [
              { value: n * out, why: "That's how much weaker the field is out there. But the particle also needs less force on the bigger circle.", mistake: "one-change", work: [`${n} × ${out} = ${num(n * out)}%`] },
              { value: out * (1 + n), why: "You added the two. But needing less and getting less work against each other.", mistake: "sign-decides", work: [`${out} + ${num(n * out)} = ${num(out * (1 + n))}%`] },
              { value: -value, why: n < 1 ? "It gets more force than it needs. The force points inward, so the extra pulls it back in." : "It gets less than it needs, so it can't stay on its circle and drifts out. That's a minus.", mistake: "sign-decides", work: [`${num(n * out)} − ${out} = ${num(-value)}%`] },
            ],
            typed: { unit: "%", hint: "How much less force does the bigger circle need, and how much less does the field give?" },
            solution: [`Staying on a circle takes m v²/R. With R ${out}% bigger the particle needs ${out}% less force.`, `The field out there is weaker by ${n} × ${out} = ${num(n * out)}%, so the particle gets that much less.`, `The difference is ${out} − ${num(n * out)} = ${num(value)}%${value > 0 ? ", pointing inward" : ", so it gets too little and drifts out"}.`],
            sense: value > 0 ? "The farther out it is, the more is left over, just like with a spring." : "Farther out the field is even weaker, so it keeps getting worse.",
            // The real force on the wider circle, with the powers written out.
            proof: () => { const e = (out / 100) * 1e-3; return ((1 + e) ** -n - 1 / (1 + e)) * 100 * 1e3; },
          };
        }
        const drop = r.pick([1, 2, 5]), change = n * drop, good = n > 0 && n < 1, text = { both: "Strays come back in both directions", side: "It's held up and down, but strays are lost sideways", up: "It's held sideways, but strays are lost up and down", none: "Strays are lost in both directions" }, key = good ? "both" : n > 1 ? "side" : "up";
        return {
          question: `The magnets of a ring are shaped so that the field ${change > 0 ? `drops by ${num(change)}%` : `rises by ${num(-change)}%`} when you go out by ${drop}% of the radius. What happens to the beam?`,
          right: { text: text[key], value: key, why: `Here n is ${num(n)}. In and out the push back goes as 1 − n = ${num(1 - n)}, and up and down it goes as n = ${num(n)}.` },
          wrong: [
            ...(good ? [
              { text: text.side, value: "side", why: "For that the field would have to drop faster than the radius grows. Here a stray needs less force and gets only a little less.", mistake: "one-change" },
              { text: text.up, value: "up", why: "For that the field would have to get stronger toward the outside. Here the lines lean the right way.", mistake: "swapped-sides" },
              { text: text.none, value: "none", why: "The two pushes always add up to 1, so at least one of them is above zero.", mistake: "swapped-sides" },
            ] : [
              { text: text[key === "side" ? "up" : "side"], value: "swap", why: "You have the right n, but the two directions are swapped. Up and down goes with n, and sideways with 1 − n.", mistake: "swapped-sides" },
              { text: text.both, value: "both", why: key === "side" ? "Up and down it's held well. But sideways it gets less force than it needs." : "Sideways it's held well. But the lines lean the wrong way and push strays into the poles.", mistake: "more-is-better" },
              { text: text.none, value: "none", why: "The two pushes always add up to 1, so at least one of them is above zero.", mistake: "one-change" },
            ]),
          ],
          solution: [`n = ${num(change)} / ${drop} = ${num(n)}${change < 0 ? ", with a minus because the field gets stronger outward" : ""}.`, `Sideways, a stray needs 1 less and gets ${n > 0 ? `${num(n)} less` : `${num(-n)} more`}, so 1 − n = ${num(1 - n)}. ${1 - n > 0 ? "That brings it back." : "That drives it out."}`, `Up and down, the push goes as n = ${num(n)}. ${n > 0 ? "That brings it back." : "The lines lean the other way and drive it into a pole."}`],
          sense: "Both are above zero only when n is between 0 and 1.",
          // Try it: does a small stray get a push toward the middle? The leaning field follows from walking around a small loop.
          proof: () => { const B = (x: number) => (1 + x) ** -n, home = B(1e-4) > 1 / (1 + 1e-4), lean = (B(1e-4) - B(-1e-4)) / 2e-4, down = lean < 0; return home && down ? "both" : home ? "up" : down ? "side" : "none"; },
        };
      }
      if (level === 2) {
        const n = r.pick([0.1, 0.19, 0.2, 0.3, 0.36, 0.4, 0.51, 0.6, 0.64, 0.7, 0.75, 0.8, 0.84]), side = r.chance(0.5), q = Math.sqrt(side ? 1 - n : n), other = Math.sqrt(side ? n : 1 - n), R = r.pick([2, 5, 8, 10, 15, 20, 30]), far = r.chance(0.5), value = far ? (TAU * R) / q : q * 10, tens = !far;
        return {
          question: `In a ring the field drops by ${n}% when you go out by 1% of the radius. ${far ? `The ring has a radius of ${R} m. How many meters does a particle fly while it makes one full swing ${side ? "in and out" : "up and down"}?` : `How many full swings ${side ? "in and out" : "up and down"} does a stray particle make in 10 trips around the ring?`}`,
          right: { value, why: `On each trip it swings √${side ? `(1 − ${n})` : n} = ${num(q, 4)} times. ${far ? `So one swing takes ${num(TAU * R, 4)} / ${num(q, 4)} = ${num(value)} m.` : `In 10 trips that's ${num(value)}.`}` },
          wrong: [
            { value: far ? (TAU * R) / other : other * 10, why: `That's for the swing ${side ? "up and down" : "in and out"}. Sideways goes with 1 − n, and up and down with n.`, mistake: "swapped-sides", work: [`√${side ? n : `(1 − ${n})`} = ${num(other)}`] },
            { value: far ? (TAU * R) / (q * q) : q * q * 10, why: "You left out the square root. This number gives the stiffness, and the swings go as the root of the stiffness.", mistake: "not-in-step", work: [side ? `1 − ${n} = ${num(1 - n)}` : `n = ${n}`] },
            { value: far ? TAU * R * q : 10 / q, why: far ? "You multiplied. It makes less than one swing on each trip, so one swing has to take more than one trip." : "You divided. But it makes less than one swing on each trip.", mistake: "upside-down", work: [far ? `${num(TAU * R, 4)} × ${num(q, 4)} = ${num(TAU * R * q)} m` : `10 / ${num(q, 4)} = ${num(10 / q)}`] },
          ],
          typed: { unit: far ? "m" : "swings", hint: `Swings per trip: √(1 − n) in and out, √n up and down.${far ? " One trip is 2π R long." : ""}` },
          solution: [`Here n = ${n}. ${side ? "In and out the push back goes as 1 − n" : "Up and down the push back goes as n"}, and it grows with the distance like the pull of a spring.`, `A mass on a spring swings as the root of the stiffness, so each trip has √${side ? num(1 - n) : n} = ${num(q, 4)} swings.`, far ? `One trip is 2π × ${R} = ${num(TAU * R, 4)} m long. One swing takes ${num(TAU * R, 4)} / ${num(q, 4)} = ${num(value)} m.` : `In 10 trips: 10 × ${num(q, 4)} = ${num(value)}.`],
          sense: "It's always less than one swing per trip. So a stray wanders far before it comes back, and the tube has to be wide.",
          proof: () => { const turns = back(side ? n : 1 - n) / 180; return far ? TAU * R * turns : tens ? 10 / turns : 0; },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const n = r.pick([0, 0.19, 0.25, 0.36, 0.4, 0.5, 0.51, 0.6, 0.64, 0.7, 0.75]), side = n === 0 || r.chance(0.5), q = Math.sqrt(side ? 1 - n : n), value = 180 / q;
        return {
          question: `A bundle of particles starts at one point of a curved magnet, some slanted a little ${side ? "to the left and some to the right" : "upward and some downward"}. The field ${n === 0 ? "is uniform" : `drops by ${n}% when you go out by 1% of the radius`}. After how many degrees along the circle do they meet again?`,
          right: { value, why: `They meet after half a swing. The number of swings per trip is √${side ? num(1 - n) : n} = ${num(q)}, so half a swing takes 180° / ${num(q)}.` },
          wrong: [
            { value: 360 / q, why: "That's a whole swing. But they all cross the middle again after half a swing.", mistake: "stopped-early", work: [`360 / ${num(q)} = ${num(360 / q)}°`] },
            { value: 180 * q, why: "You multiplied. A weak push back takes longer to bring them together, not less time.", mistake: "upside-down", work: [`180 × ${num(q)} = ${num(180 * q)}°`] },
            { value: 180 / (q * q), why: "You left out the root. The swings go as the root of the stiffness.", mistake: "not-in-step", work: [`180 / ${num(q * q)} = ${num(180 / (q * q))}°`] },
            { value: 90 / q, why: "After a quarter of a swing they're as far apart as they get.", mistake: "stopped-early" },
          ],
          typed: { unit: "°", hint: "A slanted start is the beginning of a swing about the true circle. What part of a swing brings it back to the middle?" },
          solution: [`Each slanted particle swings about the true circle. ${side ? "Sideways" : "Up and down"} the number of swings per trip is √${side ? `(1 − n) = √${num(1 - n)}` : `n = √${n}`} = ${num(q)}.`, "However slanted they started, they all cross the middle again after half a swing.", `One swing takes 360° / ${num(q)}, so half of it takes 180° / ${num(q)} = ${num(value)}°.`],
          sense: n === 0 ? "This is the half circle that sorts particles by momentum. Here it comes out as a special case." : n === 0.5 ? "With n = ½ it's the same angle sideways and up and down, about 255°. Magnets like that make a spot that's sharp in both directions." : "In a uniform field it would be 180° sideways, the half circle that sorts particles by momentum.",
          proof: () => back(side ? n : 1 - n),
        };
      }
      if (kind === 1) {
        const [a, b, c] = r.pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17]] as const), k = r.pick([1, 2, 3, 4]), sideways = r.chance(0.5), turns = c * k, value = b * k;
        return {
          question: `In a ring whose field gets weaker toward the outside, a stray particle swings ${a * k} times ${sideways ? "in and out" : "up and down"} in ${turns} trips. Another one strays ${sideways ? "up or down" : "sideways"}. How many times does it swing in ${turns} trips?`,
          right: { value, why: `The squares of the two swings per trip are 1 − n and n, and they add up to 1. So the other one is √(1 − ${a * a}/${c * c}) = ${b}/${c} per trip.` },
          wrong: [
            { value: turns - a * k, why: "The squares of the swings per trip add up to 1, not the swings themselves.", mistake: "adds-plainly", work: [`${turns} − ${a * k} = ${turns - a * k}`] },
            { value: a * k, why: "That's how often the first one swings. The two are equal only for n = ½. What one direction gains, the other loses.", mistake: "swapped-sides", work: ["It's the same magnet, so the same swing"] },
            { value: (b * b * k) / c, why: "You still have to take the root. That's the stiffness in the other direction, not the swing.", mistake: "stopped-early", work: [`1 − ${a * a}/${c * c} = ${b * b}/${c * c}`] },
          ],
          typed: { unit: "swings", hint: "Get n from the first particle, then use the rule for the other direction." },
          solution: [`The first one makes ${a * k}/${turns} = ${a}/${c} of a swing on each trip. The square of that is ${sideways ? "1 − n" : "n"} = ${a * a}/${c * c}.`, `So ${sideways ? "n" : "1 − n"} = 1 − ${a * a}/${c * c} = ${b * b}/${c * c}.`, `The other direction has √(${b * b}/${c * c}) = ${b}/${c} swings per trip.`, `In ${turns} trips that's ${b * k}.`],
          sense: `Check: (${a}/${c})² + (${b}/${c})² = 1. Holding one direction tightly costs you the other.`,
          proof: () => { const mine = solve((m) => back(sideways ? m : 1 - m) - (180 * c) / a, 0.02, 0.98); return (turns * 180) / back(sideways ? 1 - mine : mine); },
        };
      }
      const n = r.pick([0.3, 0.4, 0.5, 0.6, 0.7, 0.8]), R = r.pick([5, 8, 10, 12, 20, 25]), z = r.pick([1, 2, 3, 4, 5]), value = (10 * n * z) / R;
      return {
        question: `In a ring with a radius of ${R} m the field drops by ${n}% when you go out by 1% of the radius. A particle flies ${z} cm above the middle plane. What fraction of the whole force points down there, in thousandths?`,
        right: { value, why: `The lines lean there by n × z/R = ${n} × ${z / 100} / ${R} = ${num(value / 1000)}, and the force leans by the same amount.` },
        wrong: [
          { value: (10 * (1 - n) * z) / R, why: "That's the fraction for a stray in or out. Up and down it goes with n.", mistake: "swapped-sides", work: [`${num(1 - n)} × ${z / 100} / ${R} = ${num((0.01 * (1 - n) * z) / R)}`] },
          { value: (10 * z) / R, why: "That's how far off it is compared with the radius. The lines lean by only n times that.", mistake: "one-change", work: [`${z / 100} / ${R} = ${num((0.01 * z) / R)}`] },
          { value: (1000 * n * z) / R, why: "The height went in as centimeters and the radius as meters.", mistake: "units-slip", work: [`${n} × ${z} / ${R} = ${num((n * z) / R)}`] },
        ],
        typed: { unit: "thousandths", hint: "Where no current flows, the field leans on the way up at the same rate as it drops on the way out. By what fraction does it drop over 1 cm outward?" },
        solution: [`${z} cm outward is ${z / 100}/${R} = ${num((0.01 * z) / R)} of the radius. Over that distance the field would drop by a fraction ${n} × ${num((0.01 * z) / R)} = ${num(value / 1000)}.`, "No current flows in the gap, so going around a small loop has to give zero. For that, the lines have to lean by the same amount over the same distance up.", `So ${z} cm above the middle they lean by ${num(value / 1000)}. The force is at right angles to them, so it leans down by the same amount.`, `That's ${num(value)} thousandths of the whole force.`],
        sense: "That looks like nothing. But it acts all the time, and the particle goes around millions of times. Compared with this push, gravity is billions of times weaker.",
        // Walk around the loop: up inside, out along the top, down outside. The top must close the books.
        proof: () => { const B = (x: number) => (1 + x / R) ** -n, w = 1e-4, h = z / 100, open = B(-w) * h - B(w) * h; return (1000 * open) / (2 * w); },
      };
    },
  },
  {
    id: "squeeze-spread", name: "Squeeze and spread in turn",
    spot: "Magnets with four poles, one behind the other. You're asked how strong one is, what a pair does, where a particle passes, or when a long row holds the beam and when it throws it out.",
    teach: [
      "You have 100 coins. Someone takes a quarter of what you have, and then gives you a quarter of what you have. After the first step you have 75, and after the second 93.75. Now do it the other way around. First you get a quarter, which makes 125, and then a quarter is taken, which leaves 93.75. Either way you end up with less than 100, because the quarter that's taken always comes from the bigger pile.",
      "A magnet with four poles works the same way, because its push grows with the distance from the center. One that squeezes moves the particle inward by a fraction of its distance, and one that spreads moves it outward by a fraction. Put them one behind the other with some space between. The squeezing one always catches the particle farther out than the spreading one does, whichever comes first, so the squeezing wins.",
      "For two magnets of focal length f a distance d apart, what's left is a lens with focal length f²/d. But there's a limit. Lenses that are too strong throw the particle across the center, farther out on the other side each time. In a long row it stays in as long as f is more than d/2.",
    ],
    see: {
      demo: { plot: "lenspair" },
      guess: "With f = 4 m and d = 2 m the pair has a focal length of 8 m. Now you're going to move the magnets closer together, to d = 1 m. Does the pair get stronger or weaker? And how strong is it with f = 2 m and d = 1 m?",
      saw: "At d = 1 m it gets weaker, 16 m, because it's the distance between them that does the work. With f = 2 m and d = 1 m it's 4 m. In both pictures the two paths lean toward the center at the end, equally steeply.",
    },
    plan: [
      "One magnet: 1/f = q G L/p, or f = (p/q)/(G L).",
      "Follow the particle. Each magnet turns its path by its distance there over f, and in between it flies straight.",
      "A pair has focal length f²/d and squeezes in both directions.",
      "In a long row, 2 cos μ = 2 − d²/f², with μ from one squeezing magnet to the next. It needs f above d/2.",
    ],
    say: {
      ask: "One magnet squeezes, and the next one spreads just as strongly. Why don't they cancel?",
      points: ["The push of these magnets grows with the distance from the center", "After the squeezing magnet the particle is closer to the center, so the spreading one pushes it less", "If the spreading one comes first, the particle is farther out when it is squeezed", "So the squeezing push is stronger either way"],
      model: "They'd cancel if the particle passed both at the same distance from the center. But the push grows with that distance. If the particle is squeezed first, it's closer to the center when it reaches the spreading magnet, so it gets a weaker push there. If it's spread first, it's farther out when it reaches the squeezing magnet, so it gets a stronger one. The squeezing wins in both orders, and it's the distance between the magnets that makes the difference.",
    },
    step: "Follow one particle through both",
    before: { lesson: "lenses", what: "what the focal length of a lens is, and where parallel paths meet" },
    make: (r, level): Made | null => {
      /** Where a path that starts level at x is after some lenses, each with its place and strength, and how it leans then. */
      const trace = (x0: number, lenses: [at: number, strength: number][], end: number) => { let x = x0, lean = 0, z = 0; for (const [at, k] of lenses) { x += lean * (at - z); z = at; lean -= x * k; } return [x + lean * (end - z), lean] as const; };
      if (level === 1) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const pq = r.pick([4, 5, 8, 10, 12, 15, 20, 30]), G = r.pick([8, 10, 12, 15, 16, 20, 25]), L = r.pick([0.2, 0.25, 0.3, 0.4, 0.5]), f = pq / (G * L);
          return {
            question: `In a magnet with four poles the field grows by ${G} tesla for each meter from the center. The magnet is ${L} m long. For the particles in the beam p/q is ${pq} tesla meters. What is the focal length of the magnet?`,
            right: { value: f, why: `1/f = q G L/p, so f = ${pq} / (${G} × ${L}) = ${num(f)} m.` },
            wrong: [
              { value: 1 / f, why: "That's 1/f, the strength. Flip it over.", mistake: "upside-down", work: [`${G} × ${L} / ${pq} = ${num(1 / f)}`] },
              { value: pq / G, why: "You left out the length of the magnet. A longer one bends the path more.", mistake: "one-change", work: [`${pq} / ${G} = ${num(pq / G)} m`] },
              { value: (pq * L) / G, why: "You had the length on top. But a longer magnet is a stronger lens, with a shorter focal length.", mistake: "upside-down", work: [`${pq} × ${L} / ${G} = ${num((pq * L) / G)} m`] },
            ],
            typed: { unit: "m", hint: "1/f = q G L/p, and you know p/q." },
            solution: ["The magnet turns the path of a particle at a distance x by q G L x/p. A lens turns it by x/f.", `So 1/f = q G L/p, and f = (p/q)/(G L).`, `${pq} / (${G} × ${L}) = ${pq} / ${num(G * L)} = ${num(f)} m.`],
            sense: "Twice the momentum would make the lens half as strong. So as a ring speeds its particles up, the currents in these magnets have to go up too.",
            proof: () => { const x = 0.01, v = 1, p = pq; let side = 0; for (let i = 0; i < 1000; i++) side += (v * G * x * (L / v)) / 1000; return x / (side / p); },
          };
        }
        const f = r.pick([3, 4, 5, 6, 8, 10, 12]), d = r.pick([1, 1.5, 2, 2.5, 3, 4]), x = r.pick([2, 3, 4, 5, 8, 10, 12]);
        if (d >= f * 0.8) return null;
        if (kind === 1) return {
          question: `A squeezing magnet and a spreading one both have a focal length of ${f} m, and they're ${d} m apart. What is the focal length of the pair?`,
          right: { value: (f * f) / d, why: `The pair has f²/d = ${f * f} / ${d} = ${num((f * f) / d)} m, and it squeezes in both directions.` },
          wrong: [
            { value: f / 2, why: "That would be two squeezing magnets right behind each other. But one of these spreads.", mistake: "sign-decides", work: [`${f} / 2 = ${num(f / 2)} m`] },
            { value: f / d, why: "The focal length has to be squared. Without the square, the result isn't even a length.", mistake: "not-in-step", work: [`${f} / ${d} = ${num(f / d)}`] },
            { value: (d * d) / f, why: "You swapped the two letters. More distance between the magnets makes the pair stronger.", mistake: "upside-down", work: [`${d}² / ${f} = ${num((d * d) / f)} m`] },
            { value: d, why: "That's only the distance between them. The strength of the magnets has to count too.", mistake: "one-change" },
          ],
          typed: { unit: "m", hint: "After both turns, the path still leans by x d/f². A lens of focal length F turns it by x/F." },
          solution: [`Say the squeezing one comes first. It turns the path by x/f. The second one turns it back by a little less, because the particle is at x (1 − d/f) there.`, "That leaves x/f − x (1 − d/f)/f = x d/f².", `A lens of focal length F turns the path by x/F. So F = f²/d = ${f * f} / ${d} = ${num((f * f) / d)} m.`],
          sense: "That's longer than f. The pair is weaker than one magnet alone, but it squeezes in both directions.",
          proof: () => -x / trace(x, [[0, 1 / f], [d, -1 / f]], d)[1],
        };
        const first = r.chance(0.5), value = first ? x * (1 - d / f) : x * (1 + d / f);
        return {
          question: `A particle flies in level, ${x} mm from the center, into a magnet that ${first ? "squeezes" : "spreads"}, with a focal length of ${f} m. How far from the center is the particle when it gets to the next magnet, ${d} m farther on?`,
          right: { value, why: `Its path is turned by ${x}/${f} mm per meter, so over ${d} m it moves ${num((x * d) / f)} mm ${first ? "inward" : "outward"}.` },
          wrong: [
            { value: first ? x * (1 + d / f) : x * (1 - d / f), why: first ? "This magnet squeezes, so the path turns toward the center." : "This magnet spreads, so the path turns away from the center.", mistake: "swapped-sides", work: [`${x} ${first ? "+" : "−"} ${num((x * d) / f)} = ${num(first ? x * (1 + d / f) : x * (1 - d / f))} mm`] },
            { value: (x * d) / f, why: "That's how far it moved along the way. But it didn't start at the center.", mistake: "stopped-early", work: [`${x} × ${d} / ${f} = ${num((x * d) / f)} mm`] },
            { value: first ? x - x / f : x + x / f, why: `That's where it is after 1 m. The next magnet is ${d} m farther on.`, mistake: "one-change", work: [`${x} ${first ? "−" : "+"} ${num(x / f)} = ${num(first ? x - x / f : x + x / f)} mm`] },
          ],
          typed: { unit: "mm", hint: "A lens turns the path by x/f. How far does the particle move sideways before it gets to the next one?" },
          solution: [`The magnet turns the path by x/f: ${x} / ${f} = ${num(x / f)} mm sideways for each meter forward.`, `Over ${d} m that's ${num((x * d) / f)} mm, ${first ? "toward" : "away from"} the center.`, `So it's at ${x} ${first ? "−" : "+"} ${num((x * d) / f)} = ${num(value)} mm.`],
          sense: first ? "It reaches the next magnet closer to the center, so it gets a weaker push there." : "It reaches the next magnet farther out, so it gets a stronger push there.",
          proof: () => { let at = x; for (let i = 0; i < 1000; i++) at += ((first ? -1 : 1) * (x / f) * d) / 1000; return at; },
        };
      }
      if (level === 2) {
        const f = r.pick([3, 4, 5, 6, 8]), d = r.pick([1, 1.5, 2, 2.5, 3]), x = r.pick([2, 4, 5, 6, 8, 10]), first = r.chance(0.5), more = r.pick([1, 2, 3, 4, 5, 6]);
        if (d > f * 0.7) return null;
        if (r.chance(0.6)) {
          const mid = first ? x * (1 - d / f) : x * (1 + d / f), lean = (x * d) / (f * f), value = mid - lean * more, alone = Math.round(1e6 * (mid + (first ? -1 : 1) * (x / f) * more)) / 1e6;
          if (Math.abs(value) < 0.1 * x) return null;
          return {
            question: `A particle flies in level, ${x} mm from the center, through two magnets ${d} m apart. The first one ${first ? "squeezes and the second spreads" : "spreads and the second squeezes"}, both with a focal length of ${f} m. How far from the center is it ${more} m behind the second one? (If it has crossed to the other side, give it a minus.)`,
            right: { value, why: `At the second magnet it's at ${num(mid, 4)} mm. Behind that the path leans inward by x d/f² = ${num(lean, 4)} mm per meter, so over ${more} m it moves ${num(lean * more)} mm${value < 0 ? ", across the center and out on the other side" : ""}.` },
            wrong: [
              { value: mid, why: "That's where it passes the second magnet. Behind it the path still leans inward.", mistake: "stopped-early", work: [`${x} ${first ? "−" : "+"} ${num((x * d) / f)} = ${num(mid, 4)} mm`] },
              { value: x - lean * more, why: "You treated the pair as one thin lens at the first magnet. But between the magnets the particle has already moved.", mistake: "one-change", work: [`${x} − ${num(lean, 4)} × ${more} = ${num(x - lean * more)} mm`] },
              { value: alone, why: "You left out the second magnet, which turns the path the other way.", mistake: "one-change", work: [`${num(mid, 4)} ${first ? "−" : "+"} ${num(x / f, 4)} × ${more} = ${num(alone)} mm`] },
              { value: mid + lean * more, why: "After both turns the path leans inward, whichever magnet comes first.", mistake: "sign-decides", work: [`${num(mid, 4)} + ${num(lean * more)} = ${num(mid + lean * more)} mm`] },
            ],
            typed: { unit: "mm", hint: "Go step by step: the turn at the first magnet, the distance at the second, the turn there, and then straight on." },
            solution: [`First magnet: ${x}/${f} = ${num(x / f, 4)} mm ${first ? "inward" : "outward"} per meter. After ${d} m the particle is at ${num(mid, 4)} mm.`, `Second magnet: ${num(mid, 4)}/${f} = ${num(mid / f, 4)} mm ${first ? "outward" : "inward"} per meter.`, `Together, the path now leans inward by ${first ? `${num(x / f, 4)} − ${num(mid / f, 4)}` : `${num(mid / f, 4)} − ${num(x / f, 4)}`} = ${num(lean, 4)} mm per meter.`, `After ${more} m: ${num(mid, 4)} − ${num(lean, 4)} × ${more} = ${num(value)} mm.${value < 0 ? " The minus means it has crossed the center." : ""}`],
            sense: `The lean is the same in both orders. It's what a lens with a focal length of ${f}²/${d} = ${num((f * f) / d)} m would give.`,
            proof: () => trace(x, first ? [[0, 1 / f], [d, -1 / f]] : [[0, -1 / f], [d, 1 / f]], d + more)[0],
          };
        }
        const pq = r.pick([10, 12, 15, 20, 30]), G = r.pick([10, 15, 20, 25]), L = r.pick([0.2, 0.25, 0.3, 0.4]), g = pq / (G * L), F = (g * g) / d;
        if (d > 0.8 * g || F > 200) return null;
        return {
          question: `Two magnets with four poles stand ${d} m apart, the second one turned by 90°. Each is ${L} m long, and its field grows by ${G} tesla for each meter from the center. For the beam p/q is ${pq} tesla meters. What is the focal length of the pair?`,
          right: { value: F, why: `One magnet has f = ${pq} / (${G} × ${L}) = ${num(g)} m, and the pair has f²/d = ${num(F)} m.` },
          wrong: [
            { value: g, why: "That's the focal length of one magnet. The pair has f²/d.", mistake: "stopped-early", work: [`${pq} / (${G} × ${L}) = ${num(g)} m`] },
            { value: g / 2, why: "Turned by 90°, the second one does the opposite of the first. So they don't add up like two equal lenses.", mistake: "sign-decides", work: [`${num(g)} / 2 = ${num(g / 2)} m`] },
            { value: g / d, why: "The f has to be squared. Without the square, the result isn't a length.", mistake: "not-in-step", work: [`${num(g)} / ${d} = ${num(g / d)}`] },
          ],
          typed: { unit: "m", hint: "Find the focal length of one magnet first, f = (p/q)/(G L). Then use f²/d for the pair." },
          solution: [`One magnet: f = (p/q)/(G L) = ${pq} / ${num(G * L)} = ${num(g)} m.`, "Turned by 90°, the second one spreads where the first one squeezes.", `Together they make a lens with f²/d = ${num(g * g)} / ${d} = ${num(F)} m, in both directions.`],
          sense: "Moving them closer together would make the pair weaker, not stronger. With no distance between them they really would cancel.",
          proof: () => { const k = (G * L) / pq; return -1 / trace(1, [[0, -k], [d, k]], d)[1]; },
        };
      }
      const kind = r.int(0, 2), d = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 20]);
      /** A long row, squeezing and spreading in turn. The place at each squeezing lens. */
      const row = (f: number, count: number) => { const places = [1]; let x = 1, lean = -0.5 / f; for (let i = 1; i < 2 * count; i++) { x += lean * d; lean += (i % 2 ? 1 : -1) * (x / f); if (i % 2 === 0) places.push(x); } return places; };
      if (kind === 0) {
        const count = r.pick([3, 4, 5, 6, 8, 9, 10, 12]), mu = TAU / count, f = d / (2 * Math.sin(mu / 2)), askAngle = r.chance(0.3), value = askAngle ? 360 / count : count;
        return {
          question: `In a long row, magnets squeeze and spread in turn, each ${d} m from the next, with a focal length of ${num(f, 4)} m. A stray particle swings about the center. ${askAngle ? "By how many degrees does its swing advance from one squeezing magnet to the next?" : "After how many squeezing magnets has it made one full swing?"} Use 2 cos μ = 2 − d²/f².`,
          right: { value, why: `d²/f² = ${num((d * d) / (f * f))}, so cos μ = ${num(Math.cos(mu))} and μ = ${num(360 / count)}°.${askAngle ? "" : ` And 360 / ${num(360 / count)} = ${count}.`}` },
          wrong: [
            ...(askAngle ? [{ value: 180 / count, why: "That's for one gap, from a squeezing magnet to the spreading one behind it. From one squeezing magnet to the next it's twice as much.", mistake: "stopped-early" }] : [{ value: 2 * count, why: "You counted the spreading magnets too. The angle μ goes from one squeezing magnet to the next.", mistake: "stopped-early", work: [`2 × ${count} = ${2 * count}`] }, { value: 360 / count, why: "That's the angle from one to the next, in degrees. How many times does it fit into a full swing?", mistake: "stopped-early", work: [`μ = ${num(360 / count)}°`] }]),
            { value: askAngle ? mu : count / 2, why: askAngle ? "That's the angle in radians. The question asks for degrees." : "That's half a swing. By then the particle is on the other side of the center, not back yet.", mistake: askAngle ? "units-slip" : "stopped-early" },
            ...(askAngle ? [{ value: 180 - 360 / count, why: "You lost the sign. cos μ is 1 minus half of d²/f², not the other way around.", mistake: "sign-decides" }] : []),
          ],
          typed: { unit: askAngle ? "°" : "magnets", hint: "Find d²/f² first, then cos μ. What angle has this cosine?" },
          solution: [`d²/f² = ${d * d} / ${num(f * f)} = ${num((d * d) / (f * f))}.`, `2 cos μ = 2 − ${num((d * d) / (f * f))}, so cos μ = ${num(Math.cos(mu))}.`, `The angle with this cosine is ${num(360 / count)}°.`, ...(askAngle ? [] : [`A full swing is 360°, and 360 / ${num(360 / count)} = ${count} squeezing magnets.`])],
          sense: `f is ${count === 6 ? "as large as d" : `${num(f / d)} times d`}, which is more than half of d. So the particle does swing and doesn't get thrown out.`,
          // At the first squeezing lens the stray is at the top of its swing. Where is it at the next one?
          proof: () => { const x = row(f, 2), angle = (Math.acos(x[1] / x[0]) * 360) / TAU; return askAngle ? angle : 360 / angle; },
        };
      }
      if (kind === 1) {
        const pq = r.pick([10, 20, 30, 50, 100]), L = r.pick([0.25, 0.4, 0.5, 0.8, 1]), G = (2 * pq) / (L * d);
        if (G > 120 || G < 2) return null;
        return {
          question: `In a ring, magnets squeeze and spread in turn, each ${d} m from the next and ${L} m long. For the beam p/q is ${pq} tesla meters. By how many tesla per meter can the field grow at most, before the row throws the particles out?`,
          right: { value: G, why: `The focal length has to stay above d/2 = ${d / 2} m. With f = (p/q)/(G L), that means G has to stay below ${pq} / (${d / 2} × ${L}) = ${num(G)}.` },
          wrong: [
            { value: G / 2, why: "You left out the ½ and took f = d as the limit. But there the row still holds, with 6 squeezing magnets for each swing. The limit is f = d/2.", mistake: "lost-factor", work: [`${pq} / (${d} × ${L}) = ${num(G / 2)}`] },
            { value: (2 * pq) / d, why: "You left out the length of the magnets. It counts just as much as how fast the field grows.", mistake: "one-change", work: [`${pq} / ${d / 2} = ${num((2 * pq) / d)}`] },
            { value: 2 * G, why: "You went down to f = d/4. By then the particles are long gone.", mistake: "more-is-better", work: [`${pq} / (${d / 4} × ${L}) = ${num(2 * G)}`] },
          ],
          typed: { unit: "T/m", hint: "How short can the focal length be in a row like this? Then use f = (p/q)/(G L)." },
          solution: ["A cosine can't go below −1. So in 2 cos μ = 2 − d²/f² the d²/f² has to stay below 4, and f above d/2.", `Here f has to be more than ${d / 2} m.`, `f = (p/q)/(G L), so G = (p/q)/(f L) = ${pq} / (${d / 2} × ${L}) = ${num(G)} tesla per meter at most.`],
          sense: "Stronger magnets hold the beam more tightly, but only up to this limit. Real rings stay well below it.",
          // Try stronger and stronger magnets, and see when a particle no longer stays.
          proof: () => { let low = 0, high = 4 * G; for (let i = 0; i < 40; i++) { const g = (low + high) / 2, far = Math.max(...row(pq / (g * L), 400).map(Math.abs)); if (far < 1e4) low = g; else high = g; } return low; },
        };
      }
      const s = r.pick([1.5, 2, 2.5, 3, 4, 5]), f = d / Math.sqrt(2 + s + 1 / s), m = r.pick([2, 3, 4]), grown = s ** m;
      if (grown > 200) return null;
      return {
        question: `Someone makes the magnets in a long row too strong. They squeeze and spread in turn, each ${d} m from the next, with d²/f² = ${num(2 + s + 1 / s, 4)}. From one squeezing magnet to the next, a stray's distance from the center gets multiplied by a number s with s + 1/s = 2 − d²/f². How many times as far out is it after ${m} more squeezing magnets? Take the s that makes it grow, and give the answer without the sign.`,
        right: { value: grown, why: `s + 1/s = ${num(-s - 1 / s, 4)} is solved by s = −${num(s)}. After ${m} magnets the distance is ${num(s)} to the power ${m} = ${num(grown)} times as large.` },
        wrong: [
          { value: s * m, why: "Each magnet multiplies whatever is there by then. So you have to multiply the numbers together, not add them.", mistake: "not-in-step", work: [`${num(s)} × ${m} = ${num(s * m)}`] },
          { value: s, why: "That's for just one step, from one squeezing magnet to the next.", mistake: "stopped-early", work: [`s = −${num(s)}`] },
          { value: (s + 1 / s) ** m, why: "The number on the right is s + 1/s, not s itself.", mistake: "stopped-early", work: [`${num(s + 1 / s, 4)} to the power ${m} = ${num((s + 1 / s) ** m)}`] },
        ],
        typed: { unit: "times", hint: "Try easy negative numbers for s, such as −2, −3 or −4, until s + 1/s comes out right." },
        solution: [`2 − ${num(2 + s + 1 / s, 4)} = ${num(-s - 1 / s, 4)}. That's below −2, so no cosine fits, and the particle doesn't swing.`, `Look for s with s + 1/s = ${num(-s - 1 / s, 4)}. It's s = −${num(s)}, because −${num(s)} − ${num(1 / s)} = ${num(-s - 1 / s, 4)}.`, "The minus means it's on the other side of the center each time.", `At each of the ${m} squeezing magnets the distance gets multiplied by ${num(s)}, which makes ${num(grown)} in all.`],
        sense: `Here f is only ${num(f / d)} times d, less than half. Even a beam as thin as a hair would soon hit the wall.`,
        // Let a stray fly through a long row until only the growing part is left.
        proof: () => { const x = row(f, 40); return Math.abs(x[30 + m] / x[30]); },
      };
    },
  },
  {
    id: "shaken-stick", name: "A quick shake that holds",
    spot: "Something that would fall over or run away is held by a push that keeps switching direction, like a stick on a shaking foot or an ion in a trap. You're asked how fast the shaking has to be, or how strongly it holds.",
    teach: [
      "Put a ball on a saddle and it rolls off to one side. Now put the saddle on a turntable and spin it fast, and the ball stays! Each side that would let it roll down turns into a side that lifts it before the ball gets far. The good push and the bad push take turns, and on average the good one wins.",
      "Why does it win? The ball, or the stick, trembles along with the shaking, and it does so in a way that puts it a little farther out just when the good push comes. Since the push grows with the distance, the good one is stronger. It's the trick with the two magnets again, only now it happens in time instead of along a beam.",
      "Take a stick of length L whose foot shakes up and down by A. On average the push back is ω² A²/(2 L), and gravity tips the stick with g. The shaking wins if ω A is more than √(2 g L). That's easy to remember: at its fastest, the foot has to beat a stone that has fallen the length of the stick. For 20 cm that's 2 m/s.",
    ],
    see: {
      demo: { plot: "notrap" },
      guess: "First see why a field that stands still isn't enough. Two equal charges sit to the left and the right, the four extra ones are at 0, and a small charge of the same sign is in the center. If it strays toward one of the two, does it go uphill or downhill? What if it strays straight across? Then give the extra charges a strength of 1 and look for a way out.",
      saw: "Toward the first pair it goes uphill, so the charge comes back. Straight across it goes downhill, and the charge is gone. That's a saddle. With a strength of 1 both of these ways go uphill, but in between the charges there's still a way down. A steady field always leaves a way out. So make it switch quickly, and each way out becomes a way back before the charge gets far.",
    },
    plan: [
      "Find the speed to beat, √(2 g L), with L in meters.",
      "Find the greatest speed of the foot, 2π × shakes per second × A.",
      "At the limit the two are equal. Solve for what you're asked.",
      "To see how strongly it's held, compare ω² A²/(2 L) with g.",
      "Check that a longer stick or a smaller shake needs faster shaking.",
    ],
    say: {
      ask: "Half of the time the shaking foot pushes the stick over, and the other half it pushes it back. Why don't the two cancel?",
      points: ["The two pushes are nearly equally strong", "The stick leans a bit more when the foot is up, and a bit less when it's down", "The push back comes while the foot is up", "The push is stronger on a stick that leans more, so the push back wins"],
      model: "They would if the stick leaned the same amount both times. But it trembles with the shaking. When the foot goes up, the weight on top moves outward a little, so the stick leans more, and that's just when the push goes back toward upright. When the foot is down, the push tips the stick over, but the stick leans less at that moment. So the push back always gets the larger lean, and it wins by a little on every shake.",
    },
    step: "Why the push back wins",
    before: { lesson: "harmonic-oscillator", what: "why a swing is like the shadow of a point on a circle, and why its greatest speed is A ω" },
    make: (r, level): Made | null => {
      /** The push on the lean, averaged over one shake: gravity on the foot times the lean with its tremble. Minus means back toward upright. */
      const average = (w: number, A: number, L: number, g = G) => area((t) => { const y = A * Math.cos(t); return (g - w * w * y) * (1 + y / L); }, 0, TAU, 60) / TAU;
      const thing = r.pick(["A light stick with a weight on top", "A thin rod with a ball on top", "An upside-down toy pendulum with a light rod"]);
      if (level === 1) {
        if (r.chance(0.5)) {
          const L = r.pick([5, 8, 10, 12, 15, 25, 30, 40, 45, 50, 60, 80, 100]), v = Math.sqrt((2 * G * L) / 100);
          return {
            question: `${thing} is ${L} cm long. You shake its foot quickly up and down. What speed does the foot have to reach on each shake, at least, to keep it upright?`,
            right: { value: v, why: `√(2 g L) = √(2 × 9.8 × ${L / 100}) = ${num(v)} m/s.` },
            wrong: [
              { value: v / Math.SQRT2, why: "You left out the 2 under the root. It's there because, averaged over a whole shake, only half of the largest effect is left.", mistake: "lost-factor", work: [`√(9.8 × ${L / 100}) = ${num(v / Math.SQRT2)} m/s`] },
              { value: v * v, why: "You still have to take the root. This is the square of the speed.", mistake: "stopped-early", work: [`2 × 9.8 × ${L / 100} = ${num(v * v)}`] },
              { value: v * 10, why: "You put in the length in centimeters. With 9.8 m/s² it has to be in meters.", mistake: "units-slip", work: [`√(2 × 9.8 × ${L}) = ${num(v * 10)}`] },
            ],
            typed: { unit: "m/s", hint: "At its fastest, the foot has to beat a stone that has fallen the length of the stick." },
            solution: ["The stick stands if the greatest speed of the foot is more than √(2 g L).", `√(2 × 9.8 × ${L / 100}) = √${num(v * v)} = ${num(v)} m/s.`],
            sense: `That's the speed of a stone that has fallen ${L} cm. As long as the shakes are small compared with the stick, only their speed matters, not their size.`,
            proof: () => { const b = moving({ y: L / 100 }, () => [0, -G], (q) => q.y <= 0, 1e-4); return -b.vy; },
          };
        }
        const f = r.pick([20, 25, 30, 40, 50, 60, 80, 100]), A = r.pick([0.2, 0.3, 0.4, 0.5, 0.8, 1, 1.5, 2]), v = (TAU * f * A) / 100;
        // The rule holds for shakes that are small next to the stick. And nobody shakes a stick of many meters.
        if (v * v < 10 * G * (A / 100) || v > 7) return null;
        return {
          question: `The foot of a stick shakes ${f} times a second, ${A} cm above and ${A} cm below the middle. What is its greatest speed?`,
          right: { value: v, why: `2π × ${f} × ${A / 100} = ${num(v)} m/s.` },
          wrong: [
            { value: (f * A) / 100, why: "You left out the 2π. Think of a point on a circle that goes around once per shake. Each time it travels 2π A.", mistake: "units-slip", work: [`${f} × ${A / 100} = ${num((f * A) / 100)} m/s`] },
            { value: (4 * f * A) / 100, why: "That's the average speed, because the foot travels 4 times A in each shake. In the middle it moves faster than that.", mistake: "stopped-early", work: [`4 × ${A / 100} × ${f} = ${num((4 * f * A) / 100)} m/s`] },
            { value: v * 100, why: "That's in centimeters per second.", mistake: "units-slip", work: [`2π × ${f} × ${A} = ${num(v * 100)}`] },
          ],
          typed: { unit: "m/s", hint: "A swing is like the shadow of a point on a circle of radius A. How far does that point go in a second?" },
          solution: ["Each shake is like the shadow of a point going once around a circle of radius A.", `In a second the point goes ${f} × 2π × ${A / 100} m = ${num(v)} m. In the middle of the shake the shadow moves just as fast.`],
          sense: `At this speed it could hold up a stick of at most ${num((v * v * 100) / (2 * G))} cm.`,
          proof: () => { const at = (t: number) => (A / 100) * Math.sin(TAU * f * t); let most = 0; for (let i = 0; i < 500; i++) { const t = i / 500 / f, d = 1e-4 / f; most = Math.max(most, (at(t + d) - at(t - d)) / (2 * d)); } return most; },
        };
      }
      if (level === 2) {
        const A = r.pick([0.2, 0.3, 0.4, 0.5, 0.8, 1, 1.2, 1.5, 2]);
        if (r.chance(0.6)) {
          const L = r.pick([6, 8, 10, 12, 15, 25, 30, 40, 50, 60]), v = Math.sqrt((2 * G * L) / 100), f = v / (TAU * (A / 100));
          if (A > 0.12 * L || f > 200) return null;
          return {
            question: `${thing} is ${L} cm long. You shake its foot ${A} cm above and ${A} cm below the middle. How many shakes per second does it take, at least, to make it stand?`,
            right: { value: f, why: `The foot has to reach √(2 g L) = ${num(v, 4)} m/s, and ${num(v, 4)} / (2π × ${A / 100}) = ${num(f)}.` },
            wrong: [
              { value: v / (A / 100), why: "That's ω, in radians per second. One shake is 2π radians.", mistake: "units-slip", work: [`${num(v, 4)} / ${A / 100} = ${num((100 * v) / A)}`] },
              { value: f / Math.SQRT2, why: "You left out the 2 under the root.", mistake: "lost-factor", work: [`√(9.8 × ${L / 100}) = ${num(v / Math.SQRT2)} m/s`] },
              { value: f / 2, why: `You used the whole distance from bottom to top, ${2 * A} cm, as the size of the swing. It's measured from the middle.`, mistake: "swapped-sides", work: [`${num(v, 4)} / (2π × ${(2 * A) / 100}) = ${num(f / 2)}`] },
              { value: v, why: "That's the speed the foot has to reach, in m/s. How many shakes per second make it that fast?", mistake: "stopped-early", work: [`√(2 × 9.8 × ${L / 100}) = ${num(v, 4)}`] },
            ],
            typed: { unit: "per second", hint: "Find √(2 g L) first, with L in meters. The greatest speed of the foot is 2π × shakes per second × A." },
            solution: [`The speed to beat: √(2 × 9.8 × ${L / 100}) = ${num(v, 4)} m/s.`, `At its fastest the foot moves at 2π × f × ${A / 100} m.`, `Set them equal: f = ${num(v, 4)} / (2π × ${A / 100}) = ${num(f)} shakes per second.`],
            sense: f > 25 ? "Your hand can't do that, but a small motor can." : "That's fast, but a motor does it easily.",
            proof: () => solve((x) => -average(TAU * x, A / 100, L / 100), 0.1, 2000),
          };
        }
        const f = r.pick([20, 25, 30, 40, 50, 60, 80, 100]), v = (TAU * f * A) / 100, L = (v * v) / (2 * G) * 100;
        if (L < 8 * A || L > 150) return null;
        return {
          question: `A motor shakes the foot of a light stick ${f} times a second, ${A} cm above and ${A} cm below the middle. There's a weight on top. What is the longest the stick can be and still stand?`,
          right: { value: L, why: `The foot reaches at most ${num(v, 4)} m/s, and L = v²/(2 g) = ${num(L / 100)} m.` },
          wrong: [
            { value: 2 * L, why: "You left out the 2 in √(2 g L).", mistake: "lost-factor", work: [`${num(v, 4)}² / 9.8 = ${num((2 * L) / 100)} m`] },
            { value: L / (TAU * TAU), why: "You left out the 2π in the speed of the foot.", mistake: "units-slip", work: [`${f} × ${A / 100} = ${num((f * A) / 100)} m/s`] },
            { value: (100 * v) / (2 * G), why: "The speed has to be squared.", mistake: "not-in-step", work: [`${num(v, 4)} / 19.6 = ${num(v / (2 * G))}`] },
          ],
          typed: { unit: "cm", hint: "How fast is the foot at its fastest? How far does a stone have to fall to go that fast?" },
          solution: [`At its fastest the foot moves at 2π × ${f} × ${A / 100} = ${num(v, 4)} m/s.`, "The stick stands if that's more than √(2 g L).", `At the limit L = v²/(2 g) = ${num(v, 4)}² / 19.6 = ${num(L / 100)} m, or ${num(L)} cm.`],
          sense: "A longer stick needs more speed. Shaking twice as fast would hold one four times as long.",
          proof: () => 100 * solve((x) => average(TAU * f, A / 100, x), 1e-3, 50),
        };
      }
      const kind = r.int(0, 2), L = r.pick([10, 15, 20, 25, 30, 40]), A = r.pick([0.4, 0.5, 0.8, 1, 1.5]), a = A / 100, l = L / 100;
      if (A > 0.1 * L) return null;
      if (kind === 0) {
        const [place, g, g6] = r.pick([["on the Moon", 1.62, "1.62"], ["on Mars", 3.72, "3.72"], ["on a planet with 3 times the gravity of the Earth", 29.4, "29.4"]] as const), v = Math.sqrt(2 * g * l), f = v / (TAU * a), here = Math.sqrt(2 * G * l) / (TAU * a);
        return {
          question: `On the Earth a stick of ${L} cm with a weight on top needs ${num(here, 4)} shakes per second to stand, moving ${A} cm up and down from the middle. How many does it need ${place}, where g is ${g6} m/s²?`,
          right: { value: f, why: `The number goes as √g: ${num(here, 4)} × √(${g6}/9.8) = ${num(f)}.` },
          wrong: [
            { value: (here * g) / G, why: "You had it change in proportion to gravity. But g is under a root.", mistake: "not-in-step", work: [`${num(here, 4)} × ${g6} / 9.8 = ${num((here * g) / G)}`] },
            { value: here, why: "It's the same stick with the same mass. But gravity is what tips it over, and that's different there.", mistake: "one-change" },
            { value: (here * here) / f, why: "You had the fraction upside down. Weaker gravity is easier to beat, and stronger gravity is harder.", mistake: "upside-down", work: [`${num(here, 4)} × √(9.8/${g6}) = ${num((here * here) / f)}`] },
          ],
          typed: { unit: "per second", hint: "The foot has to reach √(2 g L). What's different there, and by what factor?" },
          solution: ["The limit is 2π × f × A = √(2 g L). A and L are the same as on the Earth.", "So f goes as the square root of g.", `√(${g6}/9.8) = ${num(Math.sqrt(g / G), 4)}, and ${num(here, 4)} × ${num(Math.sqrt(g / G), 4)} = ${num(f)} shakes per second.`],
          sense: g < G ? "In a place with no gravity, the slightest shake would do." : "The shaking has to beat the falling, so stronger gravity needs more of it.",
          proof: () => solve((x) => -average(TAU * x, a, l, g), 0.05, 2000),
        };
      }
      const limit = Math.sqrt(2 * G * l) / (TAU * a), f = r.pick([40, 50, 60, 80, 100]), w = TAU * f, back = (w * a) ** 2 / (2 * l);
      if (f < 1.15 * limit || f > 5 * limit) return null;
      if (kind === 1) {
        const slow = Math.sqrt((back - G) / l) / TAU;
        return {
          question: `A stick of ${L} cm has a weight on top, and its foot shakes up and down ${f} times a second, ${A} cm above and ${A} cm below the middle. The stick stands. Give it a small push and it swings slowly about upright, because on average the lean has the acceleration −(lean/L) × (ω² A²/(2 L) − g). How many of these slow swings does it make per second?`,
          right: { value: slow, why: `ω² A²/(2 L) − g = ${num(back, 4)} − 9.8 = ${num(back - G, 4)}. Divide by L and take the root: ${num(slow * TAU, 4)} radians per second, or ${num(slow)} swings.` },
          wrong: [
            { value: slow * TAU, why: "That's in radians per second. One swing is 2π of them.", mistake: "units-slip", work: [`√(${num(back - G, 4)} / ${l}) = ${num(slow * TAU, 4)}`] },
            { value: Math.sqrt(back / l) / TAU, why: "You left out gravity. It still tips the stick over and takes away part of the hold.", mistake: "one-change", work: [`√(${num(back, 4)} / ${l}) / (2π) = ${num(Math.sqrt(back / l) / TAU)}`] },
            { value: Math.sqrt((2 * back - G) / l) / TAU, why: "You left out the ½. The average of y² is only half of A².", mistake: "lost-factor", work: [`ω² A²/L − g = ${num(2 * back - G)}`] },
          ],
          typed: { unit: "per second", hint: "It works like a spring: acceleration = −(number) × lean. The root of that number gives the radians per second." },
          solution: [`ω = 2π × ${f} = ${num(w)}, and ω A = ${num(w * a, 4)} m/s.`, `ω² A²/(2 L) = ${num(w * a, 4)}² / ${2 * l} = ${num(back, 4)} m/s². Gravity takes away 9.8, which leaves ${num(back - G, 4)}.`, `The acceleration of the lean is −${num((back - G) / l, 4)} × lean, like a mass on a spring.`, `√${num((back - G) / l, 4)} = ${num(slow * TAU, 4)} radians per second. Divide by 2π and that's ${num(slow)} swings.`],
          sense: `That's much slower than the ${f} shakes, which is why we could look at just the average.`,
          proof: () => { const k = -average(w, a, l) / l; return 1 / (4 * moving({ x: 1 }, (b) => [-k * b.x, 0], (b) => b.x <= 0, 1e-4).t); },
        };
      }
      const lean = r.pick([0.05, 0.1, 0.2]), W = round(w * w * a), top = lean * (1 + a / l), low = lean * (1 - a / l), value = top * (W - G) - low * (W + G);
      return {
        question: `A stick of ${L} cm leans by ${lean} radians on average. Its foot shakes ${A} cm up and ${A} cm down, so fast that its greatest acceleration is ${num(W)} m/s². With the foot at the top the stick leans more by the fraction A/L, and at the bottom less by the same amount. The push across the stick is the lean times the pull. By how much is the push back at the top larger than the push away at the bottom, in m/s²?`,
        right: { value, why: `Top: ${num(top, 5)} × (${num(W)} − 9.8) = ${num(top * (W - G), 4)} back. Bottom: ${num(low, 5)} × (${num(W)} + 9.8) = ${num(low * (W + G), 4)} away.` },
        wrong: [
          { value: 2 * G * lean, why: "You had the stick lean the same both times. Then only gravity is left, and it would tip the stick over.", mistake: "equal-means-cancel", work: [`${lean} × (${num(W)} + 9.8) − ${lean} × (${num(W)} − 9.8) = ${num(2 * G * lean)}`] },
          { value: (top - low) * W, why: "You left out gravity. At the top it works against the push back, and at the bottom it helps tip the stick over.", mistake: "one-change", work: [`(${num(top, 5)} − ${num(low, 5)}) × ${num(W)} = ${num((top - low) * W)}`] },
          { value: top * (W - G), why: "That's the push back at the top. You still have to subtract the push away at the bottom.", mistake: "stopped-early", work: [`${num(top, 5)} × ${num(W - G, 5)} = ${num(top * (W - G), 4)}`] },
        ],
        typed: { unit: "m/s²", hint: "At the top the pull is upside down and equals the greatest acceleration minus g. At the bottom it's the greatest acceleration plus g." },
        solution: [`A/L = ${A}/${L} = ${num(a / l, 4)}. So at the top the stick leans by ${lean} × ${num(1 + a / l, 5)} = ${num(top, 5)}, and at the bottom by ${lean} × ${num(1 - a / l, 5)} = ${num(low, 5)}.`, `At the top the foot is slowing down at ${num(W)} m/s², so things riding on it fall upward: ${num(W)} − 9.8 = ${num(W - G, 5)}.`, `At the bottom gravity and the shaking add: ${num(W)} + 9.8 = ${num(W + G, 5)}.`, `Back: ${num(top, 5)} × ${num(W - G, 5)} = ${num(top * (W - G), 4)}. Away: ${num(low, 5)} × ${num(W + G, 5)} = ${num(low * (W + G), 4)}.`, `The push back wins by ${num(value)} m/s².`],
        sense: "The two pushes are nearly equal, and the small difference in the lean decides. That small difference is all that holds the stick up.",
        proof: () => 2 * lean * ((a / l) * W - G),
      };
    },
  },
  {
    id: "crossed-fields", name: "Drift across two fields",
    spot: "An electric and a magnetic field act at the same time, at right angles to each other. It could be a speed filter, a drift, arches, or a way to find out what a particle is made of.",
    teach: [
      "Think of a low on a weather map. The air wants to run straight into it. But the Earth is turning, and that bends every wind to the side, more so if it blows faster. So the air ends up running around the low, along the lines of equal pressure, instead of into it. A charge in crossed fields does the same thing. E is the slope, B does the bending, and the charge drifts across the slope.",
      "How fast does it drift? There's one speed at which the two pushes cancel: q v B = q E, so v = E/B. With 500 volts per meter and 0.002 tesla that's 250 km/s. The charge q is on both sides, so it cancels, sign and all, and the mass was never in there. So electrons and protons drift the same way, equally fast.",
      "A charge that starts at some other speed makes circles on top of this drift. If it starts from rest you get arches. It stands still for an instant at the foot of each one, and at the top it moves at twice E/B. One loop takes 2π m/(q B). Multiply that by E/B and you know how far the charge moves on in each loop.",
    ],
    see: {
      demo: { plot: "crossdrift" },
      guess: "An electron starts at rest in 500 volts per meter and 2 thousandths of a tesla. The steady drift is 250 km/s. How far does it get in one loop of 17.9 ns? Next, start it at 250 km/s. And what do you think it will do if you start it at 600 km/s?",
      saw: "In one loop it moves 0.45 cm along, stops for an instant, and goes on. If you start it at 250 km/s, it follows the straight line. At 600 km/s it gets ahead of the line at first, and then for part of each loop it runs backward, at up to 100 km/s. The average drift is always the same.",
    },
    plan: [
      "The drift speed is v = E/B, in volts per meter and tesla. There's no charge in it and no mass.",
      "At any other speed, the push left over on each coulomb is E − v B.",
      "The rest of the motion is a circle at the speed v − E/B, and one loop takes 2π m/(q B).",
      "To find q/m, get the speed from E/B first. Then turn E off and use R = m v/(q B).",
    ],
    say: {
      ask: "Plus and minus charges are pushed in opposite directions. So why do they drift the same way in crossed fields?",
      points: ["Each force by itself does reverse with the sign", "They balance at the speed E/B, whatever the charge", "At this speed neither kind feels any force", "On top of that they only make circles, in opposite directions"],
      model: "At the speed E/B, across both fields, the electric force and the magnetic one are equal and opposite. If I change the sign of the charge, both of them reverse, so they still cancel. That means the speed at which nothing pushes is the same for plus and minus, and so is its direction. Anything else they do is a circle on top of that steady drift. The two kinds just go around their circles in opposite directions.",
    },
    step: "The speed at which nothing pushes",
    before: { lesson: "fields-in-motion", what: "how electric and magnetic fields change for someone who's moving along" },
    make: (r, level): Made | null => {
      const B = r.pick([0.002, 0.004, 0.005, 0.01, 0.02, 0.04, 0.05, 0.08, 0.1]), kms = r.pick([50, 100, 150, 200, 250, 300, 400, 500, 600, 800]), E = kms * 1000 * B, show = (n: number) => `${num(n)} volts per meter`;
      if (E < 100 || E > 50000) return null;
      if (level === 1) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const heavy = r.pick([["a proton", 1836], ["a helium nucleus", 7294], ["an atom of sodium that is missing one electron", 41900]] as const), other = r.pick(["electron", "muon with a negative charge"] as const), opposite = `In opposite directions, each at ${kms} km/s`, same = `In the same direction, both at ${kms} km/s`, light = `In the same direction, the ${other === "electron" ? "electron" : "muon"} much faster because it's so light`, straight = "They don't drift, they just circle in one place";
          return {
            question: `${other === "electron" ? "An electron" : "A muon with a negative charge"} and ${heavy[0]} are in the same crossed fields, E = ${show(E)} and B = ${B} tesla. How do they drift?`,
            right: { text: same, value: same, why: `The drift is E/B = ${num(E)} / ${B} = ${num(kms * 1000)} m/s. There's no charge or mass in it.` },
            wrong: [
              { text: opposite, value: opposite, why: "You're right that each push reverses with the sign. But both of them do, so they cancel at the same speed.", mistake: "sign-decides" },
              { text: light, value: light, why: "The mass decides how big the loops are and how long they take. But it isn't in E/B.", mistake: "mass-decides" },
              { text: straight, value: straight, why: "With B alone they would. But E carries the whole circle along, at right angles to itself.", mistake: "one-change" },
            ],
            solution: ["Look for the speed at which nothing pushes: q v B = q E.", "The q is on both sides, so it cancels along with its sign. The mass isn't in there at all.", `So both drift at E/B = ${num(E)} / ${B} = ${num(kms * 1000)} m/s, in the same direction.`],
            sense: "In hot gas in space, whole clouds of plus and minus drift along together like this, and no current flows.",
            // Let both of them really go through three loops, and look how far they have come.
            proof: () => { const drift = (q: number) => { const b = moving({}, (k) => [q * k.vy, q * (1 - k.vx)], (k) => k.t >= 3 * TAU, 0.002); return b.x / b.t; }, [one, two] = [drift(-1), drift(0.4)]; return one * two < 0 ? opposite : Math.abs(one / two - 1) < 0.35 ? same : light; },
          };
        }
        if (kind === 1) return {
          question: `A speed filter has crossed fields of ${show(E)} and ${B} tesla. Only particles of one speed go straight through. What speed is that, in km/s?`,
          right: { value: kms, why: `The two pushes cancel at v = E/B = ${num(E)} / ${B} = ${num(kms * 1000)} m/s.` },
          wrong: [
            { value: kms * 1000, why: "That's in meters per second. The question asks for kilometers per second.", mistake: "units-slip", work: [`${num(E)} / ${B} = ${num(kms * 1000)} m/s`] },
            { value: E * B, why: "You multiplied. But in a stronger magnetic field even a slower particle gets enough push, so B goes on the bottom.", mistake: "upside-down", work: [`${num(E)} × ${B} = ${num(E * B)}`] },
            { value: (E * B) / 1000, why: "You multiplied by the field and then changed the unit. The speed is E/B.", mistake: "upside-down", work: [`${num(E)} × ${B} / 1,000 = ${num((E * B) / 1000)}`] },
          ],
          typed: { unit: "km/s", hint: "They feel no force if q v B = q E." },
          solution: ["The electric push is q E and the magnetic push is q v B, and they point in opposite directions.", `They cancel at v = E/B = ${num(E)} / ${B} = ${num(kms * 1000)} m/s, or ${kms} km/s.`],
          sense: "The magnetic field bends the faster ones away and the electric field bends the slower ones, so both miss the hole.",
          proof: () => solve((v) => v * 1000 * B - E, 0, 1e5),
        };
        const findE = r.chance(0.5), value = findE ? E : B * 1000;
        return {
          question: findE ? `You want particles at ${kms} km/s to fly straight through crossed fields. The magnetic field is ${B} tesla. How strong does the electric field have to be, in volts per meter?` : `You want particles at ${kms} km/s to fly straight through crossed fields. The electric field is ${show(E)}. How strong does the magnetic field have to be, in thousandths of a tesla?`,
          right: { value, why: findE ? `E = v B = ${num(kms * 1000)} × ${B} = ${num(E)} V/m.` : `B = E/v = ${num(E)} / ${num(kms * 1000)} = ${B} tesla.` },
          wrong: [
            { value: findE ? E / 1000 : B * 1e6, why: "You put in the speed in km/s. The formula needs m/s.", mistake: "units-slip", work: [findE ? `${kms} × ${B} = ${num(E / 1000)}` : `${num(E)} / ${kms} = ${num(E / kms)} T, or ${num((E * 1000) / kms)} thousandths`] },
            { value: findE ? (kms * 1000) / B : (kms * 1000) / E, why: "You had the fraction upside down. The two pushes are equal when E = v B.", mistake: "upside-down", work: [findE ? `${num(kms * 1000)} / ${B} = ${num((kms * 1000) / B)}` : `${num(kms * 1000)} / ${num(E)} = ${num((kms * 1000) / E)}`] },
          ],
          typed: { unit: findE ? "V/m" : "thousandths of a tesla", hint: "The pushes cancel if q E = q v B." },
          solution: ["To fly straight, a particle must feel no force: q E = q v B, so E = v B.", findE ? `E = ${num(kms * 1000)} × ${B} = ${num(E)} V/m.` : `B = E/v = ${num(E)} / ${num(kms * 1000)} = ${B} tesla, or ${num(B * 1000)} thousandths.`],
          sense: findE ? `For plates 1 cm apart that takes ${num(E / 100)} ${E === 100 ? "volt" : "volts"}.` : "For comparison, a small refrigerator magnet has some 5 thousandths of a tesla close to it.",
          proof: () => (findE ? solve((e) => e - kms * 1000 * B, 0, 1e7) : 1000 * solve((b) => kms * 1000 * b - E, 0, 10)),
        };
      }
      const [who, m, unit, scale] = r.pick([["a proton", 1.67e-27, "cm", 100], ["an electron", 9.11e-31, "mm", 1000]] as const), T = (TAU * m) / (Q * B), drift = kms * 1000;
      if (level === 2) {
        if (r.chance(0.45)) {
          const v = r.pick([50, 100, 150, 200, 300, 350, 400, 450, 600, 700, 900, 1000]), value = E - v * 1000 * B;
          if (v === kms || Math.abs(value) < 10) return null;
          return {
            question: `In a speed filter with ${show(E)} and ${B} tesla, the magnetic push points against the electric one. A proton comes in at ${v} km/s. How large is the push that's left over, for each coulomb of charge? Count the direction of the electric push as plus.`,
            right: { value, why: `The electric push is ${num(E)}, and the magnetic one ${num(v * 1000)} × ${B} = ${num(v * 1000 * B)}. The difference is ${num(value)} newtons per coulomb.` },
            wrong: [
              { value: -value, why: `This proton is ${v > kms ? "faster than the filter wants, so the magnetic push wins" : "slower than the filter wants, so the electric push wins"}.`, mistake: "sign-decides", work: [`${num(v * 1000 * B)} − ${num(E)} = ${num(-value)}`] },
              { value: E + v * 1000 * B, why: "The two pushes point in opposite directions, so you have to subtract one from the other.", mistake: "sign-decides", work: [`${num(E)} + ${num(v * 1000 * B)} = ${num(E + v * 1000 * B)}`] },
              { value: E, why: "That's just the electric push. The proton is moving, so the magnetic field pushes it too.", mistake: "one-change" },
            ],
            typed: { unit: "N/C", hint: "For each coulomb, the electric field pushes with E and the magnetic one with v B." },
            solution: [`The electric field pushes each coulomb with ${num(E)} N.`, `The magnetic field pushes it with v B = ${num(v * 1000)} × ${B} = ${num(v * 1000 * B)} N, the other way.`, `That leaves ${num(E)} − ${num(v * 1000 * B)} = ${num(value)} N for each coulomb.`],
            sense: `The filter lets ${kms} km/s through. This proton is ${v > kms ? "faster, so it goes off to the side of the magnetic push" : "slower, so it goes off to the side of the electric push"}.`,
            proof: () => B * (kms - v) * 1000,
          };
        }
        const top = r.chance(0.35), step = drift * T * scale;
        if (!top && (step > 500 || step < 0.05)) return null;
        return {
          question: `${capital(who)} starts at rest in crossed fields, E = ${show(E)} and B = ${B} tesla. It hops along in arches. ${top ? "How fast is it at the top of an arch, in km/s?" : `How far is it from one stop to the next, in ${unit}? The mass is ${num(m)} kg, and the charge is 1.6 × 10⁻¹⁹ C.`}`,
          right: { value: top ? 2 * kms : step, why: top ? `The drift is E/B = ${kms} km/s. At the top the circle adds the same speed again.` : `The drift is E/B = ${num(drift)} m/s, and one loop takes 2π m/(q B) = ${num(T)} s.` },
          wrong: top ? [
            { value: kms, why: "That's the drift, which is the average. The charge stands still at the foot, so at the top it has to be faster than average.", mistake: "stopped-early", work: [`${num(E)} / ${B} = ${num(drift)} m/s`] },
            { value: 0, why: "That's at the foot of the arch, where the drift and the circle cancel. At the top they point the same way.", mistake: "swapped-sides", work: [`${kms} − ${kms} = 0`] },
          ] : [
            { value: step / TAU, why: "You left out the 2π in the time for one loop.", mistake: "units-slip", work: [`m/(q B) = ${num(T / TAU)} s`] },
            { value: 2 * step, why: "You used the speed at the top of the arch. On average it moves at only half of that, the drift speed.", mistake: "swapped-sides", work: [`2 × ${num(drift)} × ${num(T)} = ${num((2 * step) / scale)} m`] },
            { value: step / scale, why: `That's in meters. The question asks for ${unit}.`, mistake: "units-slip", work: [`${num(drift)} × ${num(T)} = ${num(step / scale)} m`] },
          ],
          typed: { unit: top ? "km/s" : unit, hint: top ? "Ride along at the drift speed. How fast is the circle you see, and which way does the charge move at the top?" : "One arch is one loop. How long does a loop take, and how far does the drift carry the charge in that time?" },
          solution: top ? [`The drift is E/B = ${num(E)} / ${B} = ${num(drift)} m/s = ${kms} km/s.`, "Ride along at this speed. From there, the charge starts out backward at the same speed and goes around in a circle.", `At the foot the two cancel, and it stands still. At the top both point forward: ${kms} + ${kms} = ${num(2 * kms)} km/s.`] : [`Drift: E/B = ${num(E)} / ${B} = ${num(drift)} m/s.`, `One loop: 2π m/(q B) = 2π × ${num(m)} / (1.6 × 10⁻¹⁹ × ${B}) = ${num(T)} s.`, `On average it moves at the drift speed: ${num(drift)} × ${num(T)} = ${num(step / scale)} m, or ${num(step)} ${unit}.`],
          sense: top ? "It's the same with a wheel, where the point at the top moves twice as fast as the car." : who === "a proton" ? "An electron would make arches 1,830 times smaller, at the same drift speed." : "A proton would make arches 1,830 times larger, at the same drift speed.",
          proof: () => { const w = (Q * B) / m, e = (Q * E) / m; return top ? fly(w, 0, 0, (b) => b.t * w > Math.PI, e).vx / 1000 : fly(w, 0, 0, (b) => b.t * w > TAU, e).x * scale; },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [name, qm] = r.pick([["electrons", 1.756e11], ["protons", 9.58e7], ["nuclei of heavy hydrogen", 4.79e7], ["helium nuclei", 4.82e7], ["neon atoms that lack one electron", 4.82e6]] as const), v = (name === "electrons" ? kms * 50 : kms) * 1000, field = r.pick(name === "electrons" ? [0.0005, 0.001, 0.002] : name.startsWith("neon") ? [0.5, 1] : [0.05, 0.1, 0.2, 0.5]), el = v * field, R = v / (qm * field), shown = Number((R * 100).toPrecision(3)), value = v / (field * (shown / 100)), power = 10 ** Math.floor(Math.log10(value));
        if (R > 0.8 || R < 0.01 || v > 3.1e7) return null;
        return {
          question: `A beam of unknown particles flies straight through crossed fields of ${show(el)} and ${field} tesla. Then you switch off the electric field, and in the magnetic field alone the beam bends in a circle with a radius of ${num(shown)} cm. How large is q/m, in units of ${num(power * 1.0000001).replace(/^1 × /, "")} coulombs per kilogram?`,
          right: { value: value / power, why: `The speed is E/B = ${num(v)} m/s. Then R = m v/(q B) gives q/m = v/(B R) = ${num(value)} C/kg.` },
          wrong: [
            { value: value / power / 100, why: "You put in the radius in centimeters.", mistake: "units-slip", work: [`${num(v)} / (${field} × ${num(shown)}) = ${num(value / 100)}`] },
            { value: el / (field * (shown / 100)) / power, why: "You used E as the speed. The speed is E/B, so B ends up in there twice.", mistake: "one-change", work: [`${num(el)} / (${field} × ${num(shown / 100)}) = ${num(el / (field * (shown / 100)))}`] },
          ],
          typed: { unit: `× ${num(power * 1.0000001).replace(/^1 × /, "")} C/kg`, hint: "There are two steps. What speed goes straight through? Then use R = m v/(q B), solved for q/m." },
          solution: [`The two pushes cancel for this beam, so v = E/B = ${num(el)} / ${field} = ${num(v)} m/s.`, "With only the magnetic field, R = m v/(q B). Solve for q/m = v/(B R).", `q/m = ${num(v)} / (${field} × ${num(shown / 100)}) = ${num(value)} C/kg.`],
          sense: `That fits ${name}. In 1897 J. J. Thomson did this with the rays in his glass tube and got a value about a thousand times that of hydrogen. So the rays were made of something new, the electron.`,
          // Guess q/m, let the particle fly half a circle, and see whether it fits the measured one.
          proof: () => { const width = (x: number) => { const w = x * field; return -fly(w, v, 0, (b) => b.t * w > Math.PI).y; }; return (value / power) * (width(value) / (2 * (shown / 100))); },
        };
      }
      if (kind === 1) {
        const height = ((2 * m * E) / (Q * B * B)) * scale;
        if (height > 500 || height < 0.02) return null;
        return {
          question: `${capital(who)} starts at rest in crossed fields, E = ${show(E)} and B = ${B} tesla. How high are its arches, measured along the electric field, in ${unit}? The mass is ${num(m)} kg, and the charge is 1.6 × 10⁻¹⁹ C.`,
          right: { value: height, why: `At the top it moves at 2 E/B = ${num(2 * drift)} m/s. The electric field has to supply that ½ m v² on the way up, as q E × height.` },
          wrong: [
            { value: height / 2, why: "That's the radius of the circle. From the foot to the top it's the full width, two radii.", mistake: "stopped-early", work: [`m v/(q B) with v = E/B: ${num(height / 2)} ${unit}`] },
            { value: height / 4, why: "You used E/B as the speed at the top. But there the circle adds to the drift, so it's twice as fast.", mistake: "swapped-sides", work: [`½ m (E/B)² / (q E) = ${num(height / 4)} ${unit}`] },
            { value: (height * Math.PI) / 1, why: "That's the distance from one stop to the next. The question asks for the height.", mistake: "swapped-sides", work: [`E/B × 2π m/(q B) = ${num(height * Math.PI)} ${unit}`] },
          ],
          typed: { unit, hint: "The magnetic field does no work. How fast is the charge at the top, and which field gave it that energy?" },
          solution: [`The drift is E/B = ${num(drift)} m/s, and at the top the charge moves at twice that, ${num(2 * drift)} m/s.`, "The magnetic field does no work, so all the energy of motion comes from the electric field: q E × height = ½ m v².", `½ m v² = ½ × ${num(m)} × (${num(2 * drift)})² = ${num(0.5 * m * (2 * drift) ** 2)} J.`, `Height = ${num(0.5 * m * (2 * drift) ** 2)} / (1.6 × 10⁻¹⁹ × ${num(E)}) = ${num(height / scale)} m, or ${num(height)} ${unit}.`],
          sense: "However long the field acts, the charge never gets farther along E than this. That's how a magnetic field can keep a current from crossing a gap.",
          proof: () => { const w = (Q * B) / m; return fly(w, 0, 0, (b) => b.t * w > Math.PI, (Q * E) / m).y * scale; },
        };
      }
      const start = kms * r.pick([0.2, 0.4, 0.5, 1.5, 1.8, 2.4, 2.5, 3, 4]), value = 2 * kms - start;
      if (!Number.isInteger(start) || Math.abs(value) < 10) return null;
      return {
        question: `In crossed fields the drift speed E/B is ${kms} km/s. A charge starts in the direction of the drift, but at ${num(start)} km/s. How fast is it moving along the drift half a loop later? (A minus means backward.)`,
        right: { value, why: `If you ride along with the drift, you see the charge start around a circle at ${num(start)} − ${kms} = ${num(start - kms)} km/s. Half a loop later that has reversed: ${kms} ${start > kms ? "−" : "+"} ${num(Math.abs(start - kms))} = ${num(value)}.` },
        wrong: [
          { value: -start, why: "You had the whole velocity reverse. Only the circle does that, and the drift stays the same all the time.", mistake: "one-change", work: [`${num(start)} reversed: ${num(-start)} km/s`] },
          { value: kms, why: "That's the average over a whole loop. At this moment the circle adds to it or takes away from it.", mistake: "stopped-early", work: ["All charges drift at E/B"] },
          { value: kms + Math.abs(value - kms) * (value > kms ? -1 : 1), why: "That's the speed at the start. After half a loop the motion on the circle points the other way.", mistake: "sign-decides", work: [`${kms} ${start > kms ? "+" : "−"} ${num(Math.abs(start - kms))} = ${num(start)}`] },
        ],
        typed: { unit: "km/s", hint: "Ride along at the drift speed. How fast does the charge move at the start, as you see it? And after half a circle?" },
        solution: [`Ride along at ${kms} km/s. From there you see no electric field, and the charge just goes in a circle.`, `As you see it, it starts at ${num(start)} − ${kms} = ${num(start - kms)} km/s.`, `Half a circle later it has the same speed the other way: ${num(kms - start)} km/s.`, `From the ground you add the drift again: ${kms} ${kms - start < 0 ? "−" : "+"} ${num(Math.abs(kms - start))} = ${num(value)} km/s.`],
        sense: value < 0 ? "It runs backward for part of each loop, because it started at more than twice the drift speed. On average it still drifts forward." : "It never runs backward, because it started at less than twice the drift speed.",
        proof: () => fly(1, start, 0, (b) => b.t > Math.PI, kms).vx,
      };
    },
  },
];

export const coach: LessonCoach = {
  lesson: "charges-in-fields", mistakes, ideas,
  questions: {
    // Two slow protons, one twice as fast. Which gets around first?
    "1nvc7th": {
      idea: "the-circle", level: 1,
      solution: ["The time for one trip is the distance around divided by the speed, 2π R/v.", "The radius is R = m v/(q B), so twice the speed makes the circle twice as big.", "The fast one has twice as far to go, at twice the speed. The two cancel, and both need 2π m/(q B)."],
      sense: "There's no v in the result, so no speed can win. Only near the speed of light does the fast one fall behind.",
      options: [{ mistake: "one-change", work: ["Twice the speed, half the time"] }, { mistake: "one-change", work: ["A smaller circle, a shorter way", "So it's back sooner"] }, null],
    },
    // Carbon-12 and carbon-14 in a mass spectrometer.
    lctws4: {
      idea: "sorting", level: 2,
      solution: ["They have the same energy, so the momentum goes as √m, and so does the radius.", "√(14/12) = 1.080, so carbon-14 has a radius of 50 × 1.080 = 54.0 cm.", "After half a circle an atom lands two radii from the slit. That's 100 cm for the light ones and 108.0 cm for the heavy ones.", "The difference is 8.0 cm."],
      sense: "The masses differ by 17%, and the landing distances by 8%. A square root cuts a small difference about in half.",
      typed: [
        { value: 4, why: "That's the difference of the radii. The atoms land two radii from the slit, so the spots are twice as far apart.", mistake: "stopped-early", work: ["54.0 − 50 = 4.0"] },
        { value: 16.7, why: "You had the radius grow in proportion to the mass. But at the same energy the heavier atoms are slower, so only the root counts.", mistake: "not-in-step", work: ["50 × 14/12 = 58.3", "2 × 8.33 = 16.7"] },
        { value: 108, why: "That's where carbon-14 lands. The question asks how much farther that is than for carbon-12.", mistake: "stopped-early", work: ["2 × 54.0 = 108"] },
        { value: 54, why: "That's the radius for carbon-14. You still have to find both landing spots and take the difference.", mistake: "stopped-early", work: ["50 × 1.080 = 54.0"] },
      ],
    },
    // The two voltages of an electric lens are swapped.
    v531m0: {
      idea: "round-lens", level: 2,
      solution: ["In one half of the gap the electron is pushed inward, and in the other half outward, equally hard.", "What counts is force times time, so the half where it's slow wins.", "If it speeds up, the inward push comes first, while it's still slow. If it slows down, all the pushes reverse. Now the outward one comes first, while it's still fast, and the inward one comes last, when it's slow.", "Either way it's slow in the inward half, so the lens focuses the beam both times."],
      sense: "Two things reverse, the pushes and their order, and the two changes cancel.",
      options: [{ mistake: "sign-decides", work: ["Every push reverses", "So focusing becomes spreading"] }, null, { mistake: "equal-means-cancel", work: ["Inward and outward are equally strong", "So nothing is left"] }],
    },
    // The field of a magnetic lens is doubled.
    "1htiesv": {
      idea: "round-lens", level: 1,
      solution: ["The strength of the lens is 1/f, and it goes as the square of the field.", "Twice the field gives 2² = 4 times the strength.", "Four times the strength means a quarter of the focal length: 8 / 4 = 2 mm."],
      sense: "The field works twice, first to start the electron turning and then to push on that turning. So it counts twice.",
      typed: [
        { value: 4, why: "You had the strength grow in proportion to the field. But it goes as the square.", mistake: "not-in-step", work: ["8 / 2 = 4"] },
        { value: 32, why: "You have the right factor, but a stronger lens has a shorter focal length.", mistake: "upside-down", work: ["8 × 4 = 32"] },
        { value: 16, why: "A stronger field can't make the focal length longer. And the field comes in squared.", mistake: "upside-down", work: ["8 × 2 = 16"] },
      ],
    },
    // Why did microscopes fail to show atoms for so long?
    bu41s5: {
      idea: "two-blurs", level: 1,
      solution: ["The waves are short enough, 0.0025 nm compared with 0.25 nm for an atom.", "But a round lens bends the outer rays too much, and the blur from that grows as the cube of the opening.", "So you have to use a narrow beam. And behind a narrow opening every wave fans out, even a short one.", "Even at the best opening the two together make a blur of about 0.23 nm, as large as an atom."],
      sense: "Without the lens error you could open the lens wide and get a sharp picture. That's exactly what happened when people cured the error.",
      options: [{ mistake: "beside-the-point", work: ["A thing can only show what is larger than itself"] }, { mistake: "beside-the-point", work: ["The picture is blurred, so electrons must get lost on the way"] }, null],
    },
    // The radius of the bend in an X-ray ring.
    "1lyz22a": {
      idea: "the-circle", level: 2,
      solution: ["The energy is far above 0.511 million eV, so energy = p c, and p = q B R.", "In electron volts: energy = 3 × 10⁸ × B × R.", "Solve for R: 3 × 10⁹ / (3 × 10⁸ × 1.2) = 10 / 1.2 = 8.33 m."],
      sense: "In the lesson 1 billion eV in 1 tesla gave 3.3 m. Three times the energy makes that 10 m, and the stronger field brings it down to 8.3 m.",
      typed: [
        { value: 10, why: "That's the radius at 1 tesla. These magnets have 1.2 tesla, so they bend the path more tightly.", mistake: "stopped-early", work: ["3 × 10⁹ / (3 × 10⁸) = 10"] },
        { value: 12, why: "You multiplied by the field. But a stronger field makes the circle smaller.", mistake: "upside-down", work: ["10 × 1.2 = 12"] },
        { value: 0.12, why: "You had the fraction upside down. More energy needs a bigger circle, so the energy goes on top.", mistake: "upside-down", work: ["3 × 10⁸ × 1.2 / (3 × 10⁹) = 0.12"] },
      ],
    },
    // The field drops by 2% if you go out by 1%.
    o41fem: {
      idea: "ring-holds", level: 2,
      solution: ["The field drops by 2% over 1% of the radius, so n = 2.", "In and out, a particle that's 1% too far out needs 1% less force and gets 2% less. That's too little, so it drifts farther out. In numbers, 1 − n = −1.", "Up and down, the lines lean strongly at n = 2 and push strays back to the middle.", "So the beam is held up and down, and lost sideways."],
      sense: "The two always add up to 1, here −1 and 2. What one direction gains, the other loses.",
      options: [{ mistake: "more-is-better", work: ["The field changes a lot, so it holds a lot"] }, null, { mistake: "swapped-sides", work: ["1 − n belongs to up and down", "So that direction is lost"] }],
    },
    // The focal length of a four-pole magnet.
    nfomqp: {
      idea: "squeeze-spread", level: 1,
      solution: ["1/f = q G L/p, so f = (p/q)/(G L).", "G L = 20 × 0.25 = 5 tesla.", "f = 10 / 5 = 2 m."],
      sense: "Check the units: tesla meters divided by tesla leaves meters.",
      typed: [
        { value: 0.5, why: "That's 1/f, the strength. Flip it over.", mistake: "upside-down", work: ["5 / 10 = 0.5"] },
        { value: 50, why: "You multiplied. But a stronger or longer magnet has to give a shorter focal length.", mistake: "upside-down", work: ["10 × 5 = 50"] },
        { value: 0.125, why: "You had the length on top. But a longer magnet bends the path more.", mistake: "upside-down", work: ["10 × 0.25 / 20 = 0.125"] },
        { value: 40, why: "You left out how fast the field grows. Both G and the length make the lens stronger.", mistake: "one-change", work: ["10 / 0.25 = 40"] },
      ],
    },
    // Why do a squeezing and a spreading magnet squeeze in total?
    bqd0wl: {
      idea: "squeeze-spread", level: 1,
      solution: ["The push of these magnets grows with the distance from the center.", "If the squeezing one comes first, the particle is closer to the center when it reaches the spreading one, so it's pushed less there.", "If the spreading one comes first, the particle is farther out when it reaches the squeezing one, so it's pushed more there.", "Either way the squeezing push is stronger."],
      sense: "If you put the two right on top of each other, the reason goes away. Then both catch the particle at the same distance, and they really do cancel.",
      options: [null, { mistake: "equal-means-cancel", work: ["Equal lenses would cancel", "They don't, so one must be weaker"] }, { mistake: "magnet-does-work", work: ["The particles lose energy on the way", "So they're pushed out less"] }],
    },
    // After how many squeezing magnets has a stray made one full swing, with f = d?
    tiybjh: {
      idea: "squeeze-spread", level: 3,
      solution: ["With f = d, d²/f² is 1, so 2 cos μ = 2 − 1 = 1.", "That makes cos μ = ½, and the angle with this cosine is 60°.", "That's how far the swing advances from one squeezing magnet to the next.", "A full swing is 360°, and 360 / 60 = 6 squeezing magnets."],
      sense: "At the limit f = d/2 the angle would be 180°, so one full swing would take two squeezing magnets. Here the lenses are weaker, so it takes longer.",
      typed: [
        { value: 60, why: "That's the angle from one squeezing magnet to the next, in degrees. How many times does it fit into a full swing?", mistake: "stopped-early", work: ["cos μ = ½, so μ = 60"] },
        { value: 12, why: "You counted the spreading magnets too. The angle μ goes from one squeezing magnet to the next.", mistake: "stopped-early", work: ["6 × 2 = 12"] },
        { value: 3, why: "That's half a swing. By then the particle is on the other side of the center.", mistake: "stopped-early", work: ["180 / 60 = 3"] },
      ],
    },
    // How many shakes per second keep a 20 cm stick upright?
    "12zsqme": {
      idea: "shaken-stick", level: 2,
      solution: ["The greatest speed of the foot has to be more than √(2 g L) = √(2 × 9.8 × 0.2) = 1.98 m/s.", "The foot goes 1 cm up and 1 cm down from the middle, so its greatest speed is 2π × (shakes per second) × 0.01 m.", "1.98 / (2π × 0.01) = 31.5 shakes per second."],
      sense: "A computer that followed the full equation found that the stick fell at 30.5 and stood at 32.5.",
      typed: [
        { value: 198, why: "That's ω, in radians per second. One shake is 2π radians.", mistake: "units-slip", work: ["1.98 / 0.01 = 198"] },
        { value: 22.3, why: "You left out the 2 under the root.", mistake: "lost-factor", work: ["√(9.8 × 0.2) = 1.4", "1.4 / (2π × 0.01) = 22.3"] },
        { value: 15.8, why: "You used the whole distance from bottom to top as the size of the swing. It's measured from the middle, so it's 1 cm.", mistake: "swapped-sides", work: ["1.98 / (2π × 0.02) = 15.8"] },
        { value: 1.98, why: "That's the speed the foot has to reach, in m/s. Now find how many shakes per second make it that fast.", mistake: "stopped-early", work: ["√(2 × 9.8 × 0.2) = 1.98"] },
        { value: 315, why: "You put in the length and the shake in different units. Both have to be in meters.", mistake: "units-slip", work: ["√(2 × 9.8 × 20) = 19.8", "19.8 / (2π × 0.01) = 315"] },
      ],
    },
    // Electrons and protons in the same crossed fields.
    "15clxf9": {
      idea: "crossed-fields", level: 1,
      solution: ["The drift is the speed at which nothing pushes: q v B = q E.", "The charge is on both sides, so it cancels along with its sign. That leaves v = E/B for plus and minus.", "The mass never comes in. It only decides how big the loops are and how long they take.", "So both drift in the same direction, equally fast."],
      sense: "If you change the sign of the charge, both forces reverse together. If they canceled before, they still do.",
      options: [{ mistake: "sign-decides", work: ["Opposite charges are pushed in opposite directions", "So they drift in opposite directions"] }, null, { mistake: "mass-decides", work: ["Light things just get thrown around"] }],
    },
    // Which speed passes a filter of 20,000 V/m and 0.05 T?
    nurrn4: {
      idea: "crossed-fields", level: 1,
      solution: ["The electric push is q E and the magnetic one is q v B, and they point against each other.", "They cancel at v = E/B = 20,000 / 0.05 = 400,000 m/s.", "A kilometer has 1,000 meters, so that is 400 km/s."],
      sense: "Slower particles get bent to one side and faster ones to the other. Only these go straight.",
      typed: [
        { value: 400000, why: "That's in meters per second. The question asks for kilometers per second.", mistake: "units-slip", work: ["20,000 / 0.05 = 400,000 m/s"] },
        { value: 1000, why: "You multiplied. But in a stronger magnetic field even a slower particle gets enough push, so B goes on the bottom.", mistake: "upside-down", work: ["20,000 × 0.05 = 1,000"] },
        { value: 1, why: "You multiplied by the field and then changed the unit. The speed is E/B.", mistake: "upside-down", work: ["20,000 × 0.05 = 1,000", "1,000 / 1,000 = 1"] },
      ],
    },
    // Why are the biggest accelerators kilometers around?
    "17debxk": {
      idea: "the-circle", level: 1,
      solution: ["In a magnetic field the radius is p/(q B).", "Very energetic particles have an enormous momentum, so the circle is huge.", "Only a stronger field could make it smaller, and even the best magnets reach only about 8 tesla.", "For 7,000 billion eV that leaves a radius of 2.8 km."],
      sense: "Put in numbers: 7 × 10¹² / (3 × 10⁸ × 8.3) = 2,800 m.",
      options: [null, { mistake: "beside-the-point", work: ["Machines like this are dangerous", "So they need a lot of room"] }, { mistake: "beside-the-point", work: ["After a push, things need a moment to recover"] }],
    },
  },
};
