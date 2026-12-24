import type { Lesson } from "../types";

export const LESSON: Lesson = {
  slug: "center-of-mass", title: "Balance and rolling", question: "Which rolls fastest: a ball, a disc or a ring?", minutes: 52,
  description: "Learn center of mass and moment of inertia by balancing a seesaw and racing a ball, a disc and a ring.",
  steps: [
    { kind: "read", title: "The balancing point", body: [
      "Rest a ruler on one finger. There is just one place where it does not tip, and it is the middle. For a hammer the place is close to the head. Every object has such a balancing point, the center of mass. It is also the point that moves so simply when you throw the thing.",
      "The rule for finding it is an average. Measure how far along each piece of the object lies, count each piece by its mass, add up, and divide by the total mass M: X = (m₁ x₁ + m₂ x₂ + …)/M. Here m₁ is the mass of the first piece, x₁ is its place along your ruler, and so on. Do the same for the height and for the depth.",
      "Try it on the simplest thing there is, a light rod with 1 kg at the 0 mark and 3 kg at the 8 cm mark. X = (1 × 0 + 3 × 8)/4 = 6 cm. The point lies nearer to the heavy piece, because that piece counts three times as much.",
      "Balance is the same rule in other words. Measure the distances from the balancing point itself, and mass times distance on one side must match mass times distance on the other. On our rod the 1 kg is 6 cm away and the 3 kg is 2 cm away, and 1 × 6 = 3 × 2.",
    ] },
    { kind: "number", question: "A 30 kg child sits 2 m from the middle of a seesaw. How far out must a 40 kg child sit to balance?", answer: 1.5, unit: "m", hint: "Mass times distance must match on both sides: 30 × 2 = 40 × ?", why: "60 ÷ 40 = 1.5 m. The heavier child sits closer." },
    { kind: "read", title: "Why gravity seems to pull at one point", body: [
      "Gravity pulls on every atom of a hammer, not on one special spot. So why can one finger hold it? Look at the torques, the twists. A piece of mass m at distance x to one side of your finger gives a twist m g x. Here g is the pull on each kilogram. Add up all the pieces: the total is g times the sum of m x, which is M g X. That is exactly the twist you would get if the whole weight hung at the center of mass. Put your finger there, and X is zero, so there is no twist. People often call this point the center of gravity. As long as gravity is the same for every piece, the two are one and the same.",
      "This gives a way to find the point. Hang a flat piece of cardboard from a pin through one corner. It swings until the center of mass is straight below the pin. Draw that line down the card. Hang it from another corner and draw again. The lines cross at the center of mass.",
      "One honest warning. We took g to be the same for every piece. For a ladder that is as good as perfect. But in a long satellite the end nearer the Earth is pulled a little harder for its mass, so the pull no longer acts exactly at the center of mass. The small twist that is left can be useful: engineers have used it to keep one end of a satellite facing the ground.",
    ] },
    { kind: "ask", question: "A high jumper arches backward over the bar. Why does that help?", answer: 2, options: [
      { text: "It makes them lighter", why: "Nothing about bending changes their mass, or the pull of the Earth on it." },
      { text: "It gives an extra push in the air", why: "There is nothing to push on up there. The path of the center of mass is fixed at takeoff." },
      { text: "Their center of mass can pass under the bar while they go over it", why: "Right. The center of mass does not have to be inside the body. For a ring it is in the empty middle, and for an arched back it can lie just below. So the same jump clears a higher bar." },
    ] },
    { kind: "read", title: "Finding it piece by piece", body: [
      "Two shortcuts save most of the work. The first is symmetry. If a thing of even material looks the same when you swap left and right, the center of mass cannot be to the left or to the right, so it is on the middle line. That settles balls, boxes, rings and bricks at once.",
      "The second is to take the object apart. Find the center of mass of each part. Then pretend that each part is a single point there, holding all of its mass, and average the points. This works because an average of a big group can always be made by averaging smaller groups first, as long as each group counts by its size.",
    ] },
    { kind: "number", question: "A hammer has a 0.9 kg steel head and a 0.3 kg handle. The middle of the handle is 16 cm from the middle of the head. How far from the middle of the head is the center of mass?", answer: 4, unit: "cm", hint: "Measure from the middle of the head. The head then counts 0.9 × 0 and the handle 0.3 × 16. Divide by the total mass.", why: "0.3 × 16 = 4.8, and 4.8 ÷ 1.2 = 4 cm. Check it the seesaw way: 0.9 × 4 = 3.6 on one side and 0.3 × 12 = 3.6 on the other." },
    { kind: "read", title: "When there are too many pieces", body: [
      "A triangle of cardboard has no convenient parts. So cut it, in your mind, into thin strips lying parallel to one side. Each strip balances at its own middle. The middles all lie on one line, from the middle of that side to the opposite corner. So the center of mass is somewhere on that line. But you could have cut parallel to either of the other sides. The point must lie on all three lines, and they do cross at one point.",
      "How high is it? Say the height is h. A strip at height y has a length that shrinks evenly to zero at the tip, so it counts as 1 − y/h. To average the heights, add up height × count for all the strips, and divide by the sum of the counts.",
      "Adding endlessly many endlessly thin strips is integrating, and for powers there is a simple rule. It is the rule for derivatives run backward: go one power up, and divide by that power. From 0 to h, slices of 1 add up to h, slices of y to h²/2, and slices of y² to h³/3.",
      "The counts 1 − y/h add up to h − h/2, which is h/2. Height × count is y − y²/h, and that adds up to h²/2 − h²/3, which is h²/6. Divide the one by the other, and the answer is h/3. The balancing point of any triangle is one third of the way up from any side.",
    ] },
    { kind: "read", title: "A trick with a spinning shape", body: [
      "Here is a rule known since ancient times, named after Pappus of Alexandria. Take a flat shape and swing it around an axis that lies in its plane but does not cut through it. It sweeps out a solid. The volume of the solid is the area of the shape times the distance its center of mass travels.",
      "The reason is short. A small patch of area a at distance x from the axis sweeps out a thin ring of volume a × 2π x. Add up all the patches. The sum of a × x is, by the meaning of an average, the whole area A times X, where X is the distance of the center. So the volume is A × 2π X.",
      "Use it backward to find centers that are hard to get in other ways. A half disc of radius R swung around its straight edge makes a ball. The ball has volume (4/3)π R³ and the half disc has area π R²/2. So 2π X = (8/3) R, and X = 4R/(3π), about 0.42 R from the straight edge. A bent wire works in the same way, with its length in place of the area and the surface swept out in place of the volume. A half circle of wire has its center 2R/π, about 0.64 R, from the line joining its ends.",
      "Let it check our triangle, too. Swing a triangle with a right angle around its upright side H, and its foot D sweeps out a cone. A cone has the volume π D² H/3, and the triangle has the area D H/2. Divide, and 2π X = 2π D/3. So X = D/3, one third of the way out from the side. The strips said the same.",
    ] },
    { kind: "number", question: "Slice through a doughnut and you see a circle of dough with area 12 cm². The middle of that circle is 5 cm from the middle of the hole. What is the volume of the doughnut?", answer: 377, unit: "cm³", hint: "Area times the distance the center of the circle travels, which is 2π × 5.", why: "2π × 5 = 31.4 cm, and 12 × 31.4 = 377 cm³. We never needed to do any adding of slices." },
    { kind: "read", title: "Turning around a point that is falling", body: [
      "The law of turning says torque = rate of change of angular momentum. We worked it out around a point that stays still. A hammer thrown across a room turns around a point that is speeding up downward. Is the law still allowed?",
      "Around most accelerating points it is not. Around the center of mass it is. To see why, ride along with the center. In your accelerating view every piece seems to feel an extra force, opposite to the acceleration and proportional to its own mass, just as you are pressed back in a car that speeds up. (It is the pseudo force, −m A, from the lesson on kinds of force.) Such a force acts like an even gravity. And an even gravity, as we just saw, gives no twist around the center of mass. So the extra force does no harm there, and the simple law survives.",
      "That is a strong result. Any motion of a stiff body splits in two. The center moves as the outside force says. The turning around the center goes as the torque around the center says, as if the center were nailed down.",
    ] },
    { kind: "ask", question: "You toss a ruler so that it spins end over end. Forget the air. What does gravity do to its rate of spinning?", answer: 0, options: [
      { text: "Nothing, it spins at the same rate all the way", why: "Right. Gravity gives no torque around the center of mass, so the angular momentum around the center cannot change. The center rises and falls while the turning goes on steadily." },
      { text: "It slows on the way up and speeds up on the way down", why: "That is what the center of mass does. The turning is a separate story, and gravity has no twist around the center." },
      { text: "It spins faster and faster as it falls", why: "Something would have to twist it. Gravity pulls equally hard, for their mass, on both ends." },
    ] },
    { kind: "read", title: "Mass that is hard to turn", body: [
      "How hard something is to spin depends on more than its mass. It matters where the mass is. Each bit counts as its mass times the square of its distance from the axis. Add them all up and you have the moment of inertia: I = m₁ r₁² + m₂ r₂² + …. Torque = I × the turning acceleration, and angular momentum L = I ω, where ω is the turning speed in radians per second.",
      "Now some real shapes, each with total mass M. A thin ring of radius R turning like a wheel: every bit is at distance R, so I = M R². A full disc has mass at all distances, and only half as much I: ½ M R². A solid ball keeps even more of its mass near the axis: I = (2/5) M R². For a thin stick of length D swinging about one end, slices of r² from 0 to D add up to D³/3. Divide by the length, and the average of r² is D²/3, so I = M D²/3.",
      "Tightrope walkers carry long poles for this reason. The ends are far from the rope, so the pole adds a great deal of I. That makes the walker slow to tip, and leaves time to correct.",
    ] },
    { kind: "read", title: "Where do ½ and 2/5 come from?", body: [
      "In each case we need the average of r² over the whole shape. Take the disc. How much of its area lies within a distance r of the middle? A circle of radius r has the area π r², so it holds the share r²/R² of the disc. That means half of the disc has r² below half of R², a quarter of the disc has r² below a quarter of R², and so on. The values of r² are spread perfectly evenly from 0 to R². The average of evenly spread values is the one in the middle, ½ R². Cut a round hole of radius a out of the middle, as in a washer, and r² runs evenly from a² to R². The middle value is then ½ (a² + R²), and I is M times that.",
      "For the ball, start with the distance s from its center. A thin shell at distance s has an area that grows as s². So the average of s² is the sum of s² × s² over all shells, divided by the sum of s². By our rule for slices, s⁴ adds up to R⁵/5 and s² to R³/3. Divide, and the average is (3/5) R².",
      "But we want the distance from an axis, not from the center. Pythagoras in space says s² = x² + y² + z². A ball looks the same in all three directions, so x², y² and z² each get a third of the average: R²/5. The distance from the upright axis uses only x and y. So its square averages (2/5) R².",
      "Sometimes all of this is put into one length. Ask at what distance k the whole mass could sit, in a thin ring, and be just as hard to turn. Then I = M k², so k² is simply the average of r². For the disc k is about 0.71 R, and for the ball about 0.63 R. It is called the radius of gyration.",
    ] },
    { kind: "try", title: "Move the axis", body: [
      "The graph shows the moment of inertia of a thin stick when the axis passes through it, or through a light arm beyond its end, at different places. Where is it easiest to turn? How does the curve rise as you move away?",
    ], demo: { plot: "axisinertia" },
      saw: "The lowest point is always at the middle, the center of mass. Moving the axis the same distance either way costs the same, and twice as far costs four times as much extra. The extra is just the mass times the square of the distance moved. A longer stick lifts the whole curve without changing its shape." },
    { kind: "read", title: "Moving the axis", body: [
      "The curve you saw is a rule for every shape, not only sticks. If I₀ is the moment of inertia about an axis through the center of mass, then about another axis parallel to it, a distance d away, I = I₀ + M d². It is called the parallel axis rule.",
      "Here is why. When a body circles around a distant axis once, two things happen. Its center goes around a circle of radius d, and that is M d². Meanwhile the body turns once around its own center, as the Moon does, and that is I₀. To check that nothing is missing, take a bit of mass that lies x beyond the center, on the side away from the axis. Its distance squared starts with (d + x)² = d² + 2 d x + x². The first part adds up to M d². The last, together with the y² that Pythagoras adds, makes up I₀. The middle one adds up to 2 d times the sum of m x. But x is measured from the center of mass, so that sum is zero. This is the same fact that makes things balance.",
      "It follows that no parallel axis is easier to turn about than the one through the center of mass.",
    ] },
    { kind: "number", question: "A 6 kg stick, 1 m long, has a moment of inertia of 0.5 kg·m² about its middle. What is it about one end?", answer: 2, unit: "kg·m²", hint: "The end is 0.5 m from the middle. I = I₀ + M d².", why: "0.5 + 6 × 0.5² = 0.5 + 1.5 = 2. The formula for the end says the same: 6 × 1² ÷ 3 = 2. So a stick is four times harder to swing by its end than to twirl by its middle." },
    { kind: "read", title: "A stick measured without slices", body: [
      "Here is a neat use of the rule. Suppose we do not know the moment of inertia of a stick about its middle. Whatever it is, it must be some number c times M D², because mass and length are all it can depend on.",
      "Now glue two such sticks end to end. The long stick has mass 2M and length 2D, so about its middle it has c × 2M × (2D)², which is 8 c M D². But you can also see it as two sticks, each turning about one of its ends. By the parallel axis rule each has c M D² + M (D/2)². Two of them make 2 c M D² + ½ M D².",
      "The two answers must agree, so 8c = 2c + ½. That gives c = 1/12. A stick about its middle has I = M D²/12, and we never added up a single slice.",
      "And about its end? Moving the axis by D/2 adds M D²/4. Since 1/12 + 1/4 = 1/3, that makes M D²/3, just what the slices gave us before.",
    ] },
    { kind: "read", title: "A shortcut for flat things", body: [
      "Lay a flat plate on the table, and draw two lines on it that cross at right angles, x and y. A bit of mass at the point (x, y) is at distance r from the crossing, and Pythagoras says r² = x² + y². So its share of I about the upright axis through the crossing is m x² + m y². Those two parts are its shares about the two lines in the table. Add up all the bits: the upright I is the sum of the two flat ones.",
      "Try it on a coin. Spun like a wheel it has ½ M R². Spun on its edge, about a line across the face, it must have half of that, ¼ M R², because all lines across the face are alike and two of them make the whole. A washer goes the same way: half of ½ M (a² + R²) is ¼ M (a² + R²). Now a plate with sides a and b. Turned about a middle line parallel to the side b, it is only a wide stick of length a, so it has M a²/12. About the other middle line it has M b²/12. So turning flat on the table about its middle, it has M (a² + b²)/12.",
      "Does thickness spoil this? For the upright axis, no. In a stack of equal plates each one turns just like the one below. So a brick still has M (a² + b²)/12, and a solid cylinder, which is a stack of coins, still has ½ M R². But adding up the two lines in the table works only for flat things. In a tall stack much of the mass lies far above or below those lines, and that makes it harder to turn about them.",
    ] },
    { kind: "number", question: "A thin hoop has a mass of 2 kg and a radius of 0.5 m. You spin it like a coin on a table, about a line straight across its middle. What is its moment of inertia?", answer: 0.25, unit: "kg·m²", hint: "First find M R², which is for turning like a wheel. The two lines across the hoop share it equally.", why: "2 × 0.5² = 0.5 for turning like a wheel, and half of that is 0.25. Much of the hoop is now close to the axis, so it is easier to spin this way." },
    { kind: "read", title: "Turning a whole stack end over end", body: [
      "Now let the rules work together on a harder case. Take a solid cylinder of mass M, radius R and length D. Turn it end over end, about a line straight across its middle. What is I?",
      "See it as a stack of thin coins. Turned about a line across its own face, a coin of mass m has ¼ m R². But a coin at a distance z from the middle of the stack does not turn about its own line. It turns about one a distance z away, parallel to it. So the parallel axis rule adds m z².",
      "Add up all the coins. The first parts make ¼ M R². For the second we need the average of z² along the stack. That is the same average as for a thin stick about its middle, D²/12. So:",
      "I = M (R²/4 + D²/12)",
      "Always test such a formula where you know the answer. Squash the cylinder flat, D = 0, and it is a coin on its edge, ¼ M R². Make it very thin, R = 0, and it is a stick, M D²/12. Both are right.",
    ] },
    { kind: "number", question: "A solid log has a mass of 10 kg, a radius of 0.2 m and a length of 0.6 m. What is its moment of inertia when it turns end over end about its middle?", answer: 0.4, unit: "kg·m²", hint: "R²/4 = 0.01 and D²/12 = 0.03.", why: "10 × (0.01 + 0.03) = 0.4. Rolling about its long axis it has only ½ × 10 × 0.2² = 0.2, so it is twice as hard to turn end over end." },
    { kind: "read", title: "Energy of turning", body: [
      "A spinning wheel that goes nowhere still has energy of motion, since every bit of it moves. A bit at distance r has speed r ω, so its energy is ½ m r² ω². Add them all: energy of turning = ½ I ω². It is ½ m v² again, with I for mass and ω for speed.",
      "A wheel that rolls has both kinds: ½ M v² for the motion of its center and ½ I ω² for the turning about the center. You may simply add them. The mixed term drops out once more, because it contains that same sum of mass times distance from the center of mass. If the wheel does not slip, the two are tied together. In one turn it moves forward by its own edge, so v = R ω.",
    ] },
    { kind: "ask", question: "A solid ball, a solid disc and a hollow ring start together down a ramp. Make a guess: which wins?", answer: 0, options: [
      { text: "The ball", why: "Right. Now see whether you guessed for the right reason." },
      { text: "The ring", why: "Think about where the ring keeps its mass, and how much energy its turning swallows." },
      { text: "They tie, like falling objects", why: "They would tie if they slid without friction. But these have to turn as well as move." },
    ] },
    { kind: "try", title: "The race", body: ["All three have the same ramp and roll without slipping."], demo: { widget: "race" },
      saw: "Ball, then disc, then ring. For its mass, each gets the same energy from the height, but the ring puts half of it into turning. The odd thing is that size and mass do not matter at all: every solid ball ties with every other solid ball." },
    { kind: "read", title: "Why size and mass drop out", body: [
      "Write I = c M R², where c is a pure number that tells how the mass is spread: 2/5 for the ball, ½ for the disc, 1 for the ring. Roll down from height h and the energy gained is M g h. It turns into ½ M v² + ½ c M R² ω². Since R ω = v, that is ½ M v² (1 + c). Now M cancels, R has gone, and what is left is",
      "v² = 2 g h / (1 + c)",
      "Only the spread counts. From half a meter up, a block that slides without rubbing arrives at 3.13 m/s, the ball at 2.65, the disc at 2.56 and the ring at 2.21.",
      "Try it at home. Roll a full soup can and an empty one down a tilted tray. Before you look, decide which should win, and why. The empty one is nearly a ring. Then race clear broth against thick soup. The broth hardly turns with its can, so less energy goes into turning.",
    ] },
    { kind: "number", question: "What percent of a rolling solid disc's energy of motion is energy of turning?", answer: 33.3, unit: "%", hint: "The moving part counts 1 and the turning part counts c = ½. What share of 1½ is ½?", why: "½ ÷ 1½ = 1/3, about 33.3%. For the ring it is half, and for the ball 2/7, about 29%." },
    { kind: "read", title: "Pulling inward costs work", body: [
      "Tie a ball to a string that runs down through a smooth tube. Swing the ball around, then pull the string so that the circle shrinks to half its radius. The string points at the center, so it gives no torque, and L = m r² ω cannot change. Half the radius means a quarter of the I, so the ball turns four times as fast.",
      "What about the energy? Since L = I ω, we can write ½ I ω² as L²/(2I). With L fixed and I down to a quarter, the energy is four times what it was. It came from your hand. You pulled inward against a ball that kept trying to go straight, and the ball really moved inward, so you did work.",
      "Does the work come out right? Check a small pull, one hundredth of r. The force needed to hold the ball in its circle is m v²/r, so the work is m v² ÷ 100. Meanwhile r v cannot change, so v grows by about one part in a hundred, and v² by two. The energy ½ m v² gains two hundredths of itself, and that is m v² ÷ 100. They agree.",
    ] },
    { kind: "read", title: "The sideways push on a carousel", body: [
      "Now walk outward from the center of a turning carousel, along a painted straight line, while a motor keeps it turning at a steady ω. Your angular momentum m r² ω grows as r grows, so there must be a torque on you. In a short time t, walking at speed v, r grows by v t and r² grows by 2 r v t. So the torque is 2 m r ω v. A torque is a sideways force times r, so divide by r, and the sideways force is",
      "F = 2 m ω v",
      "The floor must push you sideways just to keep you on the line.",
      "Half of it is easy to see. Each second you get v farther out, where the floor is faster by v ω, so you must be brought up to that speed. The other half is there because the direction in which you are walking is itself being turned. To swing an arrow of length v around at the rate ω takes another v ω each second. To you it feels as if something were throwing you the other way. That apparent sideways throw is called the Coriolis force. It is separate from the outward throw, the centrifugal force m r ω², which you feel even when standing still.",
    ] },
    { kind: "ask", question: "Seen from above, a carousel turns counterclockwise. You walk straight out from the center toward the edge. Which way do you feel thrown?", answer: 1, options: [
      { text: "To your left, along with the turning", why: "Left is the way the floor pushes you, to bring you up to its speed. You feel thrown the opposite way, as a car speeding up seems to throw you back." },
      { text: "To your right, against the turning", why: "Right. The floor farther out moves faster to your left than you do. You lag behind, and to you that feels like a push to the right." },
      { text: "Only outward, not to either side", why: "Outward is all you feel when you stand still. As soon as you walk, there is a sideways part as well, 2 m ω v." },
    ] },
    { kind: "number", question: "You have a mass of 50 kg and walk outward at 1.2 m/s on a carousel turning at 0.5 radians per second. How large is the sideways force from the floor?", answer: 60, unit: "N", hint: "Multiply 2 × m × ω × v.", why: "2 × 50 × 0.5 × 1.2 = 60 N, like the weight of 6 kg pushing you sideways. That is why it is so hard to walk straight on one." },
    { kind: "read", title: "What is really there?", body: [
      "Does anything throw you? Watch from the ground while a puck slides outward over a carousel of perfectly slippery ice. It goes straight, and the floor turns away under it. Only the riders, who turn with the floor, see it curve. So the throw has no source you could point to. It is what straight motion looks like from something that turns. The real push is the floor's, and it is there because walking along the painted line is not straight motion.",
      "The same push explains the skater. Nothing outside twists them, so what makes the body turn faster when the arms come in? The arms do. A hand far out moves faster than places nearer the axis. Pulled inward, it runs ahead of the body and drags it along. The same 2 m ω v is behind it, with v the speed at which the hand comes in.",
      "The Earth is a slow carousel. The effect is far too weak to steer the water in a sink. But air that travels for a day over hundreds of kilometers is turned aside by it. In the north it drifts to its right. Air rushing in toward a region of low pressure therefore misses the middle and circles around it, counterclockwise as seen from above. South of the equator storms turn the other way.",
    ] },
    { kind: "read", title: "Walking around instead of outward", body: [
      "Suppose you stay at distance r from the center and walk around, with the turning, at speed v as measured on the floor. Someone on the ground sees you go faster: v + r ω. To keep anything on a circle takes an inward force, mass × speed² ÷ radius. So the floor must push you inward with m (v + r ω)²/r.",
      "Multiply that out. It is m v²/r + 2 m ω v + m ω² r. The first part is what you would need on a floor that stood still. The last is what you need when you only stand there. The middle part comes from doing both at once, and it is 2 m ω v again.",
      "So the Coriolis force does not care which way you walk. Out, in or around, its size is 2 m ω v, and on a floor that turns counterclockwise you always feel it to your right. Only one kind of motion escapes it: motion along the axis itself.",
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
