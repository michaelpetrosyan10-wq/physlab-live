/** The model for all the other coaches. Read README.md in the folder above first. */
import { fromCases, moving, slope, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { an, capital, G_EARTH as g, num, PEOPLE, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "motion-needs-force", habit: "everyday", name: "Motion needs a push",
    thinking: "Everything you push comes to rest when you stop pushing: a book, a cart, a bicycle. So it seems that motion uses up a push, and that something still moving must still be pushed.",
    why: [
      "Slide the same book over a carpet, a table and ice, each time with the same shove. It goes perhaps 20 cm, 1 m and 10 m. Your push was over in all three cases. What changed is how much the floor rubs.",
      "Take the rubbing away completely, and nothing is left that could slow the book down. The Voyager spacecraft have been flying since 1977 with their engines off for nearly all that time, at about 60,000 km/h.",
    ],
    fix: "Ask what could change the motion, not what keeps it going. If nothing pushes or pulls, speed and direction stay as they are.",
    always: "Look for what changes the motion. Keeping it needs nothing.",
  },
  {
    id: "steady-means-no-force", habit: "change", name: "Steady speed means no force",
    thinking: "The speed does not change, so nothing seems to happen, and where nothing happens no force is needed. For a straight line that is right.",
    why: [
      "Swing a full bucket around you in a circle at a steady speed. Your arm has to pull all the time. Let go, and the bucket does not go on around you. It flies off along a straight line.",
      "The velocity has a direction. On a curve the direction changes at every moment, and that is a change of velocity just as speeding up is. Something must pull toward the inside of the curve.",
    ],
    fix: "Ask two questions: does the speed change, and does the direction change? If either one does, there is an overall force.",
    always: "Steady speed on a curve still needs a force toward the inside.",
  },
  {
    id: "one-part-only", habit: "part", name: "Counted only one part",
    thinking: "One thing in the question stands out, such as your own push, and you worked with that. The others are easy to miss, because they are quiet: friction, the weight, a second motion, or what was already there.",
    why: [
      "Pull a rope with 100 N while a friend pulls the other end with 100 N. Nothing moves, though both of you pull hard. If one pull alone decided it, the rope would fly toward you.",
      "The F in F = m a is the total. Nature adds up everything that acts on the thing, and only the sum counts. The same is true of motion: two motions at once are both there, even if one of them is smaller.",
    ],
    fix: "Make the list before you calculate: everything that touches the thing, and gravity. Then use the total.",
    always: "Write the whole list of forces first, and only then calculate.",
  },
  {
    id: "lost-direction", habit: "direction", name: "Lost which way it points",
    thinking: "You used the right sizes and put them together with the wrong sign. It happens quickly, because in the text a force of 20 N looks the same whether it helps or holds back.",
    why: [
      "Push a cart with 50 N while friction holds it back with 20 N. If you add them to 70 N, friction would be helping you. Then a rough floor would be better than ice.",
      "The same with speeds. A ball that comes in at 10 m/s and goes back at 8 m/s has not changed by 2 m/s. First it lost all 10, and then it gained 8 the other way. That is a change of 18.",
    ],
    fix: "Draw one arrow for each thing. Choose one way as plus, and give every arrow its sign before you add.",
    always: "Choose which way is plus, and write a sign in front of every number.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is true and you need it. But it is a number from the middle of the way, and it feels like the answer because it took some work to get there.",
    why: [
      "Units show it. A 1,000 kg car at 20 m/s has a momentum of 20,000 kg·m/s. That is not a force, for a force is in newtons, and it says nothing yet about how long the braking takes.",
      "Braking in 10 seconds takes 2,000 N, and braking in 0.1 second takes 200,000 N. The same 20,000 is in both, so it cannot be the answer to either.",
    ],
    fix: "Before you answer, say what your number is, with its unit. Then compare it with the last sentence of the question.",
    always: "Name your number and its unit, then read the question once more.",
  },
  {
    id: "force-goes-with-speed", habit: "change", name: "Force goes with the speed",
    thinking: "Going up seems to need a stronger push than standing still, and going down a weaker one. When you ride an elevator you do feel heavier and lighter, so the idea has a real root.",
    why: [
      "Remember when you feel it. You are heavier for a second or two at the start, and then nothing, for all the floors in between, though you are still going up fast.",
      "The feeling belongs to the moments when the speed changes. An elevator that goes down and brakes even makes you heavier: you move down, and the floor pushes harder than your weight.",
    ],
    fix: "Forget which way it moves. Ask which way the velocity is changing. The total force points that way.",
    always: "The total force follows the change of velocity, not the velocity.",
  },
  {
    id: "mass-is-weight", habit: "names", name: "Took mass and weight for one thing",
    thinking: "A scale shows kilograms, and in daily life we say that something weighs 5 kg. On the Earth the two always go together, so there is never a reason to tell them apart.",
    why: [
      "Mass is how hard a thing is to get moving. Weight is how strongly gravity pulls on it. On the Moon a 6 kg bowling ball is pulled with 10 N instead of 59 N. You could lift it with one finger. But kick it, and it hurts just as much as here.",
      "The units differ too. Mass is in kilograms and weight in newtons. Near the ground each kilogram is pulled with 9.8 N.",
    ],
    fix: "Use kilograms for m in F = m a. Multiply by 9.8 only when you want the pull of gravity itself.",
    always: "Kilograms say how hard it is to move, newtons how hard it is pulled.",
  },
  {
    id: "only-the-pull", habit: "part", name: "Forgot that heavy is hard to move",
    thinking: "A heavy thing is pulled harder, and that is true. From there it is a short step to say that it must fall faster. For a very long time nearly everyone thought so.",
    why: [
      "Drop a coin and a heavy book at the same moment. They land together. Now put a scrap of paper on top of the book and let go. It falls along with the book, because the book keeps the air away.",
      "Think of ten 1 kg stones falling side by side. Glue them together, and why should they suddenly fall faster? The big stone is pulled ten times as hard, and there is ten times as much to get moving.",
    ],
    fix: "Divide the force by the mass before you say how something moves. The pull alone does not tell.",
    always: "More pull, but more to move as well. Divide before you decide.",
  },
  {
    id: "arrows-as-numbers", habit: "adding", name: "Added arrows like plain numbers",
    thinking: "Two speeds or two pulls, so you added them, as you would add two prices. With arrows that point the same way it even works.",
    why: [
      "Walk 4 m east and then 3 m north. You have walked 7 m, but you are not 7 m from where you began. The straight way back is 5 m. Try it with floor tiles.",
      "When two arrows stand at a right angle, the longest side of the triangle is the result. It is always longer than each of them, and always shorter than their sum.",
    ],
    fix: "Sketch the two arrows tip to tail. At a right angle use Pythagoras. Add plainly only along one line.",
    always: "At a right angle, square, add, and take the root.",
  },
  {
    id: "directions-mix", habit: "direction", name: "Let one direction change the other",
    thinking: "Something thrown fast seems to stay up longer, and a strong sideways motion seems to work against falling. When you throw a ball far, it does fly longer, but only because you also throw it upward.",
    why: [
      "Put two coins at the edge of a table. Flick one so that it flies off sideways, and at the same moment push the other over the edge. Listen: they hit the floor together.",
      "Gravity pulls straight down, so it changes only the motion up and down. The motion across has no force along it. It neither slows the fall nor speeds it up.",
    ],
    fix: "Make two columns, one for across and one for up and down, and never carry a number from one to the other. Only the time belongs to both.",
    always: "Two columns, across and up. Only the time is in both.",
  },
  {
    id: "wrong-share", habit: "reading", name: "Took the wrong share",
    thinking: "You knew that only a part of the pull points along the axis, and you took a share. But the share belongs to the other side of the triangle.",
    why: [
      "Test it with an extreme. If the planet is far out to the right and hardly above the Sun, nearly the whole pull must be along x. So the share along x has to be large when x is large.",
      "With x = 3 and y = 4 the distance is 5. The part along x is 3/5, and the part along y is 4/5. If you swap them, a pull that points mostly up would push mostly sideways.",
    ],
    fix: "The part along x takes x on top, and the part along y takes y. The distance r is always below.",
    always: "Part along x: x over r. Check it with a nearly flat triangle.",
  },
  {
    id: "sign-in-front", habit: "direction", name: "Read only the sign in front",
    thinking: "There is a minus sign in front, and a minus along x means to the left. So the pull seems to go left. That would be right if everything behind the sign were above zero.",
    why: [
      "Put numbers in. Let us be at x = 2 and the other planet at u = 5. Then x − u is −3, and −(−3) is +3. The pull is to the right, toward the other planet.",
      "Now put the other planet at u = 1. Then x − u is 1, and the minus sign in front stays. The pull is to the left, again toward the other planet. The formula turns around by itself.",
    ],
    fix: "Put in small numbers for the places before you say anything about the direction. Then check that gravity pulls toward the other body.",
    always: "Put in two small numbers and see which way it comes out.",
  },
  {
    id: "only-the-change", habit: "change", name: "Gave only the change",
    thinking: "You worked out what happens during the step, and that is the new part, so it feels like the result. But the thing was already somewhere before the step.",
    why: [
      "A car stands at the 100 km mark and drives for one minute at 60 km/h. It moves 1 km. It is now at the 101 km mark, not at the 1 km mark.",
      "Every step of the recipe has two parts: the old value, and what is added in this short time. Leave out the old value, and the motion would begin anew at every step.",
    ],
    fix: "Write \"new = old + change\" and fill in all three places.",
    always: "New equals old plus change. Never leave out the old.",
  },
  {
    id: "grows-evenly", habit: "scaling", name: "Let it grow evenly",
    thinking: "Twice as much of one thing, twice as much of the other. That is true so often, for prices and for distances at a steady speed, that it feels like a law of nature.",
    why: [
      "Look at the real planets. Jupiter is about 5 times as far from the Sun as the Earth. If the time grew evenly, its year would last 5 of ours. It lasts nearly 12, because the way around is longer and it also goes more slowly.",
      "Or the size of a step. With speeds from the middle of the step, half the step leaves a quarter of the error and a tenth of the step leaves a hundredth. You can see it in the graph of this lesson.",
    ],
    fix: "Find the power in the rule before you scale anything. Squares and square roots change the factor.",
    always: "Ask which power it goes with before you double anything.",
  },
  {
    id: "one-end-only", habit: "part", name: "Used one end of the orbit",
    thinking: "The farthest distance looks like the size of the orbit, so you put it into the rule. For a circle there is only one distance, and then nothing can go wrong.",
    why: [
      "A comet that goes out to 17.5 and comes in to 0.5 spends a part of its trip close to the Sun, and there it races. It cannot take as long as a planet that stays at 17.5 all the way around.",
      "What counts is the average of the nearest and the farthest distance. Here that is 9, about half as much, and the time comes out at 27 years instead of 73.",
    ],
    fix: "Add the nearest and the farthest distance and halve the sum. That is the a in the rule.",
    always: "For the time of an orbit, average the two ends first.",
  },
  {
    id: "upside-down", habit: "sums", name: "Put the numbers together the wrong way",
    thinking: "You had the right numbers and the right idea, and then multiplied where you should divide, or the other way around. Under time pressure a formula turns over easily.",
    why: [
      "A quick test shows it. Make one number much larger and ask what should happen. Twice the mass must need twice the force for the same acceleration. If your way gives half the force, it is turned over.",
      "The units tell as well. Kilograms times meters per second, divided by seconds, gives newtons. If you multiply by the seconds instead, you get something that is no force at all.",
    ],
    fix: "Before you trust a formula, ask in words: more of this gives more or less of that?",
    always: "Make one number huge and see if the answer moves the right way.",
  },
];

