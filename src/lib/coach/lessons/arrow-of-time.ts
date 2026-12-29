/** What a teacher knows about the lesson on the arrow of time. */
import { area, type Case, fromCases, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { an, capital, many, num, PEOPLE, round } from "../write";

/** Boltzmann's constant in joules per kelvin, rounded as in the lesson. */
const k = 1.38e-23;
/** The value that `num` writes. With it a written sum can be tried as a reader would: with the rounded numbers that stand in it. */
const shown = (x: number, digits = 3) => (Number.isInteger(x) && Math.abs(x) < 1e6 ? x : round(x, digits > 2 && Math.abs(round(x, 5) - x) <= 1e-10 * Math.abs(x) ? 5 : digits));
/** Does a sum with rounded numbers give the same first digits as the true result? */
const fits = (sum: number, result: number, digits = 3) => round(sum, digits) === round(result, digits);

const mistakes: Mistake[] = [
  {
    id: "law-forbids", habit: "cause", name: "Blamed the laws for the direction",
    thinking: "Something always goes one way, so it feels like there must be a law that orders it or forbids the way back. When a thing is that reliable, the basic laws are the natural place to look for the reason.",
    why: [
      "Throw ten coins on a table. You'll hardly ever see ten heads, but there's no law against it. It's just that ten coins can land in 1,024 ways, and only one of them is all heads.",
      "An egg putting itself back together is the same story with vastly more coins. Every atom in it would be doing something the laws allow. It's the odds that are hopeless.",
    ],
    fix: "First ask whether a single step can run backward. It nearly always can. Then count the ways for the whole crowd.",
    always: "First ask what one atom may do. Then count the ways for the crowd.",
  },
  {
    id: "film-turns-force", habit: "direction", name: "Reversed the force as well",
    thinking: "In a backward film everything runs the other way. So it feels right to reverse anything that has an arrow, which means the velocity and also the pull and the acceleration.",
    why: [
      "Throw a ball up, catch it, and run the film backward. You see a ball thrown up and caught. In both films the path bends down toward the ground. If gravity had reversed too, the ball in the backward film would shoot off into the sky.",
      "Now in numbers. Falling at 10, then 20, then 30 m/s is a change of 10 m/s downward every second. Backward, the ball goes up at 30, then 20, then 10 m/s, and that's a change of 10 m/s downward every second too.",
    ],
    fix: "Reverse the velocities and the order of the pictures, and nothing else. The pull at each place stays what it was.",
    always: "Backward film: flip the velocities, keep the pulls.",
  },
  {
    id: "unusual-not-impossible", habit: "everyday", name: "Took unusual for impossible",
    thinking: "The backward film shows something you're not used to, like an orbit in the other direction or a motion from right to left. So it looks like a trick film.",
    why: [
      "Most large moons orbit their planets in the direction the planet spins. Triton, the large moon of Neptune, orbits the other way, and gravity holds it just as well.",
      "Or watch a game of pool in a mirror. Left and right have traded places, but you never see anything that couldn't be a real game. It may look unfamiliar, and still somebody could have played it.",
    ],
    fix: "Don't ask whether you've seen it before. Ask whether somebody could start exactly this motion with one good push.",
    always: "Ask whether somebody could have started it that way.",
  },
  {
    id: "pull-behind-it", habit: "cause", name: "Looked for a pull behind it",
    thinking: "Things go one way and stay there, so it seems that something must be drawing them there: an attraction, a push from outside, or some natural urge to mix.",
    why: [
      "Pour black beans on top of white ones in a jar and shake it. A minute later they're mixed, though beans don't attract each other and your hand doesn't know the colors. There are just far more ways for the beans to lie mixed than in two layers.",
      "Helium and neon hardly pull on each other at all. Take out the wall between them, and they mix as surely as milk and coffee.",
    ],
    fix: "Try it without any pull. Let everything move at random and count the ways. If you get the result anyway, you don't need a pull.",
    always: "Before you look for a pull, count the ways.",
  },
  {
    id: "neat-is-rarer", habit: "names", name: "Took one arrangement for a whole kind",
    thinking: "The neat arrangement looks special and the mixed one looks like any other. So it feels as if the two should have different chances.",
    why: [
      "Deal five cards, one after the other. If you got the ace, king, queen, jack and ten of hearts in exactly that order, you'd be amazed. But whatever five cards you do get, in their order, are exactly as rare: 1 in about 300 million.",
      "The difference is in what we call them. \"Mixed\" is a name for nearly all hands together, while \"ace to ten of hearts in order\" is the name of a single one.",
    ],
    fix: "Compare like with like: one exact arrangement with another exact one, or one kind with another kind.",
    always: "Every exact arrangement is equally likely. Kinds differ in how many they hold.",
  },
  {
    id: "ways-add", habit: "adding", name: "Added where the ways multiply",
    thinking: "There are more atoms, more dice or more boxes, so you added something for each one. With weights, lengths and prices that would be right.",
    why: [
      "Say you have 3 shirts and 4 pairs of pants. That gives you 12 outfits, not 7, because each shirt goes with each pair of pants.",
      "Chances work the same way. The first coin shows heads in half of all throws, and in half of those the second one does too, which makes a quarter of all throws. If you added the halves, two heads in a row would be certain.",
    ],
    fix: "Pick one way for the first thing and ask how many ways the second one still has. Then do the same for the next way of the first.",
    always: "Each way of one goes with each way of the other, so multiply.",
  },
  {
    id: "one-part", habit: "part", name: "Counted only a part",
    thinking: "One thing stood out, and you worked with that: one atom, one gas, the steps one way, or the place where things get neater. The other part is quieter and easy to miss.",
    why: [
      "A shop takes in 500 dollars a day. Is it doing well? You can't tell until you know what it spends. It's the same with steps: 100 steps forward say nothing until you know how many go back.",
      "Or think of a freezer. The water in it gets more orderly, which seems to break the rule. Then put your hand on the warm back of the refrigerator, and you've found the other part.",
    ],
    fix: "Write down everything that takes part and everything that runs the other way. Only then put them together.",
    always: "Ask every time: what goes the other way, and who else takes part?",
  },
  {
    id: "order-counted", habit: "names", name: "Counted the same pattern many times",
    thinking: "You counted the ways to put the things in, one after the other. That's a correct count of something, but it treats patterns as different when they look exactly alike in the end, and you haven't taken that out yet, or not completely.",
    why: [
      "Choose 2 of 3 friends for a trip: Ana and Ben, Ana and Cem, or Ben and Cem. That's 3 choices. If you count 3 for the first and 2 for the second you get 6, because \"Ana, then Ben\" and \"Ben, then Ana\" count as two.",
      "With 4 equal balls it gets worse. Any of the 4 could have gone in first, any of the other 3 next, and so on. So each pattern gets counted 4 × 3 × 2 × 1 = 24 times.",
    ],
    fix: "Count the ways to fill the places one after the other. Then divide by the number of orders in which the equal things could have gone in.",
    always: "Equal things: divide by all their orders, 3 × 2 × 1 for three of them.",
  },
  {
    id: "every-place-free", habit: "limits", name: "Let every place choose freely",
    thinking: "Every place can be one thing or the other, so you multiplied by a factor for each place. That's right when each place really can choose for itself, like atoms that fly left or right.",
    why: [
      "Take 2 places. With a free choice there are 4 patterns: RR, RB, BR and BB. But if you have one red and one blue ball, you can only make RB and BR. For RR you'd need a red ball you don't have.",
      "With 4 places there are 16 free patterns, and only 6 of them have exactly two reds.",
    ],
    fix: "Look at what's fixed. If you're told how many there are of each color, choose the places for one color and let the other fill the rest.",
    always: "Ask first: is the number of each kind fixed or free?",
  },
  {
    id: "log-evenly", habit: "scaling", name: "Mixed up a number and its logarithm",
    thinking: "A number and its logarithm grow together, so it's tempting to treat them alike, or to use one where the other belongs. With most pairs of things in daily life, twice the one does mean twice the other.",
    why: [
      "Count digits. 1,000 has four of them and 1,000,000 has seven. The number got a thousand times bigger, but it only gained three digits. A logarithm behaves like the number of digits: when you multiply the number, you add to the logarithm.",
      "Two equal cups of tea have twice the entropy of one. If one cup has W ways, the two together have W × W, which is vastly more than 2 W.",
    ],
    fix: "Keep two columns, one for the numbers themselves, like ways and chances, and one for their logarithms, like entropies and exponents. In the first you multiply, in the second you add.",
    always: "Ways multiply, entropies add. ln takes you from one to the other, and e^ takes you back.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is true, and you do need it along the way. It took some work to get there, so it feels like the answer.",
    why: [
      "All four atoms are on the left in 1 of 16 cases. So 16 is the number of ways, 0.0625 is the fraction, and 6.25 is the percentage. All three are true, but the question only asks for one of them.",
      "It's the same with an engine. If the hot side gives 8 units and the catch takes 6 of them, the 8 is a true number too. But the load gets 2.",
    ],
    fix: "Say in words what your number is. Then compare that with the last sentence of the question.",
    always: "Name your number in words, then read the question once more.",
  },
  {
    id: "better-parts", habit: "everyday", name: "Trusted better parts to fix it",
    thinking: "A ratchet in your hand holds, and so does a good valve. So if the tiny one fails, it must be too small, too weak or badly made.",
    why: [
      "It takes maybe a thousandth of a joule to lift the catch of a bicycle, and a jiggling molecule has about 4 × 10⁻²¹ joules to give. That's why you never see that catch hop. But it's also why no molecule ever pushes that wheel forward.",
      "If you make the tiny catch stiffer, it hops less often. But the vanes have to lift the same catch, so they manage it less often too, by exactly the same factor. Whatever you make it of, it's made of atoms, and at this temperature they jiggle.",
    ],
    fix: "Ask what your improvement does to the step forward and what it does to the step back. At one temperature it does the same to both.",
    always: "Everything at this temperature jiggles, and that includes the catch.",
  },
  {
    id: "wrong-box", habit: "viewpoint", name: "Used the temperature of the other box",
    thinking: "There are two temperatures and two kinds of step, all on one axle. So it's easy to put the wrong temperature under an energy.",
    why: [
      "Try an extreme case. Cool the catch almost to absolute zero, and it never hops by itself, so there are no steps back at all. You only get that if the chance of a step back contains the temperature of the catch.",
      "Now heat the vanes instead, and they lift the catch more often. So the chance of a step forward has to contain the temperature of the vanes.",
    ],
    fix: "Ask who pays for the step. The energy comes out of one of the boxes, and the temperature under it is the temperature of that box.",
    always: "Who pays the energy? Use the temperature of that box.",
  },
  {
    id: "energy-is-the-gain", habit: "names", name: "Thought energy is what runs out",
    thinking: "We say that people, plants and engines use up energy. So it seems that energy is what runs out, and that wherever there's energy, you can do something with it.",
    why: [
      "The air in a room holds millions of joules, because its molecules fly at about 500 m/s. Yet it will never boil your tea. A small burner does it with far less, because the flame is hot and the pot is cold.",
      "Energy never gets used up. After the tea has cooled, all of it is still there, in the air of the room. What's gone is the difference between hot and cold.",
    ],
    fix: "Follow the energy in and out, and note the temperature at which it comes and goes. The same energy carries less entropy at a high temperature.",
    always: "Energy stays. What gets used up is the difference between hot and cold.",
  },
  {
    id: "lucky-accident", habit: "scaling", name: "Let luck do too much",
    thinking: "Given enough time, everything happens once. So it seems that luck could explain any piece of order, however large.",
    why: [
      "Two sixes in a row come up 1 time in 36, and ten sixes 1 time in 60 million. Luck has to pay again for every piece, so a small accident is always vastly more likely than a large one.",
      "Say you find ten dice on a table, all showing sixes. If that was luck, the next die you look at could show anything. If the next twenty show sixes as well, you stop believing in luck. Somebody put them there.",
    ],
    fix: "Ask how many pieces had to fall into place, and cut the chance for each of them. Then ask what luck would predict for the piece you haven't looked at yet.",
    always: "Luck pays again for every piece. Small accidents beat large ones.",
  },
  {
    id: "averages-exactly", habit: "limits", name: "Took an average for an exact balance",
    thinking: "The two sides are equal on average, so it seems that everything cancels at every moment and nothing is left over.",
    why: [
      "Toss a coin ten times. Five heads is the most likely result, but it still comes up only 1 time in 4. Usually you get 4 or 6, or 3 or 7.",
      "A grain of dust in water gets hit equally from all sides, on average. Under a microscope you see it tremble all the same, because at any moment there are a few more hits from one side.",
    ],
    fix: "Say \"equal on average,\" and then ask how large the misses are. For a few pieces they're large. For a crowd they're small compared with the whole.",
    always: "Equal on average doesn't mean equal at every moment.",
  },
];

/** Processes whose backward film looks fine, and why. */
const EITHER_WAY = [
  ["the Moon going around the Earth", "It would orbit the other way, and gravity holds it just as well."],
  ["two hard steel balls colliding and flying apart", "Two balls collide and fly apart. Backward, it's the same kind of collision."],
  ["a space probe flying past Mars on a curved path", "It flies the same curve from the other end, and there's nothing odd about that."],
  ["a ball thrown up and coming down in a room without air", "It slows down on the way up and speeds up on the way down, in both films."],
  ["a pendulum swinging three times", "Left to right becomes right to left, and in three swings that's all you can see."],
  ["a springy puck bouncing between two rails", "It bounces from rail to rail, and each bounce runs backward just as well."],
] as const;
/** Processes that give a backward film away, and what one would see. */
const ONE_WAY = [
  ["a drop of ink spreading in water", "The ink would gather itself into a drop. Countless molecules would all have to find their way back."],
  ["a candle burning down", "Smoke and light would stream into the flame, and the candle would grow. A huge crowd of molecules would have to work together."],
  ["a sugar cube dissolving in tea", "A cube would build itself out of sweet tea, molecule by molecule."],
  ["a bicycle braking to a stop", "It would start from rest while its warm brakes cooled down. All their atoms would have to push the same way."],
  ["a wave washing away a sandcastle", "The water would pull back and leave a castle behind. Every grain would have to land in its place."],
  ["a cup breaking on the floor", "The pieces would jump together and fit. The atoms of the floor would have to throw all of them at once."],
] as const;

const filmBackward: Idea = {
  id: "film-backward", name: "Would the backward film be allowed?", concept: true,
  spot: "A film runs backward, a law gets tested for past and future, or you're asked whether something could also happen the other way around.",
  teach: [
    "Say you walk through a town and jot it down on a card: at the station at 3:00, at the bridge at 3:10, at the market at 3:20. Read the card from bottom to top and you have the walk back. The places are the same. Only their order is reversed, and with it the direction you're walking.",
    "Now take a planet. Its places stay the same and its velocity reverses. What about its acceleration? That's how the velocity changes with time, and both the velocity and the time are reversed, so the two reversals cancel. The star's pull depends only on where the planet is, so it's the same too. The law fits the trip back as well as it fits the trip out.",
    "With friction this seems to go wrong. But friction is a short name for a box handing its motion over to billions of atoms. Look at them one at a time, and every hit could run backward. What never happens is that billions of them team up to give the motion back.",
    "So there are two questions, and it helps to keep them apart. Is the backward film allowed? Nearly always. Would you ever see it? With a few bodies, yes. With a crowd that has scattered something, no.",
  ],
  see: {
    demo: { module: "projectile", params: { angle: 60, speed: 30, airDensity: 0 }, sliders: ["angle", "speed", "airDensity"] },
    guess: "This ball flies without air. Compare the way up with the way down, and the speeds at both ends. If you ran the film backward, could anybody tell? Then set the air density to 1.225, which is real air, and look again.",
    saw: "Without air the top of the path is exactly in the middle, about 40 m along a flight of nearly 80 m, and the ball lands at the 30 m/s it started with. Backward, it's just another throw. With air the top is 27 m along a flight of 50 m, and the ball lands at only 21.5 m/s. Backward, you'd see a ball speeding up on its way through the air, and that gives the film away.",
  },
  plan: [
    "Reverse the order of the pictures and all the velocities. Leave the pulls and the accelerations alone.",
    "Ask whether the motion still fits the law. With the basic laws, it does.",
    "Ask how many atoms had to work together. With only a few bodies, nobody notices the difference.",
    "If something was handed to a crowd, like heat, smoke or splinters, the film gives itself away. Nothing forbids it, but it's hopelessly rare.",
  ],
  say: {
    ask: "Gravity pulls things down. So doesn't a film of a falling stone have to look wrong when you run it backward?",
    points: ["Backward, the stone goes up and slows down", "Its acceleration still points down", "The pull of the Earth is the same in both films", "It looks like a stone somebody threw up"],
    model: "No. Backward, you see a stone that flies up and slows down all the way, which is exactly what a stone does when somebody throws it up. Its velocity has reversed, but its acceleration still points down, and so does the pull of the Earth. The law of motion holds in both films, and nobody would notice.",
  },
  step: "Which laws pass the test?",
  before: { lesson: "newtons-laws", what: "how a force changes a velocity, and why it's the change that matters and not the velocity itself" },
  make: fromCases({
    1: [
      (r) => {
        const odd = r.pick(ONE_WAY), fine = r.some(EITHER_WAY, 2), [a, b, c] = r.shuffle([odd, ...fine]);
        return {
          question: `Three films are shown backward: ${a[0]}, ${b[0]}, and ${c[0]}. Which one gives itself away?`,
          right: [capital(odd[0]), odd[1]],
          wrong: fine.map(([text, why]) => [capital(text), why, "unusual-not-impossible"] as [string, string, string]),
          solution: ["Look for the film in which something gets handed over to a huge crowd of atoms or grains.", `In two of the films only one or two bodies move. Reverse their velocities and you get a motion that somebody could have started.`, `The other one is ${odd[0]}. ${odd[1]}`, "No law forbids it, but nobody has ever seen a crowd do that by chance."],
          sense: "Here's a good test for any film: ask how many atoms would have to work together.",
          because: "In the other two films you could start the backward motion yourself with one push. For this one you'd have to aim every single atom.",
        };
      },
      (r): Case => {
        const [thing, place] = r.pick([["stone", "a window"], ["ball", "a balcony"], ["key", "a mark on the wall"], ["apple", "a branch"]] as const), v = r.pick([4, 6, 8, 11, 12, 15]);
        return {
          question: `${capital(an(thing))} falls past ${place} at ${v} m/s, and somebody films it. Now run the film backward. What do you see at that spot?`,
          right: [`The ${thing} going up at ${v} m/s and slowing down`, "The velocity is reversed, but the acceleration still points down. So on its way up, it slows down."],
          wrong: [
            [`The ${thing} going up at ${v} m/s and speeding up`, "Then something would have to be pushing it upward. But running a film backward doesn't reverse gravity.", "film-turns-force"],
            [`The ${thing} going down at ${v} m/s and slowing down`, "You reversed how the speed changes, but not the motion itself. The pictures taken low down now come first, so it goes up.", "one-part"],
          ],
          solution: ["The order of the pictures is reversed. The ones from low down now come first, so the motion goes up.", `The speed at that spot is the same as before, ${v} m/s.`, `In the original film it sped up on its way down, so in the backward film it slows down on its way up.`],
          sense: `It's exactly what you see when somebody throws ${an(thing)} up.`,
          because: `Take three pictures of the fall: 1 m above the spot, at it, and 1 m below it. The second meter takes less time than the first. Read from the end, the second meter takes longer, and that means it's slowing down.`,
        };
      },
      (r): Case => {
        const [film, normal, sign, other] = r.pick([
          ["An old steam train rolls along with its last car in front", "a train can back up", "The smoke: does it stream into the chimney?", "The wheels: are they turning backward?"],
          ["A car rolls backward along a dusty road", "a car can back up", "The dust: does it fly in toward the wheels?", "The driver: is she looking over her shoulder?"],
          ["A motorboat moves along stern first", "a boat can go in reverse", "The waves: do they close in on the boat?", "The flag: is it blowing toward the other side?"],
          ["A man walks backward across a snowy yard", "a person can walk backward", "The snow: does each step erase a footprint?", "The arms: are they swinging the wrong way?"],
        ] as const);
        return {
          question: `${film}. Is the film running backward, or was it really like that? What in the picture tells you for sure?`,
          right: [sign, "Here a crowd of molecules, drops or grains is at work, and a crowd doesn't run backward by itself."],
          wrong: [[other, `That proves nothing, because ${normal}. It's only a little unusual.`, "unusual-not-impossible"], ["Nothing at all, because all laws run both ways", "The laws do. But a crowd of atoms still gives the film away, because its backward motion is so hopelessly rare.", "one-part"]],
          solution: [`Remember that ${normal}. So the motion of the big parts proves nothing.`, "Look for something that spreads out or breaks up into countless small parts.", "In real life it always spreads. If it gathers itself together, the film is running backward."],
          sense: "People who check old films for tricks look at the smoke, the dust and the water first.",
          because: "You could act out the motion of the big parts in front of a camera. Nobody can act out smoke, dust, waves or snow gathering itself up.",
        };
      },
    ],
    2: [
      (r): Case => {
        const who = r.pick(PEOPLE), [stuff, thing] = r.pick([["honey", "a steel ball"], ["air", "a parachute"], ["oil", "a piston"], ["water", "a boat without a motor"]] as const);
        return {
          question: `${who} proposes a new basic law: "Whatever moves through ${stuff} is pushed back, against its motion." Does it pass the test of the backward film?`,
          right: ["No, because in that film it would have to push forward", `Backward, ${thing} speeds up. That takes a push along the motion, and this law never gives one.`],
          wrong: [
            ["Yes, because the velocity and the push both reverse", "The law does reverse the push, and that's exactly the trouble. The accelerations in the backward film are the old ones, so it needs the old push too.", "film-turns-force"],
            ["Yes, because the force is the same in both films", "That would be true if the push depended only on the place. This one depends on which way the thing is moving.", "one-part"],
          ],
          solution: [`Forward: say ${thing} moves to the right. The push is to the left, so it slows down.`, "Backward: it moves to the left and speeds up. So the push still has to be to the left, along the motion.", "But the proposed law says the push goes against the motion, so to the right. The backward film breaks the law.", `So it can't be a basic law. It sums up what the countless molecules of the ${stuff} do.`],
          sense: "Every rule about friction is like this. It always slows things down and never speeds them up.",
          because: "A law that only ever slows things down lets a motion die out. Run that backward, and a motion would grow out of nothing, which the law never allows.",
        };
      },
      (r): Case => {
        const [what, path] = r.pick([["An electron flies between the poles of a magnet", "bends to the left"], ["A proton circles in the magnetic field of a ring", "bends toward the middle of the ring"], ["A charged particle from the Sun reaches the magnetic field of the Earth", "winds itself into a spiral"], ["An ion flies through the field of a coil", "bends to the right"]] as const);
        return {
          question: `${what}, and its path ${path}. You film it and run the film backward. When do the laws allow the backward film?`,
          right: ["If the currents that make the field run backward too", "Then the field reverses, and so does the motion of the charge. The two reversals cancel, and the push is what it was."],
          wrong: [
            ["Always, because a magnetic push doesn't depend on motion", "It does. A charge at rest feels nothing from a magnet, and a charge flying the other way gets pushed to the other side.", "one-part"],
            ["Never, because magnetism knows past from future", "It looks that way as long as you forget where the field comes from. Moving charges make it, and they belong in the film.", "law-forbids"],
          ],
          solution: ["A magnetic push is sideways, and it reverses when the velocity of the charge reverses.", "By itself, that would bend the path to the wrong side in the backward film.", "But the field is made by moving charges. In an iron magnet they're tiny currents inside the atoms. In a complete film they run backward too, and then the field reverses.", "The two reversals cancel. The push at each place is what it was, and the path fits."],
          sense: "Everything that moves has to be reversed, not only the thing you're watching.",
          because: "Two parallel wires with currents show it. Reverse both currents, and they pull on each other just as before. Reverse only one, and they push each other apart.",
        };
      },
      (r): Case => {
        const share = r.pick([0.8, 0.7, 0.6, 0.75]), h = r.pick([100, 150, 200]), one = h * share, two = one * share, [ball, floor] = r.pick([["rubber ball", "stone floor"], ["tennis ball", "court"], ["basketball", "gym floor"]] as const);
        return {
          question: `A ${ball} falls from ${h} cm and bounces back to ${num(one)} cm, then to ${num(two)} cm. In the backward film it bounces higher each time. Which law does that break?`,
          right: ["None. The atoms could give the energy back", "The lost energy went into their jiggling, and it's all still there. For the backward film they'd have to hand it back at just the right moments."],
          wrong: [
            ["Conservation of energy, because energy comes from nothing", "It doesn't come from nothing. In the original film it went into the jiggling of the atoms, so in the backward film it comes back out of there.", "one-part"],
            ["Newton's law, because forces can't act backward", "The forces are the same in both films, at the same places. Newton's law holds for every atom either way.", "law-forbids"],
          ],
          solution: [`Forward: each bounce turns some of the energy into jiggling of the atoms. That's why the ball only gets back to ${num(one)} cm.`, "Backward: the atoms give this energy back, bounce by bounce, and get a little cooler.", "Energy is conserved in both films, and whenever one atom hits another, the hit could run either way.", "Only the odds are against it: countless atoms would have to push the same way at the same moment."],
          sense: `Each bounce warms the ball and the ${floor} far less than you could feel. The energy hides very well.`,
          because: "All you do with energy is count it, and the count is the same whichever way you run the film. So counting energy can never tell forward from backward.",
        };
      },
      (r): Case => {
        const [thing, ground, stop] = r.pick([["curling stone", "ice", "comes to rest"], ["wooden box", "floor", "slides to a stop"], ["puck", "asphalt", "stops after a few meters"], ["sled", "snow", "comes to rest at the foot of the hill"]] as const);
        return {
          question: `A ${thing} on the ${ground} ${stop}. What would the atoms of the ${ground} have to do to make the backward film come true?`,
          right: [`Push the ${thing} all together, and get a little cooler`, "In the original film they took over its motion as jiggling. Now they'd have to give it back, all at the same moment and in the same direction."],
          wrong: [
            ["Nothing could do it, because friction can only slow things down", "Friction isn't a basic law. It's a name for countless hits, and each of them could run backward.", "law-forbids"],
            [`Draw the ${thing} along with a pull of their own`, "It doesn't take a new pull. The usual hits would do it, if they all came at the right moment and from the right side.", "pull-behind-it"],
          ],
          solution: [`Forward: the ${thing} hands its motion over to the atoms of the ${ground}. They jiggle a little more, which means the ${ground} gets warmer.`, `Backward: the atoms give the motion back. They all have to hit the ${thing} from the same side, and they jiggle less afterward.`, "Each of these hits is allowed. But there are so many of them that nobody has ever seen them all come together."],
          sense: "There's always enough heat to do it. What's missing is a crowd of atoms that all push the same way.",
          because: "A single atom does it all the time: it hits a speck of dust and gives it a push. Now and then two atoms do it together. For a billion times a billion of them, the chance has more zeros than anybody could write down.",
        };
      },
    ],
    3: [
      (r): Case => {
        const [thing, end] = r.pick([["egg", "never mends"], ["cup of coffee", "never warms up again by itself"], ["burned match", "never turns back into wood"], ["puff of smoke", "never goes back into the chimney"]] as const);
        return {
          question: `A few short-lived particles, such as kaons, behave a little differently forward and backward in time. Is that why ${an(thing)} ${end}?`,
          right: ["No. It would be the same even if every law ran both ways", "Those particles are made in violent collisions and are gone almost at once, so none of them play a part here. The odds alone explain what the crowd does."],
          wrong: [
            ["Yes. Every direction in time must come from a law like that", "It doesn't take a law with a direction. A crowd that starts out in good order loses it, even if every law runs both ways.", "law-forbids"],
            ["Yes. The atoms in it contain such particles", "They don't. Ordinary atoms are made of protons, neutrons and electrons, held together by forces that pass the test.", "law-forbids"],
          ],
          solution: ["The exception is real. Some changes of these particles happen a little more often one way than the other.", "But they live for a tiny fraction of a second, and there are none in ordinary matter.", "In the graph with the hopping atoms, every hop follows the same rule, and the crowd still slides one way.", "So the direction we see in daily life comes from the crowd and its orderly start."],
          sense: "The difference in the kaons is a fraction of a percent. You don't need a fraction of a percent to explain a broken egg.",
          because: "Simulate it on a computer with balls whose laws are exactly the same both ways, and they mix anyway. So the exception can't be what causes the mixing.",
        };
      },
      (r): Case => {
        const [event, back, source] = r.pick([
          ["A stone falls into a pond, and a ring of waves spreads outward", "a ring closes in from the edge and throws the stone up out of the water", "water waves"],
          ["Somebody claps, and the sound spreads out in all directions", "sound closes in from all sides and meets between two hands", "sound"],
          ["A lamp flashes once, and the light flies off in all directions", "light comes in from all sides and ends in the lamp", "light"],
        ] as const);
        return {
          question: `${event}. In the backward film ${back}. What do the laws of ${source} say about that?`,
          right: ["They allow it, but each piece would have to start just right", "The laws let a wave run inward as well as outward. But nobody ever starts one so perfectly from all around."],
          wrong: [
            ["They forbid it, because waves can only spread outward", "Shake the edge of a round bowl of water, and you see rings run inward and meet in the middle. The laws allow both.", "law-forbids"],
            ["They allow it, so sooner or later you'll see it happen", "Countless pieces of the wave would have to start in step, by chance. Each extra piece makes it rarer, and there's no end of them.", "lucky-accident"],
          ],
          solution: ["Reverse all the velocities, and the outgoing wave becomes an incoming one. The laws allow it.", "The outgoing wave is easy to make, because one small thing moves at one place.", "For the incoming one, every place all around has to move at the right moment and by the right amount.", "So once again the laws are the same both ways, and the difference is in how the thing starts."],
          sense: "With care you can do it in the lab. A ring of small loudspeakers can send sound inward to one point.",
          because: `The equations for ${source} contain time only in a way that doesn't change when you count it backward. So for every wave they allow, they allow the backward one too.`,
        };
      },
      (r): Case => {
        const [thing, fade] = r.pick([["pendulum in air", "swings lower and lower"], ["guitar string", "gets quieter and quieter"], ["child sitting still on a swing", "swings lower and lower"], ["ball in a round bowl", "stays closer and closer to the bottom"]] as const), few = r.pick([2, 3, 4]);
        return {
          question: `You get two films of a ${thing}. The first shows it for ${few} swings, the second until it's nearly at rest. Either one may be running backward. In which can you tell?`,
          right: ["Only in the long one", `Over a long time it ${fade}. Backward, the motion would grow all by itself.`],
          wrong: [
            ["In neither, because the force that drives it runs both ways", "That force does. But the motion also leaks into the air, atom by atom, and in the long film you can see it.", "one-part"],
            ["In both, because it swings the other way around", "Left to right looks the same as right to left. Somebody could have let it go from the other side.", "unusual-not-impossible"],
          ],
          solution: [`In ${few} swings it loses hardly any energy. What you see is one body and one force that depends only on the place, and that runs both ways.`, `In the long film it ${fade}, because it hands its motion over to countless molecules.`, "Backward, these molecules would push it in step, making it stronger and stronger. That never happens by itself."],
          sense: "So it depends on how closely you look. The short film has a direction too, but it's too small to see.",
          because: `Measure the height of the first swing and the last one. In the short film the difference is too small to see. In the long one it settles the question at once.`,
        };
      },
      (r): Case => {
        const who = r.pick(PEOPLE);
        return {
          question: `The Moon moves about 4 cm farther away from the Earth every year. ${who} says: "In a backward film it would come closer. So gravity knows past from future." What's the mistake?`,
          right: ["The tides cause friction, and that's about countless atoms, not gravity", "Gravity alone runs both ways. The change over the years comes from the tides, which turn motion into heat."],
          wrong: [
            ["There is none. Gravity alone always drives things slowly apart", "Gravity alone would keep the Moon on the same orbit forever, and it would allow that orbit in both directions.", "law-forbids"],
            ["The Moon orbits the other way in the backward film, so you can't compare", "Orbiting the other way is allowed and changes nothing. The question is why the orbit slowly grows.", "unusual-not-impossible"],
          ],
          solution: ["Two bodies that only pull on each other follow the same orbit again and again. Backward, it looks just as good.", "But the Moon raises tides in the sea, and the moving water rubs against the ground.", "Friction hands motion to a crowd of atoms, and that's what gives the direction. The Earth's spin slows down, and the Moon moves outward.", "So here too, the direction comes from the crowd."],
          sense: "4 cm a year is about as fast as your fingernails grow.",
          because: "Take two perfectly hard balls instead, without any water. There's no friction, the distance stays the same, and both films look alike. The law of gravity was the same in both cases.",
        };
      },
    ],
  }),
};

const MIXES = [
  ["Perfume spreads from an open bottle into a room", "go back into the bottle", "scent", "air"],
  ["A drop of ink spreads in a glass of water", "gather into a drop again", "ink", "water"],
  ["Steam from a pot spreads in the kitchen", "return to the pot", "steam", "air"],
  ["Milk spreads in a cup of coffee", "gather into a drop again", "milk", "coffee"],
  ["Smoke from a match spreads through a room", "gather at the match again", "smoke", "air"],
] as const;
const STIRRED = [["Milk has mixed into a cup of coffee", "milk", "a drop of milk"], ["A drop of ink has spread in a glass of water", "ink", "a drop of ink"], ["Syrup has mixed into a glass of cold water", "syrup", "a layer of syrup"]] as const;

const mixingWins: Idea = {
  id: "mixing-wins", name: "Why things mix and don't unmix", concept: true,
  spot: "Something spreads, mixes or evens out, and you're asked why it only goes that way, or what it would take to bring it back.",
  teach: [
    "Drop a box of 500 puzzle pieces on the floor. You get a heap, every time. The floor has nothing against pictures. It's just that there's one way for the pieces to lie so that the picture is right, and there's no end of ways to lie in a heap. Whatever the pieces do, they land in one of those.",
    "Now let the heap be a gas, with atoms flying around and taking up a new arrangement a thousand times a second. Each exact arrangement is as likely as any other. But hardly any of them is one you'd call sorted. So a sorted gas leaves its few arrangements at once and gets lost among the many.",
    "A way back does exist. Reverse every atom at the same moment, and they'd all retrace their paths. But that takes perfect aim. If one molecule is off by a hair, it soon misses the next one, which then misses others, and after a few hits nothing is left of the plan.",
    "And with a few atoms? Five atoms are all on one side every now and then. So the direction isn't in the single atoms. It comes in with the crowd.",
  ],
  see: {
    demo: { widget: "coins" },
    guess: "Think of 100 atoms instead of 100 coins, with heads for the left half. Flip once, then do it 100 times. How many of the results will have between 45 and 55 heads? And will any have fewer than 30?",
    saw: "About 73 of 100 results land between 45 and 55, and fewer than 30 practically never happens. No coin wants to be in the middle, and no coin knows about the others. The results pile up there because that's where most of the ways are.",
  },
  plan: [
    "Say what's moving: atoms, molecules, energy. Is there really a pull, or do they just wander?",
    "Ask how many ways there are to be sorted, and how many to be mixed.",
    "Things end up where most of the ways are. No law forbids the rest.",
    "For the way back, ask what you'd have to aim, and whether anything disturbs it.",
  ],
  say: {
    ask: "If every collision of two molecules can run backward, why can't the whole cup of milky coffee?",
    points: ["It can, no law forbids it", "Every molecule would have to move in exactly the right way", "Such motions are a tiny share of all that look like milky coffee", "The smallest error grows with every hit and spoils the way back"],
    model: "As far as the laws go, it can. But every single molecule would have to be moving in exactly the right way at the same moment, and among all the motions that look like milky coffee, only a fantastically small share is like that. And if even a few molecules are a little off, the error grows with each hit, and the coffee just goes on mixing.",
  },
  step: "Two gases, one box",
  before: { lesson: "probability", what: "why 100 coins give about 50 heads, and how far off you usually are" },
  make: fromCases({
    1: [
      (r): Case => {
        const [event, back, stuff, around] = r.pick(MIXES), who = r.pick(PEOPLE);
        return {
          question: `${event}. ${who} asks why it doesn't ${back}. What's the reason?`,
          right: ["There are vastly more ways to be spread out", `The ${stuff} wanders at random, and nearly every place it can wander to is out there.`],
          wrong: [
            [`The ${around} pulls the ${stuff} toward itself`, `It doesn't take a pull. Things mix just as surely when they hardly pull on each other at all.`, "pull-behind-it"],
            ["The laws of motion don't allow the molecules to fly back", "Any single molecule can fly back, and some do. The laws are the same both ways.", "law-forbids"],
          ],
          solution: ["Every molecule wanders around, bumped this way and that, without any aim.", "Any one of them could come back. But they'd all have to come back at the same moment.", "There are few ways to be together and far more ways to be spread out, so spread out is how you find them."],
          sense: "With three molecules you'd often see all of them come back. With a billion times a billion you never do.",
          because: `Follow one molecule of the ${stuff} for an hour. It moves toward the start about as often as away from it. Nothing about its motion prefers the way out.`,
        };
      },
      (r): Case => {
        const n = r.pick([8, 10, 12]), neat = "L".repeat(n);
        let mixed = "";
        do mixed = r.shuffle([...neat.slice(n / 2), ..."R".repeat(n / 2)]).join(""); while (/^L+R+$|^R+L+$|^(LR)+$|^(RL)+$/.test(mixed));
        return {
          question: `${n} numbered atoms fly around in a box. Write L for the left half and R for the right half, atom by atom. Which exact arrangement will turn up more often: ${neat} or ${mixed}?`,
          right: ["Both equally often, since each is one exact row", `Each letter comes with a chance of ½, whatever the others are. So each exact row has a chance of ½ multiplied by itself ${n} times.`],
          wrong: [
            [`${mixed}, because it's mixed`, "As a kind, mixed rows come up far more often. But this is one single row, and it's as rare as the neat one.", "neat-is-rarer"],
            [`${neat}, because atoms like to stay together`, "The atoms of a thin gas hardly notice each other. Each one is left or right on its own.", "pull-behind-it"],
          ],
          solution: [`For the first row, atom 1 has to be on the left (½), atom 2 on the left (½), and so on. That's ${n} factors of ½.`, `For the second row, each atom also has to be in its given half, and each time the chance is ½. That's ${n} factors again.`, `So both have a chance of 1 in ${num(2 ** n)}.`, `Mixed rows only win as a kind, because nearly all of the ${num(2 ** n)} rows are mixed.`],
          sense: "It's the same with a lottery: 1, 2, 3, 4, 5, 6 has the same chance as any other six numbers.",
          because: "Which half we call left is only a name. Go to each atom that has a different letter in the second row, and for that atom alone swap the names of the two halves. That turns one row into the other, and no atom has moved.",
        };
      },
      (r): Case => {
        const few = r.pick([3, 4, 5]), [large, gas] = r.pick([["4 million", "helium"], ["a billion", "argon"], ["5 million", "neon"], ["a trillion", "nitrogen"]] as const), one = gas === "nitrogen" ? "molecule" : "atom";
        return {
          question: `Two films show gas in a box that starts out entirely in the left half. In one film there are ${few} ${one}s of ${gas}, in the other ${large}. In which can you tell whether the film is running backward?`,
          right: [`Only with ${large}, because a crowd stays spread out`, `The big crowd spreads and never comes back. ${few} ${one}s end up all on the left again and again.`],
          wrong: [
            [`In neither, because each ${one} runs forward and backward alike`, "Each single one does. But the crowd as a whole slides from the few sorted ways to the many mixed ones, and you can see that.", "one-part"],
            ["In both, because a gas always has to spread out", `No law orders it to. A handful of ${one}s often gathers in one half by chance, so the film looks the same both ways.`, "law-forbids"],
          ],
          solution: [`With ${few} ${one}s, the chance of finding them all on the left is 1 in ${2 ** few}. It happens all the time, forward and backward.`, `With ${large}, you'd wait longer than the age of the universe, by a factor nobody could write down.`, "So if you see the big crowd gather in one half, the film is running backward."],
          sense: `The direction comes with the crowd. A single ${one} doesn't have one.`,
          because: "Cut the film of the small gas into pieces and ask friends to put them in order. Nobody can. The pieces of the big one sort themselves by how full the left half is.",
        };
      },
    ],
    2: [
      (r): Case => {
        const [event, , neat] = r.pick(STIRRED), who = r.pick(PEOPLE);
        return {
          question: `${event}. Suppose ${who} could exactly reverse the velocity of every single molecule, and nothing from outside disturbs them. What would happen next?`,
          right: [`It would gather into ${neat} again`, "Every hit would run backward, the last one first, and the molecules would retrace their paths."],
          wrong: [
            ["It would stay mixed, as the laws demand", "The laws run both ways, and that's exactly why the molecules would find their way back.", "law-forbids"],
            ["It would go on mixing, only in other directions", "That's what molecules starting in random directions would do. But these have been reversed exactly, so each one meets the same partners again, in the opposite order.", "one-part"],
          ],
          solution: ["In every hit two molecules come in and two go out. With the velocities reversed, the same hit runs backward.", "So the last hit gets undone first, then the one before it, and so on.", `In the end every molecule is where it started, and at the start there was ${neat}.`],
          sense: "It's allowed, but nobody can do it. You'd have to aim every molecule without the smallest error.",
          because: "Take two balls and a wall, and draw the paths. Reverse the last arrows and follow them, and you draw the same lines again, from the end to the beginning. More balls only mean more lines.",
        };
      },
      (r): Case => {
        const [event, stuff] = r.pick(STIRRED), few = r.pick(["one molecule in a thousand", "one molecule in a million", "one molecule in ten thousand"]);
        return {
          question: `${event}. All the molecules get reversed at one moment, but ${few} gets a slightly wrong direction. What happens to the ${stuff}?`,
          right: ["It starts to gather, but soon it goes on mixing", "The wrong ones miss their partners, those miss others, and after a few hits the way back is lost for all of them."],
          wrong: [
            ["Nearly all of it gathers, and only the wrong ones stay behind", "That would be right if they left each other alone. But each wrong one hits others and spoils their paths too.", "one-part"],
            ["All of it gathers, because small errors cancel out", "Errors don't cancel here. A round molecule that gets hit a hair off flies away at a slightly wrong angle, and by the next hit it's off by much more.", "averages-exactly"],
          ],
          solution: ["A small error in direction makes a molecule arrive a little off at its next hit.", "Because it's round, it bounces off at an angle that's wrong by much more. In air the error grows about a hundredfold with each hit.", "Soon it misses molecules it should have hit, and then those go wrong as well.", "After a few hits nobody is on the right path anymore, and the crowd is wandering at random again."],
          sense: "In air that takes about a billionth of a second, and in a liquid even less.",
          because: "Try it with pool balls. A shot with one hit is easy to repeat. A shot in which six balls hit one after the other is more than the best players can repeat.",
        };
      },
      (r): Case => {
        const [hot, cold] = r.pick([["a hot iron block", "a cold one"], ["a hot spoon", "cold tea"], ["a warm stone", "a cold one"], ["hot soup", "a cold bowl"]] as const);
        return {
          question: `You bring ${hot} and ${cold} together. After a while both are at the same temperature. Why does the energy never go back so that one is hot and the other cold?`,
          right: ["There are far more ways to share the energy evenly", "It's the same count as for atoms in two halves, except that now it's energy getting passed around."],
          wrong: [
            ["The cold body draws the heat to itself and holds on to it", "Nothing is drawing it. The atoms where they touch pass energy back and forth at random, and it ends up where most of the ways are.", "pull-behind-it"],
            ["Conservation of energy forbids the heat to go back to one side", "It doesn't. The total would be just as large if all of it went back to one side.", "law-forbids"],
          ],
          solution: ["Where the two touch, atoms hit each other, and in each hit energy can go either way.", "The total stays the same in every case, so conservation of energy doesn't choose.", "But there are vastly more ways to share the energy evenly than to pile it up on one side.", "So the energy wanders until it's shared, and then it stays that way."],
          sense: "That's what equal temperature means: moving energy to either side wouldn't gain any more ways.",
          because: "Let four lumps of energy hop between two atoms on the left and two on the right. In 5 of 35 ways all four are on the left. With more atoms that share shrinks to nothing.",
        };
      },
    ],
    3: [
      (r): Case => {
        const T = r.pick([20, 30, 40, 60]), v = r.pick([5, 6]), who = r.pick(["runners", "cyclists", "rowing boats"]);
        const fast = who === "cyclists" ? v + 4 : v, slow = fast - 2;
        return {
          question: `Many ${who} set off together, each at its own steady speed, from ${slow} to ${fast} m/s. After ${T} seconds they're scattered along the course. At a whistle they all turn around, and each goes back at its old speed. What happens?`,
          right: [`After another ${T} seconds they're all level at the start`, "The faster ones have farther to go back, and by exactly the right amount."],
          wrong: [
            ["The fast ones are back first, because they're faster", `They're faster, but they're also farther away. ${fast} m/s for ${T} seconds out takes ${T} seconds back.`, "one-part"],
            ["They stay scattered, because lost order doesn't come back", "It wasn't lost. It was hidden in who is fast and who is slow, and nobody disturbed anybody.", "law-forbids"],
          ],
          solution: [`After ${T} seconds the fastest is ${fast * T} m away and the slowest ${slow * T} m.`, `Going back at the same speeds takes ${fast * T} / ${fast} = ${T} seconds and ${slow * T} / ${slow} = ${T} seconds.`, "It's the same for every speed in between, so they all arrive at the same moment.", "The scattered crowd was still in order. You couldn't see it, because it was hidden in the speeds."],
          sense: "The little magnets in atoms do the same after a second radio pulse. Many of the images doctors take of the inside of the body are made with echoes like this.",
          because: "Run the film of the first part backward. Nobody pushes anybody, so the backward film is exactly this trip home, and it ends with all of them together.",
        };
      },
      (r): Case => {
        const who = r.pick(PEOPLE), [event, , neat] = r.pick(STIRRED);
        return {
          question: `${event}. ${who} says: "Every motion that mixes has a backward one that unmixes. So there are equally many of both, and unmixing should be just as common." Where's the error?`,
          right: ["Unmixing motions are a tiny share of all that look mixed", "There are as many of them as there are ways to start out neat, and that's very few next to all the ways to be mixed."],
          wrong: [
            ["The backward motions break the laws, so they don't count", "They don't break any law. Each of them is a true motion, run backward.", "law-forbids"],
            ["There is none. Both are equally common, and you only have to wait", "Then you'd have seen it now and then. The waiting time is so long that no number we know gives a feeling for it.", "lucky-accident"],
          ],
          solution: ["It's true that every mixing motion has a partner that unmixes.", "So there are as many unmixing motions as there are neat ways to begin.", `But the cup is now mixed, and there are far more ways to be mixed. The motions that lead back to ${neat} are lost among them.`, "If you take the cup as it comes, you practically never hit one of them."],
          sense: "It's like keys. Each key has a lock, but if you try a key on a random door in a huge city, it doesn't help that the right door exists.",
          because: "Try it with small numbers. Say there are 10 neat states and 10,000 mixed ones. Ten states lead from neat to mixed, so ten lead back. If you pick a mixed state at random, the chance that it goes back is 10 in 10,000.",
        };
      },
      (r): Case => {
        const n = r.pick([4, 5, 6, 7]), place = r.pick(["a tiny hole in a crystal", "a tiny bubble in glass", "a tiny cage made of carbon"]);
        return {
          question: `In ${place} there are only ${n} atoms of gas. Again and again, all ${n} are in the left half for a moment. Does that mean the rule that disorder grows is wrong?`,
          right: ["No. The rule is about crowds, not about a few atoms", `With ${n} atoms the neat case comes up 1 time in ${2 ** n}. The rule gets more reliable as the number grows.`],
          wrong: [
            ["Yes. Disorder must never shrink, not even for a moment", "That's asking too much of the rule. It comes from counting, and with small numbers the exceptions aren't rare.", "law-forbids"],
            ["No. Something must have pushed all of them to the left", "Nothing has to push. Each one is on the left half of the time, and now and then they all are at once.", "pull-behind-it"],
          ],
          solution: [`The chance that all ${n} are on the left is ½ multiplied by itself ${n} times: 1 in ${2 ** n}.`, "At a thousand new arrangements a second, you'd see it many times every second.", "The rule says where most of the ways are. It never said that the few ways are forbidden.", "Only in a crowd do the few ways become so rare that the rule never fails."],
          sense: "Small jumps like this have been measured on tiny beads and single molecules, and they come as often as the count says.",
          because: `Nobody would say that a coin breaks a rule when it shows ${n} heads in a row. The fifty-fifty rule is about many throws.`,
        };
      },
      (r): Case => {
        const turns = r.pick([3, 4, 5]), liquid = r.pick(["corn syrup", "glycerin", "thick honey"]);
        return {
          question: `The gap between two glass cylinders is filled with ${liquid}, with a drop of dye in it. You turn the inner cylinder slowly ${turns} times, and the dye smears into a faint ring. You turn it back ${turns} times, and there's the drop again. How is that possible?`,
          right: ["The drop was never mixed, only drawn out", "The thick liquid moves in layers that don't get tangled. Each one slid along and then slid back, so the order was hidden, not lost."],
          wrong: [
            [`The ${liquid} pulls the dye together`, "Then the drop would come back even if you didn't turn the cylinder back. It only comes back if you turn exactly as far the other way.", "pull-behind-it"],
            ["That was a lucky accident of the molecules", "It works every time, and something that works every time isn't luck.", "lucky-accident"],
          ],
          solution: ["When you turn a thick liquid slowly, thin layers slide over each other without swirling.", `After ${turns} turns the layers with dye have been pulled apart into a long thin streak, and your eye sees a faint ring.`, "Turn back, and each layer slides back as far as it had slid. The streak gets short again, and the drop is there.", "In water, swirls and wandering molecules would have spoiled the way back."],
          sense: "The drop comes back a little blurred. That's the part that really did mix, because the molecules wandered.",
          because: "Wait a few days before you turn back, and the drop doesn't return. By then the molecules have wandered from layer to layer, and now the order really is lost.",
        };
      },
    ],
  }),
};

/** 2 multiplied by itself n times, and so on. */
const times = (base: string, n: number) => (n <= 5 ? Array(n).fill(base).join(" × ") : `${base} multiplied by itself ${n} times`);
/** n × (n − 1) × … with `count` factors: as a number and as it is written. */
const down = (n: number, count: number) => Array.from({ length: count }, (_, i) => n - i).reduce((a, b) => a * b, 1);
const downText = (n: number, count: number) => Array.from({ length: count }, (_, i) => n - i).join(" × ");
const orders = (n: number) => down(n, n);
const often = (n: number) => (n === 2 ? "twice" : `${n} times`);
const choose = (n: number, some: number) => down(n, some) / orders(some);
/** All patterns of n places, one after the other, each written as a number in twos. Counts those that pass. */
const countAll = (n: number, ok: (pattern: number) => boolean) => { let found = 0; for (let p = 0; p < 2 ** n; p++) if (ok(p)) found++; return found; };
const ones = (pattern: number) => { let n = 0; for (let p = pattern; p; p >>= 1) n += p & 1; return n; };
/** e to the power x and other growth, by a million small steps of growing. */
const grown = (x: number) => (1 + x / 1e6) ** 1e6;

/** A time in the unit that people would use for it. */
const span = (s: number): [value: number, unit: string] => (s < 120 ? [s, "seconds"] : s < 7200 ? [s / 60, "minutes"] : s < 172800 ? [s / 3600, "hours"] : s < 6.3e7 ? [s / 86400, "days"] : [s / 3.156e7, "years"]);
const spanText = (s: number) => { const [value, unit] = span(s); return `${num(value)} ${unit}`; };

const GASES = ["helium", "neon", "argon", "krypton", "xenon"] as const;

const chanceOfOrder: Idea = {
  id: "chance-of-order", name: "How rare a sorted moment is",
  spot: "You have a number of atoms or coins, each free to be here or there, and you're asked how likely it is, or how long it takes, until they all agree.",
  teach: [
    "Ask a friend to think of heads or tails, and guess it. You're right half of the time. Now ask two friends. In half of all cases you're right about the first, and in half of those about the second too, so that's a quarter. Each extra friend cuts what's left in half.",
    "Atoms in a box are like those friends. Each one is in the left half with a chance of ½, whatever the others do. So for 3 atoms the chance is ½ × ½ × ½, which is 1 in 8. For 10 it's 1 in 1,024, and for 20 it's about 1 in a million. You never add anything. You just halve again.",
    "How long do you wait? A chance of 1 in 1,024 means that one look in 1,024 is a hit, on average. If the gas takes up a new arrangement 1,000 times a second, that takes about one second. With 20 atoms it's 17 minutes, with 30 atoms 12 days, with 40 atoms 35 years. Every ten atoms make the wait a thousand times longer.",
  ],
  see: {
    demo: { plot: "hopping" },
    guess: "Read off the chance of finding 4 atoms all on the left. What will it be for 8 atoms, half as large or much smaller? And for 16? Make your guess before you move the slider.",
    saw: "It's 1 in 16 for 4 atoms, 1 in 256 for 8 and 1 in 65,536 for 16. When you double the atoms, the number gets multiplied by itself. With 4 atoms the line comes back to the top 4 times in this film. With 8 it never does, and for 100 atoms the number has 31 digits.",
  },
  plan: [
    "What's the chance for one atom alone? For a half it's ½, for a third of the box ⅓.",
    "Multiply that chance by itself, once for each atom.",
    "Turn the result into what's asked: a percentage, 1 in so many, or a time.",
    "For a time: how many looks does it take, and how many are there in a second?",
    "Check: one more atom has to make it rarer, by one more factor.",
  ],
  say: {
    ask: "With 10 atoms you see them all on one side about once a second. Why don't you see it with 100 atoms every ten seconds?",
    points: ["Each atom has to be there at the same moment as the others", "Each extra atom halves the chance", "10 more atoms make it about 1,000 times rarer", "So the wait multiplies instead of adding up"],
    model: "Because the atoms don't take turns. They all have to be on that side at the same moment, and each one is there only half of the time, so every extra atom halves the chance. Ten more atoms make it a thousand times rarer, and ninety more do that nine times over. That's a wait far longer than the age of the universe.",
  },
  step: "How rare is the neat one?",
  before: { lesson: "probability", what: "what a chance is, and why you multiply chances that all have to come true" },
  make: (r, level): Made | null => {
    const gas = r.pick(GASES);
    if (level === 1) {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const n = r.int(3, 8), side = r.pick(["left", "right", "front", "back"]), share = 1 / 2 ** n;
        return {
          question: `${capital(many(n, "atom"))} of ${gas} bounce around in a box. How likely is it, in percent, that all of them are in the ${side} half right now?`,
          right: { value: 100 * share, why: `Each atom is there with a chance of ½, so the chance is 1 in ${2 ** n}. That's ${num(100 * share)} percent.` },
          wrong: [
            { value: 100 / (2 * n), why: `You counted 2 ways for each atom and added them up to ${2 * n}. But each way of one atom goes with each way of the others, so they multiply.`, mistake: "ways-add", work: [`${n} × 2 = ${2 * n}`, `1 in ${2 * n} is ${num(100 / (2 * n))} percent`] },
            { value: 50, why: "That's the chance for one atom alone. The others have to be there as well.", mistake: "one-part", work: ["½ is 50 percent"] },
            { value: 200 * share, why: `That would be right if they could choose either half. Here you're told which half, so the first atom has to be there too.`, mistake: "one-part", work: [`1 in ${2 ** (n - 1)} is ${num(200 * share)} percent`] },
            { value: share, why: "That's the chance as a plain number. In percent it's a hundred times as much.", mistake: "stopped-early", work: [`1 / ${2 ** n} = ${num(share)}`] },
          ],
          typed: { unit: "%", hint: "One atom is there half of the time. What does the second atom do to that half?" },
          solution: [`One atom is in the ${side} half with a chance of ½, whatever the others do.`, `For ${n} atoms that's ${times("½", n)}, or 1 in ${2 ** n}.`, `1 / ${2 ** n} = ${num(share)}, which is ${num(100 * share)} percent.`],
          sense: `One more atom would bring it down to ${num(50 * share)} percent.`,
          proof: () => (100 * countAll(n, (p) => p === 2 ** n - 1)) / 2 ** n,
        };
      }
      const parts = kind === 1 ? 2 : r.pick([3, 4, 5, 10]), n = kind === 1 ? r.int(4, 12) : r.int(2, parts === 10 ? 4 : 5), W = parts ** n;
      const place = parts === 2 ? r.pick(["left half", "right half", "upper half"]) : r.pick([`first of ${parts} equal parts`, `last of ${parts} equal parts`]);
      return {
        question: parts === 2
          ? `A camera takes one picture after another of a box with ${n} atoms of ${gas}. On average, in one of how many pictures are all the atoms in the ${place}?`
          : `Imagine dividing a box into equal parts. ${capital(many(n, "atom"))} of ${gas} fly around in it. On average, in one of how many pictures are all of them in the ${place}?`,
        right: { value: W, why: `One atom is there in 1 of ${parts} pictures. For ${n} atoms you multiply that ${parts} by itself: ${times(String(parts), n)} = ${num(W)}.` },
        wrong: [
          { value: parts * n, why: `You counted ${parts} for each atom and added. But they all have to be there in the same picture, and for that you multiply.`, mistake: "ways-add", work: [`${n} × ${parts} = ${parts * n}`] },
          { value: parts, why: "That's right for a single atom. Each of the others has to be there at the same time.", mistake: "one-part", work: [`1 in ${parts}`] },
          { value: W / parts, why: `You left out one atom. This would be the answer if ${parts === 2 ? "either half" : `any one of the ${parts} parts`} would do.`, mistake: "one-part", work: [`${times(String(parts), n - 1)} = ${num(W / parts)}`] },
        ],
        typed: { unit: "pictures", hint: `The first atom is there in one of ${parts} pictures. In what fraction of those is the second one there too?` },
        solution: [`The first atom is in the right place in 1 of ${parts} pictures.`, `Of those pictures, 1 in ${parts} also shows the second atom there. So far that's 1 in ${parts * parts}.`, n === 2 ? "There are only two atoms, so that's the answer." : `And so on for all ${n}: ${times(String(parts), n)} = ${num(W)}.`],
        sense: `One more atom makes it ${parts === 2 ? "twice" : `${parts} times`} as rare: 1 in ${num(W * parts)}.`,
        // Another way: go through the arrangements like the wheels of a counter, and see how many turns it takes until every wheel shows the wanted part.
        proof: () => { const wheels = Array(n).fill(0); let turns = 0; do { turns++; for (let i = 0; i < n && (wheels[i] = (wheels[i] + 1) % parts) === 0; i++); } while (wheels.some((w) => w)); return turns; },
      };
    }
    if (level === 2) {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const n = r.int(12, 45), R = r.pick([100, 1000, 10000]), W = 2 ** n, wait = W / R, [value, unit] = span(wait), divide = { seconds: 1, minutes: 60, hours: 3600, days: 86400, years: 3.156e7 }[unit]!;
        if (wait < 5 || value > 1e5 || value === 1 || !fits(shown(wait) / divide, value) || !fits(shown(W) / R, wait)) return null;
        return {
          question: `${capital(an(n))}-atom gas of ${gas} takes up a new arrangement ${num(R)} times a second. About how long do you wait, on average, until all ${n} atoms are in the left half? (2 multiplied by itself ${n} times is ${num(W)}.)`,
          right: { text: `About ${spanText(wait)}`, value: wait, why: `It takes ${num(W)} tries on average, and you get ${num(R)} every second.` },
          wrong: [
            { text: `About ${spanText((2 * n) / R)}`, value: (2 * n) / R, why: `You counted 2 ways for each atom and added them up to ${2 * n}. The ways multiply, so there are ${num(W)} of them.`, mistake: "ways-add", work: [`${n} × 2 = ${2 * n} tries`, `${2 * n} / ${num(R)} = ${num((2 * n) / R)} seconds`] },
            { text: `About ${spanText(W)}`, value: W, why: `That would be one try every second. The gas makes ${num(R)}.`, mistake: "stopped-early", work: [`${num(W)} tries, so ${num(W)} seconds`] },
            { text: "Forever, because it's forbidden", value: "forever", why: `Nothing forbids it. For ${n} atoms the wait is a number you can work out.`, mistake: "law-forbids" },
          ],
          solution: [
            `Each atom is on the left with a chance of ½. For all ${n} that's 1 in ${num(W)}.`,
            `So you need ${num(W)} tries on average. With ${num(R)} tries a second, that takes ${num(W)} / ${num(R)} = ${num(wait)} seconds.`,
            divide === 1 ? "That's short enough to sit and wait for it." : `One ${unit.slice(0, -1)} has ${num(divide)} seconds, so that's ${num(wait)} / ${unit === "years" ? `(${num(divide)})` : num(divide)} = ${num(value)} ${unit}.`,
          ],
          sense: `Ten more atoms would make it 1,024 times as long: ${spanText(wait * 1024)}.`,
          // Another way: begin with one atom and double the wait for each one more.
          proof: () => { let t = 2 / R; for (let i = 1; i < n; i++) t += t; return t; },
        };
      }
      if (kind === 1) {
        const n = r.int(8, 30), more = r.int(3, 8), T = r.pick([2, 3, 5, 10, 12, 20]), unit = r.pick(["seconds", "minutes", "hours"]), right = T * 2 ** more;
        return {
          question: `With ${n} atoms of ${gas} in a box, you wait ${T} ${unit} on average until they're all in the left half. Now you add ${more} more atoms, and the box takes up new arrangements as often as before. How many ${unit} do you wait now?`,
          right: { value: right, why: `Each extra atom doubles the wait. ${capital(times("2", more))} is ${2 ** more}, and ${2 ** more} × ${T} = ${num(right)}.` },
          wrong: [
            { value: T * 2 * more, why: `You doubled for each atom but added the doublings up. The second atom doubles what the first one already doubled.`, mistake: "ways-add", work: [`${more} × 2 = ${2 * more}`, `${2 * more} × ${T} = ${num(T * 2 * more)}`] },
            { value: (T * (n + more)) / n, why: "You let the wait grow evenly with the number of atoms. But each extra atom doubles it.", mistake: "ways-add", work: [`${T} × ${n + more} / ${n} = ${num((T * (n + more)) / n)}`] },
            { value: 2 * T, why: `That's right for one extra atom. There are ${more}.`, mistake: "one-part", work: [`2 × ${T} = ${2 * T}`] },
            { value: 2 ** more, why: `That's how many times as long you wait. Now multiply it by the ${T} ${unit}.`, mistake: "stopped-early", work: [`${times("2", more)} = ${2 ** more}`] },
          ],
          typed: { unit, hint: "What does one extra atom do to the wait? Then do it again for the next one." },
          solution: ["The extra atom has to be on the left as well. It's there half of the time, so the neat moment comes half as often.", `So each extra atom doubles the wait. For ${more} atoms that's ${times("2", more)} = ${2 ** more} times as long.`, `${2 ** more} × ${T} = ${num(right)} ${unit}.`],
          sense: `You don't need to count the ${n} atoms that were there before. They're already included in the ${T} ${unit}.`,
          proof: () => { let t = T; for (let i = 0; i < more; i++) t += t; return t; },
        };
      }
      const a = r.int(2, 6), b = r.int(2, 6), other = r.pick(GASES.filter((g) => g !== gas)), W = 2 ** (a + b);
      return {
        question: `A box holds ${many(a, "atom")} of ${gas} and ${many(b, "atom")} of ${other}, flying around freely. On average, in one of how many pictures are they neatly sorted, with all the ${gas} in the left half and all the ${other} in the right half?`,
        right: { value: W, why: `Every atom has one half where it has to be, and it's there with a chance of ½. There are ${a + b} atoms, so it's 1 in ${num(W)}.` },
        wrong: [
          { value: 2 ** a + 2 ** b, why: `You worked out both gases and added them. But each arrangement of the ${gas} goes with each one of the ${other}, so multiply.`, mistake: "ways-add", work: [`${2 ** a} + ${2 ** b} = ${2 ** a + 2 ** b}`] },
          { value: 2 ** Math.max(a, b), why: "That's one of the two gases. The other one has to be in its half as well.", mistake: "one-part", work: [`${times("2", Math.max(a, b))} = ${2 ** Math.max(a, b)}`] },
          { value: 2 * (a + b), why: `You counted 2 for each of the ${a + b} atoms and added. You have to multiply the twos.`, mistake: "ways-add", work: [`${a + b} × 2 = ${2 * (a + b)}`] },
        ],
        typed: { unit: "pictures", hint: "Does it matter that some atoms belong on the left and others on the right? What's the chance for each single atom?" },
        solution: [`Each atom of ${gas} is on the left with a chance of ½, and each atom of ${other} is on the right with a chance of ½.`, `All ${a + b} of them have to be in the right place at once, so there are ${a + b} factors of ½.`, `${capital(times("2", a + b))} is ${num(W)}. So it's 1 picture in ${num(W)}.`],
        sense: `It's as rare as finding ${a + b} atoms all on the left. Which half each one belongs in makes no difference.`,
        proof: () => 2 ** (a + b) / countAll(a + b, (p) => p === 2 ** a - 1),
      };
    }
    const kind = r.int(0, 2);
    if (kind === 0) {
      const [name, seconds] = r.pick([["an hour", 3600], ["a day", 86400], ["a year", 3.156e7], ["80 years", 80 * 3.156e7], ["1,000 years", 3.156e10], ["the age of the universe (4.4 × 10¹⁷ seconds)", 4.4e17]] as const), R = r.pick([100, 1000, 10000, 1e6]), need = seconds * R, n = Math.ceil(Math.log2(need)), [secondsText, needText] = [num(round(seconds)), num(round(need))];
      if (Math.log2(need) - Math.floor(Math.log2(need)) < 0.05) return null;
      return {
        question: `A box of ${gas} takes up a new arrangement ${num(R)} times a second. What's the smallest number of atoms for which you'd wait longer than ${name}, on average, until all of them are in the left half?`,
        right: { value: n, why: `That time has room for ${needText} tries. 2 multiplied by itself ${n - 1} times is still less than that, and ${n} times is more.` },
        wrong: [
          { value: Math.log10(need), why: "You counted the zeros. That would be right if each atom made it ten times as rare, but each one only doubles it.", mistake: "log-evenly", work: [`${needText} tries is about 10 to the power ${num(Math.log10(need))}`] },
          { value: Math.ceil(Math.log2(seconds)), why: `That's right for one try every second. The gas makes ${num(R)}, so it takes more atoms.`, mistake: "one-part", work: [`${secondsText} seconds, so ${secondsText} tries`, `2 multiplied by itself ${Math.ceil(Math.log2(seconds))} times is ${num(2 ** Math.ceil(Math.log2(seconds)))}`] },
          { value: need / 2, why: "You counted 2 ways for each atom and added them. The ways multiply, so far fewer atoms are enough.", mistake: "ways-add", work: [`${needText} / 2 = ${num(round(need / 2))}`] },
        ],
        typed: { unit: "atoms", hint: "How many tries fit into this time? Then keep doubling 1 until you pass that number. Ten doublings make about 1,000." },
        solution: [
          seconds > 1e17 ? `In ${secondsText} seconds there are ${secondsText} × ${num(R)} = ${needText} tries.` : `${capital(name)} ${name.includes("years") ? "are" : "is"} ${secondsText} seconds. At ${num(R)} tries a second, that makes ${needText} tries.`,
          "With n atoms the neat moment comes once in 2 × 2 × 2 … tries, with n factors. So ask how often you have to double to pass that number.",
          `Ten doublings make 1,024. ${n - 1} doublings make ${num(2 ** (n - 1))}, which isn't enough yet.`,
          `One more makes ${num(2 ** n)}, and that's more than ${needText}. So it takes ${n} atoms.`,
        ],
        sense: `A few dozen atoms are enough for that. A real box of gas holds more than 10²⁰.`,
        proof: () => { let atoms = 0; for (let t = 1 / R; t < seconds; t *= 2) atoms++; return atoms; },
      };
    }
    if (kind === 1) {
      const n = r.int(4, 10), left = r.int(Math.max(1, Math.floor(n / 2) - 1), Math.floor(n / 2)), W = choose(n, left), share = W / 2 ** n;
      return {
        question: `${capital(many(n, "atom"))} of ${gas} fly around in a box. How likely is it, in percent, that exactly ${left} of them ${left === 1 ? "is" : "are"} in the left half and ${n - left} in the right half?`,
        right: { value: 100 * share, why: `Of the ${num(2 ** n)} arrangements, ${W} have exactly ${left} on the left. That's ${num(100 * share)} percent.` },
        wrong: [
          { value: 100 / 2 ** n, why: `That's the chance of one exact arrangement, where you say which atoms are on the left. But any ${left} of the ${n} will do, and there are ${W} ways to choose them.`, mistake: "neat-is-rarer", work: [`1 / ${2 ** n} is ${num(100 / 2 ** n)} percent`] },
          ...(left * 2 === n ? [{ value: 100, why: "Half and half is what you expect on average. At any one moment, a small number of atoms often misses it by one or two.", mistake: "averages-exactly", work: ["½ of the atoms is always on the left: 100 percent"] }] : []),
          { value: left > 1 ? (100 * down(n, left)) / 2 ** n : 100, why: `You chose the ${left} atoms one after the other, so you counted each group of them ${often(orders(left))}.`, mistake: "order-counted", work: [`${downText(n, left)} = ${down(n, left)}`, `${down(n, left)} / ${2 ** n} is ${num((100 * down(n, left)) / 2 ** n)} percent`] },
          { value: (100 * left) / n, why: `${left} of ${n} is the fraction of the atoms, not the chance that it comes out like this.`, mistake: "stopped-early", work: [`${left} / ${n} is ${num((100 * left) / n)} percent`] },
        ].filter((w) => w.value < 99 || w.mistake === "averages-exactly"),
        typed: { unit: "%", hint: `How many arrangements are there in all? And in how many ways can you choose the ${left} that ${left === 1 ? "is" : "are"} on the left?` },
        solution: [
          `Each atom can be left or right, so there are ${times("2", n)} = ${num(2 ** n)} arrangements, all equally likely.`,
          left === 1 ? `Now count those with 1 on the left. It can be any of the ${n} atoms, so there are ${n}.` : `Now count those with ${left} on the left. To choose them there are ${downText(n, left)} ways, divided by ${downText(left, left)} because the order of choosing doesn't matter. That makes ${W}.`,
          `So the chance is ${W} / ${num(2 ** n)} = ${num(share)}, or ${num(100 * share)} percent.`,
        ],
        sense: `All on the left would be only ${num(100 / 2 ** n)} percent. This mixed kind has ${W} times as many arrangements in it.`,
        proof: () => (100 * countAll(n, (p) => ones(p) === left)) / 2 ** n,
      };
    }
    const [name, f] = r.pick([["a tenth", 0.1], ["a fifth", 0.2], ["a quarter", 0.25], ["a third", 1 / 3], ["a twentieth", 0.05], ["a hundredth", 0.01]] as const), n = f === 0.01 ? r.pick([50, 100, 150, 200, 300]) : r.int(4, f < 0.12 ? 30 : 12), share = (1 - f) ** n, stay = round(1 - f, 4);
    if (share < 0.01) return null;
    const corner = f === 1 / 3 ? "two thirds" : num(1 - f);
    return {
      question: `${n} atoms of ${gas} fly around in a box. One corner takes up ${name} of the space. How likely is it, in percent, that this corner is completely empty right now?`,
      right: { value: 100 * share, why: `Each atom is somewhere else with a chance of ${corner}. For all ${n} at once, multiply ${corner} by itself ${n} times: ${num(100 * share)} percent.` },
      wrong: [
        { value: 100 * (1 - n * f), why: `You added up ${name} for each atom and subtracted the sum from 1. When several things all have to be true together, you multiply their chances.`, mistake: "ways-add", work: [`${n} × ${num(f)} = ${num(n * f)}`, `1 − ${num(n * f)} = ${num(1 - n * f)}`] },
        { value: 100 * (1 - f), why: "That's right for one atom. The corner is only empty if all the others are somewhere else too.", mistake: "one-part", work: [`1 − ${num(f)} = ${num(1 - f)}`] },
        { value: 100 * (1 - share), why: "That's the chance that the corner is not empty. The question asks for the other case.", mistake: "stopped-early", work: [`1 − ${num(share)} = ${num(1 - share)}`] },
        { value: 100 * f, why: "That's the chance that one atom is in the corner. You need all of them to be out of it.", mistake: "one-part", work: [`${num(f)} is ${num(100 * f)} percent`] },
      ].filter((w) => w.value > 0),
      typed: { unit: "%", hint: "What's the chance that a single atom is not in the corner? That has to be true for all of them." },
      solution: [`One atom is in the corner with a chance of ${f === 1 / 3 ? "a third" : num(f)}, so it's somewhere else with a chance of ${corner}.`, "Where the others are doesn't change that, so the chances multiply.", `${capital(corner)} multiplied by itself ${n} times is ${num(share)}, which is ${num(100 * share)} percent.`],
      sense: `Small gaps come and go all the time. In a real gas the same count gives practically zero. With 1,000 times as many atoms, there'd be 1,000 times as many factors of ${num(stay)}.`,
      // Another way: each atom more leaves the corner empty a little less often. Begin with an empty box.
      proof: () => { let empty = 100; for (let i = 0; i < n; i++) empty -= empty * f; return empty; },
    };
  },
};

