/** The coach of "Water without friction". The model for all coaches is newtons-laws.ts. */
import { area, fromCases, moving, solve } from "../tools";
import type { Idea, LessonCoach, Level, Made, Mistake } from "../types";
import { capital, num, PEOPLE, round } from "../write";
import type { Random } from "../random";

const mistakes: Mistake[] = [
  {
    id: "more-water-presses-more", habit: "names", name: "More water presses harder",
    thinking: "A lake holds enormously more water than a pipe, so it should press harder on its floor. And the floor as a whole does carry far more. But pressure is about the push on each square meter, and that's where it slips.",
    why: [
      "Look at a watering can. The body is wide, the spout is thin, and they're joined at the bottom. If the wide side pressed harder, it would drive water up the spout until it ran out. It never does, and the water stands equally high on both sides.",
      "A wide lake has more water, but it also has more floor to carry it. Each square meter of floor only carries the column standing straight above it.",
    ],
    fix: "Picture one square meter of floor and the column above it. All you need to know is how high that column is and how dense the liquid is.",
    always: "What counts is how deep and which liquid, not how much of it.",
  },
  {
    id: "calms-down", habit: "everyday", name: "Everything calms down in the end",
    thinking: "Stirred tea stops, a splash settles, a draft dies when you shut the window. Left alone long enough, water and air seem to come to rest by themselves, so it's natural to expect it here too.",
    why: [
      "Tea comes to rest because friction eats up its motion and nobody puts any more in. But a pot of soup on a warm stove keeps turning over as long as the stove is on, no matter how long you wait.",
      "And if there's no friction at all, as in dry water, there's nothing left that could stop a whirl, so it goes on forever.",
    ],
    fix: "Ask two things: what could slow the motion down here, and is anything still driving it?",
    always: "Rest needs a reason, so name what stops the motion.",
  },
  {
    id: "squeezed-presses-harder", habit: "everyday", name: "Squeezed water presses harder",
    thinking: "When you're squeezed in a crowd, it presses on you from all sides. A narrow pipe seems to squeeze the water the same way, so you'd expect the pressure there to be higher.",
    why: [
      "Follow one drop into the narrow part. It speeds up, so something must be pushing it forward, and that can only be a higher pressure behind it than ahead of it. The narrow part is what's ahead.",
      "Old motorcycles make use of this. Where the air channel of the carburetor is narrowest, the pressure is so low that gasoline gets sucked in through a little hole.",
    ],
    fix: "Ask first if the water is moving at all. If it's at rest, only the depth counts, however narrow the place is. If it's flowing, find where it's faster, because the pressure has to pay for that speed.",
    always: "At rest, only depth counts. In a level stream, faster means less pressure.",
  },
  {
    id: "square-last", habit: "sums", name: "Put the speeds together before squaring",
    thinking: "You added or subtracted the speeds as they were, and the squares came in later or not at all. It looks like the same sum in a different order, and it's shorter.",
    why: [
      "Try it with 3 and 1. Their squares are 9 and 1, which differ by 8. But the numbers themselves differ by 2, and the square of that is only 4.",
      "Energy shows why it matters. Getting a cubic meter of water from 0 to 1 m/s takes 500 joules, but from 9 to 10 m/s it takes 9,500. The speed goes up by the same amount, but speeding up fast water costs far more.",
    ],
    fix: "Work out ½ ρ v² for each speed by itself, and only then add or subtract.",
    always: "Square each speed first, then add or subtract.",
  },
  {
    id: "grows-evenly", habit: "scaling", name: "Let it grow evenly",
    thinking: "Twice as much of one thing gives twice as much of the other. That's true so often, for prices and distances for example, that you used it here too. But there's a square hiding in this rule.",
    why: [
      "A pizza that's twice as wide is four times as much pizza. It's the same with the opening of a pipe: at half the width only a quarter of the opening is left, so the water has to go four times as fast.",
      "Kinetic energy has a square in it too. At 2 m/s a cubic meter of water has 2,000 joules, and at 4 m/s it has 8,000.",
    ],
    fix: "Ask what's really in the rule: the width or the area, the speed or its square? Then scale that.",
    always: "Double one thing in the formula and see what it really does.",
  },
  {
    id: "same-picture", habit: "viewpoint", name: "Nothing changes here, so nothing speeds up",
    thinking: "At each place the flow is always the same, and a photo taken now looks just like one taken an hour later. From there it's a short step to saying that nothing in it speeds up.",
    why: [
      "Stand next to a waterslide. At each spot the water has the same speed all day long, and yet every drop starts slowly at the top and arrives fast at the bottom. The spot stays the same, but the drop doesn't stay at the spot.",
      "Newton's law is about a bit of water that has a mass. A place in the river has no mass, so ask what happens to the water that passes through.",
    ],
    fix: "Go along with one drop. How fast is the water where it is now, and how fast is it where the drop will be a moment later?",
    always: "Ride with the drop: its speed times the slope of the speed.",
  },
  {
    id: "around-means-turning", habit: "names", name: "Mixed up going around with turning on the spot",
    thinking: "Something that goes around in a circle turns, and something that goes straight doesn't. We call both of them turning, and a whirl does look like a wheel, so the two are easy to mix up.",
    why: [
      "Walk in a circle around a table, but keep facing the same window. You go around without turning. Now stand still and spin on your heels, and you're turning without going anywhere.",
      "A cork floating near the bank of a straight river spins as it drifts, because the water on one side of it is faster than on the other. What counts is whether one side gets pushed ahead of the other.",
    ],
    fix: "Imagine laying a small cross of two straws on the water. Which end of each straw gets ahead? The vorticity is the turning of both straws together.",
    always: "Watch the paddle wheel itself, not the path it takes.",
  },
  {
    id: "fast-means-low", habit: "limits", name: "Fast air always has low pressure",
    thinking: "You remembered that fast goes with low pressure, and within one flow that's true. But here either the fast air and the still air aren't part of the same flow, or the speed isn't what decides.",
    why: [
      "Think of the jet from a fan, out in the open. If its pressure were lower than the room's, the room would squeeze it together as soon as it left the fan. That doesn't happen, because a straight jet in the open has the same pressure as the room.",
      "The fan gave this air energy that the air in the room never had. So pressure and motion add up to more in the jet, and Bernoulli's rule can't compare the two.",
    ],
    fix: "Only compare places that the same air passes through, one after the other. For a jet in the open, ask which way it bends.",
    always: "Bernoulli compares places along one flow, not two different flows.",
  },
  {
    id: "lost-direction", habit: "direction", name: "Lost which way it points",
    thinking: "You had the right pieces, but one of them points a different way than you took it. In words and formulas an arrow looks like any other number, so it's easy to lose its direction.",
    why: [
      "Walk around the block in a strong wind. On one street it pushes you along, and on the way back it's against you. If you counted both as help, you'd get a free ride around the block.",
      "It's the same with a wing. The air holds it up, so the wing must push the air down. If it threw the air backward instead, it would be driven forward like a propeller, and nothing would hold it up.",
    ],
    fix: "Draw an arrow for each piece. What goes with you counts as plus, and what goes against you counts as minus. And to be pushed up, a thing has to send air down.",
    always: "Draw the arrow first, then write the number with its sign.",
  },
  {
    id: "spin-stays", habit: "names", name: "Mixed up the spin and the angular momentum",
    thinking: "Nothing twists the water, so something must stay the same, and that's right. You took it to be the spin or the speed, because that's the part you can see.",
    why: [
      "Sit on an office chair with your arms out, have somebody spin you, and pull your arms in. Nobody twists you, and yet you spin faster. What stays the same is the angular momentum: mass times speed times distance from the axle.",
      "So water that gets closer to the axle has to move faster. You can see it in a bathtub, where the water is lazy near the edge and quick right by the drain.",
    ],
    fix: "Ask if the water has moved closer to the axle. Speed times distance stays the same, so closer means faster.",
    always: "Speed times distance stays the same. The spin doesn't.",
  },
  {
    id: "wrong-distance", habit: "reading", name: "Measured from the wrong place",
    thinking: "You used the right formula and a real distance from the question, but it starts at a different place than the formula wants. On paper both are just meters, so nothing warns you.",
    why: [
      "Depth starts at the surface. In a tank with 5 m of water, a hole 1 m above the ground is 4 m deep. If you put in the 1, the lowest hole would have the weakest jet, but a leaking barrel shows you the opposite.",
      "Around a post, the distance r starts in the middle of the post and not at its surface. So right at the surface r isn't zero. It's the radius.",
    ],
    fix: "Make a small sketch and mark the point where the formula starts counting. Then use the distance from there.",
    always: "Where does this distance start? Mark that point first.",
  },
  {
    id: "one-part-only", habit: "part", name: "Counted only one part",
    thinking: "One thing stands out in the question, and that's what you worked with. The others are quiet and easy to miss, like the air on top, the weight of the air itself, the stream that was already there, or a second change at the same time.",
    why: [
      "Air is a good example, because it feels like nothing. But the air in a living room weighs about as much as a grown person, and the air above a small table presses on it with the weight of several cars.",
      "Or take a roll of dough. When you pull it longer, it also gets thinner. If you only notice the first, you'll go wrong on everything that depends on both.",
    ],
    fix: "Write down every part first. Then cross out only what's really zero, or the same in both places.",
    always: "Write down every part, and cross out only what's truly zero.",
  },
  {
    id: "stopped-early", habit: "reading", name: "True, but not what was asked",
    thinking: "What you worked out is true. But it's a number from partway through, or it's in a different unit than the question wants, or it answers a question right next to this one. It took some work to get there, so it feels like the answer.",
    why: [
      "The unit can tell you. 3,000 pascals and 3 kilopascals are the same pressure, but only one of them is what was asked for. And 64 m²/s² isn't a speed. It's the square of one.",
      "The name can too. You need the speed in the narrow pipe to find the pressure there, but a speed isn't a pressure.",
    ],
    fix: "Say what your number is, with its unit. Then read the last sentence of the question again.",
    always: "Name your number and its unit, then read the question once more.",
  },
  {
    id: "formula-slipped", habit: "sums", name: "One piece of the formula slipped",
    thinking: "You had the right idea, and then one piece slipped. A half or the g got lost, a number went in with the wrong unit or from the wrong place, something ended up on the wrong side of a fraction, or two numbers got combined the wrong way.",
    why: [
      "An extreme case catches most of these. Make a pipe a thousand times narrower, and the water in it has to get faster, not slower. If your formula says the opposite, it's upside down.",
      "The other test is a case you already know. A stone that falls 5 m lands at 10 m/s, so the jet from a hole 5 m deep must leave at 10 m/s too. If you get 7 or 100, there's a 2 or a root missing.",
    ],
    fix: "Say the formula in words before you put in numbers. Then try it on a case you know.",
    always: "Test the formula on a case you know.",
  },
  {
    id: "stream-must-push", habit: "everyday", name: "A stream always pushes things along",
    thinking: "Wade into a river and it pushes on your legs. Put your hand out of a car window and the air pushes it back. So it looks like every stream pushes along whatever it meets.",
    why: [
      "Your legs are right. But look behind your leg and you'll see a wake full of whirls, and those come from friction. Without friction, the water closes behind the leg just the way it parted in front, so it pushes from behind as hard as from the front.",
      "And what a stream does to something beside it depends on how the stream bends. If it bends toward the thing, it pulls it in instead of pushing it away.",
    ],
    fix: "Ask how the stream is different after it has gone past. The thing gets the opposite push, and if nothing is different, it gets none.",
    always: "Compare the stream before and after. No change, no push.",
  },
  {
    id: "neighbors-must-meet", habit: "cause", name: "The air must catch up with its neighbor",
    thinking: "Two bits of air part at the front of a wing. The path over the top looks longer, so it seems the upper bit has to hurry to meet the other one at the back. Plenty of books have said so.",
    why: [
      "Nothing ties the two bits together, and neither can know where the other one is. If you send puffs of smoke past a wing in a wind tunnel, you can see that they don't meet. The upper one is well ahead at the back edge.",
      "And look at a paper plane. Its wings are flat, so both paths are equally long, and it still flies.",
    ],
    fix: "Don't ask how long the path is. Ask which way the wing sends the air. If the air sinks behind it, there's lift.",
    always: "No law says that neighbors have to meet again.",
  },
];

/** Take g = 10, as the lesson does. */
const g = 10;
/** Short ways and times read better as 0.0006 than as a power of ten. */
const small = (x: number): string => (Math.abs(x) >= 1e-3 ? num(x) : round(x, 3).toFixed(9).replace(/0+$/, ""));

/** The weight above one square meter, found by stacking thin layers. Each layer is [density, height]. In pascals. */
const stack = (layers: readonly (readonly [number, number])[]) => layers.reduce((sum, [rho, h]) => sum + area(() => rho * g, 0, h, 200), 0);

/**
 * Speed straight out to the side of a post, r from its middle. It is not taken from the formula: a tap and a drain
 * stand close together in the middle, just strong enough to stop the stream at the front of the post.
 */
function besidePost(V: number, a: number, r: number) {
  const e = a / 1000, pair = (x: number, y: number) => (x + e) / ((x + e) ** 2 + y * y) - (x - e) / ((x - e) ** 2 + y * y);
  return V - (V / pair(-a, 0)) * pair(0, r);
}

/** What a drop feels: let it drift for a very short time and see how much faster it is. */
function ride(v: (x: number, t: number) => number, x = 0, dt = 1e-6) { return (v(x + v(x, 0) * dt, dt) - v(x, 0)) / dt; }

/** Lift on one meter of a post with radius a, added up from the pressure all around it. */
const pushedUp = (rho: number, V: number, circling: number, a: number) => area((angle) => 0.5 * rho * (2 * V * Math.sin(angle) + circling) ** 2 * Math.sin(angle) * a, 0, 2 * Math.PI);

const LIQUIDS = [
  ["a swimming pool", "water", 1000, [1.2, 1.5, 1.8, 2, 2.5, 3, 3.5, 4, 5]], ["a lake", "water", 1000, [6, 7, 8, 9, 12, 14, 15, 18, 20, 25, 40]], ["a rain barrel", "water", 1000, [0.4, 0.6, 0.8, 0.9]],
  ["a tank of olive oil", "oil", 900, [2, 3, 4, 5, 6]], ["a tank of gasoline", "gasoline", 750, [2, 4, 6, 8]], ["a tank of milk", "milk", 1030, [1, 2, 3, 4]], ["the sea", "sea water", 1030, [10, 20, 30, 50, 100]],
] as const;

function depthPressure(r: Random, level: Level): Made | null {
  if (level === 1) {
    const [where, liquid, rho, depths] = r.pick(LIQUIDS), h = r.pick(depths), p = (rho * g * h) / 1000, kind = r.int(0, 2);
    const about = ` Each cubic meter of ${rho === 1000 ? "" : "the "}${liquid} has a mass of ${num(rho)} kg.`;
    const other = { value: 10 * h, why: `That would be right for fresh water, with 1,000 kg in each cubic meter. This ${liquid} has ${num(rho)}.`, mistake: "formula-slipped", work: [`1,000 × 10 × ${num(h)} = ${num(10000 * h)} Pa = ${num(10 * h)} kPa`] };
    if (kind === 0) return {
      question: `How much pressure does the ${liquid} add to the pressure of the air at a depth of ${num(h)} m in ${where}?${about} Take g = 10 and give it in kilopascals.`,
      right: { value: p, why: `${num(rho)} × 10 × ${num(h)} = ${num(rho * g * h)} Pa, or ${num(p)} kPa.` },
      wrong: [
        { value: rho * g * h, why: "That's right in pascals. The question wants kilopascals, so divide by 1,000.", mistake: "stopped-early", work: [`${num(rho)} × 10 × ${num(h)} = ${num(rho * g * h)} Pa`] },
        { value: p + 100, why: "You added the 100 kPa of the air, but the question only asks what the liquid adds.", mistake: "stopped-early", work: [`${num(p)} + 100 = ${num(p + 100)} kPa`] },
        { value: p / 10, why: "You left out g. Kilograms only press because gravity pulls on each one with 10 newtons.", mistake: "formula-slipped", work: [`${num(rho)} × ${num(h)} = ${num(rho * h)}`, `${num(rho * h)} / 1,000 = ${num(p / 10)}`] },
        ...(rho === 1000 ? [] : [other]),
      ],
      typed: { unit: "kPa", hint: "Picture a column with a bottom of one square meter that reaches up to the surface. How much does it weigh?" },
      solution: [`Picture a column ${num(h)} m high with a bottom of 1 m². It contains ${num(rho)} × ${num(h)} = ${num(rho * h)} kg.`, `Gravity pulls on each kilogram with 10 N, so it weighs ${num(rho * g * h)} N.`, `All of that rests on one square meter, so it's ${num(rho * g * h)} Pa, or ${num(p)} kPa.`],
      sense: `Water adds 10 kPa per meter. ${rho === 1000 ? `Over ${num(h)} m that makes ${num(p)}.` : `This liquid is ${rho < 1000 ? "lighter" : "a little denser"}, so it adds ${num(rho / 100)} kPa per meter.`}`,
      proof: () => stack([[rho, h]]) / 1000,
    };
    if (kind === 1) return {
      question: `The air presses on ${where} with 100 kPa. What's the total pressure at a depth of ${num(h)} m?${about} Take g = 10 and give it in kilopascals.`,
      right: { value: 100 + p, why: `The ${liquid} adds ${num(rho)} × 10 × ${num(h)} = ${num(rho * g * h)} Pa, or ${num(p)} kPa, to the 100 from the air.` },
      wrong: [
        { value: p, why: `That's only what the ${liquid} adds. The air on top of it presses too, all the way down.`, mistake: "one-part-only", work: [`${num(rho)} × 10 × ${num(h)} = ${num(rho * g * h)} Pa = ${num(p)} kPa`] },
        { value: 100 - p, why: "The pressure has to grow as you go down, because there's more and more to carry.", mistake: "lost-direction", work: [`100 − ${num(p)} = ${num(100 - p)} kPa`] },
        { value: 100 + rho * g * h, why: "You added pascals to kilopascals. Turn the pascals into kilopascals first.", mistake: "formula-slipped", work: [`100 + ${num(rho * g * h)} = ${num(100 + rho * g * h)}`] },
      ].filter((w) => w.value > 0),
      typed: { unit: "kPa", hint: "Two things rest on each square meter down there: the liquid, and the air above it." },
      solution: [`The ${liquid} above one square meter weighs ${num(rho)} × 10 × ${num(h)} = ${num(rho * g * h)} N. That's ${num(p)} kPa.`, "The air rests on top of it and adds its 100 kPa.", `Together ${num(p)} + 100 = ${num(p + 100)} kPa.`],
      sense: p > 100 ? "Here the liquid adds more than the whole atmosphere." : `The air is ${p < 20 ? "by far " : ""}the larger part here, even though nobody feels it.`,
      proof: () => (stack([[rho, h]]) + 100000) / 1000,
    };
    const what = r.pick(["A gauge", "A diving robot's gauge", "A sensor on a rope"]);
    return {
      question: `${what} in ${where} shows ${num(p)} kPa more than at the surface.${about} How deep is it? Take g = 10.`,
      right: { value: h, why: `Each meter adds ${num(rho)} × 10 = ${num(rho * g)} Pa, or ${num(rho / 100)} kPa, and ${num(p)} / ${num(rho / 100)} = ${num(h)} m.` },
      wrong: [
        { value: p, why: "That would be 1 kPa per meter. You left out g, the pull of 10 N on each kilogram.", mistake: "formula-slipped", work: [`${num(p * 1000)} / 1,000 = ${num(p)}`] },
        { value: (p - 100) / (rho / 100), why: "You took away the pressure of the air. But this is counted from the surface, so the air is already left out.", mistake: "formula-slipped", work: [`${num(p)} − 100 = ${num(p - 100)}`, `${num(p - 100)} / ${num(rho / 100)} = ${num((p - 100) / (rho / 100))} m`] },
        { value: (p + 100) / (rho / 100), why: "You added the pressure of the air, but the gauge only shows what comes on top of it.", mistake: "formula-slipped", work: [`${num(p)} + 100 = ${num(p + 100)}`, `${num(p + 100)} / ${num(rho / 100)} = ${num((p + 100) / (rho / 100))} m`] },
        ...(rho === 1000 ? [] : [{ value: p / 10, why: `You counted 10 kPa per meter, as for fresh water. Here a meter adds ${num(rho / 100)} kPa.`, mistake: "formula-slipped", work: [`${num(p)} / 10 = ${num(p / 10)} m`] }]),
      ].filter((w) => w.value > 0),
      typed: { unit: "m", hint: "By how many kilopascals does the pressure grow with each meter?" },
      solution: [`A layer one meter thick has ${num(rho)} kg over each square meter. It weighs ${num(rho * g)} N, so it adds ${num(rho / 100)} kPa.`, `To get ${num(p)} kPa, you need ${num(p)} / ${num(rho / 100)} = ${num(h)} of those layers.`, `So the depth is ${num(h)} m.`],
      sense: rho === 1000 ? "Divers have a rule of thumb: ten meters of water press as hard as the whole atmosphere." : `It takes 10 m of fresh water to press as hard as the whole atmosphere. With this liquid it takes ${num(10000 / rho)} m.`,
      proof: () => solve((d) => stack([[rho, d]]) - p * 1000, 0, 500),
    };
  }
  if (level === 2) {
    const kind = r.int(0, 3);
    if (kind === 0) {
      const [top, rho1, bottom, rho2] = r.pick([["gasoline", 750, "water", 1000], ["olive oil", 900, "water", 1000], ["water", 1000, "glycerin", 1260], ["diesel oil", 850, "water", 1000], ["crude oil", 880, "salt water", 1100]] as const);
      const h1 = r.pick([0.5, 1, 1.5, 2, 3, 4, 5]), h2 = r.pick([0.2, 0.5, 1, 1.5, 2, 3]), p1 = (rho1 * h1) / 100, p2 = (rho2 * h2) / 100, p = p1 + p2, heavy = (rho2 * (h1 + h2)) / 100;
      return {
        question: `In a storage tank, a layer of ${top} ${num(h1)} m thick floats on ${num(h2)} m of ${bottom}. The densities are ${num(rho1)} and ${num(rho2)} kg/m³. How much pressure do the two put on the floor together, in kilopascals? Take g = 10 and leave out the air.`,
        right: { value: p, why: `The ${top} adds ${num(p1)} kPa and the ${bottom} adds ${num(p2)} kPa. The floor carries both, so it's ${num(p)} kPa.` },
        wrong: [
          { value: p2, why: `Only the ${bottom} touches the floor, but the ${top} rests on the ${bottom} and presses down through it.`, mistake: "one-part-only", work: [`${num(rho2)} × 10 × ${num(h2)} = ${num(p2 * 1000)} Pa = ${num(p2)} kPa`] },
          { value: p1, why: `That's how hard the ${top} presses on the ${bottom}. Farther down, the ${bottom} adds its own weight.`, mistake: "one-part-only", work: [`${num(rho1)} × 10 × ${num(h1)} = ${num(p1 * 1000)} Pa = ${num(p1)} kPa`] },
          { value: heavy, why: `You treated the whole height as ${bottom}, but the upper layer has a different density.`, mistake: "formula-slipped", work: [`${num(rho2)} × 10 × ${num(h1 + h2)} = ${num(heavy * 1000)} Pa = ${num(heavy)} kPa`] },
          { value: p * 1000, why: "That's in pascals. The question wants kilopascals.", mistake: "stopped-early", work: [`${num(p1 * 1000)} + ${num(p2 * 1000)} = ${num(p * 1000)} Pa`] },
        ],
        typed: { unit: "kPa", hint: "One square meter of floor carries everything straight above it. Take the layers one at a time." },
        solution: [`One square meter of floor carries a column made of two parts.`, `The ${top}: ${num(rho1)} × 10 × ${num(h1)} = ${num(p1 * 1000)} Pa.`, `The ${bottom}: ${num(rho2)} × 10 × ${num(h2)} = ${num(p2 * 1000)} Pa.`, `Together ${num(p * 1000)} Pa, or ${num(p)} kPa.`],
        sense: `If it were all ${bottom}, you'd get ${num(heavy)} kPa. The upper layer is lighter, so it's less.`,
        proof: () => stack([[rho1, h1], [rho2, h2]]) / 1000,
      };
    }
    if (kind === 1) {
      const [hatch, A] = r.pick([["The window of an aquarium", 0.5], ["The window of an aquarium", 2], ["A small gate in a dam", 0.2], ["A small gate in a dam", 1.5], ["The hatch of a diving capsule", 0.4], ["The hatch of a diving capsule", 0.8], ["The porthole of a submarine", 0.05]] as const);
      const h = hatch.includes("aquarium") ? r.pick([2, 3, 4, 5, 6]) : hatch.includes("dam") ? r.pick([5, 8, 12, 15, 20, 30]) : r.pick([10, 20, 30, 40, 60, 80]), p = 10 * h, F = p * A;
      return {
        question: `${hatch} has an area of ${num(A)} m². Its middle is ${num(h)} m below the surface of the water, and on the other side there's air at normal pressure. How many kilonewtons push it toward the dry side? Take 1,000 kg/m³ for the water, and g = 10.`,
        right: { value: F, why: `The water adds ${num(p)} kPa to the pressure of the air, which presses on both sides. On ${num(A)} m² that's ${num(p)} × ${num(A)} = ${num(F)} kN.` },
        wrong: [
          { value: p, why: `That's the pressure in kilopascals, the push on one square meter. The area here is ${num(A)} m².`, mistake: "stopped-early", work: [`1,000 × 10 × ${num(h)} = ${num(p * 1000)} Pa = ${num(p)} kPa`] },
          { value: (p + 100) * A, why: "The air presses on the surface of the water, but it also presses on the dry side, so the two cancel.", mistake: "one-part-only", work: [`${num(p)} + 100 = ${num(p + 100)} kPa`, `${num(p + 100)} × ${num(A)} = ${num((p + 100) * A)} kN`] },
          { value: F / 10, why: "You left out g. Gravity pulls on each kilogram of water with 10 newtons.", mistake: "formula-slipped", work: [`1,000 × ${num(h)} × ${num(A)} = ${num(1000 * h * A)}`, `${num(1000 * h * A)} / 1,000 = ${num(F / 10)}`] },
          { value: p / A, why: "You divided by the area. But a larger area gets a bigger push, not a smaller one.", mistake: "formula-slipped", work: [`${num(p)} / ${num(A)} = ${num(p / A)}`] },
        ],
        typed: { unit: "kN", hint: "First find the pressure the water adds at this depth. Pressure is the push on each square meter." },
        solution: [`At ${num(h)} m the water adds 1,000 × 10 × ${num(h)} = ${num(p * 1000)} Pa, or ${num(p)} kPa.`, "The air presses from both sides, through the water on one and directly on the other, so it cancels.", `Pressure is the push on each square meter, so on ${num(A)} m² it's ${num(p)} × ${num(A)} = ${num(F)} kN.`],
        sense: `That's the weight of ${num(F * 100)} kg. How much water the ${hatch.includes("aquarium") ? "aquarium" : hatch.includes("dam") ? "lake" : "sea"} holds makes no difference.`,
        proof: () => stack([[1000, h]]) * A / 1000,
      };
    }
    if (kind === 2) {
      const H = r.pick([20, 25, 30, 35, 40, 45, 50]), tap = r.pick([2, 3, 5, 6, 8, 9, 12, 15]), p = 10 * (H - tap), who = r.pick(PEOPLE);
      return {
        question: `The water in a water tower stands ${H} m above the street. ${who}'s kitchen tap is ${tap} m above the street, and all taps are closed. How much pressure does the water add to the pressure of the air in this tap? Take g = 10 and give it in kilopascals.`,
        right: { value: p, why: `The surface is ${H} − ${tap} = ${H - tap} m above the tap, and each meter of water adds 10 kPa.` },
        wrong: [
          { value: 10 * H, why: `You counted from the street. But only the water above the tap presses on it, and that's ${H - tap} m.`, mistake: "wrong-distance", work: [`1,000 × 10 × ${H} = ${num(10000 * H)} Pa = ${num(10 * H)} kPa`] },
          { value: 10 * tap, why: `You used the height of the tap above the street. What counts is how far the tap is below the surface of the water.`, mistake: "wrong-distance", work: [`1,000 × 10 × ${tap} = ${num(10000 * tap)} Pa = ${num(10 * tap)} kPa`] },
          { value: 10 * (H + tap), why: "You added the two heights. But the tap is higher than the street, so it's closer to the surface, not deeper.", mistake: "lost-direction", work: [`${H} + ${tap} = ${H + tap} m`, `${H + tap} × 10 = ${num(10 * (H + tap))} kPa`] },
          { value: H - tap, why: "That's the height in meters. Each meter of water adds 10 kPa.", mistake: "stopped-early", work: [`${H} − ${tap} = ${H - tap}`] },
        ],
        typed: { unit: "kPa", hint: "Depth is measured from the surface of the water, wherever that is." },
        solution: [`The pipes are full of water at rest, all the way up to the tank.`, `The tap is ${H} − ${tap} = ${H - tap} m below the surface in the tank.`, `Each meter adds 1,000 × 10 = 10,000 Pa, or 10 kPa, so it's ${num(p)} kPa.`],
        sense: "That's why the water comes out weaker on higher floors. As long as nothing flows, the size of the tank and the width of the pipes don't matter.",
        proof: () => (stack([[1000, H]]) - stack([[1000, tap]])) / 1000,
      };
    }
    const k = r.pick([2, 3, 4, 5]), h = r.pick([1.5, 2, 2.5, 3, 4, 5, 6]), p = 10 * h, wide = r.chance(0.5);
    const [a, b] = r.pick([["pond", "shaft"], ["pool", "tube"], ["tank", "pipe"], ["basin", "well"]] as const);
    return {
      question: wide ? `In an upright ${b} the water stands ${num(h)} m high, and it presses on the bottom with ${num(p)} kPa. A round ${a} next to it is just as deep but ${k} times as wide. What pressure does the water put on its bottom?` : `A round ${a} is ${num(h)} m deep, and its water presses on the bottom with ${num(p)} kPa. In an upright ${b} next to it, ${k} times narrower, the water stands just as high. What pressure does it put on the bottom there?`,
      right: { text: `${num(p)} kPa`, value: p, why: "Both are equally deep, so each square meter carries a column of the same height." },
      wrong: wide
        ? [
          { text: `${num(p * k * k)} kPa`, value: p * k * k, why: `The ${a} does hold ${k * k} times as much water. But its bottom is also ${k * k} times as large.`, mistake: "more-water-presses-more", work: [`${num(p)} × ${k * k} = ${num(p * k * k)}`] },
          { text: `${num(p * k)} kPa`, value: p * k, why: "It doesn't matter how wide it is. Each square meter carries only what's straight above it.", mistake: "more-water-presses-more", work: [`${num(p)} × ${k} = ${num(p * k)}`] },
          { text: `${num(p / k)} kPa`, value: p / k, why: `The water in the ${a} has more room, but that doesn't take any weight off the bottom. Each column rests on its own bit of floor.`, mistake: "squeezed-presses-harder", work: [`${num(p)} / ${k} = ${num(p / k)}`] },
        ]
        : [
          { text: `${num(p / (k * k))} kPa`, value: p / (k * k), why: `The ${b} does hold ${k * k} times less water. But its bottom is also ${k * k} times smaller.`, mistake: "more-water-presses-more", work: [`${num(p)} / ${k * k} = ${num(p / (k * k))}`] },
          { text: `${num(p / k)} kPa`, value: p / k, why: "It doesn't matter how narrow it is. Each square meter carries only what's straight above it.", mistake: "more-water-presses-more", work: [`${num(p)} / ${k} = ${num(p / k)}`] },
          { text: `${num(p * k)} kPa`, value: p * k, why: "Water at rest doesn't press harder because it's in a narrow place. Only the height above counts.", mistake: "squeezed-presses-harder", work: [`${num(p)} × ${k} = ${num(p * k)}`] },
        ],
      solution: ["Imagine a column with a bottom of one square meter in each of them. If it doesn't fit, take a thinner one and compare the weight per square meter.", `Both columns are ${num(h)} m high and full of water, so they weigh the same per square meter.`, `So the pressure is the same: ${num(p)} kPa.`],
      sense: "Join the two at the bottom with a hose. If one pressed harder, water would keep running over by itself, forever.",
      proof: () => { const A = wide ? k * k : 1 / (k * k); return (stack([[1000, h]]) * A) / A / 1000; },
    };
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const [place, inside, light, heavy, heights] = r.pick([["A factory chimney", "the hot gas inside", [0.6, 0.7, 0.75, 0.8], 1.25, [30, 40, 50, 60, 80, 100]], ["The chimney of a stove", "the warm gas inside", [0.8, 0.9, 1], 1.3, [5, 6, 8, 10, 12]], ["The staircase of a tall house in winter", "the warm air in it", [1.2], 1.35, [15, 20, 30, 40, 60]], ["A mine shaft in winter", "the warm air in it", [1.18, 1.2], 1.3, [50, 80, 100, 150]]] as const);
    const rho = r.pick(light), H = r.pick(heights), out = heavy * g * H, within = rho * g * H, d = out - within;
    return {
      question: `${place} is ${H} m high and open at the top. Take ${num(rho)} kg/m³ for ${inside} and ${num(heavy)} kg/m³ for the cold air outside. At the top the pressure is the same inside and outside. By how many pascals is the pressure at the bottom greater outside than inside? Take g = 10.`,
      right: { value: d, why: `On the way down, the pressure grows by ${num(out)} Pa outside but only ${num(within)} Pa inside. The difference is ${num(d)} Pa.` },
      wrong: [
        { value: out, why: "That's how much the outside air adds on the way down. But what's inside has weight too, and adds its own part.", mistake: "one-part-only", work: [`${num(heavy)} × 10 × ${H} = ${num(out)} Pa`] },
        { value: within, why: "That's how much the pressure grows inside. Now compare it with the growth outside.", mistake: "stopped-early", work: [`${num(rho)} × 10 × ${H} = ${num(within)} Pa`] },
        { value: d / 10, why: "You left out g, the 10 N on each kilogram.", mistake: "formula-slipped", work: [`(${num(heavy)} − ${num(rho)}) × ${H} = ${num(d / 10)}`] },
        { value: out + within, why: "You added the two. But they stand side by side, and the question is how much they differ.", mistake: "lost-direction", work: [`${num(out)} + ${num(within)} = ${num(out + within)} Pa`] },
      ],
      typed: { unit: "Pa", hint: "Start at the top, where both are equal, and go down twice, once outside and once inside." },
      solution: [`Start at the top, where the pressures are equal, and go down ${H} m.`, `Outside, each square meter carries a column of cold air: ${num(heavy)} × 10 × ${H} = ${num(out)} Pa.`, `Inside, the column is lighter: ${num(rho)} × 10 × ${H} = ${num(within)} Pa.`, `So at the bottom the pressure is greater outside by ${num(out)} − ${num(within)} = ${num(d)} Pa, and cold air pushes in there.`],
      sense: "That's tiny next to the 100,000 Pa of the air, but nothing holds it back, so the air can't stay at rest. That's what makes a chimney draw.",
      proof: () => stack([[heavy, H]]) - stack([[rho, H]]),
    };
  }
  if (kind === 1) {
    const [oil, rho] = r.pick([["olive oil", 900], ["gasoline", 750], ["diesel oil", 850], ["lamp oil", 800]] as const), short = oil === "gasoline" ? "gasoline" : "oil", h = r.pick([8, 10, 12, 15, 16, 20, 24, 25, 30, 40]), water = (h * rho) / 1000, d = h - water, step = r.chance(0.5);
    return {
      question: `A tube bent into a U holds water. Someone pours ${oil} with ${rho} kg/m³ into one arm until it forms a column ${h} cm high on top of the water. ${step ? `By how many centimeters is the top of the ${short} then higher than the water in the other arm?` : "How many centimeters does the water in the other arm stand above the level where the two liquids meet?"}`,
      right: { value: step ? d : water, why: `At the level where they meet, the pressure has to be the same in both arms. ${h} cm of ${rho} kg/m³ weigh as much as ${num(water)} cm of water${step ? `, and ${h} − ${num(water)} = ${num(d)} cm` : ""}.` },
      wrong: [
        step ? { value: water, why: "That's how high the water stands above the level where the liquids meet. Now compare the two surfaces.", mistake: "stopped-early", work: [`${h} × ${rho} / 1,000 = ${num(water)} cm`] } : { value: d, why: "That's how much the two surfaces differ. The question asks for the height above the level where the liquids meet.", mistake: "stopped-early", work: [`${h} − ${num(water)} = ${num(d)} cm`] },
        step ? { value: (h * 1000) / rho - h, why: "The densities are swapped. Water is denser, so it needs the shorter column.", mistake: "formula-slipped", work: [`${h} × 1,000 / ${rho} = ${num((h * 1000) / rho, 4)} cm`, `${num((h * 1000) / rho, 4)} − ${h} = ${num((h * 1000) / rho - h)} cm`] } : { value: (h * 1000) / rho, why: "The densities are swapped. Water is denser, so it needs the shorter column.", mistake: "formula-slipped", work: [`${h} × 1,000 / ${rho} = ${num((h * 1000) / rho)} cm`] },
        step ? { value: h, why: `You let the whole column stick out. But the ${short} pushes the water down in its own arm and up in the other one.`, mistake: "one-part-only", work: [`${h} cm were added, so it's ${h} cm higher`] } : { value: h, why: "Equal heights would only press equally if both liquids had the same density.", mistake: "one-part-only", work: [`${h} cm on one side, ${h} cm on the other`] },
      ],
      typed: { unit: "cm", hint: "Go to the level where the two liquids meet. There's only water below it, so the pressure there must be the same in both arms." },
      solution: ["Look at the level where the two liquids meet. Below it there's only water, and it's at rest, so at this level the pressure is the same in both arms.", `One arm carries ${h} cm of ${oil}, and the other x cm of water. So ${rho} × ${h} = 1,000 × x, where g is on both sides and cancels.`, `x = ${rho} × ${h} / 1,000 = ${num(water)} cm of water.`, ...(step ? [`The other column is ${h} cm high, so its top is ${h} − ${num(water)} = ${num(d)} cm higher.`] : [])],
      sense: "The lighter liquid has to stand higher. How wide the arms are doesn't matter, and they can even be different.",
      proof: () => { const w = solve((x) => stack([[1000, x / 100]]) - stack([[rho, h / 100]]), 0, 100); return step ? h - w : w; },
    };
  }
  const [wall, h, w] = r.pick([["A dam", r.pick([4, 6, 8, 10, 12, 20]), r.pick([10, 20, 30, 50])], ["The gate of a lock", r.pick([3, 4, 5, 6]), r.pick([4, 5, 6, 8])], ["The long side of a swimming pool", r.pick([1.6, 2, 3]), r.pick([10, 25, 50])], ["The glass wall of an aquarium", r.pick([2, 3, 4, 6]), r.pick([5, 8, 10])]] as const), F = 5 * h * h * w;
  return {
    question: `${wall} is ${w} m ${wall.includes("long side") ? "long" : "wide"} and stands upright. The water behind it is ${num(h)} m deep, and there's air on the other side. How hard does the water push on the whole wall, in kilonewtons? Take g = 10.`,
    right: { value: F, why: `The pressure grows evenly from 0 at the surface to ${num(10 * h)} kPa at the bottom. The average is ${num(5 * h)} kPa, on ${w} × ${num(h)} = ${num(w * h)} m².` },
    wrong: [
      { value: 2 * F, why: `You used the ${num(10 * h)} kPa from the very bottom for the whole wall. Near the surface the water hardly presses at all.`, mistake: "one-part-only", work: [`${num(10 * h)} × ${num(w * h)} = ${num(2 * F)} kN`] },
      { value: 5 * h, why: "That's the average pressure in kilopascals, the push on one square meter. Multiply it by the area of the wall.", mistake: "stopped-early", work: [`${num(10 * h)} / 2 = ${num(5 * h)} kPa`] },
      { value: 5 * h * w, why: `You only multiplied by the ${w} m. The wall under water is also ${num(h)} m high.`, mistake: "one-part-only", work: [`${num(5 * h)} × ${w} = ${num(5 * h * w)}`] },
      { value: F / 10, why: "You left out g, the 10 N on each kilogram.", mistake: "formula-slipped", work: [`½ × ${num(h)} × ${num(w * h)} = ${num(F / 10)}`] },
    ],
    typed: { unit: "kN", hint: "The pressure isn't the same all over the wall. What is it at the top, at the bottom, and on average?" },
    solution: ["At the surface the water adds nothing to the pressure of the air.", `At the bottom it adds 1,000 × 10 × ${num(h)} = ${num(10000 * h)} Pa, or ${num(10 * h)} kPa.`, `In between it grows evenly, so the average is half of that, ${num(5 * h)} kPa.`, `The wall under water has ${w} × ${num(h)} = ${num(w * h)} m², so the push is ${num(5 * h)} × ${num(w * h)} = ${num(F)} kN.`],
    sense: `Make the water twice as deep, and the push is four times as big. How far the water reaches back behind the wall doesn't matter.`,
    proof: () => area((depth) => stack([[1000, depth]]) * w, 0, h, 400) / 1000,
  };
}

