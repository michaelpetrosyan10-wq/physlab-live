import type { Part, Tone } from "../sketch";
import type { Lesson } from "../types";

/** A box between two corners, for the sketches. */
const box = (x: number, y: number, wide: number, high: number, tone: Tone, name: string): Part => ({ line: [[x, y], [x + wide, y], [x + wide, y + high], [x, y + high]], closed: true, fill: true, tone, weight: "thin", name });
/** Where a planet is after each twelfth of its trip. The path is 2 long, and the Sun stands e to the right of its middle. */
const twelfths = (e: number): Part[] => Array.from({ length: 12 }, (_, i): Part => {
  const time = (i * Math.PI) / 6;
  let turned = time;
  for (let k = 0; k < 200; k++) turned = time + e * Math.sin(turned);
  return { dot: [Math.cos(turned), Math.sqrt(1 - e * e) * Math.sin(turned)], size: 1.1, tone: "blue", name: "planet" };
});
/** An orbit with these twelve places, and its length. */
const trip = (e: number): Part[] => [
  { circle: [0, 0], r: [1, Math.sqrt(1 - e * e)], tone: "quiet", weight: "thin", name: "path" }, ...twelfths(e), { thing: "sun", at: [e, 0], size: 0.2, name: "sun" },
  { line: [[-1, -1.12], [-1, -1.32]], tone: "quiet", weight: "thin" }, { line: [[1, -1.12], [1, -1.32]], tone: "quiet", weight: "thin" }, { arrow: [[-1, -1.22], [1, -1.22]], both: true, tone: "orange", weight: "thin", label: "2 a", side: "below", name: "length" },
];
/** A falling ball with the pull on it, 9.8 newtons for each kilogram, and its acceleration. */
const falling = (mass: number): Part[] => {
  const r = 0.36 * Math.cbrt(mass);
  return [
    { circle: [0, 0], r, fill: true, tone: "gold", name: "ball" }, { arrow: [[0, 0], [0, -0.46 * mass]], tone: "blue", name: "pull" }, { text: `${mass * 9.8} N`, at: [0, -0.38 - 0.46 * mass], tone: "blue", name: "pull" },
    { arrow: [[1.1, 0.35], [1.1, -0.95]], dash: true, weight: "thin", label: "a = g", side: "right", name: "a" },
  ];
};
/** A block on a spring, x to the right of its resting place, which is at 0. */
const onSpring = (x: number, y: number, name: string): Part[] => [
  { ground: [[-3, y + 0.5], [-3, y - 0.45]] }, { spring: [[-3, y], [x, y]], turns: 9, name }, box(x, y - 0.4, 0.8, 0.8, "blue", name),
];
/** A hammer with its weight and the push that swings it, for a sketch. */
const hammer = (weight: number): Part[] => [
  { line: [[0, -2.4], [0, 0]], tone: "quiet", weight: "thick", name: "hammer" },
  { line: [[-0.6, -0.26], [0.6, -0.26], [0.6, 0.26], [-0.6, 0.26]], closed: true, fill: true, tone: "gold", name: "hammer" },
  { arrow: [[-0.35, -0.3], [-0.35, -0.3 - weight]], tone: "blue", name: "weight" }, { text: "weight", at: [-1.1, -0.65], tone: "blue", name: "weight" },
  { arrow: [[0.6, 0], [1.7, 0]], tone: "orange", label: "push", side: "above", name: "push" },
];

