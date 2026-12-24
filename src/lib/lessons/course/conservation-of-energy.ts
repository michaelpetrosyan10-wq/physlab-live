import type { Lesson } from "../types";

export const LESSON: Lesson = {
  slug: "conservation-of-energy", title: "Energy is never lost", question: "Where does energy go?", minutes: 84,
  description: "Learn conservation of energy step by step: perfect lifting machines, m g h, ½ m v², springs, heat, mass, and why useful energy still runs out.",
  steps: [
    { kind: "read", title: "A number that never changes", body: [
      "Imagine a glass greenhouse with nothing planted in it yet, sealed so well that no water gets in or out. A tub inside holds 40 liters. After a week only 9 are left in it. Did the water vanish? You look around. The soil is damp, the wooden shelves feel heavy, and there is mist on the glass.",
      "You cannot see the water in the soil, but you can work it out. A liter of water weighs 1 kg. Dry, the soil weighed 60 kg, and now it weighs 78. The 18 kg it has gained are water, so it holds 18 liters. The shelves have gained 9 kg, so they hold 9. A cloth wiped over the glass takes up 4.",
      "Add it all up: 9 + 18 + 9 + 4 = 40. That is just what was in the tub at the start.",
      "Next week each of these numbers will be different, and the sum will be 40 again. Every hiding place has its own small formula, such as “weight of the soil minus 60”. Only the total stays put.",
    ] },
    { kind: "read", title: "Nature's account", body: [
      "Now suppose one day you count only 38. You would not say that water can disappear. You would hunt for a place you forgot, or for a crack in the glass. If water can leak out, you must count what crosses the wall as well.",
      "Nature keeps an account like this. There is a quantity called energy that you can work out for any situation. Its hiding places are not tubs and shelves. They have names such as height, movement and warmth. Each has its own small formula, and it is counted in joules instead of liters.",
      "Whatever happens inside a sealed box, the total stays the same. Sealed means here that nothing crosses the wall that could carry energy: no warmth, no light, no rope that somebody pulls. If the box is open, the total changes only by what goes in or out.",
      "This is called the conservation of energy, and nobody has ever found an exception.",
    ] },
    { kind: "read", title: "But there is no water", body: [
      "Here is the odd part. In the greenhouse the thing you count is real stuff. With energy there is no stuff. Nobody has ever seen a lump of it. It is a number. You measure heights, speeds and temperatures, put them into certain formulas, add up the results, and get the same total as before.",
      "How can anyone add a height to a speed? Not directly. But each formula turns what you measured into joules, and joules can be added. If you had coins from five countries in your purse, you would do the same: change everything into one currency first, and then count.",
      "There is one formula for each hiding place. Energy can sit in height, in movement, in a stretched spring, in heat, in electricity, in light, in the way atoms are joined, in the nucleus of an atom, and in mass itself. We know the formulas. What energy “really is”, beyond that, physics does not say.",
      "That makes the law strange, but also strong. It tells you something true about a machine even when you have no idea what is going on inside it.",
    ] },
    { kind: "ask", question: "What does the law of conservation of energy say?", answer: 1, options: [
      { text: "Everything contains a kind of invisible fluid that flows from place to place", why: "It is tempting to picture it so, and people once thought heat was a fluid. But no such stuff has been found. Energy is a number we calculate." },
      { text: "A certain number, worked out from the state of things, is the same before and after any change", why: "Right. It does not describe how the change happens. It only says that the total comes out equal." },
      { text: "Each kind of energy stays the same", why: "Each kind changes all the time. Only the sum of all of them stays fixed." },
    ] },
    { kind: "read", title: "Can a machine give something for nothing?", body: [
      "Let us find the first formula by pure reasoning. Take a machine that lifts things by letting other things sink. Four equal crates sink 1 meter, and that raises one such crate by some height H. The machine may be made of levers, wheels or anything else. How big can H be?",
      "First think of a perfect machine, one with no friction at all. Friction is what happens when parts rub on each other: it slows them down and warms them.",
      "A perfect machine can be run backward: let the single crate sink by H, and the four crates go up 1 meter. Why can it do that? Without friction the two sides just balance each other. A touch makes the one side sink, and a touch the other way brings it back. Friction would spoil this, because it holds back on both trips.",
      "We call such a machine reversible. No real machine is quite that good, but some come close.",
    ] },
    { kind: "work", title: "The inventor and the saw", body: [
      "Now an inventor says that his machine lifts the crate higher than H, say half a meter higher. We do not argue with him. We use his machine, and right after it the perfect one. Keep an eye on where the crates are.",
    ], lines: [
      { do: "Use his machine: four crates go down, one goes up", why: "The four crates are now on the ground. The single one hangs at H + ½ meter. So far this is what he promised." },
      { do: "Let that crate sink the extra bit, back to H", why: "Make it turn a saw on the way. Its rope is wound around the axle of the saw, so when the crate sinks the saw runs and cuts wood." },
      { do: "Use the perfect machine backward", why: "The single crate sinks from H to the ground, and that puts the four crates back up by 1 meter.", ask: "Now the single crate hangs at H. What can the perfect machine do with it?" },
      { do: "Everything is where it started, and some wood has been sawn", why: "Four crates up, one crate down, as in the beginning. Nothing was used up. The sawing was for free." },
      { do: "Do it again, all day, for ever", why: "This is called perpetual motion. If it worked once, it would work every time, and nobody would ever have to pay for work again." },
    ], end: "In all of history nobody has made that work. So let us assume it cannot be done, and see what follows." },
    { kind: "read", title: "What follows from it", body: [
      "First: no machine can beat the perfect one. If one did, we could cut wood with it for ever, as you have just seen.",
      "Second: two perfect machines must lift equally high, or one would beat the other. Suppose the first lifts a little higher than the second. Then let the first play the inventor's part and run the second one backward. The wood is sawn for free. If the second lifts higher, let them change parts. Both are ruled out, so the two heights are equal.",
      "It does not matter how they are built. Levers or wheels, wood or steel: in every perfect machine, four crates that sink 1 meter raise one crate by the same H.",
      "That is a great gain. We only need to find H for one perfect machine, and we may choose the easiest one of all. Then we have it for all of them, even for those that nobody has thought of yet.",
    ] },
    { kind: "ask", question: "You see a drawing of a wheel with sliding weights and magnets. The maker says that it turns for ever and runs a lamp as well. You cannot find the mistake in the drawing. What can you say?", answer: 2, options: [
      { text: "It may work, because it is too complicated to rule out", why: "The strength of the law is that details do not matter. The lamp takes energy out, and nothing puts any in." },
      { text: "It will turn for ever, but too weakly to run a lamp", why: "Any friction or light at all drains it, so even turning by itself for ever is too much to ask." },
      { text: "It will stop, even though I cannot say which part fails", why: "Right. After each turn all weights are back in place, so they have given nothing. The lamp must be paid for by the spin, which runs down." },
    ] },
    { kind: "ask", question: "Make a guess before we work it out. In a perfect machine, four equal crates sink 1 meter and raise one crate of the same weight. How high does it go?", answer: 1, options: [
      { text: "1 meter, because one side goes up as far as the other goes down", why: "That is right for one crate against one crate. Here four are sinking, and three of them would give up their height for nothing." },
      { text: "4 meters, because one crate is only a quarter of the load", why: "Right. A quarter of the weight, four times the height. Next we show why it must be exactly 4, and not 3.9 or 4.1." },
      { text: "As high as you like, if the machine is clever enough", why: "Then it would beat the perfect machine, and you could saw wood for free for ever. That is just what we ruled out." },
    ] },
    { kind: "work", title: "Weight times height", body: [
      "So how high is H? All perfect machines agree, so we may choose the simplest: a rope over a smooth wheel, with two equal crates hanging from it. They balance.",
      "On one side hangs our load, on the ground. Four more crates stand on a ledge, 1 meter up. We hang them on the other side, one after the other.",
    ], lines: [
      { do: "First crate: the load goes from 0 to 1 meter", why: "A touch sends one down 1 meter, and the other goes up 1 meter. It must be the same distance, because the rope is as long as before." },
      { do: "Clamp the raised crate there", why: "It rests at 1 meter and cannot fall back. The first crate is on the ground and has given all it had. Take it off the rope." },
      { do: "Second crate: from 1 meter to 2 meters", why: "Hook the second of the four crates to the other end and let it sink. (Take up the slack in the rope first.) It sinks from the ledge to the ground, and our load goes up another meter.", ask: "The second crate still stands on the ledge. How high does it bring the load?" },
      { do: "Third crate: 3 meters. Fourth crate: 4 meters", why: "Each of them gives one more meter. After four crates it is 4 meters up." },
      { do: "H = 4 meters", why: "The wheel was smooth, so every step could be run backward. This was a perfect machine, and all the others must agree with it. So it is neither 3.9 nor 4.1." },
      { do: "4 crates × 1 meter = 1 crate × 4 meters", why: "What the four have lost on the left is what the one has gained on the right." },
    ], end: "In every perfect machine, weight times height, added up over all the things, does not change." },
    { kind: "read", title: "Not only for crates", body: [
      "Check that last sentence with numbers. Say each crate weighs 100 newtons. (A newton is about the weight of a small apple.) Before, the four crates are 1 meter up and the load is on the ground: 4 × 100 × 1 + 0 = 400. Afterwards the four are on the ground and the load is 4 meters up: 0 + 100 × 4 = 400. The same number, before and after.",
      "But we used equal crates. What about a piano and a cat? In your mind, cut both into small crates of 1 newton each. With the rope, each of these can sink a little and lift another one by just as much. After enough such swaps the whole piano is down and the cat is up. No swap has changed the sum of weight times height, so all of them together have not. The rule is good for any weights.",
      "This is the first formula. It has the form that we were looking for: a number for each thing, and a total that stays the same.",
    ] },
    { kind: "read", title: "Mass, weight and U = m g h", body: [
      "The mass m of a thing says how much matter there is in it, in kilograms. Its weight says how hard the Earth pulls at it, in newtons. In daily life we mix the two up, but on the Moon the same bag of flour would have the same mass and only a sixth of the weight.",
      "The Earth pulls at every kilogram with about 9.8 newtons. So the weight of a mass m, which is the Earth's pull on it in newtons, is m g. Here g is the strength of gravity, about 9.8 on Earth.",
      "Weight times height is then m g, times the height h. So the energy of height is U = m g h: mass, times g, times height. It is called gravitational potential energy. “Potential” means that it is waiting to be used.",
      "With kilograms and meters it comes out in joules, J. One joule is about what it takes to lift a small apple by one meter. Try it: a small apple has a mass of 0.1 kg, and 0.1 × 9.8 × 1 = 0.98.",
    ] },
    { kind: "work", title: "A bag of flour, measured twice", body: [
      "A 2 kg bag of flour lies on a shelf 1.5 m up. How much more energy does it have there than on the floor? And does it matter where you begin to measure the height?",
    ], lines: [
      { do: "2 × 9.8 = 19.6 newtons", why: "First the weight: the mass times g." },
      { do: "19.6 × 1.5 = 29.4 J", why: "Weight times height. On the floor h is zero, so U is zero there. The bag on the shelf has 29.4 J more than on the floor." },
      { do: "From the sea: 19.6 × 201.5 = 3,949.4 J", why: "Now measure from the sea instead. Say the floor lies 200 m above it, so the shelf is 201.5 m up. That is a very different number. But the floor has a different one too: 19.6 × 200 = 3,920 J." },
      { do: "3,949.4 − 3,920 = 29.4 J", why: "The difference is the same as before. The 200 meters are in both numbers, so they drop out.", ask: "How much more is it on the shelf than on the floor, counted from the sea?" },
    ], end: "Only changes in height count. You may measure h from the floor or from the sea, as long as you stay with your choice. And m g h is a rule for near the ground, where g hardly changes: on the highest mountain it is only 0.3% smaller. For a trip to the Moon it must be replaced by a better formula, which a later lesson finds in the same way." },
    { kind: "number", question: "A 3 kg cat climbs a 2 m fence. With g = 9.8, how much energy did it store?", answer: 58.8, unit: "J", hint: "Multiply mass, g and height.", why: "3 × 9.8 × 2 = 58.8 joules." },
    { kind: "work", title: "Answers without forces", body: [
      "This law can find forces for you. Put a cart on a smooth slope 13 m long that rises 5 m. A rope runs from it over the top to a weight hanging straight down. What weight just holds the cart?",
    ], lines: [
      { do: "It just holds: a touch sends it either way", why: "When the two are in balance, the cart can be moved up or down by a touch. So cart, rope and weight are a perfect machine, and we know what holds for those: weight times height, added up, does not change." },
      { do: "Imagine that the cart rolls all the way up: it gains 5 m of height", why: "Along the slope it goes 13 m. But only the height counts, and the top is 5 m above the bottom." },
      { do: "The weight sinks 13 m", why: "The rope does not stretch. 13 m of it have come over the top, so the other end hangs 13 m lower.", ask: "The cart has moved 13 m along the slope. What has the weight at the other end of the rope done?" },
      { do: "weight × 13 = cart × 5", why: "If nothing is gained or lost, the one gives exactly what the other gets." },
      { do: "weight = 5/13 of the cart", why: "Divide both sides by 13. A cart of 1,300 newtons is held by a weight of 500 newtons." },
    ], end: "So the hanging weight is 5/13 of the cart. We never had to ask how the slope pushes or how the rope pulls. We only compared heights." },
    { kind: "read", title: "A chain that stays put", body: [
      "Around 1586 Simon Stevin saw this without any formula. Drape a closed loop of heavy chain over a triangular block with one steep and one gentle slope. Does it slide around by itself?",
      "It cannot, or it would go round for ever. When every link has moved up to the place of the next one, the chain lies there just as before. Whatever made it move the first time would make it move again.",
      "The part hanging below is the same on both sides: it sags evenly and pulls equally at its two ends. So take it away. What is left still balances: a long piece of chain on the gentle slope against a short piece on the steep one.",
      "Now make the gentle side our slope of 13 m, and let the other side drop straight down for 5 m. A chain weighs the same for every meter. So 13 parts of weight on the slope are held by 5 parts that hang. That is the 5/13 again, and all it took was the thought that no chain runs for ever by itself.",
    ] },
    { kind: "read", title: "A jack: you pay with distance", body: [
      "A screw jack is a slope wound around a rod. How hard do you have to push to raise a car with it?",
      "Push its handle once around a circle of 3.14 m, and a car goes up by one step of the thread, say 5 mm. Your hand has gone 3,140 mm and the car 5 mm. 3,140 ÷ 5 = 628. That is 628 times less distance for the car.",
      "A push along a path counts like a weight that sinks, because a weight on a string could do the pushing for you. So your hand gives its push times 3,140, and the car gets its weight times 5. With no friction the two are equal. That means your push can be 628 times smaller than the weight on the jack. A car of 1,000 kg weighs 9,800 newtons, and 9,800 ÷ 628 is about 16. A push like the weight of sixteen small apples would do.",
      "You pay with distance: to raise the car by 10 cm, your hand has to go 63 m. (A real jack rubs a good deal, so you push harder. That has its good side: when you let go, the car stays up.)",
    ] },
    { kind: "work", title: "Work one through: a plank on a log", body: [
      "A long plank rests on a log, which is 1 m from its left end and 4 m from its right end. A rock weighing 600 N sits on the left end. How hard must you push down on the right end to hold it? (Leave out the weight of the plank.)",
    ], lines: [
      { do: "Imagine the right end sinks by 4 cm", why: "It is only a thought. Any small distance would do, and 4 cm gives easy numbers." },
      { do: "The left end, with the rock, rises by 1 cm", why: "The plank is stiff, so both sides turn about the log by the same small angle. So a point four times as far out moves four times as much.", ask: "The right end is four times as far from the log as the rock. How far does the rock move?" },
      { do: "push × 4 = 600 × 1", why: "If push and rock are in balance, this small tilt must neither give nor cost anything. If it gave something, the plank would tip by itself." },
      { do: "push = 600 ÷ 4 = 150 N", why: "Divide both sides by 4. That is a quarter of the rock's weight, and you pay by moving four times as far." },
      { do: "150 N × 4 m = 600 N × 1 m", why: "The centimeters we imagined are in step with the distances from the log. So you can leave out the tilt and use those distances at once: weight times distance must come out equal on both sides." },
    ], end: "Nothing really moved here. We imagined a tiny motion and asked what it would cost. This trick is called virtual work. It works for any number of weights: add up what each of them gives and takes." },
    { kind: "number", question: "A seesaw is balanced on its middle. On the left a child weighing 300 N sits 2 m from the middle. On the right a child weighing 200 N sits 1.5 m from the middle. How hard must you push down on the right, 2.5 m from the middle, to hold it level?", answer: 120, unit: "N", hint: "Imagine it tips a little. Each point moves up or down in proportion to its distance from the middle. So weight × distance must add up to the same on both sides.", why: "Left: 300 × 2 = 600. Right: 200 × 1.5 = 300, so 300 is missing. 300 ÷ 2.5 = 120 N. Your push and the lighter child together balance the heavier one." },
    { kind: "try", title: "Height into speed", body: ["Let a pendulum go. At the bottom it has lost its height, yet it climbs up the other side. So the energy of height must have gone somewhere in between. Watch the two energy numbers as it swings, and add them up at any moment."],
      demo: { module: "pendulum", params: { length: 1, mass: 2, angle: 60 }, sliders: ["angle", "mass"] },
      saw: "The weight starts 0.5 m above its lowest point, with 9.81 J. At the bottom all of that is energy of movement, at a speed of 3.13 m/s. Then it turns back into height. Each number changes all the time, but their sum does not." },
    { kind: "ask", question: "At which point is the pendulum moving fastest?", answer: 1, options: [
      { text: "At the highest point", why: "There it stops for an instant. All its energy is stored as height." },
      { text: "At the lowest point", why: "Right. It has given up all the height it can, so the most energy is in movement." },
      { text: "Its speed never changes", why: "Watch the speed reading: it rises and falls on every swing." },
    ] },
    { kind: "work", title: "How high can a speed take you?", body: [
      "The energy of height has turned into energy of movement. For height we have a formula. Now we want one for movement. What is a speed worth? Ask how high it can take you.",
      "Throw a ball straight up with 19.6 meters per second. Gravity takes away 9.8 meters per second of its speed every second, which is written 9.8 m/s². This is the same number g as before, and the lesson on Newton's laws shows why.",
    ], lines: [
      { do: "After 1 second: 19.6 − 9.8 = 9.8 m/s", why: "One second has gone, so gravity has taken 9.8 away once." },
      { do: "19.6 ÷ 9.8 = 2 seconds to the top", why: "At the top the ball stands still for an instant. All of the 19.6 must be gone, and each second takes 9.8 of it. So we ask how often 9.8 goes into 19.6.", ask: "When will the ball have no speed left?" },
      { do: "On average (19.6 + 0) ÷ 2 = 9.8 m/s", why: "The speed fell evenly, by the same amount every second. So the average lies in the middle between the first speed and the last." },
      { do: "9.8 × 2 = 19.6 m high", why: "Going 9.8 meters each second for 2 seconds takes you just as far as this ball gets." },
    ], end: "So a speed of 19.6 m/s is worth 19.6 meters of height. (That the two numbers are the same is an accident of this speed.) Next we do the same four moves with a letter, and then we have it for every speed." },
    { kind: "work", title: "The formula for movement", body: [
      "Now the ball leaves your hand with any speed, and we call it v.",
    ], lines: [
      { do: "Time to the top: v / g", why: "As before: the whole speed, divided by what goes each second. So the ball stops after v / g seconds." },
      { do: "Average speed: ½ v", why: "Its speed fell evenly from v to zero, so on average it was ½ v." },
      { do: "h = ½ v × v / g = v² / (2 g)", why: "The height is average speed times time. v times v is written v². Try it with the last ball: 19.6 × 19.6 ÷ (2 × 9.8) is 19.6 again." },
      { do: "m g h = m g × v² / (2 g)", why: "At the top the energy is all height: m g h. We put in the h that we have just found.", ask: "At the top nothing moves. Which formula tells the energy there?" },
      { do: "m g h = ½ m v²", why: "On the right we multiply by g and also divide by g. So the g cancels. What remains is m v², divided by 2." },
    ], end: "The ball must have had that much energy when it left your hand, because nothing was lost on the way up. So the energy of movement, called kinetic energy, is ½ m v²: half the mass times the speed squared." },
    { kind: "read", title: "Twice as fast, four times the energy", body: [
      "The speed is squared, so doubling the speed takes four times the energy. Try it with 1 kg. At 10 m/s it is ½ × 1 × 10 × 10 = 50 J. At 20 m/s it is ½ × 1 × 20 × 20 = 200 J.",
      "That is why a car at 100 km/h needs four times the distance to brake as at 50, on the same road: the brakes push no harder, and they have four times as much to take away. What they take away is their force times the distance, just as weight times height was. The force is the same, so the distance must be four times as long.",
      "And ½ m v² has no direction in it. Why should a sideways speed be worth the same as an upward one? Because a smooth curved track can turn the one into the other and back. Something that slides into such a track and shoots straight up comes just as high as if you had thrown it straight up with the same speed. If either were worth more, that track would give you something for nothing.",
    ] },
    { kind: "read", title: "Both together", body: [
      "Now both formulas can be put together. For anything that moves without friction under gravity:",
      "m g h + ½ m v² = constant",
      "In words: energy of height plus energy of movement never changes. “Constant” means that the sum is the same number at every moment. Which number it is depends on how high and how fast the thing began.",
      "That is why your two pendulum numbers always gave the same sum. At the start it was all height: 2 × 9.81 × 0.5 = 9.81 J. At the bottom it was all movement: ½ × 2 × 3.13² = 9.8 J.",
      "At everyday speeds this is very exact. Near the speed of light ½ m v² has to be corrected.",
    ] },
    { kind: "work", title: "Work one through: a swing", body: [
      "A swing is let go from 0.8 m above its lowest point. How fast is it at the bottom? Take g = 10 m/s², to keep the numbers easy.",
      "At the start it stands still, so all the energy is height, m g h. At the bottom that height is gone, so all of it is movement, ½ m v². Nothing leaked away on the way, so the two must be equal:",
    ], lines: [
      { do: "m g h = ½ m v²", why: "On the left the energy at the start, on the right the energy at the bottom." },
      { do: "g h = ½ v²", why: "The mass stands on both sides, so it cancels: a child and a grown-up arrive equally fast. (To cancel is to divide both sides by m.)", ask: "Nobody told us how heavy the child is. Do we have to know?" },
      { do: "v² = 2 g h", why: "Double both sides. That takes away the ½ in front of v²." },
      { do: "v² = 2 × 10 × 0.8 = 16", why: "Put in the numbers." },
      { do: "v = 4 m/s", why: "Which number, times itself, is 16? The square root of 16 is 4, so the swing passes the bottom at 4 m/s. For any height it is v = √(2 g h)." },
    ], end: "Notice what we never needed: the length of the ropes, the shape of the path, the time it took. The ropes do pull, but they only turn the motion and give it no energy. A later lesson shows why." },
    { kind: "number", question: "A 1 kg ball falls 5 m with no air. With g = 10 m/s², how fast is it moving at the bottom?", answer: 10, unit: "m/s", hint: "Set m g h equal to ½ m v². The mass cancels, so v = √(2 g h).", why: "√(2 × 10 × 5) = √100 = 10 m/s. The mass did not matter." },
    { kind: "work", title: "Follow one ball", body: [
      "So far we have looked only at the two ends. What about the moments in between? Throw a ball of 1 kg straight up with 20 m/s, with g = 10 m/s² again. At every moment we work out both energies and add them.",
    ], lines: [
      { do: "Start: 0 + ½ × 1 × 20² = 200 J", why: "It has no height yet, so everything is movement. 20² is 400, and half of it is 200." },
      { do: "After 1 second: 10 m/s, and 15 m up", why: "Gravity has taken 10 off the speed. In this second the speed fell evenly from 20 to 10, so on average it was 15 m/s, and the ball has gone 15 m." },
      { do: "1 × 10 × 15 + ½ × 1 × 10² = 150 + 50 = 200 J", why: "First the height, then the movement. Each has changed a lot, and the sum has not.", ask: "Does the sum still come to 200?" },
      { do: "After 2 seconds: 1 × 10 × 20 + 0 = 200 J", why: "Now it stands still at the top. The average speed was 10 m/s for 2 seconds, so it is 20 m up. Everything is height." },
      { do: "After 3 seconds: 150 + 50 = 200 J", why: "It is falling at 10 m/s and is 15 m up again. That it now moves down and not up makes no difference to ½ m v²." },
    ], end: "Look at line 2 once more. At half the speed the ball has only a quarter of its energy of movement left. The other three quarters are height already." },
    { kind: "ask", question: "You throw a ball straight up. When it has climbed to half its greatest height, how fast is it still going? (Leave out the air.)", answer: 0, options: [
      { text: "At about 70% of the speed it left your hand with", why: "Right. At half the height, half the energy is stored as height, so half is left as movement. Energy goes as the speed squared, so the speed is √½ = 0.71 of what it was." },
      { text: "At half the speed it left your hand with", why: "Half the speed would mean only a quarter of the energy of movement. But half of the energy is still there." },
      { text: "You cannot say without knowing the mass", why: "Both m g h and ½ m v² contain the mass, so it cancels. A pebble and a cannonball give the same answer." },
    ] },
    { kind: "try", title: "Energy in a spring", body: ["This block slides on a level track, so its height never changes. Pull it 0.5 m aside and let go. At the ends it stops, with no height and no speed. Where is the energy then? Run it, then double the release point to 1 m. Last, add some damping."],
      demo: { module: "oscillator", params: { springConstant: 20, mass: 1, damping: 0, displacement: 0.5 }, sliders: ["displacement", "damping"] },
      saw: "The energy waits in the stretched spring. This is elastic energy, ½ k x², where k is the stiffness of the spring, its pull for each meter of stretch, and x is how far it is stretched. The idea is force times distance again, as with weight times height. The pull grows evenly from zero to k x, so on average it is ½ k x, over a distance x. Here that gives ½ × 20 × 0.25 = 2.5 J, and the block passes the middle at 2.24 m/s. Pull twice as far and the energy is four times as large, so the speed is twice as large. With damping the total seems to shrink. That is the next puzzle." },
    { kind: "work", title: "What a stretched spring holds", body: [
      "Let us work out those numbers slowly. This spring pulls with 20 newtons for every meter of stretch. That is its stiffness, k = 20. You pulled it out by x = 0.5 m.",
      "What you put in is force times distance again. But which force? At first the spring hardly pulls, and at the end it pulls hard.",
    ], lines: [
      { do: "At the end it pulls with 20 × 0.5 = 10 newtons", why: "20 newtons for each meter, and it is half a meter. In letters that is k x." },
      { do: "On average ½ × 10 = 5 newtons", why: "The pull grows evenly from zero to 10. So the average is in the middle, as it was with the speed of the ball. In letters: ½ k x.", ask: "The pull began at zero and ended at 10 newtons. Which force shall we count with?" },
      { do: "5 newtons × 0.5 m = 2.5 J", why: "The average force times the distance." },
      { do: "½ k x × x = ½ k x²", why: "The same in letters: the average pull, times the distance x. Check: ½ × 20 × 0.5 × 0.5 is 2.5 again." },
      { do: "½ × 1 × v² = 2.5, so v² = 5 and v = 2.24 m/s", why: "In the middle the spring is not stretched, and all the energy is movement. The block has a mass of 1 kg. Double both sides, then take the root: 2.24 × 2.24 is very nearly 5." },
      { do: "Pulled out 1 m: 10 newtons × 1 m = 10 J", why: "Twice the average pull over twice the distance. That makes four times the energy. Four times the energy is twice the speed, because the speed is squared.", ask: "Now stretch it twice as far. How many times the energy?" },
    ], end: "So height, movement and springs each have their own formula now: m g h, ½ m v² and ½ k x². All three give joules, so they can be added. One puzzle is left from the experiment: with damping the total seemed to shrink." },
    { kind: "try", title: "Where does it go?", body: ["Now slide a block down a rough ramp. It starts with energy of height, but friction is rubbing the whole way. Change the sliding friction and run it again."],
      demo: { module: "incline", params: { angle: 35, mass: 5, staticFriction: 0.5, kineticFriction: 0.3 }, sliders: ["angle", "kineticFriction"] },
      saw: "More friction means less speed at the bottom. The missing energy became heat: the atoms in the block and the ramp now jiggle a little faster. Turn it up too far and the block does not slide at all." },
    { kind: "ask", question: "A ball bounces lower and lower until it stops. What happened to its energy?", answer: 2, options: [
      { text: "It was used up", why: "Energy is never used up. It only changes form." },
      { text: "Gravity took it", why: "Gravity trades height for speed and back without loss." },
      { text: "It spread out as heat and sound", why: "Right. The ball, floor and air are very slightly warmer. The energy is all still there, but no longer useful." },
    ] },
    { kind: "read", title: "Is heat really energy?", body: [
      "Is heat really energy, or is that an excuse? Whenever a sum does not come out, it would be easy to say that the rest is heat. In the greenhouse nobody would accept that. We had to show the water in the soil, with a scale and a formula.",
      "So heat needs a formula of its own: so many joules for so many degrees. And it has to give the same rate every time, however the heat was made. Otherwise the account means nothing.",
      "In the 1840s James Joule let falling weights turn a paddle in a tank of water and measured how much the water warmed. The sinking weights lose an energy that we can work out, m g h. The thermometer tells what became of it.",
      "The exchange rate was the same every time. To warm 1 kg of water by 1 °C takes about 4,200 joules, as much as dropping that kilogram from 430 meters. (Check: 1 × 9.8 × 430 is about 4,200.) Joule also rubbed iron on iron, and he sent electricity through wires, and always he found nearly the same number. When a formula gives the same rate however you test it, you trust it.",
    ] },
    { kind: "work", title: "Going deeper: Joule's paddle", body: [
      "How do you get 4,200 joules out of a paddle and a thermometer? Here are numbers close to Joule's own. The weights had a mass of 26 kg and sank 1.6 m. He wound them up and let them sink 20 times in a row. The paddle stirred 6.3 kg of water, and afterwards the water was 0.31 °C warmer. (That is little, so he needed very good thermometers and a well wrapped tank.)",
    ], lines: [
      { do: "26 × 9.8 × 1.6 = 408 J", why: "m g h for one time down." },
      { do: "408 × 20 = 8,160 J", why: "Twenty times. Nearly all of it went into the stirring, because the weights sank slowly and had hardly any movement left at the bottom." },
      { do: "8,160 ÷ 6.3 = 1,295 J for each kilogram", why: "The energy was shared out among 6.3 kg of water." },
      { do: "1,295 ÷ 0.31 = about 4,200 J for each kilogram and degree", why: "1,295 joules made it 0.31 °C warmer. To know what a whole degree takes, divide by 0.31.", ask: "The water got only 0.31 °C warmer. What would a whole degree have taken?" },
    ], end: "He had to stir, wait and read off again and again, for years. But every time the rate came out nearly the same, and so heat got its place in the account." },
    { kind: "read", title: "Heat, food, light and mass", body: [
      "So heat is energy, and a good many joules make only a little warmth. Take the block on the ramp. If it has 5 kg and comes down by 1 m, it gives 49 J at most. That would warm a cup of water by a twentieth of a degree. No wonder that you never notice where its energy went.",
      "Electrical energy is the energy of charges that pull or push on each other. Drag two charges apart that attract, and you have stored energy, just as when you lift a stone. Let them go, and they rush together, just as the stone falls.",
      "Chemical energy is mostly the same thing, hidden in the way atoms are joined: the electric pulls and pushes between their charges, together with the movement of their electrons.",
      "A candy bar holds about a million joules. If your body wasted nothing, that could carry you, at 60 kg, up about 1,700 meters. You can check it: 60 × 9.8 = 588 joules for each meter, and 1,000,000 ÷ 588 = 1,700. Muscles turn only about a quarter of it into climbing. The rest is heat.",
    ] },
    { kind: "read", title: "Light, nuclei and mass itself", body: [
      "Light carries energy too, which is how the Sun warms you from 150 million km away. In quantum physics light of frequency f (the number of waves each second) comes in packets of energy E = h f, where h is a very small fixed number of nature. These are the photons that you have met.",
      "How small is one packet? For green light it is about 4 × 10⁻¹⁹ joules. Even a weak lamp sends out more than a billion billion of them every second, so the light looks smooth.",
      "There is also nuclear energy, held in how the parts of a nucleus are packed. In the last lesson you saw what it is worth in the Sun: millions of times as much as burning.",
      "Last, mass itself counts. Einstein found that a thing at rest has the energy E = m c²: its mass times the speed of light squared. An electron can meet its opposite, a positron, and both are gone. If they met almost at rest, out come two flashes of light that together carry the m c² of both. So the account comes out only if you write down the mass as well.",
    ] },
    { kind: "number", question: "How much energy is in 1 gram of matter at rest? Use E = m c² with c = 3 × 10⁸ m/s. Answer in terajoules. One terajoule, TJ, is a million million joules, 10¹² J.", answer: 90, unit: "TJ", hint: "1 gram is 0.001 kg. Squaring c gives 9 × 10¹⁶.", why: "0.001 × 9 × 10¹⁶ = 9 × 10¹³ J, which is 90 TJ. That is as much as the electricity used by more than 2,000 homes in a year. We rarely notice it, because ordinary matter has no way to let it out." },
    { kind: "work", title: "The time the count came up short", body: [
      "Some atomic nuclei throw out an electron. Let us do the account for it, as physicists did in the 1920s.",
    ], lines: [
      { do: "Every electron should carry the same energy", why: "If nothing else came out, each electron from the same kind of nucleus should carry the same energy. All nuclei of one kind have the same energy before, and what is left behind has the same energy each time. So the difference is the same too, and the electron must carry it." },
      { do: "But they did not", why: "Measurements showed all sorts of energies, almost always less than the full amount. Some energy was missing." },
      { do: "1927: it had not turned into heat either", why: "Two physicists put such nuclei into a small thick block of metal and measured how much it warmed. It was only about a third of what the full amount for every nucleus would have given. The rest was really gone.", ask: "Perhaps the missing part had turned into heat on the way. How could you find out?" },
      { do: "1930: Wolfgang Pauli guesses at an unseen particle", why: "Some good physicists wondered if the law fails inside atoms. Pauli made another guess: an unseen particle carries off the rest. Sometimes it takes more and sometimes less, so the electron gets what is left. It has no charge and hardly touches anything, so nobody had noticed. It was named the neutrino.", ask: "Either the law fails inside atoms, or something was overlooked. Which would you try first?" },
      { do: "1956: the first ones are caught", why: "It took until 1956 to catch one, next to a nuclear reactor. About ten million million of them went through every square centimeter each second, and the detector caught about three an hour." },
    ], end: "That is how the law is used. When the numbers do not add up, we look for a new hiding place. If we had kept looking and never found one, we would have had to give up the law." },
    { kind: "read", title: "Other things that never change", body: [
      "Energy has company. Momentum, which is mass times velocity, has a constant total. Velocity is speed in a certain direction, so here direction counts. Two skaters stand still on the ice and push each other away. One has 60 kg and goes to the right at 2 m/s: 60 × 2 = 120. The other has 40 kg and goes to the left at 3 m/s: 40 × 3 = 120 the other way. The two cancel. The total was zero, and it still is.",
      "Angular momentum, which measures turning, has a constant total as well. A skater who spins and pulls in her arms turns faster, because mass that is closer to the middle must go around more often to keep the total.",
      "These two get lessons of their own. Together with energy they make three laws that belong together, and each has a deep reason.",
    ] },
    { kind: "read", title: "The reason behind the three laws", body: [
      "Energy is conserved because the laws of nature are the same today as tomorrow. What has the one to do with the other? Suppose gravity were weaker on Mondays. Then you could pump water up into a tower every Monday, when it is easy, and let it run down through a mill on Tuesday, when it is heavy. Every week you would have energy for nothing. So if energy is to stay the same, the law of gravity must not change from day to day. And it works the other way around too: from laws that do not change with time it follows that some number, the energy, cannot change either.",
      "Momentum goes with their being the same here as there, and angular momentum with their being the same in every direction. Later lessons show how.",
    ] },
    { kind: "read", title: "Laws of plain counting", body: [
      "Other laws are plain counting. Electric charge: count the positive charges, take away the negative ones, and the answer never changes.",
      "Protons and neutrons belong to a family called baryons. Electrons and neutrinos belong to one called leptons. The number in each family stays the same, if each antiparticle counts as minus one. For example, a gamma ray that passes close to a nucleus can turn into an electron and a positron. Leptons before: none. After: one for the electron, minus one for the positron, and that is none again. With the charge it is the same: −1 + 1 = 0.",
      "How sure are we? No one has seen any of these counts fail. Some theories say that a proton might fall apart after an immense time, and people watch huge tanks of water for it. Why so huge? You cannot wait that long for one proton. But a tank with 50,000 tonnes of water holds more than 10³⁴ of them, and if even one in 10³⁴ fell apart each year, you would see it now and then. So far, nothing.",
      "And for the whole expanding universe it is not even clear how a total energy should be defined. Think of the reason for the law: today is like tomorrow. A space that grows is not the same tomorrow as today.",
    ] },
    { kind: "ask", question: "A neutron, with no charge, falls apart into a proton (charge +1), an electron (charge −1) and a third particle. What is the charge of the third particle?", answer: 0, options: [
      { text: "Zero", why: "Right. Before: 0. After: +1 − 1 + 0 = 0. The third particle is an antineutrino. It counts as minus one lepton, so with the electron the lepton count is also zero, as before." },
      { text: "+1, to balance the electron", why: "The proton already balances the electron. With one more +1 the total would be +1, and we began with 0." },
      { text: "Charge can be anything, only energy is fixed", why: "Charge has its own conservation law, and it has never been seen to fail." },
    ] },
    { kind: "read", title: "If it is never lost, why save it?", body: [
      "The sea holds an enormous amount of heat. Yet a ship cannot scoop up sea water, cool it and sail on the energy. To get work out of heat you need something colder for the heat to flow to. A water mill has the same problem. Water on a high lake drives no wheel, however much there is. It has to run down to somewhere lower. Heat drives an engine only while it runs from hot to cold, and for the ship everything around is as warm as the sea.",
      "Energy that has spread out evenly among jiggling atoms is all still there, but you can no longer make it do much. A cup of hot coffee warms the room a little. Nobody has ever seen the room give the warmth back and the coffee get hot again.",
      "How spread out it is, is measured by something called entropy. In any real change the total entropy grows. A later lesson is about this.",
    ] },
    { kind: "read", title: "Energy that has not spread yet", body: [
      "So “using energy” means letting it spread. What we need is energy that has not spread yet.",
      "Most of ours comes from sunlight. It lifts the water behind dams, drives the wind and grows plants, and coal and oil are very old plants and sea life.",
      "In about an hour the Sun sends the Earth as much energy as people use in a year. (Every second 1.7 × 10¹⁷ joules of sunlight reach the Earth. Times 3,600, that is 6 × 10²⁰ joules in an hour.)",
    ] },
    { kind: "read", title: "Stores inside the nucleus", body: [
      "Uranium is another store. So is hydrogen. Of about 6,400 hydrogen atoms one is a rare heavy one, with a neutron in its nucleus. The rare heavy hydrogen in one liter of plain water would give, if all of it were joined into ordinary helium, about as much energy as 600 liters of gasoline. (That is 2 × 10¹⁰ joules, and one liter of gasoline gives 3.3 × 10⁷.)",
      "The Sun does something like it. No power plant on Earth does yet. In 2022 a laser experiment for the first time got more energy out of a pellet of heavy hydrogen than the light had put in, about 3 million joules for 2 million. But running the lasers took about a hundred times more, some 300 million joules.",
      "The law of energy says it is allowed. It does not say how.",
    ] },
    { kind: "ask", question: "A battery lamp is left on overnight in a closed room. In the morning the battery is flat. What is true?", answer: 0, options: [
      { text: "The room holds as much energy as before, but the lamp cannot be lit with it", why: "Right. The chemical energy went into light, then into slightly warmer walls and air. Spread out like that, it cannot be gathered up to charge the battery." },
      { text: "The room holds less energy, because the battery's energy was used", why: "Nothing left the closed room. The energy only moved from the battery to the walls and the air." },
      { text: "The energy is still in the battery, but it is stuck", why: "The battery really did give it up. Look for it in the warmth of the room." },
    ] },
  ],
  recap: [
    "Energy is a number, not a stuff. Add up all its forms and the total never changes.",
    "If perpetual motion is impossible, all perfect machines agree, and weight times height stays the same.",
    "Energy of height is m g h. Energy of movement is ½ m v². Without friction their sum stays fixed. A stretched spring holds ½ k x².",
    "Heat, chemical bonds, light, nuclei and mass (E = m c²) hold energy too.",
    "Momentum, angular momentum, charge and the counts of baryons and leptons are also conserved.",
    "Using energy means spreading it out. The total stays, but less of it is useful.",
  ],
};
