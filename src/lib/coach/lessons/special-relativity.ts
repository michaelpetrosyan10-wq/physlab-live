/** The coach for "Special relativity". Like the lesson it takes c = 300,000 km/s and c² = 9 × 10¹⁶. */
import type { Random } from "../random";
import { area, fromCases, slope, solve } from "../tools";
import type { Idea, LessonCoach, Level, Made, Mistake } from "../types";
import { an, capital, num, PEOPLE, plus, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "light-gets-push", habit: "everyday", name: "Gave light a boost",
    thinking: "A ball thrown forward from a train gets the train's speed on top, and if you run after it, it seems slower. So it's natural to expect that light gets faster or slower the same way.",
    why: [
      "Look at two stars that orbit each other. If the one coming toward us gave its light a boost, that light would overtake the light it sent half an orbit earlier, and we'd see one star in several places at once. What we see is a single star in a tidy orbit.",
      "In 1964 particles moving at 99.975% of light speed gave off light. With a boost, it would have gone at nearly 2 c. It was timed, and it went at c.",
    ],
    fix: "Whoever measures light in empty space gets c, no matter how the lamp or they themselves are moving. You may see the gap between a flash and a ship close at c + v or c − v, but that's two things moving, not a new speed of light.",
    always: "Light goes at c for everyone. Never add a speed to it.",
  },
  {
    id: "motion-shows-inside", habit: "everyday", name: "Thought motion must show inside",
    thinking: "In a car or a bus you can feel that you're moving, because it shakes, brakes and takes curves. So it seems that something inside should behave differently, and more so the faster you go.",
    why: [
      "Close your eyes on a smooth flight at 900 km/h and drop a coin. It falls straight to your feet. If it needed a push to keep moving forward, it would hit the wall behind you at 250 m/s.",
      "What you feel in a car is the motion changing, in bumps, stops and curves. Right now you're riding the Earth around the Sun at 30 km/s, and you don't feel a thing.",
    ],
    fix: "Ask whether the speed or the direction is changing. If neither is, everything inside behaves just as it does at home.",
    always: "Steady motion doesn't show inside. Only changes do.",
  },
  {
    id: "only-light-clocks", habit: "picture", name: "Took it for a quirk of one clock",
    thinking: "We showed this with a clock made of light, and there you can see the reason: the light has farther to go. A wristwatch or a heart has no light bouncing around in it, so it seems they should carry on as usual.",
    why: [
      "Put a wristwatch next to the light clock in a closed ship. If only one of them slowed down, the crew would see the two drift apart, and they'd know they were moving. But nothing inside can tell them that.",
      "Muons have no mirrors and no bouncing light, and at rest they break up after 2.2 millionths of a second on average. Fast ones last longer by exactly the factor the light clock gives, and without that hardly any would reach the ground.",
    ],
    fix: "We used the light clock only because it's the easiest one to work out. What it shows is true of time itself on board, so it holds for every watch, atom and heart.",
    always: "If one clock slows, they all do: watches, atoms and hearts.",
  },
  {
    id: "one-true-now", habit: "everyday", name: "Believed in one “now” for everybody",
    thinking: "Something is happening on Mars at this moment, and it feels like that must be the same moment for everybody. Every clock you've ever compared has agreed with that.",
    why: [
      "Let a lamp flash in the middle of a train car. For the passengers both ends are equally far away, so the light reaches both at once. From the platform, the rear end comes to meet the light and the front end runs away, so the light gets to the rear first. Both sides use c for the light, and nobody has made a mistake.",
      "You've never noticed because the difference is tiny. For a 400 m train at 80 m/s it's less than a millionth of a millionth of a second.",
    ],
    fix: "Ask where the two events are. If they're at the same place, everybody agrees on the order. If one is farther along the direction of flight, it depends on who's watching.",
    always: "At the same time, for whom?",
  },
  {
    id: "truly-at-rest", habit: "viewpoint", name: "Took one side to be truly at rest",
    thinking: "One of the two has engines and flies, and the other stands on solid ground. So it seems that one is really moving and the other is really at rest, and that all the strange effects belong to the one that moves.",
    why: [
      "You're sitting in a train at the station, looking at the train next to you, and one of them starts to glide. Which one? If it's smooth, you can't tell until you look at the platform.",
      "And the platform doesn't settle it either. It goes around with the Earth, around the Sun and around the Galaxy. Nothing in nature is marked as standing still.",
    ],
    fix: "Tell the story once from each side. Each one can say: I'm standing still, and the other one is flying past. All the laws hold in both stories.",
    always: "Trade the two sides. The laws must stay the same.",
  },
  {
    id: "turned-around", habit: "direction", name: "Stretched where it shrinks",
    thinking: "You had the right factor and used it the wrong way around. That's easy to do, because a slow clock shows less while more time passes for you, and the two pull in opposite directions.",
    why: [
      "Think of it as a story. The traveler's watch is slow, so when it shows 4 hours, yours is already ahead, at 5. Going from the slow watch to yours the number gets larger, and going from yours to the slow one it gets smaller.",
      "With lengths, the largest number belongs to whoever is riding with the thing. Everybody else finds it shorter, never longer.",
    ],
    fix: "Before you calculate, say which of the two numbers has to be larger. Then multiply or divide so that it comes out that way.",
    always: "First say which number is larger, then calculate.",
  },
  {
    id: "mixed-sides", habit: "viewpoint", name: "Mixed the numbers of two sides",
    thinking: "There are two distances and two times in this story, and they look alike. You combined a distance measured by one side with a time measured by the other.",
    why: [
      "A ship flies 4 light-years, as we measure it, at 0.8 c. That takes 5 years for us, and 4 / 5 = 0.8. On board only 3 years pass. If you divide our 4 light-years by their 3 years, you get 1.33 times the speed of light, for a ship that was never faster than light.",
      "For the crew the distance itself is shorter, only 2.4 light-years, and 2.4 / 3 = 0.8 again. Each side is right as long as it sticks to its own numbers.",
    ],
    fix: "Make two columns, ours and theirs. Speed is distance divided by time, and both have to come from the same column.",
    always: "Never divide our distance by their time.",
  },
  {
    id: "no-square", habit: "scaling", name: "Lost a square or a root",
    thinking: "You put the speed in as if the effect just grew in step with it, or a square or a root got dropped on the way. It's a crowded formula, and at first the square looks like a small detail.",
    why: [
      "Take 10% of light speed. If the effect grew in step with v, clocks would be slow by 10%. With the square and the root it's only half a percent. For a car, the two answers differ by a factor of twenty million.",
      "The square comes from Pythagoras. The slanted path of the light is the long side of a right triangle, and the sides of a right triangle go together through their squares.",
    ],
    fix: "Always go in this order: the fraction of light speed, its square, 1 minus that, and then the root. Say each step out loud.",
    always: "Square it, take it from 1, then take the root. Always in that order.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is a correct number from halfway through. After several steps it feels like the end, and its size looks believable too.",
    why: [
      "In relativity a lot of numbers lie between 0 and 1: v/c, its square, 1 minus the square, the root. They all look like answers, but only one of them is what the question asked for.",
      "Try it at a low speed. At 1% of light speed clocks and rulers have to be practically normal, so the factor must be almost exactly 1. If you have 0.01 or 0.0001, you're still on the way there.",
    ],
    fix: "Label every number on your paper: this is v/c, this is its square, this is the root, this is the time by my clock.",
    always: "Name your last number, then read the question once more.",
  },
  {
    id: "left-out", habit: "part", name: "Counted only one part",
    thinking: "One piece of the story caught your eye, and you worked with that one. The other piece is easy to miss: the trip back, how far the ship has moved in the meantime, or the energy a thing already has at rest.",
    why: [
      "When you walk to the store, you also have to walk home. If you count only one of the two, you'll be back late, no matter how carefully you timed it.",
      "The new rule for time has two pieces, your time and a little of your distance. For a clock right next to you the second piece is zero and nobody would miss it. For a clock far away it can be larger than the first.",
    ],
    fix: "Say in words what each part of the formula is there for. Then check that nothing in the story got left out.",
    always: "Point at each part of the story and find it in your calculation.",
  },
  {
    id: "wind-cancels", habit: "adding", name: "Let with and against cancel",
    thinking: "The current holds you back on the way out and helps you just as much on the way home. So it seems the two should cancel, and the trip should take as long as in still water.",
    why: [
      "Take it to the extreme. If you swim at 1 m/s against a current of 1 m/s, you never get anywhere, and no amount of help on the way home can make up for that.",
      "What counts is time, not speed. You spend a long time in the slow part and only a short time in the fast part, so the slow part counts for more and the trip always takes longer.",
    ],
    fix: "Work out the time of each leg separately, as its distance divided by its own speed. Then add the times, never the speeds.",
    always: "Add the times of the legs, not their speeds.",
  },
  {
    id: "lost-unit", habit: "units", name: "Lost a unit or a power of ten",
    thinking: "Your thinking was right, but a step between two units went missing: meters and kilometers, grams and kilograms, or some of the many zeros in c².",
    why: [
      "The numbers in this lesson run from 10¹⁶ down to 10⁻¹³. With sizes like that, nothing feels wrong when a factor of a thousand disappears.",
      "Here's something to compare with. One gram is 9 × 10¹³ joules, about what a large power station delivers in a day. If your phone battery comes out at a gram, you've lost some zeros.",
    ],
    fix: "Turn everything into meters, kilograms, seconds and joules first, and add up the powers of ten separately.",
    always: "Meters, kilograms, seconds first. Then count the powers of ten.",
  },
  {
    id: "atoms-count", habit: "names", name: "Counted atoms instead of energy",
    thinking: "Mass seems to be the amount of stuff, and stuff is made of atoms. So if no atom comes or goes, the mass should stay the same. On every scale you've ever used, that's how it looks.",
    why: [
      "Take the parts of a helium nucleus, two protons and two neutrons, and weigh them one by one. Then weigh the finished nucleus. It's lighter by almost 1%, though not one particle is missing. That difference is what keeps the Sun shining.",
      "A scale responds to all the energy inside, divided by c². Most of that is the energy the particles have at rest. But how tightly they're bound and how fast they're moving count too.",
    ],
    fix: "Ask whether energy went in or out, as heat, light, charge or work. The mass went up or down with it.",
    always: "Energy in, mass up. Energy out, mass down.",
  },
  {
    id: "squeezed", habit: "picture", name: "Pictured something being squeezed",
    thinking: "“Shorter” sounds as if some force were pressing the thing together. Then the crew should feel it, and the thing should get thinner or thicker in the other directions as well.",
    why: [
      "The ship doesn't even know that someone is flying past it, and for the crew nothing has changed. By their rulers you're the one who's short, and you don't feel squeezed either.",
      "Across the motion nothing shrinks. Picture two equal hoops flying through each other. If the moving one were narrower, each would have to slip inside the other, and that can't happen.",
    ],
    fix: "It's about measuring: where are both ends at one moment? The two sides disagree about what “at one moment” means, so they get different lengths without any force.",
    always: "Shorter only along the motion, and nobody on board feels it.",
  },
  {
    id: "newton-forever", habit: "limits", name: "Used the old rules near light speed",
    thinking: "One length for everybody, m v, ½ m v² and v = a t have always worked so far, so you used them here too. For cars, and even for rockets, nobody would notice the difference.",
    why: [
      "Push with 1 g for two years, and v = a t gives you twice the speed of light. But accelerators have given particles thousands of times the energy that should take them to light speed by ½ m v². They get closer and closer to c, and none has ever passed it.",
      "At 0.99 c the measured momentum is 7 times m v. If the magnets of the big accelerators were built for m v, the beam would run into the wall.",
    ],
    fix: "Look at v/c first. Above about a tenth, you need the root √(1 − v²/c²), for times and lengths and also for p = γ m v and E = γ m c².",
    always: "Above a tenth of light speed, bring in γ.",
  },
  {
    id: "lost-sign", habit: "direction", name: "Lost track of a sign",
    thinking: "The size of each piece is right, but a sign got turned around, or you added something that should be subtracted. The new rule has two minus signs, and it's easy to lose one.",
    why: [
      "Test it on a slow train. After 10 s at 30 m/s its tail is 300 m along, so a bird at 400 m is 100 m ahead of the tail, not 700. It has to be x − v t.",
      "For the time, remember that of two clocks on a ship, the front one is behind for you. The farther forward a clock is, the more we subtract, so it has to be t − v x / c².",
    ],
    fix: "Subtract v t from the place, because the ship has moved up. Subtract v x / c² from the time, because clocks farther forward are behind.",
    always: "Both pieces are subtracted: x − v t and t − v x / c².",
  },
];

/** "1 second", "2.5 seconds", "−4 seconds". */
const some = (n: number, word: string) => `${num(n)} ${/^−?1$/.test(num(n)) ? word : `${word}s`}`;
/** A result with three digits, also when the number behind it happens to end after four. */
const three = (n: number) => num(round(n, 3));
/** Speeds as shares of light speed that give friendly numbers. */
const NICE = [0.6, 0.8, 0.28, 0.96] as const;
/** The share at which a moving clock runs, worked out as one does it on paper, with four digits, so that every written sum comes out as it is written. */
const root = (v: number) => round(Math.sqrt(1 - round(v * v, 4)), 4);
/** What is left under the root: 1 less the square of the speed. */
const left = (v: number) => round(1 - round(v * v, 4), 4);
const gamma = (v: number) => 1 / root(v);
/**
 * The new rule once more, by another road: what light does. A flash sent forward and a flash sent backward keep t − x and t + x,
 * and between two observers one of these is stretched by k and the other shrunk by k. (c is 1.)
 */
const seenBy = (v: number, x: number, t: number) => { const k = Math.sqrt((1 + v) / (1 - v)), a = (t - x) * k, b = (t + x) / k; return { T: (a + b) / 2, X: (b - a) / 2 }; };
/** Half a tick of a light clock that flies past, found by trying: the light must just make up the slant. */
const tick = (v: number) => solve((t) => t * t - v * v * t * t - 1, 1, 1000);

