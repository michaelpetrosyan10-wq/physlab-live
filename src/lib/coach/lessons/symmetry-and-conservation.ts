/** The coach for "Symmetry again". See README.md in the folder above. */
import type { Random } from "../random";
import { area, fromCases, solve } from "../tools";
import type { Idea, LessonCoach, Level, Made, Mistake } from "../types";
import { an, capital, num, PEOPLE, plus, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "order-never-matters", habit: "limits", name: "Didn't compare the two orders",
    thinking: "3 × 5 is the same as 5 × 3, so Q U and U Q look like two ways to write one thing. Plenty of things in daily life do work that way, like putting on a hat and gloves. Or maybe you compared a different pair from the one that counts here, which is doing something and waiting.",
    why: [
      "Lay a book in front of you. Give it a quarter turn to the left, then tip it away from you, and remember how it ends up. Now start over and tip it first, then turn it. It ends up in a different position.",
      "That's because Q and U aren't numbers. They're things you do. Sometimes the order makes no difference, and then you've learned something about the world, but you have to check it each time.",
    ],
    fix: "Follow both plans all the way to the end and compare the results. It's a symmetry only if they always agree.",
    always: "Try both orders and compare where you end up.",
  },
  {
    id: "law-not-setup", habit: "viewpoint", name: "Asked about the law, not the setup",
    thinking: "The laws of nature are the same here and there, today and tomorrow, and whichever way you turn. So it seems the symmetry must always be there, no matter what is standing around the thing you're looking at.",
    why: [
      "Drop a stone and it falls down, never up or sideways. The law of gravity has no favorite direction, and yet for the stone, up and sideways are very different. The Earth makes the difference, because it's on one side of the stone.",
      "If you turn the Earth along with the stone, the stone falls toward the Earth just as before, and the symmetry is back. So a symmetry always depends on what you move, and anything you leave behind can break it.",
    ],
    fix: "Say what you're moving and what you're leaving where it is. Then ask whether the part you left behind makes a difference.",
    always: "What stays behind when I turn or shift? That's what can break the symmetry.",
  },
  {
    id: "force-first", habit: "cause", name: "Wanted to know the force first",
    thinking: "Forces decide what things do. So it seems you can't say anything until you know the law of the force, and for a strange new particle nobody knows it.",
    why: [
      "Two skaters stand still on smooth ice and push off from each other. You don't need to know how hard they pushed, or for how long. If one goes left, the other goes right, and mass times speed comes out the same for both.",
      "The force does decide a lot, like how often something happens and how soon. But any force without a favorite place or a favorite direction has to conserve momentum and angular momentum, and that alone rules out many things.",
    ],
    fix: "Write down what was there before: the momentum, the energy, and the ħ about an axis. The same amounts have to be there afterward, whatever the force was.",
    always: "Balance the books first. The force can wait.",
  },
  {
    id: "settles-by-itself", habit: "everyday", name: "Expected it to settle or mix by itself",
    thinking: "When you leave things alone, they usually settle down or mix. A swing stops, and milk spreads through your coffee. So it's natural to expect that after an hour a state will be in its lowest energy, or a bit of everything.",
    why: [
      "A swing stops because the air and the rope take its energy, and milk mixes because billions of molecules knock it around. An electron with two homes has nothing like that. Nothing takes its energy, and nothing bumps into it.",
      "Think about its two arrows, even and odd. While you wait, each one turns but keeps its length, so the chance for each stays what it was. After an hour the state is made of the same parts as before.",
    ],
    fix: "Ask what could have taken the energy or changed the number. If there isn't anything, it's still the same.",
    always: "Left alone means unchanged. What could have changed it?",
  },
  {
    id: "wrong-partner", habit: "names", name: "Matched the symmetry with the wrong quantity",
    thinking: "Energy, momentum, angular momentum and parity are all conserved, and each has its own symmetry. It's easy to know both lists and still match them up the wrong way.",
    why: [
      "You can test a pair by breaking the symmetry. On a hill, places aren't alike, because a bit farther along is lower down. What changes when a ball rolls there? Its momentum does. So place goes with momentum.",
      "Now take a playground swing and shorten its ropes at just the right moments. This time the setup depends on time, and the swing goes higher and higher, so its energy changes. Time goes with energy.",
    ],
    fix: "Remember what breaks each one: a hill changes momentum, a twist changes angular momentum, and a setup that changes in time changes energy.",
    always: "Place and momentum, turning and angular momentum, time and energy, mirror and parity.",
  },
  {
    id: "one-part-only", habit: "part", name: "Counted only one part",
    thinking: "One thing stood out and you followed it: one of two arrows, pieces or plans, or the thing itself without what pushes back on it. The other part is easy to miss, especially when it's small, or so heavy that it hardly moves.",
    why: [
      "When you jump off a boat, you gain speed toward the shore. Did that momentum come from nothing? Look at the boat, and you'll see it drifting the other way. Your own momentum changes, but the total for you and the boat doesn't.",
      "A state made of two others works the same way. Each part does something of its own, so if you watch only one of them, you'll be wrong about the whole.",
    ],
    fix: "List everything that takes part, including the heavy thing in the background. Then add up all of it.",
    always: "What else takes part? Put everything into the sum.",
  },
  {
    id: "wrong-things-added", habit: "adding", name: "Added the wrong things",
    thinking: "There were several arrows or several chances, and it's hard to remember which ones to add. You may have added arrows where chances belong, or chances where arrows belong, or left out the square at the end.",
    why: [
      "It always comes down to one question: could anyone tell afterward which way it happened? If not, you add the arrows. If the two endings can be told apart, for example by the spin of the proton, they're different events, and you add the chances.",
      "And a chance is always a square. Two equal arrows of 0.5 that point the same way make an arrow of 1, and that gives four times the chance of one alone, not twice.",
    ],
    fix: "Ask whether the endings can be told apart. If they can, square first and then add. If they can't, add first and then square.",
    always: "Can you tell the endings apart? If yes, add chances. If no, add arrows.",
  },
  {
    id: "one-angle-for-another", habit: "names", name: "Mixed up two angles",
    thinking: "There are two angles here, and it's easy to use the one you were given. But the arrow of the amplitude turns by its own amount: m times as far as the axes, which is half as far for spin one half with m = ½.",
    why: [
      "Imagine turning a clock in your hands once around, while its own minute hand goes around twelve times. The clock's turn is one angle, and the hand's turn is another.",
      "For spin one half, everything goes by half the angle. If you tilt your axis by 180°, up has become down, so the amplitude for up has gone from 1 to 0. A cosine does that in only 90°, half as much.",
    ],
    fix: "Write down both angles with their names: the angle of the axes, and the angle of the arrow, which is m times the first.",
    always: "Whose angle is it, the axes' or the arrow's?",
  },
  {
    id: "average-for-each", habit: "names", name: "Took the average for every single one",
    thinking: "The average came out as zero, or one half, or even on both sides. So it seems that every single particle has just that value, or that everything is fine as long as the average comes out right.",
    why: [
      "The average family may have 1.8 children, but no real family does. An average describes many cases, and it can be a value that never turns up in any one of them.",
      "Photons polarized along x have an average of zero. But if a disk swallows them one at a time, each one gives it either +ħ or −ħ. No photon ever gives it zero.",
    ],
    fix: "First ask which values a single one can have at all. Then ask how often each of them comes up.",
    always: "What values can a single one have? The average may not be one of them.",
  },
  {
    id: "little-top", habit: "picture", name: "Pictured a little spinning top",
    thinking: "The word spin makes you think of a tiny top. A top has some weight, it can spin at any rate, and it can lean any way it likes. So every value in between should be possible, and something without weight shouldn't have spin at all.",
    why: [
      "Send atoms through a magnet that sorts them. Little tops would spread out into a smear, because each one leans differently. What you really get is a few sharp beams, two for spin one half and three for spin one, with nothing in between.",
      "The steps are always one ħ, and the highest value is as far above zero as the lowest is below it. That leaves only whole numbers and halves of odd numbers. A third of ħ isn't possible.",
    ],
    fix: "Write down the list of allowed values, from −j to +j in steps of one. You'll never measure anything else.",
    always: "Steps of one ħ, from −j to +j. Nothing in between.",
  },
  {
    id: "lost-direction", habit: "direction", name: "Lost track of direction",
    thinking: "You got the size right, but not the direction or the sign. That's easy to do, because +½ and −½, or north and south, look so much alike on paper.",
    why: [
      "When two skaters push off from each other, they don't both go north. If they did, there'd be momentum to the north that nobody had before.",
      "The same goes for turning. A thing that carries +ħ about the upward line carries −ħ about the downward one, though nothing about the thing has changed. So a number like this only means something once you say which direction you're counting along.",
    ],
    fix: "Draw one line, choose which direction along it is plus, and give everything its sign before you add.",
    always: "Choose one plus direction and count everything along it.",
  },
  {
    id: "upside-down", habit: "sums", name: "Turned the fraction upside down",
    thinking: "You had the right numbers but combined them the other way around, dividing where you should multiply, or putting the wrong one on top. That happens easily if you don't first say in words what should get bigger when something else does.",
    why: [
      "Try an extreme case. A heavy piece and a light one fly apart, and you make the heavy one a million times heavier. It should hardly move at all. If your formula makes it race away, the fraction is upside down.",
      "Or let the field of the light go around faster while the power stays the same. Each photon then carries more energy, so there are fewer photons and less twist. That's why ω has to go on the bottom.",
    ],
    fix: "Imagine one of the numbers getting huge, and see whether the answer goes the way it should.",
    always: "Make one number huge. Does the answer go the right way?",
  },
  {
    id: "lost-factor", habit: "names", name: "Lost a factor",
    thinking: "h and ħ, a turn and a radian, a change from +1 to −1 and the 1 itself: these pairs look a lot alike. You used the wrong one of a pair, or left out the 2 or the ½ between them.",
    why: [
      "Say you owe a friend one dollar and end up being owed one. You haven't gained one dollar but two: one to get back to zero, and one more. In the same way, a plate that turns R light into L light picks up 2ħ from each photon.",
      "And one full turn is 6.28 radians. If you forget that, you're off by a factor of more than six, which shows as soon as you compare with something you know.",
    ],
    fix: "Write the unit next to each number: turns or radians, h or ħ, before or after.",
    always: "Take before minus after, and turns times 2π.",
  },
  {
    id: "mirror-flips-all", habit: "direction", name: "Let the mirror flip everything",
    thinking: "Mirrors reverse things, so it seems that everything should point the other way in one. If a proton that flies up flies down in the mirror, shouldn't the spin arrow point down as well?",
    why: [
      "Lay a mirror flat on the table and spin a coin on it, counterclockwise as seen from above. Its reflection also goes around counterclockwise as seen from above. The rotation is the same, so its arrow still points up.",
      "But if you lower the coin toward the mirror, its reflection rises. So a mirror on the floor turns upward motion into downward motion, but it doesn't change a rotation about the vertical. That difference is what makes the test possible.",
    ],
    fix: "Reflect the motion itself, point by point. For a spin, reflect the rotation and then work out its arrow again.",
    always: "Reflect the rotation, not the arrow.",
  },
  {
    id: "equal-shares", habit: "everyday", name: "Split it equally",
    thinking: "There are two pieces, or two possible outcomes, and nothing in the question seems to favor either one. So half each feels fair, like two people splitting a bill.",
    why: [
      "Put a tennis ball and a bowling ball on either side of a squeezed spring and let go. The tennis ball flies off, and the bowling ball hardly moves. They get equal momentum but very different speeds, and nearly all the energy goes to the light one.",
      "A symmetry is what makes shares equal. Two photons are alike, so they do get half each. A proton and a pion aren't alike.",
    ],
    fix: "Ask whether anything would change if you swapped the two. If nothing would, it's half and half.",
    always: "It's half and half only if you can swap the two.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is true, and you do need it. But it's a number from halfway through, and it feels like the answer because it took some work to get there.",
    why: [
      "It helps to name what you have. An amplitude isn't a chance yet. A number of photons isn't a twist yet. And a particle's whole energy isn't its energy of motion yet.",
      "It's like finding the price of one ticket when the question was what the trip costs for five people. The number is right, but there's one step left.",
    ],
    fix: "Say what your number is, with its unit. Then compare that with the last sentence of the question.",
    always: "Say what your number is, then read the question once more.",
  },
];

// ---------- Does the order make a difference? ----------

/** Floors for a toy car, and what they do to each way of moving the picture: true means that both plans end alike. */
const FLOORS = [
  { floor: "a level floor in a still room", shift: true, turn: true, why: "Nothing on this floor marks out a place or a direction." },
  { floor: "a floor that slopes down to the north, equally steep everywhere", shift: true, turn: false, why: "The slope is the same everywhere, but it singles out one direction, north." },
  { floor: "a level floor with a steady wind from the west, the same everywhere", shift: true, turn: false, why: "The wind is the same everywhere, but it singles out one direction." },
  { floor: "a level floor with a strong magnet under one spot, which pulls on the car", shift: false, turn: false, why: "The magnet singles out one place, and from the car it lies in one particular direction." },
  { floor: "a level floor that gets rougher and rougher toward the east", shift: false, turn: false, why: "The farther east the car is, the more it gets slowed down. That singles out both a place and a direction." },
] as const;

const orderTest: Idea = {
  id: "order-test", name: "Does the order matter?", concept: true,
  spot: "Something is turned, shifted, swapped or reflected, and you're asked whether that's a symmetry of the situation.",
  teach: [
    "Think about baking cookies. If you frost the dough and then bake it, you get something very different from baking it and then frosting it, so there the order matters. But you can bake the cookies and carry them to the garden, or carry the oven to the garden and bake them there. Either way you end up with the same cookies in the same garden, so baking and carrying can trade places.",
    "That's the whole test. Let Q be what you do, and let U be the waiting. If doing Q and then waiting gives the same result as waiting and then doing Q, then Q is a symmetry. In letters, Q U = U Q.",
    "It fails when something outside stays behind and makes a difference: a slope, a wind, a magnet, or a second nucleus of another kind. So look for what stays behind.",
    "For a state with two homes there's a shortcut. Write down the table H, swap 1 and 2 everywhere, and see whether you get the same table back. That takes two equally good homes, and a link that's equally strong in both directions.",
  ],
  see: {
    demo: { plot: "evenkeep" },
    guess: "Look at the curve \"Found in home 1\". The electron starts with equal arrows at both homes. If the homes are equal, will the share in home 1 change? Then set the lopsidedness to 1 and leave the link at 0.5. What will happen to that share now?",
    saw: "With equal homes it stays at 50 percent the whole time, and swapping the homes would change nothing. With a lopsidedness of 1, the share in home 1 falls to zero and comes back, again and again. If you'd swapped the homes at the end, it would be the share in home 2 that falls. So now swapping before the wait and swapping after it give different results.",
  },
  plan: [
    "Say what Q does, and what you're doing it to.",
    "Say what stays behind: the ground, a field, the neighbors.",
    "Follow both plans to the end: do Q and then wait, or wait and then do Q.",
    "If they always end the same way, it's a symmetry. A single case where they differ is enough to say no.",
  ],
  say: {
    ask: "What does it mean that a snowflake has a symmetry, and what does it mean that the laws of nature have one?",
    points: ["The snowflake looks the same after you turn it by 60°", "For laws the question is what happens, not how things look", "Do it and then wait, or wait and then do it", "If both always end the same way, the laws have that symmetry"],
    model: "A snowflake looks the same after I turn it by 60°, so that's a symmetry of a thing. With laws, I ask what happens. I can turn my whole experiment and then let it run, or let it run and then turn everything. If both always give the same result, the laws don't care about direction, and that's the symmetry.",
  },
  step: "Two ways to the same place",
  before: { lesson: "symmetry", what: "what it means that a law stays the same when you shift, turn or reflect an experiment" },
  make: fromCases({
    1: [
      (r) => {
        const f = r.pick(FLOORS), turn = r.chance(0.5), yes = turn ? f.turn : f.shift, act = turn ? "give the car a quarter turn about its starting point" : `shift the car ${r.pick([2, 3, 5])} meters to the east`, car = r.pick(["A wind-up car", "A small electric car", "A toy car"]);
        return {
          question: `${car} runs on ${f.floor}. First plan: ${act}, then let it run for a minute. Second plan: let it run for a minute, then ${turn ? "turn" : "shift"} the car and its whole path in the same way. The floor and everything else around the car stay as they are. Do both plans always end the same way?`,
          right: [yes ? "Yes, because the car finds the same surroundings either way" : "No, because the car then finds different surroundings", yes ? `${f.why} ${turn || f.turn ? "" : "For a shift, only the place matters."}`.trim() : f.why],
          wrong: yes ? [["No, because the car then ends up somewhere else", turn ? "It does run in a different direction, but it does so in both plans. Compare the two plans with each other, not with a car that was never turned." : "It does end up somewhere else, but it does so in both plans. Compare the two plans with each other, not with a car that was never moved.", "one-part-only"], ["Only if the car isn't moving", "It doesn't matter how the car moves. What counts is whether its surroundings are the same.", "one-part-only"]] : [["Yes, because the laws are the same everywhere and in every direction", "The laws are. But everything around the car stayed behind, and the car no longer sees it the same way.", "law-not-setup"], ["Yes, because you do the same two things both times", "They're the same two things, but in a different order, and here the order matters.", "order-never-matters"]],
          solution: ["You move the car and its path, and everything around them stays behind.", `So ask what's different for the car after the ${turn ? "turn" : "shift"}. ${f.why}`, yes ? `The ${turn ? "turned" : "shifted"} car finds everything as it was before, so both plans end the same way.` : `So the car runs differently if you ${turn ? "turn" : "shift"} it first, and the two plans end differently.`],
          sense: yes ? `So here the ${turn ? "turn" : "shift"} is a symmetry.` : "If you moved everything else along with the car, both plans would agree again.",
          because: yes ? "Imagine sitting in the car with your eyes closed. No test you could do would tell you whether someone had moved the car before the start." : "One example is enough to show it. Start the car both ways and see where it is after a minute. It ends up in two different places.",
        };
      },
      (r) => {
        const E = r.pick([1, 2, 3, 5]), d = r.pick([1, 2, 4]), A = r.pick([-1, -0.5, -2]), good = `H₁₁ = ${E}, H₂₂ = ${E}, H₁₂ = ${num(A)}, H₂₁ = ${num(A)}`;
        return {
          question: "An electron has two homes. In which of these cases is swapping the homes a symmetry?",
          right: [good, "If you swap 1 and 2 everywhere, you get the same table back."],
          wrong: [[`H₁₁ = ${E}, H₂₂ = ${E + d}, H₁₂ = ${num(A)}, H₂₁ = ${num(A)}`, `The link is the same both ways. But home 2 costs ${d} more than home 1, so the homes aren't alike.`, "one-part-only"], [`H₁₁ = ${E + d}, H₂₂ = ${E}, H₁₂ = 0, H₂₁ = 0`, "Without a link the electron stays where it is. But the two homes still have different energies, so their arrows turn at different rates.", "one-part-only"]],
          solution: ["Swap the labels in the table, so H₁₁ trades places with H₂₂, and H₁₂ with H₂₁.", "It's a symmetry if you get the same table back.", "That takes two things: equal energies at the two homes, and links that are equally strong in both directions.", `That's true only for ${good}.`],
          sense: "Think of two equal rooms, with a door that opens just as easily from either side.",
          because: "Start in home 1, and either wait a short moment and swap, or swap and then wait. The two results differ by H₁₁ − H₂₂ and H₂₁ − H₁₂, and only here are both zero.",
        };
      },
      (r) => {
        const [a, b, thing] = r.pick([["put on your left glove", "put on your right glove", "gloves"], ["pour the milk into a bowl", "carry the empty box to the bin", "milk and box"], ["write your name on a card", "wind up a clock", "card and clock"]] as const);
        const [c, d, what] = r.pick([["open the window", "stick your head out", "window"], ["take off your shoes", "take off your socks", "shoes and socks"], ["wash the shirt", "dry the shirt", "shirt"], ["turn a book a quarter to the left", "tip the book away from you", "book"]] as const);
        return {
          question: "Q R = R Q says that you can do two things in either order. For which pair is that true?",
          right: [`Q: ${a}. R: ${b}`, `With the ${thing}, neither step changes anything for the other, so both orders end the same way.`],
          wrong: [[`Q: ${c}. R: ${d}`, `Try it with the ${what} in both orders. You won't end up with the same result.`, "order-never-matters"], ["For every pair, because you're just multiplying letters", "The letters aren't numbers. They stand for things you do, and there the order can matter.", "order-never-matters"]],
          solution: ["Take each pair and follow both orders to the end.", `${capital(a)} and ${b}: you end up with the same result whichever comes first.`, `${capital(c)} and ${d}: here the first step changes what the second one has to work with, so the results differ.`],
          sense: "So Q U = U Q really tells you something, because it doesn't have to be true.",
          because: "Two actions can trade places when neither one touches what the other needs. That's true for the one pair and not for the other.",
        };
      },
    ],
    2: [
      (r) => {
        const [what, yes, why, slip] = r.pick([
          ["a deuterium nucleus, which has the same charge and twice the mass (both nuclei are held in place)", true, "The electron feels only the charges, and they're equal. The mass of a nucleus doesn't matter to it as long as the nucleus is held in place.", "It's heavier, but it's the charge that pulls on the electron, and that's the same."],
          ["a lithium nucleus, which pulls three times as strongly", false, "The home at the lithium is much better, so H₁₁ and H₂₂ are different.", ""],
          ["a positron, which has the same charge and is held in place too", true, "It's the charge that pulls on the electron, and both charges are equal. So both homes are equally good.", "It's true that a positron is a different particle. But the electron feels only its charge, and that's the same."],
          ["a beryllium nucleus, which pulls four times as strongly", false, "The electron is held much more tightly at the beryllium, so H₁₁ and H₂₂ are different.", ""],
        ] as const);
        return {
          question: `An electron is shared by two protons that are held in place. You replace the right one with ${what}. Consider only the electric forces on the electron. Is swapping left and right still a symmetry for it?`,
          right: [yes ? "Yes, because both sides pull equally hard on the electron" : "No, because one side pulls harder on the electron", why],
          wrong: yes ? [["No, because the two aren't the same kind of thing", slip, "one-part-only"], ["Nobody can know without solving the whole problem", "You only need to know whether the two sides treat the electron alike, and you can see that right away.", "force-first"]] : [["Yes, because the electron still has two homes", "Having two homes isn't enough. They have to be equally good.", "one-part-only"], ["Yes, because the law of electricity is the same on both sides", "The law is the same, but the things that pull aren't, and they stay where they are when you swap the electron.", "law-not-setup"]],
          solution: ["Imagine swapping the electron's homes while the two nuclei stay where they are.", "Ask whether the electron can tell the difference. All it feels is the charges.", why, yes ? "So the table H is the same after the swap, and the swap is a symmetry." : "So the table H changes when you swap 1 and 2, and the swap is not a symmetry."],
          sense: yes ? "If the nuclei could move, the difference in mass would show a little. As long as they're held in place, it doesn't." : "The electron will mostly be found at the nucleus that pulls harder.",
          because: yes ? "Picture the electron's energy as a landscape with two valleys. Both are equally deep here, so the landscape is its own mirror image." : "Picture the electron's energy as a landscape with two valleys. One is much deeper than the other, so the mirror image is a different landscape.",
        };
      },
      (r) => {
        const [n, thing] = r.pick([[3, "a flat molecule with three equal atoms at the corners of a triangle"], [4, "four equal atoms at the corners of a square"], [5, "a ring of five equal atoms"], [6, "a benzene ring with six equal corners"], [8, "a ring of eight equal atoms"]] as const), one = 360 / n, k = r.int(1, n - 1), good = k * one, bad = one / 2, bad2 = n === 6 ? 90 : n === 4 ? 60 : n === 3 ? 90 : n === 5 ? 60 : 30;
        return {
          question: `An electron runs around on ${thing}. You turn the electron about the middle, and the atoms stay where they are. Which turn is a symmetry?`,
          right: [`A turn by ${num(good)}°`, `The corners are ${num(one)}° apart, and ${num(good)}° is ${k === 1 ? "just one step" : `${k} steps`}. Every corner lands on a corner.`],
          wrong: [[`A turn by ${num(bad)}°`, "That's half a step. Corners land between corners, and the electron finds different surroundings there.", "one-part-only"], [`A turn by ${bad2}°`, `${bad2}° isn't a whole number of steps of ${num(one)}°, so the corners don't land on corners.`, "one-part-only"], ["Every turn, because the laws have no favorite direction", "The laws don't have one. But the atoms stay behind, and they do single out some directions.", "law-not-setup"]],
          solution: [`${n} equal corners share the full circle, so it's 360 / ${n} = ${num(one)}° from one to the next.`, `If you turn by ${num(one)}°, or by two, three or more of those steps, every corner lands where another one was.`, `${num(good)} / ${num(one)} = ${k}, a whole number. So this turn is a symmetry.`, "After any other turn, the electron finds different surroundings."],
          sense: "This is half a symmetry, like the one in a crystal. Only some turns are allowed, so only part of the conservation law survives.",
          because: `If you do this turn ${n} times, you've gone around ${k === 1 ? "once" : `${k} times`} and you're back exactly where you started, and each turn took you from corner to corner.`,
        };
      },
      (r) => {
        const along = r.chance(0.5), what = r.pick(["two equal protons", "two equal metal dots", "two equal atoms"]);
        return {
          question: `An electron is shared by ${what}, left and right. Now you switch on a steady electric field. It points ${along ? "from left to right" : "straight up, at a right angle to the line between the two"}. Is swapping left and right still a symmetry for the electron?`,
          right: [along ? "No, because the field gives one side a lower energy" : "Yes, because the field affects both sides equally", along ? "The electron has a negative charge, so its energy is lower on the left, against the direction of the field." : "Both homes are at the same height in the field, so both energies shift by the same amount."],
          wrong: along ? [["Yes, because the two homes are still equal", "The homes themselves are, but the field pulls the electron to one side, and that makes them different for the electron.", "one-part-only"], ["Yes, because the field is steady", "Steady means it doesn't change with time, so the energy is conserved. For the swap to be a symmetry, the field would also have to treat both sides alike.", "wrong-partner"]] : [["No, because a field always breaks the symmetry", "It does break some symmetries, like swapping up and down. But it treats left and right alike.", "one-part-only"], ["No, because the electron is now pulled away", "It gets pulled down a little, but in the same way at both homes. The two sides are still alike.", "one-part-only"]],
          solution: ["Compare the electron's energy at the two homes.", along ? "The potential energy changes from place to place along the field, and one home is farther along the field than the other." : "The potential energy changes only along the field, up and down, and the two homes are side by side at the same height.", along ? "So H₁₁ and H₂₂ are no longer equal." : "So H₁₁ and H₂₂ are still equal, and so are the links.", along ? "The swap isn't a symmetry anymore, so even doesn't have to stay even, and odd doesn't have to stay odd." : "The swap is still a symmetry, and an even state stays even."],
          sense: along ? "You can use a field like this to push an electron from one side to the other." : "A field can break one symmetry and leave another one alone. It depends on which way it points.",
          because: along ? "Look at the whole picture in a mirror that swaps left and right. The field now points the other way, so it's a different situation." : "Look at the whole picture in a mirror that swaps left and right. The field, the homes and everything else look just as they did before.",
        };
      },
    ],
    3: [
      (r) => {
        const [q, p] = r.pick([["a shift to the east", "a quarter turn"], ["a reflection", "a shift upward"], ["a turn by 20°", "a turn by 35°"], ["swapping two equal atoms", "a turn by 60°"]] as const), who = r.pick(PEOPLE);
        return {
          question: `For some system ${q} is a symmetry, and so is ${p}. ${who} does both, one after the other. Is the combination a symmetry too?`,
          right: ["Yes, always", "You can move the waiting past the first one and then past the second. Each move is allowed, so you can move it past both."],
          wrong: [["Only if it makes no difference which of the two comes first", "That's a different question. The two don't have to trade places with each other. Each one only has to trade places with the waiting.", "order-never-matters"], ["Nobody can say before trying it out on this system", "You can check it with letters, without knowing anything about the system. If each one can trade places with U, then so can both together.", "force-first"]],
          solution: ["Call them Q and R. We know that Q U = U Q and R U = U R.", "Start with Q R U, which means wait first, then do R, then Q.", "R and U can trade places, so Q R U = Q U R.", "Q and U can trade places, so Q U R = U Q R. That gives Q R U = U Q R, and Q R together is a symmetry."],
          sense: "So symmetries come in families. One small shift, repeated, gives you all the large ones.",
          because: "Suppose the combination did make a difference. Then at least one of the two would have to make a difference along the way, and neither one does.",
        };
      },
      (r) => {
        const kind = r.int(0, 2);
        const [act, yes, why] = ([
          ["a turn about the vertical by any angle", true, "The field points straight up, and it looks the same from every side."],
          ["a reflection in a mirror that lies flat on the floor", true, "The field is made by currents that go around in horizontal circles. In a mirror on the floor they go around the same way, so the field in the mirror points up as well."],
          ["a tilt by 30° to the side", false, "The field stays behind and points straight up, so after the tilt it comes in at an angle."],
        ] as const)[kind];
        const atom = r.pick(["An atom", "An electron on a ring", "A nucleus with a spin"]);
        return {
          question: `${atom} sits in a magnetic field that points straight up. The field is made by a coil around it, and it stays as it is. Is ${act} a symmetry here?`,
          right: [yes ? "Yes, because the field looks just the same afterward" : "No, because the field then comes from another direction", why],
          wrong: yes ? [["No, because a magnetic field breaks every symmetry", "It does break some, like a tilt. But it leaves this one alone.", "one-part-only"], kind === 1 ? ["No, because the mirror turns the field upside down", "The mirror does turn upward motion into downward motion. But a rotation about the vertical stays as it is, and so does the field it makes.", "mirror-flips-all"] : ["No, because the coil has a definite direction", "It does have one, straight up. But a turn about that very line doesn't change it.", "one-part-only"]] : [["Yes, because the laws of magnetism have no favorite direction", "The laws don't have one. But this coil stays behind, and its field does have a direction.", "law-not-setup"], ["Yes, as long as you tilt it slowly", "How slowly you do it doesn't matter. After the tilt the field comes in at a different angle, and that changes what happens.", "one-part-only"]],
          solution: ["You move only what's inside the coil. The coil and its field stay behind.", `So ask whether the field still looks the same from there after ${act}.`, why, yes ? "So it doesn't matter whether you do it before or after the wait, and that makes it a symmetry." : "So the two plans end differently, and it isn't a symmetry."],
          sense: kind === 0 ? "That's why the part of the angular momentum along the field is conserved." : kind === 1 ? "A field that comes from something going around behaves like a spin arrow in the mirror." : "That's why the sideways parts of the angular momentum aren't conserved. The spin swings around the field.",
          because: kind === 0 ? "Walk around the coil while you watch what's inside. Nothing looks different from any side." : kind === 1 ? "Follow a single charge as it goes around in the coil, counterclockwise as seen from above. In a mirror on the floor it's lower down, but it still goes counterclockwise as seen from above." : "Take the extreme case, a tilt by 180°. A spin that pointed along the field would end up pointing against it, and that's a different energy.",
        };
      },
      (r) => {
        const [who, whom] = r.some(PEOPLE, 2), [thing, helper] = r.pick([["a helium nucleus", "a proton"], ["a lithium nucleus", "a proton"], ["a large metal dot", "a small one"]] as const);
        return {
          question: `An electron is shared by ${thing} on the left and ${helper} on the right. ${who} says, "Reflection isn't a symmetry here." ${whom} says, "All electric forces look the same in a mirror, so it has to be one." Who is right?`,
          right: ["Both: moving only the electron isn't a symmetry, but moving everything is", "It always depends on what you move and what stays behind."],
          wrong: [[`${who}, and so the law of electricity has a favorite side`, "The law doesn't have one. It's only this arrangement that has a left and a right side, because its two ends are different.", "law-not-setup"], [`${whom}, and so the electron's state stays even or odd here`, "That would take a symmetry for the electron alone. But the two ends stay behind, and they're different.", "law-not-setup"]],
          solution: [`${who} moves only the electron from left to right. The two ends stay where they are, and they're different, so waiting treats the two cases differently.`, `${whom} moves everything, the electron and both ends. Then ${thing} is on the right and ${helper} is on the left, and the electron does just what it did before, only mirrored.`, "So the first isn't a symmetry, and the second is.", "The electron alone doesn't keep its parity, but the whole system does."],
          sense: "A falling ball is the same story. Its own momentum changes, but the total momentum of ball and Earth doesn't.",
          because: "Build the mirrored arrangement in the next room. Everything there will behave like the mirror image of the first one. But inside the first room, left and right are still different.",
        };
      },
    ],
  }),
};