function sameFlow(r: Random, level: Level): Made | null {
  if (level === 1) {
    const [place, speeds, more] = r.pick([["Water runs through a pipe", [0.5, 0.8, 1, 1.2, 1.5, 2, 2.5, 3], "pipe"], ["Air flows through the duct of a heating system", [2, 3, 4, 5, 6], "duct"], ["A canal is equally deep everywhere. Its water moves", [0.2, 0.3, 0.4, 0.5, 0.6], "canal"], ["Oil runs through a pipe", [0.5, 1, 1.5, 2], "pipe"]] as const);
    const v = r.pick(speeds), k = r.pick([1.5, 2, 2.5, 3, 4, 5, 6]), narrower = r.chance(0.65), out = narrower ? v * k : v / k;
    if (!narrower && !Number.isInteger(Math.round((v / k) * 1e6) / 10)) return null;
    const canal = more === "canal", duct = more === "duct", big = canal ? r.pick([12, 15, 18, 24, 30]) : r.pick([12, 18, 24, 30, 60]) * (duct ? 10 : 1), small = big / k, first = narrower ? big : small, then = narrower ? small : big, unit = canal ? "m wide" : "cm²";
    // A canal that runs fast sinks noticeably, and water in a pipe does not run at 18 m/s.
    if (Math.abs(round(small, 3) - small) > 1e-9 || Math.max(v, out) > (canal ? 1.5 : duct ? 15 : place.startsWith("Oil") ? 6 : 9)) return null;
    return {
      question: canal ? `${place} at ${v} m/s where the canal is ${num(first)} m wide. How fast is it where the canal is ${num(then)} m wide?` : `${place} at ${v} m/s. The opening of the ${more} ${narrower ? "narrows" : "widens"} from ${num(first)} to ${num(then)} cm². How fast does the ${place.startsWith("Air") ? "air" : place.startsWith("Oil") ? "oil" : "water"} move there?`,
      right: { value: out, why: `The same amount has to get through each second. The opening is ${num(k)} times ${narrower ? "smaller" : "larger"}, so the speed is ${num(k)} times ${narrower ? "as high" : "lower"}: ${num(out)} m/s.` },
      wrong: [
        { value: narrower ? v / k : v * k, why: `It's the other way around. For the same amount to get through a ${narrower ? "smaller" : "larger"} opening, it has to move ${narrower ? "faster" : "more slowly"}.`, mistake: "formula-slipped", work: [`${v} ${narrower ? "/" : "×"} ${num(k)} = ${num(narrower ? v / k : v * k)} m/s`] },
        { value: v, why: "It's the amount per second that stays the same, not the speed, and the opening has changed.", mistake: "one-part-only", work: [`Nothing gets lost, so still ${v} m/s`] },
        { value: narrower ? v * k * k : v / (k * k), why: `You used the factor ${num(k)} twice. That would be right if ${num(k)} were the factor for the width of a round pipe. Here ${canal ? "the depth stays the same" : "it's the area"}.`, mistake: "formula-slipped", work: [`${v} ${narrower ? "×" : "/"} ${num(k)}² = ${num(narrower ? v * k * k : v / (k * k))} m/s`] },
      ],
      typed: { unit: "m/s", hint: `The same amount has to get through each second. Is the new opening larger or smaller, and how many times?` },
      solution: [`Nothing gets lost or piles up, so area × speed is the same in both places.`, canal ? `The depth is the same, so we only need the widths, ${num(first)} m and ${num(then)} m. The canal is ${num(k)} times ${narrower ? "narrower" : "wider"} there.` : `The opening goes from ${num(first)} to ${num(then)} ${unit}, so it's ${num(k)} times ${narrower ? "smaller" : "larger"}.`, `The speed has to make up for it: ${v} ${narrower ? "×" : "/"} ${num(k)} = ${num(out)} m/s.`],
      sense: narrower ? "Narrower means faster, like when you put your thumb over the end of a garden hose." : "Wider means slower, which is why a river is lazy where it's broad.",
      proof: () => { const each = v * first; return solve((u) => then * u - each, 0, 1000); },
    };
  }
  if (level === 2) {
    const kind = r.int(0, 3);
    if (kind === 0) {
      const [story, unit, v, k] = r.pick([["Water runs through a round pipe. Its width shrinks from", "cm", r.pick([0.5, 0.8, 1, 1.2, 1.5, 2]), r.pick([1.5, 2, 2.5, 3, 4])], ["The plunger of a syringe pushes water into a thin needle. The inner width shrinks from", "mm", r.pick([0.005, 0.01, 0.02]), r.pick([20, 25, 30, 40])], ["A garden hose ends in a nozzle. The inner width shrinks from", "mm", r.pick([0.8, 1, 1.5, 2]), r.pick([2, 2.5, 3, 4])]] as const);
      const small = unit === "cm" ? r.pick([1, 1.2, 2, 3, 4]) : k > 10 ? r.pick([0.4, 0.5, 0.6]) : r.pick([4, 5, 6]), big = round(small * k, 4), out = v * k * k;
      if (out > (unit === "cm" ? 9 : k > 10 ? 12 : 20)) return null;
      return {
        question: `${story} ${num(big)} to ${num(small)} ${unit}. In the wide part the water moves at ${num(v)} m/s. How fast is it in the narrow part?`,
        right: { value: out, why: `The width is ${num(k)} times smaller, so the opening is ${num(k)} × ${num(k)} = ${num(k * k)} times smaller, and the water has to go ${num(k * k)} times as fast.` },
        wrong: [
          { value: v * k, why: `You compared the widths. But the water goes through an area, and that shrinks with the square of the width.`, mistake: "grows-evenly", work: [`${num(big)} / ${num(small)} = ${num(k)}`, `${num(v)} × ${num(k)} = ${num(v * k)} m/s`] },
          { value: v / (k * k), why: "The water has to be faster in the narrow part, not slower. The fraction is upside down.", mistake: "formula-slipped", work: [`${num(v)} / ${num(k * k)} = ${num(v / (k * k))} m/s`] },
          { value: k * k, why: "That's how many times as fast it gets. But you still have to multiply by the speed it had before.", mistake: "stopped-early", work: [`${num(k)}² = ${num(k * k)}`] },
        ],
        typed: { unit: "m/s", hint: "How many times smaller is the area of the opening? That's not the same as the width." },
        solution: [`The width shrinks by a factor of ${num(big)} / ${num(small)} = ${num(k)}.`, `Area goes with the square of the width, so the opening is ${num(k)}² = ${num(k * k)} times smaller.`, "Area × speed has to be the same before and after.", `So the speed is ${num(v)} × ${num(k * k)} = ${num(out)} m/s.`],
        sense: k > 10 ? "A slow push with the thumb turns into a fast, thin jet." : "Half as wide always means four times as fast.",
        proof: () => { const each = area((q) => 2 * Math.PI * q * v, 0, big / 2, 500), hole = area((q) => 2 * Math.PI * q, 0, small / 2, 500); return each / hole; },
      };
    }
    if (kind === 1) {
      const n = r.pick([2, 3, 4, 5, 6, 8]), A = r.pick([12, 20, 24, 30, 40, 48, 60]), a = r.pick([2, 2.5, 3, 4, 5, 6, 8]), v = r.pick([0.5, 0.8, 1, 1.2, 1.5, 2]), out = (A * v) / (n * a);
      if (out > 6 || out < 0.1 || Math.abs(out - v) < 0.1 * v || Math.abs(round(out, 4) - out) > 1e-9 || n * a > A * 2) return null;
      const what = r.pick(["A water main", "The pipe of a heating system", "The main pipe of a sprinkler system"]);
      return {
        question: `${what} with an opening of ${A} cm² splits into ${n} equal branches of ${num(a)} cm² each. The water moves at ${num(v)} m/s in the main pipe. How fast does it move in the branches?`,
        right: { value: out, why: `All the branches together have ${n} × ${num(a)} = ${num(n * a)} cm², so the speed is ${A} × ${num(v)} / ${num(n * a)} = ${num(out)} m/s.` },
        wrong: [
          { value: (A * v) / a, why: `You sent all the water through one branch. There are ${n} of them sharing it.`, mistake: "one-part-only", work: [`${A} × ${num(v)} / ${num(a)} = ${num((A * v) / a)} m/s`] },
          { value: v / n, why: `Each branch does get only 1/${n} of the water. But its opening is smaller too, and that makes the water faster again.`, mistake: "one-part-only", work: [`${num(v)} / ${n} = ${num(v / n)} m/s`] },
          { value: (v * n * a) / A, why: "The fraction is upside down. If the branches together have more room than the main pipe, the water has to slow down.", mistake: "formula-slipped", work: [`${num(v)} × ${num(n * a)} / ${A} = ${num((v * n * a) / A)} m/s`] },
        ],
        typed: { unit: "m/s", hint: "How large are all the branches together?" },
        solution: ["Whatever comes through the main pipe in a second has to leave through all the branches together in a second.", `Together, the branches have ${n} × ${num(a)} = ${num(n * a)} cm².`, `Area × speed stays the same: ${A} × ${num(v)} = ${num(n * a)} × speed.`, `So the speed is ${num(A * v)} / ${num(n * a)} = ${num(out)} m/s.`],
        sense: out < v ? "Together the branches have more room than the main pipe, so the water slows down. It's the same with your blood, which creeps through the tiniest vessels." : "Together the branches have less room than the main pipe, so the water speeds up.",
        proof: () => { const liters = A * v * 0.1; return liters / n / (a * 0.1); },
      };
    }
    if (kind === 2) {
      const cm2 = r.pick([1, 1.5, 2, 2.5, 3, 4]), v = r.pick([0.5, 0.8, 1, 1.2, 1.5, 2, 2.5]), T = 1, each = cm2 * v * 0.1, L = r.pick([6, 9, 10, 12, 15, 18, 20, 30, 60]), t = L / each;
      if (Math.abs(round(t, 4) - t) > 1e-9 || t > 400 || t < 15 || each * 60 > 36) return null;
      const thing = r.pick(L > 15 ? ["tub", "barrel", "big canister"] : ["bucket", "watering can", "canister"]);
      return {
        question: `Water leaves a garden hose at ${num(v)} m/s. The hose has an opening of ${num(cm2)} cm². How many seconds does it take to fill a ${L}-liter ${thing}?`,
        right: { value: t, why: `In one second, a plug of water ${num(v * 100)} cm long comes out. That's ${num(cm2)} × ${num(v * 100)} = ${num(cm2 * v * 100)} cm³, or ${num(each)} liters, and ${L} / ${num(each)} = ${num(t)}.` },
        wrong: [
          { value: L / v, why: "You only used the speed. How much water comes out also depends on the opening.", mistake: "one-part-only", work: [`${L} / ${num(v)} = ${num(L / v)}`] },
          { value: L / (cm2 * v), why: `The speed has to be in centimeters per second first. A plug that's ${num(v)} m long is ${num(v * 100)} cm long, and a liter is 1,000 cm³.`, mistake: "formula-slipped", work: [`${num(cm2)} × ${num(v)} = ${num(cm2 * v)}`, `${L} / ${num(cm2 * v)} = ${num(L / (cm2 * v))}`] },
          { value: each * T, why: "That's how many liters come out each second.", mistake: "stopped-early", work: [`${num(cm2)} × ${num(v * 100)} = ${num(cm2 * v * 100)} cm³ = ${num(each)} liters`] },
          { value: L * each, why: "You multiplied. But more water each second should make the time shorter.", mistake: "formula-slipped", work: [`${L} × ${num(each)} = ${num(L * each)}`] },
        ],
        typed: { unit: "s", hint: "How long is the plug of water that comes out in one second, and what's its volume?" },
        solution: [`In one second, a plug of water ${num(v)} m = ${num(v * 100)} cm long comes out.`, `Its volume is opening × length: ${num(cm2)} × ${num(v * 100)} = ${num(cm2 * v * 100)} cm³.`, `A liter is 1,000 cm³, so that's ${num(each)} liters each second.`, `${L} / ${num(each)} = ${num(t)} seconds.`],
        sense: `That's about ${num(each * 60, 2)} liters a minute, and garden hoses give anywhere from a few up to about 30.`,
        proof: () => { let got = 0, s = 0; const dt = t / 5000; while (got < L * 0.99999) { got += each * dt; s += dt; } return s; },
      };
    }
    const V = r.pick([0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 6]), a = r.pick([5, 10, 15, 20, 30, 40, 50]), q = r.pick([1.5, 2, 2.5, 3, 4]), rr = a * q, fromSkin = r.chance(0.4), out = V * (1 + 1 / (q * q));
    const post = r.pick(["a round post", "a round pillar", "a round bridge pier", "an upright pipe"]);
    return {
      question: `A stream of ${num(V)} m/s flows past ${post} with a radius of ${a} cm. How fast is the water straight out to the side, ${num(fromSkin ? rr - a : rr)} cm from ${fromSkin ? "its surface" : "its middle"}? Treat it as dry water without vorticity.`,
      right: { value: out, why: `Here r = ${num(rr)} cm, so a/r = ${num(1 / q)} and V (1 + a²/r²) = ${num(V)} × ${num(1 + 1 / (q * q))} = ${num(out)} m/s.` },
      wrong: [
        { value: V * (1 + 1 / q), why: "You left out the square. The extra speed drops off with the square of the distance.", mistake: "grows-evenly", work: [`${num(V)} × (1 + ${num(1 / q)}) = ${num(V * (1 + 1 / q))} m/s`] },
        fromSkin ? { value: V * (1 + (a / (rr - a)) ** 2), why: `You put the ${num(rr - a)} cm from the surface into the formula. But r starts in the middle of the post, so add the radius.`, mistake: "wrong-distance", work: [`r = ${num(rr - a)} cm`, `${num(V)} × (1 + ${num((a / (rr - a)) ** 2)}) = ${num(V * (1 + (a / (rr - a)) ** 2))} m/s`] } : { value: V * (1 + 1 / ((q + 1) ** 2)), why: `You added the radius to the ${num(rr)} cm, but they're already measured from the middle.`, mistake: "wrong-distance", work: [`${num(rr)} + ${a} = ${num(rr + a)} cm`, `${num(V)} × (1 + ${num(1 / ((q + 1) ** 2))}) = ${num(V * (1 + 1 / ((q + 1) ** 2)))} m/s`] },
        { value: V / (q * q), why: "That's only what the post adds. The stream itself is there too.", mistake: "one-part-only", work: [`${num(V)} × ${num(1 / (q * q))} = ${num(V / (q * q))} m/s`] },
        { value: 2 * V, why: "It's twice the stream only right at the surface. Farther out, the extra speed is smaller.", mistake: "wrong-distance", work: [`2 × ${num(V)} = ${num(2 * V)} m/s`] },
      ],
      typed: { unit: "m/s", hint: "The post adds V right at its surface, and this extra drops off with the square of the distance from the middle." },
      solution: ["The water that the post blocks has to squeeze past beside it. Right at the surface, that adds a second V to the stream.", `Farther out, the extra drops off with the square of the distance from the middle, so it's V a²/r².`, ...(fromSkin ? [`The formula counts from the middle: r = ${num(rr - a)} + ${a} = ${num(rr)} cm.`] : []), `a/r = ${a} / ${num(rr)} = ${num(1 / q)}, and its square is ${num(1 / (q * q))}.`, `So the speed is ${num(V)} × (1 + ${num(1 / (q * q))}) = ${num(out)} m/s.`],
      sense: `It has to be between ${num(V)} m/s, far away, and ${num(2 * V)} m/s, right at the surface.`,
      proof: () => besidePost(V, a, rr),
    };
  }
  const kind = r.int(0, 3);
  if (kind === 0) {
    const V = r.pick([0.5, 0.8, 1, 1.2, 1.5, 2, 2.5, 3]), a = r.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1]), q = r.pick([2, 2.5, 3, 4, 5]), R = round(a * q, 4), flow = V * (R - (a * a) / R);
    return {
      question: `A wide river of ${num(V)} m/s flows past a round pier with a radius of ${num(a)} m. The speed straight out to the side is V (1 + a²/r²). Look at the gap on one side of the pier, from its surface out to ${num(R)} m from its middle. For one meter of depth, how many cubic meters go through this gap each second?`,
      right: { value: flow, why: `The stream alone brings ${num(V)} × ${num(R - a)} = ${num(V * (R - a))}. The squeezed water adds V a² (1/a − 1/r) = ${num(V * a * (1 - 1 / q))}. Together that's ${num(flow)} m³.` },
      wrong: [
        { value: V * (R - a), why: "That's only the even stream through this gap. The water that the pier blocks squeezes through too.", mistake: "one-part-only", work: [`${num(R)} − ${num(a)} = ${num(R - a)} m`, `${num(V)} × ${num(R - a)} = ${num(V * (R - a))} m³`] },
        { value: 2 * V * (R - a), why: "You let the water go twice as fast everywhere in the gap, but that's only true right at the surface.", mistake: "one-part-only", work: [`2 × ${num(V)} × ${num(R - a)} = ${num(2 * V * (R - a))} m³`] },
        { value: V * R, why: "That would be right if all the blocked water went through this gap. Some of it goes by even farther out.", mistake: "formula-slipped", work: [`${num(V)} × ${num(R)} = ${num(V * R)} m³`] },
        { value: V * (1 + 1 / (q * q)) * (R - a), why: "You used the speed at the outer edge for the whole gap. Closer to the pier it's faster.", mistake: "one-part-only", work: [`${num(V)} × ${num(1 + 1 / (q * q))} × ${num(R - a)} = ${num(V * (1 + 1 / (q * q)) * (R - a))} m³`] },
      ],
      typed: { unit: "m³", hint: "Add up two things over the gap: the even stream V and the extra V a²/r². The sum of 1/r² from a to r is 1/a − 1/r." },
      solution: [`The gap goes from the surface, ${num(a)} m from the middle, out to ${num(R)} m, so it's ${num(R - a)} m wide.`, `The even stream brings ${num(V)} × ${num(R - a)} = ${num(V * (R - a))} m³ through it each second.`, `The extra speed is V a²/r². Adding up 1/r² from ${num(a)} to ${num(R)} gives 1/${num(a)} − 1/${num(R)} = ${num(1 / a - 1 / R)}, the same sum as for the voltage of a charge.`, `So the extra water is ${num(V)} × ${num(a * a)} × ${num(1 / a - 1 / R)} = ${num(V * a * (1 - 1 / q))} m³.`, `Together that's ${num(flow)} m³ each second.`],
      sense: `Half of the pier blocks ${num(V)} × ${num(a)} = ${num(V * a)} m³. Of that, ${num(100 * (1 - 1 / q))}% goes through this gap and the rest farther out.`,
      proof: () => area((y) => besidePost(V, a, y), a, R, 1500),
    };
  }
  if (kind === 1) {
    const a = r.pick([4, 5, 6, 8, 10, 12, 15, 20, 25, 30, 40, 50]), q = r.pick([2, 2.5, 4, 5, 10]), percent = 100 / (q * q), thing = r.pick(["mast", "pillar", "post", "pipe"]);
    return {
      question: `Dry water streams past a round ${thing} with a radius of ${a} cm. Straight out to the side, how many centimeters from the middle of the ${thing} is the water only ${num(percent)}% faster than the stream far away?`,
      right: { value: a * q, why: `The extra fraction is a²/r². It's ${num(percent / 100)} where a/r = ${num(1 / q)}, so r = ${a} / ${num(1 / q)} = ${num(a * q)} cm.` },
      wrong: [
        { value: a * q * q, why: "You let the extra speed drop off as 1/r. It drops off with the square of the distance, so you don't have to go that far out.", mistake: "grows-evenly", work: [`${a} / ${num(percent / 100)} = ${num(a * q * q)} cm`] },
        { value: a * q - a, why: "That's the distance from the surface. The question counts from the middle.", mistake: "wrong-distance", work: [`${num(a * q)} − ${a} = ${num(a * q - a)} cm`] },
        { value: a / q, why: "That would be inside. The fraction is upside down.", mistake: "formula-slipped", work: [`${a} × ${num(1 / q)} = ${num(a / q)} cm`] },
      ],
      typed: { unit: "cm", hint: "The speed there is V (1 + a²/r²). Which part of this is the extra?" },
      solution: ["Straight out to the side the speed is V (1 + a²/r²), so the extra fraction is a²/r².", `It has to be ${num(percent)}%, or ${num(percent / 100)}. So a/r is the square root of that, ${num(1 / q)}.`, `r = ${a} / ${num(1 / q)} = ${num(a * q)} cm.`],
      sense: `At the surface the water is 100% faster. At ${num(q)} radii from the middle, only ${num(percent)}% is left.`,
      proof: () => solve((d) => besidePost(1, a, d) - 1 - percent / 100, a, a * 40),
    };
  }
  if (kind === 2) {
    const v0 = r.pick([0.5, 0.6, 0.8, 1, 1.2, 1.5, 2]), h = r.pick([5, 10, 15, 20, 25, 30, 40]), A = r.pick([0.5, 0.8, 1, 1.5, 2, 3]), v = Math.sqrt(v0 * v0 + 2 * g * (h / 100)), out = (A * v0) / v;
    return {
      question: `Water leaves a tap smoothly at ${num(v0)} m/s in a stream with a cross section of ${num(A)} cm². It falls freely. What's the cross section of the stream ${h} cm lower? Take g = 10.`,
      right: { value: out, why: `There the water has v² = ${num(v0)}² + 2 × 10 × ${num(h / 100)} = ${num(v * v)}, so it's going ${num(v, 4)} m/s, and ${num(A)} × ${num(v0)} / ${num(v, 4)} = ${num(out)} cm².` },
      wrong: [
        { value: A, why: "The water speeds up as it falls. If the stream stayed as thick, more would arrive below than leaves the tap.", mistake: "one-part-only", work: [`Nothing gets lost, so still ${num(A)} cm²`] },
        { value: (A * v0) / Math.sqrt(2 * g * (h / 100)), why: `You let the water start from rest, but it's already going ${num(v0)} m/s when it leaves the tap.`, mistake: "one-part-only", work: [`√(2 × 10 × ${num(h / 100)}) = ${num(Math.sqrt(2 * g * (h / 100)), 4)} m/s`, `${num(A)} × ${num(v0)} / ${num(Math.sqrt(2 * g * (h / 100)), 4)} = ${num((A * v0) / Math.sqrt(2 * g * (h / 100)))} cm²`] },
        { value: (A * v) / v0, why: "The fraction is upside down. Faster water needs less room.", mistake: "formula-slipped", work: [`${num(A)} × ${num(v, 4)} / ${num(v0)} = ${num((A * v) / v0)} cm²`] },
      ],
      typed: { unit: "cm²", hint: "First find how fast the falling water is down there. Then use the fact that the same amount has to pass each second." },
      solution: [`Follow the water down. Falling adds 2 g h to the square of its speed: ${num(v0)}² + 2 × 10 × ${num(h / 100)} = ${num(v * v)}.`, `The square root is ${num(v, 4)} m/s.`, "The same amount passes above and below each second, so area × speed is the same.", `${num(A)} × ${num(v0)} / ${num(v, 4)} = ${num(out)} cm².`],
      sense: "Look at a thin stream from a tap. You can see it get thinner on its way down, until it breaks up into drops.",
      proof: () => (A * v0) / moving({ vx: v0 }, () => [g, 0], (b) => b.x >= h / 100, 0.00001).vx,
    };
  }
  const [heated, cold, warm] = r.pick([["Air at 1.2 kg/m³ blows into a hair dryer", 1.2, 0.96], ["Air at 1.2 kg/m³ blows into a heater", 1.2, 0.8], ["Air at 1.2 kg/m³ is drawn into a hot-air gun", 1.2, 0.48], ["Air at 1.2 kg/m³ streams into a drying oven", 1.2, 0.9]] as const), v = r.pick([2, 3, 4, 5, 6, 8, 10]), k = r.pick([1, 2, 2.5, 3, 4]), out = (v * k * cold) / warm;
  if (out > 45) return null;
  return {
    question: `${heated} at ${v} m/s. It gets hot and leaves with a density of only ${num(warm)} kg/m³${k === 1 ? " through an opening of the same size" : `, and the opening at the end is ${num(k)} times smaller`}. The flow is steady. How fast does the hot air come out?`,
    right: { value: out, why: `The mass per second, ρ × area × speed, stays the same. ${k === 1 ? "" : `The smaller opening makes it ${num(k)} times as fast, and `}${k === 1 ? "The" : "the"} lower density makes it ${k === 1 ? "" : "another "}${num(cold / warm)} times as fast: ${num(out)} m/s.` },
    wrong: [
      { value: v * k, why: k === 1 ? "That would be right if the density stayed the same. Hot air takes up more room, so it has to leave faster." : "You only counted the smaller opening. Hot air also takes up more room, so it has to go even faster.", mistake: "one-part-only", work: [k === 1 ? `Same opening, so still ${v} m/s` : `${v} × ${num(k)} = ${num(v * k)} m/s`] },
      { value: (v * k * warm) / cold, why: "The densities are swapped. Thinner air has to move faster to carry the same mass.", mistake: "formula-slipped", work: [`${num(v * k)} × ${num(warm)} / ${num(cold)} = ${num((v * k * warm) / cold)} m/s`] },
      { value: (v * cold) / warm / k, why: "The openings are swapped. Through a smaller opening the air has to go faster.", mistake: "formula-slipped", work: [`${v} × ${num(cold)} / ${num(warm)} / ${num(k)} = ${num((v * cold) / warm / k)} m/s`] },
      ...(k === 1 ? [] : [{ value: (v * cold) / warm, why: "You only counted the change in density. The opening is smaller too.", mistake: "one-part-only", work: [`${v} × ${num(cold)} / ${num(warm)} = ${num((v * cold) / warm)} m/s`] }]),
    ],
    typed: { unit: "m/s", hint: "The volume doesn't stay the same here, because the air expands. But no kilogram gets lost. What is ρ × area × speed?" },
    solution: ["The air expands as it gets hot, so its volume isn't conserved, but its mass is. In a steady flow, as many kilograms leave each second as come in.", `So ρ × area × speed is the same at both ends.`, `The density falls from ${num(cold)} to ${num(warm)}, by a factor of ${num(cold / warm, 4)}. That alone takes ${num(cold / warm, 4)} times the speed.`, ...(k === 1 ? [] : [`The opening is ${num(k)} times smaller, and that takes ${num(k)} times the speed.`]), `${v} × ${num(cold / warm, 4)}${k === 1 ? "" : ` × ${num(k)}`} = ${num(out)} m/s.`],
    sense: "This is the full law, ∇ · (ρ v) = 0 for a steady flow. You can only leave ρ out when it's the same everywhere.",
    proof: () => { const kg = cold * v; let u = 0; while (warm * (1 / k) * u < kg) u += 0.0005; return u; },
  };
}

