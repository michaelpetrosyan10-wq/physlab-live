import type { Lesson } from "../types";

export const LESSON: Lesson = {
  slug: "relativistic-energy", title: "Mass and energy", question: "What does E = mc² mean?", minutes: 72,
  description: "Learn what E = mc² means and where it comes from, why nothing outruns light, how fast speeds add, and the twin paradox, with worked numbers.",
  steps: [
    { kind: "read", title: "Is everything relative?", body: [
      "People sum up Einstein by saying “everything is relative”. Some add that this was obvious all along: of course you cannot talk about motion without saying motion compared with what. If that were all, relativity would be a remark about words, and nobody would need an experiment.",
      "But look closer. Shut yourself in a cabin with no windows. If the cabin glides steadily in a straight line, nothing you do inside will show that it moves. If the cabin spins, you know at once: you are pressed outward, and a rolling ball curves. Your body and the ball would like to go straight on, and the walls turn away under them.",
      "A long pendulum in a closed hall slowly changes its line of swing. Nothing pushes it sideways. It keeps its line, and it is the floor that turns under it. So it shows that the Earth turns, though nobody looked at a star. Not every kind of motion is relative.",
    ] },
    { kind: "read", title: "What the principle really says", body: [
      "So the principle says something exact. Steady motion in a straight line cannot be found out from inside, by any experiment whatever. The world did not have to be built that way. Thinking alone cannot settle it. People tested it, and that is the only reason to believe it.",
    ] },
    { kind: "read", title: "Spinning compared with what?", body: [
      "One puzzle is left over. If a spin shows from inside, then it is a spin compared with what?",
      "As well as anyone can measure, a thing that does not spin keeps still against the most distant galaxies. The line of the pendulum stays with them, while the Earth turns. Is that because they are there? Would a spin still show in a universe with nothing else in it?",
      "Nobody can empty the universe to try, and the question is not settled.",
    ] },
    { kind: "ask", question: "You wake up in a sealed ship far from any star. Which of these could you find out without looking outside?", answer: 2, options: [
      { text: "How fast the ship is gliding", why: "Steady gliding shows up in no experiment on board. The question has no answer until you say “compared with what”." },
      { text: "Nothing at all, since all motion is relative", why: "That slogan goes too far. Only steady motion in a straight line is impossible to detect from inside." },
      { text: "Whether the ship is spinning", why: "Right. Let go of a ball away from the middle of the ship. If the ship spins, the ball drifts off to the wall." },
    ] },
    { kind: "read", title: "The traveling twin", body: [
      "Moving clocks run slow, by the factor 1/√(1 − v²). It is the γ of the last lesson. It looks shorter because here v is the speed as a share of the speed of light, so 0.6 means 60% of it. Then c is 1, and there is no need to write it.",
      "Now send one twin away at high speed, and let her turn around and come back. Her heartbeat and her watch ran slow together, so she comes home younger than the brother who stayed.",
      "Say she is away for 10 years by his clock, always at 0.6. The root √(1 − 0.36) is 0.8, and the factor is 1/0.8 = 1.25. While his clock counts 10 years, hers counts only 10/1.25 = 8. They were born on the same day, and when she steps out of the ship she is two years younger than he is.",
    ] },
    { kind: "read", title: "Travelers who come home young", body: [
      "It is not only a story. Particles called muons, when they sit still, last about 2 millionths of a second on average. In a ring at the CERN laboratory they were sent round and round at 99.94% of light speed, always coming back past the same spot.",
      "What does the factor say? 0.9994 squared is 0.9988. Take that from 1, and 0.0012 is left. Its root is 0.035, and 1/0.035 is about 29. And by the laboratory clocks they lasted about 29 times longer. They are travelers who come home young.",
      "Very exact clocks flown around the world show the effect too. There it is mixed with an effect of gravity, which makes a clock high up run a little faster. A much later lesson explains that. Both parts agree with the predictions.",
    ] },
    { kind: "read", title: "Can she not say the same of him?", body: [
      "People object. If motion is relative, why can the traveler not say that the Earth went away and came back? Then her brother would have to be the younger one. And they cannot both be younger than the other when they stand side by side.",
      "The way out: the two were not alike. She had to turn around, and she felt it, pressed into her seat while the ship stopped and set off for home. Her brother felt nothing.",
      "The principle speaks only about steady motion, and hers was not steady all the way. So it does not promise that the two must find the same.",
    ] },
    { kind: "number", question: "At 80% of light speed clocks run slow by 5/3. A trip takes 10 years by Earth clocks. How many years does the traveler age?", answer: 6, unit: "years", hint: "The traveler ages less, so divide 10 by 5/3.", why: "10 ÷ 5/3 = 6 years." },
    { kind: "read", title: "Let them count each other's birthdays", body: [
      "Let us check that trip with something nobody can argue about. Each twin sends a flash of light every year by their own clock, on every birthday. Each counts the flashes that arrive.",
      "Why flashes? When the two are far apart, they do not agree on what time it is “now” at the other place. But a flash that has arrived has arrived. And between saying goodbye and meeting again, every flash that was sent must also come in. So the counts must tell how many birthdays the other one really had.",
      "She flies at 80% of light speed. By his clock she goes out for 5 years and comes back for 5. We first ask how often the flashes come in, and then we count them.",
    ] },
    { kind: "work", title: "How often a flash comes in", body: [
      "Watch from home while she moves away at 0.8. She sends one flash, and a year later by her own clock she sends the next. How long do we wait between the two?",
    ], lines: [
      { do: "1/√(1 − 0.8²) = 1/0.6 = 5/3", why: "Her clock runs slow by this factor. So 5/3 of our years pass between two of her flashes." },
      { do: "0.8 × 5/3 = 4/3 light-years", why: "In that time she gets farther off: speed times time." },
      { do: "4/3 years more on the way", why: "So the later flash has a longer way home, by 4/3 light-years. Light needs one year for each of them.", ask: "What does the longer way do to the later flash?" },
      { do: "5/3 + 4/3 = 9/3 = 3", why: "It was sent 5/3 years later and needs 4/3 years longer. Together: one flash arrives every 3 years." },
      { do: "Coming back: 5/3 − 4/3 = 1/3", why: "On the way back the distance shrinks instead. The later flash has a shorter way, so we take the 4/3 off. One flash every third of a year: three flashes arrive each year." },
    ], end: "For her it is the brother who moves, at the same 0.8, with a clock that runs slow by the same 5/3. As long as both move steadily, neither is special. So she must find the same two numbers for his flashes." },
    { kind: "work", title: "She counts his birthdays", body: [
      "She sits in the ship and counts the flashes from home. We need her own times for this, because she counts by her own clock.",
    ], lines: [
      { do: "5/(5/3) = 3 years out", why: "Each half of the trip takes 5 years by his clock. Hers runs slow by 5/3, so she travels out for 3 of her years." },
      { do: "3 years back", why: "The way home is just as long and just as fast." },
      { do: "On the way out: 3/3 = 1 flash", why: "One flash every 3 years, and the way out lasts 3 years." },
      { do: "On the way back: 3 × 3 = 9 flashes", why: "From the moment she turns, she flies toward the flashes. Three arrive each year, for 3 years.", ask: "And how many on the way back?" },
      { do: "1 + 9 = 10", why: "So he had 10 birthdays." },
    ], end: "He is 10 years older. That is what his own clock says too." },
    { kind: "work", title: "He counts her birthdays", body: [
      "Now he sits at home and counts the flashes from the ship. He gets one every 3 years while he sees her leaving, and three a year while he sees her coming. When does the one change into the other?",
    ], lines: [
      { do: "0.8 × 5 = 4 light-years", why: "So far away is she when she turns around, in his year 5." },
      { do: "5 + 4 = 9", why: "He sees her turn around only when the light of it reaches him. It needs 4 years for the 4 light-years. So the news comes in year 9." },
      { do: "Until then: 9/3 = 3 flashes", why: "For 9 years he gets a flash every 3 years." },
      { do: "After that: 1 year, 3 flashes", why: "She is home in year 10. So only one year is left, and in it he gets 3 more.", ask: "How long do the quick flashes last for him?" },
      { do: "3 + 3 = 6", why: "So she had 6 birthdays." },
    ], end: "She is 6 years older, and that is what her own clock says too." },
    { kind: "read", title: "Who waits for the news?", body: [
      "She counted 10 of his birthdays and he counted 6 of hers. Both agree on both numbers. No contradiction is left.",
      "Notice where the difference came from. Both see slow flashes first and quick flashes later. But she sees the change at half time, because she makes it. He has to wait for it. The news needs 4 years to reach him, and by then most of his ten years are over.",
    ] },
    { kind: "read", title: "Adding speeds", body: [
      "Walk forward at 5 km/h in a train going 100 km/h, and you pass the station at 105. So on a ship at 0.5, a probe fired forward at 0.6 should go at 1.1, faster than light. It does not. Let us see why.",
      "Plain adding comes from the old rule for the train. It takes for granted that the people on board have the same rulers and the same clocks as we have. The last lesson showed that they do not. So we must turn the ship's distance and the ship's time into ours before we may speak of a speed.",
      "In the last lesson we had a rule for that, the Lorentz rule. With c = 1 it says X = (x − v t)/√(1 − v²) and T = (t − v x)/√(1 − v²). It turns our numbers into the ship's. Now we need it the other way, from theirs to ours. For the crew we are the ones who move, backward. So we exchange small and large letters, and reverse the sign of v.",
    ] },
    { kind: "work", title: "How fast is the probe for us?", body: [
      "Say the ship moves at v, and the probe moves forward at w as measured on board. All speeds are shares of the speed of light, so c is 1. Large letters are the ship's, small ones are ours.",
    ], lines: [
      { do: "X = w T", why: "In the ship's time T the probe goes the distance X forward along the ship: speed times time." },
      { do: "x = (X + v T)/√(1 − v²)", why: "Our distance. The piece v T is the ship's own motion." },
      { do: "t = (T + v X)/√(1 − v²)", why: "Our time. The piece v X is there because clocks along the ship that agree for the crew do not agree for us." },
      { do: "x/t = (X + v T)/(T + v X)", why: "Speed is distance divided by time. Both have the same root below, and it cancels." },
      { do: "speed we see = (w + v)/(1 + w v)", why: "Put w T in the place of X: (w T + v T)/(T + v w T). Now T stands in every piece, so it cancels too. Only the two speeds are left." },
      { do: "(0.5 + 0.5)/(1 + 0.25) = 1/1.25 = 0.8", why: "Try it: a probe at 0.5 on a ship at 0.5. The product is 0.5 × 0.5 = 0.25.", ask: "Two times half the speed of light: what do you expect?" },
    ], end: "In words: add the speeds, then divide by 1 plus their product. In everyday units the product is w v/c², where c is the speed of light." },
    { kind: "read", title: "Slow things and light itself", body: [
      "Is plain adding wrong for the train, then? Put in 5 km/h and 100 km/h, which is about 1.4 and 28 meters a second. Their product is 39, and c² is 9 × 10¹⁶. So w v/c² is about one part in two thousand million million. So we divide by a number that is as good as 1, and plain adding is good enough.",
      "Now the other end. What if the thing fired is light itself? Then w = 1, and we get (1 + v)/(1 + v) = 1. Light goes at the speed of light for us as well, however fast the lamp comes at us. That is the second rule of the last lesson, and it had better come out.",
    ] },
    { kind: "read", title: "Light in flowing water", body: [
      "The rule had passed a test before anyone wrote it down. In water, light goes at only about 0.75 of its speed in empty space. In 1851 Hippolyte Fizeau sent light through flowing water. Plain adding says that the whole speed of the water should be added. He found that less than half of it was.",
      "For our rule the water is the ship, and the light in it is the probe. Let the water flow at 0.01, far faster than any real water, so that we can see something. The rule gives (0.75 + 0.01)/(1 + 0.75 × 0.01) = 0.76/1.0075 = 0.7543.",
      "Plain adding would give 0.76, the whole 0.01 more than in still water. The rule gives only 0.0043 more. For any small v it is 0.75 plus about 0.44 v: less than half the speed of the water is added. That fits what Fizeau found, more than fifty years before relativity.",
    ] },
    { kind: "work", title: "Going deeper: Where the 0.44 comes from", body: [
      "Light in water goes at w = 0.75, and the water flows at a small speed v. How much of v is added?",
    ], lines: [
      { do: "(0.75 + v)/(1 + 0.75 v)", why: "The rule, with these two speeds." },
      { do: "1/(1 + 0.75 v) ≈ 1 − 0.75 v", why: "Dividing by a number a little above 1 takes off the same small share. For v = 0.01: 1/1.0075 is 0.9926, and 1 − 0.0075 is 0.9925." },
      { do: "(0.75 + v)(1 − 0.75 v)", why: "So we can multiply instead of divide." },
      { do: "0.75 + v − 0.5625 v − 0.75 v²", why: "Multiply out. 0.75 × 0.75 is 0.5625. The last piece is a tiny number squared, so we may leave it out." },
      { do: "0.75 + 0.44 v", why: "1 − 0.5625 is 0.4375, about 0.44." },
    ], end: "Moving along with the water gives v, and the clocks that are out of step along the water take more than half of it back." },
    { kind: "try", title: "Try to beat light", body: ["The line across shows the speed of a probe as the crew measures it, from backward at light speed to forward at light speed. The height is the speed that we measure. Turn up the ship's speed and try to push the curve over 1."], demo: { plot: "addspeeds" },
      saw: "Plain adding runs off past 1. The real curve bends and always ends exactly at 1, because light goes at 1 for everybody. For small speeds the two lines lie together. That is why nobody noticed before." },
    { kind: "number", question: "A ship passes us at 0.5 of light speed and fires a probe forward at 0.6, as measured on board. What share of light speed do we measure for the probe?", answer: 0.846, unit: "of light speed", hint: "(0.6 + 0.5) divided by (1 + 0.6 × 0.5).", why: "1.1 ÷ 1.3 = 0.846. Fast, and still safely below 1." },
    { kind: "read", title: "Speeds to the side", body: [
      "Now let the crew throw a ball straight across the ship, at right angles to its flight, at speed w. How fast does it go across for us?",
      "Widths to the side do not shrink. That was the story of the two sticks. So we and the crew agree on how far across it went. But the ship's clocks run slow for us, so for us the trip took longer. Same distance, more time: the speed across is only w √(1 − v²).",
      "With numbers: the ball crosses 10 meters in 1 second by the ship's clock, so w is 10 meters a second. The ship goes at 0.6. For us these 10 meters take 1.25 seconds, and 10/1.25 is 8 meters a second. That is 10 times the root, 0.8.",
      "To us, everything on a fast ship seems to move sideways in slow motion. We need this in a moment.",
    ] },
    { kind: "work", title: "A throw at a slant", body: [
      "What about a throw at a slant? Split its speed into a part a along the ship and a part b across. In the ship's time T the ball gets X = a T along and Y = b T across.",
    ], lines: [
      { do: "Along: (a + v)/(1 + a v)", why: "The part along follows the rule you know." },
      { do: "Across, our distance: b T", why: "To the side we and the crew agree." },
      { do: "Our time: (T + v a T)/√(1 − v²)", why: "The rule for the time, with X = a T. The ball's place along the ship shifts our reading of the time. That is the new thing in a slanted throw." },
      { do: "T (1 + a v)/√(1 − v²)", why: "Take T out in front." },
      { do: "Across: b √(1 − v²)/(1 + a v)", why: "Divide the distance by the time. T cancels, and the root comes up to the top." },
      { do: "a = 0: b √(1 − v²)", why: "Test it on a throw straight across. Then nothing goes along, the bottom is 1, and we are back at slow motion." },
    ], end: "So the part across is slowed as before, and it is also divided by the same 1 + a v. With these two rules you can add speeds in any direction." },
    { kind: "ask", question: "The ship flies at speed v, and the crew shines a light straight across it. For the crew it goes across at 1, the speed of light. How fast does that light go for us?", answer: 2, options: [
      { text: "Faster than 1, because the ship's motion is added to it", why: "It does move forward with the ship at v. But its speed across is no longer 1 for us. Work out both parts before you add." },
      { text: "Slower than 1, because sideways motion looks slow", why: "The part across is slower, only √(1 − v²). But the light also moves forward with the ship. You left that part out." },
      { text: "Exactly 1", why: "Right. Forward it goes at v, and across at √(1 − v²). By Pythagoras the square of the whole speed is v² + (1 − v²) = 1. The direction changes, the speed does not. This is the slanted light of the light clock again." },
    ] },
    { kind: "read", title: "Newton's momentum does not add up", body: [
      "Now we find out why the momentum of the last lesson has its root. All we need is a crash and the slow motion to the side.",
      "Two equal balls rush past each other and just graze. Look down on them from above. One flies to the right, the other to the left, along two lines so close together that the balls touch in passing. Besides, each one drifts a little across, toward the other. This speed across is w, so small that w alone makes no difference worth counting to clocks or lengths.",
      "In the graze each one bounces back across at the same small speed. Everything is the same for both. Turn the picture half around, and you cannot tell which ball is which.",
      "Ride along beside the first ball. For you it does not fly along at all. It only comes across at w, touches, and goes back at w. The other ball rushes by at speed v.",
    ] },
    { kind: "work", title: "Count the momentum across", body: [
      "We take momentum as Newton did, mass times speed, and count only the part across the track. The rule says: what one ball gains, the other must lose.",
    ], lines: [
      { do: "First ball: m w before, −m w after", why: "It comes across at w and goes back at w, the other way." },
      { do: "Change: 2 m w", why: "From m w down to zero, and from zero to −m w. That is m w twice." },
      { do: "Second ball, for its own rider: w", why: "Someone riding beside that one would see it come across at w. The two balls are alike in everything, so the two riders must see the same." },
      { do: "Second ball, for you: w √(1 − v²)", why: "But that ball and its rider rush past you at v. For you all that moves sideways over there goes in slow motion, by the root.", ask: "How fast does that ball come across for you?" },
      { do: "Change: 2 m w √(1 − v²)", why: "Its speed across is turned around as well, so again it counts twice." },
      { do: "At v = 0.8: 2 m w and 1.2 m w", why: "The root is √(1 − 0.64) = 0.6, and 2 × 0.6 is 1.2. The two should be equal and opposite. They are not." },
    ], end: "So either momentum is not conserved, or “mass times speed” is not quite what momentum is." },
    { kind: "work", title: "One change repairs it", body: [
      "We would rather keep the law and change the formula. What must the momentum of the fast ball be, so that the books balance?",
    ], lines: [
      { do: "2 m w √(1 − v²) × 1/√(1 − v²) = 2 m w", why: "Give the fast ball a momentum that is larger by 1/√(1 − v²). The root cancels, and the two changes are equal. At v = 0.8: 1.2/0.6 = 2." },
      { do: "First ball: nothing changes", why: "Should it not get the same factor? It does, with its own speed. That is only the tiny w, so its factor is 1." },
      { do: "The whole arrow gets longer", why: "So far this was the part across. But momentum points the way the thing goes. If the part across is larger by this factor and the part along were not, the arrow would point somewhere else. So the whole arrow is larger." },
      { do: "p = m v/√(1 − v²/c²)", why: "Now with v in everyday units again. This is the momentum of anything." },
    ], end: "In words: mass times velocity, times the same stretch as for clocks. Experiments with fast particles confirm it very precisely." },
    { kind: "read", title: "Why you cannot catch light", body: [
      "Force is still the rate at which momentum changes. Push steadily, and momentum grows steadily, without limit.",
      "But look at the formula. When v comes near c, the bottom goes toward zero, so a huge momentum needs only a speed a little closer to c. Each push adds less and less speed.",
      "Many books put this in other words: the mass grows with the speed, as m/√(1 − v²/c²). The object gets harder and harder to speed up. That is a fair way to say it. Most physicists today keep the word mass for the mass at rest, which never changes, and we do that here.",
    ] },
    { kind: "read", title: "A billiard table shows it too", body: [
      "When a ball hits an equal one at rest, off center, the two fly apart at a right angle. Players know it. And Newton's rules say so. Let v be the speed before, and v₁ and v₂ the speeds after.",
      "Momentum: the masses are equal, so the arrow v is the arrows v₁ and v₂ laid tip to tail. The three make a triangle. Energy: the balls are hard, and next to nothing is lost in the bounce. So ½ m v² = ½ m v₁² + ½ m v₂², and without the ½ m that is v² = v₁² + v₂². This is Pythagoras. So the triangle has a right angle, and it lies between v₁ and v₂.",
      "Now shoot a proton at 99.6% of light speed at a proton at rest. If they share the motion evenly, Newton would send each one off at 45 degrees, 90 degrees between them. They fly apart at only about 44 degrees. The formula for momentum gives just that. If you want to see how, there is a place for it later, when we have the energy to go with it.",
    ] },
    { kind: "work", title: "What a small push gives", body: [
      "A new momentum needs a new energy. How do we find it? We ask what a small push does, because a push gives a thing both momentum and energy.",
      "Take a thing that moves at v, and push it forward with the force F for a tiny moment.",
    ], lines: [
      { do: "energy gained = F × distance", why: "That is the work done, from the lesson on work." },
      { do: "momentum gained = F × time", why: "Force is the momentum gained in each second." },
      { do: "energy gained/momentum gained = distance/time = v", why: "Divide one by the other, and the force drops out. Distance divided by time is the speed." },
      { do: "energy gained = v × momentum gained", why: "Multiply over. This has to hold for every small push, slow or fast." },
      { do: "5 × 1 = 5 joules", why: "Try it. Push a heavy cart that rolls at 5 m/s with 10 N for a tenth of a second. It gains 10 × 0.1 = 1 kg·m/s of momentum. In that time it rolls half a meter, so the push does 10 × 0.5 = 5 joules of work." },
    ], end: "So we look for a formula for the energy that grows in just this way when the momentum is the new one." },
    { kind: "work", title: "Where E = mc² comes from", body: [
      "A small push must give v times as much energy as momentum. Which formula for the energy grows in just this way? The last lesson had a hint, from small speeds: E = m c²/√(1 − v²/c²). Let us try it.",
      "Both E and p have the speed hidden under a root. It would be good to have a line that joins them without the speed. So we square both and compare.",
    ], lines: [
      { do: "E² = m² c⁴/(1 − v²/c²)", why: "Square the top and the bottom. c² squared is c⁴, and the root goes away." },
      { do: "(p c)² = m² v² c²/(1 − v²/c²)", why: "The same with p times c. The c is there so that both are energies." },
      { do: "E² − (p c)² = (m² c⁴ − m² v² c²)/(1 − v²/c²)", why: "Subtract. The bottoms are the same, so we only take one top from the other." },
      { do: "Top: m² c⁴ (1 − v²/c²)", why: "Take m² c⁴ out in front. Check the second piece: c⁴ times v²/c² is v² c²." },
      { do: "E² − (p c)² = m² c⁴", why: "The same bracket stands above and below. It cancels. There is no speed left in it.", ask: "What happens to the bracket now?" },
      { do: "1.25² − 0.75² = 1.5625 − 0.5625 = 1", why: "Try it with m = 1, c = 1 and v = 0.6. The root is 0.8, so E = 1/0.8 = 1.25 and p = 0.6/0.8 = 0.75." },
    ], end: "So E² is (p c)² plus a number that never changes, however fast the thing goes." },
    { kind: "read", title: "Energy as the long side of a triangle", body: [
      "That line is Pythagoras again. Draw a right-angled triangle with the short sides m c² and p c. Then E is the long side.",
      "The side m c² never changes. The side p c is zero while the thing is at rest, and every push makes it longer. Then the long side gets longer too, but not by as much.",
      "By how much, then? Here is the test. A push demands that the energy gained is v times the momentum gained, no more and no less. Let us see whether the triangle does that.",
    ] },
    { kind: "work", title: "Put the formula to the test", body: [
      "Give a small push. The momentum grows by a small bit q, and the energy by a small bit e. Is e equal to v times q, as every push demands?",
    ], lines: [
      { do: "E² grows by 2 E e", why: "The new energy, squared, is (E + e)² = E² + 2 E e + e². The e² is too tiny to matter. With E = 10 and e = 0.001, 2 E e is 0.02 and e² is 0.000001. The smaller the push, the less it counts." },
      { do: "(p c)² grows by 2 p c² q", why: "In the same way. It is c² times the growth of p², which is 2 p q." },
      { do: "2 E e = 2 p c² q", why: "These two must be equal, because E² and (p c)² differ only by a number that never changes." },
      { do: "e = (p c²/E) q", why: "Divide by 2 E, to get the energy gained by itself." },
      { do: "p c²/E = v", why: "Now divide the formula for p c² by the one for E. On top m v c², below m c², and both have the same root. Everything cancels but v." },
      { do: "e = v q", why: "So the energy gained is v times the momentum gained." },
    ], end: "That is exactly as pushing demands, at every speed. So E = m c²/√(1 − v²/c²) is the energy that goes with the new momentum." },
    { kind: "read", title: "Energy while doing nothing", body: [
      "Put v = 0 in that formula. The root is 1, and E is not zero. It is",
      "E = m c²",
      "An object at rest already has energy, only because it has mass.",
      "Is Newton's movement energy still in there? When v is small, 1/√(1 − v²/c²) is very nearly 1 + ½ v²/c². We found that in the last lesson. Try it at a tenth of light speed: the exact number is 1.00504 and the short rule gives 1.005. Multiply by m c² and you get m c² + ½ m v².",
      "There is the old ½ m v², sitting on top of a huge store that nobody had noticed because it never changed.",
    ] },
    { kind: "read", title: "Is the store real?", body: [
      "Be careful, though. Our pushing argument tells us only how energy changes. Add the same number to every energy, a million joules say, and all the changes stay as they were. It is the same with heights: whether you count from the floor or from the sea, one stair is just as high.",
      "So the argument cannot show that the m c² of a thing at rest is real, and not just a number that comes along. For that, some mass must be seen to come or go. We will do that soon, with two lumps of clay.",
      "First let us see what the new energy means for speed.",
    ] },
    { kind: "try", title: "Pay for speed", body: ["Here you pay with energy, measured in units of the object's own m c². See how much speed you get for it, by Newton's rule and in fact."], demo: { plot: "speedcost" },
      saw: "At first the two curves agree. Then Newton's climbs past light speed and the real one bends over. A movement energy of 1 m c² buys 0.866 of light speed. You can check that. With the 1 m c² it has at rest, the thing has 2 m c² in all. So the root is 1/2, v² is 1 − 1/4 = 0.75, and the root of 0.75 is 0.866. Ten times as much brings you to only 0.996. In the 1960s this was tested directly, by timing electrons over a measured path. The real curve won." },
    { kind: "ask", question: "An electron is already at 99.99% of light speed. You double its energy. What happens to its speed?", answer: 1, options: [
      { text: "It doubles", why: "That would take it past the speed of light." },
      { text: "It goes up by a tiny amount, still below light speed", why: "Right. It goes from 99.99% to about 99.9975%. Nearly all the new energy shows up as momentum, not speed." },
      { text: "Nothing at all changes", why: "It does gain a little speed, and it doubles its momentum." },
    ] },
    { kind: "read", title: "Heat has mass", body: [
      "Now let us make some mass. Two equal lumps of clay fly at each other at the same speed v, hit and stick. The big lump sits still. What is its mass?",
      "Two lumps of 1 kilogram make 2 kilograms, you would say. We will not take that for granted. We let momentum decide.",
      "In the crash itself there is not much to see: the total momentum is zero before and zero after, whatever the mass is. So we use the old trick with the train. Watch the crash while you drift slowly past, at right angles to it, at a small speed s. For you every piece also moves sideways at s, and so there is some momentum to compare.",
    ] },
    { kind: "work", title: "Weigh the big lump", body: [
      "We count only the sideways momentum, for you who drift past.",
    ], lines: [
      { do: "One small lump: m s/√(1 − v²/c²)", why: "Momentum is mass times velocity times the stretch, and the sideways part of the velocity is s. The stretch belongs to the whole speed of the lump, and that is v. The tiny s adds next to nothing to it." },
      { do: "Both: 2 m s/√(1 − v²/c²)", why: "They drift the same way for you, so the two add up. The parts toward each other cancel." },
      { do: "The big lump: M s", why: "It has only the slow drift s, so its stretch is 1. M is the mass we are after." },
      { do: "M s = 2 m s/√(1 − v²/c²)", why: "Momentum must be the same before and after." },
      { do: "M = 2 m/√(1 − v²/c²)", why: "s is on both sides and cancels." },
    ], end: "The root is less than 1, so M is more than 2 m. The big lump has more mass than the two small ones had at rest!" },
    { kind: "work", title: "What was added?", body: [
      "The big lump has the mass M = 2 m/√(1 − v²/c²), and that is more than 2 m. What was added? The lumps came in with movement energy, and it has become heat. How much was it?",
    ], lines: [
      { do: "m c²/√(1 − v²/c²) − m c²", why: "For each lump: all the energy it has, less the part it would have at rest. That is its movement energy." },
      { do: "2 m c²/√(1 − v²/c²) − 2 m c²", why: "For the two together." },
      { do: "M c² − 2 m c²", why: "Look at the first piece. 2 m divided by the root is M." },
      { do: "movement energy = (M − 2 m) c²", why: "Take c² out in front." },
      { do: "extra mass = movement energy/c²", why: "Divide by c². M − 2 m is the mass that was added." },
    ], end: "So the extra mass is exactly the movement energy divided by c². Put another way: add up m c²/√(1 − v²/c²) for every piece, and the total is the same before and after. This is the old law of conservation of energy, with mass now inside it." },
    { kind: "read", title: "Any energy at all", body: [
      "We never asked what the clay is made of, or what happens to the energy inside it. So it works for any energy inside a thing. A hot cup of coffee has more mass than the same cup cold, and a wound-up spring more than a loose one.",
      "For the coffee it is less than a millionth of a milligram, because c² is such a huge number. No scale will show it.",
      "And here is what we were missing. Mass has come, out of nothing but energy, and the price was exactly c² for each kilogram. So the m c² of a thing at rest is no empty number. Soon we will also see mass go, and once even all of it.",
    ] },
    { kind: "number", question: "Two lumps, 1 kg each, meet head-on, each at 0.6 of light speed, where √(1 − v²/c²) = 0.8. They stick, and nothing escapes, not even heat. What is the mass of the big lump?", answer: 2.5, unit: "kg", hint: "Each lump counts for 1 ÷ 0.8 kg.", why: "2 × 1.25 = 2.5 kg. Two kilograms of clay and half a kilogram of heat. Such a lump would really burst into something far hotter than a star. Once the heat has all leaked out, 2 kg are left." },
    { kind: "number", question: "How many joules are in 1 kg of matter? Use c = 300,000,000 m/s and answer in units of 10¹⁶ J.", answer: 9, unit: "× 10¹⁶ J", hint: "c² = 9 × 10¹⁶.", why: "1 × 9 × 10¹⁶ J. That is about what a large power plant makes in three years." },
    { kind: "ask", question: "The Sun shines by turning hydrogen into helium. Where does the light's energy come from?", answer: 0, options: [
      { text: "The helium weighs slightly less than the hydrogen it came from", why: "Right. About 0.7% of the mass is missing. It left as light and heat. The Sun gets about 4 million tonnes lighter every second." },
      { text: "The hydrogen burns in oxygen", why: "There is not nearly enough oxygen, and burning would have run out long ago." },
      { text: "Energy is created in the core", why: "Energy is not created. Weigh what goes in and what comes out." },
    ] },
    { kind: "read", title: "Weigh first, understand later", body: [
      "This is where E = m c² is so useful. Suppose a uranium nucleus splits. How much energy comes out? You do not need to know what goes on inside. Weigh the uranium, weigh the pieces, and the difference times c² is the answer.",
      "The pieces come out about one thousandth lighter. So of one kilogram of uranium a little less than one gram is missing. A whole gram would be 0.001 × 9 × 10¹⁶ = 9 × 10¹³ joules. Splitting one kilogram gives about 80 million million joules, which is 8 × 10¹³. That is millions of times more than burning a kilogram of coal, which gives about 30 million.",
      "People could work out the energy from the weights before anyone had set it free on a large scale.",
    ] },
    { kind: "read", title: "Can we get all of it?", body: [
      "The formula does not say how to get the energy out. A stone has just as much energy for each kilogram, and it lies there quietly. Nobody knows a practical way to release all of it.",
      "Nature does it when matter meets antimatter. Every charged particle has a partner with the same mass and the opposite charge. When an electron meets its partner, both can vanish, and all of the m c² flies off as light.",
    ] },
    { kind: "read", title: "Two lines worth keeping", body: [
      "Two results are worth keeping. The first we have already, and only bring p c over to the other side:",
      "E² = (p c)² + (m c²)²",
      "For the second, put the formulas for p and E side by side: p = m v/√(1 − v²/c²) and E = m c²/√(1 − v²/c²). They are the same but for v in the one and c² in the other. So take E, multiply by v and divide by c²:",
      "p = E v/c²",
      "In words, momentum is energy times speed, divided by c². For slow things E is nearly m c², and you are back at m v.",
      "What is so good about these two? With them you can go from energy to momentum to speed and back, and never touch the root.",
    ] },
    { kind: "work", title: "Going deeper: Back to the two protons", body: [
      "On a billiard table the two balls fly apart at 90 degrees. Fast protons do not. A proton at 99.6% of light speed hits a proton at rest, and they share the motion evenly. At what angle do they fly apart?",
      "We count energy in units of m c² and momentum in units of m c. Then the first line is E² = p² + 1.",
    ], lines: [
      { do: "E = 11.2 and p = 11.15", why: "For the fast proton E is 1/√(1 − 0.996²) = 11.2. Its momentum comes from the second line, with c = 1: 11.2 × 0.996 = 11.15." },
      { do: "Each one after: (11.2 + 1)/2 = 6.1", why: "The proton at rest has the energy 1. Together that is 12.2, and they share it evenly." },
      { do: "p of each: √(6.1² − 1) = 6.02", why: "The first line, solved for p." },
      { do: "Forward part of each: 11.15/2 = 5.575", why: "The two forward parts must add up to the momentum before. The parts to the side are opposite and cancel." },
      { do: "cos of the angle: 5.575/6.02 = 0.926", why: "The forward part of an arrow is its length times the cosine of the angle to the forward direction. A cosine of 0.926 belongs to 22 degrees." },
      { do: "22 + 22 = 44 degrees", why: "One goes off to each side." },
    ], end: "Newton says 90 degrees, and people measure 44. The faster the first proton, the narrower the two fly." },
    { kind: "read", title: "Particles with no mass", body: [
      "Now ask a strange question. Could a thing have no mass at all? Put m = 0 into the first line. Then E² = (p c)², and so",
      "E = p c",
      "Now the second line, p = E v/c². Put p c in the place of E, and it says p = p v/c. If there is any momentum at all, that is true only if v/c is 1, so v = c.",
      "So it can carry energy and momentum, but it must go at the speed of light, always. It can never rest or be a little slow.",
      "The particles of light, called photons, are like this. When a photon loses energy it does not slow down. It becomes redder. The color says how much energy a photon has: blue ones have more, red ones less.",
    ] },
    { kind: "read", title: "Which particles have none?", body: [
      "How do we know which particles are like this? Only by measuring.",
      "For a long time neutrinos, which pour out of the Sun, were also thought to have no mass. Around the year 2000 experiments showed that they change from one kind into another on the way, and that needs mass. Here is the idea. A clock that moves at the speed of light would stand still, since γ has no limit there. For a thing without mass no time passes at all, and it could not change on the way.",
      "The mass of the neutrino is tiny, less than a millionth of the electron's, and nobody has yet managed to weigh it.",
    ] },
    { kind: "try", title: "Turn the mass down to nothing", body: ["The curve shows the energy of a particle for each momentum. The straight line is for light. Lower the mass, then raise the momentum, and watch the speed."], demo: { plot: "massshell" },
      saw: "With no momentum, the energy is just the mass. As the momentum grows, the curve bends toward the line for light, and the mass matters less and less. With mass 0 the curve is the line, and the speed is 1 at every energy." },
    { kind: "read", title: "One particle becomes two", body: [
      "Physicists measure tiny energies in MeV: the energy an electron gains from a million volts. (A flashlight battery has one and a half.) It is 1.6 × 10⁻¹³ joules. For single particles a joule is far too large a unit.",
      "They give masses the same way, as the energy m c². So “the electron has 0.511 MeV” means: that much energy comes out if all of its mass turns into light. A particle called the neutral kaon has 498 MeV. A pion has 140.",
      "A kaon at rest can break up into two pions. We ask how fast they fly, and we use nothing but energy and momentum.",
    ] },
    { kind: "work", title: "How fast do the two pions fly?", body: [
      "A kaon with 498 MeV sits still and breaks up into two pions of 140 MeV each.",
    ], lines: [
      { do: "Momentum: 0 before, 0 after", why: "The kaon was at rest. So the pions fly off back to back with equal momentum, and since they are alike, with equal speeds." },
      { do: "498/2 = 249 MeV for each", why: "The total energy stays the same, and two pions of equal speed have equal energy. Then each must take half. Of this, 140 is its mass, and the rest is motion." },
      { do: "(p c)² = 249² − 140²", why: "From E² = (p c)² + (m c²)², with m c² on the other side.", ask: "We know E and m c² of a pion. Which line gives us its momentum?" },
      { do: "62,001 − 19,600 = 42,401", why: "Work out the squares." },
      { do: "p = 206 MeV/c", why: "The root of 42,401 is 206. That is p c in MeV, so p is 206 MeV divided by c. Physicists write it just so and leave the c there." },
      { do: "v = 206/249 = 0.83 of light speed", why: "The second line, p = E v/c², says that v/c is p c divided by E." },
    ], end: "We found all of this without knowing anything about the forces." },
    { kind: "read", title: "Were the pions inside all along?", body: [
      "Does this mean that two pions were sitting inside the kaon? No. The same kind of kaon can also end as three pions, or as other things.",
      "Mass is not a count of the parts inside. What stays the same is the total energy.",
    ] },
    { kind: "number", question: "A neutral kaon at rest has 498 MeV. It breaks into two pions of 140 MeV each. How much movement energy does each pion get?", answer: 109, unit: "MeV", hint: "The pions' masses use up 280 of the 498. Share out the rest.", why: "498 − 280 = 218, and half of that is 109 MeV. Nearly half of the kaon's mass has turned into motion." },
    { kind: "ask", question: "To make new heavy particles, physicists smash two beams into each other head-on. Why not shoot one beam at a block of metal, which is far easier?", answer: 0, options: [
      { text: "The new particles would have to carry on the momentum, and that ties up most of the energy", why: "Right. With one beam there is momentum before the crash, so afterward everything must still be moving. In a head-on crash of equal beams the total momentum is zero, and all of the energy can become mass. To match the largest collider with one beam and protons at rest, each proton would need about 14,500 times the energy." },
      { text: "Head-on, the beams meet at twice the speed of light", why: "Use the rule for adding speeds. Seen from one beam, the other still comes at less than light speed." },
      { text: "In a block of metal energy is not conserved", why: "Energy is conserved in both cases. The question is how much of it is free to become mass." },
    ] },
    { kind: "read", title: "How little we put in", body: [
      "Look at how little we put in. We believed that steady motion cannot be detected, that light has one speed, and that momentum is conserved. The rest was careful bookkeeping, and it ended in the light of the Sun.",
      "Every one of these steps has been checked with fast particles, day after day.",
    ] },
    { kind: "read", title: "What we do not know", body: [
      "But E = m c² does not tell us why the electron has the mass it has, or why the proton is 1836 times heavier.",
      "Most of a proton's mass is the energy of the things moving about inside it. That much is understood. It is the clay again, with heat inside.",
      "The electron is different. Today's theory says it gets its mass from the Higgs field, which fills all space, and the particle that goes with this field was found in 2012. But the theory does not say how strongly each kind of particle feels the field. That has to be measured. Nobody knows how to work it out.",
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
