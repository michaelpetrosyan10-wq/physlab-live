import type { Lesson } from "../types";

export const LESSON: Lesson = {
  slug: "physics-and-other-sciences", title: "Physics and the other sciences", question: "How does physics connect to life, stars and rocks?", minutes: 89,
  description: "How physics underlies chemistry, nerves, enzymes, DNA, stars, weather, rocks and the mind, and where nobody knows yet, with live graphs.",
  steps: [
    { kind: "read", title: "The same atoms everywhere", body: [
      "Put bread dough in an oven. A chemist sees new molecules forming and the crust turning brown. A biologist sees yeast cells making their last bubbles before the heat kills them. A geologist sees minerals in the salt, and an astronomer sees atoms that were made in stars. They are all looking at one loaf.",
      "The atoms in it do not know which science they belong to. The rules they follow are the rules of physics: how charges pull and push, how warm molecules jostle, how electrons behave. So each of these sciences rests on physics.",
      "That does not make it a mere branch of physics. Each asks questions that a physicist, looking only at single atoms, would never think to ask. Which yeast makes the best loaf? How did a wild grass become wheat?",
      "So in this lesson we visit the other sciences, one after the other. Each time we ask what physics can explain there, and what it leaves open.",
    ] },
    { kind: "read", title: "And mathematics?", body: [
      "Where is mathematics in this list? It is the language we use, but it is not a natural science. A theorem is proved by reasoning, and no experiment can overturn it.",
      "A theorem is a statement that comes with a proof. Here is a small one: two odd numbers always add up to an even number. An odd number of socks is a heap of pairs with one sock left over. Put two such heaps together, and the two single socks make one more pair. So the sum is even. You need not try 3 + 5 and 7 + 9 and all the others. There will never be an exception.",
      "In physics an experiment can overturn anything. We say that unlike charges attract, because they have done so every time anyone looked. If tomorrow they did not, and careful people saw it again and again, the law would have to go. That is no criticism of mathematics, only a difference in who has the last word.",
    ] },
    { kind: "read", title: "Chemistry: a table with holes in it", body: [
      "An element is a substance made of only one kind of atom, such as iron, sulfur or oxygen. In the 1860s chemists knew about sixty elements and wondered if there was any order in them. Nobody could see an atom. But from the weights in which elements combine, chemists had worked out how heavy each kind of atom is, compared with the lightest one, hydrogen.",
      "Dmitri Mendeleev arranged them by weight and saw their habits repeat. Soft metals that fizz in water came back again and again, and so, once they were found, did gases that react with almost nothing.",
      "You can count it out. Lithium is a soft metal that fizzes in water. Call it number one. In his list, number eight was sodium, a soft metal that fizzes in water. Start again with sodium as number one, and number eight was potassium, which does the same. So he began a new row each time. Then elements that are alike stand below each other in one column, and the list has become a table.",
      "Where the pattern asked for an element nobody had, he left a hole and said what would fill it. One hole was below silicon. An atom of that element, he wrote in 1871, should weigh as much as 72 atoms of hydrogen. In 1886 it was found, and it was named germanium. Its atoms weigh 72.6. Within twenty years three of the holes were filled, much as he had said.",
    ] },
    { kind: "work", title: "Going deeper: describe what nobody has seen", body: [
      "How can anyone say what will fill a hole? Let us do it for the one below silicon. Under the hole came tin. Mendeleev had only the neighbors to go by. All weights are counted in hydrogen atoms again, so an atom of weight 28 is as heavy as 28 of them.",
    ], lines: [
      { do: "Above: silicon, 28. Below: tin, 119", why: "Things in one column are alike, and they get heavier from row to row. So the weight of the missing element should lie between these two." },
      { do: "(28 + 119) ÷ 2 = 73.5", why: "The middle between two numbers is their sum, divided by 2. That is a first guess." },
      { do: "(65 + 75) ÷ 2 = 70", why: "The nearest known elements in the same row were zinc, 65, and arsenic, 75. Their middle gives a second guess. The two do not agree exactly, because the steps in the table are not perfectly even. Mendeleev settled on 72.", ask: "Its neighbors to the left and right count too: zinc with 65 and arsenic with 75. What do they say?" },
      { do: "One atom of it will hold two of oxygen", why: "Silicon and tin both take two oxygen atoms for each of their own. What stands between them in the same column should do so too." },
      { do: "Found in 1886: germanium, 72.6", why: "Clemens Winkler found it in a silver ore. It is gray and shines like a metal, as Mendeleev had said, and it takes two oxygen atoms for each of its own." },
    ], end: "He had described an element that no one had ever seen, and he could have been wrong. That he was right convinced people that the table shows something real about atoms." },
    { kind: "read", title: "Why the habits repeat", body: [
      "Why should habits repeat? Chemists found the pattern, and quantum mechanics explained it. Electrons in an atom fill up layer after layer, called shells.",
      "Why do they not all crowd into the innermost layer, where the nucleus pulls hardest? Because of a rule from the last lesson: no two electrons can be in exactly the same state. It is like a theater with one person to a seat. So a shell can be full. The first one has 2 seats, the next one has 8. (The lesson on the hydrogen atom counts them.) Whoever comes after that has to go farther out.",
      "What an atom does to its neighbors depends almost entirely on the outermost shell, and that starts afresh each time one is full. When two atoms meet, it is their outsides that meet. The full shells lie deeper, and they hold their electrons far too tightly to share them.",
    ] },
    { kind: "work", title: "Count the electrons", body: [
      "An atom has as many electrons as its nucleus has protons. Lithium has 3, sodium 11, potassium 19. Let us fill the shells from the inside and see what is left for the outside. The three metals all fizz in water. Will they look alike?",
    ], lines: [
      { do: "Lithium: 3 = 2 + 1", why: "The first shell takes 2 and is full. The third electron sits alone in the second shell." },
      { do: "Sodium: 11 = 2 + 8 + 1", why: "The first shell takes 2 and the second takes 8. That makes 10, and one electron is left for the third shell.", ask: "How many electrons does sodium have left over for its outermost shell?" },
      { do: "Potassium: 19 = 2 + 8 + 8 + 1", why: "Again one is left over. The third shell has more than 8 places, but the rest of them lie so high that the next electron begins a fourth shell first. The lesson on the hydrogen atom shows why." },
      { do: "11 − 10 = 1", why: "How does sodium hold its last electron? The nucleus pulls it with 11 positive charges. But the 10 inner electrons sit in between and push it away. They do not hide the nucleus perfectly, but not much more than one charge is left, and the electron is far out besides. So it is held loosely." },
      { do: "Neon: 10 = 2 + 8. Argon: 18 = 2 + 8 + 8", why: "These gases react with almost nothing. They stand just before sodium and just before potassium. No electron is left over, so none is loose. And all the good seats are taken, so no stranger can join." },
    ], end: "One loose electron outside makes a metal that fizzes, because the water gets hold of that electron at once. After every closed shell the story begins again, and that is why the habits repeat." },
    { kind: "ask", question: "Sodium and potassium both react violently with water. Rubidium stands just below them in the table. What would you expect it to do in water, and why?", answer: 2, options: [
      { text: "Hardly anything, because a heavier atom is harder to stir into action", why: "The weight is in the nucleus. Chemistry is decided by the outer electrons." },
      { text: "Nobody could say without trying it", why: "Trying is the final test, but the table does give a very good prediction. That is what makes it useful." },
      { text: "React violently, because it also has one loosely held outer electron", why: "Right. The same outer shell gives the same habits. Rubidium is even fiercer, because its outer electron is farther from the nucleus." },
    ] },
    { kind: "read", title: "Then why do we need chemists?", body: [
      "So in principle chemistry is physics. In practice the sums for a big molecule are far too hard to do exactly, and a good chemist's sense of what will happen is worth more than the equations.",
      "Why so hard, if the rules are known? Because every electron pushes every other one. Where the first one goes depends on where the second one is, and that depends on the first one again. Table sugar has 182 electrons in each molecule, and all of them must be worked out together.",
      "There is a second link. A test tube holds so many molecules, all jostling, that we can only follow the averages. The physics of such crowds, called statistical mechanics, tells how fast reactions go and where they stop.",
      "Why should a reaction stop before everything has reacted? It is like the jar of water with a lid on it, where molecules leave and molecules come back. In many reactions some molecules join while others fall apart again. When both happen equally often, the reaction seems to stand still.",
    ] },
    { kind: "read", title: "No special stuff", body: [
      "Now to living things. People once thought that they were made of special stuff, with a life force of its own. What a body makes, they said, nobody can make in a glass.",
      "In 1828 Friedrich Wöhler made urea, a substance from urine, out of simple laboratory salts, with no kidney and no animal. He compared it with urea from an animal, and every test gave the same result. So no life force had been needed to make it.",
      "Step by step the special stuff turned out to be ordinary atoms, mostly carbon, hydrogen, oxygen and nitrogen, in complicated arrangements.",
    ] },
    { kind: "work", title: "Life keeps the energy account", body: [
      "Life even helped physics find one of its greatest laws. It is about energy: what it takes to lift things, to get them moving or to warm them. The next lesson is all about it.",
      "In 1840 Robert Mayer, a ship's doctor in the tropics, saw that blood from his sailors' veins was unusually bright red. Blood takes up oxygen in the lungs and is bright red then. On its way through the body it gives the oxygen away and turns dark, and the veins carry it back. Let us follow his thoughts from there.",
    ], lines: [
      { do: "Bright red in the veins: it still held much oxygen", why: "The blood had been all through the body and should have come back dark. So these bodies had used less oxygen than bodies do at home." },
      { do: "Less oxygen used: less food burned", why: "The body joins food with oxygen, as a fire does with wood, only slowly and without a flame. Every bit of food needs its share of oxygen." },
      { do: "Less food burned, because the air is hot", why: "In the heat, he reasoned, a body needs to burn less food to stay warm, because it loses little warmth to the air. So warmth is paid for with food.", ask: "The sailors worked as hard as ever. What is different in the tropics, so that a body burns less?" },
      { do: "Food, warmth and work: one thing in three forms", why: "Hard work is paid for with food as well: a sailor who hauls ropes all day gets hungrier than one who rests. If one purse pays for both, then so much warmth must be worth so much work. Food, warmth and work must then be the same thing in different forms. And nothing may get lost when it changes, or the account would not come out." },
    ], end: "This was one of the first clear statements that energy is never lost, only changed. It began with a guess about blood, so it had to be tested." },
    { kind: "read", title: "Checking the account", body: [
      "Later the account was checked with animals and people living in closed rooms. Cool water ran through pipes in the room and carried the warmth away. The amount of water, and how much warmer it came out, told how much heat the person had given off. A sample of every meal was burned, to measure the energy in it.",
      "The energy in the food equals the heat and work that come out, plus what is stored, for example as fat. The two sides agreed to better than one part in a hundred. No life force has ever been needed to balance it.",
      "To keep such an account you need a unit. Energy is counted in joules. One joule is about what it takes to lift a small apple by one meter. One joule every second is called a watt. So joules are like the water in a tub, and watts tell how fast the tap runs.",
      "A phone charger that runs at 10 watts passes on 10 joules each second. An hour has 60 × 60 = 3,600 seconds, so in an hour it passes on 10 × 3,600 = 36,000 joules. And if you knew only the joules and the hour? Then you would share them out among the seconds: 36,000 ÷ 3,600 = 10 watts.",
    ] },
    { kind: "number", question: "A person eats food worth about 10 million joules a day. A day has 86,400 seconds, and nearly all of this energy ends up as heat. How many watts is that?", answer: 115.7, unit: "W", hint: "Watts are joules each second. With the charger you knew the watts and multiplied by the seconds. Here you know the joules, so divide.", why: "10,000,000 ÷ 86,400 is about 116 W. A person warms a room about as much as an old-fashioned light bulb. That is why a full classroom gets stuffy." },
    { kind: "read", title: "The wire that is not a wire", body: [
      "You step on a tack. How does your brain hear of it? The message runs along a nerve, and a nerve is a long, thin tube with a very thin wall.",
      "The wall pumps sodium ions out and potassium ions in (an ion is an atom with an electric charge). So sodium is crowded outside, and potassium is crowded inside. Both kinds are positive, because each atom has given away its one loose electron. Sodium cannot get back in for now, because the gates for it in the wall are shut.",
      "Potassium can leak back out a little, and each ion that leaves takes positive charge with it. It goes out because it is crowded inside: where many ions jostle, more of them stumble upon a way through. And why does it stop? With every positive ion that leaves, the inside becomes more negative, and that pulls positive ions back. Soon as many return as leave.",
      "So the inside ends up about 0.07 volts negative compared with the outside, like a tiny charged battery. (A flashlight battery gives 1.5 volts.) A difference in volts is for charges what a difference in height is for a ball: the larger it is, the more energy comes out on the way down. This little battery stands ready all the time, along the whole nerve.",
    ] },
    { kind: "work", title: "One pulse, moment by moment", body: [
      "The wall is charged and waiting. Now disturb one spot, for example with the point of the tack.",
    ], lines: [
      { do: "Small gates in the wall open there", why: "They are large molecules set into the wall, and they answer to the voltage. When the push on the skin weakens the voltage at this spot, they change their shape and leave a gap that sodium can pass." },
      { do: "Sodium ions rush in, and the inside turns positive", why: "Two things drive them the same way: they are crowded outside, and the negative inside attracts them. Every ion brings positive charge along. This lasts for about a thousandth of a second. Then the sodium gates shut.", ask: "Sodium is crowded outside, and the inside is negative. What will the sodium ions do?" },
      { do: "Potassium flows out, and the spot is charged again", why: "Gates for potassium open a little later. Positive charge leaves with it, until the inside is negative as before. The pumps carry the few strays home afterwards." },
      { do: "This disturbs the next bit of wall", why: "Some of the positive charge that came in spreads along the inside. It weakens the voltage a little farther on, so the gates open in turn there, and everything happens once more." },
      { do: "And it cannot turn back", why: "Gates that have just shut stay locked for a moment. Behind the pulse nothing can open, so it runs on in one direction only.", ask: "Why does the pulse not run back to where it came from?" },
    ], end: "So a pulse runs along the nerve as a wave runs around a stadium. Each person only stands up and sits down again, prompted by the neighbor, and is soon ready for the next wave." },
    { kind: "read", title: "How fast, and what happens at the end", body: [
      "Depending on the nerve, the pulse goes from about 1 to 100 meters a second. You know the difference if you have ever stubbed your toe. The news of the knock is there at once, and the dull ache comes a second or so later, along slow nerves.",
      "At the far end it makes the nerve release a chemical, which drifts across a tiny gap to the next cell. In a muscle this chemical starts another set of ion flows, thin threads of protein slide past each other, and you pull your foot away.",
      "How can sliding threads pull? No thread gets shorter. They only slide farther in between each other, like the tubes of a telescope that you push together. So the muscle as a whole gets shorter.",
    ] },
    { kind: "ask", question: "What carries a signal along a nerve?", answer: 1, options: [
      { text: "Electrons flowing along it, as in a copper wire", why: "It is electrical, but not a wire. A signal in copper travels near the speed of light, millions of times faster." },
      { text: "Charged atoms crossing the wall, first at one spot, then at the next", why: "Right. The ions move sideways through the wall. What runs along the nerve is the pattern, not the atoms." },
      { text: "A chemical that flows from one end to the other, like water in a pipe", why: "Chemicals pass the message on at the far end, across a tiny gap. Drifting the whole length would take years." },
    ] },
    { kind: "read", title: "Burning sugar without a flame", body: [
      "Sugar holds energy. More exactly, sugar and oxygen hold it together: when their atoms change partners and become carbon dioxide and water, energy is left over. In a flame it comes out all at once. A cell needs it in small coins, because its jobs are small: pump one ion, add one link to a chain, pull at one thread.",
      "So it takes sugar apart in more than twenty small steps, each making a slightly different molecule. Eight of the steps form a ring: the last one gives back the very molecule that the first one needs, and the next piece of sugar can go around.",
      "How can it come back? Count carbon atoms. A piece of sugar with 2 of them is joined to a helper with 4, and that makes 6. On the way around, 2 of the 6 leave as carbon dioxide, which you breathe out. The 4 that are left are the helper again.",
      "The energy is stored on the way in a molecule called ATP, which can be spent wherever it is needed. ATP carries a tail of three pieces, all negatively charged, so that they push each other away. When the last piece comes off and settles in the water around it, energy is set free. That is what spending means. Putting it back on costs energy, and one sugar molecule pays for doing that about thirty times.",
    ] },
    { kind: "read", title: "Why sugar can wait", body: [
      "But sugar sits in a bowl for years without changing. Why does it not simply fall apart into something with less energy? Because the atoms must first be pulled a little way out of their old arrangement. There is a hill to climb before the way down.",
      "Picture a ball in a hollow, high up on the side of a mountain. The valley is far below, and the ball would end up lower there. But the hollow has a rim. Until something lifts the ball over the rim, it stays where it is.",
      "For a molecule the something is a knock from its neighbors. At body temperature almost no molecule ever gets a hard enough knock to climb it. In the small unit from the lesson on atoms, the electronvolt, ordinary jiggling at that temperature is worth about 0.04 eV. A hill can easily be twenty times as high.",
    ] },
    { kind: "read", title: "A pocket that lowers the hill", body: [
      "Life's answer is the enzyme. This is a large molecule, usually a protein: a long chain folded up so that the right molecule fits into a pocket on its surface.",
      "While it is held there, the change is easier: the hill is lower. Why? At the top of the hill the molecule is bent into an awkward shape, halfway between the old form and the new one. The atoms of the pocket pull at one place and push at another, so that just this shape fits in best. A part of the climb is done by the pocket, and the knock has less to do. Then the enzyme lets go, unchanged, and takes the next one. Nearly every step has its own enzyme.",
      "Some of them save the energy as well. They have a second pocket, for an ATP that has been spent. The step goes only if two things happen together: the piece of sugar goes downhill, and the spent ATP is pushed back uphill, ready to be used again. It is like two buckets on one rope over a wheel, where the heavy one sinks and lifts the light one. Say the sugar gives 0.6 eV, and the ATP takes 0.5 eV. Together they still go downhill, by 0.1 eV, so the step runs by itself.",
    ] },
    { kind: "try", title: "Lower the hill", body: ["The graph shows the energy of a molecule as it changes from one form, on the left, to another, on the right. The unit is the electronvolt (eV), a size of energy that suits single molecules. Let the enzyme lower the hill, a little at a time, and watch how much faster the change goes at body temperature."], demo: { plot: "enzyme" },
      saw: "Every 0.1 eV off the hill makes the change about 42 times faster, and these factors multiply. At 0.5 eV it goes more than a hundred million times faster. A change that would take a century then takes seconds. Look at the two ends too: they never move." },
    { kind: "work", title: "Going deeper: where the 42 comes from", body: [
      "Take 0.1 eV off the hill, and the change goes about 42 times faster. Where does such a number come from? And how does it grow to more than a hundred million?",
    ], lines: [
      { do: "Speed = how often a knock is hard enough", why: "A molecule gets over the hill only by a rare, extra hard knock. If such knocks come twice as often, the change goes twice as fast. So we only have to count them." },
      { do: "Half as many knocks for each extra 0.0185 eV", why: "In a jostling crowd hard knocks are rarer than soft ones, and each equal step up in energy cuts their number by the same factor. At body temperature a step of 0.0185 eV cuts it in half. That has been measured in many ways. The lesson on statistical mechanics shows why it must be so." },
      { do: "0.1 ÷ 0.0185 = 5.4", why: "That many steps of 0.0185 eV are in 0.1 eV. So a hill that is 0.1 eV lower brings 5.4 doublings.", ask: "How many of these steps do we save when the hill gets 0.1 eV lower?" },
      { do: "Between 32 and 64: 42", why: "Five doublings give 2 × 2 × 2 × 2 × 2 = 32. A sixth one would give 64. With 5.4 doublings we land in between, at 42." },
      { do: "42 × 42 × 42 × 42 × 42 = 130 million", why: "0.5 eV are five steps of 0.1 eV. Each of them makes the change 42 times faster than it was just before. So the factors multiply.", ask: "The enzyme takes 0.5 eV off the hill. Is that 5 × 42 = 210 times faster?" },
      { do: "100 years ÷ 130 million = 24 seconds", why: "130 million times as fast means that it takes 130 million times less time. A hundred years are 100 × 365 × 24 × 3,600 = 3,150 million seconds, and 3,150 ÷ 130 is about 24." },
    ], end: "A change that would take a century is done in less than half a minute. That is how a body as warm as your hand can do things that otherwise need a fire." },
    { kind: "ask", question: "A change goes downhill in energy but is very slow. You add the right enzyme. What does the enzyme alter?", answer: 0, options: [
      { text: "Only how fast the change goes", why: "Right. The start and the end keep their energies, so the enzyme does not decide where things settle. It opens the way in both directions." },
      { text: "The amount of energy that comes out", why: "That is fixed by the start and the end, and the enzyme changes neither. It would break the energy account otherwise." },
      { text: "The enzyme gives the molecules the energy they need", why: "It is no fuel. It comes out of each round just as it went in. The knocks still come from the ordinary jiggling of heat." },
    ] },
    { kind: "read", title: "Chains that fold", body: [
      "A protein is a chain of smaller molecules, amino acids, and there are 20 common kinds. Most enzymes are proteins, and so are your hair and the sliding threads in your muscles.",
      "Their order decides how the chain folds, and the fold decides what the protein does. Why the order? Some of the 20 kinds cling to water, and some avoid it. Some are positive and some are negative. So the chain curls up until each link has found the best place it can get, and another order gives another shape.",
      "One wrong link can matter. In sickle cell disease a single amino acid out of 146 is different in one chain of the blood protein, and the red blood cells bend out of shape. The wrong link makes a sticky spot on the outside. So the proteins cling to each other in long, stiff rods, and the rods push the cell out of its round shape.",
      "So how does a cell know the right order?",
    ] },
    { kind: "read", title: "A message four letters long", body: [
      "It is written down. DNA is two long strands wound around each other, joined by pairs of flat molecules we call A, T, C and G. They are the four letters of a very short alphabet.",
      "The shapes only fit one way: A pairs with T, and C pairs with G. So each strand tells you exactly what is on the other. If one strand reads C, A, T, T, the other one must read G, T, A, A.",
      "Pull the strands apart, let loose pieces find their partners on each, and you have two copies. The strand with C, A, T, T collects a new G, T, A, A, and the strand with G, T, A, A collects a new C, A, T, T. Both double strands are the same as the old one. That is how a cell hands on its plan when it divides.",
    ] },
    { kind: "read", title: "From the letters to the chain", body: [
      "To make a protein, a stretch of DNA is copied into a similar molecule, RNA. The plan itself stays where it is, and many copies can be at work at the same time.",
      "This goes to a small machine in the cell, the ribosome, which reads the letters in order and adds one amino acid after another.",
      "How does it find the right one? Small carrier molecules bring the amino acids. Each has a few letters at one end and the amino acid that belongs to them at the other. When its letters fit the ones on the RNA, its amino acid is joined to the chain, and the reading moves on.",
      "One thing is still open. There are 4 letters and 20 kinds of amino acid. How many letters have to be read at a time, so that there are enough different words?",
    ] },
    { kind: "number", question: "One letter of DNA can say 4 different things, and two letters 4 × 4 = 16. That is too few for 20 amino acids, so the cell reads three at a time. How many different three-letter words are there?", answer: 64, unit: "words", hint: "Each letter has 4 choices, whatever the others are. Multiply three times.", why: "4 × 4 × 4 = 64. That is more than enough, so most amino acids have several words, and three of the words mean “stop here”.", within: 0.005 },
    { kind: "read", title: "How anyone found this out", body: [
      "Physics supplied the tools for finding this out. X-rays scattered from DNA fibers showed the spiral. You know already that X-rays, sent through a crystal, make a pattern of spots that shows how the atoms are lined up. The spots from DNA lay in a cross. That is the mark of a spiral: seen from the side, its thread runs in a zigzag, and each of its two slants makes one arm of the cross.",
      "And there are marked atoms. Atoms of one element can differ in the number of neutrons in the nucleus, and these versions are called isotopes. Carbon always has 6 protons. Most of its atoms have 6 neutrons, but some have 7 or 8.",
      "Their chemistry is almost the same, because that is up to the electrons, and 6 protons always hold 6 of them. But some are heavier, and some are radioactive, which means that their nuclei break up and shoot out fast particles. So an instrument can follow them.",
      "Feed a cell marked atoms, and you see where each one ends up. Give a green leaf marked carbon dioxide, for example, and within a minute the marked atoms sit in its sugar.",
    ] },
    { kind: "read", title: "Astronomy: reading starlight", body: [
      "Astronomy is older than physics, and it got physics started. On Earth everything rubs, bumps and stops. In the sky, planets move without friction, year after year, so regularly that people found the pattern and then went looking for the reason.",
      "But what are stars made of? In 1835 a well-known philosopher declared that we could never find out. We can, and without leaving home.",
      "Sprinkle a little salt into a gas flame, and it turns yellow. It is always the same yellow, and it comes from the sodium in the salt. Atoms of a hot thin gas give off light in certain sharp colors only, and each element has its own set. The same atoms in a cooler gas in front of a bright light take out just those colors and leave dark lines. So each element signs its name in the light.",
      "Why only certain colors? And why the same ones both times?",
    ] },
    { kind: "work", title: "Why every element has its own colors", body: [
      "Two things from the last lesson help. Light comes in lumps, called photons, and the energy of a photon decides its color. And electrons in atoms follow quantum rules. One of them says that an electron in an atom can have only certain energies. It is like a ladder: you can stand on one rung or on the next, but not in between. (A later lesson shows why.)",
    ], lines: [
      { do: "An electron falls from a high rung to a lower one", why: "In a hot gas the atoms knock against each other, and now and then a knock lifts an electron to a higher rung. A moment later it drops back." },
      { do: "Its energy leaves as one photon", why: "The energy cannot be lost. So the photon carries exactly the difference between the two rungs, no more and no less." },
      { do: "Certain rungs, certain colors", why: "Only a few differences are possible, so only a few colors come out. And the rungs are the same in every hydrogen atom in the world. So hydrogen always gives the same set.", ask: "The electron can stand only on certain rungs. What does that mean for the light?" },
      { do: "Another element, another ladder", why: "Where the rungs lie depends on the charge of the nucleus and on how many electrons there are. No two elements have the same ladder, so no two have the same set of colors." },
      { do: "In front of a bright light it works upward", why: "A photon with just the right energy lifts an electron from a lower rung to a higher one, and is gone. All the others pass by. The atom soon sends the light out again, but in every direction, so hardly any of it goes on toward us." },
    ], end: "So the dark lines stand exactly where a lamp with the same element has its bright ones. Up or down, it is the same ladder." },
    { kind: "work", title: "Going deeper: the red line of hydrogen", body: [
      "Hydrogen glows red. Can we work out this red from the ladder? All we need is how high two of the rungs lie. We count downward from the top, where the electron would be free of the atom.",
    ], lines: [
      { do: "Third rung: 1.51 eV below the top. Second rung: 3.40 eV below", why: "That is how much energy the electron would need to get free from there. It has been measured, and the lesson on the hydrogen atom works it out from the rules." },
      { do: "3.40 − 1.51 = 1.89 eV", why: "The electron falls from the third rung to the second. The photon gets the difference." },
      { do: "1,240 ÷ 1.89 = 656 nanometers, a deep red", why: "A photon of 1 eV has a wavelength of 1,240 nanometers. (A nanometer is a millionth of a millimeter.) Twice the energy means twice the frequency, and so half the wavelength. That is why we divide by the energy.", ask: "A photon with more energy has a higher frequency. Is its wave longer or shorter?" },
    ], end: "In every lamp with hydrogen the red line stands at 656 nanometers, and it stands there as a dark line in the light of the Sun as well." },
    { kind: "read", title: "Thousands of dark lines", body: [
      "Spread out the light of a star and you see thousands of dark lines. Where in the star do they come from?",
      "In the deeper, hotter layers some electrons have come loose. A loose electron stands on no ladder, so it can have any energy. When an atom catches it, the photon that comes out can have any color. So together they make a bright light with every color in it. On the way out, this light must pass through thinner and cooler gas at the surface. There every element takes out its own colors.",
      "Every pattern that has been worked out belongs to an element we know. The stars are made of the same atoms as you are.",
    ] },
    { kind: "try", title: "Which lamps match the star?", body: ["The upper curve is the light of a star like the Sun, simplified, with dark lines where light is missing. The lower one is a lamp in your laboratory filled with one element, showing its strongest lines. (Wavelength tells the color: 400 nanometers is violet, 700 is red.) Try each lamp. Do its lines stand under the star's dark lines?"], demo: { plot: "starlight" },
      saw: "Hydrogen, sodium and calcium fit line for line, so all three are in the star. Helium does not, though one of its lines falls very close to sodium's. One line proves little. It is the whole set that counts. A few dark lines match none of the four lamps: those belong to iron and magnesium." },
    { kind: "ask", question: "How do we know there is iron in the Sun?", answer: 2, options: [
      { text: "A spacecraft brought some back", why: "One did bring home a pinch of the thin wind that blows from the Sun, in 2004, and there was iron in it. But we knew long before spaceflight." },
      { text: "We assume it, because the Earth has iron and formed from the same cloud", why: "We need not assume. There is direct evidence in the light, and the light could have said no." },
      { text: "Sunlight lacks exactly the colors that iron takes out in a laboratory", why: "Right. Hundreds of iron's lines are there, each in its place. A chance match of all of them is out of the question." },
    ] },
    { kind: "read", title: "A signature can hide", body: [
      "A missing pattern needs more care. Our star shows no helium lines, yet about a quarter of the Sun's weight is helium. (We know that in other ways, for example from the sound waves that run through the Sun and make its surface tremble.) Its surface is too cool to make helium show up there.",
      "Why should helium need more heat than others? Its second rung lies about 20 eV above the first, farther than in any other atom. Only from up there can an electron take out a color that we can see. But at the Sun's surface an ordinary knock is worth less than 1 eV. So hardly any helium atom is ready for it.",
      "So the lines also tell us how hot the gas is, and an element may hide.",
      "In 1868 a strange yellow line was seen in the light from the glowing gas at the Sun's edge, which is hotter. No known element gave it. It was named helium, after the Greek word for the Sun, and only in 1895 was it found on Earth.",
    ] },
    { kind: "read", title: "Why the stars burn", body: [
      "What keeps the Sun hot? The first thing that comes to mind is a fire. But so much energy goes out every second that even a lump of coal as heavy as the Sun would soon be used up. If it were burning coal it would last about 5,000 years. People have been building towns for longer than that, and the oldest rocks are billions of years old. So it is no ordinary fire.",
      "The answer came from nuclear physics. Deep inside, at 15 million degrees, hydrogen nuclei are pressed together into helium.",
      "Why does it need such heat? Nuclei are positive, so they push each other away, and harder the closer they come. The strong force could bind them, but it reaches only across a nucleus. So two of them must race at each other very fast to come close enough. And fast atoms are what we call hot.",
      "Four hydrogen atoms weigh 0.7% more than one helium atom, and the difference leaves as energy. That sounds like very little. But by E = m c², from the last lesson, even a little mass is worth a huge amount of energy. A kilogram of hydrogen gives about 20 million times as much as a kilogram of coal. That is enough for the Sun to shine for 10 billion years.",
    ] },
    { kind: "work", title: "Going deeper: if the Sun were a lump of coal", body: [
      "Where do the 5,000 years come from? The Sun has a mass of 2 × 10³⁰ kg, and it sends out 3.8 × 10²⁶ joules every second. One kilogram of burning coal gives about 3 × 10⁷ joules. (10⁷ is a 1 followed by 7 zeros, so that is 30 million.)",
    ], lines: [
      { do: "2 × 10³⁰ × 3 × 10⁷ = 6 × 10³⁷ joules", why: "All the energy there is: so many kilograms, times the joules in each. To multiply powers of ten, add the small numbers. 30 zeros and 7 more are 37 zeros." },
      { do: "6 × 10³⁷ ÷ (3.8 × 10²⁶) = 1.6 × 10¹¹ seconds", why: "Every second takes 3.8 × 10²⁶ joules away, so we ask how often that goes into the whole. 6 ÷ 3.8 is 1.6. To divide powers of ten, subtract: 37 − 26 = 11.", ask: "You know all the joules, and how many go each second. How do you get the number of seconds?" },
      { do: "1 year = 3.2 × 10⁷ seconds", why: "365 days with 86,400 seconds each make 31.5 million." },
      { do: "1.6 × 10¹¹ ÷ (3.2 × 10⁷) = 0.5 × 10⁴ = 5,000", why: "1.6 ÷ 3.2 is one half, and 11 − 7 = 4. Half of 10,000 is 5,000." },
    ], end: "So a fire of coal would be out after about 5,000 years. Next we do the same with hydrogen." },
    { kind: "work", title: "Going deeper: what 0.7% is worth", body: [
      "Four hydrogen atoms go in, and one helium atom comes out. Weigh both, in a small unit made for atoms. A hydrogen atom weighs 1.008 units and a helium atom 4.003.",
    ], lines: [
      { do: "4 × 1.008 − 4.003 = 0.029", why: "4.032 units go in, and 4.003 come out. The rest is missing afterwards." },
      { do: "0.029 ÷ 4.032 = 0.007, or 0.7%", why: "The missing part as a share of what went in. So of every kilogram of hydrogen, 0.007 kg goes, and that is 7 grams." },
      { do: "E = 0.007 × 9 × 10¹⁶ = 6.3 × 10¹⁴ joules", why: "E = m c² says what a mass is worth: the mass times the speed of light squared. The speed of light is 3 × 10⁸ m/s, and its square is 9 × 10¹⁶.", ask: "How do you turn 0.007 kg into energy?" },
      { do: "6.3 × 10¹⁴ ÷ (3 × 10⁷) = 21 million", why: "So a kilogram of hydrogen gives 21 million times as much as a kilogram of coal." },
      { do: "5,000 years × 21 million = 100 billion years", why: "That is how long a ball of hydrogen as heavy as the Sun would last, if it could use all of itself in this way." },
      { do: "One tenth of it: 10 billion years", why: "Only the innermost tenth or so is hot enough. The Sun is 4.6 billion years old, so nearly half of its time is over." },
    ], end: "Those 7 grams make the difference between a fire that is out after 5,000 years and a star that shines long enough for mountains, life and you." },
    { kind: "number", question: "The Sun sends out 3.8 × 10²⁶ joules every second. By E = m c², that energy has a mass: m = E ÷ c², and c² is 9 × 10¹⁶ in standard units. How many billion kilograms does the Sun lose each second? (A billion is 10⁹.)", answer: 4.22, unit: "billion kg", hint: "Divide 3.8 by 9, then subtract the powers: 10²⁶ ÷ 10¹⁶ = 10¹⁰.", why: "3.8 × 10²⁶ ÷ (9 × 10¹⁶) = 4.2 × 10⁹ kg, or 4.2 billion kg every second. The Sun has so much that in 10 billion years of steady shining it loses less than a thousandth of its mass in this way." },
    { kind: "work", title: "Where the heavier atoms come from", body: [
      "Later in life, heavy stars go on to build carbon, oxygen and all the way up to iron. And what about gold? Let us follow the building, nucleus by nucleus.",
    ], lines: [
      { do: "Three helium nuclei make carbon. One more makes oxygen", why: "Each time the result weighs a little less than its parts. So energy comes out, just as when helium is made." },
      { do: "With iron this comes to an end", why: "Hardly any nucleus is packed as tightly. To build something heavier costs energy instead of giving it." },
      { do: "But a neutron can still slip in", why: "It has no charge, so no nucleus pushes it away, however large it is.", ask: "All nuclei are positive and push each other away. Which particle could still get into a heavy one easily?" },
      { do: "A neutron turns into a proton: the next element", why: "A nucleus with too many neutrons turns one of them into a proton and throws out an electron. (That is the work of the weak force, from the last lesson.) With one proton more it is the nucleus of the next element. So step by step you get to gold and beyond." },
    ], end: "Up to iron, nuclei join and energy comes out. Beyond iron, they grow neutron by neutron." },
    { kind: "read", title: "Caught in the act", body: [
      "About half of the heavier atoms are made slowly, inside old, swollen stars, by nuclei that swallow one neutron after another. The rest need something violent and quick, such as dead stars that collide, and perhaps rare kinds of exploding star. There a nucleus takes in many neutrons before it has time to change. That part is still being worked out. The mix of isotopes in a rock helps, because each way of making atoms leaves its own proportions.",
      "We can even catch a star at it. The element technetium has no lasting form and dies out within some tens of millions of years, yet its lines are seen in certain old stars. Those stars are much older than that. If they had been born with technetium, it would have been gone long ago. It must have been made there recently.",
      "The stars scatter all this, and new stars and planets form from it. The hydrogen in you is nearly as old as the universe: it was there before the first star shone. Almost everything else in you was made in stars.",
      "Does knowing this spoil a starry night? Go out and look. The dark and the silence are still there, and now you also know what you are looking at.",
    ] },
    { kind: "read", title: "The Earth: weather, mountains and what is below", body: [
      "The sciences of the Earth begin with air and water. Sun warms the ground, warm air rises, water evaporates and falls as rain, rivers carry the mountains grain by grain to the sea. Each step is ordinary physics.",
      "You can fill in the reasons from the first lesson. Molecules in warm air are faster and keep more room between them, so warm air is lighter than the cool air beside it, and it floats up. Higher up it pushes outward and cools, and its water gathers into drops.",
      "But then why are there still mountains? Rivers and ice take off perhaps a tenth of a millimeter a year. That is 1 meter in 10,000 years, so 5,000 meters would be gone in 50 million years. But the Earth is 4.5 billion years old, 90 times as long. Something must be raising new ones.",
    ] },
    { kind: "read", title: "Rock that creeps", body: [
      "Think of a pot of thick soup on a low flame: hot soup rises, cool soup sinks, and the skin on top is carried about. The rock deep inside the Earth is hot, and over millions of years it creeps in the same way, though it is solid.",
      "Where does the heat come from? Some is left from the time when the Earth was formed. The rest comes from radioactive atoms in the rock. Each nucleus that breaks up warms its neighbors a little.",
      "And how can something solid creep? Look at a glacier. The ice is so hard that it cracks, and yet it flows down its valley, slowly. In a hot solid an atom changes its place now and then. If the push is always the same way, more of them go with it than against it, and in time the whole rock has moved.",
      "The skin is a set of stiff plates that move a few centimeters a year, about as fast as your fingernails grow. They are part of the motion, and their cold, heavy edges, sinking back down, do much of the pulling. (Rock shrinks a little when it cools, so the same space holds more of it.)",
    ] },
    { kind: "read", title: "What happens at the edges", body: [
      "Where they collide, mountains rise, as a tablecloth folds up when you push it together.",
      "Where one dives under another, some of the rock above it melts, and a row of volcanoes grows. That is odd, because the plate that dives is cold. But it comes from the sea floor and is wet. The water is squeezed out into the hot rock above, and wet rock melts at a lower temperature than dry rock.",
      "Where they stick and slip, there are earthquakes. The plates creep on, but their edges hang on to each other, and the rock bends like a ruler, year after year. Then the edges let go, and it springs back in seconds.",
      "The main idea was laughed at for decades and accepted only in the 1960s, when the evidence from the sea floor became too strong. In the middle of the ocean melted rock comes up, becomes solid and is carried away to both sides. As it hardens, it keeps the direction that the Earth's magnetic field has at the time, and this field has turned around many times. So the sea floor is striped, and the two sides are mirror images. New floor must be made in the middle and move outward.",
    ] },
    { kind: "number", question: "The coasts of Africa and South America fit together like torn paper. They are now about 5,000 km apart and move away from each other by about 2.5 cm a year. If the speed was always the same, how many million years ago did they part?", answer: 200, unit: "million years", hint: "5,000 km is 500 million centimeters. Divide by the centimeters per year.", why: "500 million cm ÷ 2.5 cm a year = 200 million years. Rocks from the sea floor point to 130 million years or so, so the plates must have moved faster in the past. A rough sum still gives the right sort of age." },
    { kind: "read", title: "Listening to the inside", body: [
      "Nobody has drilled even one part in 500 of the way to the center. The deepest hole goes down 12 km, and to the center it is 6,400 km. What we know of the inside comes mostly from earthquake waves, which bend and bounce on their way through. They show a liquid layer around a solid core.",
      "How can a wave show that? One kind of wave shakes the rock sideways, like a rope that you wiggle. It gets on only because the rock springs back. A liquid does not spring back. It flows, and the wave dies. After a big earthquake these waves are missing on the far side of the Earth, so there is something liquid on the way.",
      "The other kind squeezes the rock and lets it go again, like air in a sound. A liquid passes that on. Some of these waves bounce back from inside the liquid, so in the middle of it there is something solid.",
    ] },
    { kind: "read", title: "Harder to know than the Sun", body: [
      "At the center the pressure is more than 3 million times that of the air, because all the rock above it presses down. How matter behaves there is hard to calculate and hard to test. The atoms are pushed so close together that their electron shells press into each other, and in a laboratory such a pressure can be made only in a speck smaller than a grain of sand.",
      "Oddly enough, we know better how matter behaves in the middle of the Sun. It is so hot there that the atoms have come apart into a gas, and gases are simple. The pieces fly about freely between bumps, and the gas rule of the first lesson works almost as it does for air.",
      "And no one can yet say on which day an earthquake will come.",
    ] },
    { kind: "read", title: "The old problem nobody has solved", body: [
      "Open a tap a little. The water comes out smooth as glass. Open it further, and at some point it breaks into a rough, twisting flow that never repeats. This is turbulence. It is in rivers, in clouds, in the wake of a ship and in the gas inside stars, so several sciences are waiting for an answer.",
      "The strange thing is that we know the rules. They are Newton's laws applied to water, and have been written down since the 1840s. (Those laws say how a push changes a motion, and they get a lesson of their own soon.)",
      "Large computers can follow them for a while in small cases. Why only in small ones? A rough flow has big whirls, and in them smaller ones, down to a millimeter and less, and the computer has to follow them all.",
      "But nobody can start from the rules and simply work out, by thought, the general pattern of what a turbulent flow will do. Engineers use measurements instead.",
      "Part of the trouble is that small differences grow. Weather suffers from it too. Let us see it in the simplest rule that does this.",
      "Real weather takes millions of numbers. Our toy has only one, between 0 and 1, which tells how cloudy the day is. The next day always follows from it: tomorrow = 3.9 × today × (1 − today). If today is 0.2, then 1 − today is 0.8, and tomorrow is 3.9 × 0.2 × 0.8 = 0.624. Put in 0.624 for today, and you get the day after.",
    ] },
    { kind: "try", title: "Two days that began alike", body: ["Here is a toy weather with one number, between 0 and 1. The rule: tomorrow = 3.9 × today × (1 − today). There is no chance in it at all. The two curves start at 0.2 and at a number that differs only in a far decimal place. The slider sets which one. How much longer do they stay together if you measure ten times better?"], demo: { plot: "chaos" },
      saw: "At first the curves lie on top of each other. Then they part and have nothing more to do with each other. Measuring ten times better buys only a few more days each time. Real weather is like this: with the best data, a forecast for the exact day fails after about two weeks." },
    { kind: "work", title: "Going deeper: a toy weather, by hand", body: [
      "How fast does a small difference grow? Take the rule again, tomorrow = 3.9 × today × (1 − today), and go on day by day from 0.2. Then do it once more from 0.201, a hair higher.",
    ], lines: [
      { do: "From 0.2: 0.624, then 0.915", why: "Day 1 is 3.9 × 0.2 × 0.8 = 0.624. Now 0.624 is today, and 1 − 0.624 = 0.376. So day 2 is 3.9 × 0.624 × 0.376 = 0.915.", ask: "Day 1 is 0.624. Which number do you have to put in for the next day?" },
      { do: "Day 3: 3.9 × 0.915 × 0.085 = 0.303", why: "After a very high number comes a low one, because then 1 − today is tiny. After a low one the numbers climb again. So they never settle down." },
      { do: "From 0.201: 0.626, then 0.913, then 0.311", why: "The same three days with the other start. At the start the gap was 0.001. On day 3 it is 0.007." },
      { do: "Day 10: 0.098 and 0.243. Day 11: 0.345 and 0.717", why: "On day 10 the gap is 0.145, which is 145 times as large as at the start. The day after, one is fairly clear and the other cloudy. (If you go on by hand, keep all the decimals. To round is to make a small difference, and by day 10 even that one shows.)", ask: "The gap has grown from 0.001 to 0.007 in three days. What will it be like after ten?" },
    ], end: "There was no chance in it and no mistake. The rule itself makes small differences grow. And it does not add a little each day. It multiplies." },
    { kind: "work", title: "Going deeper: what ten times better buys", body: [
      "In the graph a start that was known ten times better gave only a few more days. That seems unfair. Our numbers show why it must be so.",
    ], lines: [
      { do: "About 1.64 times as large each day", why: "On some days the gap grows more, and on some it shrinks. But 1.64 multiplied by itself ten times makes about 140, and that is what we saw in ten days." },
      { do: "1.64 × 1.64 × 1.64 × 1.64 = 7.2", why: "Say you measure ten times better, so you begin with a tenth of the gap. After four days it has grown 7.2 times. You are still a little ahead." },
      { do: "7.2 × 1.64 = 11.8", why: "One more day, and it has grown more than ten times. Now the gap is as large as it was with the poor measurement at the start. The gain is used up.", ask: "You began ten times better. After how many days is that gain used up?" },
      { do: "A hundred times better: about 9 days", why: "Another factor of ten buys another four or five days, and no more. The work gets ten times harder each time, and the days are only added." },
    ], end: "To know the toy weather a year ahead, you would need the start to nearly 80 decimal places. No measurement has ever come near that." },
    { kind: "ask", question: "We know the rules for water. Why is a rushing river still hard to predict?", answer: 0, options: [
      { text: "Tiny differences grow, and what the rules lead to is very hard to work out", why: "Right. Knowing a rule and knowing everything that follows from it are different things." },
      { text: "Rushing water does not quite follow the laws that smooth water follows", why: "As far as anyone has measured, it does. The difficulty is in following the laws to their results." },
      { text: "Nobody has studied it", why: "It has been studied for centuries, by some of the best physicists there were." },
    ] },
    { kind: "read", title: "The mind", body: [
      "What about thinking and feeling? The beginning of the story is physics: light falls on the eye, sound shakes tiny bones in the ear, and nerves carry pulses to the brain. The end of the story we do not have.",
      "When you learn something, something in your head must change, since you are different afterwards. Much evidence says that the links between nerve cells grow stronger or weaker. But there are nearly a hundred billion of these cells, each with thousands of links. If you counted one link every second, you would need three million years.",
      "How they hold the smell of your grandmother's kitchen, nobody can say. Computers built from networks of simple units have learned to recognize faces and use language. That shows how much simple parts can do together. It does not show that a brain works the same way.",
    ] },
    { kind: "read", title: "Able to be wrong", body: [
      "Here it is easy to fool oneself. Someone may have an explanation for whatever a person does. If he is kind, the theory explains it, and if he is cruel, it explains that as well. A theory that fits every possible result has told you nothing. It must be able to be wrong.",
      "Compare Mendeleev. He said that an atom of the missing element would weigh as much as 72 of hydrogen. If it had turned out to be 50, everybody would have seen that he was wrong. He took that risk, and so it meant something that he was right.",
    ] },
    { kind: "ask", question: "A website says: “Your star sign promises a hard week. If it turns out easy, that is because you were well prepared.” Why does this tell you nothing?", answer: 1, options: [
      { text: "The stars are too far away to matter to anyone", why: "That is a reason to doubt it, not a test. If the site made clear predictions and they kept coming true, we would have to listen, however odd it seemed. The trouble here is another one." },
      { text: "No week that could ever happen would prove it wrong", why: "Right. Hard or easy, it claims to be right. A claim says something about the world only if it rules something out." },
      { text: "It turned out wrong for too many people", why: "It would be better if it could turn out wrong, because then we could check it. This one keeps an excuse ready for every case." },
    ] },
    { kind: "read", title: "How did it get this way?", body: [
      "Astronomers, geologists and biologists share a question that physics seldom asks: how did it come to be like this? How did the Moon form? How did eyes evolve? Physics says what happens next, given how things are now. It gives the rules of the game, not the story of this one game.",
      "Could the rules themselves have a history? It is a fair question, and it can be tested. Light from very distant galaxies left them billions of years ago, and its lines show the patterns of the same atoms. (The waves have been stretched on the long way, but all by the same factor, so the pattern is still there.)",
      "In a rock in Gabon, uranium once ran as a natural nuclear reactor, about 2 billion years ago, and the remains fit today's rules. Which nuclei swallow neutrons depends very finely on the forces inside them, and what is left in the rock shows that it was the same ones as today.",
      "So far no change has been confirmed. Why the rules are these, and not others, nobody knows.",
    ] },
    { kind: "read", title: "Back to the loaf", body: [
      "Go back to the loaf in the oven. It has a history too. The holes are gas that swelled in the heat. The flour is sunlight, stored by wheat last summer. The sunlight came from hydrogen turning into helium. The carbon was made in some star before the Sun existed.",
      "Follow any ordinary thing back far enough and you walk through every science there is. The borders between them are drawn on school timetables, not on things.",
    ] },
  ],
  recap: [
    "All sciences study the same atoms, following the same rules, but each asks its own questions.",
    "Outer electrons decide chemistry, which is why the table of elements repeats.",
    "Life runs on ordinary atoms: ions carry nerve signals, enzymes lower energy hills, DNA stores the plan.",
    "Each element leaves its own lines in light, so we can read what stars are made of. They shine by turning hydrogen into helium.",
    "Slow creeping rock moves the continents and raises mountains.",
    "Knowing the rules does not make prediction easy, because tiny differences can grow.",
    "How the mind works, and why the rules are what they are, is not known.",
  ],
};
