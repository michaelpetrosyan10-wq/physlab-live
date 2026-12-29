/** The coach for "Symmetry again". See README.md in the folder above. */
import type { Random } from "../random";
import { area, fromCases, solve } from "../tools";
import type { Idea, LessonCoach, Level, Made, Mistake } from "../types";
import { an, capital, num, PEOPLE, plus, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "order-never-matters", habit: "limits", name: "Did not compare the two orders",
    thinking: "3 × 5 is 5 × 3, so Q U and U Q look like two ways to write one thing. And for many things in daily life it is so: first the hat and then the gloves, or the other way around. Or you compared another pair than the one that counts, which is the doing and the waiting.",
    why: [
      "Lay a book in front of you. Turn it a quarter to the left, then tip it away from you, and remember how it lies. Now start again and tip it first, then turn it. It ends in another position.",
      "Q and U are not numbers. They are things that you do. Sometimes the order makes no difference, and that is news about the world. It has to be looked at, each time.",
    ],
    fix: "Go through both plans to the end and compare the two results. Only if they agree is it a symmetry.",
    always: "Try both orders and compare the ends.",
  },
  {
    id: "law-not-setup", habit: "viewpoint", name: "Asked the law and not the setup",
    thinking: "The laws of nature are the same here and there, today and tomorrow, whichever way you turn. So the symmetry seems to be always there, whatever stands around the thing you look at.",
    why: [
      "Drop a stone, and it falls down, never up or to the side. For the stone up and sideways are quite different, though the law of gravity has no favorite direction. What makes the difference is the Earth, which lies on one side of it.",
      "Take the Earth along, and all is even again. Turn stone and Earth together, and the stone falls to the Earth as before. So a symmetry always belongs to the things that you move along, and whatever stays put can break it.",
    ],
    fix: "Say what you move and what you leave where it is. Then ask whether what is left makes a difference.",
    always: "What stays behind when I turn or shift? That can break the symmetry.",
  },
  {
    id: "force-first", habit: "cause", name: "Wanted to know the force first",
    thinking: "What a thing does is decided by the forces. So it seems that nobody can say anything before the law of the force is known, and for a strange new particle nobody knows it.",
    why: [
      "Two skaters stand still on smooth ice and push off from each other. You need not know how hard, how long, or with which muscles. One of them goes left, so the other one goes right, and the products of mass and speed are equal.",
      "The force decides much: how often, how fast, how soon. But any force that has no favorite place and no favorite direction must keep the books in order. So the books alone already rule many things out.",
    ],
    fix: "Write down what was there before: momentum, energy, the count of ħ about an axis. The same must be there afterward, whatever the force was.",
    always: "First balance the books. The force can wait.",
  },
  {
    id: "settles-by-itself", habit: "everyday", name: "Let it settle or mix by itself",
    thinking: "Leave things alone long enough, and they settle down or get mixed: a swing stops, milk spreads in the coffee. So after an hour a state should be in the lowest energy, or be a bit of everything.",
    why: [
      "A swing stops because the air and the rope take its energy. Milk mixes because billions of molecules push each other. An electron with two homes has neither. Nothing takes anything from it, and nothing pushes it about.",
      "Look at the numbers. If each of the two arrows, even and odd, only turns and keeps its length, then the chance for each stays what it was. After an hour there is nothing in the state that was not there before.",
    ],
    fix: "Ask who could have taken the energy or changed the number. If there is nobody, it is still the same.",
    always: "Left alone means unchanged. Who could have changed it?",
  },
  {
    id: "wrong-partner", habit: "names", name: "Gave the symmetry the wrong partner",
    thinking: "Energy, momentum, angular momentum and parity all stay the same, and there are four symmetries for them. It is easy to know the two lists and to tie the wrong ends together.",
    why: [
      "Test the pair by breaking it. On a hill the place matters, for it is not the same here and a bit farther down. What changes when a ball rolls there? Its momentum. So place goes with momentum.",
      "On a playground swing whose ropes are pulled shorter at just the right moments, the time matters. What changes? Its energy, for it swings higher and higher. So time goes with energy.",
    ],
    fix: "Remember them by the breaking: a hill changes momentum, a twist changes angular momentum, a setup that changes in time changes energy.",
    always: "Place and momentum, turning and angular momentum, time and energy, mirror and parity.",
  },
  {
    id: "one-part-only", habit: "part", name: "Counted only one part",
    thinking: "One thing stands out, and you followed that one alone: one of two arrows, one of two pieces, one of two plans, or the thing without what pushes back on it. The other one is easy to miss, because it is small, heavy or hardly moves.",
    why: [
      "Jump off a boat, and you gain speed toward the shore. Did momentum come from nothing? Look at the boat: it drifts the other way. For you alone the momentum changes. For both together it does not.",
      "It is the same with a state that is made of two others. Each part does something of its own. Whoever looks at one of them only will be wrong about the whole.",
    ],
    fix: "List everything that takes part, also the heavy thing in the background. Then do the sum over all of them.",
    always: "Who else takes part? Put them all in the sum.",
  },
  {
    id: "wrong-things-added", habit: "adding", name: "Added the wrong things",
    thinking: "There were several arrows or several chances, and you put them together the wrong way: arrows where chances belong, chances where arrows belong, or without squaring at the end.",
    why: [
      "The rule is always the same question: could anybody tell afterward which way it went? If not, the ways are one, and the arrows add. If the two ends can be told apart, for example by the spin of the proton, they are different events, and the chances add.",
      "And in the end a chance is a square. Two equal arrows of 0.5 make an arrow of 1, and four times the chance of one alone, not twice.",
    ],
    fix: "Ask whether the ends can be told apart. If yes, square first and then add. If no, add first and then square.",
    always: "Can the ends be told apart? Yes: add chances. No: add arrows.",
  },
  {
    id: "one-angle-for-another", habit: "names", name: "Took one angle for another",
    thinking: "There are two angles in play, and only one of them is in the question. You used the one you were given, though the arrow of the amplitude turns by its own amount: m times as far, or half as far for a spin one half.",
    why: [
      "Think of a clock that you turn in your hands. You turn it once around, and that is one angle. Meanwhile its hands may have gone around twelve times or half a time. That is another one.",
      "With a spin one half everything goes by half of the angle. Tilt your axis by 180°, and up has become down, so the amplitude for up has gone from 1 to 0. A cosine gets from 1 to 0 within 90°, half as far.",
    ],
    fix: "Write down both angles with their names: the angle of the axes, and the angle of the arrow, which is m times the first.",
    always: "Whose angle is it, the axes' or the arrow's?",
  },
  {
    id: "average-for-each", habit: "names", name: "Took the average for each single one",
    thinking: "The average comes out as zero, or as one half, or as even on both sides. So it seems that each single particle has just that value, or that all is well as long as the average comes out right.",
    why: [
      "The average family has perhaps 1.8 children. No family has that. An average belongs to many, and it can be a value that never occurs in a single case.",
      "A photon polarized along x gives an average of zero. But swallow such photons one by one, and each of them pushes the disk with +ħ or with −ħ. There is no photon that pushes with zero.",
    ],
    fix: "First ask which values a single one can have at all. Then ask how often each of them comes.",
    always: "Which values can a single one have? The average may not be one of them.",
  },
  {
    id: "little-top", habit: "picture", name: "Pictured a little spinning top",
    thinking: "Spin sounds like a tiny top that turns. A top needs some weight, it can turn at any rate, and it leans in any direction. So every value in between ought to be possible, and something without weight ought to have no spin at all.",
    why: [
      "Send atoms through a magnet that sorts them. A crowd of little tops would smear out, for each of them leans differently. What arrives are a few sharp beams, two for spin one half and three for spin one, with nothing between.",
      "The steps are always one ħ, and the highest value is as far above zero as the lowest is below it. That leaves only whole numbers or halves of odd numbers. A third of ħ has never been found.",
    ],
    fix: "Write down the list of values that are allowed: from −j to +j in steps of one. Only those can come out.",
    always: "Steps of one ħ, from −j to +j. Nothing between.",
  },
  {
    id: "lost-direction", habit: "direction", name: "Lost which way it points",
    thinking: "The size is right, and the direction or the sign is not. In a text +½ and −½, or north and south, look nearly alike, and one of them is quickly dropped.",
    why: [
      "Two skaters who push off from each other do not both go north. If they did, there would be momentum to the north that nobody had before.",
      "The same holds for turning. A thing that carries +ħ about the upward line carries −ħ about the downward one, though nothing about it has changed. So for every number of this kind you must say about which direction it is counted.",
    ],
    fix: "Draw one line, choose which way along it counts as plus, and give everything its sign before you add.",
    always: "Choose one plus direction, and count everything along it.",
  },
  {
    id: "upside-down", habit: "sums", name: "Turned the fraction over",
    thinking: "You had the right numbers and put them together the other way around, dividing where you should multiply, or with the wrong one on top. It happens easily when one does not say in words what should grow with what.",
    why: [
      "Try an extreme. A heavy piece and a light one fly apart. Make the heavy one a million times heavier. It must hardly move at all. If your formula makes it race away, it is turned over.",
      "Or let the light field go around faster while the power stays. Each photon then brings more energy, so there are fewer photons and less twist. A larger ω has to stand below the line.",
    ],
    fix: "Make one number huge in your mind, and see whether the answer goes the way it must.",
    always: "Make one number huge. Does the answer go the right way?",
  },
  {
    id: "lost-factor", habit: "names", name: "Lost a factor that belongs there",
    thinking: "h and ħ, a turn and a radian, the change from +1 to −1 and the 1 itself: such pairs look nearly alike. You took the other one of the pair, or left out the 2 or the ½ between them.",
    why: [
      "Turn around so that you look the other way, and then ask how much your direction has changed. Not by one but by two: first you had to give up the old direction, and then to take on the new one. That is why a plate that makes L light out of R light takes up 2ħ for each photon.",
      "And one full turn is 6.28 radians. Whoever forgets that is off by more than six times, which shows at once when you compare with something known.",
    ],
    fix: "Write the unit beside each number: turns or radians, h or ħ, before and after.",
    always: "Before minus after, and turns times 2π.",
  },
  {
    id: "mirror-flips-all", habit: "direction", name: "Let the mirror turn everything around",
    thinking: "A mirror turns things around, so in it everything should point the other way. If a proton that flies up flies down in the mirror, then the spin arrow should point down as well.",
    why: [
      "Lay a mirror flat on the table and spin a coin or a pen on it, counterclockwise as seen from above. Look at the reflection: it also turns counterclockwise as seen from above. The turning is the same, so its arrow still points up.",
      "But let the pen drop toward the mirror, and the reflection rises. So the floor mirror turns motion up into motion down, and leaves a turning about the upright line as it is. The two behave differently, and that is what makes the test possible.",
    ],
    fix: "Reflect the motion itself, point by point. For a spin, reflect the turning and read the arrow off it again.",
    always: "Reflect the turning, not the arrow.",
  },
  {
    id: "equal-shares", habit: "everyday", name: "Shared it out equally",
    thinking: "There are two pieces, or two possible outcomes, and nothing in the question seems to favor one of them. So half for each feels fair, as when two people share a bill.",
    why: [
      "Hold a tennis ball on top of a bowling ball while a spring pushes them apart. The tennis ball flies off, and the bowling ball hardly stirs. They get the same momentum, but with very different speeds, and nearly all the energy goes to the light one.",
      "What is shared equally follows from a symmetry, and only from that. Two photons are alike, so they do get half each. A proton and a pion are not.",
    ],
    fix: "Ask whether the two would look the same if you exchanged them. Only then is it half and half.",
    always: "Half and half only if the two can be exchanged.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is true and you need it. But it is a number from the middle of the way, and it feels like the answer because it took some work to get there.",
    why: [
      "Name it, and you will see. An amplitude is not yet a chance. The number of photons is not yet a twist. The whole energy of a particle is not yet its energy of motion.",
      "It is like finding the price of one ticket when the question was what the trip costs for five. The number is right, and one step is left.",
    ],
    fix: "Say what your number is, with its unit. Then compare it with the last sentence of the question.",
    always: "Name your number, then read the question once more.",
  },
];

// ---------- Does the order make a difference? ----------

/** Floors for a toy car, and what they do to each way of moving the picture: true means that both plans end alike. */
const FLOORS = [
  { floor: "a level floor in a still room", shift: true, turn: true, why: "Nothing on this floor marks a place or a direction." },
  { floor: "a floor that slopes down to the north, equally steep everywhere", shift: true, turn: false, why: "The slope is the same at every place, but it marks one direction, north." },
  { floor: "a level floor with a steady wind from the west, the same everywhere", shift: true, turn: false, why: "The wind is the same at every place, but it marks one direction." },
  { floor: "a level floor with a strong magnet under one spot, which pulls the car", shift: false, turn: false, why: "The magnet marks one place, and from the car it lies in one direction." },
  { floor: "a level floor that gets rougher and rougher to the east", shift: false, turn: false, why: "Farther east the car is slowed down more. That marks both a place and a direction." },
] as const;