/** Rows in which some places hold one thing and the rest another. The last word is what fills the chosen places. */
const rowOf = (r: { pick: <T>(l: readonly T[]) => T }, n: number, some: number): [question: string, what: string, one: string] => r.pick([
  [`${n} places stand in a row. You put ${some} red and ${n - some} blue balls in them. How many different patterns can you make?`, "red balls", "red ball"],
  [`In a row of ${n} street lamps, exactly ${some} are lit. How many different patterns of light and dark can that make?`, "lit lamps", "lit lamp"],
  [`A tiny crystal is a row of ${n} places for atoms, and ${some} of the places are empty. In how many different ways can the gaps be arranged?`, "gaps", "gap"],
  [`You toss a coin ${n} times and get exactly ${some} heads. In how many different orders could the heads and tails have come?`, "heads", "head"],
  [`${some} taxis that look exactly alike are parked in a row with ${n} spaces. How many different pictures of the row could you take?`, "taxis", "taxi"],
  [`A row of ${n} memory cells holds ${some} ones and ${n - some} zeros. How many different messages could that be?`, "ones", "one"],
] as const) as [string, string, string];

const countPatterns: Idea = {
  id: "count-patterns", name: "Counting patterns of equal things",
  spot: "A fixed number of equal things is spread over places: balls, gaps, heads, lit lamps. You're asked how many different patterns there are, or how rare one of them is.",
  teach: [
    "Two friends sit down in a row of four empty seats. The first has 4 seats to choose from, the second has 3 left, so that makes 12 ways. If you care who sits where, all 12 are different. But from far away you only see that somebody is sitting there. Ana on seat 1 and Ben on seat 3 looks just like Ben on seat 1 and Ana on seat 3. So there are only 6 pictures.",
    "That's the whole trick. First put the things in one after the other and multiply the free places. Then divide by the number of orders in which the equal things could have gone in: 2 × 1 for two of them, 3 × 2 × 1 for three, 4 × 3 × 2 × 1 for four.",
    "The other color takes no work at all. Once the red balls have their places, the blue ones fill the rest in just one way.",
    "Don't confuse this with a free choice. If each of 4 places can be red or blue as it likes, there are 2 × 2 × 2 × 2 = 16 patterns, but only 6 of those have exactly two reds.",
  ],
  see: {
    demo: { plot: "tosses" },
    guess: "Flip 8 coins in a row. There are 256 patterns of heads and tails, all equally likely. Count the ones with exactly 4 heads, just as you'd count red balls, and divide by 256. Do the same for 2 heads. Then set the number of tries to 8, leave the chance at 0.5, and read off how high the steps at 4 and at 2 are.",
    saw: "The step at 4 is 0.27 high, because 70 of the 256 patterns have 4 heads, and 70 / 256 = 0.273. The step at 2 is 0.11 high, because 28 / 256 = 0.109. At 0 there's a single pattern, 1 of 256, and you can hardly see it. So this whole hill comes from counting patterns.",
  },
  plan: [
    "Say what's fixed. How many places are there, and how many of each kind?",
    "Choose the places for one kind only, the one with fewer. The other kind fills the rest.",
    "Multiply the free places, one factor for each thing: 8 × 7 × 6 and so on.",
    "Divide by the number of orders of the equal things, like 3 × 2 × 1.",
    "Test your method on a case you can write down: 4 places with 2 reds give 6.",
  ],
  say: {
    ask: "Why do you divide by 3 × 2 × 1 when you put three red balls into a row, even though nobody asked about their order?",
    points: ["Filling the places one after the other counts the orders too", "Equal balls can be placed in any order and give the same pattern", "Three things have 6 orders", "So each pattern was counted 6 times"],
    model: "Because the order sneaked into the counting. When I put the balls in one after the other, I count \"first here, then there\" and \"first there, then here\" as two ways. But the balls look alike, so I end up with the same pattern. Three balls can go into the same three places in 6 orders, so each pattern got counted 6 times, and dividing by 6 fixes that.",
  },
  step: "Count one through",
  before: { lesson: "probability", what: "how to count the ways coins can land" },
  make: (r, level): Made | null => {
    /** What the count is, with its lines, for `some` equal things on n places. */
    const count = (n: number, some: number, what: string, one: string) => [
      `Choose places only for the ${what}. The rest gets filled in one way.`,
      `The first ${one} has ${n} places to choose from, the next one ${n - 1}${some > 2 ? ", and so on" : ""}: ${downText(n, some)} = ${num(down(n, some))}.`,
      `The ${what} look alike, and ${some} of them could have been placed in ${downText(some, some)} = ${orders(some)} different orders. So each pattern was counted ${often(orders(some))}.`,
      `${num(down(n, some))} / ${orders(some)} = ${num(choose(n, some))}.`,
    ];
    if (level === 1 || (level === 2 && r.chance(0.5))) {
      const some = level === 1 ? r.int(2, 3) : r.int(3, 5), n = level === 1 ? r.int(some + 2, 9) : r.int(some + 3, 12), W = choose(n, some), [question, what, one] = rowOf(r, n, some);
      return {
        question,
        right: { value: W, why: `${downText(n, some)} = ${num(down(n, some))}, and each pattern was counted ${often(orders(some))}. ${num(down(n, some))} / ${orders(some)} = ${num(W)}.` },
        wrong: [
          { value: down(n, some), why: `You filled the places one after the other. But the ${what} look alike, so each pattern was counted ${often(orders(some))}.`, mistake: "order-counted", work: [`${downText(n, some)} = ${num(down(n, some))}`] },
          { value: 2 ** n, why: `That counts every pattern, including those with more or fewer ${what}. Here there are exactly ${some}.`, mistake: "every-place-free", work: [`${times("2", n)} = ${num(2 ** n)}`] },
          ...(some > 2 ? [{ value: down(n, some) / some, why: `You divided by ${some}, but you can place ${some} things in ${downText(some, some)} = ${orders(some)} orders, not ${some}.`, mistake: "order-counted", work: [`${num(down(n, some))} / ${some} = ${num(down(n, some) / some)}`] }] : []),
          { value: n * some, why: `You multiplied the number of places by the number of ${what}. That doesn't count patterns.`, mistake: "ways-add", work: [`${n} × ${some} = ${n * some}`] },
        ],
        typed: { unit: question.includes("orders") ? "orders" : question.includes("messages") ? "messages" : question.includes("pictures") ? "pictures" : question.includes("ways") ? "ways" : "patterns", hint: `Choose the places for the ${what}, one after the other. Then ask how often you've counted the same pattern.` },
        solution: count(n, some, what, one),
        sense: some * 2 === n ? "Half and half is the kind with the most patterns. Any other split has fewer." : `If you choose the ${n - some} other places instead, you get the same number, as you should.`,
        proof: () => countAll(n, (p) => ones(p) === some),
      };
    }
    if (level === 2) {
      if (r.chance(0.5)) {
        const some = r.int(3, 4), n = r.int(some + 2, 10), W = choose(n, some), [thing, end] = r.pick([["red balls", "left"], ["red balls", "right"], ["gaps", "left"], ["heavy atoms", "right"]] as const), rest = { "red balls": "blue balls", gaps: "filled places", "heavy atoms": "light atoms" }[thing];
        return {
          question: `In a row of ${n} places there are ${some} ${thing} and ${n - some} ${rest}. They keep trading places at random. What percentage of the time are all the ${thing} together at the ${end} end?`,
          right: { value: 100 / W, why: `There are ${W} patterns, all equally likely, and only one of them is the neat one. 1 / ${W} is ${num(100 / W)} percent.` },
          wrong: [
            { value: 100 / down(n, some), why: `The ${thing} look alike, so you counted each pattern ${often(orders(some))}. That goes for the neat one too, so it's more than just 1 of these.`, mistake: "order-counted", work: [`${downText(n, some)} = ${num(down(n, some))}`, `1 / ${num(down(n, some))} is ${num(100 / down(n, some))} percent`] },
            { value: 100 / 2 ** n, why: `You let every place choose freely. But there are always exactly ${some} ${thing}, so most of these patterns can't come up.`, mistake: "every-place-free", work: [`${times("2", n)} = ${num(2 ** n)}`, `1 / ${num(2 ** n)} is ${num(100 / 2 ** n)} percent`] },
            { value: W, why: `That's the number of patterns. The neat one is one of them.`, mistake: "stopped-early", work: [`${num(down(n, some))} / ${orders(some)} = ${W}`] },
            { value: (100 * some) / n, why: `That's the fraction of the places that hold ${thing}. It says nothing about where they are.`, mistake: "one-part", work: [`${some} / ${n} is ${num((100 * some) / n)} percent`] },
          ],
          typed: { unit: "%", hint: "First count the patterns. Then ask how many of them are the neat one." },
          solution: [`Choose the places for the ${thing}: ${downText(n, some)} = ${num(down(n, some))}.`, `They look alike, so divide by ${downText(some, some)} = ${orders(some)}. That leaves ${W} patterns.`, "Trading places at random makes every pattern equally likely, and only one of them is neat.", `1 / ${W} = ${num(1 / W)}, which is ${num(100 / W)} percent.`],
          sense: `With one more of each kind it would be even rarer: 1 in ${num(choose(n + 2, some + 1))}.`,
          proof: () => { let neat = 0, all = 0; for (let p = 0; p < 2 ** n; p++) if (ones(p) === some) { all++; if (p === 2 ** some - 1) neat++; } return (100 * neat) / all; },
        };
      }
      const a = r.int(2, 5), b = r.int(3, 6), W = choose(a + b, a), who = r.pick(PEOPLE), goal = r.pick(["school", "market", "station", "library", "swimming pool"]);
      if (a >= b + 1) return null;
      return {
        question: `In a town where all streets run straight north or east, the ${goal} is ${a} blocks north and ${b} blocks east of ${who}'s home. How many different shortest routes are there?`,
        right: { value: W, why: `A route is a row of ${a + b} blocks, and ${a} of them go north. Choosing which ones gives ${num(down(a + b, a))} / ${orders(a)} = ${W}.` },
        wrong: [
          { value: down(a + b, a), why: `The ${a} blocks to the north are alike, so each route was counted ${often(orders(a))}.`, mistake: "order-counted", work: [`${downText(a + b, a)} = ${num(down(a + b, a))}`] },
          { value: 2 ** (a + b), why: `You let ${who} choose freely at every corner. But then most routes wouldn't end at the ${goal}. Exactly ${a} blocks have to go north.`, mistake: "every-place-free", work: [`${times("2", a + b)} = ${num(2 ** (a + b))}`] },
          { value: a * b, why: "You multiplied the two distances. That counts the blocks of houses in between, not the routes.", mistake: "ways-add", work: [`${a} × ${b} = ${a * b}`] },
        ],
        typed: { unit: "routes", hint: `Write a route as a row of letters N and E. How many letters does it have, and how many of them are N?` },
        solution: [`Write each route as a row of letters, such as ${"N".repeat(a)}${"E".repeat(b)}. It has ${a + b} letters, ${a} of them N and ${b} of them E.`, `That makes it the same count as for red and blue balls. Choose the places for the ${a} N's: ${downText(a + b, a)} = ${num(down(a + b, a))}.`, `The N's are alike, so divide by ${downText(a, a)} = ${orders(a)}.`, `${num(down(a + b, a))} / ${orders(a)} = ${W} routes.`],
        sense: "They're all equally long, because each one has to cover the same blocks north and the same blocks east.",
        // Another way: write at each corner in how many ways one can get there.
        proof: () => { const grid = Array(b + 1).fill(1); for (let y = 0; y < a; y++) for (let x = 1; x <= b; x++) grid[x] += grid[x - 1]; return grid[b]; },
      };
    }
    const kind = r.int(0, 2);
    if (kind === 0) {
      const h = r.int(3, 5), left = r.int(1, h - 1), one = choose(h, left), W = one * one, all = choose(2 * h, h), percent = r.chance(0.5);
      return {
        question: `${2 * h} places in a row hold ${h} red and ${h} blue balls. ${percent ? "They keep trading places at random. What percentage of the time" : "In how many of the patterns"} ${left === 1 ? "is" : "are"} exactly ${left} of the red ones in the left half of the row?`,
        right: { value: percent ? (100 * W) / all : W, why: `There are ${one} ways to place ${left} red in the left half, and ${one} ways for the other ${h - left} in the right half. ${one} × ${one} = ${W}${percent ? `, out of ${all} patterns` : ""}.` },
        wrong: [
          { value: percent ? (100 * one) / all : one, why: `You only counted the left half. The ${h - left} red ${h - left === 1 ? "ball" : "balls"} in the right half can also lie in ${one} ways.`, mistake: "one-part", work: [`${one} ways on the left`, ...(percent ? [`${one} / ${all} is ${num((100 * one) / all)} percent`] : [])] },
          { value: percent ? (200 * one) / all : 2 * one, why: "You added the ways of the two halves. Each way on the left goes with each way on the right, so they multiply.", mistake: "ways-add", work: [`${one} + ${one} = ${2 * one}`, ...(percent ? [`${2 * one} / ${all} is ${num((200 * one) / all)} percent`] : [])] },
          { value: percent ? (100 * left) / h : all, why: percent ? `That's the fraction of the red balls that are on the left, not how often it happens.` : "That's the number of all patterns, wherever the red ones are.", mistake: "stopped-early", work: percent ? [`${left} / ${h} is ${num((100 * left) / h)} percent`] : [`${num(down(2 * h, h))} / ${orders(h)} = ${all}`] },
        ],
        typed: { unit: percent ? "%" : "patterns", hint: "Count the left half and the right half separately. Then ask how the two counts go together." },
        solution: [
          `Left half: ${h} places, ${left} of them red. That's ${left === 1 ? h : `${downText(h, left)} / ${orders(left)} = ${one}`} ways.`,
          `Right half: ${h} places for the other ${h - left} red ${h - left === 1 ? "ball" : "balls"}. That's ${one} ways as well.`,
          `Each way on the left goes with each way on the right: ${one} × ${one} = ${W} patterns.`,
          ...(percent ? [`In all there are ${num(down(2 * h, h))} / ${orders(h)} = ${all} patterns. So the fraction is ${W} / ${all}, or ${num((100 * W) / all)} percent.`] : [`In all there are ${num(down(2 * h, h))} / ${orders(h)} = ${all} patterns, so this kind alone makes up ${num((100 * W) / all)} percent of them.`]),
        ],
        sense: "There's only one pattern with all the red ones on the left. Nearly even splits have many, and that's why you nearly always see those.",
        proof: () => { const found = countAll(2 * h, (p) => ones(p) === h && ones(p & (2 ** h - 1)) === left); return percent ? (100 * found) / countAll(2 * h, (p) => ones(p) === h) : found; },
      };
    }
    if (kind === 1) {
      const a = r.int(2, 3), b = r.int(2, 3), c = r.int(2, 4), n = a + b + c, first = choose(n, a), second = choose(n - a, b), W = first * second;
      const [A, B, C, row] = r.pick([["red", "blue", "green", "balls"], ["gold", "silver", "copper", "atoms"], ["black", "white", "gray", "stones"]] as const);
      return {
        question: `You fill a row of ${n} places with ${a} ${A}, ${b} ${B} and ${c} ${C} ${row}. ${capital(row)} of the same color look alike. How many different patterns are there?`,
        right: { value: W, why: `The ${A} ones can lie in ${first} ways. For each of these, the ${B} ones have ${second} ways in the ${n - a} places left. ${first} × ${second} = ${num(W)}.` },
        wrong: [
          { value: first + second, why: "You added the two counts. But each choice for the first color goes with each choice for the second.", mistake: "ways-add", work: [`${first} + ${second} = ${first + second}`] },
          { value: first, why: `That only places the ${A} ones. The ${B} and ${C} ones can still lie in different ways.`, mistake: "one-part", work: [`${num(down(n, a))} / ${orders(a)} = ${first}`] },
          { value: 3 ** n, why: "You let every place take any color. But the number of each color is fixed.", mistake: "every-place-free", work: [`${times("3", n)} = ${num(3 ** n)}`] },
          { value: orders(n), why: `You counted all orders as if every one of the ${row} looked different.`, mistake: "order-counted", work: [`${downText(n, n)} = ${num(orders(n))}`] },
        ],
        typed: { unit: "patterns", hint: `Place the ${A} ones first. Then place the ${B} ones in what's left. What remains for the ${C} ones?` },
        solution: [`${capital(A)} first: ${downText(n, a)} / ${orders(a)} = ${first} ways to choose their places.`, `${n - a} places are left. The ${B} ones: ${downText(n - a, b)} / ${orders(b)} = ${second} ways.`, `The ${C} ones fill the last ${c} places in one way.`, `Each choice for ${A} goes with each choice for ${B}: ${first} × ${second} = ${num(W)}.`],
        sense: `It doesn't matter which color you start with. Starting with ${C} gives ${choose(n, c)} × ${choose(n - c, a)} = ${num(choose(n, c) * choose(n - c, a))} again.`,
        proof: () => { const lay = (x: number, y: number, z: number): number => (x + y + z === 0 ? 1 : (x ? lay(x - 1, y, z) : 0) + (y ? lay(x, y - 1, z) : 0) + (z ? lay(x, y, z - 1) : 0)); return lay(a, b, c); },
      };
    }
    const a1 = r.int(1, 3), b1 = r.int(1, 3), a2 = r.int(1, 3), b2 = r.int(2, 4), first = choose(a1 + b1, a1), second = choose(a2 + b2, a2), W = first * second, all = choose(a1 + b1 + a2 + b2, a1 + a2), who = r.pick(PEOPLE), stop = r.pick(["bakery", "fountain", "bridge", "bookshop"]);
    return {
      question: `All streets run straight north or east. ${who} walks from home to the station and takes a shortest route. The ${stop} is ${many(a1, "block")} north and ${many(b1, "block")} east of home. The station is ${many(a2, "block")} north and ${many(b2, "block")} east of the ${stop}. How many of the shortest routes pass the ${stop}?`,
      right: { value: W, why: `There are ${first} ways to the ${stop} and ${second} ways to go on from there. Each of the first goes with each of the second: ${first} × ${second} = ${W}.` },
      wrong: [
        { value: first + second, why: "You added the routes of the two parts. Whichever way you take first, all the ways through the second part are still open.", mistake: "ways-add", work: [`${first} + ${second} = ${first + second}`] },
        { value: all, why: `That counts all shortest routes to the station. Many of them don't pass the ${stop}.`, mistake: "every-place-free", work: [`${a1 + b1 + a2 + b2} blocks, ${a1 + a2} of them north: ${all} ways`] },
        { value: second, why: `That's the second part alone. There are ${first} ways to reach the ${stop} as well.`, mistake: "one-part", work: [`${second} ways from the ${stop} on`] },
      ],
      typed: { unit: "routes", hint: `Cut the walk at the ${stop}. Count each part separately, as patterns of N and E.` },
      solution: [`To the ${stop}: ${a1 + b1} blocks, ${a1} of them north. Choosing which ones gives ${first} ways.`, `From there: ${a2 + b2} blocks, ${a2} of them north. That gives ${second} ways.`, `Each way through the first part goes with each way through the second: ${first} × ${second} = ${W}.`],
      sense: `There are ${all} shortest routes in all, so about ${num((100 * W) / all, 2)} percent of them pass the ${stop}.`,
      proof: () => {
        const [rows, cols] = [a1 + a2, b1 + b2], reach = (y0: number, x0: number, y1: number, x1: number): number => (y0 > y1 || x0 > x1 ? 0 : y0 === y1 && x0 === x1 ? 1 : reach(y0 + 1, x0, y1, x1) + reach(y0, x0 + 1, y1, x1));
        // All ways, less those that cross the line of the stop at another place.
        let other = 0;
        for (let y = 0; y <= rows; y++) { const x = a1 + b1 - y; if (y !== a1 && x >= 0 && x <= cols) other += reach(0, 0, y, x) * reach(y, x, rows, cols); }
        return reach(0, 0, rows, cols) - other;
      },
    };
  },
};

