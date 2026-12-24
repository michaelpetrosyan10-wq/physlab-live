import type { Lesson } from "../types";

export const LESSON: Lesson = {
  slug: "center-of-mass", title: "Balance and rolling", question: "Which rolls fastest: a ball, a disc or a ring?", minutes: 118,
  description: "Learn center of mass and moment of inertia by balancing a seesaw and racing a ball, a disc and a ring.",
  steps: [
    { kind: "read", title: "The balancing point", body: [
      "Rest a ruler on one finger. There is just one place where it does not tip, and it is the middle. For a hammer the place is close to the head. Every object has such a balancing point, the center of mass.",
      "You have met it before, in the lesson on rotation. Throw a stick, and it tumbles wildly. Yet one point in it follows the same smooth curve as a thrown ball. That is this very point.",
      "In this lesson we first learn to find it, for any shape. Then we ask how hard a shape is to turn around it. With both we can tell what wins a race down a ramp.",
    ] },
    { kind: "read", title: "An average that counts by mass", body: [
      "The rule for finding the point is an average. You know the plain kind. To average 2, 4 and 9, add them up, which gives 15, and divide by how many there are, 3. The average is 5. Each number counts once.",
      "Here a heavy piece must count more than a light one. A piece of 3 kg counts three times, as if three pieces of 1 kg sat at the same place. So measure how far along each piece of the object lies, count each piece by its mass, add up, and divide by the total mass M:",
      "X = (m₁ x₁ + m₂ x₂ + …)/M",
      "Here m₁ is the mass of the first piece, x₁ is its place along your ruler, and so on. The small 1 and 2 are only name tags for the pieces. The dots say: go on like this until every piece is counted. What comes out, X, is the place of the center of mass on the same ruler.",
      "That settles one direction. But a thing is also high and deep. So do the same for the height and for the depth, each with a ruler of its own. The three numbers together tell where the point is.",
    ] },
    { kind: "work", title: "Find it for a rod", body: [
      "Try it on the simplest thing there is, a light rod with 1 kg at the 0 mark and 3 kg at the 8 cm mark. The rod itself weighs so little that we leave it out. Where is the center of mass?",
    ], lines: [
      { do: "1 × 0 = 0", why: "The first piece, mass times place. It sits at the zero mark, so it adds nothing to the sum. Its mass will still count when we divide." },
      { do: "3 × 8 = 24", why: "The second piece: 3 kg, at 8 cm. The unit is kilogram times centimeter." },
      { do: "M = 1 + 3 = 4 kg", why: "The total mass. This is what we divide by, because the two pieces count four times in all." },
      { do: "X = (1 × 0 + 3 × 8)/4 = 6 cm", why: "The rule, with everything put in: 24 divided by 4. The kilograms above and below cancel, and centimeters are left, as they must for a place.", ask: "Will the point lie closer to the 1 kg or to the 3 kg?" },
      { do: "(0 + 8 + 8 + 8)/4 = 6", why: "The same thing as a plain average of four pieces of 1 kg, one at 0 and three at 8. That is what counting by mass means." },
      { do: "(1 × 10 + 3 × 18)/4 = 16 cm", why: "Now slide the ruler, so that the rod begins at its 10 cm mark. Every place has grown by 10, and so has the average: 64 / 4 = 16. That is again 6 cm from the light end. So you may put the zero of your ruler wherever it makes the work short." },
    ], end: "The point lies nearer to the heavy piece, because that piece counts three times as much." },
    { kind: "read", title: "Why it balances just there", body: [
      "Balance is the same rule in other words. To see it, use what we just found: the zero of the ruler may sit anywhere. So put it right at the center of mass. Then X is zero. And X is the sum divided by M, so the sum must be zero too:",
      "m₁ x₁ + m₂ x₂ + … = 0",
      "How can masses times places add up to nothing? The places to the right of the zero mark count as plus, and those to the left as minus. So the two sides must cancel. Measure the distances from the balancing point itself, and mass times distance on one side must match mass times distance on the other. That is the rule of the seesaw.",
      "Test it on our rod. The 1 kg is 6 cm away and the 3 kg is 2 cm away, and 1 × 6 = 3 × 2.",
      "Keep this sum in mind. More than once in this lesson a piece of a calculation will drop out because of it.",
    ] },
    { kind: "number", question: "A 30 kg child sits 2 m from the middle of a seesaw. How far out must a 40 kg child sit to balance?", answer: 1.5, unit: "m", hint: "Mass times distance must match on both sides: 30 × 2 = 40 × ?", why: "60 ÷ 40 = 1.5 m. The heavier child sits closer." },
    { kind: "read", title: "Why gravity seems to pull at one point", body: [
      "Gravity pulls on every atom of a hammer, not on one special spot. So why can one finger hold it?",
      "Look at the torques, the twists. Remember that a torque is a force times its distance from the pivot, as long as the force pulls square to the arm. Let the hammer lie level on your finger, the pivot. Then gravity, straight down, is square to it.",
      "The pieces to the right of your finger try to tip the hammer to the right, and the pieces to the left try to tip it to the left. To keep the two apart, call the distance x of a piece plus on the right side and minus on the left. Then the sum of all the twists tells us whether the hammer tips.",
    ] },
    { kind: "work", title: "Add up all the twists", body: [
      "Let g be the pull on each kilogram, about 9.8 N near the ground. How large is the twist of the whole hammer around your finger?",
    ], lines: [
      { do: "m g x", why: "One piece of mass m at distance x from your finger. It is pulled down with the force m g, and force times distance is its twist. On the left x is below zero, and so is the twist. It turns the other way." },
      { do: "m₁ g x₁ + m₂ g x₂ + …", why: "Add up all the pieces of the hammer." },
      { do: "g × (m₁ x₁ + m₂ x₂ + …)", why: "Every term holds the same g, so we may write it once, in front. Remember this line. It is the only place where we use that gravity is the same for every piece." },
      { do: "m₁ x₁ + m₂ x₂ + … = M X", why: "The bracket is the sum in our rule for the center of mass, before we divide by M.", ask: "Where have you seen the sum in the bracket before?" },
      { do: "total twist = M g X", why: "The total is g times the sum of m x, which is M g X. Here X is the distance of the center of mass from your finger." },
    ], end: "That is exactly the twist you would get if the whole weight hung at the center of mass. Put your finger there, and X is zero, so there is no twist. People often call this point the center of gravity. As long as gravity is the same for every piece, the two are one and the same." },
    { kind: "read", title: "Find it with a pin and a pencil", body: [
      "This gives a way to find the point without any adding. Hang a flat piece of cardboard from a pin through one corner. It swings until the center of mass is straight below the pin.",
      "Why there? The weight acts as if all of it hung at the center of mass, and it pulls straight down. If that point is off to one side, this pull twists the card back. Only when the point is straight below the pin is there no twist, and the card can hang still.",
      "Draw that line down the card. The center of mass is somewhere on it. Hang the card from another corner and draw again. The center of mass is on this line too. So the lines cross at the center of mass.",
    ] },
    { kind: "read", title: "Going deeper: when the pull is not quite even", body: [
      "One honest warning. We took g to be the same for every piece. But gravity grows weaker with the distance from the center of the Earth, as 1/r². For a ladder that hardly matters: at its top each kilogram is pulled less than at its foot by about one part in a million. So for a ladder our rule is as good as perfect.",
      "But in a long satellite the end nearer the Earth is pulled a little harder for its mass, so the pull no longer acts exactly at the center of mass. The twist is tiny. But no ground holds the satellite, and there is hardly any air up there, so even a tiny twist can slowly turn it.",
      "Which way? Let the satellite lean. The near end is pulled a bit too hard toward the Earth, and the far end a bit too weakly. Together they swing the near end down, until the satellite points at the Earth. So the small twist that is left can be useful: engineers have used it to keep one end of a satellite facing the ground.",
    ] },
    { kind: "ask", question: "A high jumper arches backward over the bar. Why does that help?", answer: 2, options: [
      { text: "It makes them lighter", why: "Nothing about bending changes their mass, or the pull of the Earth on it." },
      { text: "It gives an extra push in the air", why: "There is nothing to push on up there. The path of the center of mass is fixed at takeoff." },
      { text: "Their center of mass can pass under the bar while they go over it", why: "Right. The center of mass does not have to be inside the body. For a ring it is in the empty middle, and for an arched back it can lie just below. So the same jump clears a higher bar." },
    ] },
    { kind: "read", title: "Finding it piece by piece", body: [
      "Two shortcuts save most of the work. The first is symmetry. If a thing of even material looks the same when you swap left and right, the center of mass cannot be to the left or to the right, so it is on the middle line.",
      "Why can it not? Suppose it were a little to the left. Swap left and right, as a mirror does, and it would be a little to the right. But the swapped thing is just like the one you had, so its center must be where it was.",
      "That settles balls, boxes, rings and bricks at once.",
    ] },
    { kind: "work", title: "Take it apart", body: [
      "The second shortcut is to take the object apart. Find the center of mass of each part. Then pretend that each part is a single point there, holding all of its mass, and average the points.",
      "May we do that? Test it on three pieces in a row: 1 kg at 0, 1 kg at 4 cm and 2 kg at 8 cm.",
    ], lines: [
      { do: "(1 × 0 + 1 × 4 + 2 × 8)/4 = 5 cm", why: "First without the shortcut. All three pieces at once: 20 divided by the 4 kg." },
      { do: "(1 × 0 + 1 × 4)/2 = 2 cm", why: "Now with it. Take the first two as a group and find their center alone. Together they have 2 kg." },
      { do: "(2 × 2 + 2 × 8)/4 = 5 cm", why: "Put a single point of 2 kg at 2 cm in place of the group, and average it with the third piece. The same answer.", ask: "Should the point that stands for the group count as 1 kg or as 2 kg?" },
      { do: "2 × 2 = 1 × 0 + 1 × 4", why: "Here is the reason. The mass of the group times the place of its center is the very sum that its pieces make, because the center was found by dividing that sum by that mass. So the big sum does not change." },
    ], end: "This works for groups of any size, because an average of a big group can always be made by averaging smaller groups first, as long as each group counts by its size." },
    { kind: "number", question: "A hammer has a 0.9 kg steel head and a 0.3 kg handle. The middle of the handle is 16 cm from the middle of the head. How far from the middle of the head is the center of mass?", answer: 4, unit: "cm", hint: "Measure from the middle of the head. The head then counts 0.9 × 0 and the handle 0.3 × 16. Divide by the total mass.", why: "0.3 × 16 = 4.8, and 4.8 ÷ 1.2 = 4 cm. Check it the seesaw way: 0.9 × 4 = 3.6 on one side and 0.3 × 12 = 3.6 on the other." },
    { kind: "read", title: "When there are too many pieces", body: [
      "A triangle of cardboard has no convenient parts. So cut it, in your mind, into thin strips lying parallel to one side. Each strip balances at its own middle.",
      "Go from strip to strip, away from that side. The middle of each has moved over a little from the one before, always by the same amount. So the middles all lie on one line, from the middle of that side to the opposite corner. Every strip may be replaced by a point on this line. So the center of mass of the whole is somewhere on that line.",
      "But you could have cut parallel to either of the other sides, and that gives two more lines. The point must lie on all three lines, and they do cross at one point.",
      "We do not know yet how high this point is above the side where we began. That takes a sum over many strips.",
    ] },
    { kind: "work", title: "Five strips by hand", body: [
      "How high is it? Say the height is h. To average the heights, add up height × count for all the strips, and divide by the sum of the counts. In even cardboard, with all strips equally thick, a strip counts by its length.",
      "Do it once with numbers. Let the height be h = 1, and cut only five strips, each 0.2 thick.",
    ], lines: [
      { do: "count = 1 − y/h", why: "Let y be the height of a strip above the bottom side. A strip at height y has a length that shrinks evenly to zero at the tip, so it counts as 1 − y/h. Test it: at the bottom, y = 0, it counts 1. Halfway up it counts ½. At the tip, y = h, it counts 0." },
      { do: "0.9, 0.7, 0.5, 0.3, 0.1", why: "The middles of our five strips lie at the heights 0.1, 0.3, 0.5, 0.7 and 0.9. With h = 1 the count is 1 minus the height." },
      { do: "0.9 + 0.7 + 0.5 + 0.3 + 0.1 = 2.5", why: "The sum of the counts. It plays the part of the total mass." },
      { do: "0.09 + 0.21 + 0.25 + 0.21 + 0.09 = 0.85", why: "Height × count for each strip, added up: 0.1 × 0.9, then 0.3 × 0.7, then 0.5 × 0.5, and so on." },
      { do: "0.85 / 2.5 = 0.34", why: "Divide the one sum by the other. That is the average height.", ask: "Will the average come out above 0.5 or below it?" },
    ], end: "So the point is a bit more than a third of the way up. It is low because the long strips are at the bottom. Our answer is not quite exact, for a thick strip is itself wider below than above, and does not balance at its middle height. Ten strips give 0.335. The thinner the strips, the closer we come to one number, and that is the one we want." },
    { kind: "read", title: "Adding endlessly many slices", body: [
      "Adding endlessly many endlessly thin strips is integrating. You did it in the lesson on motion: the distance was the area under the graph of the speed, made of thin strips.",
      "Now stack up slices from the height 0 to the height h. A “slice of y” is a thin strip that lies at the height y and is also y long. Its area is y times its thickness. A slice of y² is y² long. What do all the areas add up to? For powers there is a simple rule. From 0 to h, slices of 1 add up to h, slices of y to h²/2, and slices of y² to h³/3.",
      "You can see the first two. Strips of length 1 make a rectangle, 1 wide and h high, so its area is h. Strips of length y grow evenly from 0 to h. They make a triangle, half of a square with the side h, so h²/2.",
      "Behind it is the rule for derivatives run backward. A derivative says how fast a thing grows, and y³ grows at the rate 3 y²: bring the power down in front, and lower it by one. So y³/3 grows at the rate y². Now look at the stack. The slice that comes on top at the height y is y² long, so the area of the stack grows at the rate y², too. Both begin at zero and grow alike. So the area is y³/3. To run the rule backward, then, go one power up, and divide by that power.",
      "Numbers agree. Take h = 1 and ten slices of y², at 0.05, 0.15 and so on up to 0.95. The ten squares add up to 3.325. Each slice is 0.1 thick, so the area is 0.3325, close to 1/3.",
    ] },
    { kind: "work", title: "One third of the way up", body: [
      "Now the triangle once more, with endlessly thin strips. First we want the sum of the counts, then the sum of height × count, and then we divide.",
      "One thing is new. Our rule adds up areas, so each strip is taken times its thickness. For the five strips, 0.2 thick, that makes 2.5 × 0.2 = 0.5 and 0.85 × 0.2 = 0.17. The height comes out the same as before, because the thickness cancels when we divide.",
    ], lines: [
      { do: "sum of the counts = h − h/2 = h/2", why: "The counts 1 − y/h add up to h − h/2, which is h/2. The slices of 1 give h. The slices of y give h²/2, and the h below the y turns that into h/2." },
      { do: "y × (1 − y/h) = y − y²/h", why: "Height × count is y − y²/h. We have only multiplied the bracket by y." },
      { do: "h²/2 − h²/3", why: "Add these up from 0 to h. The slices of y give h²/2. The slices of y² give h³/3, and divided by h that is h²/3." },
      { do: "h²/2 − h²/3 = h²/6", why: "A half is three sixths, and a third is two sixths. One sixth is left." },
      { do: "(h²/6) / (h/2) = h/3", why: "Divide the one by the other. A sixth divided by a half is a third, and h² divided by h is h.", ask: "How often does a half go into a sixth?" },
    ], end: "With h = 1 the two sums are 0.5 and 0.167, and the height is 0.333. Our five strips had come close, with 0.5, 0.17 and 0.34. We never said which side lies at the bottom, or how far the triangle leans. So the balancing point of any triangle is one third of the way up from any side." },
    { kind: "read", title: "A trick with a spinning shape", body: [
      "Here is a rule known since ancient times, named after Pappus of Alexandria. Take a flat shape and swing it around an axis that lies in its plane but does not cut through it. Think of a stiff paper flag that whirls once around its pole. It sweeps out a solid.",
      "The rule tells how large this solid is. The volume of the solid is the area of the shape times the distance its center of mass travels:",
      "volume = A × 2π X",
      "Here A is the area of the shape, and X is the distance of its center of mass from the axis. In one full turn the center goes along a circle of radius X, so it travels 2π X.",
    ] },
    { kind: "work", title: "Why the trick works", body: [
      "The reason is short. We cut the shape into small patches and see what each of them sweeps out.",
    ], lines: [
      { do: "a × 2π x", why: "A small patch of area a at distance x from the axis sweeps out a thin ring. Cut the ring open and bend it straight. It is a thin stick with the end face a, and its length is once around the circle, 2π x. So its volume is a × 2π x. (The inner side of the ring is a bit shorter and the outer side a bit longer. For a small patch that evens out.)" },
      { do: "2π × (a₁ x₁ + a₂ x₂ + …)", why: "Add up all the patches. The 2π is in every term, so we write it once, in front." },
      { do: "a₁ x₁ + a₂ x₂ + … = A X", why: "The sum of a × x is, by the meaning of an average, the whole area A times X, where X is the distance of the center. In even cardboard a patch counts by its area, as a piece of the hammer did by its mass." },
      { do: "volume = A × 2π X", why: "Put this in for the bracket." },
    ], end: "The patches far from the axis sweep out more, those near it less. The sum is the same as if the whole shape went around at the distance of its center of mass. A bent wire works in the same way, with its length in place of the area and the surface swept out in place of the volume." },
    { kind: "number", question: "Slice through a doughnut and you see a circle of dough with area 12 cm². The middle of that circle is 5 cm from the middle of the hole. What is the volume of the doughnut?", answer: 377, unit: "cm³", hint: "Area times the distance the center of the circle travels, which is 2π × 5.", why: "2π × 5 = 31.4 cm, and 12 × 31.4 = 377 cm³. We never needed to do any adding of slices." },
    { kind: "work", title: "Backward: the center of a half disc", body: [
      "Use it backward to find centers that are hard to get in other ways. A half disc of radius R swung around its straight edge makes a ball. We know the volume of the ball and the area of the half disc. So the rule must tell us how far the center lies from the straight edge.",
    ], lines: [
      { do: "volume = (4/3)π R³", why: "The volume of a ball, as you may know it from school." },
      { do: "area = π R²/2", why: "A full disc has π R², and we have half of one." },
      { do: "2π X = (4/3)π R³ / (π R²/2)", why: "Volume is area times the way of the center. So the way of the center, 2π X, is the volume divided by the area." },
      { do: "2π X = (8/3) R", why: "The π cancels. R³ divided by R² leaves R. And dividing by a half doubles 4/3 to 8/3." },
      { do: "X = 4R/(3π)", why: "Divide both sides by 2π. Half of 8/3 is 4/3, and the π goes below." },
      { do: "X = 0.42 R", why: "3 × 3.14 is 9.42, and 4 / 9.42 is 0.42.", ask: "Should the center be nearer to the straight edge or to the round one?" },
    ], end: "So the center is about 0.42 R from the straight edge, a little less than halfway out. That fits: the half disc is widest along its straight edge, so more of the cardboard lies there." },
    { kind: "work", title: "Going deeper: half a circle of wire", body: [
      "For a wire the rule says: surface = length × the way of the center. Use this backward too. Take half a circle of wire, and swing it around the line joining its ends. It sweeps out the skin of a ball.",
    ], lines: [
      { do: "surface = 4π R²", why: "The surface of a ball, again from school." },
      { do: "length = π R", why: "Once around a full circle is 2π R, and the wire is half of that." },
      { do: "2π X = 4π R² / (π R) = 4 R", why: "The way of the center is the surface divided by the length. The π cancels, and one R is left." },
      { do: "X = 2R/π", why: "Divide by 2π. That is 2 / 3.14, or 0.64." },
    ], end: "A half circle of wire has its center 2R/π, about 0.64 R, from the line joining its ends. That is farther out than for the half disc, because the wire has nothing near that line except its two ends. The center itself lies in the empty air." },
    { kind: "work", title: "Going deeper: the trick checks our triangle", body: [
      "Let the trick check our triangle, too. Swing a triangle with a right angle around its upright side H, and its foot D sweeps out a cone. How far from the upright side is the center of the triangle?",
    ], lines: [
      { do: "volume = π D² H/3", why: "The cylinder around the cone has the floor π D² and the height H. The cone has a third of its volume. That is our rule for slices again: from the tip down, the round slices grow as y², and y² adds up to y³/3." },
      { do: "area = D H/2", why: "The triangle is half of a rectangle with the sides D and H." },
      { do: "2π X = 2π D/3", why: "Divide the volume by the area. H cancels, and D² divided by D is D. Dividing by a half doubles, so one third becomes two thirds." },
      { do: "X = D/3", why: "Both sides hold 2π, so the rest must be equal." },
    ], end: "One third of the way out from the side. The strips said the same." },
    { kind: "read", title: "Turning around a point that is falling", body: [
      "The law of turning says torque = rate of change of angular momentum. (Angular momentum, for each piece, is its mass times its sideways speed times its distance from the point we turn around.) We worked it out around a point that stays still. A hammer thrown across a room turns around a point that is speeding up downward. Is the law still allowed?",
      "Around most accelerating points it is not. Around the center of mass it is.",
      "To see why, ride along with the center. In your accelerating view every piece seems to feel an extra force, opposite to the acceleration and proportional to its own mass, just as you are pressed back in a car that speeds up. It is the pseudo force, −m A, from the lesson on kinds of force. A is the acceleration of the point you ride on, m is the mass of the piece, and the minus sign means “the other way”. With this force added, you may use Newton's laws as if your point stood still.",
      "So the question becomes: does this extra force twist the hammer?",
    ] },
    { kind: "read", title: "Why the extra force does no harm", body: [
      "Compare it with gravity. Gravity pulls each piece with m g, its mass times a number that is the same for all pieces, and it pulls all of them the same way. The extra force m A is made in just the same way. So such a force acts like an even gravity.",
      "And an even gravity, as we saw with the hammer on a finger, gives no twist around the center of mass. So the extra force does no harm there, and the simple law survives.",
      "Choose another accelerating point, such as the end of the handle, and it does harm. It acts as if it pulled at the center of mass, and that is now off to one side. So there is a twist that is missing from the simple law.",
      "The result for the center of mass is a strong one. Any motion of a stiff body splits in two. The center moves as the outside force says. The turning around the center goes as the torque around the center says, as if the center were nailed down.",
    ] },
    { kind: "ask", question: "You toss a ruler so that it spins end over end. Forget the air. What does gravity do to its rate of spinning?", answer: 0, options: [
      { text: "Nothing, it spins at the same rate all the way", why: "Right. Gravity gives no torque around the center of mass, so the angular momentum around the center cannot change. The center rises and falls while the turning goes on steadily." },
      { text: "It slows on the way up and speeds up on the way down", why: "That is what the center of mass does. The turning is a separate story, and gravity has no twist around the center." },
      { text: "It spins faster and faster as it falls", why: "Something would have to twist it. Gravity pulls equally hard, for their mass, on both ends." },
    ] },
    { kind: "read", title: "Mass that is hard to turn", body: [
      "How hard something is to spin depends on more than its mass. It matters where the mass is. Each bit counts as its mass times the square of its distance from the axis. Add them all up and you have the moment of inertia:",
      "I = m₁ r₁² + m₂ r₂² + …",
      "Why the square? The distance r comes in twice. A bit twice as far out must move twice as fast to keep up with the same turning. And its momentum then counts with twice the distance in the angular momentum. Two times two is four.",
      "I does for turning what mass does for moving: torque = I × the turning acceleration, and angular momentum L = I ω, where ω is the turning speed in radians per second. (One radian is a turn by an arc as long as the radius. A full turn is 2π of them, about 6.28.)",
    ] },
    { kind: "read", title: "Some real shapes", body: [
      "Now some real shapes, each with total mass M.",
      "A thin ring of radius R turning like a wheel: every bit is at distance R. So each bit counts its mass times the same R². Add up, and the masses make M, so I = M R².",
      "A full disc has mass at all distances, and the bits near the axle hardly count. It comes out as only half as much I: ½ M R².",
      "A solid ball keeps even more of its mass near the axis: I = (2/5) M R².",
      "Where the ½ and the 2/5 come from we work out in a moment. An easier shape comes first.",
    ] },
    { kind: "work", title: "A stick swung by its end", body: [
      "Take a thin stick of length D swinging about one end. Its bits lie at all distances r from 0 to D, evenly spread.",
      "Add up mass times r² for all of them, and you have the total mass M times the average of r². So that average is what we are after.",
    ], lines: [
      { do: "0.01, 0.09, 0.25, 0.49, 0.81", why: "Numbers first. Take D = 1 and cut the stick into five equal pieces. Their middles are at 0.1, 0.3, 0.5, 0.7 and 0.9. These are the squares." },
      { do: "1.65 / 5 = 0.33", why: "Add up the five squares and divide by five, since all pieces have the same mass. It is more than ¼, the square of the middle distance ½, because squaring lifts the far pieces more than it lowers the near ones.", ask: "The average of r is ½. Is the average of r² then ¼?" },
      { do: "D³/3", why: "Now for endlessly thin pieces. By our rule, slices of r² from 0 to D add up to D³/3: one power up, and divide by that power." },
      { do: "(D³/3) / D = D²/3", why: "Divide by the length, and the average of r² is D²/3. For an average we divide by how much there is of the stick, and that is its length D." },
      { do: "I = M D²/3", why: "Mass times the average of r². For D = 1 this average is 0.333, and our five pieces gave 0.33." },
    ] },
    { kind: "read", title: "The long pole on the tightrope", body: [
      "Mass far from the axis counts the most. Tightrope walkers carry long poles for this reason. The ends are far from the rope, so the pole adds a great deal of I.",
      "How much? See a walker of 60 kg and 1.8 m as a stick that tips about its lower end. That has 60 × 1.8² / 3 = 65 kg·m². A pole of only 12 kg, but 10 m long and held in the middle, is two sticks of 6 kg and 5 m, each swinging by its end. That makes 2 × 6 × 5² / 3 = 100 kg·m².",
      "So with the pole the walker is more than twice as hard to turn. Torque is I times the turning acceleration, and the same torque therefore speeds up the tipping less than half as much. That makes the walker slow to tip, and leaves time to correct.",
    ] },
    { kind: "work", title: "Where do ½ and 2/5 come from?", body: [
      "In each case we need the average of r² over the whole shape, where r is the distance from the axis. As with the stick, I is M times this average.",
      "Take the disc. This time we need no slices, only a question: how much of the disc lies close to the middle?",
    ], lines: [
      { do: "π r² / (π R²) = r²/R²", why: "How much of its area lies within a distance r of the middle? A circle of radius r has the area π r², and the whole disc has π R². So the circle holds the share r²/R² of the disc." },
      { do: "half of the disc has r² below ½ R²", why: "Say R is 10 cm, so that r² runs from 0 to 100. The bits with r² below 50 fill a circle with the area 50 π, and the whole disc has 100 π. So half of the disc has r² below half of R²." },
      { do: "a quarter of the disc has r² below ¼ R²", why: "The same with 25 out of 100. So one quarter of the disc has its r² between 0 and 25, the next quarter between 25 and 50, and so on." },
      { do: "r² is spread evenly from 0 to R²", why: "The values of r² are spread perfectly evenly from 0 to R². (The values of r are not. There is more disc far out than near the middle.)" },
      { do: "average of r² = ½ R²", why: "The average of evenly spread values is the one in the middle, as the average of 1, 2, 3, 4 and 5 is 3." },
      { do: "I = ½ M R²", why: "Mass times the average of r². That is the ½ of the disc." },
    ] },
    { kind: "read", title: "A plan for the ball", body: [
      "The ball is harder. We need r, the distance from the axis, and this is not the distance from the center. A bit at the very top of the ball is far from the center, and yet it sits right on the axis.",
      "So we go in two steps. First we take the distance from the center and call it s. That is easier, because a ball is made of thin shells, like an onion, and all of a shell is at one distance s. We find the average of s². Then we ask how much of s² has to do with the axis.",
    ] },
    { kind: "work", title: "The ball: how far from the center?", body: [
      "For the ball, start with the distance s from its center. Cut the ball into shells, all equally thin. We want the average of s².",
    ], lines: [
      { do: "a shell at s counts as s²", why: "A thin shell at distance s has an area that grows as s². Twice as far out it has four times the area, and four times the mass." },
      { do: "average of s² = (sum of s² × s²) / (sum of s²)", why: "As always: value × count added up, divided by the sum of the counts. Here s² comes in twice, for two reasons. It is the value we want to average, and it is also the count of the shell." },
      { do: "s⁴ adds up to R⁵/5", why: "Value × count is s² × s², which is s⁴. By our rule for slices, from 0 to R: one power up, and divide by that power." },
      { do: "s² adds up to R³/3", why: "The counts, by the same rule." },
      { do: "(R⁵/5) / (R³/3) = (3/5) R²", why: "Divide, and the average is (3/5) R². R⁵ divided by R³ leaves R², and dividing by a third is the same as taking three times." },
    ], end: "That is more than half of R², since the outer shells hold the most." },
    { kind: "work", title: "The ball: how far from the axis?", body: [
      "But we want the distance from an axis, not from the center. Let the axis stand upright, along z. The directions x and y lie level.",
    ], lines: [
      { do: "s² = x² + y² + z²", why: "Pythagoras in space. In the level floor the distance squared is x² + y². Going up by z, square to the floor, adds z² in the same way." },
      { do: "average of x² = average of y² = average of z²", why: "A ball looks the same in all three directions, so none of them can have more than the others." },
      { do: "each average = (3/5) R² / 3 = R²/5", why: "Together they make (3/5) R². So x², y² and z² each get a third of the average." },
      { do: "r² = x² + y²", why: "The distance from the upright axis uses only x and y. How high up a bit sits makes no difference to its distance from an upright line.", ask: "Which of the three has nothing to do with the distance from an upright line?" },
      { do: "average of r² = R²/5 + R²/5 = (2/5) R²", why: "Two of the three thirds. So its square averages (2/5) R²." },
      { do: "I = (2/5) M R²", why: "Mass times the average of r². That is the 2/5 of the ball." },
    ] },
    { kind: "read", title: "One length for it all", body: [
      "Sometimes all of this is put into one length. Ask at what distance k the whole mass could sit, in a thin ring, and be just as hard to turn. A thin ring of radius k has M k². Then I = M k², so k² is the average of r², and k is its square root.",
      "For the disc the average is ½ R², and √½ is 0.71. So k is about 0.71 R. For the ball it is (2/5) R², and √0.4 is 0.63, so k is about 0.63 R. This length is called the radius of gyration.",
    ] },
    { kind: "try", title: "Move the axis", body: [
      "So far each axis had its own place: a stick about its end, a disc about its middle. What happens to I when we move the axis to another place?",
      "The graph shows the moment of inertia of a thin stick when the axis passes through it, or through a light arm beyond its end, at different places. Where is it easiest to turn? How does the curve rise as you move away?",
    ], demo: { plot: "axisinertia" },
      saw: "The lowest point is always at the middle, the center of mass. Moving the axis the same distance either way costs the same, and twice as far costs four times as much extra. The extra is just the mass times the square of the distance moved. A longer stick lifts the whole curve without changing its shape." },
    { kind: "read", title: "Moving the axis", body: [
      "The curve you saw is a rule for every shape, not only sticks. Let I₀ be the moment of inertia about an axis through the center of mass. Then about another axis parallel to it, a distance d away,",
      "I = I₀ + M d²",
      "It is called the parallel axis rule. Think of the axes as two flagpoles side by side.",
      "Here is why. When a body circles around a distant axis once, two things happen. Its center goes around a circle of radius d, and that is M d², as if all the mass sat at the center. Meanwhile the body turns once around its own center, as the Moon does, and that is I₀. (That is why the Moon always shows us the same face.)",
      "Are these two really all there is? Let us count it out.",
    ] },
    { kind: "work", title: "Is nothing missing?", body: [
      "Look down along the axis, so that you see it as a dot. Draw a line from this dot to the center of mass, d long, and on beyond it. Now take a bit of mass m. Let it lie x beyond the center, on the side away from the axis, and y off to the side of the line.",
    ], lines: [
      { do: "r² = (d + x)² + y²", why: "Along the line the bit is d + x from the axis, and it is y off to the side. Pythagoras gives the square of its distance from the axis." },
      { do: "(d + x)² = d² + 2 d x + x²", why: "Multiply out the bracket: d times d, x times x, and d times x twice." },
      { do: "d² gives M d²", why: "Now multiply by the mass and add up all the bits, one part after the other. The first part has the same d² for every bit, and the masses add up to M." },
      { do: "x² + y² gives I₀", why: "The last part, together with the y², is the square of the distance from the center of mass. Times the mass and added up, that is I₀, by its meaning." },
      { do: "2 d × (m₁ x₁ + m₂ x₂ + …) = 0", why: "The middle one adds up to 2 d times the sum of m x. But x is measured from the center of mass, so that sum is zero. This is the same fact that makes things balance.", ask: "The middle part, 2 d x, is not in our rule. What can have become of it?" },
    ], end: "So I = I₀ + M d², and nothing is missing. M d² can only add something, never take away. It follows that no parallel axis is easier to turn about than the one through the center of mass." },
    { kind: "number", question: "A 6 kg stick, 1 m long, has a moment of inertia of 0.5 kg·m² about its middle. What is it about one end?", answer: 2, unit: "kg·m²", hint: "The end is 0.5 m from the middle. I = I₀ + M d².", why: "0.5 + 6 × 0.5² = 0.5 + 1.5 = 2. The formula for the end says the same: 6 × 1² ÷ 3 = 2. So a stick is four times harder to swing by its end than to twirl by its middle." },
    { kind: "work", title: "A stick measured without slices", body: [
      "Here is a neat use of the rule. Suppose we do not know the moment of inertia of a stick about its middle. Whatever it is, it must be some number c times M D².",
      "Why must it? I is a sum of masses times lengths squared. A thin stick has only one mass, M, and one length, D, so mass and length are all it can depend on. In a stick twice as long every bit is twice as far out, and every square is four times as large. So the number c is the same for long and short sticks.",
      "Now glue two such sticks end to end, and find I about the middle of the long stick in two ways.",
    ], lines: [
      { do: "c × 2M × (2D)² = 8 c M D²", why: "The first way. The long stick is a stick too. It has mass 2M and length 2D, so about its middle it has c × 2M × (2D)². And (2D)² is 4 D², which makes 2 × 4 = 8." },
      { do: "c M D² + M (D/2)²", why: "The second way. You can also see it as two sticks, each turning about one of its ends. The end is D/2 from the stick's own middle, so the parallel axis rule gives this for each.", ask: "How far is the end of a short stick from its own middle?" },
      { do: "2 c M D² + ½ M D²", why: "Two of them. (D/2)² is ¼ D², and twice a quarter is a half." },
      { do: "8 c = 2 c + ½", why: "It is one and the same stick, so the two answers must agree. M D² stands in every term, and we divide by it." },
      { do: "c = 1/12", why: "Take 2 c away from both sides: 6 c = ½. Then divide by 6." },
      { do: "I = M D²/12", why: "That is the stick about its middle, and we never added up a single slice." },
      { do: "1/12 + 1/4 = 1/3", why: "And about its end? Moving the axis by D/2 adds M D²/4. One quarter is three twelfths, so together there are four twelfths, a third. That makes M D²/3, just what the slices gave us before." },
    ] },
    { kind: "read", title: "A shortcut for flat things", body: [
      "Lay a flat plate on the table, and draw two lines on it that cross at right angles, x and y. The plate can turn in three ways. It can turn like a wheel lying flat, about the upright line through the crossing. Or it can flip about the line x, or about the line y.",
      "For a flat thing the three moments of inertia belong together: the upright I is the sum of the two flat ones. So when you know two of them, or when the flat ones are alike, you get the rest for nothing.",
    ] },
    { kind: "work", title: "Where the shortcut comes from", body: [
      "Look at one bit of mass m on the plate, at the point (x, y). How much does it count about each of the three lines?",
    ], lines: [
      { do: "r² = x² + y²", why: "The distance r of the bit from the crossing, by Pythagoras. That is also its distance from the upright line." },
      { do: "m r² = m x² + m y²", why: "So its share of I about the upright axis through the crossing is m x² + m y². We only multiplied by m." },
      { do: "m y² belongs to the line x", why: "To reach the bit from the line x, you go y to the side. So its distance from that line is y, and not x.", ask: "How far is the bit at (x, y) from the line x?" },
      { do: "m x² belongs to the line y", why: "In the same way its distance from the line y is x. So those two parts are its shares about the two lines in the table." },
      { do: "the upright I is the sum of the two flat ones", why: "Add up all the bits. The shares m x² + m y² make the upright I. The shares m y² alone make the I about the line x, and the shares m x² alone the I about the line y." },
    ] },
    { kind: "read", title: "Coins and plates", body: [
      "Try it on a coin. Spun like a wheel it has ½ M R². Spun on its edge, about a line across the face, it must have half of that, ¼ M R². For all lines across the face are alike, and two of them make the whole.",
      "Now a plate with sides a and b. Here we know the flat ones and want the upright one. Turned about a middle line parallel to the side b, the plate is only a wide stick of length a: cut it into narrow strips across that line, and each is a stick that turns about its middle. It makes no difference where along the line a strip sits. So it has M a²/12. About the other middle line it has M b²/12.",
      "Add the two. Turning flat on the table about its middle, the plate has",
      "I = M (a² + b²)/12",
    ] },
    { kind: "work", title: "Going deeper: a disc with a hole", body: [
      "Cut a round hole of radius a out of the middle of a disc, as in a washer. What is I now, first turning like a wheel, and then turning on its edge?",
    ], lines: [
      { do: "r² runs evenly from a² to R²", why: "In a disc the values of r² are spread evenly from 0 to R². The bits with r² below a² are gone. The others are where they were, still evenly spread." },
      { do: "average of r² = ½ (a² + R²)", why: "The middle value lies halfway between the smallest and the largest: add them and take half. With a = 6 cm and R = 10 cm it is halfway between 36 and 100, and that is 68." },
      { do: "I = ½ M (a² + R²)", why: "Turning like a wheel, I is M times that. M is the mass of the washer, without the hole." },
      { do: "on its edge: ¼ M (a² + R²)", why: "A washer goes the same way as a coin: half of ½ M (a² + R²)." },
    ], end: "Test it at both ends. With no hole, a = 0, it is the full disc, ½ M R². With a hole nearly as large as the disc, a = R, it is a thin ring, M R². Both are right." },
    { kind: "read", title: "Does thickness matter?", body: [
      "Does thickness spoil this? For the upright axis, no. In a stack of equal plates each one turns just like the one below. Their shares of I add up, and so do their masses. So a brick still has M (a² + b²)/12, and a solid cylinder, which is a stack of coins, still has ½ M R².",
      "But adding up the two lines in the table works only for flat things. We used that a bit is only y away from the line x. In a tall stack much of the mass lies far above or below those lines as well, and that makes it harder to turn about them.",
    ] },
    { kind: "number", question: "A thin hoop has a mass of 2 kg and a radius of 0.5 m. You spin it like a coin on a table, about a line straight across its middle. What is its moment of inertia?", answer: 0.25, unit: "kg·m²", hint: "First find M R², which is for turning like a wheel. The two lines across the hoop share it equally.", why: "2 × 0.5² = 0.5 for turning like a wheel, and half of that is 0.25. Much of the hoop is now close to the axis, so it is easier to spin this way." },
    { kind: "work", title: "Turning a whole stack end over end", body: [
      "Now let the rules work together on a harder case. Take a solid cylinder of mass M, radius R and length D. Turn it end over end, about a line straight across its middle. What is I?",
      "See it as a stack of thin coins. Look at one of them, of mass m, at a distance z from the middle of the stack.",
    ], lines: [
      { do: "¼ m R²", why: "Turned about a line across its own face, a coin of mass m has ¼ m R². That is the coin on its edge." },
      { do: "¼ m R² + m z²", why: "But a coin at a distance z from the middle of the stack does not turn about its own line. It turns about one a distance z away, parallel to it. So the parallel axis rule adds m z²." },
      { do: "the first parts make ¼ M R²", why: "Add up all the coins. The ¼ R² is the same for each, and the masses add up to M." },
      { do: "the second parts make M × (average of z²)", why: "Here z is another number for each coin. So we need the average of z² along the stack." },
      { do: "average of z² = D²/12", why: "That is the same average as for a thin stick about its middle. The stick had I = M D²/12, and its I is M times the average.", ask: "For which shape have you just seen this very average?" },
      { do: "I = M (R²/4 + D²/12)", why: "Put the two together, with M in front." },
    ], end: "Always test such a formula where you know the answer. Squash the cylinder flat, D = 0, and it is a coin on its edge, ¼ M R². Make it very thin, R = 0, and it is a stick, M D²/12. Both are right." },
    { kind: "number", question: "A solid log has a mass of 10 kg, a radius of 0.2 m and a length of 0.6 m. What is its moment of inertia when it turns end over end about its middle?", answer: 0.4, unit: "kg·m²", hint: "R²/4 = 0.01 and D²/12 = 0.03.", why: "10 × (0.01 + 0.03) = 0.4. Rolling about its long axis it has only ½ × 10 × 0.2² = 0.2, so it is twice as hard to turn end over end." },
    { kind: "work", title: "Energy of turning", body: [
      "A spinning wheel that goes nowhere still has energy of motion, since every bit of it moves. How much?",
    ], lines: [
      { do: "v = r ω", why: "A bit at distance r from the axle goes along a circle. When the wheel turns by one radian, the bit moves on by r. And it turns by ω radians each second." },
      { do: "½ m v² = ½ m r² ω²", why: "The energy of motion of this bit. We put in r ω for v, and squared both of them." },
      { do: "½ × (m₁ r₁² + m₂ r₂² + …) × ω²", why: "Add them all. The ½ and the ω² are the same for every bit, so they stand outside." },
      { do: "energy of turning = ½ I ω²", why: "The bracket is the moment of inertia I, by its meaning." },
    ], end: "It is ½ m v² again, with I for mass and ω for speed." },
    { kind: "work", title: "Moving and turning at once", body: [
      "A wheel that rolls has both kinds: ½ M v² for the motion of its center and ½ I ω² for the turning about the center. You may simply add them. That should surprise you. Energy goes with the square of the speed, and the square of a sum has a mixed term. Where does it go?",
      "Take a bit at height y above the center of the wheel, or below it if y is minus. It moves with the center, at speed v. And the turning adds something to that.",
    ], lines: [
      { do: "speed along the road = v + y ω", why: "A turning wheel carries a bit at height y along at y ω, as we found on the grid in the lesson on rotation. At the top that is forward, and at the bottom, where y is minus, backward. (The turning also moves it up or down, at a speed we call w.)" },
      { do: "½ m ((v + y ω)² + w²)", why: "Its energy of motion. Along and up are at right angles, so the squares add up, by Pythagoras." },
      { do: "½ m v² + m v y ω + ½ m ((y ω)² + w²)", why: "Multiply out. There are three parts: a moving part, a mixed one and a turning one." },
      { do: "first: ½ M v²", why: "Add up all the bits. In the first part v is the same for all, and the masses make M." },
      { do: "last: ½ I ω²", why: "The last part holds only the speeds that the turning gives. That is the energy of turning about the center, which we just found." },
      { do: "mixed: v ω × (m₁ y₁ + m₂ y₂ + …) = 0", why: "The speeds v and ω stand in front. In the bracket each mass is multiplied by its height above the center of mass. That is the balancing sum once more, and it is zero." },
    ], end: "The mixed term drops out once more, as it did when we moved the axis, because it contains that same sum of mass times distance from the center of mass." },
    { kind: "read", title: "Rolling without slipping", body: [
      "If the wheel does not slip, the two are tied together. Think of the rim as a tape that is rolled out on the road. In one turn the wheel moves forward by its own edge, which is 2π R long. In the same time it has turned through 2π radians. So for each radian that it turns, it moves forward by R:",
      "v = R ω",
      "A wheel with a radius of 0.3 m that turns by 10 radians each second rolls along at 3 m/s.",
    ] },
    { kind: "ask", question: "A solid ball, a solid disc and a hollow ring start together down a ramp. Make a guess: which wins?", answer: 0, options: [
      { text: "The ball", why: "Right. Now see whether you guessed for the right reason." },
      { text: "The ring", why: "Think about where the ring keeps its mass, and how much energy its turning swallows." },
      { text: "They tie, like falling objects", why: "They would tie if they slid without friction. But these have to turn as well as move." },
    ] },
    { kind: "try", title: "The race", body: ["All three have the same ramp and roll without slipping."], demo: { widget: "race" },
      saw: "Ball, then disc, then ring. For its mass, each gets the same energy from the height, but the ring puts half of it into turning. The odd thing is that size and mass do not matter at all: every solid ball ties with every other solid ball." },
    { kind: "work", title: "Why size and mass drop out", body: [
      "Let us see where this order comes from. Write I = c M R², where c is a pure number that tells how the mass is spread: 2/5 for the ball, ½ for the disc, 1 for the ring.",
      "Each of them starts at rest and rolls down from height h. How fast is it at the bottom? All the energy must be there as motion, for the touching point does not slide, and nothing rubs.",
    ], lines: [
      { do: "M g h = ½ M v² + ½ I ω²", why: "Roll down from height h and the energy gained is M g h. It turns into moving and turning." },
      { do: "½ I ω² = ½ c M R² ω²", why: "Put c M R² in for I. The whole turns into ½ M v² + ½ c M R² ω²." },
      { do: "½ c M R² ω² = ½ c M v²", why: "Rolling ties the two speeds together. Since R ω = v, we may write v² for R² ω². And with that R has gone." },
      { do: "M g h = ½ M v² (1 + c)", why: "Both parts hold ½ M v², the first once and the second c times. That is ½ M v² (1 + c)." },
      { do: "g h = ½ v² (1 + c)", why: "Now M cancels. It stands on both sides." },
      { do: "v² = 2 g h / (1 + c)", why: "Take both sides times 2, and divide by the bracket." },
    ], end: "The mass has dropped out, and the size as well. Only the spread counts. The larger c is, the more goes into turning, and the slower the thing rolls." },
    { kind: "read", title: "From half a meter up", body: [
      "Put in numbers: h = 0.5 m and g = 9.8 m/s². Then 2 g h is 9.8.",
      "A block that slides without rubbing does not turn, so its c is 0. It arrives at √9.8 = 3.13 m/s. For the ball c is 2/5, so v² = 9.8 / 1.4 = 7, and it arrives at 2.65 m/s. In the same way the disc, with 1 + c = 1.5, gets to 2.56 m/s, and the ring, with 1 + c = 2, to 2.21 m/s.",
      "The same order holds at every height on the way down. And whoever is faster at every place of the ramp is also the first to arrive.",
    ] },
    { kind: "read", title: "A race of soup cans", body: [
      "Try it at home. Roll a full soup can and an empty one down a tilted tray. Before you look, decide which should win, and why.",
      "The empty one is nearly a ring, with c close to 1, and it comes in last. The full can wins, whatever is in it.",
      "Then race clear broth against thick soup. Thick soup has to turn along with its can, like a solid disc. The broth hardly turns with its can, so less energy goes into turning, and the broth wins.",
    ] },
    { kind: "number", question: "What percent of a rolling solid disc's energy of motion is energy of turning?", answer: 33.3, unit: "%", hint: "The moving part counts 1 and the turning part counts c = ½. What share of 1½ is ½?", why: "½ ÷ 1½ = 1/3, about 33.3%. For the ring it is half, and for the ball 2/7, about 29%." },
    { kind: "work", title: "Pulling inward costs work", body: [
      "Tie a ball to a string that runs down through a smooth tube. Swing the ball around, then pull the string so that the circle shrinks to half its radius. What happens to the turning, and to the energy?",
    ], lines: [
      { do: "L = m r² ω cannot change", why: "The string points at the center. So the line of its pull goes straight through the center, there is no lever arm, and it gives no torque. And without a torque the angular momentum stays." },
      { do: "I = m r² is a quarter", why: "Half the radius means a quarter of the I, because half squared is a quarter." },
      { do: "ω is four times as large", why: "L is I ω. If I is a quarter, ω must be four times what it was. So the ball turns four times as fast.", ask: "I has dropped to a quarter. What must ω do, so that I ω stays the same?" },
      { do: "½ I ω² = L²/(2I)", why: "What about the energy? Since L = I ω, ω is L/I. Then ½ I ω² is ½ I × L²/I², and one I cancels. So we can write ½ I ω² as L²/(2I)." },
      { do: "the energy is four times as large", why: "With L fixed and I down to a quarter, we divide by a quarter of what we divided by before. So the energy is four times what it was." },
    ], end: "The extra energy came from your hand. You pulled inward against a ball that kept trying to go straight, and the ball really moved inward, so you did work." },
    { kind: "work", title: "Going deeper: does the work come out right?", body: [
      "Check a small pull, one hundredth of r. The ball moves at speed v on a circle of radius r. We work out what your hand puts in, and then what the ball gains.",
    ], lines: [
      { do: "force = m v²/r", why: "The force needed to hold the ball in its circle is m v²/r: mass times the acceleration of a turn, v²/r." },
      { do: "work = m v²/r × r/100 = m v² ÷ 100", why: "Work is force times the distance moved, and that is r/100. The r cancels, so the work is m v² ÷ 100." },
      { do: "v grows by about 1/100", why: "Now the ball. Meanwhile r v cannot change, since L = m r v. If r is one part in a hundred smaller, v must be larger by about one part in a hundred: 1 / 0.99 = 1.0101." },
      { do: "v² grows by about 2/100", why: "The square counts the change twice. 1.01 × 1.01 is 1.0201." },
      { do: "½ m v² × 2/100 = m v² ÷ 100", why: "So v grows by about one part in a hundred, and v² by two. The energy ½ m v² gains two hundredths of itself, and that is m v² ÷ 100." },
    ], end: "They agree. And a long pull is many such small pulls, one after the other. So the sums agree for the whole way too." },
    { kind: "read", title: "The sideways push on a carousel", body: [
      "Now walk outward from the center of a turning carousel, along a painted straight line, while a motor keeps it turning at a steady ω.",
      "For a skater the turning gets slower when mass moves outward. Here the motor does not let it. So your angular momentum m r² ω grows as r grows, and there must be a torque on you. Only the floor under your feet can give it. How hard does it push?",
    ] },
    { kind: "work", title: "How large is the push?", body: [
      "Angular momentum grows at the rate of the torque. So let a short time t go by, while you walk outward at speed v, and see how much m r² ω has grown.",
    ], lines: [
      { do: "r becomes r + v t", why: "In a short time t, walking at speed v, r grows by v t." },
      { do: "(r + v t)² = r² + 2 r v t + (v t)²", why: "We need r², so multiply out the bracket: each piece squared, and the two times each other, twice." },
      { do: "r² grows by 2 r v t", why: "We leave out (v t)², because it is tiny times tiny. Try r = 2 m, v = 1 m/s and t = 0.01 s. Then 2 r v t is 0.04, and (v t)² is only 0.0001. In a shorter time it matters even less.", ask: "Which of the three pieces is the change, and which part of it is too small to matter?" },
      { do: "L grows by m ω × 2 r v t", why: "L is m r² ω, and your mass and the ω of the floor stay as they are." },
      { do: "torque = 2 m r ω v", why: "Torque is the change of L divided by the time, so the t goes. So the torque is 2 m r ω v." },
      { do: "F = 2 m ω v", why: "A torque is a sideways force times r, so divide by r, and this is the sideways force." },
    ], end: "The floor must push you sideways just to keep you on the line." },
    { kind: "read", title: "Two halves of the push", body: [
      "Where does the 2 come from? There are two reasons for the push, and they are equally large.",
      "Half of it is easy to see. The floor at distance r moves at the speed r ω. Each second you get v farther out, where the floor is faster by v ω, so you must be brought up to that speed. That is an acceleration of v ω, to the side.",
      "The other half is there because the direction in which you are walking is itself being turned. Draw your walking speed as an arrow of length v along the painted line. The line turns with the floor, and the arrow swings around with it. In a short time t it swings through the angle ω t, so its tip moves sideways by v × ω t. To swing an arrow of length v around at the rate ω therefore takes another v ω each second.",
      "Two times v ω, times your mass, is the 2 m ω v we found.",
    ] },
    { kind: "read", title: "What you feel", body: [
      "The floor pushes you to one side. To you it feels as if something were throwing you the other way. That apparent sideways throw is called the Coriolis force.",
      "It is separate from the outward throw, the centrifugal force m r ω², which you feel even when standing still. (You go around at the speed r ω. That takes an inward push of m (r ω)²/r, which is m r ω², and you feel thrown the other way.)",
    ] },
    { kind: "ask", question: "Seen from above, a carousel turns counterclockwise. You walk straight out from the center toward the edge. Which way do you feel thrown?", answer: 1, options: [
      { text: "To your left, along with the turning", why: "Left is the way the floor pushes you, to bring you up to its speed. You feel thrown the opposite way, as a car speeding up seems to throw you back." },
      { text: "To your right, against the turning", why: "Right. The floor farther out moves faster to your left than you do. You lag behind, and to you that feels like a push to the right." },
      { text: "Only outward, not to either side", why: "Outward is all you feel when you stand still. As soon as you walk, there is a sideways part as well, 2 m ω v." },
    ] },
    { kind: "number", question: "You have a mass of 50 kg and walk outward at 1.2 m/s on a carousel turning at 0.5 radians per second. How large is the sideways force from the floor?", answer: 60, unit: "N", hint: "Multiply 2 × m × ω × v.", why: "2 × 50 × 0.5 × 1.2 = 60 N, like the weight of 6 kg pushing you sideways. That is why it is so hard to walk straight on one." },
    { kind: "read", title: "What is really there?", body: [
      "Does anything throw you? Watch from the ground while a puck slides outward over a carousel of perfectly slippery ice. Nothing holds the puck, so it goes straight, and the floor turns away under it. Only the riders, who turn with the floor, see it curve.",
      "So the throw has no source you could point to. It is what straight motion looks like from something that turns. The real push is the floor's, and it is there because walking along the painted line is not straight motion. Seen from the ground, that path is a spiral.",
    ] },
    { kind: "read", title: "What speeds up the skater", body: [
      "The same push explains the skater. Nothing outside twists them, so what makes the body turn faster when the arms come in? The arms do.",
      "A hand far out moves faster than places nearer the axis. Pulled inward, it brings its high speed along. So it runs ahead of the body and drags it along by the shoulder. The body speeds up, and the hand is held back.",
      "The same 2 m ω v is behind it, with v the speed at which the hand comes in. For the walker the floor pushed forward, since the way led outward. For the hand the way leads inward, so everything is turned around: the body holds the hand back, and by Newton's third law the hand pushes the body forward.",
    ] },
    { kind: "read", title: "The Earth is a slow carousel", body: [
      "The Earth turns once in a day, by 6.28 radians in about 86,400 seconds. So its ω is only 0.000073 radians per second. The sideways throw 2 m ω v gives a loose thing the acceleration 2 ω v. That holds at the poles. Elsewhere it is less.",
      "The effect is far too weak to steer the water in a sink. In the few seconds before the water is gone, it gains a sideways speed of about a hair's width each second. Any swirl that your hand left in it is far stronger.",
      "But air that travels for a day over hundreds of kilometers is turned aside by it. A wind of 10 m/s picks up as much as 2 × 0.000073 × 10 × 3,600 = 5 m/s to the side in a single hour. That is half of its own speed.",
    ] },
    { kind: "read", title: "Why storms whirl", body: [
      "Which way does the air drift? Look down on the North Pole from space. The Earth turns counterclockwise there, just like our carousel. So in the north the air drifts to its right.",
      "Air rushing in toward a region of low pressure therefore misses the middle. From wherever it comes, it passes to the right of the middle, and so it has the middle on its left. The low pressure keeps pulling it in. So it goes around, always with the middle on its left, and that is counterclockwise as seen from above.",
      "South of the equator, looking down on the South Pole, the Earth turns clockwise. There the air drifts to its left, and storms turn the other way.",
    ] },
    { kind: "work", title: "Walking around instead of outward", body: [
      "Suppose you stay at distance r from the center and walk around, with the turning, at speed v as measured on the floor. You go in a circle, so the floor must push you inward. How hard?",
    ], lines: [
      { do: "speed from the ground: v + r ω", why: "Someone on the ground sees you go faster: v + r ω. The floor carries you along at r ω, and your walking comes on top." },
      { do: "inward push = m (v + r ω)²/r", why: "To keep anything on a circle takes an inward force, mass × speed² ÷ radius. The speed is the one seen from the ground, where Newton's laws hold without extra forces." },
      { do: "(v + r ω)² = v² + 2 v r ω + r² ω²", why: "Multiply that out, as we did before." },
      { do: "m v²/r + 2 m ω v + m ω² r", why: "Now each part times m and divided by r. In the middle part r cancels. In the last, one of the two r's cancels." },
    ], end: "The first part is what you would need on a floor that stood still. The last is what you need when you only stand there. The middle part comes from doing both at once, and it is 2 m ω v again." },
    { kind: "read", title: "It is the same in every direction", body: [
      "So the Coriolis force does not care which way you walk. We tried outward and around. Any other walk is a bit of both, as an arrow can be split into two parts at right angles. Each part brings its own push to the side, and the two add up to one that is square to your way.",
      "Out, in or around, its size is 2 m ω v, and on a floor that turns counterclockwise you always feel it to your right. Check it on the walk around, with the turning. The center is on your left. The floor pushes you toward it, to the left, and you feel thrown outward, to the right.",
      "Only one kind of motion escapes it: motion along the axis itself. Climb straight up a pole on the carousel. Your distance from the axis stays the same, so the floor speed there is the same too. And the direction in which you climb, up, is not turned by the carousel. Both reasons for the push are gone.",
    ] },
    { kind: "ask", question: "You are 3 m from the center of a carousel, and the floor there moves at 1.5 m/s. You walk at 1.5 m/s around the circle, against the turning. How large is the inward push from the floor?", answer: 2, options: [
      { text: "Twice as large as when you stand still on it", why: "That would need more speed as seen from the ground. You are walking against the floor, so there you have less." },
      { text: "The same as when you stand still on it", why: "Standing still on it, you are carried around at 1.5 m/s. Now you are not." },
      { text: "Zero", why: "Right. Seen from the ground you stay in one place while the floor slides away under you, so nothing needs to bend your path. On the carousel you would count three throws. For each kilogram there is 0.75 N outward because you walk in a circle, 0.75 N outward because the floor turns, and 1.5 N to your right, toward the center. They cancel." },
    ] },
  ],
  recap: [
    "The center of mass is an average of position in which each piece counts by its mass. Mass times distance matches on both sides of it.",
    "Even gravity gives no twist around the center of mass, so a thrown body moves with its center and turns around it as two separate stories.",
    "Swing a flat shape around an axis: volume = area × distance its center of mass travels.",
    "Moment of inertia counts mass times distance squared. Away from the center, I = I₀ + M d².",
    "Shapes worth knowing: ring M R², disc ½ M R², ball (2/5) M R², stick M D²/12 about its middle and M D²/3 about its end.",
    "Energy of turning is ½ I ω². In a rolling race only the spread of the mass matters.",
    "Move over something that turns and you need an extra sideways push, 2 m ω v, whichever way you walk.",
    "What comes next: spinning things whose axle is free to swing. They do not fall when you expect them to.",
  ],
};