// ---------- A number that stays ----------

/** The cosine of an angle in degrees, with an exact zero at 90° and an exact half at 60°. */
const cosine = (degrees: number) => Math.round(Math.cos((degrees * Math.PI) / 180) * 1e6) / 1e6;
/** Lists of two amplitudes whose squares add up to 1, and such lists of three. */
const PAIRS = [[0.6, 0.8], [0.8, 0.6], [0.28, 0.96], [0.96, 0.28], [1, 0], [0, 1]] as const;
const THREES = [[1, 2, 2, 3], [2, 2, 1, 3], [2, 1, 2, 3], [2, 3, 6, 7], [6, 3, 2, 7], [3, 6, 2, 7], [1, 4, 8, 9], [8, 4, 1, 9], [4, 7, 4, 9], [2, 6, 9, 11], [6, 7, 6, 11], [2, 5, 14, 15], [10, 11, 2, 15]] as const;

/** Lets a list of amplitudes wait: iħ dC/dt = H C, in many small steps, with ħ = 1. Each amplitude is [part without i, part with i]. */
function waited(list: readonly (readonly [number, number])[], H: readonly (readonly number[])[], t: number, steps = 400): [number, number][] {
  let c = list.map(([a, b]) => [a, b] as [number, number]);
  const rate = (x: [number, number][]) => H.map((row) => [row.reduce((s, h, j) => s + h * x[j][1], 0), -row.reduce((s, h, j) => s + h * x[j][0], 0)] as [number, number]);
  const go = (x: [number, number][], k: [number, number][], d: number) => x.map(([a, b], i) => [a + d * k[i][0], b + d * k[i][1]] as [number, number]);
  const dt = t / steps;
  for (let i = 0; i < steps; i++) { const k1 = rate(c), k2 = rate(go(c, k1, dt / 2)), k3 = rate(go(c, k2, dt / 2)), k4 = rate(go(c, k3, dt)); c = c.map(([a, b], j) => [a + (dt / 6) * (k1[j][0] + 2 * k2[j][0] + 2 * k3[j][0] + k4[j][0]), b + (dt / 6) * (k1[j][1] + 2 * k2[j][1] + 2 * k3[j][1] + k4[j][1])]); }
  return c;
}
const size2 = ([a, b]: readonly [number, number]) => a * a + b * b;
const HOMES = [["An electron is shared by two equal protons", "proton"], ["An electron is shared by two equal metal dots", "dot"], ["A nitrogen atom in ammonia can be on two equal sides of the molecule", "side"], ["A cold atom has two equal traps side by side", "trap"]] as const;

const shareProblems = (r: Random, level: Level): Made | null => {
  const [story, home] = r.pick(HOMES), later = r.pick(["an hour", "a day", "ten minutes", "a year"]);
  if (level === 1) {
    const [a, b0] = r.pick(PAIRS), b = b0 * r.sign(), odd = r.chance(0.4), sum = a + b, diff = a - b, p = ((odd ? diff : sum) ** 2) / 2, link = r.int(2, 9) / 10;
    if (p < 0.015 || p > 0.985) return null;
    const name = odd ? "odd" : "even", line = odd ? `${num(a)} ${plus(-b)}` : `${num(a)} ${plus(b)}`;
    return {
      question: `${story}. The amplitudes are ${num(a)} for the first ${home} and ${num(b)} for the second. It's left alone for ${later}. What is the chance of finding it in the ${name} state then, in percent?`,
      right: { value: 100 * p, why: `The amplitude for ${name} is (${line}) / √2, and its square is ${num((odd ? diff : sum) ** 2)} / 2 = ${num(p)}. Because the two ${home}s are equal, it stays that way.` },
      wrong: [
        { value: 100 * (1 - p), why: `That's the chance for ${odd ? "even" : "odd"}. For ${name} you ${odd ? "subtract" : "add"} the two amplitudes.`, mistake: "lost-direction", work: [`(${num(a)} ${plus(odd ? b : -b)})² / 2 = ${num(1 - p)}`] },
        { value: 100 * (odd ? diff : sum) ** 2, why: "The factor 1/√2 is missing. In the even and odd states each amplitude has the size 0.71, not 1.", mistake: "lost-factor", work: [`(${line})² = ${num((odd ? diff : sum) ** 2)}`] },
        { value: 50, why: "Waiting doesn't mix even and odd. Each of the two arrows only turns, so each chance stays what it is now.", mistake: "settles-by-itself", work: ["everything mixes: 50 percent"] },
        { value: 100 * a * a, why: `That's the chance for the first ${home} right now. The question is about even and odd, and for those you need both amplitudes.`, mistake: "one-part-only", work: [`${num(a)}² = ${num(a * a)}`] },
      ],
      typed: { unit: "%", hint: `How much of the ${name} state is in there now? Compare the two amplitudes with 0.71 and ${odd ? "−0.71" : "0.71"}. And what could change that later?` },
      solution: [`The ${name} state is the list 0.71 and ${odd ? "−0.71" : "0.71"}. Multiply the lists entry by entry and add, and you get the amplitude (${line}) / √2.`, `Its square is (${num(odd ? diff : sum)})² / 2 = ${num(p)}, so ${num(100 * p)} percent.`, `The two ${home}s are equal, so the swap is a symmetry, and what's ${name} stays ${name}. After ${later} the chance is the same.`],
      sense: `The chance for the first ${home} does change. It swings back and forth, while the chances for even and odd don't move.`,
      proof: () => { const c = waited([[a, 0], [b, 0]], [[0, -link], [-link, 0]], 13.7), s = odd ? -1 : 1; return (100 * size2([c[0][0] + s * c[1][0], c[0][1] + s * c[1][1]])) / 2; },
    };
  }
  if (level === 2) {
    if (r.chance(0.5)) {
      const [a, b0] = r.pick([[0.6, 0.8], [0.8, 0.6], [0.28, 0.96], [0.96, 0.28], [0.71, 0.71]] as const), equal = a === b0, angle = r.pick([0, 60, 90, 120, 180]), b = b0, A = equal ? Math.SQRT1_2 : a, B = equal ? Math.SQRT1_2 : b, c = cosine(angle), p = 0.5 + A * B * c, second = r.chance(0.4), ask = second ? 1 - p : p;
      if (ask < 0.015) return null;
      const which = second ? "second" : "first", sign = second ? "−" : "+";
      return {
        question: `${story}. Its state is ${a} × even + ${b} × odd. Some time later the two arrows have turned at different rates, and the angle between them is ${angle}°. What is the chance of finding it at the ${which} ${home} at that moment, in percent? (The first ${home} is (even + odd) / √2, the second (even − odd) / √2.)`,
        right: { value: 100 * ask, why: `The arrow for the ${which} ${home} is the ${second ? "difference" : "sum"} of the two arrows, over √2. Its square is ½ (${a}² + ${b}² ${sign} 2 × ${a} × ${b} × cos ${angle}°) = ${num(ask)}.` },
        wrong: [
          { value: 50, why: angle === 90 ? "" : "You added the two chances. But even and odd both lead to the same place, and nobody can tell which one it was, so you have to add the arrows first.", mistake: "wrong-things-added", work: [`½ × ${a}² + ½ × ${b}² = 0.5`] },
          { value: 100 * (1 - ask), why: `That's the chance for the other ${home}.`, mistake: "lost-direction", work: [`½ (1 ${second ? "+" : "−"} 2 × ${a} × ${b} × cos ${angle}°) = ${num(1 - ask)}`] },
          { value: 100 * a * a, why: "That's the chance for even. It stays the same the whole time, but it doesn't tell you where the thing is.", mistake: "stopped-early", work: [`${a}² = ${num(a * a)}`] },
          { value: 100 * (second ? 0.5 - A * B : 0.5 + A * B), why: `You left out the angle of ${angle}° between the arrows. They don't point the same way anymore.`, mistake: "one-part-only", work: [`½ (${a} ${second ? "−" : "+"} ${b})² = ${num(second ? 0.5 - A * B : 0.5 + A * B)}`] },
        ].filter((w) => w.value > 0.5 && w.why),
        typed: { unit: "%", hint: "You have two arrows with an angle between them. How long is their sum, or their difference? Square that and take half to get the chance." },
        solution: [`The arrow for the ${which} ${home} is (${a} × even arrow ${sign} ${b} × odd arrow) / √2.`, `The two arrows have lengths ${a} and ${b}, with ${angle}° between them, so the square of their ${second ? "difference" : "sum"} is ${a}² + ${b}² ${sign} 2 × ${a} × ${b} × cos ${angle}°.`, `${equal ? "0.71 is short for 1/√2, so the two squares add up to exactly 1" : "The two squares add up to 1"}, and cos ${angle}° is ${num(c)}. So we get 1 ${sign} ${num(2 * A * B)} × ${c < 0 ? `(${num(c)})` : num(c)} = ${num(2 * ask)}.`, `Half of that is ${num(ask)}, so ${num(100 * ask)} percent.`],
        sense: "The chance for even stays the same the whole time. Only the place where you find it goes back and forth.",
        // Another way: write out both arrows with their two parts, and really wait with a link that turns them apart.
        proof: () => { const s2 = Math.SQRT1_2, c0 = [[(A + B) * s2, 0], [(A - B) * s2, 0]] as [number, number][], w = waited(c0, [[0, -0.5], [-0.5, 0]], (angle * Math.PI) / 180); return 100 * size2(w[second ? 1 : 0]); },
      };
    }
    const [a, b0] = r.pick(PAIRS), b = b0 * r.sign(), low = -r.pick([1, 2, 3, 4, 5, 6]), gap = r.pick([1, 2, 3, 4, 6]), high = low + gap, p = (a + b) ** 2 / 2, mean = p * low + (1 - p) * high;
    if (p < 0.02 || p > 0.98 || Math.abs(mean) < 0.2) return null;
    return {
      question: `An electron is shared by two equal metal dots. The even state has the energy ${num(low)} meV, and the odd one ${num(high)} meV. Right now the amplitudes are ${num(a)} for the first dot and ${num(b)} for the second. You make many copies like this, leave them alone for ${later}, and then measure the energy of each one. What is the average, in meV?`,
      right: { value: mean, why: `Even has the chance (${num(a)} ${plus(b)})² / 2 = ${num(p)}, and odd has ${num(1 - p)}. The average is ${num(p)} × (${num(low)}) + ${num(1 - p)} × ${high < 0 ? `(${num(high)})` : num(high)} = ${num(mean)} meV.` },
      wrong: [
        { value: low, why: "They're left alone, so none of them can give any energy away. They won't all drop to the lowest level.", mistake: "settles-by-itself", work: [`all in the even state: ${num(low)}`] },
        { value: (low + high) / 2, why: "That would be right if even and odd were equally likely, but here they aren't.", mistake: "equal-shares", work: [`(${num(low)} ${plus(high)}) / 2 = ${num((low + high) / 2)}`] },
        { value: (1 - p) * low + p * high, why: "You switched the two chances. For even you add the amplitudes, and for odd you subtract them.", mistake: "lost-direction", work: [`${num(1 - p)} × (${num(low)}) + ${num(p)} × ${high < 0 ? `(${num(high)})` : num(high)} = ${num((1 - p) * low + p * high)}`] },
        { value: a * a * low + b * b * high, why: "You used the chances for the two dots. But the energies belong to even and odd.", mistake: "wrong-things-added", work: [`${num(a * a)} × (${num(low)}) + ${num(b * b)} × ${high < 0 ? `(${num(high)})` : num(high)} = ${num(a * a * low + b * b * high)}`] },
      ],
      typed: { unit: "meV", hint: "Every single measurement gives one of the two energies. How often does each one come up?" },
      solution: [`The chance for even is (${num(a)} ${plus(b)})² / 2 = ${num(p)}. The rest, ${num(1 - p)}, is odd.`, `Even stays even and odd stays odd, so after ${later} the chances are still the same.`, `For the average we need ${num(p)} × (${num(low)}) = ${num(p * low)} and ${num(1 - p)} × ${high < 0 ? `(${num(high)})` : num(high)} = ${num((1 - p) * high)}.`, `Together that's ${num(mean)} meV.`],
      sense: `No single measurement gives ${num(mean)}. Each one gives ${num(low)} or ${num(high)}, and the average is in between.`,
      proof: () => { const E = (low + high) / 2, A = (high - low) / 2, c = waited([[a, 0], [b, 0]], [[E, -A], [-A, E]], 2.3), h = [[E, -A], [-A, E]]; let sum = 0; for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) sum += h[i][j] * (c[i][0] * c[j][0] + c[i][1] * c[j][1]); return sum; },
    };
  }
  if (r.chance(0.55)) {
    const [x, y, z, n] = r.pick(THREES), c1 = x * r.sign(), c2 = y * r.sign(), c3 = z * r.sign(), odd = r.chance(0.35), pOdd = (c1 - c3) ** 2 / 2 / (n * n), p = odd ? pOdd : 1 - pOdd, frac = (k: number) => `${num(k)}/${n}`;
    const what = r.pick(["Three equal atoms stand in a row and share an electron", "Three equal traps in a row hold one atom", "Three equal metal dots in a row share an electron"]);
    if (p < 0.02 || p > 0.98) return null;
    return {
      question: `${what}. The amplitudes are ${frac(c1)} on the left, ${frac(c2)} in the middle and ${frac(c3)} on the right. A mirror swaps left and right and leaves the middle where it is. The system is left alone for ${later}. What is the chance of finding it in an ${odd ? "odd" : "even"} state then, in percent?`,
      right: { value: 100 * p, why: odd ? `Odd means equal and opposite on the two sides, with nothing in the middle. The amplitude is (left − right) / √2, and its square is ${num(p)}.` : `The middle is even, and so is the sum of the two sides. We need ${frac(c2)} squared, plus (left + right)² / 2, and together that's ${num(p)}.` },
      wrong: [
        { value: 100 * (1 - p), why: `That's the chance for ${odd ? "even" : "odd"}.`, mistake: "lost-direction", work: [`1 − ${num(p)} = ${num(1 - p)}`] },
        odd ? { value: (100 * (c1 - c3) ** 2) / (n * n), why: "The factor 1/√2 is missing. In the odd state each side has 0.71, not 1.", mistake: "lost-factor", work: [`(${num(c1)} ${plus(-c3)})² / ${n * n} = ${num((c1 - c3) ** 2 / (n * n))}`] } : { value: (100 * (c1 + c3) ** 2) / 2 / (n * n), why: "You forgot the middle. The mirror leaves it as it is, so it's even too.", mistake: "one-part-only", work: [`(${num(c1)} ${plus(c3)})² / 2 / ${n * n} = ${num((c1 + c3) ** 2 / 2 / (n * n))}`] },
        { value: 50, why: "Nothing makes it settle at half and half. Even stays even, and odd stays odd.", mistake: "settles-by-itself", work: ["after a long time: half and half"] },
        { value: (100 * (x * x + z * z)) / (n * n), why: "That's the chance of finding it on one of the two sides. Whether it's even or odd is a different question.", mistake: "wrong-things-added", work: [`(${x * x} + ${z * z}) / ${n * n} = ${num((x * x + z * z) / (n * n))}`] },
      ],
      typed: { unit: "%", hint: "Which lists of three does the mirror leave as they are, and which one changes sign? How much of each is in this state?" },
      solution: ["The mirror swaps the first and the third number. The lists 0, 1, 0 and 0.71, 0, 0.71 stay as they are, so both are even. The list 0.71, 0, −0.71 changes sign, so it's odd.", `For odd, the amplitude is (${frac(c1)} ${c3 < 0 ? "+" : "−"} ${Math.abs(c3)}/${n}) / √2, and its square is ${num((c1 - c3) ** 2)} / ${2 * n * n} = ${num(pOdd)}.`, `Even is all the rest: 1 − ${num(pOdd)} = ${num(1 - pOdd)}.`, `The row looks the same from both ends, so these numbers don't change. After ${later} it's still ${num(100 * p)} percent.`],
      sense: "It doesn't matter how strongly the neighbors are linked. It's enough that the row looks the same from both ends.",
      proof: () => { const c = waited([[c1 / n, 0], [c2 / n, 0], [c3 / n, 0]], [[0.3, -0.6, 0], [-0.6, 0.9, -0.6], [0, -0.6, 0.3]], 9.1), side = size2([c[0][0] - c[2][0], c[0][1] - c[2][1]]) / 2; return 100 * (odd ? side : 1 - side); },
    };
  }
  const [a, b] = r.pick([[0.6, 0.8], [0.8, 0.6], [0.28, 0.96], [0.96, 0.28]] as const), beta = r.pick([0, 60, 90, 120, 180]), odd = r.chance(0.4), cos = cosine(beta), p = 0.5 + (odd ? -1 : 1) * a * b * cos;
  if (p < 0.015 || p > 0.985) return null;
  const word = odd ? "odd" : "even", sign = odd ? "−" : "+";
  return {
    question: `${story}. The arrow for the first ${home} has length ${a}, the one for the second has length ${b}, and the angle between them is ${beta}°. It's left alone for ${later}. What is the chance of finding it ${word} then, in percent?`,
    right: { value: 100 * p, why: `The ${word} arrow is the ${odd ? "difference" : "sum"} of the two, over √2. Its square is ½ (${a}² + ${b}² ${sign} 2 × ${a} × ${b} × cos ${beta}°) = ${num(p)}, and that doesn't change.` },
    wrong: [
      { value: 100 * (1 - p), why: `That's the chance for ${odd ? "even" : "odd"}.`, mistake: "lost-direction", work: [`1 − ${num(p)} = ${num(1 - p)}`] },
      ...(beta === 90 ? [{ value: (100 * (a + b) ** 2) / 2, why: "You added the two lengths. But the arrows are at right angles, so they neither help each other nor work against each other.", mistake: "wrong-things-added", work: [`(${a} + ${b})² / 2 = ${num((a + b) ** 2 / 2)}`] }] : [{ value: 50, why: "Nothing makes it settle at half and half. The chances stay what they are now.", mistake: "settles-by-itself", work: ["after a long time: half and half"] }]),
      { value: (100 * (odd ? a - b : a + b) ** 2) / 2, why: `You left out the angle between the arrows. You can ${odd ? "subtract" : "add"} them like numbers only when they lie along one line.`, mistake: "one-part-only", work: [`(${a} ${sign} ${b})² / 2 = ${num((odd ? a - b : a + b) ** 2 / 2)}`] },
      { value: 100 * a * a, why: `That's the chance for the first ${home}. The question is about even and odd.`, mistake: "stopped-early", work: [`${a}² = ${num(a * a)}`] },
    ],
    typed: { unit: "%", hint: `The amplitude for ${word} is the ${odd ? "difference" : "sum"} of the two arrows, over √2. How long is it, with this angle between them?` },
    solution: [`Even is (first + second) / √2, odd is (first − second) / √2.`, `The square of the ${odd ? "difference" : "sum"} of two arrows is ${a}² + ${b}² ${sign} 2 × ${a} × ${b} × cos ${beta}°, with cos ${beta}° = ${num(cos)}.`, `That's 1 ${sign} ${num(2 * a * b)} × ${cos < 0 ? `(${num(cos)})` : num(cos)} = ${num(2 * p)}, and half of it is ${num(p)}.`, `The two places are equal, so after ${later} the chance is still the same, ${num(100 * p)} percent.`],
    sense: "The angle really matters. With the same two chances for the two places, the state can be nearly all even or nearly all odd.",
    proof: () => { const t = (beta * Math.PI) / 180, c = waited([[a, 0], [b * Math.cos(t), b * Math.sin(t)]], [[0.2, -0.7], [-0.7, 0.2]], 7.7), s = odd ? -1 : 1; return (100 * size2([c[0][0] + s * c[1][0], c[0][1] + s * c[1][1]])) / 2; },
  };
};