/** N k for one mole, in joules per kelvin. */
const R = 8.31;
const THINGS = [["a die", "dice", 6], ["a coin", "coins", 2], ["a dial with the numbers 0 to 9", "dials with the numbers 0 to 9", 10], ["a traffic light with 3 colors", "traffic lights with 3 colors", 3], ["a spinner with 4 sections", "spinners with 4 sections", 4], ["a spinner with 8 sections", "spinners with 8 sections", 8]] as const;

const entropyOfWays: Idea = {
  id: "entropy-of-ways", name: "Entropy counts the ways",
  spot: "Two things are put together, a gas gets more room, or heat goes somewhere, and you're asked about the number of ways W or the entropy S = k ln W.",
  teach: [
    "Take a combination lock with one wheel. It has 10 settings. A second wheel makes it 100 and a third 1,000, so the settings multiply. But the lock itself only gets one wheel longer each time, and that adds. So every lock has two numbers: the count of settings, which multiplies, and the number of wheels, which adds. A logarithm turns the first into the second.",
    "Entropy is like nature's number of wheels. W counts the arrangements behind what you see, and S = k ln W says the same thing in a form that adds up, just as heat divided by temperature does. The k is only there to give it the unit.",
    "Now take a gas. Give one molecule twice the room, and it has twice as many places to be. Each of the N molecules gets this factor of 2, so W is multiplied by 2 × 2 × 2 …, N times. The logarithm turns that into ln 2 added up N times, so S grows by N k ln 2. With three times the room you get N k ln 3.",
    "And heat? Warmer molecules have more speeds to choose from, so heat brings more ways too. Heat Q at temperature T adds Q / T to the entropy. Divide that by k, and you have ln of the factor by which the number of ways grows.",
  ],
  see: {
    demo: { plot: "blockentropy" },
    guess: "Heat flows from a hot block at 360 K to a cold one at 280 K. The hot block loses ways and the cold one gains some. As more and more heat goes over, does the total entropy keep growing? Where will it stop?",
    saw: "It grows to 60.6 J/K, when 154 kJ have gone over and both blocks are at 320 K. After that it would fall again, so the heat stops there. Up to the top, each joule brings the cold block more ways than it takes from the hot one. And 60.6 J/K may look small, but divided by k it's 4.4 × 10²⁴, and that's only the logarithm of the factor.",
  },
  plan: [
    "Decide which number you need: the ways W, or the entropy S.",
    "For things put together, multiply the ways or add the entropies. Never mix the two.",
    "For more room, each molecule gets the same factor. So ln W grows by N times ln of that factor.",
    "For heat, S grows by Q / T, and the number of ways grows by the factor e^(Q/(k T)).",
    "Check the unit: W and ln W are plain numbers, S is in joules per kelvin.",
  ],
  say: {
    ask: "Why is there a logarithm in Boltzmann's formula? Why isn't the entropy just the number of ways?",
    points: ["The ways of two things multiply", "Entropy has to add up, like energy and heat", "The logarithm turns multiplying into adding", "The k gives it the unit of entropy"],
    model: "Because two cups of tea have to have twice the entropy of one, and the number of ways doesn't do that. Each way of the first cup goes with each way of the second, so the ways multiply. The logarithm turns multiplying into adding, and then two equal cups have exactly twice as much. The k in front only turns the plain number into joules per kelvin.",
  },
  step: "Boltzmann's formula",
  before: { lesson: "laws-of-thermodynamics", what: "entropy as heat divided by temperature, and the gas that rushes into an empty box" },
  make: (r, level): Made | null => {
    if (level === 1) {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const what = r.pick(["box of gas", "small crystal", "memory chip", "toy puzzle", "chain of beads"]), A = r.pick([20, 50, 200, 300, 400, 500, 1000, 2000]), B = r.pick([5, 8, 12, 15, 25, 30, 40, 60]);
        return {
          question: `One ${what} can be arranged in ${num(A)} ways, another ${what} in ${B} ways. You put them side by side and treat them as a pair. In how many ways can the pair be arranged?`,
          right: { value: A * B, why: `Each of the ${num(A)} ways goes with each of the ${B}: ${num(A)} × ${B} = ${num(A * B)}. It's the logarithms that add.` },
          wrong: [
            { value: A + B, why: `You added. But take one way of the second one. It goes with all ${num(A)} ways of the first. Then take the next, and so on, ${B} times.`, mistake: "ways-add", work: [`${num(A)} + ${B} = ${num(A + B)}`] },
            { value: A, why: `That's only the first one. For each of its ways, the second one can still be arranged in ${B} ways.`, mistake: "one-part", work: [`Only the first one: ${num(A)}`] },
            { value: Math.log(A) + Math.log(B), why: "That's ln W for the pair, the entropy in units of k. The question asks for the ways themselves.", mistake: "log-evenly", work: [`ln ${num(A)} + ln ${B} = ${num(Math.log(A), 4)} + ${num(Math.log(B), 4)} = ${num(Math.log(A * B))}`] },
          ],
          typed: { unit: "ways", hint: `Hold the second one in one of its ways. How many ways does the first one still have?` },
          solution: [`Pick one way for the second one. The first one can still be in any of its ${num(A)} ways.`, `The second one has ${B} ways, and for each of them you get those ${num(A)} again.`, `So there are ${num(A)} × ${B} = ${num(A * B)} ways.`],
          sense: `The entropies add: ln ${num(A)} + ln ${B} is ${num(Math.log(A * B))}, which is ln ${num(A * B)}.`,
          proof: () => { let pairs = 0; for (let i = 0; i < B; i++) for (let j = 0; j < A; j++) pairs++; return pairs; },
        };
      }
      if (kind === 1) {
        const a = r.int(6, 40), b = r.not(6, 40, [a]), what = r.pick(["two tiny boxes with a few atoms each", "two crystals of a few dozen atoms", "two short chains of molecules", "two specks of a few molecules"]);
        return {
          question: `The entropies of ${what} are ${a} k and ${b} k, where k is Boltzmann's constant. What's the entropy of both together, in units of k?`,
          right: { value: a + b, why: `Entropies add: ${a} + ${b} = ${a + b}. It's the ways behind them that multiply.` },
          wrong: [
            { value: a * b, why: "You multiplied the entropies. The ways multiply, and the logarithm has already turned that into adding.", mistake: "log-evenly", work: [`${a} × ${b} = ${a * b}`] },
            { value: Math.max(a, b), why: "That's one of the two. The other one brings its ways as well.", mistake: "one-part", work: [`Only the larger one: ${Math.max(a, b)}`] },
            { value: Math.log(a + b), why: "You took the logarithm once more. It's already in the entropy: S = k ln W.", mistake: "log-evenly", work: [`ln ${a + b} = ${num(Math.log(a + b))}`] },
          ],
          typed: { unit: "k", hint: "Two equal cups of tea have twice the entropy of one. What does that tell you?" },
          solution: [`Since S = k ln W, the first has e^${a} ways and the second e^${b}.`, `Together the ways multiply: e^${a} × e^${b} = e^${a + b}.`, `The logarithm of that is ${a + b}, so the entropy is ${a} k + ${b} k = ${a + b} k.`],
          sense: "It has to be like that. Heat adds up, and at one temperature, entropy is heat divided by that temperature.",
          proof: () => Math.log(Math.exp(a / 10) * Math.exp(b / 10)) * 10,
        };
      }
      const [, many2, w] = r.pick(THINGS), n = r.int(2, 9), S = n * Math.log(w);
      if (!fits(n * shown(Math.log(w), 4), S)) return null;
      return {
        question: `${n} ${many2} lie side by side. What's ln W for all of them together, the entropy in units of k?`,
        right: { value: S, why: `Each has ${w} ways, so together there are ${times(String(w), n)}. The logarithm of that is ${n} × ln ${w} = ${n} × ${num(Math.log(w), 4)} = ${num(S)}.` },
        wrong: [
          { value: Math.log(n * w), why: `You added the ways to get ${n * w} before you took the logarithm. The ways multiply, so the logarithms add.`, mistake: "ways-add", work: [`${n} × ${w} = ${n * w}`, `ln ${n * w} = ${num(Math.log(n * w))}`] },
          { value: w ** n, why: "That's W itself, the number of ways. The entropy goes with its logarithm.", mistake: "stopped-early", work: [`${times(String(w), n)} = ${num(w ** n)}`] },
          { value: Math.log(w), why: `That's the entropy of a single one. There are ${n}.`, mistake: "one-part", work: [`ln ${w} = ${num(Math.log(w), 4)}`] },
          { value: n * Math.log10(w), why: "That's the logarithm that counts powers of ten. S = k ln W uses the natural one, with the base 2.718.", mistake: "log-evenly", work: [`${n} × ${num(Math.log10(w), 4)} = ${num(n * Math.log10(w))}`] },
        ],
        typed: { unit: "", hint: `Each one has ${w} ways, and ln ${w} is ${num(Math.log(w), 4)}. Do logarithms of independent things add or multiply?` },
        solution: [`One of them has ${w} ways, and ln ${w} = ${num(Math.log(w), 4)}.`, `For ${n} of them the ways multiply: W = ${times(String(w), n)} = ${num(w ** n)}.`, `The logarithm turns this into a sum of ${n} equal parts: ${n} × ${num(Math.log(w), 4)} = ${num(S)}.`],
        sense: `One more of them would add another ${num(Math.log(w), 4)}, even though it multiplies the number of ways by ${w}.`,
        // Another way: ln W is the area under 1/x from 1 to W.
        proof: () => n * area((x) => 1 / x, 1, w),
      };
    }
    if (level === 2) {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const n = r.pick([0.5, 1, 2, 3, 4, 5]), f = r.pick([2, 3, 4, 5, 8, 10]), S = n * R * Math.log(f), gas = r.pick(GASES), T = r.pick([290, 300, 310]);
        const story = r.pick([`rushes from a flask into an empty tank, which gives it ${f} times the room`, `pushes a piston slowly until it has ${f} times its volume`, `leaks from a small balloon into an empty chamber, which gives it ${f} times the room`]);
        return {
          question: `${capital(gas)} at ${T} K, ${many(n, "mole")} of it, ${story}, and ends up at ${T} K again. By how much does its entropy grow? (For one mole, N k is 8.31 J/K.)`,
          right: { value: S, why: `Each molecule has ${f} times as many places. So S grows by N k ln ${f} = ${num(n * R)} × ${num(Math.log(f), 4)} = ${num(S)} J/K.` },
          wrong: [
            { value: n * R * f, why: `You multiplied by ${f} itself. Each molecule does multiply the ways by ${f}, but in the entropy that adds ln ${f} for each one.`, mistake: "log-evenly", work: [`${num(n * R)} × ${f} = ${num(n * R * f)}`] },
            { value: T * S, why: `That's the heat that a slow piston would let in, in joules. To get the entropy, divide it by ${T} K.`, mistake: "stopped-early", work: [`${num(n * R)} × ${T} × ${num(Math.log(f), 5)} = ${num(T * S)}`] },
            { value: n * R * Math.log10(f), why: "You took the logarithm that counts powers of ten. S = k ln W uses the natural one.", mistake: "log-evenly", work: [`${num(n * R)} × ${num(Math.log10(f), 4)} = ${num(n * R * Math.log10(f))}`] },
            ...(n !== 1 ? [{ value: R * Math.log(f), why: `That's right for one mole. Here ${n === 0.5 ? "you only have half of one" : `there are ${n}`}.`, mistake: "one-part", work: [`8.31 × ${num(Math.log(f), 4)} = ${num(R * Math.log(f))}`] }] : []),
          ],
          typed: { unit: "J/K", hint: `By what factor does the number of places for one molecule grow? What does the logarithm make of that for N molecules?` },
          solution: [`A molecule with ${f} times the room has ${f} times as many places to be. The temperature is the same, so its speeds bring nothing new.`, `For N molecules, W is multiplied by ${f} × ${f} × ${f} …, N times.`, `So ln W grows by N ln ${f}, and S by N k ln ${f}.`, `N k is ${n === 1 ? "" : `${num(n)} × 8.31 = `}${num(n * R)} J/K, and ln ${f} = ${num(Math.log(f), 4)}. That gives ${num(S)} J/K.`],
          sense: "It doesn't matter whether the gas rushes or goes slowly. The entropy depends only on where it started and where it ended up.",
          // Another way: let it push a piston slowly, and add up heat divided by temperature.
          proof: () => area((V) => (n * R * T) / V, 1, f, 20000) / T,
        };
      }
      if (kind === 1) {
        const s = r.int(3, 14), [story, its] = r.pick([["A tiny crystal takes in a lump of energy", "its"], ["A few atoms get more room", "their"], ["A long molecule comes loose from a wall and can bend freely", "its"], ["A small drop of water takes in a little heat", "its"]] as const);
        return {
          question: `${story}, and ${its} entropy grows by ${s} k. By what factor does the number of ${its} ways grow?`,
          right: { value: Math.exp(s), why: `S = k ln W, so ln W grows by ${s}. That multiplies W by e^${s}, which is ${num(Math.exp(s))}.` },
          wrong: [
            { value: s, why: `That's how much ln W grows. The ways themselves get multiplied by 2.718 for each 1 you add to the logarithm.`, mistake: "log-evenly", work: [`${s} k more, so ${s} times the ways`] },
            { value: Math.E * s, why: `You added 2.718 for each step. Each step multiplies by 2.718.`, mistake: "ways-add", work: [`${s} × 2.718 = ${num(Math.E * s)}`] },
            { value: 10 ** s, why: "You counted powers of ten. The logarithm in S = k ln W is the natural one, with the base 2.718.", mistake: "log-evenly", work: [`10 multiplied by itself ${s} times`] },
          ],
          typed: { unit: "times", hint: `By how much does ln W grow? And what do you get when you raise e to that power?` },
          solution: ["S = k ln W. If S grows by some number of k, then ln W grows by exactly that number.", `So ln W grows by ${s}. Adding ${s} to the logarithm multiplies the number by e^${s}.`, `2.718 multiplied by itself ${s} times is ${num(Math.exp(s))}.`],
          sense: `${s} k is hardly anything. A gram of water has an entropy of about 3 × 10²³ k.`,
          proof: () => grown(s),
        };
      }
      const n = r.pick([0.5, 1, 1.5, 2, 3, 4]), S = 2 * n * R * Math.LN2, [a, b] = r.some(GASES, 2);
      return {
        question: `A box has ${many(n, "mole")} of ${a} in its left half and ${many(n, "mole")} of ${b} in its right half, at the same temperature. You take out the wall, and they mix. By how much does the total entropy grow? (For one mole, N k is 8.31 J/K, and ln 2 is 0.693.)`,
        right: { value: S, why: `Each gas gets twice the room, so each one gains ${num(n * R)} × 0.693 = ${num(n * R * Math.LN2, 4)} J/K. Together that's ${num(S)} J/K.` },
        wrong: [
          { value: S / 2, why: `That's what one gas gains. The other one gets twice the room as well.`, mistake: "one-part", work: [`${num(n * R)} × 0.693 = ${num(n * R * Math.LN2, 4)}`] },
          { value: 2 * n * R * 2, why: "You multiplied by 2 for twice the room. In the entropy, the factor 2 becomes ln 2.", mistake: "log-evenly", work: [`${num(2 * n * R)} × 2 = ${num(4 * n * R)}`] },
          { value: 2 * n * R, why: "That's N k for all the molecules together. It still needs the logarithm of the factor by which the number of places grows.", mistake: "stopped-early", work: [`2 × ${num(n * R)} = ${num(2 * n * R)}`] },
        ],
        typed: { unit: "J/K", hint: `Look at the ${a} alone. By what factor does its room grow? Then do the same for the ${b}.` },
        solution: [`Take the ${a} alone. It had half of the box, and now it has all of it, which is twice the room.`, `So it gains N k ln 2 = ${num(n * R)} × 0.693 = ${num(n * R * Math.LN2, 4)} J/K.`, `The ${b} also had half and now has all of it, so it gains the same.`, `Together: 2 × ${num(n * R * Math.LN2, 4)} = ${num(S)} J/K.`],
        sense: "No heat went in and nothing got warmer, but the entropy still grew. The mixing alone does it.",
        proof: () => area((V) => (n * R) / V, 1, 2, 20000) + area((V) => (n * R) / V, 1, 2, 20000),
      };
    }
    const kind = r.int(0, 3);
    if (kind === 0) {
      const GB = r.pick([1, 4, 8, 16, 64, 128, 500]), T = r.pick([280, 300, 320, 350]), bits = 8e9 * GB, Q = bits * k * T * Math.LN2, thing = r.pick(["A phone", "A camera card", "A laptop", "A computer"]);
      if (!fits(k * T * shown(Math.log(2 * bits), 4), k * T * Math.log(2 * bits))) return null;
      return {
        question: `${thing} at ${T} K erases ${many(GB, "gigabyte")} of memory. One gigabyte is 8 × 10⁹ places, and each one goes from "0 or 1" to blank. What's the least heat the laws of nature allow it to give off? (k = 1.38 × 10⁻²³ J/K)`,
        right: { text: `${num(Q)} J`, value: Q, why: `Each place gives off at least k T ln 2 = ${num(k * T * Math.LN2)} J, and there are ${num(bits)} of them.` },
        wrong: [
          { text: "None at all, if the chip is built well enough", value: "none", why: "Building it better doesn't help. The memory loses entropy when it's erased, and something else has to gain at least as much.", mistake: "better-parts" },
          ...r.shuffle([
          { text: `${num(2 * bits * k * T)} J`, value: 2 * bits * k * T, why: "You used the 2 ways themselves. In the entropy, the factor 2 becomes ln 2, which is 0.693.", mistake: "log-evenly", work: [`2 × 1.38 × 10⁻²³ × ${T} = ${num(2 * k * T)}`, `${num(bits)} × ${num(2 * k * T)} = ${num(2 * bits * k * T)}`] },
          { text: `${num(k * T * Math.LN2)} J`, value: k * T * Math.LN2, why: `That's the bill for one place. There are ${num(bits)}.`, mistake: "one-part", work: [`1.38 × 10⁻²³ × ${T} × 0.693 = ${num(k * T * Math.LN2)}`] },
          { text: `${num(k * T * Math.log(2 * bits))} J`, value: k * T * Math.log(2 * bits), why: "You added the ways of all the places before you took the logarithm. The places are independent, so their ways multiply and their logarithms add.", mistake: "ways-add", work: [`ln (2 × ${num(bits)}) = ${num(Math.log(2 * bits), 4)}`, `1.38 × 10⁻²³ × ${T} × ${num(Math.log(2 * bits), 4)} = ${num(k * T * Math.log(2 * bits))}`] },
          { text: `${num(Q / T)} J`, value: Q / T, why: `That's the entropy, in joules per kelvin. Heat is entropy times temperature, so multiply by ${T} K.`, mistake: "stopped-early", work: [`${num(bits)} × 1.38 × 10⁻²³ × 0.693 = ${num(Q / T)}`] },
        ])],
        solution: [
          "One place goes from 2 ways to 1, so its entropy falls by k ln 2.",
          `For all ${num(bits)} places together, ln W falls by ${num(bits)} × 0.693, because the logarithms add.`,
          "The total entropy never goes down. So at least this much entropy has to go out as heat, and heat is T times entropy.",
          `One place: 1.38 × 10⁻²³ × ${T} × 0.693 = ${num(k * T * Math.LN2)} J. All of them: ${num(Q)} J.`,
        ],
        sense: "A real chip gives off vastly more than this. The limit has nothing to do with how the chip is built. It would hold for any memory at all.",
        // Another way: a gas of one molecule is pressed into half its room. The work it takes goes out as heat.
        proof: () => bits * area((V) => (k * T) / V, 0.5, 1, 20000),
      };
    }
    if (kind === 1) {
      const q = r.pick([1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8]), [what, warm] = r.pick([["A wall", [280, 290, 300, 310]], ["A leaf", [285, 295, 305]], ["A stone", [250, 280, 300, 350, 400]], ["A cup of water", [280, 300, 320, 350]], ["The palm of your hand", [300, 305]]] as const), T = r.pick(warm), E = q * 1e-20, x = E / (k * T), W = Math.exp(x), power = num(x, 4);
      if (x > 20 || x < 2 || !fits(Math.exp(shown(x, 4)), W, 2) || !fits(10 ** shown(x, 4), 10 ** x, 2) || !fits(shown(E / T, 4) / k, x, 4) || !fits(2.718 * shown(x, 4), Math.E * x)) return null;
      return {
        question: `${what} at ${T} K absorbs one lump of heat radiation with an energy of ${num(q)} × 10⁻²⁰ J. By what factor does the number of ways of its atoms grow? (k = 1.38 × 10⁻²³ J/K)`,
        right: { text: `By about ${num(W, 2)}`, value: W, why: `The entropy grows by E / T, and ln W by E / (k T) = ${power}. So the ways get multiplied by e^${power}.` },
        wrong: [
          { text: "Hardly at all, because one lump is nothing next to so many atoms", value: "hardly", why: "Compared with the whole energy it's nothing. But each of the old ways now becomes many new ones, and that factor depends only on E and T.", mistake: "one-part" },
          ...r.shuffle([
          { text: `By about ${num(10 ** x, 2)}`, value: 10 ** x, why: "You counted powers of ten. The logarithm in S = k ln W is the natural one, with the base 2.718.", mistake: "log-evenly", work: [`10 to the power ${power} is ${num(10 ** x, 2)}`] },
          { text: `By about ${num(x, 2)}`, value: x, why: "That's how much ln W grows. The ways get multiplied by e to that power.", mistake: "log-evenly", work: [`${num(E)} / (${num(k)} × ${T}) = ${power}`] },
          { text: `By about ${num(Math.E * x, 2)}`, value: Math.E * x, why: "You multiplied 2.718 by the exponent. You have to multiply 2.718 by itself that many times.", mistake: "ways-add", work: [`2.718 × ${power} = ${num(Math.E * x)}`] },
        ])],
        solution: [
          "There are two ways to get at entropy: heat divided by temperature, and k times the logarithm of the ways. Put them together.",
          `The entropy grows by E / T = ${num(E)} / ${T} = ${num(E / T, 4)} J/K.`,
          `Divide by k: ln W grows by ${num(E / T, 4)} / (1.38 × 10⁻²³) = ${power}.`,
          `So W is multiplied by e^${power}, which is about ${num(W, 2)}.`,
        ],
        sense: `Look at it the other way, and you have Boltzmann's law. The chance that the ${what.replace(/^(?:A|The) /, "").replace("your", "a")} gives a lump like this to a single atom is about 1 in ${num(W, 2)}.`,
        proof: () => grown(x),
      };
    }
    if (kind === 2) {
      const press = r.chance(0.5), [f, root] = r.pick([[8, 2], [27, 3], [3.375, 1.5], [15.625, 2.5], ...(press ? [] : [[64, 4]])]), T1 = press ? r.pick([200, 250, 280, 300, 320]) : r.pick([600, 800, 900, 1200, 1600, 2000]), change = root * root, T2 = press ? T1 * change : T1 / change, gas = r.pick(GASES.filter((_, i) => T2 > [10, 35, 100, 140, 190][i]));
      return {
        question: `${capital(gas)} at ${T1} K is ${press ? `compressed to 1/${num(f)} of its volume` : `allowed to expand to ${num(f)} times its volume, slowly pushing a piston`}. No heat goes in or out, so the number of ways of its atoms stays the same. How hot is it now? (For a gas of single atoms, the ways of each atom go as V × T^(3/2).)`,
        right: { value: T2, why: `The number of places changes by the factor ${press ? `1/${num(f)}` : num(f)}, so T^(3/2) has to change by ${press ? num(f) : `1/${num(f)}`}. That's a factor of ${press ? num(change) : `1/${num(change)}`} in T.` },
        wrong: [
          { value: press ? T1 * f : T1 / f, why: `${num(f)} is the factor for the ways of moving, and that's T^(3/2). The temperature itself changes by less: ${num(change)}^(3/2) is ${num(f)}.`, mistake: "stopped-early", work: [`${T1} ${press ? "×" : "/"} ${num(f)} = ${num(press ? T1 * f : T1 / f)} K`] },
          { value: T1, why: "You only counted the places. If the places change and the speeds don't, the number of ways can't stay the same.", mistake: "one-part", work: [`No heat, so ${T1} K as before`] },
          { value: press ? T1 * f * f : T1 / (f * f), why: "You counted the speeds in one direction only. There are three, and together they have to make up for the places.", mistake: "one-part", work: [`${num(f)}² = ${num(f * f, 5)}`, `${T1} ${press ? "×" : "/"} ${num(f * f, 5)} = ${num(round(press ? T1 * f * f : T1 / (f * f)))} K`] },
        ],
        typed: { unit: "K", hint: `By what factor does the number of places change? The ways of moving have to make up for that. Which number, raised to the power 3/2, gives ${num(f)}?` },
        solution: [
          `The volume changes by the factor ${press ? `1/${num(f)}` : num(f)}, and so does the number of places for each atom.`,
          `W stays the same, so the ways of moving have to change the other way, by ${press ? num(f) : `1/${num(f)}`}.`,
          `They go as T^(3/2), one √T for each of the three directions. ${num(change)}^(3/2) is √${num(change)} three times: ${num(root)} × ${num(root)} × ${num(root)} = ${num(f)}.`,
          `So T changes by the factor ${press ? num(change) : `1/${num(change)}`}: ${T1} ${press ? "×" : "/"} ${num(change)} = ${num(T2)} K.`,
        ],
        sense: press ? "That's why a bicycle pump gets warm. Here the squeeze is much harder, and no heat escapes." : "That's why air cools when it rises and expands.",
        // Another way: follow it in small steps. For single atoms 3/2 of N k times the change of T is the work done on the gas.
        proof: () => { let T = T1; const steps = 20000, swell = (press ? 1 / f : f) ** (1 / steps); for (let i = 0; i < steps; i++) T -= (T * (swell - 1)) / 1.5; return T; },
      };
    }
    const n1 = r.pick([1, 2, 3, 4]), n2 = r.pick([1, 2, 3, 4, 6]), all = n1 + n2, [f1, f2] = [all / n1, all / n2], [s1, s2] = [n1 * R * Math.log(f1), n2 * R * Math.log(f2)], S = s1 + s2, [a, b] = r.some(GASES, 2);
    if (n1 === n2) return null;
    // 7/6 stays a fraction, because the logarithm of 1.17 is not the logarithm of 7/6.
    const tidy = (part: number) => ((100 * all) % part === 0 ? num(all / part) : `${all}/${part}`), logOf = (part: number) => ((100 * all) % part === 0 ? tidy(part) : `(${tidy(part)})`);
    return {
      question: `A wall divides a box so that ${many(n1, "mole")} of ${a} and ${many(n2, "mole")} of ${b} have the same pressure and temperature. So the ${a} has ${n1}/${all} of the room and the ${b} has ${n2}/${all}. You take out the wall. By how much does the total entropy grow? (For one mole, N k is 8.31 J/K.)`,
      right: { value: S, why: `The ${a} gets ${tidy(n1)} times its room and the ${b} ${tidy(n2)} times. They gain ${num(s1)} and ${num(s2)} J/K, which is ${num(S)} together.` },
      wrong: [
        { value: s1, why: `That's what the ${a} gains. The ${b} gets more room too.`, mistake: "one-part", work: [`${num(n1 * R)} × ln ${logOf(n1)} = ${num(s1)}`] },
        { value: all * R * Math.LN2, why: "You let each gas double its room and left out where the wall is. It's only in the middle when the two amounts are equal.", mistake: "one-part", work: [`${num(all * R)} × 0.693 = ${num(all * R * Math.LN2)}`] },
        { value: n1 * R * f1 + n2 * R * f2, why: "You multiplied by the factors themselves. In the entropy, each factor becomes its logarithm.", mistake: "log-evenly", work: [`${num(n1 * R)} × ${tidy(n1)} + ${num(n2 * R)} × ${tidy(n2)} = ${num(2 * all * R)}`] },
      ],
      typed: { unit: "J/K", hint: "Take the gases one at a time. By what factor does the room of each one grow?" },
      solution: [
        "The two gases don't affect each other. What counts for each one is how much more room it gets.",
        `The ${a} goes from ${n1}/${all} of the box to all of it, a factor ${tidy(n1)}. It gains ${num(n1)} × 8.31 × ln ${logOf(n1)} = ${num(s1)} J/K.`,
        `The ${b} goes from ${n2}/${all} to all of it, a factor ${tidy(n2)}. It gains ${num(n2)} × 8.31 × ln ${logOf(n2)} = ${num(s2)} J/K.`,
        `Together that's ${num(S)} J/K.`,
      ],
      sense: `The smaller amount gets the larger factor, because it had the smaller part of the box.`,
      proof: () => (area((V) => (n1 * R) / V, n1, all, 20000) + area((V) => (n2 * R) / V, n2, all, 20000)),
    };
  },
};

