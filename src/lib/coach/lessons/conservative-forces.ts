/** The coach for "Forces that pay you back". Like the lesson it takes g = 10 m/s², and says so in every question. */
import type { Random } from "../random";
import { area, fromCases, moving, slope, solve } from "../tools";
import type { Idea, LessonCoach, Level, Made, Mistake } from "../types";
import { an, capital, CHARGE, ELECTRON, num, PEOPLE, plus, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "route-must-matter", habit: "everyday", name: "Thought the route must matter",
    thinking: "A long road, a steep road and a track full of loops all feel different to your legs, so it seems the road itself must change the cost. And for friction, or for tired muscles, it really does.",
    why: [
      "Prop a ruler on a book and pull a toy car up it, first with the ruler short and steep, then long and gentle. The steep one takes a strong pull over a short distance, and the gentle one a weak pull over a long distance. Multiply, and both times you get the weight times the height of the book.",
      "Suppose one road up a hill really did cost 10 J less than the other. You could go up the cheap one, roll down the other, and gain 10 J on every lap. That would keep a lamp burning forever without any fuel, and nobody has ever managed it.",
    ],
    fix: "For gravity and springs, write down only where it starts and where it ends. Cross out the length and the shape of the road.",
    always: "Gravity asks only how high, never which way.",
  },
  {
    id: "mass-is-weight", habit: "names", name: "Used kilograms as the weight",
    thinking: "The question gives kilograms, and in everyday life that's what we call weight. So it seemed natural to use the number just as it was.",
    why: [
      "Hang a 1 kg bag of sugar on your finger, and it pulls down with about 10 N. A 50 kg crate pulls with 500 N. Kilograms tell you how much stuff there is, and newtons tell you how hard the Earth pulls on it.",
      "Work is force times distance, so it needs the newtons. If you multiply kilograms by meters you don't get joules, and the result is off by a factor of 10.",
    ],
    fix: "Whenever height is involved, turn the mass into a weight first: m × g. In the kinetic energy, ½ m v², the kilograms stay as they are.",
    always: "Height needs newtons, so multiply the kilograms by g first.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is true, and you do need it along the way. After a few steps of real work, it's easy to feel like you've arrived.",
    why: [
      "Say the unit out loud. 1,000 J is an amount of energy, 100 N is a push, and 20 m/s is a speed. If the question wants a speed and you're holding joules, there's still a step to go.",
      "Lots of people stop at v². But a car with v² = 400 isn't going 400 m/s, which would be faster than sound. It's going 20.",
    ],
    fix: "Before you start, write down what the question asks for, with its unit. Stop only when your number has that unit and means that thing.",
    always: "Check that your number has the unit you were asked for.",
  },
  {
    id: "left-out", habit: "part", name: "Counted only one part",
    thinking: "One piece of the story stands out, so that's the one you worked with. The other piece is easy to miss: the way back, the weight, a second body, or something that was already there at the start.",
    why: [
      "Energy is bookkeeping. You can't tell how much money you have left from the one thing you bought, if you also had change in your coat and a friend paid you back.",
      "Think of a ball rolling into a hollow. If only the depth of the hollow counted, a ball you kicked hard and a ball you just let go would reach the bottom equally fast, and they don't.",
    ],
    fix: "Make two columns, before and after. In each one, write down everything that has energy or pulls, and only then start calculating.",
    always: "List everything at the start and at the end before you add.",
  },
  {
    id: "lost-sign", habit: "direction", name: "Lost track of the sign",
    thinking: "You had a sensible size, but a sign or a direction got turned around. That happens easily, because 30 J given and 30 J taken look the same on paper.",
    why: [
      "Walk up a flight of stairs and back down. If both counted as plus, you'd now be two floors up. You're back where you began, so one of them has to count as minus.",
      "It's the same with forces. A ball on a slope rolls down, never up, so the push points to where the stored energy is lower. If your arrow points uphill, the ball would have to climb by itself.",
    ],
    fix: "For each part, ask whether it helps the motion or works against it, or whether U rises or falls that way. Then write the sign in front.",
    always: "Give every part its sign before you add. Pushes point downhill.",
  },
  {
    id: "friction-like-gravity", habit: "limits", name: "Stretched a rule too far",
    thinking: "Gravity comes with some handy rules: only the start and the finish count, a round trip costs nothing, and nothing pulls inside a hollow ball. You used one of them for a force it wasn't made for, most often friction.",
    why: [
      "Rub your hands together, back and forth. Moving them back doesn't cool them down again, it warms them even more. When you turn around, gravity goes from holding you back to helping you, but friction never helps.",
      "Every rule has a reason, and it stops working where the reason stops. A round trip is free because gravity at one place is the same whichever way you go. Friction at one spot points west when you go east, and east when you go west.",
    ],
    fix: "Sort the forces first. For gravity, springs and charges, use the start and the end. For friction, measure the whole distance that gets rubbed. For any other force, check whether the reason behind the rule still holds.",
    always: "Friction asks how far, and you pay for every meter.",
  },
  {
    id: "grows-evenly", habit: "scaling", name: "Assumed it grows evenly",
    thinking: "Twice as much of one thing, so twice as much of the other. That works for prices in a store, so it's easy to skip past the square, the root or the 1/r in the formula.",
    why: [
      "Squeeze a spring by 1 cm, then by another. For the second centimeter you have to push harder the whole way. So two centimeters cost four times as much as one, not twice as much, because the stored energy goes with the square.",
      "Far from the Earth it goes the other way. Each new kilometer costs less than the one before, because the pull gets weaker. Even a climb that never ends has a finite cost.",
    ],
    fix: "Look at how the quantity appears in the formula: squared, under a root, or on the bottom as in 1/r. Then double it and see what happens to the result.",
    always: "Double one number and see what the formula does with it.",
  },
  {
    id: "value-not-slope", habit: "change", name: "Mixed up height and steepness",
    thinking: "It feels like a lot of stored energy should mean a strong push, and a little should mean a weak one. How much there is seems like a good guide to how hard it acts.",
    why: [
      "Stand on a wide plain 2,000 m up, and nothing pulls you to either side. Now stand on a steep roof only 5 m up, and you slide. The push comes from the steepness, not from the height.",
      "The height itself has no fixed meaning anyway. If you count from the sea instead of the floor, every U goes up by the same amount, and no ball rolls any faster because of it.",
    ],
    fix: "Take two places close together, subtract their values of U, and divide by the step between them. That's the size of the force.",
    always: "It's not how high, it's how steep.",
  },
  {
    id: "zero-is-nothing", habit: "names", name: "Thought zero means nothing is there",
    thinking: "The number is zero, or even below zero, so it seems there's nothing there at all: no energy, no pull, no field. After all, an empty wallet really is empty.",
    why: [
      "Zero degrees on a thermometer doesn't mean there's no warmth. Somebody chose where to start counting. Potential energy works the same way: you can put zero at the floor, the table or the sea, and a stone falls just the same.",
      "Zero can also be the sum of strong things. In a tug of war between equal teams, the rope doesn't move, but nobody would say that nobody is pulling.",
    ],
    fix: "Ask what kind of zero it is. Either someone chose to start counting there, or large parts cancel.",
    always: "Zero can be a chosen start, or a sum that cancels.",
  },
  {
    id: "plain-adding", habit: "adding", name: "Added things that don't add up",
    thinking: "There were two parts, so you combined them by plain adding or subtracting, the way you would with two prices. For energies and potentials that's right, as long as the signs are there, because they're plain numbers.",
    why: [
      "Walk 3 m east and then 4 m north, and you're 5 m from where you started, not 7. Arrows in different directions don't add up like prices, and a slope along x and a slope along y give you two arrows like that.",
      "Speeds don't add up here either. Say a cart going 3 m/s rolls down a slope that would bring it from rest to 4 m/s. The energies go as 9 and 16, which makes 25, so it leaves at 5 m/s, not 7.",
    ],
    fix: "Ask what really adds. Energies and potentials add as plain numbers, with their signs. Forces add as arrows, and speeds only through their squares.",
    always: "Add energies, never speeds. Add forces as arrows.",
  },
  {
    id: "force-for-energy", habit: "names", name: "Mixed up force and energy",
    thinking: "How hard something pulls, what the whole trip costs, and the cost for one kilogram or one coulomb usually go up together. Their formulas look alike too, like k x and ½ k x², or G M / r² and G M / r. So it's easy to grab one when you want the other.",
    why: [
      "The force tells you how hard it pulls right now, and the energy tells you what the whole trip costs. A spring with k = 400 N/m doesn't pull at all at first, and pulls with 40 N at 0.1 m. You never had to give 40 N the whole way, so the cost is only ½ × 40 × 0.1 = 2 J.",
      "Near a planet, look at the power of r. If you go twice as far out, the pull drops to a quarter, but the depth of the energy valley only drops to a half.",
    ],
    fix: "Say the unit of what you're asked for. Newtons mean the force: k x, or G M m / r². Joules mean the energy: ½ k x², or −G M m / r. Newtons per kilogram and volts are the share of just one kilogram or one coulomb.",
    always: "Say the unit first: newtons for force, joules for energy.",
  },
  {
    id: "wrong-share", habit: "direction", name: "Took the wrong side of the triangle",
    thinking: "You saw that something is slanted and that only part of it counts. But the part you took belongs to another side of the triangle, or it was the whole slanted length.",
    why: [
      "Hold a stick at a slant right under a ceiling lamp, and its shadow shows how much of it lies along the floor. Tilt it until it's nearly flat, and the shadow is about as long as the stick. Stand it up, and the shadow shrinks to a dot.",
      "You can test your formula with an extreme like that. If you're straight to the right of a planet, all of its pull is along x. If a pendulum hangs straight down, its height above the lowest point is zero.",
    ],
    fix: "Draw the triangle and mark the side you're asked for. That side goes on top of the fraction, and the longest side goes on the bottom.",
    always: "Mark the side you need, then test an extreme case.",
  },
  {
    id: "upside-down", habit: "sums", name: "Put the pieces together the wrong way",
    thinking: "You had the right idea and the right pieces. One of them just went in the wrong way, like dividing instead of multiplying, or losing a ½ or counting it twice.",
    why: [
      "Make one number huge and see what your formula says. A ramp a hundred times as long should need only a tiny push. If your formula makes the push huge, it's upside down.",
      "The ½ is easy to lose, so it helps to know where it comes from. The push of a spring starts at zero and ends at k x, so on average it's half of that. In the same way, a speed that grows evenly from zero is on average half of its final value.",
    ],
    fix: "Write the formula in letters, put each number under its letter, and only then calculate.",
    always: "Letters first, then numbers, then one extreme case.",
  },
  {
    id: "any-force-will-do", habit: "limits", name: "Gave every force a potential",
    thinking: "At every spot there's a definite push, or at least you know how big it is. So it seems every spot should have a definite stored energy too.",
    why: [
      "Go once around a closed loop and count. If the force has given you 5 J by the time you're back, the starting spot would need the number U, but also U minus 5 J, and after another lap U minus 10 J. One spot can't have all those numbers.",
      "Imagine a ring road where the wind is always at your back, so you gain energy all the way around. No hill in the world goes downhill all the way around.",
    ],
    fix: "Imagine going around a closed loop with the force acting on you. You can write down a U only if every loop gives zero.",
    always: "Check the round trip before you write down a U.",
  },
  {
    id: "gone-for-good", habit: "everyday", name: "Thought the energy had vanished",
    thinking: "The motion dies down, and nothing else seems to have gained anything. When we can't see or use something anymore, it feels like it's gone.",
    why: [
      "Bend a paper clip back and forth quickly ten times, then touch the bend to your lip. It's warm, because that's where the work of your fingers went.",
      "Every time some energy seemed to be missing, people eventually found it: as heat, as light, in the motion of atoms or stars, or on its way through space.",
    ],
    fix: "Ask what else is moving now: the atoms in the floor, the air, the parts inside, or a wave that's still on its way.",
    always: "If joules are missing, look for who has them now.",
  },
  {
    id: "outside-rule-inside", habit: "limits", name: "Used the outside rule inside",
    thinking: "From outside, a ball pulls as if all its mass were at the center. That's a famous rule, so it's natural to think the pull comes from the center wherever you are.",
    why: [
      "But there's nothing at the center of a hollow ball. The pull comes from the pieces of the wall, and when you're inside, they're all around you. The ones on the left pull left, and the ones on the right pull right.",
      "Look both ways along a thin double cone. Where the wall is twice as far away, the cone hits four times as much of it, and each piece pulls a quarter as hard. So the two sides cancel, wherever you float.",
    ],
    fix: "First ask whether you're outside or inside. A round shell pulls as if from its center only on things outside it.",
    always: "Outside, pull as if from the center. Inside a shell, no pull.",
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
/** Slants from the vertical line, in degrees, with their cosines, the gentle ones first. */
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
        question: `${who} wants to get ${an(m)} kg ${thing} ${num(h)} m up ${place}, using a ramp ${num(L)} m long. Small wheels take away the friction. ${TAKE} What push along the ramp is enough?`,
        right: { value: push, why: `The work is ${num(weight)} × ${num(h)} = ${num(weight * h)} J whichever way it goes up. Spread over ${num(L)} m, that's ${num(push)} N.` },
        wrong: [
          { value: weight, why: `${num(weight)} N is the weight, which is what you'd need to lift the ${thing} straight up. The ramp carries most of it.`, mistake: "stopped-early", work: [`${m} × 10 = ${num(weight)} N`] },
          { value: weight * h, why: `${num(weight * h)} is the work in joules. The question asks for a push, so spread that work over the length of the ramp.`, mistake: "stopped-early", work: [`${num(weight)} × ${num(h)} = ${num(weight * h)}`] },
          { value: (m * h) / L, why: `You used the ${m} kg as if it were newtons. Multiply by g first.`, mistake: "mass-is-weight", work: [`${m} × ${num(h)} / ${num(L)} = ${num((m * h) / L)}`] },
          { value: (weight * L) / h, why: "The fraction is upside down. A longer ramp should make the push smaller.", mistake: "upside-down", work: [`${num(weight)} × ${num(L)} / ${num(h)} = ${num((weight * L) / h)} N`] },
        ],
        typed: { unit: "N", hint: "How much work does the climb take, whatever the ramp? Now spread that over the length of the ramp." },
        solution: [`The weight is ${m} × 10 = ${num(weight)} N, and it has to go up by ${num(h)} m. Without friction, that always takes ${num(weight)} × ${num(h)} = ${num(weight * h)} J.`, `On the ramp the same work is spread over ${num(L)} m, so push × ${num(L)} = ${num(weight * h)}.`, `The push is ${num(weight * h)} / ${num(L)} = ${num(push)} N.`],
        sense: `The ramp is ${times} times as long as it is high, so the push is ${an(["", "", "", "third", "quarter", "fifth", "sixth", "", "eighth", "", "tenth"][times])} of the weight. It's easier, but it doesn't save any energy.`,
        proof: () => steadyPush(m, h, L),
      };
    }
    const [thing, masses] = r.pick([["cart", [10, 20, 30, 40]], ["bicycle", [12, 15, 18]], ["loaded sled", [15, 25, 35]], ["wheelbarrow", [20, 30, 50]]] as const), m = r.pick(masses), H = r.pick([15, 20, 25, 30, 40, 50]), short = H * r.pick([2, 3, 4]), long = H * r.pick([5, 8, 10, 12, 20]), asked = r.pick(["long", "short"] as const), L = asked === "long" ? long : short, work = m * G * H;
    return {
      question: `Two smooth paths lead up a hill ${H} m high. One is steep and ${short} m long, the other is gentle and ${long} m long. ${who} pulls ${an(m)} kg ${thing} up the ${asked === "long" ? "gentle" : "steep"} one, without friction. ${TAKE} How much work does that take?`,
      right: { value: work, why: `It's weight times height: ${num(m * G)} × ${H} = ${num(work)} J. The other path takes just as much.` },
      wrong: [
        { value: m * G * L, why: "You multiplied the full weight by the length of the path. But along the path, only part of the weight pulls back.", mistake: "route-must-matter", work: [`${num(m * G)} × ${L} = ${num(m * G * L)} J`] },
        { value: m * H, why: `You used the ${m} kg as if it were newtons. Multiply by g first.`, mistake: "mass-is-weight", work: [`${m} × ${H} = ${num(m * H)}`] },
        { value: work / L, why: "That's the pull along this path, in newtons. The question asks for the work.", mistake: "force-for-energy", work: [`${num(m * G)} × ${H} / ${L} = ${num(work / L)} N`] },
      ],
      typed: { unit: "J", hint: "Both paths end at the same height. Does the work depend on anything else?" },
      solution: [`The weight of the ${thing} is ${m} × 10 = ${num(m * G)} N.`, `Along this path the pull is only ${num(m * G)} × ${H} / ${L} = ${num(work / L)} N, but you need it for ${L} m.`, `When you multiply, the length cancels, and the work is weight times height: ${num(m * G)} × ${H} = ${num(work)} J.`],
      sense: `On the ${asked === "long" ? "steep path you'd pull harder over a shorter distance" : "gentle path you'd pull less hard over a longer distance"}, and it would still come to ${num(work)} J.`,
      proof: () => area((s) => m * G * slope((q) => H * (q / L) ** 2, s), 0, L),
    };
  }
  if (level === 2) {
    if (r.chance(0.65)) {
      const [story, thing, m] = r.pick([["hikes with", "backpack", r.pick([8, 10, 12, 15])], ["rides", "mountain bike", r.pick([12, 14, 15])], ["leads", "goat", r.pick([40, 50, 60])], ["carries", "tent", r.pick([3, 4, 5])]] as const);
      const a = 10 * r.int(40, 90), c = a + 10 * r.int(12, 50), b = c + 10 * r.int(10, 60), way = r.pick([6, 7, 9, 11, 14]), w = m * G, E = w * (c - a);
      return {
        question: `${who} ${story} ${an(m)} kg ${thing} from a village at ${num(a)} m over a pass at ${num(b)} m to a hut at ${num(c)} m. The trail is ${way} km long. ${TAKE} How much more potential energy does the ${thing} have at the hut than in the village?`,
        right: { value: E, why: `Only the two ends count. The hut is ${num(c)} − ${num(a)} = ${num(c - a)} m higher, and ${num(w)} × ${num(c - a)} = ${num(E)} J.` },
        wrong: [
          { value: w * (b - a), why: "You counted the climb to the pass. On the way down to the hut, gravity gave some of that back.", mistake: "left-out", work: [`${num(b)} − ${num(a)} = ${num(b - a)} m`, `${num(w)} × ${num(b - a)} = ${num(w * (b - a))} J`] },
          { value: w * (b - a + b - c), why: "You added the way down as if it cost energy too. Going down gives energy back, so it counts as minus.", mistake: "lost-sign", work: [`${num(b - a)} + ${num(b - c)} = ${num(2 * b - a - c)} m`, `${num(w)} × ${num(2 * b - a - c)} = ${num(w * (2 * b - a - c))} J`] },
          { value: m * (c - a), why: `You used the ${m} kg as if it were newtons. Multiply by g first.`, mistake: "mass-is-weight", work: [`${m} × ${num(c - a)} = ${num(m * (c - a))}`] },
          { value: w * way * 1000, why: "You used the length of the trail. But level stretches cost nothing, and on a slope only part of the weight pulls back.", mistake: "route-must-matter", work: [`${num(w)} × ${num(way * 1000)} = ${num(w * way * 1000)} J`] },
        ],
        typed: { unit: "J", hint: "Only two of the three heights matter. Which two?" },
        solution: [`Climbing to the pass costs ${num(w)} × ${num(b - a)} = ${num(w * (b - a))} J.`, `On the way down to the hut, gravity gives back ${num(w)} × ${num(b - c)} = ${num(w * (b - c))} J.`, `${num(w * (b - a))} − ${num(w * (b - c))} = ${num(E)} J.`, `It's quicker to look only at the two ends. The hut is ${num(c - a)} m higher, and ${num(w)} × ${num(c - a)} = ${num(E)} J. The pass and the length of the trail drop out.`],
        sense: "If you took a tunnel under the pass, you'd arrive with exactly the same amount.",
        proof: () => area(() => w, a, b) + area(() => w, b, c),
      };
    }
    const [thing, masses] = r.pick([["safe", [120, 150, 200]], ["washing machine", [60, 70, 80]], ["stone block", [90, 100, 150]], ["generator", [50, 80, 100]]] as const), m = r.pick(masses), h = r.pick([0.6, 0.8, 0.9, 1, 1.2, 1.5]), P = r.pick([100, 120, 150, 200, 240, 250, 300, 400]), L = (m * G * h) / P;
    if (L < 2.2 * h || L > 12) return null;
    return {
      question: `${who} can push with ${P} N and wants to roll ${an(m)} kg ${thing} up a ramp to a platform ${num(h)} m high. The rollers take away the friction. ${TAKE} How long does the ramp have to be, at least?`,
      right: { value: L, why: `The work is ${num(m * G)} × ${num(h)} = ${num(m * G * h)} J. With a push of ${P} N, that takes ${num(m * G * h)} / ${P} = ${num(L)} m.` },
      wrong: [
        { value: (m * G) / P, why: `That tells you how many times longer than its height the ramp has to be. You still have to multiply by the height, ${num(h)} m.`, mistake: "stopped-early", work: [`${num(m * G)} / ${P} = ${num((m * G) / P)}`] },
        { value: (m * h) / P, why: `You used the ${m} kg as if it were newtons. The ramp would come out shorter than it is high.`, mistake: "mass-is-weight", work: [`${m} × ${num(h)} / ${P} = ${num((m * h) / P)} m`] },
        { value: (m * G * h) / P / 2, why: "There's no ½ here. The push is the same all the way, it doesn't grow from zero.", mistake: "upside-down", work: [`½ × ${num(m * G * h)} / ${P} = ${num((m * G * h) / P / 2)} m`] },
      ],
      typed: { unit: "m", hint: "Push times length has to equal weight times height." },
      solution: [`Whatever the ramp, the work is weight times height: ${num(m * G)} × ${num(h)} = ${num(m * G * h)} J.`, `${who} does ${P} J of work on every meter, because a push of ${P} N over 1 m is ${P} J.`, `So the ramp has to be ${num(m * G * h)} / ${P} = ${num(L)} m long.`],
      sense: `The weight is ${num((m * G) / P)} times the push, so the ramp has to be ${num((m * G) / P)} times as long as it is high.`,
      proof: () => solve((q) => steadyPush(m, h, q) - P, h * 1.001, 100),
    };
  }
  if (r.chance(0.55)) {
    const [planet, K, unit] = r.pick([["the Earth", 60, "Earth radii"], ["Mars", 12, "Mars radii"], ["the Moon", 3, "Moon radii"], ["Venus", 54, "Venus radii"]] as const), m = r.pick([10, 20, 50, 100, 200, 500]);
    const [from, to, top] = r.pick([[1, 2, 3], [1, 2, 4], [1, 2, 5], [1, 3, 6], [1, 1.5, 3], [2, 3, 6], [2, 4, 5], [1, 4, 6], [1.5, 2, 3], [1, 5, 10], [2, 5, 10]] as const);
    const price = (a: number, b: number) => m * K * (1 / a - 1 / b), E = price(from, to), up = price(from, top), back = price(to, top);
    return {
      question: `Near ${planet}, moving one kilogram outward costs ${K} × (1/start − 1/end) million joules, with distances from the center measured in ${unit}. A probe of ${m} kg goes from ${from} out to ${top}, halfway around, and back in to ${to}. By how much has its potential energy gone up?`,
      right: { value: E, why: `Only ${from} and ${to} count: ${K} × (1/${from} − 1/${to}) = ${num(E / m)} for each kilogram, which makes ${num(E)} for ${m} kg.` },
      wrong: [
        { value: up, why: `That's the cost of the climb to ${top}. On the way back in to ${to}, gravity gives back ${num(back)}.`, mistake: "left-out", work: [`${K} × (1/${from} − 1/${top}) = ${num(up / m)}`, `${num(up / m)} × ${m} = ${num(up)}`] },
        { value: up + back, why: "You added the way in as if it cost energy. There the probe moves with the pull, so it gets energy back.", mistake: "lost-sign", work: [`${num(up)} + ${num(back)} = ${num(up + back)}`] },
        { value: m * K * (1 / from ** 2 - 1 / to ** 2), why: "You used 1/r², which belongs to the pull. The energy goes with 1/r.", mistake: "force-for-energy", work: [`${K} × (1/${from}² − 1/${to}²) = ${num(K * (1 / from ** 2 - 1 / to ** 2))}`, `times ${m}: ${num(m * K * (1 / from ** 2 - 1 / to ** 2))}`] },
        { value: (m * K * (to - from)) / from ** 2, why: "You kept the pull as strong as it was at the start. It gets weaker on the way out, so the climb is cheaper than that.", mistake: "grows-evenly", work: [`the same pull over ${num(to - from)} ${to - from === 1 ? "radius" : "radii"}: ${num((m * K * (to - from)) / from ** 2)}`] },
      ],
      typed: { unit: "million J", hint: "What's left over after going out and coming back in? Use the formula with the two distances that count." },
      solution: [`Going out to ${top} costs ${m} × ${K} × (1/${from} − 1/${top}) = ${num(up)} million J.`, "Going halfway around at a fixed distance costs nothing, because every step is sideways to the pull.", `On the way back in to ${to}, gravity gives back ${m} × ${K} × (1/${to} − 1/${top}) = ${num(back)} million J.`, `${num(up)} − ${num(back)} = ${num(E)} million J.`, `Going straight there gives the same thing in one step: ${m} × ${K} × (1/${from} − 1/${to}) = ${num(E)}.`],
      sense: `Even a trip that never ends would cost only ${num((m * K) / from)} million J from there, so ${num(E)} makes sense as a part of that.`,
      proof: () => m * (area((q) => K / (q * q), from, top) + area((q) => K / (q * q), top, to)),
    };
  }
  const m = r.pick([10, 20, 30, 40, 50]), H = r.pick([20, 25, 30, 40, 50]), full = m * G * H, off = r.pick([0.05, 0.1, 0.15, 0.2, 0.25]), claim = round(full * (1 - off), 6), gain = full - claim, P = r.pick([5, 10, 20, 25, 40, 50]), t = gain / P;
  if (t < 10 || !Number.isInteger(claim)) return null;
  return {
    question: `An inventor says, "My winding road up this ${H} m hill is so gentle that ${an(m)} kg cart needs only ${num(claim)} J of work to get up, without any friction." Suppose that were true. You pull the cart up his road and let it roll down the steep side. ${TAKE} How long could the energy you gain in one round run a lamp of ${P} watts?`,
    right: { value: t, why: `Rolling down, the cart gives you ${num(full)} J. Going up cost ${num(claim)} J, so you gain ${num(gain)} J, and ${num(gain)} / ${P} = ${num(t)} s.` },
    wrong: [
      { value: gain, why: `${num(gain)} J is the energy you gain in one round. The lamp uses ${P} of them every second.`, mistake: "stopped-early", work: [`${num(full)} − ${num(claim)} = ${num(gain)}`] },
      { value: full / P, why: `You counted all ${num(full)} J from the way down. But ${num(claim)} J of that has to pay for the next trip up.`, mistake: "left-out", work: [`${num(full)} / ${P} = ${num(full / P)} s`] },
      { value: (full + claim) / P, why: "You added the way up. It's a cost, so you have to subtract it.", mistake: "lost-sign", work: [`${num(full)} + ${num(claim)} = ${num(full + claim)} J`, `${num(full + claim)} / ${P} = ${num((full + claim) / P)} s`] },
    ],
    typed: { unit: "s", hint: "What do you get on the way down, and what's left after paying for the way up? A watt is one joule per second." },
    solution: [`On the way down, gravity gives you weight times height: ${num(m * G)} × ${H} = ${num(full)} J.`, `The inventor says it takes only ${num(claim)} J to go up. So after one round the cart is back where it was, and ${num(full)} − ${num(claim)} = ${num(gain)} J are left over.`, `A lamp of ${P} W uses ${P} J every second: ${num(gain)} / ${P} = ${num(t)} s.`, "Then you do another round, and another, and you have light forever with nothing used up. Nobody has ever found a machine like that, so the claim must be false. Every smooth road up this hill costs the same."],
    sense: `In reality every road up costs ${num(full)} J, so you gain nothing at all.`,
    proof: () => { let bank = 0; for (let lap = 0; lap < 20; lap++) bank += area(() => m * G, 0, H, 50) - claim; return bank / 20 / P; },
  };
};

