import type { Lesson } from "../types";

export const LESSON: Lesson = {
  slug: "space-time", title: "Space-time", question: "Is time just another direction?", minutes: 105,
  description: "Learn space-time, the interval everyone agrees on, why some events can never affect others, and four-vectors.",
  steps: [
    { kind: "read", title: "Width and depth", body: [
      "Look at a box from the front and you see its width. Walk around it and what was depth becomes width. Neither number belongs to the box. They depend on where you stand. We never worry about this, because our brains put the two together into one solid object. If we had grown up rushing past things at nearly the speed of light, perhaps we would do the same with space and time. We never have, so we must reason it out.",
      "Relativity does the same with space and time. Two people moving differently disagree on how far apart two events are, and on how long there was between them. Each sees a different mixture of one thing: space-time.",
      "What is mixed with what? When you walk around the box, a part of its depth comes into view as width. When you fly past at high speed, a part of what others call time comes into your distances, and a part of what they call distance comes into your times.",
      "We will draw that on a map, and then look for the thing that stays the same for everybody, as the box itself does.",
    ] },
    { kind: "read", title: "A map of where and when", body: [
      "Draw a map with place along the bottom and time going up the page. To keep it flat, we use only one direction of place, as along a straight road.",
      "One dot on this map is an event: something that happens at one place and one moment, like a snap of the fingers. How far across the dot lies tells where it happened, and how far up tells when. Say you are at place 0. Then a dot 4 steps across and 5 steps up is something that happened 4 steps away from you, at time 5.",
      "Your whole life is a line on this map, because at each time you are somewhere. That line is called a world line.",
      "If you sit still, time goes on and your place stays the same, so your line goes straight up. If you walk steadily, every minute takes you the same bit across, so the line leans. If you speed up or turn back, it bends.",
    ] },
    { kind: "read", title: "How big is a step?", body: [
      "Light covers 300 million meters in one second. With one step for a meter and one step for a second, its line would go 300 million steps across for a single step up. Nobody has paper for that.",
      "To make the picture simple, we measure time in years and distance in light-years, the distance light covers in a year. Then light moves exactly 1 step across for each step up. Its line lies halfway between straight up and straight across. Nothing is faster than light, so nothing leans over farther than light.",
      "In these units the speed of light, c, is 1, because it goes 1 light-year in 1 year. Every other speed is a share of it. A ship at 0.6 covers 0.6 light-years in each year. A jet plane has about a millionth of the speed of light, so on this map its line goes practically straight up.",
      "Any matched pair would do: seconds with light-seconds, or meters with the time light needs to cross a meter, about 3 billionths of a second. The point is to measure time and distance alike, as we do with width and depth. With the width of a box in meters and its depth in inches, no simple rule for turning it would fit.",
    ] },
    { kind: "ask", question: "Kim and Leo leave home at the same moment. On the map, Kim's world line climbs steeply and Leo's leans far over to the side. Who is going faster?", answer: 1, options: [
      { text: "Kim, because the line is steeper", why: "On a graph of distance against time, steeper does mean faster. But here time goes up the page. A steep line means a lot of time and little distance." },
      { text: "Leo", why: "Right. For each year up the page, Leo gets farther across. The more a line leans, the faster the traveler, up to the slant of light and no farther." },
      { text: "The map does not tell", why: "It does. Go up the page by one year, and read how far across each of them has moved." },
    ] },
    { kind: "read", title: "First, turning a box", body: [
      "How do the numbers change when the view changes? For a box you know the answer from the lesson on vectors. If you turn your view by an angle θ, the new width is x cos θ + y sin θ, where x is the old width and y the old depth. In words: take a share of the width and add a share of the depth. (cos and sin are just two numbers between −1 and 1 that go with each angle.)",
      "The new depth is y cos θ − x sin θ, again a mixture of both, this time with a minus sign. (This is for a turn to the left. For a turn to the right, the plus and the minus change places.)",
      "Try it. Draw a line on the floor that goes 3 steps to the right and 4 steps back, so x = 3 and y = 4. Now turn to the left by about 37°, where the cosine is 0.8 and the sine is 0.6. The new width is 3 × 0.8 + 4 × 0.6 = 4.8. The new depth is 4 × 0.8 − 3 × 0.6 = 1.4.",
      "One line on the floor, and two pairs of numbers: 3 and 4 before the turn, 4.8 and 1.4 after it. For space and time there is a rule of the same kind.",
    ] },
    { kind: "read", title: "The rule for mixing", body: [
      "Now a ship passes you at speed v along the x direction, and you both set your clocks to 0 as it goes by. Later something happens, a flash perhaps. You say this event happened at place x and time t, counted from yourself. On board they say it happened at place X and time T, counted from the ship. Small letters are yours, large ones are theirs, and the event is the same. Relativity gives the rule:",
      "X = (x − v t)/√(1 − v²) and T = (t − v x)/√(1 − v²)",
      "Read it aloud. The ship's distance is your distance with some of your time mixed in. The ship's time is your time with some of your distance mixed in.",
      "This is the Lorentz transformation from two lessons ago. There it had v²/c² under the root and v x/c² in the time. It looks shorter only because c is 1 here, and dividing by 1 changes nothing.",
    ] },
    { kind: "read", title: "What each piece is for", body: [
      "Three pieces make up this rule, and you have met every one of them.",
      "x − v t is there because the ship has moved. After a time t it is at v t. So the gap from the ship to the event is x − v t, by your rulers.",
      "t − v x is there because of the clocks. The crew set a row of clocks along their ship, and for them all of these agree. For you they do not. The farther forward a clock is, the more it is behind. You saw it with the two doors of the train: a clock that sits L farther forward, by the crew's rulers, is behind by v L.",
      "The division by √(1 − v²) is the same stretch we met with the light clock. At v = 0.6 the root is 0.8, and dividing by 0.8 is the same as multiplying by 1.25. The distance gets larger because for you the crew's rulers are short, so more of them fit in. The time gets larger because for the crew it is your clock that runs slow: when it shows 5 years, they have counted 5/0.8 = 6.25.",
      "Put in v = 0 to see that the rule is sensible. The root is 1, the pieces v t and v x vanish, and X = x and T = t. Whoever does not move compared with you gets your numbers.",
    ] },
    { kind: "work", title: "Going deeper: whose clock runs slow?", body: [
      "Here you may feel a bump. For you it is the ship's clock that runs slow. So should the crew's time not come out smaller than yours, and not larger? Let us ask the rule about both clocks, 5 years after the ship has passed you at 0.6.",
    ], lines: [
      { do: "Your clock: x = 0, t = 5", why: "The event is: your clock shows 5. It happens at your own place, so x is 0." },
      { do: "T = (5 − 0.6 × 0)/0.8 = 6.25", why: "For the crew 6.25 years have passed, and your clock shows only 5. So for them your clock runs slow, by 6.25/5 = 1.25." },
      { do: "The ship's clock: x = 0.6 × 5 = 3, t = 5", why: "The other event is: what the clock on board shows at your time 5. By then the ship has gone 3 light-years, so this event is not at your place.", ask: "Where is the ship's clock at your time 5?" },
      { do: "T = (5 − 0.6 × 3)/0.8 = 3.2/0.8 = 4", why: "The ship's clock shows only 4 when yours shows 5. So for you their clock runs slow, and again by 5/4 = 1.25." },
      { do: "(t − v² t)/√(1 − v²) = t √(1 − v²)", why: "The same for any speed. With x = v t the top is t × (1 − v²). That is t times the root times the root, and one root cancels. So the clock on board shows your time multiplied by the root, as the light clock did." },
    ], end: "One rule says both. Each of you finds that the other's clock is the slow one. This is no quarrel, because the two answers are about two different events." },
    { kind: "work", title: "Work one through", body: [
      "A ship passes you at 0.6 of light speed. By your reckoning a lamp flashes 5 years later, at a place 4 light-years ahead. So t = 5 and x = 4. Where and when does it flash for the crew?",
    ], lines: [
      { do: "√(1 − 0.6²) = √0.64 = 0.8", why: "First the stretch, since both answers need it. 0.6 × 0.6 is 0.36, and 1 − 0.36 is 0.64. Its square root is 0.8, because 0.8 × 0.8 is 0.64." },
      { do: "v t = 0.6 × 5 = 3", why: "Then the place. In 5 years, at 0.6 light-years a year, the ship has covered 3 of the 4 light-years." },
      { do: "x − v t = 4 − 3 = 1", why: "So by your rulers the flash is 1 light-year ahead of the ship." },
      { do: "X = 1/0.8 = 1.25 light-years", why: "For you the crew's rulers are short. What they call a light-year is only 0.8 of one for you. So more of them fit into the gap, and to find how many we divide by 0.8.", ask: "Will the crew find more than 1 light-year, or less?" },
      { do: "v x = 0.6 × 4 = 2.4", why: "Then the time. This is the bit of your distance to mix in. It may be taken off the years, because here a light-year of distance counts like a year of time. That is what the matched units are for." },
      { do: "T = (5 − 2.4)/0.8 = 2.6/0.8 = 3.25 years", why: "Take it off your 5 years, and divide by the same root as before." },
      { do: "4 − 0.6 × 1.25 = 3.25", why: "The clock that shows 4 is in the ship, and the flash is 1.25 light-years farther forward. The crew's clock over there is behind, by 0.6 × 1.25 = 0.75. That leaves 3.25 again.", ask: "The ship's slow clock shows 5 × 0.8 = 4 years when yours shows 5. Why do the crew not say 4, then?" },
    ], end: "One flash, and two sets of numbers: 5 and 4 for you, 3.25 and 1.25 for them. Keep them. Something is hidden in both." },
    { kind: "read", title: "Which events are “now” on board?", body: [
      "On your map, everything that happens at the same moment for you lies on a flat line, because it is equally far up. The crew of a ship have a “now” as well. Which dots on your map happen for them at the moment when their ship passes you?",
      "At that moment the clocks on board show 0. So we look for all events with T = 0. The rule says T = (t − v x)/√(1 − v²), and a fraction is zero only when its top is zero. So t − v x must be 0, and that is the line",
      "t = v x",
      "Say the ship flies at half of light speed, v = 0.5. At place 1 their “now” is at t = 0.5 on your map, and at place 2 it is at t = 1. The farther ahead a place is, the later is the moment that the crew call “now”. So their line is not flat. It climbs to the right.",
    ] },
    { kind: "try", title: "Draw a traveler on the map", body: [
      "You sit at place 0. A traveler leaves you at time 0. Raise the speed and watch two lines: the traveler's path, and the line of all events that the traveler calls “now” at the moment of leaving. The curve marks where a clock that left you at time 0 reads 1 year, whatever its speed.",
      "For example, a clock at 0.6 runs slow by 1.25 times. So it reads 1 year when yours reads 1.25, and by then it is 0.6 × 1.25 = 0.75 light-years away.",
    ], demo: { plot: "spacetime" },
      saw: "The path leans toward the light line, and the traveler's “now” line tips up toward it from the other side. They close like scissors and never reach light. The rule says the same. The path is x = v t. “Now” on board means T = 0, and that gives t = v x. Swap place and time, and one line turns into the other. That is how a change of speed differs from turning a box, where both lines turn the same way and keep their right angle. Where the path meets the curve, the traveler's own clock reads 1 year, and it is always later than 1 year on your clock." },
    { kind: "number", question: "Two stars 3 light-years apart flare at the same moment by your clocks. A ship flies from the first toward the second at 0.6 of light speed, where √(1 − v²) = 0.8. How many years apart are the flares by the ship's clocks?", answer: 2.25, unit: "years", hint: "Use T = (t − v x)/√(1 − v²) for each flare. Both have t = 0. One has x = 0 and the other x = 3. Ignore the sign.", why: "The first flare has T = 0. The second has T = (0 − 0.6 × 3)/0.8 = −2.25. The minus sign says the star ahead flared first, 2.25 years earlier. Same moment for you, over two years apart for the ship." },
    { kind: "read", title: "What everyone agrees on", body: [
      "For the box, everyone agrees on the true length of a diagonal, whatever their view. Test it on our line on the floor. Before the turn, 3² + 4² = 9 + 16 = 25. After it, 4.8² + 1.4² = 23.04 + 1.96 = 25. That is Pythagoras: the line is √25 = 5 long, from every side.",
      "Space-time has something like it, called the interval. How must we put time and distance together, so that you and the crew get the same number? Take two events: the ship passes you, and the lamp flashes. Between them there are 5 years and 4 light-years for you, and 3.25 years and 1.25 light-years for the crew.",
      "Add the squares, as for the box, and you get 25 + 16 = 41, but the crew get 10.5625 + 1.5625 = 12.125. That is not it.",
      "Now subtract. Take the time between two events squared, and subtract the distance squared: t² − x². For you the interval is 5² − 4² = 9. Does the ship get the same answer? For the crew it is 3.25² − 1.25² = 10.5625 − 1.5625, which is 9 again.",
      "You disagree about the time, and you disagree about the distance. On this number you agree.",
    ] },
    { kind: "work", title: "The 9 was no accident", body: [
      "One lamp and one ship might be luck. So let us do it with letters, for any event and any speed. What is T² − X²? We know both from the rule for mixing:",
      "X = (x − v t)/√(1 − v²) and T = (t − v x)/√(1 − v²)",
    ], lines: [
      { do: "T² = (t − v x)²/(1 − v²)", why: "Square the top and square the bottom. The square of a root is what stands under the root." },
      { do: "T² − X² = ((t − v x)² − (x − v t)²)/(1 − v²)", why: "X² has the same bottom, so both tops can stand over one line. Now we multiply out the top." },
      { do: "(t − v x)² = t² − 2 v t x + v² x²", why: "Multiply the bracket by itself: t times t, then t times v x with a minus sign, which comes twice, and last v x times v x." },
      { do: "(x − v t)² = x² − 2 v t x + v² t²", why: "The same with x and t exchanged. The piece in the middle does not care about that. It is the same in both." },
      { do: "Top: t² + v² x² − x² − v² t²", why: "Subtract the second line from the first. The two middle terms, −2 v t x and +2 v t x, cancel.", ask: "Subtract the last line from the one before it. Which piece disappears?" },
      { do: "Top: (t² − x²) × (1 − v²)", why: "Collect what belongs together. t² − v² t² is t² × (1 − v²). And v² x² − x² is −x² × (1 − v²). Both have the same bracket, so take it out." },
      { do: "T² − X² = t² − x²", why: "Below the line is 1 − v² as well. It cancels." },
    ], end: "The speed of the ship has dropped out completely. So at every speed the crew find the same interval as you. It works between any two events, too, when t is the time between them and x the distance between them. For the rule only multiplies by fixed numbers and subtracts, so the differences mix just as the places and times do." },
    { kind: "work", title: "Going deeper: between any two events", body: [
      "One of our two events was the passing of the ship, where all clocks were set to 0. Let us test the interval on two events of which neither is.",
      "Take the flash of the lamp, at x = 4 and t = 5, and a second flash at x = 5 and t = 10. The ship flies at 0.6, as before.",
    ], lines: [
      { do: "X = (5 − 0.6 × 10)/0.8 = −1.25 and T = (10 − 0.6 × 5)/0.8 = 8.75", why: "The second flash for the crew. By then the ship has gone 6 light-years, so this flash is behind it. That is the minus sign." },
      { do: "For you: 10 − 5 = 5 years and 5 − 4 = 1 light-year", why: "So much lies between the two flashes, by your clocks and rulers." },
      { do: "For the crew: 8.75 − 3.25 = 5.5 and −1.25 − 1.25 = −2.5", why: "The first flash had T = 3.25 and X = 1.25 for them. Subtract, and you have what lies between the two." },
      { do: "5² − 1² = 24 and 5.5² − 2.5² = 30.25 − 6.25 = 24", why: "They agree here too.", ask: "Now the two intervals. What do you expect?" },
      { do: "(1 − 0.6 × 5)/0.8 = −2.5 and (5 − 0.6 × 1)/0.8 = 5.5", why: "And this is why. Put the differences 1 and 5 straight into the rule, and out come the differences for the crew. It does not matter whether you subtract first or mix first." },
    ], end: "So everything we find for places and times counted from the passing of the ship also holds between any two events." },
    { kind: "read", title: "What the minus sign means", body: [
      "In everyday units, with all three directions of space, the interval is c² t² − x² − y² − z², where c is the speed of light.",
      "The c is there because nobody can subtract square meters from square seconds. But c t is a distance: how far light gets in the time t. Now every piece is in square meters. And y and z are the other two directions of space. They are subtracted just as x is, and for a ship that flies along x they do not change at all.",
      "That minus sign makes all the difference. It is why time is not just a fourth direction like the other three. Turn yourself a quarter of the way around, and all of the depth has become width. Can a change of speed turn all of the time into distance? No. The lines on the map close like scissors toward the line of light, and they never get past it. Nobody can turn around and look along time as they look along a street.",
    ] },
    { kind: "read", title: "What the number tells you", body: [
      "Everybody finds 9 between the passing of the ship and the flash of the lamp. Is it the 9 of anything?",
      "Send someone from you to the lamp, at a steady speed, so that they arrive just as it flashes. They need 5 years for 4 light-years, so they fly at 0.8. Now ask this traveler about the two events. Both happened right here in the cabin, so the distance between them is 0. The interval is then nothing but the traveler's own time, squared. It must be 9 for them too, so their clock shows √9 = 3 years.",
      "The slow clock says the same. At 0.8 the root √(1 − 0.8²) is 0.6, and 5 × 0.6 = 3.",
      "So the square root of the interval is a time that you can read off: the time on a clock that goes steadily from the one event to the other.",
    ] },
    { kind: "number", question: "A ship travels steadily for 3 light-years in 5 years by our clocks. The square root of the interval, √(5² − 3²), is the time on board. How many years is that?", answer: 4, unit: "years", hint: "25 − 9 = 16. Now take the square root.", why: "√16 = 4 years. On board the ship the whole trip happens in one place, so x is 0 and the interval is simply the ship's own time squared. Every observer, however they move, gets the same 16, and so the same 4 years." },
    { kind: "work", title: "The straight path takes longest", body: [
      "Now the twins from the last lesson look simple. The brother stays at home for 10 years. His sister goes 4 light-years out in 5 years and comes back in 5 more. How much older is each of them when they meet again?",
    ], lines: [
      { do: "Brother: 10 up, 0 across", why: "His place does not change, so his line on the map goes straight up." },
      { do: "√(10² − 0²) = 10 years", why: "The root of the interval between saying goodbye and meeting again. That is what his clock shows." },
      { do: "Sister: 5 up and 4 across, then 5 up and 4 back", why: "Her line has a bend in it. The root of the interval is the time on a clock that goes steadily. She does so on each half, but not on the whole trip. So we take one half at a time." },
      { do: "Out: √(5² − 4²) = √9 = 3 years. Back: 3 years", why: "The same numbers as for the lamp. On the way back she goes 4 the other way, so the distance is −4. Squared, it is 16 all the same.", ask: "The way home has the opposite direction. Does that give her time back?" },
      { do: "3 + 3 = 6 years", why: "So she ages 6, and he ages 10. It is the answer of the last lesson, and we needed no slow heartbeat and no flashes. We only measured two lines on a map." },
    ], end: "On paper a path with a bend is longer than the straight one: her two lines would be √(5² + 4²) = 6.4 long each, 12.8 together, against his 10. On this map it is the other way around, because of the minus sign." },
    { kind: "read", title: "Why every detour costs", body: [
      "Is a bend always shorter in time, or only for these numbers? Take any two meetings, and draw the map of a person who goes steadily from the first to the second. On that person's own map the line goes straight up. Nothing is ever subtracted, and all of the time counts.",
      "Anybody else who is at both meetings has to leave this line and come back to it. On the map they climb just as far in the end, from the first meeting to the second. Cut their way into short bits. While they climb a bit t, they also go some distance x to the side, and so their clock gains only √(t² − x²), which is less than t. No bit can ever gain more than t. So the sum is always smaller.",
      "Between two meetings, leaving gravity aside, the clock that never changes its motion always shows the most time. Every detour costs.",
      "Her clock was not damaged by turning around. She took another road through space-time, and that road has less time along it.",
    ] },
    { kind: "read", title: "The time that belongs to a clock", body: [
      "What if the road curves smoothly, and is nowhere straight? Cut it into many short straight bits and add up √(t² − x²) for each. Here t is how far up one bit goes, and x is how far across. This total is what a good clock measures, and it is called proper time. “Proper” here means “own”: the time that belongs to this clock.",
      "The muons in the ring at CERN are such a case. Their direction changed all the time, but in every short bit they went at 0.9994 of light speed. So x was 0.9994 t, and the bit counted for only √(1 − 0.9994²) t, about 1/29 of the time in the laboratory. Every bit has this same share, so the whole trip has it too. And 29 times is just how much longer they were seen to last.",
    ] },
    { kind: "ask", question: "An astronaut and mission control disagree about the time and distance of a trip. Is one of them wrong?", answer: 2, options: [
      { text: "Yes, the astronaut", why: "The astronaut's measurements are as good as anyone's." },
      { text: "Yes, mission control", why: "Theirs are fine too." },
      { text: "No, and they agree on the interval", why: "Right. Like two people seeing one box from different sides." },
    ] },
    { kind: "read", title: "Three kinds of separation", body: [
      "An ordinary length squared is never negative. But t² − x² can be positive, negative or zero, and each case means something real. Let us take them one at a time.",
      "Positive: there is more time than distance, so something slower than light could be at both events. Take 13 years and 5 light-years. The speed it takes is distance divided by time, 5/13, and that is less than 1. It is so whenever x is smaller than t.",
      "The square root of the interval is what that traveler's own clock shows between them. Here it is √(169 − 25) = √144 = 12 years. We call this time-like. For the traveler nothing but time lies between the two events.",
    ] },
    { kind: "work", title: "More distance than time", body: [
      "Negative: there is more distance than time, and not even light could make the trip. Then what does the interval tell us? Take two events that are 4 years and 5 light-years apart. The interval is 4² − 5² = 16 − 25 = −9.",
      "Nobody can be at both events. But some ship flies at just the speed that makes the two events happen at the same moment. Let us find it. The first event is at place 0 and time 0 for everybody, and the second is at x = 5 and t = 4 for you.",
    ], lines: [
      { do: "4 = v × 5", why: "For the crew the second event must lie on their “now”, the line t = v x." },
      { do: "v = 4/5 = 0.8", why: "This is less than 1 because there is less time than distance. So such a ship can really exist. With more time than distance it would have to beat light.", ask: "How fast must the ship be? And is that allowed?" },
      { do: "X = (5 − 0.8 × 4)/0.6 = 1.8/0.6 = 3", why: "The rule for the place, with the root √(1 − 0.8²) = 0.6. On board the two events are 3 light-years apart, at one and the same moment." },
      { do: "√(x² − t²) = √(25 − 16) = 3", why: "The same 3, without looking for a ship. On board the time between them is 0, so the interval is 0² − X². It must be the same as t² − x². So X² is x² − t²." },
    ], end: "So √(x² − t²) is the distance between the two events, as that ship measures it. We call this space-like. For that ship nothing but space lies between them." },
    { kind: "read", title: "The odd one: zero", body: [
      "Zero: the two events are joined by a flash of light, so we call this light-like. Light sent off now is 3 light-years away in 3 years, and 3² − 3² = 0.",
      "It is the odd one. The events may be far apart in space and in time, yet the interval between them is nothing at all.",
      "Now use that everyone agrees on the interval. If it is zero for you, it is zero for the crew: T² − X² = 0. So X is just as large as T, and everyone finds that the flash goes 1 step across for each step up. The fact that started relativity, one speed of light for all, is packed into the minus sign.",
    ] },
    { kind: "read", title: "Past, future and neither", body: [
      "Nothing can carry a signal faster than light. That sorts all events into groups, as seen from you, here and now.",
      "What can affect you now? Only events that light had time to come from. Something 3 light-years away counts if it happened 3 years ago or earlier. All these events together are your past.",
      "What can you affect? Only events that light from you can reach. Something 3 light-years away counts if it will happen in 3 years or later. That is your future.",
      "In between lies a third region: events so far off that light from them has not reached you yet, and light from you would come too late to touch them. At this moment they have nothing to do with you. The Sun is 150 million kilometers away. At 300,000 kilometers a second its light needs 500 seconds to get here, about 8 minutes. If the Sun vanished this moment, you would go on enjoying the sunshine for 8 more minutes, and nobody could warn you.",
    ] },
    { kind: "read", title: "Two cones", body: [
      "What do your past and your future look like on the map? Throw a stone into a still pond, and a ring spreads out from it. Take a photo every second, and stack the photos, each one a little above the last. The rings grow steadily from the bottom of the pile to the top. Together they make a cone that stands on its tip.",
      "This pile is a map with two directions of space, the two along the water, and with time going up. If a lamp flashes where you are now, its light does the same as the ring. So you, at this moment, are the tip of the cone. The light that reaches you now came in from all around, like a ring that shrinks onto you. In the pile that is a second cone, below you and upside down.",
      "So draw the paths of light through you in space and time and they make a cone opening upward and a cone opening downward, called the light cones. Your future is inside the upper one, and your past inside the lower one. There the separation from you is time-like. On the cones it is light-like, and outside of them it is space-like. (With all three directions of space the rings become balls of light. Nobody can draw that pile, but the rule is the same.)",
    ] },
    { kind: "ask", question: "A star 10 light-years away explodes, by our reckoning, right now. When could it first affect us?", answer: 1, options: [
      { text: "Immediately, through gravity", why: "Changes in gravity travel at the speed of light too." },
      { text: "In 10 years", why: "Right. No influence of any kind gets here sooner." },
      { text: "Never", why: "The light is on its way. It just needs time." },
    ] },
    { kind: "read", title: "What is happening on Mars now?", body: [
      "Is the robot on Mars driving or standing still at this moment? The engineers on Earth cannot say. Its radio signal travels at the speed of light. Mars is between about 55 and 400 million kilometers away, so the signal needs between 3 and 22 minutes, depending on where Mars is. All the engineers ever get is news from the past.",
      "What lies outside your light cones cannot be known to you yet, by any method. Never mind the future: a fortune teller who could truly say what the robot is doing at this moment would already have outrun light.",
      "The word “now” is not even fixed out there. Someone rushing past you would pick a different moment on Mars to go with this one. How different? Say Mars is 20 light-minutes away, and they fly toward it at 0.6. Their “now” is the tilted line t = v x. At Mars it is 0.6 × 20 = 12 minutes higher up than yours. So what they call “now” on Mars is for you still 12 minutes in the future.",
    ] },
    { kind: "work", title: "Cause comes before effect", body: [
      "Does this muddle cause and effect? If people pick different moments for “now”, could somebody find that the window broke before the stone was thrown?",
      "No. If one event could have caused another, a signal no faster than light could join them, and then the rule gives the same order for everybody. To see why, put the cause at place 0 and time 0, and the effect at x and t.",
    ], lines: [
      { do: "T = (t − v x)/√(1 − v²)", why: "The time of the effect for a ship that passes at speed v. The cause is at time 0 for everybody. So the question is: can T be negative?" },
      { do: "x is no more than t", why: "If light had time to get across, there are at least as many years as light-years between the two." },
      { do: "v x is less than t", why: "The ship's v is less than 1, so v x is less than x, and x was no more than t. (If x is zero or negative, nothing is taken off t at all.)", ask: "The ship is slower than light. What does that say about v x?" },
      { do: "T stays positive", why: "The top is t minus something smaller than t, and the root below is positive too. So the effect comes later for everybody." },
      { do: "x = 5, t = 4, v = 0.9: T = (4 − 4.5)/0.436 = −1.15", why: "Now two events that cannot reach each other: light would need 5 years, and there are only 4. The top is negative, so for this ship the second event comes first." },
    ], end: "Only events that cannot reach each other can swap their order. So nobody ever finds that a window broke before the stone was thrown. This is also why a signal faster than light would be such trouble. For some observers it would arrive before it was sent, and then you could arrange to get an answer before you had asked." },
    { kind: "work", title: "Going deeper: an answer before the question", body: [
      "An answer before you had asked: that sounds like a trick, so let us do it.",
      "Imagine a telephone that needs no time at all, by the clocks of whoever is calling. If there is such a thing, it must work for everyone who moves steadily, because the laws are the same for all of them. You have one, and so has a friend. The friend is 4 light-years ahead of you, in a ship that flies on, away from you, at 0.6.",
    ], lines: [
      { do: "You ask at place 0 and time 0", why: "This is where the question starts." },
      { do: "Your friend hears it at place 4 and time 0", why: "No time has passed, by your clocks. So on your map the question runs along a flat line." },
      { do: "Your friend's “now” drops by 0.6 for each step toward you", why: "Your friend answers at once. The answer needs no time by the ship's clocks, so on your map it runs along the ship's line “now”. That line is tilted. It climbs by v for each step ahead, so on the way back to you it goes down.", ask: "Along which line on your map does the answer run?" },
      { do: "4 × 0.6 = 2.4 years down", why: "It is 4 steps back to you." },
      { do: "The answer reaches you at time −2.4", why: "That is 2.4 years before you asked." },
    ], end: "You could hear the answer, and then decide never to ask. That makes no sense. It need not be a telephone without any delay, either. Every signal faster than light leads to the same nonsense, if the ship is fast enough. That is a strong reason to think that no such signal exists, and nobody has ever found one." },
    { kind: "ask", question: "Event B happens 3 years after event A, but 5 light-years away. What is true?", answer: 0, options: [
      { text: "A cannot have caused B, and some observers say B came first", why: "Right. t² − x² = 9 − 25 is negative. A ship at more than 0.6 of light speed, going from A's place toward B's, puts B first. No harm is done, since neither can affect the other." },
      { text: "A came first, so A may have caused B", why: "Coming first is not enough. The news would have to cover 5 light-years in 3 years, faster than light." },
      { text: "A cannot have caused B, but everyone agrees A came first", why: "Everyone agrees on the order only when light had time to get from one to the other. Here it did not." },
    ] },
    { kind: "read", title: "Why energy and momentum pair up", body: [
      "Place and time are not the only things that mix. Another pair does it by the very same rule, and you know both of them well. A small trick finds them.",
      "Take the two numbers x and t, of which we know how they mix. Double them both, and the crew's X and T are doubled too. In the same way you may multiply or divide both by any number, as long as you and the crew use the same one. What comes out still mixes by the same rule.",
      "So follow a small object with mass m on a short trip: x across in time t. Which numbers do you and the crew agree on? The mass m, because we always mean the mass at rest. And the time that the object's own clock shows for the trip, because that is the root of the interval. We will divide by this time and multiply by m.",
      "Why not divide by t, as we do for an ordinary speed? Because people disagree about t as well, and then the result mixes in an untidy way. You have seen it: that is the rule for adding speeds, (w + v)/(1 + w v), with its extra piece below the line.",
    ] },
    { kind: "work", title: "Divide by the object's own time", body: [
      "The object goes at the speed v, so its trip is x = v t. We divide t and x by the time on its own clock, the proper time, then multiply by m and see what we get.",
    ], lines: [
      { do: "Own time = √(t² − x²)", why: "The object's clock is there at the start and at the end of the trip. So it shows the root of the interval." },
      { do: "√(t² − v² t²) = t √(1 − v²)", why: "Put v t in the place of x. Then t² is in both pieces. Take it out of the root, where it becomes t." },
      { do: "m t/(t √(1 − v²)) = m/√(1 − v²)", why: "This is the time part, multiplied by m and divided by the own time. The t cancels.", ask: "Now divide m t by this own time. What is left?" },
      { do: "m v t/(t √(1 − v²)) = m v/√(1 − v²)", why: "This is the distance part, treated in just the same way." },
      { do: "E = m/√(1 − v²) and p = m v/√(1 − v²)", why: "But those are old friends. In the last lesson the energy was m c²/√(1 − v²/c²) and the momentum was m v/√(1 − v²/c²). With c = 1 they are what we have just found." },
      { do: "m = 4, v = 0.6: E = 4/0.8 = 5 and p = 0.6 × 5 = 3", why: "One example with numbers. We will need this object again. Notice that p is v times E. The two formulas differ only by the v on top." },
    ], end: "So the energy is the time part of something, and the momentum is its distance part." },
    { kind: "read", title: "Energy and momentum mix", body: [
      "Now a ship passes, and its crew measure the same object. From here on v is the speed of the passing ship again, not of the object.",
      "E is made from t, and p is made from x, by one and the same dividing and multiplying. So E and p must mix exactly as t and x do. Put E in the place of t and p in the place of x:",
      "new p = (p − v E)/√(1 − v²) and new E = (E − v p)/√(1 − v²)",
      "“New” means: for the crew. Their momentum is yours with some of your energy mixed in. Their energy is yours with some of your momentum mixed in.",
    ] },
    { kind: "work", title: "Fly beside the object", body: [
      "Test it on the object with mass 4, energy 5 and momentum 3. It flies at 0.6. Let the ship fly at 0.6 as well, right beside it. The root is 0.8.",
    ], lines: [
      { do: "new p = (3 − 0.6 × 5)/0.8 = 0", why: "For the crew the object stands still beside them. A thing at rest has no momentum, and the rule knows it.", ask: "What should the crew find for the momentum of a thing that flies along beside them?" },
      { do: "new E = (5 − 0.6 × 3)/0.8 = 3.2/0.8 = 4", why: "A thing at rest still has the energy m c², and with c = 1 that is m. The mass is 4. It fits again." },
    ], end: "The energy of rest, which was such a surprise in the last lesson, comes out by itself." },
    { kind: "read", title: "Four numbers that belong together", body: [
      "Momentum has three parts, one for each direction. The rule mixes E only with the part along the flight of the ship. The other two parts of the momentum, sideways to the motion, do not change, just as widths do not. (They are m y and m z divided by the object's own time, and nobody disagrees about any of these.)",
      "Four numbers that mix this way, one for time and three for the directions of space, are called a four-vector. Time and the three places x, y and z are one. Energy and the three parts of momentum are another.",
      "There is a short way to write one. Physicists write p with a small Greek letter, p_μ (say “p mu”). The μ is a label that stands in turn for t, x, y and z. So p_t is the energy, and p_x, p_y and p_z are the three parts of the momentum. One symbol, four numbers.",
    ] },
    { kind: "work", title: "Mass is what they agree on", body: [
      "Every four-vector has its own “interval”, found the same way: time part squared minus space part squared. Everyone must agree on it, because we showed that for the rule of mixing, and the rule is the same. So what is it for energy and momentum? Here v is the speed of the object again.",
    ], lines: [
      { do: "E² = m²/(1 − v²)", why: "Square E = m/√(1 − v²), top and bottom." },
      { do: "p² = m² v²/(1 − v²)", why: "Square p = m v/√(1 − v²) in the same way. (If the object flies at a slant, p² is the squares of its three parts added up, by Pythagoras.)" },
      { do: "E² − p² = m² (1 − v²)/(1 − v²)", why: "Both have the same bottom. On top stands m² − m² v², and m² can be taken out." },
      { do: "E² − p² = m²", why: "The bracket cancels, and the speed is gone.", ask: "What is left when the bracket cancels?" },
      { do: "5² − 3² = 16 and 4² − 0² = 16", why: "Our object, first for you and then for the crew beside it. Both find 16, and √16 is its mass, 4." },
      { do: "E² = (p c)² + (m c²)²", why: "Take p² to the other side, and you have the line from the last lesson. There it stood in everyday units, with a c wherever a piece needs one to be an energy." },
    ], end: "What everyone agrees on is the mass. The energy and the momentum of an object depend on who looks. Its mass is the same for all." },
    { kind: "read", title: "A dot product for space-time", body: [
      "Behind this stands a general rule. Take any two four-vectors, multiply their time parts, and subtract the products of their matching space parts. For two of them called a and b that is a_t b_t − a_x b_x − a_y b_y − a_z b_z. (As with p, the small letter says which part is meant: a_t is the time part of a.)",
      "The answer is the same for every observer. It is the dot product of arrows once more, with the minus sign of space-time.",
      "The “interval” is the special case in which a and b are the same four-vector. So E² − p² is p multiplied in this way by itself.",
    ] },
    { kind: "work", title: "Going deeper: two four-vectors at once", body: [
      "Why is a_t b_t − a_x b_x − a_y b_y − a_z b_z the same for everyone? The idea is the one that worked for the dot product of arrows. To keep the lines short, we leave out y and z. They go just like x.",
    ], lines: [
      { do: "a + b is a four-vector too", why: "Mixing only multiplies by fixed numbers and adds. So you may first add a and b and then mix, or first mix and then add. The result is the same." },
      { do: "(a_t + b_t)² − (a_x + b_x)²", why: "This is the interval of the sum. So everyone agrees on it." },
      { do: "Multiplied out: (a_t² − a_x²) + (b_t² − b_x²) + 2 (a_t b_t − a_x b_x)", why: "Each square gives three pieces, as (a + b)² is a² + b² + 2 a b. Sort them: what belongs to a alone, what belongs to b alone, and what belongs to both." },
      { do: "Everyone agrees on a_t b_t − a_x b_x", why: "They agree on the whole. They agree on the first two brackets, which are the intervals of a and of b. So they must agree on what is left." },
      { do: "5 × 5 − 4 × 3 = 13", why: "Try it. Let a be the flash of our lamp, with t = 5 and x = 4. Let b be the ship at your time 5, with t = 5 and x = 3." },
      { do: "3.25 × 4 − 1.25 × 0 = 13", why: "For the crew, a is 3.25 and 1.25. And b is their own clock, which shows 5 × 0.8 = 4 and never left its place. Other numbers, and the same answer." },
    ], end: "With two arrows it was the lengths that everyone agreed on, and so the dot product. Here it is the intervals." },
    { kind: "read", title: "One unit for all three", body: [
      "With c = 1, a thing at rest has E = m. So mass, energy and momentum can share one unit. Physicists use the energy an electron gains from a million volts, called 1 MeV. An electron has a mass of 0.511 MeV and a proton 938 MeV. That means: the electron's m c² is as much energy as it would gain from 0.511 million volts.",
      "To get back to everyday units, put in a c wherever the units need one. Look at E = m. On the left are joules, on the right kilograms, and that cannot be right. A joule is a kilogram times a speed squared. So the c must come in squared: E = m c². In 1 − v² the 1 has no unit, so v² must lose its own, and it becomes v²/c².",
    ] },
    { kind: "number", question: "A particle has energy 13 and momentum 5, in the same units, with c = 1. What is its mass?", answer: 12, unit: "in those units", hint: "m² = E² − p² = 169 − 25.", why: "√144 = 12. Now fly along with the particle. Its speed is p/E = 5/13, and √(1 − v²) is then 12/13. The mixing rule gives new p = 0, because 5 − 5/13 × 13 is 0, and new E = 12, because 13 − 5/13 × 5 is 144/13, and that divided by 12/13 is 12. A different mixture, and the same mass." },
    { kind: "read", title: "Light, which has no mass", body: [
      "Light comes in packets called photons. The energy of one is E = h f, where f is the frequency of the light, the number of waves that arrive each second, and h is a tiny fixed number, Planck's constant.",
      "In the last lesson light had E = p c. So with c = 1 its momentum is equal to its energy, and E² − p² = 0. A photon has no mass.",
      "And there is no one for whom it is standing still. For such a person its momentum would be zero. But the energy is equal to the momentum, so that would be zero as well. There would be no photon left.",
    ] },
    { kind: "work", title: "Run to meet a photon", body: [
      "What happens if you run to meet a photon? It has the energy E for the lamp that sent it. You fly toward it at speed v. We use the rule for mixing, with you as the passing ship.",
    ], lines: [
      { do: "p = −E", why: "Count your own direction as plus. The photon's momentum points toward you, against your direction, so it is negative. Its size is E.", ask: "The photon comes toward you. Is its momentum plus or minus?" },
      { do: "new E = (E + v E)/√(1 − v²)", why: "Put −E in the place of p in E − v p. Minus times minus is plus." },
      { do: "new E = E (1 + v)/√(1 − v²)", why: "Both pieces on top have an E, so take it out. What is left is the factor by which the energy grows." },
      { do: "new p = (−E − v E)/√(1 − v²)", why: "The rule for p. It is the new E with a minus sign. So the momentum is still just as large as the energy. And since momentum is energy times speed, as you saw in the last lesson, the speed is still 1." },
      { do: "v = 0.8: 1.8/0.6 = 3", why: "Put in a number. The root √(1 − 0.8²) is 0.6. For you this photon has three times the energy." },
    ], end: "More energy means higher frequency, because E = h f and h never changes. You see the light turned toward blue." },
    { kind: "read", title: "The same 3 as before", body: [
      "At 0.8 of light speed the photon had 3 times the energy for you. You have seen that 3 before: in the last lesson, the flashes of the twin on her way home at 0.8 came three times as often. There we counted arrivals. A slow clock sent a flash every 5/3 years, each one had 4/3 light-years less to go, and 5/3 − 4/3 = 1/3. Here we mixed energy with momentum. Two very different ideas give exactly the same number.",
      "They have to. A wave of light is a row of crests, and each crest is like one of her flashes. If the crests arrive three times as often, the frequency is three times as high, and so is the energy h f. It works for every speed, not only for 0.8.",
    ] },
    { kind: "work", title: "Going deeper: counting and mixing at every speed", body: [
      "Let us count the flashes once more, now with letters. Do we get the factor (1 + v)/√(1 − v²) that came from mixing?",
    ], lines: [
      { do: "One flash every 1/√(1 − v²) years", why: "Her clock runs slow by this factor. At 0.8 it was the 5/3." },
      { do: "Each has v/√(1 − v²) less to go", why: "Speed times time: so much closer has she come since the last flash. At 0.8 it was the 4/3." },
      { do: "Gap between arrivals: (1 − v)/√(1 − v²)", why: "Subtract the second from the first. Both have the same bottom. At 0.8 this is 0.2/0.6 = 1/3." },
      { do: "√(1 − v²)/(1 − v) flashes each year", why: "How often they come is 1 divided by the gap, so the fraction is turned over. A gap of 1/3 of a year means 3 a year.", ask: "If you know the gap, how do you find how many come in a year?" },
      { do: "√(1 − v²) (1 + v)/(1 − v²)", why: "It does not look like our factor yet. So multiply top and bottom by 1 + v, which changes nothing. Below, (1 − v)(1 + v) is 1 + v − v − v², and that is 1 − v²." },
      { do: "(1 + v)/√(1 − v²)", why: "1 − v² is the root times the root. One of them cancels with the root on top, and the other stays below." },
    ], end: "This is our factor. Counting arrivals and mixing energy with momentum agree at every speed." },
    { kind: "read", title: "Waves in a second, waves in a meter", body: [
      "There is a hint in this. Energy goes with frequency, which counts waves in time. So momentum, its partner, should go with the number of waves in a meter.",
      "Call the length of one wave λ. If it is 0.2 meters, 5 waves fit into a meter, and 5 is 1/0.2. So the number of waves in a meter is 1/λ.",
      "The hint is right, with the same tiny number h: p = h/λ. For light you can check it: with c = 1 a wave of length λ goes by in a time λ, so f is 1/λ, and p = E = h f, which is h/λ.",
      "You met that rule in the lesson on momentum, for light and for electrons. Now you can see why the same h stands in both. E and p are two sides of one thing, and so are the waves in a second and the waves in a meter. One number must turn the whole of the one into the whole of the other. (Why the waves mix just as t and x do comes in the lesson on light and motion. In short: everyone counts the same crests.)",
    ] },
    { kind: "number", question: "You fly straight toward a lamp at 0.6 of light speed, where √(1 − v²) = 0.8. By what factor is the energy of each photon greater for you?", answer: 2, unit: "times", hint: "(1 + v) divided by √(1 − v²).", why: "1.6/0.8 = 2. Twice the energy and twice the frequency. Red light with waves 700 nanometers long (billionths of a meter) would reach you with waves of 350, beyond violet." },
    { kind: "work", title: "One crash, seen from two places", body: [
      "Take the two lumps of clay from the last lesson. Each has a mass of 1 kg. They meet head-on, each at 0.6, and stick. With c = 1 we count energy and momentum in kilograms too.",
      "You watch from the side, and for you the big lump stands still afterward. A crew fly past at 0.6, beside the first lump. What must be true if momentum is conserved for them as well?",
    ], lines: [
      { do: "E = 1/0.8 = 1.25 and p = 0.6 × 1.25 = 0.75", why: "Each lump for you, before the crash. The second one flies the other way, so its p is −0.75." },
      { do: "First lump: new p = (0.75 − 0.6 × 1.25)/0.8 = 0", why: "For the crew it stands still beside them." },
      { do: "Second lump: new p = (−0.75 − 0.6 × 1.25)/0.8 = −1.875", why: "This one races toward them. So −1.875 is the crew's total before the crash." },
      { do: "After: new p = (0 − 0.6 × E)/0.8", why: "For you the big lump has no momentum. It has some energy E, and for the crew this E gives it a momentum." },
      { do: "−0.75 × E = −1.875, so E = 2.5", why: "0.6/0.8 is 0.75. The crew's total must be the same before and after, and this happens only if E is 1.875/0.75.", ask: "The crew's total must still be −1.875. What must E be?" },
    ], end: "And 2.5 is 1.25 + 1.25, the energy of the two lumps before the crash. If any of it had vanished, the crew's momentum would not add up. So momentum can be conserved for the crew only if energy is conserved for you. (The energy of the big lump at rest is its mass, 2.5 kg. You found that in the last lesson.)" },
    { kind: "read", title: "Two become one", body: [
      "The same goes for any crash. You add up the momentum of all the particles before it and after it, and the total is the same. Someone in a passing ship does the sum too. For them each particle has new p = (p − v E)/√(1 − v²). Here v is the speed of the ship, so v and the root are the same for every particle. Then you may add up first and mix afterward: their total is your total of p, minus v times your total of E, divided by the root.",
      "If their total stays the same, and your total of p stays the same, then your total of E must stay the same too. Nothing else is left.",
      "So conservation of energy and conservation of momentum are really one law, seen from different sides. In the short way of writing: the total of p_μ before is the total of p_μ after. Let the label be t, and it speaks of energy. Let it be x, y or z, and it speaks of momentum.",
      "Totals mix by the same rule as single particles do. So a whole crowd of particles has a mass as well: square its total energy, subtract the square of its total momentum, and take the root.",
    ] },
    { kind: "read", title: "What is still open", body: [
      "This is what progress in physics often looks like. Things that seemed separate turn out to be views of the same thing: space and time, energy and momentum, two conservation laws.",
      "Be honest about what it leaves open, though. We know that time enters with the opposite sign from space. Nobody knows a deeper reason why.",
      "And gravity adds one more surprise, which comes much later: space-time itself can be curved.",
    ] },
    { kind: "ask", question: "An electron and its antiparticle meet almost at rest in empty space and vanish into light. They always make at least two photons, never just one. Why?", answer: 1, options: [
      { text: "One photon could not carry that much energy", why: "A photon can have any energy at all. Something else is wrong." },
      { text: "One photon would carry momentum, and there was none before", why: "Right. A photon's momentum equals its energy, so it is never zero. Two photons can fly off in opposite directions and their momenta cancel." },
      { text: "There were two particles, so there must be two photons", why: "The number of particles is not conserved. Sometimes three photons come out." },
    ] },
    { kind: "number", question: "Each of the two had a mass of 0.511 MeV, and they were at rest. Treat the two photons that come out as one system. What is the mass of the pair, in MeV?", answer: 1.022, unit: "MeV", hint: "Add up the energies and add up the momenta. Then use m² = E² − p².", why: "The total energy is 0.511 + 0.511 = 1.022, and the total momentum is 0, so the mass of the pair is 1.022. Neither photon has any mass alone, but the two together have as much as the particles they came from. The masses of the parts do not simply add up." },
  ],
  recap: [
    "Space and time mix, like width and depth. The rule is X = (x − v t)/√(1 − v²) and T = (t − v x)/√(1 − v²).",
    "Everyone agrees on the interval, t² − x². When it is positive, its square root is the time on a clock that goes steadily from one event to the other.",
    "Nothing affects you faster than light can, so your past and your future are cones.",
    "The order of two events can change only if neither could affect the other.",
    "Energy and momentum are two sides of one quantity, and E² − p² = m².",
    "A photon has no mass, so its energy equals its momentum when c = 1.",
    "What comes next: back to everyday speeds, and to things that turn. Much later you will see that electricity and magnetism mix too.",
  ],
};
