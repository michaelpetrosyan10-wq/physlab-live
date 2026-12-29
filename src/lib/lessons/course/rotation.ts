import type { Lesson } from "../types";

export const LESSON: Lesson = {
  slug: "rotation", title: "Rotation", question: "What is the turning version of force?", minutes: 95,
  description: "Learn center of mass, torque and angular momentum with a comet and a spinning skater, and find out why pulling in your arms makes you spin faster.",
  steps: [
    { kind: "read", title: "The same story, turning", body: [
      "Throw a stick across a field and it tumbles end over end in what looks like a complicated mess. But there's one point in it, called the center of mass, that isn't doing anything complicated at all. If we ignore the air, it follows the same smooth curve a thrown ball would, like the orange dot in the drawing. So we can split the motion into two easier problems: where the center goes, and how the stick turns around it.",
      "The turning part follows a pattern you already know. Instead of distance we have an angle, and instead of speed we have how fast that angle changes. What we don't have yet is something to play the part of force. What does it take to make a thing turn?",
      "That's the question for this lesson. Once we've answered it, we can find turning versions of mass, momentum and energy too, and they'll explain why a skater spins faster when she pulls in her arms. But first let's see why the center of mass has it so easy.",
    ], sketch: { after: 1,
      kind: "free", shows: "A thrown stick at six moments. Each time it points another way, but the dot in its middle stays on one smooth curve",
      parts: [
        { curve: "0.24 x (8.7 - x)", from: 0, to: 8.7, dash: true, tone: "orange" }, { ground: [[-0.4, 0], [9.1, 0]] },
        { line: [[0.22, 0.52], [0.98, 1.82]], weight: "thick", tone: "blue", name: "stick" }, { line: [[1.35, 3.26], [2.85, 3.4]], weight: "thick", tone: "blue", name: "stick" }, { line: [[3.12, 4.98], [4.08, 3.84]], weight: "thick", tone: "blue", name: "stick" }, { line: [[5.29, 5.13], [4.91, 3.69]], weight: "thick", tone: "blue", name: "stick" }, { line: [[7.3, 3.59], [5.9, 3.07]], weight: "thick", tone: "blue", name: "stick" }, { line: [[8.71, 0.74], [7.49, 1.6]], weight: "thick", tone: "blue", name: "stick" },
        { dot: [0.6, 1.17], tone: "orange", size: 1.4 }, { dot: [2.1, 3.33], tone: "orange", size: 1.4 }, { dot: [3.6, 4.41], tone: "orange", size: 1.4 }, { dot: [5.1, 4.41], tone: "orange", size: 1.4 }, { dot: [6.6, 3.33], tone: "orange", size: 1.4 }, { dot: [8.1, 1.17], tone: "orange", size: 1.4 },
        { text: "center of mass", at: [4.35, 1.6], tone: "orange" },
      ],
    } },
    { kind: "read", title: "Where is the center?", body: [
      "The center of mass is the average position of all the mass in an object. It's a weighted average, so a heavy piece pulls the center toward itself more than a light one does.",
      "Take a light stick with two lumps on it, 2 kg at the 1 meter mark and 1 kg at the 4 meter mark. Multiply each mass by its position and add them up, which gives 2 × 1 + 1 × 4 = 6. Then divide by the total mass, 3 kg, and you find the center at 6/3 = 2 meters. It's closer to the heavy lump, as it should be.",
      "For any number of pieces, with masses m₁, m₂ and so on at positions x₁, x₂ and so on, the rule is",
      "X = (m₁ x₁ + m₂ x₂ + …)/M",
      "where M is the total mass. The same rule works for the other two directions. There are plenty of ways to define a middle, though, so why this one? Because this is the one that Newton's laws pick out, as we're about to see.",
    ], sketch: { after: 2,
      kind: "free", shows: "A light stick with a large lump of 2 kg at the 1 meter mark and a small lump of 1 kg at the 4 meter mark. A dot marks the center, at 2 meters",
      parts: [
        { line: [[0.3, 0], [4.7, 0]], weight: "thick", tone: "quiet" }, { thing: "ball", at: [1, 0], size: 0.72, tone: "blue", label: "2 kg", side: "above", name: "heavy" }, { thing: "ball", at: [4, 0], size: 0.57, tone: "gold", label: "1 kg", side: "above", name: "light" },
        { dot: [2, 0], tone: "orange", size: 1.6, label: "center", side: "above" }, { arrow: [[0, -0.75], [4.9, -0.75]], weight: "thin", label: "meters", side: "right" },
        { line: [[0, -0.65], [0, -0.85]], weight: "thin" }, { text: "0", at: [0, -1.08] }, { line: [[1, -0.65], [1, -0.85]], weight: "thin" }, { text: "1", at: [1, -1.08] }, { line: [[2, -0.65], [2, -0.85]], weight: "thin" }, { text: "2", at: [2, -1.08] }, { line: [[3, -0.65], [3, -0.85]], weight: "thin" }, { text: "3", at: [3, -1.08] }, { line: [[4, -0.65], [4, -0.85]], weight: "thin" }, { text: "4", at: [4, -1.08] },
      ],
    } },
    { kind: "work", title: "Why one point moves so simply", body: [
      "Think of the stick as a lot of small pieces. Each of them obeys Newton's law, F = m a, so we can write that law down for every piece, add them all up, and see what we get.",
      "Two pieces are enough to show the idea. F₁ and F₂ are the forces on them from outside, such as gravity. The pieces also pull on each other, and we'll call the pull of the second piece on the first f.",
    ], sketch: { after: 2,
      kind: "free", shows: "Two pieces, the first on the left and the second on the right. An outside force acts on each. Between them the first is pulled to the right with f, and the second to the left just as hard",
      points: { one: [0, 0], two: [4, 1] },
      parts: [
        { line: "one two", dash: true, tone: "quiet" }, { thing: "ball", at: "one", size: 1, tone: "blue", name: "first" }, { thing: "ball", at: "two", size: 0.8, tone: "gold", name: "second" }, { text: "m₁", at: [-0.85, 0.3], tone: "blue", name: "first" }, { text: "m₂", at: [4.8, 1.2], tone: "gold", name: "second" },
        { arrow: ["one", [0, -1.7]], tone: "orange", label: "F₁", side: "left" }, { arrow: ["two", [4, -0.1]], tone: "orange", label: "F₂", side: "right" }, { arrow: ["one", [1.55, 0.3875]], tone: "purple", label: "f", side: "above" }, { arrow: ["two", [2.45, 0.6125]], tone: "purple", label: "−f", side: "above", name: "back" },
      ],
    }, lines: [
      { do: "First piece: F₁ + f = m₁ a₁", why: "Two forces act on this piece, the one from outside and the pull of its neighbor. Together they give it its acceleration.", point: ["first", "F₁", "f"] },
      { do: "Second piece: F₂ − f = m₂ a₂", why: "By Newton's third law, the first piece pulls back on the second just as hard in the opposite direction, which is why f has a minus sign here.", point: ["second", "F₂", "+back"] },
      { do: "F₁ + F₂ = m₁ a₁ + m₂ a₂", why: "This is where it gets simple. The pull between the pieces appears once with a plus and once with a minus, so it drops out, and only the outside forces are left.", ask: "Now add the two lines. What happens to f?", point: ["F₁", "F₂"] },
      { do: "M X = m₁ x₁ + m₂ x₂", why: "We'd like to say something simpler about the right side, and the center of mass will do it. This is its definition, multiplied through by M.", point: ["first", "second"] },
      { do: "M × speed of X = m₁ v₁ + m₂ v₂", why: "Now let everything move. The masses stay the same and only the positions change, so whatever is true of the positions is also true of how fast they change." },
      { do: "M × acceleration of X = m₁ a₁ + m₂ a₂", why: "The same argument works again for how fast the speeds change." },
      { do: "F₁ + F₂ = M × acceleration of X", why: "That's the same right side we had in the third line, so the two left sides have to be equal too." },
    ], end: "So the total outside force equals the total mass times the acceleration of the center of mass. With a million pieces nothing changes, because every pull inside the object has a partner that cancels it." },
    { kind: "read", title: "What the center does not care about", body: [
      "Look at what that result says. The center of mass moves as if all the mass were squeezed into that one point and all the outside forces pushed on it there. How the pieces push and pull on each other doesn't matter, so the object can be stiff, or floppy, or already in pieces.",
      "For the tumbling stick, the only outside force is its weight, M g. So its center accelerates downward at g, exactly like a thrown ball, and that's where the smooth curve comes from.",
      "It also clears up something we've been quietly getting away with. We've used F = m a for balls and planets as if they were single points, when each of them is a huge crowd of jiggling atoms. It worked because all along we were really talking about their centers of mass.",
    ] },
    { kind: "ask", question: "A firework shell bursts at the top of its flight. Forget the air. What does the center of mass of all the pieces do, until one of them lands?", answer: 2, options: [
      { text: "It stops at the place where the shell burst", why: "The explosion is violent, but every push in it comes with an equal and opposite one. Together they can't stop the center." },
      { text: "It jumps toward the largest piece", why: "The largest piece has the most mass, but it also gets less speed from the burst. The two effects balance, so the center doesn't move toward it." },
      { text: "It continues along the same curve", why: "Right. All the forces of the explosion are inside forces. Gravity is still the only outside force, so the center keeps going as if nothing had happened." },
    ] },
    { kind: "read", title: "Can you move with nothing to push on?", body: [
      "Suppose you're floating at rest in empty space, with nothing in reach and no outside force on you. You can wave your arms, kick and twist all you like, and your center of mass will stay exactly where it is. With no outside force it can't accelerate, and since it started at rest, it stays at rest.",
      "That doesn't mean you're completely stuck. You can move most of yourself one way as long as you send something else the other way. So let's see how far you'd get.",
    ] },
    { kind: "work", title: "How far do you drift?", body: [
      "You have a mass of 60 kg, and you're floating at rest next to a 120 kg box. You give the box a push. When it's 1 m from the starting point, where are you?",
      "We'll measure positions from the center of mass, which is where you both start, so X is zero. The box goes in the plus direction, and your own position is x.",
    ], sketch: {
      kind: "free", shows: "You and a box float in space. The box is 1 meter to the right of the starting point, and you are 2 meters to the left of it",
      parts: [
        { line: [[-2.9, 0], [1.9, 0]], dash: true, tone: "quiet" }, { line: [[0, -0.75], [0, 1.1]], tone: "orange", weight: "thick", name: "center" }, { text: "center of mass", at: [0, 1.4], tone: "orange", name: "center" }, { thing: "crate", at: [1, -0.4], size: 0.8, name: "box" }, { text: "120 kg", at: [1.55, 0.75], name: "box" },
        { thing: "person", at: [-2, -0.62], size: 0.7, name: "you" }, { text: "60 kg", at: [-2, 0.95], name: "you" }, { span: [[0, -0.75], [1, -0.75]], away: -14, label: "1 m", side: "below", name: "box" }, { span: [[-2, -0.75], [0, -0.75]], away: -14, label: "2 m", side: "below", name: "far" },
      ],
    }, lines: [
      { do: "X = (60 × x + 120 × 1)/180 = 0", why: "This is the rule for the center of mass. It still has to come out zero, because the only forces are you pushing on the box and the box pushing on you, and those are inside forces.", point: ["center", "box"] },
      { do: "60 × x + 120 × 1 = 0", why: "A fraction can only be zero if its top is zero, so we can forget about the 180." },
      { do: "x = −2 m", why: "Your term has to cancel the box's 120. The minus sign says you've drifted to the other side of the starting point.", point: ["+you", "+far"] },
      { do: "60 × 2 = 120 × 1", why: "It's easier to remember this way: mass times distance comes out the same on both sides of the center.", ask: "You have half the mass of the box. How does your distance compare with the box's?", point: ["you", "far", "box"] },
    ], end: "So you drift twice as far as the box, because you have half its mass." },
    { kind: "read", title: "What a rocket does", body: [
      "A rocket works on the same principle. It throws gas out the back, which sends the rest of the rocket forward, while the center of mass of rocket and gas together carries on as if the engine had never been lit.",
      "People often ask whether some cleverer engine could avoid throwing anything away. In empty space, it can't. You could shine a powerful light out the back instead, but light carries momentum too, so you'd still be throwing something.",
    ] },
    { kind: "number", question: "An 80 kg astronaut, floating still, throws away a 2 kg tool. When the tool is 20 m from the starting point, how far has the astronaut drifted the other way?", answer: 0.5, unit: "m", hint: "The center of mass stays at the starting point, so mass times distance is the same on both sides: 2 × 20 = 80 × ?", why: "40 ÷ 80 = 0.5 m. The astronaut has 40 times the mass of the tool, so they drift only a fortieth as far." },
    { kind: "read", title: "Measuring a turn", body: [
      "That takes care of where the center goes, so now for the turning. We'll start with something simple, a stiff wheel on a fixed axle. Because it's stiff, every part of it turns through the same angle in the same time, and a single number tells us where the whole wheel is. That number is the angle θ (theta), how far it has turned from where it started.",
      "How fast θ changes is the turning speed, which physicists call angular velocity and write as ω (omega). Say the wheel turns through an angle of 6 in 2 seconds, in a unit we'll pick in a moment. Then ω is 6/2 = 3 per second.",
      "And how fast ω changes is the angular acceleration, α (alpha). If ω goes from 3 to 5 in 4 seconds, then α is 2/4 = 0.5 per second, every second.",
      "So θ, ω and α do for turning what position, speed and acceleration do for motion along a line. Now for that unit. An angle of 6 what?",
    ] },
    { kind: "read", title: "Why we count in radians", body: [
      "Cut a piece of string exactly as long as the radius of the wheel, and lay it along the rim. The angle it covers, seen from the axle, is one radian. In the drawing the orange string covers one radian, and with the blue one next to it you have two.",
      "So an angle in radians is just the length of the arc divided by the radius. If the arc is 3 m long and the radius is 1.5 m, the angle is 2 radians. Since we're dividing meters by meters, the size of the wheel drops out.",
      "The distance around a whole circle is 2π times the radius, so a full turn is 2π radians, or about 6.28. One radian is then 360/6.28, about 57 degrees.",
      "That may seem like a strange unit to pick when we already have degrees. The payoff is that the length of an arc is simply r θ, with no extra number in front. If we used degrees, a factor of 2π/360 would follow us through every formula in this lesson. So from now on, ω is in radians per second, and α is in radians per second, every second.",
    ], sketch: { after: 1,
      kind: "free", shows: "A wheel with its radius r. Two strings, each as long as the radius, lie along the rim one after the other. Each of them covers an angle of one radian, about 57 degrees",
      points: { O: [0, 0], A: [2, 0], B: [1.0806, 1.6829], C: [-0.8323, 1.8186] },
      parts: [
        { circle: "O", r: 2, tone: "quiet" }, { line: "O A", label: "r", side: "below" }, { line: "O B" }, { line: "O C", weight: "thin", tone: "quiet" }, { arc: "O", r: 2, from: 0, to: 57.296, tone: "orange", weight: "thick", label: "string: r" }, { arc: "O", r: 2, from: 57.296, to: 114.592, tone: "blue", weight: "thick", label: "string: r" },
        { angle: "A O B", label: "1 radian", out: 1.1 }, { dot: "O", size: 1.4 }, { dot: "B", size: 1.1 },
      ],
    } },
    { kind: "work", title: "From turning to moving", body: [
      "The whole wheel has one ω, but its parts don't all move at the same speed. Let's find the speed of a point at a distance r from the axle.",
    ], sketch: {
      kind: "free", shows: "A wheel from the front, turning counterclockwise. One point is on the rim and one halfway along the spoke. Both have an arrow at right angles to the spoke, and the one on the rim is twice as long",
      points: { O: [0, 0], rim: [0.3, 0], half: [0.15, 0], rim2: [0.2598, 0.15], half2: [0.1299, 0.075] },
      parts: [
        { circle: "O", r: 0.3, tone: "quiet", name: "wheel" }, { line: "O rim", dash: true, tone: "quiet", label: "r", side: "below", name: "r" }, { line: "O rim2", name: "spoke" }, { angle: "rim O rim2", label: "θ", out: 1.3 }, { arc: "O", r: 0.3, from: 0, to: 30, tone: "blue", weight: "thick", label: "arc", side: "right", name: "arc" }, { arc: "O", r: 0.15, from: 0, to: 30, tone: "blue", name: "arc" }, { dot: "O", size: 1.3, name: "wheel" },
        { arrow: ["rim2", [0.1698, 0.3059]], tone: "orange", weight: "thick", label: "3 m/s", side: "right", name: "speed, rim" }, { arrow: ["half2", [0.0849, 0.1529]], tone: "gold", weight: "thick", label: "1.5 m/s", side: "left", name: "half" }, { dot: "rim2", tone: "orange", size: 1.3, name: "speed, rim" }, { dot: "half2", tone: "gold", size: 1.3, name: "half" },
      ],
    }, lines: [
      { do: "arc = r θ", why: "As the wheel turns through θ, the point travels along an arc, and radians give us its length right away.", point: ["θ", "arc", "spoke", "r"] },
      { do: "speed = r θ/t", why: "Speed is the distance traveled divided by the time it took." },
      { do: "speed = r ω", why: "But θ/t is the angle turned each second, and that's what we called ω.", point: ["+speed"] },
      { do: "r = 0.3 m, ω = 10: speed = 3 m/s", why: "These are reasonable numbers for a bicycle wheel. Halfway along a spoke, r is 0.15 m and the speed is only 1.5 m/s, and at the axle itself it's zero.", ask: "The rim of a wheel is 0.3 m from the axle, and it turns at 10 radians per second. How fast is the rim moving? What about a point halfway out?", point: ["speed", "+half", "spoke"] },
      { do: "speed along the arc grows at the rate r α", why: "If the wheel is speeding up, ω grows by α each second. The distance r doesn't change, so r ω grows by r α each second." },
    ], end: "The farther you are from the axle, the faster you move. Keep in mind that r α is only the part of the acceleration that changes your speed. There's also v²/r toward the center, which we met in the lesson on vectors. That part bends your path, and it's there even when the wheel turns steadily." },
    { kind: "number", question: "A merry-go-round turns at ω = 0.5 radians per second. How fast is a horse moving if it is 4 m from the center?", answer: 2, unit: "m/s", hint: "Speed is r ω.", why: "4 × 0.5 = 2 m/s. A horse 2 m from the center would move at half that speed, even though both horses take the same time to go around." },
    { kind: "read", title: "Torque", body: [
      "We can describe turning now, so let's ask what causes it. Try pushing a door open with your hand right next to the hinge. It hardly budges, but the same push at the handle swings it easily. So force alone can't be the answer, because the force was the same both times. What changed was the distance from the pivot, the point the door turns around.",
      "What counts is the force times that distance, and it's called torque. Push with 10 N at 0.8 m from the hinge and the torque is 10 × 0.8 = 8 newton-meters (N·m). Push just as hard at 0.1 m and it's only 1. A joule is also a newton times a meter, but a torque isn't an energy, and we'll see in a moment how the two are related.",
      "The direction of the push matters too. If you push on the edge of the door straight toward the hinge, it won't turn no matter how strong you are. Only the sideways part of the force counts, the part at right angles to the door.",
    ], sketch: { after: 1,
      kind: "free", shows: "A door seen from above, with its hinge on the left. Two equal pushes stand at right angles to it, one near the hinge and one at the handle",
      points: { hinge: [0, 0], near: [0.1, 0], handle: [0.8, 0] },
      parts: [
        { line: ["hinge", [0.9, 0]], tone: "blue", weight: "thick", name: "door" }, { text: "door from above", at: [0.46, -0.075], tone: "blue", name: "door" }, { dot: "hinge", size: 2, label: "hinge", side: "left" }, { arrow: [[0.1, -0.32], [0.1, -0.02]], tone: "gold", label: "10 N", side: "right", name: "near push" }, { arrow: [[0.8, -0.32], [0.8, -0.02]], tone: "orange", label: "10 N", side: "right", name: "far push" },
        { span: [[0, 0], [0.1, 0]], away: 20, label: "0.1 m", side: "right" }, { span: [[0, 0], [0.8, 0]], away: 56, label: "0.8 m", side: "above" },
      ],
    } },
    { kind: "work", title: "Why force times distance?", body: [
      "The door shows that distance matters, but it doesn't show why we should multiply by the distance and not, say, by its square. We can settle that by asking about work, the energy your push hands over. For motion along a line, work is force × distance moved. Let's see what plays the part of the force when a door turns through a small angle.",
    ], sketch: {
      kind: "free", shows: "A door from above that has turned a little around its hinge. Its far end moved along a long arc and its middle along an arc half as long. A push is at right angles to the door at each of the two places", rough: "The angle is drawn much too large.",
      points: { hinge: [0, 0], end: [0.8, 0], mid: [0.4, 0], end2: [0.7518, 0.2736], mid2: [0.3759, 0.1368] },
      parts: [
        { line: "hinge end", tone: "blue", weight: "thick", name: "door" }, { line: "hinge end2", tone: "blue", dash: true, name: "door" }, { angle: "end hinge end2", out: 1.6, name: "angle" }, { text: "angle", at: [0.2, 0.17], name: "angle" }, { dot: "hinge", size: 1.8, label: "hinge", side: "left", name: "door" }, { arc: "hinge", r: 0.8, from: 0, to: 20, tone: "orange", weight: "normal", label: "r × angle", side: "right", name: "arc" }, { arc: "hinge", r: 0.4, from: 0, to: 20, tone: "gold", weight: "normal", name: "half arc" },
        { arrow: [[0.8, -0.17], "end"], tone: "orange", label: "10 N", side: "right", name: "push" }, { arrow: [[0.4, -0.34], "mid"], tone: "gold", label: "20 N", side: "left", name: "half push" }, { span: [[0, -0.42], [0.8, -0.42]], label: "r = 0.8 m", side: "below", name: "r" }, { span: [[0, -0.1], [0.4, -0.1]], label: "0.4 m", side: "below", name: "half push" },
      ],
    }, lines: [
      { do: "The point of the push moves by r × angle", why: "Your hand is at a distance r from the hinge, so it travels along an arc of that length.", point: ["arc", "angle", "r"] },
      { do: "work = sideways force × r × angle", why: "Work is force times distance moved. Since your hand moves at right angles to the door, only the sideways part of the force does any work.", point: ["push", "arc"] },
      { do: "work = (sideways force × r) × angle", why: "All we've done is group two of the factors together, but look at what's in the parentheses. It's the torque.", ask: "Along a line, work is force × distance. Here the angle stands in for the distance. What stands in for the force?" },
      { do: "10 N at 0.8 m, turned by 0.1: 8 × 0.1 = 0.8 J", why: "Here it is with numbers. You can check it the old way, too: the hand moves 0.08 m, and 10 × 0.08 is also 0.8.", point: ["push", "r", "arc"] },
      { do: "20 N at 0.4 m, turned by 0.1: 8 × 0.1 = 0.8 J", why: "At half the distance you have to push twice as hard, but your hand only moves half as far. The torque is the same, and so is the work.", point: ["+half push", "+half arc"] },
    ], end: "Along a line, work is force × distance. For turning, it's torque × angle. That's why torque is the true turning version of force, and with the distance squared it wouldn't have worked out." },
    { kind: "read", title: "How much of a slanted push counts?", body: [
      "Real pushes usually come in at some angle, so we need to know how much of a slanted push is sideways. This time let θ be the angle between your push and the door.",
      "We split the push F into two parts, one along the door and one at right angles to it. Together with F they form a right triangle, with F as its longest side. The part we want, the gold one, is opposite the angle θ, so its size is F sin θ.",
      "That makes the torque r F sin θ. When you push at 90 degrees to the door, the sine is 1 and the whole push counts. When you push along the door the sine is 0, and nothing happens. At 30 degrees the sine is ½, so a push of 30 N at 0.8 m gives 0.8 × 30 × ½ = 12 N·m instead of the full 24.",
    ], sketch: { after: 2,
      kind: "free", shows: "A door from above, with its hinge on the left. At the handle a push slants toward the hinge side, at 30 degrees to the door. It is split into a part along the door and a part at right angles to it",
      points: { hinge: [0, 0], hand: [8, 0], tip: [2.804, 3], foot: [2.804, 0] },
      parts: [
        { line: ["hinge", [9, 0]], tone: "quiet", weight: "thick", name: "door" }, { dot: "hinge", size: 2, label: "hinge", side: "below" }, { text: "door", at: [1.5, 0.45], name: "door" }, { line: ["tip", "foot"], dash: true, tone: "gold" }, { arrow: "hand foot", tone: "blue", label: "along", side: "below" }, { arrow: ["hand", [8, 3]], tone: "gold", label: "F sin θ", side: "right" }, { line: ["tip", [8, 3]], dash: true, tone: "quiet" },
        { arrow: "hand tip", tone: "orange", weight: "thick", label: "F", side: "above" }, { angle: "tip hand foot", label: "θ", out: 1.3 }, { angle: "tip foot hand" }, { span: "hinge hand", away: -50, label: "r", side: "below" },
      ],
    } },
    { kind: "try", title: "Push at a slant", body: ["This graph shows the torque for every direction you could push in, from straight toward the hinge (0 degrees), through a right angle (90), to straight away from the hinge (180). Change the force and the place where you push, and see what happens to the curve."], demo: { plot: "leverangle" },
      saw: "The torque is greatest when you push at a right angle to the door, and it's zero when you push along it, whether toward the hinge or away from it. At 30 degrees you've already got half of the maximum. Doubling the distance does just as much as doubling the force, as r F sin θ says it should." },
    { kind: "number", question: "You push at right angles on a wrench with 20 N, 0.3 m from the bolt. What is the torque?", answer: 6, unit: "N·m", hint: "At a right angle the whole force counts, so it's just force times distance.", why: "20 × 0.3 = 6 newton-meters. If the bolt won't move, a longer wrench gives you more torque for the same push." },
    { kind: "read", title: "Two more ways to see torque", body: [
      "There's another way to look at the same torque, and it's often easier. Extend the arrow of the force into a long straight line, and find the shortest distance from the pivot to that line. That distance is called the lever arm, and the torque is the whole force times the lever arm.",
      "It has to give the same number. In the drawing, the pivot, your hand and the foot of the gold line make a right triangle whose longest side is r. The lever arm is the side opposite θ, so it's r sin θ, and the torque is F × r sin θ, just as before. For our push of 30 N the lever arm is 0.8 × ½ = 0.4 m, and 30 × 0.4 is 12 N·m again.",
      "So you can take part of the force and all of the distance, or all of the force and part of the distance. Either way the sine comes in once.",
      "The third way doesn't need an angle at all. If you know the position and the force as numbers across and up on a grid, you can get the torque straight from those, and that's what we'll work out next.",
    ], sketch: { after: 1,
      kind: "free", shows: "The same door with the slanted push. The arrow is extended into a long dotted line. From the hinge a short line runs at right angles to it: the lever arm, half as long as the distance to the hand",
      points: { pivot: [0, 0], hand: [0.8, 0], foot: [0.2, 0.3464], beyond: [-0.0598, 0.4964] },
      parts: [
        { line: "pivot hand", tone: "blue", weight: "thick", label: "r = 0.8 m", side: "below" }, { line: "hand beyond", dash: true, tone: "orange" }, { arrow: ["hand", [0.4536, 0.2]], tone: "orange", weight: "thick", label: "F = 30 N", side: "right" }, { line: "pivot foot", tone: "gold", weight: "thick", label: "0.4 m", side: "left" },
        { angle: "pivot foot hand" }, { angle: "foot hand pivot", label: "θ", out: 1.2 }, { dot: "pivot", size: 1.8, label: "pivot", side: "left" },
      ],
    } },
    { kind: "work", title: "Torque on a grid", body: [
      "Put the pivot at the origin and push at a point x across and y up. The force has a part P to the right and a part Q upward.",
      "We already know that work is torque × angle. So we'll turn the object counterclockwise by a tiny angle, work out how much work the force does, and read off the torque.",
    ], sketch: {
      kind: "free", shows: "A point reached from the pivot by a leg x to the right and a leg y up. After a small turn counterclockwise the end of the first leg has gone up, and the end of the second has also gone to the left. At the point, P acts to the right and Q acts upward", rough: "The small turn is drawn much too large.",
      points: { O: [0, 0], X: [3, 0], A: [3, 2.6], X2: [2.934, 0.624], A2: [2.394, 3.167] },
      parts: [
        { line: "O X", tone: "blue", weight: "thick", label: "x", side: "below", name: "x" }, { line: "X A", tone: "gold", weight: "thick", name: "y" }, { text: "y", at: [3.24, 1.5], tone: "gold", name: "y" }, { line: "O X2", tone: "blue", dash: true, name: "x turned" }, { line: "X2 A2", tone: "gold", dash: true, name: "y turned" }, { dot: "O", size: 1.8, label: "pivot", side: "left" },
        { arrow: "X X2", tone: "purple", label: "x × angle", side: "right", name: "up" }, { arrow: [[2.934, 3.224], "A2"], tone: "purple", label: "y × angle", side: "left", name: "left" }, { dot: "A", size: 1.5, name: "point" }, { arrow: ["A", [4.4, 2.6]], tone: "orange", label: "P", side: "right" }, { arrow: ["A", [3, 4.4]], tone: "orange", label: "Q", side: "above" },
      ],
    }, lines: [
      { do: "A point out to the right moves up, by x × angle", why: "Picture the 3 on a clock face. When you turn the clock counterclockwise, the 3 starts moving straight up, and at a distance x from the center it travels an arc of x times the angle.", point: ["x", "+x turned", "+up"] },
      { do: "A point high up moves left, by y × angle", why: "The 12 on the clock face starts moving to the left instead, and its arc is y times the angle.", point: ["y", "+y turned", "+left"] },
      { do: "Our point does both", why: "You get to our point by going x across and then y up. The object is stiff, so both of those legs turn through the same angle. The first one carries the point up, and the second one carries it to the left.", point: ["up", "left", "x turned", "y turned"] },
      { do: "work = Q × x × angle − P × y × angle", why: "Q points up and the point moves up, so Q does positive work. P points right while the point moves left, so P's work is negative.", ask: "The point moves up and to the left. Which of the two parts of the force does positive work?", point: ["P", "Q", "up", "left"] },
      { do: "torque = x Q − y P", why: "Work is torque × angle, so the torque is whatever multiplies the angle." },
    ], end: "Counterclockwise torques come out positive and clockwise ones negative. All three formulas, r F sin θ, force times lever arm, and x Q − y P, give the same number, so you can use whichever is easiest." },
    { kind: "read", title: "The same picture gives speeds", body: [
      "We get something extra from that picture. In a small turn, the point at (x, y) went up by x × angle and left by y × angle. Divide both by the time it took, and since angle over time is ω, the point is moving up at x ω and to the left at y ω.",
      "Those two directions are at right angles, so Pythagoras gives the total speed: √((x ω)² + (y ω)²), which is ω √(x² + y²). And √(x² + y²) is just the distance r from the pivot. So the speed is r ω, exactly what we got from the arc.",
      "The drawing shows it for the point (3, 4) at ω = 2. It moves up at 6 and left at 8, which makes √(36 + 64) = 10. Its distance from the pivot is 5, and 5 × 2 is 10 as well.",
    ], sketch: { after: 1,
      kind: "free", shows: "A point 3 to the right of the pivot and 4 up, at the distance 5. Its speed has a part of 6 up and a part of 8 to the left. Together they make a speed of 10, at right angles to the line from the pivot", rough: "The speeds are drawn at half the scale of the distances.",
      points: { O: [0, 0], X: [3, 0], A: [3, 4], sum: [-1, 7] },
      parts: [
        { line: "O X", tone: "blue", label: "3", side: "below" }, { line: "X A", tone: "blue", label: "4", side: "right" }, { line: "O A", weight: "thick", label: "5", side: "left", name: "r" }, { dot: "O", size: 1.8, label: "pivot", side: "left" }, { line: [[3, 7], "sum"], dash: true, tone: "quiet" }, { line: [[-1, 4], "sum"], dash: true, tone: "quiet" },
        { arrow: ["A", [3, 7]], tone: "purple", label: "6 up", side: "right" }, { arrow: ["A", [-1, 4]], tone: "purple", label: "8 left", side: "below" }, { arrow: "A sum", tone: "orange", weight: "thick", label: "10", side: "above" }, { angle: "O A sum" },
      ],
    } },
    { kind: "work", title: "Work one through", body: [
      "Let's find one torque in all three ways. A flat board is pinned at the origin, and you push straight up on it with 10 N at the point 3 m across and 4 m up.",
    ], sketch: {
      kind: "free", shows: "A board pinned at one point. The push acts 3 m to the right of the pin and 4 m up, and it points straight up. It is split into a part along the line from the pin and a part at right angles to it",
      points: { pin: [0, 0], X: [3, 0], A: [3, 4], up: [3, 6.5], side: [1.8, 4.9], on: [4.2, 5.6] },
      parts: [
        { line: [[-0.7, -0.7], [4.9, -0.7], [4.9, 4.6], [-0.7, 4.6]], closed: true, fill: true, tone: "quiet", weight: "none", name: "board" }, { line: "pin X", tone: "blue", weight: "thick", label: "3 m", side: "below", name: "x" }, { line: "X A", tone: "blue", label: "4 m", side: "right", name: "y" }, { line: [[3, -1.3], [3, 7.2]], dash: true, tone: "orange", name: "line" }, { line: "pin A", tone: "gold", weight: "thick", label: "5 m", side: "left", name: "r" },
        { line: "side up", dash: true, tone: "quiet", name: "parts" }, { line: "on up", dash: true, tone: "quiet", name: "parts" }, { arrow: "A on", tone: "quiet", label: "8 N", side: "right", name: "parts" }, { arrow: "A side", tone: "purple", weight: "thick", label: "6 N", side: "left", name: "sideways" }, { angle: "pin A side", name: "parts" }, { arrow: "A up", tone: "orange", weight: "thick", label: "10 N", side: "right", name: "push" }, { dot: "pin", size: 1.8, label: "pin", side: "left" },
      ],
    }, lines: [
      { do: "P = 0 and Q = 10", why: "We'll start with the grid because it's quickest. The whole force points up, so it has no part across.", point: ["push"] },
      { do: "x Q − y P = 3 × 10 − 4 × 0 = 30 N·m", why: "The push is at x = 3 and y = 4, and that's all we need.", point: ["push", "x", "y"] },
      { do: "Lever arm: 3 m, and 10 × 3 = 30", why: "The force points straight up, so its line is vertical, and it passes 3 m to the right of the pin. Notice that how high up you push doesn't matter.", ask: "Extend the arrow of the force into a long line. How close does it pass to the pin?", point: ["+line", "x", "push"] },
      { do: "r = √(3² + 4²) = √25 = 5 m", why: "For the third way we need the sideways part of the force and the full distance from the pin. Pythagoras gives us the distance.", point: ["+r", "x", "y"] },
      { do: "Sideways part: 3/5 of 10 N = 6 N", why: "Now we need the sine of the angle between the push and the line from the pin. In the triangle in the drawing, that angle is at the top, where you push. The side opposite it is the 3 and the longest side is the 5, so the sine is 3/5. The other part of the push, 4/5 of it, points straight away from the pin and doesn't turn anything.", point: ["+sideways", "+parts", "push", "r"] },
      { do: "5 × 6 = 30", why: "Distance times the sideways part gives the same torque again.", point: ["r", "sideways"] },
    ], end: "All three ways give 30 N·m, and it's positive because the push turns the board counterclockwise." },
    { kind: "number", question: "Now push at the point 4 m across and 3 m up. The force has a part of 2 N across, to the right, and a part of 6 N up. What is the torque around the pin?", answer: 18, unit: "N·m", hint: "x = 4, y = 3, P = 2 and Q = 6. Use x Q − y P.", why: "4 × 6 − 3 × 2 = 24 − 6 = 18. The upward part turns the board counterclockwise with 24 N·m, and the part to the right works against it with 6." },
    { kind: "read", title: "Standing still", body: [
      "Torque is already useful before anything moves. Think about what it takes for a bridge to stay put. The outside forces on it have to add up to zero, or its center of mass would start to move. The torques have to add up to zero too, or it would start to turn.",
      "You need both conditions, because one doesn't guarantee the other. Push up on the left side of a steering wheel and pull down on the right side equally hard. The forces cancel, so the wheel doesn't go anywhere, but both of them turn it clockwise.",
      "Two conditions also mean we can solve for two unknowns, and that's how engineers work out how much load each support of a bridge carries. We'll do it for a plank.",
    ], sketch: { after: 2,
      kind: "free", shows: "A steering wheel. An arrow at its left edge points up, and an equal arrow at its right edge points down. Both turn it clockwise",
      parts: [
        { circle: [0, 0], r: 1.6, weight: "thick", tone: "blue" }, { circle: [0, 0], r: 0.35, fill: true, tone: "blue" }, { line: [[-1.6, 0], [-0.35, 0]], tone: "blue" }, { line: [[0.35, 0], [1.6, 0]], tone: "blue" }, { line: [[0, -0.35], [0, -1.6]], tone: "blue" },
        { arrow: [[-1.6, 0], [-1.6, 1.6]], tone: "orange", weight: "thick", label: "up", side: "left" }, { arrow: [[1.6, 0], [1.6, -1.6]], tone: "orange", weight: "thick", label: "down", side: "right" }, { arc: [0, 0], r: 0.95, from: 140, to: 40, tip: true, tone: "gold", weight: "normal", label: "turns", side: "below" },
      ],
    } },
    { kind: "work", title: "The load on two supports", body: [
      "A plank 6 m long rests on a support at each end, and it's light enough that we can ignore its own weight. Someone who weighs 300 N stands 2 m from the left end. How hard does each support push up?",
    ], sketch: {
      kind: "free", shows: "A plank on two supports, 6 meters apart. A person stands 2 meters from the left end, with the weight as an arrow down. Two arrows up show the pushes of the supports: the one on the left is twice as long",
      parts: [
        { line: [[0, 0], [6, 0]], weight: "thick", tone: "blue", name: "plank" }, { line: [[0, -0.08], [-0.3, -0.6], [0.3, -0.6]], closed: true, fill: true, tone: "quiet", weight: "thin", name: "supports" }, { line: [[6, -0.08], [5.7, -0.6], [6.3, -0.6]], closed: true, fill: true, tone: "quiet", weight: "thin", name: "supports" }, { thing: "person", at: [2, 0.05], size: 0.9, tone: "green", name: "person" },
        { arrow: [[2, 0], [2, -1.5]], tone: "orange", label: "300 N", side: "right", name: "weight" }, { span: [[0, -1.85], [2, -1.85]], label: "2 m", side: "below", name: "near" }, { span: [[0, -2.6], [6, -2.6]], label: "6 m", side: "below", name: "far" }, { dot: [0, 0], tone: "ink", size: 1.7, name: "left end" },
        { arrow: [[6, 0.05], [6, 0.55]], tone: "purple", name: "right push" }, { text: "100 N", at: [6, 0.85], tone: "purple", name: "100 N" }, { arrow: [[0, 0.05], [0, 1.05]], tone: "purple", name: "left push" }, { text: "200 N", at: [0, 1.35], tone: "purple", name: "left push" },
      ],
    }, lines: [
      { do: "Measure the torques around the left end", why: "Nothing is turning, so we're free to choose any point we like. This one is clever because the left support pushes right through it. That force has no lever arm here, so it drops out before we even know how big it is.", ask: "There are two unknown pushes. Around which point does one of them make no torque?", point: ["+left end", "supports"] },
      { do: "The person: 300 × 2 = 600 N·m, clockwise", why: "The person's weight pulls down, 2 m to the right of our point. If nothing else acted, the plank would swing down clockwise.", point: ["person", "weight", "near", "left end"] },
      { do: "The right support: its push × 6, counterclockwise", why: "This support pushes up, 6 m from our point, so it tries to turn the plank the other way.", point: ["+right push", "far", "left end"] },
      { do: "push × 6 = 600, so the push is 100 N", why: "The plank isn't turning, so the two torques have to cancel.", point: ["right push", "+100 N", "weight"] },
      { do: "Left support: 300 − 100 = 200 N", why: "Now we use the other condition. The forces have to cancel as well, so the left support holds up whatever the right one doesn't.", point: ["+left push", "right push", "100 N", "weight"] },
    ], end: "The closer support carries more, as you'd expect. The person is a third of the way along the plank, and the far support carries a third of the weight." },
    { kind: "read", title: "Why any point will do", body: [
      "I said we were free to choose any point, and you should be a little suspicious of that. The plank isn't really turning around its left end, or around anything else.",
      "Suppose the torques add up to zero around one point, and now you measure from a new point one meter farther along the plank. Every force on the plank is now one meter closer or farther away, so each torque changes by one meter times that force. Add up all those changes and you get one meter times the total force. But the total force is zero, so the total torque doesn't change at all.",
      "If the forces are slanted, the same thing works with the part of each force that's at right angles to the shift. So when the forces add up to zero, you really can use any point, and the smart choice is a point that one of the unknown forces passes through.",
    ] },
    { kind: "work", title: "Going deeper: the plank from another point", body: [
      "Let's check that on our plank, using a point 1 m from the left end. Upward forces count as positive: 200 N at the left end, −300 N at 2 m, and 100 N at 6 m.",
    ], sketch: {
      kind: "free", shows: "The plank with its three forces: 200 N up at the left end, 300 N down at 2 meters, 100 N up at 6 meters. The new measuring point lies at 1 meter. From there the forces are 1 meter to the left, and 1 and 5 meters to the right",
      parts: [
        { line: [[0, 0], [6, 0]], weight: "thick", tone: "blue", name: "plank" }, { arrow: [[0, 0], [0, 1.2]], tone: "purple", label: "200 N", side: "above", name: "forces" }, { arrow: [[2, 0], [2, -1.8]], tone: "orange", label: "300 N", side: "right", name: "forces" }, { arrow: [[6, 0], [6, 0.6]], tone: "purple", label: "100 N", side: "above", name: "forces" }, { dot: [0, 0], size: 1.8, name: "old" },
        { dot: [1, 0], size: 1.8, tone: "gold", name: "new" }, { text: "new point", at: [1, -0.42], tone: "gold", name: "new" }, { span: [[0, 0.35], [1, 0.35]], label: "1 m", side: "above", name: "new" }, { span: [[1, 0.35], [2, 0.35]], label: "1 m", side: "above", name: "new" }, { span: [[1, -2.1], [6, -2.1]], label: "5 m", side: "below", name: "new" },
      ],
    }, lines: [
      { do: "Around the left end: 200 × 0 − 300 × 2 + 100 × 6 = 0", why: "For each force we multiply its distance to the right by its strength. This is the sum we used before.", point: ["old", "forces"] },
      { do: "Around a point 1 m to the right: 200 × (−1) − 300 × 1 + 100 × 5 = 0", why: "The left end is now 1 m to the left of our point, so its distance is −1. The other two forces are 1 m closer than before. That gives −200 − 300 + 500, which is zero again.", ask: "Move your point 1 m to the right. How far away are the three forces now?", point: ["+new", "forces"] },
      { do: "The changes: −200, +300 and −100", why: "It's no accident, and you can see why by comparing the two lines one force at a time. Each distance went down by 1 m, so each torque went down by 1 m times its force." },
      { do: "−(200 − 300 + 100) = 0", why: "Add up the changes and the total force appears in the parentheses. It's zero, because the plank isn't going anywhere." },
    ], end: "If we'd moved the point 2 m, every change would be twice as big, and they'd still add up to zero. So it works for any point." },
    { kind: "number", question: "A light plank 4 m long rests on a support at each end. A person who weighs 600 N stands 1 m from the left end. How much does the right support carry? Forget the plank's own weight.", answer: 150, unit: "N", hint: "Measure torques around the left end. The person makes a clockwise torque of 600 × 1, and the right support makes a counterclockwise one of its force × 4.", why: "600 ÷ 4 = 150 N, which leaves 450 N for the left support. By measuring around the left end, we never needed to know that force." },
    { kind: "read", title: "Angular momentum", body: [
      "When torques don't cancel, something has to change. A force changes momentum, so we'd expect a torque to change some turning version of momentum. How do we find it? We got torque by multiplying the sideways part of a force by its distance from the center, so let's do the same to momentum.",
      "The result is called angular momentum, written L. It's mass times sideways speed times distance from the center, where sideways again means at right angles to the line from the center. A 2 kg ball going around at 3 m/s on a string 0.5 m long has L = 2 × 3 × 0.5 = 3 kg·m²/s.",
      "Everything we learned about torque carries over. You can also get L by multiplying the whole momentum by its lever arm, the shortest distance from the center to the line of motion. And on the grid, a mass with speed u across and v up has momentum m u across and m v up. Put those in place of P and Q in x Q − y P, and you get",
      "L = m (x v − y u)",
    ], sketch: { after: 3,
      kind: "free", shows: "The grid again. A mass is reached from the center by a leg x to the right and a leg y up. Its speed has a part u to the right and a part v up",
      points: { O: [0, 0], X: [3, 0], A: [3, 2.2] },
      parts: [
        { line: "O X", tone: "blue", weight: "thick", label: "x", side: "below" }, { line: "X A", tone: "gold", weight: "thick", name: "y" }, { text: "y", at: [3.24, 1.1], tone: "gold", name: "y" }, { dot: "O", size: 1.8, label: "center", side: "left" },
        { thing: "ball", at: "A", size: 0.5, tone: "green", name: "mass" }, { text: "m", at: [2.5, 2.3], name: "mass" }, { arrow: ["A", [4.5, 2.2]], tone: "purple", label: "u", side: "right" }, { arrow: ["A", [3, 3.9]], tone: "purple", label: "v", side: "above" },
      ],
    } },
    { kind: "work", title: "How fast does L change?", body: [
      "So far, all we've done is give something a name. Now we have to find out whether torque really does change L the way force changes momentum. We'll let the mass move and get pushed around, and see how fast L = m (x v − y u) changes.",
      "The formula contains products like x v, where both numbers change at once, so we need to know how a product changes. We can draw the product as the area of a rectangle, as we did in the lesson on motion, with x as the width and v as the height.",
    ], sketch: { after: 2,
      kind: "free", shows: "A rectangle, 10 wide and 5 high. Along its right side lies a thin strip, 0.1 wide. Another lies on top, 0.2 high. Where the two meet there is a tiny corner", rough: "The strips are drawn much too wide.",
      parts: [
        { line: [[0, 0], [10, 0], [10, 5], [0, 5]], closed: true, fill: true, tone: "quiet", label: "50", name: "old" }, { text: "x = 10", at: [5, -0.7], name: "old" }, { text: "v = 5", at: [-1.45, 2.5], name: "old" },
        { line: [[10, 0], [11.4, 0], [11.4, 5], [10, 5]], closed: true, fill: true, tone: "blue", name: "side" }, { line: [[0, 5], [10, 5], [10, 6.1], [0, 6.1]], closed: true, fill: true, tone: "gold", name: "top" }, { line: [[10, 5], [11.4, 5], [11.4, 6.1], [10, 6.1]], closed: true, fill: true, tone: "purple", name: "corner" },
        { text: "0.1", at: [10.7, -0.7], tone: "blue", name: "side" }, { text: "0.2", at: [-0.85, 5.55], tone: "gold", name: "top" }, { text: "0.1 × 5", at: [13.4, 2.5], tone: "blue", name: "parts" }, { text: "10 × 0.2", at: [5, 5.55], tone: "gold", name: "parts" }, { text: "corner", at: [13.3, 5.55], tone: "purple", name: "parts" },
      ],
    }, lines: [
      { do: "10 × 5 = 50 and 10.1 × 5.2 = 52.52", why: "Let x grow a little, from 10 to 10.1, and let v grow from 5 to 5.2. The product goes up by 2.52, and we want to know where that comes from.", point: ["old", "side", "top", "corner"] },
      { do: "0.1 × 5 + 10 × 0.2 = 0.5 + 2 = 2.5", why: "Almost all of it is in the two strips: the change of x times v, and x times the change of v. The missing 0.02 is the little corner, one tiny change times another. If you make the changes a hundred times smaller, the strips shrink a hundred times but the corner shrinks ten thousand times, so for a rate of change we can drop it.", point: ["side", "top", "corner", "+parts"] },
      { do: "x v changes at the rate u v + x ay", why: "So a product changes for two reasons, one for each strip. Here x changes at the rate u, the speed across, and v changes at the rate ay, the upward acceleration.", point: ["side", "top"] },
      { do: "y u changes at the rate v u + y ax", why: "The other product works the same way. This time y changes at the rate v, and u changes at the rate ax, the acceleration across." },
      { do: "x v − y u changes at the rate x ay − y ax", why: "Now we subtract, and u v cancels v u. The motion by itself doesn't change L. Only the accelerations do.", ask: "Subtract the second rate from the first. What happens to u v and v u?" },
      { do: "L changes at the rate x (m ay) − y (m ax)", why: "L has the mass in front, so we multiply by m." },
      { do: "L changes at the rate x Q − y P", why: "Mass times acceleration is force, so m ay is Q, the upward force, and m ax is P, the force across. And we've seen x Q − y P before. It's the torque." },
    ], end: "So this is the law of turning: torque is the rate at which angular momentum changes. If there's no torque, L stays the same. You have to measure both around the same point, but any point that stays at rest will do." },
    { kind: "ask", question: "A car drives past you along a straight road at a steady speed. Measured around the spot where you stand, does it have angular momentum?", answer: 1, options: [
      { text: "No, because it isn't going in a circle", why: "It's natural to think of circles, but nothing in the definition asks for one. All you need is momentum and a line of motion that misses your point." },
      { text: "Yes, and it stays the same the whole way", why: "Right. L is the momentum times the shortest distance from you to the road, and neither of those changes. For a 1,000 kg car at 20 m/s on a road 5 m away, it's 1,000 × 20 × 5 = 100,000 kg·m²/s all the way. That's what the law says, too, since there's no torque on the car." },
      { text: "Yes, and it is greatest when the car is closest", why: "When the car is closest, all of its speed is sideways, but its distance is smallest. Farther away the distance is larger and less of the speed is sideways, and the two effects cancel exactly." },
    ] },
    { kind: "read", title: "Why comets hurry past the Sun", body: [
      "Now we can put the law to work. Think of a planet or a comet going around the Sun, and measure everything from the Sun. The pull of gravity points straight at the Sun, so its line passes right through our point and the lever arm is zero. Gravity can pull as hard as it likes and it still makes no torque, so the angular momentum never changes.",
      "Angular momentum is mass times sideways speed times distance, and the mass doesn't change either. That means sideways speed times distance has to stay the same all the way around the orbit. At half the distance, the sideways speed has to be twice as great, which is why a comet that swings in close to the Sun goes by so fast.",
    ], sketch: { after: 1,
      kind: "free", shows: "The Sun and a planet. The pull on the planet points straight at the Sun, and its line goes through the Sun. The speed of the planet slants inward, and its sideways part is at right angles to the line from the Sun",
      points: { Sun: [0, 0], P: [3.4, 2.2], pull: [2.057, 1.331], v: [1.39, 3.282], side: [2.313, 3.879], past: [-0.85, -0.55] },
      parts: [
        { line: "P past", dash: true, tone: "purple" }, { thing: "sun", at: "Sun", size: 1, label: "Sun", side: "below" }, { line: "side v", dash: true, tone: "quiet" }, { arrow: "P side", tone: "gold", weight: "thick", label: "sideways", side: "right" }, { arrow: "P v", tone: "blue", label: "speed", side: "left" }, { arrow: "P pull", tone: "purple", weight: "thick", label: "pull", side: "below" }, { angle: "Sun P side" }, { thing: "planet", at: "P", size: 0.62, label: "planet", side: "right" },
      ],
    } },
    { kind: "work", title: "Where equal areas come from", body: [
      "Kepler had found this same fact long before Newton, by working through Tycho Brahe's records of the planet Mars, but he put it differently. He said that a line from the Sun to a planet sweeps out equal areas in equal times. In the lesson on gravity it took a lot of triangles to connect that with a pull toward the Sun. With angular momentum we only need one.",
    ], sketch: {
      kind: "free", shows: "A triangle with its corners at the Sun, at the planet now, and at the planet one second later. Its long side is the distance, and its height is how far the planet gets to the side", rough: "The triangle is drawn much too wide.",
      points: { Sun: [0, 0], now: [6, 0], later: [5.2, 1.9], foot: [5.2, 0] },
      parts: [
        { line: "Sun now later", closed: true, fill: true, tone: "gold", weight: "thin", name: "triangle" }, { line: "Sun now", tone: "blue", weight: "thick", label: "distance", side: "below", name: "distance" }, { line: "later foot", tone: "purple", weight: "thick", name: "height" }, { text: "sideways", at: [4.12, 0.62], tone: "purple", name: "height" }, { angle: "later foot Sun", name: "height" }, { arrow: "now later", tone: "orange", name: "planet" },
        { thing: "sun", at: "Sun", size: 0.8, label: "Sun", side: "below", name: "triangle" }, { dot: "now", size: 1.8, tone: "orange", label: "now", side: "right", name: "planet" }, { dot: "later", size: 1.8, tone: "orange", label: "1 s later", side: "above", name: "planet" },
      ],
    }, lines: [
      { do: "In one second the line sweeps out a thin triangle", why: "Its corners are the Sun, the planet now, and the planet one second later. In such a short time the orbit is practically a straight line.", point: ["triangle", "planet"] },
      { do: "area = ½ × distance × sideways speed", why: "The area of a triangle is half its base times its height. The base is the distance to the Sun, and the height is how far the planet moves sideways in one second, which is its sideways speed.", point: ["distance", "+height", "triangle"] },
      { do: "distance × sideways speed = L/m", why: "That product looks familiar. It's the angular momentum without the mass.", point: ["distance", "height"] },
      { do: "area each second = L/(2 m)", why: "Put that into the area, and the ½ becomes the 2 on the bottom.", ask: "Now put the two lines together. What is the area, written with L?", point: ["triangle"] },
    ], end: "So Kepler's equal areas are just constant angular momentum. We never used how strong the pull is or how it weakens with distance, so any force that always points at the center would give the same rule." },
    { kind: "try", title: "Watch it speed up", body: ["This planet starts at 1 AU, which is the Earth's distance from the Sun, but it's moving at only 20 km/s. That's too slow for a circle, so it falls inward. Multiply distance by speed at the farthest point and again at the closest point."], demo: { module: "orbit", params: { speed: 20, distance: 1, starMass: 1 }, sliders: ["speed"] },
      saw: "At the far end you get 1 × 20 = 20. At the near end the planet is about 0.29 AU from the Sun and moving at about 69 km/s, and 0.29 × 69 is 20 again. In between, part of the speed points toward or away from the Sun, and that part doesn't count, so if you multiply by the full speed there you'll get more than 20." },
    { kind: "number", question: "A comet passes the Sun at 1 AU, moving at 40 km/s. At the far end of its orbit it is 8 AU away. How fast does it move there?", answer: 5, unit: "km/s", hint: "1 AU is as close as this comet gets. There and at the far end it moves entirely sideways, so distance times speed is the same at both.", why: "1 × 40 = 8 × 5, so it's down to 5 km/s. Because it moves so slowly out there, a comet spends most of its life far from the Sun." },
    { kind: "read", title: "Why inside pushes cannot make you spin", body: [
      "So far we've followed a single mass. For something made of many pieces, we add up all their angular momenta, and the pieces pull on each other in complicated ways. It would be a nightmare to keep track of all those torques, but we don't have to.",
      "The two forces in a pair are equal and opposite, and they normally act along the line that joins the two pieces. So they have the same lever arm, and their torques cancel. In the drawing, two pieces pull on each other with 5 N along a line that passes 2 m from your point. One pull makes 10 N·m clockwise, the other makes 10 N·m counterclockwise, and together they do nothing.",
      "So only torques from outside can change the total angular momentum. If there aren't any, it stays the same, whatever goes on inside. That's called conservation of angular momentum, and it holds for a wheel, a cloud of gas or a dancer.",
      "I should mention one catch. Moving charges can push on each other with magnetic forces that don't match up this neatly. The law still survives, but only if you also count the angular momentum in the electric and magnetic fields.",
    ], sketch: { after: 2,
      kind: "free", shows: "Two pieces that pull on each other with equal arrows along one line. From your point a line 2 m long runs at right angles to it",
      points: { you: [0, 0], foot: [0, 2], a: [1.3, 2], b: [5.2, 2] },
      parts: [
        { line: [[-0.9, 2], [6.2, 2]], dash: true, tone: "quiet" }, { line: "you foot", tone: "gold", weight: "thick", label: "2 m", side: "right" }, { angle: "you foot a" }, { dot: "you", size: 1.8, label: "your point", side: "right" }, { thing: "ball", at: "a", size: 0.7, tone: "blue" }, { thing: "ball", at: "b", size: 0.7, tone: "green" },
        { arrow: ["a", [2.9, 2]], tone: "orange", label: "5 N", side: "above" }, { arrow: ["b", [3.6, 2]], tone: "purple", label: "5 N", side: "above" },
      ],
    } },
    { kind: "read", title: "Harder and easier to turn", body: [
      "We still need a turning version of mass, something that tells us how hard an object is to turn. Hold a long pole by the middle and twist it back and forth. Now tie two sandbags to it, one on each side, right next to your hands. It's a little harder to twist, but not much. Then slide the same sandbags out to the ends, and you'll have a hard time getting the pole to move at all.",
      "The mass didn't change when you moved the bags, so mass alone can't be what matters. It also matters where the mass is. Angular momentum will tell us exactly how much.",
    ], sketch: { after: 1,
      kind: "pair", stacked: true, names: ["Close to your hands", "At the ends"],
      left: { kind: "free", shows: "A pole held in the middle, with a sandbag on each side close to the hands", parts: [
        { line: [[-3, 0], [3, 0]], weight: "thick", tone: "blue" }, { thing: "ball", at: [-0.75, 0], size: 0.6, name: "bags" }, { thing: "ball", at: [0.75, 0], size: 0.6, name: "bags" }, { dot: [0, 0], size: 2, label: "hands", side: "below" }, { arc: [0, 0], r: 2.6, from: -11, to: 11, tip: true, tone: "purple", weight: "normal" }, { arc: [0, 0], r: 2.6, from: 169, to: 191, tip: true, tone: "purple", weight: "normal" },
      ] },
      right: { kind: "free", shows: "The same pole with the same sandbags, now out at its ends", parts: [
        { line: [[-3, 0], [3, 0]], weight: "thick", tone: "blue" }, { thing: "ball", at: [-2.7, 0], size: 0.6, name: "bags" }, { thing: "ball", at: [2.7, 0], size: 0.6, name: "bags" }, { dot: [0, 0], size: 2, label: "hands", side: "below" }, { arc: [0, 0], r: 2, from: -11, to: 11, tip: true, tone: "purple", weight: "normal" }, { arc: [0, 0], r: 2, from: 169, to: 191, tip: true, tone: "purple", weight: "normal" },
      ] },
    } },
    { kind: "work", title: "Where the square comes from", body: [
      "A stiff object turns at ω. It's made of pieces with masses m₁, m₂ and so on, at distances r₁, r₂ and so on from the axle. We'll find the angular momentum of one piece and then add them all up. In the drawing you're looking at the axle from its end.",
    ], sketch: {
      kind: "free", shows: "A stiff thing that turns counterclockwise around an axle, seen from the end of the axle. One piece lies at the distance r₁. Another lies twice as far out and has a speed arrow twice as long. Both arrows are at right angles to the lines from the axle",
      points: { O: [0, 0], a: [1.2, 0], b: [-1.2, 2.0785], a2: [1.2, 0.84], b2: [-2.6549, 1.2385] },
      parts: [
        { line: [[1.9, -0.6], [1.7, 0.9], [0.3, 2], [-1.1, 2.7], [-1.9, 2.1], [-1.4, 0.6], [-0.9, -0.7], [0.6, -1.1]], closed: true, smooth: true, fill: true, tone: "quiet", weight: "thin", name: "body" }, { line: "O a", tone: "blue", label: "r₁", side: "below", name: "first" }, { line: "O b", tone: "gold", label: "r₂", side: "right", name: "second" }, { dot: "O", size: 1.8, label: "axle", side: "below", name: "body" },
        { dot: "a", tone: "blue", size: 2.2, name: "first" }, { text: "m₁", at: [1.55, -0.3], tone: "blue", name: "first" }, { dot: "b", tone: "gold", size: 2.2, name: "second" }, { text: "m₂", at: [-1.0, 2.5], tone: "gold", name: "second" }, { arrow: "a a2", tone: "orange", weight: "thick", label: "r₁ ω", side: "left", name: "speed" }, { arrow: "b b2", tone: "orange", weight: "thick", label: "r₂ ω", side: "left", name: "second speed" },
      ],
    }, lines: [
      { do: "One piece: speed r ω, all of it sideways", why: "The piece goes around in a circle, so its motion is always at right angles to the line from the axle.", point: ["first", "+speed"] },
      { do: "Its angular momentum: m × r ω × r = m r² ω", why: "The distance comes in twice, for two different reasons. A piece farther out moves faster, and it also has a longer lever arm.", ask: "Angular momentum is mass times sideways speed times distance. How often does r come in?", point: ["first", "speed"] },
      { do: "m (x v − y u) = m ω (x² + y²) = m r² ω", why: "The grid formula agrees. On the wheel we found v = x ω upward and u = −y ω, with a minus because the point moves left. The two minus signs make a plus, and x² + y² is r²." },
      { do: "L = m₁ r₁² ω + m₂ r₂² ω + …", why: "Now we add up all the pieces.", point: ["first", "speed", "second", "+second speed"] },
      { do: "L = I ω, where I = m₁ r₁² + m₂ r₂² + …", why: "Every piece has the same ω, so we can pull it out of the sum. What's left depends only on the masses and where they are. It's called the moment of inertia, I." },
      { do: "At 0.5 m: I = 2 × 1 × 0.5² = 0.5. At 1 m: I = 2 × 1 × 1² = 2", why: "Here are the sandbags, 1 kg each, leaving out the pole itself. Moving them twice as far out makes I four times as large, and that's what your hands were feeling. The unit is kg·m².", ask: "Try the sandbags. How much larger is I if they sit twice as far out?" },
    ], end: "I plays the part of mass, but there's an important difference. You can't easily change your mass, but you can change your moment of inertia just by moving an arm." },
    { kind: "read", title: "Every law has a twin", body: [
      "Now the list is complete. Distance becomes the angle θ, speed becomes ω, and acceleration becomes α. Force becomes torque, mass becomes I, and momentum m v becomes I ω. Swap the words, and the laws you know for motion along a line turn into laws for turning.",
      "F = m a becomes torque = I α, as long as I doesn't change.",
      "The energy of motion, ½ m v², becomes ½ I ω².",
      "And power, the work done each second, goes from force × speed to torque × ω.",
      "It's such a neat list that it's tempting just to believe it. But a pattern isn't a proof, so let's get each of these three from what we already know.",
    ] },
    { kind: "work", title: "Check the twins", body: [
      "We'll go through the three laws one at a time and then test them on a single wheel.",
    ], lines: [
      { do: "torque = I α", why: "Torque is the rate at which L changes, and L is I ω. For a stiff object I is constant, so only ω changes, and the rate at which ω changes is α." },
      { do: "One piece: ½ m (r ω)² = ½ m r² ω²", why: "For the energy, we start with a single piece, moving at speed r ω." },
      { do: "All of them together: ½ I ω²", why: "When we add up the pieces, ½ and ω² are the same for all of them. What's left is the sum of all the m r², and that's I." },
      { do: "power = torque × angle/time = torque × ω", why: "Work is torque × angle, and power is work divided by time." },
      { do: "I = 5, torque 10: α = 10/5 = 2, and ω = 6 after 3 seconds", why: "Now the test. A wheel starts from rest and gains 2 radians per second every second, so after 3 seconds it's turning at 6." },
      { do: "½ × 5 × 6² = 90 J", why: "This is the energy the wheel has at that moment." },
      { do: "torque × angle = 10 × 9 = 90 J", why: "And this is the work we put in. The turning speed grew evenly from 0 to 6, so it averaged 3, and in 3 seconds the wheel turned through 9 radians.", ask: "How far has the wheel turned in these 3 seconds? Its turning speed grew evenly from 0 to 6." },
    ], end: "The work we did is exactly the energy the wheel has now, so the turning laws agree with each other." },
    { kind: "number", question: "A grindstone has a moment of inertia of 2 kg·m² and is at rest. You twist it with a steady torque of 6 N·m. How fast does it turn after 4 seconds?", answer: 12, unit: "radians per second", hint: "Torque = I α gives you α. Then ω = α × time.", why: "α = 6 ÷ 2 = 3, so it gains 3 radians per second every second. After 4 seconds ω is 12, which is almost two turns a second." },
    { kind: "try", title: "The spinning skater", body: ["Now for the skater. She's spinning with a weight in each hand, on ice so smooth that there's no torque on her from outside. Pull her arms in and watch what happens."], demo: { widget: "skater" },
      saw: "She speeds up a lot, even though nobody pushed her. With no outside torque, her angular momentum I ω has to stay the same. Pulling the weights in makes I smaller, so ω has to get bigger. She goes from half a turn a second to about one and a half." },
    { kind: "work", title: "The skater in numbers", body: [
      "Can we predict that speed? The skater's body has a moment of inertia of 1.5 kg·m², and she holds a 3 kg weight in each hand. She starts out making half a turn a second with the weights 0.8 m from her axis, and then pulls them in to 0.2 m.",
    ], lines: [
      { do: "Arms out: I = 1.5 + 2 × 3 × 0.8² = 5.34", why: "We add up the body and the two weights. With her arms out, the weights contribute more than her whole body does." },
      { do: "Arms in: I = 1.5 + 2 × 3 × 0.2² = 1.74", why: "The weights are at a quarter of the distance now, so they count for only a sixteenth as much, and nearly all that's left is her body." },
      { do: "1.74/5.34 = 0.326, about a third", why: "So her moment of inertia has dropped to about a third of what it was." },
      { do: "5.34 × 0.5 = 1.74 × new spin", why: "Angular momentum is the same before and after. We can leave the spin in turns per second here, because the 2π would appear on both sides and cancel." },
      { do: "new spin = 2.67/1.74 = 1.53 turns a second", why: "With a third of the moment of inertia, she needs three times the spin to keep the same angular momentum.", ask: "I has dropped to about a third. What must the spin do?" },
    ], end: "That's the one and a half turns a second you just saw." },
    { kind: "number", question: "A skater spins once a second. Pulling in cuts the moment of inertia to one third. How many turns a second now?", answer: 3, unit: "turns a second", hint: "Moment of inertia times spin stays the same.", why: "With one third of the moment of inertia, the spin has to be three times as fast to keep the product the same." },
    { kind: "ask", question: "A skater pulls in their arms and spins faster. Does their energy of motion change?", answer: 0, options: [
      { text: "It goes up, and their muscles supplied it", why: "Right. The energy ½ I ω² is the same as ½ L ω. L stays fixed while ω goes up, so the energy goes up right along with it. The skater has to pull hard to bring the weights in, and that's where the energy comes from. You can feel it yourself on a swivel chair." },
      { text: "It stays the same, because energy is conserved", why: "Total energy is conserved, but this isn't all of it. The arms do work, which turns chemical energy from food into energy of motion." },
      { text: "It goes down, because I in ½ I ω² gets smaller", why: "I does get smaller, but ω grows by the same factor and it's squared. So the energy goes up, and something had to supply it." },
    ] },
    { kind: "read", title: "How can an inward pull speed you up?", body: [
      "There's a puzzle here. If you put our skater's numbers into ½ I ω², the energy goes from 26 joules to 81, so her arms must have done 55 joules of work. But they pull straight toward the center, and we've said that a pull like that has no torque. How can it speed anything up?",
      "The answer is that it can do work without making a torque. As long as a weight goes around in a circle, the pull is at right angles to the motion and does no work, just like the Earth's pull on a moon in a circular orbit. But while the arms are coming in, the weight isn't moving in a circle. It's spiraling inward, so the pull points slightly forward along the path. That small forward part, the gold arrow, does the work.",
      "That energy doesn't stay in the weights. As they come in, they start to circle faster than her body is turning, and they'd run ahead of it if the arms let them. The arms hold them back, so the weights drag the body along, and everything ends up turning together. By then all 55 joules, plus a little that the weights have lost, have gone into the spin of her own body. A comet falling toward the Sun gains speed for the same reason, except that there gravity does the pulling.",
    ], sketch: { after: 2,
      kind: "pair", names: ["In a circle", "Coming in"],
      left: { kind: "free", shows: "A weight on a circle. The pull points at the center, at right angles to the path", points: { O: [0, 0], W: [2, 0] }, parts: [
        { arrow: [[1.696, -1.060], [1.798, -0.877], [1.879, -0.684], [1.941, -0.484], [1.981, -0.278], [1.999, -0.070], [1.995, 0.140], [1.970, 0.347], [1.923, 0.551], [1.854, 0.749], [1.766, 0.939], [1.658, 1.118], [1.532, 1.286], [1.389, 1.439], [1.231, 1.576], [1.060, 1.696], [0.877, 1.798]], tone: "blue", weight: "thin", label: "path", side: "above" }, { dot: "O", size: 1.6, label: "center", side: "below" }, { arrow: ["W", [0.3, 0]], tone: "orange", label: "pull", side: "below" }, { angle: ["O", "W", [2, 1]] }, { dot: "W", size: 1.9, name: "weight" },
      ] },
      right: { kind: "free", shows: "A weight on a path that winds inward. The pull points at the center, and a small part of it points forward along the path", points: { O: [0, 0], W: [2, 0], part: [1.815, 0.53] }, parts: [
        { arrow: [[2.062, -1.289], [2.107, -1.028], [2.124, -0.773], [2.114, -0.527], [2.080, -0.292], [2.023, -0.071], [1.947, 0.136], [1.853, 0.327], [1.744, 0.500], [1.621, 0.655], [1.488, 0.791], [1.347, 0.909], [1.200, 1.007], [1.049, 1.086], [0.896, 1.147], [0.744, 1.190], [0.593, 1.216], [0.446, 1.225], [0.304, 1.220]], tone: "blue", weight: "thin", label: "path", side: "above" }, { dot: "O", size: 1.6, label: "center", side: "below" }, { line: [[0.3, 0], "part"], dash: true, tone: "quiet" }, { arrow: ["W", [0.3, 0]], tone: "orange", label: "pull", side: "below" }, { arrow: "W part", tone: "gold", weight: "thick", name: "little part" }, { dot: "W", size: 1.9, name: "weight" },
      ] },
    } },
    { kind: "work", title: "Going deeper: where the 26 and the 81 joules come from", body: [
      "I gave you those two energies without showing where they came from. Here they are, from ½ I ω², with I dropping from 5.34 to 1.74 while the spin goes from 0.5 to 1.534 turns a second.",
    ], lines: [
      { do: "ω = 0.5 × 6.28 = 3.14", why: "This time we do need radians per second, because ½ I ω² came from the speed r ω. One turn is 2π radians, about 6.28." },
      { do: "Arms out: ½ × 5.34 × 3.14² = 26 J", why: "This is what she has before she pulls." },
      { do: "ω = 1.534 × 6.28 = 9.63", why: "We convert the faster spin in the same way." },
      { do: "Arms in: ½ × 1.74 × 9.63² = 81 J", why: "I is about three times smaller, but ω is about three times larger and it's squared, so ω wins.", ask: "I got smaller and ω got larger. Which of the two wins?" },
      { do: "81 − 26 = 55 J", why: "The difference is the work her arms did. It's about what you'd do lifting a 5.6 kg bowling ball one meter." },
    ], end: "The energy went up by a factor of about 3.1, and so did the spin. That's what ½ L ω tells us to expect when L is fixed." },
    { kind: "read", title: "What we had to assume", body: [
      "Everything in this lesson came out of Newton's laws, plus one assumption about the forces inside an object: that two pieces push or pull on each other along the line between them. We added up a lot of small pieces and looked for quantities that made the sums simple, and torque and angular momentum are what we found. We never needed a new law of nature.",
      "And yet conservation of angular momentum turns out to reach further than the laws we got it from. Inside atoms Newton's laws fail, but this one still holds. Angular momentum comes only in certain fixed steps there, and even a single electron has some of its own, although picturing it as a tiny spinning ball doesn't work. There's a deeper reason for the law, which is that empty space has no special direction. We'll get to that much later.",
      "We've also kept things simple by letting everything turn around an axis that always points the same way. When the axis itself is free to tip, as it is in a spinning top, the same laws lead to some very surprising motion, and we'll come to that too.",
    ] },
  ],
  recap: [
    "The center of mass moves as if all the mass were there and all the outside forces acted on it. Inside forces can't move it.",
    "A point at distance r from the axle moves at speed r ω.",
    "Torque is force times distance from the pivot, counting only the sideways part of the force: r F sin θ.",
    "Torque is the rate at which angular momentum changes.",
    "With no outside torque, angular momentum stays the same. For a planet, that gives Kepler's rule of equal areas.",
    "For a stiff object L = I ω, torque = I α, and the energy of turning is ½ I ω². If you pull mass inward, I gets smaller and the spin gets faster.",
    "Next we'll find the balancing point of any shape and work out how hard it is to turn. After that, we'll let the axis itself swing around.",
  ],
};