/** Closed loops: which forces can have a potential energy at all? */
const makeLoops = fromCases({
  1: [
    (r) => {
      const [story, first, back] = r.pick([["A cable car goes up a mountain and later comes back to the same platform", "up", "down"], ["An empty bucket goes down a well and gets wound back up to where it hung before", "down", "up"], ["A drone takes off, circles over a town and lands on the spot where it started", "up", "down"], ["A diver climbs the ladder to the 10 m board, jumps, and later stands on the floor by the ladder again", "up", "down"]] as const), down = first === "down";
      return {
        question: `${story}. How much work has gravity done over the whole trip?`,
        right: ["None overall", `What gravity ${down ? "gave" : "took"} on the way ${first}, it ${down ? "took back" : "gave back"} on the way ${back}.`],
        wrong: [[`${down ? "More" : "Less"} than zero, because of the way ${first}`, `That's true for the way ${first} alone. The way ${back} counts too, with the opposite sign.`, "left-out"], ["That depends on the route", "For gravity, each bit of the route counts only by how much it goes up or down. All those bits add up to the same thing on any route.", "route-must-matter"]],
        solution: ["Look at the two ends of the trip. It ends at the same height where it began.", `On the way ${first} gravity's work is ${down ? "positive" : "negative"}, and on the way ${back} it's ${down ? "negative" : "positive"} by just as much.`, "So it adds up to zero, whatever the route was like in between."],
        sense: "If anything were left over, you could go around again and again and collect it.",
        because: "The potential energy is one number for each place. It's the same at the end as at the start, so overall the work is zero.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), [thing, there, ground] = r.pick([["a sled", "to the gate", "level snow"], ["a heavy trunk", "to the window", "a level floor"], ["a box of tiles", "to the far wall", "level concrete"], ["a plow", "to the end of the field", "level ground"]] as const);
      return {
        question: `${who} drags ${thing} ${there} and back over ${ground}. Which force took energy away over the whole round trip?`,
        right: ["Friction, both ways", "It always points against the motion, so it takes energy on the way out and again on the way back."],
        wrong: [["None, because it's back where it began", "That's the rule for gravity. Friction turns around when you do, so it takes energy again on the way back.", "friction-like-gravity"], ["Gravity, because it's always pulling hard", "On level ground, gravity is at right angles to the motion, so it does no work at all.", "force-for-energy"]],
        solution: ["Gravity points straight down and the motion is level, so gravity does no work here.", "Friction always points against the motion. On the way out it takes force times distance.", "On the way back it has turned around too, so it takes the same amount again."],
        sense: "Everything that rubbed is a little warmer after the round trip, and the way back didn't cool it down again.",
        because: "The ground and the thing are warmer at the end than before, and the energy for that must have come from whoever was pulling.",
      };
    },
    (r) => {
      const k = r.pick([60, 80, 120, 250, 400]), [a, b, one, two] = r.pick([["the village", "the mountain lake", "the field path", "the forest road"], ["the harbor", "the church", "the stairs", "the winding street"], ["the hut", "the summit", "the ridge", "the valley path"], ["the basement", "the roof", "the ladder", "the ramp"]] as const);
      return {
        question: `When you go from ${a} to ${b} by ${one}, gravity does −${k} J of work on a stone in your pocket. How much does it do when you go from ${b} to ${a} by ${two}?`,
        right: [`+${k} J`, "When you reverse the trip, the work changes sign. And the route doesn't matter."],
        wrong: [[`−${k} J`, "Now you're going the other way. What was up is now down, so the sign flips.", "lost-sign"], ["You can't tell without knowing the second route", "For gravity, all routes between the same two places give the same work.", "route-must-matter"]],
        solution: [`From ${a} to ${b} by ${two}, gravity would also do −${k} J, because only the two ends count.`, "Now walk that route backward. Every step is reversed, so every bit of work changes its sign.", `That makes +${k} J.`],
        sense: "The two trips together make a closed loop, and they add up to zero.",
        because: `U is higher at one of the two places by ${k} J. Going there costs that much, and coming back gives you that much.`,
      };
    },
    (r) => {
      const [thing, high, low, base] = r.pick([["book", "a shelf", "a table", "floor"], ["apple", "a branch", "a bench", "ground"], ["cat", "a wardrobe", "a bed", "floor"], ["flowerpot", "a balcony", "a garage roof", "ground"]] as const);
      return {
        question: `${capital(an(thing))} falls from ${high} onto ${low}. One friend measures potential energy from the ${base}, another from ${low.replace(/^a /, "the ")}. What do they disagree about?`,
        right: ["Only the values of U, not the drop in U", "Their values of U all differ by the same fixed amount, and it cancels when you take the difference."],
        wrong: [[`The speed at which the ${thing} arrives`, "The speed comes from the drop in U, and they both find the same drop.", "value-not-slope"], [`The pull on the ${thing}, which is zero where U is zero`, "The pull is the steepness of U. Moving the zero doesn't make anything steeper or flatter.", "zero-is-nothing"]],
        solution: ["Moving the zero changes every U by the same amount.", "When you subtract U at the end from U at the start, that amount cancels.", "So both find the same drop, the same speed and the same force. Only the values of U differ."],
        sense: `You couldn't tell from watching the ${thing} fall where anyone had put the zero.`,
        because: "You can measure speeds and pulls, and a measurement can't depend on what somebody decided to call zero.",
      };
    },
  ],
  2: [
    (r) => {
      const a = r.pick([12, 15, 18, 20]), b = a - r.pick([3, 4, 5]);
      return {
        question: `A certain force does ${a} J of work on something that goes from A to B by one route, and ${b} J by another. Can you give every place a potential energy for this force?`,
        right: ["No, B would need two different values", "U at a place has to be the cost of getting there, and here the cost depends on the route."],
        wrong: [[`Yes, take the value in the middle, ${num((a + b) / 2)} J`, "Then U would be wrong for both routes. It's only useful if it holds for every route.", "any-force-will-do"], ["Yes, as long as you start counting at A", "Moving the zero doesn't help. Wherever you start counting, B would come out lower by one route than by the other.", "any-force-will-do"]],
        solution: ["U at B should tell you how much work it takes to get from A to B.", `By the first route the force does ${a} J, by the second ${b} J. That's two answers for one place.`, `Go out by the first route and come back by the second, and ${a} − ${b} = ${a - b} J are left over after a closed loop.`, "A potential energy is possible only if every closed loop gives zero."],
        sense: "Gravity passes this test on every hill. Friction and swirling water don't.",
        because: `After one loop the thing would be back at A with ${a - b} J more, so T + U couldn't have stayed the same.`,
      };
    },
    (r) => {
      const [story, thing] = r.pick([["Warm air rises above a radiator, crosses the ceiling, sinks at the cold window and comes back along the floor. A small balloon drifts around with it, and the air pushes it along the whole way", "balloon"], ["The wind blows in a ring around a tall round tower. A paper bag goes around and around with it, pushed forward the whole way", "bag"], ["Fans keep the air moving in a ring-shaped tunnel. A paper plane glides around in it, always with the wind behind it", "plane"], ["A pump keeps water flowing around a ring-shaped channel. A cork floats a little slower than the water, so it gets pushed the whole way", "cork"]] as const);
      return {
        question: `${story}. Can this push have a potential energy?`,
        right: ["No, each lap adds energy", `The ${thing} comes back to the same spot with more energy. That spot would need a new number after every lap.`],
        wrong: [["Yes, because you know the push at each spot", "Knowing the push at each spot isn't enough. The loop has to give zero, and this one doesn't.", "any-force-will-do"], ["Yes, and it's highest where the push is strongest", "A strong push means U is steep, not that it's high. And no U can go downhill all the way around.", "value-not-slope"]],
        solution: [`Follow the ${thing} once around. The push points along its motion the whole way.`, "So the work is positive on every part of the loop, and there's no part where it gets taken back.", "If a closed loop doesn't give zero, there can't be a potential energy."],
        sense: "The energy comes from whatever keeps the air or the water moving, like a heater, the Sun or a motor.",
        because: "If there were a U, it would have to drop all the way around the ring and still be back at its old value after one lap.",
      };
    },
    (r) => {
      const f = r.pick([15, 20, 30, 45]), [place, thing] = r.pick([["a gym floor", "mat"], ["a warehouse floor", "crate"], ["a carpet", "chair"], ["a driveway", "sled"]] as const);
      return {
        question: `On ${place}, friction on a sliding ${thing} is ${f} N at every spot. "Gravity is the same everywhere too, and it has a potential energy," says a friend. "So friction must have one." What's wrong with that?`,
        right: ["Friction turns around when you do, so its direction isn't fixed", "It's just as strong everywhere, but it always points against your motion, so a round trip doesn't cancel."],
        wrong: [["Nothing, a steady force always has a potential energy", "Only if its direction is steady too. This one points west when you go east, and east when you go west.", "any-force-will-do"], ["Nothing, because on the way back friction returns what it took", "On the way back it points against the motion again, so it takes more energy and returns nothing.", "friction-like-gravity"]],
        solution: [`Slide the ${thing} 1 m east. Friction points west and does −${f} J of work.`, `Slide it back. Friction now points east and does −${f} J again.`, `The loop gives −${2 * f} J, not zero. With gravity, one way would be minus and the other plus, and they'd cancel.`, "So friction has no potential energy."],
        sense: "No floor has ever pushed a crate back home by itself.",
        because: "If there were a U, you'd get the energy back when you return. Instead it ends up as heat in the floor.",
      };
    },
    (r) => {
      const m = r.pick([2, 3, 5]), d = r.pick([4, 6, 8]), [hole, top] = r.pick([["a well", "the ground"], ["a mine shaft", "the ground"], ["an elevator shaft", "the ground floor"]] as const);
      return {
        question: `Take U = 0 at ${top}. A ${m} kg stone lies at the bottom of ${hole}, ${d} m farther down. Its U is −${m * 10 * d} J. What does that mean? Take g = 10 m/s².`,
        right: [`It takes ${m * 10 * d} J to bring the stone up to ${top}`, "A negative U is like a debt. You have to pay that much before the stone is back at zero."],
        wrong: [["The stone pushes upward, because its energy is negative", "The sign of U doesn't tell you the direction of the pull. The pull points toward lower U, and that's down.", "lost-sign"], ["Something must be wrong, because energy can't be negative", "Kinetic energy can't be. Potential energy can, because someone chose where zero is.", "zero-is-nothing"]],
        solution: [`The stone is ${d} m below the place we called zero.`, `Lifting it there takes weight times height: ${m * 10} × ${d} = ${m * 10 * d} J.`, `So its U is that much below zero: −${m * 10 * d} J.`],
        sense: "If you count from the bottom instead, the same stone has U = 0, and lifting it takes just as much work.",
        because: "Drop an identical stone in from the top. It loses exactly this much U on the way down and has it as kinetic energy at the bottom.",
      };
    },
  ],
  3: [
    (r) => {
      const how = r.pick(["drops with the cube of the distance", "gets stronger the farther out you are", "is the same at every distance", "changes with distance in some complicated way"]), to = r.pick(["toward", "away from"]);
      return {
        question: `A made-up force always points straight ${to} one fixed center. Its size depends only on the distance from the center and ${how}. Is it conservative?`,
        right: ["Yes, because any detour out and back in cancels", "You can cut every route into steps in or out and steps around. The steps around cost nothing, and what a step in or out costs depends only on the distance."],
        wrong: [["Yes, like every force that you know at every place", "Yes is right, but not for this reason. You also know the push of swirling water at every place, and it fails the round trip.", "any-force-will-do"], ["No, with a rule like that the route would matter", "A detour out and back in crosses the same distances twice, once each way, and the two cancel. Nothing in that argument needs 1/r².", "route-must-matter"]],
        solution: ["Replace any route by tiny steps, some straight in or out and some around at a fixed distance.", "The steps around are sideways to the force, so they do no work.", "A step in or out at a certain distance has a fixed cost. If you go out through it and come back in, you pay once and get it back once.", "So only the distances at the two ends matter, and the force is conservative."],
        sense: "A spring fixed at one end works like this, and so do gravity and the force between two charges.",
        because: "Draw circles around the center and write one value of U on each. You can do that for any rule, because no step along a circle costs anything.",
      };
    },
    (r) => {
      const [story, thing, fast, slow, flow] = r.pick([["The wind blows from west to east, and it's stronger high up than near the ground", "drone", "high up", "low down", "wind"], ["A river flows north, faster in the middle than near the bank", "raft", "in the middle", "near the bank", "stream"], ["Air streams through a wide duct, faster in the middle than near the wall", "balloon on a stick", "in the middle", "near the wall", "stream"]] as const);
      return {
        question: `${story}. The push on a ${thing} depends only on the place and points the same way everywhere. Guide it slowly around a loop: with the ${flow} ${fast}, across, back against the ${flow} ${slow}, and across again. How much work does the push do over the loop?`,
        right: ["More than zero, so it has no potential energy", "The push helps it strongly one way and holds it back only weakly the other way."],
        wrong: [["Zero, because the push points the same way everywhere", "The same direction isn't enough. The push would also have to be equally strong both ways.", "any-force-will-do"], ["Zero, because it ends where it began", "That's true only for forces with a potential energy. Whether this is one of them is exactly what the loop has to show.", "friction-like-gravity"]],
        solution: [`${capital(fast)}, the push is strong and points along the motion, so it does a lot of positive work.`, `Across the ${flow}, the push is sideways to the motion and does no work.`, `${capital(slow)}, the push is weak and points against the motion, so it does a little negative work.`, "A large plus and a small minus don't cancel. The loop gives more than zero, so there's no U for this push."],
        sense: "A force can point the same way everywhere and still have no potential energy, which surprises most people.",
        because: "If there were a U, it would drop more along the fast side than along the slow side. But then it couldn't stay level on both of the paths across.",
      };
    },
    (r) => {
      const v = r.pick([2, 3, 5]), what = r.pick(["An electron", "A proton", "A charged drop of oil"]);
      return {
        question: `${what} flies through the field of a magnet. The force on it is always sideways to its motion, and it's ${v} times as strong when it goes ${v} times as fast. What happens to its energy?`,
        right: ["Its kinetic energy stays the same, but this force has no simple U", "A sideways force does no work. But one number per place can't describe a force that depends on speed."],
        wrong: [["It grows, because there's a force on it all the time", "A force transfers energy only if part of it points along the motion. This one points sideways, so it doesn't give or take any.", "force-for-energy"], ["It turns into stored energy of the magnet, U = force × distance", "There's no such U. Two charges at the same place with different speeds feel different forces.", "any-force-will-do"]],
        solution: ["Work is the part of the force along the motion, times the distance.", "This force has no part along the motion, so its work is zero and T stays the same.", "It doesn't have a simple potential energy either, because at one place the force can have many sizes, one for each speed.", "So some forces only bend the path and leave the kinetic energy alone."],
        sense: "That's how magnets can keep fast particles going around a ring for hours without speeding them up or slowing them down.",
        because: "In a steady field the path can be a perfect circle. If the energy changed, the circle would get wider or narrower.",
      };
    },
    (r) => {
      const [thing, use] = r.pick([["a plate that lets no gravity through", "a stone above it weighs nothing"], ["a paint that keeps gravity out", "a painted stone weighs nothing"], ["a switch that turns gravity off in a room", "a stone in that room weighs nothing"]] as const);
      return {
        question: `Someone claims to have found ${thing}, so that ${use}. Using it costs no energy. Why can't that be right?`,
        right: ["Lift it there, drop it outside, and you get energy from nothing", "Every round trip would give you weight times height, and nothing would be used up."],
        wrong: [["It could well be right, because you'd still know the weight at every spot", "That isn't enough. The round trip has to give zero, and here it would give you something every time.", "any-force-will-do"], ["A stone without weight has no energy at all, so you couldn't even lift it", "Without weight it's just easier to lift. It still has its mass, and its weight comes back as soon as it leaves that place.", "zero-is-nothing"]],
        solution: ["Go around a closed loop. First lift the stone where it weighs nothing, which takes no work.", "Then move it to the side, where gravity acts, and let it down. Gravity gives you weight times height.", "Go back to the start and around again. Every lap gives you energy, and nothing has changed.", "Nobody has ever found a loop like that in nature, so something in the claim must be false."],
        sense: "If using it cost at least weight times height for each stone, there'd be no contradiction. But nobody has found even that.",
        because: "The potential energy of the stone up there would have to be zero by one route and weight times height by another.",
      };
    },
    (r) => {
      const [one, many] = r.pick([["Two clusters of stars pass through each other and move apart more slowly than they met", "stars inside each cluster"], ["A block slides across a table and comes to rest", "atoms of the block and the table"], ["Two swarms of space dust, held together by gravity, meet and move apart more slowly than before", "grains inside each swarm"]] as const);
      return {
        question: `${one}. The forces between the smallest parts are all conservative. Where is the missing kinetic energy?`,
        right: [`In the motion of the ${many}`, "The motion of the whole has turned into jumbled motion of the parts, each going its own way."],
        wrong: [["It's gone, as always with friction", "If you follow every single part, nothing is lost. It only looks that way when you watch the whole.", "gone-for-good"], ["It was never there, because conservative forces can't change any speed", "They do change speeds. What stays the same is the total energy, added up over all the parts.", "left-out"]],
        solution: ["No force between two parts ever loses any energy, so the total over all the parts stays the same.", "There's less motion of the whole than before.", `So there must be more motion inside, and the ${many} have the missing energy.`, "Whether something looks like friction depends on how closely you look."],
        sense: "With a block on a table you can feel it, because the spot where they rubbed is warm.",
        because: "Film the parts one by one and play the film backward. It doesn't break any law, so nothing can have been lost along the way.",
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
          { value: Math.sqrt(20 * L), why: `You used the length of the track. The track only steers, and the energy comes from the drop of ${num(h)} m.`, mistake: "route-must-matter", work: [`√(2 × 10 × ${num(L)}) = ${num(Math.sqrt(20 * L))} m/s`] },
          { value: v * v, why: `${num(v * v)} is v². You still have to take the square root.`, mistake: "stopped-early", work: [`2 × 10 × ${num(h)} = ${num(v * v)}`] },
          { value: Math.sqrt(10 * h), why: "The 2 got lost. It comes from the ½ in ½ m v² = m g h.", mistake: "upside-down", work: [`√(10 × ${num(h)}) = ${num(Math.sqrt(10 * h))} m/s`] },
        ],
        typed: { unit: "m/s", hint: "The track can't give or take energy. So m g h turns into ½ m v², and only the height matters." },
        solution: [`The push of the track is always at right angles to the motion, so it does no work. All the energy comes from the ${num(h)} m of height.`, `m g h = ½ m v². The mass is on both sides, so it drops out: v² = 2 × 10 × ${num(h)} = ${num(v * v)}.`, `v = √${num(v * v)} = ${v} m/s.`],
        sense: `A stone dropped straight down from ${num(h)} m would land at ${v} m/s too. It would just take less time.`,
        proof: () => slide(h, L),
      };
    }
    const [thing, up] = v < 9 ? r.pick([["A sliding ice cube", "the side of a smooth bowl"], ["A skateboarder", "a ramp"], ["A puck", "a smooth icy bank"]] as const) : r.pick([["A roller coaster car", "the next hill of the track"], ["A bobsled", "the icy end of the run"], v < 16 ? ["A cyclist who stops pedaling", "a hill, with hardly any friction"] : ["A skier on hard ice", "the next slope"]] as const);
    return {
      question: `${thing} is going ${v} m/s at the lowest point and coasts up ${up}. ${TAKE} How high above the lowest point does the climb end if no energy is lost?`,
      right: { value: h, why: `½ v² = g h, so h = ${num(v * v)} / 20 = ${num(h)} m.` },
      wrong: [
        { value: (v * v) / 10, why: "You lost the ½ in ½ m v², so the height came out twice as large.", mistake: "upside-down", work: [`${num(v * v)} / 10 = ${num((v * v) / 10)} m`] },
        { value: v / 20, why: "The speed has to be squared. Going twice as fast takes you four times as high.", mistake: "grows-evenly", work: [`${v} / 20 = ${num(v / 20)} m`] },
        { value: (v * v) / 2, why: `${num((v * v) / 2)} is the kinetic energy of each kilogram. Now ask how many meters that lifts it.`, mistake: "stopped-early", work: [`½ × ${v}² = ${num((v * v) / 2)}`] },
      ],
      typed: { unit: "m", hint: "At the highest point nothing moves, so all of ½ m v² has become m g h." },
      solution: [`At the bottom each kilogram has ½ × ${v}² = ${num((v * v) / 2)} J of kinetic energy.`, `Each meter up costs each kilogram 10 J, so the climb ends at ${num((v * v) / 2)} / 10 = ${num(h)} m.`],
      sense: "We didn't need the mass or the slope. Going straight up, the height would be the same.",
      proof: () => moving({ vy: v }, () => [0, -G], (b) => b.vy <= 0, v / 40000).y,
    };
  }
  if (level === 2) {
    if (r.chance(0.6)) {
      const [a, b, c] = r.pick(TRIPLES), up = r.chance(0.35), v0 = up ? c : a, v = up ? a : c, d = (b * b) / 20, low = r.pick([2, 3, 4, 5, 6, 8]), h1 = up ? low : round(low + d, 5), h2 = up ? round(low + d, 5) : low;
      const thing = c < 11 ? r.pick(["A skateboarder", "A sled", "A soapbox car"]) : r.pick(["A roller coaster car", "A bobsled", "A skier on ice"]);
      const fall = Math.sqrt(20 * d), other = Math.sqrt(Math.max(0, v0 * v0 + (up ? -20 * h2 : 20 * h1)));
      return {
        question: `${thing} is going ${v0} m/s at a point ${num(h1)} m above the ground, then coasts without friction to a point ${num(h2)} m above the ground. ${TAKE} What is the speed there?`,
        right: { value: v, why: `v² ${up ? "loses" : "gains"} 2 × 10 × ${num(d)} = ${num(b * b)}: ${num(v0 * v0)} ${up ? "−" : "+"} ${num(b * b)} = ${num(v * v)}, and the root is ${v} m/s.` },
        wrong: [
          { value: up ? v0 - fall : v0 + fall, why: `Speeds don't add up, energies do. ${num(fall)} m/s is the speed you'd ${up ? "need to climb that far and stop" : "reach from rest"}.`, mistake: "plain-adding", work: [`${v0} ${up ? "−" : "+"} ${num(fall)} = ${num(up ? v0 - fall : v0 + fall)} m/s`] },
          { value: up ? Math.sqrt(v0 * v0 + b * b) : fall, why: up ? "Climbing costs energy, so you have to subtract it. You added it instead." : `That's the speed you'd reach from rest. But there was already a speed of ${v0} m/s at the start.`, mistake: up ? "lost-sign" : "left-out", work: up ? [`${num(v0 * v0)} + ${num(b * b)} = ${num(v0 * v0 + b * b)}`, `√${num(v0 * v0 + b * b)} = ${num(Math.sqrt(v0 * v0 + b * b))} m/s`] : [`√(2 × 10 × ${num(d)}) = ${num(fall)} m/s`] },
          { value: v * v, why: `${num(v * v)} is v². You still have to take the square root.`, mistake: "stopped-early", work: [`${num(v0 * v0)} ${up ? "−" : "+"} ${num(b * b)} = ${num(v * v)}`] },
          { value: other, why: up ? `You counted a climb of all ${num(h2)} m from the ground, but the start is already ${num(h1)} m up.` : `You counted a drop of all ${num(h1)} m to the ground, but the end is still ${num(h2)} m up.`, mistake: "left-out", work: [`√(${num(v0 * v0)} ${up ? "−" : "+"} 20 × ${num(up ? h2 : h1)}) = ${num(other)} m/s`] },
        ].filter((w) => w.value > 0),
        typed: { unit: "m/s", hint: "How much does the height change, and does that give energy or take it? Combine that with ½ v² at the start, not with the speed." },
        solution: [`The height changes from ${num(h1)} to ${num(h2)} m. That's a ${up ? "climb" : "drop"} of ${num(d)} m, so each kilogram ${up ? "pays" : "gets"} 10 × ${num(d)} = ${num((b * b) / 2)} J.`, `At the start each kilogram has ½ × ${v0}² = ${num((v0 * v0) / 2)} J of kinetic energy.`, `At the end that's ${num((v0 * v0) / 2)} ${up ? "−" : "+"} ${num((b * b) / 2)} = ${num((v * v) / 2)} J, so v² = ${num(v * v)}.`, `v = ${v} m/s.`],
        sense: up ? `That's slower than the ${v0} m/s at the start, which makes sense after a climb.` : `That's more than ${v0} and more than ${num(fall)}, but less than the two added together.`,
        proof: () => (up ? moving({ vx: v0 }, () => [-G * 0.5, 0], (q) => q.x >= 2 * d, d / 20000 / 4).vx : slide(d, 3 * d, v0)),
      };
    }
    const [what, lengths, most] = r.pick([["A lamp on a cord", [0.8, 1, 1.5, 2], 7], ["A stone on a string", [0.6, 1.2, 1.8], 7], ["A child on a swing", [2, 2.5, 3, 4], 5], ["A wrecking ball on a cable", [8, 10, 12, 15], 3], ["A climber on a rope", [6, 9, 10, 14], 5], ["A big museum pendulum", [5, 7, 11], 3]] as const), [deg, cos] = r.pick(SLANTS.slice(0, most));
    const L = r.pick(lengths), h = L * (1 - cos), v = Math.sqrt(20 * h);
    return {
      question: `${what} ${num(L)} m long is released from rest at ${deg}° from the vertical. The cosine of ${deg}° is ${deg === 60 ? "" : "about "}${cos}. ${TAKE} What is the speed at the lowest point?`,
      right: { value: v, why: `The start is ${num(L)} × (1 − ${cos}) = ${num(h)} m above the lowest point, and √(2 × 10 × ${num(h)}) = ${num(v)} m/s.` },
      wrong: [
        { value: Math.sqrt(20 * L * cos), why: `${num(L)} × ${cos} = ${num(L * cos)} m is how far the start is below the hook. You need how far it is above the lowest point.`, mistake: "wrong-share", work: [`h = ${num(L)} × ${cos} = ${num(L * cos)} m`, `√(20 × ${num(L * cos)}) = ${num(Math.sqrt(20 * L * cos))} m/s`] },
        { value: Math.sqrt(20 * L), why: `The drop isn't the whole length of ${num(L)} m. That would be true only for a start level with the hook.`, mistake: "wrong-share", work: [`√(20 × ${num(L)}) = ${num(Math.sqrt(20 * L))} m/s`] },
        { value: v * v, why: `${num(v * v)} is v². You still have to take the square root.`, mistake: "stopped-early", work: [`20 × ${num(h)} = ${num(v * v)}`] },
        { value: h, why: `${num(h)} m is the height of the start. Now turn that into a speed.`, mistake: "stopped-early", work: [`${num(L)} − ${num(L * cos)} = ${num(h)}`] },
      ],
      typed: { unit: "m/s", hint: "How far below the hook is the start, and how far below it is the lowest point? The difference is the drop." },
      solution: ["The pull along the string is always at right angles to the swing, so it does no work. Only the drop counts.", `The start is ${num(L)} × ${cos} = ${num(L * cos)} m below the hook, and the lowest point is ${num(L)} m below it.`, `So the drop is ${num(L)} − ${num(L * cos)} = ${num(h)} m.`, `v = √(2 × 10 × ${num(h)}) = ${num(v)} m/s.`],
      sense: `From a start level with the hook, the drop would be the whole length and the speed ${num(Math.sqrt(20 * L))} m/s. This start is lower, so the speed has to be less.`,
      proof: () => L * -moving({ x: Math.acos(cos) }, (b) => [(-G / L) * Math.sin(b.x), 0], (b) => b.x <= 0, 0.0002 * Math.sqrt(L)).vx,
    };
  }
  if (r.chance(0.55)) {
    const R = r.pick([5, 6, 8, 10, 12]), H = r.pick([2.7, 2.8, 3, 3.2, 3.5, 4]) * R, m = r.pick([200, 300, 400, 500, 600]), v2 = 20 * (H - 2 * R), w = m * G, need = (m * v2) / R, N = need - w;
    return {
      question: `A roller coaster car of ${m} kg starts from rest ${num(H)} m up and runs, without friction, through a round loop with a radius of ${R} m that starts at ground level. ${TAKE} How hard does the track push on the car at the top of the loop?`,
      right: { value: N, why: `At the top v² = 20 × (${num(H)} − ${2 * R}) = ${num(v2)}. The circle needs m v² / r = ${num(need)} N inward. The weight gives ${num(w)} N of that, and the track gives the other ${num(N)} N.` },
      wrong: [
        { value: need, why: `${num(need)} N is the total force the circle needs. At the top the weight points inward too, and it provides ${num(w)} N of that.`, mistake: "left-out", work: [`${m} × ${num(v2)} / ${R} = ${num(need)} N`] },
        { value: need + w, why: "You added the weight. At the top it points down, toward the center of the loop. So it helps, and the track has less to do.", mistake: "lost-sign", work: [`${num(need)} + ${num(w)} = ${num(need + w)} N`] },
        { value: (m * 20 * H) / R - w, why: `You used the speed at the bottom. At the top the car is ${2 * R} m up, so it has dropped less.`, mistake: "left-out", work: [`v² = 20 × ${num(H)} = ${num(20 * H)}`, `${m} × ${num(20 * H)} / ${R} − ${num(w)} = ${num((m * 20 * H) / R - w)} N`] },
        { value: w, why: "That's just the weight. The track's push depends on how fast the car is going, because the car has to be bent around the loop.", mistake: "stopped-early", work: [`${m} × 10 = ${num(w)} N`] },
      ],
      typed: { unit: "N", hint: "First use the drop to get the speed at the top. Then find the force the circle needs, m v² / r. What provides it?" },
      solution: [`The top of the loop is 2 × ${R} = ${2 * R} m up. So the car has dropped ${num(H)} − ${2 * R} = ${num(H - 2 * R)} m, and v² = 20 × ${num(H - 2 * R)} = ${num(v2)}.`, `To go around a circle, it needs a force toward the center: m v² / r = ${m} × ${num(v2)} / ${R} = ${num(need)} N.`, `At the top the center is below the car, so the weight and the push N of the track both point toward it: ${num(w)} + N = ${num(need)}.`, `N = ${num(need)} − ${num(w)} = ${num(N)} N.`],
      sense: `It's more than zero, so the car really does press on the track. If it started lower than ${num(2.5 * R)} m, it wouldn't make it around. Real loops are narrower at the top, because at the bottom of a round one like this you'd feel ${num(1 + (2 * H) / R)} times your weight.`,
      proof: () => { const v = moving({ vx: slide(H, 2 * H) / R }, (b) => [(-G / R) * Math.sin(b.x), 0], (b) => b.x >= Math.PI, 0.0002).vx * R; return (m * v * v) / R - m * G; },
    };
  }
  const [who, m, rope, L, most] = r.pick([["child", r.pick([20, 25, 30, 35, 40]), "ropes", r.pick([2, 2.5, 3, 4]), 5], ["acrobat", r.pick([50, 55, 60, 70]), "ropes", r.pick([4, 5, 6]), 8], ["wrecking ball", r.pick([500, 800, 1000, 1500]), "a cable", r.pick([8, 10, 12]), 3], ["climber", r.pick([60, 65, 70, 80]), "a rope", r.pick([10, 12, 15]), 5]] as const), [deg, cos] = r.pick(SLANTS.slice(0, most));
  const h = L * (1 - cos), v2 = 20 * h, w = m * G, bend = (m * v2) / L, T = w + bend, tie = rope.replace(/^a /, "the "), many = rope === "ropes";
  return {
    question: `${capital(an(m))} kg ${who} swings on ${rope} ${num(L)} m long. The swing started from rest at ${deg}° from the vertical (the cosine is ${deg === 60 || deg === 90 ? "" : "about "}${cos}). ${TAKE} With what force ${many ? "do the ropes together pull" : `does ${tie} pull`} on the ${who} at the lowest point?`,
    right: { value: T, why: `At the lowest point the pull has to hold up the weight of ${num(w)} N and also bend the path, which takes another m v² / r = ${num(bend)} N.` },
    wrong: [
      { value: w, why: "That's enough only when there's no swinging. At the lowest point the path curves upward, and that takes an extra pull.", mistake: "left-out", work: [`${num(m)} × 10 = ${num(w)} N`] },
      { value: bend, why: "That's the force that bends the path. Something has to hold up the weight as well.", mistake: "left-out", work: [`v² = 20 × ${num(h)} = ${num(v2)}`, `${num(m)} × ${num(v2)} / ${num(L)} = ${num(bend)} N`] },
      { value: w + bend / 2, why: "The 2 got lost. It comes from the ½ in ½ m v² = m g h.", mistake: "upside-down", work: [`v² = 10 × ${num(h)} = ${num(v2 / 2)}`, `${num(w)} + ${num(m)} × ${num(v2 / 2)} / ${num(L)} = ${num(w + bend / 2)} N`] },
      { value: Math.abs(w - bend), why: "You subtracted one from the other. At the lowest point the center is above, so the pull has to hold up the weight and bend the path on top of that.", mistake: "lost-sign", work: [`the difference between ${num(w)} and ${num(bend)} is ${num(Math.abs(w - bend))} N`] },
      { value: w + (m * 20 * L * cos) / L, why: `You used ${num(L)} × ${cos} as the drop. That's how far the start is below the hook, not how far it is above the lowest point.`, mistake: "wrong-share", work: [`v² = 20 × ${num(L * cos)} = ${num(20 * L * cos)}`, `${num(w)} + ${num(m)} × ${num(20 * L * cos)} / ${num(L)} = ${num(w + 20 * m * cos)} N`] },
    ].filter((q) => q.value > 0),
    typed: { unit: "N", hint: "Get v² from the drop. The path is a circle, so the total force toward the hook has to be m v² / r." },
    solution: [`The drop is ${num(L)} − ${num(L)} × ${cos} = ${num(h)} m, so v² = 2 × 10 × ${num(h)} = ${num(v2)}.`, `At the lowest point the motion follows a circle around the hook. That takes a total upward force of m v² / r = ${num(m)} × ${num(v2)} / ${num(L)} = ${num(bend)} N.`, `${capital(rope === "ropes" ? "the ropes pull" : `${tie} pulls`)} up and the weight of ${num(w)} N pulls down, so pull − ${num(w)} = ${num(bend)}.`, `So the pull is ${num(w)} + ${num(bend)} = ${num(T)} N.`],
    sense: `That's ${num(round(T / w, 3))} times the weight. The length cancels, so it would be the same on a shorter or longer rope.`,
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
          { value: k * x, why: `That's the force at the end, ${num(k * x)} N. It grew from zero, so the energy is less than that force times the distance.`, mistake: "force-for-energy", work: [`${num(k)} × ${x} = ${num(k * x)}`] },
          { value: k * x * x, why: "The ½ is missing. You used the full final force for the whole distance, but it started at zero.", mistake: "upside-down", work: [`${num(k)} × ${x}² = ${num(k * x * x)} J`] },
          { value: (k * x) / 2, why: `The ${x} m has to be squared.`, mistake: "grows-evenly", work: [`½ × ${num(k)} × ${x} = ${num((k * x) / 2)}`] },
        ],
        typed: { unit: "J", hint: "The force grows evenly from zero to k x. Multiply the average force by the distance." },
        solution: [`At the end the force is k x = ${num(k)} × ${x} = ${num(k * x)} N, and at the start it was zero.`, `The average is ${num((k * x) / 2)} N over ${x} m, which gives ${num((k * x) / 2)} × ${x} = ${num(E)} J.`, `The formula gives the same: ½ k x² = ½ × ${num(k)} × ${x}² = ${num(E)} J.`],
        sense: `With ${num(E)} J you could lift a 1 kg bag by ${num(E * 10)} cm.`,
        proof: () => area((s) => k * s, 0, x),
      };
    }
    if (kind === 1) {
      const [thing, energies, ways] = r.pick([["The spring of a toy", [0.02, 0.03, 0.04, 0.05, 0.06], [2, 3]], ["A door spring", [0.2, 0.3, 0.4, 0.5, 0.6], [3, 4, 5]], ["A trampoline spring", [1, 2, 3], [3]], ["An exercise band that pulls like a spring", [1, 1.5, 2, 3], [10, 15, 20]]] as const);
      const E = r.pick(energies), n = r.pick([2, 3, 4]), more = r.chance(0.7), a = r.pick(ways), start = more ? E : E * n * n, end = more ? E * n * n : E;
      return {
        question: `${thing} stores ${num(start)} J when it's stretched by ${more ? a : a * n} cm. How much does it store at ${more ? a * n : a} cm?`,
        right: { value: end, why: more ? `It's stretched ${n} times as far, and the energy goes with the square: ${n} × ${n} = ${n * n} times as much.` : `It's stretched 1/${n} as far, and the energy goes with the square: 1/${n * n} as much.` },
        wrong: [
          { value: more ? E * n : start / n, why: `You let the energy ${more ? "grow" : "shrink"} evenly with the stretch. But ${more ? "each new centimeter costs more than the one before" : "the last centimeters are the expensive ones, because that's where the spring pulls hardest"}.`, mistake: "grows-evenly", work: [`${num(start)} ${more ? "×" : "/"} ${n} = ${num(more ? E * n : start / n)} J`] },
          { value: more ? E * n * n * n : start / n ** 3, why: "You used the factor three times. The energy goes with the square, so it comes in only twice.", mistake: "upside-down", work: [`${n} × ${n} × ${n} = ${n ** 3}`, `${num(start)} ${more ? "×" : "/"} ${n ** 3} = ${num(more ? E * n ** 3 : start / n ** 3)} J`] },
          { value: start, why: "You used the same energy as before. But the stretch has changed, and the energy depends on it.", mistake: "left-out", work: [`nothing done, so still ${num(start)} J`] },
        ],
        typed: { unit: "J", hint: `${more ? "How many times as far is it stretched?" : "What fraction of the old stretch is it?"} The energy is ½ k x², so what does the square do?` },
        solution: [`${more ? a * n : a} cm is ${more ? n : `1/${n}`} ${more ? "times" : "of"} ${more ? a : a * n} cm.`, `In ½ k x² the stretch is squared, so the energy changes by a factor of ${n}² = ${n * n}: ${num(start)} ${more ? "×" : "/"} ${n * n} = ${num(end)} J.`],
        sense: `At ${n} times the stretch, the pull is ${n} times as strong and acts over ${n} times the distance. That's where ${n} × ${n} comes from.`,
        proof: () => { const k = (2 * start) / ((more ? a : a * n) * 0.01) ** 2; return area((s) => k * s, 0, (more ? a * n : a) * 0.01); },
      };
    }
    const q1 = r.pick([1, 2, 3, 4, 5]) * r.sign(), q2 = r.pick([1, 2, 3, 4, 6]) * r.sign(), d = r.pick([0.05, 0.1, 0.15, 0.2, 0.3, 0.4, 0.5]), U = (0.009 * q1 * q2) / d, alike = U > 0, pair = alike ? num(q1 * q2) : `(${num(q1 * q2)})`, name = (q: number) => `${q > 0 ? "+" : "−"}${Math.abs(q)}`;
    return {
      question: `Two small charges of ${name(q1)} and ${name(q2)} millionths of a coulomb are ${d} m apart. With k = 9 × 10⁹, how much energy do they store together? Count it as zero when they're very far apart.`,
      right: { text: `${num(U)} J`, value: U, why: `k q₁ q₂ / r: the charges give ${num(q1 * q2)} × 10⁻¹², and 9 × 10⁹ × ${num(Math.abs(q1 * q2))} × 10⁻¹² / ${d} = ${num(Math.abs(U))}. ${alike ? "Like charges have to be pushed together, so it's positive." : "Unlike charges attract, so it's like a debt, below zero."}` },
      wrong: [
        { text: `${num(-U)} J`, value: -U, why: alike ? "Two like charges push each other away. It takes work to bring them together, so the energy is positive." : "Two unlike charges attract each other. It takes work to pull them apart, so the energy is negative.", mistake: "lost-sign", work: [`the size ${num(Math.abs(U))} is right, the sign is not`] },
        { text: `${num(U / d)} J`, value: U / d, why: "You divided by the distance squared. That gives the force in newtons, not the energy.", mistake: "force-for-energy", work: [`9 × 10⁹ × ${pair} × 10⁻¹² / ${d}² = ${num(U / d)}`] },
        { text: `${num(U * d)} J`, value: U * d, why: "You left out the distance. Charges store more energy when they're close together than when they're far apart.", mistake: "left-out", work: [`9 × 10⁹ × ${pair} × 10⁻¹² = ${num(U * d)}`] },
      ],
      solution: [`The formula is U = k q₁ q₂ / r, with the signs of the charges.`, `The charges give ${inside(q1)} × ${inside(q2)} = ${num(q1 * q2)}, times 10⁻¹², because a millionth times a millionth is 10⁻¹².`, `9 × 10⁹ × ${pair} × 10⁻¹² = ${num(U * d)}, and dividing by ${d} gives ${num(U)} J.`],
      sense: alike ? "If you let them go, they fly apart with this much energy." : "That's how much it would cost to pull them far apart again.",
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
          { value: v2, why: `${num(v2)} is v². You still have to take the square root.`, mistake: "stopped-early", work: [`2 × ${num(E)} / ${m} = ${num(v2)}`] },
          { value: E, why: `${num(E)} J is the energy of the spring. Now turn that into a speed.`, mistake: "stopped-early", work: [`½ × ${num(k)} × ${x}² = ${num(E)}`] },
          { value: Math.sqrt((k * x) / m), why: `You forgot to square the ${x} m.`, mistake: "grows-evenly", work: [`½ × ${num(k)} × ${x} = ${num((k * x) / 2)}`, `√(2 × ${num((k * x) / 2)} / ${m}) = ${num(Math.sqrt((k * x) / m))} m/s`] },
          { value: v / Math.SQRT2, why: "A ½ got lost. Both energies have one, and in v² = 2 E / m it shows up as a 2.", mistake: "upside-down", work: [`√(${num(E)} / ${m}) = ${num(v / Math.SQRT2)} m/s`] },
        ],
        typed: { unit: "m/s", hint: "First find the energy of the spring, ½ k x². All of it becomes ½ m v²." },
        solution: [`The spring stores ½ k x² = ½ × ${num(k)} × ${num(x * x)} = ${num(E)} J.`, `The table is level, so the height doesn't change, and all of it becomes kinetic energy: ½ × ${m} × v² = ${num(E)}.`, `v² = 2 × ${num(E)} / ${m} = ${num(v2, 5)}.`, `v = √${num(v2, 5)} = ${num(v)} m/s.`],
        sense: `That's ${num(v * 3.6, 2)} km/h, which makes sense for a spring you can squeeze by hand.`,
        proof: () => moving({ x: -x }, (b) => [(-k * b.x) / m, 0], (b) => b.x >= 0, x / v / 4000).vx,
      };
    }
    if (kind === 1) {
      const m = r.pick([0.2, 0.3, 0.5, 0.8, 1, 1.5, 2, 3]), k = r.pick([20, 25, 40, 50, 80, 100, 150, 200, 300]), rest = (m * G) / k, x = 2 * rest, thing = r.pick(m < 1 ? ["toy bird", "ball", "small bell", "bunch of keys"] : ["bag of rice", "stone", "bell", "bag of apples"]);
      if (x > 0.8 || x < 0.03) return null;
      return {
        question: `${capital(an(m))} kg ${thing} is hooked to a hanging spring with k = ${k} N/m. You hold it so that the spring isn't stretched yet, and then let go. ${TAKE} How far does it drop before it turns back?`,
        right: { value: x, why: `Where it turns back, ½ k x² = m g x. So x = 2 m g / k = 2 × ${num(m * G)} / ${k} = ${num(x)} m.` },
        wrong: [
          { value: rest, why: `At ${num(rest)} m the spring just holds up the weight. But the ${thing} is still moving there, and it goes just as far again.`, mistake: "stopped-early", work: [`k x = m g`, `x = ${num(m * G)} / ${k} = ${num(rest)} m`] },
          { value: (2 * m) / k, why: `You used the ${m} kg as if it were newtons. Multiply by g first.`, mistake: "mass-is-weight", work: [`2 × ${m} / ${k} = ${num((2 * m) / k)} m`] },
          { value: Math.sqrt(x), why: "When you divide both sides by x, the square is gone, so there's no root to take.", mistake: "upside-down", work: [`2 × ${num(m * G)} / ${k} = ${num(x, 5)}`, `√${num(x, 5)} = ${num(Math.sqrt(x))}`] },
        ],
        typed: { unit: "m", hint: "At the start and at the turning point nothing moves. How much energy of height is gone by then, and where did it go?" },
        solution: ["It's at rest at the start, and at rest again for an instant at the turning point. So all the energy of height has gone into the spring.", `Height lost: m g x = ${num(m * G)} × x. Gained by the spring: ½ k x² = ${num(k / 2)} × x².`, `${num(k / 2)} x² = ${num(m * G)} x. Divide by x: ${num(k / 2)} x = ${num(m * G)}.`, `x = ${num(m * G)} / ${num(k / 2)} = ${num(x)} m.`],
        sense: `It could hang at rest at ${num(rest)} m. So it swings around that point, going just as far below it as above.`,
        proof: () => moving({}, (b) => [G - (k * b.x) / m, 0], (b) => b.t > 1e-6 && b.vx <= 0, 0.0003 * Math.sqrt(x)).x,
      };
    }
    const q1 = r.pick([1, 2, 3, 4]), q2 = r.pick([1, 2, 3, 5]), d = r.pick([0.05, 0.1, 0.2, 0.3]), m = r.pick([0.001, 0.002, 0.004, 0.005, 0.01]), U = (0.009 * q1 * q2) / d, v2 = (2 * U) / m, v = Math.sqrt(v2);
    if (v > 60 || v < 3) return null;
    return {
      question: `A bead of ${m} kg carries +${q1} ${q1 === 1 ? "millionth" : "millionths"} of a coulomb. It's held ${d} m from a fixed charge of +${q2} ${q2 === 1 ? "millionth" : "millionths"}, then let go on smooth ice. With k = 9 × 10⁹, how fast is it going in the end, when it's very far away?`,
      right: { value: v, why: `They store k q₁ q₂ / r = ${num(U)} J, and far away all of that is kinetic energy: v = √(2 × ${num(U)} / ${m}) = ${num(v)} m/s.` },
      wrong: [
        { value: Math.sqrt(v2 / d), why: "You divided by the distance squared. That gives the force at the start, not the stored energy.", mistake: "force-for-energy", work: [`${num(U * d)} / ${d}² = ${num(U / d)}`, `√(2 × ${num(U / d)} / ${m}) = ${num(Math.sqrt(v2 / d))} m/s`] },
        { value: v2, why: `${num(v2)} is v². You still have to take the square root.`, mistake: "stopped-early", work: [`2 × ${num(U)} / ${m} = ${num(v2)}`] },
        { value: v / Math.SQRT2, why: "The 2 got lost. It comes from the ½ in ½ m v² = U.", mistake: "upside-down", work: [`√(${num(U)} / ${m}) = ${num(v / Math.SQRT2)} m/s`] },
        { value: U, why: `${num(U)} J is the stored energy. Now turn that into a speed.`, mistake: "stopped-early", work: [`0.009 × ${q1 * q2} / ${d} = ${num(U)}`] },
      ],
      typed: { unit: "m/s", hint: "The push keeps changing, so don't try to follow it. How much energy is stored at the start, and what has it become at the end?" },
      solution: [`Stored at the start: U = k q₁ q₂ / r = 9 × 10⁹ × ${q1 * q2} × 10⁻¹² / ${d} = ${num(U)} J.`, "Very far away U is zero, and the fixed charge hasn't moved. So all of it is the kinetic energy of the bead.", `½ × ${m} × v² = ${num(U)}, so v² = ${num(v2)}.`, `v = ${num(v)} m/s.`],
      sense: "The push gets weaker and weaker as the bead moves away, so it picks up most of its speed early on.",
      proof: () => { const F = (q: number) => (0.009 * q1 * q2) / (q * q); return Math.sqrt((2 * (area(F, d, 20 * d, 8000) + area(F, 20 * d, 800 * d, 8000))) / m); },
    };
  }
  if (r.chance(0.5)) {
    const jump = r.chance(0.5), m = jump ? r.pick([50, 60, 70, 80]) : r.pick([0.5, 1, 2, 3, 5]), h = jump ? r.pick([8, 10, 12, 15, 20]) : r.pick([0.3, 0.4, 0.5, 0.6, 0.8, 1]), x = jump ? h * r.pick([0.6, 0.8, 1, 1.2, 1.5]) : h * r.pick([0.1, 0.2, 0.25, 0.3, 0.5]), w = m * G, k = (2 * w * (h + x)) / (x * x);
    if (Math.abs(k - round(k, 3)) > 1e-9 * k || k > 20000 || (jump && k < 30)) return null;
    const plain = Math.sqrt((2 * w * h) / k), rest = w / k, who = r.pick(PEOPLE), end = jump ? h + x : x, thing = r.pick(["stone", "ball", "bag of sand"]);
    return {
      question: jump ? `${who}, ${m} kg, steps off a bridge on a bungee cord. The cord is ${h} m long, and after that it stretches like a spring with k = ${num(k)} N/m. There is no friction. ${TAKE} How far below the bridge is the lowest point?` : `${capital(an(m))} kg ${thing} falls from rest onto an upright spring with k = ${num(k)} N/m. It starts ${num(h)} m above the top of the spring. ${TAKE} How far does it squeeze the spring?`,
      right: { value: end, why: `At the lowest point all the energy from the height is in the spring: ${num(w)} × (${num(h)} + x) = ½ × ${num(k)} × x². That gives x = ${num(x)} m${jump ? `, so ${num(h)} + ${num(x)} = ${num(end)} m` : ""}.` },
      wrong: [
        { value: jump ? h + plain : plain, why: `You counted the height only down to where the ${jump ? "cord starts to stretch" : "spring begins"}. It keeps going down for another x meters, and that height counts too.`, mistake: "left-out", work: [`½ × ${num(k)} × x² = ${num(w)} × ${num(h)}`, `x = ${num(plain)} m${jump ? `, and ${num(h)} + ${num(plain)} = ${num(h + plain)} m` : ""}`] },
        { value: jump ? h + rest : rest, why: `That's where the ${jump ? "cord" : "spring"} just holds up the weight. It's going fastest there, so that can't be where it turns back.`, mistake: "stopped-early", work: [`x = ${num(w)} / ${num(k)} = ${num(rest)} m${jump ? `, and ${num(h)} + ${num(rest)} = ${num(h + rest)} m` : ""}`] },
        { value: jump ? x : h + x, why: jump ? `That's only how far the cord has stretched. You have to add its own ${h} m.` : "That's the whole drop from the start. The question asks only for the last part, on the spring.", mistake: "stopped-early", work: [jump ? `x = ${num(x)} m` : `${num(h)} + ${num(x)} = ${num(h + x)} m`] },
      ],
      typed: { unit: "m", hint: `At the lowest point nothing moves. Count all the height that was lost, including the part while the ${jump ? "cord was stretching" : "spring was being squeezed"}.` },
      solution: [`Nothing moves at the start or at the lowest point. So the energy lost from the height is exactly what the ${jump ? "cord" : "spring"} has stored.`, `The whole drop is ${num(h)} + x, so ${num(w)} × (${num(h)} + x) = ½ × ${num(k)} × x².`, `Put everything on one side: ${num(k / 2)} x² − ${num(w)} x − ${num(w * h)} = 0.`, `The positive solution is x = (${num(w)} + √(${num(w)}² + 4 × ${num(k / 2)} × ${num(w * h)})) / ${num(k)} = ${num(x)} m.`, `Check: ${num(w)} × ${num(h + x)} = ${num(w * (h + x))} J, and ½ × ${num(k)} × ${num(x * x)} = ${num((k * x * x) / 2)} J.${jump ? ` So the lowest point is ${num(h)} + ${num(x)} = ${num(end)} m below the bridge.` : ""}`],
      sense: `At rest, the ${jump ? "cord would stretch" : "spring would be squeezed"} by only ${num(rest)} m. ${jump ? `After a fall like that, ${who} goes much deeper.` : `Because it falls, the ${thing} goes much deeper.`}`,
      proof: () => (jump ? 0 : -h) + moving({}, (b) => [G - (b.x > h ? (k * (b.x - h)) / m : 0), 0], (b) => b.t > 1e-6 && b.vx <= 0, Math.sqrt(h) / 8000).x,
    };
  }
  const [planet, K, unit] = r.pick([["the Earth", 60, "Earth radii"], ["Mars", 12, "Mars radii"], ["the Moon", 3, "Moon radii"], ["Venus", 54, "Venus radii"]] as const), out = r.pick([1.2, 1.25, 1.5, 2, 2.5, 3, 4, 5, 6, 8]), E = K * (1 - 1 / out);
  if (Math.abs(E - round(E, 4)) > 1e-9) return null;
  return {
    question: `On the ground of ${planet} each kilogram has U = −${K} million J, and at a distance r from the center it has −${K} / r, with r in ${unit}. A probe is shot straight up with ${num(E)} million J of kinetic energy per kilogram. How far from the center does it turn back? Ignore the air.`,
    right: { value: out, why: `The total is ${num(E)} − ${K} = ${num(E - K)}. Where it turns back, all of that is U: ${K} / r = ${num(K - E)}, so r = ${num(out)}.` },
    wrong: [
      { value: 1 + E / K, why: "You kept the pull as strong as it is on the ground. It gets weaker, so the same energy carries the probe farther.", mistake: "grows-evenly", work: [`${num(E)} / ${K} = ${num(E / K)} radii up`, `1 + ${num(E / K)} = ${num(1 + E / K)}`] },
      { value: K / E, why: `You set ${K} / r equal to the kinetic energy. But the probe starts out ${K} million J in debt, and that has to go into the total.`, mistake: "left-out", work: [`${K} / ${num(E)} = ${num(K / E)}`] },
      { value: out - 1, why: "That's the height above the ground. The distance from the center is one radius more.", mistake: "stopped-early", work: [`${num(out)} − 1 = ${num(out - 1)}`] },
      { value: K / (K + E), why: "The kinetic energy went in with the wrong sign. The probe would turn back below the ground.", mistake: "lost-sign", work: [`${K} / (${K} + ${num(E)}) = ${num(K / (K + E))}`] },
    ],
    typed: { unit: unit, hint: "Kinetic energy and U together stay the same. What's the total on the ground? And how much kinetic energy is left where it turns back?" },
    solution: [`On the ground it has ${num(E)} million J of kinetic energy and U = −${K} million J for each kilogram. The total is ${num(E)} − ${K} = ${num(E - K)} million J, and it stays that way.`, `Where it turns back it's at rest for an instant, so the whole total is U: −${K} / r = ${num(E - K)}.`, `r = ${K} / ${num(K - E)} = ${num(out)}.`],
    sense: `With ${K} million J or more, the total wouldn't be negative and the probe would never come back. ${num(E)} is less than that.`,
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
    else if (kind === 1) { const a = r.int(2, 9), b = r.int(3, 10); way = 2 * (a + b); straight = 0; sum = `2 × (${a} + ${b})`; story = `drags ${thing} once around a yard that is ${a} by ${b} m, back to the start`; }
    else { const [a, b, c] = r.pick(TRIPLES.filter((t) => t[2] < 18)); way = a + b; straight = c; sum = `${a} + ${b}`; story = `pushes ${thing} ${a} m east and then ${b} m north, though going straight would be only ${c} m`; }
    const E = f * way;
    return {
      question: `${who} ${story}. Friction is ${f} N all the way. How much energy does friction take?`,
      right: { value: E, why: `Every meter costs ${f} J, and the total distance is ${sum} = ${way} m. ${f} × ${way} = ${num(E)} J.` },
      wrong: [
        { value: f * straight, why: straight ? `You used the straight distance from start to end, which works for gravity. Friction takes its ${f} J on every meter that actually gets rubbed.` : "You used the rule for gravity, where a round trip costs nothing. Friction turns around with the motion and never pays back.", mistake: "friction-like-gravity", work: [straight ? `${f} × ${straight} = ${num(f * straight)} J` : "back at the start, so 0 J"] },
        { value: kind === 0 ? E / 2 : kind === 1 ? E / 2 : f * Math.max(way - straight, 1), why: kind === 2 ? "That counts only the extra meters of the detour, but the rest gets rubbed too." : `You counted only half the distance${kind === 0 ? ". The way back gets rubbed just as much" : " around the yard"}.`, mistake: "left-out", work: [kind === 2 ? `${f} × ${way - straight} = ${num(f * (way - straight))} J` : `${f} × ${way / 2} = ${num(E / 2)} J`] },
        { value: way / f, why: "You divided. More friction should take more energy, not less.", mistake: "upside-down", work: [`${way} / ${f} = ${num(way / f)}`] },
      ],
      typed: { unit: "J", hint: "Friction points against the motion on every stretch. So which distance counts?" },
      solution: [`Friction always points against the motion, so it takes ${f} J on every meter, whichever way you go.`, `The total distance that gets rubbed is ${sum} = ${way} m.`, `${f} × ${way} = ${num(E)} J, and it all ends up as heat in the things that rub.`],
      sense: straight ? `Going straight would have cost only ${num(f * straight)} J. With friction, the route matters.` : "Gravity's total over the same trip is zero. That's the difference between the two kinds of force.",
      proof: () => lost(f, way),
    };
  }
  if (level === 2) {
    const m = r.pick([2, 4, 5, 10, 20, 30, 40, 50]), v = r.pick([2, 3, 4, 5, 6, 8]), h = r.pick([1, 1.5, 2, 3, 4, 5, 6]), L = round(h * r.pick([1.5, 2, 2.5, 3, 4]), 4), pay = m * G * h, left = (m * v * v) / 2, f = (pay - left) / L;
    if (f < 0.1 * m || Math.abs(f * 2 - Math.round(f * 2)) > 1e-9 || f / (m * G) > 0.6) return null;
    const thing = m < 8 ? r.pick(["box", "bag", "wooden block"]) : r.pick(["crate", "suitcase", "sack of flour", "sled"]), given = `${capital(an(m))} kg ${thing} slides from rest down a rough slope ${num(L)} m long and ${num(h)} m high.`;
    if (r.chance(0.6)) return {
      question: `${given} Friction holds it back with ${num(f)} N. ${TAKE} How fast is it going at the bottom?`,
      right: { value: v, why: `Gravity pays ${num(pay)} J, and friction takes ${num(f)} × ${num(L)} = ${num(f * L)} J. The ${num(left)} J that are left give v = ${v} m/s.` },
      wrong: [
        { value: Math.sqrt(20 * h), why: "That's the speed without friction. But some of the energy has become heat.", mistake: "left-out", work: [`√(2 × 10 × ${num(h)}) = ${num(Math.sqrt(20 * h))} m/s`] },
        { value: Math.sqrt((2 * (pay - f * h)) / m), why: `You multiplied friction by the height, which would be right for gravity. Friction acts along the whole ${num(L)} m.`, mistake: "friction-like-gravity", work: [`${num(f)} × ${num(h)} = ${num(f * h)} J`, `√(2 × ${num(pay - f * h)} / ${m}) = ${num(Math.sqrt((2 * (pay - f * h)) / m))} m/s`] },
        { value: Math.sqrt((2 * (pay + f * L)) / m), why: "You added the work of friction. You have to subtract it, because friction points against the motion.", mistake: "lost-sign", work: [`${num(pay)} + ${num(f * L)} = ${num(pay + f * L)} J`, `√(2 × ${num(pay + f * L)} / ${m}) = ${num(Math.sqrt((2 * (pay + f * L)) / m))} m/s`] },
        { value: left, why: `${num(left)} J is the energy that's left. Now turn that into a speed.`, mistake: "stopped-early", work: [`${num(pay)} − ${num(f * L)} = ${num(left)}`] },
      ],
      typed: { unit: "m/s", hint: "Gravity asks how high, friction asks how far. The energy that's left is ½ m v²." },
      solution: [`Gravity asks how high, so it pays ${num(m * G)} × ${num(h)} = ${num(pay)} J.`, `Friction asks how far, so it takes ${num(f)} × ${num(L)} = ${num(f * L)} J as heat.`, `What's left is kinetic energy: ${num(pay)} − ${num(f * L)} = ${num(left)} J.`, `½ × ${m} × v² = ${num(left)}, so v² = ${v * v} and v = ${v} m/s.`],
      sense: `Without friction it would be ${num(Math.sqrt(20 * h))} m/s, and with friction it should be slower.`,
      proof: () => moving({}, () => [(m * G * h) / L / m - f / m, 0], (b) => b.x >= L, L / v / 4000).vx,
    };
    return {
      question: `${given} It reaches the bottom going ${v} m/s. ${TAKE} How strong was the friction on the way down?`,
      right: { value: f, why: `Gravity paid ${num(pay)} J and only ${num(left)} J arrived. The missing ${num(pay - left)} J were lost over ${num(L)} m, which makes ${num(f)} N.` },
      wrong: [
        { value: pay - left, why: `${num(pay - left)} is the lost energy in joules. The force is that energy for each meter of the slope.`, mistake: "stopped-early", work: [`${num(pay)} − ${num(left)} = ${num(pay - left)}`] },
        { value: (pay - left) / h, why: `You divided the lost energy by the height. But friction acts along all ${num(L)} m of the slope.`, mistake: "friction-like-gravity", work: [`${num(pay - left)} / ${num(h)} = ${num((pay - left) / h)} N`] },
        { value: pay / L, why: `That's the pull of gravity along the slope. Friction must have been weaker, or the ${thing} wouldn't have sped up.`, mistake: "left-out", work: [`${num(pay)} / ${num(L)} = ${num(pay / L)} N`] },
      ],
      typed: { unit: "N", hint: "Compare the energy that gravity gave with the kinetic energy at the bottom. Where did the rest go, and over what distance?" },
      solution: [`Gravity gave ${num(m * G)} × ${num(h)} = ${num(pay)} J.`, `At the bottom it has ½ × ${m} × ${v}² = ${num(left)} J of kinetic energy.`, `The missing ${num(pay)} − ${num(left)} = ${num(pay - left)} J became heat along the ${num(L)} m.`, `Force = energy / distance = ${num(pay - left)} / ${num(L)} = ${num(f)} N.`],
      sense: `It's less than the ${num(pay / L)} N that gravity pulls with along the slope, as it has to be.`,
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
      question: `${thing} starts from rest ${num(h)} m up on the ${side} side of a hollow. Both sides are perfectly smooth, but the level bottom between them is rough and ${D} m wide. The friction there is ${mu} times the weight. It slides across, up the other side, back again, and so on. ${askSpot ? `How far from the ${side} edge of the bottom does it come to rest` : "How many meters does it slide over the rough bottom in all before it stops"}?`,
      right: { value: askSpot ? spot : way, why: `Friction has to take m g h in all: ${mu} × m g × distance = m g × ${num(h)}, so the distance is ${num(h)} / ${mu} = ${num(way)} m.${askSpot ? ` That's ${laps === 1 ? "one crossing" : `${laps} crossings`} of ${D} m plus ${more} m, starting from the ${laps % 2 ? other : side} edge.` : ""}` },
      wrong: askSpot ? [
        { value: way, why: `${num(way)} m is the whole distance on the rough bottom, back and forth. The bottom is only ${D} m wide.`, mistake: "stopped-early", work: [`${num(h)} / ${mu} = ${num(way)} m`] },
        { value: laps % 2 ? rest : D - rest, why: `After ${laps === 1 ? "one crossing" : `${laps} crossings`} it comes from the ${laps % 2 ? other : side} side. You measured the last ${more} m from the other edge.`, mistake: "lost-sign", work: [`${num(way, 4)} − ${laps} × ${D} = ${more} m`, laps % 2 ? `measured from the ${side}` : `${D} − ${more} = ${num(D - rest)} m`] },
        { value: h * mu, why: "You multiplied by the friction number. More friction should make the distance shorter.", mistake: "upside-down", work: [`${num(h)} × ${mu} = ${num(h * mu)} m`] },
      ] : [
        { value: D, why: `That's one crossing. It uses up only ${num(mu * D)} m worth of height, and it started ${num(h)} m up.`, mistake: "left-out", work: [`once across: ${D} m`] },
        { value: h * mu, why: "You multiplied by the friction number. More friction should make the distance shorter.", mistake: "upside-down", work: [`${num(h)} × ${mu} = ${num(h * mu)} m`] },
        { value: way * G, why: "The g is on both sides, in the weight and in the friction, so it drops out.", mistake: "upside-down", work: [`10 × ${num(h)} / ${mu} = ${num(way * G)} m`] },
        { value: 2 * way, why: "Only the rough part counts, once for each crossing. The smooth sides don't take anything.", mistake: "upside-down", work: [`2 × ${num(h)} / ${mu} = ${num(2 * way)} m`] },
      ],
      typed: { unit: "m", hint: `How many meters of rubbing use up the energy of ${num(h)} m of height? ${askSpot ? "Then break that distance up into crossings of the bottom." : "It doesn't matter that it goes back and forth."}` },
      solution: [`It starts with an energy of m g × ${num(h)}. The smooth sides give and take, but overall they do nothing.`, `On the rough bottom friction takes ${mu} × m g on every meter, whichever way it slides.`, `It stops when all of that is used up: ${mu} × m g × distance = m g × ${num(h)}. The m g drops out, and the distance is ${num(h)} / ${mu} = ${num(way, 4)} m.`, ...(askSpot ? [`${num(way, 4)} = ${laps} × ${D} + ${more}. So it crosses ${laps === 1 ? "once" : `${laps} times`} and then goes ${more} m from the ${laps % 2 ? other : side} edge.`, `Measured from the ${side} edge that is ${laps % 2 ? `${D} − ${more} = ${num(spot)}` : more} m.`] : [`On a bottom ${D} m wide that is ${laps} full ${laps === 1 ? "crossing" : "crossings"} and ${more} m more.`])],
      sense: `Each crossing uses up the energy of ${num(mu * D)} m of height, so there's enough for ${num(h)} / ${num(mu * D)} = ${num(h / (mu * D))} crossings.`,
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
    question: `${thing} starts from rest on a slope that is ${h} m high, ${L} m long and covers ${b} m along the ground. Below it the ground is level. Everywhere, the friction is ${mu} times the force pressing on the snow. How far does it get on the level part?`,
    right: { value: d, why: `For each meter along the ground, friction takes ${mu} m g, even on the slope. So it covers h / ${mu} = ${num(h / mu)} m along the ground in all, and ${b} m of that are under the slope.` },
    wrong: [
      { value: h / mu, why: "That would be right if the slope had no friction. But the slope has already used up some of the energy.", mistake: "left-out", work: [`${h} / ${mu} = ${num(h / mu)} m`] },
      { value: h / mu - L, why: `On the slope it presses less, with only ${b}/${L} of its weight. So ${L} m of slope cost as much as ${b} m of level ground, not ${L} m.`, mistake: "wrong-share", work: [`${num(h / mu)} − ${L} = ${num(h / mu - L)} m`] },
      { value: h / mu + b, why: "The friction on the slope takes energy away, so it gets less far on the level part, not farther.", mistake: "lost-sign", work: [`${num(h / mu)} + ${b} = ${num(h / mu + b)} m`] },
    ].filter((q) => q.value > 0),
    typed: { unit: "m", hint: `On the slope it presses with ${b}/${L} of its weight. How much does friction take on the ${L} m of slope? The rest is for the level part.` },
    solution: [`Gravity gives m g × ${h}.`, `On the slope it presses with m g × ${b}/${L}. Over ${L} m friction takes ${mu} × m g × ${b}/${L} × ${L} = ${mu} × m g × ${b}. The ${L} cancels, so only the ${b} m along the ground matter.`, `That leaves m g × (${h} − ${num(mu * b)}) = m g × ${num(h - mu * b)} at the bottom of the slope.`, `On the level part each meter takes ${mu} × m g, so it gets ${num(h - mu * b)} / ${mu} = ${num(d)} m.`],
    sense: `Along the ground that's ${b} + ${num(d)} = ${num(h / mu)} m in all, which is just the height divided by the friction number. From the same starting point, a steeper slope would bring it to exactly the same spot.`,
    proof: () => { const v = moving({}, () => [(G * h) / L - (mu * G * b) / L, 0], (q) => q.x >= L, 0.0005).vx; return moving({ vx: v }, () => [-mu * G, 0], (q) => q.vx <= 0, 0.0005).x; },
  };
};

/** The force is the steepness of the stored energy. */
const makeSlope = (r: Random, level: Level): Made | null => {
  if (level === 1) {
    const F = r.pick([0.5, 1.5, 2, 2.5, 3, 4, 5, 6, 8]), a = r.int(0, 4), step = r.pick([2, 3, 4, 5]), b = a + step, down = r.chance(0.5), low = r.int(1, 9), high = low + F * step, U1 = down ? high : low, U2 = down ? low : high, right = down ? F : -F;
    const thing = r.pick(["bead on a wire", "small cart on a track", "marble in a groove", "charged ball on a rod", "magnet on a rail"]), say = (f: number) => `Toward ${f > 0 ? "larger" : "smaller"} x, with ${num(Math.abs(f))} N`;
    return {
      question: `The potential energy of a ${thing} is ${num(U1)} J at x = ${a} m and ${num(U2)} J at x = ${b} m, and in between it changes along a straight line. What force acts on it there?`,
      right: { text: say(right), value: right, why: `U ${down ? "drops" : "rises"} by ${num(F * step)} J in ${step} m, so the force is ${num(F)} N. It points downhill, toward lower potential energy.` },
      wrong: [
        { text: say(-right), value: -right, why: "The size is right, but that's uphill. Things are pushed toward lower potential energy.", mistake: "lost-sign", work: [`(${num(U2)} − ${num(U1)}) / ${step} = ${num(-right)}, and the minus sign of F = −dU/dx was left out`] },
        { text: say(Math.sign(right) * F * step), value: right * step, why: `${num(F * step)} J is the whole change in U. The force is the change for each meter, so divide by the ${step} m.`, mistake: "stopped-early", work: [`${num(high)} − ${num(low)} = ${num(F * step)}`] },
        { text: say((Math.sign(right) * high) / step), value: (Math.sign(right) * high) / step, why: `You divided the ${num(high)} J itself by the distance. But the value of U depends on where you put zero, so it can't tell you the force. Only the change counts.`, mistake: "value-not-slope", work: [`${num(high)} / ${step} = ${num(high / step)}`] },
        { text: say(right / F / F), value: right / F / F, why: "The fraction is upside down. The force is joules for each meter, not meters for each joule.", mistake: "upside-down", work: [`${step} / ${num(F * step)} = ${num(1 / F)}`] },
      ],
      solution: [`From x = ${a} to x = ${b} is a step of ${step} m, and U ${down ? "drops" : "rises"} by ${num(high)} − ${num(low)} = ${num(F * step)} J.`, `The force is the change in U for each meter: ${num(F * step)} / ${step} = ${num(F)} N.`, `Things are pushed downhill. U gets lower toward ${down ? "larger" : "smaller"} x, so that's where the force points.`],
      sense: "A straight line is equally steep everywhere, so the force is the same everywhere between the two places.",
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
        question: `The potential energy of ${thing[0]} ${up1 ? "rises" : "drops"} by ${num(ex)} J for each meter ${thing[1]} and ${up1 === up2 ? "" : up2 ? "rises " : "drops "}by ${num(ny)} J for each meter ${thing[2]}. How large is the force on it along the surface?`,
        right: { value: F, why: `Each slope gives one part of the force, ${num(ex)} N and ${num(ny)} N, at right angles. √(${num(ex)}² + ${num(ny)}²) = ${num(F)} N.` },
        wrong: [
          { value: ex + ny, why: "You added the two parts as if they pointed the same way, but they're at right angles.", mistake: "plain-adding", work: [`${num(ex)} + ${num(ny)} = ${num(ex + ny)} N`] },
          { value: Math.max(ex, ny), why: "That's only the larger of the two parts. The other one pushes too.", mistake: "left-out", work: [`the larger one: ${num(Math.max(ex, ny))} N`] },
          { value: F * F, why: `${num(F * F)} is the square of the force. You still have to take the square root.`, mistake: "stopped-early", work: [`${num(ex)}² + ${num(ny)}² = ${num(F * F)}`] },
        ],
        typed: { unit: "N", hint: "Each slope gives one part of the force. How do you combine two arrows at right angles?" },
        solution: [`In the first direction U changes by ${num(ex)} J for each meter. That's a force of ${num(ex)} N, toward the side where U is lower.`, `In the second direction it's ${num(ny)} N in the same way.`, `The two parts are at right angles: ${num(ex)}² + ${num(ny)}² = ${num(F * F)}.`, `The square root is ${num(F)} N, and the arrow points down the steepest way.`],
        sense: `It's more than the larger part, ${num(Math.max(ex, ny))} N, and less than the two added together, ${num(ex + ny)} N.`,
        // Another way: try all directions and keep the one in which U drops fastest.
        proof: () => { let best = 0; for (let i = 0; i < 3600; i++) best = Math.max(best, -(up1 ? 1 : -1) * ex * Math.cos((i * Math.PI) / 1800) - (up2 ? 1 : -1) * ny * Math.sin((i * Math.PI) / 1800)); return best; },
      };
    }
    const c = r.pick([1, 2, 3, 4, 5, 6, 8, 10]), x = r.pick([-3, -2, -1.5, -0.5, 0.5, 1.5, 2, 3, 4]), d = r.pick([-8, -5, 0, 0, 5, 10]), F = -2 * c * x, U = c * x * x + d, tail = d === 0 ? "" : ` ${plus(d)}`;
    if (Math.abs(F) > 60) return null;
    const small = c * ((x + 0.01) ** 2 - x * x), at = inside(x);
    return {
      question: `Along a line the potential energy of ${r.pick(["a cart between two springs", "a block on a spring", "a ball on a rubber band", "a cart in a valley"])} is U = ${co(c)}x²${tail}, in joules, with x in meters. What is the force on it at x = ${num(x)} m, with its sign?`,
      right: { text: `${num(F)} N`, value: F, why: `The steepness of x² is 2 x, so dU/dx = ${2 * c} x = ${num(-F)}. The force is minus that, ${num(F)} N, which points back toward x = 0.` },
      wrong: [
        { text: `${num(-F)} N`, value: -F, why: "That's the steepness itself. The force points downhill, so it gets a minus sign.", mistake: "lost-sign", work: [`dU/dx = 2 × ${c} × ${at} = ${num(-F)}`] },
        { text: `${num(-U)} N`, value: -U, why: "You put x into U itself. That tells you how much energy is stored there, not how steeply it changes.", mistake: "value-not-slope", work: [`U = ${c} × ${num(x * x)}${tail} = ${num(U)}`] },
        { text: `${num(F / 2)} N`, value: F / 2, why: "The 2 is missing. When x grows by a little, x² grows by 2 x times that little.", mistake: "upside-down", work: [`−${c} × ${at} = ${num(F / 2)}`] },
        { text: `${num(-2 * c * x * x)} N`, value: -2 * c * x * x, why: "The square has to lose one x. The steepness of x² is 2 x, not 2 x².", mistake: "upside-down", work: [`−2 × ${c} × ${num(x * x)} = ${num(-2 * c * x * x)}`] },
      ],
      solution: [`Take a small step s. Then x² grows by 2 x s, plus an s² so tiny that we can ignore it. ${d === 0 ? "" : `The ${num(Math.abs(d))} doesn't change at all.`}`.trim(), `So U grows by ${c} × 2 x s, and the steepness is ${2 * c} x.`, `The force is minus the steepness: F = −${2 * c} x.`, `At x = ${num(x)} that is −${2 * c} × ${at} = ${num(F)} N.`],
      sense: `Try a step of 0.01 m. U changes by ${num(small)} J, and ${num(small)} / 0.01 is about ${num(-F)}. The curve is a bowl, and the push points back to its lowest point.`,
      proof: () => -slope((q) => c * q * q + d, x),
    };
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const c = r.pick([1, 2, 3, 4, 5, 8]), far = r.pick([2, 3, 4, 5]), E = c * far * far, m = r.pick([1, 2, 4, 0.5]), x = r.pick([0, 1, 2, 3, 4].filter((q) => q < far)), T = E - c * x * x, v = Math.sqrt((2 * T) / m), turn = r.chance(0.35);
    const thing = r.pick(["cart", "ball", "block", "sled"]), given = `A ${thing} of ${m} kg moves in a valley with U = ${co(c)}x², in joules, with x in meters. Its total energy T + U is ${num(E)} J, and there's no friction.`;
    if (!turn && x === 0) return null;
    return {
      question: turn ? `${given} How far from the middle does it turn around?` : `${given} How fast is it going at x = ${x} m?`,
      right: turn ? { value: far, why: `It turns around where there's no kinetic energy left: ${co(c)}x² = ${num(E)}, so x² = ${far * far} and x = ${far} m.` } : { value: v, why: `U is ${num(c * x * x)} J there, so ${num(E)} − ${num(c * x * x)} = ${num(T)} J are kinetic energy, and v = √(2 × ${num(T)} / ${m}) = ${num(v)} m/s.` },
      wrong: turn ? [
        { value: far * far, why: `${far * far} is x². You still have to take the square root.`, mistake: "stopped-early", work: [`${num(E)} / ${c} = ${far * far}`] },
        { value: E / (2 * c), why: `You looked for the place where the force is ${num(E)}. At the turning point it's U that equals ${num(E)}.`, mistake: "force-for-energy", work: [`${2 * c} x = ${num(E)}`, `x = ${num(E / (2 * c))}`] },
        { value: Math.sqrt((2 * E) / m), why: "That's the top speed in the middle of the valley, in m/s. The question asks for a place.", mistake: "stopped-early", work: [`√(2 × ${num(E)} / ${m}) = ${num(Math.sqrt((2 * E) / m))}`] },
      ] : [
        { value: Math.sqrt((2 * E) / m), why: `You used all ${num(E)} J. At x = ${x} part of that is stored, and only the rest is kinetic energy.`, mistake: "left-out", work: [`√(2 × ${num(E)} / ${m}) = ${num(Math.sqrt((2 * E) / m))} m/s`] },
        { value: Math.sqrt((2 * c * x * x) / m), why: `${num(c * x * x)} J is what's stored there. The kinetic energy is the rest of the ${num(E)} J.`, mistake: "left-out", work: [`√(2 × ${num(c * x * x)} / ${m}) = ${num(Math.sqrt((2 * c * x * x) / m))} m/s`] },
        { value: T, why: `${num(T)} J is the kinetic energy. Now turn that into a speed.`, mistake: "stopped-early", work: [`${num(E)} − ${num(c * x * x)} = ${num(T)}`] },
        { value: (2 * T) / m, why: "That's v². You still have to take the square root.", mistake: "stopped-early", work: [`2 × ${num(T)} / ${m} = ${num((2 * T) / m)}`] },
      ],
      typed: { unit: turn ? "m" : "m/s", hint: turn ? "How much kinetic energy does it have at the moment it turns around?" : "Find U at this place. The rest of the total is kinetic energy." },
      solution: turn ? [`The total stays at ${num(E)} J, so you can draw it as a horizontal line over the curve of U.`, "The gap between the line and the curve is the kinetic energy. Where they meet, the gap is zero, and that's where it turns around.", `So ${co(c)}x² = ${num(E)}, x² = ${far * far}, x = ${far} m, on both sides.`] : [`At x = ${x} the potential energy is ${c} × ${x}² = ${num(c * x * x)} J.`, `The total is always ${num(E)} J, so the kinetic energy is ${num(E)} − ${num(c * x * x)} = ${num(T)} J.`, `½ × ${m} × v² = ${num(T)}, so v² = ${num((2 * T) / m)} and v = ${num(v)} m/s.`],
      sense: turn ? "Any farther out, U alone would be more than the total energy, and ½ m v² would have to be negative, which it can't be." : `It's fastest in the middle, at ${num(Math.sqrt((2 * E) / m))} m/s. At ${far} m it stops for an instant and turns around.`,
      proof: () => { const w = Math.sqrt((2 * E) / m), go = (stop: (b: { x: number; vx: number }) => boolean) => moving({ vx: w }, (b) => [(-2 * c * b.x) / m, 0], stop, (far / w) / 3000); return turn ? go((b) => b.vx <= 0).x : go((b) => b.x >= x).vx; },
    };
  }
  if (kind === 1) {
    const a = r.pick([1, 2, 3, 4, 5]), x = r.pick([0.5, 1, 1.5, 2, 2.5, 3, 4]), b = round(2 * a * x, 6), d = r.pick([0, 3, 7, 12]), thing = r.pick(["a bead between two springs", "a floating magnet", "a charged ball", "a cart between a spring and a slope"]);
    return {
      question: `The potential energy of ${thing} is U = ${co(a)}x² − ${co(b)}x${d ? ` + ${d}` : ""}, in joules, with x in meters. At which x can it stay at rest?`,
      right: { value: x, why: `To stay at rest it needs zero force, so U has to be level there: ${2 * a} x − ${num(b)} = 0, and x = ${num(x)} m.` },
      wrong: [
        { value: b / a, why: d ? "U has the same value there as at x = 0, but the curve isn't level at either place." : "That's where U is zero. Zero energy doesn't mean zero force, because the curve is steep there.", mistake: "value-not-slope", work: [`${co(a)}x² = ${co(b)}x`, `x = ${num(b)} / ${a} = ${num(b / a)}`] },
        { value: (2 * a) / b, why: "You divided the wrong way around at the end.", mistake: "upside-down", work: [`${2 * a} / ${num(b)} = ${num((2 * a) / b)}`] },
        { value: b, why: `${num(b)} N is the steady part of the force. The other part, ${2 * a} x, has to balance it.`, mistake: "left-out", work: [`from −${co(b)}x: ${num(b)}`] },
      ],
      typed: { unit: "m", hint: "To stay at rest it needs zero force. What does that mean for the curve of U?" },
      solution: ["It can stay at rest only where there's no force, and the force is minus the steepness of U.", `The steepness of ${co(a)}x² is ${2 * a} x, and the steepness of −${co(b)}x is −${num(b)}.${d ? ` The + ${d} doesn't add any.` : ""}`, `So ${2 * a} x − ${num(b)} = 0.`, `x = ${num(b)} / ${2 * a} = ${num(x)} m.`],
      sense: "This is the bottom of the valley. U rises on both sides of it, so the object gets pushed back from either side.",
      proof: () => { let low = -20, high = 40; const U = (q: number) => a * q * q - b * q + d; for (let i = 0; i < 200; i++) { const p = low + (high - low) / 3, q = high - (high - low) / 3; if (U(p) < U(q)) high = q; else low = p; } return (low + high) / 2; },
    };
  }
  const a = r.pick([1, 2, 3, 4, 5]), x = r.pick([1, 2, 3, 4]), y = r.pick([-3, -2, -1, 1, 2, 3, 5]), along = r.pick(["x", "y"] as const), Fx = -2 * a * x * y, Fy = -a * x * x, F = along === "x" ? Fx : Fy, other = along === "x" ? Fy : Fx, U = a * x * x * y, up = inside;
  if (F === 0) return null;
  return {
    question: `On a made-up landscape the potential energy of a ball is U = ${co(a)}x² y, in joules, with x and y in meters. The ball is at x = ${x}, y = ${num(y)}. What is the ${along} part of the force, with its sign?`,
    right: { text: `${num(F)} N`, value: F, why: along === "x" ? `Hold y fixed. Then x² grows by 2 x s, so ∂U/∂x = 2 × ${a} × ${x} × ${up(y)} = ${num(-F)}. The force is minus that.` : `Hold x fixed. Then ${co(a)}x² = ${a * x * x} is just a number, and that's ∂U/∂y. The force is minus that.` },
    wrong: [
      { text: `${num(-F)} N`, value: -F, why: "That's the slope itself. The force is minus the slope, because the push goes downhill.", mistake: "lost-sign", work: [`∂U/∂${along} = ${num(-F)}`] },
      { text: `${num(other)} N`, value: other, why: `That's the ${along === "x" ? "y" : "x"} part. For the ${along} part, you change ${along} and hold the other one fixed.`, mistake: "wrong-share", work: [`−∂U/∂${along === "x" ? "y" : "x"} = ${num(other)}`] },
      { text: `${num(-U)} N`, value: -U, why: "You put the position into U itself. That gives the stored energy, not its steepness.", mistake: "value-not-slope", work: [`${a} × ${x}² × ${up(y)} = ${num(U)}`] },
      { text: `${num(Fx + Fy)} N`, value: Fx + Fy, why: "You added both parts. They're the x and y parts of an arrow, and the question asks for only one of them.", mistake: "plain-adding", work: [`${num(Fx)} ${plus(Fy)} = ${num(Fx + Fy)}`] },
    ],
    solution: along === "x" ? [`Take a small step s along x and hold y fixed. Then y is just a number, ${num(y)}.`, "x² grows by 2 x s, plus an s² so tiny that we can ignore it.", `So U grows by ${a} × 2 x s × y. Divide by s: ∂U/∂x = ${2 * a} x y = ${2 * a} × ${x} × ${up(y)} = ${num(-F)}.`, `The force is minus the slope: ${num(F)} N.`] : [`Take a small step s along y and hold x fixed. Then ${co(a)}x² is just a number, ${a} × ${x * x} = ${a * x * x}.`, `U grows by ${a * x * x} × s. Divide by s: ∂U/∂y = ${a * x * x}.`, `The force is minus the slope: ${num(F)} N. It's the same here for every y.`],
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
        question: `You are ${d1} away from ${what[0]} with ${tell(A, s1)} and ${d2} away from ${what[1]} with ${tell(B, s2)}, in a different direction. In these made-up units, what is the potential φ where you are, in J for each ${mass ? "kilogram" : "coulomb"}?`,
        right: { text: `${num(sum)} ${unit}`, value: sum, why: `The two give ${num(first)} and ${num(second)}. Potentials are plain numbers, so you just add them and get ${num(sum)}.` },
        wrong: r.shuffle([
          { text: `${num(square)} ${unit}`, value: square, why: "You divided by the distance squared, which belongs to the pull. The potential goes with 1/r.", mistake: "force-for-energy", work: [`${num(s1 * A)}/${d1 * d1} ${s2 < 0 ? "−" : "+"} ${B}/${d2 * d2} = ${num(square)}`] },
          { text: `${num(-sum)} ${unit}`, value: -sum, why: mass ? "The size is right. But zero is very far away, and near a mass you're down in a valley, so the number is negative." : "Each number has the sign of its charge. You turned them around.", mistake: "lost-sign", work: [`${num(-first)} ${plus(-second)} = ${num(-sum)}`] },
          { text: `${num(first - second)} ${unit}`, value: first - second, why: "You subtracted one from the other, maybe because they lie in different directions. A potential has no direction, so each number just goes in with its own sign.", mistake: "plain-adding", work: [`${num(first)} ${plus(-second)} = ${num(first - second)}`] },
          { text: `${num(one)} ${unit}`, value: one, why: `You used the distance ${near} for both, but each one has its own.`, mistake: "left-out", work: [`(${num(s1 * A)} ${plus(s2 * B)}) / ${near} = ${num(one)}`] },
        ]),
        solution: [`The first gives ${mass ? "−G M / r" : "k q / r"} = ${num(s1 * A)} / ${d1} = ${num(first)}.`, `The second gives ${num(s2 * B)} / ${d2} = ${num(second)}. It doesn't matter which direction it's in.`, `φ = ${num(first)} ${plus(second)} = ${num(sum)} J for each ${mass ? "kilogram" : "coulomb"}.`],
        sense: mass ? "Each extra mass makes the valley a little deeper, never shallower." : "A plus charge makes a hill in the landscape and a minus charge makes a valley. Here the two are added together.",
        proof: () => { const climb = (c: number, d: number) => area((q) => c / (q * q), d, 20 * d, 6000) + area((q) => c / (q * q), 20 * d, 2000 * d, 12000); return climb(s1 * A, d1) + climb(s2 * B, d2); },
      };
    }
    if (kind === 1) {
      const [V, what] = r.pick([[1.5, "A flashlight battery"], [9, "A smoke detector battery"], [12, "A car battery"], [3.7, "A phone battery"], [24, "A truck's battery"], [400, "An electric car's battery"], [48, "An electric scooter's battery"], [36, "An electric bicycle's battery"]] as const), q = r.pick([2, 5, 10, 20, 40, 60, 100, 300]);
      return {
        question: `${what} gives ${V} volts. How much energy does it give to ${q} coulombs of charge that pass through it?`,
        right: { value: V * q, why: `A volt is a joule for each coulomb, so it's ${V} × ${q} = ${num(V * q)} J.` },
        wrong: [
          { value: V, why: `${V} J is what one coulomb gets, and there are ${q} of them.`, mistake: "stopped-early", work: [`${V} volts, so ${V} J`] },
          { value: V / q, why: "You divided. More charge at the same voltage should carry more energy.", mistake: "upside-down", work: [`${V} / ${q} = ${num(V / q)}`] },
          { value: (V * q) / 2, why: "There's no ½ here. Every coulomb gets the full number of volts, from the first to the last.", mistake: "upside-down", work: [`½ × ${V} × ${q} = ${num((V * q) / 2)} J`] },
        ],
        typed: { unit: "J", hint: "What does one volt mean for one coulomb?" },
        solution: [`${V} volts mean ${V} joules for each coulomb.`, `For ${q} coulombs that is ${V} × ${q} = ${num(V * q)} J.`],
        sense: "Think of a hill. The volts tell you how high it is, and the coulombs tell you how much rolls down.",
        proof: () => { let sum = 0; for (let i = 0; i < 1000; i++) sum += (q / 1000) * V; return sum; },
      };
    }
    const V = r.pick([1.5, 3, 6, 9, 12, 24, 60, 100]), mm = r.pick([0.5, 1, 2, 3, 4, 5, 10]), E = V / (mm / 1000), wide = String(mm / 1000);
    return {
      question: `Two flat metal plates are ${mm} mm apart. A battery keeps ${V} volts between them. How strong is the field between the plates?`,
      right: { value: E, why: `The potential climbs evenly by ${V} volts in ${wide} m, so the slope is ${V} / ${wide} = ${num(E)} volts per meter.` },
      wrong: [
        { value: V / mm, why: "That's volts per millimeter, and a meter has a thousand of those.", mistake: "stopped-early", work: [`${V} / ${mm} = ${num(V / mm)}`] },
        { value: (V * mm) / 1000, why: "You multiplied. The same climb over a shorter distance should be steeper.", mistake: "upside-down", work: [`${V} × ${wide} = ${num((V * mm) / 1000)}`] },
        { value: V, why: "The volts are the height of the climb. The field is its steepness, in volts per meter.", mistake: "value-not-slope", work: [`${V} volts, so ${V}`] },
      ],
      typed: { unit: "V/m", hint: "The field is the slope of the potential, so divide the climb by the distance in meters." },
      solution: ["Between wide plates the field is the same everywhere, so the potential rises like a straight ramp.", `It climbs ${V} volts over ${mm} mm, which is ${wide} m.`, `Slope = ${V} / ${wide} = ${num(E)} volts per meter. That's also ${num(E)} N on each coulomb.`],
      sense: "Air can take about 3 million volts per meter before it sparks, so nothing jumps across here.",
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
          { text: `${num(-g)} N/kg`, value: -g, why: "The size is right, but this points away from the mass, and gravity pulls toward it.", mistake: "lost-sign", work: [`${num(gm)} × ${where < 0 ? `(−${mine})` : mine} / ${num(d ** 3)} = ${num(-g)}`] },
          { text: `${num(Math.sign(g) * k * d)} N/kg`, value: Math.sign(g) * k * d, why: `That's the whole field, G M / r². Only ${mine}/${d} of it points along ${along}.`, mistake: "wrong-share", work: [`${num(gm)} / ${d}² = ${k * d}`] },
          { text: `${num(Math.sign(g) * k * other)} N/kg`, value: Math.sign(g) * k * other, why: `That's the ${along === "x" ? "y" : "x"} part. For the ${along} part, ${along} goes on top.`, mistake: "wrong-share", work: [`${num(gm)} × ${other} / ${num(d ** 3)} = ${k * other}`] },
          { text: `${num((Math.sign(g) * gm) / d)} N/kg`, value: (Math.sign(g) * gm) / d, why: "That's the size of the potential, G M / r. The field is its slope.", mistake: "force-for-energy", work: [`${num(gm)} / ${d} = ${num(gm / d)}`] },
        ],
        solution: [`The distance is r = √(${x}² + ${y}²) = ${d}, so r³ = ${num(d ** 3)}.`, `The slope of φ = −G M / r along ${along} gives g${along} = −G M ${along} / r³.`, `The size is ${num(gm)} × ${mine} / ${num(d ** 3)} = ${k * mine}.`, `Your ${along} is ${where < 0 ? "negative" : "positive"}, and the pull points back toward the origin, so it's ${num(g)} N/kg.`],
        sense: `The two parts have sizes ${k * x} and ${k * y}. By Pythagoras they make ${k * d}, which is just G M / r² = ${num(gm)} / ${d * d}.`,
        proof: () => -slope((q) => -gm / (along === "x" ? Math.hypot(q, y) : Math.hypot(x, q)), where * mine),
      };
    }
    const a = 100 * r.int(-5, 9), b = 100 * r.not(-6, 8, [a / 100]), q = r.pick([2, 3, 4, 5, 6, 8]), W = (q * (b - a)) / 1000;
    return {
      question: `Near some charged plates, the potential is ${num(a)} volts at A and ${num(b)} volts at B. You carry a charge of +${q} millionths of a coulomb slowly from A to B. How much work do you do, with its sign? (1 mJ is a thousandth of a joule.)`,
      right: { text: `${num(W)} mJ`, value: W, why: `Each coulomb would take ${num(b)} − ${inside(a)} = ${num(b - a)} J, and you're carrying ${q} millionths of one.` },
      wrong: [
        { text: `${num(-W)} mJ`, value: -W, why: "You took A minus B, which is the work done by the field. You push against the field, so your work is B minus A.", mistake: "lost-sign", work: [`${num(a)} − ${inside(b)} = ${num(a - b)} volts`, `${q} × ${inside(a - b)} = ${num(q * (a - b))} millionths of a joule`] },
        { text: `${num((q * b) / 1000)} mJ`, value: (q * b) / 1000, why: b === 0 ? "The potential at B alone tells you nothing, because it depends on where someone put zero." : `You used only the ${num(b)} volts at B. Where you start, at A, counts too.`, mistake: b === 0 ? "zero-is-nothing" : "left-out", work: [`${q} × ${inside(b)} = ${num(q * b)} millionths of a joule`] },
        { text: `${num((q * (a + b)) / 1000)} mJ`, value: (q * (a + b)) / 1000, why: "You added the two potentials. Only their difference matters, just as with two heights.", mistake: "lost-sign", work: [`${num(a)} ${plus(b)} = ${num(a + b)}`, `${q} × ${inside(a + b)} = ${num(q * (a + b))} millionths of a joule`] },
      ],
      solution: ["The potential is the energy of each coulomb, so U = q φ at both places.", `From A to B each coulomb would gain ${num(b)} − ${inside(a)} = ${num(b - a)} J.`, `You're carrying only ${q} millionths of a coulomb: ${q} × ${inside(b - a)} = ${num(q * (b - a))} millionths of a joule, which is ${num(W)} mJ.`],
      sense: W > 0 ? "For a plus charge B is higher up than A, so you have to push." : "For a plus charge B is lower than A. The field pulls it along, and you have to hold it back.",
      proof: () => { let sum = 0; for (let i = 0; i < 500; i++) sum -= (q / 1000) * (-(b - a) / 500); return sum; },
    };
  }
  if (r.chance(0.4)) {
    const V = r.pick([20, 50, 80, 100, 150, 200, 250, 300, 400, 500, 800, 1000]), v = Math.sqrt((2 * CHARGE * V) / ELECTRON), place = r.pick(V < 300 ? ["In a small electron gun", "In an old radio tube", "Between two plates in empty space"] : ["In the tube of an old oscilloscope", "In a small electron microscope", "Between two plates in empty space"]);
    return {
      question: `${place} an electron starts from rest and falls through ${num(V)} volts. Its charge is 1.602 × 10⁻¹⁹ C and its mass is 9.109 × 10⁻³¹ kg. How fast does it end up going, in millions of meters per second?`,
      right: { value: v / 1e6, why: `q V = ½ m v², so v = √(2 q V / m) = ${num(v)} m/s, which is ${num(v / 1e6)} million.` },
      wrong: [
        { value: v / 1e6 / Math.SQRT2, why: "The 2 got lost. It comes from the ½ in ½ m v² = q V.", mistake: "upside-down", work: [`√(q V / m) = ${num(v / Math.SQRT2)} m/s`] },
        { value: (v * v) / 1e6, why: "That's the square of the speed. You still have to take the square root.", mistake: "stopped-early", work: [`2 q V / m = ${num(v * v)}`, `in millions: ${num((v * v) / 1e6)}`] },
        { value: 0.593 * V, why: "You let the speed grow evenly with the volts. The energy does that, but the speed goes with the square root.", mistake: "grows-evenly", work: ["at 1 volt it reaches 0.593 million m/s", `${num(V)} times that: ${num(0.593 * V)} million m/s`] },
      ],
      typed: { unit: "million m/s", hint: "The energy is charge times volts. All of it becomes ½ m v²." },
      solution: [`Each coulomb would get ${num(V)} J, so the electron gets q V = 1.602 × 10⁻¹⁹ × ${num(V)} = ${num(CHARGE * V)} J.`, `All of it becomes kinetic energy: ½ m v² = ${num(CHARGE * V)} J.`, `v² = 2 × ${num(CHARGE * V)} / (9.109 × 10⁻³¹) = ${num(v * v)}.`, `v = ${num(v)} m/s, or ${num(v / 1e6)} million m/s.`],
      sense: `That's ${num((100 * v) / 2.998e8, 2)}% of the speed of light. An electron is so light that even a small voltage makes it incredibly fast. Only the volts count, not how the field changes along the way.`,
      proof: () => { const d = 0.01, a = (CHARGE * V) / d / ELECTRON; return moving({}, () => [a, 0], (b) => b.x >= d, (2 * d) / v / 20000).vx / 1e6; },
    };
  }
  if (r.chance(0.5)) {
    const [a1, a2, b1, b2] = [r.pick([4, 5, 6, 8, 10]), r.pick([4, 5, 6, 8, 10]), r.pick([1, 2, 3, 4]), r.pick([2, 3, 4, 5])], A = r.pick([12, 24, 36, 48, 60, 120]), B = r.pick([12, 24, 36, 48, 60, 120]), pa = -A / a1 - B / a2, pb = -A / b1 - B / b2, v = Math.sqrt(2 * (pa - pb));
    // The two distances must fit one pair of stars, and a rock at rest must be able to fall there.
    if (pa - pb < 3 || Math.max(Math.abs(a1 - a2), Math.abs(b1 - b2)) >= Math.min(a1 + a2, b1 + b2)) return null;
    return {
      question: `Two stars that stay in place have G M = ${A} and G M = ${B} in made-up units, with meters and seconds. A rock is released from rest at A, ${a1} from the first and ${a2} from the second. Later it flies past B, ${b1} from the first and ${b2} from the second. How fast is it going there?`,
      right: { value: v, why: `φ is ${num(pa)} at A and ${num(pb)} at B. Each kilogram gains the difference of ${num(pa - pb)} J, and √(2 × ${num(pa - pb)}) = ${num(v)} m/s.` },
      wrong: [
        { value: Math.sqrt(-2 * pb), why: "You used only the potential at B. At A it was already negative, so the drop is smaller.", mistake: "left-out", work: [`√(2 × ${num(-pb)}) = ${num(Math.sqrt(-2 * pb))} m/s`] },
        ...(b1 < a1 ? [{ value: Math.sqrt(2 * (A / b1 - A / a1)), why: "You counted only the first star. You have to add the potentials of both.", mistake: "left-out", work: [`${A}/${b1} − ${A}/${a1} = ${num(A / b1 - A / a1)}`, `√(2 × ${num(A / b1 - A / a1)}) = ${num(Math.sqrt(2 * (A / b1 - A / a1)))} m/s`] }] : []),
        { value: pa - pb, why: `${num(pa - pb)} J is the energy each kilogram has gained. Now turn that into a speed.`, mistake: "stopped-early", work: [`${num(pa)} − (${num(pb)}) = ${num(pa - pb)}`] },
        { value: Math.sqrt(pa - pb), why: "The 2 got lost. It comes from the ½ in ½ v² = drop in φ.", mistake: "upside-down", work: [`√${num(pa - pb)} = ${num(Math.sqrt(pa - pb))} m/s`] },
      ],
      typed: { unit: "m/s", hint: "You don't need any arrows or the path. Just work out one number for A and one for B." },
      solution: [`At A: φ = −${A}/${a1} − ${B}/${a2} = ${num(pa)} J for each kilogram.`, `At B: φ = −${A}/${b1} − ${B}/${b2} = ${num(pb)} J for each kilogram.`, `From A to B it drops by ${num(pa)} − (${num(pb)}) = ${num(pa - pb)} J, and that becomes kinetic energy: ½ v² = ${num(pa - pb)}.`, `v = √(2 × ${num(pa - pb)}) = ${num(v)} m/s. The mass of the rock drops out.`],
      sense: "The path may be a wild curve, but it doesn't matter, because only the two ends count.",
      proof: () => { const pull = (gm: number, from: number, to: number) => area((q) => gm / (q * q), to, from, 3000); return solve((w) => w * w - 2 * (pull(A, a1, b1) + pull(B, a2, b2)), 0, 100); },
    };
  }
  const [y, one, two] = r.pick([[12, [5, 13], [9, 15]], [12, [9, 15], [16, 20]], [12, [5, 13], [16, 20]], [8, [6, 10], [15, 17]], [4, [3, 5], [3, 5]], [3, [4, 5], [4, 5]]] as const);
  const [near, far] = r.chance(0.5) ? [one, two] : [two, one], [x, d] = near, k1 = r.int(1, 5), k2 = r.int(1, 5), u = x + far[0], gm1 = k1 * d ** 3, gm2 = k2 * far[1] ** 3, gx = -k1 * x + k2 * far[0];
  if (gx === 0 || gm1 > 40000 || gm2 > 40000) return null;
  return {
    question: `A mass with G M = ${num(gm1)} sits at x = 0, y = 0, and another with G M = ${num(gm2)} at x = ${u}, y = 0. You are at x = ${x}, y = ${y}, with distances in meters and the field in N/kg. What is the x part of the whole field, with its sign?`,
    right: { text: `${num(gx)} N/kg`, value: gx, why: `Along x, the first pulls with −${k1 * x} and the second with +${k2 * far[0]}. Together that's ${num(gx)}.` },
    wrong: [
      { text: `${num(-k1 * x - k2 * far[0])} N/kg`, value: -k1 * x - k2 * far[0], why: "The second mass is on your right, so it pulls in the plus direction. You gave it a minus.", mistake: "lost-sign", work: [`−${k1 * x} − ${k2 * far[0]} = ${num(-k1 * x - k2 * far[0])}`] },
      { text: `${num(-k1 * d + k2 * far[1])} N/kg`, value: -k1 * d + k2 * far[1], why: "You used the whole pulls, G M / r². Both are slanted, and only part of each points along x.", mistake: "wrong-share", work: [`${num(gm1)}/${d}² = ${k1 * d} and ${num(gm2)}/${far[1]}² = ${k2 * far[1]}`, `−${k1 * d} + ${k2 * far[1]} = ${num(-k1 * d + k2 * far[1])}`] },
      { text: `${num(-k1 * x)} N/kg`, value: -k1 * x, why: "That's the part from the first mass alone. The second one pulls too.", mistake: "left-out", work: [`−${num(gm1)} × ${x} / ${num(d ** 3)} = −${k1 * x}`] },
      { text: `${num((k1 + k2) * -y)} N/kg`, value: -(k1 + k2) * y, why: "That's the y part, where both pull down.", mistake: "wrong-share", work: [`−${k1 * y} − ${k2 * y} = ${num(-(k1 + k2) * y)}`] },
    ],
    solution: [`First mass: r = ${d}, r³ = ${num(d ** 3)}. Its x part is −${num(gm1)} × ${x} / ${num(d ** 3)} = −${k1 * x}, to the left, toward that mass.`, `Second mass: it's ${u} − ${x} = ${far[0]} to your right, so r = √(${far[0]}² + ${y}²) = ${far[1]} and r³ = ${num(far[1] ** 3)}.`, `Its x part is +${num(gm2)} × ${far[0]} / ${num(far[1] ** 3)} = +${k2 * far[0]}, to the right.`, `Both parts are along x, so you add them with their signs: −${k1 * x} + ${k2 * far[0]} = ${num(gx)} N/kg.`],
    sense: `You'd get the same from the slope of φ = −${num(gm1)}/r₁ − ${num(gm2)}/r₂, with a minus sign. Along x, the ${gx > 0 ? "second" : "first"} mass wins.`,
    proof: () => -slope((q) => -gm1 / Math.hypot(q, y) - gm2 / Math.hypot(q - u, y), x),
  };
};

