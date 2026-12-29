import type { Lesson } from "../types";

export const LESSON: Lesson = {
  slug: "conservative-forces", title: "Forces that pay you back", question: "Does the route matter?", minutes: 97,
  description: "Learn conservative forces, potential energy and fields: why the path up a hill doesn't matter for gravity but does for friction.",
  steps: [
    { kind: "read", title: "Two ways up a hill", body: [
      "You want to get a cart to the top of a hill, and there are two paths. One is short and steep, and the other is long and gentle. On the gentle path you don't have to pull as hard, but you have to keep pulling for a lot longer. So which one takes less work?",
      "It turns out that they take exactly the same amount. Your legs would certainly tell you otherwise, so let's not take it on faith. We'll pull the cart up both paths and count the joules.",
    ], sketch: {
      kind: "free", shows: "A hill seen from the side. The path on its left is long and gentle, the one on its right short and steep. Both lead to the same top, and a cart stands on each", points: { L: [-9, 0], R: [4, 0], top: [0, 3], foot: [0, 0] }, parts: [
        { line: "L top R", closed: true, fill: true, tone: "green", weight: "none", name: "hill" }, { line: "L R", tone: "quiet", weight: "thin" }, { line: "L top", tone: "blue", weight: "thick", label: "long and gentle", side: "above", name: "gentle" }, { line: "top R", tone: "orange", weight: "thick", label: "steep", side: "right", name: "steep" },
        { line: "foot top", dash: true, name: "height", label: "height", side: "left" }, { thing: "car", at: [-6.2, 0.97], size: 0.72, turn: 18.43, tone: "gold", name: "gentle" }, { thing: "car", at: [2.5, 1.18], size: 0.72, turn: -36.87, flip: true, tone: "gold", name: "steep" },
      ],
      alt: "A hill seen from the side. The path on its left is long and gentle, the one on its right is steep. Both lead to the same top, at the same height, and a cart stands on each.",
    } },
    { kind: "work", title: "Both paths, in numbers", body: [
      "Say the hill is 30 m high. The steep path to the top is 50 m long and the gentle one is 300 m. The cart has a mass of 10 kg and rolls without friction, and we'll use g = 10 m/s². We pull slowly, so that no work goes into building up speed.",
    ], sketch: {
      kind: "pair", names: ["Steep: 50 m", "Gentle: 300 m"],
      left: { kind: "free", shows: "A cart on a slope of 37 degrees. The weight points straight down, and a part of it points back along the path", parts: [
        { line: [[0, 0], [3, 2.25], [3, 0]], closed: true, fill: true, tone: "green", weight: "none", name: "hill" }, { line: [[0, 0], [3, 2.25]], weight: "thick", name: "path" }, { thing: "car", at: [1.75, 1.313], size: 0.6, turn: 36.87, tone: "gold", name: "cart" },
        { arrow: [[1.57, 1.553], [1.57, -0.447]], tone: "blue", label: "100 N", side: "right", name: "weight" }, { arrow: [[1.074, 1.181], [0.114, 0.461]], tone: "orange", weight: "thick", label: "60 N", side: "above", name: "part" },
      ] },
      right: { kind: "free", shows: "A cart on a slope of 6 degrees. The weight points straight down, and a part of it points back along the path", parts: [
        { line: [[0, 0], [3, 0.302], [3, 0]], closed: true, fill: true, tone: "green", weight: "none", name: "hill" }, { line: [[0, 0], [3, 0.302]], weight: "thick", name: "path" }, { thing: "car", at: [1.75, 0.176], size: 0.6, turn: 5.74, tone: "gold", name: "cart" },
        { arrow: [[1.72, 0.474], [1.72, -1.526]], tone: "blue", label: "100 N", side: "right", name: "weight" }, { arrow: [[1.103, 0.412], [0.904, 0.392]], tone: "orange", weight: "thick", label: "10 N", side: "above", name: "part" },
      ] },
      rough: "Only a piece of each path is drawn.",
      alt: "Two slopes with the same cart, on the left a steep one of 50 meters and on the right a gentle one of 300 meters. On both the weight of 100 newtons points straight down. The part of it that points back along the path is long on the steep slope, and very short on the gentle one.",
    }, lines: [
      { do: "Weight: 10 × 10 = 100 N, straight down", why: "This is m g, and it's the same on both paths. But the paths are slanted, so only part of the weight pulls the cart back along them, and that's the part we have to fight.", point: ["left.weight", "right.weight"] },
      { do: "Part along the path = weight × height / length", why: "In the lesson on forces we found that this part is m g sin θ. The sine is the opposite side divided by the hypotenuse, which here means the height of the hill divided by the length of the path." },
      { do: "Steep: 100 × 30 / 50 = 60 N, over 50 m: 3,000 J", why: "The orange arrow is the part we have to match with our pull, and work is force times distance.", point: ["+left.part"] },
      { do: "Gentle: 100 × 30 / 300 = 10 N, over 300 m: 3,000 J", why: "We need only a sixth of the force, but we need it for six times the distance, so we end up with the same work.", ask: "Now the gentle path of 300 m. What force do you need, and how much work is it?", point: ["+right.part"] },
      { do: "(weight × height / length) × length = weight × height", why: "This shows it wasn't luck. The length cancels, so for any straight path the work is just the weight times the height." },
    ], end: "What if the path is steep in some places and gentle in others? Then cut it into short straight pieces. Each piece costs the weight times the bit of height it gains, and all those bits add up to the height of the hill." },
    { kind: "read", title: "It could not be otherwise", body: [
      "There's another way to see this, without any sines. Suppose the two paths did cost different amounts, and the gentle one took only 2,900 J. You could pull the cart up the gentle path and let it roll down the steep one, where gravity gives back the full 3,000 J.",
      "Now the cart is back where it started, and you're 100 J ahead. Go around again and you gain another 100 J. You'd have a machine that could keep a lamp burning forever without any fuel. Nobody has ever managed to build one, and in the lesson on energy we saw how much you can learn from that one fact. Here it tells us that the two paths have to cost the same.",
    ] },
    { kind: "number", question: "You need to raise a 50 kg crate by 2 m, and you use a smooth ramp 10 m long. With g = 10 m/s² and no friction, what push along the ramp is enough?", answer: 100, unit: "N", hint: "The work is m g h, with or without the ramp. On the ramp you get to spread it over 10 m.", why: "The work is 50 × 10 × 2 = 1,000 joules, and 1,000 ÷ 10 = 100 N. Lifting the crate straight up would take 500 N. The ramp lets you push more gently, but it doesn't save you any energy." },
    { kind: "read", title: "Any road, near or far", body: [
      "So far we've assumed that gravity is equally strong everywhere, which is fine for a hill. Far from the Earth it gets weaker with distance. Does the route still not matter out there?",
      "What saves us is that gravity always points straight at the center of the Earth. Cut any curved road into tiny steps. Within one tiny step gravity hardly changes, so we're back on a small straight hill, where only the height you gain counts. That means we can replace each slanted step with two simpler ones, one straight in or out and one sideways at a fixed distance from the center, and the work stays the same.",
      "The sideways steps are at right angles to the pull, so they cost nothing. Only the steps in and out cost anything, and what each one costs depends only on how far from the center you are. That looks promising. But some roads go far out and come back in, while others go straight to the goal, so let's see if two roads like that really cost the same.",
    ] },
    { kind: "work", title: "Two roads between the same places", body: [
      "You're standing on the ground, 1 Earth radius from the center, and you want to get to a spot on the far side of the Earth, 2 Earth radii from the center. The first road, in blue, goes straight up to 2 and then around. The second goes up too far, all the way to 3, then around the other side and back down to 2.",
      "In the last lesson we found that a climb costs a fixed number times (1/start − 1/end). If we measure distances in Earth radii, that number is about 63 million joules for each kilogram. We'll use 60 to keep the arithmetic simple.",
    ], sketch: {
      kind: "free", shows: "The Earth with two dotted circles at 2 and 3 Earth radii. The first road goes up to 2 and half around. The second goes up to 3, around on the other side, and back down to 2", points: { C: [0, 0], goal: [0, -2] }, parts: [
        { circle: "C", r: 3, dash: true, tone: "quiet", weight: "thin" }, { circle: "C", r: 2, dash: true, tone: "quiet", weight: "thin" }, { thing: "planet", at: "C", size: 2, name: "Earth" },
        { arrow: [[-0.2, 0.98], [-0.2, 1.99]], tone: "blue", weight: "thick", name: "first" }, { arc: "C", r: 2, from: 95.7, to: 266, tip: true, tone: "blue", weight: "normal", name: "first" },
        { arrow: [[0.2, 0.98], [0.2, 2.993]], tone: "orange", weight: "thick", name: "up" }, { arc: "C", r: 3, from: 86.2, to: -88, tip: true, tone: "gold", weight: "normal", name: "around" }, { arrow: [[0, -3], "goal"], tone: "purple", weight: "thick", name: "down" },
        { text: "2", at: [1.66, 0], name: "far" }, { text: "3", at: [-2.64, 0], name: "far" }, { dot: "goal", size: 1.6, label: "goal", side: "right", name: "goal" },
      ],
      alt: "The Earth with two circles around it, at 2 and 3 Earth radii from its center. The first road goes straight up to 2 and then half around on the left, to the goal at the other side. The second goes up to 3, half around on the right, and back down to 2.",
    }, lines: [
      { do: "First road: 60 × (1/1 − 1/2) = 30", why: "That's 30 million joules for the climb from 1 to 2. Going around adds nothing, because every step of it is sideways to the pull.", point: ["first", "far", "goal"] },
      { do: "Second road, up to 3: 60 × (1/1 − 1/3) = 40", why: "This road climbs farther, so it costs more.", point: ["up", "far"] },
      { do: "Second road, down to 2: 60 × (1/3 − 1/2) = −10", why: "Going around at 3 was free too. On the way down gravity pulls in the direction you're moving, so you get energy back and the cost is negative.", ask: "And what does it cost to come back down, from 3 to 2?", point: ["around", "down", "far", "goal"] },
      { do: "40 − 10 = 30", why: "So the second road costs exactly as much as the first.", point: ["first", "up", "around", "down", "goal"] },
    ], end: "The detour from 2 to 3 cost 10 on the way out and gave back 10 on the way in. That happens with every detour, because a stretch of climbing gives back on the way down exactly what it took on the way up. All that's left is the difference between where you start and where you end." },
    { kind: "read", title: "Many planets, and the way home", body: [
      "What if several planets pull on you at once? Then the total force is the sum of their pulls, and the total work is the sum of the works done by each one. If the route doesn't matter for any single planet, it can't matter for all of them together.",
      "There's another way to say all this, and it's often handy: if you travel around any closed loop and come back to where you started, gravity's total work is zero.",
      "To see that it's the same statement, go out by the first road and come home by the second. Coming home, you walk the second road backward, and that flips the sign of the work in every step. So you pay 30 on the way out, get 30 back on the way home, and break even.",
    ] },
    { kind: "ask", question: "You carry a stone up a tower by the stairs, walk around the top, and come down by a long spiral ramp to where you began. What total work did gravity do on the stone?", answer: 1, options: [
      { text: "A negative amount, because you climbed", why: "It was negative on the way up. But then you came down again, and gravity did positive work." },
      { text: "Zero, because the way up and the way down cancel", why: "Right. Gravity took energy on the way up and gave it back on the way down, and walking around the top was sideways to the pull. Your legs are still tired, but that's because muscles waste energy, as we saw in the lesson “Work and stored energy”." },
      { text: "It depends, because a longer ramp means more work", why: "A longer ramp is also gentler, so a smaller part of the pull points along it. The two effects cancel." },
    ] },
    { kind: "read", title: "Energy of position", body: [
      "Gravity's work depends only on where you start and where you finish, and any force like that is called conservative. It lets us do something very useful, which is to give every place a number that says what it costs to get there. That number is the potential energy, U. It works only because every road there costs the same. If they didn't, no single number would do.",
      "To set it up, pick any starting place and call its U zero. Then the U of another place is the work you have to do against the force to get there, by any route you like. You have to go slowly, so that you arrive with no speed and all of your work has gone into the change of position.",
      "In symbols, U = −∫ F · ds, starting from the place where U is zero. Here ds is one tiny step, F · ds is the work the force does during that step, and ∫ means we add up all the steps. The minus sign is there because you're working against the force. For example, when you lift a 2 kg stone by 3 m, with g = 10, gravity does −60 J of work, you do 60 J, and the stone's U goes up by 60 J.",
    ] },
    { kind: "work", title: "From here to there", body: [
      "Now let's turn it around and have the force do the work, the way gravity does when you drop something. That work turns into kinetic energy, T. Suppose something moves from a place A, where U is 50 J, to a place B, where U is 20 J. How much work does the force do on it?",
    ], sketch: {
      kind: "free", shows: "Three places drawn at the height of their potential energy: A at 50, B at 20, and the starting place at 0. A dotted arrow goes from A to B, and a second route goes from A down to the start and up to B", points: { A: [0, 5], S: [3.4, 0], B: [6.8, 2] }, parts: [
        { line: [[-0.4, 0], [8.6, 0]], tone: "quiet", weight: "thin" }, { line: [[6.8, 2], [8.6, 2]], dash: true, tone: "quiet", name: "drop" }, { line: [[0, 5], [8.6, 5]], dash: true, tone: "quiet", name: "drop" }, { arrow: "A B", dash: true, weight: "thin", name: "straight" },
        { arrow: "A S", tone: "blue", name: "first" }, { arrow: "S B", tone: "gold", name: "second" }, { arrow: [[8.2, 5], [8.2, 2]], tone: "orange", weight: "thick", label: "30 J", side: "left", name: "drop" },
        { dot: "A", size: 1.6, label: "A: 50 J", side: "above", name: "A" }, { dot: "B", size: 1.6, label: "B: 20 J", side: "below", name: "B" }, { dot: "S", size: 1.6, label: "start: 0", side: "below", name: "start" },
      ],
    }, lines: [
      { do: "Take the route through the starting place", why: "The thing might really go straight from A to B, along the dotted arrow. But the route doesn't matter, so we can pick one that's easy to add up, and the easiest goes through the place where U is zero.", point: ["start", "A", "B", "straight"] },
      { do: "From A to the start, the force pays out U of A: 50 J", why: "Getting from the start to A would cost you 50 J, because that's what U means. Going the other way, the force gives those 50 J back.", point: ["+first", "A", "start"] },
      { do: "From the start to B, it takes back U of B: 20 J", why: "Getting to B costs 20 J, so on this leg the force works against the motion.", ask: "And the second leg, from the start to B?", point: ["+second", "start", "B"] },
      { do: "Work of the force: 50 − 20 = 30 J", why: "So the work done by the force is simply the drop in U from A to B.", point: ["+drop", "A", "B"] },
      { do: "What T gains, U loses, so T + U = constant", why: "By the work-energy rule, those 30 J turn up as kinetic energy. T went up by exactly as much as U went down, so their sum didn't change." },
    ], end: "This is where the name conservative comes from. As long as only forces like this do work, T + U is conserved." },
    { kind: "read", title: "Zero is where you like", body: [
      "We picked the starting place ourselves, so shouldn't the answers depend on our choice? They don't, because only differences in U ever matter. If you move the zero, every U changes by the same amount, and all the differences stay as they were.",
      "Try it with a 1 kg ball that drops from a shelf, 2 m above the floor, onto a table, 1 m above the floor. With g = 10 and heights measured from the floor, U goes from 20 J to 10 J. Measured from the table, it goes from 10 J to 0. And if the sea is 500 m below the floor, then measured from the sea it goes from 5,020 J to 5,010 J. The drop is 10 J every time, and the drop is what turns into speed.",
    ], sketch: {
      after: 2, kind: "free", shows: "A ball that drops from a shelf onto a table, with its U counted from the floor, from the table and from the sea", parts: [
        { ground: [[-0.2, 0], [6.6, 0]] }, { line: [[-0.2, 2], [1.1, 2]], weight: "thick", tone: "gold", name: "shelf" }, { line: [[1.1, 2], [6.6, 2]], dash: true, tone: "quiet" }, { line: [[-0.2, 1], [1.5, 1]], weight: "thick", tone: "gold", name: "table" }, { line: [[0, 1], [0, 0]], tone: "gold", name: "table" }, { line: [[1.3, 1], [1.3, 0]], tone: "gold", name: "table" }, { line: [[1.5, 1], [6.6, 1]], dash: true, tone: "quiet" },
        { thing: "ball", at: [0.85, 2.17], size: 0.34 }, { thing: "ball", at: [1.3, 1.17], size: 0.34 }, { arrow: [[1.3, 1.95], [1.3, 1.4]], dash: true, weight: "thin" },
        { text: "floor", at: [2.5, 2.88], tone: "blue", name: "floor" }, { text: "20 J", at: [2.5, 2.26], tone: "blue", name: "floor" }, { text: "10 J", at: [2.5, 1.26], tone: "blue", name: "floor" }, { text: "table", at: [4, 2.88], tone: "purple", name: "table" }, { text: "10 J", at: [4, 2.26], tone: "purple", name: "table" }, { text: "0", at: [4, 1.26], tone: "purple", name: "table" }, { text: "sea", at: [5.7, 2.88], tone: "green", name: "sea" }, { text: "5,020 J", at: [5.7, 2.26], tone: "green", name: "sea" }, { text: "5,010 J", at: [5.7, 1.26], tone: "green", name: "sea" },
      ],
      alt: "A ball drops from a shelf, 2 meters above the floor, onto a table, 1 meter above it. Beside the shelf and the table stand three columns of U. Counted from the floor it goes from 20 to 10 joules, counted from the table from 10 joules to 0, and counted from the sea from 5,020 to 5,010 joules.",
    } },
    { kind: "read", title: "The track does no work", body: [
      "Often gravity isn't the only force around. A bead slides along a bent wire, a car rolls along a track, a weight swings on a string. The wire, the track and the string all push or pull to keep the motion on its path. Such things are called constraints, and their forces are complicated and change from moment to moment. Do we have to work them out?",
      "Luckily we don't. A smooth wire can push the bead only at right angles to itself. To push it along the wire, it would need some grip on the bead, and that's friction, which a smooth wire doesn't have. The bead moves along the wire, so the push is always at right angles to the motion, and a force like that does no work.",
      "With the string it's the other way around, because a string can pull only along itself, toward the nail. But the weight always stays at the same distance from the nail, so it has to move at right angles to the string, and again there's no work.",
    ], sketch: {
      after: 2, kind: "pair", names: ["A smooth wire", "A string"],
      left: { kind: "free", shows: "A bead on a bent wire. It moves along the wire, and the wire pushes at right angles to the motion", points: { bead: [-1.15, -1.805], go: [-0.247, -2.74], push: [-0.287, -0.971] }, parts: [
        { line: [[-1.9, -0.776], [-1.5, -1.387], [-1.1, -1.855], [-0.7, -2.179], [-0.3, -2.359], [0.1, -2.395], [0.5, -2.288], [0.9, -2.035], [1.3, -1.639], [1.7, -1.099]], smooth: true, weight: "thick", tone: "quiet", name: "wire" }, { arrow: "bead go", dash: true, tone: "blue", label: "motion", side: "below", name: "motion" }, { arrow: "bead push", tone: "orange", name: "push" }, { text: "push", at: [-0.137, -0.671], tone: "orange", name: "push" }, { angle: "go bead push" }, { dot: "bead", size: 2, tone: "gold", name: "bead" },
      ] },
      right: { kind: "free", shows: "A weight that swings on a string. It moves at a right angle to the string, and the string pulls along itself, toward the nail", points: { nail: [0, 0], bob: [-1.577, -2.253], go: [-0.512, -2.998], pull: [-0.832, -1.188] }, parts: [
        { ground: [[0.7, 0], [-0.7, 0]] }, { arc: "nail", r: 2.75, from: 235, to: 300, dash: true, tone: "quiet", name: "path" }, { line: "nail bob", tone: "quiet", weight: "thin", name: "string" }, { arrow: "bob go", dash: true, tone: "blue", label: "motion", side: "below", name: "motion" }, { arrow: "bob pull", tone: "orange", label: "pull", side: "left", name: "pull" }, { angle: "go bob pull" }, { dot: "bob", size: 2.4, tone: "gold", name: "weight" },
      ] },
      alt: "Two pictures. A bead moves along a smooth bent wire, and the wire pushes it at a right angle to the motion. A weight swings on a string, and the string pulls it along itself, toward the nail, also at a right angle to the motion.",
    } },
    { kind: "read", title: "It can steer, but not pay", body: [
      "So the track can steer the bead, but it can't give it energy or take any away. If gravity is the only force that does work and the bead starts from rest, its speed depends only on how far down it has come. We can find that speed without ever knowing how hard the track pushed.",
      "There's one condition, which is that the wire has to be held still. A moving wall can do plenty of work. A baseball bat also pushes at right angles to its surface, but the surface is moving forward and the ball goes forward with it. So now the push is along the motion, and the ball can leave with a lot more energy than it came in with.",
    ] },
    { kind: "number", question: "A roller coaster starts from rest and drops 20 m through loops and turns, without friction. With g = 10 m/s², how fast is it at the bottom?", answer: 20, unit: "m/s", hint: "The loops don't matter. All of m g h turns into ½ m v², so v = √(2 g h).", why: "√(2 × 10 × 20) = √400 = 20 m/s, whatever the shape of the track." },
    { kind: "try", title: "Trust the string", body: ["Let's test that on a pendulum. If the string really does no work, only the drop should matter for the speed. Compare a 1 meter pendulum released at 60° with a 2 meter one released at 41°. Both start about half a meter above their lowest point. Read off the top speed of each one, at the bottom of the swing."],
      demo: { module: "pendulum", params: { length: 1, mass: 1, angle: 60 }, sliders: ["length", "angle", "mass"] },
      saw: "Both reach about 3.1 m/s at the bottom. Their curves look different, they take different times and they pull differently on their strings, but they come down by the same height, so they end up with the same speed. Changing the mass makes no difference to the speed either." },
    { kind: "work", title: "Going deeper: how high does a pendulum start?", body: [
      "I told you that both pendulums start about half a meter up. Let's check that. We know the length of the string and its angle, and we need to turn them into a height.",
    ], sketch: {
      kind: "pendulum", angle: 60, show: ["length", "angle", "height"], labels: { length: "1 m", angle: "60°", height: "" },
      also: [{ span: ["top", [0, -4.4]], away: -78, label: "1 m", side: "left", name: "whole" }, { span: ["top", [0, -2.2]], away: -12, label: "0.5 m", side: "left", name: "below" }, { text: "0.5 m", at: [-0.68, -3.3], tone: "green", name: "answer" }],
    }, lines: [
      { do: "Hanging straight: 1 m below the nail", why: "We'll start with the 1 meter string. This is the lowest point of the swing, and we measure the height from there.", point: ["path", "whole"] },
      { do: "At 60°: 1 × cos 60° = 0.5 m below the nail", why: "The angle is measured from the vertical, so the cosine tells us how far down the slanted string reaches. At 60° it reaches only half its length.", point: ["length", "angle", "+below"] },
      { do: "Height: 1 − 0.5 = 0.5 m", why: "The difference is how far the weight has been raised.", point: ["height", "whole", "below", "+answer"] },
      { do: "2 m at 41°: 2 × (1 − 0.755) = 0.49 m", why: "It's the same calculation with a longer string and a smaller angle, and it gives nearly the same height.", ask: "Now the string of 2 meters at 41°. How high does it start? (The cosine of 41° is 0.755.)" },
      { do: "v = √(2 × 9.81 × 0.5) = 3.1 m/s", why: "From here on it's just a fall of half a meter, with g = 9.81 as in the experiment. That's the speed you read off for both." },
    ] },
    { kind: "read", title: "A short price list", body: [
      "Lots of forces are conservative, and each one has its own formula for the potential energy. You already know three of them from adding up force times distance. Near the ground, gravity gives U = m g h. A spring that's stretched or squeezed by x stores U = ½ k x². And two masses a distance r apart have U = −G M m / r.",
      "Notice that x is squared in the spring's formula. If a stretch is x = 0.1 and a squeeze is x = −0.1, the square is 0.01 either way, so both store the same energy. That's how it should be, because a spring fights you in both directions.",
    ] },
    { kind: "read", title: "Two charges", body: [
      "We can add one more to the list almost for free. Two electric charges, q₁ and q₂, push or pull on each other with the force k q₁ q₂ / r². This k is a constant of electricity and has nothing to do with springs. The force falls off with distance exactly as gravity does, so the same sum gives the same kind of answer: U = k q₁ q₂ / r, with zero when they're very far apart.",
      "The difference from gravity is that charge comes in two signs. Two charges of the same sign repel, so you have to do work to bring them together, and U is positive. Two charges of opposite sign attract, so U is negative, just as it is for two masses. You don't have to remember this, because multiplying the signs of q₁ and q₂ gives you the right one automatically.",
      "In the graph, both curves flatten out toward zero as the charges move apart, one from above and the other from below.",
      "To get a sense of the size, take two plus charges of a millionth of a coulomb each, 0.1 m apart. A millionth times a millionth is 10⁻¹², and k is 9 × 10⁹, so U = 9 × 10⁹ × 10⁻¹² / 0.1 = 0.09 J. If you let go of them, they fly apart, and that's how much kinetic energy they end up with between them.",
    ], sketch: {
      after: 3, kind: "curves", x: [0, 4], y: [-2.2, 2.2], names: ["", "U"], curves: [{ of: "1 / x", from: 0.45, label: "alike", name: "alike" }, { of: "-1 / x", from: 0.45, label: "unlike", name: "unlike" }], also: [{ text: "r", at: [4.3, 0] }],
    } },
    { kind: "work", title: "Two forces at once: a weight on a spring", body: [
      "When several of these forces act at once, their works add, so their potential energies add too. Let's use that on a problem that would be hard to do with forces. A 1 kg ball hangs on a spring with k = 100 N/m. You hold it where the spring isn't stretched yet, and then let go. With g = 10, how far does it drop before it turns back?",
    ], sketch: {
      kind: "free", shows: "The same ball on the same spring at three moments: let go with the spring not stretched, hanging in balance halfway, and at its lowest point", parts: [
        { ground: [[6.3, 0], [-0.8, 0]] }, { line: [[-0.6, -2.38], [6.1, -2.38]], dash: true, tone: "quiet", name: "start" },
        { spring: [[0, 0], [0, -2.2]], turns: 7, name: "start" }, { dot: [0, -2.38], size: 2.6, tone: "gold", name: "start" }, { text: "start", at: [0, -2.95], name: "start" },
        { spring: [[2.4, 0], [2.4, -3.4]], turns: 7, name: "balance" }, { dot: [2.4, -3.58], size: 2.6, tone: "gold", name: "balance" }, { span: [[3.1, -2.38], [3.1, -3.58]], label: "0.1 m", side: "right", tone: "blue", name: "balance" }, { text: "balance", at: [2.4, -4.15], name: "balance" },
        { spring: [[5, 0], [5, -4.6]], turns: 7, name: "lowest" }, { dot: [5, -4.78], size: 2.6, tone: "gold", name: "lowest" }, { span: [[5.7, -2.38], [5.7, -4.78]], label: "x", side: "right", tone: "orange", name: "lowest" }, { text: "lowest", at: [5, -5.35], name: "lowest" },
      ],
      alt: "The same ball on the same spring at three moments. At the start the spring is not stretched. In balance the ball hangs lower. At its lowest point it is lower still, the distance x below the start.",
    }, lines: [
      { do: "U = ½ k x² − m g x = 50 x² − 10 x", why: "Let x be how far the ball has dropped. The spring has gained ½ k x², and gravity's part has gone down by m g x because the ball is lower. We add the two and put in the numbers." },
      { do: "Start: T = 0 and U = 0, so T + U = 0", why: "The ball starts from rest at x = 0. Both forces are conservative, so the sum has to stay zero the whole time.", point: ["start"] },
      { do: "Lowest point: T = 0, so U = 0 again", why: "At the moment it turns back, the ball is standing still. The sum is still zero, so if T is zero, U has to be zero too.", ask: "What do you know about T at the lowest point? And so about U?", point: ["+lowest"] },
      { do: "50 x² = 10 x, so x = 0.2 m", why: "U is zero where its two parts are equal. One solution is x = 0, which is just the start. For the other one we can divide by x, and that leaves 50 x = 10.", point: ["lowest"] },
      { do: "Balance: k x = m g at x = 0.1 m", why: "It's interesting to compare this with the place where the ball could hang at rest, where the spring's pull equals the weight. That's only half as far down, so the ball drops past that spot and goes just as far again.", point: ["+balance"] },
    ], end: "The force changed all the way down, and we never had to follow it, or ask how long anything took. We only compared the energy at the start with the energy at the bottom." },
    { kind: "number", question: "A toy launcher has a spring with k = 400 N/m, squeezed by 0.1 m. It fires a 0.04 kg ball across a level table. How fast does the ball leave?", answer: 10, unit: "m/s", hint: "Find the stored energy ½ k x² first. Then set it equal to ½ m v².", why: "The spring stores ½ × 400 × 0.01 = 2 joules, and all of it goes into the ball. So v² = 2 × 2 ÷ 0.04 = 100, and v = 10 m/s." },
    { kind: "try", title: "A force that never pays back", body: ["Everything so far has given back what it took. Friction doesn't. Run the ramp first with no sliding friction and note the final speed. Then turn the friction up a little at a time and watch what happens to the speed."],
      demo: { module: "incline", params: { angle: 40, mass: 5, staticFriction: 0.6, kineticFriction: 0 }, sliders: ["kineticFriction", "angle"] },
      saw: "Without friction the block arrives at about 7.9 m/s, and with 0.3 at only about 6.4 m/s. The missing energy is the friction force times the distance the block slid, so a longer slide loses more, and now the route does matter. If you go past 0.6, nothing changes anymore. That's because the grip at rest is set to 0.6 on this ramp, and sliding friction can't be stronger than that." },
    { kind: "work", title: "Work one through", body: [
      "Let's see how to handle a problem that has both kinds of force in it. A 2 kg box starts from rest at the top of a rough slope that's 6 m long and 3 m high. Friction holds it back with 4 N. How fast is the box going at the bottom, with g = 10 m/s²?",
    ], sketch: {
      kind: "free", shows: "A box on a slope that goes down to the right. Friction points back up along the slope. A dotted slope from the same top is twice as long", points: { top: [0, 3], foot: [5.196, 0], far: [11.619, 0] }, parts: [
        { line: [[0, 0], "foot", "top"], closed: true, fill: true, tone: "gold", weight: "none", name: "slope" }, { line: [[-0.4, 0], [11.9, 0]], tone: "quiet", weight: "thin" }, { line: [[0, 0], "top"], tone: "blue", weight: "thick", label: "3 m", side: "left", name: "height" }, { line: "top foot", weight: "thick", label: "6 m", side: "below", name: "slope" },
        { line: "top far", dash: true, label: "12 m", side: "above", name: "longer" }, { thing: "crate", at: [2.944, 1.3], size: 0.85, turn: -30, tone: "gold", name: "box" }, { arrow: [[2.782, 1.879], [1.639, 2.539]], tone: "orange", weight: "thick", label: "4 N", side: "above", name: "friction" },
      ],
      alt: "A box on a slope that is 6 meters long and 3 meters high. Friction pulls it with 4 newtons back up along the slope. A dotted slope from the same top is 12 meters long, and so less steep.",
    }, lines: [
      { do: "Gravity pays 2 × 10 × 3 = 60 J", why: "Gravity is conservative, so we need only the height and can ignore the shape of the slope.", point: ["height"] },
      { do: "Friction takes 4 × 6 = 24 J", why: "Friction isn't conservative, so here we need the whole length of the path. This energy ends up as heat.", ask: "And friction? Which length counts for it?", point: ["friction", "slope"] },
      { do: "60 − 24 = 36 J", why: "Whatever friction didn't take is left as kinetic energy." },
      { do: "½ × 2 × v² = 36, so v = 6 m/s", why: "Now we just solve ½ m v² for the speed." },
      { do: "Without friction: v = √60, about 7.7 m/s", why: "For comparison, this is what we'd get if all 60 J had gone into motion." },
      { do: "A slope twice as long: 60 − 48 = 12 J", why: "On the dotted slope gravity still pays 60 J, because the height hasn't changed. But friction, if it's still 4 N, now acts over 12 m and takes 48 J. The box arrives at √12, or about 3.5 m/s.", ask: "Now make the slope 12 m long, but no higher. What changes?", point: ["+longer", "height"] },
    ], end: "That's the practical difference between the two kinds of force. For gravity you need to know how far down the box went, and for friction you need to know how far it slid." },
    { kind: "work", title: "Going deeper: where the 7.9 and the 6.4 come from", body: [
      "You now know enough to predict the two speeds you read off in the ramp experiment. The block there has a mass of 5 kg and slides 5 m down a 40° ramp, with g = 9.81.",
    ], lines: [
      { do: "Height: 5 × sin 40° = 3.21 m", why: "Gravity cares only about the height, so we find that first. The sine of 40° is 0.643." },
      { do: "No friction: v = √(2 × 9.81 × 3.21) = 7.9 m/s", why: "Without friction the block ends up as fast as if it had fallen straight down from that height." },
      { do: "It presses on the ramp with 5 × 9.81 × cos 40° = 37.6 N", why: "Friction depends on how hard the block presses on the ramp. As in the lesson on forces, that's the part of the weight that points into the ramp, and cos 40° is 0.766." },
      { do: "Friction: 0.3 × 37.6 = 11.3 N", why: "The friction number tells us what fraction of that pressing force we get as friction." },
      { do: "Paid in: 157 J. Lost: 11.3 × 5 = 56 J", why: "Gravity pays m g h, which is 5 × 9.81 × 3.21 = 157 J. Friction takes its force times the 5 m of sliding.", ask: "How much does gravity pay, and how much does friction take?" },
      { do: "101 J left: v = √(2 × 101 / 5) = 6.4 m/s", why: "What's left is ½ m v², and solving for v gives the speed you saw." },
    ] },
    { kind: "number", question: "You push a crate 5 m across a floor and then 5 m back. Friction is 20 N all the way. How much energy has the round trip cost?", answer: 200, unit: "J", hint: "Friction turns around when you do, so it works against you both ways.", why: "20 × 10 = 200 joules. With gravity a round trip costs nothing, but with friction you pay in both directions. That's why there's no potential energy for friction." },
    { kind: "read", title: "Is any force truly wasteful?", body: [
      "So some forces give your energy back and others don't. Is that a real difference in nature? As far as anyone knows, it isn't. When you look closely enough, none of the basic forces ever loses any energy.",
      "Friction seems to lose it because we're watching the crate and not the atoms in the crate and the floor. There are far more than 10²⁶ of them, which is a 1 with 26 zeros, so following each one is hopeless. Instead we lump all their jiggling together and call it heat.",
      "So in practice we keep the simple bookkeeping and correct it: T + U goes down by the work done against friction, and that same amount shows up as heat. For the box on the rough slope, T + U was 60 J at the top and 36 J at the bottom. The missing 24 J are in the box and the slope, which are now very slightly warmer. Count the heat as well, and the total is 60 J all the way down.",
    ] },
    { kind: "read", title: "A new column every time", body: [
      "It took people a long time to find this out. Whenever some energy seemed to have disappeared, they went looking for a form of energy they hadn't been counting, and each time they found one: heat, the energy in chemical bonds, light, and later the energy in mass itself. Each of these became a new column in the energy accounts, and with all the columns included, the total has always come out right.",
      "That may sound like cheating. If you're allowed to add a new column whenever the sum is off, of course it always works out. But each kind of energy has its own formula, and you can test that formula separately, in cases where nothing seems to be missing. Heat, for example, is measured with a thermometer, and the same number of joules always warms the same amount of water by the same number of degrees.",
      "None of this is a proof. Conservation of energy is something we've observed, over and over, and nobody has ever found an exception.",
    ] },
    { kind: "read", title: "Two cases that need a remark", body: [
      "There are two cases among the basic forces where you have to be a little careful. The first is magnetism. A magnet's force on a moving charge depends on how fast the charge is going, so two charges can pass through the same place and feel different forces. A U that's just one number for each place can't describe that.",
      "Still, no energy gets lost. The magnetic force is always sideways to the motion, as we saw in the lesson on forces, so it never does any work. It can bend a charge's path, but T stays the same.",
      "The second case is electric forces that change with time. Then some of the energy travels off through space as waves. A radio antenna loses energy this way all day long, and a tiny bit of it arrives in your radio. If you count only the charges in the antenna, energy is missing, but if you include the waves, it's all there.",
    ] },
    { kind: "ask", question: "Water in a wide round tub swirls steadily. A toy boat goes around with it, a bit slower than the water, so the water pushes it forward all the way. Can we give every spot in the tub a potential energy for this push?", answer: 2, options: [
      { text: "Yes, because every spot has a definite push", why: "That isn't enough. Think about what has happened to the boat's energy when it comes back to where it started." },
      { text: "Yes, highest where the water is fastest", why: "Then the boat would have to lose energy somewhere on its way back to the start. But the water pushes it forward the whole way around." },
      { text: "No, because a full lap adds energy", why: "Right. After one lap the water has done work on the boat, yet the boat is back at the same spot. That spot would need two different values of U. The energy comes from whatever keeps the water turning." },
    ] },
    { kind: "read", title: "Friction made of nothing but gravity", body: [
      "Here's a case where you can watch something like friction come out of a force that never loses energy. Take two clusters of stars, each with a hundred thousand stars or so, and let them pass right through each other. There's so much room between the stars that they almost never hit. The only force at work is gravity.",
      "And yet the clusters come out moving apart more slowly than they came in. If they were slow to begin with, they might never separate at all. What happened to the energy? While the clusters were passing through each other, every star got tugged this way and that by all the others. So the stars now move around faster inside their own cluster, and the energy for that came from the motion of the clusters as a whole.",
      "If your telescope were too weak to pick out single stars, you'd see two fuzzy blobs that slowed down for no visible reason, and you'd call it friction. Someone who could follow every star would find that all the energy is still there.",
      "Two blocks rubbing against each other are the same story, with atoms instead of stars and electric forces instead of gravity. The motion of the block as a whole turns into jiggling of its atoms. Whether a force looks wasteful depends on how closely you look.",
    ] },
    { kind: "read", title: "Force is a slope", body: [
      "Back to the conservative forces. If you know the force, you can find U by adding up work. Can you also go the other way, and get the force from U?",
      "You can, and it takes only one small step. Let an object move a small step s in the direction of the force F. The force does the work F s, and U drops by that amount. So the force is the drop in U divided by the step. The step has to be small, so that the force doesn't have time to change along the way.",
      "That's what a derivative is for. dU/dx tells us how fast U grows as x grows. We want how fast it drops, so we put in a minus sign: F = −dU/dx.",
      "It helps to picture U as the height of a landscape. The derivative is the slope of the ground, and the minus sign says that things get pushed downhill. In the drawing the ground rises to the right, so the force points to the left. Where the ground is steep the force is strong, and where it's level there's no force at all.",
    ], sketch: {
      after: 4, kind: "curves", x: [0, 6], y: [0, 5], names: ["x", "U"], curves: [{ of: "0.4 + 0.11 x^2", tone: "green", name: "U" }], land: true, slope: { at: 3.6, run: 1.5, labels: ["dx", "dU"] }, also: [{ arrow: [[3.6, 1.8256], [1.9, 1.8256]], tone: "orange", weight: "thick", label: "F", side: "above", name: "push" }],
    } },
    { kind: "work", title: "Three slopes to test it", body: [
      "We have three potential energies for which we already know the force, so we can check whether the rule gives the right answers. Each time we'll take a small step s, see how much U grows, and divide by s.",
    ], lines: [
      { do: "Spring: U grows by ½ k × 2 x s = k x s", why: "Here U is ½ k x². When x grows by s, x² grows by 2 x s, plus an s² that's so tiny we can ignore it." },
      { do: "F = −k x", why: "Dividing by s gives the slope, k x, and the rule adds the minus sign. This is the law of the spring: the farther you stretch it, the harder it pulls back." },
      { do: "Near the ground: U = m g h grows by m g s, so F = −m g", why: "The slope is m g at every height, so the force is the same everywhere. The minus sign says it points down.", ask: "Now U = m g h. How much does it grow in a step s upward?" },
      { do: "Far out: U = −G M m / r grows by G M m s / r²", why: "In the last lesson we saw that 1/r drops by s / r² in a small step outward. U has a minus sign in front of it, so U grows." },
      { do: "F = −G M m / r²", why: "Divide by s and add the minus sign, and out comes Newton's law of gravity, pointing inward as it should." },
    ], end: "All three forces come back. Adding up the force gives you U, and taking the slope of U gives you the force again. It's the same relationship as between distance and speed." },
    { kind: "ask", question: "Along a line, the potential energy of a ball falls from 8 J at x = 0 to 2 J at x = 3 m, in a straight line. What force acts on the ball?", answer: 0, options: [
      { text: "2 N, toward larger x", why: "Right. U drops 6 joules in 3 meters, which makes 2 newtons, and the force points downhill." },
      { text: "2 N, toward smaller x", why: "The size is right, but that's the uphill direction. Things are pushed toward lower potential energy." },
      { text: "It gets weaker as U falls", why: "The force depends on how steep U is, and not on how big it is. A straight line is equally steep everywhere." },
    ] },
    { kind: "read", title: "How to read an energy curve", body: [
      "Once you have a graph of U, you can tell a lot about the motion without calculating anything. Think of a marble rolling in a bowl, where the curve is the shape of the bowl.",
      "The total T + U doesn't change, so we can draw it as a horizontal line, say at 8 J. At a place where U is 2 J, the other 6 J must be T. So the gap between the curve and the line shows you the kinetic energy, and where the curve is lowest, the marble is fastest.",
      "Now follow the marble up the side of the bowl. The gap shrinks, and at the two dots, where the curve meets the line, it's zero. The marble stops there. It can't go any farther, because U would have to be more than 8 J and T would have to be negative, and ½ m v² is never negative. So it turns around.",
      "The curve shows you the force as well, because the force is its slope. It's strongest high up on the sides, where the curve is steep, and it's zero at the bottom, where the curve is level.",
    ], sketch: {
      after: 2, kind: "curves", x: [0, 9], y: [0, 10.2], names: ["place", "energy"], curves: [{ of: "0.5 (x - 4.5)^2", tone: "green", label: "U", name: "U" }], land: true, levels: [{ y: 8, label: "T + U = 8 J", name: "total", from: 0.5, to: 8.5 }],
      marks: [{ x: 0.5, name: "turns" }, { x: 8.5, name: "turns" }],
      also: [{ line: [[2.5, 0], [2.5, 2]], tone: "blue", weight: "thick", label: "2 J", side: "left", name: "stored" }, { line: [[2.5, 2], [2.5, 8]], tone: "orange", weight: "thick", label: "6 J", side: "right", name: "movement" }, { dot: [2.5, 2], size: 2, tone: "gold", name: "marble" }],
    } },
    { kind: "try", title: "Reading an energy valley", body: ["Now try it on something real. This curve is a rough picture of the potential energy of two atoms at different distances from each other. The flat line is their total energy, so the gap between the two is their kinetic energy, and the atoms turn around where the lines meet. Raise the total slowly from the bottom of the valley to above zero."],
      demo: { plot: "atomvalley" },
      saw: "At the bottom of the valley the slope is zero, so there's no force and the atoms sit at rest. With a little more energy they swing in and out between two turning points. The left wall is steep, because atoms push back hard when you squeeze them together. The right side is gentler, so they swing farther out than in, and that's why most solids expand when you heat them. At zero or above there's nothing to turn them back, and the pair breaks apart. So the depth of the valley is the energy it takes to break the bond." },
    { kind: "read", title: "Fields", body: [
      "So far we've always talked about the force on some particular thing. But how does the Sun pull on the Earth across empty space in the first place? One useful way to think about it is that the Sun does something to the space around it, so that every point has an arrow telling you what force a mass would feel there. That's the gravitational field, g, and its size is the force on each kilogram.",
      "You've been using it all along. At the Earth's surface the field is 9.8 N on every kilogram, and that's the g in m g. Down here it's the same everywhere, so it looked like a plain number. In space it's an arrow that changes from point to point, long near a planet and shorter farther out, always pointing in the direction a mass would be pulled.",
      "The field splits the problem into two easier ones. First, what field do the Sun and the planets make? Each one makes its own, and we add the arrows. Second, what does that field do to a thing we put there? The force is mass times field, F = m g, and for that part you don't need to know where the field came from.",
    ], sketch: {
      after: 2, kind: "free", shows: "A planet with arrows of its field around it", parts: [
        { thing: "planet", at: [0, 0], size: 1.5, name: "planet" },
        { arrow: [[1.75, 0], [0.77, 0]], tone: "orange", name: "field" }, { arrow: [[1.237, 1.237], [0.545, 0.545]], tone: "orange", name: "field" }, { arrow: [[0, 1.75], [0, 0.77]], tone: "orange", label: "g", side: "right", name: "field" }, { arrow: [[-1.237, 1.237], [-0.545, 0.545]], tone: "orange", name: "field" },
        { arrow: [[-1.75, 0], [-0.77, 0]], tone: "orange", name: "field" }, { arrow: [[-1.237, -1.237], [-0.545, -0.545]], tone: "orange", name: "field" }, { arrow: [[-0, -1.75], [-0, -0.77]], tone: "orange", name: "field" }, { arrow: [[1.237, -1.237], [0.545, -0.545]], tone: "orange", name: "field" },
        { arrow: [[2.75, 0], [2.353, 0]], tone: "orange", name: "field" }, { arrow: [[1.945, 1.945], [1.664, 1.664]], tone: "orange", name: "field" }, { arrow: [[0, 2.75], [0, 2.353]], tone: "orange", name: "field" }, { arrow: [[-1.945, 1.945], [-1.664, 1.664]], tone: "orange", name: "field" },
        { arrow: [[-2.75, 0], [-2.353, 0]], tone: "orange", name: "field" }, { arrow: [[-1.945, -1.945], [-1.664, -1.664]], tone: "orange", name: "field" }, { arrow: [[-0, -2.75], [-0, -2.353]], tone: "orange", name: "field" }, { arrow: [[1.945, -1.945], [1.664, -1.664]], tone: "orange", name: "field" },
        { arrow: [[3.9, 0], [3.703, 0]], tone: "orange", weight: "thin", name: "field" }, { arrow: [[3.535, 1.648], [3.356, 1.565]], tone: "orange", weight: "thin", name: "field" }, { arrow: [[-3.535, 1.648], [-3.356, 1.565]], tone: "orange", weight: "thin", name: "field" }, { arrow: [[-3.9, 0], [-3.703, 0]], tone: "orange", weight: "thin", name: "field" },
        { arrow: [[-3.535, -1.648], [-3.356, -1.565]], tone: "orange", weight: "thin", name: "field" }, { arrow: [[3.535, -1.648], [3.356, -1.565]], tone: "orange", weight: "thin", name: "field" },
      ],
      alt: "A planet with arrows around it. All of them point to the planet. Those near it are long, and farther out they get shorter, four times shorter at twice the distance from the center.",
    } },
    { kind: "read", title: "Is the field only bookkeeping?", body: [
      "You could object that the field isn't really there. Masses pull on each other, and the arrows are just a convenient way of writing it down. As long as everything moves slowly, it's hard to argue with that.",
      "But suppose you shake an electric charge. Another charge far away feels it only later, because the effect travels at the speed of light. The first charge gives up some energy right away, but the second one doesn't receive any until the effect arrives. Where is that energy in the meantime? If it's never lost, it has to be somewhere in between, and the only thing in between is the field.",
      "Gravity does this too. In 2015, detectors picked up gravitational waves for the first time. They came from two black holes that had merged more than a billion years ago, and for all that time their energy had been crossing empty space. So we think of fields as real things.",
    ] },
    { kind: "read", title: "Adding numbers instead of arrows", body: [
      "To find the field of many masses, we have to add arrows, and that's a nuisance. You have to split each one into its parts, add up the parts, and put the sum back together. It would be much easier to add plain numbers.",
      "Potential energy is a plain number, so let's use it the same way we used the field. At every point, we write down the potential energy that a single kilogram would have there. This is called the potential, and its symbol is φ, the Greek letter phi. Around a mass M it's φ = −G M / r, which is our old U = −G M m / r with 1 kg for m. A thing of mass m then has the potential energy U = m φ.",
      "For many masses you just add up the potentials, with no directions to worry about.",
    ] },
    { kind: "work", title: "Two planets, one number", body: [
      "Say you're floating near two planets. The first has G M = 12 and is a distance 3 away from you. The second has G M = 20 and is 5 away, in a different direction. These are made-up numbers that keep the arithmetic easy, and φ comes out in joules per kilogram.",
    ], sketch: {
      kind: "free", shows: "You between two planets, 3 away from the first and 5 away from the second, which lies in quite another direction", points: { you: [0, 0], first: [-1.847, 2.364], second: [4.891, 1.04] }, parts: [
        { line: "you first", tone: "blue", label: "3", side: "right", name: "first" }, { line: "you second", tone: "gold", label: "5", side: "above", name: "second" },
        { thing: "planet", at: "first", size: 0.95, label: "G M = 12", side: "left", name: "first" }, { thing: "planet", at: "second", size: 1.13, tone: "gold", label: "G M = 20", side: "below", name: "second" }, { dot: "you", size: 1.6, label: "you", side: "below" },
      ],
    }, lines: [
      { do: "First planet: −12 / 3 = −4", why: "This is −G M / r for the first planet.", point: ["first", "you"] },
      { do: "Second planet: −20 / 5 = −4", why: "We use the same formula for the second. It doesn't matter in which direction the planet is, only how far away.", point: ["second", "you"] },
      { do: "φ = −4 − 4 = −8", why: "Now we add the two numbers, and we're done.", point: ["first", "second", "you"] },
      { do: "A thing of 3 kg has U = 3 × (−8) = −24 J", why: "The potential is the energy of one kilogram, so 3 kg gets three times as much.", ask: "How much potential energy does a thing of 3 kg have here?" },
    ], end: "That was a lot easier than adding arrows. But in the end we usually want to know the pull, and the pull is an arrow. How can we get an arrow out of a single number at each point?" },
    { kind: "read", title: "Three slopes make an arrow", body: [
      "We already know that force is the slope of the potential energy. In the same way, the field, which is the force on one kilogram, is the slope of the potential, apart from the minus sign, which we'll put back at the end. But in space you can step in many different directions, and the slope isn't the same in all of them. So we need three slopes: one along x, one along y and one along z. To find each one, you change that coordinate and hold the other two fixed.",
      "Picture a slanted board whose height stands for φ. If you take a step along x, the board rises by a certain amount. If you take an equally long step along y, it rises by a different amount, because the board is steeper one way than the other. The drawing has no room for z, but the idea is the same.",
      "A slope like this is called a partial derivative and is written with a curly d. For example, ∂φ/∂x tells you how fast φ changes when only x changes.",
      "Three numbers, one for each direction, are exactly what you need to make an arrow. The arrow made of these three slopes is called the gradient of φ, written ∇φ.",
    ], sketch: {
      after: 2, kind: "free", shows: "A slanted board over a level floor, and from its lowest corner one step along x and one along y. The board rises more along x than along y", view: { turn: -42, lift: 24 }, points: { O: [0, 0, 0], X: [3, 0, 0], Xu: [3, 0, 1.8], Y: [0, 3, 0], Yu: [0, 3, 0.6], Z: [3, 3, 2.4] }, parts: [
        { line: "O Xu Z Yu", closed: true, fill: true, tone: "gold", weight: "thin", name: "board" },
        { line: "O X", tone: "blue", weight: "thin", label: "step in x", side: "below", name: "x" }, { line: "X Xu", tone: "blue", weight: "thick", label: "rise", side: "right", name: "x" }, { line: "O Xu", tone: "blue", name: "x" }, { angle: "O X Xu", tone: "blue", name: "x" },
        { line: "O Y", tone: "green", weight: "thin", label: "step in y", side: "below", name: "y" }, { line: "Y Yu", tone: "green", weight: "thick", label: "rise", side: "left", name: "y" }, { line: "O Yu", tone: "green", name: "y" }, { angle: "O Y Yu", tone: "green", name: "y" },
        { dot: "O", size: 1.4 },
      ],
      alt: "A slanted board. From its lowest corner one step leads along x, and the board rises a lot on it. An equally long step leads along y, and there the board rises only a little.",
    } },
    { kind: "work", title: "One slope at a time", body: [
      "Let's work out a gradient once. We'll make up a potential, φ = x² y, and stand at the point x = 2, y = 3, where φ is 4 × 3 = 12. How fast does φ change in each direction?",
    ], lines: [
      { do: "Step s along x: x² grows by 2 x s", why: "We hold y still, so in this step it's just a fixed number. As before, we ignore the tiny s²." },
      { do: "∂φ/∂x = 2 x y = 12", why: "φ is x² times y, so it grows by 2 x s times y. We divide by s to get the slope and then put in x = 2 and y = 3." },
      { do: "∂φ/∂y = x² = 4", why: "This time x² is the fixed number, so φ grows by x² s, and dividing by s leaves x².", ask: "Now a step along y, with x held still. What is the slope?" },
      { do: "∂φ/∂z = 0", why: "There's no z in φ, so stepping along z changes nothing." },
      { do: "∇φ = (12, 4, 0)", why: "Together the three slopes make the gradient at this point, an arrow with 12 along x and 4 along y." },
    ], end: "At a different point you'd put in a different x and y and get a different arrow. So a potential, which is one number at each point, gives you an arrow at each point." },
    { kind: "read", title: "Down the steepest way", body: [
      "What does this arrow tell us? Take a small step with the parts a along x and b along y. Then φ grows by 12 a + 4 b, which is slope times step for each direction, added up. You've seen that pattern before: it's the dot product of the gradient and the step.",
      "Now imagine turning around on the spot and trying a step of the same length in every direction. The dot product is largest when the step points along the gradient, so that's the steepest way up. When the step is at right angles to the gradient, along the dotted line, the dot product is zero and you stay level. The length of the gradient is the slope in the steepest direction, which here is √(12² + 4²), or about 12.6.",
      "Things get pushed downhill, so the field is minus the gradient of the potential: g = −∇φ. It points the steepest way down. In the same way, force is minus the gradient of the potential energy, F = −∇U, which is our old F = −dU/dx for all directions at once.",
    ], sketch: {
      after: 2, kind: "free", shows: "The gradient as an arrow with 12 along x and 4 along y. At right angles to it runs the direction in which you stay level, and the field points the opposite way from the gradient", points: { P: [0, 0], G: [12, 4], X: [12, 0], up: [-2.055, 6.166], low: [1.439, -4.317], F: [-12, -4] }, parts: [
        { line: "low up", dash: true, tone: "green", label: "level", side: "above", name: "level" }, { arrow: "P X", tone: "blue", label: "12", side: "below", name: "parts" }, { arrow: "X G", tone: "blue", label: "4", side: "right", name: "parts" },
        { arrow: "P G", tone: "orange", weight: "thick", label: "∇φ", side: "above", name: "gradient" }, { arrow: "P F", tone: "purple", weight: "thick", label: "g", side: "above", name: "field" }, { angle: "up P G" }, { dot: "P", size: 1.4 },
      ],
    } },
    { kind: "read", title: "Volts", body: [
      "Electricity works the same way, with charge in place of mass. The electric potential is the energy for each unit of charge, so a charge q has the energy U = q φ, and as long as the charges stay still, the electric field is E = −∇φ. When charges move, there can be an extra piece, which we'll meet much later, along with magnetism.",
      "You already know the unit of this potential, because it's printed on every battery. One volt is one joule for each coulomb of charge, so a 9 volt battery gives 9 joules to every coulomb that passes through it.",
      "You can think of voltage as a height for charges. The plus end of the battery is 9 volts higher than the minus end. And as with any height, only the difference matters.",
    ] },
    { kind: "work", title: "A battery and two plates", body: [
      "Connect the two ends of that 9 volt battery to two flat metal plates, 2 mm apart. How strong is the electric field between them?",
    ], sketch: { kind: "plates", labels: { gap: "2 mm", plus: "9 volts", minus: "0" } }, lines: [
      { do: "Between wide plates the field is the same everywhere", why: "We saw this in the last lesson with a big flat sheet of matter, where the pull didn't depend on how far away you were. Electric forces also fall off as the square of the distance, so the same thing happens here.", point: ["field"] },
      { do: "The potential climbs evenly: 9 volts in 0.002 m", why: "The field is the slope of the potential. If the slope is the same everywhere, the potential must rise like a straight ramp from one plate to the other.", point: ["plus", "minus", "gap"] },
      { do: "9 ÷ 0.002 = 4,500 volts per meter", why: "The slope of a straight ramp is just the rise divided by the distance.", ask: "How steep is this ramp?" },
      { do: "1 volt per meter = 1 newton per coulomb", why: "A volt is a joule per coulomb, and a joule is a newton times a meter. Divide by a meter, and you're left with newtons per coulomb." },
      { do: "So 4,500 newtons on each coulomb", why: "That sounds enormous, but a coulomb is a huge amount of charge. A speck of dust carries far less than a billionth of one." },
      { do: "It points from the plus plate to the minus plate", why: "The potential is highest at the plus plate, and the field points downhill.", point: ["field", "plus", "minus"] },
    ], end: "It may seem odd that a small battery can make such a strong field. It works because the 9 volts drop over such a short distance. Halve the gap and the field doubles." },
    { kind: "number", question: "On a slanted board, the potential energy of a marble rises by 3 J for each meter you go east and by 4 J for each meter you go north. How large is the force on it along the board?", answer: 5, unit: "N", hint: "The force has two parts, one for each slope. They're at right angles, so add them as arrows.", why: "The force points downhill, so its parts are 3 N toward the west and 4 N toward the south. Together that's √(3² + 4²) = 5 N." },
    { kind: "work", title: "Check it: from the number back to the arrow", body: [
      "Now for the real test. Does the gradient of −G M / r give us back Newton's law, with the right strength and the right direction? Put the mass M at the origin and stand at the point (x, y, z). Your distance r from the mass is given by Pythagoras in three dimensions, r² = x² + y² + z².",
      "We'll find the slope along x. So we take a small step s along x, with y and z held fixed, and work out how much r changes, then 1/r, and then φ.",
    ], sketch: {
      kind: "free", shows: "The mass M at the origin, and you at a point x to the right and y up, at the distance r. A small step along x makes the distance a little longer", rough: "The step s is drawn much too large, and z is left out.", points: { M: [0, 0], P: [3, 2], X: [3, 0], N: [4.1, 2], F: [3.241, 1.581] }, parts: [
        { line: "M X", tone: "blue", label: "x", side: "below", name: "x" }, { line: "X P", tone: "quiet", label: "y", side: "right", name: "y" }, { angle: "M X P" }, { line: "M P", tone: "gold", weight: "thick", label: "r", side: "above", name: "r" }, { line: "M F", tone: "quiet", weight: "thin", name: "new" },
        { arc: "M", r: 3.60555, from: 33.6901, to: 23.0033, dash: true, tone: "quiet", name: "new" }, { arrow: "P N", tone: "orange", label: "s", side: "above", name: "step" }, { line: "F N", tone: "purple", weight: "thick", name: "growth" }, { dot: "M", size: 2, label: "M", side: "left", name: "mass" }, { dot: "P", size: 1.4, name: "you" },
      ],
      alt: "The mass M sits at the origin, and you are at the distance r from it, x to the right and y up. A small step s to the right makes the distance a little longer, by a piece that is shorter than the step.",
    }, lines: [
      { do: "r² grows by 2 x s", why: "Only x² changes, and in a small step it grows by 2 x s.", point: ["x", "step"] },
      { do: "r² also grows by 2 r × (growth of r)", why: "The same rule for squares works for r. If r grows by a little, r² grows by 2 r times that little.", point: ["r", "+growth", "+new"] },
      { do: "growth of r: x s / r", why: "Both lines describe the same change in r², so we set them equal and divide by 2 r. The purple piece is this growth. It's shorter than the step, because the step doesn't point straight away from the mass. If you stepped exactly sideways, x would be 0 and r wouldn't grow at all.", point: ["growth", "step"] },
      { do: "1/r drops by x s / r³", why: "In the last lesson we found that 1/r drops by the growth of r divided by r². We put in the growth we just found, and r times r² makes r³.", ask: "By how much does 1/r drop, when r grows by a little?" },
      { do: "φ rises by G M x s / r³", why: "φ is −G M / r, so because of the minus sign, φ goes up when 1/r goes down." },
      { do: "gx = −G M x / r³", why: "Divide by the step s, add the minus sign from g = −∇φ, and you have the x part of the field." },
    ], end: "This is the same formula we used in the lesson on Newton's laws to follow a planet around the Sun. There we got it from a triangle, and here it came out of a slope." },
    { kind: "read", title: "Newton's law is back", body: [
      "The y and z parts work out the same way, with y or z on top instead of x. So the whole field is the arrow (x, y, z) multiplied by −G M / r³.",
      "The arrow (x, y, z) goes from the mass out to you, and its length is r. That makes the strength of the field r × G M / r³, which is G M / r². And the minus sign turns the arrow around, so that it points back at the mass.",
      "That's Newton's law of gravity, direction and all. The single number φ at each point had the whole field in it.",
    ] },
    { kind: "read", title: "The pull of a mountain", body: [
      "This gives us a good way to find the pull of something lumpy, like a mountain. Cut the mountain into small bits, each with a mass dm, and add up their potentials:",
      "φ = −∫ G dm / r",
      "It's −G M / r again, once for each bit, where r is the distance from that bit to you. The ∫ tells us to add up all the bits.",
      "Once you know φ at the place where you're standing and just a small step away in each direction, you can take its three slopes, and minus those slopes is the pull on each kilogram. So you have only one sum to do. If you added up the pulls themselves, you'd need three, one for each direction.",
    ], sketch: {
      after: 3, kind: "free", shows: "A mountain with three of its small bits marked, and a line from you to each of them", points: { you: [-2.6, 0.75] }, parts: [
        { line: [[0, 0], [1, 1.5], [1.7, 1.9], [2.4, 3.1], [3.1, 2.7], [4, 1.6], [5.2, 0]], closed: true, fill: true, tone: "green", name: "mountain" }, { line: [[-3, 0], [5.6, 0]], tone: "quiet", weight: "thin" },
        { line: ["you", [1.35, 0.9]], tone: "blue", weight: "thin", name: "ways" }, { line: ["you", [2.35, 2.2]], tone: "blue", label: "r", side: "above", name: "ways" }, { line: ["you", [3.4, 0.4]], tone: "blue", weight: "thin", name: "ways" },
        { line: [[1.35, 0.7], [1.75, 0.7], [1.75, 1.1], [1.35, 1.1]], closed: true, fill: true, tone: "orange", weight: "thin", name: "bits" }, { line: [[2.35, 2], [2.75, 2], [2.75, 2.4], [2.35, 2.4]], closed: true, fill: true, tone: "orange", weight: "thin", name: "bits" }, { line: [[3.4, 0.2], [3.8, 0.2], [3.8, 0.6], [3.4, 0.6]], closed: true, fill: true, tone: "orange", weight: "thin", name: "bits" }, { text: "dm", at: [2.55, 1.66], tone: "orange", name: "bits" }, { dot: "you", size: 1.6, label: "you", side: "above" },
      ],
      alt: "A mountain with three of its small bits marked, one of them as dm, and lines from you to each of the three. One of these lines is marked r.",
    } },
    { kind: "number", question: "A mass sits at the origin, and its G M is 250, with distances in meters and the field in N/kg. You are at the point x = 3, y = 4, z = 0. How large is the x part of the field? Leave out the sign.", answer: 6, unit: "N/kg", hint: "r = √(3² + 4²) = 5, so r³ = 125. Then use G M x / r³.", why: "250 × 3 / 125 = 6, and it points back toward the mass. The y part is 250 × 4 / 125 = 8. Together they make √(6² + 8²) = 10, which is the same as 250 / 5², just as Newton's law says." },
    { kind: "try", title: "Potential and pull of a shell", body: ["Here's a last look at how the potential and the field go together. The graph is for a hollow shell of matter, like an empty planet, whose formulas we found in the last lesson. One curve is the potential, and the other is the pull toward the center. Change the size of the shell, and compare how steep the first curve is with how high the second one is."],
      demo: { plot: "shell" },
      saw: "Outside, the potential rises as you move away, steeply at first and then more and more gently, and the pull is strongest where the potential is steepest. The outside curves don't change with the size of the shell, because the total mass stays the same. Inside, the potential is flat, and with no slope there's no pull." },
    { kind: "ask", question: "You float inside that hollow planet, close to one wall. Why doesn't the near wall pull you in?", answer: 0, options: [
      { text: "The far side pulls just as hard the other way", why: "Right. Look at the wall through a narrow cone, once in each direction. If one side is twice as far away, the cone takes in 4 times as much wall there, but each piece pulls only a quarter as hard. For a force that falls off as the square of the distance, the two sides always balance." },
      { text: "Inside the shell, no part of the wall pulls on you", why: "Every piece of the wall pulls on you. What's surprising is that all those pulls cancel." },
      { text: "The planet pulls you toward its center instead", why: "There's nothing at the center to pull you. You can float anywhere inside and stay there." },
    ] },
  ],
  recap: [
    "For a conservative force, the work depends only on where you start and finish, so a round trip costs nothing.",
    "Potential energy gives each place a number, and T + U stays constant.",
    "A smooth track or a string can steer a thing, but it does no work.",
    "Friction turns energy into the motion of atoms. The basic forces don't lose any.",
    "Force is the slope of the potential energy, and it points downhill: F = −dU/dx, or F = −∇U in space.",
    "A field is the force on each kilogram, or on each unit of charge, at every point. It's minus the gradient of the potential.",
    "Next we'll look at motion near the speed of light. Much later, this same potential comes back in electricity, measured in volts.",
  ],
};
