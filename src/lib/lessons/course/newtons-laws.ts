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
      "Push a book across a table and let go, and it stops. That happens to everything we push, so for most of history it looked like a law of nature: things that move come to rest unless something keeps pushing them.",
      "Galileo suspected that the surface was to blame. Give the book the same push on a smoother table and it slides farther, and on ice it goes farther still. Your hand did the same thing each time, so the only difference is how much the surface rubs against the book and eats away at its speed.",
      "Then he took the idea all the way. If less rubbing lets the book go farther, what would it do with no rubbing at all? Nothing would be left to slow it down, so it would never stop.",
      "That means we had it backwards. Things don't need a force to keep moving, because they do that by themselves. A force is what changes their motion. Friction and air are forces too, and they're acting on nearly everything around us, so we stop noticing them and think that things slow down on their own.",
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
      "Newton made this his first law: if no overall force acts on a thing, it keeps moving in a straight line at the same speed, and if it's at rest, it stays at rest.",
      "The word “overall” matters, because several forces can act at once and cancel. In a tug of war between two evenly matched teams, both sides pull hard on the rope and it goes nowhere.",
      "But why a straight line? Suppose the thing curved off to the left. The mirror image of that path, curving to the right, would make just as much sense, so something would have to decide between them. With nothing acting on the thing, there's nothing to decide it, and it goes straight ahead.",
    ], sketch: {
      kind: "free", after: 3, shows: "A thing seen from above. An arrow leads straight ahead. Two dotted paths curve away from it, one to the left and one to the right, and they are mirror images of each other",
      parts: [
        ...[-1, 1].map((side): Part => ({ line: [[0, 0.5], [0.09 * side, 1.2], [0.42 * side, 1.95], [1.05 * side, 2.65], [1.95 * side, 3.1]], smooth: true, dash: true, tone: "quiet", name: side < 0 ? "left" : "right" })),
        { text: "left?", at: [-2.45, 3.1], name: "left" }, { text: "right?", at: [2.5, 3.1], name: "right" }, { arrow: [[0, 0.35], [0, 3.2]], tone: "orange", weight: "thick", name: "straight" }, { text: "straight ahead", at: [0, 3.6], tone: "orange", name: "straight" }, { thing: "ball", at: [0, 0], size: 0.7, name: "thing" },
      ],
    } },
    { kind: "ask", question: "A spacecraft is coasting far from any star with its engine off. What happens to its speed?", answer: 1, options: [
      { text: "It slowly drops", why: "Something would have to push against it, and out there almost nothing does." },
      { text: "It stays the same", why: "Right. With no force on it, nothing changes its motion." },
      { text: "It stops when the fuel runs out", why: "The spacecraft only needs fuel to change its motion. It doesn't need any to keep going." },
    ] },
    { kind: "read", title: "How much does a force change?", body: [
      "The first law tells us what happens when there's no force. The second tells us exactly what a force does, but to state it we need a way to say how much motion a thing has.",
      "Speed alone won't do. A rolling truck is much harder to stop than a shopping cart rolling at the same speed, so mass has to count too. Mass, m, is how much a thing resists having its motion changed, whether you're speeding it up, slowing it down or turning it. Another word for that resistance is inertia.",
      "How do we combine the two? Say it takes one hand to stop a rolling cart. Two carts tied together take both hands, so twice the mass means twice as much motion to get rid of. Twice the speed does too, because one hand pushing just as hard now has to push for twice as long.",
      "We want a quantity that doubles when either one doubles, and mass times velocity does that. It's called momentum:",
      "p = m v",
      "That's the gold bar in the drawing. A 2 kg ball moving at 3 m/s has a momentum of 2 × 3 = 6, in units of kilogram meters per second, kg·m/s.",
    ], sketch: {
      kind: "free", after: 5, shows: "Three rows. One cart with the velocity v has a bar of momentum. Two carts tied together with the same velocity have a bar twice as long. One cart with twice the velocity has the same long bar",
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
      "Now we can say what a force does. It changes the momentum, and the stronger the force, the faster the change:",
      "F = dp/dt",
      "The d means what it did in the last lesson. dp is a tiny change in momentum and dt is the tiny time it takes, so the force is how fast the momentum is changing.",
      "Say a ball has a momentum of 6, and a tenth of a second later it has 7. It gained 1 in 0.1 seconds, so the force on it was 1 / 0.1 = 10.",
      "The unit of force is the newton, N. One newton changes the momentum by 1 kg·m/s every second. That isn't much, about the weight of an apple in your hand.",
      "The first law is hiding inside this one. F is the overall force, so when it's zero, dp/dt is zero too, and the momentum stays exactly what it was.",
    ], sketch: {
      kind: "free", after: 4, shows: "Two bars. The upper one is the momentum now, 6 long. The lower one is the momentum 0.1 seconds later. It is longer by a piece of 1, which is dp",
      parts: [
        { text: "now", at: [-1.35, 0.4], name: "now" }, box(0, 0, 6, 0.8, "blue", "now"), { text: "p = 6", at: [3, 0.4], tone: "blue", name: "now" },
        { text: "0.1 s later", at: [-1.35, -1.1], name: "later" }, box(0, -1.5, 6, 0.8, "blue", "later"), { text: "6", at: [3, -1.1], tone: "blue", name: "later" }, box(6, -1.5, 1, 0.8, "orange", "gain"), { text: "1", at: [6.5, -1.1], tone: "orange", name: "gain" }, { text: "dp", at: [6.5, -0.28], tone: "orange", name: "gain" },
      ],
    } },
    { kind: "work", title: "From momentum to acceleration", body: [
      "Most things keep the same mass while you push them, and then the second law takes a simpler form, the one you'll use most. We'll get it from F = dp/dt and then try it on a 2 kg block that's pushed with 10 N.",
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
      { do: "dp = m dv", why: "Momentum is m times v. If the mass stays the same, only the velocity can change, so the change in momentum is the mass times the change in velocity. A 2 kg ball that gets 3 m/s faster gains 2 × 3 = 6." },
      { do: "F = m dv/dt", why: "Divide by the short time dt. On the left that makes dp/dt, which is the force, and on the right m is a fixed number that just stays in front." },
      { do: "dv/dt = a", why: "That's how we defined acceleration in the last lesson.", ask: "What do we call the change in velocity per second?" },
      { do: "F = m a", why: "Put a in, and we have the law the way most people know it." },
      { do: "a = F / m", why: "Solving for a shows what a force does to a thing. If you push harder, it speeds up faster, and if it has more mass, it speeds up more slowly." },
      { do: "10 / 2 = 5, 20 / 2 = 10, 10 / 4 = 2.5", why: "Our block, with 10 N on 2 kg, gains 5 m/s every second. Double the force and that doubles. Go back to 10 N but double the mass, and you get only half.", point: ["one", "+gain", "+two", "+three"] },
      { do: "1 N on 1 kg gives 1 m/s²", why: "This is another way to say what a newton is: the force that gives 1 kilogram an acceleration of 1 m/s²." },
    ], end: "Keep in mind that F = m a assumes the mass stays the same. A rocket gets lighter as it burns its fuel, so for that one we'll go back to momentum in the next lesson." },
    { kind: "work", title: "Work one through: a sprinter", body: [
      "A 60 kg sprinter goes from rest to 9 m/s in 3 seconds, speeding up evenly. How large is the force that drives her forward?",
      "We'll work it out twice, first with momentum and then with acceleration.",
    ], lines: [
      { do: "At the end: p = 60 × 9 = 540 kg·m/s", why: "This is her momentum at full speed. She started with none, because she was standing still." },
      { do: "540 / 3 = 180 kg·m/s in every second", why: "It took her 3 seconds to build that up, and since she speeds up evenly, every second adds the same amount." },
      { do: "F = 180 N", why: "The momentum gained per second is the force, and 1 kg·m/s per second is 1 newton." },
      { do: "a = 9 / 3 = 3 m/s²", why: "Now with acceleration, which we're allowed to use because her mass doesn't change.", ask: "How much velocity does she gain in each second?" },
      { do: "F = 60 × 3 = 180 N", why: "F = m a gives the same force." },
      { do: "60 × 9 / 3 = 180, either way", why: "It had to, because both calculations are 60 × 9 / 3 done in a different order." },
    ], end: "Use momentum when you know the speeds before and after, and F = m a when you know the acceleration." },
    { kind: "number", question: "What force gives a 4 kg box an acceleration of 3 m/s²?", answer: 12, unit: "N", hint: "Use F = m a.", why: "4 × 3 = 12 N. Each kilogram needs 3 N, and there are four of them." },
    { kind: "number", question: "A 1,200 kg car at 20 m/s brakes evenly to a stop in 5 seconds. How large is the braking force?", answer: 4800, unit: "N", hint: "Its momentum is 1,200 × 20, and all of that has to go in 5 seconds.", why: "24,000 / 5 = 4,800 N. If the car hit a wall and stopped in a tenth of a second, the force would be 50 times as large. That's why cars have airbags and fronts that crumple. They make the stop take longer." },
    { kind: "read", title: "Mass is not weight", body: [
      "In everyday life we use the two words as if they meant the same thing, but they don't. Weight is a force, the pull of gravity on a thing. Mass is how hard it is to change the thing's motion.",
      "You'd notice the difference on the Moon. A hammer there weighs only a sixth of what it does here, because the Moon pulls on it less. But swing it sideways, where gravity neither helps nor gets in the way, and it takes just as much effort to get going and hits the nail just as hard.",
      "You could even measure mass with no gravity at all. Whirl things around on a string, always in the same circle and at the same speed. The harder you have to hold on, the more mass there is at the other end.",
      "That works because a thing moving in a circle has the acceleration v²/r, as we found in the lesson on gravity. If the circle and the speed are always the same, so is the acceleration, and then F = m a says that twice the mass takes twice the pull.",
    ], sketch: {
      kind: "pair", after: 2, names: ["On the Earth", "On the Moon"],
      left: { kind: "free", shows: "A hammer on the Earth. A long arrow down is its weight, and an arrow to the right is the push that swings it", parts: hammer(1.8) },
      right: { kind: "free", shows: "The same hammer on the Moon. Its weight is only a sixth as large, but the push that swings it just as fast is as large as on the Earth", parts: hammer(0.3) },
    } },
    { kind: "read", title: "Two things taken for granted", body: [
      "We've slipped in two assumptions without saying so. Both sound obvious, and both are very nearly true, but the only way to be sure of things like that is to measure.",
      "The first is that two equal blocks together have exactly twice the mass of one. How could they not? Well, mix a liter of water with a liter of pure alcohol and you get a little less than two liters, because the small molecules slip in between the bigger ones. So putting two things together doesn't always double what you had. For mass we have to check, by pushing one block and then both of them with the same force, and seeing whether the acceleration drops to exactly half.",
    ] },
    { kind: "read", title: "Is momentum exactly m v?", body: [
      "The second assumption is that momentum is exactly m v, with the same m no matter how fast the thing goes. For cars, balls and planets you'll never notice anything wrong with that, but near the speed of light it fails badly.",
      "You can see it by pushing a particle with a steady force. By the second law its momentum grows by the same amount every second, for as long as you keep pushing. If momentum were just m v, the velocity would grow the same way, like the dotted blue line in the drawing, and sooner or later the particle would pass the speed of light. It never does. The measured speed creeps closer and closer to that limit while the momentum goes on growing.",
      "So up there, momentum has to be something more than m v. We'll find out what it is in the lesson on relativistic energy and momentum.",
    ], sketch: {
      kind: "curves", after: 2, x: [0, 4], y: [0, 1.9], names: ["time", "speed"],
      curves: [{ of: "x", to: 1.85, dash: true, tone: "blue", name: "mv" }, { of: "x / sqrt(1 + x^2)", tone: "orange", name: "measured" }], levels: [{ y: 1, label: "speed of light", tone: "gold" }],
      also: [{ text: "with p = m v", at: [2.45, 1.6], tone: "blue", name: "mv" }, { text: "measured", at: [2.9, 0.77], tone: "orange", name: "measured" }],
    } },
    { kind: "ask", question: "In a space station you have two closed boxes that look the same. One is full of lead, the other of foam. Both float. How can you tell which is which without opening them?", answer: 2, options: [
      { text: "You can't, because neither weighs anything there", why: "It's true that a scale wouldn't help. But mass shows up whenever you try to change a motion, with or without weight." },
      { text: "Let go of them and see which one falls", why: "Neither one falls to the floor, because the station and everything in it are already falling around the Earth together." },
      { text: "Shake them and feel which one resists more", why: "Right. The lead is harder to get moving and harder to stop, because inertia doesn't depend on gravity. Astronauts measure their own mass this way, on a seat that swings on a spring." },
    ] },
    { kind: "read", title: "Direction matters", body: [
      "Speed tells you how fast something is going. Velocity tells you how fast and in which direction. The second law is about velocity, so a force can change the speed, the direction, or both.",
      "To calculate with directions, we split everything into parts along two axes, x across and y up. (For all of space we'd add a third, z.) A velocity then has two parts, vx and vy, which say how fast the thing is moving across and how fast it's moving up.",
      "How do we get back to the ordinary speed? In a very short time Δt the thing moves vx Δt across and vy Δt up. Those are the short sides of a right triangle, and the distance it really covers, v Δt, is the long side. So Pythagoras gives us v = √(vx² + vy²).",
      "Forces split the same way, into Fx and Fy. When you pull a sled with a slanted rope, you drag it forward and also lift it a little. Two helpers, one pulling straight ahead with Fx and the other straight up with Fy, would do exactly what you do with F.",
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
    { kind: "read", title: "Each direction by itself", body: [
      "Here's what makes those parts so useful. Each direction obeys the law by itself, as if the others weren't there:",
      "Fx = m ax, Fy = m ay, Fz = m az",
      "A push across changes only the motion across, and a push up changes only the motion up. One law has turned into three.",
      "We believe this because we've seen it. In the last lesson one ball was dropped while another was shot off sideways from the same height, and they landed together. If you compare them moment by moment, they're always at the same height. The sideways motion made no difference to the fall.",
      "There's one thing to be careful about. The size of the force across can depend on where the thing is in the other direction too. The Sun's pull on a planet gets weaker with distance, and the distance depends on both x and y. But once you know how large the force across is right now, all it does is change the motion across. We'll need that when we get to the planets.",
    ], sketch: {
      kind: "free", after: 4, shows: "Two balls at five moments with equal times between them. One is dropped and falls straight down. The other is shot off sideways from the same height. A horizontal dotted line joins the two at each moment, down to the ground",
      parts: [
        ...[1, 2, 3, 4].map((i): Part => ({ line: [[-1, -0.25 * i * i], [1.5 * i, -0.25 * i * i]], dash: true, tone: "quiet" })),
        { ground: [[-1.8, -4.2], [7, -4.2]] }, { curve: "-0.25 (x / 1.5)^2", from: 0, to: 6, tone: "blue", name: "shot" }, { line: [[-1, 0], [-1, -4]], tone: "gold", weight: "thin", name: "dropped" },
        ...[0, 1, 2, 3, 4].flatMap((i): Part[] => [{ dot: [-1, -0.25 * i * i], tone: "gold", size: 1.5, name: "dropped" }, { dot: [1.5 * i, -0.25 * i * i], tone: "blue", size: 1.5, name: "shot" }]),
        { text: "dropped", at: [-1.1, 0.6] }, { text: "shot off sideways", at: [2.4, 0.6] },
      ],
    } },
    { kind: "work", title: "Work one through: a push on a slant", body: [
      "A 2 kg puck glides east over smooth ice at 5 m/s. For 2 seconds someone pushes it at a slant, with a force that has a part of 1 N to the east and a part of 8 N to the north. How fast is the puck moving afterward? (In the drawing, east is to the right and north is up.)",
    ], sketch: {
      kind: "pair", after: 1, names: ["The push", "The velocity"],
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
      { do: "East: ax = 1 / 2 = 0.5 m/s²", why: "We take one direction and forget about the other. Only the 1 N acts toward the east, and a = F / m.", point: ["left.pushEast"] },
      { do: "vx = 5 + 0.5 × 2 = 6 m/s", why: "The puck was already moving east at 5 m/s, and it gains 0.5 m/s in each of the 2 seconds.", point: ["left.pushEast", "right.before", "+right.east"] },
      { do: "North: ay = 8 / 2 = 4 m/s²", why: "Now we do the same for north, where only the 8 N counts.", point: ["left.pushNorth"] },
      { do: "vy = 0 + 4 × 2 = 8 m/s", why: "It wasn't moving north at all before the push, so all of this is new.", point: ["left.pushNorth", "+right.north"] },
      { do: "v = √(6² + 8²) = √100 = 10 m/s", why: "The two parts are at right angles, so we combine them with Pythagoras. Adding them to get 14 would only work if they pointed the same way.", ask: "Is the puck now going at 6 + 8 = 14 m/s?", point: ["right.east", "right.north", "+right.speed"] },
    ], end: "We solved two separate problems, each along a straight line, and joined the answers only at the end. Every problem with directions can be done like that." },
    { kind: "number", question: "A puck slides east over smooth ice at 4 m/s. A stick gives it a push to the north until it also has 3 m/s northward. What is its speed now?", answer: 5, unit: "m/s", hint: "The push is to the north, so the 4 m/s to the east doesn't change. The two parts are at right angles.", why: "√(4² + 3²) = √25 = 5 m/s, in a direction between east and north." },
    { kind: "ask", question: "A satellite circles the Earth at a perfectly steady speed. Is there an overall force on it?", answer: 0, options: [
      { text: "Yes, because its direction keeps changing", why: "Right. The Earth's pull is always at right angles to the motion, so it keeps turning the velocity without changing the speed. With no force, the satellite would fly off in a straight line." },
      { text: "No, because its speed is steady", why: "The speed is steady, but the velocity isn't, because its direction keeps changing. With no overall force the path would be straight." },
      { text: "No, because gravity is balanced by an outward force", why: "If something canceled gravity, the total would be zero and the satellite would go off in a straight line. The only force on it is the Earth's pull, and nothing balances that." },
    ] },
    { kind: "read", title: "A law with a gap in it", body: [
      "Try using F = m a to predict how a plum falls, and you get stuck right away, because you don't know F. The law tells you what a force does, but it doesn't tell you how big any force is.",
      "So is F just another name for m a? If we stopped here, it would be. What makes the law worth having is that it tells us where to look. Whenever something's motion changes, there's a cause, and we can hunt for a rule that says how strong it is. How hard does a spring pull when you stretch it this far? How hard does the Sun pull from that distance?",
      "Those rules have to come from experiments, one for each kind of force. But once we have one, we can turn things around. We work out the force first, and from that we predict a motion nobody has watched yet.",
      "Newton supplied two pieces himself. One is his law of gravity. The other is true of every force: forces come in pairs. When one thing pushes another, the second pushes back on the first just as hard, in the opposite direction. That's his third law, and the next lesson grows out of it.",
    ] },
    { kind: "work", title: "Gravity near the ground", body: [
      "The simplest force rule is the one for gravity near the ground. Let's put it into the law and see how things have to fall.",
    ], sketch: {
      kind: "pair", after: 1, names: ["1 kg", "5 kg"],
      left: { kind: "free", shows: "A ball of 1 kilogram that falls. The pull on it is 9.8 newtons", parts: falling(1) },
      right: { kind: "free", shows: "A ball of 5 kilograms that falls. The pull on it is 49 newtons, five times as large. The dotted arrow of the acceleration is as long as that of the light ball", parts: falling(5) },
    }, lines: [
      { do: "F = m g, downward, with g = 9.8 m/s²", why: "By the law of gravity, the Earth pulls on a mass m with G M m / R². G is a constant of nature, M is the Earth's mass and R is its radius. Everything around us is about one radius from the center, so G M / R² is the same number for all of it, and we call that number g.", point: ["left.pull", "right.pull"] },
      { do: "m g = m a", why: "Put that force into F = m a. The left side is how hard gravity pulls, and the right side is what the pull does." },
      { do: "a = g", why: "The mass cancels. On the left it says how hard the thing is pulled, and on the right it says how hard the thing is to move, and it's the same number both times.", ask: "What happens to m if we divide both sides by it?", point: ["+left.a", "+right.a"] },
      { do: "1 kg: 9.8 / 1 = 9.8. And 5 kg: 49 / 5 = 9.8", why: "Check it with a = F / m. The heavy ball is pulled 5 times as hard, but there's 5 times as much to move.", point: ["left.pull", "right.pull", "left.ball", "right.ball", "left.a", "right.a"] },
    ], end: "So everything falls with the same acceleration, as long as the air doesn't get in the way." },
    { kind: "ask", question: "The Earth pulls ten times as hard on a 10 kg rock as on a 1 kg rock. Why doesn't the heavy one fall ten times as fast, if air does not matter?", answer: 1, options: [
      { text: "Gravity really pulls the same on both", why: "Hold them and you'll feel the difference. The pull on the heavy one is ten times as large." },
      { text: "It's also ten times as hard to speed up", why: "Right. Ten times the force on ten times the mass gives the same acceleration." },
      { text: "It does fall ten times as fast, but over short drops you can't see it", why: "You'd see it easily. In a drop of 5 m, one would land after 1 second and the other after about a third of a second." },
    ] },
    { kind: "work", title: "A throw, one direction at a time", body: [
      "Now let's throw a ball and forget about the air. It leaves your hand with vx = 10 m/s and vy = 19.6 m/s, counting up as plus, and we'll follow those two parts separately. (They're also called components.) What happens next?",
    ], sketch: {
      kind: "free", shows: "The path of a thrown ball, up to the right and down again, with the parts of its velocity across and up at the start and after 1, 2 and 4 seconds",
      points: { h: [0, 0], p1: [10, 14.7], p2: [20, 19.6], p4: [40, 0] },
      parts: [
        { line: [[-1, 0], [46, 0]], dash: true, tone: "quiet", weight: "thin", name: "level" }, { text: "height of your hand", at: [21, -2.4], name: "level" }, { curve: "1.96 x - 0.049 x^2", from: 0, to: 40, tone: "quiet", weight: "thin", name: "path" },
        { arrow: ["h", [5, 0]], tone: "blue", label: "vx", side: "below", name: "across" }, { arrow: ["h", [0, 9.8]], tone: "gold", label: "vy", side: "left", name: "start" }, { dot: "h", size: 1.6, name: "path" },
        { arrow: ["p1", [15, 14.7]], tone: "blue", name: "across, one" }, { arrow: ["p1", [10, 19.6]], tone: "gold", name: "one" }, { dot: "p1", size: 1.6, label: "1 s", side: "left", name: "one" },
        { arrow: ["p2", [25, 19.6]], tone: "blue", name: "across, two" }, { dot: "p2", size: 1.6, label: "2 s", side: "below", name: "two" },
        { arrow: ["p4", [45, 0]], tone: "blue", name: "across, four" }, { arrow: ["p4", [40, -9.8]], tone: "gold", name: "four" }, { dot: "p4", size: 1.6, label: "4 s", side: "left", name: "four" },
      ],
    }, lines: [
      { do: "Fx = 0, so ax = 0", why: "Nothing pushes the ball sideways while it's in the air. Your hand did, but only as long as it was touching the ball." },
      { do: "vx never changes", why: "With no acceleration across, vx stays at 10 m/s from beginning to end.", point: ["across"] },
      { do: "Fy = −m g, so ay = −g", why: "Gravity pulls down and we're counting up as plus, which is where the minus sign comes from. The mass cancels, as before." },
      { do: "vy loses 9.8 m/s every second", why: "That's what an acceleration of −9.8 m/s² means.", point: ["start"] },
      { do: "After 1 s: vx = 10 and vy = 9.8 m/s", why: "19.6 − 9.8 = 9.8, so after one second the ball is still rising, half as fast as at the start.", point: ["start", "+one"] },
      { do: "After 2 s: vx = 10 and vy = 0", why: "That's the top. For an instant the ball isn't moving up or down, but it's still moving across.", ask: "When does the ball stop rising?", point: ["+two"] },
      { do: "After 4 s: vx = 10 and vy = −19.6 m/s", why: "In two more seconds it loses another 19.6, and the minus sign says it's now coming down. It has been falling for as long as it was rising, so it's back at the height of your hand, moving as fast as when it left.", point: ["start", "level", "+four"] },
    ], end: "That's the whole theory of throwing. How high the ball goes and how far it flies both follow from these two velocities." },
    { kind: "try", title: "Across and up, separately", body: [
      "This ball also flies without air. The distance follows its motion across, and the height follows its motion up and down. Before you run it, decide what you think pushes the ball forward while it's in the air.",
    ],
      demo: { module: "projectile", params: { angle: 45, speed: 30, airDensity: 0 }, sliders: ["angle", "speed", "mass"] },
      saw: "Nothing pushes it forward. The distance just grows evenly, about 21 m every second, because nothing changes the motion across. The height climbs more and more slowly, stops, and comes back down. At the top the speed isn't zero, it's 21.2 m/s. And changing the mass changes nothing." },
    { kind: "work", title: "Going deeper: where the 21.2 comes from", body: [
      "The ball left at 30 m/s, at 45° to the ground, and at the top it still had 21.2 m/s. Let's see where that number comes from, and then work out where the ball will land.",
    ], sketch: {
      kind: "arrows", after: 1, arrows: [{ label: "30 m/s", name: "start", size: 30, angle: 45 }], split: { of: "start", labels: ["vx", "vy"] }, between: [{ of: ["", "start"], label: "45°" }],
    }, lines: [
      { do: "At the start vx and vy are equal", why: "45° is halfway between level and straight up, so the ball goes up exactly as fast as it goes across.", point: ["along", "across", "angle"] },
      { do: "vx² + vx² = 30² = 900", why: "This is Pythagoras, with 30 as the long side. The two parts are equal, so we can write vx for both.", point: ["start", "along", "across"] },
      { do: "vx = √450 = 21.2 m/s", why: "Half of 900 is 450, and this is its square root. It's also the 21 m that the distance grew every second." },
      { do: "At the top: vy = 0, vx = 21.2 m/s", why: "Gravity has used up the upward part. The part across is untouched, and it's all the speed the ball has left.", ask: "Which of the two parts is still there at the top?", point: ["along"] },
      { do: "Time to the top: 21.2 / 9.8 = 2.16 s", why: "Gravity takes 9.8 m/s off vy every second, so this is how long vy lasts." },
      { do: "Distance: 21.2 × 4.33 = 92 m", why: "Coming down takes as long as going up, so the ball is in the air for 4.33 seconds, moving across at 21.2 m/s the whole time." },
    ], end: "Compare that with the distance in the experiment. One law, used once in each direction, tells you where the ball will land." },
    { kind: "read", title: "Forces that add up to nothing", body: [
      "A book lies on a table. Gravity is pulling it down, and yet it isn't moving. Is the law wrong? No, because the F in the law is the total of all the forces on the book, and the table is pushing up exactly as hard as gravity pulls down. The total is zero, so there's no acceleration.",
      "But how does the table know how hard to push? Think of lying down on a mattress. You sink in, and the deeper you sink, the harder it pushes back. Once it pushes as hard as you weigh, you stop sinking.",
      "A table is a very stiff mattress. The book sinks into it by far less than you could ever see, just until the two forces are equal.",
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
      "Now take a car on a straight road at a steady 100 km/h. The engine turns the wheels, the wheels push backward on the road, and the road pushes the car forward. (You walk the same way, which is why it's so hard on ice, where your foot slips instead of pushing.) Meanwhile the air holds the car back, and so do the tires, because it takes some force to keep squashing the rubber as they roll.",
      "At a steady speed those forces cancel exactly. So why does the car keep going, if nothing is left over to push it? Because it's already moving, and things that move keep moving until some force is left over to change that.",
      "Earlier, while the car was getting faster, the forward push really was the larger one. But the faster the car went, the harder the air held it back, until the two were equal. Since then nothing has changed its speed.",
      "So as far as the law is concerned, steady motion is no different from rest. In both cases the total force is zero.",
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
      { text: "It's larger, since you're going up", why: "That's only true for a moment, while the elevator gets going. If the push stayed larger, you'd keep speeding up." },
      { text: "It's smaller, since the elevator carries you", why: "The floor is how the elevator carries you. If it pushed with less than your weight, you'd be losing upward speed, which is what happens when the elevator slows down near the top." },
      { text: "It's equal, since your speed isn't changing", why: "Right. Your velocity is steady, so there's no acceleration, and the total force is zero whichever way you're moving." },
    ] },
    { kind: "work", title: "Work one through: the elevator sets off", body: [
      "Now the same elevator starts upward, gaining speed at 2 m/s². Your mass is 60 kg. How hard does the floor push on you?",
    ], sketch: {
      kind: "forces", after: 1, on: "person", place: "elevator", moves: { label: "a", angle: 90 }, sum: "total\n120 N",
      forces: [{ label: "588 N", name: "weight", size: 588, angle: -90 }, { label: "", name: "floor", size: 708, angle: 90, tone: "purple" }], also: [{ text: "P = 708 N", at: [2.15, 2.55], tone: "purple", name: "floor" }],
    }, lines: [
      { do: "Gravity: m g = 60 × 9.8 = 588 N, down", why: "First we list every force on you, and only the forces on you. Gravity pulls down.", point: ["weight"] },
      { do: "The floor: P, up", why: "The floor pushes up with a force P, which is what we want to find. Nothing else is touching you, so the list is complete.", point: ["thing"] },
      { do: "Up is plus: total force = P − 588", why: "Next we choose which direction counts as plus. You're gaining speed upward, so let's take up. Then the floor's push is added and gravity is subtracted.", point: ["moves"] },
      { do: "m a = 60 × 2 = 120 N", why: "The total has to equal m a, so let's see how large that is.", point: ["+sum"] },
      { do: "P − 588 = 120, so P = 708 N", why: "Set the total equal to m a and add 588 to both sides.", ask: "Must P be larger or smaller than 588?", point: ["weight", "+floor", "sum"] },
    ], end: "That's why you feel heavy when an elevator starts up. Gravity hasn't changed, but the floor has to hold you up and speed you up at the same time. A bathroom scale only feels how hard it's being pressed, so it would show 708 / 9.8 = 72 kg. The same three steps solve nearly every problem of this kind: list the forces, choose a plus direction, and set the total equal to m a." },
    { kind: "number", question: "You push a 10 kg box across the floor with 50 N. Friction holds it back with 20 N. What is its acceleration?", answer: 3, unit: "m/s²", hint: "The F in the law is the total force, and friction points against your push.", why: "The total is 50 − 20 = 30 N, and 30 / 10 = 3 m/s². If you got 5, you used only your own push, and that would be right only without friction." },
    { kind: "read", title: "A force that keeps changing", body: [
      "The forces we've calculated with so far all stayed the same. A spring is more interesting, because its pull depends on how far you've stretched it. Stretch it twice as far and it pulls back twice as hard. Squeeze it and it pushes instead. As long as you don't stretch it too far, the rule is:",
      "F = −k x",
      "Here x is how far the end is from its resting place, and k is the stiffness of the spring, the number of newtons it takes for each meter. With k = 20 N/m, a stretch of 1 m takes 20 N and a stretch of 0.1 m takes 2 N.",
      "The minus sign says that the force always points back toward rest. Count to the right as plus. If you pull the end to the right, x is positive and F comes out negative, so the force points left. If you squeeze the spring, x is negative, and two minus signs make a plus, so the force points right. One short formula covers both.",
    ], sketch: { kind: "spring", after: 4, shifts: [1, -1], labels: { rest: "rest" } } },
    { kind: "work", title: "The spring in the law", body: [
      "Attach a block of mass m to the spring, on a floor without friction, so that the spring is the only thing pushing it back and forth. What does the law say it will do?",
    ], sketch: {
      kind: "free", after: 1, shows: "A block on a spring at three places: 0.8 meters to the right of rest, then 0.4 meters, then at rest. The arrow of its acceleration points to the left. It is half as long at the second place, and at the third there is none",
      parts: [
        { line: [[0, 0.75], [0, -5.2]], dash: true, tone: "quiet", label: "rest", side: "above", name: "rest" }, ...onSpring(2, 0, "far"), ...onSpring(1, -2.4, "near"), ...onSpring(0, -4.8, "home"),
        ...([[2, 0, "0.8 m", "16 m/s²", "far"], [1, -2.4, "0.4 m", "8 m/s²", "near"]] as const).flatMap(([x, y, way, gain, name]): Part[] => [
          { line: [[0, y - 0.62], [x, y - 0.62]], tone: "gold", weight: "thick", label: way, side: "below", name }, { arrow: [[x, y + 0.72], [x * 0.15, y + 0.72]], tone: "orange", name: `${name}Pull` }, { text: gain, at: [x + 1, y + 0.74], tone: "orange", name: `${name}Pull` },
        ]),
      ],
    }, lines: [
      { do: "m a = −k x", why: "The law says the total force is m a, and the spring's rule says how large that force is." },
      { do: "a = −(k / m) x", why: "Divide both sides by m to get the acceleration by itself." },
      { do: "At x = 0.8 m: a = −20 × 0.8 = −16 m/s²", why: "Say the block has a mass of 1 kg and k = 20 N/m, so k / m is 20. Pull it out 0.8 m and let go. At that moment it's gaining speed to the left at 16 m/s every second.", point: ["far", "+farPull"] },
      { do: "At x = 0.4 m: a = −8 m/s²", why: "The spring is stretched half as far, so it pulls half as hard.", ask: "A moment later the block has moved in to 0.4 m. What is its acceleration there?", point: ["near", "+nearPull"] },
      { do: "At x = 0: a = 0", why: "Here the spring doesn't pull at all. But by now the block is moving fast, so it goes right on through.", point: ["home", "rest"] },
    ], end: "Now we're in trouble. The acceleration depends on where the block is, but where it is depends on all the acceleration it's had so far. Our formula s = ½ a t² can't help, because it only works when the acceleration stays the same. So how can we ever find the motion?" },
    { kind: "try", title: "Watch it first", body: [
      "Before we try to calculate it, let's see what really happens. Run it, then compare a heavy block with a light one, and a soft spring with a stiff one.",
    ],
      demo: { module: "oscillator", params: { springConstant: 20, mass: 1, damping: 0, displacement: 0.8 }, sliders: ["mass", "springConstant"] },
      saw: "The block is fastest in the middle, where the force is zero, and it stops for an instant at the ends, where the force is largest. That feels backwards until you remember that force goes with the change in speed, not with the speed itself. The spring speeds the block up all the way in to the middle and slows it down all the way out again. More mass makes it swing more slowly, because the same force changes its motion less, and a stiffer spring makes it swing faster." },
    { kind: "read", title: "The law as a recipe", body: [
      "How do we find a motion when the acceleration keeps changing? The way out is to read the law as a set of instructions. The acceleration tells you how the velocity will change in the next moment, and the velocity tells you how the position will change. So if we know where the block is now and how fast it's moving, we can work out both a moment later. Then we're in the same situation again, just a little later, and we can do it all again, as many times as we like.",
      "Call the small step of time Δt. Then:",
      "new position = old position + velocity × Δt",
      "new velocity = old velocity + acceleration × Δt",
      "The force rule gives us the acceleration at each new position, and that's all we need.",
      "Strictly speaking, both lines are a little bit wrong, because the velocity and the acceleration change during the step and we're using one value for all of it. But the shorter the step, the less they have time to change. It's the same idea as the thin strips under the speed curve in the last lesson.",
    ], sketch: { kind: "chain", after: 1, cycle: true, steps: ["position", "acceleration", "velocity"], because: ["force rule", "× Δt", "× Δt"] } },
    { kind: "work", title: "Once around the recipe", body: [
      "Take a block on a spring with k / m = 2, so that a = −2 x. Right now it's at 2 m and moving outward at 3 m/s. Where will it be 0.1 seconds from now, and how fast will it be going?",
    ], lines: [
      { do: "3 × 0.1 = 0.3 m", why: "Velocity times time is how far it gets in this step." },
      { do: "New position: 2 + 0.3 = 2.3 m", why: "Add that to the old position." },
      { do: "a = −2 × 2 = −4 m/s²", why: "To find how the velocity changes, we need the acceleration, so we use the force rule at the place where the block was." },
      { do: "−4 × 0.1 = −0.4 m/s", why: "Acceleration times time is how much the velocity changes." },
      { do: "New velocity: 3 − 0.4 = 2.6 m/s", why: "Add that to the old velocity. The spring is holding the block back, so it's a little slower now." },
      { do: "New acceleration: −2 × 2.3 = −4.6 m/s²", why: "The spring is stretched farther now, so it pulls harder. With this we know everything about the new moment, and we can start over.", ask: "What do we need before we can take the next step?" },
    ], end: "Every step is like this one, old value plus change, once for the position and once for the velocity." },
    { kind: "ask", question: "A block is at 1.00 m, moving at 2 m/s. Roughly where is it 0.1 seconds later?", answer: 0, options: [
      { text: "1.20 m", why: "Right. At 2 m/s, it moves 0.2 m in 0.1 seconds." },
      { text: "3.00 m", why: "It would take a full second to go 2 m." },
      { text: "1.02 m", why: "That's only 0.01 seconds of motion." },
    ] },
    { kind: "read", title: "All that counts is now", body: [
      "Look at how little the recipe asks for. It needs the position and the velocity right now, and the rule of force, and those settle everything that happens next. How the block got there, and who let it go, makes no difference.",
      "You do need both, though. A photo of the swinging block shows you where it is, but not whether it's on its way out or on its way back, and those two go on very differently.",
      "This was a completely new kind of knowledge. Before Newton, people could describe how a weight bobs on a spring or where a planet goes. Nobody could start from the forces and show that they had to move that way, and now one short recipe does it for both.",
    ], sketch: {
      kind: "free", after: 2, shows: "The same block on a stretched spring, drawn twice, at the same place to the right of rest. Above, on its way out, its velocity points to the right. Below, on its way back, it points to the left",
      parts: [
        { line: [[0, 0.95], [0, -3.2]], dash: true, tone: "quiet", label: "rest", side: "above", name: "rest" }, ...onSpring(1.5, 0, "out"), ...onSpring(1.5, -2.7, "back"),
        { arrow: [[1.9, 0.78], [3.3, 0.78]], tone: "orange", label: "v", side: "above", name: "out" }, { arrow: [[1.9, -1.92], [0.5, -1.92]], tone: "orange", label: "v", side: "above", name: "back" },
        { text: "on its way out", at: [4.2, 0], name: "out" }, { text: "on its way back", at: [4.2, -2.7], name: "back" },
      ],
    } },
    { kind: "read", title: "Do it by hand", body: [
      "Now let's do it with real numbers. Take a block of 1 kg on a spring of 4 N/m, so that k / m = 4 and a = −4 x. Pull it out to x = 0.5 m and let go. Where is it after 0.1, 0.2 and 0.3 seconds?",
      "First, a small improvement. The velocity changes during each step, so which value should we use to move the block? For the falling stone in the last lesson, the speed at the start of each strip was always too small. The speed in the middle of the step is a much fairer choice. If the block is speeding up, it's too large for the first half and too small for the second, and the two errors nearly cancel.",
    ], sketch: {
      kind: "free", after: 2, shows: "Speed against time during one step. The true speed rises on a slanted line. A horizontal line is drawn at its value in the middle. In the first half the horizontal line lies above the true speed, in the second half below it, by equal triangles",
      parts: [
        { arrow: [[-0.35, 0], [4, 0]], tone: "quiet", weight: "thin", label: "time", side: "below", name: "axes" }, { arrow: [[-0.35, 0], [-0.35, 3.3]], tone: "quiet", weight: "thin", label: "speed", side: "above", name: "axes" },
        { line: [[0, 0.7], [0, 1.8], [1.5, 1.8]], closed: true, fill: true, tone: "orange", weight: "none", name: "more" }, { line: [[1.5, 1.8], [3, 1.8], [3, 2.9]], closed: true, fill: true, tone: "purple", weight: "none", name: "less" },
        { line: [[0, 0], [0, 1.8]], dash: true, tone: "quiet" }, { line: [[3, 0], [3, 2.9]], dash: true, tone: "quiet" }, { line: [[0, 0.7], [3, 2.9]], tone: "gold", name: "true" }, { line: [[0, 1.8], [3, 1.8]], tone: "blue", weight: "thick", name: "middle" }, { dot: [1.5, 1.8], name: "middle" },
        { text: "too large", at: [0.72, 2.12], tone: "orange", name: "more" }, { text: "too small", at: [2.3, 1.45], tone: "purple", name: "less" }, { text: "one step", at: [1.5, 0.32], name: "axes" },
      ],
    } },
    { kind: "read", title: "Two rows of times", body: [
      "So we'll work out positions at 0, 0.1, 0.2 seconds and so on, and velocities halfway between them, at 0.05, 0.15 and 0.25.",
      "The two rows fit together nicely. To move the block from 0.1 to 0.2 seconds, we use the velocity at 0.15, which is the middle of that step. And to take the velocity from 0.05 to 0.15, we need the acceleration in the middle of that stretch, at 0.1 seconds, which is exactly where we know the position.",
      "Positions and velocities take turns like your feet when you walk, each one stepping past the other.",
      "Only the very first velocity is different. We know it at 0, when the block is still at rest, and we want it at 0.05, so it takes half a step.",
    ], sketch: {
      kind: "free", after: 3, shows: "Two rows of dots along a line of time. The positions stand at 0, 0.1, 0.2 and 0.3 seconds, the velocities halfway between them, at 0.05, 0.15 and 0.25. Arcs lead from each dot to the next one in its row, past the dot of the other row",
      parts: [
        ...[0, 1, 2, 3].flatMap((i): Part[] => [{ line: [[2 * i, 0], [2 * i, 1.7]], tone: "quiet", dash: true, weight: "thin" }, { dot: [2 * i, 1.7], tone: "blue", size: 1.8, name: "positions" }, { text: ["0", "0.1 s", "0.2 s", "0.3 s"][i], at: [2 * i, -0.42], name: "positions" }]),
        ...[0, 1, 2].flatMap((i): Part[] => [{ arc: [2 * i + 1, 1.7], r: 0.82, from: 160, to: 20, tip: true, tone: "blue", name: "positions" }, { line: [[2 * i + 1, 0], [2 * i + 1, -1.7]], tone: "quiet", dash: true, weight: "thin" }, { dot: [2 * i + 1, -1.7], tone: "orange", size: 1.8, name: "velocities" }, { text: ["0.05", "0.15", "0.25"][i], at: [2 * i + 1, 0.42], tone: "orange", name: "velocities" }]),
        ...[2, 4].map((x): Part => ({ arc: [x, -1.7], r: 0.82, from: 200, to: 340, tip: true, tone: "orange", name: "velocities" })), { arc: [0.45, -1.7], r: 0.4, from: 180, to: 335, tip: true, tone: "orange", name: "velocities" },
        { arrow: [[-0.6, 0], [6.9, 0]], weight: "thin", tone: "quiet" }, { text: "positions", at: [3, 3.05], tone: "blue", name: "positions" }, { text: "velocities", at: [3, -3.05], tone: "orange", name: "velocities" },
      ],
    } },
    { kind: "work", title: "The first two steps", body: [
      "The rule is a = −4 x, and at 0 seconds the block is at 0.5 m, at rest. Each line fills in one more number on the worksheet.",
    ], sketch: {
      kind: "free", after: 1, shows: "A worksheet with time running to the right from 0 to 0.25 seconds. The top row holds the positions at 0, 0.1 and 0.2, the middle row the accelerations at the same times, and the bottom row the velocities at 0.05, 0.15 and 0.25",
      parts: [
        ...[0, 1, 2].flatMap((i): Part[] => [
          { line: [[2 * i, 3.3], [2 * i, 2.95]], dash: true, weight: "thin", tone: "quiet" }, { line: [[2 * i, 2.25], [2 * i, 1.65]], dash: true, weight: "thin", tone: "quiet" }, { line: [[2 * i + 1, 3.3], [2 * i + 1, 0.4]], dash: true, weight: "thin", tone: "quiet" },
          { text: ["0 s", "0.1", "0.2"][i], at: [2 * i, 3.75], small: true, name: "time" }, { text: ["0.05", "0.15", "0.25"][i], at: [2 * i + 1, 3.75], small: true, name: "time" },
          { text: ["0.5", "0.490", "0.4604"][i], at: [2 * i, 2.6], tone: "blue", name: `x${i}` }, { text: ["−2", "−1.96", "−1.842"][i], at: [2 * i, 1.3], tone: "purple", name: `a${i}` }, { text: ["−0.1", "−0.296", "−0.480"][i], at: [2 * i + 1, 0], tone: "orange", name: `v${i}` },
        ]),
        { text: "t", at: [-1.1, 3.75], name: "time" }, { text: "x", at: [-1.1, 2.6], tone: "blue", name: "rows" }, { text: "a", at: [-1.1, 1.3], tone: "purple", name: "rows" }, { text: "v", at: [-1.1, 0], tone: "orange", name: "rows" }, { line: [[-1.4, 3.3], [5.6, 3.3]], tone: "quiet", weight: "thin", name: "time" },
      ],
    }, lines: [
      { do: "At 0 s: a = −4 × 0.5 = −2 m/s²", why: "The block starts at x = 0.5, and the minus sign says the spring is pulling it back.", point: ["x0", "+a0"] },
      { do: "At 0.05 s: v = 0 − 2 × 0.05 = −0.1 m/s", why: "This is the half step. The block was at rest, and it's been gaining speed for 0.05 seconds.", point: ["a0", "+v0"] },
      { do: "At 0.1 s: x = 0.5 − 0.1 × 0.1 = 0.490 m", why: "The first 0.1 is the velocity in the middle of the step, and the second is the length of the step in seconds.", point: ["x0", "v0", "+x1"] },
      { do: "There a = −4 × 0.490 = −1.96 m/s²", why: "This is a little less than before, because the block is a little closer to its resting place.", point: ["x1", "+a1"] },
      { do: "At 0.15 s: v = −0.1 − 1.96 × 0.1 = −0.296 m/s", why: "The old one is the velocity at 0.05 seconds. We take it a whole step of 0.1 seconds forward, to 0.15.", ask: "From now on the velocity takes whole steps. Which velocity is the old one?", point: ["v0", "a1", "+v1"] },
      { do: "At 0.2 s: x = 0.490 − 0.296 × 0.1 = 0.4604 m", why: "The old position is the one at 0.1 seconds, and we move it with the velocity from the middle of the step.", point: ["x1", "v1", "+x2"] },
      { do: "There a = −4 × 0.4604 = −1.842 m/s²", why: "The force rule again, at the new position.", point: ["x2", "+a2"] },
      { do: "At 0.25 s: v = −0.296 − 0.1842 = −0.480 m/s", why: "The change is 1.842 × 0.1 = 0.1842, and this is the velocity we'll need for the next step.", point: ["v1", "a2", "+v2"] },
    ], end: "It's always the same three moves: the new position, the acceleration there, and the new velocity." },
    { kind: "number", question: "Take the next step. Where is the block at 0.3 seconds?", answer: 0.412, unit: "m", hint: "The old position is 0.4604 m, and the block moves at −0.480 m/s for 0.1 s.", why: "0.4604 − 0.0480 = 0.4124 m. You've just predicted how a real spring moves, using nothing but arithmetic. The exact answer is 0.4127 m." },
    { kind: "try", title: "How small must a step be?", body: [
      "How much did the middle velocity help, and how small do the steps have to be? Here the same block is worked out in two ways. The plain way uses the velocity from the start of each step, and the middle way uses the velocity from the middle. Go from 10 steps per second to 20, and read off how far off each one is after 1 second.",
    ],
      demo: { plot: "smallsteps" },
      saw: "With steps of 0.1 s the plain way goes badly wrong, with swings that keep growing even though nothing feeds them. The middle way is hard to tell from the exact curve. Smaller steps cost more work and improve both, but they improve the middle way more. After 1 second it's off by 1.5 mm with steps of 0.1 s, and by only 0.4 mm with steps of 0.05 s. Half the step leaves a quarter of the error." },
    { kind: "read", title: "Why the plain way swings too wide", body: [
      "Where do those growing swings come from? Watch the block on its way out from the middle. The spring is slowing it down the whole time, so in every step it's fastest at the start. The plain way uses that speed for the whole step, so it carries the block a little too far. Those are the orange pieces in the drawing.",
      "Out there the spring is stretched too far, so it pulls too hard. On the way back in, the block is slowest at the start of each step, so the plain way brings it in too slowly, which gives the pull more time to speed it up. The block passes the middle too fast, and the next swing is wider still.",
      "Each error is small, but they all go the same way, so they pile up.",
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
      "Smaller steps make both ways better, so why does the middle way gain so much more from them? We'll look at the plain way first, and then at the middle way, which is the one in the drawing.",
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
      { do: "Plain way, first step: off by ½ × 2 × 0.1² = 0.01 m", why: "The block starts at rest, so the plain way leaves it sitting there for the whole first step. It should have moved ½ a t², with a = 2 m/s², so the plain way is off by 10 mm." },
      { do: "Half the step: a quarter of that, 2.5 mm", why: "The time is squared in ½ a t², so half the time gives a quarter of the error." },
      { do: "Twice as many steps: 2 × ¼ = ½", why: "But now it takes twice as many steps to cover the same second, and each one brings its own error. So in the end, half the step only cuts the error about in half." },
      { do: "Middle way: only the bend is left", why: "If the speed changed evenly, along a straight line, the speed in the middle would be exactly right. So the only error left comes from the bend in the curve during the step. (The velocities are found the same way, from the acceleration in the middle, so all this is true of them too.)", point: ["left.straight", "left.curve"] },
      { do: "The bend goes with the square of the step", why: "A curve pulls away from a straight line as the square of the distance along it. We saw that with the circle in the lesson on gravity, where d = (v t)² / 2r.", point: ["left.straight", "left.curve", "left.sliver"] },
      { do: "Error of a step: ½ × ½ × ½ = ⅛", why: "On a graph of speed against time, distance is an area, so the error is the area of that thin sliver. With half the step it's half as long and a quarter as tall, which makes an eighth of the area.", ask: "Halve the step. The sliver between the curve and the straight line is then half as long. How tall is it?", point: ["left.sliver", "left.straight", "left.curve", "+right.sliver", "+right.straight", "+right.curve"] },
      { do: "Twice as many steps: 2 × ⅛ = ¼", why: "Again it takes twice as many steps, so half the step leaves a quarter of the error." },
    ], end: "That's what the graph showed. The middle way went from 1.5 mm to 0.4 mm, about a quarter. The plain way went from 31 mm to 18 mm, which isn't half yet, but it gets closer to half as the steps get finer. We say that the error of the middle way goes as the square of the step." },
    { kind: "read", title: "The answer has a name", body: [
      "If you kept going by hand, the block would pass through zero shortly before 0.8 seconds, swing out on the other side, turn around and come back. The numbers you'd get follow a famous curve called the cosine.",
      "Picture a point moving steadily around a circle of radius 1, and look only at how far across it is. It goes from 1 to 0 to −1, then back through 0 to 1. That's the cosine of the angle the point has turned through. For our block:",
      "x = 0.5 cos (2 t)",
      "The cosine swings between 1 and −1, so the 0.5 in front makes the block swing between 0.5 m and −0.5 m. That's how far we pulled it out.",
      "After t seconds the point has turned through the angle 2 t. The 2 comes from our spring and block. It's the square root of k / m, which was 4, so a stiffer spring makes the point go around faster. The angle is measured in radians, where a full turn is 2π, about 6.28. That's an odd number to choose, but there's a good reason for it. On a circle of radius 1, the angle in radians is simply the distance the point has traveled along the circle, and once around is 2π.",
    ], sketch: {
      kind: "free", after: 3, shows: "A circle of radius 1. A point has gone from the right end up along the circle. Straight below it, on the horizontal line through the middle, you can read off how far across it is",
      points: { O: [0, 0], P: [0.825, 0.565], F: [0.825, 0], E: [1, 0] },
      parts: [
        { circle: "O", r: 1, tone: "quiet", name: "circle" }, { line: [[-1.12, 0], [1.12, 0]], tone: "quiet", weight: "thin" }, { arc: "O", r: 1, from: 0, to: 34.4, tone: "blue", weight: "thick", label: "2 t", side: "right", name: "way" }, { line: "O P", name: "radius" }, { line: "P F", dash: true, tone: "quiet" },
        { arrow: "O F", tone: "orange", weight: "thick", label: "cos (2 t)", side: "below", name: "across" }, { angle: "E O P" }, { dot: "P", size: 2, tone: "blue", name: "point" }, { arc: "O", r: 1.13, from: 105, to: 150, tip: true, tone: "ink", name: "circle" },
        ...([[1, "1"], [-1, "−1"]] as const).map(([x, text]): Part => ({ text, at: [1.24 * x, 0], name: "marks" })), { text: "0", at: [-0.12, -0.13], name: "marks" }, { dot: "O" },
      ],
    } },
    { kind: "work", title: "Does the curve match our numbers?", body: [
      "Is this really the curve we found step by step? The dots in the drawing are the four positions you found by hand. Let's put some times into the formula and see. (Your calculator has to be set to radians.)",
    ], sketch: {
      kind: "curves", after: 1, x: [0, 3.9], y: [-0.6, 0.6], names: ["", "x"], curves: [{ of: "0.5 cos(2 x)", to: 3.6, tone: "blue", name: "curve" }],
      alt: "The place x of the block against the time t. The curve starts at 0.5 meters, crosses zero, goes down to −0.5 and comes back to 0.5. Four dots lie on its beginning, at 0, 0.1, 0.2 and 0.3 seconds",
      ticks: { x: [[0.785, "0.785 s"], [3.142, "3.14 s"]], y: [[0.5, "0.5"], [-0.5, "−0.5"]] },
      also: [{ text: "t", at: [3.85, -0.1], name: "axes" }, ...[[0, 0.5], [0.1, 0.49], [0.2, 0.4604], [0.3, 0.4124]].map(([t, x]): Part => ({ dot: [t, x], tone: "orange", name: "hand" }))],
    }, lines: [
      { do: "At 0.3 s the angle is 2 × 0.3 = 0.6", why: "This is the time of your last step.", point: ["hand"] },
      { do: "x = 0.5 × cos 0.6 = 0.5 × 0.8253 = 0.4127 m", why: "By hand you got 0.4124 m, which is off by a third of a millimeter.", point: ["hand", "curve"] },
      { do: "x = 0 at the angle 2π / 4 = 1.571", why: "After a quarter of a turn the point is at the very top of the circle, straight above the center, so the cosine is 0.", ask: "How far has the point turned when it's neither left nor right?" },
      { do: "2 t = 1.571, so t = 0.785 s", why: "This is when the block passes its resting place. It's shortly before 0.8 seconds, as the steps told us.", point: ["curve", "+tick 0.785 s"] },
      { do: "2 t = 2π, so t = π = 3.14 s", why: "One full swing of the block is one full turn of the point, so it takes π seconds.", point: ["curve", "+tick 3.14 s"] },
    ], end: "In fact the curve isn't just close, it's exact. The lesson on the harmonic oscillator shows why. If you differentiate this curve twice, once to get the velocity and once more to get the acceleration, you get −4 x, just what the spring demands." },
    { kind: "work", title: "Going deeper: what a circle has to do with a spring", body: [
      "What does a point on a circle have to do with a spring? You can see it without differentiating anything. Let the point go around a circle of radius 0.5 m, turning 2 radians every second, and watch only its motion across. The block on its spring stays straight below it.",
    ], sketch: {
      kind: "free", after: 1, shows: "A point on a circle of radius 0.5 meters, 0.3 to the right of the middle. Below the circle lies a block on a spring, exactly under the point",
      points: { O: [0, 0], P: [0.3, 0.4], F: [0.3, 0], A: [0.108, 0.144], B: [0.108, 0.4] },
      parts: [
        { circle: "O", r: 0.5, tone: "quiet", name: "circle" }, { line: "P F", dash: true, tone: "quiet", name: "x" }, { line: [[0.3, 0], [0.3, -0.62]], dash: true, tone: "quiet", weight: "thin", name: "block" }, { line: [[0, 0], [0, -0.92]], dash: true, tone: "quiet", weight: "thin", label: "rest", side: "below", name: "block" }, { line: "O P", weight: "thin", name: "radius" }, { text: "0.5 m", at: [-0.12, 0.13], name: "radius" }, { line: "O F", tone: "gold", weight: "thick", label: "x", side: "below", name: "x" },
        { arrow: "P A", tone: "orange", name: "a" }, { text: "a", at: [0.245, 0.2], tone: "orange", name: "a" }, { line: "A B", dash: true, tone: "quiet", name: "ax" }, { arrow: "P B", tone: "purple", name: "ax" }, { text: "ax", at: [0.03, 0.385], tone: "purple", name: "ax" }, { arrow: ["P", [0.1, 0.55]], tone: "blue", label: "v", side: "above", name: "v" }, { dot: "P", size: 1.8, name: "point" }, { dot: "O" },
        { ground: [[-0.95, -0.56], [-0.95, -0.9]] }, { spring: [[-0.95, -0.72], [0.22, -0.72]], turns: 9, name: "block" }, { line: [[0.22, -0.8], [0.38, -0.8], [0.38, -0.64], [0.22, -0.64]], closed: true, fill: true, tone: "blue", name: "block" },
      ],
    }, lines: [
      { do: "v = 2 × 0.5 = 1 m/s", why: "A radian takes you along the circle by the length of one radius, here 0.5 m, and the point covers two of those every second.", point: ["v", "radius", "point"] },
      { do: "Acceleration: v² / r = 1² / 0.5 = 2 m/s²", why: "That's the rule for circles from the lesson on gravity. This acceleration points to the center.", point: ["+a", "point"] },
      { do: "The part of it across is the share x / 0.5", why: "We only want the part across. The line from the point to the center is 0.5 m long and reaches x across, so an arrow along that line reaches across by the same share of its length. If x is 0.3, the share is 0.3 / 0.5, or 60%.", point: ["radius", "x", "a", "+ax"] },
      { do: "ax = −2 × x / 0.5 = −4 x", why: "The minus sign is there because the acceleration points back toward the center. When the point is on the right, it points left.", ask: "Have you seen this rule before?", point: ["ax", "x", "block"] },
    ], end: "That's exactly the rule of our spring. The point and the block both start at 0.5 m with no speed across, and wherever they are, they have the same acceleration across. Since position, velocity and the rule fix everything that comes after, the two can never drift apart, and the formula is exact." },
    { kind: "read", title: "Why we still need the steps", body: [
      "If there's a formula, why did we bother with steps? Because the spring is a lucky case. For most forces there is no neat formula, and the steps work anyway.",
      "Stretch a real spring too far, for example, and its pull no longer follows −k x. Then the cosine is wrong. In the recipe, you change the one line that gives the force and go on as before.",
    ] },
    { kind: "read", title: "Now the planets", body: [
      "Can the same arithmetic take a planet around the Sun? We need what we had for the spring, a rule that gives the acceleration at every position.",
      "Newton's law of gravity supplies it. The Sun pulls on the planet with F = G M m / r², where M is the mass of the Sun, m is the mass of the planet, r is the distance between them and G is the constant that sets the strength of gravity. Set that equal to m a, and the planet's own mass cancels again:",
      "a = G M / r²",
      "We'll let the Sun stand still. A planet does pull back on it just as hard, but the Sun has 333,000 times the mass of the Earth, so the same pull gives it 333,000 times less acceleration.",
      "The recipe works on each direction separately, so we still have to split this pull into a part across and a part up.",
    ] },
    { kind: "work", title: "How much of the pull goes across?", body: [
      "Put the Sun at the center and the planet at x and y. We know how strong the whole pull is. How much of it goes across, and how much goes up or down?",
    ], sketch: {
      kind: "free", after: 1, shows: "The Sun at the center and a planet 12 to the right and 5 up. The distances x, y and r make a large right-angled triangle. The pull on the planet points along r to the Sun, and with its two parts it makes a smaller triangle of the same shape",
      points: { S: [0, 0], F: [12, 0], P: [12, 5], A: [6, 5], T: [6, 2.5] },
      parts: [
        { line: "S F", label: "x", side: "below", name: "x" }, { line: "F P", name: "y" }, { text: "y", at: [12.6, 2.4], name: "y" }, { line: "S P", label: "r", side: "below", tone: "ink", name: "r" }, { angle: "S F P", name: "x, y" },
        { line: "P A T", closed: true, fill: true, tone: "gold", weight: "none", name: "across, down" }, { arrow: "P A", tone: "blue", label: "part across", side: "above", name: "across" }, { arrow: "A T", tone: "gold", label: "part down", side: "left", name: "down" }, { angle: "P A T", name: "across, down" }, { arrow: "P T", tone: "orange", weight: "thick", name: "pull", label: "pull", side: "below" },
        { thing: "sun", at: "S", size: 1.5, name: "sun" }, { thing: "planet", at: "P", size: 0.9, name: "planet" },
      ],
    }, lines: [
      { do: "r = √(x² + y²)", why: "The line from the Sun to the planet is the long side of a right triangle with the short sides x and y.", point: ["x", "y", "r"] },
      { do: "Straight to the right: all of it is across", why: "Let's start with the easy places. When the planet is straight to the right of the Sun, the whole pull goes across. When it's straight above, none of it does.", point: ["sun", "planet"] },
      { do: "In between: the share x / r", why: "In between, the pull points along the line to the Sun, so the triangle of forces has the same shape as the triangle of distances. The part across is to the whole pull as x is to r.", point: ["x", "y", "r", "+pull", "+across", "+down"] },
      { do: "At x = 12, y = 5: r = 13, shares 12/13 and 5/13", why: "Here it is with numbers: 144 + 25 = 169, which is 13². If the whole pull were 26, then 24 of it would go across and 10 would go down." },
      { do: "ax = −(G M / r²) × x / r", why: "This is the whole acceleration times the share across. The minus sign is there because it points back toward the Sun.", ask: "The planet is on the right, so x is positive. Which way must ax point?", point: ["across", "pull"] },
      { do: "ax = −G M x / r³, ay = −G M y / r³", why: "r² times r is r³, and the y part works the same way, with the share y / r.", point: ["across", "down"] },
    ], end: "Don't let the r³ fool you. The pull still weakens as 1/r², and the extra r comes from the share x / r. Notice too that each part depends on both x and y, because r is made of both." },
    { kind: "number", question: "A planet is at x = 3, y = 4, with the Sun at the center, all in the same unit. The Sun gives it an acceleration of 10 mm/s². How large is the part of that along x? Leave out the minus sign.", answer: 6, unit: "mm/s²", hint: "First find the distance, √(3² + 4²). Then take the share x / r of the whole.", why: "r = 5, and 3/5 of 10 is 6 mm/s². The part along y is 4/5 of it, or 8 mm/s²." },
    { kind: "read", title: "A few steps of an orbit", body: [
      "To keep the numbers simple, we'll choose units in which G M = 1. We did the same thing for Kepler's rule, when we counted in years and Earth distances and the constant turned into 1. Here the unit of length is the planet's distance at the start, and the unit of time is whatever makes G M come out as 1. The shape of the path doesn't care which units we use.",
      "Start the planet at x = 1, y = 0, moving straight up at vy = 1.2. Is that fast? A speed of exactly 1 would give a circle, because the turning would need v² / r = 1 and the pull supplies exactly G M / r² = 1. So our planet is 20% too fast for a circle.",
      "We'll take steps of 0.1 and keep the velocities in the middle of the steps, just as we did for the block.",
    ] },
    { kind: "work", title: "The orbit, two steps by hand", body: [
      "With G M = 1, the rule is ax = −x / r³ and ay = −y / r³. We begin at x = 1, y = 0, with vx = 0 and vy = 1.2.",
    ], sketch: {
      kind: "free", after: 1, shows: "The Sun on the left and the planet at a distance of 1 to its right. Two short steps lead up from there. A dotted vertical line shows the path straight up, and the second step already ends a little to the left of it",
      points: { S: [0, 0], a: [1, 0], b: [0.995, 0.12], c: [0.98, 0.239] },
      parts: [
        { line: "S a", tone: "quiet", weight: "thin", label: "r = 1", side: "below", name: "start" }, { line: "S b", tone: "ink", weight: "thin", name: "r" }, { line: [[1, 0], [1, 0.3]], dash: true, tone: "quiet", weight: "thin", name: "straight" },
        { arrow: ["a", [0.74, 0]], tone: "orange", label: "a", side: "below", name: "a0" }, { arrow: ["b", [0.738, 0.089]], tone: "orange", label: "a", side: "above", name: "a1" }, { line: "a b", tone: "blue", name: "move1" }, { line: "b c", tone: "blue", name: "move2" },
        { dot: "a", size: 1.7, tone: "blue", label: "0", side: "right", name: "start" }, { dot: "b", size: 1.7, tone: "blue", label: "0.1", side: "right", name: "move1" }, { dot: "c", size: 1.7, tone: "blue", label: "0.2", side: "right", name: "move2" }, { thing: "sun", at: "S", size: 0.14, label: "Sun", side: "above", name: "sun" },
      ],
    }, lines: [
      { do: "At the start: r = 1, so ax = −1 and ay = 0", why: "The planet is straight to the right of the Sun, so the whole pull goes across.", point: ["start", "+a0"] },
      { do: "After half a step: vx = −1 × 0.05 = −0.05, vy = 1.2", why: "The half step comes first, as before. vy is still 1.2, because nothing is pulling up or down yet." },
      { do: "At 0.1: x = 1 − 0.05 × 0.1 = 0.995 and y = 1.2 × 0.1 = 0.120", why: "The new position is the old one plus velocity times time, once across and once up.", point: ["start", "+move1"] },
      { do: "r = √(0.995² + 0.120²) = √1.0044 = 1.0022", why: "We need the new distance to find the new pull. It's hardly more than at the start.", point: ["+r", "move1"] },
      { do: "ax = −0.988 and ay = −0.119", why: "Now r³ is 1.0044 × 1.0022 = 1.0066, and we divide 0.995 and 0.120 by that. Since the planet has moved up, a little of the pull now points down.", ask: "The planet is now a little above the line. Which part of the pull is new?", point: ["+a1", "move1"] },
      { do: "vx = −0.05 − 0.988 × 0.1 = −0.149", why: "From here on we take whole steps, so this is the velocity at 0.15." },
      { do: "vy = 1.2 − 0.119 × 0.1 = 1.188", why: "The pull has begun to eat away at the upward speed." },
      { do: "At 0.2: x = 0.980 and y = 0.239", why: "0.995 − 0.149 × 0.1 is 0.980, and 0.120 + 1.188 × 0.1 is 0.239. The planet is still climbing, but its path has begun to bend away from the dotted line and toward the Sun.", point: ["+move2", "straight"] },
    ], end: "If you go on like this, the points trace out an ellipse. Nobody told the arithmetic about ellipses. The shape Kepler found in the data comes out of the force by itself." },
    { kind: "try", title: "Let the computer do the steps", body: [
      "This is the same orbit, starting at 1.2 times the speed for a circle. The computer does just what you did, with smaller steps and a more careful way of averaging within each one. Watch the distance and the speed.",
    ],
      demo: { module: "orbit", params: { speed: 35.7, distance: 1 }, sliders: ["speed", "distance", "starMass"] },
      saw: "The planet climbs away and slows down until it's about 2.55 AU from the Sun, moving at 14 km/s. Then it falls back, speeds up, and returns to where it started after about 28 months. That closed oval came from nothing but a = G M / r², one small step after another." },
    { kind: "read", title: "Going deeper: why the path is an ellipse", body: [
      "Is that oval really Kepler's ellipse, or does it just look like one? The rules for derivatives from the last lesson can settle it. (You can skip the steps called “Going deeper” and still follow everything else.)",
      "The law tells us how the velocity changes from moment to moment. But we want the shape of the path, which means a rule connecting x, y and r with no time in it.",
      "Here's the plan. First we find something that stays the same while the planet moves. Then we find something whose rate of change looks just like the pull. Together they give us the planet's velocity at every point, and from that comes a very short rule for the distance r.",
    ] },
    { kind: "work", title: "Going deeper: the area swept each second", body: [
      "First we need something that stays the same. It's x vy − y vx, which we'll call h, and it's twice the area that the line to the Sun sweeps out each second. To see that, split a short move into two parts, first up and then across.",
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
      { do: "Up by vy Δt: a triangle of area ½ x vy Δt", why: "Moving up by vy Δt sweeps out the thin gold triangle. Its base is vy Δt, and its height is x, the distance from the Sun to the vertical line the planet moves along.", point: ["+up", "x"] },
      { do: "Across by vx Δt: a triangle of area ½ y vx Δt", why: "Moving across sweeps out the blue triangle, and its height is y. (It's a tiny bit more, since the planet has just moved up, but that fades as Δt shrinks.)", point: ["+right", "+y"] },
      { do: "Area swept = ½ x vy Δt − ½ y vx Δt", why: "Moving up turns the line one way, and moving right turns it back the other way, so the second triangle is subtracted.", ask: "The planet is up and to the right of the Sun. When it moves right, does the line to the Sun turn the same way as when it moves up?", point: ["up", "right"] },
      { do: "In each second: ½ (x vy − y vx) = ½ h", why: "Divide by the short time Δt." },
      { do: "Our orbit at the start: h = 1 × 1.2 − 0 = 1.2", why: "At the start x = 1, vy = 1.2 and y = 0." },
      { do: "One step later: 0.995 × 1.194 + 0.120 × 0.099 = 1.200", why: "The velocities at 0.1 are halfway between the ones we found for 0.05 and 0.15, so vy = 1.194 and vx = −0.099. Subtracting a negative number makes the plus." },
    ], end: "It hasn't changed. Is that true at every moment?" },
    { kind: "work", title: "Going deeper: h never changes", body: [
      "To find out, we ask how fast h changes. It's made of two products, x vy and y vx, so we use the rule for products: let one factor change while the other stands still, then the other way around, and add. The rate of x is vx, and the rate of vx is ax.",
    ], lines: [
      { do: "Rate of x vy = vx vy + x ay", why: "First x changes, at the rate vx, and then vy changes, at the rate ay." },
      { do: "Rate of y vx = vy vx + y ax", why: "This is the same thing with x and y swapped." },
      { do: "rate of h = vx vy + x ay − vy vx − y ax", why: "h is the first product minus the second, so we subtract their rates." },
      { do: "vx vy − vy vx = 0", why: "The first and third terms are the same two numbers multiplied, so they cancel." },
      { do: "x ay − y ax = −(G M / r³) (x y − y x) = 0", why: "The other two cancel as well, because ax and ay are just x and y multiplied by the same number, −G M / r³.", ask: "Put in ax = −G M x / r³ and ay = −G M y / r³. What happens?" },
    ], end: "So the rate of h is zero, and h never changes. That's Kepler's second pattern, equal areas in equal times, and all it took was a pull that points straight at the Sun, just as with the triangles in the lesson on gravity. (We leave out h = 0, because that isn't an orbit, just a straight fall.)" },
    { kind: "work", title: "Going deeper: how fast y / r changes", body: [
      "Next we need something whose rate of change looks like the pull. It turns out to be y / r, the same fraction that told us how much of the pull goes up or down. Let's find how fast it changes, writing r′ (“r prime”) for the rate of r.",
    ], lines: [
      { do: "rate of y / r = y / r × (vy / y − r′ / r)", why: "In the last lesson we saw that when you divide two things, their percentage growths subtract. The percentage growth is how fast something changes divided by how big it already is, so it's vy / y for y and r′ / r for r. Multiplying the difference by y / r turns it back into a rate." },
      { do: "rate of y / r = vy / r − y r′ / r²", why: "Multiply it out, and in the first term y cancels." },
      { do: "r² = x² + y² gives 2 r r′ = 2 x vx + 2 y vy", why: "Pythagoras gives us r′. The two sides are always equal, so they change at the same rate, and by the rule for products the rate of r² is r r′ twice. The same goes for x² and y²." },
      { do: "r′ = (x vx + y vy) / r", why: "Divide both sides by 2 r." },
      { do: "vy / r = (x² + y²) vy / r³", why: "We want everything over r³, like the pull. So multiply the top and bottom of the first term by r², and on top write it as x² + y²." },
      { do: "y r′ / r² = y (x vx + y vy) / r³", why: "In the second term, put in what we found for r′. That brings one more r to the bottom." },
      { do: "(x² + y²) vy − y (x vx + y vy) = x² vy − x y vx", why: "This is what stands on top of r³ when we subtract. Multiply it out, and the y² vy cancels." },
      { do: "x² vy − x y vx = x (x vy − y vx) = x h", why: "What's left in the parentheses is h.", ask: "Take x out in front. Do you recognize what's left in the parentheses?" },
      { do: "rate of y / r = h x / r³", why: "The velocities are gone, and all that's left of them is the fixed number h." },
    ] },
    { kind: "read", title: "Going deeper: what we hold so far", body: [
      "That was the steepest stretch, so let's take stock. The position of the planet changes all the time, but h never does. And the share y / r changes at the rate h x / r³.",
      "Now look back at the pull, ax = −G M x / r³. It has the same x / r³ in it, and it tells us how fast vx changes. So vx and y / r change in step with each other, and that's the key to the whole proof.",
    ] },
    { kind: "work", title: "Going deeper: from position to velocity", body: [
      "Let's put the two side by side: ax = −G M x / r³, and the rate of y / r is h x / r³.",
    ], lines: [
      { do: "ax = −(G M / h) × h x / r³", why: "We've just multiplied and divided by h, to show that ax is the rate of y / r times the fixed number −G M / h." },
      { do: "vx = −(G M / h) y / r + a fixed number", why: "ax is the rate of vx, so vx and −(G M / h) y / r always change at the same rate. Then the difference between them can't change, just as two cars at the same speed keep the same gap." },
      { do: "rate of x / r = −h y / r³", why: "Do the calculation for y / r again with x and y swapped. Then x vy − y vx turns into y vx − x vy, which is −h." },
      { do: "vy = (G M / h) x / r + a fixed number", why: "It works the same way here, because ay = −G M y / r³ is the rate of x / r times G M / h." },
      { do: "At the nearest point: y = 0 and vx = 0", why: "To find the two fixed numbers, we need one place where we know the motion. Take the nearest point, and lay the x axis so that it's on the plus side. Then y is zero there. So is vx, because the planet has stopped coming closer and hasn't started moving away, so it's moving straight up, at right angles to the line to the Sun.", ask: "Look at the place where the planet is nearest to the Sun. Is it moving toward the Sun there, or away from it?" },
      { do: "For vx the extra number is zero", why: "At that point vx and y / r are both zero, so the extra number has to be zero, and it's the same number everywhere." },
      { do: "For vy we call it G M / h times e", why: "For vy there can be one. It'll be handy to write it as some number e times G M / h." },
      { do: "vx = −(G M / h) y / r, vy = (G M / h) (x / r + e)", why: "Now both fixed numbers are filled in." },
    ], end: "So if we know where the planet is, we know how it's moving." },
    { kind: "work", title: "Going deeper: the distance changes evenly", body: [
      "We know that h = x vy − y vx never changes, and we have vx and vy at every point. Put them into h, and the velocities drop out.",
    ], lines: [
      { do: "x vy = (G M / h) (x² / r + e x)", why: "This is x times vy, multiplied out." },
      { do: "−y vx = (G M / h) y² / r", why: "There's already a minus sign in vx, and two minus signs make a plus." },
      { do: "h = (G M / h) (x² / r + y² / r + e x)", why: "Add the two, and you have h." },
      { do: "h = (G M / h) (r + e x)", why: "The terms with x² and y² add up to r² / r, which is just r.", ask: "What is x² + y²? And what is that divided by r?" },
      { do: "r + e x = h² / (G M)", why: "Multiply both sides by h and divide by G M." },
      { do: "r = D − e x", why: "Everything on the right side is a fixed number, so call it D. Then subtract e x from both sides." },
    ], end: "That's the rule for the shape, with no time in it. As the planet moves across, its distance from the Sun changes perfectly evenly: for every unit it goes to the right, r shrinks by e units. In a few steps we'll see which curve does that." },
    { kind: "read", title: "What the speed at the start decides", body: [
      "What else could the planet have done? Let's always start it at the same place, moving at right angles to the line to the Sun, and change only its speed.",
      "At one particular speed the pull bends the path just enough for a circle. We'll call that one circle speed, and measure all the others by it.",
      "If the planet starts faster than that, the pull is too weak to bend its path into a circle. It swings outward, so its start is the nearest point of the orbit. If it starts slower, the pull bends the path too much. It swings inward, and its start is the farthest point.",
      "But the farther out a planet gets, the weaker the pull becomes. So if it starts fast enough, nothing ever brings it back.",
    ], sketch: {
      kind: "free", after: 3, shows: "The Sun, and a planet that starts on its right and moves straight up. Three paths begin there: a dotted circle, a large oval that reaches far to the left, and a small oval that passes closer by the Sun on the left",
      parts: [
        { circle: [0, 0], r: 1, dash: true, tone: "quiet", name: "circle" }, { circle: [-0.786, 0], r: [1.786, 1.604], tone: "orange", name: "faster" }, { circle: [0.26, 0], r: [0.74, 0.694], tone: "blue", name: "slower" },
        { arrow: [[1, 0], [1, 0.95]], tone: "ink", name: "start" }, { dot: [1, 0], size: 1.8, name: "start" }, { text: "start", at: [1.42, 0], name: "start" }, { thing: "sun", at: [0, 0], size: 0.26, name: "sun" },
        { text: "faster", at: [-1.55, 0.75], tone: "orange", name: "faster" }, { text: "circle", at: [-1.28, -0.62], tone: "quiet", name: "circle" }, { text: "slower", at: [0.36, -0.36], tone: "blue", name: "slower" },
      ],
    } },
    { kind: "try", title: "Four starts, four paths", body: [
      "Here a circle takes 29.8 km/s. Try 24, then 29.8, then 35.7, and then 43. Before each run, guess which way the planet will go, and then read off how near or far it gets.",
    ],
      demo: { module: "orbit", params: { speed: 24, distance: 1, starMass: 1 }, sliders: ["speed"] },
      saw: "At 24 the planet comes in to 0.48 AU and climbs back to where it began. At 29.8 it stays at 1 AU all the way around. At 35.7 it gets out to 2.55 AU before it turns back. At 43 it leaves the picture and never returns. In circle speeds these are 0.8, 1, 1.2 and 1.44, and the border between coming back and escaping is at about 1.4." },
    { kind: "read", title: "The size alone sets the time", body: [
      "How long does one orbit take? Kepler's third pattern says T² = a³, in years and Earth distances. Here a is the average of the nearest and the farthest distance, which is half the length of the orbit.",
      "What's surprising is that the shape doesn't appear in it. A circle and a long thin orbit with the same a take exactly the same time. Each dot in the drawing is a twelfth of that time, and you can see how the planet on the long orbit crawls when it's far out and races when it's near the Sun.",
      "Let's try it on our orbit, which goes from 1 out to 2.55. That makes a = (1 + 2.55) / 2 = 1.78. The time is √(a³), or a × √a, so it's 1.78 × 1.33 = 2.37 years, or 28 months, as the computer said.",
    ], sketch: {
      kind: "pair", after: 2, names: ["A circle", "Long and thin"],
      left: { kind: "free", shows: "A circle around the Sun, 2 a wide, with twelve places at equal times. They are evenly spaced", parts: trip(0) },
      right: { kind: "free", shows: "A long thin orbit, also 2 a long, with the Sun near its right end. Its twelve places at equal times lie close together far from the Sun and wide apart near it", parts: trip(0.75) },
    } },
    { kind: "work", title: "Going deeper: the loop of thread", body: [
      "In the lesson on gravity we drew an ellipse with two pins and a loop of thread. Is our orbit the same curve? We know that r = D − e x, where D and e are two fixed numbers. The thread says something that sounds quite different: the distances to the two pins always add up to the same length.",
      "One pin is at the Sun. The nearest point of the orbit is on the right, so the long part of the oval reaches to the left, and that's where we put the second pin, at x = −2 c. We're still free to choose c. Let d be the distance from this pin to the planet.",
    ], sketch: {
      kind: "free", after: 2, shows: "The orbit as a long oval. The Sun stands on the right of its middle, and the second pin 2 c to the left of the Sun. The lines r from the Sun and d from the pin meet at the planet. A dotted line of the height y leads straight down from the planet to the axis, x to the right of the Sun",
      points: { S: [0, 0], N: [-1.571, 0], P: [0.5, 1.111], F: [0.5, 0] },
      parts: [
        { circle: [-0.786, 0], r: [1.786, 1.604], tone: "quiet", name: "path" }, { line: [[-2.57, 0], [1, 0]], tone: "quiet", weight: "thin", name: "axis" }, { angle: "N F P", name: "y" }, { line: "F P", dash: true, tone: "ink", label: "y", side: "right", name: "y" },
        { line: "S P", tone: "orange", label: "r", side: "left", name: "r" }, { line: "N P", tone: "purple", label: "d", side: "above", name: "d" }, { span: "N S", away: -24, label: "2c", name: "gap" }, { span: "S F", away: -24, label: "x", name: "x" },
        { dot: "N", tone: "ink", size: 1.4, label: "pin", side: "left", name: "pin" }, { thing: "sun", at: "S", size: 0.26, name: "sun" }, { dot: "P", tone: "blue", size: 1.8, label: "planet", side: "above", name: "planet" },
      ],
    }, lines: [
      { do: "d² = (x + 2 c)² + y²", why: "From the second pin to the planet it's x + 2 c across and y up, and Pythagoras gives the distance.", point: ["d", "gap", "x", "y"] },
      { do: "d² = r² + 4 c x + 4 c²", why: "Multiply it out, and write r² for x² + y².", point: ["r", "x", "y"] },
      { do: "Choose c = e a, where a = D / (1 − e²)", why: "This choice turns d² into the square of something simple, as you'll see in a moment. We take e to be less than 1, and a will turn out to be Kepler's a." },
      { do: "D = a − e² a", why: "Multiply both sides of a = D / (1 − e²) by 1 − e²." },
      { do: "e x = D − r = a − e² a − r", why: "This is our rule r = D − e x, solved for e x." },
      { do: "4 c x = 4 a × e x = 4 a² − 4 c² − 4 a r", why: "Since c is e a, 4 c x is 4 a times e x. And 4 a times e² a is 4 e² a², which is 4 c²." },
      { do: "d² = r² − 4 a r + 4 a² = (2 a − r)²", why: "The 4 c² cancels, and what's left is a perfect square.", ask: "Put 4 c x into the second line. What cancels?" },
      { do: "d = 2 a − r, so r + d = 2 a", why: "Take the square root. (Could d be r − 2 a instead? No, because the planet never gets that far from the Sun, as the next step will show.)", point: ["r", "d", "planet"] },
    ], end: "The two distances always add up to 2 a, and that's just what the thread makes them do. So the orbit is Kepler's ellipse, with the Sun at one pin. The number e is called the eccentricity. The middle of the ellipse is a distance c from each pin, and c = e a, so e tells you how far off the middle the Sun is, as a fraction of a." },
    { kind: "work", title: "Going deeper: our orbit in numbers", body: [
      "Let's try this on our own orbit, with G M = 1, r = 1 and a speed of 1.2 at the start. How far out should the planet go?",
    ], lines: [
      { do: "h = 1 × 1.2 = 1.2", why: "h is x vy − y vx, and at the start x = 1, vy = 1.2 and y = 0." },
      { do: "D = h² / (G M) = 1.44", why: "This is 1.2 squared, since G M is 1." },
      { do: "1 + e = 1.44, so e = 0.44", why: "At the start x and r are both 1, so r + e x = D turns into 1 + e = D." },
      { do: "At the far end x = −r, so r (1 − e) = D", why: "The planet is now on the other side of the Sun, so x is as large as r but negative.", ask: "The far end is on the axis too, to the left of the Sun. What is x there?" },
      { do: "r = 1.44 / 0.56 = 2.57", why: "Divide by 1 − 0.44. The computer said 2.55 because it started a hair slower." },
      { do: "In letters: r = a (1 + e)", why: "For any orbit D is a (1 − e²), which is a (1 − e) (1 + e). Divide by 1 − e, and this is left. With e less than 1, it's less than 2 a, as promised." },
    ] },
    { kind: "work", title: "Going deeper: a start that is too slow", body: [
      "In the lesson on gravity a planet set off at 24 km/s, too slow for a circle, and it came in to 0.48 of its starting distance. Does our rule know about that too?",
    ], lines: [
      { do: "24 km/s is 0.806 circle speeds", why: "A circle takes 29.78 km/s, and 24 / 29.78 = 0.806." },
      { do: "D = 0.806² = 0.65", why: "As before, h = 1 × 0.806 and D = h²." },
      { do: "1 + e = 0.65, so e = −0.35", why: "This time e is negative, which means the start is the farthest point. Our proof doesn't mind, because all it used was that the planet moves at right angles to the line to the Sun there, and that's true at the farthest point too." },
      { do: "r = 0.65 / 1.35 = 0.48", why: "At the other end we have r (1 − e) = D again, and 1 − e is 1 + 0.35.", ask: "What is 1 − e, when e is −0.35?" },
    ], end: "That's exactly where the experiment had it." },
    { kind: "read", title: "Going deeper: one number for the shape", body: [
      "The whole shape is in the number e. If e = 0, then r = D − e x is D everywhere, and the path is a circle.",
      "As e grows, the oval gets longer, because the far end is at r = D / (1 − e). With e = 0.5 we divide by a half, with e = 0.9 by a tenth, and with e = 0.99 by a hundredth. As e gets close to 1, the far end moves off without limit, and at e = 1 the planet doesn't come back.",
    ] },
    { kind: "work", title: "Going deeper: how fast is too fast?", body: [
      "So the planet escapes once e reaches 1. How fast does it have to start for that?",
    ], lines: [
      { do: "At the start r (1 + e) = D", why: "At the start x = r, so r + e x = D becomes this." },
      { do: "D = r² v² / (G M)", why: "D is h² / (G M). At the start all of the speed v is at right angles to the line to the Sun, so h is r v." },
      { do: "1 + e = r v² / (G M)", why: "Put in D and divide by r." },
      { do: "For a circle r v² / (G M) = 1", why: "On a circle the turning takes exactly the pull, v² / r = G M / r². Multiply both sides by r² and divide by G M. So a circle has e = 0, as it should." },
      { do: "1 + e = (speed in circle speeds)²", why: "With r and G M fixed, 1 + e grows as v², and it's 1 at the circle speed." },
      { do: "e = 1 at √2 = 1.41 circle speeds", why: "The square of the speed has to be 2, so the speed is the square root of 2.", ask: "At which speed is 1 + e equal to 2?" },
      { do: "For the Earth: 1.41 × 29.8 = 42 km/s", why: "That's the number you found by trying in the lesson on gravity." },
    ] },
    { kind: "work", title: "Going deeper: paths that never close", body: [
      "What does the path look like right at the border? With e = 1, our rule is r = D − x.",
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
      { do: "r² = D² − 2 D x + x²", why: "Square both sides, so that we can use Pythagoras for r²." },
      { do: "x² + y² = D² − 2 D x + x²", why: "Now everything is in x and y." },
      { do: "y² = D² − 2 D x", why: "The x² cancels.", ask: "What stands on both sides?" },
    ], end: "This is a parabola, the same kind of curve as a thrown ball's, but lying on its side. If the planet starts even faster, e is more than 1 and the open curve is called a hyperbola. So one short rule, r = D − e x, covers the circle, the ellipse, the parabola and the hyperbola, and only the number e is different." },
    { kind: "number", question: "Take G M = 1 again. A planet starts at its nearest point, r = 1, at a speed of 1.1, at right angles to the line to the Sun. How far from the Sun is the farthest point of its orbit?", answer: 1.532, unit: "× the nearest distance", hint: "h = 1 × 1.1 and D = h². At the start x = r = 1, so r + e x = D gives you e. At the far end x is −r.", why: "D = 1.21, so e = 0.21. At the far end r × (1 − 0.21) = 1.21, so r = 1.53. Starting just a tenth faster than a circle needs moves the far end out by half." },
    { kind: "number", question: "A comet on a long thin orbit comes as near to the Sun as 0.5 Earth distances and goes out as far as 17.5. How many years does one trip take?", answer: 27, unit: "years", hint: "First find a, the average of the nearest and the farthest distance. Then use T² = a³.", why: "a = (0.5 + 17.5) / 2 = 9, and 9 × √9 = 27 years. If you got 73, you used the farthest distance alone, which gives the time for a circle way out there." },
    { kind: "read", title: "All the planets at once", body: [
      "The real planets also pull on each other, and with formulas that's a nightmare. Even for just three bodies, there's no neat formula that gives the paths in general.",
      "For the step method it hardly matters. The F in the law is the total force, so for each planet you add up the pulls of the Sun and all the other planets, x parts with x parts and y parts with y parts. That gives its acceleration, and the rest of the recipe stays the same.",
    ] },
    { kind: "work", title: "The pull of one more planet", body: [
      "Let's write it out for our planet, at x and y, and just one other. The other planet has the mass m, its position across is u, and it's a distance d from ours.",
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
      { do: "From the Sun: −G M x / r³", why: "This is the same as before. The Sun is at zero, so x is how far across from the Sun we are.", point: ["x", "r", "sunpull", "sun", "ours"] },
      { do: "We are x − u across from the other planet", why: "That's our position minus its position. If we're at 5 and it's at 3, we're 2 to the right of it.", ask: "For the Sun, x counts from the Sun. What must we count from now?", point: ["x", "u", "+gap"] },
      { do: "From the other planet: −G m (x − u) / d³", why: "It's built just like the Sun's term, but measured from the other planet: its mass, how far across from it we are, and how far away it is.", point: ["gap", "d", "+otherpull", "other", "ours"] },
      { do: "ax = −G M x / r³ − G m (x − u) / d³", why: "Add the two. The y part looks the same.", point: ["sunpull", "otherpull"] },
    ], end: "With all eight planets, each one gets eight terms like these, one from the Sun and seven from the other planets." },
    { kind: "ask", question: "Look at the term from the other planet, −G m (x − u) / d³. The other planet is to the right of ours, so u is larger than x. What does this term do?", answer: 1, options: [
      { text: "It pulls ours to the left, because of the minus sign in front", why: "Look inside the parentheses too. With u larger than x, x − u is negative itself, and two minus signs make a plus." },
      { text: "It pulls ours to the right, toward the other planet", why: "Right. x − u is negative, and the minus sign in front makes the whole term positive. If the other planet were on the left, the sign would flip by itself." },
      { text: "Nothing, because the Sun is so much heavier", why: "The Sun's term is far larger, but the terms add. Over the years the small ones shift the orbits by amounts that telescopes can measure, and that's how Neptune was found." },
    ] },
    { kind: "read", title: "Millions of small steps", body: [
      "So you take one step for all the planets, add up the pulls again, and take the next one. A computer does millions of these steps in a second. That's how the paths of planets and spacecraft are calculated, and it's how the simulations on this site work too.",
      "Accuracy is cheap as well, because the error goes as the square of the step. Half the step leaves a quarter of the error and a tenth of the step leaves a hundredth, so a thousand times as many steps leave only a millionth.",
      "And all it needs is where everything is now, how it's moving now, and the rule of force. That's the claim Newton's laws make about the world, that this is enough.",
    ] },
    { kind: "work", title: "How much work is a good answer?", body: [
      "How many steps do you really need? Let's try one planet, once around a circle, with G M = 1 and r = 1. Its speed is then 1.",
    ], lines: [
      { do: "2π / 0.1 = 63 steps", why: "Once around is 2π, about 6.28, and in a step of 0.1 the planet moves 0.1 along the circle." },
      { do: "With 63 steps it misses by 2%", why: "We tried this on a computer. With speeds from the middle of each step, the planet misses its starting point by about 2% of its distance from the Sun." },
      { do: "0.02 / 0.000000001 = 20 million", why: "2% is 0.02. Say you want to miss by only one part in a billion, which is 0.000000001. Then the result has to be 20 million times better." },
      { do: "√20,000,000 = about 4,500", why: "Luckily not. The error goes as the square of the step, so the square root is enough, and the steps only have to be about 4,500 times as small.", ask: "Must the steps be 20 million times as small?" },
      { do: "63 × 4,500 = about 280,000 steps", why: "Steps that are 4,500 times as small mean 4,500 times as many of them." },
    ], end: "That sounds like a lot. Whether it is depends on what one step costs." },
    { kind: "number", question: "With 63 steps around the circle, the planet misses its starting point by 2% of its distance from the Sun. How many steps bring that down to 0.0002%?", answer: 6300, unit: "steps", hint: "How many times smaller does the error have to be? The step shrinks by the square root of that.", why: "The error has to be 10,000 times smaller, and √10,000 = 100, so 100 times as many steps will do. That's 6,300. With 10,000 times as many, you'd work a hundred times harder than you need to." },
    { kind: "work", title: "What does one step cost?", body: [
      "Now let's take the Sun and all eight planets for one trip of the Earth around the Sun, with the 280,000 steps that keep the error to one part in a billion. In every step we need the pull between each pair of them.",
    ], lines: [
      { do: "9 × 8 / 2 = 36 pairs", why: "There are 9 bodies, and each has 8 others, but that counts every pair twice. The two pull on each other equally hard, so once is enough." },
      { do: "36 × 20 = about 700 multiplications", why: "For each pair we need the distance and the pull, which takes about 20 multiplications. This is the cost of one step." },
      { do: "700 × 280,000 = about 200 million", why: "And this is the cost of the whole trip." },
      { do: "200 million × 10 s = 2,000 million seconds", why: "Now imagine doing it with pencil and paper, one multiplication every ten seconds, without any sleep." },
      { do: "2,000 / 31.6 = 63 years", why: "A year has 31.6 million seconds.", ask: "How many years is that?" },
    ], end: "A phone does it in about a second. That's why the astronomers of the past worked so hard to find formulas, and why we can now let the steps do the work." },
    { kind: "read", title: "Where the recipe ends", body: [
      "The recipe has its limits. In some systems, tiny errors at the start grow so quickly that you can't predict very far ahead. Stand a pencil on its tip and let go, and the way it falls depends on a tilt far too small to measure. The weather is like that too, and so is a crowd of stars that pass close to each other.",
      "And very fast things, or very small ones like the electrons in atoms, follow other laws. We'll get to those later in this course.",
    ] },
    { kind: "read", title: "Halley's question", body: [
      "There's something else the steps can't do. They follow one planet from one start, and for another start you have to do them all over again. They can never tell you something that's true of every orbit. For that you need a proof.",
      "In 1684 the astronomer Edmond Halley asked Newton what path a planet would take if the Sun's pull weakened as 1/r². An ellipse, Newton answered at once. How did he know? He had calculated it, he said, but he couldn't find the paper, so he promised to work it out again. What he finally sent to Halley grew into the book that contains his three laws and his law of gravity.",
      "The question can be asked in both directions. If the pull goes as 1/r², must a planet that keeps coming back move in an ellipse? And if it moves in an ellipse with the Sun at one pin, sweeping out equal areas in equal times, must the pull go as 1/r²? The answer is yes both times, so Kepler's ellipse and Newton's pull are the same fact seen from two sides. We did the first proof in the “Going deeper” steps, and the second comes now.",
    ] },
    { kind: "work", title: "Going deeper: from the ellipse back to 1/r²", body: [
      "This time we start with what Kepler knew, the ellipse and the equal areas, and the pull is the mystery. So we have r + e x = D and a steady h, and we forget everything we know about the force. (Remember that D and e are fixed numbers, h is twice the area swept out each second, and r′ is how fast r changes.) What we're after is vx, because its rate is the acceleration, and that tells us the pull.",
    ], lines: [
      { do: "r′ = −e vx", why: "The left side of r + e x = D never changes, so its rate is zero: r′ + e vx = 0." },
      { do: "x vx + y vy = −e r vx", why: "We know from r² = x² + y² that r r′ is x vx + y vy. Now put in r′." },
      { do: "x vy − y vx = h", why: "This is h, which never changes. Now we have two equations with vx and vy in them, and since we only want vx, we'll get rid of vy." },
      { do: "x² vx + x y vy = −e r x vx", why: "Multiply the first equation by x." },
      { do: "x y vy − y² vx = h y", why: "Multiply the second one by y. Now both of them contain x y vy." },
      { do: "r² vx = −e r x vx − h y", why: "The x y vy is gone. On the left we have x² + y² times vx, and that's r² vx.", ask: "Subtract the second from the first. Which term disappears?" },
      { do: "(r + e x) vx = −h y / r", why: "Divide by r and collect the terms with vx on the left. What's in the parentheses is D." },
      { do: "vx = −(h / D) y / r", why: "Divide by D, and vx stands alone." },
      { do: "ax = −(h² / D) x / r³", why: "ax is the rate of vx, and the rate of y / r is h x / r³, which we found without knowing anything about the pull." },
    ], end: "In the same way, ay is −(h² / D) y / r³. Together they make a pull that points straight at the Sun, with a strength that's a fixed number divided by r². In the lesson on gravity we got this from circles, and now we have it for every ellipse." },
    { kind: "work", title: "Going deeper: the area of an ellipse", body: [
      "Kepler's third pattern comes out too. It's about the time for one orbit, and the line to the Sun sweeps out ½ h every second, so all we need is the area of the whole ellipse.",
      "For that it's easier to count across from the middle of the ellipse, with X = x + c, where c = e a. In the drawing, the ellipse sits inside a circle of radius a.",
    ], sketch: {
      kind: "free", after: 2, shows: "An ellipse inside a circle with the same middle and the radius a. At the distance X to the right of the middle a thin vertical strip is cut out of both. In the ellipse the strip is shorter",
      points: { M: [0, 0], S: [3, 0], X: [2, 0] },
      parts: [
        { circle: "M", r: 5, dash: true, tone: "blue", name: "circle" }, { circle: "M", r: [5, 4], tone: "orange", name: "ellipse" }, { line: [[-5, 0], [5, 0]], tone: "quiet", weight: "thin", name: "axis" },
        { line: [[1.8, 0], [2.2, 0], [2.2, 4.49], [1.8, 4.665]], closed: true, fill: true, tone: "blue", weight: "thin", name: "circle, strips" }, { line: [[1.8, 0], [2.2, 0], [2.2, 3.592], [1.8, 3.732]], closed: true, fill: true, tone: "orange", weight: "thin", name: "ellipse, strips" }, { span: "M X", away: -18, label: "X", name: "X" }, { arrow: ["M", [-3.536, 3.536]], tone: "blue", weight: "thin", label: "a", name: "circle" },
        { text: "y", at: [1.35, 1.9], tone: "orange", name: "ellipse" }, { dot: "M", name: "middle" }, { text: "middle", at: [-1.4, -0.6], name: "middle" }, { thing: "sun", at: "S", size: 0.8, name: "sun" },
      ],
    }, lines: [
      { do: "r = a − e X", why: "Put x = X − e a into r = D − e x. That gives D − e X + e² a, and since D is a − e² a, only a and −e X are left." },
      { do: "y² = r² − x² = (a − e X)² − (X − e a)²", why: "This is Pythagoras again, with both terms written in X." },
      { do: "y² = a² + e² X² − X² − e² a²", why: "Multiply it out. Both squares contain −2 a e X, so those terms cancel." },
      { do: "y² = (1 − e²) (a² − X²)", why: "This is the same thing in a neater form. Multiply it out and you get the line before." },
      { do: "Circle of radius a: height² = a² − X²", why: "On a circle, Pythagoras says X² + height² = a².", ask: "How high is a circle of radius a at the position X?", point: ["circle", "X"] },
      { do: "Every height is √(1 − e²) times that of the circle", why: "Compare the two. The ellipse is that circle with every height shrunk by the same factor.", point: ["ellipse", "circle"] },
      { do: "Area = π a² √(1 − e²)", why: "Cut both of them into thin vertical strips. Each strip shrinks by this factor, so the whole area does too, and the area of the circle is π a².", point: ["strips"] },
    ] },
    { kind: "work", title: "Going deeper: the third pattern", body: [
      "Now we know the whole area and how much of it is swept out each second. How long does one orbit take?",
    ], lines: [
      { do: "½ h T = π a² √(1 − e²)", why: "In one orbit, which takes the time T, the line to the Sun sweeps out the whole ellipse, ½ h every second." },
      { do: "h² T² = 4π² a⁴ (1 − e²)", why: "Multiply by 2 and square both sides to get rid of the root." },
      { do: "h² = G M D = G M a (1 − e²)", why: "D was h² / (G M), and it's also a (1 − e²)." },
      { do: "T² = 4π² a³ / (G M)", why: "Put in h² and divide by it. The 1 − e² cancels, and so does one a.", ask: "What stands on both sides now?" },
      { do: "T² = a³", why: "In years and Earth distances, this is Kepler's rule. For the Earth T and a are both 1, so the fixed number in front must be 1 as well." },
      { do: "a is the average of a (1 − e) and a (1 + e)", why: "Our a is the same as Kepler's too, the average of the nearest distance and the farthest." },
      { do: "1.78 × √1.78 = 2.37 years", why: "Our orbit has a = 1.78, and T is the square root of a³, which is a × √a. Those are the computer's 28 months." },
    ], end: "And e has dropped out completely. That's why a long thin orbit takes just as long as a circle with the same a." },
  ],
  recap: [
    "With no overall force, a thing keeps its speed and its direction. A force is what changes motion.",
    "Force is how fast the momentum, p = m v, is changing. If the mass stays the same, that's F = m a, where F is the total of all the forces on the thing.",
    "Mass is resistance to a change in motion, and it's the same everywhere. Weight is a force, the pull of gravity.",
    "Each direction obeys the law by itself: Fx = m ax, Fy = m ay, Fz = m az.",
    "The law needs a rule for each force, such as m g near the ground or −k x for a spring.",
    "If you know the position and velocity now and the rule of force, you can work out the next moment, and many small steps give you the whole motion.",
    "The same steps make a block swing on a spring and a planet trace out an ellipse. You can prove the ellipse from the 1/r² pull, and the 1/r² pull from the ellipse.",
    "Forces always come in equal and opposite pairs. In the next lesson we'll see that because of this, something stays the same in every crash.",
  ],
};