/** Machines that seem to run on nothing. Where the second temperature hides, and what would stop them. */
const TOYS = [
  ["A toy bird with a wet beak dips into a glass of water again and again, all day, without a battery", "Its wet head is cooled by evaporating water, so its head and tail are at different temperatures", "its head and tail", "Put a glass cover over it. The air inside gets humid, nothing evaporates anymore, and the bird stops."],
  ["A little mill with black and white vanes turns in a glass bulb when the Sun shines on it", "The black sides get warmer than the white ones, and the light comes from a very hot Sun", "its black and white sides", "In a dark room everything in the bulb settles at one temperature, and the mill stands still."],
  ["A clock on a shelf runs for years, and nobody ever winds it. It has a small sealed can of gas inside", "The room is warmer by day than by night, so the can swells and shrinks and winds the clock", "day and night", "In a cellar at a perfectly steady temperature, the clock would run down."],
  ["A small engine sitting on a cup of hot tea turns a wheel for half an hour", "The tea below is hotter than the air above", "the tea and the air", "When the tea has cooled to the temperature of the air, the wheel stops."],
] as const;

const oneTemperature: Idea = {
  id: "one-temperature", name: "Nothing runs on a single temperature", concept: true,
  spot: "A clever little machine, valve or being is supposed to turn jiggling into work, or everything in the question has the same temperature.",
  teach: [
    "Imagine a crowded market with a turnstile that only lets people through one way. You'd expect it to get fuller and fuller behind it. But now make the turnstile as light as a feather and just as restless as the crowd. It rattles all the time, and whenever its bar is up, somebody slips back. Now it doesn't hold anybody back anymore.",
    "That's what happens to every valve small enough for a single molecule to move. If a molecule can lift it, its own jiggling can lift it too. At one temperature both have the same energy to spend, so both happen equally often. What the valve wins on the way there, it loses on the way back.",
    "This holds for everything that has settled at one temperature. Every small process happens just as often as the same process run backward. Things move all the time, and nothing gets anywhere.",
    "To get something out, you need a difference. Cool the catch, and it holds. Or give the machine fuel, which breaks apart far more easily than it gets put back together. Every one-way motion lives on something like that, a difference in temperature or a supply of fuel.",
  ],
  see: {
    demo: { widget: "ratchet" },
    guess: "First set the catch to 200 K and leave the vanes at 300 K. Which way will the wheel go in 1,000 tries? Then set the catch to 400 K. Will the wheel stand still, or do something odd?",
    saw: "With the cold catch, the vanes lift it in 14.5 percent of the tries and it hops up by itself in only 5.5 percent, so the wheel gains about 90 steps in 1,000 tries. The hot catch hops in 23.5 percent of the tries, and the wheel runs backward, about 90 steps in 1,000 tries. Only at equal temperatures does it go nowhere.",
  },
  plan: [
    "Go through all the parts and note their temperatures. Are they really all the same?",
    "Name the step forward and say who pays for it. Then name the same step backward.",
    "At one temperature the two happen equally often, however well the machine is built.",
    "If it runs anyway, look for the hidden difference: something cold, something hot, or fuel.",
  ],
  say: {
    ask: "Why can't a tiny one-way valve collect the fast molecules of the air and make one side hot for free?",
    points: ["The valve has to be light enough for a molecule to open it", "Then its own jiggling opens it too", "At one temperature it lets as many back as it let through", "Only a colder valve could hold, and something has to keep it cold"],
    model: "For one molecule to open it, the valve has to be very light and soft. But it's at the same temperature as the air, so its own jiggling opens it as well, and then molecules slip back through it exactly as often as they came. I could cool the valve, and it would work. But then I have a cold place, and it's an ordinary engine.",
  },
  step: "A rule for everything at one temperature",
  before: { lesson: "laws-of-thermodynamics", what: "why no engine can run on one temperature alone" },
  make: fromCases({
    1: [
      (r): Case => {
        const tries = r.pick([5000, 15000, 40000, 100000]), f = Math.round(tries / r.pick([50, 100, 150])), [lift, load] = r.pick([["molecules at its vanes", "nothing hangs on it"], ["jiggling of its axle", "it carries no load"]] as const);
        return {
          question: `A tiny ratchet has one temperature everywhere, and ${load}. In ${num(tries)} tries, the ${lift} moved it forward about ${num(f)} times. How often did it slip back?`,
          right: [`About ${num(f)} times`, "Both steps take the same energy at the same temperature, because the catch has to be lifted over the tooth. So they happen equally often."],
          wrong: [
            ["Never", "The catch only blocks the way back while it's down. But it jiggles too, and now and then it hops up by itself.", "better-parts"],
            [`About ${num(tries - f)} times`, "In most tries nothing happens at all, and the wheel just trembles. A step back takes a rare hop of the catch.", "one-part"],
          ],
          solution: ["A step forward: the vanes have to get enough energy to lift the catch over a tooth.", "A step back: the catch has to get the same energy by itself. Then the slope of the tooth slides away under it.", "The same energy at the same temperature has the same chance.", `So there are about ${num(f)} steps one way and ${num(f)} the other. The wheel jitters and gets nowhere.`],
          sense: "If the two numbers differed on average, you could lift a weight with the difference, and the heat of the room would do the work for free.",
          because: "Film the wheel. If you saw more steps forward than backward, you'd be looking at a machine that runs on one temperature. The second law forbids that, so the two have to be equal.",
        };
      },
      (r): Case => {
        const [place, leave, back] = r.pick([["There's water in a closed jar, and its level hasn't changed for days", "leave the water", "come back into it"], ["Sugar crystals lie in syrup that can't dissolve any more sugar", "leave a crystal", "settle on it"], ["Ice floats in water at exactly 0 °C in a perfect thermos, and it neither grows nor shrinks", "leave the ice", "freeze onto it"], ["A bottle of perfume is closed, and the amount of liquid in it stays the same", "leave the liquid", "come back into it"]] as const);
        return {
          question: `${place}. Every second, many molecules ${leave}. How many ${back}?`,
          right: ["Just as many", "At one temperature, every small process is balanced by the same one backward."],
          wrong: [
            ["None at all", "The total doesn't change, but behind that there's a lot of traffic, and it's balanced.", "averages-exactly"],
            ["Far fewer", "Then the amount would shrink day by day. It stays the same, so the two have to be equal.", "one-part"],
          ],
          solution: ["The amount stays the same, even though many molecules leave.", `So in the same time, just as many ${back}.`, "That's the rule for everything that has settled at one temperature: every small process happens as often as the same one backward."],
          sense: "Nothing is at rest here. Two busy streams are balancing each other.",
          because: "Mark some of the molecules, for instance with heavier atoms. After a while you find marked ones on both sides, even though the amounts haven't changed.",
        };
      },
      (r): Case => {
        const other = r.pick(["a resistor", "a coil of wire", "a small lamp", "a long copper wire"]), T = r.pick([20, 25, 5, 100]);
        return {
          question: `A diode lets current through easily one way and hardly at all the other. It's connected to ${other}, without a battery, and everything is at ${T} °C. The electrons jiggle. What current flows on average?`,
          right: ["None, because the diode's own jiggling sends as many back", "With no battery the bracket e^(−w/(k T)) − 1 is zero, and so is the current."],
          wrong: [
            ["A tiny steady one, because the diode only lets one direction through", "For jiggling electrons it isn't a one-way street. They make it over the hill by chance equally often from both sides.", "better-parts"],
            ["None, because the electrons stand still", "They never stand still. The current flickers back and forth all the time. Only its average is zero.", "averages-exactly"],
          ],
          solution: ["In the diode, electrons have to get over a hill of energy, just as the wheel has to lift the catch.", "Now and then heat gives them that energy, on both sides of the hill.", "At one temperature they come over equally often from both sides, so the average current is zero.", "A steady current would light a lamp with the heat of the room, and that never happens."],
          sense: "Otherwise a drawer full of diodes would be a battery that never runs out.",
          because: "Imagine cooling the diode and keeping the rest warm. Then a current flows. Warm the diode instead, and the current flows the other way. In between, at equal temperatures, it has to be zero.",
        };
      },
    ],
    2: [
      (r): Case => {
        const [a, b, A, B] = r.pick([[5, 10, "1 in 150", "1 in 22,000"], [3, 6, "1 in 20", "1 in 400"], [4, 8, "1 in 55", "1 in 3,000"], [2, 5, "1 in 7", "1 in 150"]] as const);
        return {
          question: `Lifting the catch of a tiny ratchet takes ${a} kT, and it hops up by itself in about ${A.replace("in", "of")} tries. You put in a stiffer spring, so now it takes ${b} kT, and it only hops in about ${B.replace("in", "of")}. Everything is at one temperature. What does the wheel do?`,
          right: ["Still nothing on average. The steps forward are now just as rare", "The vanes have to lift the same stiffer catch, so their chance falls by the same factor."],
          wrong: [
            ["It creeps forward, because it hardly ever slips back anymore", "It's true that it hardly slips back. But it also hardly steps forward, because the vanes now need more energy too.", "better-parts"],
            ["It creeps backward, because the vanes can no longer lift the catch", "They manage it less often, but the catch also hops up less often, by the same factor.", "one-part"],
          ],
          solution: [`Step back: the catch needs ${b} kT. Chance e^(−${b}), ${B}.`, `Step forward: the vanes have to lift the same catch, so they need ${b} kT too. Chance e^(−${b}), ${B}.`, "The spring changed both numbers in the same way, so they're still equal.", "The wheel just moves less often in both directions."],
          sense: "Any change to the machine shows up in both chances. That's why no change of this kind can help.",
          because: "If a stiffer spring gave a steady motion forward, a softer one would give one backward, and either could do work. At one temperature neither is possible.",
        };
      },
      (r): Case => {
        const who = r.pick(PEOPLE), part = r.pick(["The click of the catch wastes energy", "When the catch snaps down, its energy turns into heat", "Each time the catch falls, it makes a little heat"]);
        return {
          question: `${part}. ${who} wants a catch that's perfectly springy and gives off no heat at all. What would the ratchet do then?`,
          right: ["The catch would keep bouncing and no longer hold", "The wheel could turn back under it. To hold, a catch has to come to rest, and for that it has to give its energy away."],
          wrong: [
            ["It would work better, because nothing is wasted", "The heat isn't waste here. It's what lets the catch stay down.", "better-parts"],
            ["The same as before, because the heat is only a side effect", "Without giving off heat, the catch never comes to rest. So the heat is what makes it work.", "one-part"],
          ],
          solution: ["A tooth lifts the catch, and once the tip is past, it snaps down.", "A perfectly springy catch bounces back up as high as it was, again and again.", "While it's up, nothing holds the wheel, and it can turn back.", "So a ratchet only works one way because it hands energy to a crowd of atoms. It's the story of the egg again."],
          sense: "Even in a film of the springy ratchet, you couldn't tell forward from backward.",
          because: "If no heat is given off, only a few bodies move, by laws that run both ways. A machine like that has no direction, so it can't be a ratchet.",
        };
      },
      (r): Case => {
        const [gas, size] = r.pick([["air", "two bottles"], ["helium", "two boxes"], ["nitrogen", "two tanks"]] as const), who = r.pick(PEOPLE);
        return {
          question: `${who} puts a tiny door on a soft spring between ${size} of ${gas} at one temperature. Molecules can push it open only toward the right. What do you find after a long time?`,
          right: ["The same pressure on both sides, because the door starts to flap", "The hits warm the door until it jiggles like the gas. Then it's open now and then, and molecules get back."],
          wrong: [
            ["A higher pressure on the right, because the door only opens that way", "That would be true for a door that never moves by itself. But if a molecule can open it, its own jiggling can too.", "better-parts"],
            ["The same pressure, because the hits from both sides keep the door shut", "They don't cancel at every moment. The hits come unevenly, now more here and now more there, so the door moves all the time.", "averages-exactly"],
          ],
          solution: ["For single molecules to open it, the door has to be very light and its spring very soft.", "Each hit leaves it with some energy, until it jiggles as strongly as everything else at this temperature.", "Then it flaps open without being pushed, and molecules slip through to the left.", "In the end as many go one way as the other."],
          sense: "This little door is the catch of the ratchet in another shape.",
          because: "Suppose the pressure did rise on the right. Then the gas could stream back through a small windmill and do work all day, at one temperature. That can't be.",
        };
      },
      (r): Case => {
        const job = r.pick(["pulls the threads of a muscle past each other", "carries a little bag of cargo through a nerve cell", "beats the tiny hairs in your windpipe", "pulls copies of the genes apart when a cell divides"]);
        return {
          question: `A tiny motor made of a few molecules ${job}. It mostly steps one way, even though the body has the same temperature everywhere. How does it do that?`,
          right: ["It splits fuel, and that hardly ever goes the other way", "That makes the step forward more likely than the step back. When the fuel is gone, it only jiggles."],
          wrong: [
            ["Its catch is better made than anything we could build", "It's wonderfully made, but its parts jiggle like any others. Without fuel it goes nowhere.", "better-parts"],
            ["It uses the heat of the body, which is always there", "There's plenty of that energy. But at one temperature nobody can get any work out of it.", "energy-is-the-gain"],
          ],
          solution: ["At one temperature, each step backward is as likely as the step forward.", "The motor changes that by linking each step to the splitting of a fuel molecule.", "Splitting gives out energy, and the pieces hardly ever come back together by themselves.", "So the step linked to it hardly ever runs backward. The motor pays in fuel, and in the end that comes from what you eat."],
          sense: "A dead muscle still has the same machines at first, but no fuel.",
          because: "In the lab you can pile up the split pieces and leave hardly any fuel. Then motors like this stop, and some can even be driven backward.",
        };
      },
      (r): Case => {
        const hot = r.pick([320, 350, 400]), cold = r.pick([200, 250, 280]);
        return {
          question: `The vanes of a tiny ratchet are at ${hot} K and its catch is at ${cold} K. It runs forward and lifts a speck of dust. Then nobody cools the catch anymore. What happens?`,
          right: ["It slows down and stops once both are equally warm", "Each snap of the catch leaves heat in the cold box. So the difference that drives the wheel gets used up."],
          wrong: [
            ["It keeps running, because the vanes still get enough energy", "The energy is there, but it's the difference that drives the wheel. At one temperature the catch slips as often as it holds.", "energy-is-the-gain"],
            ["It keeps running, because its catch still works perfectly", "The catch hasn't worn out. It has warmed up, and now it hops up as often as the vanes lift it.", "better-parts"],
          ],
          solution: ["Each step forward takes heat from the box with the vanes, and part of it goes into the load.", "The rest is released when the catch snaps down, in the box with the catch.", `So the box at ${hot} K cools and the one at ${cold} K warms up.`, "When they're equal, steps forward and back come equally often, and the wheel goes nowhere."],
          sense: "A steam engine stops for the same reason if you never replace its cooling water.",
          because: "The largest share that can become work is 1 − T₂/T₁. As T₂ gets close to T₁, this goes to zero, and the lifting goes with it.",
        };
      },
    ],
    3: [
      (r): Case => {
        const vanes = r.pick([200, 250, 280, 300]), latch = vanes + r.pick([50, 80, 100]);
        return {
          question: `Now turn it around. The vanes of a tiny ratchet are at ${vanes} K, its catch is at ${latch} K, and nothing hangs on it. What does the wheel do?`,
          right: ["It runs backward, the way it was built not to go", "The hot catch hops up more often than the cold vanes can lift it, and each hop lets the wheel slip back."],
          wrong: [
            ["It runs forward, because there's more heat in the machine", "More heat alone doesn't help. It matters where the heat is. Here it's at the catch, and that drives the steps back.", "energy-is-the-gain"],
            ["Nothing, because the catch blocks the way back", "A catch that hot doesn't block much. It hops up by itself again and again.", "better-parts"],
          ],
          solution: [`Step forward: the vanes pay at ${vanes} K. Chance e^(−ε/(k T)) with T = ${vanes} K.`, `Step back: the catch pays at ${latch} K. It's the same energy ε but a higher temperature, so the chance is larger.`, "So there are more steps back than forward.", "The catch keeps coming down on the slopes of the teeth and pushing them back. The ratchet has become a motor that runs the other way."],
          sense: "The shape of the teeth doesn't decide the direction. The temperatures do.",
          because: "Heat goes from hot to cold here as well, from the catch along the axle to the vanes. An engine can turn part of that into work, and this one does, by turning backward.",
        };
      },
      (r): Case => {
        const [toy, reason, pair, test] = r.pick(TOYS), who = r.pick(PEOPLE);
        return {
          question: `${toy}. ${who} says: "So there's a machine that runs on the heat of a single temperature." What do you answer?`,
          right: [`That's wrong, because ${pair} aren't equally warm`, `${reason}. ${test}`],
          wrong: [
            ["That's right, because there's plenty of heat in the room", "There's plenty of energy in it. But without a difference in temperature, you can't get anything out of it.", "energy-is-the-gain"],
            ["That's right, and it shows what perfectly made parts can do", "Good parts keep the losses small, but they don't drive anything.", "better-parts"],
          ],
          solution: ["If a machine runs, a difference has to be driving it. So look for one.", `Here it is: ${reason.charAt(0).toLowerCase()}${reason.slice(1)}.`, `Test it. ${test}`, "So it's no exception. It's an ordinary engine running between warm and cold."],
          sense: "Whenever something seems to run for nothing, ask what you'd have to make equal to stop it.",
          because: "If it did run on one temperature, you could shut it in a box with some air, and it would lift weights while the air got colder and colder. Nobody has ever seen that.",
        };
      },
      (r): Case => {
        const who = r.pick(["A tiny being", "A tiny robot", "A small computer with a camera"]), sorts = r.pick(["lets fast molecules to the right and slow ones to the left", "only lets molecules through to the right, so that the pressure rises there"]);
        return {
          question: `${who} stands at a door between two boxes of gas at one temperature. It watches each molecule, notes what it sees, and ${sorts}. Where is the price of this work hidden?`,
          right: ["In its memory, because erasing it gives off heat", "Each erased yes or no costs at least k T ln 2 of heat, and sorting can't win back more than that."],
          wrong: [
            ["In its eyes, because they can never be sharp enough", "Better eyes don't change it. Even with perfect ones, the notes pile up and have to be erased one day.", "better-parts"],
            ["In a law that doesn't allow molecules to be sorted", "Sorting is allowed. You just have to pay for it with at least as much entropy as it saves.", "law-forbids"],
          ],
          solution: ["For each molecule it has to note one thing, a yes or a no.", "Its memory isn't endless. Sooner or later it has to erase a place, and that takes the place from 2 ways to 1.", "So the entropy of the memory falls by k ln 2, and at least that much has to go out as entropy, which means k T ln 2 of heat.", "One yes or no can win back at most k ln 2 by sorting, so in total it gains nothing."],
          sense: "It took almost a hundred years to find this. The price is in the forgetting, not in the looking.",
          because: "Give it an endless roll of blank paper, and it could go on. But blank paper is order too, and it gets used up line by line. When the paper is full, the trick is over.",
        };
      },
      (r): Case => {
        const hot = r.pick([320, 350, 400, 450]), cold = r.pick([250, 280, 300]);
        return {
          question: `A tiny ratchet has its vanes at ${hot} K and its catch at ${cold} K, and it's just holding the heaviest load it can. You add a bit more, and the load sinks slowly, step by step. What does the machine do now?`,
          right: ["It carries heat from the cold box to the hot one", "It's a refrigerator now. In each step back the catch takes its energy out of the cold box, and all of it ends up at the hot vanes."],
          wrong: [
            ["It only slips, and nothing happens with the heat", "Each step back takes a hop of the catch, and the energy for that comes from the cold box. So heat gets moved.", "one-part"],
            ["It's broken, because the catch no longer holds", "It works just as before, only in reverse. Take the extra bit of load away, and it lifts again.", "better-parts"],
          ],
          solution: ["A step back begins with a hop of the catch, which takes the energy ε out of the cold box.", "Then the catch presses on the slope, and the load helps with w. Both energies go along the axle to the vanes.", "So the hot box gets ε + w, and ε of that came from the cold box.", "Heat goes from cold to hot, and the sinking load pays for it. That's a refrigerator."],
          sense: "It fits with Carnot. His perfect engine is a refrigerator too when you run it in reverse.",
          because: "Count the energy of one step back. The load gives w and the hot box gains ε + w, so ε has to come from somewhere. It can only have come from the cold box.",
        };
      },
    ],
  }),
};