const orderTest: Idea = {
  id: "order-test", name: "Does the order matter?", concept: true,
  spot: "Something is turned, shifted, swapped or reflected, and the question is whether that is a symmetry of the situation.",
  teach: [
    "Think of a recipe for cookies. You may color the dough and then bake it, or bake it and then color it. The result is not the same, so you must say which comes first. But you may bake the cookies and then carry the tray to the garden, or carry the oven to the garden and bake there. The same cookies stand in the same garden. Carrying and baking may change places.",
    "That is the whole test. Let Q be what you do, and U the waiting. If Q first and then waiting gives the same as waiting first and then Q, then Q is a symmetry. In letters: Q U = U Q.",
    "When does it fail? When something outside stays behind and treats the two cases differently: a slope, a wind, a magnet, a second nucleus of another kind. So look for what stays behind.",
    "For a state with two homes there is a quick way. Write the table H, exchange 1 and 2 everywhere, and see whether the same table comes back. The homes must be equally good, and the link must be as strong one way as the other.",
  ],
  see: {
    demo: { plot: "evenkeep" },
    guess: "Look at the curve \"Found in home 1\". The electron starts with equal arrows at both homes. If the homes are equal, will the share of home 1 change? Then set the lopsidedness to 1 and leave the link at 0.5. What will happen to that share now?",
    saw: "With equal homes it stays at 50 percent all the time. Swap the homes, and nothing is different. With the lopsidedness of 1 the share of home 1 falls to zero and comes back, again and again. After a swap it would be the share of home 2 that falls. So now the order matters: swap and then wait, or wait and then swap, and the ends differ.",
  },
  plan: [
    "Say what Q does, and to which things it is done.",
    "Say what stays behind: ground, field, neighbors.",
    "Play both plans to the end: Q then wait, and wait then Q.",
    "Same end, always? Then it is a symmetry. One case where they differ is enough to say no.",
  ],
  say: {
    ask: "What does it mean that a snowflake has a symmetry, and what does it mean that the laws of nature have one?",
    points: ["The snowflake looks the same after a turn by 60°", "For laws it is not about looks but about what happens", "Do it first and then wait, or wait and then do it", "If both end alike, the laws have that symmetry"],
    model: "A snowflake looks the same after I turn it by 60°. That is a symmetry of a thing. With laws I ask about what happens. I turn my whole experiment and then let it run, or I let it run and then turn everything. If both ways always end in the same picture, the laws do not care about the direction, and I say that they have this symmetry.",
  },
  step: "Two ways to the same place",
  before: { lesson: "symmetry", what: "what it means that a law stays the same when you shift, turn or reflect an experiment" },
  make: fromCases({
    1: [
      (r) => {
        const f = r.pick(FLOORS), turn = r.chance(0.5), yes = turn ? f.turn : f.shift, act = turn ? "turn the car by a quarter turn about its starting point" : `shift the car by ${r.pick([2, 3, 5])} meters to the east`, car = r.pick(["A wind-up car", "A small electric car", "A toy car"]);
        return {
          question: `${car} runs on ${f.floor}. First plan: ${act}, then let it run for a minute. Second plan: let it run for a minute, then ${turn ? "turn" : "shift"} the car and its whole path in the same way. The floor and everything else around it stay as they are. Do both plans always end alike?`,
          right: [yes ? "Yes, because the car finds the same surroundings either way" : "No, because the car then finds other surroundings", yes ? `${f.why} ${turn || f.turn ? "" : "For a shift only the place counts."}`.trim() : f.why],
          wrong: yes ? [["No, because the car then runs somewhere else", turn ? "It does run in another direction, but it does so in both plans. Compare the two ends with each other, not with the car that was never turned." : "It does run somewhere else, but it does so in both plans. Compare the two ends with each other, not with the car that was never moved.", "one-part-only"], ["Only if the car is not moving", "It does not matter how it moves. What counts is whether the floor is the same for it.", "one-part-only"]] : [["Yes, because the laws are the same everywhere and in every direction", "The laws are. But everything around the car stayed behind, and that is not the same for it now.", "law-not-setup"], ["Yes, because you do the same two things both times", "The same two things, but in another order. Here the order makes a difference.", "order-never-matters"]],
          solution: ["You move the car and its path. Everything around it stays behind.", `So ask what is different for the car after the ${turn ? "turn" : "shift"}. ${f.why}`, yes ? `The ${turn ? "turned" : "shifted"} car finds the same as before. Both plans end alike.` : `So the car runs differently when it is ${turn ? "turned" : "shifted"} first, and the two plans end differently.`],
          sense: yes ? `So here the ${turn ? "turn" : "shift"} is a symmetry.` : "Take everything along that stays behind, and both plans agree again.",
          because: yes ? "Imagine that you sit in the car with your eyes closed. There is no test by which you could find out whether you were moved before the start." : "One example is enough to see it. Start the car in the two ways and look where it stands after a minute. The two places differ.",
        };
      },
      (r) => {
        const E = r.pick([1, 2, 3, 5]), d = r.pick([1, 2, 4]), A = r.pick([-1, -0.5, -2]), good = `H₁₁ = ${E}, H₂₂ = ${E}, H₁₂ = ${num(A)}, H₂₁ = ${num(A)}`;
        return {
          question: "An electron has two homes. In which of these cases is swapping the two homes a symmetry?",
          right: [good, "Exchange 1 and 2 everywhere, and the same table comes back."],
          wrong: [[`H₁₁ = ${E}, H₂₂ = ${E + d}, H₁₂ = ${num(A)}, H₂₁ = ${num(A)}`, `The link is the same both ways. But home 2 costs ${d} more than home 1, so the homes are not alike.`, "one-part-only"], [`H₁₁ = ${E + d}, H₂₂ = ${E}, H₁₂ = 0, H₂₁ = 0`, "Without a link the electron stays where it is. But the two homes still have different energies, so their arrows turn at different rates.", "one-part-only"]],
          solution: ["Swap the names in the table: H₁₁ goes with H₂₂, and H₁₂ with H₂₁.", "It is a symmetry if nothing has changed after that.", "So two things are needed: equal energies at the two homes, and links that are equally strong both ways.", `That is so only for ${good}.`],
          sense: "Two equal homes, and a door that opens as easily from both sides.",
          because: "Wait a short moment and then swap, or swap and then wait: starting from home 1 the two results differ by H₁₁ − H₂₂ and H₂₁ − H₁₂. Only here both are zero.",
        };
      },
      (r) => {
        const [a, b, thing] = r.pick([["put on your left glove", "put on your right glove", "gloves"], ["pour the milk into a bowl", "carry the empty box to the bin", "milk and box"], ["write your name on a card", "wind up a clock", "card and clock"]] as const);
        const [c, d, what] = r.pick([["open the window", "stick your head out", "window"], ["take off your shoes", "take off your socks", "shoes and socks"], ["wash the shirt", "dry the shirt", "shirt"], ["turn a book a quarter to the left", "tip the book away from you", "book"]] as const);
        return {
          question: `Q R = R Q says that two things may be done in either order. For which pair is that true?`,
          right: [`Q: ${a}. R: ${b}`, `With ${thing} neither one changes anything for the other. Both orders end alike.`],
          wrong: [[`Q: ${c}. R: ${d}`, `Try it with the ${what} in both orders. The ends are not the same.`, "order-never-matters"], ["For every pair, since the letters are just multiplied", "They are not numbers. They are things that you do, and there the order can matter.", "order-never-matters"]],
          solution: ["Take each pair and play both orders to the end.", `${capital(a)} and ${b}: the end is the same, whichever comes first.`, `${capital(c)} and ${d}: here the first one changes what the second one finds. The ends differ.`],
          sense: "So the line Q U = U Q really tells something. It may be true or not.",
          because: "Two actions can change places when each leaves alone what the other one needs. That holds for the one pair and not for the other.",
        };
      },
    ],
    2: [
      (r) => {
        const [what, yes, why, slip] = r.pick([
          ["a deuterium nucleus, which has the same charge and twice the mass (both nuclei are held in place)", true, "The electron feels only the charges, and they are equal. The mass of a nucleus that is held in place does not matter to it.", "It is heavier, but what pulls the electron is the charge, and that is the same."],
          ["a lithium nucleus, which pulls three times as strongly", false, "The home at the lithium is much better, so H₁₁ and H₂₂ are different.", ""],
          ["a positron, which has the same charge and is held in place too", true, "What pulls the electron is the charge, and both charges are equal. So both homes are equally good.", "It is another particle, that is true. But the electron feels only its charge, and that is the same."],
          ["a beryllium nucleus, which pulls four times as strongly", false, "The electron is much better off at the beryllium, so H₁₁ and H₂₂ are different.", ""],
        ] as const);
        return {
          question: `An electron is shared by two protons that are held in place. You replace the right one by ${what}. Look only at the electric forces on the electron. Is swapping left and right still a symmetry for it?`,
          right: [yes ? "Yes, because both sides pull the electron equally strongly" : "No, because one side pulls the electron more strongly", why],
          wrong: yes ? [["No, because the two are not the same kind of thing", slip, "one-part-only"], ["Nobody can know without solving the whole problem", "You only need to know whether the two sides treat the electron alike. That can be seen at once.", "force-first"]] : [["Yes, because the electron still has two homes", "Two homes are not enough. They must be equally good.", "one-part-only"], ["Yes, because the law of electricity is the same on both sides", "The law is the same, but the things that pull are not. They stay where they are when you swap the electron.", "law-not-setup"]],
          solution: ["Swap the electron's homes in your mind, and leave the two nuclei where they are.", "Ask whether the electron can tell the difference. It feels nothing but the charges.", why, yes ? "So the table H is the same after the swap, and the swap is a symmetry." : "So the table H changes when you swap 1 and 2, and the swap is no symmetry."],
          sense: yes ? "Let the nuclei move, and the difference in mass shows a little. As long as they are held, it does not." : "The electron will be found mostly at the stronger one.",
          because: yes ? "Picture the hollow in which the electron lives, seen from the side. Its left half is the mirror image of its right half." : "Picture the hollow in which the electron lives, seen from the side. One half is much deeper than the other, so its mirror image is another hollow.",
        };
      },
      (r) => {
        const [n, thing] = r.pick([[3, "a flat molecule with three equal atoms at the corners of a triangle"], [4, "four equal atoms at the corners of a square"], [5, "a ring of five equal atoms"], [6, "a benzene ring with six equal corners"], [8, "a ring of eight equal atoms"]] as const), one = 360 / n, k = r.int(1, n - 1), good = k * one, bad = one / 2, bad2 = n === 6 ? 90 : n === 4 ? 60 : n === 3 ? 90 : n === 5 ? 60 : 30;
        return {
          question: `An electron runs around on ${thing}. You turn the electron about the middle, and the atoms stay where they are. Which turn is a symmetry?`,
          right: [`A turn by ${num(good)}°`, `The corners are ${num(one)}° apart, and ${num(good)}° is ${k === 1 ? "just one step" : `${k} steps`}. Every corner lands on a corner.`],
          wrong: [[`A turn by ${num(bad)}°`, `That is half of a step. Corners land between corners, and there the electron finds something else.`, "one-part-only"], [`A turn by ${bad2}°`, `${bad2}° is not a whole number of steps of ${num(one)}°. So the corners do not land on corners.`, "one-part-only"], ["Every turn, because the laws have no favorite direction", "The laws have none. But the atoms stay behind, and they do.", "law-not-setup"]],
          solution: [`${n} equal corners share the full circle: 360 / ${n} = ${num(one)}° from one to the next.`, `After a turn by ${num(one)}°, or two, three or more such steps, every corner stands where another one stood.`, `${num(good)} / ${num(one)} = ${k}, a whole number. So this turn is a symmetry.`, "Turn by anything else, and the electron meets a different surrounding."],
          sense: "This is half a symmetry, as in a crystal: only some turns are allowed. So only a part of the conservation law survives.",
          because: `Do this turn ${n} times, and you have gone around ${k === 1 ? "once" : `${k} times`} and are back exactly at the start, always from corner to corner.`,
        };
      },
      (r) => {
        const along = r.chance(0.5), what = r.pick(["two equal protons", "two equal metal dots", "two equal atoms"]);
        return {
          question: `An electron is shared by ${what}, left and right. Now you switch on a steady electric field. It points ${along ? "from left to right" : "straight up, at a right angle to the line between the two"}. Is swapping left and right still a symmetry for the electron?`,
          right: [along ? "No, because the field makes one side cheaper than the other" : "Yes, because the field is the same for both sides", along ? "The electron has negative charge, so it is better off against the field, on the left." : "Both homes lie at the same height in the field. Both energies shift by the same amount."],
          wrong: along ? [["Yes, because the two homes are still equal", "The homes are, but the field pulls the electron to one side. Seen from the electron, that is a difference.", "one-part-only"], ["Yes, because the field is steady", "Steady means that it does not change with time. So the energy is conserved. For the swap it must also be the same on both sides.", "wrong-partner"]] : [["No, because a field always breaks the symmetry", "It breaks some symmetries, such as swapping up and down. Left and right it treats alike.", "one-part-only"], ["No, because the electron is now pulled away", "It is pulled down a little at both homes, in the same way. The two sides stay alike.", "one-part-only"]],
          solution: ["Compare the energy of the electron at the two homes.", along ? "Along the field the potential energy changes from place to place. The two homes lie one behind the other along the field." : "The potential energy changes along the field, up and down. The two homes lie side by side at the same height.", along ? "So H₁₁ and H₂₂ are no longer equal." : "So H₁₁ and H₂₂ are still equal, and the links too.", along ? "The swap is no symmetry any more, and even and odd are no longer kept." : "The swap is still a symmetry, and an even state stays even."],
          sense: along ? "With such a field one can push an electron from one dot to the other." : "A field can break one symmetry and leave another one whole. It depends on how it lies.",
          because: along ? "Look at the whole picture in a mirror that swaps left and right: the field then points the other way. It is another situation." : "Look at the whole picture in a mirror that swaps left and right: field, homes and all look just as before.",
        };
      },
    ],
    3: [
      (r) => {
        const [q, p] = r.pick([["a shift to the east", "a quarter turn"], ["a reflection", "a shift upward"], ["a turn by 20°", "a turn by 35°"], ["swapping two equal atoms", "a turn by 60°"]] as const), who = r.pick(PEOPLE);
        return {
          question: `For some system ${q} is a symmetry, and ${p} is a symmetry too. ${who} does both of them, one after the other. Is that together a symmetry as well?`,
          right: ["Yes, always", "Move the waiting past the one and then past the other. Each step is allowed, so it may be moved past both."],
          wrong: [["Only if it makes no difference which of the two comes first", "That is another question. The two need not change places with each other, only each of them with the waiting.", "order-never-matters"], ["Nobody can say before trying it out on this system", "You can test it with letters, without knowing anything about the system. If each one may change places with U, then both together may.", "force-first"]],
          solution: ["Call them Q and R. We know Q U = U Q and R U = U R.", "Start with Q R U: first wait, then R, then Q.", "R and U may change places: Q R U = Q U R.", "Q and U may change places: Q U R = U Q R. So Q R U = U Q R, and Q R together is a symmetry."],
          sense: "So symmetries come in families. From one small shift you get all the large ones.",
          because: "Suppose that the two together did make a difference. Then at least one of them would have to make a difference on its way, and neither does.",
        };
      },
      (r) => {
        const kind = r.int(0, 2);
        const [act, yes, why] = ([
          ["a turn about the upright line by any angle", true, "The field points straight up, and it looks the same from every side."],
          ["a reflection in a mirror that lies flat on the floor", true, "The field is made by currents that go around in level circles. In a floor mirror they go around the same way, so the field in the mirror points up as well."],
          ["a tilt by 30° to the side", false, "The field stays behind and points straight up. For the tilted atom it comes at a slant."],
        ] as const)[kind];
        const atom = r.pick(["An atom", "An electron on a ring", "A nucleus with a spin"]);
        return {
          question: `${atom} sits in a magnetic field that points straight up. The field is made by a coil around it and stays as it is. Is ${act} a symmetry here?`,
          right: [yes ? "Yes, because the field looks just the same afterward" : "No, because the field then comes from another direction", why],
          wrong: yes ? [["No, a magnetic field breaks every symmetry", "It breaks some of them, such as a tilt. This one it leaves whole.", "one-part-only"], kind === 1 ? ["No, because the mirror turns the field upside down", "It turns a motion upward into one downward. But a turning about the upright line stays as it is, and so does the field that it makes.", "mirror-flips-all"] : ["No, because the coil has a definite direction", "It has one, straight up. A turn about just this line does not touch it.", "one-part-only"]] : [["Yes, because the laws of magnetism have no favorite direction", "The laws have none. But this coil stays behind, and its field has one.", "law-not-setup"], ["Yes, as long as the atom is tilted slowly", "It does not matter how slowly. After the tilt the atom finds the field at another angle, and it behaves differently.", "one-part-only"]],
          solution: ["The atom is moved, and the coil with its field stays behind.", `So ask whether the field looks the same to the atom after ${act}.`, why, yes ? "So the order of doing it and waiting makes no difference: a symmetry." : "So the two plans end differently: no symmetry."],
          sense: kind === 0 ? "This is why the part of the angular momentum along the field stays." : kind === 1 ? "A field that comes from turning behaves like a spin arrow in the mirror." : "This is why the parts of the angular momentum to the side do not stay: the spin swings around the field.",
          because: kind === 0 ? "Walk around the coil with your eyes on the atom. From no side does anything look different." : kind === 1 ? "Follow a single charge that runs around in the coil, counterclockwise from above. In a mirror on the floor it runs at a lower place, and it still runs counterclockwise from above." : "Take the extreme case, a tilt by 180°. An atom with its spin along the field would end up against it, with another energy.",
        };
      },
      (r) => {
        const [who, whom] = r.some(PEOPLE, 2), [thing, helper] = r.pick([["a helium nucleus", "a proton"], ["a lithium nucleus", "a proton"], ["a large metal dot", "a small one"]] as const);
        return {
          question: `An electron is shared by ${thing} on the left and ${helper} on the right. ${who} says: "Reflection is no symmetry here." ${whom} says: "All electric forces look the same in a mirror, so it must be one." Who is right?`,
          right: ["Both, about different things: moving the electron alone is no symmetry, moving everything is one", "The question is always what you move and what stays behind."],
          wrong: [[`${who}, and so the law of electricity has a favorite side`, "The law has none. Only this arrangement has a left and a right side, because its two ends differ.", "law-not-setup"], [`${whom}, and so the electron's state stays even or odd here`, "That would need a symmetry for the electron alone. The two ends stay behind, and they are different.", "law-not-setup"]],
          solution: [`${who} moves only the electron from left to right. The two ends stay, and they differ. So waiting treats the two cases differently.`, `${whom} moves everything: the electron and both ends. Then there is ${helper} on the left and ${thing} on the right, and the electron runs in that just as before, only mirrored.`, "The first one is no symmetry, the second one is.", "For the electron alone parity is not kept. For the whole thing it is."],
          sense: "It is the same with a falling ball: its momentum changes, but that of ball and Earth together does not.",
          because: "Build the mirrored arrangement in the next room. Everything in it runs like the mirror image of the first one. But inside the first room, left and right remain different.",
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
      question: `${story}. The amplitudes are ${num(a)} for the first ${home} and ${num(b)} for the second. It is left alone for ${later}. What is then the chance to find it in the ${name} state, in percent?`,
      right: { value: 100 * p, why: `The amplitude for ${name} is (${line}) / √2, and its square is ${num((odd ? diff : sum) ** 2)} / 2 = ${num(p)}. With two equal ${home}s it stays like that.` },
      wrong: [
        { value: 100 * (1 - p), why: `That is the chance for ${odd ? "even" : "odd"}. For ${name} you ${odd ? "subtract" : "add"} the two amplitudes.`, mistake: "lost-direction", work: [`(${num(a)} ${plus(odd ? b : -b)})² / 2 = ${num(1 - p)}`] },
        { value: 100 * (odd ? diff : sum) ** 2, why: "The factor 1/√2 is missing. The even and the odd state themselves have the amplitudes 0.71 and 0.71, not 1 and 1.", mistake: "lost-factor", work: [`(${line})² = ${num((odd ? diff : sum) ** 2)}`] },
        { value: 50, why: "Waiting does not mix even and odd. Each of the two arrows only turns, so each chance stays what it is now.", mistake: "settles-by-itself", work: ["everything mixes: 50 percent"] },
        { value: 100 * a * a, why: `That is the chance for the first ${home} right now. Even and odd are asked, and for them both amplitudes count.`, mistake: "one-part-only", work: [`${num(a)}² = ${num(a * a)}`] },
      ],
      typed: { unit: "%", hint: `How much of ${name} is in the state now? Hold the list 0.71 and ${odd ? "−0.71" : "0.71"} next to it. And what can change that number later?` },
      solution: [`The ${name} state is the list 0.71 and ${odd ? "−0.71" : "0.71"}. Multiply entry by entry and add: the amplitude is (${line}) / √2.`, `Its square is (${num(odd ? diff : sum)})² / 2 = ${num(p)}, so ${num(100 * p)} percent.`, `The two ${home}s are equal, so the swap is a symmetry, and what is ${name} stays ${name}. After ${later} the chance is the same.`],
      sense: `What does change is the chance for the first ${home}. It swings to and fro, while the shares of even and odd stand still.`,
      proof: () => { const c = waited([[a, 0], [b, 0]], [[0, -link], [-link, 0]], 13.7), s = odd ? -1 : 1; return (100 * size2([c[0][0] + s * c[1][0], c[0][1] + s * c[1][1]])) / 2; },
    };
  }
  if (level === 2) {
    if (r.chance(0.5)) {
      const [a, b0] = r.pick([[0.6, 0.8], [0.8, 0.6], [0.28, 0.96], [0.96, 0.28], [0.71, 0.71]] as const), equal = a === b0, angle = r.pick([0, 60, 90, 120, 180]), b = b0, A = equal ? Math.SQRT1_2 : a, B = equal ? Math.SQRT1_2 : b, c = cosine(angle), p = 0.5 + A * B * c, second = r.chance(0.4), ask = second ? 1 - p : p;
      if (ask < 0.015) return null;
      const which = second ? "second" : "first", sign = second ? "−" : "+";
      return {
        question: `${story}. Its state is ${a} × even + ${b} × odd. Some time later the two arrows have turned at different rates, and there is an angle of ${angle}° between them. What is the chance to find it at the ${which} ${home} at that moment, in percent? (The first ${home} is (even + odd) / √2, the second (even − odd) / √2.)`,
        right: { value: 100 * ask, why: `The arrow for the ${which} ${home} is made of the two arrows ${second ? "taken from each other" : "put together"}, over √2. Its square is ½ (${a}² + ${b}² ${sign} 2 × ${a} × ${b} × cos ${angle}°) = ${num(ask)}.` },
        wrong: [
          { value: 50, why: angle === 90 ? "" : "You added the two chances. But even and odd both lead to the same place, and nobody can tell which it was. So the arrows add first.", mistake: "wrong-things-added", work: [`½ × ${a}² + ½ × ${b}² = 0.5`] },
          { value: 100 * (1 - ask), why: `That is the chance for the other ${home}.`, mistake: "lost-direction", work: [`½ (1 ${second ? "+" : "−"} 2 × ${a} × ${b} × cos ${angle}°) = ${num(1 - ask)}`] },
          { value: 100 * a * a, why: "That is the chance for even. It stays the same all the time, but it does not tell in which place it is.", mistake: "stopped-early", work: [`${a}² = ${num(a * a)}`] },
          { value: 100 * (second ? 0.5 - A * B : 0.5 + A * B), why: `You left out the angle of ${angle}° between the arrows. They no longer point the same way.`, mistake: "one-part-only", work: [`½ (${a} ${second ? "−" : "+"} ${b})² = ${num(second ? 0.5 - A * B : 0.5 + A * B)}`] },
        ].filter((w) => w.value > 0.5 && w.why),
        typed: { unit: "%", hint: "Two arrows with an angle between them. How long is their sum, or their difference? Its square, halved, is the chance." },
        solution: [`The arrow for the ${which} ${home} is (${a} × even arrow ${sign} ${b} × odd arrow) / √2.`, `Two arrows of the lengths ${a} and ${b} with ${angle}° between them: the square of their ${second ? "difference" : "sum"} is ${a}² + ${b}² ${sign} 2 × ${a} × ${b} × cos ${angle}°.`, `${equal ? "0.71 is short for 1/√2, so the two squares make exactly 1" : "The two squares make 1"}, and cos ${angle}° is ${num(c)}. So it is 1 ${sign} ${num(2 * A * B)} × ${c < 0 ? `(${num(c)})` : num(c)} = ${num(2 * ask)}.`, `Half of that is ${num(ask)}, so ${num(100 * ask)} percent.`],
        sense: "The chance for even is all the time the same. Only where it is found goes up and down.",
        // Another way: write out both arrows with their two parts, and really wait with a link that turns them apart.
        proof: () => { const s2 = Math.SQRT1_2, c0 = [[(A + B) * s2, 0], [(A - B) * s2, 0]] as [number, number][], w = waited(c0, [[0, -0.5], [-0.5, 0]], (angle * Math.PI) / 180); return 100 * size2(w[second ? 1 : 0]); },
      };
    }
    const [a, b0] = r.pick(PAIRS), b = b0 * r.sign(), low = -r.pick([1, 2, 3, 4, 5, 6]), gap = r.pick([1, 2, 3, 4, 6]), high = low + gap, p = (a + b) ** 2 / 2, mean = p * low + (1 - p) * high;
    if (p < 0.02 || p > 0.98 || Math.abs(mean) < 0.2) return null;
    return {
      question: `An electron is shared by two equal metal dots. The even state has the energy ${num(low)} meV, the odd one ${num(high)} meV. Now the amplitudes are ${num(a)} for the first dot and ${num(b)} for the second. You make many such copies, leave them alone for ${later}, and then measure the energy of each. What is the average, in meV?`,
      right: { value: mean, why: `Even has the chance (${num(a)} ${plus(b)})² / 2 = ${num(p)}, odd has ${num(1 - p)}. The average is ${num(p)} × (${num(low)}) + ${num(1 - p)} × ${high < 0 ? `(${num(high)})` : num(high)} = ${num(mean)} meV.` },
      wrong: [
        { value: low, why: "They are left alone, so none of them can give energy away. They do not all go down to the lowest level.", mistake: "settles-by-itself", work: [`all in the even state: ${num(low)}`] },
        { value: (low + high) / 2, why: "That would be right if even and odd were equally likely. Here they are not.", mistake: "equal-shares", work: [`(${num(low)} ${plus(high)}) / 2 = ${num((low + high) / 2)}`] },
        { value: (1 - p) * low + p * high, why: "The two chances are exchanged. For even you add the amplitudes, for odd you subtract them.", mistake: "lost-direction", work: [`${num(1 - p)} × (${num(low)}) + ${num(p)} × ${high < 0 ? `(${num(high)})` : num(high)} = ${num((1 - p) * low + p * high)}`] },
        { value: a * a * low + b * b * high, why: "You used the chances of the two dots. The energies belong to even and odd.", mistake: "wrong-things-added", work: [`${num(a * a)} × (${num(low)}) + ${num(b * b)} × ${high < 0 ? `(${num(high)})` : num(high)} = ${num(a * a * low + b * b * high)}`] },
      ],
      typed: { unit: "meV", hint: "Every single measurement gives one of the two energies. How often does each of them come?" },
      solution: [`Chance for even: (${num(a)} ${plus(b)})² / 2 = ${num(p)}. The rest, ${num(1 - p)}, is odd.`, `Even and odd both stay what they are, so after ${later} the chances are still the same.`, `Average: ${num(p)} × (${num(low)}) = ${num(p * low)}, and ${num(1 - p)} × ${high < 0 ? `(${num(high)})` : num(high)} = ${num((1 - p) * high)}.`, `Together ${num(mean)} meV.`],
      sense: `No single measurement gives ${num(mean)}. Each one gives ${num(low)} or ${num(high)}, and the average lies between them.`,
      proof: () => { const E = (low + high) / 2, A = (high - low) / 2, c = waited([[a, 0], [b, 0]], [[E, -A], [-A, E]], 2.3), h = [[E, -A], [-A, E]]; let sum = 0; for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) sum += h[i][j] * (c[i][0] * c[j][0] + c[i][1] * c[j][1]); return sum; },
    };
  }
  if (r.chance(0.55)) {
    const [x, y, z, n] = r.pick(THREES), c1 = x * r.sign(), c2 = y * r.sign(), c3 = z * r.sign(), odd = r.chance(0.35), pOdd = (c1 - c3) ** 2 / 2 / (n * n), p = odd ? pOdd : 1 - pOdd, frac = (k: number) => `${num(k)}/${n}`;
    const what = r.pick(["Three equal atoms stand in a row and share an electron", "Three equal traps in a row hold one atom", "Three equal metal dots in a row share an electron"]);
    if (p < 0.02 || p > 0.98) return null;
    return {
      question: `${what}. The amplitudes are ${frac(c1)} on the left, ${frac(c2)} in the middle and ${frac(c3)} on the right. A mirror swaps left and right and leaves the middle where it is. It is left alone for ${later}. What is then the chance to find the state ${odd ? "odd" : "even"}, in percent?`,
      right: { value: 100 * p, why: odd ? `Odd means equal and opposite on the two sides and nothing in the middle. The amplitude is (left − right) / √2, and its square is ${num(p)}.` : `Even are the middle and the sum of the two sides: ${frac(c2)} squared, plus (left + right)² / 2. Together ${num(p)}.` },
      wrong: [
        { value: 100 * (1 - p), why: `That is the chance for ${odd ? "even" : "odd"}.`, mistake: "lost-direction", work: [`1 − ${num(p)} = ${num(1 - p)}`] },
        odd ? { value: (100 * (c1 - c3) ** 2) / (n * n), why: "The factor 1/√2 is missing. In the odd state each side has 0.71, not 1.", mistake: "lost-factor", work: [`(${num(c1)} ${plus(-c3)})² / ${n * n} = ${num((c1 - c3) ** 2 / (n * n))}`] } : { value: (100 * (c1 + c3) ** 2) / 2 / (n * n), why: "You forgot the middle. The mirror leaves it as it is, so it is even as well.", mistake: "one-part-only", work: [`(${num(c1)} ${plus(c3)})² / 2 / ${n * n} = ${num((c1 + c3) ** 2 / 2 / (n * n))}`] },
        { value: 50, why: "Nothing makes it settle at half and half. Even stays even and odd stays odd.", mistake: "settles-by-itself", work: ["after a long time: half and half"] },
        { value: (100 * (x * x + z * z)) / (n * n), why: "That is the chance to find it on one of the two sides. Even and odd are another question.", mistake: "wrong-things-added", work: [`(${x * x} + ${z * z}) / ${n * n} = ${num((x * x + z * z) / (n * n))}`] },
      ],
      typed: { unit: "%", hint: "Which lists of three does the mirror leave as they are, and which one changes its sign? How much of each is in this state?" },
      solution: ["The mirror swaps the first and the third number. Two lists stay as they are, 0, 1, 0 and 0.71, 0, 0.71. Both are even. The list 0.71, 0, −0.71 changes its sign, so it is odd.", `Odd: the amplitude is (${frac(c1)} ${c3 < 0 ? "+" : "−"} ${Math.abs(c3)}/${n}) / √2, and its square is ${num((c1 - c3) ** 2)} / ${2 * n * n} = ${num(pOdd)}.`, `Even is all the rest: 1 − ${num(pOdd)} = ${num(1 - pOdd)}.`, `The row is the same from both ends, so these numbers stay, also after ${later}: ${num(100 * p)} percent.`],
      sense: "It does not matter how strongly the neighbors are linked. That the row looks alike from both ends is enough.",
      proof: () => { const c = waited([[c1 / n, 0], [c2 / n, 0], [c3 / n, 0]], [[0.3, -0.6, 0], [-0.6, 0.9, -0.6], [0, -0.6, 0.3]], 9.1), side = size2([c[0][0] - c[2][0], c[0][1] - c[2][1]]) / 2; return 100 * (odd ? side : 1 - side); },
    };
  }
  const [a, b] = r.pick([[0.6, 0.8], [0.8, 0.6], [0.28, 0.96], [0.96, 0.28]] as const), beta = r.pick([0, 60, 90, 120, 180]), odd = r.chance(0.4), cos = cosine(beta), p = 0.5 + (odd ? -1 : 1) * a * b * cos;
  if (p < 0.015 || p > 0.985) return null;
  const word = odd ? "odd" : "even", sign = odd ? "−" : "+";
  return {
    question: `${story}. The arrow for the first ${home} is ${a} long, the one for the second ${b}, and there is an angle of ${beta}° between them. It is left alone for ${later}. What is then the chance to find it ${word}, in percent?`,
    right: { value: 100 * p, why: `The ${word} arrow is the ${odd ? "difference" : "sum"} of the two over √2. Its square is ½ (${a}² + ${b}² ${sign} 2 × ${a} × ${b} × cos ${beta}°) = ${num(p)}, and that stays.` },
    wrong: [
      { value: 100 * (1 - p), why: `That is the chance for ${odd ? "even" : "odd"}.`, mistake: "lost-direction", work: [`1 − ${num(p)} = ${num(1 - p)}`] },
      ...(beta === 90 ? [{ value: (100 * (a + b) ** 2) / 2, why: "You added the two lengths. The arrows stand at a right angle, so neither helps the other nor works against it.", mistake: "wrong-things-added", work: [`(${a} + ${b})² / 2 = ${num((a + b) ** 2 / 2)}`] }] : [{ value: 50, why: "Nothing makes it settle at half and half. The shares are what they are now.", mistake: "settles-by-itself", work: ["after a long time: half and half"] }]),
      { value: (100 * (odd ? a - b : a + b) ** 2) / 2, why: `You left out the angle between the arrows. They can be ${odd ? "taken from each other" : "added"} like numbers only when they lie along one line.`, mistake: "one-part-only", work: [`(${a} ${sign} ${b})² / 2 = ${num((odd ? a - b : a + b) ** 2 / 2)}`] },
      { value: 100 * a * a, why: `That is the chance for the first ${home}. Even and odd are asked.`, mistake: "stopped-early", work: [`${a}² = ${num(a * a)}`] },
    ],
    typed: { unit: "%", hint: `The amplitude for ${word} is the ${odd ? "difference" : "sum"} of the two arrows over √2. How long is it, with this angle between them?` },
    solution: [`Even is (first + second) / √2, odd is (first − second) / √2.`, `The square of the ${odd ? "difference" : "sum"} of two arrows is ${a}² + ${b}² ${sign} 2 × ${a} × ${b} × cos ${beta}°, with cos ${beta}° = ${num(cos)}.`, `That is 1 ${sign} ${num(2 * a * b)} × ${cos < 0 ? `(${num(cos)})` : num(cos)} = ${num(2 * p)}, and half of it is ${num(p)}.`, `The two places are equal, so the chance is the same after ${later}: ${num(100 * p)} percent.`],
    sense: "The angle counts. The same two chances for the two places can be nearly all even or nearly all odd.",
    proof: () => { const t = (beta * Math.PI) / 180, c = waited([[a, 0], [b * Math.cos(t), b * Math.sin(t)]], [[0.2, -0.7], [-0.7, 0.2]], 7.7), s = odd ? -1 : 1; return (100 * size2([c[0][0] + s * c[1][0], c[0][1] + s * c[1][1]])) / 2; },
  };
};

const numberStays: Idea = {
  id: "number-stays", name: "Even stays even, odd stays odd",
  spot: "A state and its mirror image, the words even and odd, or a chance that is asked after a long wait.",
  teach: [
    "Two coins lie on a table, and you do not know what they show. Somebody tells you: \"Whatever I do, I always turn over both at once.\" Then one thing you do know for all time: if they were alike, they stay alike, and if they were different, they stay different. You need not know when or how often the coins were turned.",
    "A symmetry does the same for a state. Reflect an even state, and it comes back as it was. Now let it wait. Waiting treats both sides alike, so the state that has waited is also its own mirror image. Even has stayed even. An odd state changes its sign in the mirror, and it does so later too.",
    "Most states are neither. Home 1 alone is half even and half odd. Then the two parts run side by side. Their arrows turn at different rates, so the electron swings over to the other home and back. But neither arrow gets longer or shorter. So the chance for even is the same today and in a year.",
    "To find that chance, take the sum of the two amplitudes for even, or the difference for odd, divide by √2, and square.",
  ],
  see: {
    demo: { plot: "evenkeep" },
    guess: "Start in the even state. With equal homes nothing happens. Now set the lopsidedness to 1 and keep the link at 0.5. How far do you think the chance of still being even will fall: to nothing, to a half, or hardly at all?",
    saw: "It falls to 50 percent at the worst moments and comes back to 100 in between. The least chance is 4a²/(4a² + d²), here 1/(1 + 1). Make the link stronger, and the same lopsidedness does less harm. A symmetry that is only slightly broken is still nearly kept.",
  },
  plan: [
    "Are the two sides really equal? Only then do even and odd stay.",
    "Even part: (first + second) / √2. Odd part: (first − second) / √2.",
    "Square it for the chance. This chance does not change while you wait.",
    "If a place is asked, put the two arrows together again, with the angle that is now between them.",
  ],
  say: {
    ask: "An electron swings to and fro between two equal homes. How can you then say that something is conserved?",
    points: ["Where it is does change", "The state is a sum of an even and an odd part", "Each part only turns, and its length stays", "So the chance for even stays the same all the time"],
    model: "The place is not conserved, that is true. But I can write its state as a sum of an even part and an odd part. Each of them only turns while time goes on, and its length does not change. So whenever I ask whether the state is even, the chance is the same. The swinging comes only from the angle between the two arrows.",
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
      question: `${who} is in a state with m = ${half(m)}. You turn your axes by ${axes}° about the axis to which m refers. By how many degrees does the arrow of its amplitude turn?`,
      right: { value: arrow, why: `The arrow turns m times as far as the axes: ${half(m)} × ${axes}° = ${num(arrow)}°.` },
      wrong: [
        { value: axes, why: `${axes}° is the angle of your axes. The arrow has its own angle, m times as large.`, mistake: "one-angle-for-another", work: ["the arrow turns with the axes"] },
        { value: axes / m, why: "You divided by m. With a larger m the arrow turns farther, not less far.", mistake: "upside-down", work: [`${axes} / ${num(m)} = ${num(axes / m)}`] },
        { value: 360 * m, why: "That is how far it turns for a full turn of the axes.", mistake: "one-part-only", work: [`${half(m)} × 360° = ${num(360 * m)}°`] },
        { value: axes / 2, why: "Half as far is right only for a spin one half.", mistake: "one-angle-for-another", work: [`${axes}° / 2 = ${num(axes / 2)}°`] },
      ],
      typed: { unit: "°", hint: "The factor is e^(imφ). Which angle stands in it?" },
      solution: [`The factor for a turn of the axes by φ is e^(imφ), an arrow of length 1 at the angle m φ.`, `Here that is ${half(m)} × ${axes}° = ${num(arrow)}°.`],
      sense: `Turn the axes once around, and the arrow makes ${half(m)} ${m <= 1 ? "turn" : "turns"}.${m === 0.5 || m === 1.5 ? " It ends up reversed, as is right for half of an odd number." : " It is back where it was."}`,
      proof: () => { let x = 1, y = 0, sum = 0; const t = (m * axes * Math.PI) / 180 / 500; for (let i = 0; i < 500; i++) { const [p, q] = [x * Math.cos(t) - y * Math.sin(t), x * Math.sin(t) + y * Math.cos(t)]; sum += Math.atan2(x * q - y * p, x * p + y * q); [x, y] = [p, q]; } return (sum * 180) / Math.PI; },
    };
    const right = m, given = r.pick([10, 20, 30, 40, 50, 60, 80]), seen = m * given;
    return {
      question: `${who} is in a state of definite angular momentum about an axis. When you turn your axes by ${given}° about it, the arrow of the amplitude turns by ${num(seen)}° the same way. How much angular momentum has it about this axis, in units of ħ?`,
      right: { value: right, why: right === 1 ? "The arrow turns just as far as the axes, so m is 1, and the angular momentum is one ħ." : `The arrow turns ${num(seen)} / ${given} = ${num(right)} times as far as the axes. That number is m, and the angular momentum is mħ.` },
      wrong: [
        { value: given / seen, why: "The fraction is upside down. m says how much farther the arrow turns than the axes.", mistake: "upside-down", work: [`${given} / ${num(seen)} = ${num(given / seen)}`] },
        { value: seen, why: "That is the angle of the arrow. It has to be compared with the angle of the axes.", mistake: "stopped-early", work: [`the arrow turns by ${num(seen)}°`] },
        { value: seen / 360, why: "You compared with a full turn. What counts is how far the axes were turned.", mistake: "one-angle-for-another", work: [`${num(seen)} / 360 = ${num(seen / 360)}`] },
      ],
      typed: { unit: "ħ", hint: "How many times as far as your axes does the arrow turn?" },
      solution: ["For a state of definite angular momentum the factor is e^(imφ).", `So m = angle of the arrow / angle of the axes = ${num(seen)} / ${given} = ${num(right)}.`, `The angular momentum about this axis is ${num(right)} ħ.`],
      sense: Number.isInteger(m) ? "A whole number, as it has to be for a wave that fits on a ring and for light." : "Half of an odd number. That is allowed for a spin, though not for a wave on a ring.",
      proof: () => solve((k) => Math.sin(((k * given - seen) * Math.PI) / 180), m - 0.4, m + 0.45),
    };
  }
  if (level === 2) {
    const kind = r.int(0, 2);
    if (kind === 0) {
      const [who, waves] = r.pick([["An electron", [0.4, 0.5, 0.8, 1, 1.2, 2]], ["A neutron", [0.1, 0.15, 0.2, 0.3, 0.4]], ["A helium atom", [0.05, 0.08, 0.1]]] as const), wave: number = r.pick(waves), a = round(wave * r.pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.6, 0.75, 1.5]), 4), turn = (360 * a) / wave;
      return {
        question: `${who} has a definite momentum, with a wavelength of ${wave} nm. You shift your axes along its way by ${num(a)} nm. By how many degrees does the arrow of its amplitude turn?`,
        right: { value: turn, why: `In one wavelength it turns once around. ${num(a)} nm is ${num(a / wave)} of a wavelength, so ${num(a / wave)} × 360° = ${num(turn)}°.` },
        wrong: [
          { value: (360 * wave) / a, why: "The fraction is upside down. A larger shift turns the arrow farther.", mistake: "upside-down", work: [`${wave} / ${num(a)} × 360° = ${num((360 * wave) / a)}°`] },
          { value: (2 * Math.PI * a) / wave, why: "That is the angle in radians. In degrees a full turn is 360.", mistake: "lost-factor", work: [`2π × ${num(a)} / ${wave} = ${num((2 * Math.PI * a) / wave)}`] },
          { value: (180 * a) / wave, why: "You gave one wavelength only half a turn. In a whole wave the arrow goes once around.", mistake: "lost-factor", work: [`${num(a / wave)} × 180° = ${num((180 * a) / wave)}°`] },
          { value: 360 * a, why: "You left out the wavelength. The arrow turns once around in each wavelength and not in each nm.", mistake: "one-part-only", work: [`${num(a)} × 360° = ${num(360 * a)}°`] },
        ],
        typed: { unit: "°", hint: "How far does the arrow turn in one whole wavelength? Which part of a wavelength is the shift?" },
        solution: ["A state of definite momentum gets the factor e^(ika) when you shift by a.", `k is one full turn for each wavelength, 360° in ${wave} nm.`, `The shift is ${num(a)} / ${wave} = ${num(a / wave)} of a wavelength, so the arrow turns by ${num(a / wave)} × 360° = ${num(turn)}°.`],
        sense: "All arrows of the state turn by this same angle, so nobody can see it. That is why the momentum stays.",
        proof: () => { const steps = 1000, k = (2 * Math.PI) / wave; let sum = 0; for (let i = 0; i < steps; i++) sum += (k * a) / steps; return (sum * 180) / Math.PI; },
      };
    }
    if (kind === 1) {
      const m = r.int(1, 6), radius = r.pick([0.1, 0.14, 0.2, 0.25, 0.3, 0.5, 1, 2]), v = (116 * m) / radius;
      return {
        question: `An electron runs around a ring with a radius of ${radius} nm in the state m = ${m}. How fast does it move, in km/s? (For an electron ħ divided by its mass is 116 nm × km/s.)`,
        right: { value: v, why: `Momentum times radius is mħ, here ${m === 1 ? "" : m}ħ. So the speed is ${m} × 116 / ${radius} = ${num(v)} km/s.` },
        wrong: [
          { value: 116 * m * radius, why: "You multiplied by the radius. For the same angular momentum a larger ring means a smaller speed.", mistake: "upside-down", work: [`${m} × 116 × ${radius} = ${num(116 * m * radius)}`] },
          { value: v / (2 * Math.PI), why: "You divided by the way around. Angular momentum is momentum times the radius, and the 2π is already in ħ.", mistake: "lost-factor", work: [`${m} × 116 / (2π × ${radius}) = ${num(v / (2 * Math.PI))}`] },
          ...(m > 1 ? [{ value: 116 / radius, why: `That is the speed for m = 1. Here the arrow turns ${m} times on the way around, so the wave is ${m} times as short.`, mistake: "one-part-only", work: [`116 / ${radius} = ${num(116 / radius)}`] }] : [{ value: v * 2 * Math.PI, why: "You used h in place of ħ. That is 2π times as much.", mistake: "lost-factor", work: [`2π × 116 / ${radius} = ${num(v * 2 * Math.PI)}`] }]),
        ],
        typed: { unit: "km/s", hint: "How large is its angular momentum? That is also mass × speed × radius." },
        solution: [`The state has the angular momentum ${m === 1 ? "" : m}ħ.`, "For something on a ring that is momentum times radius: mass × speed × radius.", `So speed = ${m} × (ħ / mass) / radius = ${m} × 116 / ${radius} = ${num(v)} km/s.`],
        sense: `Light is much faster, 300,000 km/s. In a hydrogen atom an electron moves at about 2,200 km/s.`,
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
        { value: turns * 2 * Math.PI, why: "That is the angle in radians. A full turn is 2π of them.", mistake: "lost-factor", work: [`ħ = 4.136 / 6.28 = 0.658`, `${num(E * t)} / 0.658 = ${num(turns * 2 * Math.PI)}`] },
        { value: 4.136 / (E * t), why: "The fraction is upside down. More energy and more time both mean more turns.", mistake: "upside-down", work: [`4.136 / ${num(E * t)} = ${num(4.136 / (E * t))}`] },
        { value: E / 4.136, why: "That is how many turns it makes in 1 fs.", mistake: "one-part-only", work: [`${E} / 4.136 = ${num(E / 4.136)}`] },
      ],
      typed: { unit: "turns", hint: "How large is the angle E t/ħ? How many radians are in one turn?" },
      solution: ["The angle of the arrow is E t/ħ, in radians.", "One turn is 2π radians. So the number of turns is E t/(2πħ), and 2πħ is h.", `${E} × ${t} / 4.136 = ${num(turns)} turns.`],
      sense: "Waiting is one more thing that you can do to a state, as turning and shifting are. The number that belongs to it is the energy.",
      proof: () => { let angle = 0; const w = E / (4.136 / (2 * Math.PI)); for (let i = 0; i < 1000; i++) angle += (w * t) / 1000; return angle / (2 * Math.PI); },
    };
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const [m1, m2] = r.pick([[2, -1], [2, 1], [3, 1], [1, -1], [3, 0], [2, -2], [4, 1], [0.5, -0.5], [1.5, -0.5], [1.5, -1.5], [5, 2], [3, -2]] as const), gap = m1 - m2, first = 360 / gap, who = Number.isInteger(m1) ? "An electron on a ring" : m1 === 0.5 ? "An electron with spin one half" : "A nucleus of spin 3/2";
    return {
      question: `${who} is in a mixture of two states, m = ${half(m1)} and m = ${half(m2)}. You turn your axes slowly about this axis. After how many degrees does the state look exactly the same again for the first time, apart from a common turn of its arrows?`,
      right: { value: first, why: `One arrow turns by ${half(m1)} φ, the other one by ${half(m2)} φ. The angle between them grows by ${num(gap)} φ, and it is a full turn at 360 / ${num(gap)} = ${num(first)}°.` },
      wrong: [
        { value: 360, why: "At 360° it is surely the same again, but not for the first time. The two arrows are in step earlier.", mistake: "one-angle-for-another", work: ["once around: 360°"] },
        { value: 360 / m1, why: "You watched only the first arrow. What can be seen is the angle between the two.", mistake: "one-part-only", work: [`360 / ${num(m1)} = ${num(360 / m1)}`] },
        ...(m1 + m2 !== 0 && m1 + m2 !== gap ? [{ value: 360 / Math.abs(m1 + m2), why: `You used the sum of the two numbers. How far the arrows get apart goes with their difference, ${half(m1)} − ${m2 < 0 ? `(${half(m2)})` : half(m2)} = ${num(gap)}.`, mistake: "lost-direction", work: [`360 / ${num(Math.abs(m1 + m2))} = ${num(360 / Math.abs(m1 + m2))}`] }] : []),
        { value: 180 / gap, why: "There the two arrows have moved half a turn apart. That is another state, as different as it can be.", mistake: "lost-factor", work: [`180 / ${num(gap)} = ${num(180 / gap)}`] },
      ],
      typed: { unit: "°", hint: "Each of the two arrows turns at its own rate. When is the angle between them back to what it was?" },
      solution: [`Turning the axes by φ turns the first arrow by ${half(m1)} φ and the second one by ${half(m2)} φ.`, "A common turn of both cannot be seen. What can be seen is the angle between them.", `It grows by (${half(m1)} − ${m2 < 0 ? `(${half(m2)})` : half(m2)}) φ = ${num(gap)} φ.`, `It is back when ${num(gap)} φ = 360°, so φ = ${num(first)}°.`],
      sense: gap > 1 ? gap === 2 ? "So around the axis the picture comes twice, as with the letter S: turn it upside down, and it looks the same." : `So around the axis the picture repeats ${num(gap)} times, like a flower with ${num(gap)} petals.` : "Here it takes the whole turn. For a spin one half the common factor is then −1, and that cannot be seen.",
      proof: () => { for (let d = 1; d <= 720; d += 0.25) if (sameAgain(m1, m2, 0.5, d, 1) > 0.999999) return d; return 0; },
    };
  }
  if (kind === 1) {
    const [m1, m2] = r.pick([[1, -1], [2, -1], [2, 0], [3, 1], [1, 0], [0.5, -0.5], [2, 1], [3, 0], [1.5, 0.5], [2, -2]] as const), gap = m1 - m2, phi = r.pick([15, 20, 30, 40, 45, 50, 60, 75]), p = Math.cos((gap * phi * Math.PI) / 360) ** 2;
    if (p < 0.02 || p > 0.97) return null;
    const who = Number.isInteger(m1) ? (m1 === 1 && m2 === -1 ? "A photon is polarized straight along x, which means that it" : "An electron on a ring") : m1 === 0.5 ? "An electron with its spin lying to the side" : "A nucleus of spin 3/2";
    return {
      question: `${who} is in equal parts of m = ${half(m1)} and m = ${half(m2)}. You turn the whole measuring device by ${phi}° about this axis and ask for the same state as before, seen from the turned device. What is the chance to get a yes, in percent?`,
      right: { value: 100 * p, why: `The two arrows of ½ are now ${num(gap)} × ${phi}° = ${num(gap * phi)}° apart. Their sum is cos ${num((gap * phi) / 2)}° long, and its square is ${num(p)}.` },
      wrong: [
        { value: 100 * Math.sqrt(p), why: "That is the length of the sum, the amplitude. For the chance it has to be squared.", mistake: "stopped-early", work: [`cos ${num((gap * phi) / 2)}° = ${num(Math.sqrt(p))}`] },
        ...(gap !== 1 ? [{ value: 100 * Math.cos((phi * Math.PI) / 360) ** 2, why: `You turned the arrows apart by ${phi}°, as much as the device. They move apart ${num(gap)} times as fast.`, mistake: "one-angle-for-another", work: [`cos² ${num(phi / 2)}° = ${num(Math.cos((phi * Math.PI) / 360) ** 2)}`] }] : []),
        { value: 100 * Math.cos((gap * phi * Math.PI) / 180) ** 2, why: `${num(gap * phi)}° is the angle between the two arrows. Their sum lies in the middle, half as far from each.`, mistake: "lost-factor", work: [`cos² ${num(gap * phi)}° = ${num(Math.cos((gap * phi * Math.PI) / 180) ** 2)}`] },
        { value: 50, why: "You squared each arrow and added. But nobody can tell which of the two it was, so the arrows add first.", mistake: "wrong-things-added", work: ["½² + ½² = 0.5"] },
      ].filter((w) => w.value > 0.3),
      typed: { unit: "%", hint: "Two arrows, each ½ long, and each turns m times as far as the device. How long is their sum?" },
      solution: [`The amplitude is a sum of two arrows. Each is 1/√2 × 1/√2 = ½ long, one factor for being in this part and one for being asked for it.`, `Turning by ${phi}° turns the first one by ${num(m1 * phi)}° and the second one by ${num(m2 * phi)}°. So they are ${num(gap * phi)}° apart.`, `Two equal arrows of ½ with this angle between them have a sum of the length cos ${num((gap * phi) / 2)}° = ${num(Math.sqrt(p))}.`, `The square is ${num(p)}, so ${num(100 * p)} percent.`],
      sense: m1 === 1 && m2 === -1 ? "For light this is the old rule for two polarizing filters, cos² φ." : `At a turn of ${num(360 / gap)}° it is 100 percent again.`,
      proof: () => 100 * sameAgain(m1, m2, 0.5, phi),
    };
  }
  const [crystal, b] = r.pick([["In a row", 0.3], ["In a crystal of iron", 0.29], ["In a crystal of copper", 0.26], ["In a row", 0.4], ["In a row", 0.5], ["In a crystal of lead", 0.35], ["In a row", 0.25]] as const), full = (2 * Math.PI) / b, n = r.int(1, 2), rest = round(full * r.pick([0.1, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4]), 2), k = round(rest + n * full, 2), small = k - n * full;
  return {
    question: `${crystal} the atoms stand ${b} nm apart. A neutron that flies along them has the wave number k = ${num(k)} for each nm. Only the factor e^(ikb) for a shift by one atom is conserved. What is the smallest k above zero that has the same factor, for each nm?`,
    right: { value: small, why: `Adding 2π/b = 6.283 / ${b} = ${num(full, 4)} to k turns the arrow once more around and changes nothing. ${num(k)} − ${n === 1 ? "" : `${n} × `}${num(full, 4)} = ${num(small)}.` },
    wrong: [
      { value: Math.abs(k - n * (Math.PI / b)), why: "You took off π/b. That is only half a turn for one step, and half a turn changes the sign of the factor.", mistake: "lost-factor", work: [`3.142 / ${b} = ${num(Math.PI / b)}`, `${num(k)} − ${n === 1 ? "" : `${n} × `}${num(Math.PI / b)} = ${num(k - (n * Math.PI) / b)}`] },
      { value: k, why: "k itself is not what is conserved here. The crystal can take up whole steps of 2π/b.", mistake: "law-not-setup", work: [`k stays: ${num(k)}`] },
      { value: full, why: "That is the step itself, 2π/b. Take it off as often as possible, and ask what is left.", mistake: "stopped-early", work: [`6.283 / ${b} = ${num(full, 4)}`] },
      ...(n === 2 ? [{ value: k - full, why: "You took off one step. It can be done once more.", mistake: "one-part-only", work: [`${num(k)} − ${num(full, 4)} = ${num(k - full)}`] }] : []),
    ],
    typed: { unit: "for each nm", hint: "By how much can you change k so that the arrow makes just one full turn more on the way from one atom to the next?" },
    solution: ["From one atom to the next the arrow turns by k b.", `If k grows by 2π/b, that angle grows by a full turn, and the factor is the same. Here 2π/b = 6.283 / ${b} = ${num(full, 4)} for each nm.`, `Take that off as often as it goes: ${num(k)} − ${n === 1 ? "" : `${n} × `}${num(full, 4)} = ${num(small)} for each nm.`],
    sense: "The missing momentum is not lost. The whole crystal takes it up, in steps of h/b.",
    proof: () => { const target = [Math.cos(k * b), Math.sin(k * b)]; let best = 0, off = 9; for (let q = 0.001; q < k; q += 0.001) { const d = Math.hypot(Math.cos(q * b) - target[0], Math.sin(q * b) - target[1]); if (d < off - 1e-6) { off = d; best = q; } if (off < 0.0002) break; } return best; },
  };
};

