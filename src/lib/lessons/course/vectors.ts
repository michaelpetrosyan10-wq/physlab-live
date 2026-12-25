import type { Lesson } from "../types";

export const LESSON: Lesson = {
  slug: "vectors", title: "Vectors", question: "Do the laws of physics care where you stand?", minutes: 103,
  description: "Learn vectors by joining arrows: adding, direction, parts and the dot product, and why physics works the same facing any way.",
  steps: [
    { kind: "read", title: "Turn the whole lab around", body: [
      "Give a square tile a quarter turn and it looks just as it did before. We call that symmetry: do something to a thing, and nothing seems to have changed. Here is a stranger question. Do the laws of nature have a symmetry too?",
      "You cannot take a law in your hand and turn it. But you can turn an experiment and see if it still does the same. Let a ball roll down a tilted board, and take the time. Say it needs 2 seconds. Now build the experiment again across the street, turned to face another way. If you moved everything that matters, it works just the same: 2 seconds again.",
      "You have to be careful about “everything”. Sometimes a thing that matters is easy to forget, as the next question shows.",
    ] },
    { kind: "ask", question: "Stand an hourglass up and the sand runs. Lay it on its side and the sand stops. Does that prove that space has a special direction?", answer: 1, options: [
      { text: "Yes, up is special everywhere", why: "Up is special only near a planet. Far out in space the sand would not run, whichever way you held the glass." },
      { text: "No, you turned the hourglass but not the Earth", why: "Right. The Earth is part of the machine, because it pulls the sand. Turn both together and the sand runs as before." },
      { text: "No, an hourglass is just not a precise instrument", why: "It is not, but that is not the reason. The sand stops completely, and that must have a cause." },
    ] },
    { kind: "read", title: "Laws without an address", body: [
      "Everything works the same across the street, if you bring along all that matters. This sounds too obvious to be useful. In fact it is a deep statement about nature: there is no special place and no special direction in empty space. Nobody can prove that by thinking. It is what every experiment so far has shown.",
      "It also tells us how to write the laws, so that they never mention one. Imagine a law that says: a spring pulls twice as hard when it points north. By everything we have seen, no true law can look like that.",
      "Here is the real test. Two people measure the same things, from different places or facing different ways. Do both of them find the same law? We try it with Newton's law, first with different places.",
    ] },
    { kind: "read", title: "Two people, two starting points", body: [
      "Let us check that Newton's law really has this symmetry. Ana measures distance along a street from her door. Ben measures from his, which is a distance b farther on. If a cart is at x for Ana, then for Ben it is at:",
      "x′ = x − b",
      "Read x′ as “x prime”. It only means Ben's number for the same thing.",
      "Say b = 100 m, and the cart stands 130 m from Ana's door. The first 100 of them only lead to Ben's door, so for him 130 − 100 = 30 m are left. That is the purple arrow in the sketch. A cart at 60 m for Ana is at −40 m for him. The minus says that it has not come as far as his door yet.",
      "They disagree about where the cart is. Do they disagree about how fast it goes?",
    ], sketch: {
      after: 3, kind: "free", shows: "A street with Ana's door, Ben's door 100 m farther on, and a cart that stands 130 m from Ana's door", parts: [
        { ground: [[-14, 0], [146, 0]] }, { line: [[-6, 0], [-6, 22], [6, 22], [6, 0]], fill: true, tone: "orange", label: "Ana", side: "above", name: "Ana" }, { line: [[94, 0], [94, 22], [106, 22], [106, 0]], fill: true, tone: "purple", label: "Ben", side: "above", name: "Ben" },
        { line: [[121, 5], [139, 5], [139, 15], [121, 15]], closed: true, fill: true, tone: "gold", name: "cart" }, { circle: [125, 3.6], r: 3, name: "cart" }, { circle: [135, 3.6], r: 3, name: "cart" },
        { arrow: [[0, -20], [130, -20]], tone: "orange", label: "x = 130 m", name: "x" }, { arrow: [[0, -40], [100, -40]], tone: "quiet", label: "b = 100 m", side: "below", name: "b" }, { arrow: [[100, -40], [130, -40]], tone: "purple", label: "x′ = 30 m", side: "below", name: "x′" },
      ],
    } },
    { kind: "work", title: "The two doors drop out", body: ["Newton's law is F = m a. For Ben to find it true, his force, mass and acceleration must fit together as Ana's do. We begin with the motion."], lines: [
      { do: "Ana: from 130 m to 150 m in 4 seconds, 20 / 4 = 5 m/s", why: "Velocity is a change of position divided by time." },
      { do: "Ben: from 30 m to 50 m in 4 seconds, 20 / 4 = 5 m/s", why: "Both his numbers are smaller by 100. The change is the same, and so is the velocity.", ask: "What does Ben write down for the same cart?" },
      { do: "(x₂ − b) − (x₁ − b) = x₂ − x₁", why: "The same with letters, x₁ for the first place and x₂ for the second. The b is in both positions, so it drops out of the change." },
      { do: "Same velocity, and so the same acceleration", why: "Acceleration is the change of velocity divided by time. If they agree on the velocity at every moment, they agree on its changes too." },
      { do: "The same force, from a spring or from a planet", why: "The force from a stretched spring depends only on how far it is stretched, not on where the doors are. The pull between two planets depends only on the distance from one to the other. Each of these is a difference of two positions, and the b drops out of that too." },
      { do: "So F = m a for Ben too", why: "The mass is the same as well, since no door makes a cart heavier. So if F = m a is true for Ana, it is true for Ben, with the same numbers." },
    ], end: "No experiment can tell who has the “real” starting point. Space comes without a zero mark. That was the easy half. Now let them face different ways." },
    { kind: "read", title: "Two people, two directions", body: [
      "Now Ben stands at the same place as Ana but has turned to the left by an angle θ. (That is the Greek letter theta, the usual name for an angle.) Both lay a grid on the floor, a pattern of squares like the one on squared paper.",
      "Ana faces east. Her first direction runs straight ahead, to the east, and her second to her left, to the north. Ben does the same with his own body: first direction straight ahead, second to his left. So his whole grid is Ana's grid, turned to the left by θ.",
      "The sketch shows one stone on both grids. Count the squares on the way to it: for Ana 1 to the east and 2 to the north, for Ben 2 straight ahead and 1 to his left.",
      "But we want a rule that works without counting. Ana says a stone is x to the east and y to the north. What are Ben's numbers? How far must he go along his first direction, and how far along his second, to reach the same stone? To find the rule, we need a way to put an angle into numbers.",
    ], sketch: {
      after: 2, kind: "pair", names: ["Ana's grid", "Ben's grid"], alt: "The same stone on two grids. On Ana's grid, which runs to the east and to the north, it lies 1 square to the east and 2 to the north. Ben's grid starts at the same place and is turned to the left. On it the stone lies 2 squares straight ahead and 1 to his left.",
      left: { kind: "free", shows: "A stone on Ana's grid", parts: [{ line: [[0, 0], [3, 0], [3, 1], [0, 1], [0, 2], [3, 2], [3, 3], [0, 3], [0, 3], [0, 0], [1, 0], [1, 3], [2, 3], [2, 0], [3, 0], [3, 3]], tone: "quiet", weight: "thin", name: "grid" }, { arrow: [[0, 0], [1, 0]], tone: "orange", label: "x", side: "below", name: "x" }, { arrow: [[1, 0], [1, 2]], tone: "orange", label: "y", side: "right", name: "y" }, { dot: [0, 0] }, { dot: [1, 2], size: 1.8, label: "stone", side: "above", name: "stone" }] },
      right: { kind: "free", shows: "The same stone on Ben's grid", parts: [{ line: [[0, 0], [2.4, 1.8], [1.8, 2.6], [-0.6, 0.8], [-1.2, 1.6], [1.2, 3.4], [0.6, 4.2], [-1.8, 2.4], [-1.8, 2.4], [0, 0], [0.8, 0.6], [-1, 3], [-0.2, 3.6], [1.6, 1.2], [2.4, 1.8], [0.6, 4.2]], tone: "quiet", weight: "thin", name: "grid" }, { line: [[0, 0], [2.2, 0]], dash: true, tone: "quiet", name: "turn" }, { angle: [[1, 0], [0, 0], [1.6, 1.2]], label: "θ", name: "turn" }, { arrow: [[0, 0], [1.6, 1.2]], tone: "purple", label: "x′", side: "above", name: "x′" }, { arrow: [[1.6, 1.2], [1, 2]], tone: "purple", label: "y′", side: "right", name: "y′" }, { dot: [0, 0] }, { dot: [1, 2], size: 1.8, label: "stone", side: "above", name: "stone" }] },
    } },
    { kind: "work", title: "Two numbers for an angle", body: [
      "We need two numbers for the angle. You met the cosine with the block on the spring. Walk around a circle of radius 1, starting at its right edge, until you have turned by θ, seen from the center. The cosine, cos θ, is how far to the right of the center you are: the blue side in the sketch. The sine, sin θ, is how far above it, the gold side. These colors stay the same in the next steps.",
    ], sketch: {
      kind: "free", shows: "The upper part of a circle of radius 1. You have walked along it from its right edge until you are turned by the angle θ. The way to the right of the center is cos θ, the way up is sin θ", points: { O: [0, 0], P: [0.8, 0.6], F: [0.8, 0], start: [1, 0], top: [0, 1] },
      parts: [
        { arc: "O", r: 1, from: -14, to: 194, tone: "quiet" }, { line: [[-1, 0], [1, 0]], tone: "quiet", weight: "thin" }, { arc: "O", r: 1, from: 0, to: 36.87, tone: "purple", weight: "thick", name: "walk" }, { line: "O F", tone: "blue", weight: "thick", label: "cos θ", side: "below", name: "cos" }, { line: "F P", tone: "gold", weight: "thick", label: "sin θ", side: "left", name: "sin" },
        { line: "O P", tone: "orange", label: "1", side: "above", name: "long" }, { angle: "O F P", tone: "quiet" }, { angle: "F O P", label: "θ", name: "angle" }, { dot: "O" }, { dot: "start", size: 1.3, label: "0°", side: "right", name: "start" }, { dot: "top", size: 1.3, label: "90°", side: "above", name: "top" }, { dot: "P", size: 1.5, label: "you", side: "right", name: "you" },
      ],
    }, lines: [
      { do: "At 0°: cos θ = 1 and sin θ = 0", why: "You are still at the right edge: 1 to the right of the center, and not above it at all.", point: ["start"] },
      { do: "At 90°: cos θ = 0 and sin θ = 1", why: "You are at the top, straight above the center. Go on, and you are to the left of the center. From there on the cosine counts as minus.", ask: "Where are you after a quarter turn?", point: ["+top"] },
      { do: "(cos θ)² + (sin θ)² = 1", why: "The blue and the gold side are the two short sides of a right-angled triangle. Its long side runs from the center to you, so it is the radius, 1. So this is Pythagoras.", point: ["cos", "sin", "long"] },
      { do: "At about 37°: cos θ = 0.8 and sin θ = 0.6", why: "Test it: 0.64 + 0.36 = 1. We will use this angle again and again, because its numbers are so handy. For other angles a calculator gives them.", point: ["angle", "cos", "sin"] },
      { do: "Long side L: L cos θ next to the angle, L sin θ across from it", why: "Make the triangle ten times as large. The angle stays, and every side grows ten times: a long side of 10 has short sides of 8 and 6. It goes like that for any size L.", point: ["long", "angle", "cos", "sin"] },
    ], end: "This is the tool we wanted: cosine for the side that touches the angle, sine for the side opposite to it. You have used it once without the name. The ball in “Describing motion” left at 20 m/s, at an angle of 60°, and its sideways part was 10 m/s. So the cosine of 60° is ½." },
    { kind: "read", title: "Draw the two grids", body: [
      "Take a piece of paper and draw along. That makes the next steps much easier. Make a dot for Ana and Ben. From the dot, draw Ana's two directions, east to the right and north straight up.",
      "Then draw Ben's two directions from the same dot, in purple here, both turned to the left by about 37°, a little less than half a right angle.",
      "Put the stone somewhere up on the right. You can reach it in two walks, the orange arrows: first x to the east, then y to the north. So we ask of each walk by itself what it does along Ben's two directions, and add up at the end.",
    ], sketch: {
      after: 2, kind: "free", shows: "Ana's two directions, and from the same dot Ben's two, turned to the left by 37 degrees. The stone lies up on the right. One walks x to the east and then y to the north to reach it",
      parts: [
        { arrow: [[0, 0], [2, 0]], tone: "quiet", weight: "thin" }, { text: "east", at: [2.29, 0], tone: "quiet" }, { arrow: [[0, 0], [0, 2]], tone: "quiet", weight: "thin" }, { text: "north", at: [0, 2.17], tone: "quiet" },
        { arrow: [[0, 0], [1.76, 1.32]], tone: "purple", weight: "thin" }, { text: "Ben's first", at: [2.2, 1.49], tone: "purple" }, { arrow: [[0, 0], [-1.2, 1.6]], tone: "purple", weight: "thin" }, { text: "Ben's second", at: [-1.2, 1.74], tone: "purple" },
        { angle: [[1, 0], [0, 0], [1.76, 1.32]], label: "θ", is: 37 }, { arrow: [[0, 0], [1, 0]], tone: "orange", label: "x", side: "below" }, { arrow: [[1, 0], [1, 2]], tone: "orange", label: "y", side: "left" }, { dot: [0, 0] }, { dot: [1, 2], size: 1.8, label: "stone", side: "right" },
      ],
    } },
    { kind: "work", title: "First the walk to the east", body: ["Let this walk be 10 m long, and let Ben be turned by 37°. In the sketch it is the orange arrow, and Ben's two directions are purple."], sketch: {
      kind: "free", shows: "The walk to the east is the long side of a right-angled triangle. One short side runs along Ben's first direction, which is turned to the left by 37 degrees. The other leads from there to the right, square to it, back to the end of the walk", points: { O: [0, 0], E: [10, 0], F: [6.4, 4.8] },
      parts: [
        { arrow: [[0, 0], [8.8, 6.6]], tone: "purple", weight: "thin", name: "first" }, { text: "his first", at: [10.55, 6.75], tone: "purple", name: "first" }, { arrow: [[0, 0], [-3.6, 4.8]], tone: "purple", weight: "thin", name: "second" }, { text: "his second", at: [-2.6, 5.4], tone: "purple", name: "second" },
        { line: "O F E", dash: true, tone: "quiet", name: "triangle" }, { angle: "O F E", tone: "quiet", name: "triangle" }, { angle: "E O F", label: "θ", is: 37, name: "angle" }, { arrow: "O E", tone: "orange", label: "10 m", side: "below", name: "walk" },
        { arrow: "O F", tone: "blue", label: "8 m", side: "above", name: "ahead" }, { arrow: "F E", tone: "gold", label: "6 m", side: "right", name: "side" }, { dot: "O" },
      ],
    }, lines: [
      { do: "Make it the long side of a right-angled triangle", why: "The short sides, dotted here, lie along Ben's two directions: he can get to the same place by going some way straight ahead, and then some way square to the side. The angle between the walk and his first direction is θ.", point: ["walk", "triangle", "angle"] },
      { do: "Straight ahead: 10 × 0.8 = 8 m", why: "The blue side is next to the angle, so it takes the cosine.", ask: "Which side of the triangle is next to the angle θ, and what does it take, the cosine or the sine?", point: ["+ahead", "angle", "walk"] },
      { do: "To his right: 10 × 0.6 = 6 m", why: "The gold side is across from the angle, so it takes the sine. It leads to his right, because he has turned away from east to the left.", point: ["+side", "angle", "walk"] },
      { do: "Along his second direction: −6 m", why: "His second direction runs to his left. The gold arrow goes against it, so it counts as minus.", point: ["side", "second"] },
      { do: "For any x: x cos θ along his first direction, and −x sin θ along his second", why: "This is the triangle from the circle, x times as large.", point: ["ahead", "side", "angle"] },
    ], end: "One of the two walks is done. It gives something to both of Ben's numbers." },
    { kind: "read", title: "Then the walk to the north", body: [
      "The second walk is y long and goes to the north. Ben's whole grid is turned by θ. So the angle between north and his second direction is θ again, just as it was between east and his first. It is the same triangle, given a quarter turn.",
      "This time the blue side, next to the angle, lies along his second direction. It takes the cosine: y cos θ. The gold side, across from the angle, runs along his first direction, and it takes the sine: y sin θ.",
      "Plus or minus? North lies between his two directions. Both arrows run along them and against neither, so both count as plus. For a walk of 5 m at 37°, as in the sketch, that is 4 m along his second direction and 3 m along his first.",
    ], sketch: {
      kind: "free", shows: "The walk to the north is the long side of a right-angled triangle. One short side runs along Ben's second direction, the other along his first", points: { O: [0, 0], N: [0, 5], G: [-2.4, 3.2] },
      parts: [
        { arrow: [[0, 0], [3.6, 2.7]], tone: "purple", weight: "thin", name: "first" }, { text: "his first", at: [3.2, 3.1], tone: "purple", name: "first" }, { arrow: [[0, 0], [-3.6, 4.8]], tone: "purple", weight: "thin", name: "second" }, { text: "his second", at: [-3.4, 5.2], tone: "purple", name: "second" },
        { angle: "O G N", tone: "quiet" }, { angle: "N O G", label: "θ", is: 37, name: "angle" }, { arrow: "O N", tone: "orange", label: "5 m", side: "right", name: "walk" }, { arrow: "O G", tone: "blue", label: "4 m", side: "left", name: "second part" }, { arrow: "G N", tone: "gold", label: "3 m", side: "above", name: "first part" }, { dot: "O" },
      ],
    } },
    { kind: "work", title: "Add up both walks", body: ["Now we collect what goes along the same direction. Then we test the result, because a formula like this is easily written down with a wrong sign. The sketch has both triangles in it. For the walk to the north it takes the gold side first this time, which makes no difference."], sketch: {
      kind: "free", shows: "The walk x to the east and the walk y to the north, each with its triangle along Ben's two directions", points: { O: [0, 0], X: [1, 0], P: [1, 1.25], F: [0.64, 0.48], G: [1.6, 0.45] },
      parts: [
        { line: [[0, 0], [1.6, 1.2]], tone: "purple", weight: "thin", name: "first" }, { text: "his first", at: [1.66, 1.29], tone: "purple", name: "first" }, { angle: "X O F", tone: "quiet" }, { arrow: "O X", tone: "orange", label: "x", side: "below", name: "walks" }, { arrow: "X P", tone: "orange", label: "y", side: "left", name: "walks" },
        { arrow: "O F", tone: "blue", label: "x cos θ", side: "above", name: "x cos" }, { arrow: "F X", tone: "gold", label: "x sin θ", side: "left", name: "x sin" }, { arrow: "X G", tone: "gold", label: "y sin θ", side: "below", name: "y sin" }, { arrow: "G P", tone: "blue", label: "y cos θ", side: "right", name: "y cos" }, { dot: "O" }, { dot: "P", size: 1.8, label: "stone", side: "above", name: "stone" },
      ],
    }, lines: [
      { do: "x′ = x cos θ + y sin θ", why: "Ben's first number: what the walk to the east gave along his first direction, plus what the walk to the north gave. These two arrows point the same way.", point: ["x cos", "y sin"] },
      { do: "y′ = y cos θ − x sin θ", why: "His second number, in the same way. The minus came from the walk to the east, which took him to his right. These two arrows point opposite ways. What is left of the longer one sticks out beyond his first direction, the purple line.", point: ["y cos", "x sin", "first"] },
      { do: "At 0°: x′ = x and y′ = y", why: "With no turn the cosine is 1 and the sine is 0, and Ben gets just what Ana has.", ask: "What should come out if Ben has not turned at all?" },
      { do: "x = 10, y = 0, 37°: x′ = 8 and y′ = −6", why: "A stone 10 m due east of them. His numbers are 10 × 0.8 = 8 and −10 × 0.6 = −6. The minus makes sense. He turned to the left, so the stone is now off to his right." },
      { do: "√(8² + 6²) = √100 = 10 m", why: "The distance to the stone is still 10 m. It has to be. You can measure it with a tape, and a tape knows nothing of grids." },
    ], end: "These two lines are the heart of the lesson. They say how numbers for the same thing change when the map is turned." },
    { kind: "read", title: "Any turn you like", body: [
      "Each of Ben's numbers is a mixture of both of Ana's. That is the new thing. When only the doors were different, every number was moved by the same amount. Turn the map, and east and north get mixed.",
      "And up? A height above the floor is the same for both, z′ = z, because he only turned level with the floor. Tilts mix the height in too.",
      "Any turn in space, however odd, can be made from a few simple turns like this one, done one after the other. Try it with a phone. Turn it flat on the table, then lift one edge, then turn it like a steering wheel. These three bring it into every position there is.",
      "And if Ben turns and also moves across the street, just do the two changes one after the other. First subtract the place of his door, then turn.",
    ] },
    { kind: "try", title: "Turn the map, keep the arrow", body: ["An arrow goes 4 m east and 3 m north. The graph shows the two numbers Ben gets for it, for every angle he might turn. Change the angle to read off. What stays the same?"],
      demo: { plot: "turnaxes" },
      saw: "The two numbers swing up and down, and at some angles one of them is negative. But the length is always 5 m. At about 37° Ben is facing along the arrow, so his first number is 5 and his second is 0. The arrow did nothing. Only the description changed." },
    { kind: "number", question: "On Ana's map a walk is 7 m east and 24 m north. On Ben's turned map, the first number for the same walk is 15 m. The second is positive. What is it?", answer: 20, unit: "m", hint: "The length is the same for both. 7² + 24² = 625.", why: "15² + y′² = 625, so y′² = 400 and y′ = 20 m. Both agree that the walk is 25 m long." },
    { kind: "read", title: "Newton's law survives the turn", body: [
      "Back to our question. For Ana, the force has a part to the east and one to the north, and Newton's law holds for each: Fx = m ax and Fy = m ay. (The letter x or y at the end tells you which part is meant.) What does Ben find?",
      "His numbers for the acceleration follow our two lines, because an acceleration is made from steps and times, and steps are what we made the lines for.",
      "And the force? A force is no walk, so this must be tried out. Pull a sled with one rope, 5 N in a slanted direction. Then pull it with two ropes at once, 4 N to the east and 3 N to the north. The sketch looks down on it. The sled cannot tell the difference. Experiments show that a push can be split along two directions just like a walk. So the same recipe turns Ana's numbers for the force into Ben's.",
    ], sketch: {
      after: 2, kind: "pair", names: ["One rope", "Two ropes"], alt: "A sled seen from above, twice. One rope pulls it with 5 N in a slanted direction, up to the right. Or two ropes pull it at once, one with 4 N to the right and one with 3 N up.",
      left: { kind: "free", shows: "A sled seen from above with one rope", parts: [{ line: [[-1.3, 0.62], [1.3, 0.62]], weight: "thick", name: "sled" }, { line: [[-1.3, -0.62], [1.3, -0.62]], weight: "thick", name: "sled" }, { line: [[-1.05, -0.85], [-0.45, -0.85], [-0.45, 0.85], [-1.05, 0.85]], closed: true, fill: true, tone: "gold", weight: "thin", name: "sled" }, { line: [[-0.3, -0.85], [0.3, -0.85], [0.3, 0.85], [-0.3, 0.85]], closed: true, fill: true, tone: "gold", weight: "thin", name: "sled" }, { line: [[0.45, -0.85], [1.05, -0.85], [1.05, 0.85], [0.45, 0.85]], closed: true, fill: true, tone: "gold", weight: "thin", name: "sled" }, { arrow: [[0, 0], [4, 3]], tone: "orange", label: "5 N", side: "above" }] },
      right: { kind: "free", shows: "The same sled with two ropes", parts: [{ line: [[-1.3, 0.62], [1.3, 0.62]], weight: "thick", name: "sled" }, { line: [[-1.3, -0.62], [1.3, -0.62]], weight: "thick", name: "sled" }, { line: [[-1.05, -0.85], [-0.45, -0.85], [-0.45, 0.85], [-1.05, 0.85]], closed: true, fill: true, tone: "gold", weight: "thin", name: "sled" }, { line: [[-0.3, -0.85], [0.3, -0.85], [0.3, 0.85], [-0.3, 0.85]], closed: true, fill: true, tone: "gold", weight: "thin", name: "sled" }, { line: [[0.45, -0.85], [1.05, -0.85], [1.05, 0.85], [0.45, 0.85]], closed: true, fill: true, tone: "gold", weight: "thin", name: "sled" }, { arrow: [[0, 0], [0, 3]], tone: "gold", label: "3 N", side: "right" }, { arrow: [[0, 0], [4, 0]], tone: "blue", label: "4 N", side: "above" }] },
    } },
    { kind: "work", title: "Ben's law, line by line", body: ["We want to know if Ben's first part of the force is the mass times his first part of the acceleration."], lines: [
      { do: "Fx′ = Fx cos θ + Fy sin θ", why: "This is the recipe for the first number, with the parts of the force in the place of x and y." },
      { do: "Fx′ = m ax cos θ + m ay sin θ", why: "Now put in Ana's two equations: Fx is m ax, and Fy is m ay." },
      { do: "Fx′ = m (ax cos θ + ay sin θ)", why: "The m stands in both pieces, so we can take it out in front of a bracket. It is the same m for Ana and Ben, since turning a map does not make anything heavier." },
      { do: "Fx′ = m ax′", why: "The bracket is the recipe once more, now for the acceleration. So it is just Ben's first part of the acceleration, ax′.", ask: "You have seen the bracket before. What is it?" },
      { do: "Fy′ = m ay cos θ − m ax sin θ = m ay′", why: "His second part works out the same way, with the second line of the recipe." },
      { do: "2 kg, 3 N east, 4 N north, 37°: Fx′ = 3 × 0.8 + 4 × 0.6 = 4.8 N", why: "Try it. Ana finds 3 / 2 = 1.5 and 4 / 2 = 2 m/s². So for Ben ax′ = 1.5 × 0.8 + 2 × 0.6 = 2.4 m/s². And 2 × 2.4 is 4.8." },
    ], end: "Ben finds Newton's law too, with his own numbers in it. Nobody can say that the law was made for Ana's way of facing and not for his." },
    { kind: "read", title: "To be turned, and to be turning", body: [
      "Notice what we did not say. Ben has turned once and then stands still. In our sums θ was one fixed number.",
      "If he keeps turning, like someone on a merry-go-round, he can tell. A stone that lies quietly on the ground seems to him to run around in circles. We know from the planets that going in a circle takes a pull toward the middle. But nothing pulls the stone that way. So for him Newton's law does not fit, and he knows that he is the one who turns.",
      "In Paris in 1851, Léon Foucault hung a long pendulum in a tall hall, and its line of swing crept around, once in about 32 hours. It showed that the floor under it was turning, without a look at the sky. For nothing there could have turned the swing. The Earth pulls the weight down, and the wire pulls it along itself. Neither of them pushes it sideways, out of its line.",
      "(At the North Pole the floor would go around under the pendulum once a day, like a record on its player. Nearer to the equator it turns more slowly in this way, and on the equator not at all.)",
    ] },
    { kind: "read", title: "Arrows", body: [
      "A step has a size and a direction. So do a velocity and a force. We draw these as arrows and call them vectors. The length of the arrow shows the size: 1 cm for each newton, say.",
      "Temperature is different: it is only a number, the same for Ana and Ben. So is mass. Such a number is called a scalar.",
      "On any one map an arrow is written as three numbers, called its parts or components: so much east (blue), so much north (gold), so much up (green). For an arrow level with the ground, the third one is zero, and we leave it out.",
    ], sketch: {
      after: 2, kind: "free", shows: "An arrow that rises from the ground, and its three parts, one after the other: to the east, to the north and up", view: { turn: 24, lift: 24 }, points: { O: [0, 0, 0], E: [3, 0, 0], N: [3, 2.6, 0], T: [3, 2.6, 2.2] },
      parts: [
        { line: [[0, 0, 0], [3, 0, 0], [3, 2.6, 0], [0, 2.6, 0]], closed: true, fill: true, tone: "quiet", weight: "none", name: "ground" }, { arrow: "O E", tone: "blue", label: "east", side: "below" }, { arrow: "E N", tone: "gold", label: "north", side: "right" },
        { line: "O N", dash: true, tone: "quiet" }, { arrow: "N T", tone: "green", label: "up", side: "right" }, { arrow: "O T", tone: "orange", weight: "thick", label: "arrow", side: "above" }, { dot: "O" },
      ],
    } },
    { kind: "read", title: "What makes it an arrow", body: [
      "But not every list of three numbers is a vector. It must change in the same way as a step does when you turn the map. That is the real test.",
      "Take a list that fails. You have 10 apples and 0 pears. Turn your map by 37°. If this were an arrow, you would now have 8 apples and −6 pears. You still have 10 apples. The two numbers have nothing to do with directions, so they do not mix.",
      "A push of 10 N to the east passes the test. On the turned map it is 8 N forward and 6 N to the right, and if you measure with two spring scales along these two lines, this is what they show.",
    ] },
    { kind: "ask", question: "Which of these is a vector?", answer: 2, options: [
      { text: "The number on a car's speedometer", why: "It says how fast, but not which way. Speed is only the length of the velocity arrow." },
      { text: "A room's temperature, air pressure and humidity, written as three numbers", why: "Three numbers, yes. But turn your map and none of them changes, and certainly not the way the parts of a step do." },
      { text: "The wind at a place", why: "Right. It has a strength and a direction, and its east and north parts mix in the usual way when you turn the map." },
    ] },
    { kind: "read", title: "Where does an arrow belong?", body: [
      "An arrow is not tied to a place. A push of 3 N to the east is the same vector in your kitchen and in mine, so you may slide arrows about on the paper as you like. (Where a push acts can matter too, as when you open a door. That is a separate fact, and it gets its own lesson.)",
      "One case needs care. The arrow from your door to the cart depends on whose door you start from: orange from Ana's, purple from Ben's. The arrow from where the cart was to where it is now, the green one, does not. It was 20 m long for Ana and for Ben.",
      "So it is steps that are true vectors, and what is made from them: a velocity is a step divided by a time, and an acceleration is a change of velocity divided by a time.",
    ], sketch: {
      after: 1, kind: "free", shows: "The street with the two doors. The cart has moved from 130 m to 150 m, counted from Ana's door. From Ana's door and from Ben's an arrow runs to each of the two places. The step of the cart is one arrow of 20 m", parts: [
        { ground: [[-17, 0], [168, 0]] }, { line: [[-6, 0], [-6, 22], [6, 22], [6, 0]], fill: true, tone: "orange", label: "Ana", side: "above", name: "Ana" }, { line: [[94, 0], [94, 22], [106, 22], [106, 0]], fill: true, tone: "purple", label: "Ben", side: "above", name: "Ben" },
        { line: [[123, 4], [137, 4], [137, 13], [123, 13]], closed: true, dash: true, tone: "quiet", name: "was" }, { line: [[143, 4], [157, 4], [157, 13], [143, 13]], closed: true, fill: true, tone: "gold", name: "is" }, { circle: [146, 3], r: 2.6, name: "is" }, { circle: [154, 3], r: 2.6, name: "is" },
        { arrow: [[130, 22], [150, 22]], tone: "green", label: "20 m", side: "above", name: "step" }, { arrow: [[0, -20], [130, -20]], tone: "orange", label: "130 m", side: "above", name: "Ana's" }, { arrow: [[0, -37], [150, -37]], tone: "orange", label: "150 m", side: "above", name: "Ana's" },
        { arrow: [[100, -54], [130, -54]], tone: "purple", label: "30 m", side: "above", name: "Ben's" }, { arrow: [[100, -71], [150, -71]], tone: "purple", label: "50 m", side: "above", name: "Ben's" },
      ],
    } },
    { kind: "read", title: "Why bother with arrows?", body: [
      "Because if both sides of an equation are vectors, both change together when the map is turned. Say Ana finds that two arrows are equal, part by part. Ben mixes his numbers from hers, with the same cosine and the same sine for both arrows. Equal things, mixed in the same way, come out equal again.",
      "Write a law that way, and it is automatically true for people facing any other way. We need not go through all those lines each time, as we did for F = m a.",
      "Books print vectors in bold or put a small arrow on top. Here we say it in words.",
    ] },
    { kind: "read", title: "Adding, stretching, subtracting", body: [
      "To add two steps, walk one and then the other. Put the tail of the second arrow on the tip of the first. The sum goes from where you started to where you ended up.",
      "Walk them in the other order, the dotted way, and you arrive at the same place, along the other two sides of a parallelogram, a four-sided figure whose opposite sides are equal. Think of a park with such a shape: from one corner to the opposite one, you may go around by the left or by the right.",
      "Forces add this way too. Two ropes pulling on a boat do as much as one rope along the sum. That is a fact about nature, not only about drawing. Somebody had to pull with two ropes, and then with one, and compare.",
    ], sketch: { after: 1, kind: "arrows", arrows: [{ label: "first", to: [4, 0.8] }, { label: "second", to: [1.4, 2.6] }], chain: true, both: true, sum: "sum" } },
    { kind: "try", title: "Add two arrows", body: ["A is 4 long and B is 3 long. Turn B and watch the length of the sum. What are the largest and smallest totals you can make?"], demo: { widget: "vectors" },
      saw: "From 7, when they line up, down to 1, when they oppose. At a right angle it is exactly 5. For arrows, 4 plus 3 can be anything from 1 to 7." },
    { kind: "read", title: "Add part by part", body: [
      "In numbers it is easier still: add the east parts, add the north parts, add the up parts. Say the first walk is 10 m east, and the second is 5 m east and 10 m north. Together that is 10 + 5 = 15 m east and 0 + 10 = 10 m north. The east parts lie end to end along the bottom of the sketch. What you walk north does not change how far east you are.",
      "Does Ben get the same arrow when he adds his own numbers? He does, because a turn mixes the parts of the sum in the same shares as the parts of each arrow. Take 0.8 of 10 and 0.8 of 5, and you have 8 + 4 = 12. Take 0.8 of 15, and that is 12 as well.",
      "So you may add arrows on any map you like. The tip-to-tail picture and the numbers always tell the same story.",
    ], sketch: {
      after: 1, kind: "free", shows: "Two walks tip to tail. The first leads 10 m east. The second leads 5 m east and 10 m north. The sum ends 15 m east and 10 m north of the start", points: { O: [0, 0], A: [10, 0], C: [15, 0], S: [15, 10] },
      parts: [
        { line: "A C", dash: true, tone: "gold", label: "5 m", side: "below" }, { line: "C S", dash: true, tone: "gold", label: "10 m", side: "right" }, { arrow: "O A", tone: "blue", label: "10 m", side: "below", name: "first" }, { arrow: "A S", tone: "gold", label: "second", side: "left", name: "second" },
        { arrow: "O S", tone: "orange", weight: "thick", label: "sum", side: "above" }, { dot: "O" },
      ],
    } },
    { kind: "work", title: "Going deeper: Ben adds the same two walks", body: ["Ana has 15 m east and 10 m north for the sum of the two walks. Ben stands turned by 37° and uses only his own numbers. Let us see where he ends up."], lines: [
      { do: "First walk: 8 and −6", why: "He takes our two lines with x = 10 and y = 0. This is the stone from before." },
      { do: "Second walk: 5 × 0.8 + 10 × 0.6 = 10 and 10 × 0.8 − 5 × 0.6 = 5", why: "The same two lines, with x = 5 and y = 10." },
      { do: "Ben's sum: 8 + 10 = 18 and −6 + 5 = −1", why: "He adds first number to first number, and second to second. He never asks Ana for hers." },
      { do: "Turn Ana's sum: 15 × 0.8 + 10 × 0.6 = 18 and 10 × 0.8 − 15 × 0.6 = −1", why: "The same 18 and −1. So the two have added up to the same arrow.", ask: "How can we check that Ben's 18 and −1 are the same arrow as Ana's 15 and 10?" },
    ], end: "Add first and then turn, or turn first and then add: the result is the same." },
    { kind: "read", title: "Longer, backward, and the difference", body: [
      "Multiply an arrow by 2 and it gets twice as long, in the same direction. Each of its parts doubles. Multiply by −1 and it points the other way: 3 m east becomes −3 m east, and that is 3 m west.",
      "To subtract, add the reversed arrow. If A and B start at the same point, B − A is the arrow from the tip of A to the tip of B. It is what you must add to A to get B.",
      "Say A goes 2 m east and 1 m north, and B goes 5 m east and 5 m north. Subtract part by part, and B − A is 3 m east and 4 m north, the dotted lines. Check it: 2 + 3 = 5 and 1 + 4 = 5. That is B.",
      "Every change is such a difference, the new minus the old. In a moment we need it for velocities.",
    ], sketch: {
      after: 2, kind: "free", shows: "Two arrows A and B from one point, and the arrow B − A from the tip of A to the tip of B. It goes 3 m east and 4 m north", points: { O: [0, 0], A: [2, 1], B: [5, 5], C: [5, 1] },
      parts: [
        { line: "A C", dash: true, tone: "quiet", label: "3 m", side: "below" }, { line: "C B", dash: true, tone: "quiet", label: "4 m", side: "right" }, { arrow: "O A", tone: "blue", label: "A", side: "below" }, { arrow: "O B", tone: "gold", label: "B", side: "above" },
        { arrow: "A B", tone: "orange", weight: "thick", label: "B − A", side: "right" }, { dot: "O" },
      ],
    } },
    { kind: "number", question: "You walk 5 m east, then 8 m north, then 1 m east. How far are you from where you started?", answer: 10, unit: "m", hint: "Add the east parts first. Then the total east and the total north are at a right angle, so use Pythagoras.", why: "East 5 + 1 = 6 m and north 8 m. √(36 + 64) = √100 = 10 m. The order of the three walks makes no difference." },
    { kind: "read", title: "Velocity and acceleration are arrows", body: [
      "Take a moving thing and draw the arrow from where it is now to where it is a moment later. Divide that small step by the small time. A step is a vector and time is a plain number, so the result is a vector too: the velocity, v. If a boat gets 6 m farther east and 8 m farther north in 2 seconds, that is 3 m/s east and 4 m/s north.",
      "The velocity points along the path, because a very small step lies along the path. The long step in the sketch cuts across the bend. The shorter the step, the closer it keeps to the path. The parts of v are what you expect: vx is how fast x changes, and the same for y and z.",
      "Do it once more. Take the velocity now and the velocity a moment later, subtract the arrows, and divide by the time. That is the acceleration:",
      "a = change of v ÷ time",
    ], sketch: {
      after: 1, kind: "free", shows: "A thing on a bent path. Two steps start from where it is now: a long one that cuts far across the bend, and a shorter one that stays closer to the path. The velocity v points along the path itself", points: { here: [0.029, 0.418], far: [4.5, 2.598], near: [1.237, 2.427], v: [0.377, 2.893] },
      parts: [
        { arc: [3, 0], r: 3, from: 28, to: 200, tone: "quiet", weight: "thick", name: "path" }, { text: "path", at: [3, 2.68], tone: "quiet", name: "path" }, { arrow: "here far", tone: "blue", label: "long step", side: "below" }, { arrow: "here near", tone: "gold", name: "shorter" }, { text: "shorter", at: [1.62, 1.86], tone: "gold", name: "shorter" },
        { arrow: "here v", tone: "orange", weight: "thick", label: "v", side: "left" }, { dot: "far", size: 1.2 }, { dot: "near", size: 1.2 }, { dot: "here", size: 1.6, label: "now", side: "left" },
      ],
    } },
    { kind: "work", title: "An acceleration from two arrows", body: ["A puck slides over the ice at 4 m/s to the east. Two seconds later it moves at 3 m/s to the north, because something has pushed it all the while. What was its acceleration, on average?"], sketch: {
      kind: "free", shows: "The old velocity, 4 m/s to the east, and the new one, 3 m/s to the north, from one point. The change runs from the tip of the old to the tip of the new, up to the left", points: { O: [0, 0], old: [4, 0], new: [0, 3], corner: [4, 3] },
      parts: [
        { arrow: "O old", tone: "blue", label: "old, 4 m/s", side: "below", name: "old" }, { arrow: "O new", tone: "gold", label: "new, 3 m/s", side: "left", name: "new" }, { arrow: "corner new", dash: true, tone: "quiet", weight: "thin", label: "4 m/s to the west", side: "above", name: "west" },
        { arrow: "old corner", dash: true, tone: "quiet", weight: "thin", label: "3 m/s\nto the north", side: "right", name: "north" }, { arrow: "old new", tone: "orange", weight: "thick", label: "change", side: "above", name: "change" }, { dot: "O" },
      ],
    }, lines: [
      { do: "Draw both velocities from one point", why: "We may slide them there, because an arrow is not tied to a place. The change is the arrow between their tips, from the old one to the new one.", point: ["old", "new", "+change"] },
      { do: "Change east: 0 − 4 = −4 m/s", why: "New minus old. At the end it no longer moves east at all. The minus means to the west.", ask: "The eastward part was 4 and is now 0. What is its change?", point: ["+west", "change"] },
      { do: "Change north: 3 − 0 = 3 m/s", why: "Again new minus old.", point: ["+north", "change"] },
      { do: "Divide by 2 s: −2 m/s² east and 1.5 m/s² north", why: "This is the acceleration, change of v ÷ time, part by part.", point: ["change", "west", "north"] },
      { do: "Its size: √(2² + 1.5²) = √6.25 = 2.5 m/s²", why: "The parts are at a right angle, so Pythagoras gives the length." },
    ], end: "The acceleration points west and north, though the puck never moved west for a moment. So it can point in any direction, not only along the path. It points the way the velocity is changing." },
    { kind: "read", title: "One law that says three things", body: [
      "Now Newton's law can be written as it should be. The force is an arrow, the acceleration is an arrow, and the mass is a plain number that only makes an arrow longer or shorter.",
      "So F = m a says that the acceleration points exactly where the total force points. It does not say that the motion goes that way. The puck was pushed north and west, and it moved north and east. The sketch shows its path over the ice, for a steady push. The orange arrows, the push, are the same everywhere. The blue ones, the velocity, lie along the path, and the push turns them bit by bit.",
      "And two arrows are equal only if all their parts are. So when we write F = m a with arrows, we are saying three things at once: Fx = m ax, Fy = m ay and Fz = m az.",
    ], sketch: {
      after: 2, kind: "free", shows: "The path of the puck, seen from above. It starts to the east, bends to the left, and ends to the north. At three places on it the push points the same way, up to the left. The velocity lies along the path, first to the right, then up to the right, at last straight up", points: { start: [0, 0], half: [3, 0.75], end: [4, 3] },
      parts: [
        { line: ["start", [1.44, 0.12], [2.56, 0.48], [3.36, 1.08], [3.84, 1.92], "end"], smooth: true, dash: true, tone: "quiet", name: "path" },
        { arrow: ["start", [1.6, 0]], tone: "blue", label: "velocity", side: "below", name: "velocity" }, { arrow: ["half", [3.8, 1.35]], tone: "blue", name: "velocity" }, { arrow: ["end", [4, 4.2]], tone: "blue", name: "velocity" },
        { arrow: ["start", [-1.2, 0.9]], tone: "orange", label: "push", side: "right", name: "push" }, { arrow: ["half", [1.8, 1.65]], tone: "orange", name: "push" }, { arrow: ["end", [2.8, 3.9]], tone: "orange", name: "push" }, { dot: "start", size: 1.4 }, { dot: "half", size: 1.4 }, { dot: "end", size: 1.4 },
      ],
    } },
    { kind: "ask", question: "A ball hits a wall straight on at 5 m/s and bounces straight back at 5 m/s. How large is the change in its velocity?", answer: 2, options: [
      { text: "0 m/s, since the speed is the same", why: "The speed is the same, but the arrow has turned right around. If nothing had changed, the ball would still be going into the wall." },
      { text: "5 m/s, the speed it got back", why: "That would be the change from standing still to 5 m/s. The wall had to stop the ball first." },
      { text: "10 m/s, away from the wall", why: "Right. Count away from the wall as plus. Then the change is 5 − (−5) = 10 m/s. The wall first takes away 5 and then gives 5 the other way." },
    ] },
    { kind: "ask", question: "A car goes around a bend at a steady 20 m/s. Is it accelerating?", answer: 0, options: [
      { text: "Yes, its velocity arrow is turning", why: "Right. Same length, new direction, so the arrow has changed. That takes a sideways force from the road." },
      { text: "No, its speed is steady", why: "Speed is only the arrow's length. Turning it is a change too." },
      { text: "Only if it brakes", why: "Braking shortens the arrow. Turning it also counts." },
    ] },
    { kind: "read", title: "How much acceleration does a turn take?", body: [
      "So turning is acceleration, even when the speed stays the same. How much is it? Think of a toy train that goes around a circle of radius R at a steady speed v. We look at a short moment, find the change of its velocity arrow, and divide by the time.",
      "In that moment the train moves through a small angle θ, seen from the center. We count it in radians. Once around is 2π radians, and the way once around is 2π R. A tenth of the angle is a tenth of the way. So a piece of a circle is R θ long: radius times angle. That is what radians are good for.",
      "Two things turn in this moment. One is the line from the center to the train, like the hand of a clock. The other is the velocity arrow v. It always lies along the track, at a right angle to that line, like the two arms of a carpenter's square. So if the line turns through θ, the arrow turns through θ as well.",
    ], sketch: {
      after: 2, kind: "turn", angle: 40, labels: { radius: "R", angle: "θ", path: "R θ", before: "v", after: "v" }, also: [{ angle: ["center", "start", [1, 4]], tone: "quiet" }, { angle: ["center", "end", [3.3372, 2.4214]], tone: "quiet" }], rough: "The angle is drawn much too large.",
    } },
    { kind: "work", title: "A turn in numbers", body: ["Let the radius be R = 10 m and the speed v = 5 m/s. Watch the train while it moves through 0.1 radians, which is about 6 degrees. The sketch shows this small angle in its true size, on the left for the track and on the right for the velocity."], sketch: {
      kind: "free", shows: "Two narrow slices with the same angle of 0.1 radians. The first is a piece of the round track: two radii of 10 m and 1 m of path. The second is made of the two velocities, drawn from one point: both are 5 m/s long, and 0.5 m/s lies between their tips. The train goes up on the page, and the change points to the left, to the center", points: { center: [0, 0], A: [10, 0], B: [9.95, 0.998], V: [14.6, -1.2], old: [14.6, 6.8], new: [13.801, 6.76] },
      parts: [
        { line: "center A", label: "R = 10 m", side: "below", name: "radius" }, { line: "center B", name: "radius" }, { dot: "center", label: "center", side: "above", name: "center" }, { arc: "center", r: 10, from: 0, to: 5.730, tone: "blue", weight: "thick", label: "1 m", side: "above", name: "path" },
        { arrow: "V old", tone: "gold", label: "5 m/s", side: "right", name: "velocities" }, { arrow: "V new", tone: "gold", name: "velocities" }, { arrow: "old new", tone: "orange", label: "0.5 m/s", side: "above", name: "change" },
      ],
    }, lines: [
      { do: "Piece of path: 10 × 0.1 = 1 m", why: "Radius times angle.", point: ["path", "radius"] },
      { do: "Time: 1 / 5 = 0.2 s", why: "It does 5 m in each second, so 1 m takes a fifth of a second." },
      { do: "Change of velocity: 5 × 0.1 = 0.5 m/s", why: "Draw the old and the new velocity from one point. The arrow is 5 long and turns through 0.1. So its tip runs along a piece of a circle too, one of radius 5, and again it is radius times angle. (Strictly, the change is the straight arrow from tip to tip, and that is 0.4998. With a smaller angle the two agree even better.)", ask: "The velocity arrow is 5 long and turns through 0.1 radians. How far does its tip move?", point: ["velocities", "+change"] },
      { do: "Acceleration: 0.5 / 0.2 = 2.5 m/s²", why: "Change of velocity divided by time.", point: ["change"] },
    ], end: "The train never gets faster, and still its velocity changes by 2.5 m/s in every second." },
    { kind: "read", title: "To the center", body: [
      "Which way does this acceleration point? In a tiny turn the tip of the velocity arrow moves at a right angle to that arrow, toward the inside of the curve. And the velocity is at a right angle to the line from the center. So the acceleration points straight to the center.",
      "Take a car that drives north and bends to the left. In a moment its velocity will point a little to the west of north. So the change points west, and that is where the center of the bend is.",
      "Now the same sum with letters, so that it holds for every circle.",
    ], sketch: {
      after: 1, kind: "free", shows: "A car seen from above. It drives north and bends to the left around a center to the west. Its velocity now points north. A moment later it points a little to the west, and the change between the two points west, toward the center", points: { car: [0, 0], center: [-5, 0], now: [0, 3.4], later: [-0.823, 3.299] },
      parts: [
        { arc: "center", r: 5, from: -24, to: 66, dash: true, tone: "quiet", name: "road" }, { line: "center car", tone: "quiet", weight: "thin", name: "radius" }, { dot: "center", label: "center", side: "below" }, { thing: "car-above", at: "car", size: 0.75, turn: 90, tone: "blue", name: "car" },
        { arrow: "car now", tone: "blue", label: "now", side: "right" }, { arrow: "car later", tone: "gold", label: "a moment later", side: "left", name: "later" }, { arrow: "now later", tone: "orange", weight: "thick", label: "change", side: "above" },
      ],
    } },
    { kind: "work", title: "A turn in letters", body: ["The same moves in the same order. The speed is v, the radius R, the small angle θ. On the right of the sketch, the old and the new velocity start from one point."], sketch: {
      kind: "turn", angle: 40, show: ["radius", "angle", "path", "before", "after", "change"], labels: { radius: "R", angle: "θ", path: "R θ", before: "v", after: "v", change: "v θ" }, rough: "The angle is drawn much too large.",
    }, lines: [
      { do: "Piece of path R θ, and time R θ / v", why: "Radius times angle, and then distance divided by speed.", point: ["path", "radius", "angle"] },
      { do: "Change of velocity: v θ", why: "The arrow is v long and turns through θ, so its tip moves by v θ.", point: ["before", "after", "angle", "+change"] },
      { do: "a = v θ ÷ (R θ / v) = v θ × v / (R θ)", why: "Change of velocity divided by time. To divide by a fraction, turn it over and multiply. Dividing by a half, for example, is the same as taking it twice.", point: ["change", "path"] },
      { do: "a = v² / R", why: "The angle cancels. That is a good sign, since we chose the small angle ourselves, and the acceleration cannot depend on our choice. The numbers fit too: 5² / 10 = 2.5 m/s².", ask: "What stands both above and below the line?" },
    ], end: "In words: speed squared, divided by the radius. The speed comes in twice. A faster train has a longer arrow to turn, and it turns it in less time. The lesson on gravity found the same formula by another road, from how far a planet falls." },
    { kind: "read", title: "Any curve, any speed", body: [
      "Such an acceleration needs a force. By F = m a it is m v² / R, toward the center. For a train the rails supply it, for a stone on a string the string.",
      "If the speed changes as well, the acceleration has two parts at right angles. The part along the path, gold in the sketch, is how fast the speed grows or drops. It makes the velocity arrow longer or shorter. The part across it, purple, is v² / R. It turns the arrow. Pythagoras puts the two together.",
    ], sketch: {
      after: 1, kind: "free", shows: "A car seen from above, in a bend to the left, while it gets faster. One part of its acceleration points ahead, along the path. The other, v² / R, points to the left, straight to the center of the bend. The whole acceleration is the slanted arrow of the two", points: { car: [0, 0], center: [-5, 0], ahead: [0, 2.3], across: [-3, 0], whole: [-3, 2.3] },
      parts: [
        { arc: "center", r: 5, from: -24, to: 50, dash: true, tone: "quiet", name: "road" }, { line: "center car", tone: "quiet", weight: "thin", name: "radius" }, { dot: "center", label: "center", side: "below" }, { line: "ahead whole across", dash: true, tone: "quiet", weight: "thin", name: "whole" }, { thing: "car-above", at: "car", size: 0.75, turn: 90, tone: "blue", name: "car" },
        { arrow: "car ahead", tone: "gold", label: "along", side: "right" }, { arrow: "car across", tone: "purple", label: "v² / R", side: "below", name: "across" }, { arrow: "car whole", tone: "orange", weight: "thick", label: "both", side: "above", name: "whole" },
      ],
    } },
    { kind: "read", title: "A circle for every bend", body: [
      "What if the path is no circle? Any curved path can be treated this way. A short piece of it is nearly a piece of some circle, dotted in the sketch, and R is the radius of that circle: small in a sharp bend, large in a gentle one. On a straight road R grows without limit, and v² / R goes to zero, as it should.",
    ], sketch: {
      after: 1, kind: "free", shows: "A road with a gentle bend and a sharp bend. A large circle fits the gentle one, and a small circle fits the sharp one", points: { big: [0, 5], low: [0, 0], small: [4.114, 0.097], rim: [4.814, 1.31] },
      parts: [
        { arc: "big", r: 5, from: 182, to: 358, dash: true, tone: "blue", name: "large" }, { circle: "small", r: 1.4, dash: true, tone: "gold", name: "small" }, { arc: "big", r: 5, from: -124, to: -50, weight: "thick", name: "road" }, { arc: "small", r: 1.4, from: 130, to: -40, weight: "thick", name: "road" },
        { line: "big low", tone: "blue", label: "large R", side: "left", name: "large" }, { dot: "big", tone: "blue", name: "large" }, { line: "small rim", tone: "gold", name: "small" }, { dot: "small", tone: "gold", name: "small" }, { text: "small R", at: [4.114, -1.7], tone: "gold", name: "small" },
      ],
    } },
    { kind: "try", title: "Feel the squared speed", body: ["The string supplies the force m v² / R. Note the pull, then double the speed. After that, go back and halve the length of the string."],
      demo: { module: "circular", params: { speed: 4, radius: 2, mass: 0.5 }, sliders: ["speed", "radius", "mass"] },
      saw: "The pull is 4 N at first. At 8 m/s it is 16 N, four times as much. At 4 m/s with a 1 meter string it is 8 N. You turn a tighter curve, so the velocity arrow swings around faster." },
    { kind: "number", question: "A car goes at 20 m/s around a bend of radius 100 m, and at the same time it brakes at 3 m/s². How large is its total acceleration?", answer: 5, unit: "m/s²", hint: "The part across the path is v² / R. The two parts are at right angles.", why: "20² / 100 = 4 m/s² toward the center and 3 m/s² backward. √(16 + 9) = 5 m/s². The tires must hold against the whole of it, which is why braking in a bend is risky." },
    { kind: "read", title: "Multiplying two arrows", body: [
      "Some things are plain numbers, such as an energy. A push and a step are arrows, and together they hand over an energy. Is there a way to multiply two arrows and get a plain number that Ana and Ben agree on? Multiply matching parts and add:",
      "A · B = Ax Bx + Ay By + Az Bz",
      "This is called the dot product, or scalar product. Read it as “A dot B”.",
      "Say A has the parts 3 and 4, and B has 2 and 1, all level with the ground. Then the dot product is 3 × 2 + 4 × 1 = 10. East goes with east and north with north. The third parts are zero and add nothing.",
    ] },
    { kind: "work", title: "Going deeper: does Ben get 10 as well?", body: ["Ben stands turned by 37° again. First he needs his own numbers for both arrows."], lines: [
      { do: "A for Ben: 3 × 0.8 + 4 × 0.6 = 4.8 and 4 × 0.8 − 3 × 0.6 = 1.4", why: "Our two lines, with x = 3 and y = 4." },
      { do: "B for Ben: 2 × 0.8 + 1 × 0.6 = 2.2 and 1 × 0.8 − 2 × 0.6 = −0.4", why: "The same with x = 2 and y = 1." },
      { do: "4.8 × 2.2 + 1.4 × (−0.4) = 10.56 − 0.56 = 10", why: "First part times first part, second times second, and add. None of his four numbers is the same as Ana's, and still it is 10.", ask: "Multiply his matching parts and add. What do you expect?" },
    ], end: "One case can be luck. The next step shows why it must be so for all arrows and all maps." },
    { kind: "work", title: "Why everybody agrees", body: ["Ben has other numbers for A and for B. Why must he get 10 all the same? The idea: everybody agrees on lengths, because a tape needs no map. If we can build the dot product out of lengths alone, everybody must agree on it too."], lines: [
      { do: "A · A = Ax² + Ay² + Az²", why: "Dot an arrow with itself and you get its length squared, by Pythagoras. For our A that is 9 + 16 = 25, and A is 5 long." },
      { do: "(Ax + Bx)² = Ax² + Bx² + 2 Ax Bx", why: "Now take the arrow A + B. Its first part is Ax + Bx, and its length squared needs the square of each part. Multiply out, just as you would with plain numbers: (3 + 2)² = 9 + 4 + 12 = 25.", ask: "Multiply out (3 + 2)². Which three pieces do you get?" },
      { do: "(A + B) · (A + B) = A · A + B · B + 2 A · B", why: "The second and third parts look the same. Add all three: the squares of A's parts make A · A, those of B's parts make B · B, and the mixed pieces make two times the dot product." },
      { do: "2 A · B = (A + B) · (A + B) − A · A − B · B", why: "Bring the dot product to one side. All the other terms are lengths squared, so everyone must agree on A · B too." },
      { do: "50 − 25 − 5 = 20, and half of it is 10", why: "Check it on our arrows. A + B has the parts 5 and 5, so its length squared is 50. For A it is 25, for B it is 4 + 1 = 5." },
    ], end: "That is what we wanted: two arrows go in, and out comes one number that does not depend on the map." },
    { kind: "work", title: "What the dot product means", body: ["What does the number tell us? Since everybody gets the same number, use the map that makes it easiest."], sketch: {
      kind: "free", shows: "The arrow A lies along the first direction of the map. The arrow B starts at the same point and is turned by the angle θ. From the tip of B a dotted line drops square onto A and marks off the first part of B", points: { O: [0, 0], A: [5, 0], B: [2.185, 2.605], F: [2.185, 0] },
      parts: [
        { arrow: [[0, 0], [6.4, 0]], tone: "quiet", weight: "thin", name: "map" }, { text: "first", at: [7, 0], tone: "quiet", name: "map" }, { arrow: [[0, 0], [0, 2.9]], tone: "quiet", weight: "thin", name: "map" }, { text: "second", at: [0, 3.2], tone: "quiet", name: "map" },
        { arrow: "O A", tone: "blue", name: "A" }, { text: "A", at: [4.1, 0.4], tone: "blue", name: "A" }, { arrow: "O B", tone: "gold", label: "B", side: "above", name: "B" }, { angle: "A O B", label: "θ", name: "angle" },
        { line: "B F", dash: true, tone: "quiet", name: "part" }, { angle: "O F B", tone: "quiet", name: "part" }, { line: "O F", tone: "orange", weight: "thick", name: "part" }, { span: "O F", away: -16, tone: "orange", label: "B cos θ", name: "cos" },
      ],
    }, lines: [
      { do: "Turn the map so that A lies along the first direction", why: "We may choose any map we like. On this one A has only one part, its whole length, and nothing along the others.", point: ["A", "map"] },
      { do: "A · B = (length of A) × (first part of B)", why: "The sum shrinks to one term. The other parts of B are multiplied by zero. Its first part is the orange piece on A.", ask: "Ax Bx + Ay By + Az Bz: what is left of it when Ay and Az are zero?", point: ["A", "+part"] },
      { do: "First part of B: B cos θ", why: "Here θ is the angle between the two arrows, and the plain letter B stands for the length of B. That is the long side of a right-angled triangle, and the side along A is next to the angle. So it takes the cosine.", point: ["B", "angle", "part", "+cos"] },
      { do: "A · B = A B cos θ", why: "Put the two together, with the plain letter A for the length of A.", point: ["A", "part", "cos"] },
    ], end: "In words: the length of one, times the part of the other that lies along it. It is largest when they line up, where the cosine is 1. It is zero at a right angle, where the cosine is 0, and negative when they oppose, because then one goes against the other." },
    { kind: "read", title: "Both ways must agree", body: [
      "Check it on the last example, where A has the parts 3 and 4, and B has 2 and 1. Matching parts gave 10. Now by lengths. A has the length √(3² + 4²) = 5.",
      "Turn the map to lie along A. How far is that turn? A is the long side of a right-angled triangle, 5 long, with 3 next to the angle and 4 across from it. So the cosine of that turn is 3/5 = 0.6 and the sine is 4/5 = 0.8.",
      "By the first of our two lines, x cos θ + y sin θ, B's first part on that map is 2 × 0.6 + 1 × 0.8 = 2. It is the orange piece on A. And 5 × 2 = 10, as before.",
      "So use the parts when you know the parts, and A B cos θ when you know the lengths and the angle.",
    ], sketch: {
      after: 1, kind: "free", shows: "The arrow A, 3 to the east and 4 to the north, is the long side of a right-angled triangle. The arrow B, 2 to the east and 1 to the north, starts at the same point. A dotted line from its tip drops square onto A and marks off a piece of length 2", points: { O: [0, 0], A: [3, 4], B: [2, 1], C: [3, 0], F: [1.2, 1.6] },
      parts: [
        { line: "O C", dash: true, tone: "quiet", label: "3", side: "below" }, { line: "C A", dash: true, tone: "quiet", label: "4", side: "right" }, { angle: "C O A", name: "turn" }, { text: "turn", at: [1.1, 0.19], name: "turn" }, { arrow: "O A", tone: "blue", label: "A", side: "above" }, { arrow: "O B", tone: "gold", label: "B", side: "right" },
        { line: "B F", dash: true, tone: "quiet" }, { angle: "O F B", tone: "quiet" }, { line: "O F", tone: "orange", weight: "thick", label: "2", side: "left" }, { dot: "O" },
      ],
    } },
    { kind: "read", title: "What it is used for most", body: [
      "When a force moves a thing, it hands over energy: the force times the distance moved along that force. This is called work, and a whole lesson on it comes soon.",
      "Push a cart with 10 N to the east. If it rolls 3 m to the east, you have given it 10 × 3 = 30 joules. If it rolls 3 m to the north on its rails, your push does nothing for it: 0 joules. If it comes toward you, 3 m to the west, it is −30 joules. Your push has taken energy out, as a brake does.",
      "In between, only the part of the step that lies along the force counts, and that is the cosine. So in arrows work is just the dot product: W = F · d, with d the arrow of the step.",
    ] },
    { kind: "read", title: "Three arrows of length 1", body: [
      "Another useful trick is an arrow of length 1 along each direction of the map. They are called i, j and k. So i has the parts 1, 0 and 0, and j has 0, 1 and 0. Each dotted with itself gives 1, and with either of the others 0, because they are at right angles.",
      "So A · i is the first part of A. The 1 picks out Ax, and the zeros wipe out the rest. If you want to know how much of an arrow goes in some direction, dot it with an arrow of length 1 in that direction.",
      "And you can build any arrow from its parts: A = Ax i + Ay j + Az k. A walk of 3 m east and 4 m north is 3 i + 4 j: three times the first little arrow, then four times the second.",
    ], sketch: {
      after: 2, kind: "free", shows: "Three little arrows of length 1 at one corner: i to the east, j to the north, k up, each square to the other two. The walk A on the ground is three arrows i and then four arrows j long", alt: "Three little arrows of length 1 start at one corner: i to the east, j to the north and k up, each square to the other two. The walk A lies on the ground. Three arrows i, tip to tail, and then four arrows j lead to its tip.", view: { turn: 24, lift: 30 }, points: { O: [0, 0, 0], T: [3, 4, 0] },
      parts: [
        { arrow: [[1, 0, 0], [2, 0, 0]], tone: "blue", weight: "thin" }, { arrow: [[2, 0, 0], [3, 0, 0]], tone: "blue", weight: "thin" }, { arrow: [[3, 0, 0], [3, 1, 0]], tone: "gold", weight: "thin" }, { arrow: [[3, 1, 0], [3, 2, 0]], tone: "gold", weight: "thin" }, { arrow: [[3, 2, 0], [3, 3, 0]], tone: "gold", weight: "thin" }, { arrow: [[3, 3, 0], "T"], tone: "gold", weight: "thin" },
        { arrow: "O T", tone: "orange", label: "A", side: "above" }, { arrow: [[0, 0, 0], [1, 0, 0]], tone: "blue", label: "i", side: "below" }, { arrow: [[0, 0, 0], [0, 1, 0]], tone: "gold", label: "j", side: "right" }, { arrow: [[0, 0, 0], [0, 0, 1]], tone: "green", label: "k", side: "left" }, { dot: "O" },
      ],
    } },
    { kind: "number", question: "A force has parts 3 N east and 4 N north. It acts on a sled that moves 10 m east and 5 m south. How much work does it do?", answer: 10, unit: "J", hint: "South is minus north. Multiply matching parts and add.", why: "3 × 10 + 4 × (−5) = 30 − 20 = 10 joules. No angles were needed." },
    { kind: "ask", question: "Here are three made-up laws. Which one could hold for everybody, whichever way they face?", answer: 1, options: [
      { text: "The east part of the force on a thing equals its temperature", why: "Turn the map and the east part changes, but the temperature does not. So it could be true for one way of facing at most." },
      { text: "The force on a thing equals a fixed number times its velocity", why: "Right. There is an arrow on each side, and both change together when the map turns. Whether it is true is another matter, and only experiment can say. But turning the map cannot rule it out." },
      { text: "The energy that a push gives equals the east part of the push times the east part of the step", why: "That is only one piece of the dot product. Someone facing another way would get another number. With all the pieces added up it would be fine." },
    ] },
    { kind: "read", title: "Energy seen from a train", body: [
      "Here is what this can do. You know two laws by now: energy is conserved, and momentum is conserved. They look like two separate facts. We will now get the second one out of the first. All we need is that the laws are the same for everybody. This time one of the two people rides on a train that rolls along steadily, and the lesson on momentum told you that the laws hold there too.",
      "The energy of movement is ½ m v². Here v² is the speed squared, the length of the velocity arrow times itself, and that is the dot product v · v.",
      "Watch the same thing from a train with velocity u. As in the lesson on momentum, subtract the train's velocity. The thing's velocity is now v − u, so its energy is ½ m (v − u) · (v − u). That is another number than on the ground. But energy must be conserved on the train as well.",
    ] },
    { kind: "work", title: "Multiply it out", body: ["How does the energy on the train go together with the energy on the ground? Take one single thing of mass m first."], lines: [
      { do: "(v − u) · (v − u) = v · v − 2 u · v + u · u", why: "Dot products can be multiplied out like plain numbers, as we did for A + B. With plain numbers: (5 − 2)² = 25 − 20 + 4 = 9." },
      { do: "Times ½ m: ½ m v² − m (u · v) + ½ m u²", why: "Half of 2 is 1, so the middle piece has no number left in front." },
      { do: "½ m v² − u · (m v) + ½ m u²", why: "The mass is a plain number, so it can stand next to v. And m v is the momentum. It has turned up all by itself.", ask: "Look at the middle piece. Which old friend can you make out of m and v?" },
      { do: "m = 2 kg, v = 5 m/s, u = 2 m/s, all in one direction: 25 − 20 + 4 = 9 J", why: "Try it. On the ground the energy is ½ × 2 × 5² = 25 joules. Then 2 × (2 × 5) = 20, and ½ × 2 × 2² = 4. And directly: from the train the thing does 3 m/s, and ½ × 2 × 3² is 9." },
    ], end: "Three pieces: the energy on the ground, then the train's velocity dotted with the momentum, and last a piece in which only the mass and the train stand." },
    { kind: "work", title: "Compare before and after", body: ["Now let many things collide, bounce or stick together. We add up the energy of all of them, before and after."], lines: [
      { do: "On the ground: energy before = energy after, heat included", why: "Energy is conserved. Some of the movement may have turned into heat, and we count it." },
      { do: "On the train: energy before = energy after, with the same heat", why: "It must add up there too, since the laws are the same. And the heat is the same: how much warmer the things got can be read from a thermometer, and everybody reads the same number on it." },
      { do: "The first pieces, ½ m v², and the heat: they match", why: "Compare the two sums piece by piece. These are just what stands in the sum on the ground, and there it fits." },
      { do: "The last pieces: total mass × ½ u²", why: "Every thing has the same ½ u² behind its mass. The total mass never changes, and neither does the speed of the train. So these match too.", ask: "Add up ½ m u² for all the things. What does the sum depend on?" },
      { do: "So the middle piece must match: u · (total of all the m v)", why: "The whole sum fits, and so do the first and the last pieces. Then the middle one must not change either. It is u dotted with the total of all the m v." },
      { do: "Let the train go east, then north, then up: all three parts of the total stay the same", why: "Dotted with an arrow to the east, the total shows just its east part, times the speed of the train. That is the same before and after. And it must work out whichever way the train goes, since the collision does not care who watches. If all three parts stay the same, the whole arrow does." },
    ], end: "That total must be conserved. So if energy is conserved for everyone who moves steadily, momentum must be conserved as well. One conservation law follows from the other, as soon as you look at it from other trains." },
  ],
  recap: [
    "The laws are the same in every place and direction.",
    "A vector has a size and a direction, and its parts mix like those of a step when you turn the map.",
    "Add arrows tip to tail, or part by part. A change is a difference of two arrows.",
    "Turning is acceleration, even at steady speed: v² / R, toward the center.",
    "A · B = A B cos θ is a plain number that everybody agrees on.",
    "A law with arrows on both sides, or plain numbers on both sides, holds for people facing any way.",
    "What comes next: we know what a force does and how to add forces. The next lesson asks where they come from.",
  ],
};