/** Two temperatures and a lifting energy for which the largest load comes out as a short number: vanes, catch, and a step for ε. */
const BOXES = [[400, 300, 3], [500, 400, 4], [600, 400, 2], [450, 300, 2], [360, 300, 5], [350, 250, 5], [420, 350, 5], [375, 300, 4], [480, 300, 5], [320, 200, 5], [390, 300, 10], [440, 400, 10], [525, 300, 4], [500, 200, 2]] as const;

const ratchetNumbers: Idea = {
  id: "ratchet-numbers", name: "Steps forward against steps back",
  spot: "A step in one direction and a step back each have their own energy or temperature, and you compare how often they come: a ratchet with a load, a push, or a diode with a voltage.",
  teach: [
    "Think of a shop. You can't tell how it's doing from what comes in, or from what goes out. You need both, and then the difference. It's the same with the ratchet. Write down two chances, one for a step forward and one for a step back, and only then compare them.",
    "Both chances look the same: e^(−price/(k T)). The price is the energy the step needs, and T is the temperature of the box that pays it. Going forward, the hot vanes pay ε for the catch and w for the load. Going back, the catch pays ε alone. If the vanes are warmer, they can afford the same price more easily.",
    "At the heaviest load the two chances are equal, so their exponents are equal too: (ε + w) / T₁ = ε / T₂. Say ε is 6, with 400 K and 300 K. Then the price forward can be 400/300 times as high, which is 8. Of that, 6 goes into the catch and 2 is left for the load.",
    "At one temperature the factor in front is the same for both, and what's left is the bracket e^(−w/(k T)) − 1. With a load the first number is small, so the bracket is close to −1, and the wheel slips no faster than the catch hops. With a push the first number gets larger and larger. That's what makes it a ratchet.",
  ],
  see: {
    demo: { plot: "ratchet" },
    guess: "Set the vanes to 400 K and the catch to 300 K. Work out the heaviest load as a fraction of ε, with (ε + w) / T₁ = ε / T₂. Then see where the line crosses zero. How far down does the line go on the right, and how far up on the left?",
    saw: "It crosses at 0.33, a third of ε. For ε = 6 units that's 2 units. On the right it only falls to −0.62 at the edge, and it can never get past −1. On the left it climbs faster and faster and leaves the graph at the top, above 5. The wheel responds far more strongly to a push than to a load.",
  },
  plan: [
    "Write down the price of a step forward and the price of a step back.",
    "Under each price, put the temperature of the box that pays it.",
    "For the heaviest load, set the two exponents equal and solve.",
    "For a speed, subtract the steps back from the steps forward. The −1 in the bracket stands for the steps back.",
    "Check: with equal temperatures and no load, you have to get zero.",
  ],
  say: {
    ask: "The bracket is e^(−w/(k T)) − 1. What does the −1 stand for, and why doesn't a heavy load make the wheel slip back faster and faster?",
    points: ["The −1 stands for the steps back", "A step back begins with a hop of the catch", "The load has nothing to do with that hop", "So the wheel only slips back as often as the catch hops by itself"],
    model: "The −1 stands for the steps back. Each of them begins when the catch hops up by itself, and the load can't do anything about that. A heavy load only makes the steps forward rarer, until there are practically none left. Then the wheel slips back exactly as often as the catch hops, and no more often, however much I hang on it.",
  },
  step: "Now cool the catch",
  before: { lesson: "statistical-mechanics", what: "Boltzmann's law, and how rarely heat provides a certain energy" },
  make: (r, level): Made | null => {
    if (level === 1) {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [T1, T2, unit] = r.pick(BOXES), e = unit * r.int(1, unit > 4 ? 3 : 6), total = (e * T1) / T2, w = total - e;
        if (w === 1) return null;
        return {
          question: `The vanes of a ratchet are at ${T1} K and the catch is at ${T2} K. Lifting the catch takes ε = ${many(e, "unit")} of energy. At the heaviest load, steps forward and back come equally often, so (${e} + w)/${T1} = ${e}/${T2}. How much work w does each step do on the load?`,
          right: { value: w, why: `${e} + w = ${T1} × ${e} / ${T2} = ${num(total)}, so w = ${num(total)} − ${e} = ${many(w, "unit")}.` },
          wrong: [
            { value: total, why: `${num(total)} is what the vanes give in one step. Of that, ${e} goes into the catch, and only the rest lifts the load.`, mistake: "stopped-early", work: [`${T1} × ${e} / ${T2} = ${num(total)}`] },
            { value: (e * T2) / T1, why: `You swapped the temperatures. Then the hot vanes would give less than the ${e} that the catch alone needs.`, mistake: "wrong-box", work: [`${T2} × ${e} / ${T1} = ${num((e * T2) / T1)}`] },
            { value: e * (1 - T2 / T1), why: `You took the share 1 − T₂/T₁ of ε. But it's a share of all the heat from the vanes, ε + w.`, mistake: "one-part", work: [`1 − ${T2}/${T1} = ${num(1 - T2 / T1, 4)}`, `${num(1 - T2 / T1, 4)} × ${e} = ${num(e * (1 - T2 / T1))}`] },
            { value: e, why: "That would be true if the vanes were twice as hot as the catch. Use the temperatures you're given.", mistake: "one-part", work: [`w = ε = ${e}`] },
          ],
          typed: { unit: "units", hint: `First find ${e} + w. Multiply both sides by ${T1}.` },
          solution: [`Forward, the vanes at ${T1} K pay ${e} + w. Back, the catch at ${T2} K pays ${e}. At the heaviest load the exponents are equal.`, `So (${e} + w)/${T1} = ${e}/${T2}. Multiply both sides by ${T1}: ${e} + w = ${T1} × ${e} / ${T2} = ${num(total)}.`, `Of that, ${e} goes into the catch, which leaves ${num(total)} − ${e} = ${many(w, "unit")} for the load.`],
          sense: `The load gets ${num(w)} of the ${num(total)} units, a share of ${num(w / total)}. The best possible engine gets 1 − ${T2}/${T1}, which is the same.`,
          proof: () => solve((x) => Math.exp((-3 * e) / T2) - Math.exp((-3 * (e + x)) / T1), 0, 100),
        };
      }
      if (kind === 1) {
        const n = r.int(2, 8), N = r.pick([10000, 20000, 50000, 100000, 1000000]), hops = N * Math.exp(-n), added = shown(2.718 * n, 4), what = r.pick(["the catch of a tiny ratchet over a tooth", "a tiny trapdoor on a spring", "an atom over the edge of its place in a crystal"]);
        if (hops < 20) return null;
        return {
          question: `Lifting ${what} takes ${n} times kT. The heat tries ${num(N)} times. In about how many of those tries does it succeed? (e is 2.718)`,
          right: { value: hops, why: `The chance is e^(−${n}), or 1 in ${num(Math.exp(n), 4)}. And ${num(N)} / ${num(Math.exp(n), 4)} = ${num(hops)}.` },
          wrong: [
            { value: N / n, why: `You divided by ${n}. But each extra kT divides the chance by 2.718 once more.`, mistake: "log-evenly", work: [`${num(N)} / ${n} = ${num(N / n)}`] },
            { value: N / (Math.E * n), why: `You multiplied 2.718 by ${n}. You have to multiply it by itself ${n} times.`, mistake: "ways-add", work: [`2.718 × ${n} = ${num(added, 4)}`, `${num(N)} / ${num(added, 4)} = ${num(N / added)}`] },
            { value: N / 10 ** n, why: "You counted powers of ten. In Boltzmann's law the base is e, which is 2.718.", mistake: "log-evenly", work: [`${num(N)} / ${num(10 ** n)} = ${num(N / 10 ** n)}`] },
          ],
          typed: { unit: "tries", hint: `By what factor does each kT make it rarer? And how many of those factors are there?` },
          solution: [`Boltzmann's law says that a price of 1 kT makes it 2.718 times as rare, and each extra kT does that again.`, `For ${n} kT that's 2.718 multiplied by itself ${n} times: ${num(Math.exp(n), 4)}.`, `${num(N)} / ${num(Math.exp(n), 4)} = ${num(hops)}.`],
          sense: `With one more kT it would be only ${num(hops / Math.E)}.`,
          proof: () => { let left = N; for (let i = 0; i < 100000; i++) left -= (left * n) / 100000; return left; },
        };
      }
      const f = r.pick([2, 3, 4, 5, 6, 8, 10, 12]), push = r.chance(0.5), hops = r.pick([1, 10, 20, 50, 100, 200]), net = push ? hops * (f - 1) : hops * (1 - 1 / f), time = r.pick(["a second", "a minute", "an hour"]);
      if (!push && hops < 10) return null;
      return {
        question: push
          ? `Everything is at one temperature. The catch of a tiny ratchet hops up by itself ${hops === 1 ? "once" : `${hops} times`} in ${time}. A helping push makes e^(−w/(k T)) equal to ${f}. How many steps forward does the wheel gain in ${time} on average, after you subtract the steps back?`
          : `Everything is at one temperature. The catch of a tiny ratchet hops up by itself ${hops} times in ${time}. A load on the thread makes e^(−w/(k T)) equal to 1/${f}. How many steps does the wheel slip back in ${time} on average, after you subtract the steps forward?`,
        right: { value: net, why: push ? `There are ${hops} × ${f} = ${num(hops * f)} steps forward and ${hops} back, which leaves ${num(net)}.` : `There are ${hops} steps back and ${hops} / ${f} = ${num(hops / f)} forward, which leaves ${num(net)} back.` },
        wrong: push
          ? [
            { value: hops * f, why: `That's only the steps forward. The catch still hops up by itself, and that makes ${hops === 1 ? "1 step" : `${hops} steps`} back.`, mistake: "one-part", work: [`${hops} × ${f} = ${num(hops * f)}`] },
            { value: hops * (f + 1), why: "You added the steps back. They go the other way, so you have to subtract them.", mistake: "one-part", work: [`${num(hops * f)} + ${hops} = ${num(hops * (f + 1))}`] },
            { value: hops * Math.log(f), why: `You took the logarithm of ${f}. That's the energy of the push in units of kT, not how often the wheel steps.`, mistake: "log-evenly", work: [`${hops} × ln ${f} = ${num(hops * Math.log(f))}`] },
          ]
          : [
            { value: hops, why: `That's only the steps back. Now and then the vanes still lift the catch together with the load.`, mistake: "one-part", work: [`${hops} hops, so ${hops} steps back`] },
            { value: hops / f, why: `That's how often it steps forward. Subtract that from the ${hops} steps back.`, mistake: "stopped-early", work: [`${hops} / ${f} = ${num(hops / f)}`] },
            { value: hops * f, why: `You let the load make the catch hop more often, but it can't. The wheel slips back at most as often as the catch hops, ${hops} times.`, mistake: "one-part", work: [`${hops} × ${f} = ${num(hops * f)}`] },
          ],
        typed: { unit: "steps", hint: "How many steps back are there? How many forward? Then subtract one from the other." },
        solution: push
          ? [`Each hop of the catch makes a step back, so that's ${hops} in ${time}. The push doesn't change that.`, `The push multiplies the steps forward by e^(−w/(k T)) = ${f}, so there are ${num(hops * f)} in ${time}.`, `The gain is ${num(hops * f)} − ${hops} = ${num(net)}. ${hops === 1 ? "That's" : `For each hop, that's`} the bracket, ${f} − 1.`]
          : [`Each hop of the catch makes a step back, so that's ${hops} in ${time}. The load doesn't change that.`, `The load makes steps forward rarer by the factor 1/${f}: ${hops} / ${f} = ${num(hops / f)} in ${time}.`, `So it slips back ${hops} − ${num(hops / f)} = ${num(net)} steps, which is ${hops} times 1 − 1/${f}.`],
        sense: push ? "A stronger push makes this number as large as you like, up to the point where the push can lift the catch alone." : `However heavy the load, it never slips more than ${hops} steps in ${time}.`,
        // Another way: count hop by hop, and add the steps that belong to each.
        proof: () => { let at = 0; for (let i = 0; i < hops; i++) at += (push ? f : 1 / f) - 1; return Math.abs(at); },
      };
    }
    if (level === 2) {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [T1, T2, unit] = r.pick(BOXES), e = unit * r.int(2, unit > 4 ? 6 : 12), w = (e * T1) / T2 - e, ask = r.pick(["w", "T1", "e"] as const), total = e + w;
        if (w < 1) return null;
        const start = "In a tiny ratchet the vanes sit in a warm box and the catch in a cold one.", balance = `At the heaviest load the two exponents are equal: (ε + w)/T₁ = ε/T₂.`;
        const zj = "× 10⁻²¹ J";
        if (ask === "w") return {
          question: `${start} The vanes are at ${T1} K and the catch at ${T2} K. Lifting the catch takes ${e} ${zj}. How much work can each step do on the load at most?`,
          right: { value: w, why: `The hot vanes can pay ${T1}/${T2} times as much as the catch, which is ${num(total)}. Subtract the ${e} for the catch, and ${num(w)} is left.` },
          wrong: [
            { value: total, why: `That's everything the vanes pay in one step. ${e} of it goes into the catch.`, mistake: "stopped-early", work: [`${e} × ${T1} / ${T2} = ${num(total)}`] },
            { value: e * (1 - T2 / T1), why: `The share 1 − T₂/T₁ is a share of all the heat from the vanes, not of the ${e} for the catch.`, mistake: "one-part", work: [`${e} × (1 − ${T2}/${T1}) = ${num(e * (1 - T2 / T1))}`] },
            { value: (e * T2) / T1, why: "You swapped the temperatures. The vanes pay for the step forward, so T₁ belongs under ε + w.", mistake: "wrong-box", work: [`${e} × ${T2} / ${T1} = ${num((e * T2) / T1)}`] },
          ],
          typed: { unit: zj, hint: "Who pays for a step forward, and how much? Who pays for a step back? Then set the two exponents equal." },
          solution: [`Forward: the vanes pay ε + w at ${T1} K. Back: the catch pays ε at ${T2} K.`, balance, `So ε + w = ${e} × ${T1} / ${T2} = ${num(total)}, in units of 10⁻²¹ J.`, `That leaves ${num(total)} − ${e} = ${num(w)} for the load.`],
          sense: `With equal temperatures nothing would be left. For comparison, kT at room temperature is about 4 ${zj}.`,
          proof: () => solve((x) => Math.exp((-10 * e) / T2) - Math.exp((-10 * (e + x)) / T1), 0, 300),
        };
        if (ask === "T1") return {
          question: `${start} The catch is at ${T2} K, and lifting it takes ${e} ${zj}. Each step forward should also do ${num(w)} ${zj} of work on a load. How hot do the vanes have to be, at least?`,
          right: { value: T1, why: `The vanes pay ${num(total)} where the catch pays ${e}. So their temperature has to be ${num(total)}/${e} times as high: ${T1} K.` },
          wrong: [
            { value: (T2 * e) / total, why: `That's colder than the catch, and then the wheel runs backward. The vanes pay the higher price, so they need the higher temperature.`, mistake: "wrong-box", work: [`${T2} × ${e} / ${num(total)} = ${num((T2 * e) / total)} K`] },
            { value: (T2 * w) / e, why: `You only counted the load. The vanes have to lift the catch as well, so they pay ${e} + ${num(w)}.`, mistake: "one-part", work: [`${T2} × ${num(w)} / ${e} = ${num((T2 * w) / e)} K`] },
            { value: T1 - T2, why: `That's how much warmer than the catch the vanes have to be. Add it to the ${T2} K.`, mistake: "stopped-early", work: [`${T2} × ${num(w)} / ${e} = ${num(T1 - T2)} K more`] },
          ],
          typed: { unit: "K", hint: "How much do the vanes pay in one step? How many times as much is that as what the catch pays?" },
          solution: [`Forward: the vanes pay for the catch and the load, ${e} + ${num(w)} = ${num(total)}.`, `Back: the catch pays ${e} at ${T2} K.`, `Both come equally often if ${num(total)}/T₁ = ${e}/${T2}.`, `So T₁ = ${T2} × ${num(total)} / ${e} = ${T1} K. Above that, the wheel gains.`],
          sense: "The heavier the load, the hotter the vanes have to be. Without a load, anything warmer than the catch is enough.",
          proof: () => solve((x) => Math.exp((-10 * total) / x) - Math.exp((-10 * e) / T2), 50, 3000),
        };
        return {
          question: `${start} The vanes are at ${T1} K and the catch is at ${T2} K. At the heaviest load, each step does ${num(w)} ${zj} of work. How much energy does it take to lift the catch?`,
          right: { value: e, why: `At that load ε/${T2} = (ε + ${num(w)})/${T1}. So the ${num(w)} goes with the ${T1 - T2} K between them, and ε goes with the ${T2} K: ${num(w)} × ${T2} / ${T1 - T2} = ${e}.` },
          wrong: [
            { value: total, why: "That's everything the vanes pay. The load gets part of it.", mistake: "stopped-early", work: [`${num(w)} × ${T1} / ${T1 - T2} = ${num(total)}`] },
            { value: (w * T2) / T1, why: `You compared the load with the hot side as if the vanes only paid for the load. They pay ε + ${num(w)}.`, mistake: "one-part", work: [`${num(w)} × ${T2} / ${T1} = ${num((w * T2) / T1)}`] },
            { value: (w * (T1 - T2)) / T2, why: "You have the ratio upside down. ε goes with the temperature of the catch, and the load goes with the difference between the boxes.", mistake: "wrong-box", work: [`${num(w)} × ${T1 - T2} / ${T2} = ${num((w * (T1 - T2)) / T2)}`] },
          ],
          typed: { unit: zj, hint: "Set the exponents equal. Then bring everything with ε to one side." },
          solution: [balance, `Multiply out: ${T2} × (ε + ${num(w)}) = ${T1} × ε.`, `So ${T2} × ${num(w)} = (${T1} − ${T2}) × ε, and ${num(T2 * w)} = ${T1 - T2} × ε.`, `ε = ${num(T2 * w)} / ${T1 - T2} = ${e}, in units of 10⁻²¹ J.`],
          sense: "In every step the energy for the catch is lost to the cold box. It's the part every engine has to give away.",
          proof: () => solve((x) => Math.exp((-5 * x) / T2) - Math.exp((-5 * (x + w)) / T1), 0.01, 1000),
        };
      }
      if (kind === 1) {
        const f = r.pick([3, 4, 5, 6, 8, 9, 10, 16, 20, 25]), slip = r.pick([2, 3, 4, 5, 6, 10, 12, 15]), twice = r.chance(0.4), answer = twice ? f * f : slip * f;
        return twice
          ? {
            question: `Everything is at one temperature. A load makes e^(−w/(k T)) = 1/${f}. Now double that force. How many times faster does the wheel run with the doubled force as a helping push than it slips with it as a load?`,
            right: { value: answer, why: `Twice the force means twice the work w, so the numbers are 1/${f * f} and ${f * f}. The brackets are ${f * f} − 1 and 1 − 1/${f * f}, and their ratio is ${f * f}.` },
            wrong: [
              { value: 2 * f, why: `You doubled ${f}. But w is in the exponent, so doubling it squares the number.`, mistake: "log-evenly", work: [`2 × ${f} = ${2 * f}`] },
              { value: f, why: "That's the answer for the original force. The question is about twice that force.", mistake: "stopped-early", work: [`(${f} − 1) / (1 − 1/${f}) = ${f}`] },
              { value: f ** 4, why: `You compared ${f * f} with 1/${f * f} and left out the steps back. Both brackets need the −1.`, mistake: "one-part", work: [`${f * f} / (1/${f * f}) = ${num(f ** 4)}`] },
            ],
            typed: { unit: "times", hint: `What does e^(−w/(k T)) become when w is twice as large? Then work out both brackets.` },
            solution: [`With twice the force each step does twice the work: e^(−2w/(k T)) = 1/${f} × 1/${f} = 1/${f * f}.`, `As a load, the bracket is 1/${f * f} − 1 = −${num((f * f - 1) / (f * f), 4)}. That's the slipping.`, `As a push, it's ${f * f} − 1 = ${f * f - 1}.`, `${f * f - 1} divided by ${f * f - 1}/${f * f} is ${f * f}.`],
            sense: `The ratio is always the number itself, here ${f * f}. The larger the force, the more one-sided the wheel gets.`,
            proof: () => (grown(2 * Math.log(f)) - 1) / (1 - grown(-2 * Math.log(f))),
          }
          : {
            question: `Everything is at one temperature. A load on the thread makes e^(−w/(k T)) = 1/${f}, and the wheel slips back ${slip} steps a second on average. Now you use the same force as a helping push. How many steps a second does the wheel run forward?`,
            right: { value: answer, why: `The bracket is ${f} − 1 with the push and 1 − 1/${f} with the load. The first is ${f} times the second, so ${f} × ${slip} = ${answer}.` },
            wrong: [
              { value: slip, why: "That would be true for a smooth wheel. But a ratchet responds much more strongly to a push than to a load.", mistake: "averages-exactly", work: [`Same force, same speed: ${slip}`] },
              { value: slip * f * f, why: `You compared ${f} with 1/${f}. In both cases you have to subtract the steps back first.`, mistake: "one-part", work: [`${f} / (1/${f}) = ${f * f}`, `${f * f} × ${slip} = ${num(slip * f * f)}`] },
              { value: slip * (f - 1), why: `${f} − 1 is the bracket for the push, but the bracket for the load isn't 1. It's 1 − 1/${f}.`, mistake: "one-part", work: [`${f - 1} × ${slip} = ${num(slip * (f - 1))}`] },
            ],
            typed: { unit: "steps a second", hint: `Work out the bracket e^(−w/(k T)) − 1 for the load and for the push. How do they compare?` },
            solution: [`The speed goes with the bracket e^(−w/(k T)) − 1. The factor in front is the same in both cases.`, `Load: 1/${f} − 1 = −${f - 1}/${f}. That goes with ${slip} steps a second backward.`, `Push: ${f} − 1 = ${f - 1}.`, `${f - 1} divided by ${f - 1}/${f} is ${f}. So the push is ${f} times as fast: ${f} × ${slip} = ${answer} steps a second.`],
            sense: "It's the same force both ways, and look at the difference. That's what makes it a ratchet.",
            proof: () => (slip / (1 - grown(-Math.log(f)))) * (grown(Math.log(f)) - 1),
          };
      }
      const hot = r.pick([[450, 1.5], [600, 2], [750, 2.5], [900, 3]] as const), a = hot[1], e = r.pick([2, 3, 4, 5]), w = r.pick([0.5, 1, 1.5, 2, 3]), N = r.pick([1000, 10000]), go = Math.exp(-(e + w) / a), slip = Math.exp(-e), net = N * (go - slip);
      if (w >= e * (a - 1) * 0.85 || net < 10) return null;
      // Steps are whole numbers. The first two are what the vanes and the catch really do, the others come from the wrong thinking below.
      const [ahead, behind, free, coldly, hotly] = [go, slip, Math.exp(-e / a), Math.exp(-(e + w)), Math.exp(-e / a)].map((chance) => Math.round(N * chance));
      const say = (steps: number) => `About ${num(Math.abs(steps))} ${Math.abs(steps) === 1 ? "step" : "steps"} ${steps > 0 ? "forward" : "back"}`;
      return {
        question: `The vanes are at ${hot[0]} K and the catch is at 300 K. We'll measure energies in units of k × 300 K, so kT is ${a} at the vanes and 1 at the catch. The catch takes ε = ${e}, the load w = ${num(w)}. How far does the wheel get in ${num(N)} tries?`,
        right: { text: say(ahead - behind), value: net, why: `In ${num(N)} tries the vanes lift the catch and the load ${num(ahead)} times, and the catch hops up by itself ${num(behind)} times. That leaves ${num(ahead - behind)}.` },
        wrong: r.shuffle([
          { text: say(-behind), value: -N * slip, why: "That's only the steps back. The hot vanes make more steps forward than that.", mistake: "one-part", work: [`${num(N)} × e^(−${e}) = ${num(behind)}`] },
          { text: say(ahead), value: N * go, why: `That's only the steps forward. In ${num(behind)} of the tries the catch hops up and the wheel slips back.`, mistake: "one-part", work: [`${num(N)} × e^(−${num(e + w)}/${a}) = ${num(ahead)}`] },
          { text: say(coldly - hotly), value: N * (Math.exp(-(e + w)) - Math.exp(-e / a)), why: "You gave each step the temperature of the wrong box. The vanes pay for the step forward, and they're the hot ones.", mistake: "wrong-box", work: [`Forward: ${num(N)} × e^(−${num(e + w)}) = ${num(coldly)}`, `Back: ${num(N)} × e^(−${e}/${a}) = ${num(hotly)}`, `${num(hotly)} − ${num(coldly)} = ${num(hotly - coldly)} back`] },
          { text: say(free - behind), value: N * (Math.exp(-e / a) - slip), why: "You left out the load. The vanes have to lift it too.", mistake: "one-part", work: [`${num(N)} × e^(−${e}/${a}) = ${num(free)}`, `${num(free)} − ${num(behind)} = ${num(free - behind)}`] },
        ]),
        solution: [
          `Step forward: the vanes pay for the catch and the load, ${e} + ${num(w)} = ${num(e + w)}. Their kT is ${a}, so the chance is e^(−${num(e + w)}/${a}) = ${num(go)}.`,
          `Step back: the catch pays ${e}, and its kT is 1, so the chance is e^(−${e}) = ${num(slip)}.`,
          `In ${num(N)} tries, that makes ${num(ahead)} steps forward and ${num(behind)} back.`,
          `So the wheel gains ${num(ahead)} − ${num(behind)} = ${num(ahead - behind)} steps.`,
        ],
        sense: `The heaviest load here would be ${e} × (${a} − 1) = ${num(e * (a - 1))}. With ${num(w)}, the wheel still gains.`,
        proof: () => N * (grown(-(e + w) / a) - grown(-e)),
      };
    }
    const kind = r.int(0, 2);
    if (kind === 0) {
      const back = r.pick([0.5, 1, 2, 3, 5, 10, 20]), volts = r.pick([0.08, 0.09, 0.1, 0.11, 0.12, 0.13, 0.14, 0.15, 0.16]), n = volts / 0.0259, gain = num(n, 4), bracket = Math.exp(n) - 1, I = back * bracket, who = r.pick(PEOPLE);
      if (!fits(back * shown(bracket), I)) return null;
      const amps = (x: number) => (x >= 1000 ? `${num(x / 1000, 2)} µA` : `${num(x, 2)} nA`);
      return {
        question: `In its blocking direction a diode only lets ${num(back)} nA through, however large the voltage. ${who} turns the battery around, so that it helps each electron with ${volts} eV. At room temperature kT is 0.0259 eV. What current flows now? (1 µA is 1,000 nA.)`,
        right: { text: `About ${amps(I)}`, value: I, why: `Each electron gains ${volts} / 0.0259 = ${gain} times kT. The bracket is e^${gain} − 1 = ${num(bracket)}, and the current is ${num(back)} nA times that.` },
        wrong: [
          { text: `${num(back)} nA, as before`, value: "same", why: "It's the same battery the other way around. But a diode responds far more strongly to a push than to a load.", mistake: "averages-exactly" },
          { text: `About ${amps(back * n)}`, value: back * n, why: `You multiplied by ${gain}, the gain in units of kT. That number belongs in the exponent.`, mistake: "log-evenly", work: [`${volts} / 0.0259 = ${gain}`, `${num(back)} × ${gain} = ${num(back * n)} nA`] },
          { text: `About ${amps(back * Math.E * n)}`, value: back * Math.E * n, why: "You multiplied 2.718 by the exponent. It has to be multiplied by itself that many times.", mistake: "ways-add", work: [`2.718 × ${gain} = ${num(Math.E * n, 4)}`, `${num(back)} nA × ${num(Math.E * n, 4)} = ${num(back * Math.E * n)} nA`] },
          { text: `About ${amps(back * 10 ** n)}`, value: back * 10 ** n, why: "You counted powers of ten. The base in Boltzmann's law is 2.718.", mistake: "log-evenly", work: [`10 to the power ${gain} is ${num(10 ** n)}`] },
        ],
        solution: [
          "A diode follows the formula of the ratchet. The voltage takes the place of the load, and when the battery helps, w is negative.",
          `In the blocking direction the bracket is nearly −1, so ${num(back)} nA is the factor in front of the bracket.`,
          `Now each electron gains ${volts} eV, which is ${volts} / 0.0259 = ${gain} times kT.`,
          `The bracket is e^${gain} − 1 = ${num(bracket)}. The current is ${num(back)} × ${num(bracket)} = ${num(I)} nA.`,
        ],
        sense: `If you double the voltage, the current grows to about ${amps(back * (Math.exp(2 * n) - 1))}. That's why a few tenths of a volt are enough to open a diode.`,
        proof: () => back * (grown(n) - 1),
      };
    }
    const [T1, T2, unit] = r.pick(BOXES), e = unit * r.int(1, unit > 4 ? 4 : 8), best = (e * T1) / T2 - e;
    if (kind === 1) {
      const part = r.pick([0.25, 0.5, 0.75]), w = best * part, total = e + w, Q = total * r.pick([10, 20, 30, 40, 50, 100]);
      if (w < 0.25 || Math.abs(Q - round(Q, 4)) > 1e-9 || Math.abs(w - round(w, 3)) > 1e-9) return null;
      const W = (Q * w) / total;
      return {
        question: `A great many tiny ratchets work side by side. Their vanes are at ${T1} K, their catches at ${T2} K. Lifting a catch takes ε = ${many(e, "unit")}, and each one carries a load of w = ${many(w, "unit")}, less than the heaviest possible. The hot box gives ${num(Q)} J of heat. How much work gets done on the loads?`,
        right: { value: W, why: `In each step the vanes pay ${e} + ${num(w)} = ${num(total)} units, and ${num(w)} of that goes into the load. So the work is ${num(w)}/${num(total)} of ${num(Q)} J, which is ${num(W)} J.` },
        wrong: [
          { value: Q * (1 - T2 / T1), why: `That's Carnot's limit. You only reach it with the heaviest load, ${many(best, "unit")}, and then the wheel hardly moves.`, mistake: "one-part", work: [`${num(Q)} × (1 − ${T2}/${T1}) = ${num(Q * (1 - T2 / T1))} J`] },
          { value: (Q * w) / e, why: `You compared the load with the catch. The heat from the hot box pays for both, ${e} + ${num(w)}.`, mistake: "one-part", work: [`${num(Q)} × ${num(w)} / ${e} = ${num((Q * w) / e)} J`] },
          { value: (Q * e) / total, why: "That's the part that goes into the cold box when the catches snap down.", mistake: "stopped-early", work: [`${num(Q)} × ${e} / ${num(total)} = ${num((Q * e) / total)} J`] },
        ],
        typed: { unit: "J", hint: "Follow the energy of one step. What do the vanes pay, and where do the two parts go?" },
        solution: [
          `One step takes ${e} + ${num(w)} = ${num(total)} units of heat from the hot box.`,
          `${e} of that goes into the catch and ends up as heat in the cold box, and ${num(w)} goes into the load.`,
          `So the share that becomes work is ${num(w)}/${num(total)} = ${num(w / total)}.`,
          `Of ${num(Q)} J that's ${num(W)} J. A step back returns the heat and the work in the same proportion, so it doesn't change the share.`,
        ],
        sense: `That's less than Carnot's share, ${num(1 - T2 / T1)}. A wheel that really gets somewhere pays for it with a smaller share.`,
        // Another way: let the steps go one by one, and add up the heat and the work.
        proof: () => { let [heat, work] = [0, 0]; for (let i = 0; i < 1000; i++) { heat += e + w; work += w; if (i % 3 === 0) { heat -= e + w; work -= w; } } return (work / heat) * Q; },
      };
    }
    const W = r.pick([20, 30, 40, 50, 60, 100, 120, 150, 200, 300, 500, 600]), cold = (W * T2) / (T1 - T2), warm = cold + W;
    return {
      question: `A great many tiny ratchets have vanes at ${T1} K and catches at ${T2} K. Their loads are just barely heavier than the heaviest they can hold, so they sink slowly. In all, the sinking loads give up ${W} J. How much heat does that carry out of the cold box, at best?`,
      right: { value: cold, why: `For each step ε/w = T₂/(T₁ − T₂) = ${T2}/${T1 - T2}. So the cold box loses ${num(T2 / (T1 - T2))} times as much as the loads give, which is ${num(cold)} J.` },
      wrong: [
        { value: warm, why: `That's the heat that arrives in the hot box. ${W} J of it comes from the loads, and only the rest from the cold box.`, mistake: "stopped-early", work: [`${W} × ${T1} / ${T1 - T2} = ${num(warm)} J`] },
        { value: W, why: "The loads don't turn into cold. They only drive the machine, and how much heat it moves depends on the two temperatures.", mistake: "one-part", work: [`${W} J in, ${W} J out`] },
        { value: (W * (T1 - T2)) / T2, why: "You have the ratio upside down. A smaller step in temperature lets the machine carry more heat, not less.", mistake: "wrong-box", work: [`${W} × ${T1 - T2} / ${T2} = ${num((W * (T1 - T2)) / T2)} J`] },
      ],
      typed: { unit: "J", hint: "In a step back the catch takes ε out of the cold box, and the load gives w. How large is ε compared with w at the balance?" },
      solution: [
        "In a step back, the catch hops up with an energy ε from the cold box, the load gives w, and ε + w arrives at the hot vanes.",
        `At the balance (ε + w)/${T1} = ε/${T2}. So ε is to w as ${T2} is to ${T1} − ${T2} = ${T1 - T2}.`,
        `So for each joule from the loads, the cold box gives up ${T2}/${T1 - T2} of a joule, and that's the same in every step.`,
        `The loads give ${W} J in all, so the cold box loses ${W} × ${T2} / ${T1 - T2} = ${num(cold)} J.`,
      ],
      sense: "That's the rule of the perfect refrigerator. The closer the two temperatures are, the more heat it carries for the same work.",
      proof: () => solve((x) => Math.exp((-0.01 * x) / T2) - Math.exp((-0.01 * (x + W)) / T1), 0, 100000),
    };
  },
};

