import type { Lesson } from "../types";

export const LESSON: Lesson = {
  slug: "conservative-forces", title: "Forces that pay you back", question: "Does the route matter?", minutes: 89,
  description: "Learn conservative forces, potential energy and fields: why the path up a hill does not matter but friction does.",
  steps: [
    { kind: "read", title: "Two ways up a hill", body: [
      "Climb a hill by the steep path or the long gentle one. The gentle one takes less force but more distance. The work against gravity comes out exactly the same.",
      "Exactly? The one path is easy and the other makes you pant. Let us not take it on trust. We pull a cart up on both paths and count the joules.",
    ] },
    { kind: "work", title: "Both paths, in numbers", body: [
      "The hill is 30 m high. The steep path to the top is 50 m long, the gentle one 300 m. The cart has 10 kg and runs on smooth wheels. Take g = 10 m/s², and pull it up slowly.",
    ], lines: [
      { do: "Weight: 10 × 10 = 100 N, straight down", why: "This is m g, the same on both paths. But a path lies at a slant, so only a part of the weight pulls the cart back along it." },
      { do: "Part along the path = weight × height / length", why: "On the ramp in the lesson on forces this part was m g sin θ. And the sine is the side across from the angle, divided by the long side. Here that is the height of the hill, divided by the length of the path." },
      { do: "Steep: 100 × 30 / 50 = 60 N, over 50 m: 3,000 J", why: "With 60 N you hold the cart against gravity. Force times distance is 60 × 50." },
      { do: "Gentle: 100 × 30 / 300 = 10 N, over 300 m: 3,000 J", why: "Now you need only a sixth of the force. But the path is six times as long.", ask: "Now the gentle path of 300 m. What force, and what work?" },
      { do: "(weight × height / length) × length = weight × height", why: "The length cancels. For every straight path the work is the weight times the height, here 100 × 30." },
    ], end: "And if a path is steep here and gentle there? Cut it into short straight pieces. Each costs the weight times its own bit of height, and the bits of height add up to the height of the hill." },
    { kind: "read", title: "It could not be otherwise", body: [
      "It must come out the same. Suppose one route were cheaper. You could go up by the cheap one, come down by the other, and gain energy on every lap, for nothing. Nature does not offer that deal.",
      "Put numbers to it. Say the gentle path cost only 2,900 J. Pull the cart up there. Then let it roll down the steep path, where gravity gives back the 3,000 J that it takes on the way up. You are back where you began, with 100 J won. Go around again, and again, and you have a machine that runs a lamp for ever and burns nothing. Nobody has ever built one, and in the lesson on energy we saw how much follows from that.",
    ] },
    { kind: "number", question: "You need to raise a 50 kg crate by 2 m, and you use a smooth ramp 10 m long. With g = 10 m/s² and no friction, what push along the ramp is enough?", answer: 100, unit: "N", hint: "The work is m g h either way. Spread it over 10 m.", why: "50 × 10 × 2 = 1,000 joules, and 1,000 ÷ 10 = 100 N. Lifting it straight up would take 500 N. The ramp makes the job easier, not cheaper." },
    { kind: "read", title: "Any road, near or far", body: [
      "Is this true far from the Earth, where gravity weakens with distance? Try it. Gravity points straight to the center. So replace any curved road by many tiny steps of two kinds: some straight in or out, and some around, at a fixed distance.",
      "The steps around are sideways to the pull and cost nothing. The steps in and out cost an amount that depends only on how far from the center you are.",
      "But a road can go far out and come back in. Another can go straight there. Do they really cost the same? Take two such roads and see.",
    ] },
    { kind: "work", title: "Two roads between the same places", body: [
      "You are on the ground, at a distance of 1 Earth radius from the center. You want to get to a place at 2 Earth radii, on the other side of the Earth. The first road goes straight up and then around. The second goes up much too far, to 3, then around, and then back down to 2.",
      "In the last lesson we found the price of a climb: a fixed number times (1/start − 1/end). For each kilogram that number is about 63 million joules, if we count distances in Earth radii. We take 60, to keep the sums round.",
    ], lines: [
      { do: "First road: 60 × (1/1 − 1/2) = 30", why: "All prices are in million joules. From 1 to 2 the number 1/r drops from 1 to a half. Going around costs nothing, since at a fixed distance every step is sideways to the pull." },
      { do: "Second road, up to 3: 60 × (1/1 − 1/3) = 40", why: "It climbs farther, so it costs more." },
      { do: "Second road, down to 2: 60 × (1/3 − 1/2) = −10", why: "Going around at 3 cost nothing either. Now you come down, and gravity pulls the way you go. You get something back, so the price is below zero.", ask: "And the way back down, from 3 to 2?" },
      { do: "40 − 10 = 30", why: "The second road costs just as much as the first." },
    ], end: "The detour from 2 to 3 cost 10 on the way out and paid 10 on the way in, because a bit of climb has the same price in both directions. If two roads join the same two places, their in and out steps add up to the same total. So the work is the same." },
    { kind: "read", title: "Many planets, and the way home", body: [
      "With many planets pulling at once, it holds for each of them, so it holds for the total. The pulls add as arrows, and the work of a sum of forces is the sum of their works. If each of these works does not care about the road, neither does the sum.",
      "Say it another way: go around any closed loop and come back to where you started, and gravity's total work is zero. What you paid on the way out, you got back on the way home.",
      "Why is that the same thing? Go out by the first road and come home by the second. Coming home on the second road is that road walked backward. Every step is turned around, so every work changes its sign. Out you pay 30, home you get 30, and the sum is nothing.",
    ] },
    { kind: "ask", question: "You carry a stone up a tower by the stairs, walk around the top, and come down by a long spiral ramp to where you began. What total work did gravity do on the stone?", answer: 1, options: [
      { text: "A negative amount, because you climbed", why: "On the way up it was negative. But you also came down." },
      { text: "Zero", why: "Right. Up it took, down it gave back, and walking on the level cost nothing. Your legs disagree, but that is the muscles' own waste, as you saw in the lesson “Work and stored energy”." },
      { text: "It depends on the length of the ramp", why: "A longer ramp is gentler, so less of the pull points along it. The two effects cancel." },
    ] },
    { kind: "read", title: "Energy of position", body: [
      "When the work depends only on where you start and finish, we call the force conservative. Then every place can be given a number, its potential energy U. That is possible only because the road does not matter: the price of getting to a place is one number, and not a different one for each road.",
      "Pick a starting place and call it zero. The U of any other place is the work you must do against the force to get there, slowly and by any route. Slowly, because then you arrive without any speed. Nothing of your work has gone into movement, and all of it is in the place.",
      "In symbols: U = −∫ F · ds, added up from the starting place. Read it piece by piece. ds is one tiny step, F · ds is the work the force itself does in that step, and ∫ says that we add up all the steps. The minus is there because you push against F. Lift a stone of 2 kg by 3 m, with g = 10. Gravity does −60 J, you do 60 J, and U is 60 J.",
    ] },
    { kind: "work", title: "From here to there", body: [
      "Now let the force do the work. It does work on a thing as it moves, and that becomes kinetic energy T. How much, going from a place A to a place B? Say U is 50 J at A and 20 J at B.",
    ], lines: [
      { do: "Take the route through the starting place", why: "Any route will do, so choose the one that is easiest to count, even if the thing goes another way. The starting place is where U is zero." },
      { do: "From A to the start, the force pays out U of A: 50 J", why: "It would cost you 50 J to get from the start to A. On the way back the force gives just that. That is the closed loop again." },
      { do: "From the start to B, it takes back U of B: 20 J", why: "Getting to B costs 20 J, by the meaning of U. This time the force is against the motion.", ask: "And the second leg, from the start to B?" },
      { do: "Work of the force: 50 − 20 = 30 J", why: "It has paid out the U of A and taken back the U of B. So its work is just the drop in U." },
      { do: "What T gains, U loses, so T + U = constant", why: "By the work-energy rule this work turns into kinetic energy. T has grown by 30 J, and U has dropped by 30 J. When one number goes up by as much as the other goes down, their sum stays the same." },
    ], end: "That is what conservative means: energy is conserved between these two accounts alone." },
    { kind: "read", title: "Zero is where you like", body: [
      "Only differences matter, so you may put the zero wherever you like: the floor, the table or the sea. Move it, and every U changes by the same amount. No speed and no force changes at all.",
      "Try it. A ball of 1 kg drops from a shelf, 2 m above the floor, onto a table, 1 m above the floor. Take g = 10. Counted from the floor, U goes from 20 J to 10 J. Counted from the table, it goes from 10 J to 0. Counted from the sea, 500 m below the floor, it goes from 5,020 J to 5,010 J. The drop is 10 J each time, and only the drop turns into speed.",
    ] },
    { kind: "read", title: "The track does no work", body: [
      "A bead slides along a bent wire. A car rolls along a track. A weight swings on a string. In each case something besides gravity pushes: the wire, the track, the string. These are called constraints. They keep the motion on a chosen path. Their forces are complicated and change all the time. Must we know them?",
      "No. A smooth wire that is held still can only push at right angles to itself, and the bead moves along it. A sideways force does no work.",
      "Why only at right angles? To push the bead along the wire, the wire would have to hold on to it. That is friction, and smooth means that there is none. With a string it is the other way around. It pulls only along itself, toward the nail. But the weight always stays at the same distance from the nail, so it moves at a right angle to the string.",
    ] },
    { kind: "read", title: "It can steer, but not pay", body: [
      "So the track can steer the bead, but it cannot give or take energy. Only the height matters. That is a great saving, because we can find the speed without ever working out the forces.",
      "One condition: the wire must be held still. If the wire itself moves, it can do work, as a swinging bat does on a ball. The bat pushes the ball at a right angle to its own surface, as a wire would. But the bat goes forward, and the ball goes forward with it. So the push is along the motion, and the ball leaves with more energy than it came with.",
    ] },
    { kind: "number", question: "A roller coaster starts from rest and drops 20 m through loops and turns, without friction. With g = 10 m/s², how fast is it at the bottom?", answer: 20, unit: "m/s", hint: "Ignore the loops. All of m g h turns into ½ m v², so v = √(2 g h).", why: "√(2 × 10 × 20) = √400 = 20 m/s, whatever the shape of the track." },
    { kind: "try", title: "Trust the string", body: ["The string always pulls at right angles to the swing. Compare a 1 meter pendulum released at 60° with a 2 meter one released at 41°. Both start about half a meter above the lowest point. Read the top speed of each, at the bottom of the swing."],
      demo: { module: "pendulum", params: { length: 1, mass: 1, angle: 60 }, sliders: ["length", "angle", "mass"] },
      saw: "Both reach about 3.1 m/s at the bottom. The curves are different, the times are different and the pulls in the string are different, but the drop is the same. The mass does not matter either." },
    { kind: "work", title: "Going deeper: how high does a pendulum start?", body: [
      "Both pendulums in the picture started about half a meter up. Where does that come from? The string has a length and an angle, and we must make a height from them.",
    ], lines: [
      { do: "Hanging straight: 1 m below the nail", why: "Take the string of 1 meter. This is the lowest point of the swing." },
      { do: "At 60°: 1 × cos 60° = 0.5 m below the nail", why: "The angle is measured from the upright line. The cosine says how much of the slanted string goes along that line: at 60° it is a half." },
      { do: "Height: 1 − 0.5 = 0.5 m", why: "The difference is how much higher the weight is now." },
      { do: "2 m at 41°: 2 × (1 − 0.755) = 0.49 m", why: "The string of 2 meters reaches 2 × 0.755 = 1.51 m down from the nail, and hanging straight it reaches 2 m.", ask: "Now the string of 2 meters at 41°. How high does it start? (The cosine of 41° is 0.755.)" },
      { do: "v = √(2 × 9.81 × 0.5) = 3.1 m/s", why: "From here it is a fall of half a meter, with g = 9.81 as in the picture. That is the speed you have read off, for both." },
    ] },
    { kind: "read", title: "A short price list", body: [
      "Many forces are conservative, and each has its own formula for the stored energy. Near the ground, gravity stores U = m g h. A spring stretched or squeezed by x stores U = ½ k x². Two masses a distance r apart store U = −G M m / r.",
      "You have met all three, and each came from adding up force times distance. Why does the spring not care whether it is stretched or squeezed? Count a stretch as x = 0.1 and a squeeze as x = −0.1. The square is 0.01 both times. And it fits: the spring fights you in both directions, so you pay in both.",
    ] },
    { kind: "read", title: "Two charges", body: [
      "Two electric charges, q₁ and q₂, push or pull with the force k q₁ q₂ / r². It falls off with distance just as gravity does. So the same trick with 1/r works, and they store U = k q₁ q₂ / r. (The k here is electricity's own constant, not a spring's.) Zero is again very far apart.",
      "It has the same shape as gravity, with one difference. Charges come with two signs. Two alike give a positive energy, because you must push them together. Two unlike give a negative one, because they pull.",
      "The formula does this by itself. Plus times plus is plus, and so is minus times minus. Plus times minus is minus, and we are in debt, as with gravity.",
      "Try two plus charges of a millionth of a coulomb each, 0.1 m apart. A millionth times a millionth is 10⁻¹², and k is 9 × 10⁹. So U = 9 × 10⁹ × 10⁻¹² / 0.1 = 0.09 J. Let them go, and they fly apart with this energy.",
    ] },
    { kind: "work", title: "Two forces at once: a weight on a spring", body: [
      "If several of these act at once, the works add, so the energies simply add too. Here is what that is good for. A ball of 1 kg hangs on a spring with k = 100 N/m. You hold it so that the spring is not stretched yet, and let go. How far does it drop before it turns back? Take g = 10.",
    ], lines: [
      { do: "U = ½ k x² − m g x = 50 x² − 10 x", why: "Let x be how far it has dropped. The spring stores ½ k x². The ball is lower by x, so its energy of height has dropped by m g x. Add the two. With our numbers ½ k is 50, and m g is 10." },
      { do: "Start: T = 0 and U = 0, so T + U = 0", why: "It begins at rest, at x = 0. And the sum stays what it is." },
      { do: "Lowest point: T = 0, so U = 0 again", why: "Where it turns back it stands still for an instant.", ask: "What do you know about T at the lowest point? And so about U?" },
      { do: "50 x² = 10 x, so x = 0.2 m", why: "U is zero when the two parts are equal. Divide both sides by x, and 50 x = 10. (The other place where U is zero is x = 0, the start.)" },
      { do: "Balance: k x = m g at x = 0.1 m", why: "At which stretch does the spring just carry the ball? 100 x = 10. That is halfway. So the ball drops twice as far as it would hang at rest." },
    ], end: "We had to follow no force and no time. We added two prices, and there was the turning point." },
    { kind: "number", question: "A toy launcher has a spring with k = 400 N/m, squeezed by 0.1 m. It fires a 0.04 kg ball across a level table. How fast does the ball leave?", answer: 10, unit: "m/s", hint: "Find ½ k x² first. Then set it equal to ½ m v².", why: "½ × 400 × 0.01 = 2 joules. Then v² = 2 × 2 ÷ 0.04 = 100, so v = 10 m/s." },
    { kind: "try", title: "A force that never pays back", body: ["Friction is different. First run the ramp with no sliding friction and note the final speed. Then turn it up, a little at a time."],
      demo: { module: "incline", params: { angle: 40, mass: 5, staticFriction: 0.6, kineticFriction: 0 }, sliders: ["kineticFriction", "angle"] },
      saw: "Without friction the block arrives at about 7.9 m/s, with 0.3 at only about 6.4 m/s. The missing energy is friction times the distance rubbed, so a longer route would lose more. Here the route does matter. Past 0.6 nothing changes, because on this ramp the grip at rest is 0.6 and sliding friction cannot be stronger than that." },
    { kind: "work", title: "Work one through", body: [
      "A 2 kg box starts from rest at the top of a rough slope. The slope is 6 m long and 3 m high, and friction holds back with 4 N. How fast is the box at the bottom, with g = 10 m/s²?",
    ], lines: [
      { do: "Gravity pays 2 × 10 × 3 = 60 J", why: "Gravity first. It is conservative, so the shape of the road does not matter, only the height." },
      { do: "Friction takes 4 × 6 = 24 J", why: "Now friction. It is not conservative, so we need the whole length of the road: 4 N over 6 m. This part ends as heat.", ask: "And friction? Which length counts for it?" },
      { do: "60 − 24 = 36 J", why: "What is left is movement." },
      { do: "½ × 2 × v² = 36, so v = 6 m/s", why: "Half of 2 is 1, so v² is 36, and 6 times 6 is 36." },
      { do: "Without friction: v = √60, about 7.7 m/s", why: "Then all of the 60 J would be movement." },
      { do: "A slope twice as long: 60 − 48 = 12 J", why: "Now make the slope twice as long but no higher, with the same 4 N. Gravity still pays 60 J, but friction takes 48. Only 12 J are left, and the box comes down at √12, about 3.5 m/s.", ask: "Now make the slope 12 m long, but no higher. What changes?" },
    ], end: "That is the difference between the two kinds of force: gravity asks how high, friction asks how far." },
    { kind: "work", title: "Going deeper: where the 7.9 and the 6.4 come from", body: [
      "Now you can work out the two speeds that the ramp in the picture showed. The block has 5 kg and slides 5 m down a ramp of 40°. The picture uses g = 9.81.",
    ], lines: [
      { do: "Height: 5 × sin 40° = 3.21 m", why: "The height is the side across from the angle, and its share of the slanted length is the sine, 0.643." },
      { do: "No friction: v = √(2 × 9.81 × 3.21) = 7.9 m/s", why: "Only the height counts, as for a fall." },
      { do: "It presses on the ramp with 5 × 9.81 × cos 40° = 37.6 N", why: "Friction depends on how hard the block presses on the ramp. That is the part of its weight that points into the ramp, the share cos 40° = 0.766. You met this in the lesson on forces." },
      { do: "Friction: 0.3 × 37.6 = 11.3 N", why: "The number for sliding friction, times the force with which the block presses." },
      { do: "Paid in: 157 J. Lost: 11.3 × 5 = 56 J", why: "Gravity pays m g h, which is 5 × 9.81 × 3.21 = 157. Friction takes its force times the 5 m of rubbing.", ask: "How much does gravity pay, and how much does friction take?" },
      { do: "101 J left: v = √(2 × 101 / 5) = 6.4 m/s", why: "½ m v² is 101 J, so v² is 2 × 101 / 5." },
    ] },
    { kind: "number", question: "You push a crate 5 m across a floor and then 5 m back. Friction is 20 N all the way. How much energy has the round trip cost?", answer: 200, unit: "J", hint: "Friction points against the motion both ways, so it never pays back.", why: "20 × 10 = 200 joules. For gravity a round trip costs zero. For friction it does not, so no potential energy can be written for it." },
    { kind: "read", title: "Is any force truly wasteful?", body: [
      "As far as anyone knows, no. Look closely enough and the basic forces of nature all keep the books exactly. Friction only seems different because we watch the crate and not the atoms in it and in the floor, far more than 10²⁶ of them. That is a 1 with 26 zeros. To follow each one is hopeless, so we lump their motion together and call it heat.",
      "In practice we keep the simple account and correct it: T + U goes down by the work done against friction, and just that much appears as heat. Take the box on the rough slope. At the top T + U was 60 J, at the bottom it was 36 J. The missing 24 J are in the box and the slope, which are now a trace warmer. With a third column for heat the sum is 60 J all the way down.",
    ] },
    { kind: "read", title: "A new column every time", body: [
      "This was not obvious. Each time energy seemed to go missing, people looked for a new column in the account, and found it: heat, the energy of chemical bonds, light, and later the energy in mass itself. With every column included, the sum has always balanced.",
      "Is that cheating? It would be, if one could invent a column whenever the sum is wrong. But each column has its own formula, and it is tested where nothing is missing at all. Heat, for one, is measured with a thermometer, and the same number of joules always warms the same water by the same amount.",
      "That is an observation, not a proof. But nobody has ever found an exception.",
    ] },
    { kind: "read", title: "Two cases that need a remark", body: [
      "A magnet's force on a moving charge changes with its speed, so it has no potential energy of the simple kind. U is one number for each place. But two charges that pass the same place at different speeds feel different forces, so the place alone does not say enough.",
      "Is energy lost, then? No. That force always points sideways to the motion, as you saw in the lesson on forces, so it does no work at all. A magnet can bend the path of a charge, but T stays as it is.",
      "And when electric forces change with time, some of the energy travels off through space as waves. A radio mast loses energy all day long, and a trace of it arrives in your radio. If you count only the charges in the mast, something is missing. Count that energy too, and the books balance again.",
    ] },
    { kind: "ask", question: "Water in a wide round tub swirls steadily. A toy boat goes around with it, a bit slower than the water, so the water pushes it forward all the way. Can we give every spot in the tub a potential energy for this push?", answer: 2, options: [
      { text: "Yes, because every spot has a definite push", why: "A definite push at each spot is not enough. Ask what happens when the boat comes back to where it began." },
      { text: "Yes, highest where the water is fastest", why: "Then the boat would lose that energy again on its way back to the start. But it is pushed forward the whole way." },
      { text: "No, because a full lap adds energy", why: "Right. After one lap the boat is at the same spot with more energy. One spot would need two different numbers. The energy comes from whatever keeps the water turning." },
    ] },
    { kind: "read", title: "Friction made of nothing but gravity", body: [
      "Here is a case where you can watch “friction” come out of a force that wastes nothing. Take two clusters of stars, each with a hundred thousand stars or so, and let them pass right through each other. The stars almost never hit, because there is so much room between them. The only force is gravity, and gravity keeps its books exactly.",
      "Yet the two clusters part more slowly than they met. If they were slow to begin with, they may never part at all. Where has the energy gone? Into the motions of the stars inside each cluster, as every star was tugged about by all the others on the way through.",
      "Think of two swarms of bees. Each bee flies along with its swarm, and it also flies about inside the swarm. Tugs from all sides turn some of the first kind of motion into the second. The swarm as a whole gets slower, and the buzzing inside gets wilder. Every joule is still there.",
    ] },
    { kind: "read", title: "It depends how closely you look", body: [
      "Someone with a poor telescope sees only two blurred balls, and would say that energy was lost to rubbing. Someone who follows every star finds that nothing was lost.",
      "Two sliding blocks are the same story, with atoms for stars and electric forces for gravity. The common motion of the block turns into the jiggling of its atoms, and we call that heat. Whether a force looks wasteful depends on how closely you look.",
    ] },
    { kind: "read", title: "Force is a slope", body: [
      "If you know the force, you can find U by adding up work. Can you go back? Yes. Move a small step s in one direction. The force there, F, does the work F s, and U drops by that much. So the force is the drop in U divided by the step.",
      "The step must be small, so that the force has no room to change on the way. Then we have a sign for it. The derivative dU/dx is how much U grows for each tiny bit of x. The force is how much U drops, and a drop is a growth with a minus sign. In symbols, F = −dU/dx.",
      "Read it as: the force is how steeply U changes as you move along x, with a minus sign because things are pushed downhill. Picture U as the height of a landscape. If it rises to the right, the slope is above zero, and the push is to the left. Where the ground is steep, the push is hard. Where it is level, there is none.",
    ] },
    { kind: "work", title: "Three slopes to test it", body: [
      "We know three stored energies, and we know the three forces they belong to. So we can test the rule. Take a small step s each time, see how much U grows, and divide by s.",
    ], lines: [
      { do: "Spring: U grows by ½ k × 2 x s = k x s", why: "U is ½ k x². Go from x to x + s, and x² grows by 2 x s, plus a speck s² that we can forget. The ½ and the 2 make 1." },
      { do: "F = −k x", why: "Divide by the step s: the slope is k x. With the minus sign the force is −k x, back toward the middle. That is the law of the spring." },
      { do: "Near the ground: U = m g h grows by m g s, so F = −m g", why: "The slope is m g, the same slope everywhere. So the force is m g, down, at any height.", ask: "Now U = m g h. How much does it grow in a step s upward?" },
      { do: "Far out: U = −G M m / r grows by G M m s / r²", why: "In the last lesson 1/r dropped by s / r² in a small step outward. U has a minus sign in front of it, so U grows." },
      { do: "F = −G M m / r²", why: "Divide by s and put in the minus sign. The force points inward, and it is Newton's law." },
    ], end: "All three come back as they should. Adding up the force gives U, and the slope of U gives the force. The one undoes the other, just as with distance and speed." },
    { kind: "ask", question: "Along a line, the potential energy of a ball falls from 8 J at x = 0 to 2 J at x = 3 m, in a straight line. What force acts on the ball?", answer: 0, options: [
      { text: "2 N, toward larger x", why: "Right. It drops 6 joules in 3 meters, which is 2 newtons, and the push is downhill." },
      { text: "2 N, toward smaller x", why: "The size is right, but that is uphill. Things are pushed toward lower potential energy." },
      { text: "It changes, because U changes", why: "The force follows the steepness of U, not its value. A straight slope has the same steepness all along." },
    ] },
    { kind: "read", title: "How to read an energy curve", body: [
      "One curve of U can tell a whole story, without any calculation. Think of a marble in a bowl, and let the curve be the shape of the bowl.",
      "The total T + U does not change, so draw it as a level line. Say it is at 8 J. At a place where U is 2 J, the other 6 J must be T. So the gap between the curve and the line is the energy of movement. Where the curve is deep, the marble is fast.",
      "Now follow the curve up the side of the bowl. The gap gets smaller, and where the curve meets the line it is zero. There the marble stands still. It cannot go on: beyond that point U would be more than 8 J, T would have to be below zero, and ½ m v² never is. So it must turn around.",
      "And the push? That is the slope. It is hard where the curve is steep, and there is none at the bottom, where the curve is level.",
    ] },
    { kind: "try", title: "Reading an energy valley", body: ["The curve is a rough sketch of the potential energy of two atoms, for each distance between them. The flat line is their total energy. The gap between the two is what they have as movement. Where the lines meet there is none left, and the atoms turn around. Raise the total from the bottom of the valley to above zero."],
      demo: { plot: "atomvalley" },
      saw: "At the bottom the slope is zero, so there is no force, and the atoms rest. With a little more energy they swing in and out between two turning points. The left wall is steep, so atoms pressed together push back hard. The right side is gentler, so they swing farther out than in. That is why most solids grow when they are heated. At zero or above, nothing turns them back, and the pair breaks up. The depth of the valley is the energy it takes to break the bond." },
    { kind: "read", title: "Fields", body: [
      "How does the Sun pull the Earth across empty space? One useful way to say it: the Sun changes the space around it, so that every point has an arrow saying what force a mass would feel there. That is a gravitational field, written g. Its size is the force on each kilogram.",
      "At the Earth's surface that is 9.8 N on every kilogram. So the number g in m g was a field all along. We only ever looked at it down here, where it is the same everywhere. Now it is an arrow at every point of space, long near a planet and short far out, and it points to where a mass would be pulled.",
      "Then the problem splits in two. First, what field do the Sun and planets make? Each makes its own, and the arrows simply add. Second, how does a thing respond to the field where it is? Force is mass times field: F = m g. For the second question you need not know who made the field.",
    ] },
    { kind: "read", title: "Is the field only bookkeeping?", body: [
      "For slow things it might be. One could say that masses pull on each other, and that the arrows are only our way of writing it down.",
      "But shake a charge, and a distant one feels it only later, when the news has crossed the gap at the speed of light. In the meantime the first charge has already given energy away, and the second has not got any yet. If energy is never lost, it must be somewhere on the way. On the way, the energy is in the field.",
      "The same is true of gravity. In 2015 detectors first felt gravitational waves, sent out by two black holes that had merged more than a billion years before. For all that time the energy was on its way through empty space. So we take fields to be real.",
    ] },
    { kind: "read", title: "Adding numbers instead of arrows", body: [
      "Adding arrows is a nuisance. Each has a direction, so you must split each into parts, add the parts, and put the sum together again. There is a shortcut. Give each point a number instead: the potential energy a single kilogram would have there.",
      "This is called the potential, written φ (the Greek letter phi), and around a mass M it is φ = −G M / r. That is our old U = −G M m / r, with 1 kg for m. A thing of mass m then has the potential energy U = m φ.",
      "To find it for many masses, just add the numbers. No directions to worry about.",
    ] },
    { kind: "work", title: "Two planets, one number", body: [
      "You float near two planets. The first has G M = 12 and is 3 away from you. The second has G M = 20 and is 5 away, in quite another direction. (These are easy numbers, not real planets. φ comes out in joules for each kilogram.)",
    ], lines: [
      { do: "First planet: −12 / 3 = −4", why: "Its potential at your place is −G M / r." },
      { do: "Second planet: −20 / 5 = −4", why: "The same rule. Where it is does not matter, only how far." },
      { do: "φ = −4 − 4 = −8", why: "Add the two numbers, and that is all." },
      { do: "A thing of 3 kg has U = 3 × (−8) = −24 J", why: "The potential is the energy of each kilogram.", ask: "How much potential energy does a thing of 3 kg have here?" },
    ], end: "With arrows you would need the size and the direction of each pull, then the parts of each, and then Pythagoras. The number is easy to get. But what we want in the end is the pull, and that is an arrow. How can one number for each point hold an arrow?" },
    { kind: "read", title: "Three slopes make an arrow", body: [
      "The field is the slope of the potential. That is the rule from before, force is a slope, now for one kilogram. But in space you can step in many directions. So there are three slopes to find: along x, along y and along z. For each, you change one and hold the other two still.",
      "Mathematicians call these partial derivatives, and write them with a curly d: ∂φ/∂x is the slope along x alone. Read it as: how fast φ changes when only x changes.",
      "Three numbers, one for each direction, make an arrow. The arrow made of all three is called the gradient, written ∇φ.",
    ] },
    { kind: "work", title: "One slope at a time", body: [
      "Let us do it once for a made-up potential, φ = x² y. We stand at the point x = 2, y = 3, where φ is 4 × 3 = 12. How fast does φ change along x, and how fast along y?",
    ], lines: [
      { do: "Step s along x: x² grows by 2 x s", why: "y stays where it is, so here it is only a fixed number. As always we forget the speck s²." },
      { do: "∂φ/∂x = 2 x y = 12", why: "φ grows by 2 x s times y. Divide by s, then put in 2 and 3: 2 × 2 × 3." },
      { do: "∂φ/∂y = x² = 4", why: "Now x stays still, and x² is only a fixed number. φ grows by x² s. Divide by s.", ask: "Now a step along y, with x held still. What is the slope?" },
      { do: "∂φ/∂z = 0", why: "There is no z in φ, so a step along z changes nothing." },
      { do: "∇φ = (12, 4, 0)", why: "The three slopes together are the gradient at this point: an arrow with 12 along x and 4 along y." },
    ], end: "At another point the three numbers would be others. A potential gives a gradient at every point." },
    { kind: "read", title: "Down the steepest way", body: [
      "Which way does this arrow point? Take a small step in any direction, with the parts a along x and b along y. Then φ grows by 12 a + 4 b: slope times step for each direction, added up. You know this pattern. It is the dot product of the gradient and the step.",
      "Now try steps of the same length in all directions. The dot product is largest when the step lies along the gradient. It is zero when the step goes across it, and then you walk on the level. So the gradient points up the steepest way, and its length is the slope you find there. In our example that is √(12² + 4²), about 12.6.",
      "And the push is downhill. So the field is minus the gradient of the potential: g = −∇φ. It points down the steepest way. In the same way, force is minus the gradient of potential energy: F = −∇U. That is F = −dU/dx, for all directions at once.",
    ] },
    { kind: "read", title: "Volts", body: [
      "Electricity works in just the same way, with charge in place of mass. There the potential is the energy for each unit of charge, and a charge q has the energy U = q φ. As long as the charges stay still, the electric field is E = −∇φ. (When they move, there can be one more piece. It comes much later, with magnets.)",
      "The unit of this potential is printed on every battery: the volt. One volt is one joule for each coulomb of charge. So a 9 volt battery gives 9 joules to every coulomb that passes through it.",
      "It is a height, in the landscape of charges. The plus end of the battery is 9 volts higher than the minus end, and as with every height, only the difference counts.",
    ] },
    { kind: "work", title: "A battery and two plates", body: [
      "Join the two ends of the 9 volt battery to two flat metal plates, 2 mm apart. How strong is the field between them?",
    ], lines: [
      { do: "Between wide plates the field is the same everywhere", why: "It was like that near the flat sheet of matter in the last lesson, where the distance did not matter." },
      { do: "The potential climbs evenly: 9 volts in 0.002 m", why: "The field is the slope of the potential. If the slope is the same everywhere, the potential is an even ramp from one plate to the other. And 2 mm are 0.002 m." },
      { do: "9 ÷ 0.002 = 4,500 volts per meter", why: "The field is that slope: the climb divided by the distance.", ask: "How steep is this ramp?" },
      { do: "1 volt per meter = 1 newton per coulomb", why: "A volt is a joule for each coulomb, and a joule is a newton times a meter. Divide by a meter, and a newton for each coulomb is left." },
      { do: "So 4,500 newtons on each coulomb", why: "That is what a field is: the force on each unit of charge. A coulomb is a huge charge, and a speck of dust carries far less than a billionth of one." },
      { do: "It points from the plus plate to the minus plate", why: "The potential is high at the plus plate, and the field points down the slope." },
    ], end: "The field is strong because the 9 volts fall on so short a distance. Halve the gap, and it doubles." },
    { kind: "number", question: "On a slanted board, the potential energy of a marble rises by 3 J for each meter you go east and by 4 J for each meter you go north. How large is the force on it along the board?", answer: 5, unit: "N", hint: "The force has two parts, one for each slope. They are at right angles, so add them as arrows.", why: "The parts are 3 N toward the west and 4 N toward the south, because the push is downhill. Together √(3² + 4²) = 5 N. Two slopes gave us an arrow." },
    { kind: "work", title: "Check it: from the number back to the arrow", body: [
      "Does the gradient of −G M / r really give back Newton's pull? Put the mass M at the origin, and stand at the point (x, y, z). Pythagoras in space says r² = x² + y² + z²: once along the floor for x and y, and once more for the height z.",
      "We look for the slope along x. So we take a small step s along x and hold y and z still, and see first what happens to r, then to 1/r, then to φ.",
    ], lines: [
      { do: "r² grows by 2 x s", why: "Only x² changes, and it grows by 2 x s." },
      { do: "r² also grows by 2 r × (growth of r)", why: "When r grows by a little, r² grows by 2 r times that little. It is the rule for squares again." },
      { do: "growth of r: x s / r", why: "Both say the same thing, so set them equal and divide by 2 r. (If you stand on the x axis, x / r is 1, and r grows by the whole step. If you step sideways, x is 0, and r does not grow.)" },
      { do: "1/r drops by x s / r³", why: "1/r drops by that growth divided by r², as you found in the last lesson when climbing away from a planet. And r times r² is r³.", ask: "By how much does 1/r drop, when r grows by a little?" },
      { do: "φ rises by G M x s / r³", why: "φ is −G M / r. With the minus sign in front, a drop of 1/r is a rise of φ." },
      { do: "gx = −G M x / r³", why: "Divide by the step s, put in the minus sign of the gradient, and you have the x part of the field." },
    ], end: "It is the same x part that we used in the lesson on Newton's laws to follow a planet. There it came from a triangle, and here from a slope." },
    { kind: "read", title: "Newton's law is back", body: [
      "The y and z parts come out in the same way, with y and z on top. So the field is the arrow (x, y, z) times the number −G M / r³.",
      "What does that arrow look like? The arrow (x, y, z) goes from the mass out to you, and it is as long as r. So the size of the field is r × G M / r³, and that is G M / r². The minus sign turns it inward, toward the mass.",
      "Newton's law is back, direction and all. One number at each point was enough to hold it.",
    ] },
    { kind: "read", title: "The pull of a mountain", body: [
      "This is how one finds the pull of something lumpy, such as a mountain. Cut it into small bits of mass, dm each, and add up plain numbers:",
      "φ = −∫ G dm / r",
      "Here dm is the mass of one bit, r is the distance from the bit to you, and ∫ says to add up over all the bits. It is −G M / r again, once for each bit.",
      "This gives you φ at any place you like, so also a small step away in each direction. Then take the three slopes, and you have the pull. That is one sum to work out. With arrows you would need three, one for each direction.",
    ] },
    { kind: "number", question: "A mass sits at the origin, and its G M is 250, with distances in meters and the field in N/kg. You are at the point x = 3, y = 4, z = 0. How large is the x part of the field? Leave out the sign.", answer: 6, unit: "N/kg", hint: "r = √(3² + 4²) = 5, so r³ = 125. Then G M x / r³.", why: "250 × 3 / 125 = 6, and it points back toward the mass. The y part is 250 × 4 / 125 = 8. Together they make √(6² + 8²) = 10, which is just 250 / 5², as Newton says." },
    { kind: "try", title: "Potential and pull of a shell", body: ["Here is a hollow shell of matter, like an empty planet. One curve is the potential, the other the pull toward the center. You found the formulas for both in the last lesson. Change the size of the shell and compare the slope of the first curve with the height of the second."],
      demo: { plot: "shell" },
      saw: "Outside, the potential rises as you leave, steeply at first, and the pull is strong where it is steep. The total mass stays the same, so the outside curves do not change with the size of the shell. Inside, the potential is flat. No slope, no pull." },
    { kind: "ask", question: "You float inside that hollow planet, close to one wall. Why doesn't the near wall pull you in?", answer: 0, options: [
      { text: "The far side has more matter in view, and that balances the closer wall exactly", why: "Right. Look along a narrow cone both ways. Twice as far, the cone meets 4 times the wall, and each part of it pulls a quarter as hard. For any force that falls off as distance squared, the two balance everywhere inside." },
      { text: "The wall is too light to pull at all", why: "Every piece of it pulls. The surprise is that the pulls cancel." },
      { text: "You are held at the center", why: "There is nothing at the center to hold you. You could float anywhere inside, and stay." },
    ] },
  ],
  recap: [
    "For conservative forces only the start and finish matter, and a round trip costs nothing.",
    "Potential energy gives each place a number, and T + U stays constant.",
    "A smooth track or a string steers but does no work.",
    "Friction hides energy in the motion of atoms. The basic forces lose nothing.",
    "Force is the slope of the potential energy, pointing downhill: F = −dU/dx, or F = −∇U in space.",
    "A field is the force on each kilogram, or each unit of charge, at every point. It is minus the gradient of the potential.",
    "What comes next: motion near the speed of light. Much later, electricity uses this same potential, measured in volts.",
  ],
};
