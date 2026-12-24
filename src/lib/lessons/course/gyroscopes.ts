import type { Lesson } from "../types";

export const LESSON: Lesson = {
  slug: "gyroscopes", title: "Gyroscopes", question: "Why doesn't a spinning top fall over?", minutes: 114,
  description: "Learn how spinning tops and gyroscopes work: direction of spin, precession, and the slow wobble of the Earth.",
  steps: [
    { kind: "read", title: "Spin has a direction", body: [
      "A wheel can spin fast or slowly. It can also spin about an upright axle, a level one or a slanted one. To say all of that at once, we give the spin an arrow. It lies along the axle, and its length shows how fast the wheel turns.",
      "Why along the axle? Nothing moves along it. But every spoke and every bit of the rim points somewhere else a moment later. The axle is the one line that stays where it is.",
      "An axle has two ends, so which way should the arrow point? Curl the fingers of your right hand the way the wheel turns, and your thumb points along the arrow. Choosing the right hand is only an agreement, but we all have to keep to it.",
      "Try it on a clock on the wall. Curl your right hand the way the clock hands go. Your thumb points into the wall. A screw does the same: turn it clockwise, and it goes in.",
    ] },
    { kind: "ask", question: "Seen from above, a wheel lying flat turns counterclockwise. Which way does its arrow point?", answer: 1, options: [
      { text: "Around with the wheel", why: "Around keeps changing. The one direction that stays fixed is the axis." },
      { text: "Up", why: "Right. Fingers curl counterclockwise, thumb points up." },
      { text: "Down", why: "That is for a clockwise wheel. Check with your right hand." },
    ] },
    { kind: "read", title: "Three twists make one arrow", body: [
      "Torque is a twist, and we met it on a flat sheet of paper. You push at the point x across and y up, with a force that has a part P across and a part Q up. Then the torque is x Q − y P: x times the upward force minus y times the force across.",
      "In space there are three such sheets, at right angles to each other: the floor, and two walls. Look into a corner of the room and you see them. A push can twist a thing in each of them, so a torque in space is three numbers.",
      "Let x and y run along the floor, and z straight up. You push at the position (x, y, z), and the force has three parts as well, (P, Q, R): P along x, Q along y and R along z. Each sheet holds two of the directions:",
      "In the sheet of y and z, the twist is y R − z Q. In the sheet of z and x it is z P − x R. In the sheet of x and y, the floor, it is x Q − y P, as before.",
      "All three are made alike. Go around from x to y, from y to z, and from z back to x, and in the same way from P to Q to R and back. Each twist then turns into the next.",
    ] },
    { kind: "read", title: "When three numbers are an arrow", body: [
      "Not every three numbers make an arrow. The lesson on arrows gave the test. Turn your axes to a new direction, and work out the three numbers again. They must change in the same way as the parts of a step do.",
      "The three twists pass this test. They change in exactly the way the three parts of an arrow change. We try it in a moment. So we may draw the torque as an arrow too.",
      "Which part of the arrow is which? The twist in the floor, x Q − y P, is the part that points straight up, at right angles to the floor. In the same way the twist in a wall is the part that sticks straight out of that wall. So the arrow has the parts (y R − z Q, z P − x R, x Q − y P), along x, y and z. That fits the right hand: twist something on the floor counterclockwise, and your thumb points up.",
      "Do not take this for granted. It works because space has three directions and also three flat sheets, so each sheet can be paired with the one direction that sticks out of it. Count what a space with four directions would have. Pair 1 with 2, 3 and 4, then 2 with 3 and 4, then 3 with 4. There would be six sheets, but an arrow has only four parts there. No arrow could do the job.",
    ] },
    { kind: "work", title: "Checking that it is an arrow", body: [
      "Let us test the claim in one case. Keep the floor, but turn your x and y directions through an angle θ. Does the first torque number, y R − z Q, change like the first part of a step?",
    ], lines: [
      { do: "new x = x cos θ + y sin θ", why: "How do the parts of an ordinary arrow change? We found it in the lesson on arrows, when Ben stood beside Ana and had turned. This is the rule for the first part." },
      { do: "new y = y cos θ − x sin θ", why: "And this is the rule for the second part. The heights z and R stay as they were, since we turned level with the floor." },
      { do: "new Q = Q cos θ − P sin θ", why: "The force is an arrow as well, so its parts P and Q mix in the same way." },
      { do: "(y cos θ − x sin θ) R − z (Q cos θ − P sin θ)", why: "The first part of the torque was y R − z Q. In the new directions it is made in the same way, from the new y and the new Q." },
      { do: "(y R − z Q) cos θ + (z P − x R) sin θ", why: "Multiply out, and collect the pieces with cos θ and those with sin θ. With the cosine stand y R and −z Q. With the sine stand −x R and z P. The last one has a plus, for it comes from minus times minus." },
      { do: "new first = old first × cos θ + old second × sin θ", why: "Look at what stands in the brackets: the old first part and the old second part of the torque.", ask: "Have you seen the two brackets before?" },
    ], end: "That is just the rule for x, in the first line. The torque parts mix as the parts of an arrow do, and we may use everything we know about arrows. (The other two parts pass the test in the same way, and so do turns about the other directions.)" },
    { kind: "read", title: "Multiplying two arrows", body: [
      "This way of combining two arrows into a third turns up so often that it has a name and a sign: the cross product, a × b. For the torque the two arrows are the position and the force. But the recipe works for any two.",
      "It points at right angles to both a and b. Curl the fingers of your right hand from a toward b, and your thumb shows which way.",
      "Its length is a b sin θ, where θ is the angle between them. You know this from the torque, r F sin θ, in which only the part of the push across the arm counts.",
      "There is a picture for the length too. Draw both arrows from one point, and complete them to a slanted four-sided figure. Its base is a. Its height is the part of b that stands square to a, and that is b sin θ. Base times height is the area. So a b sin θ is the area of the slanted four-sided figure the two arrows make.",
    ] },
    { kind: "read", title: "How this product behaves", body: [
      "It does not behave like ordinary multiplication. Two arrows along the same line give zero, because then the slanted figure is flat and has no area. So a × a = 0.",
      "And the order matters: b × a is the opposite of a × b, because your fingers curl the other way.",
      "One thing is as you would expect: brackets multiply out, a × (b + c) = a × b + a × c. Every part of the result is made of plain products such as y R, and there brackets multiply out as always. That is why we may work with parts.",
      "In parts, a × b is the same pattern we had for torque: (a₂ b₃ − a₃ b₂, a₃ b₁ − a₁ b₃, a₁ b₂ − a₂ b₁), where 1, 2 and 3 stand for the three directions.",
    ] },
    { kind: "work", title: "The pattern on two real arrows", body: [
      "Take two arrows that lie on the floor. The arrow a goes 4 to the east. The arrow b goes 1 to the east and 2 to the north. Let 1 be east, 2 north and 3 up. In parts, a = (4, 0, 0) and b = (1, 2, 0). What is a × b?",
    ], lines: [
      { do: "a₂ b₃ − a₃ b₂ = 0 × 0 − 0 × 2 = 0", why: "The first part, to the east. There is none." },
      { do: "a₃ b₁ − a₁ b₃ = 0 × 1 − 4 × 0 = 0", why: "The second part, to the north. None either." },
      { do: "a₁ b₂ − a₂ b₁ = 4 × 2 − 0 × 1 = 8", why: "The third part, up." },
      { do: "a × b = (0, 0, 8)", why: "So the arrow points straight up. It must, for only an upright line is square to two arrows on the floor. And the hand agrees: curl from east toward north, and the thumb points up.", ask: "Which way should it point, by the right hand?" },
      { do: "area = 4 × 2 = 8", why: "The slanted figure has the base 4, along a. And b reaches 2 away from that base, so 2 is the height. The area is the length we found." },
    ] },
    { kind: "read", title: "The laws of turning, written short", body: [
      "With the cross product, the laws of turning become short. Torque: τ = r × F, where r is the arrow from the pivot to where you push. (τ, say “tau”, is the usual letter for torque.) Its length is the r F sin θ you know.",
      "Angular momentum: L = r × p, where p is the momentum, mass times velocity. Sound them out as “r cross F” and so on.",
      "For a single axle the power of a twist was torque × ω. In space only the part of the twist that lies along the axle can speed up the turning. Picking out the part along another arrow is what the dot product does: one length, times the part of the other that lies along it. So the power of a twist, torque × ω for a single axle, becomes the dot product τ · ω.",
    ] },
    { kind: "read", title: "Adding two spins", body: [
      "Is a spin really an arrow? Try big turns first. Lay a book in front of you, cover up. Tip it a quarter turn away from you, then turn it a quarter turn to the left about an upright line. Now it stands on its head, and the cover faces left.",
      "Now start again and do the two in the other order: first to the left, then away from you. The book ends up facing another way. It stands on a long side, and the cover faces away from you. Arrows can be added in either order, so big turns are not arrows.",
      "Tiny turns are different. Do the same with turns of one degree and you can hardly see any difference between the two orders. The two ends differ by about a sixtieth of a degree. With turns of a tenth of a degree they differ by a hundred times less. The smaller the turns, the more perfectly they agree.",
      "The reason is that in a tiny turn each bit of the book makes only a tiny step. The book has hardly moved after the first turn, so the second makes the same steps as if it had come first. And steps are arrows, which add in either order.",
      "A spin is a stream of tiny turns, so many each second. So spins do add as arrows, and we may split the spin arrow ω into parts.",
    ] },
    { kind: "work", title: "How each point moves", body: [
      "The spin arrow also gives the speed of every point. Take any point on the axis, and draw the arrow r from there to a bit of the body. How fast does this bit go, and which way?",
    ], lines: [
      { do: "distance from the axis = r sin θ", why: "If θ is the angle between r and the axis, the bit is r sin θ away from the axis. It is the side across from θ in a triangle with the long side r." },
      { do: "speed = ω r sin θ", why: "Speed is the turning speed times the distance from the axis, as always." },
      { do: "it moves at right angles to ω and to r", why: "The bit goes in a circle around the axis. So it never moves along the axis, and never nearer to it or farther from it." },
      { do: "v = ω × r", why: "An arrow square to two others, with the length ω r sin θ. That is a cross product.", ask: "Which product of two arrows has this length and this direction?" },
      { do: "up × east = north", why: "Test the order. Let a wheel lie flat and turn counterclockwise, so that ω points up. Its east side moves to the north, and that is what the right hand says." },
    ], end: "It does not matter from which point on the axis you draw r. From a point farther away r is longer, but the angle is smaller, and r sin θ stays the distance from the axis." },
    { kind: "ask", question: "A wheel spins with its arrow pointing east. You add an equal spin about an upright line, with its arrow pointing up. About what line does the wheel turn at that moment?", answer: 0, options: [
      { text: "About a slanted line, halfway between east and up", why: "Right. The two spins add as arrows of equal length, and the sum slants at 45 degrees. It is also 1.41 times as long." },
      { text: "About both lines at once", why: "At any one moment a stiff body turns about a single line. The points on that line are momentarily at rest, as the two motions cancel there." },
      { text: "Still about the east line, only faster", why: "A second spin along the same line would do that. This one points another way." },
    ] },
    { kind: "number", question: "A lever ends 3 m east of its pivot. You push there with a force that has a part of 2 N toward the east and a part of 5 N toward the north. How large is the torque?", answer: 15, unit: "N·m", hint: "x is 3 and y is 0. The twist in the floor is x × (north part) − y × (east part).", why: "3 × 5 − 0 × 2 = 15. The part along the lever does nothing. Curl your fingers from east to north, and your thumb says the torque arrow points up." },
    { kind: "work", title: "Three arrows at once: the box", body: [
      "Two rules for three arrows save a great deal of work, here and later with electricity. The first is",
      "a · (b × c) = (a × b) · c",
      "In words: the dot and the cross may change places. Both sides are the volume of the slanted box with the edges a, b and c. Let us see why.",
    ], lines: [
      { do: "length of b × c = area of the floor", why: "On the left, b and c make the floor of the box, a slanted four-sided figure. Its area is the length of b × c." },
      { do: "b × c stands square to the floor", why: "A cross product is at right angles to both of its arrows." },
      { do: "a · (b × c) = floor × height", why: "A dot product takes one length, times the part of the other arrow that lies along it. The part of a that points square to the floor is the height of a above the floor. So the dot product with a takes the height." },
      { do: "floor × height = volume", why: "This holds for a slanted box too. Think of a stack of cards that you push askew. The floor, the height and the amount of card stay the same." },
      { do: "(a × b) · c = the same volume", why: "On the right the same box stands on another side, the one made by a and b. Now c gives the height. It is still the same box." },
      { do: "2 × 6 = 12 and 6 × 2 = 12", why: "Test it with numbers. Let a be 2 up, let b be 3 east, and let c be 1 east and 2 north. Then b × c is 6 up, and the dot with a makes 12. And a × b is 6 north, and the dot with c makes 12." },
    ], end: "One caution: keep the three arrows in the same order around, a to b to c and back to a. Otherwise two arrows in a cross product change places, and the sign turns over." },
    { kind: "work", title: "Two ways to count power", body: [
      "See what the box rule does for power. You push with a force F on a turning body, at the point r. How much energy do you give it each second?",
    ], lines: [
      { do: "power = ω · (r × F)", why: "The torque is r × F, and we said that its power is τ · ω. In a dot product the order does not matter, so we may write ω in front." },
      { do: "ω · (r × F) = (ω × r) · F", why: "The box rule, with ω in the place of a, r in the place of b, and F in the place of c." },
      { do: "ω × r = v", why: "But ω × r is the velocity v of the very point you push on." },
      { do: "τ · ω = F · v", why: "Put it in. On the left stands the power of the twist, on the right the power of the push." },
    ], end: "The power of the twist and the power of the push are the same thing, counted in two ways." },
    { kind: "ask", question: "A wheel spins freely on its axle. You press on its rim, but exactly parallel to the axle. Your push has a lever arm, so there is a torque. How much power do you give to the wheel?", answer: 1, options: [
      { text: "The size of the torque times ω, since there is a torque", why: "That would be right if the torque arrow lay along the axle. Work out which way r × F points here." },
      { text: "None", why: "Right. The rim moves at right angles to your push, so F · v is zero. The torque says the same: its arrow is square to the axle, so τ · ω is zero. It tries to tilt the wheel, not to speed it up." },
      { text: "It depends on how hard you press", why: "The torque does grow with the push. But however large it is, no part of it lies along the spin." },
    ] },
    { kind: "read", title: "Three arrows at once: cross upon cross", body: [
      "The second rule is for a cross product inside another:",
      "a × (b × c) = b (a · c) − c (a · b)",
      "Read the right side like this. The two dot products are plain numbers. So it is so much of the arrow b, less so much of the arrow c.",
      "Why should it look like this? b × c stands square to the sheet in which b and c lie. Crossing with a gives something square to that, so it is back in the sheet. And everything in this sheet can be reached by going some way along b and then some way along c. So the answer must be made of some b and some c.",
      "How much of each? That takes a short calculation with parts.",
    ] },
    { kind: "work", title: "How much of b, how much of c", body: [
      "We may choose the directions, since the arrows do not depend on our map. Lay the first direction along b, and let c lie in the floor, with the parts c₁ and c₂. Then b = (b, 0, 0) and c = (c₁, c₂, 0). (Inside the bracket, b is the length of the arrow b.) The arrow a may point anywhere: (a₁, a₂, a₃).",
      "First we work out the left side of the rule, then the right side.",
    ], lines: [
      { do: "b × c = (0, 0, b c₂)", why: "By the pattern for parts. Both arrows lie in the floor, so b × c points straight up. Its size is b₁ c₂ − b₂ c₁, and b₂ is zero." },
      { do: "left, first direction: a₂ b c₂", why: "Now cross a with this, by the same pattern: a₂ times the third part, minus a₃ times the second part. The second part is zero." },
      { do: "left, second direction: −a₁ b c₂", why: "Here the pattern says a₃ times the first part, which is zero, minus a₁ times the third part." },
      { do: "a · c = a₁ c₁ + a₂ c₂ and a · b = a₁ b", why: "Now the right side. It needs these two dot products: multiply matching parts and add." },
      { do: "b (a₁ c₁ + a₂ c₂) − c₁ a₁ b = a₂ b c₂", why: "Along the first direction it is b times a · c, minus c₁ times a · b. The pieces with c₁ cancel, and that leaves a₂ b c₂, as on the left." },
      { do: "0 − c₂ a₁ b = −a₁ b c₂", why: "Along the second direction b has no part, and only −c₂ a₁ b is left. That is again what we had on the left." },
    ], end: "Both agree. (Straight up both sides are zero.) And since every piece is an arrow or a plain number that all observers share, what is true for one choice of directions is true for all." },
    { kind: "work", title: "Around a circle, by the rules alone", body: [
      "Use it on a spinning body. A bit at r moves with v = ω × r. What is its acceleration?",
    ], lines: [
      { do: "rate of change of v = ω × v", why: "At a steady spin the arrow v is itself carried around, just as r is. The arrow r changes at the rate ω × r. So the arrow v changes at the rate ω × v." },
      { do: "acceleration = ω × (ω × r)", why: "Put in v = ω × r." },
      { do: "ω × (ω × r) = ω (ω · r) − r ω²", why: "The rule, with ω in the place of both a and b, and r in the place of c. An arrow dotted with itself is its length squared, so ω · ω is ω²." },
      { do: "ω · r = 0", why: "Measure r straight out from the axis. Then it is square to ω, and the dot product is zero." },
      { do: "a = −ω² r", why: "Only the second piece is left, and we write a for the acceleration. The minus sign says inward, against r, and the size is ω² r." },
      { do: "ω² r = v²/r", why: "With v = ω r, the speed squared is ω² r². Divide by r, and ω² r is left." },
    ], end: "That is v²/r, which you once got from a drawing of two arrows. Now it comes out of the rules alone." },
    { kind: "read", title: "The law of turning, in space", body: [
      "The law keeps its old form, but with arrows: torque = the rate at which the angular momentum arrow changes. To see such a change, draw the old arrow and the new one from the same point. The change is the small arrow from the old tip to the new tip.",
      "It is three laws in one, one for each direction. They hold separately, so if there is no twist about one line, the part of the arrow along that line stays the same. The other parts may change meanwhile. You will use this on a swivel chair.",
      "With no torque at all from outside, nothing about the arrow can change, neither its length nor its direction. That is why a spinning satellite, far from any air, keeps pointing the same way.",
    ] },
    { kind: "read", title: "The push on a carousel, as an arrow", body: [
      "The sideways push you need on a carousel can be written with arrows as well. If you move with velocity v over something that turns with spin ω, you seem to feel an extra force 2 m v × ω. This is the Coriolis force again, now for every direction of motion.",
      "Compare it with what we had. When you walk on the floor of a carousel, v lies level and ω stands upright. They are square to each other, so v × ω has the length v ω, and the force is 2 m ω v as before. If you move along the axis, v and ω lie along one line, and the cross product is zero. That fits too.",
      "For the Earth, ω points from the South Pole to the North Pole. Curl your fingers toward the east, the way the ground is carried, and your thumb points north.",
      "In the north this arrow sticks up out of the ground, as on a carousel that turns counterclockwise. So someone looking down sees moving things drift to the right. In the south the same arrow goes into the ground. It is like a carousel that turns clockwise, and they drift to the left.",
    ] },
    { kind: "read", title: "Going deeper: where 2 m v × ω comes from", body: [
      "In the lesson “Balance and rolling” we found the size 2 m ω v by walking outward and around on a carousel. Arrows give every direction in one go. The idea is to ask how fast an arrow changes, once as a rider on the turning floor sees it, and once as someone on the ground does.",
      "Paint an arrow A on the floor. For the rider it does not change. From the ground it is carried around, so it changes at the rate ω × A, just as a point at r moves at ω × r. (Slide the arrow so that its tail sits on the axis. Then its tip is such a point.)",
      "If the arrow also changes for the rider, the two add:",
      "rate from the ground = rate for the rider + ω × A",
    ] },
    { kind: "work", title: "Going deeper: the rule, used twice", body: [
      "Use this twice. First on your place r, then on your velocity. For the rider you move at the velocity v, and v changes at the rate a. What acceleration does someone on the ground see?",
    ], lines: [
      { do: "u = v + ω × r", why: "First on your place r. For the rider it changes at the rate v. The floor carries you as well, so from the ground your velocity is u." },
      { do: "rate of u for the rider = a + ω × v", why: "Now use it on u. It has two pieces. For the rider, v changes at the rate a. In ω × r the spin is steady and only r changes, at the rate v. So this piece changes at the rate ω × v." },
      { do: "ω × u = ω × v + ω × (ω × r)", why: "To see it from the ground, add ω × u. Put in u from the first line, and multiply out the bracket." },
      { do: "true acceleration = a + 2 ω × v + ω × (ω × r)", why: "Add the last two lines. The piece ω × v is in both of them.", ask: "Which piece will stand there twice?" },
    ], end: "The 2 is there because the same amount comes in twice: once because you keep coming to places that are carried along at another speed (second line), and once because your own velocity arrow is being turned (third line)." },
    { kind: "work", title: "Going deeper: what the rider must add", body: [
      "The real force F is m times the true acceleration. We turn this into a law for the rider, who only sees the acceleration a.",
    ], lines: [
      { do: "F = m a + 2 m ω × v + m ω × (ω × r)", why: "Multiply the true acceleration by the mass." },
      { do: "m a = F − 2 m ω × v − m ω × (ω × r)", why: "Move the extra pieces to the other side. Each of them changes its sign." },
      { do: "−2 m ω × v = 2 m v × ω", why: "Changing the order of a cross product turns its sign around. So the minus goes." },
      { do: "−m ω × (ω × r) = m ω² r", why: "Measured straight out from the axis, ω × (ω × r) is −ω² r, as we found with the rule for cross upon cross. Minus times minus is plus." },
      { do: "m a = F + 2 m v × ω + m ω² r", why: "So this is what the rider may write." },
    ], end: "The second piece is the Coriolis force, and the last, pointing outward, is the centrifugal force. With these two added, a rider may use Newton's law." },
    { kind: "read", title: "Going deeper: why you never notice it in a car", body: [
      "Test the direction first. On a carousel that turns counterclockwise ω points up. Walk east, and east cross up is south, to your right, as it should be.",
      "And why do you never notice it in a car? The Earth turns once a day, so its ω is only 7.3 × 10⁻⁵ radians a second. On a 1,000 kg car at 30 m/s the force is at most 2 × 1,000 × 30 × 7.3 × 10⁻⁵ = 4.4 N, the weight of a few apples. The weight of the car is about 9,800 N.",
    ] },
    { kind: "ask", question: "You stand on a turning carousel and watch a lamppost on the ground outside. To you, it goes around in a circle, and no rope holds it. As you see it, what keeps it on that circle?", answer: 1, options: [
      { text: "The centrifugal force", why: "That one points outward. Alone it would drive the lamppost away from you." },
      { text: "The Coriolis force, which pulls inward twice as hard as needed, while the centrifugal force takes half of that back", why: "Right. To you the post moves at the speed ω r. So the Coriolis force on it is 2 m ω² r, inward. The centrifugal force is m ω² r, outward. That leaves m ω² r inward, just what a circle at this speed needs." },
      { text: "Nothing can, so Newton's law is useless for a rider", why: "It works for the rider too, once both extra forces are put in. That is what they are for." },
    ] },
    { kind: "ask", question: "A plane flies due north. Where on Earth does the force 2 m v × ω on it vanish?", answer: 2, options: [
      { text: "At the North Pole", why: "Near the pole the plane flies at right angles to the Earth's axis, so there the force is greatest." },
      { text: "Nowhere, it is the same all over the Earth", why: "The spin is the same everywhere, but the angle between the velocity and the axis is not." },
      { text: "At the equator", why: "Right. There, north is parallel to the Earth's axis. Two arrows along the same line have a cross product of zero." },
    ] },
    { kind: "work", title: "A wheel and a swivel chair", body: [
      "Sit still on a chair that turns freely. Hold a spinning bicycle wheel flat in front of you, its arrow pointing up. Now flip the wheel over, so that its arrow points down. The chair starts to turn, with you on it.",
      "Count the upright part of the angular momentum. The chair turns freely about an upright axis. It can hold you up and keep you from tipping, but nothing outside can twist you about that axis. So the upright part of the total must stay the same. Up counts as plus.",
    ], lines: [
      { do: "before: L + 0 = L", why: "Say the wheel has L up. You and the chair sit still and have nothing." },
      { do: "the wheel after the flip: −L", why: "It spins as fast as before, but now it has L down, which counts as −L." },
      { do: "−L + yours = L", why: "The total was L and is still L." },
      { do: "yours = 2L", why: "Add L on both sides. So you and the chair must now carry 2L up.", ask: "What must you add to −L to come back to L?" },
    ] },
    { kind: "read", title: "Who gave you the push?", body: [
      "But who gave you the push? You did, through your hands. As you tilt the axle, you feel the wheel shove sideways against you. If you hold it firmly, that shove turns the chair.",
      "The count told us that you must turn. It did not tell us how the push comes about. Let us find out where the shove comes from.",
    ] },
    { kind: "ask", question: "The wheel turns counterclockwise as seen from above. You sit at rest and flip it over. Seen from above, how do you turn?", answer: 0, options: [
      { text: "Counterclockwise, the way the wheel first turned", why: "Right. The wheel now counts as down, so you must supply more up than there was before. Up means counterclockwise." },
      { text: "Clockwise, against the way the wheel first turned", why: "Then you would be adding still more down, and the total would have changed from L up to 3L down." },
      { text: "Not at all, since you pushed only on the wheel", why: "The wheel pushes back on you. If you stayed still, the total would have gone from L up to L down with no outside torque." },
    ] },
    { kind: "read", title: "Push it and it goes sideways", body: [
      "Hold a spinning wheel by its axle and try to tilt it. It swings off to the side instead. It feels like magic, but it is the same law.",
      "A torque does not set the direction of the spin arrow. It says which way the arrow changes. The new arrow is the old one plus a small piece along the torque.",
      "You have met this before, with a force and a velocity. The Sun pulls on the Earth, but the Earth does not move toward the Sun. The pull only says which way the velocity changes. It is square to the velocity, or very nearly. So the velocity swings around and grows no longer. In the same way a torque square to the spin arrow swings the arrow around.",
    ] },
    { kind: "read", title: "Where the shove on the chair comes from", body: [
      "That settles the shove on the chair. Flip the wheel over slowly. Halfway through the flip the axle is level, and you are swinging its arrow downward. So the change points down.",
      "The torque points the same way as the change, so its arrow points down too. And a torque arrow that points up or down belongs to a twist about an upright line. So your hands must be twisting the wheel about an upright line, though you only meant to tilt it.",
      "By Newton's third law the wheel twists you back the other way about that line. That twist has its arrow up, and the chair turns.",
    ] },
    { kind: "work", title: "Why a leaning top goes around", body: [
      "Now a leaning top. Gravity pulls down at its center, and the tip is held by the floor. The spin arrow L lies along the axle. Which way does it change?",
    ], lines: [
      { do: "torque = r × F", why: "The arrow r goes from the tip, along the axle, to the center of the top. The force F is the weight, straight down." },
      { do: "the torque is level", why: "The torque r × F is at right angles to the pull. The pull is upright, so the torque lies level." },
      { do: "the torque points off to one side", why: "It is also at right angles to the axle. So it points neither the way the top leans nor back from there." },
      { do: "new L = old L + a small piece to the side", why: "The small piece added to the arrow goes along the torque. It is therefore sideways." },
      { do: "the arrow turns a little, at the same slant", why: "The piece is square to the arrow, so the arrow grows no longer. And the piece is level, so the arrow's tip gets no lower." },
      { do: "the torque turns with it", why: "Now the axle leans a little to another side. The torque is again square to it, and so on, around in a slow circle." },
    ], end: "This is called precession. Gravity tries to tip the top over, and the top answers by going around." },
    { kind: "ask", question: "What would happen to the leaning top if it were not spinning?", answer: 1, options: [
      { text: "It would still circle slowly", why: "Precession needs a spin to redirect. No spin, no circling." },
      { text: "It would fall straight over", why: "Right. With no spin arrow to turn, the torque simply starts it tipping. The law is the same: angular momentum grows along the torque, and that is a tipping motion." },
      { text: "It would stand up", why: "Some fast tops with rounded tips do climb upright, because the tip rubs on the floor. That needs spin." },
    ] },
    { kind: "work", title: "How fast does it circle?", body: [
      "Take a fast wheel with a level axle, held up at one end only. Its angular momentum L is a level arrow. Let the axle circle at a rate Ω (a capital omega), in radians per second. Do not mix up the two: ω is the fast spin of the wheel, Ω the slow circling of its axle.",
    ], lines: [
      { do: "the arrow swings through the angle Ω t", why: "In a short time t. The angle is the rate times the time." },
      { do: "its tip moves sideways by L × Ω t", why: "The tip goes along a circle with the radius L, and a piece of a circle is as long as the radius times the angle." },
      { do: "change ÷ time = L Ω", why: "Divide by t. This is the rate at which the arrow changes." },
      { do: "τ = L Ω, so Ω = τ/L", why: "The rate of change must be the torque, by the law of turning. Then divide by L." },
      { do: "τ = M g d and L = I ω", why: "What are the two here? The weight M g hangs at distance d from the support, and it pulls square to the level axle. The spin gives L, with I for turning like a wheel." },
      { do: "Ω = M g d/(I ω)", why: "Put them in. So this is the rate of circling.", ask: "Will a faster spin make the circling faster or slower?" },
    ], end: "A faster spin means slower circling, since the longer arrow needs a larger change to swing by the same angle. For any direction the arrow form is τ = Ω × L, where the arrow Ω stands upright, on the line around which the axle circles." },
    { kind: "work", title: "Work one through", body: [
      "Take a bicycle wheel of 2 kg, with nearly all of it in the rim, 0.3 m from the axle. Spin it 3 times a second, axle level, and hang it by a string 0.2 m from its center. How fast does it circle?",
    ], lines: [
      { do: "I = 2 × 0.3² = 0.18 kg·m²", why: "First the spin arrow. For a rim I = M R², since all of the mass is at the distance R." },
      { do: "ω = 3 × 2π = 18.85 radians a second", why: "Each turn is 2π radians." },
      { do: "L = 0.18 × 18.85 = 3.39 kg·m²/s", why: "The spin arrow is L = I ω." },
      { do: "τ = 19.6 × 0.2 = 3.92 N·m", why: "Then the twist. The weight is M g = 2 × 9.8 = 19.6 N, and it pulls 0.2 m from the string." },
      { do: "Ω = 3.92 ÷ 3.39 = 1.16 radians a second", why: "Last, divide the twist by the arrow it has to turn: Ω = τ/L." },
      { do: "6.28 ÷ 1.16 = 5.4 seconds", why: "A full circle is 6.28 radians, so one circle takes 5.4 seconds. A minute has room for 60 ÷ 5.4 = 11 of them." },
    ], end: "That is about 11 circles a minute, while the wheel itself makes 180 turns." },
    { kind: "try", title: "Hang a wheel by one end of its axle", body: [
      "A bicycle wheel, 30 cm in radius with its mass in the rim, spins with its axle level. A string holds one end of the axle. How does the circling change when you spin it faster, or hold it farther out?",
    ], demo: { plot: "precess" },
      saw: "Twice the spin, half the circling. Twice the distance, twice the circling. At 3 turns a second and 20 cm the axle goes around about 11 times a minute, slow enough to walk along with. As the spin runs down, the circling gets faster. You can see that in any toy top just before it falls." },
    { kind: "number", question: "A spinning wheel has an angular momentum of 6 kg·m²/s. It weighs 30 N, and it hangs from a point on the axle 0.1 m from its center. How fast does the axle swing around?", answer: 0.5, unit: "rad/s", hint: "First the torque: weight times distance. Then Ω = τ/L.", why: "30 × 0.1 = 3 N·m, and 3 ÷ 6 = 0.5 radians per second. A full circle is 6.28 radians, so it takes about 12.6 seconds." },
    { kind: "read", title: "And if the top leans?", body: [
      "Our axle was level so far. If the top leans at some other angle the answer is the same, as long as it spins fast. Two things change, but in the same measure. Let θ be the angle between the axle and the upright line.",
      "First the torque. The weight pulls straight down, so what counts is how far the center lies to the side of the tip, and that is d sin θ. The torque is M g d sin θ. The more upright the top stands, the smaller it is.",
      "Then the arrow. Split L into an upright and a level part. While the axle circles, the upright part stays as it is. Only the level part has to turn, and that is L sin θ. So the law now says",
      "L sin θ × Ω = M g d sin θ",
      "The sine stands on both sides and cancels. What is left is Ω = M g d/L, as before.",
      "Why must it spin fast? The slow circling has some angular momentum of its own, and we left that out. For a fast wheel it is small beside L. For a slow one it is not, and then the angle does matter.",
    ] },
    { kind: "work", title: "The propeller that lifts the nose", body: [
      "Now use the arrows on something that flies. The propeller of a small plane turns clockwise as the pilot sees it. The pilot steers to the left. What does the spinning propeller do to the plane?",
    ], lines: [
      { do: "L points forward", why: "First, which way does L point? Curl your right hand clockwise, as seen from behind, and the thumb points away from you." },
      { do: "the change of L points to the left", why: "Next, how must L change? The plane swings the propeller's axle to the left. To point a little to the left, L needs a small added piece that points left." },
      { do: "the twist on the propeller points to the left", why: "The torque goes along the change. So the plane has to give the propeller a twist whose arrow points left." },
      { do: "this twist is nose down", why: "Which twist is that? Point your right thumb to the left, and your fingers go forward over the top and down in front.", ask: "Point your right thumb to the left. Which way do your fingers curl?" },
      { do: "the twist on the plane is nose up", why: "Last, who feels what? The plane twists the propeller nose down. So by Newton's third law the propeller twists the plane the other way, and the nose comes up." },
    ], end: "In the Sopwith Camel, a fighter of the First World War, the whole engine spun around with the propeller. Its pilots had to learn to hold against this in every turn." },
    { kind: "ask", question: "The same plane, with the same propeller, now steers to the right. What does the propeller do to the nose?", answer: 1, options: [
      { text: "It lifts the nose again, since it still spins the same way", why: "The spin is the same, but now its arrow must swing to the right. The added piece is reversed, and so is the twist." },
      { text: "It pushes the nose down", why: "Right. The added piece now points right, so everything is turned over. The plane twists the propeller nose up, and the propeller twists the plane nose down." },
      { text: "Nothing, it only makes the plane turn faster", why: "A fast wheel does not answer in the direction you turn it. It answers at right angles: steer it sideways and it pushes up or down." },
    ] },
    { kind: "read", title: "Is that a real explanation?", body: [
      "You may feel cheated. The arrows give the right answer, but what holds the wheel up? Forget arrows and follow one piece of the rim.",
      "The axle is level and slowly swings around, so the plane of the wheel swings around too. At the top of the rim the piece is moving level, say northward. A moment later the plane has turned, and pieces at the top are moving a little east of north.",
      "To bend a path, something must push. So the top of the rim must be pushed one way along the axle, here to the east. At the bottom the rim moves southward, and a moment later a little west of south. So there it must be pushed the opposite way.",
      "A push one way at the top and the other way at the bottom is a twist. It is the kind of twist that would tip a wheel at rest over. How large is it?",
    ] },
    { kind: "work", title: "Add up the pushes on the rim", body: [
      "The slowly circling wheel is like a carousel with the spin Ω, and the rim runs along a flat sheet that turns with it. We know what anything needs that moves level over a carousel: a sideways push of 2 m Ω times its level speed. Now take a bit of the rim, of mass m, at the height z above the axle. Below the axle z is minus.",
    ], lines: [
      { do: "level speed = ω z", why: "How fast does the bit move level? On a wheel that is ω times its height above the axle, as we found on the grid in the lesson on rotation. It is largest at the top, zero at the height of the axle, and backward below it." },
      { do: "push = 2 m Ω ω z", why: "The push from the carousel, along the axle. The bit's motion up or down needs no such push, since it goes along the upright line about which the axle circles. (Going around that line also takes an inward push, but this is alike at the top and at the bottom, and it twists nothing.)" },
      { do: "twist = 2 m Ω ω z²", why: "This push acts at the height z, so it twists the wheel with push × z. Below the axle both are minus, and the twist goes the same way." },
      { do: "sum = 2 Ω ω × (m₁ z₁² + m₂ z₂² + …)", why: "Add up all the pieces. The 2, the Ω and the ω are the same for all." },
      { do: "m₁ z₁² + m₂ z₂² + … = ½ I", why: "This is the shortcut for flat things. The I of the wheel is the sum of m z² and of m x², where x is the distance to the side. A wheel is round, so the two are equal, and each is half of I." },
      { do: "sum = Ω I ω = L Ω", why: "Twice a half is one, and I ω is L.", ask: "Do you know this product?" },
    ], end: "Add up all the pieces and it is exactly the twist that gravity gives through the support, τ = L Ω. So gravity's twist is used up in bending the paths of the rim, and none is left over for tipping the wheel. There is nothing here but Newton's laws. Spinning only makes the pieces move so fast that a gentle bend takes a large push." },
    { kind: "read", title: "How does the circling begin?", body: [
      "So far the axle was circling already. Now hold the free end of the axle still, and then let go. The circling cannot simply appear. It is a turning about an upright line, and gravity has no twist about that line. It pulls straight down, and a pull along the line of the hinges never turns a door. So the angular momentum about that line is zero at first and must stay zero.",
      "So the axle dips first. Say the spin arrow points outward, away from the support. After the dip it points slightly down, and that small downward part makes up for the upward part of the circling.",
      "While it dips, the axle picks up speed downward. At a certain depth the circling is just fast enough to use up gravity's twist. But the axle is still on its way down and shoots past, like a ball that rolls through the lowest point of a bowl. Then the circling is too fast. Swinging the arrow around at that rate takes more twist than gravity gives, and the axle climbs again, stops, and dips once more. This nodding is called nutation.",
    ] },
    { kind: "try", title: "It does fall, a little", body: [
      "The graph follows the first moments for the same wheel, held 20 cm from its center. One curve shows how far the axle has dipped, the other how far it has swung to the side. How does the dip change when the wheel spins faster?",
    ], demo: { plot: "nutation" },
      saw: "Without spin the axle drops 60 degrees in about a third of a second. At 3 turns a second it never dips more than about 7 degrees, and at 10 turns a second not even 1 degree. The faster it spins, the smaller and quicker the nods. Rubbing soon wears them away, and the axle is left circling steadily, slightly lower than where you let go. The height it lost has paid for the circling and the rubbing." },
    { kind: "read", title: "Going deeper: how deep and how quick are the nods?", body: [
      "Two laws fix the whole motion, as long as the dip is small. Here are the letters first.",
      "The spin gives the wheel the arrow L, pointing out along the axle. Nothing twists the wheel about its own axle, so L keeps its length. Let J be the moment of inertia for swinging the wheel about the support, down or sideways. Call the dip δ, an angle in radians, and the rate of circling s, in radians a second.",
      "One law will tie the circling s to the dip δ. The other will say how the dip speeds up. Together they give the motion.",
    ] },
    { kind: "work", title: "Going deeper: two laws for the dip", body: [
      "First, nothing twists about the upright line. That part of the angular momentum was zero, so it stays zero. Second, gravity's twist τ = M g d must do two jobs at once.",
    ], lines: [
      { do: "part of L pointing down = L δ", why: "The axle has dipped by δ, so the arrow has a part L sin δ pointing down. For a small angle, sin δ is δ. At 0.1 radians, nearly 6 degrees, the sine is 0.0998." },
      { do: "the circling has J s, pointing up", why: "Moment of inertia times turning speed, as always." },
      { do: "J s = L δ", why: "Up and down must cancel, for the sum is zero." },
      { do: "s = n δ, with n = L / J", why: "Write n for L / J, to keep it short. The deeper the dip, the faster it circles." },
      { do: "twist left over = τ − L s", why: "Now the second law. Some of gravity's twist goes into turning the spin arrow sideways, and we know how much that takes: L s. Only the rest can speed up the dipping." },
      { do: "acceleration of δ = (τ − L s) / J", why: "Torque is moment of inertia times turning acceleration. So divide the rest by J." },
      { do: "acceleration of δ = τ / J − n² δ", why: "Put in s = n δ. Then L s / J is n × n δ, since L / J is n." },
    ], end: "The deeper the dip, the less is left to push it on down. Deep enough, and the push points up." },
    { kind: "work", title: "Going deeper: a block on a spring once more", body: [
      "The last line was",
      "acceleration of δ = τ / J − n² δ",
      "You know this motion. It is a block on a spring, with a steady pull added, like a weight you hang on the spring and let go. The steady pull is τ / J, and −n² δ is the pull of the spring.",
    ], lines: [
      { do: "δ₀ = τ / (n² J)", why: "Where would the axle rest? Where the right side is zero. We call this dip δ₀." },
      { do: "δ₀ = τ J / L²", why: "The same dip, with L / J put in for n: n² J is L² / J." },
      { do: "acceleration of δ = −n² (δ − δ₀)", why: "τ / J is n² δ₀, so n² can be taken out of both pieces. Now it is a plain spring, pulling back toward δ₀. The axle swings about that place." },
      { do: "δ − δ₀ follows the cosine of n t", why: "In the lesson “Newton's laws of motion” a block with a = −4 x followed the cosine of 2 t. The number in front was the square of the number in the cosine. Here n² stands in front, so we get the cosine of n t." },
      { do: "δ = δ₀ (1 − cos(n t))", why: "With no dip at the start. At t = 0 the cosine is 1, so δ is zero. And the cosine starts out level, so the axle starts at rest, as it did in your hand." },
    ], end: "The cosine runs between 1 and −1. So the dip runs between zero and 2 δ₀." },
    { kind: "read", title: "Going deeper: the path of the axle's end", body: [
      "The circling s = n δ grows and shrinks with the dip. On average the cosine is zero, so the average dip is δ₀, and the average circling is n δ₀. That is L / J times τ J / L², which makes τ / L, the steady circling from before.",
      "At the top of each nod δ is zero, and so is s. There the axle stands still for an instant. Then it dips and circles on, and comes to rest again a little farther along. So its end draws a row of arches, like a spot on the rim of a rolling wheel.",
    ] },
    { kind: "work", title: "Going deeper: the nods of our wheel", body: [
      "Put in our wheel, with L = 3.39 and τ = 3.92. How quick are the nods, and how deep?",
    ], lines: [
      { do: "M d² = 2 × 0.2² = 0.08", why: "First J. Carrying the wheel around the support, 0.2 m away, counts this." },
      { do: "½ M R² = ½ × 2 × 0.3² = 0.09", why: "And tilting it about a line across itself counts half of M R², as for any flat ring." },
      { do: "J = 0.08 + 0.09 = 0.17 kg·m²", why: "The two together, by the parallel axis rule." },
      { do: "n = 3.39 / 0.17 = 20", why: "In radians a second. A full nod is 6.28 radians, so that is about 3 nods a second." },
      { do: "δ₀ = 3.92 × 0.17 / 3.39² = 0.058 radians", why: "That is τ J / L². A radian is 57.3 degrees, so δ₀ is 3.3 degrees." },
      { do: "2 × 3.3 = 6.6 degrees", why: "The deepest dip is twice that, 6.6 degrees, as the graph shows." },
    ] },
    { kind: "work", title: "Going deeper: do the energies fit?", body: [
      "The axle comes down and gives up height. That must pay for the circling.",
    ], lines: [
      { do: "work = τ × 2 δ₀ = 2 τ² J / L²", why: "At the lowest point gravity's twist has done this work, torque times angle. We put in δ₀ = τ J / L²." },
      { do: "s = n × 2 δ₀ = 2 τ / L", why: "How fast does it circle there? Twice as fast as on average." },
      { do: "½ J s² = 2 τ² J / L²", why: "The energy of the circling: ½ J times 4 τ² / L². It is the same as the work. The dipping itself has no energy at the lowest point, since there it stops for an instant." },
      { do: "later: work τ² J / L², circling ½ τ² J / L²", why: "Once rubbing has ended the nods, the axle rests at δ₀. It has come down half as far, so gravity has done half the work. It circles half as fast, so its energy is a quarter of what it was." },
    ], end: "So the fall pays exactly for the circling. Once the nods are gone, half of what it paid is in the circling, and the other half has become heat." },
    { kind: "ask", question: "You spin the same wheel twice as fast and let go of the axle in the same way. How deep is the deepest dip now?", answer: 2, options: [
      { text: "Half as deep", why: "The steady circling is half as fast. But the nods are also twice as quick, so there is only half the time to fall. Look at where L stands in δ₀ = τ J / L²." },
      { text: "Just as deep, because gravity is the same", why: "Gravity's twist is the same, but the longer arrow uses it up at a smaller dip." },
      { text: "A quarter as deep", why: "Right. The dip goes as 1/L². That is why a really fast wheel seems to float sideways without falling at all." },
    ] },
    { kind: "read", title: "What gyroscopes are good for", body: [
      "Mount a fast wheel in rings that swing freely, one inside the other. When you turn the case, the rings swing on their bearings and the wheel is not taken along. So now you can turn the case any way you like and almost no torque reaches the wheel. Its arrow keeps its direction.",
      "In an airplane it can show which way is up inside a cloud, or keep a heading while the magnetic compass swings about. Nothing is perfect: the bearings rub a little, the arrow drifts, and it has to be set right from time to time. Many modern instruments use light going around a loop, or tiny vibrating pieces of silicon, in place of a wheel.",
    ] },
    { kind: "read", title: "Using the shove", body: [
      "You can also use the shove instead of the steadiness. A heavy spinning wheel inside a ship can be tilted on purpose. It pushes sideways as it is tilted, just as it pushed your hands on the chair, and the push can be aimed against the rolling of the waves.",
      "Follow the arrows. Let the wheel lie flat, with its arrow up, and tip the top of its axle toward the bow. The arrow gains a small piece that points to the bow. So the twist on the wheel has its arrow along the ship, and the wheel gives the ship the opposite one. A twist about the long line of the ship is just what rolling is. Tip the axle toward the stern, and the twist goes the other way.",
      "Some spacecraft turn themselves in the same way, without using fuel.",
    ] },
    { kind: "read", title: "The biggest top", body: [
      "The Earth is a spinning top. It bulges at the equator by about 21 km, and its axis leans.",
      "On a perfect ball the pull of the Sun would have no twist. It would act as if at the center. The bulge changes that. The Sun and the Moon pull a little harder on the nearer side of the bulge than on the farther side. Because the axis leans, the near side of the bulge mostly lies above or below the line to the Sun, and the stronger pull tries to draw it into that line. That makes a small torque that tries to set the axis upright.",
      "Like any top, the Earth answers sideways. Its axis slowly circles, once in about 26,000 years. The torque is small and the arrow L of the Earth is huge, and Ω is τ divided by L. That is why it takes so long. The North Star has not always marked the north, and it will not stay there.",
    ] },
    { kind: "number", question: "The Earth's axis takes 26,000 years to go around once, which is 360 degrees. How many years for 1 degree?", answer: 72.2, unit: "years", hint: "Divide 26,000 by 360.", why: "About 72 years, roughly one lifetime. Ancient astronomers noticed it by comparing old records." },
    { kind: "read", title: "The poles wander", body: [
      "The axis does something else, much smaller. The Earth does not spin exactly about its own axis of symmetry, the middle line of its bulge. So the poles wander over the ground in a rough circle several meters across, about once in 14 months. It is called the Chandler wobble.",
      "For a perfectly stiff Earth it should take about 10 months. The difference tells us that the Earth gives a little.",
      "Rubbing should have stopped this wobble long ago, so something keeps pushing it. Shifting water and air seem to be the main cause. But the details are still being worked out. After about 2015 the wobble faded almost to nothing for some years, and the reason is still being argued over. So is the question of how the liquid part of the core follows along.",
    ] },
    { kind: "work", title: "When the two arrows disagree", body: [
      "So far L pointed along the spin. That is true for a wheel on its axle, but not for everything that turns. Take the simplest crooked thing: a light stick with an equal weight at each end, fixed at a slant through its middle to an upright shaft. Turn the shaft.",
      "Catch the moment when the stick lies flat in this page, its right end high. The shaft runs straight up the page. Which way does L = r × p point? Measure r from the middle of the stick.",
    ], lines: [
      { do: "right weight: r in the page, p into the page", why: "Its place is up and to the right. It circles the shaft, so at this moment it is moving straight into the page." },
      { do: "its L lies in the page, square to the stick", why: "L = r × p is at right angles to both r and p. Square to p means that it lies in the page. Square to r means square to the stick. By the right hand it points up and to the left." },
      { do: "left weight: both arrows turned around", why: "Its place is down and to the left, and it is moving straight out of the page." },
      { do: "its L points the same way", why: "Turn one arrow around, and the cross product changes its sign. Turn both around, and it is as before.", ask: "What happens to r × p when r and p are both reversed?" },
      { do: "the whole L stands square to the stick", why: "Both weights give the same direction, so the sum has it too. It does not point along the shaft." },
    ] },
    { kind: "read", title: "What the shaft has to do", body: [
      "As the shaft turns, L is carried around with the stick. An arrow that turns is an arrow that changes. So there must be a twist all the time, though the spin is perfectly steady.",
      "You can see it without arrows too. Each weight would rather fly straight on, so it pulls outward, the one high on the right and the other low on the left. Together they try to lay the stick level, and the shaft has to hold it back.",
    ] },
    { kind: "read", title: "Three special axes", body: [
      "What about any shape at all? Every stiff body, however lopsided, has three special axes at right angles to each other, called principal axes. (Why always three? The lesson “When direction matters” has the proof.) One of them has the largest moment of inertia of all, another has the smallest. Spin it about any of the three, and L lies along the spin.",
      "For a brick they are the three lines through its middle that run the same way as its edges. For the slanted stick one of them lies along the stick, and two are square to it. The shaft was none of these.",
    ] },
    { kind: "work", title: "Any other spin", body: [
      "For any other spin, split the spin arrow into three parts along these axes, ω₁, ω₂ and ω₃. Where does L point then?",
    ], lines: [
      { do: "L = (I₁ ω₁, I₂ ω₂, I₃ ω₃)", why: "Each part of the spin, taken alone, turns the body about a special axis, and there L lies along the spin: I₁ ω₁ along the first axis, and so on. Spins add as arrows, and so do their L's. That is L = I ω, three times over." },
      { do: "I₁ = 1, I₂ = 2 and ω = (1, 1, 0)", why: "Try easy numbers. This spin points halfway between the first two axes, at 45 degrees." },
      { do: "L = (1, 2, 0)", why: "The first part is 1 × 1, the second 2 × 1. This arrow goes 2 along the second axis for each 1 along the first. That is 63 degrees, no longer 45.", ask: "Will L still point halfway between the two axes?" },
      { do: "energy = ½ I₁ ω₁² + ½ I₂ ω₂² + ½ I₃ ω₃²", why: "The energy of turning is the three added together. In our numbers it is ½ + 1 = 1.5. (Why nothing else comes in is shown right after this, under “Going deeper”.)" },
      { do: "energy = ½ L · ω", why: "That is half the dot product of the two arrows: multiply them part by part and add. L₁ ω₁ is I₁ ω₁², and so on. In our numbers, ½ × (1 × 1 + 2 × 1) = 1.5." },
    ], end: "If the three I's differ, the parts are stretched by different amounts, and L points somewhere else. If all three are alike, as for a ball, L always lies along the spin." },
    { kind: "work", title: "Going deeper: why the energy is ½ L · ω", body: [
      "The box rule shows that this holds for any body and any spin. Take one bit with momentum p.",
    ], lines: [
      { do: "½ m v² = ½ p · v", why: "The bit with momentum p has this energy, because p is m v." },
      { do: "½ p · v = ½ p · (ω × r)", why: "The velocity of every bit is v = ω × r." },
      { do: "p · (ω × r) = ω · (r × p)", why: "The box rule. Go around the box in the same order: from p, ω, r to ω, r, p." },
      { do: "½ ω · (r × p)", why: "And r × p is the bit's own share of L. The spin ω is the same for all bits. So add them all up, and the energy is ½ ω · L." },
    ], end: "And since L has the parts I₁ ω₁, I₂ ω₂ and I₃ ω₃, this is the three energies added together, and nothing else." },
    { kind: "read", title: "Feel the three axes", body: [
      "You can feel the three axes in a book held shut with a rubber band. Toss it spinning like a wheel lying flat, or like a rolling pin along its long side, and it turns cleanly.",
      "Toss it end over end about the third axis, the one with the middle moment of inertia, and it twists over in the air every time. Spinning about that axis is allowed by the law, but the smallest error grows.",
    ] },
    { kind: "read", title: "Going deeper: why the middle axis fails", body: [
      "After the toss nothing twists the book, so from the ground the arrow L stays fixed. (Its weight pulls at the center of mass and gives no twist.)",
      "Now ride on the book. For every arrow, the rate from the ground is the rate for the rider plus ω × the arrow, as we found for the carousel. From the ground L does not change at all, so: 0 = rate for the rider + ω × L. The book turns under the arrow, so to you L is carried around backward, at the rate −ω × L, which is the same as L × ω. Let us see where that takes it.",
      "Watch what we are after. If L stays near one of the book's axes, the book turns cleanly. If L wanders far away from that axis, then seen from the ground the axis has swung away from L, and the book tumbles.",
    ] },
    { kind: "work", title: "Going deeper: three rates", body: [
      "Lay your three directions along the special axes, with I₁ the smallest and I₃ the largest. How fast does each part of L change, as the rider sees it?",
    ], lines: [
      { do: "ω = (L₁/I₁, L₂/I₂, L₃/I₃)", why: "Each part of L is its I times its part of ω. So divide, to get the parts of ω." },
      { do: "rate of L₁ = L₂ ω₃ − L₃ ω₂", why: "The rate is L × ω, and this is the first line of the pattern for the parts of a cross product." },
      { do: "rate of L₁ = L₂ L₃/I₃ − L₃ L₂/I₂", why: "Put in ω₃ and ω₂." },
      { do: "rate of L₁ = −(1/I₂ − 1/I₃) L₂ L₃", why: "Take out L₂ L₃. We write a minus in front, so that the bracket itself comes out above zero." },
      { do: "rate of L₂ = (1/I₁ − 1/I₃) L₁ L₃", why: "The second line of the pattern, L₃ ω₁ − L₁ ω₃, done in the same way." },
      { do: "rate of L₃ = −(1/I₁ − 1/I₂) L₁ L₂", why: "The third line, L₁ ω₂ − L₂ ω₁." },
    ], end: "All three brackets are above zero, because a smaller I makes a larger 1/I. Only the signs matter now: minus, plus, minus." },
    { kind: "read", title: "Going deeper: a slip that stays small", body: [
      "Spin the book about axis 3, with a small slip. L₃ is large, and L₁ and L₂ are small. The rate of L₃ holds L₁ times L₂, small times small, so L₃ hardly changes. We may treat it as a fixed number.",
      "The rate of L₁ is then minus some number times L₂, and the rate of L₂ is plus some number times L₁. So L₁ builds up L₂, and L₂ takes L₁ down again.",
      "Go around once. Start with L₁ above zero. It makes L₂ grow. Now L₂ is above zero and makes L₁ shrink, through zero and below. A minus L₁ makes L₂ shrink. And when L₂ is minus, L₁ grows again. The slip only goes around in a small loop, like the place and the speed of a block on a spring.",
      "About axis 1 it is the same. There L₂ and L₃ are the small ones, with one plus and one minus.",
    ] },
    { kind: "read", title: "Going deeper: a slip that grows", body: [
      "Now axis 2. L₂ is large, and the slip is in L₁ and L₃. Both have a minus: the rate of L₁ is minus some number times L₃, and the rate of L₃ is minus some number times L₁.",
      "Say L₁ is a little above zero and L₃ a little below. Then L₁ grows, because L₃ is below zero, and minus times minus is plus. And L₃ sinks further, because L₁ is above. Each drives the other away from zero, and the larger they are, the faster they go.",
      "(If both start above zero they shrink at first. But unless they match perfectly, one of them passes through zero, and then the growing begins.)",
    ] },
    { kind: "read", title: "Going deeper: how quickly it tumbles", body: [
      "How quick is it? Take a book of 20 by 14 by 3 cm, let its axis start 1 degree away from L, and follow the three rates in small steps. After one turn about the middle axis it is usually 10 to 40 degrees away. After two turns it is mostly nearly upside down.",
      "About either of the other axes it never gets much beyond 2 degrees.",
      "Nobody can throw a book exactly enough to stop that.",
    ] },
    { kind: "ask", question: "A box has edges of 30, 20 and 5 cm. You can toss it spinning about a line along any of the three. About which line does it tumble?", answer: 1, options: [
      { text: "Along the 30 cm edge", why: "The mass is close to that line, so this has the smallest moment of inertia. A slip there only goes around in a small loop." },
      { text: "Along the 20 cm edge", why: "Right. The mass beside this line reaches out by 30 and 5 cm. That is more than for the longest edge, and less than for the shortest. The middle edge always goes with the middle moment of inertia." },
      { text: "Along the 5 cm edge", why: "That is like a wheel lying flat, with the largest moment of inertia. It turns cleanly." },
    ] },
    { kind: "try", title: "A wheel put on crooked", body: [
      "Fix a wheel on a shaft at a slant. The graph shows the angle between the shaft, which is the direction of spin, and L.",
      "Try different shapes. Each has a number: the moment of inertia about its own axis, divided by the one about a line across it. A thin disc has the number 2, a ball 1, and a long rod nearly 0.",
    ], demo: { plot: "tiltedwheel" },
      saw: "At 0 and at 90 degrees the shaft lies along a principal axis, and the arrows agree. In between they do not. For a disc they are at most about 19.5 degrees apart. For a ball every axis is alike, so they always agree. Long thin shapes are the worst." },
    { kind: "ask", question: "A wheel sits crooked on its shaft, but its center of mass is exactly on the shaft. The shaft turns at a steady rate. Do the bearings feel anything besides the weight?", answer: 2, options: [
      { text: "No, because the center of mass does not move", why: "That shows that the forces add up to zero. The torques need not. Two equal and opposite pushes at the two bearings still make a twist." },
      { text: "No, because the spin is steady and needs no torque", why: "The spin is steady, but L is at a slant and is carried around with the wheel. An arrow that turns is an arrow that changes." },
      { text: "Yes, they are shaken once in every turn", why: "Right. L goes around with the wheel, so there must be a torque that goes around too, and the bearings supply it. A garage puts small weights on a car wheel to bring L back in line with the axle." },
    ] },
  ],
  recap: [
    "Spin, torque and angular momentum are arrows along an axis, with the right hand to say which way.",
    "The cross product a × b is at right angles to both, with length a b sin θ. Torque is r × F, and its power is τ · ω = F · v.",
    "Spins add as arrows, and a point of a turning body moves at v = ω × r.",
    "Torque is the rate at which the L arrow changes, so a push on a spinning wheel sends it sideways.",
    "A leaning top circles at the rate Ω = τ/L: the faster the spin, the slower the circling. When let go it first dips a little.",
    "The Earth's axis circles once in about 26,000 years.",
    "L lies along the spin only for special axes. Otherwise a turning body shakes its bearings.",
    "What comes next: things that swing back and forth. The simplest of them, a weight on a spring, will turn up again and again after that.",
  ],
};