/** The principle of relativity: no wall lets steady motion through, and light goes at c for all. */
const makeSealed = fromCases({
  1: [
    (r) => {
      const [place, speed, time] = r.pick([["an airplane", "250 m/s", "half a second"], ["a high-speed train", "80 m/s", "a second"], ["a cruise ship", "10 m/s", "a second"], ["a spaceship with its engines off", "11 km/s", "two seconds"]] as const), thing = r.pick(["a coin", "a ball of paper", "a set of keys", "a spoon"]), space = place.startsWith("a space");
      return {
        question: space ? `On ${place}, coasting at a steady ${speed}, you let go of ${thing} without pushing it. Where is it ${time} later?` : `On ${place} moving smoothly in a straight line at ${speed}, you throw ${thing} straight up. It's in the air for ${time}. Where does it come down?`,
        right: [space ? "Still beside your hand" : "In your hand", `You, the air and the ${thing.replace(/^a (set of |ball of )?/, "")} are all moving at ${speed}, and nothing takes that away.`],
        wrong: [[space ? "Against the rear wall" : "Far behind you", "It would, if it lost its forward motion the moment it left your hand. But nothing takes that motion away.", "motion-shows-inside"], [space ? "A little behind you" : "A little behind you, and more so the faster you go", "Not even a little. Steady motion doesn't show inside, at any speed.", "motion-shows-inside"]],
        solution: [`Before you let go, everything on board is moving at ${speed}.`, "After that nothing pushes forward or backward, so nothing about that motion changes.", "You keep moving together, and everything looks just as it would at home."],
        sense: "People play table tennis on ships and pour coffee at 900 km/h.",
        because: "Seen from outside, your hand and the thing you let go of cover exactly the same distance in that time, so neither one gets ahead.",
      };
    },
    (r) => {
      const [veh, a, b, c] = r.pick([["a train with the blinds down", "It brakes before a station", "It takes a long, gentle bend", "It goes straight at a steady 300 km/h"], ["the hold of a ship, with no windows", "It turns slowly to the left", "It comes to a stop at the dock", "It glides along at a steady 40 km/h"], ["an elevator", "It starts moving", "It slows down for the next floor", "It goes up at a steady 10 m/s"]] as const);
      return {
        question: `You're in ${veh}. Which of these can't you detect from inside, with any experiment at all?`,
        right: [c, "Steady motion in a straight line can't be told apart from standing still. That's the principle of relativity."],
        wrong: [[a, "Here the velocity changes, and you feel it right away.", "motion-shows-inside"], [b, "Here the velocity changes too, in size or in direction, so the water in a glass tilts, or you feel lighter for a moment.", "motion-shows-inside"]],
        solution: ["Go through the three and ask whether the speed or the direction changes.", "In two of them it does, and you can feel a change.", "In the third nothing changes, so nothing inside can give the motion away."],
        sense: "The Earth carries you around the Sun at 30 km/s, and nobody has ever felt it.",
        because: "Newton's laws are only about changes in velocity. If you add the same steady velocity to everything, all the changes stay the same.",
      };
    },
    (r) => {
      const [who, v] = r.pick([["A spaceship", 0.5], ["A distant galaxy", 0.6], ["A space probe", 0.1], ["A fast ion", 0.9]] as const), to = r.pick(["toward you", "away from you"]);
      return {
        question: `${who} moves ${to} at ${num(v)} c and sends out a flash of light. How fast does the light come in through empty space, as you measure it?`,
        right: ["At c", "Light has one speed for everyone, no matter how the lamp is moving."],
        wrong: [[`At ${num(to === "toward you" ? 1 + v : 1 - v)} c`, `You ${to === "toward you" ? "added the speed of the source" : "subtracted the speed of the source"}. That works for balls but not for light.`, "light-gets-push"], [`At c, but only if you're standing still`, "Then you could find out who's truly standing still, and nothing can tell you that.", "truly-at-rest"]],
        solution: ["Once a wave has left its source, it no longer matters how the source is moving.", "And everyone who moves steadily measures the same c.", "So the light comes in at c, however fast the source is moving."],
        sense: "What does change is the color of the light. Stars that are moving away look redder.",
        because: "Pairs of stars show it. Light sent while a star is coming toward us never overtakes the light it sent while going away.",
      };
    },
    (r) => {
      const [thing, job, times] = r.pick([["An egg timer", "ring", [3, 5, 8]], ["A wind-up toy", "run down", [2, 3, 4]], ["A small candle", "burn down", [30, 60, 90]], ["A bowl of yeast dough", "rise", [40, 50, 60]]] as const), time = r.pick(times), v = r.pick(["50%", "80%", "99%"]);
      return {
        question: `${thing} takes ${time} minutes to ${job} when you test it at home. A crew takes it along on a ship at a steady ${v} of light speed. How long does it take by a watch on board?`,
        right: [`${time} minutes, as at home`, "For the crew everything goes on as it does at home. Seen from outside, both the watch and the thing it's timing are slowed by the same factor."],
        wrong: [[`More than ${time} minutes`, "Moving things do run slow, seen from outside. But the watch on board is slow by exactly the same factor.", "mixed-sides"], [`Less than ${time} minutes`, "Then the crew could tell they were moving, just by comparing the two.", "motion-shows-inside"]],
        solution: ["The watch and the thing it's timing travel together on board.", "If they disagreed, the crew could tell from inside a closed ship that it's moving, and that's impossible.", `So the watch counts the usual ${time} minutes.`],
        sense: "Something strange shows up only when you compare their watch with clocks outside.",
        because: "The crew can say they're standing still, and at rest it has always taken this long.",
      };
    },
  ],
  2: [
    (r) => {
      const v = r.pick([0.5, 0.6, 0.8, 0.9, 0.99]), who = r.pick(PEOPLE);
      return {
        question: `A flash of light passes you. ${who} chases it in a ship at ${v} c. How fast does the flash get away from ${who}, by ${who}'s own rulers and clocks?`,
        right: ["At c", "Everybody who moves steadily measures c, even someone who's chasing the light."],
        wrong: [[`At ${num(1 - v)} c`, "That's how fast you see the gap grow. In the ship, distances and times are different, and the result is c again.", "light-gets-push"], ["At c, but only if the ship's clocks are faulty", "The clocks are fine, and good clocks are exactly what gives you c. Time on board really is different.", "only-light-clocks"]],
        solution: ["By the old rule X = x − v t, you'd subtract one speed from the other.", "But then the crew could use a flash to measure their own speed from inside, and steady motion would show.", "So the old rule must be wrong for fast things, and the crew finds c.", "What has to give is our idea of distance and time on board."],
        sense: "You can still say that the gap between ship and flash grows slowly. But that's your measurement of two moving things, not the speed of light as the ship finds it.",
        because: "For the crew the ship is standing still, and a flash that leaves a ship at rest goes at c.",
      };
    },
    (r) => {
      const what = r.pick(["the heartbeat of the crew", "the growth of the plants on board", "the decay of a lump of radium", "the bouncing of a weight on a spring", "the healing of a cut"]);
      return {
        question: `Seen from the Earth, the light clock on a fast ship runs slow. What about ${what}?`,
        right: ["It's slow by the same factor", "If it kept different time, the crew would see it drift against the light clock, and they'd know they were moving."],
        wrong: [["It isn't affected, because there's no light in it", "The light clock was only the easiest one to work out. Everything on board keeps the same time.", "only-light-clocks"], ["It's slow too, but by a different factor for each thing", "The factor can't depend on the thing, or two things side by side would get out of step.", "only-light-clocks"]],
        solution: ["Put it next to the light clock and look at both from inside.", "They have to keep step, as they do at home, or the crew could tell they were moving.", "From outside, the light clock is slow by γ, so whatever keeps step with it is slow by γ too.", "So time itself runs slow on the ship, for everything."],
        sense: "You don't need to know how a heart works to be sure of this.",
        because: "Muons show it. The way they break up has nothing to do with mirrors, and yet it slows down by exactly the factor of the light clock.",
      };
    },
    (r) => {
      const a = r.pick([0.6, 0.5, 0.8]);
      return {
        question: `Two ships fly past each other in empty space at ${a} c with their engines off. Each crew says: "We're standing still, and the others are moving." Who is right?`,
        right: ["Both can say that, and no experiment can decide it", "All the laws look the same to both. Motion only means something relative to something else."],
        wrong: [["The one that never had to use its engines", "What happened before is over. Now both are gliding steadily, and nothing inside either ship can tell.", "truly-at-rest"], ["The one that finds the other ship's clocks slow", "Each crew finds the other's clocks slow, so that doesn't give you a winner.", "truly-at-rest"]],
        solution: ["To say who's moving, you'd need an experiment whose result depends on the speed.", "But every experiment inside a gliding ship goes just as it does at home.", "And if they look out, each crew just sees the other ship coming.", "So only the speed of one relative to the other means anything."],
        sense: "It's like two trains side by side at a station. One glides off, and you can't tell which.",
        because: "Trade the names of the ships in the whole story. You don't have to change a single other word, so nothing can favor one of them.",
      };
    },
    (r) => {
      const turn = r.pick(["was given a quarter turn", "was slowly turned all the way around", "floated on mercury and was kept turning slowly"]);
      return {
        question: `In the race of the two light beams, the instrument ${turn} while people watched the bright and dark bands. Why turn it at all?`,
        right: ["The arms trade places, so a delay would move the bands", "You can't switch off the ether wind to see where the bands would be without it. So instead you turn the loser into the winner."],
        wrong: [["Turning makes the light go faster along one of the arms", "If there were an ether, light would have its speed in the ether, whatever the instrument does. Turning only changes which arm lies along the wind.", "light-gets-push"], ["You can only feel whether it's moving while it's turning", "You can't feel steady motion. The idea was to detect it with light, and even that failed.", "motion-shows-inside"]],
        solution: ["If there were an ether wind, the beam along it would come in a little later.", "A delay shifts the bands, but looking at them once, nobody can tell where they'd be without the wind.", "Turn the instrument, and the late beam becomes the early one, so the bands would have to move.", "They didn't, so there was no delay in the first place."],
        sense: "You can test a balance the same way. Swap what's in the two pans and see whether it still balances.",
        because: "Any flaw in the arms, such as one being a little longer, turns along with the instrument. Only a wind from outside would stay where it is.",
      };
    },
  ],
  3: [
    (r) => {
      const [inventor, clock] = [r.pick(PEOPLE), r.pick(["a clock with a steel spring", "a clock that counts drops of water", "a clock that runs on a chemical reaction", "a clock with a heavy spinning wheel"])];
      return {
        question: `${inventor} has built ${clock} and claims that it keeps true time at any speed, while light clocks run slow. If that were true, what could you do with it?`,
        right: ["Find out how fast you're moving, inside a closed ship", "Put it next to a light clock on board. The two would drift apart by an amount that depends on the speed, so the claim breaks the principle of relativity."],
        wrong: [["Nothing special, since it would just be a better clock", "Better than what? Next to a light clock it would drift, and that drift would show the motion.", "only-light-clocks"], ["Keep the correct time for everyone in the universe", "There's no such time. Observers who move differently disagree, and each of them is right.", "one-true-now"]],
        solution: ["Take both clocks on board and cover all the windows.", "At rest they agree. In flight, if the claim is true, the light clock falls behind the other one.", "The crew could then work out their speed from inside, without looking at anything else.", "Every experiment ever done says that's impossible, so the claim must be wrong."],
        sense: "This is a powerful kind of argument, because it covers every clock that anyone will ever build.",
        because: "The same argument covers muons, and there it has been measured. They slow down exactly like a light clock.",
      };
    },
    (r) => {
      const thing = r.pick(["two equal hoops fly toward each other, face to face", "a tube and an identical tube fly toward each other, end to end", "two equal rings approach each other along one line"]);
      return {
        question: `Suppose ${thing}. Someone says that a moving thing gets narrower across its motion. Why can't that be true?`,
        right: ["Each would have to pass through the inside of the other", "For each side it's the other one that's moving. But only one thing can really happen, and both sides have to agree on it."],
        wrong: [["Because there's no force that squeezes it from the sides", "There's no force along the motion either, and there it does get shorter. So that can't be the reason.", "squeezed"], ["Because no length at all changes when a thing moves", "Lengths along the motion do get shorter. It's only across the motion that nothing changes, and that's what we have to show.", "newton-forever"]],
        solution: ["Say you ride with the first one. Then the second one is moving, so it would be narrower and slip through yours.", "Now ride with the second. Then the first would be narrower and slip through the other.", "But which one goes inside the other is a fact. You could check the scratches afterward.", "The two stories contradict each other, so nothing can change across the motion."],
        sense: "Along the motion there's no such contradiction, because there the two sides don't agree on what “at the same moment” means.",
        because: "The light clock relies on this too. The gap between its mirrors lies across the motion, so it's the same for both sides.",
      };
    },
    (r) => {
      const wave = r.pick(["the sound of a horn", "a ripple on a pond", "a wave running along a rope"]);
      return {
        question: `${capital(wave)} and light have something in common: neither gets faster when its source moves. What's different about light?`,
        right: ["Light has the same speed even if you run toward it", "Other waves have a speed relative to whatever carries them. Light doesn't need anything to carry it, and everyone finds c."],
        wrong: [["Nothing, since light also travels in a stuff filling all space", "That was the idea of the ether. Every search for its wind has failed.", "light-gets-push"], ["Light is only much faster, so nobody notices the difference", "People looked for it with instruments that would easily have noticed. The difference isn't small, it's zero.", "light-gets-push"]],
        solution: [`There's something that carries ${wave}, and its speed is measured relative to that.`, "If you move through that carrier, the wave meets you faster or slower.", "People looked for a carrier of light, and the race of the two beams should have shown its wind.", "It showed nothing. So light has only one speed, the same for everyone who measures it."],
        sense: "Run toward a honking car, and the sound comes at you a little faster than usual. With light nothing like that happens.",
        because: "If light had a carrier, you could use a flash to detect the motion of a closed train, and the principle of relativity would fail.",
      };
    },
    (r) => {
      const [a, b] = r.pick([["Newton's laws", "Maxwell's laws of light"], ["the laws of moving balls", "the laws of electricity and light"]] as const);
      return {
        question: `Under the old rule X = x − v t, T = t, ${a} look the same on board a ship, and ${b} don't. Under the new rule it's the other way around. How did people decide which had to change?`,
        right: ["By experiment: light and fast particles fit only the new rule", "Only one of the rules can be right, and it's the new one. So the laws of motion had to be repaired, and momentum got its factor γ."],
        wrong: [["Both rules are right, one for light and one for balls", "Then a ball and a flash together would show the motion of a closed ship. A ship can't have two rules for its rulers and clocks.", "newton-forever"], ["The old rule is right, and light is slowed by the ship", "The race of the two beams looked for exactly that and found nothing.", "motion-shows-inside"]],
        solution: ["The rule tells you how distances and times on board follow from yours. It can't depend on what you're looking at.", "So one of the two sets of laws must fail the test and has to change.", "Light turned out to go at c for everyone, which fits the new rule.", "Fast particles turned out to have more momentum than m v, by exactly the factor γ. So it was Newton's law that needed the repair."],
        sense: "For cars and planets the repair is far too small to see, which is why nobody had missed it.",
        because: "With the old rule muons would hardly ever reach the ground, and magnets built for m v couldn't keep fast protons in their ring.",
      };
    },
  ],
});