/** Whole numbers for the sides of a right triangle: across, up, and the long side. */
const TRIPLES = [[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [6, 8, 10], [8, 6, 10], [8, 15, 17], [15, 8, 17], [9, 12, 15], [12, 9, 15], [7, 24, 25], [24, 7, 25], [20, 21, 29], [1.5, 2, 2.5], [2, 1.5, 2.5], [2.5, 6, 6.5]] as const;
const LOADS = [["box", [4, 5, 8, 10]], ["suitcase", [10, 12, 15, 20]], ["shopping cart", [15, 20, 25]], ["sled", [20, 25, 30, 40]], ["sofa", [40, 50, 60]], ["cupboard", [50, 60, 80]]] as const;
/** What a constant push does to something in one second, found by moving it in small steps. */
const gainIn1s = (force: number, mass: number, start = 0) => moving({ vx: start }, () => [force / mass, 0], (b) => b.t > 0.995, 0.01).vx - start;

const ideas: Idea[] = [
  {
    id: "motion-goes-on", name: "Motion goes on by itself", concept: true,
    spot: "The question asks why something keeps moving, what happens when a push ends, or whether a force acts on something that moves steadily.",
    teach: [
      "Imagine an endless sheet of ice, perfectly smooth, with no air above it. You give a stone a shove and it leaves your hand. Now go through everything that could touch it. Your hand? Gone. The ice? It holds the stone up but does not rub. Air? There is none. So who could slow it down? Nobody. Who could turn it? Nobody. It goes on, straight and at the same speed, today, tomorrow and in a million years.",
      "So a steady straight motion is not something that happens. It is what is left when nothing happens. Rest is only one case of it, the one with speed zero.",
      "A force shows itself in a change: faster, slower, or a new direction. A curve is a change even at a steady speed. Something has to pull toward the inside all the time, and when it lets go, the thing takes the straight line it was on at that moment.",
    ],
    see: {
      demo: { module: "projectile", params: { angle: 45, speed: 30, airDensity: 0 }, sliders: ["angle", "speed", "airDensity"] },
      guess: "This ball flies without air. Once it has left the ground, does its distance grow more and more slowly, or evenly? Guess, then run it. After that, turn the air up and run it again.",
      saw: "Without air the distance grows by the same 21 m every second, though nothing pushes the ball forward. With air it falls short, because now something does push: the air, against the motion.",
    },
    plan: [
      "Name the one thing you look at.",
      "List what touches it right now, and gravity. A push that is over does not count.",
      "Ask whether these cancel or whether something is left over.",
      "Nothing left over: straight on, at the same speed. Something left over: the motion changes in that direction.",
    ],
    say: {
      ask: "A friend says: \"An arrow flies because the bow's force is still in it.\" What do you answer?",
      points: ["The bow pushes only while it touches the arrow", "Motion does not need a force to go on", "The arrow slows and falls because of air and gravity", "A force would show itself in a change of the motion"],
      model: "The bow pushes the arrow only as long as the string touches it. After that nothing pushes it forward, and nothing has to. A moving thing goes on by itself. The forces that do act, the air and gravity, are the reason why it slows down and falls, not the reason why it flies.",
    },
    step: "Left alone, things keep going",
    make: fromCases({
      1: [
        (r) => {
          const [thing, place] = r.pick([["An ice hockey puck", "slides over perfectly smooth ice"], ["A stone", "glides over a frozen lake without any rubbing"], ["A steel ball", "rolls along an endless level track without any rubbing"], ["A lost wrench", "drifts away from a space station, far from any planet"], ["A small probe", "coasts between the stars with its engine off"]] as const);
          const speed = r.pick([2, 3, 5, 8, 12]);
          return {
            question: `${thing} ${place} at ${speed} m/s. There is no air. How fast is it an hour later?`,
            right: [`Still ${speed} m/s`, "Nothing pushes against it, so nothing can change its speed."],
            wrong: [["Slower, because motion dies away by itself", "Motion never dies away by itself. Around us friction and air slow things down, and here there is neither.", "motion-needs-force"], ["It has stopped, because nobody pushes it any more", "The push was needed to get it going. To keep going it needs nothing.", "motion-needs-force"]],
            solution: ["What touches it now? No hand, no air, and nothing that rubs.", "So no overall force acts on it.", `Without a force neither the speed nor the direction changes: still ${speed} m/s.`],
            sense: "Friction is so common around us that this feels strange. Space probes do just this for years.",
            because: "If it did slow down, its momentum would have to go into something else, and there is nothing around that could take it.",
          };
        },
        (r) => {
          const [what, who] = r.pick([["A thrown ball is on its way through the air", "the hand"], ["An arrow is in flight", "the bowstring"], ["A kicked football is in the air", "the foot"], ["A golf ball flies over the grass", "the club"]] as const);
          return {
            question: `${what}. Leave the air out. Which forces act on it now?`,
            right: ["Only its weight", `${who.charAt(0).toUpperCase()}${who.slice(1)} pushed only while it touched. Now gravity alone is left.`],
            wrong: [[`Its weight and the push from ${who}`, "That push ended the moment they lost touch. The ball does not carry a force along, only its motion.", "motion-needs-force"], ["None, because nothing touches it", "Gravity does not have to touch anything. It bends the path down all the time.", "one-part-only"]],
            solution: [`Go through what touches it. ${who.charAt(0).toUpperCase()}${who.slice(1)} does not any more.`, "Gravity acts without touching, so the weight is always on the list.", "Nothing else is there. The weight is the only force, and it bends the path downward."],
            sense: "If a push forward were still acting, it would go faster and faster forward. It does not.",
            because: "Its speed across stays the same all the way, which shows that no force acts forward or backward, and it curves downward, which shows that one acts down.",
          };
        },
      ],
      2: [
        (r) => {
          const [thing, inside] = r.pick([["A car drives around a bend at a steady 50 km/h", "toward the inside of the bend"], ["A child sits on a merry-go-round that turns steadily", "toward the middle of the merry-go-round"], ["The Moon goes around the Earth at an almost steady speed", "toward the Earth"], ["A runner takes the curve of a track at a steady 6 m/s", "toward the inside of the curve"], ["A speed skater glides around a curve without getting slower", "toward the inside of the curve"]] as const);
          return {
            question: `${thing}. What about the total force?`,
            right: [`It points ${inside}`, "The direction of the motion changes all the time, and it changes toward the inside. So the total force points there."],
            wrong: [["It is zero, because the speed is steady", "Steady speed is not steady velocity. With no force at all the path would be straight.", "steady-means-no-force"], ["It points forward, along the motion", "A force forward would make it faster, and the speed is steady.", "motion-needs-force"], ["It points outward, away from the middle", "A force outward would bend the path outward. What you feel is your body trying to go straight on.", "lost-direction"]],
            solution: ["The speed stays the same, so no force acts forward or backward in total.", "The direction changes, so there is a total force.", `The path bends ${inside}, and the force points the way the motion is bent.`],
            sense: "On an icy bend this force is missing, and cars go straight on into the field.",
            because: "Take the difference of two velocity arrows a moment apart. They are equally long, and the little arrow between their tips points inward.",
          };
        },
        (r) => {
          const [thing, back] = r.pick([["An airplane flies level and straight at a steady 900 km/h", "the drag of the air"], ["A cyclist rides along a straight level road at a steady 25 km/h", "the air and the tires"], ["A train rolls along a straight level track at a steady 120 km/h, pulled by its engine", "the air and the wheels"], ["A boat goes straight ahead at a steady 10 km/h with its motor running", "the water"]] as const);
          return {
            question: `${thing}. How does the push forward compare with what holds it back?`,
            right: ["They are equally large", "Nothing about the motion changes, so everything that acts on it adds up to zero."],
            wrong: [["The push forward is larger, or it would not move", "Then it would get faster and faster. A larger push was needed only while it was speeding up.", "motion-needs-force"], ["The push forward is smaller, because it is already moving", "Then it would slow down. Speed and direction are steady, so the two must cancel.", "force-goes-with-speed"]],
            solution: ["The speed is steady and the path is straight, so the velocity does not change.", "No change means that the total force is zero.", `The push forward must be just as large as ${back} holding it back.`],
            sense: "If either one were larger, it would show at once on the speedometer.",
            because: "Switch off the push and it slows down, push harder and it speeds up. Steady motion lies exactly between these two cases.",
          };
        },
      ],
      3: [
        (r) => {
          const [thing, holder, plain] = r.pick([["A ball on a string is whirled around in a circle on smooth ice", "the string breaks", "It slides"], ["A hammer thrower turns with the hammer on its wire", "the thrower lets go", "Seen from above, it flies"], ["A pebble is stuck in the tread of a spinning wheel", "the pebble comes loose", "It flies"], ["A marble runs along a curved wall that lies flat on a table", "the wall ends", "It rolls"]] as const);
          return {
            question: `${thing}. At one moment ${holder}. Which way does it go right after that?`,
            right: ["Straight on, in the direction it was moving at that moment", "Nothing bends its path any more, so it keeps the velocity it has just then."],
            wrong: [["Straight away from the middle", "It was never moving away from the middle. It was moving along the circle, and it goes on in that direction.", "lost-direction"], ["On along the curve, more and more loosely", "Bending the path needs a force toward the inside, and that force is gone. Nothing remembers the curve.", "motion-needs-force"]],
            solution: ["Until now a pull toward the inside bent the path.", "At this moment the pull ends. From here on nothing acts across the motion.", `Without a force the velocity stays as it is. ${plain} off along the straight line that touches the circle at that point.`],
            sense: "Sparks from a grinding wheel and mud from a tire fly off in just this way.",
            because: "A film with very short steps shows the velocity arrow at each point lying along the circle, never pointing outward.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), v = r.pick([4, 5, 6, 8]);
          return {
            question: `${who} stands in a train that moves smoothly and straight at 30 m/s, and throws a ball straight up at ${v} m/s. Where does it come down? Leave the air out.`,
            right: [`Back in ${who}'s hand`, "The ball already had the 30 m/s of the train, and nothing takes them away while it is in the air."],
            wrong: [[`Behind ${who}, because the train moves on`, "The ball moves on as well, at the same 30 m/s. It needs no push for that.", "motion-needs-force"], [`In front of ${who}, because the train gives it extra speed`, "Both have the same speed forward, so neither gets ahead.", "lost-direction"]],
            solution: [`Before the throw the ball, ${who} and the train all move forward at 30 m/s.`, "The throw adds a motion upward. Nothing pushes the ball forward or backward while it is in the air.", `So it keeps its 30 m/s, and stays above ${who}'s hand all the time.`],
            sense: "In a smooth train you can pour a drink as you would at home.",
            because: `Seen from inside the train nothing moves forward at all, and there a ball thrown straight up at ${v} m/s falls straight back down.`,
          };
        },
      ],
    }),
  },
  {
    id: "total-force", name: "The total force decides",
    spot: "Forces, a mass and an acceleration are in play: a push with friction, an elevator, something hanging on a cable, one thing pulling another.",
    teach: [
      "Think of F = m a as an account. On the left stands everything that pays in or takes out: each force on the thing, with its sign. On the right stands what comes of it: the mass times the acceleration. The law never speaks about one force alone. It speaks about the sum.",
      "Take a 10 kg box. You push with 50 N to the right, and the floor rubs with 20 N to the left. The sum is 30 N to the right. Every kilogram gets 3 N, so the box gains 3 m/s every second. Your 50 N have not gone. 20 of them are busy with the friction.",
      "It works backward as well. If you see how the motion changes, you know the sum, even when one of the forces is hidden. A box at rest, or one that glides steadily, tells you that the sum is zero.",
      "Look at one thing at a time. For the box, only forces on the box count, not the ones the box puts on you or on the floor.",
    ],
    see: {
      demo: { module: "incline", params: { angle: 0, mass: 5, staticFriction: 0.4, kineticFriction: 0.3, appliedForce: 15 }, sliders: ["appliedForce", "mass", "kineticFriction"] },
      guess: "The ground is level here. A push of 15 N acts on a 5 kg block. Does it move? Then raise the push to 30 N. Will the acceleration be 6 m/s², as 30 / 5 says?",
      saw: "At 15 N it stays put, since the ground can hold back almost 20 N. At 30 N it moves, but at about 3 m/s², not 6. The friction of the sliding block takes about 15 N, and only what is left over speeds it up.",
    },
    plan: [
      "Choose the one thing you look at.",
      "List every force on it: gravity, and one for each thing that touches it.",
      "Choose which way is plus. For something that speeds up, that way is handy.",
      "Add them with their signs. The sum is m a.",
      "Solve for what is asked, and see whether its size makes sense.",
    ],
    say: {
      ask: "Why do you feel heavy when an elevator sets off upward, though you do not get any heavier?",
      points: ["Two forces act on you: your weight and the push of the floor", "Your weight stays the same", "To speed you up, the floor must push harder than your weight", "What you feel is the push of the floor"],
      model: "Two forces act on me, my weight down and the floor's push up. My weight never changes. To get me moving upward the total must point up, so the floor has to push harder than my weight. That stronger push under my feet is what I feel as being heavy. Once we go up steadily, the two are equal again.",
    },
    step: "Work one through: the elevator sets off",
    make: (r, level): Made | null => {
      if (level === 1) {
        const [thing, masses] = r.pick(LOADS), m = r.pick(masses), a = r.pick([0.5, 1, 1.5, 2, 2.5, 3]), rub = 5 * r.int(1, 12), total = m * a, push = total + rub, who = r.pick(PEOPLE);
        if (r.chance(0.3)) return {
          question: `${who} wants ${an(m)} kg ${thing} to speed up at ${a} m/s². How large must the total force on it be?`,
          right: { value: total, why: `Each kilogram needs ${num(a)} N, and there are ${m} of them: ${m} × ${a} = ${num(total)} N.` },
          wrong: [
            { value: m * g, why: `That is the weight of the ${thing}, the pull of gravity on it. It does not say how it speeds up.`, mistake: "mass-is-weight", work: [`${m} × 9.8 = ${num(m * g)} N`] },
            { value: m / a, why: "You divided. But a larger acceleration needs more force, not less.", mistake: "upside-down", work: [`${m} / ${a} = ${num(m / a)}`] },
            { value: m * a * g, why: "The 9.8 is not needed here. The kilograms themselves go into F = m a.", mistake: "mass-is-weight", work: [`${m} × 9.8 = ${num(m * g)}`, `${num(m * g)} × ${a} = ${num(m * a * g)}`] },
          ],
          typed: { unit: "N", hint: "The total force is mass times acceleration." },
          solution: [`One newton gives 1 kg an acceleration of 1 m/s². For ${a} m/s² each kilogram needs ${num(a)} N.`, `For ${m} kg that is ${m} × ${a} = ${num(total)} N.`],
          sense: "A newton is about the weight of a small apple.",
          proof: () => solve((f) => gainIn1s(f, m) - a, 0, 5000),
        };
        if (push > 400) return null;
        return {
          question: `${who} pushes ${an(m)} kg ${thing} across the floor with ${num(push)} N. Friction holds it back with ${rub} N. What is its acceleration?`,
          right: { value: a, why: `The total is ${num(push)} − ${rub} = ${num(total)} N, and ${num(total)} / ${m} = ${a} m/s².` },
          wrong: [
            { value: push / m, why: `You used the push of ${num(push)} N alone. That would be right only without friction.`, mistake: "one-part-only", work: [`${num(push)} / ${m} = ${num(push / m)} m/s²`] },
            { value: (push + rub) / m, why: `You added the friction. It points against the push, so it has to be taken away.`, mistake: "lost-direction", work: [`${num(push)} + ${rub} = ${num(push + rub)} N`, `${num(push + rub)} / ${m} = ${num((push + rub) / m)} m/s²`] },
            { value: total, why: `${num(total)} N is the total force. One step is left: share it among the ${m} kilograms.`, mistake: "stopped-early", work: [`${num(push)} − ${rub} = ${num(total)}`] },
            { value: m / total, why: "You divided the wrong way around. More force must give more acceleration.", mistake: "upside-down", work: [`${m} / ${num(total)} = ${num(m / total)}`] },
          ],
          typed: { unit: "m/s²", hint: "The F in the law is the total force. The push and the friction point opposite ways." },
          solution: ["Along the floor two forces act: the push forward and the friction backward.", `Take forward as plus. The total is ${num(push)} − ${rub} = ${num(total)} N.`, `The total is m a, so a = ${num(total)} / ${m} = ${a} m/s².`],
          sense: `It gains ${a} m/s every second. That is slower than something falling, as it should be for a push by hand.`,
          proof: () => gainIn1s(push - rub, m),
        };
      }
      if (level === 2) {
        const m = r.pick([40, 50, 55, 60, 65, 70, 75, 80]), a = r.pick([0.8, 1, 1.2, 1.5, 1.8, 2, 2.5]), up = r.chance(0.5), faster = r.chance(0.5), sign = up === faster ? 1 : -1;
        const floor = m * (g + sign * a), weight = m * g, other = m * (g - sign * a), tricky = !faster, who = r.pick(PEOPLE);
        const tell = up ? (faster ? "sets off upward and gains speed" : "is going up and slows down for the next stop, losing speed") : faster ? "sets off downward and gains speed" : "is going down and slows down for the next stop, losing speed";
        const way = sign > 0 ? "up" : "down";
        return {
          question: `${who} has a mass of ${m} kg and stands in an elevator that ${tell} at ${a} m/s². How hard does the floor push on ${who}?`,
          right: { value: floor, why: `The velocity changes ${way === "up" ? "upward" : "downward"}, so the floor pushes ${sign > 0 ? "harder" : "less"} than the weight: ${num(weight)} ${sign > 0 ? "+" : "−"} ${num(m * a)} = ${num(floor, 4)} N.` },
          wrong: [
            { value: other, why: tricky ? `You went by the way the elevator moves. What counts is how the velocity changes, and that is ${way}.` : `The ${num(m * a)} N went in with the wrong sign. The total force must point ${way}.`, mistake: tricky ? "force-goes-with-speed" : "lost-direction", work: [`${num(weight)} ${sign > 0 ? "−" : "+"} ${num(m * a)} = ${num(other, 4)} N`] },
            { value: weight, why: "That is the weight. The floor pushes exactly that hard only when the velocity does not change.", mistake: "stopped-early", work: [`${m} × 9.8 = ${num(weight)} N`] },
            { value: m * a, why: "That is the total force. The floor also has to deal with the weight.", mistake: "one-part-only", work: [`${m} × ${a} = ${num(m * a)} N`] },
          ],
          typed: { unit: "N", hint: `Two forces act: the weight down and the floor's push up. Which way does the velocity change?` },
          solution: [
            `Two forces act on ${who}: the weight, ${m} × 9.8 = ${num(weight)} N down, and the push P of the floor, up.`,
            `The elevator ${faster ? "gains" : "loses"} speed while it goes ${up ? "up" : "down"}, so its velocity changes ${way === "up" ? "upward" : "downward"}. With up as plus, a = ${sign > 0 ? "" : "−"}${a} m/s².`,
            `The total is m a: P − ${num(weight)} = ${m} × ${sign > 0 ? a : `(−${a})`} = ${num(sign * m * a)} N.`,
            `So P = ${num(weight)} ${sign > 0 ? "+" : "−"} ${num(m * a)} = ${num(floor, 4)} N.`,
          ],
          sense: `${who} feels ${sign > 0 ? "heavier" : "lighter"} than usual, though nothing about ${who} has changed.`,
          proof: () => solve((p) => moving({ vy: up ? 3 : -3 }, () => [0, p / m - g], (b) => b.t > 0.995, 0.01).vy - (up ? 3 : -3) - sign * a, 0, 3000),
        };
      }
      const M = r.pick([900, 1000, 1200, 1400, 1500, 1600]), m = r.pick([200, 300, 400, 500, 600, 800]), a = r.pick([0.4, 0.5, 0.8, 1, 1.2, 1.5]), D = r.pick([200, 250, 300, 400]), d = r.pick([100, 150, 200, 250]);
      const total = (M + m) * a, F = total + D + d, hitch = m * a + d;
      const [car, trailer] = r.pick([["car", "trailer"], ["van", "caravan"], ["tractor", "wagon"], ["jeep", "boat on its trailer"]] as const);
      return {
        question: `${capital(an(M))} kg ${car} pulls ${an(m)} kg ${trailer} along a level road. The road pushes the ${car} forward with ${num(F)} N. Air and tires hold the ${car} back with ${D} N and the ${trailer} with ${d} N. How hard does the coupling pull on the ${trailer}?`,
        right: { value: hitch, why: `Both gain ${a} m/s every second. The ${trailer} needs ${m} × ${a} = ${num(m * a)} N for that, and ${d} N more against what holds it back.` },
        wrong: [
          { value: F, why: `The ${num(F)} N act on the ${car}, not on the ${trailer}. Most of them go into speeding up the ${car} itself.`, mistake: "one-part-only", work: [`The coupling passes on all ${num(F)} N.`] },
          { value: m * a, why: `That would do if nothing held the ${trailer} back. The coupling also has to make up for the ${d} N.`, mistake: "one-part-only", work: [`${m} × ${a} = ${num(m * a)} N`] },
          { value: m * a - d, why: `The ${d} N point backward, so the coupling has to pull harder because of them, not less.`, mistake: "lost-direction", work: [`${m} × ${a} − ${d} = ${num(m * a - d)} N`] },
          { value: total, why: `That is the total force on both together. The question is about the ${trailer} alone.`, mistake: "stopped-early", work: [`${num(F)} − ${D} − ${d} = ${num(total)} N`] },
        ].filter((w) => w.value > 0),
        typed: { unit: "N", hint: `First find the acceleration of both together. Then look at the ${trailer} alone.` },
        solution: [
          `They move together, so look at both as one thing first. The coupling is inside it and does not count. The total is ${num(F)} − ${D} − ${d} = ${num(total)} N.`,
          `Together they have ${num(M + m)} kg, so a = ${num(total)} / ${num(M + m)} = ${a} m/s².`,
          `Now look at the ${trailer} alone. Two forces act along the road: the pull P of the coupling forward, and ${d} N backward.`,
          `P − ${d} = ${m} × ${a} = ${num(m * a)}, so P = ${num(hitch)} N.`,
        ],
        sense: `It is much less than the ${num(F)} N on the ${car}, as it has to be: the ${trailer} is only a part of what gets moving.`,
        proof: () => solve((p) => (p - d) / m - (F - D - p) / M, 0, F),
      };
    },
  },
  {
    id: "momentum-rate", name: "Force is momentum per second",
    spot: "Something is brought from one speed to another in a given time: braking, a kick, a bounce, a stream of water.",
    teach: [
      "Think of momentum as something in a tank. A 1,000 kg car at 20 m/s has 20,000 in its tank. To stop it, all of that has to flow out. A force is the flow: how much momentum passes each second.",
      "Let it out slowly, in 10 seconds, and the flow is 2,000 each second. That is a gentle 2,000 N. Let it out in a tenth of a second against a wall, and the flow is 200,000 N. The tank was the same. Only the time was different.",
      "That is why you bend your knees when you land, why a goalkeeper draws the hands back, and why cars have airbags. None of them changes the momentum that has to go. They all make it take longer.",
      "When something bounces back, the tank is first emptied and then filled the other way around. So both speeds count together.",
    ],
    plan: [
      "Write down the momentum before and after, m × v each time, with a sign for the direction.",
      "Take the difference: that is how much has to flow.",
      "Divide by the time it takes. The result is the force.",
      "Ask whether it is sensible: a shorter time must give a larger force.",
    ],
    say: {
      ask: "Why does it hurt less to land on a thick mat than on concrete, from the same height?",
      points: ["You arrive with the same speed and the same momentum", "All of it has to go in both cases", "The mat makes the stop take longer", "The same momentum in a longer time means a smaller force"],
      model: "I arrive with the same speed, so the same momentum has to be taken away from me either way. The mat gives way, and the stop takes much longer than on concrete. Force is momentum per second. The same amount spread over ten times the time is a tenth of the force.",
    },
    step: "How much does a force change?",
    make: (r, level): Made | null => {
      if (level === 1) {
        const [thing, masses, speeds] = r.pick([["car", [800, 1000, 1200, 1500], [10, 15, 20, 25, 30]], ["train", [40000, 50000, 80000], [10, 15, 20, 25]], ["bicycle with its rider", [70, 80, 90, 100], [4, 5, 6, 8, 10]], ["loaded shopping cart", [20, 25, 30], [1, 1.5, 2]]] as const);
        const m = r.pick(masses), v = r.pick(speeds), t = r.pick([2, 4, 5, 8, 10]), stop = r.chance(0.5), F = (m * v) / t;
        if (!Number.isInteger(F * 2)) return null;
        return {
          question: stop ? `${capital(an(m))} kg ${thing} moving at ${v} m/s is brought evenly to a stop in ${t} seconds. How large is the force?` : `${capital(an(m))} kg ${thing} speeds up evenly from rest to ${v} m/s in ${t} seconds. How large is the total force on it?`,
          right: { value: F, why: `The momentum changes by ${num(m)} × ${v} = ${num(m * v)}, and ${num(m * v)} / ${t} = ${num(F)} N.` },
          wrong: [
            { value: m * v, why: `${num(m * v)} is the momentum. The force is how much of it goes in each second, so divide by the ${t} seconds.`, mistake: "stopped-early", work: [`${num(m)} × ${v} = ${num(m * v)}`] },
            { value: m * v * t, why: `You multiplied by the time. But a longer time must give a smaller force.`, mistake: "upside-down", work: [`${num(m)} × ${v} × ${t} = ${num(m * v * t)}`] },
            { value: m * g, why: "That is the weight. It is balanced by the ground and has nothing to do with the speeding up or slowing down.", mistake: "mass-is-weight", work: [`${num(m)} × 9.8 = ${num(m * g)} N`] },
          ],
          typed: { unit: "N", hint: `Work out the momentum m v first. All of it ${stop ? "goes" : "comes"} in ${t} seconds.` },
          solution: [`The momentum ${stop ? "at the start" : "at the end"} is ${num(m)} × ${v} = ${num(m * v)} kg·m/s, and ${stop ? "at the end" : "at the start"} it is zero.`, `This changes in ${t} seconds, so ${num(m * v)} / ${t} = ${num(F)} in every second.`, `That is the force: ${num(F)} N.`],
          sense: `The speed changes by ${num(v / t)} m/s every second. ${v / t < 4 ? "That is gentle." : "That is a hard one."}`,
          proof: () => solve((f) => moving({ vx: 0 }, () => [f / m, 0], (b) => b.t > t - 0.005, 0.01).vx - v, 0, m * 100),
        };
      }
      if (level === 2) {
        const [ball, m, fast] = r.pick([["tennis ball", 0.06, [15, 20, 25, 30]], ["football", 0.45, [8, 10, 12, 16, 20]], ["basketball", 0.6, [4, 5, 6, 8]], ["squash ball", 0.024, [20, 25, 30, 40]], ["volleyball", 0.27, [6, 8, 10, 12]]] as const);
        const v1 = r.pick(fast), v2 = round(v1 * r.pick([0.5, 0.6, 0.75, 0.8, 0.9]), 2), t = r.pick([0.005, 0.008, 0.01, 0.02]), F = (m * (v1 + v2)) / t;
        return {
          question: `A ${m} kg ${ball} hits a wall at ${v1} m/s and flies straight back at ${v2} m/s. It touches the wall for ${t} seconds. How large is the average force on the ball?`,
          right: { value: F, why: `The velocity changes by ${v1} + ${v2} = ${num(v1 + v2)} m/s, because the ball turns around. And ${m} × ${num(v1 + v2)} / ${t} = ${num(F)} N.` },
          wrong: [
            { value: (m * (v1 - v2)) / t, why: `You took ${v1} − ${v2}. That would be the change if the ball went on through the wall, only slower. But it came back.`, mistake: "lost-direction", work: [`${v1} − ${v2} = ${num(v1 - v2)} m/s`, `${m} × ${num(v1 - v2)} / ${t} = ${num((m * (v1 - v2)) / t)} N`] },
            { value: (m * v1) / t, why: "That is enough to stop the ball. The wall also has to send it back.", mistake: "one-part-only", work: [`${m} × ${v1} / ${t} = ${num((m * v1) / t)} N`] },
            { value: m * (v1 + v2), why: `That is the change of momentum. Divide it by the ${t} seconds it takes.`, mistake: "stopped-early", work: [`${m} × ${num(v1 + v2)} = ${num(m * (v1 + v2))}`] },
          ],
          typed: { unit: "N", hint: "The ball turns around. Give the way back a plus sign and the way in a minus sign, then take the difference." },
          solution: [`Take the way back as plus. Before, the velocity is −${v1} m/s, and after it is +${v2} m/s.`, `The change is ${v2} − (−${v1}) = ${num(v1 + v2)} m/s.`, `The momentum changes by ${m} × ${num(v1 + v2)} = ${num(m * (v1 + v2))} kg·m/s.`, `It takes ${t} seconds, so the force is ${num(m * (v1 + v2))} / ${t} = ${num(F)} N.`],
          sense: `That is ${num(F / (m * g), 2)} times the weight of the ball. In such a short time the pushes are huge, and the ball is pressed flat for a moment.`,
          proof: () => solve((f) => moving({ vx: -v1 }, () => [f / m, 0], (b) => b.t > t * 0.995, t / 100).vx - v2, 0, 100000),
        };
      }
      const T = r.pick([2, 4, 5, 10, 20]), M = T * r.pick([2, 3, 4, 5, 6, 8, 10]), v = r.pick([5, 6, 8, 12, 15, 20, 25]), F = (M / T) * v;
      const [story, end, unit] = r.pick([
        [`A fire hose shoots ${M} kg of water against a wall every ${T} seconds, at ${v} m/s. The water does not bounce. It runs down the wall`, "How hard does the stream push on the wall?", "water"],
        [`Hail falls on a flat roof at ${v} m/s, ${M} kg of it every ${T} seconds. The grains stay where they land`, "How large is the force of the falling grains, without the weight of those that lie there?", "hail"],
        [`A small rocket blows out ${M} kg of gas every ${T} seconds, at ${v} m/s`, "How hard does the gas push the rocket?", "gas"],
        [`The wind blows ${M} kg of air against a sign every ${T} seconds, at ${v} m/s. The air loses all its forward motion there`, "How hard does the wind push on the sign?", "air"],
      ] as const);
      return {
        question: `${story}. ${end}`,
        right: { value: F, why: `Each second ${num(M / T)} kg change their speed by ${v} m/s. That is ${num(M / T)} × ${v} = ${num(F)} of momentum in every second, so ${num(F)} N.` },
        wrong: [
          { value: M * v, why: `That is the momentum of ${T} seconds together. A force is the momentum of one second.`, mistake: "stopped-early", work: [`${M} × ${v} = ${num(M * v)}`] },
          { value: (M / T) * g, why: `You used the weight of the ${unit}. What pushes here is its motion, not its weight.`, mistake: "mass-is-weight", work: [`${num(M / T)} × 9.8 = ${num((M / T) * g)} N`] },
          { value: M * v * T, why: `You multiplied by the ${T} seconds. The same amount spread over more time must push less.`, mistake: "upside-down", work: [`${M} × ${v} × ${T} = ${num(M * v * T)}`] },
          { value: M / T, why: `${num(M / T)} kg is how much arrives in each second. How fast it comes matters just as much.`, mistake: "one-part-only", work: [`${M} / ${T} = ${num(M / T)}`] },
        ],
        typed: { unit: "N", hint: "How many kilograms are there in each second? And how much momentum does each of them bring or take?" },
        solution: [`There is no single thing to follow here, so follow one second of the stream. In it there are ${M} / ${T} = ${num(M / T)} kg.`, `Each kilogram changes its speed by ${v} m/s, so it hands over ${v} kg·m/s of momentum.`, `In one second that is ${num(M / T)} × ${v} = ${num(F)} kg·m/s.`, `Momentum per second is force: ${num(F)} N.`],
        sense: `That is like the weight of ${num(F / g, 2)} kg.`,
        proof: () => { let sum = 0; for (let i = 0; i < 1000; i++) sum += (M / 1000) * v; return sum / T; },
      };
    },
  },
  {
    id: "mass-not-weight", name: "Mass is not weight", concept: true,
    spot: "Something is on the Moon, in space or falling, or the question asks why heavy and light things move alike.",
    teach: [
      "Take a full suitcase and an empty one. There are two ways to tell them apart. Lift them: the full one pulls harder on your arm. That is weight, and gravity does it. Or put both on ice and shake them back and forth: the full one is harder to get going and harder to stop. That is mass, and it has nothing to do with gravity.",
      "Now take away gravity, as in a space station. The first test tells you nothing any more, for neither one pulls on your arm. The second test works as before.",
      "On the Earth the two go together in a remarkable way. Ten times the mass is pulled ten times as hard, and is also ten times as hard to get moving. So when things fall freely, the mass drops out, and a pebble falls like a boulder.",
      "That the two match exactly is not at all obvious. It has been tested to better than one part in a trillion, and Einstein built his theory of gravity on it.",
    ],
    see: {
      demo: { module: "projectile", params: { angle: 45, speed: 30, mass: 0.15, airDensity: 0 }, sliders: ["mass", "airDensity"] },
      guess: "Throw a 0.15 kg ball without air, then a 10 kg ball with the same speed and angle. Which one flies farther? After that, turn on the air and try both again.",
      saw: "Without air the two paths are the same to the last centimeter. With air the light ball falls short and the heavy one hardly notices. The air pushes on both alike, but the heavy one is harder to slow down.",
    },
    plan: [
      "Ask which of the two is meant: how hard it is to move, or how hard it is pulled.",
      "Hard to move is the mass, and it is the same everywhere.",
      "Pulled is the weight, and it depends on where you are.",
      "For something that falls, compare both: more pull, but more to move as well.",
    ],
    say: {
      ask: "Astronauts float in the space station. Could they push a one-ton crate around with a finger?",
      points: ["The crate has no weight that they could feel", "It still has all its mass", "A finger can get it moving, but only very slowly", "Once it moves, it is just as hard to stop"],
      model: "Holding it up takes no effort, because it floats. But it still has a thousand kilograms of mass. A small push gets it going only very slowly, and once it moves it is just as hard to stop. If I got between it and a wall, it would crush me, floating or not.",
    },
    step: "Mass is not weight",
    before: { lesson: "gravity", what: "how gravity pulls on everything, and why the pull grows with the mass" },
    make: fromCases({
      1: [
        (r) => {
          const [thing, m] = r.pick([["bowling ball", 6], ["toolbox", 12], ["suitcase", 18], ["bag of sand", 24], ["bicycle", 15]] as const);
          return {
            question: `A ${thing} has a mass of ${m} kg on the Earth. An astronaut takes it to the Moon, where gravity is six times weaker. What is its mass there?`,
            right: [`${m} kg`, "It is still the same stuff, just as hard to get moving. Only the pull on it is weaker."],
            wrong: [[`${num(m / 6)} kg`, "That confuses the pull with the stuff. The weight in newtons goes down to a sixth, the kilograms stay.", "mass-is-weight", [`${m} / 6 = ${num(m / 6)}`]], [`${m * 6} kg`, "Weaker gravity adds nothing to it. Mass does not depend on where it is.", "mass-is-weight", [`${m} × 6 = ${m * 6}`]]],
            solution: ["Mass says how hard the thing is to speed up or slow down.", "Nothing was taken away from it on the trip, so that has not changed.", `It is still ${m} kg. Only its weight, the pull of gravity on it, is a sixth.`],
            sense: `Its weight goes from ${num(m * 9.8)} N to about ${num((m * 9.8) / 6, 2)} N.`,
            because: "A balance with two pans would show the same on the Moon, because the weights on the other pan get lighter as well.",
          };
        },
        (r) => {
          const [heavy, light] = r.pick([["a hammer", "a feather"], ["an iron ball", "a wooden ball"], ["a full bottle", "an empty bottle"], ["a brick", "a pebble"], ["a coin", "a leaf"]] as const);
          return {
            question: `On the Moon there is no air. You let go of ${heavy} and ${light} from the same height at the same moment. Which one lands first?`,
            right: ["Both land together", "The heavier one is pulled harder, and it is harder to get moving by the same factor."],
            wrong: [["The heavier one, because it is pulled harder", "It is pulled harder, but there is also more of it to get moving. The two cancel exactly.", "only-the-pull"], ["Neither, because there is no gravity on the Moon", "The Moon does pull, about a sixth as hard as the Earth. Otherwise the astronauts could not have walked on it.", "mass-is-weight"]],
            solution: ["The pull on each one is m g, with the g of the Moon.", "The law says m g = m a. The mass stands on both sides and cancels.", "So both have the same acceleration, and they land together."],
            sense: "An astronaut really did this in 1971, with a hammer and a feather, in front of a camera.",
            because: "Tie the two together, and the pair would have to fall both faster, being heavier, and slower, being held back. Only equal falling makes sense.",
          };
        },
      ],
      2: [
        (r) => {
          const who = r.pick(PEOPLE), [a, b] = r.pick([["a can of paint", "an empty can"], ["a box of books", "a box of socks"], ["a full water tank", "an empty one of the same size"], ["a battery", "a plastic copy of it"]] as const);
          return {
            question: `In a space station ${who} finds ${a} and ${b}. Both float, and they look alike from outside. How can ${who} find the heavy one?`,
            right: ["Push both equally hard and see which one gets moving more slowly", "Mass resists every change of motion, with gravity or without."],
            wrong: [["It is not possible, because nothing has weight there", "A bathroom scale would indeed show nothing. But mass is still there, and it shows whenever you push.", "mass-is-weight"], ["Let go of both and see which one sinks", "Neither sinks. Station, people and boxes all fall around the Earth together.", "only-the-pull"]],
            solution: ["Weighing needs something that is pressed down. Here everything falls together, so nothing presses.", "Mass is still there. It is the resistance against getting faster or slower.", "Push both equally hard. The same force gives the larger mass the smaller acceleration."],
            sense: "Astronauts measure their own mass this way, on a seat that swings back and forth on springs.",
            because: "In a = F / m no g appears at all, so the test works the same wherever it is done.",
          };
        },
        (r) => {
          const k = r.pick([2, 3, 5, 10, 20]);
          return {
            question: `Two iron balls fall without air. One has ${k} times the mass of the other. How do their accelerations compare?`,
            right: ["They are the same", `The pull is ${k} times as large, and so is the mass it has to move.`],
            wrong: [[`The heavy one has ${k} times the acceleration`, `The force is ${k} times as large, that is true. But the acceleration is the force divided by the mass.`, "only-the-pull"], [`The heavy one has 1/${k} of the acceleration`, "It is harder to get moving, that is true. But it is also pulled harder, by the same factor.", "one-part-only"]],
            solution: [`The pull on the heavy ball is ${k} times as large.`, `Its mass is also ${k} times as large.`, `Acceleration is force divided by mass, and ${k} / ${k} = 1. Both fall alike.`],
            sense: "Drop a coin and a stone side by side and listen: one click.",
            because: `Cut the heavy ball into ${k} pieces like the small one. Each piece falls like the small ball, whether they touch or not.`,
          };
        },
        (r) => {
          const [place, factor] = r.pick([["the Moon", "a sixth"], ["Mars", "a bit more than a third"]] as const), v = r.pick([2, 3, 4]);
          return {
            question: `A cart full of rocks rolls toward you at ${v} m/s on level ground on ${place}, where everything weighs only ${factor} of what it does here. You stop it with your hands in one second. How hard is that, compared with the Earth?`,
            right: ["Just as hard", "You take away its momentum, mass times velocity. Neither of them depends on gravity."],
            wrong: [[`Much easier, because it weighs only ${factor}`, "Lifting it would be easier. Stopping it is about its mass, and that is the same everywhere.", "mass-is-weight"], ["It takes no force at all, because it is nearly weightless", "A moving thing keeps moving until something takes its momentum away. That something is you.", "motion-needs-force"]],
            solution: ["Stopping something means taking away its momentum, m v.", `The mass of the cart is the same on ${place}, and its speed is ${v} m/s in both cases.`, "The same momentum in the same second needs the same force."],
            sense: "Getting run over on the Moon would hurt just as much.",
            because: "The motion is level and the weight points down, so the weight has no part in it on either world.",
          };
        },
      ],
      3: [
        (r) => {
          const [m1, m2] = r.pick([[50, 80], [60, 90], [20, 70], [45, 75]] as const);
          return {
            question: `Two parachutists of ${m1} kg and ${m2} kg have equal parachutes and sink at steady speeds. The heavier one sinks faster. Why, when all things are supposed to fall alike?`,
            right: ["Here the air pushes too, and the heavier one sinks faster until the push of the air matches the larger weight", "Falling alike holds only when gravity is the only force. At a steady speed the air must carry the whole weight, and it pushes harder at a higher speed."],
            wrong: [["Heavier things always fall faster, and without air it would be the same", "Without air they would fall alike. It is the air that makes the difference.", "only-the-pull"], ["The heavier one has more gravity in every kilogram", "Every kilogram is pulled with the same 9.8 N. There are more kilograms, not stronger ones.", "mass-is-weight"]],
            solution: ["Two forces act on each: the weight down and the push of the air up.", "At a steady speed they cancel, so the air must push as hard as the weight.", "The air pushes harder the faster one sinks.", `The ${m2} kg person needs a larger push, and gets it only at a higher speed.`],
            sense: "A sheet of paper falls slowly when it is flat and fast when it is crumpled, though its weight is the same.",
            because: "Right after jumping, before the air matters, both fall side by side. They part only when the speed has grown.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), floors = r.pick([10, 20, 30]);
          return {
            question: `${who} stands on a bathroom scale in an elevator on floor ${floors}. The cable tears, and everything falls freely. What does the scale show during the fall?`,
            right: ["Zero", `The scale falls just as fast as ${who}, so nothing presses on it.`],
            wrong: [["The usual weight, because gravity has not changed", `Gravity has not changed, but a scale does not show gravity. It shows how hard it is pressed, and now it gives way as fast as ${who} falls.`, "mass-is-weight"], ["More than usual, because of the high speed", "Speed alone presses on nothing. Only the crash at the bottom would.", "force-goes-with-speed"]],
            solution: [`A scale shows how hard ${who} and the scale press on each other.`, `For ${who} the law says: the pull m g minus the push of the scale equals m a.`, "In free fall a = g, so the push of the scale must be zero."],
            sense: "For the same reason astronauts float: their station falls around the Earth along with them.",
            because: `Let go of a coin in the falling elevator, and it stays beside ${who}'s hand. If it does not press on the hand, neither does ${who} press on the scale.`,
          };
        },
        (r) => {
          const [thing, m] = r.pick([["satellite", 500], ["steel beam", 800], ["crate of tools", 300], ["solar panel", 200]] as const), v = r.pick([0.2, 0.3, 0.5]);
          return {
            question: `Outside a space station ${an(m)} kg ${thing} floats toward the wall at ${v} m/s. An astronaut wants to stop it with a steady push. What decides how long that takes?`,
            right: ["Its mass, its speed and the push", "The momentum m v has to be taken away, and the push says how much of it goes each second."],
            wrong: [["Only the push, because it weighs nothing there", `It has no weight that you could feel, but it still has ${m} kg of mass, and all its momentum.`, "mass-is-weight"], ["Nothing, it stops by itself when the push begins", "It does not stop at once. Each second the push takes away only a part of the momentum.", "motion-needs-force"]],
            solution: ["In orbit things float, but every one of them has its mass.", `The momentum here is ${m} × ${v} = ${num(m * v)} kg·m/s.`, "A push takes away as many units of momentum in each second as it has newtons.", "So the time is the momentum divided by the push. The larger the mass, the longer it takes."],
            sense: `With 50 N it takes ${num((m * v) / 50)} seconds. That is why astronauts move large things very slowly.`,
            because: "Two such things coupled together would need twice the time, even though both together still weigh nothing on a scale up there.",
          };
        },
      ],
    }),
  },
  {
    id: "across-and-up", name: "Each direction by itself",
    spot: "Two motions happen at once, at a right angle: something is thrown sideways, blown off course, or pushed across its path.",
    teach: [
      "Draw every path on squared paper, and you can watch its two shadows. One shadow runs along the bottom edge and shows the motion across. The other runs along the side edge and shows the motion up and down. Each shadow moves as if the other did not exist.",
      "Roll a ball off a table. Its shadow on the floor runs on at the same speed, because nothing pushes sideways. Its shadow on the wall falls just like a ball that you drop. So the time of the fall comes from the height alone, and the distance comes from that time and the speed across.",
      "To get the whole speed back, put the two parts together at a right angle. With 3 m/s across and 4 m/s down, the ball moves at 5 m/s along the slanted line, by Pythagoras.",
    ],
    see: {
      demo: { module: "projectile", params: { angle: 5, speed: 20, airDensity: 0 }, sliders: ["angle", "speed"] },
      guess: "Set the angle to 30° and the speed to 20 m/s, and read off the time in the air. If you now raise only the speed, does it stay up longer because it goes faster forward, or because it goes faster upward? Plan a test with the angle, then try it.",
      saw: "Only the part of the speed that points up decides the time. At 30° and 40 m/s that part is 20 m/s. A steep throw at 80° and about 20 m/s has nearly the same part upward, and it stays up just as long, though it hardly moves forward.",
    },
    plan: [
      "Make two columns, across and up, and sort every number into one of them.",
      "In each column ask: is there a force along this direction? If not, the velocity there stays as it is.",
      "Find the time in the column where you can. It belongs to both.",
      "Work out what is asked in its own column.",
      "If the whole speed is asked, put the two parts together with Pythagoras.",
    ],
    say: {
      ask: "A bullet is fired level, and at the same moment another one is dropped from the same height. Which lands first, without air?",
      points: ["Both start with no speed downward", "Gravity pulls both down in the same way", "The speed forward does not change the fall", "They land at the same time, far apart"],
      model: "They land together. Both start with no speed downward, and gravity speeds both up in the same way. The fast one also moves forward, but nothing in that motion holds it up. It covers a long distance while it falls, and it falls just as quickly.",
    },
    step: "Direction matters",
    make: (r, level): Made | null => {
      if (level === 1) {
        const kind = r.int(0, 3), [a, b, c] = r.pick(TRIPLES.filter((t) => kind === 0 || kind === 3 || t[1] <= (kind === 1 ? 4 : 12))), k = kind === 1 ? 1 : r.pick([1, 1, 2]), x = a * k, y = b * k, v = c * k;
        const [story, ask] = ([
          [`A puck slides east over smooth ice at ${num(x)} m/s. A stick pushes it to the north until it also has ${num(y)} m/s northward`, "What is its speed now?"],
          [`A boat steers straight across a river at ${num(x)} m/s, while the river carries it downstream at ${num(y)} m/s`, "How fast does it move over the ground?"],
          [`A drone flies east at ${num(x)} m/s through the air, and a wind from the south carries the air north at ${num(y)} m/s`, "How fast does the drone move over the ground?"],
          [`A stone moves forward at ${num(x)} m/s and has by now reached ${num(y)} m/s downward`, "What is its speed at this moment?"],
        ] as const)[kind];
        return {
          question: `${story}. ${ask}`,
          right: { value: v, why: `The two parts are at a right angle: √(${num(x)}² + ${num(y)}²) = ${num(v)} m/s.` },
          wrong: [
            { value: x + y, why: "You added them as if they pointed the same way. At a right angle the result is smaller than the sum.", mistake: "arrows-as-numbers", work: [`${num(x)} + ${num(y)} = ${num(x + y)} m/s`] },
            { value: Math.max(x, y), why: "That is only the larger of the two motions. The other one is there as well.", mistake: "one-part-only", work: [`The larger one wins: ${num(Math.max(x, y))} m/s`] },
            { value: Math.abs(x - y), why: "You took one from the other. That is right only when they point in opposite directions.", mistake: "arrows-as-numbers", work: [`The difference is ${num(Math.abs(x - y))} m/s`] },
            { value: v * v, why: `That is the square of the speed. The root is still missing.`, mistake: "stopped-early", work: [`${num(x)}² + ${num(y)}² = ${num(v * v, 5)}`] },
          ],
          typed: { unit: "m/s", hint: "The two motions are at a right angle. Draw them as the two short sides of a triangle." },
          solution: ["The two motions are at a right angle, and neither one changes the other.", `Draw them tip to tail. They are the short sides of a right triangle, and the speed is the long side.`, `${num(x)}² + ${num(y)}² = ${num(x * x)} + ${num(y * y)} = ${num(v * v, 5)}, and the root is ${num(v)} m/s.`],
          sense: `It is more than the larger part, ${num(Math.max(x, y))}, and less than the sum, ${num(x + y)}.`,
          proof: () => x / Math.cos(Math.atan2(y, x)),
        };
      }
      if (level === 2) {
        const low = r.chance(0.5), h = low ? r.pick([0.8, 0.9, 1, 1.2, 1.5, 2, 2.5]) : r.pick([10, 15, 20, 30, 45, 60, 80]), v = low ? r.pick([1, 1.5, 2, 3, 4, 5]) : r.pick([5, 8, 10, 12, 15, 20, 25]);
        const t = Math.sqrt((2 * h) / g), d = v * t;
        const [thing, place] = low ? r.pick([["marble", "table"], ["toy car", "shelf"], ["coin", "counter"], ["ball", "wall"]] as const) : r.pick([["stone", "cliff"], ["ball", "tower"], ["bottle", "bridge"]] as const);
        return {
          question: `A ${thing} leaves the edge of a ${place} ${num(h)} m high, moving exactly level at ${v} m/s. How far from the foot of the ${place} does it land? Leave the air out.`,
          right: { value: d, why: `The fall takes √(2 × ${num(h)} / 9.8) = ${num(t)} seconds, and in that time it goes ${v} × ${num(t)} = ${num(d)} m across.` },
          wrong: [
            { value: t, why: `${num(t)} is the time of the fall in seconds. Now find how far it gets in that time.`, mistake: "stopped-early", work: [`√(2 × ${num(h)} / 9.8) = ${num(t)}`] },
            { value: h, why: `You used the speed forward to find the time of the fall. But that speed does not point downward at all.`, mistake: "directions-mix", work: [`${num(h)} / ${v} = ${num(h / v)} s`, `${v} × ${num(h / v)} = ${num(h)} m`] },
            { value: v * t * t, why: "The root was left out, so the time came out wrong.", mistake: "grows-evenly", work: [`2 × ${num(h)} / 9.8 = ${num(t * t)}`, `${v} × ${num(t * t)} = ${num(v * t * t)} m`] },
            { value: (h / g) * v, why: "Falling is not like moving at a steady 9.8 m/s. The speed grows from zero, and the height goes with the square of the time.", mistake: "grows-evenly", work: [`${num(h)} / 9.8 = ${num(h / g)} s`, `${v} × ${num(h / g)} = ${num((h / g) * v)} m`] },
          ],
          typed: { unit: "m", hint: "First the column for down: how long does something take to fall that far from rest? Then use this time in the column for across." },
          solution: [`Down: it starts with no speed downward and falls ${num(h)} m, so ${num(h)} = ½ × 9.8 × t².`, `t² = 2 × ${num(h)} / 9.8 = ${num(t * t)}, and t = ${num(t)} s.`, `Across: nothing pushes along this direction, so it keeps its ${v} m/s.`, `In ${num(t)} s it goes ${v} × ${num(t)} = ${num(d)} m.`],
          sense: `Dropped straight down it would take the same ${num(t)} seconds.`,
          proof: () => moving({ y: h, vx: v }, () => [0, -g], (b) => b.y <= 0, t / 5000).x,
        };
      }
      const vx = r.int(6, 24), vy = r.int(10, 30), t = r.pick([0.5, 1, 1.5, 2, 2.5, 3]), now = vy - g * t, v = Math.hypot(vx, now);
      if (vy * t - (g * t * t) / 2 < 1 || Math.abs(now) < 2) return null;
      const who = r.pick(PEOPLE);
      return {
        question: `${who} throws a ball so that it starts with ${vx} m/s across and ${vy} m/s up. How fast is it moving ${num(t)} ${t === 1 ? "second" : "seconds"} later, still in the air? Leave the air out.`,
        right: { value: v, why: `Across it still has ${vx} m/s. Up it has ${vy} − 9.8 × ${num(t)} = ${num(now)} m/s. Together that is ${num(v)} m/s.` },
        wrong: [
          { value: Math.hypot(vx, vy), why: "That is the speed at the start. Gravity has been changing the upward part ever since.", mistake: "one-part-only", work: [`√(${vx}² + ${vy}²) = ${num(Math.hypot(vx, vy))} m/s`] },
          { value: vx + Math.abs(now), why: "The two parts are at a right angle, so they do not add up plainly.", mistake: "arrows-as-numbers", work: [`${vx} + ${num(Math.abs(now))} = ${num(vx + Math.abs(now))} m/s`] },
          { value: Math.hypot(vx, vy + g * t), why: "You added what gravity does. It pulls down, against the motion up.", mistake: "lost-direction", work: [`${vy} + 9.8 × ${num(t)} = ${num(vy + g * t)}`, `√(${vx}² + ${num(vy + g * t)}²) = ${num(Math.hypot(vx, vy + g * t))} m/s`] },
          { value: Math.abs(now), why: "That is only the part along the vertical. It still moves across as well.", mistake: "stopped-early", work: [`${vy} − 9.8 × ${num(t)} = ${num(now)}`] },
        ],
        typed: { unit: "m/s", hint: "Two columns. Which of the two parts does gravity change, and by how much each second?" },
        solution: [`Across: no force acts along this direction, so it still has ${vx} m/s.`, `Up: gravity takes away 9.8 m/s every second. After ${num(t)} s that is ${num(g * t)}, so ${vy} − ${num(g * t)} = ${num(now)} m/s is left.${now < 0 ? " The minus sign says that it is on its way down already." : ""}`, `The two parts are at a right angle: ${vx}² + ${num(Math.abs(now))}² = ${num(v * v)}.`, `The root is ${num(v)} m/s.`],
        sense: `It cannot be less than ${vx} m/s, because the part across never changes.`,
        // Another way: energy. What it has gained in height is missing in the square of the speed.
        proof: () => { const b = moving({ vx, vy }, () => [0, -g], (q) => q.t > t - 0.00005, 0.0001); return Math.sqrt(vx * vx + vy * vy - 2 * g * b.y); },
      };
    },
  },
  {
    id: "share-of-a-pull", name: "The share of a slanted pull",
    spot: "A pull points along a slanted line, and you need only its part across or up. Or a formula with x / r in it has to be read.",
    teach: [
      "Hold a stick in the sun at noon. Its shadow on the ground is shorter than the stick. A stick that lies nearly flat has a shadow almost as long as itself, and one that stands upright has hardly any. The part of a pull along x is such a shadow.",
      "To find its length, use the triangle you already have. If the line to the Sun goes 3 across and 4 up, it is 5 long. The shadow of that line is 3 of its 5 parts. A pull along the same line has the same slant, so 3/5 of it is across and 4/5 of it is up. The size of the pull does not matter for the share.",
      "Then the sign. Gravity points from us toward the other body. If the body is on our left, the part along x is to the left, which is minus. In the formula the x or the x − u on top takes care of that by itself: it turns its sign when you change sides.",
    ],
    plan: [
      "Sketch where the two bodies are, and draw the arrow of the pull from the one you look at toward the other.",
      "Find the distance r with Pythagoras.",
      "The part along x is the whole pull times the distance across, divided by r. For y take the distance up.",
      "Read the sign off your sketch: right and up are plus.",
      "With several bodies, add the parts along x with each other, and those along y with each other.",
    ],
    say: {
      ask: "Why is there an r³ in the formula for the pull along x, when gravity falls off with r²?",
      points: ["The whole pull goes with 1 / r²", "Only a share of it points along x", "This share is x / r", "Multiplied together, that is x / r³, which still falls off like 1 / r² when everything grows alike"],
      model: "The whole pull does fall off with r². But only a part of it points along x, and that part is the share x over r. Multiply the two and you get x over r³. It is not a stronger falling off: if I go twice as far out in the same direction, x doubles too, and the pull is a quarter as before.",
    },
    step: "Now the planets",
    make: (r, level): Made | null => {
      if (level === 1) {
        const [x, y, c] = r.pick(TRIPLES.filter((t) => Number.isInteger(t[2]))), k = r.pick([1, 2, 3, 4, 5, 10, 20]), P = c * k, up = r.chance(0.4);
        if (P > 400 || P < 10) return null;
        const part = (up ? y : x) * k, other = (up ? x : y) * k;
        const [story, ahead] = r.pick([["A rope pulls a sled", "ahead"], ["A dog pulls on its leash", "ahead"], ["A cable holds a mast. From its foot it runs", "across"], ["A child pulls a toy wagon by a string. The string goes", "ahead"]] as const);
        return {
          question: `${story}${story.endsWith("runs") || story.endsWith("goes") ? "" : " along a line that goes"} ${x} parts ${ahead} for every ${y} parts up. It pulls with ${P} N. How large is the part of the pull that points ${up ? "straight up" : `level, straight ${ahead}`}?`,
          right: { value: part, why: `The slanted line is ${c} parts long, and ${up ? y : x} of them point ${up ? "up" : ahead}. So it is ${up ? y : x}/${c} of ${P} N.` },
          wrong: [
            { value: other, why: `That is the part that points ${up ? ahead : "up"}. For this one the ${up ? y : x} belongs on top.`, mistake: "wrong-share", work: [`${P} × ${up ? x : y} / ${c} = ${num(other)} N`] },
            { value: P, why: "That is the whole pull along the slanted line. Only a part of it points where the question asks.", mistake: "one-part-only", work: [`All ${P} N point that way.`] },
            { value: (P * (up ? y : x)) / (x + y), why: `You divided by ${x} + ${y}. But the line itself is only ${c} parts long, by Pythagoras.`, mistake: "arrows-as-numbers", work: [`${x} + ${y} = ${x + y}`, `${P} × ${up ? y : x} / ${x + y} = ${num((P * (up ? y : x)) / (x + y))} N`] },
            { value: (P * c) / (up ? y : x), why: "A part cannot be larger than the whole. The fraction is upside down.", mistake: "upside-down", work: [`${P} × ${c} / ${up ? y : x} = ${num((P * c) / (up ? y : x))} N`] },
          ],
          typed: { unit: "N", hint: `How long is a line that goes ${x} across and ${y} up? Which share of that length points the way you want?` },
          solution: [`A line that goes ${x} across and ${y} up is √(${x}² + ${y}²) = ${c} long.`, `The pull has the same slant. Of every ${c} parts of it, ${up ? y : x} point ${up ? "up" : ahead}.`, `${P} × ${up ? y : x} / ${c} = ${num(part)} N.`],
          sense: `It is less than ${P} N, and the two parts, ${num(part)} and ${num(other)} N, give ${P} N again by Pythagoras.`,
          proof: () => P * (up ? Math.sin(Math.atan2(y, x)) : Math.cos(Math.atan2(y, x))),
        };
      }
      if (level === 2) {
        const [a, b, c] = r.pick(TRIPLES.filter((t) => Number.isInteger(t[2]) && t[2] < 20)), k = r.pick([1, 2, 3, 4]), x = a * r.sign(), y = b * r.sign(), A = c * k, along = r.pick(["x", "y"] as const);
        const mine = along === "x" ? x : y, other = along === "x" ? y : x, value = -mine * k;
        const side = along === "x" ? (x > 0 ? "right" : "left") : y > 0 ? "above" : "below", toward = value > 0 ? "plus" : "minus";
        return {
          question: `The Sun is at the center, and a planet is at x = ${num(x)}, y = ${num(y)}, all in the same unit. Its acceleration toward the Sun is ${A} mm/s². What is the part of it along ${along}, with its sign?`,
          right: { text: `${num(value)} mm/s²`, value, why: `The distance is ${c}, and ${Math.abs(mine)}/${c} of ${A} is ${Math.abs(value)}. The pull goes back toward the Sun, so the sign is ${toward}.` },
          wrong: [
            { text: `${num(-value)} mm/s²`, value: -value, why: `The size is right. But the planet is ${side === "right" || side === "left" ? `on the ${side} of` : side} the Sun, and gravity pulls it back.`, mistake: "lost-direction", work: [`${A} × ${num(mine)} / ${c} = ${num(-value)}`] },
            { text: `${num(-other * k)} mm/s²`, value: -other * k, why: `That is the part along ${along === "x" ? "y" : "x"}. For ${along} the ${along} of the planet belongs on top.`, mistake: "wrong-share", work: [`−${A} × ${other < 0 ? `(${num(other)})` : other} / ${c} = ${num(-other * k)}`] },
            { text: `${num(Math.sign(value) * A)} mm/s²`, value: Math.sign(value) * A, why: `That is the whole pull. Only ${Math.abs(mine)} of its ${c} parts point along ${along}.`, mistake: "one-part-only", work: [`All ${A} along ${along}`] },
          ],
          solution: [`The distance to the Sun is √(${Math.abs(x)}² + ${Math.abs(y)}²) = ${c}.`, `The share along ${along} is ${Math.abs(mine)}/${c}, so its size is ${A} × ${Math.abs(mine)} / ${c} = ${Math.abs(value)} mm/s².`, `Now the sign. The planet is ${side === "right" || side === "left" ? `on the ${side} of` : side} the Sun, and the pull goes toward the Sun. Along ${along} that is ${toward}.`, `So the part is ${num(value)} mm/s². The formula −G M ${along} / r³ gives the same sign by itself.`],
          sense: "Move the planet to the other side in your mind, and the sign must turn around.",
          proof: () => -A * slope(along === "x" ? (q) => Math.hypot(q, y) : (q) => Math.hypot(x, q), mine),
        };
      }
      const [y, one, two] = r.pick([[12, [5, 13], [9, 15]], [12, [9, 15], [16, 20]], [12, [5, 13], [16, 20]], [8, [6, 10], [15, 17]], [15, [8, 17], [20, 25]], [4, [3, 5], [3, 5]], [24, [7, 25], [10, 26]], [24, [10, 26], [18, 30]]] as const);
      const [near, far] = r.chance(0.5) ? [one, two] : [two, one], k1 = r.int(1, 5), k2 = r.int(1, 5), sameSide = r.chance(0.35);
      // The Sun is at 0, our planet at x, the other one at u.
      const x = near[0], u = sameSide ? x - far[0] : x + far[0], A = near[1] * k1, B = far[1] * k2, sun = -x * k1, planet = (u > x ? 1 : -1) * far[0] * k2, sum = sun + planet;
      if (sum === 0 || u === 0) return null;
      return {
        question: `A planet is at x = ${x}, y = ${y}. A star at x = 0, y = 0 pulls it with an acceleration of ${A} units. A second star at x = ${num(u)}, y = 0 pulls it with ${B} units. What is the total along x, with its sign?`,
        right: { text: `${num(sum)} units`, value: sum, why: `The first star gives ${num(sun)}, the second ${num(planet)}. Each pulls toward itself, and along x they add up to ${num(sum)}.` },
        wrong: [
          { text: `${num(sun - planet)} units`, value: sun - planet, why: `The second star is on the ${u > x ? "right" : "left"} of the planet, so its part is ${planet > 0 ? "plus" : "minus"}. You gave it the other sign.`, mistake: "sign-in-front", work: [`x − u is ${x} − ${u < 0 ? `(${num(u)})` : u} = ${num(x - u)}`, `${num(sun)} ${-planet < 0 ? "−" : "+"} ${Math.abs(planet)} = ${num(sun - planet)}`] },
          { text: `${num(-sum)} units`, value: -sum, why: "Every part has the wrong sign. The pull goes from the planet toward the star, not away from it.", mistake: "lost-direction", work: [`${num(-sun)} ${-planet < 0 ? "−" : "+"} ${Math.abs(planet)} = ${num(-sum)}`] },
          { text: `${num((u > x ? 1 : -1) * B - A)} units`, value: (u > x ? 1 : -1) * B - A, why: "You used the whole pulls. Both also point down, and only a share of each lies along x.", mistake: "one-part-only", work: [`−${A} ${u > x ? "+" : "−"} ${B} = ${num((u > x ? 1 : -1) * B - A)}`] },
          { text: `${num(-y * k1 + (u > x ? 1 : -1) * y * k2)} units`, value: -y * k1 + (u > x ? 1 : -1) * y * k2, why: "You took the shares with y on top. Those belong to the part up and down.", mistake: "wrong-share", work: [`${A} × ${y} / ${near[1]} = ${y * k1}`, `${B} × ${y} / ${far[1]} = ${y * k2}`] },
        ],
        solution: [
          `First star: the distance is √(${x}² + ${y}²) = ${near[1]}. The share along x is ${x}/${near[1]}, which gives ${A} × ${x} / ${near[1]} = ${x * k1}. It lies to the left, so ${num(sun)}.`,
          `Second star: it is ${far[0]} ${u > x ? "to the right" : "to the left"} of the planet, so the distance is √(${far[0]}² + ${y}²) = ${far[1]}.`,
          `Its share along x is ${far[0]}/${far[1]}, which gives ${B} × ${far[0]} / ${far[1]} = ${far[0] * k2}. It lies to the ${u > x ? "right" : "left"}, so ${num(planet)}.`,
          `Along x the parts add up with their signs: ${num(sun)} ${planet < 0 ? "−" : "+"} ${Math.abs(planet)} = ${num(sum)}.`,
        ],
        sense: `The number is ${sum < 0 ? "below" : "above"} zero, so in total the planet is pulled to the ${sum < 0 ? "left" : "right"}.`,
        proof: () => -A * slope((q) => Math.hypot(q, y), x) - B * slope((q) => Math.hypot(q - u, y), x),
      };
    },
  },
  {
    id: "small-steps", name: "The next moment from this one",
    spot: "You know where something is and how it moves now, and are asked for a moment later. Or the question is how small the steps must be.",
    teach: [
      "Think of a flip book. Each page shows the thing a little farther on. To draw the next page you need only this one, together with the law. The position moves on by velocity times the short time. The velocity moves on by acceleration times the short time. The force law gives the acceleration at the new place. Then turn the page.",
      "Do it with money first. You have 100 dollars and earn 20 an hour. After half an hour you have 100 + 20 × 0.5 = 110. The old amount, plus the rate times the time.",
      "A page is never quite right, because within it the velocity is treated as steady though it changes a little. If you use the velocity from the middle of the step, the error goes with the square of the step. Half the step leaves a quarter of the error, and a tenth of the step leaves a hundredth.",
    ],
    see: {
      demo: { plot: "smallsteps" },
      guess: "Read off the error after 1 second with 10 steps in each second, for the way that uses velocities from the middle. If you take 20 steps instead, will the error be half as large?",
      saw: "It falls from about 1.5 mm to about 0.4 mm. Twice as many steps leave a quarter of the error, not half. The plain way, with the velocity from the start of each step, gets only about twice as good.",
    },
    plan: [
      "Write down what you know now: position, velocity, and the length of the step.",
      "If the velocity is asked, get the acceleration from the force law at the present place.",
      "New = old + rate × time. Fill in all three.",
      "For the question how many steps: how many times smaller must the error be? Take the square root of that.",
    ],
    say: {
      ask: "How can a computer know where a planet will be next year, if nobody gave it a formula for the orbit?",
      points: ["It knows where the planet is and how fast it moves now", "The law of gravity gives the acceleration at that place", "From that it gets the position and velocity a moment later", "It repeats this many times with small steps"],
      model: "It starts from where the planet is now and how it moves now. The law of gravity gives the acceleration at that place. From these it works out place and velocity a short moment later. Then it does the same again from there, millions of times. The smaller the steps, the better the result.",
    },
    step: "The law as a recipe",
    make: (r, level): Made | null => {
      if (level === 1) {
        const x = round(r.int(2, 60) / 10, 3), v = r.pick([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 8]), dt = r.pick([0.01, 0.02, 0.05, 0.1, 0.2]), step = v * dt, next = x + step;
        if (next <= 0.05 || Math.abs(step) < 0.07 * x) return null;
        const thing = r.pick(["block on a spring", "marble on a track", "toy train", "glider on an air track", "drop of water on a wire"]);
        return {
          question: `A ${thing} is at ${num(x)} m and moves at ${num(v)} m/s${v < 0 ? ", so back toward zero" : ""}. Roughly where is it ${dt} seconds later?`,
          right: { value: next, why: `In ${dt} s it moves ${num(v)} × ${dt} = ${num(step)} m, so it is at ${num(x)} ${v < 0 ? "−" : "+"} ${num(Math.abs(step))} = ${num(next)} m.` },
          wrong: [
            { value: Math.abs(step), why: `${num(Math.abs(step))} m is how far it moves in the step. It was at ${num(x)} m before.`, mistake: "only-the-change", work: [`${num(Math.abs(v))} × ${dt} = ${num(Math.abs(step))} m`] },
            { value: x + v, why: `That is a whole second of motion. The step lasts only ${dt} seconds.`, mistake: "one-part-only", work: [`${num(x)} ${v < 0 ? "−" : "+"} ${Math.abs(v)} = ${num(x + v)} m`] },
            { value: x - step, why: `It moves ${v < 0 ? "back toward zero" : "away from zero"}, so the step has to be ${v < 0 ? "taken away" : "added"}.`, mistake: "lost-direction", work: [`${num(x)} ${v < 0 ? "+" : "−"} ${num(Math.abs(step))} = ${num(x - step)} m`] },
          ],
          typed: { unit: "m", hint: "New position = old position + velocity × time." },
          solution: [`In ${dt} seconds at ${num(v)} m/s it moves ${num(v)} × ${dt} = ${num(step)} m.`, `It was at ${num(x)} m, so now it is at ${num(x)} ${v < 0 ? "−" : "+"} ${num(Math.abs(step))} = ${num(next)} m.`],
          sense: "In such a short time it can only have moved a little.",
          proof: () => { let at = x; for (let i = 0; i < 1000; i++) at += (v * dt) / 1000; return at; },
        };
      }
      if (level === 2) {
        const k = r.pick([2, 4, 5, 8, 10, 20]), x = r.pick([-0.5, -0.4, -0.3, -0.2, 0.2, 0.25, 0.3, 0.4, 0.5]), dt = r.pick([0.05, 0.1]), v = r.pick([-1.2, -0.9, -0.6, -0.4, 0.4, 0.6, 0.9, 1.2]), a = -k * x, change = a * dt, next = v + change;
        if (Math.abs(next) < 0.08 || Math.abs(change) < 0.04) return null;
        const sign = (n: number) => (n < 0 ? "−" : "+");
        return {
          question: `A block on a spring follows a = −${k} x, in meters and seconds. Right now x = ${num(x)} m, and the velocity half a step ago was ${num(v)} m/s. What is the velocity half a step from now, if a step is ${dt} s?`,
          right: { text: `${num(next)} m/s`, value: next, why: `Here a = −${k} × ${x < 0 ? `(${num(x)})` : x} = ${num(a)} m/s². In one step the velocity changes by ${num(a)} × ${dt} = ${num(change)}, which makes ${num(next)} m/s.` },
          wrong: [
            { text: `${num(v - change)} m/s`, value: v - change, why: `The acceleration got the wrong sign. At x = ${num(x)} the spring pulls ${x > 0 ? "back, toward minus" : "forward, toward plus"}.`, mistake: "lost-direction", work: [`a = ${num(-a)}`, `${num(v)} ${sign(-change)} ${num(Math.abs(change))} = ${num(v - change)} m/s`] },
            { text: `${num(change)} m/s`, value: change, why: `That is only the change in this step. The block was already moving at ${num(v)} m/s.`, mistake: "only-the-change", work: [`${num(a)} × ${dt} = ${num(change)}`] },
            { text: `${num(v + a)} m/s`, value: v + a, why: `You let the acceleration work for a whole second. The step is only ${dt} s long.`, mistake: "one-part-only", work: [`${num(v)} ${sign(a)} ${num(Math.abs(a))} = ${num(v + a)} m/s`] },
          ],
          solution: [`From half a step ago to half a step from now is one whole step, ${dt} s.`, `The law gives the acceleration at the present place: a = −${k} × ${x < 0 ? `(${num(x)})` : x} = ${num(a)} m/s².`, `In ${dt} s that changes the velocity by ${num(a)} × ${dt} = ${num(change)} m/s.`, `New = old + change: ${num(v)} ${sign(change)} ${num(Math.abs(change))} = ${num(next)} m/s.`],
          sense: `The spring pulls toward x = 0, so the velocity must shift toward ${x > 0 ? "minus" : "plus"}. It does.`,
          // Another way: give the block 3 kg, and follow its momentum under the force of the spring.
          proof: () => { let p = 3 * v; for (let i = 0; i < 100; i++) p += (-3 * k * x * dt) / 100; return p / 3; },
        };
      }
      const k = r.pick([2, 3, 4, 5, 10, 20]), n = r.pick([20, 40, 50, 60, 100, 120, 200]), first = r.pick([0.4, 0.8, 2, 3, 4, 5]), thing = r.pick(["once around for a planet", "ten swings of a pendulum", "one second of a bouncing spring", "the flight of a space probe"]);
      /** How the error of the middle way really shrinks, measured on a spring. */
      const error = (steps: number) => Math.abs(moving({ x: 1 }, (b) => [-b.x, 0], (b) => b.t > 1 - 0.5 / steps, 1 / steps).x - Math.cos(1));
      const measured = () => error(30) / error(30 * k);
      if (r.chance(0.5)) return {
        question: `A computer works out ${thing} in ${n} steps, with velocities from the middle of each step. The result is off by ${first} mm. You allow only ${num(first / (k * k))} mm. How many steps does it need?`,
        right: { value: n * k, why: `The error must be ${k * k} times smaller, and √${k * k} = ${k}. So ${k} times as many steps will do.` },
        wrong: [
          { value: n * k * k, why: `You let the error shrink evenly with the step. It shrinks with the square, so far fewer steps are enough.`, mistake: "grows-evenly", work: [`${num(first)} / ${num(first / (k * k))} = ${k * k}`, `${n} × ${k * k} = ${num(n * k * k)}`] },
          { value: k, why: `${k} is how many times as many steps are needed. The question asks for the number of steps.`, mistake: "stopped-early", work: [`√${k * k} = ${k}`] },
          { value: n / k, why: "Fewer steps are longer steps, and those make the error larger.", mistake: "upside-down", work: [`${n} / ${k} = ${num(n / k)}`] },
        ],
        typed: { unit: "steps", hint: "How many times smaller must the error be? The error goes with the square of the step." },
        solution: [`The error must become ${num(first)} / ${num(first / (k * k))} = ${k * k} times smaller.`, `With velocities from the middle, the error goes with the square of the step. So the step must be √${k * k} = ${k} times smaller.`, `That takes ${k} times as many steps: ${n} × ${k} = ${num(n * k)}.`],
        sense: "The square works for you: a little more work gives a much better answer.",
        proof: () => n * Math.sqrt(measured()),
      };
      return {
        question: `A computer works out ${thing} in ${n} steps, with velocities from the middle of each step, and is off by ${first} mm. How far off is it with ${num(n * k)} steps?`,
        right: { value: first / (k * k), why: `The steps are ${k} times smaller, so the error is ${k} × ${k} = ${k * k} times smaller.` },
        wrong: [
          { value: first / k, why: `You let the error shrink evenly. With velocities from the middle it shrinks with the square of the step.`, mistake: "grows-evenly", work: [`${num(first)} / ${k} = ${num(first / k)} mm`] },
          { value: first * k, why: "Smaller steps make the result better, not worse.", mistake: "upside-down", work: [`${num(first)} × ${k} = ${num(first * k)} mm`] },
          { value: first, why: "The number of steps matters. The steps are only an approach to the true motion, and smaller ones follow it more closely.", mistake: "one-part-only" },
        ],
        typed: { unit: "mm", hint: "How many times smaller is each step now? The error goes with the square of that." },
        solution: [`${num(n * k)} steps instead of ${n} are ${k} times as many, so each step is ${k} times smaller.`, `With velocities from the middle, the error goes with the square of the step: ${k} × ${k} = ${k * k}.`, `${num(first)} / ${k * k} = ${num(first / (k * k))} mm.`],
        sense: "Compare with the graph of the lesson: 1.5 mm with 10 steps in a second, and 0.4 mm with 20.",
        proof: () => first / measured(),
      };
    },
  },
  {
    id: "orbit-shape", name: "How large and how long an orbit is",
    spot: "The time for one trip around the Sun, its nearest and farthest distance, or the speed at which something starts on its orbit.",
    teach: [
      "Two things make a wide orbit slow. The way around is longer, and out there the pull is weaker, so the planet must also move more slowly to stay on its path. Together they give Kepler's rule: count in years and Earth distances, and the square of the time is the cube of the distance. An orbit 4 times as wide takes 8 years, because 4 × 4 × 4 = 64, and 8 × 8 = 64.",
      "For a long thin orbit the size that counts is a, the average of the nearest and the farthest distance. A comet and a planet with the same a take equally long, however different their paths look.",
      "How wide an orbit gets depends on how fast it is begun. Start square to the line to the Sun, at the speed for a circle, and it stays a circle. Start a little faster and the far end moves out by a lot. At 1.41 times the circle speed it never comes back.",
    ],
    see: {
      demo: { module: "orbit", params: { speed: 32.8, distance: 1 }, sliders: ["speed", "distance"] },
      guess: "A planet at the Earth's distance needs 29.8 km/s for a circle. This one starts at 32.8 km/s, a tenth faster. How far out will it get: a tenth farther, or more?",
      saw: "It gets out to about 1.5 Earth distances, half as far again. Try 36 km/s, and it goes out to nearly 3. A small gain in speed near the Sun makes a large orbit.",
    },
    plan: [
      "Is it a circle, or are there two distances? For two, take the average first: that is a.",
      "For the time use T² = a³, in years and Earth distances. The quickest way is a × √a.",
      "For the far end from a starting speed: square the speed, counted in circle speeds. That is D.",
      "Then e = D − 1, and the other end is at D / (1 − e).",
      "Check: a larger orbit must take longer, and more than in proportion.",
    ],
    say: {
      ask: "Why does Jupiter, 5 times as far from the Sun as we are, need 12 years for one trip and not 5?",
      points: ["Its way around is about 5 times as long", "The Sun's pull is weaker out there", "So it also moves more slowly, about half as fast as the Earth", "Longer and slower together make about 12"],
      model: "Its way around the Sun is about 5 times as long as ours. If it were as fast as we are, that would be 5 years. But the Sun pulls much more weakly out there, so it goes slower, less than half as fast as the Earth. Five times the way at less than half the speed gives about 12 years.",
    },
    step: "Going deeper: from the ellipse back to 1/r²",
    before: { lesson: "gravity", what: "Kepler's three patterns, and how the pull falls off with the square of the distance" },
    make: (r, level): Made | null => {
      const YEAR = 4 * Math.PI ** 2;
      const pull = (gm: number) => (b: { x: number; y: number }): [number, number] => { const r3 = Math.hypot(b.x, b.y) ** 3; return [(-gm * b.x) / r3, (-gm * b.y) / r3]; };
      /** Goes once around and reads the clock. Starts at the nearest point, moving up. */
      const around = (near: number, a: number) => {
        let below = false;
        const v = Math.sqrt(YEAR * (2 / near - 1 / a));
        return moving({ x: near, vy: v }, pull(YEAR), (b) => { if (b.y < 0) below = true; return below && b.y >= 0; }, (0.01 * near ** 1.5) / (2 * Math.PI)).t;
      };
      if (level === 1) {
        const a = r.pick([0.25, 0.36, 0.49, 0.64, 1.44, 2.25, 4, 6.25, 9, 16, 25, 36]), T = a * Math.sqrt(a), thing = r.pick(["A small planet", "A rock", "An old spacecraft", "A dwarf planet", "A lost rocket stage"]);
        if (r.chance(0.5)) return {
          question: `${thing} circles the Sun at ${num(a)} times the Earth's distance. How many years does one trip take?`,
          right: { value: T, why: `T² = a³, so T = ${num(a)} × √${num(a)} = ${num(a)} × ${num(Math.sqrt(a))} = ${num(T)} years.` },
          wrong: [
            { value: a, why: `You let the time grow evenly with the distance. The planet has a different way to go, and also a different speed.`, mistake: "grows-evenly", work: [`${num(a)} times the distance, ${num(a)} times the time`] },
            { value: a * a, why: "The time does not go with the square of the distance. It goes with the distance times its root.", mistake: "grows-evenly", work: [`${num(a)}² = ${num(a * a)}`] },
            { value: a ** 3, why: `That is a³, which is the square of the time. Take the root.`, mistake: "stopped-early", work: [`${num(a)}³ = ${num(a ** 3)}`] },
            { value: Math.cbrt(a * a), why: "The powers changed places. It is the time that is squared, and the distance that is cubed.", mistake: "upside-down", work: [`T³ = ${num(a)}²`, `T = ${num(Math.cbrt(a * a))}`] },
          ],
          typed: { unit: "years", hint: "In years and Earth distances, T² = a³. That is the same as T = a × √a." },
          solution: ["Count in years and Earth distances. Then T² = a³.", `The root of a³ is a × √a: ${num(a)} × ${num(Math.sqrt(a))} = ${num(T)} years.`],
          sense: a > 1 ? "Farther out than the Earth, so longer than a year, and by more than the distance alone would say." : "Closer in than the Earth, so less than a year.",
          proof: () => around(a, a),
        };
        return {
          question: `${thing} circles the Sun once in ${num(T)} years. How many Earth distances is it from the Sun?`,
          right: { value: a, why: `a³ = T² = ${num(T * T, 4)}, and the third root of that is ${num(a)}.` },
          wrong: [
            { value: T, why: "You let the distance grow evenly with the time. An orbit gets slow quickly as it gets wide, so the distance changes less.", mistake: "grows-evenly", work: [`${num(T)} years, ${num(T)} Earth distances`] },
            { value: T * Math.sqrt(T), why: "The rule is turned over. It is the distance that is cubed, not the time.", mistake: "upside-down", work: [`a = ${num(T)} × √${num(T)} = ${num(T * Math.sqrt(T))}`] },
            { value: T * T, why: `That is T², which is the cube of the distance. The third root is missing.`, mistake: "stopped-early", work: [`${num(T)}² = ${num(T * T)}`] },
          ],
          typed: { unit: "× the Earth's distance", hint: "In years and Earth distances, a³ = T². Which number, times itself three times, gives that?" },
          solution: [`In years and Earth distances a³ = T² = ${num(T)}² = ${num(T * T, 4)}.`, `The third root is ${num(a)}, because ${num(a)} × ${num(a)} × ${num(a)} = ${num(a ** 3, 4)}.`],
          sense: a > 1 ? "More than a year, so it must be farther out than the Earth." : "Less than a year, so it must be closer in than the Earth.",
          proof: () => solve((q) => around(q, q) - T, 0.05, 60),
        };
      }
      if (level === 2) {
        const a = r.pick([1.44, 2.25, 4, 6.25, 9, 16]), near = round(a * r.pick([0.1, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6]), 3), far = round(2 * a - near, 5), T = a * Math.sqrt(a), thing = r.pick(["A comet", "A space probe", "An asteroid", "A small icy body"]);
        if (near < 0.3) return null;
        return {
          question: `${thing} comes as near to the Sun as ${num(near)} Earth distances and goes out as far as ${num(far, 4)}. How many years does one trip take?`,
          right: { value: T, why: `The average distance is a = (${num(near)} + ${num(far, 4)}) / 2 = ${num(a)}, and ${num(a)} × √${num(a)} = ${num(T)} years.` },
          wrong: [
            { value: far * Math.sqrt(far), why: "You used the farthest distance alone. It is there only for a part of the trip.", mistake: "one-end-only", work: [`${num(far, 4)} × √${num(far, 4)} = ${num(far * Math.sqrt(far))} years`] },
            { value: a, why: `${num(a)} is the average distance, not the time. Put it into T² = a³.`, mistake: "stopped-early", work: [`(${num(near)} + ${num(far, 4)}) / 2 = ${num(a)}`] },
            { value: 2 * a * Math.sqrt(2 * a), why: "You added the two distances but did not halve the sum.", mistake: "one-end-only", work: [`${num(near)} + ${num(far, 4)} = ${num(2 * a)}`, `${num(2 * a)} × √${num(2 * a)} = ${num(2 * a * Math.sqrt(2 * a))} years`] },
            { value: near * Math.sqrt(near), why: "You used the nearest distance alone. There it moves fastest and stays the shortest time.", mistake: "one-end-only", work: [`${num(near)} × √${num(near)} = ${num(near * Math.sqrt(near))} years`] },
          ],
          typed: { unit: "years", hint: "First find a, the average of the nearest and the farthest distance. Then T² = a³." },
          solution: ["The path is not a circle, so first find the size that counts, the average of the two ends.", `a = (${num(near)} + ${num(far, 4)}) / 2 = ${num(a)}.`, `In years and Earth distances T² = a³, so T = a × √a = ${num(a)} × ${num(Math.sqrt(a))} = ${num(T)} years.`],
          sense: `A planet on a circle at ${num(a)} Earth distances takes just as long.`,
          proof: () => around(near, a),
        };
      }
      const s = r.int(0, 1) ? r.int(104, 134) / 100 : r.int(70, 95) / 100, D = s * s, e = D - 1, end = D / (1 - e), out = s > 1;
      const thing = r.pick(["A planet", "A space probe", "A small moonlet of a star", "A rock"]);
      return {
        question: `${thing} starts square to the line to its star, at ${num(s)} times the speed that would give a circle there. How far from the star is the other end of its orbit? Count in starting distances.`,
        right: { value: end, why: `D = ${num(s)}² = ${num(D, 4)}, so e = D − 1 = ${num(e, 4)}. At the other end r = D / (1 − e) = ${num(end)}.` },
        wrong: [
          { value: s, why: `The other end does not move ${out ? "out" : "in"} evenly with the speed. It moves much more than that.`, mistake: "grows-evenly", work: [`${num(s)} times the speed, ${num(s)} times the distance`] },
          { value: D, why: `${num(D, 4)} is D. From it you still have to find e, and then the distance at the other end.`, mistake: "stopped-early", work: [`${num(s)}² = ${num(D, 4)}`] },
          { value: 1 / (2 - D), why: "That is a, the average of the two ends. The other end itself is asked.", mistake: "one-end-only", work: [`a = ${num(1 / (2 - D))}`] },
          { value: D / (1 + e), why: "That brings you back to the start. At the other end x is on the opposite side, so the sign of e turns around.", mistake: "lost-direction", work: [`${num(D, 4)} / (1 ${e < 0 ? "−" : "+"} ${num(Math.abs(e), 4)}) = 1`] },
        ],
        typed: { unit: "× the starting distance", hint: "Take G M = 1 and r = 1. Then D is the square of the speed, r + e x = D at the start gives e, and at the other end x is −r." },
        solution: [
          `Take the starting distance as 1 and the circle speed as 1. Then h = 1 × ${num(s)}, and D = h² = ${num(D, 4)}.`,
          `At the start x = r = 1. So r + e x = D becomes 1 + e = ${num(D, 4)}, and e = ${num(e, 4)}.`,
          `The other end is on the opposite side, where x = −r. There r − e r = D, so r = D / (1 − e).`,
          `r = ${num(D, 4)} / ${num(1 - e, 4)} = ${num(end)} starting distances.`,
        ],
        sense: out ? "It started faster than a circle needs, so the other end must be farther out. That is right." : "It started slower than a circle needs, so it falls inward and the other end is closer. That is right.",
        proof: () => { const b = moving({ x: 1, vy: s }, pull(1), (q) => q.t > 0.1 && q.y <= 0, 0.0005); return Math.hypot(b.x, b.y); },
      };
    },
  },
];

export const coach: LessonCoach = {
  lesson: "newtons-laws", mistakes, ideas,
  questions: {
    // A spacecraft is coasting far from any star with its engine off.
    "1jh3zsm": {
      idea: "motion-goes-on", level: 1, options: [{ mistake: "motion-needs-force" }, null, { mistake: "motion-needs-force" }],
      solution: ["Look at the spacecraft alone and ask what acts on it. The engine is off. There is no air to rub, and the stars are too far away to pull noticeably.", "So the total force is as good as zero.", "Without a force neither speed nor direction changes. It goes on just as it is."],
      sense: "Probes that left the planets behind decades ago are still on their way.",
    },
    // What force gives a 4 kg box an acceleration of 3 m/s²?
    "1bsyysa": {
      idea: "total-force", level: 1,
      typed: [
        { value: 39.2, why: "That is the weight of the box, 4 × 9.8. It says how hard gravity pulls, not what makes it speed up at 3 m/s².", mistake: "mass-is-weight", work: ["4 × 9.8 = 39.2 N"] },
        { value: 4 / 3, why: "You divided the mass by the acceleration. But a larger acceleration needs more force, not less.", mistake: "upside-down", work: ["4 / 3 = 1.33"] },
        { value: 0.75, why: "You divided the acceleration by the mass. But a larger mass needs more force, not less.", mistake: "upside-down", work: ["3 / 4 = 0.75"] },
        { value: 117.6, why: "You turned the 4 kg into newtons first. In F = m a the kilograms go in as they are.", mistake: "mass-is-weight", work: ["4 × 9.8 = 39.2", "39.2 × 3 = 117.6"] },
      ],
      solution: ["One newton gives 1 kg an acceleration of 1 m/s². So for 3 m/s² each kilogram needs 3 N.", "There are 4 kilograms: 4 × 3 = 12 N."],
      sense: "That is about the weight of a full bottle of water. A box of 4 kg gets going nicely with such a push on a smooth floor.",
    },
    // A 1,200 kg car at 20 m/s brakes evenly to a stop in 5 seconds.
    wdma6w: {
      idea: "momentum-rate", level: 2,
      typed: [
        { value: 24000, why: "24,000 is the momentum of the car. The force is how much of it goes in each second, so divide by the 5 seconds.", mistake: "stopped-early", work: ["1,200 × 20 = 24,000"] },
        { value: 120000, why: "You multiplied by the 5 seconds. But a longer time to stop must mean a gentler force.", mistake: "upside-down", work: ["1,200 × 20 × 5 = 120,000"] },
        { value: 11760, why: "That is the weight of the car. The road carries it, and it has nothing to do with the braking.", mistake: "mass-is-weight", work: ["1,200 × 9.8 = 11,760 N"] },
        { value: 300, why: "The speed was left out. A fast car has more momentum to lose than a slow one.", mistake: "one-part-only", work: ["1,200 × 20 is needed first", "1,200 / 4 = 300"] },
      ],
      solution: ["At the start the car has the momentum 1,200 × 20 = 24,000 kg·m/s. At the end it has none.", "All of it goes in 5 seconds, so 24,000 / 5 = 4,800 goes in each second.", "Momentum per second is force: 4,800 N, against the motion.", "The other way: it loses 20 m/s in 5 s, which is 4 m/s every second, and 1,200 × 4 = 4,800 N."],
      sense: "That is well below the weight of the car, 11,760 N. A normal stop, without squealing tires.",
    },
    // In a space station you have two closed boxes that look the same.
    "1egbron": {
      idea: "mass-not-weight", level: 2, options: [{ mistake: "mass-is-weight" }, { mistake: "only-the-pull" }, null],
      solution: ["Weighing means feeling how hard something presses down. Here everything falls around the Earth together, so nothing presses on anything.", "But lead still has much more mass than foam, and mass resists every change of motion.", "So change its motion. Shake both boxes, and the one that is hard to get going and hard to stop is the lead."],
      sense: "You do the same on Earth when you slide a closed drawer or a carton along the floor to feel whether it is full.",
    },
    // A puck slides east over smooth ice at 4 m/s.
    roii6o: {
      idea: "across-and-up", level: 1,
      typed: [
        { value: 7, why: "You added the two as if they pointed the same way. They are at a right angle.", mistake: "arrows-as-numbers", work: ["4 + 3 = 7 m/s"] },
        { value: 4, why: "That is only the eastward part. It is still there, but the northward part has come on top of it.", mistake: "one-part-only", work: ["The puck still has its 4 m/s."] },
        { value: 1, why: "You took one from the other. That would be right if the push had been straight against the motion.", mistake: "arrows-as-numbers", work: ["4 − 3 = 1 m/s"] },
        { value: 25, why: "25 is the square of the speed. The root is still missing.", mistake: "stopped-early", work: ["4² + 3² = 25"] },
      ],
      solution: ["The push is to the north, so it changes only the motion to the north. Eastward the puck still has 4 m/s.", "Now it has 4 m/s east and 3 m/s north, two arrows at a right angle.", "The speed is the long side of that triangle: 4² + 3² = 25, and √25 = 5 m/s."],
      sense: "More than 4, because something was added, and less than 7, because it did not point the same way.",
    },
    // A satellite circles the Earth at a perfectly steady speed.
    sjbbbu: {
      idea: "motion-goes-on", level: 2, options: [null, { mistake: "steady-means-no-force" }, { mistake: "steady-means-no-force" }],
      solution: ["Without any force the satellite would fly straight on.", "It does not. Its direction changes at every moment, and that is a change of velocity, even at a steady speed.", "So there is an overall force, and it points the way the path bends: toward the Earth. It is gravity, and nothing balances it."],
      sense: "Switch gravity off, and the satellite would leave along a straight line, like a stone from a sling.",
    },
    // The Earth pulls ten times as hard on a 10 kg rock as on a 1 kg rock.
    "14motzw": {
      idea: "mass-not-weight", level: 2, options: [{ mistake: "mass-is-weight" }, null, { mistake: "only-the-pull" }],
      solution: ["The pull is m g, so it is ten times as large for the 10 kg rock.", "But the acceleration is the force divided by the mass, and the mass is ten times as large as well.", "10 / 10 = 1. The mass cancels, and both fall with 9.8 m/s²."],
      sense: "Think of the large rock as ten small ones side by side. Why should they fall faster because they touch?",
    },
    // You ride up in an elevator at a steady speed.
    "11xvi1u": {
      idea: "total-force", level: 2, options: [{ mistake: "force-goes-with-speed" }, { mistake: "force-goes-with-speed" }, null],
      solution: ["Two forces act on you: your weight down, and the floor's push up.", "You move at a steady speed in a straight line, so your velocity does not change, and the total must be zero.", "So the two are exactly equal. It makes no difference that you are going up."],
      sense: "In the middle of a long ride you cannot feel whether you are going up, down, or standing still.",
    },
    // You push a 10 kg box across the floor with 50 N.
    "1ulbq0p": {
      idea: "total-force", level: 2,
      typed: [
        { value: 5, why: "You used your push alone. That would be right only without friction.", mistake: "one-part-only", work: ["50 / 10 = 5 m/s²"] },
        { value: 7, why: "You added the friction to your push. It points the other way, so it has to be taken away.", mistake: "lost-direction", work: ["50 + 20 = 70 N", "70 / 10 = 7 m/s²"] },
        { value: 30, why: "30 N is the total force. One step is left: share it among the 10 kilograms.", mistake: "stopped-early", work: ["50 − 20 = 30"] },
        { value: 2, why: "You used the friction alone. It holds back, but what moves the box is the push, less the friction.", mistake: "one-part-only", work: ["20 / 10 = 2 m/s²"] },
      ],
      solution: ["Along the floor two forces act on the box: your push of 50 N forward, and the friction of 20 N backward.", "Take forward as plus. The total is 50 − 20 = 30 N.", "The total is m a, so a = 30 / 10 = 3 m/s²."],
      sense: "Up and down there are forces too, the weight and the push of the floor, but those two cancel.",
    },
    // A block is at 1.00 m, moving at 2 m/s.
    "1h4n30e": {
      idea: "small-steps", level: 1, options: [null, { mistake: "one-part-only", work: ["1.00 + 2 = 3.00 m"] }, { mistake: "upside-down", work: ["2 × 0.01 = 0.02 m", "1.00 + 0.02 = 1.02 m"] }],
      solution: ["In 0.1 seconds at 2 m/s it moves 2 × 0.1 = 0.2 m.", "It was at 1.00 m, so now it is at 1.00 + 0.2 = 1.20 m."],
      sense: "A tenth of a second is short, so it can have moved only a tenth of the 2 m.",
    },
    // Take the next step. Where is the block at 0.3 seconds?
    "1lgheax": {
      idea: "small-steps", level: 2,
      typed: [
        { value: 0.5084, why: "You added the step. The velocity is −0.480 m/s, so the block is moving back toward zero.", mistake: "lost-direction", work: ["0.4604 + 0.0480 = 0.5084 m"] },
        { value: 0.048, why: "That is how far it moves in this step. It was at 0.4604 m before.", mistake: "only-the-change", work: ["0.480 × 0.1 = 0.0480 m"] },
        { value: -0.0196, why: "You took away a whole second of motion. The step lasts only 0.1 s.", mistake: "one-part-only", work: ["0.4604 − 0.480 = −0.0196 m"] },
        { value: 0.4308, why: "You used the velocity of the step before, −0.296 m/s. The one between 0.2 and 0.3 seconds is −0.480 m/s.", mistake: "one-part-only", work: ["0.4604 − 0.0296 = 0.4308 m"] },
      ],
      solution: ["At 0.2 s the block is at 0.4604 m. In the middle of the next step its velocity is −0.480 m/s.", "In 0.1 s it moves −0.480 × 0.1 = −0.0480 m.", "New = old + change: 0.4604 − 0.0480 = 0.4124 m."],
      sense: "The steps get larger, 0.010, then 0.0296, then 0.0480 m, because the spring keeps speeding the block up toward the middle.",
    },
    // A planet is at x = 3, y = 4, with the Sun at the center.
    "12syqds": {
      idea: "share-of-a-pull", level: 2,
      typed: [
        { value: 8, why: "That is the part along y. For x, the 3 belongs on top.", mistake: "wrong-share", work: ["10 × 4 / 5 = 8 mm/s²"] },
        { value: 10, why: "That is the whole pull. It points along the slanted line, and only a part of it is along x.", mistake: "one-part-only", work: ["All 10 along x"] },
        { value: 30 / 7, why: "You divided by 3 + 4. But the planet is only 5 away from the Sun, by Pythagoras.", mistake: "arrows-as-numbers", work: ["3 + 4 = 7", "10 × 3 / 7 = 4.29"] },
        { value: 50 / 3, why: "A part cannot be larger than the whole 10. The fraction is upside down.", mistake: "upside-down", work: ["10 × 5 / 3 = 16.7"] },
      ],
      solution: ["The distance to the Sun is √(3² + 4²) = 5.", "The pull runs along that line. Of every 5 parts of the line, 3 are along x.", "So the part along x is 10 × 3 / 5 = 6 mm/s²."],
      sense: "The parts 6 and 8 give 10 again: 36 + 64 = 100.",
    },
    // Take G M = 1 again. A planet starts at its nearest point, r = 1, at a speed of 1.1.
    "1o4fovy": {
      idea: "orbit-shape", level: 3,
      typed: [
        { value: 1.1, why: "The far end does not move out evenly with the speed. A tenth more speed does much more than that.", mistake: "grows-evenly", work: ["1.1 times the speed, 1.1 times the distance"] },
        { value: 1.21, why: "1.21 is D. From it you still have to find e, and then the distance at the far end.", mistake: "stopped-early", work: ["1.1² = 1.21"] },
        { value: 1, why: "At the far end x is −r, so the sign of e turns around. With the plus sign you come back to the start.", mistake: "lost-direction", work: ["1.21 / (1 + 0.21) = 1"] },
      ],
      solution: ["With G M = 1 and r = 1, h = 1 × 1.1 and D = h² = 1.21.", "At the start x = r = 1. So r + e x = D becomes 1 + e = 1.21, and e = 0.21.", "The far end lies on the opposite side of the Sun, where x = −r. There r − 0.21 r = 1.21.", "So r = 1.21 / 0.79 = 1.53 times the nearest distance."],
      sense: "The start was faster than a circle needs, so the planet must climb outward. At 1.41 it would never come back.",
    },
    // A comet on a long thin orbit.
    f14oq1: {
      idea: "orbit-shape", level: 2,
      typed: [
        { value: 73.2, why: "You used the farthest distance alone. The comet is out there only for a part of its trip.", mistake: "one-end-only", work: ["17.5 × √17.5 = 73.2 years"] },
        { value: 9, why: "9 is the average distance, not the time. Put it into T² = a³.", mistake: "stopped-early", work: ["(0.5 + 17.5) / 2 = 9"] },
        { value: 81, why: "The time does not go with the square of the distance. It goes with the distance times its root.", mistake: "grows-evenly", work: ["9² = 81"] },
        { value: 729, why: "729 is a³, which is the square of the time. Take the root.", mistake: "stopped-early", work: ["9 × 9 × 9 = 729"] },
      ],
      solution: ["For a long thin orbit the size that counts is a, the average of the nearest and the farthest distance.", "a = (0.5 + 17.5) / 2 = 9 Earth distances.", "In years and Earth distances T² = a³, so T = 9 × √9 = 9 × 3 = 27 years."],
      sense: "A planet on a circle at 9 Earth distances, a little closer than Saturn, would take just as long. Saturn needs 29 years.",
    },
    // Look at the piece from the other planet, −G m (x − u) / d³.
    "1tacuwk": {
      idea: "share-of-a-pull", level: 3, options: [{ mistake: "sign-in-front", work: ["There is a minus in front, and minus means to the left."] }, null, { mistake: "one-part-only" }],
      solution: ["Put in small numbers. Say we are at x = 2 and the other planet is at u = 5.", "Then x − u = −3, and the minus sign in front makes it +3.", "Plus along x means to the right, and that is where the other planet is.", "Put it at u = 1 instead, and the sign turns around by itself. The piece always pulls toward the other planet."],
      sense: "Gravity never pushes away. If a formula says so, one sign has been misread.",
    },
    // With 63 steps around the circle, the planet misses its starting point by 2%.
    wd43mh: {
      idea: "small-steps", level: 3,
      typed: [
        { value: 630000, why: "You let the error shrink evenly with the step. It shrinks with the square, so far fewer steps are enough.", mistake: "grows-evenly", work: ["2 / 0.0002 = 10,000", "63 × 10,000 = 630,000"] },
        { value: 100, why: "100 is how many times as many steps are needed. The question asks for the number of steps.", mistake: "stopped-early", work: ["√10,000 = 100"] },
        { value: 0.63, why: "Fewer steps are longer steps, and those make the error larger.", mistake: "upside-down", work: ["63 / 100 = 0.63"] },
      ],
      solution: ["The error must become 2 / 0.0002 = 10,000 times smaller.", "With velocities from the middle, the error goes with the square of the step. So the step must be √10,000 = 100 times smaller.", "That takes 100 times as many steps: 63 × 100 = 6,300."],
      sense: "A hundred times the work for ten thousand times the accuracy. That is a good bargain.",
    },
  },
};
