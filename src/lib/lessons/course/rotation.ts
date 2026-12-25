import type { Lesson } from "../types";

export const LESSON: Lesson = {
  slug: "rotation", title: "Rotation", question: "What is the turning version of force?", minutes: 91,
  description: "Learn center of mass, torque and angular momentum with a comet and a spinning skater: why pulling in your arms makes you spin faster.",
  steps: [
    { kind: "read", title: "The same story, turning", body: [
      "Throw a stick and it tumbles wildly. Yet one point in it, the center of mass, follows the same smooth curve as a thrown ball, as long as the air does not matter. That is the orange dot in the sketch. So we can study the motion in two parts: where the center goes, and how the thing turns around it.",
      "The turning part copies what you already know. Angle plays the role of distance. Turning speed plays the role of speed. All we need is the turning version of force.",
      "Once we have it, the rest follows: turning versions of mass, of momentum and of the energy of motion, and with them the reason why a skater spins faster with the arms pulled in. But first the center.",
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
      "The center of mass is an average place. Each piece of the thing counts by its mass, so a heavy piece draws the average toward itself.",
      "Take a light stick with two lumps on it. A lump of 2 kg sits at the 1 meter mark, and one of 1 kg at the 4 meter mark. Multiply each mass by its place and add: 2 × 1 + 1 × 4 = 6. Then divide by the total mass, 3 kg. The center is at 6/3 = 2 meters, at the orange dot in the sketch. That is nearer to the heavy lump, as it should be.",
      "For any number of pieces, with masses m₁, m₂ and so on at the places x₁, x₂ and so on, the rule is",
      "X = (m₁ x₁ + m₂ x₂ + …)/M",
      "where M is the total mass. It is the same for the other directions, up and to the side. Why just this average is the point that moves so simply, the next step shows.",
    ], sketch: { after: 2,
      kind: "free", shows: "A light stick with a large lump of 2 kg at the 1 meter mark and a small lump of 1 kg at the 4 meter mark. A dot marks the center, at 2 meters",
      parts: [
        { line: [[0.3, 0], [4.7, 0]], weight: "thick", tone: "quiet" }, { thing: "ball", at: [1, 0], size: 0.72, tone: "blue", label: "2 kg", side: "above", name: "heavy" }, { thing: "ball", at: [4, 0], size: 0.57, tone: "gold", label: "1 kg", side: "above", name: "light" },
        { dot: [2, 0], tone: "orange", size: 1.6, label: "center", side: "above" }, { arrow: [[0, -0.75], [4.9, -0.75]], weight: "thin", label: "meters", side: "right" },
        { line: [[0, -0.65], [0, -0.85]], weight: "thin" }, { text: "0", at: [0, -1.08] }, { line: [[1, -0.65], [1, -0.85]], weight: "thin" }, { text: "1", at: [1, -1.08] }, { line: [[2, -0.65], [2, -0.85]], weight: "thin" }, { text: "2", at: [2, -1.08] }, { line: [[3, -0.65], [3, -0.85]], weight: "thin" }, { text: "3", at: [3, -1.08] }, { line: [[4, -0.65], [4, -0.85]], weight: "thin" }, { text: "4", at: [4, -1.08] },
      ],
    } },
    { kind: "work", title: "Why one point moves so simply", body: [
      "Think of the stick as many small pieces with masses m₁, m₂ and so on. Newton's law F = m a holds for each. We add up all those laws and see what is left.",
      "Begin with only two pieces. Call the forces on them from outside F₁ and F₂. That may be their weight. And let f be the force with which the second piece pulls on the first. In the sketch the forces from outside are orange, and those between the pieces are purple.",
    ], sketch: { after: 2,
      kind: "free", shows: "Two pieces, the first on the left and the second on the right. An outside force acts on each. Between them the first is pulled to the right with f, and the second to the left just as hard",
      points: { one: [0, 0], two: [4, 1] },
      parts: [
        { line: "one two", dash: true, tone: "quiet" }, { thing: "ball", at: "one", size: 1, tone: "blue", name: "first" }, { thing: "ball", at: "two", size: 0.8, tone: "gold", name: "second" }, { text: "m₁", at: [-0.85, 0.3], tone: "blue", name: "first" }, { text: "m₂", at: [4.8, 1.2], tone: "gold", name: "second" },
        { arrow: ["one", [0, -1.7]], tone: "orange", label: "F₁", side: "left" }, { arrow: ["two", [4, -0.1]], tone: "orange", label: "F₂", side: "right" }, { arrow: ["one", [1.55, 0.3875]], tone: "purple", label: "f", side: "above" }, { arrow: ["two", [2.45, 0.6125]], tone: "purple", label: "−f", side: "above", name: "back" },
      ],
    }, lines: [
      { do: "First piece: F₁ + f = m₁ a₁", why: "Two forces act on it, the one from outside and the pull of the other piece. Together they make its mass times its acceleration.", point: ["first", "F₁", "f"] },
      { do: "Second piece: F₂ − f = m₂ a₂", why: "By Newton's third law the first piece pulls back on the second just as hard, in the opposite direction. That is the minus sign.", point: ["second", "F₂", "+back"] },
      { do: "F₁ + F₂ = m₁ a₁ + m₂ a₂", why: "The pull between the pieces was there once with plus and once with minus, so in the sum it cancels. Only the forces from outside are left.", ask: "Now add the two lines. What becomes of f?", point: ["F₁", "F₂"] },
      { do: "M X = m₁ x₁ + m₂ x₂", why: "The left side is done. For the right side, take the rule for the center and multiply it by M.", point: ["first", "second"] },
      { do: "M × speed of X = m₁ v₁ + m₂ v₂", why: "The masses never change, only the places do. If x₁ grows by a bit, m₁ x₁ grows by m₁ times that bit. So the rule for places holds for their changes too, and a change of place each second is a speed." },
      { do: "M × acceleration of X = m₁ a₁ + m₂ a₂", why: "The same once more. Now the speeds change, and a change of speed each second is an acceleration." },
      { do: "F₁ + F₂ = M × acceleration of X", why: "Compare this with the third line. The right sides are the same, so the left sides are as well." },
    ], end: "So: total outside force = total mass × acceleration of the center of mass. With a million pieces it goes the same way, because every pull inside has its partner, and each pair cancels." },
    { kind: "read", title: "What the center does not care about", body: [
      "Read the result once more. It is F = m a for one point that holds the whole mass, pushed by all the outside forces together. How the pieces push and pull each other does not come into it.",
      "So it does not matter whether the thing is stiff, floppy or in pieces. For the tumbling stick the outside force is its weight, M g. The center then accelerates with g, just as a thrown ball does. That is why it flies along the same smooth curve.",
      "It also explains why Newton's law works for a ball at all, though a ball is a crowd of jiggling atoms. When we said “the ball is here”, we meant its center.",
    ] },
    { kind: "ask", question: "A firework shell bursts at the top of its flight. Forget the air. What does the center of mass of all the pieces do, until one of them lands?", answer: 2, options: [
      { text: "It stops where the shell burst", why: "The burst pushes the pieces apart, but those pushes come in equal and opposite pairs. They cannot stop the center." },
      { text: "It jumps toward the largest piece", why: "A large piece gets a small speed and a small piece a large one, and the two effects balance." },
      { text: "It goes on along the same curve as before", why: "Right. The burst is all inside forces. Gravity is the only outside force, so the center flies as if nothing had happened." },
    ] },
    { kind: "read", title: "Can you move with nothing to push on?", body: [
      "Float still in empty space with no force from outside. Wave your arms, kick, twist: your center of mass stays exactly where it is. The total outside force is zero, so the acceleration of the center is zero. It was at rest, and so it stays at rest.",
      "You can still move your body, but not all of the mass. To move your body one way, something must go the other way. The next step finds out how far.",
    ] },
    { kind: "work", title: "How far do you drift?", body: [
      "You have a mass of 60 kg and float at rest beside a box of 120 kg. You push the box away. When it is 1 m from the starting point, where are you?",
      "Measure from the center of mass, so that X is zero. At the start you and the box are both there. Let the box go in the plus direction, and call your own place x.",
    ], sketch: {
      kind: "free", shows: "You and a box float in space. The box is 1 meter to the right of the starting point, and you are 2 meters to the left of it",
      parts: [
        { line: [[-2.9, 0], [1.9, 0]], dash: true, tone: "quiet" }, { line: [[0, -0.75], [0, 1.1]], tone: "orange", weight: "thick", name: "center" }, { text: "center of mass", at: [0, 1.4], tone: "orange", name: "center" }, { thing: "crate", at: [1, -0.4], size: 0.8, name: "box" }, { text: "120 kg", at: [1.55, 0.75], name: "box" },
        { thing: "person", at: [-2, -0.62], size: 0.7, name: "you" }, { text: "60 kg", at: [-2, 0.95], name: "you" }, { span: [[0, -0.75], [1, -0.75]], away: -14, label: "1 m", side: "below", name: "box" }, { span: [[-2, -0.75], [0, -0.75]], away: -14, label: "2 m", side: "below", name: "far" },
      ],
    }, lines: [
      { do: "X = (60 × x + 120 × 1)/180 = 0", why: "The rule for the center, with the total mass 180 kg below. It must still be 0, because your push on the box and the box's push on you are both inside.", point: ["center", "box"] },
      { do: "60 × x + 120 × 1 = 0", why: "A fraction is zero only when its top is zero." },
      { do: "x = −2 m", why: "60 times what makes −120? The minus sign says that you are on the other side.", point: ["+you", "+far"] },
      { do: "60 × 2 = 120 × 1", why: "What lies on one side must balance what lies on the other: mass × distance comes out the same on both sides.", ask: "You have half the mass of the box. How does your distance compare with the box's?", point: ["you", "far", "box"] },
    ], end: "A light piece goes far, and a heavy one only a little." },
    { kind: "read", title: "What a rocket does", body: [
      "A rocket lives by the same rule. It throws gas backward and the rest goes forward, while the center of mass of rocket and gas together carries on as before.",
      "Every way of driving through empty space needs this. Even a rocket that shone a powerful light backward would only be throwing out light, since light has momentum too.",
    ] },
    { kind: "number", question: "An 80 kg astronaut, floating still, throws away a 2 kg tool. When the tool is 20 m from the starting point, how far has the astronaut drifted the other way?", answer: 0.5, unit: "m", hint: "The center of mass stays at the starting point, so mass times distance matches on both sides: 2 × 20 = 80 × ?", why: "40 ÷ 80 = 0.5 m. The center of mass of the two has not moved at all." },
    { kind: "read", title: "Measuring a turn", body: [
      "Now the turning. A wheel turns about a fixed axle. It is stiff, which means that its parts always keep the same distances from each other. So every bit of it goes through the same angle in the same time, and one number describes the whole motion: the angle θ (say “theta”), how far the wheel has turned from where it began.",
      "The rate at which θ changes is the turning speed, written ω (say “omega”). If the wheel turns through an angle of 6 in 2 seconds, ω is 6/2 = 3 for each second.",
      "The rate at which ω changes is the turning version of acceleration, written α (say “alpha”). If ω grows from 3 to 5 in 4 seconds, α is 2/4 = 0.5 for each second, gained every second.",
      "Place, speed, acceleration: angle, ω, α. What is missing is the unit in which we count the angle.",
    ] },
    { kind: "read", title: "Why we count in radians", body: [
      "Cut a string just as long as the wheel's radius, the distance from the axle to the rim. Lay it along the rim. The angle that it covers, seen from the axle, is one radian. That is the orange string in the sketch. The blue one is just as long, and two strings cover two radians.",
      "So we measure angles in radians: the length of the arc divided by the radius. An arc of 3 m on a wheel with a radius of 1.5 m is an angle of 2 radians. It is meters divided by meters, so no unit of length is left over.",
      "The way around a whole circle is 2π times the radius. So a full turn is 2π radians, about 6.28. And one radian is 360/6.28, about 57 degrees. From now on ω is in radians per second, and α in radians per second, gained every second.",
      "Why not degrees? Because this choice pays off at once: turned around, it says that an arc is the radius times the angle, r θ, with no other number in it. With degrees, every formula in this lesson would drag along the factor 2π/360.",
    ], sketch: { after: 1,
      kind: "free", shows: "A wheel with its radius r. Two strings, each as long as the radius, lie along the rim one after the other. Each of them covers an angle of one radian, about 57 degrees",
      points: { O: [0, 0], A: [2, 0], B: [1.0806, 1.6829], C: [-0.8323, 1.8186] },
      parts: [
        { circle: "O", r: 2, tone: "quiet" }, { line: "O A", label: "r", side: "below" }, { line: "O B" }, { line: "O C", weight: "thin", tone: "quiet" }, { arc: "O", r: 2, from: 0, to: 57.296, tone: "orange", weight: "thick", label: "string: r" }, { arc: "O", r: 2, from: 57.296, to: 114.592, tone: "blue", weight: "thick", label: "string: r" },
        { angle: "A O B", label: "1 radian", out: 1.1 }, { dot: "O", size: 1.4 }, { dot: "B", size: 1.1 },
      ],
    } },
    { kind: "work", title: "From turning to moving", body: [
      "How fast does one point of the wheel move along? Let the point be at the distance r from the axle.",
    ], sketch: {
      kind: "free", shows: "A wheel from the front, turning against the clock. One point is on the rim and one halfway along the spoke. Both have an arrow square to the spoke, and the one on the rim is twice as long",
      points: { O: [0, 0], rim: [0.3, 0], half: [0.15, 0], rim2: [0.2598, 0.15], half2: [0.1299, 0.075] },
      parts: [
        { circle: "O", r: 0.3, tone: "quiet", name: "wheel" }, { line: "O rim", dash: true, tone: "quiet", label: "r", side: "below", name: "r" }, { line: "O rim2", name: "spoke" }, { angle: "rim O rim2", label: "θ", out: 1.3 }, { arc: "O", r: 0.3, from: 0, to: 30, tone: "blue", weight: "thick", label: "arc", side: "right", name: "arc" }, { arc: "O", r: 0.15, from: 0, to: 30, tone: "blue", name: "arc" }, { dot: "O", size: 1.3, name: "wheel" },
        { arrow: ["rim2", [0.1698, 0.3059]], tone: "orange", weight: "thick", label: "3 m/s", side: "right", name: "speed, rim" }, { arrow: ["half2", [0.0849, 0.1529]], tone: "gold", weight: "thick", label: "1.5 m/s", side: "left", name: "half" }, { dot: "rim2", tone: "orange", size: 1.3, name: "speed, rim" }, { dot: "half2", tone: "gold", size: 1.3, name: "half" },
      ],
    }, lines: [
      { do: "arc = r θ", why: "While the wheel turns through θ, the point moves along a piece of a circle. This is its length, as we just saw.", point: ["θ", "arc", "spoke", "r"] },
      { do: "speed = r θ/t", why: "Speed is the way divided by the time it took." },
      { do: "speed = r ω", why: "And θ/t is the angle turned each second, which is ω.", point: ["+speed"] },
      { do: "r = 0.3 m, ω = 10: speed = 3 m/s", why: "Try it on a bicycle wheel. Halfway along a spoke, at 0.15 m, it is 1.5 m/s. At the axle, where r is 0, nothing moves.", ask: "The rim of a wheel is 0.3 m from the axle, and it turns at 10 radians per second. How fast is the rim? And a point halfway?", point: ["speed", "+half", "spoke"] },
      { do: "speed along the arc grows at the rate r α", why: "The distance r never changes, because the wheel is stiff. So when ω grows by α in a second, r ω grows by r α." },
    ], end: "Far from the axle you go fast, and at the axle you do not move. (The acceleration r α is the part along the path. The part toward the center, v²/r, comes on top of it. You know it from the lesson on vectors. It bends the path, and it is there even when the wheel turns steadily.)" },
    { kind: "number", question: "A merry-go-round turns at ω = 0.5 radians per second. How fast is a horse moving that is 4 m from the center?", answer: 2, unit: "m/s", hint: "Speed is r ω.", why: "4 × 0.5 = 2 m/s. A horse 2 m out would go at half that speed, though both take the same time for a lap." },
    { kind: "read", title: "Torque", body: [
      "Try pushing a door near its hinge. It hardly moves. Push at the handle and it swings easily. The force is the same, as the two arrows in the sketch show. So force alone is not what turns things. What matters is the force times its distance from the pivot, called torque. The pivot is the point around which the thing turns, here the hinge.",
      "Put in numbers. Push with 10 N at 0.8 m from the hinge, and the torque is 10 × 0.8 = 8. At only 0.1 m it is 10 × 0.1 = 1. Newtons are multiplied by meters, so the unit is the newton-meter, N·m. (A joule is a newton times a meter too. But a torque is not yet an energy. That takes some turning, as the next step shows.)",
      "Only the sideways part of the push counts. Push straight toward the hinge as hard as you like and nothing turns.",
    ], sketch: { after: 1,
      kind: "free", shows: "A door seen from above, with its hinge on the left. Two equal pushes stand square to it, one near the hinge and one at the handle",
      points: { hinge: [0, 0], near: [0.1, 0], handle: [0.8, 0] },
      parts: [
        { line: ["hinge", [0.9, 0]], tone: "blue", weight: "thick", name: "door" }, { text: "door from above", at: [0.46, -0.075], tone: "blue", name: "door" }, { dot: "hinge", size: 2, label: "hinge", side: "left" }, { arrow: [[0.1, -0.32], [0.1, -0.02]], tone: "gold", label: "10 N", side: "right", name: "near push" }, { arrow: [[0.8, -0.32], [0.8, -0.02]], tone: "orange", label: "10 N", side: "right", name: "far push" },
        { span: [[0, 0], [0.1, 0]], away: 20, label: "0.1 m", side: "right" }, { span: [[0, 0], [0.8, 0]], away: 56, label: "0.8 m", side: "above" },
      ],
    } },
    { kind: "work", title: "Why force times distance?", body: [
      "Why not force times distance squared, for example? Ask about work, the energy that a push hands over. In straight motion work is force × distance moved. Let us see what stands in its place when a door turns through a small angle.",
    ], sketch: {
      kind: "free", shows: "A door from above that has turned a little around its hinge. Its far end moved along a long arc and its middle along an arc half as long. A push stands square to the door at each of the two places", rough: "The angle is drawn much too large.",
      points: { hinge: [0, 0], end: [0.8, 0], mid: [0.4, 0], end2: [0.7518, 0.2736], mid2: [0.3759, 0.1368] },
      parts: [
        { line: "hinge end", tone: "blue", weight: "thick", name: "door" }, { line: "hinge end2", tone: "blue", dash: true, name: "door" }, { angle: "end hinge end2", out: 1.6, name: "angle" }, { text: "angle", at: [0.2, 0.17], name: "angle" }, { dot: "hinge", size: 1.8, label: "hinge", side: "left", name: "door" }, { arc: "hinge", r: 0.8, from: 0, to: 20, tone: "orange", weight: "normal", label: "r × angle", side: "right", name: "arc" }, { arc: "hinge", r: 0.4, from: 0, to: 20, tone: "gold", weight: "normal", name: "half arc" },
        { arrow: [[0.8, -0.17], "end"], tone: "orange", label: "10 N", side: "right", name: "push" }, { arrow: [[0.4, -0.34], "mid"], tone: "gold", label: "20 N", side: "left", name: "half push" }, { span: [[0, -0.42], [0.8, -0.42]], label: "r = 0.8 m", side: "below", name: "r" }, { span: [[0, -0.1], [0.4, -0.1]], label: "0.4 m", side: "below", name: "half push" },
      ],
    }, lines: [
      { do: "The point of the push moves by r × angle", why: "It is at the distance r from the hinge, and it moves along an arc. That is the length of the arc.", point: ["arc", "angle", "r"] },
      { do: "work = sideways force × r × angle", why: "Force times distance moved. The point moves sideways, square to the door, so only the sideways part of the force does work. The part along the door does none.", point: ["push", "arc"] },
      { do: "work = (sideways force × r) × angle", why: "Nothing has changed, we only put two factors into a bracket. The bracket is the torque.", ask: "In straight motion work is force × distance. Here the angle stands for the distance. What stands in the place of the force?" },
      { do: "10 N at 0.8 m, turned by 0.1: 8 × 0.1 = 0.8 J", why: "Now with numbers. The hand moves 0.08 m, and 10 × 0.08 is 0.8 as well.", point: ["push", "r", "arc"] },
      { do: "20 N at 0.4 m, turned by 0.1: 8 × 0.1 = 0.8 J", why: "Half the distance and twice the force: the same torque, and the same work. The hand has to push twice as hard but moves only half as far.", point: ["+half push", "+half arc"] },
    ], end: "In straight motion work is force × distance. In turning, torque × angle. That is what makes torque the true twin of force. With the distance squared, the two would not match." },
    { kind: "read", title: "How much of a slanted push counts?", body: [
      "Push the door at a slant. Let θ be the angle between the door and your push. (Before, θ told how far a wheel had turned. The letter is used for any angle.)",
      "Split the push into two parts, the blue one along the door and the gold one square to it. They are the short sides of a triangle with a right angle, and the push F is its long side. The gold part lies opposite the angle θ. You know from the lesson on vectors that this is the sine's share: F sin θ.",
      "So the torque is r F sin θ. Push straight across, at 90 degrees, and the sine is 1: all of the push counts. Push along the door, at 0 degrees, and the sine is 0: nothing counts. At 30 degrees the sine is ½.",
      "For a push of 30 N at 0.8 m that makes 0.8 × 30 = 24 N·m straight across, and 12 N·m at 30 degrees. Look at all the angles in between.",
    ], sketch: { after: 2,
      kind: "free", shows: "A door from above, with its hinge on the left. At the handle a push slants toward the hinge side, at 30 degrees to the door. It is split into a part along the door and a part square to it",
      points: { hinge: [0, 0], hand: [8, 0], tip: [2.804, 3], foot: [2.804, 0] },
      parts: [
        { line: ["hinge", [9, 0]], tone: "quiet", weight: "thick", name: "door" }, { dot: "hinge", size: 2, label: "hinge", side: "below" }, { text: "door", at: [1.5, 0.45], name: "door" }, { line: ["tip", "foot"], dash: true, tone: "gold" }, { arrow: "hand foot", tone: "blue", label: "along", side: "below" }, { arrow: ["hand", [8, 3]], tone: "gold", label: "F sin θ", side: "right" }, { line: ["tip", [8, 3]], dash: true, tone: "quiet" },
        { arrow: "hand tip", tone: "orange", weight: "thick", label: "F", side: "above" }, { angle: "tip hand foot", label: "θ", out: 1.3 }, { angle: "tip foot hand" }, { span: "hinge hand", away: -50, label: "r", side: "below" },
      ],
    } },
    { kind: "try", title: "Push at a slant", body: ["The graph shows the torque for every direction of your push, from straight along the door to straight across it. Change the force and where you push."], demo: { plot: "leverangle" },
      saw: "The torque is greatest when you push at a right angle, and zero when you push along the door, toward the hinge or away from it. At 30 degrees you get only half. Doubling the distance does as much as doubling the force. The formula is torque = r F sin θ." },
    { kind: "number", question: "You push at right angles on a wrench with 20 N, 0.3 m from the bolt. What is the torque?", answer: 6, unit: "N·m", hint: "Force times distance.", why: "20 × 0.3 = 6 newton-meters. A longer wrench would give more." },
    { kind: "read", title: "Two more ways to see torque", body: [
      "Draw the force as an arrow, and extend it into a long straight line. The shortest distance from the pivot to that line is called the lever arm. It is gold in the sketch. Torque is the whole force times the lever arm. It is the same number as before, and often easier to see.",
      "Why the same? Look at the triangle in the sketch. Its long side is r, from the pivot to your hand. At your hand sits the angle θ. The lever arm is the short side opposite that angle, so it is r sin θ. Then force times lever arm is F × r sin θ, and that is r F sin θ again.",
      "Before, we took a part of the force and the whole distance. Now we take the whole force and a part of the distance. The sine is in it once, either way. Try it on the push of 30 N at 0.8 m and 30 degrees. The lever arm is 0.8 × ½ = 0.4 m, and 30 × 0.4 = 12 N·m, as before.",
      "The third way uses a grid. It needs no angle at all, only numbers across and up. Let us build it line by line.",
    ], sketch: { after: 1,
      kind: "free", shows: "The same door with the slanted push. The arrow is extended into a long dotted line. From the hinge a short line runs square to it: the lever arm, half as long as the distance to the hand",
      points: { pivot: [0, 0], hand: [0.8, 0], foot: [0.2, 0.3464], beyond: [-0.0598, 0.4964] },
      parts: [
        { line: "pivot hand", tone: "blue", weight: "thick", label: "r = 0.8 m", side: "below" }, { line: "hand beyond", dash: true, tone: "orange" }, { arrow: ["hand", [0.4536, 0.2]], tone: "orange", weight: "thick", label: "F = 30 N", side: "right" }, { line: "pivot foot", tone: "gold", weight: "thick", label: "0.4 m", side: "left" },
        { angle: "pivot foot hand" }, { angle: "foot hand pivot", label: "θ", out: 1.2 }, { dot: "pivot", size: 1.8, label: "pivot", side: "left" },
      ],
    } },
    { kind: "work", title: "Torque on a grid", body: [
      "Put the pivot at the origin of the grid, and push at the point x across, y up. Let the force have a part P across, to the right, and a part Q up. In the sketch x is the blue leg and y the gold one.",
      "We use the work again. Now turn the thing a tiny angle counterclockwise, against the hands of a clock, and see how far the point moves along with the force.",
    ], sketch: {
      kind: "free", shows: "A point reached from the pivot by a leg x to the right and a leg y up. After a small turn against the clock the end of the first leg has gone up, and the end of the second has also gone to the left. On the point act P to the right and Q up", rough: "The small turn is drawn much too large.",
      points: { O: [0, 0], X: [3, 0], A: [3, 2.6], X2: [2.934, 0.624], A2: [2.394, 3.167] },
      parts: [
        { line: "O X", tone: "blue", weight: "thick", label: "x", side: "below", name: "x" }, { line: "X A", tone: "gold", weight: "thick", name: "y" }, { text: "y", at: [3.24, 1.5], tone: "gold", name: "y" }, { line: "O X2", tone: "blue", dash: true, name: "x turned" }, { line: "X2 A2", tone: "gold", dash: true, name: "y turned" }, { dot: "O", size: 1.8, label: "pivot", side: "left" },
        { arrow: "X X2", tone: "purple", label: "x × angle", side: "right", name: "up" }, { arrow: [[2.934, 3.224], "A2"], tone: "purple", label: "y × angle", side: "left", name: "left" }, { dot: "A", size: 1.5, name: "point" }, { arrow: ["A", [4.4, 2.6]], tone: "orange", label: "P", side: "right" }, { arrow: ["A", [3, 4.4]], tone: "orange", label: "Q", side: "above" },
      ],
    }, lines: [
      { do: "A point out to the right moves up, by x × angle", why: "Think of the point 3 on a clock face, and turn against the clock. It goes up. Its distance from the pivot is x, so its little arc is x times the angle.", point: ["x", "+x turned", "+up"] },
      { do: "A point high up moves left, by y × angle", why: "That is the point 12 on the clock face. Against the clock it goes to the left, and its arc is y times the angle.", point: ["y", "+y turned", "+left"] },
      { do: "Our point does both", why: "To reach it you go x across and then y up. The thing is stiff, so both of those legs turn through the same angle. The end of the first leg goes up by x × angle. The end of the second goes left by y × angle, as seen from the end of the first.", point: ["up", "left", "x turned", "y turned"] },
      { do: "work = Q × x × angle − P × y × angle", why: "The part Q points up and the point moves up, so it does the work Q times that way. The part P points to the right, but the point moves to the left. That is against the force, so its work is negative.", ask: "The point moves up and to the left. Which of the two parts of the force does positive work?", point: ["P", "Q", "up", "left"] },
      { do: "torque = x Q − y P", why: "Work is torque × angle. Take out the angle, and this is left." },
    ], end: "Counterclockwise twists count as plus and clockwise ones as minus. All three ways, r F sin θ, force times lever arm, and x Q − y P, give the same number. Use the one that is easiest." },
    { kind: "read", title: "The same picture gives speeds", body: [
      "When the thing turned by a small angle, the point at (x, y) went up by x × angle and to the left by y × angle. Divide those little moves by the time they took. Angle divided by time is ω. So a point at (x, y) on a wheel turning at ω moves up at x ω and to the left at y ω.",
      "These two are at a right angle, so Pythagoras puts them together: the speed is √((x ω)² + (y ω)²). There is an ω² in both pieces, so take it out of the root, and it is ω √(x² + y²).",
      "And √(x² + y²) is how far the point is from the pivot, by Pythagoras once more. That is r. So the speed is r ω again, as we found with the arc. Try the point (3, 4) at ω = 2, as in the sketch: up at 6, to the left at 8, together √(36 + 64) = 10. And r is 5, so r ω is 10 too.",
    ], sketch: { after: 1,
      kind: "free", shows: "A point 3 to the right of the pivot and 4 up, at the distance 5. Its speed has a part of 6 up and a part of 8 to the left. Together they make a speed of 10, square to the line from the pivot", rough: "The speeds are drawn at half the scale of the distances.",
      points: { O: [0, 0], X: [3, 0], A: [3, 4], sum: [-1, 7] },
      parts: [
        { line: "O X", tone: "blue", label: "3", side: "below" }, { line: "X A", tone: "blue", label: "4", side: "right" }, { line: "O A", weight: "thick", label: "5", side: "left", name: "r" }, { dot: "O", size: 1.8, label: "pivot", side: "left" }, { line: [[3, 7], "sum"], dash: true, tone: "quiet" }, { line: [[-1, 4], "sum"], dash: true, tone: "quiet" },
        { arrow: ["A", [3, 7]], tone: "purple", label: "6 up", side: "right" }, { arrow: ["A", [-1, 4]], tone: "purple", label: "8 left", side: "below" }, { arrow: "A sum", tone: "orange", weight: "thick", label: "10", side: "above" }, { angle: "O A sum" },
      ],
    } },
    { kind: "work", title: "Work one through", body: [
      "Take a flat board, pinned at the origin. You push at the point 3 m across and 4 m up, with 10 N, straight up. What is the torque? Let us find it in all three ways.",
    ], sketch: {
      kind: "free", shows: "A board pinned at one point. The push acts 3 m to the right of the pin and 4 m up, and it points straight up. It is split into a part along the line from the pin and a part square to it",
      points: { pin: [0, 0], X: [3, 0], A: [3, 4], up: [3, 6.5], side: [1.8, 4.9], on: [4.2, 5.6] },
      parts: [
        { line: [[-0.7, -0.7], [4.9, -0.7], [4.9, 4.6], [-0.7, 4.6]], closed: true, fill: true, tone: "quiet", weight: "none", name: "board" }, { line: "pin X", tone: "blue", weight: "thick", label: "3 m", side: "below", name: "x" }, { line: "X A", tone: "blue", label: "4 m", side: "right", name: "y" }, { line: [[3, -1.3], [3, 7.2]], dash: true, tone: "orange", name: "line" }, { line: "pin A", tone: "gold", weight: "thick", label: "5 m", side: "left", name: "r" },
        { line: "side up", dash: true, tone: "quiet", name: "parts" }, { line: "on up", dash: true, tone: "quiet", name: "parts" }, { arrow: "A on", tone: "quiet", label: "8 N", side: "right", name: "parts" }, { arrow: "A side", tone: "purple", weight: "thick", label: "6 N", side: "left", name: "sideways" }, { angle: "pin A side", name: "parts" }, { arrow: "A up", tone: "orange", weight: "thick", label: "10 N", side: "right", name: "push" }, { dot: "pin", size: 1.8, label: "pin", side: "left" },
      ],
    }, lines: [
      { do: "P = 0 and Q = 10", why: "The grid is quickest, so it goes first. The whole force is upward, and nothing of it points across.", point: ["push"] },
      { do: "x Q − y P = 3 × 10 − 4 × 0 = 30 N·m", why: "Put in x = 3 and y = 4.", point: ["push", "x", "y"] },
      { do: "Lever arm: 3 m, and 10 × 3 = 30", why: "The force points up, so the line through it is the upright line 3 m to the right of the pin. The shortest way from the pin to that line goes straight to the right, and it is 3 m.", ask: "Extend the arrow of the force into a long line. How close does it pass to the pin?", point: ["+line", "x", "push"] },
      { do: "r = √(3² + 4²) = √25 = 5 m", why: "Last, only the sideways part. For this way we need the distance from the pin to the point, by Pythagoras.", point: ["+r", "x", "y"] },
      { do: "Sideways part: 3/5 of 10 N = 6 N", why: "The arrow from the pin to the point leans: 4 up and 3 across for every 5 along. The angle between this arrow and your upward push has the sine 3/5, the side opposite divided by the long side. So 3/5 of the push goes across the arrow and turns the board. The share 4/5 goes along the arrow and does nothing.", point: ["+sideways", "+parts", "push", "r"] },
      { do: "5 × 6 = 30", why: "Distance times the sideways part.", point: ["r", "sideways"] },
    ], end: "Three pictures, one number. The sign is plus, since the push turns the board counterclockwise." },
    { kind: "number", question: "Now push at the point 4 m across and 3 m up. The force has a part of 2 N across, to the right, and a part of 6 N up. What is the torque around the pin?", answer: 18, unit: "N·m", hint: "x = 4, y = 3, P = 2 and Q = 6. Use x Q − y P.", why: "4 × 6 − 3 × 2 = 24 − 6 = 18. The upward part twists counterclockwise with 24. The part to the right, high above the pin, twists clockwise with 6." },
    { kind: "read", title: "Standing still", body: [
      "When a thing stands still and stays so, two sums must be zero.",
      "The outside forces add up to zero, or its center would start to move. The torques add up to zero, or it would start to turn.",
      "One without the other is not enough. Push on a steering wheel up on the left and down on the right, equally hard. The two arrows cancel, and the center stays where it is. But both of them twist the same way, with the clock, so the wheel turns.",
      "That is how builders find the load on every support of a bridge. There are two sums, so you can find two numbers that you do not know. Let us do it for a plank.",
    ], sketch: { after: 3,
      kind: "free", shows: "A steering wheel. An arrow at its left edge points up, and an equal arrow at its right edge points down. Both turn it with the clock",
      parts: [
        { circle: [0, 0], r: 1.6, weight: "thick", tone: "blue" }, { circle: [0, 0], r: 0.35, fill: true, tone: "blue" }, { line: [[-1.6, 0], [-0.35, 0]], tone: "blue" }, { line: [[0.35, 0], [1.6, 0]], tone: "blue" }, { line: [[0, -0.35], [0, -1.6]], tone: "blue" },
        { arrow: [[-1.6, 0], [-1.6, 1.6]], tone: "orange", weight: "thick", label: "up", side: "left" }, { arrow: [[1.6, 0], [1.6, -1.6]], tone: "orange", weight: "thick", label: "down", side: "right" }, { arc: [0, 0], r: 0.95, from: 140, to: 40, tip: true, tone: "gold", weight: "normal", label: "turns", side: "below" },
      ],
    } },
    { kind: "work", title: "The load on two supports", body: [
      "A plank 6 m long rests on a support at each end. It is light, which means that we leave out its own weight. Someone who weighs 300 N stands 2 m from the left end. How hard does each support push up?",
    ], sketch: {
      kind: "free", shows: "A plank on two supports, 6 meters apart. A person stands 2 meters from the left end, with the weight as an arrow down. Two arrows up show the pushes of the supports: the one on the left is twice as long",
      parts: [
        { line: [[0, 0], [6, 0]], weight: "thick", tone: "blue", name: "plank" }, { line: [[0, -0.08], [-0.3, -0.6], [0.3, -0.6]], closed: true, fill: true, tone: "quiet", weight: "thin", name: "supports" }, { line: [[6, -0.08], [5.7, -0.6], [6.3, -0.6]], closed: true, fill: true, tone: "quiet", weight: "thin", name: "supports" }, { thing: "person", at: [2, 0.05], size: 0.9, tone: "green", name: "person" },
        { arrow: [[2, 0], [2, -1.5]], tone: "orange", label: "300 N", side: "right", name: "weight" }, { span: [[0, -1.85], [2, -1.85]], label: "2 m", side: "below", name: "near" }, { span: [[0, -2.6], [6, -2.6]], label: "6 m", side: "below", name: "far" }, { dot: [0, 0], tone: "ink", size: 1.7, name: "left end" },
        { arrow: [[6, 0.05], [6, 0.55]], tone: "purple", name: "right push" }, { text: "100 N", at: [6, 0.85], tone: "purple", name: "100 N" }, { arrow: [[0, 0.05], [0, 1.05]], tone: "purple", name: "left push" }, { text: "200 N", at: [0, 1.35], tone: "purple", name: "left push" },
      ],
    }, lines: [
      { do: "Measure the torques around the left end", why: "We may choose. The push of the left support goes straight through this point. So it has no lever arm and drops out, and we need not know it yet.", ask: "Two pushes are not known. Around which point does one of them make no torque?", point: ["+left end", "supports"] },
      { do: "The person: 300 × 2 = 600 N·m, clockwise", why: "The weight points down, 2 m to the right of our point. By itself it would turn the plank with the clock.", point: ["person", "weight", "near", "left end"] },
      { do: "The right support: its push × 6, counterclockwise", why: "It pushes up, 6 m from our point. By itself it would turn the plank against the clock.", point: ["+right push", "far", "left end"] },
      { do: "push × 6 = 600, so the push is 100 N", why: "The two twists must cancel, or the plank would start to turn.", point: ["right push", "+100 N", "weight"] },
      { do: "Left support: 300 − 100 = 200 N", why: "Now the other sum. Up and down must cancel too, and the person weighs 300 N.", point: ["+left push", "right push", "100 N", "weight"] },
    ], end: "The nearer support carries more, as you would expect. The person stands one third of the way along, and the far support carries one third." },
    { kind: "read", title: "Why any point will do", body: [
      "We measured the torques around the left end only because that was short. If the forces add up to zero, you may measure the torques around any point you like, and the sum is zero there too.",
      "Here is why. Move your measuring point one meter along the plank. Then every lever arm is one meter longer or shorter, so each torque changes by one meter times its force. (With slanted forces, it is one meter times the part of that force across the move.) Add up the changes, and you have one meter times the total force, which is zero. So the sum of the torques stays what it was.",
      "So choose a point that makes the work short. A force that goes straight through your point has no lever arm, and drops out.",
    ] },
    { kind: "work", title: "Going deeper: the plank from another point", body: [
      "Let us see it happen on our plank. Pushes up count as plus: 200 N at the left end, −300 N at 2 m, and 100 N at 6 m.",
    ], sketch: {
      kind: "free", shows: "The plank with its three forces: 200 N up at the left end, 300 N down at 2 meters, 100 N up at 6 meters. The new measuring point lies at 1 meter. From there the forces are 1 meter to the left, and 1 and 5 meters to the right",
      parts: [
        { line: [[0, 0], [6, 0]], weight: "thick", tone: "blue", name: "plank" }, { arrow: [[0, 0], [0, 1.2]], tone: "purple", label: "200 N", side: "above", name: "forces" }, { arrow: [[2, 0], [2, -1.8]], tone: "orange", label: "300 N", side: "right", name: "forces" }, { arrow: [[6, 0], [6, 0.6]], tone: "purple", label: "100 N", side: "above", name: "forces" }, { dot: [0, 0], size: 1.8, name: "old" },
        { dot: [1, 0], size: 1.8, tone: "gold", name: "new" }, { text: "new point", at: [1, -0.42], tone: "gold", name: "new" }, { span: [[0, 0.35], [1, 0.35]], label: "1 m", side: "above", name: "new" }, { span: [[1, 0.35], [2, 0.35]], label: "1 m", side: "above", name: "new" }, { span: [[1, -2.1], [6, -2.1]], label: "5 m", side: "below", name: "new" },
      ],
    }, lines: [
      { do: "Around the left end: 200 × 0 − 300 × 2 + 100 × 6 = 0", why: "Distance to the right times upward force, for each of the three. This is what we used.", point: ["old", "forces"] },
      { do: "Around a point 1 m to the right: 200 × (−1) − 300 × 1 + 100 × 5 = 0", why: "The left end is now 1 m to the left of our point, so it gets −1. The other two are 1 m closer than before. That makes −200 − 300 + 500, and it is zero again.", ask: "Move your point 1 m to the right. How far away are the three forces now?", point: ["+new", "forces"] },
      { do: "The changes: −200, +300 and −100", why: "Compare the two lines, force by force. Our point has moved to the right, so each force lies 1 m less to the right of it. That takes 1 m times the force off each torque, and the signs turn around." },
      { do: "−(200 − 300 + 100) = 0", why: "Add up the changes. In the bracket stands the total force, and it is zero. So the sum of the torques does not change." },
    ], end: "With a step of 2 m each change is twice as large, and the sum is still zero. So it works for every point." },
    { kind: "number", question: "A light plank 4 m long rests on a support at each end. A person who weighs 600 N stands 1 m from the left end. How much does the right support carry? Forget the plank's own weight.", answer: 150, unit: "N", hint: "Measure torques around the left end. The person twists one way with 600 × 1. The right support twists the other way with its force × 4.", why: "600 ÷ 4 = 150 N. The left support carries the other 450 N. By choosing the left end, we never had to know that force first." },
    { kind: "read", title: "Angular momentum", body: [
      "Force changes momentum. What does torque change? There must be a turning version of momentum. A force becomes a torque when we multiply its sideways part by the distance. So let us do the same with a momentum.",
      "Turning things have angular momentum, written L: mass times sideways speed times distance from the center. Sideways means square to the line from the center, as with the door. A ball of 2 kg that goes around at 3 m/s on a string of 0.5 m has L = 2 × 3 × 0.5 = 3 kg·m²/s.",
      "On the grid it looks like the torque, with momentum in place of force. If a mass m has speed u across and v up, as in the sketch, its momentum is m u across and m v up. Put these in the places of P and Q in x Q − y P, and take out the m:",
      "L = m (x v − y u)",
      "So it is also the momentum times its lever arm: the shortest distance from the center to the line of motion.",
    ], sketch: { after: 3,
      kind: "free", shows: "The grid again. A mass is reached from the center by a leg x to the right and a leg y up. Its speed has a part u to the right and a part v up",
      points: { O: [0, 0], X: [3, 0], A: [3, 2.2] },
      parts: [
        { line: "O X", tone: "blue", weight: "thick", label: "x", side: "below" }, { line: "X A", tone: "gold", weight: "thick", name: "y" }, { text: "y", at: [3.24, 1.1], tone: "gold", name: "y" }, { dot: "O", size: 1.8, label: "center", side: "left" },
        { thing: "ball", at: "A", size: 0.5, tone: "green", name: "mass" }, { text: "m", at: [2.5, 2.3], name: "mass" }, { arrow: ["A", [4.5, 2.2]], tone: "purple", label: "u", side: "right" }, { arrow: ["A", [3, 3.9]], tone: "purple", label: "v", side: "above" },
      ],
    } },
    { kind: "work", title: "How fast does L change?", body: [
      "We expect the torque to change L, as a force changes momentum. Is that so? Take L = m (x v − y u) and see how fast it changes while the mass moves along and is pushed.",
      "It has products in it, such as x v, in which both numbers change. So first a small example of that. Think of the product as an area, as in the lesson on motion: x is the width of the rectangle in the sketch, and v is its height.",
    ], sketch: { after: 2,
      kind: "free", shows: "A rectangle, 10 wide and 5 high. Along its right side lies a thin strip, 0.1 wide. Another lies on top, 0.2 high. Where the two meet there is a tiny corner", rough: "The strips are drawn much too wide.",
      parts: [
        { line: [[0, 0], [10, 0], [10, 5], [0, 5]], closed: true, fill: true, tone: "quiet", label: "50", name: "old" }, { text: "x = 10", at: [5, -0.7], name: "old" }, { text: "v = 5", at: [-1.45, 2.5], name: "old" },
        { line: [[10, 0], [11.4, 0], [11.4, 5], [10, 5]], closed: true, fill: true, tone: "blue", name: "side" }, { line: [[0, 5], [10, 5], [10, 6.1], [0, 6.1]], closed: true, fill: true, tone: "gold", name: "top" }, { line: [[10, 5], [11.4, 5], [11.4, 6.1], [10, 6.1]], closed: true, fill: true, tone: "purple", name: "corner" },
        { text: "0.1", at: [10.7, -0.7], tone: "blue", name: "side" }, { text: "0.2", at: [-0.85, 5.55], tone: "gold", name: "top" }, { text: "0.1 × 5", at: [13.4, 2.5], tone: "blue", name: "parts" }, { text: "10 × 0.2", at: [5, 5.55], tone: "gold", name: "parts" }, { text: "corner", at: [13.3, 5.55], tone: "purple", name: "parts" },
      ],
    }, lines: [
      { do: "10 × 5 = 50 and 10.1 × 5.2 = 52.52", why: "Let x grow a little from 10 to 10.1, and v from 5 to 5.2. The product grows by 2.52. Where does that come from?", point: ["old", "side", "top", "corner"] },
      { do: "0.1 × 5 + 10 × 0.2 = 0.5 + 2 = 2.5", why: "The product changes by the change of x times v, plus x times the change of v. They are the blue and the gold strip. The missing 0.02 is the corner, the one tiny change times the other, 0.1 × 0.2. Take steps a hundred times smaller, and the other two get a hundred times smaller, but this one ten thousand times. So it is too small to matter.", point: ["side", "top", "corner", "+parts"] },
      { do: "x v changes at the rate u v + x ay", why: "So there are two reasons: the place changes, which gives the blue strip, and the speed changes, which gives the gold one. The place x changes at the rate u, because that is what a speed across means. The speed v changes at the rate ay, the acceleration up.", point: ["side", "top"] },
      { do: "y u changes at the rate v u + y ax", why: "The same for the other product. The place y changes at the rate v, and u changes at the rate ax, the acceleration across." },
      { do: "x v − y u changes at the rate x ay − y ax", why: "Subtract. The changes of place give u v − v u, which is zero. Only the changes of speed are left.", ask: "Subtract the second rate from the first. What happens to u v and v u?" },
      { do: "L changes at the rate x (m ay) − y (m ax)", why: "L has the mass in front, so multiply by m." },
      { do: "L changes at the rate x Q − y P", why: "But mass times acceleration is force. m ay is the upward force Q, and m ax is the force across, P. And x Q − y P is the torque." },
    ], end: "So the law of turning is: torque = the rate at which angular momentum changes. No torque, no change. Measure both around the same point, and any point at rest will do." },
    { kind: "ask", question: "A car drives past you along a straight road at a steady speed. Measured around the spot where you stand, does it have angular momentum?", answer: 1, options: [
      { text: "No, it is not going in a circle", why: "Nothing in the rule asks for a circle. It needs only momentum and a distance to one side." },
      { text: "Yes, and it stays the same the whole way", why: "Right. It is the momentum times the shortest distance from you to the road, and neither changes. For a 1,000 kg car at 20 m/s on a road 5 m away, that is 1,000 × 20 × 5 = 100,000 kg·m²/s all the way. No torque acts, so L stays the same, as the law says." },
      { text: "Yes, and it is greatest when the car is closest", why: "The car is nearer then, but all of its speed is sideways. Farther off, less of the speed is sideways, and the two effects cancel exactly." },
    ] },
    { kind: "read", title: "Why comets hurry past the Sun", body: [
      "Here is what the law can do. The Sun's pull on a planet points straight at the Sun. Take the Sun as the point from which you measure. Extend the arrow of the pull, as the dotted line does, and it goes right through this point. So that force has no lever arm. It makes no torque, and the angular momentum never changes.",
      "L is mass times sideways speed times distance, and the mass stays the same as well. So sideways speed, the gold part in the sketch, times distance is one fixed number. If the distance gets half as large, the sideways speed must get twice as large. A planet that comes closer must move faster.",
    ], sketch: { after: 1,
      kind: "free", shows: "The Sun and a planet. The pull on the planet points straight at the Sun, and its line goes through the Sun. The speed of the planet slants inward, and its sideways part is square to the line from the Sun",
      points: { Sun: [0, 0], P: [3.4, 2.2], pull: [2.057, 1.331], v: [1.39, 3.282], side: [2.313, 3.879], past: [-0.85, -0.55] },
      parts: [
        { line: "P past", dash: true, tone: "purple" }, { thing: "sun", at: "Sun", size: 1, label: "Sun", side: "below" }, { line: "side v", dash: true, tone: "quiet" }, { arrow: "P side", tone: "gold", weight: "thick", label: "sideways", side: "right" }, { arrow: "P v", tone: "blue", label: "speed", side: "left" }, { arrow: "P pull", tone: "purple", weight: "thick", label: "pull", side: "below" }, { angle: "Sun P side" }, { thing: "planet", at: "P", size: 0.62, label: "planet", side: "right" },
      ],
    } },
    { kind: "work", title: "Where equal areas come from", body: [
      "Long before Newton, Kepler found this while working on Tycho Brahe's records of the planet Mars: a line from the Sun to a planet sweeps over equal areas in equal times. In the lesson on gravity it took many triangles to connect this with a pull toward the Sun. Now we can see why in four short lines.",
    ], sketch: {
      kind: "free", shows: "A triangle with its corners at the Sun, at the planet now, and at the planet one second later. Its long side is the distance, and its height is how far the planet gets to the side", rough: "The triangle is drawn much too wide.",
      points: { Sun: [0, 0], now: [6, 0], later: [5.2, 1.9], foot: [5.2, 0] },
      parts: [
        { line: "Sun now later", closed: true, fill: true, tone: "gold", weight: "thin", name: "triangle" }, { line: "Sun now", tone: "blue", weight: "thick", label: "distance", side: "below", name: "distance" }, { line: "later foot", tone: "purple", weight: "thick", name: "height" }, { text: "sideways", at: [4.12, 0.62], tone: "purple", name: "height" }, { angle: "later foot Sun", name: "height" }, { arrow: "now later", tone: "orange", name: "planet" },
        { thing: "sun", at: "Sun", size: 0.8, label: "Sun", side: "below", name: "triangle" }, { dot: "now", size: 1.8, tone: "orange", label: "now", side: "right", name: "planet" }, { dot: "later", size: 1.8, tone: "orange", label: "1 s later", side: "above", name: "planet" },
      ],
    }, lines: [
      { do: "In one second the line sweeps out a thin triangle", why: "Its corners are the Sun, the planet now, and the planet one second later.", point: ["triangle", "planet"] },
      { do: "area = ½ × distance × sideways speed", why: "The area of a triangle is half of one side times the height above it. Take the side from the Sun to the planet, which is the distance. The height is how far the planet gets to the side in this one second, and that is its sideways speed.", point: ["distance", "+height", "triangle"] },
      { do: "distance × sideways speed = L/m", why: "L is mass times sideways speed times distance. Divide by the mass.", point: ["distance", "height"] },
      { do: "area each second = L/(2 m)", why: "Put that into the line before. Half of L/m is L divided by 2 m.", ask: "Now put the two lines together. What is the area, written with L?", point: ["triangle"] },
    ], end: "If L is fixed, so is the area. We never used how strong the pull is. So the rule does not even depend on how gravity weakens with distance. Any force that points at the center would do." },
    { kind: "try", title: "Watch it speed up", body: ["This planet starts at 1 AU, the Earth's distance from the Sun, but at only 20 km/s. Follow the distance and the speed as it falls inward, and multiply them at the two ends."], demo: { module: "orbit", params: { speed: 20, distance: 1, starMass: 1 }, sliders: ["speed"] },
      saw: "At the far end, 1 × 20 = 20. At the near end it is about 0.29 AU out and moves at about 69 km/s, and 0.29 × 69 is 20 again. In between, only the sideways part of the speed counts, so the plain product is larger there." },
    { kind: "number", question: "A comet passes the Sun at 1 AU, moving at 40 km/s. At the far end of its orbit it is 8 AU away. How fast does it move there?", answer: 5, unit: "km/s", hint: "At both ends the motion is entirely sideways, so distance times speed is the same.", why: "1 × 40 = 8 × 5. It crawls when it is far away. That is why a comet spends most of its life out in the cold." },
    { kind: "read", title: "Why inside pushes cannot make you spin", body: [
      "Now take many pieces together. They pull on each other, and each pull makes a torque. But the two forces in a pair are equal and opposite, and they lie along the same line. So they have the same lever arm, and their torques cancel.",
      "Try it with numbers. Two pieces pull on each other with 5 N, and the line through them, dotted in the sketch, passes 2 m from your point. The purple pull, to the left, twists with 5 × 2 = 10 N·m against the clock. The orange one has the same line and the opposite direction, so it twists with 10 N·m with the clock. Together they do nothing.",
      "Only torques from outside can change the total angular momentum. This holds for anything: a wheel, a cloud of gas, a dancer. If no torque acts from outside, the total angular momentum stays the same.",
      "One honest warning: moving charges can push on each other with forces that do not match up so neatly. The law still survives, but only if you count the angular momentum in the electric and magnetic fields as well.",
    ], sketch: { after: 2,
      kind: "free", shows: "Two pieces that pull on each other with equal arrows along one line. From your point a line 2 m long runs square to it",
      points: { you: [0, 0], foot: [0, 2], a: [1.3, 2], b: [5.2, 2] },
      parts: [
        { line: [[-0.9, 2], [6.2, 2]], dash: true, tone: "quiet" }, { line: "you foot", tone: "gold", weight: "thick", label: "2 m", side: "right" }, { angle: "you foot a" }, { dot: "you", size: 1.8, label: "your point", side: "right" }, { thing: "ball", at: "a", size: 0.7, tone: "blue" }, { thing: "ball", at: "b", size: 0.7, tone: "green" },
        { arrow: ["a", [2.9, 2]], tone: "orange", label: "5 N", side: "above" }, { arrow: ["b", [3.6, 2]], tone: "purple", label: "5 N", side: "above" },
      ],
    } },
    { kind: "read", title: "Harder and easier to turn", body: [
      "Hold a long pole by its middle and twist it to and fro. Now tie a sandbag to it on each side, close to your hands, and twist again. It is a little harder. Then move the same two sandbags out to the ends, as in the lower half of the sketch. You will hardly get the pole going, though its mass is the same as before.",
      "So for turning it is not enough to ask how much mass there is. We must also ask where it is. The angular momentum tells us how much the place counts.",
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
      "A stiff thing turns at ω. It is made of pieces with masses m₁, m₂ and so on, at the distances r₁, r₂ and so on from the axle. How large is its angular momentum L? The sketch shows the axle from its end, and two of the pieces, the second twice as far out as the first.",
    ], sketch: {
      kind: "free", shows: "A stiff thing that turns against the clock around an axle, seen from the end of the axle. One piece lies at the distance r₁. Another lies twice as far out and has a speed arrow twice as long. Both arrows are square to the lines from the axle",
      points: { O: [0, 0], a: [1.2, 0], b: [-1.2, 2.0785], a2: [1.2, 0.84], b2: [-2.6549, 1.2385] },
      parts: [
        { line: [[1.9, -0.6], [1.7, 0.9], [0.3, 2], [-1.1, 2.7], [-1.9, 2.1], [-1.4, 0.6], [-0.9, -0.7], [0.6, -1.1]], closed: true, smooth: true, fill: true, tone: "quiet", weight: "thin", name: "body" }, { line: "O a", tone: "blue", label: "r₁", side: "below", name: "first" }, { line: "O b", tone: "gold", label: "r₂", side: "right", name: "second" }, { dot: "O", size: 1.8, label: "axle", side: "below", name: "body" },
        { dot: "a", tone: "blue", size: 2.2, name: "first" }, { text: "m₁", at: [1.55, -0.3], tone: "blue", name: "first" }, { dot: "b", tone: "gold", size: 2.2, name: "second" }, { text: "m₂", at: [-1.0, 2.5], tone: "gold", name: "second" }, { arrow: "a a2", tone: "orange", weight: "thick", label: "r₁ ω", side: "left", name: "speed" }, { arrow: "b b2", tone: "orange", weight: "thick", label: "r₂ ω", side: "left", name: "second speed" },
      ],
    }, lines: [
      { do: "One piece: speed r ω, all of it sideways", why: "We found this with the arc. On a circle the motion is always square to the line from the axle.", point: ["first", "+speed"] },
      { do: "Its angular momentum: m × r ω × r = m r² ω", why: "Mass times sideways speed times distance. The distance comes in twice: once because a piece farther out moves faster, and once because it has the longer arm.", ask: "Mass times sideways speed times distance. How often does r come in?", point: ["first", "speed"] },
      { do: "m (x v − y u) = m ω (x² + y²) = m r² ω", why: "You can check this on the grid. For a wheel the speeds are v = x ω up and u = −y ω across, with a minus because it goes to the left. Minus times minus is plus, and x² + y² is r²." },
      { do: "L = m₁ r₁² ω + m₂ r₂² ω + …", why: "Add up all the pieces.", point: ["first", "speed", "second", "+second speed"] },
      { do: "L = I ω, where I = m₁ r₁² + m₂ r₂² + …", why: "Since ω is the same for all of them, take it out. What is left in the sum is called the moment of inertia, I, and it goes on like this through every piece." },
      { do: "At 0.5 m: I = 2 × 1 × 0.5² = 0.5. At 1 m: I = 2 × 1 × 1² = 2", why: "The two sandbags on the pole, without the pole. Say each has 1 kg. One is on the left and one on the right, and squared both count alike. Twice as far out makes four times as much. (The unit is kg·m².)", ask: "Try the sandbags. How much larger is I if they sit twice as far out?" },
    ], end: "I plays the part of mass, but in one way the two are not alike. Mass only asks how much there is. The moment of inertia also asks where it is, and the distance counts squared: the same kilogram twice as far out counts four times. So a body can change its I just by moving an arm." },
    { kind: "read", title: "Every law has a twin", body: [
      "Now the whole list is ready. Distance becomes the angle θ, speed becomes ω, acceleration becomes α, force becomes torque, mass becomes I, and momentum m v becomes I ω. So whatever you know about straight motion, you know about turning too.",
      "F = m a turns into torque = I α, as long as I stays the same.",
      "The energy of motion has a twin as well: ½ m v² turns into ½ I ω².",
      "And just as a push gives power force × speed, a twist gives power torque × ω. (Power is the work done each second.)",
      "It would be easy to believe this list only because it looks so neat. So let us get each of the three laws from what we know.",
    ] },
    { kind: "work", title: "Check the twins", body: [
      "We have three things to show: torque = I α, the energy ½ I ω², and the power torque × ω. Then we try them all on one wheel.",
    ], lines: [
      { do: "torque = I α", why: "Torque is the rate at which L changes, and L is I ω. If the thing is stiff, I is a fixed number. Then only ω changes, and its rate is α." },
      { do: "One piece: ½ m (r ω)² = ½ m r² ω²", why: "Its energy of motion is ½ m times the speed squared, and its speed is r ω. The square reaches both factors." },
      { do: "All of them together: ½ I ω²", why: "Add up the pieces. ½ and ω² are the same for all, so take them out. What is left is the sum of all m r², and that is I." },
      { do: "power = torque × angle/time = torque × ω", why: "The work is torque × angle. Divide by the time it took. Angle divided by time is ω." },
      { do: "I = 5, torque 10: α = 10/5 = 2, and ω = 6 after 3 seconds", why: "Now a wheel that starts from rest. It gains 2 radians per second in every second, so 3 seconds make 6." },
      { do: "½ × 5 × 6² = 90 J", why: "The energy of the turning wheel after these 3 seconds." },
      { do: "torque × angle = 10 × 9 = 90 J", why: "And the work that was put in. On average ω was 3, half of the final 6, so in 3 seconds the wheel turned through 9 radians. The same 90 joules.", ask: "How far has the wheel turned in these 3 seconds? Its turning speed grew evenly from 0 to 6." },
    ], end: "The energy that the twist handed over is all in the turning. The twins fit together." },
    { kind: "number", question: "A grindstone has a moment of inertia of 2 kg·m² and is at rest. You twist it with a steady torque of 6 N·m. How fast does it turn after 4 seconds?", answer: 12, unit: "radians per second", hint: "Torque = I α gives α. Then ω = α × time.", why: "α = 6 ÷ 2 = 3 radians per second, gained every second. After 4 seconds ω = 12. That is almost two turns a second." },
    { kind: "try", title: "The spinning skater", body: ["A skater spins holding a weight in each hand, on ice so smooth that nothing twists them. Pull the arms in."], demo: { widget: "skater" },
      saw: "The spin speeds up a lot, though nobody pushed. The angular momentum never changes. When the mass moves inward, I drops, and the turning has to go faster to keep I ω the same. The spin goes from half a turn a second to about one and a half." },
    { kind: "work", title: "The skater in numbers", body: [
      "Check the numbers. The body counts 1.5 kg·m², and there is a 3 kg weight in each hand. At first the arms are 0.8 m out, and the skater makes half a turn a second. Then the weights are pulled in to 0.2 m.",
    ], lines: [
      { do: "Arms out: I = 1.5 + 2 × 3 × 0.8² = 5.34", why: "The body, and two weights of 3 kg at 0.8 m. 0.8² is 0.64, and 6 × 0.64 is 3.84." },
      { do: "Arms in: I = 1.5 + 2 × 3 × 0.2² = 1.74", why: "Now 0.2² is only 0.04, and the weights count for no more than 0.24. That is 16 times less, because they are 4 times closer." },
      { do: "1.74/5.34 = 0.326, about a third", why: "So much is left of the moment of inertia. The body itself has not changed, which is why it is not less." },
      { do: "5.34 × 0.5 = 1.74 × new spin", why: "I times the spin is the same before and after, because no torque acts from outside. We may count the spin in turns here, since the factor 2π would stand on both sides." },
      { do: "new spin = 2.67/1.74 = 1.53 turns a second", why: "A third of the moment of inertia, and three times the spin.", ask: "I has dropped to about a third. What must the spin do?" },
    ], end: "So the spin goes from half a turn a second to about one and a half." },
    { kind: "number", question: "A skater spins once a second. Pulling in cuts the moment of inertia to one third. How many turns a second now?", answer: 3, unit: "turns a second", hint: "Moment of inertia times spin stays the same.", why: "One third the moment of inertia means three times the spin." },
    { kind: "ask", question: "The skater spins faster with arms in. Does their energy of movement change?", answer: 0, options: [
      { text: "It goes up, and their muscles supplied it", why: "Right. The movement energy is ½ I ω². Since L = I ω, that is half of L × ω. With L fixed and ω three times as great, the energy is three times as great too. It takes real effort to pull the weights inward, because left alone they would go straight on and not around. Try it on a swivel chair." },
      { text: "It stays the same, because energy is conserved", why: "Total energy is conserved, but the arms do work, turning food energy into motion." },
      { text: "It goes down", why: "They are spinning faster. Something had to add energy." },
    ] },
    { kind: "read", title: "How can an inward pull speed you up?", body: [
      "Put in numbers, and our skater's ½ I ω² grows from 26 joules to 81. The arms put in the other 55. But how can they? They pull straight toward the center, and we said that such a pull cannot twist anything.",
      "It cannot twist, but it can do work. As long as the weights go around in a circle, the pull is square to the motion and does none, like the Earth's pull on the Moon. That is the left half of the sketch. While the arms come in, the path is no circle. The weights spiral inward, so the pull points a little along their path. That little part, the gold arrow, does work.",
      "The work first goes into the motion of the weights. On their small circle they would now run ahead of the body. But the arms hold them back, and so they drag the body along until all of it turns together. A comet that falls toward the Sun speeds up in the same way. There the Sun's pull does the work.",
    ], sketch: { after: 2,
      kind: "pair", names: ["In a circle", "Coming in"],
      left: { kind: "free", shows: "A weight on a circle. The pull points at the center, square to the path", points: { O: [0, 0], W: [2, 0] }, parts: [
        { arrow: [[1.696, -1.060], [1.798, -0.877], [1.879, -0.684], [1.941, -0.484], [1.981, -0.278], [1.999, -0.070], [1.995, 0.140], [1.970, 0.347], [1.923, 0.551], [1.854, 0.749], [1.766, 0.939], [1.658, 1.118], [1.532, 1.286], [1.389, 1.439], [1.231, 1.576], [1.060, 1.696], [0.877, 1.798]], tone: "blue", weight: "thin", label: "path", side: "above" }, { dot: "O", size: 1.6, label: "center", side: "below" }, { arrow: ["W", [0.3, 0]], tone: "orange", label: "pull", side: "below" }, { angle: ["O", "W", [2, 1]] }, { dot: "W", size: 1.9, name: "weight" },
      ] },
      right: { kind: "free", shows: "A weight on a path that winds inward. The pull points at the center, and a small part of it points forward along the path", points: { O: [0, 0], W: [2, 0], part: [1.815, 0.53] }, parts: [
        { arrow: [[2.062, -1.289], [2.107, -1.028], [2.124, -0.773], [2.114, -0.527], [2.080, -0.292], [2.023, -0.071], [1.947, 0.136], [1.853, 0.327], [1.744, 0.500], [1.621, 0.655], [1.488, 0.791], [1.347, 0.909], [1.200, 1.007], [1.049, 1.086], [0.896, 1.147], [0.744, 1.190], [0.593, 1.216], [0.446, 1.225], [0.304, 1.220]], tone: "blue", weight: "thin", label: "path", side: "above" }, { dot: "O", size: 1.6, label: "center", side: "below" }, { line: [[0.3, 0], "part"], dash: true, tone: "quiet" }, { arrow: ["W", [0.3, 0]], tone: "orange", label: "pull", side: "below" }, { arrow: "W part", tone: "gold", weight: "thick", name: "little part" }, { dot: "W", size: 1.9, name: "weight" },
      ] },
    } },
    { kind: "work", title: "Going deeper: where the 26 and the 81 joules come from", body: [
      "We put the skater's numbers into ½ I ω². I drops from 5.34 to 1.74, and the spin goes from 0.5 to 1.534 turns a second.",
    ], lines: [
      { do: "ω = 0.5 × 6.28 = 3.14", why: "The formula wants ω in radians per second. One turn is 2π radians, about 6.28." },
      { do: "Arms out: ½ × 5.34 × 3.14² = 26 J", why: "3.14² is 9.86, and 9.86 × 5.34 is 52.7. Half of that is about 26." },
      { do: "ω = 1.534 × 6.28 = 9.63", why: "The same for the quick spin." },
      { do: "Arms in: ½ × 1.74 × 9.63² = 81 J", why: "9.63² is about 92.7. I is three times smaller now, but ω is three times larger, and it counts squared.", ask: "I got smaller and ω got larger. Which of the two wins?" },
      { do: "81 − 26 = 55 J", why: "This is the work of the arms. It is about what it takes to lift 5.6 kg by one meter." },
    ], end: "And 81/26 is about 3.1, just as the spin is about 3.1 times as fast. With L fixed, the energy goes up as much as the spin does." },
    { kind: "read", title: "What we had to assume", body: [
      "Everything here came out of Newton's laws. We added up many small pieces and found quantities that made the sums simple. No new law was needed, and that is worth noticing.",
      "Yet the rule for angular momentum is wider than the way we found it. It also holds inside atoms, where Newton's laws fail. There the amount can only come in certain steps, and even a single electron has some, though nobody can picture it as a little spinning ball. A better reason for the rule is that empty space has no special direction. We come to that much later.",
      "We also kept to turning in a flat plane, around an axle that points one way. When the axle itself may tip, as in a top, surprising things happen. That is still to come.",
    ] },
  ],
  recap: [
    "Outside forces move the center of mass as if all the mass were there. Inside forces cannot move it.",
    "A point at distance r from the axle moves at speed r ω.",
    "Torque is force times distance from the pivot, counting only the sideways part: r F sin θ.",
    "Torque is the rate at which angular momentum changes.",
    "With no outside torque, angular momentum stays the same. That is Kepler's rule of equal areas.",
    "For a stiff body L = I ω, torque = I α and the energy of turning is ½ I ω². Pull mass inward and the spin speeds up.",
    "What comes next: finding the balancing point of any shape, and working out how hard it is to turn. After that the axle itself may swing.",
  ],
};