function ridingAlong(r: Random, level: Level): Made | null {
  if (level === 1) {
    const [thing, where, speeds, slopes] = r.pick([["A leaf", "drifts down a river that gets narrower", [0.4, 0.5, 0.6, 0.8, 1], [0.05, 0.1, 0.2]], ["A drop of water", "runs through a narrowing pipe", [1, 1.5, 2, 3], [2, 4, 5, 10]], ["A drop", "rushes through the nozzle of a fire hose", [6, 8, 10, 12], [50, 80, 100]], ["A puff of smoke", "flows into the narrow part of a wind tunnel", [10, 15, 20, 30], [2, 3, 4, 5]], ["A drop of oil", "is drawn into a thin pipe", [0.2, 0.3, 0.5], [0.5, 1, 2]]] as const);
    const v = r.pick(speeds), s = r.pick(slopes), a = v * s;
    if (Math.abs(v - 1) < 0.01 || Math.abs(s - 1) < 0.01) return null;
    // So short that the drop gets faster by a hundredth at most. Only then may one count with the speed it has now.
    const [tiny, called] = s >= 50 ? [0.0001, "ten-thousandth"] : s >= 2 ? [0.001, "thousandth"] : s >= 0.5 ? [0.01, "hundredth"] : [0.05, "twentieth"];
    if (r.chance(0.6)) return {
      question: `${thing} ${where}. At each place the flow never changes. Right now the speed is ${num(v)} m/s, and it's higher by ${num(s)} m/s for each meter farther along. What's the acceleration?`,
      right: { value: a, why: `In a short time Δt it moves ${num(v)} Δt farther, and the flow there is faster by ${num(s)} × ${num(v)} Δt. So it gains ${num(s)} × ${num(v)} = ${num(a)} m/s each second.` },
      wrong: [
        { value: 0, why: "Nothing changes at a fixed place. But it doesn't stay at a fixed place, because the flow carries it to where it's faster.", mistake: "same-picture", work: ["The flow never changes, so the acceleration is 0"] },
        { value: s, why: "That's how much faster the flow is one meter farther along. How soon it gets there depends on its speed.", mistake: "stopped-early", work: [`${num(s)} m/s for each meter`] },
        { value: v / s, why: "You divided. But the faster something moves, the sooner it gets to the faster places, so you have to multiply by the speed.", mistake: "formula-slipped", work: [`${num(v)} / ${num(s)} = ${num(v / s)}`] },
        { value: v + s, why: "That's the speed one meter farther along. The question asks how quickly the speed grows with time.", mistake: "stopped-early", work: [`${num(v)} + ${num(s)} = ${num(v + s)} m/s`] },
      ],
      typed: { unit: "m/s²", hint: `How far does it get in a ${called} of a second? And how much faster is the flow there?` },
      solution: [`Go along with it for a ${called} of a second. That's so short that its speed hardly changes.`, `It moves ${num(v)} × ${small(tiny)} = ${small(v * tiny)} m farther.`, `There the flow is faster by ${num(s)} × ${small(v * tiny)} = ${small(a * tiny)} m/s.`, `It gained that in ${small(tiny)} s. At this rate a whole second would bring ${num(1 / tiny)} times as much, ${num(a)} m/s, so the acceleration is ${num(a)} m/s².`],
      sense: `The units work out, since m/s times (m/s per meter) gives m/s². ${a > 30 ? `That's ${num(a / 10, 2)} times the pull of gravity, in a flow that looks the same at every moment.` : "So a steady flow can be full of acceleration."}`,
      proof: () => ride((x) => v + s * x),
    };
    const t = r.pick([0.0001, 0.0002, 0.0005, 0.001, 0.002, 0.005, 0.01, 0.02, 0.05, 0.1, 0.2].filter((x) => s * x <= 0.015 && s * x >= 0.002)), gain = a * t;
    return {
      question: `${thing} ${where}. The flow at each place never changes. The speed here is ${num(v)} m/s, and it's higher by ${num(s)} m/s for each meter farther along. By about how many m/s does it speed up in the next ${small(t)} s?`,
      right: { value: gain, why: `In ${small(t)} s it moves ${num(v)} × ${small(t)} = ${small(v * t)} m farther, and the flow there is faster by ${num(s)} × ${small(v * t)} = ${small(gain)} m/s.` },
      wrong: [
        { value: 0, why: "At a fixed place nothing changes. But in this time it moves to a place where the flow is faster.", mistake: "same-picture", work: ["The flow never changes, so it gains 0 m/s"] },
        { value: s * t, why: `You multiplied the ${num(s)} m/s by the time. But that's how much it gains per meter, not per second.`, mistake: "formula-slipped", work: [`${num(s)} × ${small(t)} = ${small(s * t)} m/s`] },
        { value: v * t, why: "That's how far it moves, in meters. Now ask how much faster the flow is there.", mistake: "stopped-early", work: [`${num(v)} × ${small(t)} = ${small(v * t)} m`] },
      ],
      typed: { unit: "m/s", hint: "First, how far does it get in this time? Then, how much faster is the flow there?" },
      solution: [`The time is so short that its speed hardly changes, so it moves ${num(v)} × ${small(t)} = ${small(v * t)} m farther.`, `The flow gets faster by ${num(s)} m/s per meter. Over ${small(v * t)} m that's ${num(s)} × ${small(v * t)} = ${small(gain)} m/s.`, `So it has gained ${small(gain)} m/s, even though the flow hasn't changed anywhere.`],
      sense: `Divide by the time: ${small(gain)} / ${small(t)} = ${num(a)} m/s², which is speed × slope.`,
      // It really drifts, and on the way it already gets a little faster.
      proof: () => { let x = 0; for (let i = 0; i < 4000; i++) x += (v + s * x) * (t / 4000); return s * x; },
    };
  }
  if (level === 2) {
    const kind = r.int(0, 2);
    if (kind === 0) {
      const [what, v1, v2, L] = r.pick([["A nozzle", r.pick([2, 3, 4]), r.pick([10, 12, 15, 20]), r.pick([0.1, 0.2, 0.25])], ["A narrowing stretch of a river", r.pick([0.4, 0.5, 0.8]), r.pick([1.2, 1.5, 2]), r.pick([10, 20, 40])], ["The entrance of a wind tunnel", r.pick([5, 6, 8]), r.pick([20, 30, 40]), r.pick([2, 4, 5])]] as const);
      const where = r.pick(["beginning", "middle", "end"] as const), v = where === "beginning" ? v1 : where === "end" ? v2 : (v1 + v2) / 2, s = (v2 - v1) / L, a = v * s, water = what.includes("wind") ? "air" : "water", at = `${where === "middle" ? "in" : "at"} the ${where}`;
      return {
        question: `${what} is ${num(L)} m long. In it the ${water} speeds up from ${num(v1)} to ${num(v2)} m/s, by the same amount in each meter. The flow doesn't change with time. What's the acceleration of the ${water} ${at}?`,
        right: { value: a, why: `The speed grows by (${num(v2)} − ${num(v1)}) / ${num(L)} = ${num(s)} m/s per meter. ${capital(at)} the ${water} moves at ${num(v)} m/s, so the acceleration is ${num(v)} × ${num(s)} = ${num(a)} m/s².` },
        wrong: [
          { value: 0, why: `The picture doesn't change with time, but each bit of ${water} goes from slow to fast.`, mistake: "same-picture", work: ["The flow is steady, so the acceleration is 0"] },
          { value: s, why: "That's the slope, how much the speed grows per meter. Multiply it by the speed to get the growth per second.", mistake: "stopped-early", work: [`(${num(v2)} − ${num(v1)}) / ${num(L)} = ${num(s)}`] },
          { value: (v2 / L) * v, why: `You divided the final speed by the length. But the ${water} didn't start from rest, so only the difference counts.`, mistake: "one-part-only", work: [`${num(v2)} / ${num(L)} = ${num(v2 / L)}`, `${num(v)} × ${num(v2 / L)} = ${num((v2 / L) * v)}`] },
          { value: (where === "end" ? v1 : v2) * s, why: `You used the speed at the ${where === "end" ? "beginning" : "end"}. ${capital(at)} it's ${num(v)} m/s.`, mistake: "formula-slipped", work: [`${num(where === "end" ? v1 : v2)} × ${num(s)} = ${num((where === "end" ? v1 : v2) * s)}`] },
        ],
        typed: { unit: "m/s²", hint: "How much does the speed grow per meter? And how many meters does the flow cover per second at this place?" },
        solution: [`First the slope. The speed grows by ${num(v2)} − ${num(v1)} = ${num(v2 - v1)} m/s over ${num(L)} m, which is ${num(s)} m/s per meter.`, `${capital(at)} the ${water} moves at ${num(v)} m/s${where === "middle" ? ", halfway between the two" : ""}.`, `At that speed it would cover ${num(v)} m in a second, and each meter brings ${num(s)} m/s.`, `The acceleration is ${num(v)} × ${num(s)} = ${num(a)} m/s².`],
        sense: a > 40 ? `That's about ${num(a / 10, 2)} times the pull of gravity. It takes a big difference in pressure to do that.` : "The slope is the same all the way along, so the acceleration is largest at the end, where the speed is highest.",
        proof: () => ride((x) => v1 + s * (x + (where === "beginning" ? 0 : where === "end" ? L : L / 2))),
      };
    }
    if (kind === 1) {
      const w = r.pick([2, 3, 4, 5, 6, 8]), R = r.pick([5, 10, 15, 20, 25, 30, 40]), a = (w * w * R) / 100, thing = r.pick(["bucket", "round tank", "bowl", "drum"]);
      return {
        question: `Water in a ${thing} turns steadily as one solid block, at ${w} radians per second. At each place the velocity is always the same. What's the acceleration of the water ${R} cm from the middle?`,
        right: { value: a, why: `The speed there is ${w} × ${num(R / 100)} = ${num((w * R) / 100)} m/s. A drop going around in a circle has the acceleration v²/r = ${num(a)} m/s², toward the middle.` },
        wrong: [
          { value: 0, why: "Each place keeps its velocity, but a drop goes from place to place, and its direction keeps changing.", mistake: "same-picture", work: ["Nothing changes, so the acceleration is 0"] },
          { value: (w * R) / 100, why: "That's the speed there. The question asks how quickly the velocity changes.", mistake: "stopped-early", work: [`${w} × ${num(R / 100)} = ${num((w * R) / 100)} m/s`] },
          { value: (2 * w * w * R) / 100, why: "You only used the size of Ω × v. The other piece, ½ ∇(v²), points outward and cancels half of it.", mistake: "one-part-only", work: [`2 × ${w}² × ${num(R / 100)} = ${num((2 * w * w * R) / 100)}`] },
          { value: w * w * R, why: "The distance has to be in meters.", mistake: "formula-slipped", work: [`${w}² × ${R} = ${num(w * w * R)}`] },
        ],
        typed: { unit: "m/s²", hint: "Follow one drop. It goes around in a circle at a steady speed, so what's its acceleration?" },
        solution: ["Nothing changes at a fixed place, so follow one drop instead. It goes around in a circle.", `Its speed is ω r = ${w} × ${num(R / 100)} = ${num((w * R) / 100)} m/s, and that stays the same. But its direction keeps changing.`, `On a circle the acceleration is v²/r, or ω² r: ${w}² × ${num(R / 100)} = ${num(a)} m/s².`, "It points toward the middle, and all of it comes from the term (v · ∇) v."],
        sense: "It takes pressure to push the water inward like that, which is why the water stands higher at the wall than in the middle.",
        proof: () => { const rr = R / 100, dt = 1e-4, turn = w * dt; return Math.hypot(rr * w * (Math.cos(turn) - 1), rr * w * Math.sin(turn)) / dt; },
      };
    }
    const vx = r.pick([2, 3, 4, 5]), vy = r.pick([1, 2, 3, 4, 5]), sx = r.pick([1, 2, 3, 4, 0.5, 1.5]), sy = r.pick([1, 2, 3, 0.5, 1.5, 2.5]), minus = r.chance(0.4), one = vx * sx, two = vy * sy * (minus ? -1 : 1), a = one + two;
    if (Math.abs(a) < 0.4 || vx === vy) return null;
    return {
      question: `In a steady flow, a drop has vx = ${vx} m/s and vy = ${vy} m/s. For each meter along x, vx grows by ${num(sx)} m/s. For each meter along y, vx ${minus ? "falls" : "grows"} by ${num(sy)} m/s. How quickly does vx change for the drop?`,
      right: { value: a, why: `Along x it gains ${vx} × ${num(sx)} = ${num(one)}, and along y ${vy} × ${minus ? `(−${num(sy)})` : num(sy)} = ${num(two)}. Together that's ${num(a)} m/s².` },
      wrong: [
        { value: one, why: "That's only the part from moving along x. The drop also moves along y, and vx changes that way too.", mistake: "one-part-only", work: [`${vx} × ${num(sx)} = ${num(one)}`] },
        ...(minus ? [{ value: one - two, why: "Along y, vx falls, so this part has to be subtracted.", mistake: "lost-direction", work: [`${num(one)} + ${num(-two)} = ${num(one - two)}`] }] : []),
        { value: 0, why: "Nothing changes at a fixed place. But the drop gets carried to places where vx is different.", mistake: "same-picture", work: ["The flow is steady, so nothing changes"] },
        { value: vx * (minus ? -sy : sy) + vy * sx, why: "The slopes are swapped. The slope along x goes with vx, because vx is what carries the drop along x.", mistake: "formula-slipped", work: [`${vx} × ${minus ? `(−${num(sy)})` : num(sy)} + ${vy} × ${num(sx)} = ${num(vx * (minus ? -sy : sy) + vy * sx)}`] },
        { value: sx + (minus ? -sy : sy), why: "You added the slopes. Each one has to be multiplied by the drop's speed in that direction.", mistake: "stopped-early", work: [`${num(sx)} ${minus ? "−" : "+"} ${num(sy)} = ${num(sx + (minus ? -sy : sy))}`] },
      ],
      typed: { unit: "m/s²", hint: "In a short time the drop moves a little along x and a little along y. What does each of those do to vx?" },
      solution: [`In a second the drop would move ${vx} m along x and ${vy} m along y, and in a shorter time it does a fraction of both.`, `Moving along x changes vx by ${vx} × ${num(sx)} = ${num(one)} m/s each second.`, `Moving along y changes vx by ${vy} × ${minus ? `(−${num(sy)})` : num(sy)} = ${num(two)}.`, `Together vx ∂vx/∂x + vy ∂vx/∂y = ${num(a)} m/s².`],
      sense: "That's the x part of (v · ∇) v written out. In each direction it's speed times slope.",
      proof: () => { const dt = 1e-6, f = (x: number, y: number) => vx + sx * x + (minus ? -sy : sy) * y; return (f(vx * dt, vy * dt) - f(0, 0)) / dt; },
    };
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const v = r.pick([2, 3, 4, 5, 6]), s = r.pick([1.5, 2, 2.5, 3, 4]), up = r.chance(0.5), d = r.pick([1, 2, 3, 4, 5, 6]) * (up ? 1 : -1), a = v * s + d, who = r.pick(PEOPLE);
    if (Math.abs(a) < 0.3 || Math.abs(Math.abs(d) - v * s) < 0.5) return null;
    return {
      question: `${who} slowly ${up ? "opens" : "closes"} a valve. A gauge fixed in a narrowing pipe shows ${v} m/s, ${up ? "rising" : "falling"} by ${Math.abs(d)} m/s every second. At any moment the water is faster by ${num(s)} m/s for each meter farther along. What's the acceleration of a drop that's passing the gauge right now?${up ? "" : " Make it negative if the drop slows down."}`,
      right: { value: a, why: `The drop gets both: ${num(d)} because the flow changes here, and ${v} × ${num(s)} = ${num(v * s)} because it's carried to faster places. Together that's ${num(a)} m/s².` },
      wrong: [
        { value: d, why: "That's what the gauge sees at its fixed place, ∂v/∂t. But the drop moves on to where the water is faster.", mistake: "same-picture", work: [`The gauge shows ${num(d)} m/s²`] },
        { value: v * s, why: "That would be right if the flow didn't change with time. But the valve is moving.", mistake: "one-part-only", work: [`${v} × ${num(s)} = ${num(v * s)}`] },
        { value: v * s - d, why: `The flow here is ${up ? "rising, so its part has to be added" : "falling, so its part has to be subtracted"}.`, mistake: "lost-direction", work: [`${num(v * s)} ${up ? "−" : "+"} ${Math.abs(d)} = ${num(v * s - d)}`] },
        { value: s + d, why: "The slope has to be multiplied by the speed before you can add it. The units show you that.", mistake: "formula-slipped", work: [`${num(s)} ${up ? "+" : "−"} ${Math.abs(d)} = ${num(s + d)}`] },
      ],
      typed: { unit: "m/s²", hint: "Two things change the speed of the drop: the flow at this place changes with time, and the drop moves to a different place." },
      solution: ["The velocity of the drop changes for two reasons, and they add up.", `First, the flow at this place is changing: ∂v/∂t = ${num(d)} m/s².`, `Second, the drop gets carried to where the water is faster: v × slope = ${v} × ${num(s)} = ${num(v * s)} m/s².`, `Together ${num(d)} + ${num(v * s)} = ${num(a)} m/s².`],
      sense: a < 0 ? "The drop slows down even though it's moving into a narrower pipe, because the valve has the bigger effect." : up ? "Both work in the same direction, so together they give more than either one alone." : "The gauge reading keeps falling, and yet the drop speeds up.",
      proof: () => ride((x, t) => v + d * t + (s + 0.1 * t) * x),
    };
  }
  if (kind === 1) {
    const [liquid, rho] = r.pick([["water", 1000], ["oil", 900], ["gasoline", 750]] as const), v = r.pick([1, 2, 3, 4, 5, 6]), s = r.pick([2, 3, 4, 5, 8, 10]), a = v * s, p = (rho * a) / 1000;
    if (v === 1) return null;
    return {
      question: `${capital(liquid)} with ${num(rho)} kg/m³ flows steadily through a level pipe that gets narrower. At one place it moves at ${v} m/s, and the speed grows by ${s} m/s per meter. By how many kilopascals per meter does the pressure fall there? Leave out friction.`,
      right: { value: p, why: `The acceleration is ${v} × ${s} = ${a} m/s². Each cubic meter needs ${num(rho)} × ${a} = ${num(rho * a)} N, and that's the slope of the pressure, ${num(p)} kPa per meter.` },
      wrong: [
        { value: (0.5 * rho * s * s) / 1000, why: `You put the ${s} m/s into ½ ρ v². But that's a difference in speed, and ½ ρ v² has to be worked out at each end and then subtracted.`, mistake: "square-last", work: [`½ × ${num(rho)} × ${s}² = ${num(0.5 * rho * s * s)} Pa = ${num((0.5 * rho * s * s) / 1000)} kPa`] },
        { value: a, why: "That's the acceleration in m/s². The force on each cubic meter is its mass times that.", mistake: "stopped-early", work: [`${v} × ${s} = ${a}`] },
        { value: (rho * s) / 1000, why: "You used the slope of the speed as the acceleration. Multiply it by the speed first.", mistake: "one-part-only", work: [`${num(rho)} × ${s} = ${num(rho * s)} Pa = ${num((rho * s) / 1000)} kPa`] },
        { value: rho * a, why: "That's in pascals per meter. The question wants kilopascals.", mistake: "stopped-early", work: [`${num(rho)} × ${a} = ${num(rho * a)} Pa`] },
        { value: 0, why: "The flow is steady, but the liquid moving through it speeds up, so something has to push it.", mistake: "same-picture", work: ["Steady flow, so no push is needed"] },
      ],
      typed: { unit: "kPa", hint: "First find the acceleration of a drop that's carried along. Then use Newton's law for one cubic meter." },
      solution: [`Ride along with the ${liquid}. In a second it would cover ${v} m, and each meter brings ${s} m/s, so a = ${v} × ${s} = ${a} m/s².`, `One cubic meter has a mass of ${num(rho)} kg, so it needs a push of ${num(rho)} × ${a} = ${num(rho * a)} N.`, "In a level pipe only the pressure can provide it. Its push on a cubic meter is how much the pressure falls over one meter.", `So it falls by ${num(rho * a)} Pa per meter, or ${num(p)} kPa.`],
      sense: "The pressure falls in the direction in which the liquid speeds up. This is Bernoulli's rule, one small step at a time.",
      proof: () => { const e = 1e-5, energy = (x: number) => 0.5 * rho * (v + s * x) ** 2; return (energy(e) - energy(0)) / e / 1000; },
    };
  }
  const v = r.pick([1, 2, 3, 4, 5]), share = r.pick([2, 4, 5, 10]), slope = v * share, a = v * slope;
  if (v === 1) return null;
  return {
    question: `Water flows steadily through a funnel-shaped pipe. At one place it moves at ${v} m/s, and there the opening of the pipe shrinks by ${share}% per centimeter. What's the acceleration of the water at this place?`,
    right: { value: a, why: `If the opening shrinks by ${share}%, the speed grows by ${share}%. That's ${num((v * share) / 100)} m/s in a centimeter, or ${slope} m/s in a meter, and ${v} × ${slope} = ${a} m/s².` },
    wrong: [
      { value: slope, why: "That's how much the speed would grow per meter. Multiply by the speed to get the growth per second.", mistake: "stopped-early", work: [`${v} × ${share / 100} / 0.01 = ${slope}`] },
      { value: 0, why: "The flow at each place stays the same. But the water moves into narrower and narrower places.", mistake: "same-picture", work: ["The flow is steady, so nothing speeds up"] },
      { value: (v * v * share) / 100, why: `The ${share}% is for one centimeter, and there are a hundred of those in a meter.`, mistake: "formula-slipped", work: [`${v} × ${num((v * share) / 100)} = ${num((v * v * share) / 100)}`] },
      { value: 2 * a, why: `You let the speed grow by twice ${share}%. That would be right if the width shrank by ${share}%. Here it's the opening itself.`, mistake: "formula-slipped", work: [`2 × ${a} = ${2 * a}`] },
    ],
    typed: { unit: "m/s²", hint: "Area × speed stays the same. So if the area shrinks by a small fraction, what does the speed do?" },
    solution: [`The same amount passes everywhere, so if the opening shrinks by ${share}%, the speed grows by about ${share}%.`, `${share}% of ${v} m/s is ${num((v * share) / 100)} m/s, and that's per centimeter. So the slope of the speed is ${slope} m/s per meter.`, `In a second the water would cover ${v} m, so the acceleration is speed × slope: ${v} × ${slope} = ${a} m/s².`],
    sense: `The speed counts twice here. Make the water go through twice as fast, and the acceleration is four times as big.`,
    proof: () => { const e = 1e-7, faster = v / (1 - share * e), time = e / v; return (faster - v) / time; },
  };
}

/** Vorticity at a distance r in a whirl with speed v(r), from a small loop: out along an arc, in, and back along the other. */
function smallLoop(v: (r: number) => number, r: number, width = 1e-4) {
  const out = r * (1 + width), inner = r * (1 - width);
  return (v(out) * out - v(inner) * inner) / ((out * out - inner * inner) / 2);
}