const numberStays: Idea = {
  id: "number-stays", name: "Even stays even, odd stays odd",
  spot: "A state and its mirror image, the words even and odd, or a chance that's asked for after a long wait.",
  teach: [
    "Two coins are lying on a table, and you don't know what they show. Someone tells you, \"Whenever I touch them, I flip both at once.\" Now you know one thing for all time. If the coins matched, they'll go on matching, and if they didn't, they never will. You don't need to know when they were flipped, or how often.",
    "A symmetry does the same for a state. An even state looks the same after you reflect it. Now let it wait. Waiting treats both sides alike, so the state you have afterward is its own mirror image too, and even has stayed even. An odd state changes sign in the mirror, and it still does that later.",
    "Most states are neither one. Home 1 alone is half even and half odd, and then you have two parts running side by side. Their arrows turn at different rates, so the electron swings over to the other home and back. But neither arrow gets longer or shorter, so the chance for even is the same today as it will be in a year.",
    "To find that chance, add the two amplitudes for even, or subtract them for odd. Then divide by √2 and square.",
  ],
  see: {
    demo: { plot: "evenkeep" },
    guess: "Start in the even state. With equal homes nothing happens. Now set the lopsidedness to 1 and keep the link at 0.5. How far do you think the chance of still being even will fall: to nothing, to a half, or hardly at all?",
    saw: "It falls to 50 percent at the lowest points and comes back to 100 in between. The lowest chance is 4a²/(4a² + d²), which here is 1/(1 + 1). If you make the link stronger, the same lopsidedness does less harm. When a symmetry is only slightly broken, the conservation law still nearly holds.",
  },
  plan: [
    "Check that the two sides are really equal. Only then does even stay even and odd stay odd.",
    "The even part is (first + second) / √2, and the odd part is (first − second) / √2.",
    "Square it to get the chance. This chance doesn't change while you wait.",
    "If you're asked about a place, put the two arrows back together, with the angle that's between them now.",
  ],
  say: {
    ask: "An electron swings back and forth between two equal homes. How can you say that anything is conserved?",
    points: ["The place does change", "The state is a sum of an even part and an odd part", "Each part only turns, and its length stays the same", "So the chance for even stays the same all the time"],
    model: "It's true that the place isn't conserved. But I can write the state as an even part plus an odd part. As time passes, each of them only turns, and its length doesn't change. So whenever I ask whether the state is even, the chance is the same. The swinging comes only from the angle between the two arrows.",
  },
  step: "The line I promised",
  before: { lesson: "two-states", what: "two homes, and the even and odd mixtures with definite energies" },
  make: shareProblems,
};

// ---------- The arrow turns m times as far ----------

const HALVES: Record<string, string> = { "0.5": "½", "1.5": "3/2", "-0.5": "−½", "-1.5": "−3/2" };
/** An m as the lessons write it: ½, −3/2, 2. */
const half = (m: number): string => HALVES[String(m)] ?? num(m);
const signed = (m: number): string => (m > 0 ? `+${half(m)}` : half(m));
const TURNERS = [["An electron on a ring", [2, 3, 4, 5]], ["An atom in a magnetic field", [1, 2, 3]], ["An electron with its spin up", [0.5]], ["A nucleus of spin 3/2", [1.5, 0.5]], ["A right-handed photon", [1]]] as const;
/** What is left of a mixture of two states when the axes are turned: both arrows are really turned, step by step, and compared with the old ones. */
const sameAgain = (m1: number, m2: number, share: number, degrees: number, steps = 360) => {
  let [a, b, c, d] = [1, 0, 1, 0];
  const small = (degrees * Math.PI) / 180 / steps, turn = (x: number, y: number, t: number): [number, number] => [x * Math.cos(t) - y * Math.sin(t), x * Math.sin(t) + y * Math.cos(t)];
  for (let i = 0; i < steps; i++) { [a, b] = turn(a, b, m1 * small); [c, d] = turn(c, d, m2 * small); }
  return (share * a + (1 - share) * c) ** 2 + (share * b + (1 - share) * d) ** 2;
};

const turnProblems = (r: Random, level: Level): Made | null => {
  if (level === 1) {
    const [who, ms] = r.pick(TURNERS), m: number = r.pick(ms), axes = r.pick([10, 15, 20, 24, 30, 36, 40, 45, 50, 60, 72, 80, 90, 120]), arrow = m * axes;
    if (r.chance(0.5)) return {
      question: `${who} is in a state with m = ${half(m)}. You turn your axes by ${axes}° about the axis that m refers to. By how many degrees does the arrow of its amplitude turn?`,
      right: { value: arrow, why: `The arrow turns m times as far as the axes: ${half(m)} × ${axes}° = ${num(arrow)}°.` },
      wrong: [
        { value: axes, why: `${axes}° is the angle of your axes. The arrow has its own angle, which is m times that.`, mistake: "one-angle-for-another", work: ["the arrow turns with the axes"] },
        { value: axes / m, why: "You divided by m. A larger m makes the arrow turn farther, not less far.", mistake: "upside-down", work: [`${axes} / ${num(m)} = ${num(axes / m)}`] },
        { value: 360 * m, why: "That's how far it turns when the axes go all the way around.", mistake: "one-part-only", work: [`${half(m)} × 360° = ${num(360 * m)}°`] },
        { value: axes / 2, why: "Half as far is right only for spin one half with m = ½.", mistake: "one-angle-for-another", work: [`${axes}° / 2 = ${num(axes / 2)}°`] },
      ],
      typed: { unit: "°", hint: "The factor is e^(imφ). Which angle is in it?" },
      solution: ["When you turn the axes by φ, the factor is e^(imφ), an arrow of length 1 at the angle m φ.", `Here that's ${half(m)} × ${axes}° = ${num(arrow)}°.`],
      sense: `If you turn the axes once around, the arrow makes ${half(m)} ${m <= 1 ? "turn" : "turns"}.${m === 0.5 || m === 1.5 ? " It ends up reversed, as it should for half of an odd number." : " It's back where it was."}`,
      proof: () => { let x = 1, y = 0, sum = 0; const t = (m * axes * Math.PI) / 180 / 500; for (let i = 0; i < 500; i++) { const [p, q] = [x * Math.cos(t) - y * Math.sin(t), x * Math.sin(t) + y * Math.cos(t)]; sum += Math.atan2(x * q - y * p, x * p + y * q); [x, y] = [p, q]; } return (sum * 180) / Math.PI; },
    };
    const right = m, given = r.pick([10, 20, 30, 40, 50, 60, 80]), seen = m * given;
    return {
      question: `${who} is in a state of definite angular momentum about an axis. When you turn your axes by ${given}° about it, the arrow of the amplitude turns by ${num(seen)}° in the same direction. How much angular momentum does it have about this axis, in units of ħ?`,
      right: { value: right, why: right === 1 ? "The arrow turns exactly as far as the axes, so m is 1, and the angular momentum is one ħ." : `The arrow turns ${num(seen)} / ${given} = ${num(right)} times as far as the axes. That number is m, and the angular momentum is mħ.` },
      wrong: [
        { value: given / seen, why: "The fraction is upside down. m tells you how many times as far the arrow turns as the axes do.", mistake: "upside-down", work: [`${given} / ${num(seen)} = ${num(given / seen)}`] },
        { value: seen, why: "That's the angle of the arrow. You still have to compare it with the angle of the axes.", mistake: "stopped-early", work: [`the arrow turns by ${num(seen)}°`] },
        { value: seen / 360, why: "You compared it with a full turn. What counts is how far you turned the axes.", mistake: "one-angle-for-another", work: [`${num(seen)} / 360 = ${num(seen / 360)}`] },
      ],
      typed: { unit: "ħ", hint: "How many times as far as your axes does the arrow turn?" },
      solution: ["For a state of definite angular momentum, the factor is e^(imφ).", `So m = angle of the arrow / angle of the axes = ${num(seen)} / ${given} = ${num(right)}.`, `The angular momentum about this axis is ${num(right)} ħ.`],
      sense: Number.isInteger(m) ? "It's a whole number, as it has to be for light, and for a wave that fits on a ring." : "It's half of an odd number. A spin is allowed to have that, but a wave on a ring isn't.",
      proof: () => solve((k) => Math.sin(((k * given - seen) * Math.PI) / 180), m - 0.4, m + 0.45),
    };
  }
  if (level === 2) {
    const kind = r.int(0, 2);
    if (kind === 0) {
      const [who, waves] = r.pick([["An electron", [0.4, 0.5, 0.8, 1, 1.2, 2]], ["A neutron", [0.1, 0.15, 0.2, 0.3, 0.4]], ["A helium atom", [0.05, 0.08, 0.1]]] as const), wave: number = r.pick(waves), a = round(wave * r.pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.6, 0.75, 1.5]), 4), turn = (360 * a) / wave;
      return {
        question: `${who} has a definite momentum, with a wavelength of ${wave} nm. You shift your axes by ${num(a)} nm in the direction it's moving. By how many degrees does the arrow of its amplitude turn?`,
        right: { value: turn, why: `The arrow turns once around in each wavelength. ${num(a)} nm is ${num(a / wave)} of a wavelength, so it turns ${num(a / wave)} × 360° = ${num(turn)}°.` },
        wrong: [
          { value: (360 * wave) / a, why: "The fraction is upside down. A larger shift turns the arrow farther.", mistake: "upside-down", work: [`${wave} / ${num(a)} × 360° = ${num((360 * wave) / a)}°`] },
          { value: (2 * Math.PI * a) / wave, why: "That's the angle in radians. In degrees, a full turn is 360.", mistake: "lost-factor", work: [`2π × ${num(a)} / ${wave} = ${num((2 * Math.PI * a) / wave)}`] },
          { value: (180 * a) / wave, why: "You gave a wavelength only half a turn. The arrow goes all the way around in each one.", mistake: "lost-factor", work: [`${num(a / wave)} × 180° = ${num((180 * a) / wave)}°`] },
          { value: 360 * a, why: "You left out the wavelength. The arrow turns once around in each wavelength, not in each nm.", mistake: "one-part-only", work: [`${num(a)} × 360° = ${num(360 * a)}°`] },
        ],
        typed: { unit: "°", hint: "How far does the arrow turn in one whole wavelength? What fraction of a wavelength is the shift?" },
        solution: ["When you shift by a, a state of definite momentum gets the factor e^(ika).", `The arrow makes one full turn per wavelength, so k is 360° for every ${wave} nm.`, `The shift is ${num(a)} / ${wave} = ${num(a / wave)} of a wavelength, so the arrow turns by ${num(a / wave)} × 360° = ${num(turn)}°.`],
        sense: "All the arrows of the state turn by this same angle, so it's one of the special states. As long as all places are alike, its momentum is conserved.",
        proof: () => { const steps = 1000, k = (2 * Math.PI) / wave; let sum = 0; for (let i = 0; i < steps; i++) sum += (k * a) / steps; return (sum * 180) / Math.PI; },
      };
    }
    if (kind === 1) {
      const m = r.int(1, 6), radius = r.pick([0.1, 0.14, 0.2, 0.25, 0.3, 0.5, 1, 2]), v = (116 * m) / radius;
      return {
        question: `An electron goes around a ring with a radius of ${radius} nm in the state m = ${m}. How fast does it move, in km/s? (For an electron, ħ divided by its mass is 116 nm × km/s.)`,
        right: { value: v, why: `Momentum times radius is mħ, here ${m === 1 ? "" : m}ħ. So the speed is ${m} × 116 / ${radius} = ${num(v)} km/s.` },
        wrong: [
          { value: 116 * m * radius, why: "You multiplied by the radius. But for the same angular momentum, a larger ring means a lower speed.", mistake: "upside-down", work: [`${m} × 116 × ${radius} = ${num(116 * m * radius)}`] },
          { value: v / (2 * Math.PI), why: "You divided by the distance around the ring. Angular momentum is momentum times the radius, and the 2π is already in ħ.", mistake: "lost-factor", work: [`${m} × 116 / (2π × ${radius}) = ${num(v / (2 * Math.PI))}`] },
          ...(m > 1 ? [{ value: 116 / radius, why: `That's the speed for m = 1. Here the arrow turns ${m} times on the way around, so the wavelength is ${m} times shorter.`, mistake: "one-part-only", work: [`116 / ${radius} = ${num(116 / radius)}`] }] : [{ value: v * 2 * Math.PI, why: "You used h instead of ħ, and that's 2π times as much.", mistake: "lost-factor", work: [`2π × 116 / ${radius} = ${num(v * 2 * Math.PI)}`] }]),
        ],
        typed: { unit: "km/s", hint: "How much angular momentum does it have? That's also mass × speed × radius." },
        solution: [`The state has the angular momentum ${m === 1 ? "" : m}ħ.`, "For something on a ring that's momentum times radius, or mass × speed × radius.", `So the speed is ${m} × (ħ / mass) / radius = ${m} × 116 / ${radius} = ${num(v)} km/s.`],
        sense: "For comparison, light travels at 300,000 km/s, and an electron in a hydrogen atom moves at about 2,200 km/s.",
        // Another way: from the wavelength on the ring, h divided by it, and then divided by the mass.
        proof: () => { const wave = (2 * Math.PI * radius) / m; return (2 * Math.PI * 116) / wave; },
      };
    }
    const E = r.pick([0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 10]), t = r.pick([0.2, 0.5, 1, 1.5, 2, 3, 5]), turns = (E * t) / 4.136;
    if (turns < 0.05) return null;
    return {
      question: `A state has the energy ${E} eV. If only time passes, its arrow gets the factor e^(−iEt/ħ). How many turns does it make in ${t} fs? (h is 4.136 eV × fs, and ħ is h/2π.)`,
      right: { value: turns, why: `One full turn is 2π, and E t/ħ = 2π means E t = h. So it makes E t/h = ${num(E * t)} / 4.136 = ${num(turns)} turns.` },
      wrong: [
        { value: turns * 2 * Math.PI, why: "That's the angle in radians. It takes 2π of them to make a full turn.", mistake: "lost-factor", work: [`ħ = 4.136 / 6.28 = 0.658`, `${num(E * t)} / 0.658 = ${num(turns * 2 * Math.PI)}`] },
        { value: 4.136 / (E * t), why: "The fraction is upside down. More energy means more turns, and so does more time.", mistake: "upside-down", work: [`4.136 / ${num(E * t)} = ${num(4.136 / (E * t))}`] },
        { value: E / 4.136, why: "That's how many turns it makes in 1 fs.", mistake: "one-part-only", work: [`${E} / 4.136 = ${num(E / 4.136)}`] },
      ],
      typed: { unit: "turns", hint: "How large is the angle E t/ħ? How many radians are there in one turn?" },
      solution: ["The angle of the arrow is E t/ħ, in radians.", "One turn is 2π radians, so the number of turns is E t/(2πħ), and 2πħ is h.", `That gives ${E} × ${t} / 4.136 = ${num(turns)} turns.`],
      sense: "Waiting is one more thing you can do to a state, just like turning and shifting. The number that goes with it is the energy.",
      proof: () => { let angle = 0; const w = E / (4.136 / (2 * Math.PI)); for (let i = 0; i < 1000; i++) angle += (w * t) / 1000; return angle / (2 * Math.PI); },
    };
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const [m1, m2] = r.pick([[2, -1], [2, 1], [3, 1], [1, -1], [3, 0], [2, -2], [4, 1], [0.5, -0.5], [1.5, -0.5], [1.5, -1.5], [5, 2], [3, -2]] as const), gap = m1 - m2, first = 360 / gap, who = Number.isInteger(m1) ? "An electron on a ring" : m1 === 0.5 ? "An electron with spin one half" : "A nucleus of spin 3/2";
    return {
      question: `${who} is in a mixture of two states, m = ${half(m1)} and m = ${half(m2)}. You slowly turn your axes about this axis. After how many degrees does the state first look exactly the same again, apart from a common turn of its arrows?`,
      right: { value: first, why: `One arrow turns by ${half(m1)} φ and the other by ${half(m2)} φ. The angle between them grows by ${num(gap)} φ, and that's a full turn at 360 / ${num(gap)} = ${num(first)}°.` },
      wrong: [
        { value: 360, why: "At 360° it certainly looks the same again, but that's not the first time. The two arrows get back in step earlier.", mistake: "one-angle-for-another", work: ["once around: 360°"] },
        { value: 360 / m1, why: "You watched only the first arrow. What you can see is the angle between the two.", mistake: "one-part-only", work: [`360 / ${num(m1)} = ${num(360 / m1)}`] },
        ...(m1 + m2 !== 0 && m1 + m2 !== gap ? [{ value: 360 / Math.abs(m1 + m2), why: `You used the sum of the two numbers. How far apart the arrows get depends on their difference, ${half(m1)} − ${m2 < 0 ? `(${half(m2)})` : half(m2)} = ${num(gap)}.`, mistake: "lost-direction", work: [`360 / ${num(Math.abs(m1 + m2))} = ${num(360 / Math.abs(m1 + m2))}`] }] : []),
        { value: 180 / gap, why: "At that point the two arrows have moved half a turn apart. That's a different state, as different as it can be.", mistake: "lost-factor", work: [`180 / ${num(gap)} = ${num(180 / gap)}`] },
      ],
      typed: { unit: "°", hint: "The two arrows turn at different rates. When is the angle between them back to what it was?" },
      solution: [`If you turn the axes by φ, the first arrow turns by ${half(m1)} φ and the second by ${half(m2)} φ.`, "You can't see both arrows turning together. What you can see is the angle between them.", `That angle grows by (${half(m1)} − ${m2 < 0 ? `(${half(m2)})` : half(m2)}) φ = ${num(gap)} φ.`, `It's back where it was when ${num(gap)} φ = 360°, so φ = ${num(first)}°.`],
      sense: gap > 1 ? gap === 2 ? "So you see the same picture twice on the way around the axis, like the letter S, which looks the same upside down." : `So the picture repeats ${num(gap)} times on the way around the axis, like a flower with ${num(gap)} petals.` : "Here it takes a whole turn. For half of an odd number the common factor is then −1, and you can't see that.",
      proof: () => { for (let d = 1; d <= 720; d += 0.25) if (sameAgain(m1, m2, 0.5, d, 1) > 0.999999) return d; return 0; },
    };
  }
  if (kind === 1) {
    const [m1, m2] = r.pick([[1, -1], [2, -1], [2, 0], [3, 1], [1, 0], [0.5, -0.5], [2, 1], [3, 0], [1.5, 0.5], [2, -2]] as const), gap = m1 - m2, phi = r.pick([15, 20, 30, 40, 45, 50, 60, 75]), p = Math.cos((gap * phi * Math.PI) / 360) ** 2;
    if (p < 0.02 || p > 0.97) return null;
    const who = Number.isInteger(m1) ? (m1 === 1 && m2 === -1 ? "A photon is polarized straight along x, which means that it" : "An electron on a ring") : m1 === 0.5 ? "An electron with its spin lying to the side" : "A nucleus of spin 3/2";
    return {
      question: `${who} is an equal mixture of m = ${half(m1)} and m = ${half(m2)}. You turn the whole measuring device by ${phi}° about this axis and test for the same state as before, as seen from the turned device. What is the chance of getting a yes, in percent?`,
      right: { value: 100 * p, why: `The two arrows of ½ are now ${num(gap)} × ${phi}° = ${num(gap * phi)}° apart. Their sum has the length cos ${num((gap * phi) / 2)}°, and its square is ${num(p)}.` },
      wrong: [
        { value: 100 * Math.sqrt(p), why: "That's the length of the sum, which is the amplitude. To get the chance you have to square it.", mistake: "stopped-early", work: [`cos ${num((gap * phi) / 2)}° = ${num(Math.sqrt(p))}`] },
        ...(gap !== 1 ? [{ value: 100 * Math.cos((phi * Math.PI) / 360) ** 2, why: `You turned the arrows ${phi}° apart, as far as the device. But they move apart ${num(gap)} times as fast.`, mistake: "one-angle-for-another", work: [`cos² ${num(phi / 2)}° = ${num(Math.cos((phi * Math.PI) / 360) ** 2)}`] }] : []),
        { value: 100 * Math.cos((gap * phi * Math.PI) / 180) ** 2, why: `${num(gap * phi)}° is the angle between the two arrows. Their sum lies in the middle, half that far from each one.`, mistake: "lost-factor", work: [`cos² ${num(gap * phi)}° = ${num(Math.cos((gap * phi * Math.PI) / 180) ** 2)}`] },
        { value: 50, why: "You squared each arrow and then added. But nobody can tell which of the two it was, so you have to add the arrows first.", mistake: "wrong-things-added", work: ["½² + ½² = 0.5"] },
      ].filter((w) => w.value > 0.3),
      typed: { unit: "%", hint: "There are two arrows, each ½ long, and each turns m times as far as the device. How long is their sum?" },
      solution: ["The amplitude is a sum of two arrows. Each is 1/√2 × 1/√2 = ½ long, with one factor for being in this part and one for being tested for it.", `Turning by ${phi}° turns the first one by ${num(m1 * phi)}° and the second one by ${num(m2 * phi)}°, so they're ${num(gap * phi)}° apart.`, `Two equal arrows of ½ with this angle between them add up to an arrow of length cos ${num((gap * phi) / 2)}° = ${num(Math.sqrt(p))}.`, `The square is ${num(p)}, so ${num(100 * p)} percent.`],
      sense: m1 === 1 && m2 === -1 ? "For light, this is the old rule for two polarizing filters, cos² φ." : `After a turn of ${num(360 / gap)}° it's 100 percent again.`,
      proof: () => 100 * sameAgain(m1, m2, 0.5, phi),
    };
  }
  const [crystal, b] = r.pick([["In a row", 0.3], ["In a crystal of iron", 0.29], ["In a crystal of copper", 0.26], ["In a row", 0.4], ["In a row", 0.5], ["In a crystal of lead", 0.35], ["In a row", 0.25]] as const), full = (2 * Math.PI) / b, n = r.int(1, 2), rest = round(full * r.pick([0.1, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4]), 2), k = round(rest + n * full, 2), small = k - n * full;
  return {
    question: `${crystal} the atoms are ${b} nm apart. A neutron flying along them has the wave number k = ${num(k)} per nm. Only the factor e^(ikb) for a shift by one atom is conserved. What is the smallest k above zero that gives the same factor, per nm?`,
    right: { value: small, why: `If you add 2π/b = 6.283 / ${b} = ${num(full, 4)} to k, the arrow makes one more full turn from atom to atom, and the factor is the same. ${num(k)} − ${n === 1 ? "" : `${n} × `}${num(full, 4)} = ${num(small)}.` },
    wrong: [
      { value: Math.abs(k - n * (Math.PI / b)), why: "You took off π/b. That's only half a turn from one atom to the next, and half a turn changes the sign of the factor.", mistake: "lost-factor", work: [`3.142 / ${b} = ${num(Math.PI / b)}`, `${num(k)} − ${n === 1 ? "" : `${n} × `}${num(Math.PI / b)} = ${num(k - (n * Math.PI) / b)}`] },
      { value: k, why: "k itself isn't conserved here. The crystal can take up whole steps of 2π/b.", mistake: "law-not-setup", work: [`k stays: ${num(k)}`] },
      { value: full, why: "That's the step itself, 2π/b. Take it off as often as you can and see what's left.", mistake: "stopped-early", work: [`6.283 / ${b} = ${num(full, 4)}`] },
      ...(n === 2 ? [{ value: k - full, why: "You took off one step, but there's room for one more.", mistake: "one-part-only", work: [`${num(k)} − ${num(full, 4)} = ${num(k - full)}`] }] : []),
    ],
    typed: { unit: "per nm", hint: "By how much can you change k so that the arrow makes exactly one more full turn from one atom to the next?" },
    solution: ["From one atom to the next, the arrow turns by k b.", `If k grows by 2π/b, that angle grows by a full turn, and the factor is the same. Here 2π/b = 6.283 / ${b} = ${num(full, 4)} per nm.`, `Take that off as often as you can: ${num(k)} − ${n === 1 ? "" : `${n} × `}${num(full, 4)} = ${num(small)} per nm.`],
    sense: "The missing momentum isn't lost. The crystal as a whole takes it up, in steps of h/b.",
    proof: () => { const target = [Math.cos(k * b), Math.sin(k * b)]; let best = 0, off = 9; for (let q = 0.001; q < k; q += 0.001) { const d = Math.hypot(Math.cos(q * b) - target[0], Math.sin(q * b) - target[1]); if (d < off - 1e-6) { off = d; best = q; } if (off < 0.0002) break; } return best; },
  };
};

