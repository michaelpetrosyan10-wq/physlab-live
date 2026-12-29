/** The model for all the other coaches. Read README.md in the folder above first. */
import { fromCases, moving, slope, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { an, capital, G_EARTH as g, num, PEOPLE, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "motion-needs-force", habit: "everyday", name: "Motion needs a push",
    thinking: "Everything you push stops soon after you let go, whether it's a book, a cart or a bicycle. So it looks as if motion uses up the push, and anything that's still moving must still be getting one.",
    why: [
      "Give the same book the same shove on a carpet, a table and ice. It slides perhaps 20 cm, then 1 m, then 10 m. Your push was over each time, so the only difference is how much the floor rubs.",
      "Now take the rubbing away completely. Nothing is left to slow the book down, so it keeps going. That's what the Voyager spacecraft do. They've been flying since 1977, at about 60,000 km/h, with their engines off for nearly all that time.",
    ],
    fix: "Don't ask what keeps it going. Ask what could change its motion. If nothing pushes or pulls on it, its speed and direction stay the same.",
    always: "Motion keeps itself going. Forces only change it.",
  },
  {
    id: "steady-means-no-force", habit: "change", name: "Steady speed means no force",
    thinking: "The speed isn't changing, so it looks as if nothing is happening that would need a force. In a straight line, you'd be right.",
    why: [
      "Swing a full bucket around you in a circle at a steady speed, and your arm has to pull the whole time. If you let go, the bucket doesn't keep circling. It flies off in a straight line.",
      "That's because velocity includes direction. On a curve the direction changes all the time, and that's a change of velocity just as much as speeding up is. So something has to pull toward the inside of the curve.",
    ],
    fix: "Ask whether the speed is changing, and then whether the direction is. If either one is, there's an overall force.",
    always: "Even at a steady speed, a curve takes a force toward the inside.",
  },
  {
    id: "one-part-only", habit: "part", name: "Counted only one part",
    thinking: "One thing in the question caught your eye, such as your own push, and you worked with that. The others are easy to miss, because they're quiet: friction, the weight, a second motion, or what was already there.",
    why: [
      "Pull on a rope with 100 N while a friend pulls the other end with 100 N. You're both pulling hard, but nothing moves. If your pull alone decided it, the rope would come flying toward you.",
      "The F in F = m a is the total of everything acting on the thing, and only that total counts. Motion works the same way. When a thing has two motions at once, both of them count, even if one is smaller.",
    ],
    fix: "Before you calculate, list gravity and everything that touches the thing. Then use the total.",
    always: "List all the forces first, and only then calculate.",
  },
  {
    id: "lost-direction", habit: "direction", name: "Lost track of direction",
    thinking: "You had the right pieces, but one of them points the other way. That's easy to miss, because on paper a force of 20 N looks the same whether it helps or holds back.",
    why: [
      "Say you push a cart with 50 N while friction holds it back with 20 N. If you add them and get 70 N, friction is helping you, and a rough floor would be better than ice.",
      "It's the same with speeds. A ball that comes in at 10 m/s and bounces back at 8 m/s hasn't changed by only 2 m/s. First it lost all 10, and then it gained 8 the other way, so the change is 18.",
    ],
    fix: "Draw an arrow for each thing, choose which direction is plus, and give every arrow its sign before you add.",
    always: "Choose a plus direction, then put a sign on every number.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is true, and you do need it. But it's a number from halfway through, and it feels like the answer because it took some work to get there.",
    why: [
      "The units give it away. A 1,000 kg car at 20 m/s has a momentum of 20,000 kg·m/s. That can't be the braking force. A force is in newtons, and nothing in this number says how long the braking takes.",
      "Stopping in 10 seconds takes 2,000 N, and stopping in 0.1 seconds takes 200,000 N. The 20,000 is the same both times, so it can't be the answer to either one.",
    ],
    fix: "Before you answer, say what your number is, with its unit. Then check that against the last sentence of the question.",
    always: "Say what your number is, then read the question once more.",
  },
  {
    id: "force-goes-with-speed", habit: "change", name: "Force goes with the speed",
    thinking: "It seems natural that the force should depend on how a thing is moving, so that going up takes more than standing still, and going down less. And in an elevator you really do feel heavier and lighter.",
    why: [
      "But think about when you feel it. You're heavier for a second or two at the start, and then it's gone for all the floors in between, even though you're still going up fast.",
      "So the feeling comes from the change in speed. An elevator that brakes on its way down even makes you heavier: you're moving down, and the floor is pushing harder than your weight.",
    ],
    fix: "Forget which way it's moving, and ask which way the velocity is changing. That's where the total force points.",
    always: "The total force goes with the change in velocity, not with the velocity.",
  },
  {
    id: "mass-is-weight", habit: "names", name: "Mixed up mass and weight",
    thinking: "A scale shows kilograms, and we say that something weighs 5 kg. Here on Earth mass and weight always go together, so in daily life you never need to tell them apart.",
    why: [
      "Mass is how hard a thing is to get moving, and weight is how hard gravity pulls on it. On the Moon a 6 kg bowling ball is pulled with 10 N instead of 59 N, so you could lift it with one finger. But kick it, and it hurts just as much as it does here.",
      "The units are different too. Mass is in kilograms and weight is in newtons, and near the ground gravity pulls on each kilogram with 9.8 N.",
    ],
    fix: "In F = m a, put in the kilograms as they are. Multiply by 9.8 only when you want gravity's pull.",
    always: "Kilograms tell you how hard it is to move, and newtons how hard it's pulled.",
  },
  {
    id: "only-the-pull", habit: "part", name: "Forgot that heavy is hard to move",
    thinking: "A heavy thing is pulled harder, and you're right about that. It's a short step from there to saying it must fall faster, and for most of history nearly everyone thought so.",
    why: [
      "Drop a coin and a heavy book at the same moment, and they land together. Now lay a scrap of paper on top of the book and let go. The paper falls right along with it, because the book keeps the air out of its way.",
      "Or think of ten 1 kg stones falling side by side. If you glued them together, why would they suddenly fall faster? The big stone is pulled ten times as hard, but there's also ten times as much to get moving.",
    ],
    fix: "Divide the force by the mass before you say how something moves. The pull alone can't tell you.",
    always: "More pull, but also more to move. Divide before you decide.",
  },
  {
    id: "arrows-as-numbers", habit: "adding", name: "Added arrows like plain numbers",
    thinking: "You had two speeds or two pulls, so you combined them the way you'd combine two prices. When the arrows lie along one line, that even works.",
    why: [
      "Walk 4 m east and then 3 m north. You've walked 7 m, but you aren't 7 m from where you started. Straight back is only 5 m, and you can check that on floor tiles.",
      "When two arrows are at a right angle, the result is the long side of the triangle they make. It's always longer than either arrow, and shorter than the two added together.",
    ],
    fix: "Sketch the two arrows tip to tail. At a right angle, use Pythagoras. Only add them plainly when they lie along the same line.",
    always: "At a right angle, square, add, and take the root.",
  },
  {
    id: "directions-mix", habit: "direction", name: "Let one direction change the other",
    thinking: "It seems that something moving fast should stay up longer, as if moving sideways worked against falling. A long throw does fly longer, but only because you also throw it upward.",
    why: [
      "Put two coins at the edge of a table. Flick one so it shoots off sideways, and push the other one over the edge at the same moment. Listen, and you'll hear them hit the floor together.",
      "Gravity pulls straight down, so it only changes the motion up and down. The motion across has no force along it, and it neither slows the fall nor speeds it up.",
    ],
    fix: "Make two columns, one for across and one for up and down, and never carry a number from one to the other. Only the time belongs to both.",
    always: "Two columns, across and up. Only the time goes in both.",
  },
  {
    id: "wrong-share", habit: "reading", name: "Took the wrong share",
    thinking: "You knew that only part of the pull points along the axis, so you took a share of it. But this share goes with the other side of the triangle.",
    why: [
      "Try an extreme case. If the planet is far out to the right and hardly above the Sun, nearly all of the pull has to be along x. So when x is large, the share along x has to be large too.",
      "With x = 3 and y = 4 the distance is 5, so the part along x is 3/5 and the part along y is 4/5. If you swap them, a pull that's mostly up and down would come out mostly sideways.",
    ],
    fix: "For the part along x put x on top, and for the part along y put y. The distance r always goes on the bottom.",
    always: "The share along x is x over r. Check it with a nearly flat triangle.",
  },
  {
    id: "sign-in-front", habit: "direction", name: "Read only the sign in front",
    thinking: "There's a minus sign in front, and minus along x means left, so the pull seems to go left. You'd be right if everything behind that sign were positive.",
    why: [
      "Put some numbers in. Say we're at x = 2 and the other planet is at u = 5. Then x − u is −3, and −(−3) is +3. The pull is to the right, toward the other planet.",
      "Now move the other planet to u = 1. This time x − u is 1, so the minus sign in front stays and the pull is to the left, again toward the other planet. The formula flips its sign by itself.",
    ],
    fix: "Put in small numbers for the positions before you decide on a direction. Then check that gravity pulls toward the other body.",
    always: "Put in two small numbers and see which sign comes out.",
  },
  {
    id: "only-the-change", habit: "change", name: "Gave only the change",
    thinking: "You worked out what happens during the step. That's the new part, so it feels like the result, but the thing already had a position and a velocity before the step.",
    why: [
      "Say a car is at the 100 km mark and drives for one minute at 60 km/h. It moves 1 km, so now it's at the 101 km mark, not at the 1 km mark.",
      "Every step of the recipe has two parts, the old value and what gets added in this short time. If you leave out the old value, the motion starts over from nothing at every step.",
    ],
    fix: "Write \"new = old + change\" and fill in all three.",
    always: "New equals old plus change, so never leave out the old.",
  },
  {
    id: "grows-evenly", habit: "scaling", name: "Assumed it grows evenly",
    thinking: "Twice as much of one thing gives twice as much of the other. That's true so often, for prices or for distance at a steady speed, that it feels like a law of nature.",
    why: [
      "But look at the real planets. Jupiter is about 5 times as far from the Sun as the Earth is. If the time grew evenly, its year would last 5 of ours. It lasts nearly 12, because its orbit is longer and it also moves more slowly.",
      "Or take the size of a step. With velocities from the middle of the step, half the step leaves a quarter of the error, and a tenth of the step leaves a hundredth. You can see it in the graph in this lesson.",
    ],
    fix: "Find the power in the rule before you scale anything, because squares and square roots change the factor.",
    always: "Before you double anything, ask which power it goes with.",
  },
  {
    id: "one-end-only", habit: "part", name: "Mixed up the distances of an orbit",
    thinking: "An orbit has a nearest and a farthest distance, and it's easy to take the wrong one, or to mix them up with their average. On a circle there's only one distance, so it can't go wrong.",
    why: [
      "A comet that goes out to 17.5 and comes in to 0.5 spends part of its trip close to the Sun, where it races along. So it can't take as long as a planet that stays out at 17.5 the whole time.",
      "What counts is the average of the nearest and the farthest distance. Here that's 9, about half as much, and the time comes out at 27 years instead of 73.",
    ],
    fix: "Add the nearest and the farthest distance and take half. That's the a in the rule.",
    always: "For the time of an orbit, average the two ends first.",
  },
  {
    id: "upside-down", habit: "sums", name: "Turned the formula upside down",
    thinking: "You had the right numbers and the right idea, but you multiplied where you should divide, or the other way around. When you're in a hurry, it's easy to turn a formula over.",
    why: [
      "Here's a quick test. Make one number much larger and ask what should happen. Twice the mass has to need twice the force for the same acceleration, so if your way gives half the force, it's upside down.",
      "The units can tell you too. Kilograms times meters per second, divided by seconds, gives newtons. If you multiply by the seconds instead, what you get isn't a force at all.",
    ],
    fix: "Before you trust a formula, ask in words whether more of this should give more or less of that.",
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
    id: "motion-goes-on", name: "Motion keeps going by itself", concept: true,
    spot: "The question asks why something keeps moving, what happens when a push ends, or whether a force is acting on something that moves steadily.",
    teach: [
      "Imagine an endless sheet of ice, perfectly smooth, with no air above it. You give a stone a shove and it leaves your hand. What could change its motion now? Your hand is gone, there's no air, and the ice holds the stone up but doesn't rub against it. So nothing can slow the stone down and nothing can turn it. It keeps going, straight ahead at the same speed, and in a million years it will still be going.",
      "So steady motion in a straight line doesn't need a cause. It's what you get when nothing is acting. Being at rest is just one case of it, the one where the speed happens to be zero.",
      "What does need a cause is a change: going faster, going slower, or turning. A curve is a change even at a steady speed, so something has to keep pulling toward the inside. When that pull stops, the thing goes straight on in whatever direction it was moving at that moment.",
    ],
    see: {
      demo: { module: "projectile", params: { angle: 45, speed: 30, airDensity: 0 }, sliders: ["angle", "speed", "airDensity"] },
      guess: "This ball flies without air. Once it has left the ground, does its distance grow more and more slowly, or evenly? Make a guess and run it. Then turn the air up and run it again.",
      saw: "Without air the distance grows by the same 21 m every second, even though nothing is pushing the ball forward. With air it falls short, because now something does push on it: the air, against its motion.",
    },
    plan: [
      "Pick the one thing you're looking at.",
      "List gravity and whatever is touching it right now. A push that's already over doesn't count.",
      "Ask whether those forces cancel or something is left over.",
      "If nothing is left over, it goes straight on at the same speed. If something is, the motion changes in that direction.",
    ],
    say: {
      ask: "A friend says: \"An arrow flies because the bow's force is still in it.\" What would you say?",
      points: ["The bow only pushes while the string touches the arrow", "Motion doesn't need a force to keep going", "The arrow slows down and falls because of the air and gravity", "A force would show up as a change in the motion"],
      model: "The bow only pushes the arrow while the string is touching it. After that nothing pushes it forward, and nothing has to, because a moving thing keeps going by itself. The forces that do act on it, from the air and gravity, are why it slows down and falls. They aren't why it flies.",
    },
    step: "Left alone, things keep going",
    make: fromCases({
      1: [
        (r) => {
          const [thing, place] = r.pick([["A hockey puck", "slides over perfectly smooth ice"], ["A stone", "glides over a frozen lake without any friction"], ["A steel ball", "rolls along an endless level track without any friction"], ["A lost wrench", "drifts through empty space, far from any planet,"], ["A small probe", "coasts between the stars with its engine off"]] as const);
          const speed = r.pick([2, 3, 5, 8, 12]);
          return {
            question: `${thing} ${place} at ${speed} m/s. There's no air. How fast is it going an hour later?`,
            right: [`Still ${speed} m/s`, "Nothing is pushing against it, so nothing can change its speed."],
            wrong: [["Slower, because motion dies away by itself", "Motion doesn't die away by itself. Around us friction and air slow things down, but here there's neither.", "motion-needs-force"], ["It has stopped, because nobody is pushing it anymore", "It needed the push to get going, but it doesn't need anything to keep going.", "motion-needs-force"]],
            solution: ["What's acting on it now? There's no hand, no air, and nothing rubbing against it.", "So there's no overall force on it.", `Without a force, neither its speed nor its direction changes, so it's still going at ${speed} m/s.`],
            sense: "It feels strange because friction is everywhere around us, but space probes do exactly this for years.",
            because: "If it did slow down, its momentum would have to go somewhere, and there's nothing around that could take it.",
          };
        },
        (r) => {
          const [what, who] = r.pick([["A thrown ball is on its way through the air", "the hand"], ["An arrow is in flight", "the bowstring"], ["A kicked football is in the air", "the foot"], ["A golf ball flies over the grass", "the club"]] as const);
          return {
            question: `${what}. Ignoring the air, which forces are acting on it now?`,
            right: ["Only its weight", `${who.charAt(0).toUpperCase()}${who.slice(1)} only pushed while it was touching. Now just gravity is left.`],
            wrong: [[`Its weight and the push from ${who}`, "That push ended the moment they lost contact. What it keeps is its motion, not the force.", "motion-needs-force"], ["None, because nothing is touching it", "Gravity doesn't need to touch anything. It's bending the path down the whole time.", "one-part-only"]],
            solution: [`Go through what's touching it. ${who.charAt(0).toUpperCase()}${who.slice(1)} isn't anymore.`, "Gravity acts without touching, so the weight always goes on the list.", "There's nothing else, so the weight is the only force, and it bends the path downward."],
            sense: "If something were still pushing it forward, it would keep going faster and faster. It doesn't.",
            because: "Its speed across stays the same the whole way, so no force acts forward or backward. And its path curves down, so one does act downward.",
          };
        },
      ],
      2: [
        (r) => {
          const [thing, inside] = r.pick([["A car drives around a bend at a steady 50 km/h", "toward the inside of the bend"], ["A child sits on a merry-go-round that turns steadily", "toward the middle of the merry-go-round"], ["The Moon orbits the Earth at an almost steady speed", "toward the Earth"], ["A runner takes the curve of a track at a steady 6 m/s", "toward the inside of the curve"], ["A speed skater glides around a curve without getting slower", "toward the inside of the curve"]] as const);
          return {
            question: `${thing}. What can you say about the total force?`,
            right: [`It points ${inside}`, "The direction of the motion keeps changing toward the inside, so that's where the total force points."],
            wrong: [["It's zero, because the speed is steady", "A steady speed isn't a steady velocity. With no overall force the path would be straight.", "steady-means-no-force"], ["It points forward, along the motion", "A force forward would raise the speed, but the speed is steady.", "motion-needs-force"], ["It points outward, away from the middle", "A force outward would bend the path outward. What you feel on a curve is your body trying to go straight.", "lost-direction"]],
            solution: ["The speed stays the same, so in total there's no force forward or backward.", "But the direction keeps changing, so there has to be a total force.", `The path bends ${inside}, and that's the way the force points.`],
            sense: "On an icy road this force is missing, and that's why cars slide straight on instead of around the bend.",
            because: "Draw the velocity at two moments close together. The two arrows are equally long, and the little arrow from the first tip to the second points inward.",
          };
        },
        (r) => {
          const [thing, back] = r.pick([["An airplane flies level and straight at a steady 900 km/h", "the air"], ["A cyclist rides along a straight level road at a steady 25 km/h", "the air and the tires"], ["A train rolls along a straight level track at a steady 120 km/h, pulled by its engine", "the air and the wheels"], ["A boat goes straight ahead at a steady 10 km/h with its motor running", "the water"]] as const);
          return {
            question: `${thing}. How does the push forward compare with what's holding it back?`,
            right: ["They're equally strong", "Nothing about the motion is changing, so all the forces on it add up to zero."],
            wrong: [["The push forward is larger, or it wouldn't move", "Then it would keep getting faster. The push only had to be larger while it was speeding up.", "motion-needs-force"], ["The push forward is smaller, because it's already moving", "Then it would slow down. Its speed and direction are steady, so the two have to cancel.", "force-goes-with-speed"]],
            solution: ["The speed is steady and the path is straight, so the velocity isn't changing.", "That means the total force is zero.", `So the push forward has to be exactly as large as the force from ${back} holding it back.`],
            sense: "If either one were larger, you'd see it on the speedometer right away.",
            because: "Turn off the push and it slows down. Push harder and it speeds up. Steady motion is exactly in between.",
          };
        },
      ],
      3: [
        (r) => {
          const [thing, holder, plain] = r.pick([["A ball on a string is whirled around in a circle on smooth ice", "the string breaks", "It slides"], ["A hammer thrower spins around with the hammer on its wire", "the thrower lets go", "Seen from above, it flies"], ["A pebble is stuck in the tread of a spinning wheel", "the pebble comes loose", "It flies"], ["A marble rolls along the inside of a curved rail lying on a table", "the rail ends", "It rolls"]] as const);
          return {
            question: `${thing}. Then ${holder}. Which way does it go right after that?`,
            right: ["Straight on, in the direction it was moving at that moment", "Nothing bends its path anymore, so it keeps the velocity it has right then."],
            wrong: [["Straight outward, away from the middle of the circle", "It was never moving away from the middle. It was moving along the circle, so that's the direction it keeps.", "lost-direction"], ["On along the same curve, which slowly straightens out", "Bending the path takes a force toward the inside, and that force is gone. Nothing remembers the curve.", "motion-needs-force"]],
            solution: ["Until now a force toward the inside has been bending its path.", "At this moment that force ends, and from here on nothing can turn it.", `Without a force the velocity stays as it is. ${plain} off along the straight line that touches the circle at that point.`],
            sense: "Sparks from a grinding wheel and mud from a tire fly off the same way.",
            because: "In slow motion you'd see that the velocity arrow at every point lies along the circle and never points outward.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), v = r.pick([4, 5, 6, 8]);
          return {
            question: `${who} is on a train that's moving smoothly and straight at 30 m/s, and throws a ball straight up at ${v} m/s. Where does it come down? Ignore the air.`,
            right: [`Back in ${who}'s hand`, "The ball already had the train's 30 m/s, and nothing takes that away while it's in the air."],
            wrong: [[`Behind ${who}, because the train moves on`, "The ball moves on too, at the same 30 m/s, and it doesn't need a push for that.", "motion-needs-force"], [`In front of ${who}, because the train gives it extra speed`, "They both have the same speed forward, so neither one gets ahead.", "lost-direction"]],
            solution: [`Before the throw, the ball, ${who} and the train are all moving forward at 30 m/s.`, "The throw adds motion upward, and nothing pushes the ball forward or backward while it's in the air.", `So it keeps its 30 m/s and stays right above ${who}'s hand.`],
            sense: "That's why you can pour a drink on a smooth train just as you would at home.",
            because: `Seen from inside the train, nothing is moving forward at all, and a ball thrown straight up at ${v} m/s falls straight back down.`,
          };
        },
      ],
    }),
  },
  {
    id: "total-force", name: "The total force decides",
    spot: "There are forces, a mass and an acceleration: a push with friction, an elevator, something hanging on a cable, or one thing pulling another.",
    teach: [
      "Think of F = m a as a bank account. On the left is everything that goes in or comes out, each force on the thing with its sign. On the right is what it all adds up to, the mass times the acceleration. No single force decides anything. Only the total does.",
      "Say you push a 10 kg box with 50 N to the right, and the floor rubs with 20 N to the left. The total is 30 N to the right, which is 3 N for every kilogram, so the box gains 3 m/s every second. Your 50 N didn't disappear. 20 of them are just busy canceling the friction.",
      "It works backward too. If you can see how the motion changes, you know the total, even when one of the forces is hidden. When a box is at rest, or slides straight ahead at a steady speed, you know the total is zero.",
      "And look at one thing at a time. For the box, count only the forces on the box, not the ones it puts on you or on the floor.",
    ],
    see: {
      demo: { module: "incline", params: { angle: 0, mass: 5, staticFriction: 0.4, kineticFriction: 0.3, appliedForce: 15 }, sliders: ["appliedForce", "mass", "kineticFriction"] },
      guess: "The ground is level here, and a push of 15 N acts on a 5 kg block. Does it move? Then raise the push to 30 N. Will the acceleration be 6 m/s², since 30 / 5 = 6?",
      saw: "At 15 N it stays put, because friction can hold it against almost 20 N. At 30 N it moves, but at about 3 m/s², not 6. Once it's sliding, friction takes about 15 N, and only what's left over speeds it up.",
    },
    plan: [
      "Choose the one thing you're looking at.",
      "List every force on it: gravity, plus one for each thing that's touching it.",
      "Choose which direction is plus. If it's speeding up, the direction of the motion is a handy choice.",
      "Add the forces with their signs, and set the total equal to m a.",
      "Solve for what the question asks, and check that the size makes sense.",
    ],
    say: {
      ask: "Why do you feel heavy when an elevator starts up, even though you don't get any heavier?",
      points: ["Two forces act on you: your weight and the push of the floor", "Your weight stays the same", "To speed you up, the floor has to push harder than your weight", "What you feel is the push of the floor"],
      model: "Two forces act on me, my weight down and the floor's push up. My weight never changes. But to get me moving upward the total has to point up, so the floor has to push harder than my weight, and that's what I feel under my feet as being heavy. Once we're going up steadily, the two are equal again.",
    },
    step: "Work one through: the elevator sets off",
    make: (r, level): Made | null => {
      if (level === 1) {
        const [thing, masses] = r.pick(LOADS), m = r.pick(masses), a = r.pick([0.5, 1, 1.5, 2, 2.5, 3]), rub = 5 * r.int(1, 12), total = m * a, push = total + rub, who = r.pick(PEOPLE);
        if (r.chance(0.3)) return {
          question: `${who} wants ${an(m)} kg ${thing} to speed up at ${a} m/s². How large does the total force on it have to be?`,
          right: { value: total, why: `Each kilogram needs ${num(a)} N, and there are ${m} of them, so it's ${m} × ${a} = ${num(total)} N.` },
          wrong: [
            { value: m * g, why: `That's the weight of the ${thing}, gravity's pull on it. It doesn't tell you how it speeds up.`, mistake: "mass-is-weight", work: [`${m} × 9.8 = ${num(m * g)} N`] },
            { value: m / a, why: "You divided, but a larger acceleration takes more force, not less.", mistake: "upside-down", work: [`${m} / ${a} = ${num(m / a)}`] },
            { value: m * a * g, why: "You don't need the 9.8 here. In F = m a the kilograms go in as they are.", mistake: "mass-is-weight", work: [`${m} × 9.8 = ${num(m * g)}`, `${num(m * g)} × ${a} = ${num(m * a * g)}`] },
          ],
          typed: { unit: "N", hint: "The total force is mass times acceleration." },
          solution: [`One newton gives 1 kg an acceleration of 1 m/s², so for ${a} m/s² each kilogram needs ${num(a)} N.`, `For ${m} kg that's ${m} × ${a} = ${num(total)} N.`],
          sense: "A newton is about the weight of a small apple.",
          proof: () => solve((f) => gainIn1s(f, m) - a, 0, 5000),
        };
        if (push > 400) return null;
        return {
          question: `${who} pushes ${an(m)} kg ${thing} across the floor with ${num(push)} N. Friction holds it back with ${rub} N. What is its acceleration?`,
          right: { value: a, why: `The total is ${num(push)} − ${rub} = ${num(total)} N, and ${num(total)} / ${m} = ${a} m/s².` },
          wrong: [
            { value: push / m, why: `You used only the push of ${num(push)} N. That would be right if there were no friction.`, mistake: "one-part-only", work: [`${num(push)} / ${m} = ${num(push / m)} m/s²`] },
            { value: (push + rub) / m, why: `You added the friction. But it points against the push, so you have to subtract it.`, mistake: "lost-direction", work: [`${num(push)} + ${rub} = ${num(push + rub)} N`, `${num(push + rub)} / ${m} = ${num((push + rub) / m)} m/s²`] },
            { value: total, why: `${num(total)} N is the total force. There's one step left: divide it among the ${m} kilograms.`, mistake: "stopped-early", work: [`${num(push)} − ${rub} = ${num(total)}`] },
            { value: m / total, why: "You divided the wrong way around. More force has to give more acceleration.", mistake: "upside-down", work: [`${m} / ${num(total)} = ${num(m / total)}`] },
          ],
          typed: { unit: "m/s²", hint: "The F in the law is the total force, and friction points against the push." },
          solution: ["Two forces act along the floor, the push forward and the friction backward.", `Take forward as plus, and the total is ${num(push)} − ${rub} = ${num(total)} N.`, `The total equals m a, so a = ${num(total)} / ${m} = ${a} m/s².`],
          sense: `It gains ${a} m/s every second. That's well below the 9.8 of a falling thing, as it should be for a push by hand.`,
          proof: () => gainIn1s(push - rub, m),
        };
      }
      if (level === 2) {
        const m = r.pick([40, 50, 55, 60, 65, 70, 75, 80]), a = r.pick([0.8, 1, 1.2, 1.5, 1.8, 2, 2.5]), up = r.chance(0.5), faster = r.chance(0.5), sign = up === faster ? 1 : -1;
        const floor = m * (g + sign * a), weight = m * g, other = m * (g - sign * a), tricky = !faster, who = r.pick(PEOPLE);
        const tell = up ? (faster ? "starts upward and gains speed" : "is nearly at its stop on the way up, losing speed") : faster ? "starts downward and gains speed" : "is nearly at its stop on the way down, losing speed";
        const way = sign > 0 ? "up" : "down";
        return {
          question: `${who} has a mass of ${m} kg and is standing in an elevator that ${tell} at ${a} m/s². How hard does the floor push on ${who}?`,
          right: { value: floor, why: `The velocity is changing ${way === "up" ? "upward" : "downward"}, so the floor's push is ${sign > 0 ? "larger" : "smaller"} than the weight: ${num(weight)} ${sign > 0 ? "+" : "−"} ${num(m * a)} = ${num(floor, 4)} N.` },
          wrong: [
            { value: other, why: tricky ? `You went by the way the elevator is moving. What counts is which way its velocity is changing, and that's ${way}.` : `The ${num(m * a)} N got the wrong sign. The total force has to point ${way}.`, mistake: tricky ? "force-goes-with-speed" : "lost-direction", work: [`${num(weight)} ${sign > 0 ? "−" : "+"} ${num(m * a)} = ${num(other, 4)} N`] },
            { value: weight, why: "That's the weight. The floor pushes exactly that hard only when the velocity isn't changing.", mistake: "stopped-early", work: [`${m} × 9.8 = ${num(weight)} N`] },
            { value: m * a, why: "That's the total force. The floor's push is only one part of it, and the weight is the other.", mistake: "one-part-only", work: [`${m} × ${a} = ${num(m * a)} N`] },
          ],
          typed: { unit: "N", hint: `Two forces act, the weight down and the floor's push up. Which way is the velocity changing?` },
          solution: [
            `Two forces act on ${who}: the weight, ${m} × 9.8 = ${num(weight)} N, down, and the floor's push P, up.`,
            `The elevator is ${faster ? "gaining" : "losing"} speed on the way ${up ? "up" : "down"}, so its velocity is changing ${way === "up" ? "upward" : "downward"}. With up as plus, a = ${sign > 0 ? "" : "−"}${a} m/s².`,
            `The total equals m a: P − ${num(weight)} = ${m} × ${sign > 0 ? a : `(−${a})`} = ${num(sign * m * a)} N.`,
            `So P = ${num(weight)} ${sign > 0 ? "+" : "−"} ${num(m * a)} = ${num(floor, 4)} N.`,
          ],
          sense: `${who} feels ${sign > 0 ? "heavier" : "lighter"} than usual, even though nothing about ${who} has changed.`,
          proof: () => solve((p) => moving({ vy: up ? 3 : -3 }, () => [0, p / m - g], (b) => b.t > 0.995, 0.01).vy - (up ? 3 : -3) - sign * a, 0, 3000),
        };
      }
      const M = r.pick([900, 1000, 1200, 1400, 1500, 1600]), m = r.pick([200, 300, 400, 500, 600, 800]), a = r.pick([0.4, 0.5, 0.8, 1, 1.2, 1.5]), D = r.pick([200, 250, 300, 400]), d = r.pick([100, 150, 200, 250]);
      const total = (M + m) * a, F = total + D + d, hitch = m * a + d;
      const [car, trailer] = r.pick([["car", "trailer"], ["van", "caravan"], ["tractor", "wagon"], ["jeep", "boat on its trailer"]] as const);
      return {
        question: `${capital(an(M))} kg ${car} pulls ${an(m)} kg ${trailer} along a level road. The road pushes the ${car} forward with ${num(F)} N, while air and tires hold back the ${car} with ${D} N and the ${trailer} with ${d} N. How hard does the hitch pull on the ${trailer}?`,
        right: { value: hitch, why: `Both gain ${a} m/s every second. For that the ${trailer} needs ${m} × ${a} = ${num(m * a)} N, plus ${d} N more to overcome what's holding it back.` },
        wrong: [
          { value: F, why: `The ${num(F)} N act on the ${car}, not on the ${trailer}. Part of that goes into speeding up the ${car} itself.`, mistake: "one-part-only", work: [`The hitch passes on all ${num(F)} N.`] },
          { value: m * a, why: `That would be right if nothing held the ${trailer} back. The hitch also has to overcome the ${d} N.`, mistake: "one-part-only", work: [`${m} × ${a} = ${num(m * a)} N`] },
          { value: m * a - d, why: `The ${d} N point backward, so because of them the hitch has to pull harder, not less.`, mistake: "lost-direction", work: [`${m} × ${a} − ${d} = ${num(m * a - d)} N`] },
          { value: total, why: `That's the total force on both together. The question is only about the ${trailer}.`, mistake: "stopped-early", work: [`${num(F)} − ${D} − ${d} = ${num(total)} N`] },
        ].filter((w) => w.value > 0),
        typed: { unit: "N", hint: `First find the acceleration of both together. Then look at the ${trailer} alone.` },
        solution: [
          `They move together, so start by treating them as one thing. The pull of the hitch is inside it, so it doesn't count. The total is ${num(F)} − ${D} − ${d} = ${num(total)} N.`,
          `Together they have a mass of ${num(M + m)} kg, so a = ${num(total)} / ${num(M + m)} = ${a} m/s².`,
          `Now look at the ${trailer} alone. Two forces act on it along the road, the pull P of the hitch forward and ${d} N backward.`,
          `P − ${d} = ${m} × ${a} = ${num(m * a)}, so P = ${num(hitch)} N.`,
        ],
        sense: `It's less than the ${num(F)} N on the ${car}, as it has to be, because the ${trailer} is only part of what gets moving.`,
        proof: () => solve((p) => (p - d) / m - (F - D - p) / M, 0, F),
      };
    },
  },
  {
    id: "momentum-rate", name: "Force is momentum per second",
    spot: "Something goes from one speed to another in a given time: braking, a kick, a bounce, or a stream of water.",
    teach: [
      "Think of momentum as water in a tank. A 1,000 kg car at 20 m/s has 20,000 in its tank, and to stop it, all of that has to drain out. The force is how fast it drains, the amount that leaves each second.",
      "If you let it out slowly, over 10 seconds, that's 2,000 each second, a gentle 2,000 N. If the car hits a wall and stops in a tenth of a second, it's 200,000 N. There was just as much in the tank both times. Only the time was different.",
      "That's why you bend your knees when you land, why a goalkeeper's hands move back with the ball, and why cars have airbags. None of that changes how much momentum has to go. It just takes longer to go.",
      "When something bounces back, the tank first has to empty and then fill up the other way. That's why the two speeds add.",
    ],
    plan: [
      "Write down the momentum m × v before and after, each with a sign for its direction.",
      "Take the difference. That's how much the momentum has to change.",
      "Divide by the time it takes, and you have the force.",
      "Check that it makes sense. A shorter time has to give a larger force.",
    ],
    say: {
      ask: "Why does it hurt less to land on a thick mat than on concrete, if you fall from the same height?",
      points: ["You arrive with the same speed and the same momentum", "All of it has to go either way", "The mat makes the stop take longer", "The same momentum over a longer time means a smaller force"],
      model: "I land at the same speed, so the same momentum has to go either way. But the mat gives, so I take much longer to stop than I would on concrete. Force is momentum per second, so if the same amount is spread over ten times the time, the force is only a tenth as large.",
    },
    step: "How much does a force change?",
    make: (r, level): Made | null => {
      if (level === 1) {
        const [thing, masses, speeds] = r.pick([["car", [800, 1000, 1200, 1500], [10, 15, 20, 25, 30]], ["train", [40000, 50000, 80000], [10, 15, 20, 25]], ["bicycle with its rider", [70, 80, 90, 100], [4, 5, 6, 8, 10]], ["loaded shopping cart", [20, 25, 30], [1, 1.5, 2]]] as const);
        const m = r.pick(masses), v = r.pick(speeds), t = r.pick([2, 4, 5, 8, 10]), stop = r.chance(0.5), F = (m * v) / t;
        if (!Number.isInteger(F * 2)) return null;
        return {
          question: stop ? `${capital(an(m))} kg ${thing} moving at ${v} m/s slows down evenly and stops in ${t} seconds. How large is the total force on it?` : `${capital(an(m))} kg ${thing} speeds up evenly from rest to ${v} m/s in ${t} seconds. How large is the total force on it?`,
          right: { value: F, why: `The momentum changes by ${num(m)} × ${v} = ${num(m * v)}, and ${num(m * v)} / ${t} = ${num(F)} N.` },
          wrong: [
            { value: m * v, why: `${num(m * v)} is the momentum. The force is how much it changes each second, so divide by the ${t} seconds.`, mistake: "stopped-early", work: [`${num(m)} × ${v} = ${num(m * v)}`] },
            { value: m * v * t, why: `You multiplied by the time, but taking longer has to mean a smaller force.`, mistake: "upside-down", work: [`${num(m)} × ${v} × ${t} = ${num(m * v * t)}`] },
            { value: m * g, why: "That's the weight. The ground holds it up, so it has nothing to do with speeding up or slowing down.", mistake: "mass-is-weight", work: [`${num(m)} × 9.8 = ${num(m * g)} N`] },
          ],
          typed: { unit: "N", hint: `First work out the momentum m v. It takes ${t} seconds for all of it to ${stop ? "go" : "build up"}.` },
          solution: [`The momentum ${stop ? "at the start" : "at the end"} is ${num(m)} × ${v} = ${num(m * v)} kg·m/s, and ${stop ? "at the end" : "at the start"} it's zero.`, `That change takes ${t} seconds, so it's ${num(m * v)} / ${t} = ${num(F)} every second.`, `Momentum per second is force, so that's ${num(F)} N.`],
          sense: `The speed changes by ${num(v / t)} m/s every second${v / t < 4 ? ", which is fairly gentle." : ", and that's a lot."}`,
          proof: () => solve((f) => moving({ vx: 0 }, () => [f / m, 0], (b) => b.t > t - 0.005, 0.01).vx - v, 0, m * 100),
        };
      }
      if (level === 2) {
        const [ball, m, fast] = r.pick([["tennis ball", 0.06, [15, 20, 25, 30]], ["football", 0.45, [8, 10, 12, 16, 20]], ["basketball", 0.6, [4, 5, 6, 8]], ["squash ball", 0.024, [20, 25, 30, 40]], ["volleyball", 0.27, [6, 8, 10, 12]]] as const);
        const v1 = r.pick(fast), v2 = round(v1 * r.pick([0.5, 0.6, 0.75, 0.8, 0.9]), 2), t = r.pick([0.005, 0.008, 0.01, 0.02]), F = (m * (v1 + v2)) / t;
        return {
          question: `A ${m} kg ${ball} hits a wall at ${v1} m/s and bounces straight back at ${v2} m/s. It touches the wall for ${t} seconds. How large is the average force on the ball?`,
          right: { value: F, why: `The ball turns around, so its velocity changes by ${v1} + ${v2} = ${num(v1 + v2)} m/s, and ${m} × ${num(v1 + v2)} / ${t} = ${num(F)} N.` },
          wrong: [
            { value: (m * (v1 - v2)) / t, why: `You used ${v1} − ${v2}. That would be the change if the ball kept going the same way, only slower. But it came back.`, mistake: "lost-direction", work: [`${v1} − ${v2} = ${num(v1 - v2)} m/s`, `${m} × ${num(v1 - v2)} / ${t} = ${num((m * (v1 - v2)) / t)} N`] },
            { value: (m * v1) / t, why: "That's enough to stop the ball, but the wall also has to send it back.", mistake: "one-part-only", work: [`${m} × ${v1} / ${t} = ${num((m * v1) / t)} N`] },
            { value: m * (v1 + v2), why: `That's the change in momentum. Divide it by the ${t} seconds it takes.`, mistake: "stopped-early", work: [`${m} × ${num(v1 + v2)} = ${num(m * (v1 + v2))}`] },
          ],
          typed: { unit: "N", hint: "The ball turns around. Count the way back as plus and the way in as minus, then take the difference." },
          solution: [`Count the way back as plus. The velocity is −${v1} m/s before and +${v2} m/s after.`, `So it changes by ${v2} − (−${v1}) = ${num(v1 + v2)} m/s.`, `The momentum changes by ${m} × ${num(v1 + v2)} = ${num(m * (v1 + v2))} kg·m/s.`, `That takes ${t} seconds, so the force is ${num(m * (v1 + v2))} / ${t} = ${num(F)} N.`],
          sense: `That's ${num(F / (m * g), 2)} times the ball's weight. The contact is so short that the force has to be huge, and it squashes the ball for a moment.`,
          proof: () => solve((f) => moving({ vx: -v1 }, () => [f / m, 0], (b) => b.t > t * 0.995, t / 100).vx - v2, 0, 100000),
        };
      }
      const T = r.pick([2, 4, 5, 10, 20]), M = T * r.pick([2, 3, 4, 5, 6, 8, 10]), v = r.pick([5, 6, 8, 12, 15, 20, 25]), F = (M / T) * v;
      const [story, end, unit] = r.pick([
        [`A fire hose shoots ${M} kg of water at a wall every ${T} seconds, at ${v} m/s. The water doesn't bounce back but just runs down the wall`, "How hard does the stream push on the wall?", "water"],
        [`Hail falls on a flat roof at ${v} m/s, ${M} kg of it every ${T} seconds, and stays where it lands`, "How large is the force of the landing hail, not counting the weight of the hail already lying there?", "hail"],
        [`A small rocket blows out ${M} kg of gas every ${T} seconds, at ${v} m/s`, "How hard does the gas push the rocket?", "gas"],
        [`The wind blows ${M} kg of air against a sign every ${T} seconds, at ${v} m/s, and the air loses all its forward motion there`, "How hard does the wind push on the sign?", "air"],
      ] as const);
      return {
        question: `${story}. ${end}`,
        right: { value: F, why: `Every second, ${num(M / T)} kg change their speed by ${v} m/s. That's ${num(M / T)} × ${v} = ${num(F)} of momentum per second, so ${num(F)} N.` },
        wrong: [
          { value: M * v, why: `That's the momentum for all ${T} seconds. A force is the momentum for one second.`, mistake: "stopped-early", work: [`${M} × ${v} = ${num(M * v)}`] },
          { value: (M / T) * g, why: `You used the weight of the ${unit}, but what pushes here is its motion.`, mistake: "mass-is-weight", work: [`${num(M / T)} × 9.8 = ${num((M / T) * g)} N`] },
          { value: M * v * T, why: `You multiplied by the ${T} seconds, but spreading the same amount over more time has to give a smaller push.`, mistake: "upside-down", work: [`${M} × ${v} × ${T} = ${num(M * v * T)}`] },
          { value: M / T, why: `${num(M / T)} kg is how much goes by each second. How fast it's moving matters just as much.`, mistake: "one-part-only", work: [`${M} / ${T} = ${num(M / T)}`] },
        ],
        typed: { unit: "N", hint: "How many kilograms go by each second? And how much does the momentum of each one change?" },
        solution: [`There's no single thing to follow here, so take one second of the stream. That's ${M} / ${T} = ${num(M / T)} kg.`, `Each kilogram changes its speed by ${v} m/s, so it hands over ${v} kg·m/s of momentum.`, `In one second that makes ${num(M / T)} × ${v} = ${num(F)} kg·m/s.`, `Momentum per second is force, so it's ${num(F)} N.`],
        sense: `That's about the weight of ${num(F / g, 2)} kg.`,
        proof: () => { let sum = 0; for (let i = 0; i < 1000; i++) sum += (M / 1000) * v; return sum / T; },
      };
    },
  },
  {
    id: "mass-not-weight", name: "Mass is not weight", concept: true,
    spot: "Something is on the Moon, in space or falling, or the question is why heavy and light things fall alike.",
    teach: [
      "Say you have a full suitcase and an empty one. You can tell them apart by lifting them, because the full one pulls harder on your arm. That's weight, and gravity does it. Or you can put them on ice and shake them back and forth. The full one is harder to get going and harder to stop. That's mass, and it has nothing to do with gravity.",
      "Now take them to a space station, where everything floats. Lifting doesn't tell you anything anymore, because neither one pulls on your arm. But shaking works just as well as before.",
      "On Earth the two go together in a remarkable way. A thing with ten times the mass is pulled ten times as hard, but it's also ten times as hard to get moving. So when things fall freely the mass cancels, and a pebble falls just like a boulder.",
      "It isn't at all obvious that the two should match exactly. Experiments have tested it to better than one part in a trillion, and Einstein built his theory of gravity on it.",
    ],
    see: {
      demo: { module: "projectile", params: { angle: 45, speed: 30, mass: 0.15, airDensity: 0 }, sliders: ["mass", "airDensity"] },
      guess: "Throw a 0.15 kg ball without air, then a 10 kg ball at the same speed and angle. Which one flies farther? Then turn on the air and try both again.",
      saw: "Without air the two paths are the same down to the last centimeter. With air the light ball falls short and the heavy one hardly notices. The air pushes on both alike, but the heavy one is harder to slow down.",
    },
    plan: [
      "Ask which one is meant, how hard it is to move or how hard it's pulled.",
      "How hard it is to move is mass, and that's the same everywhere.",
      "How hard it's pulled is weight, and that depends on where you are.",
      "If something is falling, look at both. There's more pull, but also more to move.",
    ],
    say: {
      ask: "Astronauts float in the space station. Could you push a one-ton crate around up there with one finger?",
      points: ["The crate has no weight you could feel", "It still has all its mass", "A finger can get it moving, but only very slowly", "Once it's moving, it's just as hard to stop"],
      model: "It takes no effort to hold it up, because it floats. But it still has a thousand kilograms of mass, so a small push gets it going only very slowly, and then it's just as hard to stop. If I got between it and a wall it could crush me, floating or not.",
    },
    step: "Mass is not weight",
    before: { lesson: "gravity", what: "how gravity pulls on everything, and why the pull grows with the mass" },
    make: fromCases({
      1: [
        (r) => {
          const [thing, m] = r.pick([["bowling ball", 6], ["toolbox", 12], ["suitcase", 18], ["bag of sand", 24], ["bicycle", 15]] as const);
          return {
            question: `A ${thing} has a mass of ${m} kg on Earth. An astronaut takes it to the Moon, where gravity is only a sixth as strong. What is its mass there?`,
            right: [`${m} kg`, "It's still the same stuff, and just as hard to get moving. Only gravity's pull on it is weaker."],
            wrong: [[`${num(m / 6)} kg`, "That would be true of its weight. The newtons drop to a sixth, but the kilograms stay the same.", "mass-is-weight", [`${m} / 6 = ${num(m / 6)}`]], [`${m * 6} kg`, "Weaker gravity doesn't add anything to it. Its mass is the same wherever it is.", "mass-is-weight", [`${m} × 6 = ${m * 6}`]]],
            solution: ["Mass is how hard the thing is to speed up or slow down.", "The trip didn't take anything away from it, so that hasn't changed.", `It's still ${m} kg. Only its weight, gravity's pull on it, drops to a sixth.`],
            sense: `Its weight drops from ${num(m * 9.8)} N to about ${num((m * 9.8) / 6, 2)} N.`,
            because: "A balance with two pans would show the same on the Moon, because the weights on the other pan get lighter too.",
          };
        },
        (r) => {
          const [heavy, light] = r.pick([["a hammer", "a feather"], ["an iron ball", "a wooden ball"], ["a full bottle", "an empty bottle"], ["a brick", "a pebble"], ["a coin", "a leaf"]] as const);
          return {
            question: `There's no air on the Moon. You let go of ${heavy} and ${light} there at the same moment, from the same height. Which one lands first?`,
            right: ["They land together", "The heavier one is pulled harder, but it's harder to get moving by the same factor."],
            wrong: [["The heavier one, because it's pulled harder", "It is pulled harder, but there's also more of it to get moving, and the two cancel exactly.", "only-the-pull"], ["Neither, because there's no gravity on the Moon", "The Moon does pull, about a sixth as hard as the Earth. Otherwise the astronauts couldn't have walked on it.", "mass-is-weight"]],
            solution: ["The pull on each one is m g, with the Moon's g.", "Put that into the law, and m g = m a. The mass is on both sides, so it cancels.", "So both have the same acceleration, and they land together."],
            sense: "An astronaut really did this in 1971, with a hammer and a feather, on camera.",
            because: "Say heavier things did fall faster, and tie the two together. The pair should be faster because it's heavier, and slower because the light one drags. Both can't be true.",
          };
        },
      ],
      2: [
        (r) => {
          const who = r.pick(PEOPLE), [a, b] = r.pick([["a can of paint", "an empty can"], ["a box of books", "a box of socks"], ["a full water tank", "an empty one of the same size"], ["a battery", "a plastic copy of it"]] as const);
          return {
            question: `On a space station ${who} finds ${a} and ${b}. Both float, and they look the same from the outside. How can ${who} tell which one is heavy?`,
            right: ["Push both equally hard and see which one speeds up less", "Mass resists every change in motion, with or without gravity."],
            wrong: [["There's no way to tell, because nothing has weight there", "It's true that a scale would show nothing. But the mass is still there, and you feel it whenever you push.", "mass-is-weight"], ["Let go of both and see which one sinks", "Neither one sinks. The station and everything in it are falling around the Earth together.", "only-the-pull"]],
            solution: ["To weigh something, you need it to press down. Here everything falls together, so nothing does.", "But the mass is still there, and it resists speeding up or slowing down.", "So push both equally hard. The same force gives the larger mass the smaller acceleration."],
            sense: "Astronauts measure their own mass this way, on a seat that swings on a spring.",
            because: "There's no g anywhere in a = F / m, so this test works the same wherever you do it.",
          };
        },
        (r) => {
          const k = r.pick([2, 3, 5, 10, 20]);
          return {
            question: `Two iron balls fall without air, and one has ${k} times the mass of the other. How do their accelerations compare?`,
            right: ["They're the same", `The heavy one is pulled ${k} times as hard, but there's also ${k} times the mass to move.`],
            wrong: [[`The heavy one has ${k} times the acceleration`, `The force on it really is ${k} times as large. But acceleration is force divided by mass.`, "only-the-pull"], [`The heavy one has 1/${k} of the acceleration`, "It really is harder to get moving. But it's also pulled harder, by the same factor.", "one-part-only"]],
            solution: [`The pull on the heavy ball is ${k} times as large.`, `Its mass is ${k} times as large too.`, `Acceleration is force divided by mass, and ${k} / ${k} = 1, so both fall alike.`],
            sense: "Drop a coin and a stone side by side and listen. You'll hear one click.",
            because: `Cut the heavy ball into ${k} pieces the size of the small one. Each piece falls like the small ball, whether the pieces touch or not.`,
          };
        },
        (r) => {
          const [place, factor] = r.pick([["the Moon", "a sixth"], ["Mars", "a bit more than a third"]] as const), v = r.pick([2, 3, 4]);
          return {
            question: `On ${place} everything weighs only ${factor} of what it does here. A cart full of rocks rolls toward you there at ${v} m/s on level ground, and you stop it with your hands in one second. How hard is that, compared with doing it on Earth?`,
            right: ["Just as hard", "You have to take away its momentum, mass times velocity, and neither of those depends on gravity."],
            wrong: [[`Much easier, because it weighs only ${factor} as much`, "Lifting it would be easier. But stopping it depends on its mass, and that's the same everywhere.", "mass-is-weight"], ["It takes no force at all, because it's nearly weightless", "A moving thing keeps moving until something takes its momentum away. Here that something is you.", "motion-needs-force"]],
            solution: ["To stop something you have to take away its momentum, m v.", `The cart's mass is the same on ${place} as on Earth, and so is its speed, ${v} m/s.`, "The same momentum in the same second takes the same force."],
            sense: "Getting run over there would hurt just as much.",
            because: "The motion is level and the weight points down, so on either world the weight plays no part in it.",
          };
        },
      ],
      3: [
        (r) => {
          const [m1, m2] = r.pick([[50, 80], [60, 90], [20, 70], [45, 75]] as const);
          return {
            question: `Two parachutists of ${m1} kg and ${m2} kg have identical parachutes, and each one sinks at a steady speed. The heavier one sinks faster. Why, if all things are supposed to fall alike?`,
            right: ["The heavier one needs more push from the air, and that takes more speed", "Things fall alike only when gravity is the only force. At a steady speed the air carries the whole weight, and it pushes harder the faster you go."],
            wrong: [["Heavier things always fall faster, and without air it would be the same", "Without air they'd fall alike. It's the air that makes the difference.", "only-the-pull"], ["The heavier one has more gravity in every kilogram", "Every kilogram is pulled with the same 9.8 N. The heavier one just has more kilograms.", "mass-is-weight"]],
            solution: ["Two forces act on each of them, the weight down and the air's push up.", "At a steady speed these cancel, so the air has to push as hard as the weight.", "And the faster someone sinks, the harder the air pushes.", `The ${m2} kg person needs a larger push, and only gets it at a higher speed.`],
            sense: "A sheet of paper falls slowly when it's flat and fast when it's crumpled up, even though its weight is the same.",
            because: "Right after they jump, before the air matters, they fall side by side. They only separate once they've picked up speed.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), floors = r.pick([10, 20, 30]);
          return {
            question: `${who} is standing on a bathroom scale in an elevator on floor ${floors}. The cable snaps, and everything falls freely. What does the scale show during the fall?`,
            right: ["Zero", `The scale falls just as fast as ${who}, so nothing is pressing on it.`],
            wrong: [["The usual weight, because gravity hasn't changed", `Gravity hasn't, but that isn't what a scale shows. It shows how hard it's being pressed, and now it drops away as fast as ${who} falls.`, "mass-is-weight"], ["More than usual, because of the high speed", "Speed alone doesn't press on anything. Only the crash at the bottom would.", "force-goes-with-speed"]],
            solution: [`A scale shows how hard ${who} is pressing on it.`, `For ${who} the law says that the pull m g minus the push of the scale equals m a.`, "In free fall a = g, so the push of the scale has to be zero."],
            sense: "Astronauts float for the same reason. Their station is falling around the Earth, and they fall along with it.",
            because: `If ${who} lets go of a coin in the falling elevator, it stays right beside the hand. The coin isn't pressing on the hand, and in the same way ${who} isn't pressing on the scale.`,
          };
        },
        (r) => {
          const [thing, m] = r.pick([["satellite", 500], ["steel beam", 800], ["crate of tools", 300], ["solar panel", 200]] as const), v = r.pick([0.2, 0.3, 0.5]);
          return {
            question: `Outside a space station ${an(m)} kg ${thing} is floating toward the wall at ${v} m/s. An astronaut wants to stop it with a steady push. What decides how long that takes?`,
            right: ["Its mass, its speed and the push", "The momentum m v has to go, and the push says how much of it goes each second."],
            wrong: [["Only the push, because it weighs nothing there", `It has no weight you could feel, but it still has ${m} kg of mass, and all its momentum.`, "mass-is-weight"], ["Nothing, because it stops as soon as the push begins", "It doesn't stop right away. Each second the push takes away only part of the momentum.", "motion-needs-force"]],
            solution: ["Things float in orbit, but they still have all their mass.", `The momentum here is ${m} × ${v} = ${num(m * v)} kg·m/s.`, "A push takes away as much momentum each second as it has newtons.", "So the time is the momentum divided by the push, and more mass means more time."],
            sense: `With 50 N it takes ${num((m * v) / 50)} seconds. That's why astronauts move large things very slowly.`,
            because: "Two of these tied together would take twice as long to stop, even though a scale up there would still show nothing.",
          };
        },
      ],
    }),
  },
  {
    id: "across-and-up", name: "Each direction by itself",
    spot: "Two motions happen at once, at a right angle: something is thrown sideways, blown off course, or pushed from the side.",
    teach: [
      "Imagine one lamp shining on a flying ball from far above, and another from far behind. Its shadow on the floor shows only the motion across, and its shadow on the wall ahead shows only the motion up and down. Each shadow moves as if the other one weren't there.",
      "Now roll the ball off a table. Its shadow on the floor keeps the same speed, because nothing pushes it sideways, and its shadow on the wall drops just like a ball you let go of. So the height alone decides how long it falls, and that time together with the speed across tells you how far it gets.",
      "To get the whole speed back, combine the two parts at a right angle. With 3 m/s across and 4 m/s down, Pythagoras says the ball is moving at 5 m/s along its slanted path.",
    ],
    see: {
      demo: { module: "projectile", params: { angle: 5, speed: 20, airDensity: 0 }, sliders: ["angle", "speed"] },
      guess: "Set the angle to 30° and the speed to 20 m/s, and read off the time in the air. If you raise only the speed, the ball stays up longer. Is that because it goes faster forward, or because it goes faster upward? Plan a test with the angle, then try it.",
      saw: "Only the upward part of the speed decides the time. At 30° and 40 m/s that part is 20 m/s. A steep throw at 80° and about 20 m/s has nearly the same upward part, so it stays up about as long, even though it hardly moves forward.",
    },
    plan: [
      "Make two columns, across and up, and sort every number into one of them.",
      "For each column, ask whether there's a force in that direction. If not, the velocity there stays the same.",
      "Find the time in whichever column lets you. It belongs to both.",
      "Work out what the question asks in its own column.",
      "If it asks for the whole speed, combine the two parts with Pythagoras.",
    ],
    say: {
      ask: "A bullet is fired level, and at the same moment another one is dropped from the same height. Which one lands first, if there's no air?",
      points: ["Both start with no speed downward", "Gravity pulls both down the same way", "The speed forward doesn't change the fall", "They land at the same time, far apart"],
      model: "They land together. Both start with no speed downward, and gravity speeds them both up in the same way. The fired one is also moving forward, but that does nothing to hold it up. It just covers a lot of distance while it falls.",
    },
    step: "Direction matters",
    make: (r, level): Made | null => {
      if (level === 1) {
        const kind = r.int(0, 3), [a, b, c] = r.pick(TRIPLES.filter((t) => kind === 0 || kind === 3 || t[1] <= (kind === 1 ? 4 : 12))), k = kind === 1 ? 1 : r.pick([1, 1, 2]), x = a * k, y = b * k, v = c * k;
        const [story, ask] = ([
          [`A puck slides east over smooth ice at ${num(x)} m/s. A stick pushes it north until it also has ${num(y)} m/s northward`, "What is its speed now?"],
          [`A boat steers straight across a river at ${num(x)} m/s, while the river carries it downstream at ${num(y)} m/s`, "How fast is it moving over the ground?"],
          [`A drone flies east through the air at ${num(x)} m/s, while a wind from the south carries it north at ${num(y)} m/s`, "How fast is the drone moving over the ground?"],
          [`A stone was thrown level at ${num(x)} m/s, and by now it's also falling at ${num(y)} m/s`, "What is its speed at this moment?"],
        ] as const)[kind];
        return {
          question: `${story}. ${ask}`,
          right: { value: v, why: `The two parts are at a right angle, so the speed is √(${num(x)}² + ${num(y)}²) = ${num(v)} m/s.` },
          wrong: [
            { value: x + y, why: "You added them as if they pointed the same way. At a right angle the result is smaller than that.", mistake: "arrows-as-numbers", work: [`${num(x)} + ${num(y)} = ${num(x + y)} m/s`] },
            { value: Math.max(x, y), why: "That's only the larger of the two motions, but the other one counts too.", mistake: "one-part-only", work: [`The larger one wins: ${num(Math.max(x, y))} m/s`] },
            { value: Math.abs(x - y), why: "You subtracted one from the other. That only works when they point in opposite directions.", mistake: "arrows-as-numbers", work: [`The difference is ${num(Math.abs(x - y))} m/s`] },
            { value: v * v, why: `That's the square of the speed. You still have to take the root.`, mistake: "stopped-early", work: [`${num(x)}² + ${num(y)}² = ${num(v * v, 5)}`] },
          ],
          typed: { unit: "m/s", hint: "The two motions are at a right angle. Draw them as the two short sides of a triangle." },
          solution: ["The two motions are at a right angle, and neither one changes the other.", `Draw them tip to tail. They're the short sides of a right triangle, and the speed is the long side.`, `${num(x)}² + ${num(y)}² = ${num(x * x)} + ${num(y * y)} = ${num(v * v, 5)}, and the root is ${num(v)} m/s.`],
          sense: `It's more than the larger part, ${num(Math.max(x, y))}, and less than the sum, ${num(x + y)}.`,
          proof: () => x / Math.cos(Math.atan2(y, x)),
        };
      }
      if (level === 2) {
        const low = r.chance(0.5), h = low ? r.pick([0.8, 0.9, 1, 1.2, 1.5, 2, 2.5]) : r.pick([10, 15, 20, 30, 45, 60, 80]), v = low ? r.pick([1, 1.5, 2, 3, 4, 5]) : r.pick([5, 8, 10, 12, 15, 20, 25]);
        const t = Math.sqrt((2 * h) / g), d = v * t;
        const [thing, place] = low ? r.pick([["marble", "table"], ["toy car", "shelf"], ["coin", "counter"], ["ball", "wall"]] as const) : r.pick([["stone", "cliff"], ["ball", "tower"], ["bottle", "bridge"]] as const);
        return {
          question: `A ${thing} leaves the edge of a ${place} ${num(h)} m high, moving exactly level at ${v} m/s. How far out from the edge does it land? Ignore the air.`,
          right: { value: d, why: `The fall takes √(2 × ${num(h)} / 9.8) = ${num(t)} seconds, and in that time it moves ${v} × ${num(t)} = ${num(d)} m across.` },
          wrong: [
            { value: t, why: `${num(t)} is the time of the fall in seconds. Now find how far it gets in that time.`, mistake: "stopped-early", work: [`√(2 × ${num(h)} / 9.8) = ${num(t)}`] },
            { value: h, why: `You used the speed across to find the time of the fall. But that speed doesn't point downward at all.`, mistake: "directions-mix", work: [`${num(h)} / ${v} = ${num(h / v)} s`, `${v} × ${num(h / v)} = ${num(h)} m`] },
            { value: v * t * t, why: "You left out the square root, so the time came out wrong.", mistake: "grows-evenly", work: [`2 × ${num(h)} / 9.8 = ${num(t * t)}`, `${v} × ${num(t * t)} = ${num(v * t * t)} m`] },
            { value: (h / g) * v, why: "Things don't fall at a steady 9.8 m/s. The speed grows from zero, so the height goes as the square of the time.", mistake: "grows-evenly", work: [`${num(h)} / 9.8 = ${num(h / g)} s`, `${v} × ${num(h / g)} = ${num((h / g) * v)} m`] },
          ],
          typed: { unit: "m", hint: "Start with the column for down. How long does it take to fall that far from rest? Then use that time in the column for across." },
          solution: [`Down: it starts with no speed downward and falls ${num(h)} m, so ${num(h)} = ½ × 9.8 × t².`, `t² = 2 × ${num(h)} / 9.8 = ${num(t * t)}, and t = ${num(t)} s.`, `Across: nothing pushes it in this direction, so it keeps its ${v} m/s.`, `In ${num(t)} s it moves ${v} × ${num(t)} = ${num(d)} m.`],
          sense: `If you just dropped it, it would take the same ${num(t)} seconds.`,
          proof: () => moving({ y: h, vx: v }, () => [0, -g], (b) => b.y <= 0, t / 5000).x,
        };
      }
      const vx = r.int(6, 24), vy = r.int(10, 30), t = r.pick([0.5, 1, 1.5, 2, 2.5, 3]), now = vy - g * t, v = Math.hypot(vx, now);
      if (vy * t - (g * t * t) / 2 < 1 || Math.abs(now) < 2) return null;
      const who = r.pick(PEOPLE);
      return {
        question: `${who} throws a ball that starts out at ${vx} m/s across and ${vy} m/s up. How fast is it moving ${num(t)} ${t === 1 ? "second" : "seconds"} later, while it's still flying? Ignore the air.`,
        right: { value: v, why: `Across it still has ${vx} m/s, and up it has ${vy} − 9.8 × ${num(t)} = ${num(now)} m/s. Together that makes ${num(v)} m/s.` },
        wrong: [
          { value: Math.hypot(vx, vy), why: "That's the speed at the start. Gravity has been changing the upward part ever since.", mistake: "one-part-only", work: [`√(${vx}² + ${vy}²) = ${num(Math.hypot(vx, vy))} m/s`] },
          { value: vx + Math.abs(now), why: "The two parts are at a right angle, so you can't just add them.", mistake: "arrows-as-numbers", work: [`${vx} + ${num(Math.abs(now))} = ${num(vx + Math.abs(now))} m/s`] },
          { value: Math.hypot(vx, vy + g * t), why: "You added what gravity does. But it pulls down, against the motion up.", mistake: "lost-direction", work: [`${vy} + 9.8 × ${num(t)} = ${num(vy + g * t)}`, `√(${vx}² + ${num(vy + g * t)}²) = ${num(Math.hypot(vx, vy + g * t))} m/s`] },
          { value: Math.abs(now), why: "That's only the part up and down. The ball is still moving across as well.", mistake: "stopped-early", work: [`${vy} − 9.8 × ${num(t)} = ${num(now)}`] },
        ],
        typed: { unit: "m/s", hint: "Make two columns. Which of the two parts does gravity change, and by how much each second?" },
        solution: [`Across: there's no force in this direction, so it still has ${vx} m/s.`, `Up: gravity takes away 9.8 m/s every second. After ${num(t)} s that's ${num(g * t)}, so ${vy} − ${num(g * t)} = ${num(now)} m/s is left.${now < 0 ? " The minus sign means it's already on its way down." : ""}`, `The two parts are at a right angle, so use Pythagoras: ${vx}² + ${num(Math.abs(now))}² = ${num(v * v)}.`, `The root is ${num(v)} m/s.`],
        sense: `It can't be less than ${vx} m/s, because the part across never changes.`,
        // Another way: energy. What it has gained in height is missing in the square of the speed.
        proof: () => { const b = moving({ vx, vy }, () => [0, -g], (q) => q.t > t - 0.00005, 0.0001); return Math.sqrt(vx * vx + vy * vy - 2 * g * b.y); },
      };
    },
  },
  {
    id: "share-of-a-pull", name: "The share of a slanted pull",
    spot: "A pull points along a slanted line and you need only the part of it across or up, or you have to read a formula with x / r in it.",
    teach: [
      "Imagine the Sun straight overhead. You hold up a stick and look at its shadow on the ground. If the stick is nearly level, the shadow is almost as long as the stick, and if you hold it upright there's hardly any shadow at all. The part of a pull along x works just like that shadow.",
      "To find how long it is, use the triangle you already have. If the line to the Sun goes 3 across and 4 up, it's 5 long, so its shadow is 3/5 of its length. A pull along that line has the same slant, so 3/5 of it goes across and 4/5 of it goes up. How strong the pull is makes no difference to the share.",
      "Then there's the sign. Gravity points from us toward the other body, so if that body is on our left, the part along x is to the left, which is minus. The x or x − u on top of the formula takes care of this for you, because it changes sign when you switch sides.",
    ],
    plan: [
      "Sketch where the two bodies are, and draw the pull as an arrow from the one you're looking at toward the other.",
      "Find the distance r with Pythagoras.",
      "The part along x is the whole pull times the distance across, divided by r. For y, use the distance up.",
      "Read the sign off your sketch, with right and up as plus.",
      "If there are several bodies, add all the x parts together, and then all the y parts.",
    ],
    say: {
      ask: "Why is there an r³ in the formula for the pull along x, if gravity falls off as 1 / r²?",
      points: ["The whole pull goes as 1 / r²", "Only a share of it points along x", "That share is x / r", "Multiply them and you get x / r³, which still falls off as 1 / r² when x and r grow together"],
      model: "The whole pull does fall off as 1 / r². But only part of it points along x, and that part is the share x over r. Multiply the two and you get x over r³. That doesn't mean it falls off faster. If I go twice as far out in the same direction, x doubles too, and the pull is a quarter, just as before.",
    },
    step: "Now the planets",
    make: (r, level): Made | null => {
      if (level === 1) {
        const [x, y, c] = r.pick(TRIPLES.filter((t) => Number.isInteger(t[2]))), k = r.pick([1, 2, 3, 4, 5, 10, 20]), P = c * k, up = r.chance(0.4);
        if (P > 400 || P < 10) return null;
        const part = (up ? y : x) * k, other = (up ? x : y) * k;
        const [story, ahead] = r.pick([["A rope pulls a sled", "ahead"], ["A kite pulls on your hand", "ahead"], ["A cable from a mast pulls on its anchor in the ground. From there it runs", "across"], ["A child pulls a toy wagon by a string. The string goes", "ahead"]] as const);
        return {
          question: `${story}${story.endsWith("runs") || story.endsWith("goes") ? "" : " along a line that goes"} ${x} meters ${ahead} for every ${y} meters up. It pulls with ${P} N. How large is the part of the pull that points ${up ? "straight up" : `level, straight ${ahead}`}?`,
          right: { value: part, why: `For ${up ? y : x} meters ${up ? "up" : ahead}, the slanted line is ${c} meters long. So it's ${up ? y : x}/${c} of ${P} N.` },
          wrong: [
            { value: other, why: `That's the part that points ${up ? ahead : "up"}. For this one, the ${up ? y : x} goes on top.`, mistake: "wrong-share", work: [`${P} × ${up ? x : y} / ${c} = ${num(other)} N`] },
            { value: P, why: "That's the whole pull along the slanted line. Only part of it points the way the question asks.", mistake: "one-part-only", work: [`All ${P} N point that way.`] },
            { value: (P * (up ? y : x)) / (x + y), why: `You divided by ${x} + ${y}. But by Pythagoras the line itself is only ${c} long.`, mistake: "arrows-as-numbers", work: [`${x} + ${y} = ${x + y}`, `${P} × ${up ? y : x} / ${x + y} = ${num((P * (up ? y : x)) / (x + y))} N`] },
            { value: (P * c) / (up ? y : x), why: "The fraction is upside down. A part can't be larger than the whole.", mistake: "upside-down", work: [`${P} × ${c} / ${up ? y : x} = ${num((P * c) / (up ? y : x))} N`] },
          ],
          typed: { unit: "N", hint: `How long is a line that goes ${x} across and ${y} up? And what share of that points the way you want?` },
          solution: [`A line that goes ${x} across and ${y} up is √(${x}² + ${y}²) = ${c} long.`, `The pull has the same slant, so ${up ? y : x}/${c} of it points ${up ? "up" : ahead}.`, `${P} × ${up ? y : x} / ${c} = ${num(part)} N.`],
          sense: `It's less than ${P} N, and by Pythagoras the two parts, ${num(part)} and ${num(other)} N, give ${P} N again.`,
          proof: () => P * (up ? Math.sin(Math.atan2(y, x)) : Math.cos(Math.atan2(y, x))),
        };
      }
      if (level === 2) {
        const [a, b, c] = r.pick(TRIPLES.filter((t) => Number.isInteger(t[2]) && t[2] < 20)), k = r.pick([1, 2, 3, 4]), x = a * r.sign(), y = b * r.sign(), A = c * k, along = r.pick(["x", "y"] as const);
        const mine = along === "x" ? x : y, other = along === "x" ? y : x, value = -mine * k;
        const side = along === "x" ? (x > 0 ? "right" : "left") : y > 0 ? "above" : "below", toward = value > 0 ? "plus" : "minus";
        return {
          question: `The Sun is at the center, and a planet is at x = ${num(x)}, y = ${num(y)}, all in the same unit. The Sun gives it an acceleration of ${A} mm/s². What is the part of that along ${along}, with its sign?`,
          right: { text: `${num(value)} mm/s²`, value, why: `The distance is ${c}, and ${Math.abs(mine)}/${c} of ${A} is ${Math.abs(value)}. The pull points back toward the Sun, so the sign is ${toward}.` },
          wrong: [
            { text: `${num(-value)} mm/s²`, value: -value, why: `The size is right. But the planet is ${side === "right" || side === "left" ? `to the ${side} of` : side} the Sun, and gravity pulls it back.`, mistake: "lost-direction", work: [`${A} × ${num(mine)} / ${c} = ${num(-value)}`] },
            { text: `${num(-other * k)} mm/s²`, value: -other * k, why: `That's the part along ${along === "x" ? "y" : "x"}. For ${along}, the planet's ${along} goes on top.`, mistake: "wrong-share", work: [`−${A} × ${other < 0 ? `(${num(other)})` : other} / ${c} = ${num(-other * k)}`] },
            { text: `${num(Math.sign(value) * A)} mm/s²`, value: Math.sign(value) * A, why: `That's the whole pull. Only ${Math.abs(mine)}/${c} of it points along ${along}.`, mistake: "one-part-only", work: [`All ${A} along ${along}`] },
          ],
          solution: [`The distance to the Sun is √(${Math.abs(x)}² + ${Math.abs(y)}²) = ${c}.`, `The share along ${along} is ${Math.abs(mine)}/${c}, so its size is ${A} × ${Math.abs(mine)} / ${c} = ${Math.abs(value)} mm/s².`, `Now the sign. The planet is ${side === "right" || side === "left" ? `to the ${side} of` : side} the Sun, and the pull points toward the Sun. Along ${along} that's ${toward}.`, `So the part is ${num(value)} mm/s². The formula −G M ${along} / r³ gives you the same sign by itself.`],
          sense: "If the planet were on the other side of the Sun, the sign would flip.",
          proof: () => -A * slope(along === "x" ? (q) => Math.hypot(q, y) : (q) => Math.hypot(x, q), mine),
        };
      }
      const [y, one, two] = r.pick([[12, [5, 13], [9, 15]], [12, [9, 15], [16, 20]], [12, [5, 13], [16, 20]], [8, [6, 10], [15, 17]], [15, [8, 17], [20, 25]], [4, [3, 5], [3, 5]], [24, [7, 25], [10, 26]], [24, [10, 26], [18, 30]]] as const);
      const [near, far] = r.chance(0.5) ? [one, two] : [two, one], k1 = r.int(1, 5), k2 = r.int(1, 5), sameSide = r.chance(0.35);
      // The Sun is at 0, our planet at x, the other one at u.
      const x = near[0], u = sameSide ? x - far[0] : x + far[0], A = near[1] * k1, B = far[1] * k2, sun = -x * k1, planet = (u > x ? 1 : -1) * far[0] * k2, sum = sun + planet;
      if (sum === 0 || u === 0) return null;
      return {
        question: `A planet is at x = ${x}, y = ${y}. A star at x = 0, y = 0 gives it an acceleration of ${A} units, and a second star at x = ${num(u)}, y = 0 gives it ${B} units. What is the total along x, with its sign?`,
        right: { text: `${num(sum)} units`, value: sum, why: `The first star gives ${num(sun)} and the second ${num(planet)}. Each one pulls toward itself, and along x they add up to ${num(sum)}.` },
        wrong: [
          { text: `${num(sun - planet)} units`, value: sun - planet, why: `The second star is to the ${u > x ? "right" : "left"} of the planet, so its part is ${planet > 0 ? "plus" : "minus"}. You gave it the other sign.`, mistake: "sign-in-front", work: [`x − u is ${x} − ${u < 0 ? `(${num(u)})` : u} = ${num(x - u)}`, `${num(sun)} ${-planet < 0 ? "−" : "+"} ${Math.abs(planet)} = ${num(sun - planet)}`] },
          { text: `${num(-sum)} units`, value: -sum, why: "All the signs are flipped. The pull goes from the planet toward the star, not away from it.", mistake: "lost-direction", work: [`${num(-sun)} ${-planet < 0 ? "−" : "+"} ${Math.abs(planet)} = ${num(-sum)}`] },
          { text: `${num((u > x ? 1 : -1) * B - A)} units`, value: (u > x ? 1 : -1) * B - A, why: "You used the whole pulls. But both of them also point down, and only a share of each is along x.", mistake: "one-part-only", work: [`−${A} ${u > x ? "+" : "−"} ${B} = ${num((u > x ? 1 : -1) * B - A)}`] },
          { text: `${num(-y * k1 + (u > x ? 1 : -1) * y * k2)} units`, value: -y * k1 + (u > x ? 1 : -1) * y * k2, why: "You took the shares with y on top. Those are for the part up and down.", mistake: "wrong-share", work: [`${A} × ${y} / ${near[1]} = ${y * k1}`, `${B} × ${y} / ${far[1]} = ${y * k2}`] },
        ],
        solution: [
          `First star: the distance is √(${x}² + ${y}²) = ${near[1]}. The share along x is ${x}/${near[1]}, which gives ${A} × ${x} / ${near[1]} = ${x * k1}. The star is to the left, so that's ${num(sun)}.`,
          `Second star: it's ${far[0]} ${u > x ? "to the right" : "to the left"} of the planet, so the distance is √(${far[0]}² + ${y}²) = ${far[1]}.`,
          `Its share along x is ${far[0]}/${far[1]}, which gives ${B} × ${far[0]} / ${far[1]} = ${far[0] * k2}. It's to the ${u > x ? "right" : "left"}, so that's ${num(planet)}.`,
          `Add the parts along x with their signs: ${num(sun)} ${planet < 0 ? "−" : "+"} ${Math.abs(planet)} = ${num(sum)}.`,
        ],
        sense: `The total is ${sum < 0 ? "negative" : "positive"}, so overall the planet is pulled to the ${sum < 0 ? "left" : "right"}.`,
        proof: () => -A * slope((q) => Math.hypot(q, y), x) - B * slope((q) => Math.hypot(q - u, y), x),
      };
    },
  },
  {
    id: "small-steps", name: "The next moment from this one",
    spot: "You know where something is and how it's moving now, and the question asks for a moment later, or how small the steps have to be.",
    teach: [
      "Think of a flip book, where each page shows the thing a little farther along. To draw the next page, all you need is this page and the law. The position changes by velocity times the short time, and the velocity changes by acceleration times the short time. The force rule gives you the acceleration at the new place, and then you turn the page.",
      "It works like money. Say you have 100 dollars and earn 20 an hour. After half an hour you have 100 + 20 × 0.5 = 110, the old amount plus the rate times the time.",
      "No page is ever quite right, because we treat the velocity as steady during a step, and really it changes a little. If you use the velocity from the middle of the step, the error goes as the square of the step. Half the step leaves a quarter of the error, and a tenth of the step leaves a hundredth.",
    ],
    see: {
      demo: { plot: "smallsteps" },
      guess: "Look at the way that uses velocities from the middle, and read off its error after 1 second with 10 steps per second. If you take 20 steps instead, will the error be half as large?",
      saw: "It drops from about 1.5 mm to about 0.4 mm, so twice as many steps leave a quarter of the error, not half. The plain way, with the velocity from the start of each step, only gets about twice as good.",
    },
    plan: [
      "Write down what you know now: the position, the velocity and the length of the step.",
      "If the question asks for the velocity, get the acceleration from the force rule at the position you have now.",
      "New = old + rate × time. Fill in all three.",
      "If it asks how many steps, find how many times smaller the error has to be, and take the square root. You need that many times as many steps.",
    ],
    say: {
      ask: "How can a computer know where a planet will be next year, if nobody gave it a formula for the orbit?",
      points: ["It knows where the planet is now and how fast it's moving", "The law of gravity gives the acceleration at that place", "That gives it the position and velocity a moment later", "It repeats this many times, in small steps"],
      model: "It starts from where the planet is now and how it's moving. The law of gravity gives the acceleration at that place, and from that the computer works out the position and velocity a short moment later. Then it does the same thing again from there, millions of times. The smaller the steps, the better the result.",
    },
    step: "The law as a recipe",
    make: (r, level): Made | null => {
      if (level === 1) {
        const x = round(r.int(2, 60) / 10, 3), v = r.pick([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 8]), dt = r.pick([0.01, 0.02, 0.05, 0.1, 0.2]), step = v * dt, next = x + step;
        if (next <= 0.05 || Math.abs(step) < 0.07 * x) return null;
        const thing = r.pick(["block on a spring", "marble on a track", "toy train", "glider on an air track", "drop of water on a wire"]);
        return {
          question: `A ${thing} is at ${num(x)} m and moving at ${num(v)} m/s${v < 0 ? ", so back toward zero" : ""}. Roughly where is it ${dt} seconds later?`,
          right: { value: next, why: `In ${dt} s it moves ${num(v)} × ${dt} = ${num(step)} m, so it ends up at ${num(x)} ${v < 0 ? "−" : "+"} ${num(Math.abs(step))} = ${num(next)} m.` },
          wrong: [
            { value: Math.abs(step), why: `${num(Math.abs(step))} m is how far it moves in this step. Before that it was already at ${num(x)} m.`, mistake: "only-the-change", work: [`${num(Math.abs(v))} × ${dt} = ${num(Math.abs(step))} m`] },
            { value: x + v, why: `That's a whole second of motion, but the step lasts only ${dt} seconds.`, mistake: "one-part-only", work: [`${num(x)} ${v < 0 ? "−" : "+"} ${Math.abs(v)} = ${num(x + v)} m`] },
            { value: x - step, why: `It's moving ${v < 0 ? "back toward zero" : "away from zero"}, so you have to ${v < 0 ? "subtract" : "add"} the step.`, mistake: "lost-direction", work: [`${num(x)} ${v < 0 ? "+" : "−"} ${num(Math.abs(step))} = ${num(x - step)} m`] },
          ],
          typed: { unit: "m", hint: "New position = old position + velocity × time." },
          solution: [`In ${dt} seconds at ${num(v)} m/s it moves ${num(v)} × ${dt} = ${num(step)} m.`, `It was at ${num(x)} m, so now it's at ${num(x)} ${v < 0 ? "−" : "+"} ${num(Math.abs(step))} = ${num(next)} m.`],
          sense: "In such a short time it can't have gone far.",
          proof: () => { let at = x; for (let i = 0; i < 1000; i++) at += (v * dt) / 1000; return at; },
        };
      }
      if (level === 2) {
        const k = r.pick([2, 4, 5, 8, 10, 20]), x = r.pick([-0.5, -0.4, -0.3, -0.2, 0.2, 0.25, 0.3, 0.4, 0.5]), dt = r.pick([0.05, 0.1]), v = r.pick([-1.2, -0.9, -0.6, -0.4, 0.4, 0.6, 0.9, 1.2]), a = -k * x, change = a * dt, next = v + change;
        if (Math.abs(next) < 0.08 || Math.abs(change) < 0.04) return null;
        const sign = (n: number) => (n < 0 ? "−" : "+");
        return {
          question: `A block on a spring follows a = −${k} x, in meters and seconds. Right now it's at x = ${num(x)} m, and half a step ago its velocity was ${num(v)} m/s. What is its velocity half a step from now, if a step is ${dt} s?`,
          right: { text: `${num(next)} m/s`, value: next, why: `Here a = −${k} × ${x < 0 ? `(${num(x)})` : x} = ${num(a)} m/s². In one step the velocity changes by ${num(a)} × ${dt} = ${num(change)}, which makes it ${num(next)} m/s.` },
          wrong: [
            { text: `${num(v - change)} m/s`, value: v - change, why: `The acceleration got the wrong sign. At x = ${num(x)} the spring pulls ${x > 0 ? "back, toward minus" : "forward, toward plus"}.`, mistake: "lost-direction", work: [`a = ${num(-a)}`, `${num(v)} ${sign(-change)} ${num(Math.abs(change))} = ${num(v - change)} m/s`] },
            { text: `${num(change)} m/s`, value: change, why: `That's only the change during this step. The block was already moving at ${num(v)} m/s.`, mistake: "only-the-change", work: [`${num(a)} × ${dt} = ${num(change)}`] },
            { text: `${num(v + a)} m/s`, value: v + a, why: `You let the acceleration act for a whole second, but the step is only ${dt} s long.`, mistake: "one-part-only", work: [`${num(v)} ${sign(a)} ${num(Math.abs(a))} = ${num(v + a)} m/s`] },
          ],
          solution: [`From half a step ago to half a step from now is one whole step, ${dt} s.`, `The force rule gives the acceleration where the block is now: a = −${k} × ${x < 0 ? `(${num(x)})` : x} = ${num(a)} m/s².`, `In ${dt} s that changes the velocity by ${num(a)} × ${dt} = ${num(change)} m/s.`, `New = old + change: ${num(v)} ${sign(change)} ${num(Math.abs(change))} = ${num(next)} m/s.`],
          sense: `The spring pulls toward x = 0, so the velocity has to shift toward ${x > 0 ? "minus" : "plus"}, and it does.`,
          // Another way: give the block 3 kg, and follow its momentum under the force of the spring.
          proof: () => { let p = 3 * v; for (let i = 0; i < 100; i++) p += (-3 * k * x * dt) / 100; return p / 3; },
        };
      }
      const k = r.pick([2, 3, 4, 5, 10, 20]), n = r.pick([20, 40, 50, 60, 100, 120, 200]), first = r.pick([0.4, 0.8, 2, 3, 4, 5]), thing = r.pick(["one orbit of a planet", "ten swings of a pendulum", "one second of a bouncing spring", "the flight of a space probe"]);
      /** How the error of the middle way really shrinks, measured on a spring. */
      const error = (steps: number) => Math.abs(moving({ x: 1 }, (b) => [-b.x, 0], (b) => b.t > 1 - 0.5 / steps, 1 / steps).x - Math.cos(1));
      const measured = () => error(30) / error(30 * k);
      if (r.chance(0.5)) return {
        question: `A computer works out ${thing} in ${n} steps, using the velocities from the middle of each step. The result is off by ${first} mm, but you'll accept only ${num(first / (k * k))} mm. How many steps does it need?`,
        right: { value: n * k, why: `The error has to be ${k * k} times smaller, and √${k * k} = ${k}, so ${k} times as many steps will do.` },
        wrong: [
          { value: n * k * k, why: `You let the error shrink evenly with the step. It shrinks as the square, so far fewer steps are enough.`, mistake: "grows-evenly", work: [`${num(first)} / ${num(first / (k * k))} = ${k * k}`, `${n} × ${k * k} = ${num(n * k * k)}`] },
          { value: k, why: `${k} is how many times as many steps it needs. The question asks for the number of steps.`, mistake: "stopped-early", work: [`√${k * k} = ${k}`] },
          { value: n / k, why: "Fewer steps are longer steps, and those make the error larger.", mistake: "upside-down", work: [`${n} / ${k} = ${num(n / k)}`] },
        ],
        typed: { unit: "steps", hint: "How many times smaller does the error have to be? It goes as the square of the step." },
        solution: [`The error has to become ${num(first)} / ${num(first / (k * k))} = ${k * k} times smaller.`, `With velocities from the middle, the error goes as the square of the step, so the step has to be √${k * k} = ${k} times smaller.`, `That takes ${k} times as many steps: ${n} × ${k} = ${num(n * k)}.`],
        sense: "The square is on your side here, because the error shrinks much faster than the work grows.",
        proof: () => n * Math.sqrt(measured()),
      };
      return {
        question: `A computer works out ${thing} in ${n} steps, using the velocities from the middle of each step, and it's off by ${first} mm. How far off is it with ${num(n * k)} steps?`,
        right: { value: first / (k * k), why: `Each step is ${k} times smaller, so the error is ${k} × ${k} = ${k * k} times smaller.` },
        wrong: [
          { value: first / k, why: `You let the error shrink evenly. With velocities from the middle, it shrinks as the square of the step.`, mistake: "grows-evenly", work: [`${num(first)} / ${k} = ${num(first / k)} mm`] },
          { value: first * k, why: "Smaller steps make the result better, not worse.", mistake: "upside-down", work: [`${num(first)} × ${k} = ${num(first * k)} mm`] },
          { value: first, why: "The number of steps does matter. The steps only approximate the true motion, and smaller ones follow it more closely.", mistake: "one-part-only" },
        ],
        typed: { unit: "mm", hint: "How many times smaller is each step now? The error goes as the square of that." },
        solution: [`${num(n * k)} steps is ${k} times as many as ${n}, so each step is ${k} times smaller.`, `With velocities from the middle, the error goes as the square of the step: ${k} × ${k} = ${k * k}.`, `${num(first)} / ${k * k} = ${num(first / (k * k))} mm.`],
        sense: "Compare that with the graph in the lesson: 1.5 mm with 10 steps per second, and 0.4 mm with 20.",
        proof: () => first / measured(),
      };
    },
  },
  {
    id: "orbit-shape", name: "How large an orbit is and how long it takes",
    spot: "The question is about the time for one orbit, its nearest and farthest distance, or the speed at which something starts.",
    teach: [
      "There are two reasons why a wide orbit takes so long. The path is longer, and the pull is weaker out there, so the planet also has to move more slowly to stay on it. Together they give Kepler's rule: in years and Earth distances, the square of the time is the cube of the distance. An orbit 4 times as wide takes 8 years, because 4 × 4 × 4 = 64 and 8 × 8 = 64.",
      "For a long thin orbit, the distance to use is a, the average of the nearest and the farthest. A comet and a planet with the same a take exactly the same time, no matter how different their paths look.",
      "How wide an orbit gets depends on how fast the planet starts. Start it at right angles to the line to the Sun, at circle speed, and it stays on a circle. Start it a little faster, and the far end moves out by a lot. At 1.41 times the circle speed it never comes back.",
    ],
    see: {
      demo: { module: "orbit", params: { speed: 32.8, distance: 1 }, sliders: ["speed", "distance"] },
      guess: "A planet at the Earth's distance needs 29.8 km/s for a circle. This one starts at 32.8 km/s, a tenth faster. Will it get a tenth farther out, or more than that?",
      saw: "It gets out to about 1.5 Earth distances, half as far again. Try 36 km/s, and it goes out to nearly 3. Close to the Sun, a little more speed makes a much larger orbit.",
    },
    plan: [
      "Is it a circle, or are there two distances? If there are two, average them first. That's a.",
      "For the time use T² = a³, in years and Earth distances. The quickest way is a × √a.",
      "For the far end, take the starting speed in circle speeds and square it. That's D.",
      "Then e = D − 1, and the other end is at D / (1 − e), in starting distances.",
      "Check that a larger orbit takes longer, and by more than the distance alone.",
    ],
    say: {
      ask: "Jupiter is 5 times as far from the Sun as we are. Why does it need 12 years for one orbit, and not 5?",
      points: ["Its orbit is about 5 times as long", "The Sun's pull is weaker out there", "So it also moves more slowly, about half as fast as the Earth", "A longer path and a slower planet together make about 12"],
      model: "Its orbit is about 5 times as long as ours. If it moved as fast as we do, that would take 5 years. But the Sun pulls much more weakly out there, so Jupiter moves less than half as fast as the Earth. Five times the distance at less than half the speed takes about 12 years.",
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
          question: `${thing} circles the Sun at ${num(a)} times the Earth's distance. How many years does one orbit take?`,
          right: { value: T, why: `T² = a³, so T = ${num(a)} × √${num(a)} = ${num(a)} × ${num(Math.sqrt(a))} = ${num(T)} years.` },
          wrong: [
            { value: a, why: `You let the time grow evenly with the distance. But the length of the orbit isn't all that's different. The speed is too.`, mistake: "grows-evenly", work: [`${num(a)} times the distance, ${num(a)} times the time`] },
            { value: a * a, why: "The time doesn't go as the square of the distance. It goes as the distance times its root.", mistake: "grows-evenly", work: [`${num(a)}² = ${num(a * a)}`] },
            { value: a ** 3, why: `That's a³, which is the square of the time. You still have to take the root.`, mistake: "stopped-early", work: [`${num(a)}³ = ${num(a ** 3)}`] },
            { value: Math.cbrt(a * a), why: "You swapped the powers. The time is squared, and the distance is cubed.", mistake: "upside-down", work: [`T³ = ${num(a)}²`, `T = ${num(Math.cbrt(a * a))}`] },
          ],
          typed: { unit: "years", hint: "In years and Earth distances, T² = a³. That's the same as T = a × √a." },
          solution: ["Count in years and Earth distances. Then T² = a³.", `The root of a³ is a × √a: ${num(a)} × ${num(Math.sqrt(a))} = ${num(T)} years.`],
          sense: a > 1 ? "It's farther out than the Earth, so it takes longer than a year, and by more than the distance alone would suggest." : "It's closer in than the Earth, so it takes less than a year.",
          proof: () => around(a, a),
        };
        return {
          question: `${thing} circles the Sun once in ${num(T)} years. How many Earth distances is it from the Sun?`,
          right: { value: a, why: `a³ = T² = ${num(T * T, 4)}, and the cube root of that is ${num(a)}.` },
          wrong: [
            { value: T, why: "You let the distance grow evenly with the time. But wider orbits are also slower, so the distance changes less than the time does.", mistake: "grows-evenly", work: [`${num(T)} years, ${num(T)} Earth distances`] },
            { value: T * Math.sqrt(T), why: "You turned the rule around. It's the distance that's cubed, not the time.", mistake: "upside-down", work: [`a = ${num(T)} × √${num(T)} = ${num(T * Math.sqrt(T))}`] },
            { value: T * T, why: `That's T², which is the cube of the distance. You still have to take the cube root.`, mistake: "stopped-early", work: [`${num(T)}² = ${num(T * T)}`] },
          ],
          typed: { unit: "× the Earth's distance", hint: "In years and Earth distances, a³ = T². Which number has that as its cube?" },
          solution: [`In years and Earth distances a³ = T² = ${num(T)}² = ${num(T * T, 4)}.`, `The cube root is ${num(a)}, because ${num(a)} × ${num(a)} × ${num(a)} = ${num(a ** 3, 4)}.`],
          sense: a > 1 ? "It takes more than a year, so it has to be farther out than the Earth." : "It takes less than a year, so it has to be closer in than the Earth.",
          proof: () => solve((q) => around(q, q) - T, 0.05, 60),
        };
      }
      if (level === 2) {
        const a = r.pick([1.44, 2.25, 4, 6.25, 9, 16]), near = round(a * r.pick([0.1, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6]), 3), far = round(2 * a - near, 5), T = a * Math.sqrt(a), thing = r.pick(["A comet", "A space probe", "An asteroid", "A small icy body"]);
        if (near < 0.3) return null;
        return {
          question: `${thing} comes as near to the Sun as ${num(near)} Earth distances and goes out as far as ${num(far, 4)}. How many years does one orbit take?`,
          right: { value: T, why: `The average distance is a = (${num(near)} + ${num(far, 4)}) / 2 = ${num(a)}, and ${num(a)} × √${num(a)} = ${num(T)} years.` },
          wrong: [
            { value: far * Math.sqrt(far), why: "You used only the farthest distance, but it's only out there for part of the trip.", mistake: "one-end-only", work: [`${num(far, 4)} × √${num(far, 4)} = ${num(far * Math.sqrt(far))} years`] },
            { value: a, why: `${num(a)} is the average distance, not the time. Put it into T² = a³.`, mistake: "stopped-early", work: [`(${num(near)} + ${num(far, 4)}) / 2 = ${num(a)}`] },
            { value: 2 * a * Math.sqrt(2 * a), why: "You added the two distances but didn't take half.", mistake: "one-end-only", work: [`${num(near)} + ${num(far, 4)} = ${num(2 * a)}`, `${num(2 * a)} × √${num(2 * a)} = ${num(2 * a * Math.sqrt(2 * a))} years`] },
            { value: near * Math.sqrt(near), why: "You used only the nearest distance, but that's where it moves fastest and spends the least time.", mistake: "one-end-only", work: [`${num(near)} × √${num(near)} = ${num(near * Math.sqrt(near))} years`] },
          ],
          typed: { unit: "years", hint: "First find a, the average of the nearest and the farthest distance. Then use T² = a³." },
          solution: ["The orbit isn't a circle, so the distance to use is a, the average of the two ends.", `a = (${num(near)} + ${num(far, 4)}) / 2 = ${num(a)}.`, `In years and Earth distances T² = a³, so T = a × √a = ${num(a)} × ${num(Math.sqrt(a))} = ${num(T)} years.`],
          sense: `A planet on a circle at ${num(a)} Earth distances takes just as long.`,
          proof: () => around(near, a),
        };
      }
      const s = r.int(0, 1) ? r.int(104, 134) / 100 : r.int(70, 95) / 100, D = s * s, e = D - 1, end = D / (1 - e), out = s > 1;
      const thing = r.pick(["A planet", "A space probe", "A small icy body", "A rock"]);
      return {
        question: `${thing} starts at right angles to the line to its star, at ${num(s)} times the speed for a circle there. How far from the star is the other end of its orbit? Count in starting distances.`,
        right: { value: end, why: `D = ${num(s)}² = ${num(D, 4)}, so e = D − 1 = ${num(e, 4)}. At the other end r = D / (1 − e) = ${num(end)}.` },
        wrong: [
          { value: s, why: `The other end doesn't move ${out ? "out" : "in"} evenly with the speed. It moves much more than that.`, mistake: "grows-evenly", work: [`${num(s)} times the speed, ${num(s)} times the distance`] },
          { value: D, why: `${num(D, 4)} is D. You still have to find e from it, and then the distance at the other end.`, mistake: "stopped-early", work: [`${num(s)}² = ${num(D, 4)}`] },
          { value: 1 / (2 - D), why: "That's a, the average of the two ends. The question asks for the other end itself.", mistake: "one-end-only", work: [`a = ${num(1 / (2 - D))}`] },
          { value: D / (1 + e), why: "That brings you back to the start. At the other end x is on the opposite side, so the sign of e flips.", mistake: "lost-direction", work: [`${num(D, 4)} / (1 ${e < 0 ? "−" : "+"} ${num(Math.abs(e), 4)}) = 1`] },
        ],
        typed: { unit: "× the starting distance", hint: "Take G M = 1 and r = 1 at the start. Then D is the square of the speed, and r + e x = D gives you e. At the other end x is −r." },
        solution: [
          `Take the starting distance as 1 and the circle speed as 1. Then h = 1 × ${num(s)}, and D = h² = ${num(D, 4)}.`,
          `At the start x = r = 1, so r + e x = D becomes 1 + e = ${num(D, 4)}, and e = ${num(e, 4)}.`,
          `The other end is on the opposite side, where x = −r. There r − e r = D, so r = D / (1 − e).`,
          `r = ${num(D, 4)} / ${num(1 - e, 4)} = ${num(end)} starting distances.`,
        ],
        sense: out ? "It started faster than a circle needs, so the other end has to be farther out, and it is." : "It started slower than a circle needs, so the other end has to be closer in, and it is.",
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
      solution: ["Look at the spacecraft by itself and ask what acts on it. The engine is off, there's no air, and the stars are too far away for their pull to matter.", "So the total force is practically zero.", "Without a force, neither its speed nor its direction changes. It just keeps going."],
      sense: "Probes that left the planets behind decades ago are still on their way.",
    },
    // What force gives a 4 kg box an acceleration of 3 m/s²?
    "1bsyysa": {
      idea: "total-force", level: 1,
      typed: [
        { value: 39.2, why: "That's the weight of the box, 4 × 9.8. It tells you how hard gravity pulls, not what it takes to speed the box up at 3 m/s².", mistake: "mass-is-weight", work: ["4 × 9.8 = 39.2 N"] },
        { value: 4 / 3, why: "You divided the mass by the acceleration. But a larger acceleration takes more force, not less.", mistake: "upside-down", work: ["4 / 3 = 1.33"] },
        { value: 0.75, why: "You divided the acceleration by the mass. But a larger mass takes more force, not less.", mistake: "upside-down", work: ["3 / 4 = 0.75"] },
        { value: 117.6, why: "You turned the 4 kg into newtons first. In F = m a the kilograms go in as they are.", mistake: "mass-is-weight", work: ["4 × 9.8 = 39.2", "39.2 × 3 = 117.6"] },
      ],
      solution: ["One newton gives 1 kg an acceleration of 1 m/s², so for 3 m/s² each kilogram needs 3 N.", "There are 4 kilograms, so that's 4 × 3 = 12 N."],
      sense: "That's about the weight of a big bottle of water, and on a smooth floor a push like that gets a 4 kg box going nicely.",
    },
    // A 1,200 kg car at 20 m/s brakes evenly to a stop in 5 seconds.
    wdma6w: {
      idea: "momentum-rate", level: 2,
      typed: [
        { value: 24000, why: "24,000 is the car's momentum. The force is how much of it goes each second, so divide by the 5 seconds.", mistake: "stopped-early", work: ["1,200 × 20 = 24,000"] },
        { value: 120000, why: "You multiplied by the 5 seconds. But taking longer to stop has to mean a gentler force.", mistake: "upside-down", work: ["1,200 × 20 × 5 = 120,000"] },
        { value: 11760, why: "That's the car's weight. The road holds it up, so it has nothing to do with the braking.", mistake: "mass-is-weight", work: ["1,200 × 9.8 = 11,760 N"] },
        { value: 300, why: "You found that the car loses 4 m/s every second, but then you divided by it. Harder braking takes more force, so multiply.", mistake: "one-part-only", work: ["20 / 5 = 4 m/s²", "1,200 / 4 = 300"] },
      ],
      solution: ["The car starts with a momentum of 1,200 × 20 = 24,000 kg·m/s and ends with none.", "All of it goes in 5 seconds, so 24,000 / 5 = 4,800 goes each second.", "Momentum per second is force, so that's 4,800 N, against the motion.", "You can check it with the acceleration. The car loses 20 m/s in 5 s, which is 4 m/s every second, and 1,200 × 4 = 4,800 N."],
      sense: "That's well below the car's weight, 11,760 N. It's a normal stop, without squealing tires.",
    },
    // In a space station you have two closed boxes that look the same.
    "1egbron": {
      idea: "mass-not-weight", level: 2, options: [{ mistake: "mass-is-weight" }, { mistake: "only-the-pull" }, null],
      solution: ["To weigh something, you need it to press down. Here everything is falling around the Earth together, so nothing presses on anything.", "But the lead still has much more mass than the foam, and mass resists every change in motion.", "So change the motion. Shake both boxes, and the one that's harder to get going and harder to stop is the lead."],
      sense: "You do the same thing at home when you give a closed box a shove along the floor to feel whether it's full.",
    },
    // A puck slides east over smooth ice at 4 m/s.
    roii6o: {
      idea: "across-and-up", level: 1,
      typed: [
        { value: 7, why: "You added the two as if they pointed the same way, but they're at a right angle.", mistake: "arrows-as-numbers", work: ["4 + 3 = 7 m/s"] },
        { value: 4, why: "That's only the eastward part. It's still there, but now there's a northward part too.", mistake: "one-part-only", work: ["The puck still has its 4 m/s."] },
        { value: 1, why: "You subtracted one from the other. That would be right if the push had been straight against the motion.", mistake: "arrows-as-numbers", work: ["4 − 3 = 1 m/s"] },
        { value: 25, why: "25 is the square of the speed. You still have to take the root.", mistake: "stopped-early", work: ["4² + 3² = 25"] },
      ],
      solution: ["The push is to the north, so it only changes the motion to the north. Eastward the puck still has 4 m/s.", "Now it has 4 m/s east and 3 m/s north, and those are at a right angle.", "The speed is the long side of that triangle: 4² + 3² = 25, and √25 = 5 m/s."],
      sense: "It's more than 4, because something was added, and less than 7, because that something didn't point the same way.",
    },
    // A satellite circles the Earth at a perfectly steady speed.
    sjbbbu: {
      idea: "motion-goes-on", level: 2, options: [null, { mistake: "steady-means-no-force" }, { mistake: "steady-means-no-force" }],
      solution: ["Without any force the satellite would fly off in a straight line.", "It doesn't. Its direction keeps changing, and that's a change of velocity, even at a steady speed.", "So there's an overall force, and it points the way the path bends, toward the Earth. That force is gravity, and nothing balances it."],
      sense: "If you could switch gravity off, the satellite would leave in a straight line, like a stone from a sling.",
    },
    // The Earth pulls ten times as hard on a 10 kg rock as on a 1 kg rock.
    "14motzw": {
      idea: "mass-not-weight", level: 2, options: [{ mistake: "mass-is-weight" }, null, { mistake: "only-the-pull" }],
      solution: ["The pull is m g, so it's ten times as large on the 10 kg rock.", "But acceleration is force divided by mass, and the mass is ten times as large too.", "10 / 10 = 1. The mass cancels, and both fall at 9.8 m/s²."],
      sense: "Think of the large rock as ten small ones side by side. Why would they fall faster just because they're touching?",
    },
    // You ride up in an elevator at a steady speed.
    "11xvi1u": {
      idea: "total-force", level: 2, options: [{ mistake: "force-goes-with-speed" }, { mistake: "force-goes-with-speed" }, null],
      solution: ["Two forces act on you, your weight down and the floor's push up.", "You're moving in a straight line at a steady speed, so your velocity isn't changing, and the total has to be zero.", "So the two are exactly equal, and it makes no difference that you're going up."],
      sense: "In the middle of a long ride you can't feel whether you're going up, going down or standing still.",
    },
    // You push a 10 kg box across the floor with 50 N.
    "1ulbq0p": {
      idea: "total-force", level: 2,
      typed: [
        { value: 5, why: "You used only your own push. That would be right if there were no friction.", mistake: "one-part-only", work: ["50 / 10 = 5 m/s²"] },
        { value: 7, why: "You added the friction to your push. It points the other way, so you have to subtract it.", mistake: "lost-direction", work: ["50 + 20 = 70 N", "70 / 10 = 7 m/s²"] },
        { value: 30, why: "30 N is the total force. There's one step left: divide it among the 10 kilograms.", mistake: "stopped-early", work: ["50 − 20 = 30"] },
        { value: 2, why: "You used only the friction. It holds the box back, but what speeds the box up is your push minus the friction.", mistake: "one-part-only", work: ["20 / 10 = 2 m/s²"] },
      ],
      solution: ["Two forces act on the box along the floor, your push of 50 N forward and the friction of 20 N backward.", "Take forward as plus, and the total is 50 − 20 = 30 N.", "The total equals m a, so a = 30 / 10 = 3 m/s²."],
      sense: "There are forces up and down too, the weight and the push of the floor, but those two cancel.",
    },
    // A block is at 1.00 m, moving at 2 m/s.
    "1h4n30e": {
      idea: "small-steps", level: 1, options: [null, { mistake: "one-part-only", work: ["1.00 + 2 = 3.00 m"] }, { mistake: "upside-down", work: ["2 × 0.01 = 0.02 m", "1.00 + 0.02 = 1.02 m"] }],
      solution: ["In 0.1 seconds at 2 m/s it moves 2 × 0.1 = 0.2 m.", "It was at 1.00 m, so now it's at 1.00 + 0.2 = 1.20 m."],
      sense: "A tenth of a second is short, so it only has time for a tenth of the 2 m.",
    },
    // Take the next step. Where is the block at 0.3 seconds?
    "1lgheax": {
      idea: "small-steps", level: 2,
      typed: [
        { value: 0.5084, why: "You added the step. But the velocity is −0.480 m/s, so the block is moving back toward zero.", mistake: "lost-direction", work: ["0.4604 + 0.0480 = 0.5084 m"] },
        { value: 0.048, why: "That's how far it moves in this step. Before that it was already at 0.4604 m.", mistake: "only-the-change", work: ["0.480 × 0.1 = 0.0480 m"] },
        { value: -0.0196, why: "You took away a whole second of motion, but the step lasts only 0.1 s.", mistake: "one-part-only", work: ["0.4604 − 0.480 = −0.0196 m"] },
        { value: 0.4308, why: "You used the velocity from the step before, −0.296 m/s. Between 0.2 and 0.3 seconds it's −0.480 m/s.", mistake: "one-part-only", work: ["0.4604 − 0.0296 = 0.4308 m"] },
      ],
      solution: ["At 0.2 s the block is at 0.4604 m, and in the middle of the next step its velocity is −0.480 m/s.", "So in 0.1 s it moves −0.480 × 0.1 = −0.0480 m.", "New = old + change: 0.4604 − 0.0480 = 0.4124 m."],
      sense: "The steps are getting longer, 0.010, then 0.0296, then 0.0480 m, because the spring keeps speeding the block up toward the middle.",
    },
    // A planet is at x = 3, y = 4, with the Sun at the center.
    "12syqds": {
      idea: "share-of-a-pull", level: 2,
      typed: [
        { value: 8, why: "That's the part along y. For x, the 3 goes on top.", mistake: "wrong-share", work: ["10 × 4 / 5 = 8 mm/s²"] },
        { value: 10, why: "That's the whole pull. It points along the slanted line, and only part of it is along x.", mistake: "one-part-only", work: ["All 10 along x"] },
        { value: 30 / 7, why: "You divided by 3 + 4. But by Pythagoras the planet is only 5 away from the Sun.", mistake: "arrows-as-numbers", work: ["3 + 4 = 7", "10 × 3 / 7 = 4.29"] },
        { value: 50 / 3, why: "The fraction is upside down. A part can't be larger than the whole 10.", mistake: "upside-down", work: ["10 × 5 / 3 = 16.7"] },
      ],
      solution: ["The distance to the Sun is √(3² + 4²) = 5.", "The pull points along that line, so it has the same slant, and 3/5 of it is along x.", "So the part along x is 10 × 3 / 5 = 6 mm/s²."],
      sense: "The parts 6 and 8 give 10 again, because 36 + 64 = 100.",
    },
    // Take G M = 1 again. A planet starts at its nearest point, r = 1, at a speed of 1.1.
    "1o4fovy": {
      idea: "orbit-shape", level: 3,
      typed: [
        { value: 1.1, why: "The far end doesn't move out evenly with the speed. A tenth more speed does much more than that.", mistake: "grows-evenly", work: ["1.1 times the speed, 1.1 times the distance"] },
        { value: 1.21, why: "1.21 is D. You still have to find e from it, and then the distance at the far end.", mistake: "stopped-early", work: ["1.1² = 1.21"] },
        { value: 1, why: "At the far end x is −r, so the sign of e flips. With a plus sign you just get back to the start.", mistake: "lost-direction", work: ["1.21 / (1 + 0.21) = 1"] },
      ],
      solution: ["With G M = 1 and r = 1, h = 1 × 1.1 and D = h² = 1.21.", "At the start x = r = 1, so r + e x = D becomes 1 + e = 1.21, and e = 0.21.", "The far end is on the opposite side of the Sun, where x = −r, so r − 0.21 r = 1.21.", "That gives r = 1.21 / 0.79 = 1.53 times the nearest distance."],
      sense: "It started faster than a circle needs, so it has to swing outward. At 1.41 it would never come back.",
    },
    // A comet on a long thin orbit.
    f14oq1: {
      idea: "orbit-shape", level: 2,
      typed: [
        { value: 73.2, why: "You used only the farthest distance, but the comet is only out there for part of its trip.", mistake: "one-end-only", work: ["17.5 × √17.5 = 73.2 years"] },
        { value: 9, why: "9 is the average distance, not the time. Put it into T² = a³.", mistake: "stopped-early", work: ["(0.5 + 17.5) / 2 = 9"] },
        { value: 81, why: "The time doesn't go as the square of the distance. It goes as the distance times its root.", mistake: "grows-evenly", work: ["9² = 81"] },
        { value: 729, why: "729 is a³, which is the square of the time. You still have to take the root.", mistake: "stopped-early", work: ["9 × 9 × 9 = 729"] },
      ],
      solution: ["For a long thin orbit, the distance to use is a, the average of the nearest and the farthest.", "a = (0.5 + 17.5) / 2 = 9 Earth distances.", "In years and Earth distances T² = a³, so T = 9 × √9 = 9 × 3 = 27 years."],
      sense: "A planet on a circle at 9 Earth distances would take just as long. Saturn is a little farther out than that, and it needs 29 years.",
    },
    // Look at the piece from the other planet, −G m (x − u) / d³.
    "1tacuwk": {
      idea: "share-of-a-pull", level: 3, options: [{ mistake: "sign-in-front", work: ["There's a minus sign in front, and minus means left."] }, null, { mistake: "one-part-only" }],
      solution: ["Put in some small numbers. Say we're at x = 2 and the other planet is at u = 5.", "Then x − u = −3, and the minus sign in front makes it +3.", "Plus along x means to the right, and that's where the other planet is.", "Put it at u = 1 instead, and the sign flips by itself. This term always pulls toward the other planet."],
      sense: "Gravity never pushes things away. If a formula seems to say so, you've misread a sign.",
    },
    // With 63 steps around the circle, the planet misses its starting point by 2%.
    wd43mh: {
      idea: "small-steps", level: 3,
      typed: [
        { value: 630000, why: "You let the error shrink evenly with the step. It shrinks as the square, so far fewer steps are enough.", mistake: "grows-evenly", work: ["2 / 0.0002 = 10,000", "63 × 10,000 = 630,000"] },
        { value: 100, why: "100 is how many times as many steps you need. The question asks for the number of steps.", mistake: "stopped-early", work: ["√10,000 = 100"] },
        { value: 0.63, why: "Fewer steps are longer steps, and those make the error larger.", mistake: "upside-down", work: ["63 / 100 = 0.63"] },
      ],
      solution: ["The error has to become 2 / 0.0002 = 10,000 times smaller.", "With velocities from the middle, the error goes as the square of the step, so the step has to be √10,000 = 100 times smaller.", "That takes 100 times as many steps: 63 × 100 = 6,300."],
      sense: "That's a hundred times the work for ten thousand times the accuracy, which is a good deal.",
    },
  },
};
