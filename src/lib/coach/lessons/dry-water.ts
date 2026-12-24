/** The coach of "Water without friction". The model for all coaches is newtons-laws.ts. */
import { area, fromCases, moving, solve } from "../tools";
import type { Idea, LessonCoach, Level, Made, Mistake } from "../types";
import { capital, num, PEOPLE, round } from "../write";
import type { Random } from "../random";

const mistakes: Mistake[] = [
  {
    id: "more-water-presses-more", habit: "names", name: "More water presses harder",
    thinking: "A lake holds enormously more water than a pipe, so it should press harder on its floor. In all, it does. The step that slips is the one from the whole weight to the push on each square meter.",
    why: [
      "Look at a watering can. The body is wide, the spout is thin, and at the bottom they are joined. If the wide side pressed harder, it would drive water up the spout until it ran out. It never does. The water stands equally high on both sides.",
      "A wide lake has more water, but it also has more floor to carry it. Each square meter of floor carries only the column that stands straight above it.",
    ],
    fix: "Think of one square meter of floor and the column above it. How high is it, and how heavy is the liquid? Nothing else counts.",
    always: "Only the depth and the liquid count, not how much there is.",
  },
  {
    id: "calms-down", habit: "everyday", name: "Everything calms down in the end",
    thinking: "Stirred tea stops, a splash settles, a draft dies when the window is shut. Left alone for long enough, water and air seem to come to rest by themselves, so you expected it here as well.",
    why: [
      "Tea comes to rest because rubbing eats up its motion and nobody puts in any more. Now take a pot of soup on a warm stove. It goes on turning over for as long as the stove is on, however long you wait.",
      "And if there is no rubbing at all, as in dry water, nothing is left that could stop a whirl. It goes on for ever.",
    ],
    fix: "Ask two things. What could slow the motion down here? And is there something that keeps driving it?",
    always: "Rest needs a reason. Name what stops the motion.",
  },
  {
    id: "squeezed-presses-harder", habit: "everyday", name: "Squeezed water presses harder",
    thinking: "When you are squeezed in a crowd, it presses on you from all sides. A narrow pipe seems to squeeze the water in the same way, so the pressure there should be higher.",
    why: [
      "Follow one drop into the narrow part. It gets faster there. So something must push it forward, and that can only be a higher pressure behind it than in front of it. The narrow part lies in front.",
      "Old motorcycles use it. Where the air channel of the carburetor is narrowest, the pressure is so low that gasoline is sucked in through a little hole.",
    ],
    fix: "Ask first whether the water runs at all. At rest only the depth counts, not the room. In a stream, find where it runs faster, and remember who has to pay for that speed: the pressure.",
    always: "At rest only depth counts. Along a level stream, faster means less pressure.",
  },
  {
    id: "square-last", habit: "sums", name: "Put the speeds together before squaring",
    thinking: "You added or subtracted the two speeds as they are, and the squares came in afterwards or not at all. It looks like the same sum in another order, and it is shorter.",
    why: [
      "Try it with 3 and 1. Their squares are 9 and 1, and these differ by 8. The numbers themselves differ by 2, and the square of that is only 4.",
      "Think of what it costs. To bring a cubic meter of water from 0 to 1 m/s takes 500 joules. From 9 to 10 m/s it takes 9,500. The gain in speed is the same, but speeding up fast water costs far more.",
    ],
    fix: "Work out ½ ρ v² for each speed by itself. Add or subtract only then.",
    always: "Square each speed first, then add or subtract.",
  },
  {
    id: "grows-evenly", habit: "scaling", name: "Let it grow evenly",
    thinking: "Twice as much of one thing gives twice as much of the other. That is true so often, for prices and for distances, that you used it here too. But in this rule a square is hidden.",
    why: [
      "A pizza that is twice as wide is four times as much pizza. The opening of a pipe goes the same way. Half the width leaves only a quarter of the opening, so the water must run four times as fast.",
      "Energy of motion has a square in it as well. At 2 m/s a cubic meter of water holds 2,000 joules, and at 4 m/s it holds 8,000.",
    ],
    fix: "Ask what the rule really holds: the width or the area, the speed or its square. Only then scale it.",
    always: "Double one thing in the formula and see what it really does.",
  },
  {
    id: "same-picture", habit: "viewpoint", name: "Nothing changes here, so nothing speeds up",
    thinking: "At every place the flow is always the same, and a photo now looks like one an hour later. From there it is a short step to say that nothing in it speeds up.",
    why: [
      "Stand beside a waterslide. At each spot the water always has the same speed, all day long. And yet every drop starts slowly at the top and arrives fast at the bottom. The spot stays the same, but the drop does not stay at the spot.",
      "Newton's law is about a lump of water with a mass. A place in the river has no mass. So ask what happens to the lump.",
    ],
    fix: "Go along with one drop. How fast is the water where it is now, and how fast is it where the drop will be a moment later?",
    always: "Ride with the drop: its speed times the slope of the speed.",
  },
  {
    id: "around-means-turning", habit: "names", name: "Took going around for turning on the spot",
    thinking: "What goes around in a circle turns, and what goes straight ahead does not. In daily talk both are called turning, and a whirl looks like a wheel. So the two are easily taken for one.",
    why: [
      "Walk in a circle around a table, but keep facing the same window. You go around and do not turn. Now stand still and turn on your heels. You turn and go nowhere.",
      "A cork that floats near the bank of a straight river spins as it drifts, because the water on one side of it runs faster than on the other. What counts is whether one side is pushed ahead of the other.",
    ],
    fix: "Lay a small cross of two straws on the water. For each straw ask which end runs ahead. The vorticity is both turns together.",
    always: "Watch the paddle wheel itself, not the path it takes.",
  },
  {
    id: "fast-means-low", habit: "limits", name: "Fast air always has low pressure",
    thinking: "You remembered that fast goes with low pressure. Along one stream that is true. Here it was used where the fast air and the still air are not the same stream, or where the speed alone does not decide.",
    why: [
      "Think of the jet of a fan, out in the open. If its pressure were lower than that of the room, the room would press it together as soon as it left the fan. That does not happen. A straight jet in the open has just the pressure of the room.",
      "The fan has given this air an energy that the air of the room never had. So the sum of pressure and motion is larger in the jet, and the rule cannot compare the two.",
    ],
    fix: "Compare only places that the same air passes one after the other. For a jet in the open, ask which way it is bent.",
    always: "Bernoulli compares places along one stream, not two different streams.",
  },
  {
    id: "lost-direction", habit: "direction", name: "Lost which way it points",
    thinking: "You had the right pieces, and one of them points another way than you took it. In words and in formulas an arrow looks like any other number, so its direction is lost quickly.",
    why: [
      "Walk once around a block in a strong wind. On one street it pushes you along, and on the way back it is against you. If you counted both as help, a walk around the block would be a free ride.",
      "It is the same with a wing. The air holds it up, so the wing must push the air down. A wing that threw the air backward would be driven forward like a propeller, and nothing would hold it up.",
    ],
    fix: "Draw an arrow for each piece. What goes with you counts plus, and what goes against you counts minus. A push up needs air that is sent down.",
    always: "Draw the arrow first, then write the number with its sign.",
  },
  {
    id: "spin-stays", habit: "names", name: "Took the spin for the turning momentum",
    thinking: "Nothing twists the water, so something must stay the same. That is right. You took the spin or the speed for it, because that is what one sees.",
    why: [
      "Sit on an office chair with your arms out, let somebody turn you, and pull your arms in. Nobody twists you, and yet you spin faster. What stays the same is the turning momentum: mass, times speed, times distance from the axle.",
      "So water that comes closer to the axle has to run faster. A bathtub shows it. The water is lazy at the edge and quick beside the drain.",
    ],
    fix: "Ask whether the water has come closer to the axle. Speed times distance stays the same, so closer means faster.",
    always: "Speed times distance stays the same. The spin does not.",
  },
  {
    id: "wrong-distance", habit: "reading", name: "Measured from the wrong place",
    thinking: "You used the right formula and a true distance from the question, but one that begins at another place than the formula means. In the text both of them are just meters.",
    why: [
      "Depth begins at the surface. In a tank with 5 m of water, a hole 1 m above the ground lies 4 m deep. If you put in the 1, the lowest hole would give the weakest jet. A leaking barrel shows the opposite.",
      "Around a post the distance r begins in the middle of the post and not at its skin. Right at the skin r is not zero. It is the radius.",
    ],
    fix: "Make a small sketch, and mark the point where the formula begins to count. Then put in the distance from there.",
    always: "Where does this distance begin? Mark that point first.",
  },
  {
    id: "one-part-only", habit: "part", name: "Counted only one part",
    thinking: "One thing stands out in the question, and you worked with that. The others are quiet and easy to miss: the air on top, the weight of the air itself, the stream that was there already, or a second change at the same time.",
    why: [
      "Air is a good example, because it feels like nothing. But the air in a living room weighs about as much as a grown person, and the air above a small table presses on it with the weight of several cars.",
      "Or take a roll of dough. Pull it longer, and it also gets thinner. If you see only the first of the two, you go wrong about everything that depends on both.",
    ],
    fix: "Write down every part first. Then cross out only what is really zero, or the same at both places.",
    always: "Write every part first, and cross out only what is truly zero.",
  },
  {
    id: "stopped-early", habit: "reading", name: "True, but not what was asked",
    thinking: "What you worked out is true. But it is a number from the middle of the way, or it has another unit than the question wants, or it answers a question that lies right beside this one. It feels like the answer because it took some work to get there.",
    why: [
      "Units show it. 3,000 pascals and 3 kilopascals are the same pressure, but only one of them is asked for. And 64 m²/s² is not a speed. It is the square of one.",
      "Names show it too. You need the speed in the narrow pipe to find the pressure there, but a speed is not a pressure.",
    ],
    fix: "Say what your number is, with its unit. Then read the last sentence of the question again.",
    always: "Name your number and its unit, then read the question once more.",
  },
  {
    id: "formula-slipped", habit: "sums", name: "One piece of the formula slipped",
    thinking: "You had the right idea. Then one piece slipped: a half or the g got lost, a number went in with the wrong unit or from the wrong place, something went above the line that belongs below it, or two numbers were put together in the wrong way.",
    why: [
      "An extreme case finds most of these. Make a pipe a thousand times narrower. The water in it must get faster and not slower. If your formula says the opposite, it stands on its head.",
      "The other test is a case that you know. A stone that falls 5 m arrives with 10 m/s, so the jet from a hole 5 m deep must leave with 10 m/s as well. If your way gives 7 or 100, a 2 or a root has gone missing.",
    ],
    fix: "Say the formula in words before you put in numbers. Then try it on a case that you know.",
    always: "Test the formula on a case that you know.",
  },
  {
    id: "stream-must-push", habit: "everyday", name: "A stream always pushes things along",
    thinking: "Wade into a river and it pushes at your legs. Put your hand out of a car window and the air pushes it back. So it seems that every stream pushes whatever it meets along with it.",
    why: [
      "Your legs are right. But look behind your leg: there is a wake full of whirls, and those come from friction. Without friction the water closes behind the leg just as it parted in front. Then it presses from behind as hard as from the front.",
      "And what a stream does to a thing beside it depends on how the stream is bent. A stream that is bent toward a thing pulls it in, and does not push it away.",
    ],
    fix: "Ask how the stream has changed after it has passed. The thing gets the opposite push. If nothing has changed, there is none.",
    always: "Compare the stream before and after. No change, no push.",
  },
  {
    id: "neighbors-must-meet", habit: "cause", name: "The air must catch up with its neighbor",
    thinking: "Two bits of air part at the front of a wing. The way over the top looks longer, so the upper bit seems to have to hurry in order to meet the other one at the back. Many books have said so.",
    why: [
      "Nothing ties the two bits together. No string runs between them, and neither can know where the other one is. With puffs of smoke in a wind tunnel you see that they do not meet. The upper one is well ahead at the back edge.",
      "And look at a paper plane. Its wings are flat, so both ways are equally long, and it flies.",
    ],
    fix: "Do not ask how long the way is. Ask which way the wing sends the air. If the air sinks behind it, there is lift.",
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
    const about = ` Each cubic meter of ${rho === 1000 ? "" : "the "}${liquid} has ${num(rho)} kg.`;
    const other = { value: 10 * h, why: `That would be right for fresh water with 1,000 kg in each cubic meter. This ${liquid} has ${num(rho)}.`, mistake: "formula-slipped", work: [`1,000 × 10 × ${num(h)} = ${num(10000 * h)} Pa = ${num(10 * h)} kPa`] };
    if (kind === 0) return {
      question: `How much does the ${liquid} press at a depth of ${num(h)} m in ${where}, on top of the pressure of the air?${about} Take g = 10 and give it in kilopascals.`,
      right: { value: p, why: `${num(rho)} × 10 × ${num(h)} = ${num(rho * g * h)} Pa, or ${num(p)} kPa.` },
      wrong: [
        { value: rho * g * h, why: "That is right in pascals. The question wants kilopascals, so divide by 1,000.", mistake: "stopped-early", work: [`${num(rho)} × 10 × ${num(h)} = ${num(rho * g * h)} Pa`] },
        { value: p + 100, why: "You added the 100 kPa of the air. The question asks only for what the liquid adds.", mistake: "stopped-early", work: [`${num(p)} + 100 = ${num(p + 100)} kPa`] },
        { value: p / 10, why: "You left out g. Kilograms do not press by themselves. Each one is pulled down with 10 newtons.", mistake: "formula-slipped", work: [`${num(rho)} × ${num(h)} = ${num(rho * h)}`, `${num(rho * h)} / 1,000 = ${num(p / 10)}`] },
        ...(rho === 1000 ? [] : [other]),
      ],
      typed: { unit: "kPa", hint: "How heavy is a column with a bottom of one square meter that reaches up to the surface?" },
      solution: [`Think of an upright column ${num(h)} m high with a bottom of 1 m². It holds ${num(rho)} × ${num(h)} = ${num(rho * h)} kg.`, `Each kilogram is pulled down with 10 N, so it weighs ${num(rho * g * h)} N.`, `That stands on one square meter: ${num(rho * g * h)} Pa, or ${num(p)} kPa.`],
      sense: `Water adds 10 kPa for each meter. ${rho === 1000 ? `In ${num(h)} m that makes ${num(p)}.` : `This liquid is ${rho < 1000 ? "lighter" : "a little heavier"}, so it adds ${num(rho / 100)} kPa for each meter.`}`,
      proof: () => stack([[rho, h]]) / 1000,
    };
    if (kind === 1) return {
      question: `The air presses on ${where} with 100 kPa. How large is the whole pressure at a depth of ${num(h)} m?${about} Take g = 10 and give it in kilopascals.`,
      right: { value: 100 + p, why: `The ${liquid} adds ${num(rho)} × 10 × ${num(h)} = ${num(rho * g * h)} Pa, or ${num(p)} kPa, to the 100 of the air.` },
      wrong: [
        { value: p, why: `That is the part of the ${liquid} alone. The air on top of it presses too, all the way down.`, mistake: "one-part-only", work: [`${num(rho)} × 10 × ${num(h)} = ${num(rho * g * h)} Pa = ${num(p)} kPa`] },
        { value: 100 - p, why: "Going down, the pressure must grow, for there is more and more to carry.", mistake: "lost-direction", work: [`100 − ${num(p)} = ${num(100 - p)} kPa`] },
        { value: 100 + rho * g * h, why: "Pascals and kilopascals were added. Turn the pascals into kilopascals first.", mistake: "formula-slipped", work: [`100 + ${num(rho * g * h)} = ${num(100 + rho * g * h)}`] },
      ].filter((w) => w.value > 0),
      typed: { unit: "kPa", hint: "Two things stand on each square meter down there: the liquid and the air above it." },
      solution: [`The ${liquid} above one square meter weighs ${num(rho)} × 10 × ${num(h)} = ${num(rho * g * h)} N. That is ${num(p)} kPa.`, "The air stands on top of it and adds its 100 kPa.", `Together ${num(p)} + 100 = ${num(p + 100)} kPa.`],
      sense: p > 100 ? "Here the liquid adds more than the whole atmosphere." : `The air is ${p < 20 ? "by far " : ""}the larger part here, though nobody feels it.`,
      proof: () => (stack([[rho, h]]) + 100000) / 1000,
    };
    const what = r.pick(["A gauge", "A diving robot's gauge", "A sensor on a rope"]);
    return {
      question: `${what} in ${where} shows ${num(p)} kPa more than at the surface.${about} How deep is it? Take g = 10.`,
      right: { value: h, why: `Each meter adds ${num(rho)} × 10 = ${num(rho * g)} Pa, or ${num(rho / 100)} kPa. And ${num(p)} / ${num(rho / 100)} = ${num(h)} m.` },
      wrong: [
        { value: p, why: "That would be 1 kPa for each meter. You left out g, the pull of 10 N on every kilogram.", mistake: "formula-slipped", work: [`${num(p * 1000)} / 1,000 = ${num(p)}`] },
        { value: (p - 100) / (rho / 100), why: "You took away the pressure of the air. But the count begins at the surface, so the air is left out already.", mistake: "formula-slipped", work: [`${num(p)} − 100 = ${num(p - 100)}`, `${num(p - 100)} / ${num(rho / 100)} = ${num((p - 100) / (rho / 100))} m`] },
        { value: (p + 100) / (rho / 100), why: "You added the pressure of the air. But what is shown is only what comes on top of it.", mistake: "formula-slipped", work: [`${num(p)} + 100 = ${num(p + 100)}`, `${num(p + 100)} / ${num(rho / 100)} = ${num((p + 100) / (rho / 100))} m`] },
        ...(rho === 1000 ? [] : [{ value: p / 10, why: `You counted 10 kPa for each meter, as for fresh water. Here a meter adds ${num(rho / 100)} kPa.`, mistake: "formula-slipped", work: [`${num(p)} / 10 = ${num(p / 10)} m`] }]),
      ].filter((w) => w.value > 0),
      typed: { unit: "m", hint: "By how many kilopascals does the pressure grow with each meter?" },
      solution: [`A layer one meter thick has ${num(rho)} kg over each square meter. It weighs ${num(rho * g)} N, so it adds ${num(rho / 100)} kPa.`, `To get ${num(p)} kPa it takes ${num(p)} / ${num(rho / 100)} = ${num(h)} such layers.`, `The depth is ${num(h)} m.`],
      sense: rho === 1000 ? "A diver's rule of thumb says: ten meters of water press as much as the whole atmosphere." : `To press as much as the whole atmosphere it takes 10 m of fresh water. Of this liquid it takes ${num(10000 / rho)} m.`,
      proof: () => solve((d) => stack([[rho, d]]) - p * 1000, 0, 500),
    };
  }
  if (level === 2) {
    const kind = r.int(0, 3);
    if (kind === 0) {
      const [top, rho1, bottom, rho2] = r.pick([["gasoline", 750, "water", 1000], ["olive oil", 900, "water", 1000], ["water", 1000, "glycerin", 1260], ["diesel oil", 850, "water", 1000], ["crude oil", 880, "salt water", 1100]] as const);
      const h1 = r.pick([0.5, 1, 1.5, 2, 3, 4, 5]), h2 = r.pick([0.2, 0.5, 1, 1.5, 2, 3]), p1 = (rho1 * h1) / 100, p2 = (rho2 * h2) / 100, p = p1 + p2, heavy = (rho2 * (h1 + h2)) / 100;
      return {
        question: `In a storage tank a layer of ${top}, ${num(h1)} m thick, floats on ${num(h2)} m of ${bottom}. The densities are ${num(rho1)} and ${num(rho2)} kg/m³. How much do the two press on the floor together, in kilopascals? Take g = 10 and leave out the air.`,
        right: { value: p, why: `The ${top} adds ${num(p1)} kPa and the ${bottom} ${num(p2)} kPa. The floor carries both: ${num(p)} kPa.` },
        wrong: [
          { value: p2, why: `Only the ${bottom} touches the floor, but the ${top} stands on the ${bottom} and presses through it.`, mistake: "one-part-only", work: [`${num(rho2)} × 10 × ${num(h2)} = ${num(p2 * 1000)} Pa = ${num(p2)} kPa`] },
          { value: p1, why: `That is what the ${top} presses on the ${bottom}. On the way down the ${bottom} adds its own weight.`, mistake: "one-part-only", work: [`${num(rho1)} × 10 × ${num(h1)} = ${num(p1 * 1000)} Pa = ${num(p1)} kPa`] },
          { value: heavy, why: `You took the whole height as ${bottom}. The upper layer has another density.`, mistake: "formula-slipped", work: [`${num(rho2)} × 10 × ${num(h1 + h2)} = ${num(heavy * 1000)} Pa = ${num(heavy)} kPa`] },
          { value: p * 1000, why: "That is in pascals. The question wants kilopascals.", mistake: "stopped-early", work: [`${num(p1 * 1000)} + ${num(p2 * 1000)} = ${num(p * 1000)} Pa`] },
        ],
        typed: { unit: "kPa", hint: "One square meter of floor carries everything that stands straight above it. Take the layers one after the other." },
        solution: [`One square meter of floor carries a column of two parts.`, `The ${top}: ${num(rho1)} × 10 × ${num(h1)} = ${num(p1 * 1000)} Pa.`, `The ${bottom}: ${num(rho2)} × 10 × ${num(h2)} = ${num(p2 * 1000)} Pa.`, `Together ${num(p * 1000)} Pa, or ${num(p)} kPa.`],
        sense: `If all of it were ${bottom}, it would be ${num(heavy)} kPa. The upper layer is lighter, so it is less.`,
        proof: () => stack([[rho1, h1], [rho2, h2]]) / 1000,
      };
    }
    if (kind === 1) {
      const [hatch, A] = r.pick([["The window of an aquarium", 0.5], ["The window of an aquarium", 2], ["A small gate in a dam", 0.2], ["A small gate in a dam", 1.5], ["The hatch of a diving capsule", 0.4], ["The hatch of a diving capsule", 0.8], ["The porthole of a submarine", 0.05]] as const);
      const h = hatch.includes("aquarium") ? r.pick([2, 3, 4, 5, 6]) : hatch.includes("dam") ? r.pick([5, 8, 12, 15, 20, 30]) : r.pick([10, 20, 30, 40, 60, 80]), p = 10 * h, F = p * A;
      return {
        question: `${hatch} has an area of ${num(A)} m². Its middle lies ${num(h)} m below the surface of the water, and on its other side there is air at the usual pressure. With how many kilonewtons is it pushed toward the dry side? Take 1,000 kg/m³ for the water, and g = 10.`,
        right: { value: F, why: `The water presses with ${num(p)} kPa more than the air on the other side. On ${num(A)} m² that is ${num(p)} × ${num(A)} = ${num(F)} kN.` },
        wrong: [
          { value: p, why: `That is the pressure in kilopascals, the push on one square meter. The area here is ${num(A)} m².`, mistake: "stopped-early", work: [`1,000 × 10 × ${num(h)} = ${num(p * 1000)} Pa = ${num(p)} kPa`] },
          { value: (p + 100) * A, why: "The air presses on the surface of the water, but also on the dry side. These two cancel.", mistake: "one-part-only", work: [`${num(p)} + 100 = ${num(p + 100)} kPa`, `${num(p + 100)} × ${num(A)} = ${num((p + 100) * A)} kN`] },
          { value: F / 10, why: "You left out g. Each kilogram of water is pulled down with 10 newtons.", mistake: "formula-slipped", work: [`1,000 × ${num(h)} × ${num(A)} = ${num(1000 * h * A)}`, `${num(1000 * h * A)} / 1,000 = ${num(F / 10)}`] },
          { value: p / A, why: "You divided by the area. A larger area is pushed harder, not less.", mistake: "formula-slipped", work: [`${num(p)} / ${num(A)} = ${num(p / A)}`] },
        ],
        typed: { unit: "kN", hint: "First the pressure that the water adds at this depth. Then: pressure is the push on each square meter." },
        solution: [`At ${num(h)} m the water adds 1,000 × 10 × ${num(h)} = ${num(p * 1000)} Pa, or ${num(p)} kPa.`, "The air presses from both sides: through the water on one side, and directly on the other. So it cancels.", `Pressure is the push on each square meter. On ${num(A)} m² it is ${num(p)} × ${num(A)} = ${num(F)} kN.`],
        sense: `That is the weight of ${num(F * 100)} kg. How much water the ${hatch.includes("aquarium") ? "aquarium" : hatch.includes("dam") ? "lake" : "sea"} holds does not come in at all.`,
        proof: () => stack([[1000, h]]) * A / 1000,
      };
    }
    if (kind === 2) {
      const H = r.pick([20, 25, 30, 35, 40, 45, 50]), tap = r.pick([2, 3, 5, 6, 8, 9, 12, 15]), p = 10 * (H - tap), who = r.pick(PEOPLE);
      return {
        question: `The water in the tank of a water tower stands ${H} m above the street. ${who}'s kitchen tap is ${tap} m above the street. All taps are closed. How much more than the air does the water press in this tap? Take g = 10 and give it in kilopascals.`,
        right: { value: p, why: `The surface is ${H} − ${tap} = ${H - tap} m above the tap, and each meter of water gives 10 kPa.` },
        wrong: [
          { value: 10 * H, why: `You counted from the street. But only the water above the tap presses on it, and that is ${H - tap} m.`, mistake: "wrong-distance", work: [`1,000 × 10 × ${H} = ${num(10000 * H)} Pa = ${num(10 * H)} kPa`] },
          { value: 10 * tap, why: `You took the height of the tap above the street. What counts is how far the tap lies below the surface of the water.`, mistake: "wrong-distance", work: [`1,000 × 10 × ${tap} = ${num(10000 * tap)} Pa = ${num(10 * tap)} kPa`] },
          { value: 10 * (H + tap), why: "You added the two heights. The tap is higher than the street, so it lies less deep below the surface, not deeper.", mistake: "lost-direction", work: [`${H} + ${tap} = ${H + tap} m`, `${H + tap} × 10 = ${num(10 * (H + tap))} kPa`] },
          { value: H - tap, why: "That is the height in meters. Each meter of water adds 10 kPa.", mistake: "stopped-early", work: [`${H} − ${tap} = ${H - tap}`] },
        ],
        typed: { unit: "kPa", hint: "Depth is measured from the surface of the water, wherever that is." },
        solution: [`The pipes are full of water at rest, all the way up to the tank.`, `The tap lies ${H} − ${tap} = ${H - tap} m below the surface in the tank.`, `Each meter adds 1,000 × 10 = 10,000 Pa, or 10 kPa. So it is ${num(p)} kPa.`],
        sense: "The higher the floor, the weaker the water comes. And neither the size of the tank nor the width of the pipes matters while nothing flows.",
        proof: () => (stack([[1000, H]]) - stack([[1000, tap]])) / 1000,
      };
    }
    const k = r.pick([2, 3, 4, 5]), h = r.pick([1.5, 2, 2.5, 3, 4, 5, 6]), p = 10 * h, wide = r.chance(0.5);
    const [a, b] = r.pick([["pond", "shaft"], ["pool", "tube"], ["tank", "pipe"], ["basin", "well"]] as const);
    return {
      question: wide ? `In an upright ${b} the water stands ${num(h)} m high and presses on the bottom with ${num(p)} kPa. A round ${a} beside it is just as deep but ${k} times as wide. How much does the water press on its bottom?` : `A round ${a} is ${num(h)} m deep. Its water presses on the bottom with ${num(p)} kPa. In an upright ${b} beside it, ${k} times narrower, the water stands just as high. How much does it press on the bottom there?`,
      right: { text: `${num(p)} kPa`, value: p, why: "Both are equally deep, so on each square meter stands a column of the same height." },
      wrong: wide
        ? [
          { text: `${num(p * k * k)} kPa`, value: p * k * k, why: `The ${a} does hold ${k * k} times as much water. But its bottom is ${k * k} times as large as well.`, mistake: "more-water-presses-more", work: [`${num(p)} × ${k * k} = ${num(p * k * k)}`] },
          { text: `${num(p * k)} kPa`, value: p * k, why: "How wide it is does not come in. Each square meter carries only what stands straight above it.", mistake: "more-water-presses-more", work: [`${num(p)} × ${k} = ${num(p * k)}`] },
          { text: `${num(p / k)} kPa`, value: p / k, why: `The water in the ${a} has more room, but none of it is carried by the sides. Each column stands on its own floor.`, mistake: "squeezed-presses-harder", work: [`${num(p)} / ${k} = ${num(p / k)}`] },
        ]
        : [
          { text: `${num(p / (k * k))} kPa`, value: p / (k * k), why: `The ${b} does hold ${k * k} times less water. But its bottom is ${k * k} times smaller as well.`, mistake: "more-water-presses-more", work: [`${num(p)} / ${k * k} = ${num(p / (k * k))}`] },
          { text: `${num(p / k)} kPa`, value: p / k, why: "How narrow it is does not come in. Each square meter carries only what stands straight above it.", mistake: "more-water-presses-more", work: [`${num(p)} / ${k} = ${num(p / k)}`] },
          { text: `${num(p * k)} kPa`, value: p * k, why: "Resting water does not press harder because it stands in a narrow place. Only the height above counts.", mistake: "squeezed-presses-harder", work: [`${num(p)} × ${k} = ${num(p * k)}`] },
        ],
      solution: ["Cut out a column with a bottom of one square meter, once in each of them. In thought you can make the column as thin as you like, so that it fits.", `Both columns are ${num(h)} m high and filled with water, so they weigh the same for each square meter.`, `So the pressure is the same: ${num(p)} kPa.`],
      sense: "Join the two at the bottom with a hose. If one pressed harder, water would run over by itself, for ever.",
      proof: () => { const A = wide ? k * k : 1 / (k * k); return (stack([[1000, h]]) * A) / A / 1000; },
    };
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const [place, inside, light, heavy, heights] = r.pick([["A factory chimney", "the hot gas in it", [0.6, 0.7, 0.75, 0.8], 1.25, [30, 40, 50, 60, 80, 100]], ["The chimney of a stove", "the warm gas in it", [0.8, 0.9, 1], 1.3, [5, 6, 8, 10, 12]], ["The staircase of a tall house in winter", "the warm air in it", [1.2], 1.35, [15, 20, 30, 40, 60]], ["A mine shaft in winter", "the warm air in it", [1.18, 1.2], 1.3, [50, 80, 100, 150]]] as const);
    const rho = r.pick(light), H = r.pick(heights), out = heavy * g * H, within = rho * g * H, d = out - within;
    return {
      question: `${place} is ${H} m high and open at the top. For ${inside} take ${num(rho)} kg/m³, and for the cold air outside ${num(heavy)} kg/m³. At the top the pressure is the same inside and outside. By how many pascals is the pressure at the bottom greater outside than inside? Take g = 10.`,
      right: { value: d, why: `Going down, the pressure grows by ${num(out)} Pa outside and only by ${num(within)} Pa inside. The difference is ${num(d)} Pa.` },
      wrong: [
        { value: out, why: "That is how much the outside air adds on the way down. What is inside has weight as well, and it adds its own part.", mistake: "one-part-only", work: [`${num(heavy)} × 10 × ${H} = ${num(out)} Pa`] },
        { value: within, why: "That is how much the pressure grows inside. Compare it with the growth outside.", mistake: "stopped-early", work: [`${num(rho)} × 10 × ${H} = ${num(within)} Pa`] },
        { value: d / 10, why: "You left out g, the 10 N on each kilogram.", mistake: "formula-slipped", work: [`(${num(heavy)} − ${num(rho)}) × ${H} = ${num(d / 10)}`] },
        { value: out + within, why: "You added the two. They stand side by side, and we want to know how much they differ.", mistake: "lost-direction", work: [`${num(out)} + ${num(within)} = ${num(out + within)} Pa`] },
      ],
      typed: { unit: "Pa", hint: "Start at the top, where both are equal, and go down twice: once outside and once inside." },
      solution: [`Start at the top, where the pressures are equal, and go down ${H} m.`, `Outside each square meter gets the weight of a cold column: ${num(heavy)} × 10 × ${H} = ${num(out)} Pa.`, `Inside the column is lighter: ${num(rho)} × 10 × ${H} = ${num(within)} Pa.`, `So at the bottom it is greater outside by ${num(out)} − ${num(within)} = ${num(d)} Pa, and cold air pushes in there.`],
      sense: "It is little next to the 100,000 Pa of the air, but nothing holds it back. So the air cannot stay at rest. That is the draft of a chimney.",
      proof: () => stack([[heavy, H]]) - stack([[rho, H]]),
    };
  }
  if (kind === 1) {
    const [oil, rho] = r.pick([["olive oil", 900], ["gasoline", 750], ["diesel oil", 850], ["lamp oil", 800]] as const), short = oil === "gasoline" ? "gasoline" : "oil", h = r.pick([8, 10, 12, 15, 16, 20, 24, 25, 30, 40]), water = (h * rho) / 1000, d = h - water, step = r.chance(0.5);
    return {
      question: `A tube bent like a U holds water. Into one arm someone pours ${oil} of ${rho} kg/m³ until it forms a column ${h} cm high on top of the water. ${step ? `By how many centimeters is the top of the ${short} then higher than the water in the other arm?` : "How many centimeters does the water in the other arm stand above the level where the two liquids meet?"}`,
      right: { value: step ? d : water, why: `At the level where they meet, both arms must press equally. ${h} cm of ${rho} kg/m³ weigh as much as ${num(water)} cm of water${step ? `, and ${h} − ${num(water)} = ${num(d)} cm` : ""}.` },
      wrong: [
        step ? { value: water, why: "That is how high the water stands above the level where the liquids meet. Now compare the two surfaces.", mistake: "stopped-early", work: [`${h} × ${rho} / 1,000 = ${num(water)} cm`] } : { value: d, why: "That is how much the two surfaces differ. The question asks for the height above the level where the liquids meet.", mistake: "stopped-early", work: [`${h} − ${num(water)} = ${num(d)} cm`] },
        step ? { value: (h * 1000) / rho - h, why: "The densities are turned around. The heavier water needs the shorter column.", mistake: "formula-slipped", work: [`${h} × 1,000 / ${rho} = ${num((h * 1000) / rho, 4)} cm`, `${num((h * 1000) / rho, 4)} − ${h} = ${num((h * 1000) / rho - h)} cm`] } : { value: (h * 1000) / rho, why: "The densities are turned around. The heavier water needs the shorter column.", mistake: "formula-slipped", work: [`${h} × 1,000 / ${rho} = ${num((h * 1000) / rho)} cm`] },
        step ? { value: h, why: `You let the whole column stick out. But the ${short} pushes the water down in its own arm, and up in the other one.`, mistake: "one-part-only", work: [`${h} cm were added, so it is ${h} cm higher`] } : { value: h, why: "Equal heights would press equally only if both liquids were equally heavy.", mistake: "one-part-only", work: [`${h} cm on one side, ${h} cm on the other`] },
      ],
      typed: { unit: "cm", hint: "Go to the level where the two liquids meet. Below it there is only water, so there the pressure must be the same in both arms." },
      solution: ["Look at the level where the two liquids meet. Below it there is only water, and it is at rest. So at this level both arms press equally hard.", `One arm carries ${h} cm of ${oil}, the other x cm of water. So ${rho} × ${h} = 1,000 × x. The pull g stands on both sides and drops out.`, `x = ${rho} × ${h} / 1,000 = ${num(water)} cm of water.`, ...(step ? [`The other column is ${h} cm high, so its top is ${h} − ${num(water)} = ${num(d)} cm higher.`] : [])],
      sense: "The lighter liquid must stand higher. How wide the arms are does not matter, and they may even be different.",
      proof: () => { const w = solve((x) => stack([[1000, x / 100]]) - stack([[rho, h / 100]]), 0, 100); return step ? h - w : w; },
    };
  }
  const [wall, h, w] = r.pick([["A dam", r.pick([4, 6, 8, 10, 12, 20]), r.pick([10, 20, 30, 50])], ["The gate of a lock", r.pick([3, 4, 5, 6]), r.pick([4, 5, 6, 8])], ["The long side of a swimming pool", r.pick([1.6, 2, 3]), r.pick([10, 25, 50])], ["The glass wall of an aquarium", r.pick([2, 3, 4, 6]), r.pick([5, 8, 10])]] as const), F = 5 * h * h * w;
  return {
    question: `${wall} is ${w} m ${wall.includes("long side") ? "long" : "wide"} and stands upright. The water behind it is ${num(h)} m deep, and there is air on the other side. With how many kilonewtons does the water push on the whole wall? Take g = 10.`,
    right: { value: F, why: `The pressure grows evenly from 0 at the surface to ${num(10 * h)} kPa at the foot. The average is ${num(5 * h)} kPa, on ${w} × ${num(h)} = ${num(w * h)} m².` },
    wrong: [
      { value: 2 * F, why: `You used the ${num(10 * h)} kPa of the deepest place for the whole wall. Near the surface the water hardly presses.`, mistake: "one-part-only", work: [`${num(10 * h)} × ${num(w * h)} = ${num(2 * F)} kN`] },
      { value: 5 * h, why: "That is the average pressure in kilopascals, the push on one square meter. Multiply it by the area of the wall.", mistake: "stopped-early", work: [`${num(10 * h)} / 2 = ${num(5 * h)} kPa`] },
      { value: 5 * h * w, why: `You multiplied by the ${w} m only. The wall under water is also ${num(h)} m high.`, mistake: "one-part-only", work: [`${num(5 * h)} × ${w} = ${num(5 * h * w)}`] },
      { value: F / 10, why: "You left out g, the 10 N on each kilogram.", mistake: "formula-slipped", work: [`½ × ${num(h)} × ${num(w * h)} = ${num(F / 10)}`] },
    ],
    typed: { unit: "kN", hint: "The pressure is not the same everywhere on the wall. How large is it at the top, at the foot, and on average?" },
    solution: ["At the surface the water adds nothing to the pressure of the air.", `At the foot it adds 1,000 × 10 × ${num(h)} = ${num(10000 * h)} Pa, or ${num(10 * h)} kPa.`, `In between it grows evenly, so on average it is half of that: ${num(5 * h)} kPa.`, `The wall under water has ${w} × ${num(h)} = ${num(w * h)} m². So the push is ${num(5 * h)} × ${num(w * h)} = ${num(F)} kN.`],
    sense: `Twice as deep gives four times the push. And how far the water reaches back behind the wall does not matter.`,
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
      question: canal ? `${place} at ${v} m/s where the canal is ${num(first)} m wide. How fast does it move where the canal is ${num(then)} m wide?` : `${place} at ${v} m/s. The opening of the ${more} ${narrower ? "narrows" : "widens"} from ${num(first)} to ${num(then)} cm². How fast does the ${place.startsWith("Air") ? "air" : place.startsWith("Oil") ? "oil" : "water"} move there?`,
      right: { value: out, why: `The same amount must pass each second. The opening is ${num(k)} times ${narrower ? "smaller" : "larger"}, so the speed is ${num(k)} times ${narrower ? "greater" : "less"}: ${num(out)} m/s.` },
      wrong: [
        { value: narrower ? v / k : v * k, why: `It is the other way around. Through a ${narrower ? "smaller" : "larger"} opening the same amount passes only if it moves ${narrower ? "faster" : "more slowly"}.`, mistake: "formula-slipped", work: [`${v} ${narrower ? "/" : "×"} ${num(k)} = ${num(narrower ? v / k : v * k)} m/s`] },
        { value: v, why: "It is the amount per second that stays the same, not the speed. And the opening has changed.", mistake: "one-part-only", work: [`Nothing gets lost, so still ${v} m/s`] },
        { value: narrower ? v * k * k : v / (k * k), why: `You used the factor ${num(k)} twice. That would be right if ${num(k)} were the factor of a round pipe's width. Here ${canal ? "the depth stays the same" : "it is the area"}.`, mistake: "formula-slipped", work: [`${v} ${narrower ? "×" : "/"} ${num(k)}² = ${num(narrower ? v * k * k : v / (k * k))} m/s`] },
      ],
      typed: { unit: "m/s", hint: `The same amount has to get through each second. Is the new opening larger or smaller, and how many times?` },
      solution: [`Nothing gets lost or piles up, so area × speed is the same at both places.`, canal ? `The depth is the same, so the widths tell: ${num(first)} m and ${num(then)} m. So the canal is ${num(k)} times ${narrower ? "narrower" : "wider"} there.` : `The opening goes from ${num(first)} to ${num(then)} ${unit}, so it is ${num(k)} times ${narrower ? "smaller" : "larger"}.`, `The speed must make up for it: ${v} ${narrower ? "×" : "/"} ${num(k)} = ${num(out)} m/s.`],
      sense: narrower ? "Narrower means faster, as when you press on the end of a garden hose." : "Wider means slower. So a river is lazy where it is broad.",
      proof: () => { const each = v * first; return solve((u) => then * u - each, 0, 1000); },
    };
  }
  if (level === 2) {
    const kind = r.int(0, 3);
    if (kind === 0) {
      const [story, unit, v, k] = r.pick([["Water runs through a round pipe. Its width goes down from", "cm", r.pick([0.5, 0.8, 1, 1.2, 1.5, 2]), r.pick([1.5, 2, 2.5, 3, 4])], ["The plunger of a syringe pushes water into a thin needle. The inner width goes down from", "mm", r.pick([0.005, 0.01, 0.02]), r.pick([20, 25, 30, 40])], ["A garden hose ends in a nozzle. The inner width goes down from", "mm", r.pick([0.8, 1, 1.5, 2]), r.pick([2, 2.5, 3, 4])]] as const);
      const small = unit === "cm" ? r.pick([1, 1.2, 2, 3, 4]) : k > 10 ? r.pick([0.4, 0.5, 0.6]) : r.pick([4, 5, 6]), big = round(small * k, 4), out = v * k * k;
      if (out > (unit === "cm" ? 9 : k > 10 ? 12 : 20)) return null;
      return {
        question: `${story} ${num(big)} to ${num(small)} ${unit}. In the wide part the water moves at ${num(v)} m/s. How fast is it in the narrow part?`,
        right: { value: out, why: `The width is ${num(k)} times smaller, so the opening is ${num(k)} × ${num(k)} = ${num(k * k)} times smaller. The water must be ${num(k * k)} times faster.` },
        wrong: [
          { value: v * k, why: `You compared the widths. But the water goes through an area, and that shrinks with the square of the width.`, mistake: "grows-evenly", work: [`${num(big)} / ${num(small)} = ${num(k)}`, `${num(v)} × ${num(k)} = ${num(v * k)} m/s`] },
          { value: v / (k * k), why: "In the narrow part the water must be faster, not slower. The fraction is upside down.", mistake: "formula-slipped", work: [`${num(v)} / ${num(k * k)} = ${num(v / (k * k))} m/s`] },
          { value: k * k, why: "That is how many times faster it gets. It was moving already before.", mistake: "stopped-early", work: [`${num(k)}² = ${num(k * k)}`] },
        ],
        typed: { unit: "m/s", hint: "How many times smaller is the area of the opening? It is not the same as the width." },
        solution: [`The width goes down by the factor ${num(big)} / ${num(small)} = ${num(k)}.`, `An area goes with the square of the width, so the opening is ${num(k)}² = ${num(k * k)} times smaller.`, "Area × speed must be the same before and after.", `So the speed is ${num(v)} × ${num(k * k)} = ${num(out)} m/s.`],
        sense: k > 10 ? "A slow push with the thumb becomes a fast thin jet." : "Half as wide always means four times as fast.",
        proof: () => { const each = area((q) => 2 * Math.PI * q * v, 0, big / 2, 500), hole = area((q) => 2 * Math.PI * q, 0, small / 2, 500); return each / hole; },
      };
    }
    if (kind === 1) {
      const n = r.pick([2, 3, 4, 5, 6, 8]), A = r.pick([12, 20, 24, 30, 40, 48, 60]), a = r.pick([2, 2.5, 3, 4, 5, 6, 8]), v = r.pick([0.5, 0.8, 1, 1.2, 1.5, 2]), out = (A * v) / (n * a);
      if (out > 6 || out < 0.1 || Math.abs(out - v) < 0.1 * v || Math.abs(round(out, 4) - out) > 1e-9 || n * a > A * 2) return null;
      const what = r.pick(["A water main", "The pipe of a heating system", "The main pipe of a sprinkler system"]);
      return {
        question: `${what} with an opening of ${A} cm² splits into ${n} equal branches of ${num(a)} cm² each. In the main pipe the water moves at ${num(v)} m/s. How fast does it move in the branches?`,
        right: { value: out, why: `All branches together have ${n} × ${num(a)} = ${num(n * a)} cm². So the speed is ${A} × ${num(v)} / ${num(n * a)} = ${num(out)} m/s.` },
        wrong: [
          { value: (A * v) / a, why: `You sent all the water through one branch. There are ${n} of them, and they share it.`, mistake: "one-part-only", work: [`${A} × ${num(v)} / ${num(a)} = ${num((A * v) / a)} m/s`] },
          { value: v / n, why: `Each branch gets one part in ${n} of the water. But its opening is smaller too, and that makes the water faster again.`, mistake: "one-part-only", work: [`${num(v)} / ${n} = ${num(v / n)} m/s`] },
          { value: (v * n * a) / A, why: "The fraction is upside down. If the branches together have more room than the main pipe, the water must slow down.", mistake: "formula-slipped", work: [`${num(v)} × ${num(n * a)} / ${A} = ${num((v * n * a) / A)} m/s`] },
        ],
        typed: { unit: "m/s", hint: "How large are all the branches together?" },
        solution: ["What comes through the main pipe in a second must leave through all branches together in a second.", `Together the branches have ${n} × ${num(a)} = ${num(n * a)} cm².`, `Area × speed stays the same: ${A} × ${num(v)} = ${num(n * a)} × speed.`, `So the speed is ${num(A * v)} / ${num(n * a)} = ${num(out)} m/s.`],
        sense: out < v ? "Together the branches have more room than the main pipe, so the water slows down. The same happens to your blood, which creeps through the finest vessels." : "Together the branches have less room than the main pipe, so the water speeds up.",
        proof: () => { const liters = A * v * 0.1; return liters / n / (a * 0.1); },
      };
    }
    if (kind === 2) {
      const cm2 = r.pick([1, 1.5, 2, 2.5, 3, 4]), v = r.pick([0.5, 0.8, 1, 1.2, 1.5, 2, 2.5]), T = 1, each = cm2 * v * 0.1, L = r.pick([6, 9, 10, 12, 15, 18, 20, 30, 60]), t = L / each;
      if (Math.abs(round(t, 4) - t) > 1e-9 || t > 400 || t < 15 || each * 60 > 36) return null;
      const thing = r.pick(L > 15 ? ["tub", "barrel", "big canister"] : ["bucket", "watering can", "canister"]);
      return {
        question: `Water leaves a garden hose at ${num(v)} m/s. The hose has an opening of ${num(cm2)} cm². How many seconds does it take to fill a ${thing} of ${L} liters?`,
        right: { value: t, why: `In one second a plug of water ${num(v * 100)} cm long comes out. That is ${num(cm2)} × ${num(v * 100)} = ${num(cm2 * v * 100)} cm³, or ${num(each)} liters. And ${L} / ${num(each)} = ${num(t)}.` },
        wrong: [
          { value: L / v, why: "You used the speed alone. How much comes also depends on the opening.", mistake: "one-part-only", work: [`${L} / ${num(v)} = ${num(L / v)}`] },
          { value: L / (cm2 * v), why: `The speed must go into centimeters first. A plug that is ${num(v)} m long is ${num(v * 100)} cm long, and a liter has 1,000 cm³.`, mistake: "formula-slipped", work: [`${num(cm2)} × ${num(v)} = ${num(cm2 * v)}`, `${L} / ${num(cm2 * v)} = ${num(L / (cm2 * v))}`] },
          { value: each * T, why: "That is how many liters come out in each second.", mistake: "stopped-early", work: [`${num(cm2)} × ${num(v * 100)} = ${num(cm2 * v * 100)} cm³ = ${num(each)} liters`] },
          { value: L * each, why: "You multiplied. More water in each second must make the time shorter.", mistake: "formula-slipped", work: [`${L} × ${num(each)} = ${num(L * each)}`] },
        ],
        typed: { unit: "s", hint: "How long is the plug of water that comes out in one second, and what is its volume?" },
        solution: [`In one second a plug of water ${num(v)} m = ${num(v * 100)} cm long comes out.`, `Its volume is opening × length: ${num(cm2)} × ${num(v * 100)} = ${num(cm2 * v * 100)} cm³.`, `A liter is 1,000 cm³, so ${num(each)} liters come in each second.`, `${L} / ${num(each)} = ${num(t)} seconds.`],
        sense: `That is about ${num(each * 60, 2)} liters a minute, and garden hoses give from a few up to about 30.`,
        proof: () => { let got = 0, s = 0; const dt = t / 5000; while (got < L * 0.99999) { got += each * dt; s += dt; } return s; },
      };
    }
    const V = r.pick([0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 6]), a = r.pick([5, 10, 15, 20, 30, 40, 50]), q = r.pick([1.5, 2, 2.5, 3, 4]), rr = a * q, fromSkin = r.chance(0.4), out = V * (1 + 1 / (q * q));
    const post = r.pick(["a round post", "a round pillar", "a round bridge pier", "an upright pipe"]);
    return {
      question: `A stream of ${num(V)} m/s flows past ${post} with a radius of ${a} cm. How fast is the water straight out to the side, ${num(fromSkin ? rr - a : rr)} cm from ${fromSkin ? "its skin" : "the middle of it"}? Treat the water as dry and without whirls.`,
      right: { value: out, why: `Here r = ${num(rr)} cm, so a/r = ${num(1 / q)} and V (1 + a²/r²) = ${num(V)} × ${num(1 + 1 / (q * q))} = ${num(out)} m/s.` },
      wrong: [
        { value: V * (1 + 1 / q), why: "You left out the square. The extra speed fades with the square of the distance.", mistake: "grows-evenly", work: [`${num(V)} × (1 + ${num(1 / q)}) = ${num(V * (1 + 1 / q))} m/s`] },
        fromSkin ? { value: V * (1 + (a / (rr - a)) ** 2), why: `You put the ${num(rr - a)} cm from the skin into the formula. There r begins in the middle of the post, so add the radius.`, mistake: "wrong-distance", work: [`r = ${num(rr - a)} cm`, `${num(V)} × (1 + ${num((a / (rr - a)) ** 2)}) = ${num(V * (1 + (a / (rr - a)) ** 2))} m/s`] } : { value: V * (1 + 1 / ((q + 1) ** 2)), why: `You added the radius to the ${num(rr)} cm. But they are measured from the middle already.`, mistake: "wrong-distance", work: [`${num(rr)} + ${a} = ${num(rr + a)} cm`, `${num(V)} × (1 + ${num(1 / ((q + 1) ** 2))}) = ${num(V * (1 + 1 / ((q + 1) ** 2)))} m/s`] },
        { value: V / (q * q), why: "That is only what the post adds. The stream itself is there as well.", mistake: "one-part-only", work: [`${num(V)} × ${num(1 / (q * q))} = ${num(V / (q * q))} m/s`] },
        { value: 2 * V, why: "Twice the stream is right at the skin. Farther out the extra speed is smaller.", mistake: "wrong-distance", work: [`2 × ${num(V)} = ${num(2 * V)} m/s`] },
      ],
      typed: { unit: "m/s", hint: "The post adds V at its skin, and this extra fades with the square of the distance from the middle." },
      solution: ["The water that the post blocks must squeeze past beside it. Right at the skin that adds a second V to the stream.", `Farther out the extra fades with the square of the distance from the middle, so it is V a²/r².`, ...(fromSkin ? [`The formula counts from the middle: r = ${num(rr - a)} + ${a} = ${num(rr)} cm.`] : []), `a/r = ${a} / ${num(rr)} = ${num(1 / q)}, and its square is ${num(1 / (q * q))}.`, `So the speed is ${num(V)} × (1 + ${num(1 / (q * q))}) = ${num(out)} m/s.`],
      sense: `It must lie between ${num(V)} m/s, far away, and ${num(2 * V)} m/s, right at the skin.`,
      proof: () => besidePost(V, a, rr),
    };
  }
  const kind = r.int(0, 3);
  if (kind === 0) {
    const V = r.pick([0.5, 0.8, 1, 1.2, 1.5, 2, 2.5, 3]), a = r.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1]), q = r.pick([2, 2.5, 3, 4, 5]), R = round(a * q, 4), flow = V * (R - (a * a) / R);
    return {
      question: `A wide river of ${num(V)} m/s flows past a round pier with a radius of ${num(a)} m. The speed straight out to the side is V (1 + a²/r²). Look at the gap on one side of the pier, from its skin out to ${num(R)} m from its middle. How many cubic meters go through this gap in each second? Count for one meter of depth.`,
      right: { value: flow, why: `The stream alone brings ${num(V)} × ${num(R - a)} = ${num(V * (R - a))}. The squeezed water adds V a² (1/a − 1/r) = ${num(V * a * (1 - 1 / q))}. Together ${num(flow)} m³.` },
      wrong: [
        { value: V * (R - a), why: "That is the even stream through this gap. The water that the pier blocks squeezes through as well.", mistake: "one-part-only", work: [`${num(R)} − ${num(a)} = ${num(R - a)} m`, `${num(V)} × ${num(R - a)} = ${num(V * (R - a))} m³`] },
        { value: 2 * V * (R - a), why: "You let it go twice as fast everywhere in the gap. That is so only right at the skin.", mistake: "one-part-only", work: [`2 × ${num(V)} × ${num(R - a)} = ${num(2 * V * (R - a))} m³`] },
        { value: V * R, why: "That would be so if all of the blocked water got through this gap. A part of it goes by still farther out.", mistake: "formula-slipped", work: [`${num(V)} × ${num(R)} = ${num(V * R)} m³`] },
        { value: V * (1 + 1 / (q * q)) * (R - a), why: "You used the speed at the outer edge for the whole gap. Closer to the pier it is faster.", mistake: "one-part-only", work: [`${num(V)} × ${num(1 + 1 / (q * q))} × ${num(R - a)} = ${num(V * (1 + 1 / (q * q)) * (R - a))} m³`] },
      ],
      typed: { unit: "m³", hint: "Add up two things over the gap: the even stream V, and the extra V a²/r². The sum of 1/r² from a to r is 1/a − 1/r." },
      solution: [`The gap goes from the skin, ${num(a)} m from the middle, to ${num(R)} m. It is ${num(R - a)} m wide.`, `The even stream brings ${num(V)} × ${num(R - a)} = ${num(V * (R - a))} m³ through it each second.`, `The extra speed is V a²/r². Adding up 1/r² from ${num(a)} to ${num(R)} gives 1/${num(a)} − 1/${num(R)} = ${num(1 / a - 1 / R)}. We did this sum for the voltage of a charge.`, `So the extra water is ${num(V)} × ${num(a * a)} × ${num(1 / a - 1 / R)} = ${num(V * a * (1 - 1 / q))} m³.`, `Together ${num(flow)} m³ in each second.`],
      sense: `The half pier blocks ${num(V)} × ${num(a)} = ${num(V * a)} m³. Of these, ${num(100 * (1 - 1 / q))}% pass through this gap and the rest farther out.`,
      proof: () => area((y) => besidePost(V, a, y), a, R, 1500),
    };
  }
  if (kind === 1) {
    const a = r.pick([4, 5, 6, 8, 10, 12, 15, 20, 25, 30, 40, 50]), q = r.pick([2, 2.5, 4, 5, 10]), percent = 100 / (q * q), thing = r.pick(["mast", "pillar", "post", "pipe"]);
    return {
      question: `Dry water streams past a round ${thing} with a radius of ${a} cm. Straight out to the side, how many centimeters from the middle of the ${thing} is the water only ${num(percent)}% faster than the stream far away?`,
      right: { value: a * q, why: `The extra share is a²/r². It is ${num(percent / 100)} where a/r = ${num(1 / q)}, so r = ${a} / ${num(1 / q)} = ${num(a * q)} cm.` },
      wrong: [
        { value: a * q * q, why: "You let the extra speed fade evenly with the distance. It fades with the square, so you need not go so far out.", mistake: "grows-evenly", work: [`${a} / ${num(percent / 100)} = ${num(a * q * q)} cm`] },
        { value: a * q - a, why: "That is the distance from the skin. The question counts from the middle.", mistake: "wrong-distance", work: [`${num(a * q)} − ${a} = ${num(a * q - a)} cm`] },
        { value: a / q, why: "This place would lie inside. The fraction is upside down.", mistake: "formula-slipped", work: [`${a} × ${num(1 / q)} = ${num(a / q)} cm`] },
      ],
      typed: { unit: "cm", hint: "The speed there is V (1 + a²/r²). Which part of this is the extra?" },
      solution: ["Straight out to the side the speed is V (1 + a²/r²). The extra share is a²/r².", `It must be ${num(percent)}%, or ${num(percent / 100)}. So a/r is the root of that: ${num(1 / q)}.`, `r = ${a} / ${num(1 / q)} = ${num(a * q)} cm.`],
      sense: `At the skin the water is 100% faster. At ${num(q)} radii from the middle only ${num(percent)}% are left.`,
      proof: () => solve((d) => besidePost(1, a, d) - 1 - percent / 100, a, a * 40),
    };
  }
  if (kind === 2) {
    const v0 = r.pick([0.5, 0.6, 0.8, 1, 1.2, 1.5, 2]), h = r.pick([5, 10, 15, 20, 25, 30, 40]), A = r.pick([0.5, 0.8, 1, 1.5, 2, 3]), v = Math.sqrt(v0 * v0 + 2 * g * (h / 100)), out = (A * v0) / v;
    return {
      question: `Water leaves a tap smoothly at ${num(v0)} m/s in a stream with a cross section of ${num(A)} cm². It falls freely. How large is the cross section of the stream ${h} cm lower? Take g = 10.`,
      right: { value: out, why: `There the water has v² = ${num(v0)}² + 2 × 10 × ${num(h / 100)} = ${num(v * v)}, so ${num(v, 4)} m/s. And ${num(A)} × ${num(v0)} / ${num(v, 4)} = ${num(out)} cm².` },
      wrong: [
        { value: A, why: "The water gets faster as it falls. If the stream stayed as thick, more would arrive below than leaves the tap.", mistake: "one-part-only", work: [`Nothing gets lost, so still ${num(A)} cm²`] },
        { value: (A * v0) / Math.sqrt(2 * g * (h / 100)), why: `You let the water start from rest. It has ${num(v0)} m/s already when it leaves the tap.`, mistake: "one-part-only", work: [`√(2 × 10 × ${num(h / 100)}) = ${num(Math.sqrt(2 * g * (h / 100)), 4)} m/s`, `${num(A)} × ${num(v0)} / ${num(Math.sqrt(2 * g * (h / 100)), 4)} = ${num((A * v0) / Math.sqrt(2 * g * (h / 100)))} cm²`] },
        { value: (A * v) / v0, why: "The fraction is upside down. Faster water needs less room.", mistake: "formula-slipped", work: [`${num(A)} × ${num(v, 4)} / ${num(v0)} = ${num((A * v) / v0)} cm²`] },
      ],
      typed: { unit: "cm²", hint: "First find the speed of the falling water down there. Then: the same amount must pass each second." },
      solution: [`Follow the water down. Falling adds 2 g h to the square of its speed: ${num(v0)}² + 2 × 10 × ${num(h / 100)} = ${num(v * v)}.`, `The root is ${num(v, 4)} m/s.`, "Each second the same amount passes above and below, so area × speed is the same.", `${num(A)} × ${num(v0)} / ${num(v, 4)} = ${num(out)} cm².`],
      sense: "Look at a thin stream from a tap. It really gets thinner on its way down, until it breaks up into drops.",
      proof: () => (A * v0) / moving({ vx: v0 }, () => [g, 0], (b) => b.x >= h / 100, 0.00001).vx,
    };
  }
  const [heated, cold, warm] = r.pick([["Air at 1.2 kg/m³ blows into a hair dryer", 1.2, 0.96], ["Air at 1.2 kg/m³ blows into a heater", 1.2, 0.8], ["Air at 1.2 kg/m³ is drawn into a hot-air gun", 1.2, 0.48], ["Air at 1.2 kg/m³ streams into a drying oven", 1.2, 0.9]] as const), v = r.pick([2, 3, 4, 5, 6, 8, 10]), k = r.pick([1, 2, 2.5, 3, 4]), out = (v * k * cold) / warm;
  if (out > 45) return null;
  return {
    question: `${heated} at ${v} m/s. It gets hot and leaves with a density of only ${num(warm)} kg/m³${k === 1 ? " through an opening just as large" : `, and the opening at the end is ${num(k)} times smaller`}. The flow is steady. How fast does the hot air come out?`,
    right: { value: out, why: `The mass per second, ρ × area × speed, stays the same. ${k === 1 ? "" : `The smaller opening makes it ${num(k)} times faster, and `}${k === 1 ? "The" : "the"} lower density makes it ${num(cold / warm)} times faster${k === 1 ? "" : " still"}: ${num(out)} m/s.` },
    wrong: [
      { value: v * k, why: k === 1 ? "That would be right if the density stayed the same. Hot air needs more room, so it must leave faster." : "You counted only the smaller opening. Hot air also needs more room, so it must be faster still.", mistake: "one-part-only", work: [k === 1 ? `The same opening, so still ${v} m/s` : `${v} × ${num(k)} = ${num(v * k)} m/s`] },
      { value: (v * k * warm) / cold, why: "The densities are turned around. Thinner air must move faster to carry the same mass.", mistake: "formula-slipped", work: [`${num(v * k)} × ${num(warm)} / ${num(cold)} = ${num((v * k * warm) / cold)} m/s`] },
      { value: (v * cold) / warm / k, why: "The openings are turned around. Through a smaller opening the air must be faster.", mistake: "formula-slipped", work: [`${v} × ${num(cold)} / ${num(warm)} / ${num(k)} = ${num((v * cold) / warm / k)} m/s`] },
      ...(k === 1 ? [] : [{ value: (v * cold) / warm, why: "You counted only the change of density. The opening is smaller as well.", mistake: "one-part-only", work: [`${v} × ${num(cold)} / ${num(warm)} = ${num((v * cold) / warm)} m/s`] }]),
    ],
    typed: { unit: "m/s", hint: "Here the volume is not kept, for the air swells. But no kilogram gets lost. What is ρ × area × speed?" },
    solution: ["The air swells as it gets hot, so its volume is not kept. But its mass is. In a steady flow as many kilograms leave each second as come in.", `So ρ × area × speed is the same at both ends.`, `The density falls from ${num(cold)} to ${num(warm)}, by the factor ${num(cold / warm, 4)}. That alone asks for ${num(cold / warm, 4)} times the speed.`, ...(k === 1 ? [] : [`The opening is ${num(k)} times smaller, and that asks for ${num(k)} times the speed.`]), `${v} × ${num(cold / warm, 4)}${k === 1 ? "" : ` × ${num(k)}`} = ${num(out)} m/s.`],
    sense: "This is the full law, ∇ · (ρ v) = 0. Only when ρ is the same everywhere may you leave it out.",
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
      question: `${thing} ${where}. At every place the flow always stays the same. Right now the speed is ${num(v)} m/s, and for each meter farther on it is greater by ${num(s)} m/s. What acceleration does it have?`,
      right: { value: a, why: `In a short time Δt it moves on by ${num(v)} Δt, and there it is faster by ${num(s)} × ${num(v)} Δt. So each second brings ${num(s)} × ${num(v)} = ${num(a)} m/s.` },
      wrong: [
        { value: 0, why: "Nothing changes at a fixed place. But it does not stay at a fixed place. It is carried to where the flow is faster.", mistake: "same-picture", work: ["The flow never changes, so the acceleration is 0"] },
        { value: s, why: "That is how much faster the flow is one meter farther on. How soon it gets there depends on its speed.", mistake: "stopped-early", work: [`${num(s)} m/s for each meter`] },
        { value: v / s, why: "You divided. But whoever moves faster gets to the faster places sooner, so the speed must multiply.", mistake: "formula-slipped", work: [`${num(v)} / ${num(s)} = ${num(v / s)}`] },
        { value: v + s, why: "That is the speed one meter farther on. The question asks how quickly the speed grows with time.", mistake: "stopped-early", work: [`${num(v)} + ${num(s)} = ${num(v + s)} m/s`] },
      ],
      typed: { unit: "m/s²", hint: `How far does it get in a ${called} of a second? And how much faster is the flow there?` },
      solution: [`Go along with it for a ${called} of a second. In so short a time its speed hardly changes.`, `It moves on by ${num(v)} × ${small(tiny)} = ${small(v * tiny)} m.`, `There the flow is faster by ${num(s)} × ${small(v * tiny)} = ${small(a * tiny)} m/s.`, `That was in ${small(tiny)} s. At this rate a whole second would bring ${num(1 / tiny)} times as much: ${num(a)} m/s².`],
      sense: `Units: m/s times (m/s for each meter) gives m/s². ${a > 30 ? `That is ${num(a / 10, 2)} times the pull of gravity, in a flow that looks the same at every moment.` : "A steady flow can be full of acceleration."}`,
      proof: () => ride((x) => v + s * x),
    };
    const t = r.pick([0.0001, 0.0002, 0.0005, 0.001, 0.002, 0.005, 0.01, 0.02, 0.05, 0.1, 0.2].filter((x) => s * x <= 0.015 && s * x >= 0.002)), gain = a * t;
    return {
      question: `${thing} ${where}. The flow at each place never changes. The speed here is ${num(v)} m/s, and for each meter farther on it is greater by ${num(s)} m/s. By about how many m/s does it get faster in the next ${small(t)} s?`,
      right: { value: gain, why: `In ${small(t)} s it moves on by ${num(v)} × ${small(t)} = ${small(v * t)} m. There the flow is faster by ${num(s)} × ${small(v * t)} = ${small(gain)} m/s.` },
      wrong: [
        { value: 0, why: "At a fixed place nothing changes. But in this time it moves on to a place where the flow is faster.", mistake: "same-picture", work: ["The flow never changes, so it gains 0 m/s"] },
        { value: s * t, why: `You multiplied the ${num(s)} m/s by the time. But they belong to one meter of way, not to one second.`, mistake: "formula-slipped", work: [`${num(s)} × ${small(t)} = ${small(s * t)} m/s`] },
        { value: v * t, why: "That is how far it moves on, in meters. Now ask how much faster the flow is there.", mistake: "stopped-early", work: [`${num(v)} × ${small(t)} = ${small(v * t)} m`] },
      ],
      typed: { unit: "m/s", hint: "First: how far does it get in this time? Then: how much faster is the flow there?" },
      solution: [`The time is so short that its speed hardly changes. So it moves on by ${num(v)} × ${small(t)} = ${small(v * t)} m.`, `For each meter the flow is faster by ${num(s)} m/s. For ${small(v * t)} m that is ${num(s)} × ${small(v * t)} = ${small(gain)} m/s.`, `So it has gained ${small(gain)} m/s, though the flow has changed at no place.`],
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
        question: `${what} is ${num(L)} m long. In it the ${water} speeds up from ${num(v1)} to ${num(v2)} m/s, by equal amounts for equal distances. The flow does not change with time. How large is the acceleration of the ${water} ${at}?`,
        right: { value: a, why: `The speed grows by (${num(v2)} − ${num(v1)}) / ${num(L)} = ${num(s)} m/s for each meter. ${capital(at)} the ${water} moves at ${num(v)} m/s, so it is ${num(v)} × ${num(s)} = ${num(a)} m/s².` },
        wrong: [
          { value: 0, why: `The picture does not change with time, but each bit of ${water} goes from slow to fast.`, mistake: "same-picture", work: ["The flow is steady, so the acceleration is 0"] },
          { value: s, why: "That is the slope: how much the speed grows for each meter. Multiply it by the speed to get the growth for each second.", mistake: "stopped-early", work: [`(${num(v2)} − ${num(v1)}) / ${num(L)} = ${num(s)}`] },
          { value: (v2 / L) * v, why: `You divided the end speed by the length. The ${water} did not start from rest, so only the difference counts.`, mistake: "one-part-only", work: [`${num(v2)} / ${num(L)} = ${num(v2 / L)}`, `${num(v)} × ${num(v2 / L)} = ${num((v2 / L) * v)}`] },
          { value: (where === "end" ? v1 : v2) * s, why: `You took the speed at the ${where === "end" ? "beginning" : "end"}. ${capital(at)} it is ${num(v)} m/s.`, mistake: "formula-slipped", work: [`${num(where === "end" ? v1 : v2)} × ${num(s)} = ${num((where === "end" ? v1 : v2) * s)}`] },
        ],
        typed: { unit: "m/s²", hint: "How much does the speed grow for each meter? And how many meters pass in a second at this place?" },
        solution: [`First the slope: the speed grows by ${num(v2)} − ${num(v1)} = ${num(v2 - v1)} m/s over ${num(L)} m. That is ${num(s)} m/s for each meter.`, `${capital(at)} the ${water} moves at ${num(v)} m/s${where === "middle" ? ", halfway between the two" : ""}.`, `So in each second it would pass ${num(v)} m, and each of them brings ${num(s)} m/s.`, `The acceleration is ${num(v)} × ${num(s)} = ${num(a)} m/s².`],
        sense: a > 40 ? `That is about ${num(a / 10, 2)} times the pull of gravity. Only a large difference of pressure can do that.` : "The slope is the same all along. So the acceleration is largest at the end, where the speed is greatest.",
        proof: () => ride((x) => v1 + s * (x + (where === "beginning" ? 0 : where === "end" ? L : L / 2))),
      };
    }
    if (kind === 1) {
      const w = r.pick([2, 3, 4, 5, 6, 8]), R = r.pick([5, 10, 15, 20, 25, 30, 40]), a = (w * w * R) / 100, thing = r.pick(["bucket", "round tank", "bowl", "drum"]);
      return {
        question: `Water in a ${thing} turns steadily like one solid block, making ${w} radians a second. At every place the velocity is always the same. How large is the acceleration of the water ${R} cm from the middle?`,
        right: { value: a, why: `The speed there is ${w} × ${num(R / 100)} = ${num((w * R) / 100)} m/s. Going around, the drop has v²/r = ${num(a)} m/s², toward the middle.` },
        wrong: [
          { value: 0, why: "Each place keeps its velocity, but a drop goes from place to place, and its direction turns all the time.", mistake: "same-picture", work: ["Nothing changes, so the acceleration is 0"] },
          { value: (w * R) / 100, why: "That is the speed there. The question asks how quickly the velocity changes.", mistake: "stopped-early", work: [`${w} × ${num(R / 100)} = ${num((w * R) / 100)} m/s`] },
          { value: (2 * w * w * R) / 100, why: "You used the size of Ω × v alone. The other piece, ½ ∇(v²), points outward and takes half of it away.", mistake: "one-part-only", work: [`2 × ${w}² × ${num(R / 100)} = ${num((2 * w * w * R) / 100)}`] },
          { value: w * w * R, why: "The distance has to be in meters.", mistake: "formula-slipped", work: [`${w}² × ${R} = ${num(w * w * R)}`] },
        ],
        typed: { unit: "m/s²", hint: "Follow one drop. It goes around in a circle at a steady speed. What acceleration does that take?" },
        solution: ["A fixed place sees no change. So follow one drop: it goes around in a circle.", `Its speed is ω r = ${w} × ${num(R / 100)} = ${num((w * R) / 100)} m/s, and it stays the same. But its direction turns all the time.`, `On a circle the acceleration is v²/r, or ω² r: ${w}² × ${num(R / 100)} = ${num(a)} m/s².`, "It points toward the middle. The term (v · ∇) v holds all of this."],
        sense: "The pressure does this pushing. So the water stands higher at the wall than in the middle.",
        proof: () => { const rr = R / 100, dt = 1e-4, turn = w * dt; return Math.hypot(rr * w * (Math.cos(turn) - 1), rr * w * Math.sin(turn)) / dt; },
      };
    }
    const vx = r.pick([2, 3, 4, 5]), vy = r.pick([1, 2, 3, 4, 5]), sx = r.pick([1, 2, 3, 4, 0.5, 1.5]), sy = r.pick([1, 2, 3, 0.5, 1.5, 2.5]), minus = r.chance(0.4), one = vx * sx, two = vy * sy * (minus ? -1 : 1), a = one + two;
    if (Math.abs(a) < 0.4 || vx === vy) return null;
    return {
      question: `In a steady flow a drop has vx = ${vx} m/s and vy = ${vy} m/s. For each meter along x the speed vx grows by ${num(sx)} m/s. For each meter along y it ${minus ? "falls" : "grows"} by ${num(sy)} m/s. How quickly does vx change for the drop?`,
      right: { value: a, why: `Along x it gains ${vx} × ${num(sx)} = ${num(one)}, and along y ${vy} × ${minus ? `(−${num(sy)})` : num(sy)} = ${num(two)}. Together ${num(a)} m/s².` },
      wrong: [
        { value: one, why: "That is only the part from moving along x. The drop also moves along y, and there vx changes as well.", mistake: "one-part-only", work: [`${vx} × ${num(sx)} = ${num(one)}`] },
        ...(minus ? [{ value: one - two, why: "Along y the speed vx falls, so this part has to be taken away.", mistake: "lost-direction", work: [`${num(one)} + ${num(-two)} = ${num(one - two)}`] }] : []),
        { value: 0, why: "Nothing changes at a fixed place. But the drop is carried to places where vx is different.", mistake: "same-picture", work: ["The flow is steady, so nothing changes"] },
        { value: vx * (minus ? -sy : sy) + vy * sx, why: "The slopes changed places. The slope along x belongs to vx, for it is vx that carries the drop along x.", mistake: "formula-slipped", work: [`${vx} × ${minus ? `(−${num(sy)})` : num(sy)} + ${vy} × ${num(sx)} = ${num(vx * (minus ? -sy : sy) + vy * sx)}`] },
        { value: sx + (minus ? -sy : sy), why: "You added the slopes. Each has to be multiplied by the speed at which the drop moves in that direction.", mistake: "stopped-early", work: [`${num(sx)} ${minus ? "−" : "+"} ${num(sy)} = ${num(sx + (minus ? -sy : sy))}`] },
      ],
      typed: { unit: "m/s²", hint: "In a short time the drop moves a little along x and a little along y. What does each of the two do to vx?" },
      solution: [`In each second the drop would move ${vx} m along x and ${vy} m along y. In a short time it does a part of both.`, `Moving along x changes vx by ${vx} × ${num(sx)} = ${num(one)} m/s in each second.`, `Moving along y changes vx by ${vy} × ${minus ? `(−${num(sy)})` : num(sy)} = ${num(two)}.`, `Together vx ∂vx/∂x + vy ∂vx/∂y = ${num(a)} m/s².`],
      sense: "That is the x part of (v · ∇) v, written out. Along each direction it is speed times slope.",
      proof: () => { const dt = 1e-6, f = (x: number, y: number) => vx + sx * x + (minus ? -sy : sy) * y; return (f(vx * dt, vy * dt) - f(0, 0)) / dt; },
    };
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const v = r.pick([2, 3, 4, 5, 6]), s = r.pick([1.5, 2, 2.5, 3, 4]), up = r.chance(0.5), d = r.pick([1, 2, 3, 4, 5, 6]) * (up ? 1 : -1), a = v * s + d, who = r.pick(PEOPLE);
    if (Math.abs(a) < 0.3 || Math.abs(Math.abs(d) - v * s) < 0.5) return null;
    return {
      question: `${who} slowly ${up ? "opens" : "closes"} a valve. A gauge fixed in a narrowing pipe shows ${v} m/s, ${up ? "rising" : "falling"} by ${Math.abs(d)} m/s every second. At any moment the water is faster by ${num(s)} m/s for each meter farther on. What acceleration does a drop have that passes the gauge right now?${up ? "" : " Give it a minus if the drop slows down."}`,
      right: { value: a, why: `The drop feels both: ${num(d)} because the flow changes here, and ${v} × ${num(s)} = ${num(v * s)} because it is carried to faster places. Together ${num(a)} m/s².` },
      wrong: [
        { value: d, why: "That is what the gauge sees at its fixed place, ∂v/∂t. The drop moves on, and there the water is faster.", mistake: "same-picture", work: [`The gauge shows ${num(d)} m/s²`] },
        { value: v * s, why: "That would be right if the flow did not change with time. But the valve is moving.", mistake: "one-part-only", work: [`${v} × ${num(s)} = ${num(v * s)}`] },
        { value: v * s - d, why: `The flow here is ${up ? "rising, so its part must be added" : "falling, so its part must be taken away"}.`, mistake: "lost-direction", work: [`${num(v * s)} ${up ? "−" : "+"} ${Math.abs(d)} = ${num(v * s - d)}`] },
        { value: s + d, why: "The slope along the way must be multiplied by the speed before you can add it. Look at the units.", mistake: "formula-slipped", work: [`${num(s)} ${up ? "+" : "−"} ${Math.abs(d)} = ${num(s + d)}`] },
      ],
      typed: { unit: "m/s²", hint: "Two things change the speed of the drop: the flow at this place changes with time, and the drop moves to another place." },
      solution: ["The velocity of the drop changes for two reasons, and they add up.", `First, the flow at this very place changes: ∂v/∂t = ${num(d)} m/s².`, `Second, the drop is carried on, to where the water is faster: v × slope = ${v} × ${num(s)} = ${num(v * s)} m/s².`, `Together ${num(d)} + ${num(v * s)} = ${num(a)} m/s².`],
      sense: a < 0 ? "The drop slows down, though it runs into a narrower pipe. The valve wins." : up ? "Both work in the same direction, so it is more than each of them alone." : "The gauge shows less and less, and yet the drop gets faster.",
      proof: () => ride((x, t) => v + d * t + (s + 0.1 * t) * x),
    };
  }
  if (kind === 1) {
    const [liquid, rho] = r.pick([["water", 1000], ["oil", 900], ["gasoline", 750]] as const), v = r.pick([1, 2, 3, 4, 5, 6]), s = r.pick([2, 3, 4, 5, 8, 10]), a = v * s, p = (rho * a) / 1000;
    if (v === 1) return null;
    return {
      question: `${capital(liquid)} with ${num(rho)} kg/m³ flows steadily through a level pipe that gets narrower. At one place it runs at ${v} m/s, and the speed grows by ${s} m/s for each meter. By how many kilopascals does the pressure fall there for each meter of pipe? Leave out the friction.`,
      right: { value: p, why: `The acceleration is ${v} × ${s} = ${a} m/s². Each cubic meter needs ${num(rho)} × ${a} = ${num(rho * a)} N, and that is the slope of the pressure: ${num(p)} kPa for each meter.` },
      wrong: [
        { value: (0.5 * rho * s * s) / 1000, why: `You put the ${s} m/s into ½ ρ v². But ½ ρ v² has to be taken at both ends and subtracted, not taken of the difference.`, mistake: "square-last", work: [`½ × ${num(rho)} × ${s}² = ${num(0.5 * rho * s * s)} Pa = ${num((0.5 * rho * s * s) / 1000)} kPa`] },
        { value: a, why: "That is the acceleration in m/s². The force on each cubic meter is its mass times that.", mistake: "stopped-early", work: [`${v} × ${s} = ${a}`] },
        { value: (rho * s) / 1000, why: "You took the slope of the speed for the acceleration. Multiply it by the speed first.", mistake: "one-part-only", work: [`${num(rho)} × ${s} = ${num(rho * s)} Pa = ${num((rho * s) / 1000)} kPa`] },
        { value: rho * a, why: "That is in pascals for each meter. The question wants kilopascals.", mistake: "stopped-early", work: [`${num(rho)} × ${a} = ${num(rho * a)} Pa`] },
        { value: 0, why: "The flow is steady, but the liquid that runs through it gets faster. Something must push it.", mistake: "same-picture", work: ["Steady flow, so no push is needed"] },
      ],
      typed: { unit: "kPa", hint: "First the acceleration of a drop that is carried along. Then Newton's law for one cubic meter." },
      solution: [`Ride along with the ${liquid}. In each second it would pass ${v} m, and each of them brings ${s} m/s. So a = ${v} × ${s} = ${a} m/s².`, `One cubic meter has ${num(rho)} kg, so it needs a push of ${num(rho)} × ${a} = ${num(rho * a)} N.`, "In a level pipe only the pressure can give it. Its push on a cubic meter is how much the pressure falls in one meter.", `So it falls by ${num(rho * a)} Pa for each meter, or ${num(p)} kPa.`],
      sense: "The pressure falls in the direction in which the liquid gets faster. This is Bernoulli's rule, one small step at a time.",
      proof: () => { const e = 1e-5, energy = (x: number) => 0.5 * rho * (v + s * x) ** 2; return (energy(e) - energy(0)) / e / 1000; },
    };
  }
  const v = r.pick([1, 2, 3, 4, 5]), share = r.pick([2, 4, 5, 10]), slope = v * share, a = v * slope;
  if (v === 1) return null;
  return {
    question: `Water flows steadily through a funnel-shaped pipe. At one place it runs at ${v} m/s, and there the opening of the pipe shrinks by ${share}% for each centimeter. How large is the acceleration of the water at this place?`,
    right: { value: a, why: `If the opening shrinks by ${share}%, the speed grows by ${share}%, so by ${num((v * share) / 100)} m/s in a centimeter, or ${slope} m/s in a meter. And ${v} × ${slope} = ${a} m/s².` },
    wrong: [
      { value: slope, why: "That is how much the speed would grow for each meter. Multiply by the speed to find the growth for each second.", mistake: "stopped-early", work: [`${v} × ${share / 100} / 0.01 = ${slope}`] },
      { value: 0, why: "The flow at each place stays the same. But the water gets into narrower and narrower places.", mistake: "same-picture", work: ["The flow is steady, so nothing speeds up"] },
      { value: (v * v * share) / 100, why: `The ${share}% belong to one centimeter. In a meter there are a hundred of them.`, mistake: "formula-slipped", work: [`${v} × ${num((v * share) / 100)} = ${num((v * v * share) / 100)}`] },
      { value: 2 * a, why: `You let the speed grow by twice ${share}%. That would be right if the width shrank by ${share}%. Here it is the opening itself.`, mistake: "formula-slipped", work: [`2 × ${a} = ${2 * a}`] },
    ],
    typed: { unit: "m/s²", hint: "Area × speed stays the same. So if the area shrinks by a small share, what does the speed do?" },
    solution: [`The same amount passes everywhere. If the opening shrinks by ${share}%, the speed grows by about ${share}%.`, `${share}% of ${v} m/s is ${num((v * share) / 100)} m/s, and that is for each centimeter. So the slope of the speed is ${slope} m/s for each meter.`, `In a second the water would pass ${v} m. So the acceleration is speed × slope: ${v} × ${slope} = ${a} m/s².`],
    sense: `The speed counts twice here. Send the water through twice as fast, and the acceleration is four times as large.`,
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
      const [where, unit, y1, dy, v1, dv] = r.pick([["In a straight river, near the bank,", "m", r.pick([0.5, 1, 1.5, 2]), r.pick([0.5, 1, 2]), r.pick([0.2, 0.3, 0.4]), r.pick([0.2, 0.3, 0.4, 0.5])], ["In a straight channel, near the wall,", "cm", r.pick([5, 10, 15]), r.pick([5, 10, 20]), r.pick([0.1, 0.2, 0.3]), r.pick([0.2, 0.3, 0.4])], ["In the wind close to the ground", "m", r.pick([1, 2, 3]), r.pick([2, 4, 5]), r.pick([2, 3, 4]), r.pick([1, 2, 3])]] as const);
      const y2 = y1 + dy, v2 = round(v1 + dv, 4), meters = unit === "cm" ? dy / 100 : dy, O = dv / meters, up = where.includes("wind"), all = up ? "air" : "water";
      return {
        question: `${where} the ${all} runs straight ahead everywhere. ${up ? `At a height of ${y1} m` : `${num(y1)} ${unit} from the edge`} its speed is ${num(v1)} m/s and ${up ? `at ${y2} m` : `${num(y2)} ${unit} from it`} it is ${num(v2)} m/s, growing evenly in between. How large is the vorticity there?`,
        right: { value: O, why: `Around a loop between the two lines, only the two long sides count. The speed differs by ${num(dv)} m/s over ${num(meters)} m, so Ω is ${num(O)} per second.` },
        wrong: [
          { value: 0, why: `The ${all} does go straight ahead. But a paddle wheel is pushed harder on its fast side than on its slow side, so it turns.`, mistake: "around-means-turning", work: ["Nothing goes around, so Ω = 0"] },
          { value: (v1 + v2) / meters, why: "On one side of the loop you go with the stream, on the other against it. So the two sides are subtracted, not added.", mistake: "lost-direction", work: [`(${num(v2)} + ${num(v1)}) / ${num(meters)} = ${num((v1 + v2) / meters)}`] },
          { value: dv, why: "That is the difference of the two speeds. Divide it by the distance between them.", mistake: "stopped-early", work: [`${num(v2)} − ${num(v1)} = ${num(dv)} m/s`] },
          { value: v2 / (unit === "cm" ? y2 / 100 : y2), why: "You used only one of the two places. What turns the wheel is the difference between its two sides.", mistake: "one-part-only", work: [`${num(v2)} / ${num(unit === "cm" ? y2 / 100 : y2)} = ${num(v2 / (unit === "cm" ? y2 / 100 : y2))}`] },
        ],
        typed: { unit: "per second", hint: "Walk around a small loop with two sides along the stream. Which of these sides goes with it, which against it? Then divide by the area." },
        solution: [`Take a loop with two sides along the stream, 1 m long, one at each of the two places. The short sides run across the stream and count nothing.`, `Along the fast side you go with ${num(v2)} m/s, on the way back against ${num(v1)} m/s: ${num(v2)} − ${num(v1)} = ${num(dv)}.`, `The loop is ${num(meters)} m wide, so its area is ${num(meters)} m². Ω = ${num(dv)} / ${num(meters)} = ${num(O)} per second.`],
        sense: "In straight flow the vorticity is the slope of the speed across the stream. A small wheel spins at half of that rate.",
        proof: () => { const h = meters / 1000, long = 1, at = (y: number) => v1 + (dv * y) / meters; return (at(meters / 2 + h) * long - at(meters / 2 - h) * long) / (2 * h * long); },
      };
    }
    const w = r.pick([0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10]), thing = r.pick(["bucket", "round tank", "teacup", "drum", "bowl"]), R = r.pick([5, 10, 15, 20, 25]), back = r.chance(0.35);
    return {
      question: back ? `Water in a ${thing} turns like one solid block. Its vorticity is ${num(2 * w)} per second everywhere. How many radians a second does it turn?` : `Water in a ${thing} turns like one solid block, making ${num(w)} ${w === 1 ? "radian" : "radians"} a second. How large is its vorticity ${R} cm from the middle?`,
      right: { value: back ? w : 2 * w, why: back ? `When water turns as one block, Ω is twice ω. So ω = ${num(2 * w)} / 2 = ${num(w)}.` : `When water turns as one block, Ω is twice ω, everywhere in it: 2 × ${num(w)} = ${num(2 * w)} per second.` },
      wrong: back
        ? [
          { value: 2 * w, why: "The two are not the same. Vorticity counts the turning of two straws that lie across each other, so it is twice the rate of turning.", mistake: "one-part-only", work: [`ω = Ω = ${num(2 * w)}`] },
          { value: 4 * w, why: "The factor 2 is on the wrong side. Ω is the larger one of the two.", mistake: "formula-slipped", work: [`2 × ${num(2 * w)} = ${num(4 * w)}`] },
          { value: w / (2 * Math.PI), why: "That is the number of turns per second. The question asks for radians per second.", mistake: "stopped-early", work: [`${num(w)} / (2 π) = ${num(w / (2 * Math.PI))}`] },
        ]
        : [
          { value: w, why: "That is how fast the block turns. Ω adds up the turning of a straw along the flow and of one across it. Both turn at this rate, so it is twice as much.", mistake: "one-part-only", work: [`Ω = ω = ${num(w)}`] },
          { value: (2 * w * R) / 100, why: "You multiplied by the distance as well. The speed grows with the distance, but the turning on the spot is the same everywhere in the block.", mistake: "formula-slipped", work: [`2 × ${num(w)} × ${num(R / 100)} = ${num((2 * w * R) / 100)}`] },
          { value: (w * R) / 100, why: "That is the speed of the water there, ω r, in m/s.", mistake: "stopped-early", work: [`${num(w)} × ${num(R / 100)} = ${num((w * R) / 100)} m/s`] },
          { value: w / 2, why: "The factor 2 is on the wrong side. Ω is the larger one of the two.", mistake: "formula-slipped", work: [`${num(w)} / 2 = ${num(w / 2)}`] },
        ],
      typed: { unit: "per second", hint: "Walk once around the edge of a circle with the radius r: speed times distance. Then divide by its area." },
      solution: ["Walk once around a circle of radius r. The speed on it is ω r and the way is 2 π r, so speed times way is 2 π ω r².", "Divide by the area π r². What is left is 2 ω, whatever r is.", back ? `So ω is half of ${num(2 * w)}: ${num(w)} ${w === 1 ? "radian" : "radians"} a second.` : `So Ω = 2 × ${num(w)} = ${num(2 * w)} per second.`],
      sense: "The distance from the middle drops out. A paddle wheel spins just as fast at the edge as in the middle.",
      proof: () => (back ? solve((o) => smallLoop((q) => o * q, 0.1) - 2 * w, 0, 100) : smallLoop((q) => w * q, R / 100)),
    };
  }
  if (level === 2) {
    const kind = r.pick(["none", "block", "other", "other", "other"] as const), r1 = r.pick([1, 2, 3, 4, 5]), r2 = r1 + r.pick([1, 2, 3, 4]), v1 = r.pick([2, 3, 4, 5, 6, 8, 10, 12]);
    const v2 = kind === "none" ? (v1 * r1) / r2 : kind === "block" ? (v1 * r2) / r1 : r.pick([2, 3, 4, 5, 6, 7, 8, 9, 10]);
    if (Math.abs(round(v2, 3) - v2) > 1e-9 || v1 === v2) return null;
    const O = (2 * (r2 * v2 - r1 * v1)) / (r2 * r2 - r1 * r1), plain = (v2 - v1) / (r2 - r1), sum = (2 * (r2 * v2 + r1 * v1)) / (r2 * r2 - r1 * r1), loop = r2 * v2 - r1 * v1, half = (r2 * r2 - r1 * r1) / 2;
    if (kind === "other" && Math.abs(O) < 0.15) return null;
    const story = r.pick(["In a small whirl", "In a round basin that somebody has stirred", "Around a drain", "In a stirred bowl"]);
    const parts = {
      question: `${story} the water goes around in circles. ${capital(r1 === 1 ? "one centimeter" : `${r1} cm`)} from the middle it runs at ${num(v1)} cm/s, and ${r2} cm from the middle at ${num(v2)} cm/s, the same way around. How large is the vorticity between these two circles, on average? (Plus means the way the water goes around.)`,
      why: `A loop with an angle of 1 radian: outside ${num(v2)} × ${r2} = ${num(v2 * r2)}, inside ${num(v1)} × ${r1} = ${num(v1 * r1)} the other way. The difference ${num(loop)}, divided by the area ${num(half)}, is ${num(O)}.`,
      solution: ["Take a loop with an angle of 1 radian: out along the outer circle, in, back along the inner circle, and out again. The two short sides run across the flow and count nothing.", `The outer arc is ${r2} cm long: ${num(v2)} × ${r2} = ${num(v2 * r2)}.`, `The inner arc is ${r1} cm long, and there you walk against the water: −${num(v1)} × ${r1} = −${num(v1 * r1)}.`, `The area is ½ × (${r2}² − ${r1}²) = ${num(half)} cm².`, `Ω = (${num(v2 * r2)} − ${num(v1 * r1)}) / ${num(half)} = ${num(O)} per second.`],
      sense: Math.abs(O) < 1e-9 ? "Here speed times distance is the same on both circles. That is the 1/r whirl, and a paddle wheel is carried around in it without turning." : O < 0 ? "It is below zero. The inner side is so fast that a paddle wheel turns against the way of the whirl." : kind === "block" ? "The speed grows just as the distance does. So the water turns as one block, and Ω is twice its rate of turning." : "A paddle wheel is carried around, and it also turns on its axle, in the same sense as the whirl.",
    };
    const all = [
      { value: sum, why: "On the inner arc you walk against the water, so it counts minus. You added both.", mistake: "lost-direction", work: [`(${num(v2 * r2)} + ${num(v1 * r1)}) / ${num(half)} = ${num(sum)}`] },
      { value: plain, why: "You took only the slope of the speed. The outer arc is also longer than the inner one, and that counts as well.", mistake: "one-part-only", work: [`(${num(v2)} − ${num(v1)}) / (${r2} − ${r1}) = ${num(plain)}`] },
      { value: loop, why: "That is what is left when you walk around the loop. To get Ω, divide it by the area of the loop.", mistake: "stopped-early", work: [`${num(v2 * r2)} − ${num(v1 * r1)} = ${num(loop)}`] },
      { value: v1 / r1 + v2 / r2, why: "You added the rates at which the two circles go around. Going around is not yet turning on the spot.", mistake: "around-means-turning", work: [`${num(v1)} / ${r1} + ${num(v2)} / ${r2} = ${num(v1 / r1 + v2 / r2)}`] },
    ];
    const proof = () => { let s = 0; const n = 400, across = (r2 - r1) / n, at = (q: number) => v1 + ((v2 - v1) * (q - r1)) / (r2 - r1); for (let i = 0; i < n; i++) { const q = r1 + (i + 0.5) * across; s += smallLoop(at, q) * q * across; } return Math.abs(O) < 1e-9 ? Math.round(s * 1e6) / 1e6 + 0 : s / half; };
    // Not always in the middle: sometimes only larger wrong ones.
    const above = r.chance(0.6);
    if (Math.abs(O) < 1e-9 || r.chance(0.35)) return {
      question: parts.question, solution: parts.solution, sense: parts.sense, proof,
      right: { text: `${num(Math.abs(O) < 1e-9 ? 0 : O)} per second`, value: Math.abs(O) < 1e-9 ? 0 : O, why: parts.why },
      wrong: r.shuffle(all.filter((w) => (above ? w.value > O + 1e-9 : Math.abs(w.value) > 1e-9))).slice(0, 3).map((w) => ({ ...w, text: `${num(w.value)} per second` })),
    };
    return { question: parts.question, solution: parts.solution, sense: parts.sense, proof, right: { value: O, why: parts.why }, wrong: all, typed: { unit: "per second", hint: "Walk around a slice between the two circles: with the water along the outer arc, against it along the inner one. Then divide by the area." } };
  }
  if (r.chance(0.5)) {
    const [what, a, w, far, unit] = r.pick([["a tornado", r.pick([40, 50, 60, 80]), r.pick([0.8, 1, 1.2]), r.pick([2, 2.5, 4, 5]), "m"], ["a whirl in a lake", r.pick([0.2, 0.3, 0.5]), r.pick([2, 3, 4]), r.pick([2, 3, 4, 5]), "m"], ["the core of a small storm", r.pick([200, 300, 500]), r.pick([0.05, 0.08, 0.1]), r.pick([2, 3, 4, 5]), "m"]] as const), R = round(a * far, 4), edge = w * a, v = edge / far, askLoop = r.chance(0.4), G = 2 * Math.PI * a * edge;
    return {
      question: `Take this model of ${what}. Inside a core with a radius of ${num(a)} ${unit} everything turns as one block, making ${num(w)} ${w === 1 ? "radian" : "radians"} a second. Outside the core there is no vorticity. ${askLoop ? `How large is the circulation around a circle of radius ${num(R)} m?` : `How fast does the ${what.includes("lake") ? "water" : "air"} move ${num(R)} m from the middle?`}`,
      right: { value: askLoop ? G : v, why: askLoop ? `At the edge of the core the speed is ${num(w)} × ${num(a)} = ${num(edge)} m/s, so the circulation is 2 π × ${num(a)} × ${num(edge)} = ${num(G)} m²/s. Farther out nothing is added.` : `At the edge of the core the speed is ${num(w)} × ${num(a)} = ${num(edge)} m/s. Outside, it falls as 1/r. ${num(far)} times as far out it is ${num(v)} m/s.` },
      wrong: askLoop
        ? [
          { value: 2 * Math.PI * R * w * R, why: "You let everything out there turn with the core. But the block ends at the edge of the core.", mistake: "around-means-turning", work: [`2 π × ${num(R)} × ${num(w * R)} = ${num(2 * Math.PI * R * w * R)}`] },
          { value: 0, why: "Outside the core nothing turns on the spot, that is true. But the circle also has the core inside it, and that counts.", mistake: "one-part-only", work: ["Ω = 0 out there, so the circulation is 0"] },
          { value: G / 2, why: "The vorticity in the core is twice its rate of turning. You used ω times the area.", mistake: "formula-slipped", work: [`${num(w)} × π × ${num(a)}² = ${num(G / 2)}`] },
          { value: G / far, why: "The speed does fall by this factor. But the way around grows by the same factor, so speed times way stays the same.", mistake: "one-part-only", work: [`${num(G)} / ${num(far)} = ${num(G / far)}`] },
        ]
        : [
          { value: w * R, why: "You let everything out there turn along with the core. But the block ends at the edge of the core.", mistake: "around-means-turning", work: [`${num(w)} × ${num(R)} = ${num(w * R)} m/s`] },
          { value: edge, why: "That is the speed at the edge of the core. Farther out it is slower.", mistake: "stopped-early", work: [`${num(w)} × ${num(a)} = ${num(edge)} m/s`] },
          { value: v / far, why: "You let it fall with the square of the distance. In a whirl without vorticity it falls only as 1/r: twice as far out, half as fast.", mistake: "formula-slipped", work: [`${num(edge)} / ${num(far)}² = ${num(v / far)} m/s`] },
        ],
      typed: { unit: askLoop ? "m²/s" : "m/s", hint: askLoop ? "Speed times way around is the same for every circle outside the core. Work it out where you know the speed." : "Outside the core speed × distance stays the same. Where do you know both?" },
      solution: ["Outside the core there is no vorticity. So a loop out there adds nothing, and speed × way around is the same for every circle around the core.", `At the edge of the core we know the speed: ω r = ${num(w)} × ${num(a)} = ${num(edge)} m/s.`, askLoop ? `The way around the core is 2 π × ${num(a)} = ${num(2 * Math.PI * a)} m. So the circulation is ${num(2 * Math.PI * a)} × ${num(edge)} = ${num(G)} m²/s, at ${num(R)} m as well.` : `${num(R)} m is ${num(far)} times as far out. The way around is ${num(far)} times as long, so the speed is ${num(edge)} / ${num(far)} = ${num(v)} m/s.`],
      sense: askLoop ? "It is also the vorticity of the core, 2 ω, times the area of the core. That is Stokes's theorem." : "The wind is strongest at the edge of the core. Farther in and farther out it is weaker.",
      proof: () => { const total = area((q) => (q < a ? 2 * w : 0) * 2 * Math.PI * q, 0, R, 20000); return askLoop ? total : total / (2 * Math.PI * R); },
    };
  }
  const [rule, n] = r.pick([["the speed is the same at every distance from the middle", 0], ["the speed grows with the square of the distance from the middle", 2], ["the speed grows as the square root of the distance from the middle", 0.5], ["the speed falls as one over the root of the distance: four times as far out it is half as fast", -0.5]] as const), [whirl, v, R] = r.pick([["In a stirred basin", r.pick([0.1, 0.2, 0.3, 0.4, 0.5, 1]), r.pick([0.1, 0.2, 0.25, 0.4, 0.5])], ["In a whirl of dust and wind", r.pick([2, 3, 4, 5, 6, 8, 10]), r.pick([1, 2, 4, 5])], ["In a wide whirl in the sea", r.pick([0.5, 1, 2, 3, 4]), r.pick([5, 10, 20, 50])]] as const), O = ((1 + n) * v) / R, bend = v / R, slope = (n * v) / R;
  return {
    question: `${whirl} ${rule}. ${num(R)} m from the middle it is ${num(v)} m/s. How large is the vorticity there?`,
    right: { value: O, why: `The path bends, and that turns a straw along it by v/r = ${num(bend)} in each second. The slope of the speed turns a straw across it by ${num(slope)}. Together ${num(O)}.` },
    wrong: [
      ...(n === 0 ? [{ value: 0, why: "The speed does not change with the distance, that is true. But the outer arc of a loop is longer than the inner one, so something is left over.", mistake: "one-part-only", work: ["No slope, so Ω = 0"] }] : [{ value: slope, why: "That is only the slope of the speed. The path also bends, and that turns a straw lying along it.", mistake: "one-part-only", work: [`Slope: ${num(n)} × ${num(v)} / ${num(R)} = ${num(slope)}`] }]),
      { value: 2 * bend, why: "Twice v/r is right only if everything turns as one block. Here the speed does not grow in step with the distance.", mistake: "around-means-turning", work: [`2 × ${num(v)} / ${num(R)} = ${num(2 * bend)}`] },
      ...(n === 0 ? [{ value: bend / 2, why: "There is no half here. The outer and the inner arc differ by just as much as the loop is wide.", mistake: "formula-slipped", work: [`½ × ${num(v)} / ${num(R)} = ${num(bend / 2)}`] }] : [{ value: bend, why: "That is only the bend of the path. The speed also changes with the distance, and that turns the straw lying across.", mistake: "one-part-only", work: [`${num(v)} / ${num(R)} = ${num(bend)}`] }]),
      ...(n > 0 ? [{ value: bend - slope, why: "Both turn the same way here, for the water farther out is faster. So the two add.", mistake: "lost-direction", work: [`${num(bend)} − ${num(slope)} = ${num(bend - slope)}`] }] : n < 0 ? [{ value: bend - slope, why: "The speed falls outward, so this straw turns the other way. Its part has to be taken away.", mistake: "lost-direction", work: [`${num(bend)} + ${num(-slope)} = ${num(bend - slope)}`] }] : []),
    ],
    typed: { unit: "per second", hint: "Lay down a cross of two straws, one along the flow and one pointing outward. How fast does each one turn?" },
    solution: ["Lay a small cross of two straws on the water. Ω is the turning of both, added up.", `The straw along the flow follows the bend of the path. It turns by v/r = ${num(v)} / ${num(R)} = ${num(bend)} ${bend === 1 ? "radian" : "radians"} in each second.`, `The straw that points outward turns if its outer end is faster than its inner end. That is the slope of the speed. ${n === 0 ? "Here it is zero." : `One percent farther out the speed is ${n === 2 ? "2 percent" : "half a percent"} ${n < 0 ? "less" : "greater"}, so the slope is ${num(n)} × v/r = ${num(slope)}.`}`, `Ω = ${num(bend)} ${slope < 0 ? "−" : "+"} ${num(Math.abs(slope))} = ${num(O)} per second.`],
    sense: "For a solid block both straws turn alike and give 2 ω. For the 1/r whirl they turn against each other and give zero.",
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
        question: faster ? `${liquid} runs through a level pipe at ${num(v1)} m/s, and at ${num(v2)} m/s where the pipe is narrow. By how many kilopascals is the pressure lower in the narrow part? Leave out the friction.` : `${liquid} runs through a level pipe at ${num(v2)} m/s. Then the pipe gets wider, and the speed goes down to ${num(v1)} m/s. By how many kilopascals does the pressure rise? Leave out the friction.`,
        right: { value: drop, why: `½ × ${num(rho)} × (${num(v2 * v2)} − ${num(v1 * v1)}) = ${num(drop * 1000)} Pa, or ${num(drop)} kPa.` },
        wrong: [
          { value: (0.5 * rho * (v2 - v1) ** 2) / 1000, why: `You squared the difference of the speeds, ${num(v2 - v1)} m/s. Square each speed first and subtract afterwards.`, mistake: "square-last", work: [`½ × ${num(rho)} × ${num(v2 - v1)}² = ${num(0.5 * rho * (v2 - v1) ** 2)} Pa = ${num((0.5 * rho * (v2 - v1) ** 2) / 1000)} kPa`] },
          { value: 2 * drop, why: "The ½ of ½ ρ v² got lost.", mistake: "formula-slipped", work: [`${num(rho)} × (${num(v2 * v2)} − ${num(v1 * v1)}) = ${num(2000 * drop)} Pa = ${num(2 * drop)} kPa`] },
          { value: (0.5 * rho * v2 * v2) / 1000, why: `That would be the drop if it had been at rest before. It was moving at ${num(v1)} m/s already.`, mistake: "one-part-only", work: [`½ × ${num(rho)} × ${num(v2)}² = ${num(0.5 * rho * v2 * v2)} Pa = ${num((0.5 * rho * v2 * v2) / 1000)} kPa`] },
          { value: drop * 1000, why: "That is in pascals. The question wants kilopascals.", mistake: "stopped-early", work: [`½ × ${num(rho)} × ${num(v2 * v2 - v1 * v1)} = ${num(drop * 1000)}`] },
        ],
        typed: { unit: "kPa", hint: "½ ρ v² for each place, and then the difference. Divide by 1,000 at the end." },
        solution: ["The pipe is level, so p + ½ ρ v² is the same at both places.", `Fast: ½ × ${num(rho)} × ${num(v2)}² = ${num(0.5 * rho * v2 * v2)} Pa. Slow: ½ × ${num(rho)} × ${num(v1)}² = ${num(0.5 * rho * v1 * v1)} Pa.`, `The pressure makes up for the difference: ${num(drop * 1000)} Pa, or ${num(drop)} kPa.`],
        sense: `That is the pressure under ${num((drop * 100000) / rho / 10)} cm of the liquid. You could see it in thin upright tubes on the pipe.`,
        // Another way: push one cubic meter along by the drop in pressure, as Newton would.
        proof: () => solve((p) => moving({ vx: v1 }, () => [(p * 1000) / rho, 0], (b) => b.x >= 1, 0.0005).vx - v2, 0.01, 200),
      };
    }
    if (kind === 1) {
      const [what, rho, speeds] = r.pick([["Water streams past a bridge pillar at", 1000, [0.5, 1, 1.5, 2, 3, 4, 5]], ["The wind blows straight at a wall at", 1.2, [10, 15, 20, 25, 30, 40]], ["A car drives through still air at", 1.2, [20, 25, 30, 35, 40, 50]], ["A cyclist rides through still air at", 1.2, [5, 8, 10, 12, 15]], ["A plane flies through air at", 1.2, [50, 60, 70, 80, 100]]] as const), v = r.pick(speeds), p = 0.5 * rho * v * v, where = what.includes("pillar") ? "at the very front of the pillar" : what.includes("wall") ? "in the middle of the wall" : what.includes("car") ? "in the middle of its front" : what.includes("cyclist") ? "on the cyclist's chest" : "at the tip of its nose";
      return {
        question: `${what} ${num(v)} m/s. ${capital(where)} the ${rho > 100 ? "water" : "air"} is brought to rest. By how many pascals is the pressure there greater than far away? Take ${num(rho)} kg/m³.`,
        right: { value: p, why: `All of ½ ρ v² turns into pressure: ½ × ${num(rho)} × ${num(v)}² = ${num(p)} Pa.` },
        wrong: [
          { value: 2 * p, why: "The ½ of ½ ρ v² got lost.", mistake: "formula-slipped", work: [`${num(rho)} × ${num(v)}² = ${num(2 * p)} Pa`] },
          { value: 0.5 * rho * v, why: "The speed has to be squared. Twice as fast means four times the pressure.", mistake: "grows-evenly", work: [`½ × ${num(rho)} × ${num(v)} = ${num(0.5 * rho * v)}`] },
          { value: v * v, why: "That is only the square of the speed. How heavy the fluid is counts too.", mistake: "one-part-only", work: [`${num(v)}² = ${num(v * v)}`] },
        ],
        typed: { unit: "Pa", hint: "Follow the streamline that ends there. The height stays the same, and at its end the speed is zero." },
        solution: ["Follow the streamline that runs right into this spot. The height does not change, so p + ½ ρ v² stays the same.", "At the spot the speed is zero, so there the whole sum is pressure.", `It is greater by ½ × ${num(rho)} × ${num(v)}² = ${num(p)} Pa.`],
        sense: `On one square meter that is a push of ${num(p)} N, ${p > 9000 ? "more than the weight of a car" : `like the weight of ${num(p / 10, 2)} kg`}.`,
        proof: () => { const kg = rho, steps = 2000; let p2 = 0, u = v; for (let i = 0; i < steps; i++) { p2 += kg * (u - v / steps / 2) * (v / steps); u -= v / steps; } return p2; },
      };
    }
    const h = r.pick([0.2, 0.45, 0.8, 1.25, 1.8, 2.45, 3.2, 4.05, 5, 7.2, 1, 2, 3, 4, 6]), v = Math.sqrt(2 * g * h), what = r.pick(["A rain barrel has", "A tank has", "A water tower has", "A big bucket has", "A dam has"]), up = r.pick(["the water surface", "the surface of the water"]);
    if ((h > 1.3 && /barrel|bucket/.test(what)) || (h < 1.5 && /tower|dam/.test(what))) return null;
    return {
      question: `${what} a small hole ${num(h)} m below ${up}. How fast does the jet leave the hole? Take g = 10.`,
      right: { value: v, why: `√(2 × 10 × ${num(h)}) = √${num(2 * g * h)} = ${num(v)} m/s, as fast as a stone that fell ${num(h)} m.` },
      wrong: [
        { value: 2 * g * h, why: "That is the square of the speed. The root is still missing.", mistake: "stopped-early", work: [`2 × 10 × ${num(h)} = ${num(2 * g * h)}`] },
        { value: Math.sqrt(g * h), why: "The 2 got lost. It comes from the ½ of ½ ρ v².", mistake: "formula-slipped", work: [`√(10 × ${num(h)}) = ${num(Math.sqrt(g * h))} m/s`] },
        { value: g * h, why: "The energy of the height, g h, turns into ½ v². So take it twice, and then the root.", mistake: "formula-slipped", work: [`10 × ${num(h)} = ${num(g * h)}`] },
      ],
      typed: { unit: "m/s", hint: "In the jet and at the surface the pressure is that of the air. So height turns into motion: ½ v² = g h." },
      solution: ["Follow a streamline from the surface to the jet. At both ends the pressure is that of the air, so it drops out.", `At the surface the water hardly moves. So all the motion comes from the height: ½ v² = g h.`, `v = √(2 g h) = √(2 × 10 × ${num(h)}) = ${num(v)} m/s.`],
      sense: "Neither the size of the hole nor that of the tank comes in, as long as the hole is small.",
      proof: () => moving({ y: h }, () => [0, -g], (b) => b.y <= 0, 0.00005).vy * -1,
    };
  }
  if (level === 2) {
    const kind = r.int(0, 3);
    if (kind === 0) {
      const byWidth = r.chance(0.5), k = byWidth ? r.pick([1.5, 2, 2.5]) : r.pick([2, 3, 4, 5]), v = r.pick([0.5, 0.8, 1, 1.2, 1.5, 2]), f = byWidth ? k * k : k, v2 = v * f, drop = 0.5 * (v2 * v2 - v * v);
      if (v2 > 9) return null;
      const word = byWidth ? `its width goes down by the factor ${num(k)}` : `its opening gets ${num(k)} times smaller`;
      return {
        question: `Water runs at ${num(v)} m/s through a level round pipe. Then the pipe narrows: ${word}. By how many kilopascals does the pressure fall? Leave out the friction.`,
        right: { value: drop, why: `The water gets ${num(f)} times as fast, ${num(v2)} m/s. ½ × 1,000 × (${num(v2 * v2, 4)} − ${num(v * v)}) = ${num(drop * 1000, 4)} Pa, or ${num(drop, 4)} kPa.` },
        wrong: [
          ...(byWidth ? [{ value: 0.5 * ((v * k) ** 2 - v * v), why: `You made the water ${num(k)} times as fast. But the opening goes with the square of the width, so it is ${num(f)} times.`, mistake: "grows-evenly", work: [`${num(v)} × ${num(k)} = ${num(v * k)} m/s`, `½ × 1,000 × (${num((v * k) ** 2)} − ${num(v * v)}) = ${num(500 * ((v * k) ** 2 - v * v))} Pa = ${num(0.5 * ((v * k) ** 2 - v * v))} kPa`] }] : [{ value: 0.5 * ((v * k * k) ** 2 - v * v), why: `You squared the factor ${num(k)}. It belongs to the opening already, not to the width.`, mistake: "formula-slipped", work: [`${num(v)} × ${num(k * k)} = ${num(v * k * k)} m/s`, `½ × 1,000 × (${num(v * k * k)}² − ${num(v)}²) = ${num(500 * ((v * k * k) ** 2 - v * v))} Pa = ${num(0.5 * ((v * k * k) ** 2 - v * v))} kPa`] }]),
          { value: 0.5 * (v2 - v) ** 2, why: `You squared the difference of the speeds, ${num(v2 - v)} m/s. Square each speed first.`, mistake: "square-last", work: [`½ × 1,000 × ${num(v2 - v)}² = ${num(500 * (v2 - v) ** 2)} Pa = ${num(0.5 * (v2 - v) ** 2)} kPa`] },
          { value: 0.5 * v2 * v2, why: "You forgot that the water was moving before.", mistake: "one-part-only", work: [`½ × 1,000 × ${num(v2)}² = ${num(500 * v2 * v2)} Pa = ${num(0.5 * v2 * v2)} kPa`] },
          { value: 2 * drop, why: "The ½ of ½ ρ v² got lost.", mistake: "formula-slipped", work: [`1,000 × (${num(v2 * v2, 4)} − ${num(v * v)}) = ${num(drop * 2000, 4)} Pa = ${num(drop * 2, 4)} kPa`] },
        ],
        typed: { unit: "kPa", hint: "Two steps: first how fast the water runs in the narrow part, then what that costs in pressure." },
        solution: [byWidth ? `The width is ${num(k)} times smaller, so the opening is ${num(k)}² = ${num(f)} times smaller.` : `The opening is ${num(k)} times smaller, and the same water must get through.`, `So the water runs ${num(f)} times as fast: ${num(v)} × ${num(f)} = ${num(v2)} m/s.`, "The pipe is level, so the gain in ½ ρ v² is paid for by the pressure.", `½ × 1,000 × (${num(v2)}² − ${num(v)}²) = 500 × ${num(v2 * v2 - v * v, 4)} = ${num(drop * 1000, 4)} Pa, or ${num(drop, 4)} kPa.`],
        sense: `That is about what ${num(round(drop / 10, 2))} m of water would press.`,
        proof: () => solve((p) => moving({ vx: v }, () => [p, 0], (b) => b.x >= 1, 0.0005).vx - v2, 0.001, 300),
      };
    }
    if (kind === 1) {
      const p1 = r.pick([200, 250, 300, 350, 400]), h = r.pick([3, 4, 5, 6, 8, 10, 12]), up = r.chance(0.65), v1 = r.pick([1, 1.5, 2]), v2 = v1 * r.pick([2, 3, 4]), lift = up ? -10 * h : 10 * h, motion = -0.5 * (v2 * v2 - v1 * v1), p2 = p1 + lift + motion;
      if (v2 > 8 || p2 < 40) return null;
      return {
        question: `In a pipe ${up ? "in the cellar" : "on an upper floor"} water runs at ${num(v1)} m/s under a pressure of ${p1} kPa. The pipe goes ${up ? "up" : "down"} by ${h} m and gets narrower, so that the water runs at ${num(v2)} m/s there. How large is the pressure at that place, in kilopascals? Take g = 10 and leave out the friction.`,
        right: { value: p2, why: `${up ? "Going up costs" : "Going down gives"} ${10 * h} kPa, and getting faster costs ${num(-motion)} kPa. ${p1} ${up ? "−" : "+"} ${10 * h} − ${num(-motion)} = ${num(p2)} kPa.` },
        wrong: [
          { value: p1 + lift - motion, why: "Getting faster costs pressure. You added it.", mistake: "squeezed-presses-harder", work: [`${p1} ${up ? "−" : "+"} ${10 * h} + ${num(-motion)} = ${num(p1 + lift - motion)} kPa`] },
          { value: p1 - lift + motion, why: up ? "Going up costs pressure, for the water below has to carry the water above. You added it." : "Going down the pressure rises, for there is more water above. You took it away.", mistake: "lost-direction", work: [`${p1} ${up ? "+" : "−"} ${10 * h} − ${num(-motion)} = ${num(p1 - lift + motion)} kPa`] },
          { value: p1 + motion, why: "You left out the height. Each meter of water counts 10 kPa.", mistake: "one-part-only", work: [`${p1} − ${num(-motion)} = ${num(p1 + motion)} kPa`] },
          { value: p1 + lift, why: "You left out the speed. The water runs faster up there, and that has to be paid for.", mistake: "one-part-only", work: [`${p1} ${up ? "−" : "+"} ${10 * h} = ${p1 + lift} kPa`] },
        ].filter((w) => w.value > 0),
        typed: { unit: "kPa", hint: "Three parts: pressure, motion and height. Work out how much the last two change, and let the pressure pay." },
        solution: ["Along the pipe p + ½ ρ v² + ρ g h stays the same. So see what the height and the speed do.", `Height: 1,000 × 10 × ${h} = ${num(10000 * h)} Pa. Going ${up ? "up costs" : "down gives"} ${10 * h} kPa of pressure.`, `Speed: ½ × 1,000 × (${num(v2 * v2)} − ${num(v1 * v1)}) = ${num(-motion * 1000)} Pa. Getting faster costs ${num(-motion)} kPa.`, `p = ${p1} ${up ? "−" : "+"} ${10 * h} − ${num(-motion)} = ${num(p2)} kPa.`],
        sense: `${10 * h > -1.5 * motion ? `The ${h} meters matter more than the speed here.` : "Height and speed both count here."} The higher the floor, the weaker the water comes out of the tap.`,
        proof: () => { let left = p1; const steps = 1000; for (let i = 0; i < steps; i++) { left += lift / steps; const a = v1 + ((v2 - v1) * i) / steps, b = v1 + ((v2 - v1) * (i + 1)) / steps; left -= ((a + b) / 2) * (b - a); } return left; },
      };
    }
    if (kind === 2) {
      const v = r.pick([20, 25, 30, 40, 50, 60, 70, 80, 100]), water = r.chance(0.35), rho = water ? 1000 : r.pick([1.2, 1, 0.8]), u = water ? r.pick([1, 1.5, 2, 3, 4, 5, 6, 8]) : v, p = 0.5 * rho * u * u;
      return {
        question: water ? `A thin tube on a boat points straight ahead into the water. In its mouth the pressure is ${num(p / 1000)} kPa greater than in the water around it at the same depth. How fast does the boat go?` : `A thin tube on a plane points straight ahead. In its mouth the pressure is ${num(p, 4)} Pa greater than in the air around it. The air has ${num(rho)} kg/m³. How fast does the plane move through the air?`,
        right: { value: u, why: `½ ρ v² = ${num(p, 4)} Pa, so v² = 2 × ${num(p, 4)} / ${num(rho)} = ${num(u * u)}, and v = ${num(u)} m/s.` },
        wrong: [
          { value: u * u, why: "That is the square of the speed. The root is still missing.", mistake: "stopped-early", work: [`2 × ${num(p, 4)} / ${num(rho)} = ${num(u * u)}`] },
          { value: u / Math.SQRT2, why: "The 2 got lost. It comes from the ½ of ½ ρ v².", mistake: "formula-slipped", work: [`√(${num(p, 4)} / ${num(rho)}) = ${num(u / Math.SQRT2)} m/s`] },
          { value: p / (0.5 * rho * 10), why: "This is not falling, so there is no g in it. The pressure comes from ½ ρ v².", mistake: "formula-slipped", work: [`2 × ${num(p, 4)} / (${num(rho)} × 10) = ${num(p / (0.5 * rho * 10))}`] },
        ],
        typed: { unit: "m/s", hint: "In the mouth of the tube the fluid is at rest. So the extra pressure is ½ ρ v²." },
        solution: [`Seen from the ${water ? "boat" : "plane"}, the ${water ? "water" : "air"} streams toward it and comes to rest in the mouth of the tube.`, "There ½ ρ v² has turned into pressure.", `So v² = 2 × ${num(p, 4)} / ${num(rho)} = ${num(u * u)}.`, `The root is ${num(u)} m/s.`],
        sense: `That is ${num(u * 3.6)} km/h. ${water ? "Ships measure their speed like this, too." : "Pilots read their speed in just this way."}`,
        proof: () => solve((s) => { let sum = 0; for (let i = 0; i < 500; i++) sum += rho * s * ((i + 0.5) / 500) * (s / 500); return sum - p; }, 0, 500),
      };
    }
    const H = r.pick([1, 1.2, 1.25, 1.5, 1.8, 2, 2.5, 3, 5]), d = round(H * r.pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.6, 0.7, 0.75, 0.8, 0.9]), 3), x = 2 * Math.sqrt(d * (H - d));
    return {
      question: `A tank stands on the ground, filled with water ${num(H)} m high. A small hole in its side lies ${num(d)} m below the surface. How far from the tank does the jet hit the ground? Take g = 10.`,
      right: { value: x, why: `The jet leaves at √(2 × 10 × ${num(d)}) = ${num(Math.sqrt(20 * d))} m/s and falls ${num(H - d)} m in ${num(Math.sqrt((H - d) / 5))} s. That makes ${num(x)} m.` },
      wrong: [
        { value: Math.sqrt(20 * d) * Math.sqrt(H / 5), why: `You let the jet fall ${num(H)} m, from the surface. But it starts at the hole, ${num(H - d)} m above the ground.`, mistake: "wrong-distance", work: [`√(2 × ${num(H)} / 10) = ${num(Math.sqrt(H / 5))} s`, `${num(Math.sqrt(20 * d))} × ${num(Math.sqrt(H / 5))} = ${num(Math.sqrt(20 * d) * Math.sqrt(H / 5))} m`] },
        { value: Math.sqrt(d * (H - d)), why: "A factor 2 got lost. It comes from the two roots, √(2 g d) and √(2 (H − d) / g).", mistake: "formula-slipped", work: [`√(${num(d)} × ${num(H - d)}) = ${num(Math.sqrt(d * (H - d)))} m`] },
        { value: Math.sqrt(20 * d), why: "That is the speed of the jet in m/s. Now ask how long it is in the air.", mistake: "stopped-early", work: [`√(2 × 10 × ${num(d)}) = ${num(Math.sqrt(20 * d))}`] },
        { value: 4 * d * (H - d), why: "That is the square of the way. The root is still missing.", mistake: "stopped-early", work: [`4 × ${num(d)} × ${num(H - d)} = ${num(4 * d * (H - d))}`] },
      ],
      typed: { unit: "m", hint: "Two questions: how fast does the jet leave the hole? And how long does it take to fall from the hole to the ground?" },
      solution: [`Height turns into motion: the jet leaves at √(2 × 10 × ${num(d)}) = ${num(Math.sqrt(20 * d))} m/s, straight to the side.`, `The hole is ${num(H)} − ${num(d)} = ${num(H - d)} m above the ground.`, `Falling that far takes √(2 × ${num(H - d)} / 10) = ${num(Math.sqrt((H - d) / 5))} s.`, `Way = speed × time. Under the two roots the 10 cancels, and what is left is 2 × √(${num(d)} × ${num(H - d)}) = ${num(x)} m.`],
      sense: `The farthest a jet can get here is ${num(H)} m, from a hole halfway down. A hole ${num(d)} m above the ground would send its jet to the same spot.`,
      proof: () => moving({ y: H - d, vx: moving({ y: d }, () => [0, -g], (b) => b.y <= 0, 0.0002).vy * -1 }, () => [0, -g], (b) => b.y <= 0, 0.0002).x,
    };
  }
  const kind = r.int(0, 3);
  if (kind === 0) {
    const k = r.pick([2, 3, 4, 5]), v = r.pick([0.5, 0.6, 0.8, 1, 1.2, 1.5, 2]), cm = 5 * (k * k - 1) * v * v, wide = r.chance(0.4) && (k === 4);
    if (cm > 260 || cm < 3 || Math.abs(round(cm, 4) - cm) > 1e-9) return null;
    return {
      question: `A level water pipe narrows to ${wide ? "half of its width" : `1/${k} of its opening`}. A thin open tube stands upright on the wide part and another on the narrow part. In the second one the water stands ${num(cm)} cm lower. How fast does the water run in the wide part? Take g = 10.`,
      right: { value: v, why: `The ${num(cm)} cm mean a drop of ${num(cm * 100)} Pa. It equals ½ ρ (${k}² − 1) v² = ${num(500 * (k * k - 1))} v², so v² = ${num(v * v)} and v = ${num(v)} m/s.` },
      wrong: [
        { value: Math.sqrt((cm * 100) / 500), why: "You forgot that the water is moving in the wide part as well. You need the difference of two squares.", mistake: "one-part-only", work: [`v² = ${num(cm * 100)} / 500 = ${num(cm / 5)}`, `v = ${num(Math.sqrt(cm / 5))} m/s`] },
        { value: k * v, why: "That is the speed in the narrow part. The question asks for the wide one.", mistake: "stopped-early", work: [`${k} × ${num(v)} = ${num(k * v)} m/s`] },
        { value: Math.sqrt((cm * 100) / 500) / (k - 1), why: `You squared the difference of the speeds, ${k} v − v. Square each speed first: ${k * k} v² − v².`, mistake: "square-last", work: [`${num(cm * 100)} = 500 × ${(k - 1) ** 2} × v²`, `v = ${num(Math.sqrt((cm * 100) / 500) / (k - 1))} m/s`] },
        { value: v * v, why: "That is the square of the speed. The root is still missing.", mistake: "stopped-early", work: [`${num(cm * 100)} / ${num(500 * (k * k - 1))} = ${num(v * v)}`] },
        { value: v * Math.SQRT1_2, why: "The ½ of ½ ρ v² got lost.", mistake: "formula-slipped", work: [`v² = ${num(cm * 100)} / ${num(1000 * (k * k - 1))} = ${num((v * v) / 2)}`] },
      ].slice(0, 4),
      typed: { unit: "m/s", hint: "Call the speed in the wide part v. How large is it in the narrow part? And how large is the drop in pascals?" },
      solution: [`${num(cm)} cm of water press with 1,000 × 10 × ${num(cm / 100)} = ${num(cm * 100)} Pa. That is the drop of the pressure.`, `Call the speed in the wide part v. ${wide ? "Half the width is a quarter of the opening, so" : "The opening is"} ${wide ? "" : `${k} times smaller, so `}in the narrow part it is ${k} v.`, `Bernoulli: ${num(cm * 100)} = ½ × 1,000 × (${k * k} v² − v²) = ${num(500 * (k * k - 1))} v².`, `v² = ${num(cm * 100)} / ${num(500 * (k * k - 1))} = ${num(v * v)}, and the root is ${num(v)} m/s.`],
      sense: "Such a gauge has no moving parts that could wear out. So it is built into pipes everywhere.",
      proof: () => solve((s) => moving({ vx: s }, () => [(cm * 100) / 1000, 0], (b) => b.x >= 1, 0.0005).vx - k * s, 0.05, 20),
    };
  }
  if (kind === 1) {
    const h = r.pick([0.5, 1, 1.5, 2, 3, 4, 5]), extra = r.pick([20, 30, 50, 80, 100, 150, 200, 300]), v = Math.sqrt(20 * h + 2 * extra);
    return {
      question: `A closed tank is partly filled with water. The air above the water has ${extra} kPa more pressure than the air outside. A small hole lies ${num(h)} m below the surface. How fast does the water shoot out? Take g = 10.`,
      right: { value: v, why: `Pressure and height together drive the jet: ½ ρ v² = ${num(extra * 1000)} + ${num(10000 * h)} Pa. So v² = ${num(v * v)}, and v = ${num(v)} m/s.` },
      wrong: [
        { value: Math.sqrt(20 * h), why: "That is the jet from an open tank. Here the air above the water pushes as well.", mistake: "one-part-only", work: [`√(2 × 10 × ${num(h)}) = ${num(Math.sqrt(20 * h))} m/s`] },
        { value: Math.sqrt(2 * extra), why: "You left out the height of the water above the hole.", mistake: "one-part-only", work: [`√(2 × ${num(extra * 1000)} / 1,000) = ${num(Math.sqrt(2 * extra))} m/s`] },
        { value: Math.sqrt(20 * h) + Math.sqrt(2 * extra), why: "You added two speeds. What adds up are the energies, so add before you take the root.", mistake: "square-last", work: [`${num(Math.sqrt(20 * h))} + ${num(Math.sqrt(2 * extra))} = ${num(Math.sqrt(20 * h) + Math.sqrt(2 * extra))} m/s`] },
        { value: v * v, why: "That is the square of the speed. The root is still missing.", mistake: "stopped-early", work: [`2 × ${extra} + 20 × ${num(h)} = ${num(v * v)}`] },
      ],
      typed: { unit: "m/s", hint: "Write Bernoulli's sum for the surface in the tank and for the jet. This time the two pressures are not the same." },
      solution: [`At the surface: the pressure is ${extra} kPa above that outside, the speed is almost zero, and the height is ${num(h)} m above the hole.`, "In the jet: the pressure is that of the air outside, the height is 0, and the speed is v.", `½ × 1,000 × v² = ${num(extra * 1000)} + 1,000 × 10 × ${num(h)} = ${num(extra * 1000 + 10000 * h)} Pa.`, `v² = ${num(v * v)}, so v = ${num(v)} m/s.`],
      sense: `The extra pressure works like ${extra / 10} m more of water on top. A garden sprayer uses this.`,
      proof: () => moving({ y: h + extra / 10 }, () => [0, -g], (b) => b.y <= 0, 0.0001).vy * -1,
    };
  }
  if (kind === 2) {
    const [thing, rho, V] = r.pick([["a bridge pier", 1000, r.pick([1, 1.5, 2, 2.5, 3, 4])], ["a round chimney", 1.2, r.pick([10, 15, 20, 25, 30])], ["a round tower", 1.2, r.pick([10, 15, 20, 25, 30])], ["an upright pipe", 1000, r.pick([0.5, 1, 2, 3])]] as const), p = 1.5 * rho * V * V, front = r.chance(0.35), out = front ? 2 * rho * V * V : p, flow = rho > 100 ? "water" : "wind";
    return {
      question: `The ${flow} streams at ${num(V)} m/s past ${thing}. Treat it as dry and without whirls, with ${num(rho)} kg/m³. By how many pascals is the pressure at the side of ${thing.replace(/^an? /, "the ")} lower than ${front ? "at its very front" : "in the stream far away"}?`,
      right: { value: out, why: front ? `At the front the speed is zero and at the side it is 2 × ${num(V)} = ${num(2 * V)} m/s. ½ × ${num(rho)} × ${num(4 * V * V)} = ${num(out)} Pa.` : `At the side the speed is 2 × ${num(V)} = ${num(2 * V)} m/s. ½ × ${num(rho)} × (${num(4 * V * V)} − ${num(V * V)}) = ${num(p)} Pa.` },
      wrong: [
        front ? { value: p, why: "That is the difference between the side and the stream far away. At the front the pressure is higher still.", mistake: "stopped-early", work: [`½ × ${num(rho)} × (${num(4 * V * V)} − ${num(V * V)}) = ${num(p)} Pa`] } : { value: 2 * rho * V * V, why: "You forgot that the stream far away is moving too.", mistake: "one-part-only", work: [`½ × ${num(rho)} × ${num(2 * V)}² = ${num(2 * rho * V * V)} Pa`] },
        { value: 0.5 * rho * V * V, why: front ? "That is what the front has more than the stream far away. At the side the pressure is lower than in the stream." : `You squared the extra speed, ${num(2 * V)} − ${num(V)}. Square both speeds first.`, mistake: front ? "one-part-only" : "square-last", work: [`½ × ${num(rho)} × ${num(V)}² = ${num(0.5 * rho * V * V)} Pa`] },
        { value: rho * V * V * (front ? 4 : 3), why: "The ½ of ½ ρ v² got lost.", mistake: "formula-slipped", work: [front ? `${num(rho)} × ${num(4 * V * V)} = ${num(4 * rho * V * V)} Pa` : `${num(rho)} × (${num(4 * V * V)} − ${num(V * V)}) = ${num(3 * rho * V * V)} Pa`] },
      ],
      typed: { unit: "Pa", hint: "How fast is dry water at the side of a round post? And how fast is it at the place you compare with?" },
      solution: [`At the side of a round post the flow is twice as fast as the stream: ${num(2 * V)} m/s.`, front ? "At the very front it is at rest." : `Far away it has ${num(V)} m/s.`, "The height is the same, so p + ½ ρ v² has one value everywhere.", front ? `So the side has ½ × ${num(rho)} × ${num(2 * V)}² = ${num(out)} Pa less than the front.` : `So the side has ½ × ${num(rho)} × (${num(4 * V * V)} − ${num(V * V)}) = ${num(p)} Pa less than the stream.`],
      sense: "In units of ½ ρ V² the pressure is 1 above the stream at the front and 3 below it at the side.",
      proof: () => { const fast = besidePost(V, 1, 1 + 1e-9); let sum = 0; const from = front ? 0 : V, n = 1000; for (let i = 0; i < n; i++) sum += rho * (from + ((i + 0.5) * (fast - from)) / n) * ((fast - from) / n); return sum; },
    };
  }
  const a = r.pick([0.5, 0.8, 1, 1.5, 2, 2.5]), b = r.pick([0.5, 1, 1.5, 2, 2.5, 3, 4]), p = 100 - 10 * (a + b);
  return {
    question: `A hose filled with water runs from a tank over the rim and down outside. Its highest point is ${num(a)} m above the water surface, and its open end is ${num(b)} m below the surface. The water flows. How large is the pressure in the highest point? The air has 100 kPa. Take g = 10 and leave out the friction.`,
    right: { value: p, why: `Up there the water is ${num(a)} m high and moves with ½ v² = g × ${num(b)}. That costs ${num(10 * a)} + ${num(10 * b)} kPa, so ${num(p)} kPa is left.` },
    wrong: [
      { value: 100 - 10 * a, why: "You counted the height, but not the motion. The water in the hose is running, and that costs pressure as well.", mistake: "one-part-only", work: [`100 − ${num(10 * a)} = ${num(100 - 10 * a)} kPa`] },
      { value: 100 + 10 * a, why: "Higher up the pressure is lower, not higher.", mistake: "lost-direction", work: [`100 + ${num(10 * a)} = ${num(100 + 10 * a)} kPa`] },
      { value: 100 - 10 * b, why: `You counted from the surface down to the open end. The highest point is ${num(a)} m above the surface.`, mistake: "wrong-distance", work: [`100 − ${num(10 * b)} = ${num(100 - 10 * b)} kPa`] },
      { value: 100 - 10 * a + 10 * b, why: "Moving water has less pressure than resting water, so the second part has to be taken away too.", mistake: "lost-direction", work: [`100 − ${num(10 * a)} + ${num(10 * b)} = ${num(100 - 10 * a + 10 * b)} kPa`] },
    ],
    typed: { unit: "kPa", hint: "First find ½ ρ v² in the hose from the open end. Then go from the surface up to the highest point." },
    solution: [`At the open end the pressure is that of the air, just as at the surface. So the ${num(b)} m of height have become motion: ½ ρ v² = 1,000 × 10 × ${num(b)} = ${num(10000 * b)} Pa.`, "The hose is equally wide everywhere, so the water has this speed at the highest point too.", `From the surface to the highest point the pressure pays for ${num(a)} m of height, ${num(10 * a)} kPa, and for the motion, ${num(10 * b)} kPa.`, `p = 100 − ${num(10 * a)} − ${num(10 * b)} = ${num(p)} kPa.`],
    sense: `It must stay above zero. So a siphon cannot lift water by more than 10 m, however strong the hose is.`,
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
      right: { value: each, why: `F = ρ V Γ = ${num(rho)} × ${V} × ${num(G)} = ${num(each)} N for each meter.` },
      wrong: [
        { value: each / 2, why: "There is no ½ here. The ½ of Bernoulli's rule has met a factor 2 on the way, and they cancel.", mistake: "formula-slipped", work: [`½ × ${num(rho)} × ${V} × ${num(G)} = ${num(each / 2)} N`] },
        { value: each * V, why: "You squared the speed. Here it comes in only once, because the other speed is hidden in Γ.", mistake: "formula-slipped", work: [`${num(rho)} × ${V}² × ${num(G)} = ${num(each * V)}`] },
        { value: V * G, why: `The density got lost. In thin air the same wing would lift less.`, mistake: "one-part-only", work: [`${V} × ${num(G)} = ${num(V * G)}`] },
        { value: rho * G, why: "You left out the speed. In still air nothing is lifted.", mistake: "one-part-only", work: [`${num(rho)} × ${num(G)} = ${num(rho * G)}`] },
      ],
      typed: { unit: "N", hint: "Density, times stream, times circulation." },
      solution: ["The lift on each meter of the wing is F = ρ V Γ: density, times stream, times circulation.", `${num(rho)} × ${V} × ${num(G)} = ${num(each)} N.`],
      sense: `One meter of this wing carries ${num(each / 10)} kg. Units: kg/m³ × m/s × m²/s = kg/s², and that is newtons for each meter.`,
      proof: () => pushedUp(rho, V, G / (2 * Math.PI * 0.7), 0.7),
    };
    if (kind === 1) return {
      question: `${wing} is ${num(L)} m long from tip to tip. It moves at ${V} m/s through ${fluid} with ${num(rho)} kg/m³, and the circulation around it is ${num(G)} m²/s. How many newtons of lift does the whole wing get?`,
      right: { value: each * L, why: `Each meter gets ${num(rho)} × ${V} × ${num(G)} = ${num(each)} N, and there are ${num(L)} of them: ${num(each * L)} N.` },
      wrong: [
        { value: each, why: "That is the lift on one meter of the wing. Take it for the whole length.", mistake: "stopped-early", work: [`${num(rho)} × ${V} × ${num(G)} = ${num(each)} N`] },
        { value: (each * L) / 2, why: "There is no ½ in F = ρ V Γ.", mistake: "formula-slipped", work: [`½ × ${num(each)} × ${num(L)} = ${num((each * L) / 2)} N`] },
        { value: each / L, why: "You divided by the length. A longer wing lifts more, not less.", mistake: "formula-slipped", work: [`${num(each)} / ${num(L)} = ${num(each / L)}`] },
      ],
      typed: { unit: "N", hint: "F = ρ V Γ is the lift on one meter of the wing." },
      solution: [`One meter of the wing gets ρ V Γ = ${num(rho)} × ${V} × ${num(G)} = ${num(each)} N.`, `The wing has ${num(L)} m, so it gets ${num(each)} × ${num(L)} = ${num(each * L)} N.`],
      sense: `That carries ${num((each * L) / 10)} kg.${rho < 1 ? " An airliner needs a strong circulation, because the air up there is thin." : ""}`,
      proof: () => L * pushedUp(rho, V, G / (2 * Math.PI * 1.3), 1.3),
    };
    return {
      question: `Each meter of ${body} gets ${num(each)} N of lift. It moves at ${V} m/s through ${fluid} with ${num(rho)} kg/m³. How large is the circulation around the wing?`,
      right: { value: G, why: `F = ρ V Γ, so Γ = ${num(each)} / (${num(rho)} × ${V}) = ${num(G)} m²/s.` },
      wrong: [
        { value: each / V, why: "The density got lost. Divide by it as well.", mistake: "one-part-only", work: [`${num(each)} / ${V} = ${num(each / V)}`] },
        { value: 2 * G, why: "You brought in a ½. But F = ρ V Γ has none.", mistake: "formula-slipped", work: [`2 × ${num(each)} / (${num(rho)} × ${V}) = ${num(2 * G)}`] },
        { value: each / (rho * V * V), why: "The speed comes in only once. The other speed is hidden in Γ.", mistake: "formula-slipped", work: [`${num(each)} / (${num(rho)} × ${V}²) = ${num(each / (rho * V * V))}`] },
      ],
      typed: { unit: "m²/s", hint: "F = ρ V Γ. Which of the four do you want?" },
      solution: ["The lift on each meter is F = ρ V Γ. We want Γ, so divide by ρ V.", `ρ V = ${num(rho)} × ${V} = ${num(rho * V)}, and Γ = ${num(each)} / ${num(rho * V)} = ${num(G)} m²/s.`],
      sense: `Say the wing is ${num(deep)} m wide from front to back. Then the ${fluid} above is faster than the ${fluid} below by about ${num(G / deep, 2)} m/s.`,
      proof: () => solve((q) => pushedUp(rho, V, q / (2 * Math.PI), 1) - each, 0, 2000),
    };
  }
  if (level === 2) {
    const kind = r.int(0, 2);
    if (kind === 0) {
      const V = r.pick([25, 30, 40, 50, 60, 80]), d = r.pick([2, 3, 4, 5, 6, 8]), c = r.pick([0.8, 1, 1.2, 1.5, 2]), rho = 1.2, up = V + d, low = V - d, G = 2 * d * c, F = rho * V * G;
      return {
        question: `A thin wing is ${num(c)} m wide from front to back. The air streams past at ${V} m/s. Along the top it runs at ${up} m/s on average, along the bottom at ${low} m/s. How many newtons of lift does each meter of the wing get? Take 1.2 kg/m³.`,
        right: { value: F, why: `Γ = ${up} × ${num(c)} − ${low} × ${num(c)} = ${num(G)} m²/s, and F = 1.2 × ${V} × ${num(G)} = ${num(F)} N.` },
        wrong: [
          { value: 0.5 * rho * (up - low) ** 2 * c, why: "You squared the difference of the speeds. Bernoulli asks for the square of each speed, and then the difference.", mistake: "square-last", work: [`½ × 1.2 × ${up - low}² × ${num(c)} = ${num(0.5 * rho * (up - low) ** 2 * c)} N`] },
          { value: rho * V * (up + low) * c, why: "Around the wing you go with the air on top and against it below. So the two sides are subtracted.", mistake: "lost-direction", work: [`Γ = (${up} + ${low}) × ${num(c)} = ${num((up + low) * c)}`, `1.2 × ${V} × ${num((up + low) * c)} = ${num(rho * V * (up + low) * c)} N`] },
          { value: G, why: "That is the circulation. Multiply it by the density and the stream.", mistake: "stopped-early", work: [`(${up} − ${low}) × ${num(c)} = ${num(G)}`] },
          { value: F / 2, why: "There is no ½ in F = ρ V Γ.", mistake: "formula-slipped", work: [`½ × 1.2 × ${V} × ${num(G)} = ${num(F / 2)} N`] },
        ],
        typed: { unit: "N", hint: "Walk once around the wing: along the top with the air, and back along the bottom against it. Speed times way, added up, is Γ." },
        solution: ["Walk once around the wing. The wing is thin, so only the way along the top and the way back along the bottom count.", `Top, with the air: ${up} × ${num(c)} = ${num(up * c)}. Bottom, against the air: −${low} × ${num(c)} = −${num(low * c)}.`, `Γ = ${num(up * c)} − ${num(low * c)} = ${num(G)} m²/s.`, `F = ρ V Γ = 1.2 × ${V} × ${num(G)} = ${num(F)} N for each meter.`],
        sense: `Test it with Bernoulli: ½ × 1.2 × (${up}² − ${low}²) = ${num(0.6 * (up * up - low * low))} Pa, on ${num(c)} m². It is the same.`,
        proof: () => { const strips = 1000; let sum = 0; for (let i = 0; i < strips; i++) sum += (0.5 * rho * up * up - 0.5 * rho * low * low) * (c / strips); return sum; },
      };
    }
    if (kind === 1) {
      const [thing, a, u, V, rho] = r.pick([["The turning tower of a wind-driven ship", r.pick([1, 1.5, 2, 2.5]), r.pick([15, 20, 25, 30]), r.pick([8, 10, 12, 15]), 1.2], ["A spinning paper tube", r.pick([0.02, 0.03, 0.04]), r.pick([2, 3, 4]), r.pick([3, 4, 5]), 1.2], ["A turning post in a river", r.pick([0.05, 0.1, 0.2]), r.pick([1, 2, 3]), r.pick([1, 1.5, 2]), 1000]] as const), G = 2 * Math.PI * a * u, F = rho * V * G, fluid = rho > 100 ? "water" : "air";
      return {
        question: `${thing} has a radius of ${num(a)} m. It drags the ${fluid} at its skin around with ${num(u)} m/s, in a whirl that falls as 1/r. A stream of ${num(V)} m/s flows past. How many newtons does each meter get, across the stream? Take ${num(rho)} kg/m³.`,
        right: { value: F, why: `Γ = 2 π × ${num(a)} × ${num(u)} = ${num(G)} m²/s, and F = ${num(rho)} × ${num(V)} × ${num(G)} = ${num(F)} N.` },
        wrong: [
          { value: rho * V * u, why: "You took the speed for the circulation. Γ is speed times the way around.", mistake: "one-part-only", work: [`${num(rho)} × ${num(V)} × ${num(u)} = ${num(rho * V * u)}`] },
          { value: rho * V * a * u, why: "The way around a circle is 2 π r, not r.", mistake: "formula-slipped", work: [`Γ = ${num(a)} × ${num(u)} = ${num(a * u)}`, `${num(rho)} × ${num(V)} × ${num(a * u)} = ${num(rho * V * a * u)} N`] },
          { value: G, why: "That is the circulation. Multiply it by the density and the stream.", mistake: "stopped-early", work: [`2 π × ${num(a)} × ${num(u)} = ${num(G)}`] },
          { value: rho * V * Math.PI * a * a * u, why: "You multiplied the speed by the area of the circle. It is the way around that counts.", mistake: "formula-slipped", work: [`Γ = π × ${num(a)}² × ${num(u)} = ${num(Math.PI * a * a * u)}`, `${num(rho)} × ${num(V)} × ${num(Math.PI * a * a * u)} = ${num(rho * V * Math.PI * a * a * u)} N`] },
        ],
        typed: { unit: "N", hint: "First the circulation: walk once around the skin, speed times way. Then F = ρ V Γ." },
        solution: [`Walk once around at the skin. The way is 2 π × ${num(a)} = ${num(2 * Math.PI * a)} m, and the speed is ${num(u)} m/s everywhere.`, `Γ = ${num(2 * Math.PI * a)} × ${num(u)} = ${num(G)} m²/s.`, `F = ρ V Γ = ${num(rho)} × ${num(V)} × ${num(G)} = ${num(F)} N for each meter.`],
        sense: `Farther out the way around is longer and the speed smaller, so any other circle gives the same Γ.${thing.includes("ship") ? " A few cargo ships really carry such towers to save fuel." : ""}`,
        proof: () => pushedUp(rho, V, u, a),
      };
    }
    const isPlane = r.chance(0.5), plane = isPlane ? "The wings of a plane" : "The blades of a hovering helicopter", kg = r.pick(isPlane ? [500, 800, 1000, 1500, 2000, 3000, 5000] : [400, 500, 600, 800, 1000, 1500, 2000]), w = r.pick(isPlane ? [3, 4, 5, 6, 8] : [12, 15, 16, 18, 20]), mass = (kg * w) / 10;
    if (mass < 300 || mass > 4000) return null;
    return {
      question: `${plane} catch ${num(kg)} kg of air in each second and send it downward at ${w} m/s. The air had no motion up or down before. What mass can this hold up${isPlane ? " in level flight" : ""}? Take g = 10.`,
      right: { value: mass, why: `Each second the air gets ${num(kg)} × ${w} = ${num(kg * w)} units of momentum downward. That is a push of ${num(kg * w)} N, enough for ${num(mass)} kg.` },
      wrong: [
        { value: kg * w, why: "That is the push in newtons. Each kilogram needs 10 of them.", mistake: "stopped-early", work: [`${num(kg)} × ${w} = ${num(kg * w)} N`] },
        { value: kg, why: "The machine does not have to weigh as much as the air it throws down each second. How fast it throws counts too.", mistake: "one-part-only", work: [`${num(kg)} kg of air hold up ${num(kg)} kg`] },
        { value: (0.5 * kg * w * w) / 10, why: "You took the energy ½ m v². A push is momentum per second, m v.", mistake: "formula-slipped", work: [`½ × ${num(kg)} × ${w}² = ${num(0.5 * kg * w * w)}`, `${num(0.5 * kg * w * w)} / 10 = ${num(0.05 * kg * w * w)} kg`] },
        { value: kg / w, why: "You divided. Faster air carries more momentum, so it holds up more, not less.", mistake: "formula-slipped", work: [`${num(kg)} / ${w} = ${num(kg / w)}`] },
      ],
      typed: { unit: "kg", hint: "Force is momentum given in each second. How much momentum does the air get?" },
      solution: [`In each second ${num(kg)} kg of air get ${w} m/s downward. That is ${num(kg * w)} kg·m/s of momentum.`, `Momentum per second is force. So the machine pushes the air down with ${num(kg * w)} N, and the air pushes the machine up just as hard.`, `Each kilogram weighs 10 N: ${num(kg * w)} / 10 = ${num(mass)} kg.`],
      sense: isPlane ? "Whatever happens in detail around a wing, this account must come out. Lift means that air is sent down." : "Stand below a hovering helicopter and you feel the air it sends down.",
      proof: () => solve((m) => moving({}, () => [0, -g + (kg * w) / m], (b) => b.t >= 1, 0.01).vy, 10, 20000),
    };
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const [plane, m, b, V, rho] = r.pick([["A glider", r.pick([360, 480, 540, 600]), r.pick([15, 18, 20]), r.pick([20, 25, 30]), 1.2], ["A small plane", r.pick([900, 990, 1080, 1200]), r.pick([10, 11, 12]), r.pick([40, 50, 60]), 1.2], ["An airliner", ...r.pick([[60000, 30], [72000, 36], [72000, 40], [150000, 60], [240000, 60]] as const), r.pick([200, 240, 250]), 0.4]] as const), G = (m * g) / (rho * V * b);
    return {
      question: `${plane} of ${num(m)} kg flies level at ${V} m/s. Its wing is ${b} m long from tip to tip, and the air has ${num(rho)} kg/m³. How large must the circulation around the wing be, if it is the same all along? Take g = 10.`,
      right: { value: G, why: `The lift must be ${num(m * g)} N, so ${num((m * g) / b)} N on each meter. Γ = ${num((m * g) / b)} / (${num(rho)} × ${V}) = ${num(G)} m²/s.` },
      wrong: [
        { value: G * b, why: `You let one meter of wing carry everything. The ${b} m share the weight.`, mistake: "one-part-only", work: [`${num(m * g)} / (${num(rho)} × ${V}) = ${num(G * b)}`] },
        { value: G / 10, why: "You used the mass for the weight. Each kilogram needs 10 N.", mistake: "formula-slipped", work: [`${num(m)} / (${num(rho)} × ${V} × ${b}) = ${num(G / 10)}`] },
        { value: 2 * G, why: "You brought in a ½. But F = ρ V Γ has none.", mistake: "formula-slipped", work: [`2 × ${num((m * g) / b)} / (${num(rho)} × ${V}) = ${num(2 * G)}`] },
        { value: (m * g) / b, why: "That is the lift on each meter in newtons. One step is left.", mistake: "stopped-early", work: [`${num(m * g)} / ${b} = ${num((m * g) / b)} N`] },
      ],
      typed: { unit: "m²/s", hint: "Level flight: how large must the lift be? How much of it falls on one meter of wing?" },
      solution: [`In level flight the lift equals the weight: ${num(m)} × 10 = ${num(m * g)} N.`, `One meter of the wing carries ${num(m * g)} / ${b} = ${num((m * g) / b)} N.`, `F = ρ V Γ, so Γ = ${num((m * g) / b)} / (${num(rho)} × ${V}) = ${num(G)} m²/s.`],
      sense: m > 5000 ? "A heavy plane in thin air needs a lot. The whirls that trail off its wing tips can throw a small plane around." : `Slower flight needs more circulation. The pilot gets it by tilting the wing more.`,
      proof: () => solve((q) => b * pushedUp(rho, V, q / (2 * Math.PI), 1) - m * g, 0, 5000),
    };
  }
  if (kind === 1) {
    const V1 = r.pick([200, 220, 240, 250]), V2 = r.pick([60, 70, 75, 80]), rho1 = r.pick([0.4, 0.5, 0.6]), rho2 = 1.2, G1 = r.pick([100, 120, 150, 200, 250, 300]), G2 = (G1 * rho1 * V1) / (rho2 * V2);
    if (Math.abs(G2 / G1 - 1) < 0.1) return null;
    return {
      question: `An airliner flies level at ${V1} m/s, high up where the air has only ${num(rho1)} kg/m³. The circulation around its wing is ${G1} m²/s. Before landing it flies level at ${V2} m/s in air of 1.2 kg/m³. How large must the circulation be then? It still has the same mass.`,
      right: { value: G2, why: `The lift stays the same, so ρ V Γ does. Γ = ${G1} × (${num(rho1)} × ${V1}) / (1.2 × ${V2}) = ${num(G2)} m²/s.` },
      wrong: [
        { value: (G1 * V1) / V2, why: "You counted only the lower speed. The air down there is denser too, and that helps.", mistake: "one-part-only", work: [`${G1} × ${V1} / ${V2} = ${num((G1 * V1) / V2)}`] },
        { value: (G1 * rho1) / rho2, why: "You counted only the denser air. The plane is also much slower.", mistake: "one-part-only", work: [`${G1} × ${num(rho1)} / 1.2 = ${num((G1 * rho1) / rho2)}`] },
        { value: (G1 * rho2 * V2) / (rho1 * V1), why: "The fraction is upside down. With less speed each cubic meter must be turned harder.", mistake: "formula-slipped", work: [`${G1} × (1.2 × ${V2}) / (${num(rho1)} × ${V1}) = ${num((G1 * rho2 * V2) / (rho1 * V1))}`] },
        { value: (G1 * rho1 * V1 * V1) / (rho2 * V2 * V2), why: "You squared the speeds. In F = ρ V Γ the speed comes in only once.", mistake: "formula-slipped", work: [`${G1} × ${num(rho1)} × ${V1}² / (1.2 × ${V2}²) = ${num((G1 * rho1 * V1 * V1) / (rho2 * V2 * V2))}`] },
      ],
      typed: { unit: "m²/s", hint: "What stays the same is the lift, so also ρ V Γ. Two of the three change." },
      solution: ["In level flight the lift equals the weight, high up as well as down here. The wing is the same too, so ρ V Γ must be the same.", `High up ρ V = ${num(rho1)} × ${V1} = ${num(rho1 * V1)}. Before landing it is 1.2 × ${V2} = ${num(rho2 * V2)}.`, `So Γ must be ${num((rho1 * V1) / (rho2 * V2))} times as large: ${num(G2)} m²/s.`],
      sense: "That is why the flaps come out before landing. They bend the air down more and give a stronger circulation.",
      proof: () => { const need = pushedUp(rho1, V1, G1 / (2 * Math.PI), 1); return solve((q) => pushedUp(rho2, V2, q / (2 * Math.PI), 1) - need, 0, 5000); },
    };
  }
  const [thing, rho, V, u] = r.pick([["round pillar", 1000, r.pick([1, 1.5, 2, 3, 4]), r.pick([0.5, 1, 1.5, 2])], ["round tower", 1.2, r.pick([10, 15, 20, 25]), r.pick([2, 4, 5, 8, 10])]] as const), diff = 4 * rho * V * u, fluid = rho > 100 ? "water" : "air", top = 2 * V + u, low = 2 * V - u;
  if (u >= 2 * V || u === V) return null;
  return {
    question: `${fluid === "water" ? "Dry water" : "Air without friction"} streams past a ${thing} at ${num(V)} m/s and also circles it, with ${num(u)} m/s at its skin. On one side the two go the same way, on the opposite side against each other. By how many pascals do the pressures on these two sides differ? Take ${num(rho)} kg/m³.`,
    right: { value: diff, why: `The speeds are 2 × ${num(V)} + ${num(u)} = ${num(top)} and 2 × ${num(V)} − ${num(u)} = ${num(low)} m/s. ½ × ${num(rho)} × (${num(top * top)} − ${num(low * low)}) = ${num(diff)} Pa.` },
    wrong: [
      { value: 0.5 * rho * (top - low) ** 2, why: `You squared the difference of the speeds, ${num(top - low)} m/s. Square each one first.`, mistake: "square-last", work: [`½ × ${num(rho)} × ${num(top - low)}² = ${num(0.5 * rho * (top - low) ** 2)} Pa`] },
      { value: diff / 2, why: `You let the stream pass the sides with ${num(V)} m/s. There it runs twice as fast as far away.`, mistake: "one-part-only", work: [`½ × ${num(rho)} × ((${num(V)} + ${num(u)})² − (${num(V)} − ${num(u)})²) = ${num(diff / 2)} Pa`] },
      { value: 2 * diff, why: "The ½ of ½ ρ v² got lost.", mistake: "formula-slipped", work: [`${num(rho)} × (${num(top * top)} − ${num(low * low)}) = ${num(2 * diff)} Pa`] },
      { value: 0.5 * rho * top * top, why: `That compares the fast side with ${fluid} at rest. The ${fluid} on the other side is moving as well.`, mistake: "one-part-only", work: [`½ × ${num(rho)} × ${num(top)}² = ${num(0.5 * rho * top * top)} Pa`] },
    ],
    typed: { unit: "Pa", hint: "How fast does the stream alone run at the side of a round post? Add the circling on one side and take it away on the other." },
    solution: [`At its sides the post makes the stream twice as fast: ${num(2 * V)} m/s.`, `With the circling that is ${num(2 * V)} + ${num(u)} = ${num(top)} m/s on one side and ${num(2 * V)} − ${num(u)} = ${num(low)} m/s on the other.`, "There are no whirls in it, so p + ½ ρ v² has one value everywhere.", `The difference is ½ × ${num(rho)} × (${num(top * top)} − ${num(low * low)}) = ${num(diff)} Pa. The pressure is lower on the fast side.`],
    sense: "With letters it is 4 ρ V u. Only the product of the two flows is left, so without circling, or without a stream, there is no push.",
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
        question: `${thing} makes ${num(w)} ${w === 1 ? "turn" : "turns"} in each second. The flow stretches it to ${word} its length. There is no friction. How many turns does it make in a second now?`,
        right: { value: w * k, why: `Its volume stays, so its cross section shrinks to 1/${k}. Ω × cross section stays the same, so the spin is ${k} times as fast: ${num(w * k)}.` },
        wrong: [
          { value: w / k, why: "It is longer, but it is also thinner. Its water is now closer to the axle, so it turns faster.", mistake: "one-part-only", work: [`${num(w)} / ${k} = ${num(w / k)}`] },
          { value: w, why: "Without friction the turning momentum stays, not the spin. The water has come closer to the axle.", mistake: "spin-stays", work: [`Nothing twists it, so still ${num(w)}`] },
          { value: w * k * k, why: `You let the cross section shrink to 1/${k * k}. ${k} times as long means 1/${k} of the cross section. It is the width whose square counts.`, mistake: "formula-slipped", work: [`${num(w)} × ${k}² = ${num(w * k * k)}`] },
        ],
        typed: { unit: "turns a second", hint: "Its volume cannot change. What happens to its cross section when it gets longer?" },
        solution: [`The volume of the rod is length × cross section, and it cannot change. ${capital(word)} as long means 1/${k} of the cross section.`, "Helmholtz: Ω times the cross section stays the same.", `So the spin grows ${k} times: ${num(w)} × ${k} = ${num(w * k)} turns a second.`],
        sense: "It is the skater once more. Her arms come in, and she spins faster.",
        proof: () => stretched(w, k),
      };
    }
    if (kind === 1) {
      const A = r.pick([2, 3, 4, 6, 8, 12, 20, 30]) * k, a = A / k, thing = r.pick(["bundle of whirl lines", "whirl in dry water", "thread of turning water"]);
      return {
        question: `A ${thing} has a cross section of ${A} cm² and a vorticity of ${num(w)} per second. The flow draws it out until its cross section is ${a} cm². How large is its vorticity then?`,
        right: { value: w * k, why: `Ω × cross section stays the same: ${num(w)} × ${A} / ${a} = ${num(w * k)} per second.` },
        wrong: [
          { value: w / k, why: "The fraction is upside down. Thinner means faster.", mistake: "formula-slipped", work: [`${num(w)} × ${a} / ${A} = ${num(w / k)}`] },
          { value: w, why: "No force twists the water, that is right. So its turning momentum stays, and its spin must grow as it comes closer to the axle.", mistake: "spin-stays", work: [`No friction, so still ${num(w)}`] },
          { value: w * Math.sqrt(k), why: "You used the factor of the width. In this rule it is the cross section that counts.", mistake: "formula-slipped", work: [`√${k} = ${num(Math.sqrt(k))}`, `${num(w)} × ${num(Math.sqrt(k))} = ${num(w * Math.sqrt(k))}`] },
          { value: w * A, why: "That is Ω times the cross section, the number that stays the same. Divide it by the new cross section.", mistake: "stopped-early", work: [`${num(w)} × ${A} = ${num(w * A)}`] },
        ],
        typed: { unit: "per second", hint: "Vorticity times cross section is the same before and after." },
        solution: ["For a bundle of whirl lines, Ω times its cross section never changes.", `Before: ${num(w)} × ${A} = ${num(w * A)}. After: Ω × ${a} must be the same.`, `Ω = ${num(w * A)} / ${a} = ${num(w * k)} per second.`],
        sense: "The product is the circulation around the bundle. It is carried along with the water.",
        proof: () => stretched(w, k),
      };
    }
    const r1 = r.pick([20, 30, 40, 50, 60]), f = r.pick([2, 2.5, 4, 5, 10]), r2 = r1 / f, v = r.pick([2, 3, 4, 5, 6, 8, 10]);
    return {
      question: `Water drifts slowly toward the drain of a big basin and circles around it. ${r1} cm from the drain it goes around at ${v} cm/s. How fast does it go around when it has come in to ${num(r2)} cm? Leave out the friction.`,
      right: { value: v * f, why: `Speed × distance stays the same: ${v} × ${r1} / ${num(r2)} = ${num(v * f)} cm/s.` },
      wrong: [
        { value: v, why: "The pressure pushes it straight inward and does not twist it. So the turning momentum stays, and not the speed.", mistake: "spin-stays", work: [`Nothing twists it, so still ${v} cm/s`] },
        { value: v / f, why: "In a solid wheel the inner parts are slower. But here the water itself moves in, and it brings its turning momentum along.", mistake: "around-means-turning", work: [`${v} × ${num(r2)} / ${r1} = ${num(v / f)} cm/s`] },
        { value: v * f * f, why: "You squared the factor. The turns per second grow with the square, but the speed grows only as 1/r.", mistake: "formula-slipped", work: [`${v} × ${num(f)}² = ${num(v * f * f)} cm/s`] },
      ],
      typed: { unit: "cm/s", hint: "No force twists the water. So mass × speed × distance from the middle stays the same." },
      solution: ["The pressure pushes the water straight toward the middle, so nothing twists it. It keeps its turning momentum, and speed × distance stays the same.", `It is ${num(f)} times closer now: ${r1} / ${num(r2)} = ${num(f)}.`, `So it is ${num(f)} times as fast: ${v} × ${num(f)} = ${num(v * f)} cm/s.`],
      sense: "So a lazy drift at the edge becomes a quick whirl at the drain.",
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
        question: `${what} has a radius of ${big} ${unit} and turns once around in ${slow} ${time}. It is drawn upward and gets thinner, until its radius is ${num(big / k)} ${unit}. Leave out the friction. How many ${in2} does one turn take then?`,
        right: { value: answer, why: `The radius is ${k} times smaller, so the cross section is ${k * k} times smaller and the spin ${k * k} times as fast. ${slow} ${time} / ${k * k} = ${num(answer)} ${in2}.` },
        wrong: [
          { value: (slow / k) * conv, why: "You compared the radii. The cross section goes with the square of the radius, and it is the one that counts.", mistake: "grows-evenly", work: [`${big} / ${num(big / k)} = ${k}`, `${slow} / ${k} = ${num(slow / k)} ${time}${also(slow / k)}`] },
          { value: slow * conv, why: "Its turning momentum stays, but not its spin. All of it has come closer to the axle.", mistake: "spin-stays", work: [`Nothing twists it, so still ${slow} ${time}${also(slow)}`] },
          { value: slow * k * k * conv, why: "It turns faster, so one turn takes less time, not more.", mistake: "formula-slipped", work: [`${slow} × ${k * k} = ${num(slow * k * k)} ${time}${also(slow * k * k)}`] },
          { value: k * k, why: "That is how many times faster it turns. The question asks for the time of one turn.", mistake: "stopped-early", work: [`${k}² = ${k * k}`] },
        ],
        typed: { unit: in2, hint: "By which factor does the cross section shrink? The spin grows by the same factor." },
        solution: [`The radius shrinks by the factor ${big} / ${num(big / k)} = ${k}.`, `The cross section goes with the square of the radius, so it is ${k}² = ${k * k} times smaller.`, `Ω × cross section stays the same, so it spins ${k * k} times as fast.`, `One turn takes ${slow} ${time} / ${k * k} = ${num(after)} ${time}${inSeconds ? `, or ${num(answer)} seconds` : ""}.`],
        sense: unit === "m" ? "That is how a slow turning that nobody notices can become a tornado." : "A whirl speeds up quickly when it gets thin.",
        proof: () => { const v1 = (2 * Math.PI * big) / (slow * conv), r2 = big / k, v2 = (v1 * big) / r2; return (2 * Math.PI * r2) / v2; },
      };
    }
    if (kind === 1) {
      const r1 = r.pick([5, 8, 10, 12, 15, 20]), v = r.pick([5, 8, 10, 12, 15, 20]), f = r.pick([2, 4, 5, 8, 10]), r2 = r1 / f, v2 = (v * f) / 100, depth = (v2 * v2) / 20 * 100;
      if (depth > 40 || depth < 0.3 || r2 < 0.5) return null;
      return {
        question: `Water circles around a drain. ${r1} cm from the middle it goes around at ${v} cm/s, and there the surface is almost level. How many centimeters deep is the dent in the surface ${num(r2)} cm from the middle? Take g = 10.`,
        right: { value: depth, why: `There the water runs ${num(f)} times as fast, ${num(v2)} m/s. The dent is v²/(2 g) = ${num(v2 * v2)} / 20 = ${num(depth / 100)} m, or ${num(depth)} cm.` },
        wrong: [
          { value: (((v / 100) ** 2) / 20) * 100, why: `You used the speed at ${r1} cm. Closer to the drain the water is faster.`, mistake: "one-part-only", work: [`${num(v / 100)}² / 20 = ${small((v / 100) ** 2 / 20)} m = ${num((v / 100) ** 2 * 5)} cm`] },
          { value: 2 * depth, why: "The ½ got lost. The motion energy of a kilogram is ½ v².", mistake: "formula-slipped", work: [`${num(v2)}² / 10 = ${num((2 * depth) / 100)} m = ${num(2 * depth)} cm`] },
          { value: (((v / 100) ** 2) / 20) * 100 * f, why: `You let the dent grow ${num(f)} times, just as the speed. But it goes with the square of the speed.`, mistake: "grows-evenly", work: [`${num((((v / 100) ** 2) / 20) * 100)} × ${num(f)} = ${num((((v / 100) ** 2) / 20) * 100 * f)} cm`] },
          { value: v2 * 100, why: "That is the speed there in cm/s. What does the water pay for it in height?", mistake: "stopped-early", work: [`${v} × ${num(f)} = ${num(v2 * 100)} cm/s`] },
        ],
        typed: { unit: "cm", hint: "Two steps: the speed at the new place, from speed × distance. Then Bernoulli's rule along the surface, where the pressure is that of the air." },
        solution: [`Nothing twists the water, so speed × distance stays the same. ${num(r2)} cm is ${num(f)} times closer, so there it runs at ${v} × ${num(f)} = ${num(v2 * 100)} cm/s, or ${num(v2)} m/s.`, "All along the surface the pressure is that of the air. So what the water gains in motion it must lose in height: g × depth = ½ v².", `depth = ${num(v2)}² / (2 × 10) = ${num(depth / 100)} m, or ${num(depth)} cm.`],
        sense: "Twice as close means twice as fast, and four times as deep.",
        proof: () => { const c = (v / 100) * (r1 / 100); return area((s) => (c * c * s) / g, 0, 100 / r2, 4000) * 100; },
      };
    }
    const k = r.pick([2, 3, 4, 5]), w = r.pick([10, 20, 30, 40, 60]), wide = r.chance(0.5), out = wide ? w * k * k : w * k;
    return {
      question: `A straight whirl in dry water has a vorticity of ${w} per second. The flow draws it out, until its ${wide ? `width is 1/${k} of` : `length is ${k} times`} what it was. How large is its vorticity then?`,
      right: { value: out, why: wide ? `1/${k} of the width is 1/${k * k} of the cross section. So Ω grows ${k * k} times, to ${out}.` : `${k} times as long means 1/${k} of the cross section, for the volume stays. So Ω grows ${k} times, to ${out}.` },
      wrong: [
        wide ? { value: w * k, why: "The cross section goes with the square of the width. So it shrinks more than the width does.", mistake: "grows-evenly", work: [`${w} × ${k} = ${w * k}`] } : { value: w * k * k, why: "Here the length is given, not the width. The cross section shrinks just as the length grows.", mistake: "formula-slipped", work: [`${w} × ${k}² = ${w * k * k}`] },
        { value: w, why: "Without friction the turning momentum stays. The spin does not, for the water has come closer to the axle.", mistake: "spin-stays", work: [`No friction, so still ${w}`] },
        { value: wide ? w / (k * k) : w / k, why: "It is the other way around. When the water comes closer to the axle, it spins faster.", mistake: "formula-slipped", work: [`${w} / ${wide ? k * k : k} = ${num(wide ? w / (k * k) : w / k)}`] },
      ],
      typed: { unit: "per second", hint: "What happens to the cross section? The volume of the whirl stays the same." },
      solution: [wide ? `The cross section goes with the square of the width, so it is ${k}² = ${k * k} times smaller.` : `The volume is length × cross section, and it stays the same. ${k} times the length means 1/${k} of the cross section.`, "Ω times the cross section stays the same.", `So Ω grows ${wide ? k * k : k} times: ${w} × ${wide ? k * k : k} = ${out} per second.`],
      sense: wide ? `The whirl has also become ${k * k} times as long, for its volume is the same.` : `The whirl has also become thinner, by the factor √${k} = ${num(Math.sqrt(k))}.`,
      proof: () => stretched(w, wide ? k * k : k),
    };
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const k = r.pick([2, 2.25, 4, 6.25, 9, 16]), v = r.pick([1, 1.5, 2, 2.5, 3, 4, 5, 6, 8]), root = Math.sqrt(k);
    if (v * root > 14) return null;
    return {
      question: `A straight whirl in dry water turns like a solid rod. At its skin the water goes around at ${v} m/s. The flow stretches the whirl to ${num(k)} times its length. How fast does the water at its skin go around then?`,
      right: { value: v * root, why: `The cross section shrinks to 1/${num(k)}, so the radius shrinks to 1/${num(root)}. Speed × radius stays the same, so the speed grows ${num(root)} times: ${num(v * root)} m/s.` },
      wrong: [
        { value: v * k, why: `The spin does grow ${num(k)} times. But the skin is closer to the axle now, so its way around is shorter.`, mistake: "stopped-early", work: [`${v} × ${num(k)} = ${num(v * k)} m/s`] },
        { value: v, why: "Speed times radius stays the same, not the speed. And the radius has become smaller.", mistake: "spin-stays", work: [`No friction, so still ${v} m/s`] },
        { value: v / root, why: "You counted only the smaller radius, as if the spin had stayed. But the spin has grown, and by more.", mistake: "one-part-only", work: [`${v} / ${num(root)} = ${num(v / root)} m/s`] },
      ],
      typed: { unit: "m/s", hint: "Go from the length to the cross section, and from there to the radius. Then keep speed × radius the same." },
      solution: [`The volume stays, so ${num(k)} times the length means 1/${num(k)} of the cross section.`, `The cross section goes with the square of the radius. So the radius is √${num(k)} = ${num(root)} times smaller.`, "No friction twists the rod, so at its skin speed × radius stays the same.", `The speed grows ${num(root)} times: ${v} × ${num(root)} = ${num(v * root)} m/s.`],
      sense: `Check it with the spin: it grows ${num(k)} times, on a radius ${num(root)} times smaller, and ${num(k)} / ${num(root)} = ${num(root)}. The energy for it comes from the flow that stretches.`,
      // Another way: the spin by painting and stretching a line, the radius from the volume.
      proof: () => stretched(v, k) * solve((q) => q * q * k - 1, 0, 1),
    };
  }
  if (kind === 1) {
    const r1 = r.pick([10, 20, 25, 30, 40, 50]), v = r.pick([5, 8, 10, 12, 15, 20]), depth = r.pick([1.25, 5, 11.25, 20, 0.8, 3.2, 7.2]), u = Math.sqrt(20 * (depth / 100)), r2 = (r1 * v) / 100 / u;
    if (r2 < 0.5 || r2 > r1 / 2) return null;
    return {
      question: `Water circles around a drain. ${r1} cm from the middle it goes around at ${v} cm/s, and there the surface is almost level. How far from the middle is the dent in the surface ${num(depth)} cm deep? Take g = 10.`,
      right: { value: r2, why: `To lose ${num(depth)} cm of height the water must have √(2 × 10 × ${num(depth / 100)}) = ${num(u)} m/s. That is ${num((u * 100) / v)} times ${v} cm/s, so it is that many times closer: ${num(r2)} cm.` },
      wrong: [
        { value: r1 * (v / 100 / u) ** 2, why: "You let the speed grow with the square. It grows only as one over the distance.", mistake: "formula-slipped", work: [`${r1} / ${num((u * 100) / v)}² = ${num(r1 * (v / 100 / u) ** 2)} cm`] },
        { value: (r1 * v) / 100 / (u / Math.SQRT2), why: "The ½ of ½ v² got lost.", mistake: "formula-slipped", work: [`√(10 × ${num(depth / 100)}) = ${num(u / Math.SQRT2)} m/s`, `${r1} × ${num(v / 100)} / ${num(u / Math.SQRT2)} = ${num((r1 * v) / 100 / (u / Math.SQRT2))} cm`] },
        { value: r1 - r2, why: `You counted from the place where the speed was given. The question counts from the middle.`, mistake: "wrong-distance", work: [`${r1} − ${num(r2)} = ${num(r1 - r2)} cm`] },
        { value: (u * 100) / v, why: "That is how many times faster the water is there. It is also that many times closer to the middle.", mistake: "stopped-early", work: [`${num(u * 100)} / ${v} = ${num((u * 100) / v)}`] },
      ],
      typed: { unit: "cm", hint: "Work backward. How fast must the water run to have lost that much height? And where is it that fast?" },
      solution: [`Along the surface the pressure is that of the air. So the water gets its motion from the height it has lost: ½ v² = g × depth.`, `v = √(2 × 10 × ${num(depth / 100)}) = ${num(u)} m/s, or ${num(u * 100)} cm/s.`, `Speed × distance stays the same: ${v} × ${r1} = ${num(u * 100)} × r.`, `r = ${num(v * r1)} / ${num(u * 100)} = ${num(r2)} cm.`],
      sense: "Closer in it falls away like a well. At half this distance the dent is four times as deep.",
      proof: () => { const c = (v / 100) * (r1 / 100); return solve((q) => area((s) => (c * c * s) / g, 0, 1 / q, 2000) - depth / 100, 0.001, 0.6) * 100; },
    };
  }
  const k = r.pick([2, 3, 4, 5]), first = r.pick([10, 15, 20, 30, 40, 60, 80]), w = r.pick([1, 2, 3, 4, 5]), R = r.pick([2, 3, 4, 5, 6]), G = 2 * w * Math.PI * (R / 100) ** 2;
  return {
    question: `A whirl in dry water is ${first} cm long and has a radius of ${R} cm. It turns as a solid rod with ${w} ${w === 1 ? "radian" : "radians"} a second. Then the flow stretches it to ${first * k} cm. How large is the circulation around the stretched whirl, in square centimeters a second?`,
    right: { value: G * 1e4, why: `Ω is 2 × ${w} = ${2 * w} and the cross section π × ${R}² = ${num(Math.PI * R * R)} cm². Their product, ${num(G * 1e4)}, is the circulation, and stretching does not change it.` },
    wrong: [
      { value: G * 1e4 * k, why: `The spin grows ${k} times. But the cross section shrinks by the same factor, and the product stays.`, mistake: "one-part-only", work: [`${num(G * 1e4)} × ${k} = ${num(G * 1e4 * k)}`] },
      { value: (G * 1e4) / 2, why: "The vorticity is twice the rate of turning. You used ω for Ω.", mistake: "formula-slipped", work: [`${w} × ${num(Math.PI * R * R)} = ${num((G * 1e4) / 2)}`] },
      { value: (G * 1e4) / k, why: "The cross section shrinks, that is true. But the spin grows by the same factor.", mistake: "one-part-only", work: [`${num(G * 1e4)} / ${k} = ${num((G * 1e4) / k)}`] },
      { value: 2 * w * k, why: "That is the new vorticity. The circulation is the vorticity times the cross section.", mistake: "stopped-early", work: [`2 × ${w} × ${k} = ${2 * w * k}`] },
    ],
    typed: { unit: "cm²/s", hint: "Circulation is Ω times the cross section. What does stretching do to each of the two, and to the product?" },
    solution: [`Before: Ω is twice the rate of turning, ${2 * w} per second. The cross section is π × ${R}² = ${num(Math.PI * R * R)} cm².`, `The circulation is Ω × cross section = ${num(G * 1e4)} cm²/s.`, `The whirl gets ${k} times as long, so its cross section shrinks to 1/${k} and Ω grows ${k} times.`, `The product does not change. It is still ${num(G * 1e4)} cm²/s.`],
    sense: "Check it at the skin: speed × way around. The speed has grown by the same factor by which the way around has shrunk.",
    proof: () => { const r2 = R / Math.sqrt(k), turn = stretched(w, k); return turn * r2 * 2 * Math.PI * r2; },
  };
}