const turningArrow: Idea = {
  id: "turning-arrow", name: "What turns when you turn",
  spot: "A state with a number m, a wavelength or an energy, and you turn, shift or wait. You're asked for an angle, for m, or for when things look the same again.",
  teach: [
    "Turn the pedals of a bicycle once around, and the rear wheel goes around once, twice or three times, depending on the gear. A state with the number m is like that. When you turn your axes once around, its hidden arrow goes around m times. So m is the gear.",
    "Say m = 2 and you turn by 30°. Then the arrow turns by 60°, and after another 30° it's at 120°. The angles add, so the factors have to multiply, and e^(imφ) is what does that.",
    "Shifts and waits work the same way. If you shift by a, the arrow turns by k a. If you wait for a time t, it turns by E t/ħ, clockwise. So there are three numbers, m, k and E, one for each thing you can do. They give you the angular momentum mħ, the momentum ħk, and the energy.",
    "One arrow alone shows you nothing, because you can't see all the arrows turning together. But if you mix two states with different m, you can see the angle between their arrows, and it grows with the difference of the two numbers.",
  ],
  see: {
    demo: { plot: "malus" },
    guess: "A photon polarized along x is half m = +1 and half m = −1. If you turn the second filter by 45°, the two arrows end up 90° apart. How much light gets through? And at which angle will the picture repeat: at 90°, 180° or 360°?",
    saw: "At 45° half of the light gets through, at 90° none, and at 180° all of it again. The curve repeats after 180° because the two numbers differ by 2, and 360 / 2 = 180. So a polarizing filter lets you read off the difference between the two values of m.",
  },
  plan: [
    "Decide what's being done: a turn, a shift or a wait. The number that goes with it is m, k or E/ħ.",
    "The angle of the arrow is that number × how far you turn, shift or wait.",
    "With only one state, all the arrows turn together, and you can't see anything.",
    "With two states, the angle between their arrows goes with the difference of their numbers.",
  ],
  say: {
    ask: "Why is the angular momentum of an electron on a ring always a whole number of ħ?",
    points: ["Its wave has an arrow at every place on the ring", "On the way around, the arrow turns m times", "After one trip you're back at the same place, and there's only one arrow there", "So the arrow must have made whole turns"],
    model: "Its wave has one arrow at each place on the ring, and the arrow turns steadily as I go around. When I get back to the start, I have to find the same arrow I started with. So on the way it made a whole number of turns, maybe one, two or three, but not two and a half. That number is m, and the angular momentum is m times ħ.",
  },
  step: "What can the factor be?",
  before: { lesson: "spin-half", what: "how the amplitudes change when you turn your axes, and why a full turn gives −1" },
  make: turnProblems,
};

// ---------- Which symmetry keeps what ----------

const LAWS = [
  ["the same here and there", "Momentum", "shift", "a hill or a wall makes one place different from another, and there momentum changes"],
  ["the same in every direction", "Angular momentum", "turn", "a wind or a slope favors one direction, and there a thing's angular momentum can change"],
  ["the same today and tomorrow", "Energy", "wait", "a setup that someone changes while it's running can gain or lose energy"],
  ["the same in the mirror", "Parity", "reflection", "the weak force can tell left from right, and there an even state can become odd"],
] as const;
const LAW_MISS: Record<string, string> = {
  "Momentum": "That goes with place: the laws are the same here and there.",
  "Angular momentum": "That goes with turning: the laws are the same in every direction.",
  "Energy": "That goes with time: the laws are the same today and tomorrow.",
  "Parity": "That goes with reflection: the laws are the same in the mirror.",
};
/** Things that move among others that stay put: what stays the same, and what does not. */
const SCENES = [
  { scene: "A satellite is in a long, thin orbit around the Earth. Treat the Earth as fixed", keeps: ["its angular momentum about the center of the Earth", "its energy"], loses: "its momentum", why: "Places aren't all alike, because the Earth is in one of them, so a shift isn't a symmetry. But a turn about the Earth is one, and so is waiting.", check: "At its nearest point it's fast, and at its farthest point it's slow and moving the opposite way." },
  { scene: "An electron flies between two large, horizontal charged plates, one above the other", keeps: ["its momentum along the plates", "its energy"], loses: "its vertical momentum", why: "Along the plates every place is like every other. Up and down they aren't alike, because one plate pulls and the other pushes.", check: "Its path bends toward one plate, while its motion along the plates stays steady." },
  { scene: "A proton flies past a very long, straight charged wire", keeps: ["its momentum along the wire", "its angular momentum about the wire"], loses: "its momentum toward the wire", why: "Shifting along the wire changes nothing, and neither does turning about it. But shifting toward the wire does.", check: "If you look along the wire, you see the proton's path bend. But its motion along the wire stays steady." },
  { scene: "A small smooth ball slides around in a round bowl on a table", keeps: ["its angular momentum about the vertical line through the middle", "its energy"], loses: "its momentum", why: "The bowl looks the same from every side, so a turn about its middle line is a symmetry. A shift isn't, because the wall gets steeper farther out.", check: "Its path keeps bending and coming back, so its momentum has to be changing." },
] as const;

const whichLaw: Idea = {
  id: "which-law", name: "Which symmetry conserves what", concept: true,
  spot: "Something is conserved or isn't, and you're asked for the symmetry behind it. Or you're given a situation and asked what stays the same.",
  teach: [
    "You're walking through a dark hall with a cup of tea that's full to the rim. As long as the floor is the same everywhere, nothing spills. If there's a step, you'll know. So by watching the tea, you find out whether places are alike. Conservation laws are like cups of tea, one for each kind of change.",
    "If things are the same here and there, momentum is conserved. If they're the same in every direction, angular momentum is. If they're the same at all times, energy is, and if they're the same in the mirror, parity is. Each symmetry has its own conserved quantity.",
    "Often there's only half a symmetry, and then only half of the law is left. For a thrown ball, every place off to the side is as good as this one, but higher and lower aren't alike. So its sideways momentum stays the same, and its vertical momentum changes.",
    "When something isn't conserved, look for what you left out. A falling ball gains downward momentum, and the Earth gains just as much upward. If you count both, nothing is left outside to make one place special, and the total stays the same.",
  ],
  see: {
    demo: { module: "orbit", params: { speed: 34, distance: 1 }, sliders: ["speed", "distance"] },
    guess: "The planet starts at 34 km/s, too fast for a circle, and the Sun stays put. The planet's speed will change along the way, so its momentum isn't conserved. Which two things are? Watch the speed close to the Sun and far from it.",
    saw: "It starts at a distance of 1 with 34 km/s, and at the far end, at 1.87, it's down to 18.2 km/s. Distance times speed is 34 both times. That's its angular momentum, and it's conserved because the Sun pulls equally hard from every side. The energy is conserved too, because the pull is the same today and tomorrow.",
  },
  plan: [
    "Say which things move and what stays put around them.",
    "Try each change in your mind: shift, turn, wait, reflect. Does what stays put still look the same?",
    "For every change that makes no difference, name the quantity that goes with it.",
    "If something isn't conserved, ask what took it. Include that thing and try again.",
  ],
  say: {
    ask: "A ball rolls down a hill and speeds up, so its momentum isn't conserved. Is the law wrong?",
    points: ["The law depends on a symmetry", "For the ball alone, higher and lower aren't alike", "So a shift isn't a symmetry, and the momentum may change", "For the ball and the Earth together it is one, and the total momentum stays the same"],
    model: "The law isn't wrong. It says that momentum is conserved if every place is like every other. For the ball alone that isn't true, because on a hill one place is lower than the next. But if I shift the ball and the Earth together, nothing changes. And their total momentum is conserved. The Earth gets an equal push the other way, but it's so heavy that nobody notices.",
  },
  step: "Four laws from one line",
  before: { lesson: "symmetry", what: "the first look at symmetries and the laws that go with them" },
  make: fromCases({
    1: [
      (r) => {
        const [i, j, k] = r.some([0, 1, 2, 3], 3), [same, kept, act, proof] = LAWS[i], place = r.pick(["in a laboratory on the Moon", "deep inside a star", "in a galaxy far away", "inside a particle that nobody has studied yet"]);
        return {
          question: `The laws are ${same}. What is conserved because of that, even ${place}?`,
          right: [kept, `It goes with a ${act}. If a ${act} only multiplies a state by a number, the state keeps that number.`],
          wrong: [[LAWS[j][1], LAW_MISS[LAWS[j][1]], "wrong-partner"], [LAWS[k][1], LAW_MISS[LAWS[k][1]], "wrong-partner"]],
          solution: [`"${capital(same)}" means that a ${act} makes no difference, no matter when you do it.`, `So the number that goes with a ${act} stays as it is.`, `For a ${act} that number is ${kept === "Parity" ? "+1 or −1, the parity" : `the ${kept.toLowerCase()}`}.`],
          sense: "The proof is the same short argument in all four cases, and it never asks what the thing is made of.",
          because: `You can test it by breaking the symmetry: ${proof}.`,
        };
      },
      (r) => {
        const thing = r.pick(["A stone falls from a tower", "An apple drops from a tree", "A hailstone falls from a cloud", "A drop of water falls from a faucet"]), side = r.pick(["sideways", "along the ground", "to the east"]);
        return {
          question: `${thing}. Ignore the air. Its downward momentum grows, but its momentum ${side} stays the same. Why the difference?`,
          right: [`A shift ${side} changes nothing for it, but a shift up or down does`, "At a different height it has a different potential energy. Off to the side, every place is like this one."],
          wrong: [["Momentum is always conserved, so the downward momentum only seems to grow", "It really grows. The thing was at rest, and now it's moving. For this thing alone, up and down aren't alike, because the Earth stays put below it.", "law-not-setup"], ["It falls the same way today and tomorrow, and that conserves only part of its momentum", "Today and tomorrow go with energy. For momentum, ask about places.", "wrong-partner"]],
          solution: ["Momentum goes with shifts, and each direction has its own part.", `Shift the whole fall 10 meters ${side}, and it goes exactly the same way. So the momentum ${side} stays the same.`, "Shift it 10 meters up, and the thing has farther to fall and ends up faster. So the vertical momentum doesn't have to stay the same, and it doesn't."],
          sense: "If you shift the Earth along with it, up and down is a symmetry too. The Earth gains the same amount of momentum upward.",
          because: "A force changes momentum only along its own direction. Gravity points straight down, so it can't do anything to the other part.",
        };
      },
      (r) => {
        const s = r.pick(SCENES);
        return {
          question: `${s.scene}. Ignore friction. Which of these is not conserved?`,
          right: [capital(s.loses), s.why],
          wrong: [[capital(s.keeps[0]), "There is a symmetry for this one. Try the shift or the turn that goes with it, and nothing around it looks different.", "wrong-partner"], [capital(s.keeps[1]), s.keeps[1] === "its energy" ? "Nothing around it changes as time goes on, so the energy is conserved." : "Turn everything about the wire, and nothing looks different. So this one is conserved.", "wrong-partner"]],
          solution: ["Look at what stays put, and try the changes one by one.", s.why, `So ${s.keeps[0]} and ${s.keeps[1]} are conserved, and ${s.loses} isn't.`],
          sense: "You get exactly as much conservation as you have symmetry.",
          because: s.check,
        };
      },
    ],
    2: [
      (r) => {
        const [what, why, proof] = r.pick([
          ["A child on a swing bends and straightens their knees in rhythm, and the swing goes higher and higher", "The swing is a little different from moment to moment, because the child's weight is sometimes higher and sometimes lower. So it matters when you start.", "The energy comes from the child's legs. Count the food in the muscles as well, and the total stays the same."],
          ["A magnet is made stronger while an electron goes around in it, and the electron speeds up", "The electron's surroundings aren't the same now as they are later, so it matters when you start.", "The energy comes from the magnet's power supply. Count that too, and the total stays the same."],
          ["The walls of a box move closer together, and the atoms inside get faster and faster", "The box is smaller now than it was before, so for the atoms, now and later aren't alike.", "The energy comes from whoever pushes the walls. Count that too, and the total stays the same."],
        ] as const);
        return {
          question: `${what}. Which symmetry is missing?`,
          right: ["Waiting: it makes a difference when you begin", why],
          wrong: [["Shifting: it makes a difference where it is", "Put the whole thing somewhere else, and it does exactly the same. What isn't alike is earlier and later.", "wrong-partner"], ["None. The laws are the same at all times, so its energy must stay the same", "The laws are. But something outside is being changed while it runs, and that's what counts here.", "law-not-setup"]],
          solution: ["What isn't conserved here is the energy.", "Energy goes with time, and it's conserved if now and later are alike.", why, "So waiting isn't a symmetry for this thing alone, and its energy may change."],
          sense: "Whenever something gains energy, look for a setup that changes in time, and for whatever is changing it.",
          because: proof,
        };
      },
      (r) => {
        const [thing, line, side] = r.pick([["An atom sits in a magnetic field that points straight up", "about the vertical axis", "about a horizontal axis"], ["A small spinning top is leaning over on a smooth table", "about the vertical axis", "about a horizontal axis"], ["A spinning wheel hangs on a cord from the ceiling, leaning over", "about the vertical axis", "about a horizontal axis"]] as const);
        return {
          question: `${thing}. What happens to its angular momentum?`,
          right: [`The part ${line} is conserved, the part ${side} isn't`, "A turn about the first axis leaves everything around it as it is. A turn about the other one doesn't."],
          wrong: [["All of it is conserved, because the laws have no favorite direction", "The laws don't have one, but what surrounds the thing does. Only turns that leave the surroundings as they are count.", "law-not-setup"], ["None of it is conserved, because something acts on it", "Something does act on it. But it treats all sides of the vertical axis alike, so it can't change the part about that axis.", "one-part-only"]],
          solution: ["Angular momentum has a part for each axis, and each part goes with turns about that axis.", `Turn the thing ${line}, and its surroundings look just the same. So this part is conserved.`, `Turn it ${side}, and everything around it now comes in at an angle. So this part may change.`, "And it does change, because the thing swings around the vertical axis."],
          sense: "Half a symmetry gives you half a law.",
          because: "The twist that acts on it is always about a horizontal axis, so it can change only the sideways part, never the part along the vertical.",
        };
      },
      (r) => {
        const [who, whom] = r.some(PEOPLE, 2), force = r.pick(["the force that holds nuclei together", "a force that nobody has found yet", "the push of billions of atoms in a cat"]);
        return {
          question: `${who} says, "To know whether momentum is conserved, I first have to know exactly how ${force} works." What should ${whom} answer?`,
          right: ["You only need to know that it acts the same way everywhere", "The proof uses the fact that Q and U can trade places, and nothing else about the force."],
          wrong: [["That's right, because every force has its own conservation law", "It's the other way around. The law comes from the symmetry, and it's the same for every force that has it.", "force-first"], ["Momentum is always conserved, no matter what a force is like", "Not quite. If a force were different in different places all by itself, it would break the law. You do need the symmetry.", "law-not-setup"]],
          solution: ["Go through the proof. Start with a state that a shift only multiplies by a number.", "Now wait. Shifting and waiting can trade places, and that's the only thing we need.", "So a shift multiplies the later state by the same number.", "Nowhere did it matter how strong the force is or what it looks like."],
          sense: "That's why physicists use these laws first when they find a new particle. The details come later.",
          because: "History shows it too. Conservation of momentum was known two centuries before the forces in the nucleus, and it turned out to hold there as well.",
        };
      },
    ],
    3: [
      (r) => {
        const b = r.pick([0.25, 0.3, 0.4, 0.5]), probe = r.pick(["X-rays", "neutrons", "electrons"]);
        return {
          question: `A crystal looks the same only after a shift by one atom, ${b} nm, or by several. ${capital(probe)} bounce off it. What does this half symmetry tell you about their momentum?`,
          right: ["It can change, but only by steps of a fixed size", "What's conserved is the factor for a shift by one atom, and steps of h divided by the distance between atoms don't change that factor."],
          wrong: [["It's conserved exactly, because the crystal is so regular", "For that, every small shift would have to be a symmetry. A shift by a third of the distance between atoms isn't one.", "law-not-setup"], ["It can change by any amount, because the symmetry is broken", "It's only half broken. The shifts by whole atoms are still symmetries, so something is still conserved.", "one-part-only"]],
          solution: ["If every shift were a symmetry, k would be conserved exactly.", "Here only shifts by whole steps of b are, so only the factor e^(ikb) is conserved.", "If you add 2π/b to k, this factor is the same as before. So a step like that is allowed.", `For the momentum ħk that's a step of h/b, here 6.63 × 10⁻³⁴ / (${b} × 10⁻⁹) = ${num(6.626e-25 / b)} kg·m/s. Whole numbers of these steps are possible, and nothing in between.`],
          sense: "That's why the beams come out in a few sharp directions. By measuring them, you can find out how the atoms are arranged.",
          because: "The missing momentum goes to the crystal as a whole. It's so heavy that nobody notices, but the total for both is conserved exactly.",
        };
      },
      (r) => {
        const [thing, move] = r.pick([["an endless spiral staircase", "slide"], ["an endless screw", "glide"], ["a very long molecule that's wound like a corkscrew", "move"]] as const);
        return {
          question: `Without friction, a small thing can ${move} along ${thing}. A turn alone changes the picture, and so does a shift alone. But if you turn it a little and shift it a little in the right proportion, it looks the same. What is conserved?`,
          right: ["Only a certain sum of momentum and angular momentum", "The symmetry is a single movement made of both. So there's one conserved number, made of the momentum along the axis and the angular momentum about it."],
          wrong: [["Momentum and angular momentum, each by itself", "The laws allow every shift and every turn. But the thing it moves on stays behind and breaks both. Only the combination is left.", "law-not-setup"], ["Nothing, because neither a turn nor a shift alone is allowed", "There's still one symmetry left, the movement of a screw, and it conserves one number.", "one-part-only"]],
          solution: ["Turning by a small angle and shifting by the height that goes with it is a symmetry.", "Its factor is the shift's factor times the turn's factor. Say it goes up by a height c for each radian of turning. Then the arrow turns by c k + m for each radian.", "So the number c k + m is conserved. Multiplied by ħ, it's c × momentum + angular momentum.", "If the thing gains momentum along the axis, it has to lose angular momentum in this proportion."],
          sense: "One symmetry gives one conserved number. It doesn't need a name of its own.",
          because: "Think of a nut on a fixed screw. It can only move along if it turns, so the two motions are tied together and neither can go its own way.",
        };
      },
      (r) => {
        const [nucleus, max] = r.pick([["tritium", "0.0186"], ["carbon-14", "0.156"], ["phosphorus-32", "1.71"], ["strontium-90", "0.546"]] as const), n = r.pick([2, 3]);
        return {
          question: `Nuclei of ${nucleus} at rest send out electrons. The nuclei are all alike, and yet the electrons have every energy of motion from zero up to ${max} MeV. What follows from the conservation laws?`,
          right: ["At least one more piece that nobody saw must fly off", "Two pieces from rest would always share the energy in the same way, but three can do it in many ways."],
          wrong: [["Energy is conserved only on average in decays like this", `Physicists did seriously propose this once. But the energies end sharply at ${max} MeV, and what seemed to be missing was carried off by a piece nobody had counted.`, "average-for-each"], ["The force must be different each time", "The force is the same each time. And whatever it is, two pieces alone would have to come out with fixed energies.", "force-first"]],
          solution: ["Suppose there were only two pieces, the electron and the rest of the nucleus.", "The momentum was zero, so they'd fly off back to back with equal momentum. The energy is fixed too, and only one momentum gives the right total.", "Then every electron would have the same energy, and that's not what we see.", "So there must be a third piece that takes a different share each time: the neutrino."],
          sense: `Pauli proposed it in 1930, and ${n === 2 ? "it was finally caught in 1956" : "for 26 years nobody managed to catch one"}. That's how much you can trust a law like this.`,
          because: `The highest energy, ${max} MeV, is just what the masses before and after allow. The electron gets it when the unseen piece takes almost nothing.`,
        };
      },
    ],
  }),
};

// ---------- Light that turns ----------

const LASERS = [[405, 4.65], [450, 4.19], [532, 3.54], [589, 3.2], [600, 3.14], [633, 2.98], [780, 2.41], [1064, 1.77]] as const;
/** Average angular momentum of a photon, in ħ, with the parts (x, y) = (a, b e^(it)): turn the axes by a tiny angle and see how far the arrow of the whole state has turned. */
const turnRate = (a: number, b: number, t: number) => {
  const small = 1e-4, c = Math.cos(small), s = Math.sin(small), y = [b * Math.cos(t), b * Math.sin(t)], nx = [a * c + y[0] * s, y[1] * s], ny = [y[0] * c - a * s, y[1] * c];
  const re = a * nx[0] + y[0] * ny[0] + y[1] * ny[1], im = a * nx[1] + y[0] * ny[1] - y[1] * ny[0];
  return Math.atan2(im, re) / small;
};