/** Fields and potentials without calculation: shells, zeros, maps, and what a field really is. */
const makeFields = fromCases({
  1: [
    (r) => {
      const [hollow, thing, spot] = [r.pick(["a hollow moon", "a hollow iron planet", "a huge ball-shaped space station that's hollow inside"]), r.pick(["a wrench", "a bag of nuts", "a glove", "a flashlight"]), r.pick(["close to the wall", "halfway between the middle and the wall", "a hand's width from the wall"])];
      return {
        question: `An astronaut floats inside ${hollow}. The wall is equally thick all around. She lets go of ${thing} ${spot}. What does the gravity of the wall do to it?`,
        right: ["Nothing, it stays where it is", "The pieces of the wall pull from all sides, and with gravity those pulls cancel everywhere inside."],
        wrong: [["It drifts to the nearest wall", "The nearby pieces pull harder, but there are many more of them on the far side. The two balance exactly.", "left-out"], ["It drifts to the middle", "There's nothing in the middle that could pull. That picture works only for someone outside.", "outside-rule-inside"]],
        solution: ["From where it floats, look both ways along a thin cone.", "Where the wall is farther away, each piece pulls less, but the cone hits more of it, and the two effects balance.", "So the two sides cancel in every direction, and nothing is left over."],
        sense: "The potential is the same everywhere inside. It's like a flat plain, so nothing rolls.",
        because: "Try it with the potential instead. If you add up −G dm / r over the whole wall, you get the same number everywhere inside. With no change in the potential, there's no push.",
      };
    },
    (r) => {
      const [m, big] = r.pick([[1, 3], [2, 10], [0.5, 4], [1, 50]] as const), g = r.pick([3.7, 8.9, 24.8, 1.6]);
      return {
        question: `At some place the gravitational field is ${g} N/kg. You put a stone of ${m} kg there, and then one of ${big} kg at the same spot. What's different?`,
        right: ["The force on the stone, but not the field", `The field belongs to the place. The force is mass times field, so it's ${num(big / m)} times as large.`],
        wrong: [[`The field, which gets ${num(big / m)} times as large`, "The field is the force on each kilogram. More kilograms mean more force, but not more force per kilogram.", "force-for-energy"], ["Nothing, because the place is the same", "The field is the same. But each kilogram gets pulled, and now there are more of them.", "left-out"]],
        solution: ["The field tells you how hard each kilogram would be pulled at this place. The planets around it make the field, not the stone.", `The force on a stone is F = m g: ${m} × ${g} = ${num(m * g)} N and ${big} × ${g} = ${num(big * g)} N.`, "So the field stays the same and the force changes."],
        sense: "If you dropped them there, both stones would speed up at the same rate.",
        because: "Divide each force by its own mass, and you get the same number both times.",
      };
    },
    (r) => {
      const [a, b] = r.pick([["left", "right"], ["west", "east"], ["bottom", "top"]] as const), hi = r.pick([12, 20, 50, 100]), lo = r.pick([0, -10, -30]), who = r.pick(["A plus charge", "A small positive charge"]);
      return {
        question: `In a box the electric potential is ${hi} volts at the ${a} end and ${num(lo)} volts at the ${b} end. ${who} is released in between. Which way does it get pushed?`,
        right: [`Toward the ${b} end`, "The field points down the slope of the potential, from high to low, and a plus charge follows it."],
        wrong: [[`Toward the ${a} end, where the volts are higher`, "That would be uphill. In the landscape of volts, a plus charge rolls downhill.", "lost-sign"], [lo === 0 ? `Nowhere, because the potential is zero at the ${b} end` : "To where the potential is zero, and the push ends there", "Zero volts is only a number that somebody chose. The slope is what pushes, and it's there all the way from one end to the other.", "zero-is-nothing"]],
        solution: ["The field is minus the slope of the potential.", `The potential falls from the ${a} end to the ${b} end, so the field points toward the ${b} end.`, "The force on a plus charge points along the field."],
        sense: "It's the same reason current runs from plus to minus in the wires outside a battery.",
        because: `Its energy q φ gets smaller on the way to the ${b} end. That energy turns into motion, so that's the way it speeds up.`,
      };
    },
    (r) => {
      const v = r.pick([1.5, 9, 12]);
      return {
        question: `A battery is marked ${v} volts. What does that number tell you?`,
        right: [`Each coulomb that passes through gets ${v} joules`, "A volt is one joule for each coulomb. You can think of it as a height for charges."],
        wrong: [[`There are ${v} joules in the battery`, "How much it holds also depends on how many coulombs it can push through. A small battery and a large one can have the same volts.", "force-for-energy"], [`It pushes each charge with ${v} newtons`, "The push depends on how the wires and plates are laid out, because the field is volts per meter.", "value-not-slope"]],
        solution: ["The potential is the energy for each unit of charge.", `So ${v} volts mean ${v} joules for each coulomb.`, "The total energy is this number times the charge. The push on a coulomb is this number divided by the distance over which it drops."],
        sense: "Two of these batteries in a row give each coulomb twice as much.",
        because: "A joule is a volt times a coulomb. If you know only the volts, you can't work out the joules or the newtons.",
      };
    },
  ],
  2: [
    (r) => {
      const n = r.pick([2, 3, 4, 5]);
      return {
        question: `You're floating inside a hollow planet. Along a thin double cone, the wall on one side is ${n} times as far away as on the other. How do the two pulls compare?`,
        right: ["They're equally strong", `On the far side the cone hits ${n * n} times as much wall, and each piece of it pulls 1/${n * n} as hard.`],
        wrong: [[`The near side pulls ${n * n} times as hard`, `That's true if you compare two equal pieces. But the cone hits ${n * n} times as much wall on the far side.`, "left-out"], [`The near side pulls ${n} times as hard`, `The cone gets wider in both directions, so the far patch is ${n} times ${n} times as large. And the pull drops with the square too.`, "grows-evenly"]],
        solution: [`At ${n} times the distance, the cone is ${n} times as wide and ${n} times as high. So it hits ${n} × ${n} = ${n * n} times as much wall.`, `The pull of each piece drops with the square of the distance, so it's 1/${n * n} as strong.`, `${n * n} × 1/${n * n} = 1, so the two pulls are equally strong, and they point in opposite directions.`],
        sense: "This works in every direction and everywhere inside. That's why nothing pulls you in there.",
        because: "It works only because surfaces grow with the square of the distance and gravity drops with the same square. That's also why the potential inside is flat.",
      };
    },
    (r) => {
      const [a, b] = r.pick([["two equal planets", "planet"], ["two equal stars", "star"], ["two equal moons", "moon"], ["two equal lead balls in empty space", "ball"]] as const);
      return {
        question: `A probe is exactly halfway between ${a}. What are the field and the potential like there?`,
        right: ["The field is zero, but the potential is negative", "The two pulls are opposite arrows, so they cancel. The two potentials are both negative numbers, so they add up."],
        wrong: [["Both are zero", "The pulls cancel, but the potentials don't. It would take work to carry the probe far away from both.", "zero-is-nothing"], ["The field is twice that of one alone, and so is the potential", "Potentials do add as numbers, but the pulls are arrows, and here they point in opposite directions.", "plain-adding"]],
        solution: [`Each ${b} pulls toward itself. The two arrows are equally long and point opposite ways, so the field is zero.`, `Each ${b} gives a potential of −G M / r. Add two negative numbers and you're even further below zero.`, "So nothing pulls the probe either way, and yet it sits in a valley, because leaving both takes energy."],
        sense: "A zero field means the potential is level at that point, like on the pass between two valleys.",
        because: "If you go a little toward one side, that one pulls more. So the slope is zero only right in the middle, while the potential there is still well below zero.",
      };
    },
    (r) => {
      const [map, line] = r.pick([["a hiking map", "lines of equal height"], ["a map of volts between some charged plates", "lines of equal potential"], ["a map of the gravitational potential near two stars", "lines of equal potential"]] as const);
      return {
        question: `On ${map} you see ${line}. In one place they're close together, in another far apart. Where is the ${map === "a hiking map" ? "pull along the ground" : "field"} stronger, and which way does it point?`,
        right: ["Where they're close together, and straight across the lines, downhill", "Close lines mean a steep slope. Along a line nothing changes, so there's no pull that way."],
        wrong: [["Where the numbers on the lines are highest, along the lines", "The numbers themselves don't pull. And along a line the potential stays the same, so there's no slope that way.", "value-not-slope"], ["Where they're close together, and straight across the lines, uphill", "You're right about close together. But things get pushed toward lower values.", "lost-sign"]],
        solution: ["The field is the slope of the potential, pointing downhill.", "Between neighboring lines the potential always changes by the same amount. If the lines are close, that change happens over a short distance, so the slope is steep.", "If you walk along a line, nothing changes. The steepest way is straight across, and the field points down that way."],
        sense: "Rain on a hillside runs straight across the lines of equal height, and it runs fastest where they're crowded together.",
        because: "Moving something along a line takes no work. So no part of the field can point that way, and all of it has to point across.",
      };
    },
    (r) => {
      const d = r.pick([10, 20, 40]);
      return {
        question: `A charge of +1 unit and a charge of −1 unit are ${d} cm apart. Halfway between them the potential is zero. What does a plus charge feel there?`,
        right: ["A push toward the minus charge", "The potential drops all the way from plus to minus. Halfway it passes through zero, but it's still steep there."],
        wrong: [["Nothing, because the potential is zero", "Zero is only the number at this point. Right next to it the number is different, so there's a slope.", "zero-is-nothing"], ["Nothing, because plus and minus cancel", "They cancel in the potential. But the two forces both point toward the minus charge, because one pushes and the other pulls.", "plain-adding"]],
        solution: ["The plus charge gives a positive potential, and the minus charge gives an equally large negative one. Halfway between, they add up to zero.", "A step toward the minus charge makes the sum negative, and a step toward the plus charge makes it positive.", "So the potential has a slope there, and the push points downhill, toward the minus charge."],
        sense: "Think of a staircase from the basement to the roof. It passes height zero at the front door, and it's just as steep there as anywhere else.",
        because: "Add the arrows. The plus charge pushes away from itself and the minus charge pulls toward itself, so both point the same way.",
      };
    },
    (r) => {
      const [box, inside] = r.pick([["A closed metal box", "near one corner"], ["A hollow metal ball", "close to the wall"], ["A big wire cage that a person can stand in", "in the middle of it"]] as const), V = r.pick([5000, 10000, 100000]);
      return {
        question: `${box} is charged up. The potential is now the same everywhere inside, ${num(V)} volts. A tiny plus charge, too small to disturb anything, hangs on a thread ${inside}. What push does it feel?`,
        right: ["None at all", "A push needs a slope, and the potential inside is level."],
        wrong: [[`A very strong one, because of the ${num(V)} volts`, "The volts tell you how high it is there, not how steep. A high plain doesn't push you anywhere.", "value-not-slope"], ["A push outward, because the potential is lower outside", "It's true that it's lower outside. But the drop happens outside the wall. Where the charge hangs, a small step in any direction changes nothing.", "value-not-slope"]],
        solution: ["The field is the slope of the potential, pointing downhill.", "Take a small step from the charge in any direction. The potential is the same there, so the slope is zero.", "With no slope there's no field, and with no field there's no push."],
        sense: "People have stood in cages like this while huge sparks hit the outside, and they felt nothing.",
        because: "Moving the charge around inside takes no work, because its energy q φ is the same everywhere. If something pushed it, that push would do work.",
      };
    },
    (r) => {
      const [map, more, field] = r.pick([["the gravitational potential around a planet", "50 J/kg", "the gravitational field"], ["the potential between two charged plates", "100 volts", "the electric field"], ["the potential near two stars", "20 J/kg", "the gravitational field"]] as const), who = r.pick(PEOPLE);
      return {
        question: `${who} has a map of ${map} and adds the same ${more} to the number at every single point. What does the new map say about ${field}?`,
        right: ["Exactly the same as the old one", "The difference between any two points hasn't changed, so none of the slopes have either."],
        wrong: [["It is stronger everywhere", "The numbers are higher, but nothing has gotten steeper, and the field is the steepness.", "value-not-slope"], ["It's zero in different places than before", "The potential is zero in different places now. But the field is zero where the map is level, and those places haven't moved.", "zero-is-nothing"]],
        solution: ["Take two points close together and subtract their numbers. The added amount is in both, so it cancels.", "So the slope, which is the difference divided by the step, is the same as before.", `The slopes give you ${field}, so it hasn't changed anywhere.`],
        sense: "If you measure every mountain from the bottom of the sea instead of from sea level, no slope gets any steeper.",
        because: "Nothing in the world has changed, only the way we count. A force you can measure can't depend on that.",
      };
    },
  ],
  3: [
    (r) => {
      const [first, star, circler] = r.pick([["the Sun", "the Sun", "the Earth"], ["a planet", "the planet", "its moon"], ["a star", "the star", "its planet"]] as const);
      return {
        question: `Suppose ${first} shrank to a tiny ball within a day without losing any mass. What would happen to the orbit of ${circler}?`,
        right: ["Nothing at all", "From outside, a round body pulls as if all its mass were at the center, whether it's large or small."],
        wrong: [[`${capital(circler)} would get sucked in, because the pull gets much stronger`, "It gets stronger only close to the new surface, where you'd have been inside before. At the old distance it's the same.", "left-out"], [`${capital(circler)} would fly away, because less of ${star} is nearby`, "Some parts moved closer and others moved farther away. For round shells that cancels exactly.", "left-out"]],
        solution: [`Think of ${star} as lots of round shells, one inside the other.`, "On anything outside it, each shell pulls as if its mass were at the center, whatever its size.", "Shrinking changes only the sizes of the shells. The mass and the distance to the center stay the same.", "So the field outside is still G M / r²."],
        sense: "A black hole with the mass of the Sun would keep the Earth in exactly the same orbit.",
        because: "The potential outside is −G M / r, and the size of the body isn't in it. The same potential has the same slope, so the pull is the same too.",
      };
    },
    (r) => {
      const [law, winner, why] = r.pick([["with the cube of the distance", "near", "drops faster than the patch grows"], ["only with the first power of the distance", "far", "drops more slowly than the patch grows"]] as const);
      return {
        question: `Imagine a world where gravity drops ${law} instead of the square. You're floating inside a hollow planet, not in the middle. What would you feel?`,
        right: [`A pull toward the ${winner} wall`, `The far patch in each cone still grows with the square of the distance, but now the pull of each piece ${why}.`],
        wrong: [["No pull, because inside a shell it always cancels", "It cancels only for the square. The patch grows with the square of the distance, so the pull has to drop with the square too.", "friction-like-gravity"], [`A pull toward the ${winner === "near" ? "far" : "near"} wall`, `Compare the two patches at twice the distance. There's four times as much wall, but each piece pulls ${winner === "near" ? "an eighth" : "half"} as hard. Multiply those.`, "lost-sign"]],
        solution: ["Take a double cone where the wall on one side is twice as far away.", "The patch on the far side is 2 × 2 = 4 times as large.", `Each piece of it pulls ${winner === "near" ? "1/8" : "1/2"} as hard in this world.`, `4 × ${winner === "near" ? "1/8 = 1/2, so the near side wins" : "1/2 = 2, so the far side wins"}. That's true in every direction, so you get pulled toward the ${winner} wall.`],
        sense: "This is how people test the square law for electricity. Nobody has ever found a force inside a hollow charged ball.",
        because: "One number decides it: patch times pull. With the square it's 1 for every cone, and with any other power it isn't.",
      };
    },
    (r) => {
      const [far, wait] = r.pick([["on the Moon", "a bit more than a second"], ["near the Sun", "8 minutes"], ["near Jupiter", "more than half an hour"]] as const);
      return {
        question: `You shake a charge here, and a charge ${far} starts to shake ${wait} later. In the meantime the first has lost energy, and the second hasn't received any yet. Where is that energy?`,
        right: ["In the field between them, on its way", "The field isn't only bookkeeping. It carries energy through empty space at the speed of light."],
        wrong: [["It's gone, and new energy appears when the second one shakes", "Then the total would be off in between, and nobody has ever found a gap like that.", "gone-for-good"], ["Nowhere, because empty space has nothing in it", "It's empty of matter, but the field is there. You could put a radio anywhere along the way and catch some of the energy.", "zero-is-nothing"]],
        solution: ["The first charge has already given up the energy, and the second one hasn't received any yet.", "If energy is never lost, it has to be somewhere in between at every moment.", "The only thing between the two is the field, so the field has the energy.", "It travels at the speed of light and arrives just as the second charge starts to shake."],
        sense: "Sunlight does the same thing. It travels for about 8 minutes, and then it warms your skin.",
        because: "Put a third charge halfway. It starts to shake after half the time and picks up some energy, so something must have been passing by there.",
      };
    },
    (r) => {
      const part = r.pick(["halfway to the center", "a quarter of the way down", "three quarters of the way down"]), [first, M] = r.pick([["the Earth", "the Earth"], ["a solid moon", "the moon"], ["a solid planet", "the planet"]] as const);
      return {
        question: `You ride down a deep shaft in ${first}, to a place ${part}. Which part of ${M} still pulls on you there, once you add everything up?`,
        right: ["Only the ball of rock closer to the center than you are", "You're inside all the outer shells, and the pull of each of them cancels all around you."],
        wrong: [["All of it, as if it were at the center", "That's true only when you're outside all of it. Now you're inside the outer shells.", "outside-rule-inside"], ["Only the rock above you, because the rest is balanced", "It's the other way around. The rock above belongs to shells that surround you, and those cancel.", "lost-sign"]],
        solution: [`Cut ${M} into thin round shells.`, "The shells larger than your distance from the center surround you, and there's no pull inside a shell.", "The smaller shells lie below you. You're outside those, so they pull as if from the center.", "So only the inner ball counts, and at the very center nothing is left."],
        sense: "At the center you'd be pulled equally from all sides, so you'd float.",
        because: "Imagine taking the outer shells away, one at a time. Each one only added the same number to φ everywhere around you, and that doesn't make a slope. So the pull doesn't change.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE);
      return {
        question: `"To find the pull of a mountain, I add up −G dm / r for all its bits," says ${who}. "But that's a plain number. A pull has a direction, so I must have lost it." How would you answer?`,
        right: ["It's in the slopes, so find φ a small step away in each direction too", "One number at each point gives you an arrow at each point, because the arrow points down the steepest way."],
        wrong: [["The direction is lost, so you have to add arrows from the start", "Adding arrows works, but it's more trouble and you don't need it. The direction is in how the number changes from place to place.", "left-out"], ["The minus sign is the direction: it points toward the mountain", "The minus sign only says that you're in a valley. It's there whether the pull points up, down or sideways.", "lost-sign"]],
        solution: ["The sum gives φ at one point. Do the same sum for a point a small step to the east. The difference divided by the step is the slope along x.", "Do the same for a step north and a step up.", "Put a minus sign on each of the three slopes, and you have the three parts of the pull.", "So you add plain numbers, and you never have to split any arrows into parts."],
        sense: "A hiking map has only numbers on it, but you can still tell from it which way a ball would roll.",
        because: "For a single bit, the slope of −G dm / r gives back Newton's pull with its direction. What's true for each bit is true for the sum.",
      };
    },
  ],
});

const ideas: Idea[] = [
  {
    id: "only-ends", name: "Only the two ends count",
    spot: "Something goes from one place to another by a ramp, a path or a detour, and you're asked for a work, a push or a potential energy.",
    teach: [
      "Carry a bucket of water from the basement to the roof. You could take the stairs, ride the elevator, or climb to the top of the chimney and come back down a bit. Once the bucket is on the roof, it has the same stored energy each time: its weight times the height. The water has no idea how it got there.",
      "Let's try it with small numbers. With g = 10, a 10 kg bucket weighs 100 N, so lifting it straight up by 3 m takes 100 × 3 = 300 J. Pushing it up a smooth ramp 12 m long takes the same 300 J, but now they're spread over 12 m, so a push of 25 N is enough. That's what a ramp does for you: you push less hard, over a longer distance.",
      "Every bit of a route goes up, down or level. Going up costs energy, coming back down gives the same amount back, and level costs nothing. So only the difference between the two ends is left over.",
      "Far from the Earth that's still true, only the cost works differently. The farther out you are, the cheaper the next step gets, and going from one distance to another costs a fixed number times (1/start − 1/end). If you go too far out, you pay extra on the way there and get it back on the way in.",
    ],
    see: {
      demo: { module: "incline", params: { angle: 10, mass: 10, staticFriction: 0, kineticFriction: 0, appliedForce: 0 }, sliders: ["angle", "appliedForce"] },
      guess: "The block weighs 98 N and there's no friction. At 10°, find the push that just holds it. Then guess the push at 30°, and find that too.",
      saw: "It's about 17 N at 10° and 49 N at 30°. But to gain 1 m of height, the block has to go 5.76 m along the ramp at 10°, and only 2 m at 30°. 17 × 5.76 and 49 × 2 are both 98 J, the weight times 1 m.",
    },
    plan: [
      "Write down the height at the start and at the end, or the distances from the center.",
      "Cross out the length of the route, the bends and the detours.",
      "Find the work: weight × difference in height. Far out, it's the planet's number × (1/start − 1/end).",
      "If you're asked for a push, divide the work by the length of the ramp.",
      "Check it: a longer ramp should need less push, but never less work.",
    ],
    say: {
      ask: "Why do mountain roads wind back and forth, if the work against gravity is the same as going straight up?",
      points: ["The work is weight times height on any road", "A longer road spreads it over more meters", "So each meter needs less force", "A car or a leg can only push so hard"],
      model: "It's true that the work is the same: weight times height. But a car or a leg can only push so hard. A winding road is many times longer than going straight up, so the same work gets spread over many more meters, and each meter needs only a small push. It's like paying the same price in small coins.",
    },
    step: "Two ways up a hill",
    before: { lesson: "work", what: "work as force times the distance along it, and what it costs to climb away from a planet" },
    make: makeEnds,
  },
  {
    id: "round-trip", name: "The round trip test", concept: true,
    spot: "The question is about a closed loop, about whether a force can have a potential energy at all, or about what it means when U is zero or negative.",
    teach: [
      "Imagine a town where a sign on every street corner tells you what it costs to get there from the station. Signs like that make sense only if you pay the same whichever streets you take. If getting to the church costs 5 by one street and 7 by another, what should its sign say?",
      "Potential energy is that kind of sign. It works for gravity, because every route to a place costs the same. And there's an easy test: walk around the block and come back to the station. If the signs are right, the whole walk has cost nothing.",
      "Friction fails the test. You pay on every street, and by the time you're back at the station you've paid a lot, though the sign there still says 0. A stream that runs in a ring fails the other way, because it pays you on every lap.",
      "So it doesn't matter whether a force is strong, or steady, or known at every spot. All that matters is what you get around a closed loop. And where the signs do work, you can start counting at any corner. That changes every sign by the same amount, but not the cost of any trip.",
    ],
    see: {
      demo: { plot: "whirl" },
      guess: "This is water swirling around a drain. Take a loop with a radius of 4 cm and then one of 8 cm, where the water is only half as fast. Say the push on a toy boat is proportional to the speed of the water. Does one lap give it less energy on the wide loop?",
      saw: "The speed drops from 0.5 to 0.25, but the distance around is twice as long. Speed times that distance, called the circulation, stays at its full value of 1 for both. It isn't zero for any loop around the middle, so no spot can have a fixed potential energy.",
    },
    plan: [
      "Choose a closed loop and imagine going around it.",
      "On each stretch, ask whether the force helps, holds back, or acts sideways.",
      "Add it all up. If every loop gives zero, there's a potential energy.",
      "If anything is left over, even for one loop, there isn't one.",
      "It's fine for U to be zero or negative, because someone chose where to start counting.",
    ],
    say: {
      ask: "Why is there an energy of height, but no \"energy of having been rubbed\" that you could get back?",
      points: ["On the way down, gravity gives back what it took on the way up", "With gravity, a round trip costs nothing", "Friction turns around when you do, so it takes energy both ways", "So one place would need many different numbers"],
      model: "If I go up and come back, gravity gives back everything it took. So I can write one number on each place, and that's the energy of height. Friction turns around when I do, so it takes energy on the way out and again on the way home. Every time I'm back at the same spot I've paid more, so there's no single number I could write there.",
    },
    step: "Energy of position",
    make: makeLoops,
  },
  {
    id: "height-pays", name: "The track steers, the height pays",
    spot: "Something slides on a smooth track, a wire or a slope, or swings on a string, and you're asked for a speed, a height or how hard the track or the string acts on it.",
    teach: [
      "Think of the track as a tour guide with no money. The guide decides where you go: left, right, through a loop. But the guide can't give you or take from you a single joule, because the track only ever pushes at right angles to the motion. The height pays for everything.",
      "How much does it pay? With g = 10, each kilogram gets 10 J for every meter it drops, and a moving kilogram has ½ v² of kinetic energy. So if you drop 5 m, each kilogram gets 50 J, which means ½ v² = 50 and v = 10 m/s. It doesn't matter how many kilograms there are.",
      "If the thing is already moving at the start, add energies, never speeds. Say it's going 6 m/s and then drops 3.2 m. Each kilogram has 18 J and gets 32 J more, which makes 50 J, so it's again 10 m/s. From rest the drop alone would give 8 m/s, but 6 + 8 = 14 is wrong.",
      "A string only steers too. It pulls toward the hook, while the weight moves at right angles to that. To find the height above the lowest point, take the length of the string and subtract how far it reaches straight down, which is L cos θ.",
    ],
    see: {
      demo: { module: "incline", params: { angle: 15, mass: 5, staticFriction: 0, kineticFriction: 0 }, sliders: ["angle", "mass"] },
      guess: "The block starts 5 m up along the ramp. That's a height of 1.3 m at 15° and 2.6 m at 31°, twice as high. Will it arrive twice as fast at 31°? Will a heavier block be faster?",
      saw: "It arrives at 5.0 m/s and at 7.1 m/s, only 1.4 times as fast. Twice the height gives twice the energy, but the energy goes with the square of the speed. The mass changes nothing.",
    },
    plan: [
      "Pick two moments: one where you know everything, and the one you're asked about.",
      "Find the difference in height between them. For a string, use L − L cos θ.",
      "Each kilogram gets or pays 10 J per meter. Combine that with ½ v² at the start.",
      "Solve for v² first, and take the square root last.",
      "If you're asked how hard the track or the string acts, use v² in m v² / r.",
    ],
    say: {
      ask: "The push of a roller coaster track is enormous and changes all the time. Why can you leave it out when you work out the speed?",
      points: ["A smooth track can push only at right angles to itself", "The car moves along the track", "A force at right angles to the motion does no work", "So all the energy comes from the height"],
      model: "The track is smooth, so it can't grip the car. It can only push straight away from itself. The car moves along the track, so that push is always at right angles to the motion, and a force like that does no work, however strong it is. It bends the path but gives no energy. All the energy comes from the height the car has lost, and that's easy to work out.",
    },
    step: "The track does no work",
    before: { lesson: "work", what: "why only the part of a force along the motion does work, and where ½ m v² comes from" },
    make: makeHeight,
  },
  {
    id: "price-tags", name: "Every force like this has its own energy",
    spot: "A spring, a charge or a planet acts, maybe together with a weight, and you're asked for an energy, a speed, a distance or a turning point.",
    teach: [
      "Think of a wallet with several currencies in it: height, springs, charges, planets, motion. Each one has its own formula for changing it into joules. After that everything is in joules, and you can add it all up like plain numbers.",
      "Here are the formulas. Height near the ground: m g h. A spring: ½ k x². Two charges: k q₁ q₂ / r. Two masses: −G M m / r. Motion: ½ m v². The ½ for the spring is there because its push starts at zero and ends at k x, so on average it's half of that.",
      "The best trick is to look only at moments when nothing is moving. Hang a ball on a slack spring and let go. It's at rest at the start, and at rest again at the lowest point. So all the energy from the height it lost by then is in the spring: m g x = ½ k x². You never have to know what happened in between.",
      "Just don't stop at the place where the forces balance. That's where the ball is moving fastest. It turns back only once its kinetic energy is used up.",
    ],
    see: {
      demo: { plot: "shmenergy" },
      guess: "A 2 kg block on a spring with k = 200 N/m is pulled aside by 5 cm and let go. Then it's pulled by 10 cm, twice as far. How many times the energy will it have? How many times the top speed?",
      saw: "The energy goes from 0.25 J to 1 J, four times as much. The top speed goes from 0.5 to 1 m/s, only twice as much. That's because both formulas have a square in them: ½ k x² and ½ m v².",
    },
    plan: [
      "Choose two moments, if possible ones where nothing is moving.",
      "For each moment, write down every energy: height, spring, charge or planet, motion.",
      "Give each one its sign. Below your zero height it's negative, and so it is for two unlike charges or near a planet.",
      "Set the two totals equal and solve.",
      "Check the size, and check that you didn't stop where the forces balance.",
    ],
    say: {
      ask: "A ball hangs on a slack spring and you let go. It drops twice as far as it would hang at rest. Why doesn't it stop where the spring can hold it up?",
      points: ["The forces balance there, so nothing is slowing it down yet", "It's still moving when it gets there", "Only below that point does the spring pull harder than the weight", "It turns back where all the energy from the height is in the spring"],
      model: "At the place where the spring can just hold up the ball, the forces balance. But that only means the speed isn't changing at that moment, and the ball is actually at its fastest there. So it keeps going down. From there on the spring pulls harder than the weight and slows it. It turns back only where all the energy from the height is stored in the spring, and that's twice as far down.",
    },
    step: "Two forces at once: a weight on a spring",
    before: { lesson: "work", what: "how to add up the work of a push that changes along the way" },
    make: makePrices,
  },
  {
    id: "toll-road", name: "Friction asks how far",
    spot: "Something rubs as it moves, like a crate on a floor or a sled on rough snow, and you're asked for an energy, a speed, a force or how far it slides.",
    teach: [
      "Gravity is like a savings account. You put something in on the way up, and you take the same amount out on the way down. Friction is more like a toll road. You pay for every meter, in both directions, and nobody pays you back at the end.",
      "So for friction, measure the whole distance that gets rubbed. With 20 N, every meter costs 20 J. Ten meters in a straight line cost 200 J, and so do five meters out and five back.",
      "On a rough slope, both are at work. Gravity asks how high, so it's weight times height. Friction asks how far, so it's force times the length of the slope. Whatever is left is kinetic energy. A 5 kg box on a slope 2 m high gets 100 J. If friction holds it back with 15 N over 4 m, that takes 60 J, and 40 J are left.",
      "The toll isn't destroyed. It's in the floor and the box, where their atoms are now jiggling a little more, and a good thermometer would notice.",
    ],
    see: {
      demo: { module: "incline", params: { angle: 30, mass: 2, staticFriction: 0.4, kineticFriction: 0.15 }, sliders: ["kineticFriction"] },
      guess: "Gravity gives this 2 kg block 49 J on its way down. With the sliding friction at 0.15, it loses 13 J of that as heat. How much will it lose at 0.3? And will it arrive at half the speed?",
      saw: "It loses 25 J, twice as much, because the friction is twice as strong over the same 5 m. That leaves about 24 J instead of 36 J. But the speed drops only from 6.0 to 4.9 m/s, because the energy goes with the square of the speed.",
    },
    plan: [
      "Sort the forces: which ones pay back, and which one only takes?",
      "Gravity: weight × height. The route doesn't matter.",
      "Friction: force × the whole distance that gets rubbed, there and back.",
      "Kinetic energy at the end = at the start + what gravity gave − what friction took.",
      "If it comes to rest, friction has taken everything there was.",
    ],
    say: {
      ask: "On a hill, it doesn't matter which way I go. Why does it matter when I push a sofa across the room?",
      points: ["Gravity takes energy on the way up and gives it back on the way down", "Friction always points against the motion", "So it takes on every meter and never gives back", "Going farther means paying more"],
      model: "With gravity a detour costs nothing extra, because whatever I pay on the way up comes back on the way down. Friction never pays back. It always points against my motion, whichever way I push the sofa, so I pay for every single meter. If I go twice as far, it costs twice the energy, and all of that ends up as heat in the floor and the sofa.",
    },
    step: "A force that never pays back",
    make: makeRub,
  },
  {
    id: "steepness", name: "The force is the steepness",
    spot: "You're given the potential energy as numbers, a formula or a curve, and you're asked for the force, a place of rest, a turning point or a speed.",
    teach: [
      "Stand on a hillside with your eyes closed. You can't feel how high you are, but your feet can tell right away how steep it is and which way is down. A force works like that. It has nothing to do with the value of U, only with how fast U changes from here to the next step.",
      "To find it, take a small step. If U drops from 8.0 J to 7.4 J over 0.2 m, that's 0.6 J, and 0.6 / 0.2 = 3 J for each meter. So the force is 3 N, toward the lower side. In letters that's F = −dU/dx, and the minus sign means downhill.",
      "If you have a formula, take the step in letters. For U = 5 x², a small step s makes x² larger by 2 x s. So U grows by 10 x s, the steepness is 10 x, and the force is −10 x.",
      "On a surface there are two slopes, one to the east and one to the north. Each one gives one part of the force, and you combine them like arrows. And if you draw the total energy as a horizontal line, the gap down to the curve of U is the kinetic energy. Where the gap closes, the thing turns around.",
    ],
    see: {
      demo: { plot: "hill" },
      guess: "Take the hill with height 1 and width 1.5. Where would a ball get pushed hardest: at the top, where its energy is largest, or somewhere else? Look at the curve of the steepness.",
      saw: "At the very top the steepness is zero, so nothing pushes. It's steepest about 1.1 km to each side of the top, partway down. Far out the ground is nearly level again, and the push is almost gone.",
    },
    plan: [
      "Decide what you're asked for: the value of U, or its steepness. A force always means the steepness.",
      "Take a small step, see how much U changes, and divide by the step.",
      "Add the direction: the push points toward lower U.",
      "With two directions, hold one fixed at a time, then combine the two parts with Pythagoras.",
      "For motion on a curve, the total minus U is ½ m v², and it turns around where that's zero.",
    ],
    say: {
      ask: "Can something have a lot of potential energy and still feel no force at all?",
      points: ["The force is the steepness of U, not its value", "Where it's level there's no force, however high it is", "We choose where to put zero", "For example, a ball on a high plain, or right on top of a hill"],
      model: "Yes. A ball on a high plain has a lot of potential energy, but the ground is level, so nothing pushes it. The force depends only on how much U changes from one step to the next. Besides, I can choose where to start counting. I could call the plain zero, and the ball wouldn't notice.",
    },
    step: "Force is a slope",
    make: makeSlope,
  },
  {
    id: "one-number", name: "One number for each place",
    spot: "There are several masses or charges, or you're given volts, and you need a potential, an energy, a field or a speed at some point.",
    teach: [
      "A wind map has an arrow at every place. A hiking map has only a number at every place, the height, and yet you can tell from it which way a ball would roll. The potential is like a hiking map for a force, and numbers are much easier to work with than arrows.",
      "For a mass the number is −G M / r. That makes a valley, which gets deeper as you get closer. With two masses you just add the two numbers. Say G M = 6 at a distance of 2 and G M = 5 at a distance of 5. Then φ = −3 − 1 = −4, whichever directions the two are in.",
      "Volts are the same thing for charge: joules for each coulomb. If you take charge from 2 volts up to 9 volts, each coulomb costs 7 J.",
      "To get the arrow back, look at the slope. If two plates have 12 volts between them and are 3 mm apart, that's 12 / 0.003 = 4,000 volts per meter. Near a mass the slope along x is G M x / r³. That's the pull G M / r² times x / r, the fraction of it that points along x.",
    ],
    see: {
      demo: { plot: "escape" },
      guess: "The curve is the potential around the Earth, the energy of one kilogram at each distance. If you launch at 8 km/s, the total is the horizontal line. Now launch at 11 km/s, which isn't even one and a half times as fast. How many times as far out will it get?",
      saw: "At 8 km/s it turns back at about 2.0 Earth radii, and at 11 km/s at about 30. The curve gets flatter and flatter, so a little more energy goes a long way. At 11.2 km/s the total is above zero, and it never comes back.",
    },
    plan: [
      "Ask what you need: a number (potential, energy) or an arrow (field, force).",
      "For a number, work out −G M / r for each mass, or take the volts, and add.",
      "For an energy, multiply by the kilograms or the coulombs. For work or speed, take the difference between two places.",
      "For an arrow, take the slope. Between plates that's volts divided by meters, and near a mass it's G M x / r³ for the x part.",
      "Check the sign: masses pull toward themselves, and plus charges go from high to low.",
    ],
    say: {
      ask: "What is a volt, and why doesn't a bird on a high-voltage wire feel anything?",
      points: ["A volt is a joule for each coulomb", "It's like a height for charges", "Only a difference in height drives anything", "Both of the bird's feet are at the same height"],
      model: "Volts tell you how much energy each coulomb has at a place, and one volt is one joule for each coulomb. It's like the height of a hill. Only a difference between two places can drive charge through a body. The bird has both feet on the same wire, so they're at practically the same height, however high that is. If it also touched the ground, there would be a huge drop across its body.",
    },
    step: "Adding numbers instead of arrows",
    make: makePotential,
  },
  {
    id: "field-map", name: "What fields and potentials tell you", concept: true,
    spot: "There's nothing to calculate. You're asked what a field does somewhere: inside a hollow planet, between two bodies, on a map of the potential, or on its way through space.",
    teach: [
      "Think of the wind. At every place it has a strength and a direction, whether or not there's a flag. When you put up a flag, it shows you the wind that was already there. A field is like that. The bodies around it make it, and a stone you put there only feels it.",
      "Arrows can cancel even when strong things are at work. Exactly between two equal planets both pull hard, but in opposite directions, so the field is zero. Inside a hollow planet the wall pulls from everywhere. On the far side there's more wall, and on the near side it's closer. Because gravity drops with the square of the distance, the two balance everywhere inside.",
      "Potentials are numbers, so they don't point anywhere. Between the two planets both are negative, so together they're even further below zero. There's no slope there, but it's still a deep place.",
      "So ask two separate questions. How high is the potential here? That tells you what it costs to leave. How steep is it here? That tells you the push.",
    ],
    see: {
      demo: { plot: "shell" },
      guess: "The mass of this hollow shell stays the same. Set its radius to 1, then to 3. What happens to the pull at distance 4? And at distance 2?",
      saw: "At 4 nothing changes. It's 1/16, about 0.06, both times, because you're outside and only the mass counts. At 2 it's 0.25 with the small shell and 0 with the large one, because now you're inside.",
    },
    plan: [
      "Is it about the field, which is an arrow, or the potential, which is a number?",
      "For the field, add arrows, and see which pulls cancel.",
      "For the potential, add numbers. Between masses nothing cancels, because they're all negative.",
      "With round bodies, ask whether you're outside or inside a shell.",
      "To get from one to the other: field = steepness of the potential, pointing downhill.",
    ],
    say: {
      ask: "If nothing pulls you inside a hollow planet, does that mean there's no gravity in there?",
      points: ["Every piece of the wall does pull", "The pulls from all sides cancel", "The far side has more wall, the near side is closer", "The potential is still low there, so getting out into space costs energy"],
      model: "Every piece of the wall pulls on me. But they pull from all sides, and everywhere inside it adds up to zero. If one side is closer, there's more wall on the other side, and that balances exactly. So I float. But I'm still deep in the planet's valley. To get out and far away, I'd need as much energy as from its surface.",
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
        { value: 500, why: "500 N is the weight of the crate, which is what you'd need to lift it straight up. The ramp carries most of it.", mistake: "stopped-early", work: ["50 × 10 = 500 N"] },
        { value: 1000, why: "1,000 is the work in joules. The question asks for a push, so spread that work over the 10 m of the ramp.", mistake: "stopped-early", work: ["500 × 2 = 1,000"] },
        { value: 10, why: "You used the 50 kg as if it were newtons. Multiply by g first.", mistake: "mass-is-weight", work: ["50 × 2 / 10 = 10"] },
        { value: 2500, why: "The fraction is upside down. A longer ramp should make the push smaller, not larger.", mistake: "upside-down", work: ["500 × 10 / 2 = 2,500 N"] },
        { value: 50, why: "You spread the weight over the 10 m but left out how high the crate goes. A lower platform should need less push.", mistake: "left-out", work: ["500 / 10 = 50"] },
      ],
      solution: ["The crate weighs 50 × 10 = 500 N, and it goes up by 2 m. Without friction, that takes 500 × 2 = 1,000 J whichever way it goes.", "On the ramp the same work is spread over 10 m, so push × 10 = 1,000.", "The push is 1,000 / 10 = 100 N."],
      sense: "The ramp is 5 times as long as it is high, so the push is a fifth of the weight. One person can manage that, but lifting 500 N straight up takes a strong back.",
    },
    // You carry a stone up a tower by the stairs, walk around the top, and come down by a long spiral ramp.
    "1pmlwov": {
      idea: "round-trip", level: 1, options: [{ mistake: "left-out", work: ["only the way up: minus weight times height"] }, null, { mistake: "route-must-matter" }],
      solution: ["On the way up gravity pulls against the motion, so its work is minus weight times height.", "Around the top the motion is level and the pull points down, so there's no work.", "On the way down gravity pulls along with the motion, so its work is plus weight times height, however long the ramp is.", "The two cancel, and the total is zero."],
      sense: "If anything were left over, you could go around again and again and collect it.",
    },
    // A roller coaster starts from rest and drops 20 m through loops and turns, without friction.
    wq2qli: {
      idea: "height-pays", level: 1,
      typed: [
        { value: 400, why: "400 is v². You still have to take the square root.", mistake: "stopped-early", work: ["2 × 10 × 20 = 400"] },
        { value: 14.14, why: "The 2 got lost. It comes from the ½ in ½ m v² = m g h.", mistake: "upside-down", work: ["√(10 × 20) = √200 = 14.1 m/s"] },
        { value: 200, why: "200 J is what each kilogram gets from the height. It isn't a speed yet.", mistake: "stopped-early", work: ["10 × 20 = 200"] },
        { value: 40, why: "You let the speed grow evenly with the height. It's v² that does that, so you need a square root.", mistake: "grows-evenly", work: ["2 × 20 = 40"] },
      ],
      solution: ["The track pushes only at right angles to the motion, so the loops and turns don't give or take any energy.", "All the energy from the height becomes kinetic energy: m g h = ½ m v². The mass is on both sides, so it drops out.", "v² = 2 × 10 × 20 = 400.", "v = √400 = 20 m/s."],
      sense: "That's 72 km/h, a normal speed for a roller coaster. A stone dropped from 20 m would land just as fast.",
    },
    // A toy launcher has a spring with k = 400 N/m, squeezed by 0.1 m. It fires a 0.04 kg ball.
    "1tohdn2": {
      idea: "price-tags", level: 2,
      typed: [
        { value: 100, why: "100 is v². You still have to take the square root.", mistake: "stopped-early", work: ["2 × 2 / 0.04 = 100"] },
        { value: 2, why: "2 J is the energy of the spring. Now turn that into a speed.", mistake: "stopped-early", work: ["½ × 400 × 0.1² = 2"] },
        { value: 31.6, why: "You forgot to square the 0.1 m.", mistake: "grows-evenly", work: ["½ × 400 × 0.1 = 20", "√(2 × 20 / 0.04) = 31.6 m/s"] },
        { value: 7.07, why: "The 2 got lost. It comes from the ½ in ½ m v² = 2 J.", mistake: "upside-down", work: ["√(2 / 0.04) = 7.07 m/s"] },
        { value: 14.14, why: "You left out the ½ for the spring. Its push grows from zero, so on average it's only half of k x.", mistake: "upside-down", work: ["400 × 0.1² = 4 J", "√(2 × 4 / 0.04) = 14.1 m/s"] },
      ],
      solution: ["The spring stores ½ k x² = ½ × 400 × 0.01 = 2 J.", "The table is level, so the height doesn't matter, and all of it becomes kinetic energy: ½ × 0.04 × v² = 2.", "v² = 2 × 2 / 0.04 = 100.", "v = 10 m/s."],
      sense: "That's 36 km/h for a 40 gram ball from a strong toy spring, which is believable. It would sting a little.",
    },
    // You push a crate 5 m across a floor and then 5 m back. Friction is 20 N all the way.
    vx086v: {
      idea: "toll-road", level: 1,
      typed: [
        { value: 0, why: "You used the rule for gravity, where a round trip costs nothing. Friction turns around when you do and never pays back.", mistake: "friction-like-gravity", work: ["out +100, back −100, together 0"] },
        { value: 100, why: "That's one way. The way back gets rubbed just as much.", mistake: "left-out", work: ["20 × 5 = 100 J"] },
        { value: 20, why: "20 N is the force. Every meter costs 20 J, and there are 10 of them.", mistake: "force-for-energy", work: ["friction is 20"] },
      ],
      solution: ["On the way out, friction points back and takes 20 × 5 = 100 J.", "On the way back you've turned around, and so has friction. It takes another 100 J.", "That's 200 J in all, 20 N over the full 10 m."],
      sense: "The floor is a little warmer along the whole track, and it doesn't cool down when you push the crate back.",
    },
    // Water in a wide round tub swirls steadily. A toy boat goes around with it.
    "13sgwj2": {
      idea: "round-trip", level: 2, options: [{ mistake: "any-force-will-do" }, { mistake: "value-not-slope" }, null],
      solution: ["Follow the boat once around. The water pushes it forward the whole way, so the work is positive on every stretch.", "After one lap the water has done work on the boat, yet the boat is back at the same spot.", "A potential energy would need one number for that spot, but every lap would call for a new one.", "So this push can't have one."],
      sense: "No landscape goes downhill all the way around and still ends where it began.",
    },
    // Along a line, the potential energy of a ball falls from 8 J at x = 0 to 2 J at x = 3 m.
    "1ozaa1w": {
      idea: "steepness", level: 1, options: [null, { mistake: "lost-sign", work: ["(2 − 8) / 3 = −2, read as: toward smaller x"] }, { mistake: "value-not-slope" }],
      solution: ["From x = 0 to x = 3 m, U drops by 8 − 2 = 6 J.", "That's 6 / 3 = 2 J for each meter, so the force is 2 N.", "The slope dU/dx is −2, and F = −dU/dx turns that into +2, so the force points toward larger x. That's downhill, as it should be."],
      sense: "A straight line is equally steep everywhere, so the force is 2 N both at x = 0 and at x = 3 m, though U is very different there.",
    },
    // On a slanted board, the potential energy of a marble rises by 3 J for each meter east and 4 J for each meter north.
    "1qjaoq2": {
      idea: "steepness", level: 2,
      typed: [
        { value: 7, why: "You added the two parts as if they pointed the same way, but they're at right angles.", mistake: "plain-adding", work: ["3 + 4 = 7 N"] },
        { value: 25, why: "25 is the square of the force. You still have to take the square root.", mistake: "stopped-early", work: ["3² + 4² = 25"] },
        { value: 4, why: "That's only the north-south part. The board slopes in the east-west direction too.", mistake: "left-out", work: ["the steeper slope: 4 N"] },
        { value: 1, why: "You subtracted one from the other. They'd work against each other only if they were along the same line.", mistake: "plain-adding", work: ["4 − 3 = 1 N"] },
        { value: 3.5, why: "You averaged the two slopes. But each one pushes with its full strength, at right angles to the other.", mistake: "plain-adding", work: ["(3 + 4) / 2 = 3.5 N"] },
      ],
      solution: ["To the east U rises by 3 J for each meter. That gives a force of 3 N downhill, to the west.", "To the north it rises by 4 J for each meter, which gives 4 N to the south.", "These are two arrows at right angles: 3² + 4² = 25.", "√25 = 5 N, pointing down the steepest way."],
      sense: "It's more than 4, because both slopes push, and less than 7, because they don't push the same way.",
    },
    // A mass sits at the origin, and its G M is 250. You are at x = 3, y = 4.
    "11tgqvz": {
      idea: "one-number", level: 2,
      typed: [
        { value: 10, why: "That's the whole field, G M / r². Only 3/5 of it points along x.", mistake: "wrong-share", work: ["250 / 25 = 10 N/kg"] },
        { value: 8, why: "That's the y part. For the x part, the 3 goes on top.", mistake: "wrong-share", work: ["250 × 4 / 125 = 8 N/kg"] },
        { value: 50, why: "That's the size of the potential, G M / r. The field is its slope.", mistake: "force-for-energy", work: ["250 / 5 = 50 J/kg"] },
        { value: 30, why: "You divided only by r². The fraction that points along x is x / r, so you need one more r on the bottom.", mistake: "upside-down", work: ["250 × 3 / 25 = 30"] },
        { value: 27.8, why: "You used 3 m as the distance. By Pythagoras, you're 5 m from the mass.", mistake: "left-out", work: ["250 / 3² = 27.8"] },
      ],
      solution: ["Your distance from the mass is r = √(3² + 4²) = 5, so r³ = 125.", "The slope of −G M / r along x is G M x / r³.", "250 × 3 / 125 = 6 N/kg.", "It points back toward the mass, so with its sign it would be −6."],
      sense: "The y part is 8, and √(6² + 8²) = 10 = 250 / 5². So the slopes give back Newton's law.",
    },
    // You float inside that hollow planet, close to one wall. Why doesn't the near wall pull you in?
    "1sq2zaf": {
      idea: "field-map", level: 2, options: [null, { mistake: "zero-is-nothing" }, { mistake: "outside-rule-inside" }],
      solution: ["Look along a thin cone to the near wall, and along the same cone backward to the far wall.", "If the far wall is twice as far away, the cone hits 2 × 2 = 4 times as much of it, and each piece there pulls 1/4 as hard.", "4 × 1/4 = 1, so the two sides pull equally hard in opposite directions.", "That works for every cone and everywhere inside, so the total is always zero."],
      sense: "As you get closer to the wall, the near patch gets smaller but closer, and the far patch gets larger but farther away. The balance stays.",
    },
  },
};