/** Out and back in a stream, first with boats and planes, then with light. */
const makeRace = (r: Random, level: Level): Made | null => {
  if (level === 1) {
    const [mover, stream, c, v, base, speeds, way, time] = r.pick([
      ...([[5, 3, 8], [6, 2, 8], [8, 4, 12], [10, 2, 24], [10, 5, 15], [12, 4, 16], [9, 3, 12], [15, 5, 20]] as const).map(([a, b, d]) => ["A boat", "through the water of a river that flows at", a, b, d, "km/h", "km", "hour"] as const),
      ...([[200, 40, 480], [250, 50, 600], [300, 60, 720], [180, 20, 800]] as const).map(([a, b, d]) => ["A small plane", "through the air, in a steady wind of", a, b, d, "km/h", "km", "hour"] as const),
      ...([[1.5, 0.5, 100], [1.2, 0.4, 80], [1, 0.6, 40]] as const).map(([a, b, d]) => ["A swimmer", "through the water of a river that flows at", a, b, d, "m/s", "m", "second"] as const),
      ...([[15, 5, 400], [12, 4, 320], [20, 5, 600]] as const).map(([a, b, d]) => ["A drone", "through the air, in a steady wind of", a, b, d, "m/s", "m", "second"] as const),
    ]), L = base * r.pick(c > 100 ? [0.25, 0.5, 1] : [0.25, 0.5, 1, 1.5, 2]), up = L / (c - v), down = L / (c + v), all = up + down, water = stream.includes("water"), against = water ? "upstream" : "against the wind", it = mover === "A swimmer" ? "the swimmer" : "it";
    return {
      question: `${mover} makes ${num(c)} ${speeds} ${stream} ${num(v)} ${speeds}. ${capital(it)} goes ${num(L)} ${way} straight ${against} and then comes back the same way. How many ${time}s does the whole trip take?`,
      right: { value: all, why: `Out: ${num(L)} / (${num(c)} − ${num(v)}) = ${num(up)}. Back: ${num(L)} / (${num(c)} + ${num(v)}) = ${num(down)}. Together ${some(all, time)}.` },
      wrong: [
        { value: (2 * L) / c, why: `That's the time without any ${water ? "current" : "wind"}. But the slow leg lasts longer than the fast one, so you lose more than you gain.`, mistake: "wind-cancels", work: [`${num(2 * L)} / ${num(c)} = ${some((2 * L) / c, time)}`] },
        { value: up, why: "That's only the trip out. The trip back is still missing.", mistake: "left-out", work: [`${num(L)} / ${num(c - v)} = ${num(up)}`] },
        { value: 2 * up, why: `You let the ${water ? "current" : "wind"} slow things down both ways. On the way home it helps.`, mistake: "left-out", work: [`2 × ${num(up)} = ${num(2 * up)}`] },
        { value: down, why: "That's only the trip home, the quick part.", mistake: "left-out", work: [`${num(L)} / ${num(c + v)} = ${num(down)}`] },
      ],
      typed: { unit: `${time}s`, hint: `How fast does ${it} go relative to the ground on the way out, and how fast on the way home? Find the time of each leg, then add the times.` },
      solution: [`${water ? "Upstream" : "Against the wind"} ${it} makes only ${num(c)} − ${num(v)} = ${num(c - v)} ${speeds} relative to the ground. That takes ${num(L)} / ${num(c - v)} = ${some(up, time)}.`, `On the way home ${it} makes ${num(c)} + ${num(v)} = ${num(c + v)} ${speeds}, which takes ${num(L)} / ${num(c + v)} = ${some(down, time)}.`, `Together: ${num(up)} + ${num(down)} = ${some(all, time)}.`],
      sense: `Without ${water ? "a current" : "wind"} it would take ${some((2 * L) / c, time)}, so the real trip has to be longer, and it is.`,
      proof: () => { const dt = all / 40000; let x = 0, t = 0; while (x < L) { x += (c - v) * dt; t += dt; } while (x > 0) { x -= (c + v) * dt; t += dt; } return t; },
    };
  }
  if (level === 2) {
    const [mover, over, stream, c, v, s, speeds, way] = r.pick([
      ...([[5, 3, 4], [5, 4, 3], [10, 6, 8], [10, 8, 6], [13, 5, 12], [15, 9, 12], [17, 8, 15], [25, 7, 24], [25, 15, 20]] as const).map(([a, b, d]) => ["A boat", "a strait", "a current of", a, b, d, "km/h", "km"] as const),
      ...([[250, 70, 240], [260, 100, 240], [150, 42, 144], [200, 56, 192]] as const).map(([a, b, d]) => ["A small plane", "a gulf", "a steady wind of", a, b, d, "km/h", "km"] as const),
    ]), L = s * r.pick(v > 20 ? [0.25, 0.5, 1] : [0.25, 0.5, 1, 1.5, 2]), across = (2 * L) / s, along = (2 * L * c) / (c * c - v * v), late = r.chance(0.4), flow = v > 20 ? "wind" : "current", go = v > 20 ? "flies" : "goes";
    const facts = `${mover} makes ${c} ${speeds} through the ${v > 20 ? "air" : "water"}, and there's ${stream} ${v} ${speeds}.`;
    if (late) return {
      question: `${facts} One crew ${go} ${num(L)} ${way} straight along the ${flow} and back. Another ${go} ${num(L)} ${way} straight across it and back, just as fast through the ${v > 20 ? "air" : "water"}. How many minutes after the second crew does the first one get home?`,
      right: { value: 60 * (along - across), why: `Going along takes ${some(60 * along, "minute")} and going across ${num(60 * across)}. The difference is ${num(60 * (along - across))}.` },
      wrong: [
        { value: 0, why: `They don't tie. Both are slower than they'd be in still conditions, but the trip along loses more.`, mistake: "wind-cancels", work: ["with and against cancel, so both take the same"] },
        { value: 60 * (along - (2 * L) / c), why: `You compared it with a trip without any ${flow}. But the trip across is slowed down as well.`, mistake: "left-out", work: [`${num(60 * along, 5)} − ${num((120 * L) / c, 5)} = ${some(60 * (along - (2 * L) / c), "minute")}`] },
        { value: 60 * along, why: "That's the time for the trip along. You still have to subtract the time for the trip across.", mistake: "stopped-early", work: [`${some(60 * along, "minute")} along`] },
        { value: 60 * across, why: "That's the time for the trip across. The question asks for the difference.", mistake: "stopped-early", work: [`${some(60 * across, "minute")} across`] },
      ],
      typed: { unit: "min", hint: "Work out both times. Going along, there's one slow leg and one fast leg. Going across, part of the speed is used up fighting the drift." },
      solution: [`Along: ${num(L)} / ${c - v} + ${num(L)} / ${c + v} = ${some(along, "hour")}, or ${some(60 * along, "minute")}.`, `Across: to go straight over, ${v} of the ${c} ${speeds} have to point against the ${flow}. That leaves √(${c}² − ${v}²) = ${s} ${speeds}.`, `That takes ${num(2 * L)} / ${s} = ${some(across, "hour")}, or ${some(60 * across, "minute")}.`, `The first crew gets home ${num(60 * along)} − ${num(60 * across)} = ${some(60 * (along - across), "minute")} later.`],
      sense: `Compared with still conditions, the trip across takes ${num(c / s)} times as long and the trip along ${num((c * c) / (s * s))} times, which is the square of that.`,
      proof: () => { const sail = (heading: number) => [c * Math.cos(heading) - v, c * Math.sin(heading)], straight = solve((a) => c * Math.cos(a) - v, 0, Math.PI); return 60 * (L / -sail(Math.PI)[0] + L / sail(0)[0] - (2 * L) / sail(straight)[1]); },
    };
    return {
      question: `${facts}${v > 20 ? " It blows from the side." : ""} The ${v > 20 ? "plane" : "boat"} wants to go straight across ${over}, ${num(L)} ${way} wide, and straight back. How many minutes does the round trip take?`,
      right: { value: 60 * across, why: `That leaves √(${c}² − ${v}²) = ${s} ${speeds} for the crossing, and ${num(2 * L)} / ${s} = ${some(across, "hour")}, or ${some(60 * across, "minute")}.` },
      wrong: [
        { value: (120 * L) / c, why: `That would be right without any drift. But some of the ${c} ${speeds} are used up fighting it.`, mistake: "left-out", work: [`${num(2 * L)} / ${c} = ${some((2 * L) / c, "hour")}, or ${some((120 * L) / c, "minute")}`] },
        { value: (120 * L) / (c - v), why: `You just subtracted the ${v}, as if the ${flow} came from straight ahead. It comes from the side, so you need Pythagoras.`, mistake: "no-square", work: [`${c} − ${v} = ${c - v}`, `${num(2 * L)} / ${c - v} = ${some((2 * L) / (c - v), "hour")}, or ${some((120 * L) / (c - v), "minute")}`] },
        { value: (120 * L) / Math.hypot(c, v), why: `The ${c} ${speeds} are the long side of the triangle, not a short one, so you have to subtract the squares.`, mistake: "lost-sign", work: [`√(${c}² + ${v}²) = ${num(Math.hypot(c, v), 5)}`, `${num(2 * L)} / ${num(Math.hypot(c, v), 5)} = ${some((2 * L) / Math.hypot(c, v), "hour")}, or ${some((120 * L) / Math.hypot(c, v), "minute")}`] },
        { value: 30 * across, why: "That's one way. The trip back takes just as long again.", mistake: "left-out", work: [`${num(L)} / ${s} = ${some(across / 2, "hour")}, or ${some(60 * (across / 2), "minute")}`] },
      ],
      typed: { unit: "min", hint: "To come out straight across, it has to point partly against the drift. How much of its speed is left for the crossing?" },
      solution: [`Every hour the ${flow} carries it ${v} ${way} to the side, so it has to point partly against the ${flow} and win those ${v} ${way} back.`, `The ${c} ${way} of its own motion are the long side of a right triangle, and the ${v} ${way} are one short side.`, `That leaves √(${c}² − ${v}²) = √${num(c * c - v * v)} = ${s} ${speeds} for the crossing.`, `Out and back: ${num(2 * L)} / ${s} = ${some(across, "hour")}, or ${some(60 * across, "minute")}.`],
      sense: `That's more than the ${some((120 * L) / c, "minute")} without any ${flow}, but less than a trip along the ${flow}, which would take ${num(60 * along)}.`,
      proof: () => { const straight = solve((a) => c * Math.cos(a) - v, 0, Math.PI); return (120 * L) / (c * Math.sin(straight)); },
    };
  }
  if (r.chance(0.55)) {
    const L = r.pick([5, 8, 11, 16, 22, 30]), v = r.pick([20, 30, 40, 60, 230]), nm = r.pick([450, 500, 550, 600, 650]), b = round(v / 300000, 4), sq = round((v / 300000) ** 2, 4), late = L * sq, waves = late / (nm * 1e-9), turn = r.chance(0.5), right = turn ? 2 * waves : waves;
    if (right < 0.03) return null;
    return {
      question: `Two light beams race out and back over arms that are ${L} m long. One goes along a supposed ether wind of ${v} km/s${v === 230 ? ", the speed of the Sun in the Galaxy" : v === 30 ? ", the speed of the Earth around the Sun" : ""}, and the other goes across it. The light has a wavelength of ${nm} billionths of a meter. ${turn ? "Then the instrument is given a quarter turn. By how many waves should one beam shift relative to the other?" : "By how many waves should the beam along the wind come in behind the other?"}`,
      right: { value: right, why: `The loser is behind by ½ v²/c² of the ${2 * L} m trip, which is ${num(late, 4)} m or ${num(waves, 4)} waves.${turn ? ` After the turn it's ahead by just as much, so the shift is twice that, ${three(right)}.` : ""}` },
      wrong: [
        { value: turn ? waves : 2 * waves, why: turn ? "That's the delay in one position. After the turn the loser becomes the winner, so the shift is twice as large." : "You're right that the trip along gets longer by v²/c². But the trip across gets longer too, by half of that, so only the other half is left.", mistake: "left-out", work: [turn ? `${num(late, 4)} / (${num(nm * 1e-9)}) = ${num(waves, 4)} waves` : `${2 * L} × ${num(sq, 4)} / (${num(nm * 1e-9)}) = ${three(2 * waves)} waves`] },
        { value: ((turn ? 2 : 1) * L * b) / (nm * 1e-9), why: "You used v/c without squaring it. In the real race it's the square that makes the effect so tiny.", mistake: "no-square", work: [`v/c = ${num(b, 4)}`, `${turn ? "twice " : ""}${L} × ${num(b, 4)} / (${num(nm * 1e-9)}) = ${three(((turn ? 2 : 1) * L * b) / (nm * 1e-9))}`] },
        turn ? { value: 2 * right, why: "You treated only the trip along as delayed. The trip across gets longer too, by half as much, so only the other half is left.", mistake: "left-out", work: [`twice ${2 * L} × ${num(sq, 4)} / (${num(nm * 1e-9)}) = ${three(2 * right)} waves`] } : { value: right / 2, why: `The light goes out and back, so it travels ${2 * L} m, not ${L} m.`, mistake: "left-out", work: [`½ × ${num(sq, 4)} × ${L} = ${num(late / 2, 5)} m`, `${num(late / 2, 5)} / (${num(nm * 1e-9)}) = ${three(waves / 2)} waves`] },
      ],
      typed: { unit: "waves", hint: "The trip along gets longer by the fraction v²/c², and the trip across by half of that. What fraction is the difference? Turn it into meters, then into waves." },
      solution: [`v/c = ${v} / 300,000 = ${num(b, 4)}, and its square is ${num(sq, 4)}.`, "Dividing by 1 − v²/c² makes the trip along longer by the fraction v²/c². Dividing by the root makes the trip across longer by only half of that. So the loser is behind by ½ v²/c² of the whole trip.", `Out and back is ${2 * L} m, and ½ × ${num(sq, 4)} × ${2 * L} = ${num(late, 4)} m.`, `One wave is ${num(nm * 1e-9)} m long, so that's ${num(waves, 4)} waves.`, ...(turn ? [`After a quarter turn the arms have traded places. The beam that was ${num(waves, 4)} behind is now ${num(waves, 4)} ahead, a shift of ${three(right)} waves.`] : [])],
      sense: "The real instrument could show a shift of about a hundredth of a wave. Nothing like the expected shift ever turned up, not in 1887 and not in any search since.",
      proof: () => (((turn ? 2 : 1) * 2 * L * ((b * b) / (1 + Math.sqrt(1 - b * b)))) / (1 - b * b)) / (nm * 1e-9),
    };
  }
  const [c, v, s] = r.pick([[5, 3, 4], [5, 4, 3], [10, 6, 8], [10, 8, 6], [13, 5, 12], [15, 9, 12], [17, 8, 15], [25, 7, 24]] as const), L = c * r.pick([0.4, 0.5, 1, 2, 3, 4]), k = round(s / c, 4), k2 = round((v / c) ** 2, 4), short = round(1 - k2, 4), each = 1 / (c - v) + 1 / (c + v), l = L * k;
  return {
    question: `Two boats make ${c} km/h through the water of a river that flows at ${v} km/h. One goes ${num(L)} km straight across and back, and the other goes along the river and back. How far away can the second boat's turning point be if both are to get home at the same time?`,
    right: { value: l, why: `The trip along has to be shorter by the factor √(1 − v²/c²) = ${num(k, 4)}: ${num(L)} × ${num(k, 4)} = ${num(l)} km.` },
    wrong: [
      { value: L, why: "Over equal distances the boat along the river always loses, because with and against don't cancel.", mistake: "wind-cancels", work: [`the same ${num(L)} km`] },
      { value: L * short, why: "You shortened it by 1 − v²/c², which would make up for everything lost along the river. But the boat going across loses time too, so the root is enough.", mistake: "no-square", work: [`1 − ${num(k2, 4)} = ${num(short, 4)}`, `${num(L)} × ${num(short, 4)} = ${num(L * short)} km`] },
      { value: L / k, why: "You made the trip longer. The boat along the river is the slower one, so it needs a shorter trip.", mistake: "turned-around", work: [`${num(L)} / ${num(k, 4)} = ${num(L / k)} km`] },
      { value: L * (1 - v / c), why: "You subtracted the fraction v/c itself. It has to go through the square and the root.", mistake: "no-square", work: [`1 − ${num(v / c, 4)} = ${num(1 - v / c, 4)}`, `${num(L)} × ${num(1 - v / c, 4)} = ${num(L * (1 - v / c))} km`] },
    ],
    typed: { unit: "km", hint: "First find the time of the boat going across. Then ask how far the other one can go upstream and back in the same time." },
    solution: [`Going across leaves √(${c}² − ${v}²) = ${s} km/h. Out and back takes ${num(2 * L)} / ${s} = ${(2 * L) / s === 1 ? "1 hour" : `${num((2 * L) / s, 5)} hours`}.`, `Going along, each kilometer out and back takes 1/${c - v} + 1/${c + v} = ${num(each, 5)} hours.`, `So the turning point can be ${num((2 * L) / s, 5)} / ${num(each, 5)} = ${num(l)} km away.`, `That's ${num(L)} × √(1 − v²/c²) = ${num(L)} × ${num(k, 4)}, the same shrinking that FitzGerald and Lorentz proposed for the race of light.`],
    sense: "Moving light clocks need exactly this shortening too, or an upright one and one lying on its side wouldn't tick together.",
    proof: () => solve((q) => q / (c - v) + q / (c + v) - (2 * L) / (c * Math.sin(solve((a) => c * Math.cos(a) - v, 0, Math.PI))), 0, 5 * L),
  };
};

/** Moving clocks run slow: by how much, and what follows. */
const makeClocks = (r: Random, level: Level): Made | null => {
  if (level === 1) {
    const [share, f] = r.pick([["60%", 1.25], ["70%", 1.4], ["80%", 1.67], ["86.6%", 2], ["94.3%", 3], ["96.8%", 4], ["98%", 5]] as const), v = parseFloat(share) / 100;
    const [what, times, unit] = r.pick([["watches a movie", [1.5, 2, 2.5], "hours"], ["cooks and eats a meal", [40, 50, 60, 90], "minutes"], ["sleeps through the night", [6, 7, 8, 9], "hours"], ["listens to a song", [3, 4, 5], "minutes"], ["plays a game of chess", [2, 3, 4], "hours"], ["repairs an antenna", [20, 30, 45], "minutes"], ["reads a book", [5, 6, 10], "hours"]] as const), board = r.pick(times), home = board * f, back = r.chance(0.4), who = r.pick(PEOPLE);
    return {
      question: `At ${share} of light speed clocks run slow by a factor of about ${f}. ${who} flies past you at this speed and ${what}. ${back ? `By your clocks that takes ${some(round(home, 4), unit.slice(0, -1))}. How many ${unit} does ${who}'s watch count?` : `By ${who}'s watch that takes ${some(board, unit.slice(0, -1))}. How many ${unit} pass for you?`}`,
      right: back ? { value: board, why: `The moving watch is slow, so it counts less: ${num(home, 4)} / ${f} = ${some(board, unit.slice(0, -1))}.` } : { value: home, why: `More time passes for you: ${num(board)} × ${f} = ${some(round(home, 4), unit.slice(0, -1))}.` },
      wrong: [
        { value: back ? home * f : board / f, why: back ? "You multiplied. But the watch flying past is the slow one, so it has to count less than yours." : "You divided. But the watch flying past is the slow one, so yours has to be ahead.", mistake: "turned-around", work: [back ? `${num(home, 4)} × ${f} = ${num(home * f)}` : `${num(board)} / ${f} = ${num(board / f)}`] },
        { value: back ? home : board, why: `That would mean ${who}'s watch keeps your time. But every clock on board is slow for you, not only a light clock.`, mistake: "only-light-clocks", work: [`the same ${some(round(back ? home : board, 4), unit.slice(0, -1))}`] },
        { value: back ? home * (1 - v) : board * (1 + v), why: "You used the speed itself as the factor. The effect comes through the square and the root.", mistake: "no-square", work: [back ? `${num(home, 4)} × (1 − ${num(v)}) = ${num(home * (1 - v))}` : `${num(board)} × (1 + ${num(v)}) = ${num(board * (1 + v))}`] },
      ],
      typed: { unit, hint: "First say whose clock is the slow one. Then you know which of the two numbers has to be larger." },
      solution: [`For you ${who} is moving, so ${who}'s watch runs slow and shows less than your clocks.`, back ? `Yours count ${f} times as much as the watch does, so the watch counts ${num(home, 4)} / ${f} = ${some(board, unit.slice(0, -1))}.` : `For every ${unit.slice(0, -1)} on the watch, ${f} pass for you: ${num(board)} × ${f} = ${some(round(home, 4), unit.slice(0, -1))}.`],
      sense: `For ${who} nothing is strange. By the watch on board it takes as long as it always does.`,
      proof: () => (back ? home / tick(v) : board * tick(v)),
    };
  }
  if (level === 2) {
    if (r.chance(0.5)) {
      const v = r.pick([0.28, 0.5, 0.6, 0.8, 0.9, 0.95, 0.96, 0.98, 0.99]), t = r.pick([1, 2, 3, 4, 5, 6, 8, 10, 12, 20, 30]), [craft, what, unit] = r.pick([["A ship", "the crew's clock counts", "hours"], ["A rocket", "the pilot's watch counts", "minutes"], ["A probe", "its calendar counts", "years"], ["A probe", "its atomic clock counts", "seconds"]] as const), g = gamma(v);
      return {
        question: `${craft} flies past at a steady ${v} c. While ${what} ${num(t)} ${t === 1 ? unit.slice(0, -1) : unit}, how many ${unit} pass for you?`,
        right: { value: t * g, why: `√(1 − ${v}²) = ${num(root(v), 4)}, so clocks on board are slow by the factor 1/${num(root(v), 4)} = ${num(g, 5)}. ${num(t)} × ${num(g, 5)} = ${some(t * g, unit.slice(0, -1))}.` },
        wrong: [
          { value: t * root(v), why: "You multiplied by the root, which makes your time the shorter one. But the clock on board is the slow one.", mistake: "turned-around", work: [`${num(t)} × ${num(root(v), 4)} = ${num(t * root(v))}`] },
          { value: t / left(v), why: `You divided by 1 − v²/c² = ${num(left(v), 4)}. You still need the root of that.`, mistake: "stopped-early", work: [`${num(t)} / ${num(left(v), 4)} = ${num(t / left(v))}`] },
          { value: t / (1 - v), why: "You used v/c without the square and the root.", mistake: "no-square", work: [`${num(t)} / (1 − ${v}) = ${num(t / (1 - v))}`] },
          { value: t, why: "That's the time on board. More has passed for you, because every clock on board runs slow.", mistake: "only-light-clocks", work: [`${some(t, unit.slice(0, -1))}, as on board`] },
        ],
        typed: { unit, hint: "Square the fraction of light speed, subtract it from 1, and take the root. That root is how fast the clock on board runs for you." },
        solution: [`v²/c² = ${v}² = ${num(v * v, 4)}, and 1 − ${num(v * v, 4)} = ${num(left(v), 4)}.`, `The root is ${num(root(v), 4)}, so for every one of your ${unit}, the clock on board counts only ${num(root(v), 4)}.`, `For it to count ${num(t)}, you need ${num(t)} / ${num(root(v), 4)} = ${some(t * g, unit.slice(0, -1))}.`],
        sense: v < 0.4 ? "At 28% of light speed the effect is still small, only 4%." : v > 0.94 ? "This close to light speed the factor grows quickly." : "The factor is 1 for things at rest and grows without limit as you get close to c.",
        // The number c² t² − x² is the same for both sides. For them x is 0.
        proof: () => solve((q) => q * q - (v * q) ** 2 - t * t, t, 1000 * t),
      };
    }
    const [name, life, digits] = r.pick([["muon", 2.2, "2.2 millionths of a second"], ["charged pion", 0.026, "0.026 millionths of a second"], ["charged kaon", 0.0124, "0.0124 millionths of a second"]] as const), v = r.pick([0.8, 0.9, 0.95, 0.98, 0.99, 0.995, 0.998]), g = gamma(v), plain = v * 300 * life, d = plain * g;
    return {
      question: `At rest a ${name} lives ${digits} on average. A beam of them flies at ${num(v)} c. How many meters does a ${name} like that get on average before it breaks up? Light goes 300 m in a millionth of a second.`,
      right: { value: d, why: `By our clocks it lives γ = ${num(g, 5)} times as long, and it covers ${num(v * 300)} m in each millionth of a second. That makes ${num(d)} m.` },
      wrong: [
        { value: plain, why: `You used its lifetime at rest. By our clocks everything about a fast ${name} takes longer, including breaking up.`, mistake: "only-light-clocks", work: [`${num(v * 300)} × ${num(life)} = ${num(plain, 5)} m`] },
        { value: plain / g, why: "You divided by γ. For us its inner clock is slow, so it lives longer and gets farther, not less far.", mistake: "turned-around", work: [`${num(plain, 5)} / ${num(g, 5)} = ${num(plain / g)} m`] },
        { value: plain / left(v), why: `You divided by 1 − v²/c² = ${num(left(v), 4)}. You still need the root of that.`, mistake: "stopped-early", work: [`${num(plain, 5)} / ${num(left(v), 4)} = ${num(plain / left(v))} m`] },
      ],
      typed: { unit: "m", hint: "How long does it live by our clocks? Find that first, then multiply by its speed." },
      solution: [`v²/c² = ${num(v * v, 4)}, so 1 − v²/c² = ${num(left(v), 4)}, and the root is ${num(root(v), 4)}.`, `γ = 1 / ${num(root(v), 4)} = ${num(g, 5)}. By our clocks it lives ${num(life)} × ${num(g, 5)} = ${num(life * g, 4)} millionths of a second.`, `It covers ${num(v)} × 300 = ${num(v * 300)} m in each of those, so ${num(v * 300)} × ${num(life * g, 4)} = ${num(d)} m.`],
      sense: `If its clock didn't run slow, it would get only ${num(plain, 5)} m. ${name === "muon" ? "That's why so many muons from high up in the air make it to the ground." : "In the laboratory you can count them along the beam, and they really do get this far."}`,
      proof: () => { const t = solve((q) => q * q - (v * q) ** 2 - life * life, life, 1000 * life); return 300 * v * t; },
    };
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const [star, D] = r.pick([["the nearest star beyond the Sun, 4.2", 4.2], ["Sirius, 8.6", 8.6], ["a star 6", 6], ["a star 12", 12], ["Vega, 25", 25], ["a star 40", 40], ["a star 100", 100]] as const), v = r.pick([0.6, 0.8, 0.9, 0.96, 0.99, 0.995]), home = round(D / v, 4), board = home * root(v);
    return {
      question: `A ship flies to ${star} light-years away as we measure it, at a steady ${num(v)} c. How many years pass for the crew on the way?`,
      right: { value: board, why: `By our clocks it takes ${num(D)} / ${num(v)} = ${some(home, "year")}. The clocks on board are slow and count only ${num(root(v), 4)} of that, which is ${some(board, "year")}.` },
      wrong: [
        { value: home, why: "That's the time by our clocks. Less time passes on board.", mistake: "stopped-early", work: [`${num(D)} / ${num(v)} = ${some(home, "year")}`] },
        { value: home / root(v), why: "You made the crew's time longer. But for us their clocks run slow, so they count less.", mistake: "turned-around", work: [`${num(home, 4)} / ${num(root(v), 4)} = ${some(home / root(v), "year")}`] },
        { value: home * left(v), why: `You multiplied by 1 − v²/c² = ${num(left(v), 4)}. You still need the root of that.`, mistake: "no-square", work: [`${num(home, 4)} × ${num(left(v), 4)} = ${some(home * left(v), "year")}`] },
      ],
      typed: { unit: "years", hint: "First find the time by our clocks, using our distance. Then ask how much of it a moving clock counts." },
      solution: [`For us the distance is ${num(D)} light-years, and at ${num(v)} c that takes ${num(D)} / ${num(v)} = ${some(home, "year")}.`, `√(1 − ${num(v)}²) = ${num(root(v), 4)}, and that's the fraction of our time that the clocks on board count.`, `So the crew counts ${num(home, 4)} × ${num(root(v), 4)} = ${some(board, "year")}.`],
      sense: `The crew agrees, but for a different reason. For them the distance is only ${num(D)} × ${num(root(v), 4)} = ${num(D * root(v))} light-years. Nobody went faster than light.`,
      proof: () => seenBy(v, D, D / v).T,
    };
  }
  if (kind === 1) {
    const [T, t] = r.pick([[3, 5], [4, 5], [5, 13], [12, 13], [8, 17], [15, 17], [7, 25], [24, 25], [6, 10], [9, 15], [12, 20], [20, 29], [1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5]] as const), v = Math.sqrt(1 - (T / t) ** 2), unit = r.pick(["hour", "minute", "year", "second"]);
    return {
      question: `A probe flies past at a steady speed. While our clocks count ${t} ${unit}s, its clock counts only ${T === 1 ? `1 ${unit}` : `${T} ${unit}s`}. How fast is it, as a fraction of light speed?`,
      right: { value: v, why: `The root √(1 − v²/c²) is ${T}/${t}. So v²/c² = 1 − (${T}/${t})² = ${num(v * v, 4)}, and v = ${num(v)} c.` },
      wrong: [
        { value: 1 - T / t, why: `Its clock loses ${num(1 - T / t)} of the time, but that isn't its speed. There's a square and a root in between.`, mistake: "no-square", work: [`1 − ${T}/${t} = ${num(1 - T / t)}`] },
        { value: v * v, why: `${num(v * v, 4)} is v²/c². You still need the root of that.`, mistake: "stopped-early", work: [`1 − (${T}/${t})² = ${num(v * v, 4)}`] },
        { value: T / t, why: "That's how fast its clock runs. The faster the probe goes, the smaller this number gets.", mistake: "stopped-early", work: [`${T} / ${t} = ${num(T / t)}`] },
      ],
      typed: { unit: "c", hint: "Which root tells you how slowly a moving clock runs? Set it equal to the ratio of the two times, then undo it step by step." },
      solution: [`A moving clock counts the fraction √(1 − v²/c²) of our time. Here that's ${T}/${t} = ${num(T / t)}.`, `Square both sides: 1 − v²/c² = ${num((T / t) ** 2, 4)}.`, `So v²/c² = 1 − ${num((T / t) ** 2, 4)} = ${num(v * v, 4)}.`, `The root is ${num(v)}, so the probe is flying at ${num(v)} c.`],
      sense: `Even to lose a tenth of the time, a clock has to fly at 0.44 c, so ${num(v)} c is believable for ${T} out of ${t}.`,
      proof: () => solve((q) => tick(q) - t / T, 0.01, 0.9999),
    };
  }
  const [who, v, spans] = r.pick([["An airliner", 250, [[8, "hours", 3600], [10, "hours", 3600], [12, "hours", 3600]]], ["The space station", 7660, [[1, "day", 86400], [7, "days", 86400], [180, "days", 86400]]], ["A navigation satellite", 3870, [[1, "day", 86400], [10, "days", 86400], [30, "days", 86400]]], ["A high-speed train", 80, [[3, "hours", 3600], [5, "hours", 3600]]], ["A probe on its way out of the solar system", 17000, [[1, "day", 86400], [10, "days", 86400], [365, "days", 86400]]], ["A racing car", 90, [[2, "hours", 3600], [3, "hours", 3600]]], ["The Moon in its orbit around us", 1022, [[1, "day", 86400], [27, "days", 86400]]]] as const), [n, unit, sec] = r.pick<readonly [number, string, number]>(spans), b = round(v / 3e8, 4), sq = round((v / 3e8) ** 2, 4), t = n * sec, lag = round((sq / 2) * t, 5);
  const [scale, small] = lag > 1e-4 ? [1e3, "thousandths of a second"] : lag > 1e-7 ? [1e6, "millionths of a second"] : [1e9, "billionths of a second"];
  return {
    question: `${who} moves at ${num(v)} m/s. By how many ${small} does a clock on it fall behind ours in ${num(n)} ${unit}, just because of its speed? Take c = 3 × 10⁸ m/s.`,
    right: { value: lag * scale, why: `For slow things the fraction lost is ½ v²/c² = ${num(sq / 2, 5)}. Times ${num(t)} seconds, that's ${num(lag, 4)} s.` },
    wrong: [
      { value: 2 * lag * scale, why: "The ½ is missing. The root is only half as far from 1 as the number under it.", mistake: "no-square", work: [`v²/c² × t = ${num(sq, 4)} × ${num(t)} = ${num(2 * lag)} s`] },
      { value: b * t * scale, why: "You used v/c without squaring it. At everyday speeds the effect is far smaller than that.", mistake: "no-square", work: [`v/c × t = ${num(b, 4)} × ${num(t)} = ${num(b * t)} s`] },
      { value: lag * scale * 1000, why: "The digits are right, but the number is a thousand times too large.", mistake: "lost-unit", work: [`${num(lag, 4)} s turned into the wrong small unit`] },
      { value: lag * scale * 1e-3, why: "The digits are right, but the number is a thousand times too small.", mistake: "lost-unit", work: [`${num(lag, 4)} s turned into the wrong small unit`] },
    ],
    typed: { unit: small, hint: "At low speed 1/√(1 − v²/c²) is nearly 1 + ½ v²/c². So what fraction of the time is lost?" },
    solution: [`v/c = ${num(v)} / (3 × 10⁸) = ${num(b, 4)}, and its square is ${num(sq, 4)}.`, `The root √(1 − v²/c²) is nearly 1 − ½ v²/c², so the clock loses the fraction ${num(sq / 2, 5)} of the time.`, `${num(n)} ${unit} ${n === 1 ? "has" : "have"} ${num(t)} seconds: ${num(sq / 2, 5)} × ${num(t)} = ${num(lag, 4)} s.`, `That's ${num(lag * scale)} ${small}.`],
    sense: "No watch would show that, but atomic clocks do. (High above the ground gravity affects clocks too. That's a separate effect, and it comes in a later lesson.)",
    proof: () => ((t * (b * b)) / (1 + Math.sqrt(1 - b * b))) * scale,
  };
};

/** Moving things are shorter along their motion. */
const makeRulers = (r: Random, level: Level): Made | null => {
  /** Where is the front end for you at the moment when the tail is at 0? Found with the rule for the place, by trying. */
  const marked = (own: number, v: number) => solve((x) => seenBy(v, x, 0).X - own, 0, own * 1.0001);
  if (level === 1) {
    const [share, f, v] = r.pick([["60%", 0.8, 0.6], ["80%", 0.6, 0.8], ["86.6%", 0.5, 0.866], ["96%", 0.28, 0.96], ["95.4%", 0.3, 0.954], ["28%", 0.96, 0.28], ["98%", 0.2, 0.98]] as const), [thing, longs, wide] = r.pick([["rocket", [40, 50, 100, 150, 200], 10], ["spaceship", [60, 80, 120, 300], 20], ["space train", [200, 400, 500], 5], ["probe", [5, 10, 15], 3]] as const), L = r.pick(longs), kind = r.int(0, 3);
    if (kind === 0) return {
      question: `For its crew a ${thing} is ${L} m long and ${wide} m wide. It flies past you lengthwise at ${share} of light speed, where √(1 − v²/c²) = ${f}. How wide do you measure it to be?`,
      right: { value: wide, why: `Nothing changes across the motion, so it's ${wide} m wide for you too. Only its length is different.` },
      wrong: [
        { value: wide * f, why: "Only lengths along the motion get shorter. The width lies across it.", mistake: "squeezed", work: [`${wide} × ${f} = ${num(wide * f)} m`] },
        { value: L * f, why: "That's its length for you. The question asks for the width.", mistake: "stopped-early", work: [`${L} × ${f} = ${num(L * f, 4)} m`] },
        { value: wide / f, why: "It doesn't bulge out to the sides either. Nothing is being squeezed.", mistake: "squeezed", work: [`${wide} / ${f} = ${num(wide / f)} m`] },
      ],
      typed: { unit: "m", hint: "Which way is it flying, and which way does the width lie?" },
      solution: [`The motion is along the length, so the length is shorter for you: ${L} × ${f} = ${num(L * f, 4)} m.`, `The width lies across the motion, where both sides have to agree. It stays ${wide} m.`],
      sense: "Picture two equal hoops flying through each other. Neither one can be the narrower one for both sides.",
      proof: () => { const gap = 1, t = tick(v) * gap; return wide * Math.sqrt(t * t - (v * t) ** 2); },
    };
    const own = kind === 1, l = L * f;
    return {
      question: own ? `A ${thing} flies past you at ${share} of light speed, where √(1 − v²/c²) = ${f}. You measure a length of ${num(l)} m. How long is it for its crew?` : `A ${thing} is ${L} m long for its crew. It flies past you at ${share} of light speed, where √(1 − v²/c²) = ${f}. How long do you measure it to be?`,
      right: own ? { value: L, why: `For the crew it's longer than for you: ${num(l)} / ${f} = ${L} m.` } : { value: l, why: `Moving things are shorter along their motion: ${L} × ${f} = ${num(l)} m.` },
      wrong: [
        { value: own ? l * f : L / f, why: own ? "You shortened it a second time. The crew rides with it, so they find the largest length of all." : "You made it longer. Only the crew, who ride with it, find its full length.", mistake: "turned-around", work: [own ? `${num(l)} × ${f} = ${num(l * f)} m` : `${L} / ${f} = ${num(L / f, 4)} m`] },
        { value: own ? l : L, why: "That would mean both sides find the same length. They do only when neither is moving relative to the other.", mistake: "newton-forever", work: [`the same ${num(own ? l : L)} m`] },
        { value: own ? l / f / f : L * f * f, why: "You used the root twice. A length changes by the root only once.", mistake: "no-square", work: [own ? `${num(l)} / ${f}² = ${num(l / f / f)} m` : `${L} × ${f}² = ${num(L * f * f)} m`] },
      ],
      typed: { unit: "m", hint: "Who finds the larger length: the one riding with it, or the one it flies past?" },
      solution: [`The crew is at rest relative to the ${thing}, so they find its full length.`, own ? `You find only ${f} of that, so the full length is ${num(l)} / ${f} = ${L} m.` : `You find only ${f} of that: ${L} × ${f} = ${num(l)} m.`],
      sense: "The crew doesn't notice anything. By their rulers you're the one who's short.",
      proof: () => (own ? solve((q) => marked(q, v) - l, l, 100 * l) : marked(L, v)),
    };
  }
  if (level === 2) {
    const v = r.pick([0.28, 0.5, 0.6, 0.7, 0.8, 0.9, 0.95, 0.96, 0.98, 0.99]), f = root(v), L = r.pick([30, 45, 60, 75, 90, 120, 150, 180, 240, 300, 600]), thing = r.pick(["spaceship", "space train", "rocket"]);
    if (r.chance(0.45)) return {
      question: `A ${thing} that's ${L} m long for its crew flies past you at a steady ${v} c. How long do you measure it to be?`,
      right: { value: L * f, why: `√(1 − ${v}²) = ${num(f, 4)}, and ${L} × ${num(f, 4)} = ${num(L * f, 4)} m.` },
      wrong: [
        { value: L * (1 - v), why: "You subtracted the fraction v/c itself. First you have to square it, subtract that from 1, and take the root.", mistake: "no-square", work: [`${L} × (1 − ${v}) = ${num(L * (1 - v))} m`] },
        { value: L * left(v), why: `You multiplied by 1 − v²/c² = ${num(left(v), 4)}. You still need the root of that.`, mistake: "stopped-early", work: [`${L} × ${num(left(v), 4)} = ${num(L * left(v))} m`] },
        { value: L / f, why: "You made it longer. The full length belongs to the crew, and everybody else finds less.", mistake: "turned-around", work: [`${L} / ${num(f, 4)} = ${num(L / f, 4)} m`] },
      ],
      typed: { unit: "m", hint: "Square the fraction of light speed, subtract it from 1, and take the root. Then ask: longer or shorter?" },
      solution: [`${v}² = ${num(v * v, 4)}, and 1 − ${num(v * v, 4)} = ${num(left(v), 4)}.`, `The root is ${num(f, 4)}, and that's the fraction of the length you measure.`, `${L} × ${num(f, 4)} = ${num(L * f, 4)} m.`],
      sense: v < 0.4 ? "Even at 28% of light speed it's only 4% shorter. No wonder nobody ever noticed it with trains." : `That's less than the crew's ${L} m, as it has to be.`,
      proof: () => marked(L, v),
    };
    const t = (L * f) / (300 * v);
    return {
      question: `A ${thing} is ${L} m long for its crew and flies past you at ${v} c. By your clock, how long is it from the moment its tip passes you until its tail does? Light goes 300 m in a millionth of a second.`,
      right: { value: t, why: `For you it's ${L} × ${num(f, 4)} = ${num(L * f, 4)} m long, and it covers ${num(300 * v)} m in each millionth of a second, so it takes ${num(t)} of them.` },
      wrong: [
        { value: L / (300 * v), why: `You combined the crew's length of ${L} m with your own clock. By your rulers the ship is shorter.`, mistake: "mixed-sides", work: [`${L} / ${num(300 * v)} = ${num(L / (300 * v))}`] },
        { value: L / (300 * v * f), why: "You made the ship longer for you. The full length belongs to the crew.", mistake: "turned-around", work: [`${L} / ${num(f, 4)} = ${num(L / f, 4)} m`, `${num(L / f, 4)} / ${num(300 * v)} = ${num(L / (300 * v * f))}`] },
        { value: (L * f) / 300, why: `You let it pass at the speed of light, but it covers only ${num(300 * v)} m in each millionth of a second.`, mistake: "left-out", work: [`${num(L * f, 4)} / 300 = ${three((L * f) / 300)}`] },
      ],
      typed: { unit: "millionths of a second", hint: "Stay on your side: the ship's length as you measure it, divided by its speed." },
      solution: [`√(1 − ${v}²) = ${num(f, 4)}, so for you the ship is ${L} × ${num(f, 4)} = ${num(L * f, 4)} m long.`, `It covers ${v} × 300 = ${num(300 * v)} m in each millionth of a second.`, `Your time is ${num(L * f, 4)} / ${num(300 * v)} = ${num(t)} millionths of a second.`],
      sense: `The crew sees you go by along all ${L} m, which takes ${num(L / (300 * v))} by their clocks. They say your clock is slow, and that explains the difference.`,
      proof: () => L / (300 * v) / tick(v),
    };
  }
  if (r.chance(0.5)) {
    const [own, seen, hall, thing] = r.pick([[500, 300, "a tunnel", "train"], [500, 400, "a tunnel", "train"], [400, 320, "a tunnel", "train"], [250, 200, "a hangar", "ship"], [100, 60, "a hangar", "ship"], [130, 50, "a hangar", "ship"], [600, 450, "a tunnel", "train"], [80, 40, "a hangar", "ship"], [340, 160, "a tunnel", "train"], [200, 190, "a hangar", "ship"], [100, 90, "a hangar", "ship"], [1000, 700, "a tunnel", "train"]] as const), f = seen / own, v = root(f);
    return {
      question: `${capital(an(own))} m long ${thing}, measured on board, flies through ${hall} that's ${seen} m long for the people standing in it. How fast must it fly, as a fraction of light speed, so that for these people it just fits inside for a moment?`,
      right: { value: v, why: `For them it has to be ${seen} / ${own} = ${num(f, 4)} times as long. So 1 − v²/c² = ${num(f * f, 4)}, and v = ${num(v)} c.` },
      wrong: [
        { value: 1 - f, why: `It has to lose ${num(1 - f)} of its length, but that isn't its speed. There's a square and a root in between.`, mistake: "no-square", work: [`1 − ${num(f, 4)} = ${num(1 - f)}`] },
        { value: left(f), why: `${num(left(f), 4)} is v²/c². You still need the root of that.`, mistake: "stopped-early", work: [`1 − ${num(f * f, 4)} = ${num(left(f), 4)}`] },
        { value: f, why: "That's how short it has to get, not how fast it has to go. The faster it goes, the smaller this number gets.", mistake: "stopped-early", work: [`${seen} / ${own} = ${num(f, 4)}`] },
      ],
      typed: { unit: "c", hint: "By what factor does it have to be shorter for the people in there? Set the root equal to that and undo it step by step." },
      solution: [`It has to shrink to ${seen} / ${own} = ${num(f, 4)} of its length, so √(1 − v²/c²) = ${num(f, 4)}.`, `Square both sides: 1 − v²/c² = ${num(f * f, 4)}, so v²/c² = ${num(left(f), 4)}.`, `The root is ${num(v)}, so it has to fly at ${num(v)} c.`],
      sense: `For the crew it's the ${hall.slice(2)} that's short, only ${num(seen * f)} m, so they never fit inside. By their clocks the front end has already left when the rear end comes in. The two sides disagree about what happens at the same moment.`,
      proof: () => solve((q) => marked(own, q) - seen, 0.001, 0.9999),
    };
  }
  const v = r.pick([0.6, 0.8, 0.28, 0.96]), f = root(v), hall = r.pick([100, 150, 200, 250, 300, 500]), own = round(hall * r.pick([1.1, 1.2, 1.4, 1.5]), 4), inside = hall * f, out = own - inside;
  return {
    question: `A train is ${num(own)} m long for its driver, and a tunnel is ${hall} m long on the map. The train rushes through at ${v} c. For the driver, how many meters of the train are outside at the moment when the middle of the train is in the middle of the tunnel?`,
    right: { value: out, why: `For the driver the tunnel is moving, so it's only ${hall} × ${num(f, 4)} = ${num(inside, 4)} m long. That leaves ${num(own)} − ${num(inside, 4)} = ${num(out)} m sticking out.` },
    wrong: [
      { value: own - hall, why: "You took the tunnel's length from the map. For the driver the tunnel is rushing past, so it's shorter.", mistake: "mixed-sides", work: [`${num(own)} − ${hall} = ${num(own - hall)} m`] },
      { value: Math.max(0, own * f - hall), why: "You shortened the train, which is how someone standing at the tunnel sees it. For the driver the train is at rest.", mistake: "truly-at-rest", work: [`${num(own)} × ${num(f, 4)} = ${num(own * f)} m`, own * f > hall ? `${num(own * f)} − ${hall} = ${num(own * f - hall)} m` : "shorter than the tunnel, so nothing is outside"] },
      { value: (own - hall) * f, why: "You shortened both. For the driver only the tunnel is moving, so only the tunnel is shorter.", mistake: "mixed-sides", work: [`(${num(own)} − ${hall}) × ${num(f, 4)} = ${num((own - hall) * f)} m`] },
    ],
    typed: { unit: "m", hint: "Sit next to the driver. What's moving for you, and what's standing still?" },
    solution: [`For the driver the train is standing still and has its full ${num(own)} m.`, `The tunnel comes flying at ${v} c. √(1 − ${v}²) = ${num(f, 4)}, so it's ${hall} × ${num(f, 4)} = ${num(inside, 4)} m long.`, `That much of the train is inside, so ${num(own)} − ${num(inside, 4)} = ${num(out)} m are outside.`],
    sense: own * f < hall ? `For people at the tunnel the train is only ${num(own * f)} m long and fits in completely. Both are right, because they mean different moments.` : `For people at the tunnel the train is ${num(own * f)} m long. They see it stick out too, but by less.`,
    proof: () => own - marked(hall, v),
  };
};

/** At the same time: for whom? */
const makeNow = fromCases({
  1: [
    (r) => {
      const [box, a, b, watch] = r.pick([["a train car", "rear door", "front door", "on the platform"], ["a long bus", "rear window", "front window", "at the roadside"], ["a spaceship", "clock at the tail", "clock at the nose", "on a small moon"], ["a long ferry", "cabin wall at the rear", "cabin wall at the front", "on the shore"]] as const);
      return {
        question: `A lamp flashes exactly in the middle of ${box} that's moving past you. You're standing ${watch}. For you, where does the light arrive first?`,
        right: [`At the ${a}`, "It comes to meet the light, while the other end runs away. The light goes at the same speed both ways."],
        wrong: [["At both ends at the same time", "That's true for the people inside. For you, the two ends move while the light is on its way.", "one-true-now"], [`At the ${b}, because the motion carries the light forward`, "The lamp gives its light no boost. It goes at c both ways, for you too.", "light-gets-push"]],
        solution: ["For you the light goes at c in both directions, however the lamp is moving.", `While it's on its way, the ${a} moves toward the place of the flash and the ${b} moves away from it.`, `So the light has a shorter trip to the ${a} and gets there first.`],
        sense: "For the people inside, both ends stand still at equal distances, so the light arrives at the same time. Both of you are right.",
        because: `Draw it at the moment when the light reaches the ${a}. The light going forward has gone just as far, but the ${b} has moved on and is still ahead of it.`,
      };
    },
    (r) => {
      const what = r.pick(["Two flares, one above the other,", "Two fireworks at the same spot", "Two bells in one tower", "A flashbulb and a buzzer in the same box"]), v = r.pick(["half of light speed", "80% of light speed", "90% of light speed"]), up = what.includes("above") || what.includes("bells");
      return {
        question: `${what} go off at the same moment for you. A ship flies past horizontally at ${v}. Was it the same moment for its crew?`,
        right: ["Yes, for the crew too", up ? "The two aren't apart along the direction of flight, only up and down, so both sides agree." : "When things happen at the same place, everybody agrees on whether they happened together."],
        wrong: [["No, moving observers never agree on that", "They disagree only if one event is farther along the direction of flight than the other.", "left-out"], ["Yes, because the same moment is the same for everyone", "Yes is right here, but not for this reason. If one of them were far ahead along the flight, the crew would disagree.", "one-true-now"]],
        solution: ["The crew's time is T = γ (t − v x/c²), and the two events have the same t for you.", "What could make a difference is x, the place along the flight. Here it's the same for both.", "So T is the same for both too."],
        sense: "If two things meet at one place, they meet for everyone.",
        because: "Put someone exactly between the two. Both signals reach that person at once, and that's a fact for everybody. For the crew, too, both signals had equally far to go.",
      };
    },
    (r) => {
      const v = r.pick([60, 80, 90]), a = r.pick(PEOPLE);
      return {
        question: `${a} flies past the Earth at a steady ${v}% of light speed. We find that ${a}'s clocks run slow. What does ${a} find out about ours?`,
        right: ["They run slow, by the same factor", `For ${a} we're the ones who are moving, and the rule is the same for both.`],
        wrong: [["They run fast, so that it all fits", "Then you could tell who's truly moving. Steady motion has to look the same from both sides.", "truly-at-rest"], ["They run normally, because the Earth isn't moving", "Relative to what? The Earth has no special place in the rule.", "truly-at-rest"]],
        solution: [`${a} can say: I'm standing still, and the Earth is flying past.`, "All the laws hold for both sides, so moving clocks run slow for both.", "The speed is the same, so the factor is the same too."],
        sense: "When two people walk away from each other, each sees the other get smaller, and nobody thinks that's a contradiction.",
        because: "If both sides agreed on which clock was slow, that clock would be marked as the moving one, and there would be such a thing as true rest.",
      };
    },
    (r) => {
      const [first, second] = r.pick([["the tail", "the nose"], ["the rearmost cabin", "the foremost cabin"], ["the stern", "the bow"]] as const), v = r.pick([0.5, 0.6, 0.8]);
      return {
        question: `A very long spaceship flies past you at ${v} c. The crew has set two clocks to the same time, one in ${first} and one in ${second}. You read both at one moment of yours. What do you find?`,
        right: [`The one in ${second} is behind`, "The front clock lags by v L/c², so the farther forward it is, the more it lags."],
        wrong: [["They show the same, because the crew set them carefully", "The crew did set them together, but by their “now”. Yours is different, so for you the clocks weren't started together.", "one-true-now"], [`The one in ${second} is ahead`, "It's the other way around. For you the starting signal had to chase the front end, so it got there late.", "lost-sign"]],
        solution: ["Say the crew starts both clocks with a flash from the middle. For them the light reaches both at once.", "For you the rear end comes to meet the light, and the front end runs away from it.", `So the clock in ${second} was started later. It's behind, and it stays behind.`],
        sense: "For a real 400 m train the difference is less than a millionth of a millionth of a second.",
        because: "The rule says T = γ (t − v x/c²). At one t of yours, a larger x gives a smaller T.",
      };
    },
  ],
  2: [
    (r) => {
      const [event, place] = r.pick([["Lightning strikes", "the track"], ["Signal lights flash", "the track"], ["Two sparks jump", "the rail"]] as const), who = r.pick(PEOPLE);
      return {
        question: `${event} at two places along ${place}, at the same moment for people standing next to it. ${who} is riding past in a very fast train, exactly halfway between the two places at that moment. Which one came first for ${who}?`,
        right: ["The one ahead of the train", "If you're moving toward one of the two events, that one happened earlier for you."],
        wrong: [["Neither, they came at the same moment", "That's true for the people beside the track. A fast rider has a different “now”.", "one-true-now"], ["The one behind, because the train has already passed it", "It doesn't matter which one was passed first. What counts is T = γ (t − v x/c²), and there a larger x gives an earlier T.", "lost-sign"]],
        solution: [`Seen from the track, ${who} is moving toward the light from the front and away from the light from the rear, so the light from the front gets to ${who} first.`, `For ${who} both places were equally far away, and light always goes at c.`, "Equal distances at equal speed take equal times, so the light that came in first also set out first.", `For ${who} the event ahead was the earlier one.`],
        sense: `The rule says the same thing. With t = 0 for both, T is −γ v x/c², which is below zero for the one ahead.`,
        because: `If the two were simultaneous for ${who} too, both lights would have to get to ${who} together, and people at the track can see that they don't.`,
      };
    },
    (r) => {
      const a = r.pick([4, 8, 12]), b = a * 1.25;
      return {
        question: `A ship passes at 0.6 c. As it flies by a clock of ours far down the line, its own clock shows ${a} seconds and ours shows ${num(b, 4)}. Which of these do we and the crew agree on?`,
        right: [`That the two clocks showed ${a} and ${num(b, 4)} as they met`, "What two clocks show right next to each other is a fact for everyone."],
        wrong: [["That the clock on the ship runs slow", "We say so. The crew says that our clock down the line was set ahead of our others, and that it's the one running slow.", "truly-at-rest"], [`That ${some(b, "second")} have passed since the start`, `We say so. For the crew only ${a} seconds have passed.`, "one-true-now"]],
        solution: ["Two clocks meet at one place. A single photo shows both faces, and nobody can argue with it.", "What it means is another matter. We're comparing the ship's one clock with two clocks of ours, one at the start and one down the line.", "The crew doesn't accept that those two clocks of ours were set together.", "So we agree on the photo and disagree about which clock is slow."],
        sense: "All the arguments in relativity are about clocks far away. At one place there's never any.",
        because: "If they disagreed about what the clocks showed, a photo would settle it, and one side would be proved wrong.",
      };
    },
    (r) => {
      const v = r.pick([0.6, 0.8]), L = r.pick([100, 200, 300]);
      return {
        question: `Two equal ships, each ${L} m long for its own crew, fly past each other at ${v} c. Each crew measures the other ship and gets only ${num(L * root(v))} m. How can both be right?`,
        right: ["Each marks both ends at one moment, but by its own “now”", "To measure a moving ship, you mark its nose and its tail at the same moment. The two crews disagree about what “the same moment” is."],
        wrong: [["Only one can be right, the one that's truly standing still", "You can't show that either one is standing still. Both measurements are good.", "truly-at-rest"], ["Both ships are really squeezed together by their speed", "Nobody on board feels anything, and each crew finds its own ship as long as ever.", "squeezed"]],
        solution: ["To get the length of something flying past, you mark where its nose and its tail are at the same moment.", "The first crew does that at one moment of theirs. But for the second crew the two marks were made at different moments, the nose first.", "In between, their own ship didn't move, but the others' ruler did. So of course, they say, the result came out too short.", "And the first crew says exactly the same about the second crew's measurement."],
        sense: "The disagreement about lengths and the disagreement about “now” are the same thing.",
        because: "If they agreed about moments, the two results would contradict each other. Because they don't, each side can explain what the other one got.",
      };
    },
    (r) => {
      const [here, far, dist] = r.pick([["on the Earth", "on Mars", "20 light-minutes"], ["on the Earth", "near Jupiter", "40 light-minutes"], ["on the Moon", "on Mars", "10 light-minutes"]] as const), what = r.pick(["a robot arm breaks", "a volcano starts to smoke", "a probe switches itself off"]);
      return {
        question: `"Right now, at this very moment, ${what} ${far}," says someone ${here}. The distance is ${dist}. What's true about this "right now"?`,
        right: ["It depends on who says it: for a fast traveler, it's another moment there", "Two events far apart can be simultaneous for one person and not for another."],
        wrong: [["It's one moment for the whole universe, only the news takes time to arrive", "The news does take time. But even after you subtract that, people who move differently get different results.", "one-true-now"], ["It has no meaning at all, since you can't know anything about distant times", "You can. Light and good clocks give each observer a clear answer. It just isn't the same for everyone.", "left-out"]],
        solution: [`Send a light signal there and back. It left at one time and came home at another, and for someone ${here} the moment halfway between is when it was "there".`, "A traveler flying past does the same with light signals of their own.", "In the rule T = γ (t − v x/c²) the distant place comes in through x, so the traveler gets a different moment.", "So \"now\" in a distant place always belongs to some observer."],
        sense: "At the speed of a rocket the difference is a small part of a second. For a very fast ship it would be minutes.",
        because: "Nothing happening there now can reach us before its light does, so it causes no trouble when two people disagree about it.",
      };
    },
  ],
  3: [
    (r) => {
      const [pole, barn] = r.pick([["a long pole", "a barn"], ["a long ladder", "a garage"], ["a long spear", "a tent"]] as const), who = r.pick(PEOPLE);
      return {
        question: `${who} runs with ${pole} at a huge speed through ${barn} that's a bit too short for it. For the people inside it's shortened and fits, and they close and open both doors at one moment while it's in there. For ${who} the ${barn.slice(2)} is the shorter one, and the ${pole.slice(7)} never fits. Why doesn't anything get hit?`,
        right: [`For ${who} the door ahead closes and opens earlier than the other`, "The front door is open again before the tip gets there, and the rear door closes only once the end is inside."],
        wrong: [["It really does get hit, and the people inside only believe it fits", "Whether a door hits something is a fact that everyone agrees on, and nothing is hit.", "truly-at-rest"], ["It gets pressed together for a moment by the closing doors", "No door touches it, and the runner carrying it doesn't notice anything.", "squeezed"]],
        solution: [`For ${who} the doors rush past, and the ${barn.slice(2)} is too short to hold the whole thing.`, "But the doors are at different places along the motion, so what's one moment for the people inside isn't one moment for the runner.", `The event farther ahead comes earlier for ${who}. So the front door closes and opens first, before the tip has reached it.`, "The rear door closes later, when the end has just come in. Nothing gets hit in either story."],
        sense: "The two stories differ about when things happen, never about whether something breaks.",
        because: "Work out both events with T = γ (t − v x/c²). They have the same t, but x is larger for the door ahead, so it gets the smaller T.",
      };
    },
    (r) => {
      const [cause, effect] = r.pick([["A gun is fired", "a target breaks"], ["A letter is mailed", "it is read"], ["A switch is pressed", "a lamp on another ship lights up"]] as const);
      return {
        question: `${cause}, and later ${effect} because of it. Different observers disagree about times. Could there be one, slower than light, for whom the second event comes first?`,
        right: ["No, because light could get from the first to the second", "The order can flip only when two events are too far apart for light to get from one to the other."],
        wrong: [["Yes, any order can flip for someone who's fast enough", "Not this one. For that v x/c² would have to be larger than t. But x is at most c t here, so v would have to be more than c.", "left-out"], ["No, because the order of any two events is the same for all", "If light can't connect two events, their order does flip for some observers. But then neither one can cause the other.", "one-true-now"]],
        solution: ["Say the two events are a time t and a distance x apart. The cause reached the effect, so x is at most c t.", "For another observer the time between them is T = γ (t − v x/c²).", "Since v is less than c and x is at most c t, v x/c² is less than t, and T stays above zero.", "So the effect comes later for everyone."],
        sense: "This is one more reason why nothing can carry a message faster than light. Some people would get the answer before the question.",
        because: "Everybody finds the same number for c² t² − x². As long as it's above zero, T can never pass through zero, so its sign can't change from one observer to the next.",
      };
    },
    (r) => {
      const D = r.pick([4, 8, 12]), v = 0.8, t = D / v, T = t * 0.6;
      return {
        question: `A crew flies ${D} light-years, as we measure it, at 0.8 c. For us it takes ${num(t)} years and their clocks run slow. For them our clocks run slow, and yet they arrive after only ${num(T)} years. How do they explain that it took so little time?`,
        right: [`For them the distance was only ${num(D * 0.6)} light-years`, "The stars rush past them, so the distance between the stars is shortened."],
        wrong: [["They were faster than light", `By their own numbers they covered ${num(D * 0.6)} light-years in ${num(T)} years, and that's 0.8 c. You get more only if you mix our distance with their time.`, "mixed-sides"], ["They have to admit that their clocks were slow", "For them nothing on board was slow. They were standing still, and the star came to them.", "truly-at-rest"]],
        solution: ["On board everything feels normal, and for the crew no clock there is slow.", `But the two stars are flying past at 0.8 c, so the distance between them is ${D} × 0.6 = ${num(D * 0.6)} light-years.`, `At 0.8 c that takes ${num(D * 0.6)} / 0.8 = ${num(T)} years.`, "What's a slow clock for one side is a short trip for the other, and the result is the same."],
        sense: "The muons that reach the ground tell the same story. For them the air is only a thin layer.",
        because: `Both have to agree on what the clock on board shows at the arrival, because the clock and the star are then at one place. It shows ${num(T)}.`,
      };
    },
    (r) => {
      const v = r.pick([0.6, 0.8]), who = r.pick(PEOPLE);
      return {
        question: `${who} says: "You find my clock slow and I find yours slow. So let's take a photo of both together, and it will show who's wrong." The two of you fly past each other at a steady ${v} c. What's the answer?`,
        right: ["One photo can't show how fast either of the clocks runs", "To get a rate you have to compare twice, and the two are side by side only once. The second time they're far apart, and then it matters whose “now” you use."],
        wrong: [["The photo would show that the ship's clock is the slow one", "When they meet, both could show 0. The photo says nothing about how fast they run.", "truly-at-rest"], ["The photo would come out differently for the two of you", "A photo of two things at one place is the same for everyone.", "one-true-now"]],
        solution: ["To say that a clock is slow, you have to compare it with others at two different moments.", "At the first moment both are at one place. That's easy, and everyone agrees.", "At the second moment they're far apart, so you need a second clock over there that was set to match the first one.", "But how to set it is exactly what the two sides disagree about. So each finds the other one slow, without any contradiction."],
        sense: `To bring them together a second time, one of the two would have to turn around. Then its motion isn't steady anymore, and the two sides aren't alike.`,
        because: "Each side checks one of the other's clocks against two of its own. Those are two different comparisons, and both can find a slow clock.",
      };
    },
  ],
});

/** The new rule: X = γ (x − v t) and T = γ (t − v x/c²). Seconds and light-seconds, so that c is 1. */
const makeRule = (r: Random, level: Level): Made | null => {
  const v = r.pick(NICE), g = gamma(v), who = r.pick(PEOPLE), G = num(g, 5);
  const setting = `A ship passes you at ${v} c, where γ = ${G}. As its tail goes by, both sides set their clocks to 0.`, units = "Count in seconds and light-seconds, so that c is 1.";
  const says = (n: number) => (n < 0 ? `(${num(n)})` : num(n));
  if (level === 1) {
    const x = r.int(-6, 20), t = r.int(1, 15), gap = x - v * t, X = g * gap, what = r.pick(["a lamp flashes", "a probe explodes", "a radar beam hits a rock", "a door on a station opens", "a small meteor strikes a moon"]);
    if (Math.abs(gap) < 0.3 || x === 0) return null;
    return {
      question: `${setting} ${units} By your measurements ${what} at x = ${num(x)} when your clocks show t = ${t}. At what place X is that for the crew, who measure from their tail?`,
      right: { text: some(X, "light-second"), value: X, why: `X = γ (x − v t) = ${G} × (${num(x)} − ${num(v * t)}) = ${num(X)}.` },
      wrong: [
        { text: some(gap, "light-second"), value: gap, why: "That's the gap by your rulers, the old rule. Their rulers are short for you, so more of them fit into the gap.", mistake: "newton-forever", work: [`${num(x)} − ${v} × ${t} = ${num(gap)}`] },
        { text: some(g * (x + v * t), "light-second"), value: g * (x + v * t), why: "You added the distance the ship has covered. The crew measures from their tail, and the tail has moved forward by v t, so you have to subtract it.", mistake: "lost-sign", work: [`${G} × (${num(x)} + ${num(v * t)}) = ${num(g * (x + v * t))}`] },
        { text: some(round(gap / g, 3), "light-second"), value: gap / g, why: "You divided by γ. But their rulers are short for you, so they count more of them, not fewer.", mistake: "turned-around", work: [`${num(gap)} / ${G} = ${three(gap / g)}`] },
        { text: some(g * x, "light-second"), value: g * x, why: "The ship has moved since its tail passed you, and you left out that distance v t.", mistake: "left-out", work: [`${G} × ${num(x)} = ${num(g * x)}`] },
      ],
      solution: [`Where's the tail by then? It has gone v t = ${v} × ${t} = ${some(v * t, "light-second")}.`, `By your rulers, the event is ${num(x)} − ${num(v * t)} = ${num(gap)} from the tail.`, `The crew's rulers are short for you, so they count γ times as many: ${G} × ${says(gap)} = ${some(X, "light-second")}.`],
      sense: X < 0 ? "The number is below zero, so for the crew it happens behind their tail. For you it does too." : "The number is above zero, so it's ahead of the tail for both sides.",
      proof: () => seenBy(v, x, t).X,
    };
  }
  if (level === 2) {
    if (r.chance(0.35)) {
      const L = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), lag = v * L, [front, rear] = r.pick([["nose", "tail"], ["front", "rear"]] as const);
      return {
        question: `A giant ship is ${L} light-seconds long for its crew. They've set the clocks at the ${front} and the ${rear} to the same time. The ship flies past you at ${v} c. If you read both at one moment of yours, how many seconds is the ${front} clock behind the ${rear} clock?`,
        right: { value: lag, why: `The lag is v L/c² with the crew's own length: ${v} × ${L} = ${some(lag, "second")}.` },
        wrong: [
          { value: 0, why: "The crew set them together by their “now”. By yours the front one was started later.", mistake: "one-true-now", work: ["set together, so 0 apart"] },
          { value: lag * root(v), why: "You used the shorter length that you measure. The L in v L/c² is the crew's length, and the shrinking and the slow clocks are already taken care of.", mistake: "mixed-sides", work: [`${v} × ${num(L * root(v))} = ${num(lag * root(v))} s`] },
          { value: lag * g, why: `You stretched it by γ. By your clocks the front one was started ${some(lag * g, "second")} later, but the ship's slow clocks count less than that.`, mistake: "stopped-early", work: [`${num(lag, 4)} × ${G} = ${num(lag * g)} s`] },
          { value: L, why: `${L} seconds is how long light needs to go the length of the ship, for the crew. The lag is only v/c of that.`, mistake: "left-out", work: [`${L} light-seconds, so ${L} s`] },
        ],
        typed: { unit: "s", hint: "The clock in front is behind by v L/c². Which length is L, yours or the crew's?" },
        solution: [`The rule T = γ (t − v x/c²) subtracts more the farther forward a clock is.`, `By your rulers the ship is L/γ long. So at one moment of yours the two differ by γ × v × (L/γ) = v L, because the two γ cancel.`, `With L = ${L} light-seconds and c = 1 that's ${v} × ${L} = ${some(lag, "second")}.`],
        sense: "For a real train it's less than a millionth of a millionth of a second. But this ship is longer than the distance from here to the Moon.",
        proof: () => seenBy(v, 0, 0).T - seenBy(v, L * root(v), 0).T,
      };
    }
    const x = r.int(-8, 16), t = r.int(1, 15), off = v * x, T = g * (t - off), what = r.pick(["a flash lights up a rock", "a buoy sends a signal", "a comet breaks in two", "a clock on a distant station strikes", "a satellite goes silent"]);
    if (x === 0 || Math.abs(t - off) < 0.3) return null;
    return {
      question: `${setting} ${units} By your measurements ${what} at x = ${num(x)} when your clocks show t = ${t}. At what time T does it happen for the crew?`,
      right: { text: some(T, "second"), value: T, why: `T = γ (t − v x) = ${G} × (${t} − ${v} × ${says(x)}) = ${num(T)}.` },
      wrong: [
        { text: some(g * t, "second"), value: g * t, why: "You left out the place. A clock farther along the flight is behind, by v x/c².", mistake: "left-out", work: [`${G} × ${t} = ${num(g * t)}`] },
        { text: some(g * (t + off), "second"), value: g * (t + off), why: "You added the piece with the place. You have to subtract it, because clocks farther forward are behind.", mistake: "lost-sign", work: [`${G} × (${t} ${plus(off)}) = ${num(g * (t + off))}`] },
        { text: some(t - off, "second"), value: t - off, why: `That's only the bracket. You still have to multiply by γ = ${G}.`, mistake: "stopped-early", work: [`${t} − ${v} × ${says(x)} = ${num(t - off)}`] },
        { text: some(round((t - off) / g, 3), "second"), value: (t - off) / g, why: "You divided by γ. In the rule for T you multiply by it.", mistake: "turned-around", work: [`${num(t - off)} / ${G} = ${three((t - off) / g)}`] },
      ],
      solution: [`The piece to subtract is v x/c² = ${v} × ${says(x)} = ${num(off)}.`, `The bracket: ${t} − ${says(off)} = ${num(t - off)}.`, `Times γ: ${G} × ${says(t - off)} = ${some(T, "second")}.`],
      sense: T < 0 ? "It's below zero, so for the crew it happened before their tail passed you. For events this far apart the order can differ." : "Slow clocks and clocks out of step are both in this one line.",
      proof: () => seenBy(v, x, t).T,
    };
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const d = r.pick([1, 2, 3, 4, 5, 6, 8, 10, 12]), T = g * v * d, [a, b] = r.pick([["Two beacons", "flash"], ["Two stations", "fire a signal rocket"], ["Two mines", "explode"], ["Two buoys", "switch on their lights"]] as const);
    return {
      question: `By your measurements ${a.toLowerCase()} are ${d} light-second${d === 1 ? "" : "s"} apart, one behind the other along the path of ${who}'s ship, which is flying at ${v} c (γ = ${G}). For you both ${b} at the same moment. How many seconds apart are they for ${who}?`,
      right: { value: T, why: `Both have the same t, so only the place makes a difference: γ v Δx/c² = ${G} × ${v} × ${d} = ${some(T, "second")}. The one ahead comes first.` },
      wrong: [
        { value: 0, why: "They're simultaneous only for you. One is farther along the flight, so for the ship they aren't.", mistake: "one-true-now", work: ["the same moment for all, so 0"] },
        { value: v * d, why: `That's v Δx/c². You still have to multiply by γ = ${G}.`, mistake: "stopped-early", work: [`${v} × ${d} = ${num(v * d)}`] },
        { value: d / v, why: "That's how long the ship takes to get from one to the other. The question is about the two events themselves.", mistake: "stopped-early", work: [`${d} / ${v} = ${num(d / v)}`] },
        { value: (v * d) / g, why: "You divided by γ. In the rule for T it multiplies the whole bracket.", mistake: "turned-around", work: [`${num(v * d)} / ${G} = ${num((v * d) / g)}`] },
      ],
      typed: { unit: "s", hint: "Write T = γ (t − v x/c²) for both events and subtract one from the other. What cancels?" },
      solution: ["For the first event T₁ = γ (t − v x₁/c²), for the second T₂ = γ (t − v x₂/c²).", "The t is the same for both, so it cancels when you subtract.", `What's left is γ v (x₂ − x₁)/c² = ${G} × ${v} × ${d}, with c = 1.`, `That's ${some(T, "second")}. The event farther ahead has the smaller T, so it comes first for ${who}.`],
      sense: `Light takes ${some(d, "second")} to get from one to the other, and for you there's no time at all between the two events. So no signal could connect them, and it does no harm that people disagree about the order.`,
      proof: () => seenBy(v, 0, 7).T - seenBy(v, d, 7).T,
    };
  }
  if (kind === 1) {
    const [x, T, t] = r.pick([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17], [7, 24, 25], [24, 7, 25], [9, 12, 15], [12, 9, 15], [20, 21, 29], [21, 20, 29]] as const), k = r.pick([1, 1, 2]), unit = r.pick([["seconds", "light-seconds"], ["minutes", "light-minutes"], ["years", "light-years"]] as const);
    return {
      question: `A probe flies past us at a steady speed. For us it takes ${t * k} ${unit[0]} to get from one place to another one ${x * k} ${unit[1]} away. How many ${unit[0]} has its own clock counted in between?`,
      right: { value: T * k, why: `c² t² − x² is the same for everybody. For the probe x is 0, so T² = ${num((t * k) ** 2)} − ${num((x * k) ** 2)} = ${num((T * k) ** 2)}, and T = ${T * k}.` },
      wrong: [
        { value: t * k, why: "That's our time. The clock on the probe is moving for us, so it counts less.", mistake: "only-light-clocks", work: [`${t * k} ${unit[0]}, as for us`] },
        { value: (t - x) * k, why: "You subtracted the distance from the time directly. It's the squares that you have to subtract.", mistake: "no-square", work: [`${t * k} − ${x * k} = ${(t - x) * k}`] },
        { value: Math.hypot(x, t) * k, why: "You added the squares, as you would for a distance in space. Time and space go together with a minus sign.", mistake: "lost-sign", work: [`√(${num((t * k) ** 2)} + ${num((x * k) ** 2)}) = ${num(Math.hypot(x, t) * k)}`] },
        { value: (T * k) ** 2, why: `${num((T * k) ** 2)} is the square of the time. You still need the root of that.`, mistake: "stopped-early", work: [`${num((t * k) ** 2)} − ${num((x * k) ** 2)} = ${num((T * k) ** 2)}`] },
      ],
      typed: { unit: unit[0], hint: "Which number comes out the same for both sides? For the probe both events happen at one place." },
      solution: [`Both sides find the same number for c² t² − x². With c = 1 it's ${t * k}² − ${x * k}² = ${num((t * k) ** 2)} − ${num((x * k) ** 2)} = ${num((T * k) ** 2)} for us.`, "For the probe both events happen at the same place, right where it is. So its x is 0, and the number is just T².", `T = √${num((T * k) ** 2)} = ${T * k} ${unit[0]}.`],
      sense: `You can also go through the speed. It's ${x}/${t} = ${num(x / t)} c, so the root is ${T}/${t}, and ${t * k} × ${T}/${t} = ${T * k}.`,
      proof: () => (t * k) / tick(x / t),
    };
  }
  const x = r.int(3, 20), t = r.int(1, x - 1), u = t / x, [a, b] = r.pick([["A star flares up", "another star flares up"], ["A signal lamp goes on", "a second one goes on"], ["A rock falls on one moon", "a rock falls on another moon"]] as const);
  if (u < 0.08 || u > 0.93) return null;
  return {
    question: `${a}. ${num(t)} ${t === 1 ? "minute" : "minutes"} later by your clocks ${b}, ${x} light-minutes farther along a line. How fast must a ship fly along this line, as a fraction of light speed, so that both happen at the same moment for its crew?`,
    right: { value: u, why: `“The same moment” means t − v x/c² = 0 for the time and the distance between them. So v = ${t} / ${x} = ${num(u, 4)} c.` },
    wrong: [
      { value: x / t, why: "That's the speed you'd need to be present at both events. It's more than light speed, so nobody can do that.", mistake: "turned-around", work: [`${x} / ${t} = ${num(x / t)}`] },
      { value: Math.sqrt(1 - u * u), why: "That's the root √(1 − v²/c²) at this speed, not the speed itself.", mistake: "stopped-early", work: [`√(1 − ${num(u, 4)}²) = ${num(Math.sqrt(1 - u * u))}`] },
    ],
    typed: { unit: "c", hint: "For the crew the time between them is γ (t − v x/c²). When is that zero?" },
    solution: [`For the crew the time between the two is T = γ (t − v x/c²), with t = ${some(t, "minute")} and x = ${x} light-minutes.`, "We want that to be zero, and γ is never zero. So the bracket has to be, which means t = v x/c².", `With c = 1 that gives v = t / x = ${t} / ${x} = ${num(u, 4)}.`],
    sense: `If you fly faster than that, the second one even comes first. That's allowed, because light takes ${x} minutes to get from one to the other, so neither can have caused the other.`,
    proof: () => solve((q) => seenBy(q, x, t).T, 0.001, 0.9999),
  };
};