const lightProblems = (r: Random, level: Level): Made | null => {
  const [wave, w] = r.pick(LASERS), omega = `${num(w)} × 10¹⁵ per second`;
  if (level === 1) {
    if (r.chance(0.55)) {
      const P = r.pick([0.5, 2, 3, 4, 5, 8, 10, 20, 50]), hand = r.pick(["R", "L"]), T = (P / w) * 10;
      return {
        question: `A laser beam of ${P} watts is pure ${hand} light with a wavelength of ${num(wave)} nm, and a black disk swallows it. For this light ω is ${omega}. How large is the twist on the disk, in units of 10⁻¹⁶ newton meters?`,
        right: { value: T, why: `The twist is power ÷ ω: ${P} / (${num(w)} × 10¹⁵) = ${num(T)} × 10⁻¹⁶ newton meters.` },
        wrong: [
          { value: P * w, why: "You multiplied by ω. If the field goes around faster, each photon carries more energy, so there are fewer photons and less twist.", mistake: "upside-down", work: [`${P} × ${num(w)} = ${num(P * w)}`] },
          { value: 10 / w, why: `That's the twist from a beam of 1 watt. This one has ${P} times that power.`, mistake: "one-part-only", work: [`1 / ${num(w)} = ${num(1 / w)}, so ${num(10 / w)} × 10⁻¹⁶`] },
          { value: T * 2, why: "Each photon hands over one ħ when it's swallowed. It would be two if the photon came out again turning the other way.", mistake: "lost-factor", work: [`2 × ${P} / ${num(w)} = ${num((2 * P) / w)}`] },
          { value: T * 2 * Math.PI, why: "You used turns per second instead of radians per second. The 2π is already in ω.", mistake: "lost-factor", work: [`${num(w)} / 6.28 = ${num(w / 6.283)}`, `${P} / ${num(w / 6.283)} = ${num((P * 6.283) / w)}`] },
        ],
        typed: { unit: "× 10⁻¹⁶ N m", hint: `Twist = power ÷ ω. Work out ${P} / ${num(w)} first, and then count the powers of ten.` },
        solution: ["Each photon delivers the energy ħω and the angular momentum ħ, so every joule comes with 1/ω of angular momentum.", `Each second ${P} joules arrive, so the twist is ${P} / (${num(w)} × 10¹⁵) = ${num(P / w)} × 10⁻¹⁵ = ${num(T)} × 10⁻¹⁶ newton meters.`],
        sense: "That's far less than what a breath of air does to a leaf. It took a very thin thread to notice it.",
        // Another way: count the photons, and give each of them one ħ.
        proof: () => { const photons = P / (1.0546e-34 * w * 1e15); return photons * 1.0546e-34 * 1e16; },
      };
    }
    const n = r.int(3, 12), k = r.int(1, n - 1), net = n - 2 * k;
    if (net === 0) return null;
    return {
      question: `${n} photons fly one after another in the same direction into a black disk. ${n - k} of them ${n - k === 1 ? "is" : "are"} R and ${k} ${k === 1 ? "is" : "are"} L. How much angular momentum do they give the disk altogether, along their flight, in units of ħ?`,
      right: { text: `${num(net)} ħ`, value: net, why: `Each R gives +1 and each L gives −1, so we get ${n - k} − ${k} = ${num(net)}.` },
      wrong: [
        { text: `${n} ħ`, value: n, why: "You counted every photon as +1. The L photons turn the other way, so they count as −1.", mistake: "lost-direction", work: [`${n - k} + ${k} = ${n}`] },
        { text: `${num(-net)} ħ`, value: -net, why: "The sign is reversed. Along the flight, R counts as plus.", mistake: "lost-direction", work: [`${k} − ${n - k} = ${num(-net)}`] },
        { text: "0 ħ, because light has no weight", value: 0, why: "Weight has nothing to do with it. A photon carries energy, momentum and one ħ of angular momentum.", mistake: "little-top" },
        { text: `${num(net / n)} ħ`, value: net / n, why: "That's the average for one photon. The question is about all of them together.", mistake: "average-for-each", work: [`${num(net)} / ${n} = ${num(net / n)}`] },
      ],
      solution: ["An R photon carries +ħ along its flight, and an L photon −ħ. No photon has zero.", `${n - k} × (+1) + ${k} × (−1) = ${num(net)}.`, `The light is gone, so the disk must have taken all of it: ${num(net)} ħ.`],
      sense: `If they were all R, it would be ${n} ħ. That's the most that ${n} photons can give.`,
      proof: () => { let sum = 0; for (let i = 0; i < n; i++) sum += Math.round(turnRate(Math.SQRT1_2, Math.SQRT1_2, i < n - k ? Math.PI / 2 : -Math.PI / 2)); return sum; },
    };
  }
  if (level === 2) {
    const P = r.pick([0.2, 0.5, 1, 2, 4, 5, 10]);
    if (r.chance(0.5)) {
      const both = r.chance(0.6), T = ((both ? 2 : 1) * P * 10) / w;
      return {
        question: both ? `A beam of ${P} ${P === 1 ? "watt" : "watts"} of R light with ω = ${omega} goes through a thin crystal plate and comes out just as strong, but as pure L light. How large is the twist on the plate, in units of 10⁻¹⁶ newton meters?` : `A beam of ${P} ${P === 1 ? "watt" : "watts"} of R light with ω = ${omega} goes through a thin crystal plate and comes out just as strong, but polarized straight along x. How large is the twist on the plate, in units of 10⁻¹⁶ newton meters?`,
        right: { value: T, why: both ? `Each photon goes in with +ħ and comes out with −ħ, so the plate picks up 2ħ from each one: 2 × ${P} / ω = ${num(T)} × 10⁻¹⁶.` : `Each photon goes in with +ħ and comes out with zero on average, so the plate picks up ħ per photon: ${P} / ω = ${num(T)} × 10⁻¹⁶.` },
        wrong: [
          { value: both ? T / 2 : T * 2, why: both ? "That only takes away the +ħ. The plate also has to give the photon −ħ." : "Two ħ would be right if L light came out. Light along x is half R and half L, so on average it carries nothing.", mistake: "lost-factor", work: [`${both ? "" : "2 × "}${P} / ${num(w)} = ${num(((both ? 1 : 2) * P) / w)}`] },
          { value: (P * w) * (both ? 2 : 1), why: "You multiplied by ω. For the same power, a larger ω means fewer photons, and so less twist.", mistake: "upside-down", work: [`${both ? "2 × " : ""}${P} × ${num(w)} = ${num(P * w * (both ? 2 : 1))}`] },
          { value: T * 2 * Math.PI, why: "You used turns per second instead of radians per second. Each photon carries ħ, not h.", mistake: "lost-factor", work: [`6.28 × ${num(T)} = ${num(T * 2 * Math.PI)}`] },
        ],
        typed: { unit: "× 10⁻¹⁶ N m", hint: "How much angular momentum does each photon have before the plate, and how much after it? The plate gets the difference." },
        solution: [`Before the plate, each photon carries +ħ along its flight. ${both ? "After it, −ħ." : "After it, the light is half R and half L, so the average is zero."}`, `The total has to stay the same, so the plate picks up ${both ? "ħ − (−ħ) = 2ħ" : "ħ − 0 = ħ"} from each photon${both ? "" : ", on average"}.`, `P/(ħω) photons arrive each second, so the twist is ${both ? "2 " : ""}P/ω.`, `${both ? "2 × " : ""}${P} / (${num(w)} × 10¹⁵) = ${num(T)} × 10⁻¹⁶ newton meters.`],
        sense: both ? "This is how Richard Beth measured it in 1936, with a plate on a very thin thread." : "If you send light that's polarized along a line through a plate like this, circular light can come out. That's how it's made.",
        proof: () => { const inside = turnRate(Math.SQRT1_2, Math.SQRT1_2, Math.PI / 2), out = both ? turnRate(Math.SQRT1_2, Math.SQRT1_2, -Math.PI / 2) : 0; return (P / (1.0546e-34 * w * 1e15)) * (inside - out) * 1.0546e-34 * 1e16; },
      };
    }
    const T = (P * wave * 1e-9) / (2 * Math.PI * 2.998e8), show = T * 1e16;
    return {
      question: `A black disk swallows ${P} ${P === 1 ? "watt" : "watts"} of pure R light with a wavelength of ${num(wave)} nm. How large is the twist on it, in units of 10⁻¹⁶ newton meters? (ω is 2π × the speed of light ÷ the wavelength, and light travels at 3 × 10⁸ m/s.)`,
      right: { value: show, why: `ω = 6.283 × 3 × 10⁸ / (${num(wave)} × 10⁻⁹) = ${num(w)} × 10¹⁵ per second, and ${P} divided by that is ${num(show)} × 10⁻¹⁶.` },
      wrong: [
        { value: show * 2 * Math.PI, why: "The 2π is missing. The speed of light ÷ the wavelength gives turns per second, but ω counts radians.", mistake: "lost-factor", work: [`3 × 10⁸ / (${num(wave)} × 10⁻⁹) = ${num(3e8 / (wave * 1e-9))}`, `${P} divided by that is ${num(show * 2 * Math.PI)} × 10⁻¹⁶`] },
        { value: P * w, why: "You multiplied by ω at the end. The twist is power ÷ ω.", mistake: "upside-down", work: [`${P} × ${num(w)} = ${num(P * w)}`] },
        { value: w, why: "That's ω, in units of 10¹⁵ per second. You still have to find the twist.", mistake: "stopped-early", work: [`ω = ${num(w)} × 10¹⁵`] },
      ],
      typed: { unit: "× 10⁻¹⁶ N m", hint: "First find ω from the wavelength, in radians per second. Then divide the power by ω." },
      solution: [`The field makes 3 × 10⁸ / (${num(wave)} × 10⁻⁹) = ${num(3e8 / (wave * 1e-9))} turns per second.`, `For radians per second we multiply by 2π, so ω = ${num(w)} × 10¹⁵.`, `Each joule delivers 1/ω of angular momentum, so the twist is ${P} / ω = ${num(show)} × 10⁻¹⁶ newton meters.`],
      sense: "For the same power, red light gives more twist than blue light, because it has more photons in each joule.",
      proof: () => { const h = 6.626e-34, photons = (P * wave * 1e-9) / (h * 2.998e8); return ((photons * h) / (2 * Math.PI)) * 1e16; },
    };
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const share = r.pick([60, 70, 75, 80, 90, 95]), P = r.pick([1, 2, 3, 5, 8, 10]), T = ((2 * share - 100) / 100) * (P / w) * 10;
    return {
      question: `In a beam of ${P} ${P === 1 ? "watt" : "watts"}, ${share} percent of the photons are R and the rest are L. ω is ${omega}. A black disk swallows the beam. How large is the twist, in units of 10⁻¹⁶ newton meters?`,
      right: { value: T, why: `R and L work against each other. What's left is ${share} − ${100 - share} = ${2 * share - 100} percent of P/ω, and that's ${num(T)} × 10⁻¹⁶.` },
      wrong: [
        { value: (P / w) * 10, why: "You let all the photons turn the disk the same way. But the L photons turn it back.", mistake: "lost-direction", work: [`${P} / ${num(w)} = ${num(P / w)}, so ${num((P / w) * 10)} × 10⁻¹⁶`] },
        { value: (share / 100) * (P / w) * 10, why: `You counted the ${share} percent and forgot the others, which cancel part of it.`, mistake: "one-part-only", work: [`${num(share / 100)} × ${P} / ${num(w)} = ${num((share / 100) * (P / w))}`] },
        { value: ((2 * share - 100) / 100) * P * w, why: "You multiplied by ω at the end. The twist is power ÷ ω.", mistake: "upside-down", work: [`${num((2 * share - 100) / 100)} × ${P} × ${num(w)} = ${num(((2 * share - 100) / 100) * P * w)}`] },
      ],
      typed: { unit: "× 10⁻¹⁶ N m", hint: "Out of every 100 photons, how many units of ħ does the disk get altogether?" },
      solution: [`Take 100 photons. ${share} of them give +ħ and ${100 - share} give −ħ, and together that's ${2 * share - 100} ħ.`, `So the average is ${num((2 * share - 100) / 100)} ħ per photon, even though no single one gives that. Each gives +ħ or −ħ.`, `Pure R light would give P/ω = ${P} / (${num(w)} × 10¹⁵) = ${num((P / w) * 10)} × 10⁻¹⁶.`, `Multiply that by ${num((2 * share - 100) / 100)} and you get ${num(T)} × 10⁻¹⁶ newton meters.`],
      sense: "With 50 percent of each, the disk wouldn't start turning at all, even though every photon gives it a push.",
      proof: () => { let sum = 0; for (let i = 0; i < 1000; i++) sum += i < share * 10 ? 1 : -1; return (P / (1.0546e-34 * w * 1e15)) * (sum / 1000) * 1.0546e-34 * 1e16; },
    };
  }
  if (kind === 1) {
    const [a, b] = r.pick([[0.6, 0.8], [0.8, 0.6], [0.28, 0.96], [0.96, 0.28], [0.936, 0.352], [0.352, 0.936]] as const), minus = r.chance(0.3), p = ((minus ? a - b : a + b) ** 2) / 2, wantAverage = r.chance(0.5), avg = (minus ? -1 : 1) * 2 * a * b;
    if (p < 0.015) return null;
    if (wantAverage) return {
      question: `A photon has the amplitude ${a} for x and ${minus ? "−" : ""}${b}i for y. What is its angular momentum along its flight on average, in units of ħ?`,
      right: { text: `${num(avg)} ħ`, value: avg, why: `The chance for R is ${num(p)}, and for L it's ${num(1 - p)}. The average is ${num(p)} − ${num(1 - p)} = ${num(avg)}.` },
      wrong: [
        { text: minus ? "−1 ħ" : "1 ħ", value: minus ? -1 : 1, why: "That would be right for equal parts of x and y. Here they aren't equal, so the light isn't purely circular.", mistake: "equal-shares", work: ["the i means circular light"] },
        { text: "0 ħ", value: 0, why: "Zero is the average for light that's polarized along a line. Here the field goes around, though not in a circle.", mistake: "average-for-each", work: ["x and y have no angular momentum of their own"] },
        { text: `${num(p)} ħ`, value: p, why: "That's the chance for R alone. The L part counts with a minus sign.", mistake: "one-part-only", work: [`(${a} ${minus ? "−" : "+"} ${b})² / 2 = ${num(p)}`] },
        { text: `${num(-avg)} ħ`, value: -avg, why: "You switched R and L. With +i on y, R is the more likely one.", mistake: "lost-direction", work: [`${num(1 - p)} − ${num(p)} = ${num(-avg)}`] },
      ],
      solution: ["R is 1/√2 for x and i/√2 for y. To see how much R is in the state, multiply by the starred numbers and add. The star turns i into −i.", `The amplitude for R is (${a} − i × (${minus ? "−" : ""}${b}i)) / √2 = (${a} ${minus ? "−" : "+"} ${b}) / √2. Squared, that's ${num(p)}.`, `The rest is L, so its chance is ${num(1 - p)}.`, `The average is ${num(p)} × 1 + ${num(1 - p)} × (−1) = ${num(avg)} ħ.`],
      sense: "No single photon has this value. Each one gives +ħ or −ħ.",
      proof: () => turnRate(a, b, minus ? -Math.PI / 2 : Math.PI / 2),
    };
    return {
      question: `A photon has the amplitude ${a} for x and ${minus ? "−" : ""}${b}i for y. (R is 1/√2 for x and i/√2 for y.) A device sorts R from L. What is the chance that the photon comes out as R, in percent?`,
      right: { value: 100 * p, why: `The amplitude for R is (${a} ${minus ? "−" : "+"} ${b}) / √2, and its square is ${num(p)}.` },
      wrong: [
        { value: 100 * (1 - p), why: "That's the chance for L.", mistake: "lost-direction", work: [`(${a} ${minus ? "+" : "−"} ${b})² / 2 = ${num(1 - p)}`] },
        { value: 50, why: "Half and half is right for light polarized along a line. Here x and y are a quarter turn out of step, and that favors either R or L.", mistake: "equal-shares", work: ["R or L: 50 percent each"] },
        { value: 100 * a * a, why: "That's the chance of getting it through a filter along x. The question is about R and L.", mistake: "wrong-things-added", work: [`${a}² = ${num(a * a)}`] },
        { value: 200 * p, why: "The factor 1/√2 is missing, so the square came out twice as large.", mistake: "lost-factor", work: [`(${a} ${minus ? "−" : "+"} ${b})² = ${num(2 * p)}`] },
      ].filter((x) => x.value > 0.3),
      typed: { unit: "%", hint: "Compare the state with R: star each number of R, multiply, and add the two products. Then square." },
      solution: ["To find how much R there is, take the starred numbers of R, 1/√2 and −i/√2, and multiply entry by entry.", `For x that gives ${a} / √2. For y it gives −i × (${minus ? "−" : ""}${b}i) / √2 = ${minus ? "−" : ""}${b} / √2, because −i × i is 1.`, `Together that's (${a} ${minus ? "−" : "+"} ${b}) / √2, and the square is ${num((minus ? a - b : a + b) ** 2)} / 2 = ${num(p)}.`, `So the photon comes out as R in ${num(100 * p)} percent of the cases.`],
      sense: "Equal amplitudes, 0.71 and 0.71i, would give R every time.",
      proof: () => 50 * (1 + turnRate(a, b, minus ? -Math.PI / 2 : Math.PI / 2)),
    };
  }
  const P = r.pick([1, 2, 5, 10]), mass = r.pick([1, 2, 5, 10]), radius = r.pick([1, 2, 3, 5]), hours = r.pick([1, 2, 5, 10, 24]), I = 0.5 * mass * 1e-6 * (radius * 1e-3) ** 2, twist = P / (w * 1e15), spin = (twist * hours * 3600) / I;
  if (spin < 0.01 || spin > 50) return null;
  return {
    question: `A black disk of ${mass} mg with a radius of ${radius} mm floats in empty space without turning. For ${hours} ${hours === 1 ? "hour" : "hours"} it swallows ${P} ${P === 1 ? "watt" : "watts"} of R light with ω = ${omega}, coming in straight along its axis. How fast is it turning then, in radians per second? (Its angular momentum is ½ × mass × radius² × turning rate. ${hours} ${hours === 1 ? "hour is" : "hours are"} ${num(hours * 3600)} s.)`,
    right: { value: spin, why: `The light delivers P t/ω = ${num(twist * hours * 3600, 4)} of angular momentum, and ½ m r² = ${num(I, 4)}. Dividing the first by the second gives ${num(spin)}.` },
    wrong: [
      { value: spin / 2, why: "The ½ got lost. The inner parts of the disk are closer to the axis, so it's easier to turn than a ring.", mistake: "lost-factor", work: [`mass × radius² = ${num(2 * I, 4)}`, `${num(twist * hours * 3600, 4)} / (${num(2 * I, 4)}) = ${num(spin / 2)}`] },
      { value: spin / (hours * 3600), why: "That's how much faster it gets each second. But the light keeps coming for much longer than that.", mistake: "one-part-only", work: [`${num(twist, 4)} / (${num(I, 4)}) = ${num(spin / (hours * 3600))}`] },
      { value: spin / 3600, why: "You used hours as if they were seconds. An hour has 3,600 of them.", mistake: "lost-factor", work: [`${num(twist, 4)} × ${hours} / (${num(I, 4)}) = ${num(spin / 3600)}`] },
    ],
    typed: { unit: "radians per second", hint: "Twist is angular momentum per second. How much adds up over the whole time?" },
    solution: [`The twist is P/ω = ${P} / (${num(w)} × 10¹⁵) = ${num(twist, 4)} N m. That's the angular momentum delivered each second.`, `In ${num(hours * 3600)} s that adds up to ${num(twist * hours * 3600, 4)}.`, `For the disk, ½ × mass × radius² = ½ × ${num(mass * 1e-6)} × (${num(radius * 1e-3)})² = ${num(I, 4)}.`, `The turning rate is ${num(twist * hours * 3600, 4)} / (${num(I, 4)}) = ${num(spin)} radians per second.`],
    sense: `That's ${num((spin * 60) / (2 * Math.PI), 2)} turns per minute. The disk would get very hot, though, from swallowing all that light.`,
    proof: () => { let L = 0; const photons = P / (1.0546e-34 * w * 1e15); for (let i = 0; i < 1000; i++) L += (photons * 1.0546e-34 * hours * 3600) / 1000; let parts = 0; for (let i = 0; i < 400; i++) { const q = ((i + 0.5) / 400) * radius * 1e-3; parts += ((2 * q * mass * 1e-6) / (radius * 1e-3) ** 2) * q * q * ((radius * 1e-3) / 400); } return L / parts; },
  };
};

const lightSpin: Idea = {
  id: "light-spin", name: "What a photon turns",
  spot: "Circular light, R or L, a disk or a plate that a beam twists, or a question about what a single photon can have along its flight.",
  teach: [
    "Imagine a revolving door, and people pushing through one at a time. Each one gives the door the same small push, some to the left and some to the right, but nobody gets through without pushing. Photons are like that. An R photon gives a disk +ħ of angular momentum, and an L photon gives it −ħ. There is no third kind.",
    "How many come? A beam of 1 watt delivers 1 joule each second, and each photon has ħω, so you divide. Then you give each photon its ħ. The ħ cancels, and what's left is simple: twist = power / ω.",
    "What about light that's polarized along a straight line? It's half R and half L. A disk that swallows it gets as many pushes one way as the other, so it doesn't start to turn, and the average is zero. But every single photon still gave it +ħ or −ħ.",
    "If a photon isn't swallowed but comes out changed, the thing it went through picks up the difference, before minus after. With R going in and L coming out, that's ħ − (−ħ) = 2ħ.",
  ],
  see: {
    demo: { plot: "photonangle" },
    guess: "An atom with m = +1 falls to a state without angular momentum and sends out one photon. Straight along the axis, only right-handed light comes out. What will you find at 180°, straight backward, and at 90°, off to the side?",
    saw: "At 180° the light is all left-handed. Along the upward line the photon still carries +1, but it's flying down, so along its own flight that's −1. At 90° right-handed and left-handed photons are equally common, and together they make light that's polarized along a line.",
  },
  plan: [
    "Each photon has +ħ (R) or −ħ (L) along its flight. No photon has zero.",
    "If the light is swallowed, the thing takes it all. If the light is changed, the thing takes before minus after.",
    "The number of photons is energy ÷ ħω, so for pure R light, twist = power ÷ ω.",
    "For a mixture, take R minus L. If you're given amplitudes, find how much R and how much L there is, and square.",
  ],
  say: {
    ask: "Light polarized along a straight line doesn't turn a disk. So do its photons have no angular momentum?",
    points: ["The average is zero", "The state is half R and half L", "Each single photon gives +ħ or −ħ", "No photon can have zero along its flight"],
    model: "It's true that on average they give nothing. But a photon can only have plus one or minus one ħ along its flight, and light along a line is made of equal parts of both. So each photon gives the disk a small push when it's swallowed, half of them one way and half the other. The pushes cancel, but every one of them was there.",
  },
  step: "Light can turn a disk",
  before: { lesson: "polarization", what: "light polarized along a line, and light whose field goes around" },
  make: lightProblems,
};

// ---------- The count along the line ----------

const FORBIDDEN = [
  ["A Λ (spin ½) breaks up into two pions (no spin)", "Before, there's one half. Two pions have no spin, and moving around each other gives them only whole numbers."],
  ["A neutron (spin ½) breaks up into a proton and an electron (spin ½ each) and nothing else", "Before, there's one half. Afterward there are two halves, which add up to a whole number, and moving around each other adds only whole numbers too."],
  ["A muon (spin ½) turns into an electron and one neutrino (spin ½ each) and nothing else", "Before, there's one half. Afterward two halves make a whole number, and moving around each other adds only whole numbers."],
  ["An Ω (spin 3/2) breaks up into two K mesons (no spin)", "3/2 is half of an odd number. Two K mesons have only what they get from moving around each other, and that's a whole number."],
] as const;
const ALLOWED = [
  ["A Λ (spin ½) breaks up into a proton (spin ½) and a pion (no spin)", "There's one half before and one half after. Any motion around each other adds a whole number, so it can work out."],
  ["A pion (no spin) breaks up into a muon and a neutrino (spin ½ each)", "There's zero before, and afterward the two halves can point opposite ways and make zero."],
  ["A muon (spin ½) turns into an electron and two neutrinos (spin ½ each)", "Three halves add up to half of an odd number again, so you can get one half."],
  ["A neutral pion (no spin) turns into two photons (spin 1 each)", "Plus one and minus one along the line make zero."],
  ["A K meson (no spin) breaks up into two pions (no spin)", "There's zero before, and you can get zero afterward."],
] as const;