const turningArrow: Idea = {
  id: "turning-arrow", name: "What turns when you turn",
  spot: "A state with a number m, or a wave with a wavelength, or an energy, and you turn, shift or wait. Asked is an angle, a number m, or when things look the same again.",
  teach: [
    "Turn the pedals of a bicycle once around, and the rear wheel goes around once, twice or three times. It depends on the gear. A state with the number m is like that. Turn your axes once around, and its hidden arrow goes around m times. The number m is the gear.",
    "With numbers: m = 2, and you turn by 30°. Then the arrow turns by 60°. Turn by another 30°, and it is 120°. Angles add, so factors multiply, and the only thing that does this is e^(imφ).",
    "Shifts and waits work in the same way. Shift by a, and the arrow turns by k a. Wait for a time t, and it turns by E t/ħ, clockwise. So there are three numbers, m, k and E, one for each thing that you can do. They are angular momentum, momentum and energy, counted with ħ.",
    "One arrow alone shows nothing, for a turn of all arrows cannot be seen. Mix two states with different m, and you see the angle between their arrows. It grows with the difference of the two numbers.",
  ],
  see: {
    demo: { plot: "malus" },
    guess: "A photon polarized along x is half m = +1 and half m = −1. Turn the second filter by 45°, and the two arrows have moved 90° apart. How much light gets through? And at which angle will the picture repeat: at 90°, 180° or 360°?",
    saw: "At 45° it is one half, at 90° nothing, and at 180° all of it again. The curve repeats after 180°, because the two numbers differ by 2: 360 / 2 = 180. You can read the difference of the two m off a polarizing filter.",
  },
  plan: [
    "What is done: a turn, a shift or a wait? The number that goes with it is m, k or E/ħ.",
    "Angle of the arrow = that number × how far you turn, shift or wait.",
    "One state alone: only a common turn, and nothing can be seen.",
    "Two states: the angle between their arrows goes with the difference of their numbers.",
  ],
  say: {
    ask: "Why is the angular momentum of an electron on a ring always a whole number of ħ?",
    points: ["Its wave has an arrow at every place of the ring", "On the way around the arrow turns m times", "After one trip you are at the same place, and there is only one arrow there", "So the arrow has made whole turns"],
    model: "Its wave has one arrow at each place of the ring, and the arrow turns evenly as I go around. When I come back to the start, I must find the arrow that was there before. So on the way it has made a whole number of turns, one, two or three, but not two and a half. That number is m, and the angular momentum is m times ħ.",
  },
  step: "What can the factor be?",
  before: { lesson: "spin-half", what: "how the amplitudes change when you turn your axes, and why a full turn gives −1" },
  make: turnProblems,
};

