import type { Lesson } from "../types";

export const LESSON: Lesson = {
  slug: "time-and-distance", title: "Measuring time and distance", question: "How do we measure what we cannot reach?", minutes: 45,
  description: "How physicists measure time and distance, from rolling balls and pendulums to atomic decay, the parallax of stars and the size of a nucleus.",
  steps: [
    { kind: "read", title: "A ball, a ramp and a pulse", body: [
      "Does a ball rolling down a slope speed up? Anyone can see that it does. But how, exactly? For two thousand years people argued about falling things and hardly anyone measured one. Around 1600 Galileo did. A straight fall was too quick for him to time, so he slowed it down by letting a ball roll along a gentle ramp.",
      "He marked how far the ball had gone after equal beats. He had no stopwatch. He could use his pulse, or let water run from a tank into a cup and weigh the water. With tools as rough as that he found a rule that is still taught.",
      "The new thing was not the ramp. It was the idea that you settle a question about nature by measuring a distance, measuring a time, and looking for the pattern in the numbers.",
    ] },
    { kind: "try", title: "Repeat Galileo's experiment", body: ["This cart starts from rest and speeds up steadily, like the ball on the ramp. A dot marks where it is every second. Run it and read the position at 1, 2, 3 and 4 seconds. Divide each by the first one. What pattern do you find?"],
      demo: { module: "motion", params: { velocity: 0, acceleration: 1, time: 4 }, sliders: ["acceleration", "time"] },
      saw: "The positions are 0.5, 2, 4.5 and 8 meters: 1, 4, 9 and 16 times the first. Distance grows as the time multiplied by itself, the time squared. A steeper ramp, which means more acceleration, changes the numbers but not the pattern 1, 4, 9, 16. Why it has to be the square comes out in the lesson on describing motion." },
    { kind: "number", question: "A ball starts from rest on a ramp and rolls 0.3 m in the first second. How far has it gone after 4 seconds?", answer: 4.8, unit: "m", hint: "The distance grows as the time squared. Four times the time means 4 × 4 times the distance.", why: "4² = 16, and 16 × 0.3 = 4.8 m." },
    { kind: "read", title: "What makes a clock?", body: [
      "What is time? Try to say it without words like “when”, “later” or “lasts”, which already have time inside them. Nobody has managed it well, and physicists have not either. But we do not need to be stuck. We can agree on how to measure it. You need something that repeats: a heartbeat, a swinging weight, the Sun coming up. You count the repeats.",
      "But how do you know that the repeats are evenly spaced? Take two things that have nothing to do with each other: the Sun, and a tap that drips from a tank always kept full. You count 9,000 drips from one noon to the next. The next day it is 9,000 again, and the day after. Then either both are even, or both are uneven in exactly the same way, which would be very odd. We never prove that one clock is perfect. We find that many different repeating things agree, and we trust the agreement.",
    ] },
    { kind: "try", title: "Build a one-second clock", body: ["Galileo noticed that a hanging weight takes almost the same time for each swing, even as the swings die down, as long as they are small. Adjust the length until the pendulum takes 2 seconds to go there and back, which is one second each way. Use the period shown below."],
      demo: { module: "pendulum", params: { length: 0.5, mass: 1, angle: 10 }, sliders: ["length", "mass"] },
      saw: "A length close to 1 meter gives 2 seconds, and changing the mass does nothing. Real pendulum clocks used exactly this." },
    { kind: "ask", question: "A pendulum clock runs slow. How do you fix it?", answer: 1, options: [
      { text: "Use a lighter weight", why: "It feels as if a lighter weight should move more easily, but gravity also pulls it less. The mass makes no difference to the time of a swing." },
      { text: "Shorten the pendulum", why: "Right. A shorter pendulum swings faster, so the clock counts more quickly." },
      { text: "Lengthen the pendulum", why: "That makes each swing longer, so the clock would run even slower." },
    ] },
    { kind: "read", title: "Shorter and shorter times", body: [
      "To time something short, cut the second into pieces. Use a faster repeater, and check it by counting how many of its beats fit into one beat of the slower one. A quartz watch has a sliver of crystal that shakes 32,768 times a second. Electric currents can be made to swing back and forth billions of times a second. An instrument called an oscilloscope draws such a current as a curve on a screen, so you can lay a short pulse beside a known swing and compare them. Each step down is checked against the step above.",
      "It helps to write very large and very small numbers with powers of ten. 10³ is a 1 with three zeros, 1,000. 10⁻³ is one part in 10³, a thousandth.",
    ] },
    { kind: "read", title: "When a ruler becomes the clock", body: [
      "What if nothing repeats fast enough? Then let distance be the clock. If something moves at a speed you know, the length of its track tells you how long it lasted. Some particles, made in collisions, fly at almost the speed of light, 3 × 10⁸ meters a second, and fall apart after a tiny track. In this way we know that one of them, the neutral pion, lives only about 10⁻¹⁶ seconds. (There is a correction to make. Something that flies that fast lives longer by our clocks than it would at rest, and the lesson on special relativity shows by how much.)",
    ] },
    { kind: "number", question: "A particle moving at almost the speed of light, 3 × 10⁸ m/s, leaves a track 0.6 mm long before it falls apart. How long did it live by our clocks? Answer in picoseconds. One picosecond is 10⁻¹² seconds.", answer: 2, unit: "ps", hint: "Time is distance divided by speed: 0.0006 m divided by 3 × 10⁸ m/s. In one picosecond light goes 0.3 mm.", why: "0.6 mm is twice the 0.3 mm that light covers in a picosecond. So a ruler has measured two millionths of a millionth of a second." },
    { kind: "read", title: "Lives too short for any track", body: [
      "Some particles live less than 10⁻²³ seconds, roughly the time light needs to cross a proton. They leave no track at all. Their lifetimes are worked out from their energy. In quantum physics, a thing that lasts only a moment cannot have a perfectly sharp energy: the shorter the life, the wider the blur. You can see it. Make the particle many times over, note its energy each time, and the numbers do not agree. They spread out over a hump, and the width of the hump is the blur. Roughly, the life in seconds is 10⁻³⁴ divided by the blur in joules. So you measure the blur and get the time. A particle called the delta has a blur of about 2 × 10⁻¹¹ joules, so it lives about 5 × 10⁻²⁴ seconds.",
      "Is that still “time”? Nobody has watched a delta begin and end. We call the number a time because the rule holds in atoms, where both the blur and the life can be measured. This is how we always stretch an idea: check the new way against the old one where both work, then go on with the new one alone. Whether “time” means anything for steps very much shorter than these, nobody knows.",
    ] },
    { kind: "read", title: "Clocks for very long times", body: [
      "For a few thousand years we can count things that nature repeats: one ring a year in a tree, one thin layer a year in the mud of some lakes. After that we need a clock that has been running by itself since long before us.",
      "Some atoms fall apart at a steady rate. Nobody can say when one particular atom will go, but in a large crowd the same share goes in every equal stretch of time. An atom does not grow old. One that has waited a million years is just as likely to go in the next hour as one made today. The half-life, T, is the time for half of them to change. After one half-life half are left, after two a quarter, after three an eighth. For any time t:",
      "share left = (½)^(t/T)",
      "In words: take a half, and multiply it by itself as many times as there are half-lives in the time that has passed. It works between the whole steps too. After half of a half-life the share left is √½, about 71%, because two such steps in a row must leave ½. It is not 75%: at the start there are more atoms, so more of them go.",
      "Carbon-14 has a half-life of about 5,700 years. Rays from space keep making it, high in the air. Living things keep taking in fresh carbon, but stop when they die. By measuring how much carbon-14 is left in old wood, we learn how long ago the tree died. The air has not always held the same amount of carbon-14, so the clock is set right by dating tree rings whose age is known from counting.",
    ] },
    { kind: "try", title: "Read the carbon clock", body: ["The curve shows how much carbon-14 is left. Set the age to 5,700 years, then 11,400, then as far as it goes. Why would nobody use this clock for a dinosaur?"],
      demo: { plot: "carbondate" },
      saw: "Each half-life takes away half of what was there, never the same amount. At 40,000 years less than 1% is left, and past about 50,000 there is too little to measure. Dinosaurs died 66 million years ago, more than 11,000 half-lives. For that you need an atom that lasts much longer." },
    { kind: "number", question: "A piece of wood has one quarter of its original carbon-14. With a half-life of 5,700 years, how old is it?", answer: 11400, unit: "years", hint: "How many times do you halve to reach a quarter?", why: "Two halvings, so 2 × 5,700 = 11,400 years." },
    { kind: "read", title: "How old is a rock?", body: [
      "Uranium turns into lead, through a chain of steps, with a half-life of 4.5 billion years. Suppose a crystal formed with uranium in it and no lead. Every atom of this lead found in it now was once uranium. If there are as many lead atoms as uranium atoms, half has changed, so one half-life has passed.",
      "Better still, there are two kinds of uranium. The other kind has a half-life of only 0.7 billion years and makes a different kind of lead. So one crystal holds two clocks. If both give the same age, we believe it.",
      "The oldest bits of crystal found on Earth are about 4.4 billion years old. Meteorites, left over from when the planets formed, give almost 4.6 billion, and that is about the age of the Earth. The universe is older still, about 13.8 billion years. That number comes from how fast the galaxies are moving apart, and from a faint glow of radio waves left over from the hot beginning.",
    ] },
    { kind: "ask", question: "A crystal already had some lead in it when it formed. A student does not know this and treats all the lead as former uranium. What happens to the age he finds?", answer: 2, options: [
      { text: "It comes out right, because the half-life is steady", why: "The clock does run steadily. But he has misread where its hand stood at the start." },
      { text: "It comes out too young", why: "Extra lead looks like more uranium has already changed, and that takes more time, not less." },
      { text: "It comes out too old", why: "Right. He counts too much change. Real work also measures another kind of lead, one that no uranium makes. It shows how much lead was there from the start." },
    ] },
    { kind: "read", title: "Which clock is the standard?", body: [
      "For centuries the Earth was the clock. A day was cut into 24 hours of 60 minutes of 60 seconds, so a second was one part in 86,400 of an average day. Average, because the time from noon to noon changes by up to half a minute through the year.",
      "Then clocks were built that agreed with each other better than with the Earth. The Moon and planets also seemed to run ahead of the Earth's time, all in step. The simplest reading is that the Earth is the one that wanders. Winds and seasons change the length of the day by about a thousandth of a second, and the tides brake the spin, so that after a century the day is about 2 thousandths of a second longer.",
      "So the second is now defined by an atom. An atom of cesium can be made to flip by radio waves of just one frequency, and one second is 9,192,631,770 swings of that wave. All cesium atoms are the same, anywhere, and they do not wear out. The best atomic clocks today would drift by less than a second in the whole age of the universe.",
    ] },
    { kind: "read", title: "Distances you cannot walk", body: [
      "Hold up a finger and look with one eye, then the other. The finger seems to jump against the background. The closer it is, the bigger the jump. This shift is called parallax. With the shift and the distance between your eyes, you can work out how far away the finger is.",
      "All you need is a triangle. You know its short side, the distance between the two places you look from, and you measure the angle at the far tip. Now imagine a big circle around that tip, passing through the two places. The whole way around is 2π times the distance, and it makes 360 degrees. So one degree of it is 2π / 360 of the distance, which is one part in 57. When the angle is small, the short side is as good as that bit of circle. That gives a handy rule: at 1 degree, the thing is 57 times as far away as the short side is long. At half a degree it is twice 57 times.",
      "Try it on the finger. Your eyes are about 6.3 cm apart. If the finger jumps by 6 degrees, it is 57 × 6.3 / 6 = 60 cm away, an arm's length. Surveyors measure mountains this way, and it works for the Moon.",
      "The rule takes for granted that light runs straight and that the geometry of school still holds out there. Is that safe? Between two hills you can check it with a tape. Farther out, other methods such as radar give the same answers. So we trust it, and keep checking.",
    ] },
    { kind: "number", question: "Two observers 6,700 km apart look at the Moon at the same moment. They see it shifted by 1 degree against the stars. How far away is the Moon?", answer: 382000, unit: "km", hint: "One degree means the distance is about 57 times the short side of the triangle.", why: "57 × 6,700 is about 382,000 km. The Moon's average distance is 384,400 km." },
    { kind: "read", title: "To the Sun and the nearest stars", body: [
      "The Sun is harder. It shifts by less than a hundredth of a degree even from opposite sides of the Earth, and its glare hides the stars behind it. But the motions of the planets give us a perfect scale model of the solar system, with every distance in proportion. Measure one distance in it and you have them all. In 1961 radio engineers did it by sending radar to Venus and timing the echo. The Sun turns out to be 150 million km away.",
      "Now the Earth's orbit itself can be the short side of the triangle. Astronomers look at a star, wait six months until we are on the other side of the Sun, and look again. Even the nearest star beyond the Sun shifts by only 0.00043 degrees, the width of a coin seen from 3 km away. Put that through the rule, with a short side of 300 million km: 57 × 300 million / 0.00043 is about 4 × 10¹³ km. Light needs 4.2 years for that, so we say the star is 4.2 light-years away. One light-year is about 9.5 trillion km. From space, without the shimmer of the air, the method reaches much farther. The Gaia satellite has measured the shifts of more than a billion stars, many of them thousands of light-years away.",
    ] },
    { kind: "ask", question: "Star A shifts twice as much as star B over six months. Which is closer?", answer: 0, options: [
      { text: "Star A, about half as far", why: "Right. A bigger shift means closer, just like your finger." },
      { text: "Star B", why: "Try it with your finger: moving it farther makes the jump smaller." },
      { text: "You cannot tell without knowing how bright they are", why: "Brightness is another method. Here the triangle alone gives the distance." },
    ] },
    { kind: "read", title: "When the triangle gets too thin", body: [
      "Stars in other galaxies are too far to show a shift you could use. Then we use brightness. Light spreads out as it travels. At twice the distance the same light covers four times the area, so the star looks a quarter as bright. If you know how bright a star really is, how bright it looks tells you how far away it is.",
      "How do you know how bright it really is? By its type. Near stars, measured with triangles, show that for most stars the color goes with the true brightness: blue ones are bright, red ones faint. Some stars also swell and shrink regularly. In 1912 Henrietta Leavitt found that the slower they do it, the brighter they are. Find one of those in another galaxy and you have its distance.",
      "Brightness also told us our own address. Round swarms of stars surround our galaxy, and they crowd around a point some 26,000 light-years from here. That point is the middle, and we live far out from it. For other galaxies there is a rougher trick too. Those of one kind are about equally large, so one that looks ten times smaller is about ten times farther away.",
      "Farther still, light arrives stretched to longer, redder waves, and the farther the galaxy, the more it is stretched. So we climb a ladder, each method checked against the one below. An error low down shifts everything above it, and astronomers still argue about the top rungs. Our galaxy is about 100,000 light-years across, the next large one is 2.5 million light-years away, and the farthest things we can see are at something like 10²⁶ meters.",
    ] },
    { kind: "number", question: "Two stars are of exactly the same type. The near one is 8 light-years away. The other looks 900 times fainter. How far away is it?", answer: 240, unit: "light-years", hint: "Brightness falls as the distance squared. Which number times itself is 900?", why: "30 × 30 = 900, so it is 30 times farther: 30 × 8 = 240 light-years. This assumes that no dust dims the light on the way, which has to be checked." },
    { kind: "read", title: "Down to the atom", body: [
      "Now go the other way. Divide a millimeter into a thousand parts and you need a microscope. Divide again and an ordinary microscope fails, however good its glass is. Waves cannot show details much smaller than their own length, just as a long ocean swell rolls past a thin post without noticing it. Light waves are about half a thousandth of a millimeter long.",
      "So use shorter waves. X-rays can be about as short as an atom is wide. Sent through a crystal, where atoms stand in even rows, they come out in a pattern of spots, and from the angles of the spots we work out the spacing of the rows. Beams of electrons have even shorter waves, and today they can make pictures in which single atoms show up as dots. Atoms are about 10⁻¹⁰ meters across, or a few times that. A row of three million or so would reach across one millimeter.",
    ] },
    { kind: "read", title: "Measuring by blind shooting", body: [
      "The nucleus in the middle of an atom is smaller again, by ten thousand times or more. No picture shows it. How can you size something like that? Think of coins stuck to a wall behind a thin curtain. You cannot see them, but you can throw darts at random. Say the wall has 20,000 cm² and you know that there are 40 coins. If 1 dart in 100 hits metal, the coins cover 1 part in 100 of the wall, which is 200 cm². So each has 5 cm². You have measured a coin that you never saw.",
      "Put it as a rule. If the wall has area A and N coins, each of area σ (the Greek letter sigma), and no coin hides another, then:",
      "share that hits = N σ / A",
      "In words: the area of all the coins together, divided by the area of the wall. Turn it around and you get σ = share × A / N.",
    ] },
    { kind: "number", question: "A hidden wall has an area of 10,000 cm² and 20 equal discs on it, none overlapping. Of many balls thrown at random, 2% hit a disc. What is the area of one disc?", answer: 10, unit: "cm²", hint: "The discs together cover 2% of the wall. Share that among 20.", why: "2% of 10,000 is 200 cm², and 200 / 20 = 10 cm² each." },
    { kind: "read", title: "Work one through: the nucleus of lead", body: [
      "Now let the wall be a sheet of lead, 1 cm by 1 cm and 1 mm thick. How many “coins” does it hold? It weighs 1.13 grams, and one lead atom weighs 3.4 × 10⁻²² grams. Divide, and there are 3.3 × 10²¹ atoms, each with one nucleus. The nuclei are so small that almost none hides behind another, so our rule may be used.",
      "Send in a beam of very fast neutrons. Nearly all go straight through. About 57 in 10,000 crash into a nucleus. So the share is 0.0057, the wall is 1 cm², and σ is 0.0057 × 1 / (3.3 × 10²¹), about 1.7 × 10⁻²⁴ cm². The area of a disc is π times its radius squared, so this one has a radius of about 7 × 10⁻¹³ cm, which is 7 × 10⁻¹⁵ meters. This area σ is called the cross-section.",
      "Done for all kinds of atoms, this gives radii of about 1 to 8 times 10⁻¹⁵ meters. If an atom were as large as a stadium, its nucleus would be about as large as a pea. And note what we have measured: the size as felt by the particle we throw. Another kind of particle may find a somewhat different size. At this scale that is what “size” means.",
    ] },
    { kind: "read", title: "The whole range", body: [
      "Put the lengths in a row, in meters. A nucleus is about 10⁻¹⁵, an atom 10⁻¹⁰, a living cell 10⁻⁵. You are about 1. The Earth is 10⁷ across, the Sun is 10¹¹ away, the nearest other star 4 × 10¹⁶. Our galaxy is about 10²¹ across, and we can see to something like 10²⁶.",
      "Do the same for times, in seconds. Light crosses a nucleus in about 10⁻²³. One swing of a wave of light takes about 10⁻¹⁵, a heartbeat about 1. A day is 10⁵ and a year is 3 × 10⁷. The universe is 4 × 10¹⁷ seconds old. Was there any time before that? Nobody knows. We cannot even say if the word “before” has a meaning there.",
      "To compare two powers of ten, take one exponent from the other. 10⁷ is 10⁵ times larger than 10², because 7 − 2 = 5. Notice how many different tools it took to cover this row. No single ruler and no single clock reaches from one end to the other. Neighboring tools must overlap, or nobody could check them.",
    ] },
    { kind: "number", question: "A nucleus is about 10⁻¹⁵ m across. We can see out to about 10²⁶ m. How many powers of ten lie between them?", answer: 41, unit: "powers of ten", hint: "Take the smaller exponent from the larger. Taking away a negative number means adding it.", why: "26 − (−15) = 41. You sit a little below the middle: 15 powers of ten down to a nucleus, 26 up to the farthest things we can see." },
    { kind: "read", title: "What is a meter, and does it have an end?", body: [
      "The meter began as one ten-millionth of the way from the North Pole to the equator. Then it was a bar of metal kept near Paris, and for a while a count of waves of one orange light. Now it is tied to the second. In empty space light goes exactly 299,792,458 meters in one second. So a meter is how far light goes in one second divided by 299,792,458. The best rulers are clocks.",
      "There are two limits that no better tool can remove. First, relativity: people moving past each other do not agree on a length or on a stretch of time, and neither is wrong. Second, quantum mechanics: to find where something is within a distance Δx, you must hit it with something that has a short wave, and short waves carry a large momentum, or push. We write the triangle Δ, delta, for the uncertainty in something, and p for momentum. Then Δx × Δp can never be smaller than about ½ × 10⁻³⁴ in standard units. This is the uncertainty principle again, from the lesson on what physics is about. The next lesson says more about it.",
      "So smaller distances need larger energies. Our largest machine now reaches about 10⁻²⁰ meters. Whether space is still smooth at 10⁻³⁵ meters, where gravity should start to matter, is an open question.",
    ] },
    { kind: "ask", question: "Why do physicists need enormous accelerators to study the very smallest things?", answer: 1, options: [
      { text: "Because a large machine works like a large magnifying glass", why: "Nothing gets magnified. The size of the machine only serves to give the particles more energy." },
      { text: "Because only waves of very high energy are short enough to show such small details", why: "Right. A wave cannot show details much smaller than its own length, and a short wave means high momentum and energy." },
      { text: "Because small things are heavier than they look", why: "A nucleus is dense, but that is not the reason. You need fine waves to see fine details." },
    ] },
  ],
  recap: [
    "Measuring times and distances turns an argument into a rule. From rest, a ball's distance grows as the time squared.",
    "A clock is something that repeats evenly, and we trust it because different clocks agree.",
    "Known speeds turn tiny tracks into tiny times. Half-lives measure thousands or billions of years.",
    "The second is now counted by cesium atoms, and the meter is set by the speed of light.",
    "Looking from two places reveals distance. Farther out, brightness takes over. Each method is trusted because it agrees with its neighbor where both work.",
    "Short waves measure atoms, and counting blind hits measures nuclei.",
    "Relativity and quantum mechanics set limits that no better ruler removes.",
    "What comes next: the lesson on probability deals with things like atoms that fall apart by chance, and the lesson on motion puts distance and time together.",
  ],
};