const lineCount: Idea = {
  id: "line-count", name: "Count the ħ along the line", concept: true,
  spot: "Particles collide or break up, you're given spins, and you're asked which way a spin points or whether a decay can happen at all.",
  teach: [
    "Two figure skaters glide toward each other along a straight line, one spinning and the other not. Gliding along the line isn't turning about it, so when you look down the line, the only turning you see is the spinning. Now they touch and move apart along the same line. The turning about that line must still be there, in one of them or the other.",
    "It's the same with particles, except that it comes in steps. Count m along the line for each one, with its sign, and add. The sum before equals the sum after. Motion along the line adds nothing.",
    "That's why a proton with its spin up, hit from below by a pion, has to pass its +½ on to the Λ if everything stays on the line. The K has no spin, so it can't take any.",
    "There's an even simpler check. Moving around each other always gives whole numbers, so a half can't come from nothing. If the number of particles with half spins is odd, it stays odd, whatever happens.",
  ],
  see: {
    demo: { plot: "photonangle" },
    guess: "Set m to 0. The atom has nothing along the axis, falls to a state without angular momentum, and sends out one photon. How many photons do you expect straight up, at 0°?",
    saw: "None at all. A photon flying straight up would carry +1 or −1 along the axis, because it can't have zero. But there was zero before, so no photon can go there. Off to the side it's allowed, and that's where most of them go. We didn't need to know any force to say this.",
  },
  plan: [
    "Choose the line, and which direction along it is plus.",
    "Write down m for each particle before. Motion along the line adds nothing.",
    "The sum after has to be the same. Fill in what you know and find the rest.",
    "For a quick no, count the particles with half spins. An odd number stays odd.",
  ],
  say: {
    ask: "How can you know the spin of a particle that lives less than a billionth of a second, without looking at it?",
    points: ["Angular momentum about the line of flight is conserved", "Moving along the line gives none", "So the spins along the line must add up to the same before and after", "If you know all the others, you know the last one"],
    model: "I look only at cases where everything moves along one line. Moving along a line isn't turning about it, so all the angular momentum about this line has to be in the spins. I know the sum before, because I know what I shot at what, and the sum afterward is the same. If the other particle has no spin, the short-lived one must have all of it. I don't need to know the force.",
  },
  step: "Lined up from birth",
  before: { lesson: "spin-one", what: "that the part of a spin along an axis comes in steps of one ħ" },
  make: fromCases({
    1: [
      (r) => {
        const [a, b, c] = r.pick([[1, -0.5, 1], [1, 0.5, 0.5], [0.5, 0, 1], [1, 0, 0.5], [0.5, 0.5, 1.5], [1, 1, 1], [-0.5, 1, 1.5], [1, 0.5, 1], [1.5, 0, 0.5], [0.5, -1, 0.5], [1, -0.5, -0.5], [1, 1, 0.5], [-1, 0, -0.5], [-1, -0.5, -0.5]] as const), d = a + b - c, sum = a + b;
        return {
          question: `Two particles meet head-on along a line and turn into two others that move along the same line. Counted upward along the line, the first two have ${signed(a)} and ${b === 0 ? "0" : signed(b)}, in units of ħ. One of the new ones has ${signed(c)}. What does the other one have?`,
          right: [signed(d), `The sum before is ${half(sum)}, so the other one has ${half(sum)} − ${c < 0 ? `(${half(c)})` : half(c)} = ${half(d)}.`],
          wrong: [[signed(-d), "The size is right, but with this sign the sum after wouldn't equal the sum before.", "lost-direction"], ["Any value, depending on the force", "The force decides how often it happens. But the sum along the line is conserved for every force without a favorite direction.", "force-first"], ...(b !== 0 && a - c !== d && a - c !== -d ? [[a === c ? "0" : signed(a - c), "You forgot the second particle that was there before.", "one-part-only"] as [string, string, string]] : [])],
          solution: ["Everything moves along the line, so nothing goes around it, and all the angular momentum about it is in the spins.", `The sum before is ${half(a)} ${b === 0 ? "+ 0" : b < 0 ? `− ${half(-b)}` : `+ ${half(b)}`} = ${half(sum)}.`, `Afterward, ${half(c)} and the unknown one must also add up to ${half(sum)}.`, `So the unknown one has ${half(d)}.`],
          sense: Number.isInteger(d) ? "It's a whole number, like the ones a photon or a particle of spin one can have." : "It's half of an odd number, so the particle's spin has to be half of an odd number too, like a proton's or an electron's.",
          because: "If you count from the other end of the line, every number changes sign. The sums before and after still agree, and this is the only value that makes that work.",
        };
      },
      (r) => {
        const bad = r.pick(FORBIDDEN), [g, h] = r.some(ALLOWED, 2);
        return {
          question: "Which of these can never happen, whatever the force is like? Consider only angular momentum.",
          right: [bad[0], bad[1]],
          wrong: [[g[0], g[1], "one-part-only"], [h[0], h[1], "one-part-only"]],
          solution: ["Spin counts, and so does moving around each other. But that motion gives only whole numbers, because it's a wave that has to fit when it comes around.", "So check whether the halves fit. If there's half of an odd number before, there has to be one after.", `${bad[1]}`, "So this one is ruled out, and the other two aren't."],
          sense: "It takes a few seconds of counting, and you don't need to know anything about the force.",
          because: "Turn everything once around by 360°. A state with half of an odd number gets the factor −1, and one with a whole number gets +1. The factor is conserved, so one can't turn into the other.",
        };
      },
      (r) => {
        const j = r.pick([0.5, 1, 1.5, 2, 2.5]), list = Array.from({ length: 2 * j + 1 }, (_, i) => j - i), show = (l: number[]) => l.map((m) => (m === 2.5 ? "+5/2" : m === -2.5 ? "−5/2" : m === 0 ? "0" : signed(m))).join(", "), J = j === 2.5 ? "5/2" : half(j), who = r.pick(["A nucleus", "An atom", "A short-lived particle"]);
        const halves = Array.from({ length: 4 * j + 1 }, (_, i) => j - i / 2);
        return {
          question: `${who} has spin ${J}. Which values can you find when you measure the part along an axis, in units of ħ?`,
          right: [show(list), "The values go in steps of one, from the highest down to the same value below zero."],
          wrong: [[`Every value between −${J} and +${J}`, "A little top could lean at any angle. But a magnet gives you only a few sharp beams.", "little-top"], j === 0.5 ? ["+½, 0, −½", "From +½ to 0 is only half a step. The steps are one whole ħ.", "little-top"] : [show(halves), "Those are steps of one half. The steps are one whole ħ, so some of these values never occur.", "little-top"], ...(j >= 1 ? [[`+${J} and −${J} only`, "The highest and the lowest are there. But the steps of one in between are possible as well.", "one-part-only"] as [string, string, string]] : [])],
          solution: [`The highest value is ${J}, and from there it goes down in steps of one.`, `Up and down are alike, so the lowest value is −${J}.`, `That makes ${list.length} values: ${show(list)}.`],
          sense: `A magnet would split a beam of these into ${list.length} beams.`,
          because: `From −${J} to +${J} is ${2 * j} ħ in all. That's ${2 * j === 1 ? "one step, and one step has two ends" : `${2 * j} steps of one, and counting both ends that makes ${list.length} values`}.`,
        };
      },
    ],
    2: [
      (r) => {
        const up = r.chance(0.5), flyUp = r.chance(0.5), S = up ? "up" : "down", o = up ? "down" : "up", m = up ? "+½" : "−½";
        return {
          question: `A Λ is at rest with its spin ${S}. It breaks up into a proton and a pion, which has no spin, and the proton happens to fly straight ${flyUp ? "up" : "down"}. Which way does the proton's spin point?`,
          right: [`${capital(S)}, for certain`, `Both move along the axis, so the ${m} of the Λ must be in the spins, and the pion has none.`],
          wrong: [[`${capital(o)}, for certain`, `Then there would be ${up ? "−½" : "+½"} along the axis instead of ${m}.`, "lost-direction"], ...(flyUp === up ? [] : [["Along its flight, because a proton always spins that way", `It's flying ${flyUp ? "up" : "down"}, but the count along the axis was ${m} before, and it has to stay that way.`, "little-top"] as [string, string, string]]), ["Up or down, with equal chance", "The count along the axis has to come out right every single time, not only on average.", "average-for-each"]],
          solution: [`Before, there's ${m} about the vertical axis, and nothing moves.`, "Afterward the proton and the pion fly along this axis, one up and one down. That isn't turning about it.", "The pion has no spin.", `So the proton has the whole ${m}, and its spin is ${S}.`],
          sense: flyUp === up ? "Here its spin points along its flight. This is the case with the amplitude a." : "Here its spin points against its flight. This is the case with the amplitude b.",
          because: "Turn the axes about the vertical by some angle, and the state of the Λ gets a certain factor. Of all protons flying along this line, only one with the same spin gets the same factor.",
        };
      },
      (r) => {
        const plusOne = r.chance(0.5), up = r.chance(0.5), right = plusOne === up, hand = right ? "right" : "left", other = right ? "left" : "right", m = plusOne ? "+1" : "−1", what = r.pick(["An atom", "A nucleus"]);
        return {
          question: `${what} has m = ${m} about the vertical axis. It falls to a state without any angular momentum and sends out one photon, straight ${up ? "up" : "down"}. Is the photon right-handed (+ħ along its flight) or left-handed (−ħ along its flight)?`,
          right: [`${capital(hand)}-handed, for certain`, up ? `It flies upward, so along its flight it carries the same ${m}.` : `Counted upward it carries ${m}. But it flies down, so along its flight the sign is reversed.`],
          wrong: [[`${capital(other)}-handed, for certain`, up ? `Then it would carry ${plusOne ? "−1" : "+1"} upward, and the sum wouldn't come out right.` : "You counted along the upward axis. Right- or left-handed is counted along the photon's own flight, and that goes down.", "lost-direction"], ["Either one, with equal chance", `The ${m} has to go somewhere every time, and only the photon can take it.`, "average-for-each"]],
          solution: [`Before, there's ${m} about the vertical axis. Afterward the ${what === "An atom" ? "atom" : "nucleus"} has none.`, `So the photon must carry ${m} about the vertical axis.`, up ? "It flies up, so counting upward and counting along its flight are the same." : "It flies down. A rotation that goes one way seen from above goes the other way seen from below.", `Along its flight it has ${right ? "+1" : "−1"}, so it's ${hand}-handed.`],
          sense: "Off to the side both kinds come out, and the counting gets harder. It's this simple only along the axis.",
          because: up ? "A photon of the other kind, flying up, would get a different factor when you turn your axes about the vertical. But the factor before and after has to be the same." : `Follow the rotation itself. It goes ${plusOne ? "counterclockwise" : "clockwise"} as seen from above, before and after. If you flew down along with the photon, you'd see it the other way around.`,
        };
      },
      (r) => {
        const angle = r.pick([20, 30, 45, 60, 90]);
        return {
          question: `A pion hits a proton whose spin points up along the line of flight, and a Λ and a K without spin come out. This time the Λ flies off at ${angle}° to the line. Is its spin still certain to be up?`,
          right: ["No, because the motion can now carry part of the total", "The Λ and the K no longer move along the line. They can go around it, so the spin doesn't have to hold all of the angular momentum."],
          wrong: [["Yes, because the total along the line is conserved", "The total is conserved. But part of it can now be in the motion, and then the spin of the Λ can be down.", "one-part-only"], [`Yes, but it's tilted by ${angle}° too`, "A spin doesn't turn with the flight like an arrow painted on a car. What counts is the sum about the line.", "little-top"]],
          solution: ["Before, there's +½ about the line, all of it in the proton's spin.", "Afterward the sum has to be +½ again.", "If everything moves along the line, nothing goes around it, and the Λ must have +½.", "At an angle, the pair can go around the line with a whole number, for example +1. Then the Λ can have −½, and the sum is still +½."],
          sense: "That's why you pick out just the Λ particles that go straight ahead. For them there's no other way to get the count right.",
          because: "At an angle, the wave for the direction of flight is allowed to go as e^(iφ) around the line. On the line itself it has to be zero, because there all values of φ are the same place.",
        };
      },
    ],
    3: [
      (r) => {
        const anti = r.chance(0.5), [pion, muon, nu, way, own] = anti ? ["A negative pion", "a negative muon", "an antineutrino", "along its flight", "along its own flight"] as const : ["A positive pion", "a positive muon", "a neutrino", "against its flight", "against its own flight"] as const, n = anti ? "antineutrino" : "neutrino";
        return {
          question: `${pion} has no spin and is at rest. It breaks up into ${muon} and ${nu}, each with spin one half. Whenever anyone checks, the spin of ${anti ? "an" : "a"} ${n} points ${way}. What about the spin of the muon?`,
          right: [`It also points ${own}`, "Along the line the two spins have to cancel, and the two fly in opposite directions."],
          wrong: [[`It points ${anti ? "against" : "along"} its own flight`, "Then both spins would point the same way along the line, and the sum would be one instead of zero.", "lost-direction"], ["Either way, with equal chance", `The ${n} leaves no choice. The sum along the line is zero every single time.`, "average-for-each"], ["Nobody can say without knowing the weak force", `The rule about the ${n} already contains what the weak force does. The rest is counting.`, "force-first"]],
          solution: ["Before, there's no spin and no motion, so there's zero along any line.", `Say the ${n} flies up. Its spin points ${anti ? "up" : "down"}, so it has ${anti ? "+½" : "−½"} along the upward line.`, `The muon must have ${anti ? "−½" : "+½"}, so its spin points ${anti ? "down" : "up"}.`, `But the muon flies down, so its spin points ${own}.`],
          sense: "Muons made this way are all lined up from birth, and whole methods for studying magnets are built on that.",
          because: "The two directions of flight are opposite, and so are the two spins. So the spins are either both along their own flight or both against it.",
        };
      },
      (r) => {
        const [what, big] = r.pick([["A K meson has no spin. Could it turn into a pion, which has no spin either, and one photon", "K meson"], ["A nucleus of oxygen-16 has an excited state without any angular momentum, and its lowest state has none either. Could it drop down by sending out a single photon", "nucleus"], ["A hydrogen atom has a state 2s without any angular momentum in its motion, and the same goes for 1s. Ignore the spins. Could it drop from 2s to 1s by sending out a single photon", "atom"]] as const);
        return {
          question: `${what}?`,
          right: ["No, never", "The photon carries +1 or −1 along its flight, and nothing else has anything along that line. But there was zero before."],
          wrong: [["Yes, with a photon that has zero along its flight", "There's no such photon. Light can only be polarized at right angles to its flight, and that gives you only R and L.", "little-top"], ["Yes, if R and L come equally often, because then it's zero on average", "The count has to be right every single time, not only on average.", "average-for-each"], ["It depends on the force", "The strength of the force wouldn't help. The count can't come out right for any force without a favorite direction.", "force-first"]],
          solution: [`Take the line along which the photon flies off. The ${big === "K meson" ? "pion" : big} that's left moves back along the same line.`, "So nothing goes around this line, and only the spins count.", `The ${big === "K meson" ? "pion" : big} has none, and the photon has +1 or −1.`, "Before, there was zero. Neither R nor L gives zero, so it doesn't happen."],
          sense: big === "nucleus" ? "In reality it gets rid of its energy another way, by making an electron and a positron." : big === "atom" ? "In reality the 2s state lives for about an eighth of a second, nearly a hundred million times longer than its neighbor 2p. In the end it sends out two photons together." : "Physicists have watched K mesons by the billions, and nobody has ever seen this decay.",
          because: "Turn the axes about the line of flight. The state before gets no factor at all, but a photon on this line gets e^(iφ) or e^(−iφ). So they can't be the same state.",
        };
      },
      (r) => {
        const [what, energy] = r.pick([["A neutral pion", 135], ["An η meson", 548], ["A pair of an electron and a positron that circle each other with opposite spins", 1.022]] as const);
        return {
          question: `${what} has no angular momentum at all. At rest it turns into two photons, one flying up and the other down. The upper one turns out to be right-handed. What about the lower one?`,
          right: ["Right-handed too", "Counted upward, the first one has +1, so the second one has −1. But it flies down, and along its own flight that's +1."],
          wrong: [["Left-handed, because the two must cancel", "They do have to cancel, but along one line, counted the same way for both. Right- and left-handed are counted along each one's own flight, and the two flights are opposite.", "lost-direction"], ["Either one, with equal chance", "One right-handed and one left-handed would make +2 or −2 along the line instead of zero.", "average-for-each"]],
          solution: ["Before, there's zero about the vertical line.", "The upper photon is right-handed and flies up, so it has +1 counted upward.", "So the lower one has −1 counted upward.", "It flies down, so along its own flight the sign is reversed. That's +1, right-handed."],
          sense: `So both are right-handed or both are left-handed, never one of each. And each of them has ${num(energy / 2)} MeV.`,
          because: "Turn the whole thing upside down. The two photons change places, but each stays as it is, because a turn can't make right-handed into left-handed. If they were different, you'd get a different picture, and yet nothing here singles out up or down.",
        };
      },
    ],
  }),
};

// ---------- Protons at every angle ----------

const SPINNERS = ["Particles X of spin one half", "Heavy particles of spin one half", "Strange particles of spin one half"] as const;
/** A spin one half that points up, seen from an axis tilted by so many degrees: tilted in many tiny steps. Gives the amplitudes along the new axis and against it. */
function tiltedSpin(degrees: number, steps = 500): [number, number] {
  let [u, d] = [1, 0];
  const s = (degrees * Math.PI) / 180 / steps / 2;
  for (let i = 0; i < steps; i++) [u, d] = [u * Math.cos(s) + d * Math.sin(s), d * Math.cos(s) - u * Math.sin(s)];
  return [u, d];
}
/** The count at an angle, from the two ends that can be told apart. */
const countAt = (along: number, degrees: number) => { const [u, d] = tiltedSpin(degrees); return along * u * u + (1 - along) * d * d; };