const bent = fromCases({
  1: [
    (r) => {
      const [flyer, part] = r.pick([["A glider sails along", "its wings"], ["An albatross glides over the sea", "its wings"], ["A hang glider floats down a slope", "its sail"], ["A paper plane drifts through the room", "its wings"], ["An airliner flies level", "its wings"]] as const);
      return {
        question: `${flyer}, held up by the air. What must ${part} do to the air that passes?`,
        right: ["Send it downward", "The air pushes it up, so it pushes the air down just as hard. The air behind it is sinking."],
        wrong: [["Send it backward", "That would drive it forward, as a propeller does. It would not hold it up.", "lost-direction"], ["Nothing, because fast air pulls it up by itself", "Lift is never free. Whatever gets a push up from the air gives the air a push down.", "fast-means-low"], ["Take speed from it and use it for lift", "Taking speed from the air means being pushed along with it. That is drag and not lift.", "stream-must-push"]],
        solution: ["The weight pulls down all the time. To stay up, it needs a steady push upward from the air.", "Every push goes both ways. So it pushes the air down with the same force.", "A steady push on air that streams past means: the air leaves with some motion downward."],
        sense: "Under a low plane, or a bird that flies up beside you, you can feel this air.",
        because: "Count momentum. The weight feeds downward momentum into the flyer in every second, and it has to go somewhere. Only the air can take it.",
      };
    },
    (r) => {
      const source = r.pick(["A hair dryer", "A fan", "A leaf blower", "A pump for air beds"]);
      return {
        question: `${source} blows a straight jet of air across a large room. How large is the pressure inside the jet, out in the open, compared with the still air beside it?`,
        right: ["The same", "Nothing walls the jet in. If the pressures differed, the jet would be pressed together or would swell until they were equal."],
        wrong: [["Lower, because the air in it is fast", "Then the room would press the jet together at once. Fast goes with low pressure only along one and the same stream, and this air has been given extra energy.", "fast-means-low"], ["Higher, because it pushes at things", "It pushes when something stops it or turns it. Then the pressure rises there. In the free jet nothing does.", "stream-must-push"]],
        solution: ["Look at the edge of the jet. Inside is moving air, outside is still air, and no wall stands between them.", "The jet runs straight, so nothing pushes its edge to one side.", "So the pressure on both sides of the edge is the same."],
        sense: "For the same reason we took the pressure of the air for the water jet from a tank.",
        because: "Hang two light threads beside a straight jet, one on each side. They are not sucked in hard, as they would be if the pressure in it were much lower.",
      };
    },
    (r) => {
      const [thing, side] = r.pick([["a spoon loosely by the end of its handle, and let its round back", "its round back"], ["a ping-pong ball on a thread, and let its side", "its side"], ["a round light bulb on a thread, and let the glass", "the glass"], ["a round bottle loosely by its neck, and let its belly", "its belly"]] as const);
      return {
        question: `Hold ${thing} touch a thin stream of water from the tap. What happens?`,
        right: ["It is pulled into the stream", "The water clings to the curve and is bent toward it. So it pulls the water over, and the water pulls it the other way, into the stream."],
        wrong: [["It is pushed away by the stream", "That is what one expects. But the water follows the curve and leaves bent toward the thing. To be bent like this, it must have been pulled.", "stream-must-push"], ["Nothing, because water runs only downward", "Watch the water after it has passed. It leaves on a slant, so there was a push to the side.", "lost-direction"]],
        solution: [`The water clings to ${side} and follows the curve.`, "So it no longer falls straight. It leaves on a slant, toward the side where the thing hangs.", "To bend it that way, the thing had to pull the water toward itself. So the water pulls the thing toward the stream."],
        sense: "Try it at the sink. You will feel a clear tug.",
        because: "Before, the water had no motion to the side. Afterward it has some. Together they must still have none, so the thing is driven the other way.",
      };
    },
    (r) => {
      const thing = r.pick(["a round pillar", "a smooth ball", "a round pole lying across it", "an egg-shaped stone"]);
      return {
        question: `A steady stream of dry water, without friction and without whirls, flows around ${thing} deep under the surface. How hard does it push along the stream?`,
        right: ["Not at all", "The water closes behind just as it parted in front. The pressures at the front and at the back are equal, and they cancel."],
        wrong: [["The harder, the faster the stream is", "That is what your hand feels in real water. But that push needs a wake behind the thing, and without friction there is none.", "stream-must-push"], ["A little, because the front stands in the way", "The front is pushed back, that is right. But at the back the pressure is just as high, and it pushes forward.", "one-part-only"]],
        solution: ["At the very front the water comes to rest, so there the pressure is high.", "It speeds up around the sides and slows down again behind, without losing anything. At the very back it is at rest once more.", "So the pressure at the back is as high as at the front, and the two pushes cancel exactly."],
        sense: "This is d'Alembert's riddle. Real water pushes, so something real is missing: friction.",
        because: "The stream leaves with the same speed and in the same direction as it came. It has given away no momentum, so it has not pushed anything.",
      };
    },
    (r) => {
      const strip = r.pick(["a strip of paper", "a ribbon", "a strip of thin foil", "a long scarf of silk"]);
      return {
        question: `Let ${strip} hang straight down. Blow a steady stream of air straight down along one side of it, without touching it. What does it do?`,
        right: ["It hardly moves", "The stream runs on straight, so nothing bends it. And it takes a bend to push or pull to the side."],
        wrong: [["It is sucked strongly into the stream, because the air there is fast", "Fast air by itself does not suck. This jet has the pressure of the room, like the still air on the other side.", "fast-means-low"], ["It is blown far to the other side", "The air moves along it and not against it. So it does not push at it.", "stream-must-push"]],
        solution: ["The jet comes out of your mouth into the open, so its pressure is that of the room.", "On the other side there is still air, also with the pressure of the room.", "Equal pressures on both sides, so there is hardly any push."],
        sense: "Hold it so that it droops in an arch, and it rises. Now the stream follows the curve and is bent.",
        because: "Below it the stream goes on straight down, just as it came. It has got no motion to the side, so the strip has got none either.",
      };
    },
  ],
  2: [
    (r) => {
      const thing = r.pick(["The wings of a paper plane are", "A child's kite is", "The wings of a wooden toy glider are"]);
      return {
        question: `${thing} flat. The way along the top is exactly as long as the way along the bottom. Can the air lift ${thing.includes("wings") ? "them" : "it"}?`,
        right: ["Yes, if the front edge is tilted up a little", "On a slant even a flat sheet turns the air downward. That is all that lift needs."],
        wrong: [["No, because the air above has no reason to hurry", "The length of the way does not decide it. Bits of air that part at the front do not meet again at the back.", "neighbors-must-meet"], ["No, because only a curved wing can bend the air", "A curved wing does it better. But hold your flat hand on a slant out of a car window, and feel it rise.", "one-part-only"]],
        solution: ["For lift the air must be sent down.", "A flat sheet that is tilted up in front does just that: the air follows it and leaves downward.", "With this bend goes a circulation, fast above and slow below. It comes from the slant and the sharp back edge, and not from the length of the way."],
        sense: "Hold it level, without any tilt, and it does not lift.",
        because: "All of these fly, as every child has seen. An explanation that forbids it must be wrong.",
      };
    },
    (r) => {
      const mark = r.pick(["thin lines of smoke, cut into short puffs", "tiny soap bubbles in a straight row", "bits of dust that light up in a flash"]);
      return {
        question: `In a wind tunnel a wing gives strong lift. In the air there are ${mark}. Two of them part at the front edge, one goes over the top and one below. What do you see at the back edge?`,
        right: ["The upper one arrives first", "With circulation the air above is faster nearly all the way, and by more than any longer way would ask for."],
        wrong: [["They arrive together", "Nothing makes them meet again. They have no string between them, and neither can know where the other is.", "neighbors-must-meet"], ["The lower one arrives first, because its way is shorter", "The way below may be a little shorter. But the circling runs against the stream there and slows the air down.", "one-part-only"]],
        solution: ["Around a wing with lift the air circles, on top of the stream.", "Above, the circling runs with the stream, so the air is fast. Below it runs against it, so the air is slow.", "The upper bit wins by a good distance. So the two never meet again."],
        sense: "Films from wind tunnels show it clearly. The more lift, the larger the gap.",
        because: "If the two met again, both sides would take the same time. For a thin wing the ways differ by a few percent only, and that small difference in speed could never carry a plane.",
      };
    },
    (r) => {
      const [ball, how] = r.pick([["A football", "kicked"], ["A tennis ball", "hit"], ["A baseball", "thrown"], ["A volleyball", "served"]] as const), [side, other] = r.pick([["to the left", "To the right"], ["to the right", "To the left"], ["downward", "Upward"], ["upward", "Downward"]] as const);
      return {
        question: `${ball} is ${how} so that it spins. Behind it the air is thrown off ${side}. Which way is the ball pushed?`,
        right: [other, `The ball has pushed the air ${side}, so the air pushes the ball the opposite way.`],
        wrong: [[capital(side), "That is the way the air went. The push on the ball is the opposite one.", "lost-direction"], ["Only backward, because the air can only slow it", "The air does slow it. But it has also got some motion to one side, and the ball must have got the opposite.", "stream-must-push"]],
        solution: ["The air came in straight. Behind the ball it moves off to one side.", "So the ball has pushed it to that side.", "Every push goes both ways: the ball is pushed to the opposite side, and its path curves."],
        sense: "You can use this rule without knowing anything about the flow close to the ball.",
        because: "Add up the momentum across the path. Before there was none. What the air has got one way, the ball must have got the other way.",
      };
    },
    (r) => {
      const gap = r.pick([["through a thread spool onto a card held close below it", "card"], ["down through a funnel onto a light ball lying in it", "ball"], ["through a pipe that ends in a flat plate, onto a second plate close to it", "second plate"]] as const);
      return {
        question: `You blow ${gap[0]}. The air has to escape through a thin gap, and on its way outward it gets more and more room. At the outer edge it has the pressure of the room. How large is the pressure in the gap farther in?`,
        right: ["Lower than in the room", "Farther in the same air has less room, so it is faster. Along this one stream, faster means lower pressure."],
        wrong: [["Higher than in the room, because the air is squeezed", "Follow the air outward. It slows down, so something holds it back: a pressure that rises toward the edge. So farther in it is lower.", "squeezed-presses-harder"], ["The same as in the room, like in a free jet", "A free jet runs in the open. Here there are walls on both sides, and the speed of the same air changes along the way.", "one-part-only"]],
        solution: ["This is one stream, from the middle to the outer edge. So Bernoulli's rule may be used along it.", "Toward the edge the gap gets wider around, so the air slows down.", "Slower means higher pressure. It ends at the pressure of the room, so farther in it must be lower.", `So the still air on the other side pushes the ${gap[1]} toward the opening.`],
        sense: "The harder you blow, the more firmly it sticks.",
        because: "Newton says the same. Air that slows down on its way out must be pushed inward, so the pressure outside is the greater one.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), jet = r.pick(["the jet of a fan", "the stream from a hair dryer", "the jet of a pump for air beds"]);
      return {
        question: `${who} wants to compare ${jet} with the still air of the room, and to use Bernoulli's rule: "The jet is faster, so its pressure is lower." What is wrong with that?`,
        right: ["The two are different streams, and one of them has been given extra energy", "The rule says that the sum stays the same along one stream. The sum in the jet is larger from the beginning."],
        wrong: [["Nothing, the rule holds for all moving air", "It holds along a streamline. No streamline runs from the still air of the room into this jet without passing the fan or the pump.", "fast-means-low"], ["Only that both must be at the same height", "The height does not matter here. What is wrong is that the two do not belong to the same stream.", "fast-means-low"]],
        solution: ["Bernoulli's rule comes from keeping books on the energy of one bundle of air.", "Between the still room and the jet somebody has put energy in.", "So the sum p + ½ ρ v² is larger in the jet. It has more motion at the same pressure."],
        sense: "The first question to ask about Bernoulli is always: is it the same stream?",
        because: "Measure it. A straight jet in the open shows the pressure of the room, however fast it is.",
      };
    },
  ],
  3: [
    (r) => {
      const [shape, where] = r.pick([["a flat board, square to the stream", "a flat board"], ["half a pipe, with its open side to the stream", "half a pipe"], ["a thick beam with a rounded front and a straight back", "a thick beam"], ["a long slim strut", "a slim strut"]] as const);
      return {
        question: `Someone plans a bridge over a river of perfectly dry water. Under water stands ${shape}, long and upright. The stream is steady, and nothing in it whirls. How large is the push along the stream?`,
        right: ["Zero, whatever its shape is", "The great circle shows it: far away the stream leaves as it came, so it has given away no momentum along its way."],
        wrong: [[`It depends on the shape, and for ${where} it is ${where === "a slim strut" ? "small, but not zero" : "large"}`, "In real water the shape decides how large the wake is. Dry water that starts without whirls has no wake at all, behind any shape.", "stream-must-push"], ["Zero only if the back looks like the front in a mirror", "For a round post the mirror makes it easy to see. But the sum over a great circle around it gives zero for every shape.", "one-part-only"]],
        solution: ["Do not look at the shape. Go far away and draw a great circle around it.", "Out there the stream has the same speed and direction behind as in front. Only small rests are left, and they fade away.", "So no momentum along the stream has been lost, and none has been given to the body.", "The push along the stream is exactly zero. A push across it, lift, is still possible."],
        sense: "The builder of a real bridge would be glad. This is how far dry water is from water.",
        because: "Think of the energy. A drag would heat or stir the water behind. Dry water cannot be heated by rubbing, and there are no whirls that could carry energy off.",
      };
    },
    (r) => {
      const [from, up] = [r.pick(["left", "right"]), r.chance(0.5)];
      return {
        question: `Dry water streams past a post from the ${from}, and it also circles the post. ${up ? "Above" : "Below"} the post the two run the same way. Which way does the total push on the post point?`,
        right: [up ? "Straight up" : "Straight down", `The water is fast ${up ? "above" : "below"} and slow ${up ? "below" : "above"} the post. So the pressure is lower ${up ? "above" : "below"}. Front and back still cancel.`],
        wrong: [[`Slanted: ${up ? "up" : "down"} and along with the stream`, "Look at the pressures at the front and at the back. They are still equal, so along the stream nothing is left.", "stream-must-push"], [up ? "Straight down" : "Straight up", "Faster means lower pressure here, for it is all one flow without whirls. So the post is pushed toward the fast side.", "lost-direction"]],
        solution: [`${up ? "Above" : "Below"} the post the two flows add, on the other side they work against each other.`, `There are no whirls in the water, so one Bernoulli sum holds everywhere. The pressure is low where it is fast: ${up ? "above" : "below"}.`, "At the front and at the back the circling changes the speed by the same amount. So those two pushes cancel.", `What is left points straight ${up ? "up" : "down"}, at a right angle to the stream.`],
        sense: `Where the stream comes from does not matter. What counts is on which side it is fast.`,
        because: `The size is ρ V Γ, and it stands at a right angle to V. Turn the circling around, and the push turns around as well.`,
      };
    },
    (r) => {
      const roof = r.pick(["a house with a sloping roof", "a barn with a sloping roof", "a hall with an arched roof"]);
      return {
        question: `A storm blows over ${roof}. All windows are closed, and the roof is lifted off instead of being pressed down. What is the best reason?`,
        right: ["The wind has to bend over the roof, and at such a bend the pressure is lower next to the roof than farther out", "To make the wind follow the bend, the pressure farther out must be the greater one. That is the usual pressure of the air, and the still air under the roof has it too."],
        wrong: [["Fast air always has a lower pressure than still air", "Then the ground of every windy plain would be sucked up. Wind over flat ground has the usual pressure. The bend over the roof is what lowers it.", "fast-means-low"], ["The wind gets under the roof and pushes from below", "That happens too, once a window breaks. But here everything is closed.", "stream-must-push"]],
        solution: ["Far from the house the wind is fast too, and yet the pressure there is the usual one.", "At the house the wind has to climb over the roof and is bent. On the outer side of the bend the pressure is the usual one, so next to the roof it is lower.", "You can also say: along this one stream the wind is faster above the roof than far away, so its pressure there is lower than far away.", "The still air under the roof has kept the usual pressure. So it pushes the roof up."],
        sense: "A drop of 1% of the pressure of the air lifts with the weight of 100 kg on each square meter.",
        because: "Compare with the wing. The roof bends the wind just as the top of a wing does, and it is lifted for the same reason.",
      };
    },
    (r) => {
      const pair = r.pick(["ping-pong balls", "apples", "light bulbs", "round balloons"]);
      return {
        question: `Two ${pair} hang side by side on threads, with a small gap between them. You blow through the gap. What happens, and why?`,
        right: ["They swing together, because the stream bends around both of them", "The stream follows the curve of each one. To be bent it must be pulled, and it pulls back."],
        wrong: [["They swing apart, because the air pushes into the gap", "Try it. They come together. The air streams along their sides and does not stay in the gap.", "stream-must-push"], ["They swing together, because fast air always has low pressure", "They do come together. But blow straight along a flat card, and it hardly moves. It is the round sides that bend the stream.", "fast-means-low"]],
        solution: ["The stream enters the gap and clings to the round sides.", "Behind the narrowest place it spreads to both sides, so each half of it is bent toward one of them.", "A stream that is bent toward a thing pulls the thing toward itself. So both are pulled into the stream."],
        sense: "Blow harder and they knock together.",
        because: "Look at the air after it has passed. It spreads out to the left and to the right, so it has got motion outward. The two have got the opposite, inward.",
      };
    },
    (r) => {
      const [boat, from] = [r.pick(["A sailboat", "An ice yacht on a frozen lake", "A land yacht on the beach"]), r.pick(["left", "right"])];
      return {
        question: `${boat} moves ahead while the wind comes straight from its ${from}. Its curved sail turns the wind so that it leaves toward the back. What does that give?`,
        right: ["A push ahead, and one to the side", "The sail sends air backward, so the air pushes the sail ahead. The push to the side does little, for that way the keel or the runners hold against it."],
        wrong: [["Only a push to the side, the way the wind blows", "That would be so if the sail only stopped the wind. But it also turns it backward, and that needs a push with an opposite one ahead.", "stream-must-push"], ["A push backward, the way the air goes", "The air is sent backward, so the sail gets the opposite push.", "lost-direction"]],
        solution: [`The wind comes in across the boat, without any motion ahead or back.`, "It leaves with motion toward the back. So the sail has pushed it backward.", "The air pushes the sail the opposite way: ahead.", "The wind also loses its motion across, and that pushes to the side. There the keel or the runners hold against it."],
        sense: "So one can sail with a wind that never blows in the direction of travel.",
        because: "A wing is the same thing lying flat. It sends air down and goes up. A sail stands upright, sends air back and goes ahead.",
      };
    },
    (r) => {
      const flyer = r.pick(["a wide, slow glider", "a gull", "a passenger plane"]);
      return {
        question: `Draw a great circle around the wing of ${flyer}, far away from it. Count the momentum of the air that comes in and goes out. Where on this circle does air with upward motion come in?`,
        right: ["In front of the wing", "The circling goes up in front of the wing and down behind it. So air comes in rising a little and leaves sinking a little."],
        wrong: [["Nowhere, because the wing changes the air only after they have met", "The pressure around the wing reaches far, also ahead of it. So the air begins to rise before the wing is there.", "one-part-only"], ["Behind the wing", "There the air goes out of the circle, and it is sinking. If it rose behind the wing, the wing would have been pushed down.", "lost-direction"]],
        solution: ["Far away only the stream and the circling are left.", "The circling runs along with the stream above the wing, so behind the wing it goes down, below it runs back, and in front it goes up.", "So the air that comes in is rising, and the air that goes out is sinking.", "Between the two the wing has pushed it down. That gives half of the lift, and the pressure on the circle gives the other half."],
        sense: "Birds that fly behind and beside each other look for the places where air rises.",
        because: "Follow the circling with a finger: over the top with the stream, down at the back, against the stream below, and up at the front.",
      };
    },
  ],
});

const ideas: Idea[] = [
  {
    id: "weight-above", name: "Pressure is the weight above",
    spot: "A liquid or the air is at rest, and the question is how hard it presses at some depth, or whether it can stay at rest at all.",
    teach: [
      "Lay a blanket on your hand, then a second one, then ten. Your hand carries them all. The fifth blanket from the top carries only the four above it. Water lies in layers like that. Each layer carries what is above it and passes that on, together with its own weight.",
      "A layer of water 1 m thick has 1,000 kg over each square meter. That weighs 10,000 newtons, so each meter of depth adds 10 kPa. Three meters down it is 30, and the air on top adds its own 100. Oil is lighter, and each meter of it adds only 9.",
      "Why does the width not matter? Look at a watering can. The body is wide, the spout is thin, and they are joined below. The water stands equally high in both. So both press equally hard at the bottom, or one would push the other out.",
      "Now set a warm column of air beside a cold one. The cold one is heavier, so in it the pressure falls faster on the way up. If the two are equal at one height, they are not at another. There the air must flow.",
    ],
    see: {
      demo: { plot: "barometer" },
      guess: "Set the air to a cold 200 K, and read off how high you must go until the pressure has halved. Then set it to a hot 400 K. Will the pressure fall faster or more slowly on the way up? Guess before you look.",
      saw: "In the cold air it halves every 4.1 km, in the hot air only every 8.1 km. Cold air is denser, so each layer of it weighs more. That is why a room with one cold wall and one warm wall can never come to rest.",
    },
    plan: [
      "Mark the surface, where you know the pressure.",
      "Go straight down from there to the place you want, and add ρ g h for each liquid on the way.",
      "Does the question want the air on top as well, or only what the liquid adds?",
      "For a force, multiply by the area. For two sides, work out both and compare.",
      "Watch the units: 1,000 Pa are 1 kPa.",
    ],
    say: {
      ask: "A thin upright pipe and a wide lake are both 5 m deep. Why does the lake not press harder on its floor?",
      points: ["Pressure is the push on one square meter", "Each square meter carries only the column straight above it", "Both columns are 5 m high, so they weigh the same", "Joined at the bottom, water would flow for ever if one pressed harder"],
      model: "The lake holds far more water, but it also has far more floor to carry it. Each square meter of floor carries just the column that stands above it, and that is 5 m high in both cases. If I joined the two at the bottom and one pressed harder, the water would run over by itself for ever. It does not.",
    },
    step: "Water at rest",
    before: { lesson: "statistical-mechanics", what: "how each layer of the air carries the weight of the layers above it" },
    make: depthPressure,
  },
  {
    id: "no-water-lost", name: "What goes in comes out",
    spot: "A flow gets narrower or wider, splits, or has to squeeze past something, and you want the speed at the new place.",
    teach: [
      "Press the plunger of a syringe by one centimeter. The water in that wide centimeter has nowhere to go but through the needle. Say the needle has 400 times less room inside. Then a thread of water 400 cm long must come out in the same time. So the water in the needle runs 400 times as fast as the plunger.",
      "That is all: opening × speed is the same everywhere along the way. If you know the widths of round pipes and not the openings, remember that an opening goes with the square of the width. Half as wide means a quarter of the room.",
      "It works in the open as well. Put a round post into a wide stream. The strip of water that it blocks has to squeeze past beside it. Right at the skin this adds as much speed as the stream has, so there it runs twice as fast. Farther out the extra fades with the square of the distance from the middle: V (1 + a²/r²). At two radii it is a quarter, at three a ninth.",
    ],
    see: {
      demo: { plot: "bernoulli" },
      guess: "The water in the wide part runs at 1 m/s. The narrow part shall be half as wide. How fast must the water run there: 2 m/s or more? Guess, then read it off below the graph.",
      saw: "It runs at 4 m/s. Half the width leaves a quarter of the opening, and what comes in must come out. Set the speed to 2 m/s, and it becomes 8.",
    },
    plan: [
      "Say what cannot get lost: the liters in each second. If the density changes, take the kilograms.",
      "Find the opening at both places. From widths, take the square.",
      "Set opening × speed equal at both places and solve.",
      "Beside a post, begin at its middle: the stream V plus the extra V a²/r².",
      "Check: narrower must mean faster.",
    ],
    say: {
      ask: "Why does the water shoot out so fast when you hold your thumb over a part of the hose?",
      points: ["Nearly the same amount wants to get out in each second", "The opening has become smaller", "Opening × speed must be the same along the hose", "So the speed at the end must be greater"],
      model: "Water can hardly be squeezed, so what comes along the hose must get out at the end in the same time. My thumb leaves only a small opening. The same amount gets through it only if the water runs faster there. A quarter of the opening would mean four times the speed. In the hose itself, the water moves as slowly as before.",
    },
    step: "Water does not vanish",
    before: { lesson: "fields", what: "the divergence, which counts what flows out of a tiny box" },
    make: sameFlow,
  },
  {
    id: "ride-along", name: "Ride along with the drop",
    spot: "The flow looks the same all the time, and the question is whether the water speeds up, how strongly, or what pushes it.",
    teach: [
      "Think of the road that leads onto a highway. Signs stand beside it: 40, then 60, then 80, then 100. The signs never change. But whoever drives along that road steps on the gas all the way. The signs are the flow at fixed places. The driver is the drop.",
      "Put in numbers. You drive at 10 m/s, and the signs ask for 0.2 m/s more with each meter. In one second you pass 10 of these meters. So you gain 10 × 0.2 = 2 m/s in each second. Speed times slope of the speed: that is (v · ∇) v. Drive twice as fast on the same road, and you pass the signs twice as quickly.",
      "If somebody also changes the signs while you drive, that comes on top. It is ∂v/∂t, the change at a fixed place. The driver feels the sum of the two.",
      "Newton's law is about the driver, not about the signs. So where water in a steady flow gets faster, the pressure must fall along its way, by ρ times this acceleration for each meter.",
    ],
    plan: [
      "Choose one drop and go along with it.",
      "How far does it get in one second at its present speed?",
      "How much faster is the flow for each meter in that direction? Multiply the two.",
      "Does the flow at this place change with time as well? Then add that.",
      "If the push is asked, multiply the acceleration by ρ.",
    ],
    say: {
      ask: "A river looks exactly the same today and tomorrow. How can the water in it be accelerating?",
      points: ["What stays the same is the speed at each place", "The water does not stay at one place", "It is carried to places where the flow is faster or slower", "The acceleration is its speed times the slope of the speed"],
      model: "At every place the water always has the same speed, and that is why the river looks the same. But no drop stays at its place. It drifts from a wide, slow part into a narrow, fast one, so its own speed grows. How quickly it grows depends on how fast it drifts and on how much the speed changes with each meter.",
    },
    step: "Go along with a drop",
    before: { lesson: "fields", what: "slopes of a field in each direction, and the sign ∇" },
    make: ridingAlong,
  },
  {
    id: "turning-on-the-spot", name: "Turning on the spot",
    spot: "A paddle wheel, a vorticity Ω or a circulation comes up, or the question whether water really turns while it goes straight or around.",
    teach: [
      "Lay a small cross of two straws on the water, one along the flow and one across it. The vorticity Ω is how fast the first straw turns plus how fast the second one turns. That is all the curl does. The cross as a whole, or a paddle wheel, spins at the average of the two, which is half of Ω.",
      "Try it in a straight river near the bank. The straw along the stream stays as it is. The straw across it has one end in faster water, so it turns. Say the speed grows by 0.3 m/s in each meter. Then Ω is 0.3, in water that goes nowhere but straight ahead.",
      "In a bucket that turns as one block with ω, both straws turn with ω. So Ω is 2 ω.",
      "Now a whirl where the speed falls as 1/r. The straw along the flow follows the curve and turns with v/r. The straw that points outward has its inner end in the faster water, so it turns the other way, just as quickly. The sum is zero. The cross goes around and around, and does not spin.",
    ],
    see: {
      demo: { widget: "whirlmap" },
      guess: "Choose the whirl and put the ring beside the shaded core. The water runs in a curve through the ring. Will there be any circulation around the ring? Then slide the ring over the core.",
      saw: "Beside the core the circulation is 0, though all the water there goes around. Over the core it is not. Only the core turns on the spot. Outside it, the slow long way and the fast short way cancel.",
    },
    plan: [
      "Forget the path of the water. Look at one small spot of it.",
      "Take a small loop there: two sides along the flow, two across it.",
      "With the water counts plus, against it counts minus. Add speed × length.",
      "Divide by the area of the loop. That is Ω.",
      "Check with the two you know: a solid block gives 2 ω, a 1/r whirl gives zero.",
    ],
    say: {
      ask: "How can water turn on the spot when all of it flows straight ahead?",
      points: ["Near the bank the water is slower than farther out", "A paddle wheel is pushed harder on one side than on the other", "So it spins, though it drifts straight ahead", "Vorticity is about a small spot, not about the path"],
      model: "Put a small paddle wheel near the bank. On the side of the middle of the river the water is faster than on the side of the bank. So one side of the wheel is pushed harder, and it spins while it drifts straight ahead. Turning on the spot has nothing to do with the path. It only asks whether one side runs ahead of the other.",
    },
    step: "Does it turn on the spot?",
    before: { lesson: "flux-and-circulation", what: "the circulation around a loop, and what the curl measures" },
    make: turning,
  },
  {
    id: "one-sum", name: "One sum: pressure, motion, height",
    spot: "The same water is at two places along its way, and speed, height or pressure is different: a narrow pipe, a jet from a tank, water brought to rest.",
    teach: [
      "Give each cubic meter of water a purse with three pockets: pressure, motion and height. Without friction nothing is ever taken out of the purse. It only moves from one pocket to another.",
      "What is in the pockets? One meter of height is worth 10 kPa. Motion is ½ ρ v²: 0.5 kPa at 1 m/s, 2 at 2 m/s, 4.5 at 3 m/s, 50 at 10 m/s. The rest is pressure. Water in a level pipe that goes from 1 to 3 m/s needs 4.5 − 0.5 = 4 kPa more in the pocket for motion. Height has not changed, so the pressure pays all of it.",
      "In a jet from a tank the pressure is the same at both ends, that of the air. So height pays for the motion: ½ v² = g h. And where a stream is brought to rest, all its motion goes back into pressure.",
      "Two things to keep in mind. It must be the same stream, for another stream may have a fuller purse. And the flow must be steady, without friction and without squeezing.",
    ],
    see: {
      demo: { plot: "bernoulli" },
      guess: "At 1 m/s the pressure at half width is 92.5 kPa, so it has dropped by 7.5 from the 100 at full width. Now double the speed to 2 m/s. Will the drop be 15?",
      saw: "It is 30: the pressure at half width falls to 70 kPa. The motion pocket holds the square of the speed, so twice the flow costs four times the pressure.",
    },
    plan: [
      "Mark two places along the same streamline, one where you know much and one where you want to know something.",
      "Write p + ½ ρ v² + ρ g h for both. Cross out what is the same.",
      "If a speed is missing, get it from opening × speed first.",
      "Square each speed by itself, then subtract.",
      "Say who pays: does the pressure rise or fall?",
    ],
    say: {
      ask: "Why is the pressure lower where a level pipe is narrow? Should squeezed water not press harder?",
      points: ["In the narrow part the water must run faster", "To get faster it must be pushed forward", "So the pressure behind is greater than the pressure ahead", "The energy of motion is paid for by the pressure"],
      model: "The same amount of water has to get through the narrow part, so it runs faster there. Something must have sped it up, and in a level pipe that can only be the pressure: more behind, less ahead. So the narrow part, which lies ahead, has the lower pressure. The water is not squeezed together there, it is only quicker.",
    },
    step: "What the rule says",
    before: { lesson: "conservation-of-energy", what: "how energy of height turns into energy of motion and back" },
    make: bernoulli,
  },
  {
    id: "bent-stream", name: "A bent stream pushes back", concept: true,
    spot: "Air or water passes a wing, a ball, a roof or a strip of paper, and the question is which way that thing is pushed and why.",
    teach: [
      "Sit on a swivel chair and throw a heavy ball to the left. You are turned the other way. A stream is a long row of such balls. If a thing bends a stream to one side, it gets a push to the opposite side. If the stream leaves just as it came, the thing gets no push at all.",
      "So you need not know what happens close to the thing. Look at the stream before and after. A wing sends air down and is pushed up. A sail sends air back and is pushed ahead. Dry water around a post closes behind it and flows on as before, so the post feels nothing.",
      "The pressure tells the same story from close by. To bend a stream, the pressure on the outer side of the bend must be greater than on the inner side. In the open, the outer side is at the pressure of the room. So where the stream clings to a curved surface, the pressure is lower than that, and the surface is pulled toward the stream.",
      "Speed alone does not do it. A fast straight jet in the open has the pressure of the room.",
    ],
    see: {
      demo: { plot: "spinlift" },
      guess: "Leave the circling at 0. The graph shows the pressure on the skin of a post, once around. Where is it higher than far away? Does the stream push the post along with it?",
      saw: "It is +1 at the front, but also +1 at the back, at 180°. At the sides it is −3, both above and below. Everything has a partner on the opposite side, so nothing is left: no push along the stream and none across it. The stream leaves as it came.",
    },
    plan: [
      "Look at the stream far in front. Which way does it go?",
      "Look at it behind. Has it been turned, and to which side?",
      "The thing has pushed the stream that way, so it is pushed the opposite way.",
      "Not turned and not slowed? Then there is no push.",
      "Use Bernoulli only between two places of the same stream.",
    ],
    say: {
      ask: "Your friend says: \"A wing works because the air above has to hurry to catch up.\" What do you answer?",
      points: ["Nothing makes the two bits of air meet again", "The upper one arrives well before the lower one", "The wing turns the air downward", "So the air pushes the wing upward"],
      model: "The air above is faster, that is true, but not because it has to catch up with anyone. Puffs of smoke show that it arrives well before the air from below. What matters is that the wing turns the passing air downward. It pushes the air down, so the air pushes it up. Even a flat paper plane does that when it is tilted a little.",
    },
    step: "Not every fast stream",
    before: { lesson: "momentum", what: "every push goes both ways, and momentum is never lost" },
    make: bent,
  },
  {
    id: "circling-lifts", name: "A stream that also circles lifts",
    spot: "A wing or a spinning body in a stream, a circulation Γ, a lift for each meter, or a plane that has to be carried.",
    teach: [
      "Take a wing as thin as a board, 1 m wide from front to back. Say the air passes at 50 m/s, at 55 along the top and 45 along the bottom. Walk once around it. Along the top you go with the air for 1 m, and on the way back below you go against it: 55 − 45 = 10. That is the circulation, Γ = 10 m²/s.",
      "Now the push. By Bernoulli the pressure below is greater by ½ × 1.2 × (55² − 45²). Look at the bracket: 55² − 45² is 10 × 100, the difference times the sum. And half of the sum is just the 50 of the stream. So the push on this square meter is 1.2 × 50 × 10 = 600 newtons.",
      "Read it again with letters: density, times stream, times circulation. F = ρ V Γ, for each meter from tip to tip. The ½ has met the 2 and is gone. And it takes both, the stream and the circling. Either one alone lifts nothing.",
    ],
    see: {
      demo: { plot: "spinlift" },
      guess: "Set the circling to 0.5 and read off the push upward. Then set it to 1. Will the push double, or will it be four times as large, since Bernoulli squares the speeds?",
      saw: "It doubles, from 3.1 to 6.3. The squares of the stream and of the circling are the same above and below, so they cancel. Only stream times circling is left, and that grows evenly with each of them. The push along the stream stays 0.",
    },
    plan: [
      "Is Γ given? If not, walk once around: speed × way, with a minus where you go against the flow.",
      "Lift on one meter: F = ρ V Γ. There is no ½ in it.",
      "Multiply by the length from tip to tip if the whole wing is asked.",
      "In level flight the lift equals the weight, mass × g.",
      "Take the density of the air where the plane really flies.",
    ],
    say: {
      ask: "Why do planes put out their flaps when they come in to land?",
      points: ["The lift must stay as large as the weight", "The lift goes with density, speed and circulation", "Before landing the speed is much lower", "The flaps bend the air down more, and so make the circulation stronger"],
      model: "The plane weighs the same, so it needs the same lift as before. Lift is density times speed times circulation. To land safely it must fly slowly, and then the circulation has to make up for the missing speed. The flaps make the wing more curved. It sends the air down more steeply, and that means a stronger circulation.",
    },
    step: "Fast above, slow below",
    before: { lesson: "magnetostatics", what: "how a magnetic field circles a wire, with the same 1/r and the same sum around a loop" },
    make: lift,
  },
  {
    id: "whirls-kept", name: "Whirls ride along and keep their strength",
    spot: "A whirl is stretched, gets thinner, or is drawn toward a drain, and you want its new spin, its speed or the dent it makes.",
    teach: [
      "Fill a sink, stir it gently and pull the plug. A bit of pepper that hardly moves near the edge races around once it is close to the drain. Nobody has pushed it. All that happened is that it came closer to the middle.",
      "What it keeps is its turning momentum: speed times distance. At 20 cm it goes around at 5 cm/s. At 5 cm, four times closer, it goes at 20 cm/s. And as the way around is four times shorter too, it makes sixteen times as many turns in a second.",
      "The same happens inside a whirl that is stretched like dough. Pull it to three times its length, and its cross section shrinks to a third. All its water has come closer to the axle, so it spins three times as fast. Ω times the cross section never changes. This number is the circulation, and it rides along with the water.",
      "Fast water near the middle has to be paid for. At the surface the pressure is that of the air, so the height pays: the dent is v²/(2 g). Twice as close is twice as fast and four times as deep.",
    ],
    see: {
      demo: { plot: "drainwhirl" },
      guess: "Water goes around at 10 cm/s, 10 cm from the middle. Read off the dent 2 cm from the middle. How deep will it be at 1 cm: twice as deep?",
      saw: "It goes from 1.28 cm to 5.1 cm, four times as deep. Half the distance means twice the speed, and the dent goes with the square of the speed.",
    },
    plan: [
      "Ask whether anything twists the water. Without friction nothing does.",
      "Has it come closer to the axle? Speed × distance stays the same.",
      "For a stretched whirl go from length to cross section, for the volume stays. Then Ω × cross section stays the same.",
      "Is a width or a radius given? Square it to get the cross section.",
      "For the dent use the speed at that place: v²/(2 g).",
    ],
    say: {
      ask: "How can a slow turning of the air, which nobody notices, become a tornado?",
      points: ["Under a thunderstorm air is drawn upward", "A slowly turning column gets longer and thinner", "Nothing twists it, so its turning momentum stays", "Its air comes closer to the axle, so it must turn faster"],
      model: "The storm draws air up, and a wide column that turns very slowly is stretched. It gets longer and much thinner. Nothing twists it, so it keeps its turning momentum, and as all of its air comes closer to the axle, it has to turn faster. A tenth of the width means a hundred times as many turns. It is the skater who pulls in her arms.",
    },
    step: "Threads of turning",
    before: { lesson: "rotation", what: "turning momentum, and why a skater spins faster with the arms pulled in" },
    make: threads,
  },
];

export const coach: LessonCoach = {
  lesson: "dry-water", mistakes, ideas,
  questions: {
    // How much does water press at a depth of 30 m, on top of the pressure of the air?
    "112r499": {
      idea: "weight-above", level: 1,
      solution: ["Think of an upright column of water, 30 m high, with a bottom of one square meter. It holds 30 cubic meters, so 30,000 kg.", "Each kilogram is pulled down with 10 newtons. So the column weighs 300,000 N.", "All of that stands on one square meter: 300,000 N/m², or 300,000 Pa.", "1 kPa is 1,000 Pa, so it is 300 kPa. The question asks for what comes on top of the air, so the 100 kPa of the air are not added."],
      sense: "Ten meters of water press as much as the whole atmosphere. Thirty meters press three times as much.",
      typed: [
        { value: 300000, why: "That is right in pascals. The question asks for kilopascals, so divide by 1,000.", mistake: "stopped-early", work: ["1,000 × 10 × 30 = 300,000 Pa"] },
        { value: 400, why: "You added the 100 kPa of the air. The question asks only for what the water adds.", mistake: "stopped-early", work: ["300 + 100 = 400 kPa"] },
        { value: 30, why: "That counts the kilograms and not their weight. Each kilogram is pulled down with 10 newtons.", mistake: "formula-slipped", work: ["1,000 × 30 = 30,000", "30,000 / 1,000 = 30"] },
        { value: 200, why: "You took the air away. It does not have to be taken away, for the 300 are what the water adds by itself.", mistake: "formula-slipped", work: ["300 − 100 = 200 kPa"] },
      ],
    },
    // A room has a warm wall and a cold wall. Can the air stay at rest?
    "1xldti8": {
      idea: "weight-above", level: 3,
      solution: ["In air at rest, each layer carries the air above it. So going up, the pressure falls by ρ g for each meter.", "Cold air is denser. So beside the cold wall the pressure falls faster on the way up than beside the warm wall.", "Suppose the two sides press equally at the floor. Then higher up the warm side has more pressure, and pushes air over to the cold side.", "That air is missing on the warm side and is too much on the cold side. So near the floor cold air flows back.", "It goes around as long as the walls stay warm and cold: up at the warm wall, down at the cold one."],
      sense: "Hold a thread over a heater under a window in winter, and you can see it.",
      options: [
        { mistake: "calms-down", work: ["Left alone, everything comes to rest"] },
        { mistake: "one-part-only", work: ["The air weighs next to nothing, so I leave its weight out"] },
        null,
      ],
    },
    // Water moves at 2 m/s in a pipe that narrows to one third of its area.
    rm4yp9: {
      idea: "no-water-lost", level: 1,
      solution: ["Water does not get lost and can hardly be squeezed. So the same volume passes every place in each second.", "The volume in one second is opening × speed.", "The opening is three times smaller, so the speed must be three times greater: 3 × 2 = 6 m/s."],
      sense: "Narrower means faster. You feel it at the end of a garden hose when you cover a part of it.",
      typed: [
        { value: 0.6667, why: "It is the other way around. Through a smaller opening the same amount passes only if it runs faster.", mistake: "formula-slipped", work: ["2 / 3 = 0.67 m/s"] },
        { value: 18, why: "You squared the 3. That would be right if the pipe were three times narrower in width. Here the area is given.", mistake: "formula-slipped", work: ["2 × 3² = 18 m/s"] },
        { value: 2, why: "The amount in each second stays the same, not the speed. The opening has changed.", mistake: "one-part-only", work: ["Nothing gets lost, so still 2 m/s"] },
      ],
    },
    // Does a leaf that drifts into the narrow part of a steady river accelerate?
    "1j8wb7n": {
      idea: "ride-along", level: 1,
      solution: ["At each place the speed has been the same for days. So ∂v/∂t is zero.", "But the leaf does not stay at one place. It drifts from the wide part into the narrow part.", "In the narrow part the same water has less room, so it runs faster.", "So the speed of the leaf grows, and that is an acceleration. It is the term (v · ∇) v: speed times the slope of the speed."],
      sense: "Something must push the leaf forward. It is the pressure, which is higher in the wide part than in the narrow one.",
      options: [{ mistake: "same-picture", work: ["∂v/∂t = 0, so the acceleration is 0"] }, null, { mistake: "same-picture", work: ["The flow would first have to change with time"] }],
    },
    // Does a small paddle wheel near the bank of a straight river turn?
    "11ch44t": {
      idea: "turning-on-the-spot", level: 1,
      solution: ["Look only at the small spot where the wheel floats.", "On the side of the middle of the river the water is faster than on the side of the bank.", "So the blades on that side are pushed harder, and the wheel turns.", "You can check it with a loop: along the fast side with the stream, back along the slow side against it. The fast side wins, so something is left."],
      sense: "The path of the water does not matter. What counts is whether one side runs ahead of the other.",
      options: [{ mistake: "around-means-turning", work: ["Nothing goes around, so nothing turns"] }, { mistake: "around-means-turning", work: ["It turns only where the river turns"] }, null],
    },
    // Water at 1 m/s, and at 3 m/s in the narrow part. How much lower is the pressure?
    "16j9i1": {
      idea: "one-sum", level: 1,
      solution: ["The pipe is level, so the height is the same and drops out. p + ½ ρ v² is the same at both places.", "In the narrow part: ½ × 1,000 × 3² = 4,500 Pa of motion.", "In the wide part: ½ × 1,000 × 1² = 500 Pa of motion.", "The pressure pays for the difference: 4,500 − 500 = 4,000 Pa, or 4 kPa."],
      sense: "It is as much as 40 cm of water. You could read it off with two thin upright tubes and a ruler.",
      typed: [
        { value: 2, why: "You took the difference of the speeds, 2 m/s, and squared that. Square each speed first, then subtract.", mistake: "square-last", work: ["½ × 1,000 × (3 − 1)² = 2,000 Pa = 2 kPa"] },
        { value: 8, why: "The ½ of ½ ρ v² got lost.", mistake: "formula-slipped", work: ["1,000 × (9 − 1) = 8,000 Pa = 8 kPa"] },
        { value: 4.5, why: "That would be right if the water had been at rest before. It was already moving at 1 m/s.", mistake: "one-part-only", work: ["½ × 1,000 × 3² = 4,500 Pa = 4.5 kPa"] },
        { value: 4000, why: "That is right in pascals. The question asks for kilopascals.", mistake: "stopped-early", work: ["½ × 1,000 × (9 − 1) = 4,000 Pa"] },
      ],
    },
    // A tank has a small hole 3.2 m below the water surface.
    "1rag61r": {
      idea: "one-sum", level: 1,
      solution: ["Follow the water from the surface to the jet. At both ends the pressure is that of the air, so it drops out.", "At the surface the water hardly moves. So all the motion in the jet comes from the height: ½ ρ v² = ρ g h.", "The ρ drops out, and v² = 2 g h = 2 × 10 × 3.2 = 64.", "The root is 8 m/s."],
      sense: "A stone that falls 3.2 m arrives just as fast.",
      typed: [
        { value: 64, why: "That is the square of the speed. The root is still missing.", mistake: "stopped-early", work: ["2 × 10 × 3.2 = 64"] },
        { value: 5.657, why: "The 2 got lost. It comes from the ½ of ½ ρ v².", mistake: "formula-slipped", work: ["√(10 × 3.2) = √32 = 5.66 m/s"] },
        { value: 32, why: "That is g h, the energy of height for each kilogram. It equals ½ v², so double it and take the root.", mistake: "formula-slipped", work: ["10 × 3.2 = 32"] },
      ],
    },
    // Blow along the top side of a drooping strip of paper. Why does it rise?
    f3e684: {
      idea: "bent-stream", level: 2,
      solution: ["The stream from your mouth clings to the curved paper. It comes in level and leaves bent downward.", "To bend it down, the pressure on its outer side must be greater than next to the paper.", "The outer side is in the open, at the pressure of the room. So next to the paper the pressure is lower.", "Below the paper there is still air at the pressure of the room. It pushes the strip up."],
      sense: "Let the strip hang straight and blow along it. The air is just as fast, but nothing is bent, and hardly anything happens.",
      options: [null, { mistake: "fast-means-low", work: ["The breath is fast, so its pressure is low"] }, { mistake: "stream-must-push", work: ["The stream takes the paper along with it"] }],
    },
    // A stream of 4 m/s past a post with a radius of 10 cm. How fast is it 20 cm from the middle?
    "1jb66ou": {
      idea: "no-water-lost", level: 2,
      solution: ["The water that the post blocks has to squeeze past beside it. So beside the post it runs faster than the stream.", "Right at the skin this adds a second V. Farther out it fades with the square of the distance from the middle: V a²/r².", "Here a is 10 cm and r is 20 cm. So a/r = ½, and its square is ¼.", "The speed is 4 × (1 + ¼) = 5 m/s."],
      sense: "It lies between the 4 m/s of the stream far away and the 8 m/s right at the skin.",
      typed: [
        { value: 8, why: "That is the speed right at the skin, 10 cm from the middle. The question asks for a place farther out.", mistake: "wrong-distance", work: ["2 × 4 = 8 m/s"] },
        { value: 6, why: "You left out the square. The extra speed fades with the square of the distance.", mistake: "grows-evenly", work: ["4 × (1 + ½) = 6 m/s"] },
        { value: 1, why: "That is only what the post adds. The stream itself is there as well.", mistake: "one-part-only", work: ["4 × ¼ = 1 m/s"] },
        { value: 4.444, why: "You added the radius to the 20 cm. But they are measured from the middle already.", mistake: "wrong-distance", work: ["r = 30 cm", "4 × (1 + 1/9) = 4.44 m/s"] },
      ],
    },
    // How much greater is the pressure at the very front of a post, where the water is at rest?
    "7sghrj": {
      idea: "one-sum", level: 1,
      solution: ["Follow the streamline that runs right into the front of the post. Its height does not change, so p + ½ ρ v² stays the same along it.", "Far away the water has 4 m/s. That is ½ × 1,000 × 4² = 8,000 Pa of motion.", "At the front the speed is zero. So all of it has become pressure.", "The pressure is greater by 8,000 Pa, or 8 kPa."],
      sense: "It is what 80 cm of water would press. With this rule pilots read off their speed.",
      typed: [
        { value: 16, why: "The ½ of ½ ρ v² got lost.", mistake: "formula-slipped", work: ["1,000 × 4² = 16,000 Pa = 16 kPa"] },
        { value: 2, why: "The speed has to be squared. Twice as fast means four times the pressure.", mistake: "grows-evenly", work: ["½ × 1,000 × 4 = 2,000 Pa = 2 kPa"] },
        { value: 8000, why: "That is right in pascals. The question asks for kilopascals.", mistake: "stopped-early", work: ["½ × 1,000 × 4² = 8,000 Pa"] },
      ],
    },
    // What does someone see who watches the air pass the wing?
    "1fr9sdb": {
      idea: "bent-stream", level: 3,
      solution: ["Far away only the stream and the circling are left. The circling runs with the stream above the wing, down behind it, and up in front of it.", "So the air that comes in is rising a little, and the air that goes out is sinking a little.", "In between the wing has turned it from rising to sinking. For that it must have pushed the air down.", "The air pushes the wing up with the same force. This is one half of the lift, and the pressure on the great circle gives the other half."],
      sense: "A push up needs a change of the air's motion downward. A change along the stream would give a push along the stream.",
      options: [{ mistake: "lost-direction", work: ["The air gets faster backward, so the wing is lifted"] }, null, { mistake: "stream-must-push", work: ["The air hands its motion over to the wing"] }],
    },
    // Air of 1.2 kg/m³ meets a wing at 50 m/s, with a circulation of 10 m²/s.
    "1au37po": {
      idea: "circling-lifts", level: 1,
      solution: ["The lift on each meter of a wing is F = ρ V Γ: density, times stream, times circulation.", "1.2 × 50 = 60.", "60 × 10 = 600 newtons for each meter of the wing."],
      sense: "Picture a wing 1 m wide with the air at 55 m/s above and 45 below. ½ × 1.2 × (55² − 45²) is also 600.",
      typed: [
        { value: 300, why: "There is no ½ here. The ½ of Bernoulli's rule has met a factor 2 on the way, and they cancel.", mistake: "formula-slipped", work: ["½ × 1.2 × 50 × 10 = 300 N"] },
        { value: 30000, why: "You squared the speed, as in ½ ρ v². Here it comes in once, because the other speed is hidden in Γ.", mistake: "formula-slipped", work: ["1.2 × 50² × 10 = 30,000"] },
        { value: 500, why: "The density of the air got lost.", mistake: "one-part-only", work: ["50 × 10 = 500"] },
        { value: 12, why: "The speed got lost. In still air nothing is lifted.", mistake: "one-part-only", work: ["1.2 × 10 = 12"] },
      ],
    },
    // A thin rod of dry water spins and is stretched to twice its length.
    "133cu95": {
      idea: "whirls-kept", level: 1,
      solution: ["Water cannot be squeezed, so the volume of the rod stays the same. Twice the length means half the cross section.", "Without friction nothing twists the rod. So Ω times its cross section stays the same.", "Half the cross section, so twice the Ω. The spin doubles."],
      sense: "All the water in the rod has come closer to the axle, like the arms of a skater.",
      options: [{ mistake: "one-part-only", work: ["Twice as long, so half the spin for each piece"] }, null, { mistake: "spin-stays", work: ["No friction, so nothing changes"] }],
    },
  },
};
