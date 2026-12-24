/** Why solids are stiff: what people believe about strain, waves in the Earth, cracks and atomic springs, and new problems about them. */
import { area, fromCases, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { an, capital, num as written, PEOPLE, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "moved-not-strained", habit: "change", name: "Took a movement for a strain",
    thinking: "You went by the movement. That is natural, for the movement is what you see, and it is what the letters u_x and u_y stand for. When dots have moved or lines lean, it seems that something must have happened to the solid.",
    why: [
      "Carry a jelly across the table. Every dot in it moves by a meter, and not one of them has come closer to its neighbor. Nothing is stretched, and the jelly pushes back with nothing.",
      "Now turn the plate a little. Lines that were level lean, and lines that were upright lean just as much. But all corners are still square, and all gaps are as before. Again nothing is strained.",
    ],
    fix: "Compare neighbors. Has the gap between two dots changed? Has a square corner opened or closed? Only that is strain.",
    always: "Not how far it moved, but how much more than its neighbor.",
  },
  {
    id: "half-or-whole", habit: "names", name: "Mixed up the corner and the table",
    thinking: "Two numbers belong to one and the same shear: the angle by which the corner closes, and the entry e_xy in the table. One is twice the other, and it is easy to take the wrong one of the two.",
    why: [
      "Lean the upright lines by 0.03 and tilt the level ones toward them by 0.01. The corner between them closes by both together, 0.04. That is what you would measure with a protractor.",
      "The table holds half of it, 0.02. Only with this half does the table follow the same rule as all other tables when you turn your axes. So nothing in nature is halved. It is a way of keeping books.",
    ],
    fix: "Add the two slants. The sum is the angle of the corner, and it goes with μ. Half of it is the entry e_xy, and that goes with 2μ.",
    always: "Corner: the whole sum. Table: half of it.",
  },
  {
    id: "one-part-only", habit: "part", name: "Counted only one of several parts",
    thinking: "Several things work together here, and you followed one of them. That one is right as far as it goes. The others are easy to miss, because they look like the first one or come only at the end.",
    why: [
      "Draw a square on a sheet of rubber and shear it. You can lean the upright sides, or tilt the level ones, or do both. A person who looks only at the upright sides would say that nothing happened in the second case.",
      "It is the same with a delay between two waves, or a pull that comes from springs of two kinds. Each part is there in nature, whether you write it down or not.",
    ],
    fix: "Before you calculate, make a list: which parts are there? Give each one a line, and put them together at the end.",
    always: "Ask what else is at work, and give it a line of its own.",
  },
  {
    id: "wrong-entry", habit: "names", name: "Took the wrong number from the table",
    thinking: "There are many stiffnesses in this lesson, and their names look alike: C_xxyy and C_xyxy, λ and μ, K and Y. You knew what to do and took the neighbor of the number that belongs here.",
    why: [
      "Read the letters. In C_xxyy the first pair is xx, a pull along x, and the second is yy, a stretch along y. So it joins a pull to a stretch across it. In C_xyxy both pairs are xy, so it joins a shear stress to a shear.",
      "It matters. In copper the first is 121 and the second 75. Water has a large λ, for it resists being squeezed, but its μ is zero, for it does not resist shear at all.",
    ],
    fix: "Say in words what is strained and what pushes back. Then look for the letter that joins the two.",
    always: "First pair: which stress. Second pair: which strain.",
  },
  {
    id: "special-as-rule", habit: "limits", name: "Took a special case for the rule",
    thinking: "You met a neat rule in one example, and there it was exactly right. So it seems to hold always, or if it does not, then the whole picture must be wrong.",
    why: [
      "For salt C_xxyy and C_xyxy are equal, and there is a reason for it: each ion acts on each other one straight along the line between them. Take the reason away, and the rule goes too. In copper the two are 121 and 75, and nobody made a mistake there.",
      "The same with \"alike in all directions\". It holds for glass and for a lump of many grains. It does not hold for a single crystal, and a jeweler uses this: a diamond splits cleanly along a few directions only, and in no others.",
    ],
    fix: "For every rule ask what it stands on. Then see whether that is so in the case in front of you.",
    always: "Ask why the rule holds. Then ask whether that is so here.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is true, and the way needs it. It is a number from the middle, though: a square before the root is taken, a bracket before it is divided, one time before the other is taken away.",
    why: [
      "The units tell. Stiffness divided by density gives m²/s². That is a speed times itself, not a speed. For steel it is 34 million, and nothing runs at 34 million meters a second in steel.",
      "And the size tells. A stiffness of a solid lies between a few and a few hundred GPa, and a delay between two waves is less than the travel time of the slower one.",
    ],
    fix: "Say in one sentence what your last number is, with its unit. Then read the question again.",
    always: "Name your number and its unit. Then read the question once more.",
  },
  {
    id: "sign-turned", habit: "direction", name: "Turned a plus into a minus",
    thinking: "All the pieces were right, and one of them went in with the wrong sign. In this lesson lines lean left or right and gaps grow or shrink, so nearly every piece needs a thought about its sign.",
    why: [
      "Test it with a case that you know. Turn a jelly without straining it: the level lines tilt by +θ and the upright ones by −θ. So a strain must come from the sum of the two, for only the sum is zero then.",
      "Or test it with free sides. A rod that is pulled gets thinner. If your formula makes it thicker, a sign has turned around.",
    ],
    fix: "For each piece say in words whether it makes things longer or shorter, sooner or later, and only then write the sign.",
    always: "Try a case where you know the answer, such as a plain turn.",
  },
  {
    id: "upside-down", habit: "sums", name: "Put a number on the wrong side",
    thinking: "You had the right numbers and the right idea, and one of them landed on the wrong side of the fraction bar, or you multiplied where the formula divides.",
    why: [
      "Make one number much larger and ask what should happen. A sharper crack, with a smaller r, must make the stress larger, so r belongs below the line. A denser rock is slower to get moving, so ρ belongs below the line too.",
      "The units help as well. Newtons for each meter of stretch, divided by the length of one little cube, give newtons for each square meter. That is a stiffness of a solid. Multiplied, they give plain newtons.",
    ],
    fix: "Go through the letters one at a time. More of this: should the result get larger or smaller?",
    always: "Make one number huge and see whether the answer moves the right way.",
  },
  {
    id: "small-units", habit: "units", name: "Lost a factor between the units",
    thinking: "The way was right, and some zeros got lost on it. Here nanometers, micrometers, gigapascals and seconds stand side by side, and each of them hides a power of ten.",
    why: [
      "From a micrometer to a nanometer is a factor of 1,000, and from a nanometer to a meter it is 10⁹. A scratch of 1.6 micrometers and a tip of 1 nanometer look alike in size when you read only the numbers. In truth the one is 1,600 times the other.",
      "Under a root or a fourth power a lost factor grows into something strange. If an atomic spring comes out as strong as the spring of a truck, look for the zeros.",
    ],
    fix: "Write both lengths in the same unit before you divide them. Write GPa as 10⁹ N/m² before you mix it with meters.",
    always: "Same units first, then divide.",
  },
  {
    id: "grows-evenly", habit: "scaling", name: "Let it grow evenly",
    thinking: "Four times as deep, so four times the stress. Twice the speed for twice the stiffness. In daily life so many things go in step that it feels like a safe guess.",
    why: [
      "Here roots and powers are at work. A wave takes the root: to run twice as fast, the rock must be four times as stiff. A crack takes the root too: four times as deep makes the stress at its tip only twice as high.",
      "And the electric stiffness of a salt goes with 1/a⁴. Pull the ions apart by a tenth, and it is not a tenth softer but a third.",
    ],
    fix: "Look for the root or the power in the formula, and put the factor through it.",
    always: "Send the factor through the root or the power before you use it.",
  },
  {
    id: "dense-decides", habit: "cause", name: "Thought that density carries the wave",
    thinking: "Rock is dense and hard, air is thin and soft, and sound runs much faster in rock. So it seems that a wave needs something dense to run through, and that density makes it fast.",
    why: [
      "Mercury is five times as dense as granite. Yet it carries no sideways wave at all, and its squeezes run at only 1,450 m/s, against more than 5,000 in granite.",
      "What makes a wave is the push back. When one layer moves, it must pull the next one along. That is stiffness. Density only makes each layer slower to get going.",
    ],
    fix: "Ask first what pushes back. For a squeeze that is λ + 2μ, for a shake it is μ alone. Then let the density hold it back.",
    always: "Stiffness makes the wave. Density only slows it.",
  },
  {
    id: "waves-mixed", habit: "names", name: "Took one kind of wave for another",
    thinking: "Ripples on a pond, sound in the air, squeezes and shakes in rock: all of them are called waves, and the ripples are the first ones we ever see. So it is easy to give one kind what belongs to another.",
    why: [
      "The waves on the sea live at the border between water and air. Gravity pulls the hills down and fills the valleys. Dive deep enough, and it is calm there even while a storm rages above.",
      "Through the inside run other kinds. Lay a long soft spring on the floor. Push its end, and a squeeze runs along it. Flick the end to the side, and a shake does. A row of loose marbles hands on only the push. Nothing pulls a marble back to the side, and nothing pulls back a layer of water that slides.",
    ],
    fix: "Ask where the wave runs, at a surface or through the inside. Then ask how the stuff moves, and what brings it back.",
    always: "First name the wave: ripple, squeeze or shake. Ask what brings it back.",
  },
  {
    id: "must-be-seen", habit: "cause", name: "Thought that somebody must have been there",
    thinking: "To know what is inside a closed box, you open it. So to know what is inside the Earth, someone must have drilled down, or something must have come up. That is how we know most things around us.",
    why: [
      "Knock on a barrel, and you hear how full it is. Shake a wrapped present, and you know whether something is loose inside. You learn about the inside from how it answers.",
      "The deepest hole in the Earth is 12 km, and lava comes from the upper few hundred. The core begins at 2,900 km. But every large earthquake sends waves through all of it, and stations all around write down what arrives, and what does not.",
    ],
    fix: "Ask what could pass through the inside and tell us something. Then ask what would arrive if it were solid, and what if it were liquid.",
    always: "Waves that arrive, and waves that do not, tell what lies between.",
  },
  {
    id: "too-small", habit: "scaling", name: "Thought it too small to matter",
    thinking: "A scratch that no one can see, a hole much smaller than the plate: the material is nearly all still there. So the strength should be nearly the same as well. For a weight or a price that would be right.",
    why: [
      "Try to tear open a bag of chips at a smooth edge, and then at a tiny notch. The notch is a millimeter deep in a bag of 20 cm, and it decides everything.",
      "What is cut cannot carry any pull. That pull must go around, and it crowds into the little bit of material right at the tip. How much it crowds depends on how sharp the tip is, not on how much is cut away.",
    ],
    fix: "Look for the sharpest inner corner, and ask how the pull gets around it.",
    always: "The sharp tip decides, not the size of the piece that is missing.",
  },
  {
    id: "kinds-of-giving", habit: "names", name: "Mixed up the ways in which a solid gives",
    thinking: "Something changed its shape, so you gave it a name: springing, slipping, flowing. They look alike while you push. The difference shows only afterward, and only if you wait long enough.",
    why: [
      "Press your thumb into a rubber ball, a lump of clay and a foam pillow, and let go. The rubber jumps back. The clay keeps the dent forever. The pillow keeps it for a while, and then it is gone.",
      "So two questions sort them all. Does it come back in the end? If yes, it is a spring, quick or slow. If no, layers have slipped or the stuff has flowed. And does it need a certain least force? Slipping in a metal does, flowing does not.",
    ],
    fix: "Let go in your mind and wait. What comes back at once, what comes back later, what stays?",
    always: "Let go and wait. What returns, and when?",
  },
  {
    id: "strong-spring-wins", habit: "cause", name: "Trusted the strongest spring",
    thinking: "The strongest springs should do most of the work. It sounds convincing, and when all springs are stretched alike it is right.",
    why: [
      "Nail four strong boards into a square, with one nail at each corner. Push it sideways, and it folds up flat, however strong the boards are. Their length does not change, so they never get to pull back.",
      "Now stretch a thin wire along each diagonal. The square stands firm. The weak wires work, because one of them would have to get longer.",
    ],
    fix: "Ask of each spring first: does its length change? Only then ask how strong it is.",
    always: "A spring that only turns does not pull back.",
  },
];

/** At most four digits: most sums here begin with rounded numbers. */
const num = (x: number, digits = 3): string => written((Number.isInteger(x) && Math.abs(x) < 1e6) || Math.abs(round(x, 4) - x) <= 1e-10 * Math.abs(x) ? x : round(x, digits), digits);
/** A number below a fraction bar: 3 × 10⁵ needs brackets there. */
const by = (x: number, digits = 3): string => (num(x, digits).includes(" × ") ? `(${num(x, digits)})` : num(x, digits));
/** "− 5" or "+ 5", and "(−5)" inside a product. */
const add = (x: number): string => `${x < 0 ? "−" : "+"} ${num(Math.abs(x))}`;
const inside = (x: number): string => (x < 0 ? `(${num(x)})` : num(x));
const seen = (x: number) => Number(num(x).replace(/,/g, "").replace("−", "-"));
/** "=" when a sum comes out right as it is written, "≈" when its rounded pieces are a little off. */
const equals = (pieces: number[], total: number): string => (Math.abs(pieces.reduce((a, b) => a + seen(b), 0) - seen(total)) < 1e-9 * Math.abs(total) ? "=" : "≈");

/** Cube crystals: C_xxxx, C_xxyy, C_xyxy in GPa, as measured at room temperature. */
const CUBES = [
  ["copper", 168, 121, 75], ["aluminum", 107, 61, 28], ["iron", 231, 135, 116], ["gold", 192, 163, 42], ["silver", 124, 94, 46], ["nickel", 247, 147, 125],
  ["silicon", 166, 64, 80], ["lead", 50, 42, 15], ["salt", 49, 12.6, 12.7], ["tungsten", 523, 204, 161], ["diamond", 1079, 124, 578],
] as const;
/** Plain solids, alike in all directions: λ and μ in GPa, density in kg/m³. */
const PLAIN = [
  ["steel", 115, 77, 7850], ["glass", 20, 29, 2500], ["aluminum", 60, 26, 2700], ["copper", 95, 45, 8960], ["brass", 86, 37, 8500], ["titanium", 87, 41, 4500], ["granite", 30, 30, 2650], ["basalt", 40, 34, 2900], ["marble", 45, 28, 2700], ["ice", 7, 3.5, 917],
] as const;
const E2 = 2.31e-28;

/** Answers of a cube crystal to three stretches: the lines for S_xx, S_yy, S_zz. */
const pulls = (c: number, d: number, e: readonly [number, number, number]) => e.map((own) => c * own + d * (e[0] + e[1] + e[2] - own));
/** Pulls a cube of a crystal along x and lets its sides go until nothing pulls on them any more. */
function freeRod(c: number, d: number): [pull: number, across: number] {
  const w = solve((q) => pulls(c, d, [1, q, q])[1], -1, 1);
  return [pulls(c, d, [1, w, w])[0], w];
}
/** Moves the two ends of a short thread by a given movement and measures how much longer it is, as a share. */
function threadGrows(xx: number, xy: number, yx: number, yy: number, dx: number, dy: number): number {
  const t = 1e-6;
  return (Math.hypot(dx + t * (xx * dx + xy * dy), dy + t * (yx * dx + yy * dy)) / Math.hypot(dx, dy) - 1) / t;
}
/** Energy of the springs in one little cube of a crystal like salt, for a small shear or stretch, by their true lengths. */
function springEnergy(k1: number, k2: number, a: number, move: (v: number[]) => number[]): number {
  let sum = 0;
  for (const x of [-1, 0, 1]) for (const y of [-1, 0, 1]) for (const z of [-1, 0, 1]) {
    const n = x * x + y * y + z * z;
    if (n !== 1 && n !== 2) continue;
    const longer = Math.hypot(...move([x * a, y * a, z * a])) - a * Math.sqrt(n);
    sum += 0.5 * 0.5 * (n === 1 ? k1 : k2) * longer ** 2;
  }
  return sum / a ** 3;
}