const angleProblems = (r: Random, level: Level): Made | null => {
  const who = r.pick(SPINNERS);
  if (level === 1) {
    const kind = r.int(0, 2), A = r.pick([0.95, 0.9, 0.875, 0.8, 0.75, 0.7, 0.6, 0.4, 0.3, 0.25, 0.2, 0.1]), B = round(1 - A, 4), alpha = round(A - B, 4);
    if (kind < 2) {
      const th = r.pick([30, 45, 60, 90, 120, 135, 150, 180]), c = cosine(th), P = 0.5 * (1 + alpha * c), up = round((1 + c) / 2, 6), down = round((1 - c) / 2, 6);
      if (Math.abs(P - 0.5) < 1e-9 && th !== 90) return null;
      if (P < 0.02) return null;
      const lambda = A === 0.875;
      return {
        question: `${lambda ? "Λ particles" : who} are lined up with their spins up, and each breaks up into a proton and a pion. For protons along the spin, the square of the amplitude is |a|² = ${A}, and for protons against it, |b|² = ${B}. How large is P(θ) for protons at θ = ${th}° to the spin? (cos ${th}° is ${num(c)}.)`,
        right: { value: P, why: `P = |a|² cos²(θ/2) + |b|² sin²(θ/2) = ${A} × ${num(up)} + ${B} × ${num(down)} = ${num(P)}.` },
        wrong: [
          { value: B * up + A * down, why: "You switched the two. |a|² belongs to protons that fly along the spin, so it goes with cos²(θ/2), which is large at small angles.", mistake: "lost-direction", work: [`${B} × ${num(up)} + ${A} × ${num(down)} = ${num(B * up + A * down)}`] },
          { value: A * c * c + B * (1 - c * c), why: "You used the whole angle. For spin one half, the amplitudes go with half the angle.", mistake: "one-angle-for-another", work: [`cos² ${th}° = ${num(c * c)}`, `${A} × ${num(c * c)} + ${B} × ${num(1 - c * c)} = ${num(A * c * c + B * (1 - c * c))}`] },
          { value: (Math.sqrt(A * up) + Math.sqrt(B * down)) ** 2, why: "You added the two amplitudes before squaring. But you can tell the two endings apart by the spin of the proton, so you add the chances.", mistake: "wrong-things-added", work: [`√(${A} × ${num(up)}) + √(${B} × ${num(down)}) = ${num(Math.sqrt(A * up) + Math.sqrt(B * down))}`, `squared: ${num((Math.sqrt(A * up) + Math.sqrt(B * down)) ** 2)}`] },
          { value: A * up, why: "You left out the second way. Seen from the new axis, the spin can also be down, and then the proton flies against it.", mistake: "one-part-only", work: [`${A} × ${num(up)} = ${num(A * up)}`] },
          { value: 1 + alpha * c, why: "The factor ½ is missing. It comes from the half angles.", mistake: "lost-factor", work: [`1 + ${alpha < 0 ? `(${num(alpha)})` : num(alpha)} × ${c < 0 ? `(${num(c)})` : num(c)} = ${num(1 + alpha * c)}`] },
        ],
        typed: { unit: "", hint: "cos²(θ/2) = (1 + cos θ)/2 and sin²(θ/2) = (1 − cos θ)/2. Which one goes with |a|²?" },
        solution: [`Seen from an axis at ${th}°, the spin is up along it with the chance cos²(θ/2) = (1 ${plus(c)})/2 = ${num(up)}, and down with the chance ${num(down)}.`, `If it's up, the proton flies along the spin, with |a|² = ${A}. If it's down, the proton flies against it, with |b|² = ${B}.`, `You can tell the two endings apart, so you add the chances: ${A} × ${num(up)} + ${B} × ${num(down)} = ${num(P)}.`],
        sense: `An even spread would be 0.5 at every angle. ${Math.abs(P - 0.5) < 1e-9 ? "At 90° you get exactly that, whatever a and b are." : P > 0.5 ? "Here you get more protons than that." : "Here you get fewer protons than that."}`,
        proof: () => countAt(A, th),
      };
    }
    return {
      question: `${who} break up, and for protons along the spin |a|² is ${A}. The two squares add up to 1. How large is the lopsidedness α, which is |a|² − |b|²?`,
      right: { text: num(alpha), value: alpha, why: `|b|² = 1 − ${A} = ${B}, and ${A} − ${B} = ${num(alpha)}.` },
      wrong: [
        { text: num(A), value: A, why: "That's |a|² itself. For an even spread |a|² is 0.5 but α is 0, so they aren't the same thing.", mistake: "stopped-early", work: [`α = ${A}`] },
        { text: num(-alpha), value: -alpha, why: "The sign is reversed. α is above zero when more protons fly along the spin.", mistake: "lost-direction", work: [`${B} − ${A} = ${num(-alpha)}`] },
        { text: num(A - 0.5), value: A - 0.5, why: "That's how far |a|² is from one half. But |b|² is just as far on the other side, so the difference is twice that.", mistake: "lost-factor", work: [`${A} − 0.5 = ${num(A - 0.5)}`] },
        { text: num(B), value: B, why: "That's |b|², the share of protons that fly against the spin.", mistake: "one-part-only", work: [`1 − ${A} = ${B}`] },
      ],
      solution: [`The two shares add up to 1, so |b|² = 1 − ${A} = ${B}.`, `α = ${A} − ${B} = ${num(alpha)}.`],
      sense: alpha > 0 ? "It's above zero, so more protons fly along the spin than against it." : "It's below zero, so more protons fly against the spin than along it.",
      proof: () => (countAt(A, 0) - countAt(A, 180)) / (countAt(A, 0) + countAt(A, 180)),
    };
  }
  if (level === 2) {
    if (r.chance(0.5)) {
      const alpha = r.pick([0.75, 0.6, 0.5, 0.4, 0.3, 0.2, -0.2, -0.3, -0.4, -0.5, -0.75, -0.9]), per = r.pick([200, 400, 500, 800, 1000, 2000]), n1 = per * (1 + alpha), n2 = per * (1 - alpha), ratio = r.chance(0.35);
      return {
        question: `${alpha === 0.75 ? "Λ particles" : who} are all lined up with their spins up. In the same time, a counter straight above catches ${num(n1)} protons, and an equal counter straight below catches ${num(n2)}. ${ratio ? "How large is |a|², the share for flying along the spin" : "How large is α in the rule P(θ) = ½ (1 + α cos θ)"}?`,
        right: ratio ? { value: (1 + alpha) / 2, why: `Straight above only |a|² counts, and straight below only |b|². So |a|² is ${num(n1)} out of ${num(n1 + n2)}.` } : { value: alpha, why: `The count goes as 1 + α above and as 1 − α below. So α = (${num(n1)} − ${num(n2)}) / (${num(n1)} + ${num(n2)}) = ${num(alpha)}.` },
        wrong: ratio ? [
          { value: alpha, why: "That's α, the difference of the two shares.", mistake: "stopped-early", work: [`(${num(n1)} − ${num(n2)}) / ${num(n1 + n2)} = ${num(alpha)}`] },
          { value: (1 - alpha) / 2, why: "That's |b|², the share for flying against the spin.", mistake: "lost-direction", work: [`${num(n2)} / ${num(n1 + n2)} = ${num((1 - alpha) / 2)}`] },
          { value: n1 / n2, why: "That's how many times as many fly up as down. For a share you compare with all of them.", mistake: "one-part-only", work: [`${num(n1)} / ${num(n2)} = ${num(n1 / n2)}`] },
        ] : [
          { value: (1 + alpha) / 2, why: "That's |a|², the share that flies along the spin. α is the difference of the two shares.", mistake: "stopped-early", work: [`${num(n1)} / ${num(n1 + n2)} = ${num((1 + alpha) / 2)}`] },
          { value: -alpha, why: "The sign is reversed. If there are more above than below, α is above zero.", mistake: "lost-direction", work: [`(${num(n2)} − ${num(n1)}) / ${num(n1 + n2)} = ${num(-alpha)}`] },
          { value: (n1 - n2) / n1, why: "You compared the difference with the upper counter alone. You have to compare it with both together.", mistake: "one-part-only", work: [`(${num(n1)} − ${num(n2)}) / ${num(n1)} = ${num((n1 - n2) / n1)}`] },
        ],
        typed: { unit: "", hint: `Straight above, cos θ is 1, and straight below it's −1. ${ratio ? "Which of the two shares counts at which counter?" : "What do the difference and the sum of the two counts tell you?"}` },
        solution: ["Straight above, cos θ is 1, so the count goes as 1 + α. Straight below it's −1, so the count goes as 1 − α.", `The difference is ${num(n1)} − ${num(n2)} = ${num(n1 - n2)}. That goes with (1 + α) − (1 − α) = 2α.`, `The sum is ${num(n1)} + ${num(n2)} = ${num(n1 + n2)}. That goes with (1 + α) + (1 − α) = 2.`, ratio ? `α = ${num(alpha)}, and |a|² = (1 + α)/2 = ${num((1 + alpha) / 2)}.` : `α = ${num(n1 - n2)} / ${num(n1 + n2)} = ${num(alpha)}.`],
        sense: "If the force respected the mirror, both counters would show the same number.",
        proof: () => solve((s) => countAt(s, 0) * n2 - countAt(s, 180) * n1, 0, 1) * (ratio ? 1 : 2) - (ratio ? 0 : 1),
      };
    }
    const A = r.pick([0.95, 0.9, 0.875, 0.8, 0.75, 0.7, 0.6, 0.3, 0.25, 0.2]), alpha = round(2 * A - 1, 4), [t1, t2] = r.pick([[0, 60], [0, 90], [0, 120], [60, 120], [60, 180], [90, 180], [45, 135], [30, 150], [0, 180], [90, 120]] as const), c1 = cosine(t1), c2 = cosine(t2), ratio = (1 + alpha * c1) / (1 + alpha * c2);
    if (Math.abs(ratio - 1) < 0.08) return null;
    const show = (c: number) => (c === 0 ? "1" : `1 ${plus(alpha * c)}`);
    return {
      question: `${A === 0.875 ? "Λ particles" : who}, all with their spins up, break up with |a|² = ${A} and |b|² = ${num(round(1 - A, 4))}. How many times as many protons does a counter at ${t1}° to the spin catch as an equal counter at ${t2}°?`,
      right: { value: ratio, why: `α is ${num(alpha)}, and the counts go as 1 + α cos θ. That's ${num(1 + alpha * c1, 4)} at ${t1}° and ${num(1 + alpha * c2, 4)} at ${t2}°, so the ratio is ${num(ratio)}.` },
      wrong: [
        { value: 1 / ratio, why: `The fraction is upside down. The count at ${t1}° belongs on top.`, mistake: "upside-down", work: [`${num(1 + alpha * c2, 4)} / ${num(1 + alpha * c1, 4)} = ${num(1 / ratio)}`] },
        { value: (1 - alpha * c1) / (1 - alpha * c2), why: "You used the wrong sign for α, as if the protons preferred the other side.", mistake: "lost-direction", work: [`${num(1 - alpha * c1, 4)} / ${num(1 - alpha * c2, 4)} = ${num((1 - alpha * c1) / (1 - alpha * c2))}`] },
        { value: (1 + alpha * Math.cos((t1 * Math.PI) / 360)) / (1 + alpha * Math.cos((t2 * Math.PI) / 360)), why: "You put half the angle into the cosine. This form has no half angles anymore, only cos θ.", mistake: "one-angle-for-another", work: [`cos ${num(t1 / 2)}° and cos ${num(t2 / 2)}° in place of cos ${t1}° and cos ${t2}°`, `${num(1 + alpha * Math.cos((t1 * Math.PI) / 360), 4)} / ${num(1 + alpha * Math.cos((t2 * Math.PI) / 360), 4)} = ${num((1 + alpha * Math.cos((t1 * Math.PI) / 360)) / (1 + alpha * Math.cos((t2 * Math.PI) / 360)))}`] },
        { value: 1, why: "That would be true if the force respected the mirror. But here |a|² and |b|² are different.", mistake: "equal-shares", work: ["the same number everywhere"] },
      ],
      typed: { unit: "times", hint: "First find α = |a|² − |b|². The counts go as 1 + α cos θ. What is that at each of the two angles?" },
      solution: [`α = ${A} − ${num(round(1 - A, 4))} = ${num(alpha)}.`, `At ${t1}°, cos θ = ${num(c1)}, so we get ${show(c1)} = ${num(1 + alpha * c1, 4)}.`, `At ${t2}°, cos θ = ${num(c2)}, so we get ${show(c2)} = ${num(1 + alpha * c2, 4)}.`, `The ratio is ${num(1 + alpha * c1, 4)} / ${num(1 + alpha * c2, 4)} = ${num(ratio)}.`],
      sense: ratio > 1 ? "It's more than one, so the first counter is closer to the side that the protons prefer." : "It's less than one, so the second counter is closer to the side that the protons prefer.",
      proof: () => countAt(A, t1) / countAt(A, t2),
    };
  }
  if (r.chance(0.5)) {
    const alpha = r.pick([0.75, 0.6, 0.5, 0.4, 0.8, 0.9, 0.3, -0.2, -0.4, -0.5, -0.6, -0.8, 1, -1]), N = r.pick([1000, 2000, 4000, 5000, 8000, 10000]), above = r.chance(0.6), share = 0.5 + ((above ? 1 : -1) * alpha) / 4, side = above ? "upper" : "lower";
    return {
      question: `${num(N)} ${alpha === 0.75 ? "Λ particles" : "particles of spin one half"}, all with their spins up, break up with α = ${num(alpha)}. How many of the protons fly into the ${side} half of all directions? (The average of cos θ is ½ over the upper half and −½ over the lower half.)`,
      right: { value: N * share, why: `The upper half gets ½ (1 + α/2), and the lower half ½ (1 − α/2). Here that's ${num(share)} of ${num(N)}, so ${num(N * share)}.` },
      wrong: [
        { value: (N * (1 + (above ? 1 : -1) * alpha)) / 2, why: "That would be right if they all flew straight up or straight down. Most of them fly at an angle, where the difference is smaller.", mistake: "one-part-only", work: [`½ (1 ${plus((above ? 1 : -1) * alpha)}) × ${num(N)} = ${num((N * (1 + (above ? 1 : -1) * alpha)) / 2)}`] },
        { value: N * (1 - share), why: `That's the ${above ? "lower" : "upper"} half.`, mistake: "lost-direction", work: [`${num(1 - share)} × ${num(N)} = ${num(N * (1 - share))}`] },
        { value: N / 2, why: "Half and half is right only for α = 0, when the force respects the mirror.", mistake: "equal-shares", work: [`${num(N)} / 2 = ${num(N / 2)}`] },
        { value: N * (1 + ((above ? 1 : -1) * alpha) / 2), why: "The factor ½ in front is missing. Without it, the two halves together would get twice as many protons as there are.", mistake: "lost-factor", work: [`(1 ${plus(((above ? 1 : -1) * alpha) / 2)}) × ${num(N)} = ${num(N * (1 + ((above ? 1 : -1) * alpha) / 2))}`] },
      ].filter((x) => x.value > 1),
      typed: { unit: "protons", hint: "An even spread gives one half. How much does α change that, if cos θ is ½ on average?" },
      solution: ["In each direction the count goes as 1 + α cos θ.", `Over the ${side} half, cos θ is ${above ? "" : "−"}½ on average, so the average of 1 + α cos θ is 1 ${plus(((above ? 1 : -1) * alpha) / 2)} = ${num(1 + ((above ? 1 : -1) * alpha) / 2)}.`, `The ${side} half is half of all directions, so its share is ½ × ${num(1 + ((above ? 1 : -1) * alpha) / 2)} = ${num(share)}.`, `That makes ${num(share)} × ${num(N)} = ${num(N * share)} protons.`],
      sense: "Experiments often count whole halves like this, because it doesn't waste any protons. The price is that only half of the lopsidedness shows.",
      // Another way: cut the sphere into thin rings and count how many fall on each.
      proof: () => { const ring = (t: number) => (countAt((1 + alpha) / 2, (t * 180) / Math.PI) * Math.sin(t)); const whole = area(ring, 0, Math.PI, 120), part = above ? area(ring, 0, Math.PI / 2, 120) : area(ring, Math.PI / 2, Math.PI, 120); return (N * part) / whole; },
    };
  }
  const alpha = r.pick([0.75, 0.75, 0.6, 0.8, -0.4, -0.6, 0.5]), line = r.pick([95, 90, 80, 75, 70, 60]), seen = round(((2 * line - 100) / 100) * alpha, 4), wantTrue = r.chance(0.5);
  if (wantTrue) return {
    question: `In a beam of particles of spin one half, ${line} percent have their spins up and the rest have them down. Counters above and below catch protons as if α were ${num(seen)}. How large is α really, for particles that are all lined up?`,
    right: { text: num(alpha), value: alpha, why: `The ${100 - line} percent that point down work against the others, so only ${2 * line - 100} percent of α shows. That gives ${num(seen)} / ${num((2 * line - 100) / 100)} = ${num(alpha)}.` },
    wrong: [
      { text: num((seen * 100) / line), value: (seen * 100) / line, why: `You left out what the ${100 - line} percent with their spins down do. They don't just add nothing, they send protons the other way.`, mistake: "one-part-only", work: [`${num(seen)} / ${num(line / 100)} = ${num((seen * 100) / line)}`] },
      { text: num(seen * ((2 * line - 100) / 100)), value: seen * ((2 * line - 100) / 100), why: "You multiplied. But what you see is less than the real thing, so the true α must be larger in size.", mistake: "upside-down", work: [`${num(seen)} × ${num((2 * line - 100) / 100)} = ${num(seen * ((2 * line - 100) / 100))}`] },
      { text: num(seen), value: seen, why: "That's what the poorly lined up beam shows. The question is about particles that all point the same way.", mistake: "average-for-each", work: [`α = ${num(seen)}`] },
    ],
    solution: ["A particle with its spin up sends out protons as 1 + α cos θ, and one with its spin down as 1 − α cos θ.", `Together that's ${num(line / 100)} × (1 + α cos θ) + ${num((100 - line) / 100)} × (1 − α cos θ) = 1 + ${num((2 * line - 100) / 100)} α cos θ.`, `So what you see is ${num((2 * line - 100) / 100)} α = ${num(seen)}.`, `That gives α = ${num(seen)} / ${num((2 * line - 100) / 100)} = ${num(alpha)}.`],
    sense: "With half up and half down, nothing would show at all. That's why you need a beam that's lined up from birth.",
    proof: () => { const p = line / 100, mix = (s: number, t: number) => p * countAt(s, t) + (1 - p) * countAt(s, 180 - t); return 2 * solve((s) => (mix(s, 0) - mix(s, 180)) / (mix(s, 0) + mix(s, 180)) - seen, 0, 1) - 1; },
  };
  const th = r.pick([0, 60, 120, 180]), c = cosine(th), P = 0.5 * (1 + seen * c);
  return {
    question: `Particles of spin one half break up with α = ${num(alpha)}. In a beam, only ${line} percent have their spins up, and the rest point down. How large is P(θ) at θ = ${th}°, measured from straight up? (An even spread is 0.5.)`,
    right: { value: P, why: `Only ${line} − ${100 - line} = ${2 * line - 100} percent of the lopsidedness is left: ½ (1 + ${num((2 * line - 100) / 100)} × ${alpha < 0 ? `(${num(alpha)})` : num(alpha)} × ${c < 0 ? `(${num(c)})` : num(c)}) = ${num(P)}.` },
    wrong: [
      { value: 0.5 * (1 + alpha * c), why: `That's for particles that all point up. Here ${100 - line} percent point down and send their protons the other way.`, mistake: "one-part-only", work: [`½ (1 + ${alpha < 0 ? `(${num(alpha)})` : num(alpha)} × ${c < 0 ? `(${num(c)})` : num(c)}) = ${num(0.5 * (1 + alpha * c))}`] },
      { value: 1 + seen * c, why: "The factor ½ in front is missing.", mistake: "lost-factor", work: [`1 ${plus(seen * c)} = ${num(1 + seen * c)}`] },
      { value: 0.5 * (1 - seen * c), why: "The sign got lost. Check which side of the beam this angle is on.", mistake: "lost-direction", work: [`½ (1 ${plus(-seen * c)}) = ${num(0.5 * (1 - seen * c))}`] },
      { value: 0.5, why: "For an even spread you'd need as many spins down as up. Here more of them point up.", mistake: "equal-shares", work: ["up and down cancel: 0.5"] },
    ],
    typed: { unit: "", hint: "Work out P for a particle with its spin up and for one with its spin down. Then mix them in the right proportion." },
    solution: [`With spin up we get ½ (1 + α cos θ) = ½ (1 ${plus(alpha * c)}) = ${num(0.5 * (1 + alpha * c))}.`, `With spin down everything is reversed, so we get ½ (1 − α cos θ) = ${num(0.5 * (1 - alpha * c))}.`, `They're different particles, so we add chances: ${num(line / 100)} × ${num(0.5 * (1 + alpha * c))} + ${num((100 - line) / 100)} × ${num(0.5 * (1 - alpha * c))} = ${num(P)}.`],
    sense: "A poorly lined up beam makes every decay look more even than it is.",
    proof: () => (line / 100) * countAt((1 + alpha) / 2, th) + ((100 - line) / 100) * countAt((1 + alpha) / 2, 180 - th),
  };
};

const lambdaAngles: Idea = {
  id: "lambda-angles", name: "One number for all angles",
  spot: "Particles with a known spin break up, and protons are counted at an angle to the spin. You'll see the letters a, b, α and the angle θ.",
  teach: [
    "Imagine a lawn sprinkler that sprays more water to the front than to the back. Normally you'd have to measure all the way around to know its pattern. For a particle of spin one half you don't. Its spin has only two answers along any axis, up or down, and that leaves only one kind of pattern: an even spread plus something that goes as cos θ.",
    "To see why, take the axis along which the proton flies. Along it, the spin is up with the chance cos²(θ/2) and down with the chance sin²(θ/2). If it's up, the proton is flying along the spin, and that goes with |a|². If it's down, the proton is flying against it, with |b|². You can tell the two apart by the proton's spin, so you add the chances.",
    "Say |a|² = 0.8 and |b|² = 0.2. Then you get 0.8 straight along the spin, 0.2 straight against it, and 0.5, halfway between, off to the side. From one end to the other it follows a cosine. The difference 0.8 − 0.2 = 0.6 is called α.",
    "What about the mirror? In a mirror on the floor the spin arrow stays up, but protons flying up become protons flying down. If the force respected the mirror, both would be equally common, and α would be zero. For the Λ it's about 0.75.",
  ],
  see: {
    demo: { plot: "lambdadecay" },
    guess: "Where do you have to set the share |a|² to get the mirror image of the measured curve, with the slope going the other way? And is there a setting where the curve is its own mirror image?",
    saw: "At 12.5 percent the curve slopes the other way, with α = −0.75. That's how the Λ would behave in a mirror-image world. Only at 50 percent is the curve its own mirror image, flat, with α = 0. The real Λ is far from that, at about 87.5 percent.",
  },
  plan: [
    "α = |a|² − |b|², with |a|² + |b|² = 1.",
    "P(θ) = ½ (1 + α cos θ), where θ is the whole angle between the flight and the spin.",
    "For two counters, compare 1 + α cos θ at the two angles.",
    "Check that the spins really are all lined up. If they aren't, the ones that point down work against the others.",
  ],
  say: {
    ask: "How can counting protons above and below tell you whether nature respects the mirror?",
    points: ["All the spins point up", "In a mirror on the floor the spin arrow stays up, because the rotation looks the same", "Protons that fly up fly down in the mirror", "If the mirror image were just as common, both counts would be equal, and they aren't"],
    model: "I line up the spins so that they all point up. In a mirror lying on the floor the rotation looks the same, so the spin still points up. But a proton that flies up flies down in the mirror. If nature respected the mirror, both pictures would be equally common, and I'd count as many above as below. I actually count seven times as many above. So the force behind this can tell the two apart.",
  },
  step: "At any angle",
  before: { lesson: "spin-half", what: "the amplitudes cos(θ/2) and sin(θ/2) for a spin seen from a tilted axis" },
  make: angleProblems,
};

// ---------- Two pieces from rest ----------

const PAIRS_OF_LIGHT = [["A neutral pion", 135], ["An η meson", 548], ["A Higgs particle", 125000], ["An η′ meson", 958], ["An electron and a positron that have just met", 1.022], ["An η_c meson", 2984]] as const;
/** Alpha decays and fusions from rest: name, light piece and its mass number, heavy piece and its mass number, energy in MeV. */
const SPLITS = [
  ["A nucleus of polonium-210 at rest", "helium nucleus", 4, "lead nucleus", 206, 5.41], ["A nucleus of radium-226 at rest", "helium nucleus", 4, "radon nucleus", 222, 4.87], ["A nucleus of uranium-238 at rest", "helium nucleus", 4, "thorium nucleus", 234, 4.27],
  ["A nucleus of radon-222 at rest", "helium nucleus", 4, "polonium nucleus", 218, 5.59], ["A nucleus of americium-241 at rest", "helium nucleus", 4, "neptunium nucleus", 237, 5.64], ["A nucleus of thorium-232 at rest", "helium nucleus", 4, "radium nucleus", 228, 4.08],
  ["A nucleus of plutonium-239 at rest", "helium nucleus", 4, "uranium nucleus", 235, 5.24], ["A nucleus of polonium-212 at rest", "helium nucleus", 4, "lead nucleus", 208, 8.95], ["A nucleus of bismuth-212 at rest", "helium nucleus", 4, "thallium nucleus", 208, 6.21], ["A nucleus of curium-244 at rest", "helium nucleus", 4, "plutonium nucleus", 240, 5.9],
  ["A deuterium and a tritium nucleus fuse almost at rest and", "neutron", 1, "helium nucleus", 4, 17.6],
  ["Two deuterium nuclei fuse almost at rest and", "neutron", 1, "helium-3 nucleus", 3, 3.27], ["Two deuterium nuclei fuse almost at rest and", "proton", 1, "tritium nucleus", 3, 4.03], ["A lithium-6 nucleus that has just caught a slow neutron", "tritium nucleus", 3, "helium nucleus", 4, 4.78], ["A boron-10 nucleus that has just caught a slow neutron", "lithium-7 nucleus", 7, "helium nucleus", 4, 2.31],
] as const;
/** Nuclei and atoms at rest that send out one photon: name, energy at rest in MeV, energy of the photon in MeV, and as text. */
const SENDERS = [["An iron-57 nucleus", 53020, 0.0144, "0.0144 MeV"], ["A technetium-99 nucleus", 92100, 0.14, "0.14 MeV"], ["A nickel-60 nucleus", 55810, 1.33, "1.33 MeV"], ["A barium-137 nucleus", 127500, 0.662, "0.662 MeV"], ["A carbon-12 nucleus", 11175, 4.44, "4.44 MeV"], ["A sodium-23 nucleus", 21410, 0.44, "0.44 MeV"], ["A cesium-133 nucleus", 123800, 0.081, "0.081 MeV"], ["A tin-119 nucleus", 110700, 0.0239, "0.0239 MeV"], ["An oxygen-16 nucleus", 14895, 6.13, "6.13 MeV"], ["A lead-208 nucleus", 193700, 2.61, "2.61 MeV"]] as const;
/** Decays into two pieces, with the energies at rest in MeV. */
const DECAYS = [
  ["Λ", 1115.7, "proton", 938.3, "pion", 139.6], ["Λ", 1115.7, "neutron", 939.6, "neutral pion", 135], ["positive pion", 139.6, "muon", 105.7, "neutrino", 0], ["K⁺ meson", 493.7, "muon", 105.7, "neutrino", 0], ["K⁺ meson", 493.7, "charged pion", 139.6, "neutral pion", 135],
  ["Σ⁰", 1192.6, "Λ", 1115.7, "photon", 0], ["Ξ⁻", 1321.7, "Λ", 1115.7, "pion", 139.6], ["Σ⁺", 1189.4, "proton", 938.3, "neutral pion", 135], ["Σ⁻", 1197.4, "neutron", 939.6, "pion", 139.6], ["Ω⁻", 1672.5, "Λ", 1115.7, "K meson", 493.7], ["D⁰ meson", 1864.8, "K meson", 493.7, "pion", 139.6],
] as const;
/** The momentum (times c) at which the energies of the two pieces add up, found by trying. */
const backToBack = (M: number, m1: number, m2: number) => solve((p) => Math.hypot(p, m1) + Math.hypot(p, m2) - M, 0, M);

