/** The coach for "Steering charges". */
import { area, moving, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { capital, num, PEOPLE, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "one-change", habit: "part", name: "Followed one thing and missed the other",
    thinking: "You followed one thing that matters here, and that step is right. But something else counts as well, or the same change does a second thing somewhere else. This is easy to miss, because one result already feels like an answer.",
    why: [
      "A runner who is twice as fast needs half the time, if the track stays the same. In a magnetic field the track does not stay the same: twice the speed also makes the circle twice as long. Count only the speed, and the faster one wins. Count both, and it is a draw.",
      "This whole lesson lives on such pairs. A stray needs less force and also gets less. A lens pushes twice, once in and once out. A beam is squeezed and then spread. In each case the answer lies in the comparison of the two.",
    ],
    fix: "Write two lines: what it does here, and what it does there. Put them together only at the end.",
    always: "One effect found? Ask what else counts, then put them together.",
  },
  {
    id: "magnet-does-work", habit: "everyday", name: "Let the magnet change the speed",
    thinking: "A magnet pulls a nail and makes it fast. A strong field pushes hard. So it seems that it must speed a charge up, or that the charge must lose energy in it.",
    why: [
      "The push of a magnetic field on a moving charge is always exactly from the side. Tie a stone to a string and whirl it on smooth ice: the string pulls hard all the time, and the stone gets neither faster nor slower. It only turns.",
      "That is why every accelerator needs electric fields as well. The magnets hold the beam on its way, and only an electric field gives it energy.",
    ],
    fix: "Sort the forces. Electric: along the field, and it can change the speed. Magnetic: sideways, and it only turns.",
    always: "Magnets turn. Only electric fields speed up or slow down.",
  },
  {
    id: "not-in-step", habit: "scaling", name: "Let it grow in step",
    thinking: "Twice as much here, so twice as much there. In R = p/(q B) this works for the momentum, and so the hand does it everywhere: for the mass, for the field of a lens, for the opening of a microscope. Or you felt that a power comes in, and took another one.",
    why: [
      "After the same voltage an atom with 4 times the mass has only 2 times the momentum, because it is also slower. So the mass comes in with a square root. In a magnetic lens the field works twice, once to turn the electron and once to pull it in. So it comes in squared.",
      "Test it with something you know. If the radius grew in step with the mass, carbon-14 and carbon-12 would land twice as far apart as they really do, and every measured age of old wood would be wrong.",
    ],
    fix: "Say how many times the thing works, or write the rule with its square or root. Only then put in the factor.",
    always: "Root, plain, square or cube? Look before you scale.",
  },
  {
    id: "push-along-field", habit: "direction", name: "Pushed it along the field",
    thinking: "Gravity pulls along its field, and an electric field does the same with a charge. So it is natural to expect that a magnetic field pushes along its arrows too, and that a charge in an electric field always ends up where the field points.",
    why: [
      "If magnets pushed along their field, a proton at rest beside a magnet would start to move. It does not. The push needs a motion, and it stands at a right angle both to the motion and to the field.",
      "With both fields at once it gets stranger still. The charge starts along E, but B turns it, and on average it goes across. Look at a weather map: the air does not run straight into a low either. It goes around it, because the turning Earth bends its way.",
    ],
    fix: "Draw two arrows, the motion and the field. The magnetic push is at a right angle to both. Find it with the right hand, and turn it around for a negative charge.",
    always: "Right angle to the motion, right angle to the field.",
  },
  {
    id: "sign-decides", habit: "direction", name: "Lost count of the signs",
    thinking: "A minus turns things around: a negative charge, swapped voltages, a push that points the other way, two arrows taken in the wrong order. You knew that something turns around here. Then one sign got lost, or one was counted where two of them cancel.",
    why: [
      "For a single push one sign is enough. Send an electron and a proton side by side across the same field, and they are pushed to opposite sides. Forget the sign, and your electron goes the way of the proton.",
      "But a result often comes out of two steps, and both of them turn around. Then the changes cancel, as in −3 times −3. In crossed fields both forces change sign with the charge, so the speed at which they balance is the same for plus and minus. In a magnetic lens the turning and the pull that acts on it both change, and what is left still points inward.",
    ],
    fix: "Go step by step and count the sign changes. With one the result turns around, with two it stays.",
    always: "Count how often the sign comes in. Once turns it, twice does not.",
  },
  {
    id: "equal-means-cancel", habit: "adding", name: "Equal and opposite, so nothing is left",
    thinking: "Two pushes are equally strong and point in opposite directions. In a tug of war that means that nothing moves. So the two should cancel here as well, or else one of them must be secretly stronger.",
    why: [
      "Take 100 coins. Pay a quarter of what you have, and then get a quarter of what you have. You end with 93.75 coins and not with 100, because the second quarter is taken of less. Do it the other way around, and it is 93.75 again.",
      "Two pushes cancel only if they act at the same place, for the same time, on the same thing. In a lens one of them lasts longer. In a pair of magnets one of them meets the particle farther out.",
    ],
    fix: "Ask for both pushes: where is the particle then, and how long does the push last? Only if both agree do they cancel.",
    always: "Equal pushes cancel only at the same place and for the same time.",
  },
  {
    id: "more-is-better", habit: "limits", name: "More must be better",
    thinking: "A stronger lens focuses better, a field that changes more holds more, a wider opening lets in more. As long as you are far from a limit all of this is true, so it looks like a rule.",
    why: [
      "Put on much too strong glasses, and you see worse than with none. A lens that is too strong throws the particle past the middle, and a little farther out each time.",
      "In a ring the same change of the field that holds the beam up and down lets it slip away sideways. And a wide opening keeps the blur of the waves small, but lets the errors of the lens in, eight times as much for twice the width.",
    ],
    fix: "Ask what gets worse when you turn it up. Somewhere the two meet, and there is the best place or the limit.",
    always: "Turn it up to the extreme in your mind. What breaks?",
  },
  {
    id: "swapped-sides", habit: "names", name: "Swapped the two of a pair",
    thinking: "Two things come as a pair here, and you took one for the other: in and out for up and down, the blur of the waves for that of the lens, the foot of an arch for its top, half the way for the whole. You know both, but in the question or in the rule they stand close together.",
    why: [
      "Test such a pair with an easy case. In an even field n is 0. Two circles through one point meet again, so sideways there is a push back: 1 − 0 = 1. Up and down nothing brings a stray back, since it keeps climbing on its corkscrew: 0. So n belongs to up and down.",
      "For the blurs shut the opening almost completely. The rays then all go through the best part of the lens, so what is left must be the waves. A narrow opening belongs to the waves, a wide one to the lens.",
    ],
    fix: "Before you use one of a pair, put in 0 or something extreme and see whether it does what you know.",
    always: "Test which is which with the case zero.",
  },
  {
    id: "adds-plainly", habit: "adding", name: "Added plainly what adds up as squares",
    thinking: "Two numbers belong together, so you added them, or took one from the other. With prices, or with steps along one line, this is right.",
    why: [
      "Walk 3 m to the east and 4 m to the north. You are 5 m from where you began, not 7: 3² + 4² = 5². Things that have nothing to do with each other's direction add up like the two short sides of such a triangle.",
      "Two blurs are of this kind, because they seldom push a ray the same way at the same time. And in a ring it is the squares of the swings, 1 − n and n, that make 1 together, not the swings themselves.",
    ],
    fix: "Ask what the rule adds up: the numbers or their squares. For squares: square, add, and take the root at the end.",
    always: "Squares first, then add, then the root.",
  },
  {
    id: "beside-the-point", habit: "cause", name: "Named something beside the point",
    thinking: "The answer sounds sensible and belongs to the subject. It may even be true. But it is not what sets the limit here.",
    why: [
      "Ask what would happen if your reason were gone. Suppose nobody lived near an accelerator: it would still have to be large, because the circle for its particles is large. Suppose the tube of a microscope were perfectly empty: the picture would still be blurred.",
      "A true cause changes the number. In R = p/(q B) stand the momentum and the field, and nothing else. In the blur stand the wavelength, the opening and the error of the lens.",
    ],
    fix: "Find the formula or the law that gives the size of the effect. The cause must appear in it.",
    always: "Take the reason away in your mind. Does the effect go too?",
  },
  {
    id: "mass-decides", habit: "names", name: "Thought that the mass decides",
    thinking: "Heavy things are hard to move, and light ones are blown about. So the mass should always make a difference to how something moves.",
    why: [
      "It makes one where a force has to change a motion. But at the speed E/B the two forces cancel, and nothing has to be moved. In q v B = q E there is no mass at all, and even the charge drops out.",
      "Watch leaves and logs on a calm river. After a while both drift at the speed of the water. The mass decides how long that takes, not how fast the river runs.",
    ],
    fix: "Write down the law and look whether m stands in the result. Often it cancels, or it sets only the size of the loops.",
    always: "Look for m in the result. If it is not there, it does not matter.",
  },
  {
    id: "units-slip", habit: "units", name: "Lost the label on a number",
    thinking: "The number was right, but it carried a small label that got lost: centimeters, millimeters, millions of volts, or turns where radians are meant.",
    why: [
      "In the formulas of this lesson only meters, kilograms, seconds, coulombs and tesla fit together. Put in 50 for 50 cm, and the result is a hundred times off, though all the digits look right.",
      "Turns and radians do the same trick more quietly. One full turn is 2π radians, so whoever mixes the two is off by a factor of about 6.",
    ],
    fix: "Turn every number into meters, seconds and radians before it goes into the formula. Turn back at the end.",
    always: "Meters, seconds, radians first. Then the formula.",
  },
  {
    id: "upside-down", habit: "sums", name: "Put the numbers together the wrong way",
    thinking: "You had the right numbers and multiplied where you should divide, or the other way around. With a rule like R = p/(q B) that has to be solved for another letter, this happens quickly.",
    why: [
      "Make one number huge in your mind. In an enormously strong field the circle must be tiny, so B has to stand below the line. With an enormous momentum the lens can hardly bend the path, so the focal length must be long, and p stands above.",
      "If your answer moves the other way, the fraction is upside down.",
    ],
    fix: "Say it in words before you calculate: more field, smaller circle. More momentum, larger circle, weaker lens.",
    always: "Make one number huge and see if the answer goes the right way.",
  },
  {
    id: "lost-factor", habit: "sums", name: "Left a small number out of the rule",
    thinking: "You had the right idea and the right letters. But a rule also has plain numbers in it, such as the 2 in √(2 g L), the ¼ for the error of a lens or the 0.61 for the waves. They look like trimmings, and one of them got lost.",
    why: [
      "Such a number has a story. The 2 in q/(2 p) is there because half of the inward pull is used up to hold the electron on its way around the axis. Leave it out, and your lens is four times as strong as the real one.",
      "Try your rule on a case you know. In the lesson half a tesla on 5 mm brings electrons from 200,000 volts together after 9 mm. If your rule says 2 mm, something is missing. In the letters alone you would never see it.",
    ],
    fix: "Write down the whole rule before you put numbers in. Then point at each plain number in it and look for it in your sum.",
    always: "Copy the whole rule first, with its plain numbers.",
  },
  {
    id: "slow-formula", habit: "limits", name: "Used the slow formula for a fast particle",
    thinking: "p = m v and energy = ½ m v² have worked all your life, for cars and stones and also for slow protons. Nothing in the formula warns you that it stops being true.",
    why: [
      "With ½ m v² an electron that has gone through a million volts would fly at almost twice the speed of light. Nothing does. Near that speed the momentum keeps growing while the speed hardly does.",
      "A quick test: compare the energy of motion with m c², which is 0.511 MeV for an electron and 938 MeV for a proton. If it is more than a few percent of that, you need energy² = (p c)² + (m c²)².",
    ],
    fix: "Compare the energy with m c² first. Then choose the formula. R = p/(q B) itself is always right, if p is the true momentum.",
    always: "Energy against m c²: only if it is tiny, use the slow formulas.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "Your number is right and you need it. But it is a number from the middle of the way, and it feels like the answer because it took some work.",
    why: [
      "The radius is not yet the place where the particle lands: from the slit to that spot it is two radii. The factor by which something grows is not yet the thing itself. An angle is not yet the number of magnets.",
      "The last sentence of the question names what is wanted, often with its unit. If your number has another name, there is a step to go.",
    ],
    fix: "Give your result a name and a unit. Then read the last sentence of the question once more.",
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
    id: "the-circle", name: "The circle tells the momentum",
    spot: "A charge flies across a magnetic field, and the question is about the size of its circle, the time for a turn, the side to which it is pushed, or how large a ring must be.",
    teach: [
      "Draw two arrows on the disc of a record player, a short one and a long one, both from the middle outward. They turn by the same angle in the same time, though the tip of the long one runs faster. A magnetic field does this with the arrow of the momentum. It turns long arrows and short ones at the same rate, q B/m radians in each second. So slow protons and fast ones all need the same time for a turn: 65.6 billionths of a second in 1 tesla.",
      "How large is the circle? The particle runs on while its arrow turns. In the time of one turn a fast one gets farther, so its circle is larger. Work it out, and you get R = p/(q B). Momentum above the line, field below.",
      "Close to the speed of light something changes. More energy makes the arrow p longer, but the particle hardly gets faster. So the field needs more time to turn it. R = p/(q B) still holds, but the time for a turn grows. In a ring for such particles, energy in electron volts = 3 × 10⁸ × B × R. Magnets have a limit, so for more energy only the ring can grow.",
    ],
    see: {
      demo: { plot: "cyclotron" },
      guess: "At 5 million m/s and 1 tesla the radius is 5.2 cm. You will double the speed and look at 2 tesla. What will the radius be there? And what will happen to the time for one turn?",
      saw: "At 10 million m/s and 2 tesla it is 5.2 cm again: twice the momentum, twice the field. The time for a turn, given for 1 tesla, does not move at all, whatever the speed.",
    },
    plan: [
      "Find the momentum. Slow: m v. Fast: energy² = (p c)² + (m c²)².",
      "Radius: R = p/(q B), with only the part of p that goes across the field.",
      "Time for a turn, if it is slow: 2π m/(q B). The speed does not matter.",
      "Large rings: energy in eV = 3 × 10⁸ × B × R.",
      "Check: more momentum, larger. More field, smaller.",
    ],
    say: {
      ask: "Why can't a cyclotron speed protons up without end, if every turn takes equally long?",
      points: ["Equal times hold only while p = m v", "Near the speed of light more energy brings more momentum but hardly more speed", "The circle gets longer and the proton not much faster, so a turn takes longer", "It falls out of step with the voltage in the gap"],
      model: "Every turn takes equally long only as long as twice the momentum also means twice the speed. Near the speed of light the momentum grows on, and with it the circle, but the speed hardly does. So each turn takes a little longer. The voltage in the gap keeps its old rhythm, and after some turns the proton comes when the push points backward. Then it is slowed down.",
    },
    step: "How large is the circle?",
    before: { lesson: "electromagnetism", what: "why the push of a magnetic field is q v × B, sideways to the motion and to the field" },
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
            right: { text: right, value: right, why: `The push is at a right angle to the motion and to the field. Turn the fingers of your right hand from “${motion}” to “${field}”: the thumb points ${nameOfWay(c)}.${plus ? "" : " For a negative charge take the opposite."}` },
            wrong: [
              { text: back, value: back, why: plus ? "The line is right, but the end of it is not. The fingers turn from the motion to the field, and not the other way." : "This is the push on a positive charge. Here the charge is negative, so it turns around once.", mistake: "sign-decides", work: [plus ? "Field first, then motion" : "Right hand, and no change for the minus sign"] },
              { text: `${capital(field)}, along the field`, value: field, why: "An electric field pushes along its arrows. A magnetic field pushes at a right angle to them.", mistake: "push-along-field" },
              { text: `${capital(motion)}, so it gets faster`, value: motion, why: "The push of a magnetic field has no part along the motion. It only turns the path.", mistake: "magnet-does-work" },
            ],
            solution: ["The push is q v × B. It stands at a right angle to the motion and to the field, so only two ways are left.", `Right hand, fingers from “${motion}” to “${field}”: the thumb points ${nameOfWay(c)}. That is the push on a positive charge.`, plus ? `The charge is positive, so the push goes ${nameOfWay(way)}.` : `The charge is negative, so turn it around: ${nameOfWay(way)}.`],
            sense: "It must not have any part along the motion. Then the speed stays the same, and the path is a circle.",
            // With the arrows written as numbers. The push must stand at a right angle to both, and form a right-handed set with them.
            proof: () => { const found = PLACES.find(([, p]) => { const [d] = [m[0] * (f[1] * p[2] - f[2] * p[1]) - m[1] * (f[0] * p[2] - f[2] * p[0]) + m[2] * (f[0] * p[1] - f[1] * p[0])]; return d === (plus ? 1 : -1); })!; return capital(found[0]); },
          };
        }
        if (kind === 1) {
          const a = r.pick([2, 3, 4, 0.5]), b = r.pick([2, 3, 4, 5]), R = r.pick([3, 4, 6, 8, 12, 15, 24, 30, 60]), value = (R * a) / b, who = r.pick(["A proton", "An electron", "A helium nucleus"]);
          if (a === b) return null;
          return {
            question: `${who} runs on a circle with a radius of ${R} cm, far below the speed of light. Another one has ${TIMES[a]} the speed and flies in a field that is ${TIMES[b]} as strong. How large is the radius of its circle?`,
            right: { value, why: `R = m v/(q B). The speed brings a factor ${a}, the field a factor 1/${b}: ${R} × ${a} / ${b} = ${num(value)} cm.` },
            wrong: [
              { value: R * a, why: "That is what the speed does. The field is stronger as well.", mistake: "one-change", work: [`${R} × ${a} = ${num(R * a)} cm`] },
              { value: R / b, why: "That is what the field does. The speed is different as well.", mistake: "one-change", work: [`${R} / ${b} = ${num(R / b)} cm`] },
              { value: R * a * b, why: "A stronger field bends the path more, so it makes the circle smaller.", mistake: "upside-down", work: [`${R} × ${a} × ${b} = ${num(R * a * b)} cm`] },
            ],
            typed: { unit: "cm", hint: "R = m v/(q B). Which of the two stands above the line, and which below?" },
            solution: ["The radius is R = m v/(q B).", `${capital(TIMES[a])} the speed: the radius is multiplied by ${a}. ${capital(TIMES[b])} the field: it is divided by ${b}.`, `${R} × ${a} / ${b} = ${num(value)} cm.`],
            sense: "Fast means a wide curve, a strong field a tight one.",
            proof: () => { const wide = (w: number, v: number) => fly(w, v, 0, (q) => q.t * w > Math.PI).y / 2; return (R * wide(b, a)) / wide(1, 1); },
          };
        }
        const B = r.pick([0.2, 0.4, 0.5, 0.8, 1.2, 1.5, 1.6, 2]), v = r.pick([1, 2, 3, 4, 5, 6, 8]), k = r.pick([2, 3]), T = 65.6 / B;
        return {
          question: `In a field of 1 tesla a slow proton needs 65.6 ns for a turn. How long does it take a proton with ${v * k} million m/s in a field of ${B} tesla? (At this speed it still counts as slow.)`,
          right: { value: T, why: `T = 2π m/(q B). The speed does not matter, and the field stands below the line: 65.6 / ${B} = ${num(T)} ns.` },
          wrong: [
            { value: 65.6 * B, why: `You multiplied by the field. A ${B > 1 ? "stronger field turns the proton more quickly, so it needs less time" : "weaker field turns the proton more slowly, so it needs more time"}.`, mistake: "upside-down", work: [`65.6 × ${B} = ${num(65.6 * B)} ns`] },
            { value: T / (v * k), why: "You let the fast proton be around sooner. But its circle is larger by the same factor.", mistake: "one-change", work: [`65.6 / ${B} / ${v * k} = ${num(T / (v * k))} ns`] },
            { value: 65.6, why: "It is true that the speed does not matter. But the field does.", mistake: "one-change", work: ["The time is the same for all: 65.6 ns"] },
          ],
          typed: { unit: "ns", hint: "T = 2π m/(q B). Which of the numbers in the question does not appear in it?" },
          solution: ["T = 2π m/(q B). The speed is not in it, for a faster proton also has a longer way.", `The field is ${B} times as strong, and it stands below the line: 65.6 / ${B} = ${num(T)} ns.`],
          sense: `In one millionth of a second it goes around ${num(1000 / T, 2)} times.`,
          proof: () => { const w = (Q * B) / PROTON, turn = fly(w, v * k * 1e6, 0, (b) => b.t * w > 4 && b.vy <= 0); return turn.t / 1e-9; },
        };
      }
      if (level === 2) {
        if (r.chance(0.5)) {
          const v = r.pick([1, 1.5, 2, 3, 4, 5, 6, 8, 10]), B = r.pick([0.2, 0.3, 0.4, 0.5, 0.8, 1.2, 1.5, 1.8]), [who, m, q, text] = r.pick([["A proton", 1.67, 1, "It weighs 1.67 × 10⁻²⁷ kg and has a charge of 1.6 × 10⁻¹⁹ C"], ["A helium nucleus", 6.64, 2, "It weighs 6.64 × 10⁻²⁷ kg and has two charges of 1.6 × 10⁻¹⁹ C"], ["A nucleus of heavy hydrogen", 3.34, 1, "It weighs 3.34 × 10⁻²⁷ kg and has a charge of 1.6 × 10⁻¹⁹ C"]] as const), R = (m * v) / (1.6 * q * B);
          return {
            question: `${who} flies at ${v} million m/s across a field of ${B} tesla. ${text}. How large is the radius of its circle, in cm?`,
            right: { value: R, why: `R = m v/(q B) = ${m} × 10⁻²⁷ × ${v} × 10⁶ / (${num(1.6 * q)} × 10⁻¹⁹ × ${B}) = ${num(R / 100)} m.` },
            wrong: [
              // With two charges both slips lead to the same number. The forgotten charge is the likelier one.
              q === 2
                ? { value: 2 * R, why: "The nucleus has two charges, so the field pushes it twice as hard.", mistake: "one-change", work: [`${m} × 10⁻²⁷ × ${v} × 10⁶ / (1.6 × 10⁻¹⁹ × ${B}) = ${num((2 * R) / 100)} m`] }
                : { value: 2 * R, why: "That is the width of the whole circle. The radius is half of it.", mistake: "swapped-sides", work: [`2 × ${num(R)} = ${num(2 * R)} cm`] },
              { value: R / 100, why: `That is in meters. In centimeters the number is a hundred times larger.`, mistake: "units-slip", work: [`${num(R / 100)} m`] },
              { value: R * B * B, why: "The field stood above the line. But a stronger field makes a smaller circle.", mistake: "upside-down", work: [`${m} × 10⁻²⁷ × ${v} × 10⁶ × ${B} / (${num(1.6 * q)} × 10⁻¹⁹) = ${num((R * B * B) / 100)} m`] },
            ],
            typed: { unit: "cm", hint: "R = m v/(q B). Take meters, kilograms, coulombs and tesla, and change to centimeters at the end." },
            solution: [`Compare v with the speed of light: ${v} million against 300 million m/s. So p = m v will do.`, `p = ${m} × 10⁻²⁷ × ${v} × 10⁶ = ${num(m * v * 1e-21)} kg·m/s.`, `q B = ${num(1.6 * q)} × 10⁻¹⁹ × ${B} = ${num(1.6e-19 * q * B)}.`, `R = ${num(m * v * 1e-21)} / (${num(1.6e-19 * q * B)}) = ${num(R / 100)} m, or ${num(R)} cm.`],
            sense: "The lesson had 5.2 cm for a proton with 5 million m/s in 1 tesla. Compare the factors, and it fits.",
            proof: () => { const w = (Q * q * B) / (m * 1e-27); return -50 * fly(w, v * 1e6, 0, (b) => b.t * w > Math.PI).y; },
          };
        }
        const E = r.pick([0.5, 1, 1.5, 2, 2.4, 2.75, 3.5, 4, 5, 6, 8, 10, 12]), B = r.pick([0.4, 0.5, 0.8, 1.2, 1.4, 1.5, 1.8]), findE = r.chance(0.35), R = (E * 10) / (3 * B), short = Number(R.toPrecision(3));
        if (findE) return {
          question: `Electrons fly in a ring whose bending magnets have ${B} tesla. In them the path has a radius of ${num(short)} m. How much energy does each electron have, in billions of electron volts?`,
          right: { value: 0.3 * B * short, why: `Energy in eV = 3 × 10⁸ × ${B} × ${num(short)} = ${num(0.3 * B * short)} × 10⁹.` },
          wrong: [
            { value: (0.3 * short) / B, why: "The field stands above the line here. A stronger field can hold more energy on the same circle.", mistake: "upside-down", work: [`0.3 × ${num(short)} / ${B} = ${num((0.3 * short) / B)}`] },
            { value: 0.3 * B * short * TAU, why: "You took the way around the ring, 2π R. The rule has the radius itself.", mistake: "swapped-sides", work: [`0.3 × ${B} × 2π × ${num(short)} = ${num(0.3 * B * short * TAU)}`] },
            { value: B * short, why: "That is the momentum divided by the charge, in tesla meters. Times 0.3 it is the energy in billions of electron volts.", mistake: "stopped-early", work: [`${B} × ${num(short)} = ${num(B * short)}`] },
          ],
          typed: { unit: "billion eV", hint: "Energy in electron volts = 3 × 10⁸ × B × R." },
          solution: ["These electrons fly at nearly the speed of light, so their energy is p c.", "With p = q B R that is q c B R in joules. In electron volts the q drops out: 3 × 10⁸ × B × R.", `3 × 10⁸ × ${B} × ${num(short)} = ${num(3e8 * B * short)} eV, that is ${num(0.3 * B * short)} billion.`],
          sense: "The m c² of an electron is 0.0005 billion eV. That is tiny here, so it was right to leave it out.",
          proof: () => { const p = 1.6e-19 * B * short, mc2 = 0.511e6 * 1.6e-19; return Math.sqrt((p * C) ** 2 + mc2 ** 2) / 1.6e-19 / 1e9; },
        };
        return {
          question: `A ring is to hold electrons with ${E} billion electron volts. Its bending magnets have ${B} tesla. How large is the radius of the bend?`,
          right: { value: R, why: `R = energy / (3 × 10⁸ × B) = ${num(E)} × 10⁹ / (3 × 10⁸ × ${B}) = ${num(R)} m.` },
          wrong: [
            { value: R * B * B, why: "The field stood above the line. A stronger field needs a smaller circle.", mistake: "upside-down", work: [`${num(E)} × 10⁹ × ${B} / (3 × 10⁸) = ${num(R * B * B)} m`] },
            { value: R * B, why: "That is the radius at 1 tesla. The field still has to go in.", mistake: "stopped-early", work: [`${num(E)} × 10⁹ / (3 × 10⁸) = ${num(R * B)} m`] },
            { value: (Math.sqrt(2 * 0.511e6 * E * 1e9) / (3e8 * B)), why: "You used the energy ½ m v². For electrons of this kind the energy is p c, since they fly at nearly the speed of light.", mistake: "slow-formula", work: [`p c = √(2 × 0.511 × 10⁶ × ${num(E)} × 10⁹) = ${num(Math.sqrt(2 * 0.511e6 * E * 1e9))} eV`] },
          ],
          typed: { unit: "m", hint: "Energy in electron volts = 3 × 10⁸ × B × R. Solve for R." },
          solution: ["The energy is far above the 0.511 million eV of an electron at rest, so energy = p c.", "With p = q B R: energy in electron volts = 3 × 10⁸ × B × R.", `R = ${num(E)} × 10⁹ / (3 × 10⁸ × ${B}) = ${num(R)} m.`],
          sense: "The whole ring is much larger around, because there are straight pieces between the magnets.",
          proof: () => { const pc = Math.sqrt((E * 1e9) ** 2 - 0.511e6 ** 2), p = (pc * Q) / C; return p / (Q * B); },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const K = r.pick([3, 5, 8, 10, 15, 20, 25, 30, 40, 50]), late = r.pick([["half a turn", 0.5], ["a quarter of a turn", 0.25]] as const), share = K / 938, N = late[1] / share;
        return {
          question: `A cyclotron works in the rhythm of slow protons. A proton now has ${K} million eV of energy of motion. (Its m c² is 938 million eV.) After how many turns with this energy is it late by ${late[0]}?`,
          right: { value: N, why: `Its energy is ${num(share * 100)}% more than at rest, so each turn takes ${num(share * 100)}% longer. ${late[1]} / ${num(share)} = ${num(N)} turns.` },
          wrong: [
            { value: 1 / share, why: `Then it would be late by a whole turn. The question asks for ${late[0]}.`, mistake: "stopped-early", work: [`1 / ${num(share)} = ${num(1 / share)}`] },
            { value: late[1] * 938, why: `The energy of the proton has not gone in yet. Divide by the ${K} as well: the more energy, the sooner it falls out of step.`, mistake: "stopped-early", work: [`${late[1]} × 938 = ${num(late[1] * 938)}`] },
          ],
          typed: { unit: "turns", hint: "The time for a turn goes as p/v, and that is the whole energy divided by c². By how many percent has the whole energy grown?" },
          solution: ["The time for a turn is 2π R/v, and R = p/(q B). So it goes as p/v.", "And p/v is the whole energy divided by c². So a turn takes longer in step with the whole energy.", `The energy has grown from 938 to ${938 + K}. That is a share of ${K}/938 = ${num(share)}.`, `In each turn it falls back by ${num(share)} of a turn. For ${late[1]} it needs ${late[1]} / ${num(share)} = ${num(N)} turns.`],
          sense: late[1] === 0.5 ? "Late by half a turn means that the push in the gap now slows it down." : "Late by a quarter means that it crosses the gap when there is no voltage. From then on it loses energy.",
          // From the true speed and the true circle.
          proof: () => { const turn = (k: number) => { const g = 1 + k / 938, v = Math.sqrt(1 - 1 / g ** 2), radius = g * v; return (TAU * radius) / v; }; return late[1] / (turn(K) / turn(0.001) - 1); },
        };
      }
      if (kind === 1) {
        const [name, mc2, Ks] = r.pick([["A proton", 938, [200, 250, 400, 800, 1000, 2000]], ["An electron", 0.511, [0.2, 0.3, 0.5, 0.8, 1, 1.5, 2, 3]]] as const), K = r.pick(Ks), B = r.pick([0.1, 0.2, 0.5, 0.8, 1.2, 1.5, 2]), pc = Math.sqrt(K * K + 2 * K * mc2), R = pc / (300 * B), cm = name === "An electron", unit = cm ? 100 : 1;
        return {
          question: `${name} has ${num(K)} million eV of energy of motion, and its m c² is ${mc2} million eV. It flies across a field of ${B} tesla. How large is the radius of its circle?`,
          right: { value: R * unit, why: `The whole energy is ${num(K + mc2, 4)}, so p c = √(${num(K + mc2, 4)}² − ${mc2}²) = ${num(pc)} million eV. And R = p c/(3 × 10⁸ × B).` },
          wrong: [
            { value: (Math.sqrt(2 * K * mc2) / (300 * B)) * unit, why: `You used ½ m v². With ${num(K)} against ${mc2} million eV that is not good enough any more.`, mistake: "slow-formula", work: [`p c = √(2 × ${num(K)} × ${mc2}) = ${num(Math.sqrt(2 * K * mc2))} million eV`] },
            { value: ((K + mc2) / (300 * B)) * unit, why: "You set the whole energy equal to p c. That is right only if the energy is many times m c².", mistake: "slow-formula", work: [`p c = ${num(K)} + ${mc2} = ${num(K + mc2, 4)} million eV`] },
            { value: (K / (300 * B)) * unit, why: "The energy of motion is not p c. You need the square of the whole energy minus the square of m c².", mistake: "stopped-early", work: [`${num(K)} × 10⁶ / (3 × 10⁸ × ${B}) = ${num(K / (300 * B))} m`] },
          ],
          typed: { unit: cm ? "cm" : "m", hint: "First the momentum: energy² = (p c)² + (m c²)². With p c in eV, R = p c/(3 × 10⁸ × B)." },
          solution: [`Compare the energy of motion with m c²: ${num(K)} against ${mc2}. It is not tiny, so p = m v fails here.`, `The whole energy is ${num(K)} + ${mc2} = ${num(K + mc2, 4)} million eV.`, `(p c)² = ${num(K + mc2, 4)}² − ${mc2}², so p c = ${num(pc)} million eV.`, `R = p/(q B) holds at any speed. With p c in eV: R = ${num(pc)} × 10⁶ / (3 × 10⁸ × ${B}) = ${num(R)} m${cm ? `, or ${num(R * 100)} cm` : ""}.`],
          sense: cm ? "Such electrons come out of radioactive atoms, and magnets on a table can sort them." : "Hospitals send protons of up to 250 million eV into tumors. The magnets that steer them are taller than a person.",
          // From the speed: γ from the energy, then m γ v.
          proof: () => { const g = 1 + K / mc2, beta = Math.sqrt(1 - 1 / g ** 2), m = (mc2 * 1e6 * Q) / C ** 2; return ((m * g * beta * C) / (Q * B)) * unit; },
        };
      }
      const [a, b, c] = r.pick(TRIPLES), v = r.pick([1, 2, 3, 4, 5, 6]), B = r.pick([0.1, 0.2, 0.4, 0.5, 0.8, 1]), along = (v * b) / c, across = (v * a) / c, T = 65.6 / B, step = (along * 1e6 * T * 1e-9) * 100;
      return {
        question: `A proton flies at ${v} million m/s into a field of ${B} tesla. Its path is slanted: ${a} parts of ${c} of its velocity point across the field, ${b} parts of ${c} along it. How far forward along the field does it get in one turn of its corkscrew? In 1 tesla a turn takes 65.6 ns.`,
        right: { value: step, why: `A turn takes 65.6 / ${B} = ${num(T)} ns, and along the field it moves at ${num(along)} million m/s. That makes ${num(step)} cm.` },
        wrong: [
          { value: v * T * 0.1, why: "You took the whole speed. Only the part along the field carries it forward.", mistake: "one-change", work: [`${v} × 10⁶ × ${num(T)} × 10⁻⁹ = ${num(v * T * 0.001)} m`] },
          { value: across * T * 0.1, why: "You took the part across the field. That one makes the circle. The part along it carries the proton forward.", mistake: "swapped-sides", work: [`${num(across)} × 10⁶ × ${num(T)} × 10⁻⁹ = ${num(across * T * 0.001)} m`] },
          { value: along * 65.6 * B * 0.1, why: "The field stands below the line: in a weaker field a turn takes longer, not shorter.", mistake: "upside-down", work: [`65.6 × ${B} = ${num(65.6 * B)} ns`] },
        ],
        typed: { unit: "cm", hint: "Two questions: how long does a turn take, and how fast does it move along the field?" },
        solution: ["Cut the velocity in two. The part across is turned in a circle, the part along the field feels no push and stays.", `One turn takes 65.6 / ${B} = ${num(T)} ns. The speed does not matter for this.`, `Along the field: ${v} × ${b}/${c} = ${num(along)} million m/s.`, `In one turn it gets ${num(along)} × 10⁶ × ${num(T)} × 10⁻⁹ = ${num(step / 100)} m forward, or ${num(step)} cm.`],
        sense: `The corkscrew is ${num((2 * 1.04375 * across) / B)} cm wide. Protons and electrons wind along the field lines of the Earth like this, and light up the polar sky.`,
        proof: () => { const w = (Q * B) / PROTON, turn = fly(w, across * 1e6, 0, (q) => q.t * w > 4 && q.vy <= 0); return along * 1e6 * turn.t * 100; },
      };
    },
  },
  {
    id: "sorting", name: "Sorting by half a circle",
    spot: "Particles enter through a slit, go through half a circle, and the question is where they land, how far apart two kinds are, or how sharp the spots are.",
    teach: [
      "Push an empty shopping cart and a full one, equally hard and along the same 5 meters. Both get the same energy, force times distance. But the full one is slower, so you push it for a longer time, and it ends up with more momentum. With 4 times the mass it has half the speed and twice the momentum. So the momentum goes as the square root of the mass.",
      "A voltage does the same with atoms: equal energy for all, more momentum for the heavy ones. Then the magnet turns each into a circle of radius p/(q B). The atom comes back to the plate after half a circle, and that is two radii from the slit. So heavy ones land farther out, by the root of the mass.",
      "And if an atom starts a little slanted, by an angle α? It lands at 2 R cos α. For 5° that is only 0.4 percent less, on whichever side it started. So a beam that opens a little still makes a narrow spot. That is why half a circle is the right place for the plate.",
    ],
    see: {
      demo: { plot: "halfturn" },
      guess: "Two kinds land 2 cm apart, and the beam opens by 5° to each side. How wide do you think each spot is? Now open the beam to 10°. Will the spots be twice as wide?",
      saw: "At 5° each spot is only 0.38 cm wide, and at 10° it is 1.52 cm: four times as wide, not twice. At 12° it is 2.19 cm, wider than the 2 cm between the spots, and the two kinds run into each other.",
    },
    plan: [
      "Which is equal for all: the energy (same voltage) or the momentum?",
      "Same energy: p goes as √m, and so does R.",
      "Radius from R = p/(q B), landing place at 2 R from the slit.",
      "For two kinds take the difference of the two landing places.",
      "For a slanted start multiply by cos α.",
    ],
    say: {
      ask: "Two kinds of atoms get exactly the same energy. Why can a magnet still tell them apart?",
      points: ["The magnet looks at the momentum, not at the energy", "At the same energy the heavier one is slower but has more momentum", "The momentum goes as the square root of the mass", "More momentum means a larger circle"],
      model: "Because a magnet does not ask for the energy. The size of the circle depends on the momentum. After the same voltage a heavy atom is slower than a light one, but its momentum is larger, by the square root of the masses. So it runs on a larger circle and lands farther from the slit. Same energy, different momentum, different place.",
    },
    step: "Weighing atoms",
    before: { lesson: "electric-energy", what: "what a voltage is: the energy that each coulomb gets" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const [n, root] = r.pick([[4, 2], [9, 3], [16, 4], [2.25, 1.5], [6.25, 2.5], [1.44, 1.2], [1.21, 1.1]] as const), R = r.pick([10, 12, 15, 20, 25, 30, 40]), land = r.chance(0.5), heavyFirst = r.chance(0.3), value = (land ? 2 : 1) * (heavyFirst ? R / root : R * root), plain = (land ? 2 : 1) * (heavyFirst ? R / n : R * n);
        return {
          question: `Two kinds of atoms, each lacking one electron, go through the same voltage and into the same magnetic field. ${heavyFirst ? `The heavier kind runs on a circle with a radius of ${R} cm. The lighter kind has ${n} times less mass.` : `The lighter kind runs on a circle with a radius of ${R} cm. The heavier kind has ${n} times the mass.`} ${land ? `How far from the slit does the ${heavyFirst ? "lighter" : "heavier"} kind land, after half a circle?` : `How large is the radius of the ${heavyFirst ? "lighter" : "heavier"} kind?`}`,
          right: { value, why: `At the same energy R goes as the square root of the mass, and √${n} = ${root}.${land ? " The landing place is two radii from the slit." : ""}` },
          wrong: [
            { value: plain, why: `You let the radius go in step with the mass. But at the same energy the heavier atom is also slower, so only the root counts.`, mistake: "not-in-step", work: [`${land ? "2 × " : ""}${R} ${heavyFirst ? "/" : "×"} ${n} = ${num(plain)} cm`] },
            { value: land ? value / 2 : value * 2, why: land ? "That is the radius. From the slit to the landing place it is the whole width of the circle." : "That is where it lands. The question asks for the radius, which is half of it.", mistake: land ? "stopped-early" : "swapped-sides", work: [`${R} ${heavyFirst ? "/" : "×"} ${root} = ${num(heavyFirst ? R / root : R * root)} cm${land ? "" : ", times 2"}`] },
            { value: (land ? 2 : 1) * (heavyFirst ? R * root : R / root), why: "More mass means more momentum and a larger circle, not a smaller one.", mistake: "upside-down", work: [`${land ? "2 × " : ""}${R} ${heavyFirst ? "×" : "/"} ${root} = ${num((land ? 2 : 1) * (heavyFirst ? R * root : R / root))} cm`] },
          ],
          typed: { unit: "cm", hint: `Same energy: p = √(2 m × energy). What does ${n} times the mass do under the root?` },
          solution: ["The same voltage gives both the same energy. And p = √(2 m × energy).", `${n} times the mass means √${n} = ${root} times the momentum, and so ${root} times the radius.`, `The ${heavyFirst ? "lighter" : "heavier"} kind has the radius ${R} ${heavyFirst ? "/" : "×"} ${root} = ${num(heavyFirst ? R / root : R * root)} cm.${land ? ` It lands two radii away: ${num(value)} cm.` : ""}`],
          sense: "Real atoms of one element differ by a few percent in mass, so their spots lie much closer together.",
          // Really speed both up with the same push over the same length, then let them turn.
          proof: () => { const end = (m: number) => { const b = moving({}, () => [1 / m, 0], (q) => q.x >= 1, 0.0005); return m * b.vx; }; return (land ? 2 : 1) * R * (heavyFirst ? end(1) / end(n) : end(n) / end(1)); },
        };
      }
      if (level === 2) {
        const [name, m1, m2] = r.pick(TWINS);
        if (r.chance(0.6)) {
          const R = r.pick([20, 25, 30, 40, 50, 60, 80]), f = Math.sqrt(m2 / m1), value = 2 * R * (f - 1);
          return {
            question: `Two kinds of ${name} atoms have ${m1} and ${m2} units of mass. Each lacks one electron, and all go through the same voltage. In the magnet the lighter kind makes a circle of radius ${R} cm. How far apart are the two spots on the plate?`,
            right: { value, why: `The heavier circle has ${R} × √(${m2}/${m1}) = ${num(R * f, 4)} cm. That is ${num(R * (f - 1))} cm more, and the spots lie two radii from the slit.` },
            wrong: [
              { value: value / 2, why: "That is the difference of the radii. The spots lie at 2 R, so they are twice as far apart.", mistake: "stopped-early", work: [`${num(R * f, 5)} − ${R} = ${num(R * (f - 1))} cm`] },
              { value: 2 * R * (m2 / m1 - 1), why: "You left out the square root. At the same energy the heavier atoms are also slower.", mistake: "not-in-step", work: [`2 × ${R} × (${m2}/${m1} − 1) = ${num(2 * R * (m2 / m1 - 1))} cm`] },
              { value: 2 * R * f, why: "That is where the heavier kind lands. The question asks how far the two are apart.", mistake: "stopped-early", work: [`2 × ${num(R * f, 4)} = ${num(2 * R * f, 4)} cm`] },
            ],
            typed: { unit: "cm", hint: "The radius goes as the square root of the mass. The landing place is 2 R from the slit." },
            solution: ["Same voltage, same energy, so the radius goes as the square root of the mass.", `√(${m2}/${m1}) = ${num(f, 5)}, so the heavier circle has ${R} × ${num(f, 5)} = ${num(R * f, 5)} cm.`, `The lighter ones land at 2 × ${R} = ${2 * R} cm, the heavier ones at 2 × ${num(R * f, 5)} = ${num(2 * R * f, 5)} cm.`, `The difference is ${num(value)} cm.`],
            sense: `The masses differ by ${num(100 * (m2 / m1 - 1), 2)}%, the places by about half of that. That is what a square root does with small changes.`,
            // With real numbers all the way: 2,000 volts, then the field that gives the lighter kind its radius.
            proof: () => { const u = 1.66e-27, p = (m: number) => { const v = solve((x) => 0.5 * m * u * x * x - Q * 2000, 0, 1e7); return m * u * v; }, B = p(m1) / (Q * (R / 100)); return 200 * (p(m2) / (Q * B) - R / 100); },
          };
        }
        const V = r.pick([500, 1000, 2000, 3000, 5000]), B = r.pick([0.05, 0.08, 0.1, 0.2, 0.25]), m = r.pick([m1, m2]), kg = m * 1.66, p = Math.sqrt(2 * kg * 1e-27 * Q * V), R = (100 * p) / (Q * B);
        if (R > 200) return null;
        return {
          question: `${capital(name)} atoms with ${m} units of mass, ${num(kg)} × 10⁻²⁷ kg, each lack one electron. They go through ${num(V)} volts and then into a field of ${B} tesla. How far from the slit do they land, after half a circle?`,
          right: { value: 2 * R, why: `p = √(2 m q V) = ${num(p, 4)} kg·m/s, so R = p/(q B) = ${num(R, 4)} cm, and they land at twice that.` },
          wrong: [
            { value: R, why: "That is the radius. After half a circle the atom is two radii away from the slit.", mistake: "stopped-early", work: [`${num(p, 4)} / (1.6 × 10⁻¹⁹ × ${B}) = ${num(R / 100, 4)} m`] },
            { value: 2 * R * Math.SQRT1_2, why: "The energy is ½ m v², so p² is 2 m × energy. The 2 was lost.", mistake: "lost-factor", work: [`p = √(m q V) = ${num(p * Math.SQRT1_2)}`] },
            { value: (2 * R) / 100, why: "That is in meters. The box asks for centimeters.", mistake: "units-slip", work: [`2 × ${num(R / 100, 4)} = ${num((2 * R) / 100)} m`] },
          ],
          typed: { unit: "cm", hint: "First the energy, charge times voltage. Then p = √(2 m × energy), then R = p/(q B), and then 2 R." },
          solution: [`Energy = 1.6 × 10⁻¹⁹ × ${num(V)} = ${num(Q * V)} J.`, `p = √(2 × ${num(kg)} × 10⁻²⁷ × ${num(Q * V)}) = ${num(p, 4)} kg·m/s.`, `R = p/(q B) = ${num(p, 4)} / (1.6 × 10⁻¹⁹ × ${B}) = ${num(R / 100, 4)} m.`, `They land at 2 R = ${num((2 * R) / 100)} m, or ${num(2 * R)} cm.`],
          sense: `They fly at ${num(p / (kg * 1e-27) / 1000)} km/s, far below the speed of light. So ½ m v² is good enough.`,
          proof: () => { const v = solve((x) => 0.5 * kg * 1e-27 * x * x - Q * V, 0, 1e7), w = (Q * B) / (kg * 1e-27); return -100 * fly(w, v, 0, (b) => b.t * w > Math.PI).y; },
        };
      }
      const kind = r.int(0, 2), [name, m1, m2] = r.pick(TWINS);
      if (kind === 0) {
        const f = Math.sqrt(m2 / m1), open = (Math.acos(1 / f) * 180) / Math.PI, plain = (Math.acos(m1 / m2) * 180) / Math.PI, R = r.pick([20, 30, 40, 50, 60]);
        if (f > 1.09) return null;
        return {
          question: `A mass spectrometer is to separate ${name} with ${m1} and ${m2} units of mass. The lighter kind has a radius of ${R} cm. The beam opens by an angle α to each side, so each spot is drawn out toward the slit, down to 2 R cos α. At which α do the two spots just touch?`,
          right: { value: open, why: `The heavier circle is larger by the factor √(${m2}/${m1}) = ${num(f, 4)}. Its spot reaches down to ${num(f, 4)} × cos α, and that is just 1 at α = ${num(open)}°.` },
          wrong: [
            { value: ((f - 1) * 180) / Math.PI, why: "You let the spot grow in step with the angle. Near 0 the cosine is flat, so a small slant does very little.", mistake: "not-in-step", work: [`α = ${num(f, 5)} − 1 = ${num(f - 1)} radians`] },
            { value: plain, why: "You left out the square root of the masses, so the spots seemed to be farther apart than they are.", mistake: "not-in-step", work: [`cos α = ${m1}/${m2} = ${num(m1 / m2)}`] },
            { value: (open * Math.PI) / 180, why: "That is the angle in radians. The question asks for degrees.", mistake: "units-slip", work: [`α = ${num((open * Math.PI) / 180)} radians`] },
          ],
          typed: { unit: "°", hint: "Where does the spot of the lighter kind end? Where does the spot of the heavier kind begin?" },
          solution: [`Take 2 R of the lighter kind as 1. Its spot ends there, and the rest of it lies closer to the slit.`, `The heavier kind has the radius √(${m2}/${m1}) = ${num(f, 5)} times as large. Its spot begins with the most slanted ones, at ${num(f, 5)} × cos α.`, `The two touch when ${num(f, 5)} × cos α = 1, so cos α = ${num(1 / f, 4)}.`, `That is α = ${num(open)}°. How large R is does not matter.`],
          sense: `So a beam may open by many degrees, though the masses differ by only ${num(100 * (m2 / m1 - 1), 2)}%. That is the gift of the half circle.`,
          // Send out slanted particles and see where their circles cut the plate.
          proof: () => solve((deg) => 2 - Math.sqrt(m2 / m1) * lands(deg), 0, 60),
        };
      }
      if (kind === 1) {
        const m = r.pick([12, 14, 16, 20, 24, 28, 32, 40, 56]), R = r.pick([20, 24, 30, 36, 40, 45, 50, 60]), z = r.pick([2, 3]), value = 2 * R * Math.sqrt(1 / z);
        return {
          question: `In a mass spectrometer atoms with ${m} units of mass that lack one electron run on a circle with a radius of ${R} cm. Some atoms of the same kind lack ${z === 2 ? "two" : "three"} electrons. They go through the same voltage and the same field. How far from the slit do they land?`,
          right: { value, why: `They get ${z} times the energy, so √${z} times the momentum. The field pushes them ${z} times as hard. So the radius is ${num(Math.sqrt(z))}/${z} = ${num(Math.sqrt(1 / z))} of ${R} cm.` },
          wrong: [
            { value: (2 * R) / z, why: `You counted the stronger push of the field. But the voltage has also given them ${z} times the energy.`, mistake: "one-change", work: [`2 × ${R} / ${z} = ${num((2 * R) / z)} cm`] },
            { value: 2 * R * Math.sqrt(z), why: "You counted the larger momentum. But the field also pushes them harder.", mistake: "one-change", work: [`2 × ${R} × √${z} = ${num(2 * R * Math.sqrt(z))} cm`] },
            { value: value / 2, why: "That is the radius. They land two radii from the slit.", mistake: "stopped-early", work: [`${R} / √${z} = ${num(value / 2)} cm`] },
            { value: 2 * R, why: "The mass is the same, but the charge comes in as well, and even twice: in the voltage and in the field.", mistake: "one-change", work: [`Same mass, same place: ${2 * R} cm`] },
          ],
          typed: { unit: "cm", hint: "The charge q comes in at two places: in the energy, q × voltage, and in the radius, p/(q B)." },
          solution: [`The energy is q × voltage. ${z} times the charge gives ${z} times the energy.`, `p = √(2 m × energy), so the momentum is √${z} = ${num(Math.sqrt(z))} times as large.`, `R = p/(q B), and q is ${z} times as large there. So the radius is multiplied by √${z}/${z} = ${num(Math.sqrt(1 / z))}.`, `They land at 2 × ${R} × ${num(Math.sqrt(1 / z))} = ${num(value)} cm.`],
          sense: `An atom that lacks ${z} electrons lands where one with ${num(m / z)} units of mass and one missing electron would land. The people at these machines have to watch out for such ghosts.`,
          proof: () => { const land = (q: number) => { const v = moving({}, () => [q, 0], (b) => b.x >= 1, 0.0005).vx, w = q; return -fly(w, v, 0, (b) => b.t * w > Math.PI).y; }; return (2 * R * land(z)) / land(1); },
        };
      }
      const a = r.pick([4, 5, 6, 8, 10, 12, 15]), R = r.pick([20, 25, 30, 40, 50, 60, 80]), cos = Math.cos((a * Math.PI) / 180), width = 20 * R * (1 - cos), wide = r.pick([2, 3]);
      if (a * wide > 30) return null;
      const value = 20 * R * (1 - Math.cos((a * wide * Math.PI) / 180));
      return {
        question: `All particles in a beam have the same momentum and run on circles with a radius of ${R} cm. The beam opens by ${a}° to each side, and after half a circle the spot on the plate is ${num(width)} mm wide. Now the opening is made ${wide} times as wide, ${a * wide}° to each side. How wide is the spot then?`,
        right: { value, why: `The spot is 2 R (1 − cos α) wide: 2 × ${R * 10} mm × (1 − ${num(Math.cos((a * wide * Math.PI) / 180), 5)}) = ${num(value)} mm.` },
        wrong: [
          { value: width * wide, why: `You let the spot grow in step with the angle. Near 0 the cosine falls like a parabola: ${wide} times the angle gives about ${wide * wide} times the spot.`, mistake: "not-in-step", work: [`${num(width)} × ${wide} = ${num(width * wide)} mm`] },
          { value: width, why: "The half circle gathers a slanted beam well, but not perfectly. The more slant, the more it misses.", mistake: "more-is-better", work: ["The magnet brings them all together again"] },
          { value: value / 2, why: "You took one radius. The particles land at 2 R cos α.", mistake: "stopped-early", work: [`${R * 10} × (1 − ${num(Math.cos((a * wide * Math.PI) / 180), 5)}) = ${num(value / 2)} mm`] },
        ],
        typed: { unit: "mm", hint: "Straight ahead lands at 2 R, the most slanted start at 2 R cos α. The spot is what lies between." },
        solution: [`Straight ahead lands at 2 R = ${2 * R} cm. That is the far edge of the spot.`, `The most slanted start lands at ${2 * R} × cos ${a * wide}° = ${num(2 * R * Math.cos((a * wide * Math.PI) / 180), 5)} cm, on whichever side it started.`, `The difference is ${num(value / 10)} cm, or ${num(value)} mm.`],
        sense: `${wide} times the opening lets in more particles, but the spot is about ${wide * wide} times as wide. So one always looks for the best opening.`,
        proof: () => 10 * R * (2 - lands(a * wide)),
      };
    },
  },
  {
    id: "round-lens", name: "Why a round lens always gathers",
    spot: "A lens made of voltage or of a coil: whether it gathers or spreads, how strong it is, and what becomes of its focal length when field, length or speed change.",
    teach: [
      "A puck slides over smooth ice between two children with straws. The first one blows it to the left for one meter, the second one to the right for one meter, equally hard. If the puck speeds up on the way, it is slow with the first and quick with the second. So the first has more time and wins. If it slows down, the second one wins. An electric lens works like this, and it is always the inward push that meets the electron while it is slow.",
      "A magnetic lens works in two steps with the same field. At the mouth of the coil the field sets the electron going around the axis. Inside, the same field acts on this turning and pulls it inward. Twice the field gives twice the turning, and pulls twice as hard on it: four times the strength. Turn the current around, and both steps turn around, so the pull is still inward.",
      "In letters: 1/f = (q/(2 p))² × (sum of B² × length). A large 1/f means a strong lens and a short f. The momentum stands below, squared, since a fast particle is harder to turn and is through sooner. All is squared here. So there is no minus sign that could make it spread.",
    ],
    plan: [
      "Voltage lens: which push comes while the electron is slow? That one wins.",
      "Coil: 1/f = (q/(2 p))² × (sum of B² × length).",
      "For a change, find what happens to 1/f first, and then turn it over for f.",
      "If the field changes along the way, square each piece first and add then.",
      "Check: stronger field, shorter f. Faster electrons, longer f.",
    ],
    say: {
      ask: "Turn the current in a magnetic lens around, and all forces turn around. Why does it still gather the beam?",
      points: ["The lens works in two steps", "First the field sets the electron turning around the axis", "Then the field acts on this turning", "Both steps change their sign, and two changes cancel"],
      model: "Because the field works twice. At the mouth of the coil it makes the electron turn around the axis. With the current the other way it turns the other way. Inside, the field acts on this turning. Now both the field and the turning have changed their direction, and two changes cancel. So the pull is inward as before. You also see it in the formula: only the square of B is in it.",
    },
    step: "How strong it is",
    before: { lesson: "lenses", what: "what the focal length of a lens is, and why a short one means a strong lens" },
    make: (r, level): Made | null => {
      const F = (B2L: number, p: number) => 1 / ((Q / (2 * p)) ** 2 * B2L);
      if (level === 1) {
        if (r.chance(0.35)) {
          const slowFirst = r.chance(0.5), a = r.pick([2, 4, 5, 8, 10]), b = r.pick([12, 16, 20, 25, 40]), push = r.pick([20, 40, 80, 200]), length = 1, inward = push * length * (1 / a - 1 / b);
          return {
            question: `An electric lens pushes an electron inward on 1 cm of its way and outward on another 1 cm, both times with a force of ${push} units. ${slowFirst ? `It is speeded up: it takes the inward part at a speed of ${a} and the outward part at ${b}.` : `It is slowed down: it takes the outward part first, at a speed of ${b}, and then the inward part at ${a}.`} How much inward momentum is left at the end? (Force times time, and time is length over speed.)`,
            right: { value: inward, why: `Inward ${push} / ${a} = ${num(push / a)}, outward ${push} / ${b} = ${num(push / b)}. What is left is ${num(inward)}, inward.` },
            wrong: [
              { value: 0, why: "The pushes are equally strong, but they do not last equally long. In the slow part there is more time.", mistake: "equal-means-cancel", work: [`${push} − ${push} = 0`] },
              { value: push / a, why: "That is only the inward part. The outward push takes some of it away again.", mistake: "one-change", work: [`${push} / ${a} = ${num(push / a)}`] },
              { value: push / a + push / b, why: "The two pushes point in opposite directions, so the second one has to be taken away.", mistake: "sign-decides", work: [`${num(push / a)} + ${num(push / b)} = ${num(push / a + push / b)}`] },
            ],
            typed: { unit: "units", hint: "Momentum is force times time. How long does each part take?" },
            solution: [`The inward part takes 1 / ${a} units of time, the outward part 1 / ${b}.`, `Inward momentum: ${push} / ${a} = ${num(push / a, 4)}. Outward: ${push} / ${b} = ${num(push / b, 4)}.`, `Left over: ${num(push / a, 4)} − ${num(push / b, 4)} = ${num(inward)}, inward.`],
            sense: slowFirst ? "Swap the voltages, and the order turns around together with the pushes. It still comes out inward." : "Even when the electron is slowed down, the inward part is the slow one. So the lens gathers either way.",
            proof: () => { let p = 0; for (let i = 0; i < 1000; i++) p += (push * (1 / a)) / 1000 - (push * (1 / b)) / 1000; return p; },
          };
        }
        const k = r.pick([2, 3, 4, 5, 0.5]), f = r.pick([2, 3, 4, 5, 6, 8, 9, 10, 12, 16, 18, 20, 24, 36, 40]), thing = r.pick(["field", "momentum"] as const), value = thing === "field" ? f / (k * k) : f * k * k;
        return {
          question: `A magnetic lens has a focal length of ${f} mm. ${thing === "field" ? `Now its field is made ${TIMES[k]} as strong everywhere.` : `Now the electrons that fly through it get ${TIMES[k]} the momentum.`} How large is the focal length then?`,
          right: { value, why: `1/f goes with the square of ${thing === "field" ? "the field" : "1/p"}. So f is ${thing === "field" ? `divided by ${num(k * k)}` : `multiplied by ${num(k * k)}`}.` },
          wrong: [
            { value: thing === "field" ? f / k : f * k, why: thing === "field" ? "The field works twice: it sets the electron turning, and then it pulls on the turning. So it counts squared." : "The momentum counts twice: a fast electron is harder to bend and has less time in the field. So it comes in squared.", mistake: "not-in-step", work: [`${f} ${thing === "field" ? "/" : "×"} ${k} = ${num(thing === "field" ? f / k : f * k)} mm`] },
            { value: thing === "field" ? f * k * k : f / (k * k), why: thing === "field" ? "A stronger field makes a stronger lens, and that means a shorter focal length." : "Faster electrons are harder to bend, so they meet farther away.", mistake: "upside-down", work: [`${f} ${thing === "field" ? "×" : "/"} ${num(k * k)} = ${num(thing === "field" ? f * k * k : f / (k * k))} mm`] },
            { value: k * k, why: "That is the factor. Now use it on the old focal length.", mistake: "stopped-early", work: [`${k}² = ${num(k * k)}`] },
          ],
          typed: { unit: "mm", hint: "1/f = (q/(2 p))² × (sum of B² × length). What happens to 1/f, and what then to f?" },
          solution: ["The strength is 1/f = (q/(2 p))² × (sum of B² × length).", thing === "field" ? `${capital(TIMES[k])} the field multiplies 1/f by ${k}² = ${num(k * k)}.` : `The momentum stands below, squared. ${capital(TIMES[k])} the momentum divides 1/f by ${k}² = ${num(k * k)}.`, `So f is ${thing === "field" ? "divided" : "multiplied"} by ${num(k * k)}: ${f} ${thing === "field" ? "/" : "×"} ${num(k * k)} = ${num(value)} mm.`],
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
            question: `A magnetic lens is to have a focal length of ${f} mm for electrons with a momentum of ${p} × 10⁻²² kg·m/s. Its field fills ${L} mm of the axis. How strong must the field be?`,
            right: { value: B, why: `B² = 1/(f × length × (q/(2 p))²) = ${num(B * B)}, and the root is ${num(B)} tesla.` },
            wrong: [
              { value: B * B, why: "That is B². The field comes into the formula squared, so take the root.", mistake: "stopped-early", work: [`1 / (${f / 1000} × ${L / 1000} × ${num(a * a)}) = ${num(B * B)}`] },
              { value: B / 2, why: "The 2 in q/(2 p) was lost.", mistake: "lost-factor", work: [`q/p = ${num(2 * a)}`] },
              { value: B / Math.sqrt(1000), why: "One of the two lengths went in as millimeters. Both have to be in meters.", mistake: "units-slip" },
            ],
            typed: { unit: "T", hint: "1/f = (q/(2 p))² × B² × length. Solve for B², with both lengths in meters. Then take the root." },
            solution: [`q/(2 p) = 1.6 × 10⁻¹⁹ / (2 × ${p} × 10⁻²²) = ${num(a)}, and its square is ${num(a * a)}.`, `1/f = 1 / ${f / 1000} = ${num(1000 / f)} per meter.`, `B² = ${num(1000 / f)} / (${num(a * a)} × ${L / 1000}) = ${num(B * B)}.`, `B = √${num(B * B)} = ${num(B)} tesla.`],
            sense: "Iron can carry about 2 tesla, so this can be built. For half the focal length you would need 1.4 times the field.",
            proof: () => solve((b) => (Q * b) ** 2 * (L * 1e-3) * (f * 1e-3) - 4 * P * P, 0, 20),
          };
        }
        const B = r.pick([0.3, 0.4, 0.5, 0.6, 0.8, 1]), f = F(B * B * L * 1e-3, P) * 1000;
        if (f < 4 * L * 0.5 || f > 60) return null;
        return {
          question: `In a microscope electrons from ${num(kV * 1000)} volts have a momentum of ${p} × 10⁻²² kg·m/s. A magnetic lens has a field of ${B} tesla on ${L} mm of the axis. What is its focal length, in mm?`,
          right: { value: f, why: `1/f = (q/(2 p))² × B² × length = ${num(a)}² × ${num(B * B)} × ${L / 1000} = ${num(1000 / f)} per meter.` },
          wrong: [
            { value: f * B, why: "The field has to be squared. It sets the electron turning, and then it pulls on the turning.", mistake: "not-in-step", work: [`1/f = ${num(a)}² × ${B} × ${L / 1000} = ${num(1000 / (f * B))}`] },
            { value: f / 4, why: "The 2 in q/(2 p) was lost. Half of the inward pull is used up to hold the electron on its way around the axis.", mistake: "lost-factor", work: [`1/f = (q/p)² × ${num(B * B)} × ${L / 1000} = ${num(4000 / f)}`] },
            { value: 1000 / f, why: "That is 1/f, the strength in “per meter”. Turn it over to get the focal length.", mistake: "stopped-early", work: [`1/f = ${num(1000 / f)}`] },
          ],
          typed: { unit: "mm", hint: "First q/(2 p), then its square, then times B² × length with the length in meters. At the end turn it over." },
          solution: [`q/(2 p) = 1.6 × 10⁻¹⁹ / (2 × ${p} × 10⁻²²) = ${num(a)}.`, `Its square is ${num(a * a)}.`, `B² × length = ${B}² × ${L / 1000} = ${num((B * B * L) / 1000)}.`, `1/f = ${num(a * a)} × ${num((B * B * L) / 1000)} = ${num(1000 / f)} per meter.`, `f = 1 / ${num(1000 / f)} = ${num(f / 1000)} m, or ${num(f)} mm.`],
          sense: "The electrons fly at more than half the speed of light, and still a few millimeters of field are enough to bring them together.",
          // Follow a ray through the lens in thin slices and see where its lean brings it to the axis.
          proof: () => { let lean = 0; const n = 2000; for (let i = 0; i < n; i++) { const u = (Q * B) / 2, inward = u * B * Q - u * u; lean -= (inward / (P * P)) * ((L * 1e-3) / n); } return -1000 / lean; },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const B1 = r.pick([0.2, 0.3, 0.4]), B2 = r.pick([0.6, 0.8, 1]), l1 = r.pick([1, 2, 3]), l2 = r.pick([1, 2, 3, 4]), sum = 2 * B1 * B1 * l1 + B2 * B2 * l2, whole = 2 * l1 + l2, mean = (2 * B1 * l1 + B2 * l2) / whole, f = F(sum * 1e-3, P) * 1000;
        if (f < 3) return null;
        return {
          question: `The field of a magnetic lens rises and falls along the axis: ${B1} tesla on the first ${l1} mm, ${B2} tesla on the next ${l2} mm, and ${B1} tesla on the last ${l1} mm. The electrons have a momentum of ${p} × 10⁻²² kg·m/s. What is the focal length, in mm?`,
          right: { value: f, why: `Square each piece and add: 2 × ${B1}² × ${l1} + ${B2}² × ${l2} = ${num(sum)} T² mm. Times (q/(2 p))² that gives 1/f = ${num(1000 / f)} per meter.` },
          wrong: [
            { value: F(mean * mean * whole * 1e-3, P) * 1000, why: "You averaged the field first and squared then. But the strong piece counts for more than its share, so square first.", mistake: "not-in-step", work: [`average field ${num(mean)} T on ${whole} mm`, `1/f = ${num(a)}² × ${num(mean * mean)} × ${whole / 1000}`] },
            { value: F(B2 * B2 * l2 * 1e-3, P) * 1000, why: "You took only the strongest piece. The other two bend the path as well.", mistake: "one-change", work: [`${B2}² × ${l2} = ${num(B2 * B2 * l2)} T² mm`] },
            { value: F(B2 * B2 * whole * 1e-3, P) * 1000, why: `The ${B2} tesla act only on ${l2} mm. On the rest of the way the field is weaker.`, mistake: "one-change", work: [`${B2}² × ${whole} = ${num(B2 * B2 * whole)} T² mm`] },
          ],
          typed: { unit: "mm", hint: "The formula wants the sum of B² × length. Take each piece by itself." },
          solution: [`The pieces: ${B1}² × ${l1} = ${num(B1 * B1 * l1)}, ${B2}² × ${l2} = ${num(B2 * B2 * l2)}, and ${num(B1 * B1 * l1)} once more. Together ${num(sum)} T² mm, or ${num(sum / 1000)} T² m.`, `q/(2 p) = 1.6 × 10⁻¹⁹ / (2 × ${p} × 10⁻²²) = ${num(a)}, and its square is ${num(a * a)}.`, `1/f = ${num(a * a)} × ${num(sum / 1000)} = ${num(1000 / f)} per meter.`, `f = ${num(f)} mm.`],
          sense: `The middle piece alone brings ${num((100 * B2 * B2 * l2) / sum)}% of the strength. That is why the iron of a lens crowds the field into a narrow gap.`,
          proof: () => { let lean = 0; const n = 6000, step = whole / n; for (let i = 0; i < n; i++) { const z = (i + 0.5) * step, B = z > l1 && z < l1 + l2 ? B2 : B1; lean += ((Q * B) / (2 * P)) ** 2 * step * 1e-3; } return 1000 / lean; },
        };
      }
      if (kind === 1) {
        const B = r.pick([0.3, 0.4, 0.5, 0.6, 0.8]), L = r.pick([3, 4, 5, 6, 8]), turn = a * B * L * 1e-3, deg = (turn * 180) / Math.PI;
        if (deg > 80) return null;
        return {
          question: `A magnetic lens also turns the picture. Inside, an electron at the distance r from the axis goes around it with the speed u = q B r/(2 m). The field is ${B} tesla on ${L} mm, and the electrons have the momentum p = m v = ${p} × 10⁻²² kg·m/s. By how many degrees is the picture turned?`,
          right: { value: deg, why: `The angle is u/r times the time length/v, which gives q B × length/(2 p) = ${num(turn)} radians, or ${num(deg)}°.` },
          wrong: [
            { value: 2 * deg, why: "The 2 below the line was lost. At the mouth of the coil the electron gets only half of the turning rate that a full circle in this field has.", mistake: "lost-factor", work: [`q B × length/p = ${num(2 * turn)} radians`] },
            { value: turn, why: "That is the angle in radians. The question asks for degrees.", mistake: "units-slip", work: [`${num(a)} × ${B} × ${L / 1000} = ${num(turn)}`] },
            { value: turn * 360, why: "One full turn is 2π radians and not 1. So divide by 2π before you take 360°.", mistake: "units-slip", work: [`${num(turn)} × 360 = ${num(turn * 360)}`] },
          ],
          typed: { unit: "°", hint: "Angle = (speed around the axis)/r × time in the lens, and the time is length/v. Which letters drop out?" },
          solution: ["The electron goes around the axis by u/r = q B/(2 m) radians each second. The r drops out, so all electrons turn alike.", "It is in the field for the time length/v. So the angle is q B × length/(2 m v) = q B × length/(2 p).", `q/(2 p) = ${num(a)}, so the angle is ${num(a)} × ${B} × ${L / 1000} = ${num(turn)} radians.`, `Times 180/π that is ${num(deg)}°.`],
          sense: "Because all of them turn by the same angle, the picture is only turned and not spoiled. Here one change of sign does show: with the current reversed, the picture turns the other way.",
          proof: () => { const m = 1e-30, v = P / m, u = (Q * B) / (2 * m); let angle = 0; for (let i = 0; i < 1000; i++) angle += (u * (L * 1e-3)) / v / 1000; return (angle * 360) / TAU; },
        };
      }
      const n = r.pick([2, 3, 4, 5, 8, 10]), f = r.pick([10, 12, 15, 20, 24, 30, 40, 60]), who = r.pick(PEOPLE);
      return {
        question: `A coil makes a long weak lens with a focal length of ${f} mm. ${who} puts an iron shell with a narrow slot around it. Now the field acts only on 1/${n} of the length, and there it is ${n} times as strong. How large is the focal length now?`,
        right: { value: f / n, why: `B² is ${n * n} times as large, on 1/${n} of the length. So 1/f is ${n} times as large, and f ${n} times as short.` },
        wrong: [
          { value: f, why: "You found that B × length has not changed, and that is true. But in a lens the field works twice, so it is B² × length that counts.", mistake: "not-in-step", work: [`${n} × 1/${n} = 1`] },
          { value: f / (n * n), why: `You counted the stronger field. It also acts on a shorter way now.`, mistake: "one-change", work: [`${f} / ${n}² = ${num(f / (n * n))} mm`] },
          { value: f * n, why: "The shorter field seemed to make the lens weaker. But the square of the field wins against it.", mistake: "one-change", work: [`${f} × ${n} = ${f * n} mm`] },
        ],
        typed: { unit: "mm", hint: "What happens to B², what to the length, and what to the two multiplied?" },
        solution: ["The strength 1/f goes with B² × length.", `The field is ${n} times as strong, so B² is ${n * n} times as large.`, `The length is ${n} times shorter. Together: ${n * n} / ${n} = ${n} times the strength.`, `So the focal length is ${f} / ${n} = ${num(f / n)} mm.`],
        sense: "The iron costs no current at all. It only crowds the same field lines into a narrow place.",
        proof: () => { const strength = (B: number, length: number) => area(() => B * B, 0, length); return (f * strength(1, 1)) / strength(n, 1 / n); },
      };
    },
  },
  {
    id: "two-blurs", name: "Two blurs that pull apart",
    spot: "The question is how sharp an electron microscope can be, what limits it, or how the opening, the wavelength and the error of the lens work together.",
    teach: [
      "Make a tiny hole in a piece of cardboard and look through it at small print from close up. Through a hole of 1 mm it gets sharper. Through a hole of a tenth of that it gets dim and soft again. A wide hole lets in rays that do not meet at one place. A very narrow one makes the light fan out. In between lies the best hole.",
      "In an electron microscope it is the same. Call the half opening α, in radians. The waves give a blur of 0.61 λ/α: the narrower, the worse. The lens bends the outer rays too much and gives ¼ × error × α³: the wider, the worse, and much more quickly. Twice the opening halves the first and makes the second 8 times as large.",
      "With 200,000 volts λ is 0.0025 nm. An atom is a hundred times larger, so the waves alone would be no trouble. But a round lens always has this error, and it forces you to keep the opening below a hundredth of a radian. Then the two blurs meet at about 0.23 nm, the size of an atom.",
    ],
    see: {
      demo: { plot: "lensblur" },
      guess: "With 200,000 volts and an error of 1 mm the best opening is 7.7 thousandths, and the blur is 0.23 nm. Now you will make the error a hundred times smaller. Does the blur get a hundred times smaller too?",
      saw: "It falls only to 0.07 nm, about 3 times smaller. You can open the lens 3 times wider now, to 24.4 thousandths, and no more, because the error comes back with the cube of the opening. In the graph each blur is a radius, and the two add up as squares.",
    },
    plan: [
      "Which blur is asked, the one from the waves, the one from the lens, or both?",
      "Waves: 0.61 λ/α. Lens: ¼ × error × α³. All lengths in the same unit, α in radians.",
      "For a change of the opening use 1/α for the one and the cube for the other.",
      "Best opening: where neither of the two can be made smaller without the other growing more.",
    ],
    say: {
      ask: "The waves of these electrons are a hundred times smaller than an atom. Why isn't a picture of atoms a matter of course?",
      points: ["A short wave shows small things only with a wide opening", "A round magnetic lens bends the outer rays too much", "So the opening has to stay narrow", "Through a narrow opening even short waves fan out"],
      model: "Short waves alone are not enough. To use them I need a wide opening, because through a narrow one every wave fans out. But a round magnetic lens bends the outer rays too strongly, and no other round lens can make up for it. So the opening must stay very narrow, and then the waves fan out until the blur is as large as an atom. Only lenses that are not round got around this.",
    },
    step: "Two blurs that pull apart",
    before: { lesson: "diffraction", what: "why a wave fans out behind a narrow opening, the more the narrower it is" },
    make: (r, level): Made | null => {
      const [kV, lam] = r.pick([[60, 4.87], [80, 4.18], [100, 3.7], [200, 2.51], [300, 1.97]] as const);
      const waves = (mrad: number, l: number = lam) => (0.61 * l) / mrad, lens = (mrad: number, c: number) => 0.25 * c * mrad ** 3 * 1e-3;
      if (level === 1) {
        const k = r.pick([2, 3, 4, 0.5]), which = r.chance(0.5), old = which ? r.pick([0.1, 0.12, 0.15, 0.2, 0.24, 0.3, 0.36]) : r.pick([0.02, 0.03, 0.04, 0.05, 0.08, 0.1, 0.16]), value = which ? old / k : old * k ** 3;
        return {
          question: `In an electron microscope ${which ? "the spreading of the waves" : "the error of the lens"} gives a blur of ${old} nm. Now the opening of the lens is made ${TIMES[k]} as wide. How large is this blur then?`,
          right: { value, why: which ? `The blur from the waves goes as 1 over the opening: ${old} / ${k} = ${num(value)} nm.` : `The blur from the lens goes with the cube of the opening, and ${k}³ = ${num(k ** 3)}.` },
          wrong: [
            { value: which ? old * k ** 3 : old / k, why: which ? "That is the rule for the error of the lens. The waves fan out less behind a wider opening." : "That is the rule for the waves. The error of the lens gets worse with a wider opening.", mistake: "swapped-sides", work: [which ? `${old} × ${k}³ = ${num(old * k ** 3)} nm` : `${old} / ${k} = ${num(old / k)} nm`] },
            { value: old * k, why: which ? "A wider opening makes waves fan out less, not more." : "The error does not grow in step with the opening. It goes with the cube: the outer rays are bent too much, and they also come in from farther out.", mistake: which ? "upside-down" : "not-in-step", work: [`${old} × ${k} = ${num(old * k)} nm`] },
            { value: which ? old / (k * k) : old * k * k, why: which ? "The opening comes in once here, not squared." : "The rule has the cube of the opening, not the square.", mistake: "not-in-step", work: [`${k}² = ${num(k * k)}`] },
          ],
          typed: { unit: "nm", hint: which ? "The blur from the waves is 0.61 λ divided by the opening." : "The blur from the lens is a quarter of its error, times the cube of the opening." },
          solution: which ? ["The waves give a blur of 0.61 λ/α, with the opening α below the line.", `${capital(TIMES[k])} the opening: ${old} / ${k} = ${num(value)} nm.`] : ["The lens gives a blur of ¼ × error × α³.", `${capital(TIMES[k])} the opening makes ${k}³ = ${num(k ** 3)} times the blur: ${old} × ${num(k ** 3)} = ${num(value)} nm.`],
          sense: which ? `At the same time the blur from the lens becomes ${k > 1 ? `${num(k ** 3)} times as large` : `${num(1 / k ** 3)} times smaller`}.` : `At the same time the blur from the waves is ${k > 1 ? "divided" : "multiplied"} by ${k > 1 ? k : num(1 / k)}. So one always pays for the other.`,
          proof: () => (which ? (old * waves(6 * k)) / waves(6) : (old * lens(6 * k, 1)) / lens(6, 1)),
        };
      }
      if (level === 2) {
        const mrad = r.pick([3, 4, 5, 6, 7, 8, 9, 10, 12, 15]), c = r.pick([0.5, 0.8, 1, 1.2, 1.5, 2]), kind = r.int(0, 2), w = waves(mrad), l = lens(mrad, c), both = Math.hypot(w, l), value = [w, l, both][kind];
        if (kind === 2 && (w / l > 4 || l / w > 4)) return null;
        return {
          question: `Electrons from ${num(kV * 1000)} volts have a wavelength of ${num(lam / 1000)} nm. ${kind === 0 ? "" : `The lens has an error of ${c} mm, and `}${kind === 0 ? "The" : "the"} beam opens ${mrad} thousandths of a radian to each side of the axis. How large is ${["the blur from the waves, 0.61 λ divided by the opening", "the blur from the lens, a quarter of its error times the cube of the opening", "the blur of both together? The waves give 0.61 λ/α, the lens gives ¼ × error × α³, and the two add up as squares"][kind]}${kind === 2 ? "." : "?"}`,
          right: { value, why: [`0.61 × ${num(lam / 1000)} / ${mrad / 1000} = ${num(w)} nm.`, `¼ × ${c} mm × ${mrad / 1000}³ = ${num(l * 1e-6)} mm, and that is ${num(l)} nm.`, `Waves ${num(w, 4)} nm, lens ${num(l, 4)} nm, and √(${num(w, 4)}² + ${num(l, 4)}²) = ${num(both)} nm.`][kind] },
          wrong: [
            ...(kind === 0 ? [
              { value: w / 0.61, why: "The factor 0.61 is missing. It belongs to a round opening.", mistake: "lost-factor", work: [`${num(lam / 1000)} / ${mrad / 1000} = ${num(w / 0.61)} nm`] },
              { value: w / 1000, why: "The opening went in as a whole number. It is given in thousandths of a radian.", mistake: "units-slip", work: [`0.61 × ${num(lam / 1000)} / ${mrad} = ${num(w / 1000)}`] },
              { value: (0.61 * lam * mrad) / 1e6, why: "You multiplied by the opening. But a narrow opening makes the waves fan out more.", mistake: "upside-down", work: [`0.61 × ${num(lam / 1000)} × ${mrad / 1000}`] },
            ] : kind === 1 ? [
              { value: 4 * l, why: "The quarter is missing. It is there because the spot is smallest a little in front of the focus.", mistake: "lost-factor", work: [`${c} × ${mrad / 1000}³ mm = ${num(4 * l)} nm`] },
              { value: l / (mrad / 1000), why: "You took the square of the opening. The error goes with its cube.", mistake: "not-in-step", work: [`¼ × ${c} × ${mrad / 1000}² mm = ${num(l / (mrad / 1000))} nm`] },
              { value: w, why: "That is the blur from the waves. The question asks for the one from the lens.", mistake: "swapped-sides", work: [`0.61 × ${num(lam / 1000)} / ${mrad / 1000} = ${num(w)} nm`] },
            ] : [
              { value: w + l, why: "You added them plainly. Two blurs that have nothing to do with each other add up as squares, like the sides of a right triangle.", mistake: "adds-plainly", work: [`${num(w, 4)} + ${num(l, 4)} = ${num(w + l)} nm`] },
              { value: w, why: "That is only the part from the waves.", mistake: "one-change", work: [`0.61 × ${num(lam / 1000)} / ${mrad / 1000} = ${num(w)} nm`] },
              { value: l, why: "That is only the part from the lens.", mistake: "one-change", work: [`¼ × ${c} mm × ${mrad / 1000}³ = ${num(l)} nm`] },
            ]),
          ],
          typed: { unit: "nm", hint: `Write the opening as ${mrad / 1000} radians.${kind === 0 ? "" : " A millimeter is a million nanometers."}` },
          solution: [
            ...(kind !== 1 ? [`Waves: 0.61 × ${num(lam / 1000)} = ${num(0.61 * lam / 1000)}. Divided by ${mrad / 1000} that is ${num(w, 4)} nm.`] : []),
            ...(kind !== 0 ? [`Lens: ${mrad / 1000}³ = ${num((mrad / 1000) ** 3)}. Times ¼ × ${c} mm that is ${num(l * 1e-6, 4)} mm.`, `A millimeter is a million nanometers, so ${num(l, 4)} nm.`] : []),
            ...(kind === 2 ? [`As squares: ${num(w, 4)}² + ${num(l, 4)}² = ${num(both * both, 4)}, and the root is ${num(both)} nm.`] : kind === 0 ? ["The opening stands below the line, so a wider one would help here.", "But then the error of the lens grows, with the cube of the opening."] : ["Half the opening would make it 8 times smaller. But then the waves would fan out twice as much."]),
          ],
          sense: `An atom is about 0.25 nm wide. ${value < 0.15 ? "This blur alone would still leave it visible." : value < 0.33 ? "This blur is about as large as the atom itself." : "With this blur you do not see single atoms."}`,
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
          question: `A microscope works at its best opening of ${a0} thousandths of a radian, where the blur is ${b0} nm. A new corrector makes the error of the lens ${k} times smaller. ${blur ? "How small can the blur be made now?" : "What is the best opening now, in thousandths of a radian?"} (At the best opening the blur from the lens is always the same share of the blur from the waves.)`,
          right: { value, why: `With ${root} times the opening the waves blur ${root} times less, and the lens ${root}³/${k} = 1/${root} as much. So both fall by the factor ${root}, and the balance is the same.` },
          wrong: [
            { value: blur ? b0 / k : a0 * k, why: `You let it go in step with the error. But if you open the lens, its blur comes back with the cube.`, mistake: "not-in-step", work: [blur ? `${b0} / ${k} = ${num(b0 / k)} nm` : `${a0} × ${k} = ${num(a0 * k)}`] },
            { value: blur ? b0 / Math.sqrt(k) : a0 * Math.sqrt(k), why: `At this opening the lens would blur ${num(Math.sqrt(k))}³/${k} = ${num(Math.sqrt(k))} times as much as before. That is far beyond the balance.`, mistake: "more-is-better", work: [`√${k} = ${num(Math.sqrt(k))}`] },
            { value: blur ? b0 : a0, why: blur ? "With a smaller error you can open the lens wider, and then the waves fan out less too." : "At the old opening the waves give nearly all the blur now. So it pays to open the lens wider.", mistake: "one-change" },
          ],
          typed: { unit: blur ? "nm" : "thousandths", hint: "Say the opening gets s times as wide. The waves blur s times less. The lens blurs s³ times more, but its error is smaller. When is the balance the same as before?" },
          solution: [`Open the lens s times as wide. The blur from the waves gets s times smaller.`, `The blur from the lens is multiplied by s³ because of the opening, and divided by ${k} because of the smaller error.`, `The balance is the same if s³/${k} = 1/s, so s⁴ = ${k} and s = ${root}.`, blur ? `Both blurs are ${root} times smaller: ${b0} / ${root} = ${num(value)} nm.` : `The best opening is ${a0} × ${root} = ${num(value)} thousandths.`],
          sense: `${k} times less error, and only ${root} times less blur. That is why it took such good correctors to see single atoms sharply.`,
          proof: () => { const [a1, b1] = best(lam, 1), [a2, b2] = best(lam, 1 / k); return blur ? (b0 * b2) / b1 : (a0 * a2) / a1; },
        };
      }
      const equal = (2.44 * lam * 1000 / c) ** 0.25;
      return {
        question: `Electrons from ${num(kV * 1000)} volts have a wavelength of ${num(lam / 1000)} nm, and the lens has an error of ${c} mm. At which opening do both blurs, 0.61 λ/α from the waves and ¼ × error × α³ from the lens, come out equal? Answer in thousandths of a radian.`,
        right: { value: equal, why: `0.61 λ/α = ¼ × error × α³ gives α⁴ = 2.44 λ/error = ${num((2.44 * lam) / c * 1e-9)}, and α is ${num(equal / 1000)}.` },
        wrong: [
          { value: Math.cbrt((2.44 * lam * 1000) / c) , why: "You took the cube root. But the waves have an α below the line. Multiply both sides by it, and there are four of them.", mistake: "not-in-step", work: ["α³ = 2.44 λ/error"] },
          { value: ((0.61 * lam * 1000) / c) ** 0.25, why: "The quarter was lost. On the other side it becomes a 4.", mistake: "lost-factor", work: ["α⁴ = 0.61 λ/error"] },
          { value: equal * 1000 ** 0.25, why: "You took a millimeter for 1,000 nm. It is 1,000,000 nm, a thousand times a thousand.", mistake: "units-slip", work: [`α⁴ = 2.44 × ${num(lam / 1000)} / (${c} × 10³) = ${num((2.44 * lam) / c * 1e-6)}`] },
        ],
        typed: { unit: "thousandths", hint: "Set the two equal and bring all α to one side. Then you need the square root twice." },
        solution: ["Set them equal: 0.61 λ/α = ¼ × error × α³.", "Multiply by 4 α and divide by the error: α⁴ = 2.44 λ/error.", `In nanometers: 2.44 × ${num(lam / 1000)} / (${c} × 10⁶) = ${num((2.44 * lam) / c * 1e-9)}.`, `The square root, twice: α = ${num(equal / 1000)}, or ${num(equal)} thousandths.`],
        sense: `There each of the two blurs is ${num(waves(equal))} nm. The very best opening lies a little below this one, because the lens gets worse more quickly than the waves get better.`,
        proof: () => solve((x) => lens(x, c) - waves(x), 0.5, 100),
      };
    },
  },
  {
    id: "ring-holds", name: "What a ring needs and what it gets",
    spot: "The field of a ring gets weaker or stronger toward the outside, n tells how much, and the question is whether strays come back, how often they swing, or in which direction they are lost.",
    teach: [
      "Imagine you move to the country, where life is 1 percent cheaper. Your pay goes down as well, by n percent. If n is less than 1, something is left at the end of the month. If it is more than 1, you run out. A particle that strays outward by 1 percent is in the same place. The wider circle needs 1 percent less force. The field out there gives n percent less. What is left over, 1 − n, pulls it home.",
      "Up and down there is another story. Between the poles no current flows, so a field that gets weaker outward must have leaning lines, at the same rate n. The push stands at a right angle to them. So above the middle it points a little down, and below it a little up. That brings strays back with the strength n.",
      "So sideways you have 1 − n, up and down n, and both must be above zero. They always make 1 together, and neither can be large. A stray swings √(1 − n) or √n times in one turn of the ring, always less than once.",
    ],
    see: {
      demo: { plot: "guidefield" },
      guess: "At n = 0.6 a particle swings 0.63 times in and out in one turn, and 0.77 times up and down. For which n are the two equal? And what will the readout say at n = 1.2 and at n = −0.2?",
      saw: "At n = 0.5 both are 0.71. At n = 1.2 the beam is lost sideways, though up and down it is held more tightly than ever. At n = −0.2 it is the other way around.",
    },
    plan: [
      "Find n: by how many percent does the field drop when you go out by 1 percent?",
      "In and out: needs 1, gets n less, so 1 − n is left over.",
      "Up and down: the lines lean at the rate n, so the push back is n.",
      "Swings per turn: the square roots, √(1 − n) and √n.",
      "A negative number under a root means that the beam is lost in that direction.",
    ],
    say: {
      ask: "A field that changes strongly holds the beam well up and down. Why not make it change ten times as much?",
      points: ["Up and down the push back is n, so more change does help there", "In and out the push back is 1 − n", "With n above 1 a stray gets less force than it needs, and drifts away", "What one direction gains, the other loses"],
      model: "Up and down it would indeed be held better. But look sideways. A particle that is 1 percent too far out needs 1 percent less force. If the field drops by 10 percent there, it gets far too little and drifts out more and more. The two pushes always add up to the same, so what I give to one direction I take from the other. To hold both tightly one needs another trick, magnets that squeeze and spread in turn.",
    },
    step: "Two wishes at once",
    before: { lesson: "magnetostatics", what: "why a walk around a small loop adds up to nothing where no current flows" },
    make: (r, level): Made | null => {
      /** Turns the ring by angles until a stray, sent out slightly slanted, is back on the circle: the angle in degrees. */
      const back = (n: number) => { let x = 0, lean = 1e-3, t = 0; const d = 0.002, pull = (u: number) => (1 + u) - (1 + u) ** (2 - n); do { const m = lean + (pull(x) * d) / 2; x += m * d; lean = m + (pull(x) * d) / 2; t += d; } while (x > 0 && t < 40); return (t * 360) / TAU; };
      if (level === 1) {
        const n = r.pick([-0.5, 0.2, 0.3, 0.4, 0.6, 0.7, 0.8, 1.5, 2]), out = r.pick([0.5, 1, 1.5, 2, 3]), ask = r.chance(0.55);
        if (ask) {
          if (n < 0) return null;
          const value = out * (1 - n);
          return {
            question: `In a ring the field drops by ${n}% when you go out by 1% of the radius. A particle runs ${out}% too far out. By how many percent of the whole force is it pulled back in? (A minus means that it is driven out.)`,
            right: { value, why: `It needs ${out}% less force and gets ${num(n * out)}% less. That leaves ${out} − ${num(n * out)} = ${num(value)}%.` },
            wrong: [
              { value: n * out, why: "That is how much weaker the field is out there. The particle also needs less force on the wider circle.", mistake: "one-change", work: [`${n} × ${out} = ${num(n * out)}%`] },
              { value: out * (1 + n), why: "You added the two. But needing less and getting less work against each other.", mistake: "sign-decides", work: [`${out} + ${num(n * out)} = ${num(out * (1 + n))}%`] },
              { value: -value, why: n < 1 ? "It gets more than it needs, so there is force left over, and force points inward." : "It gets less than it needs, so it cannot stay on its circle and drifts out. That is a minus.", mistake: "sign-decides", work: [`${num(n * out)} − ${out} = ${num(-value)}%`] },
            ],
            typed: { unit: "%", hint: "Two questions: how much less force does the wider circle need, and how much less does the field give?" },
            solution: [`To stay on a circle takes m v²/R. With R ${out}% larger the particle needs ${out}% less force.`, `The field out there is weaker by ${n} × ${out} = ${num(n * out)}%, so it gets that much less.`, `The difference is ${out} − ${num(n * out)} = ${num(value)}%${value > 0 ? ", pointing inward" : ": it gets too little and drifts out"}.`],
            sense: value > 0 ? "The farther out it is, the more is left over. That is like a spring." : "And farther out the field is weaker still. So it goes from bad to worse.",
            // The real force on the wider circle, with the powers written out.
            proof: () => { const e = (out / 100) * 1e-3; return ((1 + e) ** -n - 1 / (1 + e)) * 100 * 1e3; },
          };
        }
        const drop = r.pick([1, 2, 5]), change = n * drop, good = n > 0 && n < 1, text = { both: "Strays come back in both directions", side: "It is held up and down, but strays are lost sideways", up: "It is held sideways, but strays are lost up and down", none: "Strays are lost in both directions" }, key = good ? "both" : n > 1 ? "side" : "up";
        return {
          question: `The magnets of a ring are shaped so that the field ${change > 0 ? `drops by ${num(change)}%` : `rises by ${num(-change)}%`} when you go out by ${drop}% of the radius. What happens to the beam?`,
          right: { text: text[key], value: key, why: `Here n is ${num(n)}. In and out the push back goes as 1 − n = ${num(1 - n)}, up and down as n = ${num(n)}.` },
          wrong: [
            ...(good ? [
              { text: text.side, value: "side", why: "That would need a field that drops faster than the radius grows. Here a stray needs less force, and gets only a little less.", mistake: "one-change" },
              { text: text.up, value: "up", why: "That would need a field that gets stronger outward. Here the lines lean the right way.", mistake: "swapped-sides" },
              { text: text.none, value: "none", why: "The two pushes always make 1 together, so at least one of them is above zero.", mistake: "swapped-sides" },
            ] : [
              { text: text[key === "side" ? "up" : "side"], value: "swap", why: "You have the right n and the two directions the wrong way around. Up and down goes with n, sideways with 1 − n.", mistake: "swapped-sides" },
              { text: text.both, value: "both", why: key === "side" ? "Up and down it is held well. But sideways it gets less force than it needs." : "Sideways it is held well. But the lines lean the wrong way, and push strays into the poles.", mistake: "more-is-better" },
              { text: text.none, value: "none", why: "The two pushes always make 1 together, so at least one of them is above zero.", mistake: "one-change" },
            ]),
          ],
          solution: [`n = ${num(change)} / ${drop} = ${num(n)}${change < 0 ? ", with a minus because the field gets stronger outward" : ""}.`, `Sideways: a stray needs 1 less and gets ${n > 0 ? `${num(n)} less` : `${num(-n)} more`}, so 1 − n = ${num(1 - n)}. ${1 - n > 0 ? "That brings it back." : "That drives it out."}`, `Up and down: the push goes as n = ${num(n)}. ${n > 0 ? "That brings it back." : "The lines lean the other way, and it is driven into a pole."}`],
          sense: "Only between 0 and 1 are both above zero.",
          // Try it: does a small stray get a push toward the middle? The leaning field follows from walking around a small loop.
          proof: () => { const B = (x: number) => (1 + x) ** -n, home = B(1e-4) > 1 / (1 + 1e-4), lean = (B(1e-4) - B(-1e-4)) / 2e-4, down = lean < 0; return home && down ? "both" : home ? "up" : down ? "side" : "none"; },
        };
      }
      if (level === 2) {
        const n = r.pick([0.1, 0.19, 0.2, 0.3, 0.36, 0.4, 0.51, 0.6, 0.64, 0.7, 0.75, 0.8, 0.84]), side = r.chance(0.5), q = Math.sqrt(side ? 1 - n : n), other = Math.sqrt(side ? n : 1 - n), R = r.pick([2, 5, 8, 10, 15, 20, 30]), far = r.chance(0.5), value = far ? (TAU * R) / q : q * 10, tens = !far;
        return {
          question: `In a ring the field drops by ${n}% when you go out by 1% of the radius. ${far ? `The ring has a radius of ${R} m. How many meters does a particle fly while it makes one full swing ${side ? "in and out" : "up and down"}?` : `How many full swings ${side ? "in and out" : "up and down"} does a stray particle make in 10 turns around the ring?`}`,
          right: { value, why: `In one turn it swings √${side ? `(1 − ${n})` : n} = ${num(q, 4)} times. ${far ? `So one swing takes ${num(TAU * R, 4)} / ${num(q, 4)} = ${num(value)} m.` : `In 10 turns that is ${num(value)}.`}` },
          wrong: [
            { value: far ? (TAU * R) / other : other * 10, why: `That is for the swing ${side ? "up and down" : "in and out"}. Sideways goes with 1 − n, up and down with n.`, mistake: "swapped-sides", work: [`√${side ? n : `(1 − ${n})`} = ${num(other)}`] },
            { value: far ? (TAU * R) / (q * q) : q * q * 10, why: "The square root is missing. The stiffness goes as this number, and a swing goes with the root of the stiffness.", mistake: "not-in-step", work: [side ? `1 − ${n} = ${num(1 - n)}` : `n = ${n}`] },
            { value: far ? TAU * R * q : 10 / q, why: far ? "You multiplied. It swings less than once in a turn, so one swing must take more than one turn." : "You divided. It swings less than once in each turn.", mistake: "upside-down", work: [far ? `${num(TAU * R, 4)} × ${num(q, 4)} = ${num(TAU * R * q)} m` : `10 / ${num(q, 4)} = ${num(10 / q)}`] },
          ],
          typed: { unit: far ? "m" : "swings", hint: `Swings per turn: √(1 − n) in and out, √n up and down.${far ? " One turn is 2π R long." : ""}` },
          solution: [`Here n = ${n}. ${side ? "In and out the push back goes as 1 − n" : "Up and down the push back goes as n"}, and it grows with the distance like that of a spring.`, `A spring swings with the root of its stiffness, so in one turn there are √${side ? num(1 - n) : n} = ${num(q, 4)} swings.`, far ? `One turn is 2π × ${R} = ${num(TAU * R, 4)} m long. One swing takes ${num(TAU * R, 4)} / ${num(q, 4)} = ${num(value)} m.` : `In 10 turns: 10 × ${num(q, 4)} = ${num(value)}.`],
          sense: "Always less than one swing in a turn. So a stray wanders far before it comes home, and the tube has to be wide.",
          proof: () => { const turns = back(side ? n : 1 - n) / 180; return far ? TAU * R * turns : tens ? 10 / turns : 0; },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const n = r.pick([0, 0.19, 0.25, 0.36, 0.4, 0.5, 0.51, 0.6, 0.64, 0.7, 0.75]), side = n === 0 || r.chance(0.5), q = Math.sqrt(side ? 1 - n : n), value = 180 / q;
        return {
          question: `A bundle of particles starts at one point of a curved magnet, some a little slanted ${side ? "to the left, some to the right" : "upward, some downward"}. The field ${n === 0 ? "is even, the same everywhere" : `drops by ${n}% when you go out by 1% of the radius`}. After how many degrees along the circle do they meet again?`,
          right: { value, why: `They meet after half a swing. In one turn there are √${side ? num(1 - n) : n} = ${num(q)} swings, so half a swing takes 180° / ${num(q)}.` },
          wrong: [
            { value: 360 / q, why: "That is a whole swing. But all of them cross the middle already after half a swing.", mistake: "stopped-early", work: [`360 / ${num(q)} = ${num(360 / q)}°`] },
            { value: 180 * q, why: "You multiplied. A weak push back needs longer to bring them together, not shorter.", mistake: "upside-down", work: [`180 × ${num(q)} = ${num(180 * q)}°`] },
            { value: 180 / (q * q), why: "The root is missing. A swing goes with the root of the stiffness.", mistake: "not-in-step", work: [`180 / ${num(q * q)} = ${num(180 / (q * q))}°`] },
            { value: 90 / q, why: "After a quarter of a swing they are farthest apart.", mistake: "stopped-early" },
          ],
          typed: { unit: "°", hint: "A slanted start is the beginning of a swing about the ideal circle. After which part of a swing is it back at the middle?" },
          solution: [`Each slanted particle swings about the ideal circle. ${side ? "Sideways" : "Up and down"} it makes √${side ? `(1 − n) = √${num(1 - n)}` : `n = √${n}`} = ${num(q)} swings per turn.`, "However slanted they started, they all cross the middle again after half a swing.", `One swing takes 360° / ${num(q)}, so half of it takes 180° / ${num(q)} = ${num(value)}°.`],
          sense: n === 0 ? "This is the half circle that sorts particles by momentum. Here it comes out as a special case." : n === 0.5 ? "With n = ½ it is the same angle sideways and up and down, about 255°. Such magnets give a sharp spot in both directions." : "In an even field it would be 180° sideways, the half circle that sorts particles by momentum.",
          proof: () => back(side ? n : 1 - n),
        };
      }
      if (kind === 1) {
        const [a, b, c] = r.pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17]] as const), k = r.pick([1, 2, 3, 4]), sideways = r.chance(0.5), turns = c * k, value = b * k;
        return {
          question: `In a ring with a field that gets weaker outward, a stray particle swings ${a * k} times ${sideways ? "in and out" : "up and down"} in ${turns} turns. Another one strays ${sideways ? "up or down" : "sideways"}. How many times does it swing in ${turns} turns?`,
          right: { value, why: `The squares of the two swings per turn are 1 − n and n, and together they make 1. So the other one is √(1 − ${a * a}/${c * c}) = ${b}/${c} per turn.` },
          wrong: [
            { value: turns - a * k, why: "The squares of the swings per turn add up to 1, not the swings themselves.", mistake: "adds-plainly", work: [`${turns} − ${a * k} = ${turns - a * k}`] },
            { value: a * k, why: "That is the swing of the first one. The two are equal only for n = ½. What one direction gains, the other loses.", mistake: "swapped-sides", work: ["The same magnet, so the same swing"] },
            { value: (b * b * k) / c, why: "The root is still missing. That is the stiffness in the other direction, not the swing.", mistake: "stopped-early", work: [`1 − ${a * a}/${c * c} = ${b * b}/${c * c}`] },
          ],
          typed: { unit: "swings", hint: "Find n from the first particle. Then use the rule for the other direction." },
          solution: [`The first one makes ${a * k}/${turns} = ${a}/${c} of a swing in one turn. Its square is ${sideways ? "1 − n" : "n"} = ${a * a}/${c * c}.`, `So ${sideways ? "n" : "1 − n"} = 1 − ${a * a}/${c * c} = ${b * b}/${c * c}.`, `The other direction makes √(${b * b}/${c * c}) = ${b}/${c} swings per turn.`, `In ${turns} turns that is ${b * k}.`],
          sense: `Check: (${a}/${c})² + (${b}/${c})² = 1. A stiff hold in one direction costs the other.`,
          proof: () => { const mine = solve((m) => back(sideways ? m : 1 - m) - (180 * c) / a, 0.02, 0.98); return (turns * 180) / back(sideways ? 1 - mine : mine); },
        };
      }
      const n = r.pick([0.3, 0.4, 0.5, 0.6, 0.7, 0.8]), R = r.pick([5, 8, 10, 12, 20, 25]), z = r.pick([1, 2, 3, 4, 5]), value = (10 * n * z) / R;
      return {
        question: `In a ring with a radius of ${R} m the field drops by ${n}% when you go out by 1% of the radius. A particle flies ${z} cm above the middle plane. Which part of the whole force points down there, in thousandths?`,
        right: { value, why: `The lines lean there by n × z/R = ${n} × ${z / 100} / ${R} = ${num(value / 1000)}, and the force leans just as much.` },
        wrong: [
          { value: (10 * (1 - n) * z) / R, why: "That is the share that goes with a stray in or out. Up and down it goes with n.", mistake: "swapped-sides", work: [`${num(1 - n)} × ${z / 100} / ${R} = ${num((0.01 * (1 - n) * z) / R)}`] },
          { value: (10 * z) / R, why: "That is how far it is off, compared with the radius. The lines lean only at the rate n of this.", mistake: "one-change", work: [`${z / 100} / ${R} = ${num((0.01 * z) / R)}`] },
          { value: (1000 * n * z) / R, why: "The height went in as centimeters and the radius as meters.", mistake: "units-slip", work: [`${n} × ${z} / ${R} = ${num((n * z) / R)}`] },
        ],
        typed: { unit: "thousandths", hint: "In empty space the field leans upward at the same rate at which it changes outward. By which share does it change on 1 cm outward?" },
        solution: [`${z} cm outward is ${z / 100}/${R} = ${num((0.01 * z) / R)} of the radius. On this way the field would drop by the share ${n} × ${num((0.01 * z) / R)} = ${num(value / 1000)}.`, "No current flows in the gap, so walking around a small loop must give nothing. For that the lines have to lean by as much on the same way up.", `So ${z} cm above the middle they lean by ${num(value / 1000)}. The force stands at a right angle to them and leans down by as much.`, `That is ${num(value)} thousandths of the whole force.`],
        sense: "It looks like nothing. But it acts all the time, and the particle goes around millions of times. Next to it gravity is billions of times smaller.",
        // Walk around the loop: up inside, out along the top, down outside. The top must close the books.
        proof: () => { const B = (x: number) => (1 + x / R) ** -n, w = 1e-4, h = z / 100, open = B(-w) * h - B(w) * h; return (1000 * open) / (2 * w); },
      };
    },
  },
  {
    id: "squeeze-spread", name: "Squeeze and spread in turn",
    spot: "Magnets with four poles, one behind the other: how strong one is, what a pair does, where a particle passes, and when a long row holds the beam or throws it out.",
    teach: [
      "You have 100 coins. Someone takes a quarter of what you have, and then gives you a quarter of what you have. After the first step you have 75, after the second 93.75. Now the other way around: first you get a quarter, 125, and then a quarter is taken, 93.75. In both orders you end with less than 100, because the quarter that is taken is always taken of the larger heap.",
      "A magnet with four poles works like that. Its push grows with the distance from the middle. One that squeezes brings the particle inward by a share of its distance, and one that spreads sends it outward by a share. Put them one behind the other with some way between. The squeezing one always meets the particle farther out than the spreading one does, whichever comes first. So the squeezing wins.",
      "For two of focal length f with the way d between them, what is left is a lens with the focal length f²/d. And there is a limit. Lenses that are too strong throw the particle past the middle, farther out on the other side each time. In a long row it stays as long as f is more than d/2.",
    ],
    see: {
      demo: { plot: "lenspair" },
      guess: "With f = 4 m and d = 2 m the pair has a focal length of 8 m. Now you will bring the magnets closer together, d = 1 m. Does the pair get stronger or weaker? And how strong is it with f = 2 m and d = 1 m?",
      saw: "At d = 1 m it gets weaker, 16 m: the way between them does the work. With f = 2 m and d = 1 m it is 4 m. In both pictures the two paths lean toward the middle at the end, equally steeply.",
    },
    plan: [
      "One magnet: 1/f = q G L/p, or f = (p/q)/(G L).",
      "Follow the particle: at each magnet its path turns by its distance there over f. In between it flies straight.",
      "Pair: focal length f²/d, inward in both directions.",
      "Long row: 2 cos μ = 2 − d²/f², with μ from one squeezing magnet to the next. It needs f above d/2.",
    ],
    say: {
      ask: "One magnet squeezes, the next one spreads just as strongly. Why don't they cancel?",
      points: ["The push of such a magnet grows with the distance from the middle", "After the squeezing magnet the particle is closer to the middle, so the spreading one pushes it less", "If the spreading one comes first, the particle is farther out when it is squeezed", "So the squeezing push is the stronger one either way"],
      model: "They would cancel if the particle passed both at the same distance from the middle. But the push grows with this distance. If it is squeezed first, it comes to the spreading magnet closer to the middle and gets a weaker push there. If it is spread first, it comes to the squeezing magnet farther out and gets a stronger one. So the squeezing wins in both orders. The way between the two makes the difference.",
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
            question: `In a magnet with four poles the field grows by ${G} tesla for each meter from the middle. The magnet is ${L} m long. For the particles of the beam p/q is ${pq} tesla meters. How large is its focal length?`,
            right: { value: f, why: `1/f = q G L/p, so f = ${pq} / (${G} × ${L}) = ${num(f)} m.` },
            wrong: [
              { value: 1 / f, why: "That is 1/f, the strength. Turn it over.", mistake: "upside-down", work: [`${G} × ${L} / ${pq} = ${num(1 / f)}`] },
              { value: pq / G, why: "The length of the magnet is missing. A longer one bends the path more.", mistake: "one-change", work: [`${pq} / ${G} = ${num(pq / G)} m`] },
              { value: (pq * L) / G, why: "The length stood above the line. But a longer magnet is a stronger lens, with a shorter focal length.", mistake: "upside-down", work: [`${pq} × ${L} / ${G} = ${num((pq * L) / G)} m`] },
            ],
            typed: { unit: "m", hint: "1/f = q G L/p. You are given p/q." },
            solution: ["The path of a particle at the distance x is turned by q G L x/p. A lens turns it by x/f.", `So 1/f = q G L/p, and f = (p/q)/(G L).`, `${pq} / (${G} × ${L}) = ${pq} / ${num(G * L)} = ${num(f)} m.`],
            sense: "Twice the momentum would make the lens half as strong. So when a ring speeds its particles up, the currents in these magnets have to rise too.",
            proof: () => { const x = 0.01, v = 1, p = pq; let side = 0; for (let i = 0; i < 1000; i++) side += (v * G * x * (L / v)) / 1000; return x / (side / p); },
          };
        }
        const f = r.pick([3, 4, 5, 6, 8, 10, 12]), d = r.pick([1, 1.5, 2, 2.5, 3, 4]), x = r.pick([2, 3, 4, 5, 8, 10, 12]);
        if (d >= f * 0.8) return null;
        if (kind === 1) return {
          question: `A squeezing magnet and a spreading one both have a focal length of ${f} m. They stand ${d} m apart. What is the focal length of the pair?`,
          right: { value: (f * f) / d, why: `The pair has f²/d = ${f * f} / ${d} = ${num((f * f) / d)} m, inward in both directions.` },
          wrong: [
            { value: f / 2, why: "That would be two squeezing magnets right behind each other. One of these spreads.", mistake: "sign-decides", work: [`${f} / 2 = ${num(f / 2)} m`] },
            { value: f / d, why: "The focal length has to be squared. As it stands, the result is not even a length.", mistake: "not-in-step", work: [`${f} / ${d} = ${num(f / d)}`] },
            { value: (d * d) / f, why: "The two letters changed places. A longer way between them makes the pair stronger.", mistake: "upside-down", work: [`${d}² / ${f} = ${num((d * d) / f)} m`] },
            { value: d, why: "That is only the way between them. How strong the magnets are must count as well.", mistake: "one-change" },
          ],
          typed: { unit: "m", hint: "What is left of the two turns is x d/f². A lens turns the path by x/F." },
          solution: [`The first one turns the path by x/f, the second one the other way, by a little less, since the particle is at x (1 − d/f) there.`, "What is left is x/f − x (1 − d/f)/f = x d/f².", `A lens with the focal length F turns it by x/F. So F = f²/d = ${f * f} / ${d} = ${num((f * f) / d)} m.`],
          sense: "It is longer than f. The pair is weaker than one of the magnets alone, but it squeezes in both directions.",
          proof: () => -x / trace(x, [[0, 1 / f], [d, -1 / f]], d)[1],
        };
        const first = r.chance(0.5), value = first ? x * (1 - d / f) : x * (1 + d / f);
        return {
          question: `A particle flies in level, ${x} mm from the middle. A magnet with a focal length of ${f} m ${first ? "squeezes" : "spreads"} there. How far from the middle is the particle when it comes to the next magnet, ${d} m farther on?`,
          right: { value, why: `Its path is turned by ${x}/${f} mm for each meter, so on ${d} m it moves ${num((x * d) / f)} mm ${first ? "inward" : "outward"}.` },
          wrong: [
            { value: first ? x * (1 + d / f) : x * (1 - d / f), why: first ? "This magnet squeezes, so the path turns toward the middle." : "This magnet spreads, so the path turns away from the middle.", mistake: "swapped-sides", work: [`${x} ${first ? "+" : "−"} ${num((x * d) / f)} = ${num(first ? x * (1 + d / f) : x * (1 - d / f))} mm`] },
            { value: (x * d) / f, why: "That is how far it has moved on the way. It started somewhere already.", mistake: "stopped-early", work: [`${x} × ${d} / ${f} = ${num((x * d) / f)} mm`] },
            { value: first ? x - x / f : x + x / f, why: `That is the place after 1 m. The next magnet stands ${d} m farther on.`, mistake: "one-change", work: [`${x} ${first ? "−" : "+"} ${num(x / f)} = ${num(first ? x - x / f : x + x / f)} mm`] },
          ],
          typed: { unit: "mm", hint: "A lens turns the path by x/f. How far does it move sideways on the way to the next one?" },
          solution: [`The magnet turns the path by x/f: ${x} / ${f} = ${num(x / f)} mm sideways for each meter forward.`, `On ${d} m that is ${num((x * d) / f)} mm, ${first ? "toward" : "away from"} the middle.`, `So it is at ${x} ${first ? "−" : "+"} ${num((x * d) / f)} = ${num(value)} mm.`],
          sense: first ? "It comes to the next magnet closer to the middle, so there it gets a weaker push." : "It comes to the next magnet farther out, so there it gets a stronger push.",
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
            question: `A particle flies in level, ${x} mm from the middle, through two magnets that stand ${d} m apart. The first one ${first ? "squeezes and the second spreads" : "spreads and the second squeezes"}, both with a focal length of ${f} m. How far from the middle is it ${more} m behind the second one? (If it has crossed over to the other side, give it a minus.)`,
            right: { value, why: `At the second magnet it is at ${num(mid, 4)} mm. Behind it the path leans inward by x d/f² = ${num(lean, 4)} mm for each meter, so on ${more} m it moves by ${num(lean * more)} mm${value < 0 ? ", across the middle and out on the other side" : ""}.` },
            wrong: [
              { value: mid, why: "That is where it passes the second magnet. Behind it the path still leans inward.", mistake: "stopped-early", work: [`${x} ${first ? "−" : "+"} ${num((x * d) / f)} = ${num(mid, 4)} mm`] },
              { value: x - lean * more, why: "You used the pair as one thin lens at the first place. But on the way between the magnets the particle has already moved.", mistake: "one-change", work: [`${x} − ${num(lean, 4)} × ${more} = ${num(x - lean * more)} mm`] },
              { value: alone, why: "You left out what the second magnet does. It turns the path the other way.", mistake: "one-change", work: [`${num(mid, 4)} ${first ? "−" : "+"} ${num(x / f, 4)} × ${more} = ${num(alone)} mm`] },
              { value: mid + lean * more, why: "What is left of the two turns points inward, in either order.", mistake: "sign-decides", work: [`${num(mid, 4)} + ${num(lean * more)} = ${num(mid + lean * more)} mm`] },
            ],
            typed: { unit: "mm", hint: "Go step by step: the turn at the first magnet, the place at the second, the turn there, and then straight on." },
            solution: [`First magnet: ${x}/${f} = ${num(x / f, 4)} mm ${first ? "inward" : "outward"} for each meter. After ${d} m the particle is at ${num(mid, 4)} mm.`, `Second magnet: ${num(mid, 4)}/${f} = ${num(mid / f, 4)} mm ${first ? "outward" : "inward"} for each meter.`, `Together the path now leans inward by ${first ? `${num(x / f, 4)} − ${num(mid / f, 4)}` : `${num(mid / f, 4)} − ${num(x / f, 4)}`} = ${num(lean, 4)} mm for each meter.`, `After ${more} m: ${num(mid, 4)} − ${num(lean, 4)} × ${more} = ${num(value)} mm.${value < 0 ? " The minus says that it has crossed the middle." : ""}`],
            sense: `The lean is the same in both orders. It is that of a lens with a focal length of ${f}²/${d} = ${num((f * f) / d)} m.`,
            proof: () => trace(x, first ? [[0, 1 / f], [d, -1 / f]] : [[0, -1 / f], [d, 1 / f]], d + more)[0],
          };
        }
        const pq = r.pick([10, 12, 15, 20, 30]), G = r.pick([10, 15, 20, 25]), L = r.pick([0.2, 0.25, 0.3, 0.4]), g = pq / (G * L), F = (g * g) / d;
        if (d > 0.8 * g || F > 200) return null;
        return {
          question: `Two magnets with four poles stand ${d} m apart, the second turned by a quarter. Each is ${L} m long, and its field grows by ${G} tesla for each meter from the middle. For the beam p/q is ${pq} tesla meters. What is the focal length of the pair?`,
          right: { value: F, why: `One magnet has f = ${pq} / (${G} × ${L}) = ${num(g)} m, and the pair f²/d = ${num(F)} m.` },
          wrong: [
            { value: g, why: "That is the focal length of one magnet. The pair has f²/d.", mistake: "stopped-early", work: [`${pq} / (${G} × ${L}) = ${num(g)} m`] },
            { value: g / 2, why: "Turned by a quarter, the second one does the opposite of the first. So they do not add up like two equal lenses.", mistake: "sign-decides", work: [`${num(g)} / 2 = ${num(g / 2)} m`] },
            { value: g / d, why: "The f has to be squared. Without the square the result is not a length.", mistake: "not-in-step", work: [`${num(g)} / ${d} = ${num(g / d)}`] },
          ],
          typed: { unit: "m", hint: "First the focal length of one magnet, f = (p/q)/(G L). Then f²/d for the pair." },
          solution: [`One magnet: f = (p/q)/(G L) = ${pq} / ${num(G * L)} = ${num(g)} m.`, "Turned by a quarter, the second one spreads where the first one squeezes.", `What is left is a lens with f²/d = ${num(g * g)} / ${d} = ${num(F)} m, in both directions.`],
          sense: "Closer together would make the pair weaker, not stronger. At no distance at all the two would really cancel.",
          proof: () => { const k = (G * L) / pq; return -1 / trace(1, [[0, -k], [d, k]], d)[1]; },
        };
      }
      const kind = r.int(0, 2), d = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 20]);
      /** A long row, squeezing and spreading in turn. The place at each squeezing lens. */
      const row = (f: number, count: number) => { const places = [1]; let x = 1, lean = -0.5 / f; for (let i = 1; i < 2 * count; i++) { x += lean * d; lean += (i % 2 ? 1 : -1) * (x / f); if (i % 2 === 0) places.push(x); } return places; };
      if (kind === 0) {
        const count = r.pick([3, 4, 5, 6, 8, 9, 10, 12]), mu = TAU / count, f = d / (2 * Math.sin(mu / 2)), askAngle = r.chance(0.3), value = askAngle ? 360 / count : count;
        return {
          question: `In a long row magnets squeeze and spread in turn, each ${d} m from the next, with a focal length of ${num(f, 4)} m. A stray particle swings about the middle. ${askAngle ? "By how many degrees does its swing go on from one squeezing magnet to the next?" : "After how many squeezing magnets has it made one full swing?"} Use 2 cos μ = 2 − d²/f².`,
          right: { value, why: `d²/f² = ${num((d * d) / (f * f))}, so cos μ = ${num(Math.cos(mu))} and μ = ${num(360 / count)}°.${askAngle ? "" : ` And 360 / ${num(360 / count)} = ${count}.`}` },
          wrong: [
            ...(askAngle ? [{ value: 180 / count, why: "That is for one gap, from a squeezing magnet to the spreading one behind it. From one squeezing magnet to the next it is twice as much.", mistake: "stopped-early" }] : [{ value: 2 * count, why: "You counted the spreading magnets as well. The angle μ is for the way from one squeezing magnet to the next.", mistake: "stopped-early", work: [`2 × ${count} = ${2 * count}`] }, { value: 360 / count, why: "That is the angle from one to the next, in degrees. How often does it fit into a full swing?", mistake: "stopped-early", work: [`μ = ${num(360 / count)}°`] }]),
            { value: askAngle ? mu : count / 2, why: askAngle ? "That is the angle in radians. The question asks for degrees." : "That is half a swing. The particle is on the other side of the middle then, and not back yet.", mistake: askAngle ? "units-slip" : "stopped-early" },
            ...(askAngle ? [{ value: 180 - 360 / count, why: "The sign was lost: cos μ is 1 minus half of d²/f², and not the other way around.", mistake: "sign-decides" }] : []),
          ],
          typed: { unit: askAngle ? "°" : "magnets", hint: "Work out d²/f² first, then cos μ. Which angle has this cosine?" },
          solution: [`d²/f² = ${d * d} / ${num(f * f)} = ${num((d * d) / (f * f))}.`, `2 cos μ = 2 − ${num((d * d) / (f * f))}, so cos μ = ${num(Math.cos(mu))}.`, `The angle with this cosine is ${num(360 / count)}°.`, ...(askAngle ? [] : [`A full swing is 360°, and 360 / ${num(360 / count)} = ${count} squeezing magnets.`])],
          sense: `f is ${count === 6 ? "as large as d" : `${num(f / d)} times d`}, more than half of it. So the particle does swing and is not thrown out.`,
          // At the first squeezing lens the stray is at the top of its swing. Where is it at the next one?
          proof: () => { const x = row(f, 2), angle = (Math.acos(x[1] / x[0]) * 360) / TAU; return askAngle ? angle : 360 / angle; },
        };
      }
      if (kind === 1) {
        const pq = r.pick([10, 20, 30, 50, 100]), L = r.pick([0.25, 0.4, 0.5, 0.8, 1]), G = (2 * pq) / (L * d);
        if (G > 120 || G < 2) return null;
        return {
          question: `In a ring magnets squeeze and spread in turn, each ${d} m from the next and ${L} m long. For the beam p/q is ${pq} tesla meters. By how many tesla per meter may the field grow at most, before the row throws the particles out?`,
          right: { value: G, why: `The focal length must stay above d/2 = ${d / 2} m. With f = (p/q)/(G L) that means G below ${pq} / (${d / 2} × ${L}) = ${num(G)}.` },
          wrong: [
            { value: G / 2, why: "The ½ was lost: you took f = d as the limit. The row still holds there, with 6 squeezing magnets for a swing. The limit is f = d/2.", mistake: "lost-factor", work: [`${pq} / (${d} × ${L}) = ${num(G / 2)}`] },
            { value: (2 * pq) / d, why: "The length of the magnets is missing. It counts just as the growth of the field does.", mistake: "one-change", work: [`${pq} / ${d / 2} = ${num((2 * pq) / d)}`] },
            { value: 2 * G, why: "You went to d/4. There the particles are long gone.", mistake: "more-is-better", work: [`${pq} / (${d / 4} × ${L}) = ${num(2 * G)}`] },
          ],
          typed: { unit: "T/m", hint: "How short may the focal length be in such a row? Then use f = (p/q)/(G L)." },
          solution: ["A cosine cannot go below −1. So d²/f² in 2 cos μ = 2 − d²/f² must stay below 4, and f above d/2.", `Here f must be more than ${d / 2} m.`, `f = (p/q)/(G L), so G = (p/q)/(f L) = ${pq} / (${d / 2} × ${L}) = ${num(G)} tesla per meter at most.`],
          sense: "Stronger magnets hold the beam more tightly, up to this limit. Real rings stay well below it.",
          // Try stronger and stronger magnets, and see when a particle no longer stays.
          proof: () => { let low = 0, high = 4 * G; for (let i = 0; i < 40; i++) { const g = (low + high) / 2, far = Math.max(...row(pq / (g * L), 400).map(Math.abs)); if (far < 1e4) low = g; else high = g; } return low; },
        };
      }
      const s = r.pick([1.5, 2, 2.5, 3, 4, 5]), f = d / Math.sqrt(2 + s + 1 / s), m = r.pick([2, 3, 4]), grown = s ** m;
      if (grown > 200) return null;
      return {
        question: `Someone makes the magnets of a long row too strong. They squeeze and spread in turn, each ${d} m from the next, with d²/f² = ${num(2 + s + 1 / s, 4)}. From one squeezing magnet to the next the distance of a stray from the middle is multiplied by a number s with s + 1/s = 2 − d²/f². How many times as far out is it after ${m} more squeezing magnets? Take the s that makes it grow, and give the size without the sign.`,
        right: { value: grown, why: `s + 1/s = ${num(-s - 1 / s, 4)} is solved by s = −${num(s)}. After ${m} magnets the distance is ${num(s)} to the power ${m} = ${num(grown)} times as large.` },
        wrong: [
          { value: s * m, why: "Each magnet multiplies what is there by then. So the numbers have to be multiplied and not added.", mistake: "not-in-step", work: [`${num(s)} × ${m} = ${num(s * m)}`] },
          { value: s, why: "That is for one step from squeezing magnet to squeezing magnet.", mistake: "stopped-early", work: [`s = −${num(s)}`] },
          { value: (s + 1 / s) ** m, why: "The number on the right is s + 1/s, not s itself.", mistake: "stopped-early", work: [`${num(s + 1 / s, 4)} to the power ${m} = ${num((s + 1 / s) ** m)}`] },
        ],
        typed: { unit: "times", hint: "Try easy negative numbers for s, such as −2, −3 or −4, until s + 1/s comes out right." },
        solution: [`2 − ${num(2 + s + 1 / s, 4)} = ${num(-s - 1 / s, 4)}. This is below −2, so no cosine fits, and the particle does not swing.`, `Look for s with s + 1/s = ${num(-s - 1 / s, 4)}. It is s = −${num(s)}, since −${num(s)} − ${num(1 / s)} = ${num(-s - 1 / s, 4)}.`, "The minus says that it is on the other side of the middle each time.", `After ${m} squeezing magnets: ${num(s)} multiplied ${m} times by itself is ${num(grown)}.`],
        sense: `f is only ${num(f / d)} times d here, less than one half. A beam as wide as a hair would soon hit the wall.`,
        // Let a stray fly through a long row until only the growing part is left.
        proof: () => { const x = row(f, 40); return Math.abs(x[30 + m] / x[30]); },
      };
    },
  },
  {
    id: "shaken-stick", name: "A quick shake that holds",
    spot: "Something that would fall or run away is held by a push that flips quickly: a stick on a shaking foot, or an ion in a trap. The question is how fast the shaking must be, or how strongly it holds.",
    teach: [
      "Put a ball on a saddle, and it rolls off to one side. Now put the saddle on a turntable and spin it quickly. The ball stays! Each side that would let it down turns into a side that lifts it before the ball gets far. Good push and bad push take turns, and on average the good one wins.",
      "Why does it win? Because the ball or the stick trembles along with the shaking, and always in such a way that it is a little farther out when the good push comes. A push that grows with the distance is then stronger. It is the trick of the two magnets once more, now in time and not along a beam.",
      "For a stick of length L whose foot shakes up and down by A, the push back is on average ω² A²/(2 L), and gravity tips with g. The shaking wins if ω A is more than √(2 g L). That is easy to remember: the foot must at its fastest be faster than a stone that has fallen the length of the stick. For 20 cm that is 2 m/s.",
    ],
    see: {
      demo: { plot: "notrap" },
      guess: "First see why a field that stands still is not enough. Two equal charges sit to the left and the right, the four extra ones are at 0. A small charge of the same sign lies in the center. If it strays toward one of the two, does it go uphill or downhill? And if it strays straight across? Then give the extra charges a strength of 1 and look for a way out.",
      saw: "Toward the first pair it goes uphill, so the charge comes back. Straight across it goes downhill, and it is gone: a saddle. With a strength of 1 both of these ways go uphill. But between all the charges there is still a way down. A field at rest always leaves a way out. So let it flip quickly, and each way out becomes a way back before the charge has got far.",
    },
    plan: [
      "Find the speed to beat: √(2 g L), with L in meters.",
      "Find the greatest speed of the foot: 2π × shakes per second × A.",
      "Set them equal for the limit, and solve for what is asked.",
      "For how strongly it is held: compare ω² A²/(2 L) with g.",
      "Check: a longer stick and a smaller shake both need quicker shaking.",
    ],
    say: {
      ask: "Half of the time the shaking foot pushes the stick over, and half of the time it pushes it back. Why isn't the result zero?",
      points: ["The two pushes are nearly equally strong", "The stick leans a bit more when the foot is up, and a bit less when it is down", "The push back comes while the foot is up", "A push on a stick that leans more has more effect, so the push back wins"],
      model: "It would be zero if the stick leaned equally at both times. But it trembles with the shaking. When the foot goes up, the weight on top is moved outward a little, so the stick leans more. Just then the push goes back toward upright. When the foot is down, the push tips the stick over, but it leans less at that moment. So the push back always gets the larger lean, and wins a little on every shake.",
    },
    step: "Why the push back wins",
    before: { lesson: "harmonic-oscillator", what: "why a swing follows the shadow of a point on a circle, and why its greatest speed is A ω" },
    make: (r, level): Made | null => {
      /** The push on the lean, averaged over one shake: gravity on the foot times the lean with its tremble. Minus means back toward upright. */
      const average = (w: number, A: number, L: number, g = G) => area((t) => { const y = A * Math.cos(t); return (g - w * w * y) * (1 + y / L); }, 0, TAU, 60) / TAU;
      const thing = r.pick(["A light stick with a weight on top", "A thin rod with a ball on top", "An upside-down toy pendulum with a light rod"]);
      if (level === 1) {
        if (r.chance(0.5)) {
          const L = r.pick([5, 8, 10, 12, 15, 25, 30, 40, 45, 50, 60, 80, 100]), v = Math.sqrt((2 * G * L) / 100);
          return {
            question: `${thing} is ${L} cm long. Its foot is shaken quickly up and down. What speed must the foot reach on each shake, at least, to keep it upright?`,
            right: { value: v, why: `√(2 g L) = √(2 × 9.8 × ${L / 100}) = ${num(v)} m/s.` },
            wrong: [
              { value: v / Math.SQRT2, why: "The 2 under the root is missing. On average only half of the largest effect is left, and that is where it comes from.", mistake: "lost-factor", work: [`√(9.8 × ${L / 100}) = ${num(v / Math.SQRT2)} m/s`] },
              { value: v * v, why: "The root is still missing. This is the square of the speed.", mistake: "stopped-early", work: [`2 × 9.8 × ${L / 100} = ${num(v * v)}`] },
              { value: v * 10, why: "The length went in as centimeters. With 9.8 m/s² it has to be in meters.", mistake: "units-slip", work: [`√(2 × 9.8 × ${L}) = ${num(v * 10)}`] },
            ],
            typed: { unit: "m/s", hint: "The foot must be faster than a stone that has fallen the length of the stick." },
            solution: ["It stands if the greatest speed of the foot is more than √(2 g L).", `√(2 × 9.8 × ${L / 100}) = √${num(v * v)} = ${num(v)} m/s.`],
            sense: `That is the speed of a stone that has fallen ${L} cm. As long as the shakes are small next to the length, their size does not matter for this, only their speed.`,
            proof: () => { const b = moving({ y: L / 100 }, () => [0, -G], (q) => q.y <= 0, 1e-4); return -b.vy; },
          };
        }
        const f = r.pick([20, 25, 30, 40, 50, 60, 80, 100]), A = r.pick([0.2, 0.3, 0.4, 0.5, 0.8, 1, 1.5, 2]), v = (TAU * f * A) / 100;
        // The rule holds for shakes that are small next to the stick. And nobody shakes a stick of many meters.
        if (v * v < 10 * G * (A / 100) || v > 7) return null;
        return {
          question: `The foot of a stick shakes ${f} times a second, ${A} cm above and ${A} cm below the middle. How fast is it at its fastest?`,
          right: { value: v, why: `2π × ${f} × ${A / 100} = ${num(v)} m/s.` },
          wrong: [
            { value: (f * A) / 100, why: "The 2π is missing. Think of a point on a circle that goes around once in each shake: its way is 2π A.", mistake: "units-slip", work: [`${f} × ${A / 100} = ${num((f * A) / 100)} m/s`] },
            { value: (4 * f * A) / 100, why: "That is the average speed: 4 times A in each shake. In the middle it is faster than that.", mistake: "stopped-early", work: [`4 × ${A / 100} × ${f} = ${num((4 * f * A) / 100)} m/s`] },
            { value: v * 100, why: "That is in centimeters per second.", mistake: "units-slip", work: [`2π × ${f} × ${A} = ${num(v * 100)}`] },
          ],
          typed: { unit: "m/s", hint: "A swing is like the shadow of a point on a circle with the radius A. How far does that point go in a second?" },
          solution: ["A shake is the shadow of a point on a circle of radius A, once around for each shake.", `In a second the point goes ${f} × 2π × ${A / 100} m = ${num(v)} m. In the middle of the shake the shadow is just as fast.`],
          sense: `It could hold up a stick of ${num((v * v * 100) / (2 * G))} cm at most.`,
          proof: () => { const at = (t: number) => (A / 100) * Math.sin(TAU * f * t); let most = 0; for (let i = 0; i < 500; i++) { const t = i / 500 / f, d = 1e-4 / f; most = Math.max(most, (at(t + d) - at(t - d)) / (2 * d)); } return most; },
        };
      }
      if (level === 2) {
        const A = r.pick([0.2, 0.3, 0.4, 0.5, 0.8, 1, 1.2, 1.5, 2]);
        if (r.chance(0.6)) {
          const L = r.pick([6, 8, 10, 12, 15, 25, 30, 40, 50, 60]), v = Math.sqrt((2 * G * L) / 100), f = v / (TAU * (A / 100));
          if (A > 0.12 * L || f > 200) return null;
          return {
            question: `${thing} is ${L} cm long. Its foot is shaken ${A} cm above and ${A} cm below the middle. How many shakes a second does it need, at least, to stand?`,
            right: { value: f, why: `The foot must reach √(2 g L) = ${num(v, 4)} m/s, and ${num(v, 4)} / (2π × ${A / 100}) = ${num(f)}.` },
            wrong: [
              { value: v / (A / 100), why: "That is ω, in radians each second. One shake is 2π radians.", mistake: "units-slip", work: [`${num(v, 4)} / ${A / 100} = ${num((100 * v) / A)}`] },
              { value: f / Math.SQRT2, why: "The 2 under the root is missing.", mistake: "lost-factor", work: [`√(9.8 × ${L / 100}) = ${num(v / Math.SQRT2)} m/s`] },
              { value: f / 2, why: `You took the whole way from bottom to top, ${2 * A} cm, as the size of the swing. It is counted from the middle.`, mistake: "swapped-sides", work: [`${num(v, 4)} / (2π × ${(2 * A) / 100}) = ${num(f / 2)}`] },
              { value: v, why: "That is the speed the foot must reach, in m/s. How many shakes a second make it that fast?", mistake: "stopped-early", work: [`√(2 × 9.8 × ${L / 100}) = ${num(v, 4)}`] },
            ],
            typed: { unit: "per second", hint: "First √(2 g L) with L in meters. Then the greatest speed of the foot is 2π × shakes per second × A." },
            solution: [`The speed to beat: √(2 × 9.8 × ${L / 100}) = ${num(v, 4)} m/s.`, `The foot at its fastest: 2π × f × ${A / 100} m.`, `Set them equal: f = ${num(v, 4)} / (2π × ${A / 100}) = ${num(f)} shakes a second.`],
            sense: f > 25 ? "A hand cannot do that, but a small motor can." : "That is quick, but a motor does it easily.",
            proof: () => solve((x) => -average(TAU * x, A / 100, L / 100), 0.1, 2000),
          };
        }
        const f = r.pick([20, 25, 30, 40, 50, 60, 80, 100]), v = (TAU * f * A) / 100, L = (v * v) / (2 * G) * 100;
        if (L < 8 * A || L > 150) return null;
        return {
          question: `A motor shakes the foot of a light stick ${f} times a second, ${A} cm above and ${A} cm below the middle. There is a weight on top. How long may the stick be at most, so that it still stands?`,
          right: { value: L, why: `The foot is at most ${num(v, 4)} m/s fast, and L = v²/(2 g) = ${num(L / 100)} m.` },
          wrong: [
            { value: 2 * L, why: "The 2 in √(2 g L) was lost.", mistake: "lost-factor", work: [`${num(v, 4)}² / 9.8 = ${num((2 * L) / 100)} m`] },
            { value: L / (TAU * TAU), why: "The 2π in the speed of the foot is missing.", mistake: "units-slip", work: [`${f} × ${A / 100} = ${num((f * A) / 100)} m/s`] },
            { value: (100 * v) / (2 * G), why: "The speed has to be squared.", mistake: "not-in-step", work: [`${num(v, 4)} / 19.6 = ${num(v / (2 * G))}`] },
          ],
          typed: { unit: "cm", hint: "How fast is the foot at its fastest? From which height must a stone fall to be as fast?" },
          solution: [`The foot at its fastest: 2π × ${f} × ${A / 100} = ${num(v, 4)} m/s.`, "The stick stands if this is more than √(2 g L).", `At the limit L = v²/(2 g) = ${num(v, 4)}² / 19.6 = ${num(L / 100)} m, or ${num(L)} cm.`],
          sense: "A longer stick needs more. Twice the shaking speed would hold one four times as long.",
          proof: () => 100 * solve((x) => average(TAU * f, A / 100, x), 1e-3, 50),
        };
      }
      const kind = r.int(0, 2), L = r.pick([10, 15, 20, 25, 30, 40]), A = r.pick([0.4, 0.5, 0.8, 1, 1.5]), a = A / 100, l = L / 100;
      if (A > 0.1 * L) return null;
      if (kind === 0) {
        const [place, g, g6] = r.pick([["on the Moon", 1.62, "1.62"], ["on Mars", 3.72, "3.72"], ["on a planet with 3 times the gravity of the Earth", 29.4, "29.4"]] as const), v = Math.sqrt(2 * g * l), f = v / (TAU * a), here = Math.sqrt(2 * G * l) / (TAU * a);
        return {
          question: `On the Earth a stick of ${L} cm with a weight on top needs ${num(here, 4)} shakes a second to stand, with ${A} cm up and down from the middle. How many does it need ${place}, where g is ${g6} m/s²?`,
          right: { value: f, why: `The number goes with √g: ${num(here, 4)} × √(${g6}/9.8) = ${num(f)}.` },
          wrong: [
            { value: (here * g) / G, why: "You let it go in step with gravity. But g stands under a root.", mistake: "not-in-step", work: [`${num(here, 4)} × ${g6} / 9.8 = ${num((here * g) / G)}`] },
            { value: here, why: "The stick is the same and so is its mass. But what tips it over is gravity, and that is different there.", mistake: "one-change" },
            { value: (here * here) / f, why: "You turned it over. Weaker gravity is easier to beat, stronger gravity harder.", mistake: "upside-down", work: [`${num(here, 4)} × √(9.8/${g6}) = ${num((here * here) / f)}`] },
          ],
          typed: { unit: "per second", hint: "The foot must reach √(2 g L). What changes there, and by which factor?" },
          solution: ["The limit is 2π × f × A = √(2 g L). A and L are the same as on the Earth.", "So f goes with the square root of g.", `√(${g6}/9.8) = ${num(Math.sqrt(g / G), 4)}, and ${num(here, 4)} × ${num(Math.sqrt(g / G), 4)} = ${num(f)} shakes a second.`],
          sense: g < G ? "Where nothing falls, the slightest shake would do." : "The shaking has to beat the falling, so stronger gravity asks for more.",
          proof: () => solve((x) => -average(TAU * x, a, l, g), 0.05, 2000),
        };
      }
      const limit = Math.sqrt(2 * G * l) / (TAU * a), f = r.pick([40, 50, 60, 80, 100]), w = TAU * f, back = (w * a) ** 2 / (2 * l);
      if (f < 1.15 * limit || f > 5 * limit) return null;
      if (kind === 1) {
        const slow = Math.sqrt((back - G) / l) / TAU;
        return {
          question: `The foot of a stick of ${L} cm, with a weight on top, shakes up and down ${f} times a second, ${A} cm above and ${A} cm below the middle. The stick stands. Give it a small push, and it swings slowly about upright, for the lean has on average the acceleration −(lean/L) × (ω² A²/(2 L) − g). How many of these slow swings does it make in a second?`,
          right: { value: slow, why: `ω² A²/(2 L) − g = ${num(back, 4)} − 9.8 = ${num(back - G, 4)}. Divided by L, then the root: ${num(slow * TAU, 4)} radians each second, or ${num(slow)} swings.` },
          wrong: [
            { value: slow * TAU, why: "That is in radians each second. One swing has 2π of them.", mistake: "units-slip", work: [`√(${num(back - G, 4)} / ${l}) = ${num(slow * TAU, 4)}`] },
            { value: Math.sqrt(back / l) / TAU, why: "You left out gravity. It still tips the stick over and takes away a part of the hold.", mistake: "one-change", work: [`√(${num(back, 4)} / ${l}) / (2π) = ${num(Math.sqrt(back / l) / TAU)}`] },
            { value: Math.sqrt((2 * back - G) / l) / TAU, why: "The ½ is missing. The average of y² is only half of A².", mistake: "lost-factor", work: [`ω² A²/L − g = ${num(2 * back - G)}`] },
          ],
          typed: { unit: "per second", hint: "It is a spring: acceleration = −(number) × lean. The root of this number is the radians each second." },
          solution: [`ω = 2π × ${f} = ${num(w)}, and ω A = ${num(w * a, 4)} m/s.`, `ω² A²/(2 L) = ${num(w * a, 4)}² / ${2 * l} = ${num(back, 4)} m/s². Gravity takes away 9.8, so ${num(back - G, 4)} is left.`, `The lean has the acceleration −${num((back - G) / l, 4)} × lean, like a mass on a spring.`, `√${num((back - G) / l, 4)} = ${num(slow * TAU, 4)} radians each second. Divided by 2π that is ${num(slow)} swings.`],
          sense: `It is much slower than the ${f} shakes. That is why it was right to look only at the average.`,
          proof: () => { const k = -average(w, a, l) / l; return 1 / (4 * moving({ x: 1 }, (b) => [-k * b.x, 0], (b) => b.x <= 0, 1e-4).t); },
        };
      }
      const lean = r.pick([0.05, 0.1, 0.2]), W = round(w * w * a), top = lean * (1 + a / l), low = lean * (1 - a / l), value = top * (W - G) - low * (W + G);
      return {
        question: `A stick of ${L} cm leans by ${lean} radians on average. Its foot shakes ${A} cm up and ${A} cm down, so quickly that its greatest acceleration is ${num(W)} m/s². With the foot at the top the stick leans by A/L of this more, at the bottom by as much less. Lean times pull is the push across the stick. By how much is the push back at the top larger than the push away at the bottom, in m/s²?`,
        right: { value, why: `Top: ${num(top, 5)} × (${num(W)} − 9.8) = ${num(top * (W - G), 4)} back. Bottom: ${num(low, 5)} × (${num(W)} + 9.8) = ${num(low * (W + G), 4)} away.` },
        wrong: [
          { value: 2 * G * lean, why: "You let the stick lean equally at both times. Then only gravity is left, and it would tip the stick over.", mistake: "equal-means-cancel", work: [`${lean} × (${num(W)} + 9.8) − ${lean} × (${num(W)} − 9.8) = ${num(2 * G * lean)}`] },
          { value: (top - low) * W, why: "You left out gravity. At the top it works against the push back, at the bottom it helps to tip the stick.", mistake: "one-change", work: [`(${num(top, 5)} − ${num(low, 5)}) × ${num(W)} = ${num((top - low) * W)}`] },
          { value: top * (W - G), why: "That is the push back at the top. The push away at the bottom has to be taken from it.", mistake: "stopped-early", work: [`${num(top, 5)} × ${num(W - G, 5)} = ${num(top * (W - G), 4)}`] },
        ],
        typed: { unit: "m/s²", hint: "At the top the pull is upside down, with greatest acceleration minus g. At the bottom it is greatest acceleration plus g." },
        solution: [`A/L = ${A}/${L} = ${num(a / l, 4)}. So at the top the stick leans by ${lean} × ${num(1 + a / l, 5)} = ${num(top, 5)}, at the bottom by ${lean} × ${num(1 - a / l, 5)} = ${num(low, 5)}.`, `At the top the foot is slowed down with ${num(W)} m/s², and things on it fall upward: ${num(W)} − 9.8 = ${num(W - G, 5)}.`, `At the bottom gravity and shaking add up: ${num(W)} + 9.8 = ${num(W + G, 5)}.`, `Back: ${num(top, 5)} × ${num(W - G, 5)} = ${num(top * (W - G), 4)}. Away: ${num(low, 5)} × ${num(W + G, 5)} = ${num(low * (W + G), 4)}.`, `The push back wins by ${num(value)} m/s².`],
        sense: "The two pushes are nearly equal, and the small difference in the lean decides. All the holding comes from this little rest.",
        proof: () => 2 * lean * ((a / l) * W - G),
      };
    },
  },
  {
    id: "crossed-fields", name: "Drift across two fields",
    spot: "An electric and a magnetic field act at once, at a right angle: a speed filter, a drift, arches, or finding out what a particle is made of.",
    teach: [
      "A weather map shows a low in the middle. The air wants to run straight into it. But the Earth turns, and that bends every wind to the side, the more the faster it blows. So in the end the air runs around the low, along the lines of equal pressure, and not down into it. A charge in crossed fields does the same. E is the slope, B does the bending, and the charge drifts across the slope.",
      "How fast? There is one speed at which the two pushes cancel: q v B = q E, so v = E/B. With 500 volts per meter and 0.002 tesla that is 250 km/s. The charge q stands on both sides and drops out, its sign too, and the mass was never there. So electrons and protons drift the same way and equally fast.",
      "Whoever starts with another speed makes circles on top of this drift. From rest you get arches: the charge stands still for a moment at the foot of each one, and at the top it moves at twice E/B. In one loop, which takes 2π m/(q B), it moves on by E/B times this time.",
    ],
    see: {
      demo: { plot: "crossdrift" },
      guess: "An electron starts at rest in 500 volts per meter and 2 thousandths of a tesla. The steady drift is 250 km/s. How far does it get in one loop of 17.9 ns? Now start it at 250 km/s. And what will it do if you start it at 600 km/s?",
      saw: "In one loop it gets 0.45 cm along, stops for a moment, and goes on. Started at 250 km/s it follows the straight line. At 600 km/s it starts out ahead of the line, and for a part of each loop it runs backward, at up to 100 km/s. On average the drift is always the same.",
    },
    plan: [
      "Drift speed: v = E/B, in volts per meter and tesla. No charge, no mass.",
      "At another speed, the push left over on each coulomb is E − v B.",
      "The rest of the motion is a circle with the speed v − E/B, once around in 2π m/(q B).",
      "To find q/m: first the speed from E/B, then turn E off and use R = m v/(q B).",
    ],
    say: {
      ask: "Plus and minus charges are pushed in opposite directions. Why do they drift the same way in crossed fields?",
      points: ["Each force by itself does turn around with the sign", "They cancel at the speed E/B, and there the charge drops out", "At this speed neither kind feels anything", "On top of it they only make circles, in opposite senses"],
      model: "At the speed E/B, across both fields, the electric push and the magnetic one are equal and opposite. If I change the sign of the charge, both of them turn around, and they still cancel. So the speed at which nothing pushes is the same for plus and minus, and also in the same direction. Whatever else they do is a circle around this steady ride. The two kinds only circle in opposite senses.",
    },
    step: "The speed at which nothing pushes",
    before: { lesson: "fields-in-motion", what: "how electric and magnetic fields change for someone who rides along" },
    make: (r, level): Made | null => {
      const B = r.pick([0.002, 0.004, 0.005, 0.01, 0.02, 0.04, 0.05, 0.08, 0.1]), kms = r.pick([50, 100, 150, 200, 250, 300, 400, 500, 600, 800]), E = kms * 1000 * B, show = (n: number) => `${num(n)} volts per meter`;
      if (E < 100 || E > 50000) return null;
      if (level === 1) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const heavy = r.pick([["a proton", 1836], ["a helium nucleus", 7294], ["an atom of sodium that lacks one electron", 41900]] as const), other = r.pick(["electron", "muon with a negative charge"] as const), opposite = `In opposite directions, each at ${kms} km/s`, same = `In the same direction, both at ${kms} km/s`, light = `In the same direction, the ${other === "electron" ? "electron" : "muon"} much faster because it is so light`, straight = "They do not drift, they circle in one place";
          return {
            question: `${other === "electron" ? "An electron" : "A muon with a negative charge"} and ${heavy[0]} are in the same crossed fields, E = ${show(E)} and B = ${B} tesla. How do they drift?`,
            right: { text: same, value: same, why: `The drift is E/B = ${num(E)} / ${B} = ${num(kms * 1000)} m/s. Neither charge nor mass appears in it.` },
            wrong: [
              { text: opposite, value: opposite, why: "Each push turns around with the sign, that is right. But both of them do, so the speed at which they cancel is the same.", mistake: "sign-decides" },
              { text: light, value: light, why: "The mass decides how large the loops are and how long they take. It does not appear in E/B.", mistake: "mass-decides" },
              { text: straight, value: straight, why: "With B alone they would. But E carries the whole circle along, at a right angle to itself.", mistake: "one-change" },
            ],
            solution: ["Look for the speed at which nothing pushes: q v B = q E.", "The q stands on both sides and drops out, with its sign. The mass is not in it at all.", `So both drift at E/B = ${num(E)} / ${B} = ${num(kms * 1000)} m/s, in the same direction.`],
            sense: "In hot gas in space whole clouds of plus and minus drift along together like this, and no current flows.",
            // Let both of them really go through three loops, and look how far they have come.
            proof: () => { const drift = (q: number) => { const b = moving({}, (k) => [q * k.vy, q * (1 - k.vx)], (k) => k.t >= 3 * TAU, 0.002); return b.x / b.t; }, [one, two] = [drift(-1), drift(0.4)]; return one * two < 0 ? opposite : Math.abs(one / two - 1) < 0.35 ? same : light; },
          };
        }
        if (kind === 1) return {
          question: `A speed filter has crossed fields of ${show(E)} and ${B} tesla. Only particles of one speed go straight through. Which speed is it, in km/s?`,
          right: { value: kms, why: `The two pushes cancel at v = E/B = ${num(E)} / ${B} = ${num(kms * 1000)} m/s.` },
          wrong: [
            { value: kms * 1000, why: "That is in meters per second. The question asks for kilometers per second.", mistake: "units-slip", work: [`${num(E)} / ${B} = ${num(kms * 1000)} m/s`] },
            { value: E * B, why: "You multiplied. In a stronger magnetic field a slower particle already gets enough push, so B stands below.", mistake: "upside-down", work: [`${num(E)} × ${B} = ${num(E * B)}`] },
            { value: (E * B) / 1000, why: "You multiplied by the field and then changed the unit. The speed is E/B.", mistake: "upside-down", work: [`${num(E)} × ${B} / 1,000 = ${num((E * B) / 1000)}`] },
          ],
          typed: { unit: "km/s", hint: "They feel no push if q v B = q E." },
          solution: ["Electric push q E, magnetic push q v B, and they point in opposite directions.", `They cancel at v = E/B = ${num(E)} / ${B} = ${num(kms * 1000)} m/s, or ${kms} km/s.`],
          sense: "Faster ones are bent by the magnetic field, slower ones by the electric field. Both miss the hole.",
          proof: () => solve((v) => v * 1000 * B - E, 0, 1e5),
        };
        const findE = r.chance(0.5), value = findE ? E : B * 1000;
        return {
          question: findE ? `Particles with ${kms} km/s are to fly straight through crossed fields. The magnetic field is ${B} tesla. How strong must the electric field be, in volts per meter?` : `Particles with ${kms} km/s are to fly straight through crossed fields. The electric field is ${show(E)}. How strong must the magnetic field be, in thousandths of a tesla?`,
          right: { value, why: findE ? `E = v B = ${num(kms * 1000)} × ${B} = ${num(E)} V/m.` : `B = E/v = ${num(E)} / ${num(kms * 1000)} = ${B} tesla.` },
          wrong: [
            { value: findE ? E / 1000 : B * 1e6, why: "The speed went in as km/s. The formula wants m/s.", mistake: "units-slip", work: [findE ? `${kms} × ${B} = ${num(E / 1000)}` : `${num(E)} / ${kms} = ${num(E / kms)} T, or ${num((E * 1000) / kms)} thousandths`] },
            { value: findE ? (kms * 1000) / B : (kms * 1000) / E, why: "The fraction is turned over. The two pushes are equal when E = v B.", mistake: "upside-down", work: [findE ? `${num(kms * 1000)} / ${B} = ${num((kms * 1000) / B)}` : `${num(kms * 1000)} / ${num(E)} = ${num((kms * 1000) / E)}`] },
          ],
          typed: { unit: findE ? "V/m" : "thousandths of a tesla", hint: "The pushes cancel if q E = q v B." },
          solution: ["To fly straight, a particle must feel no push: q E = q v B, so E = v B.", findE ? `E = ${num(kms * 1000)} × ${B} = ${num(E)} V/m.` : `B = E/v = ${num(E)} / ${num(kms * 1000)} = ${B} tesla, or ${num(B * 1000)} thousandths.`],
          sense: findE ? `Between plates 1 cm apart that takes ${num(E / 100)} ${E === 100 ? "volt" : "volts"}.` : "A small magnet on a refrigerator door has some 5 thousandths of a tesla close to it.",
          proof: () => (findE ? solve((e) => e - kms * 1000 * B, 0, 1e7) : 1000 * solve((b) => kms * 1000 * b - E, 0, 10)),
        };
      }
      const [who, m, unit, scale] = r.pick([["a proton", 1.67e-27, "cm", 100], ["an electron", 9.11e-31, "mm", 1000]] as const), T = (TAU * m) / (Q * B), drift = kms * 1000;
      if (level === 2) {
        if (r.chance(0.45)) {
          const v = r.pick([50, 100, 150, 200, 300, 350, 400, 450, 600, 700, 900, 1000]), value = E - v * 1000 * B;
          if (v === kms || Math.abs(value) < 10) return null;
          return {
            question: `In a speed filter with ${show(E)} and ${B} tesla the magnetic push points against the electric one. A proton comes in at ${v} km/s. How large is the push that is left over, for each coulomb of charge? Take the direction of the electric push as plus.`,
            right: { value, why: `Electric ${num(E)}, magnetic ${num(v * 1000)} × ${B} = ${num(v * 1000 * B)}. The difference is ${num(value)} newtons for each coulomb.` },
            wrong: [
              { value: -value, why: `Here ${v > kms ? "the proton is faster than the filter wants, so the magnetic push wins" : "the proton is slower than the filter wants, so the electric push wins"}.`, mistake: "sign-decides", work: [`${num(v * 1000 * B)} − ${num(E)} = ${num(-value)}`] },
              { value: E + v * 1000 * B, why: "The two pushes point in opposite directions, so one has to be taken from the other.", mistake: "sign-decides", work: [`${num(E)} + ${num(v * 1000 * B)} = ${num(E + v * 1000 * B)}`] },
              { value: E, why: "That is the electric push alone. The proton moves, so the magnetic field pushes it too.", mistake: "one-change" },
            ],
            typed: { unit: "N/C", hint: "For each coulomb: E from the electric field, and v B from the magnetic one." },
            solution: [`The electric field pushes each coulomb with ${num(E)} N.`, `The magnetic field pushes it with v B = ${num(v * 1000)} × ${B} = ${num(v * 1000 * B)} N, the other way.`, `Left over: ${num(E)} − ${num(v * 1000 * B)} = ${num(value)} N for each coulomb.`],
            sense: `The filter lets ${kms} km/s through. This proton is ${v > kms ? "faster, and goes to the side of the magnetic push" : "slower, and goes to the side of the electric push"}.`,
            proof: () => B * (kms - v) * 1000,
          };
        }
        const top = r.chance(0.35), step = drift * T * scale;
        if (!top && (step > 500 || step < 0.05)) return null;
        return {
          question: `${capital(who)} starts at rest in crossed fields, E = ${show(E)} and B = ${B} tesla. It hops along in arches. ${top ? "How fast is it at the top of an arch, in km/s?" : `How far is it from one stop to the next, in ${unit}? The mass is ${num(m)} kg, the charge 1.6 × 10⁻¹⁹ C.`}`,
          right: { value: top ? 2 * kms : step, why: top ? `The drift is E/B = ${kms} km/s. At the top the circle adds just as much.` : `The drift is E/B = ${num(drift)} m/s, and one loop takes 2π m/(q B) = ${num(T)} s.` },
          wrong: top ? [
            { value: kms, why: "That is the drift, the average. At the foot it stands still, so at the top it must be faster than the average.", mistake: "stopped-early", work: [`${num(E)} / ${B} = ${num(drift)} m/s`] },
            { value: 0, why: "That is at the foot of the arch, where the drift and the circle cancel. At the top they point the same way.", mistake: "swapped-sides", work: [`${kms} − ${kms} = 0`] },
          ] : [
            { value: step / TAU, why: "The 2π in the time of one loop is missing.", mistake: "units-slip", work: [`m/(q B) = ${num(T / TAU)} s`] },
            { value: 2 * step, why: "You used the speed at the top of the arch. On average it moves only at half of that, the drift.", mistake: "swapped-sides", work: [`2 × ${num(drift)} × ${num(T)} = ${num((2 * step) / scale)} m`] },
            { value: step / scale, why: `That is in meters. The question asks for ${unit}.`, mistake: "units-slip", work: [`${num(drift)} × ${num(T)} = ${num(step / scale)} m`] },
          ],
          typed: { unit: top ? "km/s" : unit, hint: top ? "Ride along at the drift speed. How fast is the circle you see, and which way does the charge move at the top?" : "One arch is one loop. How long does a loop take, and how far does the drift carry it in that time?" },
          solution: top ? [`The drift is E/B = ${num(E)} / ${B} = ${num(drift)} m/s = ${kms} km/s.`, "Ride along at this speed. Then the charge starts backward at the same speed and goes around in a circle.", `At the foot the two cancel, and it stands still. At the top both point forward: ${kms} + ${kms} = ${num(2 * kms)} km/s.`] : [`Drift: E/B = ${num(E)} / ${B} = ${num(drift)} m/s.`, `One loop: 2π m/(q B) = 2π × ${num(m)} / (1.6 × 10⁻¹⁹ × ${B}) = ${num(T)} s.`, `On average it moves with the drift: ${num(drift)} × ${num(T)} = ${num(step / scale)} m, or ${num(step)} ${unit}.`],
          sense: top ? "The same with a wheel: the point at the top moves twice as fast as the car." : who === "a proton" ? "An electron would make arches 1,830 times smaller, at the same drift speed." : "A proton would make arches 1,830 times larger, at the same drift speed.",
          proof: () => { const w = (Q * B) / m, e = (Q * E) / m; return top ? fly(w, 0, 0, (b) => b.t * w > Math.PI, e).vx / 1000 : fly(w, 0, 0, (b) => b.t * w > TAU, e).x * scale; },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [name, qm] = r.pick([["electrons", 1.756e11], ["protons", 9.58e7], ["nuclei of heavy hydrogen", 4.79e7], ["helium nuclei", 4.82e7], ["neon atoms that lack one electron", 4.82e6]] as const), v = (name === "electrons" ? kms * 50 : kms) * 1000, field = r.pick(name === "electrons" ? [0.0005, 0.001, 0.002] : name.startsWith("neon") ? [0.5, 1] : [0.05, 0.1, 0.2, 0.5]), el = v * field, R = v / (qm * field), shown = Number((R * 100).toPrecision(3)), value = v / (field * (shown / 100)), power = 10 ** Math.floor(Math.log10(value));
        if (R > 0.8 || R < 0.01 || v > 3.1e7) return null;
        return {
          question: `A beam of unknown particles flies straight through crossed fields of ${show(el)} and ${field} tesla. Then the electric field is switched off, and in the magnetic field alone the beam bends on a circle with a radius of ${num(shown)} cm. How large is q/m, in units of ${num(power * 1.0000001).replace(/^1 × /, "")} coulombs per kilogram?`,
          right: { value: value / power, why: `The speed is E/B = ${num(v)} m/s. And R = m v/(q B) gives q/m = v/(B R) = ${num(value)} C/kg.` },
          wrong: [
            { value: value / power / 100, why: "The radius went in as centimeters.", mistake: "units-slip", work: [`${num(v)} / (${field} × ${num(shown)}) = ${num(value / 100)}`] },
            { value: el / (field * (shown / 100)) / power, why: "You took E for the speed. The speed is E/B, so B comes in twice in the end.", mistake: "one-change", work: [`${num(el)} / (${field} × ${num(shown / 100)}) = ${num(el / (field * (shown / 100)))}`] },
          ],
          typed: { unit: `× ${num(power * 1.0000001).replace(/^1 × /, "")} C/kg`, hint: "Two steps: which speed goes straight through? Then R = m v/(q B), solved for q/m." },
          solution: [`Both pushes cancel for the beam, so v = E/B = ${num(el)} / ${field} = ${num(v)} m/s.`, "With the magnetic field alone R = m v/(q B). Solve for q/m = v/(B R).", `q/m = ${num(v)} / (${field} × ${num(shown / 100)}) = ${num(value)} C/kg.`],
          sense: `That fits ${name}. In 1897 J. J. Thomson did this with the rays in his glass tube and found a value about a thousand times that of hydrogen. So they were made of something new, the electron.`,
          // Guess q/m, let the particle fly half a circle, and see whether it fits the measured one.
          proof: () => { const width = (x: number) => { const w = x * field; return -fly(w, v, 0, (b) => b.t * w > Math.PI).y; }; return (value / power) * (width(value) / (2 * (shown / 100))); },
        };
      }
      if (kind === 1) {
        const height = ((2 * m * E) / (Q * B * B)) * scale;
        if (height > 500 || height < 0.02) return null;
        return {
          question: `${capital(who)} starts at rest in crossed fields, E = ${show(E)} and B = ${B} tesla. How high are its arches, measured along the electric field, in ${unit}? The mass is ${num(m)} kg, the charge 1.6 × 10⁻¹⁹ C.`,
          right: { value: height, why: `At the top it moves at 2 E/B = ${num(2 * drift)} m/s. The electric field must have done the work ½ m v² on the way up: q E × height.` },
          wrong: [
            { value: height / 2, why: "That is the radius of the circle. From the foot to the top it is the whole width, two radii.", mistake: "stopped-early", work: [`m v/(q B) with v = E/B: ${num(height / 2)} ${unit}`] },
            { value: height / 4, why: "You took E/B as the speed at the top. There the circle adds to the drift, and it is twice as fast.", mistake: "swapped-sides", work: [`½ m (E/B)² / (q E) = ${num(height / 4)} ${unit}`] },
            { value: (height * Math.PI) / 1, why: "That is the way from one stop to the next. The question asks for the height.", mistake: "swapped-sides", work: [`E/B × 2π m/(q B) = ${num(height * Math.PI)} ${unit}`] },
          ],
          typed: { unit, hint: "The magnetic field does no work. How fast is the charge at the top, and which field has given it this energy?" },
          solution: [`The drift is E/B = ${num(drift)} m/s, and at the top the charge moves at twice that, ${num(2 * drift)} m/s.`, "The magnetic field does no work. So all the energy of motion comes from the electric field: q E × height = ½ m v².", `½ m v² = ½ × ${num(m)} × (${num(2 * drift)})² = ${num(0.5 * m * (2 * drift) ** 2)} J.`, `Height = ${num(0.5 * m * (2 * drift) ** 2)} / (1.6 × 10⁻¹⁹ × ${num(E)}) = ${num(height / scale)} m, or ${num(height)} ${unit}.`],
          sense: "However long the field acts, the charge never gets farther along E than this. That is how a magnetic field can keep a current from crossing a gap.",
          proof: () => { const w = (Q * B) / m; return fly(w, 0, 0, (b) => b.t * w > Math.PI, (Q * E) / m).y * scale; },
        };
      }
      const start = kms * r.pick([0.2, 0.4, 0.5, 1.5, 1.8, 2.4, 2.5, 3, 4]), value = 2 * kms - start;
      if (!Number.isInteger(start) || Math.abs(value) < 10) return null;
      return {
        question: `In crossed fields the drift speed E/B is ${kms} km/s. A charge starts in the direction of the drift, but at ${num(start)} km/s. Half a loop later, how fast does it move along the drift? (A minus means backward.)`,
        right: { value, why: `Riding along with the drift you see a circle with the speed ${num(start)} − ${kms} = ${num(start - kms)} km/s. Half a loop later this has turned around: ${kms} ${start > kms ? "−" : "+"} ${num(Math.abs(start - kms))} = ${num(value)}.` },
        wrong: [
          { value: -start, why: "You let the whole velocity turn around. Only the circle does. The drift stays all the time.", mistake: "one-change", work: [`${num(start)} turned around: ${num(-start)} km/s`] },
          { value: kms, why: "That is the average over a whole loop. At this moment the circle still adds something, or takes it away.", mistake: "stopped-early", work: ["All charges drift at E/B"] },
          { value: kms + Math.abs(value - kms) * (value > kms ? -1 : 1), why: "That is the speed at the start. After half a loop the motion on the circle points the other way.", mistake: "sign-decides", work: [`${kms} ${start > kms ? "+" : "−"} ${num(Math.abs(start - kms))} = ${num(start)}`] },
        ],
        typed: { unit: "km/s", hint: "Ride along at the drift speed. How fast is the charge for you at the start? And after half a circle?" },
        solution: [`Ride along at ${kms} km/s. Then there is no electric field for you, and the charge only goes in a circle.`, `For you it starts at ${num(start)} − ${kms} = ${num(start - kms)} km/s.`, `Half a circle later it has the same speed the other way: ${num(kms - start)} km/s.`, `For someone who stands still the drift comes on top: ${kms} ${kms - start < 0 ? "−" : "+"} ${num(Math.abs(kms - start))} = ${num(value)} km/s.`],
        sense: value < 0 ? "It runs backward for a part of each loop, since it started at more than twice the drift speed. On average it still drifts forward." : "It never runs backward, since it started at less than twice the drift speed.",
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
      solution: ["The time for a turn is the way around divided by the speed: 2π R/v.", "The radius is R = m v/(q B). Twice the speed makes the circle twice as large.", "So the fast one has twice as far to go, at twice the speed. The two cancel, and both need 2π m/(q B)."],
      sense: "There is no v in the result, so no speed can win. Only near the speed of light does the fast one fall behind.",
      options: [{ mistake: "one-change", work: ["Twice the speed, half the time"] }, { mistake: "one-change", work: ["A smaller circle, a shorter way", "So it is back sooner"] }, null],
    },
    // Carbon-12 and carbon-14 in a mass spectrometer.
    lctws4: {
      idea: "sorting", level: 2,
      solution: ["Same energy, so the momentum goes as √m, and the radius too.", "√(14/12) = 1.080, so the circle of carbon-14 has a radius of 50 × 1.080 = 54.0 cm.", "After half a circle an atom lands two radii from the slit: 100 cm for the light ones, 108.0 cm for the heavy ones.", "The difference is 8.0 cm."],
      sense: "The masses differ by 17%, the places by 8%. A square root makes about half of a small difference.",
      typed: [
        { value: 4, why: "That is the difference of the radii. The atoms land two radii from the slit, so the spots are twice as far apart.", mistake: "stopped-early", work: ["54.0 − 50 = 4.0"] },
        { value: 16.7, why: "You let the radius go in step with the mass. At the same energy the heavier atoms are slower, so only the root counts.", mistake: "not-in-step", work: ["50 × 14/12 = 58.3", "2 × 8.33 = 16.7"] },
        { value: 108, why: "That is where carbon-14 lands. The question asks how much farther this is than for carbon-12.", mistake: "stopped-early", work: ["2 × 54.0 = 108"] },
        { value: 54, why: "That is the radius of the circle of carbon-14. Go on to the landing places, and take the difference.", mistake: "stopped-early", work: ["50 × 1.080 = 54.0"] },
      ],
    },
    // The two voltages of an electric lens are swapped.
    v531m0: {
      idea: "round-lens", level: 2,
      solution: ["In one half of the gap the electron is pushed inward, in the other half outward, equally hard.", "What counts is push times time. So the half in which it is slow wins.", "If it is speeded up, the inward push comes first, while it is still slow. If it is slowed down, all pushes turn around: the outward one comes first, while it is still fast, and the inward one last, when it is slow.", "In both cases it is slow in the inward half. The lens gathers either way."],
      sense: "Two things turn around, the pushes and their order. Two changes cancel.",
      options: [{ mistake: "sign-decides", work: ["Every push turns around", "So gathering becomes spreading"] }, null, { mistake: "equal-means-cancel", work: ["Inward and outward are equally strong", "So nothing is left"] }],
    },
    // The field of a magnetic lens is doubled.
    "1htiesv": {
      idea: "round-lens", level: 1,
      solution: ["The strength of the lens is 1/f, and it goes with the square of the field.", "Twice the field: 2² = 4 times the strength.", "Four times the strength means a quarter of the focal length: 8 / 4 = 2 mm."],
      sense: "The field works twice, first to set the electron turning, then to pull on the turning. So it counts twice.",
      typed: [
        { value: 4, why: "You let the strength go in step with the field. It goes with the square.", mistake: "not-in-step", work: ["8 / 2 = 4"] },
        { value: 32, why: "The factor is right, but a stronger lens has a shorter focal length.", mistake: "upside-down", work: ["8 × 4 = 32"] },
        { value: 16, why: "A stronger field cannot make the focal length longer. And the field counts squared.", mistake: "upside-down", work: ["8 × 2 = 16"] },
      ],
    },
    // Why did microscopes fail to show atoms for so long?
    bu41s5: {
      idea: "two-blurs", level: 1,
      solution: ["The waves are short enough: 0.0025 nm against 0.25 nm for an atom.", "But a round lens bends the outer rays too much, and that blur grows with the cube of the opening.", "So one has to use a narrow beam. Behind a narrow opening every wave fans out, even a short one.", "At the best opening the two together still make a blur of about 0.23 nm, as large as an atom."],
      sense: "Take the lens error away in your mind, and the opening can be wide and the picture sharp. That is just what happened when the error was cured.",
      options: [{ mistake: "beside-the-point", work: ["A thing can only show what is larger than itself"] }, { mistake: "beside-the-point", work: ["The picture is blurred, so electrons must get lost on the way"] }, null],
    },
    // The radius of the bend in an X-ray ring.
    "1lyz22a": {
      idea: "the-circle", level: 2,
      solution: ["The energy is far above 0.511 million eV, so energy = p c, and p = q B R.", "In electron volts: energy = 3 × 10⁸ × B × R.", "Solve for R: 3 × 10⁹ / (3 × 10⁸ × 1.2) = 10 / 1.2 = 8.33 m."],
      sense: "In the lesson 1 billion eV in 1 tesla made 3.3 m. Three times the energy makes 10 m, and the stronger field brings it down to 8.3.",
      typed: [
        { value: 10, why: "That is the radius at 1 tesla. The magnets have 1.2 tesla and bend more tightly.", mistake: "stopped-early", work: ["3 × 10⁹ / (3 × 10⁸) = 10"] },
        { value: 12, why: "You multiplied by the field. A stronger field makes the circle smaller.", mistake: "upside-down", work: ["10 × 1.2 = 12"] },
        { value: 0.12, why: "The fraction is turned over. More energy needs a larger circle, so the energy stands above.", mistake: "upside-down", work: ["3 × 10⁸ × 1.2 / (3 × 10⁹) = 0.12"] },
      ],
    },
    // The field drops by 2% if you go out by 1%.
    o41fem: {
      idea: "ring-holds", level: 2,
      solution: ["The field drops by 2% on 1% of the radius, so n = 2.", "In and out: a particle 1% too far out needs 1% less force and gets 2% less. That is too little, and it drifts farther out. In numbers 1 − n = −1.", "Up and down: the lines lean strongly at n = 2, and push strays back to the middle.", "So it is held up and down, and lost sideways."],
      sense: "The two always add up to 1: −1 and 2. What one direction gains, the other loses.",
      options: [{ mistake: "more-is-better", work: ["The field changes a lot, so it holds a lot"] }, null, { mistake: "swapped-sides", work: ["1 − n belongs to up and down", "So that direction is lost"] }],
    },
    // The focal length of a four-pole magnet.
    nfomqp: {
      idea: "squeeze-spread", level: 1,
      solution: ["1/f = q G L/p, so f = (p/q)/(G L).", "G L = 20 × 0.25 = 5 tesla.", "f = 10 / 5 = 2 m."],
      sense: "Check the units: tesla meters divided by tesla leaves meters.",
      typed: [
        { value: 0.5, why: "That is 1/f, the strength. Turn it over.", mistake: "upside-down", work: ["5 / 10 = 0.5"] },
        { value: 50, why: "You multiplied. A stronger or longer magnet must give a shorter focal length.", mistake: "upside-down", work: ["10 × 5 = 50"] },
        { value: 0.125, why: "The length stood above the line. But a longer magnet bends the path more.", mistake: "upside-down", work: ["10 × 0.25 / 20 = 0.125"] },
        { value: 40, why: "How fast the field grows was left out. Both G and the length make the lens strong.", mistake: "one-change", work: ["10 / 0.25 = 40"] },
      ],
    },
    // Why do a squeezing and a spreading magnet squeeze in total?
    bqd0wl: {
      idea: "squeeze-spread", level: 1,
      solution: ["The push of such a magnet grows with the distance from the middle.", "If the squeezing one comes first, the particle is closer to the middle when it reaches the spreading one, and is pushed less there.", "If the spreading one comes first, the particle is farther out when it reaches the squeezing one, and is pushed more there.", "Either way the squeezing push is the stronger one."],
      sense: "Set the two right behind each other, and the reason is gone: then both meet the particle at the same distance, and they do cancel.",
      options: [null, { mistake: "equal-means-cancel", work: ["Equal lenses would cancel", "They do not, so one must be weaker"] }, { mistake: "magnet-does-work", work: ["The particles lose energy on the way", "So they are pushed out less"] }],
    },
    // After how many squeezing magnets has a stray made one full swing, with f = d?
    tiybjh: {
      idea: "squeeze-spread", level: 3,
      solution: ["With f = d the square d²/f² is 1, so 2 cos μ = 2 − 1 = 1.", "cos μ = ½, and the angle with this cosine is 60°.", "That is how far the swing goes on from one squeezing magnet to the next.", "A full swing is 360°, and 360 / 60 = 6 squeezing magnets."],
      sense: "At the limit f = d/2 the angle would be 180°, one full swing on two squeezing magnets. Here the lenses are weaker, so it takes longer.",
      typed: [
        { value: 60, why: "That is the angle from one squeezing magnet to the next, in degrees. How often does it fit into a full swing?", mistake: "stopped-early", work: ["cos μ = ½, so μ = 60"] },
        { value: 12, why: "You counted the spreading magnets too. The angle μ is for the way from one squeezing magnet to the next.", mistake: "stopped-early", work: ["6 × 2 = 12"] },
        { value: 3, why: "That is half a swing. The particle is then on the other side of the middle.", mistake: "stopped-early", work: ["180 / 60 = 3"] },
      ],
    },
    // How many shakes per second keep a 20 cm stick upright?
    "12zsqme": {
      idea: "shaken-stick", level: 2,
      solution: ["The greatest speed of the foot must be more than √(2 g L) = √(2 × 9.8 × 0.2) = 1.98 m/s.", "The foot goes 1 cm up and 1 cm down from the middle, so its greatest speed is 2π × (shakes per second) × 0.01 m.", "1.98 / (2π × 0.01) = 31.5 shakes per second."],
      sense: "A computer that followed the full law found that it fell at 30.5 and stood at 32.5.",
      typed: [
        { value: 198, why: "That is ω, in radians per second. One shake is 2π radians.", mistake: "units-slip", work: ["1.98 / 0.01 = 198"] },
        { value: 22.3, why: "The 2 under the root is missing.", mistake: "lost-factor", work: ["√(9.8 × 0.2) = 1.4", "1.4 / (2π × 0.01) = 22.3"] },
        { value: 15.8, why: "You took the whole way from bottom to top as the size of the swing. It is counted from the middle, 1 cm.", mistake: "swapped-sides", work: ["1.98 / (2π × 0.02) = 15.8"] },
        { value: 1.98, why: "That is the speed the foot has to reach, in m/s. Now find how many shakes make it that fast.", mistake: "stopped-early", work: ["√(2 × 9.8 × 0.2) = 1.98"] },
        { value: 315, why: "The length and the shake went in with different units. Put both in meters.", mistake: "units-slip", work: ["√(2 × 9.8 × 20) = 19.8", "19.8 / (2π × 0.01) = 315"] },
      ],
    },
    // Electrons and protons in the same crossed fields.
    "15clxf9": {
      idea: "crossed-fields", level: 1,
      solution: ["The drift is the speed at which nothing pushes: q v B = q E.", "The charge stands on both sides and drops out, its sign as well. So v = E/B for plus and minus.", "The mass never appears. It decides only how large the loops are and how long they take.", "So both drift in the same direction, equally fast."],
      sense: "Change the sign of the charge, and both forces turn around together. If they cancelled before, they still do.",
      options: [{ mistake: "sign-decides", work: ["Opposite charges are pushed in opposite directions", "So they drift in opposite directions"] }, null, { mistake: "mass-decides", work: ["Light things are only thrown about"] }],
    },
    // Which speed passes a filter of 20,000 V/m and 0.05 T?
    nurrn4: {
      idea: "crossed-fields", level: 1,
      solution: ["The electric push is q E, the magnetic one q v B, and they point against each other.", "They cancel at v = E/B = 20,000 / 0.05 = 400,000 m/s.", "A kilometer has 1,000 meters, so that is 400 km/s."],
      sense: "Slower particles are bent to one side, faster ones to the other. Only these go straight.",
      typed: [
        { value: 400000, why: "That is in meters per second. The question asks for kilometers per second.", mistake: "units-slip", work: ["20,000 / 0.05 = 400,000 m/s"] },
        { value: 1000, why: "You multiplied. In a stronger magnetic field a slower particle already gets enough push, so B stands below the line.", mistake: "upside-down", work: ["20,000 × 0.05 = 1,000"] },
        { value: 1, why: "You multiplied by the field and then changed the unit. The speed is E/B.", mistake: "upside-down", work: ["20,000 × 0.05 = 1,000", "1,000 / 1,000 = 1"] },
      ],
    },
    // Why are the biggest accelerators kilometers around?
    "17debxk": {
      idea: "the-circle", level: 1,
      solution: ["In a magnetic field the radius is p/(q B).", "Very energetic particles have an enormous momentum, so the circle is large.", "The only way to make it smaller is a stronger field, and even the best magnets reach only some 8 tesla.", "For 7,000 billion eV that leaves a radius of 2.8 km."],
      sense: "Put in numbers: 7 × 10¹² / (3 × 10⁸ × 8.3) = 2,800 m.",
      options: [null, { mistake: "beside-the-point", work: ["Such machines are dangerous", "So they need a lot of room"] }, { mistake: "beside-the-point", work: ["After a push a thing needs a moment to recover"] }],
    },
  },
};