/** How long all the people on Earth need for so many joules, at 6 × 10²⁰ J a year. */
const worldTime = (E: number) => { const hours = (E / 6e20) * 8766; return hours >= 48 ? `${num(round(hours / 24, 2))} days` : hours >= 2 ? `${num(round(hours, 2))} hours` : `${num(round(hours * 60, 2))} minutes`; };

/** Energy has mass, mass is energy, and what that does to a push. */
const makeMass = (r: Random, level: Level): Made | null => {
  const C2 = 9e16;
  if (level === 1) {
    if (r.chance(0.7)) {
      const [story, E, up, scale, unit] = r.pick([
        ...[1.5, 2, 2.4, 3, 3.6].map((q) => [`A charged laptop battery holds ${num(q * 1e5)} J more than an empty one.`, q * 1e5, true, 1e12, "billionths of a gram"] as const),
        ...[1.8, 2.25, 2.7].map((q) => [`The full battery of an electric bicycle holds ${num(q, 4)} million J more than an empty one.`, q * 1e6, true, 1e12, "billionths of a gram"] as const),
        ...[180, 216, 270, 360].map((q) => [`The full battery of an electric car holds ${q} million J more than an empty one.`, q * 1e6, true, 1e9, "millionths of a gram"] as const),
        ...[4, 5, 6.3].map((q) => [`A pot of water takes in ${num(q * 1e5)} J while it's heated. No steam gets out.`, q * 1e5, true, 1e12, "billionths of a gram"] as const),
        ...[9, 13.5, 18].map((q) => [`A full bathtub cools down and gives ${num(q, 4)} million J of heat to the room. No water is lost.`, q * 1e6, false, 1e12, "billionths of a gram"] as const),
        ...[24, 27, 30, 36].map((q) => [`A 500 kg block of steel is heated until it glows, which takes ${q * 10} million J.`, q * 1e7, true, 1e9, "millionths of a gram"] as const),
        ...[45, 72, 90].map((q) => [`A sealed block of explosive goes off inside a closed steel chamber. The chamber then cools down and gives off ${q / 10} million J of heat.`, q * 1e5, false, 1e12, "billionths of a gram"] as const),
      ]), m = E / C2, ans = m * scale;
      return {
        question: `${story} By how many ${unit} does its mass ${up ? "go up" : "go down"}? Take c² = 9 × 10¹⁶.`,
        right: { value: ans, why: `The mass that goes with that energy is E/c² = ${num(m, 4)} kg, or ${num(ans)} ${unit}.` },
        wrong: [
          { value: 0, why: "You're right that no atom came or went. But energy did, and energy has mass.", mistake: "atoms-count", work: ["the same atoms, so 0"] },
          { value: ans / 1000, why: "E/c² comes out in kilograms, and you read it as grams.", mistake: "lost-unit", work: [`${num(m, 4)} taken as grams`] },
          { value: ans * 1000, why: "That's three zeros too many. A kilogram is only a thousand grams.", mistake: "lost-unit", work: [`${num(m, 4)} kg turned into ${num(m * 1e6)} g`] },
          { value: (E / 3e8) * scale, why: "You divided by c instead of c², so the units don't come out as kilograms either.", mistake: "no-square", work: [`${num(E, 4)} / (3 × 10⁸) = ${num(E / 3e8)}`] },
        ],
        typed: { unit, hint: "Divide the energy by c². That gives you kilograms, and then you turn them into the small unit." },
        solution: [`Energy has mass: m = E/c² = ${num(E, 4)} / (9 × 10¹⁶) = ${num(m, 4)} kg.`, `A kilogram is 1,000 grams, so that's ${num(m * 1000)} g.`, `In ${unit} that's ${num(ans)}. The mass goes ${up ? "up, because energy came in" : "down, because energy went out"}.`],
        sense: "No scale could show that. In everyday life mass and energy look like two separate things because c² is so huge.",
        proof: () => solve((q) => ((q / scale) * 3e8) * 3e8 - E, 0, 1e6),
      };
    }
    const [what, grams] = r.pick([["a paper clip", 1], ["a sugar cube", 3], ["a sheet of paper", 5], ["a coin", 8], ["a letter", 20], ["an apple", 150], ["a raindrop", 0.05], ["a grain of rice", 0.02], ["a pinch of salt", 0.3]] as const), use = r.pick([1, 0.1, 0.01]), E = (grams / 1000) * C2 * use, ans = E / 1e12, part = use === 1 ? "all" : use === 0.1 ? "a tenth" : "a hundredth";
    return {
      question: `Suppose you could turn ${part} of the mass of ${what} (${num(grams)} g) into energy. How many million million joules would that be? Take c² = 9 × 10¹⁶.`,
      right: { value: ans, why: `${part === "all" ? "The" : capital(part) + " of the"} mass is ${num((grams / 1000) * use)} kg. Times 9 × 10¹⁶ that's ${num(E, 4)} J.` },
      wrong: [
        { value: ans * 1000, why: "You put in the grams as they were. In E = m c² the mass has to be in kilograms.", mistake: "lost-unit", work: [`${num(grams * use)} × 9 × 10¹⁶ = ${num(E * 1000)} J`] },
        { value: ((grams / 1000) * use * 3e8) / 1e12, why: "You multiplied by c only once. It's c², light speed times light speed.", mistake: "no-square", work: [`${num((grams / 1000) * use)} × 3 × 10⁸ = ${num((grams / 1000) * use * 3e8)}`] },
        { value: ans / 2, why: "There's no ½ here. That belongs to the energy of motion, and this is the energy a thing has at rest.", mistake: "newton-forever", work: [`½ m c² = ${num(E / 2)} J`] },
      ],
      typed: { unit: "million million J", hint: "Kilograms first, then times 9 × 10¹⁶. A million million is 10¹²." },
      solution: [`${num(grams)} g = ${num(grams / 1000)} kg.${use === 1 ? "" : ` ${capital(part)} of it is ${num((grams / 1000) * use)} kg.`}`, `E = m c² = ${num((grams / 1000) * use)} × 9 × 10¹⁶ = ${num(E, 4)} J.`, `A million million is 10¹², so that's ${num(ans)} of them.`],
      sense: `To get that much from coal, you'd have to burn ${num(E / 3e10, 2)} tonnes of it.`,
      proof: () => solve((q) => (q * 1e12) / 3e8 / 3e8 - (grams / 1000) * use, 0, 1e9),
    };
  }
  if (level === 2) {
    if (r.chance(0.45)) {
      const [who, P, time, sec, scale, unit] = r.pick([
        ...([[1, "a week", 604800], [1, "a month", 2.63e6], [1, "a year", 3.156e7], [3, "a week", 604800], [3, "a month", 2.63e6], [3, "a year", 3.156e7], [4, "a year", 3.156e7]] as const).map(([p, a, s]) => [`A nuclear reactor gives off ${p === 1 ? "one" : p} billion joules of heat every second.`, p * 1e9, a, s, 1000, "g"] as const),
        ...([[3.8, "a second", 1], [3.8, "a minute", 60]] as const).map(([p, a, s]) => [`The Sun sends out ${p} × 10²⁶ J of light every second.`, p * 1e26, a, s, 1e-9, "million tonnes"] as const),
        ...([[9.7, "a second", 1], [9.7, "a minute", 60]] as const).map(([p, a, s]) => [`The star Sirius sends out ${p} × 10²⁷ J of light every second.`, p * 1e27, a, s, 1e-9, "million tonnes"] as const),
        ...([[10, "an hour", 3600], [10, "a day", 86400], [50, "a day", 86400], [2, "a day", 86400]] as const).map(([p, a, s]) => [`A strong laser sends out ${num(p * 1000)} J of light every second.`, p * 1000, a, s, 1e9, "millionths of a gram"] as const),
        ...([[1.7, "a day", 86400], [1.7, "an hour", 3600]] as const).map(([p, a, s]) => [`Sunlight brings ${p} × 10¹⁷ J to the Earth every second.`, p * 1e17, a, s, 1e-3, "tonnes"] as const),
      ]), E = P * sec, m = E / C2, ans = m * scale, takes = who.startsWith("Sunlight");
      return {
        question: `${who} How much mass, in ${unit === "g" ? "grams" : unit}, ${takes ? "comes in" : "goes out"} with it in ${time}? Take c² = 9 × 10¹⁶.`,
        right: { value: ans, why: `In ${time} that's ${num(E, 4)} J, and dividing by c² gives ${num(m, 4)} kg.` },
        wrong: [
          ...(sec === 1 ? [] : [{ value: ans / sec, why: `That's the mass for one second, but ${time} has ${num(sec)} seconds.`, mistake: "left-out", work: [`${num(P)} / (9 × 10¹⁶) = ${num(P / C2)} kg`] }]),
          { value: 0, why: "Light and heat carry no atoms. But they carry energy, and energy has mass.", mistake: "atoms-count", work: ["no atoms go with it, so 0"] },
          { value: ans / 1000, why: "Three zeros got lost between the units of mass.", mistake: "lost-unit", work: [`${num(m, 4)} kg turned into the wrong unit`] },
          { value: (E / 3e8) * scale, why: "You divided by c. It has to be c², light speed times light speed.", mistake: "no-square", work: [`${num(E, 4)} / (3 × 10⁸) = ${num(E / 3e8)}`] },
        ],
        typed: { unit, hint: "First find all the energy in this time, in joules. Then divide by c², and check the unit." },
        solution: [sec === 1 ? `In one second it's ${num(P)} J.` : `Every second it's ${num(P)} J, and ${time} has ${num(sec)} seconds. That makes ${num(E, 4)} J.`, `The mass that goes with it is E/c² = ${num(E, 4)} / (9 × 10¹⁶) = ${num(m, 4)} kg.`, `That's ${num(ans)} ${unit === "g" ? "grams" : unit}.`],
        sense: who.startsWith("The Sun") ? "It sounds terrible, but the Sun is so heavy that in five billion years it has lost less than a thousandth of itself this way." : who.startsWith("A nuclear") ? "The used fuel really is lighter by that much, though hardly any atoms have left it." : "Whatever loses energy gets lighter, and whatever takes it in gets heavier.",
        proof: () => { let sum = 0; for (let i = 0; i < 1000; i++) sum += (P * sec) / 1000 / 3e8 / 3e8; return sum * scale; },
      };
    }
    const v = r.pick([0.28, 0.5, 0.6, 0.8, 0.9, 0.95, 0.96, 0.98, 0.99]), thing = r.pick(["proton", "electron", "ion", "small probe"]), p = v * gamma(v), times = r.chance(0.5), f = root(v);
    return {
      question: times ? `${capital(an(thing))} is flying at ${v} c. How many times as large as Newton's m v is its real momentum?` : `${capital(an(thing))} of mass m is flying at ${v} c. How large is its momentum, in units of m c?`,
      right: times ? { value: 1 / f, why: `p = m v/√(1 − v²/c²), so it's larger by the factor 1/${num(f, 4)} = ${num(1 / f, 4)}.` } : { value: p, why: `p = m v/√(1 − v²/c²) = ${v} / ${num(f, 4)} = ${num(p)}, in units of m c.` },
      wrong: times ? [
        { value: 1, why: "That works only for slow things. At this speed the momentum is larger by γ.", mistake: "newton-forever", work: ["p = m v, so just the same"] },
        { value: 1 / left(v), why: `You divided by 1 − v²/c² = ${num(left(v), 4)}. You still need the root of that.`, mistake: "stopped-early", work: [`1 / ${num(left(v), 4)} = ${num(1 / left(v))}`] },
        { value: f, why: "The root belongs in the denominator. The momentum gets larger than m v, not smaller.", mistake: "turned-around", work: [`√(1 − ${v}²) = ${num(f, 4)}`] },
      ] : [
        { value: v, why: "That's Newton's m v. At this speed it's too small.", mistake: "newton-forever", work: [`m v = ${v} m c`] },
        { value: v * f, why: "The root belongs in the denominator. The momentum gets larger than m v, not smaller.", mistake: "turned-around", work: [`${v} × ${num(f, 4)} = ${num(v * f)}`] },
        { value: v / left(v), why: `You divided by 1 − v²/c² = ${num(left(v), 4)}. You still need the root of that.`, mistake: "stopped-early", work: [`${v} / ${num(left(v), 4)} = ${num(v / left(v))}`] },
        { value: 1 / f, why: "That's γ alone. You still have to multiply by the speed.", mistake: "left-out", work: [`1 / ${num(f, 4)} = ${num(1 / f, 4)}`] },
      ],
      typed: { unit: times ? "times" : "m c", hint: "The momentum is m v divided by the root √(1 − v²/c²)." },
      solution: [`v²/c² = ${num(v * v, 4)}, and 1 − ${num(v * v, 4)} = ${num(left(v), 4)}. The root is ${num(f, 4)}.`, `The momentum is m v divided by this root.`, times ? `So it's 1 / ${num(f, 4)} = ${num(1 / f, 4)} times m v.` : `With v = ${v} c that's ${v} / ${num(f, 4)} = ${num(p)} times m c.`],
      sense: v >= 0.9 ? "Near c the speed can hardly grow anymore, but the momentum can. That's where the push goes." : "The difference isn't huge yet. Closer to c it grows without limit.",
      // Another way: E² − p² is always 1 here, with E = γ. So find the p that goes with this speed p/E.
      proof: () => { const q = solve((s) => s / Math.sqrt(1 + s * s) - v, 0, 1000); return times ? q / v : q; },
    };
  }
  if (r.chance(0.5)) {
    const v = r.pick([0.28, 0.5, 0.6, 0.8, 0.9, 0.96, 0.99]), kg = r.pick([1, 2, 5, 10, 20, 100, 500, 1000]), K = (gamma(v) - 1) * kg * 9, all = round(gamma(v) * kg * 9, 5), G = num(gamma(v), 5), thing = kg < 50 ? "probe" : "spaceship", half = (v * v * kg * 9) / 2;
    return {
      question: `What's the least energy it takes to bring ${an(kg)} kg ${thing} from rest to ${v} c? Give it in units of 10¹⁶ J, so that c² is 9.`,
      right: { value: K, why: `The energy grows from m c² to γ m c². The difference is (${G} − 1) × ${num(kg)} × 9 = ${num(K)}.` },
      wrong: [
        { value: half, why: "½ m v² works only far below light speed. It misses what the root does.", mistake: "newton-forever", work: [`½ × ${num(kg)} × ${num(v * v, 4)} × 9 = ${num(half)}`] },
        { value: K + kg * 9, why: `That's all of γ m c². But m c² = ${num(kg * 9)} was there before the start, because the ${thing} has mass.`, mistake: "left-out", work: [`${G} × ${num(kg)} × 9 = ${num(K + kg * 9)}`] },
        { value: (1 / left(v) - 1) * kg * 9, why: "You left out the root in γ.", mistake: "no-square", work: [`1 / (1 − ${num(v * v, 4)}) = ${num(1 / left(v), 5)}`, `(${num(1 / left(v), 5)} − 1) × ${num(kg)} × 9 = ${num((1 / left(v) - 1) * kg * 9)}`] },
      ],
      typed: { unit: "× 10¹⁶ J", hint: "The total energy is γ m c². How much of it did the thing have before anybody pushed?" },
      solution: [`√(1 − ${v}²) = ${num(root(v), 4)}, so γ = ${G}.`, `At rest it has m c² = ${num(kg)} × 9 = ${num(kg * 9)}, in units of 10¹⁶ J. In flight it has γ times that, ${num(all, 5)}.`, `You have to supply the difference: ${num(all, 5)} − ${num(kg * 9)} = ${num(round(all - kg * 9, 5), 5)}.`],
      sense: `Everyone on Earth together uses that much energy in about ${worldTime(K * 1e16)}. That's why nothing so heavy has ever flown so fast.`,
      // The work of the push: speed times each small bit of new momentum.
      proof: () => kg * 9 * area((q) => q * slope((s) => s / Math.sqrt(1 - s * s), q, 1e-6), 0, v, 4000),
    };
  }
  const [push, years] = [r.pick([0.5, 1, 1.5, 2, 3]), r.pick([0.5, 1, 1.5, 2, 3, 4, 5])], q = 1.03 * push * years, v = q / Math.sqrt(1 + q * q);
  if (q < 0.7 || q > 8) return null;
  return {
    question: `A ship is pushed with a steady ${num(push)} g for ${num(years)} ${years === 1 ? "year" : "years"} by our clocks. By Newton's rule, one g for one year would bring it to 1.03 c. What speed does it really have at the end, as a fraction of c?`,
    right: { value: v, why: `The momentum grows steadily to ${num(q, 4)} m c. From γ v = ${num(q, 4)} we get v = ${num(q, 4)} / √(1 + ${num(q, 4)}²) = ${num(v)} c.` },
    wrong: [
      { value: q, why: `That's Newton's answer. What has grown to ${num(q, 4)} is the momentum, in units of m c. The speed can never pass 1.`, mistake: "newton-forever", work: [`1.03 × ${num(push)} × ${num(years)} = ${num(q, 4)}`] },
      { value: q > 1 ? 1 : q, why: "It can get close, but it never reaches light speed itself. That would take infinite momentum.", mistake: "newton-forever", work: [`Newton gives ${num(q, 4)}, cut off at 1`] },
      { value: q / (1 + q), why: "You have the right idea, that it levels off below 1. But the squares and the root got lost.", mistake: "no-square", work: [`${num(q, 4)} / (1 + ${num(q, 4)}) = ${num(q / (1 + q))}`] },
      { value: 1 / Math.sqrt(1 + q * q), why: "That's 1/γ, how slowly its clock runs at the end. The speed is γ v divided by γ.", mistake: "stopped-early", work: [`1 / √(1 + ${num(q, 4)}²) = ${num(1 / Math.sqrt(1 + q * q))}`] },
    ],
    typed: { unit: "c", hint: "A steady force makes the momentum grow steadily, not the speed. In units of m c the momentum is v/√(1 − v²). Solve that for v." },
    solution: [`A steady force adds the same momentum every second. So the momentum gets to 1.03 × ${num(push)} × ${num(years)} = ${num(q, 4)}, in units of m c.`, `v/√(1 − v²) = ${num(q, 4)}. Square it: v² = ${num(q * q, 4)} × (1 − v²).`, `So v² × (1 + ${num(q * q, 4)}) = ${num(q * q, 4)}, and v² = ${num((q * q) / (1 + q * q))}.`, `The root is ${num(v)} c.`],
    sense: `The faster it's already going, the less speed the same push adds. The rest goes into γ, which is now ${num(Math.sqrt(1 + q * q))}.`,
    // Another way, by energy: in each small step the energy grows by speed times the new bit of momentum.
    proof: () => { let E = 1; const n = 20000, dp = q / n; for (let i = 0; i < n; i++) E += (((i + 0.5) * dp) / E) * dp; return q / E; },
  };
};