const pieceProblems = (r: Random, level: Level): Made | null => {
  if (level === 1) {
    if (r.chance(0.4)) {
      const [who, M] = r.pick(PAIRS_OF_LIGHT), E = M / 2, verb = who.startsWith("An electron and") ? "have" : "has";
      const asked = r.chance(0.5);
      return {
        question: asked ? `${who} ${verb} ${num(M)} MeV of energy at rest and ${verb === "have" ? "turn" : "turns"} into two photons. How much energy does each photon have, in MeV?` : `Something at rest turns into two photons. One of them is caught, and it has ${num(E)} MeV. How much energy, in MeV, did the thing have at rest?`,
        right: asked ? { value: E, why: `The two fly off back to back with equal momentum. For light that means equal energy, so each has ${num(M)} / 2 = ${num(E)} MeV.` } : { value: M, why: `The other photon flies the opposite way with the same momentum, and so with the same energy. Together that's 2 × ${num(E)} = ${num(M)} MeV.` },
        wrong: asked ? [
          { value: M, why: "They can't both have all of the energy. They have to share it.", mistake: "one-part-only", work: [`one photon takes it all: ${num(M)}`] },
          { value: 2 * M, why: "You multiplied. Two photons together have what was there before, and no more.", mistake: "upside-down", work: [`2 × ${num(M)} = ${num(2 * M)}`] },
          { value: M / 4, why: "You divided by 2 once too often.", mistake: "lost-factor", work: [`${num(M)} / 4 = ${num(M / 4)}`] },
        ] : [
          { value: E, why: "You forgot the other photon, which took just as much.", mistake: "one-part-only", work: [`one photon: ${num(E)}`] },
          { value: E / 2, why: "You divided. The thing had the energy of both photons together.", mistake: "upside-down", work: [`${num(E)} / 2 = ${num(E / 2)}`] },
          { value: 4 * E, why: "There are two photons, so it's twice the energy of one, not four times.", mistake: "lost-factor", work: [`4 × ${num(E)} = ${num(4 * E)}`] },
        ],
        typed: { unit: "MeV", hint: "The momentum was zero before. What does that tell you about the momentum of each photon, and so about their energies?" },
        solution: ["At rest the momentum is zero, so the two photons have equal and opposite momentum.", "The momentum of light is its energy divided by c, so equal momentum means equal energy.", asked ? `Each one gets half, which is ${num(E)} MeV.` : `So the thing had 2 × ${num(E)} = ${num(M)} MeV.`],
        sense: "This is true for any force, as long as it acts the same way everywhere.",
        proof: () => { const p = backToBack(M, 0, 0); return asked ? p : 2 * p; },
      };
    }
    const [story, m1, m2, vs, a, b] = r.pick([
      ["Two skaters stand still on smooth ice and push off from each other", [40, 50, 60], [70, 75, 80, 90], [1, 1.5, 2, 3], "The lighter one", "the heavier one"],
      ["A cannon on wheels is standing still and fires a ball", [2, 4, 5], [400, 500, 800], [80, 100, 120, 150], "The ball", "the cannon"],
      ["A probe floats at rest and uses a spring to push off an empty tank", [50, 80, 100], [400, 600, 1000], [1, 2, 3, 5], "The tank", "the probe"],
      ["A person sits in a boat at rest and throws a heavy bag straight back", [5, 8, 10], [120, 150, 200], [3, 4, 5, 6], "The bag", "the boat with the person"],
    ] as const), m = r.pick(m1 as readonly number[]), M = r.pick(m2 as readonly number[]), v = r.pick(vs as readonly number[]), V = (m * v) / M;
    return {
      question: `${story}. ${a} has a mass of ${m} kg and moves away at ${v} m/s, and ${b} has a mass of ${num(M)} kg. How fast does ${b} move, in m/s? Ignore friction.`,
      right: { value: V, why: `The two have equal and opposite momentum: ${m} × ${v} = ${num(m * v)} = ${num(M)} × speed. So it's ${num(V)} m/s, the other way.` },
      wrong: [
        { value: v, why: "It's the momentum that's equal, not the speed. The heavy one moves more slowly.", mistake: "equal-shares", work: [`both ${v} m/s`] },
        { value: (M * v) / m, why: "You switched the masses. That would make the heavy one the fast one.", mistake: "upside-down", work: [`${num(M)} × ${v} / ${m} = ${num((M * v) / m)}`] },
        { value: (m * v) / (m + M), why: "You divided the momentum by both masses together. But the second one carries just as much momentum as the first, only the other way, so only its own mass counts.", mistake: "one-part-only", work: [`${num(m * v)} / (${m} + ${num(M)}) = ${num((m * v) / (m + M))}`] },
      ],
      typed: { unit: "m/s", hint: "The momentum was zero before, so it's zero afterward. What does the momentum of the other one have to be?" },
      solution: ["Nothing moves before, so the momentum is zero. Nothing outside pushes, so it stays zero.", `${a} carries ${m} × ${v} = ${num(m * v)} kg·m/s one way.`, `So ${b} carries ${num(m * v)} the other way, and ${num(m * v)} / ${num(M)} = ${num(V)} m/s.`],
      sense: `With ${num(M / m)} times the mass, it has 1/${num(M / m)} of the speed.`,
      // Another way: many small pushes, equal and opposite, until the first one has its speed.
      proof: () => { let a1 = 0, b1 = 0; const push = (m * v) / 5000; for (let i = 0; i < 5000; i++) { a1 += push / m; b1 -= push / M; } return (Math.abs(b1) * v) / a1; },
    };
  }
  if (level === 2) {
    if (r.chance(0.6)) {
      const [who, light, m, heavy, M, Q] = r.pick(SPLITS), wantHeavy = r.chance(0.6), Eh = (Q * m) / (m + M), El = (Q * M) / (m + M), E = wantHeavy ? Eh : El, name = wantHeavy ? heavy : light, mine = wantHeavy ? M : m, other = wantHeavy ? m : M, start = who.endsWith(" and") ? `${who} become` : `${who} breaks up into`;
      return {
        question: `${start} ${an(light)} and ${an(heavy)}, with ${m} and ${M} units of mass. This releases ${Q} MeV of energy of motion. How much of it does the ${name} get, in MeV? (The speeds are far below the speed of light, so you can use p²/2m.)`,
        right: { value: E, why: `Both have the same momentum p, and the energy is p²/2m. So the energy is shared in the ratio 1/${m} to 1/${M}, and the ${name} gets ${other}/${m + M} of ${Q} MeV.` },
        wrong: [
          { value: Q / 2, why: "They get equal momentum, not equal energy. With the same momentum, the lighter one is faster and has more energy.", mistake: "equal-shares", work: [`${Q} / 2 = ${num(Q / 2)}`] },
          { value: wantHeavy ? El : Eh, why: `That's the share of the ${wantHeavy ? light : heavy}. The heavier piece gets less.`, mistake: "upside-down", work: [`${mine} / ${m + M} × ${Q} = ${num(wantHeavy ? El : Eh)}`] },
          { value: Q, why: "The other piece takes part of it. If one had all the energy, the other would be at rest, and the momentum wouldn't cancel.", mistake: "one-part-only", work: [`all ${Q} MeV for the ${name}`] },
        ],
        typed: { unit: "MeV", hint: "The two have equal and opposite momentum, and energy of motion is p²/2m. Which one gets more, the light one or the heavy one?" },
        solution: ["The momentum was zero before, so the two fly off back to back with equal momentum p.", "Energy of motion is p²/2m, so for the same p, a smaller mass means more energy.", `The energies are in the ratio 1/${m} to 1/${M}, which is the same as ${M} to ${m}. That's ${m + M} parts altogether.`, `The ${name} gets ${other} of the ${m + M} parts: ${other} / ${m + M} × ${Q} = ${num(E)} MeV.`],
        sense: "The energy is shared like this every time, so the pieces always come out with the same energies. You can even use them to identify the nucleus.",
        proof: () => { const p = solve((x) => (x * x) / (2 * m) + (x * x) / (2 * M) - Q, 0, 400); return (p * p) / (2 * mine); },
      };
    }
    if (r.chance(0.5)) {
      const [who, light, m, heavy, M, Q] = r.pick(SPLITS), El = round((Q * M) / (m + M), 3), Eh = (El * m) / M, start = who.endsWith(" and") ? `${who} become` : `${who} breaks up into`;
      return {
        question: `${start} ${an(light)} and ${an(heavy)}, with ${m} and ${M} units of mass. The ${light} is caught with ${num(El)} MeV of energy of motion. How much does the ${heavy} have, in MeV? (The speeds are far below the speed of light.)`,
        right: { value: Eh, why: `The momentum is the same for both, and the energy is p²/2m. So the ${heavy} has ${m}/${M} of the other one's energy: ${num(El)} × ${m} / ${M} = ${num(Eh)} MeV.` },
        wrong: [
          { value: El, why: "It's the momentum that's equal, not the energy. For the same momentum, a heavier piece has less energy.", mistake: "equal-shares", work: [`both ${num(El)} MeV`] },
          { value: (El * M) / m, why: "You switched the masses. With the same momentum, the heavier piece is slower and has less energy.", mistake: "upside-down", work: [`${num(El)} × ${M} / ${m} = ${num((El * M) / m)}`] },
          { value: El * (m / M) ** 2, why: "The mass ratio went in twice. The lower speed does count twice, because it's squared, but the larger mass makes up for one of those.", mistake: "lost-factor", work: [`${num(El)} × (${m} / ${M})² = ${num(El * (m / M) ** 2)}`] },
        ],
        typed: { unit: "MeV", hint: "Write the energy of motion as p²/2m. The p is the same for both." },
        solution: ["The momentum was zero before, so both pieces have the same momentum p, in opposite directions.", `Energy of motion is p²/2m. The ${heavy} has ${num(M / m)} times the mass, so it has ${m}/${M} of the energy.`, `That gives ${num(El)} × ${m} / ${M} = ${num(Eh)} MeV.`],
        sense: M / m > 20 ? "That's only a little, but in a crystal it's enough to knock the nucleus out of its place." : "The two pieces aren't so different in mass, so the heavier one gets a good part of the energy too.",
        proof: () => { const p = Math.sqrt(2 * m * El), v = p / M; let work = 0; for (let i = 0; i < 1000; i++) work += (M * ((i + 0.5) / 1000) * v * v) / 1000; return work; },
      };
    }
    const [who, M, E, text] = r.pick(SENDERS), v = (E / M) * 3e8, shown = v >= 1000 ? v / 1000 : v, unit = v >= 1000 ? "km/s" : "m/s", scale = v >= 1000 ? 1000 : 1, light = v >= 1000 ? "300,000 km/s" : "3 × 10⁸ m/s";
    return {
      question: `${who} at rest sends out a photon of ${text}. The rest energy of the nucleus is ${num(M)} MeV. How fast does the nucleus recoil, in ${unit}? (Light travels at 300,000 km/s. The momentum of light is its energy ÷ c, and that of the nucleus is its rest energy ÷ c² times its speed.)`,
      right: { value: shown, why: `The momentum is the same for both, so ${num(E)} / c = ${num(M)} / c² × v. That gives v/c = ${num(E)} / ${num(M)} = ${num(E / M)}, and v = ${num(shown)} ${unit}.` },
      wrong: [
        { value: shown / 2, why: "The 2 belongs to an energy of motion, ½ m v². Here you're comparing two momenta, and there's no 2 in those.", mistake: "lost-factor", work: [`${num(E / M)} / 2 × ${light} = ${num(shown / 2)} ${unit}`] },
        { value: (Math.sqrt((2 * E) / M) * 3e8) / scale, why: "You gave the nucleus as much energy as the photon. It gets the same momentum, but with its large mass that's very little energy.", mistake: "equal-shares", work: [`½ m v² = ${num(E)} MeV`, `v = √(2 × ${num(E / M)}) × ${light} = ${num((Math.sqrt((2 * E) / M) * 3e8) / scale)} ${unit}`] },
        { value: E / M, why: "That's the speed as a fraction of the speed of light.", mistake: "stopped-early", work: [`${num(E)} / ${num(M)} = ${num(E / M)}`] },
      ],
      typed: { unit, hint: "The two have equal and opposite momentum. Set the two expressions equal, and one c cancels." },
      solution: ["At rest the momentum is zero, so the photon and the nucleus get equal and opposite momentum.", `The photon has ${num(E)} MeV / c, and the nucleus has ${num(M)} MeV / c² × v.`, `So v / c = ${num(E)} / ${num(M)} = ${num(E / M)}.`, `v = ${num(E / M)} × ${light} = ${num(shown)} ${unit}.`],
      sense: "That's tiny compared with the speed of light. And yet you can measure it, because it shifts the energy of the photon a little.",
      proof: () => { const J = 1.602e-13, c = 3e8, mass = (M * J) / c ** 2; let p = 0; for (let i = 0; i < 1000; i++) p += (E * J) / c / 1000; return p / mass / scale; },
    };
  }
  const [who, M, n1, m1, n2, m2] = r.pick(DECAYS), kind = r.int(0, 2), light = m2 < m1;
  // The momentum is worked out on the lighter piece, where no large numbers cancel.
  const first = kind === 2 ? !light : r.chance(0.5), [name, mine, otherName, other] = first ? [n1, m1, n2, m2] : [n2, m2, n1, m1];
  const squares = mine * mine - other * other, diff = squares / M, E = (M + diff) / 2, p = Math.sqrt(E * E - mine * mine), motion = E - mine, free = round(M - m1 - m2, 5);
  if (kind === 1 && (mine === 0 || motion < 3)) return null;
  const value = kind === 0 ? E : kind === 1 ? motion : p, unit = kind === 2 ? "MeV/c" : "MeV", exact = (x: number) => num(x, 6);
  const goal = kind === 0 ? `the whole energy of the ${name}` : kind === 1 ? `the energy of motion of the ${name}` : "the momentum of each of the two pieces";
  return {
    question: `${who.startsWith("Ω") ? "An" : "A"} ${who} at rest has ${num(M)} MeV. It breaks up into ${an(n1)} and ${an(n2)}. The rest energy of the ${n1} is ${num(m1)} MeV, and that of the ${n2} is ${m2 === 0 ? "practically zero" : `${num(m2)} MeV`}. How large is ${goal}, in ${unit}? (Energy² = momentum² c² + rest energy².)`,
    right: { value, why: `The two energies add up to ${num(M)}. Because the momentum is the same for both, they differ by (${num(mine)}² − ${num(other)}²) / ${num(M)} = ${exact(diff)}. So the ${name} has ${exact(E)} MeV${kind === 1 ? `, and ${num(motion, 4)} of that is motion` : kind === 2 ? `, and its momentum is ${mine === 0 ? "the same number" : `√(${exact(E)}² − ${num(mine)}²) = ${num(p, 4)}`}` : ""}.` },
    wrong: [
      ...(kind === 1 ? [{ value: free / 2, why: "You split the free energy equally. But it's the momentum that's equal, and then the lighter piece gets more energy of motion.", mistake: "equal-shares", work: [`${num(M)} − ${num(m1)} − ${num(m2)} = ${num(free)}`, `half of it: ${num(free / 2)}`] }, { value: free, why: `That's the energy of motion of both together. The ${otherName} has part of it.`, mistake: "one-part-only", work: [`${num(M)} − ${num(m1)} − ${num(m2)} = ${num(free)}`] }, { value: E, why: `That's the whole energy of the ${name}. It still includes its rest energy of ${num(mine)} MeV.`, mistake: "stopped-early", work: [`(${num(M)} ${plus(diff, 6)}) / 2 = ${exact(E)}`] }] : []),
      ...(kind === 0 ? [{ value: M / 2, why: "Half and half is right only for two equal pieces. These two have different masses.", mistake: "equal-shares", work: [`${num(M)} / 2 = ${num(M / 2)}`] }, { value: M - other, why: `You left the ${otherName} at rest. But it has to fly off the other way, and that takes energy.`, mistake: "one-part-only", work: [`${num(M)} − ${num(other)} = ${num(round(M - other, 6))}`] }, { value: (M - diff) / 2, why: `That's the energy of the ${otherName}.`, mistake: "lost-direction", work: [`(${num(M)} ${plus(-diff, 6)}) / 2 = ${exact((M - diff) / 2)}`] }] : []),
      ...(kind === 2 ? [{ value: E, why: "That's its whole energy. For something with a mass, the momentum is less than that.", mistake: "stopped-early", work: [`(${num(M)} ${plus(diff, 6)}) / 2 = ${exact(E)}`] }, { value: M / 2, why: "That would be the momentum of each of two photons. Here part of the energy is in the masses.", mistake: "equal-shares", work: [`${num(M)} / 2 = ${num(M / 2)}`] }, { value: free, why: "That's the free energy. The pieces share it as energy of motion, and it isn't a momentum.", mistake: "one-part-only", work: [`${num(M)} − ${num(m1)} − ${num(m2)} = ${num(free)}`] }] : []),
    ],
    typed: { unit, hint: "Call the energies E₁ and E₂. You know their sum. Both have the same momentum, so E₁² − E₂² is the difference of the squares of the rest energies." },
    solution: [
      `The energies add up: E₁ + E₂ = ${num(M)} MeV, with E₁ for the ${name}${kind === 2 ? ", the lighter piece" : ""}.`,
      `Both have the same momentum p, so E₁² − E₂² = ${num(mine)}² − ${num(other)}² = ${exact(squares)}.`,
      `E₁² − E₂² is (E₁ + E₂)(E₁ − E₂). So E₁ − E₂ = ${exact(squares)} / ${num(M)} = ${exact(diff)}.`,
      `Add the two equations and take half: E₁ = (${num(M)} ${plus(diff, 6)}) / 2 = ${exact(E)} MeV.`,
      ...(kind === 1 ? [`Subtract the rest energy: ${exact(E)} − ${num(mine)} = ${num(motion, 4)} MeV of motion.`] : kind === 2 ? [mine === 0 ? `Without any rest energy the momentum is E₁/c, so it's ${num(p, 4)} MeV/c. The other piece has the same, in the opposite direction.` : `The momentum is √(${exact(E)}² − ${num(mine)}²) = ${num(p, 4)} MeV/c. The other piece has the same, in the opposite direction.`] : []),
    ],
    sense: "It comes out the same in every single decay. If the energies were spread out, there'd have to be a third piece.",
    proof: () => { const q = backToBack(M, mine, other); return kind === 2 ? q : Math.hypot(q, mine) - (kind === 1 ? mine : 0); },
  };
};

const twoPieces: Idea = {
  id: "two-pieces", name: "Two pieces from rest",
  spot: "Something at rest breaks into two pieces or sends out a photon, and you're asked for a direction, a speed or an energy.",
  teach: [
    "Blow up a balloon and let go, and it shoots forward while the air shoots back. Nothing was moving before, so the two motions have to cancel. Now imagine only two pieces. They have no choice but to fly off along one line, exactly back to back, each with as much momentum as the other.",
    "What about the energy? Equal momentum doesn't mean equal energy. For slow things energy is p²/2m, so with the same p the light piece gets more. If a helium nucleus of 4 units flies away from a nucleus of 206 units, the helium gets 206 of the 210 parts of the energy, and the heavy one gets 4.",
    "Two photons are the simple case. For light, energy is momentum times c, so equal momentum does mean equal energy, and each gets half.",
    "And with two pieces everything is fixed. More momentum would mean more energy for both, and there's only so much to go around. So each piece comes out with the same energy every time. If you see a whole range of energies, there must be a third piece.",
  ],
  see: {
    demo: { module: "collision", params: { mass1: 1, mass2: 4, bounciness: 1, velocity1: 4, velocity2: -1 }, sliders: ["bounciness"] },
    guess: "A 1 kg cart and a 4 kg cart run into each other so that the total momentum is zero. The moment they meet is like something at rest that's about to break in two, and the bounciness plays the part of the unknown force. How fast will the two fly apart at a bounciness of 1, of 0.5 and of 0.2? Does that change how they share the motion?",
    saw: "They come apart at 4 and 1 m/s, then at 2 and 0.5, then at 0.8 and 0.2. The light cart is always four times as fast, and the total momentum is 0 every time. So the force decides how much motion there is, but not how it's shared. As for the energy, at a bounciness of 1 the light cart has ½ × 1 × 4² = 8 J and the heavy one ½ × 4 × 1² = 2 J.",
  },
  plan: [
    "It starts at rest with zero momentum, so the two pieces have equal and opposite momentum.",
    "It starts with a fixed energy, so the energies of the two pieces add up to that.",
    "How does energy go with momentum? For light it's E = p c, and for slow things p²/2m. In general, E² = p²c² + (rest energy)².",
    "Put these together to find the one momentum that fits.",
    "Check that the lighter piece gets more of the energy of motion.",
  ],
  say: {
    ask: "A nucleus at rest sends out a light piece, and the heavy rest hardly moves. Is the momentum still shared fairly?",
    points: ["The two have exactly equal and opposite momentum", "The heavy piece has the same momentum at a low speed", "So it gets very little energy of motion", "Equal momentum doesn't mean equal energy"],
    model: "Yes, the momentum is exactly equal, just in opposite directions. The heavy piece needs only a low speed for that, because its mass is so large. Its energy of motion is then small too, since that goes with the square of the speed. So the light piece takes nearly all the energy, and still both have the same amount of momentum.",
  },
  step: "What cannot happen",
  before: { lesson: "momentum", what: "that the total momentum stays the same when things push each other" },
  make: pieceProblems,
};

export const coach: LessonCoach = {
  lesson: "symmetry-and-conservation", mistakes, ideas: [orderTest, numberStays, turningArrow, whichLaw, lightSpin, lineCount, lambdaAngles, twoPieces],
  questions: {
    // Replace the right proton by a helium nucleus, which pulls twice as strongly.
    cqnt9c: {
      idea: "order-test", level: 2, options: [{ mistake: "one-part-only" }, null, { mistake: "law-not-setup" }],
      solution: [
        "We move only the electron from left to right. The two nuclei stay where they are.",
        "At the helium the electron is pulled twice as strongly, so that home has a lower energy, and H₁₁ and H₂₂ are different.",
        "If you swap 1 and 2 in the table, you get a different table. So waiting treats the two cases differently.",
        "That means swapping and then waiting gives a different result from waiting and then swapping, so it isn't a symmetry.",
      ],
      sense: "You can see it without any calculation. This electron will mostly be found at the helium, and in the mirror image it would mostly be on the other side.",
    },
    // An electron with two equal homes starts in the odd state.
    iywsas: {
      idea: "number-stays", level: 1, options: [null, { mistake: "settles-by-itself" }, { mistake: "settles-by-itself" }],
      solution: [
        "The homes are equal, so the swap P is a symmetry: P U = U P.",
        "At the start, P only multiplies the state by −1.",
        "After the wait, P U ψ = U P ψ = U (−1) ψ = −1 × U ψ. So the later state gets the factor −1 as well.",
        "It's still odd, after an hour and after a year.",
      ],
      sense: "To become even it would have to lose energy. But it's left alone, so nothing can take the energy away.",
    },
    // A state has m = 3. You turn your axes by 30° about its axis.
    "1n3p51q": {
      idea: "turning-arrow", level: 1,
      typed: [
        { value: 30, why: "30° is the angle of your axes. The arrow of the amplitude turns 3 times as far.", mistake: "one-angle-for-another", work: ["the arrow turns with the axes"] },
        { value: 10, why: "You divided by 3. A larger m makes the arrow turn farther, not less far.", mistake: "upside-down", work: ["30 / 3 = 10"] },
        { value: 15, why: "Half the angle would be right for spin one half with m = ½. Here m is 3.", mistake: "one-angle-for-another", work: ["30 / 2 = 15"] },
        { value: 1080, why: "That's how far it turns when the axes go all the way around. You turned them by only 30°.", mistake: "one-part-only", work: ["3 × 360 = 1,080"] },
      ],
      solution: ["When you turn your axes by φ, a state with the number m gets the factor e^(imφ). That's an arrow of length 1 at the angle m φ.", "Here m φ = 3 × 30° = 90°, a quarter turn."],
      sense: "At 120° the arrow would have gone around exactly once, and three of those make a full turn of the axes. That fits with m = 3.",
    },
    // Which conserved quantity goes with the fact that the laws are the same in every direction?
    "1t3d621": {
      idea: "which-law", level: 1, options: [{ mistake: "wrong-partner" }, { mistake: "wrong-partner" }, null],
      solution: ["\"The same in every direction\" means that turning the whole experiment makes no difference.", "If a turn only multiplies a state by e^(imφ), the state keeps its number m as time goes on.", "mħ is the angular momentum about that axis, so angular momentum is conserved."],
      sense: "You can test it by breaking the symmetry. Wind favors one direction, and it makes a pinwheel start to turn, so the pinwheel's angular momentum changes.",
    },
    // A ball falls to the ground, and its downward momentum grows.
    "16p94ti": {
      idea: "which-law", level: 2, options: [null, { mistake: "lost-direction" }, { mistake: "wrong-partner" }],
      solution: [
        "What changes is the downward momentum. Momentum goes with shifts, and each part goes with shifts along its own direction.",
        "If you shift the ball up, it has farther to fall and more potential energy. So a shift up or down does make a difference.",
        "A shift sideways changes nothing, and the sideways momentum does stay the same.",
        "Waiting makes no difference either, and that's why the energy is conserved.",
      ],
      sense: "If you shift the Earth along with the ball, the symmetry is back. The Earth gets just as much momentum upward.",
    },
    // A laser beam of 1 watt with a wavelength of 600 nm is R light, and a black disk swallows it.
    "1ka5kak": {
      idea: "light-spin", level: 1,
      typed: [
        { value: 0.3185, why: "1 / 3.14 is 0.3185, but the powers of ten aren't right yet. 0.3185 × 10⁻¹⁵ is 3.185 × 10⁻¹⁶.", mistake: "lost-factor", work: ["1 / 3.14 = 0.3185"] },
        { value: 6.37, why: "You counted 2ħ for each photon. That's right for a plate that turns R into L, but a disk that swallows the light takes up only one ħ.", mistake: "lost-factor", work: ["2 / 3.14 = 0.637"] },
        { value: 20, why: "You used turns per second. But ω is in radians per second, so the 2π is already in it.", mistake: "lost-factor", work: ["3.14 / 6.28 = 0.5", "1 / 0.5 = 2, so 20 × 10⁻¹⁶"] },
      ],
      solution: ["Each photon delivers the energy ħω and the angular momentum ħ. So for each joule the disk gets 1/ω of angular momentum.", "1 watt is 1 joule each second, so the twist is 1 / (3.14 × 10¹⁵) = 0.3185 × 10⁻¹⁵ newton meters.", "In units of 10⁻¹⁶ that's 3.185."],
      sense: "The number of photons is huge, about 3 × 10¹⁸ per second. But one ħ is so small that even all of them together hardly push at all.",
    },
    // A photon is polarized straight along x.
    "1c1503w": {
      idea: "light-spin", level: 2, options: [{ mistake: "average-for-each" }, { mistake: "lost-direction" }, null],
      solution: [
        "Along its flight a photon can have only +ħ or −ħ. There's no state with zero.",
        "Write the state x in terms of R and L. R is x + i y over √2, and L is x − i y over √2, so x is (R + L) / √2.",
        "Each has the amplitude 0.71, so its chance is ½.",
        "So half of the photons give +ħ and the other half −ħ.",
      ],
      sense: "The average is zero. That's why light like this doesn't turn a disk, even though every single photon gives it a push.",
    },
    // Before, the only spin was the proton's, pointing up along the line of flight.
    "1yjjfwj": {
      idea: "line-count", level: 2, options: [null, { mistake: "average-for-each" }, { mistake: "force-first" }],
      solution: [
        "Everything moves along one line. Moving along a line isn't going around it, so it gives no angular momentum about it.",
        "Before, the pion has 0 and the proton +½, so the sum is +½.",
        "Afterward, the K has no spin and gives 0, so the Λ must have the whole +½.",
        "So its spin points up, every time.",
      ],
      sense: "This works only for a Λ that goes straight along the line. At an angle, the motion itself could carry part of it.",
    },
    // Take |a|² = 0.875 and |b|² = 0.125.
    "1jb56xz": {
      idea: "lambda-angles", level: 1,
      typed: [
        { value: 0.3125, why: "You switched the two. |a|² belongs to protons that fly along the spin, so it goes with cos² 30° = 0.75.", mistake: "lost-direction", work: ["0.875 × 0.25 + 0.125 × 0.75 = 0.3125"] },
        { value: 0.65625, why: "You left out the second way. The proton can also fly against the spin, with |b|².", mistake: "one-part-only", work: ["0.875 × 0.75 = 0.656"] },
        { value: 0.9739, why: "You added the amplitudes before squaring. But you can tell the two endings apart by the spin of the proton, so you add the chances.", mistake: "wrong-things-added", work: ["√0.656 + √0.0313 = 0.987", "0.987² = 0.974"] },
        { value: 1.375, why: "The factor ½ got lost. 1 + 0.75 × 0.5 is 1.375, and P is half of that.", mistake: "lost-factor", work: ["1 + 0.75 × 0.5 = 1.375"] },
      ],
      solution: ["Seen from an axis at 60°, the spin is up along it with the chance cos² 30° = 0.75, and down with the chance sin² 30° = 0.25.", "If it's up, the proton flies along the spin: 0.875 × 0.75 = 0.65625.", "If it's down, the proton flies against it: 0.125 × 0.25 = 0.03125.", "You can tell the two endings apart, so you add the chances: 0.65625 + 0.03125 = 0.6875."],
      sense: "The short form gives the same: ½ (1 + 0.75 × cos 60°) = ½ × 1.375 = 0.6875. That's more than the 0.5 of an even spread, as it should be on the preferred side.",
    },
    // Put a mirror flat on the floor under the Λ.
    "121lgjp": {
      idea: "lambda-angles", level: 2, options: [{ mistake: "average-for-each" }, null, { mistake: "mirror-flips-all" }],
      solution: [
        "In a mirror on the floor, a rotation about the vertical looks the same, so the spin arrow stays up.",
        "Upward motion becomes downward motion. So a proton flying along the spin becomes one flying against it.",
        "If the decay respected the mirror, the two pictures would be equally common, so |a|² = |b|².",
        "So you'd count as many protons along the spin as against it, and α would be zero.",
      ],
      sense: "The real count is seven to one, so the weak force does tell the two pictures apart.",
    },
    // A particle at rest breaks into two. One flies north.
    "15wtsvl": {
      idea: "two-pieces", level: 1, options: [{ mistake: "force-first" }, null, { mistake: "one-part-only" }],
      solution: ["At rest the momentum is zero.", "Nothing outside pushes, so it's still zero afterward, for any force between the pieces.", "One piece has momentum to the north, so the other must have just as much to the south."],
      sense: "It's just like two skaters who push off from each other.",
    },
    // A neutral pion at rest has 135 MeV of energy.
    sq5qd5: {
      idea: "two-pieces", level: 1,
      typed: [
        { value: 135, why: "The two photons can't both have all of the energy. They have to share it.", mistake: "one-part-only", work: ["one photon takes all 135"] },
        { value: 270, why: "You multiplied by 2. Two photons together have what the pion had, and no more.", mistake: "upside-down", work: ["2 × 135 = 270"] },
        { value: 33.75, why: "You divided by 2 once too often.", mistake: "lost-factor", work: ["135 / 4 = 33.75"] },
      ],
      solution: ["The pion is at rest, so its momentum is zero. The two photons fly off back to back with equal momentum.", "For light, the momentum is the energy divided by c. So equal momentum means equal energy.", "The energies add up to 135 MeV, so each photon has 135 / 2 = 67.5 MeV."],
      sense: "Photons from a pion at rest always have this one energy, and that's one way to recognize the pion.",
    },
  },
};
