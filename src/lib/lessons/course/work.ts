import type { Lesson } from "../types";

export const LESSON: Lesson = {
  slug: "work", title: "Work and stored energy", question: "Why does holding a weight tire you if you do no work?", minutes: 108,
  description: "Learn work, power and potential energy: why F times distance gives energy, how a changing force adds up, and how a whole planet pulls.",
  steps: [
    { kind: "read", title: "Force times distance", body: [
      "Hold a heavy shopping bag out in front of you. After a minute your arm shakes. Hang the bag on a hook, and the hook holds it for years and asks for nothing. What is your arm paying for that the hook is not? To find out, we must say exactly when a force hands over energy.",
      "It does so when the thing moves. Push something along and you give it energy. The amount is the force multiplied by the distance it moves in the direction of the push. We call this work: W = F d. Here W is the work, F the force and d the distance.",
      "Force is measured in newtons, N. One newton is about the weight of a small apple. Work is measured in joules, J, the same unit as energy. Lift that apple one meter and you have done one joule. Push with 10 N for 3 m and you have done 10 × 3 = 30 joules.",
    ] },
    { kind: "read", title: "Why multiply the two?", body: [
      "Why force times distance, and not force plus distance? One small apple up by 1 meter costs you 1 joule. Three apples cost 3 joules, because each needs a joule of its own: the lower row of squares in the sketch. One meter more, and you pay another 3 joules, the upper row. That makes 6 in all, and 3 × 2 is 6. Adding 3 and 2 gives only 5.",
      "In the lesson on energy we found the same for lifting: weight times height. But W = F d says more. Any push counts, in any direction. A cart on a level road gains no height, yet a push gives it energy too, as we shall see from Newton's law.",
    ], sketch: {
      kind: "free", shows: "Three apples side by side, and above each of them two squares of one joule, one for each meter that it is lifted", parts: [
        { line: [[0, 0], [1, 0], [1, 1], [0, 1]], closed: true, fill: true, tone: "gold", weight: "thin", label: "1 J", name: "first meter" }, { line: [[1, 0], [2, 0], [2, 1], [1, 1]], closed: true, fill: true, tone: "gold", weight: "thin", label: "1 J", name: "first meter" }, { line: [[2, 0], [3, 0], [3, 1], [2, 1]], closed: true, fill: true, tone: "gold", weight: "thin", label: "1 J", name: "first meter" },
        { line: [[0, 1], [1, 1], [1, 2], [0, 2]], closed: true, fill: true, tone: "blue", weight: "thin", label: "1 J", name: "second meter" }, { line: [[1, 1], [2, 1], [2, 2], [1, 2]], closed: true, fill: true, tone: "blue", weight: "thin", label: "1 J", name: "second meter" }, { line: [[2, 1], [3, 1], [3, 2], [2, 2]], closed: true, fill: true, tone: "blue", weight: "thin", label: "1 J", name: "second meter" },
        { thing: "ball", at: [0.5, -0.24], size: 0.34, tone: "green", name: "apples" }, { thing: "ball", at: [1.5, -0.24], size: 0.34, tone: "green", name: "apples" }, { thing: "ball", at: [2.5, -0.24], size: 0.34, tone: "green", name: "apples" },
        { text: "3 apples", at: [1.5, -0.66] }, { span: [[0, 0], [0, 2]], away: 14, label: "2 m", side: "left" },
      ],
      alt: "A field of six squares, three beside each other for the three apples, and two rows for the two meters. Each square is marked 1 J.",
    } },
    { kind: "number", question: "You push a cart with a steady 50 N for 4 m. How much work do you do?", answer: 200, unit: "J", hint: "Force times distance.", why: "50 × 4 = 200 joules." },
    { kind: "ask", question: "Holding a heavy box still is exhausting. How much work do you do on the box?", answer: 0, options: [
      { text: "None", why: "Right. It does not move, so it gains no energy. A shelf holds the same box all day for free." },
      { text: "Its weight times the time you hold it", why: "Work needs distance, not time." },
      { text: "Its weight times its height above the floor", why: "That was the work of lifting it. Holding it adds nothing." },
    ] },
    { kind: "read", title: "Then why are you tired?", body: [
      "Because a muscle is not a shelf. The muscles that move your bones are bundles of fibers, and each fiber can only twitch: it grabs, pulls and lets go. To hold a steady load, thousands of them take turns. The box stays still, but inside your arm things are jerking back and forth all the time. So there is work after all, inside your arm and not on the box. It uses up food and ends as heat.",
      "It need not be so. The walls of your blood vessels hold tight against the pressure of the blood all your life, with a different, slower kind of muscle. Once tight it can stay tight for very little food. A clam holds its shell shut in much the same way. So being tired is a fact about your arm. Work, in physics, is a fact about the box.",
    ] },
    { kind: "read", title: "Only the part along the motion", body: [
      "Carry a suitcase across a flat room. You hold it up, but it moves sideways, so the holding force does no work. Only the part of the force that lies along the motion counts.",
      "Why is that? Go by what the suitcase gets. At the other wall it is no higher than at the first, and no faster. So nothing has been handed over.",
      "And if a force is slanted? You know from the lesson on arrows that one slanted pull does just as much as two pulls together, one along the way and one straight across it. The one across gives nothing. So how large is the one along?",
    ] },
    { kind: "work", title: "How much of a slanted pull counts?", body: [
      "Pull a sled with a slanted rope and some of your pull goes forward, some of it up. Let F be the whole pull, and θ the angle between rope and ground. The snow is level, so the sled moves forward only.",
    ], sketch: {
      kind: "free", shows: "A sled on level snow, pulled by a rope that slants up to the right. The Sun stands straight above and throws the shadow of the pull on the snow", points: { O: [0, 0], T: [1.6, 2.771], foot: [1.6, 0], end: [3.2, 0] }, parts: [
        { ground: [[-2, 0], [3.6, 0]] }, { line: [[-1.95, 0.7], [-1.75, 0.06], [-0.05, 0.06]], tone: "gold", weight: "thick", name: "sled" }, { line: [[-1.45, 0.06], [-1.45, 0.3]], tone: "gold", name: "sled" }, { line: [[-0.45, 0.06], [-0.45, 0.3]], tone: "gold", name: "sled" }, { line: [[-1.7, 0.3], [-0.2, 0.3]], tone: "gold", weight: "thick", name: "sled" }, { thing: "crate", at: [-0.95, 0.34], size: 0.8, name: "sled" },
        { thing: "sun", at: [1.6, 3.55], size: 0.75, name: "light" }, { line: "T foot", dash: true, tone: "gold", name: "light" },
        { line: "T end foot", dash: true, tone: "purple", name: "equal" }, { angle: "O end T", label: "60°", tone: "purple", name: "equal" },
        { arrow: "O foot", tone: "orange", weight: "thick", name: "shadow" }, { text: "F cos θ", at: [0.8, -0.42], name: "share" }, { arrow: "O T", tone: "blue", label: "F", side: "left", name: "pull" }, { angle: "foot O T", label: "θ", name: "angle" },
      ],
      alt: "A sled on level snow. An arrow marked F, the pull, slants up from its front at 60 degrees, the angle θ. The Sun stands straight above and throws the shadow of the arrow on the snow, F cos θ. Dotted lines finish a triangle with three equal sides.",
    }, lines: [
      { do: "Draw the pull as an arrow, F long", why: "It points up along the rope. Now let the Sun stand straight above. The shadow of the arrow on the snow, orange in the sketch, is the part of the pull that goes forward.", point: ["pull", "light", "+shadow"] },
      { do: "Shadow = F cos θ", why: "On a circle of radius 1, the cosine says how far to the side of the center you are, after a turn by θ. So it is the shadow of an arrow of length 1. Our arrow is F times as long, and so is its shadow.", point: ["shadow", "+share", "angle"] },
      { do: "At 60° the share is ½", why: "The dotted lines finish the triangle. Each corner is 60°, and the top is right above the middle of the bottom. So a slanted side has a shadow half as long as itself.", ask: "What is the share at 60°? Think of a triangle with three equal sides.", point: ["pull", "shadow", "+equal"] },
      { do: "W = F d cos θ", why: "The work is the part along the way, F cos θ, times the distance d.", point: ["shadow", "share"] },
    ], end: "The cosine is just a number that says what share of the pull points along the way: all of it at 0°, half of it at 60°, none at 90°. (A level rope has a shadow as long as itself. A rope that goes straight up has none.) You have met this product before. It is the dot product of two arrows, the force and the step: W = F · d." },
    { kind: "read", title: "When work is below zero", body: [
      "Beyond 90° the force points partly backward, and the work is negative. That means it takes energy out. On the circle, a point past 90° is on the other side of the center, so its cosine is below zero. At 120° it is −½, the orange arrow in the sketch. At 180°, straight back, it is −1.",
      "Friction on a sliding box does this. Say it holds straight back with 20 N while the box slides 2 m. Its work is 20 × 2 × (−1) = −40 J. The box has lost 40 joules.",
      "So do your arms when you lower a box gently. The box goes down, but you push up on it all the way. Without you it would gain speed. Your arms take that energy out, and it ends as heat.",
      "So a force along the motion puts energy in, a force against it takes energy out, and a force across it does nothing.",
    ], sketch: {
      kind: "free", shows: "Half a circle around a point that moves to the right. A force of length 1 leans back from the motion, and its shadow lies to the left of the center", points: { O: [0, 0], F: [-0.5, 0.866], foot: [-0.5, 0], go: [1.6, 0] }, parts: [
        { arc: "O", r: 1, from: 0, to: 180, tone: "quiet", weight: "thin", name: "circle" }, { line: [[-1, 0], "O"], tone: "quiet", weight: "thin" }, { line: "F foot", dash: true, tone: "quiet", name: "light" }, { arrow: "O go", dash: true, weight: "thin", label: "motion", side: "above", name: "motion" },
        { arrow: "O F", tone: "blue", label: "force", side: "right", name: "force" }, { arrow: "O foot", tone: "orange", weight: "thick", label: "−½", side: "below", name: "shadow" }, { angle: "go O F", label: "120°", name: "angle" }, { dot: "O" },
      ],
    } },
    { kind: "number", question: "You pull a sled 20 m along level snow. The rope pulls with 100 N, slanted at 60° to the ground. How much work do you do?", answer: 1000, unit: "J", hint: "At 60° only half of the pull points forward.", why: "The forward part is 100 × ½ = 50 N, and 50 × 20 = 1,000 joules." },
    { kind: "work", title: "Where ½ m v² comes from", body: [
      "Why should force times distance be the thing that counts? Watch what it does. Push a mass m with a steady force F, starting from rest, for a time t. At the end it has the speed v. We put in nothing about energy, only Newton's law and the way the speed grew. With each line we try numbers too: 2 kg, brought to 6 m/s in 3 s.",
    ], sketch: {
      kind: "curves", x: [0, 3.3], y: [0, 6.6], names: ["time", "speed"], curves: [{ of: "2 x", to: 3, name: "speed" }], area: { from: 0, to: 3, label: "d" }, levels: [{ y: 3, label: "½ v", name: "average", to: 3 }], ticks: { x: [[3, "t"]], y: [[6, "v"]] },
    }, lines: [
      { do: "a = v / t, so F = m v / t", why: "The acceleration a is the speed gained each second: all of v, shared out over the time t. It is how steeply the line in the sketch climbs. Put it into Newton's law, F = m a. With the numbers, a is 6 / 3 = 2 m/s gained every second, and F is 2 × 2 = 4 N.", point: ["speed"] },
      { do: "d = ½ v t", why: "The push is steady, so the speed grew evenly from 0 to v, and on average it was half of v, the dotted line. Distance is average speed times time: 3 m/s for 3 s is 9 m. That is the colored area.", ask: "The speed grew from 0 to v. How far has the thing gone?", point: ["+average", "+area"] },
      { do: "F d = (m v / t) × ½ v t = ½ m v²", why: "We divide by t and we multiply by t, so the time cancels. Left are m, the ½, and v times v. With the numbers: 4 × 9 = 36, and ½ × 2 × 6² = 36.", ask: "Now multiply the two. What cancels?" },
    ], end: "The work done has turned, exactly, into ½ m v². That is the energy of movement you found before by asking how high a thrown ball can climb. It is called kinetic energy, and from here on we write it T." },
    { kind: "work", title: "Any push, moment by moment", body: [
      "Was that luck, because the push was steady? Look at one tiny moment, so short that the force has no time to change. In it a cart speeds up from v to v + s, where s is very small. How much does its energy grow, and how much work is done?",
    ], sketch: {
      kind: "free", shows: "A large square with the side v. Its side has grown by s, and that adds a strip on the right, a strip on top, and a tiny square in the corner", rough: "The gain s is drawn much too large.", parts: [
        { line: [[0, 0], [4, 0], [4, 4], [0, 4]], closed: true, fill: true, tone: "blue", label: "v²", name: "square" }, { line: [[4, 0], [4.9, 0], [4.9, 4], [4, 4]], closed: true, fill: true, tone: "gold", label: "v s", name: "strips" },
        { line: [[0, 4], [4, 4], [4, 4.9], [0, 4.9]], closed: true, fill: true, tone: "gold", label: "v s", name: "strips" }, { line: [[4, 4], [4.9, 4], [4.9, 4.9], [4, 4.9]], closed: true, fill: true, tone: "orange", label: "s²", name: "corner" },
        { span: [[0, 0], [4, 0]], away: -12, label: "v", side: "below", name: "sides" }, { span: [[4, 0], [4.9, 0]], away: -12, label: "s", side: "below", name: "sides" },
      ],
      alt: "A large square with the side v. Its side has grown by s. That adds two strips, one on the right and one on top, each marked v s, and a tiny square in the corner, marked s².",
    }, lines: [
      { do: "(v + s)² = v² + 2 v s + s²", why: "First the energy. It has v² in it, so multiply out the new square: v times v, then twice v times s, the two strips in the sketch, then s times s, the corner.", point: ["square", "strips", "corner"] },
      { do: "v² grows by 2 v s", why: "The piece 2 v s is 0.02, and s² is 0.000001. The corner is tiny times tiny (a thousandth of a thousandth is only a millionth), so forget it. Even many such specks do not add up: the finer we cut the time, the less they come to all together.", ask: "Take v = 10 and s = 0.001. How large are the two new pieces?", point: ["strips"] },
      { do: "½ m × 2 v s = m v s", why: "The energy is ½ m v², so it grows by ½ m times that. The ½ and the 2 make 1." },
      { do: "distance = v × (time), force = m × s / (time)", why: "Now the work. In that moment the cart moves a distance v times the time. (It gets a trifle faster on the way, but that is again a speck.) And by Newton's law the force is m times the gain s, divided by the time." },
      { do: "work = m s / (time) × v × (time) = m v s", why: "The time cancels again. The work is just what the energy has gained.", ask: "Multiply force and distance. What is left?" },
    ], end: "So moment after moment, work done equals energy gained. Add up all the moments, and it holds for any force, however it changes. This is the work-energy rule." },
    { kind: "read", title: "Count all the forces", body: [
      "One warning. The rule is about all the forces together, because the F in F = m a is the total of all the forces on the thing.",
      "Lift a box that weighs 50 N by 2 m, at a steady speed. You push up with 50 N, just as hard as gravity pulls down. So you do 50 × 2 = 100 J of work on it, yet it does not speed up. How can that be? Gravity is doing the same amount of negative work at the same time: −100 J. In the sketch the two arrows are equally long, but only yours points the way the box goes. The sum is zero, and so the box gains no speed. Your work did not vanish. We will soon see where it is kept.",
    ], sketch: {
      after: 2, kind: "forces", on: "crate", place: "air", forces: [{ label: "you: 50 N", name: "you", size: 50, angle: 90 }, { label: "gravity: 50 N", name: "gravity", size: 50, angle: -90 }], balanced: true, moves: { label: "2 m", angle: 90 },
    } },
    { kind: "work", title: "Work one through", body: [
      "A 20 kg sled stands on level snow. You pull it 4 m with a force of 60 N, along a rope slanted at 60°. Friction holds back with 20 N. How fast is the sled going at the end?",
      "Take the forces one at a time, and ask of each how much of it lies along the motion.",
    ], sketch: {
      kind: "free", shows: "The sled on level snow with the forces on it: the slanted rope, friction straight back, the weight down and the push of the snow up", rough: "The dotted arrows are really much longer.", points: { O: [0, 0], T: [1.5, 2.598], F: [1.5, 0] }, parts: [
        { ground: [[-3.1, 0], [2.3, 0]] }, { line: [[-1.95, 0.7], [-1.75, 0.06], [-0.05, 0.06]], tone: "gold", weight: "thick", name: "sled" }, { line: [[-1.45, 0.06], [-1.45, 0.3]], tone: "gold", name: "sled" }, { line: [[-0.45, 0.06], [-0.45, 0.3]], tone: "gold", name: "sled" }, { line: [[-1.7, 0.3], [-0.2, 0.3]], tone: "gold", weight: "thick", name: "sled" }, { thing: "crate", at: [-0.95, 0.34], size: 0.8, name: "sled" },
        { arrow: [[-0.95, 0.74], [-0.95, 2.1]], dash: true, tone: "green", label: "snow", side: "above", name: "upright" }, { arrow: [[-0.95, 0.74], [-0.95, -0.7]], dash: true, tone: "green", label: "weight", side: "below", name: "upright" },
        { line: "T F", dash: true, tone: "quiet", name: "forward" }, { arrow: "O F", tone: "orange", weight: "thick", name: "forward" }, { text: "30 N", at: [0.75, -0.44], tone: "orange", name: "forward" }, { arrow: "O T", tone: "blue", label: "60 N", side: "left", name: "rope" }, { angle: "F O T", label: "60°", name: "rope" },
        { arrow: [[-1.8, 0], [-2.8, 0]], tone: "purple", weight: "thick", name: "friction" }, { text: "20 N", at: [-2.3, -0.44], tone: "purple", name: "friction" },
      ],
      alt: "A sled on level snow. The rope pulls with 60 newtons, slanted up at 60 degrees. The part of this pull that points forward is 30 newtons. Friction pulls straight back with 20 newtons. The weight points down and the push of the snow up.",
    }, lines: [
      { do: "Rope: 60 × ½ = 30 N forward, and 30 × 4 = 120 J put in", why: "Half of 60 N goes forward, because cos 60° is ½. This part works over the 4 m.", point: ["rope", "+forward"] },
      { do: "Friction: 20 × 4 = 80 J taken out", why: "Friction is 20 N, pointing straight back. All of it lies along the motion, but against it.", ask: "Does friction put energy in or take it out? How much?", point: ["friction"] },
      { do: "Weight and the push of the snow: 0 J", why: "They point down and up, at right angles to the motion. They do nothing, and neither does the upward part of your pull.", point: ["upright"] },
      { do: "120 − 80 = 40 J", why: "The rule is about the total, so add them all. The sled began with no kinetic energy, so this is what it has.", point: ["forward", "friction"] },
      { do: "½ × 20 × v² = 40, so v² = 4 and v = 2 m/s", why: "The kinetic energy is ½ m v², and half of 20 is 10. If 10 times v² is 40, then v² is 4, and 2 times 2 is 4." },
    ], end: "We never had to ask how long the pull lasted, or how fast the sled was going halfway." },
    { kind: "work", title: "Going deeper: the same sled with F = m a", body: [
      "Can we trust the 2 m/s? Check it with F = m a. Now we follow the motion itself: how fast the sled gains speed, how long it takes, and how far it comes in that time. If the rule is right, we must get the 4 m back.",
    ], lines: [
      { do: "30 − 20 = 10 N", why: "The forces along the motion: 30 N forward from the rope, 20 N back from friction." },
      { do: "10 ÷ 20 = 0.5 m/s gained every second", why: "Force divided by mass is acceleration." },
      { do: "2 ÷ 0.5 = 4 s", why: "So the sled reaches 2 m/s after 4 seconds.", ask: "How long does it take to reach 2 m/s?" },
      { do: "Average speed: 1 m/s", why: "The speed grew evenly from 0 to 2, so the average is in the middle." },
      { do: "1 × 4 = 4 m", why: "Average speed times time. It has gone 4 m, as it should." },
    ], end: "It fits. But with work we never had to ask how long it took." },
    { kind: "number", question: "A 1,000 kg car going at 20 m/s brakes to a stop in 40 m. How strong is the braking force?", answer: 5000, unit: "N", hint: "The brakes must take out all of ½ m v². The work they do is force times 40 m.", why: "½ × 1,000 × 20² = 200,000 joules, and 200,000 ÷ 40 = 5,000 N. At twice the speed there is four times as much energy to take out. With the same brakes the car would need 160 m." },
    { kind: "read", title: "Falling, and the bill for climbing", body: [
      "Drop a stone. Its weight is m g, where g is the strength of gravity, about 9.8 m/s². It is the only force, and it points the way the stone goes. When it has fallen a height h, gravity has done the work m g h, so T has grown by just that much.",
      "Now keep a second account and call it U = m g h, where h is how high the stone still is. This is potential energy: the work gravity still has in store because the stone is high up. As the stone falls, T goes up and U goes down by the same amount. So: T + U = constant.",
      "Follow a stone of 2 kg from a height of 5 m, with g = 10. At the top U is 2 × 10 × 5 = 100 J and T is 0. Halfway down both are 50 J. At the ground U is 0 and T is 100 J. In the sketch the bar keeps its length on the way down. Only its blue part, U, turns into the orange T.",
      "Throw the stone up and it all runs backward: T goes down and U goes up. And if you lift a box at a steady speed, this is where your work is kept: T stays the same, and U grows by the 100 J you paid.",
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
      "We found the rule T + U = constant once before, by asking what a perfect machine can do. This time we did not assume it. For falling, it follows from Newton's law.",
      "It also gives the speed at once. After a fall of height h from rest, T has gained just what U has lost:",
      "½ m v² = m g h",
      "The mass stands on both sides. Divide both sides by m and the mass cancels. Then multiply both sides by 2, and v² = 2 g h. The root undoes the square:",
      "v = √(2 g h)",
      "After 5 m that is √(2 × 9.8 × 5) = √98, about 10 m/s, for a pebble or a piano, if air does not matter. Both fall alike, because the mass has cancelled.",
    ] },
    { kind: "try", title: "Up, down and sideways", body: ["Here a ball is thrown with no air. Run it at 45°, note the speed at launch, and read the speed again just before landing. Then watch the speed at the top. Change the angle and compare."],
      demo: { module: "projectile", params: { angle: 45, speed: 30, airDensity: 0 }, sliders: ["angle", "speed", "airDensity"] },
      saw: "It lands with the speed it was launched at, 30 m/s, whatever the angle. At the same height it always has the same speed, going up or coming down. Its sideways motion costs gravity nothing, since gravity pulls straight down. Add air and the speed at landing drops: air drag takes energy out." },
    { kind: "read", title: "Power: how fast you pay", body: [
      "Run up the stairs or walk up. The work is the same, m g h, but running is harder. What differs is the work done each second, called power. It is the work divided by the time it takes.",
      "One joule a second is one watt, W. Lift ten small apples by one meter in 2 seconds, and your power is 10 / 2 = 5 watts. (Careful: W is also our letter for work. Behind a number it means watts.)",
    ] },
    { kind: "read", title: "What a fast car needs", body: [
      "A car at a steady speed gains no energy at all. Still its engine must work, because the air takes energy out all the time. How much power is that? In one second a thing moving at speed v goes a distance v, because that is what speed means. The work is force times distance. So the power, with the letter P, is force times speed: P = F v.",
      "Take the car from the last lesson. At 15 m/s the air pushed back with 100 N, so the engine must give 100 × 15 = 1,500 W. At 30 m/s the drag is 4 times as large, 400 N, because it goes as the speed squared. And every second there are twice as many meters to push through. That is 400 × 30 = 12,000 W, 8 times the power. In the sketch each field is as high as the force and as wide as the meters of one second. The large one holds 8 of the small one.",
      "A car needs little force to roll along a street, but at high speed it needs a large force against the air, many meters every second. That is why it takes a strong engine.",
    ], sketch: {
      after: 2, kind: "free", shows: "Two fields, one for each speed. Each is as wide as the meters of one second, and as high as the force", parts: [
        { line: [[0, 0], [1.6, 0], [1.6, 0.9], [0, 0.9]], closed: true, fill: true, tone: "orange", name: "slow" }, { line: [[2.6, 0], [5.8, 0], [5.8, 3.6], [2.6, 3.6]], closed: true, fill: true, tone: "blue", name: "fast" }, { line: [[2.6, 0.9], [5.8, 0.9]], tone: "blue", weight: "thin", name: "fast" }, { line: [[2.6, 1.8], [5.8, 1.8]], tone: "blue", weight: "thin", name: "fast" }, { line: [[2.6, 2.7], [5.8, 2.7]], tone: "blue", weight: "thin", name: "fast" }, { line: [[4.2, 0], [4.2, 3.6]], tone: "blue", weight: "thin", name: "fast" },
        { span: [[0, 0], [1.6, 0]], away: -10, label: "15 m", side: "below", name: "slow" }, { span: [[0, 0], [0, 0.9]], away: 10, label: "100 N", side: "above", name: "slow" }, { span: [[2.6, 0], [5.8, 0]], away: -10, label: "30 m", side: "below", name: "fast" }, { span: [[2.6, 0], [2.6, 3.6]], away: 10, label: "400 N", side: "left", name: "fast" },
      ],
      alt: "Two fields. The small one is 15 meters wide and 100 newtons high. The large one is 30 meters wide and 400 newtons high, and 8 of the small ones fit into it.",
    } },
    { kind: "read", title: "What the electricity bill counts", body: [
      "Your electricity bill counts energy, not power. Power is like how fast the water runs from a tap. The bill is for how much there is in the tub.",
      "A kilowatt is 1,000 watts, about what a small heater takes, and an hour has 3,600 seconds. So a kilowatt-hour is 1,000 joules a second for 3,600 seconds: 3.6 million joules. That much could lift a car of 1,000 kg by 360 m.",
    ] },
    { kind: "number", question: "A 60 kg student runs up stairs, rising 3 m in 4 s. With g = 10 m/s², how much power is that?", answer: 450, unit: "W", hint: "Find the work m g h, then divide by the time.", why: "60 × 10 × 3 = 1,800 joules. Over 4 seconds that is 450 watts, about six times what a laptop charger supplies." },
    { kind: "read", title: "When the path bends", body: [
      "So far everything ran along one line. What if the force is slanted and the path curves? Newton's law holds for each direction by itself, as you saw with vectors: Fx = m ax, and the same for y and z. So does our argument about tiny moments, since all it needed was that law, and distance as speed times time.",
      "And the kinetic energy? The speed is the length of the velocity arrow, and the parts of this arrow are vx, vy and vz. By Pythagoras v² = vx² + vy² + vz². Multiply everything by ½ m, and the kinetic energy splits into three shares, one for each direction:",
      "½ m v² = ½ m vx² + ½ m vy² + ½ m vz²",
    ] },
    { kind: "read", title: "What T gains each second", body: [
      "The force has three parts too: Fx, Fy and Fz. Each share of the energy grows by the work done in its own direction. How fast does that go?",
      "Take x alone. In one second the thing goes a distance vx along x. So every second, the x share gains the part of the force along x times the speed along x: Fx vx. It is P = F v once more. The same goes for y and z. So the whole kinetic energy T gains Fx vx + Fy vy + Fz vz.",
      "You know that sum: matching parts of two arrows, multiplied and added. It is the dot product of force and velocity:",
      "dT/dt = F · v",
      "Here dT/dt is short for how much T gains each second, at this moment. In words: each second, kinetic energy grows by the total force times the speed, counting only the part of the force along the motion.",
    ] },
    { kind: "read", title: "A force that can only turn", body: [
      "What if a force points exactly across the motion? Then the dot product is zero. Such a force can turn a thing, but it can never make it faster or slower.",
      "That may seem strange. A force across does change the velocity, so why not the speed? Draw the velocity as an arrow 10 long, the blue one. In a tiny moment the force adds a piece to its tip, 0.01 long, at a right angle. By Pythagoras the new arrow is √(10² + 0.01²) = 10.000005 long. So it has turned, but it has hardly grown. Its tip stays on the dotted circle. Make the moment shorter, and even that fades: a piece ten times smaller adds a hundred times less.",
      "As the arrow turns, the force must turn with it, always across. Swing a ball around on a string, and this is what the string does.",
    ], sketch: {
      after: 2, kind: "free", shows: "A long level arrow, a short piece added to its tip at a right angle, and the arrow from the start to the new tip", rough: "The piece is drawn much too large.", points: { O: [0, 0], A: [10, 0], B: [10, 1.9] }, parts: [
        { arc: "O", r: 10, from: -3, to: 17, dash: true, tone: "quiet", name: "circle" }, { arrow: "O A", tone: "blue", label: "10", side: "below", name: "before" }, { arrow: "O B", tone: "purple", label: "10.000005", side: "above", name: "after" },
        { arrow: "A B", tone: "orange", label: "0.01", side: "right", name: "piece" }, { angle: "O A B" },
      ],
    } },
    { kind: "ask", question: "The Moon goes around the Earth in nearly a circle. How much work does the Earth's gravity do on it?", answer: 1, options: [
      { text: "A lot, because the force is huge", why: "The force is huge, but which way does it point compared with the motion?" },
      { text: "Almost none, because the pull is sideways to the motion", why: "Right. The pull turns the Moon but does not speed it up. That is why it needs no engine." },
      { text: "It cannot be worked out", why: "It can. Find the part of the force along the motion." },
    ] },
    { kind: "read", title: "When the force keeps changing", body: [
      "What if the force is different at every point, as with a spring? Do what you did to find a distance from a changing speed. Chop the path into tiny steps, so short that the force hardly changes in each. Multiply force by distance for each step and add them all up.",
      "This is an integral again, written with the long S for the sum, ∫. It is only patient adding. For any path we write W = ∫ F · ds. Here ds is one tiny step, a blue arrow in the sketch. F is the force at that place, orange. The dot product takes only its part along the step, up to where the dotted line stands on it.",
    ], sketch: {
      after: 2, kind: "free", shows: "A bent path cut into five short straight steps, laid tip to tail. At the start of each step an arrow of force, and each of them has another length and direction", parts: [
        { arrow: [[0, 0], [1.5, 0.75]], tone: "blue", name: "steps" }, { arrow: [[1.5, 0.75], [3.1, 1.05]], tone: "blue", label: "ds", side: "below", name: "steps" }, { arrow: [[3.1, 1.05], [4.7, 0.8]], tone: "blue", name: "steps" }, { arrow: [[4.7, 0.8], [6.3, 0.95]], tone: "blue", name: "steps" }, { arrow: [[6.3, 0.95], [7.8, 1.7]], tone: "blue", name: "steps" },
        { arrow: [[0, 0], [0.55, 1]], tone: "orange", weight: "thin", name: "force" }, { arrow: [[1.5, 0.75], [2.45, 1.9]], tone: "orange", weight: "thin", label: "F", side: "above", name: "force" }, { arrow: [[3.1, 1.05], [4.45, 1.95]], tone: "orange", weight: "thin", name: "force" }, { arrow: [[4.7, 0.8], [5.9, 2]], tone: "orange", weight: "thin", name: "force" }, { arrow: [[6.3, 0.95], [7.6, 0.4]], tone: "orange", weight: "thin", name: "force" },
        { line: [[2.45, 1.9], [2.626, 0.961]], dash: true, tone: "gold", name: "part" }, { angle: [[2.45, 1.9], [2.626, 0.961], [1.5, 0.75]], tone: "gold", name: "part" },
      ],
      alt: "A bent path cut into five short straight steps, laid tip to tail and marked ds. At the start of each step stands an arrow of force, marked F. From step to step it has another length and another direction. At one step a dotted line goes from the tip of F down to the step, at a right angle. It marks how much of F lies along the step.",
    } },
    { kind: "work", title: "Stretch a spring in four steps", body: [
      "A spring stretched by a length x pulls back with a force k x, where k says how stiff it is: how many newtons for each meter. So you must pull with k x. Our spring has k = 100 N/m, and you stretch it by 1 meter. The sketch shows it at rest and after each quarter of the meter, with your pull in orange.",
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
      { do: "(0 + 25 + 50 + 75) × 0.25 = 37.5 J", why: "Chop the meter into four steps of 0.25 m. Each step adds 25 N to the pull, so they start at 0, 25, 50 and 75 N. Pretend that in each step the force stays what it was at the start. Then add up each force times its 0.25 m.", point: ["start"] },
      { do: "The true work is more", why: "In every step the pull grows, and we counted the smallest it had. Finer steps miss less.", ask: "Is 37.5 J too much or too little?", point: ["start", "last"] },
      { do: "Average force: ½ k x = 50 N", why: "The true number can be had without any chopping. The force starts at zero and grows evenly, so on average it is half of its final value, 100 N. It is the pull in the middle row.", point: ["half"] },
      { do: "½ k x × x = ½ k x² = 50 J", why: "The average force times the distance x." },
    ], end: "The work to stretch it, and the energy it then stores, is U = ½ k x²." },
    { kind: "try", title: "Chop it up and add", body: ["The straight line is the pull of a spring as it is stretched to 1 meter. The staircase pretends the force stays fixed during each step. Raise the number of steps and compare the two totals."],
      demo: { plot: "chop" },
      saw: "The area under the staircase is force times distance, added up. With 4 steps you miss a quarter of the true work. With 40 you miss only a fortieth. The finer the steps, the closer you come to ½ k x², the area of the triangle under the line." },
    { kind: "number", question: "A spring with k = 200 N/m is stretched 0.1 m. How much energy does it hold?", answer: 1, unit: "J", hint: "½ k x². Remember to square 0.1 first.", why: "½ × 200 × 0.01 = 1 joule." },
    { kind: "read", title: "Climbing away from a planet", body: [
      "Go far enough up and gravity weakens. The pull between masses M and m is G M m / r², where r is the distance between their centers and G is a fixed number of nature. How much work does it take to climb now?",
      "The formula m g h will not do. It counts with the same force at every height, and at twice the distance from the center the pull is only a quarter, as the arrows in the sketch show. So we go in small steps again. But this force does not change evenly, as the pull of a spring does, so half of the last value will not do either.",
      "There is a more beautiful trick. Look for a number that changes, in every small step, by just the amount we need. Then nobody has to add anything. The whole sum is the difference between that number at the start and at the end. For a pull that goes as 1/r², this number is 1/r. Let us watch it for one step.",
    ], sketch: {
      kind: "free", shows: "A planet, and the pull on the same thing at two places: on its surface, and at twice that distance from its center. The second arrow is a quarter as long", points: { C: [0, 0], A: [1.5, 0], B: [3, 0] }, parts: [
        { circle: "C", r: 1.5, fill: true, tone: "blue", name: "planet" }, { dot: "C", label: "M", side: "above", name: "planet" }, { arrow: "A C~A:0.2", tone: "orange", weight: "thick", label: "pull", side: "above", name: "near" }, { arrow: [[3, 0], [2.7, 0]], tone: "orange", weight: "thick", label: "¼", side: "above", name: "far" },
        { dot: "A", size: 1.4, tone: "gold", name: "near" }, { dot: "B", size: 1.4, tone: "gold", label: "m", side: "right", name: "far" }, { span: [[0, -1.5], [1.5, -1.5]], away: -16, label: "r", side: "below" }, { span: [[0, -1.5], [3, -1.5]], away: -52, label: "2 r", side: "below" },
      ],
    } },
    { kind: "work", title: "One small step up", body: [
      "Take one small step of length s, from r to r + s. By how much does the number 1/r drop? And what does the step cost?",
    ], lines: [
      { do: "Drop = 1/r − 1/(r + s)", why: "The number before the step, minus the number after it." },
      { do: "= (r + s − r) / (r (r + s)) = s / (r (r + s))", why: "To subtract fractions, put both over one bottom, r times (r + s). Then the first has r + s on top, and the second has r. Only s is left." },
      { do: "≈ s / r²", why: "With s tiny, that bottom is as good as r². With r = 10 and s = 0.01 it is 100.1 in the place of 100, and with a smaller step the difference is less still." },
      { do: "Cost of the step = (G M m / r²) × s", why: "Force times distance. You must pull as hard as gravity does, and you go up by s." },
      { do: "Cost = G M m × (drop in 1/r)", why: "There is our s / r² again, and it is the drop in 1/r.", ask: "Compare the last two lines. What do they have in common?" },
    ], end: "We have the number we were looking for." },
    { kind: "work", title: "Add up the whole climb", body: [
      "Now climb from the distance R all the way to the distance r. We take three steps, with stops at r₁ and r₂. With a million steps it goes in the same way. The curve in the sketch is the number 1/r.",
    ], sketch: {
      kind: "curves", x: [0, 4.6], y: [0, 1.12], names: ["distance", ""], curves: [{ of: "1 / x", from: 0.9, label: "1/r", name: "curve", tone: "purple" }], marks: [{ x: 1, name: "stops", drop: ["R", "1/R"] }, { x: 1.5, name: "stops", drop: ["r₁", "1/r₁"] }, { x: 2.3, name: "stops", drop: ["r₂", "1/r₂"] }, { x: 4, name: "stops", drop: ["r", "1/r"] }],
      also: [{ line: [[0.1, 1], [0.1, 0.6667]], tone: "orange", weight: "thick", name: "drops" }, { line: [[0.1, 0.6667], [0.1, 0.4348]], tone: "blue", weight: "thick", name: "drops" }, { line: [[0.1, 0.4348], [0.1, 0.25]], tone: "gold", weight: "thick", name: "drops" }, { span: [[0.34, 0.25], [0.34, 1]], tone: "ink", name: "sum" }],
      alt: "A graph of the number 1/r. It falls as the distance grows. The distances R, r₁, r₂ and r are marked, with the values 1/R, 1/r₁, 1/r₂ and 1/r. Between these values lie three drops, one on top of the other. Together they reach from 1/R down to 1/r.",
    }, lines: [
      { do: "Drops: (1/R − 1/r₁) + (1/r₁ − 1/r₂) + (1/r₂ − 1/r)", why: "One bracket for each step: the number before it, minus the number after it. Those are the three colored pieces.", point: ["+drops", "stops"] },
      { do: "Sum = 1/R − 1/r", why: "The 1/r₁ is taken away in the first bracket and comes back in the second, and so with 1/r₂. Everything in between cancels. Only the start and the end remain.", ask: "Which numbers cancel?", point: ["drops", "+sum"] },
      { do: "W = G M m (1/R − 1/r)", why: "Every step costs G M m times its drop. So this is the work you must do to climb from distance R to distance r.", point: ["sum"] },
      { do: "Without end, for 1 kg from the ground: G M / R = g R ≈ 63 million J", why: "The farther you go, the nearer 1/r is to zero, and only 1/R is left. You know that g = G M / R², so G M / R is g times R: 9.8 × 6.4 million meters.", ask: "And if you climb on and on, without end?" },
    ], end: "Gravity reaches out for ever, but it fades so fast that the bill for getting away is finite." },
    { kind: "read", title: "Below zero: a debt", body: [
      "What is the stored energy U, then? As with m g h, we may choose the place where we call it zero. Let us choose very far away, where the pull has faded to nothing.",
      "To get there from the distance r costs G M m / r, as we have just seen. At the end of that climb you are at zero. So here you are below zero, by just that much, and the stored energy is U = −G M m / r.",
      "The minus sign looks odd. It appears because we chose zero to mean very far away. Down here you are in debt, and that much must be paid before you are free. On the ground each kilogram owes 63 million joules, the long arrow in the sketch. At twice the distance from the center it owes only half of that, about 31 million. So U is higher up there, as it should be: −31 is more than −63.",
    ], sketch: {
      after: 3, kind: "levels", levels: [{ energy: 0, label: "0\nfar away" }, { energy: -31, label: "−31 million J\ntwice as far" }, { energy: -63, label: "−63 million J\non the ground" }], jumps: [{ from: 2, to: 0 }],
    } },
    { kind: "read", title: "What has become of m g h?", body: [
      "We had U = m g h, and now we have U = −G M m / r. Near the ground they had better give the same. A climb of some meters is tiny beside the Earth's radius R, 6.4 million meters. So for a small climb h near the ground, take just one step with s = h. One step costs G M m s / r². Put R for r and h for s, and the cost is G M m h / R². That is our old m g h, with g = G M / R². You met this g in the lesson on gravity, when the Earth was weighed.",
      "So m g h was never wrong. It is what a short step on a huge ball looks like. Even for an airliner 10 km up it is off by only 0.16%, because 10 km is so little beside 6,400.",
    ] },
    { kind: "read", title: "Any path, however curved", body: [
      "What if the path is not straight up? Cut any path, however curved, into tiny steps of two kinds: straight out or in, orange in the sketch, and around at a fixed distance, blue. (A slanted step is one of each, added as arrows.) The steps around are at right angles to the pull, so they cost nothing. Only the change of r counts. So the same account works for anything in orbit: ½ m v² − G M m / r is one number all the way around.",
      "A comet falling toward the Sun goes deeper into debt, so its ½ m v² must rise. That is why it hurries when it is near the Sun and crawls when it is far away: Halley's comet does about 54 km/s near the Sun, and less than 1 km/s at the far end.",
    ], sketch: {
      kind: "free", shows: "A curved path that leads away from a planet and around it. It is replaced by a staircase of steps straight out and steps around at a fixed distance", points: { C: [0, 0] }, parts: [
        { circle: "C", r: 1, fill: true, tone: "green", name: "planet" }, { line: [[1.337, 0.188], [1.645, 0.29], [1.736, 1.127], [1.381, 2.048], [0.449, 2.835], [-0.949, 3.103], [-2.032, 2.6]], smooth: true, dash: true, name: "path" },
        { arc: "C", r: 1.75, from: 8, to: 30, tone: "blue", name: "around" }, { arc: "C", r: 2.15, from: 30, to: 53, tone: "blue", name: "around" }, { arc: "C", r: 2.55, from: 53, to: 78, tone: "blue", name: "around" }, { arc: "C", r: 2.95, from: 78, to: 104, tone: "blue", name: "around" }, { arc: "C", r: 3.3, from: 104, to: 128, tone: "blue", name: "around" },
        { arrow: [[1.337, 0.188], [1.733, 0.244]], tone: "orange", weight: "thin", name: "out" }, { arrow: [[1.516, 0.875], [1.862, 1.075]], tone: "orange", weight: "thin", name: "out" }, { arrow: [[1.294, 1.717], [1.535, 2.037]], tone: "orange", weight: "thin", name: "out" }, { arrow: [[0.53, 2.494], [0.613, 2.886]], tone: "orange", weight: "thin", name: "out" }, { arrow: [[-0.714, 2.862], [-0.798, 3.202]], tone: "orange", weight: "thin", name: "out" },
      ],
      alt: "A planet, and a dotted curved path that leads away from it and around it. Along the path runs a staircase of five orange steps straight out and five blue steps around, each of these at a fixed distance.",
    } },
    { kind: "ask", question: "The potential energy of each kilogram of a space probe goes from −60 million J to −20 million J. What has happened?", answer: 1, options: [
      { text: "The probe has come closer, because 20 is less than 60", why: "Watch the minus sign. −20 is higher than −60, just as owing 20 is better than owing 60." },
      { text: "The probe has moved farther away, and each kilogram cost 40 million J", why: "Right. Farther out the debt is smaller. The 40 million J came from an engine, or from the probe's own movement: it may have slowed down." },
      { text: "Something is wrong, since energy cannot be less than zero", why: "Movement energy cannot. But for stored energy we choose where zero is, and we put it very far away. So everything nearer is below zero." },
    ] },
    { kind: "work", title: "Going deeper: how far does a stone get?", body: [
      "Throw a stone straight up at 8 km/s, much faster than any cannon can. Forget the air. How high does it go? The account T + U tells it. We count for each kilogram of the stone, since the mass is in every term and cancels in the end. For the Earth, G M / R is 62.6 million J for each kilogram, which we rounded to 63.",
    ], lines: [
      { do: "Start: U = −62.6 million J", why: "On the ground each kilogram is that deep in debt." },
      { do: "Start: T = ½ × 8,000² = 32 million J", why: "½ v² for one kilogram, with v in meters per second." },
      { do: "T + U = 32 − 62.6 = −30.6 million J", why: "This sum stays the same all the way up." },
      { do: "At the top: U = −30.6 million J", why: "There the stone stands still for an instant, so T is zero and U is all there is.", ask: "What is special about the highest point?" },
      { do: "62.6 / 30.6 = 2.05 Earth radii", why: "U is −62.6 divided by the distance, if we count the distance from the center in Earth radii. The debt has shrunk 2.05 times, so the distance has grown 2.05 times." },
    ], end: "So it climbs to about one more Earth radius above the ground, and there it turns back. Throw it faster and the sum comes closer to zero, and the turning point moves out. Now do it on the graph." },
    { kind: "try", title: "Can it get away?", body: ["A stone is thrown straight up from the Earth, without air. The curve is the potential energy of each kilogram. The flat line is its total energy. The gap between them is what is left as movement. Raise the launch speed until the two lines no longer meet."],
      demo: { plot: "escape" },
      saw: "Where the lines meet, no movement energy is left, and the stone turns back. At about 11.2 km/s the total reaches zero. The curve never gets up to zero, so the lines never meet, and the stone never returns." },
    { kind: "number", question: "At escape speed the total energy is zero, so ½ m v² = G M m / R. Since G M / R² = g, that is v = √(2 g R). With g = 9.8 m/s² and the Earth's radius R = 6.4 million meters, what is v in km/s?", answer: 11.2, unit: "km/s", hint: "2 × 9.8 × 6,400,000 is about 125 million. Take the root, then divide by 1,000.", why: "√125,440,000 = 11,200 m/s, or 11.2 km/s. The mass of the stone cancelled, so a pebble and a rocket need the same speed." },
    { kind: "read", title: "Everybody pulls on everybody", body: [
      "Now take the Sun and all its planets. Each one pulls on every other. The total energy is every body's ½ m v², added up, plus one term −G m₁ m₂ / r for every pair.",
      "Why once for each pair, and not once for each body? The Sun pulls the Earth, and the Earth also pulls the Sun. That is two forces and two works. Let us follow both for one tiny moment.",
    ] },
    { kind: "work", title: "One gap, one term", body: [
      "Take two bodies out of the crowd. In one tiny moment the first body moves by a small arrow s₁ and the second by s₂. The steps may point anywhere.",
    ], sketch: {
      kind: "free", shows: "Two bodies that pull on each other. The pulls lie on the line between them and are equally long and opposite. Each body also has a small arrow for its step", points: { two: [0, 0], one: [5, 0.9], two2: [0.95, 0.75], one2: [4.65, 2.15] }, parts: [
        { line: "two one", tone: "quiet", name: "gap" }, { arrow: "two2 one2", dash: true, tone: "purple", name: "after" }, { arrow: ["one", [3.425, 0.617]], tone: "orange", weight: "thick", label: "F", side: "below", name: "pulls" }, { arrow: ["two", [1.575, 0.283]], tone: "orange", weight: "thick", label: "−F", side: "below", name: "pulls" },
        { arrow: "one one2", tone: "blue", label: "s₁", side: "right", name: "steps" }, { arrow: "two two2", tone: "blue", label: "s₂", side: "above", name: "steps" },
        { dot: "one", size: 2, tone: "gold", label: "first", side: "right", name: "bodies" }, { dot: "two", size: 2, tone: "gold", label: "second", side: "left", name: "bodies" },
      ],
      alt: "Two bodies with a line between them. The pull F on the first points to the second, and the pull −F on the second points to the first. Both are equally long. From each body starts a small arrow for its step, s₁ and s₂. A dotted arrow joins the tips of the two steps, and it is shorter than the line before.",
    }, lines: [
      { do: "Two forces, F and −F. Two works, F · s₁ and −F · s₂", why: "By Newton's third law the two pulls are equal and opposite. Call the pull on the first body F. Then the pull on the second is −F. Each work is the dot product of a force and the step of its body.", point: ["pulls", "steps", "bodies"] },
      { do: "F · s₁ − F · s₂ = F · (s₁ − s₂)", why: "Add the two works. F stands in both, so take it out of the bracket, as with plain numbers." },
      { do: "s₁ − s₂ = change of the arrow that joins the two", why: "Take the arrow from the second body to the first. The first moves its tip by s₁, the second moves its tail by s₂. The dotted arrow is what it becomes. If both move alike, the arrow stays the same.", ask: "What if both bodies move by the same step?", point: ["gap", "steps", "bodies", "+after"] },
      { do: "Work = force × how much the gap has closed", why: "F points along the line between them, toward the second body, and the dot product keeps only the part along it. That is how much the gap r has closed. If they only circle around each other, the gap stays, and there is no work.", point: ["pulls", "gap", "after"] },
    ], end: "So the pair gains exactly what one body would gain by falling that much closer to a fixed one, and for that you know the account: −G m₁ m₂ / r. One gap, one term." },
    { kind: "read", title: "Only the grand total stands still", body: [
      "No single planet keeps its own energy. They pass it around. A spacecraft can pass behind Jupiter and leave faster than it came, while Jupiter slows by a hair. Only the grand total stands still.",
    ] },
    { kind: "read", title: "Going deeper: how Jupiter gives a push", body: [
      "How can a craft win speed that way, if a fall toward a planet is paid back on the way out? Seen from Jupiter it is paid back: the craft leaves as fast as it came, only in another direction. Those are the two blue arrows in the sketch. But Jupiter itself is moving, at 13 km/s, the golden arrow. Seen from the Sun, this is added to both. Golden and blue together make a short arrow before and a long one after.",
      "Think of a ball thrown at the front of a moving train. Seen from the train it bounces off as fast as it came. Seen from the ground it comes back with extra speed, and the train has lost a trace of its own. Gravity can do the same without any touch. Many craft on their way to the outer planets have picked up speed like this.",
    ], sketch: {
      kind: "free", shows: "Arrows of velocity. The one of Jupiter is level, and from its tip start two equally long arrows for the craft as seen from Jupiter, before and after. The arrows from the start to their tips are the velocities seen from the Sun: a short one before and a long one after", points: { S: [0, 0], J: [13, 0], in: [8, 8.66], out: [22.397, 3.42] }, parts: [
        { arrow: "S in", tone: "purple", label: "before", side: "above", name: "before" }, { arrow: "S out", tone: "orange", weight: "thick", label: "after", side: "above", name: "after" }, { arrow: "S J", tone: "gold", label: "13 km/s", side: "below", name: "Jupiter" },
        { arrow: "J in", tone: "blue", name: "craft" }, { arrow: "J out", tone: "blue", name: "craft" },
      ],
    } },
    { kind: "number", question: "Five stars move under each other's gravity. How many pair terms go into the potential energy?", answer: 10, unit: "pairs", hint: "Each star has 4 partners. But then you have counted every pair twice.", why: "5 × 4 ÷ 2 = 10." },
    { kind: "read", title: "The pull of a big flat sheet", body: [
      "A planet is not a point. So how do we add up the pull of every rock in it? Start with an easier case: a very wide flat sheet of matter.",
      "Look at it through a narrow cone, as through a paper funnel with its tip at your eye. You see a patch of the sheet, orange in the sketch. Now step back to twice the distance. The patch becomes twice as wide and twice as high, the blue one, so your cone now covers 4 times the area, so 4 times the mass. But each kilogram pulls a quarter as hard, because the pull goes as 1/r². The two cancel.",
      "That is true for every cone, slanted or not, so it is true for the whole sheet. The pull does not weaken at all as you step away, as long as the sheet still looks endless.",
      "If each square meter holds a mass σ (the Greek letter sigma), the pull on each kilogram is 2π G σ. There is no distance in it. Where the 2π comes from, we shall see soon.",
    ], sketch: { after: 2, kind: "spread", labels: { source: "eye", near: "r", far: "2 r" } } },
    { kind: "work", title: "Going deeper: how hard does it pull?", body: [
      "Where does the 2π come from? On the main road we shall add up rings. Here is another way, with the cones. We take one narrow cone and work out its share.",
      "We need a measure for how wide a cone is. Think of a glass ball of radius 1 around your eye. The cone cuts a little piece out of it, orange in the sketch. Call the area of this piece p. That is how much of your view the cone takes up.",
    ], sketch: {
      kind: "patch", cone: true, angle: 40, labels: { shadow: "p r²", patch: "", normal: "" }, rough: "The cone is drawn much too wide.",
      also: [{ arc: "eye", r: 2.3, from: -13, to: 13, tone: "orange", weight: "thick", label: "p", side: "right", name: "piece" }],
    }, lines: [
      { do: "Cut straight across, the cone has the area p r²", why: "At distance 1 it is p. At distance r it is r times as wide and r times as high.", point: ["piece", "+shadow"] },
      { do: "On the slanted sheet: p r² / cos θ", why: "The blue line is a patch on a slant. The short arrow stands square on the sheet, so it runs like the shortest line to the sheet. Let θ be the angle between it and your line of sight, the dotted one. By this angle the sheet is tilted against the straight cut. So the cone takes in more of it, as a lamp held at a slant makes a longer patch of light. The straight cut is the shadow of the slanted one, and a shadow is cos θ times as long. So the slanted one is larger, by 1 / cos θ.", point: ["shadow", "+patch", "+normal", "+angle", "sight"] },
      { do: "Mass of the patch: σ p r² / cos θ", why: "Area times the mass on each square meter." },
      { do: "Its pull on 1 kg: G σ p / cos θ", why: "G times the mass, divided by r². The r² cancels. This is what we found by stepping back.", ask: "Divide by r². What happens to the distance?" },
      { do: "Straight toward the sheet: G σ p", why: "Less of the pull on a slant points straight at the sheet: only the share cos θ. And the two effects cancel. At 60°, for one, you see twice as much rock, but only half of its pull counts.", point: ["normal", "angle", "sight"] },
    ], end: "So every equal piece of your view counts the same, whether you look straight at the sheet or far off to the side." },
    { kind: "read", title: "Going deeper: all directions together", body: [
      "Now add up all the cones. What about the sideways parts of the pulls? They cancel, each patch against the one opposite. What is left is G σ p for every piece p of your view, straight toward the sheet.",
      "So we only need the area of all the pieces p together. The sheet fills half of all the directions you can look in, so they cover half of the glass ball. A ball of radius a has the area 4π a² (you will see why, a few screens on). For a radius of 1 that is 4π, and half a ball of radius 1 has the area 2π.",
      "So the pull on each kilogram is 2π G σ. And it is weak: a sheet of rock 1 km thick pulls nearly 10,000 times less than the Earth.",
    ] },
    { kind: "read", title: "Two sheets", body: [
      "Put a second, equal sheet beside the first, and float between the two. In the sketch the first sheet and its pull are blue, the second and its pull are golden. One pulls you to the left and the other to the right, equally hard, even if you are much nearer to one of them. So between the two their pulls cancel, while outside they add: there both sheets are on the same side of you, and you feel 4π G σ.",
      "In the lessons on electricity the same sheet comes back, made of charge.",
    ], sketch: {
      kind: "free", shows: "Two sheets seen from their edge, and the pulls of both at two places. Between the sheets they point in opposite directions, outside they point the same way", points: { A: [1.7, 0], B: [8.4, 0] }, parts: [
        { line: [[0, -1.6], [0, 1.6]], tone: "blue", weight: "thick", name: "first" }, { line: [[5.2, -1.6], [5.2, 1.6]], tone: "gold", weight: "thick", name: "second" },
        { arrow: ["A", [0.4, 0]], tone: "blue", name: "between" }, { arrow: ["A", [3, 0]], tone: "gold", name: "between" }, { dot: "A", size: 1.5, label: "cancel", side: "above", name: "between" }, { text: "you", at: [1.7, -0.62], name: "between" },
        { arrow: ["B", [7.1, 0]], tone: "blue", name: "outside" }, { arrow: [[7.1, 0], [5.8, 0]], tone: "gold", name: "outside" }, { dot: "B", size: 1.5, name: "outside" }, { text: "4π G σ", at: [7.1, 0.55], name: "outside" }, { text: "you", at: [8.4, -0.62], name: "outside" },
      ],
      alt: "Two sheets seen from their edge. Between them, nearer to the first, two equally long pulls point to the left and to the right and cancel. Outside, both pulls point the same way, and together they make 4π G σ.",
    } },
    { kind: "ask", question: "A flat disc of rock is 100 km across, far out in space. You measure its pull 10 m above the middle, then 20 m above it, and then from 10,000 km away. What do you find?", answer: 1, options: [
      { text: "The same pull all three times, because a flat sheet pulls equally hard at any distance", why: "Only while it looks endless. From 10,000 km away the disc is a small patch in the sky, and stepping back brings no new rock into your cone." },
      { text: "The same at 10 m and 20 m, but almost nothing from 10,000 km", why: "Right. At 10 and 20 m the edge is so far off that the disc looks endless. From very far away it looks like a point, and the pull falls off as distance squared again." },
      { text: "A quarter as strong at 20 m as at 10 m", why: "That is the rule for a point. Above a wide sheet, twice the distance lets your cone take in 4 times the rock, and that makes up for it." },
    ] },
    { kind: "read", title: "The same sheet, ring by ring", body: [
      "Would you like to see that 2π come out of a plain sum? It is worth it, because the sum also tells you about sheets that do end. Stand at a height h above the middle of a round flat disc. Cut the disc into thin rings around the point below you.",
      "First we find the pull of one ring, the orange one in the sketch, and then we use the trick of the climb. The letters: ρ (the Greek letter rho) is the radius of a ring, and w is its small width. r is the distance from you to the ring. And σ is the mass on each square meter, as before.",
    ], sketch: {
      kind: "rings", high: 1.7, out: 1.05, labels: { height: "h", radius: "ρ", slanted: "r" }, also: [{ dot: "top", size: 1.4, tone: "orange", label: "you", side: "above", name: "you" }, { span: [[-1.374, 0, 0], [-1.714, 0, 0]], label: "w", side: "left", tone: "ink", name: "width" }],
    } },
    { kind: "work", title: "The pull of one ring", body: [
      "Take one ring, with radius ρ and a small width w. How hard does it pull on one kilogram?",
    ], sketch: {
      kind: "free", shows: "The disc seen from its edge, with you above its middle. The ring shows on both sides. A pull goes to each side along the slanted way, and their sideways parts are opposite", points: { you: [0, 3], M: [0, 0], E: [2.25, 0], W: [-2.25, 0], P: [1.14, 1.48], Q: [-1.14, 1.48], D: [0, 1.48] }, parts: [
        { line: [[-3.3, 0], [3.3, 0]], tone: "blue", weight: "thick", name: "disc" }, { line: "you W", tone: "quiet", weight: "thin" }, { line: "you M", label: "h", side: "left", name: "distances" }, { line: "M E", tone: "purple", weight: "thick", label: "ρ", side: "below", name: "distances" }, { line: "you E", tone: "gold", label: "r", side: "right", name: "distances" }, { angle: "you M E" },
        { line: [[2.05, 0], [2.45, 0]], tone: "orange", weight: "thick", name: "ring" }, { line: [[-2.45, 0], [-2.05, 0]], tone: "orange", weight: "thick", name: "ring" }, { span: [[-2.45, 0], [-2.05, 0]], away: -14, label: "w", side: "below", name: "ring" },
        { line: "D P", dash: true, tone: "quiet", name: "sideways" }, { line: "D Q", dash: true, tone: "quiet", name: "sideways" }, { arrow: "you P", tone: "orange", name: "pull" }, { arrow: "you Q", tone: "orange", name: "pull" }, { arrow: "you D", tone: "green", weight: "thick", name: "straight" }, { dot: "you", size: 1.6, label: "you", side: "above" },
      ],
      alt: "The disc seen from its edge, with you at the height h above its middle. The ring shows on both sides, at the distance ρ from the middle and w wide. The way r from you to the ring is slanted. Along it goes a pull to each side. Their sideways parts are opposite, and an arrow straight down shows the part that counts.",
    }, lines: [
      { do: "r² = h² + ρ²", why: "All of it is at one distance r from you. In the sketch you look at the disc from its edge. Go h straight down to the middle, then ρ out to the ring. That is a right angle, so Pythagoras gives the slanted way r.", point: ["distances"] },
      { do: "Area 2π ρ w, so mass σ × 2π ρ w", why: "Lay the ring out straight. It is a strip as long as the way around, 2π ρ, and w wide. Each square meter has the mass σ.", point: ["ring"] },
      { do: "If it all came straight: 2π G σ ρ w / r²", why: "Its pull on each kilogram would be G times that mass, divided by r².", point: ["+pull"] },
      { do: "Straight toward the disc: the share h / r", why: "But the pulls come in at a slant, and the sideways parts cancel, each patch against the one opposite. The pull points along r, so its triangle has the same shape as the triangle of the distances. So the straight part, the green arrow, is the share h / r of the whole.", ask: "How much of it points straight at the disc?", point: ["pull", "+sideways", "+straight"] },
      { do: "One ring: 2π G σ h × ρ w / r³", why: "Multiply by h / r. The r² and the r make r³.", point: ["straight", "ring"] },
    ], end: "The 2π is here already: it comes from the way around a ring." },
    { kind: "work", title: "From ring to ring", body: [
      "Going out from ring to ring, ρ grows, and r grows with it. As it stands we cannot add that up. So we ask what a step out does to r. In the sketch the step w is orange: it leads from one ring to the next.",
    ], sketch: {
      kind: "free", shows: "You above the middle of the disc, with the slanted ways to one ring and to the next one. The second way is a little longer", rough: "The step w is drawn much too large.", points: { you: [0, 3], M: [0, 0], E: [2.25, 0], N: [3.15, 0], F: [2.7155, 0.4138] }, parts: [
        { line: [[-0.5, 0], [4.2, 0]], tone: "blue", weight: "thick", name: "disc" }, { line: "you M", label: "h", side: "left", name: "height" }, { line: "M E", tone: "purple", weight: "thick", label: "ρ", side: "below", name: "radius" }, { angle: "you M E" }, { line: "you E", tone: "gold", label: "r", side: "left", name: "r" },
        { line: "you F", tone: "quiet", weight: "thin", name: "new" }, { arc: "you", r: 3.75, from: -53.13, to: -43.6, dash: true, tone: "quiet", name: "new" }, { arrow: "E N", tone: "orange", weight: "thick", label: "w", side: "below", name: "step" }, { line: "F N", tone: "green", weight: "thick", label: "step in r", side: "right", name: "growth" }, { dot: "you", size: 1.6, label: "you", side: "above" },
      ],
      alt: "You above the middle of the disc, at the height h. A slanted way r leads to a ring at the distance ρ from the middle. The step w leads on to the next ring. The way from you to that one is a little longer. The piece that is added, the step in r, is shorter than w.",
    }, lines: [
      { do: "r² grows by 2 ρ w", why: "Go out by one ring, from ρ to ρ + w. The square of ρ + w is ρ² + 2 ρ w + w², and w² is a speck. So ρ² grows by 2 ρ w. And r² is h² + ρ², where your height h stays the same. So r² grows by just as much.", point: ["height", "radius", "step"] },
      { do: "r² also grows by 2 r × (step in r)", why: "This is the same rule for a square, used on r itself. The step in r is the green piece: what the new way is longer than the old one.", point: ["r", "+new", "+growth"] },
      { do: "ρ w = r × (step in r)", why: "Both lines tell the same growth, so set them equal, and take half of each.", ask: "Two ways to say the same growth. What follows?", point: ["radius", "step", "r", "growth"] },
      { do: "One ring: 2π G σ h × (step in r) / r²", why: "Put that into the pull of the ring. One r cancels, and r³ becomes r²." },
      { do: "(step in r) / r² = drop in 1/r", why: "You know this from climbing away from a planet." },
    ], end: "So each ring pulls with 2π G σ h times its own drop in 1/r." },
    { kind: "read", title: "First ring, last ring", body: [
      "Now each ring is the drop of one number, 1/r, times something that is the same for all rings. Think of a staircase. To know how far down it leads, you need not measure the steps. The height at the top and at the bottom is enough. So we only ask how far from you the first ring is, and how far the last. The first is right below you, at r = h. The last is the rim. Call its distance from you D. Those are the two orange lines in the sketch.",
    ], sketch: {
      kind: "free", shows: "You above the middle of a disc that is seen from its edge, and lines from you to one ring after another: the first straight down, each next one longer, the last to the rim", points: { you: [0, 2.2], M: [0, 0], rim: [3.25, 0] }, parts: [
        { line: [[-3.25, 0], "rim"], tone: "blue", weight: "thick", name: "disc" }, { line: ["you", [0.65, 0]], tone: "quiet", weight: "thin", name: "ways" }, { line: ["you", [1.3, 0]], tone: "quiet", weight: "thin", name: "ways" }, { line: ["you", [1.95, 0]], tone: "quiet", weight: "thin", name: "ways" }, { line: ["you", [2.6, 0]], tone: "quiet", weight: "thin", name: "ways" },
        { line: "you M", tone: "orange", label: "h", side: "left", name: "first" }, { line: "you rim", tone: "orange", label: "D", side: "right", name: "last" }, { dot: "you", size: 1.6, label: "you", side: "above" },
      ],
      alt: "You above the middle of a disc that is seen from its edge. Lines lead from you to one ring after another. The first goes straight down and is marked h, each next one is longer, and the last goes to the rim and is marked D.",
    } },
    { kind: "read", title: "Only the two ends remain", body: [
      "Add up all the rings, and everything in between cancels, as with the climb. All the drops together are 1/h − 1/D: the number at the first ring, minus the number at the last. In front stands the fixed number 2π G σ h. Now multiply the bracket out. h times 1/h is 1, and h times 1/D is h/D:",
      "pull on each kilogram = 2π G σ h (1/h − 1/D) = 2π G σ (1 − h/D)",
      "If the sheet has no end, D is as large as you like, and h/D is zero. Then the pull is 2π G σ at every height, just as the cones told us.",
      "For a disc that does end, h/D is what you lose. As long as you are much closer to the middle than to the rim, that is next to nothing. At 10 m above the disc of the last question it is 10 / 50,000, a fiftieth of one percent.",
    ] },
    { kind: "number", question: "You hover 3 km above the middle of a flat round disc of rock with a radius of 4 km. What percent of the pull of an endless sheet do you feel?", answer: 40, unit: "%", hint: "First the distance D from you to the rim, by Pythagoras. Then 1 − h/D.", why: "D = √(3² + 4²) = 5 km, and 1 − 3/5 = 0.4, or 40%. From 30 m up, the loss would be less than 1%." },
    { kind: "read", title: "Slice a hollow shell", body: [
      "Next, a thin hollow shell of radius a and mass M, spread evenly, like the peel of an orange with nothing inside. You, with mass m, are at a distance R from its center. How hard does it pull on you?",
      "Every bit of the shell pulls in its own direction. Adding up arrows would be hard, so add up the stored energy instead. That is a plain number for each bit: −G times m times the mass of the bit, divided by its distance from you. From the energy we can get back to the pull at the end.",
      "Slice the shell into rings, like a loaf of bread, with every slice equally thick. Cut straight across the line from the center to you. The sketch shows it from the side, so of each ring you see only the two ends. All the points of one ring are at the same distance from you, like the two ends of the orange one. Now we need three things of a ring: its mass, its distance, and then its energy.",
    ], sketch: {
      after: 3, kind: "free", shows: "A hollow ball seen from the side, cut into ten upright slices of equal thickness. One slice is marked, and two equally long lines lead from you to its upper and its lower end", points: { C: [0, 0], you: [4.3, 0], up: [0.6, 1.908], low: [0.6, -1.908] }, parts: [
        { line: [[0.4, 1.96], [0.5, 1.936], [0.6, 1.908], [0.7, 1.873], [0.8, 1.833], [0.8, -1.833], [0.7, -1.873], [0.6, -1.908], [0.5, -1.936], [0.4, -1.96]], closed: true, fill: true, tone: "gold", weight: "none", name: "ring" }, { circle: "C", r: 2, tone: "blue", weight: "thick", name: "shell" }, { line: [[-1.6, 1.2], [-1.6, -1.2]], tone: "blue", weight: "thin", name: "slices" }, { line: [[-1.2, 1.6], [-1.2, -1.6]], tone: "blue", weight: "thin", name: "slices" }, { line: [[-0.8, 1.833], [-0.8, -1.833]], tone: "blue", weight: "thin", name: "slices" }, { line: [[-0.4, 1.96], [-0.4, -1.96]], tone: "blue", weight: "thin", name: "slices" }, { line: [[0, 2], [0, -2]], tone: "blue", weight: "thin", name: "slices" }, { line: [[0.4, 1.96], [0.4, -1.96]], tone: "blue", weight: "thin", name: "slices" }, { line: [[0.8, 1.833], [0.8, -1.833]], tone: "blue", weight: "thin", name: "slices" }, { line: [[1.2, 1.6], [1.2, -1.6]], tone: "blue", weight: "thin", name: "slices" }, { line: [[1.6, 1.2], [1.6, -1.2]], tone: "blue", weight: "thin", name: "slices" },
        { line: "C you", tone: "quiet", weight: "thin" }, { line: "you up", tone: "gold", name: "ways" }, { line: "you low", tone: "gold", name: "ways" },
        { line: [[0.4, 1.96], [0.5, 1.936], [0.6, 1.908], [0.7, 1.873], [0.8, 1.833]], tone: "orange", weight: "thick", name: "ring" }, { line: [[0.4, -1.96], [0.5, -1.936], [0.6, -1.908], [0.7, -1.873], [0.8, -1.833]], tone: "orange", weight: "thick", name: "ring" }, { dot: "C", name: "center" }, { dot: "you", size: 1.6, label: "you", side: "right" }, { span: [[0, -2.15], [4.3, -2.15]], away: -4, label: "R", side: "below" },
      ],
      alt: "A hollow ball seen from the side, cut into ten upright slices of equal thickness. You are outside of it, at the distance R from its center. One slice is marked, and two equally long lines lead from you to its upper and its lower end.",
    } },
    { kind: "work", title: "All the rings have the same mass", body: [
      "Here is a neat fact about spheres: all these rings have the same area, and so the same mass. Can that be true? Those near the ends are so much smaller. Let each slice have the thickness s, and look at a ring that sits a distance x from the center.",
    ], sketch: { kind: "shell", at: 0.8, rough: "The slice is drawn too thick. On the right its peel once more, larger." }, lines: [
      { do: "Radius of the ring: b, with b² = a² − x²", why: "The ring lies on the shell, so it is a away from the center. In the sketch, go x along the middle line, then b out to the ring. Pythagoras says x² + b² = a². So near the end, where x is large, b is small.", point: ["radius", "x", "ring"] },
      { do: "Width of its peel: s × a / b", why: "But there the shell slopes, so the strip of peel is wider than the slice is thick. By how much? Look at the tiny triangle at the ring, drawn larger on the right. The peel, orange, is its long side, and s is one of the short ones. The peel lies at a right angle to a, and s at a right angle to b. So it is the triangle of a, b and x once more, only tiny and turned by a right angle. In both, the long side is to the short one as a is to b.", point: ["small", "slice", "radius", "ring"] },
      { do: "Area: 2π b × s × a / b = 2π a s", why: "The way around the ring, 2π b, times the width. The b cancels. In every ring it is the same, wherever it sits.", ask: "Multiply the length by the width. What cancels?", point: ["ring", "peel"] },
      { do: "All slices: 2π a × 2 a = 4π a²", why: "The whole shell is 2 a from end to end, so all the thicknesses s add up to 2 a. That is the area of a whole ball.", point: ["shell"] },
      { do: "Mass of one ring: M s / (2 a)", why: "Equal area, equal mass. A slice of thickness s holds the share s / (2 a) of the whole mass.", point: ["slice"] },
    ], end: "Cut an orange into slices of equal thickness, and each slice carries the same amount of peel. Rings near the ends are smaller, but they slope more, and the two effects cancel. With a = 5 and x = 4, b is 3: the ring is 3/5 as long as the one in the middle, and its peel 5/3 as wide." },
    { kind: "read", title: "How far away is a ring?", body: [
      "Every point of a ring is at one distance r from you. Say the ring sits a distance x from the center, toward you. You are at R from the center, so the middle of the ring is R − x away from you. (For a ring on the far side of the center, x counts as minus.) From there you go b out to the ring, at a right angle, and b² is a² − x², as we just found. So in the sketch r is the long side of a triangle with the sides R − x and b. Pythagoras once more:",
      "r² = (R − x)² + a² − x²",
      "Multiply out the bracket, and it is R² − 2 R x + x². Now there is one x² with a plus and one with a minus, so x² cancels:",
      "r² = a² + R² − 2 R x",
      "Look what is left: there is no square on the x. So r² changes evenly from slice to slice.",
    ], sketch: {
      kind: "shell", at: 0.5, you: 2, show: ["radius", "x", "ring", "far", "away"], also: [{ line: [[1.3, 0], "you"], tone: "gold", weight: "thick", label: "R − x", side: "below", name: "rest" }],
    } },
    { kind: "read", title: "Going deeper: even steps and uneven steps", body: [
      "Put in numbers and see where this leads. Take a shell with a = 5, and stand at R = 10. Then r² = 125 − 20 x. Go from the farthest point, x = −5, over the middle, x = 0, to the nearest, x = 5.",
      "On the way r² goes from 225 to 125 to 25. It falls evenly, by 100 each time. But r itself goes from 15 to 11.2 to 5. It falls by 3.8 at first and then by 6.2. So from slice to slice r drops faster on the near side.",
      "The near rings also hold more of the energy, because it goes as 1/r. What if both grow in just the same way? Then we could read off the energy of a ring from its drop in r, and the adding would be easy. Let us see.",
    ] },
    { kind: "work", title: "The energy of one ring", body: [
      "The energy of a ring goes as 1/r, and every ring has another r. To add them all up, we want the trick with the drops again. So move to the next slice, a step s closer to you. How does r change? As with the flat disc, we say in two ways how r² changes.",
    ], lines: [
      { do: "r² drops by 2 R s", why: "In r² = a² + R² − 2 R x only the last term changes. When x grows by s, that term takes away 2 R s more." },
      { do: "r² also drops by 2 r × (drop in r)", why: "When r drops by a little, r² drops by 2 r times that little. It is the rule for squares once more." },
      { do: "(drop in r) = R s / r, so s / r = (drop in r) / R", why: "Set the two equal and divide by 2 r. Then divide both sides by R. This is just what we need." },
      { do: "Energy of the ring = −G M m / (2 a) × s / r", why: "That is −G times m times the mass of the ring, M s / (2 a), divided by its distance r. We let s / r stand by itself." },
      { do: "= −G M m / (2 a R) × (drop in r)", why: "The energy of a ring is a fixed number, times its own small drop in r.", ask: "What can we put in the place of s / r?" },
    ], end: "So all that counts of a ring is how much nearer it is to you than the ring before it." },
    { kind: "work", title: "Why a ball acts like a point", body: [
      "The adding is now easy. Every ring gives −G M m / (2 a R) times its own small drop in r. Go from the ring farthest from you to the nearest. The staircase again: only the two ends matter.",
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
      { do: "U = −G M m / (2 a R) × (farthest − nearest)", why: "All the small drops together make up the farthest distance minus the nearest, purple minus orange in the sketch. This holds wherever you are, outside the shell or in it.", point: ["left.farthest", "left.nearest", "left.you"] },
      { do: "Outside: (R + a) − (R − a) = 2 a", why: "Outside, the farthest point of the shell is at R + a and the nearest at R − a. The R cancels.", point: ["left.nearest", "left.farthest", "left.you"] },
      { do: "U = −G M m / R", why: "The 2 a below cancels against the 2 a above. That is exactly what a single point of mass M at the center would give.", ask: "Put 2 a into the formula for U. What is left?" },
      { do: "Inside: (a + R) − (a − R) = 2 R", why: "Now R is smaller than a. The far wall is at a + R and the near wall at a − R.", point: ["+right"] },
      { do: "U = −G M m / a", why: "This time the 2 R cancels. There is no R left in it. It is the same number everywhere inside." },
    ], end: "From outside, the shell might as well be a point. And inside, it does not matter where you are." },
    { kind: "read", title: "From the energy back to the pull", body: [
      "We wanted the pull, and we have the energy. The pull is what makes a small step cost something. Outside, U is the same as for a point, so every small step costs the same as near a point. The same energy at every place means the same force too.",
      "Inside, U is one number everywhere, so a step costs nothing, whichever way you go. If moving about changes nothing, there is no force. In a hollow planet you would float.",
      "This worked because the energy goes as 1/r. With almost any other law of force the rings would not add up so neatly, and a ball would not act like a point.",
    ] },
    { kind: "read", title: "From a shell to a planet", body: [
      "A solid ball is a nest of shells, like an onion. Each of them pulls as if its mass were at its center, and they all have the same center. So from outside, a round planet pulls as if all its mass were at the center. The shells need not be alike: a heavy core and a light crust will do, as long as each shell is the same all around. That is why we could always measure R from the center of the Earth, though there is rock right under your feet.",
      "Newton had compared the apple with the Moon long before he could prove this. Only with the proof, in 1685, could he be sure that measuring from the center was right.",
    ] },
    { kind: "ask", question: "Imagine the Earth were equally dense all through, and you go down a shaft to halfway to the center. How strong is gravity there, compared with the surface?", answer: 2, options: [
      { text: "Four times as strong, since you are twice as close to the center", why: "That would be right if all the mass really sat at the center. But the shells now above you no longer pull." },
      { text: "The same", why: "Two things changed: less mass counts, and you are closer to it. Work out both." },
      { text: "Half as strong", why: "Right. The shells above you pull nothing. The ball below you has half the radius, so an eighth of the mass. At half the distance each kilogram pulls 4 times as hard, and 4 ÷ 8 is a half." },
    ] },
    { kind: "read", title: "Gravity at any depth", body: [
      "Halfway down it was a half. And at any other depth? In the same even Earth, R is its radius, and now r is how far you still are from the center.",
      "Only the ball below you pulls, the golden one in the sketch. The gray shells above you do nothing. The volume of a ball goes as the cube of its radius, so its mass is the share (r / R)³ of the whole. But you are closer to its center, and the pull goes as 1/r². So each kilogram of it pulls (R / r)² times as hard. Multiply the two. Two of the three factors cancel, and one is left:",
      "(r / R)³ × (R / r)² = r / R",
      "So in such an Earth gravity fades evenly on the way down, to nothing at the center. On a graph that is a straight line. Now let us see what the real Earth does.",
    ], sketch: {
      kind: "free", shows: "The even Earth cut through the middle. You are inside it, on the surface of a smaller ball around the center. Only this ball pulls", points: { C: [0, 0], you: [0, 1.25] }, parts: [
        { circle: "C", r: 2.1, fill: true, tone: "quiet", name: "shells" }, { circle: "C", r: 1.25, fill: true, tone: "gold", name: "ball" }, { line: ["C", [1.083, -0.625]], tone: "gold", label: "r", side: "above", name: "ball" }, { line: ["C", [-1.485, -1.485]], tone: "blue", name: "Earth" }, { text: "R", at: [-1.4, -0.94], tone: "blue", name: "Earth" },
        { arrow: ["you", [0, 0.35]], tone: "orange", weight: "thick", label: "pull", side: "right", name: "pull" }, { dot: "C" }, { dot: "you", size: 1.6, label: "you", side: "above" },
      ],
    } },
    { kind: "try", title: "A shaft through the real Earth", body: ["The real Earth is not equally dense. Its iron core reaches a bit over halfway out, to 0.55 of the radius, and earthquake waves tell us it holds about 32% of the mass. One curve is the even Earth of the last question. For the other, choose how much of the mass sits in the core. The rest is spread evenly around it. (The core takes up only 0.55 × 0.55 × 0.55 = 0.17 of all the room.)"],
      demo: { plot: "earthshaft" },
      saw: "With 17% in the core the two curves agree, because the core also takes up 17% of the room. At 32% gravity hardly weakens on the way down. Halfway to the center it is still about as strong as at the surface, and it fades only inside the core. Outside the Earth nothing changes: from there every round ball is a point." },
  ],
  recap: [
    "Work is force times the distance moved along the force. No movement, or a sideways force, means no work. Your arm tires because its fibers keep twitching, not because it does work on the box.",
    "The work of all the forces on a thing equals the change in its kinetic energy, ½ m v². For falling, T + m g h stays constant.",
    "Power is work each second, or force times speed.",
    "A changing force is handled in tiny steps, added up. A stretched spring stores ½ k x².",
    "Gravity stores −G M m / r for each pair of masses. A wide flat sheet pulls equally hard at any distance.",
    "A round shell pulls like a point at its center, and not at all on things inside.",
    "What comes next: which forces can keep such an account of stored energy, and which cannot.",
  ],
};
