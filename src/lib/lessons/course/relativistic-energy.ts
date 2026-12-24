import type { Lesson } from "../types";

export const LESSON: Lesson = {
  slug: "relativistic-energy", title: "Mass and energy", question: "What does E = mc² mean?", minutes: 39,
  description: "Learn what E = mc² means and where it comes from, why nothing outruns light, how fast speeds add, and the twin paradox, with worked numbers.",
  steps: [
    { kind: "read", title: "Is everything relative?", body: [
      "People sum up Einstein by saying “everything is relative”. Some add that this was obvious all along: of course you cannot talk about motion without saying motion compared with what. If that were all, relativity would be a remark about words, and nobody would need an experiment.",
      "But look closer. Shut yourself in a cabin with no windows. If the cabin glides steadily in a straight line, nothing you do inside will show that it moves. If the cabin spins, you know at once: you are pressed outward, and a rolling ball curves. A long pendulum in a closed hall slowly changes its line of swing, and so shows that the Earth turns, though nobody looked at a star. Not every kind of motion is relative.",
      "So the principle says something exact. Steady motion in a straight line cannot be found out from inside, by any experiment whatever. The world did not have to be built that way. Thinking alone cannot settle it. People tested it, and that is the only reason to believe it.",
      "One puzzle is left over. Spinning compared with what? As well as anyone can measure, a thing that does not spin keeps still against the most distant galaxies. Is that because they are there? Would a spin still show in a universe with nothing else in it? Nobody can empty the universe to try, and the question is not settled.",
    ] },
    { kind: "ask", question: "You wake up in a sealed ship far from any star. Which of these could you find out without looking outside?", answer: 2, options: [
      { text: "How fast the ship is gliding", why: "Steady gliding shows up in no experiment on board. The question has no answer until you say “compared with what”." },
      { text: "Nothing at all, since all motion is relative", why: "That slogan goes too far. Only steady motion in a straight line is impossible to detect from inside." },
      { text: "Whether the ship is spinning", why: "Right. Let go of a ball away from the middle of the ship. If the ship spins, the ball drifts off to the wall." },
    ] },
    { kind: "read", title: "The traveling twin", body: [
      "Moving clocks run slow, by the factor 1/√(1 − v²). Here v is the speed as a share of the speed of light, so 0.6 means 60% of it. Now send one twin away at high speed, and let her turn around and come back. Her heartbeat and her watch ran slow together, so she comes home younger than the brother who stayed.",
      "It is not only a story. Particles called muons, when they sit still, last about 2 millionths of a second on average. In a ring at the CERN laboratory they were sent round and round at 99.94% of light speed, always coming back past the same spot. By the laboratory clocks they lasted about 29 times longer, just as the factor says. They are travelers who come home young. Very exact clocks flown around the world show the effect too, mixed with an effect of gravity, and both parts agree with the predictions.",
      "People object. If motion is relative, why can the traveler not say that the Earth went away and came back? Because the two were not alike. She had to turn around, and she felt it. Her brother felt nothing. The principle speaks only about steady motion, and hers was not steady all the way.",
    ] },
    { kind: "number", question: "At 80% of light speed clocks run slow by 5/3. A trip takes 10 years by Earth clocks. How many years does the traveler age?", answer: 6, unit: "years", hint: "The traveler ages less, so divide 10 by 5/3.", why: "10 ÷ 5/3 = 6 years." },
    { kind: "read", title: "Let them count each other's birthdays", body: [
      "Let us check that trip with something nobody can argue about. Each twin sends a flash of light every year by their own clock. Each counts the flashes that arrive.",
      "Watch from home while she moves away at 80% of light speed. Her clock runs slow, so 5/3 of our years pass between two of her flashes. Meanwhile she gets 0.8 × 5/3 = 4/3 light-years farther off, so the later flash travels 4/3 years longer. Together that is 5/3 + 4/3 = 3: one flash arrives every 3 years. On the way back the distance shrinks instead, and 5/3 − 4/3 = 1/3. So three flashes arrive each year. For her it is the brother who moves, and she must find the same two numbers.",
      "She travels out for 3 of her years and back for 3. On the way out she gets 1 flash, on the way back 9. That makes 10. He sees her turn around only when the light of it reaches him. The turn happens 4 light-years away in his year 5, so the news comes in year 9. For 9 years he gets a flash every 3 years, which makes 3. In the last year he gets 3 more. That makes 6.",
      "She counted 10 of his birthdays and he counted 6 of hers. No contradiction is left. Notice where the difference came from: she sees the change at half time, because she makes it. He has to wait for it.",
    ] },
    { kind: "read", title: "Adding speeds", body: [
      "Walk forward at 5 km/h in a train going 100 km/h, and you pass the station at 105. So on a ship at 0.5, a probe fired forward at 0.6 should go at 1.1, faster than light. It does not. Let us see why.",
      "Say the ship moves at v and the probe moves at w as measured on board. In the ship's time T the probe goes a distance X = w T forward along the ship. What are the distance and the time for us? The Lorentz rule of the last lesson turned our numbers into the ship's. To go back, reverse the sign of v (and here c is 1, since we count speeds as shares of it): x = (X + v T)/√(1 − v²) and t = (T + v X)/√(1 − v²). The piece v T is the ship's own motion. The piece v X is there because clocks along the ship that agree for the crew do not agree for us.",
      "Speed is distance divided by time, so divide. The two roots cancel. Put w T in the place of X, and T cancels too. What is left is: speed we see = (w + v)/(1 + w v). In words: add the speeds, then divide by 1 plus their product. In everyday units the product is w v/c², where c is the speed of light.",
      "For the train, w v/c² is about one part in two thousand million million, so plain adding is good enough. And if the thing fired is light itself, w = 1, and we get (1 + v)/(1 + v) = 1. Light goes at the speed of light for us as well, however fast the lamp comes at us.",
      "The rule had passed a test before anyone wrote it down. In water, light goes at only about 0.75 of its speed in empty space. In 1851 Hippolyte Fizeau sent light through flowing water. Plain adding says that the whole speed of the water should be added. He found that less than half of it was. Put w = 0.75 and a small v into the rule: the result is 0.75 plus about 0.44 v. That fits.",
    ] },
    { kind: "try", title: "Try to beat light", body: ["The line across shows the speed of a probe as the crew measures it, from backward at light speed to forward at light speed. The height is the speed that we measure. Turn up the ship's speed and try to push the curve over 1."], demo: { plot: "addspeeds" },
      saw: "Plain adding runs off past 1. The real curve bends and always ends exactly at 1, because light goes at 1 for everybody. For small speeds the two lines lie together. That is why nobody noticed before." },
    { kind: "number", question: "A ship passes us at 0.5 of light speed and fires a probe forward at 0.6, as measured on board. What share of light speed do we measure for the probe?", answer: 0.846, unit: "of light speed", hint: "(0.6 + 0.5) divided by (1 + 0.6 × 0.5).", why: "1.1 ÷ 1.3 = 0.846. Fast, and still safely below 1." },
    { kind: "read", title: "Speeds to the side", body: [
      "Now let the crew throw a ball straight across the ship, at right angles to its flight, at speed w. How fast does it go across for us?",
      "Widths to the side do not shrink, so we and the crew agree on how far across it went. But the ship's clocks run slow for us, so for us the trip took longer. Same distance, more time: the speed across is only w √(1 − v²). To us, everything on a fast ship seems to move sideways in slow motion. We need this in a moment.",
      "What about a throw at a slant? Split its speed into a part a along the ship and a part b across. The part along follows the rule you know: (a + v)/(1 + a v). The part across is slowed as before, and it is also divided by the same 1 + a v, because the ball's place along the ship shifts our reading of the time: b √(1 − v²)/(1 + a v). With these two you can add speeds in any direction.",
    ] },
    { kind: "ask", question: "The ship flies at speed v, and the crew shines a light straight across it. For the crew it goes across at 1, the speed of light. How fast does that light go for us?", answer: 2, options: [
      { text: "Faster than 1, because the ship's motion is added to it", why: "It does move forward with the ship at v. But its speed across is no longer 1 for us. Work out both parts before you add." },
      { text: "Slower than 1, because sideways motion looks slow", why: "The part across is slower, only √(1 − v²). But the light also moves forward with the ship. You left that part out." },
      { text: "Exactly 1", why: "Right. Forward it goes at v, and across at √(1 − v²). By Pythagoras the square of the whole speed is v² + (1 − v²) = 1. The direction changes, the speed does not. This is the slanted light of the light clock again." },
    ] },
    { kind: "read", title: "Newton's momentum does not add up", body: [
      "Two equal balls rush past each other and just graze. Each has a speed w across the track, so small that w alone makes no difference worth counting to clocks or lengths. In the graze each one bounces back across at the same small speed. Everything is the same for both.",
      "Ride along beside the first ball. For you it only comes across at w, touches, and goes back at w. The other ball rushes by at speed v. Someone riding beside that one would see it come across at w. But you see its sideways motion slowed, so for you it crosses at only w √(1 − v²).",
      "Now count momentum across the track, as mass times speed. The first ball changes by 2 m w. The other changes by 2 m w √(1 − v²), which is less. The two should be equal and opposite. They are not, so either momentum is not conserved, or “mass times speed” is not quite what momentum is.",
      "One change repairs it. Give the fast ball a momentum that is larger by 1/√(1 − v²). The root cancels and the books balance. Momentum points the way the thing goes, so if the part across is larger by this factor, the whole arrow is. So, with v in everyday units again, the momentum of anything is p = m v/√(1 − v²/c²): mass times velocity, times the same stretch as for clocks. Experiments with fast particles confirm it very precisely.",
    ] },
    { kind: "read", title: "Why you cannot catch light", body: [
      "Force is still the rate at which momentum changes. Push steadily, and momentum grows steadily, without limit. But look at the formula. When v comes near c, the bottom goes toward zero, so a huge momentum needs only a speed a little closer to c. Each push adds less and less speed.",
      "Many books put this in other words: the mass grows with the speed, as m/√(1 − v²/c²). The object gets harder and harder to speed up. That is a fair way to say it. Most physicists today keep the word mass for the mass at rest, which never changes, and we do that here.",
      "A billiard table shows it too. When a ball hits an equal one at rest, off center, the two fly apart at a right angle. Newton's rules say so, and players know it. Shoot a proton at 99.6% of light speed at a proton at rest, and if they share the motion evenly they fly apart at only about 44 degrees. The formula for momentum gives just that.",
    ] },
    { kind: "read", title: "Where E = mc² comes from", body: [
      "Give a thing a tiny push. The energy it gains is force times distance. The momentum it gains is force times time. Divide one by the other, and force drops out: energy gained = momentum gained × speed. This has to hold for every small push, slow or fast.",
      "Which formula for the energy grows in just this way? Try E = m c²/√(1 − v²/c²). Square it, and subtract the square of p c. On top you have m² c⁴ − m² v² c², which is m² c⁴ times (1 − v²/c²). Below is 1 − v²/c². They cancel, and out comes E² − (p c)² = m² c⁴. There is no speed left in it.",
      "So E² is (p c)² plus a number that never changes. Give a small push. If E grows by a small bit e, E² grows by 2 E e, plus e², which is too tiny to matter. In the same way (p c)² grows by 2 p c² times the small gain in momentum. These two must be equal, so e = (p c²/E) × the momentum gained. Now divide the formula for p c² by the one for E: everything cancels but v. So the energy gained is v times the momentum gained, exactly as pushing demands.",
    ] },
    { kind: "read", title: "Energy while doing nothing", body: [
      "Put v = 0 in that formula and E is not zero. It is E = m c². An object at rest already has energy, simply because it has mass.",
      "Is Newton's movement energy still in there? When v is small, 1/√(1 − v²/c²) is very nearly 1 + ½ v²/c². Try it at a tenth of light speed: the exact number is 1.00504 and the short rule gives 1.005. Multiply by m c² and you get m c² + ½ m v². There is the old ½ m v², sitting on top of a huge store that nobody had noticed because it never changed.",
      "Be careful, though. Our pushing argument tells us only how energy changes. It cannot show that the m c² of a thing at rest is real, and not just a number that comes along. For that, some mass must be seen to come or go.",
    ] },
    { kind: "try", title: "Pay for speed", body: ["Here you pay with energy, measured in units of the object's own m c². See how much speed you get for it, by Newton's rule and in fact."], demo: { plot: "speedcost" },
      saw: "At first the two curves agree. Then Newton's climbs past light speed and the real one bends over. A movement energy of 1 m c² buys 0.866 of light speed. Ten times as much brings you to only 0.996. In the 1960s this was tested directly, by timing electrons over a measured path. The real curve won." },
    { kind: "ask", question: "An electron is already at 99.99% of light speed. You double its energy. What happens to its speed?", answer: 1, options: [
      { text: "It doubles", why: "That would take it past the speed of light." },
      { text: "It goes up by a tiny amount, still below light speed", why: "Right. It goes from 99.99% to about 99.9975%. Nearly all the new energy shows up as momentum, not speed." },
      { text: "Nothing at all changes", why: "It does gain a little speed, and it doubles its momentum." },
    ] },
    { kind: "read", title: "Heat has mass", body: [
      "Now let us make some mass. Two equal lumps of clay fly at each other at the same speed v, hit and stick. The big lump sits still. What is its mass?",
      "Watch it while you drift slowly past, at right angles to the crash, at a small speed s. For you every piece also moves sideways at s. Before the crash each small lump has a sideways momentum of m s/√(1 − v²/c²). After it, the big lump has M s. Momentum must be the same before and after, so M = 2 m/√(1 − v²/c²). The big lump has more mass than the two small ones had at rest!",
      "What was added? The lumps came in with movement energy, and it has become heat. How much was it? Each lump had m c²/√(1 − v²/c²) in all, less its m c² at rest. For the two together that makes (M − 2 m) c². So the extra mass is exactly the movement energy divided by c². Put another way: add up m c²/√(1 − v²/c²) for every piece, and the total is the same before and after. This is the old law of conservation of energy, with mass now inside it. We never asked what the clay is made of. So it works for any energy inside a thing. A hot cup of coffee has more mass than the same cup cold, and a wound-up spring more than a loose one. For the coffee it is less than a millionth of a milligram, because c² is such a huge number. No scale will show it.",
    ] },
    { kind: "number", question: "Two lumps, 1 kg each, meet head-on, each at 0.6 of light speed, where √(1 − v²/c²) = 0.8. They stick, and nothing escapes, not even heat. What is the mass of the big lump?", answer: 2.5, unit: "kg", hint: "Each lump counts for 1 ÷ 0.8 kg.", why: "2 × 1.25 = 2.5 kg. Two kilograms of clay and half a kilogram of heat. Such a lump would really burst into something far hotter than a star. Once the heat has all leaked out, 2 kg are left." },
    { kind: "number", question: "How many joules are in 1 kg of matter? Use c = 300,000,000 m/s and answer in units of 10¹⁶ J.", answer: 9, unit: "× 10¹⁶ J", hint: "c² = 9 × 10¹⁶.", why: "1 × 9 × 10¹⁶ J. That is about what a large power plant makes in three years." },
    { kind: "ask", question: "The Sun shines by turning hydrogen into helium. Where does the light's energy come from?", answer: 0, options: [
      { text: "The helium weighs slightly less than the hydrogen it came from", why: "Right. About 0.7% of the mass is missing. It left as light and heat. The Sun gets about 4 million tonnes lighter every second." },
      { text: "The hydrogen burns in oxygen", why: "There is not nearly enough oxygen, and burning would have run out long ago." },
      { text: "Energy is created in the core", why: "Energy is not created. Weigh what goes in and what comes out." },
    ] },
    { kind: "read", title: "Weigh first, understand later", body: [
      "This is where E = m c² is so useful. Suppose a uranium nucleus splits. How much energy comes out? You do not need to know what goes on inside. Weigh the uranium, weigh the pieces, and the difference times c² is the answer. The pieces come out about one thousandth lighter. Splitting one kilogram of uranium gives about 80 million million joules, millions of times more than burning a kilogram of coal.",
      "People could work out the energy from the weights before anyone had set it free on a large scale. The formula does not say how to get it out. A stone has just as much energy for each kilogram, and it lies there quietly. Nobody knows a practical way to release all of it.",
      "Nature does it when matter meets antimatter. Every charged particle has a partner with the same mass and the opposite charge. When an electron meets its partner, both can vanish, and all of the m c² flies off as light.",
    ] },
    { kind: "read", title: "Particles with no mass", body: [
      "Two results are worth keeping. First, E² = (p c)² + (m c²)². Second, from the formulas for p and E: p = E v/c². In words, momentum is energy times speed, divided by c². For slow things E is nearly m c², and you are back at m v.",
      "Now ask a strange question. Could a thing have no mass at all? Then the first rule says E = p c, and the second says v = c. So it can carry energy and momentum, but it must go at the speed of light, always. It can never rest or be a little slow. The particles of light, called photons, are like this. When a photon loses energy it does not slow down. It becomes redder.",
      "How do we know which particles are like this? Only by measuring. For a long time neutrinos, which pour out of the Sun, were also thought to have no mass. Around the year 2000 experiments showed that they change from one kind into another on the way, and that needs mass. It is tiny, less than a millionth of the electron's, and nobody has yet managed to weigh it.",
    ] },
    { kind: "try", title: "Turn the mass down to nothing", body: ["The curve shows the energy of a particle for each momentum. The straight line is for light. Lower the mass, then raise the momentum, and watch the speed."], demo: { plot: "massshell" },
      saw: "With no momentum, the energy is just the mass. As the momentum grows, the curve bends toward the line for light, and the mass matters less and less. With mass 0 the curve is the line, and the speed is 1 at every energy." },
    { kind: "read", title: "One particle becomes two", body: [
      "Physicists measure tiny energies in MeV: the energy an electron gains from a million volts. They give masses the same way, as the energy m c². A particle called the neutral kaon has 498 MeV. A pion has 140.",
      "A kaon at rest can break up into two pions. Momentum was zero and must stay zero, so the pions fly off back to back with equal speeds. Then each must take half of the energy, 249 MeV. Of this, 140 is its mass, and the rest is motion. From E² = (p c)² + (m c²)² we get (p c)² = 249² − 140² = 42,401. So the momentum is 206 MeV/c, and the speed is 206/249, or 0.83 of light speed. We found all of this without knowing anything about the forces.",
      "Does this mean that two pions were sitting inside the kaon? No. The same kind of kaon can also end as three pions, or as other things. Mass is not a count of the parts inside. What stays the same is the total energy.",
    ] },
    { kind: "number", question: "A neutral kaon at rest has 498 MeV. It breaks into two pions of 140 MeV each. How much movement energy does each pion get?", answer: 109, unit: "MeV", hint: "The pions' masses use up 280 of the 498. Share out the rest.", why: "498 − 280 = 218, and half of that is 109 MeV. Nearly half of the kaon's mass has turned into motion." },
    { kind: "ask", question: "To make new heavy particles, physicists smash two beams into each other head-on. Why not shoot one beam at a block of metal, which is far easier?", answer: 0, options: [
      { text: "The new particles would have to carry on the momentum, and that ties up most of the energy", why: "Right. With one beam there is momentum before the crash, so afterward everything must still be moving. In a head-on crash of equal beams the total momentum is zero, and all of the energy can become mass. To match the largest collider with one beam and protons at rest, each proton would need about 14,500 times the energy." },
      { text: "Head-on, the beams meet at twice the speed of light", why: "Use the rule for adding speeds. Seen from one beam, the other still comes at less than light speed." },
      { text: "In a block of metal energy is not conserved", why: "Energy is conserved in both cases. The question is how much of it is free to become mass." },
    ] },
    { kind: "read", title: "What we do not know", body: [
      "Look at how little we put in. We believed that steady motion cannot be detected, that light has one speed, and that momentum is conserved. The rest was careful bookkeeping, and it ended in the light of the Sun. Every one of these steps has been checked with fast particles, day after day.",
      "But E = m c² does not tell us why the electron has the mass it has, or why the proton is 1836 times heavier. Most of a proton's mass is the energy of the things moving about inside it. That much is understood. The electron is different. Today's theory says it gets its mass from the Higgs field, which fills all space, and the particle that goes with this field was found in 2012. But the theory does not say how strongly each kind of particle feels the field. That has to be measured. Nobody knows how to work it out.",
    ] },
  ],
  recap: [
    "Steady motion cannot be detected from inside. Spinning and turning around can, so the traveling twin really is younger.",
    "Speeds along one line add as (w + v)/(1 + w v), and the answer never passes light speed.",
    "Momentum is p = m v/√(1 − v²/c²). It can grow without limit, but the speed cannot.",
    "A thing at rest has energy E = m c². Energy stored inside a thing adds to its mass.",
    "The Sun and nuclear power run on small losses of mass.",
    "For everything, E² = (p c)² + (m c²)². With no mass, E = p c and the speed is always c.",
    "What comes next: space-time, one map on which time, distance, energy and momentum fit together.",
  ],
};