const ideas: Idea[] = [
  {
    id: "sealed-train", name: "Steady motion doesn't show inside", concept: true,
    spot: "Something happens inside a train, a ship or a rocket that's moving steadily, or the question is what light, clocks or hearts do there.",
    teach: [
      "You fall asleep on a night train and wake up with the blinds down. It's quiet and nothing shakes. Are you standing at a station or doing 200 km/h? You could throw your keys, pour water or take your pulse, and it would all go the same way in both cases. You'll have to look out the window.",
      "If you take that seriously, with no exceptions at all, it becomes a tool. No experiment inside can give the motion away, whether it uses balls, magnets, light or your own heart.",
      "Now use it on light. Light has a definite speed c. If you measured a different number when you were moving, you could read off your own motion from inside. So you can't. Everybody gets c, even someone chasing the flash, and even someone the lamp is flying toward.",
      "Then use it on clocks. If one kind of clock slowed down in flight and another didn't, the two would drift apart on board and you'd know you were moving. So either all of them are slow or none are. We can work out that the light clock is slow, so they all are.",
    ],
    see: {
      demo: { plot: "addspeeds" },
      guess: "A ship flies at 0.5 c, and on board someone throws a ball forward at 0.5 c. Plain adding gives 1. What do we measure? Then set the speed on board to 1, which makes it a flash of light, and change the speed of the ship.",
      saw: "For the ball we measure 0.8 c, less than plain adding gives. For the flash the number is 1 at every speed of the ship, so nothing gets added to light. (The next lesson works out how speeds do add.)",
    },
    plan: [
      "Is the motion steady, at one speed in a straight line? If not, you can feel it.",
      "Ask what would happen in the same room at rest. The same thing happens here.",
      "For light the answer is c, whoever measures it and however the lamp is moving.",
      "For a claim about clocks, ask whether it would let the people inside find out they're moving. If so, it's false.",
    ],
    say: {
      ask: "How can you know that a heart beats slower on a fast ship, as seen from here, if you don't know anything about hearts?",
      points: ["A light clock on board runs slow, and we can work that out", "On board the heart has to keep step with it, as it does at home", "Otherwise the crew would notice that they're moving", "So the heart is slow by the same factor"],
      model: "I only need to know about the light clock. Seen from here, it runs slow. Now put it next to the astronaut. On board, the heart and the clock have to keep step just as they do at home, because if they drifted apart, the crew could tell that they're moving, and nothing inside can tell them that. So whatever slows the light clock slows the heart too. It's time itself that runs slow.",
    },
    step: "The train with the blinds down",
    make: makeSealed,
  },
  {
    id: "race", name: "Out and back against the wind",
    spot: "A boat, a plane or a beam of light goes out and back while a current or a wind carries it along or pushes it aside.",
    teach: [
      "Picture walking up an escalator that's coming down. If you take 3 steps a second and it brings you back 2, you gain only 1 step every second. Going down with it you do 5. Say it's 15 steps long. Going up takes 15 seconds and going down takes 3, so 18 in all. On ordinary stairs, the same 30 steps would take 10 seconds.",
      "The help didn't make up for the trouble, because the trouble lasted 15 seconds and the help only 3. So always work out the time of each leg, and add the times.",
      "Going straight across is different. The current wants to carry you sideways, so part of your speed has to work against that. Your own speed is the long side of a right triangle, the current is one short side, and what's left for the crossing is the other: √(c² − v²).",
      "In letters, the trip along takes longer than in still water by the factor 1/(1 − v²/c²), and the trip across only by the root of that. In the race of light, v was supposed to be the ether wind. The two beams shouldn't have tied, and they always did.",
    ],
    see: {
      demo: { plot: "lightrace" },
      guess: "Leave the shrinking at 0. At 0.6 c the trip along takes 1.563 times as long as at rest. At half that speed, 0.3 c, will the delay be half as large? And which beam loses?",
      saw: "At 0.3 c it's 1.099 for the trip along and 1.048 for the trip across. So the delay dropped from 56% to 10%, which is far less than half, because v comes in squared. The beam along the motion loses at every speed.",
    },
    plan: [
      "Along the current, the speed relative to the ground is c − v one way and c + v the other.",
      "The time of each leg is distance / speed. Then add the two times.",
      "Straight across, √(c² − v²) is left, both ways.",
      "For light, find how many meters behind the loser is, and divide by the length of a wave.",
      "Check that every trip takes longer with a current than without, and longest along it.",
    ],
    say: {
      ask: "An airplane flies to a city and back, with a wind blowing from there. The wind holds it back one way and helps the other way. Why doesn't it come out even?",
      points: ["Against the wind it's slow, so this leg takes a long time", "With the wind it's fast, so the help doesn't last long", "Times add, not speeds", "Extreme case: if the wind is as fast as the plane, it never arrives"],
      model: "Because the wind has more time to hold it back than to help. Against the wind the plane is slow, so that leg takes a long time. With the wind it's fast, and the help is soon over. It's the times that add up, and the long bad leg counts for more. You can see it best in the extreme case: if the wind were as fast as the plane, it would never get there at all.",
    },
    step: "The race of two light beams",
    before: { lesson: "vectors", what: "how to combine two motions at a right angle using Pythagoras" },
    make: makeRace,
  },
  {
    id: "slow-clocks", name: "Moving clocks run slow",
    spot: "You're comparing two times, one on board and one here, or you're asked how fast something has to fly, how long it lives, or how old a crew gets.",
    teach: [
      "Bounce a ball straight up and down on a moving bus. For you on the bus it goes along a short line, up and down. For someone at the bus stop the same bounce is a long zigzag. With a ball that's no problem, because seen from outside it's also going faster. But now make it a flash of light. Light can't be faster from outside, so a longer path at the same speed has to take a longer time.",
      "How much longer? In one second by your clock the light goes 1 light-second along the slant. At 0.6 c the ship has moved 0.6 light-seconds sideways, so Pythagoras leaves √(1 − 0.36) = 0.8 for the up-and-down part. That's all the light clock has counted, 0.8 seconds. This root tells you how fast any moving clock runs.",
      "So you can go in two directions, and that's where people slip up. From your time to theirs, you multiply by the root, and 5 seconds become 4. From theirs to yours, you divide by it, and 4 become 5. The moving clock always has the smaller number.",
      "At everyday speeds the square of v/c is tiny, and the clock loses only the fraction ½ v²/c². For an airliner that's about 30 billionths of a second a day.",
    ],
    see: {
      demo: { widget: "lightclock" },
      guess: "Set the moving clock to 60% of light speed. When the clock at rest has made 10 ticks, how many has the moving one made? Then guess again for 95%.",
      saw: "At 60% it has made 8 ticks, because the root is 0.8. At 95% it has made only 3, because the root is 0.31. Watch the slanted path of the light too. The flash goes just as fast in both clocks, but in the moving one it has farther to go.",
    },
    plan: [
      "Decide which clock is moving for the person asking. That one shows the smaller number.",
      "Work out √(1 − v²/c²): square the fraction of c, subtract it from 1, take the root.",
      "From our time to theirs, multiply by the root. From theirs to ours, divide by it.",
      "A distance is speed × our time, and it's our distance. Never mix the two sides.",
      "At everyday speeds use the short form: the clock loses the fraction ½ v²/c².",
    ],
    say: {
      ask: "Muons live about two millionths of a second. Even light goes only 660 m in that time. How can they come down through 10 km of air?",
      points: ["Their lifetime is counted by their own clock", "They fly at almost light speed, so for us their clock runs very slow", "For us they live many times longer", "So they get many times farther"],
      model: "Those two millionths of a second are counted by the muon's own clock. It's flying at almost the speed of light, so for us that clock runs very slow, perhaps 16 times slower. By our clocks the muon lives 16 times longer, and in that time it gets 16 times as far, about 10 km. So a lot of them reach the ground, and we can count them there.",
    },
    step: "How slow, exactly?",
    make: makeClocks,
  },
  {
    id: "short-rulers", name: "Moving things are shorter",
    spot: "You're asked for the length of something flying past, or whether it fits into something, or how long it takes to go by.",
    teach: [
      "How would you measure a fish that's swimming past your ruler? You have to read off its nose and its tail at the same moment. If you read the tail first and the nose a bit later, you get too much. So every length has a “now” hidden in it. And since two sides don't agree about “now”, they can't agree about lengths either.",
      "Here's how much it is. A ship is 100 m long for its crew and flies past a post at 0.8 c. For the crew, the post moves along the whole 100 m, but its clock is slow and counts only 0.6 of the time that takes. So for someone at the post the ship goes by in 0.6 of the time, at the same speed. That means it's only 60 m long.",
      "So the largest length belongs to the one who rides along. Everybody else multiplies it by the root √(1 − v²/c²).",
      "Two warnings. Only lengths along the motion change, so a ship gets shorter but never slimmer. And it works both ways. For the crew, they're the ones standing still, and your ruler is the short one.",
    ],
    see: {
      demo: { plot: "lightrace" },
      guess: "Set the speed to 0.8 c and the shrinking to 0. The trip along takes 2.778, and the trip across takes 1.667. How many times as long can the arm along the motion be if both trips are to tie? Work it out, then set the shrinking to 100%.",
      saw: "1.667 / 2.778 = 0.6, and that's the root √(1 − 0.64). With the full shrinking both take 1.667, so an upright light clock and one lying on its side tick together. If moving things didn't shrink by exactly this much, you could tell from inside that you're moving.",
    },
    plan: [
      "Who's riding along with the thing? They find its full length.",
      "Does the length lie along the motion? If it lies across, nothing changes.",
      "Work out the root √(1 − v²/c²) and multiply the full length by it.",
      "If you need a time, use the length and the time of the same side.",
      "Turn the story around. For the other side, you're the one who's short.",
    ],
    say: {
      ask: "A ship flies past and you find it shorter. Is it really shorter, or does it only look that way?",
      points: ["To measure it you mark both ends at the same moment", "You and the crew disagree about what “the same moment” is", "So both lengths are honest measurements", "No force squeezes it, and the crew doesn't notice anything"],
      model: "It's a real measurement, not a trick of the eye. I mark where the nose and the tail are at one moment, and I get less than the crew does. But nothing has squeezed the ship. The crew says I didn't mark both ends at the same moment, because my “now” isn't theirs, and for them my rulers are the short ones. A length belongs to a ship together with whoever is measuring it.",
    },
    step: "Why lengths must shrink",
    make: makeRulers,
  },
  {
    id: "whose-now", name: "At the same time, for whom?", concept: true,
    spot: "Someone says that two events in different places are simultaneous, or two sides each find the other's clocks slow, and it sounds like a contradiction.",
    teach: [
      "Two friends live at opposite ends of a long street. How can they start their stopwatches together? They need a signal, so let someone exactly in the middle flash a light. It has equal distances to go at equal speed, so it reaches both friends at once. That's a perfectly good way to set clocks that are far apart, and there's none better.",
      "Now put the street on a huge ship and let it fly past you. The crew does exactly the same thing, and for them the clocks start together. But you see the rear end run toward the light and the front end run away from it. So for you the rear clock starts first, and the front clock is behind from then on.",
      "Nobody has cheated. About events at one place there's never any argument. About events that are apart along the flight there is, and the disagreement grows with the distance: v x/c².",
      "This solves the riddle of how each side can find the other's clock slow. To say that a clock is slow you have to compare it twice, and the second time it's far away. Then you need your own “now” over there, and the other side doesn't accept it.",
    ],
    see: {
      demo: { plot: "spacetime" },
      guess: "Place runs along the bottom, and time goes up. For you, all events at the same height happen at the same moment. The line called now connects the events that are simultaneous for a traveler who's just passing you. At 0.5 c, what time do your clocks show, 2 light-years ahead, at the traveler's “now”?",
      saw: "They show 1 year, though here it's just 0. That's v x/c² = 0.5 × 2. At 0.9 c it's 1.8 years. The faster the traveler, the more this line tilts, but it never gets as steep as the path of light.",
    },
    plan: [
      "Name the two events, and say where and when each one happens.",
      "Are they at one place? Then everyone agrees on what happened together and in which order.",
      "Are they apart along the flight? Then ask: simultaneous for whom?",
      "If you're flying toward an event, it happens earlier for you. Clocks farther forward are behind.",
      "Tell the story once from each side. The facts at one place have to be the same in both.",
    ],
    say: {
      ask: "If I find your clock slow and you find mine slow, doesn't one of us have to be wrong?",
      points: ["The two clocks are side by side only once", "To compare rates you have to compare twice", "The second time they're far apart, and you have to know the time over there", "The two sides don't agree about that, so both can be right"],
      model: "No. We're side by side only once, and then we agree on what both clocks show. To say that yours is slow I have to look at it a second time, when it's far away, and compare it with a clock of mine that's over there. You say that clock of mine was set wrong, and I say the same about yours. So we're making two different comparisons, and both of them come out honestly.",
    },
    step: "What does “at the same time” mean?",
    make: makeNow,
  },
  {
    id: "new-rule", name: "One rule for place and time",
    spot: "You know where and when an event happens for one side, and you're asked for the place or the time for the other side. Or you're comparing two clocks on one ship.",
    teach: [
      "Imagine a map drawn with a different north. Each town has two numbers on your map and two others on mine, but it's the same town. To go from one map to the other, you mix the two numbers. An event is like that town. Its two numbers are where and when, and a flying observer has a map that's tilted relative to yours.",
      "You can build the rule from three facts you know. The tail of the ship has moved on, so subtract v t. Their rulers are short for you, so stretch by γ, and X = γ (x − v t). Their clocks farther forward are behind, so subtract v x/c² and stretch again, and T = γ (t − v x/c²).",
      "Try it at 0.8 c, where γ = 5/3. You see a lamp at x = 3 light-seconds flash at t = 9. Then X = 5/3 × (3 − 7.2) = −7, so it's 7 behind their tail, and T = 5/3 × (9 − 2.4) = 11. Check it with the number both sides have to agree on: 9² − 3² = 72 for you, and 11² − 7² = 72 for them.",
      "If v is small, γ becomes 1 and v x/c² disappears. Then X = x − v t and T = t, which is the old rule.",
    ],
    see: {
      demo: { plot: "spacetime" },
      guess: "Set the speed to 0.6 c and read off two numbers: what your clock shows when theirs shows 1 year, and how far away they are then. Square both and subtract one from the other. Will the result change at 0.8 c?",
      saw: "At 0.6 c it's 1.25 years and 0.75 light-years, and 1.5625 − 0.5625 = 1. At 0.8 c it's 1.67 and 1.33, and you get 1 again. That's the square of the 1 year on their own clock, and every side finds the same.",
    },
    plan: [
      "Write down x and t of the event, both from one side. Use seconds and light-seconds, so that c is 1.",
      "Work out γ = 1/√(1 − v²/c²).",
      "Place: X = γ (x − v t). Time: T = γ (t − v x/c²). Do the bracket first, then multiply by γ.",
      "For two events, take the differences in x and in t and use the same rule.",
      "Check with c² t² − x², which has to come out the same on both sides.",
    ],
    say: {
      ask: "Why do we need the piece v x/c² in the rule for time? Wouldn't the stretch be enough?",
      points: ["It says that clocks farther forward on the ship are behind", "Without it both sides would agree on what is simultaneous", "Then light couldn't go at c for both", "At everyday speeds it's far too small to notice"],
      model: "The stretch only tells you how fast a moving clock runs. But the ship has many clocks, one at each place, and for me they aren't set alike: the farther forward they are, the more they're behind. The piece v x/c² takes care of that. Without it we'd both have the same “now”, and then light couldn't go at the same speed for both of us. For a train it's less than a millionth of a millionth of a second.",
    },
    step: "The new rule: the Lorentz transformation",
    make: makeRule,
  },
  {
    id: "heavy-energy", name: "Energy has mass",
    spot: "Something takes in or gives off energy and you're asked about its mass. Or something flies near light speed, and you're asked for its momentum, its energy or its speed after a long push.",
    teach: [
      "Imagine pushing a shopping cart full of excited puppies. When they run around, the cart is a tiny bit harder to get moving than when they're asleep. It sounds like a joke, but for atoms in a hot gas it's true, and you can work it out. Whatever holds more energy inside is harder to push. It has more mass, by that energy divided by c².",
      "Because c² is so huge, 9 × 10¹⁶, the change is tiny. Give a thing 90 million joules, and it gets heavier by 90 million / (9 × 10¹⁶) = 10⁻⁹ kg, a millionth of a gram. The other way around, a single gram holds 9 × 10¹³ J.",
      "The energy of motion counts too, and that's why there's a speed limit. Push a particle with a steady force. At first the push goes into speed. Near c the speed hardly grows anymore, but energy and momentum still do: p = γ m v and E = γ m c². It gets harder and harder to speed up, and it never reaches c.",
      "At rest γ is 1, and E is m c². To get something flying you only have to supply what comes on top of that, (γ − 1) m c². For slow things that's the familiar ½ m v².",
    ],
    see: {
      demo: { plot: "speedcost" },
      guess: "Give a thing as much energy of motion as it has at rest, 1 × m c². Newton's rule says 1.41 c. How fast is it really? Then give it ten times as much. How much faster will it go?",
      saw: "For 1 × m c² it reaches 0.866 c, and for 10 × m c² it reaches 0.996 c. That's ten times the price for only 15% more speed, where Newton would have it at 4.47 c. The energy has no limit, but the speed does.",
    },
    plan: [
      "Did energy go in or come out? Then the mass went the same way, even if every atom stayed.",
      "Mass = energy / c², in joules, kilograms and 9 × 10¹⁶. Change to small units only at the end.",
      "For something fast, work out γ first. Then p = γ m v, and the total energy is γ m c².",
      "For the cost of a flight, subtract what it had at rest, which leaves (γ − 1) m c².",
      "Check that at a small speed you get the old formulas back.",
    ],
    say: {
      ask: "A hot cup of tea weighs more than the same cup when it's cold. Really? What is there more of?",
      points: ["No atom has been added", "The hot tea holds more energy, because its molecules move faster", "Energy has mass, E/c²", "The difference is about a millionth of a millionth of a kilogram, and no scale shows it"],
      model: "Yes, really. There isn't a single extra atom in it. But in the hot tea the molecules move faster, so there's more energy in the cup, and energy has mass. How much? The energy divided by c², and c² is so huge that the difference is about a millionth of a millionth of a kilogram. No scale can show that. In atomic nuclei the same effect is almost a hundredth, and there you can measure it.",
    },
    step: "Energy has mass",
    before: { lesson: "momentum", what: "what momentum is, and that at high speed it grows faster than m v" },
    make: makeMass,
  },
];