function turning(r: Random, level: Level): Made | null {
  if (level === 1) {
    if (r.chance(0.6)) {
      const [where, unit, y1, dy, v1, dv] = r.pick([["In a straight river, near the bank,", "m", r.pick([0.5, 1, 1.5, 2]), r.pick([0.5, 1, 2]), r.pick([0.2, 0.3, 0.4]), r.pick([0.2, 0.3, 0.4, 0.5])], ["In a straight channel, near the wall,", "cm", r.pick([5, 10, 15]), r.pick([5, 10, 20]), r.pick([0.1, 0.2, 0.3]), r.pick([0.2, 0.3, 0.4])], ["In the wind close to the ground,", "m", r.pick([1, 2, 3]), r.pick([2, 4, 5]), r.pick([2, 3, 4]), r.pick([1, 2, 3])]] as const);
      const y2 = y1 + dy, v2 = round(v1 + dv, 4), meters = unit === "cm" ? dy / 100 : dy, O = dv / meters, up = where.includes("wind"), all = up ? "air" : "water";
      return {
        question: `${where} the ${all} moves straight ahead everywhere. ${up ? `At a height of ${y1} m` : `${num(y1)} ${unit} from the edge`} its speed is ${num(v1)} m/s, and ${up ? `at ${y2} m` : `${num(y2)} ${unit} from the edge`} it's ${num(v2)} m/s, growing evenly in between. What's the vorticity there?`,
        right: { value: O, why: `Around a loop between the two places, only the two long sides count. The speed differs by ${num(dv)} m/s over ${num(meters)} m, so Ω is ${num(O)} per second.` },
        wrong: [
          { value: 0, why: `The ${all} does go straight ahead. But a paddle wheel gets pushed harder on its fast side than on its slow side, so it turns.`, mistake: "around-means-turning", work: ["Nothing goes around, so Ω = 0"] },
          { value: (v1 + v2) / meters, why: "On one side of the loop you go with the stream, and on the other against it. So you subtract the two sides instead of adding them.", mistake: "lost-direction", work: [`(${num(v2)} + ${num(v1)}) / ${num(meters)} = ${num((v1 + v2) / meters)}`] },
          { value: dv, why: "That's the difference between the two speeds. Divide it by the distance between them.", mistake: "stopped-early", work: [`${num(v2)} − ${num(v1)} = ${num(dv)} m/s`] },
          { value: v2 / (unit === "cm" ? y2 / 100 : y2), why: "You used only one of the two places. What turns the wheel is the difference between its two sides.", mistake: "one-part-only", work: [`${num(v2)} / ${num(unit === "cm" ? y2 / 100 : y2)} = ${num(v2 / (unit === "cm" ? y2 / 100 : y2))}`] },
        ],
        typed: { unit: "per second", hint: "Go around a small loop with two sides along the stream. Which side goes with the stream, and which against it? Then divide by the area." },
        solution: [`Take a loop with two sides along the stream, 1 m long, one at each of the two places. On the short sides the flow crosses your path, so they add nothing.`, `Along the fast side you go with ${num(v2)} m/s, and on the way back against ${num(v1)} m/s, so you get ${num(v2)} − ${num(v1)} = ${num(dv)}.`, `The loop is ${num(meters)} m wide, so its area is ${num(meters)} m². Ω = ${num(dv)} / ${num(meters)} = ${num(O)} per second.`],
        sense: "In a straight flow, the vorticity is the slope of the speed across the stream. A small paddle wheel spins at half that rate.",
        proof: () => { const h = meters / 1000, long = 1, at = (y: number) => v1 + (dv * y) / meters; return (at(meters / 2 + h) * long - at(meters / 2 - h) * long) / (2 * h * long); },
      };
    }
    const w = r.pick([0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10]), thing = r.pick(["bucket", "round tank", "teacup", "drum", "bowl"]), R = r.pick([5, 10, 15, 20, 25]), back = r.chance(0.35);
    return {
      question: back ? `Water in a ${thing} turns as one solid block. Its vorticity is ${num(2 * w)} per second everywhere. At how many radians per second does it turn?` : `Water in a ${thing} turns as one solid block, at ${num(w)} ${w === 1 ? "radian" : "radians"} per second. What's its vorticity ${R} cm from the middle?`,
      right: { value: back ? w : 2 * w, why: back ? `When water turns as one block, Ω is twice ω. So ω = ${num(2 * w)} / 2 = ${num(w)}.` : `When water turns as one block, Ω is twice ω everywhere in it: 2 × ${num(w)} = ${num(2 * w)} per second.` },
      wrong: back
        ? [
          { value: 2 * w, why: "The two aren't the same. Vorticity adds up the turning of two crossed straws, so it's twice the rate of turning.", mistake: "one-part-only", work: [`ω = Ω = ${num(2 * w)}`] },
          { value: 4 * w, why: "The factor of 2 is on the wrong side. Ω is the larger of the two.", mistake: "formula-slipped", work: [`2 × ${num(2 * w)} = ${num(4 * w)}`] },
          { value: w / (2 * Math.PI), why: "That's the number of turns per second. The question asks for radians per second.", mistake: "stopped-early", work: [`${num(w)} / (2 π) = ${num(w / (2 * Math.PI))}`] },
        ]
        : [
          { value: w, why: "That's how fast the block turns. Ω adds up the turning of one straw along the flow and one across it. Both turn at this rate, so Ω is twice as much.", mistake: "one-part-only", work: [`Ω = ω = ${num(w)}`] },
          { value: (2 * w * R) / 100, why: "You multiplied by the distance too. The speed grows with the distance, but the turning on the spot is the same everywhere in the block.", mistake: "formula-slipped", work: [`2 × ${num(w)} × ${num(R / 100)} = ${num((2 * w * R) / 100)}`] },
          { value: (w * R) / 100, why: "That's the speed of the water there, ω r, in m/s.", mistake: "stopped-early", work: [`${num(w)} × ${num(R / 100)} = ${num((w * R) / 100)} m/s`] },
          { value: w / 2, why: "The factor of 2 is on the wrong side. Ω is the larger of the two.", mistake: "formula-slipped", work: [`${num(w)} / 2 = ${num(w / 2)}`] },
        ],
      typed: { unit: "per second", hint: "Go once around a circle of radius r and multiply the speed by the distance. Then divide by its area." },
      solution: ["Go once around a circle of radius r. The speed on it is ω r and the distance is 2 π r, so speed times distance is 2 π ω r².", "Divide by the area π r², and you're left with 2 ω, whatever r is.", back ? `So ω is half of ${num(2 * w)}, which is ${num(w)} ${w === 1 ? "radian" : "radians"} per second.` : `So Ω = 2 × ${num(w)} = ${num(2 * w)} per second.`],
      sense: "The distance from the middle cancels. A paddle wheel spins just as fast at the edge as in the middle.",
      proof: () => (back ? solve((o) => smallLoop((q) => o * q, 0.1) - 2 * w, 0, 100) : smallLoop((q) => w * q, R / 100)),
    };
  }
  if (level === 2) {
    const kind = r.pick(["none", "block", "other", "other", "other"] as const), r1 = r.pick([1, 2, 3, 4, 5]), r2 = r1 + r.pick([1, 2, 3, 4]), v1 = r.pick([2, 3, 4, 5, 6, 8, 10, 12]);
    const v2 = kind === "none" ? (v1 * r1) / r2 : kind === "block" ? (v1 * r2) / r1 : r.pick([2, 3, 4, 5, 6, 7, 8, 9, 10]);
    if (Math.abs(round(v2, 3) - v2) > 1e-9 || v1 === v2) return null;
    const O = (2 * (r2 * v2 - r1 * v1)) / (r2 * r2 - r1 * r1), plain = (v2 - v1) / (r2 - r1), sum = (2 * (r2 * v2 + r1 * v1)) / (r2 * r2 - r1 * r1), loop = r2 * v2 - r1 * v1, half = (r2 * r2 - r1 * r1) / 2;
    if (kind === "other" && Math.abs(O) < 0.15) return null;
    const story = r.pick(["In a small whirl", "In a round basin that somebody stirred", "Around a drain", "In a stirred bowl"]);
    const parts = {
      question: `${story}, the water goes around in circles. ${capital(r1 === 1 ? "one centimeter" : `${r1} cm`)} from the middle it moves at ${num(v1)} cm/s, and ${r2} cm from the middle at ${num(v2)} cm/s, both in the same direction. What's the average vorticity between these two circles? (Plus means turning the same way the water goes around.)`,
      why: `Take a loop with an angle of 1 radian. Outside it's ${num(v2)} × ${r2} = ${num(v2 * r2)}, inside ${num(v1)} × ${r1} = ${num(v1 * r1)} the other way. The difference ${num(loop)}, divided by the area ${num(half)}, is ${num(O)}.`,
      solution: ["Take a loop with an angle of 1 radian: along the outer circle, in, back along the inner circle, and out again. On the two straight sides the water flows across your path, so they add nothing.", `The outer arc is ${r2} cm long: ${num(v2)} × ${r2} = ${num(v2 * r2)}.`, `The inner arc is ${r1} cm long, and there you go against the water: −${num(v1)} × ${r1} = −${num(v1 * r1)}.`, `The area is ½ × (${r2}² − ${r1}²) = ${num(half)} cm².`, `Ω = (${num(v2 * r2)} − ${num(v1 * r1)}) / ${num(half)} = ${num(O)} per second.`],
      sense: Math.abs(O) < 1e-9 ? "Here speed times distance is the same on both circles. That's the 1/r whirl, which carries a paddle wheel around without turning it." : O < 0 ? "It's negative, because the inner side is so fast that it turns a paddle wheel opposite to the whirl." : kind === "block" ? "The speed grows in step with the distance, so the water turns as one block, and Ω is twice its rate of turning." : "A paddle wheel gets carried around, and it also turns on its axle, in the same direction as the whirl.",
    };
    const all = [
      { value: sum, why: "On the inner arc you go against the water, so it counts as negative. You added both.", mistake: "lost-direction", work: [`(${num(v2 * r2)} + ${num(v1 * r1)}) / ${num(half)} = ${num(sum)}`] },
      { value: plain, why: "You only used the slope of the speed. The outer arc is also longer than the inner one, and that counts too.", mistake: "one-part-only", work: [`(${num(v2)} − ${num(v1)}) / (${r2} − ${r1}) = ${num(plain)}`] },
      { value: loop, why: "That's the total from going around the loop. To get Ω, divide it by the area of the loop.", mistake: "stopped-early", work: [`${num(v2 * r2)} − ${num(v1 * r1)} = ${num(loop)}`] },
      { value: v1 / r1 + v2 / r2, why: "You added the rates at which the two circles go around. But going around isn't the same as turning on the spot.", mistake: "around-means-turning", work: [`${num(v1)} / ${r1} + ${num(v2)} / ${r2} = ${num(v1 / r1 + v2 / r2)}`] },
    ];
    const proof = () => { let s = 0; const n = 400, across = (r2 - r1) / n, at = (q: number) => v1 + ((v2 - v1) * (q - r1)) / (r2 - r1); for (let i = 0; i < n; i++) { const q = r1 + (i + 0.5) * across; s += smallLoop(at, q) * q * across; } return Math.abs(O) < 1e-9 ? Math.round(s * 1e6) / 1e6 + 0 : s / half; };
    // Not always in the middle: sometimes only larger wrong ones.
    const above = r.chance(0.6);
    if (Math.abs(O) < 1e-9 || r.chance(0.35)) return {
      question: parts.question, solution: parts.solution, sense: parts.sense, proof,
      right: { text: `${num(Math.abs(O) < 1e-9 ? 0 : O)} per second`, value: Math.abs(O) < 1e-9 ? 0 : O, why: parts.why },
      wrong: r.shuffle(all.filter((w) => (above ? w.value > O + 1e-9 : Math.abs(w.value) > 1e-9))).slice(0, 3).map((w) => ({ ...w, text: `${num(w.value)} per second` })),
    };
    return { question: parts.question, solution: parts.solution, sense: parts.sense, proof, right: { value: O, why: parts.why }, wrong: all, typed: { unit: "per second", hint: "Go around a slice between the two circles, with the water along the outer arc and against it along the inner one. Then divide by the area." } };
  }
  if (r.chance(0.5)) {
    const [what, a, w, far, unit] = r.pick([["a tornado", r.pick([40, 50, 60, 80]), r.pick([0.8, 1, 1.2]), r.pick([2, 2.5, 4, 5]), "m"], ["a whirl in a lake", r.pick([0.2, 0.3, 0.5]), r.pick([2, 3, 4]), r.pick([2, 3, 4, 5]), "m"], ["a small storm", r.pick([200, 300, 500]), r.pick([0.05, 0.08, 0.1]), r.pick([2, 3, 4, 5]), "m"]] as const), R = round(a * far, 4), edge = w * a, v = edge / far, askLoop = r.chance(0.4), G = 2 * Math.PI * a * edge;
    return {
      question: `Take this model of ${what}. Inside a core with a radius of ${num(a)} ${unit}, everything turns as one block at ${num(w)} ${w === 1 ? "radian" : "radians"} per second. Outside the core there's no vorticity. ${askLoop ? `What's the circulation around a circle of radius ${num(R)} m?` : `How fast does the ${what.includes("lake") ? "water" : "air"} move ${num(R)} m from the middle?`}`,
      right: { value: askLoop ? G : v, why: askLoop ? `At the edge of the core the speed is ${num(w)} × ${num(a)} = ${num(edge)} m/s, so the circulation is 2 π × ${num(a)} × ${num(edge)} = ${num(G)} m²/s. Farther out, nothing gets added.` : `At the edge of the core the speed is ${num(w)} × ${num(a)} = ${num(edge)} m/s. Outside, it falls as 1/r, so ${num(far)} times as far out it's ${num(v)} m/s.` },
      wrong: askLoop
        ? [
          { value: 2 * Math.PI * R * w * R, why: "You let everything out there turn with the core. But the block ends at the edge of the core.", mistake: "around-means-turning", work: [`2 π × ${num(R)} × ${num(w * R)} = ${num(2 * Math.PI * R * w * R)}`] },
          { value: 0, why: "It's true that nothing outside the core turns on the spot. But your circle also has the core inside it, and that counts.", mistake: "one-part-only", work: ["Ω = 0 out there, so the circulation is 0"] },
          { value: G / 2, why: "The vorticity in the core is twice its rate of turning. You used ω times the area.", mistake: "formula-slipped", work: [`${num(w)} × π × ${num(a)}² = ${num(G / 2)}`] },
          { value: G / far, why: "The speed does fall by this factor. But the distance around grows by the same factor, so speed times distance stays the same.", mistake: "one-part-only", work: [`${num(G)} / ${num(far)} = ${num(G / far)}`] },
        ]
        : [
          { value: w * R, why: "You let everything out there turn with the core. But the block ends at the edge of the core.", mistake: "around-means-turning", work: [`${num(w)} × ${num(R)} = ${num(w * R)} m/s`] },
          { value: edge, why: "That's the speed at the edge of the core. Farther out it's slower.", mistake: "stopped-early", work: [`${num(w)} × ${num(a)} = ${num(edge)} m/s`] },
          { value: v / far, why: "You let it fall with the square of the distance. In a whirl without vorticity it only falls as 1/r, so twice as far out it's half as fast.", mistake: "formula-slipped", work: [`${num(edge)} / ${num(far)}² = ${num(v / far)} m/s`] },
        ],
      typed: { unit: askLoop ? "m²/s" : "m/s", hint: askLoop ? "Speed times distance around is the same for every circle outside the core. Work it out where you know the speed." : "Outside the core, speed × distance stays the same. Where do you know both?" },
      solution: ["Outside the core there's no vorticity, so a loop out there adds nothing, and speed × distance around is the same for every circle around the core.", `At the edge of the core we know the speed: ω r = ${num(w)} × ${num(a)} = ${num(edge)} m/s.`, askLoop ? `The distance around the core is 2 π × ${num(a)} = ${num(2 * Math.PI * a)} m. So the circulation is ${num(2 * Math.PI * a)} × ${num(edge)} = ${num(G)} m²/s, and it's the same at ${num(R)} m.` : `${num(R)} m is ${num(far)} times as far out. The distance around is ${num(far)} times as long, so the speed is ${num(edge)} / ${num(far)} = ${num(v)} m/s.`],
      sense: askLoop ? "It's also the vorticity of the core, 2 ω, times the area of the core. That's Stokes's theorem." : "The speed is highest at the edge of the core. Farther in and farther out it's lower.",
      proof: () => { const total = area((q) => (q < a ? 2 * w : 0) * 2 * Math.PI * q, 0, R, 20000); return askLoop ? total : total / (2 * Math.PI * R); },
    };
  }
  const [rule, n] = r.pick([["the speed is the same at every distance from the middle", 0], ["the speed grows with the square of the distance from the middle", 2], ["the speed grows as the square root of the distance from the middle", 0.5], ["the speed falls as one over the square root of the distance, so four times as far out it's half as fast", -0.5]] as const), [whirl, v, R] = r.pick([["In a stirred basin", r.pick([0.1, 0.2, 0.3, 0.4, 0.5, 1]), r.pick([0.1, 0.2, 0.25, 0.4, 0.5])], ["In a whirl of dust and wind", r.pick([2, 3, 4, 5, 6, 8, 10]), r.pick([1, 2, 4, 5])], ["In a wide whirl in the sea", r.pick([0.5, 1, 2, 3, 4]), r.pick([5, 10, 20, 50])]] as const), O = ((1 + n) * v) / R, bend = v / R, slope = (n * v) / R;
  return {
    question: `${whirl} ${rule}. ${num(R)} m from the middle it's ${num(v)} m/s. What's the vorticity there?`,
    right: { value: O, why: `The path bends, which turns a straw along it by v/r = ${num(bend)} each second. The slope of the speed turns a straw across it by ${num(slope)}. Together that's ${num(O)}.` },
    wrong: [
      ...(n === 0 ? [{ value: 0, why: "It's true that the speed doesn't change with the distance. But the outer arc of a loop is longer than the inner one, so something is left over.", mistake: "one-part-only", work: ["No slope, so Ω = 0"] }] : [{ value: slope, why: "That's only the slope of the speed. The path also bends, which turns a straw lying along it.", mistake: "one-part-only", work: [`Slope: ${num(n)} × ${num(v)} / ${num(R)} = ${num(slope)}`] }]),
      { value: 2 * bend, why: "Twice v/r is only right if everything turns as one block. Here the speed doesn't grow in step with the distance.", mistake: "around-means-turning", work: [`2 × ${num(v)} / ${num(R)} = ${num(2 * bend)}`] },
      ...(n === 0 ? [{ value: bend / 2, why: "There's no half here. The outer and the inner arc differ by exactly the width of the loop.", mistake: "formula-slipped", work: [`½ × ${num(v)} / ${num(R)} = ${num(bend / 2)}`] }] : [{ value: bend, why: "That's only from the bend of the path. The speed also changes with the distance, which turns the straw lying across.", mistake: "one-part-only", work: [`${num(v)} / ${num(R)} = ${num(bend)}`] }]),
      ...(n > 0 ? [{ value: bend - slope, why: "Both straws turn the same way here, because the water farther out is faster. So you add the two.", mistake: "lost-direction", work: [`${num(bend)} − ${num(slope)} = ${num(bend - slope)}`] }] : n < 0 ? [{ value: bend - slope, why: "The speed falls as you go outward, so this straw turns the other way, and its part has to be subtracted.", mistake: "lost-direction", work: [`${num(bend)} + ${num(-slope)} = ${num(bend - slope)}`] }] : []),
    ],
    typed: { unit: "per second", hint: "Picture a cross of two straws drifting along, one along the flow and one pointing outward. How fast does each one turn?" },
    solution: ["Picture a small cross of two straws drifting along. Ω is the turning of both, added up.", `The straw along the flow follows the bend of the path. It turns by v/r = ${num(v)} / ${num(R)} = ${num(bend)} ${bend === 1 ? "radian" : "radians"} each second.`, `The straw pointing outward turns if its outer end is faster than its inner end, which is the slope of the speed. ${n === 0 ? "Here that's zero." : `One percent farther out the speed is ${n === 2 ? "2 percent" : "half a percent"} ${n < 0 ? "lower" : "higher"}, so the slope is ${num(n)} × v/r = ${num(slope)}.`}`, `Ω = ${num(bend)} ${slope < 0 ? "−" : "+"} ${num(Math.abs(slope))} = ${num(O)} per second.`],
    sense: "In a solid block both straws turn alike and give 2 ω. In the 1/r whirl they turn opposite ways and give zero.",
    proof: () => smallLoop((q) => v * (q / R) ** n, R),
  };
}

const SPEEDS = [[1, 3], [1, 2], [2, 4], [1, 4], [2, 5], [2, 6], [3, 5], [1.5, 3], [0.5, 2], [1, 5], [3, 6], [2, 3], [0.5, 1.5], [1.5, 4.5], [2, 8], [4, 6]] as const;

