import type { Lesson } from "../types";

export const LESSON: Lesson = {
  slug: "special-relativity", title: "Special relativity", question: "Why do moving clocks run slow?", minutes: 98,
  description: "Learn special relativity from the ground up: the light clock, shrinking lengths, simultaneity, the Lorentz transformation and mass as energy.",
  steps: [
    { kind: "read", title: "The train with the blinds down", body: [
      "Sit in a smooth, steadily moving train with the blinds down. You pour tea, bounce a ball and play table tennis. Everything goes as it would at home. Can you find out, without looking outside, that you are moving? Nobody ever has. (Steadily means at one speed and in a straight line. When the train brakes or takes a bend, you feel it.)",
      "This is the principle of relativity: the laws of physics are the same for everyone who moves steadily in a straight line.",
    ] },
    { kind: "ask", question: "On a train moving at a steady 80 m/s, you toss an apple straight up. It is in the air for 1 second. Where does it come down?", answer: 2, options: [
      { text: "80 meters behind you", why: "That would be so if the apple lost its forward motion on leaving your hand. Nothing took it away." },
      { text: "A little behind you", why: "Not even a little. The air in the carriage moves along too, and nothing pushes the apple back." },
      { text: "In your hand", why: "Right. Apple, hand and air all share the 80 m/s. Seen from the track the apple flies along a wide arch, and your hand keeps up with it." },
    ] },
    { kind: "work", title: "From the platform to the train", body: [
      "Newton's laws agree that nobody on such a train can tell that it moves. To see why, we need the rule that turns what you write down on the platform into what the passengers write down.",
      "A train passes you at 30 m/s. As its tail goes by, everybody sets their watch to 0. You measure every distance along the track from where you stand, and call it x. The passengers measure from the tail of their train, and call it X. A bird flies along the track. After 10 seconds it is at x = 400 m. What is its X?",
    ], lines: [
      { do: "X = 400 − 30 × 10 = 100 m", why: "In 10 seconds the tail of the train has gone 30 × 10 = 300 m. So the bird is 100 m ahead of the tail." },
      { do: "X = x − v t", why: "The same for a thing at the distance x at the time t, and a train of speed v. We take away the stretch v t that the train has covered." },
      { do: "T = t", why: "The time that the passengers write down is the same as yours, it seems. That looks so natural that we would hardly think of writing it down. Keep an eye on this line." },
      { do: "40 − 30 = 10 m/s", why: "In each second x grows by 40 m and the tail moves up by 30 m. So the two velocities differ by v, the speed of the train. And v is steady. If the bird speeds up to 42 for you, it speeds up to 12 for them. Both of you see it gain 2 m/s, so the accelerations are the same.", ask: "The bird flies at 40 m/s for you. How fast is it for the passengers?" },
      { do: "F = m a, on both sides of the window", why: "For Newton, the push of the wings and the mass of the bird do not depend on who looks on. Neither does the acceleration. So if his law is right on the platform, it is right on the train." },
    ], end: "So nothing that obeys Newton's laws can tell the passengers that they move." },
    { kind: "read", title: "Light does not fit", body: [
      "In the 1860s James Clerk Maxwell put the laws of electricity and magnetism together. Together they predicted something new: waves of electricity and magnetism that travel on their own, at one definite speed, 300,000 kilometers a second. People had already measured how fast light goes, and it was just this speed. So light is such a wave. Its speed is called c.",
      "But a speed compared with what? You walk through a train at 5 km/h compared with its floor. If the train does 100 km/h, you go at 105 compared with the station. Maxwell's laws give one number, and do not say for whom.",
      "The first thing that comes to mind is the lamp that sent out the light.",
    ] },
    { kind: "read", title: "Compared with the lamp?", body: [
      "Throw a ball forward from a train, and the speed of the train is added to it. Does light get such an extra push when the lamp is moving?",
      "No, say Maxwell's laws. A wave that has left its source no longer cares how the source moves. Sound in air is like that too. The horn gives the air a shake, and the air passes it along at its own pace.",
      "And the sky agrees. Many stars come in pairs that circle each other, so half of the time such a star comes toward us, and half of the time it goes away. Suppose a moving star did give its light an extra push. Then light sent while it comes would be a little faster than light sent earlier, while it went away. On the very long way to us it would overtake that light, and the orbit would look scrambled. The orbits we see are tidy.",
    ] },
    { kind: "work", title: "Going deeper: Would light overtake light?", body: [
      "Take a pair of stars 100 light-years away. A light-year is the distance light covers in one year. The two stars go around each other once a week, and one of them moves at 30 kilometers a second.",
      "Suppose, for a moment, that its light does get the speed of the star as an extra push. When would the light arrive? We count the days from the moment when light sent on day 0 should have come.",
    ], lines: [
      { do: "30/300,000 = 1/10,000", why: "The push, compared with the speed of light. It makes the light faster or slower by one part in ten thousand." },
      { do: "36,500/10,000 = 3.65 days", why: "Without a push the light needs 100 years, which is 36,500 days. If it goes faster by one part in ten thousand, it needs less time by the same small share." },
      { do: "Sent while going away: day 3.65", why: "The star moves away, so this light is slower. Say it was sent on day 0. Then it comes 3.65 days late." },
      { do: "Sent while coming: 3.5 − 3.65 = −0.15", why: "Half a week later, on day 3.5, the star has gone halfway around and comes toward us. That light starts 3.5 days later, but it wins 3.65 days on the way.", ask: "The light sent half a week later is faster. When does it arrive?" },
    ], end: "The light that was sent later would arrive first. We would see such a star in several places of its path at once. Nobody ever has." },
    { kind: "read", title: "A sharper test", body: [
      "A sharper test was made in 1964 at CERN, the great particle laboratory near Geneva. Particles called pions, moving at 99.975% of light speed, broke up into light.",
      "Here the pion is the moving lamp. If it gave its light a push, the light sent straight ahead would go at nearly 2 c. It did not go at nearly 2 c. It went at c. So c is not the speed compared with the lamp.",
    ] },
    { kind: "read", title: "Compared with something that fills space?", body: [
      "Sound has its speed compared with the air. Most physicists supposed that light travels in the same way through some thin stuff filling all space, the ether, and that c is its speed through the ether.",
      "Then whoever moves through the ether would find another speed. Chase a flash of light at speed v. After a time t the flash is at c t and you are at v t, so by the rule above it is at X = c t − v t for you. In each second it gets away from you by only c − v.",
      "So an experiment with light, done inside the train with the blinds down, would show that you were moving. The principle of relativity would hold for balls and tea, but not for light.",
    ] },
    { kind: "read", title: "A wind that we should feel", body: [
      "On a still day, hold your hand out of a moving car, and you feel a wind, because you rush through the air. The Earth goes around the Sun at 30 kilometers a second. So if there is an ether, we should feel an ether wind.",
      "That is only one ten-thousandth of the speed of light, too little to time directly. But in a race between two beams of light we only need to see which one comes in later. How such a race works is easier to see on a river.",
    ] },
    { kind: "number", question: "First, a race on a river. A boat makes 5 km/h through the water, and the river flows at 3 km/h. The boat goes 8 km upstream and 8 km back. How many hours does it take?", answer: 5, unit: "hours", hint: "Upstream it makes 5 − 3 = 2 km/h over the ground. Downstream it makes 5 + 3 = 8 km/h.", why: "8 ÷ 2 = 4 hours up and 8 ÷ 8 = 1 hour down, 5 in all. A trip straight across and back over the same distance is quicker. The boat must aim partly upstream, which leaves √(5² − 3²) = 4 km/h, so 16 km take 4 hours. The two trips never tie while the river flows." },
    { kind: "read", title: "Straight across the river", body: [
      "Where does the 4 km/h for the trip across come from? In each hour the boat makes 5 km through the water, and the river carries it 3 km down. To come out straight across, 3 of its 5 km must point upstream.",
      "Upstream and straight across are at right angles. So the 3 km and the part across are the short sides of a right-angled triangle, and the 5 km through the water are its long side. By Pythagoras",
      "5² = 3² + (across)²",
      "Take 9 away from 25, and 16 is left. Its root is 4. So the boat gets 4 km across in each hour, both ways.",
      "And why does the trip along the river lose? The slow part, upstream, lasts so much longer than the fast one.",
    ] },
    { kind: "read", title: "The race of two light beams", body: [
      "Albert Michelson and Edward Morley ran this race with light in 1887. A half-silvered mirror, which lets half of the light through and turns the other half aside, split a beam in two. One half went along the supposed wind and back, the other went across it and back, over arms of equal length L with a mirror at the end. Then the halves met again.",
      "How long should each trip take? We work it out as for the boat. Now light is the boat, and c is its speed through the ether, like the 5 km/h. The ether wind is the river, with the speed v, like the 3 km/h. L is one way, like the 8 km.",
    ] },
    { kind: "work", title: "Along the wind and back", body: [
      "First the beam that goes along the wind. Seen from the ether, the light always goes at c. But the mirrors move.",
    ], lines: [
      { do: "Out: L/(c − v)", why: "The far mirror runs away from the light at v. So the light gains on it by only c − v in each second. Upstream it was 8/(5 − 3)." },
      { do: "Back: L/(c + v)", why: "Now the mirror at home comes to meet the light. The gap closes by c + v in each second. Downstream it was 8/(5 + 3)." },
      { do: "(L (c + v) + L (c − v))/((c − v)(c + v))", why: "To add two fractions they need the same bottom. So we multiply the first one by c + v above and below, and the second one by c − v. That changes neither of them." },
      { do: "2 L c/(c² − v²)", why: "Multiply out. On top L v and −L v cancel, and L c is there twice. Below, c v and −v c cancel." },
      { do: "(2 L/c)/(1 − v²/c²)", why: "Divide the top and the bottom by c². Now 2 L/c stands by itself. That is the time with no wind at all. For the boat it is 16/5 = 3.2 hours, and 3.2/(1 − 9/25) = 3.2/0.64 gives our 5 hours back." },
    ], end: "The wind makes the trip along longer, because we divide by 1 − v²/c², a number a little below 1." },
    { kind: "work", title: "Across the wind and back", body: [
      "Now the other beam. Its mirror stands off to the side, at the distance L, and it moves on while the light is on its way. So the light must go along a slant to hit it. Call the time for half of the trip t.",
    ], lines: [
      { do: "Slant: c t. Sideways: v t", why: "In the time t the light goes c t, and the mirror moves v t. With the distance L across they make a right-angled triangle, and the slant is its long side." },
      { do: "(c t)² = L² + (v t)²", why: "Pythagoras: the square on the long side is the two others together." },
      { do: "t² (c² − v²) = L²", why: "We want t. So bring (v t)² over to the left. Now both pieces there have t² in them, and we take it out in front of a bracket." },
      { do: "t = L/√(c² − v²) = (L/c)/√(1 − v²/c²)", why: "Divide by the bracket and take the square root. Then take c² out of the bracket. Its root is c, and that goes under the L." },
      { do: "(2 L/c)/√(1 − v²/c²)", why: "The way back is just the same, so we double it. For the boat: 3.2/√0.64 = 3.2/0.8 = 4 hours, as before." },
    ], end: "So the trip across is divided only by the root of 1 − v²/c². The root of a number below 1 lies closer to 1, as 0.8 does compared with 0.64. So the along trip should take longer." },
    { kind: "read", title: "What they saw", body: [
      "At the speed of the Earth the loser should be behind by only about a fifth of one wave of light. But light waves are a fine ruler.",
      "When two beams of light meet, their waves add up. Where a crest meets a crest, it is bright. Where a crest meets a trough, the two cancel, and it is dark. So you see a pattern of bright and dark bands. If one beam falls behind, even by a fifth of a wave, the pattern shifts.",
      "They could not switch off the wind to compare. So they turned the whole instrument slowly and watched. After a quarter of a turn the two arms have changed places. The beam that was behind is now ahead, and the bands should have moved.",
      "The shift never came. What they saw was far smaller than the ether predicted, no more than the errors of the instrument. Modern versions with lasers are vastly finer, and still see nothing.",
    ] },
    { kind: "work", title: "Going deeper: How far behind is the loser?", body: [
      "Where does the fifth of a wave come from? The Earth moves at 30 kilometers a second, and light at 300,000.",
    ], lines: [
      { do: "v²/c² = 1/100,000,000", why: "v/c is 30 divided by 300,000, one part in ten thousand. Its square is one part in a hundred million." },
      { do: "1/0.99 = 1.0101 and 1/√0.99 = 1.0050", why: "How much longer does a trip get if we divide by a number so close to 1? Try it with 1 − 0.01. Dividing by it makes the time longer by about 0.01. Dividing by its root makes it longer by only half of that." },
      { do: "Behind by half of 1/100,000,000", why: "So the trip along is longer by one part in a hundred million, and the trip across by half a part. The loser is behind by the other half: one part in two hundred million of the whole trip." },
      { do: "22 m/200,000,000 = 0.00000011 m", why: "Michelson and Morley sent the light to and fro between mirrors, so that each arm was as good as 11 m long. Out and back is 22 m." },
      { do: "0.00000011/0.00000055 = 0.2", why: "One wave of light is about 0.00000055 m long. So the loser is behind by a fifth of a wave.", ask: "How could anyone see so little? What is there in light that is just as small?" },
    ], end: "A ten-thousandth of a millimeter on a way of 22 meters: that is what this instrument could show." },
    { kind: "try", title: "Make the race a tie", body: ["The two curves are the round-trip times along and across, for an instrument moving at speed v, compared with one at rest. At height 1 the trip takes as long as at rest, at height 2 twice as long. The two curves do not agree. Now let the arm along the motion shrink, bit by bit."],
      demo: { plot: "lightrace" },
      saw: "With no shrinking, the trip along the motion always takes longer. With 100% of the shrinking the curves fall on top of each other, at every speed. George FitzGerald and Hendrik Lorentz both proposed this: things moving at speed v become shorter along their motion, by the factor √(1 − v²/c²). It worked. But it looked like a trick invented to save one experiment." },
    { kind: "read", title: "Take it seriously", body: [
      "Every other attempt to catch the ether wind failed too. Each time, some new effect seemed to hide it exactly. Henri Poincaré suggested the simplest reading: it cannot be found, and that itself is a law.",
      "In 1905 Albert Einstein took it as his starting point, with two rules.",
      "First: steady motion cannot be detected, by any experiment at all. That is the principle of the train, now for light as well as for balls and tea.",
      "Second: everyone who moves steadily measures the same speed c for light in empty space, whoever sent it. Compared with what does light go at c? Compared with anyone.",
    ] },
    { kind: "read", title: "Something has to give", body: [
      "That is strange. A flash of light passes you at c. A friend flies after it at half the speed of light. By the rule X = x − v t the flash gets away from her at only half of c. By the second rule it gets away from her at the whole c.",
      "Both cannot be right. The old rule was made of nothing but distances and times. So it is our idea of distance and time that must be wrong somewhere.",
      "We take Einstein's two rules, and nothing else, and see what they force on a clock, on a ruler, and on the words “at the same time”.",
    ] },
    { kind: "read", title: "A clock made of light", body: [
      "Imagine a very simple clock: a flash of light bouncing between two mirrors, one above the other. Each round trip is one tick. All it has is a distance and the speed of light, so we know everything about it.",
      "Now let that clock fly past you. Its light has to go up and along at the same time, so you see it follow a longer, slanted path. But light has only one speed. So each tick must take longer.",
    ] },
    { kind: "try", title: "The light clock", body: ["Both clocks are identical. Count the ticks, then change the speed."], demo: { widget: "lightclock" },
      saw: "The moving clock ticks more slowly. At 60% of light speed it runs slow by 1.25 times, and near 95% by more than 3 times. At everyday speeds the effect is far too small to notice." },
    { kind: "work", title: "How slow, exactly?", body: [
      "Let the mirrors be a distance w apart, and look at half a tick, from one mirror to the other. For the person riding with the clock, the light goes straight up. For you it goes along a slant, and that takes a longer time. Call your time t.",
      "You have done this calculation once already, for the beam across the wind. Only now c is the speed for everybody.",
    ], lines: [
      { do: "For the rider: w/c", why: "Distance divided by speed. The rider sees the clock at rest, so the light covers just the gap w." },
      { do: "For you: c t up the slant, v t to the side", why: "In your time t the light goes c t, and the clock moves on by v t. With the gap w they make a right-angled triangle, and the slant is its long side." },
      { do: "(c t)² = w² + (v t)², so t² (c² − v²) = w²", why: "Pythagoras. Then bring (v t)² over to the left and take t² out." },
      { do: "t = (w/c)/√(1 − v²/c²)", why: "Divide by the bracket, take the root, and take c out from under it, as before. Now we can see the clock's own time, w/c, inside your time." },
      { do: "1/√(1 − 0.36) = 1/0.8 = 1.25", why: "Put in 60% of light speed. Then v²/c² is 0.6 × 0.6 = 0.36. That leaves 0.64, and its root is 0.8. It is the 1.25 that you saw in the experiment.", ask: "How many times longer is your time at v = 0.6 c?" },
    ], end: "In words: your time is the clock's own time, stretched by 1/√(1 − v²/c²)." },
    { kind: "read", title: "A name for the stretch", body: [
      "This factor comes up so often that it has a name, the Greek letter gamma:",
      "γ = 1/√(1 − v²/c²)",
      "At rest v is 0, the root is 1, and γ is 1: no stretch at all. At 60% of c it is 1.25. At 99% of c the root is √(1 − 0.9801) = 0.141, and γ is about 7. The closer v comes to c, the closer the root comes to zero, and 1 divided by something close to zero is huge. So γ grows without limit near c.",
      "And in a car? Drive at 30 meters a second for 80 years, day and night, and your watch falls behind by 13 millionths of a second. That is why you never noticed.",
    ] },
    { kind: "read", title: "Did we cheat?", body: [
      "We used the same gap w for the rider and for you. But perhaps moving things change their size.",
      "Here is a way to find out. Hold two equal sticks upright, one in your hand and one in mine, and let them fly past each other, each with a wet brush at the top. If one is shorter, its brush paints a mark on the other one, below the top.",
      "Suppose moving sticks got shorter. For me, you are the one who moves. So your stick marks mine below its top. But for you, I am the one who moves. So mine should mark yours. Both cannot happen. If moving sticks got longer, we would run into the same trouble the other way around.",
      "So lengths across the motion do not change. The gap w lies across the motion, and we did not cheat.",
    ] },
    { kind: "number", question: "At 60% of light speed clocks run slow by a factor of 1.25. A traveler's watch shows 4 hours. How many hours pass for you?", answer: 5, unit: "hours", hint: "More time passes for you, so multiply.", why: "4 × 1.25 = 5 hours." },
    { kind: "ask", question: "Is it only light clocks that slow down?", answer: 1, options: [
      { text: "Yes, ordinary clocks are not affected", why: "Then comparing the two on a sealed train would reveal its motion, and nothing can do that." },
      { text: "No, everything slows: watches, atoms and heartbeats", why: "Right. If any clock disagreed with the light clock, you could detect steady motion from inside. So it is time itself that runs slow. We need not know how each clock works." },
      { text: "No, but living things are not affected", why: "A traveler who aged normally would notice their watch was slow, and so detect the motion." },
    ] },
    { kind: "read", title: "It really happens", body: [
      "Particles called muons are made 10 to 20 kilometers up, when cosmic rays, fast particles from space, strike the air. A muon is much like an electron, only heavier, and it does not last. At rest it breaks up after about 2.2 millionths of a second on average.",
      "In that time, even light covers only 300,000,000 × 0.0000022 = 660 meters. So hardly any muon should get down to us. Yet plenty of muons reach the ground. Many of them went through you while you read this page.",
      "When a muon breaks up depends on its own time, as if it carried a clock. And that clock is moving, very fast.",
    ] },
    { kind: "read", title: "How far does a fast muon get?", body: [
      "Take a muon that comes down at 99.8% of light speed. The root in γ is √(1 − 0.998²) = √0.004 = 0.063. So γ is 1/0.063, about 16.",
      "By our clocks this muon lives 16 times longer. In that time it covers 16 × 660 meters, about 10 kilometers on average. That is about as far as it has to come. Many live longer than the average, and many are faster still.",
      "In the laboratory, where we know when each muon starts, the same is seen: fast muons live longer, by just the factor γ. And it is not only muons. The best clocks of today count the beat of a single atom. They are so steady that in 2010 a slowing was measured in one whose atom moved no faster than a car on a street.",
    ] },
    { kind: "read", title: "What the muon says", body: [
      "But the muon thinks its own life is perfectly normal. It is at rest compared with itself, so it lives its 2.2 millionths of a second. How does it explain reaching the ground?",
      "For the muon, it is the air that rushes past, and the air is squashed. Ten kilometers of it become about 630 meters, 16 times less. In 2.2 millionths of a second 660 meters of air can rush by. So the ground gets there in time.",
      "Both stories end in the same way, as they must. A muon either hits your roof or it does not.",
      "But is it true that lengths shrink? So far that was only a proposal to save one experiment. Now we can find out, with our clock of light.",
    ] },
    { kind: "work", title: "Why lengths must shrink", body: [
      "Now lay the light clock on its side, so that its light runs along the motion. L is the clock's length for the rider, for whom it does not move. There one tick, out and back, takes 2 L/c.",
      "It must tick at the same rate as an upright clock beside it, or the rider could detect the motion. So for you this clock runs slow by γ too. What length l must you find for it, so that this comes out?",
    ], lines: [
      { do: "γ (2 L/c) = (2 L/c)/√(1 − v²/c²)", why: "How long one tick takes for you, because the clock is slow." },
      { do: "(2 l/c)/(1 − v²/c²)", why: "The same tick, this time by following the light. For you one mirror runs away from the light and the other comes to meet it. That is the trip along the wind again, only with the length that you measure, l." },
      { do: "(2 l/c)/(1 − v²/c²) = (2 L/c)/√(1 − v²/c²)", why: "It is one tick, so both must give the same time. The 2/c stands on both sides and cancels." },
      { do: "l = L √(1 − v²/c²)", why: "Multiply both sides by 1 − v²/c², which is the root times itself. On the right one of the two roots cancels, and one is left on top." },
      { do: "1 m × 0.8 = 0.8 m", why: "At 60% of light speed a meter stick that flies past you lengthwise is 80 centimeters long." },
    ], end: "So the shrinking is no trick. It follows from the two rules. It is a fact about measuring space and time, not a force that squeezes things." },
    { kind: "number", question: "A rocket is 100 m long for its crew. It passes you at 80% of light speed, where √(1 − v²/c²) = 0.6. How long do you measure it to be?", answer: 60, unit: "m", hint: "Moving things are shorter along their motion, so multiply by 0.6.", why: "100 × 0.6 = 60 m. The crew notices nothing. By their rulers, you are the one who is squashed. By “measure” we mean marking where both ends are at one moment. A photograph would show something else, because light from the far end needs longer to reach you." },
    { kind: "ask", question: "A ship passes the Earth at a steady 60% of light speed. We find that its clocks run slow. What does the crew find about our clocks?", answer: 0, options: [
      { text: "Ours run slow, by the same factor", why: "Right. For the crew, we are the ones moving. It sounds like a contradiction, but the clocks are together only once. To compare them later you must say what the far clock shows “now”, and on that the two sides disagree." },
      { text: "Ours run fast, so that the two views match", why: "Then the crew could tell that they are the ones truly moving. Steady motion must look the same from both sides." },
      { text: "Ours keep perfect time, because the Earth is at rest", why: "At rest compared with what? The Earth has no special place in the rule." },
    ] },
    { kind: "read", title: "What does “at the same time” mean?", body: [
      "One more idea has to go, and it is the hardest to let go of.",
      "A lamp hangs in the middle of a railway carriage. It flashes. Each end door has a sensor and opens when the light arrives. For the passengers both doors are equally far away, so they open at the same moment.",
      "Now watch from the platform. The light goes at speed c in both directions for you too. That is the second rule: the lamp gives it no push forward. But the rear door is coming to meet the light, and the front door is running away. So the rear door opens first.",
      "It is not that the light from the doors reaches your eyes late. Put helpers with good clocks all along the platform, and let each write down when a door opens right beside him. Their notes say it too.",
      "The passengers are not mistaken, and neither are you. We call something that happens at one place and one moment an event. Two events in different places can be simultaneous for one and not for the other.",
    ] },
    { kind: "ask", question: "Two flashes happen at the same moment for you. For someone flying past, were they at the same moment?", answer: 2, options: [
      { text: "Yes, the same moment is the same for everyone", why: "That feels certain, but it is the very idea relativity gives up." },
      { text: "Yes, if their watch is accurate", why: "A perfect watch does not help. They truly disagree about distant events." },
      { text: "Not if one flash was farther along the direction of flight", why: "Right. For you they come together, for the flyer one comes first, and neither of you is wrong. If the flashes were at one place, or side by side across the flight, you would agree." },
    ] },
    { kind: "work", title: "How far out of step are the clocks?", body: [
      "Go back to the two doors. How big is the disagreement? Take a giant train at 60% of light speed, and measure distance in light-seconds. That is how far light goes in one second, so c is 1 and v is 0.6.",
      "Say the train is l long for you, and here that is 8 light-seconds. The lamp is in the middle, 4 from each door.",
    ], lines: [
      { do: "Rear: 4/(1 + 0.6) = 2.5 seconds", why: "The door comes to meet the light, so the gap between them closes at c + v. (Nothing outruns light here. Two things are closing one gap from both sides.) With letters (½ l)/(c + v)." },
      { do: "Front: 4/(1 − 0.6) = 10 seconds", why: "This door runs away, so the gap closes at only c − v. With letters (½ l)/(c − v).", ask: "And how long does the light need to the front door?" },
      { do: "10 − 2.5 = 7.5 seconds", why: "So for you the front door opens 7.5 seconds after the rear one." },
      { do: "(½ l) ((c + v) − (c − v))/((c − v)(c + v)) = l v/(c² − v²)", why: "Now subtract with letters. Both fractions get the same bottom, as in the race along the wind. On top c cancels, and v is left twice. Half of 2 v is v." },
    ], end: "For you the front door opens later by l v/(c² − v²)." },
    { kind: "work", title: "The clock in front is behind", body: [
      "Let the passengers use the flash to start a clock at each door. For them the two clocks agree, because the light came to both doors at once. For you the front clock was started 7.5 seconds too late. So it is behind the rear one. By how much, if you read the two clocks?",
    ], lines: [
      { do: "7.5 × 0.8 = 6 seconds", why: "Their clocks run slow for you. So of your 7.5 seconds the rear clock counts only the share √(1 − v²/c²), which is 0.8. It shows 6 when the front clock starts from 0, and the front one stays 6 behind." },
      { do: "l = L √(1 − v²/c²)", why: "Now with letters. We would like to use L, the length of the train for the passengers, since these are their clocks. Here 8 = 10 × 0.8, so L is 10 light-seconds." },
      { do: "L v (1 − v²/c²)/(c² − v²)", why: "Take the delay l v/(c² − v²). One root comes in because the train is short, and one more because the clocks are slow. A root times itself is the number under it." },
      { do: "v L/c²", why: "The bottom c² − v² is c² (1 − v²/c²). The same bracket stands on top, and it cancels. Test it on the giant train: 0.6 × 10/1 is 6 again." },
    ], end: "The front clock is behind the rear one by v L/c². For a real train, 400 meters long and at 80 meters a second, that is less than a millionth of a millionth of a second. No wonder nobody noticed." },
    { kind: "read", title: "Where is it, for the crew?", body: [
      "Moving clocks run slow, moving rulers are short, and clocks that agree on board are out of step for you. So the old rule of the train, X = x − v t and T = t, needs a repair.",
      "A ship flies past you at speed v. As its tail passes you, you both set your clocks to 0. Later a lamp flashes somewhere. You write down where and when, x and t, by your rulers and your clocks. The crew write down X and T by theirs, and they measure from the tail of the ship. What X do they read?",
      "At time t the ship's tail is at v t, so the gap from it to the lamp is x − v t, by your rulers. That is the old rule. But the ship's rulers are short, so more of them fit in. At 0.6 c, what the crew call one meter is only 0.8 m for you. Into a gap of 4 fit 4/0.8 = 5 of them, and the crew read 5. The 0.8 was the root. So for any speed we divide by the root:",
      "X = (x − v t)/√(1 − v²/c²)",
      "That is the first half of the new rule. With γ it is shorter: X = γ (x − v t).",
    ] },
    { kind: "work", title: "When is it, for the crew?", body: [
      "Now the time T. There is a shortcut. By Einstein's first rule the crew may just as well say that they stand still and you fly past, backward. So the rule for the place must also work the other way around.",
    ], lines: [
      { do: "x = γ (X + v T)", why: "The same rule with small and large letters exchanged. For the crew you move backward, at −v. That turns the minus into a plus." },
      { do: "v T = x/γ − X", why: "We want T. So divide both sides by γ, and then take X over to the other side." },
      { do: "v T = x/γ − γ (x − v t)", why: "We know X already. Put it in, and nothing but your own x and t is left on the right." },
      { do: "v T = γ v t − x (γ − 1/γ)", why: "Multiply out the bracket: − γ x + γ v t. Then put the two pieces with x together. x/γ less γ x is the same as −x (γ − 1/γ)." },
      { do: "γ − 1/γ = γ (1 − 1/γ²) = γ v²/c²", why: "Take γ out in front. 1/γ² is 1 − v²/c², since γ is 1 divided by the root of that. So 1 − 1/γ² is v²/c². Try it at 0.6 c: 1.25 − 0.8 is 0.45, and 1.25 × 0.36 is 0.45 too." },
      { do: "T = γ (t − v x/c²)", why: "Put that in: v T = γ v t − γ x v²/c². Divide by v, and take γ out in front." },
    ], end: "Read it as: their time is your time, stretched, with a little of your distance mixed in." },
    { kind: "read", title: "The new rule: the Lorentz transformation", body: [
      "Here is the whole rule, for the place and for the time:",
      "X = (x − v t)/√(1 − v²/c²)",
      "T = (t − v x/c²)/√(1 − v²/c²)",
      "Every piece is an old friend. v t is there because the ship has moved. That little piece v x/c² is the disagreement about the train doors: the farther forward a clock sits, the more it is behind. And the root is the stretch of the light clock.",
      "Across the motion nothing changes, as the two sticks have told us: Y = y and Z = z.",
    ] },
    { kind: "read", title: "The old rule was not foolish", body: [
      "At everyday speeds v/c is almost zero. The roots become 1, the extra piece disappears, and X = x − v t and T = t are back. Even for a satellite at 8 kilometers a second, the root differs from 1 by less than one part in two billion. The old rule was a very good approximation.",
    ] },
    { kind: "read", title: "A test for every law", body: [
      "Lorentz had found these equations before Einstein, as the change that leaves Maxwell's laws looking the same. Take Maxwell's laws as the crew write them, with X and T, and put in your x and t by the new rule. Out come the very same laws, now in your letters.",
      "Einstein's bold step was to say that every law of physics must pass this test. If steady motion cannot be detected, then no law may look different on board.",
      "Maxwell's passed. Newton's did not. They look the same on both sides under the old rule, as we saw with the bird, but not under the new one. So it was Newton's that had to change.",
    ] },
    { kind: "work", title: "Work one through", body: [
      "A ship passes you at 0.6 c, so γ = 1.25. We count time in seconds and distance in light-seconds again. Then c is 1, and dividing by c² changes nothing. When the ship's tail passes you, both of you set your clocks to 0.",
      "Look at the clock at the ship's tail, when your own clocks show t = 5. What does it show?",
    ], lines: [
      { do: "x = 0.6 × 5 = 3", why: "First, where is that clock? By then the tail has gone 3 light-seconds." },
      { do: "T = 1.25 × (5 − 0.6 × 3) = 1.25 × 3.2 = 4", why: "This is T = γ (t − v x/c²) with t = 5 and x = 3. Their clock shows 4 and yours show 5. It runs slow, just as the light clock told us." },
      { do: "Your clock: x = 0", why: "Now turn it around. The crew look at your clock when it shows 5. It stays where you are, and you measure from there." },
      { do: "T = 1.25 × (5 − 0) = 6.25", why: "For them 6.25 seconds have passed and your clock shows only 5. So they say that yours runs slow, by the same factor 1.25.", ask: "Your clock shows 5. How much time has passed for the crew?" },
    ], end: "Each finds the other's clock slow, and one rule gives both answers." },
    { kind: "read", title: "Two different comparisons", body: [
      "How can both be right? There is no contradiction, because these are two different comparisons.",
      "In the first, their one clock is checked against two of yours: one here, when it passes you, and one at x = 3, where it is 5 seconds later. In the second, your one clock is checked against two of theirs. And you do not agree on how two distant clocks should be set. For you your two clocks agree. For the crew they are out of step, just as the clocks at the train doors were for you.",
      "Everybody agrees on what two clocks show when they pass right by each other. All the quarrel is about clocks far away.",
    ] },
    { kind: "work", title: "Going deeper: What the crew say about your two clocks", body: [
      "You say that the clock at the ship's tail runs slow: it counted 4 seconds while yours counted 5. The crew saw the same meeting, and say that it is your clocks that run slow. How do they get there?",
    ], lines: [
      { do: "Theirs 4, yours 5", why: "When their clock met your clock at x = 3, it showed 4, and yours showed 5. The two were at the same place, so nobody can argue about that." },
      { do: "v L/c² = 0.6 × 3 = 1.8 seconds", why: "But for the crew your clocks fly backward, and the clock in front is behind. The one at x = 0 flies in front, so the one at x = 3 is ahead of it, by 1.8 seconds." },
      { do: "5 − 1.8 = 3.2 seconds", why: "So that clock had a head start. Take it off, and only 3.2 seconds have passed on your clocks.", ask: "How much time do the crew say has passed on your clocks?" },
      { do: "4/3.2 = 1.25", why: "Their clock counted 4 meanwhile. So for the crew yours are the slow ones, by the same factor 1.25." },
    ], end: "Slow clocks and clocks out of step belong together. With only one of the two there would be a contradiction." },
    { kind: "number", question: "Test the new rule on light. A ship passes you at 0.6 c, so γ = 1.25. As its tail passes you, at time 0, a flash leaves that point and flies ahead. After 5 seconds by your clocks it lights up a rock 5 light-seconds away. At what time T does this happen for the crew? (Again c = 1.)", answer: 2.5, unit: "seconds", hint: "T = γ (t − v x/c²), with t = 5, x = 5, v = 0.6 and c = 1.", why: "1.25 × (5 − 0.6 × 5) = 2.5 seconds. And how far had the light gone for the crew? X = 1.25 × (5 − 0.6 × 5) = 2.5 light-seconds. So 2.5 light-seconds in 2.5 seconds: the crew also finds the speed c. That is what the rule was built to do." },
    { kind: "read", title: "Newton, repaired", body: [
      "Newton's laws need a repair, and it is small to write. Keep the law that force is the rate at which momentum changes. But momentum is not m v. It is",
      "p = m v/√(1 − v²/c²)",
      "This is the formula you met in the lesson on momentum: the old m v, times the stretch γ. At low speed γ is 1, and that is m v again. Why just this formula? The next lesson finds it by letting two balls graze each other.",
      "Here m is always the mass measured at rest. Many older books say instead that the mass itself grows with speed. That is the same physics in other words.",
    ] },
    { kind: "read", title: "Push without end", body: [
      "What happens if you push a thing with a steady force for a very long time? The momentum grows evenly, without end, just as Newton said. But the speed does not.",
      "Try a few speeds, as a share of c. Then p is v divided by the root, in units of m c. At 0.6 the root is 0.8, and p = 0.6/0.8 = 0.75. At 0.99 the root is 0.141, and p = 0.99/0.141 = 7. That is more than 9 times the momentum, and the speed has not even doubled. At 0.9999 the momentum is ten times larger again, 71.",
      "So near c, where the root gets close to zero, p can grow enormously while v hardly changes. At c itself the root would be zero, and no momentum is large enough for that. No push, however long, can bring you there.",
    ] },
    { kind: "read", title: "Protons that do not hit the wall", body: [
      "Machines that speed up particles show this every day. At the largest one, near Geneva, protons have been brought to 99.999999% of light speed. There γ is about 7,000.",
      "They run around in a ring, and magnets push them sideways to bend their path. To turn a larger momentum takes a larger force. So the magnets must be about 7,000 times as strong as m v would suggest. If the rule were wrong, the protons would hit the wall.",
    ] },
    { kind: "try", title: "Push for years", body: ["A ship is pushed with a steady force. At 1 g the crew feels as heavy as on Earth. By Newton's rule the ship gains 9.8 m/s in every second, so after one year it would be a little faster than light. Change the push, and compare Newton's answer with the real one."],
      demo: { plot: "steadypush" },
      saw: "At first the two agree. After about a year at 1 g, Newton has the ship passing light speed, but it has really reached about 72% of c. Push harder and it bends over sooner. It never crosses the line at 1." },
    { kind: "work", title: "What the stretch does at low speed", body: [
      "Momentum had to be repaired. What about energy? A look at γ gives a hint. We ask what it is when v is small. Then v²/c² is a tiny number. Let us call it s for a moment.",
    ], lines: [
      { do: "(1 − ½ s)² = 1 − s + ¼ s²", why: "Multiply the bracket by itself: 1, then ½ s taken off twice, and ½ s times ½ s." },
      { do: "√(1 − s) ≈ 1 − ½ s", why: "The last piece is far smaller than s. For s = 0.01 it is 0.000025. If we leave it out, 1 − ½ s is the root of 1 − s." },
      { do: "1/(1 − ½ s) ≈ 1 + ½ s", why: "Because (1 − ½ s) times (1 + ½ s) is 1 − ¼ s², as good as 1." },
      { do: "1/√(1 − v²/c²) ≈ 1 + ½ v²/c²", why: "Write v²/c² for s again. This is γ when v is small. At v = 0.1 c the exact value is 1.00504, and the short formula gives 1.005." },
      { do: "m c² + ½ m v²", why: "Now multiply by m c². In the second part c² cancels, and ½ m v² is the old energy of motion.", ask: "What comes out if we multiply 1 + ½ v²/c² by m c²?" },
    ], end: "So m c² times γ holds the old energy of motion, and something more. This suggests that the whole energy of a moving thing is E = m c²/√(1 − v²/c²)." },
    { kind: "read", title: "Energy has mass", body: [
      "So far this E is a guess that looks right at low speed. The test is work, force times distance. Push a thing from rest up to the speed v, and add up the work done with the new momentum. It is just what E has grown by. The next lesson does it step by step.",
      "Now heat a sealed bottle of gas. The bottle stays still, but the molecules move faster. The momentum of each one is γ m times its velocity, and its γ has grown. So each is a little harder to push. And γ m is the energy γ m c² divided by c². So the whole bottle is harder to push, by the added energy divided by c². It has more mass.",
      "It does not matter that the energy was heat. A squeezed spring or a charged battery gains mass in the same way.",
    ] },
    { kind: "read", title: "Einstein went all the way", body: [
      "Take the first part, m c², seriously too. Put v = 0, and the root is 1. A thing at rest has the energy",
      "E = m c²",
      "only because it has mass. How much is that? One gram is 0.001 kilograms, and c² is 300,000,000 times itself, 9 × 10¹⁶. So one gram is 9 × 10¹³ joules, as much as burning 3,000 tonnes of coal.",
      "Does that energy ever come out? Yes. When an electron meets its opposite, the positron, both vanish and all their mass goes off as light.",
    ] },
    { kind: "number", question: "A full phone battery holds 45,000 J more than an empty one. How much more mass does it have, in billionths of a gram? Use c² = 9 × 10¹⁶.", answer: 0.5, unit: "billionths of a gram", hint: "Mass is E/c², in kilograms. A kilogram is a thousand grams, so it is 10¹² billionths of a gram.", why: "45,000 ÷ (9 × 10¹⁶) = 5 × 10⁻¹³ kg, which is half a billionth of a gram. No scale can see it on a phone. In nuclear reactions the change is about a thousandth of the mass, and that is easily measured. The bomb that destroyed Hiroshima in 1945 released the energy of less than one gram." },
    { kind: "ask", question: "A strong sealed box holds air and a burning candle. The candle goes out, and the box cools until it is as warm as at the start. No atom got out. What does a perfect scale say?", answer: 1, options: [
      { text: "The same as before, because all the atoms are still there", why: "Counting atoms is not enough. They are now bound together more tightly, with less energy, and energy has mass." },
      { text: "Very slightly less than before", why: "Right. Heat left the box, and it carried mass away. For 10 grams of wax it is about five billionths of a gram." },
      { text: "Slightly more, because burning made energy", why: "Burning makes no energy. It only releases some, and here that has left the box." },
    ] },
    { kind: "read", title: "One thing seen from two sides", body: [
      "You and the crew disagree about times and about distances. Is there anything you agree on? Yes. Work out c² t² − x² for an event, and the crew's c² T² − X² gives the same number. (The c² turns the time into a distance: c t is how far light goes in the time t.)",
      "Try it on the clock at the ship's tail, with c = 1. For you it was at x = 3 when t was 5: 25 − 9 = 16. For the crew it never left its place, and it showed 4: 16 − 0 = 16. And the flash that lit up the rock? For you it went 5 light-seconds in 5 seconds, for the crew 2.5 in 2.5. Both times you get 0. That the rule works for every event and at every speed is shown in the lesson on space-time.",
      "Time and space are like the width and depth of one solid object, seen from different sides. The two numbers change when you walk around it. The object does not.",
    ] },
    { kind: "read", title: "Four numbers that go together", body: [
      "Momentum and energy belong together in the same way. The three parts of momentum, one for each direction in space, and the energy make up one quantity with four parts, a four-vector. It changes between observers by the same rule as x, y, z and t.",
      "So the energy the crew measure is the energy you measure with a little momentum mixed in. That idea has a lesson of its own soon.",
    ] },
    { kind: "read", title: "Why one speed for everyone?", body: [
      "Why does nature have one speed that is the same for everyone? Nobody knows a deeper reason. What we know is that the two rules have been tested for over a hundred years, and no exception has been found.",
    ] },
  ],
  recap: [
    "Steady motion cannot be detected from inside, and everyone measures the same speed of light, c.",
    "A moving clock runs slow by γ = 1/√(1 − v²/c²). Moving things are shorter along their motion by the same factor.",
    "“At the same time” depends on who is watching.",
    "The Lorentz transformation, X = (x − v t)/√(1 − v²/c²) and T = (t − v x/c²)/√(1 − v²/c²), replaces the old rule. At low speed they agree.",
    "Momentum is m v/√(1 − v²/c²). A steady push raises it for ever, but the speed never reaches c.",
    "Energy has mass, and mass is energy: E = m c².",
    "What comes next: where the new momentum comes from, and what E = m c² really claims.",
  ],
};
