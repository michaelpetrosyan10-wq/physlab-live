import type { Lesson } from "./types";

export const PART_1: Lesson[] = [
  {
    slug: "atoms", title: "Everything is made of atoms", question: "What is the world made of?", minutes: 10,
    description: "Learn how moving atoms explain heat, pressure, melting and evaporation, with a particle simulation and questions.",
    steps: [
      { kind: "read", title: "One idea explains a lot", body: [
        "Everything you can touch is made of atoms: tiny particles that never stop moving. Neighboring atoms cling together, but resist being pushed too close.",
        "They are extremely small. An atom is about 0.0000001 millimeters across. About a million of them, side by side, would only just span the thickness of a sheet of paper.",
      ] },
      { kind: "try", title: "Turn up the heat", body: ["Each dot is an atom of gas in a box. Move the temperature slider and watch what changes."], demo: { widget: "atoms" },
        saw: "Hotter means faster. Temperature is a measure of how vigorously atoms jiggle. Faster atoms also hit the walls harder and more often, and that is what pressure is." },
      { kind: "ask", question: "You leave a sealed bottle of air in the sun. Why does the pressure inside go up?", answer: 1, options: [
        { text: "Heat creates more atoms", why: "The number of atoms stays the same. The bottle is sealed." },
        { text: "The atoms move faster and hit the walls harder", why: "Right. Same atoms, same space, but more frequent and stronger hits." },
        { text: "The atoms swell up", why: "Atoms do not grow when heated. Their motion changes, not their size." },
      ] },
      { kind: "read", title: "Solid, liquid, gas", body: [
        "In ice, water molecules hold each other in a fixed pattern and only shake in place. Warm it and they shake loose: they stay close but slide past each other. That is liquid water. Warm it more and they fly apart as steam.",
        "Water molecules are the same in all three. Only their arrangement and motion change. Ice even floats because its pattern leaves gaps, so the same molecules take up more room.",
      ] },
      { kind: "ask", question: "Why does blowing on hot soup cool it?", answer: 2, options: [
        { text: "Your breath is cold", why: "Breath is around 35 °C, which does help a little with very hot soup, but there is a bigger reason." },
        { text: "It pushes the heat down into the bowl", why: "Heat is motion of atoms. A gentle breeze does not push it downward." },
        { text: "It carries away the fastest molecules that escaped", why: "Right. The fastest molecules are the ones that break free. Blowing removes them before they fall back, so the slower, cooler ones remain." },
      ] },
      { kind: "read", title: "Physical or chemical?", body: [
        "Melting and boiling only rearrange molecules. In a chemical reaction the atoms themselves swap partners. When carbon burns, each carbon atom grabs two oxygen atoms and forms carbon dioxide. The snap of joining gives the atoms extra motion, which we feel as heat.",
      ] },
      { kind: "ask", question: "Which of these is a chemical reaction?", answer: 0, options: [
        { text: "A nail rusting", why: "Right. Iron atoms join with oxygen to make a new substance." },
        { text: "Ice melting", why: "The molecules are still water. Only their arrangement changed." },
        { text: "Sugar dissolving in tea", why: "The sugar molecules separate and spread out, but each one stays sugar." },
      ] },
    ],
    recap: ["Matter is made of atoms in constant motion.", "Temperature measures how vigorously they move.", "Pressure is atoms hitting a surface.", "Chemical reactions change which atoms are joined together."],
  },
  {
    slug: "what-physics-is-about", title: "What physics is about", question: "How do we work out nature's rules?", minutes: 8,
    description: "How physicists test ideas, the four fundamental forces, and why quantum mechanics changed physics.",
    steps: [
      { kind: "read", title: "Watching a game without the rulebook", body: [
        "Imagine watching a board game nobody has explained to you. By watching long enough you could guess some rules, then test them on later moves. If a move breaks your rule, the rule was wrong.",
        "Physics works like that. We watch, guess a rule, work out what it predicts, and check. Experiment has the last word, however beautiful the idea.",
      ] },
      { kind: "ask", question: "An experiment, repeated carefully by many people, disagrees with a famous theory. What should change?", answer: 1, options: [
        { text: "The experiment, because the theory is famous", why: "Fame is not evidence. If careful tests keep disagreeing, the theory is wrong or incomplete." },
        { text: "The theory", why: "Right. It may still be useful in many cases, but it needs a limit or a replacement." },
        { text: "Nothing, both can be right", why: "They make different claims about the same event, so they cannot both be right." },
      ] },
      { kind: "read", title: "Four forces", body: [
        "As far as we know, everything that happens comes from four basic forces.",
        "Gravity pulls all matter together and rules planets and stars. The electromagnetic force acts between electric charges. It holds atoms and molecules together, so it is behind touch, friction, light and chemistry.",
        "Two others reach only across tiny distances, so we notice them mainly in the atomic nucleus. The strong force holds the nucleus together. The weak force lets some nuclei change type, which helps the Sun shine.",
      ] },
      { kind: "ask", question: "You push a door open. Which basic force is really doing the pushing?", answer: 0, options: [
        { text: "Electromagnetic", why: "Right. The electrons in your hand and in the door repel. The atoms never quite touch." },
        { text: "Strong", why: "The strong force reaches only across a nucleus, about 100,000 times smaller than an atom." },
        { text: "Gravity", why: "Gravity between you and the door exists, but it only attracts and is far too weak to notice." },
      ] },
      { kind: "read", title: "Small things play by different rules", body: [
        "For things the size of a ball, the older rules work beautifully. For atoms they fail. Very small things behave partly like waves and partly like particles, and we can only predict the chances of each result.",
        "This is quantum mechanics. One rule in it says you cannot know both the exact position and the exact momentum of a particle at once. That is not a fault in our tools. It is how nature is.",
      ] },
      { kind: "ask", question: "Why don't we notice quantum effects when we throw a ball?", answer: 2, options: [
        { text: "Quantum rules do not apply to balls", why: "They do apply. They just give the same answer as the everyday rules to incredible precision." },
        { text: "Balls move too fast", why: "Speed is not the reason. A ball at rest shows no visible quantum fuzziness either." },
        { text: "The ball is so heavy that the uncertainty is far too small to see", why: "Right. The effect shrinks as mass grows." },
      ] },
    ],
    recap: ["Physics guesses rules and tests them. Experiment decides.", "Four basic forces: gravity, electromagnetic, strong and weak.", "Everyday touch and friction are electromagnetic.", "At atomic size, nature follows quantum rules."],
  },
  {
    slug: "physics-and-other-sciences", title: "Physics and the other sciences", question: "How does physics connect to life, stars and rocks?", minutes: 7,
    description: "How physics underlies chemistry, biology, astronomy and geology, with questions that explain each answer.",
    steps: [
      { kind: "read", title: "The same atoms everywhere", body: [
        "Chemistry is about how atoms join, which comes down to how their electrons behave. That is physics, although working it out for a large molecule is often too hard to do exactly.",
        "Biology runs on it too. Nerve signals are electrical, carried by charged atoms moving through the thin membrane around each cell. Proteins do their jobs because of their shapes, and those shapes come from forces between atoms.",
      ] },
      { kind: "ask", question: "What carries a signal along a nerve?", answer: 1, options: [
        { text: "Electrons flowing, as in a wire", why: "It is electrical, but not a wire. The signal is far slower than one in copper." },
        { text: "Charged atoms crossing the cell's membrane", why: "Right. The change at one spot triggers the next, so the signal travels along." },
        { text: "Sound waves", why: "Nerve signals are electrical and chemical." },
      ] },
      { kind: "read", title: "Reading the stars", body: [
        "How can we know what a star is made of without going there? Hot atoms give off light in particular colors, and each element has its own set, like a fingerprint. Spread starlight with a prism and you can read off its elements.",
        "The stars turn out to be made of the same atoms as the Earth, though mostly hydrogen and helium. They shine because hydrogen nuclei join into helium and release energy. Most of the heavier atoms in your body were made inside stars.",
      ] },
      { kind: "ask", question: "How do we know there is iron in the Sun?", answer: 2, options: [
        { text: "A spacecraft brought some back", why: "No probe has sampled the Sun's iron and returned it. We knew long before spaceflight." },
        { text: "We assume it matches the Earth", why: "We do not need to assume it. There is direct evidence in the light." },
        { text: "Sunlight carries iron's own pattern of colors", why: "Right. The same pattern shows up in iron heated in a lab." },
      ] },
      { kind: "read", title: "Some questions are about history", body: [
        "Most physics asks what the rules are. Geology, astronomy and biology also ask how things came to be this way: how continents moved, how stars formed, how life developed.",
        "And some everyday things are still hard. We know the rules for flowing water very well, but turbulent flow, like a rushing river, is still very difficult to predict in detail.",
      ] },
      { kind: "ask", question: "We know the rules for water. Why is a rushing river still hard to predict?", answer: 0, options: [
        { text: "Tiny differences grow, and the rules are very hard to solve", why: "Right. Knowing a rule and working out everything it leads to are different problems." },
        { text: "Rivers do not follow physics", why: "They follow it exactly. The difficulty is in the calculation." },
        { text: "Nobody has studied it", why: "It has been studied for centuries, and still is." },
      ] },
    ],
    recap: ["Chemistry and biology rest on how atoms and charges behave.", "Light from a star reveals what it is made of.", "Knowing the rules does not always make prediction easy."],
  },
  {
    slug: "conservation-of-energy", title: "Energy is never lost", question: "Where does energy go?", minutes: 12,
    description: "Learn conservation of energy with a pendulum and a sliding block: height, movement and heat, with worked numbers.",
    steps: [
      { kind: "read", title: "A number that never changes", body: [
        "Nature keeps a strict account. There is a quantity called energy that you can work out for any situation, and however things change, the total stays the same.",
        "Think of money moving between your pocket, a drawer and the bank. Each amount changes, but if none comes in or goes out, the total is the same. Energy is like that, except there are no actual coins. It is a number we can always calculate, in different forms.",
      ] },
      { kind: "try", title: "Height into speed", body: ["Release the pendulum. Watch the two energy numbers as it swings, and add them up at any moment."],
        demo: { module: "pendulum", params: { length: 1, mass: 2, angle: 60 }, sliders: ["angle", "mass"] },
        saw: "Energy of height turns into energy of movement and back again. Each number changes all the time, but their sum does not." },
      { kind: "ask", question: "At which point is the pendulum moving fastest?", answer: 1, options: [
        { text: "At the highest point", why: "There it stops for an instant. All its energy is stored as height." },
        { text: "At the lowest point", why: "Right. It has given up all the height it can, so the most energy is in movement." },
        { text: "Its speed never changes", why: "Watch the speed reading: it rises and falls on every swing." },
      ] },
      { kind: "read", title: "Putting numbers on it", body: [
        "Energy of height is weight times height: m g h. Lift 2 kg by 3 meters where g is 9.8, and you store 2 × 9.8 × 3 = 58.8 joules.",
        "Energy of movement is ½ m v². The speed is squared, so doubling the speed takes four times the energy. That is why stopping distances grow so quickly for faster cars.",
      ] },
      { kind: "number", question: "A 3 kg cat climbs a 2 m fence. With g = 9.8 m/s², how much energy did it store?", answer: 58.8, unit: "J", hint: "Multiply mass, g and height.", why: "3 × 9.8 × 2 = 58.8 joules." },
      { kind: "try", title: "Where does it go?", body: ["Now slide a block down a rough ramp. It starts with energy of height, but friction is rubbing the whole way. Change the sliding friction and run it again."],
        demo: { module: "incline", params: { angle: 35, mass: 5, staticFriction: 0.5, kineticFriction: 0.3 }, sliders: ["angle", "kineticFriction"] },
        saw: "More friction means less speed at the bottom. The missing energy became heat: the atoms in the block and the ramp now jiggle a little faster. Turn it up too far and the block does not slide at all." },
      { kind: "ask", question: "A ball bounces lower and lower until it stops. What happened to its energy?", answer: 2, options: [
        { text: "It was used up", why: "Energy is never used up. It only changes form." },
        { text: "Gravity took it", why: "Gravity trades height for speed and back without loss." },
        { text: "It spread out as heat and sound", why: "Right. The ball, floor and air are very slightly warmer. The energy is all still there, but no longer useful." },
      ] },
      { kind: "number", question: "A 1 kg ball falls 5 m with no air. With g = 10 m/s², how fast is it moving at the bottom?", answer: 10, unit: "m/s", hint: "Set m g h equal to ½ m v². The mass cancels, so v = √(2 g h).", why: "√(2 × 10 × 5) = √100 = 10 m/s. The mass did not matter." },
    ],
    recap: ["The total energy never changes.", "Energy of height is m g h. Energy of movement is ½ m v².", "Friction turns useful energy into heat.", "“Using” energy really means spreading it out."],
  },
  {
    slug: "time-and-distance", title: "Measuring time and distance", question: "How do we measure what we cannot reach?", minutes: 10,
    description: "How physicists measure time and distance, from pendulum clocks to atomic decay and the parallax of stars.",
    steps: [
      { kind: "read", title: "What makes a clock?", body: [
        "To measure time you need something that repeats: a heartbeat, a swinging weight, the Sun coming up. You count the repeats. A clock is good if its count agrees with other independent repeating things.",
      ] },
      { kind: "try", title: "Build a one-second clock", body: ["A pendulum makes a good clock because each swing takes the same time. Adjust the length until the pendulum takes 2 seconds to go there and back, which is one second each way. Use the period shown below."],
        demo: { module: "pendulum", params: { length: 0.5, mass: 1, angle: 10 }, sliders: ["length", "mass"] },
        saw: "A length close to 1 meter gives 2 seconds, and changing the mass does nothing. Real pendulum clocks used exactly this." },
      { kind: "ask", question: "A pendulum clock runs slow. How do you fix it?", answer: 0, options: [
        { text: "Shorten the pendulum", why: "Right. A shorter pendulum swings faster, so the clock counts more quickly." },
        { text: "Use a lighter weight", why: "The mass makes no difference to the time of a swing." },
        { text: "Lengthen the pendulum", why: "That makes each swing longer, so the clock would run even slower." },
      ] },
      { kind: "read", title: "Clocks for very long times", body: [
        "Some atoms fall apart at a steady rate. The half-life is the time for half of them to change. After one half-life half are left, after two a quarter, after three an eighth.",
        "Carbon-14 has a half-life of about 5,700 years. Living things keep taking in fresh carbon, but stop when they die. By measuring how much carbon-14 is left in old wood, we learn how long ago the tree died.",
      ] },
      { kind: "number", question: "A piece of wood has one quarter of its original carbon-14. With a half-life of 5,700 years, how old is it?", answer: 11400, unit: "years", hint: "How many times do you halve to reach a quarter?", why: "Two halvings, so 2 × 5,700 = 11,400 years." },
      { kind: "read", title: "Distances you cannot walk", body: [
        "Hold up a finger and look with one eye, then the other. The finger seems to jump against the background. The closer it is, the bigger the jump. With that shift and the distance between your eyes, you can work out how far away the finger is.",
        "Astronomers do the same with stars, looking from opposite sides of the Earth's orbit, six months apart. For tiny things we use waves instead: the spacing of atoms can be measured from the patterns X-rays make when they pass through a crystal.",
      ] },
      { kind: "ask", question: "Star A shifts twice as much as star B over six months. Which is closer?", answer: 0, options: [
        { text: "Star A, about half as far", why: "Right. A bigger shift means closer, just like your finger." },
        { text: "Star B", why: "Try it with your finger: moving it farther makes the jump smaller." },
        { text: "You cannot tell", why: "The shift is exactly what tells you the distance." },
      ] },
    ],
    recap: ["A clock is something that repeats evenly.", "Decaying atoms measure thousands or billions of years.", "Looking from two places reveals distance."],
  },
  {
    slug: "probability", title: "Probability", question: "How can we be sure about things that are random?", minutes: 10,
    description: "Learn probability with a coin-flip simulation: chance, spread, and why large numbers are predictable.",
    steps: [
      { kind: "read", title: "Chance is a kind of knowledge", body: [
        "You cannot say how one coin will land. You can say that out of many flips, about half will be heads. The probability of something is the fraction of times you expect it to happen: ½ for heads, 1/6 for rolling a four.",
        "“About half” is important. You would be surprised to get exactly 500 heads in 1,000 flips, and very surprised to get 700. We need a way to say how far off is normal.",
      ] },
      { kind: "try", title: "Flip 100 coins, many times", body: ["Each press flips 100 coins and stacks a block above the number of heads. Do it many times and watch the shape that forms."], demo: { widget: "coins" },
        saw: "The results pile up into a hill around 50. Most land between 45 and 55. Each result is random, but the shape of the hill is not." },
      { kind: "ask", question: "You flipped heads five times in a row. What is the chance the next flip is heads?", answer: 1, options: [
        { text: "Less than half, tails is due", why: "The coin has no memory. Nothing pushes it to even things out." },
        { text: "Exactly half", why: "Right. Each fair flip is independent of the ones before." },
        { text: "More than half, heads is on a streak", why: "A streak in a fair coin says nothing about the next flip." },
      ] },
      { kind: "read", title: "How far off is normal?", body: [
        "For N coin flips, the number of heads typically lands within about ½√N of the middle. For 100 flips that is 5. For 10,000 it is 50.",
        "Look at what happens to the fraction. An error of 5 in 100 is 5%. An error of 50 in 10,000 is only 0.5%. The more you flip, the closer the fraction gets to one half, even though the count can be farther off.",
      ] },
      { kind: "number", question: "You flip 400 coins. About how far from 200 heads is a typical result?", answer: 10, unit: "heads", hint: "Use ½√N.", why: "√400 = 20, and half of that is 10. So 190 to 210 is ordinary." },
      { kind: "read", title: "Why this matters in physics", body: [
        "A breath of air holds about 10²² molecules, each moving at random. Yet its pressure is perfectly steady, because with numbers that large the random part is far too small to notice.",
        "In atoms, chance goes deeper. Quantum mechanics gives only the probability of finding an electron at each place. We picture the electron in an atom as a cloud, thicker where it is more likely to be found.",
      ] },
      { kind: "ask", question: "Why is the air pressure in your room so steady if every molecule moves randomly?", answer: 2, options: [
        { text: "The molecules agree on a speed", why: "They have a huge range of speeds and change them at every collision." },
        { text: "The walls smooth it out", why: "The walls just feel the hits. Something about the hits is already steady." },
        { text: "There are so many that the randomness averages out", why: "Right. The typical error, as a fraction, shrinks as the number grows." },
      ] },
    ],
    recap: ["Probability is the fraction you expect over many tries.", "Independent events have no memory.", "Typical spread for N flips is about ½√N.", "Huge numbers make random things predictable."],
  },
  {
    slug: "gravity", title: "Gravity", question: "What holds the solar system together?", minutes: 12,
    description: "Learn Newton's law of gravity and Kepler's laws by launching planets, with worked questions.",
    steps: [
      { kind: "read", title: "One rule for apples and moons", body: [
        "Every piece of matter pulls on every other piece. The pull grows with both masses and weakens with distance squared: twice as far apart means a quarter of the pull, three times as far means a ninth.",
        "F = G m₁ m₂ / r². Newton's great step was to see that the force pulling an apple down is the same one holding the Moon.",
      ] },
      { kind: "ask", question: "If the Earth were twice as far from the Sun, how strong would the Sun's pull on it be?", answer: 1, options: [
        { text: "Half as strong", why: "That would be plain division. Gravity depends on the distance squared." },
        { text: "A quarter as strong", why: "Right. Twice the distance, squared, is 4, so the pull is divided by 4." },
        { text: "The same", why: "Gravity does weaken with distance, though it never quite reaches zero." },
      ] },
      { kind: "try", title: "Falling without landing", body: ["The Moon is falling toward the Earth all the time. It just moves sideways fast enough to keep missing. Launch this planet at different speeds and find a slow one, a circular one and one that escapes."],
        demo: { module: "orbit", params: { speed: 24, distance: 1 }, sliders: ["speed"] },
        saw: "Near 30 km/s the orbit is almost a circle. Slower gives a squashed loop that dives toward the star. Above about 42 km/s the planet never comes back." },
      { kind: "read", title: "Kepler's patterns", body: [
        "Before Newton, Johannes Kepler studied years of careful planet measurements and found three patterns. Orbits are ellipses, with the Sun at one focus. A planet speeds up when it is closer to the Sun. And bigger orbits take longer: the square of the time goes as the cube of the size.",
        "Newton showed that all three follow from his one law. That is what made it convincing.",
      ] },
      { kind: "number", question: "A planet orbits 4 times farther from the Sun than the Earth. How many years does one orbit take?", answer: 8, unit: "years", hint: "T² = a³. With a = 4, work out 4³ and take the square root.", why: "4³ = 64, and √64 = 8 years." },
      { kind: "ask", question: "Why do astronauts float in the Space Station?", answer: 2, options: [
        { text: "There is no gravity up there", why: "At that height gravity is still about 90% as strong as on the ground." },
        { text: "They are beyond the atmosphere", why: "Air has nothing to do with it. The Moon has no air and you would still stand on it." },
        { text: "They and the station are falling together", why: "Right. They fall around the Earth at the same rate, so nothing presses them to the floor." },
      ] },
      { kind: "read", title: "What it does not say", body: [
        "The law says how strong gravity is, not how one mass reaches across empty space to pull another. Newton knew this bothered people, and offered no mechanism.",
        "Einstein later gave a deeper picture, in which mass bends space and time. For most purposes the two agree. Near very heavy objects, or for precise satellite clocks, Einstein's is the one that works.",
      ] },
    ],
    recap: ["Gravity acts between all masses and falls off as distance squared.", "An orbit is a fall that keeps missing.", "Kepler's laws follow from Newton's.", "Floating in orbit is free fall, not zero gravity."],
  },
  {
    slug: "describing-motion", title: "Describing motion", question: "What do speed and acceleration really mean?", minutes: 11,
    description: "Learn position, velocity and acceleration with an interactive cart, graphs and worked problems.",
    steps: [
      { kind: "read", title: "How fast, right now?", body: [
        "Your speedometer reads 50 miles an hour as you leave your street. But you have gone only a few hundred yards. How can it say 50 miles?",
        "Speed at an instant does not mean you covered 50 miles. It means that in a very short moment you went a distance that, kept up for an hour, would come to 50 miles. To find it, divide a tiny distance by the tiny time it took. The shorter the moment, the better the answer.",
      ] },
      { kind: "try", title: "Read the dots", body: ["Dots mark the cart's position every second. Start with zero acceleration, then turn it up."],
        demo: { module: "motion", params: { velocity: 4, acceleration: 0, time: 5 }, sliders: ["velocity", "acceleration"] },
        saw: "At steady speed the dots are evenly spaced. With acceleration the gaps grow, because the cart covers more ground each second." },
      { kind: "ask", question: "The gaps between the dots get smaller and smaller. What is the cart doing?", answer: 0, options: [
        { text: "Slowing down", why: "Right. It covers less distance in each second." },
        { text: "Moving backwards", why: "It could later, but shrinking gaps only mean it is covering less ground each second." },
        { text: "Speeding up", why: "Then the gaps would grow." },
      ] },
      { kind: "read", title: "Acceleration", body: [
        "Velocity is speed with a direction. Acceleration is how quickly velocity changes. If a car goes from 0 to 20 m/s in 5 seconds, its velocity grows by 4 m/s every second, so its acceleration is 4 m/s².",
        "Slowing down is acceleration too, and so is turning, because the direction of the velocity changes. On Earth, anything dropped speeds up by about 9.8 m/s every second if air does not matter.",
      ] },
      { kind: "number", question: "A bike goes from 2 m/s to 8 m/s in 3 seconds. What is its acceleration?", answer: 2, unit: "m/s²", hint: "Divide the change in velocity by the time.", why: "(8 − 2) / 3 = 2 m/s². It gains 2 m/s every second." },
      { kind: "read", title: "How far does it go?", body: [
        "From rest with steady acceleration, the distance is ½ a t². The time is squared, so in twice the time it goes four times as far.",
        "Where does the ½ come from? The speed climbs evenly from 0 to a t, so the average speed is half of that. Average speed times time gives ½ a t × t.",
      ] },
      { kind: "number", question: "You drop a stone into a well and hear it land after 2 seconds. With g = 9.8 m/s², how deep is the well?", answer: 19.6, unit: "m", hint: "Use ½ g t².", why: "½ × 9.8 × 2² = 19.6 m. Sound takes a moment to come back up, so the real well is a little less deep." },
      { kind: "ask", question: "You throw a ball straight up. At the very top, what is its acceleration?", answer: 2, options: [
        { text: "Zero, because it has stopped", why: "Its velocity is zero for an instant, but the velocity is still changing, so it is accelerating." },
        { text: "Upward", why: "Nothing pushes it up once it leaves your hand." },
        { text: "9.8 m/s² downward, the same as always", why: "Right. If the acceleration were zero there, the ball would hang in the air." },
      ] },
    ],
    recap: ["Instant speed is a tiny distance divided by a tiny time.", "Acceleration is how quickly velocity changes.", "From rest, distance is ½ a t².", "Something can be stopped and accelerating at once."],
  },
  {
    slug: "newtons-laws", title: "Newton's laws of motion", question: "Why do things move the way they do?", minutes: 12,
    description: "Learn Newton's laws through springs and falling balls, and how to predict motion one small step at a time.",
    steps: [
      { kind: "read", title: "Left alone, things keep going", body: [
        "It seems natural that moving things stop. Newton's first law says the opposite: with no overall force, a moving thing keeps moving in a straight line at the same speed, forever. Things stop around us because friction and air push on them.",
        "So force is not what keeps something moving. Force is what changes its motion.",
      ] },
      { kind: "ask", question: "A spacecraft is coasting far from any star with its engine off. What happens to its speed?", answer: 1, options: [
        { text: "It slowly drops", why: "Something would have to push against it, and out there almost nothing does." },
        { text: "It stays the same", why: "Right. No force, no change." },
        { text: "It stops when the fuel runs out", why: "Fuel is only needed to change its motion, not to keep it going." },
      ] },
      { kind: "read", title: "Force, mass and acceleration", body: [
        "The second law says how much motion changes: F = m a. A bigger force gives more acceleration. A bigger mass gives less. Push a shopping cart and a truck equally hard and you can feel the difference.",
        "Mass is not weight. Mass is how hard something is to speed up or slow down, and it is the same everywhere. Weight is the pull of gravity on it, so it is smaller on the Moon.",
      ] },
      { kind: "number", question: "What force gives a 4 kg box an acceleration of 3 m/s²?", answer: 12, unit: "N", hint: "F = m a.", why: "4 × 3 = 12 newtons." },
      { kind: "try", title: "A force that keeps changing", body: ["A spring pulls harder the farther you stretch it, so the force changes from moment to moment. Run it, then compare a heavy block with a light one."],
        demo: { module: "oscillator", params: { springConstant: 20, mass: 1, damping: 0, displacement: 0.8 }, sliders: ["mass", "springConstant"] },
        saw: "More mass makes it swing more slowly, because the same force changes its motion less. A stiffer spring speeds it up." },
      { kind: "read", title: "Predicting the future, one step at a time", body: [
        "How do you work out motion when the force keeps changing? In small steps. From the position, find the force. From the force, find the acceleration. Use that to update the velocity, then the position, a fraction of a second later. Then repeat.",
        "That is all this site's simulations do, hundreds of times a second, with a careful way of averaging within each step. The same method predicts the paths of planets and spacecraft.",
      ] },
      { kind: "ask", question: "A block is at 1.00 m, moving at 2 m/s. Roughly where is it 0.1 seconds later?", answer: 0, options: [
        { text: "1.20 m", why: "Right. 2 m/s for 0.1 s adds 0.2 m." },
        { text: "3.00 m", why: "It would take a full second to go 2 m." },
        { text: "1.02 m", why: "That would be only 0.01 seconds of motion." },
      ] },
      { kind: "ask", question: "A book rests on a table. Gravity pulls it down. Why doesn't it accelerate?", answer: 2, options: [
        { text: "Gravity stops at the table", why: "Gravity still pulls. You can feel it if you hold the book." },
        { text: "Its mass is too large", why: "Any mass accelerates if there is an overall force." },
        { text: "The table pushes up just as hard", why: "Right. The forces add up to zero, and it is the total that matters." },
      ] },
    ],
    recap: ["With no overall force, motion does not change.", "F = m a.", "Mass is resistance to change. Weight is a force.", "Small steps can predict any motion."],
  },
  {
    slug: "momentum", title: "Momentum", question: "What stays the same in every collision?", minutes: 11,
    description: "Learn conservation of momentum with colliding carts, recoil and rockets, with worked questions.",
    steps: [
      { kind: "read", title: "Push and you are pushed", body: [
        "Newton's third law: when one thing pushes another, it is pushed back equally hard in the opposite direction. Stand on a skateboard and shove a wall, and you roll away.",
        "This has a powerful result. Momentum is mass times velocity, m v. When two things push on each other, one gains exactly as much momentum as the other loses. So, if nothing outside pushes on them, the total never changes.",
      ] },
      { kind: "try", title: "Crash some carts", body: ["Run the collision, then change the bounciness and masses. Watch the total momentum below."],
        demo: { module: "collision", params: { mass1: 3, mass2: 1, bounciness: 1, velocity1: 2, velocity2: 0 }, sliders: ["mass1", "mass2", "bounciness"] },
        saw: "The total momentum is the same before and after, every time. The movement energy only survives when the carts are perfectly bouncy." },
      { kind: "ask", question: "Two carts stick together after a crash. Which total is the same as before?", answer: 0, options: [
        { text: "Momentum", why: "Right. Momentum is conserved in every collision." },
        { text: "Movement energy", why: "Some of it turned into heat and bending. Set bounciness to 0 above and check." },
        { text: "Speed", why: "Speeds usually change a lot. It is mass times velocity, added up, that stays the same." },
      ] },
      { kind: "number", question: "A 2 kg cart at 3 m/s hits a 1 kg cart at rest and they stick. How fast do they move together?", answer: 2, unit: "m/s", hint: "Total momentum before is 2 × 3. Divide by the total mass.", why: "6 / 3 = 2 m/s." },
      { kind: "read", title: "Rockets push on nothing", body: [
        "A rocket does not push against air or the ground. It throws gas backwards at high speed. The gas carries momentum one way, so the rocket gains the same amount the other way. That is why rockets work in empty space.",
        "Direction matters here. Momentum to the left counts as negative, so two equal and opposite amounts add up to zero.",
      ] },
      { kind: "ask", question: "You stand still on smooth ice holding a heavy ball, then throw it forward. What happens to you?", answer: 1, options: [
        { text: "Nothing", why: "The total was zero, so if the ball has forward momentum something must balance it." },
        { text: "You slide backward", why: "Right. Your backward momentum equals the ball's forward momentum." },
        { text: "You slide forward with the ball", why: "Then the total momentum would no longer be zero." },
      ] },
      { kind: "number", question: "A 60 kg skater at rest throws a 3 kg ball at 10 m/s. How fast does the skater slide back?", answer: 0.5, unit: "m/s", hint: "The skater's momentum equals the ball's, 3 × 10.", why: "30 / 60 = 0.5 m/s." },
      { kind: "read", title: "Deeper than Newton", body: [
        "Newton's laws need adjusting near the speed of light and inside atoms. Conservation of momentum survives in both. Even light carries momentum, and presses very gently on whatever it hits.",
        "Laws like this one, and conservation of energy, are among the most reliable things we know.",
      ] },
    ],
    recap: ["Forces come in equal and opposite pairs.", "With no outside push, total momentum, m v added up, never changes.", "Movement energy can be lost in a crash. Momentum cannot.", "Rockets move by throwing mass the other way."],
  },
];