function bernoulli(r: Random, level: Level): Made | null {
  if (level === 1) {
    const kind = r.int(0, 2);
    if (kind === 0) {
      const [v1, v2] = r.pick(SPEEDS), [liquid, rho] = r.pick([["Water", 1000], ["Water", 1000], ["Oil with 900 kg/m³", 900], ["Milk with 1,030 kg/m³", 1030]] as const), drop = (0.5 * rho * (v2 * v2 - v1 * v1)) / 1000, faster = r.chance(0.7);
      return {
        question: faster ? `${liquid} flows through a level pipe at ${num(v1)} m/s, and at ${num(v2)} m/s where the pipe is narrow. By how many kilopascals is the pressure lower in the narrow part? Leave out friction.` : `${liquid} flows through a level pipe at ${num(v2)} m/s. Then the pipe gets wider, and the speed drops to ${num(v1)} m/s. By how many kilopascals does the pressure rise? Leave out friction.`,
        right: { value: drop, why: `½ × ${num(rho)} × (${num(v2 * v2)} − ${num(v1 * v1)}) = ${num(drop * 1000)} Pa, or ${num(drop)} kPa.` },
        wrong: [
          { value: (0.5 * rho * (v2 - v1) ** 2) / 1000, why: `You squared the difference between the speeds, ${num(v2 - v1)} m/s. Square each speed first, then subtract.`, mistake: "square-last", work: [`½ × ${num(rho)} × ${num(v2 - v1)}² = ${num(0.5 * rho * (v2 - v1) ** 2)} Pa = ${num((0.5 * rho * (v2 - v1) ** 2) / 1000)} kPa`] },
          { value: 2 * drop, why: "The ½ of ½ ρ v² got lost.", mistake: "formula-slipped", work: [`${num(rho)} × (${num(v2 * v2)} − ${num(v1 * v1)}) = ${num(2000 * drop)} Pa = ${num(2 * drop)} kPa`] },
          { value: (0.5 * rho * v2 * v2) / 1000, why: `That would be right if one of the two speeds were zero. But in the wide part it moves at ${num(v1)} m/s.`, mistake: "one-part-only", work: [`½ × ${num(rho)} × ${num(v2)}² = ${num(0.5 * rho * v2 * v2)} Pa = ${num((0.5 * rho * v2 * v2) / 1000)} kPa`] },
          { value: drop * 1000, why: "That's in pascals. The question wants kilopascals.", mistake: "stopped-early", work: [`½ × ${num(rho)} × ${num(v2 * v2 - v1 * v1)} = ${num(drop * 1000)}`] },
        ],
        typed: { unit: "kPa", hint: "Find ½ ρ v² in each place, and then the difference. Divide by 1,000 at the end." },
        solution: ["The pipe is level, so p + ½ ρ v² is the same in both places.", `Fast: ½ × ${num(rho)} × ${num(v2)}² = ${num(0.5 * rho * v2 * v2)} Pa. Slow: ½ × ${num(rho)} × ${num(v1)}² = ${num(0.5 * rho * v1 * v1)} Pa.`, `The pressure makes up the difference, which is ${num(drop * 1000)} Pa, or ${num(drop)} kPa.`],
        sense: `That's the pressure under ${num((drop * 100000) / rho / 10)} cm of the liquid. You could see it in thin upright tubes on the pipe.`,
        // Another way: push one cubic meter along by the drop in pressure, as Newton would.
        proof: () => solve((p) => moving({ vx: v1 }, () => [(p * 1000) / rho, 0], (b) => b.x >= 1, 0.0005).vx - v2, 0.01, 200),
      };
    }
    if (kind === 1) {
      const [what, rho, speeds] = r.pick([["Water flows past a bridge pillar at", 1000, [0.5, 1, 1.5, 2, 3, 4, 5]], ["The wind blows straight at a wall at", 1.2, [10, 15, 20, 25, 30, 40]], ["A car drives through still air at", 1.2, [20, 25, 30, 35, 40, 50]], ["A cyclist rides through still air at", 1.2, [5, 8, 10, 12, 15]], ["A plane flies through air at", 1.2, [50, 60, 70, 80, 100]]] as const), v = r.pick(speeds), p = 0.5 * rho * v * v, where = what.includes("pillar") ? "at the very front of the pillar" : what.includes("wall") ? "in the middle of the wall" : what.includes("car") ? "in the middle of its front" : what.includes("cyclist") ? "on the cyclist's chest" : "at the tip of its nose";
      return {
        question: `${what} ${num(v)} m/s. ${capital(where)} the ${rho > 100 ? "water" : "air"} is brought to rest. By how many pascals is the pressure there higher than far away? Take ${num(rho)} kg/m³.`,
        right: { value: p, why: `All of ½ ρ v² turns into pressure: ½ × ${num(rho)} × ${num(v)}² = ${num(p)} Pa.` },
        wrong: [
          { value: 2 * p, why: "The ½ of ½ ρ v² got lost.", mistake: "formula-slipped", work: [`${num(rho)} × ${num(v)}² = ${num(2 * p)} Pa`] },
          { value: 0.5 * rho * v, why: "The speed has to be squared. Going twice as fast gives four times the pressure.", mistake: "grows-evenly", work: [`½ × ${num(rho)} × ${num(v)} = ${num(0.5 * rho * v)}`] },
          { value: v * v, why: "That's only the square of the speed. The density of the fluid counts too.", mistake: "one-part-only", work: [`${num(v)}² = ${num(v * v)}`] },
        ],
        typed: { unit: "Pa", hint: "Follow the streamline that ends there. The height stays the same, and the speed at the end is zero." },
        solution: ["Follow the streamline that runs right into this spot. The height doesn't change, so p + ½ ρ v² stays the same.", "At the spot itself the speed is zero, so the whole sum is pressure.", `So the pressure is higher by ½ × ${num(rho)} × ${num(v)}² = ${num(p)} Pa.`],
        sense: `On one square meter that's a push of ${num(p)} N, ${p > 9000 ? "more than the weight of a small car" : `like the weight of ${num(p / 10, 2)} kg`}.`,
        proof: () => { const kg = rho, steps = 2000; let p2 = 0, u = v; for (let i = 0; i < steps; i++) { p2 += kg * (u - v / steps / 2) * (v / steps); u -= v / steps; } return p2; },
      };
    }
    const h = r.pick([0.2, 0.45, 0.8, 1.25, 1.8, 2.45, 3.2, 4.05, 5, 7.2, 1, 2, 3, 4, 6]), v = Math.sqrt(2 * g * h), what = r.pick(["A rain barrel has", "A tank has", "A water tower has", "A big bucket has", "A dam has"]), up = r.pick(["the water surface", "the surface of the water"]);
    if ((h > 1.3 && /barrel|bucket/.test(what)) || (h < 1.5 && /tower|dam/.test(what))) return null;
    return {
      question: `${what} a small hole ${num(h)} m below ${up}. How fast does the jet come out? Take g = 10.`,
      right: { value: v, why: `√(2 × 10 × ${num(h)}) = √${num(2 * g * h)} = ${num(v)} m/s, as fast as a stone that has fallen ${num(h)} m.` },
      wrong: [
        { value: 2 * g * h, why: "That's the square of the speed. You still have to take the square root.", mistake: "stopped-early", work: [`2 × 10 × ${num(h)} = ${num(2 * g * h)}`] },
        { value: Math.sqrt(g * h), why: "The 2 got lost. It comes from the ½ of ½ ρ v².", mistake: "formula-slipped", work: [`√(10 × ${num(h)}) = ${num(Math.sqrt(g * h))} m/s`] },
        { value: g * h, why: "The potential energy of each kilogram, g h, turns into ½ v². So double it, and then take the square root.", mistake: "formula-slipped", work: [`10 × ${num(h)} = ${num(g * h)}`] },
      ],
      typed: { unit: "m/s", hint: "The pressure is the same in the jet and at the surface, because both are open to the air. So height turns into speed: ½ v² = g h." },
      solution: ["Follow a streamline from the surface to the jet. The pressure at both ends is that of the air, so it cancels.", `At the surface the water hardly moves, so all the kinetic energy comes from the height: ½ v² = g h.`, `v = √(2 g h) = √(2 × 10 × ${num(h)}) = ${num(v)} m/s.`],
      sense: "The size of the tank doesn't matter, and neither does the size of the hole, as long as it's small.",
      proof: () => moving({ y: h }, () => [0, -g], (b) => b.y <= 0, 0.00005).vy * -1,
    };
  }
  if (level === 2) {
    const kind = r.int(0, 3);
    if (kind === 0) {
      const byWidth = r.chance(0.5), k = byWidth ? r.pick([1.5, 2, 2.5]) : r.pick([2, 3, 4, 5]), v = r.pick([0.5, 0.8, 1, 1.2, 1.5, 2]), f = byWidth ? k * k : k, v2 = v * f, drop = 0.5 * (v2 * v2 - v * v);
      if (v2 > 9) return null;
      const word = byWidth ? `its width gets ${num(k)} times smaller` : `its opening gets ${num(k)} times smaller`;
      return {
        question: `Water flows at ${num(v)} m/s through a level round pipe. Then the pipe narrows, and ${word}. By how many kilopascals does the pressure fall? Leave out friction.`,
        right: { value: drop, why: `The water gets ${num(f)} times as fast, ${num(v2)} m/s, and ½ × 1,000 × (${num(v2 * v2, 4)} − ${num(v * v)}) = ${num(drop * 1000, 4)} Pa, or ${num(drop, 4)} kPa.` },
        wrong: [
          ...(byWidth ? [{ value: 0.5 * ((v * k) ** 2 - v * v), why: `You made the water ${num(k)} times as fast. But the opening goes with the square of the width, so it's ${num(f)} times.`, mistake: "grows-evenly", work: [`${num(v)} × ${num(k)} = ${num(v * k)} m/s`, `½ × 1,000 × (${num((v * k) ** 2)} − ${num(v * v)}) = ${num(500 * ((v * k) ** 2 - v * v))} Pa = ${num(0.5 * ((v * k) ** 2 - v * v))} kPa`] }] : [{ value: 0.5 * ((v * k * k) ** 2 - v * v), why: `You squared the factor ${num(k)}. But it's already the factor for the opening, not for the width.`, mistake: "formula-slipped", work: [`${num(v)} × ${num(k * k)} = ${num(v * k * k)} m/s`, `½ × 1,000 × (${num(v * k * k)}² − ${num(v)}²) = ${num(500 * ((v * k * k) ** 2 - v * v))} Pa = ${num(0.5 * ((v * k * k) ** 2 - v * v))} kPa`] }]),
          { value: 0.5 * (v2 - v) ** 2, why: `You squared the difference between the speeds, ${num(v2 - v)} m/s. Square each speed first.`, mistake: "square-last", work: [`½ × 1,000 × ${num(v2 - v)}² = ${num(500 * (v2 - v) ** 2)} Pa = ${num(0.5 * (v2 - v) ** 2)} kPa`] },
          { value: 0.5 * v2 * v2, why: "You left out that the water was already moving before.", mistake: "one-part-only", work: [`½ × 1,000 × ${num(v2)}² = ${num(500 * v2 * v2)} Pa = ${num(0.5 * v2 * v2)} kPa`] },
          { value: 2 * drop, why: "The ½ of ½ ρ v² got lost.", mistake: "formula-slipped", work: [`1,000 × (${num(v2 * v2, 4)} − ${num(v * v)}) = ${num(drop * 2000, 4)} Pa = ${num(drop * 2, 4)} kPa`] },
        ],
        typed: { unit: "kPa", hint: "Take it in two steps: first how fast the water is in the narrow part, then what that costs in pressure." },
        solution: [byWidth ? `The width is ${num(k)} times smaller, so the opening is ${num(k)}² = ${num(f)} times smaller.` : `The opening is ${num(k)} times smaller, and the same water has to get through.`, `So the water moves ${num(f)} times as fast: ${num(v)} × ${num(f)} = ${num(v2)} m/s.`, "The pipe is level, so the pressure pays for the gain in ½ ρ v².", `½ × 1,000 × (${num(v2)}² − ${num(v)}²) = 500 × ${num(v2 * v2 - v * v, 4)} = ${num(drop * 1000, 4)} Pa, or ${num(drop, 4)} kPa.`],
        sense: `That's about the pressure of ${num(round(drop / 10, 2))} m of water.`,
        proof: () => solve((p) => moving({ vx: v }, () => [p, 0], (b) => b.x >= 1, 0.0005).vx - v2, 0.001, 300),
      };
    }
    if (kind === 1) {
      const p1 = r.pick([200, 250, 300, 350, 400]), h = r.pick([3, 4, 5, 6, 8, 10, 12]), up = r.chance(0.65), v1 = r.pick([1, 1.5, 2]), v2 = v1 * r.pick([2, 3, 4]), lift = up ? -10 * h : 10 * h, motion = -0.5 * (v2 * v2 - v1 * v1), p2 = p1 + lift + motion;
      if (v2 > 8 || p2 < 40) return null;
      return {
        question: `In a pipe ${up ? "in the basement" : "on an upper floor"}, water flows at ${num(v1)} m/s under a pressure of ${p1} kPa. The pipe goes ${up ? "up" : "down"} by ${h} m and gets narrower, so the water moves at ${num(v2)} m/s there. What's the pressure at that place, in kilopascals? Take g = 10 and leave out friction.`,
        right: { value: p2, why: `${up ? "Going up costs" : "Going down gives"} ${10 * h} kPa, and speeding up costs ${num(-motion)} kPa. ${p1} ${up ? "−" : "+"} ${10 * h} − ${num(-motion)} = ${num(p2)} kPa.` },
        wrong: [
          { value: p1 + lift - motion, why: "Speeding up costs pressure, but you added it.", mistake: "squeezed-presses-harder", work: [`${p1} ${up ? "−" : "+"} ${10 * h} + ${num(-motion)} = ${num(p1 + lift - motion)} kPa`] },
          { value: p1 - lift + motion, why: up ? "Going up costs pressure, because the water below has to carry the water above. You added it." : "Going down raises the pressure, because there's more water above. You subtracted it.", mistake: "lost-direction", work: [`${p1} ${up ? "+" : "−"} ${10 * h} − ${num(-motion)} = ${num(p1 - lift + motion)} kPa`] },
          { value: p1 + motion, why: "You left out the height. Each meter of water is worth 10 kPa.", mistake: "one-part-only", work: [`${p1} − ${num(-motion)} = ${num(p1 + motion)} kPa`] },
          { value: p1 + lift, why: "You left out the speed. The water moves faster there, and the pressure has to pay for that.", mistake: "one-part-only", work: [`${p1} ${up ? "−" : "+"} ${10 * h} = ${p1 + lift} kPa`] },
        ].filter((w) => w.value > 0),
        typed: { unit: "kPa", hint: "There are three parts, pressure, speed and height. Work out how much the last two change, and let the pressure pay." },
        solution: ["Along the pipe, p + ½ ρ v² + ρ g h stays the same. So see what the height and the speed do.", `Height: 1,000 × 10 × ${h} = ${num(10000 * h)} Pa. Going ${up ? "up costs" : "down gives"} ${10 * h} kPa of pressure.`, `Speed: ½ × 1,000 × (${num(v2 * v2)} − ${num(v1 * v1)}) = ${num(-motion * 1000)} Pa. Speeding up costs ${num(-motion)} kPa.`, `p = ${p1} ${up ? "−" : "+"} ${10 * h} − ${num(-motion)} = ${num(p2)} kPa.`],
        sense: `${10 * h > -1.5 * motion ? `The ${h} meters matter more than the speed here.` : "Height and speed both matter here."} Height is also why water comes out of the tap more weakly on higher floors.`,
        proof: () => { let left = p1; const steps = 1000; for (let i = 0; i < steps; i++) { left += lift / steps; const a = v1 + ((v2 - v1) * i) / steps, b = v1 + ((v2 - v1) * (i + 1)) / steps; left -= ((a + b) / 2) * (b - a); } return left; },
      };
    }
    if (kind === 2) {
      const v = r.pick([20, 25, 30, 40, 50, 60, 70, 80, 100]), water = r.chance(0.35), rho = water ? 1000 : r.pick([1.2, 1, 0.8]), u = water ? r.pick([1, 1.5, 2, 3, 4, 5, 6, 8]) : v, p = 0.5 * rho * u * u;
      return {
        question: water ? `A thin tube on a boat points straight ahead into the water. At its mouth the pressure is ${num(p / 1000)} kPa higher than in the water around it at the same depth. How fast is the boat going?` : `A thin tube on a plane points straight ahead. At its mouth the pressure is ${num(p, 4)} Pa higher than in the air around it. The density of the air is ${num(rho)} kg/m³. How fast is the plane moving through the air?`,
        right: { value: u, why: `½ ρ v² = ${num(p, 4)} Pa, so v² = 2 × ${num(p, 4)} / ${num(rho)} = ${num(u * u)}, and v = ${num(u)} m/s.` },
        wrong: [
          { value: u * u, why: "That's the square of the speed. You still have to take the square root.", mistake: "stopped-early", work: [`2 × ${num(p, 4)} / ${num(rho)} = ${num(u * u)}`] },
          { value: u / Math.SQRT2, why: "The 2 got lost. It comes from the ½ of ½ ρ v².", mistake: "formula-slipped", work: [`√(${num(p, 4)} / ${num(rho)}) = ${num(u / Math.SQRT2)} m/s`] },
          { value: p / (0.5 * rho * 10), why: "Nothing is falling here, so there's no g in it. The pressure comes from ½ ρ v².", mistake: "formula-slipped", work: [`2 × ${num(p, 4)} / (${num(rho)} × 10) = ${num(p / (0.5 * rho * 10))}`] },
        ],
        typed: { unit: "m/s", hint: "The fluid comes to rest at the mouth of the tube, so the extra pressure is ½ ρ v²." },
        solution: [`Seen from the ${water ? "boat" : "plane"}, the ${water ? "water" : "air"} flows toward it and comes to rest at the mouth of the tube.`, "There, ½ ρ v² has turned into pressure.", `So v² = 2 × ${num(p, 4)} / ${num(rho)} = ${num(u * u)}.`, `The square root is ${num(u)} m/s.`],
        sense: `That's ${num(u * 3.6)} km/h. ${water ? "Some boats really measure their speed this way." : "This is how pilots get their airspeed."}`,
        proof: () => solve((s) => { let sum = 0; for (let i = 0; i < 500; i++) sum += rho * s * ((i + 0.5) / 500) * (s / 500); return sum - p; }, 0, 500),
      };
    }
    const H = r.pick([1, 1.2, 1.25, 1.5, 1.8, 2, 2.5, 3, 5]), d = round(H * r.pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.6, 0.7, 0.75, 0.8, 0.9]), 3), x = 2 * Math.sqrt(d * (H - d));
    return {
      question: `A tank stands on the ground, filled with water ${num(H)} m high. A small hole in its side is ${num(d)} m below the surface. How far from the tank does the jet hit the ground? Take g = 10.`,
      right: { value: x, why: `The jet leaves at √(2 × 10 × ${num(d)}) = ${num(Math.sqrt(20 * d))} m/s and falls ${num(H - d)} m in ${num(Math.sqrt((H - d) / 5))} s, so it gets ${num(x)} m away.` },
      wrong: [
        { value: Math.sqrt(20 * d) * Math.sqrt(H / 5), why: `You let the jet fall ${num(H)} m, from the surface. But it starts at the hole, which is ${num(H - d)} m above the ground.`, mistake: "wrong-distance", work: [`√(2 × ${num(H)} / 10) = ${num(Math.sqrt(H / 5))} s`, `${num(Math.sqrt(20 * d))} × ${num(Math.sqrt(H / 5))} = ${num(Math.sqrt(20 * d) * Math.sqrt(H / 5))} m`] },
        { value: Math.sqrt(d * (H - d)), why: "A factor of 2 got lost. It comes from the two roots, √(2 g d) and √(2 (H − d) / g).", mistake: "formula-slipped", work: [`√(${num(d)} × ${num(H - d)}) = ${num(Math.sqrt(d * (H - d)))} m`] },
        { value: Math.sqrt(20 * d), why: "That's the speed of the jet in m/s. Now ask how long it's in the air.", mistake: "stopped-early", work: [`√(2 × 10 × ${num(d)}) = ${num(Math.sqrt(20 * d))}`] },
        { value: 4 * d * (H - d), why: "That's the square of the distance. You still have to take the square root.", mistake: "stopped-early", work: [`4 × ${num(d)} × ${num(H - d)} = ${num(4 * d * (H - d))}`] },
      ],
      typed: { unit: "m", hint: "How fast does the jet leave the hole, and how long does it take to fall from there to the ground?" },
      solution: [`Height turns into speed, so the jet leaves at √(2 × 10 × ${num(d)}) = ${num(Math.sqrt(20 * d))} m/s, straight out to the side.`, `The hole is ${num(H)} − ${num(d)} = ${num(H - d)} m above the ground.`, `Falling that far takes √(2 × ${num(H - d)} / 10) = ${num(Math.sqrt((H - d) / 5))} s.`, `Distance = speed × time. When you multiply the two roots, the 10 cancels, and you're left with 2 × √(${num(d)} × ${num(H - d)}) = ${num(x)} m.`],
      sense: `The farthest a jet can get here is ${num(H)} m, from a hole halfway down. A hole ${num(d)} m above the ground would send its jet to the same spot.`,
      proof: () => moving({ y: H - d, vx: moving({ y: d }, () => [0, -g], (b) => b.y <= 0, 0.0002).vy * -1 }, () => [0, -g], (b) => b.y <= 0, 0.0002).x,
    };
  }
  const kind = r.int(0, 3);
  if (kind === 0) {
    const k = r.pick([2, 3, 4, 5]), v = r.pick([0.5, 0.6, 0.8, 1, 1.2, 1.5, 2]), cm = 5 * (k * k - 1) * v * v, wide = r.chance(0.4) && (k === 4);
    if (cm > 260 || cm < 3 || Math.abs(round(cm, 4) - cm) > 1e-9) return null;
    return {
      question: `A level water pipe narrows to ${wide ? "half its width" : `1/${k} of its opening`}. A thin open tube stands upright on the wide part and another one on the narrow part, where the water stands ${num(cm)} cm lower. How fast does the water move in the wide part? Take g = 10.`,
      right: { value: v, why: `The ${num(cm)} cm mean a drop of ${num(cm * 100)} Pa. That equals ½ ρ (${k}² − 1) v² = ${num(500 * (k * k - 1))} v², so v² = ${num(v * v)} and v = ${num(v)} m/s.` },
      wrong: [
        { value: Math.sqrt((cm * 100) / 500), why: "You left out that the water is moving in the wide part too. You need the difference between two squares.", mistake: "one-part-only", work: [`v² = ${num(cm * 100)} / 500 = ${num(cm / 5)}`, `v = ${num(Math.sqrt(cm / 5))} m/s`] },
        { value: k * v, why: "That's the speed in the narrow part. The question asks about the wide part.", mistake: "stopped-early", work: [`${k} × ${num(v)} = ${num(k * v)} m/s`] },
        { value: Math.sqrt((cm * 100) / 500) / (k - 1), why: `You squared the difference between the speeds, ${k} v − v. Square each speed first: ${k * k} v² − v².`, mistake: "square-last", work: [`${num(cm * 100)} = 500 × ${(k - 1) ** 2} × v²`, `v = ${num(Math.sqrt((cm * 100) / 500) / (k - 1))} m/s`] },
        { value: v * v, why: "That's the square of the speed. You still have to take the square root.", mistake: "stopped-early", work: [`${num(cm * 100)} / ${num(500 * (k * k - 1))} = ${num(v * v)}`] },
        { value: v * Math.SQRT1_2, why: "The ½ of ½ ρ v² got lost.", mistake: "formula-slipped", work: [`v² = ${num(cm * 100)} / ${num(1000 * (k * k - 1))} = ${num((v * v) / 2)}`] },
      ].slice(0, 4),
      typed: { unit: "m/s", hint: "Call the speed in the wide part v. What is it in the narrow part? And how big is the drop in pascals?" },
      solution: [`${num(cm)} cm of water have a pressure of 1,000 × 10 × ${num(cm / 100)} = ${num(cm * 100)} Pa, so that's how much the pressure drops.`, `Call the speed in the wide part v. ${wide ? "Half the width is a quarter of the opening, so" : "The opening is"} ${wide ? "" : `${k} times smaller, so `}in the narrow part it's ${k} v.`, `Bernoulli: ${num(cm * 100)} = ½ × 1,000 × (${k * k} v² − v²) = ${num(500 * (k * k - 1))} v².`, `v² = ${num(cm * 100)} / ${num(500 * (k * k - 1))} = ${num(v * v)}, and the square root is ${num(v)} m/s.`],
      sense: "A flow meter like this has no moving parts that could wear out, so engineers use it a lot.",
      proof: () => solve((s) => moving({ vx: s }, () => [(cm * 100) / 1000, 0], (b) => b.x >= 1, 0.0005).vx - k * s, 0.05, 20),
    };
  }
  if (kind === 1) {
    const h = r.pick([0.5, 1, 1.5, 2, 3, 4, 5]), extra = r.pick([20, 30, 50, 80, 100, 150, 200, 300]), v = Math.sqrt(20 * h + 2 * extra);
    return {
      question: `A closed tank is partly filled with water. The air above the water has ${extra} kPa more pressure than the air outside. There's a small hole ${num(h)} m below the surface. How fast does the water shoot out? Take g = 10.`,
      right: { value: v, why: `Pressure and height drive the jet together: ½ ρ v² = ${num(extra * 1000)} + ${num(10000 * h)} Pa. So v² = ${num(v * v)}, and v = ${num(v)} m/s.` },
      wrong: [
        { value: Math.sqrt(20 * h), why: "That's the jet from an open tank. Here the air above the water pushes too.", mistake: "one-part-only", work: [`√(2 × 10 × ${num(h)}) = ${num(Math.sqrt(20 * h))} m/s`] },
        { value: Math.sqrt(2 * extra), why: "You left out the height of the water above the hole.", mistake: "one-part-only", work: [`√(2 × ${num(extra * 1000)} / 1,000) = ${num(Math.sqrt(2 * extra))} m/s`] },
        { value: Math.sqrt(20 * h) + Math.sqrt(2 * extra), why: "You added two speeds. It's the energies that add up, so add them before you take the square root.", mistake: "square-last", work: [`${num(Math.sqrt(20 * h))} + ${num(Math.sqrt(2 * extra))} = ${num(Math.sqrt(20 * h) + Math.sqrt(2 * extra))} m/s`] },
        { value: v * v, why: "That's the square of the speed. You still have to take the square root.", mistake: "stopped-early", work: [`2 × ${extra} + 20 × ${num(h)} = ${num(v * v)}`] },
      ],
      typed: { unit: "m/s", hint: "Write down Bernoulli's sum for the surface in the tank and for the jet. This time the two pressures aren't the same." },
      solution: [`At the surface, the pressure is ${extra} kPa above the pressure outside, the speed is almost zero, and the height is ${num(h)} m above the hole.`, "In the jet, the pressure is that of the air outside, the height is 0, and the speed is v.", `½ × 1,000 × v² = ${num(extra * 1000)} + 1,000 × 10 × ${num(h)} = ${num(extra * 1000 + 10000 * h)} Pa.`, `v² = ${num(v * v)}, so v = ${num(v)} m/s.`],
      sense: `The extra pressure works like ${extra / 10} m more of water on top. That's how a garden sprayer works.`,
      proof: () => moving({ y: h + extra / 10 }, () => [0, -g], (b) => b.y <= 0, 0.0001).vy * -1,
    };
  }
  if (kind === 2) {
    const [thing, rho, V] = r.pick([["a bridge pier", 1000, r.pick([1, 1.5, 2, 2.5, 3, 4])], ["a round chimney", 1.2, r.pick([10, 15, 20, 25, 30])], ["a round tower", 1.2, r.pick([10, 15, 20, 25, 30])], ["an upright pipe", 1000, r.pick([0.5, 1, 2, 3])]] as const), p = 1.5 * rho * V * V, front = r.chance(0.35), out = front ? 2 * rho * V * V : p, flow = rho > 100 ? "water" : "wind";
    return {
      question: `The ${flow} flows at ${num(V)} m/s past ${thing}. Treat it as frictionless and without vorticity, with ${num(rho)} kg/m³. By how many pascals is the pressure at the side of ${thing.replace(/^an? /, "the ")} lower than ${front ? "at its very front" : "in the stream far away"}?`,
      right: { value: out, why: front ? `At the front the speed is zero, and at the side it's 2 × ${num(V)} = ${num(2 * V)} m/s. ½ × ${num(rho)} × ${num(4 * V * V)} = ${num(out)} Pa.` : `At the side the speed is 2 × ${num(V)} = ${num(2 * V)} m/s. ½ × ${num(rho)} × (${num(4 * V * V)} − ${num(V * V)}) = ${num(p)} Pa.` },
      wrong: [
        front ? { value: p, why: "That's the difference between the side and the stream far away. At the front the pressure is even higher.", mistake: "stopped-early", work: [`½ × ${num(rho)} × (${num(4 * V * V)} − ${num(V * V)}) = ${num(p)} Pa`] } : { value: 2 * rho * V * V, why: "You left out that the stream far away is moving too.", mistake: "one-part-only", work: [`½ × ${num(rho)} × ${num(2 * V)}² = ${num(2 * rho * V * V)} Pa`] },
        { value: 0.5 * rho * V * V, why: front ? "That's how much higher the pressure is at the front than far away. At the side it's lower than far away." : `You squared the extra speed, ${num(2 * V)} − ${num(V)}. Square both speeds first.`, mistake: front ? "one-part-only" : "square-last", work: [`½ × ${num(rho)} × ${num(V)}² = ${num(0.5 * rho * V * V)} Pa`] },
        { value: rho * V * V * (front ? 4 : 3), why: "The ½ of ½ ρ v² got lost.", mistake: "formula-slipped", work: [front ? `${num(rho)} × ${num(4 * V * V)} = ${num(4 * rho * V * V)} Pa` : `${num(rho)} × (${num(4 * V * V)} − ${num(V * V)}) = ${num(3 * rho * V * V)} Pa`] },
      ],
      typed: { unit: "Pa", hint: "How fast is dry water at the side of a round post? And how fast is it at the place you're comparing with?" },
      solution: [`At the side of a round post, the flow is twice as fast as the stream: ${num(2 * V)} m/s.`, front ? "At the very front it's at rest." : `Far away it moves at ${num(V)} m/s.`, "The height is the same and there's no vorticity, so p + ½ ρ v² is the same everywhere.", front ? `So the pressure at the side is ½ × ${num(rho)} × ${num(2 * V)}² = ${num(out)} Pa lower than at the front.` : `So the pressure at the side is ½ × ${num(rho)} × (${num(4 * V * V)} − ${num(V * V)}) = ${num(p)} Pa lower than in the stream.`],
      sense: "Measured in units of ½ ρ V², the pressure is 1 above the stream at the front and 3 below it at the side.",
      proof: () => { const fast = besidePost(V, 1, 1 + 1e-9); let sum = 0; const from = front ? 0 : V, n = 1000; for (let i = 0; i < n; i++) sum += rho * (from + ((i + 0.5) * (fast - from)) / n) * ((fast - from) / n); return sum; },
    };
  }
  const a = r.pick([0.5, 0.8, 1, 1.5, 2, 2.5]), b = r.pick([0.5, 1, 1.5, 2, 2.5, 3, 4]), p = 100 - 10 * (a + b);
  return {
    question: `A hose full of water runs from a tank up over the rim and down outside. Its highest point is ${num(a)} m above the water surface, and its open end is ${num(b)} m below the surface. The water is flowing. What's the pressure at the highest point? The air presses with 100 kPa. Take g = 10 and leave out friction.`,
    right: { value: p, why: `Up there the water is ${num(a)} m above the surface and moving with ½ v² = g × ${num(b)}. That costs ${num(10 * a)} + ${num(10 * b)} kPa, so ${num(p)} kPa is left.` },
    wrong: [
      { value: 100 - 10 * a, why: "You counted the height but not the speed. The water in the hose is moving, and that costs pressure too.", mistake: "one-part-only", work: [`100 − ${num(10 * a)} = ${num(100 - 10 * a)} kPa`] },
      { value: 100 + 10 * a, why: "The pressure gets lower as you go up, not higher.", mistake: "lost-direction", work: [`100 + ${num(10 * a)} = ${num(100 + 10 * a)} kPa`] },
      { value: 100 - 10 * b, why: `You counted from the surface down to the open end. You also need the highest point, ${num(a)} m above the surface.`, mistake: "wrong-distance", work: [`100 − ${num(10 * b)} = ${num(100 - 10 * b)} kPa`] },
      { value: 100 - 10 * a + 10 * b, why: "Moving water has less pressure than water at rest, so the second part has to be subtracted too.", mistake: "lost-direction", work: [`100 − ${num(10 * a)} + ${num(10 * b)} = ${num(100 - 10 * a + 10 * b)} kPa`] },
    ],
    typed: { unit: "kPa", hint: "First find ½ ρ v² in the hose, using the open end. Then go from the surface up to the highest point." },
    solution: [`At the open end the pressure is that of the air, just like at the surface. So the ${num(b)} m of height have turned into speed: ½ ρ v² = 1,000 × 10 × ${num(b)} = ${num(10000 * b)} Pa.`, "The hose is equally wide everywhere, so the water has this speed at the highest point too.", `From the surface to the highest point, the pressure pays for ${num(a)} m of height, ${num(10 * a)} kPa, and for the speed, ${num(10 * b)} kPa.`, `p = 100 − ${num(10 * a)} − ${num(10 * b)} = ${num(p)} kPa.`],
    sense: `It has to stay above zero, so a siphon can't lift water more than about 10 m, no matter how strong the hose is.`,
    proof: () => 100 - stack([[1000, a + b]]) / 1000,
  };
}