// ---------- Which symmetry keeps what ----------

const LAWS = [
  ["the same here and there", "Momentum", "shift", "a hill or a wall makes one place different from another, and there momentum changes"],
  ["the same in every direction", "Angular momentum", "turn", "a wind or a slope prefers one direction, and there a spinning thing is twisted"],
  ["the same today and tomorrow", "Energy", "wait", "a setup that is changed from outside while it runs can gain or lose energy"],
  ["the same in the mirror", "Parity", "reflection", "the weak force tells left from right, and there an even state can become odd"],
] as const;
const LAW_MISS: Record<string, string> = {
  "Momentum": "That goes with place: the same laws here and there.",
  "Angular momentum": "That goes with turning: the same laws in every direction.",
  "Energy": "That goes with time: the same laws today and tomorrow.",
  "Parity": "That goes with reflection: the same laws in the mirror.",
};
/** Things that move among others that stay put: what stays the same, and what does not. */
const SCENES = [
  { scene: "A satellite flies on a long thin orbit around the Earth. Take the Earth as fixed", keeps: ["its angular momentum about the center of the Earth", "its energy"], loses: "its momentum", why: "Here and there are not alike, for the Earth lies in one place. So a shift is no symmetry. A turn about the Earth is one, and so is waiting.", check: "At its nearest point it is fast, and at its farthest point it is slow and flies the other way." },
  { scene: "An electron flies between two large charged plates that lie level, one above the other", keeps: ["its momentum along the plates", "its energy"], loses: "its momentum straight up", why: "Along the plates every place is like every other. Up and down they differ, for one plate pulls and the other one pushes.", check: "Its path bends toward one plate, and its motion along the plates goes on evenly." },
  { scene: "A proton flies past a very long straight charged wire", keeps: ["its momentum along the wire", "its angular momentum about the wire"], loses: "its momentum toward the wire", why: "A shift along the wire and a turn about it change nothing. A shift toward the wire does.", check: "Seen along the wire, its path is bent. Its motion along the wire goes on evenly." },
  { scene: "A small smooth ball slides around in a round bowl that stands on a table", keeps: ["its angular momentum about the upright line through the middle", "its energy"], loses: "its momentum", why: "The bowl looks the same from all sides, so a turn about its middle line is a symmetry. A shift is not, for the wall gets steeper farther out.", check: "Its path bends all the time and comes back, so its momentum surely changes." },
] as const;