export const LESSON: Lesson = {
  slug: "newtons-laws", title: "Newton's laws of motion", question: "Why do things move the way they do?", minutes: 158,
  description: "Force, mass and momentum, what the laws really say, and how to predict springs and planets by hand, one small step at a time.",
  steps: [
    { kind: "read", title: "Left alone, things keep going", body: [
      "Push a book across a table and let go. It stops. For most of history that seemed to be a law of nature: moving things come to rest unless something keeps pushing them.",
      "Galileo looked closer. Make the table smoother and the book slides farther. Put it on ice and it goes farther still. The push of your hand was the same each time. What changed is how much the surface rubs, and so how quickly it takes the book's speed away. In the sketch the push is orange, and the dotted line is how far the book gets.",
      "What if nothing at all rubbed against it? Then nothing would take away any speed. So, he argued, it would never stop.",
      "Things stop around us because friction and air push on them. So force is not what keeps something moving. Force is what changes its motion.",
    ], sketch: {
      kind: "free", after: 2, shows: "The same book gets the same push on three surfaces. On the table it slides a short way, on a smoother table twice as far, and on ice farther still",
      parts: ([["table", 2.2], ["smoother", 3.8], ["ice", 6.4]] as const).flatMap(([label, way], i): Part[] => {
        const y = -1.75 * i;
        return [
          { ground: [[-2.1, y], [7.4, y]] }, { text: label, at: [-3.75, y + 0.1], name: label }, box(-0.5, y, 1, 0.34, "blue", "start"), box(way - 0.5, y, 1, 0.34, "blue", "end"),
          { arrow: [[-1.9, y + 0.17], [-0.55, y + 0.17]], tone: "orange", name: "push", ...(!i && { label: "push", side: "above" as const }) }, { line: [[0.62, y + 0.17], [way - 0.62, y + 0.17]], dash: true, tone: "ink", name: "way" },
        ];
      }),
    } },
    { kind: "read", title: "The first law, word by word", body: [
      "Newton made this his first law: with no overall force, a moving thing keeps moving in a straight line at the same speed, and a thing at rest stays at rest.",
      "“Overall” means all the forces on the thing taken together. There may be several, and they may cancel, as in a tug of war where both teams pull equally hard. Then the rope stays where it is, though the pulls on it are large.",
      "And why in a straight line? To curve to the left and not to the right, the thing would need something on its left side that is different from its right side. If nothing acts on it, the two sides are alike. So there is no reason to turn either way. The dotted ways in the sketch are mirror images. Why should it take the one and not the other?",
    ], sketch: {
      kind: "free", after: 3, shows: "A thing seen from above. An arrow leads straight ahead. Two dotted ways bend off from it, one to the left and one to the right, and they are mirror images of each other",
      parts: [
        ...[-1, 1].map((side): Part => ({ line: [[0, 0.5], [0.09 * side, 1.2], [0.42 * side, 1.95], [1.05 * side, 2.65], [1.95 * side, 3.1]], smooth: true, dash: true, tone: "quiet", name: side < 0 ? "left" : "right" })),
        { text: "left?", at: [-2.45, 3.1], name: "left" }, { text: "right?", at: [2.5, 3.1], name: "right" }, { arrow: [[0, 0.35], [0, 3.2]], tone: "orange", weight: "thick", name: "straight" }, { text: "straight on", at: [0, 3.6], tone: "orange", name: "straight" }, { thing: "ball", at: [0, 0], size: 0.7, name: "thing" },
      ],
    } },
    { kind: "ask", question: "A spacecraft is coasting far from any star with its engine off. What happens to its speed?", answer: 1, options: [
      { text: "It slowly drops", why: "Something would have to push against it, and out there almost nothing does." },
      { text: "It stays the same", why: "Right. No force, no change." },
      { text: "It stops when the fuel runs out", why: "Fuel is only needed to change its motion, not to keep it going." },
    ] },
    { kind: "read", title: "How much does a force change?", body: [
      "The first law says what happens without a force. The second says exactly what a force does. For that we first need to say how much motion a thing has.",
      "Which is harder to stop, a rolling shopping cart or a rolling truck at the same speed? The truck. So the quantity to watch is not only velocity. The mass counts as well.",
      "How do the two go together? Two equal carts roll side by side, and you stop each of them with one hand. Tie the carts together, and you have one cart with twice the mass. It still takes both hands. So twice the mass means twice as much motion to take away. Twice the velocity does too: with the same push, your hand must press for twice as long.",
      "What doubles with the mass, and doubles with the velocity too? The two multiplied by each other. Newton used mass times velocity, called momentum:",
      "p = m v",
      "In the sketch the gold bar is the momentum. Twice the mass makes it twice as long, and twice the velocity does so too.",
      "A 2 kg ball at 3 m/s has the momentum 2 × 3 = 6, in kilogram meters per second, kg·m/s.",
      "Mass, m, says how much a thing resists being sped up, slowed down or turned. This resistance is also called inertia.",
    ], sketch: {
      kind: "free", after: 6, shows: "Three rows. One cart with the velocity v has a bar of momentum. Two carts tied together with the same velocity have a bar twice as long. One cart with twice the velocity has the same long bar",
      parts: ([[1, 1, "m v"], [2, 1, "2 m v"], [1, 2, "2 m v"]] as const).flatMap(([carts, fast, label], i): Part[] => {
        const y = -1.9 * i;
        return [
          { line: [[-2.3, y], [2.5, y]], tone: "quiet", weight: "thin" }, ...(carts > 1 ? [{ line: [[-1.15, y + 0.4], [-1, y + 0.4]], weight: "thick", name: "carts" } satisfies Part] : []),
          ...Array.from({ length: carts }, (_, k): Part[] => [box(-1 - 1.15 * k, y + 0.2, 1, 0.65, "blue", "carts"), { dot: [-0.75 - 1.15 * k, y + 0.12], size: 1.1, name: "carts" }, { dot: [-0.25 - 1.15 * k, y + 0.12], size: 1.1, name: "carts" }, { text: "m", at: [-0.5 - 1.15 * k, y + 0.52], tone: "blue", name: "carts" }]).flat(),
          { arrow: [[0.05, y + 0.52], [0.05 + 1.15 * fast, y + 0.52]], tone: "orange", label: fast > 1 ? "2 v" : "v", side: "above", name: "velocity" }, box(3.3, y + 0.2, 1.4 * fast * carts, 0.65, "gold", "momentum"), { text: label, at: [3.3 + 0.7 * fast * carts, y + 0.52], tone: "gold", name: "momentum" },
        ];
      }),
    } },
    { kind: "read", title: "The second law", body: [
      "The second law is about how quickly the momentum changes:",
      "F = dp/dt",
      "In words: the force equals the change in momentum divided by the short time it takes. The d is the one from the last lesson. dp is a tiny change of p, and dt is the tiny time in which it happens.",
      "Say a ball has the momentum 6, and a tenth of a second later it has 7. It gained 1 in 0.1 seconds, the orange piece in the sketch. So the force on it was 1 / 0.1 = 10.",
      "Ten what? Force is measured in newtons, N. A force of one newton changes the momentum by 1 kg·m/s in every second. That is not much. An apple lying in your hand presses on it with about 1 newton.",
      "The first law is in here as well, for F is the overall force. When it is zero, dp/dt is zero too. Then the momentum does not change, and the thing goes on as it was.",
    ], sketch: {
      kind: "free", after: 4, shows: "Two bars. The upper one is the momentum now, 6 long. The lower one is the momentum 0.1 seconds later. It is longer by a piece of 1, which is dp",
      parts: [
        { text: "now", at: [-1.35, 0.4], name: "now" }, box(0, 0, 6, 0.8, "blue", "now"), { text: "p = 6", at: [3, 0.4], tone: "blue", name: "now" },
        { text: "0.1 s later", at: [-1.35, -1.1], name: "later" }, box(0, -1.5, 6, 0.8, "blue", "later"), { text: "6", at: [3, -1.1], tone: "blue", name: "later" }, box(6, -1.5, 1, 0.8, "orange", "gain"), { text: "1", at: [6.5, -1.1], tone: "orange", name: "gain" }, { text: "dp", at: [6.5, -0.28], tone: "orange", name: "gain" },
      ],
    } },
    { kind: "work", title: "From momentum to acceleration", body: [
      "Most things keep their mass while you push them. Then the second law can be said in a shorter way, and that is the one you will use most. Let us get there from F = dp/dt. The sketch shows a block of 2 kg that is pushed with 10 N. How fast does it speed up?",
    ], sketch: {
      kind: "free", after: 1, shows: "Three blocks that are pushed to the right. 10 newtons on 2 kilograms give 5 meters per second squared. 20 newtons on 2 kilograms give 10. And 10 newtons on 4 kilograms give 2.5",
      parts: ([["one", 2, 10], ["two", 2, 20], ["three", 4, 10]] as const).flatMap(([name, mass, force], i): Part[] => {
        const y = -1.75 * i, wide = 0.55 * mass, gain = force / mass;
        return [
          { line: [[-2.8, y], [5.6, y]], tone: "quiet", weight: "thin", name }, box(0, y, wide, 1, "blue", name), { text: `${mass} kg`, at: [wide / 2, y + 0.5], tone: "blue", name },
          { arrow: [[-0.12 * force - 0.08, y + 0.5], [-0.08, y + 0.5]], tone: "orange", label: `${force} N`, side: "above", name }, { arrow: [[wide + 0.15, y + 0.5], [wide + 0.15 + 0.2 * gain, y + 0.5]], dash: true, tone: "ink", weight: "thin", label: `${gain} m/s²`, side: "right", name: i ? name : "gain" },
        ];
      }),
    }, lines: [
      { do: "dp = m dv", why: "p is m times v. If the mass stays the same, only the velocity changes. A 2 kg ball that becomes 3 m/s faster gains 2 × 3 = 6 of momentum: the mass times the change of the velocity." },
      { do: "F = m dv/dt", why: "Divide by the short time dt. On the left dp/dt is the force. On the right the fixed number m stays in front." },
      { do: "dv/dt = a", why: "The change in velocity per second is the acceleration, a. That is how the last lesson defined it.", ask: "What do we call the change of the velocity in each second?" },
      { do: "F = m a", why: "Put a in its place. This is the form in which most people know the law." },
      { do: "a = F / m", why: "Divide both sides by m, to see what a force does to a thing. A bigger force gives more acceleration. A bigger mass gives less." },
      { do: "10 / 2 = 5, 20 / 2 = 10, 10 / 4 = 2.5", why: "Try it. 10 N on 2 kg give 5 m/s². Twice the force gives 10 m/s². But 10 N on twice the mass gives only 2.5 m/s².", point: ["one", "+gain", "+two", "+three"] },
      { do: "1 N on 1 kg gives 1 m/s²", why: "One newton gives 1 kg an acceleration of 1 m/s². This is another way to say what a newton is." },
    ], end: "F = m a is the second law for a thing whose mass stays the same. A rocket gets lighter and lighter as it burns its fuel. For that the next lesson goes back to momentum." },
    { kind: "work", title: "Work one through: a sprinter", body: [
      "A 60 kg sprinter goes from rest to 9 m/s in 3 seconds, speeding up evenly. How large is the force that drives her forward?",
      "First through momentum, since that is how the law is written. Then through acceleration.",
    ], lines: [
      { do: "At the end: p = 60 × 9 = 540 kg·m/s", why: "Mass times velocity. At the start she has none, because she stands still." },
      { do: "540 / 3 = 180 kg·m/s in every second", why: "She gained 540 in 3 seconds. She speeds up evenly, so every second brings the same share." },
      { do: "F = 180 N", why: "That is the force: the momentum gained in each second. One newton is 1 kg·m/s in every second, so 180 of them are 180 N." },
      { do: "a = 9 / 3 = 3 m/s²", why: "Now through acceleration. We may do that because her mass stays the same. She gains 9 m/s in 3 seconds.", ask: "How much velocity does she gain in each second?" },
      { do: "F = 60 × 3 = 180 N", why: "This is F = m a." },
      { do: "60 × 9 / 3 = 180, either way", why: "Both ways must agree, because both work out 60 × 9 / 3, only in a different order. The first multiplies by the mass and then divides by the time. The second divides first." },
    ], end: "Use momentum when you know the speeds before and after. Use F = m a when you know the acceleration." },
    { kind: "number", question: "What force gives a 4 kg box an acceleration of 3 m/s²?", answer: 12, unit: "N", hint: "F = m a.", why: "4 × 3 = 12 newtons. Each kilogram needs 3 N, and there are four of them." },
    { kind: "number", question: "A 1,200 kg car at 20 m/s brakes evenly to a stop in 5 seconds. How large is the braking force?", answer: 4800, unit: "N", hint: "Its momentum is 1,200 × 20. All of it has to go in 5 seconds.", why: "24,000 / 5 = 4,800 N. If it hit a wall and stopped in a tenth of a second, the force would be 50 times as large. That is why cars have soft fronts that crumple, and airbags. They make the stop take longer." },
    { kind: "read", title: "Mass is not weight", body: [
      "In daily life we mix the two up. Weight is a force, the pull of gravity on a thing. Mass is how hard the thing is to get moving.",
      "On the Moon a hammer weighs a sixth of what it does here, because the Moon pulls less. But swing it sideways and it is just as hard to swing, and it hits a nail just as hard. Sideways, gravity neither helps nor hinders you, so there you feel the mass alone. In the sketch only the weight differs. The push is the same.",
      "You could even measure mass without any gravity. Whirl the thing around on a string, always in the same circle and at the same speed. The harder you have to hold on, the more mass it has.",
      "Why? In the lesson on gravity we found the acceleration of a thing on a circle, v²/r. With the same circle and the same speed it is the same for every thing. And the force it takes is F = m a. So when the acceleration is fixed, twice the mass needs twice the pull on the string.",
    ], sketch: {
      kind: "pair", after: 2, names: ["On the Earth", "On the Moon"],
      left: { kind: "free", shows: "A hammer on the Earth. A long arrow down is its weight, and an arrow to the right is the push that swings it", parts: hammer(1.8) },
      right: { kind: "free", shows: "The same hammer on the Moon. Its weight is only a sixth as large, but the push that swings it just as fast is as large as on the Earth", parts: hammer(0.3) },
    } },
    { kind: "read", title: "Two things taken for granted", body: [
      "A few things are being assumed without saying so. Both sound obvious, and both are very nearly true, but only measurement can decide.",
      "First: two equal blocks put together have exactly double the mass. How could it be otherwise? Well, a liter of water and a liter of pure alcohol together make a little less than two liters, because the small molecules slip in between the others. So “together” does not always mean “twice as much”. For mass we have to try it. Push one block, then both at once with the same force, and see if the acceleration is exactly half.",
    ] },
    { kind: "read", title: "Is momentum exactly m v?", body: [
      "The second thing we took for granted: momentum is exactly m v, with the same m however fast the thing goes. It nearly is. But fast particles show that near the speed of light m v is no longer right. The momentum grows without limit while the speed never quite reaches that of light.",
      "How can that be seen? Push a particle with a steady force. By the second law its momentum gains the same amount in every second, for as long as you push. If it were m v, the velocity would do so too, and one day it would pass that of light. But the measured speed only creeps closer and closer to it, like the orange curve in the sketch. The blue dotted line is what m v would give. So up there the momentum must be something else than m v.",
      "The lesson on relativistic energy and momentum comes back to this. For cars, balls and planets you will never notice.",
    ], sketch: {
      kind: "curves", after: 2, x: [0, 4], y: [0, 1.9], names: ["time", "speed"],
      curves: [{ of: "x", to: 1.85, dash: true, tone: "blue", name: "mv" }, { of: "x / sqrt(1 + x^2)", tone: "orange", name: "measured" }], levels: [{ y: 1, label: "speed of light", tone: "gold" }],
      also: [{ text: "with p = m v", at: [2.45, 1.6], tone: "blue", name: "mv" }, { text: "measured", at: [2.9, 0.77], tone: "orange", name: "measured" }],
    } },
    { kind: "ask", question: "In a space station you have two closed boxes that look the same. One is full of lead, the other of foam. Both float. How can you tell which is which without opening them?", answer: 2, options: [
      { text: "You cannot, they both weigh nothing there", why: "A scale would not help. But mass shows itself whenever you try to change a motion." },
      { text: "Let go of them and see which one falls", why: "Neither falls to the floor. The station and everything in it are falling around the Earth together." },
      { text: "Shake them, and the lead is harder to get moving and to stop", why: "Right. Inertia does not depend on gravity. Astronauts measure their own mass on a seat that swings on a spring." },
    ] },
    { kind: "read", title: "Direction matters", body: [
      "Speed says how fast. Velocity says how fast and which way. The second law is about velocity, so a force can change the speed, the direction, or both.",
      "To calculate with directions, split everything into parts. Point one axis across, x, and one up, y. (For all of space add a third, z.)",
      "A velocity has a part vx and a part vy. They say how fast the thing moves across, and how fast up. In a very short time Δt the thing moves vx Δt across and vy Δt up: speed times time, in each direction. These two little moves are the short sides of the right-angled triangle in the sketch, and the real move is its long side. So the plain speed comes from Pythagoras: v = √(vx² + vy²).",
      "A force splits in the same way, into Fx and Fy. Pull a sled on a rope that slants upward, as on the right. The rope draws the sled forward, and it also lifts it a little. One helper pulling straight forward with Fx and another straight up with Fy would do just the same as your one slanted pull F.",
    ], sketch: {
      kind: "pair", after: 3, names: ["A short move", "A slanted pull"],
      left: {
        kind: "free", shows: "A thing moves a little to the right and a little up. The two moves are the short sides of a right-angled triangle, and the real move is its long side", points: { A: [0, 0], B: [2.8, 0], C: [2.8, 2.1] },
        parts: [{ arrow: "A B", tone: "blue", label: "vx Δt", side: "below" }, { arrow: "B C", tone: "gold", label: "vy Δt", side: "right" }, { arrow: "A C", tone: "orange", label: "v Δt", side: "left" }, { angle: "A B C" }, { dot: "A" }],
      },
      right: {
        kind: "free", shows: "A sled on level ground. The pull F of the rope slants up to the right. Fx is its part forward and Fy its part upward", points: { S: [0, 0.85], X: [2, 0.85], Y: [0, 2.35], F: [2, 2.35] },
        parts: [
          { ground: [[-1.4, 0], [2.4, 0]] }, { line: [[-1.3, 0.12], [-0.2, 0.12], [0.1, 0.45]], weight: "thick", smooth: true, name: "sled" }, { line: [[-1.2, 0.2], [0, 0.2], [0, 0.85], [-1.2, 0.85]], closed: true, fill: true, tone: "purple", name: "sled" },
          { line: "X F Y", dash: true, tone: "quiet" }, { arrow: "S X", tone: "blue", label: "Fx", side: "below" }, { arrow: "S Y", tone: "gold", label: "Fy", side: "left" }, { arrow: "S F", tone: "orange", label: "F", side: "above" },
        ],
      },
    } },
    { kind: "read", title: "Each direction for itself", body: [
      "And now comes the heart of the matter: each direction minds its own business.",
      "Fx = m ax, Fy = m ay, Fz = m az",
      "In words: the push across changes only the motion across, and the push up changes only the motion up. One law has become three, one for each direction.",
      "Why should we believe that? Because we see it. In the last lesson one ball was dropped and another was shot off sideways from the same height. They landed together. Follow the dotted lines in the sketch: at every moment the two are equally high. The motion across did nothing to the fall.",
      "One warning. How big the push across is may well depend on where the thing is in the other directions too. The Sun pulls less on a planet that is farther away, and how far away it is depends on both x and y. But once we know how large the push across is at this moment, it changes the motion across and nothing else. We will meet that with the planets.",
    ], sketch: {
      kind: "free", after: 4, shows: "Two balls at five moments with equal times between them. One is dropped and falls straight down. The other is shot off sideways from the same height. A level dotted line joins the two at each moment, down to the ground",
      parts: [
        ...[1, 2, 3, 4].map((i): Part => ({ line: [[-1, -0.25 * i * i], [1.5 * i, -0.25 * i * i]], dash: true, tone: "quiet" })),
        { ground: [[-1.8, -4.2], [7, -4.2]] }, { curve: "-0.25 (x / 1.5)^2", from: 0, to: 6, tone: "blue", name: "shot" }, { line: [[-1, 0], [-1, -4]], tone: "gold", weight: "thin", name: "dropped" },
        ...[0, 1, 2, 3, 4].flatMap((i): Part[] => [{ dot: [-1, -0.25 * i * i], tone: "gold", size: 1.5, name: "dropped" }, { dot: [1.5 * i, -0.25 * i * i], tone: "blue", size: 1.5, name: "shot" }]),
        { text: "dropped", at: [-1.1, 0.6] }, { text: "shot off sideways", at: [2.4, 0.6] },
      ],
    } },
    { kind: "work", title: "Work one through: a push on a slant", body: [
      "A 2 kg puck glides east over smooth ice at 5 m/s. For 2 seconds someone pushes it on a slant. The push has a part of 1 N to the east and a part of 8 N to the north. How fast is the puck afterward?",
      "In the sketch east is to the right and north is up.",
    ], sketch: {
      kind: "pair", after: 2, names: ["The push", "The velocity"],
      left: {
        kind: "free", shows: "The push on the puck, seen from above, with its small part of 1 newton to the right and its large part of 8 newtons up", points: { P: [0, 0], E: [1, 0], N: [0, 8], F: [1, 8] },
        parts: [{ line: "E F N", dash: true, tone: "quiet", name: "push" }, { arrow: "P F", tone: "orange", weight: "thin", name: "push" }, { arrow: "P N", tone: "gold", label: "8 N", side: "left", name: "pushNorth" }, { arrow: "P E", tone: "blue", label: "1 N", side: "below", name: "pushEast" }],
      },
      right: {
        kind: "free", shows: "The velocity of the puck before and after the push", points: { P: [0, 0], E: [6, 0], F: [6, 8] },
        parts: [
          { arrow: [[0, -1.1], [5, -1.1]], dash: true, tone: "blue", label: "before: 5 m/s", side: "below", name: "before" },
          { arrow: "P E", tone: "blue", label: "6 m/s", side: "above", name: "east" }, { arrow: "E F", tone: "gold", label: "8 m/s", side: "right", name: "north" }, { arrow: "P F", tone: "orange", weight: "thick", label: "10 m/s", side: "left", name: "speed" }, { angle: "P E F", name: "speed" },
        ],
      },
    }, lines: [
      { do: "East: ax = 1 / 2 = 0.5 m/s²", why: "Take one direction and forget the other. For the motion to the east only the 1 N counts. a = F / m.", point: ["left.pushEast"] },
      { do: "vx = 5 + 0.5 × 2 = 6 m/s", why: "It had 5 m/s to the east already, and gains 0.5 in each of the 2 seconds.", point: ["left.pushEast", "right.before", "+right.east"] },
      { do: "North: ay = 8 / 2 = 4 m/s²", why: "Now the other direction. Only the 8 N counts here.", point: ["left.pushNorth"] },
      { do: "vy = 0 + 4 × 2 = 8 m/s", why: "At the start it did not move north at all.", point: ["left.pushNorth", "+right.north"] },
      { do: "v = √(6² + 8²) = √100 = 10 m/s", why: "Last of all, put the parts together. They stand at right angles, so we use Pythagoras. The sum 14 would be right only if both pointed the same way.", ask: "Is the puck now going at 6 + 8 = 14 m/s?", point: ["right.east", "right.north", "+right.speed"] },
    ], end: "We did two separate problems, each along a straight line, and joined the answers only at the end. That is how every problem with directions is done." },
    { kind: "number", question: "A puck slides east over smooth ice at 4 m/s. A stick gives it a push to the north until it also has 3 m/s northward. What is its speed now?", answer: 5, unit: "m/s", hint: "The push was to the north, so the eastward 4 m/s is untouched. The two parts are at right angles.", why: "√(4² + 3²) = √25 = 5 m/s, in a direction between east and north." },
    { kind: "ask", question: "A satellite circles the Earth at a perfectly steady speed. Is there an overall force on it?", answer: 0, options: [
      { text: "Yes, because its direction keeps changing", why: "Right. The Earth's pull is always across its motion, so it turns the velocity without changing the speed. With no force it would fly off in a straight line." },
      { text: "No, because its speed is steady", why: "Steady speed is not steady velocity. With no overall force the path would be straight." },
      { text: "No, because gravity is balanced by an outward force", why: "If something canceled gravity, the total would be zero and the satellite would go straight on. The only force on it is the pull of the Earth, and that pull is not balanced." },
    ] },
    { kind: "read", title: "A law with a gap in it", body: [
      "Try to use F = m a on a falling plum. You get stuck at once: what is F? The law says what a force does, but not how big any force is.",
      "Is F then only another name for m a? It would be, if we stopped here. But the law tells us what to ask. If a thing's motion changes, something must be doing that, and we can search for a rule that says how strongly. How hard does a spring pull when it is stretched so far? How hard does the Sun pull from so far away?",
      "For each kind of force we need such a rule, found by experiment. Once we have it, we can go the other way: work out the force first, and say how a thing will move that nobody has watched yet.",
      "Newton filled in two pieces himself. One is his law of gravity. The other is true of all forces: they come in pairs. When one thing pushes a second, the second pushes the first just as hard, the other way. That is his third law, and the next lesson grows out of it.",
    ] },
    { kind: "work", title: "Gravity near the ground", body: [
      "Gravity near the ground is the simplest. Let us fill the gap with it, and see how a thing must fall.",
    ], sketch: {
      kind: "pair", after: 1, names: ["1 kg", "5 kg"],
      left: { kind: "free", shows: "A ball of 1 kilogram that falls. The pull on it is 9.8 newtons", parts: falling(1) },
      right: { kind: "free", shows: "A ball of 5 kilograms that falls. The pull on it is 49 newtons, five times as large. The dotted arrow of the acceleration is as long as that of the light ball", parts: falling(5) },
    }, lines: [
      { do: "F = m g, downward, with g = 9.8 m/s²", why: "The pull on a mass m is G M m / R². G is the fixed number of gravity, M the mass of the Earth and R its radius. Down here everything is about one radius from the center. So G M / R² is the same number for every thing, and that is g.", point: ["left.pull", "right.pull"] },
      { do: "m g = m a", why: "Put it into the law. On the left stands how hard gravity pulls. On the right stands what this pull does to the thing." },
      { do: "a = g", why: "The mass is on both sides and cancels. On the left it says how hard the thing is pulled, on the right how hard it is to move. It is the same number, so its size does not matter.", ask: "What happens to m if we divide both sides by it?", point: ["+left.a", "+right.a"] },
      { do: "1 kg: 9.8 / 1 = 9.8. And 5 kg: 49 / 5 = 9.8", why: "Try it with F / m. The heavier one is pulled 5 times as hard, but the pull has 5 times as much to move.", point: ["left.pull", "right.pull", "left.ball", "right.ball", "left.a", "right.a"] },
    ], end: "Everything falls with the same acceleration, as long as air does not matter." },
    { kind: "ask", question: "The Earth pulls ten times as hard on a 10 kg rock as on a 1 kg rock. Why doesn't the heavy one fall ten times as fast, if air does not matter?", answer: 1, options: [
      { text: "Gravity really pulls the same on both", why: "Hold them and you feel the difference. The pull on the heavy one is ten times as large." },
      { text: "It is also ten times as hard to speed up", why: "Right. Ten times the force on ten times the mass gives the same acceleration." },
      { text: "It does fall ten times as fast, but over short drops you cannot see it", why: "You could see that easily. From 5 m, one would land in 1 second and the other in about a third of a second." },
    ] },
    { kind: "work", title: "A throw, one direction at a time", body: [
      "Now use the parts across and up, also called components, for a thrown ball. We count y upward, and there is no air. The ball leaves your hand with vx = 10 m/s and vy = 19.6 m/s. What happens then? In the sketch vx is blue and vy is gold.",
    ], sketch: {
      kind: "free", shows: "The path of a thrown ball, up to the right and down again, with the level and the upright part of its velocity at the start and after 1, 2 and 4 seconds",
      points: { h: [0, 0], p1: [10, 14.7], p2: [20, 19.6], p4: [40, 0] },
      parts: [
        { line: [[-1, 0], [46, 0]], dash: true, tone: "quiet", weight: "thin", name: "level" }, { text: "height of your hand", at: [21, -2.4], name: "level" }, { curve: "1.96 x - 0.049 x^2", from: 0, to: 40, tone: "quiet", weight: "thin", name: "path" },
        { arrow: ["h", [5, 0]], tone: "blue", label: "vx", side: "below", name: "across" }, { arrow: ["h", [0, 9.8]], tone: "gold", label: "vy", side: "left", name: "start" }, { dot: "h", size: 1.6, name: "path" },
        { arrow: ["p1", [15, 14.7]], tone: "blue", name: "across, one" }, { arrow: ["p1", [10, 19.6]], tone: "gold", name: "one" }, { dot: "p1", size: 1.6, label: "1 s", side: "left", name: "one" },
        { arrow: ["p2", [25, 19.6]], tone: "blue", name: "across, two" }, { dot: "p2", size: 1.6, label: "2 s", side: "below", name: "two" },
        { arrow: ["p4", [45, 0]], tone: "blue", name: "across, four" }, { arrow: ["p4", [40, -9.8]], tone: "gold", name: "four" }, { dot: "p4", size: 1.6, label: "4 s", side: "left", name: "four" },
      ],
    }, lines: [
      { do: "Fx = 0, so ax = 0", why: "Nothing pushes sideways. Your hand did, but only as long as it touched the ball." },
      { do: "vx never changes", why: "The acceleration says how the velocity changes. If it is zero, vx stays at 10 m/s from the first moment to the last.", point: ["across"] },
      { do: "Fy = −m g, so ay = −g", why: "Gravity pulls down, and we count up as plus. That is why there is a minus sign. The mass cancels as before." },
      { do: "vy loses 9.8 m/s every second", why: "This is what ay = −9.8 m/s² means.", point: ["start"] },
      { do: "After 1 s: vx = 10 and vy = 9.8 m/s", why: "19.6 − 9.8 = 9.8. It still rises, half as fast as at the start.", point: ["start", "+one"] },
      { do: "After 2 s: vx = 10 and vy = 0", why: "This is the top. For an instant it goes neither up nor down, but it still goes across.", ask: "When does the ball stop rising?", point: ["+two"] },
      { do: "After 4 s: vx = 10 and vy = −19.6 m/s", why: "Two seconds more, and it has lost another 19.6. The minus means that it now moves down. It has come down for as long as it went up. So it is back at the height of your hand, and as fast as at the start.", point: ["start", "level", "+four"] },
    ], end: "That is the whole theory of throwing. How high and how far the ball goes follows from these two velocities." },
    { kind: "try", title: "Across and up, separately", body: ["This ball flies without air. The distance is the motion across, the height the motion up. Before you run it: what force pushes the ball forward while it is in the air?"],
      demo: { module: "projectile", params: { angle: 45, speed: 30, airDensity: 0 }, sliders: ["angle", "speed", "mass"] },
      saw: "No force pushes it forward. The distance grows evenly, about 21 m every second, because nothing changes the motion across. The height rises ever more slowly, stops and falls. At the top the speed is 21.2 m/s, not zero. Changing the mass changes nothing." },
    { kind: "work", title: "Going deeper: where the 21.2 comes from", body: [
      "The ball left at 30 m/s, at 45° to the ground. At the top it had 21.2 m/s left. Why just that? The sketch shows its velocity at the start, and the two parts of it.",
    ], sketch: {
      kind: "arrows", after: 1, arrows: [{ label: "30 m/s", name: "start", size: 30, angle: 45 }], split: { of: "start", labels: ["vx", "vy"] }, between: [{ of: ["", "start"], label: "45°" }],
    }, lines: [
      { do: "At the start vx and vy are equal", why: "45° is halfway between level and straight up. So the ball goes up as fast as it goes across.", point: ["along", "across", "angle"] },
      { do: "vx² + vx² = 30² = 900", why: "Pythagoras, with 30 as the long side. For vy we wrote vx, since they are equal.", point: ["start", "along", "across"] },
      { do: "vx = √450 = 21.2 m/s", why: "Twice vx² is 900, so vx² is 450. This is the 21 m that the distance grows every second." },
      { do: "At the top: vy = 0, vx = 21.2 m/s", why: "The part up has been used up by gravity. The part across is untouched, and it is all the speed that is left.", ask: "Which of the two parts is still there at the top?", point: ["along"] },
      { do: "Time to the top: 21.2 / 9.8 = 2.16 s", why: "Gravity takes 9.8 m/s from vy in every second." },
      { do: "Distance: 21.2 × 4.33 = 92 m", why: "Coming down takes as long as going up, so the ball is in the air for 4.33 seconds. All that time it goes 21.2 m/s across." },
    ], end: "Compare that with the distance in the experiment. Two lines of the law, one for each direction, tell you where the ball will land." },
    { kind: "read", title: "Forces that add up to nothing", body: [
      "A book lies on a table. Gravity pulls it down, yet it does not move. Is the law wrong? No. The F in the law is the total of all the forces on the thing. The table is pressed down very slightly, and pushes back up with exactly the book's weight. Down and up add to zero, so there is no acceleration.",
      "How does the table know how hard to push? Think of lying down on a mattress. You sink in, and the deeper you sink, the harder it pushes back. As soon as it pushes as hard as you weigh, you stop sinking. In the sketch the weight is the same on both sides. Only the push has grown.",
      "A table is a very stiff mattress. The book sinks in by far less than you can see, until the two forces are equal.",
    ], sketch: {
      kind: "pair", after: 2, names: ["Still sinking", "At rest"],
      left: {
        kind: "free", shows: "Someone lies on a mattress and has sunk in a little. The push of the mattress is smaller than the weight",
        parts: [
          { line: [[-2, 0], [-1.35, 0], [-1.15, -0.25], [1.15, -0.25], [1.35, 0], [2, 0], [2, -2.3], [-2, -2.3]], closed: true, fill: true, tone: "green", name: "mattress" }, { thing: "person", at: [1, 0.07], size: 1.05, turn: 90, name: "you" },
          { arrow: [[-0.25, 0.07], [-0.25, -1.73]], tone: "blue", label: "weight", side: "left", name: "weight" }, { arrow: [[0.25, -0.25], [0.25, 0.45]], tone: "orange", label: "push", side: "above", name: "push" },
        ],
      },
      right: {
        kind: "free", shows: "The same person has sunk in deeper. The push of the mattress is now as large as the weight",
        parts: [
          { line: [[-2, 0], [-1.45, 0], [-1.15, -0.65], [1.15, -0.65], [1.45, 0], [2, 0], [2, -2.3], [-2, -2.3]], closed: true, fill: true, tone: "green", name: "mattress" }, { thing: "person", at: [1, -0.33], size: 1.05, turn: 90, name: "you" },
          { arrow: [[-0.25, -0.33], [-0.25, -2.13]], tone: "blue", label: "weight", side: "left", name: "weight" }, { arrow: [[0.25, -0.65], [0.25, 1.15]], tone: "orange", label: "push", side: "above", name: "push" },
        ],
      },
    } },
    { kind: "read", title: "Steady motion is like rest", body: [
      "The same goes for a car on a straight road at a steady 100 km/h. What pushes it forward? The engine turns the wheels, they push back on the road, and the road pushes the car forward. You walk in the same way: your foot pushes the ground backward, and the ground pushes you forward. On ice the ground cannot do that, and your foot slips.",
      "The air and the squashing of the tires hold it back just as hard, and the two cancel. (A tire is pressed flat where it touches the road. As it turns, new rubber must be squashed all the time, and that takes a push.)",
      "But if nothing is left over, why does the car go on? Because it is already moving. While it was getting faster, the push forward was the larger one, as at the top of the sketch. The faster it went, the harder the air held it back, until the two were equal. From then on its speed, the dotted arrow, has not changed.",
      "Steady motion and rest are the same case: total force zero.",
    ], sketch: {
      kind: "pair", after: 3, stacked: true, names: ["Getting faster", "Steady 100 km/h"],
      left: {
        kind: "free", shows: "A car that drives to the right, still slowly. The road pushes it forward harder than air and tires hold it back",
        parts: [{ ground: [[-3.6, 0], [3.6, 0]] }, { thing: "car", at: [0, 0], size: 1.05, name: "car" }, { arrow: [[1.05, 0.5], [3.05, 0.5]], tone: "orange", label: "road", side: "above", name: "road" }, { arrow: [[-1.05, 0.5], [-1.75, 0.5]], tone: "blue", label: "air, tires", side: "above", name: "air" }, { arrow: [[-0.4, 1.45], [0.4, 1.45]], dash: true, weight: "thin", label: "speed", side: "above", name: "speed" }],
      },
      right: {
        kind: "free", shows: "The same car at a steady speed. The push of the road and the push of air and tires are equally large and opposite",
        parts: [{ ground: [[-3.6, 0], [3.6, 0]] }, { thing: "car", at: [0, 0], size: 1.05, name: "car" }, { arrow: [[1.05, 0.5], [3.05, 0.5]], tone: "orange", label: "road", side: "above", name: "road" }, { arrow: [[-1.05, 0.5], [-3.05, 0.5]], tone: "blue", label: "air, tires", side: "above", name: "air" }, { arrow: [[-1.2, 1.45], [1.2, 1.45]], dash: true, weight: "thin", label: "speed", side: "above", name: "speed" }],
      },
    } },
    { kind: "ask", question: "You ride up in an elevator at a steady speed. How does the floor's push on you compare with your weight?", answer: 2, options: [
      { text: "It is larger, since you are going up", why: "That is so only for a moment, while the elevator gets going. A larger push would keep speeding you up." },
      { text: "It is smaller, since the elevator carries you", why: "The elevator carries you by means of the floor. With a smaller push you would be losing upward speed, as you do when it slows down near the top." },
      { text: "It is exactly equal", why: "Right. Steady velocity means no acceleration, so the total force is zero, whichever way you are moving." },
    ] },
    { kind: "work", title: "Work one through: the elevator sets off", body: [
      "Now the same elevator starts upward and gains speed at 2 m/s². Your mass is 60 kg. How hard does the floor push on you?",
    ], sketch: {
      kind: "forces", after: 1, on: "person", place: "elevator", moves: { label: "a", angle: 90 }, sum: "total\n120 N",
      forces: [{ label: "588 N", name: "weight", size: 588, angle: -90 }, { label: "", name: "floor", size: 708, angle: 90, tone: "purple" }], also: [{ text: "P = 708 N", at: [2.15, 2.55], tone: "purple", name: "floor" }],
    }, lines: [
      { do: "Gravity: m g = 60 × 9.8 = 588 N, down", why: "First, list every force on you, and only on you. Gravity pulls down.", point: ["weight"] },
      { do: "The floor: P, up", why: "The floor pushes up with some force P. That is what we want. We draw its arrow when we know its length. Nothing else touches you, so the list is complete.", point: ["thing"] },
      { do: "Up is plus: total force = P − 588", why: "Second, choose which way counts as plus. You speed up upward, so take up as plus. The push of the floor points up. Gravity points down, so it is taken away.", point: ["moves"] },
      { do: "m a = 60 × 2 = 120 N", why: "Third, put the total into the law. The total must equal m a, and this is how large m a is.", point: ["+sum"] },
      { do: "P − 588 = 120, so P = 708 N", why: "Add 588 on both sides.", ask: "Must P be larger or smaller than 588?", point: ["weight", "+floor", "sum"] },
    ], end: "That is why you feel heavy when an elevator sets off. A scale under your feet would show 708 / 9.8 = 72 kg, for it feels only how hard it is pressed. Gravity has not changed. The floor must hold you up and speed you up as well. List the forces, choose a plus direction, set the total equal to m a: these three steps solve nearly every problem of this kind." },
    { kind: "number", question: "You push a 10 kg box across the floor with 50 N. Friction holds it back with 20 N. What is its acceleration?", answer: 3, unit: "m/s²", hint: "The F in the law is the total force. Your push and the friction point opposite ways.", why: "The total is 50 − 20 = 30 N, and 30 / 10 = 3 m/s². If you got 5, you used your push alone. That would be right only with no friction." },
    { kind: "read", title: "A force that keeps changing", body: [
      "So far each force stayed the same. A spring is more interesting. Stretch it a little and it pulls back a little. Stretch it twice as far and it pulls back twice as hard. Squeeze it and it pushes. For small stretches the rule is:",
      "F = −k x",
      "Here x is how far the end is from its resting place, and k says how stiff the spring is: how many newtons it takes for each meter. With k = 20 N/m, a stretch of 1 m takes 20 N, and a stretch of 0.1 m takes 2 N.",
      "The minus sign says that the force always points back toward rest. Count to the right as plus. Pull the end to the right, and x is above zero. Then F is below zero, so it points to the left, as at the top of the sketch. Squeeze the spring instead, and x is below zero. Two minus signs make a plus, and F points to the right. So one short formula holds for pulling and for squeezing.",
    ], sketch: { kind: "spring", after: 4, shifts: [1, -1], labels: { rest: "rest" } } },
    { kind: "work", title: "The spring in the law", body: [
      "Fasten a block of mass m to the spring, on a floor without friction. The force of the spring is the only one along the floor. Put it in the law and see what we get. The sketch shows the block at three places on its way in, and its acceleration there.",
    ], sketch: {
      kind: "free", after: 1, shows: "A block on a spring at three places: 0.8 meters to the right of rest, then 0.4 meters, then at rest. The arrow of its acceleration points to the left. It is half as long at the second place, and at the third there is none",
      parts: [
        { line: [[0, 0.75], [0, -5.2]], dash: true, tone: "quiet", label: "rest", side: "above", name: "rest" }, ...onSpring(2, 0, "far"), ...onSpring(1, -2.4, "near"), ...onSpring(0, -4.8, "home"),
        ...([[2, 0, "0.8 m", "16 m/s²", "far"], [1, -2.4, "0.4 m", "8 m/s²", "near"]] as const).flatMap(([x, y, way, gain, name]): Part[] => [
          { line: [[0, y - 0.62], [x, y - 0.62]], tone: "gold", weight: "thick", label: way, side: "below", name }, { arrow: [[x, y + 0.72], [x * 0.15, y + 0.72]], tone: "orange", name: `${name}Pull` }, { text: gain, at: [x + 1, y + 0.74], tone: "orange", name: `${name}Pull` },
        ]),
      ],
    }, lines: [
      { do: "m a = −k x", why: "On the left is what the law says about the total force. On the right is the rule for this force." },
      { do: "a = −(k / m) x", why: "Divide both sides by m. Now the acceleration stands alone." },
      { do: "At x = 0.8 m: a = −20 × 0.8 = −16 m/s²", why: "Take a block of 1 kg and k = 20 N/m, so k / m is 20. Pull it out by 0.8 m and let go. At this moment it gains speed to the left at the rate of 16 m/s in every second.", point: ["far", "+farPull"] },
      { do: "At x = 0.4 m: a = −8 m/s²", why: "The spring is stretched half as far, so it pulls half as hard.", ask: "A moment later the block has moved in to 0.4 m. What is its acceleration there?", point: ["near", "+nearPull"] },
      { do: "At x = 0: a = 0", why: "Here the spring does not pull at all. But the block is fast by now, and it runs on through.", point: ["home", "rest"] },
    ], end: "In words: the acceleration at every moment depends on where the block is at that moment. But where it is depends on the acceleration it has had. The two chase each other. The rule s = ½ a t² is of no use here, because it needs an acceleration that stays the same. How can we ever find the motion?" },
    { kind: "try", title: "Watch it first", body: ["Here is the real thing. Run it, then compare a heavy block with a light one, and a soft spring with a stiff one."],
      demo: { module: "oscillator", params: { springConstant: 20, mass: 1, damping: 0, displacement: 0.8 }, sliders: ["mass", "springConstant"] },
      saw: "The block is fastest in the middle, where the force is zero, and it stops for an instant at the ends, where the force is largest. That sounds the wrong way around, but force does not go with speed. It goes with the change of speed. All the way in, the spring speeds the block up. Past the middle it holds it back. More mass makes it swing more slowly, because the same force changes its motion less. A stiffer spring speeds it up." },
    { kind: "read", title: "The law as a recipe", body: [
      "Read the law once more, as an instruction. The acceleration tells you how the velocity will change in the next moment. The velocity tells you how the position will change. So if we know where the block is now and how fast it moves now, we can work out both a moment later. Then we are in the same situation again, and can go on, around and around.",
      "Call the small step of time Δt. Then:",
      "new position = old position + velocity × Δt",
      "new velocity = old velocity + acceleration × Δt",
      "And the force rule gives the acceleration at each new position. That is all.",
      "Each line is only nearly right, because the velocity and the acceleration change a little during the step, and we use one value for all of it. But the shorter the step, the less they can change. You know this from the strips under the speed curve in the last lesson.",
    ], sketch: { kind: "chain", after: 1, cycle: true, steps: ["position", "acceleration", "velocity"], because: ["force rule", "× Δt", "× Δt"] } },
    { kind: "work", title: "Once around the recipe", body: [
      "Take a block on a spring with k / m = 2, so its rule is a = −2 x. Right now it is at 2 m and moves outward at 3 m/s. Where is it 0.1 seconds later, and how fast?",
    ], lines: [
      { do: "3 × 0.1 = 0.3 m", why: "Velocity times the short time: this is how far it gets in the step." },
      { do: "New position: 2 + 0.3 = 2.3 m", why: "The old place plus the change." },
      { do: "a = −2 × 2 = −4 m/s²", why: "The rule for the force tells us the acceleration at the place where it was." },
      { do: "−4 × 0.1 = −0.4 m/s", why: "Acceleration times the short time: this is how much the velocity changes." },
      { do: "New velocity: 3 − 0.4 = 2.6 m/s", why: "The old velocity plus the change. The spring holds the block back, so it is a little slower." },
      { do: "New acceleration: −2 × 2.3 = −4.6 m/s²", why: "At the new place the spring pulls harder. Now we know everything about the new moment, and can begin again.", ask: "What do we need before we can take the next step?" },
    ], end: "Old value plus change, once for the position and once for the velocity. Then again, and again." },
    { kind: "ask", question: "A block is at 1.00 m, moving at 2 m/s. Roughly where is it 0.1 seconds later?", answer: 0, options: [
      { text: "1.20 m", why: "Right. 2 m/s for 0.1 s adds 0.2 m." },
      { text: "3.00 m", why: "It would take a full second to go 2 m." },
      { text: "1.02 m", why: "That would be only 0.01 seconds of motion." },
    ] },
    { kind: "read", title: "All that counts is now", body: [
      "The past does not matter. Position and velocity now, together with the law of force, fix everything that comes.",
      "We need both of them. A photo of the swinging block shows where it is. But from the photo you cannot tell if it is on its way out or on its way back, and these two go on in different ways. In the sketch the block is twice at the same place, and only the arrow of the velocity tells the two apart. Position and velocity together are enough. How the block came to be there, and who let it go, makes no difference.",
      "Stop for a moment at how much that says. Before Newton, people could describe how a weight bobs on a spring or where a planet goes. Nobody could start from the forces and work out that they must move just so. One short recipe now does it for both.",
    ], sketch: {
      kind: "free", after: 2, shows: "The same block on a stretched spring, drawn twice, at the same place to the right of rest. Above, on its way out, its velocity points to the right. Below, on its way back, it points to the left",
      parts: [
        { line: [[0, 0.95], [0, -3.2]], dash: true, tone: "quiet", label: "rest", side: "above", name: "rest" }, ...onSpring(1.5, 0, "out"), ...onSpring(1.5, -2.7, "back"),
        { arrow: [[1.9, 0.78], [3.3, 0.78]], tone: "orange", label: "v", side: "above", name: "out" }, { arrow: [[1.9, -1.92], [0.5, -1.92]], tone: "orange", label: "v", side: "above", name: "back" },
        { text: "on its way out", at: [4.2, 0], name: "out" }, { text: "on its way back", at: [4.2, -2.7], name: "back" },
      ],
    } },
    { kind: "read", title: "Do it by hand", body: [
      "Now we do it with real numbers. Take a block and spring with k / m = 4, so a = −4 x. (A block of 1 kg on a spring of 4 N/m is one like that.) Pull it out to x = 0.5 m and let go. Use steps of 0.1 second. Where is it after 0.1, 0.2 and 0.3 seconds?",
      "One small improvement first. The velocity changes during a step, so which value should we use to move the block?",
      "Remember the strips under the falling stone's speed curve in the last lesson. The speed at the start of each strip was always too small. The speed in the middle of the step is fairer. It is too large for one half of the step and too small for the other, and the two errors nearly cancel. In the sketch the blue line is the speed in the middle, and the gold one is how the speed really grows during the step.",
    ], sketch: {
      kind: "free", after: 3, shows: "Speed against time during one step. The true speed rises on a slanted line. A level line is drawn at its value in the middle. In the first half the level line lies above the true speed, in the second half below it, by equal triangles",
      parts: [
        { arrow: [[-0.35, 0], [4, 0]], tone: "quiet", weight: "thin", label: "time", side: "below", name: "axes" }, { arrow: [[-0.35, 0], [-0.35, 3.3]], tone: "quiet", weight: "thin", label: "speed", side: "above", name: "axes" },
        { line: [[0, 0.7], [0, 1.8], [1.5, 1.8]], closed: true, fill: true, tone: "orange", weight: "none", name: "more" }, { line: [[1.5, 1.8], [3, 1.8], [3, 2.9]], closed: true, fill: true, tone: "purple", weight: "none", name: "less" },
        { line: [[0, 0], [0, 1.8]], dash: true, tone: "quiet" }, { line: [[3, 0], [3, 2.9]], dash: true, tone: "quiet" }, { line: [[0, 0.7], [3, 2.9]], tone: "gold", name: "true" }, { line: [[0, 1.8], [3, 1.8]], tone: "blue", weight: "thick", name: "middle" }, { dot: [1.5, 1.8], name: "middle" },
        { text: "too large", at: [0.72, 2.12], tone: "orange", name: "more" }, { text: "too small", at: [2.3, 1.45], tone: "purple", name: "less" }, { text: "one step", at: [1.5, 0.32], name: "axes" },
      ],
    } },
    { kind: "read", title: "Two rows of times", body: [
      "So we keep positions at 0, 0.1, 0.2 and so on, and velocities at 0.05, 0.15, 0.25, halfway between.",
      "See how that works out. To move the block from its place at 0.1 seconds to its place at 0.2, we use the velocity at 0.15. That is the middle of this step.",
      "To get the velocity at 0.15 from the one at 0.05, we need an acceleration for this stretch of time. The middle of it is 0.1 seconds, and that is just where we know the position. So we know the acceleration there too.",
      "The two take turns like your feet when you walk. Each steps past the other, and each time the one that stands still is halfway, as in the sketch.",
      "Only the very first velocity needs half a step, the short bow on the left. We know the velocity at 0, where the block is still at rest, and we want it at 0.05.",
    ], sketch: {
      kind: "free", after: 4, shows: "Two rows of dots along a line of time. The positions stand at 0, 0.1, 0.2 and 0.3 seconds, the velocities halfway between them, at 0.05, 0.15 and 0.25. Bows lead from each dot to the next one in its row, past the dot of the other row",
      parts: [
        ...[0, 1, 2, 3].flatMap((i): Part[] => [{ line: [[2 * i, 0], [2 * i, 1.7]], tone: "quiet", dash: true, weight: "thin" }, { dot: [2 * i, 1.7], tone: "blue", size: 1.8, name: "positions" }, { text: ["0", "0.1 s", "0.2 s", "0.3 s"][i], at: [2 * i, -0.42], name: "positions" }]),
        ...[0, 1, 2].flatMap((i): Part[] => [{ arc: [2 * i + 1, 1.7], r: 0.82, from: 160, to: 20, tip: true, tone: "blue", name: "positions" }, { line: [[2 * i + 1, 0], [2 * i + 1, -1.7]], tone: "quiet", dash: true, weight: "thin" }, { dot: [2 * i + 1, -1.7], tone: "orange", size: 1.8, name: "velocities" }, { text: ["0.05", "0.15", "0.25"][i], at: [2 * i + 1, 0.42], tone: "orange", name: "velocities" }]),
        ...[2, 4].map((x): Part => ({ arc: [x, -1.7], r: 0.82, from: 200, to: 340, tip: true, tone: "orange", name: "velocities" })), { arc: [0.45, -1.7], r: 0.4, from: 180, to: 335, tip: true, tone: "orange", name: "velocities" },
        { arrow: [[-0.6, 0], [6.9, 0]], weight: "thin", tone: "quiet" }, { text: "positions", at: [3, 3.05], tone: "blue", name: "positions" }, { text: "velocities", at: [3, -3.05], tone: "orange", name: "velocities" },
      ],
    } },
    { kind: "work", title: "The first two steps", body: [
      "The rule is a = −4 x. At 0 seconds the block is at 0.5 m, at rest.",
      "The sketch is our worksheet. Every line fills in one number.",
    ], sketch: {
      kind: "free", after: 2, shows: "A worksheet with time running to the right from 0 to 0.25 seconds. The top row holds the positions at 0, 0.1 and 0.2, the middle row the accelerations at the same times, and the bottom row the velocities at 0.05, 0.15 and 0.25",
      parts: [
        ...[0, 1, 2].flatMap((i): Part[] => [
          { line: [[2 * i, 3.3], [2 * i, 2.95]], dash: true, weight: "thin", tone: "quiet" }, { line: [[2 * i, 2.25], [2 * i, 1.65]], dash: true, weight: "thin", tone: "quiet" }, { line: [[2 * i + 1, 3.3], [2 * i + 1, 0.4]], dash: true, weight: "thin", tone: "quiet" },
          { text: ["0 s", "0.1", "0.2"][i], at: [2 * i, 3.75], small: true, name: "time" }, { text: ["0.05", "0.15", "0.25"][i], at: [2 * i + 1, 3.75], small: true, name: "time" },
          { text: ["0.5", "0.490", "0.4604"][i], at: [2 * i, 2.6], tone: "blue", name: `x${i}` }, { text: ["−2", "−1.96", "−1.842"][i], at: [2 * i, 1.3], tone: "purple", name: `a${i}` }, { text: ["−0.1", "−0.296", "−0.480"][i], at: [2 * i + 1, 0], tone: "orange", name: `v${i}` },
        ]),
        { text: "t", at: [-1.1, 3.75], name: "time" }, { text: "x", at: [-1.1, 2.6], tone: "blue", name: "rows" }, { text: "a", at: [-1.1, 1.3], tone: "purple", name: "rows" }, { text: "v", at: [-1.1, 0], tone: "orange", name: "rows" }, { line: [[-1.4, 3.3], [5.6, 3.3]], tone: "quiet", weight: "thin", name: "time" },
      ],
    }, lines: [
      { do: "At 0 s: a = −4 × 0.5 = −2 m/s²", why: "Start: x = 0.5. The spring pulls it back, so the sign is minus.", point: ["x0", "+a0"] },
      { do: "At 0.05 s: v = 0 − 2 × 0.05 = −0.1 m/s", why: "This is the half step. The block was at rest, and gained speed for 0.05 seconds.", point: ["a0", "+v0"] },
      { do: "At 0.1 s: x = 0.5 − 0.1 × 0.1 = 0.490 m", why: "The first 0.1 is the velocity in the middle of this step. The second 0.1 is the length of the step in seconds.", point: ["x0", "v0", "+x1"] },
      { do: "There a = −4 × 0.490 = −1.96 m/s²", why: "A little less than before, since the block is a little nearer to its resting place.", point: ["x1", "+a1"] },
      { do: "At 0.15 s: v = −0.1 − 1.96 × 0.1 = −0.296 m/s", why: "The velocity goes from its value at 0.05 to the one at 0.15. That is a whole step of 0.1 seconds.", ask: "From now on the velocity takes whole steps. Which velocity is the old one?", point: ["v0", "a1", "+v1"] },
      { do: "At 0.2 s: x = 0.490 − 0.296 × 0.1 = 0.4604 m", why: "The old position is the one at 0.1 seconds.", point: ["x1", "v1", "+x2"] },
      { do: "There a = −4 × 0.4604 = −1.842 m/s²", why: "The rule for the force once more, at the new place.", point: ["x2", "+a2"] },
      { do: "At 0.25 s: v = −0.296 − 0.1842 = −0.480 m/s", why: "1.842 × 0.1 is 0.1842. This is the next velocity, and with it we can go on.", point: ["v1", "a2", "+v2"] },
    ], end: "Always the same three moves: the new place, the acceleration there, the new velocity." },
    { kind: "number", question: "Take the next step. Where is the block at 0.3 seconds?", answer: 0.412, unit: "m", hint: "Old position 0.4604 m, velocity −0.480 m/s, for 0.1 s.", why: "0.4604 − 0.0480 = 0.4124 m. You have just predicted the motion of a real spring with nothing but arithmetic. The exact answer is 0.4127 m." },
    { kind: "try", title: "How small must a step be?", body: ["Here the same block is worked out for you, over many steps, in two ways: with the velocity from the start of each step, and with the velocity from the middle. More steps in each second mean smaller steps. Go from 10 steps to 20, and read off how far each way is off after 1 second."],
      demo: { plot: "smallsteps" },
      saw: "At 0.1 s per step the plain way goes badly wrong, with swings that keep growing though nothing feeds them. With velocities from the middle of the step you can hardly tell the result from the exact curve. Smaller steps improve both, but cost more work. The middle way repays it better. After 1 second it is off by 1.5 mm with steps of 0.1 s, and by only 0.4 mm with steps of 0.05 s. Half the step gives a quarter of the error." },
    { kind: "read", title: "Why the plain way swings too wide", body: [
      "Where do the growing swings come from? Watch the block on its way out from the middle. The spring slows it down all the time. So during each step it is fastest at the start. The plain way takes just this speed for the whole step, and so the block gets a little too far out. In the sketch each bar is one step, as tall as the speed at its start. The orange pieces are too much.",
      "Out there the spring is stretched too much and pulls too hard. On the way back in, the block is slowest at the start of each step. So the plain way brings it in too slowly, and the pull has more time to speed it up. It passes the middle too fast, and the next swing is wider still.",
      "Each step adds only a small error, but all of them push the same way.",
    ], sketch: {
      kind: "free", after: 1, shows: "Speed against time on the way out. The true speed is a curve that falls to zero. Four bars stand under and over it, each as tall as the curve at the bar's left edge, so that a piece of every bar sticks out above the curve",
      parts: [
        ...[0, 1, 2, 3].flatMap((i): Part[] => {
          const speed = (t: number) => 2.6 * Math.cos((Math.PI / 8) * t), top = speed(i);
          return [box(i, 0, 1, top, "blue", "bars"), { line: [[i, top], [i + 1, top], ...[1, 0.8, 0.6, 0.4, 0.2].map((t): [number, number] => [i + t, speed(i + t)])], closed: true, fill: true, tone: "orange", weight: "thin", name: "more" }];
        }),
        { curve: "2.6 cos(pi x / 8)", from: 0, to: 4, tone: "ink", name: "speed" }, { arrow: [[-0.15, 0], [4.7, 0]], tone: "quiet", weight: "thin", label: "time", side: "below", name: "axes" }, { arrow: [[-0.15, 0], [-0.15, 3.2]], tone: "quiet", weight: "thin", label: "speed", side: "above", name: "axes" },
        { text: "too much", at: [3.05, 2.45], tone: "orange", name: "more" },
      ],
    } },
    { kind: "work", title: "Going deeper: half the step, a quarter of the error", body: [
      "Smaller steps make both ways better. But why does the plain way gain so little by it, and the middle way so much? First the plain way, then the middle way with the sketch. There the blue curve is the speed during one step, and the gold line touches it in the middle.",
    ], sketch: {
      kind: "pair", after: 1, names: ["One step", "Half the step"], rough: "The bend of the curve is drawn much too strong.",
      left: {
        kind: "free", shows: "Speed against time during one step. A straight line touches the bent curve in the middle of the step. Between the two lies a thin sliver, widest at both ends of the step",
        parts: [
          { arrow: [[-1.3, -0.5], [1.5, -0.5]], tone: "quiet", weight: "thin", label: "time", side: "below", name: "axes" }, { arrow: [[-1.3, -0.5], [-1.3, 2.9]], tone: "quiet", weight: "thin", label: "speed", side: "above", name: "axes" },
          { line: [[-1, 0.4], [1, 2.8], ...[1, 0.75, 0.5, 0.25, 0, -0.25, -0.5, -0.75, -1].map((x): [number, number] => [x, 1.6 + 1.2 * x - 0.6 * x * x])], closed: true, fill: true, tone: "orange", weight: "thin", name: "sliver" },
          { line: [[-1, -0.5], [-1, -0.2]], dash: true, tone: "quiet" }, { line: [[1, -0.5], [1, 2.2]], dash: true, tone: "quiet" }, { line: [[-1, 0.4], [1, 2.8]], tone: "gold", weight: "thin", name: "straight" }, { curve: "1.6 + 1.2 x - 0.6 x^2", from: -1, to: 1, tone: "blue", weight: "thin", name: "curve" }, { dot: [0, 1.6], name: "curve" },
        ],
      },
      right: {
        kind: "free", shows: "The same curve during a step half as long. The sliver is half as long and a quarter as tall",
        parts: [
          { arrow: [[-1.3, -0.5], [1.5, -0.5]], tone: "quiet", weight: "thin", name: "axes" }, { arrow: [[-1.3, -0.5], [-1.3, 2.9]], tone: "quiet", weight: "thin", name: "axes" },
          { line: [[-0.5, 1], [0.5, 2.2], ...[0.5, 0.375, 0.25, 0.125, 0, -0.125, -0.25, -0.375, -0.5].map((x): [number, number] => [x, 1.6 + 1.2 * x - 0.6 * x * x])], closed: true, fill: true, tone: "orange", weight: "thin", name: "sliver" },
          { line: [[-0.5, -0.5], [-0.5, 0.85]], dash: true, tone: "quiet" }, { line: [[0.5, -0.5], [0.5, 2.05]], dash: true, tone: "quiet" }, { line: [[-0.5, 1], [0.5, 2.2]], tone: "gold", weight: "thin", name: "straight" }, { curve: "1.6 + 1.2 x - 0.6 x^2", from: -0.5, to: 0.5, tone: "blue", weight: "thin", name: "curve" }, { dot: [0, 1.6], name: "curve" },
        ],
      },
    }, lines: [
      { do: "Plain way, first step: off by ½ × 2 × 0.1² = 0.01 m", why: "The block starts at rest, so the plain way leaves it standing for the whole first step. In truth it moves by ½ a t², with a = 2 m/s². That is 10 mm." },
      { do: "Half the step: a quarter of that, 2.5 mm", why: "The time stands squared in ½ a t²." },
      { do: "Twice as many steps: 2 × ¼ = ½", why: "To cover one second you now need twice as many steps, and each brings its error. So in all, half the step gives the plain way only about half the error." },
      { do: "Middle way: only the bend is left", why: "The speed in the middle is exactly right if the speed changes evenly, along a straight line. So the only error comes from the bend of the curve inside the step. (Each velocity is found in the same way, from the acceleration in the middle of its step. So what we say here holds for both.)", point: ["left.straight", "left.curve"] },
      { do: "The bend goes with the square of the step", why: "A curve moves away from a straight line with the square of the distance. You know this from the circle in the lesson on gravity, d = (v t)² / 2r.", point: ["left.straight", "left.curve", "left.sliver"] },
      { do: "Error of a step: ½ × ½ × ½ = ⅛", why: "On a graph of speed against time, distance is an area. So the error is the thin sliver between the curve and the straight line. Halve the step, and it is half as long and a quarter as tall. That makes an eighth of the area.", ask: "Halve the step. The sliver between the curve and the straight line is then half as long, and how tall?", point: ["left.sliver", "left.straight", "left.curve", "+right.sliver", "+right.straight", "+right.curve"] },
      { do: "Twice as many steps: 2 × ⅛ = ¼", why: "Again we need twice as many steps. So half the step leaves a quarter of the error." },
    ], end: "Compare it with the graph. The plain way went from 31 mm to 18 mm. That is not a half yet, but the finer the steps, the closer it comes to a half. The middle way went from 1.5 mm to 0.4 mm, a quarter. We say that the error of the middle way goes as the square of the step." },
    { kind: "read", title: "The answer has a name", body: [
      "Keep going by hand and the block passes through zero shortly before 0.8 seconds, swings out the other side, turns and comes back. The numbers you get follow a famous curve, the cosine.",
      "Picture a point going steadily around a circle of radius 1, and look only at how far across it is, the orange arrow in the sketch: 1, then 0, then −1, then 0, and back to 1. That is the cosine of the angle it has turned. For our block:",
      "x = 0.5 cos (2 t)",
      "The cosine goes to and fro between 1 and −1. The 0.5 in front makes that 0.5 m and −0.5 m, for we pulled the block out by half a meter.",
      "2 t is the angle the point has turned after t seconds. The angle 2 t is counted in radians, where a full turn is 2π, about 6.28. Why such an odd number? On a circle of radius 1 the angle in radians is the length of the way the point has gone along the circle, the blue bow, and once around is 2π.",
    ], sketch: {
      kind: "free", after: 2, shows: "A circle of radius 1. A point has gone from the right end up along the circle. Straight below it, on the level line through the middle, one reads off how far across it is",
      points: { O: [0, 0], P: [0.825, 0.565], F: [0.825, 0], E: [1, 0] },
      parts: [
        { circle: "O", r: 1, tone: "quiet", name: "circle" }, { line: [[-1.12, 0], [1.12, 0]], tone: "quiet", weight: "thin" }, { arc: "O", r: 1, from: 0, to: 34.4, tone: "blue", weight: "thick", label: "2 t", side: "right", name: "way" }, { line: "O P", name: "radius" }, { line: "P F", dash: true, tone: "quiet" },
        { arrow: "O F", tone: "orange", weight: "thick", label: "cos (2 t)", side: "below", name: "across" }, { angle: "E O P" }, { dot: "P", size: 2, tone: "blue", name: "point" }, { arc: "O", r: 1.13, from: 105, to: 150, tip: true, tone: "ink", name: "circle" },
        ...([[1, "1"], [-1, "−1"]] as const).map(([x, text]): Part => ({ text, at: [1.24 * x, 0], name: "marks" })), { text: "0", at: [-0.12, -0.13], name: "marks" }, { dot: "O" },
      ],
    } },
    { kind: "work", title: "Hold the curve against our numbers", body: [
      "Is this really the curve that we found step by step? Put in some times. The calculator must be set to radians.",
      "The sketch shows the place of the block against time. The dots are the four places that you found by hand.",
    ], sketch: {
      kind: "curves", after: 2, x: [0, 3.9], y: [-0.6, 0.6], names: ["", "x"], curves: [{ of: "0.5 cos(2 x)", to: 3.6, tone: "blue", name: "curve" }],
      alt: "The place x of the block against the time t. The curve starts at 0.5 meters, crosses zero, goes down to −0.5 and comes back to 0.5. Four dots lie on its beginning, at 0, 0.1, 0.2 and 0.3 seconds",
      ticks: { x: [[0.785, "0.785 s"], [3.142, "3.14 s"]], y: [[0.5, "0.5"], [-0.5, "−0.5"]] },
      also: [{ text: "t", at: [3.85, -0.1], name: "axes" }, ...[[0, 0.5], [0.1, 0.49], [0.2, 0.4604], [0.3, 0.4124]].map(([t, x]): Part => ({ dot: [t, x], tone: "orange", name: "hand" }))],
    }, lines: [
      { do: "At 0.3 s the angle is 2 × 0.3 = 0.6", why: "This is the time of your last step.", point: ["hand"] },
      { do: "x = 0.5 × cos 0.6 = 0.5 × 0.8253 = 0.4127 m", why: "By hand you got 0.4124 m. The two differ by a third of a millimeter.", point: ["hand", "curve"] },
      { do: "x = 0 at the angle 2π / 4 = 1.571", why: "After a quarter of a turn the point stands at the top of the circle. It is no way across there, so the cosine is 0.", ask: "How far has the point turned when it is neither left nor right?" },
      { do: "2 t = 1.571, so t = 0.785 s", why: "This is when the block passes its resting place: shortly before 0.8 seconds, as the steps told us.", point: ["curve", "+tick 0.785 s"] },
      { do: "2 t = 2π, so t = π = 3.14 s", why: "One full swing is one full turn of the point. So one full swing takes π seconds, about 3.14.", point: ["curve", "+tick 3.14 s"] },
    ], end: "The curve is not only close, it is exact. The lesson on the harmonic oscillator shows why: if you differentiate this curve twice, once to get the velocity and once more to get the acceleration, you get −4 x, just what the spring demands." },
    { kind: "work", title: "Going deeper: what a circle has to do with a spring", body: [
      "Why should a point on a circle know anything about a spring? You can see it without differentiating anything. Let the point go around a circle of radius 0.5 m, 2 radians in every second. Look at how it speeds up and slows down across. The block on its spring lies straight below it.",
    ], sketch: {
      kind: "free", after: 1, shows: "A point on a circle of radius 0.5 meters, 0.3 to the right of the middle. Below the circle lies a block on a spring, exactly under the point",
      points: { O: [0, 0], P: [0.3, 0.4], F: [0.3, 0], A: [0.108, 0.144], B: [0.108, 0.4] },
      parts: [
        { circle: "O", r: 0.5, tone: "quiet", name: "circle" }, { line: "P F", dash: true, tone: "quiet", name: "x" }, { line: [[0.3, 0], [0.3, -0.62]], dash: true, tone: "quiet", weight: "thin", name: "block" }, { line: [[0, 0], [0, -0.92]], dash: true, tone: "quiet", weight: "thin", label: "rest", side: "below", name: "block" }, { line: "O P", weight: "thin", name: "radius" }, { text: "0.5 m", at: [-0.12, 0.13], name: "radius" }, { line: "O F", tone: "gold", weight: "thick", label: "x", side: "below", name: "x" },
        { arrow: "P A", tone: "orange", name: "a" }, { text: "a", at: [0.245, 0.2], tone: "orange", name: "a" }, { line: "A B", dash: true, tone: "quiet", name: "ax" }, { arrow: "P B", tone: "purple", name: "ax" }, { text: "ax", at: [0.03, 0.385], tone: "purple", name: "ax" }, { arrow: ["P", [0.1, 0.55]], tone: "blue", label: "v", side: "above", name: "v" }, { dot: "P", size: 1.8, name: "point" }, { dot: "O" },
        { ground: [[-0.95, -0.56], [-0.95, -0.9]] }, { spring: [[-0.95, -0.72], [0.22, -0.72]], turns: 9, name: "block" }, { line: [[0.22, -0.8], [0.38, -0.8], [0.38, -0.64], [0.22, -0.64]], closed: true, fill: true, tone: "blue", name: "block" },
      ],
    }, lines: [
      { do: "v = 2 × 0.5 = 1 m/s", why: "An angle of one radian is a piece of the circle as long as its radius, here 0.5 m. The point does two of them in every second.", point: ["v", "radius", "point"] },
      { do: "Acceleration: v² / r = 1² / 0.5 = 2 m/s²", why: "This is the rule for a circle, from the lesson on gravity. It points to the center.", point: ["+a", "point"] },
      { do: "The part of it across is the share x / 0.5", why: "The acceleration points along the line from the point to the center. On its length of 0.5 m that line reaches x across. An arrow along the same line reaches across by the same share of its length. If x is 0.3, that is 0.3 / 0.5, or 60%.", point: ["radius", "x", "a", "+ax"] },
      { do: "ax = −2 × x / 0.5 = −4 x", why: "The minus sign is there because it points back to the center. When the point is on the right, it points left.", ask: "Have you seen this rule before?", point: ["ax", "x", "block"] },
    ], end: "That is the rule of our spring. Across, the point moves just like the block. Both start at 0.5 m, with no speed across, and at every place they have the same acceleration. And place, velocity and law fix all that comes. So the two never part, and the formula is exact." },
    { kind: "read", title: "Why we still need the steps", body: [
      "So why bother with steps, when there is a formula? Because the spring is a lucky case. For most forces there is no neat formula, and the steps work anyway.",
      "Stretch a real spring too far, and its pull no longer follows −k x. Then the cosine is wrong. In the recipe you only change the one line that says what the force is, and go on as before.",
    ] },
    { kind: "read", title: "Now the planets", body: [
      "Can the same arithmetic move a planet around the Sun? We need what we needed for the spring: a rule that gives the acceleration at every place.",
      "Newton's law of gravity gives a pull toward the Sun, F = G M m / r². M is the mass of the Sun, m that of the planet, r the distance to the Sun, and G is the fixed number of gravity. By the second law this pull is also m a. So m a = G M m / r², and the planet's own mass has canceled again:",
      "a = G M / r²",
      "We also let the Sun stand still. The planet pulls back on it just as hard, but the Sun is so heavy that it hardly stirs. It has 333,000 times the mass of the Earth, so the same pull gives it 333,000 times less acceleration.",
      "The recipe works in each direction by itself. So we need the parts across and up.",
    ] },
    { kind: "work", title: "How much of the pull goes across?", body: [
      "Put the Sun at the center and the planet at x and y: x across from the Sun, and y up. We know how large the whole pull is. What are its two parts?",
    ], sketch: {
      kind: "free", after: 1, shows: "The Sun at the center and a planet 12 to the right and 5 up. The distances x, y and r make a large right-angled triangle. The pull on the planet points along r to the Sun, and with its two parts it makes a smaller triangle of the same shape",
      points: { S: [0, 0], F: [12, 0], P: [12, 5], A: [6, 5], T: [6, 2.5] },
      parts: [
        { line: "S F", label: "x", side: "below", name: "x" }, { line: "F P", name: "y" }, { text: "y", at: [12.6, 2.4], name: "y" }, { line: "S P", label: "r", side: "below", tone: "ink", name: "r" }, { angle: "S F P", name: "x, y" },
        { line: "P A T", closed: true, fill: true, tone: "gold", weight: "none", name: "across, down" }, { arrow: "P A", tone: "blue", label: "part across", side: "above", name: "across" }, { arrow: "A T", tone: "gold", label: "part down", side: "left", name: "down" }, { angle: "P A T", name: "across, down" }, { arrow: "P T", tone: "orange", weight: "thick", name: "pull", label: "pull", side: "below" },
        { thing: "sun", at: "S", size: 1.5, name: "sun" }, { thing: "planet", at: "P", size: 0.9, name: "planet" },
      ],
    }, lines: [
      { do: "r = √(x² + y²)", why: "The line from the Sun to the planet is the long side of a right-angled triangle with the short sides x and y. Pythagoras again.", point: ["x", "y", "r"] },
      { do: "Straight to the right: all of it is across", why: "Then y is zero, and the Sun pulls straight to the left. If the planet is straight above the Sun, none of the pull is across.", point: ["sun", "planet"] },
      { do: "In between: the share x / r", why: "The pull points along the line to the Sun. In the sketch it is the thick arrow. The triangle of the forces has the same shape as the triangle of the distances, only its size is different. So the x part is to the whole pull as x is to r.", point: ["x", "y", "r", "+pull", "+across", "+down"] },
      { do: "At x = 12, y = 5: r = 13, shares 12/13 and 5/13", why: "Try it: 144 + 25 = 169, and that is 13 × 13. If the whole pull is 26, then 24 of it go across and 10 go down." },
      { do: "ax = −(G M / r²) × x / r", why: "The whole pull times the share. The minus sign is there because it points back toward the Sun.", ask: "The planet is on the right, so x is above zero. Which way must ax point?", point: ["across", "pull"] },
      { do: "ax = −G M x / r³, ay = −G M y / r³", why: "r² times r is r³. The part along y is made in the same way, with the share y / r.", point: ["across", "down"] },
    ], end: "In words: take the share x / r of the pull G M / r², which puts r three times under the line. For a planet out of line with the axes, both parts are at work, and each depends on both x and y, because r is made of both." },
    { kind: "number", question: "A planet is at x = 3, y = 4, with the Sun at the center, all in the same unit. The Sun gives it an acceleration of 10 mm/s². How large is the part of that along x? Leave out the minus sign.", answer: 6, unit: "mm/s²", hint: "First the distance: √(3² + 4²). Then take the share x / r of the whole.", why: "r = 5, and 3/5 of 10 is 6 mm/s². The part along y is 4/5 of it, 8 mm/s²." },
    { kind: "read", title: "A few steps of an orbit", body: [
      "Choose units in which G M = 1. May we do that? Yes. We did it for Kepler's rule, when we counted in years and Earth distances and the fixed number became 1. Here the unit of length is the distance at the start, and the unit of time is chosen so that G M comes out as 1. The shape of the path does not care how we count.",
      "Start the planet at x = 1, y = 0, moving straight up at vy = 1.2.",
      "Is that fast? A speed of exactly 1 would give a circle: there the turning needs v² / r = 1, and the pull gives just that, G M / r² = 1. So our planet is a fifth too fast for a circle.",
      "Take steps of 0.1, and keep the velocities in the middle of the steps, as we did for the block.",
    ] },
    { kind: "work", title: "The orbit, two steps by hand", body: [
      "The rule is ax = −x / r³ and ay = −y / r³, since G M is 1. Begin at x = 1, y = 0, with vx = 0 and vy = 1.2. In the sketch the planet stands at its places after 0, 0.1 and 0.2.",
    ], sketch: {
      kind: "free", after: 1, shows: "The Sun on the left and the planet at a distance of 1 to its right. Two short steps lead up from there. A dotted upright line shows the way straight up, and the second step already ends a little to the left of it",
      points: { S: [0, 0], a: [1, 0], b: [0.995, 0.12], c: [0.98, 0.239] },
      parts: [
        { line: "S a", tone: "quiet", weight: "thin", label: "r = 1", side: "below", name: "start" }, { line: "S b", tone: "ink", weight: "thin", name: "r" }, { line: [[1, 0], [1, 0.3]], dash: true, tone: "quiet", weight: "thin", name: "straight" },
        { arrow: ["a", [0.74, 0]], tone: "orange", label: "a", side: "below", name: "a0" }, { arrow: ["b", [0.738, 0.089]], tone: "orange", label: "a", side: "above", name: "a1" }, { line: "a b", tone: "blue", name: "move1" }, { line: "b c", tone: "blue", name: "move2" },
        { dot: "a", size: 1.7, tone: "blue", label: "0", side: "right", name: "start" }, { dot: "b", size: 1.7, tone: "blue", label: "0.1", side: "right", name: "move1" }, { dot: "c", size: 1.7, tone: "blue", label: "0.2", side: "right", name: "move2" }, { thing: "sun", at: "S", size: 0.14, label: "Sun", side: "above", name: "sun" },
      ],
    }, lines: [
      { do: "At the start: r = 1, so ax = −1 and ay = 0", why: "The planet stands straight to the right of the Sun, so the whole pull is across.", point: ["start", "+a0"] },
      { do: "After half a step: vx = −1 × 0.05 = −0.05, vy = 1.2", why: "The half step comes first, as before. vy is still 1.2, since nothing pulls up or down yet." },
      { do: "At 0.1: x = 1 − 0.05 × 0.1 = 0.995 and y = 1.2 × 0.1 = 0.120", why: "New place = old place + velocity × time, once across and once up.", point: ["start", "+move1"] },
      { do: "r = √(0.995² + 0.120²) = √1.0044 = 1.0022", why: "The new distance. 0.995² is 0.9900 and 0.120² is 0.0144. So r is 1.002, hardly more than at the start.", point: ["+r", "move1"] },
      { do: "ax = −0.988 and ay = −0.119", why: "r³ is r² times r, so 1.0044 × 1.0022 = 1.0066. Divide 0.995 and 0.120 by that. Now a little of the pull goes down.", ask: "The planet is now a little above the line. Which part of the pull is new?", point: ["+a1", "move1"] },
      { do: "vx = −0.05 − 0.988 × 0.1 = −0.149", why: "From here on whole steps: from the velocity at 0.05 to the one at 0.15." },
      { do: "vy = 1.2 − 0.119 × 0.1 = 1.188", why: "The velocity up has begun to shrink." },
      { do: "At 0.2: x = 0.980 and y = 0.239", why: "0.995 − 0.149 × 0.1 is 0.980, and 0.120 + 1.188 × 0.1 is 0.239. The planet moves up and has begun to bend toward the Sun. The dotted line is the way straight up.", point: ["+move2", "straight"] },
    ], end: "Go on like this and the points draw an ellipse. Nobody told the arithmetic about ellipses. Kepler's pattern comes out of the force by itself." },
    { kind: "try", title: "Let the computer do the steps", body: ["This is the same orbit, started at 1.2 times the speed for a circle. The computer does just what you did, with smaller steps and a more careful way of averaging inside each one. Follow the distance and the speed."],
      demo: { module: "orbit", params: { speed: 35.7, distance: 1 }, sliders: ["speed", "distance", "starMass"] },
      saw: "The planet climbs away and slows, reaches about 2.55 AU at 14 km/s, then falls back and speeds up. It returns to where it started after about 28 months. The closed oval came from nothing but a = G M / r², one small step after another." },
    { kind: "read", title: "Going deeper: why the path is an ellipse", body: [
      "Is that oval truly Kepler's ellipse, or only something like it? The rules for derivatives from the last lesson can settle it. (You can pass by the steps called “Going deeper”, and still follow all that comes later.)",
      "Put the Sun at the center, and the planet at x and y. The law tells us how the velocity changes from moment to moment. We want the shape of the path: a rule that ties x, y and r together, with no time in it.",
      "Here is the plan. First we look for something that stays the same while the planet moves. Then we find something whose rate of change looks just like the pull. From these two we can read off the velocity at every place. And out of that comes a very short rule for the distance r.",
    ] },
    { kind: "work", title: "Going deeper: the area swept each second", body: [
      "First, find something that stays the same. Take x vy − y vx and call it h. It is twice the area that the line to the Sun sweeps in each second. To see that, make a short move in two parts, first up, then across.",
    ], sketch: {
      kind: "free", after: 1, rough: "The two moves are drawn much too large.", shows: "The Sun below on the left and the planet up on the right. The planet first moves up, and the line to the Sun sweeps a thin triangle. Then it moves to the right, and the line turns back over a second triangle",
      points: { S: [0, 0], P: [3, 1.6], Q: [3, 2.5], R: [3.45, 2.5], F: [3, 0], G: [0, 2.5] },
      parts: [
        { line: "S P Q", closed: true, fill: true, tone: "gold", weight: "thin", name: "up" }, { line: "S Q R", closed: true, fill: true, tone: "blue", weight: "thin", name: "right" },
        { line: "F P", dash: true, tone: "quiet", name: "x" }, { line: "G Q", dash: true, tone: "quiet", name: "y" }, { line: "S F", tone: "quiet", weight: "thin", label: "x", side: "below", name: "x" }, { line: "S G", tone: "quiet", weight: "thin", label: "y", side: "left", name: "y" },
        { line: "S P", weight: "thin", name: "planet" }, { arrow: "P Q", tone: "gold", name: "up" }, { text: "vy Δt", at: [3.45, 1.95], tone: "gold", name: "up" }, { arrow: "Q R", tone: "blue", label: "vx Δt", side: "above", name: "right" },
        { dot: "P", size: 1.6, name: "planet" }, { thing: "sun", at: "S", size: 0.5, name: "sun" },
      ],
    }, lines: [
      { do: "Up by vy Δt: a triangle of area ½ x vy Δt", why: "Going up by vy Δt adds a thin triangle with that base and the height x, the gold one. Its third corner is the Sun, and the Sun is x away from the upright line on which the base lies.", point: ["+up", "x"] },
      { do: "Across by vx Δt: a triangle of area ½ y vx Δt", why: "Going across makes another, the blue one, with the height y. Now the base lies on a level line, and the Sun is y below it. (And a tiny bit more, for the planet has just moved up. That fades as Δt shrinks.)", point: ["+right", "+y"] },
      { do: "Area swept = ½ x vy Δt − ½ y vx Δt", why: "Going up turns the line to the Sun one way. Going to the right turns it back the other way, so the second triangle is taken away.", ask: "The planet stands up on the right. It moves to the right. Does the line to the Sun turn the same way as when it moves up?", point: ["up", "right"] },
      { do: "In each second: ½ (x vy − y vx) = ½ h", why: "Divide by the short time Δt." },
      { do: "Our orbit at the start: h = 1 × 1.2 − 0 = 1.2", why: "There x = 1, vy = 1.2 and y = 0." },
      { do: "One step later: 0.995 × 1.194 + 0.120 × 0.099 = 1.200", why: "The velocities at 0.1 lie halfway between the ones we found for 0.05 and 0.15: vy = 1.194 and vx = −0.099. Minus times minus gives the plus." },
    ], end: "It has not changed. Is that so at every moment?" },
    { kind: "work", title: "Going deeper: h never changes", body: [
      "How fast does h change? It is made of two products, x vy and y vx, and in each of them both factors change. Use the rule for products: let one factor change while the other stands still, then the other way around, and add. The rate of x is vx, and the rate of vx is ax.",
    ], lines: [
      { do: "Rate of x vy = vx vy + x ay", why: "First x changes, at the rate vx. Then vy changes, at the rate ay." },
      { do: "Rate of y vx = vy vx + y ax", why: "The same, with x and y in each other's place." },
      { do: "rate of h = vx vy + x ay − vy vx − y ax", why: "h is the first product minus the second." },
      { do: "vx vy − vy vx = 0", why: "The first piece and the third cancel. They are the same two numbers multiplied." },
      { do: "x ay − y ax = −(G M / r³) (x y − y x) = 0", why: "The other two cancel as well, because ax is −G M / r³ times x, and ay is the same number times y. So nothing is left: the rate of h is 0.", ask: "Put in ax = −G M x / r³ and ay = −G M y / r³. What happens?" },
    ], end: "So h never changes. That is Kepler's second pattern, equal areas in equal times. All we needed was a pull that points at the Sun, just as with the triangles in the lesson on gravity. (We leave out h = 0. That is no orbit, but a fall straight down.)" },
    { kind: "work", title: "Going deeper: how fast y / r changes", body: [
      "Next, watch the share y / r. It says how much of the line to the Sun points up. We write r′, say “r prime”, for the rate of r. What we find will look very much like the pull.",
    ], lines: [
      { do: "rate of y / r = y / r × (vy / y − r′ / r)", why: "This is the rule for shares: take the share of the top minus the share of the bottom, times the thing itself. A share is a rate divided by the thing. So it is vy / y for y, and r′ / r for r." },
      { do: "rate of y / r = vy / r − y r′ / r²", why: "Multiply out. In the first piece y cancels. In the second there are now two r's below." },
      { do: "r² = x² + y² gives 2 r r′ = 2 x vx + 2 y vy", why: "We need r′. Both sides are always equal, so they change at the same rate. And r² is r times r, so by the rule for products its rate is r r′ twice. The same goes for x² and y²." },
      { do: "r′ = (x vx + y vy) / r", why: "Divide by 2 r." },
      { do: "vy / r = (x² + y²) vy / r³", why: "Now put everything over r³. Multiply the first piece by r² above and below, and above write x² + y² for it." },
      { do: "y r′ / r² = y (x vx + y vy) / r³", why: "For the second piece put in r′. It brings one more r below the line." },
      { do: "(x² + y²) vy − y (x vx + y vy) = x² vy − x y vx", why: "This stands above r³. Multiply out, and the y² vy cancels." },
      { do: "x² vy − x y vx = x (x vy − y vx) = x h", why: "Take one x out in front. The bracket is h.", ask: "Take x out in front. Do you know what is left in the bracket?" },
      { do: "rate of y / r = h x / r³", why: "The velocities are gone. Only the fixed number h is left of them." },
    ] },
    { kind: "read", title: "Going deeper: what we hold so far", body: [
      "That was the steepest stretch. Let us lay out what we have. The places x, y and r change all the time. But h, twice the area swept in each second, never does. And the share y / r changes at the rate h x / r³.",
      "Why did we want to know that? Look back at the pull, ax = −G M x / r³. It has the same x / r³ in it. The pull says how fast vx changes. So vx and y / r change in step with each other, and that is the key to the whole proof.",
    ] },
    { kind: "work", title: "Going deeper: the place tells the velocity", body: [
      "Put the two side by side: ax = −G M x / r³, and rate of y / r = h x / r³.",
    ], lines: [
      { do: "ax = −(G M / h) × h x / r³", why: "We have multiplied by h and divided by h. So ax is the rate of y / r, times the fixed number −G M / h." },
      { do: "vx = −(G M / h) y / r + a fixed number", why: "ax is the rate of vx. So vx and −(G M / h) y / r change at the same rate at every moment, and can only differ by a number that never changes. Two cars that always have the same speed keep the same gap." },
      { do: "rate of x / r = −h y / r³", why: "Do the calculation for y / r again, with x and y in each other's place. Then x vy − y vx turns into y vx − x vy, and that is −h." },
      { do: "vy = (G M / h) x / r + a fixed number", why: "In the same way: ay = −G M y / r³ is the rate of x / r, times G M / h." },
      { do: "At the nearest point: y = 0 and vx = 0", why: "One place where we know the motion is enough to find both fixed numbers. Lay the x axis so that the nearest point of the path is on its plus side. There y is zero. And vx is zero too, because the planet moves square to the line to the Sun, here straight up. A moment before it was still coming closer, a moment later it goes away.", ask: "Look at the place where the planet is nearest to the Sun. Is it moving toward the Sun there, or away from it?" },
      { do: "For vx the extra number is zero", why: "At this point vx and y / r are both zero, so nothing else can be there. And the number is the same everywhere." },
      { do: "For vy we call it G M / h times e", why: "Here there may be one. It is handy to write it as a number e times G M / h." },
      { do: "vx = −(G M / h) y / r, vy = (G M / h) (x / r + e)", why: "Both rules with their numbers put in." },
    ], end: "So if we know where the planet is, we know how it moves." },
    { kind: "work", title: "Going deeper: the distance changes evenly", body: [
      "Two facts are on the table: h = x vy − y vx never changes, and we know vx and vy at every place. Put the second into the first, and the velocities drop out.",
    ], lines: [
      { do: "x vy = (G M / h) (x² / r + e x)", why: "x times vy, multiplied out." },
      { do: "−y vx = (G M / h) y² / r", why: "There was a minus sign in vx already, and two minus signs make a plus." },
      { do: "h = (G M / h) (x² / r + y² / r + e x)", why: "Add the two." },
      { do: "h = (G M / h) (r + e x)", why: "The pieces with x² / r and y² / r add up to r² / r, which is r.", ask: "What is x² + y²? And that divided by r?" },
      { do: "r + e x = h² / (G M)", why: "Multiply both sides by h and divide them by G M." },
      { do: "r = D − e x", why: "The right side is a fixed number. Call it D, and take e x away on both sides." },
    ], end: "As the planet goes across, its distance from the Sun changes perfectly evenly with x: for every step to the right, r gets smaller by e steps. That is the rule for the shape, and there is no time in it. In the next deeper steps you will see which curve does that." },
    { kind: "read", title: "What the speed at the start decides", body: [
      "Always start a planet at the same place, moving square to the line to the Sun, and change only its speed. What can happen?",
      "There is one speed at which the pull bends the path just enough for a circle, the dotted one in the sketch. Let us count in this speed, and call it one circle speed.",
      "Faster than that, and the pull is too weak to bend the path into a circle. The planet swings out, on the orange path. So its start is the nearest point of the orbit.",
      "Slower, and the pull bends the path too much. The planet swings inward, on the blue path, and its start is the farthest point.",
      "But the farther out a planet gets, the weaker the pull. So if it starts fast enough, nothing brings it back.",
    ], sketch: {
      kind: "free", after: 2, shows: "The Sun, and a planet that starts on its right and moves straight up. Three paths begin there: a dotted circle, a large oval that reaches far to the left, and a small oval that passes closer by the Sun on the left",
      parts: [
        { circle: [0, 0], r: 1, dash: true, tone: "quiet", name: "circle" }, { circle: [-0.786, 0], r: [1.786, 1.604], tone: "orange", name: "faster" }, { circle: [0.26, 0], r: [0.74, 0.694], tone: "blue", name: "slower" },
        { arrow: [[1, 0], [1, 0.95]], tone: "ink", name: "start" }, { dot: [1, 0], size: 1.8, name: "start" }, { text: "start", at: [1.42, 0], name: "start" }, { thing: "sun", at: [0, 0], size: 0.26, name: "sun" },
        { text: "faster", at: [-1.55, 0.75], tone: "orange", name: "faster" }, { text: "circle", at: [-1.28, -0.62], tone: "quiet", name: "circle" }, { text: "slower", at: [0.36, -0.36], tone: "blue", name: "slower" },
      ],
    } },
    { kind: "try", title: "Four starts, four paths", body: ["Here a circle takes 29.8 km/s. Try 24, then 29.8, then 35.7, and then 43. Before each run say which way the planet will go, then read off how far it gets, or how near."],
      demo: { module: "orbit", params: { speed: 24, distance: 1, starMass: 1 }, sliders: ["speed"] },
      saw: "At 24 the planet comes in to 0.48 AU and climbs back to where it began. At 29.8 it stays at 1 AU all the way around. At 35.7 it gets out to 2.55 AU before it turns. At 43 it leaves the picture and never comes back. Counted in circle speeds, these are 0.8, 1, 1.2 and 1.44. The border is at about 1.4." },
    { kind: "read", title: "The size alone sets the time", body: [
      "How long does a trip take? Kepler's third pattern says T² = a³, in years and Earth distances, where a is the average of the nearest and the farthest distance: half the length of the orbit.",
      "What is missing there? The shape. The sketch shows a circle and a long thin orbit with the same a. They take the same time, and each dot is a twelfth of it. On the long one the planet crawls when it is far out, and races when it is near.",
      "Try it on our orbit. It goes from 1 out to 2.55, so a = (1 + 2.55) / 2 = 1.78. The time is √(a³), which is a × √a. That is 1.78 × 1.33 = 2.37 years, or 28 months, as the computer said.",
    ], sketch: {
      kind: "pair", after: 2, names: ["A circle", "Long and thin"],
      left: { kind: "free", shows: "A circle around the Sun, 2 a wide, with twelve places at equal times. They are evenly spaced", parts: trip(0) },
      right: { kind: "free", shows: "A long thin orbit, also 2 a long, with the Sun near its right end. Its twelve places at equal times lie close together far from the Sun and wide apart near it", parts: trip(0.75) },
    } },
    { kind: "work", title: "Going deeper: the loop of thread", body: [
      "In the lesson on gravity we drew an ellipse with two pins and a loop of thread. Is this the same curve? We know that r = D − e x, where D and e are two fixed numbers of this orbit. The thread asks for something else: the distances to the two pins must always add up to the same length.",
      "One pin is at the Sun. The nearest point of the orbit is on the right, so the long part of the oval lies to the left. Put the second pin there, at x = −2 c. We may still choose c. Let d be the distance from this pin to the planet.",
    ], sketch: {
      kind: "free", after: 2, shows: "The orbit as a long oval. The Sun stands on the right of its middle, and the second pin 2 c to the left of the Sun. The lines r from the Sun and d from the pin meet at the planet. A dotted line of the height y leads straight down from the planet to the axis, x to the right of the Sun",
      points: { S: [0, 0], N: [-1.571, 0], P: [0.5, 1.111], F: [0.5, 0] },
      parts: [
        { circle: [-0.786, 0], r: [1.786, 1.604], tone: "quiet", name: "path" }, { line: [[-2.57, 0], [1, 0]], tone: "quiet", weight: "thin", name: "axis" }, { angle: "N F P", name: "y" }, { line: "F P", dash: true, tone: "ink", label: "y", side: "right", name: "y" },
        { line: "S P", tone: "orange", label: "r", side: "left", name: "r" }, { line: "N P", tone: "purple", label: "d", side: "above", name: "d" }, { span: "N S", away: -24, label: "2c", name: "gap" }, { span: "S F", away: -24, label: "x", name: "x" },
        { dot: "N", tone: "ink", size: 1.4, label: "pin", side: "left", name: "pin" }, { thing: "sun", at: "S", size: 0.26, name: "sun" }, { dot: "P", tone: "blue", size: 1.8, label: "planet", side: "above", name: "planet" },
      ],
    }, lines: [
      { do: "d² = (x + 2 c)² + y²", why: "Its distance d from the planet is given by Pythagoras. From the pin to the planet it is x − (−2 c) across, and that is x + 2 c. Up it is y.", point: ["d", "gap", "x", "y"] },
      { do: "d² = r² + 4 c x + 4 c²", why: "Multiply out: x² + 4 c x + 4 c² + y². Since x² + y² is r², we have this.", point: ["r", "x", "y"] },
      { do: "Choose c = e a, where a = D / (1 − e²)", why: "We may still choose where the second pin goes. With this choice d² will turn into a square of something short, as you will see. We take e below 1. The a will turn out to be Kepler's a." },
      { do: "D = a − e² a", why: "Multiply a = D / (1 − e²) by the bracket." },
      { do: "e x = D − r = a − e² a − r", why: "This is our rule r = D − e x, solved for e x." },
      { do: "4 c x = 4 a × e x = 4 a² − 4 c² − 4 a r", why: "c is e a, so 4 c x is 4 a times e x. And 4 a times e² a is 4 e² a², which is 4 c²." },
      { do: "d² = r² − 4 a r + 4 a² = (2 a − r)²", why: "Put that into the second line. The 4 c² cancels, and what is left is a square.", ask: "Put 4 c x into the second line. What cancels?" },
      { do: "d = 2 a − r, so r + d = 2 a", why: "Take the root. (Could d be r − 2 a? No, the planet never gets that far from the Sun, as you will see in a moment.)", point: ["r", "d", "planet"] },
    ], end: "The two distances always add up to the same length, 2 a, and the third side of the loop, from pin to pin, never changes either. That is the thread. It is Kepler's ellipse, with the Sun at one pin. The number e is called the eccentricity. It tells how far the Sun is from the middle, as a share of a: the middle between the pins is c away, and c = e a." },
    { kind: "work", title: "Going deeper: our orbit in numbers", body: [
      "Try our orbit, with G M = 1, r = 1 and a speed of 1.2 at the start. How far out should it go?",
    ], lines: [
      { do: "h = 1 × 1.2 = 1.2", why: "h = x vy − y vx, with x = 1, vy = 1.2 and y = 0." },
      { do: "D = h² / (G M) = 1.44", why: "1.2 squared, and G M is 1." },
      { do: "1 + e = 1.44, so e = 0.44", why: "At the start x = r = 1. Put that into r + e x = D." },
      { do: "At the far end x = −r, so r (1 − e) = D", why: "The far end lies on the axis too, but on the other side of the Sun. There x is just as large as r, with a minus sign.", ask: "The far end is on the left of the Sun, on the axis. What is x there?" },
      { do: "r = 1.44 / 0.56 = 2.57", why: "Divide by 1 − 0.44. The computer said 2.55, for a start a hair slower." },
      { do: "In letters: r = a (1 + e)", why: "D is a (1 − e²), and 1 − e² is (1 − e) (1 + e). Divide by 1 − e, and this is left. With e below 1 it is less than 2 a, as promised." },
    ] },
    { kind: "work", title: "Going deeper: a start that is too slow", body: [
      "In the lesson on gravity a planet set off at 24 km/s, and a circle there needs 29.8. It came in to 0.48 of its first distance. Does our rule know that too?",
    ], lines: [
      { do: "24 km/s is 0.806 circle speeds", why: "24 / 29.78 = 0.806. In our units the circle speed is 1, so the planet starts at 0.806." },
      { do: "D = 0.806² = 0.65", why: "As before, h = 1 × 0.806 and D = h²." },
      { do: "1 + e = 0.65, so e = −0.35", why: "Start slower than a circle needs, and e comes out below zero. Then the start is the farthest point. Our proof does not mind. It only used that the planet moves square to the line to the Sun there, and that is true at the farthest point as well." },
      { do: "r = 0.65 / 1.35 = 0.48", why: "At the other end again r (1 − e) = D. And 1 − e is 1 + 0.35.", ask: "What is 1 − e, when e is −0.35?" },
    ], end: "This is just where the experiment had it." },
    { kind: "read", title: "Going deeper: one number for the shape", body: [
      "With e = 0 the path is a circle, for then r = D − e x is D everywhere.",
      "As e grows, the oval gets longer. The far end is at r = D / (1 − e). With e = 0.5 we divide by a half, with e = 0.9 by a tenth, with e = 0.99 by a hundredth. As e comes up to 1, the far end moves off without limit, and the planet does not come back.",
    ] },
    { kind: "work", title: "Going deeper: how fast is too fast?", body: [
      "The planet does not come back once e has reached 1. How fast must it start for that?",
    ], lines: [
      { do: "At the start r (1 + e) = D", why: "There x = r, in our rule r + e x = D." },
      { do: "D = r² v² / (G M)", why: "D is h² / (G M). At the start all of the speed v is across the line to the Sun, so h is r v." },
      { do: "1 + e = r v² / (G M)", why: "Put D in, and divide by r." },
      { do: "For a circle r v² / (G M) = 1", why: "On a circle the turning takes just the pull, v² / r = G M / r². Multiply both sides by r² and divide by G M. So e is 0, as it should be." },
      { do: "1 + e = (speed in circle speeds)²", why: "r and G M are fixed, so 1 + e grows with v², and it is 1 at the circle speed. At twice that speed it is 4." },
      { do: "e = 1 at √2 = 1.41 circle speeds", why: "Then 1 + e reaches 2, and the speed must be the root of that.", ask: "At which speed is 1 + e equal to 2?" },
      { do: "For the Earth: 1.41 × 29.8 = 42 km/s", why: "For the Earth's orbit that is 42 km/s, the number you found by trying in the lesson on gravity." },
    ] },
    { kind: "work", title: "Going deeper: paths that never close", body: [
      "Take e = 1, just the border. Which curve is that? Then r = D − x. In the sketch it is the thick line.",
    ], sketch: {
      kind: "free", after: 1, shows: "Four paths around the Sun that share their nearest point on the right. The circle and the ellipse close. The parabola and the hyperbola stay open and run off to the left",
      parts: [
        { circle: [0, 0], r: 1, tone: "blue", name: "circle" }, { circle: [-0.786, 0], r: [1.786, 1.604], tone: "gold", name: "ellipse" },
        { curve: "sqrt(4 - 4 x)", from: -1.2, to: 1, tone: "orange", weight: "thick", name: "parabola" }, { curve: "-sqrt(4 - 4 x)", from: -1.2, to: 1, tone: "orange", weight: "thick", name: "parabola" },
        { curve: "sqrt(6.76 - 8.32 x + 1.56 x^2)", from: -0.18, to: 1, tone: "purple", name: "hyperbola" }, { curve: "-sqrt(6.76 - 8.32 x + 1.56 x^2)", from: -0.18, to: 1, tone: "purple", name: "hyperbola" },
        { thing: "sun", at: [0, 0], size: 0.4, name: "sun" }, { dot: [1, 0], size: 1.8, name: "near" },
        { text: "circle", at: [0, 0.68], tone: "blue", name: "circle" }, { text: "ellipse", at: [-1.62, 0.6], tone: "gold", name: "ellipse" }, { text: "parabola", at: [-2.2, 2.6], tone: "orange", name: "parabola" }, { text: "hyperbola", at: [1.45, 2.4], tone: "purple", name: "hyperbola" },
      ],
    }, lines: [
      { do: "r² = D² − 2 D x + x²", why: "Square both sides." },
      { do: "x² + y² = D² − 2 D x + x²", why: "Pythagoras once more, for r²." },
      { do: "y² = D² − 2 D x", why: "x² stands on both sides and cancels.", ask: "What stands on both sides?" },
    ], end: "This is a parabola like that of a thrown ball, lying on its side: x changes with the square of y. Faster still, and the open curve is called a hyperbola. So one short rule, r = D − e x, holds them all: circle, ellipse, parabola and hyperbola. Only the number e is different." },
    { kind: "number", question: "Take G M = 1 again. A planet starts at its nearest point, r = 1, at a speed of 1.1, square to the line to the Sun. How far from the Sun is the farthest point of its orbit?", answer: 1.532, unit: "× the nearest distance", hint: "h = 1 × 1.1 and D = h². At the start x = r = 1, and r + e x = D gives e. At the far end x is −r.", why: "D = 1.21, so e = 0.21. At the far end r × (1 − 0.21) = 1.21, and r = 1.53. A tenth more speed than a circle needs, and the far end moves out by half." },
    { kind: "number", question: "A comet on a long thin orbit comes as near to the Sun as 0.5 Earth distances and goes out as far as 17.5. How many years does one trip take?", answer: 27, unit: "years", hint: "First find a, the average of the nearest and the farthest distance. Then T² = a³.", why: "a = (0.5 + 17.5) / 2 = 9, and 9 × √9 = 27 years. If you got 73, you used the farthest distance alone. That would be the time for a circle out there." },
    { kind: "read", title: "All the planets at once", body: [
      "The real planets also pull on each other. With pencil and formulas that is a nightmare. Even for three bodies there is no general formula that gives their paths in a neat way.",
      "For the step method it hardly matters. The F in the law is the total force, and forces add up. So for each planet, add the pulls of the Sun and of all the other planets, x parts with x parts and y parts with y parts. That gives its acceleration. Everything else in the recipe stays as it was.",
    ] },
    { kind: "work", title: "The pull of one more planet", body: [
      "Write it out for our planet at x and y and just one other. The other planet has the mass m, and its place across is u. The distance between the two planets is d, found by Pythagoras as always.",
    ], sketch: {
      kind: "free", after: 1, rough: "The pull of the other planet is drawn much too large.", shows: "The Sun at zero, our planet at 5 across and another planet at 3 across. Dotted lines lead straight down from both to a scale, where x, u and x − u are measured. Lines r to the Sun and d to the other planet start at our planet",
      points: { S: [0, 0], P: [5, 0.8], Q: [3, 2.3], p: [5, 0], q: [3, 0] },
      parts: [
        { line: [[-0.4, 0], [5.4, 0]], tone: "quiet", weight: "thin", name: "scale" }, { line: "P p", dash: true, tone: "quiet", name: "x, gap" }, { line: "Q q", dash: true, tone: "quiet", name: "u, gap" },
        { line: "S P", weight: "thin", label: "r", side: "above", name: "r" }, { line: "P Q", weight: "thin", label: "d", side: "above", name: "d" },
        { arrow: ["P", [3.42, 0.547]], tone: "orange", weight: "thick", name: "sunpull" }, { arrow: ["P", [4.2, 1.4]], tone: "purple", name: "otherpull" },
        { span: "q p", away: -17, label: "x − u", tone: "purple", name: "gap" }, { span: "S q", away: -17, label: "u", name: "u" }, { span: "S p", away: -58, label: "x", tone: "orange", name: "x" },
        { thing: "sun", at: "S", size: 0.7, name: "sun" }, { thing: "planet", at: "Q", size: 0.55, tone: "purple", label: "other", side: "above", name: "other" }, { thing: "planet", at: "P", size: 0.55, label: "ours", side: "right", name: "ours" },
      ],
    }, lines: [
      { do: "From the Sun: −G M x / r³", why: "As before. The Sun is at zero, so x says how far across from the Sun we are.", point: ["x", "r", "sunpull", "sun", "ours"] },
      { do: "Across from the other planet we are x − u", why: "Our place minus its place. If we are at 5 and it is at 3, we are 2 to its right.", ask: "In the first piece x counts from the Sun. What must we count from now?", point: ["x", "u", "+gap"] },
      { do: "From the other planet: −G m (x − u) / d³", why: "The second is built in the same way, only counted from the other planet: its mass, how far across from it we are, and how far away.", point: ["gap", "d", "+otherpull", "other", "ours"] },
      { do: "ax = −G M x / r³ − G m (x − u) / d³", why: "Add the two. The part along y looks the same.", point: ["sunpull", "otherpull"] },
    ], end: "In words: the first piece is the Sun's, and the second is the other planet's. With eight planets, each one has eight such pieces to add, one from the Sun and seven from the others." },
    { kind: "ask", question: "Look at the piece from the other planet, −G m (x − u) / d³. The other planet is to the right of ours, so u is larger than x. What does this piece do?", answer: 1, options: [
      { text: "It pulls ours to the left, because of the minus sign in front", why: "Look inside the bracket too. With u larger than x, x − u is itself below zero, and two minus signs make a plus." },
      { text: "It pulls ours to the right, toward the other planet", why: "Right. The bracket is below zero, and with the minus in front the whole piece is above zero. Put the other planet on the left and it turns around by itself. Gravity always pulls toward." },
      { text: "Nothing, because the Sun is so much heavier", why: "The Sun's piece is far larger, but pieces add. Over the years the small ones shift the orbits by amounts that telescopes can measure. That is how Neptune was found." },
    ] },
    { kind: "read", title: "Millions of small steps", body: [
      "Take one step for all of them, then add up the pulls again. A computer does millions of such steps in a second. This is how paths of planets and spacecraft are calculated, and how this site's simulations work too.",
      "Accuracy is cheap as well. With speeds from the middle of the step, half the step leaves a quarter of the error, and a tenth of the step leaves a hundredth. We say that the error goes as the square of the step. So a thousand times as many steps leave a millionth of it, because 1,000 × 1,000 is a million.",
      "What it needs is where everything is now, how it moves now, and the rule of force. The idea of Newton's laws is that this is enough.",
    ] },
    { kind: "work", title: "How much work is a good answer?", body: [
      "How many steps do you really need? Try one planet on a circle, once around, with G M = 1 and r = 1. Its speed is then 1.",
    ], lines: [
      { do: "2π / 0.1 = 63 steps", why: "The way around is 2π long, about 6.28. In a step of 0.1 the planet moves 0.1 along." },
      { do: "With 63 steps it misses by 2%", why: "We let a computer try it. With speeds from the middle of each step, the planet then misses its starting point by about 2% of its distance from the Sun." },
      { do: "0.02 / 0.000000001 = 20 million", why: "2% is 0.02. Say you want to miss by only one part in a billion, and that is 0.000000001. So you ask for 20 million times better." },
      { do: "√20,000,000 = about 4,500", why: "The error goes as the square of the step, so take the square root: the steps must be about 4,500 times as small.", ask: "Must the steps be 20 million times as small?" },
      { do: "63 × 4,500 = about 280,000 steps", why: "Instead of 63 you need about 280,000 for one trip." },
    ], end: "That sounds like a lot. Whether it is depends on what one step costs, and we will come to that." },
    { kind: "number", question: "With 63 steps around the circle, the planet misses its starting point by 2% of its distance from the Sun. How many steps bring that down to 0.0002%?", answer: 6300, unit: "steps", hint: "How many times smaller must the error be? The step shrinks by the square root of that.", why: "The error must be 10,000 times smaller, and √10,000 = 100. So 100 times as many steps will do: 6,300. With 10,000 times as many you would work a hundred times harder than you need to." },
    { kind: "work", title: "What does one step cost?", body: [
      "Take the Sun and all eight planets, once around for the Earth, with the 280,000 steps that keep the error to one part in a billion. In every step we need the pull between any two of the bodies.",
    ], lines: [
      { do: "9 × 8 / 2 = 36 pairs", why: "There are 9 bodies, and each has 8 others. But that counts each pair twice, once from either side. The two pull on each other equally hard, so once is enough." },
      { do: "36 × 20 = about 700 multiplications", why: "Each pair needs its distance and its pull, some 20 multiplications. That is about 700 for a step." },
      { do: "700 × 280,000 = about 200 million", why: "This is for the whole trip." },
      { do: "200 million × 10 s = 2,000 million seconds", why: "Now with pencil and paper, at one every ten seconds and without sleep." },
      { do: "2,000 / 31.6 = 63 years", why: "A year has 31.6 million seconds. So you would need more than 60 years.", ask: "How many years is that?" },
    ], end: "A phone does it in about a second. That is why astronomers of the past worked so hard to find formulas, and why we can now let the steps do the work." },
    { kind: "read", title: "Where the recipe ends", body: [
      "Two honest limits. In some systems tiny errors at the start grow quickly, so that far predictions fail. Stand a pencil on its tip and let go. Which way it falls hangs on a tilt far too small to measure. The weather is like that too, and so is a crowd of stars that pass close to each other.",
      "And very fast things and very small ones, such as electrons in atoms, follow other laws, which come later in this course.",
    ] },
    { kind: "read", title: "Halley's question", body: [
      "The steps follow one planet from one start. For another start you must do them all again. What they can never tell you is something about all orbits at once. For that we need a proof.",
      "In 1684 the astronomer Edmond Halley asked Newton what path a planet takes if the pull of the Sun weakens as 1/r². An ellipse, Newton answered at once. How did he know? He had calculated it. But he could not find the sheet of paper, and promised to work it out again. What he sent to Halley grew into the book that holds his three laws and his law of gravity.",
      "The question can be asked in two directions. If the pull goes as 1/r², must the path of a planet that comes back be an ellipse? (One that starts too fast flies off for good, as you saw.) And if the path is an ellipse with the Sun at one pin and equal areas in equal times, must the pull go as 1/r²? The answer is yes both times. So Kepler's ellipse and Newton's pull are one and the same fact, seen from two sides. If you went deeper with us, you have seen the first proof. The second comes now.",
    ] },
    { kind: "work", title: "Going deeper: from the ellipse back to 1/r²", body: [
      "Now the other way around. Kepler knew the ellipse and the equal areas, and the pull was the riddle. So start with r + e x = D and a steady h, and forget the pull. Remember the letters: D and e are fixed numbers, h is twice the area swept in each second, and r′ is how fast r changes. We look for vx. Its rate is the acceleration, and that tells us the pull.",
    ], lines: [
      { do: "r′ = −e vx", why: "In r + e x = D the left side never changes, so its rate is zero: r′ + e vx = 0." },
      { do: "x vx + y vy = −e r vx", why: "And r r′ is x vx + y vy, as before. That came from r² = x² + y². Now put in r′." },
      { do: "x vy − y vx = h", why: "This is the steady area. So we have two equations that hold vx and vy. We want vx alone, so vy must go." },
      { do: "x² vx + x y vy = −e r x vx", why: "Multiply the first by x." },
      { do: "x y vy − y² vx = h y", why: "Multiply the second by y. Now both hold x y vy." },
      { do: "r² vx = −e r x vx − h y", why: "Subtract, and x y vy is gone. On the left you get x² + y² times vx, and that is r² vx.", ask: "Subtract the second from the first. Which piece disappears?" },
      { do: "(r + e x) vx = −h y / r", why: "Collect the pieces with vx on the left and divide by r. The bracket is D." },
      { do: "vx = −(h / D) y / r", why: "Divide by D. Now vx stands alone." },
      { do: "ax = −(h² / D) x / r³", why: "ax is the rate of vx. And the rate of y / r is h x / r³, which we found without knowing the pull." },
    ], end: "In the same way ay is −(h² / D) y / r³. Together they are a pull straight at the Sun, and its size is a fixed number divided by r². No circles were needed." },
    { kind: "work", title: "Going deeper: the area of an ellipse", body: [
      "The third pattern comes along too. It is about the time for one trip. The line to the Sun sweeps ½ h in each second, so we only need to know how large the whole ellipse is.",
      "Count across from the middle between the pins, X = x + c. The middle is c to the left of the Sun, and c is e a. The sketch shows the ellipse inside a circle whose radius is a.",
    ], sketch: {
      kind: "free", after: 2, shows: "An ellipse inside a circle with the same middle and the radius a. At the distance X to the right of the middle a thin upright strip is cut out of both. In the ellipse the strip is shorter",
      points: { M: [0, 0], S: [3, 0], X: [2, 0] },
      parts: [
        { circle: "M", r: 5, dash: true, tone: "blue", name: "circle" }, { circle: "M", r: [5, 4], tone: "orange", name: "ellipse" }, { line: [[-5, 0], [5, 0]], tone: "quiet", weight: "thin", name: "axis" },
        { line: [[1.8, 0], [2.2, 0], [2.2, 4.49], [1.8, 4.665]], closed: true, fill: true, tone: "blue", weight: "thin", name: "circle, strips" }, { line: [[1.8, 0], [2.2, 0], [2.2, 3.592], [1.8, 3.732]], closed: true, fill: true, tone: "orange", weight: "thin", name: "ellipse, strips" }, { span: "M X", away: -18, label: "X", name: "X" }, { arrow: ["M", [-3.536, 3.536]], tone: "blue", weight: "thin", label: "a", name: "circle" },
        { text: "y", at: [1.35, 1.9], tone: "orange", name: "ellipse" }, { dot: "M", name: "middle" }, { text: "middle", at: [-1.4, -0.6], name: "middle" }, { thing: "sun", at: "S", size: 0.8, name: "sun" },
      ],
    }, lines: [
      { do: "r = a − e X", why: "Put x = X − e a into r = D − e x. That gives D − e X + e² a. And D is a − e² a, so only a and −e X are left." },
      { do: "y² = r² − x² = (a − e X)² − (X − e a)²", why: "Pythagoras, with both sides written in X." },
      { do: "y² = a² + e² X² − X² − e² a²", why: "Multiply out. Both squares hold −2 a e X, so the pieces with X alone cancel." },
      { do: "y² = (1 − e²) (a² − X²)", why: "Multiply this out, and you get the line before." },
      { do: "Circle of radius a: height² = a² − X²", why: "For comparison: on a circle Pythagoras says X² + height² = a².", ask: "How high is a circle of radius a at the place X?", point: ["circle", "X"] },
      { do: "Every height is √(1 − e²) times that of the circle", why: "So the ellipse is that circle with every height shrunk by the same factor.", point: ["ellipse", "circle"] },
      { do: "Area = π a² √(1 − e²)", why: "Cut both into thin upright strips. Each strip shrinks by this factor, so the whole area does too. The area of the circle is π a².", point: ["strips"] },
    ] },
    { kind: "work", title: "Going deeper: the third pattern", body: [
      "Now we know the whole area, and how much of it is swept in each second. How long does one trip take?",
    ], lines: [
      { do: "½ h T = π a² √(1 − e²)", why: "In one trip, of time T, the line to the Sun sweeps all of it, ½ h in each second." },
      { do: "h² T² = 4π² a⁴ (1 − e²)", why: "Multiply by 2 and square both sides. The root is gone." },
      { do: "h² = G M D = G M a (1 − e²)", why: "D was h² / (G M), and D is also a (1 − e²)." },
      { do: "T² = 4π² a³ / (G M)", why: "Put h² in and divide by it. The bracket cancels, and so does one a.", ask: "What stands on both sides now?" },
      { do: "T² = a³", why: "Count in years and Earth distances, and this is Kepler's rule. For the Earth T and a are both 1, so the fixed number in front must be 1 as well." },
      { do: "a is the average of a (1 − e) and a (1 + e)", why: "The a is the same as his, too: the average of the nearest distance and the farthest." },
      { do: "1.78 × √1.78 = 2.37 years", why: "Ours has a = 1.78 Earth distances. T is the root of a³, and that is a × √a. Those are the 28 months of the computer." },
    ], end: "The e has dropped out. So a long thin orbit takes just as long as a circle with the same a." },
  ],
  recap: [
    "With no overall force, a thing keeps its speed and direction. Force is what changes motion.",
    "Force equals how quickly momentum, p = m v, changes. With a fixed mass that is F = m a. F is the total of all the forces on the thing.",
    "Mass is resistance to change and is the same everywhere. Weight is a force.",
    "Each direction works by itself: Fx = m ax, Fy = m ay, Fz = m az.",
    "The law needs rules for the forces, such as m g near the ground and −k x for a spring.",
    "Position and velocity now, plus the rule of force, give the next moment. Many small steps give the whole motion.",
    "The same steps make a spring swing and a planet draw an ellipse. The ellipse can be proved from the 1/r² pull, and the 1/r² pull from the ellipse.",
    "What comes next: forces always come in equal and opposite pairs. The next lesson finds out what must therefore stay the same in every crash.",
  ],
};