function lift(r: Random, level: Level): Made | null {
  if (level === 1) {
    const [body, rho, V, G, L] = r.pick([["the wing of a glider", 1.2, r.pick([20, 25, 30, 40]), r.pick([8, 10, 12, 15]), r.pick([10, 12, 15])], ["the wing of a small plane", 1.2, r.pick([40, 50, 60, 70]), r.pick([10, 12, 15, 20]), r.pick([8, 10, 11])], ["the wing of an airliner high up", 0.4, r.pick([220, 230, 240, 250]), r.pick([200, 250, 300]), r.pick([30, 40, 50])], ["the underwater wing of a hydrofoil boat", 1000, r.pick([8, 10, 12, 15]), r.pick([1, 1.5, 2]), r.pick([1.5, 2, 3])]] as const), each = rho * V * G, wing = capital(body), kind = r.int(0, 2);
    const fluid = rho > 100 ? "water" : "air", carried = (each * L) / g, [least, most, deep] = body.includes("glider") ? [250, 750, 0.8] : body.includes("small") ? [500, 2500, 1.4] : body.includes("airliner") ? [40000, 200000, 6] : [2000, 10000, 0.4];
    if (carried < least || carried > most) return null;
    if (kind === 0) return {
      question: `${wing} moves at ${V} m/s through ${fluid} with ${num(rho)} kg/m³. The circulation around it is ${num(G)} m²/s. How many newtons of lift does each meter of the wing get?`,
      right: { value: each, why: `F = ρ V Γ = ${num(rho)} × ${V} × ${num(G)} = ${num(each)} N on each meter.` },
      wrong: [
        { value: each / 2, why: "There's no ½ here. The ½ from Bernoulli's rule gets canceled by a factor of 2 along the way.", mistake: "formula-slipped", work: [`½ × ${num(rho)} × ${V} × ${num(G)} = ${num(each / 2)} N`] },
        { value: each * V, why: "You squared the speed. It only comes in once here, because the other speed is hidden in Γ.", mistake: "formula-slipped", work: [`${num(rho)} × ${V}² × ${num(G)} = ${num(each * V)}`] },
        { value: V * G, why: `The density got lost. In thin air the same wing would get less lift.`, mistake: "one-part-only", work: [`${V} × ${num(G)} = ${num(V * G)}`] },
        { value: rho * G, why: "You left out the speed. Without a stream there's no lift.", mistake: "one-part-only", work: [`${num(rho)} × ${num(G)} = ${num(rho * G)}`] },
      ],
      typed: { unit: "N", hint: "It's the density times the speed of the stream times the circulation." },
      solution: ["The lift on each meter of the wing is F = ρ V Γ, the density times the speed of the stream times the circulation.", `${num(rho)} × ${V} × ${num(G)} = ${num(each)} N.`],
      sense: `One meter of this wing carries ${num(each / 10)} kg. The units work out too: kg/m³ × m/s × m²/s = kg/s², which is newtons per meter.`,
      proof: () => pushedUp(rho, V, G / (2 * Math.PI * 0.7), 0.7),
    };
    if (kind === 1) return {
      question: `${wing} is ${num(L)} m long from tip to tip. It moves at ${V} m/s through ${fluid} with ${num(rho)} kg/m³, and the circulation around it is ${num(G)} m²/s. How many newtons of lift does the whole wing get?`,
      right: { value: each * L, why: `Each meter gets ${num(rho)} × ${V} × ${num(G)} = ${num(each)} N, and ${num(L)} of them get ${num(each * L)} N.` },
      wrong: [
        { value: each, why: "That's the lift on one meter of the wing. The question asks about its whole length.", mistake: "stopped-early", work: [`${num(rho)} × ${V} × ${num(G)} = ${num(each)} N`] },
        { value: (each * L) / 2, why: "There's no ½ in F = ρ V Γ.", mistake: "formula-slipped", work: [`½ × ${num(each)} × ${num(L)} = ${num((each * L) / 2)} N`] },
        { value: each / L, why: "You divided by the length. But a longer wing gets more lift, not less.", mistake: "formula-slipped", work: [`${num(each)} / ${num(L)} = ${num(each / L)}`] },
      ],
      typed: { unit: "N", hint: "F = ρ V Γ is the lift on one meter of the wing." },
      solution: [`One meter of the wing gets ρ V Γ = ${num(rho)} × ${V} × ${num(G)} = ${num(each)} N.`, `The wing is ${num(L)} m long, so it gets ${num(each)} × ${num(L)} = ${num(each * L)} N.`],
      sense: `That holds up ${num((each * L) / 10)} kg.${rho < 1 ? " An airliner needs a strong circulation, because the air up there is thin." : ""}`,
      proof: () => L * pushedUp(rho, V, G / (2 * Math.PI * 1.3), 1.3),
    };
    return {
      question: `Each meter of ${body} gets ${num(each)} N of lift. It moves at ${V} m/s through ${fluid} with ${num(rho)} kg/m³. What's the circulation around the wing?`,
      right: { value: G, why: `F = ρ V Γ, so Γ = ${num(each)} / (${num(rho)} × ${V}) = ${num(G)} m²/s.` },
      wrong: [
        { value: each / V, why: "The density got lost. You have to divide by it too.", mistake: "one-part-only", work: [`${num(each)} / ${V} = ${num(each / V)}`] },
        { value: 2 * G, why: "You brought in a ½, but F = ρ V Γ doesn't have one.", mistake: "formula-slipped", work: [`2 × ${num(each)} / (${num(rho)} × ${V}) = ${num(2 * G)}`] },
        { value: each / (rho * V * V), why: "The speed only comes in once. The other speed is hidden in Γ.", mistake: "formula-slipped", work: [`${num(each)} / (${num(rho)} × ${V}²) = ${num(each / (rho * V * V))}`] },
      ],
      typed: { unit: "m²/s", hint: "F = ρ V Γ. Which of the four are you looking for?" },
      solution: ["The lift on each meter is F = ρ V Γ. We want Γ, so divide by ρ V.", `ρ V = ${num(rho)} × ${V} = ${num(rho * V)}, and Γ = ${num(each)} / ${num(rho * V)} = ${num(G)} m²/s.`],
      sense: `If the wing is ${num(deep)} m wide from front to back, the ${fluid} above is faster than the ${fluid} below by about ${num(G / deep, 2)} m/s.`,
      proof: () => solve((q) => pushedUp(rho, V, q / (2 * Math.PI), 1) - each, 0, 2000),
    };
  }
  if (level === 2) {
    const kind = r.int(0, 2);
    if (kind === 0) {
      const V = r.pick([25, 30, 40, 50, 60, 80]), d = r.pick([2, 3, 4, 5, 6, 8]), c = r.pick([0.8, 1, 1.2, 1.5, 2]), rho = 1.2, up = V + d, low = V - d, G = 2 * d * c, F = rho * V * G;
      return {
        question: `A thin wing is ${num(c)} m wide from front to back. The air flows past at ${V} m/s. On average it moves at ${up} m/s along the top and at ${low} m/s along the bottom. How many newtons of lift does each meter of the wing get? Take 1.2 kg/m³.`,
        right: { value: F, why: `Γ = ${up} × ${num(c)} − ${low} × ${num(c)} = ${num(G)} m²/s, and F = 1.2 × ${V} × ${num(G)} = ${num(F)} N.` },
        wrong: [
          { value: 0.5 * rho * (up - low) ** 2 * c, why: "You squared the difference between the speeds. Bernoulli's rule wants the square of each speed first, and then the difference.", mistake: "square-last", work: [`½ × 1.2 × ${up - low}² × ${num(c)} = ${num(0.5 * rho * (up - low) ** 2 * c)} N`] },
          { value: rho * V * (up + low) * c, why: "Going around the wing, you move with the air on top and against it below. So the two sides are subtracted.", mistake: "lost-direction", work: [`Γ = (${up} + ${low}) × ${num(c)} = ${num((up + low) * c)}`, `1.2 × ${V} × ${num((up + low) * c)} = ${num(rho * V * (up + low) * c)} N`] },
          { value: G, why: "That's the circulation. Multiply it by the density and the speed of the stream.", mistake: "stopped-early", work: [`(${up} − ${low}) × ${num(c)} = ${num(G)}`] },
          { value: F / 2, why: "There's no ½ in F = ρ V Γ.", mistake: "formula-slipped", work: [`½ × 1.2 × ${V} × ${num(G)} = ${num(F / 2)} N`] },
        ],
        typed: { unit: "N", hint: "Go once around the wing, along the top with the air and back along the bottom against it. Γ is speed times distance, added up." },
        solution: ["Go once around the wing. It's thin, so only the trip along the top and the trip back along the bottom count.", `Top, with the air: ${up} × ${num(c)} = ${num(up * c)}. Bottom, against the air: −${low} × ${num(c)} = −${num(low * c)}.`, `Γ = ${num(up * c)} − ${num(low * c)} = ${num(G)} m²/s.`, `F = ρ V Γ = 1.2 × ${V} × ${num(G)} = ${num(F)} N on each meter.`],
        sense: `Check it with Bernoulli's rule: ½ × 1.2 × (${up}² − ${low}²) = ${num(0.6 * (up * up - low * low))} Pa, on ${num(c)} m², gives the same force.`,
        proof: () => { const strips = 1000; let sum = 0; for (let i = 0; i < strips; i++) sum += (0.5 * rho * up * up - 0.5 * rho * low * low) * (c / strips); return sum; },
      };
    }
    if (kind === 1) {
      const [thing, a, u, V, rho] = r.pick([["The turning tower of a wind-driven ship", r.pick([1, 1.5, 2, 2.5]), r.pick([15, 20, 25, 30]), r.pick([8, 10, 12, 15]), 1.2], ["A spinning paper tube", r.pick([0.02, 0.03, 0.04]), r.pick([2, 3, 4]), r.pick([3, 4, 5]), 1.2], ["A turning post in a river", r.pick([0.05, 0.1, 0.2]), r.pick([1, 2, 3]), r.pick([1, 1.5, 2]), 1000]] as const), G = 2 * Math.PI * a * u, F = rho * V * G, fluid = rho > 100 ? "water" : "air";
      return {
        question: `${thing} has a radius of ${num(a)} m. At its surface it drags the ${fluid} around at ${num(u)} m/s, in a whirl that falls off as 1/r. A stream of ${num(V)} m/s flows past. How many newtons does each meter get, across the stream? Take ${num(rho)} kg/m³.`,
        right: { value: F, why: `Γ = 2 π × ${num(a)} × ${num(u)} = ${num(G)} m²/s, and F = ${num(rho)} × ${num(V)} × ${num(G)} = ${num(F)} N.` },
        wrong: [
          { value: rho * V * u, why: "You used the speed as the circulation. Γ is the speed times the distance around.", mistake: "one-part-only", work: [`${num(rho)} × ${num(V)} × ${num(u)} = ${num(rho * V * u)}`] },
          { value: rho * V * a * u, why: "The distance around a circle is 2 π r, not r.", mistake: "formula-slipped", work: [`Γ = ${num(a)} × ${num(u)} = ${num(a * u)}`, `${num(rho)} × ${num(V)} × ${num(a * u)} = ${num(rho * V * a * u)} N`] },
          { value: G, why: "That's the circulation. Multiply it by the density and the speed of the stream.", mistake: "stopped-early", work: [`2 π × ${num(a)} × ${num(u)} = ${num(G)}`] },
          { value: rho * V * Math.PI * a * a * u, why: "You multiplied the speed by the area of the circle. It's the distance around that counts.", mistake: "formula-slipped", work: [`Γ = π × ${num(a)}² × ${num(u)} = ${num(Math.PI * a * a * u)}`, `${num(rho)} × ${num(V)} × ${num(Math.PI * a * a * u)} = ${num(rho * V * Math.PI * a * a * u)} N`] },
        ],
        typed: { unit: "N", hint: "First the circulation: go once around the surface and multiply speed by distance. Then F = ρ V Γ." },
        solution: [`Go once around at the surface. The distance is 2 π × ${num(a)} = ${num(2 * Math.PI * a)} m, and the speed is ${num(u)} m/s everywhere.`, `Γ = ${num(2 * Math.PI * a)} × ${num(u)} = ${num(G)} m²/s.`, `F = ρ V Γ = ${num(rho)} × ${num(V)} × ${num(G)} = ${num(F)} N on each meter.`],
        sense: `Farther out, the distance around is longer and the speed is lower, so any other circle gives the same Γ.${thing.includes("ship") ? " A few cargo ships really do carry towers like this to save fuel." : ""}`,
        proof: () => pushedUp(rho, V, u, a),
      };
    }
    const isPlane = r.chance(0.5), plane = isPlane ? "The wings of a plane" : "The blades of a hovering helicopter", kg = r.pick(isPlane ? [500, 800, 1000, 1500, 2000, 3000, 5000] : [400, 500, 600, 800, 1000, 1500, 2000]), w = r.pick(isPlane ? [3, 4, 5, 6, 8] : [12, 15, 16, 18, 20]), mass = (kg * w) / 10;
    if (mass < 300 || mass > 4000) return null;
    return {
      question: `${plane} catch ${num(kg)} kg of air each second and send it downward at ${w} m/s. Before that, the air wasn't moving up or down. What mass can this hold up${isPlane ? " in level flight" : ""}? Take g = 10.`,
      right: { value: mass, why: `Each second the air gets ${num(kg)} × ${w} = ${num(kg * w)} kg·m/s of downward momentum. That takes a push of ${num(kg * w)} N, enough to hold up ${num(mass)} kg.` },
      wrong: [
        { value: kg * w, why: "That's the push in newtons. Holding up each kilogram takes 10 of them.", mistake: "stopped-early", work: [`${num(kg)} × ${w} = ${num(kg * w)} N`] },
        { value: kg, why: "The mass held up doesn't have to equal the mass of air thrown down each second. How fast the air is thrown counts too.", mistake: "one-part-only", work: [`${num(kg)} kg of air hold up ${num(kg)} kg`] },
        { value: (0.5 * kg * w * w) / 10, why: "You used the energy, ½ m v². But force is momentum per second, m v.", mistake: "formula-slipped", work: [`½ × ${num(kg)} × ${w}² = ${num(0.5 * kg * w * w)}`, `${num(0.5 * kg * w * w)} / 10 = ${num(0.05 * kg * w * w)} kg`] },
        { value: kg / w, why: "You divided. But faster air carries more momentum, so it holds up more, not less.", mistake: "formula-slipped", work: [`${num(kg)} / ${w} = ${num(kg / w)}`] },
      ],
      typed: { unit: "kg", hint: "Force is momentum delivered per second. How much momentum does the air get?" },
      solution: [`Each second, ${num(kg)} kg of air gets ${w} m/s downward. That's ${num(kg * w)} kg·m/s of momentum.`, `Force is momentum per second. So the air gets pushed down with ${num(kg * w)} N, and it pushes back up just as hard.`, `Each kilogram weighs 10 N: ${num(kg * w)} / 10 = ${num(mass)} kg.`],
      sense: isPlane ? "Whatever the details around a wing are, it has to add up like this. If there's lift, air is being sent down." : "If you stand below a hovering helicopter, you can feel the air it sends down.",
      proof: () => solve((m) => moving({}, () => [0, -g + (kg * w) / m], (b) => b.t >= 1, 0.01).vy, 10, 20000),
    };
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const [plane, m, b, V, rho] = r.pick([["A glider", r.pick([360, 480, 540, 600]), r.pick([15, 18, 20]), r.pick([20, 25, 30]), 1.2], ["A small plane", r.pick([900, 990, 1080, 1200]), r.pick([10, 11, 12]), r.pick([40, 50, 60]), 1.2], ["An airliner", ...r.pick([[60000, 30], [72000, 36], [72000, 40], [150000, 60], [240000, 60]] as const), r.pick([200, 240, 250]), 0.4]] as const), G = (m * g) / (rho * V * b);
    return {
      question: `${plane} of ${num(m)} kg flies level at ${V} m/s. Its wing is ${b} m long from tip to tip, and the air has ${num(rho)} kg/m³. What circulation does the wing need, if it's the same all along the wing? Take g = 10.`,
      right: { value: G, why: `The lift has to be ${num(m * g)} N, so ${num((m * g) / b)} N on each meter. Γ = ${num((m * g) / b)} / (${num(rho)} × ${V}) = ${num(G)} m²/s.` },
      wrong: [
        { value: G * b, why: `You let one meter of the wing carry everything. All ${b} m share the weight.`, mistake: "one-part-only", work: [`${num(m * g)} / (${num(rho)} × ${V}) = ${num(G * b)}`] },
        { value: G / 10, why: "You used the mass as the weight. Each kilogram weighs 10 N.", mistake: "formula-slipped", work: [`${num(m)} / (${num(rho)} × ${V} × ${b}) = ${num(G / 10)}`] },
        { value: 2 * G, why: "You brought in a ½, but F = ρ V Γ doesn't have one.", mistake: "formula-slipped", work: [`2 × ${num((m * g) / b)} / (${num(rho)} × ${V}) = ${num(2 * G)}`] },
        { value: (m * g) / b, why: "That's the lift on each meter in newtons. There's one step left.", mistake: "stopped-early", work: [`${num(m * g)} / ${b} = ${num((m * g) / b)} N`] },
      ],
      typed: { unit: "m²/s", hint: "In level flight, how big does the lift have to be? And how much of it does one meter of wing carry?" },
      solution: [`In level flight the lift equals the weight: ${num(m)} × 10 = ${num(m * g)} N.`, `One meter of the wing carries ${num(m * g)} / ${b} = ${num((m * g) / b)} N.`, `F = ρ V Γ, so Γ = ${num((m * g) / b)} / (${num(rho)} × ${V}) = ${num(G)} m²/s.`],
      sense: m > 5000 ? "A heavy plane in thin air needs a lot. The whirls trailing off its wing tips can toss a small plane around." : `Flying slower takes more circulation, and the pilot gets it by tilting the wing up more.`,
      proof: () => solve((q) => b * pushedUp(rho, V, q / (2 * Math.PI), 1) - m * g, 0, 5000),
    };
  }
  if (kind === 1) {
    const V1 = r.pick([200, 220, 240, 250]), V2 = r.pick([60, 70, 75, 80]), rho1 = r.pick([0.4, 0.5, 0.6]), rho2 = 1.2, G1 = r.pick([100, 120, 150, 200, 250, 300]), G2 = (G1 * rho1 * V1) / (rho2 * V2);
    if (Math.abs(G2 / G1 - 1) < 0.1) return null;
    return {
      question: `An airliner flies level at ${V1} m/s, high up where the air has only ${num(rho1)} kg/m³. The circulation around its wing is ${G1} m²/s. Before landing it flies level at ${V2} m/s in air of 1.2 kg/m³, with the same mass. What circulation does it need then?`,
      right: { value: G2, why: `The lift stays the same, so ρ V Γ does too. Γ = ${G1} × (${num(rho1)} × ${V1}) / (1.2 × ${V2}) = ${num(G2)} m²/s.` },
      wrong: [
        { value: (G1 * V1) / V2, why: "You only counted the lower speed. The air down there is also denser, and that helps.", mistake: "one-part-only", work: [`${G1} × ${V1} / ${V2} = ${num((G1 * V1) / V2)}`] },
        { value: (G1 * rho1) / rho2, why: "You only counted the denser air. The plane is also much slower.", mistake: "one-part-only", work: [`${G1} × ${num(rho1)} / 1.2 = ${num((G1 * rho1) / rho2)}`] },
        { value: (G1 * rho2 * V2) / (rho1 * V1), why: "The fraction is upside down. When ρ V changes one way, Γ has to change the other way to make up for it.", mistake: "formula-slipped", work: [`${G1} × (1.2 × ${V2}) / (${num(rho1)} × ${V1}) = ${num((G1 * rho2 * V2) / (rho1 * V1))}`] },
        { value: (G1 * rho1 * V1 * V1) / (rho2 * V2 * V2), why: "You squared the speeds. In F = ρ V Γ the speed only comes in once.", mistake: "formula-slipped", work: [`${G1} × ${num(rho1)} × ${V1}² / (1.2 × ${V2}²) = ${num((G1 * rho1 * V1 * V1) / (rho2 * V2 * V2))}`] },
      ],
      typed: { unit: "m²/s", hint: "The lift stays the same, so ρ V Γ does too. Two of the three change." },
      solution: ["In level flight the lift equals the weight, high up as well as down here. The wing is the same too, so ρ V Γ has to be the same.", `High up, ρ V = ${num(rho1)} × ${V1} = ${num(rho1 * V1)}. Before landing it's 1.2 × ${V2} = ${num(rho2 * V2)}.`, `So Γ has to be ${num((rho1 * V1) / (rho2 * V2))} times as large, which is ${num(G2)} m²/s.`],
      sense: "This is what flaps are for. They come out before landing and bend the air down more, which makes the circulation stronger.",
      proof: () => { const need = pushedUp(rho1, V1, G1 / (2 * Math.PI), 1); return solve((q) => pushedUp(rho2, V2, q / (2 * Math.PI), 1) - need, 0, 5000); },
    };
  }
  const [thing, rho, V, u] = r.pick([["round pillar", 1000, r.pick([1, 1.5, 2, 3, 4]), r.pick([0.5, 1, 1.5, 2])], ["round tower", 1.2, r.pick([10, 15, 20, 25]), r.pick([2, 4, 5, 8, 10])]] as const), diff = 4 * rho * V * u, fluid = rho > 100 ? "water" : "air", top = 2 * V + u, low = 2 * V - u;
  if (u >= 2 * V || u === V) return null;
  return {
    question: `${fluid === "water" ? "Dry water" : "Air without friction"} flows past a ${thing} at ${num(V)} m/s and also circles it, at ${num(u)} m/s right at the surface. On one side the two go in the same direction, and on the opposite side they go against each other. By how many pascals does the pressure on these two sides differ? Take ${num(rho)} kg/m³.`,
    right: { value: diff, why: `The speeds are 2 × ${num(V)} + ${num(u)} = ${num(top)} and 2 × ${num(V)} − ${num(u)} = ${num(low)} m/s. ½ × ${num(rho)} × (${num(top * top)} − ${num(low * low)}) = ${num(diff)} Pa.` },
    wrong: [
      { value: 0.5 * rho * (top - low) ** 2, why: `You squared the difference between the speeds, ${num(top - low)} m/s. Square each one first.`, mistake: "square-last", work: [`½ × ${num(rho)} × ${num(top - low)}² = ${num(0.5 * rho * (top - low) ** 2)} Pa`] },
      { value: diff / 2, why: `You let the stream pass the sides at ${num(V)} m/s. But it's twice as fast there as it is far away.`, mistake: "one-part-only", work: [`½ × ${num(rho)} × ((${num(V)} + ${num(u)})² − (${num(V)} − ${num(u)})²) = ${num(diff / 2)} Pa`] },
      { value: 2 * diff, why: "The ½ of ½ ρ v² got lost.", mistake: "formula-slipped", work: [`${num(rho)} × (${num(top * top)} − ${num(low * low)}) = ${num(2 * diff)} Pa`] },
      { value: 0.5 * rho * top * top, why: `That compares the fast side with ${fluid} at rest. But the ${fluid} on the other side is moving too.`, mistake: "one-part-only", work: [`½ × ${num(rho)} × ${num(top)}² = ${num(0.5 * rho * top * top)} Pa`] },
    ],
    typed: { unit: "Pa", hint: "How fast is the stream alone at the side of a round post? Add the circling on one side and subtract it on the other." },
    solution: [`At its sides, the post makes the stream twice as fast: ${num(2 * V)} m/s.`, `With the circling, that's ${num(2 * V)} + ${num(u)} = ${num(top)} m/s on one side and ${num(2 * V)} − ${num(u)} = ${num(low)} m/s on the other.`, "There's no vorticity in the flow, so p + ½ ρ v² is the same everywhere.", `The difference is ½ × ${num(rho)} × (${num(top * top)} − ${num(low * low)}) = ${num(diff)} Pa. The pressure is lower on the fast side.`],
    sense: "In letters it's 4 ρ V u. Only the product of the two flows is left, so if there's no circling, or no stream, there's no push.",
    proof: () => { let sum = 0; const n = 2000; for (let i = 0; i < n; i++) sum += rho * (low + ((i + 0.5) * (top - low)) / n) * ((top - low) / n); return sum; },
  };
}

/** Paint a line along the thread and stretch it bit by bit: Ω grows as the line does. */
const stretched = (spin: number, k: number) => { let w = spin; const steps = 20000, each = k ** (1 / steps) - 1; for (let i = 0; i < steps; i++) w += w * each; return w; };

function threads(r: Random, level: Level): Made | null {
  if (level === 1) {
    const kind = r.int(0, 2), k = r.pick([2, 3, 4, 5, 6, 8, 10]), w = r.pick([0.5, 1, 1.5, 2, 3, 4, 5, 6]);
    if (kind === 0) {
      const thing = r.pick(["A thin rod of dry water", "A straight smoke-filled whirl", "A small whirl", "A thread of whirling air"]), word = { 2: "twice", 3: "three times", 4: "four times", 5: "five times", 6: "six times", 8: "eight times", 10: "ten times" }[k]!;
      return {
        question: `${thing} makes ${num(w)} ${w === 1 ? "turn" : "turns"} per second. The flow stretches it to ${word} its length, without any friction. How many turns per second does it make now?`,
        right: { value: w * k, why: `Its volume stays the same, so its cross section shrinks to 1/${k}. Ω × cross section stays the same, so it spins ${k} times as fast: ${num(w * k)}.` },
        wrong: [
          { value: w / k, why: "It's longer, but it's also thinner. Its water is now closer to the axle, so it spins faster.", mistake: "one-part-only", work: [`${num(w)} / ${k} = ${num(w / k)}`] },
          { value: w, why: "Without friction, it's the angular momentum that stays the same, not the spin. The water has moved closer to the axle.", mistake: "spin-stays", work: [`Nothing twists it, so still ${num(w)}`] },
          { value: w * k * k, why: `You let the cross section shrink to 1/${k * k}. But ${k} times as long means 1/${k} of the cross section. It's the width that gets squared.`, mistake: "formula-slipped", work: [`${num(w)} × ${k}² = ${num(w * k * k)}`] },
        ],
        typed: { unit: "turns a second", hint: "Its volume can't change. What happens to its cross section when it gets longer?" },
        solution: [`The volume is length × cross section, and it can't change. ${capital(word)} as long means 1/${k} of the cross section.`, "By Helmholtz's theorem, Ω times the cross section stays the same.", `So the spin gets ${k} times as fast: ${num(w)} × ${k} = ${num(w * k)} turns per second.`],
        sense: "It's just like a skater, who spins faster when she pulls in her arms.",
        proof: () => stretched(w, k),
      };
    }
    if (kind === 1) {
      const A = r.pick([2, 3, 4, 6, 8, 12, 20, 30]) * k, a = A / k, thing = r.pick(["bundle of vortex lines", "whirl in dry water", "thread of turning water"]);
      return {
        question: `A ${thing} has a cross section of ${A} cm² and a vorticity of ${num(w)} per second. The flow stretches it until its cross section is ${a} cm². What's its vorticity then?`,
        right: { value: w * k, why: `Ω × cross section stays the same: ${num(w)} × ${A} / ${a} = ${num(w * k)} per second.` },
        wrong: [
          { value: w / k, why: "The fraction is upside down. Thinner means faster.", mistake: "formula-slipped", work: [`${num(w)} × ${a} / ${A} = ${num(w / k)}`] },
          { value: w, why: "You're right that nothing twists the water. But that keeps its angular momentum the same, so it has to spin faster as it gets closer to the axle.", mistake: "spin-stays", work: [`No friction, so still ${num(w)}`] },
          { value: w * Math.sqrt(k), why: "You used the factor for the width. In this rule it's the cross section that counts.", mistake: "formula-slipped", work: [`√${k} = ${num(Math.sqrt(k))}`, `${num(w)} × ${num(Math.sqrt(k))} = ${num(w * Math.sqrt(k))}`] },
          { value: w * A, why: "That's Ω times the cross section, the number that stays the same. Divide it by the new cross section.", mistake: "stopped-early", work: [`${num(w)} × ${A} = ${num(w * A)}`] },
        ],
        typed: { unit: "per second", hint: "Vorticity times cross section is the same before and after." },
        solution: ["For a bundle of vortex lines, Ω times the cross section never changes.", `Before, it's ${num(w)} × ${A} = ${num(w * A)}. Afterward, Ω × ${a} has to be the same.`, `Ω = ${num(w * A)} / ${a} = ${num(w * k)} per second.`],
        sense: "The product is the circulation around the bundle, and it gets carried along with the water.",
        proof: () => stretched(w, k),
      };
    }
    const r1 = r.pick([20, 30, 40, 50, 60]), f = r.pick([2, 2.5, 4, 5, 10]), r2 = r1 / f, v = r.pick([2, 3, 4, 5, 6, 8, 10]);
    return {
      question: `Water drifts slowly toward the drain of a big basin and circles around it. ${r1} cm from the drain it goes around at ${v} cm/s. How fast does it go around once it's ${num(r2)} cm away? Leave out friction.`,
      right: { value: v * f, why: `Speed × distance stays the same: ${v} × ${r1} / ${num(r2)} = ${num(v * f)} cm/s.` },
      wrong: [
        { value: v, why: "The pressure pushes it straight inward and doesn't twist it. That means the angular momentum stays the same, not the speed.", mistake: "spin-stays", work: [`Nothing twists it, so still ${v} cm/s`] },
        { value: v / f, why: "In a solid wheel the inner parts are slower. But here the water itself moves in, and it keeps its angular momentum.", mistake: "around-means-turning", work: [`${v} × ${num(r2)} / ${r1} = ${num(v / f)} cm/s`] },
        { value: v * f * f, why: "You squared the factor. The turns per second do grow with the square, but the speed only grows as 1/r.", mistake: "formula-slipped", work: [`${v} × ${num(f)}² = ${num(v * f * f)} cm/s`] },
      ],
      typed: { unit: "cm/s", hint: "Nothing twists the water, so mass × speed × distance from the middle stays the same." },
      solution: ["The pressure pushes the water straight toward the middle, so nothing twists it. It keeps its angular momentum, and speed × distance stays the same.", `It's ${num(f)} times closer now: ${r1} / ${num(r2)} = ${num(f)}.`, `So it's ${num(f)} times as fast: ${v} × ${num(f)} = ${num(v * f)} cm/s.`],
      sense: "That's how a lazy drift near the edge turns into a quick whirl at the drain.",
      // Another way: pull it in along the slope of the pressure, step by step, and count the energy gained.
      proof: () => { let u = v, q = r1; const steps = 20000, d = (r1 - r2) / steps; for (let i = 0; i < steps; i++) { const mid = u + ((u / q) * d) / 2; u += (mid / (q - d / 2)) * d; q -= d; } return u; },
    };
  }
  if (level === 2) {
    const kind = r.int(0, 2);
    if (kind === 0) {
      const [what, big, unit, slow, time] = r.pick([["A slowly turning column of air under a thunderstorm", r.pick([500, 800, 1000]), "m", r.pick([5, 8, 10, 15]), "minutes"], ["A whirl of water", r.pick([20, 30, 40, 60]), "cm", r.pick([8, 10, 20, 30]), "seconds"]] as const), k = r.pick([2, 4, 5, 10]), after = slow / (k * k), inSeconds = time === "minutes" && after < 1, conv0 = time === "minutes" ? 60 : 1;
      const answer = inSeconds ? after * 60 : after, in2 = inSeconds ? "seconds" : time, conv = inSeconds ? 60 : 1, also = (t: number) => (inSeconds ? `, or ${num(t * 60)} seconds` : "");
      // Not faster than the wind of a strong tornado, or than water runs into a drain.
      const fastest = (2 * Math.PI * big * k) / (slow * conv0);
      if (Math.abs(round(answer, 4) - answer) > 1e-9 || [answer, after, slow / k].includes(1) || fastest > (unit === "m" ? 110 : 250)) return null;
      return {
        question: `${what} has a radius of ${big} ${unit} and turns once around in ${slow} ${time}. It gets drawn upward and becomes thinner, until its radius is ${num(big / k)} ${unit}. Leave out friction. How many ${in2} does one turn take then?`,
        right: { value: answer, why: `The radius is ${k} times smaller, so the cross section is ${k * k} times smaller and it spins ${k * k} times as fast. ${slow} ${time} / ${k * k} = ${num(answer)} ${in2}.` },
        wrong: [
          { value: (slow / k) * conv, why: "You compared the radii. But it's the cross section that counts, and that goes with the square of the radius.", mistake: "grows-evenly", work: [`${big} / ${num(big / k)} = ${k}`, `${slow} / ${k} = ${num(slow / k)} ${time}${also(slow / k)}`] },
          { value: slow * conv, why: "Its angular momentum stays the same, but not its spin. All of it has moved closer to the axle.", mistake: "spin-stays", work: [`Nothing twists it, so still ${slow} ${time}${also(slow)}`] },
          { value: slow * k * k * conv, why: "It turns faster, so one turn takes less time, not more.", mistake: "formula-slipped", work: [`${slow} × ${k * k} = ${num(slow * k * k)} ${time}${also(slow * k * k)}`] },
          { value: k * k, why: "That's how many times as fast it turns. The question asks how long one turn takes.", mistake: "stopped-early", work: [`${k}² = ${k * k}`] },
        ],
        typed: { unit: in2, hint: "By what factor does the cross section shrink? The spin grows by the same factor." },
        solution: [`The radius shrinks by a factor of ${big} / ${num(big / k)} = ${k}.`, `The cross section goes with the square of the radius, so it's ${k}² = ${k * k} times smaller.`, `Ω × cross section stays the same, so it spins ${k * k} times as fast.`, `One turn takes ${slow} ${time} / ${k * k} = ${num(after)} ${time}${inSeconds ? `, or ${num(answer)} seconds` : ""}.`],
        sense: unit === "m" ? "That's how a slow turning that nobody notices can become a tornado." : "A whirl speeds up quickly when it gets thinner.",
        proof: () => { const v1 = (2 * Math.PI * big) / (slow * conv), r2 = big / k, v2 = (v1 * big) / r2; return (2 * Math.PI * r2) / v2; },
      };
    }
    if (kind === 1) {
      const r1 = r.pick([5, 8, 10, 12, 15, 20]), v = r.pick([5, 8, 10, 12, 15, 20]), f = r.pick([2, 4, 5, 8, 10]), r2 = r1 / f, v2 = (v * f) / 100, depth = (v2 * v2) / 20 * 100;
      if (depth > 40 || depth < 0.3 || r2 < 0.5) return null;
      return {
        question: `Water circles around a drain. ${r1} cm from the middle it goes around at ${v} cm/s, and the surface there is almost level. How many centimeters deep is the dent in the surface ${num(r2)} cm from the middle? Take g = 10.`,
        right: { value: depth, why: `The water there is ${num(f)} times as fast, ${num(v2)} m/s. The dent is v²/(2 g) = ${num(v2 * v2)} / 20 = ${num(depth / 100)} m, or ${num(depth)} cm.` },
        wrong: [
          { value: (((v / 100) ** 2) / 20) * 100, why: `You used the speed at ${r1} cm. Closer to the drain the water is faster.`, mistake: "one-part-only", work: [`${num(v / 100)}² / 20 = ${small((v / 100) ** 2 / 20)} m = ${num((v / 100) ** 2 * 5)} cm`] },
          { value: 2 * depth, why: "The ½ got lost. The kinetic energy of a kilogram is ½ v².", mistake: "formula-slipped", work: [`${num(v2)}² / 10 = ${num((2 * depth) / 100)} m = ${num(2 * depth)} cm`] },
          { value: (((v / 100) ** 2) / 20) * 100 * f, why: `You let the dent grow ${num(f)} times, just like the speed. But it goes with the square of the speed.`, mistake: "grows-evenly", work: [`${num((((v / 100) ** 2) / 20) * 100)} × ${num(f)} = ${num((((v / 100) ** 2) / 20) * 100 * f)} cm`] },
          { value: v2 * 100, why: "That's the speed there in cm/s. How much height does the water give up to get it?", mistake: "stopped-early", work: [`${v} × ${num(f)} = ${num(v2 * 100)} cm/s`] },
        ],
        typed: { unit: "cm", hint: "First get the speed at the new place from speed × distance. Then use Bernoulli's rule along the surface, where the pressure is that of the air." },
        solution: [`Nothing twists the water, so speed × distance stays the same. ${num(r2)} cm is ${num(f)} times closer, so there it moves at ${v} × ${num(f)} = ${num(v2 * 100)} cm/s, or ${num(v2)} m/s.`, "All along the surface the pressure is that of the air. So what the water gains in kinetic energy it has to lose in height: g × depth = ½ v².", `depth = ${num(v2)}² / (2 × 10) = ${num(depth / 100)} m, or ${num(depth)} cm.`],
        sense: "Half the distance means twice the speed, and a dent four times as deep.",
        proof: () => { const c = (v / 100) * (r1 / 100); return area((s) => (c * c * s) / g, 0, 100 / r2, 4000) * 100; },
      };
    }
    const k = r.pick([2, 3, 4, 5]), w = r.pick([10, 20, 30, 40, 60]), wide = r.chance(0.5), out = wide ? w * k * k : w * k;
    return {
      question: `A straight whirl in dry water has a vorticity of ${w} per second. The flow stretches it until its ${wide ? `width is 1/${k} of` : `length is ${k} times`} what it was. What's its vorticity then?`,
      right: { value: out, why: wide ? `1/${k} of the width is 1/${k * k} of the cross section, so Ω gets ${k * k} times as large, ${out}.` : `The volume stays the same, so ${k} times as long means 1/${k} of the cross section. Ω gets ${k} times as large, ${out}.` },
      wrong: [
        wide ? { value: w * k, why: "The cross section goes with the square of the width, so it shrinks more than the width does.", mistake: "grows-evenly", work: [`${w} × ${k} = ${w * k}`] } : { value: w * k * k, why: "Here you're given the length, not the width. The cross section shrinks by the same factor as the length grows.", mistake: "formula-slipped", work: [`${w} × ${k}² = ${w * k * k}`] },
        { value: w, why: "Without friction the angular momentum stays the same. But the spin doesn't, because the water has moved closer to the axle.", mistake: "spin-stays", work: [`No friction, so still ${w}`] },
        { value: wide ? w / (k * k) : w / k, why: "It's the other way around. When the water gets closer to the axle, it spins faster.", mistake: "formula-slipped", work: [`${w} / ${wide ? k * k : k} = ${num(wide ? w / (k * k) : w / k)}`] },
      ],
      typed: { unit: "per second", hint: "What happens to the cross section? The volume of the whirl stays the same." },
      solution: [wide ? `The cross section goes with the square of the width, so it's ${k}² = ${k * k} times smaller.` : `The volume is length × cross section, and it stays the same. So ${k} times the length means 1/${k} of the cross section.`, "Ω times the cross section stays the same.", `So Ω gets ${wide ? k * k : k} times as large: ${w} × ${wide ? k * k : k} = ${out} per second.`],
      sense: wide ? `The whirl is also ${k * k} times as long now, because its volume is the same.` : `The whirl is also thinner now, by a factor of √${k} = ${num(Math.sqrt(k))}.`,
      proof: () => stretched(w, wide ? k * k : k),
    };
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const k = r.pick([2, 2.25, 4, 6.25, 9, 16]), v = r.pick([1, 1.5, 2, 2.5, 3, 4, 5, 6, 8]), root = Math.sqrt(k);
    if (v * root > 14) return null;
    return {
      question: `A straight whirl in dry water turns like a solid rod. At its edge the water goes around at ${v} m/s. The flow stretches the whirl to ${num(k)} times its length. How fast does the water at its edge go around then?`,
      right: { value: v * root, why: `The cross section shrinks to 1/${num(k)}, so the radius shrinks to 1/${num(root)}. Speed × radius stays the same, so the speed gets ${num(root)} times as high, ${num(v * root)} m/s.` },
      wrong: [
        { value: v * k, why: `The spin does get ${num(k)} times as fast. But the edge is closer to the axle now, so the distance around is shorter.`, mistake: "stopped-early", work: [`${v} × ${num(k)} = ${num(v * k)} m/s`] },
        { value: v, why: "It's speed times radius that stays the same, not the speed, and the radius has gotten smaller.", mistake: "spin-stays", work: [`No friction, so still ${v} m/s`] },
        { value: v / root, why: "You only counted the smaller radius, as if the spin had stayed the same. But the spin has grown, and by more.", mistake: "one-part-only", work: [`${v} / ${num(root)} = ${num(v / root)} m/s`] },
      ],
      typed: { unit: "m/s", hint: "Go from the length to the cross section, and from there to the radius. Then keep speed × radius the same." },
      solution: [`The volume stays the same, so ${num(k)} times the length means 1/${num(k)} of the cross section.`, `The cross section goes with the square of the radius, so the radius is √${num(k)} = ${num(root)} times smaller.`, "There's no friction to twist the rod, so speed × radius at its edge stays the same.", `The speed gets ${num(root)} times as high: ${v} × ${num(root)} = ${num(v * root)} m/s.`],
      sense: `Check it with the spin. It's ${num(k)} times as fast, on a radius ${num(root)} times smaller, and ${num(k)} / ${num(root)} = ${num(root)}. The energy comes from the flow that does the stretching.`,
      // Another way: the spin by painting and stretching a line, the radius from the volume.
      proof: () => stretched(v, k) * solve((q) => q * q * k - 1, 0, 1),
    };
  }
  if (kind === 1) {
    const r1 = r.pick([10, 20, 25, 30, 40, 50]), v = r.pick([5, 8, 10, 12, 15, 20]), depth = r.pick([1.25, 5, 11.25, 20, 0.8, 3.2, 7.2]), u = Math.sqrt(20 * (depth / 100)), r2 = (r1 * v) / 100 / u;
    if (r2 < 0.5 || r2 > r1 / 2) return null;
    return {
      question: `Water circles around a drain. ${r1} cm from the middle it goes around at ${v} cm/s, and the surface there is almost level. How far from the middle is the dent in the surface ${num(depth)} cm deep? Take g = 10.`,
      right: { value: r2, why: `To lose ${num(depth)} cm of height, the water has to go √(2 × 10 × ${num(depth / 100)}) = ${num(u)} m/s. That's ${num((u * 100) / v)} times ${v} cm/s, so it's that many times closer, at ${num(r2)} cm.` },
      wrong: [
        { value: r1 * (v / 100 / u) ** 2, why: "You squared the factor. But speed × distance stays the same, so the distance shrinks by the same factor as the speed grows.", mistake: "formula-slipped", work: [`${r1} / ${num((u * 100) / v)}² = ${num(r1 * (v / 100 / u) ** 2)} cm`] },
        { value: (r1 * v) / 100 / (u / Math.SQRT2), why: "The ½ of ½ v² got lost.", mistake: "formula-slipped", work: [`√(10 × ${num(depth / 100)}) = ${num(u / Math.SQRT2)} m/s`, `${r1} × ${num(v / 100)} / ${num(u / Math.SQRT2)} = ${num((r1 * v) / 100 / (u / Math.SQRT2))} cm`] },
        { value: r1 - r2, why: `You counted from the place where the speed was given. The question counts from the middle.`, mistake: "wrong-distance", work: [`${r1} − ${num(r2)} = ${num(r1 - r2)} cm`] },
        { value: (u * 100) / v, why: "That's how many times as fast the water is there. It's also that many times closer to the middle.", mistake: "stopped-early", work: [`${num(u * 100)} / ${v} = ${num((u * 100) / v)}`] },
      ],
      typed: { unit: "cm", hint: "Work backward. How fast does the water have to be to have lost that much height? And where is it that fast?" },
      solution: [`Along the surface the pressure is that of the air, so the water gets its speed from the height it has lost: ½ v² = g × depth.`, `v = √(2 × 10 × ${num(depth / 100)}) = ${num(u)} m/s, or ${num(u * 100)} cm/s.`, `Speed × distance stays the same: ${v} × ${r1} = ${num(u * 100)} × r.`, `r = ${num(v * r1)} / ${num(u * 100)} = ${num(r2)} cm.`],
      sense: "Farther in, the surface drops away like a well. At half this distance the dent is four times as deep.",
      proof: () => { const c = (v / 100) * (r1 / 100); return solve((q) => area((s) => (c * c * s) / g, 0, 1 / q, 2000) - depth / 100, 0.001, 0.6) * 100; },
    };
  }
  const k = r.pick([2, 3, 4, 5]), first = r.pick([10, 15, 20, 30, 40, 60, 80]), w = r.pick([1, 2, 3, 4, 5]), R = r.pick([2, 3, 4, 5, 6]), G = 2 * w * Math.PI * (R / 100) ** 2;
  return {
    question: `A whirl in dry water is ${first} cm long and has a radius of ${R} cm. It turns like a solid rod at ${w} ${w === 1 ? "radian" : "radians"} per second. Then the flow stretches it to ${first * k} cm. What's the circulation around the stretched whirl, in square centimeters per second?`,
    right: { value: G * 1e4, why: `Ω is 2 × ${w} = ${2 * w}, and the cross section is π × ${R}² = ${num(Math.PI * R * R)} cm². Their product, ${num(G * 1e4)}, is the circulation, and stretching doesn't change it.` },
    wrong: [
      { value: G * 1e4 * k, why: `The spin does get ${k} times as fast. But the cross section shrinks by the same factor, so the product stays the same.`, mistake: "one-part-only", work: [`${num(G * 1e4)} × ${k} = ${num(G * 1e4 * k)}`] },
      { value: (G * 1e4) / 2, why: "The vorticity is twice the rate of turning. You used ω instead of Ω.", mistake: "formula-slipped", work: [`${w} × ${num(Math.PI * R * R)} = ${num((G * 1e4) / 2)}`] },
      { value: (G * 1e4) / k, why: "It's true that the cross section shrinks. But the spin grows by the same factor.", mistake: "one-part-only", work: [`${num(G * 1e4)} / ${k} = ${num((G * 1e4) / k)}`] },
      { value: 2 * w * k, why: "That's the new vorticity. The circulation is the vorticity times the cross section.", mistake: "stopped-early", work: [`2 × ${w} × ${k} = ${2 * w * k}`] },
    ],
    typed: { unit: "cm²/s", hint: "Circulation is Ω times the cross section. What does stretching do to each of them, and to the product?" },
    solution: [`Before stretching, Ω is twice the rate of turning, ${2 * w} per second. The cross section is π × ${R}² = ${num(Math.PI * R * R)} cm².`, `The circulation is Ω × cross section = ${num(G * 1e4)} cm²/s.`, `The whirl gets ${k} times as long, so its cross section shrinks to 1/${k} and Ω gets ${k} times as large.`, `The product doesn't change, so it's still ${num(G * 1e4)} cm²/s.`],
    sense: "Check it at the edge with speed × distance around. The speed has grown by the same factor by which the distance around has shrunk.",
    proof: () => { const r2 = R / Math.sqrt(k), turn = stretched(w, k); return turn * r2 * 2 * Math.PI * r2; },
  };
}