const whichLaw: Idea = {
  id: "which-law", name: "Which symmetry keeps what", concept: true,
  spot: "Something is conserved or is not, and you are asked for the symmetry behind it. Or a situation is given, and you are asked what stays the same.",
  teach: [
    "You walk through a dark hall with a cup of tea, full to the rim. If the floor is the same everywhere, nothing spills. A step in the floor, and you feel it. So by watching the tea you find out whether the place matters. Conservation laws are such cups of tea, one for each kind of change.",
    "Is it the same here and there? Then momentum stays. In every direction? Then angular momentum stays. At all times? Then energy stays. In the mirror? Then parity stays. Each has its own partner, and they must not be mixed up.",
    "Often there is only half a symmetry, and then half of the law is left. For a thrown ball every place to the side is as good as this one, but higher and lower are not alike. So its momentum to the side stays, and the one up and down changes.",
    "When something is not conserved, look for what you left out. The falling ball gains momentum downward, and the Earth gains just as much upward. Take both, and nothing outside is left that makes a place special. Then the total stays.",
  ],
  see: {
    demo: { module: "orbit", params: { speed: 34, distance: 1 }, sliders: ["speed", "distance"] },
    guess: "The planet starts at 34 km/s, too fast for a circle. The Sun stays put. Its speed will change along the way, so its momentum is not conserved. Which two things are? Watch the speed near the Sun and far from it.",
    saw: "It starts at a distance of 1 with 34 km/s, and at the far end, at 1.87, it does only 18.2 km/s. Distance times speed is 34 both times. That is its angular momentum, kept because the Sun pulls alike from all sides. And the energy stays, because the pull is the same today and tomorrow.",
  },
  plan: [
    "Say which things move, and what stays put around them.",
    "Try each change in your mind: shift, turn, wait, reflect. Does what stays put look the same?",
    "Name the partner of every change that makes no difference.",
    "If something is not kept, ask who took it. Take that thing along, and try again.",
  ],
  say: {
    ask: "A ball rolls down a hill and gets faster. So its momentum is not conserved. Is the law wrong?",
    points: ["The law belongs to a symmetry", "For the ball alone, higher and lower are not alike", "So a shift is no symmetry, and the momentum may change", "For ball and Earth together it is one, and the total momentum stays"],
    model: "The law is not wrong. It says that momentum stays if every place is like every other. For the ball alone that is not so, for the hill makes one place lower than the next. If I take the Earth along and shift both, nothing changes any more. And the total momentum of ball and Earth does stay: the Earth gets the opposite push, only nobody notices.",
  },
  step: "Four laws from one line",
  before: { lesson: "symmetry", what: "the first look at symmetries and the laws that go with them" },
  make: fromCases({
    1: [
      (r) => {
        const [i, j, k] = r.some([0, 1, 2, 3], 3), [same, kept, act, proof] = LAWS[i], place = r.pick(["in a laboratory on the Moon", "deep inside a star", "in a galaxy far away", "in a particle that nobody has studied yet"]);
        return {
          question: `The laws are ${same}. What stays the same because of that, even ${place}?`,
          right: [kept, `It is the partner of a ${act}. A state that is only multiplied by a number when you do a ${act} keeps that number.`],
          wrong: [[LAWS[j][1], LAW_MISS[LAWS[j][1]], "wrong-partner"], [LAWS[k][1], LAW_MISS[LAWS[k][1]], "wrong-partner"]],
          solution: [`"${capital(same)}" means that a ${act} makes no difference: do it and wait, or wait and do it.`, `The number that belongs to a ${act} then stays as it is.`, `For a ${act} that number is ${kept === "Parity" ? "+1 or −1, the parity" : `the ${kept.toLowerCase()}`}.`],
          sense: "The proof is the same line in all four cases. It does not ask what the thing is made of.",
          because: `Test it by breaking it: ${proof}.`,
        };
      },
      (r) => {
        const thing = r.pick(["A stone falls from a tower", "An apple drops from a tree", "A hailstone falls from a cloud", "A waterdrop falls from a tap"]), side = r.pick(["to the side", "along the ground", "to the east"]);
        return {
          question: `${thing}. Leave the air out. Its momentum downward grows, but its momentum ${side} stays. Why this difference?`,
          right: [`A shift ${side} changes nothing for it, but a shift up or down does`, "At another height it has another potential energy. To the side every place is like this one."],
          wrong: [["Momentum is always conserved, so the growing downward only seems so", "It is real: first the thing was at rest, and now it moves. For this thing alone up and down are not alike, because the Earth stays put below it.", "law-not-setup"], ["It falls the same way today and tomorrow, and that keeps only one part of its momentum", "Today and tomorrow go with the energy. For momentum ask about places.", "wrong-partner"]],
          solution: ["Momentum goes with shifts, one part of it for each direction.", `Shift the whole fall 10 meters ${side}: it goes just the same. So the momentum ${side} stays.`, "Shift it 10 meters up: now it has farther to fall and gets faster. So the momentum up and down need not stay, and it does not."],
          sense: "Take the Earth along and shift both, and up and down is a symmetry as well. The Earth gains the same momentum upward.",
          because: "A force changes momentum only along its own direction. Gravity points straight down, so it cannot do anything to the other part.",
        };
      },
      (r) => {
        const s = r.pick(SCENES);
        return {
          question: `${s.scene}. Leave out friction. Which of these does not stay the same?`,
          right: [capital(s.loses), s.why],
          wrong: [[capital(s.keeps[0]), "There is a symmetry for this one here. Try the shift or the turn that goes with it: nothing around it looks different.", "wrong-partner"], [capital(s.keeps[1]), s.keeps[1] === "its energy" ? "Nothing around it changes as time goes on, so the energy stays." : "Turn everything about the wire, and nothing looks different. So this one stays.", "wrong-partner"]],
          solution: ["Look at what stays put, and try the changes one by one.", s.why, `So ${s.keeps[0]} and ${s.keeps[1]} stay, and ${s.loses} does not.`],
          sense: "As much symmetry as there is, as much is conserved. No more and no less.",
          because: s.check,
        };
      },
    ],
    2: [
      (r) => {
        const [what, why, proof] = r.pick([
          ["A child stands on a swing and bends and stretches the knees in time, and the swing goes higher and higher", "The swing is another one from moment to moment, sometimes shorter and sometimes longer. So it matters when you start.", "The energy comes from the legs of the child. Count the food in the muscles as well, and the total stays."],
          ["A magnet is made stronger while an electron runs around in it, and the electron gets faster", "The surroundings of the electron are not the same now and later. So it matters when you start.", "The energy comes from the power supply of the magnet. Count that in, and the total stays."],
          ["The walls of a box move together, and the atoms in it get faster and faster", "The box is smaller now than it was before. So for the atoms now and later are not alike.", "The energy comes from whoever pushes the walls. Count that in, and the total stays."],
        ] as const);
        return {
          question: `${what}. Which symmetry is missing?`,
          right: ["Waiting: it makes a difference when you begin", why],
          wrong: [["Shifting: it makes a difference where it stands", "Put the whole thing somewhere else, and it goes just the same. What is not alike is earlier and later.", "wrong-partner"], ["None. The laws are the same at all times, so its energy must stay", "The laws are. But something outside is changed while it runs, and that is what counts here.", "law-not-setup"]],
          solution: ["What is not conserved here is the energy.", "Energy goes with time: it stays if now and later are alike.", why, "So waiting is no symmetry for this thing alone, and its energy may change."],
          sense: "Whenever something gains energy, look for a setup that changes in time, and for whoever changes it.",
          because: proof,
        };
      },
      (r) => {
        const [thing, line, side] = r.pick([["An atom sits in a magnetic field that points straight up", "about the upright axis", "about a level axis"], ["A small spinning top stands on a smooth table, leaning over", "about the upright axis", "about a level axis"], ["A spinning wheel hangs on a cord from the ceiling, leaning over", "about the upright axis", "about a level axis"]] as const);
        return {
          question: `${thing}. What about its angular momentum?`,
          right: [`The part ${line} stays, the part ${side} does not`, "A turn about the one axis leaves everything around it as it is. A turn about the other one does not."],
          wrong: [["All of it stays, because the laws have no favorite direction", "The laws have none, but what stands around the thing has one. Only turns that leave it as it is count.", "law-not-setup"], ["None of it stays, because something acts on it", "Something does act. But it treats all sides of the one axis alike, so it cannot change the part about that axis.", "one-part-only"]],
          solution: ["Angular momentum has a part for each axis, and each part goes with turns about that axis.", `Turn the thing ${line}: what is around it looks just the same. So this part stays.`, `Turn it ${side}: now everything around it comes at a slant. So this part may change.`, "It does change: the thing swings around the one axis like a top."],
          sense: "Half a symmetry, half a law.",
          because: "The twist that acts on it lies always across the special axis, so it can change only the part to the side, never the part along it.",
        };
      },
      (r) => {
        const [who, whom] = r.some(PEOPLE, 2), force = r.pick(["the force that holds nuclei together", "a force that nobody has found yet", "the push of billions of atoms in a cat"]);
        return {
          question: `${who} says: "To know whether momentum is conserved, I must first know exactly how ${force} works." What does ${whom} answer?`,
          right: ["You only need to know that it acts the same way at every place", "The proof uses that Q and U may change places, and nothing else about the force."],
          wrong: [["That is right, for every force has its own conservation law", "It is the other way around. The law comes from the symmetry and is the same for all forces that have it.", "force-first"], ["Momentum is always conserved, whatever a force is like", "Not quite. A force that were different here and there by itself would break it. The symmetry is needed.", "law-not-setup"]],
          solution: ["Go through the proof: start with a state that a shift only multiplies by a number.", "Wait. Shift and wait may change places, and that is the only thing we need.", "So the later state is also multiplied by the same number.", "Nowhere did it matter how strong the force is or what it looks like."],
          sense: "That is why these laws are used first when a new particle is found. The details come later.",
          because: "Look at how it has worked in history: conservation of momentum was known two centuries before the forces in the nucleus, and it held there at once.",
        };
      },
    ],
    3: [
      (r) => {
        const b = r.pick([0.25, 0.3, 0.4, 0.5]), probe = r.pick(["X-rays", "neutrons", "electrons"]);
        return {
          question: `A crystal looks the same only after a shift by one atom, ${b} nm, or by several. ${capital(probe)} bounce off it. What does this half symmetry say about their momentum?`,
          right: ["It can change, but only by steps of a fixed size", "What is conserved is the factor for a shift by one atom. It does not notice steps of h divided by the distance of the atoms."],
          wrong: [["It is conserved exactly, because the crystal is so regular", "For that every small shift would have to be a symmetry. A shift by a third of an atom's distance is none.", "law-not-setup"], ["It can change by any amount, because the symmetry is broken", "It is only half broken. The shifts by whole atoms are still there, and they still keep something.", "one-part-only"]],
          solution: ["If every shift were allowed, k would stay exactly.", "Here only shifts by b are allowed. So only the factor e^(ikb) stays.", "Add 2π/b to k, and this factor is the same as before. So such a step is allowed.", `For the momentum ħk that is a step of h/b, here 6.63 × 10⁻³⁴ / (${b} × 10⁻⁹) = ${num(6.626e-25 / b)} kg·m/s, or a whole number of such steps, and nothing between.`],
          sense: "So the beams go off in a few sharp directions. By measuring them one finds how the atoms stand.",
          because: "The missing momentum goes to the crystal as a whole. It is so heavy that nobody notices it, but the total for both is exactly conserved.",
        };
      },
      (r) => {
        const [thing, move] = r.pick([["an endless spiral staircase", "slide"], ["an endless screw", "glide"], ["a very long molecule that is wound like a corkscrew", "move"]] as const);
        return {
          question: `A small thing can ${move} along ${thing} without friction. A turn alone changes the picture, and so does a shift alone. But turn it a little and shift it a little in the right proportion, and it looks the same. What is conserved?`,
          right: ["Only a certain sum of momentum and angular momentum", "The symmetry is one movement made of both. So one number stays, and it is made of the momentum along the axis and the angular momentum about it."],
          wrong: [["Momentum and angular momentum, each by itself", "The laws allow every shift and every turn. But the thing on which it moves stays behind, and it breaks both. Only the two together are left.", "law-not-setup"], ["Nothing, since neither a turn nor a shift alone is allowed", "There is one symmetry left, the movement of a screw. It keeps one number.", "one-part-only"]],
          solution: ["Turn by a small angle and shift by the height that belongs to it: this is a symmetry.", `The factor for it is that of the shift times that of the turn. Say it goes up by a height c for each radian of turning. Then the arrow turns by c k + m for each radian.`, "So the number c k + m stays. Times ħ it is c × momentum + angular momentum.", "If the thing gains momentum along the axis, it must lose angular momentum, in this proportion."],
          sense: "One symmetry, one conserved number. It need not have a name of its own.",
          because: "Think of a nut on a fixed screw: it can move along only if it turns. The two motions are tied together, so neither can go its own way.",
        };
      },
      (r) => {
        const [nucleus, max] = r.pick([["tritium", "0.0186"], ["carbon-14", "0.156"], ["phosphorus-32", "1.71"], ["strontium-90", "0.546"]] as const), n = r.pick([2, 3]);
        return {
          question: `Nuclei of ${nucleus} at rest send out electrons. All nuclei are alike, and yet the electrons have every energy of motion from zero up to ${max} MeV. What follows from the conservation laws?`,
          right: ["At least one more piece that nobody saw must fly off", "Two pieces from rest would always share the energy in the same way. Three can do it in many ways."],
          wrong: [["Energy is conserved only on average in such decays", `This was seriously proposed once. But the energies end sharply at ${max} MeV, and what seemed to be missing was carried by a piece that nobody had counted.`, "average-for-each"], ["The force must be a different one each time", "The force is the same each time. Whatever it is, two pieces alone would have to come out with fixed energies.", "force-first"]],
          solution: ["Suppose that there were only two pieces, the electron and the rest of the nucleus.", "The momentum was zero, so they fly off back to back with equal momentum. The energy is fixed too, so there is only one such momentum.", "Then every electron would have the same energy. That is not what is seen.", "So there must be a third piece that takes a different share each time: the neutrino."],
          sense: `Pauli proposed it in 1930, and ${n === 2 ? "it was caught in 1956" : "for 26 years nobody had seen one"}. That is how much one can trust such a law.`,
          because: `The highest energy, ${max} MeV, is just what the masses before and after allow. It is reached when the unseen piece gets almost nothing.`,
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
        right: { value: T, why: `Twist is power ÷ ω: ${P} / (${num(w)} × 10¹⁵) = ${num(T)} × 10⁻¹⁶ newton meters.` },
        wrong: [
          { value: P * w, why: "You multiplied by ω. If the field goes around faster, each photon brings more energy, so there are fewer photons and less twist.", mistake: "upside-down", work: [`${P} × ${num(w)} = ${num(P * w)}`] },
          { value: 10 / w, why: `That is the twist of a beam of 1 watt. This one has ${P} times that power.`, mistake: "one-part-only", work: [`1 / ${num(w)} = ${num(1 / w)}, so ${num(10 / w)} × 10⁻¹⁶`] },
          { value: T * 2, why: "Each photon hands over one ħ when it is swallowed. It would be two if it came out again turning the other way.", mistake: "lost-factor", work: [`2 × ${P} / ${num(w)} = ${num((2 * P) / w)}`] },
          { value: T * 2 * Math.PI, why: "You used turns per second in place of radians per second. The 2π is already in ω.", mistake: "lost-factor", work: [`${num(w)} / 6.28 = ${num(w / 6.283)}`, `${P} / ${num(w / 6.283)} = ${num((P * 6.283) / w)}`] },
        ],
        typed: { unit: "× 10⁻¹⁶ N m", hint: `Twist = power ÷ ω. First ${P} / ${num(w)}, and then count the powers of ten.` },
        solution: ["Each photon brings the energy ħω and the angular momentum ħ. So for each joule there is 1/ω of angular momentum.", `In each second ${P} joules arrive, so the twist is ${P} / (${num(w)} × 10¹⁵) = ${num(P / w)} × 10⁻¹⁵ = ${num(T)} × 10⁻¹⁶ newton meters.`],
        sense: "That is far less than what a breath of air does to a leaf. It took very fine threads to notice it.",
        // Another way: count the photons, and give each of them one ħ.
        proof: () => { const photons = P / (1.0546e-34 * w * 1e15); return photons * 1.0546e-34 * 1e16; },
      };
    }
    const n = r.int(3, 12), k = r.int(1, n - 1), net = n - 2 * k;
    if (net === 0) return null;
    return {
      question: `${n} photons fly one after the other in the same direction into a black disk. ${n - k} of them ${n - k === 1 ? "is" : "are"} R and ${k} ${k === 1 ? "is" : "are"} L. How much angular momentum do they give the disk altogether, along their flight, in units of ħ?`,
      right: { text: `${num(net)} ħ`, value: net, why: `Each R gives +1 and each L gives −1: ${n - k} − ${k} = ${num(net)}.` },
      wrong: [
        { text: `${n} ħ`, value: n, why: "You gave every photon +1. The L photons turn the other way and count as −1.", mistake: "lost-direction", work: [`${n - k} + ${k} = ${n}`] },
        { text: `${num(-net)} ħ`, value: -net, why: "The sign is turned around. R counts as plus along the flight.", mistake: "lost-direction", work: [`${k} − ${n - k} = ${num(-net)}`] },
        { text: "0 ħ, because light has no weight", value: 0, why: "Weight has nothing to do with it. A photon carries energy, momentum and one ħ of turning.", mistake: "little-top" },
        { text: `${num(net / n)} ħ`, value: net / n, why: "That is the average for one photon. All of them together are asked.", mistake: "average-for-each", work: [`${num(net)} / ${n} = ${num(net / n)}`] },
      ],
      solution: [`An R photon carries +ħ along its flight, an L photon −ħ. There is no photon with zero.`, `${n - k} × (+1) + ${k} × (−1) = ${num(net)}.`, `The light is gone, so the disk must take it all up: ${num(net)} ħ.`],
      sense: `If all of them were R, it would be ${n} ħ. That is the most that ${n} photons can give.`,
      proof: () => { let sum = 0; for (let i = 0; i < n; i++) sum += Math.round(turnRate(Math.SQRT1_2, Math.SQRT1_2, i < n - k ? Math.PI / 2 : -Math.PI / 2)); return sum; },
    };
  }
  if (level === 2) {
    const P = r.pick([0.2, 0.5, 1, 2, 4, 5, 10]);
    if (r.chance(0.5)) {
      const both = r.chance(0.6), T = ((both ? 2 : 1) * P * 10) / w;
      return {
        question: both ? `A beam of ${P} ${P === 1 ? "watt" : "watts"} of R light with ω = ${omega} goes through a thin crystal plate and comes out just as strong as pure L light. How large is the twist on the plate, in units of 10⁻¹⁶ newton meters?` : `A beam of ${P} ${P === 1 ? "watt" : "watts"} of R light with ω = ${omega} goes through a thin crystal plate and comes out just as strong, but polarized straight along x. How large is the twist on the plate, in units of 10⁻¹⁶ newton meters?`,
        right: { value: T, why: both ? `Each photon comes in with +ħ and leaves with −ħ, so the plate takes up 2ħ from each: 2 × ${P} / ω = ${num(T)} × 10⁻¹⁶.` : `Each photon comes in with +ħ and leaves with zero on average, so the plate takes up ħ for each: ${P} / ω = ${num(T)} × 10⁻¹⁶.` },
        wrong: [
          { value: both ? T / 2 : T * 2, why: both ? "That is enough to take away the +ħ. The plate also has to give the photon −ħ." : "Two ħ would be right if L light came out. Light along x is half R and half L, so on average it carries nothing.", mistake: "lost-factor", work: [`${both ? "" : "2 × "}${P} / ${num(w)} = ${num(((both ? 1 : 2) * P) / w)}`] },
          { value: (P * w) * (both ? 2 : 1), why: "You multiplied by ω. For the same power a larger ω means fewer photons, and so less twist.", mistake: "upside-down", work: [`${both ? "2 × " : ""}${P} × ${num(w)} = ${num(P * w * (both ? 2 : 1))}`] },
          { value: T * 2 * Math.PI, why: "You used turns per second in place of radians per second. Each photon carries ħ, not h.", mistake: "lost-factor", work: [`6.28 × ${num(T)} = ${num(T * 2 * Math.PI)}`] },
        ],
        typed: { unit: "× 10⁻¹⁶ N m", hint: "How much angular momentum does each photon have before the plate, and how much after it? The plate gets the difference." },
        solution: [`Before the plate each photon carries +ħ along its flight. ${both ? "After it, −ħ." : "After it, it is half R and half L, so on average zero."}`, `The sum must stay the same, so the plate takes up ${both ? "ħ − (−ħ) = 2ħ" : "ħ − 0 = ħ"} from each photon${both ? "" : ", on average"}.`, `There are P/(ħω) photons in each second. So the twist is ${both ? "2 " : ""}P/ω.`, `${both ? "2 × " : ""}${P} / (${num(w)} × 10¹⁵) = ${num(T)} × 10⁻¹⁶ newton meters.`],
        sense: both ? "This is how Richard Beth did it in 1936, with a plate on a very thin thread." : "Send light along a line through such a plate the other way, and circular light comes out. That is how it is made.",
        proof: () => { const inside = turnRate(Math.SQRT1_2, Math.SQRT1_2, Math.PI / 2), out = both ? turnRate(Math.SQRT1_2, Math.SQRT1_2, -Math.PI / 2) : 0; return (P / (1.0546e-34 * w * 1e15)) * (inside - out) * 1.0546e-34 * 1e16; },
      };
    }
    const T = (P * wave * 1e-9) / (2 * Math.PI * 2.998e8), show = T * 1e16;
    return {
      question: `A black disk swallows ${P} ${P === 1 ? "watt" : "watts"} of pure R light with a wavelength of ${num(wave)} nm. How large is the twist on it, in units of 10⁻¹⁶ newton meters? (ω is 2π × the speed of light ÷ the wavelength, and light goes 3 × 10⁸ m/s.)`,
      right: { value: show, why: `ω = 6.283 × 3 × 10⁸ / (${num(wave)} × 10⁻⁹) = ${num(w)} × 10¹⁵ per second, and ${P} divided by that is ${num(show)} × 10⁻¹⁶.` },
      wrong: [
        { value: show * 2 * Math.PI, why: "The 2π is missing. Light speed ÷ wavelength gives turns per second, and ω counts radians.", mistake: "lost-factor", work: [`3 × 10⁸ / (${num(wave)} × 10⁻⁹) = ${num(3e8 / (wave * 1e-9))}`, `${P} divided by that is ${num(show * 2 * Math.PI)} × 10⁻¹⁶`] },
        { value: P * w, why: "You multiplied by ω in the end. Twist is power ÷ ω.", mistake: "upside-down", work: [`${P} × ${num(w)} = ${num(P * w)}`] },
        { value: w, why: "That is ω, in units of 10¹⁵ per second. The twist is still to be found.", mistake: "stopped-early", work: [`ω = ${num(w)} × 10¹⁵`] },
      ],
      typed: { unit: "× 10⁻¹⁶ N m", hint: "First ω from the wavelength, in radians per second. Then power ÷ ω." },
      solution: [`Turns per second: 3 × 10⁸ / (${num(wave)} × 10⁻⁹) = ${num(3e8 / (wave * 1e-9))}.`, `Radians per second: times 2π, so ω = ${num(w)} × 10¹⁵.`, `Each joule brings 1/ω of angular momentum, so the twist is ${P} / ω = ${num(show)} × 10⁻¹⁶ newton meters.`],
      sense: "Red light gives more twist than blue light for the same power, because it has more photons for each joule.",
      proof: () => { const h = 6.626e-34, photons = (P * wave * 1e-9) / (h * 2.998e8); return ((photons * h) / (2 * Math.PI)) * 1e16; },
    };
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const share = r.pick([60, 70, 75, 80, 90, 95]), P = r.pick([1, 2, 3, 5, 8, 10]), T = ((2 * share - 100) / 100) * (P / w) * 10;
    return {
      question: `In a beam of ${P} ${P === 1 ? "watt" : "watts"}, ${share} percent of the photons are R and the rest are L. ω is ${omega}. A black disk swallows the beam. How large is the twist, in units of 10⁻¹⁶ newton meters?`,
      right: { value: T, why: `R and L work against each other. What counts is ${share} − ${100 - share} = ${2 * share - 100} percent of P/ω, and that is ${num(T)} × 10⁻¹⁶.` },
      wrong: [
        { value: (P / w) * 10, why: "You let all photons turn the disk the same way. The L photons turn it back.", mistake: "lost-direction", work: [`${P} / ${num(w)} = ${num(P / w)}, so ${num((P / w) * 10)} × 10⁻¹⁶`] },
        { value: (share / 100) * (P / w) * 10, why: `You counted the ${share} percent and forgot the others. They take a part of it away again.`, mistake: "one-part-only", work: [`${num(share / 100)} × ${P} / ${num(w)} = ${num((share / 100) * (P / w))}`] },
        { value: ((2 * share - 100) / 100) * P * w, why: "You multiplied by ω in the end. Twist is power ÷ ω.", mistake: "upside-down", work: [`${num((2 * share - 100) / 100)} × ${P} × ${num(w)} = ${num(((2 * share - 100) / 100) * P * w)}`] },
      ],
      typed: { unit: "× 10⁻¹⁶ N m", hint: "Of 100 photons, how many units of ħ does the disk get altogether?" },
      solution: [`Take 100 photons: ${share} bring +ħ and ${100 - share} bring −ħ. Together that is ${2 * share - 100} ħ.`, `So on average each photon brings ${num((2 * share - 100) / 100)} ħ, though no single one does. Each brings +ħ or −ħ.`, `Pure R light would give P/ω = ${P} / (${num(w)} × 10¹⁵) = ${num((P / w) * 10)} × 10⁻¹⁶.`, `${num((2 * share - 100) / 100)} of that is ${num(T)} × 10⁻¹⁶ newton meters.`],
      sense: "With 50 percent of each the disk would not turn at all, although every photon gives it a push.",
      proof: () => { let sum = 0; for (let i = 0; i < 1000; i++) sum += i < share * 10 ? 1 : -1; return (P / (1.0546e-34 * w * 1e15)) * (sum / 1000) * 1.0546e-34 * 1e16; },
    };
  }
  if (kind === 1) {
    const [a, b] = r.pick([[0.6, 0.8], [0.8, 0.6], [0.28, 0.96], [0.96, 0.28], [0.936, 0.352], [0.352, 0.936]] as const), minus = r.chance(0.3), p = ((minus ? a - b : a + b) ** 2) / 2, wantAverage = r.chance(0.5), avg = (minus ? -1 : 1) * 2 * a * b;
    if (p < 0.015) return null;
    if (wantAverage) return {
      question: `A photon has the amplitude ${a} for x and ${minus ? "−" : ""}${b}i for y. What is its angular momentum along its flight on average, in units of ħ?`,
      right: { text: `${num(avg)} ħ`, value: avg, why: `The chance for R is ${num(p)} and for L ${num(1 - p)}. The average is ${num(p)} − ${num(1 - p)} = ${num(avg)}.` },
      wrong: [
        { text: minus ? "−1 ħ" : "1 ħ", value: minus ? -1 : 1, why: "That would be right for equal parts of x and y. Here they are not equal, so it is not pure circular light.", mistake: "equal-shares", work: ["the i means circular light"] },
        { text: "0 ħ", value: 0, why: "Zero is the average for light that is polarized along a line. Here the field goes around, though not in a circle.", mistake: "average-for-each", work: ["x and y have no angular momentum of their own"] },
        { text: `${num(p)} ħ`, value: p, why: "That is the chance for R alone. The L part counts with a minus sign.", mistake: "one-part-only", work: [`(${a} ${minus ? "−" : "+"} ${b})² / 2 = ${num(p)}`] },
        { text: `${num(-avg)} ħ`, value: -avg, why: "The two hands are exchanged. With +i on y it is R that is more likely.", mistake: "lost-direction", work: [`${num(1 - p)} − ${num(p)} = ${num(-avg)}`] },
      ],
      solution: ["R is 1/√2 for x and i/√2 for y. To see how much R is in the state, multiply by the starred numbers and add: the star turns i into −i.", `Amplitude for R: (${a} − i × (${minus ? "−" : ""}${b}i)) / √2 = (${a} ${minus ? "−" : "+"} ${b}) / √2. Squared: ${num(p)}.`, `The rest is L: ${num(1 - p)}.`, `Average: ${num(p)} × 1 + ${num(1 - p)} × (−1) = ${num(avg)} ħ.`],
      sense: "No single photon has this value. Each one gives +ħ or −ħ.",
      proof: () => turnRate(a, b, minus ? -Math.PI / 2 : Math.PI / 2),
    };
    return {
      question: `A photon has the amplitude ${a} for x and ${minus ? "−" : ""}${b}i for y. (R is 1/√2 for x and i/√2 for y.) A device sorts R from L. What is the chance that it comes out as R, in percent?`,
      right: { value: 100 * p, why: `The amplitude for R is (${a} ${minus ? "−" : "+"} ${b}) / √2, and its square is ${num(p)}.` },
      wrong: [
        { value: 100 * (1 - p), why: "That is the chance for L.", mistake: "lost-direction", work: [`(${a} ${minus ? "+" : "−"} ${b})² / 2 = ${num(1 - p)}`] },
        { value: 50, why: "Half and half is right for light along a line. Here x and y are out of step by a quarter turn, and that favors one hand.", mistake: "equal-shares", work: ["R or L: 50 percent each"] },
        { value: 100 * a * a, why: "That is the chance to get it through a filter along x. R and L are asked here.", mistake: "wrong-things-added", work: [`${a}² = ${num(a * a)}`] },
        { value: 200 * p, why: "The factor 1/√2 is missing, so the square came out twice as large.", mistake: "lost-factor", work: [`(${a} ${minus ? "−" : "+"} ${b})² = ${num(2 * p)}`] },
      ].filter((x) => x.value > 0.3),
      typed: { unit: "%", hint: "Hold R next to the state: star each number of R, multiply, and add the two products. Then square." },
      solution: ["To find how much R there is, take the starred numbers of R, 1/√2 and −i/√2, and multiply entry by entry.", `x gives ${a} / √2. y gives −i × (${minus ? "−" : ""}${b}i) / √2 = ${minus ? "−" : ""}${b} / √2, since −i × i is 1.`, `Together (${a} ${minus ? "−" : "+"} ${b}) / √2, and the square is ${num((minus ? a - b : a + b) ** 2)} / 2 = ${num(p)}.`, `So R comes out in ${num(100 * p)} percent of the cases.`],
      sense: "Equal amplitudes, 0.71 and 0.71i, would give R every time.",
      proof: () => 50 * (1 + turnRate(a, b, minus ? -Math.PI / 2 : Math.PI / 2)),
    };
  }
  const P = r.pick([1, 2, 5, 10]), mass = r.pick([1, 2, 5, 10]), radius = r.pick([1, 2, 3, 5]), hours = r.pick([1, 2, 5, 10, 24]), I = 0.5 * mass * 1e-6 * (radius * 1e-3) ** 2, twist = P / (w * 1e15), spin = (twist * hours * 3600) / I;
  if (spin < 0.01 || spin > 50) return null;
  return {
    question: `A black disk of ${mass} mg with a radius of ${radius} mm floats in empty space and does not turn. For ${hours} ${hours === 1 ? "hour" : "hours"} it swallows ${P} ${P === 1 ? "watt" : "watts"} of R light with ω = ${omega}, straight along its axis. How fast does it turn then, in radians per second? (Its angular momentum is ½ × mass × radius² × turning rate. ${hours} ${hours === 1 ? "hour is" : "hours are"} ${num(hours * 3600)} s.)`,
    right: { value: spin, why: `The light brings P t/ω = ${num(twist * hours * 3600, 4)} of angular momentum, and ½ m r² = ${num(I, 4)}. The first divided by the second is ${num(spin)}.` },
    wrong: [
      { value: spin / 2, why: "The ½ got lost. The inner parts of the disk are closer to the axis, so it is easier to turn than a ring.", mistake: "lost-factor", work: [`mass × radius² = ${num(2 * I, 4)}`, `${num(twist * hours * 3600, 4)} / (${num(2 * I, 4)}) = ${num(spin / 2)}`] },
      { value: spin / (hours * 3600), why: "That is how much faster it gets in each second. It has gone on for hours.", mistake: "one-part-only", work: [`${num(twist, 4)} / (${num(I, 4)}) = ${num(spin / (hours * 3600))}`] },
      { value: spin / 3600, why: "You used hours as if they were seconds. An hour has 3,600 of them.", mistake: "lost-factor", work: [`${num(twist, 4)} × ${hours} / (${num(I, 4)}) = ${num(spin / 3600)}`] },
    ],
    typed: { unit: "radians per second", hint: "Twist is angular momentum per second. How much comes together in the whole time?" },
    solution: [`Twist = P/ω = ${P} / (${num(w)} × 10¹⁵) = ${num(twist, 4)} N m. That is the angular momentum for each second.`, `In ${num(hours * 3600)} s that makes ${num(twist * hours * 3600, 4)}.`, `For the disk ½ × mass × radius² = ½ × ${num(mass * 1e-6)} × (${num(radius * 1e-3)})² = ${num(I, 4)}.`, `Turning rate = ${num(twist * hours * 3600, 4)} / (${num(I, 4)}) = ${num(spin)} radians per second.`],
    sense: `That is ${num((spin * 60) / (2 * Math.PI), 2)} turns in a minute. The disk would get very hot, though, for it swallows all that light.`,
    proof: () => { let L = 0; const photons = P / (1.0546e-34 * w * 1e15); for (let i = 0; i < 1000; i++) L += (photons * 1.0546e-34 * hours * 3600) / 1000; let parts = 0; for (let i = 0; i < 400; i++) { const q = ((i + 0.5) / 400) * radius * 1e-3; parts += ((2 * q * mass * 1e-6) / (radius * 1e-3) ** 2) * q * q * ((radius * 1e-3) / 400); } return L / parts; },
  };
};

const lightSpin: Idea = {
  id: "light-spin", name: "What a photon turns",
  spot: "Circular light, R or L, a disk or a plate that is twisted by a beam, or the question what a single photon can have along its flight.",
  teach: [
    "Stand in a revolving door and let people push through, one by one. Each one gives the door the same small push, either to the left or to the right. Nobody gives it no push at all. Photons are such people. An R photon gives a disk +ħ of turning, an L photon −ħ. There is no third kind.",
    "How many come? A beam of 1 watt brings 1 joule each second, and each photon has ħω. Divide, and give each one its ħ. The ħ drops out, and what is left is simple: twist = power / ω.",
    "What about light that shakes along a straight line? It is half R and half L. A disk that swallows it feels as many pushes one way as the other, so it does not turn. The average is zero. But each single photon has given it +ħ or −ħ.",
    "If a photon is not swallowed but comes out changed, the thing it went through takes up the difference: before minus after. R in and L out makes ħ − (−ħ) = 2ħ.",
  ],
  see: {
    demo: { plot: "photonangle" },
    guess: "An atom with m = +1 falls to a state without angular momentum and sends out one photon. Straight along the axis only right-handed light comes out. What will you find at 180°, straight backward, and what at 90°, to the side?",
    saw: "At 180° the light is left-handed only. Along the upward line the photon still carries +1, but it flies down, so along its own flight that is −1. At 90° both hands come equally often, and together they make light that shakes along a line.",
  },
  plan: [
    "Each photon has +ħ (R) or −ħ (L) along its flight. No photon has zero.",
    "Swallowed: the thing takes it all. Changed: the thing takes before minus after.",
    "Number of photons = energy ÷ ħω, so twist = power ÷ ω for pure R light.",
    "For a mixture take R minus L. For amplitudes find how much R and how much L there is, and square.",
  ],
  say: {
    ask: "Light polarized along a straight line does not turn a disk. So do its photons have no angular momentum?",
    points: ["The average is zero", "The state is half R and half L", "Each single photon gives +ħ or −ħ", "No photon can have zero along its flight"],
    model: "On average they give nothing, that is true. But a photon can only have plus one or minus one ħ along its flight. Light along a line is made of equal parts of both. So each photon that is swallowed gives the disk a small push, half of them to one side and half to the other. The pushes cancel, and still each one was there.",
  },
  step: "Light can turn a disk",
  before: { lesson: "polarization", what: "light that shakes along a line and light whose field goes around" },
  make: lightProblems,
};

// ---------- The count along the line ----------

const FORBIDDEN = [
  ["A Λ (spin ½) breaks into two pions (no spin)", "Before there is a half. Two pions have no spin, and going around each other gives only whole numbers."],
  ["A neutron (spin ½) breaks into a proton and an electron (spin ½ each) and nothing else", "Before there is one half. After it there are two halves, which add up to a whole number, and going around gives whole numbers too."],
  ["A muon (spin ½) turns into an electron and one neutrino (spin ½ each) and nothing else", "Before there is one half. After it two halves make a whole number, and going around adds only whole numbers."],
  ["An Ω (spin 3/2) breaks into two K mesons (no spin)", "3/2 is half of an odd number. Two K mesons have only what comes from going around, and that is whole."],
] as const;
const ALLOWED = [
  ["A Λ (spin ½) breaks into a proton (spin ½) and a pion (no spin)", "One half before, one half after. Whatever comes from going around is whole and can fit."],
  ["A pion (no spin) breaks into a muon and a neutrino (spin ½ each)", "Zero before. After it two halves can point opposite ways and make zero."],
  ["A muon (spin ½) turns into an electron and two neutrinos (spin ½ each)", "Three halves make half of an odd number again, so one half can come out."],
  ["A neutral pion (no spin) turns into two photons (spin 1 each)", "Plus one and minus one along the line make zero."],
  ["A K meson (no spin) breaks into two pions (no spin)", "Zero before, and zero can come out after."],
] as const;

const lineCount: Idea = {
  id: "line-count", name: "Count the ħ along the line", concept: true,
  spot: "Particles collide or break up, spins are given, and the question is which way a spin points or whether a decay can happen at all.",
  teach: [
    "Two figure skaters glide toward you along a straight line. One of them spins, the other does not. From straight ahead you cannot see them go around you, for they come right at you. So all the turning that you can see about this line sits in their own spinning. Now they touch and part again along the same line. The turning about the line must still be there, in one of them or in the other.",
    "With particles it is the same, only in steps. Count m along the line for each one, with its sign, and add. The sum before is the sum after. Things that move along the line itself add nothing of their own.",
    "That is why a proton with its spin up, hit from below by a pion, must hand its +½ to the Λ if everything stays on the line. The K has no spin that could take it.",
    "There is an even simpler check. Going around each other always gives whole numbers. So halves cannot come from nothing: an odd number of particles with half spins stays an odd number, whatever happens.",
  ],
  see: {
    demo: { plot: "photonangle" },
    guess: "Set m to 0. The atom has nothing along the axis, falls to a state without angular momentum, and sends out one photon. How many photons do you expect straight up, at 0°?",
    saw: "None at all. A photon that flies straight up would carry +1 or −1 along the axis, for it has no zero. But there was zero before, so it may not go there. To the side it is allowed, and there most of them go. No force was needed to say this.",
  },
  plan: [
    "Choose the line and which way along it is plus.",
    "Write down m for each particle before. What only moves along the line adds nothing.",
    "The sum after must be the same. Fill in what is known, and find the rest.",
    "For a quick no: count the particles with half spins. An odd number stays odd.",
  ],
  say: {
    ask: "How can you know the spin of a particle that lives less than a billionth of a second, without looking at it?",
    points: ["Angular momentum about the line of flight is conserved", "Moving along the line gives none", "So the spins along the line must add up to the same before and after", "If all the others are known, the last one follows"],
    model: "I look only at cases where everything moves along one line. Moving along a line is no turning about it, so all the angular momentum about this line must be in the spins. Before I know the sum, for I know what I shot at what. After it the sum is the same. If the other particle has no spin, the short-lived one must have all of it. I need not know the force.",
  },
  step: "Lined up from birth",
  before: { lesson: "spin-one", what: "that the part of a spin along an axis comes in steps of one ħ" },
  make: fromCases({
    1: [
      (r) => {
        const [a, b, c] = r.pick([[1, -0.5, 1], [1, 0.5, 0.5], [0.5, 0, 1], [1, 0, 0.5], [0.5, 0.5, 1.5], [1, 1, 1], [-0.5, 1, 1.5], [1, 0.5, 1], [1.5, 0, 0.5], [0.5, -1, 0.5], [1, -0.5, -0.5], [1, 1, 0.5], [-1, 0, -0.5], [-1, -0.5, -0.5]] as const), d = a + b - c, sum = a + b;
        return {
          question: `Two particles meet head-on along a line and turn into two others that move on the same line. Counted upward along the line, the first two have ${signed(a)} and ${b === 0 ? "0" : signed(b)}, in units of ħ. One of the new ones has ${signed(c)}. What does the other one have?`,
          right: [signed(d), `The sum before is ${half(sum)}. So the other one has ${half(sum)} − ${c < 0 ? `(${half(c)})` : half(c)} = ${half(d)}.`],
          wrong: [[signed(-d), "The size is right, but then the sum after would not be the sum before.", "lost-direction"], ["Any value, it depends on the force", "The force decides how often it happens. The sum along the line is the same for every force without a favorite direction.", "force-first"], ...(b !== 0 && a - c !== d && a - c !== -d ? [[a === c ? "0" : signed(a - c), "You forgot the second particle that was there before.", "one-part-only"] as [string, string, string]] : [])],
          solution: ["Everything moves along the line, so nothing goes around it. All the angular momentum about it is in the spins.", `Before: ${half(a)} ${b === 0 ? "+ 0" : b < 0 ? `− ${half(-b)}` : `+ ${half(b)}`} = ${half(sum)}.`, `After: ${half(c)} and the unknown one must also give ${half(sum)}.`, `So the unknown one has ${half(d)}.`],
          sense: Number.isInteger(d) ? "A whole number, as for a photon or a particle of spin one." : "Half of an odd number, so it must be a particle like a proton or an electron.",
          because: "Count from the other end of the line, and every number changes its sign. The sum before and after still agree, and only this value does that.",
        };
      },
      (r) => {
        const bad = r.pick(FORBIDDEN), [g, h] = r.some(ALLOWED, 2);
        return {
          question: "Which of these can never happen, whatever the force is like? Look only at angular momentum.",
          right: [bad[0], bad[1]],
          wrong: [[g[0], g[1], "one-part-only"], [h[0], h[1], "one-part-only"]],
          solution: ["Spins and going around both count. Going around each other gives only whole numbers, for that is a wave that must fit on its ring.", "So look whether the halves fit: a half of an odd number before needs one after.", `${bad[1]}`, "So this one is ruled out, and the two others are not."],
          sense: "A few seconds of counting, and one needs no knowledge of the force at all.",
          because: "Turn everything once around by 360°. A state with half of an odd number gets the factor −1, one with a whole number gets +1. A factor that stays cannot go from one to the other.",
        };
      },
      (r) => {
        const j = r.pick([0.5, 1, 1.5, 2, 2.5]), list = Array.from({ length: 2 * j + 1 }, (_, i) => j - i), show = (l: number[]) => l.map((m) => (m === 2.5 ? "+5/2" : m === -2.5 ? "−5/2" : m === 0 ? "0" : signed(m))).join(", "), J = j === 2.5 ? "5/2" : half(j), who = r.pick(["A nucleus", "An atom", "A short-lived particle"]);
        const halves = Array.from({ length: 4 * j + 1 }, (_, i) => j - i / 2);
        return {
          question: `${who} has the spin ${J}. Which values can you find when you measure the part along an axis, in units of ħ?`,
          right: [show(list), "The values go in steps of one, from the largest to the same value below zero."],
          wrong: [[`Every value between −${J} and +${J}`, "A little top could lean at any angle. In a magnet you find only a few sharp beams.", "little-top"], j === 0.5 ? ["+½, 0, −½", "From +½ to 0 is only half a step. The steps are one whole ħ.", "little-top"] : [show(halves), "Those are steps of a half. The steps are one whole ħ, so half of these are missing in nature.", "little-top"], ...(j >= 1 ? [[`+${J} and −${J} only`, "The largest and the smallest are there. Between them the steps of one are possible as well.", "one-part-only"] as [string, string, string]] : [])],
          solution: [`The largest value is ${J}, and downward it goes in steps of one.`, `Up and down are alike, so the smallest value is −${J}.`, `That makes ${list.length} values: ${show(list)}.`],
          sense: `In a magnet such things split up into ${list.length} beams.`,
          because: `From −${J} to +${J} it is ${2 * j} ħ in all. That is ${2 * j === 1 ? "one step, and one step has two ends" : `${2 * j} steps of one, and with both ends they touch ${list.length} values`}.`,
        };
      },
    ],
    2: [
      (r) => {
        const up = r.chance(0.5), flyUp = r.chance(0.5), S = up ? "up" : "down", o = up ? "down" : "up", m = up ? "+½" : "−½";
        return {
          question: `A Λ is at rest with its spin ${S}. It breaks into a proton and a pion without spin, and the proton happens to fly straight ${flyUp ? "up" : "down"}. Which way does the spin of the proton point?`,
          right: [`${capital(S)}, for certain`, `Both move along the axis, so the ${m} of the Λ must be in the spins. The pion has none.`],
          wrong: [[`${capital(o)}, for certain`, `Then there would be ${up ? "−½" : "+½"} along the axis instead of ${m}.`, "lost-direction"], ...(flyUp === up ? [] : [["Along its flight, because a proton always spins that way", `Its flight goes ${flyUp ? "up" : "down"}, but the count along the axis was ${m} before and must stay so.`, "little-top"] as [string, string, string]]), ["Up or down, with equal chance", "The books along the axis must balance in every single case, not only on average.", "average-for-each"]],
          solution: [`Before: ${m} about the upright axis, and nothing moves.`, "After: proton and pion fly along this axis, one up and one down. That is no turning about it.", "The pion has no spin.", `So the whole ${m} is in the proton: spin ${S}.`],
          sense: flyUp === up ? "Here its spin points along its flight. This is the case with the amplitude a." : "Here its spin points against its flight. This is the case with the amplitude b.",
          because: "Turn the axes about the upright line by some angle. The state of the Λ gets a certain factor, and only a proton with the same spin, flying along this line, gets the same one.",
        };
      },
      (r) => {
        const plusOne = r.chance(0.5), up = r.chance(0.5), right = plusOne === up, hand = right ? "right" : "left", other = right ? "left" : "right", m = plusOne ? "+1" : "−1", what = r.pick(["An atom", "A nucleus"]);
        return {
          question: `${what} has m = ${m} about the upright axis. It falls to a state without any angular momentum and sends out one photon, straight ${up ? "up" : "down"}. Is the photon right-handed (+ħ along its flight) or left-handed (−ħ along its flight)?`,
          right: [`${capital(hand)}-handed, for certain`, up ? `It flies upward, so along its flight it carries the same ${m}.` : `Counted upward it carries ${m}. But it flies down, so along its flight the sign turns around.`],
          wrong: [[`${capital(other)}-handed, for certain`, up ? `Then it would carry ${plusOne ? "−1" : "+1"} upward, and the sum would not be right.` : "You counted along the upright axis. The hand of a photon is counted along its own flight, and that goes down.", "lost-direction"], ["Either one, with equal chance", `The ${m} must go somewhere every time, and only the photon can take it.`, "average-for-each"]],
          solution: [`Before: ${m} about the upright axis. After: the ${what === "An atom" ? "atom" : "nucleus"} has none.`, `So the photon must carry ${m} about the upright axis.`, up ? "It flies up, so upward and along its flight are the same." : "It flies down. What is a turning one way seen from above is the other way seen from below.", `Along its flight it has ${right ? "+1" : "−1"}: ${hand}-handed.`],
          sense: "To the side both hands come out, and the count is more involved. Only along the axis it is so simple.",
          because: up ? "A photon with the other hand, flying up, would get another factor when you turn your axes about the upright line. The factor before and after must agree." : `Follow the turning itself: it goes ${plusOne ? "counterclockwise" : "clockwise"} seen from above, before and after. Whoever flies down with it sees it the other way around.`,
        };
      },
      (r) => {
        const angle = r.pick([20, 30, 45, 60, 90]);
        return {
          question: `A pion hits a proton whose spin points up along the line of flight, and a Λ and a K without spin come out. This time the Λ flies off at ${angle}° to the line. Is its spin still up for certain?`,
          right: ["No, now the motion itself can carry angular momentum about the line", "Λ and K pass on opposite sides of the line. They can go around it, so the spin need not hold all of it."],
          wrong: [["Yes, because the total along the line is conserved", "The total is conserved. But now a part of it can be in the motion, and then the spin of the Λ can be down.", "one-part-only"], [`Yes, but it is tilted by ${angle}° too`, "A spin does not turn along with the flight like an arrow on a car. What counts is the sum about the line.", "little-top"]],
          solution: ["Before: +½ about the line, all in the spin of the proton.", "After: the sum must be +½ again.", "If all moves along the line, nothing goes around it, and the Λ must have +½.", "At an angle the pair can go around the line with a whole number, for example +1. Then the Λ can have −½, and the sum is still +½."],
          sense: "That is why one picks out just those Λ that go straight on. For them the books leave no choice.",
          because: "A wave for the direction of flight that goes as e^(iφ) around the line is allowed at an angle. On the line itself it must be zero, for there all φ are one place.",
        };
      },
    ],
    3: [
      (r) => {
        const anti = r.chance(0.5), [pion, muon, nu, way, own] = anti ? ["A negative pion", "a negative muon", "an antineutrino", "along its flight", "along its own flight"] as const : ["A positive pion", "a positive muon", "a neutrino", "against its flight", "against its own flight"] as const, n = anti ? "antineutrino" : "neutrino";
        return {
          question: `${pion} has no spin and is at rest. It breaks into ${muon} and ${nu}, each of spin one half. Whenever one looks, the spin of ${anti ? "an" : "a"} ${n} points ${way}. What about the spin of the muon?`,
          right: [`It also points ${own}`, "Along the line the two spins must cancel, and the two fly in opposite directions."],
          wrong: [[`It points ${anti ? "against" : "along"} its own flight`, "Then both spins would point the same way along the line, and the sum would be one instead of zero.", "lost-direction"], ["Either way, with equal chance", `The ${n} leaves no choice. The sum along the line is zero in every single case.`, "average-for-each"], ["Nobody can say without knowing the weak force", `What the weak force does is already in the rule about the ${n}. The rest is counting.`, "force-first"]],
          solution: ["Before: no spin, no motion, so zero along any line.", `Say the ${n} flies up. Its spin points ${anti ? "up" : "down"}, so it has ${anti ? "+½" : "−½"} along the upward line.`, `The muon must have ${anti ? "−½" : "+½"}, so its spin points ${anti ? "down" : "up"}.`, `But the muon flies down. So its spin points ${own}.`],
          sense: "Muons that are made in this way are all lined up from birth. Whole methods for studying magnets are built on that.",
          because: "The two flights are opposite, and the two spins are opposite as well. So each spin lies to its own flight in the same way: both along, or both against.",
        };
      },
      (r) => {
        const [what, big] = r.pick([["A K meson has no spin. Could it turn into a pion, which has no spin either, and one photon", "K meson"], ["A nucleus of oxygen-16 has an excited state without any angular momentum, and its lowest state has none either. Could it go down by sending out a single photon", "nucleus"], ["A hydrogen atom has a state 2s without angular momentum in its motion, and so has 1s. Leave the spins out. Could it go down by sending out a single photon", "atom"]] as const);
        return {
          question: `${what}?`,
          right: ["No, never", "The photon carries +1 or −1 along its flight, and nothing else has anything along that line. But there was zero before."],
          wrong: [["Yes, with a photon that has zero along its flight", "There is no such photon. Light shakes only across its flight, and from that you can make only R and L.", "little-top"], ["Yes, if R and L come equally often, for then it is zero on average", "The count must be right in every single case and not only on average.", "average-for-each"], ["It depends on the force", "The strength of the force would not help. The books do not balance for any force without a favorite direction.", "force-first"]],
          solution: [`Take the line on which the photon flies off. The ${big === "K meson" ? "pion" : big} that is left moves back along the same line.`, "So nothing goes around this line, and only the spins count.", `The ${big === "K meson" ? "pion" : big} has none. The photon has +1 or −1.`, "Before there was zero. No choice of R or L gives zero, so it does not happen."],
          sense: big === "nucleus" ? "It really gets rid of its energy in another way, by making an electron and a positron." : big === "atom" ? "The 2s state really lives for about an eighth of a second, nearly a hundred million times longer than its neighbor 2p. In the end it sends out two photons together." : "K mesons have been watched by the billions, and this decay has never been seen.",
          because: "Turn the axes about the line of flight. The state before gets no factor at all, while a photon on this line gets e^(iφ) or e^(−iφ). They cannot be the same state.",
        };
      },
      (r) => {
        const [what, energy] = r.pick([["A neutral pion", 135], ["An η meson", 548], ["A pair of an electron and a positron that circle each other with their spins opposite", 1.022]] as const);
        return {
          question: `${what} has no angular momentum at all. At rest it turns into two photons, one flying up and the other one down. The upper one is found to be right-handed. What about the lower one?`,
          right: ["Right-handed too", "Upward the first one has +1, so the second one has −1 upward. It flies down, and along its flight that is +1."],
          wrong: [["Left-handed, because the two must cancel", "They must cancel along one line, counted the same way for both. The hand is counted along each one's own flight, and the flights are opposite.", "lost-direction"], ["Either one, with equal chance", "One right and one left would make +2 or −2 along the line instead of zero.", "average-for-each"]],
          solution: ["Before: zero about the upright line.", "The upper photon is right-handed and flies up: +1 upward.", "So the lower one has −1 upward.", "It flies down. Seen along its own flight the sign turns around: +1, right-handed."],
          sense: `So both are right-handed or both are left-handed, never one of each. And each of them has ${num(energy / 2)} MeV.`,
          because: "Turn the whole thing upside down: the two photons change places, and each keeps its hand, for a turn does not make right into left. If they were different, the picture would not go over into itself, and nothing marks up or down here.",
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
        question: `${lambda ? "Λ particles" : who} are lined up with their spins up and break into a proton and a pion. For protons along the spin the square of the amplitude is |a|² = ${A}, for protons against it |b|² = ${B}. How large is P(θ) for protons at θ = ${th}° to the spin? (cos ${th}° is ${num(c)}.)`,
        right: { value: P, why: `P = |a|² cos²(θ/2) + |b|² sin²(θ/2) = ${A} × ${num(up)} + ${B} × ${num(down)} = ${num(P)}.` },
        wrong: [
          { value: B * up + A * down, why: "You exchanged the two. |a|² belongs to protons that fly along the spin, so it goes with cos²(θ/2), which is large at small angles.", mistake: "lost-direction", work: [`${B} × ${num(up)} + ${A} × ${num(down)} = ${num(B * up + A * down)}`] },
          { value: A * c * c + B * (1 - c * c), why: "You used the whole angle. For a spin one half the amplitudes go with half of the angle.", mistake: "one-angle-for-another", work: [`cos² ${th}° = ${num(c * c)}`, `${A} × ${num(c * c)} + ${B} × ${num(1 - c * c)} = ${num(A * c * c + B * (1 - c * c))}`] },
          { value: (Math.sqrt(A * up) + Math.sqrt(B * down)) ** 2, why: "You added the two amplitudes before squaring. The two ends can be told apart by the spin of the proton, so the chances add.", mistake: "wrong-things-added", work: [`√(${A} × ${num(up)}) + √(${B} × ${num(down)}) = ${num(Math.sqrt(A * up) + Math.sqrt(B * down))}`, `squared: ${num((Math.sqrt(A * up) + Math.sqrt(B * down)) ** 2)}`] },
          { value: A * up, why: "You left out the second way. Seen from the new axis the spin can also be down, and then the proton goes against it.", mistake: "one-part-only", work: [`${A} × ${num(up)} = ${num(A * up)}`] },
          { value: 1 + alpha * c, why: "The factor ½ is missing. It comes from the half angles.", mistake: "lost-factor", work: [`1 + ${alpha < 0 ? `(${num(alpha)})` : num(alpha)} × ${c < 0 ? `(${num(c)})` : num(c)} = ${num(1 + alpha * c)}`] },
        ],
        typed: { unit: "", hint: "cos²(θ/2) = (1 + cos θ)/2 and sin²(θ/2) = (1 − cos θ)/2. Which one goes with |a|²?" },
        solution: [`Seen from an axis at ${th}°, the spin is up along it with the chance cos²(θ/2) = (1 ${plus(c)})/2 = ${num(up)}, and down with ${num(down)}.`, `Up: the proton goes along the spin, |a|² = ${A}. Down: against it, |b|² = ${B}.`, `The two ends can be told apart, so the chances add: ${A} × ${num(up)} + ${B} × ${num(down)} = ${num(P)}.`],
        sense: `An even spread would be 0.5 at every angle. ${Math.abs(P - 0.5) < 1e-9 ? "At 90° it is just that, whatever a and b are." : P > 0.5 ? "Here more protons come than that." : "Here fewer protons come than that."}`,
        proof: () => countAt(A, th),
      };
    }
    return {
      question: `${who} break up, and for protons along the spin |a|² is ${A}. The two squares add up to 1. How large is the lopsidedness α, which is |a|² − |b|²?`,
      right: { text: num(alpha), value: alpha, why: `|b|² = 1 − ${A} = ${B}, and ${A} − ${B} = ${num(alpha)}.` },
      wrong: [
        { text: num(A), value: A, why: "That is |a|² itself. An even spread has |a|² = 0.5 and α = 0, so the two are not the same thing.", mistake: "stopped-early", work: [`α = ${A}`] },
        { text: num(-alpha), value: -alpha, why: "The sign is turned around. α is above zero when more protons fly along the spin.", mistake: "lost-direction", work: [`${B} − ${A} = ${num(-alpha)}`] },
        { text: num(A - 0.5), value: A - 0.5, why: "That is how far |a|² is from one half. What |a|² has too much, |b|² has too little, so the difference is twice that.", mistake: "lost-factor", work: [`${A} − 0.5 = ${num(A - 0.5)}`] },
        { text: num(B), value: B, why: "That is |b|², the share for protons against the spin.", mistake: "one-part-only", work: [`1 − ${A} = ${B}`] },
      ],
      solution: [`The two shares make 1, so |b|² = 1 − ${A} = ${B}.`, `α = ${A} − ${B} = ${num(alpha)}.`],
      sense: alpha > 0 ? "Above zero: more protons fly along the spin than against it." : "Below zero: more protons fly against the spin than along it.",
      proof: () => (countAt(A, 0) - countAt(A, 180)) / (countAt(A, 0) + countAt(A, 180)),
    };
  }
  if (level === 2) {
    if (r.chance(0.5)) {
      const alpha = r.pick([0.75, 0.6, 0.5, 0.4, 0.3, 0.2, -0.2, -0.3, -0.4, -0.5, -0.75, -0.9]), per = r.pick([200, 400, 500, 800, 1000, 2000]), n1 = per * (1 + alpha), n2 = per * (1 - alpha), ratio = r.chance(0.35);
      return {
        question: `${alpha === 0.75 ? "Λ particles" : who} are all lined up with their spins up. In the same time one counter straight above catches ${num(n1)} protons, and an equal counter straight below ${num(n2)}. ${ratio ? "How large is |a|², the share for flying along the spin" : "How large is α in the rule P(θ) = ½ (1 + α cos θ)"}?`,
        right: ratio ? { value: (1 + alpha) / 2, why: `Straight above only |a|² counts, straight below only |b|². So |a|² is ${num(n1)} out of ${num(n1 + n2)}.` } : { value: alpha, why: `Above the count goes as 1 + α, below as 1 − α. So α = (${num(n1)} − ${num(n2)}) / (${num(n1)} + ${num(n2)}) = ${num(alpha)}.` },
        wrong: ratio ? [
          { value: alpha, why: "That is α, the difference of the two shares.", mistake: "stopped-early", work: [`(${num(n1)} − ${num(n2)}) / ${num(n1 + n2)} = ${num(alpha)}`] },
          { value: (1 - alpha) / 2, why: "That is |b|², the share for flying against the spin.", mistake: "lost-direction", work: [`${num(n2)} / ${num(n1 + n2)} = ${num((1 - alpha) / 2)}`] },
          { value: n1 / n2, why: "That is how many times as many fly up as down. A share compares with all of them.", mistake: "one-part-only", work: [`${num(n1)} / ${num(n2)} = ${num(n1 / n2)}`] },
        ] : [
          { value: (1 + alpha) / 2, why: "That is |a|², the share that flies along the spin. α is the difference of the two shares.", mistake: "stopped-early", work: [`${num(n1)} / ${num(n1 + n2)} = ${num((1 + alpha) / 2)}`] },
          { value: -alpha, why: "The sign is turned around. More above than below means that α is above zero.", mistake: "lost-direction", work: [`(${num(n2)} − ${num(n1)}) / ${num(n1 + n2)} = ${num(-alpha)}`] },
          { value: (n1 - n2) / n1, why: "You compared the difference with the upper counter alone. It has to be compared with both together.", mistake: "one-part-only", work: [`(${num(n1)} − ${num(n2)}) / ${num(n1)} = ${num((n1 - n2) / n1)}`] },
        ],
        typed: { unit: "", hint: `Straight above cos θ is 1, and straight below it is −1. ${ratio ? "Which of the two shares counts at which counter?" : "What do the difference and the sum of the two counts tell you?"}` },
        solution: [`Straight above cos θ is 1, so the count goes as 1 + α. Straight below it is −1, so it goes as 1 − α.`, `Difference: ${num(n1)} − ${num(n2)} = ${num(n1 - n2)}. That is 2α parts.`, `Sum: ${num(n1)} + ${num(n2)} = ${num(n1 + n2)}. That is 2 parts.`, ratio ? `α = ${num(alpha)}, and |a|² = (1 + α)/2 = ${num((1 + alpha) / 2)}.` : `α = ${num(n1 - n2)} / ${num(n1 + n2)} = ${num(alpha)}.`],
        sense: "If the force respected the mirror, both counters would show the same number.",
        proof: () => solve((s) => countAt(s, 0) * n2 - countAt(s, 180) * n1, 0, 1) * (ratio ? 1 : 2) - (ratio ? 0 : 1),
      };
    }
    const A = r.pick([0.95, 0.9, 0.875, 0.8, 0.75, 0.7, 0.6, 0.3, 0.25, 0.2]), alpha = round(2 * A - 1, 4), [t1, t2] = r.pick([[0, 60], [0, 90], [0, 120], [60, 120], [60, 180], [90, 180], [45, 135], [30, 150], [0, 180], [90, 120]] as const), c1 = cosine(t1), c2 = cosine(t2), ratio = (1 + alpha * c1) / (1 + alpha * c2);
    if (Math.abs(ratio - 1) < 0.08) return null;
    const show = (c: number) => (c === 0 ? "1" : `1 ${plus(alpha * c)}`);
    return {
      question: `${A === 0.875 ? "Λ particles" : who}, all with their spins up, break up with |a|² = ${A} and |b|² = ${num(round(1 - A, 4))}. How many times as many protons does a counter catch at ${t1}° to the spin as an equal counter at ${t2}°?`,
      right: { value: ratio, why: `α = ${num(alpha)}. The counts go as 1 + α cos θ: ${num(1 + alpha * c1, 4)} at ${t1}° and ${num(1 + alpha * c2, 4)} at ${t2}°. The ratio is ${num(ratio)}.` },
      wrong: [
        { value: 1 / ratio, why: `The fraction is upside down. The count at ${t1}° belongs on top.`, mistake: "upside-down", work: [`${num(1 + alpha * c2, 4)} / ${num(1 + alpha * c1, 4)} = ${num(1 / ratio)}`] },
        { value: (1 - alpha * c1) / (1 - alpha * c2), why: "You took α with the wrong sign, as if the protons preferred the other side.", mistake: "lost-direction", work: [`${num(1 - alpha * c1, 4)} / ${num(1 - alpha * c2, 4)} = ${num((1 - alpha * c1) / (1 - alpha * c2))}`] },
        { value: (1 + alpha * Math.cos((t1 * Math.PI) / 360)) / (1 + alpha * Math.cos((t2 * Math.PI) / 360)), why: "You put half of the angle into the cosine. The half angles are gone in this form: it is cos θ.", mistake: "one-angle-for-another", work: [`cos ${num(t1 / 2)}° and cos ${num(t2 / 2)}° in place of cos ${t1}° and cos ${t2}°`, `${num(1 + alpha * Math.cos((t1 * Math.PI) / 360), 4)} / ${num(1 + alpha * Math.cos((t2 * Math.PI) / 360), 4)} = ${num((1 + alpha * Math.cos((t1 * Math.PI) / 360)) / (1 + alpha * Math.cos((t2 * Math.PI) / 360)))}`] },
        { value: 1, why: "That would be so if the force respected the mirror. Here |a|² and |b|² are different.", mistake: "equal-shares", work: ["the same number everywhere"] },
      ],
      typed: { unit: "times", hint: "First α = |a|² − |b|². The counts go as 1 + α cos θ. What is it at each of the two angles?" },
      solution: [`α = ${A} − ${num(round(1 - A, 4))} = ${num(alpha)}.`, `At ${t1}°: cos θ = ${num(c1)}, so ${show(c1)} = ${num(1 + alpha * c1, 4)}.`, `At ${t2}°: cos θ = ${num(c2)}, so ${show(c2)} = ${num(1 + alpha * c2, 4)}.`, `The ratio is ${num(1 + alpha * c1, 4)} / ${num(1 + alpha * c2, 4)} = ${num(ratio)}.`],
      sense: ratio > 1 ? "More than one: the first counter stands on the side that the protons prefer." : "Less than one: the second counter stands on the side that the protons prefer.",
      proof: () => countAt(A, t1) / countAt(A, t2),
    };
  }
  if (r.chance(0.5)) {
    const alpha = r.pick([0.75, 0.6, 0.5, 0.4, 0.8, 0.9, 0.3, -0.2, -0.4, -0.5, -0.6, -0.8, 1, -1]), N = r.pick([1000, 2000, 4000, 5000, 8000, 10000]), above = r.chance(0.6), share = 0.5 + ((above ? 1 : -1) * alpha) / 4, side = above ? "upper" : "lower";
    return {
      question: `${num(N)} ${alpha === 0.75 ? "Λ particles" : "particles of spin one half"}, all with their spins up, break up with α = ${num(alpha)}. How many of the protons fly into the ${side} half of all directions? (Over the upper half the average of cos θ is ½, over the lower half it is −½.)`,
      right: { value: N * share, why: `The upper half gets ½ (1 + α/2), the lower half ½ (1 − α/2). Here that is ${num(share)} of ${num(N)}, so ${num(N * share)}.` },
      wrong: [
        { value: (N * (1 + (above ? 1 : -1) * alpha)) / 2, why: "That would be right if all of them flew straight up or straight down. Most fly at an angle, where the difference is smaller.", mistake: "one-part-only", work: [`½ (1 ${plus((above ? 1 : -1) * alpha)}) × ${num(N)} = ${num((N * (1 + (above ? 1 : -1) * alpha)) / 2)}`] },
        { value: N * (1 - share), why: `That is the ${above ? "lower" : "upper"} half.`, mistake: "lost-direction", work: [`${num(1 - share)} × ${num(N)} = ${num(N * (1 - share))}`] },
        { value: N / 2, why: "Half and half is right only for α = 0, for a force that respects the mirror.", mistake: "equal-shares", work: [`${num(N)} / 2 = ${num(N / 2)}`] },
        { value: N * (1 + ((above ? 1 : -1) * alpha) / 2), why: "The factor ½ in front is missing. The two halves together would then get twice as many as there are.", mistake: "lost-factor", work: [`(1 ${plus(((above ? 1 : -1) * alpha) / 2)}) × ${num(N)} = ${num(N * (1 + ((above ? 1 : -1) * alpha) / 2))}`] },
      ].filter((x) => x.value > 1),
      typed: { unit: "protons", hint: "An even spread gives one half. By how much does α change that, if cos θ is ½ on average?" },
      solution: ["In each direction the count goes as 1 + α cos θ.", `Over the ${side} half cos θ is ${above ? "" : "−"}½ on average, so the average of the bracket is 1 ${plus(((above ? 1 : -1) * alpha) / 2)} = ${num(1 + ((above ? 1 : -1) * alpha) / 2)}.`, `The ${side} half is half of all directions, so its share is ½ × ${num(1 + ((above ? 1 : -1) * alpha) / 2)} = ${num(share)}.`, `${num(share)} × ${num(N)} = ${num(N * share)} protons.`],
      sense: "In an experiment one counts whole halves like this, because it wastes no protons. The price is that only half of the lopsidedness shows.",
      // Another way: cut the sphere into thin rings and count how many fall on each.
      proof: () => { const ring = (t: number) => (countAt((1 + alpha) / 2, (t * 180) / Math.PI) * Math.sin(t)); const whole = area(ring, 0, Math.PI, 120), part = above ? area(ring, 0, Math.PI / 2, 120) : area(ring, Math.PI / 2, Math.PI, 120); return (N * part) / whole; },
    };
  }
  const alpha = r.pick([0.75, 0.75, 0.6, 0.8, -0.4, -0.6, 0.5]), line = r.pick([95, 90, 80, 75, 70, 60]), seen = round(((2 * line - 100) / 100) * alpha, 4), wantTrue = r.chance(0.5);
  if (wantTrue) return {
    question: `In a beam of particles of spin one half ${line} percent have their spins up and the rest down. Counters above and below catch protons as if α were ${num(seen)}. How large is α really, for particles that are all lined up?`,
    right: { text: num(alpha), value: alpha, why: `The ${100 - line} percent that point down work against the others, so only ${2 * line - 100} percent of α shows. ${num(seen)} / ${num((2 * line - 100) / 100)} = ${num(alpha)}.` },
    wrong: [
      { text: num((seen * 100) / line), value: (seen * 100) / line, why: `You left out what the ${100 - line} percent with their spins down do. They do not only add nothing, they send protons the other way.`, mistake: "one-part-only", work: [`${num(seen)} / ${num(line / 100)} = ${num((seen * 100) / line)}`] },
      { text: num(seen * ((2 * line - 100) / 100)), value: seen * ((2 * line - 100) / 100), why: "You multiplied. What is seen is less than the truth, so the true α must be larger in size.", mistake: "upside-down", work: [`${num(seen)} × ${num((2 * line - 100) / 100)} = ${num(seen * ((2 * line - 100) / 100))}`] },
      { text: num(seen), value: seen, why: "That is what the badly lined up beam shows. The question is about particles that all point the same way.", mistake: "average-for-each", work: [`α = ${num(seen)}`] },
    ],
    solution: [`A particle with its spin up sends protons as 1 + α cos θ, one with its spin down as 1 − α cos θ.`, `Together: ${num(line / 100)} × (1 + α cos θ) + ${num((100 - line) / 100)} × (1 − α cos θ) = 1 + ${num((2 * line - 100) / 100)} α cos θ.`, `So what is seen is ${num((2 * line - 100) / 100)} α = ${num(seen)}.`, `α = ${num(seen)} / ${num((2 * line - 100) / 100)} = ${num(alpha)}.`],
    sense: "With half up and half down nothing would show at all. That is why one needs a beam that is lined up from birth.",
    proof: () => { const p = line / 100, mix = (s: number, t: number) => p * countAt(s, t) + (1 - p) * countAt(s, 180 - t); return 2 * solve((s) => (mix(s, 0) - mix(s, 180)) / (mix(s, 0) + mix(s, 180)) - seen, 0, 1) - 1; },
  };
  const th = r.pick([0, 60, 120, 180]), c = cosine(th), P = 0.5 * (1 + seen * c);
  return {
    question: `Particles of spin one half break up with α = ${num(alpha)}. In a beam only ${line} percent have their spins up, and the rest point down. How large is P(θ) at θ = ${th}°, measured from straight up? (An even spread is 0.5.)`,
    right: { value: P, why: `Only ${line} − ${100 - line} = ${2 * line - 100} percent of the lopsidedness is left: ½ (1 + ${num((2 * line - 100) / 100)} × ${alpha < 0 ? `(${num(alpha)})` : num(alpha)} × ${c < 0 ? `(${num(c)})` : num(c)}) = ${num(P)}.` },
    wrong: [
      { value: 0.5 * (1 + alpha * c), why: `That is for particles that all point up. ${100 - line} percent of these point down and send their protons the other way.`, mistake: "one-part-only", work: [`½ (1 + ${alpha < 0 ? `(${num(alpha)})` : num(alpha)} × ${c < 0 ? `(${num(c)})` : num(c)}) = ${num(0.5 * (1 + alpha * c))}`] },
      { value: 1 + seen * c, why: "The factor ½ in front is missing.", mistake: "lost-factor", work: [`1 ${plus(seen * c)} = ${num(1 + seen * c)}`] },
      { value: 0.5 * (1 - seen * c), why: "The sign got lost. Look on which side of the beam this angle lies.", mistake: "lost-direction", work: [`½ (1 ${plus(-seen * c)}) = ${num(0.5 * (1 - seen * c))}`] },
      { value: 0.5, why: "An even spread would need as many spins down as up. Here more point up.", mistake: "equal-shares", work: ["up and down cancel: 0.5"] },
    ],
    typed: { unit: "", hint: "Work out P for one with its spin up and for one with its spin down. Then mix them in the right proportion." },
    solution: [`Spin up: ½ (1 + α cos θ) = ½ (1 ${plus(alpha * c)}) = ${num(0.5 * (1 + alpha * c))}.`, `Spin down: everything is the other way around, ½ (1 − α cos θ) = ${num(0.5 * (1 - alpha * c))}.`, `Different particles, so chances add: ${num(line / 100)} × ${num(0.5 * (1 + alpha * c))} + ${num((100 - line) / 100)} × ${num(0.5 * (1 - alpha * c))} = ${num(P)}.`],
    sense: "A badly lined up beam makes every decay look more even than it is.",
    proof: () => (line / 100) * countAt((1 + alpha) / 2, th) + ((100 - line) / 100) * countAt((1 + alpha) / 2, 180 - th),
  };
};

const lambdaAngles: Idea = {
  id: "lambda-angles", name: "One number for all angles",
  spot: "Particles with a known spin break up, and protons are counted at an angle to the spin. The letters a, b, α and the angle θ are in play.",
  teach: [
    "Imagine a lawn sprinkler that sprays more water to the front than to the back. Usually you would have to measure all around to know its pattern. For a particle of spin one half you need not. Its spin knows only two answers along any axis, up or down, and that leaves just one possible pattern: an even spread, plus something that goes as cos θ.",
    "How it comes about: take the axis along which the proton flies. Seen from there the spin is up with the chance cos²(θ/2) and down with sin²(θ/2). Up means that the proton goes along the spin, and that has the strength |a|². Down means against it, with |b|². The two can be told apart by the spin of the proton, so add the chances.",
    "Take |a|² = 0.8 and |b|² = 0.2. Straight along the spin you count 0.8, straight against it 0.2, and to the side the middle, 0.5. Between them it runs like a cosine. The difference 0.8 − 0.2 = 0.6 is called α.",
    "And the mirror? In a mirror on the floor the spin arrow stays up, while upward protons become downward ones. If the force respected the mirror, both would be equally common, and α would be zero. It is 0.75 for the Λ.",
  ],
  see: {
    demo: { plot: "lambdadecay" },
    guess: "Where must you set the share |a|² to get the mirror image of the measured curve, with the slope the other way? And is there a setting at which the curve is its own mirror image?",
    saw: "At 12.5 percent the curve falls on the other side: α = −0.75. That is how the Λ would behave in a world seen in the mirror. Only at 50 percent is the curve its own mirror image, flat, with α = 0. The real Λ is far from that, at 87.5 percent.",
  },
  plan: [
    "α = |a|² − |b|², with |a|² + |b|² = 1.",
    "P(θ) = ½ (1 + α cos θ), where θ is the whole angle between the flight and the spin.",
    "For two counters compare 1 + α cos θ at the two angles.",
    "Are the spins really all lined up? If not, let the ones that point down work against the others.",
  ],
  say: {
    ask: "How can counting protons above and below tell you whether nature respects the mirror?",
    points: ["All spins point up", "In a mirror on the floor the spin arrow stays up, because the turning looks the same", "Protons that fly up fly down in the mirror", "If the mirror image were possible too, both counts would be equal, and they are not"],
    model: "I line up the spins so that they point up. In a mirror lying on the floor the turning looks the same, so the spin still points up. But a proton that flies up flies down there. If nature respected the mirror, both pictures would be equally common, and I would count as many above as below. I count seven times as many above. So the force behind this tells the two apart.",
  },
  step: "At any angle",
  before: { lesson: "spin-half", what: "the amplitudes cos(θ/2) and sin(θ/2) for a spin seen from a tilted axis" },
  make: angleProblems,
};

// ---------- Two pieces from rest ----------

const PAIRS_OF_LIGHT = [["A neutral pion", 135], ["An η meson", 548], ["A Higgs particle", 125000], ["An η′ meson", 958], ["An electron and a positron that have just met at rest together", 1.022], ["An η_c meson", 2984]] as const;
/** Alpha decays and fusions from rest: name, light piece and its mass number, heavy piece and its mass number, energy in MeV. */
const SPLITS = [
  ["A nucleus of polonium-210 at rest", "helium nucleus", 4, "lead nucleus", 206, 5.41], ["A nucleus of radium-226 at rest", "helium nucleus", 4, "radon nucleus", 222, 4.87], ["A nucleus of uranium-238 at rest", "helium nucleus", 4, "thorium nucleus", 234, 4.27],
  ["A nucleus of radon-222 at rest", "helium nucleus", 4, "polonium nucleus", 218, 5.59], ["A nucleus of americium-241 at rest", "helium nucleus", 4, "neptunium nucleus", 237, 5.64], ["A nucleus of thorium-232 at rest", "helium nucleus", 4, "radium nucleus", 228, 4.08],
  ["A nucleus of plutonium-239 at rest", "helium nucleus", 4, "uranium nucleus", 235, 5.24], ["A nucleus of polonium-212 at rest", "helium nucleus", 4, "lead nucleus", 208, 8.95], ["A nucleus of bismuth-212 at rest", "helium nucleus", 4, "thallium nucleus", 208, 6.21], ["A nucleus of curium-244 at rest", "helium nucleus", 4, "plutonium nucleus", 240, 5.9],
  ["A deuterium and a tritium nucleus melt together almost at rest and", "neutron", 1, "helium nucleus", 4, 17.6],
  ["Two deuterium nuclei melt together almost at rest and", "neutron", 1, "helium-3 nucleus", 3, 3.27], ["Two deuterium nuclei melt together almost at rest and", "proton", 1, "tritium nucleus", 3, 4.03], ["A lithium-6 nucleus that has just caught a slow neutron", "tritium nucleus", 3, "helium nucleus", 4, 4.78], ["A boron-10 nucleus that has just caught a slow neutron", "lithium-7 nucleus", 7, "helium nucleus", 4, 2.31],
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
        question: asked ? `${who} ${verb} ${num(M)} MeV of energy at rest and ${verb === "have" ? "turn" : "turns"} into two photons. How much energy does each photon have, in MeV?` : `Something at rest turns into two photons. One of them is caught, with ${num(E)} MeV. How much energy, in MeV, did the thing have at rest?`,
        right: asked ? { value: E, why: `The two fly off back to back with equal momentum. For light that means equal energy, so each has ${num(M)} / 2 = ${num(E)} MeV.` } : { value: M, why: `The other photon flies the opposite way with the same momentum, and so with the same energy: 2 × ${num(E)} = ${num(M)} MeV.` },
        wrong: asked ? [
          { value: M, why: "All of the energy cannot be in each of the two. They share it.", mistake: "one-part-only", work: [`one photon takes all: ${num(M)}`] },
          { value: 2 * M, why: "You multiplied. Two photons together have what was there before, no more.", mistake: "upside-down", work: [`2 × ${num(M)} = ${num(2 * M)}`] },
          { value: M / 4, why: "You halved once too often.", mistake: "lost-factor", work: [`${num(M)} / 4 = ${num(M / 4)}`] },
        ] : [
          { value: E, why: "You forgot the other photon. It took just as much.", mistake: "one-part-only", work: [`one photon: ${num(E)}`] },
          { value: E / 2, why: "You divided. The thing had the energy of both photons together.", mistake: "upside-down", work: [`${num(E)} / 2 = ${num(E / 2)}`] },
          { value: 4 * E, why: "Two photons, so twice the energy of one, not four times.", mistake: "lost-factor", work: [`4 × ${num(E)} = ${num(4 * E)}`] },
        ],
        typed: { unit: "MeV", hint: "Before, the momentum was zero. What does that say about the momenta of the two photons, and so about their energies?" },
        solution: ["At rest the momentum is zero, so the two photons have equal and opposite momenta.", "The momentum of light is its energy divided by c. Equal momentum means equal energy.", asked ? `Each gets half: ${num(E)} MeV.` : `So the thing had 2 × ${num(E)} = ${num(M)} MeV.`],
        sense: "This holds for any force. It is enough that no place and no direction is special.",
        proof: () => { const p = backToBack(M, 0, 0); return asked ? p : 2 * p; },
      };
    }
    const [story, m1, m2, vs, a, b] = r.pick([
      ["Two skaters stand still on smooth ice and push off from each other", [40, 50, 60], [70, 75, 80, 90], [1, 1.5, 2, 3], "The lighter one", "the heavier one"],
      ["A cannon on wheels stands still and fires a ball", [2, 4, 5], [400, 500, 800], [80, 100, 120, 150], "The ball", "the cannon"],
      ["A probe floats at rest and lets go of an empty tank with a spring", [50, 80, 100], [400, 600, 1000], [1, 2, 3, 5], "The tank", "the probe"],
      ["A person sits in a boat at rest and throws a heavy bag straight back", [5, 8, 10], [120, 150, 200], [3, 4, 5, 6], "The bag", "the boat with the person"],
    ] as const), m = r.pick(m1 as readonly number[]), M = r.pick(m2 as readonly number[]), v = r.pick(vs as readonly number[]), V = (m * v) / M;
    return {
      question: `${story}. ${a} has ${m} kg and moves away at ${v} m/s, and ${b} has ${num(M)} kg. How fast does ${b} move, in m/s? Leave out friction.`,
      right: { value: V, why: `The momenta are equal and opposite: ${m} × ${v} = ${num(m * v)} = ${num(M)} × speed, so ${num(V)} m/s, the other way.` },
      wrong: [
        { value: v, why: "It is the momenta that are equal, not the speeds. The heavy one moves more slowly.", mistake: "equal-shares", work: [`both ${v} m/s`] },
        { value: (M * v) / m, why: "The masses are exchanged. The heavy one would then be the fast one.", mistake: "upside-down", work: [`${num(M)} × ${v} / ${m} = ${num((M * v) / m)}`] },
        { value: (m * v) / (m + M), why: "You shared the momentum out to both together. The other one carries just as much as the first, only the other way.", mistake: "one-part-only", work: [`${num(m * v)} / (${m} + ${num(M)}) = ${num((m * v) / (m + M))}`] },
      ],
      typed: { unit: "m/s", hint: "Before, the momentum was zero, so it is zero afterward. What must the momentum of the other one be?" },
      solution: ["Before, nothing moves: the momentum is zero. Nothing outside pushes, so it stays zero.", `${a} carries ${m} × ${v} = ${num(m * v)} kg·m/s one way.`, `So ${b} carries ${num(m * v)} the other way: ${num(m * v)} / ${num(M)} = ${num(V)} m/s.`],
      sense: `${num(M / m)} times the mass, ${num(M / m)} times less speed.`,
      // Another way: many small pushes, equal and opposite, until the first one has its speed.
      proof: () => { let a1 = 0, b1 = 0; const push = (m * v) / 5000; for (let i = 0; i < 5000; i++) { a1 += push / m; b1 -= push / M; } return (Math.abs(b1) * v) / a1; },
    };
  }
  if (level === 2) {
    if (r.chance(0.6)) {
      const [who, light, m, heavy, M, Q] = r.pick(SPLITS), wantHeavy = r.chance(0.6), Eh = (Q * m) / (m + M), El = (Q * M) / (m + M), E = wantHeavy ? Eh : El, name = wantHeavy ? heavy : light, mine = wantHeavy ? M : m, other = wantHeavy ? m : M, start = who.endsWith(" and") ? `${who} become` : `${who} breaks into`;
      return {
        question: `${start} ${an(light)} and ${an(heavy)}, with ${m} and ${M} units of mass. ${Q} MeV of energy of motion is set free. How much of it does the ${name} get, in MeV? (The speeds are far below that of light, so p²/2m holds.)`,
        right: { value: E, why: `Both have the same momentum p, and the energy is p²/2m. So it is shared out in the ratio 1/${m} to 1/${M}, and the ${name} gets ${other}/${m + M} of ${Q} MeV.` },
        wrong: [
          { value: Q / 2, why: "They get equal momenta, not equal energies. With the same momentum the lighter one is faster and has more energy.", mistake: "equal-shares", work: [`${Q} / 2 = ${num(Q / 2)}`] },
          { value: wantHeavy ? El : Eh, why: `That is the share of the ${wantHeavy ? light : heavy}. The heavier piece gets less.`, mistake: "upside-down", work: [`${mine} / ${m + M} × ${Q} = ${num(wantHeavy ? El : Eh)}`] },
          { value: Q, why: "The other piece takes a part of it. If one had all the energy, the other one would be at rest, and the momenta would not cancel.", mistake: "one-part-only", work: [`all ${Q} MeV for the ${name}`] },
        ],
        typed: { unit: "MeV", hint: "The momenta are equal and opposite. Energy of motion is p²/2m. Which one gets more, the light one or the heavy one?" },
        solution: ["Before, the momentum was zero. So the two fly off back to back with equal momentum p.", "Energy of motion is p²/2m: the same p with a smaller mass is more energy.", `The energies are as 1/${m} to 1/${M}, which is as ${M} to ${m}. Together that is ${m + M} parts.`, `The ${name} gets ${other} of the ${m + M} parts: ${other} / ${m + M} × ${Q} = ${num(E)} MeV.`],
        sense: "It is shared out like that every time. So the pieces always come out with the same energies, and one can tell the nucleus by them.",
        proof: () => { const p = solve((x) => (x * x) / (2 * m) + (x * x) / (2 * M) - Q, 0, 400); return (p * p) / (2 * mine); },
      };
    }
    if (r.chance(0.5)) {
      const [who, light, m, heavy, M, Q] = r.pick(SPLITS), El = round((Q * M) / (m + M), 3), Eh = (El * m) / M, start = who.endsWith(" and") ? `${who} become` : `${who} breaks into`;
      return {
        question: `${start} ${an(light)} and ${an(heavy)}, with ${m} and ${M} units of mass. The ${light} is caught with ${num(El)} MeV of energy of motion. How much has the ${heavy}, in MeV? (The speeds are far below that of light.)`,
        right: { value: Eh, why: `Equal momenta, and energy is p²/2m. So the ${heavy} has ${m}/${M} of the energy of the other one: ${num(El)} × ${m} / ${M} = ${num(Eh)} MeV.` },
        wrong: [
          { value: El, why: "The momenta are equal, not the energies. The same momentum in a heavier piece is less energy.", mistake: "equal-shares", work: [`both ${num(El)} MeV`] },
          { value: (El * M) / m, why: "The masses are exchanged. With the same momentum the heavier piece is slower and has less energy.", mistake: "upside-down", work: [`${num(El)} × ${M} / ${m} = ${num((El * M) / m)}`] },
          { value: El * (m / M) ** 2, why: "The mass came in twice. The speed is smaller by that factor, and squared it comes in twice, but the larger mass takes one of them back.", mistake: "lost-factor", work: [`${num(El)} × (${m} / ${M})² = ${num(El * (m / M) ** 2)}`] },
        ],
        typed: { unit: "MeV", hint: "Write the energy of motion as p²/2m. The p is the same for both." },
        solution: ["Before, the momentum was zero, so both pieces have the same momentum p, in opposite directions.", `Energy of motion is p²/2m. The ${heavy} has ${num(M / m)} times the mass, so it has ${m}/${M} of the energy.`, `${num(El)} × ${m} / ${M} = ${num(Eh)} MeV.`],
        sense: M / m > 20 ? "It is only a little, but in a crystal it is enough to knock the nucleus out of its place." : "The two pieces are not so different in mass, so the heavier one gets a good part too.",
        proof: () => { const p = Math.sqrt(2 * m * El), v = p / M; let work = 0; for (let i = 0; i < 1000; i++) work += (M * ((i + 0.5) / 1000) * v * v) / 1000; return work; },
      };
    }
    const [who, M, E, text] = r.pick(SENDERS), v = (E / M) * 3e8, shown = v >= 1000 ? v / 1000 : v, unit = v >= 1000 ? "km/s" : "m/s", scale = v >= 1000 ? 1000 : 1, light = v >= 1000 ? "300,000 km/s" : "3 × 10⁸ m/s";
    return {
      question: `${who} at rest sends out a photon of ${text}. The energy of the nucleus at rest is ${num(M)} MeV. How fast is the nucleus kicked back, in ${unit}? (Light goes 300,000 km/s. The momentum of light is its energy ÷ c, that of the nucleus is its rest energy ÷ c² times its speed.)`,
      right: { value: shown, why: `Equal momenta: ${num(E)} / c = ${num(M)} / c² × v. So v/c = ${num(E)} / ${num(M)} = ${num(E / M)}, and v = ${num(shown)} ${unit}.` },
      wrong: [
        { value: shown / 2, why: "The 2 belongs to an energy of motion, ½ m v². Here two momenta are compared, and no 2 comes in.", mistake: "lost-factor", work: [`${num(E / M)} / 2 × ${light} = ${num(shown / 2)} ${unit}`] },
        { value: (Math.sqrt((2 * E) / M) * 3e8) / scale, why: "You gave the nucleus as much energy as the photon. It gets the same momentum, and with its large mass that is very little energy.", mistake: "equal-shares", work: [`½ m v² = ${num(E)} MeV`, `v = √(2 × ${num(E / M)}) × ${light} = ${num((Math.sqrt((2 * E) / M) * 3e8) / scale)} ${unit}`] },
        { value: E / M, why: "That is the speed as a part of the speed of light.", mistake: "stopped-early", work: [`${num(E)} / ${num(M)} = ${num(E / M)}`] },
      ],
      typed: { unit, hint: "The two momenta are equal and opposite. Set them equal, and one c drops out." },
      solution: ["At rest the momentum is zero, so photon and nucleus get equal and opposite momenta.", `Photon: ${num(E)} MeV / c. Nucleus: ${num(M)} MeV / c² × v.`, `So v / c = ${num(E)} / ${num(M)} = ${num(E / M)}.`, `v = ${num(E / M)} × ${light} = ${num(shown)} ${unit}.`],
      sense: "It is tiny compared with light. And yet it can be measured, for it shifts the energy of the photon by a little.",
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
    question: `${who.startsWith("Ω") ? "An" : "A"} ${who} at rest has ${num(M)} MeV. It breaks into ${an(n1)} and ${an(n2)}. The energy at rest of the ${n1} is ${num(m1)} MeV, and that of the ${n2} is ${m2 === 0 ? "as good as zero" : `${num(m2)} MeV`}. How large is ${goal}, in ${unit}? (Energy² = momentum² c² + rest energy².)`,
    right: { value, why: `The two energies add up to ${num(M)}. With equal momenta they differ by (${num(mine)}² − ${num(other)}²) / ${num(M)} = ${exact(diff)}. So the ${name} has ${exact(E)} MeV${kind === 1 ? `, of which ${num(motion, 4)} is motion` : kind === 2 ? `, and its momentum is ${mine === 0 ? "the same number" : `√(${exact(E)}² − ${num(mine)}²) = ${num(p, 4)}`}` : ""}.` },
    wrong: [
      ...(kind === 1 ? [{ value: free / 2, why: "You shared out the free energy equally. It is the momenta that are equal, and then the lighter piece gets more energy of motion.", mistake: "equal-shares", work: [`${num(M)} − ${num(m1)} − ${num(m2)} = ${num(free)}`, `half of it: ${num(free / 2)}`] }, { value: free, why: `That is the energy of motion of both together. The ${otherName} has a part of it.`, mistake: "one-part-only", work: [`${num(M)} − ${num(m1)} − ${num(m2)} = ${num(free)}`] }, { value: E, why: `That is the whole energy of the ${name}. The ${num(mine)} MeV that it has at rest are in it.`, mistake: "stopped-early", work: [`(${num(M)} ${plus(diff, 6)}) / 2 = ${exact(E)}`] }] : []),
      ...(kind === 0 ? [{ value: M / 2, why: "Half and half is right only for two equal pieces. These two have different masses.", mistake: "equal-shares", work: [`${num(M)} / 2 = ${num(M / 2)}`] }, { value: M - other, why: `You left the ${otherName} at rest. But it has to fly off the other way, and that takes energy.`, mistake: "one-part-only", work: [`${num(M)} − ${num(other)} = ${num(round(M - other, 6))}`] }, { value: (M - diff) / 2, why: `That is the energy of the ${otherName}.`, mistake: "lost-direction", work: [`(${num(M)} ${plus(-diff, 6)}) / 2 = ${exact((M - diff) / 2)}`] }] : []),
      ...(kind === 2 ? [{ value: E, why: "That is its whole energy. For something with a mass the momentum is less than that.", mistake: "stopped-early", work: [`(${num(M)} ${plus(diff, 6)}) / 2 = ${exact(E)}`] }, { value: M / 2, why: "That would be the momentum of each of two photons. Here a part of the energy sits in the masses.", mistake: "equal-shares", work: [`${num(M)} / 2 = ${num(M / 2)}`] }, { value: free, why: "That is the free energy. It is shared out as energy of motion and is not a momentum.", mistake: "one-part-only", work: [`${num(M)} − ${num(m1)} − ${num(m2)} = ${num(free)}`] }] : []),
    ],
    typed: { unit, hint: "Call the energies E₁ and E₂. Their sum is known. Both have the same momentum, so E₁² − E₂² is the difference of the squares of the rest energies." },
    solution: [
      `Energy: E₁ + E₂ = ${num(M)} MeV, with E₁ for the ${name}${kind === 2 ? ", the lighter piece" : ""}.`,
      `Momentum: both have the same p, so E₁² − E₂² = ${num(mine)}² − ${num(other)}² = ${exact(squares)}.`,
      `E₁² − E₂² is (E₁ + E₂)(E₁ − E₂). So E₁ − E₂ = ${exact(squares)} / ${num(M)} = ${exact(diff)}.`,
      `Add the two lines and halve: E₁ = (${num(M)} ${plus(diff, 6)}) / 2 = ${exact(E)} MeV.`,
      ...(kind === 1 ? [`Take away what it has at rest: ${exact(E)} − ${num(mine)} = ${num(motion, 4)} MeV of motion.`] : kind === 2 ? [mine === 0 ? `Without energy at rest the momentum is E₁/c, so ${num(p, 4)} MeV/c. The other piece has the same, the other way.` : `Momentum: √(${exact(E)}² − ${num(mine)}²) = ${num(p, 4)} MeV/c. The other piece has the same, the other way.`] : []),
    ],
    sense: "It comes out the same in every single decay. If the energies were spread out, there would have to be a third piece.",
    proof: () => { const q = backToBack(M, mine, other); return kind === 2 ? q : Math.hypot(q, mine) - (kind === 1 ? mine : 0); },
  };
};

const twoPieces: Idea = {
  id: "two-pieces", name: "Two pieces from rest",
  spot: "Something at rest breaks into two, or sends out a photon, and a direction, a speed or an energy is asked.",
  teach: [
    "Blow up a balloon, let go, and it shoots forward while the air shoots back. Nothing was moving before, so the two motions must cancel. Now think of only two pieces. There is no way around it: they fly off along one line, exactly back to back, and each has as much momentum as the other.",
    "What about the energy? Equal momentum does not mean equal energy. For slow things energy is p²/2m, so with the same p the light piece gets more. If a helium nucleus of 4 units flies off from a nucleus of 206 units, the helium gets 206 of 210 parts of the energy and the heavy one 4.",
    "Two photons are the simple case. For light, energy is momentum times c, so equal momenta are equal energies: half and half.",
    "And with two pieces everything is fixed. More momentum would mean more energy for both, and there is only so much. So each piece comes out with the same energy every time. If you see a whole range of energies, there must be a third piece.",
  ],
  see: {
    demo: { module: "collision", params: { mass1: 1, mass2: 4, bounciness: 1, velocity1: 4, velocity2: -1 }, sliders: ["bounciness"] },
    guess: "A cart of 1 kg and one of 4 kg run at each other so that the total momentum is zero. The moment when they meet is like something at rest that is about to break in two, and the bounciness plays the part of the unknown force. How fast will the two fly apart at a bounciness of 1, of 0.5 and of 0.2? Does it change how they share?",
    saw: "They part at 4 and 1 m/s, then at 2 and 0.5, then at 0.8 and 0.2. The light cart is always four times as fast, and the total momentum reads 0 every time. The force decides how much motion there is, but not how it is shared. Now the energy: at a bounciness of 1 the light cart has ½ × 1 × 4² = 8 J and the heavy one ½ × 4 × 1² = 2 J.",
  },
  plan: [
    "Before: at rest, momentum zero. So the two momenta are equal and opposite.",
    "Before: a fixed energy. So the two energies add up to it.",
    "How does energy go with momentum? For light E = p c. For slow things p²/2m. In general E² = p²c² + (rest energy)².",
    "Use both lines to find the one momentum that fits.",
    "Check: the lighter piece must get more of the energy of motion.",
  ],
  say: {
    ask: "A nucleus at rest sends out a light piece, and the heavy rest hardly moves. Is the momentum still shared fairly?",
    points: ["The momenta are exactly equal and opposite", "The heavy piece has the same momentum at a small speed", "So it gets very little energy of motion", "Equal momentum is not equal energy"],
    model: "Yes, the two momenta are exactly equal, only in opposite directions. The heavy piece needs only a small speed for that, because its mass is so large. Its energy of motion is then small as well, since that goes with the square of the speed. So the light piece takes nearly all the energy, and still both have the same momentum.",
  },
  step: "What cannot happen",
  before: { lesson: "momentum", what: "that the total momentum stays when things push each other" },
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
        "At the helium the electron is pulled twice as strongly, so that home has a lower energy: H₁₁ and H₂₂ are different.",
        "Swap 1 and 2 in the table, and another table comes out. So waiting treats the two cases differently.",
        "Swap and then wait, or wait and then swap: the ends differ. It is no symmetry.",
      ],
      sense: "You can see it without any calculation: this electron will mostly be found at the helium. A mirror image would have it mostly on the other side.",
    },
    // An electron with two equal homes starts in the odd state.
    iywsas: {
      idea: "number-stays", level: 1, options: [null, { mistake: "settles-by-itself" }, { mistake: "settles-by-itself" }],
      solution: [
        "The homes are equal, so the swap P is a symmetry: P U = U P.",
        "At the start P only multiplies the state by −1.",
        "After the wait: P U ψ = U P ψ = U (−1) ψ = −1 × U ψ. So the later state also gets the factor −1.",
        "It is still odd, after an hour and after a year.",
      ],
      sense: "To become even it would have to lose energy, and it is left alone. Nothing here can take the energy away.",
    },
    // A state has m = 3. You turn your axes by 30° about its axis.
    "1n3p51q": {
      idea: "turning-arrow", level: 1,
      typed: [
        { value: 30, why: "30° is the angle of your axes. The arrow of the amplitude turns 3 times as far.", mistake: "one-angle-for-another", work: ["the arrow turns with the axes"] },
        { value: 10, why: "You divided by 3. With a larger m the arrow turns farther, not less far.", mistake: "upside-down", work: ["30 / 3 = 10"] },
        { value: 15, why: "Half of the angle belongs to a spin one half, with m = ½. Here m is 3.", mistake: "one-angle-for-another", work: ["30 / 2 = 15"] },
        { value: 1080, why: "That is how far it turns when the axes go once around. You turned them by 30° only.", mistake: "one-part-only", work: ["3 × 360 = 1,080"] },
      ],
      solution: ["A state with the number m gets the factor e^(imφ) when you turn your axes by φ. That is an arrow of length 1 at the angle m φ.", "Here m φ = 3 × 30° = 90°, a quarter turn."],
      sense: "After 120° the arrow has gone around once. The picture then looks the same three times on the way around the axis.",
    },
    // Which conserved quantity goes with the fact that the laws are the same in every direction?
    "1t3d621": {
      idea: "which-law", level: 1, options: [{ mistake: "wrong-partner" }, { mistake: "wrong-partner" }, null],
      solution: ["\"The same in every direction\" means that a turn of the whole experiment makes no difference.", "A state that a turn only multiplies by e^(imφ) keeps its number m while time goes on.", "mħ is the angular momentum about that axis. So the angular momentum stays."],
      sense: "Test it by breaking it. A wind prefers one direction, and in it a pinwheel begins to turn: its angular momentum changes.",
    },
    // A ball falls to the ground, and its downward momentum grows.
    "16p94ti": {
      idea: "which-law", level: 2, options: [null, { mistake: "lost-direction" }, { mistake: "wrong-partner" }],
      solution: [
        "What changes is the momentum downward. Momentum goes with shifts, each part with the shift along its own direction.",
        "Shift the ball up, and it has farther to fall and more potential energy. So up and down a shift does make a difference.",
        "To the side nothing changes, and the momentum to the side does stay.",
        "Waiting makes no difference either, and so the energy stays.",
      ],
      sense: "Take the Earth along and shift both, and the symmetry is there again. The Earth gets just as much momentum upward.",
    },
    // A laser beam of 1 watt with a wavelength of 600 nm is R light, and a black disk swallows it.
    "1ka5kak": {
      idea: "light-spin", level: 1,
      typed: [
        { value: 0.3185, why: "1 / 3.14 is 0.3185, but the powers of ten are not right yet. 0.3185 × 10⁻¹⁵ is 3.185 × 10⁻¹⁶.", mistake: "lost-factor", work: ["1 / 3.14 = 0.3185"] },
        { value: 6.37, why: "You counted 2ħ for each photon. That is right for a plate that turns R into L. A disk that swallows the light takes up one ħ.", mistake: "lost-factor", work: ["2 / 3.14 = 0.637"] },
        { value: 20, why: "You used turns per second. ω is in radians per second, and the 2π is already in it.", mistake: "lost-factor", work: ["3.14 / 6.28 = 0.5", "1 / 0.5 = 2, so 20 × 10⁻¹⁶"] },
      ],
      solution: ["Each photon brings the energy ħω and the angular momentum ħ. So for each joule the disk gets 1/ω of angular momentum.", "1 watt is 1 joule in each second. So the twist is 1 / (3.14 × 10¹⁵) = 0.3185 × 10⁻¹⁵ newton meters.", "In units of 10⁻¹⁶ that is 3.185."],
      sense: "The number of photons is huge, about 3 × 10¹⁸ in a second. But one ħ is so small that even all of them together hardly push at all.",
    },
    // A photon is polarized straight along x.
    "1c1503w": {
      idea: "light-spin", level: 2, options: [{ mistake: "average-for-each" }, { mistake: "lost-direction" }, null],
      solution: [
        "Along its flight a photon can only have +ħ or −ħ. There is no state with zero.",
        "Write the state x with R and L. R is x + i y over √2, L is x − i y over √2, so x is (R + L) / √2.",
        "Each has the amplitude 0.71, so the chance ½.",
        "Half of the photons give +ħ and the other half −ħ.",
      ],
      sense: "The average is zero. That is why such light does not turn a disk, though every single photon gives it a push.",
    },
    // Before, the only spin was the proton's, pointing up along the line of flight.
    "1yjjfwj": {
      idea: "line-count", level: 2, options: [null, { mistake: "average-for-each" }, { mistake: "force-first" }],
      solution: [
        "All things move along one line. Motion along a line does not go around it, so it gives no angular momentum about it.",
        "Before: pion 0, proton +½. The sum is +½.",
        "After: the K has no spin, so it gives 0. The Λ must have the whole +½.",
        "So its spin points up, every time.",
      ],
      sense: "It works only for a Λ that goes straight along the line. At an angle the motion itself could carry a part.",
    },
    // Take |a|² = 0.875 and |b|² = 0.125.
    "1jb56xz": {
      idea: "lambda-angles", level: 1,
      typed: [
        { value: 0.3125, why: "You exchanged the two. |a|² belongs to protons that fly along the spin, so it goes with cos² 30° = 0.75.", mistake: "lost-direction", work: ["0.875 × 0.25 + 0.125 × 0.75 = 0.3125"] },
        { value: 0.65625, why: "You left out the second way. The proton can also fly against the spin, with |b|².", mistake: "one-part-only", work: ["0.875 × 0.75 = 0.656"] },
        { value: 0.9739, why: "You added the amplitudes before squaring. The two ends can be told apart by the spin of the proton, so the chances add.", mistake: "wrong-things-added", work: ["√0.656 + √0.0313 = 0.987", "0.987² = 0.974"] },
        { value: 1.375, why: "The factor ½ got lost. 1 + 0.75 × 0.5 is 1.375, and P is half of that.", mistake: "lost-factor", work: ["1 + 0.75 × 0.5 = 1.375"] },
      ],
      solution: ["Seen from an axis at 60°, the spin is up along it with the chance cos² 30° = 0.75 and down with sin² 30° = 0.25.", "Up means along the spin: 0.875 × 0.75 = 0.65625.", "Down means against it: 0.125 × 0.25 = 0.03125.", "The two ends can be told apart, so the chances add: 0.65625 + 0.03125 = 0.6875."],
      sense: "The short form gives the same: ½ (1 + 0.75 × cos 60°) = ½ × 1.375 = 0.6875. It is more than the 0.5 of an even spread, as it should be on the preferred side.",
    },
    // Put a mirror flat on the floor under the Λ.
    "121lgjp": {
      idea: "lambda-angles", level: 2, options: [{ mistake: "average-for-each" }, null, { mistake: "mirror-flips-all" }],
      solution: [
        "In a floor mirror a turning about the upright line looks the same, so the spin arrow stays up.",
        "A motion upward becomes one downward. So a proton along the spin becomes one against it.",
        "If the decay respected the mirror, the two pictures would be equally common: |a|² = |b|².",
        "So one would count as many protons along the spin as against it, and α would be zero.",
      ],
      sense: "What is counted is seven to one. So the weak force does tell the two pictures apart.",
    },
    // A particle at rest breaks into two. One flies north.
    "15wtsvl": {
      idea: "two-pieces", level: 1, options: [{ mistake: "force-first" }, null, { mistake: "one-part-only" }],
      solution: ["At rest the momentum is zero.", "Nothing outside pushes, so it is zero afterward too, for any force between the pieces.", "One piece has momentum to the north, so the other one must have just as much to the south."],
      sense: "It is the same as with two skaters who push off from each other.",
    },
    // A neutral pion at rest has 135 MeV of energy.
    sq5qd5: {
      idea: "two-pieces", level: 1,
      typed: [
        { value: 135, why: "All of the energy cannot be in each of the two photons. They share it.", mistake: "one-part-only", work: ["one photon takes all 135"] },
        { value: 270, why: "You multiplied by 2. Two photons together have what the pion had, no more.", mistake: "upside-down", work: ["2 × 135 = 270"] },
        { value: 33.75, why: "You halved once too often.", mistake: "lost-factor", work: ["135 / 4 = 33.75"] },
      ],
      solution: ["The pion is at rest, so the momentum is zero. The two photons fly back to back with equal momentum.", "For light the momentum is the energy divided by c. So equal momentum means equal energy.", "The energies add up to 135 MeV, so each has 135 / 2 = 67.5 MeV."],
      sense: "Light from a pion at rest always has this one energy. That is how such pions are found.",
    },
  },
};
