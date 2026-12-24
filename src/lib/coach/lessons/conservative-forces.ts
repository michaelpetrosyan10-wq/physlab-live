/** The coach for "Forces that pay you back". Like the lesson it takes g = 10 m/s², and says so in every question. */
import type { Random } from "../random";
import { area, fromCases, moving, slope, solve } from "../tools";
import type { Idea, LessonCoach, Level, Made, Mistake } from "../types";
import { an, capital, CHARGE, ELECTRON, num, PEOPLE, plus, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "route-must-matter", habit: "everyday", name: "The route must matter",
    thinking: "A long road, a steep road and a track full of loops all feel different to your legs, so it seems that the road itself must change the price. For friction, and for tired muscles, it even does.",
    why: [
      "Lean a ruler on a book and pull a toy car up, once on a short steep ruler and once on a long gentle one. Steep takes a strong pull over a short way, gentle takes a weak pull over a long way. Multiply, and both times you get the weight times the height of the book.",
      "Suppose one road up a hill really cost 10 J less than the other. Go up by the cheap one, roll down by the other, and you win 10 J on every lap. Such a machine would run a lamp for ever without fuel. Nobody has ever seen one.",
    ],
    fix: "For gravity and for springs write down only two things: where it starts and where it ends. Cross out the length and the shape of the road.",
    always: "Gravity asks only how high, never which way.",
  },
  {
    id: "mass-is-weight", habit: "names", name: "Took kilograms for the weight",
    thinking: "The question gives kilograms, and in daily life a thing weighs so many kilograms. So the number went in as it was.",
    why: [
      "Hang a 1 kg bag of sugar on your finger. It pulls down with about 10 N. A 50 kg crate pulls with 500 N. The kilograms say how much stuff there is, the newtons say how hard the Earth pulls on it.",
      "Work is force times distance, so it needs the newtons. Kilograms times meters are not joules, and the result is off by a factor of 10.",
    ],
    fix: "For everything that has to do with height, turn the mass into a weight first: m × g. In the energy of motion, ½ m v², the kilograms stay as they are.",
    always: "Height needs newtons: multiply the kilograms by g first.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is true, and you need it on the way. After a few steps of real work it feels like the end.",
    why: [
      "Say the unit out loud. 1,000 J is a price, 100 N is a push, 20 m/s is a speed. If the question wants a speed and you hold joules, the last step is still missing.",
      "The square v² is a favorite place to stop. A car with v² = 400 does not go at 400 m/s, which would be faster than sound. It goes at 20.",
    ],
    fix: "Write down first what is asked, with its unit. Stop only when your number has that unit and means that thing.",
    always: "Check that your number has the unit that was asked for.",
  },
  {
    id: "left-out", habit: "part", name: "Counted only one part",
    thinking: "One piece of the story stands out, and you worked with that one. The other piece is easy to miss: the way back, the weight, a second body, or what was already there at the start.",
    why: [
      "Energy is bookkeeping. You cannot tell what is left in your purse from the one thing you bought, if you also had change in your coat and a friend paid you back.",
      "Try it with a ball that rolls into a hollow. If only the depth of the hollow counted, a ball that was kicked hard and one that was only let go would come out equally fast below. They do not.",
    ],
    fix: "Make two columns, before and after. Write into each one everything that has energy or pulls, and only then calculate.",
    always: "List everything at the start and at the end before you add.",
  },
  {
    id: "lost-sign", habit: "direction", name: "Lost which way it counts",
    thinking: "The size is right, and the sign or the direction turned around. It happens quickly, because 30 J given and 30 J taken look the same on paper.",
    why: [
      "Walk up one flight of stairs and down again. If both counted as plus, you would now be two floors up. You are back where you began, so one of them has to count as minus.",
      "With forces it is the same. A ball on a slope rolls down, never up. So the push points to where the stored energy gets less. If your arrow points uphill, the ball would climb by itself.",
    ],
    fix: "Ask for each part: does it help the motion, or work against it? Does U rise that way, or fall? Then write the sign in front.",
    always: "Give every part its sign before you add. Pushes point downhill.",
  },
  {
    id: "friction-like-gravity", habit: "limits", name: "Carried gravity's rule too far",
    thinking: "Gravity has handy rules: only the start and the finish count, a round trip costs nothing, and nothing pulls inside a hollow ball. You carried such a rule over to a force for which it was not made, most often friction.",
    why: [
      "Rub your hands together, back and forth. The way back does not cool them. They get warmer on the way out and warmer on the way home. When you turn around, gravity turns from a brake into a help. Friction never helps.",
      "Every rule has a reason, and it ends where the reason ends. A round trip is free because gravity at one place is the same whichever way you go. Friction at one spot points west when you go east, and east when you go west.",
    ],
    fix: "Sort the forces first. For gravity, springs and charges take the start and the end. For friction measure the whole way that is rubbed. For any other force, go through the reason for the rule again.",
    always: "Friction asks how far, and every meter is a loss.",
  },
  {
    id: "grows-evenly", habit: "scaling", name: "Let it grow evenly",
    thinking: "Twice as much of one thing, twice as much of the other. For prices in a shop that works, so the square, the root or the 1/r in the formula was easy to pass over.",
    why: [
      "Press a spring together by 1 cm, then by another. For the second centimeter you push harder all the way. So two centimeters cost not twice but four times as much as one. The stored energy goes with the square.",
      "Far from the Earth it is the other way around. Each new kilometer costs less than the one before, because the pull gets weaker. Even a climb without end has a finite price.",
    ],
    fix: "Look how the thing stands in the formula: squared, under a root, or below the line as 1/r. Then double it and see what comes out.",
    always: "Double one number and ask what the formula does with it.",
  },
  {
    id: "value-not-slope", habit: "change", name: "Took the height for the steepness",
    thinking: "Where there is much stored energy, there seems to be a strong push, and where there is little, a weak one. How much there is feels like how hard it acts.",
    why: [
      "Stand on a wide plain 2,000 m up. Nothing pulls you to any side. Now stand on a steep roof only 5 m up, and you slide. The push comes from the steepness, not from the height.",
      "The height itself has no fixed meaning. Count from the sea instead of the floor, and every U grows by the same amount. No ball rolls faster because of that.",
    ],
    fix: "Take two places close together. Subtract the two values of U and divide by the step between them. That is the size of the force.",
    always: "Not how high, but how steep.",
  },
  {
    id: "zero-is-nothing", habit: "names", name: "Took zero for nothing there",
    thinking: "The number is zero, or even below zero, so it seems that there is nothing at all: no energy, no pull, no field. An empty purse really is empty.",
    why: [
      "Zero degrees on a thermometer does not mean that there is no warmth. Somebody chose where to begin counting. With potential energy it is the same: the floor, the table or the sea can be zero, and a stone falls alike in all three cases.",
      "And zero can be the sum of strong things. In a tug of war between equal teams the rope stands still. Nobody would say that nobody pulls.",
    ],
    fix: "Ask what kind of zero it is: a place where someone began to count, or a sum in which large parts cancel.",
    always: "Zero may be a chosen start, or a sum that cancels.",
  },
  {
    id: "plain-adding", habit: "adding", name: "Added what does not add up",
    thinking: "There were two parts, so you put them together by plain adding or subtracting, as you would with two prices. For energies and for potentials that is right, because they are plain numbers.",
    why: [
      "Walk 3 m east and then 4 m north. You are 5 m from the start, not 7. Arrows that point in different directions do not add up like prices, and a slope along x and a slope along y are two such arrows.",
      "Speeds do not add up here either. A cart at 3 m/s rolls down a slope that would bring it from rest to 4 m/s. The energies go as 9 and 16, together 25, so it leaves at 5 m/s. It is not 7.",
    ],
    fix: "Ask what really adds. Energies and potentials do, as plain numbers. Forces add as arrows, and speeds only through their squares.",
    always: "Add the energies, never the speeds. Add forces as arrows.",
  },
  {
    id: "force-for-energy", habit: "names", name: "Mixed up the pull and the price",
    thinking: "How hard it pulls, what the whole way costs, and the same counted for one kilogram or one coulomb nearly always go up together. Their formulas look alike too: k x and ½ k x², or G M / r² and G M / r. It takes only a small slip to take one for another.",
    why: [
      "The pull says how hard it is right now. The price says what the whole way costs. A spring with k = 400 N/m pulls with nothing at the start and with 40 N at 0.1 m. Nobody had to give 40 N all the way, so the price is only ½ × 40 × 0.1 = 2 J.",
      "Near a planet, look at the power of r. Go twice as far out, and the pull is a quarter. The depth of the energy valley is still a half.",
    ],
    fix: "Say the unit of what is asked. Newtons mean the pull: k x, or G M m / r². Joules mean the price: ½ k x², or −G M m / r. Newtons per kilogram and volts are only the share of one kilogram or one coulomb.",
    always: "Say the unit first: newtons for the pull, joules for the price.",
  },
  {
    id: "wrong-share", habit: "direction", name: "Took the wrong share of a slant",
    thinking: "You saw that something is slanted and that only a part of it counts. But the part you took belongs to the other side of the triangle, or it was the whole slant.",
    why: [
      "Hold a stick at a slant right under a ceiling lamp. The shadow shows its part along the floor. Lay the stick nearly flat, and the shadow is about as long as the stick. Stand it up, and the shadow shrinks to a dot.",
      "Try such an extreme in your formula. If you are straight to the right of a planet, all of its pull lies along x. If a pendulum hangs straight down, its height above the lowest point is zero.",
    ],
    fix: "Draw the triangle and mark the side that is asked. That side goes on top, and the long side below.",
    always: "Mark the side that is asked, then test an extreme case.",
  },
  {
    id: "upside-down", habit: "sums", name: "Put the pieces together the wrong way",
    thinking: "You had the right pieces and the right idea. One of them went in the wrong way: divided instead of multiplied, or a ½ lost or counted twice.",
    why: [
      "Make one number huge and see what your formula says. A ramp a hundred times as long must make the push tiny. If yours makes it huge, it is upside down.",
      "The ½ is easy to lose, so remember where it comes from. The push of a spring begins at zero and ends at k x, so on average it is half of that. And a speed that grows evenly from zero is on average half of its end.",
    ],
    fix: "Write the formula in letters, put each number under its letter, and calculate only then.",
    always: "Letters first, then numbers, then one extreme case.",
  },
  {
    id: "any-force-will-do", habit: "limits", name: "Gave every force a potential",
    thinking: "At every spot there is a definite push, or at least you know how large it is. So it seems that every spot should also have a definite stored energy.",
    why: [
      "Go once around a closed loop and count. If the force has given you 5 J by the time you are back, the starting spot would need the number U, and also U less 5 J, and after the next lap U less 10 J. One spot cannot have many numbers.",
      "Think of a ring road where the wind is always at your back. You gain all the way around. But no hill in the world goes downhill all the way around.",
    ],
    fix: "Take the force around a closed loop in your mind. Only if every loop gives zero may you write down a U.",
    always: "First the round trip, then the potential energy.",
  },
  {
    id: "gone-for-good", habit: "everyday", name: "Thought the energy had vanished",
    thinking: "The motion gets less, and nothing else seems to get more. What one can no longer see or use looks as if it were gone.",
    why: [
      "Bend a paper clip quickly back and forth ten times and touch the bend to your lip. It is warm. The work of your fingers is in there.",
      "Each time energy seemed to be missing, it was found in the end: as heat, in light, in the motion of atoms or of stars, or on its way through space.",
    ],
    fix: "Ask who else moves now: the atoms of the floor, the air, the parts inside, or a wave that is under way.",
    always: "If joules are missing, look for who has them now.",
  },
  {
    id: "outside-rule-inside", habit: "limits", name: "Used the outside rule inside",
    thinking: "From outside, a ball pulls as if all its mass sat at the center. That is a famous rule, so the center seems to be the place where the pull comes from, wherever you are.",
    why: [
      "At the center of a hollow ball there is nothing. The pull comes from the pieces of the wall, and from inside they are all around you. Those on the left pull to the left, those on the right to the right.",
      "Look both ways along a thin double cone. Where the wall is twice as far, the cone meets four times as much of it, and each piece pulls a quarter as hard. The two sides cancel, wherever you float.",
    ],
    fix: "Ask first whether you are outside or inside. A round shell pulls as if from its center only on things outside it.",
    always: "Outside, as if from the center. Inside a shell, no pull.",
  },
];

/** g as the lesson takes it. */
const G = 10;
const TAKE = "Take g = 10 m/s².";
/** Whole numbers for the sides of a right triangle. */
const TRIPLES = [[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13], [9, 12, 15], [12, 9, 15], [8, 15, 17], [15, 8, 17], [12, 16, 20], [16, 12, 20], [7, 24, 25], [24, 7, 25]] as const;
/** The push that lets a thing glide up a ramp without getting faster, found from the arrows: weight, push of the ramp at a right angle, and push along it. */
const steadyPush = (m: number, h: number, L: number) => {
  const up = h / L, on = Math.sqrt(1 - up * up), ramp = m * G * on;
  return solve((P) => ((P * on - ramp * up) / m) * on + ((P * up + ramp * on) / m - G) * up, 0, m * G);
};
/** A number inside a product: in brackets when it is below zero. */
const inside = (n: number) => (n < 0 ? `(${num(n)})` : num(n));
/** Slants from the upright line, in degrees, with their cosines, the gentle ones first. */
const SLANTS = [[30, 0.866], [37, 0.8], [45, 0.707], [53, 0.6], [60, 0.5], [66, 0.4], [73, 0.3], [90, 0]] as const;
/** The number in front of a letter: nothing for 1, as one writes it. */
const co = (n: number) => (n === 1 ? "" : `${num(n)} `);
/** Slides down a smooth track of length L in small steps, steep at first and gentler later, and tells the speed at the end. */
const slide = (h: number, L: number, v0 = 0) => {
  const steep = (1.3 * h) / L, gentle = (0.7 * h) / L;
  return moving({ vx: v0 }, (b) => [G * (b.x < L / 2 ? steep : gentle), 0], (b) => b.x >= L, L / Math.max(v0, Math.sqrt(2 * G * h)) / 3000).vx;
};

/** Ramps, hills and roads far out: only the two ends count. */
const makeEnds = (r: Random, level: Level): Made | null => {
  const who = r.pick(PEOPLE);
  if (level === 1) {
    if (r.chance(0.6)) {
      const [thing, masses, place] = r.pick([["crate", [20, 30, 40, 50, 60, 80], "onto a truck"], ["barrel", [40, 50, 60, 80, 100], "onto a truck"], ["refrigerator", [60, 70, 80, 90], "into a van"], ["motorbike", [120, 150, 180, 200], "into a van"], ["piano", [200, 250, 300], "onto a stage"], ["boat", [100, 150, 200, 300], "onto the bank"], ["cart of bricks", [80, 100, 120, 150], "onto a wall"]] as const);
      const m = r.pick(masses), h = r.pick([0.5, 0.6, 0.8, 1, 1.2, 1.5]), times = r.pick([3, 4, 5, 6, 8, 10]), L = round(h * times, 4), weight = m * G, push = weight / times;
      return {
        question: `${who} wants to bring ${an(m)} kg ${thing} ${num(h)} m up ${place}, over a ramp ${num(L)} m long. Small wheels take away the friction. ${TAKE} What push along the ramp is enough?`,
        right: { value: push, why: `The work is ${num(weight)} × ${num(h)} = ${num(weight * h)} J on any road. Spread over ${num(L)} m that is ${num(push)} N.` },
        wrong: [
          { value: weight, why: `${num(weight)} N is the weight. That is what it takes to lift the ${thing} straight up. The ramp carries most of it.`, mistake: "stopped-early", work: [`${m} × 10 = ${num(weight)} N`] },
          { value: weight * h, why: `${num(weight * h)} is the work in joules. The question asks for a push, so spread the work over the length of the ramp.`, mistake: "stopped-early", work: [`${num(weight)} × ${num(h)} = ${num(weight * h)}`] },
          { value: (m * h) / L, why: `The ${m} kg went in as if they were newtons.`, mistake: "mass-is-weight", work: [`${m} × ${num(h)} / ${num(L)} = ${num((m * h) / L)}`] },
          { value: (weight * L) / h, why: "The fraction is upside down. A longer ramp must make the push smaller.", mistake: "upside-down", work: [`${num(weight)} × ${num(L)} / ${num(h)} = ${num((weight * L) / h)} N`] },
        ],
        typed: { unit: "N", hint: "How much work does the climb cost, whatever the road? Then spread it over the length of the ramp." },
        solution: [`The weight is ${m} × 10 = ${num(weight)} N, and it has to go up by ${num(h)} m. That costs ${num(weight)} × ${num(h)} = ${num(weight * h)} J on every smooth road.`, `Along the ramp the same work is spread over ${num(L)} m: push × ${num(L)} = ${num(weight * h)}.`, `So the push is ${num(weight * h)} / ${num(L)} = ${num(push)} N.`],
        sense: `The ramp is ${times} times as long as it is high, so the push is ${an(["", "", "", "third", "quarter", "fifth", "sixth", "", "eighth", "", "tenth"][times])} of the weight. Easier, but not cheaper.`,
        proof: () => steadyPush(m, h, L),
      };
    }
    const [thing, masses] = r.pick([["cart", [10, 20, 30, 40]], ["bicycle", [12, 15, 18]], ["loaded sled", [15, 25, 35]], ["wheelbarrow", [20, 30, 50]]] as const), m = r.pick(masses), H = r.pick([15, 20, 25, 30, 40, 50]), short = H * r.pick([2, 3, 4]), long = H * r.pick([5, 8, 10, 12, 20]), asked = r.pick(["long", "short"] as const), L = asked === "long" ? long : short, work = m * G * H;
    return {
      question: `Two smooth paths lead up a hill ${H} m high. One is ${short} m long and steep, the other ${long} m long and gentle. ${who} pulls ${an(m)} kg ${thing} up the ${asked === "long" ? "gentle" : "steep"} one, without friction. ${TAKE} How much work does that take?`,
      right: { value: work, why: `Weight times height: ${num(m * G)} × ${H} = ${num(work)} J. The other path costs just as much.` },
      wrong: [
        { value: m * G * L, why: `You multiplied by the length of the path. But along the path only a small part of the weight pulls back, not all of it.`, mistake: "route-must-matter", work: [`${num(m * G)} × ${L} = ${num(m * G * L)} J`] },
        { value: m * H, why: `The ${m} kg went in as if they were newtons.`, mistake: "mass-is-weight", work: [`${m} × ${H} = ${num(m * H)}`] },
        { value: work / L, why: "That is the pull in newtons along this path. The question asks for the work.", mistake: "force-for-energy", work: [`${num(m * G)} × ${H} / ${L} = ${num(work / L)} N`] },
      ],
      typed: { unit: "J", hint: "The two paths end at the same height. Does the price depend on anything else?" },
      solution: [`The weight of the ${thing} is ${m} × 10 = ${num(m * G)} N.`, `Along this path the pull is only ${num(m * G)} × ${H} / ${L} = ${num(work / L)} N, but it acts over ${L} m.`, `So the length cancels, and the work is weight times height: ${num(m * G)} × ${H} = ${num(work)} J.`],
      sense: `On the ${asked === "long" ? "steep path the pull would be stronger and the way shorter" : "gentle path the pull would be weaker and the way longer"}, with the same ${num(work)} J.`,
      proof: () => area((s) => m * G * slope((q) => H * (q / L) ** 2, s), 0, L),
    };
  }
  if (level === 2) {
    if (r.chance(0.65)) {
      const [story, thing, m] = r.pick([["hikes with", "backpack", r.pick([8, 10, 12, 15])], ["rides", "mountain bike", r.pick([12, 14, 15])], ["leads", "goat", r.pick([40, 50, 60])], ["carries", "tent", r.pick([3, 4, 5])]] as const);
      const a = 10 * r.int(40, 90), c = a + 10 * r.int(12, 50), b = c + 10 * r.int(10, 60), way = r.pick([6, 7, 9, 11, 14]), w = m * G, E = w * (c - a);
      return {
        question: `${who} ${story} ${an(m)} kg ${thing} from a village at ${num(a)} m over a pass at ${num(b)} m to a hut at ${num(c)} m. The trail is ${way} km long. ${TAKE} How much more potential energy does the ${thing} have at the hut than in the village?`,
        right: { value: E, why: `Only the two ends count: ${num(c)} − ${num(a)} = ${num(c - a)} m, and ${num(w)} × ${num(c - a)} = ${num(E)} J.` },
        wrong: [
          { value: w * (b - a), why: `You counted the climb to the pass. On the way down to the hut gravity gave some of that back.`, mistake: "left-out", work: [`${num(b)} − ${num(a)} = ${num(b - a)} m`, `${num(w)} × ${num(b - a)} = ${num(w * (b - a))} J`] },
          { value: w * (b - a + b - c), why: "You added the way down as if it cost something as well. Down pays back, so it counts as minus.", mistake: "lost-sign", work: [`${num(b - a)} + ${num(b - c)} = ${num(2 * b - a - c)} m`, `${num(w)} × ${num(2 * b - a - c)} = ${num(w * (2 * b - a - c))} J`] },
          { value: m * (c - a), why: `The ${m} kg went in as if they were newtons.`, mistake: "mass-is-weight", work: [`${m} × ${num(c - a)} = ${num(m * (c - a))}`] },
          { value: w * way * 1000, why: `You used the length of the trail. Level stretches cost nothing, and only a part of the weight pulls along a slope.`, mistake: "route-must-matter", work: [`${num(w)} × ${num(way * 1000)} = ${num(w * way * 1000)} J`] },
        ],
        typed: { unit: "J", hint: "Two of the three heights matter. Which two?" },
        solution: [`Up to the pass it costs ${num(w)} × ${num(b - a)} = ${num(w * (b - a))} J.`, `Down to the hut gravity gives back ${num(w)} × ${num(b - c)} = ${num(w * (b - c))} J.`, `${num(w * (b - a))} − ${num(w * (b - c))} = ${num(E)} J.`, `It is shorter to look at the two ends only: ${num(c - a)} m higher, and ${num(w)} × ${num(c - a)} = ${num(E)} J. The pass and the length of the trail drop out.`],
        sense: "Whoever takes the tunnel under the pass arrives with the very same amount.",
        proof: () => area(() => w, a, b) + area(() => w, b, c),
      };
    }
    const [thing, masses] = r.pick([["safe", [120, 150, 200]], ["washing machine", [60, 70, 80]], ["stone block", [90, 100, 150]], ["generator", [50, 80, 100]]] as const), m = r.pick(masses), h = r.pick([0.6, 0.8, 0.9, 1, 1.2, 1.5]), P = r.pick([100, 120, 150, 200, 240, 250, 300, 400]), L = (m * G * h) / P;
    if (L < 2.2 * h || L > 12) return null;
    return {
      question: `${who} can push with ${P} N and wants to roll ${an(m)} kg ${thing} up a ramp to a platform ${num(h)} m high. The rollers take away the friction. ${TAKE} How long must the ramp be at least?`,
      right: { value: L, why: `The work is ${num(m * G)} × ${num(h)} = ${num(m * G * h)} J. With ${P} N that takes ${num(m * G * h)} / ${P} = ${num(L)} m.` },
      wrong: [
        { value: (m * G) / P, why: `That is how many times as long as it is high the ramp must be. The ${num(h)} m of height are still missing.`, mistake: "stopped-early", work: [`${num(m * G)} / ${P} = ${num((m * G) / P)}`] },
        { value: (m * h) / P, why: `The ${m} kg went in as if they were newtons. The ramp would be shorter than it is high.`, mistake: "mass-is-weight", work: [`${m} × ${num(h)} / ${P} = ${num((m * h) / P)} m`] },
        { value: (m * G * h) / P / 2, why: "There is no ½ here. The push is the same all the way, it does not grow from zero.", mistake: "upside-down", work: [`½ × ${num(m * G * h)} / ${P} = ${num((m * G * h) / P / 2)} m`] },
      ],
      typed: { unit: "m", hint: "Push times length must be as much as weight times height." },
      solution: [`Whatever the ramp, the work is weight times height: ${num(m * G)} × ${num(h)} = ${num(m * G * h)} J.`, `${who} gives ${P} J on every meter, because a push of ${P} N over 1 m is ${P} J.`, `So the ramp must have ${num(m * G * h)} / ${P} = ${num(L)} m.`],
      sense: `The weight is ${num((m * G) / P)} times the push, so the ramp must be ${num((m * G) / P)} times as long as it is high.`,
      proof: () => solve((q) => steadyPush(m, h, q) - P, h * 1.001, 100),
    };
  }
  if (r.chance(0.55)) {
    const [planet, K, unit] = r.pick([["the Earth", 60, "Earth radii"], ["Mars", 12, "Mars radii"], ["the Moon", 3, "Moon radii"], ["Venus", 54, "Venus radii"]] as const), m = r.pick([10, 20, 50, 100, 200, 500]);
    const [from, to, top] = r.pick([[1, 2, 3], [1, 2, 4], [1, 2, 5], [1, 3, 6], [1, 1.5, 3], [2, 3, 6], [2, 4, 5], [1, 4, 6], [1.5, 2, 3], [1, 5, 10], [2, 5, 10]] as const);
    const price = (a: number, b: number) => m * K * (1 / a - 1 / b), E = price(from, to), up = price(from, top), back = price(to, top);
    return {
      question: `Near ${planet} it costs ${K} × (1/start − 1/end) million joules to bring one kilogram outward, with distances from the center counted in ${unit}. A probe of ${m} kg goes from ${from} out to ${top}, half around, and back in to ${to}. By how much has its potential energy grown?`,
      right: { value: E, why: `Only ${from} and ${to} count: ${K} × (1/${from} − 1/${to}) = ${num(E / m)} for each kilogram, and ${num(E)} for ${m} kg.` },
      wrong: [
        { value: up, why: `That is the price of the climb to ${top}. On the way back in to ${to} gravity pays back ${num(back)}.`, mistake: "left-out", work: [`${K} × (1/${from} − 1/${top}) = ${num(up / m)}`, `${num(up / m)} × ${m} = ${num(up)}`] },
        { value: up + back, why: "You added the way in as if it cost something. It goes along with the pull, so it pays back.", mistake: "lost-sign", work: [`${num(up)} + ${num(back)} = ${num(up + back)}`] },
        { value: m * K * (1 / from ** 2 - 1 / to ** 2), why: "You took 1/r². That belongs to the pull. The price goes with 1/r.", mistake: "force-for-energy", work: [`${K} × (1/${from}² − 1/${to}²) = ${num(K * (1 / from ** 2 - 1 / to ** 2))}`, `times ${m}: ${num(m * K * (1 / from ** 2 - 1 / to ** 2))}`] },
        { value: (m * K * (to - from)) / from ** 2, why: "You let the pull stay as strong as it was at the start. It gets weaker on the way out, so the climb is cheaper than that.", mistake: "grows-evenly", work: [`the same pull over ${num(to - from)} radii: ${num((m * K * (to - from)) / from ** 2)}`] },
      ],
      typed: { unit: "million J", hint: "Out and back in: what of that is left over? Then use the formula with the two distances that count." },
      solution: [`The way out to ${top} costs ${m} × ${K} × (1/${from} − 1/${top}) = ${num(up)} million J.`, "Half around at a fixed distance costs nothing, because each step is sideways to the pull.", `Back in to ${to}, gravity gives back ${m} × ${K} × (1/${to} − 1/${top}) = ${num(back)} million J.`, `${num(up)} − ${num(back)} = ${num(E)} million J.`, `The straight way gives the same at once: ${m} × ${K} × (1/${from} − 1/${to}) = ${num(E)}.`],
      sense: `Even a trip without end would cost only ${num((m * K) / from)} million J from there, so ${num(E)} is a sensible part of it.`,
      proof: () => m * (area((q) => K / (q * q), from, top) + area((q) => K / (q * q), top, to)),
    };
  }
  const m = r.pick([10, 20, 30, 40, 50]), H = r.pick([20, 25, 30, 40, 50]), full = m * G * H, off = r.pick([0.05, 0.1, 0.15, 0.2, 0.25]), claim = round(full * (1 - off), 6), gain = full - claim, P = r.pick([5, 10, 20, 25, 40, 50]), t = gain / P;
  if (t < 10 || !Number.isInteger(claim)) return null;
  return {
    question: `An inventor says: my winding road up this ${H} m hill is so gentle that ${an(m)} kg cart needs only ${num(claim)} J of work to get up, without any friction. Suppose it were true. You pull the cart up on his road and let it roll down the steep side. ${TAKE} For how long could the energy won in one round run a lamp of ${P} watts?`,
    right: { value: t, why: `Rolling down, the cart gives ${num(full)} J. After paying ${num(claim)} J, ${num(gain)} J are won, and ${num(gain)} / ${P} = ${num(t)} s.` },
    wrong: [
      { value: gain, why: `${num(gain)} J is the energy won in one round. The lamp takes ${P} of them in every second.`, mistake: "stopped-early", work: [`${num(full)} − ${num(claim)} = ${num(gain)}`] },
      { value: full / P, why: `You counted all the ${num(full)} J of the way down. But ${num(claim)} J of them have to pay for the next way up.`, mistake: "left-out", work: [`${num(full)} / ${P} = ${num(full / P)} s`] },
      { value: (full + claim) / P, why: "You added the way up. It is a cost, so it has to be taken away.", mistake: "lost-sign", work: [`${num(full)} + ${num(claim)} = ${num(full + claim)} J`, `${num(full + claim)} / ${P} = ${num((full + claim) / P)} s`] },
    ],
    typed: { unit: "s", hint: "What does the way down give? What is left of it after paying for the way up? A watt is one joule each second." },
    solution: [`On the way down gravity gives weight times height: ${num(m * G)} × ${H} = ${num(full)} J.`, `The inventor asks for only ${num(claim)} J to go up. So ${num(full)} − ${num(claim)} = ${num(gain)} J are left after one round, and the cart is back where it was.`, `A lamp of ${P} W takes ${P} J every second: ${num(gain)} / ${P} = ${num(t)} s.`, "Then the next round, and the next: light for ever, and nothing used up. No such machine has ever been found, so the claim must be false. Every smooth road up this hill costs the same."],
    sense: `The true price of every road up is ${num(full)} J, and then nothing at all is won.`,
    proof: () => { let bank = 0; for (let lap = 0; lap < 20; lap++) bank += area(() => m * G, 0, H, 50) - claim; return bank / 20 / P; },
  };
};