const ideas: Idea[] = [
  {
    id: "strain-map", name: "Stretch, lean and turn, read from a movement",
    spot: "You are given how dots or points have moved, as u_x and u_y or in millimeters, and asked for a strain, for the angle of a corner, or for a turn.",
    teach: [
      "Think of people standing in a row, an arm's length apart, holding hands. If everybody takes one step to the right, no arm is pulled. If each one steps a little farther than the neighbor on the left, every arm is pulled. So what counts is how the step changes along the row. That is a slope: ∂u_x/∂x.",
      "Now let rows stand behind one another. If each row steps a little farther to the right than the row before it, lines from front to back begin to lean. That is ∂u_x/∂y. In the same way ∂u_y/∂x tilts the level lines.",
      "One slant by itself can be a trick. When the whole crowd turns, both lines slant as well, by equal amounts and with opposite signs, and nobody's arm is pulled. So add the two. A turn gives zero, and only the closing of the corners is left.",
      "Three numbers sum it up. The sum of the slants is the angle by which a corner closes. Half of the sum is the entry e_xy of the table. Half of the difference is the turn.",
    ],
    plan: [
      "Write down the four slopes: ∂u_x/∂x, ∂u_x/∂y, ∂u_y/∂x, ∂u_y/∂y. A slope is a difference divided by a distance.",
      "Same letter twice: a stretch. Different letters: a slant.",
      "Corner angle = sum of the two slants. e_xy = half of the sum. Turn = half of ∂u_y/∂x − ∂u_x/∂y.",
      "Volume: add the three stretches. Slants do not change it.",
      "Test yourself with a plain turn: all strains must come out zero.",
    ],
    say: {
      ask: "Someone shows you two photos of a jelly and says: \"All its upright lines lean, so it is sheared.\" What do you still have to check?",
      points: ["Whether the level lines tilt too, and which way", "If they tilt the same way around, the jelly has only turned", "A shear shows in corners that are no longer square", "So the two slants have to be added"],
      model: "I would look at the level lines as well. If the whole jelly has turned, they tilt by the same angle as the upright ones, all the same way around, and every corner is still square. Then nothing is strained. It is a shear only if the corners have opened or closed. So I add the two slants with their signs, and see whether anything is left.",
    },
    step: "The shear strain",
    before: { lesson: "tensors", what: "what a table of nine numbers says about a point, and what happens when the axes are turned" },
    make: (r, level): Made | null => {
      const stuff = r.pick(["jelly", "slab of rubber", "block of foam", "sheet of soft plastic"]), mil = (x: number) => `${x < 0 ? "−" : ""}${round(Math.abs(x) / 1000, 4)}`;
      if (level === 1) {
        if (r.chance(0.5)) {
          const gap = r.pick([5, 8, 10, 12, 20, 25, 40]), a = r.int(2, 30) / 10, more = r.pick([0.1, 0.2, 0.3, 0.4, 0.5]), b = round(a + more, 3), e = more / gap;
          return {
            question: `Two dots on a ${stuff} lie ${gap} mm apart, one to the right of the other. You pull, and the left dot moves ${num(a)} mm to the right, the right dot ${num(b)} mm to the right. How large is the strain e_xx between them?`,
            right: { value: e, why: `The gap has grown by ${num(b)} − ${num(a)} = ${more} mm, and ${more} / ${gap} = ${num(e)}.` },
            wrong: [
              { value: b / gap, why: "You used the whole movement of the right dot. But the left one has moved along. Only the difference stretches what lies between.", mistake: "moved-not-strained", work: [`${num(b)} / ${gap} = ${num(b / gap)}`] },
              { value: more, why: `That is how much the gap has grown, in millimeters. The strain is this as a share of the ${gap} mm.`, mistake: "stopped-early", work: [`${num(b)} − ${num(a)} = ${more}`] },
              { value: (a + b) / gap, why: "You added the two movements. Both go to the right, so the gap grows only by their difference.", mistake: "sign-turned", work: [`(${num(a)} + ${num(b)}) / ${gap} = ${num((a + b) / gap)}`] },
            ],
            typed: { unit: "", hint: "How much longer is the gap now? As a share of what it was?" },
            solution: [`The right dot has moved ${num(b)} − ${num(a)} = ${more} mm farther than the left one. So the gap has grown by ${more} mm.`, `As a share of the gap: ${more} / ${gap} = ${num(e)}. It has no unit, for it is millimeters divided by millimeters.`],
            sense: `Every millimeter there has become longer by ${num(e * 1000)} thousandths of a millimeter.`,
            proof: () => { let x = 0; for (let i = 0; i < 1000; i++) x += (gap / 1000) * (1 + e); return (x - gap) / gap; },
          };
        }
        const p = r.int(1, 9) * r.sign(), q = r.int(1, 9) * (p < 0 ? 1 : r.sign()), v = (p + q) / 2;
        if (v === 0) return null;
        return {
          question: `In a solid u_x = ${mil(p)} y and u_y = ${mil(q)} x. What is the shear strain e_xy?`,
          right: { value: v / 1000, why: `Half the sum of the two slants: ½ (${mil(p)} ${q < 0 ? "−" : "+"} ${mil(Math.abs(q))}) = ${mil(v)}.` },
          wrong: [
            { value: (p + q) / 1000, why: "That is the whole angle by which the corner closes. The table holds half of it.", mistake: "half-or-whole", work: [`${mil(p)} ${q < 0 ? "−" : "+"} ${mil(Math.abs(q))} = ${mil(p + q)}`] },
            { value: (q - p) / 2000, why: "That is half the difference of the two slants, and it says how far this piece has turned. A turn is no strain.", mistake: "moved-not-strained", work: [`½ (${mil(q)} − ${inside(p / 1000)}) = ${mil((q - p) / 2)}`] },
            { value: p / 2000, why: "You used only the lean of the upright lines. The level lines tilt as well.", mistake: "one-part-only", work: [`½ × ${inside(p / 1000)} = ${mil(p / 2)}`] },
          ],
          typed: { unit: "", hint: "Two slants: ∂u_x/∂y and ∂u_y/∂x. What does e_xy make of them?" },
          solution: [`The upright lines lean by ∂u_x/∂y = ${mil(p)}, and the level lines tilt by ∂u_y/∂x = ${mil(q)}.`, `Their sum, ${mil(p + q)}, is the angle by which the corner ${p + q > 0 ? "closes" : "opens"}. A turn alone would make it zero.`, `The table holds half of it: e_xy = ${mil(v)}.`],
          sense: p === q ? "The two slants are equal, so this piece has not turned at all." : `The slants differ, so the piece has also turned, by ${mil(Math.abs(q - p) / 2)} radians.`,
          // In axes turned by 45 degrees a shear is a plain stretch, so measure a thread along the diagonal.
          proof: () => threadGrows(0, p / 1000, q / 1000, 0, 1, 1),
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const H = r.pick([10, 20, 25, 40, 50]), W = r.pick([10, 20, 25, 40, 50]), p = r.pick([1, 2, 3, 4, 5, 6, 8]) * 4, q = r.pick([1, 2, 3, 4, 5, 6]) * 4 * r.sign(), a = (p * H) / 1000, b = (q * W) / 1000, v = p + q;
          if (v <= 0) return null;
          return {
            question: `On a ${stuff} a square corner is drawn. Its upright line is ${H} mm high and its level line ${W} mm long. After a push, the top of the upright line has moved ${num(a)} mm to the right, and the far right end of the level line has ${q > 0 ? "risen" : "sunk"} by ${num(Math.abs(b))} mm. The corner itself is still in its place. By how many thousandths of a radian has it closed?`,
            right: { value: v, why: `The upright line leans by ${num(a)} / ${H} = ${mil(p)}, the level line tilts by ${mil(q)}. Together that is ${mil(v)}, or ${v} thousandths.` },
            wrong: [
              { value: v / 2, why: "That is the entry e_xy of the table. The corner itself closes by the whole sum.", mistake: "half-or-whole", work: [`½ (${p} ${add(q)}) = ${num(v / 2)}`] },
              { value: p, why: `You looked only at the upright line. The level line has ${q > 0 ? "tilted up toward it" : "tilted down, away from it"}.`, mistake: "one-part-only", work: [`${num(a)} / ${H} = ${mil(p)}`] },
              { value: p - q, why: q > 0 ? "The two lines lean toward each other, so the two angles add up." : "The level line tilts away from the upright one, so this opens the corner again. It has to be taken away.", mistake: "sign-turned", work: [`${p} ${add(-q)} = ${num(p - q)}`] },
            ],
            typed: { unit: "thousandths of a radian", hint: "By which angle does each of the two lines lean? Do they lean toward each other or away?" },
            solution: [`For a small slant the angle in radians is the way sideways divided by the length.`, `The upright line leans to the right by ${num(a)} / ${H} = ${mil(p)}.`, `The level line tilts ${q > 0 ? "up" : "down"} by ${num(Math.abs(b))} / ${W} = ${mil(Math.abs(q))}, ${q > 0 ? "toward the upright line, so it closes the corner more" : "away from the upright line, so it opens the corner"}.`, `Together: ${mil(p)} ${q > 0 ? "+" : "−"} ${mil(Math.abs(q))} = ${mil(v)}, which is ${v} thousandths of a radian.`],
            sense: `That is about ${num(v * 0.0573, 2)} degrees. The corner is no longer square, but you would need a good eye to see it.`,
            proof: () => (Math.PI / 2 - (Math.atan2(H * 1000, a) - Math.atan2(b, W * 1000))) * 1e6,
          };
        }
        const [A, D] = [r.int(1, 9), r.int(1, 9) * r.sign()], B = r.int(1, 9) * r.sign(), C = r.int(1, 9), line = `u_x = ${mil(A)} x ${B < 0 ? "−" : "+"} ${mil(Math.abs(B))} y and u_y = ${mil(C)} x ${D < 0 ? "−" : "+"} ${mil(Math.abs(D))} y`;
        if (kind === 1) {
          const v = (C - B) / 2;
          if (v === 0 || C + B === 0) return null;
          return {
            question: `At some place in a solid ${line}. By how many thousandths of a radian has the piece there turned against the clock? (A minus means with the clock.)`,
            right: { value: v, why: `Half the difference of the slants: ½ (${C} − ${inside(B)}) = ${num(v)} thousandths.` },
            wrong: [
              { value: (C + B) / 2, why: "That is the shear strain e_xy, half the sum of the slants. In a plain turn it is zero, so it cannot measure a turn.", mistake: "sign-turned", work: [`½ (${C} ${add(B)}) = ${num((C + B) / 2)}`] },
              { value: C - B, why: "In a plain turn both slants show the same angle, once with plus and once with minus. Their difference counts it twice.", mistake: "half-or-whole", work: [`${C} − ${inside(B)} = ${num(C - B)}`] },
              { value: C, why: "You used only the level lines. A part of their tilt can come from a shear. The upright lines tell how much.", mistake: "one-part-only", work: [`∂u_y/∂x = ${mil(C)}`] },
            ],
            typed: { unit: "thousandths", hint: "A plain turn by θ gives ∂u_y/∂x = +θ and ∂u_x/∂y = −θ. How do you get θ from the two?" },
            solution: [`The slants are ∂u_y/∂x = ${mil(C)} and ∂u_x/∂y = ${mil(B)}. The other two numbers are stretches and do not matter here.`, "A turn by θ makes the first +θ and the second −θ. A shear makes both of them equal. So the difference contains only the turn, and it contains it twice.", `θ = ½ (${mil(C)} − ${inside(B / 1000)}) = ${mil(v)}, or ${num(v)} thousandths of a radian.`],
            sense: `${v < 0 ? "The minus says that it has turned with the clock. " : ""}What is left of the slants is the shear, e_xy = ${mil((C + B) / 2)}.`,
            proof: () => { let sum = 0; for (let i = 0; i < 360; i++) { const w = (i * Math.PI) / 180, x = Math.cos(w), y = Math.sin(w); sum += x * (C * x + D * y) - y * (A * x + B * y); } return sum / 360; },
          };
        }
        const v = A + D;
        if (Math.abs(v) < 2) return null;
        return {
          question: `At some place in a solid ${line}. Nothing moves along z. By how many parts in 1,000 does the volume ${v > 0 ? "grow" : "shrink"} there?`,
          right: { value: Math.abs(v), why: `Only the stretches count: ${A} ${add(D)} = ${num(v)} parts in 1,000.` },
          wrong: [
            { value: A, why: `That is the stretch along x alone. Along y there is another one, ${num(D)}.`, mistake: "one-part-only", work: [`∂u_x/∂x = ${mil(A)}`] },
            { value: Math.abs(A + B + C + D), why: "You also added the slants. Lines that lean change the shape and not the volume, just as in a deck of cards that is pushed over.", mistake: "moved-not-strained", work: [`${A} ${add(B)} ${add(C)} ${add(D)} = ${num(A + B + C + D)}`] },
            { value: Math.abs(A - D), why: `The two stretches add up with their signs. Along y it gets ${D > 0 ? "longer" : "shorter"}, so this part ${D > 0 ? "is added" : "is taken away"}.`, mistake: "sign-turned", work: [`${A} ${add(-D)} = ${num(A - D)}`] },
          ],
          typed: { unit: "parts in 1,000", hint: "Which of the four numbers are stretches, and which are slants?" },
          solution: [`The stretch along x is ∂u_x/∂x = ${mil(A)}, along y it is ∂u_y/∂y = ${mil(D)}, and along z it is zero.`, `The other two numbers, ${mil(B)} and ${mil(C)}, are slants. They only lean the lines over.`, `Small shares add up: ${mil(A)} ${D < 0 ? "−" : "+"} ${mil(Math.abs(D))} = ${mil(v)}, so ${Math.abs(v)} parts in 1,000 ${v > 0 ? "more" : "less"} volume.`],
          sense: "This sum is the divergence of the movement, ∇ · u: how much the arrows spread apart.",
          proof: () => { const t = 1e-7; return Math.abs(((1 + A * t) * (1 + D * t) - B * t * C * t - 1) / t); },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [dx, dy, len] = r.pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [1, 1, Math.SQRT2], [8, 6, 10]] as const), a = r.int(2, 9), b = r.pick([-4, -3, -2, -1, 1, 2, 3]), c = r.pick([-3, -2, -1, 1, 2, 3, 4]), l2 = Math.round(len * len), v = (dx * dx * a + dy * dy * b + 2 * dx * dy * c) / l2;
        if (Math.abs(v) < 0.3) return null;
        const right = a * dx + c * dy, up = c * dx + b * dy, long = Number.isInteger(len) ? String(len) : `√${l2}`, turned = dx * dx * a + dy * dy * b - 2 * dx * dy * c;
        return {
          question: `At one place on a loaded steel plate e_xx = ${a}, e_yy = ${num(b)} and e_xy = ${num(c)}, all in ten-thousandths. An engineer has glued a thin wire there that runs ${dx} ${dx === 1 ? "part" : "parts"} to the right for every ${dy} ${dy === 1 ? "part" : "parts"} up. How many ten-thousandths longer does the wire get? (A minus means shorter.)`,
          right: { value: v, why: `(${dx}² × ${a} + ${dy}² × ${inside(b)} + 2 × ${dx} × ${dy} × ${inside(c)}) / ${l2} = ${num(v)}.` },
          wrong: [
            { value: (dx * dx * a + dy * dy * b) / l2, why: "You left out the shear. When a corner closes, one diagonal gets longer and the other one shorter, and this wire is slanted.", mistake: "one-part-only", work: [`(${dx * dx} × ${a} + ${dy * dy} × ${inside(b)}) / ${l2} = ${num((dx * dx * a + dy * dy * b) / l2)}`] },
            { value: (dx * dx * a + dy * dy * b + dx * dy * c) / l2, why: "The shear comes in twice: once because the far end moves right, and once because it moves up.", mistake: "half-or-whole", work: [`(${dx * dx} × ${a} + ${dy * dy} × ${inside(b)} + ${dx * dy} × ${inside(c)}) / ${l2} = ${num((dx * dx * a + dy * dy * b + dx * dy * c) / l2)}`] },
            { value: (dx * dx * a + dy * dy * b - 2 * dx * dy * c) / l2, why: `The sign of the shear is turned. This wire runs right and up, and ${c > 0 ? "a corner that closes makes that diagonal longer" : "a corner that opens makes that diagonal shorter"}.`, mistake: "sign-turned", work: [`${dx * dx} × ${a} + ${dy * dy} × ${inside(b)} ${add(-2 * dx * dy * c)} = ${num(turned)}`, `${num(turned)} / ${l2} = ${num(turned / l2)}`] },
          ],
          typed: { unit: "ten-thousandths", hint: "Let one end of the wire stay in place. How far does the other end move to the right, and how far up? Which part of that lies along the wire?" },
          solution: [
            `Hold the lower end in place and look at the upper end, ${dx} to the right and ${dy} up. (The turn of the plate does not matter, so leave it out.)`,
            `It moves to the right by e_xx × ${dx} + e_xy × ${dy} = ${num(right)}, and up by e_xy × ${dx} + e_yy × ${dy} = ${num(up)}.`,
            `Only the part along the wire makes it longer. The wire points ${dx} right and ${dy} up out of its length ${long}, so that part is (${dx} × ${inside(right)} + ${dy} × ${inside(up)}) / ${long}.`,
            `As a share of the length ${long}, divide once more: ${num(dx * right + dy * up)} / ${l2} = ${num(v)} ten-thousandths.`,
          ],
          sense: "Three such wires in three directions are enough to find all three strains of a plate. That is how bridges and wings are tested.",
          proof: () => threadGrows(a * 1e-4, c * 1e-4, c * 1e-4, b * 1e-4, dx, dy) * 1e4,
        };
      }
      if (kind === 1) {
        const a = r.int(2, 12), b = r.pick([-6, -5, -4, -3, -2, -1, 1, 2, 3, 4]), v = a - b;
        if (v <= 0) return null;
        return {
          question: `A plate is stretched by ${a} parts in 1,000 along x and ${b < 0 ? `squeezed by ${-b}` : `by ${b}`} ${Math.abs(b) === 1 ? "part" : "parts"} in 1,000 along y. No line along x or y leans. On it a small square is drawn that stands on one of its corners. By how many thousandths of a radian do its right angles change?`,
          right: { value: v, why: `In axes turned by 45 degrees the entry beside the diagonal is ½ (${a} − ${inside(b)}) = ${num(v / 2)}, and a corner changes by twice that: ${v}.` },
          wrong: [
            { value: v / 2, why: "That is the shear strain in the turned axes. The corner itself changes by twice as much.", mistake: "half-or-whole", work: [`½ (${a} − ${inside(b)}) = ${num(v / 2)}`] },
            { value: Math.abs(a + b), why: `An equal stretch both ways would only make the square larger, and its corners would stay square. So the difference counts, not the sum.`, mistake: "sign-turned", work: [`${a} ${add(b)} = ${num(a + b)}`] },
            { value: a, why: "You used only the stretch along x. What happens along y changes the slanted sides too.", mistake: "one-part-only", work: [`Only the ${a} along x`] },
          ],
          typed: { unit: "thousandths of a radian", hint: "Follow one slanted side. Its end moves along x and along y. By which angle does the side turn, and what does its neighbor do?" },
          solution: [
            "Follow a side of the small square that runs one step right and one step up.",
            `Its end moves ${a} thousandths to the right and ${Math.abs(b)} ${b > 0 ? "up" : "down"}. Across the side that is (${a} − ${inside(b)}) / √2, and the side is √2 long. So it turns by ${num(v / 2)} thousandths.`,
            "The next side runs the other way and turns by as much in the other direction.",
            `So the corner between them changes by 2 × ${num(v / 2)} = ${v} thousandths of a radian.`,
          ],
          sense: "Seen along x and y there is no shear, and on the slant there is one. It is the same strain. Only the axes differ.",
          proof: () => { const t = 1e-6, x = 1 + a * t, y = 1 + b * t; return (Math.PI / 2 - 2 * Math.atan2(y, x)) / t * (a > b ? 1 : -1); },
        };
      }
      const s = r.int(1, 9) * r.sign(), w = r.int(1, 9), flat = r.chance(0.5), v = flat ? s + w : s - w;
      if (v === 0) return null;
      return {
        question: `At one point of a bent strip of rubber the shear strain is e_xy = ${mil(s)}, and the piece there has also turned by ${mil(w)} radians against the clock. By how much do the ${flat ? "level lines tilt? Give ∂u_y/∂x" : "upright lines lean? Give ∂u_x/∂y"} in thousandths, with its sign.`,
        right: { value: v, why: `A shear gives each slant ${num(s)}, and the turn adds ${flat ? `+${w} to ∂u_y/∂x` : `−${w} to ∂u_x/∂y`}. That makes ${num(v)}.` },
        wrong: [
          { value: flat ? s - w : s + w, why: `That is the slant of the other lines. A turn against the clock tilts level lines up, plus, and leans upright lines to the left, minus.`, mistake: "sign-turned", work: [`${num(s)} ${flat ? "−" : "+"} ${w} = ${num(flat ? s - w : s + w)}`] },
          { value: s, why: "That would be right if the piece had not turned. The turn slants the lines as well.", mistake: "one-part-only", work: [`Only the shear: ${num(s)}`] },
          { value: 2 * s, why: "That is the angle by which the corner changes, both slants together. You need one of them, and the turn is still missing.", mistake: "half-or-whole", work: [`2 × ${inside(s)} = ${num(2 * s)}`] },
        ],
        typed: { unit: "thousandths", hint: "The two slants have the sum 2 e_xy, and half their difference is the turn. Two equations for two numbers." },
        solution: [`Two facts are known. Half the sum of the slants: ½ (∂u_x/∂y + ∂u_y/∂x) = ${num(s)} thousandths.`, `Half the difference: ½ (∂u_y/∂x − ∂u_x/∂y) = ${w} thousandths.`, `${flat ? "Add the two lines" : "Take the second line from the first"}, and ${flat ? "∂u_x/∂y" : "∂u_y/∂x"} drops out: ${flat ? "∂u_y/∂x" : "∂u_x/∂y"} = ${num(s)} ${flat ? "+" : "−"} ${w} = ${num(v)} thousandths.`],
        sense: `The other slant is ${num(flat ? s - w : s + w)}. Check: the average of ${num(v)} and ${num(flat ? s - w : s + w)} is ${num(s)} again.`,
        proof: () => solve((q) => (flat ? 2 * q - 2 * s : 2 * s - 2 * q) / 2 - w, -40, 40),
      };
    },
  },
  {
    id: "stiffness-table", name: "The numbers of the stiffness table",
    spot: "C_xxxx, C_xxyy, C_xyxy or λ and μ are given, and another stiffness, a stress or Poisson's ratio is asked. Or the question is whether a crystal is alike in all directions.",
    teach: [
      "Take a cube of a crystal and three questions. Stretch it along x with its sides held: how hard does it pull along x? That is C_xxxx. How hard does it pull to the sides? That is C_xxyy. Push it out of square: how hard does it push back? That is C_xyxy. For a cube crystal these three answers say everything.",
      "In glass one of them is not free. Stretch it one way and squeeze it the other way, and seen on the slant it is a plain shear. If the slant is a direction like any other, both views must give the same stress. So C_xyxy has to be half of C_xxxx − C_xxyy.",
      "Then two numbers are left, and they have a clear meaning. μ answers each stretch and each shear by itself. λ answers the growth of the volume, equally in all directions. The pull along x is 2μ times the stretch along x, plus λ times the growth of the volume.",
      "All the old stiffnesses come out of this one line. Say what is held and what is free, write the line for each direction, and put zero for the stress on every free side.",
    ],
    see: {
      demo: { plot: "cubestiff" },
      guess: "Set C_xxxx to 200 GPa and the ratio to 0.5, so C_xxyy is 100. For one value of C_xyxy this crystal is equally stiff in all directions. Work it out first, then set it. What will the curve look like?",
      saw: "It must be (200 − 100)/2 = 50 GPa. At 50 the curve is a flat line at 133 GPa. With a larger C_xyxy it bulges upward in the middle, as in copper, and with a smaller one it sinks, as in salt.",
    },
    plan: [
      "Is it a plain solid (λ, μ) or a cube crystal (three C's)?",
      "Write what is known about the strains: which sides are held, which are free?",
      "One line for each direction. S_xx = 2μ e_xx + λ × (sum of the three stretches), or with C's: own stretch × C_xxxx + the two others × C_xxyy.",
      "A free side has no stress. Set its line to zero, and find the strain there.",
      "Put it into the line that is asked. Check with steel: λ = 115, μ = 77, Y = 200 GPa, σ = 0.3.",
    ],
    say: {
      ask: "Why does glass need only two stiffnesses, when a copper crystal needs three?",
      points: ["In glass no direction is special", "A stretch with an equal squeeze across it is a shear when seen on the slant", "So the stiffness on the slant must agree with the one along the edges", "This ties the three numbers together. In a crystal the slant is another direction, so nothing ties them"],
      model: "Stretch a block one way and squeeze it the other way. Seen at 45 degrees that is a pure shear. In glass the slant is as good as any other direction, so both ways of looking at the one block must give the same stress. That fixes the shear stiffness once the other two are known. In a copper crystal the slant runs through the atoms differently, so its stiffness there can be anything, and it needs a third number.",
    },
    step: "Two numbers, one short law",
    before: { lesson: "elasticity", what: "what Y, σ, K and μ mean, and why holding the sides makes a solid stiffer" },
    make: (r, level): Made | null => {
      const [stuff, L, M] = r.pick(PLAIN), own = r.chance(0.6), l = own ? L : r.pick([20, 30, 40, 50, 60, 80, 100, 120]), m = own ? M : r.pick([10, 15, 20, 25, 30, 40, 50, 60, 80]), name = own ? stuff : r.pick(l >= m ? ["a new alloy", "a ceramic", "a layer of rock"] : ["a ceramic", "a layer of rock"]);
      if (!own && (l > 3 * m || l < 0.4 * m)) return null;
      const s = l / (2 * (l + m)), Y = (m * (3 * l + 2 * m)) / (l + m), given = `${capital(name)} has λ = ${l} GPa and μ = ${m} GPa.`;
      if (level === 1) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const cube = r.pick(CUBES), real = r.chance(0.6), c = real ? cube[1] : r.pick([80, 100, 120, 150, 180, 200, 240]), d = real ? cube[2] : r.pick([30, 40, 50, 60, 70, 90, 110]), v = (c - d) / 2;
          if (d > 0.8 * c && !real) return null;
          return {
            question: `${real ? capital(`${an(cube[0])} crystal`) : "A cube crystal"} has C_xxxx = ${c} GPa and C_xxyy = ${d} GPa. What would C_xyxy have to be, in GPa, if it were equally stiff in all directions?`,
            right: { value: v, why: `The condition is C_xxxx − C_xxyy = 2 C_xyxy, so (${c} − ${d}) / 2 = ${num(v)} GPa.` },
            wrong: [
              { value: c - d, why: "That is twice what you want. The corners give way by the whole angle 2 e, so the difference is 2 C_xyxy.", mistake: "stopped-early", work: [`${c} − ${d} = ${num(c - d)}`] },
              { value: d, why: "C_xyxy and C_xxyy are equal for springs that pull straight from atom to atom. That is another condition, and it says nothing about directions.", mistake: "special-as-rule", work: [`C_xyxy = C_xxyy = ${d}`] },
              { value: (c + d) / 2, why: "It is the difference and not the sum. One edge is stretched and the other one squeezed, so the sideways pull works against us.", mistake: "sign-turned", work: [`(${c} + ${d}) / 2 = ${num((c + d) / 2)}`] },
            ],
            typed: { unit: "GPa", hint: "C_xxxx − C_xxyy = 2 C_xyxy. Turn it around." },
            solution: ["Stretch the crystal by e along x and squeeze it by e along y. Along the edges the pull is (C_xxxx − C_xxyy) e.", "Seen at 45 degrees this is a pure shear with the angle 2 e, so the same stress is C_xyxy × 2 e.", `If the slant is as good as the edge, the two agree: C_xyxy = (${c} − ${d}) / 2 = ${num(v)} GPa.`],
            sense: real ? `Measured is ${cube[3]} GPa. ${Math.abs(cube[3] / v - 1) < 0.15 ? "So this crystal is nearly alike in all directions." : cube[3] > v ? "So it is stiffer on the slant than along its edges." : "So it is softer on the slant than along its edges."}` : "Any other value would mean that the stiffness depends on the direction.",
            proof: () => solve((k) => k * 2 - pulls(c, d, [1, -1, 0])[0], 0, 2000),
          };
        }
        if (kind === 1) return {
          question: `${given} What is its Poisson's ratio σ?`,
          right: { value: s, why: `σ = λ/(2 (λ + μ)) = ${l} / (2 × ${num(l + m)}) = ${num(s)}.` },
          wrong: [
            { value: 2 * s, why: "The 2 below the line is missing. There are two sides, and σ belongs to one of them.", mistake: "stopped-early", work: [`${l} / ${num(l + m)} = ${num(2 * s)}`] },
            { value: m / (2 * (l + m)), why: "You put μ on top. What makes a rod thinner is that it resists a change of volume, and that is λ.", mistake: "wrong-entry", work: [`${m} / (2 × ${num(l + m)}) = ${num(m / (2 * (l + m)))}`] },
            { value: 0.25, why: "¼ is right when λ and μ are equal. Here they are not.", mistake: "special-as-rule", work: ["σ = ¼, as in many rocks"] },
          ],
          typed: { unit: "", hint: "σ = λ/(2 (λ + μ)). Work out the bracket first." },
          solution: ["Pull a free rod by e. Its sides shrink by σ e, so the volume grows by (1 − 2σ) e.", "The sides are free, so the stress there is zero: −2μ σ + λ (1 − 2σ) = 0. That gives σ = λ/(2 (λ + μ)).", `σ = ${l} / (2 × (${l} + ${m})) = ${num(s)}.`],
          sense: `It lies between 0 and ½. ${l > m ? "λ is larger than μ, so it is above ¼." : l < m ? "λ is smaller than μ, so it is below ¼." : "λ and μ are equal, and that always gives ¼."}`,
          proof: () => solve((q) => pulls(l + 2 * m, l, [1, -q, -q])[1], -0.5, 0.5) ,
        };
        const all = r.chance(0.5), v = all ? l + (2 * m) / 3 : l + 2 * m;
        return {
          question: `${given} ${all ? "How stiff is it when it is squeezed equally from all sides? Give K in GPa." : "How stiff is it when it is stretched while its sides are held in place? Give the stiffness in GPa."}`,
          right: { value: v, why: all ? `K = λ + 2μ/3 = ${l} + ${num((2 * m) / 3)} = ${num(v)} GPa.` : `λ + 2μ = ${l} + 2 × ${m} = ${num(v)} GPa.` },
          wrong: [
            { value: all ? l + 2 * m : l + (2 * m) / 3, why: all ? "That is for a stretch in one direction with the sides held. Here all three edges shrink alike, so each of them shrinks by only a third of what the volume loses. That makes 2μ/3." : "That is K, for a squeeze from all sides. Here only one edge changes.", mistake: "wrong-entry", work: [all ? `${l} + 2 × ${m} = ${num(l + 2 * m)}` : `${l} + 2 × ${m} / 3 = ${num(l + (2 * m) / 3)}`] },
            { value: l, why: "λ answers only the change of volume. The material also resists with its μ.", mistake: "one-part-only", work: [`λ = ${l} GPa`] },
            { value: l + m, why: "In the short law μ always comes with a 2.", mistake: "half-or-whole", work: [`${l} + ${m} = ${l + m} GPa`] },
          ],
          typed: { unit: "GPa", hint: "Use S = 2μ × own stretch + λ × growth of the volume. What are these two here?" },
          solution: all
            ? ["Let every edge shrink by the share e. Then the volume shrinks by 3 e.", "The short law gives the pressure 2μ e + λ × 3 e.", `K is the pressure divided by the loss of volume: (2μ + 3λ)/3 = λ + 2μ/3 = ${l} + ${num((2 * m) / 3)} = ${num(v)} GPa.`]
            : ["Only e_xx is not zero, since the sides are held. So the volume grows by e_xx as well.", `The short law: S_xx = 2μ e_xx + λ e_xx, so the stiffness is λ + 2μ = ${l} + ${2 * m} = ${num(v)} GPa.`],
          sense: all ? `It must be less than λ + 2μ = ${num(l + 2 * m)} GPa, the stiffness for one direction with held sides. There the shape has to change as well.` : `A free rod of it has only Y = ${num(Y)} GPa. Holding the sides always makes it stiffer.`,
          proof: () => (all ? pulls(l + 2 * m, l, [1 / 3, 1 / 3, 1 / 3])[0] : solve((q) => q - pulls(l + 2 * m, l, [1, 0, 0])[0], 0, 2000)),
        };
      }
      if (level === 2) {
        if (r.chance(0.45)) return {
          question: `${given} A rod of it is pulled, with its sides free. How large is Y, in GPa?`,
          right: { value: Y, why: `Y = μ (3λ + 2μ)/(λ + μ) = ${m} × ${num(3 * l + 2 * m)} / ${num(l + m)} = ${num(Y)} GPa.` },
          wrong: [
            { value: l + 2 * m, why: "That is the stiffness with the sides held. A free rod can get thinner, and that makes it softer.", mistake: "wrong-entry", work: [`${l} + 2 × ${m} = ${num(l + 2 * m)} GPa`] },
            { value: 2 * m, why: "That would be right for λ = 0, as in cork, which does not get thinner when it is pulled. Here λ is not zero.", mistake: "one-part-only", work: [`2 × ${m} = ${2 * m} GPa`] },
            { value: 3 * m, why: "That is right for something like rubber, whose volume does not change. Here it does.", mistake: "special-as-rule", work: [`3 × ${m} = ${3 * m} GPa`] },
          ],
          typed: { unit: "GPa", hint: "First σ = λ/(2 (λ + μ)). Then Y = 2 (1 + σ) μ." },
          solution: [`First σ, from the free sides: σ = λ/(2 (λ + μ)) = ${l} / ${num(2 * (l + m))} = ${num(s)}.`, "Along the rod the short law gives S = λ (1 − 2σ) e + 2μ e. The free sides told us that λ (1 − 2σ) = 2μ σ, so S = 2μ (1 + σ) e.", `Y = 2 (1 + σ) μ = 2 × ${num(1 + s)} × ${m} = ${num(Y)} GPa.`],
          sense: `Y must lie between 2μ = ${2 * m} and 3μ = ${3 * m} GPa, and it does.`,
          proof: () => freeRod(l + 2 * m, l)[0],
        };
        // Stone, ice and glass break long before such a pull, so this one is about metals.
        if (own ? !["steel", "aluminum", "copper", "brass", "titanium"].includes(stuff) : l < m) return null;
        const [ex, ey, ez] = [r.int(2, 9), r.pick([-4, -3, -2, -1, 1, 2, 3]), r.pick([-3, -2, -1, 0, 0, 1, 2])], grow = ex + ey + ez, v = (2 * m * ex + l * grow) / 10;
        if (v < 2 || grow === 0) return null;
        const list = [ex, ey, ez].map((q) => num(q)).join(", ");
        return {
          question: `${own ? given : `A new alloy has λ = ${l} GPa and μ = ${m} GPa.`} At one point of a loaded part the three stretches along x, y and z are ${list}, all in ten-thousandths. How large is the pull S_xx there, in N on each square millimeter? (1 GPa is 1,000 N/mm².)`,
          right: { value: v, why: `2μ e_xx + λ × growth = 2 × ${num(m * 1000)} × ${ex} × 10⁻⁴ + ${num(l * 1000)} × ${inside(grow)} × 10⁻⁴ = ${num(v)} N/mm².` },
          wrong: [
            { value: (2 * m * ex) / 10, why: "You left out the volume. The solid also resists that it grows, with λ, equally in all directions.", mistake: "one-part-only", work: [`2 × ${num(m * 1000)} × ${num(ex * 1e-4)} = ${num((2 * m * ex) / 10)}`] },
            { value: ((l + 2 * m) * ex) / 10, why: "That would be right if the sides were held. They have changed too, and that changes the volume.", mistake: "special-as-rule", work: [`${num((l + 2 * m) * 1000)} × ${num(ex * 1e-4)} = ${num(((l + 2 * m) * ex) / 10)}`] },
            { value: (m * ex + l * grow) / 10, why: "In the short law μ comes with a 2.", mistake: "half-or-whole", work: [`${num(m * 1000)} × ${num(ex * 1e-4)} + ${num(l * 1000)} × ${inside(grow * 1e-4)} = ${num((m * ex + l * grow) / 10)}`] },
          ],
          typed: { unit: "N/mm²", hint: "S_xx = 2μ e_xx + λ (e_xx + e_yy + e_zz). First the bracket." },
          solution: [`The volume grows by the sum of the three: ${ex} ${add(ey)} ${add(ez)} = ${num(grow)} ${Math.abs(grow) === 1 ? "ten-thousandth" : "ten-thousandths"}.`, `The stretch along x by itself: 2μ e_xx = 2 × ${num(m * 1000)} × ${num(ex * 1e-4)} = ${num((2 * m * ex) / 10)} N/mm².`, `The growth of the volume: λ × growth = ${num(l * 1000)} × ${inside(grow * 1e-4)} = ${num((l * grow) / 10)} N/mm².`, `Together: ${num((2 * m * ex) / 10)} ${add((l * grow) / 10)} ${equals([(2 * m * ex) / 10, (l * grow) / 10], v)} ${num(v)} N/mm².`],
          sense: `Along y the same growth of the volume counts, but with the stretch ${num(ey)}: S_yy = ${num((2 * m * ey + l * grow) / 10)} N/mm².`,
          proof: () => pulls(l + 2 * m, l, [ex, ey, ez])[0] / 10,
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const cube = r.pick(CUBES), real = r.chance(0.5), c = real ? cube[1] : r.pick([100, 120, 150, 180, 200, 240]), d = real ? cube[2] : r.pick([30, 40, 50, 60, 80, 90, 110]), w = d / (c + d), v = c - 2 * d * w;
        if (!real && (d > 0.75 * c)) return null;
        const askThin = r.chance(0.3);
        return {
          question: `A thin rod is cut from ${real ? an(`${cube[0]} crystal`) : "a cube crystal"}, along one of the cube's edges. The crystal has C_xxxx = ${c} GPa and C_xxyy = ${d} GPa. The rod is pulled, and its sides are free. ${askThin ? "By how many parts does it get thinner for each part that it gets longer?" : "How stiff is it against this pull? Give Y in GPa."}`,
          right: askThin ? { value: w, why: `On the free sides ${d} e + ${c} w + ${d} w = 0. So w is −${d}/${num(c + d)} of the stretch, which is ${num(w)} thinner.` } : { value: v, why: `The free sides shrink by ${d}/${num(c + d)} = ${num(w, 4)} of the stretch. So Y = ${c} − 2 × ${d} × ${num(w, 4)} = ${num(v)} GPa.` },
          wrong: askThin ? [
            { value: d / c, why: "You forgot the other side. It gets thinner too, and by that it pulls this one along less.", mistake: "one-part-only", work: [`${d} / ${c} = ${num(d / c)}`] },
            { value: w / 2, why: "That is λ/(2 (λ + μ)) with the wrong numbers put in. Write the line for the free side instead.", mistake: "wrong-entry", work: [`${d} / (2 × ${num(c + d)}) = ${num(w / 2)}`] },
            { value: 0.5, why: "½ would keep the volume. Few crystals do that.", mistake: "special-as-rule", work: ["The volume stays, so ½ for each side."] },
          ] : [
            { value: c, why: "C_xxxx is for a block whose sides are held. This rod may get thinner, and that makes it softer.", mistake: "wrong-entry", work: [`Y = C_xxxx = ${c} GPa`] },
            { value: c - d * w, why: "You let one side shrink. The rod has two pairs of free sides, and both give way.", mistake: "one-part-only", work: [`${c} − ${d} × ${num(w, 4)} = ${num(c - d * w)} GPa`] },
            { value: c + 2 * d * w, why: "The sides shrink, so their part is taken away. With a plus, a free rod would be stiffer than a held one.", mistake: "sign-turned", work: [`${c} + 2 × ${d} × ${num(w)} = ${num(c + 2 * d * w)} GPa`] },
          ],
          typed: { unit: askThin ? "" : "GPa", hint: "Call the unknown change of each side w. On a free side the stress is zero. Write that line first." },
          solution: [
            "Stretch the rod by e. Its two pairs of sides are free and change by an unknown share w.",
            `The line for a free side: ${d} e from the stretch along the rod, ${c} w from this side itself, ${d} w from the other one. Together they are zero.`,
            `So ${num(c + d)} w = −${d} e, and w = −${num(w, 4)} e. The rod gets thinner by this share of its stretch.`,
            askThin ? "That is its Poisson's ratio for a pull along the edge." : `The line along the rod: ${c} e + 2 × ${d} w = (${c} − ${num(2 * d * w, 4)}) e = ${num(v)} e. So Y = ${num(v)} GPa.`,
          ],
          sense: askThin ? "It is below ½, so its volume grows a little when it is pulled." : `It is less than ${c}, as it must be, for free sides help the pull. C_xyxy does not come in, because no corner is pushed out of square.`,
          proof: () => (askThin ? -freeRod(c, d)[1] : freeRod(c, d)[0]),
        };
      }
      if (kind === 1) {
        const [rock, l, m] = r.pick([["Granite", 30, 30], ["Basalt", 40, 34], ["Marble", 45, 28], ["Sandstone", 8, 10], ["Limestone", 32, 26], ["Shale", 12, 9], ["Dolomite", 50, 42], ["Gneiss", 28, 32]] as const), S = r.pick([15, 20, 25, 30, 40, 50, 60, 80, 100]), v = (S * l) / (l + 2 * m), s = l / (2 * (l + m));
        return {
          question: `${rock} has λ = ${l} GPa and μ = ${m} GPa. Deep in the ground it is pressed from above with ${S} million pascals, and the rock around it does not let it spread at all. With how many million pascals does it press sideways?`,
          right: { value: v, why: `With held sides the push from above is (λ + 2μ) e and the one to the sides λ e. So sideways it is ${l}/${num(l + 2 * m)} of ${S}.` },
          wrong: [
            { value: S, why: "That is how water behaves. A solid holds a part of its shape by itself, with μ, so it presses less to the sides.", mistake: "special-as-rule", work: [`As in water: ${S}`] },
            { value: S * s, why: "That is σ times the push. But σ says how much a free block swells. Here it cannot swell, and the pushes from the two other sides act on each other too.", mistake: "wrong-entry", work: [`σ = ${num(s)}`, `${num(s)} × ${S} = ${num(S * s)}`] },
            { value: (S * 2 * m) / (l + 2 * m), why: "That is the part of the load that μ carries. It is missing on the sides. What is left for them is λ.", mistake: "one-part-only", work: [`${2 * m}/${num(l + 2 * m)} × ${S} = ${num((S * 2 * m) / (l + 2 * m))}`] },
          ],
          typed: { unit: "million Pa", hint: "Only one stretch is not zero. Write the short law for the direction up and down, and for a side." },
          solution: ["It cannot spread, so the only strain is the squeeze e from above. The volume shrinks by e as well.", `From above: S = 2μ e + λ e = ${num(l + 2 * m)} e. To the side: T = λ e = ${l} e, for along the side there is no stretch.`, "Divide the two, and e drops out: T/S = λ/(λ + 2μ).", `T = ${S} × ${l}/${num(l + 2 * m)} = ${num(v)} million pascals.`],
          sense: `That is σ/(1 − σ) times the load, with σ = ${num(s)}. Tunnels are pressed from the sides as well, but less than from above.`,
          proof: () => { const e = solve((q) => pulls(l + 2 * m, l, [q, 0, 0])[0] - S, 0, S); return pulls(l + 2 * m, l, [e, 0, 0])[1]; },
        };
      }
      const [thing, stiff, ratios] = r.pick([["a glass", [50, 60, 70, 80, 90], [0.16, 0.18, 0.2, 0.22, 0.24]], ["an alloy", [45, 70, 90, 100, 120, 150, 200], [0.28, 0.3, 0.32, 0.35, 0.4]], ["a stone", [20, 40, 50, 60, 70, 90], [0.1, 0.15, 0.2, 0.25, 0.3]], ["a ceramic", [120, 150, 200, 300, 400], [0.14, 0.16, 0.2, 0.22, 0.25]]] as const);
      const y = r.pick(stiff), q = r.pick(ratios), mu = y / (2 * (1 + q)), v = (y * q) / ((1 + q) * (1 - 2 * q));
      return {
        question: `A table says about ${thing}: Y = ${y} GPa, σ = ${q}. For the speed of its waves you need λ. How large is it, in GPa?`,
        right: { value: v, why: `μ = Y/(2 (1 + σ)) = ${num(mu)} GPa, and from the free sides λ = 2μ σ/(1 − 2σ) = ${num(2 * mu * q)} / ${num(1 - 2 * q)} = ${num(v)} GPa.` },
        wrong: [
          { value: mu, why: "That is μ. It is needed on the way, and λ is the next step.", mistake: "stopped-early", work: [`${y} / (2 × ${num(1 + q)}) = ${num(mu)} GPa`] },
          { value: y / (3 * (1 - 2 * q)), why: "That is K, the stiffness against squeezing from all sides. λ is K less two thirds of μ.", mistake: "wrong-entry", work: [`${y} / (3 × ${num(1 - 2 * q)}) = ${num(y / (3 * (1 - 2 * q)))} GPa`] },
          { value: (2 * mu * q) / (1 + 2 * q), why: "The bracket is 1 − 2σ. The volume grows by the stretch less what the two sides take away.", mistake: "sign-turned", work: [`${num(2 * mu * q)} / ${num(1 + 2 * q)} = ${num((2 * mu * q) / (1 + 2 * q))} GPa`] },
        ],
        typed: { unit: "GPa", hint: "First μ. Then use that the sides of a pulled rod are free: 2μ σ = λ (1 − 2σ)." },
        solution: [`First μ, from the last lesson: μ = Y/(2 (1 + σ)) = ${y} / (2 × ${num(1 + q)}) = ${num(mu)} GPa.`, "Now pull a rod. The stress on its free sides is zero: −2μ σ + λ (1 − 2σ) = 0.", `So λ = 2μ σ/(1 − 2σ) = 2 × ${num(mu)} × ${q} / ${num(1 - 2 * q)} = ${num(v)} GPa.`],
        sense: q === 0.25 ? "It comes out equal to μ, as it always does for σ = ¼." : `It is ${v > mu ? "larger" : "smaller"} than μ, and that goes with a σ ${q > 0.25 ? "above" : "below"} ¼.`,
        proof: () => solve((x) => freeRod(x + 2 * mu, x)[0] - y, 0, 100 * y),
      };
    },
  },
  {
    id: "two-waves", name: "Two waves, two speeds, one delay",
    spot: "A squeeze and a shake run through rock or metal. You are given speeds, a distance, a delay, or λ, μ and a density, and asked for one of the others.",
    teach: [
      "Two runners start together, one at 6 km/s and one at 3 km/s. After 6 km the fast one arrives at 1 second and the slow one at 2. After 60 km it is 10 and 20 seconds. The farther they run, the longer you wait between the two. So the wait tells you how far away the start was, though you never saw it.",
      "It is safest to count for one kilometer. The slow one needs 1/3 of a second for it, the fast one 1/6. So each kilometer adds 1/6 of a second to the wait. A wait of 15 seconds means 90 km.",
      "Where do the two speeds come from? Each is the root of a stiffness divided by the density. The squeeze has to push the solid together while its neighbors hold the sides, so it feels λ + 2μ. The shake only changes the shape, so it feels μ. As λ + 2μ is always larger, the squeeze is always first.",
      "Turned around, two speeds and a density tell you λ and μ of a rock that nobody has ever held.",
    ],
    see: {
      demo: { plot: "quakeclock" },
      guess: "Leave the squeeze at 6 km/s and σ at 0.25, and set the distance to 200 km. How long will you wait between the two waves? Work it out: the shake is √3 = 1.73 times slower. Then set σ to 0.35 and guess which way the wait changes.",
      saw: "The squeeze arrives after 33 seconds and the shake 24 seconds later. With σ = 0.35 the shake falls to 2.9 km/s, and the wait grows to 36 seconds. A rock that resists shear only weakly lets the shake fall far behind.",
    },
    plan: [
      "Which wave is meant? Squeeze: λ + 2μ. Shake: μ. Divide by the density and take the root.",
      "For times, work out each wave by itself: distance divided by its speed.",
      "The delay is the slow time minus the fast time.",
      "If the distance is asked: how much delay does each kilometer add? Divide the delay by that.",
      "To get from speeds to stiffness, square the speed and multiply by the density.",
    ],
    say: {
      ask: "How can a single station tell how far away an earthquake was, without knowing when it happened?",
      points: ["Two kinds of wave start at the same moment", "The squeeze is faster than the shake", "The farther they run, the more the slow one falls behind", "So the delay gives the distance, and the starting time is not needed"],
      model: "The earthquake sends out two waves at the same moment, a fast squeeze and a slower shake. Near the source they arrive almost together. Each kilometer lets the slow one fall behind a little more, always by the same amount. So I only need to measure the time between the two and divide it by the delay for one kilometer. When it all began does not matter.",
    },
    step: "Two kinds of wave",
    make: (r, level): Made | null => {
      const [stuff, l, m, rho] = r.pick(PLAIN), fast = Math.sqrt(((l + 2 * m) * 1e9) / rho), slow = Math.sqrt((m * 1e9) / rho), who = r.pick(PEOPLE);
      const [p, s] = r.pick([[6, 3], [6, 3.5], [5, 3], [8, 4.5], [5.5, 3.2], [6.5, 3.8], [4.5, 2.5], [7, 4], [5, 2.5], [8, 5]] as const);
      if (level === 1) {
        if (r.chance(0.5)) {
          const d = r.pick([30, 40, 60, 80, 90, 120, 150, 200, 240, 300, 360, 400]), v = d / s - d / p;
          return {
            question: `An earthquake sends squeezes through the rock at ${p} km/s and shakes at ${s} km/s. ${who} is ${d} km away. How many seconds pass there between the first squeeze and the first shake?`,
            right: { value: v, why: `The shake needs ${d} / ${s} = ${num(d / s)} s and the squeeze ${d} / ${p} = ${num(d / p)} s. The difference is ${num(v)} s.` },
            wrong: [
              { value: d / s, why: "That is how long the shake is on its way. The squeeze is on its way too, and the wait begins only when it arrives.", mistake: "stopped-early", work: [`${d} / ${s} = ${num(d / s)} s`] },
              { value: d / (p - s), why: "You took the difference of the speeds. That helps when one thing chases another. Here both run the same way from the same start, so work out each time by itself.", mistake: "special-as-rule", work: [`${d} / (${p} − ${s}) = ${num(d / (p - s))} s`] },
              { value: d / s + d / p, why: "The two waves run at the same time and not one after the other. So take the difference.", mistake: "sign-turned", work: [`${num(d / s)} + ${num(d / p)} = ${num(d / s + d / p)} s`] },
            ],
            typed: { unit: "s", hint: "When does each of them arrive? Work out the two times first." },
            solution: [`The squeeze arrives after ${d} / ${p} = ${num(d / p)} s.`, `The shake arrives after ${d} / ${s} = ${num(d / s)} s.`, `Between them lie ${num(d / s)} − ${num(d / p)} ${equals([d / s, -d / p], v)} ${num(v)} s.`],
            sense: `Each kilometer adds ${num(1 / s - 1 / p)} s. ${v > 20 ? "That is long enough to get away from the windows and under a table." : "That is little time, but trains can begin to brake in it."}`,
            proof: () => { let t = 0; const dt = d / p / 20000; while (p * t < d) t += dt; const first = t; while (s * t < d) t += dt; return t - first; },
          };
        }
        const shake = r.chance(0.5), v = shake ? slow : fast, k = shake ? m : l + 2 * m, other = shake ? fast : slow;
        return {
          question: `${capital(stuff)} has λ = ${l} GPa, μ = ${m} GPa and ${num(rho)} kg in each cubic meter. How fast does a ${shake ? "sideways wave, a shake," : "squeeze"} run through a large block of it, in m/s?`,
          right: { value: v, why: `√(${shake ? "μ" : "(λ + 2μ)"}/ρ) = √(${num(k * 1e9)} / ${num(rho)}) = ${num(v)} m/s.` },
          wrong: [
            { value: other, why: shake ? "That is the speed of the squeeze. A sideways wave only changes the shape, so it feels μ alone." : "That is the speed of the shake. A squeeze also changes the volume, and it feels λ + 2μ.", mistake: "wrong-entry", work: [`√(${num((shake ? l + 2 * m : m) * 1e9)} / ${num(rho)}) = ${num(other)}`] },
            { value: v * v, why: "That is the square of the speed. The root is still missing.", mistake: "stopped-early", work: [`${num(k * 1e9)} / ${num(rho)} = ${num(v * v)}`] },
            { value: Math.sqrt((k * 1e9) / 1000), why: `You used the density of water, 1,000. ${capital(stuff)} has ${num(rho)} kg in a cubic meter.`, mistake: "special-as-rule", work: [`√(${num(k * 1e9)} / 1,000) = ${num(Math.sqrt((k * 1e9) / 1000))}`] },
          ],
          typed: { unit: "m/s", hint: `Which stiffness does a ${shake ? "shake" : "squeeze"} feel? Divide by the density, then take the root.` },
          solution: [shake ? `A shake changes only the shape, so it feels μ = ${m} GPa = ${num(m * 1e9)} N/m².` : `A squeeze in a large block feels λ + 2μ = ${l} + ${2 * m} = ${num(k)} GPa = ${num(k * 1e9)} N/m².`, `speed² = ${num(k * 1e9)} / ${num(rho)} = ${num(v * v)} m²/s².`, `The root is ${num(v)} m/s.`],
          sense: `The ${shake ? "squeeze" : "shake"} in it runs at ${num(other)} m/s. The squeeze is always the faster one.`,
          // The equation itself, tried on a wave that is one meter long: its curvature times stiffness must be mass times acceleration.
          proof: () => { const q = 2 * Math.PI, h = 1e-3, curve = (2 * Math.cos(q * h) - 2) / h ** 2; return Math.sqrt((-curve * k * 1e9) / rho) / q; },
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const v = r.pick([40, 60, 75, 100, 120, 150, 180, 210, 240, 300, 350]), wait = round(v * (1 / s - 1 / p), 4), found = wait / (1 / s - 1 / p);
          return {
            question: `At a station the first squeeze of an earthquake arrives, and ${num(wait)} seconds later the first shake. In this rock squeezes run at ${p} km/s and shakes at ${s} km/s. How many kilometers away was the earthquake?`,
            right: { value: found, why: `Each kilometer adds 1/${s} − 1/${p} = ${num(1 / s - 1 / p)} s to the wait. ${num(wait)} / ${num(1 / s - 1 / p)} = ${num(found)} km.` },
            wrong: [
              { value: wait * s, why: "You let the shake run for the length of the wait. But it had been on its way long before the squeeze arrived.", mistake: "one-part-only", work: [`${num(wait)} × ${s} = ${num(wait * s)} km`] },
              { value: wait * p, why: "You let the squeeze run for the length of the wait. When the wait begins, the squeeze has already arrived.", mistake: "one-part-only", work: [`${num(wait)} × ${p} = ${num(wait * p)} km`] },
              { value: wait * (p - s), why: "The speeds were subtracted. The wait is a difference of times, so subtract 1/speed and not the speeds.", mistake: "upside-down", work: [`${num(wait)} × (${p} − ${s}) = ${num(wait * (p - s))} km`] },
            ],
            typed: { unit: "km", hint: "How many seconds does one single kilometer add to the wait?" },
            solution: [`For one kilometer the shake needs 1/${s} = ${num(1 / s)} s and the squeeze 1/${p} = ${num(1 / p)} s.`, `So each kilometer lets the shake fall behind by ${num(1 / s - 1 / p)} s.`, `The wait was ${num(wait)} s, so the distance is ${num(wait)} / ${num(1 / s - 1 / p)} = ${num(found)} km.`],
            sense: `Check it: the shake was on its way for ${num(found / s)} s, the squeeze for ${num(found / p)} s. One station gives the distance, and three give the place.`,
            proof: () => solve((d) => d / s - d / p - wait, 0, 5000),
          };
        }
        if (kind === 1) {
          const [speeds, weights] = r.pick([[[1500, 1800, 2000, 2200, 2400], [2100, 2200, 2300, 2400]], [[2800, 3000, 3200, 3400, 3600], [2500, 2600, 2700, 2800, 2900]], [[4000, 4300, 4500, 4700], [3200, 3300, 3400, 3500]]] as const), speed = r.pick(speeds), dense = r.pick(weights), v = (dense * speed ** 2) / 1e9;
          return {
            question: `Shakes run through a layer of the Earth at ${num(speed)} m/s. From the pull of gravity one knows that it has about ${num(dense)} kg in each cubic meter. How stiff is it against shear? Give μ in GPa.`,
            right: { value: v, why: `speed² = μ/ρ, so μ = ${num(dense)} × ${num(speed)}² = ${num(v * 1e9)} N/m² = ${num(v)} GPa.` },
            wrong: [
              { value: (dense * speed) / 1e6, why: "The speed has to be squared. It is the root of μ/ρ, and on the way back the root turns into a square.", mistake: "stopped-early", work: [`${num(dense)} × ${num(speed)} = ${num(dense * speed)}`] },
              { value: speed ** 2 / dense, why: "You divided by the density. For the same speed a denser rock must be stiffer, so multiply.", mistake: "upside-down", work: [`${num(speed ** 2)} / ${num(dense)} = ${num(speed ** 2 / dense)}`] },
              { value: v / 3, why: "The 3 belongs to rock with λ = μ, where a squeeze feels 3 μ. These are shakes, and they feel μ.", mistake: "special-as-rule", work: [`${num(v)} / 3 = ${num(v / 3)}`] },
            ],
            typed: { unit: "GPa", hint: "speed = √(μ/ρ). Square both sides, and solve for μ." },
            solution: ["For shakes speed = √(μ/ρ), so speed² = μ/ρ.", `μ = ρ × speed² = ${num(dense)} × ${num(speed ** 2)} = ${num(v * 1e9)} N/m².`, `A GPa is 10⁹ N/m², so that is ${num(v)} GPa.`],
            sense: `${v > 50 ? "That is not far from steel, with its 77 GPa. Rock under great pressure gets very stiff." : v < 15 ? "That is soft for a rock, such as loose or wet layers near the ground." : "That fits a normal rock. Steel has 77 GPa."}`,
            proof: () => solve((q) => Math.sqrt((q * 1e9) / dense) - speed, 0, 1000),
          };
        }
        const k = r.pick([0.5, 0.8, 1, 1.2, 1.5, 1.8, 2, 2.5, 3]), own = r.chance(0.6), [la, mu] = own ? [k * 10, 10] : [l, m], ratio = Math.sqrt((la + 2 * mu) / mu), scale = r.pick([2, 3, 4, 5]);
        return {
          question: `${own ? `A rock has λ = ${num((la * scale) / 2)} GPa and μ = ${num((mu * scale) / 2)} GPa` : `${capital(stuff)} has λ = ${l} GPa and μ = ${m} GPa`}. Its density is not known. How many times as fast as a shake is a squeeze in it?`,
          right: { value: ratio, why: `The density cancels: √((λ + 2μ)/μ) = √${num((la + 2 * mu) / mu)} = ${num(ratio)}.` },
          wrong: [
            { value: ratio ** 2, why: "That is how the two stiffnesses compare. The speeds go with the root.", mistake: "grows-evenly", work: [`(λ + 2μ)/μ = ${num(ratio ** 2)}`] },
            { value: Math.sqrt(la / mu), why: "A squeeze feels λ + 2μ, not λ alone. It changes the shape as well as the volume.", mistake: "one-part-only", work: [`√(λ/μ) = ${num(Math.sqrt(la / mu))}`] },
            { value: Math.sqrt(3), why: "√3 is right when λ and μ are equal. Here they are not.", mistake: "special-as-rule", work: ["√3 = 1.73, as in many rocks"] },
          ],
          typed: { unit: "times", hint: "Write down both speeds and divide. What happens to the density?" },
          solution: ["The squeeze runs at √((λ + 2μ)/ρ) and the shake at √(μ/ρ). Divide the two, and ρ drops out.", `What is left is √((λ + 2μ)/μ) = √(λ/μ + 2) = √(${num(la / mu)} + 2) = √${num(la / mu + 2)}.`, `The root is ${num(ratio)}.`],
          sense: "It must be more than √2 = 1.41, for even with λ = 0 the squeeze still feels 2μ.",
          // By way of Poisson's ratio, found from a pulled rod.
          proof: () => { const q = -freeRod(la + 2 * mu, la)[1]; return Math.sqrt((2 - 2 * q) / (1 - 2 * q)); },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const vp = r.pick([5, 5.5, 6, 6.5, 7, 8, 8.5]), vs = r.pick([2.5, 2.8, 3, 3.2, 3.5, 4, 4.5]), q2 = (vp / vs) ** 2, v = (q2 - 2) / (2 * (q2 - 1));
        if (q2 < 2.4 || q2 > 5) return null;
        return {
          question: `In a layer of rock squeezes run at ${vp} km/s and shakes at ${vs} km/s. What is Poisson's ratio σ of this rock?`,
          right: { value: v, why: `(λ + 2μ)/μ = (${vp}/${vs})² = ${num(q2)}, so λ = ${num(q2 - 2)} μ. Then σ = λ/(2 (λ + μ)) = ${num(q2 - 2)} / ${num(2 * (q2 - 1))} = ${num(v)}.` },
          wrong: [
            { value: 0.25, why: "¼ belongs to a rock with λ = μ, where the ratio of the speeds is √3. Here it is another one.", mistake: "special-as-rule", work: ["σ = ¼, as in many rocks"] },
            { value: q2 / (2 * (q2 + 1)), why: `(${vp}/${vs})² is (λ + 2μ)/μ. Take away the 2 to get λ/μ.`, mistake: "stopped-early", work: [`λ/μ = ${num(q2)}`, `${num(q2)} / (2 × ${num(q2 + 1)}) = ${num(q2 / (2 * (q2 + 1)))}`] },
            { value: (vp / vs - 2) / (2 * (vp / vs - 1)), why: "The speeds have to be squared first. They are roots of the stiffnesses.", mistake: "grows-evenly", work: [`${vp}/${vs} = ${num(vp / vs)} in place of its square`] },
          ],
          typed: { unit: "", hint: "Square the ratio of the speeds. That is (λ + 2μ)/μ. How large is λ, counted in μ?" },
          solution: [`Divide the two speeds, and the density drops out: (${vp}/${vs})² = (λ + 2μ)/μ = ${num(q2)}.`, `So λ/μ = ${num(q2)} − 2 = ${num(q2 - 2)}.`, `σ = λ/(2 (λ + μ)). Divide top and bottom by μ: ${num(q2 - 2)} / (2 × ${num(q2 - 1)}) = ${num(v)}.`],
          sense: v > 0.3 ? "That is high for a rock. Cracks full of water or a little melt make the shakes slow and σ large." : v < 0.2 ? "That is low, as in rocks with much quartz." : "That is what a solid, dry rock has.",
          proof: () => solve((x) => { const mu = 1 / (2 * (1 + x)), la = x / ((1 + x) * (1 - 2 * x)); return (la + 2 * mu) / mu - q2; }, -0.5, 0.499),
        };
      }
      if (kind === 1) {
        const near = r.pick([12, 18, 24, 30, 36]), far = r.pick([80, 100, 120, 150, 180, 200, 250]), think = r.pick([2, 3, 4, 5]), v = far / s - near / p - think;
        if (v < 3) return null;
        return {
          question: `A warning station stands ${near} km from an earthquake, and a city ${far} km from it. Squeezes run at ${p} km/s, the dangerous shakes at ${s} km/s. The station notices the first squeeze, needs ${think} seconds to be sure, and warns the city by radio. How many seconds before the shakes does the warning reach the city?`,
          right: { value: v, why: `The shakes reach the city after ${num(far / s)} s. The warning goes out after ${num(near / p)} + ${think} = ${num(near / p + think)} s. That leaves ${num(v)} s.` },
          wrong: [
            { value: far / s - far / p - think, why: "You let the squeeze run to the city first. The station is much closer and hears it earlier. From there the radio is as good as instant.", mistake: "one-part-only", work: [`${num(far / s)} − ${num(far / p)} − ${think} ${equals([far / s, -far / p, -think], far / s - far / p - think)} ${num(far / s - far / p - think)} s`] },
            { value: far / s - near / p, why: `You left out the ${think} seconds that the station needs to be sure.`, mistake: "one-part-only", work: [`${num(far / s)} − ${num(near / p)} = ${num(far / s - near / p)} s`] },
            { value: far / s, why: "That is counted from the earthquake itself. The city hears of it only when the warning comes.", mistake: "stopped-early", work: [`${far} / ${s} = ${num(far / s)} s`] },
          ].filter((w) => w.value > 0),
          typed: { unit: "s", hint: "Start a clock at the earthquake. When does the warning go out? When do the shakes reach the city?" },
          solution: [`Start a clock at the earthquake. The squeeze is at the station after ${near} / ${p} = ${num(near / p)} s.`, `The station needs ${think} s more. Radio takes no time worth counting, so the city is warned at ${num(near / p + think)} s.`, `The shakes reach the city at ${far} / ${s} = ${num(far / s)} s.`, `The city has ${num(far / s)} − ${num(near / p + think)} ${equals([far / s, -(near / p + think)], v)} ${num(v)} s.`],
          sense: "Such systems run in Japan and Mexico. A few seconds are enough to stop trains and to get under a table.",
          proof: () => { let t = 0, warned = -1; const dt = 0.002; while (s * t < far) { t += dt; if (warned < 0 && p * (t - think) >= near) warned = t; } return t - warned; },
        };
      }
      const [vp, vs] = r.pick([[4.5, 2.4], [5, 2.8], [5.5, 3], [5.5, 3.2], [6, 3.2], [6, 3.5], [6.5, 3.6], [6.5, 3.8], [7, 3.8], [7, 4], [8, 4.3], [8, 4.5]] as const), dense = r.pick([2600, 2700, 2800, 2900, 3000, 3300]), v = (dense * (vp ** 2 - (4 / 3) * vs ** 2)) / 1000, la = (dense * (vp ** 2 - 2 * vs ** 2)) / 1000, mu = (dense * vs ** 2) / 1000, both = (dense * vp ** 2) / 1000;
      if (la < 5) return null;
      return {
        question: `In the rock far below a volcano squeezes run at ${vp} km/s and shakes at ${vs} km/s, and it has ${num(dense)} kg in each cubic meter. How stiff is it against squeezing from all sides? Give K in GPa.`,
        right: { value: v, why: `The shakes give μ = ρ × speed² = ${num(mu, 4)} GPa, and the squeezes give λ + 2μ = ${num(both, 4)} GPa. K = λ + 2μ/3 = ${num(both, 4)} − 4/3 × ${num(mu, 4)} = ${num(v)} GPa.` },
        wrong: [
          { value: both, why: "That is λ + 2μ, the stiffness that the squeeze feels. In a wave the sides are held, and that is not the same as being squeezed from all sides.", mistake: "wrong-entry", work: [`${num(dense)} × ${num(vp * 1000)}² = ${num(dense * vp ** 2 * 1e6)} N/m²`] },
          { value: la, why: "That is λ. To get K, two thirds of μ have to be added.", mistake: "stopped-early", work: [`${num(both, 4)} − 2 × ${num(mu, 4)} = ${num(la)} GPa`] },
          { value: (dense * (vp ** 2 - vs ** 2)) / 1000, why: "You took away μ once, and that is λ + μ. K is λ + 2μ less 4/3 of μ.", mistake: "wrong-entry", work: [`${num(both, 4)} − ${num(mu, 4)} = ${num((dense * (vp ** 2 - vs ** 2)) / 1000)} GPa`] },
        ],
        typed: { unit: "GPa", hint: "Square each speed and multiply by the density. That gives μ and λ + 2μ. Then K = λ + 2μ/3." },
        solution: [`From the shakes: μ = ρ × speed² = ${num(dense)} × ${num(vs * 1000)}² = ${num(mu * 1e9, 4)} N/m², or ${num(mu, 4)} GPa.`, `From the squeezes: λ + 2μ = ${num(dense)} × ${num(vp * 1000)}² = ${num(both * 1e9, 4)} N/m², or ${num(both, 4)} GPa.`, `So λ = ${num(both, 4)} − 2 × ${num(mu, 4)} = ${num(la)} GPa.`, `K = λ + 2μ/3 = ${num(la)} + ${num((2 * mu) / 3)} ${equals([la, (2 * mu) / 3], v)} ${num(v)} GPa.`],
        sense: "Nobody has ever held this rock. Two speeds and a density tell how it would behave in a press.",
        proof: () => { const la2 = solve((x) => Math.sqrt(((x + 2 * mu) * 1e9) / dense) - vp * 1000, 0, 1000); return pulls(la2 + 2 * mu, la2, [1 / 3, 1 / 3, 1 / 3])[0]; },
      };
    },
  },
  {
    id: "shakes-tell", name: "What sideways waves need, and what they tell", concept: true,
    spot: "Which materials carry sideways waves, which wave is meant, what happens at a border or at the surface, or how anybody can know what is deep inside the Earth.",
    teach: [
      "Stand in a line with friends, all holding hands. If the first one steps to the side, the next is pulled along, and then the next. A wave runs down the line, sideways. Now let go of the hands. The first one may step aside as often as you like, and nobody else will notice.",
      "In a solid the atoms hold hands: slide one layer, and it pulls the next. That is what μ says. In a liquid the layers slip past each other, and μ is zero. So a liquid carries no sideways wave through its inside, however dense it is.",
      "A squeeze needs less. One bumps the next, and that works without holding hands. So squeezes run through solids, liquids and gases.",
      "This makes the shake a tool. Where it arrives, the whole way was solid. Where it stays away and the squeeze still comes, something liquid lies between.",
    ],
    see: {
      demo: { plot: "quakeclock" },
      guess: "Rock that is partly melted resists shear less, so its σ is larger. Slide the ratio from 0.25 to 0.35 and watch both lines. Which one will move?",
      saw: "Only the line of the shake moves. It gets steeper, for the shake falls from 3.5 to 2.9 km/s. The squeeze stays where you set it. If the rock melted altogether, the shake would never arrive.",
    },
    plan: [
      "Ask which way the material moves: along the way of the wave, or across it.",
      "Across: something must pull the next layer back. Is there a stiffness against shear? In a solid yes, in a liquid or gas no.",
      "Along: only a resistance to squeezing is needed. Everything has that.",
      "At a surface other waves are possible. Ask what brings things back there.",
      "To find out what lies inside: which waves went in, and which came out?",
    ],
    say: {
      ask: "How do we know that the outer core of the Earth is liquid, when nobody has ever been there?",
      points: ["Earthquakes send squeezes and sideways waves through the Earth", "Sideways waves cannot run through a liquid", "On the far side squeezes arrive, but the direct sideways waves do not", "The edge of this shadow even tells how large the core is"],
      model: "Every large earthquake sends two kinds of wave through the Earth. Sideways waves need something that springs back when it is sheared, and a liquid does not. On the far side of the Earth stations receive the squeezes, but the direct sideways waves never arrive. So something liquid lies between. From where the shadow begins one can even work out how deep the core starts.",
    },
    step: "A shadow in the middle",
    make: fromCases({
      1: [
        (r) => {
          const [liquid, solid] = r.pick([["mercury", "ice"], ["olive oil", "glass"], ["molten iron", "cold iron"], ["seawater", "granite"], ["honey", "a sugar cube"]] as const);
          return {
            question: `Someone shakes a plate sideways, quickly and gently, against ${liquid} and against ${solid}. In which of them does a sideways wave run on through the inside?`,
            right: [`Only in ${solid}`, "It is solid, so each layer pulls the next one along when it is moved sideways. The liquid has no such springiness."],
            wrong: [["In both, since both are dense enough", "Being dense does not make a wave. Something has to pull each layer back, and a liquid does not do that when it is sheared.", "dense-decides"], [`Only in ${liquid}, because liquids are made for waves`, "The waves you think of run on the surface, and gravity brings them back. Through the inside of a liquid only squeezes run.", "waves-mixed"]],
            solution: ["A sideways wave means that one layer slides and pulls the next one along.", `For that the material must spring back when it is sheared: μ must not be zero. In ${solid} it is not.`, `In ${liquid} the layers slip past each other. It rubs a little, and that dies out after a short way. So no wave runs on.`],
            sense: "Turn a glass of water quickly. The glass turns, and the water inside stays nearly where it was.",
            because: "The speed of such a wave is √(μ/ρ), and with μ = 0 this is zero, whatever the density is.",
          };
        },
        (r) => {
          const [wave, right, wrong] = r.pick([["squeeze, the P wave,", "back and forth, along the way the wave goes", "sideways, across the way the wave goes"], ["shake, the S wave,", "sideways, across the way the wave goes", "back and forth, along the way the wave goes"]] as const), rock = r.pick(["granite", "basalt", "a thick layer of limestone", "a block of steel"]);
          return {
            question: `A ${wave} runs through ${rock}. How do the bits of the material move while it passes?`,
            right: [capital(right), wrong.startsWith("sideways") ? "They are pushed together and pulled apart, like the air in sound." : "They swing to the side, like a rope, and their volume does not change."],
            wrong: [[capital(wrong), "That is the other kind of wave. The two get mixed up easily, because both arrive from the same earthquake.", "waves-mixed"], ["They travel along with the wave", "Nothing travels with it but the push. Each bit moves a little and then comes back to its place, as a cork does on a pond.", "waves-mixed"]],
            solution: ["The material itself stays where it is. Only the push is handed on.", "In a squeeze each bit pushes the next one ahead of it. So it moves along the way of the wave.", "In a shake each bit pulls the next one to the side. So it moves across."],
            sense: "Both can be made with a long soft spring on the floor: push its end, or flick it to the side.",
            because: wrong.startsWith("sideways") ? "Its volume changes, and a movement straight across the way would push nothing together." : "Its volume does not change, and a movement along the way would push layers together.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), thing = r.pick(["The windows rattle softly", "The cups on the shelf click", "A dog jumps up", "The lamp hardly moves, but there is a dull thud"]);
          return {
            question: `${thing}. ${who} feels one short bump and, twenty seconds later, a strong swaying to and fro. What was that?`,
            right: ["One earthquake, first its squeeze and then its shake", "Both set out at the same moment. The squeeze is faster, and the shake, which moves the ground sideways, does more damage."],
            wrong: [["Two earthquakes, a small one and a large one", "One is enough. Every earthquake sends out both kinds of wave, and they do not run equally fast.", "one-part-only"], ["The wave came once through the air and once through the ground", "Sound in air makes only 340 m/s. From an earthquake far away it would come minutes later, if at all.", "waves-mixed"]],
            solution: ["An earthquake sends out squeezes and shakes together.", "The squeeze feels λ + 2μ, the shake only μ. So the squeeze is faster, and it is always the first to arrive.", "The later one sways the ground sideways. Twenty seconds between the two mean that the earthquake was more than a hundred kilometers away."],
            sense: "People who know this get under a table at the first bump.",
            because: "Closer to the source the two would have been felt at almost the same moment, and that is just what people there report.",
          };
        },
        (r) => {
          const [box, inside, test] = r.pick([["a sealed barrel", "how full it is", "knock on it from top to bottom"], ["a raw and a boiled egg", "which one is liquid inside", "spin both on the table"], ["a melon", "whether it is ripe", "tap it and listen"], ["a wall", "where the wooden beams are", "knock along it"]] as const);
          return {
            question: `To find out ${inside}, you do not open ${box}. You ${test}. Which way of finding out about the Earth is most like this?`,
            right: ["Watching which earthquake waves get through", "You send something through and listen to the answer. What comes out tells you what it met on the way."],
            wrong: [["Collecting the lava that comes out of volcanoes", "Lava is a sample that came out by itself, and only from the upper few hundred kilometers. The core begins at 2,900.", "must-be-seen"], ["Drilling a hole as deep as one can", "That is opening the box. The deepest hole is 12 km, less than a five hundredth of the way to the center.", "must-be-seen"]],
            solution: ["In both cases the inside stays closed.", "You start a movement on the outside and see how it comes back or comes through.", "For the Earth an earthquake does the knocking, and stations all around do the listening."],
            sense: "Doctors do the same with sound when they look at an unborn child.",
            because: "The waves have been through the whole inside, and no drill or volcano ever has.",
          };
        },
      ],
      2: [
        (r) => {
          const place = r.pick(["under a volcano", "under a mountain range with hot springs", "deep under an island"]);
          return {
            question: `Stations stand on both sides of a region. Waves of small earthquakes that pass ${place} arrive with their squeezes, but the sideways waves are missing. Waves that go around it bring both kinds. What lies there?`,
            right: ["A place where the rock is molten", "Squeezes get through a liquid and sideways waves do not. So there is liquid on that path."],
            wrong: [["A very dense piece of rock", "Dense rock is still solid and carries both kinds. Density only changes their speed.", "dense-decides"], ["Nobody can say without drilling there", "The missing wave says it. Only a liquid lets the one through and stops the other.", "must-be-seen"], ["An empty cave", "Air carries squeezes too weakly to pass them on into rock. Both waves would be missing.", "one-part-only"]],
            solution: ["Compare the two paths. Around the region everything is solid, for both waves arrive.", "Through the region only squeezes arrive. What lets squeezes pass and stops shakes has a K but no μ.", "That is a liquid. Under a volcano it is molten rock."],
            sense: "In this way the chambers of many volcanoes have been mapped, and one can watch them fill.",
            because: "If it were solid of any kind, μ would not be zero, and the sideways wave would come later but it would come.",
          };
        },
        (r) => {
          const km = r.pick([300, 500, 800]);
          return {
            question: `${km} km from a shallow earthquake the squeeze and the shake from the depth are weak, but then a slow rolling of the ground comes that is much stronger. Why has it lost so much less on the way?`,
            right: ["It spreads only along the surface, not into the depth", "Ten times as far away a wave in the depth has 100 times the area to fill, a wave on the surface only 10 times the length."],
            wrong: [["It is slower, and slow waves do not lose anything", "It is slower, that is true. But slowness does not save energy. What counts is how far the same energy is spread out.", "one-part-only"], ["Gravity lifts it again and again, as it does with waves on the sea", "It looks similar, but here the solid itself springs back. Gravity plays hardly any part.", "waves-mixed"]],
            solution: ["The energy of a wave from the depth spreads over a half ball. Its area grows with the square of the distance.", "A surface wave stays near the ground. It spreads along a circle, and that grows evenly with the distance.", "So close by, the waves from the depth win. Far away, the surface wave does."],
            sense: "It is slower than the shake by about 8 percent, so it also comes last.",
            because: "Compare a lamp in open space with a wave on a pond: the lamp gets dim with the square of the distance, the ring on the pond only with the distance itself.",
          };
        },
        (r) => {
          const what = r.pick(["the ice of a lake", "a frozen pond", "a sheet of sea ice"]);
          return {
            question: `On ${what} someone strikes the ice sideways with a hammer. An instrument in the ice 100 m away feels a sideways wave. Another one hangs in the water below, just as far away. What does it feel?`,
            right: ["At most a squeeze, but no sideways wave", "The water does not pull its next layer along when it is slid sideways. Only squeezes run through it."],
            wrong: [["The same sideways wave, only weaker", "It is not weaker, it is not there. The ice can slide back and forth on the water, and the water hardly notices.", "one-part-only"], ["A stronger sideways wave, because water is denser than ice", "Water is indeed a little denser. But without stiffness against shear there is no such wave.", "dense-decides"]],
            solution: ["In the ice each layer pulls on the next, for ice is solid. The wave runs.", "At the lower side the ice slides over the water. The water has μ = 0 and is not pulled along, apart from a little rubbing.", "If the ice also bends up and down, it pushes on the water, and that sends out squeezes. No sideways wave comes about."],
            sense: "Push a bowl of soup quickly to the side. The bowl goes, and the soup stays behind.",
            because: "In the equation for the turning of small pieces only μ stands on the right side, and with μ = 0 nothing in the water can start to turn.",
          };
        },
        (r) => {
          const depth = r.pick(["1,000", "2,000", "2,500"]);
          return {
            question: `${depth} km down the rock is much denser than near the ground, and yet earthquake waves run faster there. How can that be?`,
            right: ["The stiffness of the rock grows more than its density", "The pressure raises both. The speed is the root of stiffness divided by density, and the stiffness wins."],
            wrong: [["Denser rock hands a push on faster than light rock", "By itself density makes a wave slower. Lead is dense, and waves in it are slow.", "dense-decides"], ["It is hotter there, and heat makes waves run faster", "Heat makes rock softer, and waves slower. The pressure is stronger than that.", "sign-turned"]],
            solution: ["Look at the formula: speed = √(stiffness / density).", "Pressure pushes the atoms together. The rock gets denser by perhaps half.", "But the forces between the atoms grow much more steeply when they are pushed together. So the stiffness grows several times, and the speed goes up."],
            sense: "Because of this, waves bend upward again and come out far away.",
            because: "If density were what mattered, the speed would jump down where the light crust ends and the dense mantle begins, and in truth it jumps up there.",
          };
        },
      ],
      3: [
        (r) => {
          const who = r.pick(["Inge Lehmann", "Inge Lehmann, in 1936,"]), other = r.pick(["the slow tones in which the whole Earth rings after a great earthquake", "the ringing of the whole Earth, which lasts for weeks after a great earthquake"]);
          return {
            question: `${who} found a small core inside the liquid one, because weak squeezes came back from it. That alone did not tell whether it is solid. The proof came many years later, from ${other}. How can that show it?`,
            right: ["Because the tones depend on the stiffness against shear, and fit only a solid center", "A bell sounds according to everything it is made of. With a liquid center some tones would be lower than those that are measured."],
            wrong: [["Because sideways waves from an earthquake had finally been seen to pass straight through it", "To get there they would have to cross the liquid core, and that stops them. So another way was needed.", "one-part-only"], ["Because a solid center is denser, and the denser a thing is, the higher it rings", "More density alone makes a tone lower. And a liquid center could be just as dense. What tells the two apart is the stiffness against shear.", "dense-decides"]],
            solution: ["Sideways waves cannot be sent through the inner core in the simple way, for the liquid core around it stops them.", "But when the whole Earth rings, all of it moves, the center too.", "How high each tone is depends on K, μ and ρ at every depth. One works the tones out for a liquid and for a solid center and compares.", "Only with a μ that is not zero in the center do the measured tones come out."],
            sense: "A cracked bell and a sound one can be told apart from across the street. It is the same idea.",
            because: "The squeezes that bounce back show only that something changes there, such as the density, and both a solid and a denser liquid could do that.",
          };
        },
        (r) => {
          const [from, to] = r.pick([["seawater", "the rock of the sea floor"], ["water in a pool", "its thick steel wall"], ["the liquid core", "the solid mantle above it"], ["a lake", "the granite below it"]] as const);
          return {
            question: `A squeeze runs through ${from} and strikes ${to} at a slant. In the solid one then finds not only a squeeze but also a shake, though the liquid cannot carry any. Where does it come from?`,
            right: ["The slanted push also moves the solid's edge sideways", "The solid springs back against shear. So once its edge is moved out of square, a sideways wave runs on."],
            wrong: [["It was in the liquid all along, too weak to be noticed", "In the liquid μ is zero, so there is no such wave at all, not even a weak one.", "waves-mixed"], ["The squeeze turns into a shake because it gets slower", "Speed does not make the difference. A shake is another kind of movement, and it is started at the border.", "waves-mixed"]],
            solution: ["Inside one material each kind keeps to itself. At a border the two sides must fit together.", "A squeeze that comes in at a slant presses the border unevenly: here a hill of pressure, there a valley, and they run along the border.", "This pushes the edge of the solid down and also out of square. The solid answers to both: a squeeze and a shake set out."],
            sense: "If the squeeze strikes straight on, the border is pushed evenly, and no shake is born.",
            because: "The energy of the new shake is missing in the squeeze that goes on and in the one that is thrown back, so it is made at the border and not brought along.",
          };
        },
        (r) => {
          const sum = r.pick(["Someone twists, hits and bends a large block of steel at one end, all at once", "An explosion tears the rock in an uneven way", "A crack opens suddenly in a large block of glass"]);
          return {
            question: `${sum}. The movement is as tangled as can be. How many different speeds do the waves have that run away through the inside?`,
            right: ["Two, one for squeezes and one for shakes", "Every movement can be split into a part that changes volumes and a part that turns small pieces. The one runs as a squeeze, the other as a shake."],
            wrong: [["As many as there are different movements in it", "However tangled it is, each piece of it obeys the same equation, and this one knows only two speeds.", "moved-not-strained"], ["Three, one for each direction of space", "There are three directions to move in: one along the way and two across. But both ways across have the same speed when the solid is alike in all directions.", "special-as-rule"]],
            solution: ["Ask how the volume changes: take the divergence of the equation. It runs as a wave at √((λ + 2μ)/ρ).", "Ask how small pieces turn: take the curl. That runs as a wave at √(μ/ρ).", "If neither the volume changes nor anything turns, there is no force at all, and nothing is left that could run.", "So there is no third speed inside."],
            sense: "In a crystal it is different. There the two ways across are not alike, and there are three speeds.",
            because: "In experiments on a block of glass or steel two arrivals are seen, whatever the hammer does, and only their strength changes.",
          };
        },
        (r) => {
          const [low, high] = r.pick([["1.7", "1.9"], ["1.73", "2.0"], ["1.75", "1.95"]] as const), what = r.pick(["Under a region with new hot springs", "Below a volcano that has been quiet for long", "In a layer under a city"]);
          return {
            question: `${what} the squeeze used to be ${low} times as fast as the shake. Now it is ${high} times as fast. What may have happened to the rock?`,
            right: ["It now has some liquid in it", "A little liquid takes away much of the stiffness against shear but little of the stiffness against squeezing. So the shake is slowed more."],
            wrong: [["It has become denser", "The density holds back both waves by the same factor. The ratio of the two speeds would not change.", "dense-decides"], ["It has become harder and drier", "Then the shake would have gained the most, and the ratio would have become smaller.", "sign-turned"]],
            solution: ["The ratio is √((λ + 2μ)/μ) = √(λ/μ + 2). The density has dropped out.", "It has grown, so λ/μ has grown. The rock now resists shear less, compared with squeezing.", "That is what a liquid between the grains does. It holds against a squeeze and gives way to a slide."],
            sense: "If it melted altogether, μ would be zero and the ratio would have no limit.",
            because: "Think of a sponge full of water in a tight bag: it is as hard to squeeze as water, and as easy to shear as a sponge.",
          };
        },
      ],
    }),
  },
  {
    id: "stress-crowds", name: "Stress crowds at sharp corners",
    spot: "There is a hole, a scratch or a crack, with a size and a tip radius. The question is how much higher the stress is there, at which pull it breaks, or when a crack begins to run.",
    teach: [
      "Imagine a wide street full of people walking, and a wall across a part of it. Those who would have walked where the wall is must go around, and they crowd right at its end. A pull in a plate is like that. It cannot cross a crack, so it goes around, and it crowds at the tip.",
      "How badly it crowds depends on two lengths: how much must go around, and how sharply it must turn. That is a, the depth of the scratch, and r, the radius of its tip. The stress there is about 2 √(a/r) times as high as elsewhere.",
      "Because of the root, a scratch four times as deep is only twice as bad. But r can be tiny. A scratch of a hundredth of a millimeter with a tip a few atoms wide makes the stress more than a hundred times higher. So a pane can be nearly whole and still break at a hundredth of its true strength.",
      "Whether a crack then runs is a matter of energy. New surface costs as much for each millimeter. The strain that is set free grows with the square of the length. So a short crack stays, and beyond a certain length it runs by itself.",
    ],
    plan: [
      "Find a, the depth of the scratch or half the length of a hole, and r, the radius of its tip.",
      "Put both in the same unit. Then divide.",
      "Take the root, times 2. That is the factor.",
      "Stress at the tip = factor × stress far away. For a round hole the factor is 3.",
      "If the breaking stress is given, turn it around: the pull may be the breaking stress divided by the factor.",
    ],
    say: {
      ask: "Why can you snap a pane of glass neatly along a line that you have only scratched?",
      points: ["The scratch hardly takes any glass away", "The pull that it cuts off must go around and crowds at its tip", "The tip is only some atoms wide, so the stress there is very many times higher", "The bonds break there first, and the crack runs on along the scratch"],
      model: "The scratch takes away next to nothing. But the pull cannot cross it. It has to go around, and all of it crowds at the tip of the scratch. The tip is very sharp, only some atoms wide, so the stress there is perhaps a hundred times as high as in the rest of the pane. There the bonds tear first, and the crack runs on right where I scratched.",
    },
    step: "Glass and cracks",
    make: (r, level): Made | null => {
      const who = r.pick(PEOPLE), micro = (nm: number) => (nm === 1000 ? "1 micrometer" : `${num(nm / 1000)} micrometers`);
      const thing = r.pick(["window pane", "drinking glass", "phone screen", "glass shelf", "aquarium wall", "lens"]);
      if (level === 1) {
        if (r.chance(0.7)) {
          const root = r.pick([5, 10, 15, 20, 25, 30, 40, 50, 60, 70, 80, 100]), tip = r.pick([1, 2, 4, 5]), a = root * root * tip, v = 2 * root;
          if (a < 400 || a > 50000) return null;
          return {
            question: `A scratch in ${an(thing)} is ${micro(a)} deep. Its tip has a radius of ${tip} ${tip === 1 ? "nanometer" : "nanometers"}. How many times higher is the stress at the tip? Use 2 √(a/r).`,
            right: { value: v, why: `a/r = ${num(a)} / ${tip} = ${num(root * root)}, its root is ${root}, and twice that is ${v}.` },
            wrong: [
              { value: 2 * Math.sqrt(root * root / 1000), why: `You divided micrometers by nanometers. ${micro(a)} are ${num(a)} nanometers.`, mistake: "small-units", work: [`2 × √(${num(a / 1000)} / ${tip}) = ${num(2 * Math.sqrt((root * root) / 1000))}`] },
              { value: root, why: "The 2 in front is missing. The stress is twice the root.", mistake: "stopped-early", work: [`√${num(root * root)} = ${root}`] },
              { value: 2 * root * root, why: "The root is missing. The stress does not grow evenly with the depth.", mistake: "grows-evenly", work: [`2 × ${num(root * root)} = ${num(2 * root * root)}`] },
            ],
            typed: { unit: "times", hint: "Bring both lengths to nanometers first." },
            solution: [`Same unit first: ${micro(a)} = ${num(a)} nanometers.`, `a/r = ${num(a)} / ${tip} = ${num(root * root)}. The depth is that many times the radius of the tip.`, `√${num(root * root)} = ${root}, and 2 × ${root} = ${v}.`],
            sense: `So the glass breaks at a tiny part of the pull that its bonds could hold, though the scratch is ${a < 10000 ? "too fine to be seen" : "less deep than a hair is thick"}.`,
            proof: () => solve((f) => tip * (f / 2) ** 2 - a, 0, 1000),
          };
        }
        const S = r.pick([20, 30, 40, 50, 60, 70, 80]), d = r.pick([5, 8, 10, 12]), W = r.pick([300, 400, 500, 800]);
        return {
          question: `A steel plate ${W} mm wide is pulled with ${S} N on each square millimeter. ${who} drills a small round hole of ${d} mm into its middle. How large is the stress right at the edge of the hole, where it is highest, in N/mm²?`,
          right: { value: 3 * S, why: `Beside a small round hole it is three times as high: 3 × ${S} = ${3 * S} N/mm².` },
          wrong: [
            { value: S, why: "That is the stress far from the hole. What the hole cannot carry must go around, and it crowds at the edge.", mistake: "too-small", work: [`The hole is only ${d} of ${W} mm wide, so the stress stays ${S}`] },
            { value: 2 * S, why: "The full rule is 1 + 2 √(a/r), and for a round hole a = r. So there is a 1 to add.", mistake: "stopped-early", work: [`2 × √1 × ${S} = ${2 * S}`] },
          ],
          typed: { unit: "N/mm²", hint: "What is the factor for a small round hole?" },
          solution: ["A hole cannot carry any pull. What would have gone through it goes around, close by its edge.", "The rule for an egg-shaped hole is 1 + 2 √(a/r). A round hole has a = r, so it gives 1 + 2 = 3.", `3 × ${S} = ${3 * S} N/mm².`],
          sense: `It does not matter how small the hole is, as long as the plate is much wider. ${3 * S > 200 ? "Here the steel at the edge may already begin to slip." : ""}`.trim(),
          // The stress around a round hole along the line across the pull is S/2 × (2 + (c/x)² + 3 (c/x)⁴): balance fixes it. What the hole cuts out must be found beside it.
          proof: () => { const f = (x: number) => 0.5 * (x ** -2 + 3 * x ** -4), extra = area(f, 1, 60, 4000) + 0.5 / 60; return S * (1 + f(1)) * Math.round(extra); },
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2), tip = r.pick([1, 2, 3, 4, 5]);
        if (kind === 0) {
          const a = r.pick([500, 800, 1000, 1500, 2000, 3000, 5000, 8000, 10000]), S = r.pick([10, 15, 20, 25, 30, 40]), f = 2 * Math.sqrt(a / tip), v = f * S;
          if (v > 6500) return null;
          return {
            question: `A load bends ${an(thing)} and stretches one side of it with ${S} N on each square millimeter. A scratch there is ${micro(a)} deep, with a tip of ${tip} nm radius. How large is the stress at the tip, in N/mm²?`,
            right: { value: v, why: `The factor is 2 × √(${num(a)}/${tip}) = ${num(f)}, and ${num(f)} × ${S} = ${num(v)} N/mm².` },
            wrong: [
              { value: f, why: "That is the factor. Multiply the stress by it.", mistake: "stopped-early", work: [`2 × √(${num(a)}/${tip}) = ${num(f)}`] },
              { value: S, why: "The scratch takes away hardly any glass, that is true. But the pull that it cuts off crowds at its tip.", mistake: "too-small", work: [`It stays ${S}`] },
              { value: (v / f) * 2 * (a / tip), why: "The root is missing. The factor grows with the root of the depth.", mistake: "grows-evenly", work: [`2 × ${num(a / tip)} × ${S} = ${num(2 * (a / tip) * S)}`] },
            ],
            typed: { unit: "N/mm²", hint: "First the factor 2 √(a/r), with both lengths in nanometers." },
            solution: [`${micro(a)} = ${num(a)} nm, so a/r = ${num(a)} / ${tip} = ${num(a / tip)}.`, `The factor is 2 × √${num(a / tip)} = ${num(f)}.`, `At the tip the stress is ${num(f)} × ${S} = ${num(v)} N/mm².`],
            sense: `The bonds of glass give way at about 7,000 N/mm². ${v > 3500 ? "This is already more than half of it." : "So this glass still holds."}`,
            proof: () => solve((q) => ((q / S / 2) ** 2) * tip - a, 0, 1e5),
          };
        }
        if (kind === 1) {
          const a = r.pick([600, 1000, 1600, 2500, 3600, 5000, 8000, 10000, 20000]), f = 2 * Math.sqrt(a / tip), v = 7000 / f;
          return {
            question: `The bonds in glass give way at about 7,000 N on each square millimeter. ${capital(an(thing))} has a scratch ${micro(a)} deep, with a tip of ${tip} nm radius. At which pull, in N/mm², does it break?`,
            right: { value: v, why: `At the tip the stress is 2 × √(${num(a)}/${tip}) = ${num(f)} times as high. So 7,000 / ${num(f)} = ${num(v)} N/mm² are enough.` },
            wrong: [
              { value: 7000, why: "That is what a flawless piece would hold. At the tip of the scratch this stress is reached much earlier.", mistake: "too-small", work: ["The scratch is far too small to matter"] },
              { value: 14000 / f, why: "The 2 in the factor is missing.", mistake: "stopped-early", work: [`√(${num(a)}/${tip}) = ${num(f / 2)}`, `7,000 / ${num(f / 2)} = ${num(14000 / f)}`] },
              { value: 7000 / (2 * (a / tip)), why: "The root is missing. It would be much worse if the stress went evenly with the depth.", mistake: "grows-evenly", work: [`7,000 / (2 × ${num(a / tip)}) = ${num(3500 / (a / tip))}`] },
            ],
            typed: { unit: "N/mm²", hint: "How many times higher is the stress at the tip? There it must reach 7,000." },
            solution: [`a/r = ${num(a)} / ${tip} = ${num(a / tip)}, so the factor is 2 × √${num(a / tip)} = ${num(f)}.`, "It breaks when the stress at the tip reaches 7,000 N/mm².", `The pull far away is then 7,000 / ${num(f)} = ${num(v)} N/mm².`],
            sense: "Real panes break at some tens of N on each square millimeter. Fresh, very thin glass fibers hold thousands.",
            proof: () => solve((q) => 2 * q * Math.sqrt(a / tip) - 7000, 0, 7000),
          };
        }
        const S = r.pick([20, 25, 28, 35, 40, 50, 70, 100, 140]), f = 7000 / S, a = tip * (f / 2) ** 2, v = a / 1000;
        return {
          question: `${capital(an(thing))} broke at a pull of only ${S} N/mm², though its bonds could hold 7,000. Under the microscope the tip of the scratch where it began has a radius of ${tip} nm. How deep was the scratch, in micrometers?`,
          right: { value: v, why: `The stress at the tip was 7,000 / ${S} = ${num(f)} times higher. So √(a/r) = ${num(f / 2)}, a = ${num((f / 2) ** 2)} × ${tip} = ${num(a)} nm, which is ${num(v)} micrometers.` },
          wrong: [
            { value: (tip * f * f) / 1000, why: "The 2 was left out. First halve the factor, then square it.", mistake: "stopped-early", work: [`${num(f)}² × ${tip} = ${num(tip * f * f)} nm`] },
            { value: a, why: "That is the depth in nanometers. A micrometer has 1,000 of them.", mistake: "small-units", work: [`${num((f / 2) ** 2)} × ${tip} = ${num(a)}`] },
            { value: (tip * f) / 2 / 1000, why: "On the way back the root turns into a square.", mistake: "grows-evenly", work: [`${num(f / 2)} × ${tip} = ${num((tip * f) / 2)} nm`] },
          ],
          typed: { unit: "micrometers", hint: "How many times higher must the stress at the tip have been? Turn 2 √(a/r) around." },
          solution: [`At the tip it must have been 7,000 N/mm², so ${num(f)} times as much as in the pane.`, `2 √(a/r) = ${num(f)}, so √(a/r) = ${num(f / 2)} and a/r = ${num((f / 2) ** 2)}.`, `a = ${num((f / 2) ** 2)} × ${tip} nm = ${num(a)} nm = ${num(v)} micrometers.`],
          sense: `A hair is about 70 micrometers thick. ${v < 5 ? "Such a scratch cannot be seen without a microscope." : v < 30 ? "You would hardly notice such a scratch." : "You could just feel such a scratch with a fingernail."}`,
          proof: () => solve((q) => 2 * Math.sqrt((q * 1000) / tip) * S - 7000, 0, 1e6),
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const c = r.pick([4, 6, 8, 10, 12, 16, 20, 24, 30, 40]), k = r.pick([1, 2, 3, 4, 5]), v = c / (2 * k), unit = r.pick(["in the edge of a pane", "in a cast iron pipe", "in the wall of a ceramic cup", "in a plastic window"]);
        if (v < 1.5 || v > 40) return null;
        return {
          question: `A crack ${unit} costs ${c} units of energy for each millimeter that it grows. By having a length L, in mm, it has set free ${k === 1 ? "" : `${k} × `}L² units of strain energy. From which length on does it run by itself?`,
          right: { value: v, why: `One more tiny step d costs ${c} d and brings in ${num(2 * k)} L d. They are equal at L = ${c} / ${num(2 * k)} = ${num(v)} mm.` },
          wrong: [
            { value: c / k, why: `At that length everything it has set free would just pay for everything it has cost. But it runs as soon as the next step pays, and that is earlier.`, mistake: "one-part-only", work: [`${c} L = ${k === 1 ? "" : `${k} `}L², so L = ${num(c / k)}`] },
            { value: Math.sqrt(c / k), why: "You compared the cost of one millimeter with all the energy that was set free so far. Compare one step with one step.", mistake: "stopped-early", work: [`${k === 1 ? "" : `${k} × `}L² = ${c}, so L = ${num(Math.sqrt(c / k))}`] },
            { value: (2 * k) / c, why: "The fraction is upside down. If the surface costs more, the crack must be longer before it runs.", mistake: "upside-down", work: [`${num(2 * k)} / ${c} = ${num((2 * k) / c)}`] },
          ],
          typed: { unit: "mm", hint: "What does the next tiny step cost? What does it bring in? The slope of L² is 2 L." },
          solution: [`A step from L to L + d costs ${c} × d.`, `It sets free ${k === 1 ? "" : `${k} × `}(L + d)² − ${k === 1 ? "" : `${k} × `}L² = ${num(2 * k)} L d, and a rest with d² that is far smaller.`, `The step pays for itself when ${num(2 * k)} L is as large as ${c}: L = ${num(v)} mm.`, "Shorter cracks stay as they are. Longer ones gain more with every step, so nothing stops them."],
          sense: "Pull harder, and more is set free by the same crack. So the critical length gets shorter.",
          proof: () => { const total = (L: number) => c * L - k * L * L; let top = 0; for (let L = 0; L < 100; L += 0.001) if (total(L) > total(top)) top = L; return top; },
        };
      }
      if (kind === 1) {
        const a = r.pick([2, 3, 4, 5, 6, 8, 10]), tip = r.pick([0.005, 0.01, 0.02]), hole = r.pick([2, 3, 4, 5]), S = r.pick([10, 15, 20, 25, 30]), before = 2 * Math.sqrt(a / tip) * S, v = 2 * Math.sqrt((a + hole) / hole) * S;
        return {
          question: `A crack ${a} mm deep runs into the edge of a steel plate that is pulled with ${S} N/mm². Its tip has a radius of ${tip} mm. ${who} drills a round hole of ${hole} mm radius that takes the sharp tip away, so that the crack now ends in the hole, ${a + hole} mm deep. How large is the stress at its end now, in N/mm²? Use 2 √(a/r).`,
          right: { value: v, why: `Now a = ${a + hole} mm and r = ${hole} mm: 2 × √(${a + hole}/${hole}) × ${S} = ${num(v)} N/mm². Before it was ${num(before)}.` },
          wrong: [
            { value: before, why: "That is the stress before the drilling. The hole makes the crack a little deeper, but its end is now round, and that counts far more.", mistake: "one-part-only", work: [`2 × √(${a}/${tip}) × ${S} = ${num(before)}`] },
            { value: 2 * Math.sqrt((a + hole) / tip) * S, why: "You took the new depth with the old tip. The sharp tip has been drilled away.", mistake: "one-part-only", work: [`2 × √(${a + hole}/${tip}) × ${S} = ${num(2 * Math.sqrt((a + hole) / tip) * S)}`] },
            { value: 2 * ((a + hole) / hole) * S, why: "The root is missing.", mistake: "grows-evenly", work: [`2 × ${num((a + hole) / hole)} × ${S} = ${num(2 * ((a + hole) / hole) * S)}`] },
          ],
          typed: { unit: "N/mm²", hint: "Both lengths have changed. Which depth and which radius does the crack have now?" },
          solution: [`Before: 2 × √(${a}/${tip}) = ${num(before / S)} times ${S}, which is ${num(before)} N/mm². ${before > 500 ? "Ordinary steel cannot hold that, so the crack would run on." : "With many loads one after the other the crack would creep on."}`, `After the drilling the crack is ${a + hole} mm deep, and its end is round with r = ${hole} mm.`, `The factor is 2 × √(${a + hole}/${hole}) = ${num(v / S)}.`, `${num(v / S)} × ${S} = ${num(v)} N/mm².`],
          sense: `The crack has become longer, and yet the stress at its end is ${num(before / v, 2)} times lower. This is really done to stop cracks in ships and machines until they can be repaired.`,
          proof: () => solve((q) => hole * (q / S / 2) ** 2 - (a + hole), 0, 1e4),
        };
      }
      const k1 = r.pick([4, 9, 16, 25]), k2 = r.pick([1, 4, 9, 16]), v = Math.sqrt(k1 / k2), S = r.pick([20, 30, 40, 50, 60, 90, 120]);
      if (k1 === k2) return null;
      return {
        question: `Two rods of the same glass each have one scratch. The scratch in the second rod is ${k1} times as deep as in the first, and its tip is ${k2 === 1 ? "just as sharp" : `${k2} times as wide`}. The first rod breaks at ${S} N/mm². At how many N/mm² does the second one break?`,
        right: { value: S / v, why: `The factor 2 √(a/r) changes by √(${k1}/${k2}) = ${num(v)}. So the rod breaks at ${S} / ${num(v)} = ${num(S / v)} N/mm².` },
        wrong: [
          { value: (S * k2) / k1, why: "Depth and radius stand under a root. Their factors have to go through it first.", mistake: "grows-evenly", work: [`${S} × ${k2}/${k1} = ${num((S * k2) / k1)}`] },
          { value: S * v, why: v > 1 ? "The stress at the tip is higher now, so a smaller pull is enough to break it." : "The stress at the tip is lower now, so it takes a larger pull to break it.", mistake: "upside-down", work: [`${S} × ${num(v)} = ${num(S * v)}`] },
          { value: S / Math.sqrt(k1), why: "You used the depth alone. The tip is wider too, and that makes it less bad.", mistake: "one-part-only", work: [`${S} / √${k1} = ${num(S / Math.sqrt(k1))}`] },
          { value: S, why: "The glass is the same, but its strength depends on its worst scratch.", mistake: "too-small", work: [`Same glass, same strength: ${S}`] },
        ],
        typed: { unit: "N/mm²", hint: "By which factor does 2 √(a/r) change? What does that do to the pull that it can bear?" },
        solution: [`The stress at the tip is 2 √(a/r) times the pull. Here a/r changes by ${k1}/${k2} = ${num(k1 / k2)}.`, `The root of that is ${num(v)}. So at the same pull the stress at the tip is ${v < 1 ? "only " : ""}${num(v)} times as high as in the first rod.`, `The bonds break at the same stress at the tip. So the pull must be ${v > 1 ? "smaller" : "larger"} by this factor: ${S} / ${num(v)} = ${num(S / v)} N/mm².`],
        sense: v > 1 ? "The second rod is the weaker one, though nobody could tell by looking at the glass." : "The deeper scratch is the less dangerous one here, because its tip is so much blunter.",
        proof: () => { const tipStress = (pull: number, a: number, rad: number) => 2 * pull * Math.sqrt(a / rad); return solve((q) => tipStress(q, 3000 * k1, 2 * k2) - tipStress(S, 3000, 2), 0, 1e4); },
      };
    },
  },
  {
    id: "what-comes-back", name: "What comes back, and when", concept: true,
    spot: "Something is pulled, pressed or bent and then let go. The question is what returns at once, what later, what never, and what the material is like afterward.",
    teach: [
      "Think of three helpers inside a material. The first is a spring. It gives at once and comes back at once. The second is a spring that sits in honey. It gives slowly and comes back slowly, but all the way. The third is a sledge on snow. It moves as long as it is pushed, and nothing calls it home.",
      "Every solid has some of each. Steel under a small load is nearly all spring. Foam and many plastics have a good deal of the slow spring. Putty and honey have the sledge: they flow, even under the smallest push, if only you wait.",
      "Metals have a sledge of a special kind. It is frozen to the ground until the push is strong enough. Then layers of atoms slip, and what has slipped stays. The spring in the metal is still whole, so when you let go, its part comes back. And because the slipping has tangled the faults in the crystal, the metal now holds more than before.",
      "Glass has no sledge at all. It is spring up to the end, and then it breaks.",
    ],
    see: {
      demo: { plot: "puttycreep" },
      guess: "Set the flow to zero and leave the two springs as they are. When the pull ends after 20 seconds, what will the curve do: drop to zero at once, drop a little and then creep back, or stay where it is? Then try it with flow alone.",
      saw: "It drops at once by the part of the quick spring, and the rest creeps back within some fifteen seconds. In the end nothing is left. With flow alone it climbs evenly for as long as you pull, and then stays there for ever.",
    },
    plan: [
      "Let go in your mind. What comes back at once? That is the plain spring.",
      "Now wait. What comes back later? That is the slow spring.",
      "What stays for good? Then layers have slipped, or the stuff has flowed.",
      "Did it need a certain least force? Yes: slipping, as in metals. No: flow, as in putty.",
      "For the next load remember: a metal that has slipped holds more, and a crack that has begun holds less.",
    ],
    say: {
      ask: "You bend a paper clip far and let go. It moves back a little, but it stays bent. What has happened inside?",
      points: ["Two things happened at once: the atoms were pulled apart a little, and layers have slipped", "The pulled bonds spring back, and that is the part that returns", "Slipped layers fit their new neighbors just as well as the old ones, so nothing pulls them home", "That is the part that stays"],
      model: "Two things have happened. Everywhere the bonds between the atoms were stretched a little, and in some places whole layers of atoms have slipped along each other. When I let go, the bonds spring back, and so the clip moves back a bit. But a layer that has slipped by a full row sits just as well in its new place. Nothing pulls it home, so that part of the bend stays.",
    },
    step: "What stays and what comes back",
    make: fromCases({
      1: [
        (r) => {
          const [act, right, whyR, kind] = r.pick([
            ["You bend a spoon, and it stays bent", "Layers of atoms have slipped", "The slipped layers fit their new neighbors as well as the old ones, so nothing pulls them back.", "slip"],
            ["You sit down on a memory foam pillow and get up. A minute later the dent is gone", "It is a spring with a delay", "All of it comes back, so it is elastic. It only takes its time.", "slow"],
            ["You stretch a rubber band and let go, and it snaps back", "It is a plain spring", "All of it comes back, and at once.", "quick"],
            ["You leave a ball of silicone putty on the table, and after an hour it is a flat puddle", "It has flowed", "The chains have slid past each other under its own small weight, and they do not go back.", "flow"],
          ] as const);
          const all: [string, string, string][] = [["Layers of atoms have slipped", kind === "flow" ? "Slipping needs a certain least force. Here its own small weight was enough, given time." : "What has slipped stays for good. Here all of it came back.", "slip"], ["It is a spring with a delay", "Then all of it would come back, only later.", "slow"], ["It is a plain spring", "Then all of it would have come back at once.", "quick"], ["It has flowed", kind === "slip" ? "Flowing happens under any load, if one waits. A spoon in a drawer keeps its shape for a hundred years." : "What has flowed does not come back.", "flow"]];
          return {
            question: `${act}. What have you seen?`,
            right: [right, whyR],
            wrong: all.filter((w) => w[2] !== kind).map(([t, why]) => [t, why, "kinds-of-giving"]),
            solution: ["Ask the first question: does it come back in the end?", kind === "quick" || kind === "slow" ? "It does, so it is a spring of some sort." : "It does not, so something has moved to a new place: slipped or flowed.", kind === "quick" ? "The second question: when? At once, so it is a plain spring." : kind === "slow" ? "The second question: when? After a while, so something slows it down, like honey around a spring." : kind === "slip" ? "The second question: does it need a certain force? Yes, a light push leaves the spoon as it was. So layers have slipped." : "The second question: does it need a certain force? No, its own weight was enough, given time. So it has flowed."],
            sense: "The same stuff can do several of these, each under its own conditions.",
            because: kind === "slip" ? "Push the spoon with a tenth of the force, however long, and it goes straight again. So neither time nor a small push was enough." : kind === "flow" ? "Leave it for two hours, and it is flatter still. A spring would have come to an end at some shape." : kind === "slow" ? "Look at the pillow the next morning: nothing is left of the dent. So nothing in it has moved to a new place for good." : "Stretch it a hundred times, and it has the same length each time you let go, without any waiting.",
          };
        },
        (r) => {
          const [a, b] = r.pick([["a wire coat hanger", "a glass rod"], ["a strip of tin", "a strip of window glass"], ["a copper pipe", "a clay pipe"], ["a spoon", "a china plate"]] as const);
          return {
            question: `You bend ${a} and ${b} farther and farther. The first one stays bent, and the second one breaks all at once. What is the difference inside?`,
            right: ["In the metal, layers of atoms can slip", "Metals are crystals with neat layers and faults that let them slip. In glass and clay there is no such way out, so the bonds tear."],
            wrong: [["The bonds in the metal are much stronger", "The bonds of glass are strong enough. A flawless thread of glass holds more than most metals. It just has no way to give.", "strong-spring-wins"], ["The metal is softer everywhere, so it flows like honey", "Then it would sag under its own weight in time. It gives only beyond a certain force.", "kinds-of-giving"]],
            solution: ["At first both are springs, and both would come back.", "In the metal, layers of atoms begin to slip at some force. It gets a new shape without losing its hold.", "In glass or clay nothing can slip. The stress grows until it is too much for the bonds at the worst scratch, and then a crack runs."],
            sense: "Glass makers and smiths know it: cold glass is cut by breaking, cold metal by bending.",
            because: "Look at the broken edges: glass pieces fit together exactly as before, while a torn metal strip has become longer and thinner there.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), [thing, F1, F2] = r.pick([["a steel wire", 100, 200], ["a steel spring", 10, 20], ["a steel bar", 5000, 10000]] as const);
          return {
            question: `${who} pulls on ${thing} with ${num(F1)} N, then with ${num(F2)} N, and lets go each time. It always goes back to its old length. After a still stronger pull it stays a little longer than before. What did the last pull do that the others did not?`,
            right: ["It made layers of atoms slip, and those do not go back", "Below a certain stress only the bonds are stretched, and they spring back. Beyond it some layers slip into new places."],
            wrong: [["It broke some of the bonds, so the steel is weaker now", "The bonds have changed partners and are as many as before. The steel now holds even more than it did.", "kinds-of-giving"], ["Nothing new, for the smaller pulls also left it a little longer", "They did not, as was seen each time. Below the limit all of it comes back.", "kinds-of-giving"]],
            solution: ["Small pulls stretch the bonds. Let go, and they are as before.", "From a certain stress on, layers begin to slip along slanted planes, where a pull hides the greatest shear.", "A layer that has moved on by a whole row fits just as well there. So this part stays."],
            sense: "Car bodies are pressed into shape in this way, and springs are built so that they never get there.",
            because: "If the last pull had only stretched the bonds more, they would have come back as before, for a stretched bond has just one length at rest.",
          };
        },
        (r) => {
          const [stuff, quick, slow] = r.pick([["Silicone putty", "It bounces like a rubber ball when you throw it", "It becomes a puddle when you leave it"], ["Toy slime", "It snaps in two when you jerk it", "It runs through your fingers when you hold it"], ["Pitch, a kind of tar,", "It breaks like glass under a hammer", "It drips from a funnel, one drop in ten years"]] as const);
          return {
            question: `${stuff} is strange. ${quick}. ${slow}. Is it a solid or a liquid?`,
            right: ["It depends on how long the push lasts", "In a short time its parts cannot slide past each other, and in a long time they can."],
            wrong: [["A solid, because it can bounce or break", "That is true for a short blow. Given time, it takes any shape, and no solid with a lasting stiffness does that.", "one-part-only"], ["A liquid that pretends to be solid because it is so dense", "Its density has nothing to do with it. What counts is how fast its parts can slide past each other.", "dense-decides"]],
            solution: ["Its parts can slide past each other, but slowly.", "In a quick blow there is no time for that. So it acts as a spring, like a solid.", "Under a small steady load there is time. So it flows, like a liquid."],
            sense: "Even glaciers do it: the ice cracks under an ax, and the whole glacier flows down its valley.",
            because: "Film it in slow motion or speed the film up, and the same stuff looks like the one or the other.",
          };
        },
      ],
      2: [
        (r) => {
          const top = r.pick([250, 280, 300, 320]), more = top + r.pick([40, 60, 80]), thing = r.pick(["steel bar", "steel rod", "strip of steel"]);
          return {
            question: `A ${thing} begins to slip at ${top} N on each square millimeter. It is pulled up to ${more} N and let go. Now it is pulled once more. At which stress does it begin to slip this time?`,
            right: [`At about ${more} N`, "The slipping has tangled the faults in the crystals. It holds until it reaches the greatest stress that it has seen."],
            wrong: [[`Again at ${top} N`, "It would be so if nothing had changed inside. But slipping leaves the faults tangled, and that makes the next slip harder.", "special-as-rule"], [`Much earlier than ${top} N, because it is damaged`, "It feels natural, but a metal that has been stretched holds more and not less. Only a crack would make it weaker.", "kinds-of-giving"]],
            solution: ["When it is let go, the elastic part comes back. In the diagram the line falls as steeply as it once rose.", "When it is pulled again, it climbs up the same line. Nothing slips there.", `Only where it left off, at ${more} N, does the slipping go on.`],
            sense: "Smiths harden metal by hammering it cold. It gets harder, and also more brittle.",
            because: `At ${more} N the first pull ended with every layer that could slip there already moved, so up to that stress nothing is left that could move.`,
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), [thing, it, dent] = r.pick([["an aluminum can", "the can", "a dent"], ["a tin box", "the box", "a dent"], ["a steel ladle", "the ladle", "a small dent"], ["a copper kettle", "the kettle", "a bump"]] as const);
          return {
            question: `${who} knocks a glass bottle and ${thing} against a stone, equally hard. The bottle bursts, and ${it} only gets ${dent}. Both have small scratches. Why do the scratches do no harm in the metal?`,
            right: ["The metal slips a little at the tip and blunts it", "With a wider tip the stress there is much lower. In glass nothing can slip, so the tip stays sharp and the crack runs."],
            wrong: [["Metal has no scratches that are sharp enough", "It has them. They only do not stay sharp, because the metal gives way at the tip.", "too-small"], ["Metal is so much stiffer that it hardly feels the blow", "Stiffness does not save it. Aluminum is no stiffer than glass, both have a Y of 70 GPa, and it dents as well. What counts is that a metal can slip.", "strong-spring-wins"]],
            solution: ["At the tip of a scratch the stress is 2 √(a/r) times as high.", "In the metal, this high stress makes layers slip just there. The tip gets rounder, r grows, and the stress falls.", "In glass there is no slipping. The tip stays some atoms wide, and the bonds tear one after the other."],
            sense: "A dent is the sign that the metal has taken the energy of the blow and used it up in slipping.",
            because: "Cool some steels far below zero, and slipping becomes hard: then they burst like glass, scratches and all.",
          };
        },
        (r) => {
          const thing = r.pick(["The plastic handle of a heavy shopping bag", "A plastic strap with a crate hanging on it", "A nylon string with a weight on it", "A plastic clothes line with wet towels on it"]);
          return {
            question: `${thing} gets longer at once, then a little more during the next hour. When the load is taken off, a part of that is gone at once, another part by the next morning, and a part stays for good. What was at work?`,
            right: ["All three: a plain spring, a spring with a delay, and flow", "What returns at once is the spring, what returns by morning is the slow spring, and what stays has flowed."],
            wrong: [["Only flow, since it got longer and longer", "What has flowed does not come back, and here most of it did.", "kinds-of-giving"], ["Only a spring with a delay, since most of it came back", "Then nothing would be left in the end, and nothing would have come back at once.", "one-part-only"]],
            solution: ["Look only at what happens after the load is gone.", "Gone at once: a plain spring. Gone by the next morning: a spring that is held back, as if by honey.", "Still there after days: chains have slid past each other. That part has flowed."],
            sense: "That is why a guitar with new nylon strings has to be tuned again and again on the first day.",
            because: "Each of the three alone would draw another curve: a step, a rounded climb with a full return, or a straight line that never returns, and only their sum has all the parts that were seen.",
          };
        },
        (r) => {
          const [thing, load] = r.pick([["the axle of a truck", "each turn bends it a little one way and the other"], ["the wing of an airplane", "each flight bends it up and lets it down again"], ["the handle of a cooking pot", "each lift bends it a little"], ["the crank of a bicycle", "each step on the pedal bends it a little"]] as const);
          return {
            question: `One day ${thing} breaks under quite a normal load, one that it has carried many thousands of times. Remember that ${load}. What has happened?`,
            right: ["A small crack has grown a bit with each load", "The stress crowds at the tip of the crack and makes it creep on. When the rest is too small to hold, it breaks."],
            wrong: [["The metal got used up and soft all over", "Away from the crack it is as good as new. The harm sits at one place.", "one-part-only"], ["Someone must have loaded it too much just before", "That is not needed. A load far below the strength is enough, if it comes often enough.", "too-small"]],
            solution: ["No single load was strong enough to break it. But at the tip of a small scratch the stress is many times as high.", "There the metal slips a little back and forth each time, and the crack grows by a hair.", "After very many loads it is so deep that what is left cannot carry a normal load any more."],
            sense: "So axles, wings and bridges are searched for cracks at regular times.",
            because: "Look at the broken surface: most of it is smooth, with fine lines like the rings of a shell, one for each stretch of growth, and only the last part is rough.",
          };
        },
      ],
      3: [
        (r) => {
          const [act, right, why, wrongA, whyA] = r.pick([
            ["You double the steady load on it", "It goes twice as far, in the same time", "The load is twice as large, so the spring gives twice as much. The honey moves twice as fast. Twice the way at twice the speed takes as long as before.", "It goes as far as before, but in half the time", "How far it goes is up to the spring, and twice the load stretches the spring twice as far."],
            ["You take a spring that is twice as stiff and keep the honey and the load", "It goes half as far, in half the time", "A stiffer spring stops it at half the way, and at the start the honey lets it move as fast as before.", "It goes half as far, but takes the same time", "At the start only the honey resists, so the speed is as before. Half the way at the same speed takes half the time."],
            ["You take honey that is twice as sticky and keep the spring and the load", "It goes just as far, but takes twice as long", "In the end nothing moves, and then honey does not resist at all. So the end is up to the spring alone, and only the way there is slower.", "It goes half as far, in the same time", "Honey resists only while something moves. At the end nothing moves, so it cannot hold anything back."],
          ] as const);
          return {
            question: `A soft material behaves like a spring that sits in honey: the stress is μ times the shear plus η times how fast the shear grows. A steady load pulls it slowly to a new place. ${act}. What changes?`,
            right: [right, why],
            wrong: [[wrongA, whyA, "one-part-only"], ["Nothing changes in the end or on the way", "Three things decide here: the load, the spring and the honey. You have changed one of them.", "one-part-only"]],
            solution: ["At the start nothing is sheared, so the honey carries the whole load: the speed is load/η.", "In the end nothing moves, so the spring carries it all: the shear is load/μ.", "The time is about the way divided by the speed: (load/μ) ÷ (load/η) = η/μ. The load has dropped out.", why],
            sense: "For μ = 1,000 Pa and η = 5,000 Pa·s that is about 5 seconds.",
            because: "The equation holds the shear, its speed and the load only once each, so the curve for another load is the same curve, drawn higher.",
          };
        },
        (r) => {
          const metal = r.pick(["copper", "steel", "aluminum"]);
          return {
            question: `A bar of ${metal} is pulled far beyond the point where it begins to slip. For a long time it gets thinner evenly everywhere. Then suddenly it gets thin at one place only, and there it breaks. Why not earlier, and why just there?`,
            right: ["At first hardening made up for thin places, later it could not", "A place that got thinner had more stress, but it had also become harder, so the others caught up. When hardening gets weaker, the thinnest place runs ahead."],
            wrong: [["The metal had a hidden hole at that place from the beginning", "That is how glass breaks, at its worst flaw. Here the bar would have got thin there at once, but for a long time every place was as good as every other.", "special-as-rule"], ["The metal gets soft when it is pulled, and it was softest there", "It gets harder when it is pulled. That is just what kept the bar even for so long.", "sign-turned"]],
            solution: ["Say that one place is a little thinner. The same force on less area means more stress there, so it should give more.", "But by giving more it has also become harder. As long as this wins, the other places give next, and the bar stays even.", "The hardening gets less with every step. In the end the smaller area wins.", "From then on the thinnest place gets all of the stretch. A neck forms, and there the bar breaks."],
            sense: "Pull on a strip of soft plastic, and you can see the neck with your own eyes.",
            because: "Measure the stress in the neck itself: it goes on rising to the very end, although the force on the bar has begun to fall.",
          };
        },
        (r) => {
          const thing = r.pick(["the side window of a car", "a glass door in a shop", "the glass of a shower"]);
          return {
            question: `For ${thing} hot glass is cooled quickly from outside. The skin gets hard first, and the inside shrinks later and pulls the skin together. It then holds several times as much as plain glass, with the same scratches. Why?`,
            right: ["The skin is squeezed, so the scratches in it are held shut", "A scratch runs only when it is pulled open. First the load has to undo the squeeze, and only then does it begin to pull on the tip."],
            wrong: [["The quick cooling makes the bonds stronger", "The bonds are the same. What has changed is the stress that is built into the pane.", "strong-spring-wins"], ["The scratches are far too small to matter in so thick a pane", "Plain glass of the same thickness has the same scratches, and because of them it breaks several times earlier.", "too-small"]],
            solution: ["Glass breaks where a scratch is pulled open and the stress crowds at its tip.", "In this pane the skin is squeezed by the inside, which would like to be smaller.", "A load that bends the pane must first take this squeeze away. Until then nothing pulls at any scratch.", "Inside, the glass is under a pull, but there are no scratches."],
            sense: "If a deep scratch does reach the inside, the whole pane bursts into small crumbs at once, for a lot of energy is stored in it.",
            because: "Between two polarizing filters such a window shows a pattern of stripes even when nobody touches it, and that is the stress that has been frozen in.",
          };
        },
        (r) => {
          const old = r.pick(["the panes of an old church", "the windows of a medieval hall", "the windows of an old castle"]);
          return {
            question: `Someone says: "In ${old} the panes are thicker at the bottom, because glass is a liquid and has flowed down in 700 years." Hot glass does flow. What is wrong with this?`,
            right: ["Cold glass flows far too slowly to show in 700 years", "Even millions of years would not be enough. How fast something flows depends very strongly on how warm it is. The panes were made unevenly from the start."],
            wrong: [["Glass can never flow, because it is a solid", "Hot glass flows like syrup, and glass blowers live from that. Between the two there is no sharp border.", "special-as-rule"], ["Glass is a crystal, and its layers slip only beyond a certain force", "Glass is no crystal, and its atoms lie without order. That is why it has no layers that could slip.", "kinds-of-giving"]],
            solution: ["To flow, atoms must slip past each other, and each slip needs a chance bump of heat.", "In hot glass such bumps are frequent. In a cold pane they are so rare that nothing can be seen even after a very long time.", "Old panes were blown and spun flat, so they came out thicker toward one side. The thick edge was often set at the bottom, and sometimes at the top."],
            sense: "Roman glass, more than twice as old, still has fine sharp patterns cut into it.",
            because: "If it had flowed, the lead around the panes, which gives way far more easily, would have run down long ago.",
          };
        },
      ],
    }),
  },
  {
    id: "springs-to-stiffness", name: "From atomic springs to a stiffness",
    spot: "Spring strengths k₁ and k₂ in N/m, a spacing a, and stiffnesses in GPa stand together. Or a stiffness is to be worked out from the charges alone, with e²/a⁴.",
    teach: [
      "Hang a plate from many equal springs, a million on each square meter. How hard the plate is to move depends on how strong one spring is and how many there are. A crystal is the same. One atomic spring is as soft as a rubber band, but behind each square meter there are more than ten million million million of them.",
      "Count for one little cube of side a. Its face has the area a². If the crystal is stretched by the share e, a spring along the edge gets longer by a e and pulls with k₁ a e. Divide by a² and by e, and the stiffness of these springs is k₁/a. So N/m divided by m gives N/m², as it should.",
      "The diagonal springs lie at 45 degrees. Only 1/√2 of the movement goes along them, and only 1/√2 of their pull goes where it is needed. That is ½ for each, and four of them lean through every little face: 2 k₂/a. Against a shear two of them work: k₂/a.",
      "For salt even the springs can be worked out, for they are electric forces. Then the stiffness is a plain number times e²/a⁴. The a⁴ is what to watch: a little closer together means much stiffer.",
    ],
    plan: [
      "Which springs change their length? Stretch along the edge: k₁ and k₂. Shear: k₂ alone.",
      "Write the formula: C_xxxx = (k₁ + 2 k₂)/a, and C_xyxy = C_xxyy = k₂/a.",
      "Put a in meters (0.28 nm is 2.8 × 10⁻¹⁰ m) and GPa as 10⁹ N/m².",
      "For the spring strengths turn it around: k₂ = a C_xxyy, k₁ = a (C_xxxx − 2 C_xxyy).",
      "With charges: C_xyxy = 0.348 e²/a⁴. Square a, then square the result once more.",
    ],
    say: {
      ask: "If a single atomic spring is so soft, why is a grain of salt so hard to squeeze?",
      points: ["There is one little cube of side a behind every tiny patch of the surface", "So on each square meter more than 10¹⁹ springs pull side by side", "And each is so short that even a tiny squeeze is a large share of its length", "Soft springs, but many and short, make a stiff solid"],
      model: "One spring between two ions has only about 7 newtons for each meter, much less than the spring in a pen. But they stand side by side, more than ten million million million of them behind each square meter. And each one is only a third of a nanometer long, so even a tiny squeeze is a large share of its length. Very many soft springs, side by side and very short, are one very stiff spring.",
    },
    step: "Only the diagonals resist",
    before: { lesson: "crystals", what: "how the ions of salt sit at the corners of small cubes" },
    make: (r, level): Made | null => {
      /** Name, spacing in 10⁻¹⁰ m, measured C_xxxx, C_xxyy and C_xyxy in GPa. */
      const SALTS = [["table salt, NaCl,", 2.82, 49, 12.6, 12.7], ["potassium chloride, KCl,", 3.15, 40, 6.6, 6.3], ["sodium bromide, NaBr,", 2.99, 40, 10.6, 9.9], ["potassium bromide, KBr,", 3.3, 34.6, 5.8, 5.1], ["sodium iodide, NaI,", 3.24, 30.3, 8.9, 7.3], ["rubidium chloride, RbCl,", 3.29, 36.4, 6.3, 4.7]] as const;
      const a = r.pick([2.4, 2.5, 2.6, 2.8, 3, 3.2, 3.5]), A = `${num(a)} × 10⁻¹⁰`;
      if (level === 1) {
        const k1 = r.pick([4, 5, 6, 7, 8, 9, 10, 12]), k2 = r.pick([1.5, 2, 2.5, 3, 3.5, 4]), shear = r.chance(0.5), v = ((shear ? k2 : k1 + 2 * k2) / a) * 10;
        return {
          question: `In a model of a cube crystal springs of k₁ = ${k1} N/m join neighbors along the edges, and springs of k₂ = ${k2} N/m join neighbors along the diagonals of the faces. The spacing is a = ${A} m. How stiff is the crystal against ${shear ? "a shear? Give C_xyxy" : "a stretch along an edge, with its sides held? Give C_xxxx"} in GPa.`,
          right: { value: v, why: shear ? `Only the diagonals change their length: k₂/a = ${k2} / (${A}) = ${num(v * 1e9)} N/m².` : `(k₁ + 2 k₂)/a = ${num(k1 + 2 * k2)} / (${A}) = ${num(v * 1e9)} N/m².` },
          wrong: shear ? [
            { value: (k1 / a) * 10, why: "The edge springs only turn when the crystal leans over. Their length stays, so they do not pull back.", mistake: "strong-spring-wins", work: [`${k1} / (${A}) = ${num((k1 / a) * 1e10)} N/m²`] },
            { value: ((k1 + 2 * k2) / a) * 10, why: "That is C_xxxx, for a stretch along an edge. In a shear only the diagonals work.", mistake: "wrong-entry", work: [`(${k1} + 2 × ${k2}) / (${A}) = ${num(((k1 + 2 * k2) / a) * 1e10)} N/m²`] },
            { value: k2 * a, why: "You multiplied by the spacing. With a smaller a there are more springs on each square meter, so a belongs below the line.", mistake: "upside-down", work: [`${k2} × ${num(a)} = ${num(k2 * a)}`] },
          ] : [
            { value: (k1 / a) * 10, why: "You used only the springs along the edge. Four diagonal ones lean through each little face and get longer too.", mistake: "one-part-only", work: [`${k1} / (${A}) = ${num((k1 / a) * 1e10)} N/m²`] },
            { value: ((k1 + k2) / a) * 10, why: "Each diagonal spring counts ½, but four of them go through each little face. That makes 2 k₂.", mistake: "one-part-only", work: [`(${k1} + ${k2}) / (${A}) = ${num(((k1 + k2) / a) * 1e10)} N/m²`] },
            { value: (k1 + 2 * k2) * a, why: "You multiplied by the spacing. With a smaller a there are more springs on each square meter, so a belongs below the line.", mistake: "upside-down", work: [`${num(k1 + 2 * k2)} × ${num(a)} = ${num((k1 + 2 * k2) * a)}`] },
          ],
          typed: { unit: "GPa", hint: shear ? "Which springs change their length when the upper layer slides?" : "Both kinds get longer. How many diagonal springs lean through one little face?" },
          solution: shear
            ? ["In a shear the edges only turn, so k₁ does nothing. One diagonal gets longer and the other one shorter, and both push the layer back.", "Each gives ½ k₂ a θ along the slide, so two of them give k₂ a θ on the area a². Divide by a² and by θ: C_xyxy = k₂/a.", `${k2} / (${A}) = ${num(v * 1e9)} N/m² = ${num(v)} GPa.`]
            : ["The edge spring gives k₁/a. Each diagonal spring gives half as much for its strength, and four of them go through every little face: 2 k₂/a.", `C_xxxx = (k₁ + 2 k₂)/a = (${k1} + ${2 * k2}) / (${A}).`, `That is ${num(v * 1e9)} N/m² = ${num(v)} GPa.`],
          sense: `Salt has ${shear ? "12.7" : "49"} GPa. Such springs are softer than the one in a pen, and yet they make a solid that you cannot squeeze by hand.`,
          proof: () => { const t = 1e-4, E = springEnergy(k1, k2, a, ([x, y, z]) => (shear ? [x + t * y, y, z] : [x * (1 + t), y, z])); return ((2 * E) / t ** 2) * 10; },
        };
      }
      const [salt, s, c, d, shearNow] = r.pick(SALTS), S = `${num(s)} × 10⁻¹⁰`, guess = (charge: number, side: number) => (0.348 * E2 * charge ** 2) / (side * 1e-10) ** 4 / 1e9;
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 2) {
          const near = r.chance(0.4), side = near ? s : r.int(240, 350) / 100, B = `${num(side)} × 10⁻¹⁰`, v = guess(1, side), slip = side ** 4 < 100 ? 10 : 100;
          return {
            question: `${near ? `In ${salt} the ions are ${B} m apart` : `A chemist plans a new salt, built like table salt, with ions that carry one charge each and stand ${B} m apart`}. How stiff should it be against shear? Use C_xyxy = 0.348 e²/a⁴ with e² = 2.31 × 10⁻²⁸ J·m, and give the result in GPa.`,
            right: { value: v, why: `a⁴ = ${num((side * 1e-10) ** 4)} m⁴, and 0.348 × 2.31 × 10⁻²⁸ divided by that is ${num(v * 1e9)} N/m².` },
            wrong: [
              { value: v / 0.348, why: "The number 0.348 is missing. It is the sum over all ions, the geometry of the crystal.", mistake: "stopped-early", work: [`2.31 × 10⁻²⁸ / ${by((side * 1e-10) ** 4)} = ${num((v / 0.348) * 1e9)}`] },
              { value: v * slip, why: `A power of ten got lost. ${num(side)}⁴ is ${num(side ** 4)}, and (10⁻¹⁰)⁴ is 10⁻⁴⁰. Together that is ${num((side * 1e-10) ** 4)}.`, mistake: "small-units", work: [`a⁴ = ${num(side ** 4 / slip)} × 10⁻⁴⁰`] },
              { value: v * 1000, why: "The result is in N/m². A GPa is 10⁹ of them, and here a step of 1,000 got lost.", mistake: "small-units", work: [`${num(v * 1e9)} N/m² = ${num(v * 1000)} × 10⁶ N/m²`] },
            ],
            typed: { unit: "GPa", hint: "First a², then square that. Divide 0.348 × 2.31 × 10⁻²⁸ by it." },
            solution: [`a² = (${B})² = ${num((side * 1e-10) ** 2)} m².`, `a⁴ is the square of that: ${num((side * 1e-10) ** 4)} m⁴.`, `0.348 × 2.31 × 10⁻²⁸ = ${num(0.348 * E2)}, and divided by a⁴ this is ${num(v * 1e9)} N/m².`, `That is ${num(v)} GPa.`],
            sense: near ? `Measured is ${shearNow} GPa. ${Math.abs(v / shearNow - 1) < 0.12 ? "That is very close, with nothing fitted." : "The weaker forces that the sum leaves out count for more here."}` : "For table salt, with 2.82 × 10⁻¹⁰ m, the same sum gives 12.7 GPa.",
            proof: () => { let x = 0.348 * E2 / 1e9; for (let i = 0; i < 4; i++) x /= side * 1e-10; return x; },
          };
        }
        const both = kind === 1, v = both ? s * 0.1 * (c - 2 * d) : s * 0.1 * d;
        return {
          question: `For ${salt} one has measured C_xxxx = ${c} GPa and C_xxyy = ${d} GPa. The spacing is a = ${S} m. How strong is the spring ${both ? "along the edge, k₁" : "along the diagonal of a face, k₂"}, in N/m?`,
          right: { value: v, why: both ? `k₁ = a (C_xxxx − 2 C_xxyy) = ${S} × ${num((c - 2 * d) * 1e9)} = ${num(v)} N/m.` : `k₂ = a C_xxyy = ${S} × ${num(d * 1e9)} = ${num(v)} N/m.` },
          wrong: both ? [
            { value: s * 0.1 * c, why: "You gave all of the stiffness to the edge springs. The diagonals do a part of the work, 2 C_xxyy.", mistake: "one-part-only", work: [`${S} × ${num(c * 1e9)} = ${num(s * 0.1 * c)} N/m`] },
            { value: s * 0.1 * (c - d), why: "You took away the diagonals once. In C_xxxx they stand twice.", mistake: "one-part-only", work: [`${c} − ${d} = ${num(c - d)}`, `${S} × ${num((c - d) * 1e9)} = ${num(s * 0.1 * (c - d))} N/m`] },
            { value: s * 0.1 * d, why: "That is the diagonal spring, k₂.", mistake: "wrong-entry", work: [`${S} × ${num(d * 1e9)} = ${num(s * 0.1 * d)} N/m`] },
          ] : [
            { value: s * 0.1 * c, why: "C_xxxx holds both kinds of springs. The diagonals alone are in C_xxyy.", mistake: "wrong-entry", work: [`${S} × ${num(c * 1e9)} = ${num(s * 0.1 * c)} N/m`] },
            { value: s * d, why: "A power of ten got lost. The spacing is " + S + " m, and a GPa is 10⁹ N/m².", mistake: "small-units", work: [`${num(s)} × ${d} = ${num(s * d)}`] },
            { value: (d / s) * 10, why: "You divided by a. The stiffness is k₂/a, so to get k₂ back you multiply.", mistake: "upside-down", work: [`${d} / ${num(s)} × 10 = ${num((d / s) * 10)}`] },
          ],
          typed: { unit: "N/m", hint: "C_xxyy = k₂/a and C_xxxx = (k₁ + 2 k₂)/a. Turn them around. A GPa is 10⁹ N/m²." },
          solution: [
            `From C_xxyy = k₂/a comes k₂ = a C_xxyy${both ? ", so 2 k₂ is 2 a C_xxyy" : ` = ${S} × ${num(d * 1e9)}`}.`,
            both ? "Put that into C_xxxx = (k₁ + 2 k₂)/a, and you have k₁ = a (C_xxxx − 2 C_xxyy)." : "The unit comes out right: m × N/m² = N/m.",
            both ? `The bracket is ${c} − 2 × ${d} = ${num(c - 2 * d)} GPa. Times a: ${S} × ${num((c - 2 * d) * 1e9)} = ${num(v)} N/m.` : `The powers of ten: 10⁻¹⁰ × 10⁹ = 0.1. So ${num(s)} × ${d} × 0.1 = ${num(v)} N/m.`,
          ],
          sense: "A soft spring, less than that in a ballpoint pen, which has some hundred N/m. The crystal is stiff because there are so many.",
          proof: () => { const t = 1e-4, stiff = (k1: number, k2: number, move: (v: number[]) => number[]) => ((2 * springEnergy(k1, k2, s, move)) / t ** 2) * 10; const k2 = solve((q) => stiff(1, q, ([x, y, w]) => [x + t * y, y, w]) - d, 0, 100); return both ? solve((q) => stiff(q, k2, ([x, y, w]) => [x * (1 + t), y, w]) - c, 0, 100) : k2; },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const step = r.pick([-15, -12, -10, -8, -5, 5, 8, 10, 12, 15, 20]), k = 1 + step / 100, from = r.pick([8, 10, 12, 12.7, 15, 20, 25]), v = from / k ** 4;
        return {
          question: `Two salts are built in the same way, and their ions carry the same charges. In the second one the ions stand ${Math.abs(step)}% ${step > 0 ? "farther apart" : "closer together"}. The first has C_xyxy = ${from} GPa. What does 0.348 e²/a⁴ say about the second, in GPa?`,
          right: { value: v, why: `a is ${num(k)} times as large, and a⁴ goes with ${num(k)}⁴ = ${num(k ** 4)}. ${from} / ${num(k ** 4)} = ${num(v)} GPa.` },
          wrong: [
            { value: from / k, why: "You let it change evenly. The spacing comes in four times.", mistake: "grows-evenly", work: [`${from} / ${num(k)} = ${num(from / k)} GPa`] },
            { value: from / k ** 2, why: "The force between two charges goes as 1/a². But there are also fewer of them on each square meter, and that is another a². Together it is a⁴.", mistake: "one-part-only", work: [`${from} / ${num(k)}² = ${num(from / k ** 2)} GPa`] },
            { value: from * k ** 4, why: `${step > 0 ? "Farther apart means weaker forces" : "Closer together means stronger forces"}, so the crystal gets ${step > 0 ? "softer" : "stiffer"}.`, mistake: "upside-down", work: [`${from} × ${num(k ** 4)} = ${num(from * k ** 4)} GPa`] },
          ],
          typed: { unit: "GPa", hint: "By which factor does a change? And a⁴?" },
          solution: [`The number 0.348 is geometry and stays, and so does e². Only a changes, by the factor ${num(k)}.`, "Why a⁴? The force between two charges goes as 1/a². The number of ions on each square meter goes as 1/a² too.", `${num(k)}⁴ = ${num(k ** 4)}, and it stands below the line: ${from} / ${num(k ** 4)} = ${num(v)} GPa.`],
          sense: `${Math.abs(step)}% in the spacing, and ${num(Math.abs(v / from - 1) * 100, 2)}% in the stiffness. A fourth power makes much of a small change.`,
          proof: () => { const pull = 1 / (k * k), ionsPerArea = 1 / (k * k); return from * pull * ionsPerArea; },
        };
      }
      if (kind === 1) {
        const known = r.chance(0.5), [oxide, side, seenC, q] = known ? r.pick([["Magnesium oxide, MgO,", 2.11, 156, 2], ["Calcium oxide, CaO,", 2.41, 80, 2], ["Strontium oxide, SrO,", 2.58, 56, 2]] as const) : [r.pick(["A new ceramic", "A crystal made in the lab", "A hard coating for tools"]), r.int(205, 270) / 100, 0, r.pick([2, 2, 3])] as const;
        const B = `${num(side)} × 10⁻¹⁰`, one = guess(1, side), v = q * q * one;
        return {
          question: `${oxide} is built like table salt, but each of its ions carries ${q} charges and not one. The ions are ${B} m apart. What does the electric sum give for C_xyxy, in GPa? For single charges it is 0.348 e²/a⁴ with e² = 2.31 × 10⁻²⁸ J·m.`,
          right: { value: v, why: `Both ions of each pair carry ${q} charges, so every pair has ${q} × ${q} = ${q * q} times the energy: ${q * q} × ${num(one)} = ${num(v)} GPa.` },
          wrong: [
            { value: one, why: `That is for ions with one charge each. Here each has ${q}.`, mistake: "special-as-rule", work: [`0.348 e²/a⁴ = ${num(one)} GPa`] },
            { value: q * one, why: `The charge comes in twice, once for each ion of the pair. So it is ${q} × ${q} and not ${q}.`, mistake: "one-part-only", work: [`${q} × ${num(one)} = ${num(q * one)} GPa`] },
            { value: v / 0.348, why: "The number 0.348 is missing. It comes from the sum over all the ions, and that is the same for every crystal of this kind.", mistake: "stopped-early", work: [`${num(v / 0.348)} GPa without it`] },
          ],
          typed: { unit: "GPa", hint: "How does the energy of a pair change when both of its charges get larger? Then a⁴." },
          solution: [`a² = ${num((side * 1e-10) ** 2)} m², and a⁴ = ${num((side * 1e-10) ** 4)} m⁴.`, `For single charges: 0.348 × 2.31 × 10⁻²⁸ / ${by((side * 1e-10) ** 4)} = ${num(one * 1e9)} N/m² = ${num(one)} GPa.`, `The energy of a pair is charge × charge / distance. With ${q} and ${q} it is ${q * q} times as large, and that holds for every pair of the sum.`, `${q * q} × ${num(one)} = ${num(v)} GPa.`],
          sense: seenC ? `Measured is ${seenC} GPa. ${Math.abs(v / seenC - 1) < 0.12 ? "The sum comes very close, and nothing was fitted." : "So the electric force explains most of it, but the weaker forces between the ions also count."}` : "Table salt has 12.7 GPa. More charge and shorter distances make ceramics so much harder than salt.",
          proof: () => { const charge = Math.sqrt(E2) * q; return (0.348 * charge * charge) / Math.exp(4 * Math.log(side * 1e-10)) / 1e9; },
        };
      }
      const S0 = r.pick([10, 20, 25, 40, 50, 100]), spring = s * 0.1 * (c - 2 * d), e = (S0 * 1e6) / (c * 1e9), v = e * s * 0.1 * 1000;
      return {
        question: `A crystal of ${salt} is pressed along an edge with ${S0} N on each square millimeter, and its sides are held. C_xxxx = ${c} GPa, and the ions are ${S} m apart. By how many thousandths of a nanometer do two neighbors along the edge come closer? (10⁻¹² m is a thousandth of a nanometer.)`,
        right: { value: v, why: `The strain is ${num(S0 * 1e6)} / ${by(c * 1e9)} = ${num(e)}. Of ${S} m that is ${num(v)} × 10⁻¹² m.` },
        wrong: [
          { value: (S0 * 1e6 * (s * 1e-10) ** 2 / spring) * 1e12, why: "You let the edge springs hold everything. The diagonal springs carry a part of the load, so the edges give less.", mistake: "one-part-only", work: [`${num(S0 * 1e6)} × a² = ${num(S0 * 1e6 * (s * 1e-10) ** 2)} N on one spring`] },
          { value: e * 1000, why: "That is the strain, in thousandths. Multiply it by the spacing.", mistake: "stopped-early", work: [`${num(S0 * 1e6)} / ${by(c * 1e9)} = ${num(e)}`] },
          { value: v * 1000, why: "A step of 1,000 got lost. 10⁻¹² m is a thousandth of a nanometer.", mistake: "small-units", work: [`${num(e)} × ${S} = ${num(e * s * 1e-10)} m`] },
        ],
        typed: { unit: "thousandths of a nm", hint: "First the strain: stress divided by C_xxxx. It is the same for every little cube." },
        solution: [`Stress: ${S0} N/mm² = ${num(S0 * 1e6)} N/m².`, `Strain = stress / C_xxxx = ${num(S0 * 1e6)} / ${by(c * 1e9)} = ${num(e)}. Every little cube gets shorter by this share.`, `So two neighbors come closer by ${num(e)} × ${S} = ${num(e * s * 1e-10)} m, or ${num(v)} thousandths of a nanometer.`],
        sense: `That is ${num(e * 100, 2)}% of their distance. X-rays can measure even such a tiny change.`,
        proof: () => { const k2 = s * 0.1 * d, k1 = spring; return solve((x) => ((k1 * x) + 4 * k2 * x * 0.5) * 1e-12 / (s * 1e-10) ** 2 - S0 * 1e6, 0, 50); },
      };
    },
  },
  {
    id: "which-springs", name: "Which springs do the work", concept: true,
    spot: "A frame or a crystal of springs is stretched or leaned over, or two measured stiffnesses are compared. The question is which bonds change their length, and what that says about the forces between the atoms.",
    teach: [
      "Look at a garden gate. It has a frame and one slanted board. Take the slanted board away, and the gate sags into a lozenge, however thick the frame is. The boards of the frame only turn at the corners. The slanted one would have to get longer, and it refuses.",
      "A crystal is full of such gates. When it leans over, the edges of its little cubes turn and the diagonals change. So the diagonals alone hold it against a shear. When you stretch it along an edge, both kinds get longer.",
      "Now something nice. The same diagonals that hold against a shear also pull the sides in when you stretch the crystal. One spring, two jobs. So the two stiffnesses must be equal, C_xyxy = C_xxyy. That is a prediction, and for salt it comes true.",
      "It stands on one condition: each atom acts on each other straight along the line between them. In a metal the free electrons are a glue shared by all. The glue resists a change of volume and does not care about shape. So C_xxyy gets larger and C_xyxy does not.",
    ],
    see: {
      demo: { plot: "cubestiff" },
      guess: "Set 50, 0.25 and 13. That is salt. Now make C_xyxy smaller, down to 10, as if the diagonal springs held less against a shear. Will the crystal get softer when it is pulled along an edge, at 0°? And along the diagonal of a face, at 45°?",
      saw: "At 0° nothing changes. It stays at 45 GPa, because no corner is pushed out of square there. At 45° it falls from 36 to 30 GPa, for a pull along the diagonal turns the little squares into lozenges.",
    },
    plan: [
      "Draw one little square with its edges and its two diagonals.",
      "Move the corners as the question says. For each line ask: is it longer, shorter, or only turned?",
      "Only those that change their length pull back.",
      "For two measured numbers: C_xxyy = C_xyxy speaks for simple forces between pairs. A larger C_xxyy speaks for a glue shared by all, as in metals.",
    ],
    say: {
      ask: "Why do builders put slanted bars into scaffolds, when the upright and level ones are already so strong?",
      points: ["A frame of four bars can lean over without any bar getting longer", "Bars that only turn do not resist", "A slanted bar would have to get longer or shorter", "So even a thin one makes the frame stiff"],
      model: "The upright and level bars are strong against being stretched. But when the scaffold leans over, they only turn at the joints, and none of them gets longer. So they do not push back at all. A slanted bar would have to change its length, and that takes a lot of force. One thin bar in each field is enough to make the whole frame stand firm.",
    },
    step: "Now shear it",
    make: fromCases({
      1: [
        (r) => {
          const [frame, joint, bar] = r.pick([["A picture frame", "one nail at each corner", "strip"], ["A bookcase without a back", "one screw at each joint", "board"], ["A gate of four boards", "one bolt at each corner", "board"], ["A square of four steel bars", "one loose pin at each corner", "bar"]] as const);
          return {
            question: `${frame} is held by ${joint}. You push its top sideways, and it leans over. What could make it stand firm with the least material?`,
            right: ["A thin brace along the diagonal", "The diagonal would have to get longer or shorter, and that takes a large force. The sides only turn."],
            wrong: [[`Thicker ${bar}s on all four sides`, "They would be harder to stretch, but nobody stretches them. They turn at the corners as easily as before.", "strong-spring-wins"], [`A second ${bar} beside each upright one`, "It turns together with the first one. Its length does not change either.", "strong-spring-wins"]],
            solution: ["When the frame leans over, all four sides keep their length and only turn.", "What does change are the two diagonals: one gets longer, the other one shorter.", "So a brace along a diagonal has to be stretched or squeezed, and it resists. Even a wire will do, if there is one along each diagonal."],
            sense: "Look behind a cheap bookcase. The thin back board does just this job.",
            because: "Three bars pinned into a triangle cannot change their angles without a change of length, and a diagonal turns the square into two triangles.",
          };
        },
        (r) => {
          const lean = r.pick(["0.01", "0.02"]), what = r.pick(["A model of a crystal is built from balls and springs", "In a computer, a crystal is made of points and springs", "A student builds a crystal from beads and small springs"]);
          return {
            question: `${what}: springs along the edges of the cubes and springs along the diagonals of the faces. Every layer is pushed over by ${lean} of its height. Which springs push back?`,
            right: ["Only those on the diagonals that lean along the push", "One of them gets longer and the other one shorter. The edges turn, and the diagonals to the front and back turn as well."],
            wrong: [["All of them, the edge springs most, since they are the strongest", "Strength does not help a spring whose length stays the same.", "strong-spring-wins"], ["The upright edge springs, since they are the ones that lean", "They lean, but they hardly get longer. The change goes with the square of the slant, and for a small slant that is next to nothing.", "moved-not-strained"]],
            solution: ["Take the upright edge first. Its upper end moves sideways, across the spring. That turns it and does not stretch it.", "The level edges move along as they are.", "The diagonal that leans the way of the push has its upper end carried farther away: longer. The other one gets shorter.", "So these two resist, and nothing else does."],
            sense: "So the shear stiffness is k₂/a, without any k₁.",
            because: "Work out the length of the upright edge with Pythagoras: the change goes with the square of the small slant, while for the diagonal it goes with the slant itself.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), dir = r.pick(["along x", "upward", "to the front"]);
          return {
            question: `${who} stretches a crystal of springs ${dir}, along one edge of its cubes, and holds the sides in place. The springs lie along the edges and along the diagonals of the faces. Which ones get longer?`,
            right: ["The edges in this direction, and the diagonals that lean this way", "An edge gets the whole stretch. For a diagonal, only the part of the movement along it counts."],
            wrong: [["Only the edges in this direction, for only they lie along the pull", "The far end of a slanted spring is carried away as well. A part of that movement lies along the spring.", "one-part-only"], ["All springs by the same share, for the whole crystal gets longer", "The edges across the pull keep their length, for the sides are held. And the diagonals get only half of the share.", "special-as-rule"]],
            solution: ["Take a spring along the pull. Its far end moves away by a e, straight along the spring. It is stretched by all of it.", "Take one across the pull. Both of its ends move by the same amount, so nothing happens to it.", "Take a diagonal that leans along the pull. Its far end moves by a e too, but at 45 degrees. Only 1/√2 of that is along the spring."],
            sense: "So C_xxxx holds both: (k₁ + 2 k₂)/a.",
            because: "Cut the crystal across the pull and look at which springs you have to cut: just these, and only a spring that is cut can pull the two halves together.",
          };
        },
        (r) => {
          const [name, c12, c44] = r.pick([["salt", 12.6, 12.7], ["potassium chloride", 6.6, 6.3], ["sodium bromide", 10.6, 9.9]] as const);
          return {
            question: `For a crystal of ${name} one measures C_xxyy = ${c12} GPa and C_xyxy = ${c44} GPa. Why are the two so nearly equal?`,
            right: ["The same diagonal springs are behind both", "They resist when the crystal leans over, and they pull the sides in when it is stretched. The same springs give the same number."],
            wrong: [["The strong edge springs are behind both", "The edge springs only turn when the crystal leans over, and they pull nothing to the side when it is stretched. They help in neither.", "strong-spring-wins"], ["Because such a crystal is equally stiff in all directions", "That would be another condition, C_xxxx − C_xxyy = 2 C_xyxy. This crystal does not meet it.", "wrong-entry"]],
            solution: ["Lean the crystal over: two diagonal springs for each little face resist. That gives C_xyxy = k₂/a.", "Stretch it along x and hold the sides: the diagonals get longer, and at 45 degrees they pull as hard to the side as along x. That gives C_xxyy = k₂/a.", "The edge springs help in neither case. So the two must agree."],
            sense: "This was predicted without putting in any number, and it holds for whole families of salts.",
            because: "Were it chance, a change of the salt would move the two numbers apart, but they go down together from one salt to the next.",
          };
        },
      ],
      2: [
        (r) => {
          const [d, k] = r.pick([[120, 45], [95, 30], [150, 60], [160, 42], [110, 28]] as const), who = r.pick(["A laboratory", "A student", "A company"]);
          return {
            question: `${who} measures a new cube crystal and finds C_xxyy = ${d} GPa and C_xyxy = ${k} GPa. It carries electric current well. What do the two numbers say?`,
            right: ["Something that all its atoms share helps to hold them together", "Free electrons resist a change of volume, and that adds to C_xxyy. A shear changes no volume, so C_xyxy gets nothing."],
            wrong: [["One of the two was measured wrongly, since they must be equal", "They must be equal only for forces that act straight between pairs of atoms. Metals are held in another way.", "special-as-rule"], ["The springs along its diagonals are weaker than those along its edges", "Weak diagonal springs would make both numbers small alike, for they are behind both. They cannot make the two differ.", "special-as-rule"]],
            solution: ["For springs between pairs of atoms C_xxyy and C_xyxy must be equal. Here they are not, so this picture does not fit.", "What adds to the one and not to the other? Something that answers to volume and not to shape.", "In a metal the free electrons do that. They are spread through the whole crystal, and it costs energy to change their room."],
            sense: "Copper has 121 and 75, gold 163 and 42.",
            because: "The crystal carries current, so it has free electrons, and that fits with the difference of the two numbers.",
          };
        },
        (r) => {
          const metal = r.pick(["copper", "silver", "gold", "nickel"]);
          return {
            question: `A crystal of ${metal} is pulled along an edge of its cubes, and then along the diagonal of a face. The second time it is about twice as stiff. Why does the direction matter so much?`,
            right: ["Along the diagonal the pull pushes its little squares out of shape", "Along the edge no corner is pushed out of square, so C_xyxy does not come in. Along the diagonal it does, and against that the metal is very stiff."],
            wrong: [["Along the diagonal there are more atoms on each square meter to share the pull", "The number of atoms does not decide. It is about which bonds have to change their length.", "one-part-only"], ["Every crystal is stiffer along the diagonal", "Salt is the other way around. It depends on whether C_xyxy is larger or smaller than half of C_xxxx − C_xxyy.", "special-as-rule"]],
            solution: ["Pull along the edge: the squares become longer rectangles, but their corners stay square. Only C_xxxx and C_xxyy count.", "Pull along the diagonal: the squares become lozenges. Now the third number counts, C_xyxy.", "In these metals it is two and a half to a bit more than three times as large as it would be in a solid that is alike in all directions. So the crystal resists more along the diagonal."],
            sense: "In an ordinary wire the grains point all ways, and one measures something in between.",
            because: "Turn it around: if C_xyxy were smaller than that special value, the same drawing would say that the diagonal is the soft direction, and that is what one finds in salt.",
          };
        },
        (r) => {
          const what = r.pick(["Someone builds a crystal of springs along the cube edges only", "In a computer model all diagonal springs are switched off"]), who = r.pick(PEOPLE);
          return {
            question: `${what}. ${who} stretches it along x and holds the sides. How hard do the sides pull inward?`,
            right: ["Not at all, C_xxyy is zero", "The edges across the pull keep their length, and there is nothing slanted that could pull to the side."],
            wrong: [["As hard as with diagonals, since the edge springs are the strongest", "The edge springs across the pull are not stretched. A strong spring that keeps its length pulls on nothing.", "strong-spring-wins"], ["Half as hard as along x, as in most solids", "In most solids something slanted passes the pull on to the sides. Here there is nothing of that sort.", "special-as-rule"]],
            solution: ["Along x the edge springs get longer and pull back along x.", "The edges along y and z have moved along as they are. Their length has not changed.", "Only a slanted spring can turn a stretch along x into a pull along y. There is none, so C_xxyy = 0. By the same reasoning C_xyxy = 0."],
            sense: "Such a crystal would have σ = 0, like cork, and it would fall over at the slightest push from the side.",
            because: "The formula says the same: C_xxyy = k₂/a, and here k₂ is zero.",
          };
        },
        (r) => {
          const [view, act, way, back] = r.pick([["In a mirror that swaps left and right", "stretch it along the line from left to right", "to the right", "to the left"], ["In a mirror that swaps front and back", "stretch it along the line from front to back", "to the front", "to the back"]] as const);
          return {
            question: `${view} a certain crystal looks just as it does directly. You ${act}. Someone claims that this makes its upright edges lean ${way}. How do you know, without an experiment, that this is wrong?`,
            right: [`In the mirror the same crystal would lean ${back}`, "The crystal and the stretch look the same in the mirror, but the lean is turned around. One crystal cannot do both."],
            wrong: [["Because a stretch never causes a shear in any crystal", "In crystals without such a mirror it does. There a pull along one direction can make the block lean.", "special-as-rule"], ["Because the edge springs are too strong to let it lean", "Strong edges do not stop a crystal from leaning. It is the symmetry that forbids it here.", "strong-spring-wins"]],
            solution: ["Look at three things in the mirror: the crystal, the stretch, and the lean.", "The crystal is unchanged. That is what the symmetry means. The stretch is unchanged too, for pulling both ways looks the same.", `But an edge that leans ${way} leans ${back} in the mirror.`, "So the same cause would have two different effects. The only way out is that it does not lean at all."],
            sense: "This is how symmetry brings 81 numbers down to 3 for a cube.",
            because: "A coin that lies exactly in the middle cannot slide to the left, since the same reasons would make it slide to the right.",
          };
        },
      ],
      3: [
        (r) => {
          const [d, k, metal] = r.pick([[121, 75, "copper"], [61, 28, "aluminum"], [163, 42, "gold"], [94, 46, "silver"]] as const);
          return {
            question: `In ${metal} C_xxyy is ${d} GPa and C_xyxy is ${k} GPa. Suppose the glue of free electrons were switched off and only forces between pairs of atoms were left. What would you expect of the two numbers?`,
            right: ["C_xxyy would come down to C_xyxy, which would hardly change", "The glue answers only to a change of volume. It adds to C_xxxx and C_xxyy alike, and nothing to C_xyxy."],
            wrong: [["C_xyxy would rise, since the glue makes the crystal soft against shear", "The glue does nothing in a shear, neither for it nor against it, because the volume stays the same.", "sign-turned"], ["Both would fall to zero, since the glue holds the metal together", "The question leaves the forces between pairs in place. They hold against a shear and against a stretch.", "one-part-only"]],
            solution: ["Stretch the metal along x. Its volume grows, and the glue pulls back equally in all directions: the same amount goes into C_xxxx and C_xxyy.", "Shear it. The volume stays the same, so the glue adds nothing to C_xyxy.", `Without the glue only pairs are left, and for pairs the two must be equal. So C_xxyy would come down from ${d} to about ${k}.`],
            sense: `So about ${d - k} GPa of the ${d} belong to the glue.`,
            because: "In salt, which has no free electrons, one finds just this: the two numbers are equal.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE);
          return {
            question: `${who} adds up the electric energy of a sheared salt crystal over all ions around one. The six nearest ones give nothing at all to the stiffness, though their force is by far the strongest. How can that be?`,
            right: ["They sit along the axes, and in the shear their edges only turn", "What counts is x² y²/r⁵. For an ion straight to the right or straight above, x or y is zero."],
            wrong: [["Their forces cancel, since three are positive and three negative", "All six are of the same kind, unlike the one in the middle. They give nothing because their distance does not change.", "one-part-only"], ["They are so strong that they cannot be moved", "They do move. The ones above slide sideways. But they stay at the same distance, to first order.", "strong-spring-wins"]],
            solution: ["The energy of a pair depends on the distance alone. So an ion counts only if its distance changes.", "The one to the right and the one in front stay where they are. The one above slides sideways, across the line that joins them. That turns the line and does not make it longer, but for a tiny bit with the square of the slant.", "This tiny bit is balanced by the push between ions that touch.", "So the sum begins with the four like ions on the diagonals."],
            sense: "It is the same as with the springs: the edges do nothing, and the diagonals do the work.",
            because: "Put (1, 0, 0) and (0, 1, 0) into n₁² n₂²: in each case one factor is zero.",
          };
        },
        (r) => {
          const n = r.pick(["1.06, then 0.29, then −0.57, then 0.66", "one plus, a large minus, then a plus again"]), who = r.pick(["A program", "A student", "A teacher"]);
          return {
            question: `${who} works out from the electric energy how stiff salt is against a shear, and adds up the ions shell by shell, from the nearest ones outward. The sum jumps: ${n}, and it does not settle. Added up in cubes that hold as much plus as minus, it settles after three steps. Why?`,
            right: ["A ball of ions mostly has some charge left over", "With a charge left over, everything outside still matters, for it reaches far. A neutral cube hardly acts on what is far away."],
            wrong: [["The far ions are stronger than the near ones", "Each one is weaker the farther away it is. But there are more and more of them, and they must cancel in the right way.", "sign-turned"], ["The cubes hold fewer ions, so there is less to add", "In the end both ways take in all the ions. It is the order that decides whether the sum settles on the way.", "one-part-only"]],
            solution: ["Each shell has only plus or only minus ions, and the farther out, the more of them there are.", "So after each shell a large charge is left over, now plus, now minus. The sum swings along with it.", "Cut the crystal into cubes and count an ion on a face as ½, on an edge as ¼, at a corner as ⅛. Then each cube is neutral.", "Neutral blocks hardly feel each other from afar. So what lies outside changes little, and the sum settles at 0.348."],
            sense: "You pay your bills in the same way: income and costs month by month, not all the income first.",
            because: "The real crystal is neutral as a whole, so only a way of adding that respects this can come close to it early.",
          };
        },
        (r) => {
          const salt = r.pick(["Table salt", "Potassium chloride", "Sodium bromide"]), k = r.pick([2, 3]);
          return {
            question: `${salt} follows the picture of springs along the edges, k₁, and along the diagonals, k₂. Suppose a clever chemist could make the edge springs ${k} times as strong without touching the diagonals. What would change?`,
            right: [`C_xxxx would be less than ${k} times as large, C_xyxy the same`, "k₁ stands only in C_xxxx = (k₁ + 2 k₂)/a. The other two stiffnesses are k₂/a."],
            wrong: [[`C_xxxx, C_xxyy and C_xyxy would all be ${k} times as large`, "Only the edge springs have changed. In a shear they turn and do nothing.", "strong-spring-wins"], [`C_xxxx would be ${k} times as large, C_xyxy the same`, "The diagonals have a share in it too, and they are as before. So it grows by less.", "one-part-only"]],
            solution: ["Go through the three numbers. C_xxxx = (k₁ + 2 k₂)/a grows, but not in full proportion, for 2 k₂ stays.", "C_xxyy = k₂/a stays, for the pull to the sides comes from the diagonals.", "C_xyxy = k₂/a stays, for in a shear the edges only turn."],
            sense: "These salts are already softer along the diagonal of a face than along the edge. With such edge springs the difference would be larger still.",
            because: "Two of the three measured numbers would come out exactly as before, and that is how one could tell which springs the chemist has changed.",
          };
        },
      ],
    }),
  },
];

export const coach: LessonCoach = {
  lesson: "elastic-materials", mistakes, ideas,
  questions: {
    // In a solid, u_x = 0.002 y and u_y = 0.004 x. What is the shear strain e_xy?
    "1la57a1": {
      idea: "strain-map", level: 1,
      typed: [
        { value: 0.006, why: "That is the whole angle by which the corner closes. The table holds half of it.", mistake: "half-or-whole", work: ["0.002 + 0.004 = 0.006"] },
        { value: 0.001, why: "That is half the difference of the two slants, and it tells how far this piece has turned. A turn is no strain.", mistake: "moved-not-strained", work: ["½ (0.004 − 0.002) = 0.001"] },
        { value: 0.002, why: "That is the lean of the upright lines alone. The level lines tilt as well, by 0.004.", mistake: "one-part-only", work: ["∂u_x/∂y = 0.002"] },
        { value: 0.004, why: "That is the tilt of the level lines alone. The upright lines lean as well, by 0.002.", mistake: "one-part-only", work: ["∂u_y/∂x = 0.004"] },
      ],
      solution: ["Read the two slants. The movement to the right grows by 0.002 for each step up: ∂u_x/∂y = 0.002. The movement upward grows by 0.004 for each step to the right: ∂u_y/∂x = 0.004.", "The upright lines lean to the right and the level ones tilt up toward them. So the corner closes by both together, 0.006.", "The table holds half of the sum: e_xy = 0.003."],
      sense: "It lies between the two slants, as an average must. The difference of the slants says that the piece has turned a little too.",
    },
    // A copper crystal has C_xxxx = 168, C_xxyy = 121 and C_xyxy = 75.
    le0c9y: {
      idea: "stiffness-table", level: 1,
      typed: [
        { value: 47, why: "That is twice what you want. The condition says that the difference is 2 C_xyxy.", mistake: "stopped-early", work: ["168 − 121 = 47"] },
        { value: 75, why: "That is what copper really has. The question asks what it would have to be if all directions were equal.", mistake: "wrong-entry", work: ["C_xyxy = 75"] },
        { value: 121, why: "C_xyxy and C_xxyy are equal for simple springs between pairs of atoms, as in salt. That is another condition, and it has nothing to do with directions.", mistake: "special-as-rule", work: ["C_xyxy = C_xxyy = 121"] },
        { value: 144.5, why: "It is the difference and not the sum. One edge is stretched and the other one squeezed.", mistake: "sign-turned", work: ["(168 + 121) / 2 = 144.5"] },
      ],
      solution: ["Stretch the crystal by e along x and squeeze it by e along y. Along the edges the pull is (168 − 121) e = 47 e.", "Seen at 45 degrees it is a pure shear, with corners that give way by 2 e. There the stress is C_xyxy × 2 e.", "If all directions are equal, the two agree: C_xyxy = 47/2 = 23.5 GPa."],
      sense: "The real value is 75, so against this shear copper is about three times as stiff as it would be if all directions were alike.",
    },
    // In many rocks λ and μ are about equal. What is Poisson's ratio of such a rock?
    "1kggdrs": {
      idea: "stiffness-table", level: 1,
      typed: [
        { value: 0.5, why: "The 2 below the line is missing. There are two sides, and σ belongs to one of them.", mistake: "stopped-early", work: ["λ/(λ + μ) = μ/(2 μ) = 0.5"] },
        { value: 1, why: "You divided λ by μ. That says how they compare. σ is λ divided by 2 (λ + μ).", mistake: "stopped-early", work: ["λ/μ = 1"] },
        { value: 0.3, why: "0.3 is the σ of steel. There λ is one and a half times μ. In this rock they are equal.", mistake: "special-as-rule", work: ["σ = 0.3, as for steel"] },
        { value: 1 / 3, why: "You took the bracket as 2 λ + μ. The 2 belongs to both of them.", mistake: "one-part-only", work: ["λ/(2 λ + μ) = 1/3"] },
      ],
      solution: ["The sides of a pulled rod are free, and that gives σ = λ/(2 (λ + μ)).", "Put μ in the place of λ: μ/(2 (μ + μ)) = μ/(4 μ).", "μ cancels, and σ = ¼. How stiff the rock is does not matter, only that the two are equal."],
      sense: "It lies between 0 and ½, a little below the metals. Many rocks are measured to have about this value.",
    },
    // Why can sideways waves run through rock but not through water?
    "1f5rtis": {
      idea: "shakes-tell", level: 1, options: [{ mistake: "dense-decides", work: ["Rock is denser than water, and it carries the wave. So density must do it."] }, null, { mistake: "waves-mixed", work: ["Water waves are what you see on the sea, and that is its surface."] }],
      solution: ["In a sideways wave one layer slides and must pull the next one along.", "Rock springs back when it is sheared. Each layer pulls on the next, and the wave runs on.", "In water the layers slip past each other, and nothing pulls them back: μ = 0. The speed √(μ/ρ) is zero, so there is no such wave."],
      sense: "Squeezes run through both, for water resists being squeezed. That is how whales hear each other.",
    },
    // In some rock, squeeze waves go 6 km/s and shakes 3 km/s. The earthquake was 90 km away.
    "3r8uj3": {
      idea: "two-waves", level: 1,
      typed: [
        { value: 30, why: "That is how long the shake is on its way. The squeeze arrives after 15 seconds already, and the wait begins only then.", mistake: "stopped-early", work: ["90 / 3 = 30 s"] },
        { value: 45, why: "You added the two times. But both waves run at the same time, so take the difference.", mistake: "sign-turned", work: ["30 + 15 = 45 s"] },
        { value: 10, why: "You added the speeds. Each wave runs by itself, so each has its own time.", mistake: "special-as-rule", work: ["90 / (6 + 3) = 10 s"] },
      ],
      solution: ["The squeeze needs 90/6 = 15 s.", "The shake needs 90/3 = 30 s.", "Both started together, so the shake comes 30 − 15 = 15 s later."],
      sense: "Each kilometer adds 1/3 − 1/6 = 1/6 of a second, and 90 of them make 15 s.",
    },
    // How do we know that part of the Earth's core is liquid?
    x9qzvi: {
      idea: "shakes-tell", level: 1, options: [{ mistake: "must-be-seen", work: ["Molten rock comes out of volcanoes, so it must come from the liquid core."] }, { mistake: "must-be-seen", work: ["To know what is down there, somebody has to go and look."] }, null],
      solution: ["Every large earthquake sends squeezes and sideways waves through the Earth, and stations all around listen.", "Farther than about 11,500 km away the direct sideways waves are missing, while squeezes still come through the middle.", "Sideways waves cannot run through a liquid. So something liquid lies in the way."],
      sense: "The edge of this shadow even gives the size of the core: it begins 2,900 km down.",
    },
    // A scratch in a glass pane is 1.6 micrometers deep, and its tip has a radius of 1 nanometer.
    v9246o: {
      idea: "stress-crowds", level: 1,
      typed: [
        { value: 40, why: "That is the root alone. The rule has a 2 in front of it.", mistake: "stopped-early", work: ["√1,600 = 40"] },
        { value: 2.53, why: "You divided 1.6 by 1, but the one is in micrometers and the other in nanometers. 1.6 micrometers are 1,600 nanometers.", mistake: "small-units", work: ["2 × √(1.6/1) = 2.53"] },
        { value: 3200, why: "The root is missing. The stress grows only with the root of a/r.", mistake: "grows-evenly", work: ["2 × 1,600 = 3,200"] },
        { value: 1, why: "The scratch takes away hardly any glass. But the pull that it cuts off crowds at its tip.", mistake: "too-small", work: ["The pane is as good as whole, so nothing changes"] },
      ],
      solution: ["Bring both lengths to one unit: 1.6 micrometers = 1,600 nanometers.", "a/r = 1,600/1 = 1,600. The depth is 1,600 times the radius of the tip.", "√1,600 = 40, and 2 × 40 = 80."],
      sense: "So a pull of 90 N on each square millimeter makes more than 7,000 at the tip, and there the bonds give way. That is about what real panes hold.",
    },
    // You press a dent into a foam mattress and take your hand away. The dent fills up over half a minute.
    "575m1n": {
      idea: "what-comes-back", level: 1, options: [null, { mistake: "kinds-of-giving", work: ["It moves slowly, like syrup, so it flows."] }, { mistake: "kinds-of-giving", work: ["It did not jump back at once, so something has slipped."] }],
      solution: ["First question: does it come back in the end? Yes, the dent fills up completely. So nothing has slipped or flowed for good.", "Second question: when? Not at once, but over half a minute. Something holds the spring back.", "So it is a spring with a delay, like a spring that sits in honey."],
      sense: "The time tells how stiff the spring is compared with how sticky the honey is, about η/μ.",
    },
    // Imagine a crystal with springs along the cube edges only, and no diagonals.
    "1olilfi": {
      idea: "which-springs", level: 1, options: [{ mistake: "strong-spring-wins", work: ["The edge springs are the strongest, so they do most of the work."] }, null, { mistake: "one-part-only", work: ["I push at the top, so the top has to bear it."] }],
      solution: ["Look at one little cube while the top slides. The upright edges lean, and the level ones move along.", "None of them gets longer or shorter, but for a tiny bit with the square of the slant. A spring that keeps its length does not pull.", "So nothing pushes back. The whole crystal leans over, layer by layer."],
      sense: "Put C_xyxy = k₂/a with k₂ = 0, and you get zero as well.",
    },
    // How stiff is one atomic spring? k₁ = a (C_xxxx − 2 C_xxyy).
    "96l6aa": {
      idea: "springs-to-stiffness", level: 2,
      typed: [
        { value: 13.72, why: "You left out the diagonal springs. They do a part of the work, 2 C_xxyy.", mistake: "one-part-only", work: ["2.8 × 10⁻¹⁰ × 4.9 × 10¹⁰ = 13.7 N/m"] },
        { value: 10.22, why: "You took C_xxyy away once. The formula has it twice.", mistake: "one-part-only", work: ["4.9 − 1.25 = 3.65", "2.8 × 10⁻¹⁰ × 3.65 × 10¹⁰ = 10.2 N/m"] },
        { value: 3.5, why: "That is the diagonal spring, k₂ = a C_xxyy. The question asks for the edge spring.", mistake: "wrong-entry", work: ["2.8 × 10⁻¹⁰ × 1.25 × 10¹⁰ = 3.5 N/m"] },
        { value: 8.57e19, why: "You divided by a. The stiffness is the spring divided by a, so to get the spring back you multiply.", mistake: "upside-down", work: ["2.4 × 10¹⁰ / (2.8 × 10⁻¹⁰) = 8.57 × 10¹⁹"] },
      ],
      solution: ["C_xxxx holds both kinds of springs: (k₁ + 2 k₂)/a. The diagonals alone are C_xxyy = k₂/a.", "So take 2 C_xxyy away, and only k₁/a is left: 4.9 − 2 × 1.25 = 2.4, times 10¹⁰ N/m².", "Multiply by a: 2.8 × 10⁻¹⁰ × 2.4 × 10¹⁰ = 6.72 N/m. The powers of ten cancel."],
      sense: "The unit comes out right: m × N/m² = N/m. And it is about twice the diagonal spring, 3.5 N/m, as one would expect of the nearest neighbors.",
    },
    // Now put in the numbers for salt: e² = 2.31 × 10⁻²⁸ J·m and a = 2.82 × 10⁻¹⁰ m.
    "1nwk2k6": {
      idea: "springs-to-stiffness", level: 2,
      typed: [
        { value: 36.5, why: "The number 0.348 is missing. It is the sum over all the ions.", mistake: "stopped-early", work: ["2.31 × 10⁻²⁸ / (6.32 × 10⁻³⁹) = 3.65 × 10¹⁰"] },
        { value: 127, why: "A power of ten got lost in a⁴. 2.82⁴ is 63.2, so a⁴ is 63.2 × 10⁻⁴⁰, or 6.32 × 10⁻³⁹.", mistake: "small-units", work: ["0.348 × 2.31 × 10⁻²⁸ / (6.32 × 10⁻⁴⁰) = 1.27 × 10¹¹"] },
        { value: 0.0127, why: "You divided by 10¹² in place of 10⁹ at the end. 1 GPa is 10⁹ N/m².", mistake: "small-units", work: ["1.27 × 10¹⁰ N/m² = 0.0127 × 10¹² N/m²"] },
      ],
      solution: ["a² = (2.82 × 10⁻¹⁰)² = 7.95 × 10⁻²⁰ m².", "a⁴ is the square of that: 6.32 × 10⁻³⁹ m⁴.", "0.348 × 2.31 × 10⁻²⁸ = 8.04 × 10⁻²⁹.", "Divided by a⁴: 8.04 × 10⁻²⁹ / (6.32 × 10⁻³⁹) = 1.27 × 10¹⁰ N/m², and that is 12.7 GPa."],
      sense: "Joules times meters, divided by meters to the fourth, is joules for each cubic meter. That is the same as newtons for each square meter, as a stiffness must be.",
    },
    // You measure a new cube crystal and find C_xxyy = 100 and C_xyxy = 40.
    "1fxhoyp": {
      idea: "which-springs", level: 2, options: [{ mistake: "special-as-rule", work: ["For salt the two are equal, so they must be equal here."] }, { mistake: "special-as-rule", work: ["It does not follow the rule for springs, so there are no springs."] }, null],
      solution: ["For forces that act straight between pairs of atoms, the same diagonal springs are behind both numbers, and they come out equal.", "Here they differ by far. So the forces in this crystal are not of that simple kind.", "What makes C_xxyy the larger one? Something that resists a change of volume but not a shear. The free electrons of a metal do that."],
      sense: "Copper has 121 and 75, gold 163 and 42. This crystal would fit into that row.",
    },
  },
};
