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
    id: "law-forbids", habit: "cause", name: "Put the direction into the laws",
    thinking: "Something always goes one way, so there seems to be a law that orders it or forbids the way back. You put the direction into the basic laws themselves, which is where one looks for the reason of anything so reliable.",
    why: [
      "Throw ten coins on a table. You will hardly ever see ten heads. Is there a law against it? No. Each coin falls as it likes. But there are 1,024 ways for ten coins to lie, and only one of them is all heads.",
      "An egg that joins together again is the same case with vastly more coins. Every atom in it would do something that the laws allow. What is missing is not the permission. It is the numbers.",
    ],
    fix: "Ask first whether a single step may run backward. It nearly always may. Then count the ways of the whole crowd.",
    always: "First ask what one atom may do. Then count the ways for the crowd.",
  },
  {
    id: "film-turns-force", habit: "direction", name: "Turned the force around as well",
    thinking: "In a backward film everything runs the other way. So it feels right to turn around whatever has an arrow: the velocity, and the pull and the acceleration along with it.",
    why: [
      "Throw a ball up and catch it. Film that and run the film backward: you see a ball thrown up and caught. In both films the path bends down toward the ground. If gravity had turned around too, the ball in the backward film would shoot off into the sky.",
      "In numbers: falling at 10, then 20, then 30 m/s is a change of 10 m/s downward in each second. Backward it goes up at 30, then 20, then 10 m/s. That is again a change of 10 m/s downward in each second.",
    ],
    fix: "Turn the velocities around and the order of the pictures, and nothing else. The pull at each place stays what it was.",
    always: "Backward film: flip the velocities, keep the pulls.",
  },
  {
    id: "unusual-not-impossible", habit: "everyday", name: "Took unusual for impossible",
    thinking: "The backward film shows something that differs from what you are used to: it goes around the other way, or from right to left. So it looks like a trick film.",
    why: [
      "Most large moons go around their planets in the direction in which the planet spins. Triton, the large moon of Neptune, goes the other way around. Gravity holds it just as well.",
      "Watch a game of pool in a mirror. Left and right have changed places, and still you see nothing that could not be a real game. What you are used to is one thing. What somebody could have started is another.",
    ],
    fix: "Do not ask whether you have seen it before. Ask whether somebody could start just this motion, with nothing but one good push.",
    always: "Ask whether somebody could have started it that way.",
  },
  {
    id: "pull-behind-it", habit: "cause", name: "Looked for a pull behind it",
    thinking: "Things go one way and stay there, so it seems that something draws them: an attraction, a push from outside, or a wish of nature to mix.",
    why: [
      "Pour black beans on top of white ones in a jar and shake it. A minute later they are mixed. Beans do not attract each other, and your hand does not know the colors. There are just far more ways for the beans to lie mixed than to lie in two layers.",
      "Helium and neon hardly pull on each other at all. Take out the wall between them, and they mix as surely as milk and coffee.",
    ],
    fix: "Try to do without any pull: let everything move at random and count the ways. If the result comes out by itself, no pull is needed.",
    always: "Before you look for a pull, count the ways.",
  },
  {
    id: "neat-is-rarer", habit: "names", name: "Took one arrangement for a whole kind",
    thinking: "The neat arrangement looks special, and the mixed one looks like any other. So the two seem to have different chances of their own.",
    why: [
      "Deal five cards, one after the other. Ace, king, queen, jack and ten of hearts, in just this order, would amaze you. But the five cards that you do get, in their order, are exactly as rare: 1 in about 300 million.",
      "The difference is in the names. \"Mixed\" is a name for nearly all hands together. \"Ace to ten of hearts in order\" is the name of a single one.",
    ],
    fix: "Compare like with like: one exact arrangement with another exact one, or one kind with another kind.",
    always: "Each exact arrangement is equally likely. Kinds differ in how many they hold.",
  },
  {
    id: "ways-add", habit: "adding", name: "Added where the ways multiply",
    thinking: "There are more atoms, more dice or more boxes, so you added something for each of them. For weights, lengths and prices that would be right.",
    why: [
      "Take 3 shirts and 4 pairs of trousers. You can dress in 12 ways, not in 7, because each shirt goes with each pair of trousers.",
      "Chances work the same way. In half of all throws the first coin shows heads. In half of those the second one does too. That is a quarter of all throws. If you added the halves, two heads in a row would be certain.",
    ],
    fix: "Take one way of the first thing and ask how many ways the second one still has. Then do the same for the next way of the first.",
    always: "Each way of one goes with each way of the other: multiply.",
  },
  {
    id: "one-part", habit: "part", name: "Counted only a part",
    thinking: "One thing stood out, and you worked with that: one atom, one gas, the steps one way, or the place where things get neater. The other part is quieter and easy to miss.",
    why: [
      "A shop takes in 500 dollars a day. Is it doing well? You cannot tell before you know what goes out. With steps it is the same. 100 steps forward say nothing until you know how many go back.",
      "Or look at the freezer. The water in it gets more orderly, and that seems to break the rule. Then put your hand on the warm back of the refrigerator. There is the other part.",
    ],
    fix: "Write down everything that takes part, and everything that runs the other way. Only then put them together.",
    always: "Ask each time: what goes the other way, and who else takes part?",
  },
  {
    id: "order-counted", habit: "names", name: "Counted the same pattern many times",
    thinking: "You counted the ways to put the things in, one after the other. That is a correct count of something. But it tells apart what looks exactly alike in the end, and this has not been taken out, or not completely.",
    why: [
      "Choose 2 of 3 friends for a trip: Ana and Ben, Ana and Cem, or Ben and Cem. That is 3 choices. If you count 3 for the first and 2 for the second, you get 6, because \"Ana, then Ben\" and \"Ben, then Ana\" are counted as two.",
      "With 4 equal balls it is worse. Any of the 4 could have gone in first, any of the other 3 next, and so on. So each pattern is counted 4 × 3 × 2 × 1 = 24 times.",
    ],
    fix: "Count the ways to fill the places one after the other. Then divide by the number of orders in which equal things could have gone in.",
    always: "Equal things: divide by all their orders, 3 × 2 × 1 for three of them.",
  },
  {
    id: "every-place-free", habit: "limits", name: "Let every place choose freely",
    thinking: "Every place can be one or the other, so you multiplied a factor for each place. That is right when each place may choose for itself, like atoms that fly left or right.",
    why: [
      "Take 2 places. With a free choice there are 4 patterns: RR, RB, BR and BB. But if you have one red and one blue ball, only RB and BR can be made. For RR you would need a ball that you do not have.",
      "With 4 places there are 16 free patterns. Only 6 of them have exactly two reds.",
    ],
    fix: "Look at what is fixed. If the number of each color is given, choose the places for one color and let the other fill the rest.",
    always: "Ask first: is the number of each kind fixed or free?",
  },
  {
    id: "log-evenly", habit: "scaling", name: "Mixed up a number and its logarithm",
    thinking: "A number and its logarithm grow together, so it is tempting to treat them alike: so many times the one, so many times the other. Or to take one of them where the other belongs. For most pairs of things in daily life that works.",
    why: [
      "Count digits. 1,000 has four of them and 1,000,000 has seven. The number grew a thousandfold, and only three digits were added. The logarithm behaves like the number of digits: multiply the number, and you add to the logarithm.",
      "Two equal cups of tea have twice the entropy of one. If one cup has W ways, the two together have W × W, which is vastly more than 2 W.",
    ],
    fix: "Keep two columns, one for the numbers themselves, such as ways and chances, and one for their logarithms, such as entropies and exponents. In the first you multiply, in the second you add.",
    always: "Ways multiply, entropies add. ln leads from one to the other, and e^ leads back.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is true, and you need it on the way. It took some work to get there, so it feels like the answer.",
    why: [
      "All four atoms are on the left in 1 of 16 cases. Then 16 is the number of ways, 0.0625 is the share, and 6.25 is the percentage. All three are true, but a question asks for only one of them.",
      "It is the same with an engine. If the hot side gives 8 units and the catch takes 6 of them, the 8 is a true number too. But the load gets 2.",
    ],
    fix: "Say in words what your number is. Then compare that with the last sentence of the question.",
    always: "Name your number in words, then read the question once more.",
  },
  {
    id: "better-parts", habit: "everyday", name: "Trusted in better parts",
    thinking: "A ratchet in your hand holds, and so does a good valve. So if the tiny one fails, it seems to be a matter of workmanship: too small, too weak, or not well enough made.",
    why: [
      "Lifting the catch of a bicycle takes perhaps a thousandth of a joule. A jiggling molecule has about 4 × 10⁻²¹ joules to give. That is why you never see that catch hop. But for the same reason no molecule ever pushes that wheel forward.",
      "Build the tiny catch stiffer, and it hops less often. Then the vanes, which have to lift the same catch, also manage it less often, by exactly the same factor. Whatever you make it of, it is made of atoms, and at this temperature they jiggle.",
    ],
    fix: "Ask what your improvement does to the step forward and what it does to the step back. At one temperature it does the same to both.",
    always: "Everything at this temperature jiggles, and the catch too.",
  },
  {
    id: "wrong-box", habit: "viewpoint", name: "Used the temperature of the other box",
    thinking: "There are two temperatures and two steps, and all of it happens on one axle. So it is easy to put the wrong temperature under an energy.",
    why: [
      "Try an extreme case. Cool the catch almost to zero. Now it never hops by itself, so there are no steps back at all. That comes out only if the chance of a step back contains the temperature of the catch.",
      "Heat the vanes instead, and they lift the catch more often. So the chance of a step forward must contain the temperature of the vanes.",
    ],
    fix: "Ask who pays for the step. The energy comes out of one of the boxes, and the temperature under it is the temperature of that box.",
    always: "Who pays the energy? Take the temperature of that box.",
  },
  {
    id: "energy-is-the-gain", habit: "names", name: "Took energy for the thing that runs out",
    thinking: "We say that people, plants and engines use up energy. So it seems that energy is what runs out, and that wherever there is energy, something can be done with it.",
    why: [
      "The air of a room holds millions of joules, for its molecules fly at about 500 m/s. Yet it will never boil your tea. The flame of a small burner does it with far less, because it is hot and the pot is cold.",
      "Energy is never used up. After the tea has cooled, all of it is still there, in the air of the room. What is gone is the difference between hot and cold.",
    ],
    fix: "Follow the energy in and out, and note at which temperature it comes and goes. The same energy at a high temperature carries less entropy.",
    always: "Energy stays. What gets used up is the difference between hot and cold.",
  },
  {
    id: "lucky-accident", habit: "scaling", name: "Let luck do too much",
    thinking: "With enough time everything happens once. So luck seems able to explain any piece of order, however large it is.",
    why: [
      "Two sixes in a row come 1 time in 36. Ten sixes come 1 time in 60 million. Luck has to pay again for each piece, so a small accident is always vastly more likely than a large one.",
      "Say you find ten dice on a table, all showing sixes. If that was luck, the next die that you look at will show anything. If the next twenty show sixes as well, you stop believing in luck. Somebody has put them there.",
    ],
    fix: "Ask how many pieces had to fall into place, and halve the chance for each of them. Then ask what luck would predict for the piece that you have not looked at yet.",
    always: "Luck pays again for each piece. Small accidents beat large ones.",
  },
  {
    id: "averages-exactly", habit: "limits", name: "Took an average for an exact balance",
    thinking: "The two sides are equal on average, so everything seems to cancel at every moment, and nothing is left over.",
    why: [
      "Toss a coin ten times. Five heads is the most likely result, and still it comes only 1 time in 4. Mostly it is 4 or 6, or 3 or 7.",
      "A grain of dust in water is hit equally from all sides, on average. Under a microscope you see it tremble all the same, because at each moment the hits from one side are a few more.",
    ],
    fix: "Say \"equal on average\", and then ask how large the misses are. For few pieces they are large, for a crowd they are small beside the whole.",
    always: "Equal on average does not mean equal at every moment.",
  },
];

/** Processes whose backward film looks fine, and why. */
const EITHER_WAY = [
  ["the Moon going around the Earth", "It would go around the other way, and gravity holds it just as well."],
  ["two hard steel balls that meet and fly apart", "Two balls meet and fly apart again. Backward it is the same kind of clash."],
  ["a space probe flying past Mars on a bent path", "It flies the same bend from the other end. Nothing about that is odd."],
  ["a ball thrown up and coming down in a room without air", "It goes up getting slower and comes down getting faster, in both films."],
  ["a pendulum swinging three times", "To and fro becomes fro and to. In three swings nothing else can be seen."],
  ["a springy puck between two rails", "It bounces from rail to rail, and each bounce runs backward just as well."],
] as const;
/** Processes that give a backward film away, and what one would see. */
const ONE_WAY = [
  ["a drop of ink spreading in water", "The ink would gather itself into a drop. Countless molecules would all have to find the way back."],
  ["a candle burning down", "Smoke and light would stream into the flame, and the candle would grow. A huge crowd of molecules would have to work together."],
  ["a sugar cube dissolving in tea", "A cube would build itself out of sweet tea, molecule by molecule."],
  ["a bicycle braking to a stop", "It would start from rest while the warm brakes get cooler. All their atoms would have to push the same way."],
  ["a wave washing away a sandcastle", "The water would draw back and leave a castle. Every grain would have to land in its place."],
  ["a cup breaking on the floor", "The pieces would jump together and fit. The atoms of the floor would have to throw all of them at once."],
] as const;