/** Closed loops: which forces can have a potential energy at all? */
const makeLoops = fromCases({
  1: [
    (r) => {
      const [story, first, back] = r.pick([["A cable car goes up a mountain and later comes back to the same platform", "up", "down"], ["An empty bucket goes down a well and is wound up again to where it hung before", "down", "up"], ["A drone climbs, circles over a town and lands on the spot where it started", "up", "down"], ["A diver climbs to the 10 m board by the ladder, jumps, and later stands on the floor by the ladder again", "up", "down"]] as const), down = first === "down";
      return {
        question: `${story}. How much work has gravity done over the whole trip?`,
        right: ["None in all", `What gravity ${down ? "gave" : "took"} on the way ${first} it ${down ? "took" : "gave"} back on the way ${back}.`],
        wrong: [[`${down ? "More" : "Less"} than zero, because of the way ${first}`, `That is true for the way ${first} alone. The way ${back} counts as well, with the other sign.`, "left-out"], ["That depends on the road taken", "For gravity each bit of road costs the weight times its own bit of height. In the end the climbs and the drops add up to the same height.", "route-must-matter"]],
        solution: ["Look at the two ends of the trip. It ends at the same height where it began.", `On the way ${first} gravity's work is ${down ? "above" : "below"} zero, on the way ${back} it is just as far ${down ? "below" : "above"} zero.`, "The sum is zero, whatever the road between was like."],
        sense: "If something were left over, one could go around again and again and collect it.",
        because: "The potential energy is one number for each place. It is the same at the end as at the start, so nothing has been paid in all.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), [thing, there, ground] = r.pick([["a sled", "to the gate", "level snow"], ["a heavy trunk", "to the window", "a level floor"], ["a box of tiles", "to the far wall", "level concrete"], ["a plow", "to the end of the field", "level ground"]] as const);
      return {
        question: `${who} drags ${thing} ${there} and back over ${ground}. Which force has taken energy out over the whole round trip?`,
        right: ["Friction, on both ways", "It points against the motion each time, so it takes on the way out and takes again on the way back."],
        wrong: [["None, because it is back where it began", "That is the rule for gravity. Friction turns around with you and takes again on the way home.", "friction-like-gravity"], ["Gravity, because it pulls hard all the time", "On level ground gravity points sideways to the motion, so it does no work at all.", "force-for-energy"]],
        solution: ["Gravity points straight down and the motion is level, so gravity does nothing here.", "Friction always points against the motion. On the way out it takes force times distance.", "On the way back it has turned around too, and it takes the same once more."],
        sense: "What was rubbed is a little warmer after the round trip, and the way back has not cooled it again.",
        because: "The ground and the thing are warmer at the end than before, and that heat must have come from the one who pulled.",
      };
    },
    (r) => {
      const k = r.pick([60, 80, 120, 250, 400]), [a, b, one, two] = r.pick([["the village", "the mountain lake", "the field path", "the forest road"], ["the harbor", "the church", "the stairs", "the winding street"], ["the hut", "the summit", "the ridge", "the valley path"], ["the cellar", "the roof", "the ladder", "the ramp"]] as const);
      return {
        question: `On the way from ${a} to ${b} by ${one}, gravity does −${k} J of work on a stone in your pocket. What does it do on the way from ${b} to ${a} by ${two}?`,
        right: [`+${k} J`, "Turned around, every bit of work changes its sign. And the road does not matter."],
        wrong: [[`−${k} J`, "Now the trip goes the other way. What was up is down, so the sign turns around.", "lost-sign"], ["One cannot say without knowing the second road", "For gravity all roads between the same two places do the same work.", "route-must-matter"]],
        solution: [`By ${two} from ${a} to ${b} gravity would also do −${k} J, because only the two ends count.`, "Walk that road backward. Every step is turned around, so every bit of work changes its sign.", `That makes +${k} J.`],
        sense: "Both trips together make a closed loop, and the sum is zero.",
        because: `U is higher at one of the two places by ${k} J. Going there takes that much, and leaving it gives that much.`,
      };
    },
    (r) => {
      const [thing, high, low, base] = r.pick([["book", "a shelf", "a table", "floor"], ["apple", "a branch", "a bench", "ground"], ["cat", "a wardrobe", "a bed", "floor"], ["flowerpot", "a balcony", "a garage roof", "ground"]] as const);
      return {
        question: `${capital(an(thing))} falls from ${high} onto ${low}. One friend counts potential energy from the ${base}, another from ${low.replace(/^a /, "the ")}. What do they disagree about?`,
        right: ["Only about the numbers for U, not about the drop in U", "Each has added a different fixed number to every U. In the difference it cancels."],
        wrong: [[`About the speed at which the ${thing} arrives`, "The speed comes from the drop in U, and both find the same drop.", "value-not-slope"], [`About the pull on the ${thing}, which is zero where U is zero`, "The pull is the steepness of U. Moving the zero makes nothing steeper or flatter.", "zero-is-nothing"]],
        solution: ["Moving the zero changes every U by the same amount.", "Take the U at the end away from the U at the start, and that amount cancels.", "So both find the same drop, the same speed and the same force. Only the single numbers differ."],
        sense: `Nobody could tell from the falling ${thing} from where somebody counts.`,
        because: "Speeds and pulls can be measured, and a measurement cannot depend on what somebody has decided to call zero.",
      };
    },
  ],
  2: [
    (r) => {
      const a = r.pick([12, 15, 18, 20]), b = a - r.pick([3, 4, 5]);
      return {
        question: `Some force does ${a} J of work on a thing on its way from A to B by one road, and ${b} J by another road. Can one give every place a potential energy for this force?`,
        right: ["No, B would need two different numbers", "The U of a place has to be the price of getting there, and here the price depends on the road."],
        wrong: [[`Yes, one takes the middle, ${num((a + b) / 2)} J`, "Then U would be wrong for both roads. The number is good only if it holds for every road.", "any-force-will-do"], ["Yes, as long as one starts to count at A", "The choice of zero does not help. By one road B would lie lower than by the other, wherever you count from.", "any-force-will-do"]],
        solution: ["U at B should tell how much work it takes to get from A to B.", `By the first road the force does ${a} J, by the second ${b} J. These are two answers for one place.`, `Go out by the first road and home by the second: ${a} − ${b} = ${a - b} J are left over in a closed loop.`, "A potential energy is possible only if every closed loop gives zero."],
        sense: "Gravity passes this test on every hill. Friction and swirling water do not.",
        because: `After one loop the thing would be back at A with ${a - b} J more, so T + U could not have stayed the same.`,
      };
    },
    (r) => {
      const [story, thing] = r.pick([["Warm air rises above a radiator, crosses the ceiling, sinks at the cold window and comes back along the floor. A small balloon drifts around with it, and the air pushes it along all the way", "balloon"], ["Around a tall round tower the wind blows in a ring. A paper bag goes around and around with it, pushed forward all the way", "bag"], ["Fans keep the air in a ring-shaped tunnel moving. A paper plane glides around in it, with the wind always from behind", "plane"], ["A pump keeps water flowing around in a ring-shaped channel. A cork floats a little slower than the water, so it is pushed all the way", "cork"]] as const);
      return {
        question: `${story}. Can this push have a potential energy?`,
        right: ["No, each lap adds energy", `Back at the same spot the ${thing} has gained something. One spot would need a new number after every lap.`],
        wrong: [["Yes, because at each spot the push is known", "Knowing the push at each spot is not enough. The loop has to give zero, and this one does not.", "any-force-will-do"], ["Yes, and it is highest where the push is strongest", "A strong push means a steep U, not a high one. And no U can go downhill all the way around.", "value-not-slope"]],
        solution: [`Follow the ${thing} once around. The push points along its motion all the way.`, "So the work is above zero on every part of the loop, and there is no part that takes it back.", "A closed loop that does not give zero means that there is no potential energy."],
        sense: "The energy comes from whatever keeps the air or the water going, a heater, the Sun or a motor.",
        because: "If there were a U, it would have to fall along the whole ring and yet be back at its old value after one lap.",
      };
    },
    (r) => {
      const f = r.pick([15, 20, 30, 45]), [place, thing] = r.pick([["a gym floor", "mat"], ["a warehouse floor", "crate"], ["a carpet", "chair"], ["a parking lot", "sled"]] as const);
      return {
        question: `On ${place}, friction on a sliding ${thing} is ${f} N at every spot. "Gravity is also the same everywhere, and it has a potential energy," says a friend. "So friction has one too." What is wrong?`,
        right: ["Friction has the same size everywhere, but it turns around when you turn around", "Its arrow depends on which way you slide, so a round trip does not cancel."],
        wrong: [["Nothing, a steady force always has a potential energy", "Only if its direction is steady too. This one points west when you go east, and east when you go west.", "any-force-will-do"], ["Nothing, because on the way back friction returns what it took", "On the way back it points against the motion again. So it takes once more and returns nothing.", "friction-like-gravity"]],
        solution: [`Slide the ${thing} 1 m east: friction points west and does −${f} J.`, `Slide it back: friction now points east and does −${f} J again.`, `The loop gives −${2 * f} J, not zero. For gravity up and down give −, then +, and cancel.`, "So friction has no potential energy."],
        sense: "No floor has ever pushed a crate back home by itself.",
        because: "With a U, the energy would come back when you return. Instead it is found as heat in the floor.",
      };
    },
    (r) => {
      const m = r.pick([2, 3, 5]), d = r.pick([4, 6, 8]), [hole, top] = r.pick([["a well", "the ground"], ["a mine shaft", "the ground"], ["an elevator shaft", "the ground floor"]] as const);
      return {
        question: `Take U = 0 at ${top}. A ${m} kg stone lies at the bottom of ${hole}, ${d} m lower down. What does the U of −${m * 10 * d} J mean? Take g = 10 m/s².`,
        right: [`It takes ${m * 10 * d} J to bring the stone up to ${top}`, "Below zero means a debt: so much has to be paid before the stone is back at zero."],
        wrong: [["The stone pushes upward, because the energy is negative", "The sign of U says nothing about the direction of the pull. The pull goes toward lower U, and that is down.", "lost-sign"], ["Something must be wrong, for energy cannot be below zero", "Energy of motion cannot. Potential energy can, because someone chose where zero is.", "zero-is-nothing"]],
        solution: [`The stone is ${d} m below the place that was called zero.`, `To lift it there takes weight times height: ${m * 10} × ${d} = ${m * 10 * d} J.`, `So its U is that much below zero: −${m * 10 * d} J.`],
        sense: "Count from the bottom instead, and the same stone has U = 0. The lift costs just as much.",
        because: "Let an equal stone fall in from the top. It loses exactly this much U on the way down and has it as motion at the bottom.",
      };
    },
  ],
  3: [
    (r) => {
      const how = r.pick(["falls off with the cube of the distance", "gets stronger the farther out you are", "is the same at every distance", "changes with the distance in some complicated way"]), to = r.pick(["toward", "away from"]);
      return {
        question: `A made-up force always points straight ${to} one fixed center. Its size depends only on the distance from the center and ${how}. Is it conservative?`,
        right: ["Yes: going around costs nothing, and going out and coming back in cancel", "Every road can be cut into steps in or out and steps around. The price of a step in or out depends only on the distance."],
        wrong: [["Yes, like every force that is known at every place", "Yes is right, but not for this reason. The push of swirling water is known at every place too, and it fails the round trip.", "any-force-will-do"], ["No, with such a rule the road would matter", "A detour outward and back in crosses the same distances twice, once each way, and the two cancel. The argument never used 1/r².", "route-must-matter"]],
        solution: ["Replace any road by tiny steps: some straight in or out, some around at a fixed distance.", "Steps around are sideways to the force, so they do no work.", "A step in or out at a certain distance has a fixed price. Whoever goes out through it and comes back in pays it and gets it back.", "So only the two distances at the ends are left over, and the force is conservative."],
        sense: "The push of a spring fixed at one end is of this kind, and so are gravity and the force between two charges.",
        because: "Draw circles around the center and write one number on each. Such a list of prices exists for any rule, because no step along a circle costs anything.",
      };
    },
    (r) => {
      const [story, thing, fast, slow, flow] = r.pick([["The wind blows from west to east, stronger high up than near the ground", "drone", "high up", "low down", "wind"], ["A river flows north, faster in the middle than at the bank", "raft", "in the middle", "along the bank", "stream"], ["Air streams through a wide duct, faster in the middle than at the wall", "balloon on a stick", "in the middle", "along the wall", "stream"]] as const);
      return {
        question: `${story}. The push on a ${thing} depends only on the place and points the same way everywhere. Guide it slowly around a loop: with the ${flow} ${fast}, across, back against the ${flow} ${slow}, and across again. What is the work of the push over the loop?`,
        right: ["Above zero, so it has no potential energy", `It gets a strong push along on the way out and only a weak one against it on the way back.`],
        wrong: [["Zero, because the push points the same way everywhere", "The same direction is not enough. The push would also have to be equally strong on both ways.", "any-force-will-do"], ["Zero, because it ends where it began", "That is so only for forces with a potential energy. Whether this is one of them is just what the loop has to show.", "friction-like-gravity"]],
        solution: [`${capital(fast)} the push is strong and goes along with the motion: a large plus.`, `Across the ${flow} the push is sideways to the motion: nothing.`, `${capital(slow)} the push is weak and goes against the motion: a small minus.`, "Large plus and small minus do not cancel. The loop gives more than zero, so there is no U for this push."],
        sense: "A force can point the same way at every place and still have no potential energy. That surprises most people.",
        because: "With a U, the steepness along the flow would be larger on one side than on the other, so U could not stay level along both of the paths across.",
      };
    },
    (r) => {
      const v = r.pick([2, 3, 5]), what = r.pick(["An electron", "A proton", "A charged drop of oil"]);
      return {
        question: `${what} flies through the field of a magnet. The force on it is always sideways to its motion, and it is ${v} times as strong when it goes ${v} times as fast. What happens to its energy?`,
        right: ["Its energy of motion stays the same, though no simple U can be written", "A sideways force does no work. But one number per place cannot tell a force that depends on the speed."],
        wrong: [["It grows, because a force pulls on it all the time", "Only a force along the motion hands over energy. This one points sideways and neither gives nor takes.", "force-for-energy"], ["It is turned into stored energy of the magnet, U = force × distance", "There is no such U. Two charges at one place with different speeds feel different forces.", "any-force-will-do"]],
        solution: ["Work is the part of the force along the motion, times the distance.", "This force has no part along the motion, so its work is zero and T stays the same.", "It has no potential energy of the simple kind either, because at one place it can have many sizes, one for each speed.", "So there are forces that keep the energy of motion as it is and only bend the path."],
        sense: "This is how magnets keep fast particles in a ring for hours without making them faster or slower.",
        because: "In a steady field the path bends into an even circle. If the energy changed, the circle would get wider or narrower.",
      };
    },
    (r) => {
      const [thing, use] = r.pick([["a plate that lets no gravity through", "above it a stone weighs nothing"], ["a paint that keeps gravity out", "a painted stone weighs nothing"], ["a switch that turns gravity off in a room", "in the room a stone then weighs nothing"]] as const);
      return {
        question: `Someone claims to have found ${thing}, so that ${use}. Using it costs no energy. Why can that not be right?`,
        right: ["Lift the stone where it weighs nothing and let it fall where it has its weight, and energy comes from nothing", "The round trip would give weight times height each time, and nothing would be used up."],
        wrong: [["It could well be right, because the weight would still be known at every spot", "That is not enough. The round trip must give zero, and here it would give something every time.", "any-force-will-do"], ["A stone without weight has no energy at all, so it could not even be lifted", "Without weight it is only easier to lift. It still has its mass, and its weight comes back as soon as it leaves that place.", "zero-is-nothing"]],
        solution: ["Go around a closed loop. Up in the place without weight: no work needed.", "Then to the side, where gravity acts, and down: gravity gives weight times height.", "Back to the start, and around again. Each lap gives energy, and nothing has changed.", "Nature has never offered such a loop, so something in the claim must be false."],
        sense: "If using it cost at least weight times height for each stone, there would be no contradiction. But nobody has found even such a thing.",
        because: "The potential energy of the stone up there would have to be zero by one road and weight times height by another.",
      };
    },
    (r) => {
      const [one, many] = r.pick([["Two clusters of stars pass through each other and part more slowly than they met", "stars inside each cluster"], ["A block slides over a table and comes to rest", "atoms of block and table"], ["Two swarms of space dust, held together by gravity, meet and part more slowly than before", "grains inside each swarm"]] as const);
      return {
        question: `${one}. The forces between the smallest parts are all conservative. Where is the missing energy of motion?`,
        right: [`In the motions of the ${many}`, "The common motion has turned into a wild motion of the parts, each going its own way."],
        wrong: [["It is gone, as always with friction", "Follow every single part, and nothing is lost. It only looks lost if one watches the whole.", "gone-for-good"], ["It never was there, because conservative forces cannot change any speed", "They do change speeds. What stays the same is the sum of all energies, counted over all the parts.", "left-out"]],
        solution: ["Each force between two parts keeps the books exactly, so the sum over all parts stays the same.", "The common motion has become less.", `So the parts must move about more inside: the ${many} have the missing energy.`, "Whether something looks like friction depends on how closely one looks."],
        sense: "With a block on a table one can feel it: the place of rubbing is warm.",
        because: "Film the parts one by one and play the film backward. It breaks no law, so nothing can have been lost on the way.",
      };
    },
  ],
});

/** Smooth tracks, wires and strings: only the height pays. */
const makeHeight = (r: Random, level: Level): Made | null => {
  if (level === 1) {
    const v = r.pick([3, 4, 5, 6, 8, 10, 12, 14, 15, 16, 18, 20, 22, 24, 25, 30]), h = (v * v) / 20;
    if (r.chance(0.65)) {
      const [thing, road] = v < 7 ? r.pick([["A bead", "a bent wire"], ["A toy car", "a toy track with a loop"], ["An ice cube", "a curved glass slide"]] as const) : v < 13 ? r.pick([["A sled", "an icy, winding track"], ["A child", "a wet water slide with three turns"], ["A skateboarder", "a curved ramp"]] as const) : r.pick([["A roller coaster car", "a track with loops and turns"], ["A skier", "a winding icy run"], ["A bobsled", "an ice track with many bends"]] as const);
      const L = round(h * r.pick([2, 2.5, 3, 4, 5, 6, 8]), 3);
      return {
        question: `${thing} starts from rest and follows ${road}, ${num(L)} m long, down to a place ${num(h)} m lower. There is no friction. ${TAKE} What is the speed there?`,
        right: { value: v, why: `Only the drop counts: √(2 × 10 × ${num(h)}) = √${num(v * v)} = ${v} m/s.` },
        wrong: [
          { value: Math.sqrt(20 * L), why: `You used the length of the track. The track only steers. What pays is the drop of ${num(h)} m.`, mistake: "route-must-matter", work: [`√(2 × 10 × ${num(L)}) = ${num(Math.sqrt(20 * L))} m/s`] },
          { value: v * v, why: `${num(v * v)} is v². The root is still missing.`, mistake: "stopped-early", work: [`2 × 10 × ${num(h)} = ${num(v * v)}`] },
          { value: Math.sqrt(10 * h), why: "The 2 got lost. In ½ m v² = m g h it comes from the ½.", mistake: "upside-down", work: [`√(10 × ${num(h)}) = ${num(Math.sqrt(10 * h))} m/s`] },
        ],
        typed: { unit: "m/s", hint: "The track cannot give or take energy. So m g h turns into ½ m v², with the height only." },
        solution: [`The push of the track is always at a right angle to the motion, so it does no work. All the energy comes from the ${num(h)} m of height.`, `m g h = ½ m v². The mass stands on both sides and drops out: v² = 2 × 10 × ${num(h)} = ${num(v * v)}.`, `v = √${num(v * v)} = ${v} m/s.`],
        sense: `A stone dropped straight down from ${num(h)} m would land at ${v} m/s too. It would only need less time.`,
        proof: () => slide(h, L),
      };
    }
    const [thing, up] = v < 9 ? r.pick([["A sliding ice cube", "the side of a smooth bowl"], ["A skateboarder", "a ramp"], ["A puck", "a smooth icy bank"]] as const) : r.pick([["A roller coaster car", "the next hill of the track"], ["A bobsled", "the icy end of the run"], v < 16 ? ["A cyclist who stops pedaling", "a hill, with hardly any friction"] : ["A skier on hard ice", "the next slope"]] as const);
    return {
      question: `${thing} has ${v} m/s at the lowest point and coasts up ${up}. ${TAKE} How high above the lowest point does the way up end, if nothing is lost?`,
      right: { value: h, why: `½ v² = g h, so h = ${num(v * v)} / 20 = ${num(h)} m.` },
      wrong: [
        { value: (v * v) / 10, why: "The ½ of ½ m v² got lost, so the height came out twice as large.", mistake: "upside-down", work: [`${num(v * v)} / 10 = ${num((v * v) / 10)} m`] },
        { value: v / 20, why: `The speed goes in with its square. Twice the speed carries it four times as high.`, mistake: "grows-evenly", work: [`${v} / 20 = ${num(v / 20)} m`] },
        { value: (v * v) / 2, why: `${num((v * v) / 2)} is the energy of motion of each kilogram. Now ask how many meters that lifts it.`, mistake: "stopped-early", work: [`½ × ${v}² = ${num((v * v) / 2)}`] },
      ],
      typed: { unit: "m", hint: "At the highest point nothing moves. All of ½ m v² has become m g h." },
      solution: [`At the bottom each kilogram has ½ × ${v}² = ${num((v * v) / 2)} J of motion.`, `Each meter up costs each kilogram 10 J. So it gets ${num((v * v) / 2)} / 10 = ${num(h)} m high.`],
      sense: "The mass was not needed, and neither was the slope. Straight up it would get just as high.",
      proof: () => moving({ vy: v }, () => [0, -G], (b) => b.vy <= 0, v / 40000).y,
    };
  }
  if (level === 2) {
    if (r.chance(0.6)) {
      const [a, b, c] = r.pick(TRIPLES), up = r.chance(0.35), v0 = up ? c : a, v = up ? a : c, d = (b * b) / 20, low = r.pick([2, 3, 4, 5, 6, 8]), h1 = up ? low : round(low + d, 5), h2 = up ? round(low + d, 5) : low;
      const thing = c < 11 ? r.pick(["A skateboarder", "A sled", "A soapbox car"]) : r.pick(["A roller coaster car", "A bobsled", "A skier on ice"]);
      const fall = Math.sqrt(20 * d), other = Math.sqrt(Math.max(0, v0 * v0 + (up ? -20 * h2 : 20 * h1)));
      return {
        question: `${thing} goes at ${v0} m/s over a point ${num(h1)} m above the ground. Without friction and without any push the way leads to a point ${num(h2)} m above the ground. ${TAKE} What is the speed there?`,
        right: { value: v, why: `v² ${up ? "loses" : "gains"} 2 × 10 × ${num(d)} = ${num(b * b)}: ${num(v0 * v0)} ${up ? "−" : "+"} ${num(b * b)} = ${num(v * v)}, and the root is ${v} m/s.` },
        wrong: [
          { value: up ? v0 - fall : v0 + fall, why: `Speeds do not add up. ${num(fall)} m/s is what it would ${up ? "need to climb that far and stop" : "get from rest"}. It is the energies that add.`, mistake: "plain-adding", work: [`${v0} ${up ? "−" : "+"} ${num(fall)} = ${num(up ? v0 - fall : v0 + fall)} m/s`] },
          { value: up ? Math.sqrt(v0 * v0 + b * b) : fall, why: up ? "It goes up, so it has to pay. You let it gain energy instead." : `That is the speed from rest. It already had ${v0} m/s.`, mistake: up ? "lost-sign" : "left-out", work: up ? [`${num(v0 * v0)} + ${num(b * b)} = ${num(v0 * v0 + b * b)}`, `√${num(v0 * v0 + b * b)} = ${num(Math.sqrt(v0 * v0 + b * b))} m/s`] : [`√(2 × 10 × ${num(d)}) = ${num(fall)} m/s`] },
          { value: v * v, why: `${num(v * v)} is v². The root is still missing.`, mistake: "stopped-early", work: [`${num(v0 * v0)} ${up ? "−" : "+"} ${num(b * b)} = ${num(v * v)}`] },
          { value: other, why: up ? `You made it climb all the ${num(h2)} m from the ground. It started ${num(h1)} m up already.` : `You let it fall all the ${num(h1)} m to the ground. It is still ${num(h2)} m up at the end.`, mistake: "left-out", work: [`√(${num(v0 * v0)} ${up ? "−" : "+"} 20 × ${num(up ? h2 : h1)}) = ${num(other)} m/s`] },
        ].filter((w) => w.value > 0),
        typed: { unit: "m/s", hint: `How much does the height change, and does that give or take? Add this to ½ v² of the start, not to the speed.` },
        solution: [`The height changes from ${num(h1)} to ${num(h2)} m. It ${up ? "climbs" : "drops"} ${num(d)} m, so each kilogram ${up ? "pays" : "gets"} 10 × ${num(d)} = ${num((b * b) / 2)} J.`, `At the start each kilogram has ½ × ${v0}² = ${num((v0 * v0) / 2)} J of motion.`, `At the end it is ${num((v0 * v0) / 2)} ${up ? "−" : "+"} ${num((b * b) / 2)} = ${num((v * v) / 2)} J, so v² = ${num(v * v)}.`, `v = ${v} m/s.`],
        sense: up ? `Slower than the ${v0} m/s of the start, as it must be higher up.` : `More than ${v0} and more than ${num(fall)}, but less than the sum of the two.`,
        proof: () => (up ? moving({ vx: v0 }, () => [-G * 0.5, 0], (q) => q.x >= 2 * d, d / 20000 / 4).vx : slide(d, 3 * d, v0)),
      };
    }
    const [what, lengths, most] = r.pick([["A lamp on a cord", [0.8, 1, 1.5, 2], 7], ["A stone on a string", [0.6, 1.2, 1.8], 7], ["A child on a swing", [2, 2.5, 3, 4], 5], ["A wrecking ball on a cable", [8, 10, 12, 15], 3], ["A climber on a rope", [6, 9, 10, 14], 5], ["A big pendulum in a tall hall", [5, 7, 11], 3]] as const), [deg, cos] = r.pick(SLANTS.slice(0, most));
    const L = r.pick(lengths), h = L * (1 - cos), v = Math.sqrt(20 * h);
    return {
      question: `${what} ${num(L)} m long is let go from rest at a slant of ${deg}° from the upright line. The cosine of ${deg}° is ${deg === 60 ? "" : "about "}${cos}. ${TAKE} What is the speed at the lowest point?`,
      right: { value: v, why: `It starts ${num(L)} × (1 − ${cos}) = ${num(h)} m above the lowest point, and √(2 × 10 × ${num(h)}) = ${num(v)} m/s.` },
      wrong: [
        { value: Math.sqrt(20 * L * cos), why: `${num(L)} × ${cos} = ${num(L * cos)} m is how far it hangs below the hook at the start. What counts is how far it is above the lowest point.`, mistake: "wrong-share", work: [`h = ${num(L)} × ${cos} = ${num(L * cos)} m`, `√(20 × ${num(L * cos)}) = ${num(Math.sqrt(20 * L * cos))} m/s`] },
        { value: Math.sqrt(20 * L), why: `It does not drop by the whole length of ${num(L)} m. That would be so only from a level start.`, mistake: "wrong-share", work: [`√(20 × ${num(L)}) = ${num(Math.sqrt(20 * L))} m/s`] },
        { value: v * v, why: `${num(v * v)} is v². The root is still missing.`, mistake: "stopped-early", work: [`20 × ${num(h)} = ${num(v * v)}`] },
        { value: h, why: `${num(h)} m is the height of the start. Now turn it into a speed.`, mistake: "stopped-early", work: [`${num(L)} − ${num(L * cos)} = ${num(h)}`] },
      ],
      typed: { unit: "m/s", hint: "How far below the hook is it at the start, and how far at the lowest point? The difference is the drop." },
      solution: ["The pull along the string is always at a right angle to the swing, so it does no work. Only the drop counts.", `At the start it is ${num(L)} × ${cos} = ${num(L * cos)} m below the hook, at the lowest point ${num(L)} m.`, `So it drops ${num(L)} − ${num(L * cos)} = ${num(h)} m.`, `v = √(2 × 10 × ${num(h)}) = ${num(v)} m/s.`],
      sense: `From a level start it would drop by the whole length and get ${num(Math.sqrt(20 * L))} m/s. This start is lower, so it must be less.`,
      proof: () => L * -moving({ x: Math.acos(cos) }, (b) => [(-G / L) * Math.sin(b.x), 0], (b) => b.x <= 0, 0.0002 * Math.sqrt(L)).vx,
    };
  }
  if (r.chance(0.55)) {
    const R = r.pick([5, 6, 8, 10, 12]), H = r.pick([2.7, 2.8, 3, 3.2, 3.5, 4]) * R, m = r.pick([200, 300, 400, 500, 600]), v2 = 20 * (H - 2 * R), w = m * G, need = (m * v2) / R, N = need - w;
    return {
      question: `A roller coaster car of ${m} kg starts from rest ${num(H)} m up and runs, without friction, through a round loop of ${R} m radius that begins at the ground. ${TAKE} How hard does the track press on the car at the top of the loop?`,
      right: { value: N, why: `At the top v² = 20 × (${num(H)} − ${2 * R}) = ${num(v2)}. The circle needs m v² / r = ${num(need)} N inward. The weight gives ${num(w)} of them, the track the other ${num(N)} N.` },
      wrong: [
        { value: need, why: `${num(need)} N is the whole force that the circle needs. At the top the weight points inward too and gives ${num(w)} N of it.`, mistake: "left-out", work: [`${m} × ${num(v2)} / ${R} = ${num(need)} N`] },
        { value: need + w, why: "You added the weight. At the top it points down, and so does the way to the middle. So it helps, and the track has less to do.", mistake: "lost-sign", work: [`${num(need)} + ${num(w)} = ${num(need + w)} N`] },
        { value: (m * 20 * H) / R - w, why: `You took the speed at the bottom. At the top the car is ${2 * R} m up and has only the rest of the drop.`, mistake: "left-out", work: [`v² = 20 × ${num(H)} = ${num(20 * H)}`, `${m} × ${num(20 * H)} / ${R} − ${num(w)} = ${num((m * 20 * H) / R - w)} N`] },
        { value: w, why: "That is the weight. The track presses because the car is fast and must be bent around the loop.", mistake: "stopped-early", work: [`${m} × 10 = ${num(w)} N`] },
      ],
      typed: { unit: "N", hint: "First the speed at the top, from the drop. Then the force that the circle needs, m v² / r. Who supplies it?" },
      solution: [`The top of the loop is 2 × ${R} = ${2 * R} m up. So the car has dropped ${num(H)} − ${2 * R} = ${num(H - 2 * R)} m, and v² = 20 × ${num(H - 2 * R)} = ${num(v2)}.`, `To go around a circle it needs a force toward the middle: m v² / r = ${m} × ${num(v2)} / ${R} = ${num(need)} N.`, `At the top the middle is below, and both the weight and the push of the track point down: ${num(w)} + N = ${num(need)}.`, `N = ${num(need)} − ${num(w)} = ${num(N)} N.`],
      sense: `The number is above zero, so the car really presses on the track. From less than ${num(2.5 * R)} m it would not make it around. Real loops are not round but narrow at the top: at the bottom of this one everybody would weigh ${num(1 + (2 * H) / R)} times as much as usual.`,
      proof: () => { const v = moving({ vx: slide(H, 2 * H) / R }, (b) => [(-G / R) * Math.sin(b.x), 0], (b) => b.x >= Math.PI, 0.0002).vx * R; return (m * v * v) / R - m * G; },
    };
  }
  const [who, m, rope, L, most] = r.pick([["child", r.pick([20, 25, 30, 35, 40]), "ropes", r.pick([2, 2.5, 3, 4]), 5], ["acrobat", r.pick([50, 55, 60, 70]), "ropes", r.pick([4, 5, 6]), 8], ["wrecking ball", r.pick([500, 800, 1000, 1500]), "a cable", r.pick([8, 10, 12]), 3], ["climber", r.pick([60, 65, 70, 80]), "a rope", r.pick([10, 12, 15]), 5]] as const), [deg, cos] = r.pick(SLANTS.slice(0, most));
  const h = L * (1 - cos), v2 = 20 * h, w = m * G, bend = (m * v2) / L, T = w + bend, tie = rope.replace(/^a /, "the "), many = rope === "ropes";
  return {
    question: `${capital(an(m))} kg ${who} swings on ${rope} ${num(L)} m long. The swing began from rest at a slant of ${deg}° from the upright line (the cosine is ${deg === 60 || deg === 90 ? "" : "about "}${cos}). ${TAKE} With what force ${many ? "do the ropes together pull" : `does ${tie} pull`} on the ${who} at the lowest point?`,
    right: { value: T, why: `At the lowest point the pull has to carry the weight of ${num(w)} N and also to bend the path, which takes m v² / r = ${num(bend)} N more.` },
    wrong: [
      { value: w, why: "That is enough only while it hangs still. At the lowest point the path is bent upward, and that takes an extra pull.", mistake: "left-out", work: [`${num(m)} × 10 = ${num(w)} N`] },
      { value: bend, why: "That is the force that bends the path. The weight has to be carried as well.", mistake: "left-out", work: [`v² = 20 × ${num(h)} = ${num(v2)}`, `${num(m)} × ${num(v2)} / ${num(L)} = ${num(bend)} N`] },
      { value: w + bend / 2, why: "The 2 got lost. In ½ m v² = m g h it comes from the ½.", mistake: "upside-down", work: [`v² = 10 × ${num(h)} = ${num(v2 / 2)}`, `${num(w)} + ${num(m)} × ${num(v2 / 2)} / ${num(L)} = ${num(w + bend / 2)} N`] },
      { value: Math.abs(w - bend), why: "You took one away from the other. At the bottom the middle is above, so the pull must beat the weight and bend the path on top of that.", mistake: "lost-sign", work: [`the difference of ${num(w)} and ${num(bend)} is ${num(Math.abs(w - bend))} N`] },
      { value: w + (m * 20 * L * cos) / L, why: `You took ${num(L)} × ${cos} as the drop. That is how far below the hook the start is, not how far above the lowest point.`, mistake: "wrong-share", work: [`v² = 20 × ${num(L * cos)} = ${num(20 * L * cos)}`, `${num(w)} + ${num(m)} × ${num(20 * L * cos)} / ${num(L)} = ${num(w + 20 * m * cos)} N`] },
    ].filter((q) => q.value > 0),
    typed: { unit: "N", hint: "From the drop comes v². The path is a circle, so the total force toward the hook must be m v² / r." },
    solution: [`The drop is ${num(L)} − ${num(L)} × ${cos} = ${num(h)} m, so v² = 2 × 10 × ${num(h)} = ${num(v2)}.`, `At the lowest point the motion is on a circle around the hook. That needs m v² / r = ${num(m)} × ${num(v2)} / ${num(L)} = ${num(bend)} N in total, upward.`, `${capital(rope === "ropes" ? "the ropes pull" : `${tie} pulls`)} up, the weight of ${num(w)} N pulls down: pull − ${num(w)} = ${num(bend)}.`, `So the pull is ${num(w)} + ${num(bend)} = ${num(T)} N.`],
    sense: `That is ${num(round(T / w, 3))} times the weight. The length cancels, so on short and long ropes it feels the same.`,
    proof: () => { const v = L * moving({ x: Math.acos(cos) }, (b) => [(-G / L) * Math.sin(b.x), 0], (b) => b.x <= 0, 0.0002 * Math.sqrt(L)).vx; return m * G + (m * v * v) / L; },
  };
};

/** Every force has its price: springs, weights, charges and planets, alone and together. */
const makePrices = (r: Random, level: Level): Made | null => {
  if (level === 1) {
    const kind = r.int(0, 2);
    if (kind === 0) {
      const [thing, ks, xs] = r.pick([["The spring of a toy launcher", [200, 300, 400, 500, 600, 800], [0.03, 0.04, 0.05, 0.06, 0.08, 0.1]], ["The spring of a kitchen scale", [1000, 1500, 2000], [0.01, 0.02, 0.03]], ["A rubber band that pulls like a spring", [40, 50, 60, 80], [0.1, 0.15, 0.2, 0.3]], ["A spring in a car seat", [2000, 3000, 5000], [0.02, 0.04, 0.05]]] as const), k = r.pick(ks), x = r.pick(xs), E = (k * x * x) / 2, way = thing.startsWith("A rubber") ? "stretched" : r.pick(["squeezed", "pressed together"]);
      return {
        question: `${thing} has k = ${num(k)} N/m and is ${way} by ${x} m. How much energy does it store?`,
        right: { value: E, why: `½ k x² = ½ × ${num(k)} × ${x}² = ${num(E)} J.` },
        wrong: [
          { value: k * x, why: `That is the push of the spring at the end, ${num(k * x)} N. The push grew from zero, so the price is less than this push times the way.`, mistake: "force-for-energy", work: [`${num(k)} × ${x} = ${num(k * x)}`] },
          { value: k * x * x, why: "The ½ is missing. You took the full push at the end for the whole way, but it began at zero.", mistake: "upside-down", work: [`${num(k)} × ${x}² = ${num(k * x * x)} J`] },
          { value: (k * x) / 2, why: `The ${x} m has to go in with its square.`, mistake: "grows-evenly", work: [`½ × ${num(k)} × ${x} = ${num((k * x) / 2)}`] },
        ],
        typed: { unit: "J", hint: "The push grows evenly from zero to k x. Take the average push times the way." },
        solution: [`At the end the spring pushes with k x = ${num(k)} × ${x} = ${num(k * x)} N. At the start it pushed with nothing.`, `On average that is ${num((k * x) / 2)} N, over ${x} m: ${num((k * x) / 2)} × ${x} = ${num(E)} J.`, `The formula says the same: ½ k x² = ½ × ${num(k)} × ${x}² = ${num(E)} J.`],
        sense: `With ${num(E)} J one could lift a 1 kg bag by ${num(E * 10)} cm.`,
        proof: () => area((s) => k * s, 0, x),
      };
    }
    if (kind === 1) {
      const [thing, energies, ways] = r.pick([["The spring of a toy", [0.02, 0.03, 0.04, 0.05, 0.06], [2, 3]], ["A door spring", [0.2, 0.3, 0.4, 0.5, 0.6], [3, 4, 5]], ["A trampoline spring", [1, 2, 3], [3]], ["An exercise band that pulls like a spring", [1, 1.5, 2, 3], [10, 15, 20]]] as const);
      const E = r.pick(energies), n = r.pick([2, 3, 4]), more = r.chance(0.7), a = r.pick(ways), start = more ? E : E * n * n, end = more ? E * n * n : E;
      return {
        question: `${thing} stores ${num(start)} J when it is stretched by ${more ? a : a * n} cm. How much does it store at ${more ? a * n : a} cm?`,
        right: { value: end, why: more ? `The way is ${n} times as long, and the energy goes with the square: ${n} × ${n} = ${n * n} times as much.` : `The way is 1/${n} as long, and the energy goes with the square: 1/${n * n} as much.` },
        wrong: [
          { value: more ? E * n : start / n, why: `You let the energy ${more ? "grow" : "shrink"} evenly with the stretch. But ${more ? "each new centimeter costs more than the one before" : "the last centimeters are the expensive ones, because there the spring pulls hardest"}.`, mistake: "grows-evenly", work: [`${num(start)} ${more ? "×" : "/"} ${n} = ${num(more ? E * n : start / n)} J`] },
          { value: more ? E * n * n * n : start / n ** 3, why: "That is the factor three times over. The energy goes with the square, so it comes in twice.", mistake: "upside-down", work: [`${n} × ${n} × ${n} = ${n ** 3}`, `${num(start)} ${more ? "×" : "/"} ${n ** 3} = ${num(more ? E * n ** 3 : start / n ** 3)} J`] },
          { value: start, why: "The spring is the same, but its stretch is not. The energy depends on how far it is stretched.", mistake: "left-out", work: [`the same spring, so still ${num(start)} J`] },
        ],
        typed: { unit: "J", hint: `${more ? "How many times as far is it stretched?" : "What share of the old stretch is it?"} The energy is ½ k x², so what does the square do?` },
        solution: [`${more ? a * n : a} cm is ${more ? n : `1/${n}`} ${more ? "times" : "of"} ${more ? a : a * n} cm.`, `In ½ k x² the stretch is squared, so the energy changes by the factor ${n}² = ${n * n}: ${num(start)} ${more ? "×" : "/"} ${n * n} = ${num(end)} J.`],
        sense: `At ${n} times the stretch the pull is ${n} times as strong and acts over ${n} times the way. That is where ${n} × ${n} comes from.`,
        proof: () => { const k = (2 * start) / ((more ? a : a * n) * 0.01) ** 2; return area((s) => k * s, 0, (more ? a * n : a) * 0.01); },
      };
    }
    const q1 = r.pick([1, 2, 3, 4, 5]) * r.sign(), q2 = r.pick([1, 2, 3, 4, 6]) * r.sign(), d = r.pick([0.05, 0.1, 0.15, 0.2, 0.3, 0.4, 0.5]), U = (0.009 * q1 * q2) / d, alike = U > 0, pair = alike ? num(q1 * q2) : `(${num(q1 * q2)})`, name = (q: number) => `${q > 0 ? "+" : "−"}${Math.abs(q)}`;
    return {
      question: `Two small charges of ${name(q1)} and ${name(q2)} millionths of a coulomb are ${d} m apart. With k = 9 × 10⁹, how much energy do they store together? Zero is very far apart.`,
      right: { text: `${num(U)} J`, value: U, why: `k q₁ q₂ / r: the charges give ${num(q1 * q2)} × 10⁻¹², and 9 × 10⁹ × ${num(Math.abs(q1 * q2))} × 10⁻¹² / ${d} = ${num(Math.abs(U))}. ${alike ? "Like charges had to be pushed together, so it is above zero." : "Unlike charges pull, so it is a debt, below zero."}` },
      wrong: [
        { text: `${num(-U)} J`, value: -U, why: alike ? "Two like charges push each other away. To bring them together costs work, so the energy is above zero." : "Two unlike charges pull each other. To take them apart one has to pay, so the energy is below zero.", mistake: "lost-sign", work: [`the size ${num(Math.abs(U))} is right, the sign is not`] },
        { text: `${num(U / d)} J`, value: U / d, why: "You divided by the distance squared. That gives the force in newtons, not the energy.", mistake: "force-for-energy", work: [`9 × 10⁹ × ${pair} × 10⁻¹² / ${d}² = ${num(U / d)}`] },
        { text: `${num(U * d)} J`, value: U * d, why: "The distance is missing. Charges close together store more than charges far apart.", mistake: "left-out", work: [`9 × 10⁹ × ${pair} × 10⁻¹² = ${num(U * d)}`] },
      ],
      solution: [`The formula is U = k q₁ q₂ / r, with the signs of the charges.`, `The charges: ${inside(q1)} × ${inside(q2)} = ${num(q1 * q2)}, times 10⁻¹², because a millionth times a millionth is 10⁻¹².`, `9 × 10⁹ × ${pair} × 10⁻¹² = ${num(U * d)}, and divided by ${d} that is ${num(U)} J.`],
      sense: alike ? "Let them go, and they fly apart with this energy." : "That is the price of pulling them far apart again.",
      proof: () => { const F = (q: number) => (0.009 * q1 * q2) / (q * q); return area(F, d, 20 * d, 8000) + area(F, 20 * d, 800 * d, 8000); },
    };
  }
  if (level === 2) {
    const kind = r.int(0, 2);
    if (kind === 0) {
      const [thing, k, x, m] = r.pick([["a table tennis ball", r.pick([20, 30, 50]), r.pick([0.03, 0.04, 0.05]), 0.003], ["a pinball", r.pick([100, 150, 200, 300]), r.pick([0.05, 0.06, 0.08]), 0.08], ["a toy dart", r.pick([200, 300, 400, 500]), r.pick([0.05, 0.06, 0.08, 0.1]), r.pick([0.01, 0.02, 0.03])], ["a toy car", r.pick([100, 200, 400]), r.pick([0.05, 0.1]), r.pick([0.05, 0.1, 0.2])], ["a steel ball", r.pick([400, 600, 800, 1000]), r.pick([0.04, 0.05, 0.1]), r.pick([0.03, 0.05, 0.1])]] as const), E = (k * x * x) / 2, v2 = (2 * E) / m, v = Math.sqrt(v2);
      if (v < 1.2 || v > 25) return null;
      return {
        question: `A spring with k = ${num(k)} N/m is squeezed by ${x} m and shoots ${thing} of ${m} kg across a smooth level table. How fast does it leave?`,
        right: { value: v, why: `The spring gives ½ × ${num(k)} × ${num(x * x)} = ${num(E)} J. Then v² = 2 × ${num(E)} / ${m} = ${num(v2, 5)}, and v = ${num(v)} m/s.` },
        wrong: [
          { value: v2, why: `${num(v2)} is v². The root is still missing.`, mistake: "stopped-early", work: [`2 × ${num(E)} / ${m} = ${num(v2)}`] },
          { value: E, why: `${num(E)} J is the energy of the spring. Now turn it into a speed.`, mistake: "stopped-early", work: [`½ × ${num(k)} × ${x}² = ${num(E)}`] },
          { value: Math.sqrt((k * x) / m), why: `You put the ${x} m in without its square.`, mistake: "grows-evenly", work: [`½ × ${num(k)} × ${x} = ${num((k * x) / 2)}`, `√(2 × ${num((k * x) / 2)} / ${m}) = ${num(Math.sqrt((k * x) / m))} m/s`] },
          { value: v / Math.SQRT2, why: "One ½ got lost. Both prices have one, and in v² = 2 E / m it comes back as a 2.", mistake: "upside-down", work: [`√(${num(E)} / ${m}) = ${num(v / Math.SQRT2)} m/s`] },
        ],
        typed: { unit: "m/s", hint: "First the energy of the spring, ½ k x². All of it becomes ½ m v²." },
        solution: [`The spring stores ½ k x² = ½ × ${num(k)} × ${num(x * x)} = ${num(E)} J.`, `On a level table the height does not change, so all of it becomes motion: ½ × ${m} × v² = ${num(E)}.`, `v² = 2 × ${num(E)} / ${m} = ${num(v2, 5)}.`, `v = √${num(v2, 5)} = ${num(v)} m/s.`],
        sense: `That is ${num(v * 3.6, 2)} km/h. A spring that a hand can squeeze can do that.`,
        proof: () => moving({ x: -x }, (b) => [(-k * b.x) / m, 0], (b) => b.x >= 0, x / v / 4000).vx,
      };
    }
    if (kind === 1) {
      const m = r.pick([0.2, 0.3, 0.5, 0.8, 1, 1.5, 2, 3]), k = r.pick([20, 25, 40, 50, 80, 100, 150, 200, 300]), rest = (m * G) / k, x = 2 * rest, thing = r.pick(m < 1 ? ["toy bird", "ball", "small bell", "bunch of keys"] : ["bag of rice", "stone", "bell", "bag of apples"]);
      if (x > 0.8 || x < 0.03) return null;
      return {
        question: `${capital(an(m))} kg ${thing} is hooked to a hanging spring with k = ${k} N/m. You hold it so that the spring is not stretched yet, and let go. ${TAKE} How far does it drop before it turns back?`,
        right: { value: x, why: `Where it turns back, ½ k x² = m g x. So x = 2 m g / k = 2 × ${num(m * G)} / ${k} = ${num(x)} m.` },
        wrong: [
          { value: rest, why: `At ${num(rest)} m the spring just carries the weight. But the ${thing} arrives there with speed and goes on just as far again.`, mistake: "stopped-early", work: [`k x = m g`, `x = ${num(m * G)} / ${k} = ${num(rest)} m`] },
          { value: (2 * m) / k, why: `The ${m} kg went in as if they were newtons.`, mistake: "mass-is-weight", work: [`2 × ${m} / ${k} = ${num((2 * m) / k)} m`] },
          { value: Math.sqrt(x), why: "The square is gone after dividing both sides by x. No root is left to take.", mistake: "upside-down", work: [`2 × ${num(m * G)} / ${k} = ${num(x, 5)}`, `√${num(x, 5)} = ${num(Math.sqrt(x))}`] },
        ],
        typed: { unit: "m", hint: "At the start and at the turning point nothing moves. What has the weight lost by then, and who has got it?" },
        solution: ["At the start it is at rest, and at the turning point it is at rest again for an instant. So all the energy of height has gone into the spring.", `Lost height: m g x = ${num(m * G)} × x. Gained by the spring: ½ k x² = ${num(k / 2)} × x².`, `${num(k / 2)} x² = ${num(m * G)} x. Divide by x: ${num(k / 2)} x = ${num(m * G)}.`, `x = ${num(m * G)} / ${num(k / 2)} = ${num(x)} m.`],
        sense: `It would hang still at ${num(rest)} m. So it swings around that place, just as far below it as above.`,
        proof: () => moving({}, (b) => [G - (k * b.x) / m, 0], (b) => b.t > 1e-6 && b.vx <= 0, 0.0003 * Math.sqrt(x)).x,
      };
    }
    const q1 = r.pick([1, 2, 3, 4]), q2 = r.pick([1, 2, 3, 5]), d = r.pick([0.05, 0.1, 0.2, 0.3]), m = r.pick([0.001, 0.002, 0.004, 0.005, 0.01]), U = (0.009 * q1 * q2) / d, v2 = (2 * U) / m, v = Math.sqrt(v2);
    if (v > 60 || v < 3) return null;
    return {
      question: `A bead of ${m} kg carries +${q1} ${q1 === 1 ? "millionth" : "millionths"} of a coulomb. It is held ${d} m from a fixed charge of +${q2} ${q2 === 1 ? "millionth" : "millionths"}, then let go on smooth ice. With k = 9 × 10⁹, what speed does it get in the end, very far away?`,
      right: { value: v, why: `They store k q₁ q₂ / r = ${num(U)} J, and far away all of it is motion: v = √(2 × ${num(U)} / ${m}) = ${num(v)} m/s.` },
      wrong: [
        { value: Math.sqrt(v2 / d), why: "You divided by the distance squared. That is the force at the start, not the stored energy.", mistake: "force-for-energy", work: [`${num(U * d)} / ${d}² = ${num(U / d)}`, `√(2 × ${num(U / d)} / ${m}) = ${num(Math.sqrt(v2 / d))} m/s`] },
        { value: v2, why: `${num(v2)} is v². The root is still missing.`, mistake: "stopped-early", work: [`2 × ${num(U)} / ${m} = ${num(v2)}`] },
        { value: v / Math.SQRT2, why: "The 2 got lost. In ½ m v² = U it comes from the ½.", mistake: "upside-down", work: [`√(${num(U)} / ${m}) = ${num(v / Math.SQRT2)} m/s`] },
        { value: U, why: `${num(U)} J is the stored energy. Now turn it into a speed.`, mistake: "stopped-early", work: [`0.009 × ${q1 * q2} / ${d} = ${num(U)}`] },
      ],
      typed: { unit: "m/s", hint: "The push changes all the time, so do not follow it. How much energy is stored at the start, and what is it at the end?" },
      solution: [`Stored at the start: U = k q₁ q₂ / r = 9 × 10⁹ × ${q1 * q2} × 10⁻¹² / ${d} = ${num(U)} J.`, "Very far away U is zero, and the fixed charge has not moved. So all of it is motion of the bead.", `½ × ${m} × v² = ${num(U)}, so v² = ${num(v2)}.`, `v = ${num(v)} m/s.`],
      sense: "The push gets weaker and weaker on the way, so most of this speed is won in the first stretch.",
      proof: () => { const F = (q: number) => (0.009 * q1 * q2) / (q * q); return Math.sqrt((2 * (area(F, d, 20 * d, 8000) + area(F, 20 * d, 800 * d, 8000))) / m); },
    };
  }
  if (r.chance(0.5)) {
    const jump = r.chance(0.5), m = jump ? r.pick([50, 60, 70, 80]) : r.pick([0.5, 1, 2, 3, 5]), h = jump ? r.pick([8, 10, 12, 15, 20]) : r.pick([0.3, 0.4, 0.5, 0.6, 0.8, 1]), x = jump ? h * r.pick([0.6, 0.8, 1, 1.2, 1.5]) : h * r.pick([0.1, 0.2, 0.25, 0.3, 0.5]), w = m * G, k = (2 * w * (h + x)) / (x * x);
    if (Math.abs(k - round(k, 3)) > 1e-9 * k || k > 20000 || (jump && k < 30)) return null;
    const plain = Math.sqrt((2 * w * h) / k), rest = w / k, who = r.pick(PEOPLE), end = jump ? h + x : x, thing = r.pick(["stone", "ball", "bag of sand"]);
    return {
      question: jump ? `${who}, ${m} kg, steps off a bridge on a bungee cord. The cord is ${h} m long and then stretches like a spring with k = ${num(k)} N/m. There is no friction. ${TAKE} How far below the bridge is the lowest point?` : `${capital(an(m))} kg ${thing} falls from rest onto a spring that stands upright, with k = ${num(k)} N/m. It starts ${num(h)} m above the top of the spring. ${TAKE} How far does it press the spring together?`,
      right: { value: end, why: `At the lowest point all the height has gone into the spring: ${num(w)} × (${num(h)} + x) = ½ × ${num(k)} × x². That gives x = ${num(x)} m${jump ? `, so ${num(h)} + ${num(x)} = ${num(end)} m` : ""}.` },
      wrong: [
        { value: jump ? h + plain : plain, why: `You counted the height only down to where the spring begins. It goes on down for another x meters, and that height pays as well.`, mistake: "left-out", work: [`½ × ${num(k)} × x² = ${num(w)} × ${num(h)}`, `x = ${num(plain)} m${jump ? `, and ${num(h)} + ${num(plain)} = ${num(h + plain)} m` : ""}`] },
        { value: jump ? h + rest : rest, why: `That is where the spring just carries the weight. There it is going fastest, so it does not turn back there.`, mistake: "stopped-early", work: [`x = ${num(w)} / ${num(k)} = ${num(rest)} m${jump ? `, and ${num(h)} + ${num(rest)} = ${num(h + rest)} m` : ""}`] },
        { value: jump ? x : h + x, why: jump ? `That is only how far the cord has stretched. Its own ${h} m come on top.` : "That is the whole drop from the start. The question asks only for the last part, on the spring.", mistake: "stopped-early", work: [jump ? `x = ${num(x)} m` : `${num(h)} + ${num(x)} = ${num(h + x)} m`] },
      ],
      typed: { unit: "m", hint: `At the lowest point nothing moves. Write down all the height that was lost, also while the ${jump ? "cord was stretching" : "spring was giving way"}.` },
      solution: ["At the start and at the lowest point nothing moves. So the lost energy of height is just what the spring has stored.", `The whole drop is ${num(h)} + x, so ${num(w)} × (${num(h)} + x) = ½ × ${num(k)} × x².`, `Put everything on one side: ${num(k / 2)} x² − ${num(w)} x − ${num(w * h)} = 0.`, `The solution above zero is x = (${num(w)} + √(${num(w)}² + 4 × ${num(k / 2)} × ${num(w * h)})) / ${num(k)} = ${num(x)} m.`, `Check: ${num(w)} × ${num(h + x)} = ${num(w * (h + x))} J, and ½ × ${num(k)} × ${num(x * x)} = ${num((k * x * x) / 2)} J.${jump ? ` So the lowest point is ${num(h)} + ${num(x)} = ${num(end)} m below the bridge.` : ""}`],
      sense: `At rest the ${jump ? "cord would stretch" : "spring would give way"} by only ${num(rest)} m. ${jump ? `After such a fall ${who} goes much deeper.` : `Because it falls, the ${thing} goes much deeper.`}`,
      proof: () => (jump ? 0 : -h) + moving({}, (b) => [G - (b.x > h ? (k * (b.x - h)) / m : 0), 0], (b) => b.t > 1e-6 && b.vx <= 0, Math.sqrt(h) / 8000).x,
    };
  }
  const [planet, K, unit] = r.pick([["the Earth", 60, "Earth radii"], ["Mars", 12, "Mars radii"], ["the Moon", 3, "Moon radii"], ["Venus", 54, "Venus radii"]] as const), out = r.pick([1.2, 1.25, 1.5, 2, 2.5, 3, 4, 5, 6, 8]), E = K * (1 - 1 / out);
  if (Math.abs(E - round(E, 4)) > 1e-9) return null;
  return {
    question: `On the ground of ${planet} each kilogram has U = −${K} million J, and at a distance r from the center it has −${K} / r, with r in ${unit}. A probe is shot straight up with ${num(E)} million J of motion for each kilogram. How far from the center does it turn back? Leave the air out.`,
    right: { value: out, why: `The sum is ${num(E)} − ${K} = ${num(E - K)}. Where it turns back all of this is U: ${K} / r = ${num(K - E)}, so r = ${num(out)}.` },
    wrong: [
      { value: 1 + E / K, why: "You let the pull stay as strong as on the ground. It gets weaker, so the same energy carries the probe farther.", mistake: "grows-evenly", work: [`${num(E)} / ${K} = ${num(E / K)} radii up`, `1 + ${num(E / K)} = ${num(1 + E / K)}`] },
      { value: K / E, why: `You set ${K} / r equal to the energy of motion. But the probe begins ${K} million J in debt, and that has to go into the sum.`, mistake: "left-out", work: [`${K} / ${num(E)} = ${num(K / E)}`] },
      { value: out - 1, why: "That is the height above the ground. The distance from the center has one radius more.", mistake: "stopped-early", work: [`${num(out)} − 1 = ${num(out - 1)}`] },
      { value: K / (K + E), why: "The motion went in with the wrong sign. It would then turn back below the ground.", mistake: "lost-sign", work: [`${K} / (${K} + ${num(E)}) = ${num(K / (K + E))}`] },
    ],
    typed: { unit: unit, hint: "Motion and U together stay the same. What is the sum on the ground? And what is left of the motion where it turns back?" },
    solution: [`On the ground: motion ${num(E)}, stored −${K}. The sum is ${num(E)} − ${K} = ${num(E - K)} million J for each kilogram, and it stays that.`, `Where it turns back it stands still for an instant, so all of the sum is U: −${K} / r = ${num(E - K)}.`, `r = ${K} / ${num(K - E)} = ${num(out)}.`],
    sense: `With ${K} million J or more the sum would not be below zero, and the probe would never come back. ${num(E)} is less than that.`,
    proof: () => moving({ x: 1, vx: Math.sqrt(2 * E) }, (b) => [-K / (b.x * b.x), 0], (b) => b.vx <= 0, 0.0004 / Math.sqrt(K)).x,
  };
};

/** Friction: the whole way that is rubbed, and never anything back. */
const makeRub = (r: Random, level: Level): Made | null => {
  const who = r.pick(PEOPLE);
  /** Lets something coast against the friction and sees how much of its energy of motion is gone after the way d. */
  const lost = (f: number, d: number) => { const v0 = Math.sqrt((4 * f * d) / 10); const v = moving({ vx: v0 }, () => [-f / 10, 0], (b) => b.x >= d, d / v0 / 4000).vx; return 5 * (v0 * v0 - v * v); };
  if (level === 1) {
    const kind = r.int(0, 2), [thing, fs] = r.pick<readonly [string, readonly number[]]>(kind === 1 ? [["a crate", [40, 60, 80]], ["a loaded sled", [15, 25, 35, 50]], ["a sack of sand", [70, 90, 100]]] : [["a crate", [20, 30, 40, 60, 80]], ["a sofa", [100, 120, 150, 200]], ["a trunk", [40, 50, 70]]]), f = r.pick(fs);
    let story: string, way: number, straight: number, sum: string;
    if (kind === 0) { const d = r.int(3, 12), n = r.pick([1, 1, 2, 3]); way = 2 * d * n; straight = 0; sum = n === 1 ? `${d} + ${d}` : `${2 * n} × ${d}`; story = `pushes ${thing} ${d} m across a floor and ${d} m back${n === 1 ? "" : `, ${n} times in all`}`; }
    else if (kind === 1) { const a = r.int(2, 9), b = r.int(3, 10); way = 2 * (a + b); straight = 0; sum = `2 × (${a} + ${b})`; story = `drags ${thing} once around a yard of ${a} by ${b} m and back to the start`; }
    else { const [a, b, c] = r.pick(TRIPLES.filter((t) => t[2] < 18)); way = a + b; straight = c; sum = `${a} + ${b}`; story = `pushes ${thing} ${a} m east and then ${b} m north, though the straight way would be only ${c} m`; }
    const E = f * way;
    return {
      question: `${who} ${story}. Friction is ${f} N all the way. How much energy does friction take?`,
      right: { value: E, why: `Every meter costs ${f} J, and there are ${sum} = ${way} m. ${f} × ${way} = ${num(E)} J.` },
      wrong: [
        { value: f * straight, why: straight ? `You used the straight distance from start to end. That is how one counts for gravity. Friction takes its ${f} J on every meter that is really rubbed.` : "You used the rule for gravity, where a round trip costs nothing. Friction turns around with the motion and never pays back.", mistake: "friction-like-gravity", work: [straight ? `${f} × ${straight} = ${num(f * straight)} J` : "back at the start, so 0 J"] },
        { value: kind === 0 ? E / 2 : kind === 1 ? E / 2 : f * Math.max(way - straight, 1), why: kind === 2 ? "That counts only the extra meters of the detour. The rest is rubbed too." : `You counted only half of the way${kind === 0 ? ". The way back is rubbed just as much" : " around the yard"}.`, mistake: "left-out", work: [kind === 2 ? `${f} × ${way - straight} = ${num(f * (way - straight))} J` : `${f} × ${way / 2} = ${num(E / 2)} J`] },
        { value: way / f, why: "You divided. More friction must take more energy, not less.", mistake: "upside-down", work: [`${way} / ${f} = ${num(way / f)}`] },
      ],
      typed: { unit: "J", hint: "Friction points against the motion on every stretch. So which length counts?" },
      solution: [`Friction always points against the motion, so it takes ${f} J on every meter, whichever way it goes.`, `The way that is rubbed is ${sum} = ${way} m long.`, `${f} × ${way} = ${num(E)} J, and they end as heat in the floor and in the things that rub.`],
      sense: straight ? `The straight way would have cost only ${num(f * straight)} J. For friction the route matters.` : "Gravity's account over the same trip is zero. That is the difference between the two kinds of force.",
      proof: () => lost(f, way),
    };
  }
  if (level === 2) {
    const m = r.pick([2, 4, 5, 10, 20, 30, 40, 50]), v = r.pick([2, 3, 4, 5, 6, 8]), h = r.pick([1, 1.5, 2, 3, 4, 5, 6]), L = round(h * r.pick([1.5, 2, 2.5, 3, 4]), 4), pay = m * G * h, left = (m * v * v) / 2, f = (pay - left) / L;
    if (f < 0.1 * m || Math.abs(f * 2 - Math.round(f * 2)) > 1e-9 || f / (m * G) > 0.6) return null;
    const thing = m < 8 ? r.pick(["box", "bag", "wooden block"]) : r.pick(["crate", "suitcase", "sack of flour", "sled"]), given = `${capital(an(m))} kg ${thing} slides from rest down a rough slope ${num(L)} m long and ${num(h)} m high.`;
    if (r.chance(0.6)) return {
      question: `${given} Friction holds it back with ${num(f)} N. ${TAKE} How fast is it at the bottom?`,
      right: { value: v, why: `Gravity pays ${num(pay)} J, friction takes ${num(f)} × ${num(L)} = ${num(f * L)} J. From the ${num(left)} J that are left comes v = ${v} m/s.` },
      wrong: [
        { value: Math.sqrt(20 * h), why: "That is the speed without friction. A part of the energy has become heat.", mistake: "left-out", work: [`√(2 × 10 × ${num(h)}) = ${num(Math.sqrt(20 * h))} m/s`] },
        { value: Math.sqrt((2 * (pay - f * h)) / m), why: `You took friction times the height. That is right for gravity. Friction works along the whole ${num(L)} m.`, mistake: "friction-like-gravity", work: [`${num(f)} × ${num(h)} = ${num(f * h)} J`, `√(2 × ${num(pay - f * h)} / ${m}) = ${num(Math.sqrt((2 * (pay - f * h)) / m))} m/s`] },
        { value: Math.sqrt((2 * (pay + f * L)) / m), why: "You added the work of friction. It is taken away, because friction points against the motion.", mistake: "lost-sign", work: [`${num(pay)} + ${num(f * L)} = ${num(pay + f * L)} J`, `√(2 × ${num(pay + f * L)} / ${m}) = ${num(Math.sqrt((2 * (pay + f * L)) / m))} m/s`] },
        { value: left, why: `${num(left)} J is the energy that is left. Now turn it into a speed.`, mistake: "stopped-early", work: [`${num(pay)} − ${num(f * L)} = ${num(left)}`] },
      ],
      typed: { unit: "m/s", hint: "Gravity asks how high, friction asks how far. What is left of the energy is ½ m v²." },
      solution: [`Gravity asks how high: ${num(m * G)} × ${num(h)} = ${num(pay)} J paid in.`, `Friction asks how far: ${num(f)} × ${num(L)} = ${num(f * L)} J taken out as heat.`, `Left as motion: ${num(pay)} − ${num(f * L)} = ${num(left)} J.`, `½ × ${m} × v² = ${num(left)}, so v² = ${v * v} and v = ${v} m/s.`],
      sense: `Without friction it would be ${num(Math.sqrt(20 * h))} m/s, so ${v} m/s is on the right side.`,
      proof: () => moving({}, () => [(m * G * h) / L / m - f / m, 0], (b) => b.x >= L, L / v / 4000).vx,
    };
    return {
      question: `${given} It arrives at the bottom with ${v} m/s. ${TAKE} How large was the friction on the way?`,
      right: { value: f, why: `Gravity paid ${num(pay)} J and ${num(left)} J arrived. The missing ${num(pay - left)} J were lost over ${num(L)} m: ${num(f)} N.` },
      wrong: [
        { value: pay - left, why: `${num(pay - left)} is the lost energy in joules. The force is this energy for each meter of the slope.`, mistake: "stopped-early", work: [`${num(pay)} − ${num(left)} = ${num(pay - left)}`] },
        { value: (pay - left) / h, why: `You shared the lost energy out over the height. Friction rubs along all ${num(L)} m of the slope.`, mistake: "friction-like-gravity", work: [`${num(pay - left)} / ${num(h)} = ${num((pay - left) / h)} N`] },
        { value: pay / L, why: "That is the pull of gravity along the slope. The friction was smaller, or the thing would not have gained speed.", mistake: "left-out", work: [`${num(pay)} / ${num(L)} = ${num(pay / L)} N`] },
      ],
      typed: { unit: "N", hint: "Compare the energy that gravity gave with the energy of motion at the bottom. Where did the rest go, and over what way?" },
      solution: [`Gravity gave ${num(m * G)} × ${num(h)} = ${num(pay)} J.`, `At the bottom there is ½ × ${m} × ${v}² = ${num(left)} J of motion.`, `Missing: ${num(pay)} − ${num(left)} = ${num(pay - left)} J. They became heat along the ${num(L)} m.`, `Force = energy / way = ${num(pay - left)} / ${num(L)} = ${num(f)} N.`],
      sense: `It is less than the ${num(pay / L)} N with which gravity pulls along the slope, as it must be.`,
      // It should arrive after 2 L / v. Too much friction shows by its being late, so nobody has to wait for a thing that creeps.
      proof: () => solve((q) => {
        const a = ((m * G * h) / L - q) / m, b = moving({}, () => [a, 0], (s) => s.x >= L || s.t > (6 * L) / v, L / v / 400);
        // The last step goes a little too far, so take back what was gained there.
        return b.vx - (b.x > L ? (a * (b.x - L)) / b.vx : 0) - v;
      }, 0, pay / L),
    };
  }
  if (r.chance(0.5)) {
    const D = r.pick([2, 3, 4, 5, 6]), h = r.pick([1, 1.2, 1.5, 1.8, 2, 2.4, 2.5, 3]), mu = r.pick([0.05, 0.08, 0.1, 0.12, 0.15, 0.2, 0.25]), way = h / mu, laps = Math.floor(way / D + 1e-9), rest = way - laps * D, more = num(round(round(way, 4) - laps * D, 4), 4), spot = laps % 2 ? D - rest : rest;
    if (laps < 1 || laps > 9 || rest < 0.1 * D || rest > 0.9 * D) return null;
    const [thing, side, askSpot] = [r.pick(["A hockey puck", "A block of ice", "A small sled", "A wooden block"]), r.pick(["left", "right"]), r.chance(0.5)] as const, other = side === "left" ? "right" : "left";
    return {
      question: `${thing} starts from rest ${num(h)} m up on the ${side} side of a hollow. Both sides are perfectly smooth, and the level bottom between them is rough and ${D} m wide. The friction there is ${mu} times the weight. It slides across, up the other side, back again, and so on. ${askSpot ? `Where does it come to rest, measured from the ${side} edge of the bottom` : "How many meters does it slide over the rough bottom in all, until it rests"}?`,
      right: { value: askSpot ? spot : way, why: `Friction must take m g h in all: ${mu} × m g × way = m g × ${num(h)}, so the way is ${num(h)} / ${mu} = ${num(way)} m.${askSpot ? ` That is ${laps === 1 ? "one crossing" : `${laps} crossings`} of ${D} m and ${more} m more, begun from the ${laps % 2 ? other : side} edge.` : ""}` },
      wrong: askSpot ? [
        { value: way, why: `${num(way)} m is the whole way on the rough bottom, there and back. The bottom is only ${D} m wide.`, mistake: "stopped-early", work: [`${num(h)} / ${mu} = ${num(way)} m`] },
        { value: laps % 2 ? rest : D - rest, why: `After ${laps} crossings it comes from the ${laps % 2 ? other : side} side. You measured the last ${more} m from the other edge.`, mistake: "lost-sign", work: [`${num(way, 4)} − ${laps} × ${D} = ${more} m`, laps % 2 ? `measured from the ${side}` : `${D} − ${more} = ${num(D - rest)} m`] },
        { value: h * mu, why: "You multiplied by the friction number. More friction must make the way shorter.", mistake: "upside-down", work: [`${num(h)} × ${mu} = ${num(h * mu)} m`] },
      ] : [
        { value: D, why: `That is one crossing. It takes only ${num(mu * D)} m worth of height, and there were ${num(h)} m.`, mistake: "left-out", work: [`once across: ${D} m`] },
        { value: h * mu, why: "You multiplied by the friction number. More friction must make the way shorter.", mistake: "upside-down", work: [`${num(h)} × ${mu} = ${num(h * mu)} m`] },
        { value: way * G, why: `The g stands on both sides, in the weight and in the friction, and drops out.`, mistake: "upside-down", work: [`10 × ${num(h)} / ${mu} = ${num(way * G)} m`] },
        { value: 2 * way, why: "Only the rough part counts, each crossing once. The smooth sides take nothing.", mistake: "upside-down", work: [`2 × ${num(h)} / ${mu} = ${num(2 * way)} m`] },
      ],
      typed: { unit: "m", hint: `How many meters of rubbing use up the energy of ${num(h)} m of height? ${askSpot ? "Then fold this way up into crossings of the bottom." : "It does not matter that it goes back and forth."}` },
      solution: [`At the start there is only m g × ${num(h)}. The smooth sides give and take, and in the end they have done nothing.`, `On the rough bottom friction takes ${mu} × m g on every meter, whichever way it slides.`, `It rests when all is used up: ${mu} × m g × way = m g × ${num(h)}. Then m g drops out, and way = ${num(h)} / ${mu} = ${num(way, 4)} m.`, ...(askSpot ? [`${num(way, 4)} = ${laps} × ${D} + ${more}. So it crosses ${laps === 1 ? "once" : `${laps} times`} and then goes ${more} m from the ${laps % 2 ? other : side} edge.`, `Measured from the ${side} edge that is ${laps % 2 ? `${D} − ${more} = ${num(spot)}` : more} m.`] : [`On a bottom ${D} m wide that is ${laps} full ${laps === 1 ? "crossing" : "crossings"} and ${more} m more.`])],
      sense: `Each crossing takes away the energy of ${num(mu * D)} m of height. ${num(h)} / ${num(mu * D)} = ${num(h / (mu * D))} crossings fit.`,
      proof: () => {
        let height = h, all = 0, at = 0, way1 = 1;
        while (height > 1e-9) { const step = Math.min(D / 1000, height / mu); height -= mu * step; all += step; at += way1 * step; if (at >= D - 1e-9 && way1 > 0) way1 = -1; else if (at <= 1e-9 && way1 < 0) way1 = 1; }
        return askSpot ? at : all;
      },
    };
  }
  const [b, h, L] = r.pick([[4, 3, 5], [12, 5, 13], [8, 6, 10], [12, 9, 15], [24, 7, 25], [24, 10, 26], [15, 8, 17]] as const), mu = r.pick([0.05, 0.08, 0.1, 0.12, 0.15, 0.2, 0.25]), d = h / mu - b;
  if (d < 3) return null;
  const thing = r.pick(["A sled", "A toboggan", "A plastic tray with a child on it", "A snow tube with a rider"]);
  return {
    question: `${thing} starts from rest on a slope that is ${h} m high, ${L} m long and covers ${b} m along the ground. Below it the ground is level. Everywhere the friction is ${mu} times the force that presses on the snow. How far does it get on the level part?`,
    right: { value: d, why: `Friction takes ${mu} m g on each meter along the ground, on the slope too. So h / ${mu} = ${num(h / mu)} m along the ground in all, less the ${b} m under the slope.` },
    wrong: [
      { value: h / mu, why: `That would be right if the slope had no friction. It has already used up a part of the energy.`, mistake: "left-out", work: [`${h} / ${mu} = ${num(h / mu)} m`] },
      { value: h / mu - L, why: `On the slope it presses less, only the share ${b}/${L} of the weight. Then ${L} m of slope cost as much as ${b} m of level ground, not ${L}.`, mistake: "wrong-share", work: [`${num(h / mu)} − ${L} = ${num(h / mu - L)} m`] },
      { value: h / mu + b, why: "The friction on the slope takes energy away, so the way on the level gets shorter by it, not longer.", mistake: "lost-sign", work: [`${num(h / mu)} + ${b} = ${num(h / mu + b)} m`] },
    ].filter((q) => q.value > 0),
    typed: { unit: "m", hint: `On the slope it presses with the share ${b}/${L} of its weight. What does friction take on the ${L} m of the slope? The rest is for the level part.` },
    solution: [`Gravity pays m g × ${h}.`, `On the slope it presses with m g × ${b}/${L}. Over ${L} m friction takes ${mu} × m g × ${b}/${L} × ${L} = ${mu} × m g × ${b}. The ${L} cancels, and only the ${b} m along the ground are left.`, `Left at the foot: m g × (${h} − ${num(mu * b)}) = m g × ${num(h - mu * b)}.`, `On the level each meter takes ${mu} × m g, so the way is ${num(h - mu * b)} / ${mu} = ${num(d)} m.`],
    sense: `Along the ground it is ${b} + ${num(d)} = ${num(h / mu)} m, just height divided by the friction number. From the same place at the top, a steeper or a gentler slope would bring it to the very same spot.`,
    proof: () => { const v = moving({}, () => [(G * h) / L - (mu * G * b) / L, 0], (q) => q.x >= L, 0.0005).vx; return moving({ vx: v }, () => [-mu * G, 0], (q) => q.vx <= 0, 0.0005).x; },
  };
};

/** The force is the steepness of the stored energy. */
const makeSlope = (r: Random, level: Level): Made | null => {
  if (level === 1) {
    const F = r.pick([0.5, 1.5, 2, 2.5, 3, 4, 5, 6, 8]), a = r.int(0, 4), step = r.pick([2, 3, 4, 5]), b = a + step, down = r.chance(0.5), low = r.int(1, 9), high = low + F * step, U1 = down ? high : low, U2 = down ? low : high, right = down ? F : -F;
    const thing = r.pick(["bead on a wire", "small cart on a track", "marble in a groove", "charged ball on a rod", "magnet on a rail"]), say = (f: number) => `Toward ${f > 0 ? "larger" : "smaller"} x, with ${num(Math.abs(f))} N`;
    return {
      question: `The stored energy of a ${thing} is ${num(U1)} J at x = ${a} m and ${num(U2)} J at x = ${b} m, and between them it changes along a straight line. What force acts on it there?`,
      right: { text: say(right), value: right, why: `U ${down ? "drops" : "rises"} by ${num(F * step)} J in ${step} m, so the size is ${num(F)} N. The push is downhill, toward less stored energy.` },
      wrong: [
        { text: say(-right), value: -right, why: "The size is right, but that is uphill. Nothing is pushed toward more stored energy.", mistake: "lost-sign", work: [`(${num(U2)} − ${num(U1)}) / ${step} = ${num(-right)}, and the minus sign of F = −dU/dx was left out`] },
        { text: say(Math.sign(right) * F * step), value: right * step, why: `${num(F * step)} J is the whole change of U. The force is the change for each meter, so divide by the ${step} m.`, mistake: "stopped-early", work: [`${num(high)} − ${num(low)} = ${num(F * step)}`] },
        { text: say((Math.sign(right) * high) / step), value: (Math.sign(right) * high) / step, why: `You divided the ${num(high)} J themselves by the way. The value of U says nothing about the force, because it depends on where zero is. Only the change counts.`, mistake: "value-not-slope", work: [`${num(high)} / ${step} = ${num(high / step)}`] },
        { text: say(right / F / F), value: right / F / F, why: "The fraction is upside down. The force is joules for each meter, not meters for each joule.", mistake: "upside-down", work: [`${step} / ${num(F * step)} = ${num(1 / F)}`] },
      ],
      solution: [`Go from x = ${a} to x = ${b}. That is a step of ${step} m, and U ${down ? "drops" : "rises"} by ${num(high)} − ${num(low)} = ${num(F * step)} J.`, `The force is the change of U for each meter: ${num(F * step)} / ${step} = ${num(F)} N.`, `Things are pushed downhill. U gets less toward ${down ? "larger" : "smaller"} x, so the force points there.`],
      sense: "A straight line has the same steepness everywhere, so the force is the same everywhere between the two places.",
      // Another way: 2 kg let go in the middle. Its energy of motion after half a meter comes from the force times the way.
      proof: () => solve((f) => { const v = moving({}, () => [f / 2, 0], (q) => q.t > 0.4995, 0.001); return v.vx * v.vx - (U1 - U2) * (v.x / step); }, right > 0 ? 1e-3 : -100, right > 0 ? 100 : -1e-3),
    };
  }
  if (level === 2) {
    if (r.chance(0.5)) {
      const [a, b, c] = r.pick(TRIPLES), k = r.pick([0.1, 0.5, 1, 1, 2]), ex = a * k, ny = b * k, F = c * k, up1 = r.chance(0.5), up2 = r.chance(0.5);
      if (F > 30) return null;
      const thing = r.pick<readonly [string, string, string]>(F < 3 ? [["a steel ball on a tilted board", "to the east", "to the north"], ["a charged ball on a glass plate", "along x", "along y"], ["a small magnet on a table", "along x", "along y"]] : [["a bowling ball on a slanted floor", "to the east", "to the north"], ["a trunk on an icy slope", "to the east", "to the north"], ["a strong magnet on a steel sheet", "along x", "along y"], ["a loaded cart on a tilted plate", "along x", "along y"]]);
      return {
        question: `The potential energy of ${thing[0]} ${up1 ? "rises" : "drops"} by ${num(ex)} J on each meter ${thing[1]} and ${up1 === up2 ? "" : up2 ? "rises " : "drops "}by ${num(ny)} J on each meter ${thing[2]}. How large is the force on it along the surface?`,
        right: { value: F, why: `Each slope gives one part of the force, ${num(ex)} N and ${num(ny)} N, at a right angle. √(${num(ex)}² + ${num(ny)}²) = ${num(F)} N.` },
        wrong: [
          { value: ex + ny, why: "You added the two parts as if they pointed the same way. They stand at a right angle.", mistake: "plain-adding", work: [`${num(ex)} + ${num(ny)} = ${num(ex + ny)} N`] },
          { value: Math.max(ex, ny), why: "That is only the steeper of the two slopes. The other one pushes as well.", mistake: "left-out", work: [`the larger one: ${num(Math.max(ex, ny))} N`] },
          { value: F * F, why: `${num(F * F)} is the square of the force. The root is still missing.`, mistake: "stopped-early", work: [`${num(ex)}² + ${num(ny)}² = ${num(F * F)}`] },
        ],
        typed: { unit: "N", hint: "One slope, one part of the force. How do you put together two arrows at a right angle?" },
        solution: [`Along the first direction U changes by ${num(ex)} J on each meter. That is a force of ${num(ex)} N, toward the side where U gets less.`, `Along the second direction it is ${num(ny)} N in the same way.`, `The two parts are at a right angle: ${num(ex)}² + ${num(ny)}² = ${num(F * F)}.`, `The root is ${num(F)} N. The arrow points down the steepest way.`],
        sense: `More than the larger part, ${num(Math.max(ex, ny))} N, and less than the sum of both, ${num(ex + ny)} N.`,
        // Another way: try all directions and keep the one in which U drops fastest.
        proof: () => { let best = 0; for (let i = 0; i < 3600; i++) best = Math.max(best, -(up1 ? 1 : -1) * ex * Math.cos((i * Math.PI) / 1800) - (up2 ? 1 : -1) * ny * Math.sin((i * Math.PI) / 1800)); return best; },
      };
    }
    const c = r.pick([1, 2, 3, 4, 5, 6, 8, 10]), x = r.pick([-3, -2, -1.5, -0.5, 0.5, 1.5, 2, 3, 4]), d = r.pick([-8, -5, 0, 0, 5, 10]), F = -2 * c * x, U = c * x * x + d, tail = d === 0 ? "" : ` ${plus(d)}`;
    if (Math.abs(F) > 60) return null;
    const small = c * ((x + 0.01) ** 2 - x * x), at = inside(x);
    return {
      question: `Along a line the potential energy of ${r.pick(["a cart between two springs", "a block on a spring", "a ball on a rubber band", "a cart in a valley"])} is U = ${co(c)}x²${tail}, in joules, with x in meters. What is the force on it at x = ${num(x)} m, with its sign?`,
      right: { text: `${num(F)} N`, value: F, why: `The steepness of x² is 2 x, so dU/dx = ${2 * c} x = ${num(-F)}. The force is minus that: ${num(F)} N, back toward x = 0.` },
      wrong: [
        { text: `${num(-F)} N`, value: -F, why: "That is the steepness itself. The force points downhill, so it gets a minus sign.", mistake: "lost-sign", work: [`dU/dx = 2 × ${c} × ${at} = ${num(-F)}`] },
        { text: `${num(-U)} N`, value: -U, why: `You put x into U itself. That is how much energy is stored there, not how steeply it changes.`, mistake: "value-not-slope", work: [`U = ${c} × ${num(x * x)}${tail} = ${num(U)}`] },
        { text: `${num(F / 2)} N`, value: F / 2, why: "The 2 is missing. When x grows a little, x² grows by 2 x times that little.", mistake: "upside-down", work: [`−${c} × ${at} = ${num(F / 2)}`] },
        { text: `${num(-2 * c * x * x)} N`, value: -2 * c * x * x, why: "The square must lose one x: the steepness of x² is 2 x, not 2 x².", mistake: "upside-down", work: [`−2 × ${c} × ${num(x * x)} = ${num(-2 * c * x * x)}`] },
      ],
      solution: [`Take a small step s. Then x² grows by 2 x s, and a speck s² that we may forget. ${d === 0 ? "" : `The ${num(Math.abs(d))} does not change at all.`}`.trim(), `So U grows by ${c} × 2 x s, and the steepness is ${2 * c} x.`, `The force is minus the steepness: F = −${2 * c} x.`, `At x = ${num(x)} that is −${2 * c} × ${at} = ${num(F)} N.`],
      sense: `Try a step of 0.01 m: U changes by ${num(small)} J, and ${num(small)} / 0.01 is about ${num(-F)}. The curve is a bowl, and the push goes back to its lowest place.`,
      proof: () => -slope((q) => c * q * q + d, x),
    };
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const c = r.pick([1, 2, 3, 4, 5, 8]), far = r.pick([2, 3, 4, 5]), E = c * far * far, m = r.pick([1, 2, 4, 0.5]), x = r.pick([0, 1, 2, 3, 4].filter((q) => q < far)), T = E - c * x * x, v = Math.sqrt((2 * T) / m), turn = r.chance(0.35);
    const thing = r.pick(["cart", "ball", "block", "sled"]), given = `A ${thing} of ${m} kg moves in a valley with U = ${co(c)}x², in joules, with x in meters. Its total energy T + U is ${num(E)} J, and there is no friction.`;
    if (!turn && x === 0) return null;
    return {
      question: turn ? `${given} How far from the middle does it turn around?` : `${given} How fast is it at x = ${x} m?`,
      right: turn ? { value: far, why: `It turns where nothing is left as motion: ${co(c)}x² = ${num(E)}, so x² = ${far * far} and x = ${far} m.` } : { value: v, why: `There U is ${num(c * x * x)} J, so ${num(E)} − ${num(c * x * x)} = ${num(T)} J are motion, and v = √(2 × ${num(T)} / ${m}) = ${num(v)} m/s.` },
      wrong: turn ? [
        { value: far * far, why: `${far * far} is x². The root is still missing.`, mistake: "stopped-early", work: [`${num(E)} / ${c} = ${far * far}`] },
        { value: E / (2 * c), why: `You looked for the place where the force is ${num(E)}. At the turning point it is U that has the value ${num(E)}.`, mistake: "force-for-energy", work: [`${2 * c} x = ${num(E)}`, `x = ${num(E / (2 * c))}`] },
        { value: Math.sqrt((2 * E) / m), why: "That is the top speed in the middle of the valley, in m/s. The question asks for a place.", mistake: "stopped-early", work: [`√(2 × ${num(E)} / ${m}) = ${num(Math.sqrt((2 * E) / m))}`] },
      ] : [
        { value: Math.sqrt((2 * E) / m), why: `You used the whole ${num(E)} J. At x = ${x} a part of it is stored. The gap between the level line and the curve is what is left for motion.`, mistake: "left-out", work: [`√(2 × ${num(E)} / ${m}) = ${num(Math.sqrt((2 * E) / m))} m/s`] },
        { value: Math.sqrt((2 * c * x * x) / m), why: `${num(c * x * x)} J is what is stored there. The motion has the rest of the ${num(E)} J.`, mistake: "left-out", work: [`√(2 × ${num(c * x * x)} / ${m}) = ${num(Math.sqrt((2 * c * x * x) / m))} m/s`] },
        { value: T, why: `${num(T)} J is the energy of motion. Now turn it into a speed.`, mistake: "stopped-early", work: [`${num(E)} − ${num(c * x * x)} = ${num(T)}`] },
        { value: (2 * T) / m, why: "That is v². The root is still missing.", mistake: "stopped-early", work: [`2 × ${num(T)} / ${m} = ${num((2 * T) / m)}`] },
      ],
      typed: { unit: turn ? "m" : "m/s", hint: turn ? "What is its energy of motion at the instant when it turns around?" : "Read U off at this place. The rest of the total is motion." },
      solution: turn ? [`The total stays at ${num(E)} J. Draw it as a level line over the curve of U.`, "The gap between the line and the curve is the energy of motion. Where the two meet the gap is zero, and there it turns around.", `So ${co(c)}x² = ${num(E)}, x² = ${far * far}, x = ${far} m, on both sides.`] : [`At x = ${x} the stored energy is ${c} × ${x}² = ${num(c * x * x)} J.`, `The total is ${num(E)} J everywhere, so the motion has ${num(E)} − ${num(c * x * x)} = ${num(T)} J.`, `½ × ${m} × v² = ${num(T)}, so v² = ${num((2 * T) / m)} and v = ${num(v)} m/s.`],
      sense: turn ? "Beyond that place U alone would be more than the whole energy, and ½ m v² would have to be below zero. That cannot be." : `In the middle it is fastest, with ${num(Math.sqrt((2 * E) / m))} m/s. At ${far} m it stands still for an instant and turns around.`,
      proof: () => { const w = Math.sqrt((2 * E) / m), go = (stop: (b: { x: number; vx: number }) => boolean) => moving({ vx: w }, (b) => [(-2 * c * b.x) / m, 0], stop, (far / w) / 3000); return turn ? go((b) => b.vx <= 0).x : go((b) => b.x >= x).vx; },
    };
  }
  if (kind === 1) {
    const a = r.pick([1, 2, 3, 4, 5]), x = r.pick([0.5, 1, 1.5, 2, 2.5, 3, 4]), b = round(2 * a * x, 6), d = r.pick([0, 3, 7, 12]), thing = r.pick(["a bead between two springs", "a floating magnet", "a charged ball", "a cart between a spring and a slope"]);
    return {
      question: `The potential energy of ${thing} is U = ${co(a)}x² − ${co(b)}x${d ? ` + ${d}` : ""}, in joules, with x in meters. At which x can it stay at rest?`,
      right: { value: x, why: `At rest the force must be zero, so U must be level there: ${2 * a} x − ${num(b)} = 0, and x = ${num(x)} m.` },
      wrong: [
        { value: b / a, why: d ? "There U has the same value as at x = 0. Neither place is level." : "That is where U is zero. Zero energy does not mean zero force: the curve is steep there.", mistake: "value-not-slope", work: [`${co(a)}x² = ${co(b)}x`, `x = ${num(b)} / ${a} = ${num(b / a)}`] },
        { value: (2 * a) / b, why: "The last division went the wrong way around.", mistake: "upside-down", work: [`${2 * a} / ${num(b)} = ${num((2 * a) / b)}`] },
        { value: b, why: `${num(b)} N is the steady part of the force. It must be balanced by the ${2 * a} x of the other part.`, mistake: "left-out", work: [`from −${co(b)}x: ${num(b)}`] },
      ],
      typed: { unit: "m", hint: "Resting means no force. What does no force mean for the curve of U?" },
      solution: ["It stays at rest only where no force acts, and the force is minus the steepness of U.", `The steepness of ${co(a)}x² is ${2 * a} x. The steepness of −${co(b)}x is −${num(b)}.${d ? ` The + ${d} has none.` : ""}`, `So ${2 * a} x − ${num(b)} = 0.`, `x = ${num(b)} / ${2 * a} = ${num(x)} m.`],
      sense: `This is the bottom of the valley. A little to the right U rises, a little to the left it rises too, so it is pushed back from both sides.`,
      proof: () => { let low = -20, high = 40; const U = (q: number) => a * q * q - b * q + d; for (let i = 0; i < 200; i++) { const p = low + (high - low) / 3, q = high - (high - low) / 3; if (U(p) < U(q)) high = q; else low = p; } return (low + high) / 2; },
    };
  }
  const a = r.pick([1, 2, 3, 4, 5]), x = r.pick([1, 2, 3, 4]), y = r.pick([-3, -2, -1, 1, 2, 3, 5]), along = r.pick(["x", "y"] as const), Fx = -2 * a * x * y, Fy = -a * x * x, F = along === "x" ? Fx : Fy, other = along === "x" ? Fy : Fx, U = a * x * x * y, up = inside;
  if (F === 0) return null;
  return {
    question: `On a made-up landscape the potential energy of a ball is U = ${co(a)}x² y, in joules, with x and y in meters. The ball is at x = ${x}, y = ${num(y)}. What is the part of the force along ${along}, with its sign?`,
    right: { text: `${num(F)} N`, value: F, why: along === "x" ? `Hold y still. Then x² grows by 2 x s, so ∂U/∂x = 2 × ${a} × ${x} × ${up(y)} = ${num(-F)}. The force is minus that.` : `Hold x still. Then ${co(a)}x² = ${a * x * x} is a fixed number, and that is ∂U/∂y. The force is minus that.` },
    wrong: [
      { text: `${num(-F)} N`, value: -F, why: "That is the slope itself. The force is minus the slope, because the push goes downhill.", mistake: "lost-sign", work: [`∂U/∂${along} = ${num(-F)}`] },
      { text: `${num(other)} N`, value: other, why: `That is the part along ${along === "x" ? "y" : "x"}. For ${along} you change ${along} and hold the other one still.`, mistake: "wrong-share", work: [`−∂U/∂${along === "x" ? "y" : "x"} = ${num(other)}`] },
      { text: `${num(-U)} N`, value: -U, why: "You put the place into U itself. That gives the stored energy, not its steepness.", mistake: "value-not-slope", work: [`${a} × ${x}² × ${up(y)} = ${num(U)}`] },
      { text: `${num(Fx + Fy)} N`, value: Fx + Fy, why: "You added both parts. They are two parts of an arrow, along x and along y, and the question asks for one of them.", mistake: "plain-adding", work: [`${num(Fx)} ${plus(Fy)} = ${num(Fx + Fy)}`] },
    ],
    solution: along === "x" ? [`Take a small step s along x and hold y still. Then y is only a fixed number, ${num(y)}.`, "x² grows by 2 x s, and the speck s² may be forgotten.", `So U grows by ${a} × 2 x s × y. Divide by s: ∂U/∂x = ${2 * a} x y = ${2 * a} × ${x} × ${up(y)} = ${num(-F)}.`, `The force is minus the slope: ${num(F)} N.`] : [`Take a small step s along y and hold x still. Then ${co(a)}x² is only a fixed number, ${a} × ${x * x} = ${a * x * x}.`, `U grows by ${a * x * x} × s. Divide by s: ∂U/∂y = ${a * x * x}.`, `The force is minus the slope: ${num(F)} N. Here it is the same for every y.`],
    sense: `The whole force has two parts, ${num(Fx)} N along x and ${num(Fy)} N along y. Together they point down the steepest way.`,
    proof: () => -(along === "x" ? slope((q) => a * q * q * y, x) : slope((q) => a * x * x * q, y)),
  };
};

/** One number for each point: gravitational potential, volts, and the way back to the field. */
const makePotential = (r: Random, level: Level): Made | null => {
  if (level === 1) {
    const kind = r.int(0, 2);
    if (kind === 0) {
      const d1 = r.int(2, 9), d2 = r.not(2, 9, [d1]), p1 = r.int(1, 9), p2 = r.int(1, 9), A = p1 * d1, B = p2 * d2, mass = r.chance(0.5), s1 = mass ? -1 : r.sign(), s2 = mass ? -1 : r.sign(), sum = s1 * p1 + s2 * p2;
      if (sum === 0) return null;
      const what = mass ? r.pick([["one planet", "a second planet"], ["one star", "a second star"], ["one asteroid", "a second asteroid"]] as const) : (["one charge", "a second charge"] as const), unit = mass ? "J/kg" : "J/C", tell = (n: number, s: number) => (mass ? `G M = ${n}` : `k q = ${s < 0 ? "−" : "+"}${n}`), near = Math.min(d1, d2), first = s1 * p1, second = s2 * p2;
      const square = (s1 * A) / d1 ** 2 + (s2 * B) / d2 ** 2, one = (s1 * A + s2 * B) / near;
      return {
        question: `You are ${d1} away from ${what[0]} with ${tell(A, s1)} and ${d2} away from ${what[1]} with ${tell(B, s2)}, which lies in quite another direction. In these easy units, what is the potential φ at your place, in J for each ${mass ? "kilogram" : "coulomb"}?`,
        right: { text: `${num(sum)} ${unit}`, value: sum, why: `The two give ${num(first)} and ${num(second)}. Potentials are plain numbers, so they add up to ${num(sum)}.` },
        wrong: r.shuffle([
          { text: `${num(square)} ${unit}`, value: square, why: "You divided by the distance squared. That belongs to the pull. The potential goes with 1/r.", mistake: "force-for-energy", work: [`${num(s1 * A)}/${d1 * d1} ${s2 < 0 ? "−" : "+"} ${B}/${d2 * d2} = ${num(square)}`] },
          { text: `${num(-sum)} ${unit}`, value: -sum, why: mass ? "The size is right. But zero is very far away, and near a mass you are down in a valley, so the number is below zero." : "Each number has the sign of its charge. You turned them around.", mistake: "lost-sign", work: [`${num(-first)} ${plus(-second)} = ${num(-sum)}`] },
          { text: `${num(first - second)} ${unit}`, value: first - second, why: "You took one from the other, perhaps because they lie on different sides. A potential has no direction, so the numbers add with their own signs.", mistake: "plain-adding", work: [`${num(first)} ${plus(-second)} = ${num(first - second)}`] },
          { text: `${num(one)} ${unit}`, value: one, why: `You used the distance ${near} for both. Each one has its own.`, mistake: "left-out", work: [`(${num(s1 * A)} ${plus(s2 * B)}) / ${near} = ${num(one)}`] },
        ]),
        solution: [`The first gives ${mass ? "−G M / r" : "k q / r"} = ${num(s1 * A)} / ${d1} = ${num(first)}.`, `The second gives ${num(s2 * B)} / ${d2} = ${num(second)}. In which direction it lies does not matter.`, `φ = ${num(first)} ${plus(second)} = ${num(sum)} J for each ${mass ? "kilogram" : "coulomb"}.`],
        sense: mass ? "Every further mass digs the valley a little deeper, never less deep." : "A plus charge makes a hill in the landscape, a minus charge a valley. Here they lie on top of each other.",
        proof: () => { const climb = (c: number, d: number) => area((q) => c / (q * q), d, 20 * d, 6000) + area((q) => c / (q * q), 20 * d, 2000 * d, 12000); return climb(s1 * A, d1) + climb(s2 * B, d2); },
      };
    }
    if (kind === 1) {
      const [V, what] = r.pick([[1.5, "A flashlight battery"], [9, "A square battery"], [12, "A car battery"], [3.7, "A phone battery"], [24, "A truck's battery"], [400, "An electric car's battery"], [48, "An electric scooter's battery"], [36, "An electric bicycle's battery"]] as const), q = r.pick([2, 5, 10, 20, 40, 60, 100, 300]);
      return {
        question: `${what} gives ${V} volts. How much energy does it hand to ${q} coulombs of charge that pass through?`,
        right: { value: V * q, why: `A volt is a joule for each coulomb: ${V} × ${q} = ${num(V * q)} J.` },
        wrong: [
          { value: V, why: `${V} J is what one coulomb gets. There are ${q} of them.`, mistake: "stopped-early", work: [`${V} volts, so ${V} J`] },
          { value: V / q, why: "You divided. More charge at the same voltage must carry more energy.", mistake: "upside-down", work: [`${V} / ${q} = ${num(V / q)}`] },
          { value: (V * q) / 2, why: "There is no ½ here. Every coulomb gets the full number of volts, the first like the last.", mistake: "upside-down", work: [`½ × ${V} × ${q} = ${num((V * q) / 2)} J`] },
        ],
        typed: { unit: "J", hint: "What does one volt mean for one coulomb?" },
        solution: [`${V} volts mean ${V} joules for each coulomb.`, `For ${q} coulombs that is ${V} × ${q} = ${num(V * q)} J.`],
        sense: "It is like height. The volts say how high the hill is, the coulombs say how much rolls down.",
        proof: () => { let sum = 0; for (let i = 0; i < 1000; i++) sum += (q / 1000) * V; return sum; },
      };
    }
    const V = r.pick([1.5, 3, 6, 9, 12, 24, 60, 100]), mm = r.pick([0.5, 1, 2, 3, 4, 5, 10]), E = V / (mm / 1000), wide = String(mm / 1000);
    return {
      question: `Two flat metal plates stand ${mm} mm apart. A battery keeps ${V} volts between them. How strong is the field between the plates?`,
      right: { value: E, why: `The potential climbs evenly by ${V} volts in ${wide} m, so the slope is ${V} / ${wide} = ${num(E)} volts per meter.` },
      wrong: [
        { value: V / mm, why: `That is volts per millimeter. A meter has a thousand of them.`, mistake: "stopped-early", work: [`${V} / ${mm} = ${num(V / mm)}`] },
        { value: (V * mm) / 1000, why: "You multiplied. The same climb over a shorter way must be steeper.", mistake: "upside-down", work: [`${V} × ${wide} = ${num((V * mm) / 1000)}`] },
        { value: V, why: "The volts are the height of the climb. The field is its steepness, volts for each meter.", mistake: "value-not-slope", work: [`${V} volts, so ${V}`] },
      ],
      typed: { unit: "V/m", hint: "The field is the slope of the potential: the climb divided by the way in meters." },
      solution: [`Between wide plates the field is the same everywhere, so the potential is an even ramp.`, `It climbs ${V} volts over ${mm} mm, which is ${wide} m.`, `Slope = ${V} / ${wide} = ${num(E)} volts per meter. That is also ${num(E)} N on each coulomb.`],
      sense: "Air stands up to about 3 million volts per meter before it sparks, so nothing jumps across here.",
      proof: () => solve((e) => area(() => e, 0, mm / 1000, 50) - V, 0, 1e7),
    };
  }
  if (level === 2) {
    if (r.chance(0.6)) {
      const [x, y, d] = r.pick(TRIPLES.slice(0, 6)), k = r.pick([1, 2, 3, 4, 5]), gm = k * d ** 3, along = r.pick(["x", "y"] as const), mine = along === "x" ? x : y, other = along === "x" ? y : x, sx = r.sign(), sy = r.sign(), where = along === "x" ? sx : sy, g = -where * k * mine;
      if (gm > 60000) return null;
      return {
        question: `A mass with G M = ${num(gm)} sits at the origin, with distances in meters and the field in N/kg. You are at x = ${num(sx * x)}, y = ${num(sy * y)}, z = 0. What is the ${along} part of the field, with its sign?`,
        right: { text: `${num(g)} N/kg`, value: g, why: `r = ${d}, and G M ${along} / r³ = ${num(gm)} × ${mine} / ${num(d ** 3)} = ${k * mine}. It points back toward the mass, so the sign is ${g < 0 ? "minus" : "plus"}.` },
        wrong: [
          { text: `${num(-g)} N/kg`, value: -g, why: "The size is right, but this points away from the mass. Gravity pulls toward it.", mistake: "lost-sign", work: [`${num(gm)} × ${where < 0 ? `(−${mine})` : mine} / ${num(d ** 3)} = ${num(-g)}`] },
          { text: `${num(Math.sign(g) * k * d)} N/kg`, value: Math.sign(g) * k * d, why: `That is the whole field, G M / r². Only ${mine} of its ${d} parts point along ${along}.`, mistake: "wrong-share", work: [`${num(gm)} / ${d}² = ${k * d}`] },
          { text: `${num(Math.sign(g) * k * other)} N/kg`, value: Math.sign(g) * k * other, why: `That is the share along ${along === "x" ? "y" : "x"}. For the ${along} part the ${along} goes on top.`, mistake: "wrong-share", work: [`${num(gm)} × ${other} / ${num(d ** 3)} = ${k * other}`] },
          { text: `${num((Math.sign(g) * gm) / d)} N/kg`, value: (Math.sign(g) * gm) / d, why: "That is the size of the potential, G M / r. The field is its slope.", mistake: "force-for-energy", work: [`${num(gm)} / ${d} = ${num(gm / d)}`] },
        ],
        solution: [`The distance is r = √(${x}² + ${y}²) = ${d}, so r³ = ${num(d ** 3)}.`, `The slope of φ = −G M / r along ${along} gives g${along} = −G M ${along} / r³.`, `The size is ${num(gm)} × ${mine} / ${num(d ** 3)} = ${k * mine}.`, `Your ${along} is ${where < 0 ? "below" : "above"} zero, and the pull goes back toward the origin. So it is ${num(g)} N/kg.`],
        sense: `The parts have the sizes ${k * x} and ${k * y}. By Pythagoras they make ${k * d}, and that is G M / r² = ${num(gm)} / ${d * d}.`,
        proof: () => -slope((q) => -gm / (along === "x" ? Math.hypot(q, y) : Math.hypot(x, q)), where * mine),
      };
    }
    const a = 100 * r.int(-5, 9), b = 100 * r.not(-6, 8, [a / 100]), q = r.pick([2, 3, 4, 5, 6, 8]), W = (q * (b - a)) / 1000;
    return {
      question: `In the field of some charged plates the potential is ${num(a)} volts at A and ${num(b)} volts at B. You carry a charge of +${q} millionths of a coulomb slowly from A to B. How much work do you do, with its sign? (1 mJ is a thousandth of a joule.)`,
      right: { text: `${num(W)} mJ`, value: W, why: `Each coulomb would cost ${num(b)} − ${inside(a)} = ${num(b - a)} J, and you carry ${q} millionths of one.` },
      wrong: [
        { text: `${num(-W)} mJ`, value: -W, why: `You took A minus B. That is the work of the field. Your push is opposite to the field's, so your work is B minus A.`, mistake: "lost-sign", work: [`${num(a)} − ${inside(b)} = ${num(a - b)} volts`, `${q} × ${inside(a - b)} = ${num(q * (a - b))} millionths of a joule`] },
        { text: `${num((q * b) / 1000)} mJ`, value: (q * b) / 1000, why: b === 0 ? "The number at B alone says nothing. It depends on where zero was chosen." : `You used only the ${num(b)} volts at B. The start at A counts too.`, mistake: b === 0 ? "zero-is-nothing" : "left-out", work: [`${q} × ${inside(b)} = ${num(q * b)} millionths of a joule`] },
        { text: `${num((q * (a + b)) / 1000)} mJ`, value: (q * (a + b)) / 1000, why: "You added the two potentials. Only their difference matters, as with two heights.", mistake: "lost-sign", work: [`${num(a)} ${plus(b)} = ${num(a + b)}`, `${q} × ${inside(a + b)} = ${num(q * (a + b))} millionths of a joule`] },
      ],
      solution: ["The potential is the energy of each coulomb, so U = q φ at both places.", `From A to B each coulomb would gain ${num(b)} − ${inside(a)} = ${num(b - a)} J.`, `You carry only ${q} millionths of a coulomb: ${q} × ${inside(b - a)} = ${num(q * (b - a))} millionths of a joule, and that is ${num(W)} mJ.`],
      sense: W > 0 ? "B is higher in the landscape of a plus charge, so you have to push." : "B is lower in the landscape of a plus charge. The field pulls it along, and you hold it back.",
      proof: () => { let sum = 0; for (let i = 0; i < 500; i++) sum -= (q / 1000) * (-(b - a) / 500); return sum; },
    };
  }
  if (r.chance(0.4)) {
    const V = r.pick([20, 50, 80, 100, 150, 200, 250, 300, 400, 500, 800, 1000]), v = Math.sqrt((2 * CHARGE * V) / ELECTRON), place = r.pick(V < 300 ? ["In a small electron gun", "In an old radio tube", "Between two plates in empty space"] : ["In the tube of an old oscilloscope", "In a small electron microscope", "Between two plates in empty space"]);
    return {
      question: `${place} an electron starts from rest and falls through ${num(V)} volts. Its charge is 1.602 × 10⁻¹⁹ C and its mass 9.109 × 10⁻³¹ kg. How fast does it get, in millions of meters a second?`,
      right: { value: v / 1e6, why: `q V = ½ m v², so v = √(2 q V / m) = ${num(v)} m/s, which is ${num(v / 1e6)} million.` },
      wrong: [
        { value: v / 1e6 / Math.SQRT2, why: "The 2 got lost. In ½ m v² = q V it comes from the ½.", mistake: "upside-down", work: [`√(q V / m) = ${num(v / Math.SQRT2)} m/s`] },
        { value: (v * v) / 1e6, why: "That is the square of the speed. The root is still missing.", mistake: "stopped-early", work: [`2 q V / m = ${num(v * v)}`, `in millions: ${num((v * v) / 1e6)}`] },
        { value: 0.593 * V, why: `You let the speed grow evenly with the volts. The energy does, but the speed goes with the root.`, mistake: "grows-evenly", work: ["at 1 volt it gets 0.593 million m/s", `${num(V)} times that: ${num(0.593 * V)} million m/s`] },
      ],
      typed: { unit: "million m/s", hint: "The energy is charge times volts. All of it becomes ½ m v²." },
      solution: [`Each coulomb would get ${num(V)} J, so the electron gets q V = 1.602 × 10⁻¹⁹ × ${num(V)} = ${num(CHARGE * V)} J.`, `All of it becomes motion: ½ m v² = ${num(CHARGE * V)} J.`, `v² = 2 × ${num(CHARGE * V)} / (9.109 × 10⁻³¹) = ${num(v * v)}.`, `v = ${num(v)} m/s, or ${num(v / 1e6)} million m/s.`],
      sense: `That is ${num((100 * v) / 2.998e8, 2)}% of light speed. The electron is so light that a few volts make it race. How the field runs on the way does not matter, only the volts.`,
      proof: () => { const d = 0.01, a = (CHARGE * V) / d / ELECTRON; return moving({}, () => [a, 0], (b) => b.x >= d, (2 * d) / v / 20000).vx / 1e6; },
    };
  }
  if (r.chance(0.5)) {
    const [a1, a2, b1, b2] = [r.pick([4, 5, 6, 8, 10]), r.pick([4, 5, 6, 8, 10]), r.pick([1, 2, 3, 4]), r.pick([2, 3, 4, 5])], A = r.pick([12, 24, 36, 48, 60, 120]), B = r.pick([12, 24, 36, 48, 60, 120]), pa = -A / a1 - B / a2, pb = -A / b1 - B / b2, v = Math.sqrt(2 * (pa - pb));
    // The two distances must fit one pair of stars, and a rock at rest must be able to fall there.
    if (pa - pb < 3 || Math.max(Math.abs(a1 - a2), Math.abs(b1 - b2)) >= Math.min(a1 + a2, b1 + b2)) return null;
    return {
      question: `Two stars that stay in place have G M = ${A} and G M = ${B} in easy units, with meters and seconds. A rock is let go at rest at A, ${a1} from the first and ${a2} from the second. Later it flies past B, ${b1} from the first and ${b2} from the second. How fast is it there?`,
      right: { value: v, why: `φ is ${num(pa)} at A and ${num(pb)} at B. Each kilogram gains the drop of ${num(pa - pb)} J, and √(2 × ${num(pa - pb)}) = ${num(v)} m/s.` },
      wrong: [
        { value: Math.sqrt(-2 * pb), why: "You used only the potential at B. At A it was already below zero, so the drop is smaller.", mistake: "left-out", work: [`√(2 × ${num(-pb)}) = ${num(Math.sqrt(-2 * pb))} m/s`] },
        ...(b1 < a1 ? [{ value: Math.sqrt(2 * (A / b1 - A / a1)), why: "You counted only the first star. The potentials of both add up.", mistake: "left-out", work: [`${A}/${b1} − ${A}/${a1} = ${num(A / b1 - A / a1)}`, `√(2 × ${num(A / b1 - A / a1)}) = ${num(Math.sqrt(2 * (A / b1 - A / a1)))} m/s`] }] : []),
        { value: pa - pb, why: `${num(pa - pb)} J is the energy each kilogram has gained. Now turn it into a speed.`, mistake: "stopped-early", work: [`${num(pa)} − (${num(pb)}) = ${num(pa - pb)}`] },
        { value: Math.sqrt(pa - pb), why: "The 2 got lost. In ½ v² = drop of φ it comes from the ½.", mistake: "upside-down", work: [`√${num(pa - pb)} = ${num(Math.sqrt(pa - pb))} m/s`] },
      ],
      typed: { unit: "m/s", hint: "You need no arrows and no path. Work out one number for A and one for B." },
      solution: [`At A: φ = −${A}/${a1} − ${B}/${a2} = ${num(pa)} J for each kilogram.`, `At B: φ = −${A}/${b1} − ${B}/${b2} = ${num(pb)} J for each kilogram.`, `From A to B it drops by ${num(pa)} − (${num(pb)}) = ${num(pa - pb)} J, and that becomes motion: ½ v² = ${num(pa - pb)}.`, `v = √(2 × ${num(pa - pb)}) = ${num(v)} m/s. The mass of the rock drops out.`],
      sense: "The path may be a wild curve. It does not matter, since only the two ends count.",
      proof: () => { const pull = (gm: number, from: number, to: number) => area((q) => gm / (q * q), to, from, 3000); return solve((w) => w * w - 2 * (pull(A, a1, b1) + pull(B, a2, b2)), 0, 100); },
    };
  }
  const [y, one, two] = r.pick([[12, [5, 13], [9, 15]], [12, [9, 15], [16, 20]], [12, [5, 13], [16, 20]], [8, [6, 10], [15, 17]], [4, [3, 5], [3, 5]], [3, [4, 5], [4, 5]]] as const);
  const [near, far] = r.chance(0.5) ? [one, two] : [two, one], [x, d] = near, k1 = r.int(1, 5), k2 = r.int(1, 5), u = x + far[0], gm1 = k1 * d ** 3, gm2 = k2 * far[1] ** 3, gx = -k1 * x + k2 * far[0];
  if (gx === 0 || gm1 > 40000 || gm2 > 40000) return null;
  return {
    question: `A mass with G M = ${num(gm1)} sits at x = 0, y = 0, another with G M = ${num(gm2)} at x = ${u}, y = 0. You are at x = ${x}, y = ${y}, with distances in meters and the field in N/kg. What is the x part of the whole field, with its sign?`,
    right: { text: `${num(gx)} N/kg`, value: gx, why: `The first pulls with −${k1 * x} along x, the second with +${k2 * far[0]}. Together ${num(gx)}.` },
    wrong: [
      { text: `${num(-k1 * x - k2 * far[0])} N/kg`, value: -k1 * x - k2 * far[0], why: "The second mass is on your right, so it pulls toward plus. You gave it a minus.", mistake: "lost-sign", work: [`−${k1 * x} − ${k2 * far[0]} = ${num(-k1 * x - k2 * far[0])}`] },
      { text: `${num(-k1 * d + k2 * far[1])} N/kg`, value: -k1 * d + k2 * far[1], why: "You took the whole pulls, G M / r². Both are slanted, and only a share of each lies along x.", mistake: "wrong-share", work: [`${num(gm1)}/${d}² = ${k1 * d} and ${num(gm2)}/${far[1]}² = ${k2 * far[1]}`, `−${k1 * d} + ${k2 * far[1]} = ${num(-k1 * d + k2 * far[1])}`] },
      { text: `${num(-k1 * x)} N/kg`, value: -k1 * x, why: "That is the part of the first mass alone. The second one pulls too.", mistake: "left-out", work: [`−${num(gm1)} × ${x} / ${num(d ** 3)} = −${k1 * x}`] },
      { text: `${num((k1 + k2) * -y)} N/kg`, value: -(k1 + k2) * y, why: "That is the part along y, where both pull down.", mistake: "wrong-share", work: [`−${k1 * y} − ${k2 * y} = ${num(-(k1 + k2) * y)}`] },
    ],
    solution: [`First mass: r = ${d}, r³ = ${num(d ** 3)}. Its x part is −${num(gm1)} × ${x} / ${num(d ** 3)} = −${k1 * x}, to the left, toward it.`, `Second mass: it lies ${u} − ${x} = ${far[0]} to your right, so r = √(${far[0]}² + ${y}²) = ${far[1]} and r³ = ${num(far[1] ** 3)}.`, `Its x part is +${num(gm2)} × ${far[0]} / ${num(far[1] ** 3)} = +${k2 * far[0]}, to the right.`, `Parts along the same axis add with their signs: −${k1 * x} + ${k2 * far[0]} = ${num(gx)} N/kg.`],
    sense: `It is the slope of φ = −${num(gm1)}/r₁ − ${num(gm2)}/r₂ with a minus sign. The ${gx > 0 ? "second" : "first"} mass wins along x.`,
    proof: () => -slope((q) => -gm1 / Math.hypot(q, y) - gm2 / Math.hypot(q - u, y), x),
  };
};

/** Fields and potentials without calculation: shells, zeros, maps, and what a field really is. */
const makeFields = fromCases({
  1: [
    (r) => {
      const [hollow, thing, spot] = [r.pick(["a hollow moon", "a hollow iron planet", "a huge hollow space station shaped like a ball"]), r.pick(["a wrench", "a bag of nuts", "a glove", "a flashlight"]), r.pick(["close to the wall", "halfway between the middle and the wall", "a hand's width from the wall"])];
      return {
        question: `An astronaut floats inside ${hollow}, whose wall is equally thick all around. She lets go of ${thing} ${spot}. What does the gravity of the wall do to it?`,
        right: ["Nothing, it stays where it is", "The pieces of the wall pull from all sides, and for gravity these pulls cancel at every place inside."],
        wrong: [["It drifts to the nearest wall", "The near pieces pull harder, but on the other side there are many more of them. The two balance exactly.", "left-out"], ["It drifts to the middle", "There is nothing in the middle that could pull. That picture is right only for someone outside.", "outside-rule-inside"]],
        solution: ["Look from the thing along a thin cone to both sides.", "Where the wall is farther away, the cone meets more of it, just as much more as each piece pulls less.", "So the two sides cancel for every direction, and nothing is left over."],
        sense: "The potential inside is the same everywhere. It is a plain without any slope, so nothing rolls.",
        because: "Count with the potential instead. The sum of −G dm / r over the whole wall comes out the same at every place inside. Where nothing changes, nothing is pushed.",
      };
    },
    (r) => {
      const [m, big] = r.pick([[1, 3], [2, 10], [0.5, 4], [1, 50]] as const), g = r.pick([3.7, 8.9, 24.8, 1.6]);
      return {
        question: `Somewhere the gravitational field is ${g} N/kg. You put a stone of ${m} kg there, and then one of ${big} kg at the same spot. What is different?`,
        right: ["The force on the stone, but not the field", `The field belongs to the place. The force is mass times field, so it is ${num(big / m)} times as large.`],
        wrong: [[`The field, which gets ${num(big / m)} times as large`, "The field is the force on each kilogram. More kilograms make more force, not more force per kilogram.", "force-for-energy"], ["Nothing, because the place is the same", "The field is the same. But each kilogram is pulled, and now there are more of them.", "left-out"]],
        solution: ["The field says how strongly each kilogram would be pulled at this place. It is made by the planets around, not by the stone.", `The force on a stone is F = m g: ${m} × ${g} = ${num(m * g)} N and ${big} × ${g} = ${num(big * g)} N.`, "So the field stays, and the force changes."],
        sense: "Dropped there, both stones would speed up in the same way.",
        because: "Divide each force by its own mass, and both times the same number comes out.",
      };
    },
    (r) => {
      const [a, b] = r.pick([["left", "right"], ["west", "east"], ["bottom", "top"]] as const), hi = r.pick([12, 20, 50, 100]), lo = r.pick([0, -10, -30]), who = r.pick(["A plus charge", "A small charge with a plus sign"]);
      return {
        question: `In a box the electric potential is ${hi} volts at the ${a} end and ${num(lo)} volts at the ${b} end. ${who} is let go in between. Which way is it pushed?`,
        right: [`Toward the ${b} end`, "The field points down the slope of the potential, from high to low, and a plus charge follows it."],
        wrong: [[`Toward the ${a} end, where the volts are higher`, "That would be uphill. A plus charge rolls down in the landscape of volts.", "lost-sign"], [lo === 0 ? `Nowhere, because the potential is zero at the ${b} end` : "To the place where the potential is zero, and there the push ends", "Zero volts is only a number that somebody chose. The slope is what pushes, and it is there all the way from end to end.", "zero-is-nothing"]],
        solution: ["The field is minus the slope of the potential.", `The potential falls from the ${a} end to the ${b} end, so the field points to the ${b} end.`, "The force on a plus charge points along the field."],
        sense: "In the wires outside a battery the current runs from plus to minus for the same reason.",
        because: `Its energy q φ gets smaller on the way to the ${b} end. This energy turns into motion, so that is the way it speeds up.`,
      };
    },
    (r) => {
      const v = r.pick([1.5, 9, 12]);
      return {
        question: `A battery is marked ${v} volts. What does this number tell you?`,
        right: [`Each coulomb that passes through gets ${v} joules`, "A volt is one joule for each coulomb. It is a height in the landscape of charges."],
        wrong: [[`There are ${v} joules in the battery`, "How much is in it also depends on how many coulombs it can push. A small and a large battery can have the same volts.", "force-for-energy"], [`It pushes each charge with ${v} newtons`, "The push depends on how the wires and plates are laid out, because the field is volts for each meter.", "value-not-slope"]],
        solution: ["The potential is energy for each unit of charge.", `So ${v} volts mean ${v} joules for each coulomb.`, "The total energy is this number times the charge. The push on a coulomb is this number divided by the way over which it falls."],
        sense: "A row of two such batteries gives twice the height for each coulomb.",
        because: "A joule is a volt times a coulomb. With only the volts given, neither the joules nor the newtons can be known.",
      };
    },
  ],
  2: [
    (r) => {
      const n = r.pick([2, 3, 4, 5]);
      return {
        question: `You float inside a hollow planet. Along a thin double cone, the wall on one side is ${n} times as far away as on the other. How do the two pulls compare?`,
        right: ["They are equally strong", `The far side has ${n * n} times as much wall in the cone, and each piece of it pulls 1/${n * n} as hard.`],
        wrong: [[`The near side pulls ${n * n} times as hard`, `That is true for two equal pieces. But the cone meets ${n * n} times as much wall on the far side.`, "left-out"], [`The near side pulls ${n} times as hard`, `The cone gets wider in both directions, so the far patch is ${n} times ${n} times as large. And the pull falls with the square too.`, "grows-evenly"]],
        solution: [`${n} times as far, the cone is ${n} times as wide and ${n} times as high. So it meets ${n} × ${n} = ${n * n} times as much wall.`, `The pull of each piece falls off with the square of the distance: 1/${n * n}.`, `${n * n} × 1/${n * n} = 1. The two pulls are equally strong and point in opposite directions.`],
        sense: "This works in each direction and at each place inside. That is why nothing pulls you there.",
        because: "It works only because gravity falls off with the same square with which surfaces grow. The potential inside is flat for just this reason.",
      };
    },
    (r) => {
      const [a, b] = r.pick([["two equal planets", "planet"], ["two equal stars", "star"], ["two equal moons", "moon"], ["two equal lead balls in empty space", "ball"]] as const);
      return {
        question: `A probe is exactly halfway between ${a}. What about the field and the potential there?`,
        right: ["The field is zero, the potential is below zero", "The two pulls are opposite arrows and cancel. The two potentials are both negative numbers and add up."],
        wrong: [["Both are zero", `The pulls cancel, but the potentials do not. It would take work to carry the probe far away from both.`, "zero-is-nothing"], ["The field is twice that of one alone, and the potential too", "Potentials add as numbers, but the pulls are arrows, and here they point in opposite directions.", "plain-adding"]],
        solution: [`Each ${b} pulls toward itself. The arrows are equally long and opposite, so the field is zero.`, `Each ${b} gives a potential −G M / r. Two negative numbers add up to a larger negative one.`, "So the probe is not pulled, and yet it sits in a valley: to leave both, one has to pay."],
        sense: "Zero field means that the potential is level at this point, like on the pass between two valleys.",
        because: "Go a little toward one side: that one now pulls more. So the slope is zero only just in the middle, while the height there is still far below zero.",
      };
    },
    (r) => {
      const [map, line] = r.pick([["a hiking map", "lines of equal height"], ["a map of volts between some charged plates", "lines of equal potential"], ["a map of the gravitational potential near two stars", "lines of equal potential"]] as const);
      return {
        question: `On ${map} you see ${line}. In one place they lie close together, in another far apart. Where is the ${map === "a hiking map" ? "pull along the ground" : "field"} stronger, and which way does it point?`,
        right: ["Where they are close together, and straight across the lines, downhill", "Close lines mean a steep slope. Along a line nothing changes, so there is no pull that way."],
        wrong: [["Where the numbers on the lines are highest, along the lines", "The numbers alone do not pull. And along a line the potential stays the same, so there is no slope that way.", "value-not-slope"], ["Where they are close together, straight across the lines, uphill", "Close together is right. But things are pushed toward lower values.", "lost-sign"]],
        solution: ["The field is the slope of the potential, taken downhill.", "Between neighboring lines the potential always changes by the same step. Close lines mean this step on a short way, so a steep slope.", "Walking along a line changes nothing. The steepest way is straight across, and the field points down that way."],
        sense: "Rain on a hillside runs straight across the lines of equal height, and fastest where they are crowded.",
        because: "Moving a thing along a line costs no work. So the field can have no part in that direction, and all of it must lie across.",
      };
    },
    (r) => {
      const d = r.pick([10, 20, 40]);
      return {
        question: `A charge of +1 unit and a charge of −1 unit are ${d} cm apart. In the middle between them the potential is zero. What does a plus charge feel there?`,
        right: ["A push toward the minus charge", "The potential falls all the way from plus to minus. In the middle it passes through zero, and it is still steep."],
        wrong: [["Nothing, because the potential is zero", "Zero is only the number at this point. Just beside it the number is different, so there is a slope.", "zero-is-nothing"], ["Nothing, because plus and minus cancel", "They cancel in the potential. The two forces both point toward the minus charge: one pushes, one pulls.", "plain-adding"]],
        solution: ["The plus charge gives a positive potential, the minus charge an equally large negative one. The sum in the middle is zero.", "A step toward the minus charge makes the sum negative, a step toward the plus charge makes it positive.", "So the potential has a slope there, and the push goes downhill, toward the minus charge."],
        sense: "A staircase from the cellar to the roof passes the height zero at the front door, and there it is as steep as anywhere.",
        because: "Add the arrows: the plus charge pushes away from itself, the minus charge pulls to itself. Both point the same way.",
      };
    },
    (r) => {
      const [box, inside] = r.pick([["A closed metal box", "near one corner"], ["A metal ball with nothing in it", "close to its wall"], ["A big wire cage that a person can stand in", "in the middle of it"]] as const), V = r.pick([5000, 10000, 100000]);
      return {
        question: `${box} is charged up. Everywhere inside, the potential is then the same, ${num(V)} volts. A tiny plus charge, too small to disturb the rest, hangs on a thread ${inside}. What push does it feel?`,
        right: ["None at all", "A push needs a slope, and inside the potential is level."],
        wrong: [[`A very strong one, because of the ${num(V)} volts`, "The volts say how high it is there, not how steep. A high plain does not push.", "value-not-slope"], ["A push outward, because outside the potential is lower", "It is lower outside, that is true. But the drop is outside the wall. Where the charge hangs, a small step in any direction changes nothing.", "value-not-slope"]],
        solution: ["The field is the slope of the potential, taken downhill.", "Take a small step from the charge in any direction. The potential is the same there, so the slope is zero.", "No slope means no field, and no field means no push."],
        sense: "People stand in such a cage while sparks as long as a car hit it from outside, and they feel nothing.",
        because: "Moving the charge about inside costs no work, because its energy q φ is the same everywhere. Something that pushed it would have to do work.",
      };
    },
    (r) => {
      const [map, more, field] = r.pick([["the gravitational potential around a planet", "50 J/kg", "the gravitational field"], ["the potential between two charged plates", "100 volts", "the electric field"], ["the potential near two stars", "20 J/kg", "the gravitational field"]] as const), who = r.pick(PEOPLE);
      return {
        question: `${who} has a map of ${map} and adds the same ${more} to the number at every single point. What does the new map say about ${field}?`,
        right: ["Just the same as the old one", "Between any two points the difference is what it was. So every slope is what it was."],
        wrong: [["It is stronger everywhere", "The numbers are higher, but nothing has become steeper. Only the steepness is the field.", "value-not-slope"], ["It is zero at other places than before", "The potential is zero at other places now. But the field is zero where the map is level, and those places have not moved.", "zero-is-nothing"]],
        solution: ["Take two points close together and subtract their numbers. The added amount is in both, so it cancels.", "So the difference divided by the step, the slope, is as before.", `The slopes are ${field}. It has not changed at any point.`],
        sense: "Measure all mountains from the bottom of the sea instead of its surface, and no slope gets steeper.",
        because: "Nothing in the world was changed, only the way of counting. A force that can be measured cannot depend on that.",
      };
    },
  ],
  3: [
    (r) => {
      const [first, star, circler] = r.pick([["the Sun", "the Sun", "the Earth"], ["a planet", "the planet", "its moon"], ["a star", "the star", "its planet"]] as const);
      return {
        question: `Suppose ${first} shrank to a tiny ball within a day, without losing any mass. What would happen to the orbit of ${circler}?`,
        right: ["Nothing at all", "From outside, a round body pulls as if all its mass were at the center, whether it is large or small."],
        wrong: [[`${capital(circler)} would be sucked in, because the pull gets much stronger`, "It gets stronger only close to the new surface, where nobody could stand before. At the old distance it is the same.", "left-out"], [`${capital(circler)} would fly away, because less of ${star} is near`, "Some parts came closer, others went farther away. For round shells this cancels exactly.", "left-out"]],
        solution: [`Think of ${star} as made of many round shells, one inside the other.`, "On things outside, each shell pulls as if its mass were at the center, whatever its size.", "Shrinking changes only the sizes of the shells. The mass and the distance to the center are the same.", "So the field outside is G M / r² as before."],
        sense: "A black hole with the mass of the Sun would hold the Earth on the very same orbit.",
        because: "The potential outside is −G M / r with no size in it. The same potential has the same slope, and so the same pull.",
      };
    },
    (r) => {
      const [law, winner, why] = r.pick([["with the cube of the distance", "near", "falls faster than the patch grows"], ["only with the first power of the distance", "far", "falls more slowly than the patch grows"]] as const);
      return {
        question: `Imagine a world where gravity falls off ${law} instead of the square. You float inside a hollow planet, not in the middle. What would you feel?`,
        right: [`A pull toward the ${winner} wall`, `The far patch in each cone still grows with the square of the distance, but now the pull of each piece ${why}.`],
        wrong: [["No pull, because inside a shell it always cancels", "It cancels only for the square. The patch grows with the square of the distance, so the pull must weaken with the square too.", "friction-like-gravity"], [`A pull toward the ${winner === "near" ? "far" : "near"} wall`, `Compare the two patches at twice the distance: four times the wall, but each piece pulls ${winner === "near" ? "an eighth" : "half"} as hard. Multiply them.`, "lost-sign"]],
        solution: ["Take a double cone in which the wall on one side is twice as far.", "The patch on the far side is 2 × 2 = 4 times as large.", `Each piece of it pulls ${winner === "near" ? "1/8" : "1/2"} as hard in this world.`, `4 × ${winner === "near" ? "1/8 = 1/2, so the near side wins" : "1/2 = 2, so the far side wins"}. That holds in every direction, and you are pulled to the ${winner} wall.`],
        sense: "This is how one tests the square law for electricity: no force inside a hollow charged ball has ever been found.",
        because: "The outcome is decided by one number, patch times pull. With the square it is 1 for every cone, with any other power it is not.",
      };
    },
    (r) => {
      const [far, wait] = r.pick([["on the Moon", "a bit more than a second"], ["near the Sun", "8 minutes"], ["near Jupiter", "more than half an hour"]] as const);
      return {
        question: `You shake a charge here, and a charge ${far} begins to shake ${wait} later. In the meantime the first has lost energy, and the second has not got any yet. Where is this energy?`,
        right: ["In the field between them, on its way", "The field is not only bookkeeping. It carries energy through empty space at the speed of light."],
        wrong: [["It is gone, and new energy comes into being when the second one shakes", "Then the sum would not be right in between. Nobody has ever found such a gap.", "gone-for-good"], ["Nowhere, because empty space contains nothing", "Empty of matter it is. But the field is there, and one can put in a radio anywhere on the way and catch some of the energy.", "zero-is-nothing"]],
        solution: ["The first charge has already paid. The second one has not received anything yet.", "If energy is never lost, it must be somewhere in between at every moment.", "Between the two there is only the field. So the field has the energy.", "It travels at the speed of light and arrives just when the second charge starts to shake."],
        sense: "Sunlight is the same thing: it is on its way for 8 minutes, and it warms your skin at the end.",
        because: "Put a third charge halfway. It shakes after half the time and takes up some energy, so something was passing there.",
      };
    },
    (r) => {
      const part = r.pick(["halfway to the center", "a quarter of the way down", "three quarters of the way down"]), [first, M] = r.pick([["the Earth", "the Earth"], ["a solid moon", "the moon"], ["a solid planet", "the planet"]] as const);
      return {
        question: `You ride down a deep shaft in ${first}, to a place ${part}. Which part of ${M} still pulls on you there, when all is added up?`,
        right: ["Only the ball of rock below you, nearer to the center than you are", "All the shells above you, all around, cancel for you, because you are inside them."],
        wrong: [["All of it, as if it were at the center", "That holds only when you are outside of all of it. Now you are inside the outer shells.", "outside-rule-inside"], ["Only the rock above you, because the rest is balanced", "It is the other way around. The rock above belongs to shells that surround you, and those cancel all around.", "lost-sign"]],
        solution: [`Cut ${M} into thin round shells.`, "The shells that are larger than your distance from the center surround you. Inside a shell there is no pull.", "The shells that are smaller lie below you. For them you are outside, so they pull as if from the center.", "So only the inner ball counts, and at the very center nothing is left."],
        sense: "At the center all sides pull alike, and you would float.",
        because: "Take the outer shells away in your mind, one at a time. Each of them has only added the same number to φ everywhere around you, and that makes no slope. So the pull does not change.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE);
      return {
        question: `"To find the pull of a mountain, I add up −G dm / r for all its bits," says ${who}. "But that is a plain number. A pull has a direction, so I must have lost it." What is the answer?`,
        right: ["Work out the number for points a small step away too, and the slopes give the direction", "One number at each point holds an arrow at each point: the arrow points down the steepest way."],
        wrong: [["The direction is lost, so one has to add arrows from the start", "Adding arrows works, but it is more work and not needed. The direction is in the way the number changes from place to place.", "left-out"], ["The minus sign is the direction: it points toward the mountain", "The minus sign only says that one is in a valley. It is there also where the pull points up, down or sideways.", "lost-sign"]],
        solution: ["The sum gives φ at one point. Do the same sum for a point a small step to the east: the difference divided by the step is the slope along x.", "Do it for a step north and a step up as well.", "Three slopes, each with a minus sign, are the three parts of the pull.", "One sum with plain numbers has replaced three sums with parts of arrows."],
        sense: "A hiking map has only numbers on it, and still one can see from it which way a ball would roll.",
        because: "For a single bit the slope of −G dm / r gives back Newton's pull with its direction. What holds for each bit holds for the sum.",
      };
    },
  ],
});

const ideas: Idea[] = [
  {
    id: "only-ends", name: "Only the two ends count",
    spot: "Something is brought from one place to another over a ramp, a path or a detour, and a work, a push or a stored energy is asked.",
    teach: [
      "Carry a bucket of water from the cellar to the roof. You may take the stairs, ride the elevator, or climb to the top of the chimney first and come down again a bit. When the bucket stands on the roof, it has the same energy stored each time: its weight times the height. The water cannot know how it got there.",
      "Small numbers. A 10 kg bucket weighs 100 N, with g = 10. Straight up by 3 m costs 100 × 3 = 300 J. Now push it up a smooth ramp 12 m long. It costs the same 300 J, but spread over 12 m, so 25 N are enough. That is what a ramp does: it makes the push small and the way long.",
      "Every bit of a road goes up, down or level. Up costs, down pays back just as much, level costs nothing. So in the end only the difference between the two ends is left over.",
      "Far from the Earth the same is true, only the price list is another one. The farther out you are, the cheaper is the next step. From one distance to another it costs a fixed number times (1/start − 1/end). Whoever goes too far out pays extra on the way there and gets it back on the way in.",
    ],
    see: {
      demo: { module: "incline", params: { angle: 10, mass: 10, staticFriction: 0, kineticFriction: 0, appliedForce: 0 }, sliders: ["angle", "appliedForce"] },
      guess: "The block weighs 98 N and there is no friction. At 10°, find the push that just holds it. Then guess the push at 30°, and find it too.",
      saw: "About 17 N at 10° and 49 N at 30°. But at 10° the block must go 5.76 m along the ramp to gain 1 m of height, and at 30° only 2 m. 17 × 5.76 and 49 × 2 are both 98 J, the weight times 1 m.",
    },
    plan: [
      "Write down the height at the start and at the end, or the distance from the center.",
      "Cross out the length of the road, the bends and the detours.",
      "Find the price: weight × difference in height. Far out: the planet's number × (1/start − 1/end).",
      "Is a push asked? Divide the price by the length of the ramp.",
      "Test it: a longer ramp needs less push, but never less work.",
    ],
    say: {
      ask: "Why do mountain roads wind back and forth, if the work against gravity is the same as straight up?",
      points: ["The work is weight times height on every road", "On a longer road it is spread over more meters", "So each meter needs less force", "A car or a leg has only so much force to give"],
      model: "The work is the same, that is true: weight times height. But a car or a leg cannot push as hard as you like. A winding road is many times longer than the straight way up, so the same work is spread over many more meters, and each meter needs only a small push. You pay the same price in small coins.",
    },
    step: "Two ways up a hill",
    before: { lesson: "work", what: "work as force times the distance along it, and the price of climbing away from a planet" },
    make: makeEnds,
  },
  {
    id: "round-trip", name: "The round trip test", concept: true,
    spot: "The question is about a closed loop, or whether a force can have a potential energy at all, or what a zero or a minus sign of U means.",
    teach: [
      "Imagine a town where a sign on each street corner tells you what it costs to get there from the station. Such signs make sense only if the price is the same by all streets. If the church costs 5 by one street and 7 by another, what should the sign at the church say?",
      "Potential energy is such a sign. For gravity it works, because all roads to a place cost the same. There is a simple test for it: walk around the block and come back to the station. If the signs are right, the whole walk has cost nothing.",
      "Friction fails the test. You pay in every street, and back at the station you have paid a lot, though the sign there still says 0. A stream that goes around in a ring fails the other way: it pays you on each lap.",
      "So it is not the question whether a force is strong, or steady, or known at every spot. The question is only what a closed loop gives. And where signs exist, you may begin to count at any corner. That changes all the signs by the same amount and no trip at all.",
    ],
    see: {
      demo: { plot: "whirl" },
      guess: "This is water that whirls around a drain. Take a loop of 4 cm radius and then one of 8 cm. The water out there is only half as fast. Say a toy boat is pushed as hard as the water is fast. Does one lap give it less on the wide loop?",
      saw: "The speed falls from 0.5 to 0.25, but the way around is twice as long. Speed times way around, the circulation, stays at its full value of 1 for both. It is not zero for any loop around the middle, so no spot can have a fixed potential energy.",
    },
    plan: [
      "Choose a closed loop and go around it in your mind.",
      "On each stretch ask: does the force help, hold back, or act sideways?",
      "Add it up. Zero for every loop means that there is a potential energy.",
      "If anything is left over, even for one loop, there is none.",
      "A U of zero or below zero is no problem: someone chose where to begin counting.",
    ],
    say: {
      ask: "Why is there an energy of height, but no \"energy of having been rubbed\" that one could get back?",
      points: ["Down the hill gravity gives back what it took on the way up", "A round trip against gravity costs nothing", "Friction turns around with you and takes on both ways", "So the same place would need many different numbers"],
      model: "If I go up and come back, gravity has given back all that it took. So I can write one number on each place, and that is the energy of height. Friction turns around when I turn around. It takes on the way out and again on the way home. Back at the same spot I have paid more after each trip, so there is no single number to write there.",
    },
    step: "Energy of position",
    make: makeLoops,
  },
  {
    id: "height-pays", name: "The track steers, the height pays",
    spot: "Something slides on a smooth track, a wire or a slope, or swings on a string, and a speed, a height or the push of the track is asked.",
    teach: [
      "Think of the track as the conductor of a train who has no money. He decides where the ride goes: left, right, through a loop. But he can neither give nor take a single joule, because he only ever pushes at a right angle to the motion. The one who pays is the height.",
      "What does it pay? With g = 10, each kilogram gets 10 J for every meter that it sinks. And in motion each kilogram has ½ v². Sink 5 m and there are 50 J, so ½ v² = 50 and v = 10 m/s. The number of kilograms drops out.",
      "If the thing already moves at the start, add energies and never speeds. Say it has 6 m/s and then sinks 3.2 m. Each kilogram has 18 J and gets 32 J more. That makes 50 J, so again 10 m/s. From rest the drop alone would give 8 m/s, and 6 + 8 would be 14, which is wrong.",
      "A string is a conductor too. It pulls toward the hook, and the weight moves across that. Its height above the lowest point is the length of the string less the part that still points straight down, L cos θ.",
    ],
    see: {
      demo: { module: "incline", params: { angle: 15, mass: 5, staticFriction: 0, kineticFriction: 0 }, sliders: ["angle", "mass"] },
      guess: "The block starts 5 m up along the ramp. At 15° that is a height of 1.3 m, at 31° it is 2.6 m, twice as high. Will it arrive twice as fast at 31°? Will a heavier block be faster?",
      saw: "It arrives at 5.0 m/s and at 7.1 m/s, only 1.4 times as fast. Twice the height gives twice the energy, but the speed is in there with its square. The mass changes nothing.",
    },
    plan: [
      "Pick two moments: one where you know everything, and the one that is asked.",
      "Find the difference in height between them. For a string: L − L cos θ.",
      "Each kilogram gets or pays 10 J for each meter. Add this to ½ v² of the start.",
      "Solve for v² first, and take the root last.",
      "Is the push of the track or the string asked? Then use v² in m v² / r.",
    ],
    say: {
      ask: "The push of a roller coaster track is enormous and changes all the time. Why may one leave it out when one works out the speed?",
      points: ["A smooth track can push only at a right angle to itself", "The car moves along the track", "A force across the motion does no work", "So all the energy comes from the height"],
      model: "The track is smooth, so it cannot hold on to the car. It can only push straight away from itself. The car moves along the track, so this push is always across the motion, and a force across the motion does no work, however large it is. It bends the path but gives no energy. All the energy comes from the height the car has lost, and that is easy to work out.",
    },
    step: "The track does no work",
    before: { lesson: "work", what: "why only the part of a force along the motion does work, and where ½ m v² comes from" },
    make: makeHeight,
  },
  {
    id: "price-tags", name: "Every such force has its price",
    spot: "A spring, a charge, a planet and perhaps a weight act, one after the other or together, and a speed, a distance or a turning point is asked.",
    teach: [
      "Think of a purse with several currencies: height, springs, charges, planets, motion. Each has its own table for turning it into joules. After that everything is joules, and joules add up like plain numbers.",
      "Here is the table. Height near the ground: m g h. A spring: ½ k x². Two charges: k q₁ q₂ / r. Two masses: −G M m / r. Motion: ½ m v². Where does the ½ of the spring come from? Its push begins at nothing and ends at k x, so on average it is half of that.",
      "The strong trick is to look only at moments when the thing stands still. A ball is let go on a slack spring. At the start nothing moves, and at the lowest point nothing moves. So all the height it has lost by then is in the spring: m g x = ½ k x². You never have to know what happened in between.",
      "And do not stop where the forces balance. There the thing is at its fastest. It turns back only where the motion has been used up.",
    ],
    see: {
      demo: { plot: "shmenergy" },
      guess: "A 2 kg block on a spring with k = 200 N/m is pulled aside by 5 cm and let go. Then by 10 cm, twice as far. How many times the energy will it have? How many times the top speed?",
      saw: "The energy goes from 0.25 J to 1 J, four times as much. The top speed goes from 0.5 to 1 m/s, only twice as much. Both have a square in them: ½ k x² and ½ m v².",
    },
    plan: [
      "Choose two moments, if possible ones where nothing moves.",
      "For each moment write down every price: height, spring, charge or planet, motion.",
      "Give each its sign. Lost height is minus, two unlike charges and a planet's valley are below zero.",
      "Set the two sums equal and solve.",
      "Check the size, and check that you did not stop at the place where the forces balance.",
    ],
    say: {
      ask: "A ball hung on a slack spring and let go drops twice as deep as it would hang at rest. Why does it not stop where the spring can carry it?",
      points: ["At that place the forces balance, so nothing slows it yet", "It arrives there with speed", "Only below that place the spring pulls harder than the weight", "It turns back where all the lost height is stored in the spring"],
      model: "Where the spring can just carry the ball, the forces balance. But balance only means that the speed does not change at that moment, and there the ball is at its fastest. It goes on down. From there on the spring pulls harder than the weight and slows it. It turns back only where all the height it has lost is stored in the spring, and that is twice as deep.",
    },
    step: "Two forces at once: a weight on a spring",
    before: { lesson: "work", what: "how to add up the work of a push that changes on the way" },
    make: makePrices,
  },
  {
    id: "toll-road", name: "Friction asks how far",
    spot: "Something rubs on its way: a crate on a floor, a sled on rough snow, a slope with friction. Energy, speed or a stopping distance is asked.",
    teach: [
      "Gravity is like a savings bank. You put something in on the way up and take the same out on the way down. Friction is a toll road. You pay for each meter, in both directions, and nobody pays you back at the end.",
      "So for friction measure the way that is really rubbed. With 20 N, each meter costs 20 J. Ten meters straight on cost 200 J. Five meters out and five back cost 200 J as well.",
      "On a rough slope both are at work at the same time. Gravity asks how high: weight times height. Friction asks how far: force times the length of the slope. What is left is motion. A 5 kg box on a slope 2 m high gets 100 J. If friction holds back with 15 N over 4 m, that takes 60 J, and 40 J are left.",
      "The toll is not destroyed. It is in the floor and in the box, as the jiggling of their atoms. A thermometer would find it.",
    ],
    see: {
      demo: { module: "incline", params: { angle: 30, mass: 2, staticFriction: 0.4, kineticFriction: 0.15 }, sliders: ["kineticFriction"] },
      guess: "Gravity pays this 2 kg block 49 J on its way down. With the sliding friction at 0.15 it loses 13 J of them as heat. How much will it lose at 0.3? And will it arrive at half the speed?",
      saw: "It loses 25 J, twice as much, because the friction is twice as strong over the same 5 m. About 24 J are left instead of 36 J. But the speed falls only from 6.0 to 4.9 m/s, since the energy goes with its square.",
    },
    plan: [
      "Sort the forces: which ones pay back, and which one only takes?",
      "Gravity: weight × height. The way does not matter.",
      "Friction: force × the whole way that is rubbed, there and back.",
      "Motion at the end = motion at the start + what gravity gave − what friction took.",
      "If it comes to rest, friction has taken everything there was.",
    ],
    say: {
      ask: "For a hill it does not matter which way I take. Why does it matter when I push a sofa across the room?",
      points: ["Gravity takes on the way up and gives back on the way down", "Friction always points against the motion", "So it takes on every meter and never gives back", "A longer way means more toll"],
      model: "Against gravity a detour costs nothing extra, because what I pay on the way up comes back on the way down. Friction never pays back. It always points against my motion, whichever way I push the sofa. So I pay for every single meter. Twice the way costs twice the energy, and it ends as heat in the floor.",
    },
    step: "A force that never pays back",
    make: makeRub,
  },
  {
    id: "steepness", name: "The force is the steepness",
    spot: "The potential energy is given, as numbers, as a formula or as a curve, and the force, a place of rest or a turning point is asked.",
    teach: [
      "Stand on a hillside with your eyes shut. You cannot feel how high you are. But your feet feel at once how steep it is, and which way is down. A force is like those feet. It knows nothing about U itself, only about how fast U changes from here to the next step.",
      "To find it, make a small step. If U falls from 8.0 J to 7.4 J on 0.2 m, it has dropped by 0.6 J, and 0.6 / 0.2 = 3 J for each meter. That is a force of 3 N, toward the lower side. In letters F = −dU/dx, and the minus sign says downhill.",
      "With a formula you make the step in letters. For U = 5 x² a small step s makes x² larger by 2 x s. So U grows by 10 x s, the steepness is 10 x, and the force is −10 x.",
      "On a surface there are two slopes, one to the east and one to the north. Each gives one part of the force, and they go together like arrows. And if you draw the total energy as a level line, the gap down to the curve is the motion. Where the gap closes, the thing turns around.",
    ],
    see: {
      demo: { plot: "hill" },
      guess: "Take the hill with height 1 and width 1.5. Where would a ball be pushed hardest: on the top, where its energy is largest, or somewhere else? Look at the curve of the steepness.",
      saw: "At the very top the steepness is zero, so nothing pushes. It is steepest about 1.1 km to each side of the top, partway down. Far out it is nearly level again, and the push is gone.",
    },
    plan: [
      "Decide what is asked: the value of U, or its steepness. A force always wants the steepness.",
      "Take a small step and see how much U changes. Divide by the step.",
      "Put in the direction: the push goes toward less U.",
      "With two directions, hold one still at a time, then put the two parts together with Pythagoras.",
      "For motion on a curve: total less U is ½ m v², and where that is zero it turns around.",
    ],
    say: {
      ask: "Can something have a lot of potential energy and still feel no force at all?",
      points: ["The force is the steepness of U, not its value", "On a level place there is no force, however high it is", "Where zero lies is our own choice", "Example: a ball on a wide high plain, or exactly on top of a hill"],
      model: "Yes. A ball on a high plain has a lot of potential energy, but the ground is level, so nothing pushes it. The force only depends on how much U changes from one step to the next. Besides, I may choose where I start to count. I could call the plain zero, and the ball would not notice.",
    },
    step: "Force is a slope",
    make: makeSlope,
  },
  {
    id: "one-number", name: "One number for each place",
    spot: "Several masses or charges act, or volts are given, and you need a potential, an energy, a field or a speed at some point.",
    teach: [
      "On a weather map of the wind there is an arrow at each place. On a hiking map there is only a number at each place, the height, and yet you can see from it which way a ball would roll. The potential is the hiking map of a force. A number is much easier to work with than an arrow.",
      "For a mass the number is −G M / r. It is a valley: the closer, the deeper. With two masses, add two numbers and that is all. Say G M = 6 at a distance of 2 and G M = 5 at a distance of 5. Then φ = −3 − 1 = −4, whichever way the two lie.",
      "Volts are the same for charge: joules for each coulomb. Take a charge from 2 volts up to 9 volts, and each coulomb costs 7 J.",
      "To get the arrow back, look at the slope. Two plates with 12 volts between them and 3 mm apart: 12 / 0.003 = 4,000 volts per meter. Near a mass the slope along x is G M x / r³. That is the pull G M / r², times the share x / r that lies along x.",
    ],
    see: {
      demo: { plot: "escape" },
      guess: "The curve is the potential around the Earth: the energy of one kilogram at each distance. Launch at 8 km/s, and the total is the level line. At 11 km/s, not even half as fast again, how many times as far out will it get?",
      saw: "At 8 km/s it turns back at about 2.0 Earth radii, at 11 km/s at about 30. The curve gets flatter and flatter, so a little more energy goes a long way. At 11.2 km/s the total is above zero, and it never comes back.",
    },
    plan: [
      "Ask what is wanted: a number (potential, energy) or an arrow (field, force).",
      "For a number: work out −G M / r for each mass, or take the volts, and add.",
      "For an energy: multiply by the kilograms or the coulombs. For work or speed take the difference of two places.",
      "For an arrow: take the slope. Between plates it is volts divided by meters, near a mass G M x / r³ for the x part.",
      "Check the sign: masses pull toward themselves, and plus charges go from high to low.",
    ],
    say: {
      ask: "What is a volt, and why does a bird on a high voltage wire not feel anything?",
      points: ["A volt is a joule for each coulomb", "It is like a height in the landscape of charges", "Only a difference of heights drives something", "Both feet of the bird are at the same height"],
      model: "A volt says how much energy each coulomb has at a place, one joule for each coulomb. It is like the height of a hill. Only a difference between two places can drive anything through a body. The bird sits with both feet on the same wire, at the same height, however high that is. If it also touched the ground, there would be a huge drop from one foot to the other.",
    },
    step: "Adding numbers instead of arrows",
    make: makePotential,
  },
  {
    id: "field-map", name: "What fields and potentials tell you", concept: true,
    spot: "No numbers are asked, but what a field does somewhere: inside a hollow planet, between two bodies, on a map of the potential, or on its way through space.",
    teach: [
      "Think of the wind. At each place it has a strength and a direction, whether or not there is a flag. Put up a flag, and it shows the wind that was there before. A field is like that. The bodies around make it, and a stone that you put there only feels it.",
      "Arrows can cancel, though strong things are at work. Exactly between two equal planets both pull hard, in opposite directions, and the field is zero. Inside a hollow planet the wall pulls from everywhere: on the far side there is more wall, on the near side it is closer, and because gravity falls off with the square, the two balance at every place.",
      "Potentials are numbers and never point anywhere. Between the two planets both are below zero, so together they are even further below. No slope there, but a deep place all the same.",
      "So ask two separate questions. How high is the potential here? That tells what it costs to leave. How steep is it here? That tells the push.",
    ],
    see: {
      demo: { plot: "shell" },
      guess: "The mass of this hollow shell always stays the same. Set its radius to 1, then to 3. What happens to the pull at the distance 4? And what at the distance 2?",
      saw: "At 4 nothing changes: 1/16, about 0.06, both times. You are outside, and only the mass counts. At 2 it is 0.25 with the small shell and 0 with the large one, because now you are inside.",
    },
    plan: [
      "Is it about the field, an arrow, or about the potential, a number?",
      "For the field add arrows: which pulls cancel?",
      "For the potential add numbers: nothing cancels between masses, for all are below zero.",
      "With round bodies ask whether you are outside, or inside a shell.",
      "Turn one into the other: field = steepness of the potential, downhill.",
    ],
    say: {
      ask: "If nothing pulls you inside a hollow planet, does that mean that it has no gravity in there?",
      points: ["Every piece of the wall does pull", "The pulls from all sides cancel", "The far side has more wall, the near side is closer", "The potential is still low there: getting out into space costs energy"],
      model: "Every piece of the wall pulls on me. But they pull from all sides, and the sum is zero everywhere inside. Where one side is nearer, the other side has more wall in view, and that just balances. So I float. Still I am deep in the valley of the planet. To get out and far away I would need as much energy as from its surface.",
    },
    step: "Fields",
    make: makeFields,
  },
];

export const coach: LessonCoach = {
  lesson: "conservative-forces", mistakes, ideas,
  questions: {
    // You need to raise a 50 kg crate by 2 m, and you use a smooth ramp 10 m long.
    "1o9xzzx": {
      idea: "only-ends", level: 1,
      typed: [
        { value: 500, why: "500 N is the weight of the crate. You need that much to lift it straight up. The ramp carries most of it.", mistake: "stopped-early", work: ["50 × 10 = 500 N"] },
        { value: 1000, why: "1,000 is the work in joules. The question asks for a push, so spread the work over the 10 m of the ramp.", mistake: "stopped-early", work: ["500 × 2 = 1,000"] },
        { value: 10, why: "The 50 kg went in as if they were newtons.", mistake: "mass-is-weight", work: ["50 × 2 / 10 = 10"] },
        { value: 2500, why: "The fraction is upside down. A longer ramp must make the push smaller, not larger.", mistake: "upside-down", work: ["500 × 10 / 2 = 2,500 N"] },
        { value: 50, why: "You shared the weight out over the 10 m but left out how high the crate goes. A lower platform must need less push.", mistake: "left-out", work: ["500 / 10 = 50"] },
      ],
      solution: ["The crate weighs 50 × 10 = 500 N, and it goes up by 2 m. On any smooth road that costs 500 × 2 = 1,000 J.", "On the ramp the same work is done over 10 m: push × 10 = 1,000.", "So the push is 1,000 / 10 = 100 N."],
      sense: "The ramp is 5 times as long as it is high, so the push is a fifth of the weight. One person can push that. To lift 500 N straight up takes a strong back.",
    },
    // You carry a stone up a tower by the stairs, walk around the top, and come down by a long spiral ramp.
    "1pmlwov": {
      idea: "round-trip", level: 1, options: [{ mistake: "left-out", work: ["only the way up: minus weight times height"] }, null, { mistake: "route-must-matter" }],
      solution: ["On the way up gravity pulls against the motion. Its work is minus weight times height.", "Around the top the motion is level and the pull points down, so there is no work.", "On the way down gravity goes along with the motion. Its work is plus weight times height, however long the ramp is.", "The two cancel, and the sum is zero."],
      sense: "If something were left over, you could go around again and again and collect it.",
    },
    // A roller coaster starts from rest and drops 20 m through loops and turns, without friction.
    wq2qli: {
      idea: "height-pays", level: 1,
      typed: [
        { value: 400, why: "400 is v². The root is still missing.", mistake: "stopped-early", work: ["2 × 10 × 20 = 400"] },
        { value: 14.14, why: "The 2 got lost. In ½ m v² = m g h it comes from the ½.", mistake: "upside-down", work: ["√(10 × 20) = √200 = 14.1 m/s"] },
        { value: 200, why: "200 J is what each kilogram gets from the height. It is not yet a speed.", mistake: "stopped-early", work: ["10 × 20 = 200"] },
        { value: 40, why: "You let the speed grow evenly with the height. It is v² that does that, so a root has to come in.", mistake: "grows-evenly", work: ["2 × 20 = 40"] },
      ],
      solution: ["The track pushes only at a right angle to the motion, so loops and turns neither give nor take energy.", "All the energy of height becomes motion: m g h = ½ m v². The mass stands on both sides and drops out.", "v² = 2 × 10 × 20 = 400.", "v = √400 = 20 m/s."],
      sense: "That is 72 km/h, a usual speed for a roller coaster. A stone dropped from 20 m would land just as fast.",
    },
    // A toy launcher has a spring with k = 400 N/m, squeezed by 0.1 m. It fires a 0.04 kg ball.
    "1tohdn2": {
      idea: "price-tags", level: 2,
      typed: [
        { value: 100, why: "100 is v². The root is still missing.", mistake: "stopped-early", work: ["2 × 2 / 0.04 = 100"] },
        { value: 2, why: "2 J is the energy of the spring. Now turn it into a speed.", mistake: "stopped-early", work: ["½ × 400 × 0.1² = 2"] },
        { value: 31.6, why: "The 0.1 m went in without its square.", mistake: "grows-evenly", work: ["½ × 400 × 0.1 = 20", "√(2 × 20 / 0.04) = 31.6 m/s"] },
        { value: 7.07, why: "The 2 got lost. In ½ m v² = 2 J it comes from the ½.", mistake: "upside-down", work: ["√(2 / 0.04) = 7.07 m/s"] },
        { value: 14.14, why: "The ½ of the spring is missing. Its push grows from zero, so on average it is only half of k x.", mistake: "upside-down", work: ["400 × 0.1² = 4 J", "√(2 × 4 / 0.04) = 14.1 m/s"] },
      ],
      solution: ["The spring stores ½ k x² = ½ × 400 × 0.01 = 2 J.", "The table is level, so no height comes in. All of it becomes motion: ½ × 0.04 × v² = 2.", "v² = 2 × 2 / 0.04 = 100.", "v = 10 m/s."],
      sense: "36 km/h for a 40 gram ball from a strong toy spring. That is plausible, and it would hurt a little.",
    },
    // You push a crate 5 m across a floor and then 5 m back. Friction is 20 N all the way.
    vx086v: {
      idea: "toll-road", level: 1,
      typed: [
        { value: 0, why: "You used the rule for gravity, where a round trip costs nothing. Friction turns around with you and never pays back.", mistake: "friction-like-gravity", work: ["out +100, back −100, together 0"] },
        { value: 100, why: "That is one way. The way back is rubbed just as much.", mistake: "left-out", work: ["20 × 5 = 100 J"] },
        { value: 20, why: "20 N is the force. Every meter costs 20 J, and there are 10 meters.", mistake: "force-for-energy", work: ["friction is 20"] },
      ],
      solution: ["On the way out friction points back and takes 20 × 5 = 100 J.", "On the way home the motion has turned around, and friction has turned around with it. It takes another 100 J.", "Together 200 J: 20 N over all of the 10 m."],
      sense: "The floor is warm along the whole track, and it does not get cooler on the way back.",
    },
    // Water in a wide round tub swirls steadily. A toy boat goes around with it.
    "13sgwj2": {
      idea: "round-trip", level: 2, options: [{ mistake: "any-force-will-do" }, { mistake: "value-not-slope" }, null],
      solution: ["Follow the boat once around. The water pushes it forward all the way, so the work is above zero on each stretch.", "After one lap the boat is back at the same spot, with more energy than before.", "A potential energy would need one number for this spot. But each lap would demand a new one.", "So there is none for this push."],
      sense: "No landscape goes downhill all the way around and ends where it began.",
    },
    // Along a line, the potential energy of a ball falls from 8 J at x = 0 to 2 J at x = 3 m.
    "1ozaa1w": {
      idea: "steepness", level: 1, options: [null, { mistake: "lost-sign", work: ["(2 − 8) / 3 = −2, read as: toward smaller x"] }, { mistake: "value-not-slope" }],
      solution: ["From x = 0 to x = 3 m, U drops by 8 − 2 = 6 J.", "That is 6 / 3 = 2 J on each meter, so the force is 2 N.", "In F = −dU/dx the slope is −2, and minus minus 2 is plus 2: toward larger x. That is downhill, as it must be."],
      sense: "A straight line is equally steep everywhere, so it is 2 N at x = 0 as well as at x = 3 m, though U is quite different there.",
    },
    // On a slanted board, the potential energy of a marble rises by 3 J for each meter east and 4 J for each meter north.
    "1qjaoq2": {
      idea: "steepness", level: 2,
      typed: [
        { value: 7, why: "You added the two parts as if they pointed the same way. They stand at a right angle.", mistake: "plain-adding", work: ["3 + 4 = 7 N"] },
        { value: 25, why: "25 is the square of the force. The root is still missing.", mistake: "stopped-early", work: ["3² + 4² = 25"] },
        { value: 4, why: "That is only the part along north and south. The board also slopes toward the west.", mistake: "left-out", work: ["the steeper slope: 4 N"] },
        { value: 1, why: "You took one from the other. They would work against each other only on the same line.", mistake: "plain-adding", work: ["4 − 3 = 1 N"] },
        { value: 3.5, why: "You took the middle of the two slopes. But each one pushes with its full strength, at a right angle to the other.", mistake: "plain-adding", work: ["(3 + 4) / 2 = 3.5 N"] },
      ],
      solution: ["To the east U rises by 3 J on each meter. So there is a part of 3 N, downhill, to the west.", "To the north it rises by 4 J on each meter, which gives 4 N to the south.", "These are two arrows at a right angle: 3² + 4² = 25.", "√25 = 5 N, pointing down the steepest way."],
      sense: "More than 4, because both slopes push, and less than 7, because they do not point the same way.",
    },
    // A mass sits at the origin, and its G M is 250. You are at x = 3, y = 4.
    "11tgqvz": {
      idea: "one-number", level: 2,
      typed: [
        { value: 10, why: "That is the whole field, G M / r². Only 3 of its 5 parts lie along x.", mistake: "wrong-share", work: ["250 / 25 = 10 N/kg"] },
        { value: 8, why: "That is the y part. For the x part the 3 belongs on top.", mistake: "wrong-share", work: ["250 × 4 / 125 = 8 N/kg"] },
        { value: 50, why: "That is the size of the potential, G M / r. The field is its slope.", mistake: "force-for-energy", work: ["250 / 5 = 50 J/kg"] },
        { value: 30, why: "You divided by r² only. The share along x is x / r, so one more r goes below.", mistake: "upside-down", work: ["250 × 3 / 25 = 30"] },
        { value: 27.8, why: "You took 3 m for the distance. You are 5 m from the mass, by Pythagoras.", mistake: "left-out", work: ["250 / 3² = 27.8"] },
      ],
      solution: ["The distance to the mass is r = √(3² + 4²) = 5, so r³ = 125.", "The slope of −G M / r along x is G M x / r³.", "250 × 3 / 125 = 6 N/kg.", "It points back toward the mass, so with its sign it would be −6."],
      sense: "The y part is 8, and √(6² + 8²) = 10 = 250 / 5². So the slope gives back Newton's law.",
    },
    // You float inside that hollow planet, close to one wall. Why doesn't the near wall pull you in?
    "1sq2zaf": {
      idea: "field-map", level: 2, options: [null, { mistake: "zero-is-nothing" }, { mistake: "outside-rule-inside" }],
      solution: ["Look along a thin cone to the near wall, and along the same cone backward to the far wall.", "If the far wall is twice as far, the cone meets 2 × 2 = 4 times as much of it. Each piece there pulls 1/4 as hard.", "4 × 1/4 = 1, so the two sides pull equally hard in opposite directions.", "That works for every cone and at every place inside. The sum is zero everywhere."],
      sense: "Closer to the wall the near patch gets smaller and nearer, the far patch larger and farther. The balance stays.",
    },
  },
};