const bent = fromCases({
  1: [
    (r) => {
      const [flyer, part] = r.pick([["A glider sails along", "its wings"], ["An albatross glides over the sea", "its wings"], ["A hang glider floats down a slope", "its sail"], ["A paper plane drifts through the room", "its wings"], ["An airliner flies level", "its wings"]] as const);
      return {
        question: `${flyer}, held up by the air. What must ${part} do to the air going past?`,
        right: ["Send it downward", "The air pushes up on it, so it pushes down on the air just as hard. Behind it, the air is sinking."],
        wrong: [["Send it backward", "That would drive it forward, like a propeller does. It wouldn't hold it up.", "lost-direction"], ["Nothing, because fast air pulls it up by itself", "Lift is never free. Anything the air pushes up has to push the air down.", "fast-means-low"], ["Take speed from it and use it for lift", "Taking speed from the air means getting pushed along with it. That's drag, not lift.", "stream-must-push"]],
        solution: ["The weight pulls down all the time, so staying up takes a steady upward push from the air.", "Every push goes both ways, so it pushes the air down with the same force.", "The air that flows past gets pushed down all the time, so it leaves with some downward motion."],
        sense: "If a large plane flies over low, you can feel some of this air a moment later.",
        because: "Count the momentum. Gravity gives the flyer downward momentum every second, and it has to go somewhere. Only the air can take it.",
      };
    },
    (r) => {
      const source = r.pick(["A hair dryer", "A fan", "A leaf blower", "A pump for air beds"]);
      return {
        question: `${source} blows a straight jet of air across a large room. How does the pressure inside the jet, out in the open, compare with the pressure of the still air next to it?`,
        right: ["It's the same", "There's no wall around the jet. If the pressures were different, the jet would get squeezed or spread out until they were equal."],
        wrong: [["It's lower, because the air in it is fast", "Then the room would squeeze the jet together right away. Fast goes with low pressure only within one flow, and this air has been given extra energy.", "fast-means-low"], ["It's higher, because the jet pushes on things", "It pushes when something stops it or turns it, and then the pressure rises there. In the free jet nothing does.", "stream-must-push"]],
        solution: ["Look at the edge of the jet. There's moving air inside and still air outside, with no wall between them.", "The jet goes straight, so nothing is pushing its edge to one side.", "So the pressure on both sides of the edge is the same."],
        sense: "It's the same reason we took the pressure of the air for the water jet from a tank.",
        because: "Hang two light threads next to a straight jet, one on each side. They don't get sucked in hard, as they would if the pressure in it were much lower.",
      };
    },
    (r) => {
      const [thing, side] = r.pick([["a spoon loosely by the end of its handle, and let its round back", "its round back"], ["a ping-pong ball on a thread, and let its side", "its side"], ["a round light bulb on a thread, and let the glass", "the glass"], ["a round bottle loosely by its neck, and let its belly", "its belly"]] as const);
      return {
        question: `Hold ${thing} touch a thin stream of water from the tap. What happens?`,
        right: ["It gets pulled into the stream", "The water clings to the curve and bends toward it. So the thing pulls the water over, and the water pulls it the other way, into the stream."],
        wrong: [["It gets pushed away by the stream", "That's what you'd expect. But the water follows the curve and leaves bending toward the thing, so the thing must have pulled it.", "stream-must-push"], ["Nothing, because water only runs downward", "Watch the water after it has gone past. It leaves at a slant, so there was a push to the side.", "lost-direction"]],
        solution: [`The water clings to ${side} and follows the curve.`, "So it doesn't fall straight anymore. It leaves at a slant, toward the side where the thing is.", "To bend the water that way, the thing had to pull it closer. So the water pulls the thing toward the stream."],
        sense: "Try it at the sink, and you'll feel a clear tug.",
        because: "Before, the water had no sideways motion, and afterward it has some. The total has to stay zero, so the thing gets driven the other way.",
      };
    },
    (r) => {
      const thing = r.pick(["a round pillar", "a smooth ball", "a round pole lying across the stream", "an egg-shaped stone"]);
      return {
        question: `A steady stream of dry water, with no friction and no vorticity, flows around ${thing} deep below the surface. How hard does it push along the stream?`,
        right: ["Not at all", "The water closes behind just the way it parted in front. The pressure at the back is the same as at the front, so the pushes cancel."],
        wrong: [["The faster the stream, the harder it pushes", "That's what your hand feels in real water. But that push needs a wake behind the thing, and without friction there isn't one.", "stream-must-push"], ["A little, because the front is in the way", "It's true that the front gets pushed back. But the pressure at the back is just as high, and that pushes forward.", "one-part-only"]],
        solution: ["At the very front the water comes to rest, so the pressure there is high.", "It speeds up around the sides and slows down again behind, without losing any energy. At the very back it's at rest again.", "So the pressure at the back is as high as at the front, and the two pushes cancel exactly."],
        sense: "This is d'Alembert's riddle. Real water does push, so something real is missing here, and that's friction.",
        because: "The stream leaves with the same speed and in the same direction as it came. It hasn't given up any momentum, so it hasn't pushed on anything.",
      };
    },
    (r) => {
      const strip = r.pick(["a strip of paper", "a ribbon", "a strip of thin foil", "a long scarf of silk"]);
      return {
        question: `Let ${strip} hang straight down, and blow a steady stream of air straight down along one side without touching it. What does it do?`,
        right: ["It hardly moves", "The stream keeps going straight. It would have to bend to push or pull to the side."],
        wrong: [["It gets sucked into the stream, because the air there is fast", "Fast air doesn't suck just because it's fast. This jet has the pressure of the room, like the still air on the other side.", "fast-means-low"], ["It gets blown far to the other side", "The air moves along it, not against it, so it doesn't push on it.", "stream-must-push"]],
        solution: ["The jet comes out of your mouth into the open, so its pressure is the pressure of the room.", "The still air on the other side has the pressure of the room too.", "With equal pressures on both sides, there's hardly any push."],
        sense: "If you hold it so that it droops in an arch, it rises, because now the stream follows the curve and bends.",
        because: "Below it, the stream keeps going straight down, just as it came. It hasn't gained any sideways motion, so neither has the strip.",
      };
    },
  ],
  2: [
    (r) => {
      const thing = r.pick(["The wings of a paper plane are", "A child's kite is", "The wings of a wooden toy glider are"]);
      return {
        question: `${thing} flat. The path along the top is exactly as long as the path along the bottom. Can the air lift ${thing.includes("wings") ? "them" : "it"}?`,
        right: ["Yes, if the front edge is tilted up a little", "Even a flat sheet turns the air downward when it's tilted, and that's all lift needs."],
        wrong: [["No, because the air above has no reason to hurry", "The length of the path doesn't decide it. Bits of air that part at the front don't meet again at the back.", "neighbors-must-meet"], ["No, because only a curved wing can bend the air", "A curved wing does it better. But tilt your flat hand out of a car window, and you can feel it rise.", "one-part-only"]],
        solution: ["To get lift, the air has to be sent down.", "A flat sheet that's tilted up in front does just that. The air follows it and leaves going downward.", "Along with this bend comes a circulation, fast above and slow below. It comes from the tilt and the sharp back edge, not from the length of the path."],
        sense: "If you hold it level, without any tilt, you get no lift.",
        because: "You've seen these things fly. If an explanation says they can't, it must be wrong.",
      };
    },
    (r) => {
      const mark = r.pick(["thin lines of smoke, cut into short puffs", "tiny soap bubbles in a straight row", "bits of dust that light up in a flash"]);
      return {
        question: `In a wind tunnel, a wing is getting strong lift, and the air carries ${mark}. Two neighboring bits of air part at the front edge, and one goes over the top and the other below. What do you see at the back edge?`,
        right: ["The upper one arrives first", "With circulation, the air above is faster nearly all the way, and by much more than the longer path would call for."],
        wrong: [["They arrive together", "Nothing makes them meet again. They aren't tied together, and neither can know where the other one is.", "neighbors-must-meet"], ["The lower one arrives first, because its path is shorter", "The path below may be a little shorter. But the circling goes against the stream there and slows the air down.", "one-part-only"]],
        solution: ["Around a wing with lift, the air circles as well as streaming past.", "Above the wing the circling goes with the stream, so the air is fast. Below it goes against the stream, so the air is slow.", "The upper bit wins by a good distance, so the two never meet again."],
        sense: "You can see it clearly in films from wind tunnels. The more lift there is, the bigger the gap.",
        because: "If they did meet again, both sides would take the same time. For a thin wing the paths differ by only a few percent, and such a small difference in speed could never carry a plane.",
      };
    },
    (r) => {
      const [ball, how] = r.pick([["A football", "kicked"], ["A tennis ball", "hit"], ["A baseball", "thrown"], ["A volleyball", "served"]] as const), [side, other] = r.pick([["to the left", "To the right"], ["to the right", "To the left"], ["downward", "Upward"], ["upward", "Downward"]] as const);
      return {
        question: `${ball} is ${how} so that it spins. Behind it the air gets thrown ${side}. Which way is the ball pushed?`,
        right: [other, `The ball has pushed the air ${side}, so the air pushes the ball the opposite way.`],
        wrong: [[capital(side), "That's the way the air went. The push on the ball is the opposite one.", "lost-direction"], ["Only backward, because air can only slow it down", "The air does slow it down. But the air also gained some motion to one side, so the ball must have gained the opposite.", "stream-must-push"]],
        solution: ["The air came in straight, and behind the ball it moves off to one side.", "So the ball has pushed it to that side.", "Every push goes both ways, so the ball gets pushed to the opposite side, and its path curves."],
        sense: "You can use this rule without knowing anything about the flow close to the ball.",
        because: "Add up the momentum across the path. There was none before, so whatever the air gained one way, the ball must have gained the other way.",
      };
    },
    (r) => {
      const gap = r.pick([["through a thread spool onto a card held close below it", "card"], ["down through a funnel onto a light ball lying in it", "ball"], ["through a pipe that ends in a flat plate, onto a second plate close to it", "second plate"]] as const);
      return {
        question: `You blow ${gap[0]}. The air has to escape through a thin gap, and it gets more and more room on its way outward. At the outer edge it has the pressure of the room. How does the pressure farther in compare with that?`,
        right: ["It's lower than in the room", "Farther in, the same air has less room, so it's faster. Within this one flow, faster means lower pressure."],
        wrong: [["It's higher, because the air is squeezed", "Follow the air outward. It slows down, so something is holding it back, and that's a pressure that rises toward the edge. So farther in it's lower.", "squeezed-presses-harder"], ["It's the same, like in a free jet", "A free jet is out in the open. Here there are walls on both sides, and the same air changes its speed along the way.", "one-part-only"]],
        solution: ["This is all one flow, from the middle to the outer edge, so we can use Bernoulli's rule along it.", "Toward the edge the air has more room to spread out, so it slows down.", "Slower means higher pressure. It ends up at the pressure of the room, so farther in it must be lower.", `So the still air on the other side pushes the ${gap[1]} toward the opening.`],
        sense: "The harder you blow, the more firmly it sticks.",
        because: "Newton says the same thing. If air slows down on its way out, it's being pushed inward, so the pressure must be higher farther out.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), jet = r.pick(["the jet of a fan", "the stream from a hair dryer", "the jet of a pump for air beds"]);
      return {
        question: `${who} wants to use Bernoulli's rule to compare ${jet} with the still air of the room: "The jet is faster, so its pressure is lower." What's wrong with that?`,
        right: ["They're different flows, and the jet was given extra energy", "The rule says that the sum stays the same along one flow. In the jet the sum is larger from the start."],
        wrong: [["Nothing, because the rule holds for all moving air", "It holds along a streamline. No streamline goes from the still air of the room into this jet without passing through the machine.", "fast-means-low"], ["Only that the rule needs both to be at the same height", "The height doesn't matter here. The trouble is that the two aren't part of the same flow.", "fast-means-low"]],
        solution: ["Bernoulli's rule comes from keeping track of the energy of one bundle of air.", "Between the still room and the jet, a machine has put energy in.", "So the sum p + ½ ρ v² is larger in the jet. It has more speed at the same pressure."],
        sense: "Before you use Bernoulli's rule, always ask if it's the same flow.",
        because: "You can measure it. A straight jet in the open has the pressure of the room, no matter how fast it is.",
      };
    },
  ],
  3: [
    (r) => {
      const [shape, where] = r.pick([["a flat board, facing the stream", "a flat board"], ["half a pipe, with its open side toward the stream", "half a pipe"], ["a thick beam with a rounded front and a straight back", "a thick beam"], ["a long slim strut", "a slim strut"]] as const);
      return {
        question: `Someone plans a bridge over a river of perfectly dry water. Under the water stands ${shape}, tall and upright. The stream is steady and has no vorticity. How hard does it push along the stream?`,
        right: ["Not at all, whatever the shape is", "Draw a huge circle around it. Out there the stream leaves just as it came, so it hasn't given up any momentum."],
        wrong: [[`It depends on the shape, and for ${where} it's ${where === "a slim strut" ? "small, but not zero" : "a large push"}`, "In real water the shape decides how big the wake is. Dry water that starts without vorticity has no wake at all, behind any shape.", "stream-must-push"], ["Not at all, but only if the back mirrors the front", "For a round post the mirror image makes it easy to see. But adding everything up on a huge circle gives zero for every shape.", "one-part-only"]],
        solution: ["Don't look at the shape. Go far away and draw a huge circle around it.", "Out there, the stream has the same speed and direction behind as in front. Only small disturbances are left, and they die away.", "So no momentum along the stream has been lost, and none has been given to the body.", "The push along the stream is exactly zero. There can still be a push across it, which is lift."],
        sense: "Anyone who builds real bridges would love that. It shows how far dry water is from real water.",
        because: "Think of the energy. Drag would have to heat the water or stir it up. Without friction the water can't heat up, and there are no whirls to carry energy away.",
      };
    },
    (r) => {
      const [from, up] = [r.pick(["left", "right"]), r.chance(0.5)];
      return {
        question: `Dry water flows past a post from the ${from}, and it also circles the post. ${up ? "Above" : "Below"} the post, the two go in the same direction. Which way does the total push on the post point?`,
        right: [up ? "Straight up" : "Straight down", `The water is fast ${up ? "above" : "below"} the post and slow ${up ? "below" : "above"} it, so the pressure is lower ${up ? "above" : "below"}. Front and back still cancel.`],
        wrong: [[`${up ? "Up" : "Down"} at a slant, along with the stream`, "Look at the pressure at the front and at the back. It's still equal, so nothing is left along the stream.", "stream-must-push"], [up ? "Straight down" : "Straight up", "Faster means lower pressure here, because it's all one flow without vorticity. So the post gets pushed toward the fast side.", "lost-direction"]],
        solution: [`${up ? "Above" : "Below"} the post the two flows add up, and on the other side they work against each other.`, `There's no vorticity in the water, so Bernoulli's sum is the same everywhere. The pressure is low where the water is fast, which is ${up ? "above" : "below"}.`, "The circling changes the speed by the same amount at the front and at the back, so those two pushes cancel.", `What's left points straight ${up ? "up" : "down"}, at right angles to the stream.`],
        sense: `It doesn't matter where the stream comes from. What counts is which side it's fast on.`,
        because: `The size is ρ V Γ, and the push is at right angles to V. Reverse the circling, and the push reverses too.`,
      };
    },
    (r) => {
      const roof = r.pick(["a house with a sloping roof", "a barn with a sloping roof", "a hall with an arched roof"]);
      return {
        question: `A storm blows over ${roof}. All the windows are closed, and the roof gets lifted off instead of pressed down. What's the best reason?`,
        right: ["The wind bends over the roof, which lowers the pressure there", "To make the wind follow the bend, the pressure farther out has to be higher than next to the roof. Farther out it's the normal air pressure, and the still air under the roof has that too."],
        wrong: [["The wind is fast, and fast air always has lower pressure", "Then the ground of every windy plain would get sucked up. Wind over flat ground has the normal pressure. It's the bend over the roof that lowers it.", "fast-means-low"], ["The wind gets under the roof and pushes from below", "That happens too, once a window breaks. But here everything is closed.", "stream-must-push"]],
        solution: ["Far from the house the wind is fast too, and yet the pressure there is normal.", "At the house the wind has to climb over the roof, so it bends. On the outer side of the bend the pressure is normal, so next to the roof it's lower.", "You can also put it this way: within this one flow, the wind is faster above the roof than far away, so its pressure is lower there.", "The still air under the roof is still at normal pressure, so it pushes the roof up."],
        sense: "If the pressure drops by just 1%, that's enough to lift 100 kg on each square meter.",
        because: "Compare it with a wing. The roof bends the wind just like the top of a wing does, and it gets lifted for the same reason.",
      };
    },
    (r) => {
      const pair = r.pick(["ping-pong balls", "apples", "light bulbs", "round balloons"]);
      return {
        question: `Two ${pair} hang side by side on threads, with a small gap between them. You blow through the gap. What happens, and why?`,
        right: ["They swing together, because the stream bends around them", "The stream follows the curve of each one. To bend, it has to be pulled, and it pulls back."],
        wrong: [["They swing apart, because the air pushes into the gap", "Try it, and they come together. The air flows along their sides and doesn't pile up in the gap.", "stream-must-push"], ["They swing together, because fast air always has low pressure", "They do come together. But if you blow straight along a flat card, it hardly moves. It's the round sides that bend the stream.", "fast-means-low"]],
        solution: ["The stream enters the gap and clings to the round sides.", "Behind the narrowest place it spreads to both sides, so each half of it bends toward one of them.", "A stream that bends toward something pulls that thing closer. So both get pulled into the stream."],
        sense: "Blow harder, and they knock together.",
        because: "Look at the air after it has gone past. It spreads out to the left and right, so it has gained outward motion, and the two have gained the opposite, inward.",
      };
    },
    (r) => {
      const [boat, from] = [r.pick(["A sailboat", "An ice yacht on a frozen lake", "A land yacht on the beach"]), r.pick(["left", "right"])];
      return {
        question: `${boat} moves ahead while the wind comes straight from its ${from}. Its curved sail turns the wind so that it leaves toward the back. What kind of push does that give?`,
        right: ["A push ahead and a push to the side", "The sail sends air backward, so the air pushes the sail ahead. The sideways push does little, because the boat can hardly slide that way."],
        wrong: [["Only a push to the side, the way the wind blows", "That would be true if the sail only stopped the wind. But it also turns it backward, and that gives an opposite push ahead.", "stream-must-push"], ["A push backward, the way the air goes", "The air gets sent backward, so the sail gets the opposite push.", "lost-direction"]],
        solution: [`The wind comes in across the boat, with no motion ahead or back.`, "It leaves moving toward the back, so the sail has pushed it backward.", "The air pushes the sail the opposite way, which is ahead.", "The wind also loses its motion across the boat, and that gives a push to the side. But the boat can hardly slide sideways, so that push does little."],
        sense: "So you can sail even with a wind that never blows in the direction you're going.",
        because: "A wing is the same thing lying flat. It sends air down and goes up. A sail stands upright, sends air back and goes ahead.",
      };
    },
    (r) => {
      const flyer = r.pick(["a wide, slow glider", "a gull", "a passenger plane"]);
      return {
        question: `Draw a huge circle around the wing of ${flyer}, far away from it, and count the momentum of the air that comes in and goes out. Where on this circle does air come in that's moving upward?`,
        right: ["In front of the wing", "The circling goes up in front of the wing and down behind it. So the air comes in rising a little and leaves sinking a little."],
        wrong: [["Nowhere, because the wing can't change the air before they meet", "The pressure around the wing reaches far out, ahead of it too. So the air starts to rise before the wing gets there.", "one-part-only"], ["Behind the wing", "Behind the wing the air goes out of the circle, and it's sinking. If it were rising there, the wing would have been pushed down.", "lost-direction"]],
        solution: ["Far away, only the stream and the circling are left.", "The circling goes with the stream above the wing, down behind it, against the stream below, and up in front.", "So the air coming in is rising, and the air going out is sinking.", "In between, the wing has pushed it down. That gives half of the lift, and the pressure on the circle gives the other half."],
        sense: "Birds that fly in a V use the places where the air behind the bird ahead is rising, just outside its wing tips.",
        because: "Follow the circling with your finger: over the top with the stream, down at the back, against the stream below, and up at the front.",
      };
    },
  ],
});

const ideas: Idea[] = [
  {
    id: "weight-above", name: "Pressure is the weight above",
    spot: "A liquid or the air is at rest, and the question is how hard it presses at some depth, or if it can stay at rest at all.",
    teach: [
      "Lay a blanket on your hand, then a second one, then ten. Your hand carries them all, but the fifth blanket from the top only carries the four above it. Water works like that too. Each layer carries what's above it and passes that on, along with its own weight.",
      "A layer of water 1 m thick has 1,000 kg over each square meter. That weighs 10,000 newtons, so each meter of depth adds 10 kPa. Three meters down that's 30, and the air on top adds its own 100. Oil is lighter, so each meter of it adds only 9.",
      "Why doesn't the width matter? Look at a watering can. The body is wide, the spout is thin, and they're joined at the bottom, yet the water stands equally high in both. So both must press equally hard down there, or one would push the other out.",
      "Now put a warm column of air next to a cold one. The cold air is heavier, so its pressure drops faster on the way up. If the two are equal at one height, they can't be equal at another, and there the air has to flow.",
    ],
    see: {
      demo: { plot: "barometer" },
      guess: "Set the air to a cold 200 K, and read off how high you have to go until the pressure is cut in half. Then set it to a hot 400 K. Will the pressure drop faster or more slowly on the way up? Guess before you look.",
      saw: "In the cold air the pressure halves every 4.1 km, but in the hot air only every 8.1 km. Cold air is denser, so each layer of it weighs more. That's why the air in a room with one cold wall and one warm wall can never come to rest.",
    },
    plan: [
      "Mark the surface, where you know the pressure.",
      "Go straight down from there to the place you want, and add ρ g h for each liquid along the way.",
      "Does the question want the air on top too, or only what the liquid adds?",
      "For a force, multiply by the area. If there are two sides, work out both and compare.",
      "Watch the units: 1,000 Pa is 1 kPa.",
    ],
    say: {
      ask: "A thin upright pipe and a wide lake are both 5 m deep. Why doesn't the lake press harder on its floor?",
      points: ["Pressure is the push on one square meter", "Each square meter carries only the column straight above it", "Both columns are 5 m high, so they weigh the same", "If they were joined at the bottom and one pressed harder, water would flow forever"],
      model: "The lake holds far more water, but it also has far more floor to carry it. Each square meter of floor carries only the column standing above it, and that's 5 m high in both cases. If I joined the two at the bottom and one pressed harder, water would run from one to the other forever, with nothing driving it. That doesn't happen.",
    },
    step: "Water at rest",
    before: { lesson: "statistical-mechanics", what: "how each layer of the air carries the weight of the layers above it" },
    make: depthPressure,
  },
  {
    id: "no-water-lost", name: "What goes in comes out",
    spot: "A flow gets narrower or wider, splits, or has to squeeze past something, and you want its speed at the new place.",
    teach: [
      "Push the plunger of a syringe in by one centimeter. The water from that wide centimeter has nowhere to go but through the needle. If the opening of the needle is 400 times smaller, a thread of water 400 cm long has to come out in the same time. So the water in the needle moves 400 times as fast as the plunger.",
      "That's the whole idea: opening × speed is the same everywhere along the pipe. If you know the widths of round pipes instead of the openings, remember that an opening goes with the square of the width. Half as wide means a quarter of the room.",
      "It works in the open too. Put a round post into a wide stream, and the water it blocks has to squeeze past beside it. Right at the surface of the post this adds as much speed as the stream has, so the water there goes twice as fast. Farther out, the extra drops off with the square of the distance from the middle: V (1 + a²/r²). At two radii it's a quarter, at three a ninth.",
    ],
    see: {
      demo: { plot: "bernoulli" },
      guess: "The water in the wide part moves at 1 m/s. Make the narrow part half as wide. How fast does the water have to go there, 2 m/s or more? Guess, then read it off below the graph.",
      saw: "It goes at 4 m/s. Half the width leaves a quarter of the opening, and what comes in has to come out. Set the speed to 2 m/s, and it becomes 8.",
    },
    plan: [
      "Say what can't get lost, which is the liters per second. If the density changes, use the kilograms.",
      "Find the opening at both places. If you have widths, square them.",
      "Set opening × speed equal at both places and solve.",
      "Next to a post, measure from its middle. It's the stream V plus the extra V a²/r².",
      "Check: narrower must mean faster.",
    ],
    say: {
      ask: "Why does the water shoot out so fast when you hold your thumb over part of a hose?",
      points: ["Nearly the same amount has to get out each second", "The opening is smaller now", "Opening × speed has to be the same all along the hose", "So the speed at the end has to be higher"],
      model: "You can hardly squeeze water, so what comes along the hose has to get out at the end in the same time. My thumb leaves only a small opening, and the same amount only gets through it if the water moves faster there. With a quarter of the opening, it has to go four times as fast as the water back in the hose.",
    },
    step: "Water does not vanish",
    before: { lesson: "fields", what: "the divergence, which counts how much flows out of a tiny box" },
    make: sameFlow,
  },
  {
    id: "ride-along", name: "Ride along with the drop",
    spot: "The flow looks the same all the time, and the question is whether the water speeds up, how much, or what pushes it.",
    teach: [
      "Think of the ramp onto a highway, with signs along it that say 40, then 60, then 80, then 100. The signs never change, but anyone driving up that ramp is stepping on the gas the whole time. The signs are the flow at fixed places, and the driver is the drop.",
      "Now with numbers. You drive at 10 m/s, and the signs ask for 0.2 m/s more with each meter. In one second you'd pass 10 of these meters, so you gain 10 × 0.2 = 2 m/s each second. Speed times the slope of the speed, that's (v · ∇) v. If you drive twice as fast on the same road, you pass the signs twice as quickly.",
      "If somebody also changes the signs while you drive, that comes on top. It's ∂v/∂t, the change at a fixed place, and the driver feels the sum of the two.",
      "Newton's law is about the driver, not the signs. So where water in a level steady flow speeds up, the pressure has to fall along its path, by ρ times this acceleration for each meter.",
    ],
    plan: [
      "Choose one drop and go along with it.",
      "How far would it get in one second at the speed it has now?",
      "How much faster is the flow per meter in that direction? Multiply the two.",
      "Does the flow at this place also change with time? Then add that.",
      "If the question asks about the push, multiply the acceleration by ρ.",
    ],
    say: {
      ask: "A river looks exactly the same today and tomorrow. How can the water in it be accelerating?",
      points: ["What stays the same is the speed at each place", "The water doesn't stay in one place", "It gets carried to places where the flow is faster or slower", "The acceleration is its speed times the slope of the speed"],
      model: "At each place the water always has the same speed, which is why the river looks the same. But no drop stays in its place. It drifts from a wide, slow part into a narrow, fast one, so its own speed grows. How quickly it grows depends on how fast it drifts and on how much the speed changes with each meter.",
    },
    step: "Go along with a drop",
    before: { lesson: "fields", what: "slopes of a field in each direction, and the symbol ∇" },
    make: ridingAlong,
  },
  {
    id: "turning-on-the-spot", name: "Turning on the spot",
    spot: "A paddle wheel, a vorticity Ω or a circulation comes up, or you're asked if water really turns while it goes straight or around.",
    teach: [
      "Lay a small cross of two straws on the water, one along the flow and one across it. The vorticity Ω is how fast the first straw turns plus how fast the second one turns, and that's all the curl measures. The cross as a whole, or a paddle wheel, spins at the average of the two, which is half of Ω.",
      "Try it in a straight river near the bank. The straw along the stream stays as it is, but the straw across it has one end in faster water, so it turns. If the speed grows by 0.3 m/s per meter, then Ω is 0.3, in water that only goes straight ahead.",
      "In a bucket turning as one block at ω, both straws turn at ω, so Ω is 2 ω.",
      "Now take a whirl where the speed falls off as 1/r. The straw along the flow follows the curve and turns at v/r. The straw pointing outward has its inner end in the faster water, so it turns the other way, just as quickly. The sum is zero, so the cross goes around and around without spinning.",
    ],
    see: {
      demo: { widget: "whirlmap" },
      guess: "Choose the whirl and put the ring next to the shaded core. The water curves as it goes through the ring. Will there be any circulation around the ring? Then slide the ring over the core.",
      saw: "Next to the core the circulation is 0, even though all the water there goes around. Over the core it isn't, because only the core turns on the spot. Outside it, the long slow side of a loop and the short fast side cancel.",
    },
    plan: [
      "Forget the path of the water, and look at one small spot in it.",
      "Take a small loop there, with two sides along the flow and two across it.",
      "Going with the water counts as plus, against it as minus. Add up speed × length.",
      "Divide by the area of the loop, and you have Ω.",
      "Check it with the two you know: a solid block gives 2 ω, a 1/r whirl gives zero.",
    ],
    say: {
      ask: "How can water turn on the spot when all of it is flowing straight ahead?",
      points: ["Near the bank the water is slower than farther out", "A paddle wheel gets pushed harder on one side than on the other", "So it spins, even though it drifts straight ahead", "Vorticity is about a small spot, not about the path"],
      model: "Put a small paddle wheel near the bank. The water on the side toward the middle of the river is faster than on the side toward the bank. So one side of the wheel gets pushed harder, and it spins while it drifts straight ahead. Turning on the spot has nothing to do with the path. It only depends on whether one side gets ahead of the other.",
    },
    step: "Does it turn on the spot?",
    before: { lesson: "flux-and-circulation", what: "the circulation around a loop, and what the curl measures" },
    make: turning,
  },
  {
    id: "one-sum", name: "One sum: pressure, motion, height",
    spot: "The same water passes two places, and its speed, height or pressure is different: a narrow pipe, a jet from a tank, water brought to rest.",
    teach: [
      "Imagine that each cubic meter of water has a wallet with three pockets: pressure, motion and height. Without friction, nothing ever gets taken out of the wallet. It only moves from one pocket to another.",
      "So what's in the pockets? One meter of height is worth 10 kPa. Motion is ½ ρ v², which is 0.5 kPa at 1 m/s, 2 at 2 m/s, 4.5 at 3 m/s and 50 at 10 m/s. The rest is pressure. Water in a level pipe that goes from 1 to 3 m/s needs 4.5 − 0.5 = 4 kPa more in the motion pocket. The height hasn't changed, so the pressure pays for all of it.",
      "In a jet from a tank, the pressure is the same at both ends, that of the air, so the height pays for the motion: ½ v² = g h. And where a stream is brought to rest, all its motion turns back into pressure.",
      "Keep two things in mind. It has to be the same flow, because another flow may have a fuller wallet. And the flow has to be steady, without friction and without a change in density.",
    ],
    see: {
      demo: { plot: "bernoulli" },
      guess: "At 1 m/s the pressure at half width is 92.5 kPa, so it has dropped by 7.5 from the 100 at full width. Now double the speed to 2 m/s. Will it drop by 15?",
      saw: "It drops by 30, so the pressure at half width falls to 70 kPa. The motion pocket holds the square of the speed, so doubling the flow costs four times the pressure.",
    },
    plan: [
      "Mark two places along the same streamline, one where you know a lot and one where you want to know something.",
      "Write p + ½ ρ v² + ρ g h for both, and cross out what's the same.",
      "If a speed is missing, get it from opening × speed first.",
      "Square each speed by itself, then subtract.",
      "Say who pays. Does the pressure rise or fall?",
    ],
    say: {
      ask: "Why is the pressure lower where a level pipe is narrow? Shouldn't squeezed water press harder?",
      points: ["The water has to go faster in the narrow part", "To speed up, it has to be pushed forward", "So the pressure behind is higher than the pressure ahead", "The pressure pays for the kinetic energy"],
      model: "The same amount of water has to get through the narrow part, so it goes faster there. Something must have sped it up, and in a level pipe that can only be the pressure, with more behind and less ahead. The narrow part is what's ahead, so it has the lower pressure. The water isn't squeezed together there, it's just faster.",
    },
    step: "What the rule says",
    before: { lesson: "conservation-of-energy", what: "how potential energy turns into kinetic energy and back" },
    make: bernoulli,
  },
  {
    id: "bent-stream", name: "A bent stream pushes back", concept: true,
    spot: "Air or water goes past a wing, a ball, a roof or a strip of paper, and the question is which way that thing gets pushed and why.",
    teach: [
      "Sit on a chair with wheels and throw a heavy ball to the left, and you roll to the right. A stream is like a long row of those balls. If something bends a stream to one side, it gets a push to the opposite side. If the stream leaves just as it came, the thing gets no push at all.",
      "So you don't need to know what happens up close. Just look at the stream before and after. A wing sends air down and gets pushed up. A sail sends air back and gets pushed ahead. Dry water closes up behind a post and flows on as before, so the post feels nothing.",
      "The pressure tells the same story from up close. To bend a stream, the pressure on the outer side of the bend has to be higher than on the inner side. In the open, the outer side is at the pressure of the room. So where the stream clings to a curved surface, the pressure is lower than that, and the surface gets pulled toward the stream.",
      "Speed alone doesn't do it. A fast straight jet in the open has the same pressure as the room.",
    ],
    see: {
      demo: { plot: "spinlift" },
      guess: "Leave the circling at 0. The graph shows the pressure on the surface of a post, once around. Where is it higher than far away? Does the stream push the post along?",
      saw: "It's +1 at the front, but it's also +1 at the back, at 180°. At the sides it's −3, both above and below. Everything has a partner on the opposite side, so there's no push along the stream and none across it. The stream leaves just as it came.",
    },
    plan: [
      "Look at the stream far in front. Which way is it going?",
      "Look at it behind the thing. Has it been turned, and to which side?",
      "The thing has pushed the stream that way, so it gets pushed the opposite way.",
      "If the stream wasn't turned or slowed, there's no push.",
      "Use Bernoulli's rule only between two places in the same flow.",
    ],
    say: {
      ask: "Your friend says: \"A wing works because the air on top has to hurry to catch up.\" What do you say?",
      points: ["Nothing makes the two bits of air meet again", "The upper one arrives well before the lower one", "The wing turns the air downward", "So the air pushes the wing up"],
      model: "It's true that the air on top is faster, but not because it has to catch up with anything. Puffs of smoke show that it gets to the back well before the air from below. What matters is that the wing turns the air downward. It pushes the air down, so the air pushes it up. Even a flat paper plane does that when it's tilted a little.",
    },
    step: "Not every fast stream",
    before: { lesson: "momentum", what: "every push goes both ways, and momentum is never lost" },
    make: bent,
  },
  {
    id: "circling-lifts", name: "A stream that also circles lifts",
    spot: "There's a wing or a spinning body in a stream, a circulation Γ, a lift per meter, or a plane that has to be held up.",
    teach: [
      "Take a wing as thin as a board, 1 m wide from front to back. Say the stream is 50 m/s, with 55 along the top and 45 along the bottom. Now go once around it. Along the top you go with the air for 1 m, and on the way back below you go against it, so you get 55 − 45 = 10. That's the circulation, Γ = 10 m²/s.",
      "Now the push. By Bernoulli's rule, the pressure below is higher by ½ × 1.2 × (55² − 45²). The bracket is 10 × 100, the difference times the sum, and half of the sum is just the 50 of the stream. So the push on this square meter is 1.2 × 50 × 10 = 600 newtons.",
      "In letters, that's the density times the stream times the circulation, F = ρ V Γ, for each meter from tip to tip. The ½ got canceled by a 2. And it takes both the stream and the circling, because either one alone gives no lift.",
    ],
    see: {
      demo: { plot: "spinlift" },
      guess: "Set the circling to 0.5 and read off the push upward. Then set it to 1. Will the push double, or will it be four times as big, since Bernoulli's rule squares the speeds?",
      saw: "It doubles, from 3.1 to 6.3. The squares of the stream and of the circling are the same above and below, so they cancel. Only stream times circling is left, and that grows in step with each of them. The push along the stream stays 0.",
    },
    plan: [
      "Is Γ given? If not, go once around and add up speed × distance, with a minus where you go against the flow.",
      "The lift on one meter is F = ρ V Γ. There's no ½ in it.",
      "Multiply by the length from tip to tip if the question asks about the whole wing.",
      "In level flight the lift equals the weight, mass × g.",
      "Use the density of the air where the plane is actually flying.",
    ],
    say: {
      ask: "Why do planes put their flaps out when they come in to land?",
      points: ["The lift has to stay as large as the weight", "The lift goes with density, speed and circulation", "Before landing, the speed is much lower", "The flaps bend the air down more, which makes the circulation stronger"],
      model: "The plane weighs the same, so it needs the same lift as before, and lift is density times speed times circulation. To land safely it has to fly slowly, so the circulation has to make up for the missing speed. The flaps make the wing more curved, so it sends the air down more steeply, and that means a stronger circulation.",
    },
    step: "Fast above, slow below",
    before: { lesson: "magnetostatics", what: "how a magnetic field circles a wire, with the same 1/r and the same sum around a loop" },
    make: lift,
  },
  {
    id: "whirls-kept", name: "Whirls ride along and keep their strength",
    spot: "A whirl gets stretched, becomes thinner, or is drawn toward a drain, and you want its new spin, its speed or the dent it makes.",
    teach: [
      "Fill a sink, stir it gently and pull the plug. A bit of pepper that hardly moves near the edge races around once it gets close to the drain. Nothing pushed it around faster. It just got closer to the middle.",
      "What it keeps is its angular momentum, so speed times distance stays the same. If it goes around at 5 cm/s when it's 20 cm out, then at 5 cm, four times closer, it goes at 20 cm/s. The distance around is four times shorter too, so it makes sixteen times as many turns per second.",
      "The same thing happens inside a whirl that gets stretched like dough. Pull it to three times its length, and its cross section shrinks to a third. All its water has moved closer to the axle, so it spins three times as fast. Ω times the cross section never changes. That number is the circulation, and it rides along with the water.",
      "Something has to pay for the fast water near the middle. At the surface the pressure is that of the air, so the height pays, and the dent is v²/(2 g). At half the distance the water is twice as fast and the dent four times as deep.",
    ],
    see: {
      demo: { plot: "drainwhirl" },
      guess: "Water goes around at 10 cm/s, 10 cm from the middle. Read off how deep the dent is 2 cm from the middle. How deep will it be at 1 cm, twice as deep?",
      saw: "It goes from 1.28 cm to 5.1 cm, four times as deep. Half the distance means twice the speed, and the dent goes with the square of the speed.",
    },
    plan: [
      "Ask whether anything twists the water. Without friction nothing does.",
      "Has it moved closer to the axle? Speed × distance stays the same.",
      "For a stretched whirl, go from the length to the cross section, since the volume stays the same. Then Ω × cross section stays the same.",
      "Is a width or a radius given? Square it to get the cross section.",
      "For the dent, use the speed at that place: v²/(2 g).",
    ],
    say: {
      ask: "How can a slow turning of the air that nobody notices become a tornado?",
      points: ["Under a thunderstorm, air gets drawn upward", "A slowly turning column gets longer and thinner", "Nothing twists it, so its angular momentum stays the same", "Its air moves closer to the axle, so it has to turn faster"],
      model: "The storm draws air up, and that stretches a wide column that's turning very slowly. It gets longer and much thinner. Nothing twists it, so it keeps its angular momentum, and since all its air moves closer to the axle, it has to turn faster. A tenth of the width means a hundred times as many turns per second. It's like a skater pulling in her arms.",
    },
    step: "Threads of turning",
    before: { lesson: "rotation", what: "angular momentum, and why a skater spins faster with her arms pulled in" },
    make: threads,
  },
];

export const coach: LessonCoach = {
  lesson: "dry-water", mistakes, ideas,
  questions: {
    // How much does water press at a depth of 30 m, on top of the pressure of the air?
    "1vslr63": {
      idea: "weight-above", level: 1,
      solution: ["Picture a column of water 30 m high with a bottom of one square meter. It holds 30 cubic meters, which is 30,000 kg.", "Gravity pulls on each kilogram with 10 newtons, so the column weighs 300,000 N.", "All of that rests on one square meter, so it's 300,000 N/m², or 300,000 Pa.", "1 kPa is 1,000 Pa, so that's 300 kPa. The question asks what the water adds to the air, so the 100 kPa of the air don't go in."],
      sense: "Ten meters of water press as hard as the whole atmosphere, so thirty meters press three times as hard.",
      typed: [
        { value: 300000, why: "That's right in pascals. The question asks for kilopascals, so divide by 1,000.", mistake: "stopped-early", work: ["1,000 × 10 × 30 = 300,000 Pa"] },
        { value: 400, why: "You added the 100 kPa of the air, but the question only asks what the water adds.", mistake: "stopped-early", work: ["300 + 100 = 400 kPa"] },
        { value: 30, why: "That counts the kilograms, not their weight. Gravity pulls on each kilogram with 10 newtons.", mistake: "formula-slipped", work: ["1,000 × 30 = 30,000", "30,000 / 1,000 = 30"] },
        { value: 200, why: "You subtracted the air. But the 300 is what the water adds by itself, so there's no air in it to take away.", mistake: "formula-slipped", work: ["300 − 100 = 200 kPa"] },
      ],
    },
    // A room has a warm wall and a cold wall. Can the air stay at rest?
    "1xldti8": {
      idea: "weight-above", level: 3,
      solution: ["In air at rest, each layer carries the air above it. So as you go up, the pressure falls by ρ g per meter.", "Cold air is denser, so going up, the pressure falls faster next to the cold wall than next to the warm wall.", "Suppose the two sides have the same pressure at the floor. Then higher up the warm side has more, and it pushes air over to the cold side.", "Now the warm side has lost air and the cold side has gained some. So near the floor, cold air flows back.", "It keeps circulating as long as the walls stay warm and cold, up along the warm wall and down along the cold one."],
      sense: "You can see it if you hold a thread over a heater under a window in winter.",
      options: [
        { mistake: "calms-down", work: ["Left alone, everything comes to rest"] },
        { mistake: "one-part-only", work: ["The air weighs next to nothing, so I leave its weight out"] },
        null,
      ],
    },
    // Water moves at 2 m/s in a pipe that narrows to one third of its area.
    rm4yp9: {
      idea: "no-water-lost", level: 1,
      solution: ["Water doesn't get lost, and you can hardly squeeze it. So the same volume passes every place each second.", "The volume passing in one second is opening × speed.", "The opening is three times smaller, so the speed has to be three times as high: 3 × 2 = 6 m/s."],
      sense: "Narrower means faster. You can feel it when you cover part of the end of a garden hose.",
      typed: [
        { value: 0.6667, why: "It's the other way around. The same amount only gets through a smaller opening if it goes faster.", mistake: "formula-slipped", work: ["2 / 3 = 0.67 m/s"] },
        { value: 18, why: "You squared the 3. That would be right if the pipe were three times narrower in width, but here you're given the area.", mistake: "formula-slipped", work: ["2 × 3² = 18 m/s"] },
        { value: 2, why: "It's the amount per second that stays the same, not the speed. The opening has changed.", mistake: "one-part-only", work: ["Nothing gets lost, so still 2 m/s"] },
      ],
    },
    // Does a leaf that drifts into the narrow part of a steady river accelerate?
    "1j8wb7n": {
      idea: "ride-along", level: 1,
      solution: ["At each place the speed has been the same for days, so ∂v/∂t is zero.", "But the leaf doesn't stay in one place. It drifts from the wide part into the narrow part.", "In the narrow part the same water has less room, so it goes faster.", "So the leaf speeds up, and that's an acceleration. It's the term (v · ∇) v, speed times the slope of the speed."],
      sense: "Something has to push the leaf forward, and that's the pressure, which is higher in the wide part than in the narrow one.",
      options: [{ mistake: "same-picture", work: ["∂v/∂t = 0, so the acceleration is 0"] }, null, { mistake: "same-picture", work: ["The flow would first have to change with time"] }],
    },
    // Does a small paddle wheel near the bank of a straight river turn?
    "11ch44t": {
      idea: "turning-on-the-spot", level: 1,
      solution: ["Look only at the small spot where the wheel is floating.", "The water is faster on the side toward the middle of the river than on the side toward the bank.", "So the blades on that side get pushed harder, and the wheel turns.", "You can check it with a loop that goes with the stream along the fast side and back against it along the slow side. The fast side wins, so something is left over."],
      sense: "The path of the water doesn't matter. What counts is whether one side gets ahead of the other.",
      options: [{ mistake: "around-means-turning", work: ["Nothing goes around, so nothing turns"] }, { mistake: "around-means-turning", work: ["It turns only where the river turns"] }, null],
    },
    // Water at 1 m/s, and at 3 m/s in the narrow part. How much lower is the pressure?
    c7azzs: {
      idea: "one-sum", level: 1,
      solution: ["The pipe is level, so the height is the same and cancels. That means p + ½ ρ v² is the same in both places.", "In the narrow part, ½ ρ v² is ½ × 1,000 × 3² = 4,500 Pa.", "In the wide part, it's ½ × 1,000 × 1² = 500 Pa.", "The pressure pays for the difference: 4,500 − 500 = 4,000 Pa, or 4 kPa."],
      sense: "That's the pressure of 40 cm of water. You could read it off with two thin upright tubes and a ruler.",
      typed: [
        { value: 2, why: "You took the difference between the speeds, 2 m/s, and squared that. Square each speed first, then subtract.", mistake: "square-last", work: ["½ × 1,000 × (3 − 1)² = 2,000 Pa = 2 kPa"] },
        { value: 8, why: "The ½ of ½ ρ v² got lost.", mistake: "formula-slipped", work: ["1,000 × (9 − 1) = 8,000 Pa = 8 kPa"] },
        { value: 4.5, why: "That would be right if the water had been at rest before. But it was already moving at 1 m/s.", mistake: "one-part-only", work: ["½ × 1,000 × 3² = 4,500 Pa = 4.5 kPa"] },
        { value: 4000, why: "That's right in pascals. The question asks for kilopascals.", mistake: "stopped-early", work: ["½ × 1,000 × (9 − 1) = 4,000 Pa"] },
      ],
    },
    // A tank has a small hole 3.2 m below the water surface.
    "1rag61r": {
      idea: "one-sum", level: 1,
      solution: ["Follow the water from the surface to the jet. The pressure at both ends is that of the air, so it cancels.", "At the surface the water hardly moves, so all the kinetic energy in the jet comes from the height: ½ ρ v² = ρ g h.", "The ρ cancels, and v² = 2 g h = 2 × 10 × 3.2 = 64.", "The square root is 8 m/s."],
      sense: "A stone that falls 3.2 m ends up just as fast.",
      typed: [
        { value: 64, why: "That's the square of the speed. You still have to take the square root.", mistake: "stopped-early", work: ["2 × 10 × 3.2 = 64"] },
        { value: 5.657, why: "The 2 got lost. It comes from the ½ of ½ ρ v².", mistake: "formula-slipped", work: ["√(10 × 3.2) = √32 = 5.66 m/s"] },
        { value: 32, why: "That's g h, the potential energy of each kilogram. It equals ½ v², so double it and take the square root.", mistake: "formula-slipped", work: ["10 × 3.2 = 32"] },
      ],
    },
    // Blow along the top side of a drooping strip of paper. Why does it rise?
    f3e684: {
      idea: "bent-stream", level: 2,
      solution: ["The stream from your mouth clings to the curved paper. It comes in level and leaves bending downward.", "To bend it down, the pressure on its outer side has to be higher than next to the paper.", "The outer side is out in the open, at the pressure of the room, so next to the paper the pressure is lower.", "The still air below the paper is at the pressure of the room, so it pushes the strip up."],
      sense: "If you let the strip hang straight and blow along it, the air is just as fast, but nothing bends, and hardly anything happens.",
      options: [null, { mistake: "fast-means-low", work: ["The breath is fast, so its pressure is low"] }, { mistake: "stream-must-push", work: ["The stream takes the paper along with it"] }],
    },
    // A stream of 4 m/s past a post with a radius of 10 cm. How fast is it 20 cm from the middle?
    "1jb66ou": {
      idea: "no-water-lost", level: 2,
      solution: ["The water that the post blocks has to squeeze past beside it, so next to the post it goes faster than the stream.", "Right at the surface, this adds a second V. Farther out, it drops off with the square of the distance from the middle: V a²/r².", "Here a is 10 cm and r is 20 cm, so a/r = ½, and its square is ¼.", "The speed is 4 × (1 + ¼) = 5 m/s."],
      sense: "It's between the 4 m/s of the stream far away and the 8 m/s right at the surface.",
      typed: [
        { value: 8, why: "That's the speed right at the surface, 10 cm from the middle. The question asks about a place farther out.", mistake: "wrong-distance", work: ["2 × 4 = 8 m/s"] },
        { value: 6, why: "You left out the square. The extra speed drops off with the square of the distance.", mistake: "grows-evenly", work: ["4 × (1 + ½) = 6 m/s"] },
        { value: 1, why: "That's only what the post adds. The stream itself is there too.", mistake: "one-part-only", work: ["4 × ¼ = 1 m/s"] },
        { value: 4.444, why: "You added the radius to the 20 cm, but they're already measured from the middle.", mistake: "wrong-distance", work: ["r = 30 cm", "4 × (1 + 1/9) = 4.44 m/s"] },
      ],
    },
    // How much greater is the pressure at the very front of a post, where the water is at rest?
    "7sghrj": {
      idea: "one-sum", level: 1,
      solution: ["Follow the streamline that runs right into the front of the post. Its height doesn't change, so p + ½ ρ v² stays the same along it.", "Far away the water moves at 4 m/s, so there ½ ρ v² is ½ × 1,000 × 4² = 8,000 Pa.", "At the front the speed is zero, so all of that has turned into pressure.", "The pressure is higher by 8,000 Pa, or 8 kPa."],
      sense: "That's the pressure of 80 cm of water. Pilots use this rule to read their airspeed.",
      typed: [
        { value: 16, why: "The ½ of ½ ρ v² got lost.", mistake: "formula-slipped", work: ["1,000 × 4² = 16,000 Pa = 16 kPa"] },
        { value: 2, why: "The speed has to be squared. Going twice as fast gives four times the pressure.", mistake: "grows-evenly", work: ["½ × 1,000 × 4 = 2,000 Pa = 2 kPa"] },
        { value: 8000, why: "That's right in pascals. The question asks for kilopascals.", mistake: "stopped-early", work: ["½ × 1,000 × 4² = 8,000 Pa"] },
      ],
    },
    // What does someone see who watches the air pass the wing?
    "11dd6rs": {
      idea: "bent-stream", level: 3,
      solution: ["Far away, only the stream and the circling are left. The circling goes with the stream above the wing, down behind it, and up in front of it.", "So the air coming in is rising a little, and the air going out is sinking a little.", "In between, the wing has turned it from rising to sinking, so it must have pushed the air down.", "The air pushes the wing up with the same force. This is one half of the lift, and the pressure on a huge circle around the wing gives the other half."],
      sense: "To get a push up, the air has to gain downward motion. If its motion along the stream changed instead, the push would be along the stream.",
      options: [{ mistake: "lost-direction", work: ["The air gets faster backward, so the wing is lifted"] }, null, { mistake: "stream-must-push", work: ["The air hands its motion over to the wing"] }],
    },
    // Air of 1.2 kg/m³ meets a wing at 50 m/s, with a circulation of 10 m²/s.
    "1au37po": {
      idea: "circling-lifts", level: 1,
      solution: ["The lift on each meter of a wing is F = ρ V Γ, the density times the speed of the stream times the circulation.", "1.2 × 50 = 60.", "60 × 10 = 600 newtons on each meter of the wing."],
      sense: "Picture a wing 1 m wide with the air at 55 m/s above and 45 below. Bernoulli's rule gives ½ × 1.2 × (55² − 45²), which is also 600.",
      typed: [
        { value: 300, why: "There's no ½ here. The ½ from Bernoulli's rule gets canceled by a factor of 2 along the way.", mistake: "formula-slipped", work: ["½ × 1.2 × 50 × 10 = 300 N"] },
        { value: 30000, why: "You squared the speed, as in ½ ρ v². It only comes in once here, because the other speed is hidden in Γ.", mistake: "formula-slipped", work: ["1.2 × 50² × 10 = 30,000"] },
        { value: 500, why: "The density of the air got lost.", mistake: "one-part-only", work: ["50 × 10 = 500"] },
        { value: 12, why: "The speed got lost. In still air there's no lift.", mistake: "one-part-only", work: ["1.2 × 10 = 12"] },
      ],
    },
    // A thin rod of dry water spins and is stretched to twice its length.
    "133cu95": {
      idea: "whirls-kept", level: 1,
      solution: ["You can't squeeze water, so the volume of the rod stays the same. Twice the length means half the cross section.", "Without friction nothing twists the rod, so Ω times its cross section stays the same.", "With half the cross section, Ω has to double, and so does the spin."],
      sense: "All the water in the rod has moved closer to the axle, like a skater's arms.",
      options: [{ mistake: "one-part-only", work: ["Twice as long, so half the spin for each piece"] }, null, { mistake: "spin-stays", work: ["No friction, so nothing changes"] }],
    },
  },
};
