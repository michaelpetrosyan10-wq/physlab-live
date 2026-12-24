import type { Lesson } from "../types";

export const LESSON: Lesson = {
  slug: "space-time", title: "Space-time", question: "Is time just another direction?", minutes: 42,
  description: "Learn space-time, the interval everyone agrees on, why some events can never affect others, and four-vectors.",
  steps: [
    { kind: "read", title: "Width and depth", body: [
      "Look at a box from the front and you see its width. Walk around it and what was depth becomes width. Neither number belongs to the box. They depend on where you stand. We never worry about this, because our brains put the two together into one solid object. If we had grown up rushing past things at nearly the speed of light, perhaps we would do the same with space and time. We never have, so we must reason it out.",
      "Relativity does the same with space and time. Two people moving differently disagree on how far apart two events are, and on how long there was between them. Each sees a different mixture of one thing: space-time.",
    ] },
    { kind: "read", title: "A map of where and when", body: [
      "Draw a map with place along the bottom and time going up the page. One dot on it is an event: something that happens at one place and one moment, like a snap of the fingers. Your whole life is a line on this map, because at each time you are somewhere. That line is called a world line.",
      "If you sit still, your line goes straight up. If you walk steadily, it leans. If you speed up or turn back, it bends. To make the picture simple, we measure time in years and distance in light-years, the distance light covers in a year. Then light moves exactly 1 step across for each step up, and nothing leans over farther than light.",
      "In these units the speed of light, c, is 1, and every other speed is a share of it. A ship at 0.6 covers 0.6 light-years in each year. Any matched pair would do: seconds with light-seconds, or meters with the time light needs to cross a meter, about 3 billionths of a second. The point is to measure time and distance alike, as we do with width and depth.",
    ] },
    { kind: "ask", question: "Kim and Leo leave home at the same moment. On the map, Kim's world line climbs steeply and Leo's leans far over to the side. Who is going faster?", answer: 1, options: [
      { text: "Kim, because the line is steeper", why: "On a graph of distance against time, steeper does mean faster. But here time goes up the page. A steep line means a lot of time and little distance." },
      { text: "Leo", why: "Right. For each year up the page, Leo gets farther across. The more a line leans, the faster the traveler, up to the slant of light and no farther." },
      { text: "The map does not tell", why: "It does. Go up the page by one year, and read how far across each of them has moved." },
    ] },
    { kind: "read", title: "The rule for mixing", body: [
      "First, turning a box. If you turn your view by an angle θ, the new width is x cos θ + y sin θ, where x is the old width and y the old depth. In words: take a share of the width and add a share of the depth. (cos and sin are just two numbers between −1 and 1 that go with each angle.)",
      "Now a ship passes you at speed v along the x direction, and you both set your clocks to 0 as it goes by. You say an event happened at place x and time t. On board they say it happened at place X and time T. Relativity gives the rule:",
      "X = (x − v t)/√(1 − v²) and T = (t − v x)/√(1 − v²)",
      "Read it aloud. The ship's distance is your distance with some of your time mixed in. The ship's time is your time with some of your distance mixed in. The division by √(1 − v²) is the same stretch we met with the light clock. This is the Lorentz transformation from two lessons ago. It looks shorter only because c is 1 here.",
    ] },
    { kind: "read", title: "Work one through", body: [
      "A ship passes you at 0.6 of light speed. By your reckoning a lamp flashes 5 years later, at a place 4 light-years ahead. So t = 5 and x = 4. Where and when does it flash for the crew?",
      "First the stretch, since both answers need it. 1 − 0.6² is 0.64, and its square root is 0.8.",
      "Then the place. In 5 years the ship has covered 0.6 × 5 = 3 of the 4 light-years, so by your rulers the flash is 1 light-year ahead of it. For you the crew's rulers are short, so more of them fit into the gap: X = 1/0.8 = 1.25 light-years.",
      "Then the time. The bit of your distance to mix in is v x = 0.6 × 4 = 2.4. So T = (5 − 2.4)/0.8 = 3.25 years.",
      "One flash, and two sets of numbers: 5 and 4 for you, 3.25 and 1.25 for them. Keep them. Something is hidden in both.",
    ] },
    { kind: "try", title: "Draw a traveler on the map", body: ["You sit at place 0. A traveler leaves you at time 0. Raise the speed and watch two lines: the traveler's path, and the line of all events that the traveler calls “now” at the moment of leaving. The curve marks where a clock that left you at time 0 reads 1 year, whatever its speed."], demo: { plot: "spacetime" },
      saw: "The path leans toward the light line, and the traveler's “now” line tips up toward it from the other side. They close like scissors and never reach light. The rule says the same. The path is x = v t. “Now” on board means T = 0, and that gives t = v x. Swap place and time, and one line turns into the other. That is how a change of speed differs from turning a box, where both lines turn the same way. Where the path meets the curve, the traveler's own clock reads 1 year, and it is always later than 1 year on your clock." },
    { kind: "number", question: "Two stars 3 light-years apart flare at the same moment by your clocks. A ship flies from the first toward the second at 0.6 of light speed, where √(1 − v²) = 0.8. How many years apart are the flares by the ship's clocks?", answer: 2.25, unit: "years", hint: "Use T = (t − v x)/√(1 − v²) for each flare. Both have t = 0. One has x = 0 and the other x = 3. Ignore the sign.", why: "The first flare has T = 0. The second has T = (0 − 0.6 × 3)/0.8 = −2.25. The minus sign says the star ahead flared first, 2.25 years earlier. Same moment for you, over two years apart for the ship." },
    { kind: "read", title: "What everyone agrees on", body: [
      "For the box, everyone agrees on the true length of a diagonal, whatever their view. Space-time has something like it, called the interval. Take the time between two events squared, and subtract the distance squared: t² − x². In everyday units, with all three directions of space, it is c² t² − x² − y² − z², where c is the speed of light.",
      "That minus sign makes all the difference. It is why time is not just a fourth direction like the other three. Nobody can turn around and look along time as they look along a street.",
      "Does the ship get the same answer? Take the lamp we worked out, and the moment when the ship passed you. For you the interval is 5² − 4² = 9. For the crew it is 3.25² − 1.25² = 10.5625 − 1.5625, which is 9 again.",
      "That was no accident. Square T and X and subtract. On top you have (t − v x)² − (x − v t)². Multiply it out. The two middle terms, −2 v t x and +2 v t x, cancel. What is left is t² + v² x² − x² − v² t², which is (t² − x²) times (1 − v²). Below the line is 1 − v² as well. It cancels, and out comes t² − x². The speed of the ship has dropped out completely.",
    ] },
    { kind: "number", question: "A ship travels steadily for 3 light-years in 5 years by our clocks. The square root of the interval, √(5² − 3²), is the time on board. How many years is that?", answer: 4, unit: "years", hint: "25 − 9 = 16. Now take the square root.", why: "√16 = 4 years. On board the ship the whole trip happens in one place, so x is 0 and the interval is simply the ship's own time squared. Every observer, however they move, gets the same 16, and so the same 4 years." },
    { kind: "read", title: "The straight path takes longest", body: [
      "Now the twins from the last lesson look simple. The brother stays at home for 10 years. His line on the map goes straight up, and his clock shows √(10² − 0²) = 10. His sister goes 4 light-years out in 5 years and comes back in 5 more. Her line has a bend in it. Each half takes √(5² − 4²) = 3 years by her clock, so she ages 6.",
      "On paper a path with a bend is longer than the straight one. On this map it is the other way around, because of the minus sign. Between two meetings, leaving gravity aside, the clock that never changes its motion always shows the most time. Every detour costs.",
      "Her clock was not damaged by turning around. She simply took another road through space-time, and that road has less time along it. If the road curves smoothly, cut it into many short straight bits and add up √(t² − x²) for each. This total is what a good clock measures, and it is called proper time.",
    ] },
    { kind: "ask", question: "An astronaut and mission control disagree about the time and distance of a trip. Is one of them wrong?", answer: 2, options: [
      { text: "Yes, the astronaut", why: "The astronaut's measurements are as good as anyone's." },
      { text: "Yes, mission control", why: "Theirs are fine too." },
      { text: "No, and they agree on the interval", why: "Right. Like two people seeing one box from different sides." },
    ] },
    { kind: "read", title: "Three kinds of separation", body: [
      "An ordinary length squared is never negative. But t² − x² can be positive, negative or zero, and each case means something real.",
      "Positive: there is more time than distance, so something slower than light could be at both events. The square root of the interval is what that traveler's own clock shows between them. We call this time-like.",
      "Negative: there is more distance than time, and not even light could make the trip. But some ship flies at just the speed that makes the two events happen at the same moment. Then √(x² − t²) is the distance between them as that ship measures it. We call this space-like.",
      "Zero: the two events are joined by a flash of light, so we call this light-like. It is the odd one. The events may be far apart in space and in time, yet the interval between them is nothing at all. And since everyone agrees on that zero, everyone finds that the flash goes 1 step across for each step up. The fact that started relativity, one speed of light for all, is packed into the minus sign.",
    ] },
    { kind: "read", title: "Past, future and neither", body: [
      "Nothing can carry a signal faster than light. So what can affect you now? Only events that light had time to come from. That is your past. What can you affect? Only events that light from you can reach. That is your future. Draw the paths of light through you in space and time and they make a cone opening upward and a cone opening downward, called the light cones.",
      "In between lies a third region: events so far off that light from them has not reached you yet, and light from you would come too late to touch them. At this moment they have nothing to do with you. If the Sun vanished this moment, you would go on enjoying the sunshine for 8 more minutes, and nobody could warn you.",
    ] },
    { kind: "ask", question: "A star 10 light-years away explodes, by our reckoning, right now. When could it first affect us?", answer: 1, options: [
      { text: "Immediately, through gravity", why: "Changes in gravity travel at the speed of light too." },
      { text: "In 10 years", why: "Right. No influence of any kind gets here sooner." },
      { text: "Never", why: "The light is on its way. It just needs time." },
    ] },
    { kind: "read", title: "What is happening on Mars now?", body: [
      "Is the robot on Mars driving or standing still at this moment? The engineers on Earth cannot say. Its radio signal needs between 3 and 22 minutes, depending on where Mars is. All they ever get is news from the past, and what lies outside your light cones cannot be known to you yet, by any method. Never mind the future: a fortune teller who could truly say what the robot is doing at this moment would already have outrun light. The word “now” is not even fixed out there. Someone rushing past you would pick a different moment on Mars to go with this one.",
      "Does this muddle cause and effect? No. If one event could have caused another, a signal no faster than light could join them, and then the rule gives the same order for everybody. Put the cause at place 0 and time 0, and the effect at x and t. Then T = (t − v x)/√(1 − v²). If light had time to get across, x is no more than t. The ship's v is less than 1, so v x is less than t, and T stays positive. Only events that cannot reach each other can swap their order. This is also why a signal faster than light would be such trouble. For some observers it would arrive before it was sent, and then you could arrange to get an answer before you had asked.",
    ] },
    { kind: "ask", question: "Event B happens 3 years after event A, but 5 light-years away. What is true?", answer: 0, options: [
      { text: "A cannot have caused B, and some observers say B came first", why: "Right. t² − x² = 9 − 25 is negative. A ship at more than 0.6 of light speed, going from A's place toward B's, puts B first. No harm is done, since neither can affect the other." },
      { text: "A came first, so A may have caused B", why: "Coming first is not enough. The news would have to cover 5 light-years in 3 years, faster than light." },
      { text: "A cannot have caused B, but everyone agrees A came first", why: "Everyone agrees on the order only when light had time to get from one to the other. Here it did not." },
    ] },
    { kind: "read", title: "Why energy and momentum pair up", body: [
      "Place and time are not the only things that mix. Follow a small object with mass m on a short trip: x across in time t. Its own clock shows √(t² − x²), and everyone agrees on that number. Since x = v t, this is t√(1 − v²).",
      "Now divide both t and x by this clock time, which everyone agrees on, and multiply by m, which everyone also agrees on. The time part becomes m/√(1 − v²). The distance part becomes m v/√(1 − v²). But those are old friends: with c = 1 they are the energy E and the momentum p from the last lesson.",
      "Why not simply divide by t, as we do for an ordinary speed? Because people disagree about t as well, and then the result mixes in an untidy way. You have seen it: that is the rule for adding speeds, with its extra piece below the line.",
      "So E and p must mix exactly as t and x do. Put E in the place of t and p in the place of x, and let v be the speed of the passing ship again, not of the object:",
      "new p = (p − v E)/√(1 − v²) and new E = (E − v p)/√(1 − v²)",
      "The other two parts of the momentum, sideways to the motion, do not change, just as widths do not. Four numbers that mix this way, one for time and three for the directions of space, are called a four-vector.",
      "There is a short way to write one. Physicists write p with a small Greek letter, p_μ (say “p mu”). The μ is a label that stands in turn for t, x, y and z. So p_t is the energy, and p_x, p_y and p_z are the three parts of the momentum. One symbol, four numbers.",
    ] },
    { kind: "read", title: "Mass is what they agree on", body: [
      "Every four-vector has its own “interval”, found the same way: time part squared minus space part squared. For energy and momentum it is E² − p² = m². What everyone agrees on is the mass. In everyday units it reads E² = (p c)² + (m c²)².",
      "There is a general rule here. Take any two four-vectors, multiply their time parts, and subtract the products of their matching space parts. For two of them called a and b that is a_t b_t − a_x b_x − a_y b_y − a_z b_z. The answer is the same for every observer. It is the dot product of arrows once more, with the minus sign of space-time.",
      "With c = 1, mass, energy and momentum can share one unit. Physicists use the energy an electron gains from a million volts, called 1 MeV. An electron has a mass of 0.511 MeV and a proton 938 MeV. To get back to everyday units, put in a c wherever the units need one.",
    ] },
    { kind: "number", question: "A particle has energy 13 and momentum 5, in the same units, with c = 1. What is its mass?", answer: 12, unit: "in those units", hint: "m² = E² − p² = 169 − 25.", why: "√144 = 12. Now fly along with the particle. Its speed is p/E = 5/13, and √(1 − v²) is then 12/13. The mixing rule gives new p = 0, because 5 − 5/13 × 13 is 0, and new E = 12, because 13 − 5/13 × 5 is 144/13, and that divided by 12/13 is 12. A different mixture, and the same mass." },
    { kind: "read", title: "Light, which has no mass", body: [
      "Light comes in packets called photons. The energy of one is E = h f, where f is the frequency of the light, the number of waves that arrive each second, and h is a tiny fixed number, Planck's constant. Its momentum is equal to its energy when c = 1, so E² − p² = 0. A photon has no mass, and there is no one for whom it is standing still.",
      "What happens if you run to meet a photon? Its momentum points toward you, so p = −E, and the rule gives new E = (E + v E)/√(1 − v²), which is E (1 + v)/√(1 − v²). The speed is still 1, but the energy is greater. More energy means higher frequency. You see the light turned toward blue. Put in v = 0.8 and the factor is 1.8/0.6 = 3. You have seen that 3 before: in the last lesson, the flashes of the twin on her way home at 0.8 came three times as often. There we counted arrivals. Here we mixed energy with momentum. Two very different ideas give exactly the same number.",
      "There is a hint in this. Energy goes with frequency, which counts waves in time. So momentum, its partner, should go with the number of waves in a meter. It does, with the same tiny number h: p = h/λ, where λ is the length of one wave. For light you can check it: with c = 1 a wave of length λ goes by in a time λ, so f is 1/λ, and p = E = h f. You met that rule in the lesson on momentum, for light and for electrons. Now you can see why the same h stands in both.",
    ] },
    { kind: "number", question: "You fly straight toward a lamp at 0.6 of light speed, where √(1 − v²) = 0.8. By what factor is the energy of each photon greater for you?", answer: 2, unit: "times", hint: "(1 + v) divided by √(1 − v²).", why: "1.6/0.8 = 2. Twice the energy and twice the frequency. Red light with waves 700 nanometers long (billionths of a meter) would reach you with waves of 350, beyond violet." },
    { kind: "read", title: "Two become one", body: [
      "Take any crash. You add up the momentum of all the particles before it and after it, and the total is the same. Someone in a passing ship does the sum too. For them each particle has new p = (p − v E)/√(1 − v²). So their total is your total of p, with your total of E mixed in. If their total stays the same, and your total of p stays the same, then your total of E must stay the same too. Nothing else is left.",
      "So conservation of energy and conservation of momentum are really one law, seen from different sides. In the short way of writing: the total of p_μ before is the total of p_μ after. Let the label be t, and it speaks of energy. Let it be x, y or z, and it speaks of momentum.",
      "This is what progress in physics often looks like. Things that seemed separate turn out to be views of the same thing. Be honest about what it leaves open, though. We know that time enters with the opposite sign from space. Nobody knows a deeper reason why. And gravity adds one more surprise, which comes much later: space-time itself can be curved.",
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