const CARDS = ["ace", "2", "3", "4", "5", "6", "7", "8", "9", "10", "jack", "queen", "king"] as const;

const orderlyPast: Idea = {
  id: "orderly-past", name: "Order comes from the past", concept: true,
  spot: "Where does the order of something come from? Why is the past different from the future? What does the Sun give us? Could it all be luck?",
  teach: [
    "Wind up a toy car and it runs for a while. When it has run down, all its energy is still there, as warmth in the room, but the car won't go again until somebody winds it up. The world is like that. Whatever goes one way, whether it's a fire, a plant or a thought, uses up order that was there before.",
    "Follow the order in a loaf of bread backward: flour, grain, a field, sunlight. The Earth sends out as much energy as it gets. But it gets that energy from a very hot Sun, in a few large lumps, and sends it off as cool heat rays, in some 20 times as many small ones. That difference is what winds us up.",
    "What about the Sun? It fell together from a thin cloud, and the cloud came from the early universe, which was spread out very evenly. For things that pull on each other, spread out evenly is the neat state and lumps are the mess. So the world was wound up at the beginning.",
    "Could that have been luck? Luck would be stingy. It would give us just the order we've seen so far, and nothing beyond it. But every new telescope finds more of the same order. So the past really was orderly, and nobody knows why.",
  ],
  see: {
    demo: { plot: "hopping" },
    guess: "Take 400 atoms and run the film backward. Cover the right half of the graph with your hand and look only at the left half. Can you tell from this part alone that the film is running backward? Then take your hand away.",
    saw: "The left half only trembles around one half, between 0.45 and 0.56. It looks the same both ways, and nobody could tell the direction. Only on the right, where the line climbs to the top, does the film give itself away. You can see the direction near the orderly moment and nowhere else.",
  },
  plan: [
    "Ask where the order was before. Something orderly must have been used up.",
    "Follow the energy too, and note the temperature at which it comes and goes. The amount alone tells you nothing.",
    "Look at everything together. If something gets more orderly here, something else pays for it.",
    "If somebody says it was luck, ask what luck would predict for the next thing you look at.",
  ],
  say: {
    ask: "The laws are the same both ways. So why do we remember yesterday and not tomorrow?",
    points: ["A memory is a trace that something left behind", "A trace needs something orderly first, like a blank page", "The past was more orderly than the present", "So traces tell us about the side of time with more order"],
    model: "A memory is a trace, like a footprint. To get a footprint you first need smooth sand, something orderly that an event can leave its mark on. The world was more orderly in the past than it is now, so there are traces of the past. There are none of tomorrow, because on that side there's less order, not more. The laws alone wouldn't make this difference.",
  },
  step: "Where does our order come from?",
  before: { lesson: "laws-of-thermodynamics", what: "that the total entropy never shrinks, and how one thing can still get more orderly if something else pays for it" },
  make: fromCases({
    1: [
      (r): Case => {
        const who = r.pick(["A forest", "The whole Earth", "A green meadow", "The sea with everything that lives in it"]), kid = r.pick(PEOPLE);
        return {
          question: `Over the years, ${who.charAt(0).toLowerCase()}${who.slice(1)} gives off just as much energy as it gets from the Sun. ${kid} asks what sunlight is good for, then. What do you answer?`,
          right: ["Its energy comes with little entropy and leaves with much", "The light comes in from about 5,800 K, and the heat rays leave at about 250 K. What we gain is the difference in entropy."],
          wrong: [
            ["More energy comes in than goes out, and life uses up the rest", "Then it would get hotter and hotter. Energy doesn't get used up. As much leaves as arrives.", "energy-is-the-gain"],
            ["It's good for nothing, because in and out are equal", "The amounts are equal, but the temperatures aren't. The same joule carries far more entropy when it leaves.", "one-part"],
          ],
          solution: ["The energy is balanced: as much leaves as arrives.", "Entropy is energy divided by temperature. A joule at 5,800 K brings little, and the same joule at 250 K takes away about 23 times as much.", "So each joule carries off more entropy than it brought, and something here can get more orderly by that amount."],
          sense: "For each lump of sunlight that comes in, about 20 weaker lumps of heat leave.",
          because: "Look at a plant at night. No light comes in, so it can't build any sugar. It lives on what it built by day and gives off heat the whole time. Keep it in the dark for weeks, and it falls apart.",
        };
      },
      (r): Case => {
        const [event, reason, wrongSide, brief] = r.pick([
          ["Water in the freezer turns into ice, and ice is more orderly than water", "the refrigerator gives off more entropy to the kitchen than the ice loses", "the ice", "the kitchen gains more entropy"],
          ["A seed grows into a tree, and the air and water in it become more orderly", "the sunlight it uses leaves as heat with far more entropy", "the tree", "its heat carries off more entropy"],
          ["A child tidies a room, and everything is in its place again", "the child's body burns food and gives off heat the whole time", "the room", "the child gives off heat"],
          ["Salt crystals grow in a drying drop, and their atoms line up in neat rows", "the water that evaporates gains far more entropy than the crystals lose", "the crystals", "the vapor gains more entropy"],
          ["A bird builds a neat nest out of twigs that were lying around", "the bird burns its food and warms the air around it", "the nest", "the bird warms the air around it"],
        ] as const);
        return {
          question: `${event}. Does that break the rule that disorder grows?`,
          right: [`No, because ${brief}`, "The rule is about everything together. One part can get more orderly if another part pays for it."],
          wrong: [
            ["Yes, because here order came out of disorder", `You only looked at ${wrongSide}. Count everything that takes part, and disorder has grown.`, "one-part"],
            ["No, because the energy stayed the same", "It did, but that doesn't settle anything. The energy would stay the same even if the rule were broken.", "energy-is-the-gain"],
          ],
          solution: ["The rule is about everything that takes part, all together.", `Here one part gets more orderly: ${wrongSide}.`, `Now look for the rest: ${reason}.`, "Add it all up, and the entropy has grown."],
          sense: "If you find order that seems to come from nowhere, you haven't looked far enough yet.",
          because: `Shut the whole thing in a perfectly closed box, with nothing going in or out. After a while it all comes to an end, and ${wrongSide === "the crystals" ? "nothing new grows" : "no new order is made"}.`,
        };
      },
      (r): Case => {
        const [trace, page, event] = r.pick([["footprints in the snow", "smooth snow", "somebody walked there"], ["a scratch in new paint", "smooth paint", "something sharp scraped across it"], ["a note in a notebook", "a blank page", "somebody wrote something down"], ["a picture on a film", "a film that was not yet exposed", "light fell on it"], ["tire tracks in fresh sand", "smooth sand", "a car drove by"]] as const);
        return {
          question: `${capital(trace)} can tell you what happened yesterday. Nothing like that tells you about tomorrow. Why?`,
          right: ["Something orderly was there before, and the event marked it", `A trace needs order that was already there, in this case ${page}. That's why traces only tell you about the side with more order, the past.`],
          wrong: [
            ["The basic laws only let causes work forward in time", "The basic laws are the same both ways. The difference is in the state of the world, not in the laws.", "law-forbids"],
            ["Such marks come by chance just as easily before the event as after it", "Then you could never trust a trace. For marks like that, countless atoms would have to fall into place by accident.", "lucky-accident"],
          ],
          solution: [`Before the event there was ${page}. That's an orderly state.`, `Then ${event}. Part of the order is gone, and in its place there's a mark.`, "So a trace needs two things: order before it, and an event.", "Toward the future there's less order, not more, so there's nothing on which tomorrow could already have left its mark."],
          sense: "Your memory works the same way. That's why you know yesterday and not tomorrow.",
          because: `On ${page.replace("smooth", "messed-up").replace("a blank", "a scribbled").replace("a film that was not yet exposed", "a film that was already full")} you can hardly read anything. Once the order is used up, nothing can leave a trace anymore.`,
        };
      },
    ],
    2: [
      (r): Case => {
        const i = r.int(0, 8), run = CARDS.slice(i, i + 4), next = CARDS[i + 4], other = r.pick(CARDS.filter((_, j) => j < i || j > i + 4));
        return {
          question: `You shuffle a deck of 52 cards well and turn over four: ${run.join(", ")}. By pure luck they're in a row. What about the fifth card?`,
          right: [`1 time in 12 it's ${an(next)}, just as often as ${an(other)}`, `Four of the 48 cards left are ${next}s, and four are ${other}s. The luck covers only the cards you've seen.`],
          wrong: [
            [`It's very likely ${an(next)}, because the row goes on`, "The deck knows nothing about the row. If the first four came up by luck, the fifth is still open.", "lucky-accident"],
            [`It can hardly be ${an(next)}, because the luck is used up`, "Luck doesn't get used up. The cards that are left don't remember what came before.", "averages-exactly"],
          ],
          solution: ["52 − 4 = 48 cards are left, in an order nobody knows.", `Four of them are ${next}s: 4 in 48 is 1 in 12.`, `Four of them are ${other}s, so that has the same chance.`, "An accident reaches as far as you've looked, and no farther."],
          sense: "If the row does go on, card after card, you should stop believing that the deck was shuffled.",
          because: "Do it many times and keep only the cases that begin with this row. In those cases, the fifth card shows every value equally often, except the four values that have already come up once.",
        };
      },
      (r): Case => {
        const [thing, seen, more] = r.pick([["a deck of cards", "the first 10 cards come out in perfect order", "the next 10 as well"], ["a box of dice", "the first 10 dice all show a six", "the next 10 as well"], ["a pile of coins on the floor", "the first 20 coins you look at all show heads", "the next 20 as well"], ["a stack of loose pages", "the first 10 pages are in the right order", "the next 10 as well"]] as const), who = r.pick(PEOPLE);
        return {
          question: `${who} says that ${thing} was thoroughly mixed up. But ${seen}, and then ${more}. What should you conclude?`,
          right: ["It was never mixed up. The order was there from the start", "Luck would have ended where your look ended. If the order goes on wherever you look, it's no accident."],
          wrong: [
            ["It was a big piece of luck, and things like that happen", "Luck has to pay again for every piece. If the first ones were luck, the next ones could have been anything at all.", "lucky-accident"],
            ["The pieces must attract each other when they're in order", "It doesn't take a pull, and there isn't one. They were never mixed.", "pull-behind-it"],
          ],
          solution: ["Suppose it was luck. Then the order reaches no farther than it has to, just up to where you've looked.", "So the next pieces should show no order at all.", "They do show it, so it wasn't luck.", "We reason about the universe the same way: every new telescope finds the same order again."],
          sense: "In daily life you'd think of that right away. Nobody believes in 20 sixes in a row by chance.",
          because: "Compare the two stories in numbers. \"Never mixed\" predicts the next pieces with certainty. \"Luck\" gives them a chance of less than one in a million. Every time the first story turns out right again, it wins.",
        };
      },
      (r): Case => {
        const [cloud, lump] = r.pick([["A thin, even cloud of gas in space", "a glowing star"], ["A thin, even cloud of dust around a young star", "a few hot planets"], ["A thin, even gas that filled the early universe", "stars and galaxies"]] as const);
        return {
          question: `A gas in a box spreads out evenly. ${cloud} does the opposite: it falls together into ${lump}. Did the rule that disorder grows fail?`,
          right: ["No, because the hot lump and its light hold more disorder", "The atoms have fewer places to be but far more speeds, and the light has no end of places to go."],
          wrong: [
            ["Yes, because a lump is more orderly than an even gas", "You only counted the places of the atoms. Count their speeds and the light as well, and the lumps have far more ways.", "one-part"],
            ["No, because a lump has less energy than a cloud", "The total energy is the same, because whatever the lump lost has left as light. But energy doesn't decide this. The number of ways does.", "energy-is-the-gain"],
          ],
          solution: ["Falling together takes away places, but it speeds the atoms up, so they gain ways to move.", "The hot lump glows, and its light spreads through the whole sky, which adds an enormous number of new ways.", "Add it all up, and there are far more ways than before.", "So for things that pull on each other over large distances, smooth is the neat state and lumps are the mixed one."],
          sense: "That's why the even gas of the early universe was in a state of very high order, although it looks like the opposite.",
          because: "Try running it backward. All the light would have to come back from everywhere and drive the lump apart again. That takes the same perfect aim as an egg putting itself back together.",
        };
      },
      (r): Case => {
        const what = r.pick(["The air in a hall at 20 °C", "The water of a lake at 15 °C", "The ground under a town at 10 °C"]), who = r.pick(PEOPLE);
        return {
          question: `${what} holds a huge amount of energy. A lump of burning coal holds far less. Why can ${who} run an engine on the coal but not on the other?`,
          right: ["The coal is hotter than its surroundings, and the other isn't", "You can only turn a difference in temperature into work. Where everything is equally warm, the order is used up."],
          wrong: [
            ["The coal has the better kind of energy, and the engine uses it up", "The energy doesn't get used up. Afterward all of it is in the surroundings. What's gone is the difference in temperature.", "energy-is-the-gain"],
            ["A law forbids taking heat out of cool things", "Every refrigerator does it. But that takes work instead of giving any.", "law-forbids"],
          ],
          solution: ["An engine takes in heat at a high temperature and gives some of it off at a low one.", "The share that can become work is at most 1 − T₂/T₁.", "For the coal, T₁ is far above T₂. For the other, the two are equal, and the share is zero.", "The order in the coal is old sunlight. In the lukewarm thing, the order was used up long ago."],
          sense: "That's why nobody pays for lukewarm air, even though it's full of energy.",
          because: "Suppose everything around it were at −30 °C. Suddenly it could run an engine, with the same energy as before. So what counts is the difference, not the amount.",
        };
      },
    ],
    3: [
      (r): Case => {
        const who = r.pick(["trees", "algae", "grass", "wheat"]);
        return {
          question: `Imagine that the whole sky glowed evenly at 255 K, as warm as the Earth looks from outside, and that the Earth got just as much energy from it as it now gets from the Sun. Could ${who} grow?`,
          right: ["No, because the energy would come and go at one temperature", "Growing means making order, and something has to pay for it. Here there would be nothing to pay with."],
          wrong: [
            ["Yes, because the amount of energy would be the same", "It is the same. But a joule that comes in at 255 K brings as much entropy as it takes away.", "energy-is-the-gain"],
            ["Yes, but only in the warm places, where more of this light arrives", "It would arrive evenly from everywhere, and everything would settle at 255 K. There wouldn't be any warm places.", "one-part"],
          ],
          solution: ["With a sky like that, everything on the Earth would soon be at 255 K.", "A joule would bring 1/255 = 0.0039 J/K of entropy and take away 0.0039 J/K when it leaves.", "As things are, it brings only 1/5,800 = 0.00017 J/K. Plants live on the difference.", "Without it nothing could get more orderly. It would be the ratchet at one temperature again."],
          sense: "So what keeps us going is a small hot Sun in a large dark sky, not the amount of energy.",
          because: "Light at one temperature is in balance with matter at the same temperature. For each molecule it builds up, it breaks one down just as often. So on average nothing ever gets built.",
        };
      },
      (r): Case => {
        const [state, start, end] = r.pick([["a glass of water with a half-melted ice cube in it", "a larger ice cube", "a glass of water without ice"], ["a cup of coffee with a cloud of milk that is half spread out", "a small drop of milk", "evenly mixed coffee"], ["a room with a puff of perfume that has spread through half of it", "all the perfume near the bottle", "perfume all over the room"]] as const);
        return {
          question: `You only get to see one moment: ${state}. You know the basic laws and how to count ways, and nothing else. What would the counting alone say about ten minutes earlier?`,
          right: [`Most likely ${end}, just as for ten minutes later`, "The laws are the same both ways, so the count is too. It gives the wrong answer, which shows that a fact about the past is missing."],
          wrong: [
            [`Most likely ${start}, because there was less disorder then`, "That's true, but you know it from experience. The laws and the counting can't tell before from after.", "law-forbids"],
            ["Nothing at all, because counting only works toward the future", "The count doesn't ask which way time runs. Most motions that pass through this moment come from disorder and go back to it.", "one-part"],
          ],
          solution: ["Of all the motions that pass through this moment, most lead to more disorder a little later.", "The laws are the same both ways, so most of them also come from more disorder a little earlier.", `So the counting alone says the same for ten minutes earlier as for ten minutes later: ${end}. This moment would then be a rare accident.`, `Experience says otherwise: ${start}. So we have to add one thing to the laws, that the past was orderly.`],
          sense: "This is the deepest point of the lesson. The arrow isn't in the laws. It's in how the world began.",
          because: "Look at the graph of the hopping atoms with only a few atoms. Now and then the line climbs a bit by accident. It goes down on both sides of that small peak, before it and after it.",
        };
      },
      (r): Case => {
        const [find, whole, next] = r.pick([["a coin with the head of a king on it", "a whole kingdom with a king, a mint and thousands of coins", "the next coin you dig up could show anything at all"], ["the bone of a huge animal in a rock", "a whole world of such animals", "the next bone would fit no animal at all"], ["a clay tablet with writing on it", "a whole town with people who could write", "the next tablet would be covered with meaningless scratches"], ["a stone wheel", "a whole village of people who drove carts", "the next piece would belong to nothing"]] as const);
        return {
          question: `You find ${find}. Suppose somebody claims that all order came about by accident. What would the most likely story be then?`,
          right: ["This one thing came together by luck, and nothing else ever existed", `One small thing by accident is far more likely than ${whole}. So ${next}.`],
          wrong: [
            [`There was ${whole}, because that explains the find best`, "That's the true story. But by accident it's vastly less likely, because far more atoms would have to fall into place.", "lucky-accident"],
            ["None at all, because the laws of motion forbid such accidents", "They don't forbid anything like that. Such accidents are only hopelessly rare.", "law-forbids"],
          ],
          solution: ["Luck has to pay for every atom that falls into place.", `For one thing alone, that's already hopelessly rare. For ${whole}, it's far, far rarer.`, `So with pure luck you should expect only the one find, and ${next}.`, "But finds keep fitting together. So the past was orderly, and that's why we can trust traces."],
          sense: "Everybody who digs for old things bets on an orderly past, and they keep winning.",
          because: "Count in halves. Say one find takes a thousand lucky halves and the whole world around it takes a million. Then the lone find is more likely by a factor of 2 multiplied by itself 999,000 times.",
        };
      },
      (r): Case => {
        const tool = r.pick(["a larger telescope", "a telescope in space", "a telescope for heat rays", "a telescope for radio waves"]), who = r.pick(PEOPLE);
        return {
          question: `${who} thinks the universe is old and mixed, and we live in a rare patch of order that came about by accident. Now ${tool} looks at a part of the sky nobody has seen before. If ${who} is right, what should it find?`,
          right: ["Disorder, because an accident reaches no farther than it must", "Every extra star makes the accident far rarer. So the likeliest accident is the smallest one that still has us in it."],
          wrong: [
            ["More stars and galaxies, because the same laws hold everywhere", "They do hold everywhere. But they don't make order by themselves, so there'd be no reason to expect it there.", "law-forbids"],
            ["More stars and galaxies, because the lucky patch may well be large", "It could be, but a large one is vastly rarer than a small one. By far the most lucky patches are as small as possible.", "lucky-accident"],
          ],
          solution: ["Small accidents are far more likely than large ones.", "One Sun and one Earth would be enough for us to be here. All the other stars would be extra luck, paid for again and again.", "So this idea predicts disorder wherever nobody has looked yet.", "But every new telescope finds the same order. So the idea is wrong, and the universe really did begin in an orderly state."],
          sense: "It's the shuffled deck again: card after card comes up in the right order.",
          because: "Say you hear one clear word in the crackle of an old radio. If it was an accident, more crackle follows. If a whole speech follows, there was a speaker.",
        };
      },
    ],
  }),
};

