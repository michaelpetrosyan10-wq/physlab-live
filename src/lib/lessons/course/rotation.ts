import type { Lesson } from "../types";

export const LESSON: Lesson = {
  slug: "rotation", title: "Rotation", question: "What is the turning version of force?", minutes: 44,
  description: "Learn center of mass, torque and angular momentum with a comet and a spinning skater: why pulling in your arms makes you spin faster.",
  steps: [
    { kind: "read", title: "The same story, turning", body: [
      "Throw a stick and it tumbles wildly. Yet one point in it, the center of mass, follows the same smooth curve as a thrown ball, as long as the air does not matter. So we can study the motion in two parts: where the center goes, and how the thing turns around it.",
      "The turning part copies what you already know. Angle plays the role of distance. Turning speed plays the role of speed. All we need is the turning version of force.",
    ] },
    { kind: "read", title: "Why one point moves so simply", body: [
      "Think of the stick as many small pieces with masses m₁, m₂ and so on. Newton's law F = m a holds for each. Now add up all those laws. Most of the forces are the pieces pulling on each other. By Newton's third law these come in equal and opposite pairs, so in the sum they all cancel. Only the forces from outside are left.",
      "On the other side is the sum of every mass times its acceleration. Define a point by averaging the positions, with each piece counting by its mass: X = (m₁ x₁ + m₂ x₂ + …)/M, where M is the total mass, and the same for the other directions. Multiply by M, and M X is the sum of every mass times its position. So the sum of every mass times its acceleration is just M times the acceleration of that point.",
      "So: total outside force = total mass × acceleration of the center of mass. It does not matter whether the thing is stiff, floppy or in pieces. It also explains why Newton's law works for a ball at all, though a ball is a crowd of jiggling atoms.",
    ] },
    { kind: "ask", question: "A firework shell bursts at the top of its flight. Forget the air. What does the center of mass of all the pieces do, until one of them lands?", answer: 2, options: [
      { text: "It stops where the shell burst", why: "The burst pushes the pieces apart, but those pushes come in equal and opposite pairs. They cannot stop the center." },
      { text: "It jumps toward the largest piece", why: "A large piece gets a small speed and a small piece a large one, and the two effects balance." },
      { text: "It goes on along the same curve as before", why: "Right. The burst is all inside forces. Gravity is the only outside force, so the center flies as if nothing had happened." },
    ] },
    { kind: "read", title: "Can you move with nothing to push on?", body: [
      "Float still in empty space with no force from outside. Wave your arms, kick, twist: your center of mass stays exactly where it is. To move your body one way, something must go the other way.",
      "How far? Measure from the center of mass, so that X is zero. Then what lies on one side must balance what lies on the other: mass × distance comes out the same on both sides. A light piece goes far, and a heavy one only a little.",
      "That is all a rocket does. It throws gas backward and the rest goes forward, while the center of mass of rocket and gas together carries on as before. Every way of driving through empty space needs this. Even a rocket that shone a powerful light backward would only be throwing out light, since light has momentum too.",
    ] },
    { kind: "number", question: "An 80 kg astronaut, floating still, throws away a 2 kg tool. When the tool is 20 m from the starting point, how far has the astronaut drifted the other way?", answer: 0.5, unit: "m", hint: "The center of mass stays at the starting point, so mass times distance matches on both sides: 2 × 20 = 80 × ?", why: "40 ÷ 80 = 0.5 m. The center of mass of the two has not moved at all." },
    { kind: "read", title: "Measuring a turn", body: [
      "Now the turning. A wheel turns about a fixed axle. It is stiff, which means that its parts always keep the same distances from each other. So every bit of it goes through the same angle in the same time, and one number describes the whole motion: the angle θ. The rate at which θ changes is the turning speed, written ω (say “omega”). The rate at which ω changes is the turning version of acceleration, written α (say “alpha”).",
      "We measure angles in radians: the length of the arc divided by the radius. A full turn is 2π radians, about 6.28. The choice pays off at once. A point at distance r from the axle moves along an arc r θ, so its speed is r ω. Far from the axle you go fast, and at the axle you do not move. In the same way, if the turning speed grows at the rate α, the speed along the arc grows at the rate r α.",
    ] },
    { kind: "number", question: "A merry-go-round turns at ω = 0.5 radians per second. How fast is a horse moving that is 4 m from the center?", answer: 2, unit: "m/s", hint: "Speed is r ω.", why: "4 × 0.5 = 2 m/s. A horse 2 m out would go at half that speed, though both take the same time for a lap." },
    { kind: "read", title: "Torque", body: [
      "Try pushing a door near its hinge. It hardly moves. Push at the handle and it swings easily. What matters is the force times its distance from the pivot, called torque.",
      "Only the sideways part of the push counts. Push straight toward the hinge as hard as you like and nothing turns.",
      "Why force times distance, and not, say, distance squared? Ask about work. When the door turns through a small angle, a point at distance r moves r times that angle. Work is force times distance moved, so it is (sideways force × r) × angle. In straight motion work is force × distance. In turning, torque × angle. That is what makes torque the true twin of force.",
    ] },
    { kind: "try", title: "Push at a slant", body: ["The graph shows the torque for every direction of your push, from straight along the door to straight across it. Change the force and where you push."], demo: { plot: "leverangle" },
      saw: "The torque is greatest when you push at a right angle, and zero when you push along the door, toward the hinge or away from it. At 30 degrees you get only half. Doubling the distance does as much as doubling the force. The formula is torque = r F sin θ." },
    { kind: "number", question: "You push at right angles on a wrench with 20 N, 0.3 m from the bolt. What is the torque?", answer: 6, unit: "N·m", hint: "Force times distance.", why: "20 × 0.3 = 6 newton-meters. A longer wrench would give more." },
    { kind: "read", title: "Two more ways to see torque", body: [
      "Draw the force as an arrow, and extend it into a long straight line. The shortest distance from the pivot to that line is called the lever arm. Torque is the whole force times the lever arm. It is the same number as before, and often easier to see.",
      "Or use a grid. Put the pivot at the origin and push at the point x across, y up. Let the force have a part P across and a part Q up. Now turn the thing a tiny angle counterclockwise. A point out to the right moves up, by x times the angle. A point high up moves left, by y times the angle. Our point does both, because to reach it you go x across and then y up, and both of those legs turn through the same angle. So the work is Q × x × angle, minus P × y × angle. Take out the angle, and the torque is x Q − y P.",
      "The same picture gives speeds. Divide those little moves by the time they took. A point at (x, y) on a wheel turning at ω moves up at x ω and to the left at y ω. Pythagoras puts the two together: the speed is ω √(x² + y²), which is r ω again.",
      "Counterclockwise twists count as plus and clockwise ones as minus. All three ways, r F sin θ, force times lever arm, and x Q − y P, give the same number. Use the one that is easiest.",
    ] },
    { kind: "read", title: "Work one through", body: [
      "Take a flat board, pinned at the origin. You push at the point 3 m across and 4 m up, with 10 N, straight up. What is the torque? Let us find it in all three ways.",
      "The grid is quickest. The whole force is upward, so P = 0 and Q = 10. Then x Q − y P is 3 × 10 − 4 × 0 = 30 N·m.",
      "Now the lever arm. The force points up, so the line through it is the upright line 3 m to the right of the pin. The shortest way from the pin to that line is 3 m, and 10 × 3 = 30.",
      "Last, only the sideways part. The point is √(3² + 4²) = 5 m from the pin. The arrow from the pin to the point leans: 4 up and 3 across for every 5 along. So of an upward push, the share 4/5 goes along that arrow and does nothing, and 3/5 goes across it. That is 6 N across, at 5 m, and 5 × 6 = 30.",
      "Three pictures, one number. The sign is plus, since the push turns the board counterclockwise.",
    ] },
    { kind: "number", question: "Now push at the point 4 m across and 3 m up. The force has a part of 2 N across, to the right, and a part of 6 N up. What is the torque around the pin?", answer: 18, unit: "N·m", hint: "x = 4, y = 3, P = 2 and Q = 6. Use x Q − y P.", why: "4 × 6 − 3 × 2 = 24 − 6 = 18. The upward part twists counterclockwise with 24. The part to the right, high above the pin, twists clockwise with 6." },
    { kind: "read", title: "Standing still", body: [
      "When a thing stands still and stays so, two sums must be zero. The outside forces add up to zero, or its center would start to move. The torques add up to zero, or it would start to turn.",
      "That is how builders find the load on every support of a bridge. If the forces add up to zero, you may measure the torques around any point you like, and the sum is zero there too. Here is why. Move your measuring point by one meter, and each torque changes by one meter times the part of that force across the move. Add up the changes, and you have one meter times the total force, which is zero. So choose a point that makes the work short. A force that goes straight through your point has no lever arm, and drops out.",
    ] },
    { kind: "number", question: "A light plank 4 m long rests on a support at each end. A person who weighs 600 N stands 1 m from the left end. How much does the right support carry? Forget the plank's own weight.", answer: 150, unit: "N", hint: "Measure torques around the left end. The person twists one way with 600 × 1. The right support twists the other way with its force × 4.", why: "600 ÷ 4 = 150 N. The left support carries the other 450 N. By choosing the left end, we never had to know that force first." },
    { kind: "read", title: "Angular momentum", body: [
      "Force changes momentum. What does torque change? Turning things have angular momentum, written L: mass times sideways speed times distance from the center. On the grid, if a mass m has speed u across and v up, then L = m (x v − y u). It has the same form as torque, with momentum in place of force. So it is also the momentum times its lever arm: the shortest distance from the center to the line of motion.",
      "How fast does L change? Look at the product x v. When both numbers change a little, the product changes by the change of x times v, plus x times the change of v. (The one tiny change times the other is too small to matter.) So there are two reasons: the place changes and the speed changes. The place x changes at the rate u, and y at the rate v. So the changes of place give u v − v u, which is zero. The changes of speed give x times the mass times the upward acceleration, minus y times the mass times the acceleration across. But mass times acceleration is force, so we get x Q − y P. That is the torque.",
      "So the law of turning is: torque = the rate at which angular momentum changes. No torque, no change. Measure both around the same point, and any point at rest will do.",
    ] },
    { kind: "ask", question: "A car drives past you along a straight road at a steady speed. Measured around the spot where you stand, does it have angular momentum?", answer: 1, options: [
      { text: "No, it is not going in a circle", why: "Nothing in the rule asks for a circle. It needs only momentum and a distance to one side." },
      { text: "Yes, and it stays the same the whole way", why: "Right. It is the momentum times the shortest distance from you to the road, and neither changes. For a 1,000 kg car at 20 m/s on a road 5 m away, that is 1,000 × 20 × 5 = 100,000 kg·m²/s all the way. No torque acts, so L stays the same, as the law says." },
      { text: "Yes, and it is greatest when the car is closest", why: "The car is nearer then, but all of its speed is sideways. Farther off, less of the speed is sideways, and the two effects cancel exactly." },
    ] },
    { kind: "read", title: "Why comets hurry past the Sun", body: [
      "The Sun's pull on a planet points straight at the Sun. Around the Sun, that force has no lever arm, so it makes no torque, and the angular momentum never changes. A planet that comes closer must move faster.",
      "Long before Newton, Kepler found this while working on Tycho Brahe's records of the planet Mars: a line from the Sun to a planet sweeps over equal areas in equal times. Now we can see why. In one second the line sweeps out a thin triangle. Its area is half the distance times the sideways speed, and that is L divided by 2 m. If L is fixed, so is the area. The rule does not even depend on how gravity weakens with distance. Any force that points at the center would do.",
    ] },
    { kind: "try", title: "Watch it speed up", body: ["This planet starts at 1 AU, the Earth's distance from the Sun, but at only 20 km/s. Follow the distance and the speed as it falls inward, and multiply them at the two ends."], demo: { module: "orbit", params: { speed: 20, distance: 1, starMass: 1 }, sliders: ["speed"] },
      saw: "At the far end, 1 × 20 = 20. At the near end it is about 0.29 AU out and moves at about 69 km/s, and 0.29 × 69 is 20 again. In between, only the sideways part of the speed counts, so the plain product is larger there." },
    { kind: "number", question: "A comet passes the Sun at 1 AU, moving at 40 km/s. At the far end of its orbit it is 8 AU away. How fast does it move there?", answer: 5, unit: "km/s", hint: "At both ends the motion is entirely sideways, so distance times speed is the same.", why: "1 × 40 = 8 × 5. It crawls when it is far away. That is why a comet spends most of its life out in the cold." },
    { kind: "read", title: "Why inside pushes cannot make you spin", body: [
      "Now take many pieces together. They pull on each other, and each pull makes a torque. But the two forces in a pair are equal and opposite, and they lie along the same line. So they have the same lever arm, and their torques cancel. Only torques from outside can change the total angular momentum.",
      "This holds for anything: a wheel, a cloud of gas, a dancer. If no torque acts from outside, the total angular momentum stays the same. One honest warning: moving charges can push on each other with forces that do not match up so neatly. The law still survives, but only if you count the angular momentum in the electric and magnetic fields as well.",
    ] },
    { kind: "read", title: "Harder and easier to turn", body: [
      "When a stiff thing turns at ω, each piece has sideways speed r ω, so its angular momentum is m r² ω. Add up all the pieces. Since ω is the same for all of them, L = I ω, where I = m₁ r₁² + m₂ r₂² + … and so on through every piece. I is called the moment of inertia.",
      "You can check the first step on the grid. For a wheel the speeds are v = x ω up and u = −y ω across, so m (x v − y u) becomes m ω (x² + y²), which is m r² ω.",
      "I plays the part of mass, but in one way the two are not alike. Mass only asks how much there is. The moment of inertia also asks where it is, and the distance counts squared: the same kilogram twice as far out counts four times. So a body can change its I just by moving an arm.",
    ] },
    { kind: "read", title: "Every law has a twin", body: [
      "Now the whole list is ready. Distance becomes the angle θ, speed becomes ω, acceleration becomes α, force becomes torque, mass becomes I, and momentum m v becomes I ω. So whatever you know about straight motion, you know about turning too.",
      "F = m a turns into torque = I α, as long as I stays the same.",
      "The energy of motion has a twin as well. Each piece has ½ m (r ω)², and all of them together make ½ I ω².",
      "And just as a push gives power force × speed, a twist gives power torque × ω.",
    ] },
    { kind: "number", question: "A grindstone has a moment of inertia of 2 kg·m² and is at rest. You twist it with a steady torque of 6 N·m. How fast does it turn after 4 seconds?", answer: 12, unit: "radians per second", hint: "Torque = I α gives α. Then ω = α × time.", why: "α = 6 ÷ 2 = 3 radians per second, gained every second. After 4 seconds ω = 12. That is almost two turns a second." },
    { kind: "try", title: "The spinning skater", body: ["A skater spins holding a weight in each hand, on ice so smooth that nothing twists them. Pull the arms in."], demo: { widget: "skater" },
      saw: "The spin speeds up a lot, though nobody pushed. The angular momentum never changes. When the mass moves inward, I drops, and the turning has to go faster to keep I ω the same. Check the numbers. The body counts 1.5, and there is a 3 kg weight in each hand. With the arms 0.8 m out, that makes 1.5 + 2 × 3 × 0.8² = 5.34. Pulled in to 0.2 m, it is 1.74, about a third. So the spin goes from half a turn a second to about one and a half." },
    { kind: "number", question: "A skater spins once a second. Pulling in cuts the moment of inertia to one third. How many turns a second now?", answer: 3, unit: "turns a second", hint: "Moment of inertia times spin stays the same.", why: "One third the moment of inertia means three times the spin." },
    { kind: "ask", question: "The skater spins faster with arms in. Does their energy of movement change?", answer: 0, options: [
      { text: "It goes up, and their muscles supplied it", why: "Right. The movement energy is ½ I ω². Since L = I ω, that is half of L × ω. With L fixed and ω three times as great, the energy is three times as great too. It takes real effort to pull the weights inward, because left alone they would go straight on and not around. Try it on a swivel chair." },
      { text: "It stays the same, because energy is conserved", why: "Total energy is conserved, but the arms do work, turning food energy into motion." },
      { text: "It goes down", why: "They are spinning faster. Something had to add energy." },
    ] },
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
