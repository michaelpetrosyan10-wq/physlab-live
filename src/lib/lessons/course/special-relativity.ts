import type { Lesson } from "../types";

export const LESSON: Lesson = {
  slug: "special-relativity", title: "Special relativity", question: "Why do moving clocks run slow?", minutes: 50,
  description: "Learn special relativity from the ground up: the light clock, shrinking lengths, simultaneity, the Lorentz transformation and mass as energy.",
  steps: [
    { kind: "read", title: "The train with the blinds down", body: [
      "Sit in a smooth, steadily moving train with the blinds down. You pour tea, bounce a ball and play table tennis. Everything goes as it would at home. Can you find out, without looking outside, that you are moving? Nobody ever has. This is the principle of relativity: the laws of physics are the same for everyone who moves steadily in a straight line.",
      "Newton's laws agree. Suppose a thing is at distance x along the track at time t, as seen from the platform. The train moves at speed v. On board, the distance from the train is X = x − v t, and everyone, it seems, shares one time, T = t. So velocities differ by v, but v is steady, so accelerations are the same. F = m a holds on both sides of the window.",
    ] },
    { kind: "ask", question: "On a train moving at a steady 80 m/s, you toss an apple straight up. It is in the air for 1 second. Where does it come down?", answer: 2, options: [
      { text: "80 meters behind you", why: "That would be so if the apple lost its forward motion on leaving your hand. Nothing took it away." },
      { text: "A little behind you", why: "Not even a little. The air in the carriage moves along too, and nothing pushes the apple back." },
      { text: "In your hand", why: "Right. Apple, hand and air all share the 80 m/s. Seen from the track the apple flies along a wide arch, and your hand keeps up with it." },
    ] },
    { kind: "read", title: "Light does not fit", body: [
      "In the 1860s James Clerk Maxwell put the laws of electricity and magnetism together. They predicted waves with one definite speed, 300,000 kilometers a second. That is light, and the speed is called c. But a speed compared with what?",
      "Compared with the lamp, as with a ball thrown from a train? No. In Maxwell's laws a wave that has left its source no longer cares how the source moves. Sound in air is like that too. And the sky agrees. Suppose a moving star did give its light an extra push. Then, where two stars circle each other, light sent while a star comes toward us would overtake light sent earlier, and the orbit would look scrambled. The orbits we see are tidy. A sharper test was made at CERN in 1964. Particles called pions, moving at 99.975% of light speed, broke up into light. The light they sent straight ahead did not go at nearly 2 c. It went at c.",
      "By the simple rule above, if you chase a flash of light at speed v, it should pass you at only c − v. Then an experiment with light, done inside the train, would show that you were moving. Most physicists expected just that. They supposed that, as sound travels through air, light travels through some thin stuff filling all space, the ether, and that c is its speed through the ether.",
      "The Earth goes around the Sun at 30 kilometers a second. So we should feel an ether wind, and a race between two beams of light should show it.",
    ] },
    { kind: "number", question: "First, a race on a river. A boat makes 5 km/h through the water, and the river flows at 3 km/h. The boat goes 8 km upstream and 8 km back. How many hours does it take?", answer: 5, unit: "hours", hint: "Upstream it makes 5 − 3 = 2 km/h over the ground. Downstream it makes 5 + 3 = 8 km/h.", why: "8 ÷ 2 = 4 hours up and 8 ÷ 8 = 1 hour down, 5 in all. A trip straight across and back over the same distance is quicker. The boat must aim partly upstream, which leaves √(5² − 3²) = 4 km/h, so 16 km take 4 hours. The two trips never tie while the river flows." },
    { kind: "read", title: "The race of two light beams", body: [
      "Albert Michelson and Edward Morley ran this race with light in 1887. A half-silvered mirror split a beam in two. One half went along the supposed wind and back, the other went across it and back, over arms of equal length L. Then the halves met again.",
      "Work out the times as for the boat. Along: L/(c − v) out and L/(c + v) back. Put the two fractions over one bottom and you get 2 L c/(c² − v²), which is (2 L/c) divided by (1 − v²/c²). Across: during half the trip, a time t, the light goes c t along a slant while the mirror moves v t. Pythagoras gives (c t)² = L² + (v t)². Solve for t and double it: (2 L/c) divided by √(1 − v²/c²). The along trip should take longer.",
      "The difference is tiny, but light waves are a fine ruler. If one beam falls behind, the pattern of bright and dark bands shifts. They turned the whole instrument slowly and watched. The shift never came. What they saw was far smaller than the ether predicted, no more than the errors of the instrument. Modern versions with lasers are vastly finer, and still see nothing.",
    ] },
    { kind: "try", title: "Make the race a tie", body: ["The two curves are the round-trip times along and across, for an instrument moving at speed v, compared with one at rest. They do not agree. Now let the arm along the motion shrink, bit by bit."],
      demo: { plot: "lightrace" },
      saw: "With no shrinking, the trip along the motion always takes longer. With 100% of the shrinking the curves fall on top of each other, at every speed. George FitzGerald and Hendrik Lorentz both proposed this: things moving at speed v become shorter along their motion, by the factor √(1 − v²/c²). It worked. But it looked like a trick invented to save one experiment." },
    { kind: "read", title: "Take it seriously", body: [
      "Every other attempt to catch the ether wind failed too. Each time, some new effect seemed to hide it exactly. Henri Poincaré suggested the simplest reading: it cannot be found, and that itself is a law. In 1905 Albert Einstein took it as his starting point, with two rules. Steady motion cannot be detected, by any experiment at all. And everyone who moves steadily measures the same speed c for light in empty space, whoever sent it. Then he asked what these two rules force on us.",
      "Imagine a very simple clock: a flash of light bouncing between two mirrors, one above the other. Each round trip is one tick. Now let that clock fly past you. Its light has to go up and along at the same time, so you see it follow a longer, slanted path. But light has only one speed. So each tick must take longer.",
    ] },
    { kind: "try", title: "The light clock", body: ["Both clocks are identical. Count the ticks, then change the speed."], demo: { widget: "lightclock" },
      saw: "The moving clock ticks more slowly. At 60% of light speed it runs slow by 1.25 times, and near 95% by more than 3 times. At everyday speeds the effect is far too small to notice." },
    { kind: "read", title: "How slow, exactly?", body: [
      "Let the mirrors be a distance w apart. For the person riding with the clock, light goes from one mirror to the other in a time w/c. For you it takes longer. Call your time t. In that time the light goes c t along the slant, and the clock moves v t sideways. Pythagoras: (c t)² = w² + (v t)².",
      "Collect the t terms: t² (c² − v²) = w². So t = (w/c)/√(1 − v²/c²). In words: your time is the clock's own time, stretched by 1/√(1 − v²/c²). This factor comes up so often that it has a name, the Greek letter gamma: γ = 1/√(1 − v²/c²). It is 1 at rest, 1.25 at 60% of c, and grows without limit near c.",
      "Did we cheat by using the same w for both? No. Hold two equal sticks upright and let them fly past each other, each with a wet brush at the top. If moving sticks got shorter, yours would mark mine below its top. But I am moving for you, so mine should mark yours. Both cannot happen. So lengths across the motion do not change.",
    ] },
    { kind: "number", question: "At 60% of light speed clocks run slow by a factor of 1.25. A traveler's watch shows 4 hours. How many hours pass for you?", answer: 5, unit: "hours", hint: "More time passes for you, so multiply.", why: "4 × 1.25 = 5 hours." },
    { kind: "ask", question: "Is it only light clocks that slow down?", answer: 1, options: [
      { text: "Yes, ordinary clocks are not affected", why: "Then comparing the two on a sealed train would reveal its motion, and nothing can do that." },
      { text: "No, everything slows: watches, atoms and heartbeats", why: "Right. If any clock disagreed with the light clock, you could detect steady motion from inside. So it is time itself that runs slow. We need not know how each clock works." },
      { text: "No, but living things are not affected", why: "A traveler who aged normally would notice their watch was slow, and so detect the motion." },
    ] },
    { kind: "read", title: "It really happens", body: [
      "Particles called muons are made 10 to 20 kilometers up, when cosmic rays strike the air. At rest a muon lasts about 2.2 millionths of a second on average. In that time, even light covers only 660 meters. Yet plenty of muons reach the ground.",
      "At 99.8% of light speed γ is about 16. So by our clocks a fast muon lives 16 times longer, and covers about 10 kilometers on average. Many live longer than the average, and many are faster still. In the laboratory the same is seen: fast muons live longer, by just the factor γ. And it is not only muons. The best clocks of today are so steady that in 2010 a slowing was measured in one whose atom moved no faster than a car on a street.",
      "But the muon thinks its own life is perfectly normal. How does it explain reaching the ground? For the muon, it is the air that rushes past, and the air is squashed. Ten kilometers become about 630 meters. Both stories end in the same way, as they must.",
    ] },
    { kind: "read", title: "Why lengths must shrink", body: [
      "Now lay the light clock on its side, so that its light runs along the motion. It must tick at the same rate as before, or the rider could detect the motion. So the round trip takes γ (2 L/c) for you, where L is the clock's length for the rider.",
      "But you also see one mirror run away from the light and the other come to meet it. You worked that out for the boat: with the length you measure, call it l, the trip takes (2 l/c)/(1 − v²/c²). Set the two equal. One side is divided by √(1 − v²/c²) once, the other side twice. Cancel one, and out comes l = L √(1 − v²/c²). So the shrinking is no trick. It follows from the two rules. It is a fact about measuring space and time, not a force that squeezes things.",
    ] },
    { kind: "number", question: "A rocket is 100 m long for its crew. It passes you at 80% of light speed, where √(1 − v²/c²) = 0.6. How long do you measure it to be?", answer: 60, unit: "m", hint: "Moving things are shorter along their motion, so multiply by 0.6.", why: "100 × 0.6 = 60 m. The crew notices nothing. By their rulers, you are the one who is squashed. By “measure” we mean marking where both ends are at one moment. A photograph would show something else, because light from the far end needs longer to reach you." },
    { kind: "ask", question: "A ship passes the Earth at a steady 60% of light speed. We find that its clocks run slow. What does the crew find about our clocks?", answer: 0, options: [
      { text: "Ours run slow, by the same factor", why: "Right. For the crew, we are the ones moving. It sounds like a contradiction, but the clocks are together only once. To compare them later you must say what the far clock shows “now”, and on that the two sides disagree." },
      { text: "Ours run fast, so that the two views match", why: "Then the crew could tell that they are the ones truly moving. Steady motion must look the same from both sides." },
      { text: "Ours keep perfect time, because the Earth is at rest", why: "At rest compared with what? The Earth has no special place in the rule." },
    ] },
    { kind: "read", title: "What does “at the same time” mean?", body: [
      "A lamp hangs in the middle of a railway carriage. It flashes. Each end door has a sensor and opens when the light arrives. For the passengers both doors are equally far away, so they open at the same moment.",
      "Now watch from the platform. The light goes at speed c in both directions for you too. But the rear door is coming to meet it, and the front door is running away. So the rear door opens first. The passengers are not mistaken, and neither are you. Two events in different places can be simultaneous for one and not for the other.",
    ] },
    { kind: "ask", question: "Two flashes happen at the same moment for you. For someone flying past, were they at the same moment?", answer: 2, options: [
      { text: "Yes, the same moment is the same for everyone", why: "That feels certain, but it is the very idea relativity gives up." },
      { text: "Yes, if their watch is accurate", why: "A perfect watch does not help. They truly disagree about distant events." },
      { text: "Not if one flash was farther along the direction of flight", why: "Right. For you they come together, for the flyer one comes first, and neither of you is wrong. If the flashes were at one place, or side by side across the flight, you would agree." },
    ] },
    { kind: "read", title: "How far out of step are the clocks?", body: [
      "Go back to the two doors. How big is the disagreement? Say the train is l long for you. The gap between the flash and the rear door closes at c + v, the gap to the front door at only c − v. (Nothing outruns light here. Two things are closing one gap from both sides.) So the light needs (½ l)/(c + v) to the rear and (½ l)/(c − v) to the front. Subtract, and the front door opens later by l v/(c² − v²).",
      "Let the passengers use the flash to start a clock at each door. For you the front clock was started too late, so it is behind. By how much? Their clocks run slow for you, so of that delay they count only the share √(1 − v²/c²). And l is only the share √(1 − v²/c²) of L, the length of the train for the passengers. The two roots together make 1 − v²/c², and that cancels against the bottom. What is left is simple: the front clock is behind the rear one by v L/c². For a real train that is less than a millionth of a millionth of a second. No wonder nobody noticed.",
    ] },
    { kind: "read", title: "The new rule: the Lorentz transformation", body: [
      "We can now repair the old rule X = x − v t. At time t the ship's tail is at v t, so the gap from it to a thing at x is x − v t, by your rulers. The ship's rulers are short, so more of them fit in. The crew reads X = (x − v t)/√(1 − v²/c²).",
      "For the crew you are the one moving, backward. So the same rule must hold with v reversed: x = (X + v T)/√(1 − v²/c²). Write γ for 1/√(1 − v²/c²) again. The second rule says v T = x/γ − X, and the first says X = γ (x − v t). Put them together: v T = γ v t − x (γ − 1/γ). Now 1/γ² is 1 − v²/c², so γ − 1/γ is just γ v²/c². Divide by v, and T = γ (t − v x/c²). Read it as: their time is your time, stretched, with a little of your distance mixed in. That little piece, v x/c², is the disagreement about the train doors. Across the motion nothing changes: Y = y and Z = z.",
      "At everyday speeds v/c is almost zero. The roots become 1, the extra piece disappears, and X = x − v t and T = t are back. Even for a satellite at 8 kilometers a second, the root differs from 1 by less than one part in two billion. The old rule was not foolish. It was a very good approximation.",
      "Lorentz had found these equations before Einstein, as the change that leaves Maxwell's laws looking the same. Einstein's bold step was to say that every law of physics must pass this test. Maxwell's passed. Newton's did not. So it was Newton's that had to change.",
    ] },
    { kind: "read", title: "Work one through", body: [
      "A ship passes you at 0.6 c, so γ = 1.25. We count time in seconds and distance in light-seconds, the distance light covers in one second. Then c is simply 1. When the ship's tail passes you, both of you set your clocks to 0.",
      "First look at the clock at the ship's tail, when your own clocks show t = 5. By then the tail is at x = 0.6 × 5 = 3. So T = 1.25 × (5 − 0.6 × 3) = 1.25 × 3.2 = 4. Their clock shows 4 and yours show 5. It runs slow, just as the light clock told us.",
      "Now turn it around. Your own clock stays at x = 0. At the moment it shows 5, the crew's time is T = 1.25 × (5 − 0) = 6.25. For them 6.25 seconds have passed and your clock shows only 5. So they say that yours runs slow, by the same factor 1.25.",
      "Each finds the other's clock slow, and one rule gives both answers. There is no contradiction, because these are two different comparisons. In the first, their one clock is checked against two of yours, one here and one at x = 3. In the second, your one clock is checked against two of theirs. And you do not agree on how two distant clocks should be set.",
    ] },
    { kind: "number", question: "Test the new rule on light. A ship passes you at 0.6 c, so γ = 1.25. As its tail passes you, at time 0, a flash leaves that point and flies ahead. After 5 seconds by your clocks it lights up a rock 5 light-seconds away. At what time T does this happen for the crew? (Again c = 1.)", answer: 2.5, unit: "seconds", hint: "T = γ (t − v x/c²), with t = 5, x = 5, v = 0.6 and c = 1.", why: "1.25 × (5 − 0.6 × 5) = 2.5 seconds. And how far had the light gone for the crew? X = 1.25 × (5 − 0.6 × 5) = 2.5 light-seconds. So 2.5 light-seconds in 2.5 seconds: the crew also finds the speed c. That is what the rule was built to do." },
    { kind: "read", title: "Newton, repaired", body: [
      "The repair is small to write. Keep the law that force is the rate at which momentum changes. But momentum is not m v. It is p = m v/√(1 − v²/c²), the formula you met in the lesson on momentum. At low speed that is m v again. Why just this formula? The next lesson finds it by letting two balls graze each other.",
      "What happens if you push a thing with a steady force for a very long time? The momentum grows evenly, without end, just as Newton said. But the speed does not. Near c the root gets close to zero, so p can grow enormously while v hardly changes.",
      "Machines that speed up particles show this every day. At the largest one, near Geneva, protons have been brought to 99.999999% of light speed. The magnets that bend their path must be about 7,000 times as strong as m v would suggest. If the rule were wrong, the protons would hit the wall.",
      "Here m is always the mass measured at rest. Many older books say instead that the mass itself grows with speed. That is the same physics in other words.",
    ] },
    { kind: "try", title: "Push for years", body: ["A ship is pushed with a steady force. At 1 g the crew feels as heavy as on Earth. Change the push, and compare Newton's answer with the real one."],
      demo: { plot: "steadypush" },
      saw: "At first the two agree. After about a year at 1 g, Newton has the ship passing light speed, but it has really reached about 72% of c. Push harder and it bends over sooner. It never crosses the line at 1." },
    { kind: "read", title: "Energy has mass", body: [
      "When v is small, 1/√(1 − v²/c²) is very nearly 1 + ½ v²/c². Try it with v = 0.1 c: the exact value is 1.00504, and the short formula gives 1.005. Multiply by m c² and you get m c² + ½ m v². The second part is the old energy of motion. So this suggests that the whole energy of a moving thing is E = m c²/√(1 − v²/c²). Add up the work done with the new momentum, force times distance, and that is just what comes out. The next lesson does it step by step.",
      "Now heat a sealed bottle of gas. The bottle stays still, but the molecules move faster, so each is a little harder to push. The whole bottle is harder to push, by the added energy divided by c². It has more mass. It does not matter that the energy was heat. A squeezed spring or a charged battery gains mass in the same way.",
      "Einstein went all the way. Take the first part seriously too: a thing at rest has the energy E = m c², simply because it has mass. One gram is 9 × 10¹³ joules, as much as burning 3,000 tonnes of coal. When an electron meets its opposite, the positron, both vanish and all their mass goes off as light.",
    ] },
    { kind: "number", question: "A full phone battery holds 45,000 J more than an empty one. How much more mass does it have, in billionths of a gram? Use c² = 9 × 10¹⁶.", answer: 0.5, unit: "billionths of a gram", hint: "Mass is E/c², in kilograms. A kilogram is a thousand grams, so it is 10¹² billionths of a gram.", why: "45,000 ÷ (9 × 10¹⁶) = 5 × 10⁻¹³ kg, which is half a billionth of a gram. No scale can see it on a phone. In nuclear reactions the change is about a thousandth of the mass, and that is easily measured. The bomb that destroyed Hiroshima in 1945 released the energy of less than one gram." },
    { kind: "ask", question: "A strong sealed box holds air and a burning candle. The candle goes out, and the box cools until it is as warm as at the start. No atom got out. What does a perfect scale say?", answer: 1, options: [
      { text: "The same as before, because all the atoms are still there", why: "Counting atoms is not enough. They are now bound together more tightly, with less energy, and energy has mass." },
      { text: "Very slightly less than before", why: "Right. Heat left the box, and it carried mass away. For 10 grams of wax it is about five billionths of a gram." },
      { text: "Slightly more, because burning made energy", why: "Burning makes no energy. It only releases some, and here that has left the box." },
    ] },
    { kind: "read", title: "One thing seen from two sides", body: [
      "You and the crew disagree about times and about distances. Is there anything you agree on? Yes. Work out c² t² − x² for an event, and the crew's c² T² − X² gives the same number. Try it on the clock at the ship's tail, with c = 1. For you it was at x = 3 when t was 5: 25 − 9 = 16. For the crew it never left its place, and it showed 4: 16 − 0 = 16. Time and space are like the width and depth of one solid object, seen from different sides.",
      "Momentum and energy belong together in the same way. The three parts of momentum and the energy make up one quantity with four parts, a four-vector, and it changes between observers by the same rule as x, y, z and t. That idea has a lesson of its own soon.",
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