export const coach: LessonCoach = {
  lesson: "special-relativity", mistakes, ideas,
  questions: {
    // On a train moving at a steady 80 m/s, you toss an apple straight up. Where does it come down?
    dorr0q: {
      idea: "sealed-train", level: 1, options: [{ mistake: "motion-shows-inside", work: ["80 m/s × 1 s = 80 m"] }, { mistake: "motion-shows-inside" }, null],
      solution: ["Before the toss the apple, your hand and the air are all moving forward at 80 m/s.", "Your hand gives the apple an upward motion on top of that. Nothing pushes it forward or backward while it's in the air.", "So it keeps its 80 m/s forward. In that second it moves ahead 80 m, and so does your hand.", "It comes down in your hand."],
      sense: "On a plane at 250 m/s you can throw peanuts into the air and catch them in your mouth.",
    },
    // First, a race on a river. A boat makes 5 km/h through the water, and the river flows at 3 km/h.
    "1jxvzb8": {
      idea: "race", level: 1,
      typed: [
        { value: 3.2, why: "That's the time on a lake. With and against don't cancel, because the slow leg lasts much longer than the fast one.", mistake: "wind-cancels", work: ["16 / 5 = 3.2 hours"] },
        { value: 4, why: "4 hours is the trip upstream alone, or a trip straight across and back. You still need the 8 km home.", mistake: "left-out", work: ["8 / 2 = 4 hours"] },
        { value: 8, why: "You let the river hold the boat back both ways. Downstream it helps.", mistake: "left-out", work: ["16 / 2 = 8 hours"] },
        { value: 2, why: "You used the 8 km/h of the trip home for both legs. Upstream the boat makes only 2 km/h.", mistake: "left-out", work: ["16 / 8 = 2 hours"] },
        { value: 1, why: "That's the trip downstream alone.", mistake: "left-out", work: ["8 / 8 = 1 hour"] },
      ],
      solution: ["Upstream the boat makes 5 − 3 = 2 km/h relative to the ground, so 8 km take 8 / 2 = 4 hours.", "Downstream it makes 5 + 3 = 8 km/h, so 8 km take 8 / 8 = 1 hour.", "Add the times: 4 + 1 = 5 hours."],
      sense: "That's longer than the 3.2 hours on a lake. The river held the boat back for 4 hours and helped it for only 1.",
    },
    // At 60% of light speed clocks run slow by a factor of 1.25. A traveler's watch shows 4 hours.
    e2wysu: {
      idea: "slow-clocks", level: 1,
      typed: [
        { value: 3.2, why: "You divided. But the traveler's watch is the slow one, so your clocks have to be ahead, not behind.", mistake: "turned-around", work: ["4 / 1.25 = 3.2"] },
        { value: 4, why: "That would mean the watch keeps your time. Every clock that flies past you is slow, not only a light clock.", mistake: "only-light-clocks", work: ["4 hours, as on the watch"] },
        { value: 6.4, why: "You used the 60% itself. The effect comes through the square and the root, and the 1.25 already includes that.", mistake: "no-square", work: ["4 × (1 + 0.6) = 6.4"] },
      ],
      solution: ["For you the traveler is moving, so the traveler's watch runs slow and shows the smaller number.", "For each hour on the watch, 1.25 hours pass for you.", "4 × 1.25 = 5 hours."],
      sense: "Check it with the root: √(1 − 0.36) = 0.8, and 0.8 of your 5 hours is the 4 on the watch.",
    },
    // Is it only light clocks that slow down?
    "193gvfc": {
      idea: "sealed-train", level: 2, options: [{ mistake: "only-light-clocks" }, null, { mistake: "only-light-clocks" }],
      solution: ["Put a wristwatch and a plant next to the light clock in a closed ship.", "At rest they all keep step. If they fell out of step in flight, the crew would see it and know they were moving.", "Nothing inside can tell them that, so they keep step in flight too.", "For you the light clock is slow by γ, so everything else on board is slow by γ as well."],
      sense: "People have tested this with muons, with atomic clocks on airplanes, and with satellites. Once you allow for gravity, which affects clocks too, each one was slow by just the factor that goes with its speed.",
    },
    // A rocket is 100 m long for its crew. It passes you at 80% of light speed.
    lznqrz: {
      idea: "short-rulers", level: 1,
      typed: [
        { value: 166.7, why: "You divided by the root. But the crew, who ride along, find the largest length. Everybody else finds less.", mistake: "turned-around", work: ["100 / 0.6 = 166.7 m"] },
        { value: 100, why: "That's the crew's own length. If it's flying past you, you find a different one.", mistake: "newton-forever", work: ["the same 100 m"] },
        { value: 20, why: "You subtracted the 80% itself. It has to go through the square and the root, and that gives the 0.6.", mistake: "no-square", work: ["100 × (1 − 0.8) = 20 m"] },
        { value: 36, why: "0.36 is 1 − v²/c². You still need the root of that, which is 0.6.", mistake: "no-square", work: ["100 × 0.36 = 36 m"] },
      ],
      solution: ["The crew is at rest relative to the rocket, so 100 m is its full length.", "For you it's moving lengthwise, so you measure only √(1 − v²/c²) = 0.6 of that.", "100 × 0.6 = 60 m."],
      sense: "The width stays the same. And for the crew, your meter sticks are the ones that are only 60 cm long.",
    },
    // A ship passes the Earth at a steady 60% of light speed. What does the crew find about our clocks?
    fnbnq4: {
      idea: "whose-now", level: 2, options: [null, { mistake: "truly-at-rest" }, { mistake: "truly-at-rest" }],
      solution: ["Sit in the ship. It's quiet and nothing moves. Outside, the Earth is flying past at 60% of light speed.", "The same laws hold for the crew as for us. One of them says that clocks flying past run slow, by γ = 1.25.", "So the crew finds our clocks slow, by the same factor.", "Both can be right, because the clocks are side by side only once. To look again later you need a “now” in a distant place, and the two sides disagree about that."],
      sense: "If only one side found the other slow, we'd know who's truly moving. Nothing in nature tells us that.",
    },
    // Two flashes happen at the same moment for you. For someone flying past, were they at the same moment?
    "1ij7v93": {
      idea: "whose-now", level: 1, options: [{ mistake: "one-true-now" }, { mistake: "one-true-now" }, null],
      solution: ["For the person flying, the time of an event is T = γ (t − v x/c²). It depends on your t and also on the place x along the flight.", "Your two flashes have the same t. If they also have the same x, their T is the same.", "If one was farther along the direction of flight, its x is larger and its T is smaller. So for the person flying it came first."],
      sense: "It's the same story as the lamp in the train car. The passengers find that both doors open together, and people on the platform don't.",
    },
    // Test the new rule on light. At what time T does this happen for the crew?
    "1lgs495": {
      idea: "new-rule", level: 2,
      typed: [
        { value: 6.25, why: "You left out the place. The rock is 5 light-seconds along the flight, and clocks farther forward are behind.", mistake: "left-out", work: ["1.25 × 5 = 6.25"] },
        { value: 2, why: "2 is only the bracket. You still have to multiply by γ.", mistake: "stopped-early", work: ["5 − 0.6 × 5 = 2"] },
        { value: 10, why: "You added the piece with the place. You have to subtract it.", mistake: "lost-sign", work: ["1.25 × (5 + 3) = 10"] },
        { value: 4, why: "That would be right for a clock at the ship's tail. But this happens at the rock, 5 light-seconds away.", mistake: "mixed-sides", work: ["5 / 1.25 = 4"] },
        { value: 1.6, why: "You divided by γ. In the rule for T you multiply by it.", mistake: "turned-around", work: ["(5 − 3) / 1.25 = 1.6"] },
      ],
      solution: ["For you the event is at x = 5 light-seconds and t = 5 seconds.", "The piece to subtract is v x/c² = 0.6 × 5 = 3.", "The bracket is 5 − 3 = 2, and multiplying by γ gives 1.25 × 2 = 2.5 seconds.", "The place is X = 1.25 × (5 − 0.6 × 5) = 2.5 light-seconds, so the light went at c for the crew too."],
      sense: "c² t² − x² is 25 − 25 = 0 for you and 6.25 − 6.25 = 0 for the crew. For light it's always zero.",
    },
    // A full phone battery holds 45,000 J more than an empty one. How much more mass, in billionths of a gram?
    cwdgm3: {
      idea: "heavy-energy", level: 2,
      typed: [
        { value: 0, why: "You're right that charging it didn't add any atoms. But it added energy, and energy has mass.", mistake: "atoms-count", work: ["the same atoms, so 0"] },
        { value: 0.0005, why: "The result 5 × 10⁻¹³ is in kilograms, and you read it as grams.", mistake: "lost-unit", work: ["5 × 10⁻¹³ g = 0.0005 billionths of a gram"] },
        { value: 500, why: "That's three zeros too many. A kilogram is a thousand grams, not a million.", mistake: "lost-unit", work: ["5 × 10⁻¹³ kg taken as 5 × 10⁻⁷ g"] },
        { value: 1.5e8, why: "You divided by c instead of c².", mistake: "no-square", work: ["45,000 / (3 × 10⁸) = 1.5 × 10⁻⁴ kg"] },
      ],
      solution: ["Energy has mass: m = E/c².", "45,000 / (9 × 10¹⁶) = 5 × 10⁻¹³ kg.", "A kilogram is 1,000 grams, so that's 5 × 10⁻¹⁰ g.", "A billionth of a gram is 10⁻⁹ g, so it's 0.5 of them."],
      sense: "The smallest speck of dust you can see on the screen weighs about a hundred times more.",
    },
    // A strong sealed box holds air and a burning candle. What does a perfect scale say?
    "1d9lina": {
      idea: "heavy-energy", level: 1, options: [{ mistake: "atoms-count" }, null, { mistake: "left-out" }],
      solution: ["Draw a line around the box. No atom crossed it.", "But heat did. While the box cooled, energy went out through the walls.", "Energy has mass, E/c². So the box got lighter by the heat that left, divided by c².", "The atoms inside are now bound more tightly than before, with less energy. That's where the heat came from."],
      sense: "While the box was still hot, with all the heat inside, the scale wouldn't have shown any change at all.",
    },
  },
};
