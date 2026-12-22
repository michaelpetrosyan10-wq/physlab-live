import type { Lesson } from "./types";

/** Lessons 11 to 20: vectors, energy, relativity and rotation. */
export const PART_1B: Lesson[] = [
  {
    slug: "vectors", title: "Vectors", question: "Do the laws of physics care where you stand?", minutes: 11,
    description: "Learn vectors by joining arrows: adding, direction, components, and why physics works the same facing any way.",
    steps: [
      { kind: "read", title: "Turn the whole lab around", body: [
        "Build an experiment, then build it again across the street, turned to face another way. If you moved everything that matters, it works just the same. You have to be careful about “everything”: a pendulum clock tipped on its side fails, because you turned the clock and left the Earth behind.",
        "This sounds too obvious to be useful. In fact it is a deep statement about nature: there is no special place and no special direction in empty space. It also tells us how to write the laws, so that they never mention one.",
      ] },
      { kind: "ask", question: "A grandfather clock stops when you lay it on its side. Does that prove space has a special direction?", answer: 1, options: [
        { text: "Yes, up is special everywhere", why: "Up is special only near a planet. Far out in space there is no up." },
        { text: "No, you turned the clock but not the Earth", why: "Right. The Earth is part of the machine. Turn both and the clock keeps running." },
        { text: "Yes, but only for clocks", why: "The laws are the same for clocks and everything else." },
      ] },
      { kind: "read", title: "Arrows", body: [
        "A step has a size and a direction. So do a velocity and a force. We draw these as arrows and call them vectors. Temperature is different: it is only a number.",
        "To add two steps, walk one and then the other. Put the tail of the second arrow on the tip of the first. The sum goes from where you started to where you ended up.",
      ] },
      { kind: "try", title: "Add two arrows", body: ["A is 4 long and B is 3 long. Turn B and watch the length of the sum. What are the largest and smallest totals you can make?"], demo: { widget: "vectors" },
        saw: "From 7, when they line up, down to 1, when they oppose. At a right angle it is exactly 5. For arrows, 4 plus 3 can be anything from 1 to 7." },
      { kind: "number", question: "You walk 6 m east, then 8 m north. How far are you from where you started?", answer: 10, unit: "m", hint: "The two steps make a right angle, so use Pythagoras: √(6² + 8²).", why: "√(36 + 64) = √100 = 10 m." },
      { kind: "read", title: "One equation instead of three", body: [
        "Any arrow can be split into parts: so much east, so much north, so much up. If you turn your map, all three numbers change, yet the arrow itself is the same.",
        "So when we write F = m a with arrows, we are saying three things at once, one for each direction. And because both sides turn together, the law is automatically true for someone facing any other way.",
      ] },
      { kind: "ask", question: "A car goes around a bend at a steady 20 m/s. Is it accelerating?", answer: 0, options: [
        { text: "Yes, its velocity arrow is turning", why: "Right. Same length, new direction, so the arrow has changed. That takes a sideways force from the road." },
        { text: "No, its speed is steady", why: "Speed is only the arrow's length. Turning it is a change too." },
        { text: "Only if it brakes", why: "Braking shortens the arrow. Turning it also counts." },
      ] },
    ],
    recap: ["The laws are the same in every place and direction.", "A vector has a size and a direction.", "Add arrows tip to tail.", "Turning is acceleration, even at steady speed."],
  },
  {
    slug: "kinds-of-force", title: "What is a force, really?", question: "Where do pushes and pulls come from?", minutes: 11,
    description: "Learn about friction, springs, fields and the fake forces you feel in a turning car, with a ramp to test.",
    steps: [
      { kind: "read", title: "Isn't F = m a just a definition?", body: [
        "Here is a sneaky objection. If force is whatever makes things accelerate, then F = m a says nothing at all. Something accelerates because of a force, and we know there is a force because it accelerates.",
        "What saves it is that forces have a character of their own. They come from somewhere: a rope, a spring, a planet. If something accelerates and there is nothing around to cause it, we look for the cause, and we find it. That is the real content of the law.",
      ] },
      { kind: "read", title: "Friction is a mess", body: [
        "Drag a block across a table and friction is roughly proportional to how hard the surfaces are pressed together: F = μN. It is a handy rule, but not a deep one.",
        "Underneath, atoms on the two surfaces catch, bend and snap free, which leaves them jiggling. That is why rubbing makes heat. Tables of μ for “steel on steel” are rough guides, because a little dirt or oil changes everything.",
      ] },
      { kind: "try", title: "Find the slipping point", body: ["Raise the ramp angle one step at a time and press Run. Find the angle where the block first slides. Then change the mass and try again."],
        demo: { module: "incline", params: { angle: 15, mass: 5, staticFriction: 0.5, kineticFriction: 0.4 }, sliders: ["angle", "mass"] },
        saw: "It lets go at about 27 degrees, whatever the mass. A heavier block is pulled harder, but it is also pressed harder, and the two cancel." },
      { kind: "number", question: "A box presses on the floor with 50 N. The sliding friction coefficient is 0.4. How big is the friction?", answer: 20, unit: "N", hint: "F = μN.", why: "0.4 × 50 = 20 N." },
      { kind: "read", title: "Springs and atoms", body: [
        "Stretch a spring a little and it pulls back in proportion: twice the stretch, twice the pull. Almost everything solid does this for small changes, including steel beams and tabletops.",
        "The reason is in the atoms. Pull two neighbors slightly apart and they attract. Push them together and they repel. Near the comfortable distance in between, the force grows evenly with the change.",
      ] },
      { kind: "ask", question: "You set a book on a table. How does the table know to push up with exactly the book's weight?", answer: 1, options: [
        { text: "Tables always push with a fixed force", why: "Then a light book would fly up. The push changes to match the load." },
        { text: "It sags very slightly, like a stiff spring, until the forces match", why: "Right. The atoms are squeezed a tiny bit closer and push back. A heavier book squeezes them more." },
        { text: "The table does not push at all", why: "Gravity still pulls the book. Something must balance it, or it would fall." },
      ] },
      { kind: "read", title: "Forces that are not there", body: [
        "Your car turns left and you feel thrown to the right. Nothing threw you. You were going straight, and the car turned under you. Inside the car it is convenient to pretend there is an outward force, and engineers do. We call it a pseudo force.",
        "Its telltale sign is that it is always proportional to mass. Gravity is also proportional to mass. Einstein found that suspicious, and followed it to a new theory of gravity.",
      ] },
      { kind: "ask", question: "In a car turning left, your bag slides to the right across the seat. Seen from the sidewalk, what happened?", answer: 2, options: [
        { text: "A force pushed the bag right", why: "Look for what could be pushing it. There is nothing there." },
        { text: "The bag was pulled by the door", why: "The door only pushes once the bag reaches it, and it pushes left." },
        { text: "The bag kept going nearly straight while the car turned", why: "Right. The seat's friction was too weak to turn the bag along with the car." },
      ] },
    ],
    recap: ["Real forces have a source you can find.", "Friction, F = μN, is a useful approximation.", "Nearly everything acts like a spring for small stretches.", "Pseudo forces appear when you, the observer, are accelerating."],
  },
  {
    slug: "work", title: "Work and stored energy", question: "Why does holding a weight tire you if you do no work?", minutes: 11,
    description: "Learn work, power and potential energy, why F times distance gives energy, and how a changing force adds up.",
    steps: [
      { kind: "read", title: "Force times distance", body: [
        "Push something along and you give it energy. The amount is the force multiplied by the distance it moves in the direction of the push. We call this work. Push with 10 N for 3 m and you have done 30 joules.",
        "Only the part of the force along the motion counts. When you carry a suitcase across a flat room, you hold it up, but it moves sideways, so the holding force does no work.",
      ] },
      { kind: "ask", question: "Holding a heavy box still is exhausting. How much work do you do on the box?", answer: 0, options: [
        { text: "None", why: "Right. It does not move. Your muscles tire because their fibers keep twitching, letting go and grabbing again, which burns energy inside you. A shelf holds the box all day for free." },
        { text: "Its weight times the time you hold it", why: "Work needs distance, not time." },
        { text: "Its weight times its height above the floor", why: "That was the work of lifting it. Holding it adds nothing." },
      ] },
      { kind: "number", question: "You push a cart with a steady 50 N for 4 m. How much work do you do?", answer: 200, unit: "J", hint: "Force times distance.", why: "50 × 4 = 200 joules." },
      { kind: "read", title: "When the force keeps changing", body: [
        "What if the force is different at every point, as with a planet or a spring? Chop the path into tiny steps, so short that the force hardly changes in each. Multiply force by distance for each step and add them all up. Mathematicians call this an integral, but it is only patient adding.",
        "For a spring it gives ½ k x². The ½ is there because the force starts at zero and grows evenly, so on average it is half of its final value.",
      ] },
      { kind: "try", title: "Stored in a spring", body: ["The spring is stretched and let go. Try twice the release distance and compare the top speeds."],
        demo: { module: "oscillator", params: { springConstant: 20, mass: 1, damping: 0, displacement: 0.4 }, sliders: ["displacement", "springConstant"] },
        saw: "Twice the stretch gives twice the top speed. That is four times the energy of movement, just as ½ k x² says: double x and the energy goes up four times." },
      { kind: "number", question: "A spring with k = 200 N/m is stretched 0.1 m. How much energy does it hold?", answer: 1, unit: "J", hint: "½ k x². Remember to square 0.1 first.", why: "½ × 200 × 0.01 = 1 joule." },
      { kind: "ask", question: "The Moon goes around the Earth in nearly a circle. How much work does the Earth's gravity do on it?", answer: 1, options: [
        { text: "A lot, because the force is huge", why: "The force is huge, but which way does it point compared with the motion?" },
        { text: "Almost none, because the pull is sideways to the motion", why: "Right. The pull turns the Moon but does not speed it up. That is why it needs no engine." },
        { text: "It cannot be worked out", why: "It can. Find the part of the force along the motion." },
      ] },
    ],
    recap: ["Work is force times distance along the force.", "No movement, or a sideways force, means no work.", "A changing force is handled in tiny steps, added up.", "A stretched spring stores ½ k x²."],
  },
  {
    slug: "conservative-forces", title: "Forces that pay you back", question: "Does the route matter?", minutes: 10,
    description: "Learn conservative forces, potential energy and fields: why the path up a hill does not matter but friction does.",
    steps: [
      { kind: "read", title: "Two ways up a hill", body: [
        "Climb a hill by the steep path or the long gentle one. The gentle one takes less force but more distance. The work against gravity comes out exactly the same.",
        "It must. Suppose one route were cheaper. You could go up by the cheap one, come down by the other, and gain energy on every lap, for nothing. Nature does not offer that deal.",
      ] },
      { kind: "read", title: "Energy of position", body: [
        "When the work depends only on where you start and finish, we call the force conservative. Then every place can be given a number, its potential energy, and the work is just the difference between two numbers.",
        "Gravity and springs are like this. Only differences matter, so you may put the zero wherever you like: the floor, the table or the sea.",
      ] },
      { kind: "number", question: "A roller coaster starts from rest and drops 20 m through loops and turns, without friction. With g = 10 m/s², how fast is it at the bottom?", answer: 20, unit: "m/s", hint: "Ignore the loops. Only the height matters: v = √(2 g h).", why: "√(2 × 10 × 20) = √400 = 20 m/s, whatever the shape of the track." },
      { kind: "try", title: "A force that never pays back", body: ["Friction is different. First run the ramp with no sliding friction and note the final speed. Then turn it up."],
        demo: { module: "incline", params: { angle: 40, mass: 5, staticFriction: 0.6, kineticFriction: 0 }, sliders: ["kineticFriction", "angle"] },
        saw: "With friction the block reaches the bottom more slowly. The longer the rubbing path, the more is lost, so here the route does matter. Turn it up too far and the block does not slide at all." },
      { kind: "ask", question: "Is energy really lost to friction?", answer: 2, options: [
        { text: "Yes, friction destroys it", why: "Energy has never been seen to be destroyed." },
        { text: "Yes, but only a little", why: "Not even a little. Think about what warms up." },
        { text: "No, it becomes the jiggling of atoms", why: "Right. Down at the level of atoms, the basic forces are all conservative. Friction only seems different because we do not follow every atom." },
      ] },
      { kind: "read", title: "Fields", body: [
        "How does the Sun pull the Earth across empty space? One useful way to say it: the Sun changes the space around it, so that every point has an arrow saying what force a mass would feel there. That is a gravitational field.",
        "Then the problem splits in two. First, what field does the Sun make? Second, how does the Earth respond to the field where it is? For gravity this is mostly bookkeeping. For electricity and light, fields turn out to be as real as anything else.",
      ] },
      { kind: "ask", question: "Inside a hollow shell of matter, like an empty planet, what is the pull of gravity from the shell?", answer: 0, options: [
        { text: "Zero everywhere inside", why: "Right. Close to one wall you are near a little mass and far from a lot. For a force that falls off as distance squared, the two balance exactly." },
        { text: "Toward the nearest wall", why: "The near wall pulls harder for its size, but there is much more wall on the far side." },
        { text: "Toward the center", why: "There is nothing at the center to pull you there." },
      ] },
    ],
    recap: ["For conservative forces, only start and finish matter.", "Potential energy gives each place a number.", "Friction hides energy in the motion of atoms.", "A field says what force would act at each point."],
  },
  {
    slug: "special-relativity", title: "Special relativity", question: "Why do moving clocks run slow?", minutes: 13,
    description: "Learn special relativity with a light clock you can speed up: time dilation, length contraction and simultaneity.",
    steps: [
      { kind: "read", title: "A strange fact about light", body: [
        "Sit in a smooth, steadily moving train with the blinds down. No experiment will tell you that you are moving. That is an old idea, and it still holds.",
        "Now the strange part. Run toward a beam of light, or away from it, and measure its speed. You always get the same answer, about 300,000 kilometers a second. Water waves and balls do not behave like that. Many careful experiments looked for a difference and found none.",
      ] },
      { kind: "read", title: "Take it seriously", body: [
        "Einstein's step was to believe both facts at once and see what they force on us. Imagine a very simple clock: a flash of light bouncing between two mirrors. Each round trip is one tick.",
        "Now let that clock fly past you. Its light has to go up and along at the same time, so you see it follow a longer, slanted path. But light has only one speed. So each tick must take longer.",
      ] },
      { kind: "try", title: "The light clock", body: ["Both clocks are identical. Count the ticks, then change the speed."], demo: { widget: "lightclock" },
        saw: "The moving clock ticks more slowly. At 60% of light speed it runs slow by 1.25 times, and near 95% by more than 3 times. At everyday speeds the effect is far too small to notice." },
      { kind: "ask", question: "Is it only light clocks that slow down?", answer: 1, options: [
        { text: "Yes, ordinary clocks are not affected", why: "Then comparing the two on a sealed train would reveal its motion, and nothing can do that." },
        { text: "No, everything slows: watches, atoms and heartbeats", why: "Right. If any clock disagreed with the light clock, you could detect steady motion from inside. So it is time itself that runs slow." },
        { text: "No, but living things are not affected", why: "A traveler who aged normally would notice their watch was slow, and so detect the motion." },
      ] },
      { kind: "read", title: "It really happens", body: [
        "Particles called muons are made high in the air by cosmic rays. At rest they last about 2 millionths of a second. Even at nearly the speed of light that is only about 600 meters, yet they reach the ground, many kilometers below. Their clocks run slow, so they live long enough.",
        "Moving things are also shortened along their direction of motion, by the same factor. From the muon's own point of view, its life is normal, but the mountain rushing past is squashed thin.",
      ] },
      { kind: "number", question: "At 60% of light speed clocks run slow by a factor of 1.25. A traveler's watch shows 4 hours. How many hours pass for you?", answer: 5, unit: "hours", hint: "More time passes for you, so multiply.", why: "4 × 1.25 = 5 hours." },
      { kind: "ask", question: "Two flashes happen at the same moment for you. For someone flying past, were they at the same moment?", answer: 2, options: [
        { text: "Yes, the same moment is the same for everyone", why: "That feels certain, but it is the very idea relativity gives up." },
        { text: "Yes, if their watch is accurate", why: "A perfect watch does not help. They truly disagree about distant events." },
        { text: "Not if the flashes were at different places", why: "Right. If the flashes were apart along the direction of flight, the two of you will disagree about their timing, and neither of you is wrong." },
      ] },
    ],
    recap: ["Steady motion cannot be detected from inside.", "Everyone measures the same speed of light.", "So moving clocks run slow and moving lengths shrink.", "“At the same time” depends on who is watching."],
  },
  {
    slug: "relativistic-energy", title: "Mass and energy", question: "What does E = mc² mean?", minutes: 11,
    description: "Learn what E = mc² means, why nothing outruns light, and the twin paradox, with worked numbers.",
    steps: [
      { kind: "read", title: "Why you cannot catch light", body: [
        "Keep pushing something and Newton says it speeds up without limit. It does not. As it nears the speed of light, each push adds less and less speed. The momentum keeps growing, but the speed only creeps closer to the limit.",
        "One way to say this is that the object becomes harder and harder to speed up. Particle accelerators run into it every day: the last bit of speed costs enormous energy.",
      ] },
      { kind: "ask", question: "An electron is already at 99.99% of light speed. You double its energy. What happens to its speed?", answer: 1, options: [
        { text: "It doubles", why: "That would take it past the speed of light." },
        { text: "It goes up by a tiny amount, still below light speed", why: "Right. Nearly all the new energy shows up as momentum, not speed." },
        { text: "Nothing at all changes", why: "It does gain a little speed, and a lot of momentum." },
      ] },
      { kind: "read", title: "E = mc²", body: [
        "Follow that thought and something wonderful falls out. Energy and mass are two sides of one thing. An object at rest already has energy, m c², simply because it has mass.",
        "It works for all energy. A hot cup of coffee has slightly more mass than the same cup cold. A wound-up spring has more than a loose one. The change is far too small to weigh, because c² is such a huge number.",
      ] },
      { kind: "number", question: "How many joules are in 1 kg of matter? Use c = 300,000,000 m/s and answer in units of 10¹⁶ J.", answer: 9, unit: "× 10¹⁶ J", hint: "c² = 9 × 10¹⁶.", why: "1 × 9 × 10¹⁶ J. That is about what a large power plant makes in three years." },
      { kind: "ask", question: "The Sun shines by turning hydrogen into helium. Where does the light's energy come from?", answer: 0, options: [
        { text: "The helium weighs slightly less than the hydrogen it came from", why: "Right. About 0.7% of the mass is missing. It left as light and heat. The Sun gets about 4 million tonnes lighter every second." },
        { text: "The hydrogen burns in oxygen", why: "There is not nearly enough oxygen, and burning would have run out long ago." },
        { text: "Energy is created in the core", why: "Energy is not created. Weigh what goes in and what comes out." },
      ] },
      { kind: "read", title: "The traveling twin", body: [
        "One twin stays home. The other flies off at high speed, turns around and comes back, younger. People object: isn't motion relative? Couldn't the traveler say it was the Earth that moved?",
        "No, because the two were not alike. The traveler had to turn around, and felt it. The one who stayed home felt nothing. Atomic clocks flown around the world, and particles circling in rings, show the effect just as predicted.",
      ] },
      { kind: "number", question: "At 80% of light speed clocks run slow by 5/3. A trip takes 10 years by Earth clocks. How many years does the traveler age?", answer: 6, unit: "years", hint: "The traveler ages less, so divide 10 by 5/3.", why: "10 ÷ 5/3 = 6 years." },
    ],
    recap: ["Pushing harder brings you closer to light speed, never past it.", "Mass is a form of energy: E = mc².", "The Sun shines by losing mass.", "The twin who turns around comes home younger."],
  },
  {
    slug: "space-time", title: "Space-time", question: "Is time just another direction?", minutes: 10,
    description: "Learn space-time, the interval everyone agrees on, and why some events can never affect others.",
    steps: [
      { kind: "read", title: "Width and depth", body: [
        "Look at a box from the front and you see its width. Walk around it and what was depth becomes width. Neither number belongs to the box. They depend on where you stand. We never worry about this, because our brains put the two together into one solid object.",
        "Relativity does the same with space and time. Two people moving differently disagree on how far apart two events are, and on how long there was between them. Each sees a different mixture of one thing: space-time.",
      ] },
      { kind: "read", title: "What everyone agrees on", body: [
        "For the box, everyone agrees on the true length of a diagonal, whatever their view. Space-time has something like it, called the interval. Take the time between two events squared, and subtract the distance squared, with distance measured in light-years when time is in years.",
        "That minus sign makes all the difference. It is why time is not just a fourth direction like the other three.",
      ] },
      { kind: "number", question: "A ship travels 3 light-years in 5 years by our clocks. The interval, √(5² − 3²), is the time on board. How many years is that?", answer: 4, unit: "years", hint: "25 − 9 = 16. Now take the square root.", why: "√16 = 4 years. Every observer, however they move, gets the same 4." },
      { kind: "ask", question: "An astronaut and mission control disagree about the time and distance of a trip. Is one of them wrong?", answer: 2, options: [
        { text: "Yes, the astronaut", why: "The astronaut's measurements are as good as anyone's." },
        { text: "Yes, mission control", why: "Theirs are fine too." },
        { text: "No, but they agree on the interval", why: "Right. Like two people seeing one box from different sides." },
      ] },
      { kind: "read", title: "Past, future and neither", body: [
        "Nothing can carry a signal faster than light. So what can affect you now? Only events that light had time to come from. That is your past. What can you affect? Only events that light from you can reach. That is your future.",
        "In between lies a third region: events too far away and too recent to have anything to do with you yet. If the Sun vanished this moment, you would go on enjoying the sunshine for 8 more minutes, and nobody could warn you.",
      ] },
      { kind: "ask", question: "A star 10 light-years away explodes, by our reckoning, right now. When could it first affect us?", answer: 1, options: [
        { text: "Immediately, through gravity", why: "Changes in gravity travel at the speed of light too." },
        { text: "In 10 years", why: "Right. No influence of any kind gets here sooner." },
        { text: "Never", why: "The light is on its way. It just needs time." },
      ] },
      { kind: "read", title: "Two become one", body: [
        "Momentum and energy pair up in the same way. What one observer calls pure energy, another sees as a mixture of energy and momentum. So their two conservation laws are really one law, seen from different sides.",
        "This is what progress in physics often looks like. Things that seemed separate turn out to be views of the same thing.",
      ] },
    ],
    recap: ["Space and time mix, like width and depth.", "Everyone agrees on the interval.", "Nothing affects you faster than light can.", "Energy and momentum are two sides of one quantity."],
  },
  {
    slug: "rotation", title: "Rotation", question: "What is the turning version of force?", minutes: 11,
    description: "Learn torque and angular momentum with a spinning skater: why pulling in your arms makes you spin faster.",
    steps: [
      { kind: "read", title: "The same story, turning", body: [
        "Throw a stick and it tumbles wildly. Yet one point in it, the center of mass, follows the same smooth curve as a ball. So we can study the motion in two parts: where the center goes, and how the thing turns around it.",
        "The turning part copies what you already know. Angle plays the role of distance. Turning speed plays the role of speed. All we need is the turning version of force.",
      ] },
      { kind: "read", title: "Torque", body: [
        "Try pushing a door near its hinge. It hardly moves. Push at the handle and it swings easily. What matters is the force times its distance from the pivot, called torque.",
        "Only the sideways part of the push counts. Push straight toward the hinge as hard as you like and nothing turns.",
      ] },
      { kind: "number", question: "You push at right angles on a wrench with 20 N, 0.3 m from the bolt. What is the torque?", answer: 6, unit: "N·m", hint: "Force times distance.", why: "20 × 0.3 = 6 newton-meters. A longer wrench would give more." },
      { kind: "try", title: "The spinning skater", body: ["A skater spins holding a weight in each hand, on ice so smooth that nothing twists them. Pull the arms in."], demo: { widget: "skater" },
        saw: "The spin speeds up a lot, though nobody pushed. The angular momentum never changes. When the mass moves inward, the turning has to go faster to keep it the same." },
      { kind: "read", title: "Angular momentum", body: [
        "Turning things have angular momentum: mass times sideways speed times distance from the center. If no torque acts from outside, the total stays the same, just like ordinary momentum.",
        "Planets obey it too. When a comet swings in close to the Sun it must move faster. This is Kepler's rule about equal areas, and it is true because the Sun's pull points straight at the Sun, so it makes no torque.",
      ] },
      { kind: "ask", question: "The skater spins faster with arms in. Does their energy of movement change?", answer: 0, options: [
        { text: "It goes up, and their muscles supplied it", why: "Right. It takes real effort to pull the weights inward against their tendency to fly off. Try it on a swivel chair." },
        { text: "It stays the same, because energy is conserved", why: "Total energy is conserved, but the arms do work, turning food energy into motion." },
        { text: "It goes down", why: "They are spinning faster. Something had to add energy." },
      ] },
      { kind: "number", question: "A skater spins once a second. Pulling in cuts the moment of inertia to one third. How many turns a second now?", answer: 3, unit: "turns a second", hint: "Moment of inertia times spin stays the same.", why: "One third the moment of inertia means three times the spin." },
    ],
    recap: ["A body moves with its center of mass and turns around it.", "Torque is force times distance from the pivot.", "With no outside torque, angular momentum stays the same.", "Pull mass inward and the spin speeds up."],
  },
  {
    slug: "center-of-mass", title: "Balance and rolling", question: "Which rolls fastest: a ball, a disc or a ring?", minutes: 10,
    description: "Learn center of mass and moment of inertia by balancing a seesaw and racing a ball, a disc and a ring.",
    steps: [
      { kind: "read", title: "The balancing point", body: [
        "Every object has a point that acts as if all its mass were there. Support it at that point and it balances. For a ruler it is the middle. For a hammer it is near the head. For a ring it is in the empty space at the center.",
        "Hang something from a corner and its center of mass settles directly below. Draw that line, hang it from another corner, and draw again. The lines cross at the center of mass.",
      ] },
      { kind: "number", question: "A 30 kg child sits 2 m from the middle of a seesaw. How far out must a 40 kg child sit to balance?", answer: 1.5, unit: "m", hint: "Mass times distance must match on both sides: 30 × 2 = 40 × ?", why: "60 ÷ 40 = 1.5 m." },
      { kind: "ask", question: "A high jumper arches backward over the bar. Why does that help?", answer: 2, options: [
        { text: "It makes them lighter", why: "Nothing about bending changes their mass." },
        { text: "It gives an extra push in the air", why: "There is nothing to push on up there. The path of the center of mass is fixed at takeoff." },
        { text: "Their center of mass can pass under the bar while they go over it", why: "Right. In an arch, the center of mass can lie outside the body, so the same jump clears a higher bar." },
      ] },
      { kind: "read", title: "Mass that is hard to turn", body: [
        "How hard something is to spin depends on more than its mass. It matters where the mass is. Mass far from the axis has to move faster, so it counts for more: each bit counts as its mass times its distance squared. Add them all up and you have the moment of inertia.",
        "Tightrope walkers carry long poles for this reason. The pole makes them slow to tip, which gives them time to correct.",
      ] },
      { kind: "ask", question: "A solid ball, a solid disc and a hollow ring start together down a ramp. Make a guess: which wins?", answer: 0, options: [
        { text: "The ball", why: "Right. Now see whether you guessed for the right reason." },
        { text: "The ring", why: "Think about where the ring keeps its mass, and how hard that is to get turning." },
        { text: "They tie, like falling objects", why: "They would tie if they slid without friction. But these have to turn as well as move." },
      ] },
      { kind: "try", title: "The race", body: ["All three have the same ramp and roll without slipping."], demo: { widget: "race" },
        saw: "Ball, then disc, then ring. Each gets the same energy from the height, but the ring puts half of it into turning. The odd thing is that size and mass do not matter at all: every solid ball ties with every other solid ball." },
      { kind: "read", title: "Try it at home", body: [
        "Roll a full soup can and an empty one down a tilted tray. Before you look, decide which should win, and why. A can of clear broth behaves differently from one of thick soup, because the liquid does not have to turn with the can.",
      ] },
    ],
    recap: ["The center of mass is the balancing point.", "Mass times distance must match on both sides.", "Mass far from the axis is harder to turn.", "In a rolling race, only how the mass is spread matters."],
  },
  {
    slug: "gyroscopes", title: "Gyroscopes", question: "Why doesn't a spinning top fall over?", minutes: 9,
    description: "Learn how spinning tops and gyroscopes work: direction of spin, precession, and the slow wobble of the Earth.",
    steps: [
      { kind: "read", title: "Spin has a direction", body: [
        "A spin has an axis, so we give it an arrow. Curl the fingers of your right hand the way the wheel turns, and your thumb points along the arrow. Choosing the right hand is only an agreement, but we all have to keep to it.",
        "Now angular momentum is an arrow. With no outside torque, both its length and its direction stay fixed. That is why a spinning satellite, far from any air, keeps pointing the same way.",
      ] },
      { kind: "ask", question: "Seen from above, a wheel lying flat turns counterclockwise. Which way does its arrow point?", answer: 1, options: [
        { text: "Around with the wheel", why: "Around keeps changing. The one direction that stays fixed is the axis." },
        { text: "Up", why: "Right. Fingers curl counterclockwise, thumb points up." },
        { text: "Down", why: "That is for a clockwise wheel. Check with your right hand." },
      ] },
      { kind: "read", title: "Push it and it goes sideways", body: [
        "Hold a spinning bicycle wheel by its axle and try to tilt it. It swings off to the side instead. It feels like magic, but it is the same law. A torque does not set the direction of the spin arrow. It says which way the arrow changes.",
        "A leaning top feels gravity trying to tip it over. That torque points sideways, so the arrow moves sideways, around in a slow circle. This is called precession.",
      ] },
      { kind: "ask", question: "What would happen to the leaning top if it were not spinning?", answer: 0, options: [
        { text: "It would fall straight over", why: "Right. With no spin arrow to turn, the torque simply starts it tipping." },
        { text: "It would still circle slowly", why: "Precession needs a spin to redirect. No spin, no circling." },
        { text: "It would stand up", why: "Only fast tops with rounded tips climb upright, and that needs spin." },
      ] },
      { kind: "read", title: "Is that a real explanation?", body: [
        "You may feel cheated: the arrows give the right answer, but what holds the top up? Look at a small piece of the rim. As the axis turns, that piece has to follow a curved path, and to curve it something must push it. Add up the pushes on all the pieces and you get exactly the twist that gravity supplies, so it is used up in turning the axis instead of tipping the top over.",
        "And it is not quite true that it does not fall. Let go of a gyroscope and it dips a little first, then swings around. That small drop is what gets the circling going. The wobble usually dies out too quickly to notice.",
      ] },
      { kind: "read", title: "The biggest top", body: [
        "The Earth is a spinning top. It bulges at the equator, and the Sun and Moon pull on the bulge. So its axis slowly circles, once in about 26,000 years. The North Star has not always been in the north, and it will not stay there.",
      ] },
      { kind: "number", question: "The Earth's axis takes 26,000 years to go around once, which is 360 degrees. How many years for 1 degree?", answer: 72.2, unit: "years", hint: "Divide 26,000 by 360.", why: "About 72 years, roughly one lifetime. Ancient astronomers noticed it by comparing old records." },
    ],
    recap: ["Spin is an arrow along the axis.", "Torque changes the arrow, so a push sends it sideways.", "A leaning top circles instead of falling.", "The Earth's axis circles once in about 26,000 years."],
  },
];
