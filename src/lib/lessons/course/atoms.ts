import type { Lesson } from "../types";

export const LESSON: Lesson = {
  slug: "atoms", title: "Everything is made of atoms", question: "What is the world made of?", minutes: 35,
  description: "Learn how moving atoms explain heat, pressure, ice, evaporation, salt water and fire, how we know they exist, with live graphs and questions.",
  steps: [
    { kind: "read", title: "One idea explains a lot", body: [
      "Break a cookie in half. Break the half in half, and go on. The crumbs soon get too small for your fingers, but suppose you had ever finer tools. Could you go on forever? People argued about this for more than two thousand years. The answer is no. Around the 75th halving you would reach the smallest grains of sugar there are. Each is a little cluster of still smaller pieces. Break the cluster, and what you have is no longer sugar at all.",
      "The smaller pieces are called atoms, and the big idea of this lesson fits in three short facts. All matter is built from them. They are never still. And two neighboring atoms act as if there were a spring between them: move them apart and it pulls, press them together and it pushes. If all of science were lost and you could save one idea for the people after you, this would be a strong choice. Watch how much of the world follows from it.",
      "Atoms are extremely small. One is about 0.0000001 millimeters across. If every atom swelled to the size of a grain of sand 1 millimeter wide, a sheet of paper would become 1 kilometer thick.",
    ] },
    { kind: "read", title: "Into a drop of water", body: [
      "Take a drop of water 4 millimeters wide and magnify it a thousand times. Now it is as wide as a room, and the water still looks smooth. If it came from a pond, you would meet small creatures swimming in it. Magnify all that a thousand times more. The drop is as wide as a town, 4 kilometers, and at last it looks grainy. It is packed with specks no bigger than fine sand, and every one of them is shaking.",
      "Each speck is a group of three atoms: one oxygen with two hydrogens stuck to it, in the shape of a wide V. A group of atoms joined together is called a molecule. This one drop holds more than a thousand billion billion of them. They jostle, turn and slide past each other all the time, and that is why water flows.",
      "Yet the drop does not fly apart. Something must hold the molecules close. And you cannot squash it into a smaller drop, so something must also keep them from getting too close. Let us look at that force, in the simplest case there is: two single atoms.",
    ] },
    { kind: "try", title: "Cling and push", body: ["The graph shows the force between two argon atoms at different distances. Above zero the atoms push each other apart. Below zero they pull together. Slide the distance and find where the force is zero. (The unit, a piconewton, is a millionth of a millionth of a newton. A newton is about the weight of a small apple. A nanometer is a millionth of a millimeter.)"], demo: { plot: "atomforce" },
      saw: "The force is zero at about 0.38 nanometers. A little farther out the atoms pull weakly, and far apart they ignore each other. A little closer and the push rises like a wall. Two atoms left alone settle at the distance in between." },
    { kind: "ask", question: "A steel spoon is hard to stretch and also hard to squash. What does that say about its atoms?", answer: 2, options: [
      { text: "They are glued to each other and cannot move at all", why: "They do move: every atom in the spoon is shaking right now. They keep their places because of forces, not glue." },
      { text: "They touch like solid marbles, with nothing between them", why: "Marbles would explain why it is hard to squash, but a pile of marbles comes apart easily. Something must also pull." },
      { text: "They sit where pull and push balance, and resist being moved either way", why: "Right. Stretch the spoon and the pull brings the atoms back. Squash it and the push does." },
    ] },
    { kind: "try", title: "Turn up the heat", body: ["In a gas the atoms are far apart, about ten times their own size in ordinary air, so they fly freely between bumps. Each dot is an atom of gas in a box. Move the temperature slider and watch what changes. Then let the number of hits settle, double the number of atoms, and compare."], demo: { widget: "atoms" },
      saw: "Hotter means faster. What we call heat is the jiggling of atoms, and temperature measures how vigorous it is. Faster atoms also hit the walls harder and more often. That steady drumming of hits is what pressure is. And twice as many atoms give twice as many hits." },
    { kind: "read", title: "Pressure is drumming", body: [
      "Picture rain on a tin roof. Each drop gives a tiny knock, but millions of them make a steady push. Air does this to every surface: its molecules arrive at about 500 meters a second. Pressure is the push on each square meter: pressure = force ÷ area. For ordinary air it is about 100,000 newtons on every square meter, the weight of ten small cars.",
      "Now reason. Put twice as many molecules in the same box, at the same temperature, and there are twice as many hits. So the pressure doubles. In a thin gas, pressure is proportional to density, which means how much gas is packed into each bit of space. (In a very crowded gas the rule slips a little, because the molecules take up room themselves and pull on each other.)",
      "Warm the gas instead and the pressure rises too. The pattern is simplest if we count temperature from the point where the jiggling is as small as it can be. That point is −273 °C, called absolute zero. Degrees counted from there are called kelvins (K), so a room at 27 °C is at 300 K. Double the temperature in kelvins, in a sealed box, and the pressure doubles.",
      "Both facts fit on one line: p = a fixed number × n × T. In words, the pressure p grows in step with n, the number of molecules in each cubic meter, and with T, the temperature in kelvins.",
    ] },
    { kind: "number", question: "The palm of a hand is about 0.01 square meters. Air pushes with 100,000 newtons on each square meter. How hard does the air push on one palm, in newtons?", answer: 1000, unit: "N", hint: "Pressure = force ÷ area, so force = pressure × area.", why: "100,000 × 0.01 = 1,000 N, about the weight of a 100 kg person. You do not notice, because the air pushes just as hard on the back of your hand, and the flesh in between pushes back." },
    { kind: "ask", question: "You leave a sealed bottle of air in the sun. Why does the pressure inside go up?", answer: 1, options: [
      { text: "Heat creates more atoms", why: "The number of atoms stays the same. The bottle is sealed." },
      { text: "The atoms move faster and hit the walls harder", why: "Right. Same atoms, same space, but more frequent and stronger hits." },
      { text: "The atoms swell up and press on each other", why: "Atoms do not grow when heated. Their motion changes, not their size." },
    ] },
    { kind: "read", title: "Work one through: a tank in a fire", body: [
      "A steel tank holds gas at 20 °C and a pressure of 200 kPa. (A kilopascal, kPa, is 1,000 newtons on each square meter, so ordinary air is at 100 kPa.) A fire heats the tank to 313 °C. What is the pressure now?",
      "First turn both temperatures into kelvins, by adding 273. We need a scale on which zero means “as little jiggling as possible”. 20 °C is 293 K, and 313 °C is 586 K.",
      "Now compare. 586 ÷ 293 = 2, so the temperature has doubled. The tank is stiff and nothing gets out, so n is the same as before. The pressure must then grow in step with T alone. It doubles too, to 400 kPa.",
      "Why not compare the Celsius numbers? 313 is almost 16 times 20. But by that rule a gas at 0 °C would have no pressure at all, and on the first frosty morning every car tire would be flat. Zero Celsius is only the point where water freezes. The atoms of a gas know nothing about it.",
    ] },
    { kind: "number", question: "Back to the bottle in the sun. It was sealed at 27 °C with a pressure of 100 kPa. The sun warms it to 57 °C. What is the pressure now?", answer: 110, unit: "kPa", hint: "Add 273 to each temperature to get kelvins. By what factor did the temperature grow? The pressure grows by the same factor.", why: "27 °C is 300 K and 57 °C is 330 K. 330 ÷ 300 = 1.1, so the pressure is 1.1 × 100 = 110 kPa. If you got about 211, you compared 57 with 27. Celsius numbers do not start where the jiggling does." },
    { kind: "try", title: "Squeeze a gas quickly", body: ["Pump up a bicycle tire and the pump gets hot. Why? Think of a ball thrown at a wall that is moving toward you: it comes back faster than it left. Gas atoms bounce off the advancing piston in the same way. An atom arriving at 500 m/s at a piston coming in at 10 m/s leaves at 520 m/s. So the graph has two curves: a slow squeeze, where the extra heat has time to leak away, and a quick one, where it stays in the gas."], demo: { plot: "squeeze" },
      saw: "Half the space gives twice the pressure if you go slowly, and more than that if you go quickly, because the gas is also hotter. Squeezed to a tenth, air reaches over 400 °C. A diesel engine lights its fuel this way, with no spark. Run it in reverse and a gas that pushes a piston out gets colder, because atoms bounce slower off a wall that is moving away." },
    { kind: "read", title: "Solid, liquid, gas", body: [
      "In ice, water molecules hold each other in a fixed pattern and only shake in place. A solid with such a repeating pattern is called a crystal. Warm it and they shake loose: they stay close but slide past each other. That is liquid water. Warm it more and they fly apart as steam, which spreads through any room you give it. The molecules are the same in all three. Only their arrangement and motion change. In a crystal the order runs from one end to the other, so push one side and the whole block moves. In a liquid each molecule keeps order only with its nearest neighbors, and not for long. That is why it pours.",
      "In ice, each molecule holds four neighbors, and the pattern builds six-sided rings. That is why snowflakes have six arms. The rings have empty space in the middle. When ice melts, the pattern falls in and molecules fill the gaps, so water takes up less room than ice. Most materials do the opposite and shrink when they freeze.",
      "What happens at absolute zero? The atoms do not stop. They keep a smallest possible jiggle that cannot be taken away. For helium even that is enough to matter: its atoms pull on each other so weakly that it stays liquid however cold you make it, unless you also squeeze it to about 25 times normal air pressure. Why a last bit of motion must remain is a story for quantum mechanics.",
    ] },
    { kind: "ask", question: "A full glass bottle of water is left in the freezer and cracks. Why?", answer: 0, options: [
      { text: "The molecules lock into an open pattern that needs more room", why: "Right. Water grows by about 9% when it freezes. The same gaps are why ice floats." },
      { text: "The molecules get bigger as they cool", why: "Each molecule keeps its size. It is the spaces between them that changed." },
      { text: "Air gets in and pushes outward", why: "No air is needed. The ice itself takes up more space than the water did." },
    ] },
    { kind: "read", title: "Traffic at the water's surface", body: [
      "Look closely at the surface of a glass of water. Molecules below are pulled from every side. One at the surface is held only from below and beside. They do not all have the same speed, so now and then one near the surface gets an extra hard knock and flies off into the air. That is evaporation.",
      "Meanwhile water molecules already in the air come back, hit the surface and stick. So there is traffic both ways. In an open glass in a dry room more leave than return, and the water slowly disappears. With a lid on, the air above fills up until as many return as leave.",
      "The molecules that leave are the fast ones. Those that stay are slower on average, so the water left behind is colder. This is how sweat cools you. Water in the form of a gas is called water vapor. When it turns back into liquid it gives out heat. That is part of why steam burns so badly.",
      "Air also dissolves: a few oxygen and nitrogen molecules get in among the water molecules and wander there. Fish breathe that oxygen. The bubbles on the wall of a glass left standing overnight are air coming back out. Soda is the same traffic in a hurry. Carbon dioxide was pushed into it under high pressure. Open the bottle and that pressure is gone, so far more leaves than returns, and it fizzes.",
    ] },
    { kind: "try", title: "Who can escape?", body: ["Only molecules with enough energy can break free, and those are rare. The graph shows how quickly their share grows with temperature. The electronvolt (eV) is a unit of energy small enough for single molecules. For water it takes about 0.45 eV to escape. Set the slider there first, then try others."], demo: { plot: "arrhenius" },
      saw: "At 20 °C only a few percent as many can escape as at 100 °C. A modest rise in temperature makes a big difference, because the escapers all come from the fast end of the crowd. Raise the energy needed and the curve gets steeper still." },
    { kind: "ask", question: "A jar half full of water is tightly closed. For months the water level does not move. What are the molecules doing?", answer: 1, options: [
      { text: "None leave the water, because the lid stops them", why: "The lid is far above the surface. A molecule about to leave knows nothing of it." },
      { text: "Huge numbers leave and return, at equal rates", why: "Right. This is called equilibrium: nothing seems to happen, but only because two busy flows cancel." },
      { text: "They stopped once the air was full", why: "They never stop. The jiggling depends on temperature, and the jar is as warm as before." },
    ] },
    { kind: "ask", question: "You climb out of a pool on a warm but windy day and shiver. Why does the wind make it so much worse?", answer: 2, options: [
      { text: "Wind is colder than still air", why: "It is the same air, only moving. A thermometer reads the same in the wind as out of it. A dry person hardly shivers there." },
      { text: "It presses the cold water into your skin", why: "The push of a breeze is tiny, and pressing does not make water colder." },
      { text: "It carries off the molecules that have escaped, so they cannot come back", why: "Right. The water on your skin loses its fastest molecules and keeps the slow ones. In still air many would return and bring their energy back. Blowing on hot soup works the same way." },
    ] },
    { kind: "ask", question: "Damp air over warm ground rises. Higher up the pressure is lower, so the rising air swells and pushes the air around it outward. After a while a cloud of tiny water drops appears in it. Why?", answer: 1, options: [
      { text: "Up there it is close to the cold of space", why: "Many clouds hang only a kilometer or two up, which is hardly closer to space than you are. Look at what the rising air itself is doing: it pushes." },
      { text: "Air that pushes outward cools, so more water molecules stick together than break loose", why: "Right. It is the quick squeeze run in reverse, like a gas pushing out a piston. Slower water molecules stick when they meet, mostly on a speck of dust, and a drop grows." },
      { text: "The low pressure squeezes the water out of the air", why: "Low pressure means less squeezing, not more. With more room the water molecules are farther apart. Something else must make them stick when they meet." },
    ] },
    { kind: "read", title: "Salt in water", body: [
      "A grain of salt is a crystal of two kinds of atoms, sodium and chlorine, alternating like the squares of a chessboard but in three directions. What holds them is electric charge. It comes in two kinds, positive and negative. Unlike kinds attract, like kinds push apart. Each sodium has given away an electron, a light particle with negative charge, and is left positive. Each chlorine has taken one in and is negative. An atom that is charged like this is called an ion, and a chlorine ion is called chloride.",
      "You cannot point at one molecule of salt. Each ion has six neighbors of the other kind and belongs to none of them more than to the rest. The whole grain hangs together.",
      "Drop it in water. The oxygen side of a water molecule is slightly negative and the hydrogen side slightly positive. So water molecules crowd around, oxygen side toward the sodium ions, hydrogen side toward the chloride ions, and pull them loose one at a time. The salt dissolves.",
      "This is two-way traffic again. Ions leave the crystal, and drifting ions bump into it and stick. The more ions are in the water, the more return. When the two flows are equal the water is full, or saturated, and extra salt just lies at the bottom. If water evaporates, more stick than leave and crystals grow. That is how we get sea salt.",
      "Does hot water hold more? Here the simple picture cannot decide, because warming speeds up both flows. Sugar dissolves far better in hot water, table salt only a little better, and a few salts even worse. It depends on which flow gains more.",
    ] },
    { kind: "ask", question: "You chip a corner off a salt crystal and leave it for weeks in a closed jar of saturated salt water. Its weight stays the same, but the chipped corner slowly fills in. How can that be?", answer: 0, options: [
      { text: "Ions leave and join all the time, in equal numbers but not at the same spots", why: "Right. Balance fixes only the total. Ions at rough places are held loosely and leave more easily, and arriving ones stay best where the pattern has a gap. Small swings in the temperature of the room hurry it along." },
      { text: "Nothing leaves or joins, but the crystal stretches to fill the gap", why: "The ions in a crystal keep fixed distances, so it cannot stretch like dough. The shape changes because ions are being exchanged." },
      { text: "The crystal is growing, so the scale must be wrong", why: "To grow it would need more ions arriving than leaving. In saturated water the two flows are equal." },
    ] },
    { kind: "read", title: "When atoms change partners", body: [
      "So far molecules moved around but stayed whole. In a chemical reaction the atoms themselves swap partners.",
      "Oxygen in the air travels as pairs of atoms, written O₂. A lump of charcoal is carbon atoms, written C. Carbon and oxygen attract each other very strongly. When they get close enough each pulls the other in, like a magnet and a nail, and the energy of that rush leaves the new molecule moving and shaking violently. If there is plenty of oxygen each carbon ends with two, giving carbon dioxide, CO₂. If oxygen is short you also get carbon monoxide, CO, a poisonous gas.",
      "Each new CO₂ molecule brings about a hundred times the energy of ordinary jiggling at room temperature. Neighbors get knocked faster too: that is the heat of a fire. Hot enough gas and soot glow: that is the flame. Why does charcoal not burn on its own? The atoms must first be shaken loose from their old partners, so something has to start it.",
      "The arrangement matters as much as the list of atoms. The smells of spearmint and caraway come from molecules with exactly the same atoms, joined in the same order. One is the mirror image of the other, like a left and a right glove, and your nose can tell.",
    ] },
    { kind: "ask", question: "Which of these is a chemical reaction?", answer: 0, options: [
      { text: "A nail rusting", why: "Right. Iron atoms join with oxygen to make a new substance." },
      { text: "Ice melting", why: "The molecules are still water. Only their arrangement changed." },
      { text: "Sugar dissolving in tea", why: "The sugar molecules separate and spread out, but each one stays sugar." },
    ] },
    { kind: "ask", question: "A pot of water has been boiling for ten minutes. What is inside the big bubbles that rise from the bottom?", answer: 2, options: [
      { text: "Air", why: "Air does come out, in small bubbles, but during the first minutes of heating. After ten minutes nearly all of it is gone, and the pot goes on bubbling." },
      { text: "Hydrogen and oxygen", why: "For that the molecules themselves would have to break. Turning water into those two gases takes about seven times as much energy as turning it into steam, and a stove cannot do it. Luckily, because that mixture explodes." },
      { text: "Water vapor", why: "Right. The bubbles are whole water molecules that have let go of each other. Boiling changes how the molecules are arranged, not what they are." },
    ] },
    { kind: "read", title: "How do we know?", body: [
      "Atoms are thousands of times too small to show up in an ordinary microscope, so why believe in them? Because many separate clues agree.",
      "One is chemistry. Around 1800 people found that substances combine in fixed proportions by weight, in simple ratios, as if they came in whole pieces. From the way substances react, chemists even worked out which atom is joined to which inside a molecule, long before anyone could look. (The full name of a chemical is really that drawing put into words. That is why such names grow so long.) Another clue is Brownian motion: tiny specks in water, seen through a microscope, never stop trembling, because unseen molecules bump them unevenly. In 1905 Einstein worked out how far they should wander, and Jean Perrin's measurements soon matched. A third is X-rays: sent through a crystal, they make a pattern of spots that shows how the atoms are lined up and how far apart they are. In a grain of salt, for example, neighbors are 0.28 nanometers apart. Other crystals built on the same pattern come out much alike: 0.21 for magnesium oxide, 0.31 for potassium chloride. Light or heavy, atoms do not differ much in size. X-rays also showed that the chemists had drawn their molecules right.",
      "Today a microscope with a needle ending in a single atom can feel its way over a surface and draw the atoms one by one.",
    ] },
    { kind: "ask", question: "In one gas, 12 grams of carbon are joined with 16 grams of oxygen. In another, 12 grams of carbon are joined with 32 grams of oxygen. No gas is found in between. What does that suggest?", answer: 1, options: [
      { text: "Carbon can only hold oxygen when it is hot", why: "Temperature is not in these numbers. Look at how 16 and 32 compare." },
      { text: "Oxygen joins in whole pieces: one per carbon, or two", why: "Right. The first gas is CO and the second is CO₂. Twice as many atoms, so exactly twice the weight." },
      { text: "The measurements were not careful enough to find the ones in between", why: "More careful measurements only made the ratio of exactly 2 more certain." },
    ] },
    { kind: "read", title: "Every rule comes with a limit", body: [
      "You could now ask: why not just list all the laws of physics and be done? There are two reasons. We do not know them all: what we have are very good approximations, and we keep finding where they fail. And the most exact ones are written in ideas and mathematics that take years to get used to. So this course often starts with a simple rule that is nearly right, and tells you where it stops being right.",
      "Think of a map of your town. It is drawn flat, and it works perfectly, though the Earth is round. Over 1 kilometer the ground curves away by only about 8 centimeters. Yet the round Earth is a completely different picture, not a small correction. Physics goes the same way. The rule that speeds simply add up is wrong, but for two cars at 30 m/s the error is about one part in 100 million million. The better rule, Einstein's, is hardly different in numbers and wildly different in ideas.",
      "So how do we decide what is true? We guess, using imagination and hints from experience, and then we check by experiment. Some physicists mostly do the guessing and others mostly do the checking, and neither side gets far alone.",
    ] },
    { kind: "read", title: "Are you only atoms?", body: [
      "One guess has done especially well. As far as anyone can tell, everything a living thing does is done by atoms that follow the same rules as those in a drop of water. How they manage it is only partly understood.",
      "Does that make you a mere heap of atoms? Think of letters. Print the same two over and over and you get wallpaper. A salt crystal is like that. Put the same alphabet in an order that never quite repeats, and you can write every story ever told. The atoms in your body are arranged in the second way, and they move and change places all the time. To say “only atoms” is like calling a library “only letters”. What such an arrangement can do, you can see right now: one of them is reading this sentence.",
    ] },
  ],
  recap: [
    "Matter is made of atoms, always in motion. Neighbors pull when moved apart and push when pressed together.",
    "Temperature measures how vigorously they move. Pressure is atoms hitting a surface.",
    "Squeezing a gas quickly heats it. Letting it push outward cools it.",
    "Solid, liquid and gas are the same molecules, arranged differently.",
    "Evaporation and dissolving are two-way traffic. Balance means equal flows, not stillness.",
    "Chemical reactions change which atoms are joined together, and can release heat.",
    "Every law we know is an approximation, tested by experiment.",
    "Living things are made of the same atoms. The arrangement makes the difference.",
  ],
};
