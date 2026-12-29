import type { Lesson } from "../types";

export const LESSON: Lesson = {
  slug: "work", title: "Work and stored energy", question: "Why does holding a weight tire you if you do no work?", minutes: 109,
  description: "Learn work, power and potential energy: why force times distance gives energy, how to add up a changing force, and how a whole planet pulls.",
  steps: [
    { kind: "read", title: "Force times distance", body: [
      "Hold a heavy shopping bag out in front of you and your arm starts to shake within a minute. Hang the same bag on a hook and it can stay there for years, and nobody ever has to feed the hook. So what is your arm spending energy on that the hook isn't? To answer that, we need to know exactly when a force passes energy to something.",
      "It happens when the thing moves. If you push something and it moves the way you're pushing, you give it energy, and the amount is the force times the distance. We call this work: W = F d, where W is the work, F is the force and d is the distance.",
      "We measure force in newtons (N), and one newton is about the weight of a small apple. Work is measured in joules (J), the same unit as energy. So lifting that apple by one meter takes one joule, and pushing with 10 N for 3 m takes 10 × 3 = 30 joules.",
    ] },
    { kind: "read", title: "Why multiply the two?", body: [
      "Why do we multiply force and distance instead of, say, adding them? Think about lifting three small apples. Each apple costs 1 joule for the first meter, so that's 3 joules, the bottom row in the drawing. If you lift them another meter, you pay the same 3 joules again. Three apples, two meters, 3 × 2 = 6 joules. Adding would have told you 5.",
      "We already saw this in the lesson on energy, where lifting something cost its weight times the height. But W = F d goes further, because it works for any push in any direction. A cart on a level road never gets any higher, and yet you give it energy when you push it. We'll soon see where that energy goes.",
    ], sketch: {
      kind: "free", shows: "Three apples side by side, and above each of them two squares of one joule, one for each meter that it is lifted", parts: [
        { line: [[0, 0], [1, 0], [1, 1], [0, 1]], closed: true, fill: true, tone: "gold", weight: "thin", label: "1 J", name: "first meter" }, { line: [[1, 0], [2, 0], [2, 1], [1, 1]], closed: true, fill: true, tone: "gold", weight: "thin", label: "1 J", name: "first meter" }, { line: [[2, 0], [3, 0], [3, 1], [2, 1]], closed: true, fill: true, tone: "gold", weight: "thin", label: "1 J", name: "first meter" },
        { line: [[0, 1], [1, 1], [1, 2], [0, 2]], closed: true, fill: true, tone: "blue", weight: "thin", label: "1 J", name: "second meter" }, { line: [[1, 1], [2, 1], [2, 2], [1, 2]], closed: true, fill: true, tone: "blue", weight: "thin", label: "1 J", name: "second meter" }, { line: [[2, 1], [3, 1], [3, 2], [2, 2]], closed: true, fill: true, tone: "blue", weight: "thin", label: "1 J", name: "second meter" },
        { thing: "ball", at: [0.5, -0.24], size: 0.34, tone: "green", name: "apples" }, { thing: "ball", at: [1.5, -0.24], size: 0.34, tone: "green", name: "apples" }, { thing: "ball", at: [2.5, -0.24], size: 0.34, tone: "green", name: "apples" },
        { text: "3 apples", at: [1.5, -0.66] }, { span: [[0, 0], [0, 2]], away: 14, label: "2 m", side: "left" },
      ],
      alt: "A block of six squares, three beside each other for the three apples, and two rows for the two meters. Each square is marked 1 J.",
    } },
    { kind: "number", question: "You push a cart with a steady 50 N for 4 m. How much work do you do?", answer: 200, unit: "J", hint: "Work is force times distance.", why: "50 × 4 = 200 joules." },
    { kind: "ask", question: "Holding a heavy box still is exhausting. How much work do you do on the box?", answer: 0, options: [
      { text: "None", why: "Right. The box doesn't move, so it gains no energy from you. A shelf could hold it all day for free." },
      { text: "Its weight times the time you hold it", why: "That would measure your patience. Work depends on how far the box moves, and it doesn't move at all." },
      { text: "Its weight times its height above the floor", why: "That's the work it took to lift the box up there. Holding it there adds nothing." },
    ] },
    { kind: "read", title: "Then why are you tired?", body: [
      "You're tired because a muscle can't just lock in place the way a shelf does. It's made of thousands of fibers, and when a nerve fires, a fiber pulls for a fraction of a second and then goes slack. To hold a steady load, your body has to keep firing them, some now and others a moment later, for as long as you stand there. So a lot of work is being done, but it's done inside your arm and not on the box. The energy comes from your food and ends up as heat.",
      "There are muscles that do better. The ones in the walls of your blood vessels stay tight against your blood pressure for your whole life. They're slow, but once they've tightened they can hold on while using hardly any energy, and a clam keeps its shell closed in a similar way. So getting tired tells you something about how your arm is built. The work we calculate in physics is about what happens to the box.",
    ] },
    { kind: "read", title: "Only the part along the motion", body: [
      "Now carry a suitcase across a level room. You're pulling up on it the whole time, and it's definitely moving, so are you doing work on it?",
      "Look at what the suitcase gets out of it. When you reach the other side it's no higher than before, and it's not moving any faster. It hasn't gained any energy, so your upward force did no work. A force only does work if some of it points along the motion.",
      "But a force can also be slanted. In the lesson on vectors we saw that a slanted pull does the same thing as two pulls together, one along the motion and one at right angles to it. The one at right angles does no work, so all we need to know is how big the other one is.",
    ] },
    { kind: "work", title: "How much of a slanted pull counts?", body: [
      "When you pull a sled with a slanted rope, some of your pull goes forward and some goes up. Let's call the whole pull F, and the angle between the rope and the ground θ. The snow is level, so the sled only moves forward.",
    ], sketch: {
      kind: "free", shows: "A sled on level snow, pulled by a rope that slants up to the right. The Sun stands straight above and throws the shadow of the pull on the snow", points: { O: [0, 0], T: [1.6, 2.771], foot: [1.6, 0], end: [3.2, 0] }, parts: [
        { ground: [[-2, 0], [3.6, 0]] }, { line: [[-1.95, 0.7], [-1.75, 0.06], [-0.05, 0.06]], tone: "gold", weight: "thick", name: "sled" }, { line: [[-1.45, 0.06], [-1.45, 0.3]], tone: "gold", name: "sled" }, { line: [[-0.45, 0.06], [-0.45, 0.3]], tone: "gold", name: "sled" }, { line: [[-1.7, 0.3], [-0.2, 0.3]], tone: "gold", weight: "thick", name: "sled" }, { thing: "crate", at: [-0.95, 0.34], size: 0.8, name: "sled" },
        { thing: "sun", at: [1.6, 3.55], size: 0.75, name: "light" }, { line: "T foot", dash: true, tone: "gold", name: "light" },
        { line: "T end foot", dash: true, tone: "purple", name: "equal" }, { angle: "O end T", label: "60°", tone: "purple", name: "equal" },
        { arrow: "O foot", tone: "orange", weight: "thick", name: "shadow" }, { text: "F cos θ", at: [0.8, -0.42], name: "share" }, { arrow: "O T", tone: "blue", label: "F", side: "left", name: "pull" }, { angle: "foot O T", label: "θ", name: "angle" },
      ],
      alt: "A sled on level snow. An arrow marked F, the pull, slants up from its front at 60 degrees, the angle θ. The Sun stands straight above and throws the shadow of the arrow on the snow, F cos θ. Dotted lines finish a triangle with three equal sides.",
    }, lines: [
      { do: "Draw the pull as an arrow, F long", why: "The arrow points along the rope. Now imagine the Sun directly overhead, so that the arrow casts a shadow on the snow. The shadow, in orange, is the part of the pull that goes forward.", point: ["pull", "light", "+shadow"] },
      { do: "Shadow = F cos θ", why: "This is exactly what the cosine is for. An arrow of length 1 at an angle θ has a shadow of length cos θ, and since our arrow is F times as long, its shadow is too.", point: ["shadow", "+share", "angle"] },
      { do: "At 60° the share is ½", why: "The dotted lines complete a triangle with three equal sides. Its top is right above the middle of the bottom side, so the shadow covers half of that side.", ask: "What is the share at 60°? Think of a triangle with three equal sides.", point: ["pull", "shadow", "+equal"] },
      { do: "W = F d cos θ", why: "The work is the forward part of the pull, F cos θ, times the distance d.", point: ["shadow", "share"] },
    ], end: "So the cosine tells you what share of the pull counts: all of it at 0°, half at 60°, and none at 90°. You've seen this kind of product before. It's the dot product of two arrows, the force and the step, so we can also write W = F · d." },
    { kind: "read", title: "When work is below zero", body: [
      "If the angle is more than 90°, the force points partly backward. Its shadow then falls on the other side of the center, so the cosine is negative, and so is the work. At 120° the cosine is −½, as in the drawing, and at 180°, when the force points straight back, it's −1. Negative work means the force is taking energy out.",
      "Friction does this all the time. If it holds back a sliding box with 20 N while the box slides 2 m, its work is 20 × 2 × (−1) = −40 J, so the box has lost 40 joules.",
      "Your arms do it too when you lower a heavy box gently. The box is moving down while you push up on it. If you let go it would speed up, and it's your arms that take that energy away and turn it into heat.",
      "So a force along the motion puts energy in, a force against the motion takes it out, and a force at right angles does neither.",
    ], sketch: {
      kind: "free", shows: "Half a circle around a point that moves to the right. A force of length 1 leans back from the motion, and its shadow lies to the left of the center", points: { O: [0, 0], F: [-0.5, 0.866], foot: [-0.5, 0], go: [1.6, 0] }, parts: [
        { arc: "O", r: 1, from: 0, to: 180, tone: "quiet", weight: "thin", name: "circle" }, { line: [[-1, 0], "O"], tone: "quiet", weight: "thin" }, { line: "F foot", dash: true, tone: "quiet", name: "light" }, { arrow: "O go", dash: true, weight: "thin", label: "motion", side: "above", name: "motion" },
        { arrow: "O F", tone: "blue", label: "force", side: "right", name: "force" }, { arrow: "O foot", tone: "orange", weight: "thick", label: "−½", side: "below", name: "shadow" }, { angle: "go O F", label: "120°", name: "angle" }, { dot: "O" },
      ],
    } },
    { kind: "number", question: "You pull a sled 20 m along level snow. The rope pulls with 100 N, slanted at 60° to the ground. How much work do you do?", answer: 1000, unit: "J", hint: "At 60° only half of the pull points forward.", why: "The forward part is 100 × ½ = 50 N, and 50 × 20 = 1,000 joules." },
    { kind: "work", title: "Where ½ m v² comes from", body: [
      "When you push a cart on a level road, it doesn't get any higher. It gets faster. So the energy must be in its motion, and Newton's law should be able to tell us how much there is.",
      "Take a mass m that starts at rest, and push it with a steady force F for a time t until its speed is v. We'll follow it with real numbers as well: 2 kg, brought up to 6 m/s in 3 s.",
    ], sketch: { after: 2,
      kind: "curves", x: [0, 3.3], y: [0, 6.6], names: ["time", "speed"], curves: [{ of: "2 x", to: 3, name: "speed" }], area: { from: 0, to: 3, label: "d" }, levels: [{ y: 3, label: "½ v", name: "average", to: 3 }], ticks: { x: [[3, "t"]], y: [[6, "v"]] },
    }, lines: [
      { do: "a = v / t, so F = m v / t", why: "The acceleration a is the speed gained each second, which is the slope of the line in the drawing. Newton's law, F = m a, then gives us the force. In our example a is 6 / 3 = 2 m/s every second, so F is 2 × 2 = 4 N.", point: ["speed"] },
      { do: "d = ½ v t", why: "With a steady push the speed grows evenly from 0 to v, so the average is half of v. Distance is the average speed times the time. In our example that's 3 m/s for 3 s, or 9 m, and it's the shaded area under the line.", ask: "The speed grew from 0 to v. How far has the mass gone?", point: ["+average", "+area"] },
      { do: "F d = (m v / t) × ½ v t = ½ m v²", why: "One factor divides by t and the other multiplies by it, so the time drops out completely. The numbers agree: 4 × 9 = 36, and ½ × 2 × 6² = 36.", ask: "Now multiply the two. What cancels?" },
    ], end: "We put in force times distance, and out came ½ m v². It's the same energy of motion we found earlier by asking how high a thrown ball can climb. It's called kinetic energy, and from here on we'll write it as T." },
    { kind: "work", title: "Any push, moment by moment", body: [
      "Maybe that only worked because the push was steady. To find out, let's look at one tiny moment, so short that even a changing force has no time to change. During that moment a cart speeds up from v to v + s, where s is very small. We'll work out how much its energy grows, then how much work was done, and see if they match.",
    ], sketch: {
      kind: "free", shows: "A large square with the side v. Its side has grown by s, and that adds a strip on the right, a strip on top, and a tiny square in the corner", rough: "The gain s is drawn much too large.", parts: [
        { line: [[0, 0], [4, 0], [4, 4], [0, 4]], closed: true, fill: true, tone: "blue", label: "v²", name: "square" }, { line: [[4, 0], [4.9, 0], [4.9, 4], [4, 4]], closed: true, fill: true, tone: "gold", label: "v s", name: "strips" },
        { line: [[0, 4], [4, 4], [4, 4.9], [0, 4.9]], closed: true, fill: true, tone: "gold", label: "v s", name: "strips" }, { line: [[4, 4], [4.9, 4], [4.9, 4.9], [4, 4.9]], closed: true, fill: true, tone: "orange", label: "s²", name: "corner" },
        { span: [[0, 0], [4, 0]], away: -12, label: "v", side: "below", name: "sides" }, { span: [[4, 0], [4.9, 0]], away: -12, label: "s", side: "below", name: "sides" },
      ],
      alt: "A large square with the side v. Its side has grown by s. That adds two strips, one on the right and one on top, each marked v s, and a tiny square in the corner, marked s².",
    }, lines: [
      { do: "(v + s)² = v² + 2 v s + s²", why: "The energy depends on the square of the speed, so we need the new square. In the drawing it's the old square, plus two strips, plus a tiny corner.", point: ["square", "strips", "corner"] },
      { do: "v² grows by 2 v s", why: "With those numbers 2 v s is 0.02, while s² is only 0.000001. We can ignore the corner, because the shorter we make the moments, the less all the corners add up to.", ask: "Take v = 10 and s = 0.001. How large are the two new pieces?", point: ["strips"] },
      { do: "½ m × 2 v s = m v s", why: "The energy is ½ m times the square of the speed, so this is how much it grows." },
      { do: "distance = v × (time), force = m × s / (time)", why: "Now for the work. The cart covers its speed times the time. (It does get a little faster on the way, but that's another piece too tiny to matter.) By Newton's law the force is the mass times the speed gained, divided by the time." },
      { do: "work = m s / (time) × v × (time) = m v s", why: "The time cancels again, and what's left is exactly what the energy gained.", ask: "Multiply force and distance. What is left?" },
    ], end: "Since the two match in every moment, they match for the whole trip, no matter how the force changes along the way. The work done equals the kinetic energy gained, and that's the work-energy rule. Most textbooks call it the work-energy theorem." },
    { kind: "read", title: "Count all the forces", body: [
      "There's one thing to be careful about. The F in F = m a is the total of all the forces, so the rule is about the work done by all of them together.",
      "Suppose you lift a box that weighs 50 N by 2 m at a steady speed. You push up with 50 N, so you do 50 × 2 = 100 J of work. But the box isn't going any faster, so where did your 100 J go? The answer is that gravity was working too. It pulled down with 50 N while the box went up, so it did −100 J. The total is zero, which is why the speed didn't change.",
      "Your work hasn't disappeared, though. You can get it back by letting the box fall, and we'll see shortly how to keep track of it.",
    ], sketch: {
      after: 2, kind: "forces", on: "crate", place: "air", forces: [{ label: "you: 50 N", name: "you", size: 50, angle: 90 }, { label: "gravity: 50 N", name: "gravity", size: 50, angle: -90 }], balanced: true, moves: { label: "2 m", angle: 90 },
    } },
    { kind: "work", title: "Work one through", body: [
      "A 20 kg sled is standing on level snow. You pull it 4 m with a force of 60 N, on a rope slanted at 60°, while friction holds it back with 20 N. How fast is the sled going at the end?",
      "We'll take the forces one at a time and find the work each of them does.",
    ], sketch: {
      kind: "free", shows: "The sled on level snow with the forces on it: the slanted rope, friction straight back, the weight down and the push of the snow up", rough: "The dotted arrows are really much longer.", points: { O: [0, 0], T: [1.5, 2.598], F: [1.5, 0] }, parts: [
        { ground: [[-3.1, 0], [2.3, 0]] }, { line: [[-1.95, 0.7], [-1.75, 0.06], [-0.05, 0.06]], tone: "gold", weight: "thick", name: "sled" }, { line: [[-1.45, 0.06], [-1.45, 0.3]], tone: "gold", name: "sled" }, { line: [[-0.45, 0.06], [-0.45, 0.3]], tone: "gold", name: "sled" }, { line: [[-1.7, 0.3], [-0.2, 0.3]], tone: "gold", weight: "thick", name: "sled" }, { thing: "crate", at: [-0.95, 0.34], size: 0.8, name: "sled" },
        { arrow: [[-0.95, 0.74], [-0.95, 2.1]], dash: true, tone: "green", label: "snow", side: "above", name: "upright" }, { arrow: [[-0.95, 0.74], [-0.95, -0.7]], dash: true, tone: "green", label: "weight", side: "below", name: "upright" },
        { line: "T F", dash: true, tone: "quiet", name: "forward" }, { arrow: "O F", tone: "orange", weight: "thick", name: "forward" }, { text: "30 N", at: [0.75, -0.44], tone: "orange", name: "forward" }, { arrow: "O T", tone: "blue", label: "60 N", side: "left", name: "rope" }, { angle: "F O T", label: "60°", name: "rope" },
        { arrow: [[-1.8, 0], [-2.8, 0]], tone: "purple", weight: "thick", name: "friction" }, { text: "20 N", at: [-2.3, -0.44], tone: "purple", name: "friction" },
      ],
      alt: "A sled on level snow. The rope pulls with 60 newtons, slanted up at 60 degrees. The part of this pull that points forward is 30 newtons. Friction pulls straight back with 20 newtons. The weight points down and the push of the snow up.",
    }, lines: [
      { do: "Rope: 60 × ½ = 30 N forward, and 30 × 4 = 120 J put in", why: "Since cos 60° is ½, half of the pull points forward, and only that half does work.", point: ["rope", "+forward"] },
      { do: "Friction: 20 × 4 = 80 J taken out", why: "Friction points straight back along the line of motion, so all of it counts, and it takes energy out.", ask: "Does friction put energy in or take it out? How much?", point: ["friction"] },
      { do: "Weight and the push of the snow: 0 J", why: "Both are at right angles to the motion, so they do no work. The same goes for the upward part of your pull.", point: ["upright"] },
      { do: "120 − 80 = 40 J", why: "This is the total work. The sled started at rest, so it's also all the kinetic energy it has at the end.", point: ["forward", "friction"] },
      { do: "½ × 20 × v² = 40, so v² = 4 and v = 2 m/s", why: "Now we set ½ m v² equal to 40 J and solve for the speed." },
    ], end: "Notice what we didn't need. Nobody asked how long the pull lasted, or how fast the sled was going halfway." },
    { kind: "work", title: "Going deeper: the same sled with F = m a", body: [
      "If you don't quite trust that, we can check it the long way. This time we follow the motion itself with F = m a, and see how far the sled has gone by the time it reaches 2 m/s. It had better be 4 m.",
    ], lines: [
      { do: "30 − 20 = 10 N", why: "This is the total force along the motion: the forward part of the rope's pull, minus friction." },
      { do: "10 ÷ 20 = 0.5 m/s gained every second", why: "Force divided by mass gives the acceleration." },
      { do: "2 ÷ 0.5 = 4 s", why: "At that rate, it takes 4 seconds to get to 2 m/s.", ask: "How long does it take to reach 2 m/s?" },
      { do: "Average speed: 1 m/s", why: "The speed grew evenly from 0 to 2 m/s, so the average is halfway between." },
      { do: "1 × 4 = 4 m", why: "Average speed times time gives the distance, and it's the 4 m we started with." },
    ], end: "Both ways agree. The energy way was shorter because it skips the time altogether." },
    { kind: "number", question: "A 1,000 kg car going at 20 m/s brakes to a stop in 40 m. How strong is the braking force?", answer: 5000, unit: "N", hint: "The brakes have to take out all of ½ m v², and the work they do is the force times 40 m.", why: "½ × 1,000 × 20² = 200,000 joules, and 200,000 ÷ 40 = 5,000 N. At twice the speed the car would have four times as much energy, so with the same brakes it would need 160 m to stop." },
    { kind: "read", title: "Falling, and the bill for climbing", body: [
      "Now let's find out what happened to the work you did lifting that box. Start by dropping a stone. The only force on it is its weight, m g, where g is the strength of gravity, about 9.8 m/s². When the stone has fallen a height h, gravity has done the work m g h, so that's how much T has grown.",
      "We can think of that energy as something the stone already had when it was high up, in another form. We call it potential energy and write U = m g h, where h is how high the stone still is. As the stone falls, U goes down by exactly as much as T goes up, so the total never changes: T + U = constant.",
      "Take a 2 kg stone that falls from 5 m, with g = 10 to keep the numbers simple. At the top U is 2 × 10 × 5 = 100 J and T is zero. Halfway down there are 50 J of each, and just before it lands all 100 J are in T. In the drawing the bar always has the same length, and only the split between blue and orange changes.",
      "If you throw the stone upward, it all runs in reverse, and T turns back into U. And when you lift a box at a steady speed, T stays the same while U grows by the 100 J of work you did. That's where your work went.",
    ], sketch: {
      after: 3, kind: "free", shows: "A stone at three heights, and beside each a bar for its two energies. The three bars are equally long", parts: [
        { ground: [[-0.9, -0.4], [8, -0.4]] }, { line: [[0, 4.6], [0, 0]], dash: true, tone: "quiet" }, { span: [[-0.45, -0.4], [-0.45, 4.6]], away: 6, label: "5 m", side: "left" },
        { thing: "ball", at: [0, 5], size: 0.8, tone: "quiet" }, { thing: "ball", at: [0, 2.5], size: 0.8, tone: "quiet" }, { thing: "ball", at: [0, 0], size: 0.8, tone: "quiet" },
        { line: [[1.6, 4.55], [7.6, 4.55], [7.6, 5.45], [1.6, 5.45]], closed: true, fill: true, tone: "blue", weight: "thin", name: "U" }, { text: "U = 100 J", at: [4.6, 5] },
        { line: [[1.6, 2.05], [4.6, 2.05], [4.6, 2.95], [1.6, 2.95]], closed: true, fill: true, tone: "blue", weight: "thin", name: "U" }, { line: [[4.6, 2.05], [7.6, 2.05], [7.6, 2.95], [4.6, 2.95]], closed: true, fill: true, tone: "orange", weight: "thin", name: "T" }, { text: "U = 50 J", at: [3.1, 2.5] }, { text: "T = 50 J", at: [6.1, 2.5] },
        { line: [[1.6, -0.4], [7.6, -0.4], [7.6, 0.5], [1.6, 0.5]], closed: true, fill: true, tone: "orange", weight: "thin", name: "T" }, { text: "T = 100 J", at: [4.6, 0.05] },
      ],
      alt: "A stone at a height of 5 meters, halfway down, and on the ground. Beside each stands a bar of the same length. At the top all of it is U, 100 joules. Halfway it is 50 joules of U and 50 joules of T. On the ground all of it is T, 100 joules.",
    } },
    { kind: "read", title: "The speed after a fall", body: [
      "We've seen T + U = constant before, when we asked what a perfect machine could do. Back then we had to assume that perpetual motion is impossible. This time, for a falling stone, we got it straight from Newton's law.",
      "It also gives us the speed after a fall without any trouble. If the stone starts from rest and falls a height h, T gains exactly what U loses:",
      "½ m v² = m g h",
      "The mass is on both sides, so it cancels. That leaves v² = 2 g h, and we take the square root:",
      "v = √(2 g h)",
      "After a fall of 5 m that's √(2 × 9.8 × 5) = √98, or about 10 m/s. It's the same for a pebble and a piano, as long as we can ignore the air, because the mass dropped out.",
    ] },
    { kind: "try", title: "Up, down and sideways", body: ["What if the stone moves sideways as well? Here you can throw a ball with no air in the way. Launch it at 45° and compare its speed at the start with its speed just before it lands. Look at the speed at the top too, and then try other angles."],
      demo: { module: "projectile", params: { angle: 45, speed: 30, airDensity: 0 }, sliders: ["angle", "speed", "airDensity"] },
      saw: "The ball lands at the same 30 m/s it was launched with, whatever the angle. At any given height it has the same speed on the way up as on the way down. Moving sideways makes no difference to the energy, because gravity only pulls straight down. If you add air, the ball lands more slowly, since the drag takes energy out." },
    { kind: "read", title: "Power: how fast you pay", body: [
      "Running up the stairs takes the same work as walking up them, m g h, but it's a lot harder. The difference is how quickly you do the work. The work done each second is called power, so you find it by dividing the work by the time.",
      "One joule per second is called a watt (W). If you lift ten small apples by one meter in 2 seconds, your power is 10 / 2 = 5 watts. Don't confuse this W with the one for work. After a number, it always means watts.",
      "Your electricity bill charges you for energy, not for power, which is why it's in kilowatt-hours. A kilowatt is 1,000 joules per second, and an hour is 3,600 seconds, so one kilowatt-hour is 3.6 million joules. That's enough to lift a 1,000 kg car by more than 360 m.",
    ] },
    { kind: "read", title: "What a fast car needs", body: [
      "A car driving at a steady speed isn't gaining any energy, but the engine still has to work, because the air keeps taking energy out. How much power does that take? In one second the car moves a distance v, so the work done in that second is the force times v. That makes the power, which we'll call P, equal to P = F v.",
      "Take the car from the last lesson. At 15 m/s the air pushes back on it with 100 N, so the engine has to supply 100 × 15 = 1,500 W. At 30 m/s the drag is 4 times as strong, because it grows as the square of the speed. The car also has to push through twice as many meters every second. So now it needs 400 × 30 = 12,000 W, which is 8 times as much power for twice the speed. In the drawing, the area of each rectangle is the work done in one second, and the small one fits into the big one 8 times.",
      "That's why fast cars need such powerful engines, while rolling through town takes very little.",
    ], sketch: {
      after: 2, kind: "free", shows: "Two rectangles, one for each speed. Each is as wide as the distance covered in one second, and as high as the force", parts: [
        { line: [[0, 0], [1.6, 0], [1.6, 0.9], [0, 0.9]], closed: true, fill: true, tone: "orange", name: "slow" }, { line: [[2.6, 0], [5.8, 0], [5.8, 3.6], [2.6, 3.6]], closed: true, fill: true, tone: "blue", name: "fast" }, { line: [[2.6, 0.9], [5.8, 0.9]], tone: "blue", weight: "thin", name: "fast" }, { line: [[2.6, 1.8], [5.8, 1.8]], tone: "blue", weight: "thin", name: "fast" }, { line: [[2.6, 2.7], [5.8, 2.7]], tone: "blue", weight: "thin", name: "fast" }, { line: [[4.2, 0], [4.2, 3.6]], tone: "blue", weight: "thin", name: "fast" },
        { span: [[0, 0], [1.6, 0]], away: -10, label: "15 m", side: "below", name: "slow" }, { span: [[0, 0], [0, 0.9]], away: 10, label: "100 N", side: "above", name: "slow" }, { span: [[2.6, 0], [5.8, 0]], away: -10, label: "30 m", side: "below", name: "fast" }, { span: [[2.6, 0], [2.6, 3.6]], away: 10, label: "400 N", side: "left", name: "fast" },
      ],
      alt: "Two rectangles. The small one is 15 meters wide and 100 newtons high. The large one is 30 meters wide and 400 newtons high, and 8 of the small ones fit into it.",
    } },
    { kind: "number", question: "A 60 kg student runs up stairs, rising 3 m in 4 s. With g = 10 m/s², how much power is that?", answer: 450, unit: "W", hint: "Find the work m g h, then divide by the time.", why: "The work is 60 × 10 × 3 = 1,800 joules. Done in 4 seconds, that's 450 watts, about six times what a laptop charger supplies." },
    { kind: "read", title: "When the path bends", body: [
      "So far everything has moved in a straight line. Does the work-energy rule still hold when the path curves and the force points in some odd direction? Newton's law works for each direction separately, so Fx = m ax, and the same for y and z. Our argument about tiny moments used only that law, plus the fact that distance is speed times time, so it works for each direction separately too.",
      "The kinetic energy splits up just as nicely. The velocity is an arrow with the parts vx, vy and vz, and Pythagoras gives its length: v² = vx² + vy² + vz². Multiply by ½ m, and you get a share of the energy for each direction:",
      "½ m v² = ½ m vx² + ½ m vy² + ½ m vz²",
    ] },
    { kind: "read", title: "What T gains each second", body: [
      "Each of those shares grows by the work done in its own direction, so let's see how fast that happens. In the x direction, it's force times speed again, just like the power of the car: the x share gains Fx vx every second. The other two work the same way, so altogether T gains Fx vx + Fy vy + Fz vz.",
      "You've seen a sum like that. We're multiplying the matching parts of two arrows and adding them up, which is the dot product of the force and the velocity:",
      "dT/dt = F · v",
      "The left side, dT/dt, means how much T gains per second at this moment. So kinetic energy grows at a rate equal to the total force times the speed, and once again only the part of the force along the motion counts.",
    ] },
    { kind: "read", title: "A force that can only turn", body: [
      "Now suppose a force is exactly at right angles to the motion. Then the dot product is zero. A force like that can change your direction, but it can never speed you up or slow you down.",
      "That sounds wrong at first. The force does change the velocity, so why doesn't the speed change? Draw the velocity as an arrow of length 10. In a tiny moment, the force adds a little piece to its tip, 0.01 long and at a right angle. By Pythagoras the new arrow is √(10² + 0.01²) = 10.000005 long, so it has turned but hardly grown. If you make the moment ten times shorter, the arrow grows a hundred times less. You then need ten times as many moments, but all together they still add ten times less, so in the limit the arrow turns without growing at all.",
      "Of course, the force has to keep turning along with the motion to stay at right angles. When you swing a ball around on a string, that's what the string does.",
    ], sketch: {
      after: 2, kind: "free", shows: "A long level arrow, a short piece added to its tip at a right angle, and the arrow from the start to the new tip", rough: "The piece is drawn much too large.", points: { O: [0, 0], A: [10, 0], B: [10, 1.9] }, parts: [
        { arc: "O", r: 10, from: -3, to: 17, dash: true, tone: "quiet", name: "circle" }, { arrow: "O A", tone: "blue", label: "10", side: "below", name: "before" }, { arrow: "O B", tone: "purple", label: "10.000005", side: "above", name: "after" },
        { arrow: "A B", tone: "orange", label: "0.01", side: "right", name: "piece" }, { angle: "O A B" },
      ],
    } },
    { kind: "ask", question: "The Moon goes around the Earth in nearly a circle. How much work does the Earth's gravity do on it?", answer: 1, options: [
      { text: "A lot, because the force is huge and the path is long", why: "The force is huge, but which way does it point compared with the motion?" },
      { text: "Almost none, because the pull is sideways to the motion", why: "Right. The pull bends the Moon's path without speeding it up, so the Moon can keep going around without an engine." },
      { text: "We can't work it out, because the pull keeps changing direction", why: "We can, because all that matters is the part of the force along the motion. How big is that part?" },
    ] },
    { kind: "read", title: "When the force keeps changing", body: [
      "W = F d only makes sense if there's one force to put in. But when you stretch a spring, it pulls harder the farther you go. We had the same problem when we wanted a distance and the speed kept changing, and the same idea works here. Cut the path into steps so tiny that the force hardly changes during any one of them, find force times distance for each step, and add them all up.",
      "That sum is an integral, written with a stretched-out S for sum: W = ∫ F · ds. Here ds is one tiny step and F is the force at that point. The dot product makes sure we only count the part of the force along the step. In the drawing, the dotted line marks off that part.",
    ], sketch: {
      after: 2, kind: "free", shows: "A bent path cut into five short straight steps, laid tip to tail. At the start of each step an arrow of force, and each of them has another length and direction", parts: [
        { arrow: [[0, 0], [1.5, 0.75]], tone: "blue", name: "steps" }, { arrow: [[1.5, 0.75], [3.1, 1.05]], tone: "blue", label: "ds", side: "below", name: "steps" }, { arrow: [[3.1, 1.05], [4.7, 0.8]], tone: "blue", name: "steps" }, { arrow: [[4.7, 0.8], [6.3, 0.95]], tone: "blue", name: "steps" }, { arrow: [[6.3, 0.95], [7.8, 1.7]], tone: "blue", name: "steps" },
        { arrow: [[0, 0], [0.55, 1]], tone: "orange", weight: "thin", name: "force" }, { arrow: [[1.5, 0.75], [2.45, 1.9]], tone: "orange", weight: "thin", label: "F", side: "above", name: "force" }, { arrow: [[3.1, 1.05], [4.45, 1.95]], tone: "orange", weight: "thin", name: "force" }, { arrow: [[4.7, 0.8], [5.9, 2]], tone: "orange", weight: "thin", name: "force" }, { arrow: [[6.3, 0.95], [7.6, 0.4]], tone: "orange", weight: "thin", name: "force" },
        { line: [[2.45, 1.9], [2.626, 0.961]], dash: true, tone: "gold", name: "part" }, { angle: [[2.45, 1.9], [2.626, 0.961], [1.5, 0.75]], tone: "gold", name: "part" },
      ],
      alt: "A bent path cut into five short straight steps, laid tip to tail and marked ds. At the start of each step stands an arrow of force, marked F. From step to step it has another length and another direction. At one step a dotted line goes from the tip of F down to the step, at a right angle. It marks how much of F lies along the step.",
    } },
    { kind: "work", title: "Stretch a spring in four steps", body: [
      "When you stretch a spring by a length x, it pulls back with a force k x, so you have to pull with k x too. The number k tells you how stiff the spring is, in newtons per meter. Ours has k = 100 N/m, and we'll stretch it by 1 meter. The drawing shows it at rest and after each quarter of a meter, with your pull in orange.",
    ], sketch: {
      kind: "free", shows: "The same spring five times, one below the other: at rest, and stretched by 0.25, 0.5, 0.75 and 1 meter. Beside it the pull, an arrow that grows by the same piece each time", parts: [
        { ground: [[0, 0.45], [0, -4.05]] }, { line: [[2.2, 0.45], [2.2, -4.6]], dash: true, tone: "quiet", name: "rest" },
        { spring: [[0, -0], [2.2, -0]], turns: 9, tone: "blue", name: "start" }, { dot: [2.2, -0], size: 1.3, name: "start" }, { text: "0 N", at: [2.85, 0], tone: "orange", name: "start" },
        { spring: [[0, -0.9], [2.8, -0.9]], turns: 9, tone: "blue", name: "start" }, { dot: [2.8, -0.9], size: 1.3, name: "start" }, { arrow: [[2.8, -0.9], [3.3, -0.9]], tone: "orange", label: "25 N", side: "right", name: "start" },
        { spring: [[0, -1.8], [3.4, -1.8]], turns: 9, tone: "blue", name: "start, half" }, { dot: [3.4, -1.8], size: 1.3, name: "start, half" }, { arrow: [[3.4, -1.8], [4.4, -1.8]], tone: "orange", label: "50 N", side: "right", name: "start, half" },
        { spring: [[0, -2.7], [4, -2.7]], turns: 9, tone: "blue", name: "start" }, { dot: [4, -2.7], size: 1.3, name: "start" }, { arrow: [[4, -2.7], [5.5, -2.7]], tone: "orange", label: "75 N", side: "right", name: "start" },
        { spring: [[0, -3.6], [4.6, -3.6]], turns: 9, tone: "blue", name: "last" }, { dot: [4.6, -3.6], size: 1.3, name: "last" }, { arrow: [[4.6, -3.6], [6.6, -3.6]], tone: "orange", label: "100 N", side: "right", name: "last" },
        { span: [[2.2, -4.35], [4.6, -4.35]], label: "1 m", side: "below", name: "rest" },
      ],
      alt: "The same spring five times, one below the other: at rest, and stretched by 0.25, 0.5, 0.75 and 1 meter. Beside it stands your pull: 0, 25, 50, 75 and 100 newtons. The arrow grows by the same piece each time. The middle one, 50 newtons, is half of the last.",
    }, lines: [
      { do: "(0 + 25 + 50 + 75) × 0.25 = 37.5 J", why: "We cut the meter into four steps of 0.25 m and pretend that during each step the force stays what it was at the beginning.", point: ["start"] },
      { do: "The true work is more", why: "The pull grows during every step, and we always used its smallest value. With finer steps we'd miss less.", ask: "Is 37.5 J too much or too little?", point: ["start", "last"] },
      { do: "Average force: ½ k x = 50 N", why: "For a spring we can get the exact answer without cutting anything up. The force grows evenly from zero to 100 N, so on average it's half of that, which is the pull in the middle row.", point: ["half"] },
      { do: "½ k x × x = ½ k x² = 50 J", why: "Multiply the average force by the distance x and you have the work." },
    ], end: "The spring gives all of this work back when you let it go, so it's another kind of stored energy: U = ½ k x²." },
    { kind: "try", title: "Chop it up and add", body: ["The straight line is the pull of the spring as you stretch it to 1 meter. The staircase pretends that the force stays fixed during each step. Increase the number of steps and watch the two totals."],
      demo: { plot: "chop" },
      saw: "The area under the staircase is the sum of force times distance for all the steps. With 4 steps it misses a quarter of the true work, and with 40 it misses only a fortieth. As the steps get finer, the staircase closes in on the triangle under the line, and the area of that triangle is ½ k x²." },
    { kind: "number", question: "A spring with k = 200 N/m is stretched 0.1 m. How much energy does it hold?", answer: 1, unit: "J", hint: "Use ½ k x², and remember to square 0.1 first.", why: "½ × 200 × 0.01 = 1 joule." },
    { kind: "read", title: "Climbing away from a planet", body: [
      "Gravity changes with distance too, if you go far enough. The pull between two masses M and m is G M m / r², where r is the distance between their centers and G is a constant of nature. How much work does it take to climb away from a planet?",
      "We can't use m g h, because that assumes the pull is the same at every height, and at twice the distance from the center it's only a quarter as strong. We can't use the average trick from the spring either, because this force doesn't change evenly. So it looks as if we're stuck with adding up a lot of tiny steps.",
      "But there's a beautiful way out. Suppose we could find some quantity that changes, in every step, by exactly the amount of work that step takes. Then we wouldn't have to add anything. We'd just compare its value at the start with its value at the end. For a force that goes as 1/r², the quantity to look at is 1/r, and we'll check that by taking one step.",
    ], sketch: { after: 2,
      kind: "free", shows: "A planet, and the pull on the same thing at two places: on its surface, and at twice that distance from its center. The second arrow is a quarter as long", points: { C: [0, 0], A: [1.5, 0], B: [3, 0] }, parts: [
        { circle: "C", r: 1.5, fill: true, tone: "blue", name: "planet" }, { dot: "C", label: "M", side: "above", name: "planet" }, { arrow: "A C~A:0.2", tone: "orange", weight: "thick", label: "pull", side: "above", name: "near" }, { arrow: [[3, 0], [2.7, 0]], tone: "orange", weight: "thick", label: "¼", side: "above", name: "far" },
        { dot: "A", size: 1.4, tone: "gold", name: "near" }, { dot: "B", size: 1.4, tone: "gold", label: "m", side: "right", name: "far" }, { span: [[0, -1.5], [1.5, -1.5]], away: -16, label: "r", side: "below" }, { span: [[0, -1.5], [3, -1.5]], away: -52, label: "2 r", side: "below" },
      ],
    } },
    { kind: "work", title: "One small step up", body: [
      "Climb one small step of length s, from r to r + s. We want to know how much 1/r drops, and how much work the step takes.",
    ], lines: [
      { do: "Drop = 1/r − 1/(r + s)", why: "This is the value before the step, minus the value after it." },
      { do: "= (r + s − r) / (r (r + s)) = s / (r (r + s))", why: "To subtract the fractions we give them the same denominator, r times (r + s). On top, everything cancels except s." },
      { do: "≈ s / r²", why: "Because s is tiny, r + s is practically r. With r = 10 and s = 0.01, the denominator is 100.1 instead of 100, and smaller steps make the difference even smaller." },
      { do: "Cost of the step = (G M m / r²) × s", why: "This is just force times distance. You have to pull as hard as gravity does, over the length s." },
      { do: "Cost = G M m × (drop in 1/r)", why: "The s / r² in the cost is the drop we just found. So the work for the step is a constant times the drop in 1/r.", ask: "Compare the last two lines. What do they have in common?" },
    ], end: "That's the quantity we were hoping for." },
    { kind: "work", title: "Add up the whole climb", body: [
      "Now let's climb all the way from a distance R to a distance r. We'll do it in three steps, stopping at r₁ and r₂, but you'll see that a million steps would work the same way. The curve in the drawing is 1/r.",
    ], sketch: {
      kind: "curves", x: [0, 4.6], y: [0, 1.12], names: ["distance", ""], curves: [{ of: "1 / x", from: 0.9, label: "1/r", name: "curve", tone: "purple" }], marks: [{ x: 1, name: "stops", drop: ["R", "1/R"] }, { x: 1.5, name: "stops", drop: ["r₁", "1/r₁"] }, { x: 2.3, name: "stops", drop: ["r₂", "1/r₂"] }, { x: 4, name: "stops", drop: ["r", "1/r"] }],
      also: [{ line: [[0.1, 1], [0.1, 0.6667]], tone: "orange", weight: "thick", name: "drops" }, { line: [[0.1, 0.6667], [0.1, 0.4348]], tone: "blue", weight: "thick", name: "drops" }, { line: [[0.1, 0.4348], [0.1, 0.25]], tone: "gold", weight: "thick", name: "drops" }, { span: [[0.34, 0.25], [0.34, 1]], tone: "ink", name: "sum" }],
      alt: "A graph of the number 1/r. It falls as the distance grows. The distances R, r₁, r₂ and r are marked, with the values 1/R, 1/r₁, 1/r₂ and 1/r. Between these values lie three drops, one on top of the other. Together they reach from 1/R down to 1/r.",
    }, lines: [
      { do: "Drops: (1/R − 1/r₁) + (1/r₁ − 1/r₂) + (1/r₂ − 1/r)", why: "There's one bracket for each step, and in the drawing they're the three colored pieces.", point: ["+drops", "stops"] },
      { do: "Sum = 1/R − 1/r", why: "The first bracket takes away 1/r₁ and the second puts it back, and the same happens with 1/r₂. All the stops in between cancel, and only the start and the end are left.", ask: "Which numbers cancel?", point: ["drops", "+sum"] },
      { do: "W = G M m (1/R − 1/r)", why: "Every step costs G M m times its drop, so the whole climb costs G M m times the whole drop.", point: ["sum"] },
      { do: "Without end, for 1 kg from the ground: G M / R = g R ≈ 63 million J", why: "The farther you go, the closer 1/r gets to zero, so only 1/R is left. And since g = G M / R² at the ground, G M / R is just g times R, or 9.8 times 6.4 million meters.", ask: "And if you climb on and on, without end?" },
    ], end: "So gravity never completely stops pulling on you, but it fades so quickly that getting away from it forever takes only a finite amount of energy." },
    { kind: "read", title: "Below zero: a debt", body: [
      "So what's the potential energy U of something out in space? With m g h we could measure the height from wherever we liked, the floor or the street. We get to choose here too, and the most convenient choice is to call U zero very far away, where the pull has faded to nothing.",
      "Getting there from a distance r takes G M m / r of work, as we just found. If you have to add that much energy to reach zero, you must be that far below zero now. So the potential energy is U = −G M m / r.",
      "You can think of the minus sign as a debt. On the ground, each kilogram owes 63 million joules, and it has to pay all of it before it's free. At twice the distance from the center it owes only half as much, about 31 million. And −31 is more than −63, so U is still higher when you're farther up, just as it was with m g h.",
    ], sketch: {
      after: 3, kind: "levels", levels: [{ energy: 0, label: "0\nfar away" }, { energy: -31, label: "−31 million J\ntwice as far" }, { energy: -63, label: "−63 million J\non the ground" }], jumps: [{ from: 2, to: 0 }],
    } },
    { kind: "read", title: "What has become of m g h?", body: [
      "Now we have two formulas for the same thing, U = m g h and U = −G M m / r, and they don't look at all alike. Near the ground they'd better agree. Let's climb a small height h from the surface, where r is the Earth's radius R. That's 6.4 million meters, so a few meters up is a single tiny step, and we know a step costs G M m s / r². With R for r and h for s, the cost is G M m h / R². And since g = G M / R², as we saw in the lesson on gravity, that's just m g h.",
      "So m g h wasn't wrong. It's what the full formula looks like when you hardly move compared with the size of the planet. Even for an airliner 10 km up, it's off by only 0.16%.",
    ] },
    { kind: "read", title: "Any path, however curved", body: [
      "We've only climbed straight up so far. What if you take a winding path? You can replace any path with a staircase of tiny steps, some straight out or in and others around at a fixed distance, like the orange and blue ones in the drawing. That's allowed because a slanted step is just one of each, added as arrows, and the work is the sum of the two. The steps around are at right angles to the pull, so they cost nothing. Only the change in r matters, and the work comes out the same for every path between the same two places.",
      "That means our bookkeeping works for anything in orbit: ½ m v² − G M m / r stays the same all the way around. When a comet falls toward the Sun, its potential energy drops, so its kinetic energy has to rise by the same amount. Halley's comet does about 54 km/s when it passes the Sun, and less than 1 km/s at the far end of its orbit.",
    ], sketch: {
      kind: "free", shows: "A curved path that leads away from a planet and around it. It is replaced by a staircase of steps straight out and steps around at a fixed distance", points: { C: [0, 0] }, parts: [
        { circle: "C", r: 1, fill: true, tone: "green", name: "planet" }, { line: [[1.337, 0.188], [1.645, 0.29], [1.736, 1.127], [1.381, 2.048], [0.449, 2.835], [-0.949, 3.103], [-2.032, 2.6]], smooth: true, dash: true, name: "path" },
        { arc: "C", r: 1.75, from: 8, to: 30, tone: "blue", name: "around" }, { arc: "C", r: 2.15, from: 30, to: 53, tone: "blue", name: "around" }, { arc: "C", r: 2.55, from: 53, to: 78, tone: "blue", name: "around" }, { arc: "C", r: 2.95, from: 78, to: 104, tone: "blue", name: "around" }, { arc: "C", r: 3.3, from: 104, to: 128, tone: "blue", name: "around" },
        { arrow: [[1.337, 0.188], [1.733, 0.244]], tone: "orange", weight: "thin", name: "out" }, { arrow: [[1.516, 0.875], [1.862, 1.075]], tone: "orange", weight: "thin", name: "out" }, { arrow: [[1.294, 1.717], [1.535, 2.037]], tone: "orange", weight: "thin", name: "out" }, { arrow: [[0.53, 2.494], [0.613, 2.886]], tone: "orange", weight: "thin", name: "out" }, { arrow: [[-0.714, 2.862], [-0.798, 3.202]], tone: "orange", weight: "thin", name: "out" },
      ],
      alt: "A planet, and a dotted curved path that leads away from it and around it. Along the path runs a staircase of five orange steps straight out and five blue steps around, each of these at a fixed distance.",
    } },
    { kind: "ask", question: "The potential energy of each kilogram of a space probe goes from −60 million J to −20 million J. What has happened?", answer: 1, options: [
      { text: "The probe has come closer, because 20 is a smaller number than 60", why: "Watch the minus sign. Owing 20 is better than owing 60, so −20 is higher than −60." },
      { text: "The probe has moved farther away, because −20 is more than −60", why: "Right. Its debt is smaller now, so it's farther out. Each kilogram needed 40 million J for that, either from an engine or from the probe's own motion, in which case it slowed down." },
      { text: "Something is wrong, since energy can't be less than zero", why: "That's true for kinetic energy. But for potential energy we choose where zero is, and we put it very far away, so everything closer in is below zero." },
    ] },
    { kind: "work", title: "Going deeper: how far does a stone get?", body: [
      "Suppose you could throw a stone straight up at 8 km/s, and there were no air. How high would it go? Since T + U can't change, we just need to compare the start with the highest point. We'll work with one kilogram, because the mass cancels in the end. For the Earth, G M / R is 62.6 million J per kilogram, which we rounded to 63 before.",
    ], lines: [
      { do: "Start: U = −62.6 million J", why: "That's the debt of each kilogram on the ground." },
      { do: "Start: T = ½ × 8,000² = 32 million J", why: "This is ½ v² for one kilogram, with v in meters per second." },
      { do: "T + U = 32 − 62.6 = −30.6 million J", why: "This total stays the same the whole way up." },
      { do: "At the top: U = −30.6 million J", why: "At the highest point the stone stops for an instant, so T is zero and the whole total is U.", ask: "What is special about the highest point?" },
      { do: "62.6 / 30.6 = 2.05 Earth radii", why: "U goes as 1/r. The debt has become 2.05 times smaller, so the distance from the center must be 2.05 times larger." },
    ], end: "So the stone gets a little more than one Earth radius above the ground before it falls back. If you throw it faster, the total gets closer to zero and the turning point moves farther out. Let's see what happens when the total reaches zero." },
    { kind: "try", title: "Can it get away?", body: ["We're throwing a stone straight up from the Earth, without air. The curve is the potential energy of each kilogram, and the flat line is its total energy. The gap between them is the kinetic energy it has left. Increase the launch speed until the two no longer meet."],
      demo: { plot: "escape" },
      saw: "Where the lines meet, the kinetic energy has run out, so the stone turns around. At about 11.2 km/s the total energy reaches zero. The curve never quite gets that high, so the lines never meet, and the stone never comes back." },
    { kind: "number", question: "At escape speed the total energy is zero, so ½ m v² = G M m / R. Since G M / R² = g, that is v = √(2 g R). With g = 9.8 m/s² and the Earth's radius R = 6.4 million meters, what is v in km/s?", answer: 11.2, unit: "km/s", hint: "2 × 9.8 × 6,400,000 is about 125 million. Take the square root, then divide by 1,000.", why: "√125,440,000 = 11,200 m/s, or 11.2 km/s. The mass of the stone cancelled, so a pebble and a rocket need the same speed." },
    { kind: "read", title: "Everybody pulls on everybody", body: [
      "The real solar system has more than two bodies in it. The Sun pulls on the planets, and all the planets pull on the Sun and on each other. Can we still write down one total energy that never changes? We can. You add up ½ m v² for every body, and then one term −G m₁ m₂ / r for every pair.",
      "But why one term for each pair? The Sun pulls on the Earth, and the Earth also pulls on the Sun. That's two forces, and each one does work, so you might expect two terms. To see why there's only one, let's follow both forces for one tiny moment.",
    ] },
    { kind: "work", title: "One gap, one term", body: [
      "Pick any two of the bodies. In one tiny moment, the first moves by a small arrow s₁ and the second by s₂, in whatever directions they like.",
    ], sketch: {
      kind: "free", shows: "Two bodies that pull on each other. The pulls lie on the line between them and are equally long and opposite. Each body also has a small arrow for its step", points: { two: [0, 0], one: [5, 0.9], two2: [0.95, 0.75], one2: [4.65, 2.15] }, parts: [
        { line: "two one", tone: "quiet", name: "gap" }, { arrow: "two2 one2", dash: true, tone: "purple", name: "after" }, { arrow: ["one", [3.425, 0.617]], tone: "orange", weight: "thick", label: "F", side: "below", name: "pulls" }, { arrow: ["two", [1.575, 0.283]], tone: "orange", weight: "thick", label: "−F", side: "below", name: "pulls" },
        { arrow: "one one2", tone: "blue", label: "s₁", side: "right", name: "steps" }, { arrow: "two two2", tone: "blue", label: "s₂", side: "above", name: "steps" },
        { dot: "one", size: 2, tone: "gold", label: "first", side: "right", name: "bodies" }, { dot: "two", size: 2, tone: "gold", label: "second", side: "left", name: "bodies" },
      ],
      alt: "Two bodies with a line between them. The pull F on the first points to the second, and the pull −F on the second points to the first. Both are equally long. From each body starts a small arrow for its step, s₁ and s₂. A dotted arrow joins the tips of the two steps, and it is shorter than the line before.",
    }, lines: [
      { do: "Two forces, F and −F. Two works, F · s₁ and −F · s₂", why: "By Newton's third law the two pulls are equal and opposite. If F is the pull on the first body, the pull on the second is −F. The work each one does is its dot product with that body's step.", point: ["pulls", "steps", "bodies"] },
      { do: "F · s₁ − F · s₂ = F · (s₁ − s₂)", why: "We want the total, so we add the two works. F is in both of them, and we can factor it out just as we would with ordinary numbers." },
      { do: "s₁ − s₂ = change of the arrow that joins the two", why: "Picture an arrow from the second body to the first. The first body moves its tip and the second moves its tail, so the dotted arrow is what it turns into. If both bodies moved by the same step, the arrow wouldn't change at all.", ask: "What if both bodies move by the same step?", point: ["gap", "steps", "bodies", "+after"] },
      { do: "Work = force × how much the gap has closed", why: "F points along the line between the bodies, so the dot product keeps only the part of the change along that line, and that's how much closer they've come. If they just circle each other, the distance stays the same and no work is done.", point: ["pulls", "gap", "after"] },
    ], end: "So both forces together do the same work as if one body had stayed put and the other had fallen toward it. We already know the potential energy for that: −G m₁ m₂ / r, once for the pair." },
    { kind: "read", title: "Only the grand total stands still", body: [
      "In a crowd like this, no single body gets to keep its own energy. The planets are always passing a little of it back and forth, and only the grand total stays fixed.",
      "Space engineers take advantage of that. If you send a spacecraft past Jupiter so that it swings around behind the planet, it leaves going faster than it arrived, and Jupiter pays for it by slowing down a tiny bit.",
    ] },
    { kind: "read", title: "Going deeper: how Jupiter gives a push", body: [
      "You might object that a spacecraft speeds up as it falls toward Jupiter and then loses that speed again as it climbs away. That's true if you're watching from Jupiter. From there, it leaves exactly as fast as it came, only in a different direction. Those are the two blue arrows in the drawing. But Jupiter itself is moving around the Sun at 13 km/s, the gold arrow, and to get the speed as seen from the Sun you have to add that to both. Before the encounter the two partly cancel, and afterward they point almost the same way, so the total is much longer.",
      "It's like throwing a ball at the front of an oncoming train. The engineer sees it bounce off as fast as it came in, but you see it come back much faster than you threw it, and the train has lost a trace of its speed. Gravity does the same thing without any contact, and many of the spacecraft sent to the outer planets have picked up speed this way.",
    ], sketch: {
      kind: "free", shows: "Arrows of velocity. The one of Jupiter is level, and from its tip start two equally long arrows for the craft as seen from Jupiter, before and after. The arrows from the start to their tips are the velocities seen from the Sun: a short one before and a long one after", points: { S: [0, 0], J: [13, 0], in: [8, 8.66], out: [22.397, 3.42] }, parts: [
        { arrow: "S in", tone: "purple", label: "before", side: "above", name: "before" }, { arrow: "S out", tone: "orange", weight: "thick", label: "after", side: "above", name: "after" }, { arrow: "S J", tone: "gold", label: "13 km/s", side: "below", name: "Jupiter" },
        { arrow: "J in", tone: "blue", name: "craft" }, { arrow: "J out", tone: "blue", name: "craft" },
      ],
    } },
    { kind: "number", question: "Five stars move under each other's gravity. How many pair terms go into the potential energy?", answer: 10, unit: "pairs", hint: "Each star has 4 partners, but if you count that way you count every pair twice.", why: "5 × 4 ÷ 2 = 10." },
    { kind: "read", title: "The pull of a big flat sheet", body: [
      "We've been treating planets as if they were points, but the Earth is an enormous ball of rock, and every rock in it pulls on you from a different direction. How do we add all that up? Let's warm up with something simpler, a very wide, flat sheet of matter.",
      "Look at the sheet through a narrow cone, like a paper funnel with its tip at your eye. You see a small patch of it. If you step back to twice the distance, the patch becomes twice as wide and twice as high, so there's 4 times as much mass in your cone. But every kilogram of it is twice as far away and pulls only a quarter as hard. The two effects cancel exactly.",
      "The same is true for every cone, slanted or not, so it's true for the whole sheet. You can back away from it and the pull doesn't get any weaker, as long as you're still close enough that the sheet seems endless.",
      "If each square meter has a mass σ (the Greek letter sigma), the pull on each kilogram turns out to be 2π G σ. As you'd expect, there's no distance in it. The 2π is less obvious, and we'll work it out in a moment.",
    ], sketch: { after: 2, kind: "spread", labels: { source: "eye", near: "r", far: "2 r" } } },
    { kind: "work", title: "Going deeper: how hard does it pull?", body: [
      "Soon we'll get the 2π by adding up rings, but the cones can give it to us too. Let's take one narrow cone and work out its share of the pull.",
      "First we need a way to say how wide the cone is. Imagine a glass ball of radius 1 around your eye. The cone cuts a little piece out of it, and we'll call the area of that piece p. It tells you how much of your view the cone takes up.",
    ], sketch: {
      kind: "patch", cone: true, angle: 40, labels: { shadow: "p r²", patch: "", normal: "" }, rough: "The cone is drawn much too wide.",
      also: [{ arc: "eye", r: 2.3, from: -13, to: 13, tone: "orange", weight: "thick", label: "p", side: "right", name: "piece" }],
    }, lines: [
      { do: "Cut straight across, the cone has the area p r²", why: "At distance 1 the area is p. At distance r the cone is r times as wide and r times as high.", point: ["piece", "+shadow"] },
      { do: "On the slanted sheet: p r² / cos θ", why: "The sheet is usually tilted compared with that straight cut, so the cone covers a longer patch of it, the way a flashlight held at an angle makes a longer spot. The tilt θ is the angle between your dotted line of sight and the short arrow, which stands at right angles to the sheet. The straight cut is like a shadow of the patch, cos θ times as big, so the patch itself is bigger by 1 / cos θ.", point: ["shadow", "+patch", "+normal", "+angle", "sight"] },
      { do: "Mass of the patch: σ p r² / cos θ", why: "Multiply the area by the mass of each square meter." },
      { do: "Its pull on 1 kg: G σ p / cos θ", why: "The pull is G times the mass, divided by r², so the r² cancels. That's what we already noticed when we stepped back.", ask: "Divide by r². What happens to the distance?" },
      { do: "Straight toward the sheet: G σ p", why: "Only the share cos θ of this slanted pull points straight at the sheet, and that cancels the 1 / cos θ. At 60°, for example, the cone holds twice as much rock, but only half of its pull counts.", point: ["normal", "angle", "sight"] },
    ], end: "So every piece of your view contributes the same amount for its size, whether you're looking straight at the sheet or far off to the side." },
    { kind: "read", title: "Going deeper: all directions together", body: [
      "Now we add up all the cones. The sideways pulls cancel, because for every patch there's another one on the opposite side. What's left is G σ p for each piece of your view, pointing straight at the sheet.",
      "So we just need the total area of all the little pieces p. An endless sheet fills exactly half of all the directions you can look in, so the pieces cover half of the glass ball. A ball of radius a has the area 4π a², which we'll derive a few screens from now. With a radius of 1, half of it is 2π.",
      "And that's where 2π G σ comes from. It's a weak pull, by the way. Even an endless sheet of rock 1 km thick would pull on you with only about a nine-thousandth of the Earth's pull.",
    ] },
    { kind: "read", title: "Two sheets", body: [
      "Now put a second, identical sheet next to the first and float somewhere between them. One pulls you to the left and the other to the right. You might expect the nearer one to win, but distance doesn't matter for a sheet, so the pulls cancel no matter where you are in the gap. If you go outside, both sheets are on the same side of you, their pulls add, and you feel 4π G σ.",
      "We'll meet these two sheets again when we get to electricity, only then they'll be made of charge.",
    ], sketch: {
      kind: "free", shows: "Two sheets seen from their edge, and the pulls of both at two places. Between the sheets they point in opposite directions, outside they point the same way", points: { A: [1.7, 0], B: [8.4, 0] }, parts: [
        { line: [[0, -1.6], [0, 1.6]], tone: "blue", weight: "thick", name: "first" }, { line: [[5.2, -1.6], [5.2, 1.6]], tone: "gold", weight: "thick", name: "second" },
        { arrow: ["A", [0.4, 0]], tone: "blue", name: "between" }, { arrow: ["A", [3, 0]], tone: "gold", name: "between" }, { dot: "A", size: 1.5, label: "cancel", side: "above", name: "between" }, { text: "you", at: [1.7, -0.62], name: "between" },
        { arrow: ["B", [7.1, 0]], tone: "blue", name: "outside" }, { arrow: [[7.1, 0], [5.8, 0]], tone: "gold", name: "outside" }, { dot: "B", size: 1.5, name: "outside" }, { text: "4π G σ", at: [7.1, 0.55], name: "outside" }, { text: "you", at: [8.4, -0.62], name: "outside" },
      ],
      alt: "Two sheets seen from their edge. Between them, nearer to the first, two equally long pulls point to the left and to the right and cancel. Outside, both pulls point the same way, and together they make 4π G σ.",
    } },
    { kind: "ask", question: "A flat disc of rock is 100 km across, far out in space. You measure its pull 10 m above the middle, then 20 m above it, and then from 10,000 km away. What do you find?", answer: 1, options: [
      { text: "The same pull all three times, because a flat sheet pulls equally hard at any distance", why: "That works only while the sheet looks endless. From 10,000 km away the disc is a small spot in the sky, and stepping back doesn't bring any new rock into your cone." },
      { text: "The same at 10 m and 20 m, but almost nothing from 10,000 km", why: "Right. At 10 and 20 m the edge is so far away that the disc might as well be endless. From very far away it looks like a point, and the pull falls off as the square of the distance again." },
      { text: "A quarter as strong at 20 m as at 10 m, and almost nothing from 10,000 km", why: "That's the rule for a point. Close above a wide sheet, doubling your distance brings 4 times as much rock into your cone, which makes up for the weaker pull." },
    ] },
    { kind: "read", title: "The same sheet, ring by ring", body: [
      "Let's get that 2π from a straightforward sum. It's worth doing, because the sum also tells us about sheets that do have an edge. You're at a height h above the middle of a round, flat disc, and we cut the disc into thin rings around the point below you. First we'll find the pull of one ring, and then we'll add up the rings with the same trick we used for the climb.",
      "We'll need a few letters. The radius of a ring is ρ (the Greek letter rho), its width is w, and its distance from you is r. As before, σ is the mass of each square meter.",
    ], sketch: {
      kind: "rings", high: 1.7, out: 1.05, labels: { height: "h", radius: "ρ", slanted: "r" }, also: [{ dot: "top", size: 1.4, tone: "orange", label: "you", side: "above", name: "you" }, { span: [[-1.374, 0, 0], [-1.714, 0, 0]], label: "w", side: "left", tone: "ink", name: "width" }],
    } },
    { kind: "work", title: "The pull of one ring", body: [
      "Rings are a good choice because every point on a ring is at the same distance from you. So how hard does one of them pull on each kilogram of you? In the drawing we're looking at the disc from its edge.",
    ], sketch: {
      kind: "free", shows: "The disc seen from its edge, with you above its middle. The ring shows on both sides. A slanted pull goes to each side, and their sideways parts are opposite", points: { you: [0, 3], M: [0, 0], E: [2.25, 0], W: [-2.25, 0], P: [1.14, 1.48], Q: [-1.14, 1.48], D: [0, 1.48] }, parts: [
        { line: [[-3.3, 0], [3.3, 0]], tone: "blue", weight: "thick", name: "disc" }, { line: "you W", tone: "quiet", weight: "thin" }, { line: "you M", label: "h", side: "left", name: "distances" }, { line: "M E", tone: "purple", weight: "thick", label: "ρ", side: "below", name: "distances" }, { line: "you E", tone: "gold", label: "r", side: "right", name: "distances" }, { angle: "you M E" },
        { line: [[2.05, 0], [2.45, 0]], tone: "orange", weight: "thick", name: "ring" }, { line: [[-2.45, 0], [-2.05, 0]], tone: "orange", weight: "thick", name: "ring" }, { span: [[-2.45, 0], [-2.05, 0]], away: -14, label: "w", side: "below", name: "ring" },
        { line: "D P", dash: true, tone: "quiet", name: "sideways" }, { line: "D Q", dash: true, tone: "quiet", name: "sideways" }, { arrow: "you P", tone: "orange", name: "pull" }, { arrow: "you Q", tone: "orange", name: "pull" }, { arrow: "you D", tone: "green", weight: "thick", name: "straight" }, { dot: "you", size: 1.6, label: "you", side: "above" },
      ],
      alt: "The disc seen from its edge, with you at the height h above its middle. The ring shows on both sides, at the distance ρ from the middle and w wide. A slanted line of length r leads from you to the ring on each side, and a pull points along each of them. Their sideways parts are opposite, and an arrow straight down shows the part that counts.",
    }, lines: [
      { do: "r² = h² + ρ²", why: "Go straight down to the middle of the disc and then out to the ring. That's a right angle, so Pythagoras gives us the slanted distance r.", point: ["distances"] },
      { do: "Area 2π ρ w, so mass σ × 2π ρ w", why: "If you cut the ring open and lay it out straight, it's a strip with length 2π ρ and width w. Every square meter of it has the mass σ.", point: ["ring"] },
      { do: "If it all came straight: 2π G σ ρ w / r²", why: "If all of the ring pulled in the same direction, the force on each kilogram would be G times its mass, divided by r².", point: ["+pull"] },
      { do: "Straight toward the disc: the share h / r", why: "But the pulls are slanted, and their sideways parts cancel from opposite sides of the ring. Only the part straight toward the disc is left, the green arrow. Its triangle has the same shape as the triangle of distances, so the share that counts is h / r.", ask: "How much of it points straight at the disc?", point: ["pull", "+sideways", "+straight"] },
      { do: "One ring: 2π G σ h × ρ w / r³", why: "We multiply the pull by that share, and the r² and the r combine to r³.", point: ["straight", "ring"] },
    ], end: "And there's our 2π. It comes from the circumference of a ring." },
    { kind: "work", title: "From ring to ring", body: [
      "Now we'd like to add up all the rings, but as we go outward ρ and r both change, and that makes a mess. For the climb we were saved by writing every step as a drop in 1/r. Let's try to do that here. We need to know how much r grows when we step out from one ring to the next.",
    ], sketch: {
      kind: "free", shows: "You above the middle of the disc, with slanted lines to one ring and to the next one. The second line is a little longer", rough: "The step w is drawn much too large.", points: { you: [0, 3], M: [0, 0], E: [2.25, 0], N: [3.15, 0], F: [2.7155, 0.4138] }, parts: [
        { line: [[-0.5, 0], [4.2, 0]], tone: "blue", weight: "thick", name: "disc" }, { line: "you M", label: "h", side: "left", name: "height" }, { line: "M E", tone: "purple", weight: "thick", label: "ρ", side: "below", name: "radius" }, { angle: "you M E" }, { line: "you E", tone: "gold", label: "r", side: "left", name: "r" },
        { line: "you F", tone: "quiet", weight: "thin", name: "new" }, { arc: "you", r: 3.75, from: -53.13, to: -43.6, dash: true, tone: "quiet", name: "new" }, { arrow: "E N", tone: "orange", weight: "thick", label: "w", side: "below", name: "step" }, { line: "F N", tone: "green", weight: "thick", label: "step in r", side: "right", name: "growth" }, { dot: "you", size: 1.6, label: "you", side: "above" },
      ],
      alt: "You above the middle of the disc, at the height h. A slanted line r leads to a ring at the distance ρ from the middle. The step w leads on to the next ring. The line from you to that one is a little longer. The piece that is added, the step in r, is shorter than w.",
    }, lines: [
      { do: "r² grows by 2 ρ w", why: "We go from ρ to ρ + w, so ρ² grows by 2 ρ w, plus a tiny w² that we can ignore. Your height h doesn't change, and r² is h² + ρ², so r² grows by the same amount.", point: ["height", "radius", "step"] },
      { do: "r² also grows by 2 r × (step in r)", why: "We can use the same rule for squares on r itself. The step in r is the green piece, the extra length of the new distance.", point: ["r", "+new", "+growth"] },
      { do: "ρ w = r × (step in r)", why: "These are two ways of writing the same growth, so they must be equal. Then we divide both by 2.", ask: "Two ways to say the same growth. What follows?", point: ["radius", "step", "r", "growth"] },
      { do: "One ring: 2π G σ h × (step in r) / r²", why: "Now replace ρ w in the pull of the ring. One r cancels, so the r³ becomes r²." },
      { do: "(step in r) / r² = drop in 1/r", why: "This is exactly what we found when we climbed away from the planet." },
    ], end: "So each ring pulls with 2π G σ h times its own drop in 1/r, and we know how to add up drops." },
    { kind: "read", title: "Only the two ends remain", body: [
      "When we add up all the rings, everything in between cancels, just as it did for the climb. We only need to know how far away the first ring is and how far away the last one is. The first is right below you, at a distance h. The last is the rim of the disc, and we'll call its distance D.",
      "So all the drops together come to 1/h − 1/D. Multiply that by 2π G σ h, which is the same for every ring:",
      "pull on each kilogram = 2π G σ h (1/h − 1/D) = 2π G σ (1 − h/D)",
      "If the sheet has no edge, D is infinite and h/D is zero. The pull is then 2π G σ at any height, as we said before.",
      "If the disc does have an edge, h/D tells you what you're missing. It hardly matters as long as you're much closer to the middle than to the rim. For the disc in the last question, 10 m up, h/D is 10 / 50,000, or a fiftieth of one percent.",
    ], sketch: {
      kind: "free", shows: "You above the middle of a disc that is seen from its edge, and lines from you to one ring after another: the first straight down, each next one longer, the last to the rim", points: { you: [0, 2.2], M: [0, 0], rim: [3.25, 0] }, parts: [
        { line: [[-3.25, 0], "rim"], tone: "blue", weight: "thick", name: "disc" }, { line: ["you", [0.65, 0]], tone: "quiet", weight: "thin", name: "ways" }, { line: ["you", [1.3, 0]], tone: "quiet", weight: "thin", name: "ways" }, { line: ["you", [1.95, 0]], tone: "quiet", weight: "thin", name: "ways" }, { line: ["you", [2.6, 0]], tone: "quiet", weight: "thin", name: "ways" },
        { line: "you M", tone: "orange", label: "h", side: "left", name: "first" }, { line: "you rim", tone: "orange", label: "D", side: "right", name: "last" }, { dot: "you", size: 1.6, label: "you", side: "above" },
      ],
      alt: "You above the middle of a disc that is seen from its edge. Lines lead from you to one ring after another. The first goes straight down and is marked h, each next one is longer, and the last goes to the rim and is marked D.",
    } },
    { kind: "number", question: "You hover 3 km above the middle of a flat round disc of rock with a radius of 4 km. What percent of the pull of an endless sheet do you feel?", answer: 40, unit: "%", hint: "Use Pythagoras to find the distance D from you to the rim. Then work out 1 − h/D.", why: "D = √(3² + 4²) = 5 km, and 1 − 3/5 = 0.4, or 40%. If you were only 30 m up, you'd miss less than 1%." },
    { kind: "read", title: "Slice a hollow shell", body: [
      "Now we're ready for round things. We'll start with a thin hollow shell, like a basketball, with radius a and mass M spread evenly over it. You have a mass m, and you're at a distance R from its center. How hard does the shell pull on you?",
      "Every bit of the shell pulls in a different direction, and adding up all those arrows would be painful. So we'll add up the potential energy instead, because energy is just a number and has no direction. Each bit of the shell contributes −G times m times its own mass, divided by its distance from you. Once we have the energy, we can get back to the force.",
      "To do the sum, cut the shell into rings like a loaf of bread, with all the slices equally thick and at right angles to the line between you and the center. The drawing shows it from the side. All the points of one ring are at the same distance from you, so for each ring we need just two things: its mass and that distance.",
    ], sketch: {
      after: 3, kind: "free", shows: "A hollow ball seen from the side, cut into ten upright slices of equal thickness. One slice is marked, and two equally long lines lead from you to its upper and its lower end", points: { C: [0, 0], you: [4.3, 0], up: [0.6, 1.908], low: [0.6, -1.908] }, parts: [
        { line: [[0.4, 1.96], [0.5, 1.936], [0.6, 1.908], [0.7, 1.873], [0.8, 1.833], [0.8, -1.833], [0.7, -1.873], [0.6, -1.908], [0.5, -1.936], [0.4, -1.96]], closed: true, fill: true, tone: "gold", weight: "none", name: "ring" }, { circle: "C", r: 2, tone: "blue", weight: "thick", name: "shell" }, { line: [[-1.6, 1.2], [-1.6, -1.2]], tone: "blue", weight: "thin", name: "slices" }, { line: [[-1.2, 1.6], [-1.2, -1.6]], tone: "blue", weight: "thin", name: "slices" }, { line: [[-0.8, 1.833], [-0.8, -1.833]], tone: "blue", weight: "thin", name: "slices" }, { line: [[-0.4, 1.96], [-0.4, -1.96]], tone: "blue", weight: "thin", name: "slices" }, { line: [[0, 2], [0, -2]], tone: "blue", weight: "thin", name: "slices" }, { line: [[0.4, 1.96], [0.4, -1.96]], tone: "blue", weight: "thin", name: "slices" }, { line: [[0.8, 1.833], [0.8, -1.833]], tone: "blue", weight: "thin", name: "slices" }, { line: [[1.2, 1.6], [1.2, -1.6]], tone: "blue", weight: "thin", name: "slices" }, { line: [[1.6, 1.2], [1.6, -1.2]], tone: "blue", weight: "thin", name: "slices" },
        { line: "C you", tone: "quiet", weight: "thin" }, { line: "you up", tone: "gold", name: "ways" }, { line: "you low", tone: "gold", name: "ways" },
        { line: [[0.4, 1.96], [0.5, 1.936], [0.6, 1.908], [0.7, 1.873], [0.8, 1.833]], tone: "orange", weight: "thick", name: "ring" }, { line: [[0.4, -1.96], [0.5, -1.936], [0.6, -1.908], [0.7, -1.873], [0.8, -1.833]], tone: "orange", weight: "thick", name: "ring" }, { dot: "C", name: "center" }, { dot: "you", size: 1.6, label: "you", side: "right" }, { span: [[0, -2.15], [4.3, -2.15]], away: -4, label: "R", side: "below" },
      ],
      alt: "A hollow ball seen from the side, cut into ten upright slices of equal thickness. You are outside of it, at the distance R from its center. One slice is marked, and two equally long lines lead from you to its upper and its lower end.",
    } },
    { kind: "work", title: "All the rings have the same mass", body: [
      "Spheres have a surprising property: all of these rings have the same area, and so the same mass, even though the ones near the ends are so much smaller around. Let's check it for a ring at a distance x from the center, in a slice of thickness s.",
    ], sketch: { kind: "shell", at: 0.8, rough: "The slice is drawn too thick. On the right you see its peel enlarged." }, lines: [
      { do: "Radius of the ring: b, with b² = a² − x²", why: "Every point of the shell is at a distance a from the center. To get to the ring you go x along the middle line and then b outward, so by Pythagoras x² + b² = a². Near the ends x is large, so b is small.", point: ["radius", "x", "ring"] },
      { do: "Width of its peel: s × a / b", why: "The shell slopes, so the strip of peel is wider than the slice is thick. The tiny triangle, enlarged on the right, tells us by how much. The peel is its long side, and s is one of its short sides. Since the peel is at right angles to a, and s is at right angles to b, this is the big triangle with the sides a, b and x all over again, only shrunk and turned by 90°. That means the peel is to s as a is to b.", point: ["small", "slice", "radius", "ring"] },
      { do: "Area: 2π b × s × a / b = 2π a s", why: "The area is the circumference of the ring times the width of the peel. The b cancels, so it doesn't matter where the ring is.", ask: "Multiply the length by the width. What cancels?", point: ["ring", "peel"] },
      { do: "All slices: 2π a × 2 a = 4π a²", why: "The shell is 2 a from end to end, so that's what all the thicknesses add up to. As a bonus, we get the formula for the area of a sphere.", point: ["shell"] },
      { do: "Mass of one ring: M s / (2 a)", why: "Equal areas have equal masses, so a slice of thickness s holds the fraction s / (2 a) of the total.", point: ["slice"] },
    ], end: "So if you cut an orange into slices of equal thickness, every slice has the same amount of peel. The rings near the ends are smaller, but they slope more, and the two effects cancel exactly." },
    { kind: "read", title: "How far away is a ring?", body: [
      "Next we need the distance r from you to a ring. Say the ring is a distance x from the center, on your side. (For rings on the far side, x is negative.) You're at a distance R from the center, so the middle of the ring is R − x away from you. From there you go b outward, at a right angle, and we know that b² is a² − x². So Pythagoras gives:",
      "r² = (R − x)² + a² − x²",
      "The bracket multiplies out to R² − 2 R x + x². That gives us one x² with a plus and one with a minus, so they cancel:",
      "r² = a² + R² − 2 R x",
      "That will help us a lot, because with no x² left, r² changes by the same amount from each slice to the next.",
    ], sketch: {
      kind: "shell", at: 0.5, you: 2, show: ["radius", "x", "ring", "far", "away"], also: [{ line: [[1.3, 0], "you"], tone: "gold", weight: "thick", label: "R − x", side: "below", name: "rest" }],
    } },
    { kind: "work", title: "The energy of one ring", body: [
      "All the rings have the same mass, but the near ones contribute more energy, because the energy goes as 1/r. To add them all up we'd like to use our trick once more, and write the energy of each ring as a small change in something. So let's move one slice closer to you, by a step s, and see how r changes. Just as we did for the disc, we'll write the change in r² in two ways.",
    ], lines: [
      { do: "r² drops by 2 R s", why: "In r² = a² + R² − 2 R x, only the last term changes. When x grows by s, that term takes away another 2 R s." },
      { do: "r² also drops by 2 r × (drop in r)", why: "This is the rule for squares again, used on r itself." },
      { do: "(drop in r) = R s / r, so s / r = (drop in r) / R", why: "Set the two equal and divide by 2 r. We solve for s / r because that's what we're about to need." },
      { do: "Energy of the ring = −G M m / (2 a) × s / r", why: "It's −G times m times the mass of the ring, M s / (2 a), divided by its distance r. And there's s / r." },
      { do: "= −G M m / (2 a R) × (drop in r)", why: "So the energy of a ring is a constant times its own small drop in r.", ask: "What can we put in the place of s / r?" },
    ], end: "This time the quantity we were looking for isn't even 1/r. It's simply the distance r itself. The nearer rings hold more of the energy, and r also drops faster from ring to ring on the near side, in exactly the same proportion." },
    { kind: "work", title: "Why a ball acts like a point", body: [
      "Now the sum is easy. We go from the ring farthest from you to the nearest one and add up all the drops in r. Once again only the two ends matter, so all we need is the farthest distance and the nearest distance.",
    ], sketch: {
      kind: "pair", names: ["Outside", "Inside"],
      left: { kind: "free", shows: "A shell and you outside of it, with the distances to its nearest and to its farthest point", parts: [
        { circle: [0, 0], r: 1, tone: "blue", weight: "thick", name: "shell" }, { line: [[-1, 0], [2.1, 0]], tone: "quiet", weight: "thin" }, { dot: [0, 0], name: "center" }, { dot: [2.1, 0], size: 1.6, tone: "orange", label: "you", side: "above", name: "you" },
        { span: [[1, -1.2], [2.1, -1.2]], label: "R − a", tone: "orange", side: "right", name: "nearest" }, { span: [[-1, -1.75], [2.1, -1.75]], label: "R + a", tone: "purple", side: "right", name: "farthest" },
      ] },
      right: { kind: "free", shows: "A shell and you inside of it, with the distances to its nearest and to its farthest point", parts: [
        { circle: [0, 0], r: 1, tone: "blue", weight: "thick", name: "shell" }, { line: [[-1, 0], [1, 0]], tone: "quiet", weight: "thin" }, { dot: [0, 0], name: "center" }, { dot: [0.45, 0], size: 1.6, tone: "orange", label: "you", side: "above", name: "you" },
        { span: [[0.45, -1.2], [1, -1.2]], label: "a − R", tone: "orange", side: "right", name: "nearest" }, { span: [[-1, -1.75], [0.45, -1.75]], label: "a + R", tone: "purple", side: "right", name: "farthest" },
      ] },
    }, lines: [
      { do: "U = −G M m / (2 a R) × (farthest − nearest)", why: "All the small drops together make up the difference between the farthest and the nearest distance. That's true whether you're outside the shell or inside it.", point: ["left.farthest", "left.nearest", "left.you"] },
      { do: "Outside: (R + a) − (R − a) = 2 a", why: "From outside, the far side of the shell is at R + a and the near side is at R − a.", point: ["left.nearest", "left.farthest", "left.you"] },
      { do: "U = −G M m / R", why: "The 2 a cancels, and we're left with exactly the energy we'd get from a single point of mass M at the center.", ask: "Put 2 a into the formula for U. What is left?" },
      { do: "Inside: (a + R) − (a − R) = 2 R", why: "If you're inside, R is smaller than a. The far wall is at a + R and the near wall is at a − R.", point: ["+right"] },
      { do: "U = −G M m / a", why: "This time the 2 R cancels. There's no R left in the answer, so U is the same everywhere inside." },
    ], end: "So from outside, you can't tell the shell from a point. And inside, it makes no difference where you are." },
    { kind: "read", title: "From the energy back to the pull", body: [
      "We wanted the force, and we've found the energy. But the force is just what makes the energy change when you take a step. Outside the shell, U is the same as for a point, so every step costs the same as it would near a point, and the force must be the same too.",
      "Inside the shell, U is the same everywhere, so a step costs nothing in any direction. That means there's no force at all. If the Earth were hollow, you could float around inside it, and even close to the wall you wouldn't feel a pull toward it.",
      "Nothing says it had to come out this neatly. It works because gravity goes as 1/r², and with almost any other law a ball wouldn't act like a point.",
    ] },
    { kind: "read", title: "From a shell to a planet", body: [
      "A solid ball is just a lot of shells inside each other, like the layers of an onion. Each one pulls as if its mass were at the center, and they all have the same center, so the whole ball does too. The shells don't have to be alike, either. The Earth has a heavy core and a light crust, and that's fine, as long as each shell is the same all the way around.",
      "This is why we could measure distances from the center of the Earth all along, even though there's rock right under your feet. Newton had measured from the center too, when he compared the falling apple with the Moon, but it took him until 1685 to prove that it was right.",
    ] },
    { kind: "ask", question: "Imagine the Earth were equally dense all through, and you go down a shaft to halfway to the center. How strong is gravity there, compared with the surface?", answer: 2, options: [
      { text: "Four times as strong", why: "That would be right if all the mass really were at the center, since you're twice as close to it. But the shells that are now above you don't pull on you anymore." },
      { text: "The same", why: "Two things have changed: less of the mass counts, and you're closer to it. Work out both and see if they cancel." },
      { text: "Half as strong", why: "Right. The shells above you don't pull at all. The ball below you has half the radius, so it has an eighth of the mass, but at half the distance each kilogram pulls 4 times as hard. And 4 ÷ 8 is a half." },
    ] },
    { kind: "read", title: "Gravity at any depth", body: [
      "Halfway down, gravity was half as strong. Let's see if there's a pattern. We're still in the evenly dense Earth, with radius R, and you're at a distance r from the center.",
      "Only the ball below you pulls, the gold one in the drawing. Its volume goes as the cube of its radius, so it has the fraction (r / R)³ of the Earth's mass. But you're also closer to the center, so each kilogram of it pulls (R / r)² times as hard. Multiply the two, and most of it cancels:",
      "(r / R)³ × (R / r)² = r / R",
      "So gravity would fade evenly on the way down, a straight line on a graph, until you were weightless at the center. The real Earth isn't evenly dense, though, and it does something more interesting.",
    ], sketch: {
      kind: "free", shows: "The evenly dense Earth, cut through the middle. You are inside it, on the surface of a smaller ball around the center. Only this ball pulls", points: { C: [0, 0], you: [0, 1.25] }, parts: [
        { circle: "C", r: 2.1, fill: true, tone: "quiet", name: "shells" }, { circle: "C", r: 1.25, fill: true, tone: "gold", name: "ball" }, { line: ["C", [1.083, -0.625]], tone: "gold", label: "r", side: "above", name: "ball" }, { line: ["C", [-1.485, -1.485]], tone: "blue", name: "Earth" }, { text: "R", at: [-1.4, -0.94], tone: "blue", name: "Earth" },
        { arrow: ["you", [0, 0.35]], tone: "orange", weight: "thick", label: "pull", side: "right", name: "pull" }, { dot: "C" }, { dot: "you", size: 1.6, label: "you", side: "above" },
      ],
    } },
    { kind: "try", title: "A shaft through the real Earth", body: ["The Earth has an iron core that reaches out to 0.55 of its radius. Earthquake waves tell us that the core holds about 32% of the mass, even though it takes up only 0.55 × 0.55 × 0.55 = 0.17 of the volume. One curve shows the evenly dense Earth from the last question. For the other, you choose how much of the mass is in the core, and the rest is spread evenly around it."],
      demo: { plot: "earthshaft" },
      saw: "With 17% of the mass in the core the two curves agree, because then the core is no denser than the rest. At 32%, gravity hardly gets weaker on the way down. Halfway to the center it's still about as strong as at the surface, and it only fades once you're inside the core. Outside the Earth nothing changes, because from there any round ball acts like a point." },
  ],
  recap: [
    "Work is force times the distance moved along the force. If nothing moves, or the force is at right angles to the motion, there's no work. Your arm gets tired anyway, because its fibers have to keep firing to hold the box.",
    "The work done by all the forces together equals the change in kinetic energy, ½ m v². For a falling object, T + m g h stays constant.",
    "Power is the work done each second, which is also force times speed.",
    "When the force changes, cut the path into tiny steps and add up the work. A stretched spring stores ½ k x².",
    "Each pair of masses has the potential energy −G M m / r, which is zero when they're very far apart. A flat sheet pulls equally hard at any distance, as long as you're much closer to it than to its edge.",
    "A round shell pulls on things outside as if it were a point at its center, and it doesn't pull on things inside at all.",
    "What comes next: which forces let us keep track of a stored energy like this, and which don't.",
  ],
};