const filmBackward: Idea = {
  id: "film-backward", name: "Would the backward film be allowed?", concept: true,
  spot: "A film runs backward, a law is tested for past and future, or the question asks whether something could also happen the other way around.",
  teach: [
    "Think of a walk through a town, noted down on a card: at the station at 3:00, at the bridge at 3:10, at the market at 3:20. Read the card from the bottom to the top, and you have the walk back. The places are the same. Only the order is turned around, and with it the direction in which you walked.",
    "Now a planet. Its places stay, its velocity turns around. And its acceleration? That says how the velocity changes with time. Both the velocity and the time are turned around, and turning twice is turning not at all. The pull of the star depends only on the place, so it is the same as before. The law fits the walk back as well as it fitted the walk there.",
    "With friction it seems to go wrong. But friction is a short name for a box that hands its motion to billions of atoms. Look at one atom at a time, and every hit may run backward. What never happens is that billions of them work together to give the motion back.",
    "So there are two questions, and it helps to keep them apart. Is the backward film allowed? Nearly always yes. Would you ever see it? Yes for a few bodies, and no for a crowd that has scattered something.",
  ],
  see: {
    demo: { module: "projectile", params: { angle: 60, speed: 30, airDensity: 0 }, sliders: ["angle", "speed", "airDensity"] },
    guess: "This ball flies without air. Compare the way up with the way down, and the speed at both ends. If you ran the film backward, could anybody tell? Then set the air density to 1.225, as in real air, and look again.",
    saw: "Without air the top of the path is exactly in the middle, about 40 m along a flight of nearly 80 m, and the ball lands with the 30 m/s that it had at the start. Backward it is just another throw. With air the top is 27 m along a flight of 50 m, and the ball lands with only 21.5 m/s. Backward you would see a ball that gets faster on its way through the air, and that gives the film away.",
  },
  plan: [
    "Turn around the order of the pictures and all velocities. Leave the pulls and the accelerations as they are.",
    "Ask whether the motion still fits the law. For the basic laws it does.",
    "Ask how many atoms had to work together. For a few bodies nobody notices the difference.",
    "If something was handed to a crowd, such as heat, smoke or splinters, the film gives itself away. Nothing forbids it, but it is hopelessly rare.",
  ],
  say: {
    ask: "Gravity pulls things down. So must a film of a falling stone look wrong when it runs backward?",
    points: ["Backward, the stone goes up and gets slower", "Its acceleration still points down", "The pull of the Earth is the same in both films", "It looks like a stone that somebody threw up"],
    model: "No. Backward you see a stone that flies up and gets slower all the way, and that is just what a stone does when somebody throws it up. Its velocity has turned around, but its acceleration still points down, and the pull of the Earth does too. So the law of motion holds in both films, and nobody would notice.",
  },
  step: "Which laws pass the test?",
  before: { lesson: "newtons-laws", what: "how a force changes a velocity, and why the change matters and not the velocity itself" },
  make: fromCases({
    1: [
      (r) => {
        const odd = r.pick(ONE_WAY), fine = r.some(EITHER_WAY, 2), [a, b, c] = r.shuffle([odd, ...fine]);
        return {
          question: `Three films are shown backward: ${a[0]}, ${b[0]}, and ${c[0]}. Which one gives itself away?`,
          right: [capital(odd[0]), odd[1]],
          wrong: fine.map(([text, why]) => [capital(text), why, "unusual-not-impossible"] as [string, string, string]),
          solution: ["Look for the film in which something is handed over to a huge crowd of atoms or grains.", `In two of the films only one or two bodies move. Turn their velocities around, and you have a motion that somebody could have started.`, `The third is ${odd[0]}. ${odd[1]}`, "No law forbids it. But nobody has ever seen a crowd do that by chance."],
          sense: "A good test for any film: ask how many atoms would have to work together.",
          because: "In the other two films you could start the backward motion yourself with one push. For this one you would have to aim every single atom.",
        };
      },
      (r): Case => {
        const [thing, place] = r.pick([["stone", "a window"], ["ball", "a balcony"], ["key", "a mark on the wall"], ["apple", "a branch"]] as const), v = r.pick([4, 6, 8, 11, 12, 15]);
        return {
          question: `${capital(an(thing))} falls past ${place} at ${v} m/s, and somebody films it. Now the film runs backward. What does it show there?`,
          right: [`The ${thing} going up at ${v} m/s and getting slower`, "The velocity is turned around, and the acceleration still points down. So a thing that goes up gets slower."],
          wrong: [
            [`The ${thing} going up at ${v} m/s and getting faster`, "Then something would have to push it upward. But a backward film does not turn gravity around.", "film-turns-force"],
            [`The ${thing} going down at ${v} m/s and getting slower`, "You turned around how the speed changes, but not the motion itself. The pictures low down now come first, so it goes up.", "one-part"],
          ],
          solution: ["The order of the pictures is turned around. What was low down later is now low down first, so the motion goes up.", `At that place the speed is the same as before, ${v} m/s.`, `In the first film it got faster on its way down. So in the backward film it gets slower on its way up.`],
          sense: `That is just what you see when somebody throws ${an(thing)} up.`,
          because: `Take three pictures of the fall: 1 m above the place, at it, and 1 m below it. The times between them get shorter and shorter. Read from the end, they get longer and longer, and that means slower.`,
        };
      },
      (r): Case => {
        const [film, normal, sign, other] = r.pick([
          ["An old steam train rolls with its last car in front", "a train can back up", "The smoke: does it leave the chimney or stream into it?", "The wheels: do they turn backward?"],
          ["A car rolls backward along a dusty road", "a car can back up", "The dust: does it fly up from the wheels or gather down to them?", "The driver: does she look to the back?"],
          ["A motorboat moves with its stern in front", "a boat can go astern", "The waves: do they run away from the boat or close in on it?", "The flag: does it hang to the other side?"],
          ["A man walks backward across a snowy yard", "a person can walk backward", "The snow: does each foot leave a print or wipe one out?", "The arms: do they swing the wrong way?"],
        ] as const);
        return {
          question: `${film}. Is the film running backward, or was it really like that? What in the picture tells you for sure?`,
          right: [sign, "Here a crowd of molecules, drops or grains is at work, and a crowd does not run backward by itself."],
          wrong: [[other, `That proves nothing, because ${normal}. It is only a little unusual.`, "unusual-not-impossible"], ["Nothing at all, because all laws run both ways", "The laws do. But a crowd of atoms still gives the film away, because its backward motion is so hopelessly rare.", "one-part"]],
          solution: [`Remember that ${normal}. So the motion of the big parts alone proves nothing.`, "Look for something that spreads or breaks up into countless small parts.", "In real life it always spreads. If it gathers itself together, the film runs backward."],
          sense: "People who search old films for tricks look for smoke, dust and water first.",
          because: "You could play the motion of the big parts yourself in front of a camera. The gathering of smoke, dust, waves or snow nobody can play.",
        };
      },
    ],
    2: [
      (r): Case => {
        const who = r.pick(PEOPLE), [stuff, thing] = r.pick([["honey", "a steel ball"], ["air", "a parachute"], ["oil", "a piston"], ["water", "a boat without a motor"]] as const);
        return {
          question: `${who} proposes a new basic law: "Whatever moves through ${stuff} is pushed back, against its motion." Does it pass the test of the backward film?`,
          right: ["No, because in that film it would have to push forward", `Backward, ${thing} gets faster. That needs a push along the motion, and this law never gives one.`],
          wrong: [
            ["Yes, because the velocity and the push both turn around", "The law does turn the push around. That is just the trouble: the accelerations in the backward film are the old ones, so the push that is needed is the old one too.", "film-turns-force"],
            ["Yes, because the force is the same in both films", "That would be so if the push depended only on the place. This one depends on the way the thing moves.", "one-part"],
          ],
          solution: [`Forward: ${thing} moves to the right, say. The push is to the left, and it gets slower.`, "Backward: it moves to the left and gets faster. So the push must still be to the left, along the motion.", "But the proposed law says that the push is against the motion, so to the right. The backward film breaks the law.", `So it cannot be a basic law. It is a summary of what the countless molecules of the ${stuff} do.`],
          sense: "This is the mark of every rule about rubbing: it always slows down and never speeds up.",
          because: "A law that only ever slows things down lets a motion fade out. Run that backward, and a motion would grow out of nothing, which the law never allows.",
        };
      },
      (r): Case => {
        const [what, path] = r.pick([["An electron flies between the poles of a magnet", "bends to the left"], ["A proton circles in the magnetic field of a ring", "bends toward the middle of the ring"], ["A charged particle from the Sun reaches the magnetic field of the Earth", "winds itself into a spiral"], ["An ion flies through the field of a coil", "bends to the right"]] as const);
        return {
          question: `${what}, and its path ${path}. You film it and run the film backward. When is the backward film allowed by the laws?`,
          right: ["If the currents that make the magnetic field run backward too", "Then the field turns around, and the motion of the charge does as well. Turned around twice, the push is what it was."],
          wrong: [
            ["Always, because a magnetic push does not depend on motion", "It does. A charge at rest feels nothing from a magnet, and a charge that flies the other way is pushed to the other side.", "one-part"],
            ["Never, because magnetism knows past from future", "It looks so as long as you forget where the field comes from. The field is made by moving charges, and they belong in the film.", "law-forbids"],
          ],
          solution: ["A magnetic push goes sideways, and it turns around when the velocity of the charge turns around.", "That alone would bend the path to the wrong side in the backward film.", "But the field is made by moving charges, by currents. In an iron magnet they are tiny ones inside the atoms. In a complete film they run backward too, and then the field turns around.", "Two turns undo each other. The push at each place is what it was, and the path fits."],
          sense: "The rule: everything that moves has to be turned around, not only the thing that you are watching.",
          because: "Two parallel wires with currents show it. Turn both currents around, and they pull on each other just as before. Turn only one around, and they push each other apart.",
        };
      },
      (r): Case => {
        const share = r.pick([0.8, 0.7, 0.6, 0.75]), h = r.pick([100, 150, 200]), one = h * share, two = one * share, [ball, floor] = r.pick([["rubber ball", "stone floor"], ["tennis ball", "court"], ["basketball", "gym floor"]] as const);
        return {
          question: `A ${ball} falls from ${h} cm and bounces back to ${num(one)} cm, then to ${num(two)} cm. In the backward film it bounces higher each time. Which law does that break?`,
          right: ["None. The atoms of ball and floor could give the energy back", "The lost energy went into their jiggling. It is all still there. For the backward film they would have to hand it back at just the right moments."],
          wrong: [
            ["Conservation of energy, because energy comes from nothing", "It does not come from nothing. In the first film it went into the jiggling of the atoms, so in the backward film it comes out of there.", "one-part"],
            ["Newton's law, because forces cannot act backward", "The forces are the same in both films, at the same places. Newton's law holds for every atom either way.", "law-forbids"],
          ],
          solution: [`Forward: at each bounce a part of the energy goes over into the jiggling of the atoms. That is why the ball reaches only ${num(one)} cm.`, "Backward: the atoms give this energy back, bounce by bounce, and get a little cooler.", "Energy is conserved in both films, and each hit of one atom on another may run either way.", "Only the numbers speak against it: countless atoms would have to push the same way at the same moment."],
          sense: `Each bounce warms ball and ${floor} by far less than you could feel. The energy hides very well.`,
          because: "Energy is only counted, and the count is the same whichever way you read the film. So no count of energy can ever tell forward from backward.",
        };
      },
      (r): Case => {
        const [thing, ground, stop] = r.pick([["curling stone", "ice", "comes to rest"], ["wooden box", "floor", "slides to a stop"], ["puck", "asphalt", "stops after a few meters"], ["sled", "snow", "comes to rest at the foot of the hill"]] as const);
        return {
          question: `A ${thing} on the ${ground} ${stop}. What would the atoms of the ${ground} have to do to make the backward film come true?`,
          right: [`Push the ${thing} all together, and get a little cooler`, "In the first film they took over its motion as jiggling. Now they would have to give it back, all at the same moment and the same way."],
          wrong: [
            ["Nothing could do it, because friction can only slow things down", "Friction is no basic law. It is a name for countless hits, and each of them may run backward.", "law-forbids"],
            [`Draw the ${thing} along with a pull of their own`, "No new pull is needed. The usual hits would do, if all of them came at the right moment and from the right side.", "pull-behind-it"],
          ],
          solution: [`Forward: the motion of the ${thing} goes over to the atoms of the ${ground}. They jiggle a little more, which means that it gets warmer.`, `Backward: the atoms give the motion back. They must all hit the ${thing} from the same side, and they jiggle less afterwards.`, "Each of these hits is allowed. That they all come together has never been seen, because there are so many of them."],
          sense: "The heat to do it is always there. What is missing is the agreement among the atoms.",
          because: "A single atom does it all the time: it hits a molecule of dust and gives it a push. Two atoms do it together now and then. For a billion times a billion of them, the chance has a number of zeros that nobody could write down.",
        };
      },
    ],
    3: [
      (r): Case => {
        const [thing, end] = r.pick([["egg", "never mends"], ["cup of coffee", "never warms up again by itself"], ["burned match", "never turns back into wood"], ["puff of smoke", "never goes back into the chimney"]] as const);
        return {
          question: `A few short-lived particles, such as kaons, behave a little differently forward and backward in time. Is that the reason why ${an(thing)} ${end}?`,
          right: ["No. It would stay cold even if every law ran both ways", "Such particles are made in violent collisions and are gone at once, so none of them takes part here. The numbers alone explain what the crowd does."],
          wrong: [
            ["Yes. Every direction in time must come from a law like that", "A law with a direction is not needed. A crowd that begins in good order loses it, even if every law runs both ways.", "law-forbids"],
            ["Yes. The atoms in it contain such particles", "They do not. Ordinary atoms are made of protons, neutrons and electrons, held together by forces that pass the test.", "law-forbids"],
          ],
          solution: ["The exception is real. Some changes of these particles go a little more often one way than the other.", "But they live for a tiny part of a second, and ordinary matter has none of them.", "In the graph with the hopping atoms every hop follows the same rule, and still the crowd slides one way.", "So the direction of daily life comes from the crowd and its orderly start."],
          sense: "The difference in the kaons is a fraction of a percent. A broken egg is not broken by a fraction of a percent.",
          because: "Play it through on a computer with balls whose laws are exactly the same both ways. They mix all the same. So the exception cannot be what causes the mixing.",
        };
      },
      (r): Case => {
        const [event, back, source] = r.pick([
          ["A stone falls into a pond, and a ring of waves runs outward", "a ring closes in from the edge and throws the stone up out of the water", "water waves"],
          ["Somebody claps, and the sound runs out in all directions", "sound closes in from all sides and meets between two hands", "sound"],
          ["A lamp flashes once, and the light flies off in all directions", "light comes in from all sides and ends in the lamp", "light"],
        ] as const);
        return {
          question: `${event}. In the backward film ${back}. What do the laws of ${source} say about that?`,
          right: ["They allow it, but each piece would have to start just right", "The laws let a wave run inward as well as outward. But nobody starts it so perfectly all around."],
          wrong: [
            ["They forbid it, because waves can only spread outward", "Shake the edge of a round bowl of water, and you see rings run inward and meet in the middle. The laws allow both.", "law-forbids"],
            ["They allow it, so sooner or later you will see it happen", "Countless pieces of the wave would have to be started in step, by chance. Each piece makes it rarer, and there is no end of them.", "lucky-accident"],
          ],
          solution: ["Turn all velocities around, and the outgoing wave becomes an ingoing one. The laws allow it.", "The outgoing wave is easy to make: one small thing moves at one place.", "For the ingoing one, every place all around must move at the right moment and by the right amount.", "So again the laws are the same both ways, and the difference lies in how the thing starts."],
          sense: "In the lab it can be done with care: a ring of small loudspeakers can send sound inward to one point.",
          because: `The equations for ${source} contain the time only in a way that does not change when you count it backward. So for each wave they allow, they allow the backward one too.`,
        };
      },
      (r): Case => {
        const [thing, fade] = r.pick([["pendulum in air", "swings lower and lower"], ["guitar string", "gets quieter and quieter"], ["child on a swing, sitting still", "swings lower and lower"], ["ball in a round bowl", "stays closer and closer to the bottom"]] as const), few = r.pick([2, 3, 4]);
        return {
          question: `You get two films of a ${thing}. The first shows it for ${few} swings, the second until it is nearly at rest. Either one may be running backward. In which can you tell?`,
          right: ["Only in the long one", `Over a long time it ${fade}. Backward it would get stronger by itself.`],
          wrong: [
            ["In neither, because the force that drives it runs both ways", "That force does. But the motion also goes over to the air, atom by atom, and in the long film you see it.", "one-part"],
            ["In both, because it swings the other way around", "To and fro is the same as fro and to. Somebody could have let it go from the other side.", "unusual-not-impossible"],
          ],
          solution: [`In ${few} swings hardly any energy is lost. What you see is one body and one force that depends on the place, and that runs both ways.`, `In the long film it ${fade}, because its motion goes over to countless molecules.`, "Backward, these molecules would push it in step, stronger and stronger. That never happens by itself."],
          sense: "So it depends on how closely you look. The direction is there in the short film too, but too small to see.",
          because: `Measure the height of the first and of the last swing. In the short film they differ by less than you can see. In the long one the difference decides at once.`,
        };
      },
      (r): Case => {
        const who = r.pick(PEOPLE);
        return {
          question: `The Moon moves about 4 cm farther away from the Earth every year. ${who} says: "In a backward film it would come closer. So gravity knows past from future." What is the mistake?`,
          right: ["The tides rub, and that is a matter of countless atoms, not of gravity", "Gravity alone runs both ways. The change over the years comes from the tides, which turn motion into heat."],
          wrong: [
            ["There is none. Gravity alone always drives things slowly apart", "Gravity alone would keep the Moon on the same path forever, and it would allow that path in both directions.", "law-forbids"],
            ["The Moon goes around the other way in the backward film, so you cannot compare", "Going around the other way is allowed and changes nothing. The question is why the path slowly grows.", "unusual-not-impossible"],
          ],
          solution: ["Two bodies that only pull on each other go around the same path again and again. Backward it looks just as good.", "But the Moon raises tides in the sea, and the moving water rubs on the ground.", "Rubbing hands motion to a crowd of atoms, and that is what gives the direction. The Earth turns more slowly, and the Moon moves outward.", "So the direction comes from the crowd here as well."],
          sense: "4 cm a year is about as fast as your fingernails grow.",
          because: "Take two perfectly hard balls instead, without any water. Nothing rubs, the distance stays the same, and both films look alike. The law of gravity was the same in both cases.",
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
  id: "mixing-wins", name: "Why things mix and do not unmix", concept: true,
  spot: "Something spreads, mixes or evens out, and the question asks why it goes only that way, or what it would take to bring it back.",
  teach: [
    "Drop a box of 500 puzzle pieces on the floor. You get a heap, every time. Has the floor something against pictures? Of course not. There is one way for the pieces to lie so that the picture is right, and there is no end of ways to lie in a heap. Whatever the pieces do, they land in one of those.",
    "Now let the heap be a gas. Its atoms fly about and take up a new arrangement a thousand times a second. Each exact arrangement is as likely as each other one. But of all of them, hardly any is one that you would call sorted. So a sorted gas leaves its few arrangements at once and gets lost among the many.",
    "The way back exists. Turn every atom around at one moment, and all would fly back along the ways they came. But that takes perfect aim. If one molecule is off by a hair, it soon misses the next one, which misses others, and after a few hits nothing is left of the plan.",
    "And with a few atoms? Five atoms are all on one side every now and then. The direction is not in the single atoms. It comes in with the crowd.",
  ],
  see: {
    demo: { widget: "coins" },
    guess: "Think of 100 atoms instead of 100 coins, with heads for the left half. Flip once. Then do it 100 times. How many of the results will have between 45 and 55 heads? And will any have fewer than 30?",
    saw: "About 73 of 100 results lie between 45 and 55, and fewer than 30 practically never come. No coin wants to be in the middle, and no coin knows about the others. The pile stands there because most of the ways to lie are there.",
  },
  plan: [
    "Say what moves: atoms, molecules, energy. Is there really a pull, or do they only wander?",
    "Ask how many ways there are to be sorted, and how many to be mixed.",
    "Things end up where the most ways are. No law forbids the rest.",
    "For the way back, ask what would have to be aimed, and whether anything disturbs it.",
  ],
  say: {
    ask: "If every collision of two molecules can run backward, why can't the whole cup of milky coffee?",
    points: ["It can, no law forbids it", "Every molecule would have to move in just the right way", "Such motions are a tiny share of all that look like milky coffee", "The smallest error grows with every hit and spoils the way back"],
    model: "It can, as far as the laws go. But for that every single molecule would have to be moving in exactly the right way at the same moment. Among all the motions that look like milky coffee, only a fantastically small share is like that. And if even a few molecules are a little off, the error grows with each hit, and the coffee just goes on mixing.",
  },
  step: "Two gases, one box",
  before: { lesson: "probability", what: "why 100 coins give about 50 heads, and how large the usual miss is" },
  make: fromCases({
    1: [
      (r): Case => {
        const [event, back, stuff, around] = r.pick(MIXES), who = r.pick(PEOPLE);
        return {
          question: `${event}. ${who} asks why it does not ${back}. What is the reason?`,
          right: ["There are vastly more ways to be spread out", `The ${stuff} wanders at random, and nearly every place it can wander to is out there.`],
          wrong: [
            [`The ${around} pulls the ${stuff} toward itself`, `No pull is needed. Things mix just as surely when they hardly pull on each other at all.`, "pull-behind-it"],
            ["The laws of motion do not allow the molecules to fly back", "Any single molecule may fly back, and some do. The laws are the same both ways.", "law-forbids"],
          ],
          solution: ["Every molecule wanders about and is bumped to and fro, without any aim.", "Each of them could come back. But they would all have to come back at the same moment.", "There are few ways to be together and vastly many ways to be spread out. So that is where they are found."],
          sense: "With three molecules you would often see all of them come back. With a billion times a billion you never do.",
          because: `Follow one molecule of the ${stuff} for an hour. It moves toward the start as often as away from it. Nothing about its motion prefers the way out.`,
        };
      },
      (r): Case => {
        const n = r.pick([8, 10, 12]), neat = "L".repeat(n);
        let mixed = "";
        do mixed = r.shuffle([...neat.slice(n / 2), ..."R".repeat(n / 2)]).join(""); while (/^L+R+$|^R+L+$|^(LR)+$|^(RL)+$/.test(mixed));
        return {
          question: `${n} numbered atoms fly about in a box. L means left half, R means right half, atom by atom. Which exact arrangement will turn up more often: ${neat} or ${mixed}?`,
          right: ["Both equally often, for each is one exact row", `Each letter comes with a chance of ½, whatever the others are. So each exact row has the chance ½ multiplied by itself ${n} times.`],
          wrong: [
            [`${mixed}, because it is mixed`, "As a kind, mixed rows come far more often. But this is one single row, and it is as rare as the neat one.", "neat-is-rarer"],
            [`${neat}, because atoms like to stay together`, "The atoms of a thin gas hardly notice each other. Each one is left or right on its own.", "pull-behind-it"],
          ],
          solution: [`For the first row, atom 1 must be on the left (½), atom 2 on the left (½), and so on: ${n} factors of ½.`, `For the second row each atom must also be in its given half, and each time the chance is ½. Again ${n} factors.`, `So both have the chance 1 in ${num(2 ** n)}.`, `Mixed rows win only as a kind, because nearly all of the ${num(2 ** n)} rows are mixed.`],
          sense: "The same goes for a lottery: 1, 2, 3, 4, 5, 6 has the same chance as any other six numbers.",
          because: "What is called left is a matter of names. Go to each atom that has a different letter in the second row, and for this atom alone swap the names of the two halves. That turns one row into the other, and no atom has moved.",
        };
      },
      (r): Case => {
        const few = r.pick([3, 4, 5]), [large, gas] = r.pick([["4 million", "helium"], ["a billion", "argon"], ["5 million", "neon"], ["a trillion", "nitrogen"]] as const), one = gas === "nitrogen" ? "molecule" : "atom";
        return {
          question: `Two films show gas in a box, and at the start all of it is in the left half. In one film there are ${few} ${one}s of ${gas}, in the other ${large}. In which can you tell whether the film runs backward?`,
          right: [`Only in the one with ${large}, because a crowd stays spread`, `The big crowd spreads and never comes back. ${few} ${one}s are all on the left again and again.`],
          wrong: [
            [`In neither, because each ${one} runs forward and backward alike`, "Each single one does. But the crowd as a whole slides from the few sorted ways to the many mixed ones, and that you can see.", "one-part"],
            ["In both, because a gas must always spread out", `No law orders it to. A handful of ${one}s often gathers in one half by chance, so the film looks the same both ways.`, "law-forbids"],
          ],
          solution: [`With ${few} ${one}s the chance to find all on the left is 1 in ${2 ** few}. It happens all the time, forward and backward.`, `With ${large} you would wait longer than the universe is old, by a factor that nobody can write down.`, "So if you see the big crowd gather in one half, the film runs backward."],
          sense: `The direction comes with the crowd. Nothing about a single ${one} has it.`,
          because: "Cut the film of the small gas into pieces and let friends sort them. Nobody can. The pieces of the big one sort themselves by how full the left half is.",
        };
      },
    ],
    2: [
      (r): Case => {
        const [event, , neat] = r.pick(STIRRED), who = r.pick(PEOPLE);
        return {
          question: `${event}. Suppose ${who} could turn the velocity of every single molecule exactly around, and nothing from outside disturbs them. What would happen next?`,
          right: [`It would gather into ${neat} again`, "Every hit would run backward, the last one first. The molecules would fly back along the ways they came."],
          wrong: [
            ["It would stay mixed, as the laws demand", "The laws run both ways. It is just because of them that the molecules would find the way back.", "law-forbids"],
            ["It would go on mixing, only in other directions", "That would be so for molecules that start in random directions. But these have been turned around exactly, so each one meets the same partners again, in the opposite order.", "one-part"],
          ],
          solution: ["In every hit two molecules come in and two go out. With the velocities turned around, the same hit runs backward.", "So the last hit is undone first, then the one before it, and so on.", `At the end every molecule is where it was at the start, and there was ${neat}.`],
          sense: "It is allowed, but nobody can do it. You would have to aim every molecule without the smallest error.",
          because: "Take two balls and a wall, and draw the paths. Reverse the last arrows and follow them: you draw the same lines again, from the end to the beginning. More balls only mean more lines.",
        };
      },
      (r): Case => {
        const [event, stuff] = r.pick(STIRRED), few = r.pick(["one molecule in a thousand", "one molecule in a million", "one molecule in ten thousand"]);
        return {
          question: `${event}. All molecules are turned around at one moment, but ${few} gets a slightly wrong direction. What happens to the ${stuff}?`,
          right: ["It starts to gather, but soon it goes on mixing", "The wrong ones miss their partners, those miss others, and after a few hits the way back is lost for all."],
          wrong: [
            ["Nearly all of it gathers, only the wrong ones stay behind", "That would be right if they left each other alone. But each wrong one hits others and spoils their way too.", "one-part"],
            ["All of it gathers, because small errors cancel out", "Errors do not cancel here. A round molecule that is hit a hair off flies away at a wrong angle, and at the next hit it is off by much more.", "averages-exactly"],
          ],
          solution: ["A small error in the direction makes a molecule arrive a little off at its next hit.", "It is round, so it bounces off at an angle that is wrong by much more. In air the error grows about a hundredfold at each hit.", "Soon it misses molecules that it should have hit, and then those fly wrongly as well.", "After a few hits nobody is on the right way any more, and the crowd wanders at random again."],
          sense: "In air that takes about a billionth of a second. In a liquid it is quicker still.",
          because: "Try it with pool balls. To repeat a shot with one hit is easy. To repeat one in which six balls hit one after the other is more than the best players can do.",
        };
      },
      (r): Case => {
        const [hot, cold] = r.pick([["a hot iron block", "a cold one"], ["a hot spoon", "cold tea"], ["a warm stone", "a cold one"], ["hot soup", "a cold bowl"]] as const);
        return {
          question: `You bring ${hot} and ${cold} together. After a while both are equally warm. Why does the energy never go back so that one is hot and the other cold?`,
          right: ["There are far more ways to share the energy evenly", "It is the same count as for atoms in two halves. Only now it is energy that is handed about."],
          wrong: [
            ["The cold body draws the heat to itself and holds on to it", "Nothing draws. The atoms at the border hand energy to and fro at random, and it ends up where there are the most ways.", "pull-behind-it"],
            ["The law of energy forbids heat to go back to one side", "It does not. The total would be just as large if all of it went back to one side.", "law-forbids"],
          ],
          solution: ["At the border atoms hit each other. In each hit energy may go one way or the other.", "The total stays the same in every case, so the law of energy does not choose.", "But an even share can be made in vastly more ways than a one-sided one.", "So the energy wanders until it is shared, and then stays so."],
          sense: "That is what temperature is about: at equal temperatures there is nothing more to win on either side.",
          because: "Let four lumps of energy hop between two atoms on the left and two on the right. In 5 of 35 ways all four are on the left. With more atoms that share shrinks to nothing.",
        };
      },
    ],
    3: [
      (r): Case => {
        const T = r.pick([20, 30, 40, 60]), v = r.pick([5, 6]), who = r.pick(["runners", "cyclists", "rowing boats"]);
        const fast = who === "cyclists" ? v + 4 : v, slow = fast - 2;
        return {
          question: `Many ${who} set off together, each at a steady speed of its own, from ${slow} to ${fast} m/s. After ${T} seconds they are scattered along the course. At a whistle all turn around, and each goes back at its old speed. What happens?`,
          right: [`After another ${T} seconds they are all level at the start`, "Whoever is fast has farther to go back, and by exactly the right amount."],
          wrong: [
            ["The fast ones are back first, because they are faster", `They are faster, but they are also farther away. ${fast} m/s for ${T} seconds out needs ${T} seconds back.`, "one-part"],
            ["They stay scattered, because lost order does not come back", "It was not lost. It was hidden in who is fast and who is slow, and nobody disturbed anybody.", "law-forbids"],
          ],
          solution: [`After ${T} seconds the fastest is ${fast * T} m away and the slowest ${slow * T} m.`, `Back at the same speeds that takes ${fast * T} / ${fast} = ${T} seconds and ${slow * T} / ${slow} = ${T} seconds.`, "It is the same for every speed in between. So all arrive at the same moment.", "The scattered crowd was still in order. You could not see it, because it was hidden in the speeds."],
          sense: "The little magnets in atoms do the same after a second radio pulse. Many of the pictures that doctors take inside the body are made with such echoes.",
          because: "Run the first film backward. Nobody pushes anybody, so the backward film is just this way home, and it ends with all of them together.",
        };
      },
      (r): Case => {
        const who = r.pick(PEOPLE), [event, , neat] = r.pick(STIRRED);
        return {
          question: `${event}. ${who} says: "To each motion that mixes there belongs a backward one that unmixes. So both kinds are equally many, and unmixing should be just as common." Where is the error?`,
          right: ["Unmixing motions are a tiny share of all that look mixed", "They are as many as the ways to begin neatly, and those are very few beside all the ways to be mixed."],
          wrong: [
            ["The backward motions break the laws, so they do not count", "They break no law. Each of them is a true motion, read from the end.", "law-forbids"],
            ["There is none. Both are equally common, one only has to wait", "Then you would sometimes have seen it. The waiting time is beyond any number that means something to us.", "lucky-accident"],
          ],
          solution: ["It is true that each mixing motion has a partner that unmixes.", "So there are as many unmixing motions as there are neat ways to begin.", `But the cup is now mixed, and there are vastly many ways to be mixed. The motions that lead back to ${neat} are lost among them.`, "If you take the cup as it comes, you practically never hit one of them."],
          sense: "It is like keys: each key has a lock. But if you try a key at a random door in a huge city, it does not help that the right door exists.",
          because: "Try it with small numbers. Say there are 10 neat states and 10,000 mixed ones. Ten states lead from neat to mixed, so ten lead back. From a mixed state picked at random, the chance to go back is 10 in 10,000.",
        };
      },
      (r): Case => {
        const n = r.pick([4, 5, 6, 7]), place = r.pick(["a tiny hole in a crystal", "a tiny bubble in glass", "a tiny cage made of carbon"]);
        return {
          question: `In ${place} there are only ${n} atoms of gas. Again and again all ${n} are in the left half for a moment. Is the rule that disorder grows wrong?`,
          right: ["No. The rule is about crowds, not about a few atoms", `For ${n} atoms the neat case comes 1 time in ${2 ** n}. The rule gets reliable as the number grows.`],
          wrong: [
            ["Yes. Disorder must never shrink, not even for a moment", "That is asking too much of the rule. It comes from counting, and with small numbers the exceptions are not rare.", "law-forbids"],
            ["No. Something must have pushed all of them to the left", "Nothing has to push. Each one is on the left half of the time, and now and then all are at once.", "pull-behind-it"],
          ],
          solution: [`The chance that all ${n} are on the left is ½ multiplied by itself ${n} times: 1 in ${2 ** n}.`, "At a thousand new arrangements in a second you would see it many times each second.", "The rule says where the most ways are. It never said that the few ways are forbidden.", "Only for a crowd do the few ways become so rare that the rule never fails."],
          sense: "Such small jumps have been measured on tiny beads and single molecules, and they come as often as the count says.",
          because: `Nobody would say that a coin breaks a rule when it shows ${n} heads in a row. The rule of the halves is about many throws.`,
        };
      },
      (r): Case => {
        const turns = r.pick([3, 4, 5]), liquid = r.pick(["corn syrup", "glycerin", "thick honey"]);
        return {
          question: `Between two glass cylinders there is ${liquid} with a drop of dye in it. You turn the inner cylinder slowly ${turns} times, and the dye is smeared into a faint ring. You turn it back ${turns} times, and there is the drop again. How is that possible?`,
          right: ["The drop was never mixed, only drawn out", "The thick liquid moves in layers that do not get entangled. Each of them slid along and then slid back. The order was hidden, not lost."],
          wrong: [
            [`The ${liquid} pulls the dye together`, "Then the drop would come back without your turning the cylinder back. It comes back only if you turn exactly as far the other way.", "pull-behind-it"],
            ["That was a lucky accident of the molecules", "It works every time. Something that works every time is not luck.", "lucky-accident"],
          ],
          solution: ["In a thick liquid that is turned slowly, thin layers slide over each other without whirls.", `After ${turns} turns the layers with dye have been pulled apart into a long thin streak. Your eye sees a faint ring.`, "Turn back, and each layer slides back by as much as it had slid. The streak gets short again, and the drop is there.", "In water, whirls and wandering molecules would have spoiled the way back."],
          sense: "The drop comes back a little blurred. That is the part that really has mixed, by the wandering of the molecules.",
          because: "Wait for a few days before you turn back, and the drop does not return. In that time the molecules have wandered from layer to layer, and now the order is lost in earnest.",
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
  spot: "A number of atoms or coins, each free to be here or there, and the question how likely it is, or how long it takes, until all of them agree.",
  teach: [
    "Ask one friend to think of heads or tails, and guess it. You are right half of the time. Ask two friends. In half of all cases you are right about the first, and in half of those also about the second: a quarter. Each friend more halves what is left.",
    "Atoms in a box are such friends. Each one is in the left half with a chance of ½, whatever the others do. So for 3 atoms the chance is ½ × ½ × ½, which is 1 in 8. For 10 it is 1 in 1,024, and for 20 it is 1 in about a million. You never add anything. You halve again.",
    "How long do you wait? A chance of 1 in 1,024 means that among 1,024 looks one hits, on average. If the gas takes up a new arrangement 1,000 times a second, that is about one second. With 20 atoms it is 17 minutes, with 30 atoms 12 days, with 40 atoms 35 years. Ten more atoms, a thousand times the wait.",
  ],
  see: {
    demo: { plot: "hopping" },
    guess: "Read off the chance to find 4 atoms all on the left. What will it be for 8 atoms: half as large, or much smaller? And for 16? Say your guess before you move the slider.",
    saw: "It is 1 in 16 for 4 atoms, 1 in 256 for 8 and 1 in 65,536 for 16. Twice as many atoms, and the number is multiplied by itself. With 4 atoms the line comes back to the top 4 times in this film. With 8 it never does, and for 100 atoms the number has 31 digits.",
  },
  plan: [
    "What is the chance for one atom alone? For a half it is ½, for a third of the box ⅓.",
    "Multiply this chance by itself, once for each atom.",
    "Turn the result into what is asked: a percentage, 1 in so many, or a time.",
    "For a time: how many looks does it take, and how many are there in a second?",
    "Check: one atom more must make it rarer, by one more factor.",
  ],
  say: {
    ask: "With 10 atoms you see them all on one side about once a second. Why don't you see it with 100 atoms every ten seconds?",
    points: ["Each atom has to be there at the same moment as the others", "Each atom more halves the chance", "10 more atoms make it about 1,000 times rarer", "So the wait multiplies and does not add up"],
    model: "Because the atoms do not take turns. All of them have to be on that side at the same moment, and each one is there only half of the time. So every atom more halves the chance. Ten more atoms make it a thousand times rarer, and ninety more do that nine times over. That is a wait far longer than the age of the universe.",
  },
  step: "How rare is the neat one?",
  before: { lesson: "probability", what: "what a chance is, and why chances that must all come true are multiplied" },
  make: (r, level): Made | null => {
    const gas = r.pick(GASES);
    if (level === 1) {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const n = r.int(3, 8), side = r.pick(["left", "right", "front", "back"]), share = 1 / 2 ** n;
        return {
          question: `${capital(many(n, "atom"))} of ${gas} bounce about in a box. How likely is it, in percent, that all of them are in the ${side} half at this moment?`,
          right: { value: 100 * share, why: `Each atom is there with a chance of ½, so the chance is 1 in ${2 ** n}. That is ${num(100 * share)} percent.` },
          wrong: [
            { value: 100 / (2 * n), why: `You counted 2 ways for each atom and added them up to ${2 * n}. But each way of one atom goes with each way of the others, so they multiply.`, mistake: "ways-add", work: [`${n} × 2 = ${2 * n}`, `1 in ${2 * n} is ${num(100 / (2 * n))} percent`] },
            { value: 50, why: "That is the chance for one atom alone. The others have to be there as well.", mistake: "one-part", work: ["½ is 50 percent"] },
            { value: 200 * share, why: `That would be right if it did not matter which half they choose. Here one half is given, so the first atom has to be there too.`, mistake: "one-part", work: [`1 in ${2 ** (n - 1)} is ${num(200 * share)} percent`] },
            { value: share, why: "That is the share as a plain number. In percent it is a hundred times as much.", mistake: "stopped-early", work: [`1 / ${2 ** n} = ${num(share)}`] },
          ],
          typed: { unit: "%", hint: "One atom is there half of the time. What does the second atom do to this half?" },
          solution: [`One atom is in the ${side} half with a chance of ½, whatever the others do.`, `For ${n} atoms that is ${times("½", n)}, or 1 in ${2 ** n}.`, `1 / ${2 ** n} = ${num(share)}, and that is ${num(100 * share)} percent.`],
          sense: `One more atom would bring it down to ${num(50 * share)} percent.`,
          proof: () => (100 * countAll(n, (p) => p === 2 ** n - 1)) / 2 ** n,
        };
      }
      const parts = kind === 1 ? 2 : r.pick([3, 4, 5, 10]), n = kind === 1 ? r.int(4, 12) : r.int(2, parts === 10 ? 4 : 5), W = parts ** n;
      const place = parts === 2 ? r.pick(["left half", "right half", "upper half"]) : r.pick([`first of ${parts} equal parts`, `last of ${parts} equal parts`]);
      return {
        question: parts === 2
          ? `A camera takes pictures of a box with ${n} atoms of ${gas}, one after the other. On average, in one of how many pictures are all the atoms in the ${place}?`
          : `Divide a box in your mind into equal parts. ${capital(many(n, "atom"))} of ${gas} fly about in it. On average, in one of how many pictures are all of them in the ${place}?`,
        right: { value: W, why: `One atom is there in 1 of ${parts} pictures. For ${n} atoms the ${parts} is multiplied by itself: ${times(String(parts), n)} = ${num(W)}.` },
        wrong: [
          { value: parts * n, why: `You counted ${parts} for each atom and added. But all of them have to be there in the same picture, and for that the numbers multiply.`, mistake: "ways-add", work: [`${n} × ${parts} = ${parts * n}`] },
          { value: parts, why: "That is right for a single atom. Each of the others has to be there at the same time.", mistake: "one-part", work: [`1 in ${parts}`] },
          { value: W / parts, why: `You left out one atom. This would be the answer if ${parts === 2 ? "either half" : `any one of the ${parts} parts`} would do.`, mistake: "one-part", work: [`${times(String(parts), n - 1)} = ${num(W / parts)}`] },
        ],
        typed: { unit: "pictures", hint: `In one of ${parts} pictures the first atom is there. In what share of these is the second one there too?` },
        solution: [`The first atom is in the right place in 1 of ${parts} pictures.`, `Of these pictures, 1 in ${parts} also shows the second atom there. So far that is 1 in ${parts * parts}.`, n === 2 ? "There are only two atoms, so that is the answer." : `And so on for all ${n}: ${times(String(parts), n)} = ${num(W)}.`],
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
          right: { text: `About ${spanText(wait)}`, value: wait, why: `It takes ${num(W)} tries on average, and there are ${num(R)} in every second.` },
          wrong: [
            { text: `About ${spanText((2 * n) / R)}`, value: (2 * n) / R, why: `You counted 2 ways for each atom and added them to ${2 * n}. The ways multiply, so there are ${num(W)} of them.`, mistake: "ways-add", work: [`${n} × 2 = ${2 * n} tries`, `${2 * n} / ${num(R)} = ${num((2 * n) / R)} seconds`] },
            { text: `About ${spanText(W)}`, value: W, why: `That would be one try in each second. The gas makes ${num(R)}.`, mistake: "stopped-early", work: [`${num(W)} tries, so ${num(W)} seconds`] },
            { text: "Forever, because it is forbidden", value: "forever", why: `Nothing forbids it. For ${n} atoms the wait is a number that you can work out.`, mistake: "law-forbids" },
          ],
          solution: [
            `Each atom is on the left with a chance of ½. For all ${n} that is 1 in ${num(W)}.`,
            `So you need ${num(W)} tries on average. With ${num(R)} tries in a second that takes ${num(W)} / ${num(R)} = ${num(wait)} seconds.`,
            divide === 1 ? "That is short enough to sit and wait for it." : `One ${unit.slice(0, -1)} has ${num(divide)} seconds, so it is ${num(wait)} / ${unit === "years" ? `(${num(divide)})` : num(divide)} = ${num(value)} ${unit}.`,
          ],
          sense: `Ten more atoms would make it 1,024 times as long: ${spanText(wait * 1024)}.`,
          // Another way: begin with one atom and double the wait for each one more.
          proof: () => { let t = 2 / R; for (let i = 1; i < n; i++) t += t; return t; },
        };
      }
      if (kind === 1) {
        const n = r.int(8, 30), more = r.int(3, 8), T = r.pick([2, 3, 5, 10, 12, 20]), unit = r.pick(["seconds", "minutes", "hours"]), right = T * 2 ** more;
        return {
          question: `With ${n} atoms of ${gas} in a box you wait ${T} ${unit} on average until all of them are in the left half. Now ${more} more atoms are put in, and the box takes up new arrangements as often as before. How many ${unit} do you wait now?`,
          right: { value: right, why: `Each atom more doubles the wait. ${capital(times("2", more))} is ${2 ** more}, and ${2 ** more} × ${T} = ${num(right)}.` },
          wrong: [
            { value: T * 2 * more, why: `You doubled for each atom but added the doublings up. The second atom doubles what the first has already doubled.`, mistake: "ways-add", work: [`${more} × 2 = ${2 * more}`, `${2 * more} × ${T} = ${num(T * 2 * more)}`] },
            { value: (T * (n + more)) / n, why: "You let the wait grow evenly with the number of atoms. But each atom more doubles it.", mistake: "ways-add", work: [`${T} × ${n + more} / ${n} = ${num((T * (n + more)) / n)}`] },
            { value: 2 * T, why: `That is right for one more atom. There are ${more}.`, mistake: "one-part", work: [`2 × ${T} = ${2 * T}`] },
            { value: 2 ** more, why: `That is how many times as long you wait. Multiply it by the ${T} ${unit}.`, mistake: "stopped-early", work: [`${times("2", more)} = ${2 ** more}`] },
          ],
          typed: { unit, hint: "What does a single atom more do to the wait? Then do it again for the next one." },
          solution: ["One more atom has to be on the left as well. It is there half of the time, so the neat moment comes half as often.", `So each atom more doubles the wait. For ${more} atoms that is ${times("2", more)} = ${2 ** more} times as long.`, `${2 ** more} × ${T} = ${num(right)} ${unit}.`],
          sense: `The ${n} atoms that were there before do not matter. Their share is already in the ${T} ${unit}.`,
          proof: () => { let t = T; for (let i = 0; i < more; i++) t += t; return t; },
        };
      }
      const a = r.int(2, 6), b = r.int(2, 6), other = r.pick(GASES.filter((g) => g !== gas)), W = 2 ** (a + b);
      return {
        question: `In a box there are ${many(a, "atom")} of ${gas} and ${many(b, "atom")} of ${other}, flying about freely. On average, in one of how many pictures are they neatly sorted, with all the ${gas} in the left half and all the ${other} in the right half?`,
        right: { value: W, why: `Every atom has one half where it must be, and it is there with a chance of ½. There are ${a + b} atoms, so it is 1 in ${num(W)}.` },
        wrong: [
          { value: 2 ** a + 2 ** b, why: `You worked out both gases and added them. But each arrangement of the ${gas} goes with each one of the ${other}, so multiply.`, mistake: "ways-add", work: [`${2 ** a} + ${2 ** b} = ${2 ** a + 2 ** b}`] },
          { value: 2 ** Math.max(a, b), why: "That is one of the two gases. The other one has to be in its half as well.", mistake: "one-part", work: [`${times("2", Math.max(a, b))} = ${2 ** Math.max(a, b)}`] },
          { value: 2 * (a + b), why: `You counted 2 for each of the ${a + b} atoms and added. The twos have to be multiplied.`, mistake: "ways-add", work: [`${a + b} × 2 = ${2 * (a + b)}`] },
        ],
        typed: { unit: "pictures", hint: "Does it matter that some atoms belong on the left and others on the right? What is the chance for each single atom?" },
        solution: [`Each atom of ${gas} is on the left with a chance of ½, and each atom of ${other} is on the right with a chance of ½.`, `All ${a + b} conditions must be met at once, so there are ${a + b} factors of ½.`, `${capital(times("2", a + b))} is ${num(W)}. So it is 1 picture in ${num(W)}.`],
        sense: `It is as rare as finding ${a + b} atoms all on the left. The names of the halves make no difference.`,
        proof: () => 2 ** (a + b) / countAll(a + b, (p) => p === 2 ** a - 1),
      };
    }
    const kind = r.int(0, 2);
    if (kind === 0) {
      const [name, seconds] = r.pick([["an hour", 3600], ["a day", 86400], ["a year", 3.156e7], ["80 years", 80 * 3.156e7], ["1,000 years", 3.156e10], ["the age of the universe (4.4 × 10¹⁷ seconds)", 4.4e17]] as const), R = r.pick([100, 1000, 10000, 1e6]), need = seconds * R, n = Math.ceil(Math.log2(need)), [secondsText, needText] = [num(round(seconds)), num(round(need))];
      if (Math.log2(need) - Math.floor(Math.log2(need)) < 0.05) return null;
      return {
        question: `A box of ${gas} takes up a new arrangement ${num(R)} times a second. How many atoms must there be at least, so that on average you wait longer than ${name} until all of them are in the left half?`,
        right: { value: n, why: `The wait has room for ${needText} tries. 2 multiplied by itself ${n - 1} times is still less than that, and ${n} times is more.` },
        wrong: [
          { value: Math.log10(need), why: "You counted the zeros. That would be right if each atom made it ten times as rare. Each one only doubles it.", mistake: "log-evenly", work: [`${needText} tries is about 10 to the power ${num(Math.log10(need))}`] },
          { value: Math.ceil(Math.log2(seconds)), why: `That is right for one try in each second. The gas makes ${num(R)}, so more atoms are needed.`, mistake: "one-part", work: [`${secondsText} seconds, so ${secondsText} tries`, `2 multiplied by itself ${Math.ceil(Math.log2(seconds))} times is ${num(2 ** Math.ceil(Math.log2(seconds)))}`] },
          { value: need / 2, why: "You counted 2 ways for each atom and added them. The ways multiply, and then far fewer atoms are enough.", mistake: "ways-add", work: [`${needText} / 2 = ${num(round(need / 2))}`] },
        ],
        typed: { unit: "atoms", hint: "How many tries are there in this time? Then double 1 again and again until you pass that number. Ten doublings make about 1,000." },
        solution: [
          seconds > 1e17 ? `In ${secondsText} seconds there are ${secondsText} × ${num(R)} = ${needText} tries.` : `${capital(name)} ${name.includes("years") ? "are" : "is"} ${secondsText} seconds. At ${num(R)} tries a second that makes ${needText} tries.`,
          "With n atoms the neat moment comes once in 2 × 2 × 2 … tries, with n factors. So ask how often you must double to pass that number.",
          `Ten doublings make 1,024. ${n - 1} doublings make ${num(2 ** (n - 1))}, which is not enough yet.`,
          `One more makes ${num(2 ** n)}, and that is more than ${needText}. So ${n} atoms.`,
        ],
        sense: `A few dozen atoms are enough for that. A real box of gas holds more than 10²⁰.`,
        proof: () => { let atoms = 0; for (let t = 1 / R; t < seconds; t *= 2) atoms++; return atoms; },
      };
    }
    if (kind === 1) {
      const n = r.int(4, 10), left = r.int(Math.max(1, Math.floor(n / 2) - 1), Math.floor(n / 2)), W = choose(n, left), share = W / 2 ** n;
      return {
        question: `${capital(many(n, "atom"))} of ${gas} fly about in a box. How likely is it, in percent, that exactly ${left} of them ${left === 1 ? "is" : "are"} in the left half and ${n - left} in the right half?`,
        right: { value: 100 * share, why: `Of the ${num(2 ** n)} arrangements, ${W} have exactly ${left} on the left. That is ${num(100 * share)} percent.` },
        wrong: [
          { value: 100 / 2 ** n, why: `That is the chance of one exact arrangement, with given atoms on the left. But any ${left} of the ${n} will do, and there are ${W} ways to choose them.`, mistake: "neat-is-rarer", work: [`1 / ${2 ** n} is ${num(100 / 2 ** n)} percent`] },
          ...(left * 2 === n ? [{ value: 100, why: "Half and half is what you expect on average. At a single moment a small number of atoms often misses it by one or two.", mistake: "averages-exactly", work: ["½ of the atoms is always on the left: 100 percent"] }] : []),
          { value: left > 1 ? (100 * down(n, left)) / 2 ** n : 100, why: `You chose the ${left} atoms one after the other and counted each group of them ${often(orders(left))}.`, mistake: "order-counted", work: [`${downText(n, left)} = ${down(n, left)}`, `${down(n, left)} / ${2 ** n} is ${num((100 * down(n, left)) / 2 ** n)} percent`] },
          { value: (100 * left) / n, why: `${left} of ${n} is the share of the atoms, not the chance that it comes out like this.`, mistake: "stopped-early", work: [`${left} / ${n} is ${num((100 * left) / n)} percent`] },
        ].filter((w) => w.value < 99 || w.mistake === "averages-exactly"),
        typed: { unit: "%", hint: `How many arrangements are there in all? And in how many ways can you choose the ${left} that ${left === 1 ? "is" : "are"} on the left?` },
        solution: [
          `Each atom can be left or right, so there are ${times("2", n)} = ${num(2 ** n)} arrangements, all equally likely.`,
          left === 1 ? `Now count those with 1 on the left. It can be any of the ${n} atoms, so there are ${n}.` : `Now count those with ${left} on the left. Choose them: ${downText(n, left)}, divided by ${downText(left, left)} because the order of choosing does not matter, makes ${W}.`,
          `So the chance is ${W} / ${num(2 ** n)} = ${num(share)}, or ${num(100 * share)} percent.`,
        ],
        sense: `All on the left would be only ${num(100 / 2 ** n)} percent. Mixed kinds have more arrangements in them, ${W} times as many here.`,
        proof: () => (100 * countAll(n, (p) => ones(p) === left)) / 2 ** n,
      };
    }
    const [name, f] = r.pick([["a tenth", 0.1], ["a fifth", 0.2], ["a quarter", 0.25], ["a third", 1 / 3], ["a twentieth", 0.05], ["a hundredth", 0.01]] as const), n = f === 0.01 ? r.pick([50, 100, 150, 200, 300]) : r.int(4, f < 0.12 ? 30 : 12), share = (1 - f) ** n, stay = round(1 - f, 4);
    if (share < 0.01) return null;
    const corner = f === 1 / 3 ? "two thirds" : num(1 - f);
    return {
      question: `${n} atoms of ${gas} fly about in a box. One corner of the box takes up ${name} of its room. How likely is it, in percent, that this corner is completely empty at this moment?`,
      right: { value: 100 * share, why: `Each atom is somewhere else with a chance of ${corner}. For all ${n} at once, multiply ${corner} by itself ${n} times: ${num(100 * share)} percent.` },
      wrong: [
        { value: 100 * (1 - n * f), why: `You added the chance of ${name} for each atom and took the sum away from 1. For chances that must come true together you have to multiply.`, mistake: "ways-add", work: [`${n} × ${num(f)} = ${num(n * f)}`, `1 − ${num(n * f)} = ${num(1 - n * f)}`] },
        { value: 100 * (1 - f), why: "That is right for one atom. The corner is empty only if all the others are somewhere else too.", mistake: "one-part", work: [`1 − ${num(f)} = ${num(1 - f)}`] },
        { value: 100 * (1 - share), why: "That is the chance that the corner is not empty. The question asks for the other case.", mistake: "stopped-early", work: [`1 − ${num(share)} = ${num(1 - share)}`] },
        { value: 100 * f, why: "That is the chance that one atom is in the corner. You need all of them to be out of it.", mistake: "one-part", work: [`${num(f)} is ${num(100 * f)} percent`] },
      ].filter((w) => w.value > 0),
      typed: { unit: "%", hint: "What is the chance that a single atom is not in the corner? All of them have to be not there." },
      solution: [`One atom is in the corner with a chance of ${f === 1 / 3 ? "a third" : num(f)}, so it is somewhere else with a chance of ${corner}.`, "Whether the others are there does not change that. So the chances multiply.", `${capital(corner)} multiplied by itself ${n} times is ${num(share)}, and that is ${num(100 * share)} percent.`],
      sense: `Small gaps come and go all the time. For a real gas the same count gives practically zero: with 1,000 times as many atoms, ${num(stay)} is multiplied by itself 1,000 times as often.`,
      // Another way: each atom more leaves the corner empty a little less often. Begin with an empty box.
      proof: () => { let empty = 100; for (let i = 0; i < n; i++) empty -= empty * f; return empty; },
    };
  },
};

/** Rows in which some places hold one thing and the rest another. The last word is what fills the chosen places. */
const rowOf = (r: { pick: <T>(l: readonly T[]) => T }, n: number, some: number): [question: string, what: string, one: string] => r.pick([
  [`${n} places stand in a row. You put ${some} red and ${n - some} blue balls in them. How many different patterns can you make?`, "red balls", "red ball"],
  [`In a row of ${n} street lamps exactly ${some} are lit. How many different patterns of light and dark can that be?`, "lit lamps", "lit lamp"],
  [`A tiny crystal is a row of ${n} places for atoms, and ${some} of the places are empty. In how many different ways can the gaps lie?`, "gaps", "gap"],
  [`You toss a coin ${n} times and get exactly ${some} heads. In how many different orders can heads and tails have come?`, "heads", "head"],
  [`${some} taxis that look exactly alike stand in a parking row with ${n} places. How many different pictures of the row can there be?`, "taxis", "taxi"],
  [`A row of ${n} memory cells holds ${some} ones and ${n - some} zeros. How many different messages can that be?`, "ones", "one"],
] as const) as [string, string, string];

const countPatterns: Idea = {
  id: "count-patterns", name: "Counting patterns of equal things",
  spot: "A fixed number of equal things is spread over places: balls, gaps, heads, lit lamps. The question is how many different patterns there are, or how rare one of them is.",
  teach: [
    "Two seats are free in a row of four, and two friends sit down. The first has 4 seats to choose from, the second has 3 left. That makes 12 ways. If the friends are Ana and Ben, all 12 are different. But look at it from far away, so that you see only that somebody sits there. Ana on seat 1 and Ben on seat 3 looks just like Ben on seat 1 and Ana on seat 3. So there are only 6 pictures.",
    "This is the whole trick. First let the things go in one after the other and multiply the free places. Then divide by the number of orders in which equal things could have gone in: 2 × 1 for two of them, 3 × 2 × 1 for three, 4 × 3 × 2 × 1 for four.",
    "The other color needs no work at all. When the red balls have their places, the blue ones fill the rest in just one way.",
    "Do not confuse it with free choice. If each of 4 places may be red or blue as it likes, there are 2 × 2 × 2 × 2 = 16 patterns. Of those, only 6 have exactly two reds.",
  ],
  see: {
    demo: { plot: "tosses" },
    guess: "Flip 8 coins in a row. There are 256 patterns of heads and tails, all equally likely. Count those with exactly 4 heads, just as you count red balls, and divide by 256. Do the same for 2 heads. Then set the number of tries to 8, leave the chance at 0.5, and read off how high the steps at 4 and at 2 are.",
    saw: "The step at 4 is 0.27 high, because 70 of the 256 patterns have 4 heads, and 70 / 256 = 0.273. The step at 2 is 0.11 high, for 28 / 256 = 0.109. At 0 there is a single pattern, 1 of 256, and you can hardly see it. So this whole hill is nothing but patterns counted.",
  },
  plan: [
    "Say what is fixed. How many places are there, and how many of each kind?",
    "Choose the places for one kind only, the one with fewer. The other kind fills the rest.",
    "Multiply the free places, one factor for each thing: 8 × 7 × 6 and so on.",
    "Divide by the orders of equal things, such as 3 × 2 × 1.",
    "Test your way on a case that you can write down: 4 places with 2 reds give 6.",
  ],
  say: {
    ask: "Why do you divide by 3 × 2 × 1 when you put three red balls into a row, although nobody asked for their order?",
    points: ["Filling in one after the other counts the orders too", "Equal balls can go in in any order and give the same pattern", "Three things have 6 orders", "So each pattern was counted 6 times"],
    model: "Because the counting has sneaked the order in. When I put the balls in one after the other, I count \"first here, then there\" and \"first there, then here\" as two ways. But the balls look alike, so in the end I see the same pattern. Three balls can go into the same three places in 6 orders. Each pattern was counted 6 times, and dividing by 6 puts that right.",
  },
  step: "Count one through",
  before: { lesson: "probability", what: "how to count the ways in which coins can fall" },
  make: (r, level): Made | null => {
    /** What the count is, with its lines, for `some` equal things on n places. */
    const count = (n: number, some: number, what: string, one: string) => [
      `Choose only the places for the ${what}. The rest is filled in one way.`,
      `The first ${one} has ${n} places to choose from, the next one ${n - 1}${some > 2 ? ", and so on" : ""}: ${downText(n, some)} = ${num(down(n, some))}.`,
      `The ${what} look alike, and ${some} of them could have gone in in ${downText(some, some)} = ${orders(some)} orders. So each pattern was counted ${often(orders(some))}.`,
      `${num(down(n, some))} / ${orders(some)} = ${num(choose(n, some))}.`,
    ];
    if (level === 1 || (level === 2 && r.chance(0.5))) {
      const some = level === 1 ? r.int(2, 3) : r.int(3, 5), n = level === 1 ? r.int(some + 2, 9) : r.int(some + 3, 12), W = choose(n, some), [question, what, one] = rowOf(r, n, some);
      return {
        question,
        right: { value: W, why: `${downText(n, some)} = ${num(down(n, some))}, and each pattern was counted ${often(orders(some))}. ${num(down(n, some))} / ${orders(some)} = ${num(W)}.` },
        wrong: [
          { value: down(n, some), why: `You filled the places one after the other. But the ${what} look alike, so each pattern was counted ${often(orders(some))}.`, mistake: "order-counted", work: [`${downText(n, some)} = ${num(down(n, some))}`] },
          { value: 2 ** n, why: `That counts every pattern, also those with more or fewer ${what}. Here there are exactly ${some}.`, mistake: "every-place-free", work: [`${times("2", n)} = ${num(2 ** n)}`] },
          ...(some > 2 ? [{ value: down(n, some) / some, why: `You divided by ${some}, but ${some} things have ${downText(some, some)} = ${orders(some)} orders, not ${some}.`, mistake: "order-counted", work: [`${num(down(n, some))} / ${some} = ${num(down(n, some) / some)}`] }] : []),
          { value: n * some, why: `You multiplied the number of places by the number of ${what}. That does not count patterns.`, mistake: "ways-add", work: [`${n} × ${some} = ${n * some}`] },
        ],
        typed: { unit: question.includes("orders") ? "orders" : question.includes("messages") ? "messages" : question.includes("pictures") ? "pictures" : question.includes("ways") ? "ways" : "patterns", hint: `Choose the places for the ${what}, one after the other. Then ask how often you have counted the same pattern.` },
        solution: count(n, some, what, one),
        sense: some * 2 === n ? "Half and half is the kind with the most patterns. Any other split has fewer." : `Choosing the ${n - some} other places instead gives the same number, as it must.`,
        proof: () => countAll(n, (p) => ones(p) === some),
      };
    }
    if (level === 2) {
      if (r.chance(0.5)) {
        const some = r.int(3, 4), n = r.int(some + 2, 10), W = choose(n, some), [thing, end] = r.pick([["red balls", "left"], ["red balls", "right"], ["gaps", "left"], ["heavy atoms", "right"]] as const), rest = { "red balls": "blue balls", gaps: "filled places", "heavy atoms": "light atoms" }[thing];
        return {
          question: `In a row of ${n} places there are ${some} ${thing} and ${n - some} ${rest}. They keep changing places at random. What percentage of the time are all the ${thing} together at the ${end} end?`,
          right: { value: 100 / W, why: `There are ${W} patterns, all equally likely, and only one of them is the neat one. 1 / ${W} is ${num(100 / W)} percent.` },
          wrong: [
            { value: 100 / down(n, some), why: `The ${thing} look alike, so you counted each pattern ${often(orders(some))}. The neat one also came up ${often(orders(some))}.`, mistake: "order-counted", work: [`${downText(n, some)} = ${num(down(n, some))}`, `1 / ${num(down(n, some))} is ${num(100 / down(n, some))} percent`] },
            { value: 100 / 2 ** n, why: `You let every place choose freely. But there are always exactly ${some} ${thing}, so most of these patterns cannot come up.`, mistake: "every-place-free", work: [`${times("2", n)} = ${num(2 ** n)}`, `1 / ${num(2 ** n)} is ${num(100 / 2 ** n)} percent`] },
            { value: W, why: `That is the number of patterns. The neat one is one of them.`, mistake: "stopped-early", work: [`${num(down(n, some))} / ${orders(some)} = ${W}`] },
            { value: (100 * some) / n, why: `That is the share of the places that hold ${thing}. It says nothing about where they are.`, mistake: "one-part", work: [`${some} / ${n} is ${num((100 * some) / n)} percent`] },
          ],
          typed: { unit: "%", hint: "First count the patterns. Then: how many of them are the neat one?" },
          solution: [`Choose the places for the ${thing}: ${downText(n, some)} = ${num(down(n, some))}.`, `They look alike, so divide by ${downText(some, some)} = ${orders(some)}. That leaves ${W} patterns.`, "Random changes make every pattern equally likely, and only one is the neat one.", `1 / ${W} = ${num(1 / W)}, and that is ${num(100 / W)} percent.`],
          sense: `With one more of each kind it would be rarer still: 1 in ${num(choose(n + 2, some + 1))}.`,
          proof: () => { let neat = 0, all = 0; for (let p = 0; p < 2 ** n; p++) if (ones(p) === some) { all++; if (p === 2 ** some - 1) neat++; } return (100 * neat) / all; },
        };
      }
      const a = r.int(2, 5), b = r.int(3, 6), W = choose(a + b, a), who = r.pick(PEOPLE), goal = r.pick(["school", "market", "station", "library", "swimming pool"]);
      if (a >= b + 1) return null;
      return {
        question: `In a town all streets run straight north or east. The ${goal} is ${a} blocks north and ${b} blocks east of ${who}'s home. How many different shortest ways are there?`,
        right: { value: W, why: `A way is a row of ${a + b} blocks, and ${a} of them go north. Choosing which ones gives ${num(down(a + b, a))} / ${orders(a)} = ${W}.` },
        wrong: [
          { value: down(a + b, a), why: `The ${a} blocks to the north are alike, so each way was counted ${often(orders(a))}.`, mistake: "order-counted", work: [`${downText(a + b, a)} = ${num(down(a + b, a))}`] },
          { value: 2 ** (a + b), why: `You let ${who} choose freely at every corner. But then most ways would not end at the ${goal}. Exactly ${a} blocks must go north.`, mistake: "every-place-free", work: [`${times("2", a + b)} = ${num(2 ** (a + b))}`] },
          { value: a * b, why: "You multiplied the two distances. That counts the blocks of houses in between, not the ways.", mistake: "ways-add", work: [`${a} × ${b} = ${a * b}`] },
        ],
        typed: { unit: "ways", hint: `Write a way as a row of letters N and E. How many letters has it, and how many of them are N?` },
        solution: [`Write each way as a row of letters, such as ${"N".repeat(a)}${"E".repeat(b)}. It has ${a + b} letters, ${a} of them N and ${b} of them E.`, `So this is the same count as for red and blue balls. Choose the places for the ${a} N: ${downText(a + b, a)} = ${num(down(a + b, a))}.`, `The N are alike, so divide by ${downText(a, a)} = ${orders(a)}.`, `${num(down(a + b, a))} / ${orders(a)} = ${W} ways.`],
        sense: "All of them are equally long. That is what makes them the shortest ones.",
        // Another way: write at each corner in how many ways one can get there.
        proof: () => { const grid = Array(b + 1).fill(1); for (let y = 0; y < a; y++) for (let x = 1; x <= b; x++) grid[x] += grid[x - 1]; return grid[b]; },
      };
    }
    const kind = r.int(0, 2);
    if (kind === 0) {
      const h = r.int(3, 5), left = r.int(1, h - 1), one = choose(h, left), W = one * one, all = choose(2 * h, h), percent = r.chance(0.5);
      return {
        question: `${2 * h} places in a row hold ${h} red and ${h} blue balls. ${percent ? "They keep changing places at random. What percentage of the time" : "In how many of the patterns"} ${left === 1 ? "is" : "are"} exactly ${left} of the red ones in the left half of the row?`,
        right: { value: percent ? (100 * W) / all : W, why: `There are ${one} ways to place ${left} red in the left half, and ${one} ways for the other ${h - left} in the right half. ${one} × ${one} = ${W}${percent ? `, out of ${all} patterns` : ""}.` },
        wrong: [
          { value: percent ? (100 * one) / all : one, why: `You counted the left half only. The ${h - left} red ${h - left === 1 ? "ball" : "balls"} in the right half can also lie in ${one} ways.`, mistake: "one-part", work: [`${one} ways on the left`, ...(percent ? [`${one} / ${all} is ${num((100 * one) / all)} percent`] : [])] },
          { value: percent ? (200 * one) / all : 2 * one, why: "You added the ways of the two halves. Each way on the left goes with each way on the right, so they multiply.", mistake: "ways-add", work: [`${one} + ${one} = ${2 * one}`, ...(percent ? [`${2 * one} / ${all} is ${num((200 * one) / all)} percent`] : [])] },
          { value: percent ? (100 * left) / h : all, why: percent ? `That is the share of the red balls that are on the left, not how often it happens.` : "That is the number of all patterns, wherever the red ones are.", mistake: "stopped-early", work: percent ? [`${left} / ${h} is ${num((100 * left) / h)} percent`] : [`${num(down(2 * h, h))} / ${orders(h)} = ${all}`] },
        ],
        typed: { unit: percent ? "%" : "patterns", hint: "Count the left half and the right half by themselves. Then ask how the two counts go together." },
        solution: [
          `Left half: ${h} places, ${left} of them red. That is ${left === 1 ? h : `${downText(h, left)} / ${orders(left)} = ${one}`} ways.`,
          `Right half: ${h} places for the other ${h - left} red ${h - left === 1 ? "ball" : "balls"}. That is ${one} ways as well.`,
          `Each way on the left goes with each way on the right: ${one} × ${one} = ${W} patterns.`,
          ...(percent ? [`In all there are ${num(down(2 * h, h))} / ${orders(h)} = ${all} patterns. So the share is ${W} / ${all}, or ${num((100 * W) / all)} percent.`] : [`In all there are ${num(down(2 * h, h))} / ${orders(h)} = ${all} patterns, so this kind alone has ${num((100 * W) / all)} percent of them.`]),
        ],
        sense: "All red ones on the left is a single pattern. Nearly even splits have many, and that is why you nearly always see them.",
        proof: () => { const found = countAll(2 * h, (p) => ones(p) === h && ones(p & (2 ** h - 1)) === left); return percent ? (100 * found) / countAll(2 * h, (p) => ones(p) === h) : found; },
      };
    }
    if (kind === 1) {
      const a = r.int(2, 3), b = r.int(2, 3), c = r.int(2, 4), n = a + b + c, first = choose(n, a), second = choose(n - a, b), W = first * second;
      const [A, B, C, row] = r.pick([["red", "blue", "green", "balls"], ["gold", "silver", "copper", "atoms"], ["black", "white", "gray", "stones"]] as const);
      return {
        question: `A row of ${n} places is filled with ${a} ${A}, ${b} ${B} and ${c} ${C} ${row}. ${capital(row)} of one color look alike. How many different patterns are there?`,
        right: { value: W, why: `The ${A} ones can lie in ${first} ways. For each of these the ${B} ones have ${second} ways in the ${n - a} places left. ${first} × ${second} = ${num(W)}.` },
        wrong: [
          { value: first + second, why: "You added the two counts. But each choice for the first color goes with each choice for the second.", mistake: "ways-add", work: [`${first} + ${second} = ${first + second}`] },
          { value: first, why: `That places the ${A} ones only. The ${B} and ${C} ones can still lie in different ways.`, mistake: "one-part", work: [`${num(down(n, a))} / ${orders(a)} = ${first}`] },
          { value: 3 ** n, why: "You let every place take any color. But the number of each color is given.", mistake: "every-place-free", work: [`${times("3", n)} = ${num(3 ** n)}`] },
          { value: orders(n), why: `You counted all orders as if every one of the ${row} looked different.`, mistake: "order-counted", work: [`${downText(n, n)} = ${num(orders(n))}`] },
        ],
        typed: { unit: "patterns", hint: `Place the ${A} ones first. Then place the ${B} ones in what is left. What remains for the ${C} ones?` },
        solution: [`${capital(A)} first: ${downText(n, a)} / ${orders(a)} = ${first} ways to choose their places.`, `${n - a} places are left. The ${B} ones: ${downText(n - a, b)} / ${orders(b)} = ${second} ways.`, `The ${C} ones fill the last ${c} places in one way.`, `Each choice for ${A} goes with each choice for ${B}: ${first} × ${second} = ${num(W)}.`],
        sense: `It does not matter with which color you begin. Starting with ${C} gives ${choose(n, c)} × ${choose(n - c, a)} = ${num(choose(n, c) * choose(n - c, a))} again.`,
        proof: () => { const lay = (x: number, y: number, z: number): number => (x + y + z === 0 ? 1 : (x ? lay(x - 1, y, z) : 0) + (y ? lay(x, y - 1, z) : 0) + (z ? lay(x, y, z - 1) : 0)); return lay(a, b, c); },
      };
    }
    const a1 = r.int(1, 3), b1 = r.int(1, 3), a2 = r.int(1, 3), b2 = r.int(2, 4), first = choose(a1 + b1, a1), second = choose(a2 + b2, a2), W = first * second, all = choose(a1 + b1 + a2 + b2, a1 + a2), who = r.pick(PEOPLE), stop = r.pick(["bakery", "fountain", "bridge", "bookshop"]);
    return {
      question: `All streets run straight north or east. ${who} walks from home to the station, and it must be a shortest way. The ${stop} lies ${many(a1, "block")} north and ${many(b1, "block")} east of home. The station lies ${many(a2, "block")} north and ${many(b2, "block")} east of the ${stop}. How many of the shortest ways pass the ${stop}?`,
      right: { value: W, why: `There are ${first} ways to the ${stop} and ${second} ways on from there. Each of the first goes with each of the second: ${first} × ${second} = ${W}.` },
      wrong: [
        { value: first + second, why: "You added the ways of the two parts. Whichever way was taken first, all the ways of the second part are still open.", mistake: "ways-add", work: [`${first} + ${second} = ${first + second}`] },
        { value: all, why: `That counts all shortest ways to the station. Many of them do not pass the ${stop}.`, mistake: "every-place-free", work: [`${a1 + b1 + a2 + b2} blocks, ${a1 + a2} of them north: ${all} ways`] },
        { value: second, why: `That is the second part alone. There are ${first} ways to reach the ${stop} as well.`, mistake: "one-part", work: [`${second} ways from the ${stop} on`] },
      ],
      typed: { unit: "ways", hint: `Cut the walk at the ${stop}. Count each part by itself, as patterns of N and E.` },
      solution: [`To the ${stop}: ${a1 + b1} blocks, ${a1} of them north. Choosing which ones gives ${first} ways.`, `From there: ${a2 + b2} blocks, ${a2} of them north. That gives ${second} ways.`, `Each way of the first part goes with each way of the second: ${first} × ${second} = ${W}.`],
      sense: `Without the condition there would be ${all} ways, so about ${num((100 * W) / all, 2)} percent of them pass the ${stop}.`,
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
const THINGS = [["a die", "dice", 6], ["a coin", "coins", 2], ["a dial with the numbers 0 to 9", "dials with the numbers 0 to 9", 10], ["a traffic light with 3 colors", "traffic lights with 3 colors", 3], ["a spinner with 4 fields", "spinners with 4 fields", 4], ["a spinner with 8 fields", "spinners with 8 fields", 8]] as const;

const entropyOfWays: Idea = {
  id: "entropy-of-ways", name: "Entropy counts the ways",
  spot: "Two things are put together, a gas gets more room, or heat goes somewhere, and the question is about the number of ways W or the entropy S = k ln W.",
  teach: [
    "Take a combination lock with one wheel: 10 settings. A second wheel makes it 100, a third 1,000. The settings multiply. But you would say that the lock has got one wheel longer each time, and that adds. So for each lock there are two numbers: the count of settings, which multiplies, and the number of wheels, which adds. The logarithm turns the first into the second.",
    "Entropy is the number of wheels of nature. W counts the arrangements behind what you see. S = k ln W is the same thing said in a way that adds up, as heat divided by temperature does. The k only gives it the unit.",
    "Now a gas. Give one molecule twice the room, and it has twice as many places. Each of the N molecules gets this factor 2, so W is multiplied by 2 × 2 × 2 …, N times. In the logarithm it is N times ln 2 added up: S grows by N k ln 2. Three times the room gives N k ln 3.",
    "And heat? Warm molecules have more speeds to choose from, so heat brings ways as well. Heat Q at temperature T adds Q / T to the entropy. Divide that by k, and you have ln of the factor by which the ways grow.",
  ],
  see: {
    demo: { plot: "blockentropy" },
    guess: "Heat goes from a hot block at 360 K to a cold one at 280 K. The hot block loses ways and the cold one gains some. If more and more heat goes over, does the total entropy keep growing? Where will it stop?",
    saw: "It grows to 60.6 J/K, when 154 kJ have gone over and both blocks are at 320 K. After that it would fall again, so the heat stops there. Up to the top each joule brings the cold block more ways than it takes from the hot one. And 60.6 J/K looks small. But divided by k it is 4.4 × 10²⁴, and that is only the logarithm of the factor.",
  },
  plan: [
    "Decide which number you need: the ways W, or the entropy S.",
    "For things put together, multiply the ways or add the entropies. Never mix the two.",
    "For more room, each molecule gets the same factor. So ln W grows by N times ln of this factor.",
    "For heat, S grows by Q / T, and the ways grow by the factor e^(Q/(k T)).",
    "Check the unit: W and ln W are plain numbers, S is in joules per kelvin.",
  ],
  say: {
    ask: "Why is there a logarithm in Boltzmann's formula? Why isn't the entropy just the number of ways?",
    points: ["The ways of two things multiply", "Entropy must add up, like energy and heat", "The logarithm turns multiplying into adding", "The k gives it the unit of entropy"],
    model: "Because two cups of tea must have twice the entropy of one. The number of ways does not do that. Each way of the first cup goes with each way of the second, so the ways multiply. The logarithm turns multiplying into adding, and then two equal cups have exactly twice as much. The k in front only turns the plain number into joules per kelvin.",
  },
  step: "Boltzmann's formula",
  before: { lesson: "laws-of-thermodynamics", what: "entropy as heat divided by temperature, and the gas that rushes into an empty box" },
  make: (r, level): Made | null => {
    if (level === 1) {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const what = r.pick(["box of gas", "small crystal", "memory chip", "toy puzzle", "chain of beads"]), A = r.pick([20, 50, 200, 300, 400, 500, 1000, 2000]), B = r.pick([5, 8, 12, 15, 25, 30, 40, 60]);
        return {
          question: `One ${what} can be arranged in ${num(A)} ways, another ${what} in ${B} ways. You put them side by side and count both together. In how many ways can the pair be arranged?`,
          right: { value: A * B, why: `Each of the ${num(A)} ways goes with each of the ${B}: ${num(A)} × ${B} = ${num(A * B)}. It is the logarithms that add.` },
          wrong: [
            { value: A + B, why: `You added. But take one way of the second one: it goes with all ${num(A)} ways of the first. Then take the next, and so on, ${B} times.`, mistake: "ways-add", work: [`${num(A)} + ${B} = ${num(A + B)}`] },
            { value: A, why: "That is the first one alone. The second one can be arranged in its own ways each time.", mistake: "one-part", work: [`Only the first one: ${num(A)}`] },
            { value: Math.log(A) + Math.log(B), why: "That is ln W for the pair, the entropy in units of k. The question asks for the ways themselves.", mistake: "log-evenly", work: [`ln ${num(A)} + ln ${B} = ${num(Math.log(A), 4)} + ${num(Math.log(B), 4)} = ${num(Math.log(A * B))}`] },
          ],
          typed: { unit: "ways", hint: `Hold one way of the second one fixed. How many ways does the first one still have?` },
          solution: [`Take one way of the second one. With it the first one can be in any of its ${num(A)} ways.`, `The second one has ${B} ways, and each time there are ${num(A)} again.`, `So there are ${num(A)} × ${B} = ${num(A * B)} ways.`],
          sense: `The entropies add: ln ${num(A)} + ln ${B} is ${num(Math.log(A * B))}, and that is ln ${num(A * B)}.`,
          proof: () => { let pairs = 0; for (let i = 0; i < B; i++) for (let j = 0; j < A; j++) pairs++; return pairs; },
        };
      }
      if (kind === 1) {
        const a = r.int(6, 40), b = r.not(6, 40, [a]), what = r.pick(["two tiny boxes with a few atoms each", "two crystals of a few dozen atoms", "two short chains of molecules", "two specks of a few molecules"]);
        return {
          question: `The entropies of ${what} are ${a} k and ${b} k, where k is Boltzmann's constant. What is the entropy of both together, in units of k?`,
          right: { value: a + b, why: `Entropies add: ${a} + ${b} = ${a + b}. It is the ways behind them that multiply.` },
          wrong: [
            { value: a * b, why: "You multiplied the entropies. The ways multiply, and the logarithm has already turned that into adding.", mistake: "log-evenly", work: [`${a} × ${b} = ${a * b}`] },
            { value: Math.max(a, b), why: "That is one of the two. The other one brings its ways as well.", mistake: "one-part", work: [`Only the larger one: ${Math.max(a, b)}`] },
            { value: Math.log(a + b), why: "You took the logarithm once more. It is already in the entropy: S = k ln W.", mistake: "log-evenly", work: [`ln ${a + b} = ${num(Math.log(a + b))}`] },
          ],
          typed: { unit: "k", hint: "Two equal cups of tea have twice the entropy of one. What does that tell you?" },
          solution: [`The first has e^${a} ways and the second e^${b}, for S = k ln W.`, `Together the ways multiply: e^${a} × e^${b} = e^${a + b}.`, `The logarithm of that is ${a + b}. So the entropy is ${a} k + ${b} k = ${a + b} k.`],
          sense: "It must be so. Heat adds up, and at one temperature entropy is heat divided by that temperature.",
          proof: () => Math.log(Math.exp(a / 10) * Math.exp(b / 10)) * 10,
        };
      }
      const [, many2, w] = r.pick(THINGS), n = r.int(2, 9), S = n * Math.log(w);
      if (!fits(n * shown(Math.log(w), 4), S)) return null;
      return {
        question: `${n} ${many2} lie side by side. What is ln W for all of them together, the entropy in units of k?`,
        right: { value: S, why: `Each has ${w} ways, so together there are ${times(String(w), n)}. The logarithm of that is ${n} × ln ${w} = ${n} × ${num(Math.log(w), 4)} = ${num(S)}.` },
        wrong: [
          { value: Math.log(n * w), why: `You added the ways to ${n * w} before you took the logarithm. The ways multiply, so the logarithms add.`, mistake: "ways-add", work: [`${n} × ${w} = ${n * w}`, `ln ${n * w} = ${num(Math.log(n * w))}`] },
          { value: w ** n, why: "That is W itself, the number of ways. The entropy goes with its logarithm.", mistake: "stopped-early", work: [`${times(String(w), n)} = ${num(w ** n)}`] },
          { value: Math.log(w), why: `That is the entropy of a single one. There are ${n}.`, mistake: "one-part", work: [`ln ${w} = ${num(Math.log(w), 4)}`] },
          { value: n * Math.log10(w), why: "That is the logarithm that counts powers of ten. S = k ln W has the natural one, with the base 2.718.", mistake: "log-evenly", work: [`${n} × ${num(Math.log10(w), 4)} = ${num(n * Math.log10(w))}`] },
        ],
        typed: { unit: "", hint: `Each one has ${w} ways, and ln ${w} is ${num(Math.log(w), 4)}. Do logarithms of independent things add or multiply?` },
        solution: [`One of them has ${w} ways, and ln ${w} = ${num(Math.log(w), 4)}.`, `For ${n} of them the ways multiply: W = ${times(String(w), n)} = ${num(w ** n)}.`, `The logarithm turns this into a sum of ${n} equal parts: ${n} × ${num(Math.log(w), 4)} = ${num(S)}.`],
        sense: `One more of them would add ${num(Math.log(w), 4)} again, though the number of ways would be multiplied by ${w}.`,
        // Another way: ln W is the area under 1/x from 1 to W.
        proof: () => n * area((x) => 1 / x, 1, w),
      };
    }
    if (level === 2) {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const n = r.pick([0.5, 1, 2, 3, 4, 5]), f = r.pick([2, 3, 4, 5, 8, 10]), S = n * R * Math.log(f), gas = r.pick(GASES), T = r.pick([290, 300, 310]);
        const story = r.pick([`rushes from a flask into an empty tank and then has ${f} times the room`, `is led by a slow piston to ${f} times its volume`, `leaks from a small balloon into an empty chamber and then has ${f} times the room`]);
        return {
          question: `${capital(gas)} at ${T} K, ${many(n, "mole")} of it, ${story}, still at ${T} K. By how much does its entropy grow? (For one mole N k is 8.31 J/K.)`,
          right: { value: S, why: `Each molecule has ${f} times as many places. So S grows by N k ln ${f} = ${num(n * R)} × ${num(Math.log(f), 4)} = ${num(S)} J/K.` },
          wrong: [
            { value: n * R * f, why: `You multiplied by ${f} itself. The ways are multiplied by ${f} for each molecule, and in the entropy that adds ln ${f} for each.`, mistake: "log-evenly", work: [`${num(n * R)} × ${f} = ${num(n * R * f)}`] },
            { value: T * S, why: `That is the heat that a slow piston would let in, in joules. For the entropy divide it by ${T} K.`, mistake: "stopped-early", work: [`${num(n * R)} × ${T} × ${num(Math.log(f), 5)} = ${num(T * S)}`] },
            { value: n * R * Math.log10(f), why: "You took the logarithm that counts powers of ten. S = k ln W has the natural one.", mistake: "log-evenly", work: [`${num(n * R)} × ${num(Math.log10(f), 4)} = ${num(n * R * Math.log10(f))}`] },
            ...(n !== 1 ? [{ value: R * Math.log(f), why: `That is right for one mole. Here ${n === 0.5 ? "it is only half of one" : `there are ${n}`}.`, mistake: "one-part", work: [`8.31 × ${num(Math.log(f), 4)} = ${num(R * Math.log(f))}`] }] : []),
          ],
          typed: { unit: "J/K", hint: `By what factor do the places of one molecule grow? What does the logarithm make of that for N molecules?` },
          solution: [`A molecule with ${f} times the room has ${f} times as many places to be. The temperature is the same, so its speeds bring nothing new.`, `For N molecules W is multiplied by ${f} × ${f} × ${f} …, N times.`, `So ln W grows by N ln ${f}, and S by N k ln ${f}.`, `N k is ${n === 1 ? "" : `${num(n)} × 8.31 = `}${num(n * R)} J/K, and ln ${f} = ${num(Math.log(f), 4)}. That gives ${num(S)} J/K.`],
          sense: "It does not matter whether the gas rushes or goes slowly. The entropy depends only on where it began and where it ended.",
          // Another way: let it push a piston slowly, and add up heat divided by temperature.
          proof: () => area((V) => (n * R * T) / V, 1, f, 20000) / T,
        };
      }
      if (kind === 1) {
        const s = r.int(3, 14), [story, its] = r.pick([["A tiny crystal takes in a lump of energy", "its"], ["A few atoms get more room", "their"], ["A long molecule comes loose from a wall and can bend as it likes", "its"], ["A small drop of water takes in a little heat", "its"]] as const);
        return {
          question: `${story}, and ${its} entropy grows by ${s} k. By what factor does the number of ${its} ways grow?`,
          right: { value: Math.exp(s), why: `S = k ln W, so ln W grows by ${s}. Then W is multiplied by e^${s}, which is ${num(Math.exp(s))}.` },
          wrong: [
            { value: s, why: `That is how much ln W grows. The ways themselves are multiplied by 2.718 for each 1 that is added to the logarithm.`, mistake: "log-evenly", work: [`${s} k more, so ${s} times the ways`] },
            { value: Math.E * s, why: `You added 2.718 for each step. Each step multiplies by 2.718.`, mistake: "ways-add", work: [`${s} × 2.718 = ${num(Math.E * s)}`] },
            { value: 10 ** s, why: "You counted powers of ten. The logarithm in S = k ln W is the natural one, with the base 2.718.", mistake: "log-evenly", work: [`10 multiplied by itself ${s} times`] },
          ],
          typed: { unit: "times", hint: `By how much does ln W grow? What does e to that power make of it?` },
          solution: ["S = k ln W. If S grows by a number of k, then ln W grows by just that number.", `So ln W grows by ${s}. Adding ${s} to the logarithm multiplies the number by e^${s}.`, `2.718 multiplied by itself ${s} times is ${num(Math.exp(s))}.`],
          sense: `${s} k is hardly anything. A gram of water has an entropy of about 3 × 10²³ k.`,
          proof: () => grown(s),
        };
      }
      const n = r.pick([0.5, 1, 1.5, 2, 3, 4]), S = 2 * n * R * Math.LN2, [a, b] = r.some(GASES, 2);
      return {
        question: `A box has ${many(n, "mole")} of ${a} in its left half and ${many(n, "mole")} of ${b} in its right half, equally warm. You take out the wall, and they mix. By how much does the total entropy grow? (For one mole N k is 8.31 J/K, and ln 2 is 0.693.)`,
        right: { value: S, why: `Each gas gets twice the room, so each one gains ${num(n * R)} × 0.693 = ${num(n * R * Math.LN2, 4)} J/K. Together that is ${num(S)} J/K.` },
        wrong: [
          { value: S / 2, why: `That is what one gas gains. The other one gets twice the room as well.`, mistake: "one-part", work: [`${num(n * R)} × 0.693 = ${num(n * R * Math.LN2, 4)}`] },
          { value: 2 * n * R * 2, why: "You multiplied by 2 for twice the room. In the entropy the factor 2 becomes ln 2.", mistake: "log-evenly", work: [`${num(2 * n * R)} × 2 = ${num(4 * n * R)}`] },
          { value: 2 * n * R, why: "That is N k for all the molecules together. The logarithm of the factor by which the places grow is still missing.", mistake: "stopped-early", work: [`2 × ${num(n * R)} = ${num(2 * n * R)}`] },
        ],
        typed: { unit: "J/K", hint: `Look at the ${a} alone. By what factor does its room grow? Then do the same for the ${b}.` },
        solution: [`Take the ${a} alone. It had half of the box, and now it has all of it: twice the room.`, `So it gains N k ln 2 = ${num(n * R)} × 0.693 = ${num(n * R * Math.LN2, 4)} J/K.`, `The ${b} also had half and now has all of it. It gains the same.`, `Together: 2 × ${num(n * R * Math.LN2, 4)} = ${num(S)} J/K.`],
        sense: "No heat went in, nothing got warmer, and still the entropy grew. The mixing alone does it.",
        proof: () => area((V) => (n * R) / V, 1, 2, 20000) + area((V) => (n * R) / V, 1, 2, 20000),
      };
    }
    const kind = r.int(0, 3);
    if (kind === 0) {
      const GB = r.pick([1, 4, 8, 16, 64, 128, 500]), T = r.pick([280, 300, 320, 350]), bits = 8e9 * GB, Q = bits * k * T * Math.LN2, thing = r.pick(["A phone", "A camera card", "A laptop", "A computer"]);
      if (!fits(k * T * shown(Math.log(2 * bits), 4), k * T * Math.log(2 * bits))) return null;
      return {
        question: `${thing} at ${T} K clears ${many(GB, "gigabyte")} of memory. One gigabyte is 8 × 10⁹ places, and each one goes from "0 or 1" to blank. What is the least heat this must give off, by the laws of nature? (k = 1.38 × 10⁻²³ J/K)`,
        right: { text: `${num(Q)} J`, value: Q, why: `Each place gives off at least k T ln 2 = ${num(k * T * Math.LN2)} J, and there are ${num(bits)} of them.` },
        wrong: [
          { text: "None at all, if the chip is built well enough", value: "none", why: "No way of building helps. The memory loses entropy when it is cleared, and something else has to gain at least as much.", mistake: "better-parts" },
          ...r.shuffle([
          { text: `${num(2 * bits * k * T)} J`, value: 2 * bits * k * T, why: "You used the 2 ways themselves. In the entropy the factor 2 becomes ln 2, which is 0.693.", mistake: "log-evenly", work: [`2 × 1.38 × 10⁻²³ × ${T} = ${num(2 * k * T)}`, `${num(bits)} × ${num(2 * k * T)} = ${num(2 * bits * k * T)}`] },
          { text: `${num(k * T * Math.LN2)} J`, value: k * T * Math.LN2, why: `That is the bill for one place. There are ${num(bits)}.`, mistake: "one-part", work: [`1.38 × 10⁻²³ × ${T} × 0.693 = ${num(k * T * Math.LN2)}`] },
          { text: `${num(k * T * Math.log(2 * bits))} J`, value: k * T * Math.log(2 * bits), why: "You added the ways of all places before you took the logarithm. The places are independent, so their ways multiply and their logarithms add.", mistake: "ways-add", work: [`ln (2 × ${num(bits)}) = ${num(Math.log(2 * bits), 4)}`, `1.38 × 10⁻²³ × ${T} × ${num(Math.log(2 * bits), 4)} = ${num(k * T * Math.log(2 * bits))}`] },
          { text: `${num(Q / T)} J`, value: Q / T, why: `That is the entropy, in joules per kelvin. Heat is entropy times temperature, so multiply by ${T} K.`, mistake: "stopped-early", work: [`${num(bits)} × 1.38 × 10⁻²³ × 0.693 = ${num(Q / T)}`] },
        ])],
        solution: [
          "One place goes from 2 ways to 1. So its entropy falls by k ln 2.",
          `For all ${num(bits)} places together ln W falls by ${num(bits)} × 0.693, because the logarithms add.`,
          "The total entropy never goes down. So at least this much entropy must go out as heat, and heat is T times entropy.",
          `One place: 1.38 × 10⁻²³ × ${T} × 0.693 = ${num(k * T * Math.LN2)} J. All of them: ${num(Q)} J.`,
        ],
        sense: "A real chip gives off vastly more than this. The limit does not come from the way it is built. It would hold for any memory at all.",
        // Another way: a gas of one molecule is pressed into half its room. The work it takes goes out as heat.
        proof: () => bits * area((V) => (k * T) / V, 0.5, 1, 20000),
      };
    }
    if (kind === 1) {
      const q = r.pick([1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8]), [what, warm] = r.pick([["A wall", [280, 290, 300, 310]], ["A leaf", [285, 295, 305]], ["A stone", [250, 280, 300, 350, 400]], ["A cup of water", [280, 300, 320, 350]], ["The palm of your hand", [300, 305]]] as const), T = r.pick(warm), E = q * 1e-20, x = E / (k * T), W = Math.exp(x), power = num(x, 4);
      if (x > 20 || x < 2 || !fits(Math.exp(shown(x, 4)), W, 2) || !fits(10 ** shown(x, 4), 10 ** x, 2) || !fits(shown(E / T, 4) / k, x, 4) || !fits(2.718 * shown(x, 4), Math.E * x)) return null;
      return {
        question: `${what} at ${T} K swallows one lump of heat radiation with an energy of ${num(q)} × 10⁻²⁰ J. By what factor does the number of ways of its atoms grow? (k = 1.38 × 10⁻²³ J/K)`,
        right: { text: `By about ${num(W, 2)}`, value: W, why: `The entropy grows by E / T, and ln W by E / (k T) = ${power}. So the ways are multiplied by e^${power}.` },
        wrong: [
          { text: "Hardly at all, because one lump is nothing beside so many atoms", value: "hardly", why: "Beside the whole energy it is nothing. But each of the old ways now becomes many new ones, and this factor depends only on E and T.", mistake: "one-part" },
          ...r.shuffle([
          { text: `By about ${num(10 ** x, 2)}`, value: 10 ** x, why: "You counted powers of ten. The logarithm in S = k ln W is the natural one, with the base 2.718.", mistake: "log-evenly", work: [`10 to the power ${power} is ${num(10 ** x, 2)}`] },
          { text: `By about ${num(x, 2)}`, value: x, why: "That is how much ln W grows. The ways are multiplied by e to this power.", mistake: "log-evenly", work: [`${num(E)} / (${num(k)} × ${T}) = ${power}`] },
          { text: `By about ${num(Math.E * x, 2)}`, value: Math.E * x, why: "You multiplied 2.718 by the exponent. It has to be multiplied by itself that many times.", mistake: "ways-add", work: [`2.718 × ${power} = ${num(Math.E * x)}`] },
        ])],
        solution: [
          "Two roads lead to entropy: heat divided by temperature, and k times the logarithm of the ways. Put them together.",
          `The entropy grows by E / T = ${num(E)} / ${T} = ${num(E / T, 4)} J/K.`,
          `Divide by k: ln W grows by ${num(E / T, 4)} / (1.38 × 10⁻²³) = ${power}.`,
          `So W is multiplied by e^${power}, about ${num(W, 2)}.`,
        ],
        sense: `Turned around, it is Boltzmann's law. The chance that the ${what.replace(/^(?:A|The) /, "").replace("your", "a")} gives such a lump to a single atom is about 1 in ${num(W, 2)}.`,
        proof: () => grown(x),
      };
    }
    if (kind === 2) {
      const press = r.chance(0.5), [f, root] = r.pick([[8, 2], [27, 3], [3.375, 1.5], [15.625, 2.5], ...(press ? [] : [[64, 4]])]), T1 = press ? r.pick([200, 250, 280, 300, 320]) : r.pick([600, 800, 900, 1200, 1600, 2000]), change = root * root, T2 = press ? T1 * change : T1 / change, gas = r.pick(GASES.filter((_, i) => T2 > [10, 35, 100, 140, 190][i]));
      return {
        question: `${capital(gas)} at ${T1} K is ${press ? `pressed to 1/${num(f)} of its volume` : `allowed to swell to ${num(f)} times its volume, slowly pushing a piston`}. No heat goes in or out, so the number of ways of its atoms stays the same. How hot is it now? (The ways of a gas of single atoms go with V × T^(3/2).)`,
        right: { value: T2, why: `The places change by the factor ${press ? `1/${num(f)}` : num(f)}, so T^(3/2) must change by ${press ? num(f) : `1/${num(f)}`}. That is a factor ${press ? num(change) : `1/${num(change)}`} in T.` },
        wrong: [
          { value: press ? T1 * f : T1 / f, why: `${num(f)} is the factor for the ways of moving, and that is T^(3/2). The temperature itself changes by less: ${num(change)}^(3/2) is ${num(f)}.`, mistake: "stopped-early", work: [`${T1} ${press ? "×" : "/"} ${num(f)} = ${num(press ? T1 * f : T1 / f)} K`] },
          { value: T1, why: "You counted the places only. If the places change and the speeds do not, the number of ways cannot stay the same.", mistake: "one-part", work: [`No heat, so ${T1} K as before`] },
          { value: press ? T1 * f * f : T1 / (f * f), why: "You counted the speeds in one direction only. There are three, and together they have to make up for the places.", mistake: "one-part", work: [`${num(f)}² = ${num(f * f, 5)}`, `${T1} ${press ? "×" : "/"} ${num(f * f, 5)} = ${num(round(press ? T1 * f * f : T1 / (f * f)))} K`] },
        ],
        typed: { unit: "K", hint: `By what factor do the places change? The ways of moving have to make up for that. Which number, to the power 3/2, gives ${num(f)}?` },
        solution: [
          `The volume changes by the factor ${press ? `1/${num(f)}` : num(f)}, and so do the places of each atom.`,
          `W stays the same, so the ways of moving must change the other way, by ${press ? num(f) : `1/${num(f)}`}.`,
          `They go with T^(3/2), one √T for each of the three directions. ${num(change)}^(3/2) is √${num(change)} three times: ${num(root)} × ${num(root)} × ${num(root)} = ${num(f)}.`,
          `So T changes by the factor ${press ? num(change) : `1/${num(change)}`}: ${T1} ${press ? "×" : "/"} ${num(change)} = ${num(T2)} K.`,
        ],
        sense: press ? "That is why a bicycle pump gets warm. Here it is done much harder, and without any loss of heat." : "That is why air cools when it rises and swells.",
        // Another way: follow it in small steps. For single atoms 3/2 of N k times the change of T is the work done on the gas.
        proof: () => { let T = T1; const steps = 20000, swell = (press ? 1 / f : f) ** (1 / steps); for (let i = 0; i < steps; i++) T -= (T * (swell - 1)) / 1.5; return T; },
      };
    }
    const n1 = r.pick([1, 2, 3, 4]), n2 = r.pick([1, 2, 3, 4, 6]), all = n1 + n2, [f1, f2] = [all / n1, all / n2], [s1, s2] = [n1 * R * Math.log(f1), n2 * R * Math.log(f2)], S = s1 + s2, [a, b] = r.some(GASES, 2);
    if (n1 === n2) return null;
    // 7/6 stays a fraction, because the logarithm of 1.17 is not the logarithm of 7/6.
    const tidy = (part: number) => ((100 * all) % part === 0 ? num(all / part) : `${all}/${part}`), logOf = (part: number) => ((100 * all) % part === 0 ? tidy(part) : `(${tidy(part)})`);
    return {
      question: `A wall divides a box so that ${many(n1, "mole")} of ${a} and ${many(n2, "mole")} of ${b} have the same pressure and temperature. So the ${a} has ${n1}/${all} of the room and the ${b} has ${n2}/${all}. You take out the wall. By how much does the total entropy grow? (For one mole N k is 8.31 J/K.)`,
      right: { value: S, why: `The ${a} gets ${tidy(n1)} times its room and the ${b} ${tidy(n2)} times. The two gains are ${num(s1)} and ${num(s2)} J/K, together ${num(S)}.` },
      wrong: [
        { value: s1, why: `That is what the ${a} gains. The ${b} gets more room too.`, mistake: "one-part", work: [`${num(n1 * R)} × ln ${logOf(n1)} = ${num(s1)}`] },
        { value: all * R * Math.LN2, why: "You let each gas double its room and left out where the wall stands. It stands in the middle only when the two amounts are equal.", mistake: "one-part", work: [`${num(all * R)} × 0.693 = ${num(all * R * Math.LN2)}`] },
        { value: n1 * R * f1 + n2 * R * f2, why: "You multiplied by the factors themselves. In the entropy each factor becomes its logarithm.", mistake: "log-evenly", work: [`${num(n1 * R)} × ${tidy(n1)} + ${num(n2 * R)} × ${tidy(n2)} = ${num(2 * all * R)}`] },
      ],
      typed: { unit: "J/K", hint: "Treat the gases one by one. By what factor does the room of each one grow?" },
      solution: [
        "For each gas the other one makes no difference. What counts is how much more room it gets.",
        `The ${a} goes from ${n1}/${all} of the box to all of it, a factor ${tidy(n1)}. It gains ${num(n1)} × 8.31 × ln ${logOf(n1)} = ${num(s1)} J/K.`,
        `The ${b} goes from ${n2}/${all} to all of it, a factor ${tidy(n2)}. It gains ${num(n2)} × 8.31 × ln ${logOf(n2)} = ${num(s2)} J/K.`,
        `Together that is ${num(S)} J/K.`,
      ],
      sense: `The smaller amount gets the larger factor, for it had the smaller part of the box.`,
      proof: () => (area((V) => (n1 * R) / V, n1, all, 20000) + area((V) => (n2 * R) / V, n2, all, 20000)),
    };
  },
};

/** Machines that seem to run on nothing. Where the second temperature hides, and what would stop them. */
const TOYS = [
  ["A toy bird with a wet beak dips into a glass of water again and again, all day, without a battery", "Its wet head is cooled by the drying water, so head and tail have different temperatures", "its head and tail", "Put a glass bell over it. The air under it becomes damp, nothing dries any more, and the bird stops."],
  ["A little mill with black and white vanes turns in a glass bulb when the Sun shines on it", "The black sides get warmer than the white ones, and the light comes from a very hot Sun", "black and white", "In a dark room everything in the bulb takes on one temperature, and the mill stands still."],
  ["A clock on a shelf winds itself up for years and is never touched. It has a small sealed can of gas inside", "The room is warmer by day than by night, and the can swells and shrinks with it", "day and night", "In a cellar at an absolutely steady temperature the clock would run down."],
  ["A small engine on a cup of hot tea turns a wheel for half an hour", "The tea below is hotter than the air above", "tea and air", "When the tea has cooled down to the air, the wheel stops."],
] as const;

const oneTemperature: Idea = {
  id: "one-temperature", name: "Nothing runs on a single temperature", concept: true,
  spot: "A clever little machine, valve or being is meant to turn jiggling into work, or everything in the question has the same temperature.",
  teach: [
    "Imagine a crowded market with a turnstile that lets people through only one way. Behind it, you think, it must get fuller and fuller. But let the turnstile be as light as a feather and just as restless as the crowd. It rattles all the time, and whenever its bar is up, somebody slips back. Now it holds nothing any more.",
    "So it is with every valve that is small enough for a single molecule to move it. If a molecule can lift it, then the valve's own jiggling can lift it too. At one temperature, both have the same energy to spend, so both happen equally often. What the valve wins on the way there it loses on the way back.",
    "This holds for everything that has settled to one temperature: for each small process there is the same one backward, and it is just as frequent. Things move all the time, and nothing gets anywhere.",
    "To get something out, you need a difference. Cool the catch, and it holds. Or give the machine fuel that burns more easily than it is put back together. A difference in temperature or a supply of fuel is what every one-way motion lives on.",
  ],
  see: {
    demo: { widget: "ratchet" },
    guess: "First set the catch to 200 K and leave the vanes at 300 K. Which way will the wheel go in 1,000 tries? Then set the catch to 400 K. Will the wheel stand still, or do something odd?",
    saw: "With the cold catch the vanes lift it in 14.5 percent of the tries and it hops up by itself in only 5.5 percent, so the wheel gets about 90 steps forward in 1,000 tries. With the hot catch it hops in 23.5 percent of the tries, and the wheel runs backward, about 90 steps in 1,000 tries. Only at equal temperatures does it go nowhere.",
  },
  plan: [
    "Go through all parts and note their temperatures. Are they really all the same?",
    "Name the step forward and say who pays for it. Then name the same step backward.",
    "At one temperature the two are equally frequent, however well the machine is built.",
    "If it runs all the same, look for the hidden difference: something cold, something hot, or fuel.",
  ],
  say: {
    ask: "Why can't a tiny one-way valve collect the fast molecules of the air and make one side hot for free?",
    points: ["The valve must be light enough for a molecule to open it", "Then its own jiggling opens it too", "At one temperature it lets as many back as it let through", "Only a colder valve could hold, and it has to be kept cold"],
    model: "To be opened by one molecule, the valve has to be very light and soft. But it has the same temperature as the air, so its own jiggling opens it as well. Then molecules slip back through it, exactly as often as they came. I could cool the valve, and it would work. But then I have a cold place, and it is an ordinary engine.",
  },
  step: "A rule for everything at one temperature",
  before: { lesson: "laws-of-thermodynamics", what: "why no engine can run on one temperature alone" },
  make: fromCases({
    1: [
      (r): Case => {
        const tries = r.pick([5000, 15000, 40000, 100000]), f = Math.round(tries / r.pick([50, 100, 150])), [lift, load] = r.pick([["molecules at its vanes", "nothing hangs on it"], ["jiggling of its axle", "it carries no load"]] as const);
        return {
          question: `A tiny ratchet has one temperature everywhere, and ${load}. In ${num(tries)} tries the ${lift} moved it forward about ${num(f)} times. How often did it slip back?`,
          right: [`About ${num(f)} times`, "Both steps need the same energy at the same temperature: the catch has to be lifted over the tooth. So they are equally frequent."],
          wrong: [
            ["Never", "The catch blocks the way back only while it is down. But it jiggles too, and now and then it hops up by itself.", "better-parts"],
            [`About ${num(tries - f)} times`, "In most tries nothing happens at all. The wheel only trembles. A step back needs a rare hop of the catch.", "one-part"],
          ],
          solution: ["A step forward: the vanes must get enough energy to lift the catch over a tooth.", "A step back: the catch must get the same energy by itself. Then the slope of the tooth slides away under it.", "The same energy at the same temperature has the same chance.", `So about ${num(f)} steps one way and ${num(f)} the other. The wheel jitters around its place.`],
          sense: "If the two numbers differed on average, you could lift a weight with the difference, and the heat of the room would do the work for free.",
          because: "Film the wheel. If the film had more steps forward than backward, it would show a machine that runs on one temperature. The second law forbids that, so the two must be equal.",
        };
      },
      (r): Case => {
        const [place, leave, back] = r.pick([["Water stands in a closed jar, and its level has not changed for days", "leave the water", "come back into it"], ["Sugar crystals lie in syrup that can take up no more sugar", "leave a crystal", "settle on it"], ["Ice floats in water at exactly 0 °C in a perfect thermos flask, and it neither grows nor shrinks", "leave the ice", "freeze onto it"], ["A bottle of perfume is closed, and the liquid in it does not get less", "leave the liquid", "come back into it"]] as const);
        return {
          question: `${place}. Many molecules ${leave} in each second. How many ${back}?`,
          right: ["Just as many", "At one temperature each small process is balanced by the same one backward."],
          wrong: [
            ["None at all", "Nothing changes in the total. But behind it there is lively traffic, and it is balanced.", "averages-exactly"],
            ["Far fewer", "Then the amount would shrink day by day. It stays the same, so the two must be equal.", "one-part"],
          ],
          solution: ["The amount stays the same, although many molecules go.", `So in the same time just as many ${back}.`, "That is the rule for everything that has settled to one temperature: each small process happens as often as the same one backward."],
          sense: "It is no rest. It is a balance between two busy streams.",
          because: "Mark some of the molecules, for instance with heavy atoms. After a while you find marked ones on both sides, though the amounts have not changed.",
        };
      },
      (r): Case => {
        const other = r.pick(["a resistor", "a coil of wire", "a small lamp", "a long copper wire"]), T = r.pick([20, 25, 5, 100]);
        return {
          question: `A diode lets current pass easily one way and hardly at all the other. It is joined to ${other}, without a battery, and everything is at ${T} °C. The electrons jiggle. What current flows on average?`,
          right: ["None, because the diode's own jiggling sends as many back", "With no battery the bracket e^(−w/(k T)) − 1 is zero, and so is the current."],
          wrong: [
            ["A tiny steady one, because the diode lets only one direction pass", "For jiggling electrons it is no one-way street. Those that climb the hill by chance do so equally often from both sides.", "better-parts"],
            ["None, because the electrons stand still", "They never stand still. The current flickers to and fro at every moment. Only its average is zero.", "averages-exactly"],
          ],
          solution: ["In the diode electrons have to climb a hill of energy, as the wheel has to lift the catch.", "Heat gives them this energy now and then, on both sides of the hill.", "At one temperature they come over equally often from both sides. So the average current is zero.", "A steady current would light a lamp with the heat of the room, and that never happens."],
          sense: "Otherwise a drawer full of diodes would be a battery that never runs out.",
          because: "Cool the diode in your mind and keep the rest warm: then a current flows. Warm it instead, and the current flows the other way. In between, at equal temperatures, it must be zero.",
        };
      },
    ],
    2: [
      (r): Case => {
        const [a, b, A, B] = r.pick([[5, 10, "1 in 150", "1 in 22,000"], [3, 6, "1 in 20", "1 in 400"], [4, 8, "1 in 55", "1 in 3,000"], [2, 5, "1 in 7", "1 in 150"]] as const);
        return {
          question: `Lifting the catch of a tiny ratchet takes ${a} kT, and it hops up by itself in about ${A.replace("in", "of")} tries. You put in a stiffer spring, so that it takes ${b} kT, and now it hops only in about ${B.replace("in", "of")}. Everything is at one temperature. What does the wheel do?`,
          right: ["Still nothing on average. The steps forward have become just as rare", "The vanes have to lift the same stiffer catch. So their chance falls by the same factor."],
          wrong: [
            ["It creeps forward, because it hardly slips back any more", "It hardly slips back, that is true. But it also hardly steps forward, for the vanes now need more energy too.", "better-parts"],
            ["It creeps backward, because the vanes can no longer lift the catch", "They manage it more rarely, and the catch hops up more rarely as well. Both by the same factor.", "one-part"],
          ],
          solution: [`Step back: the catch needs ${b} kT. Chance e^(−${b}), ${B}.`, `Step forward: the vanes must lift the same catch and need ${b} kT too. Chance e^(−${b}), ${B}.`, "The spring has changed both numbers in the same way, so they are still equal.", "The wheel only gets slower in both directions."],
          sense: "Each change of the machine enters both chances. That is why no change of this kind can help.",
          because: "If a stiffer spring gave a steady motion forward, a softer one would give one backward, and either could do work. At one temperature neither is possible.",
        };
      },
      (r): Case => {
        const who = r.pick(PEOPLE), part = r.pick(["The click of the catch wastes energy", "When the catch snaps down, its energy goes into heat", "Each time the catch falls, a little heat is made"]);
        return {
          question: `${part}. ${who} wants a catch that is perfectly springy and gives off no heat at all. What would the ratchet do then?`,
          right: ["The catch would go on bouncing and no longer hold", "The wheel could turn back under it. To hold, a catch must come to rest. For that it has to give its energy away."],
          wrong: [
            ["It would work better, because nothing is wasted", "The heat is no waste here. It is what makes the catch stay down.", "better-parts"],
            ["The same as before, because the heat is only a side effect", "Without giving off heat the catch never comes to rest. So the heat is the heart of the matter.", "one-part"],
          ],
          solution: ["A tooth lifts the catch, and behind the tip it snaps down.", "A perfectly springy catch bounces up again as high as it was, again and again.", "While it is up, nothing holds the wheel, and it can turn back.", "So a ratchet works one way only because it hands energy to a crowd of atoms. It is the story of the egg once more."],
          sense: "Even in a film of the springy ratchet you could not tell forward from backward.",
          because: "With no heat given off, only a few bodies move, by laws that run both ways. Such a machine has no direction, so it cannot be a ratchet.",
        };
      },
      (r): Case => {
        const [gas, size] = r.pick([["air", "two bottles"], ["helium", "two boxes"], ["nitrogen", "two tanks"]] as const), who = r.pick(PEOPLE);
        return {
          question: `Between ${size} of ${gas} at one temperature ${who} puts a tiny door on a soft spring. Molecules can push it open only toward the right. What do you find after a long time?`,
          right: ["The same pressure on both sides, for the door itself begins to flap", "The hits warm the door until it jiggles like the gas. Then it stands open now and then, and molecules get back."],
          wrong: [
            ["A higher pressure on the right, because the door opens only that way", "That would be so for a door that never moves by itself. One that a molecule can open is moved by its own jiggling as well.", "better-parts"],
            ["The same pressure, because the hits from both sides keep the door shut", "They do not cancel at each moment. The door is hit now here, now there, and it moves all the time.", "averages-exactly"],
          ],
          solution: ["To let single molecules open it, the door must be very light and its spring very soft.", "Each hit leaves it some energy, until it jiggles as strongly as everything else at this temperature.", "Then it flaps open without being pushed, and molecules slip through to the left.", "In the end as many go one way as the other."],
          sense: "This little door is the catch of the ratchet in another shape.",
          because: "Suppose the pressure did rise on the right. Then the gas could stream back through a small windmill and do work, all day, at one temperature. That cannot be.",
        };
      },
      (r): Case => {
        const job = r.pick(["pulls the threads of a muscle past each other", "carries a little bag of material through a nerve cell", "turns the tail of a bacterium", "pulls copies of the genes apart when a cell divides"]);
        return {
          question: `A tiny motor made of a few molecules ${job}. It steps mostly one way, although the body has the same temperature everywhere. How can it?`,
          right: ["It splits fuel, and that hardly ever goes the other way", "That makes the step forward more likely than the step back. When the fuel is gone, it only jiggles."],
          wrong: [
            ["Its catch is better made than anything that we can build", "It is wonderfully made, and still its parts jiggle like all others. Without fuel it goes nowhere.", "better-parts"],
            ["It uses the heat of the body, which is always there", "There is plenty of that energy. But at one temperature nobody can get any work out of it.", "energy-is-the-gain"],
          ],
          solution: ["At one temperature each step backward is as likely as the step forward.", "The motor changes that by joining each step to the splitting of a fuel molecule.", "Splitting gives out energy, and the pieces hardly ever come together again by themselves.", "So the step joined to it hardly ever runs backward. The price is paid in fuel, and in the end by what you eat."],
          sense: "A dead muscle has the same machines at first, but no fuel.",
          because: "In the lab one can pile up the split pieces and leave hardly any fuel. Then such motors stop, and some can even be driven backward.",
        };
      },
      (r): Case => {
        const hot = r.pick([320, 350, 400]), cold = r.pick([200, 250, 280]);
        return {
          question: `The vanes of a tiny ratchet are at ${hot} K and its catch is at ${cold} K. It runs forward and lifts a speck of dust. Then nobody cools the catch any more. What happens?`,
          right: ["It gets slower and stops once both are equally warm", "Each snap of the catch leaves heat in the cold box. So the difference that drives the wheel is used up."],
          wrong: [
            ["It runs on, because the vanes still get enough energy", "The energy is there, but it is the difference that drives the wheel. At one temperature the catch slips as often as it holds.", "energy-is-the-gain"],
            ["It runs on, because its catch is still in good order", "The catch has not worn out. It has become warm, and now it hops up as often as the vanes lift it.", "better-parts"],
          ],
          solution: ["Each step forward takes heat from the box with the vanes. A part of it goes into the load.", "The rest is set free when the catch snaps down, in the box with the catch.", `So the box at ${hot} K cools and the one at ${cold} K warms up.`, "When they are equal, steps forward and back are equally frequent, and the wheel goes nowhere."],
          sense: "A steam engine whose cooling water is never renewed stops for the same reason.",
          because: "The largest share that can become work is 1 − T₂/T₁. When T₂ comes close to T₁, this goes to zero, and with it the lifting.",
        };
      },
    ],
    3: [
      (r): Case => {
        const vanes = r.pick([200, 250, 280, 300]), latch = vanes + r.pick([50, 80, 100]);
        return {
          question: `Now turn it around: the vanes of a tiny ratchet are at ${vanes} K, its catch is at ${latch} K, and nothing hangs on it. What does the wheel do?`,
          right: ["It runs backward, the way it was built not to go", "The hot catch hops up more often than the cold vanes can lift it. Each hop lets the wheel slip back."],
          wrong: [
            ["It runs forward, because there is more heat in the machine", "More heat alone does not help. It matters where it is: here it is at the catch, and that drives the steps back.", "energy-is-the-gain"],
            ["Nothing, for the catch blocks the way back", "A catch that hot does not block much. It hops up by itself again and again.", "better-parts"],
          ],
          solution: [`Step forward: paid by the vanes at ${vanes} K. Chance e^(−ε/(k T)) with T = ${vanes} K.`, `Step back: paid by the catch at ${latch} K. The same energy ε, but a higher temperature, so a larger chance.`, "So there are more steps back than forward.", "The catch pushes the slopes of the teeth back again and again. The ratchet has become a motor that runs the other way."],
          sense: "The shape of the teeth does not decide the direction. The temperatures do.",
          because: "Heat goes from hot to cold here as well: from the catch along the axle to the vanes. An engine may take a part of that for work, and it does, by turning backward.",
        };
      },
      (r): Case => {
        const [toy, reason, pair, test] = r.pick(TOYS), who = r.pick(PEOPLE);
        return {
          question: `${toy}. ${who} says: "So there is a machine that runs on the heat of a single temperature." What do you answer?`,
          right: [`That is wrong, for ${pair} are not equally warm`, `${reason}. ${test}`],
          wrong: [
            ["That is right, for there is plenty of heat in the room", "There is plenty of energy in it. But without a difference in temperature nothing can be got out of it.", "energy-is-the-gain"],
            ["That is right, and it shows what perfectly made parts can do", "Good parts keep the losses small. But they do not drive anything.", "better-parts"],
          ],
          solution: ["A machine that runs must be driven by a difference. So look for it.", `Here it is: ${reason.charAt(0).toLowerCase()}${reason.slice(1)}.`, `Test it. ${test}`, "So it is an ordinary engine between a warmer and a colder place, and no exception."],
          sense: "Whenever something seems to run for nothing, ask what would have to be made equal to stop it.",
          because: "If it did run on one temperature, you could shut it into a box with some air, and it would lift weights while the air got colder and colder. Nobody has ever seen that.",
        };
      },
      (r): Case => {
        const who = r.pick(["A tiny being", "A tiny robot", "A small computer with a camera"]), sorts = r.pick(["lets fast molecules to the right and slow ones to the left", "lets molecules through to the right only, so that the pressure rises there"]);
        return {
          question: `${who} stands at a door between two boxes of gas at one temperature. It watches each molecule, notes what it sees, and ${sorts}. Where is the price of this work hidden?`,
          right: ["In its memory, because clearing it gives off heat", "Each cleared yes or no costs at least k T ln 2 of heat, and it can win back no more than that by sorting."],
          wrong: [
            ["In its eyes, because they can never be sharp enough", "Better eyes do not change it. Even with perfect ones the notes pile up and have to be cleared one day.", "better-parts"],
            ["In a law that does not allow molecules to be sorted", "Sorting is allowed. It only has to be paid for with at least as much entropy as it saves.", "law-forbids"],
          ],
          solution: ["For each molecule it must note one thing: yes or no.", "Its memory is not endless. Sooner or later a place must be cleared, and that takes it from 2 ways to 1.", "So the entropy of the memory falls by k ln 2, and at least that much must go out as heat: k T ln 2.", "One yes or no can win back at most k ln 2 by sorting. So in total nothing is gained."],
          sense: "It took almost a hundred years to find this. The price is in the forgetting, not in the looking.",
          because: "Give it an endless roll of blank paper, and it could go on. But the blank paper is order as well, and it is used up line by line. When it is full, the trick is over.",
        };
      },
      (r): Case => {
        const hot = r.pick([320, 350, 400, 450]), cold = r.pick([250, 280, 300]);
        return {
          question: `A tiny ratchet has its vanes at ${hot} K and its catch at ${cold} K, and just carries its largest load. You add a bit more load, and it sinks slowly, step by step. What does the machine do now?`,
          right: ["It carries heat from the cold box to the hot one", "It is a refrigerator now. In each step back the catch takes its energy out of the cold box, and all of it ends up at the hot vanes."],
          wrong: [
            ["It only slips, and nothing happens with the heat", "Each step back needs a hop of the catch, and the energy for that comes from the cold box. So heat is moved.", "one-part"],
            ["It is broken, because the catch no longer holds", "It works just as before, only in reverse. Take the bit of load away, and it lifts again.", "better-parts"],
          ],
          solution: ["A step back begins with a hop of the catch. It takes the energy ε out of the cold box.", "The catch then presses on the slope, and the load w helps. Both energies go along the axle to the vanes.", "So the hot box gets ε + w. Of this, ε came from the cold box.", "Heat goes from cold to hot, and the sinking load pays for it. That is a refrigerator."],
          sense: "It fits with Carnot: his perfect engine, turned around, is a refrigerator too.",
          because: "Count the energy of one step back. The load gives w, the hot box gains ε + w, so ε is missing somewhere. It can only have come from the cold box.",
        };
      },
    ],
  }),
};

/** Two temperatures and a lifting energy for which the largest load comes out as a short number: vanes, catch, and a step for ε. */
const BOXES = [[400, 300, 3], [500, 400, 4], [600, 400, 2], [450, 300, 2], [360, 300, 5], [350, 250, 5], [420, 350, 5], [375, 300, 4], [480, 300, 5], [320, 200, 5], [390, 300, 10], [440, 400, 10], [525, 300, 4], [500, 200, 2]] as const;

const ratchetNumbers: Idea = {
  id: "ratchet-numbers", name: "Steps forward against steps back",
  spot: "A step in one direction and a step back have their own energies or temperatures, and you compare how often they come: a ratchet with a load, a push, or a diode with a voltage.",
  teach: [
    "Think of a shop. You cannot say how it is doing from what comes in, or from what goes out. You need both, and then the difference. With the ratchet it is the same. Write down two chances, one for a step forward and one for a step back, and only then compare.",
    "Each chance has the same form: e^(−price/(k T)). The price is the energy that the step needs, and T is the temperature of the box that pays it. Forward, the hot vanes pay ε for the catch and w for the load. Back, the catch pays ε alone. If the vanes are warmer, the same price is easier for them.",
    "The largest load is the one at which the two are equal. Then the exponents are equal: (ε + w) / T₁ = ε / T₂. Say ε is 6, with 400 K and 300 K. Then the price forward may be 400/300 times as high, so 8. Of these, 6 go into the catch and 2 are left for the load.",
    "At one temperature the front factor is the same in both, and what remains is the bracket e^(−w/(k T)) − 1. With a load the first number is small, and the bracket is close to −1: it slips no faster than the catch hops. With a push it is large and grows without end. That is what makes it a ratchet.",
  ],
  see: {
    demo: { plot: "ratchet" },
    guess: "Set the vanes to 400 K and the catch to 300 K. Work out the largest load as a share of ε, with (ε + w) / T₁ = ε / T₂. Then see where the line crosses zero. How far does the line go down on the right, and how far up does it go on the left?",
    saw: "It crosses at 0.33, a third of ε. For ε = 6 units that is 2 units. On the right it falls only to −0.62 at the edge and can never pass −1. On the left it climbs faster and faster and leaves the graph at the top, above 5. A push is answered far more strongly than a load.",
  },
  plan: [
    "Write down the price of a step forward and the price of a step back.",
    "Under each price put the temperature of the box that pays it.",
    "For the largest load, set the two exponents equal and solve.",
    "For a speed, take the steps back from the steps forward. The −1 in the bracket stands for the steps back.",
    "Check: with equal temperatures and no load the result must be zero.",
  ],
  say: {
    ask: "The bracket is e^(−w/(k T)) − 1. What does the −1 stand for, and why does a heavy load not make the wheel slip back faster and faster?",
    points: ["The −1 stands for the steps back", "A step back begins with a hop of the catch", "The load has no part in that hop", "So the wheel slips back only as often as the catch hops by itself"],
    model: "The −1 stands for the steps back. Each of them begins when the catch hops up by itself, and the load can do nothing about that. A heavy load only makes the steps forward rarer, until there are practically none left. Then the wheel slips back exactly as often as the catch hops, and not more often, however much I hang on it.",
  },
  step: "Now cool the catch",
  before: { lesson: "statistical-mechanics", what: "Boltzmann's law: how rare it is that heat gives a certain energy" },
  make: (r, level): Made | null => {
    if (level === 1) {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [T1, T2, unit] = r.pick(BOXES), e = unit * r.int(1, unit > 4 ? 3 : 6), total = (e * T1) / T2, w = total - e;
        if (w === 1) return null;
        return {
          question: `The vanes of a ratchet are at ${T1} K and the catch at ${T2} K. Lifting the catch takes ε = ${many(e, "unit")} of energy. With the largest load, steps forward and back are equally frequent, so (${e} + w)/${T1} = ${e}/${T2}. How large is the work w for the load in each step?`,
          right: { value: w, why: `${e} + w = ${T1} × ${e} / ${T2} = ${num(total)}, so w = ${num(total)} − ${e} = ${many(w, "unit")}.` },
          wrong: [
            { value: total, why: `${num(total)} is what the vanes give in one step. Of these, ${e} go into the catch, and only the rest lifts the load.`, mistake: "stopped-early", work: [`${T1} × ${e} / ${T2} = ${num(total)}`] },
            { value: (e * T2) / T1, why: `You swapped the temperatures. Then the hot vanes would give less than the ${e} that the catch alone needs.`, mistake: "wrong-box", work: [`${T2} × ${e} / ${T1} = ${num((e * T2) / T1)}`] },
            { value: e * (1 - T2 / T1), why: `You took the share 1 − T₂/T₁ of ε. But that is the share of all the heat from the vanes, ε + w.`, mistake: "one-part", work: [`1 − ${T2}/${T1} = ${num(1 - T2 / T1, 4)}`, `${num(1 - T2 / T1, 4)} × ${e} = ${num(e * (1 - T2 / T1))}`] },
            { value: e, why: "That would be so if the vanes were twice as hot as the catch. Work it out with the temperatures given.", mistake: "one-part", work: [`w = ε = ${e}`] },
          ],
          typed: { unit: "units", hint: `First find ${e} + w. Multiply both sides by ${T1}.` },
          solution: [`Forward the vanes at ${T1} K pay ${e} + w. Back the catch at ${T2} K pays ${e}. At the largest load the exponents are equal.`, `So (${e} + w)/${T1} = ${e}/${T2}. Multiply both sides by ${T1}: ${e} + w = ${T1} × ${e} / ${T2} = ${num(total)}.`, `Of these, ${e} go into the catch. For the load that leaves ${num(total)} − ${e} = ${many(w, "unit")}.`],
          sense: `The load gets ${num(w)} of the ${num(total)} units, a share of ${num(w / total)}. The best possible engine has 1 − ${T2}/${T1}, which is the same.`,
          proof: () => solve((x) => Math.exp((-3 * e) / T2) - Math.exp((-3 * (e + x)) / T1), 0, 100),
        };
      }
      if (kind === 1) {
        const n = r.int(2, 8), N = r.pick([10000, 20000, 50000, 100000, 1000000]), hops = N * Math.exp(-n), added = shown(2.718 * n, 4), what = r.pick(["the catch of a tiny ratchet over a tooth", "a tiny trapdoor on a spring", "an atom over the edge of its place in a crystal"]);
        if (hops < 20) return null;
        return {
          question: `Lifting ${what} takes ${n} times kT. The heat tries ${num(N)} times. In about how many of the tries does it succeed? (e is 2.718)`,
          right: { value: hops, why: `The chance is e^(−${n}), or 1 in ${num(Math.exp(n), 4)}. And ${num(N)} / ${num(Math.exp(n), 4)} = ${num(hops)}.` },
          wrong: [
            { value: N / n, why: `You divided by ${n}. But each kT more divides the chance by 2.718 once again.`, mistake: "log-evenly", work: [`${num(N)} / ${n} = ${num(N / n)}`] },
            { value: N / (Math.E * n), why: `You multiplied 2.718 by ${n}. It has to be multiplied by itself ${n} times.`, mistake: "ways-add", work: [`2.718 × ${n} = ${num(added, 4)}`, `${num(N)} / ${num(added, 4)} = ${num(N / added)}`] },
            { value: N / 10 ** n, why: "You counted powers of ten. In Boltzmann's law the base is e, which is 2.718.", mistake: "log-evenly", work: [`${num(N)} / ${num(10 ** n)} = ${num(N / 10 ** n)}`] },
          ],
          typed: { unit: "tries", hint: `By what factor does each kT make it rarer? How many such factors are there?` },
          solution: [`Boltzmann's law: a price of 1 kT makes it 2.718 times as rare, and each kT more does so again.`, `For ${n} kT that is 2.718 multiplied by itself ${n} times: ${num(Math.exp(n), 4)}.`, `${num(N)} / ${num(Math.exp(n), 4)} = ${num(hops)}.`],
          sense: `One kT more, and it would be only ${num(hops / Math.E)}.`,
          proof: () => { let left = N; for (let i = 0; i < 100000; i++) left -= (left * n) / 100000; return left; },
        };
      }
      const f = r.pick([2, 3, 4, 5, 6, 8, 10, 12]), push = r.chance(0.5), hops = r.pick([1, 10, 20, 50, 100, 200]), net = push ? hops * (f - 1) : hops * (1 - 1 / f), time = r.pick(["a second", "a minute", "an hour"]);
      if (!push && hops < 10) return null;
      return {
        question: push
          ? `Everything is at one temperature. The catch of a tiny ratchet hops up by itself ${hops === 1 ? "once" : `${hops} times`} in ${time}. A helping push makes e^(−w/(k T)) equal to ${f}. How many steps forward does the wheel gain in ${time} on average, after taking off the steps back?`
          : `Everything is at one temperature. The catch of a tiny ratchet hops up by itself ${hops} times in ${time}. A load on the thread makes e^(−w/(k T)) equal to 1/${f}. How many steps does the wheel slip back in ${time} on average, after taking off the steps forward?`,
        right: { value: net, why: push ? `There are ${hops} × ${f} = ${num(hops * f)} steps forward and ${hops} back. What is left is ${num(net)}.` : `There are ${hops} steps back and ${hops} / ${f} = ${num(hops / f)} forward. What is left is ${num(net)} back.` },
        wrong: push
          ? [
            { value: hops * f, why: `Those are the steps forward alone. The catch still hops up by itself, and that makes ${hops === 1 ? "1 step" : `${hops} steps`} back.`, mistake: "one-part", work: [`${hops} × ${f} = ${num(hops * f)}`] },
            { value: hops * (f + 1), why: "You added the steps back. They go the other way, so they have to be taken off.", mistake: "one-part", work: [`${num(hops * f)} + ${hops} = ${num(hops * (f + 1))}`] },
            { value: hops * Math.log(f), why: `You took the logarithm of ${f}. That is the energy of the push in units of kT, not how often it steps.`, mistake: "log-evenly", work: [`${hops} × ln ${f} = ${num(hops * Math.log(f))}`] },
          ]
          : [
            { value: hops, why: `Those are the steps back alone. Now and then the vanes still lift the catch together with the load.`, mistake: "one-part", work: [`${hops} hops, so ${hops} steps back`] },
            { value: hops / f, why: `That is how often it steps forward. Take these off the ${hops} steps back.`, mistake: "stopped-early", work: [`${hops} / ${f} = ${num(hops / f)}`] },
            { value: hops * f, why: `You let the load make the catch hop more often. It cannot. The wheel slips back at most as often as the catch hops, ${hops} times.`, mistake: "one-part", work: [`${hops} × ${f} = ${num(hops * f)}`] },
          ],
        typed: { unit: "steps", hint: "How many steps back are there? How many forward? Then take one from the other." },
        solution: push
          ? [`Each hop of the catch makes a step back: ${hops} in ${time}. The push does not change that.`, `Steps forward are more frequent by the factor e^(−w/(k T)) = ${f}: ${num(hops * f)} in ${time}.`, `The gain is ${num(hops * f)} − ${hops} = ${num(net)}. ${hops === 1 ? "That is" : `For each hop that is`} the bracket, ${f} − 1.`]
          : [`Each hop of the catch makes a step back: ${hops} in ${time}. The load does not change that.`, `Steps forward are rarer by the factor 1/${f}: ${hops} / ${f} = ${num(hops / f)} in ${time}.`, `So it slips back ${hops} − ${num(hops / f)} = ${num(net)} steps. That is ${hops} times 1 − 1/${f}.`],
        sense: push ? "A push can make this as large as you like, up to the point where it lifts the catch alone." : `However heavy the load, it never slips more than ${hops} steps in ${time}.`,
        // Another way: count hop by hop, and add the steps that belong to each.
        proof: () => { let at = 0; for (let i = 0; i < hops; i++) at += (push ? f : 1 / f) - 1; return Math.abs(at); },
      };
    }
    if (level === 2) {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [T1, T2, unit] = r.pick(BOXES), e = unit * r.int(2, unit > 4 ? 6 : 12), w = (e * T1) / T2 - e, ask = r.pick(["w", "T1", "e"] as const), total = e + w;
        if (w < 1) return null;
        const start = "In a tiny ratchet the vanes sit in a warm box and the catch in a cold one.", balance = `The two exponents are equal at the largest load: (ε + w)/T₁ = ε/T₂.`;
        const zj = "× 10⁻²¹ J";
        if (ask === "w") return {
          question: `${start} The vanes are at ${T1} K and the catch at ${T2} K. Lifting the catch takes ${e} ${zj}. How much work can each step do on the load at most?`,
          right: { value: w, why: `The hot vanes can pay ${T1}/${T2} times as much as the catch: ${num(total)}. Take off the ${e} for the catch, and ${num(w)} are left.` },
          wrong: [
            { value: total, why: `That is all that the vanes pay in one step. ${e} of it goes into the catch.`, mistake: "stopped-early", work: [`${e} × ${T1} / ${T2} = ${num(total)}`] },
            { value: e * (1 - T2 / T1), why: `The share 1 − T₂/T₁ belongs to all the heat from the vanes, not to the ${e} for the catch.`, mistake: "one-part", work: [`${e} × (1 − ${T2}/${T1}) = ${num(e * (1 - T2 / T1))}`] },
            { value: (e * T2) / T1, why: "The temperatures are swapped. The vanes pay for the step forward, so T₁ belongs under ε + w.", mistake: "wrong-box", work: [`${e} × ${T2} / ${T1} = ${num((e * T2) / T1)}`] },
          ],
          typed: { unit: zj, hint: "Who pays for a step forward, and how much? Who pays for a step back? Set the two exponents equal." },
          solution: [`Forward: the vanes pay ε + w at ${T1} K. Back: the catch pays ε at ${T2} K.`, balance, `So ε + w = ${e} × ${T1} / ${T2} = ${num(total)}, in units of 10⁻²¹ J.`, `For the load that leaves ${num(total)} − ${e} = ${num(w)}.`],
          sense: `With equal temperatures nothing would be left. For comparison: kT at room temperature is about 4 ${zj}.`,
          proof: () => solve((x) => Math.exp((-10 * e) / T2) - Math.exp((-10 * (e + x)) / T1), 0, 300),
        };
        if (ask === "T1") return {
          question: `${start} The catch is at ${T2} K, and lifting it takes ${e} ${zj}. Each step forward should also do ${num(w)} ${zj} of work on a load. Above which temperature must the vanes be?`,
          right: { value: T1, why: `The vanes pay ${num(total)} where the catch pays ${e}. So their temperature must be ${num(total)}/${e} times as high: ${T1} K.` },
          wrong: [
            { value: (T2 * e) / total, why: `That is colder than the catch, and then the wheel runs backward. The higher price belongs to the vanes, so they need the higher temperature.`, mistake: "wrong-box", work: [`${T2} × ${e} / ${num(total)} = ${num((T2 * e) / total)} K`] },
            { value: (T2 * w) / e, why: `You counted the load alone. The vanes have to lift the catch as well, so they pay ${e} + ${num(w)}.`, mistake: "one-part", work: [`${T2} × ${num(w)} / ${e} = ${num((T2 * w) / e)} K`] },
            { value: T1 - T2, why: `That is how much warmer than the catch the vanes must be. Add it to the ${T2} K.`, mistake: "stopped-early", work: [`${T2} × ${num(w)} / ${e} = ${num(T1 - T2)} K more`] },
          ],
          typed: { unit: "K", hint: "How much do the vanes pay in one step? By what factor is that more than what the catch pays?" },
          solution: [`Forward: the vanes pay for the catch and the load, ${e} + ${num(w)} = ${num(total)}.`, `Back: the catch pays ${e} at ${T2} K.`, `Both are equally frequent if ${num(total)}/T₁ = ${e}/${T2}.`, `So T₁ = ${T2} × ${num(total)} / ${e} = ${T1} K. Above that the wheel gains.`],
          sense: "The heavier the load, the hotter the vanes must be. Without a load any temperature above that of the catch is enough.",
          proof: () => solve((x) => Math.exp((-10 * total) / x) - Math.exp((-10 * e) / T2), 50, 3000),
        };
        return {
          question: `${start} The vanes are at ${T1} K and the catch at ${T2} K. With the largest load each step does ${num(w)} ${zj} of work. How much energy does it take to lift the catch?`,
          right: { value: e, why: `At that load ε/${T2} = (ε + ${num(w)})/${T1}. So the ${T1 - T2} K between them belong to the ${num(w)}, and the ${T2} K belong to ε: ${num(w)} × ${T2} / ${T1 - T2} = ${e}.` },
          wrong: [
            { value: total, why: "That is what the vanes pay in all. The load gets a part of it.", mistake: "stopped-early", work: [`${num(w)} × ${T1} / ${T1 - T2} = ${num(total)}`] },
            { value: (w * T2) / T1, why: `You compared the load with the hot side as if the vanes paid nothing but the load. They pay ε + ${num(w)}.`, mistake: "one-part", work: [`${num(w)} × ${T2} / ${T1} = ${num((w * T2) / T1)}`] },
            { value: (w * (T1 - T2)) / T2, why: "The two temperatures are turned over. ε belongs to the temperature of the catch, and the load belongs to the difference between the boxes.", mistake: "wrong-box", work: [`${num(w)} × ${T1 - T2} / ${T2} = ${num((w * (T1 - T2)) / T2)}`] },
          ],
          typed: { unit: zj, hint: "Set the exponents equal. Then bring everything with ε to one side." },
          solution: [balance, `Multiply out: ${T2} × (ε + ${num(w)}) = ${T1} × ε.`, `So ${T2} × ${num(w)} = (${T1} − ${T2}) × ε, and ${num(T2 * w)} = ${T1 - T2} × ε.`, `ε = ${num(T2 * w)} / ${T1 - T2} = ${e}, in units of 10⁻²¹ J.`],
          sense: "The energy for the catch is lost to the cold box in each step. It is what the engine must give away.",
          proof: () => solve((x) => Math.exp((-5 * x) / T2) - Math.exp((-5 * (x + w)) / T1), 0.01, 1000),
        };
      }
      if (kind === 1) {
        const f = r.pick([3, 4, 5, 6, 8, 9, 10, 16, 20, 25]), slip = r.pick([2, 3, 4, 5, 6, 10, 12, 15]), twice = r.chance(0.4), answer = twice ? f * f : slip * f;
        return twice
          ? {
            question: `Everything is at one temperature. A load makes e^(−w/(k T)) = 1/${f}. Now take twice that force. How many times faster does the wheel run with it as a helping push than it slips with it as a load?`,
            right: { value: answer, why: `Twice the force means twice the work w, so the numbers are 1/${f * f} and ${f * f}. The brackets are ${f * f} − 1 and 1 − 1/${f * f}, and their ratio is ${f * f}.` },
            wrong: [
              { value: 2 * f, why: `You doubled ${f}. But w stands in the exponent, so doubling it squares the number.`, mistake: "log-evenly", work: [`2 × ${f} = ${2 * f}`] },
              { value: f, why: "That is the answer for the first force. The question is about twice that force.", mistake: "stopped-early", work: [`(${f} − 1) / (1 − 1/${f}) = ${f}`] },
              { value: f ** 4, why: `You compared ${f * f} with 1/${f * f} and left out the steps back. The −1 belongs in both brackets.`, mistake: "one-part", work: [`${f * f} / (1/${f * f}) = ${num(f ** 4)}`] },
            ],
            typed: { unit: "times", hint: `What does e^(−w/(k T)) become if w is twice as large? Then work out both brackets.` },
            solution: [`With twice the force each step does twice the work: e^(−2w/(k T)) = 1/${f} × 1/${f} = 1/${f * f}.`, `As a load the bracket is 1/${f * f} − 1 = −${num((f * f - 1) / (f * f), 4)}. That is the slipping.`, `As a push it is ${f * f} − 1 = ${f * f - 1}.`, `${f * f - 1} divided by ${f * f - 1}/${f * f} is ${f * f}.`],
            sense: `The ratio is always the number itself, here ${f * f}. The larger the force, the more the wheel is a one-way street.`,
            proof: () => (grown(2 * Math.log(f)) - 1) / (1 - grown(-2 * Math.log(f))),
          }
          : {
            question: `Everything is at one temperature. A load on the thread makes e^(−w/(k T)) = 1/${f}, and the wheel slips back ${slip} steps a second on average. The same force is now used as a helping push. How many steps a second does the wheel run forward?`,
            right: { value: answer, why: `The brackets are ${f} − 1 with the push and 1 − 1/${f} with the load. The first is ${f} times the second, so ${f} × ${slip} = ${answer}.` },
            wrong: [
              { value: slip, why: "For a smooth wheel that would be so. But a ratchet answers a push much more strongly than a load.", mistake: "averages-exactly", work: [`Same force, same speed: ${slip}`] },
              { value: slip * f * f, why: `You compared ${f} with 1/${f}. In both cases the steps back have to be taken off first.`, mistake: "one-part", work: [`${f} / (1/${f}) = ${f * f}`, `${f * f} × ${slip} = ${num(slip * f * f)}`] },
              { value: slip * (f - 1), why: `${f} − 1 is the bracket for the push, but the bracket for the load is not 1. It is 1 − 1/${f}.`, mistake: "one-part", work: [`${f - 1} × ${slip} = ${num(slip * (f - 1))}`] },
            ],
            typed: { unit: "steps a second", hint: `Work out the bracket e^(−w/(k T)) − 1 for the load and for the push. How do they compare?` },
            solution: [`The speed goes with the bracket e^(−w/(k T)) − 1. The factor in front is the same in both cases.`, `Load: 1/${f} − 1 = −${f - 1}/${f}. This belongs to ${slip} steps a second backward.`, `Push: ${f} − 1 = ${f - 1}.`, `${f - 1} divided by ${f - 1}/${f} is ${f}. So the push is ${f} times as fast: ${f} × ${slip} = ${answer} steps a second.`],
            sense: "The same force, and such a difference: that is the whole meaning of the word ratchet.",
            proof: () => (slip / (1 - grown(-Math.log(f)))) * (grown(Math.log(f)) - 1),
          };
      }
      const hot = r.pick([[450, 1.5], [600, 2], [750, 2.5], [900, 3]] as const), a = hot[1], e = r.pick([2, 3, 4, 5]), w = r.pick([0.5, 1, 1.5, 2, 3]), N = r.pick([1000, 10000]), go = Math.exp(-(e + w) / a), slip = Math.exp(-e), net = N * (go - slip);
      if (w >= e * (a - 1) * 0.85 || net < 10) return null;
      // Steps are whole numbers. The first two are what the vanes and the catch really do, the others come from the wrong thinking below.
      const [ahead, behind, free, coldly, hotly] = [go, slip, Math.exp(-e / a), Math.exp(-(e + w)), Math.exp(-e / a)].map((chance) => Math.round(N * chance));
      const say = (steps: number) => `About ${num(Math.abs(steps))} ${Math.abs(steps) === 1 ? "step" : "steps"} ${steps > 0 ? "forward" : "back"}`;
      return {
        question: `The vanes are at ${hot[0]} K and the catch at 300 K. Count energies in units of k × 300 K, so kT is ${a} at the vanes and 1 at the catch. The catch takes ε = ${e}, the load w = ${num(w)}. How far does the wheel get in ${num(N)} tries?`,
        right: { text: say(ahead - behind), value: net, why: `In ${num(N)} tries the vanes lift catch and load ${num(ahead)} times, and the catch hops up by itself ${num(behind)} times. What is left is ${num(ahead - behind)}.` },
        wrong: r.shuffle([
          { text: say(-behind), value: -N * slip, why: "Those are the steps back alone. The hot vanes make more steps forward than that.", mistake: "one-part", work: [`${num(N)} × e^(−${e}) = ${num(behind)}`] },
          { text: say(ahead), value: N * go, why: `Those are the steps forward. In ${num(behind)} of the tries the catch hops up and the wheel slips back.`, mistake: "one-part", work: [`${num(N)} × e^(−${num(e + w)}/${a}) = ${num(ahead)}`] },
          { text: say(coldly - hotly), value: N * (Math.exp(-(e + w)) - Math.exp(-e / a)), why: "You gave each step the temperature of the wrong box. The vanes pay for the step forward, and they are the hot ones.", mistake: "wrong-box", work: [`Forward: ${num(N)} × e^(−${num(e + w)}) = ${num(coldly)}`, `Back: ${num(N)} × e^(−${e}/${a}) = ${num(hotly)}`, `${num(hotly)} − ${num(coldly)} = ${num(hotly - coldly)} back`] },
          { text: say(free - behind), value: N * (Math.exp(-e / a) - slip), why: "You left out the load. The vanes have to lift it too.", mistake: "one-part", work: [`${num(N)} × e^(−${e}/${a}) = ${num(free)}`, `${num(free)} − ${num(behind)} = ${num(free - behind)}`] },
        ]),
        solution: [
          `Step forward: the vanes pay for the catch and the load, ${e} + ${num(w)} = ${num(e + w)}. Their kT is ${a}. Chance e^(−${num(e + w)}/${a}) = ${num(go)}.`,
          `Step back: the catch pays ${e}, and its kT is 1. Chance e^(−${e}) = ${num(slip)}.`,
          `In ${num(N)} tries that makes ${num(ahead)} steps forward and ${num(behind)} back.`,
          `So the wheel gains ${num(ahead)} − ${num(behind)} = ${num(ahead - behind)} steps.`,
        ],
        sense: `The largest load here would be ${e} × (${a} − 1) = ${num(e * (a - 1))}. With ${num(w)} it still gains.`,
        proof: () => N * (grown(-(e + w) / a) - grown(-e)),
      };
    }
    const kind = r.int(0, 2);
    if (kind === 0) {
      const back = r.pick([0.5, 1, 2, 3, 5, 10, 20]), volts = r.pick([0.08, 0.09, 0.1, 0.11, 0.12, 0.13, 0.14, 0.15, 0.16]), n = volts / 0.0259, gain = num(n, 4), bracket = Math.exp(n) - 1, I = back * bracket, who = r.pick(PEOPLE);
      if (!fits(back * shown(bracket), I)) return null;
      const amps = (x: number) => (x >= 1000 ? `${num(x / 1000, 2)} µA` : `${num(x, 2)} nA`);
      return {
        question: `Against its direction a diode lets only ${num(back)} nA through, however large the voltage. ${who} turns the battery around, so that it helps each electron with ${volts} eV. At room temperature kT is 0.0259 eV. What current flows now? (1 µA is 1,000 nA.)`,
        right: { text: `About ${amps(I)}`, value: I, why: `Each electron gains ${volts} / 0.0259 = ${gain} times kT. The bracket is e^${gain} − 1 = ${num(bracket)}, and the current is ${num(back)} nA times that.` },
        wrong: [
          { text: `${num(back)} nA, as before`, value: "same", why: "It is the same battery the other way around. But a diode answers a push far more strongly than a load.", mistake: "averages-exactly" },
          { text: `About ${amps(back * n)}`, value: back * n, why: `You multiplied by ${gain}, the gain in units of kT. It belongs in the exponent.`, mistake: "log-evenly", work: [`${volts} / 0.0259 = ${gain}`, `${num(back)} × ${gain} = ${num(back * n)} nA`] },
          { text: `About ${amps(back * Math.E * n)}`, value: back * Math.E * n, why: "You multiplied 2.718 by the exponent. It has to be multiplied by itself that many times.", mistake: "ways-add", work: [`2.718 × ${gain} = ${num(Math.E * n, 4)}`, `${num(back)} nA × ${num(Math.E * n, 4)} = ${num(back * Math.E * n)} nA`] },
          { text: `About ${amps(back * 10 ** n)}`, value: back * 10 ** n, why: "You counted powers of ten. The base in Boltzmann's law is 2.718.", mistake: "log-evenly", work: [`10 to the power ${gain} is ${num(10 ** n)}`] },
        ],
        solution: [
          "A diode follows the formula of the ratchet. The voltage takes the place of the load, and with a helping battery w is below zero.",
          `Against its direction the bracket is nearly −1. So ${num(back)} nA is the factor in front of the bracket.`,
          `Now each electron gains ${volts} eV, which is ${volts} / 0.0259 = ${gain} times kT.`,
          `The bracket is e^${gain} − 1 = ${num(bracket)}. The current is ${num(back)} × ${num(bracket)} = ${num(I)} nA.`,
        ],
        sense: `Double the voltage, and the current would grow to about ${amps(back * (Math.exp(2 * n) - 1))}. That is why a diode is opened by a few tenths of a volt.`,
        proof: () => back * (grown(n) - 1),
      };
    }
    const [T1, T2, unit] = r.pick(BOXES), e = unit * r.int(1, unit > 4 ? 4 : 8), best = (e * T1) / T2 - e;
    if (kind === 1) {
      const part = r.pick([0.25, 0.5, 0.75]), w = best * part, total = e + w, Q = total * r.pick([10, 20, 30, 40, 50, 100]);
      if (w < 0.25 || Math.abs(Q - round(Q, 4)) > 1e-9 || Math.abs(w - round(w, 3)) > 1e-9) return null;
      const W = (Q * w) / total;
      return {
        question: `A great many tiny ratchets work side by side. Their vanes are at ${T1} K, their catches at ${T2} K. Lifting a catch takes ε = ${many(e, "unit")}, and each carries a load of w = ${many(w, "unit")}, less than the largest possible. The hot box gives ${num(Q)} J of heat. How much work is done on the loads?`,
        right: { value: W, why: `In each step the vanes pay ${e} + ${num(w)} = ${num(total)} units, and ${num(w)} of them go into the load. So ${num(w)}/${num(total)} of ${num(Q)} J, which is ${num(W)} J.` },
        wrong: [
          { value: Q * (1 - T2 / T1), why: `That is Carnot's limit. It is reached only with the largest load, ${many(best, "unit")}, and then the wheel hardly moves.`, mistake: "one-part", work: [`${num(Q)} × (1 − ${T2}/${T1}) = ${num(Q * (1 - T2 / T1))} J`] },
          { value: (Q * w) / e, why: `You compared the load with the catch. The heat from the hot box pays for both, ${e} + ${num(w)}.`, mistake: "one-part", work: [`${num(Q)} × ${num(w)} / ${e} = ${num((Q * w) / e)} J`] },
          { value: (Q * e) / total, why: "That is the part that goes into the cold box when the catches snap down.", mistake: "stopped-early", work: [`${num(Q)} × ${e} / ${num(total)} = ${num((Q * e) / total)} J`] },
        ],
        typed: { unit: "J", hint: "Follow the energy of one step. What do the vanes pay, and where do the two parts go?" },
        solution: [
          `One step takes ${e} + ${num(w)} = ${num(total)} units of heat from the hot box.`,
          `${e} of these go into the catch and end up as heat in the cold box, ${num(w)} into the load.`,
          `So the share that becomes work is ${num(w)}/${num(total)} = ${num(w / total)}.`,
          `Of ${num(Q)} J that is ${num(W)} J. The steps back give all of this back in the same shares, so they do not change it.`,
        ],
        sense: `It is less than Carnot's share, ${num(1 - T2 / T1)}. A wheel that really moves pays for that with a poorer share.`,
        // Another way: let the steps go one by one, and add up the heat and the work.
        proof: () => { let [heat, work] = [0, 0]; for (let i = 0; i < 1000; i++) { heat += e + w; work += w; if (i % 3 === 0) { heat -= e + w; work -= w; } } return (work / heat) * Q; },
      };
    }
    const W = r.pick([20, 30, 40, 50, 60, 100, 120, 150, 200, 300, 500, 600]), cold = (W * T2) / (T1 - T2), warm = cold + W;
    return {
      question: `A great many tiny ratchets have vanes at ${T1} K and catches at ${T2} K. Their loads are a hair heavier than the largest possible, so they sink slowly. In all, the sinking loads give up ${W} J. How much heat does that carry out of the cold box, at best?`,
      right: { value: cold, why: `For each step ε/w = T₂/(T₁ − T₂) = ${T2}/${T1 - T2}. So the cold box loses ${num(T2 / (T1 - T2))} times as much as the loads give: ${num(cold)} J.` },
      wrong: [
        { value: warm, why: `That is the heat that arrives in the hot box. ${W} J of it come from the loads, and only the rest from the cold box.`, mistake: "stopped-early", work: [`${W} × ${T1} / ${T1 - T2} = ${num(warm)} J`] },
        { value: W, why: "The loads do not turn into cold. They only drive the machine, and it moves more heat than the work it takes.", mistake: "one-part", work: [`${W} J in, ${W} J out`] },
        { value: (W * (T1 - T2)) / T2, why: "The ratio is turned over. A small step in temperature makes it easy to carry much heat, not little.", mistake: "wrong-box", work: [`${W} × ${T1 - T2} / ${T2} = ${num((W * (T1 - T2)) / T2)} J`] },
      ],
      typed: { unit: "J", hint: "In a step back the catch takes ε out of the cold box, and the load gives w. How large is ε compared with w at the balance?" },
      solution: [
        "A step back: the catch hops up with an energy ε from the cold box, the load gives w, and ε + w arrives at the hot vanes.",
        `At the balance (ε + w)/${T1} = ε/${T2}. So ε is to w as ${T2} is to ${T1} − ${T2} = ${T1 - T2}.`,
        `So for each joule from the loads the cold box gives up ${T2}/${T1 - T2} of a joule, in every step the same.`,
        `The loads give ${W} J in all, so the cold box loses ${W} × ${T2} / ${T1 - T2} = ${num(cold)} J.`,
      ],
      sense: "It is the rule of the perfect refrigerator. The closer the two temperatures, the more heat it carries for the same work.",
      proof: () => solve((x) => Math.exp((-0.01 * x) / T2) - Math.exp((-0.01 * (x + W)) / T1), 0, 100000),
    };
  },
};

const CARDS = ["ace", "2", "3", "4", "5", "6", "7", "8", "9", "10", "jack", "queen", "king"] as const;

const orderlyPast: Idea = {
  id: "orderly-past", name: "Order comes from the past", concept: true,
  spot: "Where does the order of something come from? Why is the past different from the future? What does the Sun give us? Could it all be luck?",
  teach: [
    "Wind up a toy car, and it can run for a while. When it has run down, all its energy is still there, as warmth in the room, but it will not go again. Somebody has to wind it up. The world is like that. Whatever goes one way, a fire, a plant, a thought, uses up order that was there before.",
    "Follow the order of a loaf of bread backward: flour, grain, a field, sunlight. The Earth sends out as much energy as it gets. But it gets it from a very hot Sun, in few large lumps, and sends it off as cool heat rays, in some 20 times as many small ones. That difference is what winds us up.",
    "And the Sun? It fell together from a thin cloud, and the cloud came from the early universe, which was spread out very evenly. For things that pull on each other, even is the neat pattern and lumps are the mess. So the world was wound up at the beginning.",
    "Could that have been luck? Luck would be stingy. It would give us just as much order as we have seen so far, and nothing behind the next hill. But each new telescope finds more of the same order. So the past really was orderly. Why it was so, nobody knows.",
  ],
  see: {
    demo: { plot: "hopping" },
    guess: "Take 400 atoms and run the film backward. Cover the right half of the graph with your hand, and look only at the left half. Can you tell from this part alone that the film runs backward? Then take your hand away.",
    saw: "The left half only trembles around one half, between 0.45 and 0.56. It looks the same both ways, and nobody could tell the direction. Only on the right, where the line climbs to the top, does the film give itself away. You see the direction near the orderly moment and nowhere else.",
  },
  plan: [
    "Ask where the order was before. Something orderly must have been used up.",
    "Follow the energy too, and note at which temperature it comes and goes. The amount alone tells nothing.",
    "Look at everything together: what gets more orderly here is paid for elsewhere.",
    "If luck is offered as the reason, ask what luck would predict for the next thing you look at.",
  ],
  say: {
    ask: "The laws are the same both ways. So why do we remember yesterday and not tomorrow?",
    points: ["A memory is a trace that something has left", "A trace needs something orderly first, like a blank page", "The past was more orderly than the present", "So traces tell of the side where there was more order"],
    model: "A memory is a trace, like a footprint. For a footprint there has to be smooth sand first, something orderly in which an event can leave its mark. The world was more orderly in the past than it is now, so there are traces of the past. Of tomorrow there are none, because on that side there is less order and not more. The laws alone would not make this difference.",
  },
  step: "Where does our order come from?",
  before: { lesson: "laws-of-thermodynamics", what: "that the total entropy never shrinks, and how something can still get more orderly at the cost of something else" },
  make: fromCases({
    1: [
      (r): Case => {
        const who = r.pick(["A forest", "The whole Earth", "A green meadow", "The sea with all that lives in it"]), kid = r.pick(PEOPLE);
        return {
          question: `Over the years ${who.charAt(0).toLowerCase()}${who.slice(1)} gives off just as much energy as it gets from the Sun. ${kid} asks what sunlight is good for, then. What do you answer?`,
          right: ["Its energy comes with little entropy and leaves with much", "The light comes from about 5,800 K, the heat rays leave at about 250 K. What is gained is the difference in entropy."],
          wrong: [
            ["More energy comes in than goes out, and life uses up the rest", "Then it would get hotter and hotter. Energy is not used up. As much leaves as arrives.", "energy-is-the-gain"],
            ["It is good for nothing, because in and out are equal", "The amounts are equal, but not the temperatures. The same joule carries far more entropy when it leaves.", "one-part"],
          ],
          solution: ["The energy balance is even: as much leaves as arrives.", "Entropy is energy divided by temperature. A joule at 5,800 K brings little, the same joule at 250 K takes away about 23 times as much.", "So each joule carries off more entropy than it brought. By that much, something here may get more orderly."],
          sense: "One lump of sunlight comes, and about 20 weak lumps of heat leave.",
          because: "Look at a plant at night. No light comes in, and it can build no sugar. It lives on what it built by day and gives off heat all the while. Keep it in the dark for weeks, and it falls apart.",
        };
      },
      (r): Case => {
        const [event, reason, wrongSide, brief] = r.pick([
          ["Water in the freezer turns into ice, and ice is more orderly than water", "the refrigerator gives off more entropy to the kitchen than the ice loses", "the ice", "the kitchen gains more entropy"],
          ["A seed grows into a tree, and the air and water in it become more orderly", "the sunlight that it uses leaves as heat with far more entropy", "the tree", "its heat carries off more entropy"],
          ["A child tidies a room, and everything is in its place again", "the child's body burns food and gives off heat all the while", "the room", "the child gives off heat all the while"],
          ["Salt crystals grow in a drying drop, and their atoms stand in neat rows", "the water that leaves takes up far more entropy than the crystals lose", "the crystals", "the water that leaves gains more entropy"],
          ["A bird builds a neat nest out of twigs that lay around", "the bird burns its food and warms the air around it", "the nest", "the bird warms the air around it"],
        ] as const);
        return {
          question: `${event}. Does that break the rule that disorder grows?`,
          right: [`No, because ${brief}`, "The rule is about everything together. One part may get more orderly if another pays for it."],
          wrong: [
            ["Yes, because here order has come out of disorder", `You looked at ${wrongSide} alone. Count all that takes part, and disorder has grown.`, "one-part"],
            ["No, because the energy has stayed the same", "The energy does stay the same, but that settles nothing. It would stay the same even if the rule were broken.", "energy-is-the-gain"],
          ],
          solution: ["The rule speaks of all things together that take part.", `Here one part gets more orderly: ${wrongSide}.`, `Now look for the rest: ${reason}.`, "Added up, the entropy has grown."],
          sense: "If you find order that comes from nowhere, you have not looked far enough yet.",
          because: `Shut the whole thing into a perfectly closed box, with nothing going in or out. Then it comes to an end after a while, and ${wrongSide === "the crystals" ? "nothing new grows" : "no new order is made"}.`,
        };
      },
      (r): Case => {
        const [trace, page, event] = r.pick([["footprints in the snow", "smooth snow", "somebody walked there"], ["a scratch in new paint", "smooth paint", "something sharp passed over it"], ["a note in a notebook", "a blank page", "somebody wrote something down"], ["a picture on a film", "a film that was not yet exposed", "light fell on it"], ["tire tracks in fresh sand", "smooth sand", "a car went by"]] as const);
        return {
          question: `From ${trace} you can read what happened yesterday. Nothing like that tells you about tomorrow. Why?`,
          right: ["Something orderly was there before, and the event marked it", `A trace needs order that was there before, here ${page}. That is why traces tell only of the side with more order, the past.`],
          wrong: [
            ["The basic laws let causes work only forward in time", "The basic laws are the same both ways. The difference lies in the state of the world, not in the laws.", "law-forbids"],
            ["Such marks come by chance just as easily before the event as after it", "Then you would never trust a trace. For such marks countless grains would have to fall into place by accident.", "lucky-accident"],
          ],
          solution: [`Before the event there was ${page}. That is an orderly state.`, `Then ${event}. A part of the order is gone, and in its place there is a mark.`, "So a trace needs two things: order before it, and an event.", "Toward the future there is less order, not more, and nothing in which tomorrow could already have left its mark."],
          sense: "Your memory works in the same way. That is why you know yesterday and not tomorrow.",
          because: `On ${page.replace("smooth", "trampled").replace("a blank", "a scribbled").replace("a film that was not yet exposed", "a film that was already full")} you can read hardly anything. Once the order is used up, no more traces can be left.`,
        };
      },
    ],
    2: [
      (r): Case => {
        const i = r.int(0, 8), run = CARDS.slice(i, i + 4), next = CARDS[i + 4], other = r.pick(CARDS.filter((_, j) => j < i || j > i + 4));
        return {
          question: `You shuffle a pack of 52 cards well and turn over four: ${run.join(", ")}. By pure luck they are in a row. What about the fifth card?`,
          right: [`1 time in 12 it is ${an(next)}, just as often as ${an(other)}`, `Four of the 48 cards that are left are ${next}s, and four are ${other}s. Luck reaches no farther than the cards you have seen.`],
          wrong: [
            [`It is very likely ${an(next)}, because the row goes on`, "The pack knows nothing about the row. If the first four came by luck, the fifth is still open.", "lucky-accident"],
            [`It can hardly be ${an(next)}, because the luck is used up`, "Luck is not used up. The cards that are left do not remember what came before.", "averages-exactly"],
          ],
          solution: ["52 − 4 = 48 cards are left, in an order that nobody knows.", `Four of them are ${next}s: 4 in 48 is 1 in 12.`, `Four of them are ${other}s, so that has the same chance.`, "An accident reaches as far as you have looked, and no farther."],
          sense: "If the fifth, the sixth and the tenth card do go on with the row, you should no longer believe that the pack was shuffled.",
          because: "Do it many times and keep only the cases that begin with this row. In these cases the fifth card shows every value that is left equally often, except the four that have already come once.",
        };
      },
      (r): Case => {
        const [thing, seen, more] = r.pick([["a pack of cards", "the first 10 cards come out in perfect order", "the next 10 as well"], ["a box of dice", "the first 10 dice all show a six", "the next 10 as well"], ["a pile of coins on the floor", "the first 20 coins you look at all show heads", "the next 20 as well"], ["a heap of loose pages", "the first 10 pages lie in the right order", "the next 10 as well"]] as const), who = r.pick(PEOPLE);
        return {
          question: `${who} says that ${thing} was thoroughly shaken up. But ${seen}, and then ${more}. What should you conclude?`,
          right: ["It was never shaken up. The order was there from the start", "Luck would have ended where your look ended. If the order goes on wherever you look, it is no accident."],
          wrong: [
            ["It was a large piece of luck, and such things happen", "Luck has to pay again for each piece. If the first ones were luck, the next ones would have been anything at all.", "lucky-accident"],
            ["The pieces must attract each other when they are in order", "No such pull is needed, and there is none. They were never mixed.", "pull-behind-it"],
          ],
          solution: ["Suppose it was luck. Then the order reaches no farther than it must, up to where you have looked.", "So the next pieces should show no order at all.", "They do show it. So the guess with the luck is wrong.", "That is how we reason about the universe too: each new telescope finds the same order again."],
          sense: "In daily life you would think so at once. Nobody believes in 20 sixes in a row by chance.",
          because: "Compare the two stories in numbers. \"Never shaken\" predicts the next pieces with certainty. \"Luck\" gives them a chance of less than one in a million. The first story wins each time it is right again.",
        };
      },
      (r): Case => {
        const [cloud, lump] = r.pick([["A thin, even cloud of gas in space", "a glowing star"], ["A thin, even cloud of dust around a young star", "a few hot planets"], ["A thin, even gas that filled the early universe", "stars and galaxies"]] as const);
        return {
          question: `A gas in a box spreads out evenly. ${cloud} does the opposite: it falls together into ${lump}. Has the rule that disorder grows failed?`,
          right: ["No, because the hot lump and its light hold more disorder", "The atoms have fewer places, but far more speeds, and the light has no end of places to go."],
          wrong: [
            ["Yes, because a lump is more orderly than an even gas", "You counted the places of the atoms only. Count their speeds and the light as well, and the lumps have far more ways.", "one-part"],
            ["No, because a lump has less energy than a cloud", "The total energy is the same, for what is missing in the lump has left as light. But energy does not decide this. The number of ways does.", "energy-is-the-gain"],
          ],
          solution: ["Falling together takes away places, but it makes the atoms fast. They gain ways to move.", "The hot lump glows, and its light spreads through the whole sky. That alone makes vastly many new ways.", "Added up, there are far more ways than before.", "So for things that pull on each other over large distances, smooth is the neat pattern, and lumps are the mixed one."],
          sense: "That is why the even gas of the early universe was a state of very high order, although it looks like the opposite.",
          because: "Try to run it backward. All the light would have to come back from everywhere and drive the lump apart again. That would take the same perfect aim as an egg that mends itself.",
        };
      },
      (r): Case => {
        const what = r.pick(["The air in a hall at 20 °C", "The water of a lake at 15 °C", "The ground under a town at 10 °C"]), who = r.pick(PEOPLE);
        return {
          question: `${what} holds a huge amount of energy. A lump of burning coal holds far less. Why can ${who} run an engine on the coal and not on the other?`,
          right: ["The coal is much hotter than its surroundings, the other is not", "Only a difference in temperature can be turned into work. Where everything is equally warm, the order is used up."],
          wrong: [
            ["The coal has the better kind of energy, and it is used up in the engine", "There are no two kinds, and none is used up. Afterwards all of it is in the air. What is gone is the difference.", "energy-is-the-gain"],
            ["A law forbids taking heat out of cool things", "Every refrigerator does it. But it takes work, instead of giving any.", "law-forbids"],
          ],
          solution: ["An engine takes heat at a high temperature and gives some of it off at a low one.", "The share that can become work is at most 1 − T₂/T₁.", "For the coal T₁ is far above T₂. For the other the two are equal, and the share is zero.", "The order of the coal is old sunlight. The order of the lukewarm thing has long been used up."],
          sense: "This is why nobody pays for lukewarm air, though it is full of energy.",
          because: "Take the lake to a place where everything around is at −30 °C. Suddenly it can run an engine, with the same energy as before. So the difference counted, not the amount.",
        };
      },
    ],
    3: [
      (r): Case => {
        const who = r.pick(["trees", "algae", "grass", "wheat"]);
        return {
          question: `Imagine that the whole sky glowed evenly at 255 K, as warm as the Earth looks from outside, and that the Earth got just as much energy from it as it now gets from the Sun. Could ${who} grow?`,
          right: ["No, because the energy would come and go at one temperature", "Growing means making order, and that has to be paid for. Here nothing could be paid with."],
          wrong: [
            ["Yes, because the amount of energy would be the same", "The amount is the same. But a joule that comes at 255 K brings as much entropy as it takes away.", "energy-is-the-gain"],
            ["Yes, but only in the warm places, where more of this light arrives", "It would arrive evenly from everywhere, and everything would settle at 255 K. There would be no warm places.", "one-part"],
          ],
          solution: ["With such a sky everything on the Earth would soon be at 255 K.", "A joule would bring 1/255 = 0.0039 J/K of entropy and take away 0.0039 J/K when it leaves.", "Now it brings only 1/5,800 = 0.00017 J/K. The difference is what plants live on.", "Without it nothing could get more orderly. It would be the ratchet at one temperature again."],
          sense: "So it is the small hot Sun in a large dark sky that keeps us going, and not the amount of energy.",
          because: "A bath of light at one temperature is in balance with matter at this temperature: each molecule that it builds up it breaks down just as often. So on average nothing is ever built.",
        };
      },
      (r): Case => {
        const [state, start, end] = r.pick([["a glass of water with a half-melted ice cube in it", "a larger ice cube", "a glass of water without ice"], ["a cup of coffee with a cloud of milk that is half spread out", "a small drop of milk", "evenly mixed coffee"], ["a room with a puff of perfume that has spread through half of it", "all the perfume near the bottle", "perfume all over the room"]] as const);
        return {
          question: `You are shown only one moment: ${state}. You know the basic laws and how to count ways, and nothing else. What would the counting alone say about ten minutes earlier?`,
          right: [`Most likely ${end}, just as for ten minutes later`, "The laws are the same both ways, so the count is too. That this is wrong shows that a fact about the past is missing."],
          wrong: [
            [`Most likely ${start}, because disorder was smaller then`, "That is true, but you know it from experience. The laws and the counting do not tell before from after.", "law-forbids"],
            ["Nothing at all, because counting works only toward the future", "The count does not ask which way time runs. Most motions that pass through this moment come from disorder and go back to it.", "one-part"],
          ],
          solution: ["Among all motions that pass through this moment, most lead to more disorder a little later.", "The laws are the same both ways. So most of them also come from more disorder a little earlier.", `So counting alone gives the same for ten minutes earlier as for ten minutes later: ${end}. This moment would then be a rare accident.`, `Experience says otherwise: ${start}. So one thing has to be added to the laws: the past was orderly.`],
          sense: "This is the deepest point of the lesson. The arrow is not in the laws. It is in how the world began.",
          because: "Look at the graph of the hopping atoms with few atoms. Now and then the line climbs a bit by accident. On both sides of such a small peak it goes down again, before it and after it.",
        };
      },
      (r): Case => {
        const [find, whole, next] = r.pick([["a coin with the head of a king", "a whole kingdom with a king, a mint and thousands of coins", "the next coin that you dig up would show anything at all"], ["the bone of a huge animal in a rock", "a whole world of such animals", "the next bone would fit no animal at all"], ["a clay tablet with writing on it", "a whole town with people who could write", "the next tablet would be covered with meaningless scratches"], ["a stone wheel", "a whole people who drove carts", "the next piece would belong to nothing"]] as const);
        return {
          question: `You find ${find}. Suppose somebody claims that all order came about by accident. What would then be the most likely story?`,
          right: ["This one thing came together by luck, and nothing else ever existed", `One small thing by accident is far more likely than ${whole}. So ${next}.`],
          wrong: [
            [`There was ${whole}, for that explains the find best`, "It is the true story. But by accident it is vastly less likely, because far more atoms would have to fall into place.", "lucky-accident"],
            ["None at all, because the laws of motion forbid such accidents", "They forbid nothing of the kind. Such accidents are only hopelessly rare.", "law-forbids"],
          ],
          solution: ["Luck has to pay for each atom that falls into place.", `For one thing alone that is already hopelessly rare. For ${whole} it is far, far rarer.`, `So with pure luck you should expect just the one find, and ${next}.`, "But finds keep fitting together. So the past was orderly, and that is why we may trust traces."],
          sense: "Whoever digs in the ground bets on an orderly past every day, and wins.",
          because: "Count in halves. If one find needs a thousand lucky halves and the whole world around it a million, then the lone find is likelier by a factor of 2 multiplied by itself 999,000 times.",
        };
      },
      (r): Case => {
        const tool = r.pick(["a larger telescope", "a telescope in space", "a telescope for heat rays", "a telescope for radio waves"]), who = r.pick(PEOPLE);
        return {
          question: `${who} thinks that the universe is old and mixed, and that we live in a rare patch of order that came by accident. Now ${tool} looks at a part of the sky that nobody has seen before. What should it find, if that were so?`,
          right: ["Disorder, for an accident reaches no farther than it must", "Each star more makes the accident far rarer. So the likeliest accident is the smallest one that still has us in it."],
          wrong: [
            ["More stars and galaxies, for the same laws hold everywhere", "The laws do hold everywhere. But they do not make order by themselves, so there would be no reason to expect it there.", "law-forbids"],
            ["More stars and galaxies, for the lucky patch may well be large", "It may be, but a large one is vastly rarer than a small one. By far the most lucky patches are as small as possible.", "lucky-accident"],
          ],
          solution: ["Small accidents are far more likely than large ones.", "One Sun and one Earth would be enough for us to be here. All the other stars would be extra luck, paid for again and again.", "So the guess predicts disorder wherever nobody has looked yet.", "In fact each new telescope finds the same order. So the guess is wrong, and the universe really began in an orderly state."],
          sense: "It is the shuffled pack once more: card after card comes out in the right order.",
          because: "Think of hearing one clear word in the crackle of an old radio. If it was an accident, crackle follows. If a whole speech follows, there was a speaker.",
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
      options: [{ mistake: "unusual-not-impossible", work: ["The planet goes around the wrong way", "So the film must be running backward"] }, { mistake: "unusual-not-impossible", work: ["The ball flies the other way", "So the film must be running backward"] }, null],
      solution: [
        "Turn the velocities around in each film, and ask whether somebody could have started the motion like that.",
        "The planet goes around the other way. The pull of the star is the same at each place, so this path is allowed as well.",
        "The ball bounces from wall to wall. A springy bounce runs backward just as it runs forward.",
        "The ball in the grass gives its motion to countless atoms and stops. Backward, all these atoms would have to push it at the same moment and in the same direction.",
        "No law forbids that. But nobody has ever seen it, so here you would notice at once.",
      ],
      sense: "In the first two films one body moves. In the third a crowd takes part, and that makes the difference.",
    },
    // Four atoms bounce about in a box. What is the chance, in percent, that all are in the left half?
    "1pemk71": {
      idea: "chance-of-order", level: 1,
      typed: [
        { value: 12.5, why: "You counted 2 ways for each atom and added them to 8. But each way of one atom goes with each way of the others: 2 × 2 × 2 × 2 = 16.", mistake: "ways-add", work: ["4 × 2 = 8", "1 in 8 is 12.5 percent"] },
        { value: 50, why: "That is the chance for one atom. All four have to be there at the same moment.", mistake: "one-part", work: ["½ is 50 percent"] },
        { value: 0.0625, why: "That is the share as a plain number, and it is right. In percent it is a hundred times as much.", mistake: "stopped-early", work: ["½ × ½ × ½ × ½ = 0.0625"] },
        { value: 16, why: "That is the number of ways. Only 1 of the 16 has all atoms on the left.", mistake: "stopped-early", work: ["2 × 2 × 2 × 2 = 16"] },
      ],
      solution: [
        "The first atom is on the left half of the time.",
        "In half of these cases the second one is there too. That is ½ × ½ = ¼ of the time.",
        "The third and the fourth halve it again: ⅛, and then 1/16.",
        "1/16 = 0.0625, and that is 6.25 percent.",
      ],
      sense: "Toss four coins. All heads comes about once in 16 throws, and it is the same count.",
    },
    // The mixing of milk and coffee goes only one way. Why?
    "1jywtvl": {
      idea: "mixing-wins", level: 2,
      options: [null, { mistake: "law-forbids", work: ["Unmixing is never seen", "So the laws of the collisions must forbid it"] }, { mistake: "pull-behind-it", work: ["The milk goes into the coffee", "So the coffee must be pulling it in"] }],
      solution: [
        "Follow one collision. Two molecules come in and two go out, and the backward collision is allowed as well.",
        "So no single step has a direction, and no law picks a side.",
        "Now count. There are few ways for the milk to be together in a drop and vastly many for it to be spread out.",
        "The molecules wander through all these ways at random, so they are practically always in one of the many mixed ones.",
        "The ways that lead back to a drop do exist. They are so few that you never meet one by chance.",
      ],
      sense: "If a pull were the reason, two gases that hardly notice each other would not mix. But they do.",
    },
    // 1,000 ways in one box, 100 in the other. What happens to the ways and to the entropies?
    "1xksr8r": {
      idea: "entropy-of-ways", level: 1,
      options: [{ mistake: "ways-add", work: ["1,000 + 100 = 1,100 ways"] }, null, { mistake: "log-evenly", work: ["1,000 × 100 ways", "So ln 1,000 × ln 100 for the entropy as well"] }],
      solution: [
        "Take one way of the second box. It goes with each of the 1,000 ways of the first.",
        "The second box has 100 ways, so there are 100 × 1,000 = 100,000 ways together. The ways multiply.",
        "The entropy is k times the logarithm of the ways: ln 1,000 = 6.91 and ln 100 = 4.61.",
        "ln 100,000 = 11.51, and that is 6.91 + 4.61 up to the rounding. The entropies add.",
      ],
      sense: "It must be so: two equal boxes have twice the entropy of one, just as they have twice the energy.",
    },
    // Eight places, 4 red and 4 blue balls. How many different patterns?
    npzzmy: {
      idea: "count-patterns", level: 2,
      typed: [
        { value: 1680, why: "You filled the places one after the other. But the red balls look alike, so each pattern was counted 4 × 3 × 2 × 1 = 24 times.", mistake: "order-counted", work: ["8 × 7 × 6 × 5 = 1,680"] },
        { value: 256, why: "You let every place choose its color freely. But there are exactly 4 red balls, and most of these 256 patterns have more or fewer.", mistake: "every-place-free", work: ["2 multiplied by itself 8 times is 256"] },
        { value: 420, why: "You divided by 4, the number of red balls. But 4 balls have 24 orders, not 4.", mistake: "order-counted", work: ["8 × 7 × 6 × 5 = 1,680", "1,680 / 4 = 420"] },
        { value: 24, why: "That is the number of orders of four equal balls. It is what you have to divide by.", mistake: "stopped-early", work: ["4 × 3 × 2 × 1 = 24"] },
      ],
      solution: [
        "Choose only the places for the red balls. The blue ones fill what is left, in one way.",
        "The first red ball has 8 places to choose from, the next 7, then 6, then 5: 8 × 7 × 6 × 5 = 1,680.",
        "The red balls look alike. Four balls can go into the same four places in 4 × 3 × 2 × 1 = 24 orders, so each pattern was counted 24 times.",
        "1,680 / 24 = 70 patterns.",
      ],
      sense: "With 4 places it was 6, with 6 places 20, and now 70. Each time the neat pattern gets rarer, and it is still only one.",
    },
    // Why can't the tiny ratchet do work out of heat that is all at one temperature?
    gu5aly: {
      idea: "one-temperature", level: 2,
      options: [{ mistake: "better-parts", work: ["A ratchet holds if it is well made", "So the trouble must be that nobody can build it so small"] }, { mistake: "averages-exactly", work: ["The hits from both sides are equal on average", "So they cancel at every moment"] }, null],
      solution: [
        "The axle does jiggle, for at each moment a few more molecules hit from one side than from the other.",
        "A step forward needs the energy ε at the vanes, to lift the catch over a tooth. Its chance is e^(−ε/(k T)).",
        "But the catch has the same temperature. It gets the energy ε by itself just as often, hops up and lets the wheel slip back.",
        "So steps forward and steps back are equally frequent, and the wheel gets nowhere.",
        "Cool the catch, and it holds. But then you have a hot and a cold side, and it is an ordinary engine.",
      ],
      sense: "It must come out like this. Otherwise the heat of the room could lift weights all by itself.",
    },
    // Vanes at 400 K, catch at 300 K, ε = 6. How much work w at most?
    x8gs56: {
      idea: "ratchet-numbers", level: 1,
      typed: [
        { value: 8, why: "8 is what the vanes pay in one step, 6 + w. Of these, 6 go into the catch.", mistake: "stopped-early", work: ["400 × 6 / 300 = 8"] },
        { value: 1.5, why: "You took a quarter of the 6. A quarter is the right share, but it is the share of all that the vanes pay, 6 + w.", mistake: "one-part", work: ["1 − 300/400 = 0.25", "0.25 × 6 = 1.5"] },
        { value: 4.5, why: "The temperatures are swapped. Then the hot vanes would pay less than the 6 units that the catch alone needs.", mistake: "wrong-box", work: ["300 × 6 / 400 = 4.5"] },
        { value: 6, why: "That would be so if the vanes were twice as hot as the catch. They are only 4/3 times as hot.", mistake: "one-part", work: ["w = ε = 6"] },
      ],
      solution: [
        "A step forward: the vanes at 400 K pay 6 for the catch and w for the load.",
        "A step back: the catch at 300 K pays 6 to hop up by itself.",
        "At the largest load both are equally frequent, so the exponents are equal: (6 + w)/400 = 6/300 = 0.02.",
        "Multiply by 400: 6 + w = 8. So w = 2 units.",
      ],
      sense: "2 of 8 units become work, a quarter. Carnot's limit between 400 K and 300 K is 1 − 300/400, a quarter as well.",
    },
    // A load makes e^(−w/(k T)) = 1/5, the same force as a push makes it 5. How many times faster?
    i5psdo: {
      idea: "ratchet-numbers", level: 2,
      typed: [
        { value: 25, why: "You compared 5 with 1/5. But these are only the steps forward. In both cases the steps back have to be taken off, and that is the −1.", mistake: "one-part", work: ["5 / (1/5) = 25"] },
        { value: 4, why: "4 is the bracket for the push. Now compare it with the bracket for the load, 4/5.", mistake: "stopped-early", work: ["5 − 1 = 4"] },
        { value: 20, why: "You took off the steps back for the push, but not for the load. There the bracket is 1/5 − 1.", mistake: "one-part", work: ["5 − 1 = 4", "4 / (1/5) = 20"] },
        { value: 3.2, why: "You took the difference of the two speeds. How many times faster is a ratio.", mistake: "stopped-early", work: ["4 − 4/5 = 3.2"] },
      ],
      solution: [
        "The speed goes with the bracket e^(−w/(k T)) − 1. The first number stands for the steps forward, the −1 for the steps back.",
        "With the push: 5 − 1 = 4.",
        "With the load: 1/5 − 1 = −4/5. The minus says that it slips back.",
        "Compare the sizes: 4 divided by 4/5 is 5. So it runs 5 times faster with the push.",
      ],
      sense: "It is always the number itself. With twice the force it would be 5 × 5 = 25, and the wheel is even more of a one-way street.",
    },
    // If disorder grows, the past must have been more ordered. Why was it?
    "1bn2ql": {
      idea: "orderly-past", level: 2,
      options: [{ mistake: "law-forbids", work: ["The past was more orderly", "So the laws must produce order when you go back in time"] }, null, { mistake: "lucky-accident", work: ["With enough time everything happens once", "So our order can be such an accident"] }],
      solution: [
        "The laws are the same in both directions. By themselves they do not make the past orderly.",
        "Could it be an accident? Then a small patch of order would be far more likely than a large one, and new telescopes should find disorder.",
        "They find the same order everywhere. So it is no accident either.",
        "What is left is a fact about the beginning: the universe began in a very orderly state.",
        "Why it did is an open question. The growth of disorder follows from the count, once there is such a start.",
      ],
      sense: "To say \"nobody knows\" is not giving up here. It says exactly which part is understood and which part is not.",
    },
  },
};
