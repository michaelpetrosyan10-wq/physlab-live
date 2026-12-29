import type { Lesson } from "../types";

export const LESSON: Lesson = {
  slug: "vectors", title: "Vectors", question: "Do the laws of physics care where you stand?", minutes: 109,
  description: "Learn to work with arrows: adding them, splitting them into parts, and multiplying them, and see why physics works the same whichever way you face.",
  steps: [
    { kind: "read", title: "Turn the whole lab around", body: [
      "If you give a square tile a quarter turn while nobody's looking, no one will ever find out, because the turned tile looks just like the old one. We call that a symmetry of the tile. Snowflakes have symmetries too, but here's a stranger question. Do the laws of nature have any?",
      "You can't pick up a law and turn it, but you can turn an experiment and see whether it still gives the same result. Let a ball roll down a tilted board and time it. Say it takes 2 seconds. Now build the same thing across the street, facing some other way. As long as you moved everything that matters, the ball takes 2 seconds there too.",
      "The catch is in “everything that matters”, because it's surprisingly easy to leave something out.",
    ] },
    { kind: "ask", question: "Stand an hourglass up and the sand runs. Lay it on its side and the sand stops. Does that prove that space has a special direction?", answer: 1, options: [
      { text: "Yes, up is special everywhere", why: "Up is only special near a planet. Far out in space the sand wouldn't run no matter how you held the glass." },
      { text: "No, you turned the hourglass but not the Earth", why: "Right. The Earth pulls the sand down, so it's part of the machine. If you could turn both of them together, the sand would run just as before." },
      { text: "No, an hourglass is just not a precise instrument", why: "It isn't very precise, but that can't be the reason. The sand doesn't run a little differently, it stops completely, and something must be causing that." },
    ] },
    { kind: "read", title: "Laws without an address", body: [
      "It may sound too obvious to be worth saying that things work the same across the street. But it's a deep statement about nature. It says that empty space has no special place and no special direction, and you can't prove that by thinking about it. We believe it because every experiment so far has come out that way.",
      "It's also useful, because it tells us what a law is allowed to look like. Suppose someone claims that a spring pulls twice as hard when it points north. We can be suspicious right away, before testing a single spring, since a law like that would make north special.",
      "So here's a test we can put any law through. Two people watch the same thing happen, but they measure from different places, or they face different ways. Do they both find the same law? We'll try it on Newton's law, starting with the different places.",
    ] },
    { kind: "read", title: "Two people, two starting points", body: [
      "Ana and Ben live on the same street. Ana measures every distance from her own door, and Ben measures from his, which is a distance b farther along. If a cart is at x for Ana, then for Ben it's at",
      "x′ = x − b",
      "We read x′ as “x prime”, and it just means Ben's number for the same thing.",
      "Say b is 100 m and the cart is 130 m from Ana's door. The first 100 m only get you to Ben's door, so for him the cart is at 30 m. A cart at 60 m for Ana would be at −40 m for Ben, and the minus sign tells us it's on the near side of his door.",
      "So they disagree about where the cart is. Do they also disagree about how fast it's going?",
    ], sketch: {
      after: 3, kind: "free", shows: "A street with Ana's door, Ben's door 100 m farther on, and a cart that stands 130 m from Ana's door", parts: [
        { ground: [[-14, 0], [146, 0]] }, { line: [[-6, 0], [-6, 22], [6, 22], [6, 0]], fill: true, tone: "orange", label: "Ana", side: "above", name: "Ana" }, { line: [[94, 0], [94, 22], [106, 22], [106, 0]], fill: true, tone: "purple", label: "Ben", side: "above", name: "Ben" },
        { line: [[121, 5], [139, 5], [139, 15], [121, 15]], closed: true, fill: true, tone: "gold", name: "cart" }, { circle: [125, 3.6], r: 3, name: "cart" }, { circle: [135, 3.6], r: 3, name: "cart" },
        { arrow: [[0, -20], [130, -20]], tone: "orange", label: "x = 130 m", name: "x" }, { arrow: [[0, -40], [100, -40]], tone: "quiet", label: "b = 100 m", side: "below", name: "b" }, { arrow: [[100, -40], [130, -40]], tone: "purple", label: "x′ = 30 m", side: "below", name: "x′" },
      ],
    } },
    { kind: "work", title: "The two doors drop out", body: ["Newton's law is F = m a. If it's going to work for Ben, then his force, his mass and his acceleration have to fit together the same way Ana's do. Let's start with the motion."], lines: [
      { do: "Ana: from 130 m to 150 m in 4 seconds, 20 / 4 = 5 m/s", why: "Velocity is the change in position divided by the time it took." },
      { do: "Ben: from 30 m to 50 m in 4 seconds, 20 / 4 = 5 m/s", why: "Both of his positions are 100 m smaller than hers, but the change between them is the same, so he gets the same velocity.", ask: "What velocity does Ben get for the same cart?" },
      { do: "(x₂ − b) − (x₁ − b) = x₂ − x₁", why: "Here's the same thing with letters, where the cart goes from x₁ to x₂. We're subtracting two positions that both contain b, so b disappears." },
      { do: "Same velocity, and so the same acceleration", why: "Acceleration is how fast the velocity changes. If they agree on the velocity at every moment, they have to agree on how it changes." },
      { do: "The same force, from a spring or from a planet", why: "A spring's force depends on how far it's stretched, and the pull between two planets depends on how far apart they are. Those are both differences between two positions, so b drops out of them too." },
      { do: "So F = m a for Ben too", why: "The cart's mass doesn't depend on whose door you measure from either. Ben has the same three numbers as Ana, so if the law works for her, it works for him." },
    ], end: "This means that no experiment can tell you which of them has the “real” starting point. Space doesn't come with a zero marked on it. That was the easy half, though. Now let's have them face different ways." },
    { kind: "read", title: "Two people, two directions", body: [
      "This time Ben stands in the same spot as Ana, but he has turned to the left by an angle θ (the Greek letter theta, the usual name for an angle). Each of them imagines a grid on the floor, like graph paper.",
      "Ana faces east, so her first direction is east, straight ahead, and her second is north, to her left. Ben sets up his grid the same way, with his first direction straight ahead of him and his second to his left. That makes his grid the same as hers, only turned by θ.",
      "Now put a stone on the floor. In the drawing, Ana gets to it by going 1 square east and 2 north, while Ben goes 2 squares straight ahead and 1 to his left. It's one stone, but it has two different pairs of numbers.",
      "We'd like a rule that gets us from one pair to the other without counting squares. If Ana says the stone is x to the east and y to the north, what are Ben's numbers x′ and y′? The answer has to depend on how far he has turned, so first we need a way to turn an angle into numbers.",
    ], sketch: {
      after: 2, kind: "pair", names: ["Ana's grid", "Ben's grid"], alt: "The same stone on two grids. On Ana's grid, which runs to the east and to the north, it lies 1 square to the east and 2 to the north. Ben's grid starts at the same place and is turned to the left. On it the stone lies 2 squares straight ahead and 1 to his left.",
      left: { kind: "free", shows: "A stone on Ana's grid", parts: [{ line: [[0, 0], [3, 0], [3, 1], [0, 1], [0, 2], [3, 2], [3, 3], [0, 3], [0, 3], [0, 0], [1, 0], [1, 3], [2, 3], [2, 0], [3, 0], [3, 3]], tone: "quiet", weight: "thin", name: "grid" }, { arrow: [[0, 0], [1, 0]], tone: "orange", label: "x", side: "below", name: "x" }, { arrow: [[1, 0], [1, 2]], tone: "orange", label: "y", side: "right", name: "y" }, { dot: [0, 0] }, { dot: [1, 2], size: 1.8, label: "stone", side: "above", name: "stone" }] },
      right: { kind: "free", shows: "The same stone on Ben's grid", parts: [{ line: [[0, 0], [2.4, 1.8], [1.8, 2.6], [-0.6, 0.8], [-1.2, 1.6], [1.2, 3.4], [0.6, 4.2], [-1.8, 2.4], [-1.8, 2.4], [0, 0], [0.8, 0.6], [-1, 3], [-0.2, 3.6], [1.6, 1.2], [2.4, 1.8], [0.6, 4.2]], tone: "quiet", weight: "thin", name: "grid" }, { line: [[0, 0], [2.2, 0]], dash: true, tone: "quiet", name: "turn" }, { angle: [[1, 0], [0, 0], [1.6, 1.2]], label: "θ", name: "turn" }, { arrow: [[0, 0], [1.6, 1.2]], tone: "purple", label: "x′", side: "above", name: "x′" }, { arrow: [[1.6, 1.2], [1, 2]], tone: "purple", label: "y′", side: "right", name: "y′" }, { dot: [0, 0] }, { dot: [1, 2], size: 1.8, label: "stone", side: "above", name: "stone" }] },
    } },
    { kind: "work", title: "Two numbers for an angle", body: [
      "Imagine walking along a circle of radius 1. You start at its right edge and stop when you've gone through an angle θ, as seen from the center. The cosine, cos θ, is how far you are to the right of the center, and the sine, sin θ, is how far you are above it. You've met the cosine before, with the block on the spring. In this drawing and the next few, the cosine is blue and the sine is gold.",
    ], sketch: {
      kind: "free", shows: "The upper part of a circle of radius 1. You have walked along it from its right edge until you are turned by the angle θ. The way to the right of the center is cos θ, the way up is sin θ", points: { O: [0, 0], P: [0.8, 0.6], F: [0.8, 0], start: [1, 0], top: [0, 1] },
      parts: [
        { arc: "O", r: 1, from: -14, to: 194, tone: "quiet" }, { line: [[-1, 0], [1, 0]], tone: "quiet", weight: "thin" }, { arc: "O", r: 1, from: 0, to: 36.87, tone: "purple", weight: "thick", name: "walk" }, { line: "O F", tone: "blue", weight: "thick", label: "cos θ", side: "below", name: "cos" }, { line: "F P", tone: "gold", weight: "thick", label: "sin θ", side: "left", name: "sin" },
        { line: "O P", tone: "orange", label: "1", side: "above", name: "long" }, { angle: "O F P", tone: "quiet" }, { angle: "F O P", label: "θ", name: "angle" }, { dot: "O" }, { dot: "start", size: 1.3, label: "0°", side: "right", name: "start" }, { dot: "top", size: 1.3, label: "90°", side: "above", name: "top" }, { dot: "P", size: 1.5, label: "you", side: "right", name: "you" },
      ],
    }, lines: [
      { do: "At 0°: cos θ = 1 and sin θ = 0", why: "You haven't left the right edge yet, so you're 1 to the right of the center and not above it at all.", point: ["start"] },
      { do: "At 90°: cos θ = 0 and sin θ = 1", why: "Now you're at the top, directly above the center. If you keep going you'll be to the left of the center, and there the cosine is negative.", ask: "Where are you after a quarter turn?", point: ["+top"] },
      { do: "(cos θ)² + (sin θ)² = 1", why: "This is just Pythagoras. The blue and gold sides are the short sides of a right triangle, and its long side is the radius, which is 1.", point: ["cos", "sin", "long"] },
      { do: "At about 37°: cos θ = 0.8 and sin θ = 0.6", why: "They pass the test, since 0.64 + 0.36 = 1. We'll use this angle all through the lesson because its numbers are so easy to work with. For most other angles you'd ask a calculator.", point: ["angle", "cos", "sin"] },
      { do: "Long side L: L cos θ next to the angle, L sin θ across from it", why: "If you blow the triangle up to ten times its size, the angle stays the same and every side gets ten times longer. A long side of 10 goes with short sides of 8 and 6, and it works that way for any length L.", point: ["long", "angle", "cos", "sin"] },
    ], end: "So the cosine gives you the side that touches the angle, and the sine gives you the side across from it. You've already used this once without the name. The ball in “Describing motion” left at 20 m/s at an angle of 60°, and its sideways part was 10 m/s, which tells you that the cosine of 60° is ½." },
    { kind: "read", title: "Draw the two grids", body: [
      "The next few steps are much easier to follow with a pencil in your hand, so take a piece of paper and draw along. Make a dot for the place where Ana and Ben are standing, and draw Ana's two directions from it, east to the right and north straight up.",
      "From the same dot, draw Ben's two directions, both turned to the left by about 37°, which is a little less than half a right angle. Then put the stone somewhere up and to the right.",
      "Here's the plan. Ana's numbers tell you to get to the stone in two walks, first x to the east and then y to the north. We'll take the walks one at a time and ask how far each of them takes you along Ben's two directions. Then we'll add up the results.",
    ], sketch: {
      after: 2, kind: "free", shows: "Ana's two directions, and from the same dot Ben's two, turned to the left by 37 degrees. The stone lies up on the right. One walks x to the east and then y to the north to reach it",
      parts: [
        { arrow: [[0, 0], [2, 0]], tone: "quiet", weight: "thin" }, { text: "east", at: [2.29, 0], tone: "quiet" }, { arrow: [[0, 0], [0, 2]], tone: "quiet", weight: "thin" }, { text: "north", at: [0, 2.17], tone: "quiet" },
        { arrow: [[0, 0], [1.76, 1.32]], tone: "purple", weight: "thin" }, { text: "Ben's first", at: [2.2, 1.49], tone: "purple" }, { arrow: [[0, 0], [-1.2, 1.6]], tone: "purple", weight: "thin" }, { text: "Ben's second", at: [-1.2, 1.74], tone: "purple" },
        { angle: [[1, 0], [0, 0], [1.76, 1.32]], label: "θ", is: 37 }, { arrow: [[0, 0], [1, 0]], tone: "orange", label: "x", side: "below" }, { arrow: [[1, 0], [1, 2]], tone: "orange", label: "y", side: "left" }, { dot: [0, 0] }, { dot: [1, 2], size: 1.8, label: "stone", side: "right" },
      ],
    } },
    { kind: "work", title: "First the walk to the east", body: ["Say this walk is 10 m long and Ben has turned by 37°. In the drawing the walk is orange and Ben's two directions are purple."], sketch: {
      kind: "free", shows: "The walk to the east is the long side of a right-angled triangle. One short side runs along Ben's first direction, which is turned to the left by 37 degrees. The other leads from there to the right, square to it, back to the end of the walk", points: { O: [0, 0], E: [10, 0], F: [6.4, 4.8] },
      parts: [
        { arrow: [[0, 0], [8.8, 6.6]], tone: "purple", weight: "thin", name: "first" }, { text: "his first", at: [10.55, 6.75], tone: "purple", name: "first" }, { arrow: [[0, 0], [-3.6, 4.8]], tone: "purple", weight: "thin", name: "second" }, { text: "his second", at: [-2.6, 5.4], tone: "purple", name: "second" },
        { line: "O F E", dash: true, tone: "quiet", name: "triangle" }, { angle: "O F E", tone: "quiet", name: "triangle" }, { angle: "E O F", label: "θ", is: 37, name: "angle" }, { arrow: "O E", tone: "orange", label: "10 m", side: "below", name: "walk" },
        { arrow: "O F", tone: "blue", label: "8 m", side: "above", name: "ahead" }, { arrow: "F E", tone: "gold", label: "6 m", side: "right", name: "side" }, { dot: "O" },
      ],
    }, lines: [
      { do: "Make it the long side of a right triangle", why: "Ben can get to the end of this walk in his own way, by going some distance straight ahead and then some distance to the side. Those are the two short sides, and the angle between the walk and his first direction is θ.", point: ["walk", "triangle", "angle"] },
      { do: "Straight ahead: 10 × 0.8 = 8 m", why: "This side touches the angle, so we use the cosine.", ask: "The side along Ben's first direction touches the angle θ. Does it take the cosine or the sine?", point: ["+ahead", "angle", "walk"] },
      { do: "To his right: 10 × 0.6 = 6 m", why: "This side is across from the angle, so we use the sine. It goes to his right because he has turned left, away from east.", point: ["+side", "angle", "walk"] },
      { do: "Along his second direction: −6 m", why: "His second direction points to his left, and this step goes the opposite way, so it counts as negative.", point: ["side", "second"] },
      { do: "For any x: x cos θ along his first direction, and −x sin θ along his second", why: "Nothing here depended on the walk being 10 m long. For another length the triangle just gets bigger or smaller.", point: ["ahead", "side", "angle"] },
    ], end: "Notice that a walk straight east, which changes only one of Ana's numbers, changes both of Ben's." },
    { kind: "read", title: "Then the walk to the north", body: [
      "The second walk is y long and goes north. Since Ben's whole grid is turned by θ, the angle between north and his second direction is θ too, just as it was between east and his first direction. We get the same kind of triangle again, given a quarter turn.",
      "This time the side that touches the angle runs along his second direction, so that's where the cosine goes, and we get y cos θ. The side across from the angle runs along his first direction and gives y sin θ.",
      "Both of them are positive, because north lies between his two directions and going north takes him forward along each one. In the drawing the walk is 5 m long, which gives him 4 m along his second direction and 3 m along his first.",
    ], sketch: {
      kind: "free", shows: "The walk to the north is the long side of a right-angled triangle. One short side runs along Ben's second direction, the other along his first", points: { O: [0, 0], N: [0, 5], G: [-2.4, 3.2] },
      parts: [
        { arrow: [[0, 0], [3.6, 2.7]], tone: "purple", weight: "thin", name: "first" }, { text: "his first", at: [3.2, 3.1], tone: "purple", name: "first" }, { arrow: [[0, 0], [-3.6, 4.8]], tone: "purple", weight: "thin", name: "second" }, { text: "his second", at: [-3.4, 5.2], tone: "purple", name: "second" },
        { angle: "O G N", tone: "quiet" }, { angle: "N O G", label: "θ", is: 37, name: "angle" }, { arrow: "O N", tone: "orange", label: "5 m", side: "right", name: "walk" }, { arrow: "O G", tone: "blue", label: "4 m", side: "left", name: "second part" }, { arrow: "G N", tone: "gold", label: "3 m", side: "above", name: "first part" }, { dot: "O" },
      ],
    } },
    { kind: "work", title: "Add up both walks", body: ["Now we collect everything that goes along the same direction. Then we'll test the result, because it's very easy to write down a formula like this with a wrong sign. The drawing shows both triangles together, with the second one flipped over so that its gold side comes first. That doesn't change where you end up."], sketch: {
      kind: "free", shows: "The walk x to the east and the walk y to the north, each with its triangle along Ben's two directions", points: { O: [0, 0], X: [1, 0], P: [1, 1.25], F: [0.64, 0.48], G: [1.6, 0.45] },
      parts: [
        { line: [[0, 0], [1.6, 1.2]], tone: "purple", weight: "thin", name: "first" }, { text: "his first", at: [1.66, 1.29], tone: "purple", name: "first" }, { angle: "X O F", tone: "quiet" }, { arrow: "O X", tone: "orange", label: "x", side: "below", name: "walks" }, { arrow: "X P", tone: "orange", label: "y", side: "left", name: "walks" },
        { arrow: "O F", tone: "blue", label: "x cos θ", side: "above", name: "x cos" }, { arrow: "F X", tone: "gold", label: "x sin θ", side: "left", name: "x sin" }, { arrow: "X G", tone: "gold", label: "y sin θ", side: "below", name: "y sin" }, { arrow: "G P", tone: "blue", label: "y cos θ", side: "right", name: "y cos" }, { dot: "O" }, { dot: "P", size: 1.8, label: "stone", side: "above", name: "stone" },
      ],
    }, lines: [
      { do: "x′ = x cos θ + y sin θ", why: "This is Ben's first number. Both walks carried him forward along his first direction, so the two pieces add.", point: ["x cos", "y sin"] },
      { do: "y′ = y cos θ − x sin θ", why: "This is his second number. The walk north took him to his left and the walk east took him to his right, so here the pieces work against each other. What's left is how far the stone is from the purple line.", point: ["y cos", "x sin", "first"] },
      { do: "At 0°: x′ = x and y′ = y", why: "The cosine is 1 and the sine is 0, so Ben gets exactly what Ana has, and he should.", ask: "What should come out if Ben hasn't turned at all?" },
      { do: "x = 10, y = 0, 37°: x′ = 8 and y′ = −6", why: "This is a stone 10 m due east. Ben has turned to the left, so the stone is off to his right, and that's what the minus sign says." },
      { do: "√(8² + 6²) = √100 = 10 m", why: "Ben finds that the stone is 10 m away, just as Ana does. He'd better, because you can check it with a tape measure, and a tape measure doesn't care which way anyone is facing." },
    ], end: "These two formulas are the heart of the lesson. They tell you how the numbers for one and the same thing change when you turn the map." },
    { kind: "read", title: "Any turn you like", body: [
      "Look at what's new here. When Ana and Ben only had different doors, all of his numbers were shifted by the same amount. Now each of his numbers is a mixture of both of hers. When you turn the map, east and north get mixed together.",
      "Height doesn't get mixed in, because Ben is still standing upright on a level floor, so z′ = z. If he tilted his map, it would.",
      "That sounds as if it could get complicated, but you can make any turn in space by doing at most three simple ones like ours in a row. Try it with your phone. Spin it flat on the table, then tip it up on one edge, then turn it like a steering wheel. With those three you can get it into any position you want.",
      "And if Ben turns and also moves across the street, we make the two changes one after the other. We subtract the position of his door, and then we turn.",
    ] },
    { kind: "try", title: "Turn the map, keep the arrow", body: ["An arrow goes 4 m east and 3 m north. The graph shows the two numbers Ben gets for it, for every angle he might have turned. Try different angles and see what changes and what doesn't."],
      demo: { plot: "turnaxes" },
      saw: "The two numbers swing up and down, and at some angles one of them is negative, but the length is always 5 m. At about 37° Ben is facing right along the arrow, so his first number is 5 and his second is 0. Nothing ever happened to the arrow. Only the description of it changed." },
    { kind: "number", question: "On Ana's map a walk is 7 m east and 24 m north. On Ben's turned map, the first number for the same walk is 15 m. The second is positive. What is it?", answer: 20, unit: "m", hint: "You don't need the angle. The length is the same for both of them, and 7² + 24² = 625.", why: "15² + y′² has to be 625 too, so y′² = 400 and y′ = 20 m. They both agree that the walk is 25 m long." },
    { kind: "read", title: "Newton's law survives the turn", body: [
      "Now we can go back to our question. For Ana, the force has an east part and a north part, and Newton's law holds for each of them, so Fx = m ax and Fy = m ay. The little x or y tells you which part we mean. Will Ben find the same thing?",
      "We know how to get his numbers for the acceleration. An acceleration is worked out from the steps a thing takes and the time they take, and our two formulas tell us how the parts of a step change.",
      "Force is another matter. A force isn't a step across the floor, so we can't just assume that it follows the same rule. We have to try it. Pull a sled with one rope, with 5 N at a slant. Then pull it with two ropes at once, 4 N to the east and 3 N to the north. The sled does exactly the same thing both times. Experiments like this show that you can split a force into parts just as you can split a walk, so the same two formulas turn Ana's numbers for the force into Ben's.",
    ], sketch: {
      after: 2, kind: "pair", names: ["One rope", "Two ropes"], alt: "A sled seen from above, twice. One rope pulls it with 5 N in a slanted direction, up to the right. Or two ropes pull it at once, one with 4 N to the right and one with 3 N up.",
      left: { kind: "free", shows: "A sled seen from above with one rope", parts: [{ line: [[-1.3, 0.62], [1.3, 0.62]], weight: "thick", name: "sled" }, { line: [[-1.3, -0.62], [1.3, -0.62]], weight: "thick", name: "sled" }, { line: [[-1.05, -0.85], [-0.45, -0.85], [-0.45, 0.85], [-1.05, 0.85]], closed: true, fill: true, tone: "gold", weight: "thin", name: "sled" }, { line: [[-0.3, -0.85], [0.3, -0.85], [0.3, 0.85], [-0.3, 0.85]], closed: true, fill: true, tone: "gold", weight: "thin", name: "sled" }, { line: [[0.45, -0.85], [1.05, -0.85], [1.05, 0.85], [0.45, 0.85]], closed: true, fill: true, tone: "gold", weight: "thin", name: "sled" }, { arrow: [[0, 0], [4, 3]], tone: "orange", label: "5 N", side: "above" }] },
      right: { kind: "free", shows: "The same sled with two ropes", parts: [{ line: [[-1.3, 0.62], [1.3, 0.62]], weight: "thick", name: "sled" }, { line: [[-1.3, -0.62], [1.3, -0.62]], weight: "thick", name: "sled" }, { line: [[-1.05, -0.85], [-0.45, -0.85], [-0.45, 0.85], [-1.05, 0.85]], closed: true, fill: true, tone: "gold", weight: "thin", name: "sled" }, { line: [[-0.3, -0.85], [0.3, -0.85], [0.3, 0.85], [-0.3, 0.85]], closed: true, fill: true, tone: "gold", weight: "thin", name: "sled" }, { line: [[0.45, -0.85], [1.05, -0.85], [1.05, 0.85], [0.45, 0.85]], closed: true, fill: true, tone: "gold", weight: "thin", name: "sled" }, { arrow: [[0, 0], [0, 3]], tone: "gold", label: "3 N", side: "right" }, { arrow: [[0, 0], [4, 0]], tone: "blue", label: "4 N", side: "above" }] },
    } },
    { kind: "work", title: "Ben's law, line by line", body: ["What we want to know is whether the first part of Ben's force equals the mass times the first part of his acceleration."], lines: [
      { do: "Fx′ = Fx cos θ + Fy sin θ", why: "This is our formula for the first number, used on a force instead of a walk." },
      { do: "Fx′ = m ax cos θ + m ay sin θ", why: "Newton's law works for Ana, so we can replace Fx with m ax and Fy with m ay." },
      { do: "Fx′ = m (ax cos θ + ay sin θ)", why: "Both pieces contain m, so we can pull it out in front. Ana and Ben have the same m, because turning a map doesn't make anything heavier." },
      { do: "Fx′ = m ax′", why: "What's in the parentheses is our formula again, this time for the acceleration, so it's just ax′. That's Newton's law, in Ben's numbers.", ask: "You've seen the expression in the parentheses before. What is it?" },
      { do: "Fy′ = m ay cos θ − m ax sin θ = m ay′", why: "The second part works out the same way, using the second formula." },
      { do: "2 kg, 3 N east, 4 N north, 37°: Fx′ = 3 × 0.8 + 4 × 0.6 = 4.8 N", why: "Let's check it with numbers. Ana finds accelerations of 3 / 2 = 1.5 and 4 / 2 = 2 m/s². For Ben that makes ax′ = 1.5 × 0.8 + 2 × 0.6 = 2.4 m/s², and 2 kg times 2.4 is indeed 4.8 N." },
    ], end: "So Newton's law works for Ben exactly as it does for Ana. If you were handed the law and nothing else, you could never figure out which way the person who discovered it was facing." },
    { kind: "read", title: "Turned is not the same as turning", body: [
      "We have to be careful about what we've shown. Ben turned once and then stood still, so θ was a fixed number the whole time. If he keeps turning, everything is different.",
      "Put him on a merry-go-round. A stone lying quietly on the ground now seems to him to be running around in circles. We know from the planets that moving in a circle takes a pull toward the middle, but nothing is pulling on this stone. Newton's law doesn't work for him, and that's how he can tell he's the one who's turning.",
      "In 1851 Léon Foucault used this idea in Paris to show that the Earth turns, without looking at the sky. He hung a heavy ball on a very long wire and let it swing. The Earth pulled the ball down and the wire pulled it up toward the ceiling, but nothing pushed it out of its line of swing. Yet over the hours that line crept around the floor, and it would have taken about 32 hours to get all the way around. Since nothing was turning the swing, it had to be the floor that was turning.",
      "At the North Pole the floor would go all the way around under the pendulum once a day. The closer you are to the equator, the slower it goes, and at the equator it doesn't turn this way at all.",
    ] },
    { kind: "read", title: "Arrows", body: [
      "We've now found that walks, accelerations and forces all behave the same way when you turn the map. Each of them has a size and a direction, so we draw them as arrows, and we call them vectors. The length of the arrow shows the size. For a force you might draw 1 cm for each newton.",
      "Temperature isn't like that. It's just a number, and Ana and Ben read the same one off the thermometer. Mass is the same kind of thing. A plain number like this is called a scalar.",
      "Once you've chosen a map, you can describe an arrow with three numbers, called its parts or components, which say how far it goes east, how far north and how far up. If the arrow is level with the ground the third one is zero, and we usually don't bother to write it.",
    ], sketch: {
      after: 2, kind: "free", shows: "An arrow that rises from the ground, and its three parts, one after the other: to the east, to the north and up", view: { turn: 24, lift: 24 }, points: { O: [0, 0, 0], E: [3, 0, 0], N: [3, 2.6, 0], T: [3, 2.6, 2.2] },
      parts: [
        { line: [[0, 0, 0], [3, 0, 0], [3, 2.6, 0], [0, 2.6, 0]], closed: true, fill: true, tone: "quiet", weight: "none", name: "ground" }, { arrow: "O E", tone: "blue", label: "east", side: "below" }, { arrow: "E N", tone: "gold", label: "north", side: "right" },
        { line: "O N", dash: true, tone: "quiet" }, { arrow: "N T", tone: "green", label: "up", side: "right" }, { arrow: "O T", tone: "orange", weight: "thick", label: "arrow", side: "above" }, { dot: "O" },
      ],
    } },
    { kind: "read", title: "What makes it an arrow", body: [
      "Not every list of three numbers is a vector, though. The real test is what happens when you turn the map. The numbers have to mix in the same way as the parts of a walk.",
      "Say you have 10 apples and 0 pears. Turn your map by 37°. If that list were a vector, you'd now have 8 apples and −6 pears. But of course you still have 10 apples, because apples and pears have nothing to do with directions.",
      "A push of 10 N to the east does pass the test. On the turned map it's 8 N forward and 6 N to the right, and if you measured it with two spring scales along those directions, that's what they'd read.",
    ] },
    { kind: "ask", question: "Which of these is a vector?", answer: 2, options: [
      { text: "The number on a car's speedometer", why: "It tells you how fast the car is going, but not which way. Speed is only the length of the velocity arrow." },
      { text: "A room's temperature, air pressure and humidity, written as three numbers", why: "There are three numbers, but none of them changes when you turn your map. The parts of a vector would mix." },
      { text: "The wind at a place", why: "Right. It has a strength and a direction, and if you turn the map, its east and north parts mix just like those of a walk." },
    ] },
    { kind: "read", title: "Where does an arrow belong?", body: [
      "An arrow isn't tied to one place. A push of 3 N to the east is the same vector in your kitchen as in mine, so we're free to slide arrows around on the paper. Where you push can matter too, as you know from opening doors, but that's a separate piece of information, and it gets its own lesson.",
      "There's one arrow you have to be careful with, the one from your door to the cart. It depends on whose door you start from, so Ana and Ben draw different ones. But the arrow from where the cart was to where it is now, green in the drawing, doesn't start at anyone's door. It's 20 m long for both of them.",
      "So the arrows everyone agrees on are steps, and the things we make from steps. Velocity is a step divided by a time, and acceleration is a change in velocity divided by a time.",
    ], sketch: {
      after: 1, kind: "free", shows: "The street with the two doors. The cart has moved from 130 m to 150 m, counted from Ana's door. From Ana's door and from Ben's an arrow runs to each of the two places. The step of the cart is one arrow of 20 m", parts: [
        { ground: [[-17, 0], [168, 0]] }, { line: [[-6, 0], [-6, 22], [6, 22], [6, 0]], fill: true, tone: "orange", label: "Ana", side: "above", name: "Ana" }, { line: [[94, 0], [94, 22], [106, 22], [106, 0]], fill: true, tone: "purple", label: "Ben", side: "above", name: "Ben" },
        { line: [[123, 4], [137, 4], [137, 13], [123, 13]], closed: true, dash: true, tone: "quiet", name: "was" }, { line: [[143, 4], [157, 4], [157, 13], [143, 13]], closed: true, fill: true, tone: "gold", name: "is" }, { circle: [146, 3], r: 2.6, name: "is" }, { circle: [154, 3], r: 2.6, name: "is" },
        { arrow: [[130, 22], [150, 22]], tone: "green", label: "20 m", side: "above", name: "step" }, { arrow: [[0, -20], [130, -20]], tone: "orange", label: "130 m", side: "above", name: "Ana's" }, { arrow: [[0, -37], [150, -37]], tone: "orange", label: "150 m", side: "above", name: "Ana's" },
        { arrow: [[100, -54], [130, -54]], tone: "purple", label: "30 m", side: "above", name: "Ben's" }, { arrow: [[100, -71], [150, -71]], tone: "purple", label: "50 m", side: "above", name: "Ben's" },
      ],
    } },
    { kind: "read", title: "Why bother with arrows?", body: [
      "Suppose Ana finds that two arrows are equal, part by part. Ben gets his numbers by mixing hers, with the same cosine and the same sine for both arrows. If you start with equal numbers and mix them in the same way, you end up with equal numbers, so the two arrows are equal for Ben too.",
      "That's a big help. If a law says that one vector equals another, it's automatically true for people facing any way at all. We had to work through all those lines to show it for F = m a, but we'll never have to do it again. We only need to see that there's an arrow on each side.",
      "In books you'll see vectors printed in bold or with a small arrow on top. Here we'll just say in words when something is a vector.",
    ] },
    { kind: "read", title: "Adding, stretching, subtracting", body: [
      "If arrows are going to save us work, we need to know how to calculate with them. Adding is easy to picture. Walk along the first arrow and then along the second, so that the tail of one sits on the tip of the other. The sum is the arrow from where you started to where you ended up.",
      "The order doesn't matter. If you walk the second one first, you go around the other side of a parallelogram and arrive at the same corner.",
      "Forces add this way too. Two ropes pulling on a boat do the same as one rope pulling along the sum. That isn't something you can get from drawing arrows. Like the sled, it's a fact about nature that somebody had to go out and test.",
    ], sketch: { after: 1, kind: "arrows", arrows: [{ label: "first", to: [4, 0.8] }, { label: "second", to: [1.4, 2.6] }], chain: true, both: true, sum: "sum" } },
    { kind: "try", title: "Add two arrows", body: ["A is 4 long and B is 3 long. Turn B and watch the length of the sum. What are the largest and smallest totals you can make?"], demo: { widget: "vectors" },
      saw: "The sum is 7 when they line up and only 1 when they point opposite ways. At a right angle it's exactly 5. So when you add arrows, 4 plus 3 can be anything from 1 to 7." },
    { kind: "read", title: "Add part by part", body: [
      "With numbers it's even easier. You add the east parts, the north parts and the up parts separately, because walking north doesn't change how far east you are. Say the first walk is 10 m east and the second is 5 m east and 10 m north. Together that's 10 + 5 = 15 m east and 0 + 10 = 10 m north.",
      "If Ben adds up his own numbers, will he get the same arrow? He will, because it doesn't matter whether you mix first or add first. If he has turned by 37°, his first number takes 0.8 of whatever goes east. For the two walks that's 0.8 of 10 and 0.8 of 5, or 8 + 4 = 12, and 0.8 of the whole 15 is 12 as well. The other pieces work out the same way.",
      "So you can add arrows on any map you like, and you'll always get what the tip-to-tail drawing shows.",
    ], sketch: {
      after: 1, kind: "free", shows: "Two walks tip to tail. The first leads 10 m east. The second leads 5 m east and 10 m north. The sum ends 15 m east and 10 m north of the start", points: { O: [0, 0], A: [10, 0], C: [15, 0], S: [15, 10] },
      parts: [
        { line: "A C", dash: true, tone: "gold", label: "5 m", side: "below" }, { line: "C S", dash: true, tone: "gold", label: "10 m", side: "right" }, { arrow: "O A", tone: "blue", label: "10 m", side: "below", name: "first" }, { arrow: "A S", tone: "gold", label: "second", side: "left", name: "second" },
        { arrow: "O S", tone: "orange", weight: "thick", label: "sum", side: "above" }, { dot: "O" },
      ],
    } },
    { kind: "work", title: "Going deeper: Ben adds the same two walks", body: ["For Ana the two walks add up to 15 m east and 10 m north. Let's have Ben do it all in his own numbers, turned by 37°, and see whether he ends up in the same place."], lines: [
      { do: "First walk: 8 and −6", why: "We've done this one. It's the stone 10 m due east." },
      { do: "Second walk: 5 × 0.8 + 10 × 0.6 = 10 and 10 × 0.8 − 5 × 0.6 = 5", why: "These are our two formulas with x = 5 and y = 10." },
      { do: "Ben's sum: 8 + 10 = 18 and −6 + 5 = −1", why: "He adds his first numbers together and his second numbers together, and he never has to ask Ana for hers." },
      { do: "Turn Ana's sum: 15 × 0.8 + 10 × 0.6 = 18 and 10 × 0.8 − 15 × 0.6 = −1", why: "To compare, we put Ana's total through the two formulas, and out come 18 and −1. They've found the same arrow.", ask: "How can we check that Ben's 18 and −1 are the same arrow as Ana's 15 and 10?" },
    ], end: "You can add first and then turn, or turn first and then add. It makes no difference." },
    { kind: "read", title: "Longer, backward, and the difference", body: [
      "If you multiply an arrow by 2, it gets twice as long and keeps its direction, so each of its parts doubles. If you multiply it by −1, it turns around. A step of 3 m east becomes −3 m east, which is 3 m west.",
      "That tells us how to subtract, because subtracting an arrow is the same as adding it backward. There's also a nice way to see the result. Draw A and B from the same point, and B − A is the arrow from the tip of A to the tip of B. It's what you'd have to add to A to get B.",
      "Say A goes 2 m east and 1 m north, and B goes 5 m east and 5 m north. Then B − A is 3 m east and 4 m north, and if you add that to A you do get B.",
      "We care about this because every change is a difference, the new value minus the old one. We're about to need it for velocities.",
    ], sketch: {
      after: 2, kind: "free", shows: "Two arrows A and B from one point, and the arrow B − A from the tip of A to the tip of B. It goes 3 m east and 4 m north", points: { O: [0, 0], A: [2, 1], B: [5, 5], C: [5, 1] },
      parts: [
        { line: "A C", dash: true, tone: "quiet", label: "3 m", side: "below" }, { line: "C B", dash: true, tone: "quiet", label: "4 m", side: "right" }, { arrow: "O A", tone: "blue", label: "A", side: "below" }, { arrow: "O B", tone: "gold", label: "B", side: "above" },
        { arrow: "A B", tone: "orange", weight: "thick", label: "B − A", side: "right" }, { dot: "O" },
      ],
    } },
    { kind: "number", question: "You walk 5 m east, then 8 m north, then 1 m east. How far are you from where you started?", answer: 10, unit: "m", hint: "Add up the east parts first. The total east and the total north are at right angles, so you can use Pythagoras.", why: "You're 5 + 1 = 6 m east and 8 m north of the start, and √(36 + 64) = √100 = 10 m. You could have taken the three walks in any order." },
    { kind: "read", title: "Velocity and acceleration are arrows", body: [
      "Take something that's moving, and draw the arrow from where it is now to where it is a moment later. Then divide that step by the time it took. The step is a vector and the time is a plain number, so the result is a vector too, and it's the velocity, v. If a boat gets 6 m farther east and 8 m farther north in 2 seconds, its velocity is 3 m/s east and 4 m/s north.",
      "On a curved path a long step cuts across the bend, but the shorter you make it, the closer it hugs the path. That's why the velocity points along the path. And its parts are what you'd expect: vx is how fast x changes, and the same goes for y and z.",
      "Now do the same thing again with the velocity. Take the velocity a moment later, subtract the velocity now, and divide by the time. That's the acceleration, and it's a vector too:",
      "a = change of v ÷ time",
    ], sketch: {
      after: 1, kind: "free", shows: "A thing on a bent path. Two steps start from where it is now: a long one that cuts far across the bend, and a shorter one that stays closer to the path. The velocity v points along the path itself", points: { here: [0.029, 0.418], far: [4.5, 2.598], near: [1.237, 2.427], v: [0.377, 2.893] },
      parts: [
        { arc: [3, 0], r: 3, from: 28, to: 200, tone: "quiet", weight: "thick", name: "path" }, { text: "path", at: [3, 2.68], tone: "quiet", name: "path" }, { arrow: "here far", tone: "blue", label: "long step", side: "below" }, { arrow: "here near", tone: "gold", name: "shorter" }, { text: "shorter", at: [1.62, 1.86], tone: "gold", name: "shorter" },
        { arrow: "here v", tone: "orange", weight: "thick", label: "v", side: "left" }, { dot: "far", size: 1.2 }, { dot: "near", size: 1.2 }, { dot: "here", size: 1.6, label: "now", side: "left" },
      ],
    } },
    { kind: "work", title: "An acceleration from two arrows", body: ["A puck is sliding over the ice at 4 m/s to the east, and something keeps pushing on it. Two seconds later it's moving at 3 m/s to the north. What was its average acceleration?"], sketch: {
      kind: "free", shows: "The old velocity, 4 m/s to the east, and the new one, 3 m/s to the north, from one point. The change runs from the tip of the old to the tip of the new, up to the left", points: { O: [0, 0], old: [4, 0], new: [0, 3], corner: [4, 3] },
      parts: [
        { arrow: "O old", tone: "blue", label: "old, 4 m/s", side: "below", name: "old" }, { arrow: "O new", tone: "gold", label: "new, 3 m/s", side: "left", name: "new" }, { arrow: "corner new", dash: true, tone: "quiet", weight: "thin", label: "4 m/s to the west", side: "above", name: "west" },
        { arrow: "old corner", dash: true, tone: "quiet", weight: "thin", label: "3 m/s\nto the north", side: "right", name: "north" }, { arrow: "old new", tone: "orange", weight: "thick", label: "change", side: "above", name: "change" }, { dot: "O" },
      ],
    }, lines: [
      { do: "Draw both velocities from one point", why: "We're allowed to slide them there, since an arrow isn't tied to a place. Then the change is the arrow from the tip of the old velocity to the tip of the new one.", point: ["old", "new", "+change"] },
      { do: "Change east: 0 − 4 = −4 m/s", why: "It's always new minus old. By the end the puck isn't moving east at all, so it has lost 4 m/s, and the minus sign means the change points west.", ask: "The eastward part was 4 and now it's 0. What's the change?", point: ["+west", "change"] },
      { do: "Change north: 3 − 0 = 3 m/s", why: "It wasn't moving north to begin with, so all of this is new.", point: ["+north", "change"] },
      { do: "Divide by 2 s: −2 m/s² east and 1.5 m/s² north", why: "Acceleration is the change in velocity divided by the time, and we can do that for each part separately.", point: ["change", "west", "north"] },
      { do: "Its size: √(2² + 1.5²) = √6.25 = 2.5 m/s²", why: "The two parts are at right angles, so Pythagoras gives us the length." },
    ], end: "The acceleration points west and north, even though the puck never moved west for a moment. Acceleration doesn't have to point along the path. It points the way the velocity is changing." },
    { kind: "read", title: "One law that says three things", body: [
      "Now we can write Newton's law the way it's meant to be written. In F = m a, the force is an arrow, the acceleration is an arrow, and the mass is a plain number that only changes the arrow's length. So the acceleration always points exactly the way the total force does.",
      "It doesn't say that things move the way you push them. The drawing shows the path of our puck for a steady push. The push points north and west the whole time, while the puck moves east, then northeast, then north. The push doesn't set the direction of the velocity. It gradually turns it.",
      "And since two arrows are equal only if all of their parts are equal, this one short equation is really three: Fx = m ax, Fy = m ay and Fz = m az.",
    ], sketch: {
      after: 1, kind: "free", shows: "The path of the puck, seen from above. It starts to the east, bends to the left, and ends to the north. At three places on it the push points the same way, up to the left. The velocity lies along the path, first to the right, then up to the right, at last straight up", points: { start: [0, 0], half: [3, 0.75], end: [4, 3] },
      parts: [
        { line: ["start", [1.44, 0.12], [2.56, 0.48], [3.36, 1.08], [3.84, 1.92], "end"], smooth: true, dash: true, tone: "quiet", name: "path" },
        { arrow: ["start", [1.6, 0]], tone: "blue", label: "velocity", side: "below", name: "velocity" }, { arrow: ["half", [3.8, 1.35]], tone: "blue", name: "velocity" }, { arrow: ["end", [4, 4.2]], tone: "blue", name: "velocity" },
        { arrow: ["start", [-1.2, 0.9]], tone: "orange", label: "push", side: "right", name: "push" }, { arrow: ["half", [1.8, 1.65]], tone: "orange", name: "push" }, { arrow: ["end", [2.8, 3.9]], tone: "orange", name: "push" }, { dot: "start", size: 1.4 }, { dot: "half", size: 1.4 }, { dot: "end", size: 1.4 },
      ],
    } },
    { kind: "ask", question: "A ball hits a wall straight on at 5 m/s and bounces straight back at 5 m/s. How large is the change in its velocity?", answer: 2, options: [
      { text: "0 m/s, since the speed is the same", why: "The speed is the same, but the arrow has turned all the way around. If the velocity hadn't changed, the ball would still be heading into the wall." },
      { text: "5 m/s, the speed it got back", why: "That would be right if the ball had started from rest. But the wall had to stop it first." },
      { text: "10 m/s, twice the speed it had", why: "Right. If away from the wall is positive, the change is 5 − (−5) = 10 m/s, away from the wall. It takes 5 to stop the ball and another 5 to send it back." },
    ] },
    { kind: "ask", question: "A car goes around a bend at a steady 20 m/s. Is it accelerating?", answer: 0, options: [
      { text: "Yes, its velocity arrow is turning", why: "Right. The arrow keeps its length but changes direction, and that's a change in velocity. It takes a sideways force from the road to do it." },
      { text: "No, its speed stays at 20 m/s", why: "The speed is only the length of the arrow. Its direction is changing, and that counts too." },
      { text: "Only if it brakes or goes faster", why: "Those would change the length of the arrow. Turning it is also a change in velocity, even if the length stays the same." },
    ] },
    { kind: "read", title: "How much acceleration does a turn take?", body: [
      "So anything that goes around a curve is accelerating, even at a steady speed. Let's find out how much. Think of a toy train going around a circle of radius R at a steady speed v. We'll do what we did with the puck: take a short moment, find the change in the velocity arrow, and divide by the time.",
      "In that moment the train goes through a small angle θ, as seen from the center. We'll measure the angle in radians, because then the distance along the track is simply R θ, radius times angle. You can check that with a full circle, which is 2π radians, and the distance around is 2π R.",
      "The velocity arrow always points along the track, at a right angle to the line from the center to the train. The two are locked together like the arms of a carpenter's square, so when the line turns through θ, the velocity arrow turns through θ as well.",
    ], sketch: {
      after: 2, kind: "turn", angle: 40, labels: { radius: "R", angle: "θ", path: "R θ", before: "v", after: "v" }, also: [{ angle: ["center", "start", [1, 4]], tone: "quiet" }, { angle: ["center", "end", [3.3372, 2.4214]], tone: "quiet" }], rough: "The angle is drawn much too large.",
    } },
    { kind: "work", title: "A turn in numbers", body: ["Let's try it with a radius of R = 10 m and a speed of v = 5 m/s, and follow the train while it goes through 0.1 radians, or about 6 degrees. The drawing shows that small angle at its true size, for the track on the left and for the velocity on the right."], sketch: {
      kind: "free", shows: "Two narrow slices with the same angle of 0.1 radians. The first is a piece of the round track: two radii of 10 m and 1 m of path. The second is made of the two velocities, drawn from one point: both are 5 m/s long, and 0.5 m/s lies between their tips. The train goes up on the page, and the change points to the left, to the center", points: { center: [0, 0], A: [10, 0], B: [9.95, 0.998], V: [14.6, -1.2], old: [14.6, 6.8], new: [13.801, 6.76] },
      parts: [
        { line: "center A", label: "R = 10 m", side: "below", name: "radius" }, { line: "center B", name: "radius" }, { dot: "center", label: "center", side: "above", name: "center" }, { arc: "center", r: 10, from: 0, to: 5.730, tone: "blue", weight: "thick", label: "1 m", side: "above", name: "path" },
        { arrow: "V old", tone: "gold", label: "5 m/s", side: "right", name: "velocities" }, { arrow: "V new", tone: "gold", name: "velocities" }, { arrow: "old new", tone: "orange", label: "0.5 m/s", side: "above", name: "change" },
      ],
    }, lines: [
      { do: "Piece of path: 10 × 0.1 = 1 m", why: "That's radius times angle.", point: ["path", "radius"] },
      { do: "Time: 1 / 5 = 0.2 s", why: "The train covers 5 m every second, so 1 m takes a fifth of a second." },
      { do: "Change of velocity: 5 × 0.1 = 0.5 m/s", why: "When we draw both velocities from one point, the tip of the arrow swings along a circle too, one with a radius of 5, so we can use radius times angle again. Strictly speaking, the change is the straight line between the two tips, which is 0.4998, but the smaller the angle, the less that matters.", ask: "The velocity arrow is 5 long and turns through 0.1 radians. How far does its tip move?", point: ["velocities", "+change"] },
      { do: "Acceleration: 0.5 / 0.2 = 2.5 m/s²", why: "And this is the change in velocity divided by the time.", point: ["change"] },
    ], end: "The train never goes any faster, and yet it's accelerating at 2.5 m/s² the whole time." },
    { kind: "read", title: "To the center", body: [
      "Which way does this acceleration point? Picture a car driving north around a bend to the left. A moment from now its velocity will point a little to the west of north, so the change in its velocity points west. And that's exactly where the center of the bend is.",
      "It works that way at every point of a circle. When an arrow turns just a tiny bit, its tip moves at a right angle to the arrow, toward the inside of the curve. Since the velocity itself is at a right angle to the line from the center, the change points straight along that line, to the center.",
      "Now let's do the calculation again with letters, so that we have it for every circle and every speed.",
    ], sketch: {
      after: 1, kind: "free", shows: "A car seen from above. It drives north and bends to the left around a center to the west. Its velocity now points north. A moment later it points a little to the west, and the change between the two points west, toward the center", points: { car: [0, 0], center: [-5, 0], now: [0, 3.4], later: [-0.823, 3.299] },
      parts: [
        { arc: "center", r: 5, from: -24, to: 66, dash: true, tone: "quiet", name: "road" }, { line: "center car", tone: "quiet", weight: "thin", name: "radius" }, { dot: "center", label: "center", side: "below" }, { thing: "car-above", at: "car", size: 0.75, turn: 90, tone: "blue", name: "car" },
        { arrow: "car now", tone: "blue", label: "now", side: "right" }, { arrow: "car later", tone: "gold", label: "a moment later", side: "left", name: "later" }, { arrow: "now later", tone: "orange", weight: "thick", label: "change", side: "above" },
      ],
    } },
    { kind: "work", title: "A turn in letters", body: ["We'll make the same moves in the same order, with speed v, radius R and a small angle θ. On the right of the drawing, the old and new velocities start from one point."], sketch: {
      kind: "turn", angle: 40, show: ["radius", "angle", "path", "before", "after", "change"], labels: { radius: "R", angle: "θ", path: "R θ", before: "v", after: "v", change: "v θ" }, rough: "The angle is drawn much too large.",
    }, lines: [
      { do: "Piece of path R θ, and time R θ / v", why: "The path is radius times angle, and the time is distance divided by speed.", point: ["path", "radius", "angle"] },
      { do: "Change of velocity: v θ", why: "The arrow is v long and turns through θ, so its tip moves by v θ.", point: ["before", "after", "angle", "+change"] },
      { do: "a = v θ ÷ (R θ / v) = v θ × v / (R θ)", why: "We divide the change in velocity by the time. Dividing by a fraction is the same as turning it over and multiplying.", point: ["change", "path"] },
      { do: "a = v² / R", why: "The angle cancels, and it had to. We picked θ ourselves, and the train's acceleration can't depend on what we picked. The formula also gives what we found before: 5² / 10 = 2.5 m/s².", ask: "What appears in both the top and the bottom of the fraction?" },
    ], end: "The acceleration is the speed squared divided by the radius. The speed comes in twice because a faster train has a longer arrow to turn and also less time to turn it in. We got the same formula in the lesson on gravity in a completely different way, from how far a planet falls." },
    { kind: "read", title: "Any curve, any speed", body: [
      "It takes a force to make something accelerate like this. By F = m a the force is m v² / R, and it points toward the center. For a train the rails supply it, and for a stone on a string the string does.",
      "What if a car is also speeding up or slowing down in the bend? Then the acceleration has two parts at right angles. The part along the path makes the velocity arrow longer or shorter, and it tells you how fast the speed is changing. The part across the path turns the arrow, and it's still v² / R. If you want the total, Pythagoras puts the two together.",
    ], sketch: {
      after: 1, kind: "free", shows: "A car seen from above, in a bend to the left, while it gets faster. One part of its acceleration points ahead, along the path. The other, v² / R, points to the left, straight to the center of the bend. The whole acceleration is the slanted arrow of the two", points: { car: [0, 0], center: [-5, 0], ahead: [0, 2.3], across: [-3, 0], whole: [-3, 2.3] },
      parts: [
        { arc: "center", r: 5, from: -24, to: 50, dash: true, tone: "quiet", name: "road" }, { line: "center car", tone: "quiet", weight: "thin", name: "radius" }, { dot: "center", label: "center", side: "below" }, { line: "ahead whole across", dash: true, tone: "quiet", weight: "thin", name: "whole" }, { thing: "car-above", at: "car", size: 0.75, turn: 90, tone: "blue", name: "car" },
        { arrow: "car ahead", tone: "gold", label: "along", side: "right" }, { arrow: "car across", tone: "purple", label: "v² / R", side: "below", name: "across" }, { arrow: "car whole", tone: "orange", weight: "thick", label: "both", side: "above", name: "whole" },
      ],
    } },
    { kind: "read", title: "A circle for every bend", body: [
      "Real roads and orbits aren't perfect circles, but that doesn't stop us. If you take a short enough piece of any curve, there's a circle that fits it almost perfectly, and R is the radius of that circle. It's small where the bend is sharp and large where the bend is gentle. On a straight road the circle becomes infinitely large, so v² / R goes to zero, just as it should.",
    ], sketch: {
      after: 1, kind: "free", shows: "A road with a gentle bend and a sharp bend. A large circle fits the gentle one, and a small circle fits the sharp one", points: { big: [0, 5], low: [0, 0], small: [4.114, 0.097], rim: [4.814, 1.31] },
      parts: [
        { arc: "big", r: 5, from: 182, to: 358, dash: true, tone: "blue", name: "large" }, { circle: "small", r: 1.4, dash: true, tone: "gold", name: "small" }, { arc: "big", r: 5, from: -124, to: -50, weight: "thick", name: "road" }, { arc: "small", r: 1.4, from: 130, to: -40, weight: "thick", name: "road" },
        { line: "big low", tone: "blue", label: "large R", side: "left", name: "large" }, { dot: "big", tone: "blue", name: "large" }, { line: "small rim", tone: "gold", name: "small" }, { dot: "small", tone: "gold", name: "small" }, { text: "small R", at: [4.114, -1.7], tone: "gold", name: "small" },
      ],
    } },
    { kind: "try", title: "Feel the squared speed", body: ["You're swinging a stone on a string, and the string has to supply the force m v² / R. Note how hard it pulls, then double the speed. After that, go back to the first speed and make the string half as long. Try to guess the pull each time before you look."],
      demo: { module: "circular", params: { speed: 4, radius: 2, mass: 0.5 }, sliders: ["speed", "radius", "mass"] },
      saw: "The pull starts at 4 N. At 8 m/s it's 16 N, four times as much, because the speed is squared. At 4 m/s on a 1 meter string it's 8 N. The circle is tighter, so the velocity arrow has to swing around faster." },
    { kind: "number", question: "A car goes at 20 m/s around a bend of radius 100 m, and at the same time it brakes at 3 m/s². How large is its total acceleration?", answer: 5, unit: "m/s²", hint: "The part across the path is v² / R, and it's at a right angle to the braking.", why: "The bend takes 20² / 100 = 4 m/s² toward the center, and the braking is 3 m/s² backward, so the total is √(16 + 9) = 5 m/s². The tires have to supply all of it, which is why braking in a bend is risky." },
    { kind: "read", title: "Multiplying two arrows", body: [
      "We can add arrows and stretch them. Can we also multiply two of them together? There's a good reason to want to. When you push a cart along, the push is an arrow and so is the step, but the energy you give the cart is a plain number. So we'd like to combine two arrows into a number, and it has to be one that Ana and Ben agree on.",
      "Here's a recipe we can try. Multiply the matching parts, east with east, north with north and up with up, and add the results:",
      "A · B = Ax Bx + Ay By + Az Bz",
      "This is called the dot product, or scalar product, and we read it as “A dot B”. Say A has the parts 3 and 4, and B has the parts 2 and 1, both level with the ground. Then A · B is 3 × 2 + 4 × 1 = 10.",
      "But we made that out of Ana's numbers, and Ben's are all different. It isn't at all obvious that he'll get 10 too.",
    ] },
    { kind: "work", title: "Going deeper: does Ben get 10 as well?", body: ["Ben has turned by 37° again, so first we need his own numbers for the two arrows."], lines: [
      { do: "A for Ben: 3 × 0.8 + 4 × 0.6 = 4.8 and 4 × 0.8 − 3 × 0.6 = 1.4", why: "These are our two formulas with x = 3 and y = 4." },
      { do: "B for Ben: 2 × 0.8 + 1 × 0.6 = 2.2 and 1 × 0.8 − 2 × 0.6 = −0.4", why: "And here they are again with x = 2 and y = 1." },
      { do: "4.8 × 2.2 + 1.4 × (−0.4) = 10.56 − 0.56 = 10", why: "Not one of his four numbers is the same as Ana's, and he still gets exactly 10.", ask: "Now multiply his matching parts and add. What do you expect?" },
    ], end: "That could still be a lucky accident. Next we'll see why it has to happen for any two arrows and any map." },
    { kind: "work", title: "Why everybody agrees", body: ["One thing everyone agrees on is length, because you can measure it with a tape and no map at all. So if we can write the dot product using nothing but lengths, everyone has to agree on that too."], lines: [
      { do: "A · A = Ax² + Ay² + Az²", why: "If you dot an arrow with itself, you get its length squared. That's just Pythagoras. For our A it's 9 + 16 = 25, so A is 5 long." },
      { do: "(Ax + Bx)² = Ax² + Bx² + 2 Ax Bx", why: "Now look at the arrow A + B. To get its length squared we have to square each of its parts, and the first part is Ax + Bx. With our numbers this says (3 + 2)² = 9 + 4 + 12 = 25.", ask: "Multiply out (3 + 2)². Which three pieces do you get?" },
      { do: "(A + B) · (A + B) = A · A + B · B + 2 A · B", why: "The other two parts work the same way. When we add everything up, the squares give A · A and B · B, and the mixed pieces give twice the dot product." },
      { do: "2 A · B = (A + B) · (A + B) − A · A − B · B", why: "Now solve for the dot product. Everything on the right is the square of a length, so everyone agrees on the right side, and that means they agree on A · B." },
      { do: "50 − 25 − 5 = 20, and half of it is 10", why: "Let's check it on our two arrows. A + B has the parts 5 and 5, so its length squared is 50. For A it's 25, and for B it's 4 + 1 = 5." },
    ], end: "So we have what we wanted. Two arrows go in, and one number comes out that doesn't depend on the map." },
    { kind: "work", title: "What the dot product means", body: ["We know everybody gets the same number, but what does it tell us? Since the map doesn't matter, we can choose the one that makes it easiest to see."], sketch: {
      kind: "free", shows: "The arrow A lies along the first direction of the map. The arrow B starts at the same point and is turned by the angle θ. From the tip of B a dotted line drops square onto A and marks off the first part of B", points: { O: [0, 0], A: [5, 0], B: [2.185, 2.605], F: [2.185, 0] },
      parts: [
        { arrow: [[0, 0], [6.4, 0]], tone: "quiet", weight: "thin", name: "map" }, { text: "first", at: [7, 0], tone: "quiet", name: "map" }, { arrow: [[0, 0], [0, 2.9]], tone: "quiet", weight: "thin", name: "map" }, { text: "second", at: [0, 3.2], tone: "quiet", name: "map" },
        { arrow: "O A", tone: "blue", name: "A" }, { text: "A", at: [4.1, 0.4], tone: "blue", name: "A" }, { arrow: "O B", tone: "gold", label: "B", side: "above", name: "B" }, { angle: "A O B", label: "θ", name: "angle" },
        { line: "B F", dash: true, tone: "quiet", name: "part" }, { angle: "O F B", tone: "quiet", name: "part" }, { line: "O F", tone: "orange", weight: "thick", name: "part" }, { span: "O F", away: -16, tone: "orange", label: "B cos θ", name: "cos" },
      ],
    }, lines: [
      { do: "Turn the map so that A lies along the first direction", why: "On this map A has only one part, which is its whole length. The other two are zero.", point: ["A", "map"] },
      { do: "A · B = (length of A) × (first part of B)", why: "Everything else gets multiplied by zero. The first part of B is the piece of it that lies along A, orange in the drawing.", ask: "What's left of Ax Bx + Ay By + Az Bz when Ay and Az are zero?", point: ["A", "+part"] },
      { do: "First part of B: B cos θ", why: "Here θ is the angle between the two arrows, and the B in front of the cosine means just the length of that arrow. That length is the long side of a right triangle, and the piece along A touches the angle, so we use the cosine.", point: ["B", "angle", "part", "+cos"] },
      { do: "A · B = A B cos θ", why: "Now we put the two together. On the right side, A and B are both lengths, so this is ordinary multiplication.", point: ["A", "part", "cos"] },
    ], end: "So the dot product is the length of one arrow times the part of the other that lies along it. It's largest when they point the same way and zero when they're at right angles. If the angle is wider than that, B points partly backward along A, and the dot product is negative." },
    { kind: "read", title: "Both ways must agree", body: [
      "Now we have two ways to find a dot product, and they'd better give the same answer. Take the arrows we've been using, A with the parts 3 and 4, and B with 2 and 1. Matching parts gave us 10.",
      "For the other way we need the length of A, which is √(3² + 4²) = 5, and the part of B that lies along A. To find that part, we turn the map until its first direction lies along A. In the right triangle under A, the side touching the angle of that turn is 3 and the side across from it is 4, so its cosine is 3/5 = 0.6 and its sine is 4/5 = 0.8.",
      "Then our first formula, x cos θ + y sin θ, says that the part of B along A is 2 × 0.6 + 1 × 0.8 = 2. Multiply that by the length of A, and you get 5 × 2 = 10, just as before.",
      "Which way you use depends on what you know. If you have the parts, multiply the parts. If you have the lengths and the angle, use A B cos θ.",
    ], sketch: {
      after: 1, kind: "free", shows: "The arrow A, 3 to the east and 4 to the north, is the long side of a right-angled triangle. The arrow B, 2 to the east and 1 to the north, starts at the same point. A dotted line from its tip drops square onto A and marks off a piece of length 2", points: { O: [0, 0], A: [3, 4], B: [2, 1], C: [3, 0], F: [1.2, 1.6] },
      parts: [
        { line: "O C", dash: true, tone: "quiet", label: "3", side: "below" }, { line: "C A", dash: true, tone: "quiet", label: "4", side: "right" }, { angle: "C O A", name: "turn" }, { text: "turn", at: [1.1, 0.19], name: "turn" }, { arrow: "O A", tone: "blue", label: "A", side: "above" }, { arrow: "O B", tone: "gold", label: "B", side: "right" },
        { line: "B F", dash: true, tone: "quiet" }, { angle: "O F B", tone: "quiet" }, { line: "O F", tone: "orange", weight: "thick", label: "2", side: "left" }, { dot: "O" },
      ],
    } },
    { kind: "read", title: "What the dot product is good for", body: [
      "Now we can go back to the cart. The energy a force hands over is called work, and it's the force times the distance moved along that force. There's a whole lesson on it coming soon.",
      "Say you push with 10 N to the east. If the cart rolls 3 m east, you've given it 10 × 3 = 30 joules. If it's on rails and rolls 3 m north, your push gives it nothing, 0 joules. And if it's rolling toward you, 3 m to the west, you get −30 joules. You're taking energy out of it, the way a brake does.",
      "If the cart moves at some slant in between, only the part of the step along the force counts, and that's exactly what the dot product picks out. So work is W = F · d, where d is the arrow of the step.",
    ] },
    { kind: "read", title: "Three arrows of length 1", body: [
      "Sometimes you only want to know how much of an arrow goes in a certain direction. The dot product can tell you that too. Just dot the arrow with one of length 1 that points that way.",
      "An arrow of length 1 is called a unit vector. The ones along the three directions of the map are used so often that they have their own names, i, j and k. The parts of i are 1, 0 and 0, so in A · i the 1 picks out Ax and the zeros wipe out the rest. If you dot any of the three with itself you get 1, and if you dot two different ones you get 0, because they're at right angles.",
      "You can also use them to build any arrow from its parts: A = Ax i + Ay j + Az k. A walk of 3 m east and 4 m north is 3 i + 4 j, which means three of the first little arrow and then four of the second.",
    ], sketch: {
      after: 2, kind: "free", shows: "Three little arrows of length 1 at one corner: i to the east, j to the north, k up, each at right angles to the other two. The walk A on the ground is three arrows i and then four arrows j long", alt: "Three little arrows of length 1 start at one corner: i to the east, j to the north and k up, each square to the other two. The walk A lies on the ground. Three arrows i, tip to tail, and then four arrows j lead to its tip.", view: { turn: 24, lift: 30 }, points: { O: [0, 0, 0], T: [3, 4, 0] },
      parts: [
        { arrow: [[1, 0, 0], [2, 0, 0]], tone: "blue", weight: "thin" }, { arrow: [[2, 0, 0], [3, 0, 0]], tone: "blue", weight: "thin" }, { arrow: [[3, 0, 0], [3, 1, 0]], tone: "gold", weight: "thin" }, { arrow: [[3, 1, 0], [3, 2, 0]], tone: "gold", weight: "thin" }, { arrow: [[3, 2, 0], [3, 3, 0]], tone: "gold", weight: "thin" }, { arrow: [[3, 3, 0], "T"], tone: "gold", weight: "thin" },
        { arrow: "O T", tone: "orange", label: "A", side: "above" }, { arrow: [[0, 0, 0], [1, 0, 0]], tone: "blue", label: "i", side: "below" }, { arrow: [[0, 0, 0], [0, 1, 0]], tone: "gold", label: "j", side: "right" }, { arrow: [[0, 0, 0], [0, 0, 1]], tone: "green", label: "k", side: "left" }, { dot: "O" },
      ],
    } },
    { kind: "number", question: "A force has parts 3 N east and 4 N north. It acts on a sled that moves 10 m east and 5 m south. How much work does it do?", answer: 10, unit: "J", hint: "South counts as negative north. Multiply the matching parts and add.", why: "3 × 10 + 4 × (−5) = 30 − 20 = 10 joules. The southward part of the trip goes against the force, so it takes some of the energy back. You never needed an angle." },
    { kind: "ask", question: "Here are three made-up laws. Which one could hold for everybody, whichever way they face?", answer: 1, options: [
      { text: "The east part of the force on a thing equals its temperature", why: "When you turn the map, the east part of the force changes but the temperature doesn't. So this could be true for people facing one way and false for everyone else." },
      { text: "The force on a thing equals a fixed number times its velocity", why: "Right. There's an arrow on each side, and they change together when you turn the map. That doesn't make the law true, and only an experiment could tell you that, but at least it's allowed." },
      { text: "The energy a push gives equals the east part of the push times the east part of the step", why: "That's only one piece of the dot product, and someone facing another way would get a different number for it. If you added the other pieces, it would be fine." },
    ] },
    { kind: "read", title: "Energy seen from a train", body: [
      "Let's finish with something that shows how powerful this way of thinking is. You know that energy is conserved and that momentum is conserved, and they look like two separate facts. But we can get the second one from the first, if we use the idea that the laws are the same for everybody.",
      "This time the two people don't face different ways. One stands on the ground, and the other rides on a train that moves along at a steady velocity u. As we saw in the lesson on momentum, the laws hold on the train too.",
      "Kinetic energy is ½ m v². The v² in it is the length of the velocity arrow squared, so it's the dot product v · v. Seen from the train, the velocity of anything is v − u, so its energy is ½ m (v − u) · (v − u). That's a different number from the one on the ground, and yet energy has to be conserved on the train as well. Let's see what that forces on us.",
    ] },
    { kind: "work", title: "Multiply it out", body: ["First let's take a single thing of mass m and see how its energy on the train is related to its energy on the ground."], lines: [
      { do: "(v − u) · (v − u) = v · v − 2 u · v + u · u", why: "You can multiply out dot products just like ordinary numbers, as we did with A + B. With ordinary numbers it would be (5 − 2)² = 25 − 20 + 4 = 9." },
      { do: "Times ½ m: ½ m v² − m (u · v) + ½ m u²", why: "The ½ cancels the 2 in the middle piece." },
      { do: "½ m v² − u · (m v) + ½ m u²", why: "The mass is a plain number, so we can move it over next to v. And m v is the momentum. We never put it in, and it showed up anyway.", ask: "Look at the middle piece. What do you get if you put m and v together?" },
      { do: "m = 2 kg, v = 5 m/s, u = 2 m/s, all in one direction: 25 − 20 + 4 = 9 J", why: "Let's check it. The three pieces are ½ × 2 × 5² = 25, then 2 × (2 × 5) = 20, and ½ × 2 × 2² = 4. We can also do it directly: from the train the thing moves at 3 m/s, and ½ × 2 × 3² is 9." },
    ], end: "So the energy on the train has three pieces. There's the energy on the ground, then the train's velocity dotted with the momentum, and then a piece that depends only on the mass and the train." },
    { kind: "work", title: "Compare before and after", body: ["Now let a whole crowd of things collide, bounce off each other or stick together, and add up all their energy before and after."], lines: [
      { do: "On the ground: energy before = energy after, heat included", why: "Energy is conserved. Some of the kinetic energy may have turned into heat, so we have to count that too." },
      { do: "On the train: energy before = energy after, with the same heat", why: "The laws are the same on the train, so it has to balance there too. And the heat is the same, because you can read off a thermometer how much warmer something got, and everyone sees the same number on it." },
      { do: "The first pieces, ½ m v², and the heat: they match", why: "Let's compare the energy on the train before and after, one piece at a time. These pieces are exactly the energy on the ground, and we already know that balances." },
      { do: "The last pieces: total mass × ½ u²", why: "Every ½ m u² has the same ½ u² in it, so together they make ½ u² times the total mass. The collision doesn't change the total mass or the speed of the train, so these match too.", ask: "Add up ½ m u² for all the things. What does the sum depend on?" },
      { do: "So the middle piece must match: u · (total of all the m v)", why: "The whole thing balances, and so do the first and last pieces. That leaves the middle one no choice. So u dotted with the total momentum is the same before and after." },
      { do: "Let the train go east, then north, then up: all three parts of the total stay the same", why: "If the train goes east, the dot product is the train's speed times the east part of the total momentum. The train's speed stays the same, so that east part can't change either. But the collision doesn't care who's watching it, so we can imagine a train going north and another one going up, and the same argument works for those parts. And if all three parts stay the same, so does the whole arrow." },
    ], end: "So the total momentum is conserved. We started from the idea that energy is conserved for everyone who moves along steadily, and conservation of momentum came out. The two laws only look separate as long as you watch from the ground and never ask what someone on a train would see." },
  ],
  recap: [
    "The laws of physics are the same in every place and for people facing any direction.",
    "A vector has a size and a direction. When you turn the map, its parts mix the same way the parts of a step do.",
    "You can add arrows tip to tail or part by part. A change is the difference between two arrows.",
    "Turning is acceleration, even at a steady speed. It's v² / R, toward the center.",
    "The dot product A · B = A B cos θ is a plain number that everybody agrees on.",
    "If a law has an arrow on both sides, or a plain number on both sides, it can hold for people facing any way.",
    "Now we know what a force does and how to add forces up. In the next lesson we'll ask where they come from.",
  ],
};
