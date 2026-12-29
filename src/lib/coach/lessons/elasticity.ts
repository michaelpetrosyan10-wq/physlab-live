/** Stretch and bend: what people believe about stiffness, and new problems about it. */
import { area, fromCases, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { an, capital, G_EARTH as g, num as written, PEOPLE, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "size-left-in", habit: "part", name: "Left the size of the thing out",
    thinking: "You used the whole force or the whole stretch as if that told the full story. You can feel a force, but \"force per square millimeter\" is something you have to work out, so it's easy to forget.",
    why: [
      "Hang the same heavy bag on a sewing thread and then on a thick rope. The force is the same, but the thread snaps and the rope hardly notices. So the force alone doesn't tell you what the material goes through.",
      "Length works the same way. Stretch a short rubber band by 5 cm and you're pulling hard, but a 20 m bungee cord that gets 5 cm longer is hardly being pulled at all.",
    ],
    fix: "Divide the force by the area and the stretch by the length, and what's left depends only on the material. At the end, multiply by the real size again.",
    always: "Force per area, stretch per length, and then back to the real size.",
  },
  {
    id: "small-units", habit: "units", name: "Lost a factor in the units",
    thinking: "Your method was right, but a factor got lost between units: kilograms and newtons, millimeters and meters, or square millimeters and square meters. Nearly every number in this lesson comes in a unit that has to be converted first.",
    why: [
      "Mark off a square meter on the floor. 1,000 mm fit along one side and 1,000 along the other, so it holds 1,000 × 1,000 little squares. That makes a square millimeter a millionth of a square meter, not a thousandth.",
      "And a kilogram isn't a force. The Earth pulls on each one with 9.8 N, and that pull is what a wire or a shelf feels.",
    ],
    fix: "Convert everything to newtons, meters and pascals before you calculate, and go back to millimeters at the very end.",
    always: "Kilograms × 9.8, mm² × 10⁻⁶, GPa × 10⁹. Convert first.",
  },
  {
    id: "grows-evenly", habit: "scaling", name: "Scaled everything in proportion",
    thinking: "If it's twice as thick, it should be twice as stiff. That's how prices and weights work, and even the pull on a wire, so it feels safe here too.",
    why: [
      "Take a wooden ruler, 30 mm wide and 3 mm thick. Lying flat, it bends under one finger, but turn it on edge and you can't bend it at all.",
      "On edge it's 10 times as high and 10 times as narrow. If both counted the same, nothing would have changed. In fact it's 100 times as stiff, because the height counts three times and the width only once.",
    ],
    fix: "Before you scale anything, find out how many times that length appears in the rule, and multiply by the factor that many times.",
    always: "Before you double a length, ask how many times it counts.",
  },
  {
    id: "amount-not-place", habit: "cause", name: "Counted the material, not where it is",
    thinking: "More material should mean more stiffness. For a wire that's being pulled, that's exactly right, because every bit of its cross section carries the same share. So it's natural to expect the same for bending and twisting.",
    why: [
      "Lay a sheet of paper across the gap between two books, and it sags under its own weight. Fold the same sheet into a zigzag, and it can carry a cup, although you haven't added a gram of paper.",
      "When something bends or twists, the middle hardly deforms and has hardly any lever arm. Material twice as far out deforms twice as much and has twice the lever arm, so it counts four times as much.",
    ],
    fix: "For a pull, count the area. For bending and twisting, ask how far each bit of material is from the middle.",
    always: "Pulled: how much there is. Bent or twisted: how far out it is.",
  },
  {
    id: "volume-stays", habit: "everyday", name: "Thought the volume always stays the same",
    thinking: "When you roll out dough or stretch a rubber band, it gets longer and thinner and nothing is lost. So it seems the stuff just moves from one place to another, and the volume always stays the same.",
    why: [
      "Dough and rubber do keep their volume. But when you pull on a cork, it gets longer and hardly any thinner, so its volume has to grow. Most solids are somewhere in between.",
      "Try it with steel. Make it 10 parts in 10,000 longer. To make up for that, the width and height together would have to lose 10 parts, but each loses only 3, which makes 6. The other 4 are extra volume.",
    ],
    fix: "Use the σ of the material. Each side shrinks by σ times the strain, no more and no less, and the volume stays the same only if σ = ½.",
    always: "The volume grows by (1 − 2σ) times the strain, and that's zero only for σ = ½.",
  },
  {
    id: "one-part-only", habit: "part", name: "Counted only one of several parts",
    thinking: "Several things happen at once here, and you followed one of them. The others are easy to miss, because they look small or look just like the first one: the height next to the width, or the second pair of faces.",
    why: [
      "Take 1% off the length, the width and the height of a box. 0.99 × 0.99 × 0.99 is 0.970, so 3% is gone, 1% for each side. If you count only one side, you miss two thirds of it.",
      "In a solid, everything is connected. A push on two faces also moves the other four, so one line of calculation is hardly ever enough.",
    ],
    fix: "Make a list before you calculate: along, across, up. Or: first piece, second piece. Give each one its own line and add them at the end.",
    always: "Three directions, three lines, then add.",
  },
  {
    id: "sign-turned", habit: "direction", name: "Turned a plus into a minus",
    thinking: "You had the right pieces, but one of them went in with the wrong sign. Whatever makes a solid longer in one direction makes it shorter in the others, so each piece needs its own moment of thought.",
    why: [
      "Press an eraser between two fingers. It gets shorter in one direction and fatter in the other, both at once and with opposite signs.",
      "An extreme case is a good way to test a sign. With σ = ½ the volume can't change, so squeezing rubber from all sides must be next to impossible. With 1 − 2σ in the denominator you get zero there, and the stiffness shoots up. With 1 + 2σ nothing special would happen.",
    ],
    fix: "Say in words what each piece does, longer or shorter, and then write the sign.",
    always: "Longer is plus, shorter is minus. Say it before you write it.",
  },
  {
    id: "neighbor-formula", habit: "names", name: "Used the formula for a different case",
    thinking: "The formulas in this lesson look alike: squeezing and shearing, bending and twisting, a beam in a wall and a shelf on two supports. You used one that belongs to a different case.",
    why: [
      "Ask the formula something you already know. Squeezing rubber from all sides is nearly impossible, so the formula for K has to shoot up when σ gets close to ½. That's the one with 1 − 2σ. Shearing rubber is easy, so its formula has 1 + σ.",
      "In the same way, a shelf that's held up at both ends must sag less than a board sticking out of a wall. So the big number, 48, belongs to the shelf, and the 3 to the board in the wall.",
    ],
    fix: "Before you reach for a formula, name the case in words: pulled, squeezed from all sides, sheared, twisted or bent? Held at one end or at two?",
    always: "Name the case first, then pick the formula.",
  },
  {
    id: "upside-down", habit: "sums", name: "Put a number on the wrong side",
    thinking: "You had the right numbers and the right idea, but one of the numbers ended up on the wrong side of the fraction bar. With four letters in one formula, that happens easily.",
    why: [
      "Ask what more of it would do. A thicker wire stretches less, so the area goes in the denominator. A longer wire stretches more, so the length goes on top.",
      "For a knock in a rod, stiffness helps and heaviness holds it back, so Y goes on top and the density in the denominator.",
    ],
    fix: "Go through the letters one at a time. Make each one bigger in your mind, and see if the result moves in the right direction.",
    always: "For every number ask: if this gets bigger, what does the answer do?",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is true, and you need it, but it's a number from the middle of the calculation. After three steps with powers of ten, it feels like you must be done.",
    why: [
      "The units give it away. A stress is in pascals, a strain has no units at all, and a stretch is in millimeters. No wire gets longer by 200 pascals.",
      "A strain of 1 part in 1,000 means 1 mm for a wire 1 m long, but a whole meter for a cable 1 km long. So the strain alone can't tell you how much longer something gets.",
    ],
    fix: "Say in a full sentence what your last number is. Then read the question again and see if that's what it asked for.",
    always: "Name your number with its unit, then read the question again.",
  },
  {
    id: "dense-is-fast", habit: "cause", name: "Thought dense means fast",
    thinking: "Sound travels faster in steel than in air, and steel is much denser. So it looks as if the density is the reason: the atoms are closer together, so they should pass the knock on sooner.",
    why: [
      "Compare two metals. Lead is four times as dense as aluminum, yet a knock travels along a lead rod at only about 1,200 m/s, and along an aluminum rod at about 5,100.",
      "Each slice of the rod has to get moving before it can push the next one, and a heavy slice is slow to get going. What makes the knock fast is how hard the slices push on each other, and that's the stiffness.",
    ],
    fix: "Put the stiffness on top and the density in the denominator, then take the square root. Steel is fast because it's stiff, even though it's heavy.",
    always: "Stiff makes a wave fast. Heavy makes it slow.",
  },
  {
    id: "load-by-feel", habit: "part", name: "Split the load by feel",
    thinking: "Several pieces hold one load, so you split it between them, half and half or all of it to the stronger one. That seems fair, and for equal pieces side by side it's even right.",
    why: [
      "Tie two strings together end to end and hang a bag on them. Cut either one, and the bag falls. So each string was holding the whole bag, not half of it. When things are in a row, nothing is shared.",
      "Now hold the bag with a rubber band and a string side by side, the same length. The rubber band has hardly begun to pull when the string is already carrying nearly everything. Side by side they do share the load, but the stiffer one takes more.",
    ],
    fix: "In a row, the whole force goes through every piece, and the stretches add. Side by side, every piece stretches by the same amount, and the forces add.",
    always: "In a row: same force. Side by side: same stretch.",
  },
  {
    id: "stiff-is-strong", habit: "names", name: "Mixed up stiff and strong",
    thinking: "A better, stronger steel ought to give less, too. In everyday life we call both \"solid\", and good tools are both, so it's easy to think of them as one property.",
    why: [
      "An eggshell hardly gives at all, and then it cracks at a light tap. A climbing rope stretches by several meters when it catches a fall, and it holds. The eggshell is stiff but not strong, and the rope is strong but not stiff.",
      "Y tells you how much a material gives under a small load. Its strength tells you at what load it breaks or stays bent. The cheapest and the best steel have the same Y of 200 GPa, though the best can carry five times as much.",
    ],
    fix: "Ask which one the question is about: how far it gives, or when it gives out. For how far, and for buckling, only the stiffness counts.",
    always: "Stiff is how little it gives. Strong is how much it can take.",
  },
  {
    id: "stiff-all-ways", habit: "direction", name: "Expected one stiffness for everything",
    thinking: "When you press on something with a finger, it feels hard or soft. So hardness seems like one property of the stuff: a hard thing resists everything, and a soft thing gives in every way.",
    why: [
      "Stand on a thick book lying on the floor, and it hardly gives. Now push its cover sideways with one finger. The pages slide, and the book leans over.",
      "Rubber is like that by nature. To squeeze it from all sides you have to take away volume, and that's very hard. To shear it you only change its shape, and that's a thousand times easier.",
    ],
    fix: "Each time, ask what would have to change for it to give: its volume, its shape, or only its length? And are its sides free?",
    always: "Ask how it's loaded first, because each kind of load has its own stiffness.",
  },
  {
    id: "needs-a-flaw", habit: "cause", name: "Looked for a weak spot",
    thinking: "When something gives way all at once, it seems there must be a culprit: a tired material, a hidden crack, or hands that push a little unevenly. When things break, that's often the right thing to look for.",
    why: [
      "Press on the ends of a thin plastic ruler until it bows out. Let go, and it's straight again, as good as new. Press again, and it bows at the same force as before. Nothing got tired, and nothing was cracked.",
      "Uneven hands decide which side it goes to, but the limit comes from the ruler itself. Beyond that force, bending is easier than being squeezed, however straight you push.",
    ],
    fix: "Ask which torque wins when the bow gets a little bigger: the one from the push, or the one from the ruler springing back.",
    always: "Imagine a tiny bow, and ask who wins.",
  },
  {
    id: "twins-mixed", habit: "picture", name: "Matched up the wrong partners",
    thinking: "The ruler and the pendulum follow the same equation, with different things in the same places. It's easy to pass a change to the wrong partner, for example to match the length of the ruler with the length of the pendulum.",
    why: [
      "Put them side by side. Time in the pendulum is distance along the ruler. The angle of the pendulum is the slant of the ruler. Gravity is the push of your hands. The length of the pendulum goes with Y I, because both make things slow to turn.",
      "Your hands are where the pendulum turns around, so the length of the ruler is the time for half a swing. As long as you keep the same ruler, that time stays the same.",
    ],
    fix: "Write down the four pairs first: time and distance, angle and slant, gravity and push, half a swing and the whole ruler. Then translate the change.",
    always: "Ruler length is time, push is gravity, slant is angle.",
  },
];

/** Name, Young's modulus in GPa, Poisson's ratio, density in kg/m³. */
const STUFF = [
  ["steel", 200, 0.3, 7850], ["aluminum", 70, 0.35, 2700], ["copper", 120, 0.34, 8960], ["brass", 100, 0.35, 8500], ["titanium", 110, 0.34, 4500], ["tungsten", 400, 0.28, 19300], ["cast iron", 110, 0.25, 7200],
  ["glass", 70, 0.2, 2500], ["concrete", 30, 0.2, 2400], ["magnesium", 45, 0.35, 1740], ["silver", 80, 0.37, 10500], ["granite", 50, 0.25, 2650], ["nylon", 3, 0.4, 1150], ["lead", 16, 0.44, 11300],
] as const;
const METALS = STUFF.filter(([name]) => !["glass", "concrete", "granite", "nylon", "lead", "cast iron", "tungsten"].includes(name));
/** Like the helper of the same name, but at most four digits: most sums here begin with rounded numbers. */
const num = (x: number, digits = 3): string => written((Number.isInteger(x) && Math.abs(x) < 1e6) || Math.abs(round(x, 4) - x) <= 1e-10 * Math.abs(x) ? x : round(x, digits), digits);
/** A number below a fraction bar: 3 × 10⁵ needs brackets there. */
const by = (x: number, digits = 3): string => (num(x, digits).includes(" × ") ? `(${num(x, digits)})` : num(x, digits));
const parts = (x: number): string => (num(x) === "1" ? "1 part" : `${num(x)} parts`);
/** "=" when a sum comes out right as it is written, "≈" when its rounded pieces are a little off. */
const seen = (x: number) => Number(num(x).replace(/,/g, "").replace("−", "-"));
const equals = (pieces: number[], total: number): string => (Math.abs(pieces.reduce((a, b) => a + seen(b), 0) - seen(total)) < 1e-9 * Math.abs(total) ? "=" : "≈");
/** All digits of a number that ends by itself, such as 1,785.0625. */
const full = (x: number) => written(x, 9);
/** 200 GPa as it stands in a calculation: 2 × 10¹¹. */
const pa = (gigapascals: number) => num(gigapascals * 1e9);

/** The stretch in mm of a thousand short springs in a row, each pulled by the whole load and by the slices below it. N, m, mm², GPa. */
function bySlices(load: number, L: number, A: number, Y: number, weight = 0): number {
  let sum = 0;
  for (let i = 0; i < 1000; i++) sum += (load + (weight * (i + 0.5)) / 1000) / ((Y * A) / (L / 1000));
  return sum;
}
/** Strain along the first of three stresses, by way of volume and shape: the short law with λ and μ. Stresses and Y in one unit. */
function strainOf([a, b, c]: [number, number, number], Y: number, s: number): number {
  const lambda = (Y * s) / ((1 + s) * (1 - 2 * s)), mu = Y / (2 + 2 * s), swell = (a + b + c) / (3 * lambda + 2 * mu);
  return (a - lambda * swell) / (2 * mu);
}
/** Presses a cube on three pairs of faces, one after the other, and measures how much volume is lost. */
function bulkOf(Y: number, s: number): number {
  const p = 1e-7 * Y, sides = [1, 1, 1];
  for (let pair = 0; pair < 3; pair++) for (let side = 0; side < 3; side++) sides[side] *= 1 + ((side === pair ? -1 : s) * p) / Y;
  return p / (1 - sides[0] * sides[1] * sides[2]);
}
/** Pulls a block up and presses it from the sides, and measures the corner of the square inside that stands on its tip. */
function shearOf(Y: number, s: number): number {
  const S = 1e-6 * Y, e = S / Y + (s * S) / Y, right = [1 - e, 1 + e], left = [-(1 - e), 1 + e];
  return S / (Math.PI / 2 - (Math.atan2(left[1], left[0]) - Math.atan2(right[1], right[0])));
}
/** Speed of a wave from the energies of a rod that rings in its lowest tone: what it stores must be what it moves with. */
const waveSpeed = (stiffness: number, density: number) => {
  const stored = area((x) => stiffness * (Math.PI * Math.sin(Math.PI * x)) ** 2, 0, 1, 400), moves = area((x) => density * Math.cos(Math.PI * x) ** 2, 0, 1, 400);
  return Math.sqrt(stored / moves) / Math.PI;
};
/** The sum of strips × distance² over the height of a bar. */
const strips = (w: number, h: number) => w * area((y) => y * y, -h / 2, h / 2, 1000);
/** Torque for one radian of twist on one meter, ring by ring, in units of 2π μ. */
const rings = (from: number, to: number) => area((q) => q ** 3, from, to, 1000);
/** Walks along a beam that is fixed at one end, adding up first the slope and then the sag. */
function walkSag(W: number, L: number, YI: number): number {
  const n = 2000, dx = L / n;
  let slope = 0, down = 0;
  for (let i = 0; i < n; i++) { const bend = (W * (L - (i + 0.5) * dx)) / YI; down += (slope + (bend * dx) / 2) * dx; slope += bend * dx; }
  return down;
}
/** A shelf on two supports, by energy: the work of the load is what the bent wood stores. */
const shelfSag = (W: number, L: number, YI: number) => (2 * 2 * area((x) => ((W * x) / 2) ** 2 / (2 * YI), 0, L / 2, 1000)) / W;
/** The push at which a small bow comes back to the line just at the other hand, found by walking along the strip. */
function bowForce(YI: number, L: number): number {
  const end = (F: number) => { const n = 400, d = L / n; let y = 0, v = 1; for (let i = 0; i < n; i++) { v -= ((F / YI) * y * d) / 2; y += v * d; v -= ((F / YI) * y * d) / 2; } return y; };
  return solve(end, (YI / L ** 2) * 2, (YI / L ** 2) * 35);
}

