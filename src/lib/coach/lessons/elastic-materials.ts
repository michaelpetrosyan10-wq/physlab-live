/** Why solids are stiff: what people believe about strain, waves in the Earth, cracks and atomic springs, and new problems about them. */
import { area, fromCases, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { an, capital, num as written, PEOPLE, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "moved-not-strained", habit: "change", name: "Took a movement for a strain",
    thinking: "You went by the movement, which makes sense, because that's what you see and what u_x and u_y stand for. When dots have moved or lines lean, it feels like something must have happened to the solid.",
    why: [
      "Carry a jelly across the table. Every dot in it moves by a meter, but no dot gets any closer to its neighbor. Nothing is stretched, so the jelly doesn't push back at all.",
      "Now turn the plate a little. The horizontal lines tilt, and the vertical lines lean just as much. But every corner is still square and every gap is the same as before, so again there's no strain.",
    ],
    fix: "Compare neighbors. Has the gap between two dots changed? Has a square corner opened or closed? Only that is strain.",
    always: "Don't ask how far it moved. Ask how much farther than its neighbor.",
  },
  {
    id: "half-or-whole", habit: "names", name: "Mixed up the corner and the table",
    thinking: "The same shear comes with two numbers: the angle by which the corner closes, and the entry e_xy in the table. One is twice the other, so it's easy to grab the wrong one.",
    why: [
      "Lean the upright lines by 0.03 and tilt the level ones toward them by 0.01. The corner between them closes by both together, 0.04, and that's what a protractor would show.",
      "The table holds half of that, 0.02, because only then does it follow the same rule as every other tensor when you turn your axes. Nothing in nature gets halved. It's just how we keep the books.",
    ],
    fix: "Add the two slopes. The sum is the angle of the corner, and it goes with μ. Half of it is the entry e_xy, and that goes with 2μ.",
    always: "The corner gets the whole sum, the table gets half.",
  },
  {
    id: "one-part-only", habit: "part", name: "Counted only one of several parts",
    thinking: "Several things work together here, and you followed one of them. You got that one right. The others are easy to miss, because they look so much like the first or only show up at the end.",
    why: [
      "Draw a square on a sheet of rubber and shear it. You can lean the vertical sides, tilt the level ones, or do both. If you only watched the vertical sides, you'd say nothing happened in the second case.",
      "It's the same with a delay between two waves, or a pull that comes from two kinds of springs. Each part is really there, whether you write it down or not.",
    ],
    fix: "Before you calculate, list the parts. Give each one its own line, and put them together at the end.",
    always: "Ask what else is at work, and give it its own line.",
  },
  {
    id: "wrong-entry", habit: "names", name: "Took the wrong number from the table",
    thinking: "This lesson is full of stiffnesses with names that look alike: C_xxyy and C_xyxy, λ and μ, K and Y. You knew what to do, but you picked up the neighbor of the number that belongs here.",
    why: [
      "Read the letters. In C_xxyy the first pair is xx, a pull along x, and the second is yy, a stretch along y. So it connects a pull to a stretch across it. In C_xyxy both pairs are xy, so it connects a shear stress to a shear.",
      "The difference is big. In copper the first is 121 and the second is 75. Water has a large λ, because it resists being squeezed, but its μ is zero, because it doesn't resist shear at all.",
    ],
    fix: "Say in words what is being strained and what pushes back. Then find the number that connects the two.",
    always: "First pair: which stress. Second pair: which strain.",
  },
  {
    id: "special-as-rule", habit: "limits", name: "Took a special case for the rule",
    thinking: "You met a neat rule in one example, and there it was exactly right. So it's natural to expect it everywhere, or to think that if it fails, something must be wrong.",
    why: [
      "In salt, C_xxyy and C_xyxy are equal for a reason: the ions act on each other straight along the line between them. Take that reason away and the rule goes too. In copper the two are 121 and 75, and nobody made a mistake.",
      "It's the same with \"equally stiff in all directions\". That holds for glass and for a lump of many grains, but not for a single crystal. Diamond cutters rely on it, because a diamond splits cleanly along just a few directions.",
    ],
    fix: "For every rule, ask what it depends on. Then check whether that's true in the case in front of you.",
    always: "Ask why the rule holds, and whether that's true here.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is true, and you do need it. But it's a number from the middle: a square before you take the root, a sum before you divide it, or one time before you subtract the other.",
    why: [
      "The units give it away. Stiffness divided by density gives m²/s², which is a speed squared, not a speed. For steel it's 34 million, and nothing in steel travels at 34 million meters a second.",
      "So does the size. The stiffness of a rock or a metal is somewhere between a few and several hundred GPa, and a delay between two waves is shorter than the slower wave's whole trip.",
    ],
    fix: "Say in one sentence what your last number is, with its unit. Then read the question again.",
    always: "Name your number and its unit, then read the question once more.",
  },
  {
    id: "sign-turned", habit: "direction", name: "Turned a plus into a minus",
    thinking: "You had all the right pieces, and one of them went in with the wrong sign. In this lesson lines lean left or right and gaps grow or shrink, so almost every piece needs a moment's thought about its sign.",
    why: [
      "Test it on a case you already know. Turn a jelly without straining it: horizontal lines tilt by +θ and upright ones by −θ. So shear has to come from the sum of the two, because only the sum is zero then.",
      "Or test it with free sides. When you pull a rod it gets thinner, so if your formula makes it thicker, a sign has flipped.",
    ],
    fix: "For each piece, say in words whether it makes things longer or shorter, sooner or later. Only then write the sign.",
    always: "Try a case where you know the answer, such as a plain turn.",
  },
  {
    id: "upside-down", habit: "sums", name: "Put a number on the wrong side",
    thinking: "You had the right numbers and the right idea, but one of them ended up on the wrong side of the fraction, or you multiplied where the formula divides.",
    why: [
      "Make one number much larger and ask what should happen. A sharper crack has a smaller r and a larger stress, so r belongs in the denominator. Denser rock is harder to get moving, so ρ belongs there too.",
      "The units help too. Take newtons per meter of stretch and divide by the length of one little cube, and you get newtons per square meter, which is the stiffness of a solid. If you multiply, you get plain newtons.",
    ],
    fix: "Go through the letters one at a time. If there's more of this one, should the result get larger or smaller?",
    always: "Make one number huge and see if the answer moves the right way.",
  },
  {
    id: "small-units", habit: "units", name: "Lost a factor between the units",
    thinking: "Your method was right, and some zeros got lost along the way. We've got nanometers, micrometers, gigapascals and seconds side by side here, and each one hides a power of ten.",
    why: [
      "A micrometer is 1,000 nanometers, and a meter is 10⁹ of them. A scratch of 1.6 micrometers and a tip of 1 nanometer sound about the same size if you only read the numbers, but one is 1,600 times the other.",
      "Under a root or in a fourth power, a lost factor turns into something strange. If an atomic spring comes out as strong as the spring of a truck, look for the zeros.",
    ],
    fix: "Write both lengths in the same unit before you divide them. Write GPa as 10⁹ N/m² before you combine it with meters.",
    always: "Same units first, then divide.",
  },
  {
    id: "grows-evenly", habit: "scaling", name: "Let it grow in proportion",
    thinking: "Four times as deep, so four times the stress. Twice as stiff, so twice as fast. So many things in daily life go in step like that, so it feels like a safe guess.",
    why: [
      "But here we have roots and powers. A wave's speed goes with the root of the stiffness, so to run twice as fast, the rock has to be four times as stiff. Cracks have a root too: four times as deep only doubles the stress at the tip.",
      "And the electric stiffness of a salt goes with 1/a⁴. Move the ions apart by a tenth, and the crystal gets softer by about a third, not by a tenth.",
    ],
    fix: "Look for the root or the power in the formula, and put your factor through it.",
    always: "Put the factor through the root or the power before you use it.",
  },
  {
    id: "dense-decides", habit: "cause", name: "Thought that density carries the wave",
    thinking: "Rock is dense and hard, air is thin and soft, and sound travels much faster in rock. So it looks as if a wave needs something dense to run through, and the denser the faster.",
    why: [
      "Mercury is five times as dense as granite. Yet it carries no sideways waves at all, and its squeezes only go 1,450 m/s, while granite's go more than 5,000.",
      "What makes a wave is the push back. When one layer moves, it has to pull the next one along, and that takes stiffness. Density just makes each layer slower to get going.",
    ],
    fix: "First ask what pushes back. For a squeeze it's λ + 2μ, and for a shake it's μ alone. Then let the density slow it down.",
    always: "Stiffness makes the wave. Density only slows it.",
  },
  {
    id: "waves-mixed", habit: "names", name: "Took one kind of wave for another",
    thinking: "Ripples on a pond, sound in the air, squeezes and shakes in rock: we call all of them waves, and the ripples are the first ones we ever see. So it's easy to mix up what belongs to which.",
    why: [
      "Ocean waves live at the border between water and air, where gravity pulls the crests down and fills in the valleys. Dive deep enough and it's calm, even with a storm raging above you.",
      "Other kinds run through the inside. Lay a long soft spring on the floor. Push its end and a squeeze runs along it, flick the end sideways and you get a shake. A row of loose marbles passes on only the push, because nothing pulls a marble back sideways. Layers of water are like those marbles.",
    ],
    fix: "Ask where the wave runs, at a surface or through the inside. Then ask how the material moves, and what brings it back.",
    always: "Name the wave first: ripple, squeeze or shake. Then ask what brings it back.",
  },
  {
    id: "must-be-seen", habit: "cause", name: "Thought someone had to go and look",
    thinking: "To find out what's in a closed box, you open it. So to know what's inside the Earth, someone must have drilled down, or something must have come up. That's how we learn about most things around us.",
    why: [
      "Knock on a barrel and you can hear how full it is. Shake a wrapped present and you know if something's loose inside. You learn about the inside from how it answers.",
      "The deepest hole is 12 km, lava comes from the upper few hundred, and the core begins at 2,900 km. But every large earthquake sends waves through all of it, and stations all over the world record what arrives and what doesn't.",
    ],
    fix: "Ask what could travel through the inside and tell us something. Then ask what would arrive if it were solid, and what if it were liquid.",
    always: "The waves that arrive, and the ones that don't, tell you what's in between.",
  },
  {
    id: "too-small", habit: "scaling", name: "Thought it too small to matter",
    thinking: "A scratch no one can see, a hole much smaller than the plate: nearly all the material is still there, so it should be nearly as strong. For weight or price, that would be right.",
    why: [
      "Try to tear open a bag of chips at a smooth edge, and then at a tiny notch. The notch is a millimeter deep in a bag 20 cm wide, and it makes all the difference.",
      "The cut part can't carry any pull. That pull has to go around, and it crowds into the little bit of material right at the tip. How much it crowds depends on how sharp the tip is, not just on how much is cut away.",
    ],
    fix: "Look for the sharpest inner corner, and ask how the pull gets around it.",
    always: "It's the sharp tip that matters, not how much is missing.",
  },
  {
    id: "kinds-of-giving", habit: "names", name: "Mixed up the ways a solid gives",
    thinking: "Something changed its shape, and you had to say how: did it spring, slip or flow? They all look alike while you push. The difference only shows afterward, and only if you wait long enough.",
    why: [
      "Press your thumb into a rubber ball, a lump of clay and a foam pillow, and let go. The rubber jumps back, the clay keeps the dent forever, and the pillow keeps it for a while and then loses it.",
      "So two questions sort them out. Does it come back in the end? If it does, it's a spring, quick or slow. If not, layers have slipped or the material has flowed. And does it take a certain minimum force? Slipping in a metal does, flowing doesn't.",
    ],
    fix: "Let go in your mind and wait. What comes back right away, what comes back later, and what stays?",
    always: "Let go and wait. What comes back, and when?",
  },
  {
    id: "strong-spring-wins", habit: "cause", name: "Trusted the strongest spring",
    thinking: "The strongest springs should do most of the work. That sounds convincing, and when all the springs get stretched alike, it's right.",
    why: [
      "Nail four strong boards into a square, with one nail at each corner. Push it sideways and it folds up flat, no matter how strong the boards are. Their length never changes, so they never get to pull back.",
      "Now stretch a thin wire along each diagonal, and the square stands firm. The weak wires do the job, because one of them would have to get longer.",
    ],
    fix: "For each spring, first ask if its length changes. Only then ask how strong it is.",
    always: "A spring that only turns doesn't pull back.",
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
    spot: "You're told how dots have moved, as u_x and u_y or in millimeters, and asked for a strain, the angle of a corner, or a turn.",
    teach: [
      "Picture people standing in a row, an arm's length apart, holding hands. If everybody takes one step to the right, nobody's arm gets pulled. But if each one steps a little farther than the neighbor on the left, every arm does. So what counts is how the step changes along the row, and that's a slope: ∂u_x/∂x.",
      "Now put more rows behind the first. If each row steps a little farther to the right than the one in front of it, the lines from front to back start to lean, and that lean is ∂u_x/∂y. In the same way, ∂u_y/∂x tilts the horizontal lines.",
      "One of these slopes by itself can fool you. When the whole crowd turns, both sets of lines slope too, by the same amount but with opposite signs, and nobody's arm gets pulled. So add the two. A turn gives zero, and all that's left is how much the corners have closed.",
      "So we get three numbers from the two slopes. Their sum is the angle by which a corner closes, half the sum is the entry e_xy of the table, and half the difference is the turn.",
    ],
    plan: [
      "Write down the four slopes: ∂u_x/∂x, ∂u_x/∂y, ∂u_y/∂x, ∂u_y/∂y. Each one is a difference divided by a distance.",
      "The same letter twice means a stretch. Two different letters mean a lean.",
      "Corner angle = sum of the two leans. e_xy = half of the sum. Turn = half of ∂u_y/∂x − ∂u_x/∂y.",
      "For the volume, add the three stretches. Leaning doesn't change it.",
      "Test it on a plain turn: every strain has to come out zero.",
    ],
    say: {
      ask: "Someone shows you two photos of a jelly and says, \"All its vertical lines lean, so it's been sheared.\" What do you still have to check?",
      points: ["Whether the horizontal lines tilt too, and which way", "If they turn the same way around, the jelly has only turned", "In a shear, the corners are no longer square", "So you have to add the two slopes"],
      model: "I'd look at the horizontal lines too. If the whole jelly has just turned, they tilt by the same angle as the upright ones, the same way around, and every corner is still square. Then nothing is strained. It's only a shear if the corners have opened or closed, so I add the two slopes with their signs and see if anything is left.",
    },
    step: "The shear strain",
    before: { lesson: "tensors", what: "what a table of nine numbers says about a point, and what happens when you turn the axes" },
    make: (r, level): Made | null => {
      const stuff = r.pick(["jelly", "slab of rubber", "block of foam", "sheet of soft plastic"]), mil = (x: number) => `${x < 0 ? "−" : ""}${round(Math.abs(x) / 1000, 4)}`;
      if (level === 1) {
        if (r.chance(0.5)) {
          const gap = r.pick([5, 8, 10, 12, 20, 25, 40]), a = r.int(2, 30) / 10, more = r.pick([0.1, 0.2, 0.3, 0.4, 0.5]), b = round(a + more, 3), e = more / gap;
          return {
            question: `Two dots on a ${stuff} are ${gap} mm apart, one to the right of the other. You pull, and the left dot moves ${num(a)} mm to the right while the right dot moves ${num(b)} mm to the right. What is the strain e_xx between them?`,
            right: { value: e, why: `The gap grew by ${num(b)} − ${num(a)} = ${more} mm, and ${more} / ${gap} = ${num(e)}.` },
            wrong: [
              { value: b / gap, why: "You used the right dot's whole movement. But the left one moved along with it, and only the difference stretches what's in between.", mistake: "moved-not-strained", work: [`${num(b)} / ${gap} = ${num(b / gap)}`] },
              { value: more, why: `That's how much the gap grew, in millimeters. The strain is that as a fraction of the ${gap} mm.`, mistake: "stopped-early", work: [`${num(b)} − ${num(a)} = ${more}`] },
              { value: (a + b) / gap, why: "You added the two movements. Both dots go to the right, so the gap only grows by the difference.", mistake: "sign-turned", work: [`(${num(a)} + ${num(b)}) / ${gap} = ${num((a + b) / gap)}`] },
            ],
            typed: { unit: "", hint: "How much longer is the gap now, as a fraction of what it was?" },
            solution: [`The right dot moved ${num(b)} − ${num(a)} = ${more} mm farther than the left one, so the gap grew by ${more} mm.`, `As a fraction of the gap, that's ${more} / ${gap} = ${num(e)}. It has no unit, because we divided millimeters by millimeters.`],
            sense: `Every millimeter there got longer by ${num(e * 1000)} thousandths of a millimeter.`,
            proof: () => { let x = 0; for (let i = 0; i < 1000; i++) x += (gap / 1000) * (1 + e); return (x - gap) / gap; },
          };
        }
        const p = r.int(1, 9) * r.sign(), q = r.int(1, 9) * (p < 0 ? 1 : r.sign()), v = (p + q) / 2;
        if (v === 0) return null;
        return {
          question: `In a solid u_x = ${mil(p)} y and u_y = ${mil(q)} x. What is the shear strain e_xy?`,
          right: { value: v / 1000, why: `Half the sum of the two slopes: ½ (${mil(p)} ${q < 0 ? "−" : "+"} ${mil(Math.abs(q))}) = ${mil(v)}.` },
          wrong: [
            { value: (p + q) / 1000, why: "That's the whole angle by which the corner closes. The table holds half of it.", mistake: "half-or-whole", work: [`${mil(p)} ${q < 0 ? "−" : "+"} ${mil(Math.abs(q))} = ${mil(p + q)}`] },
            { value: (q - p) / 2000, why: "That's half the difference of the two slopes, which tells you how far this piece has turned. A turn isn't a strain.", mistake: "moved-not-strained", work: [`½ (${mil(q)} − ${inside(p / 1000)}) = ${mil((q - p) / 2)}`] },
            { value: p / 2000, why: "You only used the lean of the vertical lines. The horizontal lines tilt too.", mistake: "one-part-only", work: [`½ × ${inside(p / 1000)} = ${mil(p / 2)}`] },
          ],
          typed: { unit: "", hint: "You have two slopes, ∂u_x/∂y and ∂u_y/∂x. How do you get e_xy from them?" },
          solution: [`The vertical lines lean by ∂u_x/∂y = ${mil(p)}, and the level ones tilt by ∂u_y/∂x = ${mil(q)}.`, `Their sum, ${mil(p + q)}, is the angle by which the corner ${p + q > 0 ? "closes" : "opens"}. For a plain turn it would be zero.`, `The table holds half of that: e_xy = ${mil(v)}.`],
          sense: p === q ? "The two slopes are equal, so this piece hasn't turned at all." : `The slopes aren't equal, so the piece has also turned, by ${mil(Math.abs(q - p) / 2)} radians.`,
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
            question: `Someone draws a square corner on a ${stuff}, with a vertical line ${H} mm high and a horizontal line ${W} mm long. After a push, the corner is still in its place, but the top of the vertical line has moved ${num(a)} mm to the right, and the far right end of the horizontal line has gone ${q > 0 ? "up" : "down"} by ${num(Math.abs(b))} mm. By how many thousandths of a radian has the corner closed?`,
            right: { value: v, why: `The vertical line leans by ${num(a)} / ${H} = ${mil(p)} and the horizontal line tilts by ${mil(q)}. Together that's ${mil(v)}, or ${v} thousandths.` },
            wrong: [
              { value: v / 2, why: "That's the entry e_xy of the table. The corner itself closes by the whole sum.", mistake: "half-or-whole", work: [`½ (${p} ${add(q)}) = ${num(v / 2)}`] },
              { value: p, why: `You only looked at the vertical line. The horizontal line has ${q > 0 ? "tilted up toward it" : "tilted down, away from it"}.`, mistake: "one-part-only", work: [`${num(a)} / ${H} = ${mil(p)}`] },
              { value: p - q, why: q > 0 ? "The two lines lean toward each other, so the two angles add up." : "The horizontal line tilts away from the upright one, which opens the corner again. So you have to subtract it.", mistake: "sign-turned", work: [`${p} ${add(-q)} = ${num(p - q)}`] },
            ],
            typed: { unit: "thousandths of a radian", hint: "By what angle does each line lean? Do they lean toward each other or away?" },
            solution: [`When a line leans only a little, its angle in radians is the distance its end moved sideways, divided by its length.`, `The vertical line leans to the right by ${num(a)} / ${H} = ${mil(p)}.`, `The horizontal line tilts ${q > 0 ? "up" : "down"} by ${num(Math.abs(b))} / ${W} = ${mil(Math.abs(q))}, ${q > 0 ? "toward the vertical line, so it closes the corner more" : "away from the vertical line, so it opens the corner"}.`, `Together that's ${mil(p)} ${q > 0 ? "+" : "−"} ${mil(Math.abs(q))} = ${mil(v)}, or ${v} thousandths of a radian.`],
            sense: `That's about ${num(v * 0.0573, 2)} degrees. The corner isn't square anymore, but you'd need a good eye to see it.`,
            proof: () => (Math.PI / 2 - (Math.atan2(H * 1000, a) - Math.atan2(b, W * 1000))) * 1e6,
          };
        }
        const [A, D] = [r.int(1, 9), r.int(1, 9) * r.sign()], B = r.int(1, 9) * r.sign(), C = r.int(1, 9), line = `u_x = ${mil(A)} x ${B < 0 ? "−" : "+"} ${mil(Math.abs(B))} y and u_y = ${mil(C)} x ${D < 0 ? "−" : "+"} ${mil(Math.abs(D))} y`;
        if (kind === 1) {
          const v = (C - B) / 2;
          if (v === 0 || C + B === 0) return null;
          return {
            question: `At some place in a solid, ${line}. By how many thousandths of a radian has the piece there turned counterclockwise? (Minus means clockwise.)`,
            right: { value: v, why: `Half the difference of the slopes: ½ (${C} − ${inside(B)}) = ${num(v)}, in thousandths.` },
            wrong: [
              { value: (C + B) / 2, why: "That's the shear strain e_xy, half the sum of the slopes. In a plain turn it's zero, so it can't measure a turn.", mistake: "sign-turned", work: [`½ (${C} ${add(B)}) = ${num((C + B) / 2)}`] },
              { value: C - B, why: "In a plain turn both slopes show the same angle, once with a plus and once with a minus. So their difference counts it twice.", mistake: "half-or-whole", work: [`${C} − ${inside(B)} = ${num(C - B)}`] },
              { value: C, why: "You only used the horizontal lines. Part of their tilt can come from a shear, and the vertical lines tell you how much.", mistake: "one-part-only", work: [`∂u_y/∂x = ${mil(C)}`] },
            ],
            typed: { unit: "thousandths", hint: "A plain turn by θ gives ∂u_y/∂x = +θ and ∂u_x/∂y = −θ. How do you get θ from the two?" },
            solution: [`The two slopes we need are ∂u_y/∂x = ${mil(C)} and ∂u_x/∂y = ${mil(B)}. The other two numbers are stretches and don't matter here.`, "A turn by θ makes the first one +θ and the second −θ, while a shear makes them equal. So in the difference the shear drops out, and the turn is in there twice.", `θ = ½ (${mil(C)} − ${inside(B / 1000)}) = ${mil(v)} radians, which is ${num(v)} in thousandths.`],
            sense: `${v < 0 ? "The minus means it turned clockwise. " : ""}The part of the slopes that isn't turning is the shear, e_xy = ${mil((C + B) / 2)}.`,
            proof: () => { let sum = 0; for (let i = 0; i < 360; i++) { const w = (i * Math.PI) / 180, x = Math.cos(w), y = Math.sin(w); sum += x * (C * x + D * y) - y * (A * x + B * y); } return sum / 360; },
          };
        }
        const v = A + D;
        if (Math.abs(v) < 2) return null;
        return {
          question: `At some place in a solid, ${line}. Nothing moves along z. By how many parts in 1,000 does the volume ${v > 0 ? "grow" : "shrink"} there?`,
          right: { value: Math.abs(v), why: `Only the stretches count: ${A} ${add(D)} = ${num(v)} parts in 1,000.` },
          wrong: [
            { value: A, why: `That's just the stretch along x. There's another one along y, ${num(D)}.`, mistake: "one-part-only", work: [`∂u_x/∂x = ${mil(A)}`] },
            { value: Math.abs(A + B + C + D), why: "You also added the two leans. When lines lean, the shape changes but not the volume, like a deck of cards pushed over.", mistake: "moved-not-strained", work: [`${A} ${add(B)} ${add(C)} ${add(D)} = ${num(A + B + C + D)}`] },
            { value: Math.abs(A - D), why: `The two stretches add up with their signs. Along y it gets ${D > 0 ? "longer" : "shorter"}, so you have to ${D > 0 ? "add that part" : "subtract that part"}.`, mistake: "sign-turned", work: [`${A} ${add(-D)} = ${num(A - D)}`] },
          ],
          typed: { unit: "parts in 1,000", hint: "Which of the four numbers are stretches, and which just make lines lean?" },
          solution: [`The stretch along x is ∂u_x/∂x = ${mil(A)}, along y it's ∂u_y/∂y = ${mil(D)}, and along z it's zero.`, `The other two numbers, ${mil(B)} and ${mil(C)}, only make the lines lean.`, `Small fractions add up: ${mil(A)} ${D < 0 ? "−" : "+"} ${mil(Math.abs(D))} = ${mil(v)}, so the volume ${v > 0 ? "grows" : "shrinks"} by ${Math.abs(v)} parts in 1,000.`],
          sense: "This sum is the divergence of the displacement, ∇ · u. It tells you how much the arrows spread apart.",
          proof: () => { const t = 1e-7; return Math.abs(((1 + A * t) * (1 + D * t) - B * t * C * t - 1) / t); },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [dx, dy, len] = r.pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [1, 1, Math.SQRT2], [8, 6, 10]] as const), a = r.int(2, 9), b = r.pick([-4, -3, -2, -1, 1, 2, 3]), c = r.pick([-3, -2, -1, 1, 2, 3, 4]), l2 = Math.round(len * len), v = (dx * dx * a + dy * dy * b + 2 * dx * dy * c) / l2;
        if (Math.abs(v) < 0.3) return null;
        const right = a * dx + c * dy, up = c * dx + b * dy, long = Number.isInteger(len) ? String(len) : `√${l2}`, turned = dx * dx * a + dy * dy * b - 2 * dx * dy * c;
        return {
          question: `At one spot on a loaded steel plate, e_xx = ${a}, e_yy = ${num(b)} and e_xy = ${num(c)}, all in ten-thousandths. An engineer has glued a thin wire there that runs ${dx} ${dx === 1 ? "part" : "parts"} to the right for every ${dy} ${dy === 1 ? "part" : "parts"} up. How many ten-thousandths longer does the wire get? (Minus means shorter.)`,
          right: { value: v, why: `(${dx}² × ${a} + ${dy}² × ${inside(b)} + 2 × ${dx} × ${dy} × ${inside(c)}) / ${l2} = ${num(v)}.` },
          wrong: [
            { value: (dx * dx * a + dy * dy * b) / l2, why: "You left out the shear. When a corner closes, one diagonal gets longer and the other gets shorter, and this wire runs at a slant.", mistake: "one-part-only", work: [`(${dx * dx} × ${a} + ${dy * dy} × ${inside(b)}) / ${l2} = ${num((dx * dx * a + dy * dy * b) / l2)}`] },
            { value: (dx * dx * a + dy * dy * b + dx * dy * c) / l2, why: "The shear comes in twice, once because the far end moves right and once because it moves up.", mistake: "half-or-whole", work: [`(${dx * dx} × ${a} + ${dy * dy} × ${inside(b)} + ${dx * dy} × ${inside(c)}) / ${l2} = ${num((dx * dx * a + dy * dy * b + dx * dy * c) / l2)}`] },
            { value: (dx * dx * a + dy * dy * b - 2 * dx * dy * c) / l2, why: `The sign of the shear got flipped. This wire runs right and up, and ${c > 0 ? "a corner that closes makes that diagonal longer" : "a corner that opens makes that diagonal shorter"}.`, mistake: "sign-turned", work: [`${dx * dx} × ${a} + ${dy * dy} × ${inside(b)} ${add(-2 * dx * dy * c)} = ${num(turned)}`, `${num(turned)} / ${l2} = ${num(turned / l2)}`] },
          ],
          typed: { unit: "ten-thousandths", hint: "Hold one end of the wire in place. How far does the other end move to the right, and how far up? How much of that is along the wire?" },
          solution: [
            `Hold the lower end in place and look at the upper end, ${dx} to the right and ${dy} up. (If the plate turns, that doesn't change any length, so we can leave it out.)`,
            `It moves to the right by e_xx × ${dx} + e_xy × ${dy} = ${num(right)}, and up by e_xy × ${dx} + e_yy × ${dy} = ${num(up)}.`,
            `Only the part along the wire makes it longer. The wire goes ${dx} right and ${dy} up over its length ${long}, so that part is (${dx} × ${inside(right)} + ${dy} × ${inside(up)}) / ${long}.`,
            `To get it as a fraction of the length ${long}, divide once more. In ten-thousandths, that's ${num(dx * right + dy * up)} / ${l2} = ${num(v)}.`,
          ],
          sense: "Three wires like this, in three directions, are enough to find all three strains of a plate. That's how engineers test bridges and wings.",
          proof: () => threadGrows(a * 1e-4, c * 1e-4, c * 1e-4, b * 1e-4, dx, dy) * 1e4,
        };
      }
      if (kind === 1) {
        const a = r.int(2, 12), b = r.pick([-6, -5, -4, -3, -2, -1, 1, 2, 3, 4]), v = a - b;
        if (v <= 0) return null;
        return {
          question: `A plate is stretched by ${a} parts in 1,000 along x and ${b < 0 ? `squeezed by ${-b}` : `by ${b}`} ${Math.abs(b) === 1 ? "part" : "parts"} in 1,000 along y. Lines along x and y don't lean. A small square is drawn on it, standing on one corner. By how many thousandths of a radian do its right angles change?`,
          right: { value: v, why: `In axes turned by 45 degrees the off-diagonal entry is ½ (${a} − ${inside(b)}) = ${num(v / 2)}, and a corner changes by twice that: ${v}.` },
          wrong: [
            { value: v / 2, why: "That's the shear strain in the turned axes. The corner itself changes by twice as much.", mistake: "half-or-whole", work: [`½ (${a} − ${inside(b)}) = ${num(v / 2)}`] },
            { value: Math.abs(a + b), why: `An equal stretch both ways would only make the square larger, and its corners would stay square. So it's the difference that counts.`, mistake: "sign-turned", work: [`${a} ${add(b)} = ${num(a + b)}`] },
            { value: a, why: "You only used the stretch along x. What happens along y turns the slanted sides too.", mistake: "one-part-only", work: [`Only the ${a} along x`] },
          ],
          typed: { unit: "thousandths of a radian", hint: "Follow one slanted side. Its end moves along x and along y. By what angle does the side turn, and what does its neighbor do?" },
          solution: [
            "Follow a side of the small square that runs one step right and one step up.",
            `Its end moves ${a} thousandths to the right and ${Math.abs(b)} ${b > 0 ? "up" : "down"}. The part of that at right angles to the side is (${a} − ${inside(b)}) / √2, and the side is √2 long, so in thousandths it turns by ${num(v / 2)}.`,
            "The next side slants the other way, and it turns by the same amount in the opposite direction.",
            `So the corner between them changes by 2 × ${num(v / 2)} = ${v}, in thousandths of a radian.`,
          ],
          sense: "Along x and y there's no shear, but on the slant there is. It's the same strain, just described in different axes.",
          proof: () => { const t = 1e-6, x = 1 + a * t, y = 1 + b * t; return (Math.PI / 2 - 2 * Math.atan2(y, x)) / t * (a > b ? 1 : -1); },
        };
      }
      const s = r.int(1, 9) * r.sign(), w = r.int(1, 9), flat = r.chance(0.5), v = flat ? s + w : s - w;
      if (v === 0) return null;
      return {
        question: `At one point of a bent strip of rubber the shear strain is e_xy = ${mil(s)}, and the piece there has also turned by ${mil(w)} radians counterclockwise. By how much do the ${flat ? "horizontal lines tilt? Give ∂u_y/∂x" : "vertical lines lean? Give ∂u_x/∂y"} in thousandths, with its sign.`,
        right: { value: v, why: `The shear adds ${num(s)} to each slope, and the turn adds ${flat ? `+${w} to ∂u_y/∂x` : `−${w} to ∂u_x/∂y`}. That makes ${num(v)}.` },
        wrong: [
          { value: flat ? s - w : s + w, why: `That's the slope of the other lines. A counterclockwise turn tilts horizontal lines up, which counts as plus, and leans vertical lines to the left, which counts as minus.`, mistake: "sign-turned", work: [`${num(s)} ${flat ? "−" : "+"} ${w} = ${num(flat ? s - w : s + w)}`] },
          { value: s, why: "That would be right if the piece hadn't turned. The turn makes the lines slope too.", mistake: "one-part-only", work: [`Only the shear: ${num(s)}`] },
          { value: 2 * s, why: "That's the angle by which the corner changes, with both slopes together. You need just one of them, and the turn is still missing.", mistake: "half-or-whole", work: [`2 × ${inside(s)} = ${num(2 * s)}`] },
        ],
        typed: { unit: "thousandths", hint: "The two slopes add up to 2 e_xy, and half their difference is the turn. That's two equations for two numbers." },
        solution: [`We know two things. In thousandths, half the sum of the slopes is ½ (∂u_x/∂y + ∂u_y/∂x) = ${num(s)}.`, `Half the difference is ½ (∂u_y/∂x − ∂u_x/∂y) = ${w}.`, `${flat ? "Add the two equations" : "Subtract the second equation from the first"}, and ${flat ? "∂u_x/∂y" : "∂u_y/∂x"} drops out: ${flat ? "∂u_y/∂x" : "∂u_x/∂y"} = ${num(s)} ${flat ? "+" : "−"} ${w} = ${num(v)}.`],
        sense: `The other slope is ${num(flat ? s - w : s + w)}. As a check, the average of ${num(v)} and ${num(flat ? s - w : s + w)} is ${num(s)} again.`,
        proof: () => solve((q) => (flat ? 2 * q - 2 * s : 2 * s - 2 * q) / 2 - w, -40, 40),
      };
    },
  },
  {
    id: "stiffness-table", name: "The numbers of the stiffness table",
    spot: "You're given C_xxxx, C_xxyy and C_xyxy, or λ and μ, and asked for another stiffness, a stress or Poisson's ratio. Or the question is whether a crystal is equally stiff in all directions.",
    teach: [
      "Take a cube of a crystal and ask it three questions. Stretch it along x with its sides held: how hard does it pull along x? That's C_xxxx. How hard does it pull its sides inward? That's C_xxyy. Now push it out of square: how hard does it push back? That's C_xyxy. For a cubic crystal, these three answers tell you everything.",
      "In glass, one of the three isn't free. Stretch the glass one way and squeeze it the other way, and at 45 degrees that's a pure shear. If the slant is a direction like any other, both views have to give the same stress. So C_xyxy has to be half of C_xxxx − C_xxyy.",
      "That leaves two numbers, and each has a clear job. μ answers every stretch and every shear by itself, while λ answers the growth of the volume, equally in all directions. So the pull along x is 2μ times the stretch along x, plus λ times the growth of the volume.",
      "All the old stiffnesses come out of this one line. Decide what's held and what's free, write the line for each direction, and set the stress to zero on every free side.",
    ],
    see: {
      demo: { plot: "cubestiff" },
      guess: "Set C_xxxx to 200 GPa and the ratio to 0.5, so that C_xxyy is 100. There's one value of C_xyxy that makes this crystal equally stiff in all directions. Work it out first, then set it. What will the curve look like?",
      saw: "It has to be (200 − 100)/2 = 50 GPa, and there the curve is a flat line at 133 GPa. With a larger C_xyxy it bulges upward in the middle, as in copper, and with a smaller one it sags, as in salt.",
    },
    plan: [
      "Is it equally stiff in all directions (λ, μ) or a cubic crystal (three C's)?",
      "Write down what you know about the strains. Which sides are held, and which are free?",
      "Write one line for each direction. S_xx = 2μ e_xx + λ × (sum of the three stretches), or with C's: own stretch × C_xxxx + the two others × C_xxyy.",
      "A free side has no stress, so set its line to zero and find the strain there.",
      "Put that into the line you're asked about. Check with steel: λ = 115, μ = 77, Y = 200 GPa, σ = 0.3.",
    ],
    say: {
      ask: "Why does glass need only two stiffnesses when a copper crystal needs three?",
      points: ["In glass no direction is special", "A stretch with an equal squeeze across it is a shear when you look at it on the slant", "So the stiffness on the slant has to agree with the one along the edges", "That ties the three numbers together. In a crystal the slant really is different, so nothing ties them"],
      model: "Stretch a block one way and squeeze it the other way. Seen at 45 degrees, that's a pure shear. In glass the slant is as good as any other direction, so both views of the block have to give the same stress, and that fixes the shear stiffness once you know the other two. In a copper crystal the slant runs through the atoms differently, so its stiffness there isn't tied to the others, and you need a third number.",
    },
    step: "Two numbers, one short law",
    before: { lesson: "elasticity", what: "what Y, σ, K and μ mean, and why a solid gets stiffer when you hold its sides" },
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
            question: `${real ? capital(`${an(cube[0])} crystal`) : "A cubic crystal"} has C_xxxx = ${c} GPa and C_xxyy = ${d} GPa. What would C_xyxy have to be, in GPa, if it were equally stiff in all directions?`,
            right: { value: v, why: `The condition is C_xxxx − C_xxyy = 2 C_xyxy, so (${c} − ${d}) / 2 = ${num(v)} GPa.` },
            wrong: [
              { value: c - d, why: "That's twice what you want. The corners change by the whole angle 2 e, so the difference is 2 C_xyxy.", mistake: "stopped-early", work: [`${c} − ${d} = ${num(c - d)}`] },
              { value: d, why: "C_xyxy and C_xxyy are equal when springs pull straight from atom to atom. That's a different condition, and it has nothing to do with directions.", mistake: "special-as-rule", work: [`C_xyxy = C_xxyy = ${d}`] },
              { value: (c + d) / 2, why: "It's the difference, not the sum. One edge is stretched and the other is squeezed, so the squeeze across takes away from the pull.", mistake: "sign-turned", work: [`(${c} + ${d}) / 2 = ${num((c + d) / 2)}`] },
            ],
            typed: { unit: "GPa", hint: "C_xxxx − C_xxyy = 2 C_xyxy. Solve it for C_xyxy." },
            solution: ["Stretch the crystal by e along x and squeeze it by e along y. Along the edges the pull is (C_xxxx − C_xxyy) e.", "Seen at 45 degrees this is a pure shear with the angle 2 e, so the same stress is C_xyxy × 2 e.", `If the slant is as good as the edge, the two agree: C_xyxy = (${c} − ${d}) / 2 = ${num(v)} GPa.`],
            sense: real ? `The measured value is ${cube[3]} GPa. ${Math.abs(cube[3] / v - 1) < 0.15 ? "So this crystal is almost equally stiff in all directions." : cube[3] > v ? "So it's stiffer on the slant than along its edges." : "So it's softer on the slant than along its edges."}` : "With any other value, the stiffness would depend on the direction.",
            proof: () => solve((k) => k * 2 - pulls(c, d, [1, -1, 0])[0], 0, 2000),
          };
        }
        if (kind === 1) return {
          question: `${given} What is its Poisson's ratio σ?`,
          right: { value: s, why: `σ = λ/(2 (λ + μ)) = ${l} / (2 × ${num(l + m)}) = ${num(s)}.` },
          wrong: [
            { value: 2 * s, why: "The 2 in the denominator is missing. A rod gets thinner in two directions, and σ is for just one of them.", mistake: "stopped-early", work: [`${l} / ${num(l + m)} = ${num(2 * s)}`] },
            { value: m / (2 * (l + m)), why: "You put μ on top. A rod gets thinner because it resists a change of volume, and that's λ.", mistake: "wrong-entry", work: [`${m} / (2 × ${num(l + m)}) = ${num(m / (2 * (l + m)))}`] },
            { value: 0.25, why: "¼ is right when λ and μ are equal, but here they aren't.", mistake: "special-as-rule", work: ["σ = ¼, as in many rocks"] },
          ],
          typed: { unit: "", hint: "σ = λ/(2 (λ + μ)). Work out the parentheses first." },
          solution: ["Pull a free rod by e. Its sides shrink by σ e each, so the volume grows by (1 − 2σ) e.", "The sides are free, so the stress there is zero: −2μ σ + λ (1 − 2σ) = 0. That gives us σ = λ/(2 (λ + μ)).", `σ = ${l} / (2 × (${l} + ${m})) = ${num(s)}.`],
          sense: `It's between 0 and ½. ${l > m ? "λ is larger than μ, so it's above ¼." : l < m ? "λ is smaller than μ, so it's below ¼." : "λ and μ are equal, and that always gives ¼."}`,
          proof: () => solve((q) => pulls(l + 2 * m, l, [1, -q, -q])[1], -0.5, 0.5) ,
        };
        const all = r.chance(0.5), v = all ? l + (2 * m) / 3 : l + 2 * m;
        return {
          question: `${given} ${all ? "How stiff is it when you squeeze it equally from all sides? Give K in GPa." : "How stiff is it when you stretch it while its sides are held? Give the stiffness in GPa."}`,
          right: { value: v, why: all ? `K = λ + 2μ/3 = ${l} + ${num((2 * m) / 3)} = ${num(v)} GPa.` : `λ + 2μ = ${l} + 2 × ${m} = ${num(v)} GPa.` },
          wrong: [
            { value: all ? l + 2 * m : l + (2 * m) / 3, why: all ? "That's for a stretch in one direction with the sides held. Here all three edges shrink, so each one shrinks by only a third of the fraction the volume loses, and that makes 2μ/3." : "That's K, for a squeeze from all sides. Here only one edge changes.", mistake: "wrong-entry", work: [all ? `${l} + 2 × ${m} = ${num(l + 2 * m)}` : `${l} + 2 × ${m} / 3 = ${num(l + (2 * m) / 3)}`] },
            { value: l, why: "λ only answers the change of volume. The material also resists with its μ.", mistake: "one-part-only", work: [`λ = ${l} GPa`] },
            { value: l + m, why: "In the short law μ always comes with a 2.", mistake: "half-or-whole", work: [`${l} + ${m} = ${l + m} GPa`] },
          ],
          typed: { unit: "GPa", hint: "Use S = 2μ × own stretch + λ × growth of the volume. What are those two here?" },
          solution: all
            ? ["Let every edge shrink by the fraction e. Then the volume shrinks by 3 e.", "The short law gives the pressure 2μ e + λ × 3 e.", `K is the pressure divided by the loss of volume: (2μ + 3λ)/3 = λ + 2μ/3 = ${l} + ${num((2 * m) / 3)} = ${num(v)} GPa.`]
            : ["The sides are held, so only e_xx isn't zero, and the volume grows by e_xx too.", `The short law gives S_xx = 2μ e_xx + λ e_xx, so the stiffness is λ + 2μ = ${l} + ${2 * m} = ${num(v)} GPa.`],
          sense: all ? `It has to be less than λ + 2μ = ${num(l + 2 * m)} GPa, the stiffness for one direction with the sides held, because there the shape has to change too.` : `A free rod of the same material only has Y = ${num(Y)} GPa. Holding the sides always makes it stiffer.`,
          proof: () => (all ? pulls(l + 2 * m, l, [1 / 3, 1 / 3, 1 / 3])[0] : solve((q) => q - pulls(l + 2 * m, l, [1, 0, 0])[0], 0, 2000)),
        };
      }
      if (level === 2) {
        if (r.chance(0.45)) return {
          question: `${given} You pull on a rod of it, with the sides free. What is Y, in GPa?`,
          right: { value: Y, why: `Y = μ (3λ + 2μ)/(λ + μ) = ${m} × ${num(3 * l + 2 * m)} / ${num(l + m)} = ${num(Y)} GPa.` },
          wrong: [
            { value: l + 2 * m, why: "That's the stiffness with the sides held. A free rod can get thinner, and that makes it softer.", mistake: "wrong-entry", work: [`${l} + 2 × ${m} = ${num(l + 2 * m)} GPa`] },
            { value: 2 * m, why: "That would be right for λ = 0, as in cork, which hardly gets thinner when you pull it. Here λ isn't zero.", mistake: "one-part-only", work: [`2 × ${m} = ${2 * m} GPa`] },
            { value: 3 * m, why: "That's right for something like rubber, whose volume doesn't change. Here it does.", mistake: "special-as-rule", work: [`3 × ${m} = ${3 * m} GPa`] },
          ],
          typed: { unit: "GPa", hint: "First σ = λ/(2 (λ + μ)). Then Y = 2 (1 + σ) μ." },
          solution: [`We get σ first, from the free sides: σ = λ/(2 (λ + μ)) = ${l} / ${num(2 * (l + m))} = ${num(s)}.`, "Along the rod the short law gives S = λ (1 − 2σ) e + 2μ e. The free sides told us that λ (1 − 2σ) = 2μ σ, so S = 2μ (1 + σ) e.", `Y = 2 (1 + σ) μ = 2 × ${num(1 + s)} × ${m} = ${num(Y)} GPa.`],
          sense: `Y has to be between 2μ = ${2 * m} and 3μ = ${3 * m} GPa, and it is.`,
          proof: () => freeRod(l + 2 * m, l)[0],
        };
        // Stone, ice and glass break long before such a pull, so this one is about metals.
        if (own ? !["steel", "aluminum", "copper", "brass", "titanium"].includes(stuff) : l < m) return null;
        const [ex, ey, ez] = [r.int(2, 9), r.pick([-4, -3, -2, -1, 1, 2, 3]), r.pick([-3, -2, -1, 0, 0, 1, 2])], grow = ex + ey + ez, v = (2 * m * ex + l * grow) / 10;
        if (v < 2 || grow === 0) return null;
        const list = [ex, ey, ez].map((q) => num(q)).join(", ");
        return {
          question: `${own ? given : `A new alloy has λ = ${l} GPa and μ = ${m} GPa.`} At one point of a loaded part, the stretches along x, y and z are ${list}, all in ten-thousandths. What is the pull S_xx there, in N on each square millimeter? (1 GPa is 1,000 N/mm².)`,
          right: { value: v, why: `2μ e_xx + λ × growth = 2 × ${num(m * 1000)} × ${ex} × 10⁻⁴ + ${num(l * 1000)} × ${inside(grow)} × 10⁻⁴ = ${num(v)} N/mm².` },
          wrong: [
            { value: (2 * m * ex) / 10, why: "You left out the volume. The solid also resists a change of volume, with λ, equally in all directions.", mistake: "one-part-only", work: [`2 × ${num(m * 1000)} × ${num(ex * 1e-4)} = ${num((2 * m * ex) / 10)}`] },
            { value: ((l + 2 * m) * ex) / 10, why: "That would be right if the sides were held. But they've changed too, and that changes the volume.", mistake: "special-as-rule", work: [`${num((l + 2 * m) * 1000)} × ${num(ex * 1e-4)} = ${num(((l + 2 * m) * ex) / 10)}`] },
            { value: (m * ex + l * grow) / 10, why: "In the short law μ comes with a 2.", mistake: "half-or-whole", work: [`${num(m * 1000)} × ${num(ex * 1e-4)} + ${num(l * 1000)} × ${inside(grow * 1e-4)} = ${num((m * ex + l * grow) / 10)}`] },
          ],
          typed: { unit: "N/mm²", hint: "S_xx = 2μ e_xx + λ (e_xx + e_yy + e_zz). Work out the parentheses first." },
          solution: [`The volume grows by the sum of the three: ${ex} ${add(ey)} ${add(ez)} = ${num(grow)} ${Math.abs(grow) === 1 ? "ten-thousandth" : "ten-thousandths"}.`, `The stretch along x by itself: 2μ e_xx = 2 × ${num(m * 1000)} × ${num(ex * 1e-4)} = ${num((2 * m * ex) / 10)} N/mm².`, `The part from the growing volume: λ × growth = ${num(l * 1000)} × ${inside(grow * 1e-4)} = ${num((l * grow) / 10)} N/mm².`, `Together: ${num((2 * m * ex) / 10)} ${add((l * grow) / 10)} ${equals([(2 * m * ex) / 10, (l * grow) / 10], v)} ${num(v)} N/mm².`],
          sense: `Along y the volume part is the same, but the stretch is ${num(ey)}: S_yy = ${num((2 * m * ey + l * grow) / 10)} N/mm².`,
          proof: () => pulls(l + 2 * m, l, [ex, ey, ez])[0] / 10,
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const cube = r.pick(CUBES), real = r.chance(0.5), c = real ? cube[1] : r.pick([100, 120, 150, 180, 200, 240]), d = real ? cube[2] : r.pick([30, 40, 50, 60, 80, 90, 110]), w = d / (c + d), v = c - 2 * d * w;
        if (!real && (d > 0.75 * c)) return null;
        const askThin = r.chance(0.3);
        return {
          question: `A thin rod is cut from ${real ? an(`${cube[0]} crystal`) : "a cubic crystal"}, along one of the cube's edges. The crystal has C_xxxx = ${c} GPa and C_xxyy = ${d} GPa. You pull the rod, and its sides are free. ${askThin ? "For each percent it gets longer, by how many percent does it get thinner?" : "How stiff is it against this pull? Give Y in GPa."}`,
          right: askThin ? { value: w, why: `On the free sides ${d} e + ${c} w + ${d} w = 0. So w is −${d}/${num(c + d)} of the stretch, and the rod gets thinner by ${num(w)} of it.` } : { value: v, why: `The free sides shrink by ${d}/${num(c + d)} = ${num(w, 4)} of the stretch. So Y = ${c} − 2 × ${d} × ${num(w, 4)} = ${num(v)} GPa.` },
          wrong: askThin ? [
            { value: d / c, why: "You forgot the other pair of sides. They move in too, and that eases the pull on this one.", mistake: "one-part-only", work: [`${d} / ${c} = ${num(d / c)}`] },
            { value: w / 2, why: "That's λ/(2 (λ + μ)) with the wrong numbers in it. Write the line for the free side instead.", mistake: "wrong-entry", work: [`${d} / (2 × ${num(c + d)}) = ${num(w / 2)}`] },
            { value: 0.5, why: "½ would keep the volume the same, and few crystals do that.", mistake: "special-as-rule", work: ["The volume stays, so ½ for each side."] },
          ] : [
            { value: c, why: "C_xxxx is for a block whose sides are held. This rod can get thinner, and that makes it softer.", mistake: "wrong-entry", work: [`Y = C_xxxx = ${c} GPa`] },
            { value: c - d * w, why: "You only let one pair of sides shrink. The rod has two free pairs, and both give way.", mistake: "one-part-only", work: [`${c} − ${d} × ${num(w, 4)} = ${num(c - d * w)} GPa`] },
            { value: c + 2 * d * w, why: "The sides shrink, so you have to subtract their part. With a plus, a free rod would be stiffer than a held one.", mistake: "sign-turned", work: [`${c} + 2 × ${d} × ${num(w)} = ${num(c + 2 * d * w)} GPa`] },
          ],
          typed: { unit: askThin ? "" : "GPa", hint: "Call the unknown strain of each side w. On a free side the stress is zero, so write that line first." },
          solution: [
            "Stretch the rod by e. Its two pairs of sides are free, so they change by some fraction w that we don't know yet.",
            `The line for a free side has ${d} e from the stretch along the rod, ${c} w from this side itself, and ${d} w from the other one. Together they have to be zero.`,
            `So ${num(c + d)} w = −${d} e, and w = −${num(w, 4)} e. The rod gets thinner by that fraction of its stretch.`,
            askThin ? "That's its Poisson's ratio for a pull along the edge." : `The line along the rod: ${c} e + 2 × ${d} w = (${c} − ${num(2 * d * w, 4)}) e = ${num(v)} e. So Y = ${num(v)} GPa.`,
          ],
          sense: askThin ? "It's below ½, so the volume grows a little when you pull." : `It's less than ${c}, as it has to be, because free sides make the rod easier to stretch. C_xyxy never comes in, because no corner gets pushed out of square.`,
          proof: () => (askThin ? -freeRod(c, d)[1] : freeRod(c, d)[0]),
        };
      }
      if (kind === 1) {
        const [rock, l, m] = r.pick([["Granite", 30, 30], ["Basalt", 40, 34], ["Marble", 45, 28], ["Sandstone", 8, 10], ["Limestone", 32, 26], ["Shale", 12, 9], ["Dolomite", 50, 42], ["Gneiss", 28, 32]] as const), S = r.pick([15, 20, 25, 30, 40, 50, 60, 80, 100]), v = (S * l) / (l + 2 * m), s = l / (2 * (l + m));
        return {
          question: `${rock} has λ = ${l} GPa and μ = ${m} GPa. Deep underground it's pressed from above with ${S} million pascals, and the rock around it doesn't let it spread at all. How hard does it press sideways, in million pascals?`,
          right: { value: v, why: `With the sides held, the push from above is (λ + 2μ) e and the push to the sides is λ e. So sideways it's ${l}/${num(l + 2 * m)} of ${S}.` },
          wrong: [
            { value: S, why: "That's how water behaves. A solid holds part of its shape by itself, with μ, so it presses less to the sides.", mistake: "special-as-rule", work: [`As in water: ${S}`] },
            { value: S * s, why: "That's σ times the push. But σ tells you how much a free block swells. Here it can't swell, and the pushes on the two pairs of sides affect each other too.", mistake: "wrong-entry", work: [`σ = ${num(s)}`, `${num(s)} × ${S} = ${num(S * s)}`] },
            { value: (S * 2 * m) / (l + 2 * m), why: "That's the part of the load that μ carries, and it doesn't reach the sides. What does reach them is λ.", mistake: "one-part-only", work: [`${2 * m}/${num(l + 2 * m)} × ${S} = ${num((S * 2 * m) / (l + 2 * m))}`] },
          ],
          typed: { unit: "million Pa", hint: "Only one stretch isn't zero. Write the short law for up and down, and again for a side." },
          solution: ["The rock can't spread, so the only strain is the squeeze e from above, and the volume shrinks by e too.", `From above we get S = 2μ e + λ e = ${num(l + 2 * m)} e. To the side it's T = λ e = ${l} e, because there's no stretch along that direction.`, "Divide the two, and e drops out: T/S = λ/(λ + 2μ).", `T = ${S} × ${l}/${num(l + 2 * m)} = ${num(v)} million pascals.`],
          sense: `That's σ/(1 − σ) times the load, with σ = ${num(s)}. So tunnels get pressed from the sides too, just less than from above.`,
          proof: () => { const e = solve((q) => pulls(l + 2 * m, l, [q, 0, 0])[0] - S, 0, S); return pulls(l + 2 * m, l, [e, 0, 0])[1]; },
        };
      }
      const [thing, stiff, ratios] = r.pick([["a glass", [50, 60, 70, 80, 90], [0.16, 0.18, 0.2, 0.22, 0.24]], ["an alloy", [45, 70, 90, 100, 120, 150, 200], [0.28, 0.3, 0.32, 0.35, 0.4]], ["a stone", [20, 40, 50, 60, 70, 90], [0.1, 0.15, 0.2, 0.25, 0.3]], ["a ceramic", [120, 150, 200, 300, 400], [0.14, 0.16, 0.2, 0.22, 0.25]]] as const);
      const y = r.pick(stiff), q = r.pick(ratios), mu = y / (2 * (1 + q)), v = (y * q) / ((1 + q) * (1 - 2 * q));
      return {
        question: `A table lists ${thing} with Y = ${y} GPa and σ = ${q}. To find the speed of its waves you need λ. What is it, in GPa?`,
        right: { value: v, why: `μ = Y/(2 (1 + σ)) = ${num(mu)} GPa, and from the free sides λ = 2μ σ/(1 − 2σ) = ${num(2 * mu * q)} / ${num(1 - 2 * q)} = ${num(v)} GPa.` },
        wrong: [
          { value: mu, why: "That's μ. You need it along the way, and λ is the next step.", mistake: "stopped-early", work: [`${y} / (2 × ${num(1 + q)}) = ${num(mu)} GPa`] },
          { value: y / (3 * (1 - 2 * q)), why: "That's K, the stiffness against squeezing from all sides. To get λ, subtract two thirds of μ from K.", mistake: "wrong-entry", work: [`${y} / (3 × ${num(1 - 2 * q)}) = ${num(y / (3 * (1 - 2 * q)))} GPa`] },
          { value: (2 * mu * q) / (1 + 2 * q), why: "It's 1 − 2σ in the parentheses. The volume grows by the stretch, minus what the two pairs of sides take away.", mistake: "sign-turned", work: [`${num(2 * mu * q)} / ${num(1 + 2 * q)} = ${num((2 * mu * q) / (1 + 2 * q))} GPa`] },
        ],
        typed: { unit: "GPa", hint: "First find μ. Then use the free sides of a pulled rod: 2μ σ = λ (1 − 2σ)." },
        solution: [`We get μ first, from the last lesson: μ = Y/(2 (1 + σ)) = ${y} / (2 × ${num(1 + q)}) = ${num(mu)} GPa.`, "Now pull a rod. The stress on its free sides is zero: −2μ σ + λ (1 − 2σ) = 0.", `So λ = 2μ σ/(1 − 2σ) = 2 × ${num(mu)} × ${q} / ${num(1 - 2 * q)} = ${num(v)} GPa.`],
        sense: q === 0.25 ? "It comes out equal to μ, as it always does when σ = ¼." : `It's ${v > mu ? "larger" : "smaller"} than μ, which fits with a σ ${q > 0.25 ? "above" : "below"} ¼.`,
        proof: () => solve((x) => freeRod(x + 2 * mu, x)[0] - y, 0, 100 * y),
      };
    },
  },
  {
    id: "two-waves", name: "Two waves, two speeds, one delay",
    spot: "A squeeze and a shake travel through rock or metal. You're given speeds, a distance, a delay, or λ, μ and a density, and asked for one of the others.",
    teach: [
      "Two runners start together, one at 6 km/s and one at 3 km/s. At 6 km the fast one arrives after 1 second and the slow one after 2. At 60 km it's 10 and 20 seconds. The farther they run, the longer you wait between the two, so the wait tells you how far away they started, even though you never saw it.",
      "The safest way is to work it out for one kilometer. The slow runner needs 1/3 of a second for it and the fast one 1/6, so each kilometer adds 1/6 of a second to the wait. A wait of 15 seconds means 90 km.",
      "Where do the two speeds come from? Each one is the square root of a stiffness divided by the density. The squeeze has to push the solid together while its neighbors hold the sides, so it feels λ + 2μ. The shake only changes the shape, so it feels just μ. Since λ + 2μ is always larger, the squeeze always gets there first.",
      "It works backward too. From two speeds and a density you get λ and μ of a rock nobody has ever held.",
    ],
    see: {
      demo: { plot: "quakeclock" },
      guess: "Leave the squeeze at 6 km/s and σ at 0.25, and set the distance to 200 km. How long will you wait between the two waves? You can work it out, because the shake is √3 = 1.73 times slower. Then guess which way the wait will change when you set σ to 0.35.",
      saw: "The squeeze arrives after 33 seconds and the shake 24 seconds later. With σ = 0.35 the shake slows down to 2.9 km/s, and the wait grows to 36 seconds. In rock that only weakly resists shear, the shake falls far behind.",
    },
    plan: [
      "Which wave is it? A squeeze feels λ + 2μ, a shake feels μ. Divide by the density and take the root.",
      "For times, treat each wave by itself: distance divided by its speed.",
      "The delay is the slow time minus the fast time.",
      "If you need the distance, find out how much delay each kilometer adds, and divide the delay by that.",
      "To get from a speed to a stiffness, square the speed and multiply by the density.",
    ],
    say: {
      ask: "How can a single station tell how far away an earthquake was without knowing when it happened?",
      points: ["Two kinds of wave start at the same moment", "The squeeze is faster than the shake", "The farther they travel, the more the slow one falls behind", "So the delay gives you the distance, and you don't need the starting time"],
      model: "The earthquake sends out two waves at the same moment, a fast squeeze and a slower shake. Close by, they arrive almost together, but with every kilometer the slow one falls behind a little more, always by the same amount. So I just measure the time between the two and divide it by the delay for one kilometer. It doesn't matter when it all began.",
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
              { value: d / s, why: "That's how long the shake takes to get there. But the squeeze takes time too, and the wait only begins when it arrives.", mistake: "stopped-early", work: [`${d} / ${s} = ${num(d / s)} s`] },
              { value: d / (p - s), why: "You used the difference of the speeds. That works when one thing chases another. Here both start together from the same place, so find each time by itself.", mistake: "special-as-rule", work: [`${d} / (${p} − ${s}) = ${num(d / (p - s))} s`] },
              { value: d / s + d / p, why: "The two waves travel at the same time, not one after the other. So take the difference.", mistake: "sign-turned", work: [`${num(d / s)} + ${num(d / p)} = ${num(d / s + d / p)} s`] },
            ],
            typed: { unit: "s", hint: "When does each of them arrive? Find the two times first." },
            solution: [`The squeeze arrives after ${d} / ${p} = ${num(d / p)} s.`, `The shake arrives after ${d} / ${s} = ${num(d / s)} s.`, `The time between them is ${num(d / s)} − ${num(d / p)} ${equals([d / s, -d / p], v)} ${num(v)} s.`],
            sense: `Each kilometer adds ${num(1 / s - 1 / p)} s. ${v > 20 ? "That's long enough to get away from the windows and under a table." : "That isn't much time, but trains can start to brake."}`,
            proof: () => { let t = 0; const dt = d / p / 20000; while (p * t < d) t += dt; const first = t; while (s * t < d) t += dt; return t - first; },
          };
        }
        const shake = r.chance(0.5), v = shake ? slow : fast, k = shake ? m : l + 2 * m, other = shake ? fast : slow;
        return {
          question: `${capital(stuff)} has λ = ${l} GPa, μ = ${m} GPa and ${num(rho)} kg in each cubic meter. How fast does a ${shake ? "sideways wave, a shake," : "squeeze"} travel through a large block of it, in m/s?`,
          right: { value: v, why: `√(${shake ? "μ" : "(λ + 2μ)"}/ρ) = √(${num(k * 1e9)} / ${num(rho)}) = ${num(v)} m/s.` },
          wrong: [
            { value: other, why: shake ? "That's the speed of the squeeze. A sideways wave only changes the shape, so it feels just μ." : "That's the speed of the shake. A squeeze changes the volume too, and it feels λ + 2μ.", mistake: "wrong-entry", work: [`√(${num((shake ? l + 2 * m : m) * 1e9)} / ${num(rho)}) = ${num(other)}`] },
            { value: v * v, why: "That's the square of the speed. You still have to take the root.", mistake: "stopped-early", work: [`${num(k * 1e9)} / ${num(rho)} = ${num(v * v)}`] },
            { value: Math.sqrt((k * 1e9) / 1000), why: `You used the density of water, 1,000. ${capital(stuff)} has ${num(rho)} kg in a cubic meter.`, mistake: "special-as-rule", work: [`√(${num(k * 1e9)} / 1,000) = ${num(Math.sqrt((k * 1e9) / 1000))}`] },
          ],
          typed: { unit: "m/s", hint: `Which stiffness does a ${shake ? "shake" : "squeeze"} feel? Divide by the density, then take the root.` },
          solution: [shake ? `A shake changes only the shape, so it feels μ = ${m} GPa = ${num(m * 1e9)} N/m².` : `A squeeze in a large block feels λ + 2μ = ${l} + ${2 * m} = ${num(k)} GPa = ${num(k * 1e9)} N/m².`, `speed² = ${num(k * 1e9)} / ${num(rho)} = ${num(v * v)} m²/s².`, `The root is ${num(v)} m/s.`],
          sense: `In the same block, the ${shake ? "squeeze" : "shake"} travels at ${num(other)} m/s. The squeeze is always the faster one.`,
          // The equation itself, tried on a wave that is one meter long: its curvature times stiffness must be mass times acceleration.
          proof: () => { const q = 2 * Math.PI, h = 1e-3, curve = (2 * Math.cos(q * h) - 2) / h ** 2; return Math.sqrt((-curve * k * 1e9) / rho) / q; },
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const v = r.pick([40, 60, 75, 100, 120, 150, 180, 210, 240, 300, 350]), wait = round(v * (1 / s - 1 / p), 4), found = wait / (1 / s - 1 / p);
          return {
            question: `The first squeeze from an earthquake arrives at a station, and ${num(wait)} seconds later the first shake. In this rock squeezes travel at ${p} km/s and shakes at ${s} km/s. How many kilometers away was the earthquake?`,
            right: { value: found, why: `Each kilometer adds 1/${s} − 1/${p} = ${num(1 / s - 1 / p)} s to the wait. ${num(wait)} / ${num(1 / s - 1 / p)} = ${num(found)} km.` },
            wrong: [
              { value: wait * s, why: "You let the shake travel only for the length of the wait. But it had been on its way long before the squeeze arrived.", mistake: "one-part-only", work: [`${num(wait)} × ${s} = ${num(wait * s)} km`] },
              { value: wait * p, why: "You let the squeeze travel for the length of the wait. But when the wait begins, the squeeze has already arrived.", mistake: "one-part-only", work: [`${num(wait)} × ${p} = ${num(wait * p)} km`] },
              { value: wait * (p - s), why: "You subtracted the speeds. The wait is a difference of times, so subtract 1/speed instead.", mistake: "upside-down", work: [`${num(wait)} × (${p} − ${s}) = ${num(wait * (p - s))} km`] },
            ],
            typed: { unit: "km", hint: "How many seconds does a single kilometer add to the wait?" },
            solution: [`For one kilometer the shake needs 1/${s} = ${num(1 / s)} s and the squeeze 1/${p} = ${num(1 / p)} s.`, `So each kilometer lets the shake fall behind by ${num(1 / s - 1 / p)} s.`, `The wait was ${num(wait)} s, so the distance is ${num(wait)} / ${num(1 / s - 1 / p)} = ${num(found)} km.`],
            sense: `To check, the shake was on its way for ${num(found / s)} s and the squeeze for ${num(found / p)} s. One station gives you the distance, and three give you the place.`,
            proof: () => solve((d) => d / s - d / p - wait, 0, 5000),
          };
        }
        if (kind === 1) {
          const [speeds, weights] = r.pick([[[1500, 1800, 2000, 2200, 2400], [2100, 2200, 2300, 2400]], [[2800, 3000, 3200, 3400, 3600], [2500, 2600, 2700, 2800, 2900]], [[4000, 4300, 4500, 4700], [3200, 3300, 3400, 3500]]] as const), speed = r.pick(speeds), dense = r.pick(weights), v = (dense * speed ** 2) / 1e9;
          return {
            question: `Shakes travel through a layer of the Earth at ${num(speed)} m/s. From the pull of gravity we know that it has about ${num(dense)} kg in each cubic meter. How stiff is it against shear? Give μ in GPa.`,
            right: { value: v, why: `speed² = μ/ρ, so μ = ${num(dense)} × ${num(speed)}² = ${num(v * 1e9)} N/m² = ${num(v)} GPa.` },
            wrong: [
              { value: (dense * speed) / 1e6, why: "You have to square the speed. It's the root of μ/ρ, so when you go backward the root turns into a square.", mistake: "stopped-early", work: [`${num(dense)} × ${num(speed)} = ${num(dense * speed)}`] },
              { value: speed ** 2 / dense, why: "You divided by the density. For the same speed, denser rock has to be stiffer, so multiply.", mistake: "upside-down", work: [`${num(speed ** 2)} / ${num(dense)} = ${num(speed ** 2 / dense)}`] },
              { value: v / 3, why: "The 3 belongs to squeezes in rock with λ = μ, where they feel 3 μ. These are shakes, and they feel μ.", mistake: "special-as-rule", work: [`${num(v)} / 3 = ${num(v / 3)}`] },
            ],
            typed: { unit: "GPa", hint: "speed = √(μ/ρ). Square both sides, and solve for μ." },
            solution: ["For shakes, speed = √(μ/ρ), so speed² = μ/ρ.", `μ = ρ × speed² = ${num(dense)} × ${num(speed ** 2)} = ${num(v * 1e9)} N/m².`, `A GPa is 10⁹ N/m², so that's ${num(v)} GPa.`],
            sense: `${v > 50 ? "That's not far from steel, with its 77 GPa. Rock gets very stiff under great pressure." : v < 15 ? "That's soft for a rock. It could be a loose or wet layer near the ground." : "That's normal for rock. Steel has 77 GPa."}`,
            proof: () => solve((q) => Math.sqrt((q * 1e9) / dense) - speed, 0, 1000),
          };
        }
        const k = r.pick([0.5, 0.8, 1, 1.2, 1.5, 1.8, 2, 2.5, 3]), own = r.chance(0.6), [la, mu] = own ? [k * 10, 10] : [l, m], ratio = Math.sqrt((la + 2 * mu) / mu), scale = r.pick([2, 3, 4, 5]);
        return {
          question: `${own ? `A rock has λ = ${num((la * scale) / 2)} GPa and μ = ${num((mu * scale) / 2)} GPa` : `${capital(stuff)} has λ = ${l} GPa and μ = ${m} GPa`}. We don't know its density. How many times as fast as a shake does a squeeze travel in it?`,
          right: { value: ratio, why: `The density cancels: √((λ + 2μ)/μ) = √${num((la + 2 * mu) / mu)} = ${num(ratio)}.` },
          wrong: [
            { value: ratio ** 2, why: "That's how the two stiffnesses compare. The speeds go with the root.", mistake: "grows-evenly", work: [`(λ + 2μ)/μ = ${num(ratio ** 2)}`] },
            { value: Math.sqrt(la / mu), why: "A squeeze feels λ + 2μ, not just λ. It changes the shape as well as the volume.", mistake: "one-part-only", work: [`√(λ/μ) = ${num(Math.sqrt(la / mu))}`] },
            { value: Math.sqrt(3), why: "√3 is right when λ and μ are equal, but here they aren't.", mistake: "special-as-rule", work: ["√3 = 1.73, as in many rocks"] },
          ],
          typed: { unit: "times", hint: "Write down both speeds and divide. What happens to the density?" },
          solution: ["The squeeze travels at √((λ + 2μ)/ρ) and the shake at √(μ/ρ). When you divide the two, ρ drops out.", `What is left is √((λ + 2μ)/μ) = √(λ/μ + 2) = √(${num(la / mu)} + 2) = √${num(la / mu + 2)}.`, `The root is ${num(ratio)}.`],
          sense: "It has to be more than √2 = 1.41, because even with λ = 0 the squeeze still feels 2μ.",
          // By way of Poisson's ratio, found from a pulled rod.
          proof: () => { const q = -freeRod(la + 2 * mu, la)[1]; return Math.sqrt((2 - 2 * q) / (1 - 2 * q)); },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const vp = r.pick([5, 5.5, 6, 6.5, 7, 8, 8.5]), vs = r.pick([2.5, 2.8, 3, 3.2, 3.5, 4, 4.5]), q2 = (vp / vs) ** 2, v = (q2 - 2) / (2 * (q2 - 1));
        if (q2 < 2.4 || q2 > 5) return null;
        return {
          question: `In a layer of rock, squeezes travel at ${vp} km/s and shakes at ${vs} km/s. What is Poisson's ratio σ of this rock?`,
          right: { value: v, why: `(λ + 2μ)/μ = (${vp}/${vs})² = ${num(q2)}, so λ = ${num(q2 - 2)} μ. Then σ = λ/(2 (λ + μ)) = ${num(q2 - 2)} / ${num(2 * (q2 - 1))} = ${num(v)}.` },
          wrong: [
            { value: 0.25, why: "¼ belongs to a rock with λ = μ, where the ratio of the speeds is √3. Here the ratio is different.", mistake: "special-as-rule", work: ["σ = ¼, as in many rocks"] },
            { value: q2 / (2 * (q2 + 1)), why: `(${vp}/${vs})² is (λ + 2μ)/μ. Subtract the 2 to get λ/μ.`, mistake: "stopped-early", work: [`λ/μ = ${num(q2)}`, `${num(q2)} / (2 × ${num(q2 + 1)}) = ${num(q2 / (2 * (q2 + 1)))}`] },
            { value: (vp / vs - 2) / (2 * (vp / vs - 1)), why: "You have to square the speeds first, because they're the roots of the stiffnesses.", mistake: "grows-evenly", work: [`${vp}/${vs} = ${num(vp / vs)} in place of its square`] },
          ],
          typed: { unit: "", hint: "Square the ratio of the speeds, and you have (λ + 2μ)/μ. How many μ is λ, then?" },
          solution: [`When you divide the two speeds, the density drops out: (${vp}/${vs})² = (λ + 2μ)/μ = ${num(q2)}.`, `So λ/μ = ${num(q2)} − 2 = ${num(q2 - 2)}.`, `σ = λ/(2 (λ + μ)). Divide top and bottom by μ: ${num(q2 - 2)} / (2 × ${num(q2 - 1)}) = ${num(v)}.`],
          sense: v > 0.3 ? "That's high for a rock. Cracks full of water, or a little melt, slow the shakes down and make σ large." : v < 0.2 ? "That's low, as in rocks with a lot of quartz." : "That's normal for solid, dry rock.",
          proof: () => solve((x) => { const mu = 1 / (2 * (1 + x)), la = x / ((1 + x) * (1 - 2 * x)); return (la + 2 * mu) / mu - q2; }, -0.5, 0.499),
        };
      }
      if (kind === 1) {
        const near = r.pick([12, 18, 24, 30, 36]), far = r.pick([80, 100, 120, 150, 180, 200, 250]), think = r.pick([2, 3, 4, 5]), v = far / s - near / p - think;
        if (v < 3) return null;
        return {
          question: `A warning station is ${near} km from an earthquake, and a city is ${far} km from it. Squeezes travel at ${p} km/s, the dangerous shakes at ${s} km/s. The station notices the first squeeze, needs ${think} seconds to be sure, and warns the city by radio. How many seconds before the shakes does the warning reach the city?`,
          right: { value: v, why: `The shakes reach the city after ${num(far / s)} s. The warning goes out after ${num(near / p)} + ${think} = ${num(near / p + think)} s. That leaves ${num(v)} s.` },
          wrong: [
            { value: far / s - far / p - think, why: "You let the squeeze travel all the way to the city. The station is much closer and feels it earlier, and from there the radio takes practically no time.", mistake: "one-part-only", work: [`${num(far / s)} − ${num(far / p)} − ${think} ${equals([far / s, -far / p, -think], far / s - far / p - think)} ${num(far / s - far / p - think)} s`] },
            { value: far / s - near / p, why: `You left out the ${think} seconds the station needs to be sure.`, mistake: "one-part-only", work: [`${num(far / s)} − ${num(near / p)} = ${num(far / s - near / p)} s`] },
            { value: far / s, why: "That's counted from the earthquake itself. The city doesn't know about it until the warning comes.", mistake: "stopped-early", work: [`${far} / ${s} = ${num(far / s)} s`] },
          ].filter((w) => w.value > 0),
          typed: { unit: "s", hint: "Start a clock at the earthquake. When does the warning go out, and when do the shakes reach the city?" },
          solution: [`Start a clock at the earthquake. The squeeze gets to the station after ${near} / ${p} = ${num(near / p)} s.`, `The station needs ${think} s more. The radio takes almost no time, so the city is warned at ${num(near / p + think)} s.`, `The shakes reach the city at ${far} / ${s} = ${num(far / s)} s.`, `That gives the city ${num(far / s)} − ${num(near / p + think)} ${equals([far / s, -(near / p + think)], v)} ${num(v)} s.`],
          sense: "Japan and Mexico have systems like this. A few seconds are enough to slow down trains and get under a table.",
          proof: () => { let t = 0, warned = -1; const dt = 0.002; while (s * t < far) { t += dt; if (warned < 0 && p * (t - think) >= near) warned = t; } return t - warned; },
        };
      }
      const [vp, vs] = r.pick([[4.5, 2.4], [5, 2.8], [5.5, 3], [5.5, 3.2], [6, 3.2], [6, 3.5], [6.5, 3.6], [6.5, 3.8], [7, 3.8], [7, 4], [8, 4.3], [8, 4.5]] as const), dense = r.pick([2600, 2700, 2800, 2900, 3000, 3300]), v = (dense * (vp ** 2 - (4 / 3) * vs ** 2)) / 1000, la = (dense * (vp ** 2 - 2 * vs ** 2)) / 1000, mu = (dense * vs ** 2) / 1000, both = (dense * vp ** 2) / 1000;
      if (la < 5) return null;
      return {
        question: `In the rock far below a volcano, squeezes travel at ${vp} km/s and shakes at ${vs} km/s, and there are ${num(dense)} kg in each cubic meter. How stiff is this rock against squeezing from all sides? Give K in GPa.`,
        right: { value: v, why: `The shakes give μ = ρ × speed² = ${num(mu, 4)} GPa, and the squeezes give λ + 2μ = ${num(both, 4)} GPa. K = λ + 2μ/3 = ${num(both, 4)} − 4/3 × ${num(mu, 4)} = ${num(v)} GPa.` },
        wrong: [
          { value: both, why: "That's λ + 2μ, the stiffness the squeeze feels. In a wave the sides are held, and that's not the same as being squeezed from all sides.", mistake: "wrong-entry", work: [`${num(dense)} × ${num(vp * 1000)}² = ${num(dense * vp ** 2 * 1e6)} N/m²`] },
          { value: la, why: "That's λ. To get K, you have to add two thirds of μ.", mistake: "stopped-early", work: [`${num(both, 4)} − 2 × ${num(mu, 4)} = ${num(la)} GPa`] },
          { value: (dense * (vp ** 2 - vs ** 2)) / 1000, why: "You subtracted μ once, and that gives λ + μ. K is λ + 2μ minus 4/3 of μ.", mistake: "wrong-entry", work: [`${num(both, 4)} − ${num(mu, 4)} = ${num((dense * (vp ** 2 - vs ** 2)) / 1000)} GPa`] },
        ],
        typed: { unit: "GPa", hint: "Square each speed and multiply by the density. That gives μ and λ + 2μ. Then K = λ + 2μ/3." },
        solution: [`From the shakes: μ = ρ × speed² = ${num(dense)} × ${num(vs * 1000)}² = ${num(mu * 1e9, 4)} N/m², or ${num(mu, 4)} GPa.`, `From the squeezes: λ + 2μ = ${num(dense)} × ${num(vp * 1000)}² = ${num(both * 1e9, 4)} N/m², or ${num(both, 4)} GPa.`, `So λ = ${num(both, 4)} − 2 × ${num(mu, 4)} = ${num(la)} GPa.`, `K = λ + 2μ/3 = ${num(la)} + ${num((2 * mu) / 3)} ${equals([la, (2 * mu) / 3], v)} ${num(v)} GPa.`],
        sense: "Nobody has ever held this rock, but two speeds and a density tell us how it would behave in a press.",
        proof: () => { const la2 = solve((x) => Math.sqrt(((x + 2 * mu) * 1e9) / dense) - vp * 1000, 0, 1000); return pulls(la2 + 2 * mu, la2, [1 / 3, 1 / 3, 1 / 3])[0]; },
      };
    },
  },
  {
    id: "shakes-tell", name: "What sideways waves need, and what they tell", concept: true,
    spot: "You're asked which materials carry sideways waves, which kind of wave it is, what happens at a border or at the surface, or how we can know what's deep inside the Earth.",
    teach: [
      "Stand in a line with friends, all holding hands. If the first one steps to the side, the next gets pulled along, and then the next, so a sideways wave runs down the line. Now let go of each other's hands. The first one can step aside all day, and nobody else will notice.",
      "In a solid the atoms hold hands. Slide one layer and it pulls the next, and μ tells you how hard. In a liquid the layers slip past each other, and μ is zero. So a liquid can't carry a sideways wave through its inside, no matter how dense it is.",
      "A squeeze needs less. Each one just bumps the next, and you don't have to hold hands for that. So squeezes travel through solids, liquids and gases.",
      "That makes the shake a useful tool. Where it arrives, the whole path was solid. Where it's missing and the squeeze still comes through, there's something liquid in between.",
    ],
    see: {
      demo: { plot: "quakeclock" },
      guess: "Rock that's partly melted resists shear less, so its σ is larger. Slide the ratio from 0.25 to 0.35 and watch both lines. Which one will move?",
      saw: "Only the shake's line moves. It gets steeper, because the shake slows down from 3.5 to 2.9 km/s, while the squeeze stays where you set it. If the rock melted completely, the shake would never arrive.",
    },
    plan: [
      "Ask which way the material moves: along the direction the wave travels, or across it.",
      "If it's across, something has to pull the next layer back. Is there a stiffness against shear? In a solid yes, in a liquid or gas no.",
      "If it's along, the material only has to resist squeezing, and everything does.",
      "At a surface there are other waves too. Ask what brings things back there.",
      "To find out what's inside, compare the waves that went in with the ones that came out.",
    ],
    say: {
      ask: "How do we know that the outer core of the Earth is liquid when nobody has ever been there?",
      points: ["Earthquakes send squeezes and sideways waves through the Earth", "Sideways waves can't travel through a liquid", "On the far side squeezes arrive, but the direct sideways waves don't", "The edge of this shadow even tells us how large the core is"],
      model: "Every large earthquake sends two kinds of wave through the Earth. Sideways waves need a material that springs back when it's sheared, and a liquid doesn't. On the far side of the Earth, stations pick up the squeezes, but the direct sideways waves never arrive, so there has to be something liquid in between. And from where the shadow begins, you can even work out how deep the core starts.",
    },
    step: "A shadow in the middle",
    make: fromCases({
      1: [
        (r) => {
          const [liquid, solid] = r.pick([["mercury", "ice"], ["olive oil", "glass"], ["molten iron", "cold iron"], ["seawater", "granite"], ["honey", "a sugar cube"]] as const);
          return {
            question: `You press a plate against ${liquid} and shake it sideways, quickly and gently. Then you do the same with ${solid}. In which of them does a sideways wave travel on through the inside?`,
            right: [`Only in ${solid}`, "It's solid, so when one layer moves sideways, it pulls the next one along. The liquid can't do that."],
            wrong: [["In both, since both are dense enough", "Being dense doesn't make a wave. Something has to pull each layer back, and a sheared liquid doesn't.", "dense-decides"], [`Only in ${liquid}, because liquids are made for waves`, "You're thinking of waves on the surface, which gravity brings back. Through the inside of a liquid only squeezes travel.", "waves-mixed"]],
            solution: ["In a sideways wave, one layer slides and pulls the next one along.", `For that, the material has to spring back when it's sheared, so μ can't be zero. In ${solid} it isn't.`, `In ${liquid} the layers slip past each other. They rub a little, but that dies out after a short distance, so no wave travels on.`],
            sense: "Turn a glass of water quickly. The glass turns, and the water inside stays almost where it was.",
            because: "The speed of this wave is √(μ/ρ), and with μ = 0 that's zero, whatever the density is.",
          };
        },
        (r) => {
          const [wave, right, wrong] = r.pick([["squeeze, the P wave,", "back and forth, in the direction the wave travels", "sideways, across the direction the wave travels"], ["shake, the S wave,", "sideways, across the direction the wave travels", "back and forth, in the direction the wave travels"]] as const), rock = r.pick(["granite", "basalt", "a thick layer of limestone", "a block of steel"]);
          return {
            question: `A ${wave} travels through ${rock}. How do the bits of material move as it passes?`,
            right: [capital(right), wrong.startsWith("sideways") ? "They get pushed together and pulled apart, like the air in a sound wave." : "They swing to the side, as in a rope, and their volume doesn't change."],
            wrong: [[capital(wrong), "That's the other kind of wave. They're easy to mix up, because both arrive from the same earthquake.", "waves-mixed"], ["They travel along with the wave", "Only the push travels. Each bit moves a little and then comes back to its place, like a cork on a pond.", "waves-mixed"]],
            solution: ["The material itself stays where it is. Only the push gets passed on.", "In a squeeze each bit pushes the one ahead of it, so it moves in the direction the wave travels.", "In a shake each bit pulls the next one to the side, so it moves across that direction."],
            sense: "You can make both with a long soft spring on the floor. Push its end, or flick it to the side.",
            because: wrong.startsWith("sideways") ? "This wave changes the volume, and moving straight across wouldn't push anything together." : "This wave doesn't change the volume, and moving along its direction would push layers together.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), thing = r.pick(["The windows rattle softly", "The cups on the shelf click", "A dog jumps up", "The lamp hardly moves, but there's a dull thud"]);
          return {
            question: `${thing}. ${who} feels one short bump and, twenty seconds later, a strong swaying back and forth. What was that?`,
            right: ["One earthquake, first its squeeze and then its shake", "Both started at the same moment. The squeeze is faster, and the shake, which moves the ground sideways, does more damage."],
            wrong: [["Two earthquakes, a small one and a large one", "One is enough. Every earthquake sends out both kinds of wave, and they travel at different speeds.", "one-part-only"], ["The wave came once through the air and once through the ground", "Sound in air only goes 340 m/s. From an earthquake that far away it would come minutes later, if at all.", "waves-mixed"]],
            solution: ["An earthquake sends out squeezes and shakes together.", "The squeeze feels λ + 2μ and the shake only μ, so the squeeze is faster and always arrives first.", "The shake comes later and sways the ground sideways. Twenty seconds between them means that the earthquake was more than a hundred kilometers away."],
            sense: "People who know this get under a table at the first bump.",
            because: "Closer to the source you'd feel the two at almost the same moment, and that's just what people there report.",
          };
        },
        (r) => {
          const [box, inside, test] = r.pick([["a sealed barrel", "how full it is", "knock on it from top to bottom"], ["a raw and a boiled egg", "which one is liquid inside", "spin both on the table"], ["a melon", "whether it is ripe", "tap it and listen"], ["a wall", "where the wooden beams are", "knock along it"]] as const);
          return {
            question: `To find out ${inside}, you don't open ${box}. You ${test}. Which way of finding out about the Earth is most like this?`,
            right: ["Watching which earthquake waves get through", "You send something through and listen to the answer. What comes out tells you what it met along the way."],
            wrong: [["Collecting the lava that comes out of volcanoes", "Lava is a sample that came out by itself, and only from the upper few hundred kilometers. The core begins at 2,900.", "must-be-seen"], ["Drilling a hole as deep as possible", "That's opening the box. The deepest hole is 12 km, less than a five-hundredth of the way to the center.", "must-be-seen"]],
            solution: ["In both cases the inside stays closed.", "You start a vibration on the outside and see how it comes back or comes through.", "For the Earth, an earthquake does the knocking and stations all over the world do the listening."],
            sense: "Doctors do the same with sound when they look at a baby before it's born.",
            because: "The waves have been through the whole inside, and no drill or volcano ever has.",
          };
        },
      ],
      2: [
        (r) => {
          const place = r.pick(["under a volcano", "under a mountain range with hot springs", "deep under an island"]);
          return {
            question: `There are stations on both sides of a region. When waves from small earthquakes pass ${place}, the squeezes arrive but the sideways waves are missing. Waves that go around it bring both kinds. What's down there?`,
            right: ["A place where the rock is molten", "Squeezes get through a liquid and sideways waves don't. So there's liquid on that path."],
            wrong: [["A very dense piece of rock", "Dense rock is still solid and carries both kinds. Density only changes their speed.", "dense-decides"], ["Nobody can say without drilling there", "The missing wave tells us. Only a liquid lets one kind through and stops the other.", "must-be-seen"], ["An empty cave", "Air hardly passes any squeezes on into rock. Both waves would be missing.", "one-part-only"]],
            solution: ["Compare the two paths. Around the region everything is solid, because both waves arrive.", "Through the region only squeezes arrive. A material that lets squeezes pass and stops shakes has a K but no μ.", "That's a liquid, and in a place like this it's molten rock."],
            sense: "People have mapped the chambers of many volcanoes this way, and they can watch them fill.",
            because: "In a solid of any kind μ isn't zero, so the sideways wave might come later, but it would come.",
          };
        },
        (r) => {
          const km = r.pick([300, 500, 800]);
          return {
            question: `${km} km from a shallow earthquake, the squeeze and the shake that come up from below are weak. Then comes a slow rolling of the ground that's much stronger. Why has it lost so much less on the way?`,
            right: ["It spreads only along the surface, not down into the Earth", "At ten times the distance, a wave in the depths is spread over 100 times the area, but one on the surface over just 10 times the length."],
            wrong: [["It's slower, and slow waves don't lose anything", "It is slower, but that doesn't save any energy. What counts is how far the same energy gets spread out.", "one-part-only"], ["Gravity lifts it again and again, as it does with ocean waves", "It looks similar, but here the solid itself springs back. Gravity hardly matters.", "waves-mixed"]],
            solution: ["A wave that goes down into the Earth spreads its energy over half a sphere, whose area grows with the square of the distance.", "A surface wave stays near the ground. It spreads out in a circle, which only grows in proportion to the distance.", "So close by, the waves from below are stronger, and far away the surface wave is."],
            sense: "It's also about 8 percent slower than the shake, so it comes last.",
            because: "Compare a lamp in open space with a ring on a pond. The lamp dims with the square of the distance, but the ring's energy thins out only with the distance itself.",
          };
        },
        (r) => {
          const what = r.pick(["the ice of a lake", "a frozen pond", "a sheet of sea ice"]);
          return {
            question: `On ${what}, someone strikes the ice sideways with a hammer. An instrument in the ice 100 m away feels a sideways wave. Another one hangs in the water below, just as far away. What does it feel?`,
            right: ["At most a squeeze, but no sideways wave", "When one layer of water slides sideways, it doesn't pull the next one along. Only squeezes travel through water."],
            wrong: [["The same sideways wave, only weaker", "It's not weaker, it's not there at all. The ice can slide back and forth on the water, and the water hardly notices.", "one-part-only"], ["A stronger sideways wave, because water is denser than ice", "Water is a little denser, that's true. But without stiffness against shear there's no such wave.", "dense-decides"]],
            solution: ["In the ice each layer pulls on the next, because ice is solid. So the wave travels.", "At the bottom the ice slides over the water. The water has μ = 0, so it doesn't get pulled along, apart from a little rubbing.", "If the ice also bends up and down, it pushes on the water, and that sends out squeezes, but never a sideways wave."],
            sense: "Push a bowl of soup quickly to the side. The bowl goes, and the soup stays behind.",
            because: "In the equation for the turning of small pieces, the force has only μ in front, so with μ = 0 nothing in the water can start to turn.",
          };
        },
        (r) => {
          const depth = r.pick(["1,000", "2,000", "2,500"]);
          return {
            question: `${depth} km down, the rock is much denser than near the surface, and yet earthquake waves travel faster there. How can that be?`,
            right: ["The stiffness of the rock grows more than its density", "The pressure raises both. The speed is the root of stiffness divided by density, and the stiffness wins."],
            wrong: [["Denser rock passes a push on faster than light rock", "By itself, density makes a wave slower. Lead is dense, and waves in it are slow.", "dense-decides"], ["It's hotter there, and heat makes waves travel faster", "Heat makes rock softer and waves slower. The effect of the pressure is stronger than that.", "sign-turned"]],
            solution: ["Look at the formula: speed = √(stiffness / density).", "Pressure pushes the atoms together, so the rock gets denser, by perhaps half.", "But the forces between atoms grow much more steeply when you push them together. So the stiffness grows several times over, and the speed goes up."],
            sense: "That's why waves bend back upward and come out far away.",
            because: "If density were what mattered, the speed would drop where the light crust ends and the dense mantle begins. Really, it jumps up there.",
          };
        },
      ],
      3: [
        (r) => {
          const who = r.pick(["Inge Lehmann", "Inge Lehmann, in 1936,"]), other = r.pick(["the slow tones in which the whole Earth rings after a great earthquake", "the ringing of the whole Earth, which lasts for weeks after a great earthquake"]);
          return {
            question: `${who} found a small core inside the liquid one, because weak squeezes bounced off it. That alone didn't tell us if it's solid. The proof came many years later, from ${other}. How can that show it?`,
            right: ["Because the tones depend on the stiffness against shear, and fit only a solid center", "A bell's sound depends on everything it's made of. With a liquid center, some tones would be lower than the ones we measure."],
            wrong: [["Because sideways waves from an earthquake had finally been seen to pass straight through it", "To get there they'd have to cross the liquid core, and that stops them. So we needed another way.", "one-part-only"], ["Because a solid center is denser, and the denser a thing is, the higher it rings", "More density by itself makes a tone lower, and a liquid center could be just as dense. What tells the two apart is the stiffness against shear.", "dense-decides"]],
            solution: ["You can't just send sideways waves through the inner core, because the liquid core around it stops them.", "But when the whole Earth rings, all of it moves, and that includes the center.", "How high each tone is depends on K, μ and ρ at every depth. So we work out the tones for a liquid center and for a solid one, and compare.", "The measured tones only come out if μ isn't zero in the center."],
            sense: "It's the same idea as with a cracked bell, which you can tell from a good one across the street.",
            because: "The squeezes that bounce back only show that something changes there, such as the density, and either a solid or a denser liquid could do that.",
          };
        },
        (r) => {
          const [from, to] = r.pick([["seawater", "the rock of the sea floor"], ["water in a pool", "its thick steel wall"], ["the liquid core", "the solid mantle above it"], ["a lake", "the granite below it"]] as const);
          return {
            question: `A squeeze travels through ${from} and hits ${to} at a slant. In the solid we then find not only a squeeze but also a shake, even though the liquid can't carry one. Where does it come from?`,
            right: ["The slanted push also moves the solid's edge sideways", "The solid springs back against shear. So once its edge is pushed out of square, a sideways wave travels on."],
            wrong: [["It was in the liquid all along, too weak to notice", "In the liquid μ is zero, so there's no such wave at all, not even a weak one.", "waves-mixed"], ["The squeeze turns into a shake because it gets slower", "Speed isn't what makes the difference. A shake is a different kind of motion, and it starts at the border.", "waves-mixed"]],
            solution: ["Inside one material each kind keeps to itself. But at a border the two sides have to fit together.", "A squeeze that comes in at a slant presses on the border unevenly, with high pressure here and low pressure there, and the pattern moves along the border.", "That pushes the edge of the solid down and also out of square. The solid answers both, so a squeeze and a shake set out."],
            sense: "If the squeeze hits straight on, it pushes the border evenly, and there's no shake.",
            because: "The new shake's energy is missing from the squeeze that goes on and the one that bounces back, so it was made at the border and not brought along.",
          };
        },
        (r) => {
          const sum = r.pick(["Someone twists, hits and bends a large block of steel at one end, all at once", "An explosion tears the rock in an uneven way", "A crack opens suddenly in a large block of glass"]);
          return {
            question: `${sum}. The motion is as tangled as can be. How many different speeds do the waves have that travel away through the inside?`,
            right: ["Two, one for squeezes and one for shakes", "You can split any motion into a part that changes volumes and a part that turns small pieces. One travels as a squeeze, the other as a shake."],
            wrong: [["As many as there are different motions in it", "However tangled it is, each part obeys the same equation, and that equation only has two speeds.", "moved-not-strained"], ["Three, one for each direction", "There are three directions to move in, one along the wave and two across it. But both ways across have the same speed if the solid is equally stiff in all directions.", "special-as-rule"]],
            solution: ["To see how the volume changes, take the divergence of the equation. That travels as a wave at √((λ + 2μ)/ρ).", "To see how small pieces turn, take the curl. That travels as a wave at √(μ/ρ).", "If the volume doesn't change and nothing turns, there's no force at all, so nothing is left that could travel.", "So there's no third speed inside."],
            sense: "A crystal is different. There the two ways across aren't alike, so there are three speeds.",
            because: "When people try this on a block of glass or steel, they see two arrivals, whatever the hammer does, and only their strength changes.",
          };
        },
        (r) => {
          const [low, high] = r.pick([["1.7", "1.9"], ["1.73", "2.0"], ["1.75", "1.95"]] as const), what = r.pick(["Under a region with new hot springs", "Below a volcano that's been quiet for a long time", "In a layer under a city"]);
          return {
            question: `${what}, the squeeze used to be ${low} times as fast as the shake. Now it's ${high} times as fast. What may have happened to the rock?`,
            right: ["It now has some liquid in it", "A little liquid takes away a lot of the stiffness against shear but not much of the stiffness against squeezing. So the shake slows down more."],
            wrong: [["It has become denser", "Density slows down both waves by the same factor, so the ratio of the two speeds wouldn't change.", "dense-decides"], ["It has become harder and drier", "Then the shake would have gained the most, and the ratio would have gotten smaller.", "sign-turned"]],
            solution: ["The ratio is √((λ + 2μ)/μ) = √(λ/μ + 2). The density has dropped out.", "It has grown, so λ/μ has grown too. Compared with squeezing, the rock now resists shear less.", "That's what a liquid between the grains does. It holds up against a squeeze and gives way to a slide."],
            sense: "If it melted completely, μ would be zero and the ratio would have no limit.",
            because: "Think of a sponge full of water in a tight bag. It's as hard to squeeze as water and as easy to shear as a sponge.",
          };
        },
      ],
    }),
  },
  {
    id: "stress-crowds", name: "Stress crowds at sharp corners",
    spot: "There's a hole, a scratch or a crack, with a size and a tip radius. You're asked how much higher the stress is there, at what pull the thing breaks, or when a crack starts to run.",
    teach: [
      "Imagine a wide street full of people walking, with a wall across part of it. The people who would have walked where the wall is have to go around, and they crowd together right at its end. It's like that with a pull in a plate. It can't cross a crack, so it goes around and crowds at the tip.",
      "How bad the crowding gets depends on two lengths: how much has to go around, and how sharply it has to turn. The first is a, the depth of the scratch, and the second is r, the radius of its tip. The stress there is about 2 √(a/r) times as high as elsewhere.",
      "Because of the root, a scratch four times as deep is only twice as bad. But r can be tiny. If a scratch is a hundredth of a millimeter deep and its tip is a few atoms wide, the stress is more than a hundred times higher. So a pane can be almost whole and still break at a hundredth of its true strength.",
      "Whether a crack then runs is a question of energy. Every millimeter of new surface costs the same, but the strain energy that's set free grows with the square of the length. So a short crack stays put, and beyond a certain length it runs by itself.",
    ],
    plan: [
      "Find a, the depth of the scratch or half the length of a hole, and r, the radius of its tip.",
      "Put both in the same unit, then divide.",
      "Take the root and multiply by 2. That's the factor.",
      "Stress at the tip = factor × stress far away. For a round hole the factor is 3.",
      "If you know the breaking stress, go backward: the pull can be as large as the breaking stress divided by the factor.",
    ],
    say: {
      ask: "Why can you snap a pane of glass neatly along a line that you've only scratched?",
      points: ["The scratch takes away hardly any glass", "The pull it cuts off has to go around, and it crowds at the tip", "The tip is only a few atoms wide, so the stress there is many times higher", "The bonds break there first, and the crack runs on along the scratch"],
      model: "The scratch takes away next to nothing, but the pull can't cross it. It has to go around, and all of it crowds at the tip of the scratch. The tip is very sharp, only a few atoms wide, so the stress there is maybe a hundred times as high as in the rest of the pane. That's where the bonds tear first, and the crack runs on right where I scratched.",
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
            question: `A scratch in ${an(thing)} is ${micro(a)} deep, and its tip has a radius of ${tip} ${tip === 1 ? "nanometer" : "nanometers"}. How many times higher is the stress at the tip? Use 2 √(a/r).`,
            right: { value: v, why: `a/r = ${num(a)} / ${tip} = ${num(root * root)}, its root is ${root}, and twice that is ${v}.` },
            wrong: [
              { value: 2 * Math.sqrt(root * root / 1000), why: `You divided micrometers by nanometers. The depth is ${num(a)} nanometers.`, mistake: "small-units", work: [`2 × √(${num(a / 1000)} / ${tip}) = ${num(2 * Math.sqrt((root * root) / 1000))}`] },
              { value: root, why: "The 2 in front is missing. The stress is twice the root.", mistake: "stopped-early", work: [`√${num(root * root)} = ${root}`] },
              { value: 2 * root * root, why: "The root is missing. The stress doesn't grow in proportion to the depth.", mistake: "grows-evenly", work: [`2 × ${num(root * root)} = ${num(2 * root * root)}`] },
            ],
            typed: { unit: "times", hint: "Convert both lengths to nanometers first." },
            solution: [`First the same unit: ${micro(a)} = ${num(a)} nanometers.`, `a/r = ${num(a)} / ${tip} = ${num(root * root)}. The depth is that many times the radius of the tip.`, `√${num(root * root)} = ${root}, and 2 × ${root} = ${v}.`],
            sense: `So the glass breaks at a tiny part of the pull its bonds could hold, even though the scratch is ${a < 10000 ? "too fine to see" : "less deep than a hair is thick"}.`,
            proof: () => solve((f) => tip * (f / 2) ** 2 - a, 0, 1000),
          };
        }
        const S = r.pick([20, 30, 40, 50, 60, 70, 80]), d = r.pick([5, 8, 10, 12]), W = r.pick([300, 400, 500, 800]);
        return {
          question: `A steel plate ${W} mm wide is pulled with ${S} N on each square millimeter. ${who} drills a small round hole, ${d} mm across, in the middle of it. What is the stress right at the edge of the hole, where it's highest, in N/mm²?`,
          right: { value: 3 * S, why: `Beside a small round hole it's three times as high: 3 × ${S} = ${3 * S} N/mm².` },
          wrong: [
            { value: S, why: "That's the stress far from the hole. The pull the hole can't carry has to go around, and it crowds at the edge.", mistake: "too-small", work: [`The hole is only ${d} of ${W} mm wide, so the stress stays ${S}`] },
            { value: 2 * S, why: "The full rule is 1 + 2 √(a/r), and for a round hole a = r. So you still have to add the 1.", mistake: "stopped-early", work: [`2 × √1 × ${S} = ${2 * S}`] },
          ],
          typed: { unit: "N/mm²", hint: "What is the factor for a small round hole?" },
          solution: ["A hole can't carry any pull. What would have gone through it goes around, close to its edge.", "The rule for a hole shaped like an ellipse is 1 + 2 √(a/r). A round hole has a = r, so it gives 1 + 2 = 3.", `3 × ${S} = ${3 * S} N/mm².`],
          sense: `It doesn't matter how small the hole is, as long as the plate is much wider. ${3 * S > 200 ? "Here the steel at the edge may already start to slip." : ""}`.trim(),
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
            question: `A load bends ${an(thing)} and stretches one side of it with ${S} N on each square millimeter. A scratch on that side is ${micro(a)} deep, and its tip has a radius of ${tip} nm. What is the stress at the tip, in N/mm²?`,
            right: { value: v, why: `The factor is 2 × √(${num(a)}/${tip}) = ${num(f)}, and ${num(f)} × ${S} = ${num(v)} N/mm².` },
            wrong: [
              { value: f, why: "That's the factor. Now multiply the stress by it.", mistake: "stopped-early", work: [`2 × √(${num(a)}/${tip}) = ${num(f)}`] },
              { value: S, why: "It's true that the scratch takes away hardly any glass. But the pull it cuts off crowds at its tip.", mistake: "too-small", work: [`It stays ${S}`] },
              { value: (v / f) * 2 * (a / tip), why: "The root is missing. The factor grows with the root of the depth.", mistake: "grows-evenly", work: [`2 × ${num(a / tip)} × ${S} = ${num(2 * (a / tip) * S)}`] },
            ],
            typed: { unit: "N/mm²", hint: "Find the factor 2 √(a/r) first, with both lengths in nanometers." },
            solution: [`${micro(a)} = ${num(a)} nm, so a/r = ${num(a)} / ${tip} = ${num(a / tip)}.`, `The factor is 2 × √${num(a / tip)} = ${num(f)}.`, `At the tip the stress is ${num(f)} × ${S} = ${num(v)} N/mm².`],
            sense: `The bonds of glass give way at about 7,000 N/mm². ${v > 3500 ? "This is already more than half of that." : "So this glass still holds."}`,
            proof: () => solve((q) => ((q / S / 2) ** 2) * tip - a, 0, 1e5),
          };
        }
        if (kind === 1) {
          const a = r.pick([600, 1000, 1600, 2500, 3600, 5000, 8000, 10000, 20000]), f = 2 * Math.sqrt(a / tip), v = 7000 / f;
          return {
            question: `The bonds in glass give way at about 7,000 N on each square millimeter. ${capital(an(thing))} has a scratch ${micro(a)} deep, and its tip has a radius of ${tip} nm. At what pull, in N/mm², does it break?`,
            right: { value: v, why: `At the tip the stress is 2 × √(${num(a)}/${tip}) = ${num(f)} times as high. So a pull of 7,000 / ${num(f)} = ${num(v)} N/mm² is enough.` },
            wrong: [
              { value: 7000, why: "That's what a flawless piece would hold. At the tip of the scratch, the stress gets there much earlier.", mistake: "too-small", work: ["The scratch is far too small to matter"] },
              { value: 14000 / f, why: "The 2 in the factor is missing.", mistake: "stopped-early", work: [`√(${num(a)}/${tip}) = ${num(f / 2)}`, `7,000 / ${num(f / 2)} = ${num(14000 / f)}`] },
              { value: 7000 / (2 * (a / tip)), why: "The root is missing. Without it, a scratch would look far more dangerous than it is.", mistake: "grows-evenly", work: [`7,000 / (2 × ${num(a / tip)}) = ${num(3500 / (a / tip))}`] },
            ],
            typed: { unit: "N/mm²", hint: "How many times higher is the stress at the tip? That's where it has to reach 7,000." },
            solution: [`a/r = ${num(a)} / ${tip} = ${num(a / tip)}, so the factor is 2 × √${num(a / tip)} = ${num(f)}.`, "It breaks when the stress at the tip reaches 7,000 N/mm².", `The pull far away is then 7,000 / ${num(f)} = ${num(v)} N/mm².`],
            sense: "Real panes break at some tens of N on each square millimeter. Fresh, very thin glass fibers can hold thousands.",
            proof: () => solve((q) => 2 * q * Math.sqrt(a / tip) - 7000, 0, 7000),
          };
        }
        const S = r.pick([20, 25, 28, 35, 40, 50, 70, 100, 140]), f = 7000 / S, a = tip * (f / 2) ** 2, v = a / 1000;
        return {
          question: `${capital(an(thing))} broke at a pull of only ${S} N/mm², even though its bonds could hold 7,000. Under the microscope, the scratch where the break started has a tip with a radius of ${tip} nm. How deep was the scratch, in micrometers?`,
          right: { value: v, why: `The stress at the tip was 7,000 / ${S} = ${num(f)} times higher. So √(a/r) = ${num(f / 2)} and a = ${num((f / 2) ** 2)} × ${tip} = ${num(a)} nm, which is ${num(v)} micrometers.` },
          wrong: [
            { value: (tip * f * f) / 1000, why: "You left out the 2. First halve the factor, then square it.", mistake: "stopped-early", work: [`${num(f)}² × ${tip} = ${num(tip * f * f)} nm`] },
            { value: a, why: "That's the depth in nanometers. A micrometer is 1,000 of them.", mistake: "small-units", work: [`${num((f / 2) ** 2)} × ${tip} = ${num(a)}`] },
            { value: (tip * f) / 2 / 1000, why: "When you go backward, the root turns into a square.", mistake: "grows-evenly", work: [`${num(f / 2)} × ${tip} = ${num((tip * f) / 2)} nm`] },
          ],
          typed: { unit: "micrometers", hint: "How many times higher must the stress at the tip have been? Then solve 2 √(a/r) for a." },
          solution: [`At the tip it must have been 7,000 N/mm², which is ${num(f)} times as much as in the rest of the pane.`, `2 √(a/r) = ${num(f)}, so √(a/r) = ${num(f / 2)} and a/r = ${num((f / 2) ** 2)}.`, `a = ${num((f / 2) ** 2)} × ${tip} nm = ${num(a)} nm = ${num(v)} micrometers.`],
          sense: `A hair is about 70 micrometers thick. ${v < 5 ? "You couldn't see a scratch like that without a microscope." : v < 30 ? "You'd hardly notice a scratch like that." : "You could just feel a scratch like that with a fingernail."}`,
          proof: () => solve((q) => 2 * Math.sqrt((q * 1000) / tip) * S - 7000, 0, 1e6),
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const c = r.pick([4, 6, 8, 10, 12, 16, 20, 24, 30, 40]), k = r.pick([1, 2, 3, 4, 5]), v = c / (2 * k), unit = r.pick(["in the edge of a pane", "in a cast iron pipe", "in the wall of a ceramic cup", "in a plastic window"]);
        if (v < 1.5 || v > 40) return null;
        return {
          question: `A crack ${unit} costs ${c} units of energy for each millimeter it grows. When its length is L, in mm, it has set free ${k === 1 ? "" : `${k} × `}L² units of strain energy. Beyond what length does it run by itself?`,
          right: { value: v, why: `One more tiny step d costs ${c} d and sets free ${num(2 * k)} L d. The two are equal at L = ${c} / ${num(2 * k)} = ${num(v)} mm.` },
          wrong: [
            { value: c / k, why: `At that length, everything it has set free would just pay for everything it has cost. But it runs as soon as the next step pays for itself, and that's earlier.`, mistake: "one-part-only", work: [`${c} L = ${k === 1 ? "" : `${k} `}L², so L = ${num(c / k)}`] },
            { value: Math.sqrt(c / k), why: "You compared the cost of one millimeter with all the energy set free so far. Compare one step with one step.", mistake: "stopped-early", work: [`${k === 1 ? "" : `${k} × `}L² = ${c}, so L = ${num(Math.sqrt(c / k))}`] },
            { value: (2 * k) / c, why: "The fraction is upside down. If the surface costs more, the crack has to be longer before it runs.", mistake: "upside-down", work: [`${num(2 * k)} / ${c} = ${num((2 * k) / c)}`] },
          ],
          typed: { unit: "mm", hint: "What does the next tiny step cost, and what does it set free? The slope of L² is 2 L." },
          solution: [`A step from L to L + d costs ${c} × d.`, `It sets free ${k === 1 ? "" : `${k} × `}(L + d)² − ${k === 1 ? "" : `${k} × `}L² = ${num(2 * k)} L d, plus a piece with d² that's far smaller.`, `The step pays for itself when ${num(2 * k)} L is as large as ${c}, so at L = ${num(v)} mm.`, "Shorter cracks stay as they are. Longer ones gain more with every step, so nothing stops them."],
          sense: "If you pull harder, the same crack sets free more energy, so the critical length gets shorter.",
          proof: () => { const total = (L: number) => c * L - k * L * L; let top = 0; for (let L = 0; L < 100; L += 0.001) if (total(L) > total(top)) top = L; return top; },
        };
      }
      if (kind === 1) {
        const a = r.pick([2, 3, 4, 5, 6, 8, 10]), tip = r.pick([0.005, 0.01, 0.02]), hole = r.pick([2, 3, 4, 5]), S = r.pick([10, 15, 20, 25, 30]), before = 2 * Math.sqrt(a / tip) * S, v = 2 * Math.sqrt((a + hole) / hole) * S;
        return {
          question: `A crack ${a} mm deep runs into the edge of a steel plate that's pulled with ${S} N/mm². Its tip has a radius of ${tip} mm. To take that sharp tip away, ${who} drills a round hole with a radius of ${hole} mm, so the crack now ends in the hole and is ${a + hole} mm deep. What is the stress at its end now, in N/mm²? Use 2 √(a/r).`,
          right: { value: v, why: `Now a = ${a + hole} mm and r = ${hole} mm: 2 × √(${a + hole}/${hole}) × ${S} = ${num(v)} N/mm². Before, it was ${num(before)}.` },
          wrong: [
            { value: before, why: "That's the stress before the drilling. The hole makes the crack a little deeper, but now its end is round, and that matters far more.", mistake: "one-part-only", work: [`2 × √(${a}/${tip}) × ${S} = ${num(before)}`] },
            { value: 2 * Math.sqrt((a + hole) / tip) * S, why: "You used the new depth with the old tip. But the sharp tip has been drilled away.", mistake: "one-part-only", work: [`2 × √(${a + hole}/${tip}) × ${S} = ${num(2 * Math.sqrt((a + hole) / tip) * S)}`] },
            { value: 2 * ((a + hole) / hole) * S, why: "The root is missing.", mistake: "grows-evenly", work: [`2 × ${num((a + hole) / hole)} × ${S} = ${num(2 * ((a + hole) / hole) * S)}`] },
          ],
          typed: { unit: "N/mm²", hint: "Both lengths have changed. What depth and what radius does the crack have now?" },
          solution: [`Before: 2 × √(${a}/${tip}) = ${num(before / S)} times ${S}, which is ${num(before)} N/mm². ${before > 500 ? "Ordinary steel can't hold that, so the crack would run on." : "With many loads, one after another, the crack would creep on."}`, `After the drilling, the crack is ${a + hole} mm deep, and its end is round with r = ${hole} mm.`, `The factor is 2 × √(${a + hole}/${hole}) = ${num(v / S)}.`, `${num(v / S)} × ${S} = ${num(v)} N/mm².`],
          sense: `The crack got longer, and yet the stress at its end is ${num(before / v, 2)} times lower. People really do this to stop cracks in ships and machines until they can be repaired.`,
          proof: () => solve((q) => hole * (q / S / 2) ** 2 - (a + hole), 0, 1e4),
        };
      }
      const k1 = r.pick([4, 9, 16, 25]), k2 = r.pick([1, 4, 9, 16]), v = Math.sqrt(k1 / k2), S = r.pick([20, 30, 40, 50, 60, 90, 120]);
      if (k1 === k2) return null;
      return {
        question: `Two rods of the same glass each have one scratch. The scratch in the second rod is ${k1} times as deep as the one in the first, and its tip is ${k2 === 1 ? "just as sharp" : `${k2} times as wide`}. The first rod breaks at ${S} N/mm². At what pull, in N/mm², does the second one break?`,
        right: { value: S / v, why: `The factor 2 √(a/r) changes by √(${k1}/${k2}) = ${num(v)}. So the rod breaks at ${S} / ${num(v)} = ${num(S / v)} N/mm².` },
        wrong: [
          { value: (S * k2) / k1, why: "Depth and radius are under a root, so their factors have to go through it first.", mistake: "grows-evenly", work: [`${S} × ${k2}/${k1} = ${num((S * k2) / k1)}`] },
          { value: S * v, why: v > 1 ? "The stress at the tip is higher now, so a smaller pull is enough to break it." : "The stress at the tip is lower now, so it takes a larger pull to break it.", mistake: "upside-down", work: [`${S} × ${num(v)} = ${num(S * v)}`] },
          { value: S / Math.sqrt(k1), why: "You only used the depth. The tip is wider too, and that makes it less dangerous.", mistake: "one-part-only", work: [`${S} / √${k1} = ${num(S / Math.sqrt(k1))}`] },
          { value: S, why: "The glass is the same, but its strength depends on its worst scratch.", mistake: "too-small", work: [`Same glass, same strength: ${S}`] },
        ],
        typed: { unit: "N/mm²", hint: "By what factor does 2 √(a/r) change, and what does that do to the pull the rod can take?" },
        solution: [`The stress at the tip is 2 √(a/r) times the pull. Here a/r changes by ${k1}/${k2} = ${num(k1 / k2)}.`, `The root of that is ${num(v)}, so at the same pull the stress at the tip is ${v < 1 ? "only " : ""}${num(v)} times as high as in the first rod.`, `The bonds break at the same tip stress in both rods. So the pull has to be ${v > 1 ? "smaller" : "larger"} by this factor: ${S} / ${num(v)} = ${num(S / v)} N/mm².`],
        sense: v > 1 ? "The second rod is the weaker one, though nobody could tell by looking at the glass." : "Here the deeper scratch is the less dangerous one, because its tip is so much blunter.",
        proof: () => { const tipStress = (pull: number, a: number, rad: number) => 2 * pull * Math.sqrt(a / rad); return solve((q) => tipStress(q, 3000 * k1, 2 * k2) - tipStress(S, 3000, 2), 0, 1e4); },
      };
    },
  },
  {
    id: "what-comes-back", name: "What comes back, and when", concept: true,
    spot: "Something gets pulled, pressed or bent and then let go. You're asked what comes back right away, what comes back later, what never does, and what the material is like afterward.",
    teach: [
      "Imagine three helpers inside a material. The first is a spring, which gives right away and comes back right away. The second is a spring sitting in honey, so it gives slowly and comes back slowly, but all the way. The third is a sled on level snow. It moves as long as you push it, and nothing brings it back.",
      "Every solid has some of each. Steel under a small load is almost all spring. Foam and many plastics have a lot of the slow spring. Putty and honey have the sled: they flow under even the smallest push if you wait long enough.",
      "Metals have a special kind of sled that's frozen to the ground until the push is strong enough. Then layers of atoms slip, and whatever has slipped stays. The spring in the metal is still whole, so when you let go, its part comes back. And because slipping has tangled up the dislocations, the metal can now hold more than before.",
      "Cold glass has no sled at all. It's a spring right up to the end, and then it breaks.",
    ],
    see: {
      demo: { plot: "puttycreep" },
      guess: "Set the flow to zero and leave the two springs as they are. When the pull ends after 20 seconds, what will the curve do? Will it drop to zero at once, drop a little and then creep back, or stay where it is? Then try it with only flow.",
      saw: "It drops at once by the quick spring's part, and the rest creeps back within about fifteen seconds, until nothing is left. With only flow, it climbs steadily for as long as you pull, and then stays there forever.",
    },
    plan: [
      "Let go in your mind. What comes back right away? That's the plain spring.",
      "Now wait. What comes back later? That's the slow spring.",
      "What stays for good? There, layers have slipped or the material has flowed.",
      "Did it take a certain minimum force? If it did, it's slipping, as in metals. If not, it's flow, as in putty.",
      "For the next load, remember that a metal that has slipped holds more, and a crack that has started holds less.",
    ],
    say: {
      ask: "You bend a paper clip far and let go. It moves back a little, but it stays bent. What happened inside?",
      points: ["Two things happened at once: the bonds between atoms got stretched a little, and layers slipped", "The stretched bonds spring back, and that's the part that returns", "Slipped layers fit their new neighbors just as well as the old ones, so nothing pulls them home", "That's the part that stays"],
      model: "Two things happened. Everywhere the bonds between the atoms got stretched a little, and in some places whole layers of atoms slipped over each other. When I let go, the bonds spring back, so the clip moves back a bit. But a layer that has slipped by a full row fits just as well in its new place, so nothing pulls it home, and that part of the bend stays.",
    },
    step: "What stays and what comes back",
    make: fromCases({
      1: [
        (r) => {
          const [act, right, whyR, kind] = r.pick([
            ["You bend a spoon, and it stays bent", "Layers of atoms have slipped", "The slipped layers fit their new neighbors as well as the old ones, so nothing pulls them back.", "slip"],
            ["You sit on a memory foam pillow and get up. A minute later the dent is gone", "It's a spring with a delay", "All of it comes back, so it's elastic. It just takes its time.", "slow"],
            ["You stretch a rubber band and let go, and it snaps back", "It's a plain spring", "All of it comes back, and right away.", "quick"],
            ["You leave a ball of silicone putty on the table, and an hour later it's a flat puddle", "It has flowed", "The chains have slid past each other under their own small weight, and they don't go back.", "flow"],
          ] as const);
          const all: [string, string, string][] = [["Layers of atoms have slipped", kind === "flow" ? "Slipping takes a certain minimum force. Here its own small weight was enough, given time." : "Whatever slips stays for good. Here all of it came back.", "slip"], ["It's a spring with a delay", "Then all of it would come back, just later.", "slow"], ["It's a plain spring", "Then all of it would have come back right away.", "quick"], ["It has flowed", kind === "slip" ? "Flow happens under any load if you wait. But a spoon in a drawer keeps its shape for a hundred years." : "Whatever flows doesn't come back.", "flow"]];
          return {
            question: `${act}. What did you just see?`,
            right: [right, whyR],
            wrong: all.filter((w) => w[2] !== kind).map(([t, why]) => [t, why, "kinds-of-giving"]),
            solution: ["The first question is: does it come back in the end?", kind === "quick" || kind === "slow" ? "It does, so it's a spring of some kind." : "It doesn't, so something has moved to a new place. It has either slipped or flowed.", kind === "quick" ? "The second question is: when? Right away, so it's a plain spring." : kind === "slow" ? "The second question is: when? After a while, so something slows it down, like honey around a spring." : kind === "slip" ? "The second question is: does it take a certain force? Yes, because a light push leaves the spoon as it was. So layers have slipped." : "The second question is: does it take a certain force? No, its own weight was enough, given time. So it has flowed."],
            sense: "The same material can do several of these, each under its own conditions.",
            because: kind === "slip" ? "Push the spoon with a tenth of the force, for as long as you like, and it springs back straight. So neither time nor a small push was enough." : kind === "flow" ? "Leave it for two hours and it's even flatter. A spring would have stopped at some shape." : kind === "slow" ? "Look at the pillow the next morning and there's nothing left of the dent. So nothing in it has moved to a new place for good." : "Stretch it a hundred times, and it has the same length each time you let go, without any waiting.",
          };
        },
        (r) => {
          const [a, b] = r.pick([["a wire coat hanger", "a glass rod"], ["a strip of tin", "a strip of window glass"], ["a copper pipe", "a clay pipe"], ["a spoon", "a china plate"]] as const);
          return {
            question: `You bend ${a} and ${b} farther and farther. The first one stays bent, and the second one breaks all at once. What's the difference inside?`,
            right: ["In the metal, layers of atoms can slip", "Metals are crystals, with neat layers and dislocations that help them slip. Glass and clay have no way out like that, so the bonds tear."],
            wrong: [["The bonds in the metal are much stronger", "The bonds in glass are strong enough. A flawless thread of glass holds more than most metals. It just has no way to give.", "strong-spring-wins"], ["The metal is softer everywhere, so it flows like honey", "Then it would slowly sag under its own weight. It only gives beyond a certain force.", "kinds-of-giving"]],
            solution: ["At first both are springs, and both would come back.", "In the metal, layers of atoms start to slip at a certain stress. It gets a new shape without coming apart.", "In glass or clay nothing can slip. The stress grows until it's too much for the bonds at the worst scratch, and then a crack runs."],
            sense: "Craftspeople know this well. You cut cold glass by breaking it, and you shape cold metal by bending it.",
            because: "Look at the broken edges. Pieces of glass fit back together exactly, while a torn metal strip has gotten longer and thinner there.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), [thing, F1, F2] = r.pick([["a steel wire", 100, 200], ["a steel spring", 10, 20], ["a steel bar", 5000, 10000]] as const);
          return {
            question: `${who} pulls on ${thing} with ${num(F1)} N, then with ${num(F2)} N, and lets go each time. It always goes back to its old length. After an even stronger pull, it stays a little longer than before. What did the last pull do that the others didn't?`,
            right: ["It made layers of atoms slip, and those don't go back", "Below a certain stress only the bonds get stretched, and they spring back. Beyond it, some layers slip into new places."],
            wrong: [["It broke some of the bonds, so the steel is weaker now", "The bonds have changed partners, but there are as many as before. The steel can now hold even more than it did.", "kinds-of-giving"], ["Nothing new, because the smaller pulls also left it a little longer", "They didn't, as we saw each time. Below the limit, all of it comes back.", "kinds-of-giving"]],
            solution: ["Small pulls stretch the bonds. When you let go, they're the same as before.", "Beyond a certain stress, layers start to slip along slanted planes, where a straight pull hides the most shear.", "A layer that has moved on by a whole row fits just as well there, so this part stays."],
            sense: "That's how car bodies get pressed into shape, and springs are designed so they never get that far.",
            because: "If the last pull had only stretched the bonds more, they would have come back as before, because a stretched bond has just one length to return to.",
          };
        },
        (r) => {
          const [stuff, quick, slow] = r.pick([["Silicone putty", "It bounces like a rubber ball when you throw it", "It turns into a puddle when you leave it alone"], ["Toy slime", "It snaps in two when you jerk it", "It runs through your fingers when you hold it"], ["Pitch, a kind of tar,", "It breaks like glass under a hammer", "It drips from a funnel, one drop in ten years"]] as const);
          return {
            question: `${stuff} is strange stuff. ${quick}. ${slow}. Is it a solid or a liquid?`,
            right: ["It depends on how long the push lasts", "In a short time its parts can't slide past each other, but in a long time they can."],
            wrong: [["A solid, because it can bounce or break", "That's true for a quick blow. But given time it takes any shape, and nothing that stays stiff could do that.", "one-part-only"], ["A liquid that pretends to be solid because it's so dense", "Its density has nothing to do with it. What matters is how fast its parts can slide past each other.", "dense-decides"]],
            solution: ["Its parts can slide past each other, but slowly.", "In a quick blow there's no time for that, so it acts like a spring, the way a solid does.", "Under a small steady load there is time, so it flows like a liquid."],
            sense: "Even glaciers do it. The ice cracks when you hit it with an ax, while the whole glacier flows down its valley.",
            because: "Film it and play it in slow motion or sped up, and the same material looks like one or the other.",
          };
        },
      ],
      2: [
        (r) => {
          const top = r.pick([250, 280, 300, 320]), more = top + r.pick([40, 60, 80]), thing = r.pick(["steel bar", "steel rod", "strip of steel"]);
          return {
            question: `A ${thing} starts to slip at ${top} N on each square millimeter. You pull it up to ${more} N and let go. Then you pull it again. At what stress does it start to slip this time?`,
            right: [`At about ${more} N`, "The slipping has tangled up the dislocations, so it holds until it reaches the greatest stress it has felt so far."],
            wrong: [[`Again at ${top} N`, "It would if nothing had changed inside. But slipping leaves the dislocations tangled, and that makes the next slip harder.", "special-as-rule"], [`Much earlier than ${top} N, because it's damaged`, "That's a natural thought, but a metal that has been stretched holds more, not less. Only a crack would make it weaker.", "kinds-of-giving"]],
            solution: ["When you let go, the elastic part comes back. On the graph, the line falls as steeply as it first rose.", "When you pull again, it climbs back up the same line, and nothing slips there.", `The slipping only goes on where it left off, at ${more} N.`],
            sense: "Metalworkers harden metal by hammering it cold. That makes it harder, and also more brittle.",
            because: `The first pull went up to ${more} N, so every layer that could slip below that stress has already moved.`,
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), [thing, it, dent] = r.pick([["an aluminum can", "the can", "a dent"], ["a tin box", "the box", "a dent"], ["a steel ladle", "the ladle", "a small dent"], ["a copper kettle", "the kettle", "a dent"]] as const);
          return {
            question: `${who} knocks a glass bottle and ${thing} against a stone, equally hard. The bottle shatters, and ${it} only gets ${dent}. Both have small scratches. Why don't the scratches do any harm in the metal?`,
            right: ["The metal slips a little at the tip and blunts it", "With a blunter tip, the stress there is much lower. In glass nothing can slip, so the tip stays sharp and the crack runs."],
            wrong: [["Metal has no scratches that are sharp enough", "It does have them. They just don't stay sharp, because the metal gives way at the tip.", "too-small"], ["Metal is so much stiffer that it hardly feels the blow", "Stiffness isn't what saves it. Aluminum is no stiffer than glass, with a Y of 70 GPa for both, and it gets a dent too. What matters is that a metal can slip.", "strong-spring-wins"]],
            solution: ["At the tip of a scratch the stress is 2 √(a/r) times as high.", "In the metal, this high stress makes layers slip right there. The tip gets rounder, so r grows and the stress falls.", "In glass nothing slips. The tip stays a few atoms wide, and the bonds tear one after another."],
            sense: "A dent shows you that the metal took up the energy of the blow by slipping.",
            because: "Cool some steels far below zero, where slipping gets hard, and they shatter like glass.",
          };
        },
        (r) => {
          const thing = r.pick(["The plastic handle of a heavy shopping bag", "A plastic strap with a crate hanging on it", "A nylon string with a weight on it", "A plastic clothesline with wet towels on it"]);
          return {
            question: `${thing} gets longer right away, then a little more over the next hour. When you take the load off, part of that is gone at once, another part by the next morning, and some of it stays for good. What was at work?`,
            right: ["All three: a plain spring, a spring with a delay, and flow", "The part that returns at once is the plain spring, the part that's back by morning is the slow spring, and what stays has flowed."],
            wrong: [["Only flow, since it got longer and longer", "What has flowed doesn't come back, and here most of it did.", "kinds-of-giving"], ["Only a spring with a delay, since most of it came back", "Then nothing would stay in the end, and nothing would have come back at once.", "one-part-only"]],
            solution: ["Just look at what happens after the load is gone.", "What's gone at once was a plain spring. What's gone by the next morning was a spring held back, as if by honey.", "What's still there after days is flow, because there the chains have slid past each other."],
            sense: "That's why you have to keep tuning a guitar with new nylon strings on the first day.",
            because: "Each of the three would draw its own curve: a step, a rounded climb that comes all the way back, or a straight climb that never does. Only their sum has every part we saw.",
          };
        },
        (r) => {
          const [thing, load] = r.pick([["the axle of a truck", "each turn bends it a little one way and the other"], ["the wing of an airplane", "each flight bends it up and lets it down again"], ["the handle of a cooking pot", "each lift bends it a little"], ["the crank of a bicycle", "each step on the pedal bends it a little"]] as const);
          return {
            question: `One day ${thing} breaks under a perfectly normal load, one it has carried many thousands of times. Remember that ${load}. What happened?`,
            right: ["A small crack grew a bit with each load", "The stress crowds at the tip of the crack and makes it creep on. When what's left is too small to hold, it breaks."],
            wrong: [["The metal got worn out and soft all over", "Away from the crack it's as good as new. The damage is all in one place.", "one-part-only"], ["Someone must have overloaded it just before", "It doesn't take an overload. A load far below the strength is enough if it comes often enough.", "too-small"]],
            solution: ["No single load was strong enough to break it. But at the tip of a small scratch, the stress is many times as high.", "There the metal slips back and forth a little each time, and the crack grows by a hair.", "After a great many loads it's so deep that what's left can't carry a normal load anymore."],
            sense: "That's why axles, wings and bridges are checked for cracks regularly.",
            because: "Look at the broken surface. Most of it is smooth, with fine lines like the rings on a shell, one for each stage of growth, and only the last part is rough.",
          };
        },
      ],
      3: [
        (r) => {
          const [act, right, why, wrongA, whyA] = r.pick([
            ["You double the steady load on it", "It goes twice as far, in the same time", "Twice the load stretches the spring twice as far, and the honey moves twice as fast. Twice the distance at twice the speed takes the same time.", "It goes as far as before, but in half the time", "The spring decides how far it goes, and twice the load stretches the spring twice as far."],
            ["You use a spring that's twice as stiff and keep the honey and the load", "It goes half as far, in half the time", "A stiffer spring stops it at half the distance, and at the start the honey lets it move as fast as before.", "It goes half as far, but takes the same time", "At the start only the honey resists, so the speed is the same as before. Half the distance at the same speed takes half the time."],
            ["You use honey that's twice as sticky and keep the spring and the load", "It goes just as far, but takes twice as long", "In the end nothing moves, and then honey doesn't resist at all. So the spring alone decides where it ends up, and it just takes longer to get there.", "It goes half as far, in the same time", "Honey only resists while something is moving. At the end nothing moves, so it can't hold anything back."],
          ] as const);
          return {
            question: `A soft material behaves like a spring sitting in honey: the stress is μ times the shear plus η times how fast the shear grows. A steady load slowly pulls it to a new place. ${act}. What changes?`,
            right: [right, why],
            wrong: [[wrongA, whyA, "one-part-only"], ["Nothing changes, either in the end or along the way", "Three things matter here: the load, the spring and the honey. You've changed one of them.", "one-part-only"]],
            solution: ["At the start nothing is sheared, so the honey carries the whole load, and the speed is load/η.", "In the end nothing moves, so the spring carries it all, and the shear is load/μ.", "The time is about the distance divided by the speed: (load/μ) ÷ (load/η) = η/μ. The load has dropped out.", why],
            sense: "For μ = 1,000 Pa and η = 5,000 Pa·s, that's about 5 seconds.",
            because: "The equation has the shear, its speed and the load just once each, so a different load gives the same curve, only drawn taller or flatter.",
          };
        },
        (r) => {
          const metal = r.pick(["copper", "steel", "aluminum"]);
          return {
            question: `A bar of ${metal} is pulled far beyond the point where it starts to slip. For a long time it gets thinner evenly, everywhere at once. Then suddenly it gets thin in just one place, and that's where it breaks. Why not earlier, and why in one place?`,
            right: ["At first hardening made up for thin places, and later it couldn't", "A thinner place had more stress, but it had also gotten harder, so the others caught up. When the hardening gets weaker, the thinnest place runs ahead."],
            wrong: [["The metal had a hidden hole in that place from the beginning", "That's how glass breaks, at its worst flaw. Here the bar would have gotten thin there right away, but for a long time every place was as good as any other.", "special-as-rule"], ["The metal gets soft when you pull it, and it was softest there", "It gets harder when you pull it. That's just what kept the bar even for so long.", "sign-turned"]],
            solution: ["Say one place is a little thinner. The same force on less area means more stress there, so it should stretch more.", "But stretching more also makes it harder. As long as that wins, the other places stretch next, and the bar stays even.", "The hardening gets weaker as you go on, and in the end the smaller area wins.", "From then on, the thinnest place gets all of the stretch. A neck forms, and the bar breaks there."],
            sense: "Pull on a strip of soft plastic, and you can watch the neck form.",
            because: "Measure the stress in the neck itself, and it keeps rising to the very end, even though the force on the bar has started to fall.",
          };
        },
        (r) => {
          const thing = r.pick(["the side window of a car", "a glass door in a shop", "the glass of a shower"]);
          return {
            question: `To make ${thing}, you cool hot glass quickly from the outside. The skin gets hard first, and the inside shrinks later and pulls the skin together. The glass then holds several times as much as plain glass with the same scratches. Why?`,
            right: ["The skin is squeezed, so the scratches in it are held shut", "A scratch only runs when it's pulled open. The load first has to undo the squeeze, and only then does it start to pull on the tip."],
            wrong: [["The quick cooling makes the bonds stronger", "The bonds are the same. What's different is the stress that's built into the pane.", "strong-spring-wins"], ["The scratches are far too small to matter in a pane that thick", "Plain glass of the same thickness has the same scratches, and because of them it breaks several times earlier.", "too-small"]],
            solution: ["Glass breaks where a scratch is pulled open and the stress crowds at its tip.", "In this pane the skin is squeezed by the inside, which would like to be smaller.", "A load that bends the pane first has to take away this squeeze. Until then, nothing pulls on any scratch.", "The inside is under a pull, but it has no scratches."],
            sense: "If a deep scratch does reach the inside, the whole pane bursts into small crumbs at once, because there's a lot of energy stored in it.",
            because: "Between two polarizing filters, a window like this shows a pattern of stripes even when nobody touches it. That's the stress that was frozen in.",
          };
        },
        (r) => {
          const old = r.pick(["the panes of an old church", "the windows of a medieval hall", "the windows of an old castle"]);
          return {
            question: `Someone says, "In ${old} the glass is thicker at the bottom, because it's a liquid and has flowed down in 700 years." Hot glass does flow. So what's wrong with this?`,
            right: ["Cold glass flows far too slowly to show in 700 years", "Even millions of years wouldn't be enough, because how fast something flows depends very strongly on how warm it is. The panes were uneven from the start."],
            wrong: [["Glass can never flow, because it's a solid", "Hot glass flows like syrup, and glassblowers count on it. There's no sharp border between the two.", "special-as-rule"], ["Glass is a crystal, and its layers only slip beyond a certain force", "Glass isn't a crystal. Its atoms lie without any order, so it has no layers that could slip.", "kinds-of-giving"]],
            solution: ["To flow, atoms have to slip past each other, and each slip needs a lucky kick from the heat.", "In hot glass those kicks come all the time. In a cold pane they're so rare that you couldn't see anything even after a very long time.", "Old panes were blown and spun flat, so they came out thicker toward one side. The thick edge was often put at the bottom, and sometimes at the top."],
            sense: "Roman glass is more than twice as old, and it still has fine, sharp patterns cut into it.",
            because: "If the glass had flowed, the lead around the panes, which gives way far more easily, would have run down long ago.",
          };
        },
      ],
    }),
  },
  {
    id: "springs-to-stiffness", name: "From atomic springs to a stiffness",
    spot: "You see spring strengths k₁ and k₂ in N/m, a spacing a, and stiffnesses in GPa. Or you have to work out a stiffness from the charges alone, with e²/a⁴.",
    teach: [
      "Hang a plate from lots of equal springs, a million on each square meter. How hard it is to move depends on how strong one spring is and how many there are. It's the same in a crystal. One atomic spring is as soft as a rubber band, but behind each square meter there are more than ten million million million of them.",
      "Let's count for one little cube of side a, whose face has the area a². If you stretch the crystal by the fraction e, a spring along the edge gets longer by a e and pulls with k₁ a e. Divide by a² and by e, and the stiffness of these springs is k₁/a. N/m divided by m gives N/m², as it should.",
      "The diagonal springs lie at 45 degrees. Only 1/√2 of the motion goes along them, and only 1/√2 of their pull goes where we need it, so each one counts ½. Four of them go through every little face, which makes 2 k₂/a. Against a shear only two of them work, so that's k₂/a.",
      "For salt we can even work out the springs, because they come from electric forces. Then the stiffness is a plain number times e²/a⁴. Watch that a⁴, because it means that ions a little closer together make the crystal much stiffer.",
    ],
    plan: [
      "Which springs change their length? In a stretch along the edge, k₁ and k₂. In a shear, only k₂.",
      "Write the formula: C_xxxx = (k₁ + 2 k₂)/a, and C_xyxy = C_xxyy = k₂/a.",
      "Put a in meters (0.28 nm is 2.8 × 10⁻¹⁰ m) and GPa as 10⁹ N/m².",
      "To get the spring strengths, go backward: k₂ = a C_xxyy, k₁ = a (C_xxxx − 2 C_xxyy).",
      "With charges, C_xyxy = 0.348 e²/a⁴. Square a, then square the result.",
    ],
    say: {
      ask: "If a single atomic spring is so soft, why is a grain of salt so hard to squeeze?",
      points: ["There's one little cube of side a behind every tiny patch of the surface", "So on each square meter more than 10¹⁹ springs pull side by side", "Each one is so short that even a tiny squeeze is a large fraction of its length", "Soft springs make a stiff solid when they're many and short"],
      model: "One spring between two ions only pulls with about 7 newtons per meter, much less than the spring in a pen. But they stand side by side, more than ten million million million of them behind each square meter. And each one is only a third of a nanometer long, so even a tiny squeeze is a large fraction of its length. Put that many short springs side by side, and together they're very stiff.",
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
          question: `In a model of a cubic crystal, springs with k₁ = ${k1} N/m connect neighbors along the edges, and springs with k₂ = ${k2} N/m connect neighbors along the diagonals of the faces. The spacing is a = ${A} m. How stiff is the crystal against ${shear ? "a shear? Give C_xyxy" : "a stretch along an edge, with its sides held? Give C_xxxx"} in GPa.`,
          right: { value: v, why: shear ? `Only the diagonals change their length: k₂/a = ${k2} / (${A}) = ${num(v * 1e9)} N/m².` : `(k₁ + 2 k₂)/a = ${num(k1 + 2 * k2)} / (${A}) = ${num(v * 1e9)} N/m².` },
          wrong: shear ? [
            { value: (k1 / a) * 10, why: "The edge springs only turn when the crystal leans over. Their length stays the same, so they don't pull back.", mistake: "strong-spring-wins", work: [`${k1} / (${A}) = ${num((k1 / a) * 1e10)} N/m²`] },
            { value: ((k1 + 2 * k2) / a) * 10, why: "That's C_xxxx, for a stretch along an edge. In a shear only the diagonals work.", mistake: "wrong-entry", work: [`(${k1} + 2 × ${k2}) / (${A}) = ${num(((k1 + 2 * k2) / a) * 1e10)} N/m²`] },
            { value: k2 * a, why: "You multiplied by the spacing. With a smaller a there are more springs on each square meter, so a belongs in the denominator.", mistake: "upside-down", work: [`${k2} × ${num(a)} = ${num(k2 * a)}`] },
          ] : [
            { value: (k1 / a) * 10, why: "You only used the springs along the edge. Four diagonal ones go through each little face, and they get longer too.", mistake: "one-part-only", work: [`${k1} / (${A}) = ${num((k1 / a) * 1e10)} N/m²`] },
            { value: ((k1 + k2) / a) * 10, why: "Each diagonal spring counts ½, but four of them go through each little face. That makes 2 k₂.", mistake: "one-part-only", work: [`(${k1} + ${k2}) / (${A}) = ${num(((k1 + k2) / a) * 1e10)} N/m²`] },
            { value: (k1 + 2 * k2) * a, why: "You multiplied by the spacing. With a smaller a there are more springs on each square meter, so a belongs in the denominator.", mistake: "upside-down", work: [`${num(k1 + 2 * k2)} × ${num(a)} = ${num((k1 + 2 * k2) * a)}`] },
          ],
          typed: { unit: "GPa", hint: shear ? "Which springs change their length when the upper layer slides?" : "Both kinds get longer. How many diagonal springs go through one little face?" },
          solution: shear
            ? ["In a shear the edges only turn, so k₁ does nothing. One diagonal gets longer and the other gets shorter, and both push the layer back.", "Each gives ½ k₂ a θ along the slide, so together that's k₂ a θ on the area a². Divide by a² and by θ: C_xyxy = k₂/a.", `${k2} / (${A}) = ${num(v * 1e9)} N/m² = ${num(v)} GPa.`]
            : ["The edge springs give k₁/a. A diagonal spring only counts half of its strength, but four of them go through every little face, so they give 2 k₂/a.", `C_xxxx = (k₁ + 2 k₂)/a = (${k1} + ${2 * k2}) / (${A}).`, `That's ${num(v * 1e9)} N/m² = ${num(v)} GPa.`],
          sense: `Salt has ${shear ? "12.7" : "49"} GPa. Springs like these are softer than the one in a pen, and yet they make a solid you can't squeeze by hand.`,
          proof: () => { const t = 1e-4, E = springEnergy(k1, k2, a, ([x, y, z]) => (shear ? [x + t * y, y, z] : [x * (1 + t), y, z])); return ((2 * E) / t ** 2) * 10; },
        };
      }
      const [salt, s, c, d, shearNow] = r.pick(SALTS), S = `${num(s)} × 10⁻¹⁰`, guess = (charge: number, side: number) => (0.348 * E2 * charge ** 2) / (side * 1e-10) ** 4 / 1e9;
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 2) {
          const near = r.chance(0.4), side = near ? s : r.int(240, 350) / 100, B = `${num(side)} × 10⁻¹⁰`, v = guess(1, side), slip = side ** 4 < 100 ? 10 : 100;
          return {
            question: `${near ? `In ${salt} the ions are ${B} m apart` : `A chemist plans a new salt, built like table salt, with ions that carry one charge each and are ${B} m apart`}. How stiff should it be against shear? Use C_xyxy = 0.348 e²/a⁴ with e² = 2.31 × 10⁻²⁸ J·m, and give the result in GPa.`,
            right: { value: v, why: `a⁴ = ${num((side * 1e-10) ** 4)} m⁴, and 0.348 × 2.31 × 10⁻²⁸ divided by that is ${num(v * 1e9)} N/m².` },
            wrong: [
              { value: v / 0.348, why: "You left out the 0.348. It's the sum over all the ions, the geometry of the crystal.", mistake: "stopped-early", work: [`2.31 × 10⁻²⁸ / ${by((side * 1e-10) ** 4)} = ${num((v / 0.348) * 1e9)}`] },
              { value: v * slip, why: `A power of ten got lost. ${num(side)}⁴ is ${num(side ** 4)}, and (10⁻¹⁰)⁴ is 10⁻⁴⁰. Together that's ${num((side * 1e-10) ** 4)}.`, mistake: "small-units", work: [`a⁴ = ${num(side ** 4 / slip)} × 10⁻⁴⁰`] },
              { value: v * 1000, why: "The result is in N/m². A GPa is 10⁹ of them, and here a factor of 1,000 got lost.", mistake: "small-units", work: [`${num(v * 1e9)} N/m² = ${num(v * 1000)} × 10⁶ N/m²`] },
            ],
            typed: { unit: "GPa", hint: "Find a² first, then square that. Divide 0.348 × 2.31 × 10⁻²⁸ by it." },
            solution: [`a² = (${B})² = ${num((side * 1e-10) ** 2)} m².`, `a⁴ is the square of that: ${num((side * 1e-10) ** 4)} m⁴.`, `0.348 × 2.31 × 10⁻²⁸ = ${num(0.348 * E2)}, and dividing by a⁴ gives ${num(v * 1e9)} N/m².`, `That's ${num(v)} GPa.`],
            sense: near ? `The measured value is ${shearNow} GPa. ${Math.abs(v / shearNow - 1) < 0.12 ? "That's very close, and we didn't fit anything." : "Here the weaker forces that the sum leaves out matter more."}` : "For table salt, with 2.82 × 10⁻¹⁰ m, the same formula gives 12.7 GPa.",
            proof: () => { let x = 0.348 * E2 / 1e9; for (let i = 0; i < 4; i++) x /= side * 1e-10; return x; },
          };
        }
        const both = kind === 1, v = both ? s * 0.1 * (c - 2 * d) : s * 0.1 * d;
        return {
          question: `For ${salt} people have measured C_xxxx = ${c} GPa and C_xxyy = ${d} GPa. The spacing is a = ${S} m. How strong is the spring ${both ? "along the edge, k₁" : "along the diagonal of a face, k₂"}, in N/m?`,
          right: { value: v, why: both ? `k₁ = a (C_xxxx − 2 C_xxyy) = ${S} × ${num((c - 2 * d) * 1e9)} = ${num(v)} N/m.` : `k₂ = a C_xxyy = ${S} × ${num(d * 1e9)} = ${num(v)} N/m.` },
          wrong: both ? [
            { value: s * 0.1 * c, why: "You gave all of the stiffness to the edge springs. The diagonals do part of the work, 2 C_xxyy.", mistake: "one-part-only", work: [`${S} × ${num(c * 1e9)} = ${num(s * 0.1 * c)} N/m`] },
            { value: s * 0.1 * (c - d), why: "You subtracted the diagonals once, but in C_xxxx they're in there twice.", mistake: "one-part-only", work: [`${c} − ${d} = ${num(c - d)}`, `${S} × ${num((c - d) * 1e9)} = ${num(s * 0.1 * (c - d))} N/m`] },
            { value: s * 0.1 * d, why: "That's the diagonal spring, k₂.", mistake: "wrong-entry", work: [`${S} × ${num(d * 1e9)} = ${num(s * 0.1 * d)} N/m`] },
          ] : [
            { value: s * 0.1 * c, why: "C_xxxx has both kinds of springs in it. For the diagonals alone, use C_xxyy.", mistake: "wrong-entry", work: [`${S} × ${num(c * 1e9)} = ${num(s * 0.1 * c)} N/m`] },
            { value: s * d, why: "A power of ten got lost. The spacing is " + S + " m, and a GPa is 10⁹ N/m².", mistake: "small-units", work: [`${num(s)} × ${d} = ${num(s * d)}`] },
            { value: (d / s) * 10, why: "You divided by a. The stiffness is k₂/a, so you have to multiply to get k₂ back.", mistake: "upside-down", work: [`${d} / ${num(s)} × 10 = ${num((d / s) * 10)}`] },
          ],
          typed: { unit: "N/m", hint: "C_xxyy = k₂/a and C_xxxx = (k₁ + 2 k₂)/a. Solve them for the spring. A GPa is 10⁹ N/m²." },
          solution: [
            `From C_xxyy = k₂/a we get k₂ = a C_xxyy${both ? ", so 2 k₂ is 2 a C_xxyy" : ` = ${S} × ${num(d * 1e9)}`}.`,
            both ? "Put that into C_xxxx = (k₁ + 2 k₂)/a, and you have k₁ = a (C_xxxx − 2 C_xxyy)." : "The unit comes out right: m × N/m² = N/m.",
            both ? `The parentheses give ${c} − 2 × ${d} = ${num(c - 2 * d)} GPa. Times a: ${S} × ${num((c - 2 * d) * 1e9)} = ${num(v)} N/m.` : `The powers of ten make 10⁻¹⁰ × 10⁹ = 0.1. So ${num(s)} × ${d} × 0.1 = ${num(v)} N/m.`,
          ],
          sense: "That's a soft spring. The one in a ballpoint pen has a few hundred N/m. The crystal is stiff because there are so many of them.",
          proof: () => { const t = 1e-4, stiff = (k1: number, k2: number, move: (v: number[]) => number[]) => ((2 * springEnergy(k1, k2, s, move)) / t ** 2) * 10; const k2 = solve((q) => stiff(1, q, ([x, y, w]) => [x + t * y, y, w]) - d, 0, 100); return both ? solve((q) => stiff(q, k2, ([x, y, w]) => [x * (1 + t), y, w]) - c, 0, 100) : k2; },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const step = r.pick([-15, -12, -10, -8, -5, 5, 8, 10, 12, 15, 20]), k = 1 + step / 100, from = r.pick([8, 10, 12, 12.7, 15, 20, 25]), v = from / k ** 4;
        return {
          question: `Two salts are built the same way, and their ions carry the same charges. In the second one, the ions are ${Math.abs(step)}% ${step > 0 ? "farther apart" : "closer together"}. The first has C_xyxy = ${from} GPa. What does 0.348 e²/a⁴ say about the second, in GPa?`,
          right: { value: v, why: `a is ${num(k)} times as large, so a⁴ changes by ${num(k)}⁴ = ${num(k ** 4)}. ${from} / ${num(k ** 4)} = ${num(v)} GPa.` },
          wrong: [
            { value: from / k, why: "You let it change in proportion. But the spacing comes in four times.", mistake: "grows-evenly", work: [`${from} / ${num(k)} = ${num(from / k)} GPa`] },
            { value: from / k ** 2, why: "The force between two charges goes as 1/a². But the number of them on each square meter goes as 1/a² too, so together it's 1/a⁴.", mistake: "one-part-only", work: [`${from} / ${num(k)}² = ${num(from / k ** 2)} GPa`] },
            { value: from * k ** 4, why: `${step > 0 ? "Farther apart means weaker forces" : "Closer together means stronger forces"}, so the crystal gets ${step > 0 ? "softer" : "stiffer"}.`, mistake: "upside-down", work: [`${from} × ${num(k ** 4)} = ${num(from * k ** 4)} GPa`] },
          ],
          typed: { unit: "GPa", hint: "By what factor does a change? And a⁴?" },
          solution: [`The 0.348 is geometry, so it stays, and so does e². Only a changes, by the factor ${num(k)}.`, "Why a⁴? The force between two charges goes as 1/a². The number of ions on each square meter goes as 1/a² too.", `${num(k)}⁴ = ${num(k ** 4)}, and it's in the denominator: ${from} / ${num(k ** 4)} = ${num(v)} GPa.`],
          sense: `The spacing changes by ${Math.abs(step)}%, and the stiffness by ${num(Math.abs(v / from - 1) * 100, 2)}%. A fourth power turns a small change into a big one.`,
          proof: () => { const pull = 1 / (k * k), ionsPerArea = 1 / (k * k); return from * pull * ionsPerArea; },
        };
      }
      if (kind === 1) {
        const known = r.chance(0.5), [oxide, side, seenC, q] = known ? r.pick([["Magnesium oxide, MgO,", 2.11, 156, 2], ["Calcium oxide, CaO,", 2.41, 80, 2], ["Strontium oxide, SrO,", 2.58, 56, 2]] as const) : [r.pick(["A new ceramic", "A crystal made in the lab", "A hard coating for tools"]), r.int(205, 270) / 100, 0, r.pick([2, 2, 3])] as const;
        const B = `${num(side)} × 10⁻¹⁰`, one = guess(1, side), v = q * q * one;
        return {
          question: `${oxide} is built like table salt, but each of its ions carries ${q} charges instead of one. The ions are ${B} m apart. What does the electric sum give for C_xyxy, in GPa? For single charges it's 0.348 e²/a⁴ with e² = 2.31 × 10⁻²⁸ J·m.`,
          right: { value: v, why: `Both ions of each pair carry ${q} charges, so every pair has ${q} × ${q} = ${q * q} times the energy: ${q * q} × ${num(one)} = ${num(v)} GPa.` },
          wrong: [
            { value: one, why: `That's for ions with one charge each. Here each has ${q}.`, mistake: "special-as-rule", work: [`0.348 e²/a⁴ = ${num(one)} GPa`] },
            { value: q * one, why: `The charge comes in twice, once for each ion of the pair. So it's ${q} × ${q}, not ${q}.`, mistake: "one-part-only", work: [`${q} × ${num(one)} = ${num(q * one)} GPa`] },
            { value: v / 0.348, why: "You left out the 0.348. It comes from the sum over all the ions, and it's the same for every crystal of this kind.", mistake: "stopped-early", work: [`${num(v / 0.348)} GPa without it`] },
          ],
          typed: { unit: "GPa", hint: "How does the energy of a pair change when both charges get larger? Then work out a⁴." },
          solution: [`a² = ${num((side * 1e-10) ** 2)} m², and a⁴ = ${num((side * 1e-10) ** 4)} m⁴.`, `For single charges: 0.348 × 2.31 × 10⁻²⁸ / ${by((side * 1e-10) ** 4)} = ${num(one * 1e9)} N/m² = ${num(one)} GPa.`, `The energy of a pair is charge × charge / distance. With ${q} and ${q} it's ${q * q} times as large, and that's true for every pair in the sum.`, `${q * q} × ${num(one)} = ${num(v)} GPa.`],
          sense: seenC ? `The measured value is ${seenC} GPa. ${Math.abs(v / seenC - 1) < 0.12 ? "The sum comes very close, and we didn't fit anything." : "So the electric force explains a lot, but the weaker forces between the ions matter too."}` : "Table salt has 12.7 GPa. More charge and shorter distances are what make ceramics so much stiffer than salt.",
          proof: () => { const charge = Math.sqrt(E2) * q; return (0.348 * charge * charge) / Math.exp(4 * Math.log(side * 1e-10)) / 1e9; },
        };
      }
      const S0 = r.pick([10, 20, 25, 40, 50, 100]), spring = s * 0.1 * (c - 2 * d), e = (S0 * 1e6) / (c * 1e9), v = e * s * 0.1 * 1000;
      return {
        question: `A crystal of ${salt} is pressed along an edge with ${S0} N on each square millimeter, and its sides are held. C_xxxx = ${c} GPa, and the ions are ${S} m apart. By how many thousandths of a nanometer do two neighbors along the edge get closer? (10⁻¹² m is a thousandth of a nanometer.)`,
        right: { value: v, why: `The strain is ${num(S0 * 1e6)} / ${by(c * 1e9)} = ${num(e)}. Multiply by ${S} m to get ${num(v)} × 10⁻¹² m.` },
        wrong: [
          { value: (S0 * 1e6 * (s * 1e-10) ** 2 / spring) * 1e12, why: "You let the edge springs hold everything. The diagonal springs carry part of the load, so the edges give less.", mistake: "one-part-only", work: [`${num(S0 * 1e6)} × a² = ${num(S0 * 1e6 * (s * 1e-10) ** 2)} N on one spring`] },
          { value: e * 1000, why: "That's the strain, in thousandths. Multiply it by the spacing.", mistake: "stopped-early", work: [`${num(S0 * 1e6)} / ${by(c * 1e9)} = ${num(e)}`] },
          { value: v * 1000, why: "A factor of 1,000 got lost. 10⁻¹² m is a thousandth of a nanometer.", mistake: "small-units", work: [`${num(e)} × ${S} = ${num(e * s * 1e-10)} m`] },
        ],
        typed: { unit: "thousandths of a nm", hint: "Find the strain first: stress divided by C_xxxx. It's the same for every little cube." },
        solution: [`The stress is ${S0} N/mm² = ${num(S0 * 1e6)} N/m².`, `Strain = stress / C_xxxx = ${num(S0 * 1e6)} / ${by(c * 1e9)} = ${num(e)}. Every little cube gets shorter by this fraction.`, `So two neighbors get closer by ${num(e)} × ${S} = ${num(e * s * 1e-10)} m, or ${num(v)} thousandths of a nanometer.`],
        sense: `That's ${num(e * 100, 2)}% of their distance. X-rays can measure even a change that small.`,
        proof: () => { const k2 = s * 0.1 * d, k1 = spring; return solve((x) => ((k1 * x) + 4 * k2 * x * 0.5) * 1e-12 / (s * 1e-10) ** 2 - S0 * 1e6, 0, 50); },
      };
    },
  },
  {
    id: "which-springs", name: "Which springs do the work", concept: true,
    spot: "A frame or a crystal of springs is stretched or leaned over, or you're comparing two measured stiffnesses. The question is which bonds change their length, and what that tells you about the forces between the atoms.",
    teach: [
      "Look at a garden gate, with a frame and one slanted board. Take the slanted board away and the gate sags into a diamond shape, no matter how thick the frame is. The boards of the frame only turn at the corners, but the slanted one would have to get longer, and it resists.",
      "A crystal is full of gates like that. When it leans over, the edges of its little cubes only turn, but the diagonals change their length. So the diagonals alone hold it against a shear. When you stretch it along an edge, both kinds get longer.",
      "Now here's something nice. The diagonals that resist a shear are the same ones that pull the sides in when you stretch the crystal. Since the same springs do both jobs, the two stiffnesses have to be equal, C_xyxy = C_xxyy. That's a prediction, and for salt it comes true.",
      "It depends on the atoms acting on each other straight along the line between them. In a metal that's not the whole story, because the free electrons are a glue that all the atoms share. The glue resists a change of volume and doesn't care much about shape, so C_xxyy gets larger and C_xyxy doesn't.",
    ],
    see: {
      demo: { plot: "cubestiff" },
      guess: "Set 50, 0.25 and 13, which is salt. Now lower C_xyxy to 10, as if the crystal resisted shear less. Will it get softer when you pull it along an edge, at 0°? And along the diagonal of a face, at 45°?",
      saw: "At 0° nothing changes. It stays at 45 GPa, because no corner is pushed out of square there. At 45° it falls from 36 to 30 GPa, because a pull along the diagonal turns the little squares into diamond shapes.",
    },
    plan: [
      "Draw one little square with its edges and its two diagonals.",
      "Move the corners the way the question says. For each line, ask: is it longer, shorter, or just turned?",
      "Only the ones that change their length pull back.",
      "For two measured numbers, C_xxyy = C_xyxy points to simple forces between pairs. A larger C_xxyy points to a glue shared by all, as in metals.",
    ],
    say: {
      ask: "Why do builders put slanted bars into scaffolds when the upright and level ones are already so strong?",
      points: ["A frame of four bars can lean over without any bar getting longer", "Bars that only turn don't resist", "A slanted bar would have to get longer or shorter", "So even a thin one makes the frame stiff"],
      model: "The upright and level bars are strong against being stretched. But when the scaffold leans over, they only turn at the joints and don't get any longer, so they don't push back at all. A slanted bar would have to change its length, and that takes a lot of force. One thin bar in each section is enough to make the whole frame stand firm.",
    },
    step: "Now shear it",
    make: fromCases({
      1: [
        (r) => {
          const [frame, joint, bar] = r.pick([["A picture frame", "one nail at each corner", "strip"], ["A bookcase without a back", "one screw at each joint", "board"], ["A gate of four boards", "one bolt at each corner", "board"], ["A square of four steel bars", "one loose pin at each corner", "bar"]] as const);
          return {
            question: `${frame} is held together by ${joint}. You push its top sideways, and it leans over. What would make it stand firm with the least material?`,
            right: ["A thin brace along the diagonal", "The diagonal would have to get longer or shorter, and that takes a large force. The sides only turn."],
            wrong: [[`Thicker ${bar}s on all four sides`, "They'd be harder to stretch, but nobody is stretching them. They turn at the corners as easily as before.", "strong-spring-wins"], [`A second ${bar} beside each upright one`, "It just turns along with the first one. Its length doesn't change either.", "strong-spring-wins"]],
            solution: ["When the frame leans over, all four sides keep their length and only turn.", "What does change is the two diagonals. One gets longer and the other gets shorter.", "So a brace along a diagonal has to be stretched or squeezed, and it resists. Even a wire will do, if there's one along each diagonal."],
            sense: "Look behind a cheap bookcase. The thin back panel does just this job.",
            because: "Three bars pinned into a triangle can't change their angles unless a length changes, and a diagonal turns the square into two triangles.",
          };
        },
        (r) => {
          const lean = r.pick(["0.01", "0.02"]), what = r.pick(["A model of a crystal is built from balls and springs", "In a computer, a crystal is made of points and springs", "A student builds a crystal from beads and small springs"]);
          return {
            question: `${what}, with springs along the edges of the cubes and along the diagonals of the faces. Every layer is pushed over by ${lean} of its height. Which springs push back?`,
            right: ["Only those on the diagonals that lean along the push", "One of them gets longer and the other gets shorter. The edges only turn, and so do the diagonals to the front and back."],
            wrong: [["All of them, the edge springs most, since they're the strongest", "Strength doesn't help a spring whose length stays the same.", "strong-spring-wins"], ["The upright edge springs, since they're the ones that lean", "They lean, but they hardly get longer. The change goes with the square of the angle, and for a small angle that's next to nothing.", "moved-not-strained"]],
            solution: ["Take the upright edge first. Its upper end moves sideways, across the spring, and that turns it without stretching it.", "The level edges just move along as they are.", "The diagonal that leans the way you push has its upper end carried farther away, so it gets longer. The other one gets shorter.", "So these two resist, and nothing else does."],
            sense: "So the shear stiffness is k₂/a, with no k₁ in it.",
            because: "Work out the length of the upright edge with Pythagoras. It changes with the square of the small angle, while the diagonal changes with the angle itself.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), dir = r.pick(["along x", "upward", "to the front"]);
          return {
            question: `${who} stretches a crystal of springs ${dir}, along one edge of its cubes, and holds the sides in place. There are springs along the edges and along the diagonals of the faces. Which ones get longer?`,
            right: ["The edges in this direction, and the diagonals that lean this way", "An edge gets the whole stretch. For a diagonal, only the part of the motion along it counts."],
            wrong: [["Only the edges in this direction, since only they lie along the pull", "The far end of a slanted spring gets carried away too, and part of that motion is along the spring.", "one-part-only"], ["All springs by the same fraction, since the whole crystal gets longer", "The edges across the pull keep their length, because the sides are held. And the diagonals only stretch by half the fraction.", "special-as-rule"]],
            solution: ["Take a spring along the pull. Its far end moves away by a e, straight along the spring, so all of that stretches it.", "Take one across the pull. Both of its ends move by the same amount, so its length doesn't change.", "Take a diagonal that leans along the pull. Its far end moves by a e too, but at 45 degrees, so only 1/√2 of that is along the spring."],
            sense: "So C_xxxx has both in it: (k₁ + 2 k₂)/a.",
            because: "Cut the crystal across the pull and see which springs you have to cut. It's just these, and only a spring that crosses the cut can pull the two halves together.",
          };
        },
        (r) => {
          const [name, c12, c44] = r.pick([["salt", 12.6, 12.7], ["potassium chloride", 6.6, 6.3], ["sodium bromide", 10.6, 9.9]] as const);
          return {
            question: `For a crystal of ${name}, people measure C_xxyy = ${c12} GPa and C_xyxy = ${c44} GPa. Why are the two so nearly equal?`,
            right: ["The same diagonal springs are behind both", "They resist when the crystal leans over, and they pull the sides in when you stretch it. The same springs give the same number."],
            wrong: [["The strong edge springs are behind both", "The edge springs only turn when the crystal leans over, and they don't pull anything sideways when you stretch it. They don't help with either.", "strong-spring-wins"], ["Because such a crystal is equally stiff in all directions", "That's a different condition, C_xxxx − C_xxyy = 2 C_xyxy, and this crystal doesn't meet it.", "wrong-entry"]],
            solution: ["Lean the crystal over, and two diagonal springs for each little face resist. That gives C_xyxy = k₂/a.", "Stretch it along x and hold the sides, and the diagonals get longer. At 45 degrees they pull as hard to the side as along x, so C_xxyy = k₂/a.", "The edge springs don't help in either case, so the two have to agree."],
            sense: "We can predict this without putting in a single number, and it works for whole families of salts.",
            because: "If it were chance, the two numbers would drift apart from one salt to the next. Instead they go down together.",
          };
        },
      ],
      2: [
        (r) => {
          const [d, k] = r.pick([[120, 45], [95, 30], [150, 60], [160, 42], [110, 28]] as const), who = r.pick(["A lab", "A student", "A company"]);
          return {
            question: `${who} measures a new cubic crystal and finds C_xxyy = ${d} GPa and C_xyxy = ${k} GPa. It conducts electricity well. What do the two numbers tell you?`,
            right: ["Something that all its atoms share helps to hold them together", "Free electrons resist a change of volume, and that adds to C_xxyy. A shear doesn't change the volume, so C_xyxy gets nothing."],
            wrong: [["One of the two was measured wrongly, since they must be equal", "They only have to be equal for forces that act straight between pairs of atoms. Metals are held together in another way.", "special-as-rule"], ["The springs along its diagonals are weaker than those along its edges", "Weak diagonal springs would make both numbers small, because they're behind both. They can't make the two differ.", "special-as-rule"]],
            solution: ["For springs between pairs of atoms, C_xxyy and C_xyxy have to be equal. Here they aren't, so this picture doesn't fit.", "What could add to one and not to the other? Something that responds to volume but not to shape.", "In a metal the free electrons do that. They're spread through the whole crystal, and it takes energy to change how much room they have."],
            sense: "Copper has 121 and 75, gold 163 and 42.",
            because: "The crystal conducts, so it has free electrons, and that fits with the difference between the two numbers.",
          };
        },
        (r) => {
          const metal = r.pick(["copper", "silver", "gold", "nickel"]);
          return {
            question: `A crystal of ${metal} is pulled along an edge of its cubes, and then along the diagonal of a face. The second time it's about twice as stiff. Why does the direction matter so much?`,
            right: ["Along the diagonal the pull pushes its little squares out of shape", "Along the edge no corner gets pushed out of square, so C_xyxy doesn't come in. Along the diagonal it does, and the metal is very stiff against that."],
            wrong: [["Along the diagonal there are more atoms on each square meter to share the pull", "The number of atoms isn't what decides it. What matters is which bonds have to change their length.", "one-part-only"], ["Every crystal is stiffer along the diagonal", "Salt is the other way around. It depends on whether C_xyxy is larger or smaller than half of C_xxxx − C_xxyy.", "special-as-rule"]],
            solution: ["If you pull along the edge, the squares become longer rectangles, but their corners stay square. Only C_xxxx and C_xxyy matter.", "If you pull along the diagonal, the squares become diamond shapes, and now the third number, C_xyxy, matters too.", "In these metals it's about two and a half to three times as large as it would be in a solid that's equally stiff in all directions. So the crystal resists more along the diagonal."],
            sense: "In an ordinary wire the grains point every which way, and you measure something in between.",
            because: "Now suppose C_xyxy were smaller than that special value. Then the same drawing says the diagonal is the soft direction, and that's what we find in salt.",
          };
        },
        (r) => {
          const what = r.pick(["Someone builds a crystal of springs along the cube edges only", "In a computer model all diagonal springs are switched off"]), who = r.pick(PEOPLE);
          return {
            question: `${what}. ${who} stretches it along x and holds the sides. How hard do the sides pull inward?`,
            right: ["Not at all, C_xxyy is zero", "The edges across the pull keep their length, and there's nothing slanted that could pull to the side."],
            wrong: [["As hard as with diagonals, since the edge springs are the strongest", "The edge springs across the pull aren't stretched, and a strong spring that keeps its length doesn't pull on anything.", "strong-spring-wins"], ["Half as hard as along x, as in most solids", "In most solids something slanted passes the pull on to the sides. Here there's nothing like that.", "special-as-rule"]],
            solution: ["Along x the edge springs get longer and pull back along x.", "The edges along y and z just move along as they are, so their length hasn't changed.", "Only a slanted spring can turn a stretch along x into a pull along y. There aren't any, so C_xxyy = 0. For the same reason C_xyxy = 0."],
            sense: "A crystal like that would have σ = 0, like cork, and it would lean over at the slightest push from the side.",
            because: "The formula says the same: C_xxyy = k₂/a, and here k₂ is zero.",
          };
        },
        (r) => {
          const [view, act, way, back] = r.pick([["In a mirror that swaps left and right", "stretch it along the line from left to right", "to the right", "to the left"], ["In a mirror that swaps front and back", "stretch it along the line from front to back", "to the front", "to the back"]] as const);
          return {
            question: `${view}, a certain crystal looks exactly the same. You ${act}. Someone claims that this makes its upright edges lean ${way}. How do you know, without an experiment, that this is wrong?`,
            right: [`In the mirror the same crystal would lean ${back}`, "The crystal and the stretch look the same in the mirror, but the lean is reversed. One crystal can't do both."],
            wrong: [["Because a stretch never causes a shear in any crystal", "In crystals without a mirror like this, it does. There a pull along one direction can make the block lean.", "special-as-rule"], ["Because the edge springs are too strong to let it lean", "Strong edges don't stop a crystal from leaning. It's the symmetry that forbids it here.", "strong-spring-wins"]],
            solution: ["Look at three things in the mirror: the crystal, the stretch, and the lean.", "The crystal looks the same, because that's what the symmetry means. The stretch does too, because pulling both ways looks the same in the mirror.", `But an edge that leans ${way} leans ${back} in the mirror.`, "So the same cause would have two different effects. The only way out is that it doesn't lean at all."],
            sense: "Symmetry like this helps bring 81 numbers down to 3 for a cube.",
            because: "A pencil balanced perfectly upright has no reason to fall left, because the same reason would make it fall right.",
          };
        },
      ],
      3: [
        (r) => {
          const [d, k, metal] = r.pick([[121, 75, "copper"], [61, 28, "aluminum"], [163, 42, "gold"], [94, 46, "silver"]] as const);
          return {
            question: `In ${metal}, C_xxyy is ${d} GPa and C_xyxy is ${k} GPa. Suppose you could switch off the glue of free electrons, so that only forces between pairs of atoms were left. What would you expect of the two numbers?`,
            right: ["C_xxyy would come down to C_xyxy, which would hardly change", "The glue only responds to a change of volume. It adds the same to C_xxxx and C_xxyy, and nothing to C_xyxy."],
            wrong: [["C_xyxy would rise, since the glue makes the crystal soft against shear", "In a shear the glue does nothing, either for or against it, because the volume stays the same.", "sign-turned"], ["Both would fall to zero, since the glue holds the metal together", "We've kept the forces between pairs. They resist both a shear and a stretch.", "one-part-only"]],
            solution: ["Stretch the metal along x. Its volume grows, and the glue pulls back equally in all directions, so it adds the same amount to C_xxxx and C_xxyy.", "Now shear it. The volume stays the same, so the glue adds nothing to C_xyxy.", `Without the glue only pairs are left, and for pairs the two have to be equal. So C_xxyy would come down from ${d} to about ${k}.`],
            sense: `So about ${d - k} GPa of the ${d} come from the glue.`,
            because: "Salt has no free electrons, and there we find just this: the two numbers are equal.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE);
          return {
            question: `${who} adds up the electric energy of a sheared salt crystal over all the ions around one. The six nearest ones don't add anything to the stiffness, even though their force is by far the strongest. How can that be?`,
            right: ["They sit along the axes, and in the shear their edges only turn", "What counts is x² y²/r⁵. For an ion straight to the right or straight above, x or y is zero."],
            wrong: [["Their forces cancel, since three are positive and three negative", "All six have the same charge, opposite to the one in the middle. They give nothing because their distance doesn't change.", "one-part-only"], ["They're so strong that nothing can move them", "They do move, since the ones above slide sideways. But a small sideways slide hardly changes their distance.", "strong-spring-wins"]],
            solution: ["The energy of a pair depends only on its distance. So an ion only counts if its distance changes.", "The one to the right and the one in front stay where they are. The one above slides sideways, across the line that connects them. That turns the line but hardly makes it longer, just a tiny bit that goes with the square of the angle.", "That tiny bit is balanced by the push between ions that touch.", "So the sum starts with the four like ions on the diagonals."],
            sense: "It's the same as with the springs. The edges do nothing, and the diagonals do the work.",
            because: "Put (1, 0, 0) and (0, 1, 0) into n₁² n₂², and each time one factor is zero.",
          };
        },
        (r) => {
          const n = r.pick(["1.06, then 0.29, then −0.57, then 0.66", "first plus, then minus, then plus again"]), who = r.pick(["A program", "A student", "A teacher"]);
          return {
            question: `${who} works out from the electric energy how stiff salt is against a shear, adding up the ions by distance, nearest ones first. The sum jumps around (${n}) and doesn't settle. Added up in cubes that hold as much plus as minus, it settles after three steps. Why?`,
            right: ["A ball of ions usually has some charge left over", "With charge left over, everything outside still matters, because its effect reaches far. A neutral cube hardly acts on anything far away."],
            wrong: [["The far ions are stronger than the near ones", "The farther away an ion is, the weaker its effect. But there are more and more of them, and they have to cancel in the right way.", "sign-turned"], ["The cubes hold fewer ions, so there's less to add", "In the end both ways take in all the ions. It's the order that decides whether the sum settles down along the way.", "one-part-only"]],
            solution: ["All the ions at one distance have the same charge, and farther out there are usually more of them.", "So after each step a large charge is left over, sometimes plus and sometimes minus, and the sum swings along with it.", "Now go outward in cubes, and count an ion on a face as ½, on an edge as ¼, and at a corner as ⅛. Then every cube is neutral.", "Neutral blocks hardly feel each other from far away. So what's outside doesn't change much, and the sum settles at 0.348."],
            sense: "It's like keeping a budget. You add up income and costs month by month, not all the income first.",
            because: "The real crystal is neutral as a whole, so only a way of adding that respects this can get close to it early.",
          };
        },
        (r) => {
          const salt = r.pick(["Table salt", "Potassium chloride", "Sodium bromide"]), k = r.pick([2, 3]);
          return {
            question: `${salt} fits the picture of springs along the edges, k₁, and along the diagonals, k₂. Suppose a clever chemist could make the edge springs ${k} times as strong without touching the diagonals. What would change?`,
            right: [`C_xxxx would be less than ${k} times as large, C_xyxy the same`, "k₁ only appears in C_xxxx = (k₁ + 2 k₂)/a. The other two stiffnesses are k₂/a."],
            wrong: [[`C_xxxx, C_xxyy and C_xyxy would all be ${k} times as large`, "Only the edge springs have changed. In a shear they turn and do nothing.", "strong-spring-wins"], [`C_xxxx would be ${k} times as large, C_xyxy the same`, "The diagonals have a share in it too, and they're the same as before. So it grows by less.", "one-part-only"]],
            solution: ["Go through the three numbers. C_xxxx = (k₁ + 2 k₂)/a grows, but by a smaller factor than k₁, because 2 k₂ stays the same.", "C_xxyy = k₂/a stays the same, because the pull on the sides comes from the diagonals.", "C_xyxy = k₂/a stays the same, because in a shear the edges only turn."],
            sense: "These salts are already softer along the diagonal of a face than along the edge. With stronger edge springs the difference would be even larger.",
            because: "Two of the three measured numbers would come out exactly as before, and that's how you could tell which springs the chemist changed.",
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
        { value: 0.006, why: "That's the whole angle by which the corner closes. The table holds half of it.", mistake: "half-or-whole", work: ["0.002 + 0.004 = 0.006"] },
        { value: 0.001, why: "That's half the difference of the two slopes, which tells you how far this piece has turned. A turn isn't a strain.", mistake: "moved-not-strained", work: ["½ (0.004 − 0.002) = 0.001"] },
        { value: 0.002, why: "That's just the lean of the vertical lines. The horizontal lines tilt too, by 0.004.", mistake: "one-part-only", work: ["∂u_x/∂y = 0.002"] },
        { value: 0.004, why: "That's just the tilt of the horizontal lines. The vertical lines lean too, by 0.002.", mistake: "one-part-only", work: ["∂u_y/∂x = 0.004"] },
      ],
      solution: ["First read off the two slopes. The motion to the right grows by 0.002 for each step up, so ∂u_x/∂y = 0.002. The upward motion grows by 0.004 for each step to the right, so ∂u_y/∂x = 0.004.", "The vertical lines lean to the right and the level ones tilt up toward them, so the corner closes by both together, 0.006.", "The table holds half of that sum: e_xy = 0.003."],
      sense: "It's between the two slopes, as an average has to be. And since the slopes aren't equal, the piece has also turned a little.",
    },
    // A copper crystal has C_xxxx = 168, C_xxyy = 121 and C_xyxy = 75.
    le0c9y: {
      idea: "stiffness-table", level: 1,
      typed: [
        { value: 47, why: "That's twice what you want. The difference is 2 C_xyxy.", mistake: "stopped-early", work: ["168 − 121 = 47"] },
        { value: 75, why: "That's what copper really has. The question asks what it would have to be if all directions were equal.", mistake: "wrong-entry", work: ["C_xyxy = 75"] },
        { value: 121, why: "C_xyxy and C_xxyy are equal for simple springs between pairs of atoms, as in salt. That's a different condition, and it has nothing to do with directions.", mistake: "special-as-rule", work: ["C_xyxy = C_xxyy = 121"] },
        { value: 144.5, why: "It's the difference, not the sum. One edge is stretched and the other is squeezed.", mistake: "sign-turned", work: ["(168 + 121) / 2 = 144.5"] },
      ],
      solution: ["Stretch the crystal by e along x and squeeze it by e along y. Along the edges the pull is (168 − 121) e = 47 e.", "Seen at 45 degrees it's a pure shear, with corners that change by 2 e. There the stress is C_xyxy × 2 e.", "If all directions are equal, the two agree: C_xyxy = 47/2 = 23.5 GPa."],
      sense: "The real value is 75, so copper is about three times as stiff against this shear as it would be if all directions were alike.",
    },
    // In many rocks λ and μ are about equal. What is Poisson's ratio of such a rock?
    "1kggdrs": {
      idea: "stiffness-table", level: 1,
      typed: [
        { value: 0.5, why: "The 2 in the denominator is missing. A rod gets thinner in two directions, and σ is for just one of them.", mistake: "stopped-early", work: ["λ/(λ + μ) = μ/(2 μ) = 0.5"] },
        { value: 1, why: "You divided λ by μ, which tells you how they compare. σ is λ divided by 2 (λ + μ).", mistake: "stopped-early", work: ["λ/μ = 1"] },
        { value: 0.3, why: "0.3 is the σ of steel, where λ is one and a half times μ. In this rock they're equal.", mistake: "special-as-rule", work: ["σ = 0.3, as for steel"] },
        { value: 1 / 3, why: "You used 2 λ + μ in the denominator. The 2 multiplies both of them.", mistake: "one-part-only", work: ["λ/(2 λ + μ) = 1/3"] },
      ],
      solution: ["The sides of a pulled rod are free, and that gives us σ = λ/(2 (λ + μ)).", "Since λ = μ, put μ in place of λ: μ/(2 (μ + μ)) = μ/(4 μ).", "μ cancels, and σ = ¼. It doesn't matter how stiff the rock is, only that the two are equal."],
      sense: "It's between 0 and ½, a little below the metals, and many rocks really do have about this value.",
    },
    // Why can sideways waves run through rock but not through water?
    "1f5rtis": {
      idea: "shakes-tell", level: 1, options: [{ mistake: "dense-decides", work: ["Rock is denser than water, and it carries the wave. So it must be the density."] }, null, { mistake: "waves-mixed", work: ["The waves I know in water are on the sea, and they're at the surface."] }],
      solution: ["In a sideways wave, one layer slides and has to pull the next one along.", "Rock springs back when it's sheared, so each layer pulls on the next, and the wave travels on.", "In water the layers slip past each other and nothing pulls them back, so μ = 0. Then the speed √(μ/ρ) is zero, and there's no such wave."],
      sense: "Squeezes travel through both, because water does resist being squeezed. That's how whales hear each other.",
    },
    // In some rock, squeeze waves go 6 km/s and shakes 3 km/s. The earthquake was 90 km away.
    "3r8uj3": {
      idea: "two-waves", level: 1,
      typed: [
        { value: 30, why: "That's how long the shake takes to get there. But the squeeze only arrives after 15 seconds, and that's when the wait begins.", mistake: "stopped-early", work: ["90 / 3 = 30 s"] },
        { value: 45, why: "You added the two times. But both waves travel at the same time, so take the difference.", mistake: "sign-turned", work: ["30 + 15 = 45 s"] },
        { value: 10, why: "You added the speeds. Each wave travels by itself, so each has its own time.", mistake: "special-as-rule", work: ["90 / (6 + 3) = 10 s"] },
      ],
      solution: ["The squeeze needs 90/6 = 15 s.", "The shake needs 90/3 = 30 s.", "Both started together, so the shake arrives 30 − 15 = 15 s later."],
      sense: "Each kilometer adds 1/3 − 1/6 = 1/6 of a second, and 90 of them make 15 s.",
    },
    // How do we know that part of the Earth's core is liquid?
    x9qzvi: {
      idea: "shakes-tell", level: 1, options: [{ mistake: "must-be-seen", work: ["Molten rock comes out of volcanoes, so it has to come from the liquid core."] }, { mistake: "must-be-seen", work: ["To know what's down there, someone has to go and look."] }, null],
      solution: ["Every large earthquake sends squeezes and sideways waves through the Earth, and stations all over the world record them.", "Farther than about 11,500 km away the direct sideways waves are missing, while squeezes still come through the middle.", "Sideways waves can't travel through a liquid. So there's something liquid in the way."],
      sense: "The edge of this shadow even tells us the size of the core, which begins 2,900 km down.",
    },
    // A scratch in a glass pane is 1.6 micrometers deep, and its tip has a radius of 1 nanometer.
    v9246o: {
      idea: "stress-crowds", level: 1,
      typed: [
        { value: 40, why: "That's just the root. The rule has a 2 in front of it.", mistake: "stopped-early", work: ["√1,600 = 40"] },
        { value: 2.53, why: "You divided 1.6 by 1, but one is in micrometers and the other in nanometers. 1.6 micrometers is 1,600 nanometers.", mistake: "small-units", work: ["2 × √(1.6/1) = 2.53"] },
        { value: 3200, why: "The root is missing. The stress only grows with the root of a/r.", mistake: "grows-evenly", work: ["2 × 1,600 = 3,200"] },
        { value: 1, why: "The scratch does take away hardly any glass. But the pull it cuts off crowds at its tip.", mistake: "too-small", work: ["The pane is almost whole, so nothing changes"] },
      ],
      solution: ["Put both lengths in the same unit: 1.6 micrometers = 1,600 nanometers.", "a/r = 1,600/1 = 1,600. The depth is 1,600 times the radius of the tip.", "√1,600 = 40, and 2 × 40 = 80."],
      sense: "So a pull of 90 N on each square millimeter makes more than 7,000 at the tip, and there the bonds give way. That's about what real panes hold.",
    },
    // You press a dent into a foam mattress and take your hand away. The dent fills up over half a minute.
    "575m1n": {
      idea: "what-comes-back", level: 1, options: [null, { mistake: "kinds-of-giving", work: ["It moves slowly, like syrup, so it flows."] }, { mistake: "kinds-of-giving", work: ["It didn't jump back right away, so something has slipped."] }],
      solution: ["Does it come back in the end? Yes, the dent fills up completely, so nothing has slipped or flowed for good.", "When does it come back? Not right away, but over half a minute, so something holds the spring back.", "So it's a spring with a delay, like a spring sitting in honey."],
      sense: "The time tells you how sticky the honey is compared with how stiff the spring is. It's about η/μ.",
    },
    // Imagine a crystal with springs along the cube edges only, and no diagonals.
    "1olilfi": {
      idea: "which-springs", level: 1, options: [{ mistake: "strong-spring-wins", work: ["The edge springs are the strongest, so they do most of the work."] }, null, { mistake: "one-part-only", work: ["I push at the top, so the top has to bear it."] }],
      solution: ["Look at one little cube while the top slides. The upright edges lean, and the level ones just move along.", "None of them gets longer or shorter, except for a tiny bit that goes with the square of the angle. And a spring that keeps its length doesn't pull.", "So nothing pushes back. The whole crystal leans over, layer by layer."],
      sense: "Put k₂ = 0 into C_xyxy = k₂/a, and you get zero too.",
    },
    // How stiff is one atomic spring? k₁ = a (C_xxxx − 2 C_xxyy).
    "96l6aa": {
      idea: "springs-to-stiffness", level: 2,
      typed: [
        { value: 13.72, why: "You left out the diagonal springs. They do part of the work, 2 C_xxyy.", mistake: "one-part-only", work: ["2.8 × 10⁻¹⁰ × 4.9 × 10¹⁰ = 13.7 N/m"] },
        { value: 10.22, why: "You subtracted C_xxyy once. The formula has it twice.", mistake: "one-part-only", work: ["4.9 − 1.25 = 3.65", "2.8 × 10⁻¹⁰ × 3.65 × 10¹⁰ = 10.2 N/m"] },
        { value: 3.5, why: "That's the diagonal spring, k₂ = a C_xxyy. The question asks for the edge spring.", mistake: "wrong-entry", work: ["2.8 × 10⁻¹⁰ × 1.25 × 10¹⁰ = 3.5 N/m"] },
        { value: 8.57e19, why: "You divided by a. The stiffness is the spring divided by a, so you have to multiply to get the spring back.", mistake: "upside-down", work: ["2.4 × 10¹⁰ / (2.8 × 10⁻¹⁰) = 8.57 × 10¹⁹"] },
      ],
      solution: ["C_xxxx has both kinds of springs in it: (k₁ + 2 k₂)/a. The diagonals alone give C_xxyy = k₂/a.", "So subtract 2 C_xxyy, and only k₁/a is left: 4.9 − 2 × 1.25 = 2.4, times 10¹⁰ N/m².", "Multiply by a: 2.8 × 10⁻¹⁰ × 2.4 × 10¹⁰ = 6.72 N/m. The powers of ten cancel."],
      sense: "The unit comes out right: m × N/m² = N/m. And it's about twice the diagonal spring, 3.5 N/m, as you'd expect for the nearest neighbors.",
    },
    // Now put in the numbers for salt: e² = 2.31 × 10⁻²⁸ J·m and a = 2.82 × 10⁻¹⁰ m.
    "1nwk2k6": {
      idea: "springs-to-stiffness", level: 2,
      typed: [
        { value: 36.5, why: "You left out the 0.348. It's the sum over all the ions.", mistake: "stopped-early", work: ["2.31 × 10⁻²⁸ / (6.32 × 10⁻³⁹) = 3.65 × 10¹⁰"] },
        { value: 127, why: "A power of ten got lost in a⁴. 2.82⁴ is 63.2, so a⁴ is 63.2 × 10⁻⁴⁰, or 6.32 × 10⁻³⁹.", mistake: "small-units", work: ["0.348 × 2.31 × 10⁻²⁸ / (6.32 × 10⁻⁴⁰) = 1.27 × 10¹¹"] },
        { value: 0.0127, why: "You divided by 10¹² instead of 10⁹ at the end. 1 GPa is 10⁹ N/m².", mistake: "small-units", work: ["1.27 × 10¹⁰ N/m² = 0.0127 × 10¹² N/m²"] },
      ],
      solution: ["a² = (2.82 × 10⁻¹⁰)² = 7.95 × 10⁻²⁰ m².", "a⁴ is the square of that: 6.32 × 10⁻³⁹ m⁴.", "0.348 × 2.31 × 10⁻²⁸ = 8.04 × 10⁻²⁹.", "Divided by a⁴, that's 8.04 × 10⁻²⁹ / (6.32 × 10⁻³⁹) = 1.27 × 10¹⁰ N/m², or 12.7 GPa."],
      sense: "Joules times meters, divided by meters to the fourth, is joules per cubic meter. That's the same as newtons per square meter, as a stiffness has to be.",
    },
    // You measure a new cube crystal and find C_xxyy = 100 and C_xyxy = 40.
    "1qszzom": {
      idea: "which-springs", level: 2, options: [{ mistake: "special-as-rule", work: ["For salt the two are equal, so they have to be equal here."] }, { mistake: "special-as-rule", work: ["It doesn't follow the rule for springs, so there are no springs."] }, null],
      solution: ["When forces act straight between pairs of atoms, the same diagonal springs are behind both numbers, so they come out equal.", "Here they're far apart, so the forces in this crystal can't be that simple.", "What makes C_xxyy larger? Something that resists a change of volume but not a shear, and that's what the free electrons of a metal do."],
      sense: "Copper has 121 and 75, gold 163 and 42. This crystal would fit right in with them.",
    },
  },
};