const ideas: Idea[] = [filmBackward, chanceOfOrder, mixingWins, countPatterns, entropyOfWays, oneTemperature, ratchetNumbers, orderlyPast];

export const coach: LessonCoach = {
  lesson: "arrow-of-time", mistakes, ideas,
  questions: {
    // Here are three films, each run backward. In which one would you notice?
    r23cx4: {
      idea: "film-backward", level: 2,
      options: [{ mistake: "unusual-not-impossible", work: ["The planet orbits the wrong way", "So the film must be running backward"] }, { mistake: "unusual-not-impossible", work: ["The ball flies the other way", "So the film must be running backward"] }, null],
      solution: [
        "Reverse the velocities in each film, and ask whether somebody could have started the motion like that.",
        "The planet orbits the other way. The star pulls just as hard at each place, so this orbit is allowed too.",
        "The ball bounces from wall to wall, and a springy bounce looks the same backward as forward.",
        "The ball in the grass hands its motion to countless atoms and stops. Backward, all these atoms would have to push it at the same moment and in the same direction.",
        "No law forbids that. But nobody has ever seen it, so here you'd notice at once.",
      ],
      sense: "In the first two films only one body moves. In the third a crowd takes part, and that makes the difference.",
    },
    // Four atoms bounce about in a box. What is the chance, in percent, that all are in the left half?
    "1pemk71": {
      idea: "chance-of-order", level: 1,
      typed: [
        { value: 12.5, why: "You counted 2 ways for each atom and added them up to 8. But each way of one atom goes with each way of the others: 2 × 2 × 2 × 2 = 16.", mistake: "ways-add", work: ["4 × 2 = 8", "1 in 8 is 12.5 percent"] },
        { value: 50, why: "That's the chance for one atom. All four have to be there at the same moment.", mistake: "one-part", work: ["½ is 50 percent"] },
        { value: 0.0625, why: "That's the chance as a plain number, and it's right. In percent it's a hundred times as much.", mistake: "stopped-early", work: ["½ × ½ × ½ × ½ = 0.0625"] },
        { value: 16, why: "That's the number of ways. Only 1 of the 16 has all the atoms on the left.", mistake: "stopped-early", work: ["2 × 2 × 2 × 2 = 16"] },
      ],
      solution: [
        "The first atom is on the left half of the time.",
        "In half of those cases the second one is there too. That's ½ × ½ = ¼ of the time.",
        "The third and the fourth each cut it in half again: ⅛, and then 1/16.",
        "1/16 = 0.0625, which is 6.25 percent.",
      ],
      sense: "Toss four coins and you get all heads about once in 16 throws. It's the same count.",
    },
    // The mixing of milk and coffee goes only one way. Why?
    "1jywtvl": {
      idea: "mixing-wins", level: 2,
      options: [null, { mistake: "law-forbids", work: ["Nobody ever sees it unmix", "So the laws of the collisions must forbid it"] }, { mistake: "pull-behind-it", work: ["The milk goes into the coffee", "So the coffee must be pulling it in"] }],
      solution: [
        "Follow one collision. Two molecules come in and two go out, and the backward collision is allowed too.",
        "So no single step has a direction, and no law picks a side.",
        "Now count. There are few ways for the milk to be together in a drop and far more for it to be spread out.",
        "The molecules wander through all these ways at random, so practically every time you look, they're in one of the many mixed ones.",
        "There are motions that lead back to a drop, but they're so rare that you never run into one by chance.",
      ],
      sense: "If a pull were the reason, two gases that hardly notice each other wouldn't mix. But they do.",
    },
    // 1,000 ways in one box, 100 in the other. What happens to the ways and to the entropies?
    "1xksr8r": {
      idea: "entropy-of-ways", level: 1,
      options: [{ mistake: "ways-add", work: ["1,000 + 100 = 1,100 ways"] }, null, { mistake: "log-evenly", work: ["1,000 × 100 ways", "So ln 1,000 × ln 100 for the entropy as well"] }],
      solution: [
        "Pick one way for the second box. It goes with each of the 1,000 ways of the first.",
        "The second box has 100 ways, so together there are 100 × 1,000 = 100,000 ways. The ways multiply.",
        "The entropy is k times the logarithm of the ways: ln 1,000 = 6.91 and ln 100 = 4.61.",
        "ln 100,000 = 11.51, which is 6.91 + 4.61 apart from rounding. The entropies add.",
      ],
      sense: "It has to be like that. Two equal boxes have twice the entropy of one, just as they have twice the energy.",
    },
    // Eight places, 4 red and 4 blue balls. How many different patterns?
    npzzmy: {
      idea: "count-patterns", level: 2,
      typed: [
        { value: 1680, why: "You filled the places one after the other. But the red balls look alike, so each pattern was counted 4 × 3 × 2 × 1 = 24 times.", mistake: "order-counted", work: ["8 × 7 × 6 × 5 = 1,680"] },
        { value: 256, why: "You let every place choose its color freely. But there are exactly 4 red balls, and most of these 256 patterns have more or fewer.", mistake: "every-place-free", work: ["2 multiplied by itself 8 times is 256"] },
        { value: 420, why: "You divided by 4, the number of red balls. But you can place 4 balls in 24 orders, not 4.", mistake: "order-counted", work: ["8 × 7 × 6 × 5 = 1,680", "1,680 / 4 = 420"] },
        { value: 24, why: "That's the number of orders for four equal balls. It's what you have to divide by.", mistake: "stopped-early", work: ["4 × 3 × 2 × 1 = 24"] },
      ],
      solution: [
        "Choose places only for the red balls. The blue ones fill whatever is left, in one way.",
        "The first red ball has 8 places to choose from, the next one 7, then 6, then 5: 8 × 7 × 6 × 5 = 1,680.",
        "The red balls look alike. Four of them can go into the same four places in 4 × 3 × 2 × 1 = 24 orders, so each pattern was counted 24 times.",
        "1,680 / 24 = 70 patterns.",
      ],
      sense: "With 4 places it was 6 patterns, with 6 places 20, and now it's 70. Only one of them is ever the neat one, so it keeps getting rarer.",
    },
    // Why can't the tiny ratchet do work out of heat that is all at one temperature?
    gu5aly: {
      idea: "one-temperature", level: 2,
      options: [{ mistake: "better-parts", work: ["A ratchet holds if it's well made", "So the trouble must be that nobody can build it so small"] }, { mistake: "averages-exactly", work: ["The hits from both sides are equal on average", "So they cancel at every moment"] }, null],
      solution: [
        "The axle does jiggle, because at any moment a few more molecules hit from one side than from the other.",
        "For a step forward, the vanes need the energy ε to lift the catch over a tooth. The chance of that is e^(−ε/(k T)).",
        "But the catch is at the same temperature. It gets the energy ε by itself just as often, hops up, and lets the wheel slip back.",
        "So steps forward and steps back come equally often, and the wheel gets nowhere.",
        "If you cool the catch, it holds. But then you have a hot side and a cold side, and it's an ordinary engine.",
      ],
      sense: "It has to come out like this. Otherwise the heat of the room could lift weights all by itself.",
    },
    // Vanes at 400 K, catch at 300 K, ε = 6. How much work w at most?
    x8gs56: {
      idea: "ratchet-numbers", level: 1,
      typed: [
        { value: 8, why: "8 is what the vanes pay in one step, 6 + w. Of that, 6 goes into the catch.", mistake: "stopped-early", work: ["400 × 6 / 300 = 8"] },
        { value: 1.5, why: "You took a quarter of the 6. A quarter is the right share, but it's a share of everything the vanes pay, 6 + w.", mistake: "one-part", work: ["1 − 300/400 = 0.25", "0.25 × 6 = 1.5"] },
        { value: 4.5, why: "You swapped the temperatures. Then the hot vanes would pay less than the 6 units that the catch alone needs.", mistake: "wrong-box", work: ["300 × 6 / 400 = 4.5"] },
        { value: 6, why: "That would be true if the vanes were twice as hot as the catch. They're only 4/3 times as hot.", mistake: "one-part", work: ["w = ε = 6"] },
      ],
      solution: [
        "For a step forward, the vanes at 400 K pay 6 for the catch and w for the load.",
        "For a step back, the catch at 300 K pays 6 to hop up by itself.",
        "At the heaviest load both come equally often, so the exponents are equal: (6 + w)/400 = 6/300 = 0.02.",
        "Multiply by 400: 6 + w = 8. So w = 2 units.",
      ],
      sense: "2 of the 8 units become work, which is a quarter. Carnot's limit between 400 K and 300 K is 1 − 300/400, also a quarter.",
    },
    // A load makes e^(−w/(k T)) = 1/5, the same force as a push makes it 5. How many times faster?
    i5psdo: {
      idea: "ratchet-numbers", level: 2,
      typed: [
        { value: 25, why: "You compared 5 with 1/5. But those are only the steps forward. In both cases you have to subtract the steps back, and that's the −1.", mistake: "one-part", work: ["5 / (1/5) = 25"] },
        { value: 4, why: "4 is the bracket for the push. Now compare it with the bracket for the load, 4/5.", mistake: "stopped-early", work: ["5 − 1 = 4"] },
        { value: 20, why: "You subtracted the steps back for the push, but not for the load. There the bracket is 1/5 − 1.", mistake: "one-part", work: ["5 − 1 = 4", "4 / (1/5) = 20"] },
        { value: 3.2, why: "You took the difference between the two speeds. How many times faster is a ratio.", mistake: "stopped-early", work: ["4 − 4/5 = 3.2"] },
      ],
      solution: [
        "The speed goes with the bracket e^(−w/(k T)) − 1. The first part stands for the steps forward, the −1 for the steps back.",
        "With the push: 5 − 1 = 4.",
        "With the load: 1/5 − 1 = −4/5. The minus sign says that it slips back.",
        "Compare the sizes: 4 divided by 4/5 is 5. So the wheel runs 5 times faster with the push.",
      ],
      sense: "The ratio is always the number itself. With twice the force it would be 5 × 5 = 25, and the wheel gets even more one-sided.",
    },
    // If disorder grows, the past must have been more ordered. Why was it?
    "1bn2ql": {
      idea: "orderly-past", level: 2,
      options: [{ mistake: "law-forbids", work: ["The past was more orderly", "So the laws must produce order when you go back in time"] }, null, { mistake: "lucky-accident", work: ["With enough time, everything happens once", "So our order can be such an accident"] }],
      solution: [
        "The laws are the same in both directions, so they don't make the past orderly by themselves.",
        "Could it be an accident? Then a small patch of order would be far more likely than a large one, and new telescopes should find disorder.",
        "Instead they find the same order everywhere, so it's no accident either.",
        "What's left is a fact about the beginning: the universe began in a very orderly state.",
        "Why it did is an open question. Once you have a start like that, growing disorder follows from the count.",
      ],
      sense: "Saying \"nobody knows\" isn't giving up here. It says exactly which part we understand and which part we don't.",
    },
  },
};