const ideas: Idea[] = [
  {
    id: "stress-strain", name: "Force per area, stretch per length",
    spot: "A wire, a cable, a rod or a pillar is pulled or pressed along its length. The question asks how much longer or shorter it gets, how thick it has to be, or what it's made of.",
    teach: [
      "Think of a thick cable as a bundle of threads, each with a cross section of 1 square mm. They share the load, so what matters to one thread is the load divided by the number of threads. That's the stress.",
      "Now follow a single thread, meter by meter. Each meter is pulled just as hard as the next, because each one has to hold everything that hangs below it, so each meter stretches by the same small amount. That stretch, as a fraction of the length, is the strain. A 50 m cable stretches 50 times as much as one meter of it.",
      "The material comes in only once, as the link between these two. Steel has Y = 200 GPa, and in friendlier units that means 200 N on a thread of 1 square mm makes each meter 1 mm longer.",
      "So take a cable of 100 square mm that's 50 m long, with 20,000 N on it. That's 200 N on each thread, 1 mm for each meter, and 50 mm in all. The formula ΔL = F L/(A Y) says the same thing in one line.",
    ],
    see: {
      demo: { plot: "pullcurve" },
      guess: "This curve shows a steel bar being pulled. Set the largest stretch to 0.1 percent, which is 1 part in 1,000. How hard do you expect the pull on each square mm to be? And at half that stretch?",
      saw: "At 0.1 percent it's 200 N on each square mm, and at 0.05 percent it's 100 N. The line is straight, and its slope is Y. If you allow a larger stretch, the line bends over beyond 250 N. That's where this steel begins to slip and the simple rule stops working.",
    },
    plan: [
      "Convert the load to newtons and the area to m². A square mm is 10⁻⁶ m².",
      "Stress is force divided by area.",
      "Strain is stress divided by Y. It tells you how much each meter stretches.",
      "Stretch is strain times length. Convert it to millimeters.",
      "If there are several pieces, first ask: does the whole force go through each one, or do they share it?",
    ],
    say: {
      ask: "Why does a long elevator cable bounce more when you step into the cabin than a short one of the same kind?",
      points: ["Your weight pulls on the whole cable", "Every meter of it feels the same force", "Every meter stretches by the same small amount", "More meters stretch more in total"],
      model: "My weight pulls on the whole cable, and every meter of it has to hold that same pull. So every meter gets longer by the same small amount, and a cable with ten times as many meters stretches ten times as much. When the cabin is far down, there's more cable above it, so I feel it sink and bounce more.",
    },
    step: "Get rid of the size",
    make: (r, level): Made | null => {
      const who = r.pick(PEOPLE);
      if (level === 1) {
        const kind = r.int(0, 3);
        if (kind === 0) {
          const [thing, masses] = r.pick([["lamp", [4, 5, 6, 8]], ["flower pot", [3, 5, 8, 10]], ["bag of tools", [10, 12, 15]], ["bicycle", [12, 14, 16]], ["punching bag", [25, 30, 40]]] as const), m = r.pick(masses), A = r.pick([1.5, 2, 2.5, 3, 4, 5]), F = m * g, stress = F / A;
          if (stress > 240) return null;
          return {
            question: `${who} hangs ${an(m)} kg ${thing} on a steel wire with a cross section of ${A} mm². How many newtons does each square millimeter of the wire have to hold?`,
            right: { value: stress, why: `The pull is ${m} × 9.8 = ${num(F)} N, and it's spread over ${A} mm²: ${num(F)} / ${A} = ${num(stress)} N on each.` },
            wrong: [
              { value: F, why: `That's the whole pull. It's spread over the ${A} square millimeters of the wire.`, mistake: "size-left-in", work: [`${m} × 9.8 = ${num(F)} N`] },
              { value: m / A, why: "You divided up the kilograms. What pulls on the wire is their weight, 9.8 N for each one.", mistake: "small-units", work: [`${m} / ${A} = ${num(m / A)}`] },
              { value: F * A, why: "You multiplied by the area. But a thicker wire has it easier, so there must be less force on each square millimeter.", mistake: "upside-down", work: [`${num(F)} × ${A} = ${num(F * A)}`] },
            ],
            typed: { unit: "N", hint: "Find the force in newtons first, then divide it over the cross section." },
            solution: [`The Earth pulls on ${m} kg with ${m} × 9.8 = ${num(F)} N, and the wire has to hold all of it.`, `The cross section is ${A} mm², so think of ${A} threads side by side, each of 1 mm².`, `Each one holds ${num(F)} / ${A} = ${num(stress)} N, and that's the stress.`],
            sense: `Ordinary steel can take about 250 N on each square millimeter before it stays stretched, and good wire can take much more. So this wire ${stress < 200 ? "is safe" : "is close to what ordinary steel can take"}.`,
            proof: () => solve((s) => (s * A) / g - m, 0, 5000),
          };
        }
        if (kind === 1) {
          const [thing, lengths] = r.pick([["steel girder of a bridge", [20, 40, 60, 80]], ["cable of a ski lift", [300, 600, 800, 1200]], ["wire of a power line", [80, 150, 200, 250]], ["steel rope of a crane", [15, 30, 45]], ["rod in the roof of a hall", [12, 18, 24]]] as const), L = r.pick(lengths), e = r.pick([2, 3, 4, 5, 6, 8]), d = (L * e) / 10;
          return {
            question: `${capital(an(`${num(L)} m`))} long ${thing} is pulled, and the strain in it is ${e} parts in 10,000. How many millimeters longer does it get?`,
            right: { value: d, why: `The strain is a fraction of the length: ${e}/10,000 × ${num(L)} m = ${num(d / 1000)} m, which is ${num(d)} mm.` },
            wrong: [
              { value: e / 10, why: `That's how much one single meter stretches. There are ${num(L)} of them, one after the other.`, mistake: "size-left-in", work: [`${e}/10,000 of 1 m = ${num(e / 10)} mm`] },
              { value: d / 1000, why: "That's the answer in meters. One meter is 1,000 millimeters.", mistake: "small-units", work: [`${e}/10,000 × ${num(L)} = ${num(d / 1000)} m`] },
              { value: e * L, why: `${e} parts in 10,000 means ${e} divided by 10,000. Converting meters to millimeters then multiplies by 1,000, so altogether you divide by 10.`, mistake: "small-units", work: [`${e} × ${num(L)} = ${num(e * L)}`] },
            ],
            typed: { unit: "mm", hint: "The strain is a fraction. Take that fraction of the whole length, and then convert meters to millimeters." },
            solution: [`A strain of ${e} parts in 10,000 means that every piece gets longer by this fraction of itself. One meter is 1,000 mm, so it stretches by ${e}/10,000 × 1,000 = ${num(e / 10)} mm.`, `There are ${num(L)} meters, and each one stretches that much: ${num(L)} × ${num(e / 10)} = ${num(d)} mm.`],
            sense: `Each meter stretches by less than a millimeter. ${d > 100 ? "Over this length it still adds up to more than the width of your hand, so it has to be planned for." : "You'd hardly see it, but builders have to leave room for it."}`,
            proof: () => { let sum = 0; for (let i = 0; i < L * 100; i++) sum += (0.01 * e) / 1e4; return sum * 1000; },
          };
        }
        const metal = r.pick(["steel", "copper", "brass", "aluminum"]), d0 = r.pick([0.4, 0.5, 0.6, 0.8, 1.2, 1.5]);
        if (kind === 2) {
          const [L0, L1] = r.pick([[1, 2.5], [2, 5], [2, 3], [3, 12], [4, 1], [1.5, 6], [5, 2], [3, 1], [2, 0.5], [0.5, 4]] as const), d = (d0 * L1) / L0, k = L1 / L0;
          if (d0 / L0 > 1) return null;
          return {
            question: `${capital(an(`${L0} m`))} long ${metal} wire gets ${d0} mm longer when a bag hangs on it. ${who} hangs the same bag on ${an(`${L1} m`)} long piece of the same wire. How many millimeters does this one stretch?`,
            right: { value: d, why: `Every meter is pulled with the same force and stretches by the same ${num(d0 / L0)} mm. So ${L1} m of wire stretches ${num(d)} mm.` },
            wrong: [
              { value: d0, why: "It's true that the force is the same. But every meter of the wire stretches a little, and the number of meters has changed.", mistake: "size-left-in", work: [`Same bag, same stretch: ${d0} mm`] },
              { value: d0 / k, why: `You flipped the ratio. A ${k > 1 ? "longer" : "shorter"} wire has ${k > 1 ? "more" : "fewer"} meters to stretch.`, mistake: "upside-down", work: [`${d0} × ${L0} / ${L1} = ${num(d0 / k)} mm`] },
              { value: d0 * k ** 3, why: "The cube of the length belongs to a beam that bends. When a wire is pulled, every meter stretches the same, so the length counts once.", mistake: "neighbor-formula", work: [`${L1} / ${L0} = ${num(k)}`, `${d0} × ${num(k)}³ = ${num(d0 * k ** 3)} mm`] },
            ],
            typed: { unit: "mm", hint: "How much does one meter of this wire stretch under the bag?" },
            solution: ["The bag pulls on every meter of the wire with its whole weight, so every meter gets longer by the same amount.", `In the first wire, each meter stretches by ${d0} / ${L0} = ${num(d0 / L0)} mm.`, `The second wire is ${L1} m long, so it stretches by ${num(d0 / L0)} × ${L1} = ${num(d)} mm.`],
            sense: `The wire is ${num(k)} times as long, and it stretches ${num(k)} times as much. The strain is the same in both.`,
            proof: () => (d0 * bySlices(100, L1, 1, 200)) / bySlices(100, L0, 1, 200),
          };
        }
        const [D0, D1] = r.pick([[1, 2], [1, 3], [2, 3], [2, 4], [2, 1], [3, 1.5], [1, 1.5], [0.8, 1.6], [0.5, 1.5]] as const), k = D1 / D0, d = d0 / k ** 2, share = k > 1 ? `${num(k * k)} times less` : `${num(1 / (k * k))} times as much`;
        return {
          question: `${capital(an(`${D0} mm`))} thick ${metal} wire gets ${d0} mm longer under some load. ${who} hangs the same load on a wire of the same metal and length, but ${D1} mm thick. How many millimeters does it stretch?`,
          right: { value: d, why: `${num(k)} times the thickness means ${num(k)}² = ${num(k * k)} times the area. So each square millimeter holds ${share}, and the wire stretches ${d0} / ${num(k * k)} = ${num(d)} mm.` },
          wrong: [
            { value: d0 / k, why: `The load is spread over the area, and the area goes as the square of the thickness: ${num(k)}² = ${num(k * k)}.`, mistake: "grows-evenly", work: [`${d0} / ${by(k)} = ${num(d0 / k)} mm`] },
            { value: d0, why: "The load is the same, but the number of threads sharing it isn't.", mistake: "size-left-in", work: [`Same load, same stretch: ${d0} mm`] },
            { value: d0 * k ** 2, why: `A ${k > 1 ? "thicker" : "thinner"} wire must stretch ${k > 1 ? "less" : "more"}, not ${k > 1 ? "more" : "less"}.`, mistake: "upside-down", work: [`${d0} × ${num(k * k)} = ${num(d0 * k * k)} mm`] },
          ],
          typed: { unit: "mm", hint: "How many times as large is the cross section? The area goes as the square of the thickness." },
          solution: ["The load is spread over the whole cross section, so it's the area that counts.", `The new wire is ${D1} / ${D0} = ${num(k)} times as thick. The cross section is ${k > 1 ? "wider" : "narrower"} in both directions, so its area is ${num(k)}² = ${num(k * k)} times as large.`, `Each square millimeter holds ${share}, so the stretch is ${d0} / ${by(k * k)} = ${num(d)} mm.`],
          sense: k > 1 ? "A thicker wire stretches less, as it should." : "A thinner wire stretches more, as it should.",
          proof: () => { const threads = (D: number) => area((q) => 2 * Math.PI * q, 0, D / 2, 200); return (d0 * bySlices(100, 1, threads(D1), 200)) / bySlices(100, 1, threads(D0), 200); },
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 2) {
          const [metal, Y] = r.pick(METALS), L = r.pick([1.2, 1.5, 2, 2.5, 3]), A = r.pick([0.5, 0.8, 1, 1.5, 2]), F = r.pick([20, 25, 30, 40, 50, 60, 80, 100]), d = round((F * L) / (A * Y), 3), found = round((F * L) / (A * d), 3);
          if (F / A > 90 || d < 0.1) return null;
          return {
            question: `In the lab, ${who} pulls on a wire of unknown metal with ${F} N. The wire is ${L} m long with a cross section of ${A} mm², and it gets ${num(d)} mm longer. What is Young's modulus of the metal, in GPa?`,
            right: { value: found, why: `The stress is ${num(F / A)} × 10⁶ Pa and the strain is ${num(d / L)} × 10⁻³. Divide them and you get ${num(found)} × 10⁹ Pa, or ${num(found)} GPa.` },
            wrong: [
              { value: F / A, why: "That's the stress, in N on each square millimeter. You still have to divide it by the strain.", mistake: "stopped-early", work: [`${F} / ${A} = ${num(F / A)}`] },
              { value: F / (A * d), why: `You divided by the whole stretch. What tells you about the material is the stretch per meter, and there are ${L} meters.`, mistake: "size-left-in", work: [`${F} / (${A} × ${num(d)}) = ${num(F / (A * d))}`] },
              { value: found / L / L, why: `The length is on the wrong side. The strain is ${num(d)} mm divided by the length, not multiplied by it.`, mistake: "upside-down", work: [`${F} / (${A} × ${num(d)} × ${L}) = ${num(found / L / L)}`] },
            ],
            typed: { unit: "GPa", hint: "Y is stress divided by strain. Work out each of them first." },
            solution: [`Stress: ${F} N on ${A} mm² is ${F} / (${num(A)} × 10⁻⁶) = ${num((F / A) * 1e6)} Pa.`, `Strain: ${num(d)} mm on ${L} m is ${num(d / 1000)} / ${L} = ${num(d / 1000 / L)}, with no units.`, `Y = stress / strain = ${num((F / A) * 1e6)} / ${by(d / 1000 / L)} = ${num(found * 1e9)} Pa.`, `That's ${num(found)} GPa, because 1 GPa is 10⁹ Pa.`],
            sense: `In a table of metals this fits ${metal}, which has about ${Y} GPa.`,
            proof: () => solve((y) => d - bySlices(F, L, A, y), 1, 1000),
          };
        }
        const [tell, metal, Y, masses, areas, lengths, part] = r.pick([
          ["An elevator cabin of {m} kg hangs on a steel cable", "steel", 200, [800, 1000, 1200, 1500, 1800], [250, 300, 400, 500], [20, 30, 45, 60, 80], "cable"],
          ["A crane holds a crate of {m} kg on a steel rope", "steel", 200, [1500, 2000, 2500, 3000, 4000], [200, 250, 300, 400], [12, 15, 25, 30, 40], "rope"],
          ["A chandelier of {m} kg hangs on a brass rod", "brass", 100, [60, 80, 90, 120, 150], [20, 25, 40, 50], [2, 3, 4, 5], "rod"],
          ["A lamp of {m} kg hangs on a copper wire", "copper", 120, [3, 4, 5, 6, 8], [1.5, 2, 2.5, 4], [2, 3, 4, 5], "wire"],
          ["A stage curtain of {m} kg hangs on an aluminum rod", "aluminum", 70, [40, 60, 80, 100], [12, 15, 20, 30], [2.5, 3, 4, 6], "rod"],
          ["A roof of {m} kg rests on a concrete pillar", "concrete", 30, [30000, 40000, 60000, 80000], [90000, 120000, 160000], [2.5, 3, 4, 5], "pillar"],
        ] as const);
        const m = r.pick(masses), A = r.pick(areas), L = r.pick(lengths), F = m * g, d = (F * L) / (A * Y), pressed = part === "pillar", more = pressed ? "shorter" : "longer", story = tell.replace("{m}", num(m));
        if (F / A > (pressed ? 9 : 110)) return null;
        if (kind === 0) return {
          question: `${story}. The ${part} is ${L} m long and has a cross section of ${num(A)} mm². ${capital(metal)} has Y = ${Y} GPa. How many millimeters ${more} does the ${part} get?`,
          right: { value: d, why: `F L/(A Y) = ${num(F)} × ${L} / (${num(A * 1e-6)} × ${pa(Y)}) = ${num(d / 1000)} m, or ${num(d)} mm.` },
          wrong: [
            { value: d / L, why: `That's how much ${more} each meter gets. The ${part} is ${L} meters long.`, mistake: "stopped-early", work: [`strain = ${num(d / L / 1000)}, so ${num(d / L)} mm on each meter`] },
            { value: d / g, why: `You used the kilograms as the force. The Earth pulls on each one with 9.8 N.`, mistake: "small-units", work: [`${num(m)} × ${L} / (${num(A * 1e-6)} × ${pa(Y)}) = ${num(d / g / 1000)} m`] },
            { value: d / 1000, why: "That's the change in meters. In millimeters it's 1,000 times that number.", mistake: "small-units", work: [`${num(d / 1000)} m`] },
            { value: F / A, why: "That's the stress, in N on each square millimeter. There are two steps left: divide by Y, and multiply by the length.", mistake: "stopped-early", work: [`${num(F)} / ${by(A)} = ${num(F / A)}`] },
          ],
          typed: { unit: "mm", hint: "Start with the force in newtons and the area in m². Then find the stress, the strain, and the change in length." },
          solution: [
            `The force is ${num(m)} × 9.8 = ${num(F)} N. The area is ${num(A)} × 10⁻⁶ = ${num(A * 1e-6)} m².`,
            `Stress = ${num(F)} / ${by(A * 1e-6)} = ${num((F / A) * 1e6)} Pa.`,
            `Strain = stress / Y = ${num((F / A) * 1e6)} / ${by(Y * 1e9)} = ${num(d / L / 1000)}. Every piece gets ${more} by this fraction.`,
            `Multiply by the whole length: ${num(d / L / 1000)} × ${L} = ${num(d / 1000)} m = ${num(d)} mm.`,
          ],
          sense: pressed ? "That's no more than the thickness of a coin, under the weight of a whole roof. Stone and concrete are good at being pressed." : `The stress is ${num(F / A)} N on each square millimeter, well below what the metal can take. ${d > 5 ? "You could measure the stretch with a ruler." : "You'd hardly see the stretch."}`,
          proof: () => bySlices(F, L, A, Y),
        };
        const most = round(d, 2), need = (F * L) / (most * Y);
        return {
          question: `${story}. The ${part} is ${L} m long and must not get more than ${num(most)} mm ${more}. ${capital(metal)} has Y = ${Y} GPa. What cross section does it need, in mm²?`,
          right: { value: need, why: `The strain can be ${num(most / 1000)} / ${L} = ${num(most / 1000 / L)}, so the stress can be ${num((most / L) * Y * 1e6)} Pa. ${num(F)} N divided by that is ${num(need * 1e-6)} m², or ${num(need)} mm².` },
          wrong: [
            { value: need / L, why: `You left out the length. The limit of ${num(most)} mm is for all ${L} meters together, so each meter gets only a fraction of it.`, mistake: "size-left-in", work: [`${num(F)} / (${num(most / 1000)} × ${pa(Y)}) = ${num(need / L / 1e6)} m²`] },
            { value: need / g, why: "You used the kilograms as the force. The Earth pulls on each one with 9.8 N.", mistake: "small-units", work: [`${num(m)} in place of ${num(F)}`] },
            { value: need / L / L, why: `The length is on the wrong side. A longer ${part} gives more, so it has to be thicker, not thinner.`, mistake: "upside-down", work: [`${num(F)} / (${num(most / 1000)} × ${pa(Y)} × ${L}) = ${num(need / L / L / 1e6)} m²`] },
          ],
          typed: { unit: "mm²", hint: `Work backward. How much can each meter give? What stress does that take?` },
          solution: [`Work backward. Each meter can give ${num(most)} / ${L} = ${num(most / L)} mm, so the strain can be ${num(most / 1000 / L)}.`, `The stress for that is Y × strain = ${pa(Y)} × ${num(most / 1000 / L)} = ${num((most / L) * Y * 1e6)} Pa.`, `The force is ${num(m)} × 9.8 = ${num(F)} N, so the area is force / stress = ${num(need * 1e-6)} m².`, `A square meter has a million square millimeters, so that's ${num(need)} mm².`],
          sense: `${pressed ? `That's a square pillar about ${num(Math.sqrt(need) / 10, 2)} cm wide.` : `A round ${part} of that size is ${num(2 * Math.sqrt(need / Math.PI), 2)} mm thick.`} That's reasonable for a load like this.`,
          proof: () => solve((a) => most - bySlices(F, L, a, Y), need / 9, need * 9),
        };
      }
      const kind = r.int(0, 2);
      if (kind === 2) {
        const [metal, Y, , rho] = r.pick(STUFF.filter(([n]) => ["steel", "aluminum", "copper", "titanium", "nylon"].includes(n))), L = r.pick([100, 150, 200, 300, 400, 500, 600, 800, 1000]), strain = (rho * g * L) / (Y * 1e9), d = strain * L * 500;
        if (metal === "nylon" && L > 400) return null;
        return {
          question: `${capital(an(metal))} cable hangs freely down a shaft ${num(L)} m deep, with nothing at its lower end. ${capital(metal)} has a density of ${num(rho)} kg/m³ and Y = ${Y} GPa. How many millimeters longer does the cable get from its own weight?`,
          right: { value: d, why: `The top holds the whole cable and the bottom holds nothing, so the average stress is ½ ρ g L. That gives ½ × ${num(strain)} × ${num(L)} m = ${num(d)} mm.` },
          wrong: [
            { value: 2 * d, why: "You had every meter holding the whole cable. That would be right for a load at the lower end, but here the lowest meter holds almost nothing.", mistake: "neighbor-formula", work: [`stress at the top = ${num(rho)} × 9.8 × ${num(L)} = ${num(rho * g * L)} Pa`, `${num(rho * g * L)} / ${by(Y * 1e9)} × ${num(L)} = ${num((2 * d) / 1000)} m`] },
            { value: strain * 1000, why: "That's how much the top meter stretches, in millimeters. You still have to add up all the other meters.", mistake: "stopped-early", work: [`${num(rho * g * L)} / ${by(Y * 1e9)} = ${num(strain)}`] },
            { value: d / 1000, why: "That's the stretch in meters, and the question asks for millimeters.", mistake: "small-units", work: [`${num(d / 1000)} m`] },
          ],
          typed: { unit: "mm", hint: "How much does the top meter have to hold? And the lowest one? What's the average? The thickness cancels." },
          solution: [
            "Call the cross section of the cable A. Each point has to hold everything that hangs below it. At the bottom that's nothing, and at the top it's the whole cable.",
            `The whole cable weighs ρ g A L. Divide by A, and the stress at the top is ρ g L = ${num(rho)} × 9.8 × ${num(L)} = ${num(rho * g * L)} Pa. The area canceled, so thick and thin cables stretch the same.`,
            `The stress grows steadily from zero at the bottom, so on average it's half of that: ${num((rho * g * L) / 2)} Pa.`,
            `Average strain = ${num((rho * g * L) / 2)} / ${by(Y * 1e9)} = ${num(strain / 2)}.`,
            `Multiply by the length: ${num(strain / 2)} × ${num(L)} = ${num(d / 1000)} m = ${num(d)} mm.`,
          ],
          sense: "A cable twice as long would stretch four times as much, because it has twice as many meters and each one holds twice as much on average.",
          proof: () => bySlices(0, L, 100, Y, rho * g * L * 1e-4),
        };
      }
      const [x, y] = r.some(METALS.filter(([n]) => ["steel", "aluminum", "copper", "brass", "titanium"].includes(n)), 2), A1 = r.pick([1, 1.5, 2, 2.5, 3, 4]), A2 = r.pick([1, 1.5, 2, 2.5, 3, 4]), m = r.pick([12, 15, 20, 25, 30, 40]), F = m * g;
      if (kind === 0) {
        const L1 = r.pick([1, 1.5, 2, 3]), L2 = r.pick([1, 1.5, 2, 3, 4]), d1 = (F * L1) / (A1 * x[1]), d2 = (F * L2) / (A2 * y[1]), d = d1 + d2;
        if (F / Math.min(A1, A2) > 125) return null;
        return {
          question: `${capital(an(x[0]))} wire, ${L1} m long with a cross section of ${A1} mm², hangs from a hook. Tied to its lower end is ${an(y[0])} wire, ${L2} m long with ${A2} mm², and at the very bottom hangs ${an(m)} kg weight. ${capital(x[0])} has Y = ${x[1]} GPa and ${y[0]} has ${y[1]} GPa. How many millimeters does the weight sink because the wires stretch?`,
          right: { value: d, why: `The whole ${num(F)} N goes through both wires. The first stretches ${num(d1)} mm and the second ${num(d2)} mm, which makes ${num(d)} mm together.` },
          wrong: [
            { value: d / 2, why: `You gave each wire half the load. But one hangs below the other, so each has to hold the whole ${num(F)} N.`, mistake: "load-by-feel", work: [`${num(F)} / 2 = ${num(F / 2)} N for each`, `${num(d1 / 2)} + ${num(d2 / 2)} = ${num(d / 2)} mm`] },
            { value: d1, why: `That's the stretch of the ${x[0]} wire alone. The ${y[0]} wire below it stretches too.`, mistake: "one-part-only", work: [`${num(F)} × ${L1} / (${A1} × 10⁻⁶ × ${pa(x[1])}) = ${num(d1 / 1000)} m`] },
            { value: d2, why: `That's the stretch of the ${y[0]} wire alone. The ${x[0]} wire above it stretches too.`, mistake: "one-part-only", work: [`${num(F)} × ${L2} / (${A2} × 10⁻⁶ × ${pa(y[1])}) = ${num(d2 / 1000)} m`] },
          ],
          typed: { unit: "mm", hint: "How big is the force in the upper wire, and in the lower one? Work out each stretch separately." },
          solution: [
            `The weight pulls with ${m} × 9.8 = ${num(F)} N. It hangs on the ${y[0]} wire, which hangs on the ${x[0]} wire, so the whole force goes through both.`,
            `${capital(x[0])}: ΔL = F L/(A Y) = ${num(F)} × ${L1} / (${A1} × 10⁻⁶ × ${pa(x[1])}) = ${num(d1 / 1000)} m, or ${num(d1)} mm.`,
            `${capital(y[0])}: ${num(F)} × ${L2} / (${A2} × 10⁻⁶ × ${pa(y[1])}) = ${num(d2 / 1000)} m, or ${num(d2)} mm.`,
            `The weight sinks by both together: ${num(d1)} + ${num(d2)} ${equals([d1, d2], d)} ${num(d)} mm.`,
          ],
          sense: Math.max(d1, d2) < 0.56 * d ? "Both wires stretch by about the same amount here, so if you leave one out, you lose half of the answer." : `Most of it comes from the ${d1 > d2 ? x[0] : y[0]} wire. ${(d1 > d2 ? L1 / A1 - L2 / A2 : L2 / A2 - L1 / A1) > 1e-9 ? "It's the longer one for its cross section." : "It's made of the softer metal."}`,
          // Another way: the energy that the falling weight gives up, half of force times way, sits in the two wires.
          proof: () => ((L1 * 1000 * A1 * (F / A1) ** 2) / (2 * x[1] * 1000) + (L2 * 1000 * A2 * (F / A2) ** 2) / (2 * y[1] * 1000)) / (F / 2),
        };
      }
      const k1 = A1 * x[1], k2 = A2 * y[1], F1 = (F * k1) / (k1 + k2);
      if (F / (A1 + A2) > 110) return null;
      return {
        question: `${capital(an(m))} kg weight hangs on two wires at once, ${an(x[0])} wire of ${A1} mm² and ${an(y[0])} wire of ${A2} mm². They run side by side, have the same length, and are clamped together at the top and bottom. ${capital(x[0])} has Y = ${x[1]} GPa and ${y[0]} has ${y[1]} GPa. How many newtons does the ${x[0]} wire carry?`,
        right: { value: F1, why: `Both stretch by the same amount, so the forces go as area times Y: ${num(k1)} to ${num(k2)}. The ${x[0]} wire takes ${num(k1)} out of ${num(k1 + k2)} parts of ${num(F)} N.` },
        wrong: [
          { value: F / 2, why: "Half and half would be right for two identical wires. Here one is stiffer than the other, so it takes more.", mistake: "load-by-feel", work: [`${num(F)} / 2 = ${num(F / 2)} N`] },
          { value: (F * A1) / (A1 + A2), why: "You divided the load by area alone. But the metals differ too, and for the same stretch the stiffer one pulls harder.", mistake: "one-part-only", work: [`${num(F)} × ${A1} / ${by(A1 + A2)} = ${num((F * A1) / (A1 + A2))} N`] },
          { value: (F * x[1]) / (x[1] + y[1]), why: "You divided the load by the stiffness of the metals alone. How thick each wire is matters just as much.", mistake: "one-part-only", work: [`${num(F)} × ${x[1]} / ${x[1] + y[1]} = ${num((F * x[1]) / (x[1] + y[1]))} N`] },
          { value: F - F1, why: `That's what the ${y[0]} wire carries. The question asks about the ${x[0]} wire.`, mistake: "stopped-early", work: [`${num(F)} × ${num(k2)} / ${by(k1 + k2)} = ${num(F - F1)} N`] },
        ],
        typed: { unit: "N", hint: "What do the two wires have in common? They're clamped together, so they stretch by the same amount." },
        solution: [
          `The weight pulls with ${m} × 9.8 = ${num(F)} N, and the two wires hold it together.`,
          "They're clamped together and equally long, so both have the same strain. Call it e.",
          `Force = area × Y × strain. In these units the ${x[0]} wire pulls with ${A1} × ${x[1]} = ${num(k1)} parts, and the ${y[0]} wire with ${A2} × ${y[1]} = ${num(k2)} parts.`,
          `So the ${x[0]} wire takes ${num(k1)} out of ${num(k1 + k2)} parts: ${num(F)} × ${num(k1)} / ${by(k1 + k2)} = ${num(F1)} N.`,
        ],
        sense: `The ${y[0]} wire carries the rest, ${num(F - F1)} N. In the same way, the steel bars in concrete carry far more than their share of the area.`,
        proof: () => { const e = solve((q) => k1 * q + k2 * q - F, 0, F); return k1 * e; },
      };
    },
  },
  {
    id: "thinner-volume", name: "Longer, thinner, and what the volume does",
    spot: "Something is pulled or pressed in one direction, and the question is about its width, its thickness or its volume. Or two pulls act at once in different directions.",
    teach: [
      "Cut a wide strip from an old balloon, draw a square on it, and pull. The square becomes a rectangle, longer one way and narrower the other. A metal rod does the same, though you can't see it. For steel, whenever the length grows by 1 part, the width and the height each shrink by 0.3 parts. That number, 0.3, is σ.",
      "What happens to the volume? Think of a bank account with three entries. The length pays in 1, the width takes out σ, and the height takes out σ, so what's left is 1 − 2σ. For steel that's 0.4, for glass 0.6, for cork nearly 1, and for rubber almost nothing.",
      "We can just add because the changes are tiny. For a box, 1.001 × 0.9997 × 0.9997 is 1.0004, and adding gives the same: 1 − 0.3 − 0.3 = 0.4 parts in 1,000.",
      "With two pulls at once, keep an account for each direction. Along the first pull, S₁ pays in S₁/Y, and the pull S₂ at right angles to it takes out σ S₂/Y. So pulls in different directions work against each other.",
    ],
    see: {
      demo: { plot: "squash" },
      guess: "When you stretch a rod, its volume grows by 1 − 2σ parts for each part of length. For which σ does the volume not change at all? And what must the curve \"Squeezed from all sides\" do there?",
      saw: "At σ = 0.5, nothing is left of 1 − 2σ. A solid that won't change its volume can't be squeezed from all sides, so that curve climbs without limit as you get close to 0.5. At σ = 0, like cork, it's at its lowest, a third of Y.",
    },
    plan: [
      "Write three lines: length, width, height. Longer is plus, shorter is minus.",
      "A pull along the length gives the length +e and the other two −σ e each. A push flips all three signs.",
      "If there are more pulls, do the same for each one and add line by line.",
      "For the volume, add the three lines. For a single pull that gives (1 − 2σ) e.",
      "The result is a fraction. Multiply it by the real thickness or volume if that's what the question asks for.",
    ],
    say: {
      ask: "Someone says: \"When I stretch a steel rod it gets thinner, so its volume stays the same.\" What do you tell them?",
      points: ["It does get thinner", "But each side loses only 0.3 of what the length gains", "Two sides lose 0.6 together", "So the volume grows by 0.4 parts for each part of length"],
      model: "You're right that it gets thinner. But in steel, each side loses only 0.3 parts when the length gains 1, so the width and height together lose 0.6. That leaves 0.4 parts, and the volume grows a little. Only in something like rubber, where each side loses half a part, does it come out even.",
    },
    step: "Thinner as it gets longer",
    make: (r, level): Made | null => {
      const [stuff, , s] = r.pick(STUFF), who = r.pick(PEOPLE);
      /** Stone breaks when it is pulled this far, so it is pressed. Lead gives way for good very early, so it gets only small strains. */
      const brittle = ["concrete", "granite"].includes(stuff), most = stuff === "lead" ? 3 : 8;
      if (level === 1) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const d = r.pick([8, 10, 12, 15, 20, 25, 30, 40, 50]), e = r.pick([2, 3, 4, 5, 6, 8].filter((q) => q <= most)), pull = !brittle && r.chance(0.6), thin = (d * e * s) / 10;
          return {
            question: `${capital(an(stuff))} rod is ${d} mm thick and has σ = ${s}. It's ${pull ? "pulled until it's" : "pressed at its ends until it's"} ${e} parts in 10,000 ${pull ? "longer" : "shorter"}. By how many micrometers does it get ${pull ? "thinner" : "thicker"}? (1 mm is 1,000 micrometers.)`,
            right: { value: thin, why: `The thickness changes by the fraction σ × ${e} = ${parts(s * e)} in 10,000. Of ${num(d * 1000)} micrometers, that's ${num(thin)}.` },
            wrong: [
              { value: (d * e) / 10, why: `You let the thickness change by the same fraction as the length. It changes only ${s} times as much.`, mistake: "volume-stays", work: [`${e}/10,000 × ${num(d * 1000)} = ${num((d * e) / 10)} micrometers`] },
              { value: (d * e) / 20, why: `You took half of the strain, as if the volume had to stay the same. That would be right only for σ = ½, and here it's ${s}.`, mistake: "volume-stays", work: [`½ × ${e}/10,000 × ${num(d * 1000)} = ${num((d * e) / 20)} micrometers`] },
              { value: s * e, why: `That's the fraction, in parts in 10,000. Now take that fraction of the ${d} mm.`, mistake: "stopped-early", work: [`${s} × ${e} = ${num(s * e)}`] },
            ],
            typed: { unit: "micrometers", hint: "Find the fraction first: σ times the strain. Then take that fraction of the thickness." },
            solution: [`The length changes by ${e} parts in 10,000. The thickness changes the other way, by σ times that: ${s} × ${e} = ${parts(s * e)} in 10,000.`, `The rod is ${d} mm, or ${num(d * 1000)} micrometers, thick.`, `${num(s * e)}/10,000 × ${num(d * 1000)} = ${num(thin)} micrometers.`],
            sense: `A hair is about 70 micrometers thick. You could never see a change like this, but a good instrument can measure it, and that's how σ is found.`,
            proof: () => solve((x) => (1 + e / 1e4) * (1 - x / (d * 1000)) ** 2 - 1 - ((1 - 2 * s) * e) / 1e4, 0, d * e),
          };
        }
        if (kind === 1) {
          const e = r.pick([100, 200, 300, 400, 500, 600, 800].filter((q) => q <= most * 100)), pull = !brittle && r.chance(0.6), grow = (1 - 2 * s) * e;
          return {
            question: `You ${pull ? "pull" : "press"} ${an(stuff)} rod with σ = ${s} until it's ${e} parts in a million ${pull ? "longer" : "shorter"}. By how many parts in a million does its volume ${pull ? "grow" : "shrink"}?`,
            right: { value: grow, why: `The length ${pull ? "gains" : "loses"} ${e}. The width and height ${pull ? "lose" : "gain"} ${s} × ${e} = ${num(s * e)} each. That leaves ${num(grow)}.` },
            wrong: [
              { value: e, why: `That would be right only if the sides didn't move at all. They ${pull ? "shrink" : "swell"} by ${num(s * e)} parts each.`, mistake: "one-part-only", work: [`Only the length: ${e}`] },
              { value: (1 - s) * e, why: "You counted the width but not the height. Both sides change.", mistake: "one-part-only", work: [`${e} − ${num(s * e)} = ${num((1 - s) * e)}`] },
              { value: (1 + 2 * s) * e, why: `The sides change in the opposite direction from the length. When it gets ${pull ? "longer, they get narrower" : "shorter, they get wider"}.`, mistake: "sign-turned", work: [`${e} + 2 × ${num(s * e)} = ${num((1 + 2 * s) * e)}`] },
              { value: 2 * s * e, why: "That's only what the two sides give back. Subtract it from the change in length.", mistake: "stopped-early", work: [`2 × ${s} × ${e} = ${num(2 * s * e)}`] },
            ],
            typed: { unit: "parts in a million", hint: "Make three lines: length, width, height. Then add the changes with their signs." },
            solution: [`Length: ${pull ? "+" : "−"}${e} parts.`, `Width: the other way, σ times as much, ${s} × ${e} = ${num(s * e)} parts. The height does the same.`, `Together: ${e} − ${num(s * e)} − ${num(s * e)} ${equals([e, -s * e, -s * e], grow)} ${num(grow)} parts in a million ${pull ? "more" : "less"} volume.`],
            sense: s > 0.4 ? "There's not much left. This metal is close to rubber, which keeps its volume." : `That's 1 − 2 × ${s} = ${num(1 - 2 * s)} times the strain. It's less than the strain itself, as it has to be.`,
            proof: () => { const q = (pull ? 1e-7 : -1e-7) * e, w = 1 - s * q; return (Math.abs((1 + q) * w * w - 1) / 1e-7); },
          };
        }
        const [a, b, c] = r.some([1, 2, 3, 4, 5, 6, 7], 3), [thing, up, down] = [r.pick(["sheet of clear plastic", "sheet of a new plastic", "piece of coated cloth", "film for wrapping food", "thin sheet of foam"]), "longer", "thinner"], sum = a + b - c;
        if (sum <= 1) return null;
        return {
          question: `A ${thing} is pulled along its length and across its width at the same time. It ends up ${a} ${a === 1 ? "part" : "parts"} in 1,000 ${up}, ${b} ${b === 1 ? "part" : "parts"} wider and ${c} ${c === 1 ? "part" : "parts"} ${down}. By how many parts in 1,000 has its volume grown?`,
          right: { value: sum, why: `Small changes add up with their signs: ${a} + ${b} − ${c} = ${sum}.` },
          wrong: [
            { value: a + b + c, why: `Getting ${down} takes volume away, so the ${c} has to be subtracted.`, mistake: "sign-turned", work: [`${a} + ${b} + ${c} = ${a + b + c}`] },
            { value: a, why: "That's only what the length does. The width and thickness change the volume just as much.", mistake: "one-part-only", work: [`Only the length: ${a}`] },
            { value: a + b, why: `You left out the thickness. It takes ${c} ${c === 1 ? "part" : "parts"} away again.`, mistake: "one-part-only", work: [`${a} + ${b} = ${a + b}`] },
          ],
          typed: { unit: "parts in 1,000", hint: "The volume is length × width × height, and for tiny changes you can just add. Which ones are plus, and which are minus?" },
          solution: ["The volume is length × width × height. When each of them changes by a small fraction, the changes add up.", `Longer and wider are plus, ${down} is minus: ${a} + ${b} − ${c} = ${sum} parts in 1,000.`],
          sense: `Multiplied out in full, it's ${num(1 + a / 1000)} × ${num(1 + b / 1000)} × ${num(1 - c / 1000)}, and the tiny products hardly matter.`,
          proof: () => ((1 + a * 1e-6) * (1 + b * 1e-6) * (1 - c * 1e-6) - 1) / 1e-6,
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const L = r.pick([1, 1.5, 2, 2.5, 3, 4]), A = r.pick([50, 80, 100, 200, 300, 400]), e = r.pick([2, 3, 4, 5, 6].filter((q) => q <= most)), pull = !brittle && r.chance(0.6), V = L * 1000 * A, dV = (V * e * (1 - 2 * s)) / 1e4;
          return {
            question: `${capital(an(stuff))} bar is ${num(L)} m long with a cross section of ${A} mm², and σ = ${s}. It's ${pull ? "pulled" : "pressed"} until it's ${e} parts in 10,000 ${pull ? "longer" : "shorter"}. By how many cubic millimeters does its volume ${pull ? "grow" : "shrink"}?`,
            right: { value: dV, why: `The volume is ${num(V)} mm³, and it changes by (1 − 2 × ${s}) × ${e} = ${parts((1 - 2 * s) * e)} in 10,000. That's ${num(dV)} mm³.` },
            wrong: [
              { value: (V * e) / 1e4, why: `You used only the change in length. The sides ${pull ? "shrink" : "swell"} and take back 2 × ${s} of it.`, mistake: "one-part-only", work: [`${num(V)} × ${e}/10,000 = ${num((V * e) / 1e4)} mm³`] },
              { value: (V * e * (1 - s)) / 1e4, why: "You counted only one side. The width and the height both change.", mistake: "one-part-only", work: [`${num(V)} × (1 − ${s}) × ${e}/10,000 = ${num((V * e * (1 - s)) / 1e4)} mm³`] },
              { value: (V * e * (1 + 2 * s)) / 1e4, why: "The sides change in the opposite direction from the length, so their part is subtracted, not added.", mistake: "sign-turned", work: [`${num(V)} × (1 + 2 × ${s}) × ${e}/10,000 = ${num((V * e * (1 + 2 * s)) / 1e4)} mm³`] },
            ],
            typed: { unit: "mm³", hint: "Find the volume of the whole bar in mm³ first. Then find the fraction by which it changes." },
            solution: [`The bar has a volume of ${num(L * 1000)} mm × ${A} mm² = ${num(V)} mm³.`, `The length ${pull ? "gains" : "loses"} ${e} parts in 10,000. The width and the height each go the other way by ${s} × ${e} = ${parts(s * e)}.`, `So the volume changes by ${e} − 2 × ${num(s * e)} = ${parts((1 - 2 * s) * e)} in 10,000.`, `${num((1 - 2 * s) * e)}/10,000 × ${num(V)} = ${num(dV)} mm³.`],
            sense: `Rolled into a ball, that would be ${num(2 * Math.cbrt((3 * dV) / (4 * Math.PI)), 2)} mm wide, almost nothing next to the whole bar.`,
            proof: () => { const q = (pull ? 1e-7 : -1e-7), w = 1 - s * q; return (Math.abs((1 + q) * w * w - 1) / 1e-7) * V * e * 1e-4; },
          };
        }
        if (kind === 1) {
          const wanted = r.int(18, 45) / 100, d = r.pick([10, 12, 15, 20, 25]), L = r.pick([0.5, 0.8, 1, 1.2, 1.5, 2]), dL = r.pick([0.3, 0.4, 0.5, 0.6, 0.8, 1, 1.2]), dd = round(d * 1000 * wanted * (dL / (L * 1000)), 3), found = round(dd / 1000 / d / (dL / 1000 / L), 2);
          return {
            question: `${who} pulls on a rod that's ${num(L)} m long and ${d} mm thick. It gets ${num(dL)} mm longer and ${num(dd)} micrometers thinner. What is Poisson's ratio σ of the material?`,
            right: { value: found, why: `The thickness shrinks by ${num((dd / d / 1000) * 1e6)} parts in a million and the length grows by ${num((dL / L / 1000) * 1e6)}. The ratio is ${num(found)}.` },
            wrong: [
              { value: dd / 1000 / dL, why: "You divided the two changes directly. First each one has to become a fraction, one of the thickness and the other of the length.", mistake: "size-left-in", work: [`${num(dd / 1000)} mm / ${by(dL)} mm = ${num(dd / 1000 / dL)}`] },
              { value: 1 / found, why: "The ratio is upside down. σ is how much thinner it gets for each part it gets longer.", mistake: "upside-down", work: [`${num((dL / L / 1000) * 1e6)} / ${by((dd / d / 1000) * 1e6)} = ${num(1 / found)}`] },
              { value: 0.5, why: "½ would be right only if the volume stayed the same, and few solids do that. Here you have measurements of what this one does.", mistake: "volume-stays", work: ["The volume stays the same, so each side loses half."] },
            ],
            typed: { unit: "", hint: "σ is the fraction by which it gets thinner, divided by the fraction by which it gets longer." },
            solution: [`Length: ${num(dL)} mm out of ${num(L * 1000)} mm is ${num((dL / L / 1000) * 1e6)} parts in a million.`, `Thickness: ${num(dd)} micrometers out of ${num(d * 1000)} micrometers is ${num((dd / d / 1000) * 1e6)} parts in a million.`, `σ = thinner / longer = ${num((dd / d / 1000) * 1e6)} / ${by((dL / L / 1000) * 1e6)} = ${num(found)}.`],
            sense: `It's between 0 and ½, as it should be for an ordinary material. ${found < 0.24 ? "Glass and concrete are near 0.2." : found < 0.37 ? "Most metals are near 0.3." : "That's close to soft metals like lead and gold, and to many plastics."}`,
            proof: () => solve((q) => (1 - (q * dL) / (L * 1000)) * d - (d - dd / 1000), 0, 1),
          };
        }
        const [thing, low, high] = r.pick([["A plastic rod", 32, 43], ["A rod of a new alloy", 24, 40], ["A strip of a new foam", 5, 30], ["A rod of hard rubber", 38, 47], ["A cord made of a soft plastic", 36, 47]] as const), wanted = r.int(low, high) / 100, e = r.pick([2, 3, 4, 5, 6, 8]), grow = round((1 - 2 * wanted) * e, 3), found = wanted;
        return {
          question: `${thing} hangs in a tube filled with oil, so any change in its volume can be read off. It's pulled until it's ${e} parts in 1,000 longer, and its volume grows by ${parts(grow)} in 1,000. What is its Poisson's ratio σ?`,
          right: { value: found, why: `The two sides together took away ${e} − ${num(grow)} = ${parts(e - grow)}, so each took ${num((e - grow) / 2)}. Divided by ${e}, that's ${num(found)}.` },
          wrong: [
            { value: 1 - grow / e, why: "That's what both sides take away together. σ is for just one of them, so halve it.", mistake: "one-part-only", work: [`(${e} − ${num(grow)}) / ${e} = ${num(1 - grow / e)}`] },
            { value: grow / e, why: `That's 1 − 2σ, the part that's left over. You still have to get σ from it.`, mistake: "stopped-early", work: [`${num(grow)} / ${e} = ${num(grow / e)}`] },
            { value: (1 + grow / e) / 2, why: `The volume grew by less than the length alone would give, because the sides took something away. So it's ${e} minus ${num(grow)}, not plus.`, mistake: "sign-turned", work: [`(${e} + ${num(grow)}) / (2 × ${e}) = ${num((1 + grow / e) / 2)}`] },
          ],
          typed: { unit: "", hint: "If only the length had changed, the volume would have grown by the same fraction. How much of that did the two sides take away?" },
          solution: [`If only the length had changed, the volume would have grown by ${e} parts in 1,000.`, `It grew by only ${num(grow)}, so the width and height together took away ${e} − ${num(grow)} = ${parts(e - grow)}.`, `They're alike, so each took ${parts((e - grow) / 2)}.`, `σ is that divided by the strain: ${num((e - grow) / 2)} / ${e} = ${num(found)}.`],
          sense: found > 0.45 ? "It's close to ½, so it nearly keeps its volume, much like rubber." : found < 0.12 ? "It's close to 0, so it hardly gets thinner, much like cork." : "It's between 0 and ½, like most solids.",
          proof: () => solve((q) => ((1 + e * 1e-6) * (1 - q * e * 1e-6) ** 2 - 1) / 1e-6 - grow, 0, 0.6),
        };
      }
      const kind = r.int(0, 2), [metal, E, p] = r.pick(METALS), soft = ["copper", "silver", "magnesium"].includes(metal);
      if (kind === 0) {
        const S = r.pick(soft ? [60, 80, 100] : [60, 80, 100, 120, 150]), T = r.pick([20, 30, 40, 50, 60, 80, 100]), press = r.chance(0.35), tank = r.chance(0.35), a: number = S, b = tank ? S / 2 : press ? -T : T, along = ((a - p * b) / E) * 1000;
        return {
          question: tank
            ? `The gas in a long closed ${metal} tank stretches its wall with ${S} N on each square millimeter around the tank, and half as much along it. ${capital(metal)} has Y = ${E} GPa and σ = ${p}. By how many micrometers does each meter around the tank get longer?`
            : `${capital(an(metal))} sheet is pulled along its length with ${S} N on each square millimeter. At the same time it's ${press ? "pressed together" : "pulled"} across its width with ${T} N on each square millimeter. Y = ${E} GPa and σ = ${p}. By how many micrometers does each meter of its length get longer?`,
          right: { value: along, why: `The first pull gives ${num((a / E) * 1000)}. The ${press && !tank ? "push" : "pull"} at right angles to it ${b < 0 ? "adds" : "takes away"} ${p} × ${num((Math.abs(b) / E) * 1000)}. That makes ${num(along)} micrometers in all.` },
          wrong: [
            { value: (a / E) * 1000, why: `That's what the first pull does alone. The ${b < 0 ? "push" : "pull"} at right angles to it changes this length too, by σ times its own strain.`, mistake: "one-part-only", work: [`${S} × 10⁶ / ${by(E * 1e9)} = ${num(a / E / 1000)}`] },
            { value: ((a + p * b) / E) * 1000, why: b < 0 ? "Pressing the sides together makes it longer, like a roll of dough between your hands, so this part is added." : "A pull at right angles makes it shorter in this direction, so this part is subtracted.", mistake: "sign-turned", work: [`${S} ${b < 0 ? "−" : "+"} ${p} × ${Math.abs(b)} = ${num(a + p * b)}`, `${num(a + p * b)} × 10⁶ / ${by(E * 1e9)} = ${num((a + p * b) / E / 1000)}`] },
            { value: a - p * b, why: "That's a stress, the one a single pull would need for the same stretch. Divide it by Y.", mistake: "stopped-early", work: [`${S} ${b < 0 ? "+" : "−"} ${p} × ${Math.abs(b)} = ${num(a - p * b)}`] },
          ],
          typed: { unit: "micrometers", hint: "Take the two one at a time. What does each of them do to this length? Then add." },
          solution: [
            `Take one at a time. By itself, the pull ${tank ? "around the tank" : "along the sheet"} gives a strain of ${S} × 10⁶ / ${by(E * 1e9)} = ${num(a / E / 1000)}, so each meter gets ${num((a / E) * 1000)} micrometers longer.`,
            `By itself, the ${b < 0 ? "push" : "pull"} of ${num(Math.abs(b))} N/mm² ${tank ? "along the tank" : "across the sheet"} makes each meter in its own direction ${b < 0 ? "shorter" : "longer"} by ${num((Math.abs(b) / E) * 1000)} micrometers.`,
            `The length we want then gets ${b < 0 ? "longer" : "shorter"} by σ times that: ${p} × ${num((Math.abs(b) / E) * 1000)} = ${num((p * Math.abs(b) * 1000) / E)} micrometers.`,
            `Now combine the two: ${num((a / E) * 1000)} ${b < 0 ? "+" : "−"} ${num((p * Math.abs(b) * 1000) / E)} ${equals([(a / E) * 1000, (-p * b * 1000) / E], along)} ${num(along)} micrometers.`,
          ],
          sense: b < 0 ? "Pulling one way and pressing the other both make it longer, so you get more than with the pull alone." : "Pulls in two directions work against each other, so you get less than with one pull alone.",
          proof: () => 1000 * strainOf([a, b, 0], E, p),
        };
      }
      if (kind === 1) {
        const a = r.pick([5, 8, 10, 12, 15, 20]), pairs = r.pick([1, 2, 2]), S = r.pick([20, 30, 40, 50, 60, 80, 100]), dV = (pairs * S * (1 - 2 * p) * a ** 3) / E;
        return {
          question: `${capital(an(metal))} cube has edges ${a} cm long. A press pushes on ${pairs === 1 ? "one pair" : "two pairs"} of opposite faces with ${S} N on each square millimeter, and ${pairs === 1 ? "the other faces are" : "the third pair is"} free. Y = ${E} GPa and σ = ${p}. By how many cubic millimeters does its volume shrink?`,
          right: { value: dV, why: `Each pair of pushes takes away (1 − 2σ) × S/Y of the volume. ${pairs === 1 ? "That's" : "Two pairs make"} ${num(dV / a ** 3 / 1000)}, and the cube has ${num(a ** 3 * 1000)} mm³.` },
          wrong: [
            pairs === 2
              ? { value: dV / 2, why: "That's what one pair of pushes does. The second pair takes away the same amount again.", mistake: "one-part-only", work: [`${num(1 - 2 * p)} × ${S} × 10⁶ / ${by(E * 1e9)} × ${num(a ** 3 * 1000)} = ${num(dV / 2)} mm³`] }
              : { value: 3 * dV, why: "The 3 belongs to a block that's squeezed on all six faces, like one deep in the sea. Here only two faces are pressed.", mistake: "neighbor-formula", work: [`3 × ${num(1 - 2 * p)} × ${S} × 10⁶ / ${by(E * 1e9)} × ${num(a ** 3 * 1000)} = ${num(3 * dV)} mm³`] },
            { value: dV / (1 - 2 * p), why: "You left out that the other edges get longer. Together they give back 2σ of what each push takes away.", mistake: "one-part-only", work: [`${pairs === 1 ? "" : "2 × "}${S} × 10⁶ / ${by(E * 1e9)} × ${num(a ** 3 * 1000)} = ${num(dV / (1 - 2 * p))} mm³`] },
            { value: (dV * (1 + 2 * p)) / (1 - 2 * p), why: "The sides swell while the pressed edge gets shorter, so their part is subtracted, not added.", mistake: "sign-turned", work: [`1 + 2 × ${p} = ${num(1 + 2 * p)}`] },
          ],
          typed: { unit: "mm³", hint: "What does one pair of pushes do to the three edges? Add those changes, then see how many pairs there are." },
          solution: [
            `One pair of pushes shortens its own edge by the fraction S/Y = ${S} × 10⁶ / ${by(E * 1e9)} = ${num(S / E / 1000)}.`,
            `The other two edges get longer by σ times that. So the volume loses (1 − 2 × ${p}) = ${num(1 - 2 * p)} times this fraction: ${num(((1 - 2 * p) * S) / E / 1000)}.`,
            pairs === 1 ? "There's only one pair of pushes, so that's all." : `The second pair does the same again, and the effects add: 2 × ${num(((1 - 2 * p) * S) / E / 1000)} = ${num(dV / a ** 3 / 1000)}.`,
            `The cube has ${a} × ${a} × ${a} cm³, which is ${num(a ** 3 * 1000)} mm³. That fraction of it is ${num(dV)} mm³.`,
          ],
          sense: `Out of ${num(a ** 3 * 1000)} cubic millimeters, that's very little. Metal is hard to squeeze.`,
          proof: () => { const t = 1e-6, push = (n: number) => (n <= pairs ? -t : 0); const e = [strainOf([push(1), push(2), 0], E, p), strainOf([push(2), push(1), 0], E, p), strainOf([0, push(1), push(2)], E, p)]; return ((1 - (1 + e[0]) * (1 + e[1]) * (1 + e[2])) / t) * S * a ** 3; },
        };
      }
      const S = r.pick(soft ? [40, 50, 60, 80, 100] : [40, 50, 60, 80, 100, 120, 150]), T = p * S, along = ((S * (1 - p * p)) / E) * 1000;
      return {
        question: `A wide ${metal} sheet is pulled along its length with ${S} N on each square millimeter. Clamps at its edges keep the width exactly as it was, but the thickness is free to change. Y = ${E} GPa and σ = ${p}. By how many micrometers does each meter of its length get longer?`,
        right: { value: along, why: `To keep the width, the clamps have to pull with σ S = ${num(T)} N/mm². That takes σ × ${num(T)} away from our pull, and ${num(S - p * T)} / ${E} gives ${num(along)} micrometers on each meter.` },
        wrong: [
          { value: (S / E) * 1000, why: "That's for a free sheet. Here the clamps pull across it too, and that makes the length a little shorter.", mistake: "one-part-only", work: [`${S} × 10⁶ / ${by(E * 1e9)} = ${num(S / E / 1000)}`] },
          { value: (S * (1 + p) * (1 - 2 * p) * 1000) / ((1 - p) * E), why: "That's the rule for a block held on all four sides. Here the thickness is free to shrink.", mistake: "neighbor-formula", work: [`(1 + σ)(1 − 2σ)/(1 − σ) = ${num(((1 + p) * (1 - 2 * p)) / (1 - p))}`] },
          { value: (S * (1 + p * p) * 1000) / E, why: "The clamps pull outward across the sheet, and a pull across makes the length shorter. So this part is subtracted.", mistake: "sign-turned", work: [`${S} + ${p} × ${num(T)} = ${num(S + p * T)}`] },
          { value: S - p * T, why: "That's the stress that's left for the length. Divide it by Y to get the strain.", mistake: "stopped-early", work: [`${S} − ${p} × ${num(T)} = ${num(S - p * T)}`] },
        ],
        typed: { unit: "micrometers", hint: "Start with the width, which must not change. How hard do the clamps have to pull for that? Then use both pulls for the length." },
        solution: [
          "Call our pull S and the pull of the clamps T. We don't know T, but we do know that the width doesn't change.",
          `Width: T makes it wider, and S makes it narrower by σ times as much. So T − σ S = 0, and T = ${p} × ${S} = ${num(T)} N/mm².`,
          `Length: S makes it longer, and T makes it shorter by σ times as much: S − σ T = ${S} − ${p} × ${num(T)} = ${num(S - p * T)} N/mm².`,
          `Divide by Y: ${num(S - p * T)} × 10⁶ / ${by(E * 1e9)} = ${num(along / 1e6)}. On each meter, that's ${num(along)} micrometers.`,
        ],
        sense: `Holding one pair of sides makes it ${num(1 / (1 - p * p))} times as stiff, which is only a little. Holding both pairs would make it ${num((1 - p) / ((1 + p) * (1 - 2 * p)))} times as stiff.`,
        proof: () => { const t = solve((q) => strainOf([q, S, 0], E, p), -S, S); return 1000 * strainOf([S, t, 0], E, p); },
      };
    },
  },
  {
    id: "two-numbers", name: "Two numbers give all the others",
    spot: "K, μ, Y and σ show up in the question: two are given and one is asked for. Or something is squeezed by water from all sides, or pushed out of square.",
    teach: [
      "A solid can give in only two ways: it can change its volume, or it can change its shape. K tells you how hard the first one is, and μ how hard the second. Everything else is a mixture of the two.",
      "Take the volume first. Press on all six faces with the pressure p. Each edge gets shorter by p/Y from its own pair of pushes, and longer by σ p/Y from each of the two other pairs. So each edge loses (1 − 2σ) p/Y, and the volume loses three times that. Divide the pressure by this fraction and you get K = Y/(3 (1 − 2σ)).",
      "Now the shape. Pull upward and press from the sides, equally hard. Both make the block taller and narrower, so here σ helps, and each strain is (1 + σ) S/Y. In a square drawn at a slant inside the block, two neighboring sides each turn by that angle, in opposite directions. So the corner between them changes by 2 (1 + σ) S/Y, and μ = Y/(2 (1 + σ)).",
      "So here's how to remember it. When you squeeze from all sides, the pushes hinder each other: 1 − 2σ. In a shear, the pull and the push help each other: 1 + σ.",
    ],
    see: {
      demo: { plot: "squash" },
      guess: "Set Y to 70 GPa and the ratio to 0.2. That's glass. Before you read off K and μ, work them out in your head: 1 − 2σ is 0.6, and 1 + σ is 1.2. Then move the ratio toward 0.45. Which of the two will change a lot?",
      saw: "K is 39 GPa and μ is 29 GPa. At 0.45, K has climbed to 233 GPa, but μ has only dropped to 24. Near ½ the volume refuses to change, while the shape gives as easily as before.",
    },
    plan: [
      "Name the case: squeezed from all sides is K, pushed out of square is μ, pulled with free sides is Y.",
      "Write down its formula: K = Y/(3 (1 − 2σ)) or μ = Y/(2 (1 + σ)).",
      "Work out the bracket first.",
      "If you need σ or Y, solve the formula for it step by step.",
      "Check: K is usually between ⅓ Y and a few times Y, and μ is between ⅓ Y and ½ Y.",
    ],
    say: {
      ask: "Why is it so easy to stretch a rubber band, when rubber is almost as hard to compress as water?",
      points: ["Stretching changes the shape but hardly the volume", "Squeezing from all sides must change the volume", "σ of rubber is near ½, so 1 − 2σ is nearly zero", "So K is huge while Y and μ are small"],
      model: "When I stretch the band, it gets longer and thinner, and its volume stays nearly the same. Only its shape changes, and rubber does that easily. If I squeeze it from all sides, it can't get thinner anywhere, so it would have to lose volume, and that's as hard as with water. In numbers, σ is near ½, so 1 − 2σ is almost zero. That makes K = Y/(3 (1 − 2σ)) huge, even though Y and μ are small.",
    },
    step: "The stiffness against shear",
    make: (r, level): Made | null => {
      if (level === 1) {
        const named = r.chance(0.6), stuff = r.pick(STUFF), [other, stiff, ratios] = r.pick([["a new alloy", [60, 80, 90, 140, 180, 250], [0.25, 0.28, 0.3, 0.33, 0.36, 0.4]], ["a ceramic", [140, 180, 250, 300], [0.15, 0.18, 0.2, 0.22, 0.25, 0.28]], ["a mineral from a deep mine", [40, 60, 80, 90, 140], [0.15, 0.2, 0.25, 0.3, 0.35]], ["a glass for telescopes", [60, 80, 90], [0.17, 0.2, 0.22, 0.24]]] as const), Y = named ? stuff[1] : r.pick(stiff), s = named ? stuff[2] : r.pick(ratios), name = named ? stuff[0] : other;
        const K = Y / (3 * (1 - 2 * s)), mu = Y / (2 * (1 + s));
        if (r.chance(0.5)) return {
          question: `${capital(name)} has Y = ${Y} GPa and σ = ${s}. How stiff is it when it's squeezed from all sides? Give its bulk modulus K, in GPa.`,
          right: { value: K, why: `1 − 2σ = ${num(1 - 2 * s)}, and ${Y} / (3 × ${num(1 - 2 * s)}) = ${num(K)} GPa.` },
          wrong: [
            { value: mu, why: "That's the stiffness against shear, which has 1 + σ in the bracket. Here the block is squeezed from all sides.", mistake: "neighbor-formula", work: [`${Y} / (2 × ${num(1 + s)}) = ${num(mu)} GPa`] },
            { value: Y / (3 * (1 - s)), why: "Two other pairs of pushes each give something back to every edge, so σ counts twice.", mistake: "one-part-only", work: [`${Y} / (3 × ${num(1 - s)}) = ${num(Y / (3 * (1 - s)))} GPa`] },
            { value: 3 * K, why: "You left out the 3. All three edges get shorter, and the volume loses the sum.", mistake: "one-part-only", work: [`${Y} / ${by(1 - 2 * s)} = ${num(3 * K)} GPa`] },
            { value: Y / (3 * (1 + 2 * s)), why: "The other pushes make each edge longer again, so their part is subtracted: 1 − 2σ.", mistake: "sign-turned", work: [`${Y} / (3 × ${num(1 + 2 * s)}) = ${num(Y / (3 * (1 + 2 * s)))} GPa`] },
          ],
          typed: { unit: "GPa", hint: "K = Y/(3 (1 − 2σ)). Work out the bracket first." },
          solution: [`Each edge loses 1 part to its own pushes and gets back σ from each of the two other pairs: 1 − 2 × ${s} = ${num(1 - 2 * s)}.`, `The volume loses what all three edges lose, so there's a 3: K = Y/(3 (1 − 2σ)).`, `K = ${Y} / (3 × ${num(1 - 2 * s)}) = ${num(K)} GPa.`],
          sense: s < 1 / 3 - 0.01 ? "It's smaller than Y, as it always is when σ is below ⅓." : s > 1 / 3 + 0.01 ? "It's larger than Y, as it always is when σ is above ⅓." : "It's close to Y, as it always is when σ is near ⅓.",
          proof: () => bulkOf(Y, s),
        };
        return {
          question: `${capital(name)} has Y = ${Y} GPa and σ = ${s}. How stiff is it when it's pushed out of square? Give its shear modulus μ, in GPa.`,
          right: { value: mu, why: `1 + σ = ${num(1 + s)}, and ${Y} / (2 × ${num(1 + s)}) = ${num(mu)} GPa.` },
          wrong: [
            { value: K, why: "That's the stiffness against squeezing from all sides. In a shear, a pull and a push help each other, so the bracket is 1 + σ.", mistake: "neighbor-formula", work: [`${Y} / (3 × ${num(1 - 2 * s)}) = ${num(K)} GPa`] },
            { value: 2 * mu, why: "You left out the 2. Two sides meet at the corner, and both of them turn.", mistake: "one-part-only", work: [`${Y} / ${by(1 + s)} = ${num(2 * mu)} GPa`] },
            { value: Y / (2 * (1 - s)), why: "In a shear, the push from the sides helps the pull upward, so σ is added: 1 + σ.", mistake: "sign-turned", work: [`${Y} / (2 × ${num(1 - s)}) = ${num(Y / (2 * (1 - s)))} GPa`] },
          ],
          typed: { unit: "GPa", hint: "μ = Y/(2 (1 + σ)). Work out the bracket first." },
          solution: [`A shear is a pull one way and an equal push at right angles to it. The push helps with σ times its strength: 1 + ${s} = ${num(1 + s)}.`, "Two sides meet at a corner, and each of them turns by that much, so there's a 2: μ = Y/(2 (1 + σ)).", `μ = ${Y} / (2 × ${num(1 + s)}) = ${num(mu)} GPa.`],
          sense: `That's ${num(mu / Y, 2)} of Y. For ordinary materials it has to be between ⅓ and ½.`,
          proof: () => shearOf(Y, s),
        };
      }
      if (level === 2) {
        const kind = r.int(0, 3), [stuff, Y, s] = r.pick(STUFF);
        if (kind === 0) {
          const E = r.pick([30, 45, 60, 70, 90, 110, 120, 160, 200, 210]), wanted = r.int(15, 42) / 100, mu = round(E / (2 * (1 + wanted)), 4), found = wanted;
          return {
            question: `A ${r.pick(["wire of an unknown metal", "rod of a new alloy", "strip of a new ceramic", "rod found in a wreck"])} is pulled and then twisted. The pull gives Y = ${E} GPa, and the twist gives μ = ${num(mu)} GPa. What is its Poisson's ratio σ?`,
            right: { value: found, why: `1 + σ = Y/(2 μ) = ${E} / ${by(2 * mu)} = ${num(1 + found)}, so σ = ${num(found, 2)}.` },
            wrong: [
              { value: 1 + found, why: "That's 1 + σ. Subtract the 1.", mistake: "stopped-early", work: [`${E} / (2 × ${num(mu)}) = ${num(1 + found)}`] },
              { value: E / mu - 1, why: "The 2 is missing. Two sides turn at each corner, so 1 + σ is Y divided by 2 μ.", mistake: "one-part-only", work: [`${E} / ${by(mu)} − 1 = ${num(E / mu - 1)}`] },
              { value: mu / E, why: "That's just the ratio of the two stiffnesses. σ is hidden inside it: μ/Y is 1/(2 (1 + σ)).", mistake: "stopped-early", work: [`${num(mu)} / ${E} = ${num(mu / E)}`] },
            ],
            typed: { unit: "", hint: "Start from μ = Y/(2 (1 + σ)) and solve for 1 + σ." },
            solution: ["The rule is μ = Y/(2 (1 + σ)), and we know two of the three numbers.", `Multiply by the bracket and divide by μ: 2 (1 + σ) = Y/μ = ${E} / ${by(mu)} = ${num(E / mu)}.`, `Halve it: 1 + σ = ${num(1 + found)}.`, `Subtract the 1: σ = ${num(found, 2)}.`],
            sense: "It's between 0 and ½, so the two measurements fit together. If a material is the same in all directions, a pull and a twist tell you everything about its stiffness.",
            proof: () => solve((q) => shearOf(E, q) - mu, 0, 0.5),
          };
        }
        if (kind === 1) {
          const E = r.pick([30, 45, 60, 70, 90, 110, 120, 160, 200, 210]), wanted = r.int(12, 42) / 100, K = round(E / (3 * (1 - 2 * wanted)), 4), found = wanted;
          return {
            question: `${r.pick(["A mineral", "A new alloy", "A ceramic", "A piece of rock"])} is pulled as a rod, which gives Y = ${E} GPa. Then a block of it is squeezed from all sides in oil, which gives K = ${num(K)} GPa. What is its Poisson's ratio σ?`,
            right: { value: found, why: `1 − 2σ = Y/(3 K) = ${E} / ${by(3 * K)} = ${num(1 - 2 * found)}. So 2σ = ${num(2 * found)} and σ = ${num(found, 2)}.` },
            wrong: [
              { value: 1 - 2 * found, why: "That's 1 − 2σ. From here it's two small steps to σ.", mistake: "stopped-early", work: [`${E} / (3 × ${num(K)}) = ${num(1 - 2 * found)}`] },
              { value: 2 * found, why: "That's 2σ. Halve it.", mistake: "stopped-early", work: [`1 − ${num(1 - 2 * found)} = ${num(2 * found)}`] },
              { value: (1 + E / (3 * K)) / 2, why: "Y/(3 K) is 1 minus 2σ. So 2σ is 1 minus that number, not 1 plus it.", mistake: "sign-turned", work: [`(1 + ${num(1 - 2 * found)}) / 2 = ${num((1 + E / (3 * K)) / 2)}`] },
            ],
            typed: { unit: "", hint: "Start from K = Y/(3 (1 − 2σ)) and solve for 1 − 2σ." },
            solution: ["The rule is K = Y/(3 (1 − 2σ)), and we know two of the three numbers.", `Solve for the bracket: 1 − 2σ = Y/(3 K) = ${E} / (3 × ${num(K)}) = ${num(1 - 2 * found)}.`, `So 2σ = 1 − ${num(1 - 2 * found)} = ${num(2 * found)}.`, `Halve it: σ = ${num(found, 2)}.`],
            sense: `K is ${K > E ? "larger" : "smaller"} than Y, which fits a σ ${K > E ? "above" : "below"} ⅓.`,
            proof: () => solve((q) => bulkOf(E, q) - K, 0, 0.499),
          };
        }
        if (kind === 2) {
          const [place, p] = r.pick([["at a depth of 1 km the sea presses with", 10], ["at a depth of 2 km the sea presses with", 20], ["at a depth of 4 km the sea presses with", 40], ["at a depth of 6 km the sea presses with", 60], ["at the bottom of the deepest ocean the water presses with", 110], ["in a pressure tank the oil presses with", 80]] as const), liters = r.pick([1, 2, 5, 10, 20, 50]), K = Y / (3 * (1 - 2 * s)), dV = (liters * 1000 * p) / (K * 1000);
          if (stuff === "nylon" || dV < 0.05) return null;
          return {
            question: `A solid block of ${stuff} has a volume of ${liters} ${liters === 1 ? "liter" : "liters"}, Y = ${Y} GPa and σ = ${s}. ${capital(place)} ${p} million pascals on all sides. How many cubic centimeters of its volume does the block lose there?`,
            right: { value: dV, why: `K = ${Y} / (3 × ${num(1 - 2 * s)}) = ${num(K)} GPa. The fraction lost is ${p} × 10⁶ / ${by(K * 1e9)} = ${num(p / K / 1000)}, and of ${num(liters * 1000)} cm³ that's ${num(dV)}.` },
            wrong: [
              { value: (liters * p) / Y, why: "You used Y, which is the stiffness of a rod that's pulled or pressed at its ends. When it's pressed from all sides, you need K.", mistake: "neighbor-formula", work: [`${p} × 10⁶ / ${by(Y * 1e9)} × ${num(liters * 1000)} = ${num((liters * p) / Y)} cm³`] },
              { value: dV / 3, why: "That's only what one edge accounts for. The volume loses the same fraction for each of the three edges.", mistake: "one-part-only", work: [`${num(1 - 2 * s)} × ${p} × 10⁶ / ${by(Y * 1e9)} × ${num(liters * 1000)} = ${num(dV / 3)} cm³`] },
              { value: dV / 1000, why: "That's the loss in liters. A liter is 1,000 cubic centimeters.", mistake: "small-units", work: [`${liters} × ${num(p / K / 1000)} = ${num(dV / 1000)}`] },
            ],
            typed: { unit: "cm³", hint: "Get K from Y and σ first. Then pressure divided by K is the fraction of the volume that's lost." },
            solution: [`The block is pressed from all sides, so we need the bulk modulus: K = ${Y} / (3 × (1 − 2 × ${s})) = ${num(K)} GPa.`, `The fraction of the volume that's lost is p/K = ${p} × 10⁶ / ${by(K * 1e9)} = ${num(p / K / 1000)}.`, `The block has ${num(liters * 1000)} cm³, and that fraction of it is ${num(dV)} cm³.`],
            sense: `That's not even ${p / K > 5 ? "1 part in 50" : p / K > 1 ? "1 part in 100" : "1 part in 1,000"}. The same pressure would crush anything hollow that isn't built for it, but a solid block hardly notices.`,
            proof: () => (liters * 1000 * p) / (bulkOf(Y, s) * 1000),
          };
        }
        const E = r.pick([30, 40, 50, 60, 80, 90, 120, 150, 180]), q = r.pick([0.15, 0.2, 0.25, 0.3, 0.35, 0.4]), K = round(E / (3 * (1 - 2 * q)), 3), found = round(3 * K * (1 - 2 * q), 3), thing = r.pick(["A rock", "A glass", "A crystal powder pressed into a block", "An alloy", "A ceramic"]);
        return {
          question: `${thing} is squeezed from all sides, which gives K = ${num(K)} GPa. Another test gives its Poisson's ratio, σ = ${q}. How stiff is a rod of it when it's pulled? Give Y in GPa.`,
          right: { value: found, why: `Y = 3 K (1 − 2σ) = 3 × ${num(K)} × ${num(1 - 2 * q)} = ${num(found)} GPa.` },
          wrong: [
            { value: K / (3 * (1 - 2 * q)), why: "You used K where Y belongs. Solve the formula for Y first, and then the 3 and the bracket are multiplied, not divided.", mistake: "upside-down", work: [`${num(K)} / (3 × ${num(1 - 2 * q)}) = ${num(K / (3 * (1 - 2 * q)))} GPa`] },
            { value: 2 * K * (1 + q), why: "That's how you'd get Y from μ. K goes with the bracket 1 − 2σ.", mistake: "neighbor-formula", work: [`2 × ${num(K)} × ${num(1 + q)} = ${num(2 * K * (1 + q))} GPa`] },
            { value: K * (1 - 2 * q), why: "The 3 is missing. It's there because all three edges lose something.", mistake: "one-part-only", work: [`${num(K)} × ${num(1 - 2 * q)} = ${num(K * (1 - 2 * q))} GPa`] },
          ],
          typed: { unit: "GPa", hint: "Solve K = Y/(3 (1 − 2σ)) for Y." },
          solution: ["The rule is K = Y/(3 (1 − 2σ)).", "Multiply both sides by the bracket and by 3: Y = 3 K (1 − 2σ).", `1 − 2 × ${q} = ${num(1 - 2 * q)}, so Y = 3 × ${num(K)} × ${num(1 - 2 * q)} = ${num(found)} GPa.`],
          sense: `Y is ${found > K ? "larger" : "smaller"} than K here, which fits a σ ${q < 1 / 3 ? "below" : "above"} ⅓.`,
          proof: () => solve((y) => bulkOf(y, q) - K, 1, 2000),
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const Y0 = r.pick([20, 40, 60, 70, 90, 110, 130, 160, 200]), s0 = r.int(12, 42) / 100, K = round(Y0 / (3 * (1 - 2 * s0)), 3), mu = round(Y0 / (2 * (1 + s0)), 3), Y = 3 / (1 / mu + 1 / (3 * K)), s = Y / (2 * mu) - 1;
        return {
          question: `${r.pick(["The speeds of earthquake waves show that a layer of rock has", "Tests with sound show that a block of an unknown material has", "Two tests on a new alloy give"])} K = ${num(K)} GPa and μ = ${num(mu)} GPa. Nobody has pulled on a rod of it. What would Y be, in GPa?`,
          right: { value: Y, why: `1/μ + 1/(3 K) = 3/Y, because σ drops out. That's ${num(1 / mu)} + ${num(1 / (3 * K))} = ${num(3 / Y)}, so Y = ${num(Y)} GPa.` },
          wrong: [
            { value: 3 * mu, why: "That would be right for σ = ½, when the volume doesn't change at all. Here K isn't that large.", mistake: "volume-stays", work: [`3 × ${num(mu)} = ${num(3 * mu)} GPa`] },
            { value: Y / 3, why: "The 3 is missing. When you add the two equations, σ drops out and 2 + 1 is left, not 1.", mistake: "one-part-only", work: [`1 / (${num(1 / mu)} + ${num(1 / (3 * K))}) = ${num(Y / 3)}`] },
            { value: K, why: "K is for a squeeze from all sides. A rod that's pulled is free to get thinner, and that's a different case.", mistake: "neighbor-formula", work: [`Y = K = ${num(K)} GPa`] },
          ],
          typed: { unit: "GPa", hint: "Solve both rules for σ: 1 + σ = Y/(2 μ) and 1 − 2σ = Y/(3 K). How can you add them so that σ drops out?" },
          solution: [
            "Rearrange both rules: 1 + σ = Y/(2 μ), and 1 − 2σ = Y/(3 K).",
            "That's two equations with two unknowns, Y and σ. Double the first: 2 + 2σ = Y/μ.",
            "Now add the second, and the 2σ cancels: 3 = Y/μ + Y/(3 K).",
            `Factor out Y: 3 = Y × (1/${num(mu)} + 1/${num(3 * K)}) = Y × ${num(3 / Y)}.`,
            `Y = 3 / ${by(3 / Y)} = ${num(Y)} GPa.`,
          ],
          sense: `This gives σ = Y/(2 μ) − 1 = ${num(s, 2)}, which is between 0 and ½ as it should be. Y also has to be between 2 μ and 3 μ, and it is.`,
          proof: () => { const q = solve((x) => bulkOf(1, x) / shearOf(1, x) - K / mu, 0, 0.499); return mu / shearOf(1, q); },
        };
      }
      if (kind === 1) {
        const n = r.int(4, 12), t = r.pick([8, 10, 12, 15]), a = r.pick([30, 40, 50, 60]), Y = r.pick([1.8, 2.4, 3, 3.6, 4.5]), F = r.pick([20, 30, 40, 50, 60, 80, 100]), mu = Y / 3, A = (a / 100) ** 2, stress = (F * 1000) / A, x = ((stress / (mu * 1e6)) * n * t), steep = stress / (mu * 1e6);
        if (steep > 0.7 || steep < 0.1) return null;
        return {
          question: `A bridge rests on a square pad, ${a} cm by ${a} cm, made of ${n} layers of rubber, each ${t} mm thick, with thin steel sheets between them. The rubber has Y = ${Y} million pascals and σ = ½. When the bridge expands in the heat, it pushes the top of the pad sideways with ${num(F * 1000)} N. By how many millimeters does the top move?`,
          right: { value: x, why: `μ = Y/3 = ${num(mu)} MPa. The stress is ${num(stress)} Pa, so the slant is ${num(steep)}, and over ${n * t} mm of rubber that makes ${num(x)} mm.` },
          wrong: [
            { value: x / 3, why: "You used Y, which is for a rod that's pulled. A sideways push needs the shear modulus, and for σ = ½ that's a third of Y.", mistake: "neighbor-formula", work: [`${num(stress)} / ${by(Y * 1e6)} × ${n * t} = ${num(x / 3)} mm`] },
            { value: x / n, why: `That's how far one layer moves. There are ${n} of them, and each one starts from where the one below it ended up.`, mistake: "one-part-only", work: [`${num(steep)} × ${t} = ${num(x / n)} mm`] },
            { value: x / n / n, why: "You split the force among the layers and then looked at just one. But they lie on top of each other, so each one feels the whole push, and their movements add up.", mistake: "load-by-feel", work: [`${num(F * 1000)} / ${n} = ${num((F * 1000) / n)} N for each layer`] },
          ],
          typed: { unit: "mm", hint: "Get μ from Y and σ first. The slant is the sideways stress divided by μ. How thick is all the rubber together?" },
          solution: [
            `A sideways push is a shear, so we need μ = Y/(2 (1 + σ)). With σ = ½ that's Y/3 = ${num(mu)} million pascals.`,
            `The pad has ${a / 100} × ${a / 100} = ${num(A)} m². The stress is ${num(F * 1000)} / ${by(A)} = ${num(stress)} Pa, and every layer feels all of it.`,
            `The slant is stress / μ = ${num(stress)} / ${by(mu * 1e6)} = ${num(steep)}. So over each millimeter of rubber, the top moves ${num(steep)} mm.`,
            `There are ${n} × ${t} = ${n * t} mm of rubber, and the steel doesn't give. ${num(steep)} × ${n * t} = ${num(x)} mm.`,
          ],
          sense: `The bridge can move by ${x > 90 ? "the width of a hand" : x > 25 ? "a few centimeters" : x > 9 ? "a centimeter or two" : "a few millimeters"} and still stand firmly, which is what the pad is for.`,
          proof: () => { let at = 0; for (let i = 0; i < n * 200; i++) at += (t / 200) * (stress / shearOf(Y * 1e6, 0.5)); return at; },
        };
      }
      const [stuff, Y, s] = r.pick(STUFF.filter(([n]) => ["steel", "glass", "titanium", "aluminum", "granite", "cast iron"].includes(n))), D = r.pick([20, 30, 40, 50, 80, 100]), depth = r.pick([1, 2, 3, 4, 5, 6, 8, 10]), p = 10 * depth, thin = ((D * 1e4 * p * (1 - 2 * s)) / Y) / 1000;
      return {
        question: `A solid ${stuff} ball ${D} cm wide is lowered ${depth} km into the sea, where the water presses with ${p} million pascals on all sides. Y = ${Y} GPa and σ = ${s}. By how many micrometers does the ball get narrower?`,
        right: { value: thin, why: `Every width shrinks by the fraction (1 − 2σ) p/Y = ${num(((1 - 2 * s) * p) / Y / 1000)}. Of ${num(D * 1e4)} micrometers, that's ${num(thin)}.` },
        wrong: [
          { value: 3 * thin, why: "That's the fraction the volume loses. It comes from three directions together, and the width is only one of them.", mistake: "neighbor-formula", work: [`p/K = ${num((3 * (1 - 2 * s) * p) / Y / 1000)}`, `${num((3 * (1 - 2 * s) * p) / Y / 1000)} × ${num(D * 1e4)} = ${num(3 * thin)}`] },
          { value: thin / (1 - 2 * s), why: "You counted only the push along this width. The pushes from the other sides make it wider again.", mistake: "one-part-only", work: [`${p} × 10⁶ / ${by(Y * 1e9)} × ${num(D * 1e4)} = ${num(thin / (1 - 2 * s))}`] },
          { value: (thin * (1 + 2 * s)) / (1 - 2 * s), why: "The pushes from the other sides make this width larger, so their part is subtracted, not added.", mistake: "sign-turned", work: [`1 + 2 × ${s} = ${num(1 + 2 * s)}`] },
        ],
        typed: { unit: "micrometers", hint: "The volume shrinks by p/K. How much of that belongs to one direction?" },
        solution: [
          `The ball is squeezed from all sides, so we need K = ${Y} / (3 × ${num(1 - 2 * s)}) = ${num(Y / (3 * (1 - 2 * s)))} GPa.`,
          `The volume loses the fraction p/K = ${p} × 10⁶ / ${by((Y / (3 * (1 - 2 * s))) * 1e9)} = ${num((3 * (1 - 2 * s) * p) / Y / 1000)}.`,
          `Small changes add, and the three directions are alike. So each width loses a third of that: ${num(((1 - 2 * s) * p) / Y / 1000)}.`,
          `The ball is ${D} cm = ${num(D * 1e4)} micrometers wide, and that fraction of it is ${num(thin)} micrometers.`,
        ],
        sense: `A hair is about 70 micrometers thick. ${thin < 60 ? "The ball loses less than that," : thin < 90 ? "The ball loses about that much," : `The ball loses about ${num(thin / 70, 2)} times that,`} under ${num(depth * 1000)} m of water.`,
        proof: () => (1 - Math.cbrt(1 - (p * 1e-3) / bulkOf(Y, s))) * D * 1e4,
      };
    },
  },
  {
    id: "held-sides", name: "Easy to change in shape, hard to change in volume", concept: true,
    spot: "Rubber, cork, foam, glue or water is being pressed, and the question is whether it gives. Look at the sides: are they free to move, or does something hold them?",
    teach: [
      "Fill a plastic bag with water, tie it shut and press on it. It gives right away, because the water moves out to the sides. Now put the bag in a can that it fills exactly, and press on it with a tight lid. It's like pressing on a rock. The water is the same, but now it has nowhere to go.",
      "Rubber behaves like the water in the bag. Its shape is easy to change, but its volume hardly changes at all. So the first question is always whether it can get out at the sides. If it can, it's soft. If it can't, it can be hundreds of times stiffer.",
      "A thin layer glued between two plates is trapped like the water in the can. The rubber in the middle would have to flow a long way to reach the edge, and the glue holds it back. In a thick block the edge is close by, so it bulges.",
      "But a sideways push doesn't need any change of volume. The layer just leans over, and that stays easy. So the same pad is hard against weight and soft against sliding.",
    ],
    see: {
      demo: { plot: "squash" },
      guess: "Look at the curve \"Stretched with its sides held\". Set the ratio to 0.49, nearly rubber, and Y to 5 GPa. A free rod of this material has a stiffness of 5. How stiff will it be with its sides held: a little more, or many times more? And what about shear?",
      saw: "With its sides held it has 86 GPa, 17 times as much, while against shear it has only about 2. At a ratio of 0.3, like steel, holding the sides makes it only 1.35 times as stiff. So holding the sides matters most for materials that keep their volume.",
    },
    plan: [
      "Ask what has to change for it to give: the volume, or only the shape?",
      "Look at the sides. Are they free, or held by glue, by a wall, or by more of the same material?",
      "Look at σ. Near ½, the volume is nearly fixed. Near 0, the sides hardly move at all.",
      "With free sides or a sideways push, only the shape has to change, so it's as soft as the material is. With the sides held and σ near ½, it's very stiff.",
    ],
    say: {
      ask: "Why can a thin rubber pad hold up a bridge, when I can squash an eraser with two fingers?",
      points: ["Rubber hardly changes its volume", "An eraser gets shorter by bulging at the sides", "In the pad, steel sheets glued to the rubber keep it from bulging", "Sideways it can still slide, because that changes only its shape"],
      model: "The eraser gives because it can bulge at the sides, so its volume stays the same. In the pad, the rubber is in thin layers glued between steel sheets, so it can't get out at the sides. To give, it would have to lose volume, and rubber resists that nearly as much as water does. A sideways push only makes the layers lean, so in that direction the pad stays soft.",
    },
    step: "Soft rubber, stiff pads",
    make: fromCases({
      1: [
        (r) => {
          const [thing, top] = r.pick([["a rubber eraser between two fingers", "your fingers"], ["a soft rubber ball between your hands", "your hands"], ["a cube of jelly under a flat plate", "the plate"], ["a rubber foot under a heavy washing machine", "the machine"]] as const);
          return {
            question: `You look at ${thing}. ${capital(top)} ${top === "the plate" || top === "the machine" ? "presses" : "press"} it flatter. What do its free sides do?`,
            right: ["They bulge outward", "This kind of material keeps its volume, so whatever it loses in height it has to gain at the sides."],
            wrong: [["They get pulled in", "Only two faces are pressed. The sides are free, and a push on two faces makes the others move outward.", "sign-turned"], ["They stay where they are", "Nothing touches them, and that's exactly why they can move. The height and the sides are linked through σ.", "one-part-only"]],
            solution: ["The push makes it shorter from top to bottom.", "By Poisson's rule, the other two directions change the opposite way, σ times as much each.", "For rubber and jelly, σ is nearly ½. So the two sides together gain what the height loses, and it bulges."],
            sense: "Press on an eraser and look at it from the side, and you can see it happen.",
            because: "If the sides stayed where they are, the volume would have to shrink by the same fraction as the height, and rubber resists that nearly as much as water does.",
          };
        },
        (r) => {
          const [thing, slices] = r.pick([["A deck of cards", "cards"], ["A thick book", "pages"], ["A pile of paper", "sheets"], ["A stack of thin glass plates", "plates"]] as const);
          return {
            question: `${thing} lies on the table. You push its top sideways, and it leans over by a small angle. How does its volume change?`,
            right: ["Not at all", "It's as high as before, and each of its slices is as big as before. Only the shape has changed."],
            wrong: [["It grows", "The slanted sides are longer, but they're also closer together. Count the slices: there are as many as before, and each is the same size.", "one-part-only"], ["It shrinks", "Nothing is being pressed together here. The slices slide over each other, and none of them gets thinner.", "neighbor-formula"]],
            solution: [`Think of it as a lot of thin ${slices}.`, `When you push the top sideways, the ${slices} slide, but each one keeps its size and its thickness.`, "So the volume is the same as before, because a shear changes only the shape."],
            sense: "The volume of a leaning stack is the area of its base times its height, just like that of a straight one.",
            because: "A shear is a stretch in one slanted direction and an equal squeeze at right angles to it, and the two changes add up to zero.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), vessel = r.pick(["a wine bottle", "a glass jug", "a clay flask", "a thermos bottle"]);
          return {
            question: `${who} has two stoppers of the same size, one made of cork and one of solid rubber, both a little too wide for the neck of ${vessel}. ${who} pushes down on their tops. Which one jams, and why?`,
            right: ["The rubber one, because it gets fatter when it's pushed", "Rubber has σ near ½, so pressing it down makes it wider, and it grips the neck harder. Cork has σ near 0 and doesn't get wider."],
            wrong: [["The cork, because it's the harder of the two materials", "Hardness isn't what matters here. What counts is what the push does to the width, and that's σ.", "stiff-all-ways"], ["Neither, because a push along the neck changes only the length", "A push along one direction changes the others too, by σ times as much. For rubber that's a lot.", "one-part-only"]],
            solution: ["The push squeezes each stopper from its top toward the neck, so it gets shorter.", "σ tells you how much wider it gets. For cork σ is nearly 0, so it stays as wide as it was.", "For rubber σ is nearly ½, so it swells against the neck, and the harder you push, the tighter it sits."],
            sense: "That's one reason bottles have been closed with cork for centuries. Rubber stoppers are made in the shape of a cone instead.",
            because: "If you pull on them instead, it's the other way around: the rubber gets thinner and comes loose, while the cork keeps its width.",
          };
        },
        (r) => {
          const [filling, tube] = r.pick([["a rubber plug", "a strong steel tube"], ["a lump of soft jelly", "a thick glass cylinder"], ["a cylinder of soft rubber", "a hole in a steel block"], ["a water-filled balloon", "a strong metal can"]] as const);
          return {
            question: `${capital(filling)} fills ${tube} exactly and touches the walls all around. A tight piston presses on it from above. How far does the piston go down, compared with pressing on the same thing on an open table?`,
            right: ["Hardly at all", "The walls keep it from bulging. To give, it would have to lose volume, and that's very hard."],
            wrong: [["Just as far", "The material is soft in only one way: its shape is easy to change. Here its shape can't change.", "stiff-all-ways"], ["Even farther", "Escaping to the sides is exactly what lets it get shorter. Without that, the piston meets much more resistance.", "sign-turned"]],
            solution: ["On an open table, it gets shorter by getting wider, and its volume stays the same.", "Here the walls won't let it get wider.", "So it could get shorter only by losing volume. With σ near ½ that takes enormous pressure, and the piston hardly moves."],
            sense: "Car brakes rely on this: the fluid in the lines passes the push along because it can't get out of the way.",
            because: "In the formula for held sides, the bracket 1 − 2σ is in the denominator, and for a material like this it's almost zero.",
          };
        },
      ],
      2: [
        (r) => {
          const [place, load] = r.pick([["a railway bridge", "the bridge"], ["a tall building in an earthquake zone", "the building"], ["a concert hall next to a subway line", "the hall"], ["a long highway bridge", "the bridge"]] as const);
          return {
            question: `${capital(place)} rests on pads made of thin rubber layers with steel sheets glued between them. To save money, an engineer wants to leave out the steel sheets and use just as much rubber. What happens?`,
            right: [`${capital(load)} sinks in much farther, because the rubber bulges at the sides`, "The steel sheets hold the rubber in place. Without them, a thick block of rubber gets short and fat."],
            wrong: [[`Not much, because each layer carries the same weight with or without steel`, "The weight is the same, that's true. But how far the rubber gives depends on whether its sides are held.", "one-part-only"], [`${capital(load)} stands even firmer, because rubber alone is one solid piece`, "One solid block has free sides that aren't glued to any steel. So it can bulge, and that makes it soft.", "stiff-all-ways"], [`The pads break, because the steel was carrying the weight`, "The steel and rubber lie on top of each other, so the whole weight goes through both. The steel never carried it for the rubber.", "load-by-feel"]],
            solution: ["Every layer, rubber or steel, feels the whole weight, because they're stacked on top of each other.", "What the steel does is hold the rubber. A thin layer glued to it can't spread sideways.", "Without the steel, the rubber can spread. It keeps its volume, gets shorter and bulges out."],
            sense: "Press on a thick eraser, then on a thin rubber band lying on the table. The thin one hardly gives.",
            because: "For σ = 0.499, the lesson finds that a layer with held sides is 167 times as stiff as a free piece, and without the steel, a free piece is what you have.",
          };
        },
        (r) => {
          const [ring, lid] = r.pick([["a rubber ring", "the lid of a pressure cooker"], ["a rubber seal", "the cover of a pump"], ["a flat rubber gasket", "the hatch of a small submarine"], ["a rubber ring", "the back of a diving watch"]] as const);
          return {
            question: `For ${lid}, a designer lays ${ring} into a groove. The ring fills the groove completely and sticks out a little at the top. When the screws are tightened, ${lid.split(" of ")[0]} won't close the last gap. What went wrong?`,
            right: ["The groove needs some empty space beside the rubber", "The rubber can get flatter only if it can get wider. In a full groove, its volume would have to shrink."],
            wrong: [["The rubber should have been harder", "A harder rubber would give even less. Even the softest rubber has this trouble as long as its sides are held.", "stiff-all-ways"], ["The groove should have been tighter, to help press the rubber together", "A tight groove holds the sides, and that's what makes the rubber so stiff.", "sign-turned"]],
            solution: ["To close the gap, the rubber has to get flatter.", "It hardly changes its volume, so it has to get wider at the same time.", "In a groove that it fills completely there's no room for that, so it acts like a solid block. Leave some space beside it, and it closes easily."],
            sense: "Look at a real seal, and you'll find that the groove is always wider than the ring.",
            because: "Imagine the groove full of water and try to press a tight lid into it: the lid stops for the same reason.",
          };
        },
        (r) => {
          const place = r.pick(["for a gym floor", "for the floor of a workshop", "to stand on in a kitchen", "to put under a loud printer"]);
          return {
            question: `Two rubber mats ${place} are made of the same rubber and have the same thickness and width. One is solid, and the other is full of holes. Which one feels softer, and why?`,
            right: ["The one with holes, because the rubber can bulge into them", "Rubber gives by moving to the side. The holes provide free sides everywhere, while in the solid mat the rubber is hemmed in by more rubber."],
            wrong: [["Both feel the same, because it's the same rubber", "The material is the same. But whether its sides are free changes how it gives, often by a large factor.", "stiff-all-ways"], ["The solid one, because it has more rubber that can give", "With more rubber, more of it carries the load, and all of it is held in place by its neighbors.", "stiff-all-ways"]],
            solution: ["To give under your foot, the rubber has to go somewhere, because its volume stays the same.", "In the solid mat, each piece is surrounded by rubber that's being pressed too, so it has nowhere to go.", "Around each hole there's free space. The rubber bulges into it, and the mat gives."],
            sense: "The soles of running shoes are full of channels and holes for the same reason.",
            because: "Make the holes bigger and bigger, and only thin posts of rubber are left, which clearly squash more easily than one solid sheet.",
          };
        },
        (r) => {
          const [foam, weight] = r.pick([["a foam mattress", "your fist"], ["a kitchen sponge", "your thumb"], ["a sofa cushion", "your knee"], ["packing foam", "a heavy box"]] as const);
          return {
            question: `You press ${weight} into ${foam}. It goes in deep, and the foam beside it hardly bulges, though rubber would. Why?`,
            right: ["The foam is mostly air, which escapes, so its volume shrinks", "The walls of the foam fold up, and what's lost is the air between them. So nothing has to move to the sides."],
            wrong: [["Foam is softer than rubber, so it doesn't need to bulge", "Soft rubber bulges just as much. What decides it is whether the volume can change, not how soft it is.", "stiff-all-ways"], ["Its volume stays the same, but the bulge is spread too thin to see", "If its volume stayed the same, everything you press in would have to come out at the sides, and it doesn't.", "volume-stays"]],
            solution: ["Rubber bulges because its volume can't change.", "Foam is a net of thin walls with air in between. When you press, the walls fold and the air escapes through the openings.", "So its volume shrinks easily, and the sides stay where they are. Its σ is near zero."],
            sense: "Listen while you squeeze a sponge, and you can hear the air come out.",
            because: "Seal the foam in a tight plastic bag, and it does bulge, because now the air has to stay inside.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), [a, b] = r.pick([["cork", "rubber"], ["foam", "rubber"], ["cork", "a soft plastic"]] as const);
          return {
            question: `${who} has a gray rod and doesn't know if it's ${a} or ${b}. ${who} pulls on it, and it gets 4 parts in 100 longer and 2 parts in 100 thinner, in both width and height. Which one is it?`,
            right: [`${capital(b)}, because it keeps its volume`, "Plus 4 for the length, minus 2 and minus 2 for the sides, and nothing is left. So σ is ½, which is what you'd expect from a material like rubber."],
            wrong: [[`${capital(a)}, because its volume has grown`, "Add it up: 4 − 2 − 2 = 0. The volume hasn't grown at all.", "one-part-only"], ["It could be either, because every rod keeps its volume when it's pulled", `Most solids don't. ${capital(a)} would get longer and hardly any thinner, so its volume would grow.`, "volume-stays"]],
            solution: ["σ is the fraction by which it gets thinner, divided by the fraction by which it gets longer: 2/4 = ½.", "With σ = ½, the volume stays the same: 4 − 2 − 2 = 0.", `That's typical of ${b === "rubber" ? "rubber" : "a soft plastic, which behaves a lot like rubber"}. For ${a}, σ is close to zero.`],
            sense: "You can see this with your own eyes on a rubber band. On steel you'd need an instrument.",
            because: `A rod of ${a} would still have nearly its full width, so the 2 parts in 100 alone rule it out.`,
          };
        },
      ],
      3: [
        (r) => {
          const s = r.pick([0.6, 0.7, 0.8]), who = r.pick(["A salesman", "An inventor", "A letter to a laboratory", "An advertisement"]);
          return {
            question: `${who} offers a solid with σ = ${s}, the same in all directions. \"It gets so thin when you pull it that its volume shrinks.\" Why can't a solid like that exist?`,
            right: ["Under water pressure from all sides, it would swell", "With σ above ½, the bracket 1 − 2σ is negative, and so is K. Pressure would make the block grow, and it would push the water back. That's work for free."],
            wrong: [["It would break right away, because it gets too thin", "Breaking is about strength. The trouble here comes long before that, at the smallest push.", "stiff-is-strong"], ["Pulling must always keep the volume the same", "Most solids gain volume when they're pulled. The problem is only with a volume that shrinks, because then you'd get energy for free.", "volume-stays"], ["It would have no stiffness against shear", `The shear modulus is Y/(2 (1 + σ)), and with σ = ${s} nothing special happens to it. It's K that turns negative.`, "neighbor-formula"]],
            solution: ["Work out what happens when water presses on all sides. Each edge loses (1 − 2σ) p/Y.", `With σ = ${s} this is ${num(1 - 2 * s)} p/Y, which is negative. So the edges get longer, and the block swells under pressure.`, "While it swells, it pushes the water back and does work. Take the pressure away at the right moment, and you can repeat this forever.", "An engine that runs on nothing can't exist, so the solid can't either."],
            sense: "At exactly σ = ½ the volume is fixed. That's the limit, and rubber comes very close to it.",
            because: "Even without any engine, the slightest extra pressure would make it grow, which raises the pressure still more, so a block like that would blow itself up.",
          };
        },
        (r) => {
          const s = r.pick([-0.2, -0.3, -0.5]), thing = r.pick(["A special foam with folded cells", "A pad for a sports helmet", "A filter cloth made of tiny folded frames"]);
          return {
            question: `${thing} has σ = ${num(s)}. You pull it so that it gets 10 parts in 1,000 longer. What does it do?`,
            right: [`It gets ${num(-s * 10)} parts in 1,000 wider and thicker as well`, "σ tells you how much thinner it gets, so a negative number means it gets fatter. The folded cells open in all directions."],
            wrong: [[`It gets ${num(-s * 10)} parts in 1,000 thinner`, "That would be a positive σ. The minus sign reverses the change in width.", "sign-turned"], ["That's not possible, because σ has to be above zero", "Physics allows anything between −1 and ½. Foams like this are made and sold.", "volume-stays"]],
            solution: ["The rule is Δw/w = −σ × ΔL/L.", `With σ = ${num(s)}, that's −(${num(s)}) × 10 = +${num(-s * 10)} parts in 1,000. Plus means wider.`, "In the foam, the cells are folded inward. When you pull in one direction they unfold, and that pushes the sides outward too."],
            sense: `Its volume grows by 10 + ${num(-s * 10)} + ${num(-s * 10)} = ${num(10 - 20 * s)} parts in 1,000, more than for any ordinary solid.`,
            because: "Both stiffnesses stay positive for a σ like this: 1 − 2σ is more than 1, and 1 + σ is still above zero, so nothing forbids it.",
          };
        },
        (r) => {
          const [rock, depth] = r.pick([["Granite", 2], ["Granite", 3], ["Sandstone", 1], ["Basalt", 2]] as const);
          return {
            question: `${rock} lies ${depth} km below the ground and carries the weight of all the rock above it. The rock around it is pressed in the same way, so it can't spread. What does a miner find when digging a tunnel there?`,
            right: ["The rock presses from the sides as well, but less than from above", "It would get wider under the load, but its neighbors hold it back. So there's a sideways push, σ/(1 − σ) times the one from above."],
            wrong: [["The rock presses only from above, because weight points down", "The weight does point down, but a solid that's pressed tries to swell sideways. Where it can't, it pushes.", "one-part-only"], ["The rock presses from the sides as hard as from above, like water does", "That would be true for σ = ½. Rock has about ¼, so it partly holds its own shape.", "volume-stays"]],
            solution: ["The load S from above makes the rock shorter, and it would get wider by σ times that.", "Its neighbors won't let it. They press on its sides with a stress T that just cancels the widening: T − σ T − σ S = 0.", "That gives T = σ S/(1 − σ). For rock, with σ near ¼, it's about a third of S.", "So the tunnel is pressed from above and, less strongly, from the sides."],
            sense: "Side pressures like this are measured in deep mines. Slow movements of the crust often make them even larger.",
            because: "For σ = 0, like cork, there would be no sideways push at all, and for σ = ½ it would be like water. Rock is in between.",
          };
        },
        (r) => {
          const [stuff, tell] = r.pick([["Jelly", "It wobbles at the slightest touch"], ["A soft contact lens, which is mostly water,", "It bends between two fingers"], ["Muscle, which is mostly water,", "It's easy to pinch"]] as const);
          return {
            question: `${stuff} gives easily. ${tell}. Yet deep in the sea, its volume would hardly shrink. What does this tell you about its σ?`,
            right: ["It's close to ½", "If it's easy to shear but hard to squeeze from all sides, K is huge compared with μ. That happens only when 1 − 2σ is almost zero."],
            wrong: [["It's close to 0", "Softness shows up in Y and μ. σ tells you how much the sides change along with the length, and that's a different question.", "stiff-all-ways"], ["It's larger than ½", "Above ½ it would swell under pressure. A softer material has a smaller μ, but its σ only gets closer to ½.", "sign-turned"]],
            solution: ["Look at the two ways a solid can give. Changing its shape is very easy, so μ is small. Changing its volume is very hard, so K is large.", "K/μ = 2 (1 + σ)/(3 (1 − 2σ)). For this to be huge, the bracket 1 − 2σ has to be almost zero.", "So σ is just under ½. The material behaves like water with a weak net inside that holds its shape."],
            sense: "Water itself is the extreme case: μ is exactly zero, and changing its shape slowly takes no force at all.",
            because: "Pull on a strip of it and measure. When it gets 2% longer, each side gets almost 1% narrower, because the water in it has to go somewhere.",
          };
        },
        (r) => {
          const metal = r.pick(["steel", "aluminum", "titanium", "brass"]), Y = r.pick([1, 2, 3]);
          return {
            question: `The same ${metal} is made into a thin rod and into a block ${Y} ${Y === 1 ? "meter" : "meters"} thick in every direction. In which one does the squeeze from a hammer blow travel faster?`,
            right: ["In the block, because its sides can't move out", "In the thin rod, the metal swells as it's squeezed, and that makes it a little softer. In the block, the metal all around holds it in."],
            wrong: [["In the rod, because it has less metal to move", "Less metal also means less cross section to push with. The thickness of a thin rod cancels.", "one-part-only"], ["The same in both, because it's the same metal", "Y and the density are the same. But the wave in the block feels a different stiffness, the one with held sides.", "stiff-all-ways"]],
            solution: ["The speed is the square root of stiffness divided by density, and the density is the same in both.", "In the thin rod, a squeezed piece can swell at the sides, so the stiffness is Y.", "In the block, the pieces next to it are being squeezed too and won't let it swell. So the stiffness with held sides counts, and that's larger."],
            sense: "For steel it's 5,900 m/s in the block and about 5,000 in the rod.",
            because: "With σ = 0 the sides wouldn't move in either one and the two speeds would be equal, so the difference must come from the swelling.",
          };
        },
      ],
    }),
  },
  {
    id: "knock-runs", name: "How fast a knock travels through a solid",
    spot: "Sound, a knock, a twist or an echo travels along a rod, a rail or a wall. The question involves stiffness, density, a length or a time.",
    teach: [
      "Imagine a long row of people, each with their hands on the shoulders of the person in front. Push the last one, and the push travels up the row. If everyone keeps their arms stiff, it gets there almost at once. If their arms are springy, it takes longer. And if the people are heavy, each one takes a while to get moving, which slows it down too.",
      "So two things matter: how hard each slice pushes on the next, and how heavy each slice is. The wave equation from the lesson makes this exact: speed² = stiffness / density. The units agree too, because pascals divided by kg/m³ are m²/s².",
      "Which stiffness? The one that goes with the motion. A squeeze in a thin rod feels Y. A twist feels μ, so it's slower. A squeeze in a big block, where the sides are held, feels a larger stiffness than Y, so it's faster.",
      "The thickness of the rod doesn't matter. If you double the cross section, there's twice the force on each slice, but also twice the mass to move.",
    ],
    see: {
      demo: { plot: "quakeclock" },
      guess: "Think of a huge block of steel. A squeeze travels through it at 5.9 km/s. Set that speed, and set the ratio σ to 0.3. How fast will the shear wave be, the one where the steel moves sideways? About the same, or half?",
      saw: "It's about 3.15 km/s, a little more than half. That's close to the 3,100 m/s of a twist along a steel rod, because both are shear waves. The two lines spread apart, so the farther away you are, the longer you wait between the two.",
    },
    plan: [
      "Name the motion: a squeeze in a rod, a twist, or a squeeze in a big block? That tells you the stiffness.",
      "Put the stiffness in pascals and the density in kg/m³. Divide, then take the square root.",
      "For a time, divide the distance by the speed. An echo goes there and back.",
      "If the question asks for Y, use Y = density × speed².",
      "Check: in metals and glass it should come out at a few thousand meters per second.",
    ],
    say: {
      ask: "Lead is much denser than aluminum. So why does sound travel so slowly in lead?",
      points: ["Each slice has to get moving before it can push the next", "Heavy slices are slow to get going", "Lead is also soft, so its slices push only weakly on each other", "Speed is the square root of stiffness over density"],
      model: "A knock is passed on from slice to slice, and each slice has to get moving before it can push the next one. In lead the slices are heavy, so they start slowly, and lead is soft, so they push only weakly on each other. Both make the knock slow. Being dense doesn't help at all. Aluminum is light and stiffer, so a knock travels more than four times as fast in it.",
    },
    step: "How fast the knock runs",
    before: { lesson: "sound", what: "where a wave equation comes from, and why its speed is the square root of springiness over density" },
    make: (r, level): Made | null => {
      const speed = (Y: number, rho: number) => Math.sqrt((Y * 1e9) / rho), who = r.pick(PEOPLE);
      const rushes = (v: number, what: string) => `${what === "steel" ? "That's the 5,000 m/s from the lesson, and" : v > 6000 ? "That's even faster than in steel. It's" : v > 4500 ? "That's about as fast as in steel, and" : "That's slower than in steel, but still"} ${num(v / 340, 2)} times as fast as sound in air.`;
      if (level === 1) {
        const named = r.chance(0.7), [stuff, Y, , rho] = named ? r.pick(STUFF) : [r.pick(["a new alloy", "a ceramic", "a hard wood cut along its grain", "a carbon plastic"]), 0, 0, 0] as const;
        const [E, d] = named ? [Y, rho] : r.pick(stuff === "a hard wood cut along its grain" ? [[10, 600], [12, 700], [14, 800], [16, 900]] : stuff === "a ceramic" ? [[300, 3900], [380, 3950], [210, 6000], [400, 3200]] : stuff === "a new alloy" ? [[150, 6000], [180, 7500], [90, 4000], [75, 2800]] : [[60, 1500], [120, 1600], [150, 1600], [200, 1700]] as const), v = speed(E, d);
        const thing = r.pick(["thin rod", "long bar", "slim beam"]);
        return {
          question: `A ${thing} is made of ${stuff}, with Y = ${E} GPa and a density of ${num(d)} kg/m³. ${who} taps on one end. How fast does the knock travel along it, in m/s?`,
          right: { value: v, why: `√(Y/ρ) = √(${pa(E)} / ${by(d)}) = √(${num((E * 1e9) / d)}) = ${num(v)} m/s.` },
          wrong: [
            { value: v * v, why: "That's the square of the speed. You still have to take the square root.", mistake: "stopped-early", work: [`${pa(E)} / ${by(d)} = ${num((E * 1e9) / d)}`] },
            { value: speed(E, d) / Math.sqrt(1000), why: `Y is ${E} GPa, and a GPa is 10⁹ pascals. The value you put in was a thousand times too small.`, mistake: "small-units", work: [`√(${num(E * 1e6)} / ${by(d)}) = ${num(v / Math.sqrt(1000))}`] },
            { value: Math.sqrt(E * 1e9 * d), why: "You multiplied by the density. But heavy slices are slow to get going, so the density belongs in the denominator.", mistake: "dense-is-fast", work: [`√(${pa(E)} × ${num(d)}) = ${num(Math.sqrt(E * 1e9 * d))}`] },
            { value: 340, why: "340 m/s is the speed in air. A solid is far stiffer than air.", mistake: "neighbor-formula", work: ["Sound travels at 340 m/s."] },
          ],
          typed: { unit: "m/s", hint: "Take the stiffness in pascals, divide it by the density, and take the square root." },
          solution: [`A knock in a thin rod feels the stiffness Y = ${E} GPa = ${pa(E)} Pa.`, `speed² = Y/ρ = ${pa(E)} / ${by(d)} = ${num((E * 1e9) / d)}, in m²/s².`, `The square root of that is ${num(v)} m/s.`],
          sense: rushes(v, stuff),
          proof: () => waveSpeed(E * 1e9, d),
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const [stuff, Y, , rho] = r.pick(STUFF.filter(([n]) => n !== "nylon")), L = r.pick([1, 1.5, 2, 2.5, 3, 4, 5]), micro = round((L / speed(Y, rho)) * 1e6, 3), v = L / (micro * 1e-6), found = round((rho * v * v) / 1e9, 3);
          return {
            question: `${who} hits one end of a thin rod that's ${num(L)} m long. A sensor at the other end feels the knock ${num(micro)} millionths of a second later. The rod has a density of ${num(rho)} kg/m³. What is its Young's modulus, in GPa?`,
            right: { value: found, why: `The knock travels at ${num(L)} / (${num(micro)} × 10⁻⁶) = ${num(v)} m/s. Y = ρ × speed² = ${num(rho)} × ${num(v * v)} = ${num(found * 1e9)} Pa.` },
            wrong: [
              { value: (rho * v) / 1e6, why: "You didn't square the speed. The speed comes from a square root, so to go backward you have to square it.", mistake: "stopped-early", work: [`${num(rho)} × ${num(v)} = ${num(rho * v)}`] },
              { value: (v * v) / rho, why: "You divided by the density. For the same speed, a heavier material has to be stiffer, so you multiply.", mistake: "upside-down", work: [`${num(v * v)} / ${by(rho)} = ${num((v * v) / rho)}`] },
              { value: found * 4, why: "You doubled the distance, as you would for an echo. Here the knock goes only once, from one end to the other.", mistake: "neighbor-formula", work: [`2 × ${num(L)} / (${num(micro)} × 10⁻⁶) = ${num(2 * v)} m/s`] },
            ],
            typed: { unit: "GPa", hint: "Find the speed first. Then solve speed = √(Y/ρ) for Y." },
            solution: [`Speed = distance / time = ${num(L)} / (${num(micro)} × 10⁻⁶) = ${num(v)} m/s.`, "From speed = √(Y/ρ) we get speed² = Y/ρ, so Y = ρ × speed².", `speed² = ${num(v * v)}, and ${num(rho)} × ${num(v * v)} = ${num(found * 1e9)} Pa.`, `That's ${num(found)} GPa.`],
            sense: `That fits ${stuff}. So one tap and a clock are enough to find the stiffness, without breaking or even bending the rod.`,
            proof: () => solve((y) => L / waveSpeed(y * 1e9, rho) - micro * 1e-6, 1, 1000),
          };
        }
        if (kind === 1) {
          const [thing, stuff, lengths] = r.pick([["railway rail", "steel", [200, 300, 400, 500, 600, 800, 1000]], ["long water pipe", "cast iron", [100, 150, 200, 300, 400]], ["long aluminum handrail", "aluminum", [60, 80, 100, 150, 200]], ["copper pipe", "copper", [50, 80, 100, 150]]] as const), [, Y, , rho] = STUFF.find(([n]) => n === stuff)!, L = r.pick(lengths), v = speed(Y, rho), lag = L / 340 - L / v;
          return {
            question: `A worker hits ${an(thing)} with a hammer. ${who} stands ${num(L)} m away with one ear against it and hears the blow twice, first through the ${stuff}, then through the air. Sound in air travels at 340 m/s. ${capital(stuff)} has Y = ${Y} GPa and ${num(rho)} kg/m³. How many seconds apart are the two sounds?`,
            right: { value: lag, why: `Through the air it takes ${num(L / 340)} s. In the metal it travels at ${num(v)} m/s and takes ${num(L / v)} s. The difference is ${num(lag)} s.` },
            wrong: [
              { value: L / v, why: "That's the time through the metal alone. The question is how much later the sound arrives through the air.", mistake: "stopped-early", work: [`${num(L)} / ${by(v)} = ${num(L / v)} s`] },
              { value: L / 340 + L / v, why: "Both sounds start at the same moment, so the times don't add. Take the difference.", mistake: "sign-turned", work: [`${num(L / 340)} + ${num(L / v)} = ${num(L / 340 + L / v)} s`] },
              { value: L / (v - 340), why: "You subtracted the speeds. Each sound takes its own time, and it's the times you have to compare.", mistake: "neighbor-formula", work: [`${num(L)} / (${num(v)} − 340) = ${num(L / (v - 340))} s`] },
            ],
            typed: { unit: "s", hint: "Work out two times, one through the metal and one through the air. Both start with the same blow." },
            solution: [`Speed in the ${stuff}: √(${pa(Y)} / ${by(rho)}) = ${num(v)} m/s.`, `Time through the metal: ${num(L)} / ${by(v)} = ${num(L / v)} s.`, `Time through the air: ${num(L)} / 340 = ${num(L / 340)} s.`, `The metal wins by ${num(L / 340)} − ${num(L / v)} ${equals([L / 340, -L / v], lag)} ${num(lag)} s.`],
            sense: `Nearly all of the delay comes from the slow trip through the air. The knock in the metal is ${num(v / 340, 2)} times as fast.`,
            proof: () => { const c = waveSpeed(Y * 1e9, rho); return solve((t) => 340 * (t + L / c) - L, 0, L); },
          };
        }
        const [stiff, heavy] = r.pick([[8, 2], [18, 2], [2, 8], [12, 3], [1, 4], [4, 1], [9, 1], [9, 4], [4, 9], [20, 5], [16, 4], [2, 4], [6, 2], [3, 6], [10, 4], [6, 4], [3, 2], [5, 2]] as const), k = Math.sqrt(stiff / heavy), [a, b] = r.pick([["alloy A", "alloy B"], ["the gray metal", "the yellow metal"], ["the old alloy", "the new alloy"], ["metal 1", "metal 2"]] as const), times = (x: number) => (Math.abs(x - 1) < 0.005 ? "Just as fast" : `${num(x)} times as fast`);
        return {
          question: `${capital(a)} and ${b} are both made into thin rods. Compared with ${a}, ${b} is ${stiff === 1 ? "just as stiff" : `${stiff} times as stiff`} and ${heavy === 1 ? "just as dense" : `${heavy} times as dense`}. How many times as fast does a knock travel in ${b} as in ${a}?`,
          right: { text: times(k), value: k, why: `The speed is the square root of stiffness over density: √(${stiff}/${heavy}) = ${num(k)}.` },
          wrong: [
            { text: times(stiff / heavy), value: stiff / heavy, why: "That's the ratio of the squares of the speeds. You still have to take the square root.", mistake: "stopped-early", work: [`${stiff} / ${heavy} = ${num(stiff / heavy)}`] },
            { text: times(Math.sqrt(stiff * heavy)), value: Math.sqrt(stiff * heavy), why: "You let the density speed it up. But a denser rod is slower to get going.", mistake: "dense-is-fast", work: [`√(${stiff} × ${heavy}) = ${num(Math.sqrt(stiff * heavy))}`] },
            { text: times(Math.sqrt(stiff)), value: Math.sqrt(stiff), why: "You used only the stiffness. The density matters as well.", mistake: "one-part-only", work: [`√${stiff} = ${num(Math.sqrt(stiff))}`] },
            { text: times(1 / k), value: 1 / k, why: "The fraction is upside down. More stiffness has to make it faster, and more density slower.", mistake: "upside-down", work: [`√(${heavy}/${stiff}) = ${num(1 / k)}`] },
          ],
          solution: ["speed = √(Y/ρ), so what counts is the ratio of stiffness to density.", `Divide the factor for the stiffness, ${stiff}, by the factor for the density, ${heavy}. So Y/ρ is ${num(stiff / heavy)} times as large.`, `The speed goes as the square root of that: √${num(stiff / heavy)} = ${num(k)}.`],
          sense: k > 1 ? "It gains more in stiffness than in density, so it's faster." : "It gains more in density than in stiffness, so it's slower.",
          proof: () => waveSpeed(stiff * 1e10, heavy * 1000) / waveSpeed(1e10, 1000),
        };
      }
      const kind = r.int(0, 2), [stuff, Y, s, rho] = r.pick(STUFF.filter(([n]) => (kind === 0 ? ["steel", "aluminum", "copper", "brass", "titanium"].includes(n) : !["nylon", "lead", "concrete"].includes(n))));
      if (kind === 0) {
        const L = r.pick([10, 20, 30, 40, 50, 60, 80, 100]), v = speed(Y, rho), mu = Y / (2 * (1 + s)), w = speed(mu, rho), lag = (L / w - L / v) * 1000;
        return {
          question: `The end of a long thin ${stuff} rod gets a sudden blow that squeezes and twists it at the same time. At a point ${num(L)} m farther along, the squeeze arrives first and the twist later. ${capital(stuff)} has Y = ${Y} GPa, σ = ${s} and ${num(rho)} kg/m³. How many milliseconds are there between them?`,
          right: { value: lag, why: `The squeeze travels at ${num(v)} m/s and the twist at √(μ/ρ) = ${num(w)} m/s. So they take ${num((L / v) * 1000)} and ${num((L / w) * 1000)} ms.` },
          wrong: [
            { value: (L / w) * 1000, why: "That's how long the twist takes from the start. But we start counting only when the squeeze arrives.", mistake: "stopped-early", work: [`${num(L)} / ${by(w)} = ${num(L / w)} s`] },
            { value: (L / v) * (Math.sqrt(1 + s) - 1) * 1000, why: "The 2 is missing in μ = Y/(2 (1 + σ)). With it, the twist is much slower.", mistake: "one-part-only", work: [`μ = ${Y} / ${by(1 + s)} = ${num(Y / (1 + s))} GPa`] },
            { value: (L / speed(Y / (3 * (1 - 2 * s)), rho) - L / v) * 1000, why: "You used K for the twist. A twist changes the shape and not the volume, so the right stiffness is μ.", mistake: "neighbor-formula", work: [`K = ${num(Y / (3 * (1 - 2 * s)))} GPa in place of μ`] },
          ].filter((q) => q.value > 0),
          typed: { unit: "ms", hint: "Which stiffness does the squeeze feel, and which one the twist? Work out both speeds and both times." },
          solution: [
            `The squeeze feels Y: √(${pa(Y)} / ${by(rho)}) = ${num(v)} m/s.`,
            `The twist is a shear and feels μ = ${Y} / (2 × ${num(1 + s)}) = ${num(mu)} GPa: √(${pa(mu)} / ${by(rho)}) = ${num(w)} m/s.`,
            `Times over ${num(L)} m: ${num((L / v) * 1000)} ms and ${num((L / w) * 1000)} ms.`,
            `The twist comes ${num(lag)} ms later.`,
          ],
          sense: `The ratio of the two speeds is √(2 (1 + σ)) = ${num(Math.sqrt(2 * (1 + s)))}, no matter what the density is.`,
          proof: () => 1000 * (L / waveSpeed(shearOf(Y * 1e9, s), rho) - L / waveSpeed(Y * 1e9, rho)),
        };
      }
      if (kind === 1) {
        const L = r.pick([0.4, 0.5, 0.6, 0.8, 1, 1.2, 1.5, 2]), v = speed(Y, rho), f = v / (2 * L);
        return {
          question: `${who} holds ${an(stuff)} rod ${num(L)} m long in the middle and taps on its end. The knock runs to the other end, comes back, and does it again and again. ${capital(stuff)} has Y = ${Y} GPa and ${num(rho)} kg/m³. How many times a second does the knock get back to where it started? That's the tone you hear, in hertz.`,
          right: { value: f, why: `It travels at ${num(v)} m/s, and the round trip is ${num(2 * L)} m. So it comes back ${num(v)} / ${by(2 * L)} = ${num(f)} times a second.` },
          wrong: [
            { value: 2 * f, why: "You counted only the trip to the other end. To start over, the knock also has to come back.", mistake: "one-part-only", work: [`${num(v)} / ${by(L)} = ${num(v / L)}`] },
            { value: v, why: "That's the speed in m/s. How often it comes back also depends on the length of the rod.", mistake: "stopped-early", work: [`√(${pa(Y)} / ${by(rho)}) = ${num(v)}`] },
            { value: 340 / (2 * L), why: "You used the speed in air. The knock travels inside the rod, and the air only carries the tone to your ear.", mistake: "neighbor-formula", work: [`340 / ${by(2 * L)} = ${num(340 / (2 * L))}`] },
          ],
          typed: { unit: "Hz", hint: "How fast does the knock travel? How long is one round trip?" },
          solution: [`Speed in the rod: √(${pa(Y)} / ${by(rho)}) = ${num(v)} m/s.`, `One round trip goes to the far end and back: 2 × ${num(L)} = ${num(2 * L)} m.`, `In one second it makes ${num(v)} / ${by(2 * L)} = ${num(f)} round trips. Each time it comes back, the end pushes on the air, and that's the tone you hear: ${num(f)} Hz.`],
          sense: `${f > 5000 ? "That's very high, but you can still hear it." : f > 2500 ? "That's a high, clear tone, above the range of most singers." : "That's a clear tone, like a high string."} A shorter rod rings higher. (Chimes are struck from the side. They ring by bending, which gives a much lower tone.)`,
          proof: () => { const c = waveSpeed(Y * 1e9, rho), dt = L / c / 1000; let x = 0, way = 1, t = 0; do { x += way * c * dt; t += dt; if (x >= L - 1e-9) way = -1; } while (x > c * dt / 2); return 1 / t; },
        };
      }
      const held = (Y * (1 - s)) / ((1 + s) * (1 - 2 * s)), v = speed(held, rho), deep = r.pick([20, 30, 40, 50, 60, 80, 100, 120]), micro = round(((2 * deep) / 1000 / v) * 1e6, 3), found = round(((micro * 1e-6 * v) / 2) * 1000, 3);
      return {
        question: `An inspector puts a sound probe on a thick ${stuff} block to look for a hidden crack. The echo comes back after ${num(micro)} millionths of a second. ${capital(stuff)} has Y = ${Y} GPa, σ = ${s} and ${num(rho)} kg/m³. In a thick block the sides are held, and the stiffness is Y (1 − σ)/((1 + σ)(1 − 2σ)). How many millimeters deep is the crack?`,
        right: { value: found, why: `The stiffness is ${num(held)} GPa, so the squeeze travels at ${num(v)} m/s. In ${num(micro)} × 10⁻⁶ s it covers ${num(2 * found)} mm, there and back.` },
        wrong: [
          { value: 2 * found, why: "That's the whole trip, down to the crack and back up. The crack is only half as deep.", mistake: "stopped-early", work: [`${num(v)} × ${num(micro)} × 10⁻⁶ = ${num((2 * found) / 1000)} m`] },
          { value: found * Math.sqrt(Y / held), why: "You used Y, as for a thin rod. In a thick block the sides can't swell, so the sound travels faster.", mistake: "neighbor-formula", work: [`√(${pa(Y)} / ${by(rho)}) = ${num(speed(Y, rho))} m/s`] },
          { value: (found * held) / Y, why: "The factor for held sides belongs to the stiffness. The speed changes only by the square root of it.", mistake: "grows-evenly", work: [`${num(speed(Y, rho))} × ${num(held / Y)} = ${num((speed(Y, rho) * held) / Y)} m/s`] },
        ],
        typed: { unit: "mm", hint: "Find the stiffness with held sides, then the speed. And remember that the sound goes down and comes back." },
        solution: [
          `The factor for held sides is ${num(1 - s)} / (${num(1 + s)} × ${num(1 - 2 * s)}) = ${num(held / Y)}, so the stiffness is ${num(held)} GPa.`,
          `Speed = √(${pa(held)} / ${by(rho)}) = ${num(v)} m/s.`,
          `In ${num(micro)} × 10⁻⁶ s the sound covers ${num(v * micro * 1e-6)} m = ${num(2 * found)} mm.`,
          `That's down and back, so the crack is ${num(found)} mm deep.`,
        ],
        sense: "Train axles and pipe welds are tested this way, without cutting into them.",
        // The same stiffness by λ + 2μ, found from a stretch with no strain at the sides.
        proof: () => { const t = solve((q) => strainOf([q, q, 1], Y, s), 0, 1), stiff = 1 / strainOf([1, t, t], Y, s); return ((micro * 1e-6 * waveSpeed(stiff * 1e9, rho)) / 2) * 1000; },
      };
    },
  },
  {
    id: "which-power", name: "Twice as thick, twice as long: which power?",
    spot: "Two things of the same kind are compared, but one is thicker, wider or longer. The question asks what happens to the sag, the twist, or the force that makes it buckle.",
    teach: [
      "You don't have to memorize the powers. Just count how many times a length comes in. Take a rod that's being twisted, and make it twice as thick. The steel at the rim is now twice as far out, so it gets carried twice as far. That's one factor of 2. It has twice the lever arm, which is the second. And there's more steel, twice as much in each of two directions, which makes two more. In all, 2 × 2 × 2 × 2 = 16.",
      "Now bend a board that's twice as thick. Each layer is stretched twice as much and has twice the lever arm, and there are twice as many layers. The width hasn't changed, so that's three factors: 8. If you double only the width, nothing gets farther out. There's just twice as much of everything: 2.",
      "For the length of a shelf, the load has a longer lever arm, once. The bend adds up to a slope over a longer distance, twice. And the slope adds up to a sag over a longer distance, three times: 8.",
      "Then there's a column that's pushed at its ends. At twice the length, the half wave is twice as wide, so for the same size of bow it's bent four times as gently. That means a quarter of the force is enough to hold it.",
    ],
    see: {
      demo: { plot: "beam" },
      guess: "Set the thickness to 20 mm and the load to 20 kg, and read off the sag at 1 m. Now guess the sag for 40 mm. Then go back to 20 mm and follow the curve from a length of 1 m to 2 m. Guess first.",
      saw: "At 20 mm and 1 m it's 2.4 mm. At 40 mm it's 0.3 mm, 8 times less. And at 2 m, back at 20 mm, it's nearly 20 mm, 8 times more. A little extra length does a lot of harm, and a little extra thickness makes up for it.",
    },
    plan: [
      "Name the case: twisted, bent, or pushed until it buckles. Then name what changes: thickness, width or length.",
      "Find the power by counting how often that length comes in. Twist: thickness 4. Bend: thickness 3, width 1, length 3. Buckling: length 2.",
      "Write down the factor by which the length changes, new divided by old.",
      "Raise it to the power, and decide if the result gets larger or smaller.",
      "If two things change, do them one at a time and multiply.",
    ],
    say: {
      ask: "Why do builders set floor beams on edge, tall and narrow, instead of flat?",
      points: ["The amount of wood is the same either way", "The height counts as its cube, the width only once", "On edge, much of the wood is far from the neutral layer", "There it's stretched more and has a longer lever arm"],
      model: "It's the same beam with the same wood. But when it bends, the wood in the middle does hardly anything, while the wood far above and below it is squeezed and stretched the most and has the longest lever arm. On edge, more of the wood is far out. In numbers, the height counts three times and the width once, so a beam three times as high as it is wide is 9 times as stiff on edge as lying flat.",
    },
    step: "Why y comes in twice",
    before: { lesson: "algebra", what: "what powers and roots do when a number is doubled" },
    make: (r, level): Made | null => {
      const who = r.pick(PEOPLE);
      if (level === 1) {
        const kind = r.int(0, 4), k = kind === 3 ? r.pick([2, 3, 4, 5, 10]) : r.pick([1.5, 2, 2.5, 3, 4, 5, 10]);
        const times = (v: number) => `${num(v)} times as much`, piece = r.pick(["steel", "brass", "aluminum", "wooden"]);
        const [tell, power, wrong, lines, sense] = ([
          [`Two round ${piece} rods have the same length, but one is ${k} times as thick as the other. How much torque does it take to twist the thick one by the same angle, compared with the thin one?`, 4, [
            [2, "amount-not-place", `It's true that it has ${num(k * k)} times the material. But that material is also farther out, where it's moved more and has a longer lever arm.`],
            [3, "neighbor-formula", "The cube belongs to a board that's bent. A round rod gets thicker in two directions, so there's one more factor."],
            [1, "grows-evenly", "The thickness comes in four times: how far the rim moves, its lever arm, and twice for the amount of material."],
          ], [`At the rim, everything is ${k} times as far out, so it moves ${k} times as far and has ${k} times the lever arm.`, `There's also ${k} × ${k} = ${num(k * k)} times as much material.`], "You can twist a thin wire between two fingers, but you can't twist a rod as thick as your thumb by hand at all."],
          [`${who} replaces ${an(piece)} board with one of the same length and width, but ${k} times as thick. How much load does it take to bend it just as far, compared with before?`, 3, [
            [1, "amount-not-place", `It's true that there's ${k} times as much material. But the new layers are farther out, where they do more.`],
            [2, "one-part-only", "You counted the stretch and the lever arm. There are also more layers to add up, and that's a third factor."],
            [4, "neighbor-formula", "The fourth power belongs to a round rod that's twisted. A board gets thicker in only one direction."],
          ], [`A layer at the surface is ${k} times as far from the middle. So it's stretched ${k} times as much, and its lever arm is ${k} times as long.`, `And there are ${k} times as many layers.`], "A thin slat bends under one finger, and a thick beam doesn't."],
          [`A shelf rests on two supports with a load in the middle. ${who} moves the supports ${k} times as far apart and uses a longer board of the same kind. How much does it sag under the same load, compared with before?`, 3, [
            [1, "grows-evenly", "That's how a wire behaves when it's pulled. In bending, the length comes in three times."],
            [2, "one-part-only", "The lever arm of the load and the length over which the bend adds up make two. The slope then adds up to a sag, and that's the third."],
            [4, "neighbor-formula", "The fourth power belongs to the thickness of a twisted rod. For the length of a shelf it's the third."],
          ], [`The load has a lever arm ${k} times as long, so the board is bent ${k} times as sharply.`, `The bend adds up over ${k} times the distance to a slope, and the slope adds up over ${k} times the distance to a sag.`], "That's why long shelves need a support in the middle."],
          [`A thin ${piece} rod buckles when its ends are pushed with a certain force. How much force does it take if a rod of the same kind is ${k} times as long?`, -2, [
            [-1, "grows-evenly", `It's even less. The length comes in twice, so you divide by ${k} and then by ${k} again.`],
            [0, "amount-not-place", "The material and the cross section are the same. But when a longer rod bows, it's bent more gently, so it pushes back less."],
            [2, "upside-down", "A long thin rod buckles more easily than a short one, not less easily."],
          ], [`Half a wave has to fit into the length. In a rod ${k} times as long, the wave is ${k} times as wide.`, `With the same height, that wave is bent ${k} × ${k} = ${k * k} times more gently, so the rod pushes back ${k * k} times less.`], "A short piece of dry spaghetti can take quite a push, but a long one hardly any."],
          [`${who} replaces ${an(piece)} board with one of the same length and thickness, but ${k} times as wide. How much load does it take to bend it just as far, compared with before?`, 1, [
            [3, "neighbor-formula", "The cube belongs to the thickness. In a wider board, nothing is farther from the neutral layer."],
            [2, "neighbor-formula", "In a wider board, each layer is stretched as before and has the same lever arm. There's just more of each layer, and that counts once."],
            [-1, "upside-down", "A wider board is stiffer, not softer."],
          ], ["Bending depends on the distance above and below the neutral layer, and the width doesn't change that.", `So it's like ${num(k)} boards of the old width side by side.`], "Two identical boards side by side can carry twice as much as one."],
        ] as [string, number, [number, string, string][], string[], string][])[kind];
        const say = (p: number) => (p < 0 && Number.isInteger(k) ? `1/${k ** -p} as much` : p === 0 ? "Just as much" : times(k ** p)), v = k ** power;
        const measure = [() => rings(0, k) / rings(0, 1), () => strips(1, k) / strips(1, 1), () => shelfSag(100, k, 1000) / shelfSag(100, 1, 1000), () => bowForce(1, k) / bowForce(1, 1), () => strips(k, 1) / strips(1, 1)][kind];
        const factors = Math.abs(power) === 1 ? `${num(k)}` : Array(Math.abs(power)).fill(num(k)).join(" × ");
        return {
          question: tell,
          right: { text: say(power), value: v, why: `${lines.join(" ")} So the factor is ${power < 0 ? `1/(${factors})` : factors}${Math.abs(power) > 1 ? ` = ${power < 0 ? `1/${k ** -power}` : num(v)}` : ""}.` },
          wrong: wrong.map(([p, mistake, why]) => ({ text: say(p), value: k ** p, why, mistake, work: [p === 0 ? "Same rod, same force" : Math.abs(p) === 1 ? `Counted once, the factor is ${p < 0 ? `1/${num(k)}` : num(k)}` : `${num(k)}${"²³⁴"[Math.abs(p) - 2]} = ${num(k ** Math.abs(p))}`] })),
          solution: [...lines, kind === 3 ? `Together: 1/(${factors}). So 1/${k * k} of the force is enough.` : `Together: ${factors}${power > 1 ? ` = ${num(v)}` : ""}. ${kind === 2 ? "So it sags that many times as far." : "So it takes that many times as much."}`],
          sense, proof: measure,
        };
      }
      if (level === 2) {
        const kind = r.int(0, 4);
        if (kind === 4) {
          const k = r.pick([1.25, 1.5, 2, 2.5, 3]), h0 = r.pick([12, 16, 18, 20, 24, 30]), s1 = r.pick([0.5, 1, 1.5, 2, 3, 4]), s0 = s1 * k ** 3, h1 = h0 * k;
          if (s0 > 60) return null;
          return {
            question: `A board ${h0} mm thick sags ${num(s0)} mm under its load. ${who} wants it to sag only ${s1} mm, with the same width, length and load. How thick does the new board have to be, in mm?`,
            right: { value: h1, why: `It has to be ${num(s0)} / ${s1} = ${num(k ** 3)} times as stiff. The thickness counts as its cube, and ${k}³ = ${num(k ** 3)}. So ${k} × ${h0} = ${num(h1)} mm.` },
            wrong: [
              { value: h0 * k ** 3, why: `You made it ${num(k ** 3)} times as thick. Since the thickness counts three times, that would be ${num(k ** 9, 2)} times as stiff.`, mistake: "grows-evenly", work: [`${h0} × ${num(k ** 3)} = ${num(h0 * k ** 3)} mm`] },
              { value: h0 * k ** 1.5, why: "You took the square root of the factor. The thickness comes in three times, so you need the cube root.", mistake: "one-part-only", work: [`√${num(k ** 3)} = ${num(k ** 1.5)}`, `${h0} × ${num(k ** 1.5)} = ${num(h0 * k ** 1.5)} mm`] },
              { value: h0 / k, why: "The board has to get stiffer, so it has to be thicker, not thinner.", mistake: "upside-down", work: [`${h0} / ${k} = ${num(h0 / k)} mm`] },
            ],
            typed: { unit: "mm", hint: "How many times as stiff does it have to be? What number has that as its cube?" },
            solution: [`It has to sag ${num(s0)} / ${s1} = ${num(k ** 3)} times less, so it has to be ${num(k ** 3)} times as stiff.`, "The stiffness goes as the cube of the thickness, so we need the number whose cube is this.", `That number is ${k}, because ${k} × ${k} × ${k} = ${num(k ** 3)}.`, `The new board has to be ${k} × ${h0} = ${num(h1)} mm thick.`],
            sense: `You need only ${k} times the wood for ${num(k ** 3)} times the stiffness, so extra thickness pays off.`,
            proof: () => solve((h) => s0 * (strips(1, h0) / strips(1, h)) - s1, h0 / 2, h0 * 5),
          };
        }
        const [tell, a, b, base, p, unit, wrong, lines, sense, measure] = ([
          () => { const [h0, h1] = r.pick([[20, 40], [20, 30], [18, 36], [15, 30], [16, 24], [30, 20], [12, 18], [40, 20], [20, 25]] as const), s = r.pick([2, 4, 6, 8, 10, 12, 16]); return [`A shelf board ${h0} mm thick sags ${s} mm under some books. How many millimeters would a board of the same wood, length and width sag under the same books if it were ${h1} mm thick?`, h0, h1, s, -3, "mm",
            [[-1, "grows-evenly", "The thickness counts three times: the stretch, the lever arm and the number of layers."], [-2, "one-part-only", "The stretch and the lever arm make two factors. The number of layers is the third."], [3, "upside-down", `A ${h1 > h0 ? "thicker board sags less" : "thinner board sags more"}, so the factor belongs on the other side.`]],
            "The stiffness of a board goes as the cube of its thickness, so the sag goes as one over the cube.", h1 > h0 ? "It's thicker, so it sags less, as it should." : "It's thinner, so it sags more, as it should.", () => (s * strips(1, h0)) / strips(1, h1)] as const; },
          () => { const [L0, L1] = r.pick([[1, 1.5], [0.8, 1.6], [1.2, 0.6], [1, 2], [1.5, 1], [0.6, 0.9], [0.8, 1], [2, 1], [1, 1.2]] as const), s = r.pick([0.8, 1, 1.5, 2, 3, 4, 6]); return [`A shelf on two supports sags ${s} mm in the middle when the supports are ${L0} m apart. How many millimeters does the same kind of board sag under the same load if the supports are ${L1} m apart?`, L0, L1, s, 3, "mm",
            [[1, "grows-evenly", "The length comes in three times: the lever arm of the load, the slope that builds up, and the sag that builds up."], [2, "one-part-only", "You counted two factors, the lever arm and one adding up. But the bend adds up twice, so there's a third."], [-3, "upside-down", `A ${L1 > L0 ? "longer shelf sags more" : "shorter shelf sags less"}, so the factor belongs on the other side.`]],
            "The sag goes as the cube of the length: W L³/(48 Y I).", L1 > L0 ? "It's longer, so it sags more, as it should." : "It's shorter, so it sags less, as it should.", () => (s * shelfSag(100, L1, 500)) / shelfSag(100, L0, 500)] as const; },
          () => { const [D0, D1] = r.pick([[2, 6], [2, 4], [2, 3], [3, 6], [4, 6], [10, 15], [5, 10], [6, 3], [4, 10], [20, 30]] as const), T = r.pick([0.01, 0.02, 0.05, 0.1, 0.2, 0.5, 1]); return [`A ${r.pick(["steel", "brass", "copper"])} rod ${D0} mm thick needs a torque of ${T} N·m to turn its end by a certain angle. What torque does a rod of the same length and metal need for the same angle if it's ${D1} mm thick?`, D0, D1, T, 4, "N·m",
            [[2, "amount-not-place", "You went by the amount of metal alone. But the metal at the rim also moves farther and has a longer lever arm, and that makes two more factors."], [3, "neighbor-formula", "The cube belongs to a board that's bent. A round rod gets thicker in two directions, so it's the fourth power."], [1, "grows-evenly", "The thickness comes in four times, not once."]],
            "The torque goes as the fourth power of the thickness, as in π μ a⁴ φ/(2 L).", D1 > D0 ? "It's thicker, and very much stiffer, which is what a fourth power does." : "It's half as thick, and it takes hardly any torque to twist it.", () => (T * rings(0, D1)) / rings(0, D0)] as const; },
          () => { const [L0, L1] = r.pick([[0.5, 1], [1, 2], [1, 3], [2, 1], [1.5, 1], [0.6, 0.9], [1, 1.5], [2, 3], [0.4, 1]] as const), F = r.pick([40, 60, 90, 120, 200, 360, 450, 800]); return [`A thin rod ${L0} m long bows out when its ends are pushed with ${F} N. How many newtons does it take if a rod of the same kind is ${L1} m long?`, L0, L1, F, -2, "N",
            [[-1, "grows-evenly", "The length comes in twice. The bow gets wider, and that also makes it gentler."], [2, "upside-down", `A ${L1 > L0 ? "longer rod buckles more easily" : "shorter rod holds more"}, so the factor belongs on the other side.`], [0, "amount-not-place", "The material and the cross section are the same, but the length matters too."], [-3, "neighbor-formula", "The cube of the length belongs to a shelf that sags. For buckling it's the square."]],
            "The buckling force goes as 1/L²: F = π² Y I/L².", L1 > L0 ? "It's longer, so it buckles sooner, as it should." : "It's shorter, so it holds more, as it should.", () => F * (bowForce(1, L1) / bowForce(1, L0))] as const; },
        ] as const)[kind as 0 | 1 | 2 | 3]();
        const q = b / a, v = base * q ** p, sup = (n: number) => ["", "", "²", "³", "⁴"][Math.abs(n)], ratio = (n: number) => (n < 0 ? `${a}/${b}` : `${b}/${a}`), size = (n: number) => (n < 0 ? 1 / q : q);
        return {
          question: tell,
          right: { value: v, why: `The factor is (${ratio(p)})${sup(p)} = ${num(q ** p)}, and ${num(base)} × ${num(q ** p)} = ${num(v)} ${unit}.` },
          wrong: wrong.map(([n, mistake, why]) => ({ value: base * q ** n, why, mistake, work: n === 0 ? [`Same rod, same force: ${num(base)} ${unit}`] : [`${num(base)} × ${Math.abs(n) === 1 ? ratio(n) : `(${ratio(n)})${sup(n)}`} = ${num(base * q ** n)} ${unit}`] })),
          typed: { unit, hint: `Which length changes, and what power goes with it here?` },
          solution: [lines, `Only one length changes, from ${a} to ${b}. The factor is ${ratio(p)} = ${num(size(p))}.`, `To the power: ${num(size(p))}${sup(p)} = ${num(q ** p)}.`, `${num(base)} × ${num(q ** p)} = ${num(v)} ${unit}.`],
          sense, proof: measure,
        };
      }
      const kind = r.int(0, 3);
      if (kind === 0) {
        const [L0, L1] = r.pick([[1, 1.5], [1, 2], [0.8, 1.2], [1.2, 2.4], [1, 1.25], [1.5, 3]] as const), [h0, h1] = r.pick([[16, 24], [20, 30], [18, 36], [20, 25], [12, 24], [20, 40], [16, 20]] as const), s = r.pick([2, 3, 4, 5, 6, 8]), a = L1 / L0, b = h1 / h0, v = s * (a / b) ** 3;
        return {
          question: `A shelf ${L0} m long and ${h0} mm thick sags ${s} mm in the middle under a row of books. ${who} builds a longer one for the same load, ${L1} m long, using a board of the same width but ${h1} mm thick. How many millimeters will it sag?`,
          right: { value: v, why: `The length makes it worse by ${num(a)}³ = ${num(a ** 3)}, and the thickness makes it better by ${num(b)}³ = ${num(b ** 3)}. ${s} × ${num(a ** 3)} / ${by(b ** 3)} = ${num(v)} mm.` },
          wrong: [
            { value: s * a ** 3, why: "That's with the old thickness. The thicker board makes up for some of it, or even all of it.", mistake: "one-part-only", work: [`${s} × ${num(a ** 3)} = ${num(s * a ** 3)} mm`] },
            { value: s / b ** 3, why: "That's with the old length. The extra length makes it sag more again.", mistake: "one-part-only", work: [`${s} / ${by(b ** 3)} = ${num(s / b ** 3)} mm`] },
            { value: (s * a) / b, why: "You let both count just once. Length and thickness each come in three times.", mistake: "grows-evenly", work: [`${s} × ${num(a)} / ${by(b)} = ${num((s * a) / b)} mm`] },
          ],
          typed: { unit: "mm", hint: "Two things change. Do them one at a time, each with its own power." },
          solution: [`Length: ${L1}/${L0} = ${num(a)} times as long. The sag goes as the cube, so that's ${num(a)}³ = ${num(a ** 3)} times as much.`, `Thickness: ${h1}/${h0} = ${num(b)} times as thick. The stiffness goes as the cube, so the sag is divided by ${num(b)}³ = ${num(b ** 3)}.`, `Together: ${s} × ${num(a ** 3)} / ${by(b ** 3)} = ${num(v)} mm.`],
          sense: Math.abs(a - b) < 1e-9 ? "It's exactly the same as before. Both count as cubes, so a shelf that's longer and thicker by the same factor sags just as far." : a > b ? "It grew more in length than in thickness, so it sags more than before." : "It grew more in thickness than in length, so it sags less than before.",
          proof: () => (s * shelfSag(100, L1, 1e9 * strips(0.25, h1 / 1000))) / shelfSag(100, L0, 1e9 * strips(0.25, h0 / 1000)),
        };
      }
      if (kind === 1) {
        const [D, d] = r.pick([[6, 3], [8, 4], [10, 5], [8, 6], [10, 6], [10, 7], [10, 8], [5, 4], [6, 4], [12, 9], [5, 3], [12, 6]] as const), x = d / D, v = 100 * (1 - x ** 4), thing = r.pick(["The drive shaft of a truck", "The axle of a small wind turbine", "The propeller shaft of a fishing boat", "A steel shaft in a machine"]);
        return {
          question: `${thing} is a solid round bar ${D} cm thick. To save weight, a hole ${d} cm wide is drilled down the middle. What percentage of its stiffness against twisting is left?`,
          right: { value: v, why: `The stiffness goes as the fourth power, so the hole takes away (${d}/${D})⁴ = ${num(x ** 4)} of it. That leaves ${num(v)}%.` },
          wrong: [
            { value: 100 * (1 - x * x), why: `That's how much of the steel is left. But the steel in the middle did very little, because it hardly moved and had a short lever arm.`, mistake: "amount-not-place", work: [`1 − (${d}/${D})² = ${num(1 - x * x)}`] },
            { value: 100 * x ** 4, why: "That's what the hole takes away. The question asks what's left.", mistake: "stopped-early", work: [`(${d}/${D})⁴ = ${num(x ** 4)}`] },
            { value: 100 * (1 - x), why: "You let the thickness count once. In a twist it counts four times.", mistake: "grows-evenly", work: [`1 − ${d}/${D} = ${num(1 - x)}`] },
          ],
          typed: { unit: "%", hint: "Think of the hole as a thinner shaft that you take out. How stiff was that part compared with the whole?" },
          solution: ["The stiffness of a round bar against twisting goes as the fourth power of its thickness.", `The part that's drilled out was a round bar itself, ${d}/${D} = ${num(x)} times as thick as the whole.`, `So it provided ${num(x)}⁴ = ${num(x ** 4)} of the stiffness.`, `What's left is 1 − ${num(x ** 4)} = ${num(1 - x ** 4)}, or ${num(v)}%.`],
          sense: `${num(100 * x * x)}% of the steel is gone, but only ${num(100 * x ** 4)}% of the stiffness. That's why shafts are often hollow.`,
          proof: () => (100 * rings(d / 2, D / 2)) / rings(0, D / 2),
        };
      }
      if (kind === 2) {
        const [D0, D, d] = r.pick([[3, 5, 4], [4, 5, 3], [6, 10, 8], [8, 10, 6], [5, 13, 12], [9, 15, 12], [8, 17, 15], [12, 13, 5], [12, 15, 9], [12, 20, 16]] as const), k = r.pick([1, 0.5]), v = (D ** 4 - d ** 4) / D0 ** 4, part = r.pick(D0 * k <= 3 ? ["The frame of a bicycle", "The leg of a stool", "A robot's arm", "The handle of a tool"] : ["The mast of a small boat", "A lamp post", "The leg of a heavy bench", "The arm of a small crane"]);
        const [a, b, c] = [D0 * k, D * k, d * k];
        return {
          question: `${part} could be a solid round bar ${num(a)} cm thick, or a tube ${num(b)} cm wide on the outside and ${num(c)} cm on the inside. Both take the same amount of metal. How many times as stiff against twisting is the tube?`,
          right: { value: v, why: `(${num(b)}⁴ − ${num(c)}⁴) / ${by(a)}⁴ = ${num(v)}. It's the same metal, but in the tube it's farther out.` },
          wrong: [
            { value: 1, why: "The amount of metal is the same, but that doesn't settle it. In the tube, all of it is far from the axis, where it does the most.", mistake: "amount-not-place", work: ["Same metal, same stiffness"] },
            { value: (D / D0) ** 4, why: "That would be a solid bar as wide as the tube. You have to take away the hole.", mistake: "one-part-only", work: [`(${num(b)}/${num(a)})⁴ = ${num((D / D0) ** 4)}`] },
            { value: D / D0, why: "You compared just the widths. The thickness counts four times, and the tube has a hole in it.", mistake: "grows-evenly", work: [`${num(b)}/${num(a)} = ${num(D / D0)}`] },
          ],
          typed: { unit: "times", hint: "A tube is a thick bar with a thinner bar taken out. The stiffness of each goes as the fourth power." },
          solution: [`Check the metal first: the tube's area goes as ${num(b)}² − ${num(c)}² = ${num(b * b - c * c)}, and the solid bar's as ${num(a)}² = ${num(a * a)}. They're the same.`, "The stiffness against twisting goes as the fourth power of the thickness. For the tube, start with a full bar and subtract the part that's missing.", `Tube: ${num(b)}⁴ − ${num(c)}⁴ = ${full(b ** 4)} − ${full(c ** 4)} = ${full(b ** 4 - c ** 4)}. Bar: ${num(a)}⁴ = ${full(a ** 4)}.`, `The ratio is ${num(v)}.`],
          sense: "The same idea works for bending, and that's why bones, bamboo and bicycle frames are hollow. The wall can't be too thin, though, or it crumples.",
          proof: () => rings(c / 2, b / 2) / rings(0, a / 2),
        };
      }
      const k = r.pick([1.5, 2, 2.5, 3, 4]), w = r.pick([20, 24, 30, 36, 40, 60]), h = r.pick([10, 12, 15, 20]), s = r.pick([9, 12, 16, 18, 20, 24, 36]), v = s / (k * k);
      return {
        question: `A board ${w} cm wide and ${h} mm thick sags ${s} mm under a load in the middle. ${who} has the same wood cut and glued into a new board of the same length, ${num(w / k)} cm wide and ${num(h * k)} mm thick. How many millimeters does it sag now under the same load?`,
        right: { value: v, why: `Making it ${k} times thicker makes it ${num(k ** 3)} times as stiff, and making it ${k} times narrower takes away one factor of ${k}. That leaves ${num(k * k)} times, and ${s} / ${by(k * k)} = ${num(v)} mm.` },
        wrong: [
          { value: s, why: "It's the same wood, but now more of it is far from the neutral layer, where it's stretched more and has a longer lever arm.", mistake: "amount-not-place", work: [`Same wood, same sag: ${s} mm`] },
          { value: s / k ** 3, why: "You counted the thickness but forgot that the board also got narrower.", mistake: "one-part-only", work: [`${s} / ${k}³ = ${num(s / k ** 3)} mm`] },
          { value: s / k, why: "The thickness counts three times and the width once. After canceling, two factors are left, not one.", mistake: "grows-evenly", work: [`${s} / ${k} = ${num(s / k)} mm`] },
        ],
        typed: { unit: "mm", hint: "I = w h³/12. What happens to w, and what to h³?" },
        solution: [`The stiffness goes as I = w h³/12.`, `The thickness is ${k} times as large, so h³ grows by ${k}³ = ${num(k ** 3)}.`, `The width is ${k} times smaller, so I changes by ${num(k ** 3)} / ${k} = ${num(k * k)}.`, `The board is ${num(k * k)} times as stiff, so the sag is ${s} / ${by(k * k)} = ${num(v)} mm.`],
        sense: "Not a splinter of wood was added. It's just put to better use.",
        proof: () => (s * strips(w * 10, h)) / strips((w * 10) / k, h * k),
      };
    },
  },
  {
    id: "bend-beam", name: "How far a beam bends, and what its shape does",
    spot: "A shelf, a plank or a bar with real measurements carries a load. The question is about its sag, its I, the stretch or stress at its surface, or the best shape for the same material.",
    teach: [
      "Bend a thick paperback into an arc. On the outside the path is longer, so the cover there is too short for it. On the inside the path is shorter, and that cover sticks out. Somewhere in the middle, one page fits exactly. A solid beam does the same, except that its layers are stuck together, so they have to stretch and squeeze instead of sliding.",
      "On an arc of radius R, a layer a distance y above the middle is longer by the fraction y/R. With R = 10 m, a layer 1 cm out is stretched by 1 part in 1,000. It pulls back in proportion to y, and its lever arm is y as well, so each bit of area counts with y². The sum of all these is I.",
      "For a plain bar, I = w h³/12. For any other shape, cut it into pieces and add up area × distance². A plate of 40 square cm that's 11 cm from the middle counts 40 × 121 = 4,840. The same plate in the middle would count almost nothing.",
      "Then the length comes in. A board that sticks out of a wall goes down by W L³/(3 Y I) at its end. A shelf on two supports is like two half boards that each carry half the load, and that makes W L³/(48 Y I).",
    ],
    see: {
      demo: { plot: "beam" },
      guess: "This shelf is 25 cm wide, with Y = 10 GPa. Set 30 mm and 50 kg. Before you look, work out the sag at a length of 1 m from W L³/(48 Y I), using I = 0.25 × 0.03³/12.",
      saw: "I is 5.6 × 10⁻⁷ m⁴, so Y I is 5,600 N·m². With W = 490 N, the sag is 490/(48 × 5,600) = 0.0018 m, and the display says 1.8 mm. Twice the load doubles it, because the load comes in only once.",
    },
    plan: [
      "Which direction does it bend? h is the size in that direction, and w is the size across.",
      "I = w h³/12, all in meters. For other shapes, add up area × distance² from the neutral layer.",
      "Multiply by Y to get the stiffness of the beam.",
      "How is it held? One end in a wall: W L³/(3 Y I). On two supports, with the load in the middle: W L³/(48 Y I).",
      "Convert meters to millimeters, and ask if the sag looks reasonable.",
    ],
    say: {
      ask: "Why are the steel beams in buildings shaped like the letter I?",
      points: ["When a beam bends, the top is squeezed and the bottom is stretched", "The middle is hardly stretched and has hardly any lever arm", "So the steel is put far out, in two plates", "The thin wall between them keeps the plates apart and stops them from sliding"],
      model: "When a beam bends, its top is squeezed and its bottom is stretched, but almost nothing happens in the middle, so steel there is wasted. That's why most of the steel goes into two plates far from the middle, where it's squeezed or stretched the most and has a long lever arm. The thin wall between them holds them apart and keeps them from sliding past each other. With the same steel, that can be ten times as stiff as a solid bar.",
    },
    step: "How hard is it to bend?",
    make: (r, level): Made | null => {
      const who = r.pick(PEOPLE), wall = r.chance(0.5), c = wall ? 3 : 48;
      if (level === 1) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const [thing, way, widths, heights] = r.pick([["A floor beam", "stands on edge", [5, 6, 8, 10], [16, 18, 20, 24]], ["A plank", "lies flat", [20, 24, 25, 30], [3, 4, 5, 6]], ["A steel bar", "stands on edge", [1, 2, 3], [4, 5, 6]], ["A roof beam", "stands on edge", [6, 8, 12], [14, 16, 18, 22]]] as const), w = r.pick(widths), h = r.pick(heights), I = (w * h ** 3) / 12;
          return {
            question: `${thing} ${way}. It's ${w} cm wide and ${h} cm high, and it carries a load from above. How large is its I, in cm⁴?`,
            right: { value: I, why: `I = w h³/12 = ${w} × ${num(h ** 3)} / 12 = ${num(I)} cm⁴.` },
            wrong: [
              { value: (h * w ** 3) / 12, why: `You cubed the width. That would be right if the load came from the side. Here the beam bends up and down, so it's the height that gets cubed.`, mistake: "neighbor-formula", work: [`${h} × ${w}³ / 12 = ${num((h * w ** 3) / 12)}`] },
              { value: w * h ** 3, why: "The 12 is missing. It comes from adding up y² over both halves.", mistake: "stopped-early", work: [`${w} × ${h}³ = ${num(w * h ** 3)}`] },
              { value: w * h, why: "That's the area of the cross section, which tells you how stiff the beam is against a pull. For bending, it matters where that area is.", mistake: "amount-not-place", work: [`${w} × ${h} = ${w * h}`] },
            ],
            typed: { unit: "cm⁴", hint: "I = w h³/12. Which of the two sizes is in the direction it bends?" },
            solution: [`The load presses down, so the beam bends up and down. The size in that direction is the height, h = ${h} cm.`, `I = w h³/12 = ${w} × ${h}³ / 12 = ${w} × ${num(h ** 3)} / 12 = ${num(I)} cm⁴.`],
            sense: h > w ? `Lying on its side it would have only ${num((h * w ** 3) / 12)} cm⁴, so on edge is the better way.` : `Standing on edge it would have ${num((h * w ** 3) / 12)} cm⁴. Lying flat it's easy to walk on, but that's its soft direction.`,
            proof: () => strips(w, h),
          };
        }
        if (kind === 1) {
          const [thing, thick, radii] = r.pick([["A steel ruler", [0.5, 0.8, 1], [0.2, 0.25, 0.4, 0.5, 0.8]], ["The blade of a band saw", [0.6, 0.7, 0.9], [0.2, 0.3, 0.4]], ["A sheet of plywood", [3, 4, 5, 6], [0.8, 1, 1.5, 2]], ["A steel measuring tape", [0.1, 0.12, 0.15], [0.02, 0.025, 0.03, 0.04]], ["A strip of spring steel", [1, 1.5, 2], [0.4, 0.5, 0.6, 1]]] as const), h = r.pick(thick), R = r.pick(radii), e = h / 2 / R;
          return {
            question: `${thing} ${h} mm thick is bent into an arc with a radius of ${num(R * 100)} cm. By how many parts in 1,000 is its outer surface stretched?`,
            right: { value: e, why: `The surface is ${num(h / 2)} mm from the neutral layer, and the strain there is y/R = ${num(h / 2)} / ${by(R * 1000)} = ${num(e / 1000)}.` },
            wrong: [
              { value: 2 * e, why: "You used the whole thickness. But the neutral layer runs through the middle, so the outer surface is only half the thickness away from it.", mistake: "stopped-early", work: [`${h} / ${by(R * 1000)} = ${num((2 * e) / 1000)}`] },
              { value: h / 2, why: "That's how far out the surface is, in millimeters. The strain is this distance divided by the radius.", mistake: "size-left-in", work: [`${h} / 2 = ${num(h / 2)}`] },
              { value: R * 1000 / (h / 2), why: "The fraction is upside down. A sharper bend, with a smaller radius, has to stretch the surface more.", mistake: "upside-down", work: [`${num(R * 1000)} / ${by(h / 2)} = ${num((R * 1000) / (h / 2))}`] },
            ],
            typed: { unit: "parts in 1,000", hint: "Which layer keeps its length? How far from it is the surface?" },
            solution: [`The layer in the middle keeps its length. The surface is half the thickness away from it: y = ${num(h / 2)} mm.`, `On a circle, a layer farther out is longer by the ratio (R + y)/R. So its strain is y/R = ${num(h / 2)} / ${by(R * 1000)} = ${num(e / 1000)}.`, `That's ${parts(e)} in 1,000.`],
            sense: `${thing.includes("steel") || thing.includes("saw") ? `Good spring steel can take about 5 parts in 1,000 and still spring back. ${e > 4 ? "This is close to that." : "So it will be straight again afterward."}` : `Wood breaks at about 10 parts in 1,000. ${e > 3 ? "So bend it slowly." : "So it holds easily."}`}`,
            proof: () => { const turn = 0.3, inner = turn * R * 1000, outer = turn * (R * 1000 + h / 2); return ((outer - inner) / inner) * 1000; },
          };
        }
        const [thing, YI, lengths, masses] = wall ? r.pick([["A flag pole", 800, [1, 1.2, 1.5, 2], [2, 3, 4, 5]], ["A steel bar", 167, [0.5, 0.6, 0.8, 1], [1, 2, 3, 4]], ["A wooden beam", 60000, [1.5, 2, 2.5], [50, 60, 80]], ["The arm of a lamp", 90, [0.5, 0.6, 0.8], [1, 1.5, 2]]] as const) : r.pick([["A pine shelf", 1200, [0.8, 0.9, 1, 1.2], [15, 20, 25, 30]], ["A plank", 14000, [2, 2.5, 3], [50, 60, 70, 80]], ["A curtain rail", 300, [1, 1.5, 2], [3, 4, 5]], ["A steel girder", 4e6, [4, 5, 6, 8], [500, 800, 1000]]] as const), L = r.pick(lengths), m = r.pick(masses), W = m * g, sag = ((W * L ** 3) / (c * YI)) * 1000;
        if (sag < 0.3 || sag > 80 * L) return null;
        return {
          question: `${thing} ${wall ? `sticks ${num(L)} m out of a wall, with ${an(m)} kg weight at its end` : `lies on two supports ${num(L)} m apart, with ${an(m)} kg weight in the middle`}. It has Y I = ${num(YI)} N·m². How many millimeters does the weight sink?`,
          right: { value: sag, why: `W L³/(${c} Y I) = ${num(W)} × ${num(L ** 3)} / (${c} × ${num(YI)}) = ${num(sag / 1000)} m, or ${num(sag)} mm.` },
          wrong: [
            { value: (sag * c) / (wall ? 48 : 3), why: wall ? "The 48 belongs to a shelf on two supports. Held at only one end, it has to sag much more." : "The 3 belongs to a beam that sticks out of a wall. With two supports, it has to sag much less.", mistake: "neighbor-formula", work: [`${num(W)} × ${num(L ** 3)} / (${wall ? 48 : 3} × ${num(YI)}) = ${num((sag * c) / (wall ? 48 : 3) / 1000)} m`] },
            { value: sag / g, why: "You used the kilograms as the force. The Earth pulls on each one with 9.8 N.", mistake: "small-units", work: [`${m} × ${num(L ** 3)} / (${c} × ${num(YI)}) = ${num(sag / g / 1000)} m`] },
            { value: sag / L ** 2, why: "The length comes in as its cube: once for the lever arm, and twice because the bend adds up along the beam.", mistake: "grows-evenly", work: [`${num(W)} × ${num(L)} / (${c} × ${num(YI)}) = ${num(sag / L ** 2 / 1000)} m`] },
            { value: sag / 1000, why: "That's the sag in meters. In millimeters it's 1,000 times that number.", mistake: "small-units", work: [`${num(sag / 1000)} m`] },
          ],
          typed: { unit: "mm", hint: wall ? "It's held at one end, so use W L³/(3 Y I). Convert the kilograms to newtons first." : "It's on two supports, so use W L³/(48 Y I). Convert the kilograms to newtons first." },
          solution: [`The load is W = ${m} × 9.8 = ${num(W)} N.`, `${wall ? "It's held at one end" : "It's on two supports with the load in the middle"}, so the sag is W L³/(${c} Y I).`, `L³ = ${num(L)}³ = ${num(L ** 3)}. So ${num(W)} × ${num(L ** 3)} / (${c} × ${num(YI)}) = ${num(sag / 1000)} m = ${num(sag)} mm.`],
          sense: `That's ${num((sag / 10) / L, 2)}% of its length. ${sag / 10 / L > 1.5 ? "You'd see it right away." : sag / 10 / L > 0.3 ? "You can see it if you look along it." : "You'd hardly notice it."}`,
          proof: () => 1000 * (wall ? walkSag(W, L, YI) : shelfSag(W, L, YI)),
        };
      }
      if (level === 2) {
        const [thing, stuff, Y, widths, heights, lengths, masses] = wall ? r.pick([
          ["bar", "steel", 200, [8, 10, 12, 15, 20], [8, 10, 12, 15], [0.4, 0.5, 0.6, 0.8, 1], [0.5, 1, 2, 3, 5]],
          ["bar", "aluminum", 70, [15, 20, 25], [10, 12, 15], [0.4, 0.5, 0.6, 0.8], [0.5, 1, 2, 3]],
          ["beam", "pine", 10, [60, 80, 100], [80, 100, 120, 140], [1, 1.2, 1.5, 2], [20, 30, 50, 80]],
          ["ruler", "plastic", 3, [30, 40], [3, 4], [0.15, 0.2, 0.25], [0.02, 0.05, 0.1]],
        ] as const) : r.pick([
          ["shelf", "pine", 10, [200, 250, 300], [16, 18, 20, 22, 25], [0.8, 0.9, 1, 1.2], [10, 15, 20, 30, 40]],
          ["bench", "oak", 11, [300, 350, 400], [30, 35, 40, 45], [1.5, 1.8, 2], [60, 70, 80, 90]],
          ["plank", "spruce", 11, [250, 280, 300], [40, 45, 50], [2, 2.5, 3], [50, 60, 75, 80]],
          ["shelf", "glass", 70, [200, 250], [8, 10, 12], [0.6, 0.8, 0.9], [5, 8, 10]],
        ] as const), w = r.pick(widths), h = r.pick(heights), L = r.pick(lengths), m = r.pick(masses);
        const W = m * g, I = (w * h ** 3) / 12, YI = Y * I * 1e-3, sag = ((W * L ** 3) / (c * YI)) * 1000;
        if (sag < 0.4 || sag > 90 * L) return null;
        return {
          question: `${capital(an(stuff))} ${thing} is ${w} mm wide and ${h} mm thick. It ${wall ? `sticks ${num(L)} m out ${thing === "ruler" ? "over the edge of a table" : "of a wall"}, and ${an(`${num(m)} kg`)} weight hangs at its end` : `rests on two supports ${num(L)} m apart, with ${an(m)} kg weight in the middle`}. Y = ${Y} GPa. How many millimeters does the ${wall ? "end go down" : "middle sag"}?`,
          right: { value: sag, why: `I = ${num(I)} mm⁴, so Y I = ${num(YI)} N·m². Then W L³/(${c} Y I) = ${num(sag / 1000)} m, or ${num(sag)} mm.` },
          wrong: [
            { value: (sag * c) / (wall ? 48 : 3), why: wall ? "The 48 belongs to a shelf on two supports. Held at only one end, it has to sag much more." : "The 3 belongs to a beam that sticks out of a wall. With two supports, it has to sag much less.", mistake: "neighbor-formula", work: [`${num(W)} × ${num(L ** 3)} / (${wall ? 48 : 3} × ${num(YI)}) = ${num((sag * c) / (wall ? 48 : 3) / 1000)} m`] },
            { value: sag * (h / w) ** 2, why: `You cubed the width. The load bends it up and down, so the thickness of ${h} mm gets cubed and the width counts only once.`, mistake: "neighbor-formula", work: [`I = ${h} × ${w}³ / 12 = ${num((h * w ** 3) / 12)} mm⁴`] },
            { value: sag / g, why: "You used the kilograms as the force. The Earth pulls on each one with 9.8 N.", mistake: "small-units", work: [`${num(m)} × ${num(L ** 3)} / (${c} × ${num(YI)}) = ${num(sag / g / 1000)} m`] },
            { value: sag / L ** 2, why: "The length has to be cubed, but you counted it only once.", mistake: "grows-evenly", work: [`${num(W)} × ${num(L)} / (${c} × ${num(YI)}) = ${num(sag / L ** 2 / 1000)} m`] },
          ],
          typed: { unit: "mm", hint: `First I = w h³/12, then Y I, then W L³/(${c} Y I). 1 mm⁴ is 10⁻¹² m⁴.` },
          solution: [
            `The shape: I = w h³/12 = ${w} × ${h}³ / 12 = ${num(I)} mm⁴. One mm is 10⁻³ m, so one mm⁴ is 10⁻¹² m⁴, and I = ${num(I * 1e-12)} m⁴.`,
            `The stiffness: Y I = ${pa(Y)} × ${num(I * 1e-12)} = ${num(YI)} N·m².`,
            `The load: W = ${num(m)} × 9.8 = ${num(W)} N, and L³ = ${num(L)}³ = ${num(L ** 3)} m³.`,
            `${wall ? "Held at one end" : "On two supports with the load in the middle"}: W L³/(${c} Y I) = ${num(W)} × ${num(L ** 3)} / (${c} × ${num(YI)}) = ${num(sag / 1000)} m.`,
            `That's ${num(sag)} mm.`,
          ],
          sense: `That's ${num((sag / 10) / L, 2)}% of its length. ${sag / 10 / L > 1.5 ? "You'd see it right away." : sag / 10 / L > 0.3 ? "You can see it if you look along it." : "You'd hardly notice it."}`,
          proof: () => 1000 * (wall ? walkSag(W, L, Y * 1e9 * strips(w, h) * 1e-12) : shelfSag(W, L, Y * 1e9 * strips(w, h) * 1e-12)),
        };
      }
      const kind = r.int(0, 3);
      if (kind === 0) {
        const w = r.pick([10, 12, 15, 20]), t = r.pick([1, 1.5, 2]), h = r.pick([12, 16, 20, 24, 30]), b = r.pick([0.8, 1]), A = 2 * w * t + h * b, inner = (b * h ** 3) / 12, y = (h + t) / 2, plate = w * t * y * y + (w * t ** 3) / 12, I = inner + 2 * plate, solid = (A * A) / 12, v = I / solid, side = Math.sqrt(A);
        if (h < w) return null;
        return {
          question: `An I beam has two steel plates, each ${w} cm wide and ${t} cm thick, joined by a wall ${h} cm high and ${b} cm thick. Its cross section is ${num(A)} cm². A solid square bar of the same weight would be ${num(side)} cm on each side. How many times as stiff against bending is the I beam?`,
          right: { value: v, why: `The plates give 2 × ${num(plate)} and the wall gives ${num(inner)}, which makes ${num(I)} cm⁴. The bar has ${num(solid)} cm⁴.` },
          wrong: [
            { value: 1, why: "It's true that it's the same amount of steel. But in the I beam most of it is far from the middle, and each bit counts by the square of its distance.", mistake: "amount-not-place", work: ["Same steel, same stiffness"] },
            { value: (inner + plate) / solid, why: "You counted only one plate. When the beam bends, one plate is squeezed as much as the other is stretched, and both resist.", mistake: "one-part-only", work: [`${num(plate)} + ${num(inner)} = ${num(inner + plate)} cm⁴`] },
            { value: (w * (h + 2 * t) ** 3) / 12 / solid, why: "That's a full block as big as the whole beam. There's no steel on either side of the wall, so you have to leave that out.", mistake: "one-part-only", work: [`${w} × ${num(h + 2 * t)}³ / 12 = ${num((w * (h + 2 * t) ** 3) / 12)} cm⁴`] },
          ],
          typed: { unit: "times", hint: "Take the beam apart into two plates, each at a distance from the middle, and one wall. For a plate, I is about area × distance²." },
          solution: [
            `The wall is a plain bar: ${b} × ${h}³ / 12 = ${num(inner)} cm⁴.`,
            `Each plate has ${w} × ${t} = ${num(w * t)} cm². Its middle is ${num(h / 2)} + ${num(t / 2)} = ${num(y)} cm from the middle of the beam.`,
            `Area × distance² = ${num(w * t)} × ${num(y * y)} = ${num(w * t * y * y)} cm⁴. If you include the thickness of the plate exactly, it's ${num(plate, 4)}.`,
            `Two plates and the wall: 2 × ${num(plate, 4)} + ${num(inner)} ${equals([2 * plate, inner], I)} ${num(I)} cm⁴.`,
            `For the square bar, I is side⁴/12, and side² is the area: ${num(A)}² / 12 = ${num(solid)} cm⁴. The ratio is ${num(v)}.`,
          ],
          sense: `The wall has ${num((100 * h * b) / A, 2)}% of the steel but gives only ${num((100 * inner) / I, 2)}% of the stiffness. The plates do the work.`,
          proof: () => { const half = h / 2; return (2 * (area((q) => b * q * q, 0, half, 1000) + area((q) => w * q * q, half, half + t, 1000))) / strips(side, side); },
        };
      }
      if (kind === 1) {
        const n = r.pick([2, 3, 4, 5]), loose = r.pick([8, 12, 16, 18, 20, 24, 36, 40]), toGlue = r.chance(0.6), glued = loose / n ** 2, [one, thing] = r.pick([["boards", "a footbridge"], ["thin planks", "a skateboard ramp"], ["strips of plywood", "the seat of a chair"], ["wooden slats", "a garden bench"]] as const);
        const given = toGlue ? loose : glued, v = toGlue ? glued : loose, up = (x: number) => (toGlue ? given / x : given * x);
        return {
          question: toGlue ? `${["Two", "Three", "Four", "Five"][n - 2]} identical ${one} are stacked as ${thing}. They're smooth and can slide. Under a load they sag ${loose} mm. ${who} glues them firmly together. How many millimeters do they sag now under the same load?` : `To make ${thing}, ${n} identical ${one} were glued on top of each other. Under a load they sag ${num(glued)} mm. After some years the glue gives out, and they slide freely. How many millimeters do they sag now under the same load?`,
          right: { value: v, why: `Loose, they're ${n} times as stiff as one, and glued, ${n}³ = ${n ** 3} times. So the glue makes a factor of ${n * n}, and ${num(given)} ${toGlue ? "/" : "×"} ${n * n} = ${num(v)} mm.` },
          wrong: [
            { value: given, why: "The wood is the same. But when it's glued together, the outer layers are far from the one shared neutral layer, so they're stretched much more.", mistake: "amount-not-place", work: [`Same wood, same sag: ${num(given)} mm`] },
            { value: up(n ** 3), why: `${n ** 3} is how much stiffer they are than one single piece. But even loose, each one carries its share, and that makes them ${n} times as stiff as one.`, mistake: "one-part-only", work: [`${num(given)} ${toGlue ? "/" : "×"} ${n}³ = ${num(up(n ** 3))} mm`] },
            { value: up(n), why: `The thickness counts three times. Loose boards already have one of those factors, so the glue adds two, not one.`, mistake: "grows-evenly", work: [`${num(given)} ${toGlue ? "/" : "×"} ${n} = ${num(up(n))} mm`] },
          ],
          typed: { unit: "mm", hint: `Compare both with one single piece. How stiff are ${n} loose ones, and how stiff is one that's ${n} times as thick?` },
          solution: [`Loose: they slide, so each one bends around its own neutral layer. ${n} of them share the load, which is ${n} times as stiff as one.`, `Glued: they act as one board, ${n} times as thick. That's ${n}³ = ${n ** 3} times as stiff as one.`, `So the glue makes them ${n ** 3} / ${n} = ${n * n} times as stiff.`, `The sag ${toGlue ? "shrinks" : "grows"} by that factor: ${num(given)} ${toGlue ? "/" : "×"} ${n * n} = ${num(v)} mm.`],
          sense: "Plywood and glued beams depend on this. A thick book shows it too: it's easy to bend as long as the pages can slide.",
          proof: () => (given * (toGlue ? n * strips(1, 1) : strips(1, n))) / (toGlue ? strips(1, n) : n * strips(1, 1)),
        };
      }
      if (kind === 2) {
        const [thing, stuff, limit, widths, heights, lengths, masses] = r.pick([["beam", "pine", 40, [60, 80, 100], [80, 100, 120], [1, 1.5, 2], [40, 60, 80, 100]], ["bar", "steel", 250, [20, 25, 30], [20, 25, 30], [0.4, 0.5, 0.6, 0.8], [15, 20, 30, 40]], ["bar", "oak", 60, [40, 50, 60], [40, 50, 60], [0.8, 1, 1.2], [30, 40, 50]], ["bracket", "aluminum", 150, [30, 40], [15, 20, 25], [0.2, 0.25, 0.3], [20, 30, 40]]] as const), w = r.pick(widths), h = r.pick(heights), L = r.pick(lengths), m = r.pick(masses), W = m * g, M = W * L, stress = (6 * M * 1000) / (w * h * h);
        if (stress > limit * 1.3 || stress < limit * 0.1) return null;
        return {
          question: `${capital(an(stuff))} ${thing}, ${w} mm wide and ${h} mm high, sticks ${num(L)} m out of a wall, with ${an(m)} kg weight hanging at its end. How large is the stress at its upper surface close to the wall, in N on each square millimeter?`,
          right: { value: stress, why: `The bending torque there is W L = ${num(M)} N·m, and the stress is torque × (h/2) / I = ${num(stress)} N on each mm².` },
          wrong: [
            { value: W / (w * h), why: "You spread the weight over the cross section, as in a wire that's pulled. Here the weight has a long lever arm, and that makes the pull at the surface far larger.", mistake: "neighbor-formula", work: [`${num(W)} / (${w} × ${h}) = ${num(W / (w * h))}`] },
            { value: stress / 4, why: "You used the torque in the middle of a shelf on two supports, W L/4. A beam in a wall has the whole W L there.", mistake: "neighbor-formula", work: [`${num(W)} × ${num(L)} / 4 = ${num(M / 4)} N·m`] },
            { value: stress / g, why: "You used the kilograms as the force. The Earth pulls on each one with 9.8 N.", mistake: "small-units", work: [`${m} × ${num(L)} in place of ${num(W)} × ${num(L)}`] },
          ],
          typed: { unit: "N/mm²", hint: "Find the bending torque at the wall first. From torque = Y I/R you get 1/R, and the stress at the height y is Y y/R." },
          solution: [
            `At the wall the weight has its longest lever arm: torque = W L = ${num(W)} × ${num(L)} = ${num(M)} N·m = ${num(M * 1000)} N·mm.`,
            "We need two rules from the lesson: torque = Y I/R, and stress = Y y/R. Divide the second by the first, and Y and R drop out: stress = torque × y / I.",
            `I = ${w} × ${h}³ / 12 = ${num((w * h ** 3) / 12, 4)} mm⁴, and the surface is y = ${num(h / 2)} mm from the neutral layer.`,
            `Stress = ${num(M * 1000)} × ${num(h / 2)} / ${by((w * h ** 3) / 12, 4)} = ${num(stress)} N on each mm².`,
          ],
          sense: `${capital(stuff)} ${stuff === "pine" || stuff === "oak" ? "breaks" : "stays bent"} at roughly ${limit} N/mm². ${stress > limit ? "So this won't hold." : stress > limit * 0.6 ? "That's too close for comfort." : "So there's some room to spare."}`,
          // Another way: add up what all layers pull, with a stress that grows evenly outward, and ask for which size they hold the weight.
          proof: () => solve((s) => 2 * area((q) => ((s * q) / (h / 2)) * w * q, 0, h / 2, 1000) - M * 1000, 0, 5000),
        };
      }
      const [thing, Y, widths, heights, lengths] = r.pick([["steel ruler", 200, [20, 25, 30], [0.8, 1, 1.2, 1.5], [0.3, 0.4, 0.5, 0.6]], ["wooden slat", 10, [30, 40, 50], [5, 6, 8, 10], [0.8, 1.2, 1.5, 2]], ["aluminum strip", 70, [20, 30, 40], [2, 3, 4], [0.5, 0.6, 0.8, 1.2]], ["plastic ruler", 3, [30, 40], [2, 2.5, 3], [0.2, 0.3, 0.4]]] as const), w = r.pick(widths), h = r.pick(heights), L = r.pick(lengths), held = r.chance(0.4), I = (w * h ** 3) / 12, YI = Y * I * 1e-3, F = ((Math.PI ** 2 * YI) / L ** 2) * (held ? 4 : 1);
      if (F < 5 || F > 2500) return null;
      return {
        question: `${capital(an(thing))} is ${num(L)} m long, ${w} mm wide and ${h} mm thick, with Y = ${Y} GPa. It's pushed at its two ends, which are free to tilt.${held ? " A clip holds it exactly in the middle, so it can't move sideways there." : ""} At how many newtons does it buckle?`,
        right: { value: F, why: `It bends in its thin direction, so I = ${num(I)} mm⁴ and Y I = ${num(YI)} N·m². ${held ? "Held in the middle, each half has to buckle on its own, so L is half the length." : ""} π² Y I/L² gives ${num(F)} N.`.replace("  ", " ") },
        wrong: [
          { value: F * (w / h) ** 2, why: `You used the width as the height, which would be bending on edge. It buckles in the easy direction, where only the ${h} mm thickness has to bend.`, mistake: "neighbor-formula", work: [`I = ${h} × ${w}³ / 12 = ${num((h * w ** 3) / 12)} mm⁴`] },
          held ? { value: F / 4, why: "That's without the clip. With the clip, it has to buckle in two half waves, each only half as long, and that takes four times the force.", mistake: "one-part-only", work: [`π² × ${num(YI)} / ${by(L)}² = ${num(F / 4)} N`] } : { value: F / Math.PI ** 2, why: "The π² is missing. It comes from the half wave that has to fit between the two ends.", mistake: "one-part-only", work: [`${num(YI)} / ${by(L)}² = ${num(F / Math.PI ** 2)} N`] },
          { value: F * L, why: "The length counts as its square.", mistake: "grows-evenly", work: [`${held ? "4 × " : ""}π² × ${num(YI)} / ${by(L)} = ${num(F * L)}`] },
        ],
        typed: { unit: "N", hint: `F = π² Y I/L². ${held ? "But what length has to fit a half wave now? " : ""}And in which direction does it bend?` },
        solution: [
          `It buckles where it's softest, in its thin direction. So h = ${h} mm and w = ${w} mm: I = ${w} × ${h}³ / 12 = ${num(I)} mm⁴ = ${num(I * 1e-12)} m⁴.`,
          `Y I = ${pa(Y)} × ${num(I * 1e-12)} = ${num(YI)} N·m².`,
          held ? `The middle can't move sideways, so a half wave has to fit into each half, ${num(L / 2)} m.` : `Exactly one half wave has to fit between the two ends, over the whole ${num(L)} m.`,
          `F = π² Y I/L² = 9.87 × ${num(YI)} / ${by(held ? L / 2 : L)}² = ${num(F)} N.`,
        ],
        sense: `That's like the weight of ${num(F / g, 2)} kg. ${held ? "With one small clip in the middle, it can carry four times as much." : "The strength of the material doesn't come in at all, only its stiffness."}`,
        proof: () => bowForce(Y * 1e9 * strips(w, h) * 1e-12, held ? L / 2 : L),
      };
    },
  },
  {
    id: "sudden-bow", name: "Why a column buckles all at once", concept: true,
    spot: "A ruler, a pole or a column is pushed at its ends and bows out. The question asks why it happens so suddenly, what sets the limit, or what the bent ruler has to do with a pendulum.",
    teach: [
      "There's a contest in a bowed ruler. Your push tries to bend it more, and its lever arm is the bow itself, so a bow twice as large gives twice the torque. The ruler tries to straighten out, and twice the bend gives twice the torque back. So both sides grow in step.",
      "That means whoever is ahead at a bow of a tenth of a millimeter is still ahead at ten millimeters. If the push is a little too weak, every bow springs back. If it's a little too strong, every bow grows. That's why there's a sharp limit, and why it doesn't depend on the size of the bow.",
      "For a large bow you need the exact equation, and it's the same as for a pendulum. Walk along the ruler as if time were passing. The slant of the ruler does what the angle of the pendulum does, and your push plays the part of gravity. Your hands are the two moments when the pendulum turns around, so from hand to hand is half a swing.",
      "Now use what you know about pendulums. Small swings all take the same time, and that's the sharp limit. Wide swings take a little longer, so a wide bow needs a somewhat larger push, and each push beyond the limit has its own bow.",
    ],
    see: {
      demo: { plot: "buckle" },
      guess: "The ruler is 40 cm long and 1 mm thick. Follow the curve from the left. Where does it leave zero, and how? Then guess: if you push only 2% harder than that, is the bow a millimeter, or several centimeters?",
      saw: "Up to about 26 N there's no bow at all. Then the curve shoots up, and with 2% more push the bow is already 5 cm. Shorten the ruler to 30 cm, and the limit moves up to 46 N, but the curve still shoots up the same way.",
    },
    plan: [
      "Imagine a tiny bow. Which torque is larger, the one from the push or the one from the material?",
      "If the push is ahead, the bow keeps growing. If it's behind, the bow springs back. The size of the tiny bow doesn't matter.",
      "The limit is F = π² Y I/L². Look at what's in it: stiffness, shape and length, but not strength.",
      "For a large bow, translate into a pendulum: distance is time, slant is angle, push is gravity, and the whole ruler is half a swing.",
    ],
    say: {
      ask: "A column carries 9 tons with no sign of trouble, and at 10 tons it folds up. Why was there no warning?",
      points: ["Below the limit every small bow springs back", "The torque of the load and the torque of the column both grow in step with the bow", "So one limit holds for all small bows", "Just above it, the bow grows by itself, and it grows a lot"],
      model: "As long as the load is below the limit, the column wins. If you push it aside a little, it springs back straight, so you don't see anything. When it bows, the load gets a longer lever arm and the column springs back harder, both in the same proportion. So a load that wins against a tiny bow also wins against a larger one. Just above the limit, the bow grows by itself until something gives.",
    },
    step: "What is missing in Euler's rule",
    before: { lesson: "harmonic-oscillator", what: "why the time of a small swing doesn't depend on its size, and why the answer is a sine wave" },
    make: fromCases({
      1: [
        (r) => {
          const [thing, where] = r.pick([["a thin plastic ruler", "between two hands"], ["a long dry noodle", "between two fingers"], ["a thin wooden stick", "between the floor and one palm"], ["a long drinking straw", "between the table and one finger"]] as const), who = r.pick(PEOPLE);
          return {
            question: `${who} holds ${thing} ${where} and slowly pushes harder and harder on its ends. For a while nothing seems to happen. Then it suddenly bows out. Why just then?`,
            right: ["The push with its lever arm now beats the stiffness", "Both torques grow with the bow. Beyond the limit the push wins at every small bow, so the bow grows by itself."],
            wrong: [["The material got tired of being pushed", "Let go, and it's straight again. Push again, and it bows at the same force.", "needs-a-flaw"], ["The hand slipped a little to one side", "That may decide which side it goes to, but the limit is the same for perfectly steady hands.", "needs-a-flaw"], ["At this push the material reaches its breaking strength", "It only bent, it didn't break. Strength doesn't come into the limit at all.", "stiff-is-strong"]],
            solution: ["Imagine it has a tiny bow. Now the push has a lever arm and bends it further.", "The material springs back against the bend. Below the limit it's the stronger one, and the bow disappears.", "Above the limit the push is the stronger one. The bow grows, and the lever arm grows with it, so nothing stops it."],
            sense: "The same thing happens on the first try and on the hundredth.",
            because: "You can work out the limit beforehand from length, shape and stiffness alone, and it comes out the same for a flawless piece.",
          };
        },
        (r) => {
          const F = r.pick([12, 20, 26, 40]), a = r.pick([1, 2, 3]), k = r.pick([2, 3, 4]), fold = k === 2 ? "twice" : `${k} times`;
          return {
            question: `A steel ruler starts to bow out when it's pushed with ${F} N. At exactly this force it stays in a small bow of ${a} mm. What force would hold it in a small bow of ${a * k} mm?`,
            right: [`${F} N`, `The lever arm is ${fold} as long, and the ruler springs back ${fold} as hard, so the two still balance.`],
            wrong: [[`${F * k} N`, `The ruler does spring back ${fold} as hard. But the push also has a lever arm ${fold} as long, so it doesn't need to grow.`, "one-part-only", [`${F} × ${k} = ${F * k} N`]], [`${num(F / k)} N`, `The longer lever arm would allow that if the ruler didn't also spring back ${fold} as hard.`, "one-part-only", [`${F} / ${k} = ${num(F / k)} N`]]],
            solution: [`The torque of the push is force × bow. With ${fold} the bow, it's ${fold} as large.`, `The ruler is bent ${fold} as sharply, so its torque is ${fold} as large too.`, "Both sides of the balance grew by the same factor, so the force stays the same."],
            sense: "This is true for small bows. For very large ones, the push has to grow a little.",
            because: "In F = π² Y I/L² there's no letter for the size of the bow.",
          };
        },
        (r) => {
          const [thing, load] = r.pick([["a thin wire", "a flower pot"], ["a long thin chain", "a lamp"], ["a strip of paper", "a clothespin"], ["a thread", "a coin"]] as const);
          return {
            question: `${capital(load)} hangs on ${thing}, and nothing buckles, no matter how long it is. Put the same load on top of a rod that thin, and it bows out right away. Why does pulling never make things buckle?`,
            right: ["Because a pull straightens out any small bow", "The pull has a lever arm at the bow too, but it brings the bow back toward the straight line. A push drives it farther out."],
            wrong: [["Because materials are stronger when they're pulled", "Many aren't. And strength isn't the point, because buckling comes long before anything breaks.", "stiff-is-strong"], ["Because a pull doesn't act on the middle part", "It does. Every point has to hold the whole pull, just as with a push.", "one-part-only"]],
            solution: ["Imagine a small bow to one side.", "Pull on the ends, and the pull tries to bring everything into one line, so the bow gets smaller.", "Push on the ends, and the push moves the bow farther out. Only then can a small bow grow."],
            sense: "That's why the masts of ships are held by thin ropes that pull, and never by thin rods that push.",
            because: "If you reverse the force, the equation loses its minus sign, and then no wave can fit between the two ends.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), [stuff, long, short] = r.pick([["wood", "a broomstick 1.5 m long", "a piece of it 10 cm long"], ["steel", "a knitting needle 35 cm long", "a piece of it 2 cm long"], ["bamboo", "a pole 3 m long", "a piece of it 20 cm long"], ["plastic", "a drinking straw 20 cm long", "a piece of it 2 cm long"]] as const);
          return {
            question: `${who} has ${long}, made of ${stuff}, and cuts off ${short}. Both are set upright and pressed from above with more and more force. What happens?`,
            right: ["The long one bows out early, but the short one holds far more", "The limit goes as one over the square of the length. The short piece gets crushed before it ever bows."],
            wrong: [["Both fail at the same load, because they have the same thickness", "That would be right for being crushed. But for bowing out the length counts, and it counts twice.", "amount-not-place"], ["The long one holds more, because it has more material", "More length doesn't help, because a longer piece is bent more gently and springs back less.", "amount-not-place"]],
            solution: ["Two things can happen: the material gets crushed, or the piece bows out to the side.", "Being crushed depends on the cross section, which is the same for both.", "Bowing out depends on 1/L². For the long one this limit is low, so it bows. For the short one it's so high that it never gets there."],
            sense: "You've seen this with a broken stick: the short stump is hard to bend.",
            because: "In a long piece the half wave is wide and gentle, so it takes hardly any bending, while in a short one the same bow would be a sharp bend.",
          };
        },
      ],
      2: [
        (r) => {
          const what = r.pick(["A thin steel column in a hall", "The long push rod of a machine", "A slim steel leg of a stage", "The strut of a small crane"]), k = r.pick([2, 3, 4]);
          return {
            question: `${what} would buckle under the load. An engineer replaces it with one of the same size, made of a much better steel that's ${k} times as strong but has the same Y. What does this gain?`,
            right: ["Nothing. It buckles at the same load", "F = π² Y I/L² contains only the stiffness Y, the shape and the length. Strength isn't in it."],
            wrong: [[`It now carries ${k} times as much before it buckles`, "Strength tells you when the steel tears or stays bent. Buckling comes long before that.", "stiff-is-strong"], ["It carries a little more, but not much", "Not even a little more. The steel gives just as easily as before, and that's what counts.", "stiff-is-strong"]],
            solution: ["What decides when it buckles? The torque with which the column springs back when it's bent a little.", "That torque is Y I/R. The better steel has the same Y, and since the size is the same, I is the same too.", "So the limit hasn't moved. What would help is more thickness, a tube, or a support in the middle."],
            sense: "All steels, cheap or excellent, have nearly the same Y of 200 GPa.",
            because: "When it buckles, the steel is only slightly squeezed, far below what even the cheap kind can take, so its strength is never tested.",
          };
        },
        (r) => {
          const [thing, clip] = r.pick([["a long thin column", "ties its middle to the wall with a thin wire on each side"], ["a tall tent pole", "ties its middle with four light cords"], ["the slim mast of a boat", "fixes thin ropes at half its height"], ["a tall garden stake", "holds its middle with a ring on the fence"]] as const), who = r.pick(PEOPLE);
          return {
            question: `${capital(thing)} is about to buckle. ${who} ${clip}, so that it can't move sideways there. How much more can it carry now, and why?`,
            right: ["Four times as much, because now it has to buckle in two half waves", "Each half wave is only half as long. The length gets squared, so the limit is four times as high."],
            wrong: [["Twice as much, because each half carries half the load", "Each half still carries the whole load, because one stands on top of the other. And the length counts twice.", "load-by-feel"], ["The same as before, because supports that thin can't carry any weight", "It's true that they carry nothing. But they keep the bow from starting, and that's all it takes.", "one-part-only"]],
            solution: ["Without a support, one half wave fits between the two ends.", "Now the middle has to stay in line. So the longest wave that fits has one half wave in each half, one to the left and one to the right.", "Each one is L/2 long, and 1/(L/2)² is 4/L². So the limit is four times as high."],
            sense: "The support hardly feels any force. It only has to stop a bow from getting started.",
            because: "Each half is now a column of its own, half as long, and a column half as long holds four times the load.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), F = r.pick([20, 25, 30, 50]), less = F - r.pick([1, 2]);
          return {
            question: `A ruler buckles at ${F} N. ${who} pushes on it with only ${less} N, while a friend pushes its middle 1 cm to the side with a finger and then lets go. What does the ruler do?`,
            right: ["It springs back and is straight again", "Below the limit the ruler beats the push at every small bow, so it comes back from each of them."],
            wrong: [["It stays bowed by 1 cm", "It would stay only at exactly the limit. A little below it, the ruler wins.", "one-part-only"], ["It keeps bowing out farther, because the first step has been made for it", "The lever arm of the push has grown, but the ruler springs back harder too, and it was already ahead.", "one-part-only"]],
            solution: [`Compare the two torques at a bow of 1 cm. The push has ${less} N × 1 cm.`, `It would take ${F} N to hold this bow, so the ruler springs back harder than the push can hold.`, "The bow gets smaller. At every smaller bow the comparison comes out the same way, so it ends up straight."],
            sense: "It comes back slowly, though, because the push is only a little too weak. Just below the limit, a column feels strangely soft from the side.",
            because: "If it stayed, there would have to be a balance at this push, and the equation allows a balance with a bow only at the limit or above it.",
          };
        },
        (r) => {
          const [ruler, wide, thin] = r.pick([["A plastic ruler", "30 mm", "2 mm"], ["A steel band", "25 mm", "1 mm"], ["A wooden slat", "50 mm", "6 mm"], ["A strip of plywood", "80 mm", "4 mm"]] as const);
          return {
            question: `${ruler} is ${wide} wide and ${thin} thick. When it's pushed at its ends, which way does it bow out?`,
            right: [`In its thin direction, so that only ${thin} has to bend`, "That's where it's softest. In I = w h³/12, h is then the thin size, and this gives the smallest limit."],
            wrong: [[`In its wide direction, so that the full ${wide} has to bend`, "That's the stiffest direction. Try to bend a ruler on edge, and you'll find you can't.", "neighbor-formula"], ["In any direction, purely by chance", "Chance decides between left and right, but never between the thin direction and the wide one.", "needs-a-flaw"]],
            solution: ["Every direction has its own limit, π² Y I/L², with its own I.", `Bent in the thin direction, h is ${thin} and I is small. Bent in the wide direction, h is ${wide} and I is far larger.`, "As the push grows, it reaches the smallest limit first. So the ruler always goes the easy way."],
            sense: "That's why columns are often round or square tubes, which have no easy way to go.",
            because: "Once it has bowed out the easy way, the push can't grow enough to reach the other limit.",
          };
        },
        (r) => {
          const [ask, right, why, wrongA, whyA, wrongB, whyB] = r.pick([
            ["What in the pendulum's swing matches the two hands that hold the ruler?", "The two moments when it turns around", "At the hands the ruler isn't bent, so its slant isn't changing there. A pendulum's angle stops changing for a moment where it turns around.", "The two times it passes its lowest point", "At the lowest point the angle changes fastest. In the ruler, that's where the bend is sharpest, in the middle.", "The point it hangs from and the weight", "Those are places in the pendulum. Distance along the ruler matches time, so the hands have to be moments."],
            ["What in the pendulum's swing matches the middle of the ruler, where it's bent most?", "The moment when it passes its lowest point", "The angle changes fastest at the lowest point. In the ruler, the slant changes fastest where the bend is sharpest.", "The moment when it turns around", "There the angle stops changing for a moment. In the ruler, that's a place with no bend, at the hands.", "The middle of its string", "That's a place in the pendulum. Distance along the ruler matches time, so the middle has to be a moment."],
            ["What in the pendulum matches the push of your hands on the ruler?", "Gravity", "The push is in the equation where gravity would be: F/(Y I) instead of g/length.", "The shove that starts it swinging", "The shove decides how wide it swings. That matches the slant of the ruler at the hands.", "The weight at the end of the string", "The mass drops out of the pendulum equation, so nothing in the ruler matches it."],
            ["What in the pendulum matches the slant of the ruler at your hands?", "The angle at which it turns around", "The slant is largest at the hands, and so it matches the largest angle of the swing.", "How long a swing takes", "That time matches the length of the ruler from hand to hand.", "How strongly gravity pulls", "That matches the push."],
          ] as const);
          return {
            question: `As you walk along a bent ruler, its slant follows the same equation as the angle of a pendulum as time goes by. ${ask}`,
            right: [right, why], wrong: [[wrongA, whyA, "twins-mixed"], [wrongB, whyB, "twins-mixed"]],
            solution: ["Write down the pairs: distance along the ruler and time, slant and angle, push and gravity, Y I and the length of the pendulum.", "The bend of the ruler is how fast the slant changes with distance, so it matches how fast the angle changes with time.", why],
            sense: "Equations of the same form have solutions of the same form, so you learn two things for the price of one.",
            because: "Graph the angle of a pendulum against time and the slant of the ruler against distance: over half a swing, both curves go from the largest value through zero to the smallest.",
          };
        },
      ],
      3: [
        (r) => {
          const [change, right, why, wrongA, whyA, wrongB, whyB, step] = r.pick([
            ["You take a longer ruler of the same kind and push it with the same force as before", "It swings wider", "Gravity is the same, but now the half swing has more time to fill, and only a wide swing takes longer.", "It becomes a longer pendulum", "The length of the ruler matches time, not the length of the pendulum.", "It swings just as wide, only more slowly", "Gravity sets how long a swing of a given width takes, and the push hasn't changed.", "The distance from hand to hand is longer, so the half swing takes more time."],
            ["You cut a piece off the ruler and push it with the same force, still beyond its limit", "It doesn't swing as wide", "The half swing has to be over sooner, and gravity is the same. A smaller swing takes less time.", "It becomes a shorter pendulum", "The length of the ruler matches time, not the length of the pendulum.", "It swings wider, because the short ruler is pushed harder for its size", "It's the other way around. A shorter ruler has a higher limit, so the same push isn't as far beyond it.", "The distance from hand to hand is shorter, so the half swing has less time."],
            ["You keep the ruler and your hands as they are but push a little harder", "It swings wider", "Stronger gravity would make a swing of the same width end too soon. Only a wider one still fills the time.", "It becomes a longer pendulum", "The length of the pendulum matches Y I, and the ruler is the same.", "It swings as wide as before, only faster", "Then half a swing would be over before the end of the ruler. But it has to turn around exactly at your hands.", "The push has grown, which means stronger gravity. The half swing takes the same time, because the ruler is as long as before."],
            ["You take a stiffer ruler of the same length and push it with the same force, still beyond its limit", "It becomes a longer pendulum and doesn't swing as wide", "A larger Y I is a longer pendulum, which is slower. To finish in the same time, the swing has to be smaller.", "It swings wider, because the ruler resists more", "A stiffer ruler has a higher limit, so the same push isn't as far beyond it, and the bow is smaller.", "Nothing changes, because the push is the same", "The push is only one of the partners. Y I is another, and it has changed.", "The equation has F/(Y I) where the pendulum has g/length. A larger Y I is a longer pendulum."],
          ] as const);
          return {
            question: `A ruler has been pushed beyond its limit and has bowed out. Think of the pendulum that goes with it. ${change}. What changes in the pendulum?`,
            right: [right, why], wrong: [[wrongA, whyA, "twins-mixed"], [wrongB, whyB, "twins-mixed"]],
            solution: ["The partners: distance along the ruler and time, push and gravity, Y I and the length of the pendulum. The whole ruler is half a swing.", step, why],
            sense: "Wide swings take longer than small ones, and that one fact explains the whole curve beyond the limit.",
            because: "The slant at your hands depends only on the push divided by its limit, and that ratio has changed in exactly this direction.",
          };
        },
        (r) => {
          const thing = r.pick(["a steel ruler", "a thin aluminum strip", "a long plastic ruler", "a fiberglass rod", "a thin brass band"]);
          return {
            question: `Push ${thing}, half a meter long, only 2% beyond its limit, and it already bows out by several centimeters. How does the pendulum explain why such a small change does so much?`,
            right: ["To take just a little longer, a swing has to get much wider", "To fill the ruler with slightly stronger gravity, the half swing has to be slowed down a little. Small swings all take the same time, so it has to be quite wide."],
            wrong: [["A little more gravity makes a pendulum swing very much faster", "It goes as the square root, so 2% more gravity makes it only 1% faster. It's the width that has to change a lot.", "twins-mixed"], ["The pendulum breaks its string, just as the ruler is about to break", "Nothing breaks here. The ruler springs back when you let go.", "needs-a-flaw"]],
            solution: ["The push is gravity. A little more of it makes every swing a little faster, but half a swing still has to last for the whole ruler.", "So it has to be a swing that takes a little longer, and that means a wider one.", "How much wider? Up to about 20 degrees the time hardly changes at all. So for even 1% more time, the swing has to be more than 20 degrees wide to each side.", "A ruler that leaves your hands at more than 20 degrees bows out a long way."],
            sense: "Pendulum clocks work for the same reason: if the pendulum swings a little more or a little less, it keeps nearly the same time.",
            because: "In a swing of width θ, the extra time goes as the square of θ, so the width goes as the square root of the extra push, and square roots rise very steeply at the start.",
          };
        },
        (r) => {
          const what = r.pick(["The ruler has gone up and down once, like the letter S", "The ruler bows to the left in its lower half and to the right in its upper half", "The middle of the ruler has stayed on the line between the hands, with a bow on either side of it"]);
          return {
            question: `A clip in the middle forces a ruler to buckle in two half waves. ${what}. How much of a swing does the matching pendulum make from hand to hand?`,
            right: ["One full swing, there and back", "Each half wave is half a swing, so two of them bring the pendulum back to where it started."],
            wrong: [["Half a swing, as always", "Half a swing is one single bow. Here there are two, one to each side.", "twins-mixed"], ["Two full swings, one for each bow", "One bow is only half a swing: from one turning point to the other.", "twins-mixed"]],
            solution: ["The partners: distance along the ruler is time, and at the hands the pendulum turns around.", "One bow, from the line back to the line, takes the slant from its largest value to its smallest. That's half a swing.", "The second bow takes it back again, which makes a full swing.", "The same ruler has to hold twice as much of the motion, so the pendulum has to be twice as fast. That takes four times the gravity, which means four times the push."],
            sense: "Four times the push is exactly what Euler's rule gives for a ruler that's held in the middle.",
            because: "At both hands the ruler now leans the same way, and a pendulum is back at the same angle, about to swing the same way, only after a full swing.",
          };
        },
        (r) => {
          const thing = r.pick(["A thin steel strip", "A flexible plastic ruler", "A strip of spring steel"]);
          return {
            question: `${thing} is bent farther and farther until its two ends touch and it has the shape of a drop. How does the matching pendulum swing?`,
            right: ["Very wide, to well above the point it hangs from", "At the ends, the ruler points more than 90 degrees away from the line you push along. So the pendulum rises above the horizontal before it turns around."],
            wrong: [["In very small swings, because the ends are so close together", "Nothing in the pendulum matches the distance between the hands. What counts is the slant at the hands, and that's huge.", "twins-mixed"], ["It goes over the top and around and around", "That would be a ruler that curls the same way all along, bent everywhere. Here the bend is zero at both ends.", "twins-mixed"]],
            solution: ["The slant of the ruler at the hands is the largest angle of the swing.", "Before it bows, the slant is zero. When the ruler is bent about as far as a half circle, its ends are at 90 degrees to the line between them.", "To bring the ends together it has to turn beyond that. So the pendulum swings to more than 90 degrees, well above the horizontal.", "If you work it out exactly, it's about 131 degrees."],
            sense: "A real pendulum on a string couldn't do this, because the string would go slack. Think of a light, stiff rod.",
            because: "Bend a strip of paper until its ends meet, and look at how the ends point: they lean back over the loop.",
          };
        },
        (r) => {
          const [building, sign] = r.pick([["the roof of a sports hall under heavy snow", "sag more and more"], ["the scaffolding of a tall house", "creak and lean"], ["the boom of a crane with a heavy load", "bend visibly"], ["the legs of a water tower while it's being filled", "bend a little more with each ton"]] as const);
          return {
            question: `An inspector looks at ${building}. Some of the parts are long and thin and are pushed at their ends. \"I don't see any bow at all, so we're far from the limit,\" says a helper. Why is that a dangerous conclusion?`,
            right: ["Because up to the limit, a straight part shows no bow at all", "Small bows spring back as long as the push is below the limit. So a straight column tells you nothing about how close you are."],
            wrong: [[`It's a good conclusion, because the parts would ${sign} long before`, "That's what a beam does when it's loaded from the side. A part that's pushed along its length stays straight until it goes.", "neighbor-formula"], ["Because good steel hides the damage inside until it breaks", "There's no hidden damage. The steel is sound, and it will still buckle when the limit is passed.", "needs-a-flaw"]],
            solution: ["Beams loaded from the side sag in proportion to the load, so they warn you.", "In a straight part that's pushed at its ends, the push has no lever arm, so the part stays straight.", "Only at the limit does a bow stay, and just beyond it the bow runs away.", "So the inspector has to calculate π² Y I/L² for each part and compare it with the load."],
            sense: "Real columns are never perfectly straight, so they bow a little sooner. But even that little is easy to miss.",
            because: "In the lesson's graph, the curve is flat at zero up to the limit, so every load below it looks the same from outside.",
          };
        },
      ],
    }),
  },
];

export const coach: LessonCoach = {
  lesson: "elasticity", mistakes, ideas,
  questions: {
    // A steel wire is 2 m long, with a cross section of 1 square mm. You hang 10 kg on it.
    "1cdp944": {
      idea: "stress-strain", level: 2,
      typed: [
        { value: 0.5, why: "That's how much one meter of the wire stretches. The wire has 2 meters, and each of them stretches that much.", mistake: "size-left-in", work: ["100 / (10⁻⁶ × 2 × 10¹¹) = 0.0005, so 0.5 mm on each meter"] },
        { value: 0.001, why: "That's the stretch in meters. In millimeters it's 1,000 times that number.", mistake: "small-units", work: ["100 × 2 / (10⁻⁶ × 2 × 10¹¹) = 0.001 m"] },
        { value: 0.1, why: "You used 10 for the force. You have to convert the kilograms to newtons first, about 10 N for each.", mistake: "small-units", work: ["10 × 2 / (10⁻⁶ × 2 × 10¹¹) = 0.0001 m"] },
        { value: 100, why: "100 is the stress, in N on each square millimeter. There are two steps left: divide by Y, and multiply by the length.", mistake: "stopped-early", work: ["100 / 1 = 100"] },
      ],
      solution: [
        "Stress first: 100 N on 10⁻⁶ m² is 100 / 10⁻⁶ = 10⁸ Pa. The material only knows about the force on each bit of its area.",
        "Strain next, so divide by Y: 10⁸ / (2 × 10¹¹) = 0.0005. Every piece of the wire gets longer by this fraction.",
        "Now bring back the real length: 0.0005 × 2 m = 0.001 m.",
        "That's 1 mm.",
      ],
      sense: "One square millimeter holds 10 kg here, half of the 20 kg that would stretch steel by 1 part in 1,000. So each meter stretches half a millimeter, and two meters stretch one.",
    },
    // You pull a steel rod (σ = 0.3) and it gets 1 part in 1,000 longer. What happens to its volume?
    rvieg9: {
      idea: "thinner-volume", level: 2, options: [{ mistake: "volume-stays", work: ["Longer by 1, thinner by 1, so nothing is gained."] }, { mistake: "one-part-only", work: ["The rod gets thinner, so there is less of it."] }, null],
      solution: ["Make three lines. Length: +1 part in 1,000.", "Width: −0.3 parts, because σ = 0.3. Height: −0.3 parts as well.", "Small changes add up: 1 − 0.3 − 0.3 = +0.4 parts in 1,000.", "So the volume grows, but by less than the length does."],
      sense: "Try the two extremes. With σ = 0 it would grow by the whole 1 part, and with σ = ½ not at all. Steel is in between.",
    },
    // Steel has Y = 200 GPa and σ = 0.3. What is its bulk modulus K, in GPa?
    fuqsc: {
      idea: "two-numbers", level: 1,
      typed: [
        { value: 76.9, why: "That's the stiffness against shear, which has 1 + σ in the bracket. When you squeeze from all sides, the pushes hinder each other, and the bracket is 1 − 2σ.", mistake: "neighbor-formula", work: ["200 / (2 × 1.3) = 76.9 GPa"] },
        { value: 95.2, why: "You subtracted σ only once. Two other pairs of pushes each give something back, so it's 2σ.", mistake: "one-part-only", work: ["200 / (3 × 0.7) = 95.2 GPa"] },
        { value: 500, why: "The 3 is missing. All three edges get shorter, and the volume loses the sum.", mistake: "one-part-only", work: ["200 / 0.4 = 500 GPa"] },
        { value: 41.7, why: "You added 2σ. But the other pushes make each edge longer again, so their part is subtracted.", mistake: "sign-turned", work: ["200 / (3 × 1.6) = 41.7 GPa"] },
      ],
      solution: ["Each edge loses 1 part to its own pair of pushes and gets back 0.3 from each of the two other pairs. What's left is 1 − 2 × 0.3 = 0.4.", "The volume loses what all three edges lose, so 3 × 0.4 = 1.2 parts.", "K is the pressure divided by the fraction of volume lost: Y/1.2 = 200/1.2 = 167 GPa."],
      sense: "It's a little less than Y, as it always is when σ is a bit below ⅓.",
    },
    // Glass has Y = 70 GPa and σ = 0.2. How stiff is it against shear?
    dxdc4f: {
      idea: "two-numbers", level: 1,
      typed: [
        { value: 38.9, why: "That's K, the stiffness against squeezing from all sides. In a shear the pull and the push help each other, so the bracket is 1 + σ.", mistake: "neighbor-formula", work: ["70 / (3 × 0.6) = 38.9 GPa"] },
        { value: 58.3, why: "The 2 is missing. Two sides meet at each corner, and both of them turn.", mistake: "one-part-only", work: ["70 / 1.2 = 58.3 GPa"] },
        { value: 43.75, why: "You subtracted σ. In a shear, the push from the sides helps the pull, so σ is added.", mistake: "sign-turned", work: ["70 / (2 × 0.8) = 43.75 GPa"] },
        { value: 35, why: "You left out σ altogether. That would be right for a material like cork, with σ = 0.", mistake: "one-part-only", work: ["70 / 2 = 35 GPa"] },
      ],
      solution: ["A shear is a pull one way and an equal push at right angles to it. The pull gives 1 part, and the push adds σ = 0.2 more: 1.2.", "Two sides meet at a corner, and each turns by that much, which makes 2 × 1.2 = 2.4 parts.", "μ is the stress for each radian that the corner changes: Y/2.4 = 70/2.4 = 29.2 GPa."],
      sense: "It has to be between a third and a half of Y, so between 23 and 35, and it is.",
    },
    // The rubber pads under a bridge are not one thick block.
    jtanpl: {
      idea: "held-sides", level: 2, options: [null, { mistake: "load-by-feel", work: ["Steel is stronger than rubber, so the steel takes the load."] }, { mistake: "stiff-all-ways", work: ["Steel is stiff, so the stack is stiff, no matter which way it's pushed."] }],
      solution: ["Rubber keeps its volume, so it can get shorter only by getting wider.", "A thick block has free sides, so it bulges and gives.", "In a thin layer glued to steel, the rubber can't spread. To get thinner it would have to lose volume, and that's very hard, so the stack hardly sinks.", "A sideways push only makes the layers lean. That changes the shape and not the volume, so it stays easy."],
      sense: "That's what you want from a bridge: firm under the trucks, but free to move when it expands in the summer.",
    },
    // A steel rod 2 mm thick needs a torque of 0.01 N·m. What does a rod 6 mm thick need?
    nckugn: {
      idea: "which-power", level: 2,
      typed: [
        { value: 0.09, why: "You went by the amount of steel alone, which is 9 times as much. But the steel at the rim also moves three times as far and has three times the lever arm.", mistake: "amount-not-place", work: ["3 × 3 = 9", "9 × 0.01 = 0.09 N·m"] },
        { value: 0.27, why: "The cube belongs to a board that's bent. A round rod gets thicker in two directions, so it's the fourth power.", mistake: "neighbor-formula", work: ["3 × 3 × 3 = 27", "27 × 0.01 = 0.27 N·m"] },
        { value: 0.03, why: "You scaled it in proportion. But the thickness comes in four times.", mistake: "grows-evenly", work: ["3 × 0.01 = 0.03 N·m"] },
        { value: 81, why: "81 is how many times as much torque it takes. The question asks for the torque itself.", mistake: "stopped-early", work: ["3⁴ = 81"] },
      ],
      solution: ["The rod is 6/2 = 3 times as thick.", "At the rim the steel moves 3 times as far and has 3 times the lever arm, and there's 3 × 3 = 9 times as much of it.", "Together that's 3 × 3 × 3 × 3 = 81 times the torque.", "81 × 0.01 = 0.81 N·m."],
      sense: "You can twist a 2 mm wire with your fingers, but for 6 mm you need a tool. That's what a factor of 81 feels like.",
    },
    // A glass rod has Y = 7 × 10¹⁰ Pa and a density of 2,500 kg/m³. How fast does a knock run along it?
    "2fwnmx": {
      idea: "knock-runs", level: 1,
      typed: [
        { value: 28e6, why: "That's the square of the speed, in m²/s². You still have to take the square root.", mistake: "stopped-early", work: ["7 × 10¹⁰ / 2,500 = 2.8 × 10⁷"] },
        { value: 1.32e7, why: "You multiplied by the density, as if a dense material were faster. But heavy slices are slow to get going.", mistake: "dense-is-fast", work: ["√(7 × 10¹⁰ × 2,500) = 1.32 × 10⁷"] },
        { value: 340, why: "340 m/s is the speed in air. Glass is far stiffer than air, and that makes up for its weight many times over.", mistake: "neighbor-formula", work: ["Sound travels at 340 m/s."] },
        { value: 3416, why: "You used the stiffness against shear. A knock along the rod squeezes it, so it's Y that counts. A twist would travel at this speed.", mistake: "neighbor-formula", work: ["√(2.92 × 10¹⁰ / 2,500) = 3,420 m/s"] },
      ],
      solution: ["Each slice of the rod pushes on the next with the stiffness Y, and its mass goes with the density ρ. The wave equation gives speed² = Y/ρ.", "7 × 10¹⁰ / 2,500 = 2.8 × 10⁷ m²/s².", "The square root of that is about 5,290 m/s."],
      sense: "Steel gives about 5,000 m/s. Glass is less stiff but also lighter, and the two nearly cancel.",
    },
    // A square steel bar, 10 mm by 10 mm, sticks 1 m out of a wall. Y I = 167 N·m².
    "1apb838": {
      idea: "bend-beam", level: 2,
      typed: [
        { value: 1.25, why: "The 48 belongs to a shelf on two supports. This bar is held at only one end, so it has to sag much more.", mistake: "neighbor-formula", work: ["10 × 1 / (48 × 167) = 0.00125 m"] },
        { value: 60, why: "The 3 is missing. It comes from adding up the bend twice along the bar.", mistake: "stopped-early", work: ["10 × 1 / 167 = 0.06 m"] },
        { value: 0.02, why: "That's the sag in meters. In millimeters it's 1,000 times that number.", mistake: "small-units", work: ["10 × 1 / (3 × 167) = 0.02 m"] },
        { value: 2, why: "You used 1 for the load. The Earth pulls on a kilogram with about 10 N, and that's the force that bends the bar.", mistake: "small-units", work: ["1 × 1 / (3 × 167) = 0.002 m"] },
      ],
      solution: ["Name the case: held at one end, with the load at the other. So the sag is W L³/(3 Y I).", "W = 10 N, and L³ = 1 × 1 × 1 = 1 m³.", "3 × 167 = 501, so the sag is 10/501 = 0.02 m.", "That's 20 mm."],
      sense: "A steel bar as thick as a finger and 1 m long goes down 2 cm under a one-liter bottle of water. That sounds about right.",
    },
    // A board 2 cm thick sags 16 mm. How much would a board 4 cm thick sag?
    ybqk7u: {
      idea: "which-power", level: 1,
      typed: [
        { value: 8, why: "You scaled it in proportion. But the thickness comes in three times: the stretch, the lever arm, and the number of layers.", mistake: "grows-evenly", work: ["16 / 2 = 8 mm"] },
        { value: 4, why: "You counted two factors, the stretch and the lever arm. There are also twice as many layers to add up.", mistake: "one-part-only", work: ["16 / 4 = 4 mm"] },
        { value: 1, why: "The fourth power belongs to a round rod that's twisted. A board gets thicker in only one direction, so it's the cube.", mistake: "neighbor-formula", work: ["16 / 16 = 1 mm"] },
        { value: 128, why: "A thicker board is stiffer, so it has to sag less, not more.", mistake: "upside-down", work: ["16 × 8 = 128 mm"] },
      ],
      solution: ["The board is twice as thick, so its surface is twice as far from the middle. It's stretched twice as much and has twice the lever arm.", "There are also twice as many layers, so together it's 2 × 2 × 2 = 8 times as stiff.", "The same load bends it 8 times less: 16/8 = 2 mm."],
      sense: "You get an eighth of the sag for twice the wood. That's why a thin shelf is a poor way to save money.",
    },
    // A shelf sags too much. What helps most, for the same amount of wood?
    "13z2q0d": {
      idea: "bend-beam", level: 2, options: [{ mistake: "amount-not-place", work: ["More width means more wood under the load."] }, null, { mistake: "amount-not-place", work: ["Two boards are twice as strong as one."] }],
      solution: ["The stiffness goes as I = w h³/12, and the amount of wood, w × h, is fixed.", "Twice as thick and half as wide: w h³ changes by ½ × 8 = 4, so it's 4 times as stiff.", "Twice as wide and half as thick: 2 × ⅛ = ¼, so it's only a quarter as stiff.", "Two thin boards that can slide each bend around their own neutral layer: 2 × ⅛ = ¼ as well."],
      sense: "Press on a ruler held flat, and then on edge. It's the same plastic each time.",
    },
    // You push the same bent ruler harder. What changes in the pendulum that goes with it?
    "47jjw6": {
      idea: "sudden-bow", level: 3, options: [{ mistake: "twins-mixed", work: ["The ruler is long, so the pendulum is long."] }, { mistake: "twins-mixed", work: ["A stronger push is stronger gravity, and that makes it faster."] }, null],
      solution: ["Write down the partners: distance along the ruler and time, push and gravity, slant and angle, Y I and the length of the pendulum.", "From hand to hand is half a swing. The ruler is as long as before, so half a swing has to last as long as before.", "A harder push is like stronger gravity, and that would make a swing of the same width end too soon.", "Only a wider swing takes longer. So the pendulum swings wider, and the ruler has a larger slant at the hands, which means it bows out more."],
      sense: "It fits what you see: when you push harder, the bow grows.",
    },
    // Press on both ends of a thin ruler. At first nothing, then suddenly it bows out. Why?
    emw4vr: {
      idea: "sudden-bow", level: 1, options: [null, { mistake: "needs-a-flaw", work: ["It gave out, so something in it must have failed."] }, { mistake: "needs-a-flaw", work: ["It went to one side, so one hand must have pushed it there."] }],
      solution: ["Imagine the ruler has a tiny bow. Your push has a lever arm there and tries to bend it more, while the ruler tries to straighten out.", "Both torques grow in step with the bow. So who wins depends only on the push, not on the size of the bow.", "Below the limit the ruler wins, and you don't see anything. Above it your push wins, and the bow grows by itself."],
      sense: "You can also think about energy. When the ruler bows, your hands move closer and your push does work. Beyond the limit, that's more than it costs to bend the ruler.",
    },
    // A thin rod buckles when you push its ends with 200 N. What if it is twice as long?
    nh1chz: {
      idea: "which-power", level: 1,
      typed: [
        { value: 100, why: "You scaled it in proportion. But the length comes in twice: a longer bow is wider, and that makes it much gentler.", mistake: "grows-evenly", work: ["200 / 2 = 100 N"] },
        { value: 25, why: "The cube of the length belongs to a shelf that sags. For buckling it's the square.", mistake: "neighbor-formula", work: ["200 / 8 = 25 N"] },
        { value: 200, why: "The rod is the same kind and thickness, but the length matters too. A longer rod buckles sooner.", mistake: "amount-not-place", work: ["Same rod, same force"] },
        { value: 800, why: "A longer rod buckles more easily, so the force has to get smaller.", mistake: "upside-down", work: ["200 × 4 = 800 N"] },
      ],
      solution: ["The limit is F = π² Y I/L². The rod is the same kind, so Y and I stay the same.", "L is twice as large, so L² is four times as large.", "The force is four times smaller: 200/4 = 50 N."],
      sense: "A long blade of grass falls over, while a short one stands up. The same goes for chimneys and columns.",
    },
  },
};
