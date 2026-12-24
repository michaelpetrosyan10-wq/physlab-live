/** The coach for "Special relativity". Like the lesson it takes c = 300,000 km/s and c² = 9 × 10¹⁶. */
import type { Random } from "../random";
import { area, fromCases, slope, solve } from "../tools";
import type { Idea, LessonCoach, Level, Made, Mistake } from "../types";
import { an, capital, num, PEOPLE, plus, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "light-gets-push", habit: "everyday", name: "Added a speed to light",
    thinking: "A ball thrown forward from a train gets the speed of the train on top, and running after it makes it seem slower. So it seems that light should get faster or slower in the same way.",
    why: [
      "Look at two stars that circle each other. If the one that comes toward us gave its light a push, that light would overtake the light it sent half a turn earlier. We would see one star in several places at once. We see a single star going tidily around.",
      "In 1964 particles at 99.975% of light speed gave off light. It should have gone at nearly 2 c. It was timed, and it went at c.",
    ],
    fix: "Whoever measures light in empty space finds c, whatever the lamp does and whatever they do themselves. A gap between a flash and a ship may close at c + v or c − v for you, but that is two things moving, not a new speed of light.",
    always: "Light goes at c for everyone. Never add a speed to it.",
  },
  {
    id: "motion-shows-inside", habit: "everyday", name: "Thought motion must show inside",
    thinking: "In a car or a bus you feel that you are moving: it shakes, it brakes, it takes bends. So it seems that something inside should behave differently, and the more so the faster you go.",
    why: [
      "Close your eyes on a smooth flight at 900 km/h and drop a coin. It falls straight to your feet. If moving on forward needed a push, the coin would hit the wall behind you at 250 m/s.",
      "What you feel in a car are changes of the motion: bumps, brakes and bends. You are riding on the Earth at 30 km/s around the Sun just now, and you feel nothing.",
    ],
    fix: "Ask whether the speed or the direction changes. If not, everything inside goes as it does at home.",
    always: "Steady motion does not show inside. Only changes do.",
  },
  {
    id: "only-light-clocks", habit: "picture", name: "Took it for a trick of the clock",
    thinking: "It was shown with a clock made of light, and there one sees why: the light has a longer way. A watch with wheels or a heart has no such light in it, so it seems that they should go on as usual.",
    why: [
      "Put a wristwatch beside the light clock in a closed ship. If only one of them slowed down, the crew would see the two drift apart, and they would know that they are moving. But nothing inside can tell them that.",
      "Muons have no mirrors and no light in them. They fall apart after 2.2 millionths of a second on average. Fast ones last just as many times longer as the light clock says, or hardly any would reach the ground.",
    ],
    fix: "The light clock is only the clock that is easiest to work out. What it shows holds for time itself on board, for every watch, atom and heart.",
    always: "One clock slows, all slow: watches, atoms and hearts.",
  },
  {
    id: "one-true-now", habit: "everyday", name: "Believed in one now for everybody",
    thinking: "At this moment something is happening on Mars, and it seems to be the same moment for everybody. All your life every clock you compared has agreed with that.",
    why: [
      "Let a lamp flash in the middle of a carriage. Inside, both ends are equally far away, so the light arrives at both at once. From the platform the rear end comes to meet the light and the front end runs away. So it arrives at the rear first. Both use light at the speed c, and nobody has made a mistake.",
      "You never noticed because the difference is tiny: for a train of 400 m at 80 m/s less than a millionth of a millionth of a second.",
    ],
    fix: "Ask where the two events are. At one place everybody agrees on the order. If one is farther along the direction of flight, now depends on who is asked.",
    always: "At the same time, for whom?",
  },
  {
    id: "truly-at-rest", habit: "viewpoint", name: "Took one side for truly at rest",
    thinking: "One of the two has engines and flies, the other stands on solid ground. So it seems that the one really moves and the other really rests, and that the effects belong to the one that moves.",
    why: [
      "Sit in a train at the station and look at the train beside you. One of them begins to glide. Which one? As long as it is smooth, you cannot tell without looking at the platform.",
      "And the platform is no judge either. It goes around the axis of the Earth, around the Sun and around the Galaxy. Nothing in nature is marked as standing still.",
    ],
    fix: "Tell the story once from each side. Each may say: I stand still, and the other one flies past. All the rules hold in both stories.",
    always: "Swap the two sides. The rules must stay the same.",
  },
  {
    id: "turned-around", habit: "direction", name: "Stretched where it shrinks",
    thinking: "You had the right factor and used it the wrong way around. It is easy to do, because clocks run slow and yet more time passes, and one word pulls each way.",
    why: [
      "Put it as a story. The traveler's watch is slow. When it shows 4 hours, your fast one is already further, at 5. So from the slow watch to yours the number gets larger, and from yours to the slow one it gets smaller.",
      "For lengths, the largest number belongs to the one who rides with the thing. Everybody else finds it shorter, never longer.",
    ],
    fix: "Before you calculate, say which of the two numbers must be the larger one. Then multiply or divide so that it comes out like that.",
    always: "First say which number is larger, then calculate.",
  },
  {
    id: "mixed-sides", habit: "viewpoint", name: "Mixed the numbers of two sides",
    thinking: "There are two distances and two times in the story, and they look alike. You put a distance measured by one side together with a time measured by the other.",
    why: [
      "A ship flies 4 light-years by our measure, at 0.8 c. For us that takes 5 years, and 4 / 5 = 0.8. On board only 3 years pass. If you divide our 4 light-years by their 3 years, you get 1.33 times the speed of light, for a ship that was slower than light all the time.",
      "For the crew the way itself is shorter, 2.4 light-years, and 2.4 / 3 = 0.8 again. Each side is right as long as it stays with its own numbers.",
    ],
    fix: "Make two columns, ours and theirs. Speed is distance divided by time, both from one column.",
    always: "Never divide our distance by their time.",
  },
  {
    id: "no-square", habit: "scaling", name: "Lost a square or a root",
    thinking: "The speed went in as speeds usually do, evenly, or a square or a root was dropped on the way. The formula is crowded, and at first sight the square looks like a detail.",
    why: [
      "Take 10% of light speed. If the effect went evenly with v, clocks would be slow by 10%. With the square and the root it is half a percent. For a car, the difference between the two ways is a factor of twenty million.",
      "The square comes from Pythagoras: the slanted way of the light is the long side of a triangle. Without squares there would be no triangle.",
    ],
    fix: "Work in this order: share of light speed, square it, take it from 1, take the root. Say each step aloud.",
    always: "Square, take from 1, then the root. Always in this order.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is a true number from the middle of the way. After several steps it feels like the end, and it has a size that looks plausible.",
    why: [
      "In relativity many numbers lie between 0 and 1: v/c, its square, one less the square, the root. They all look like answers. Only one of them is the share that was asked.",
      "Test it at a small speed. At 1% of light speed clocks and rulers must be practically normal, so the factor must be 1 to several digits. A number like 0.01 or 0.0001 is then a step on the way, not the end.",
    ],
    fix: "Give each number on your paper a name: this is v/c, this is its square, this is the root, this is the time by my clock.",
    always: "Name your last number, then read the question once more.",
  },
  {
    id: "left-out", habit: "part", name: "Counted only one part",
    thinking: "One piece of the story stood out, and you worked with that one. The other piece is easy to miss: the way back, the way the ship has gone in the meantime, or the energy a thing has already at rest.",
    why: [
      "A walk to the shop costs you the way there and the way home. If you count only one of them, you come home late, however exactly you counted it.",
      "The new rule for time has two pieces: your time, and a bit of your distance. For a clock right beside you the second one is zero, and nobody would miss it. For a clock far away it can be larger than the first.",
    ],
    fix: "Say in words what each part of the formula is for. Then check that every part of the story has its place.",
    always: "Point at each part of the story and find it in your sum.",
  },
  {
    id: "wind-cancels", habit: "adding", name: "Let with and against cancel",
    thinking: "On the way out the stream holds you back, on the way home it helps you by just as much. So it seems that the two make up for each other, and the trip takes as long as in still water.",
    why: [
      "Push it to the extreme. You swim at 1 m/s against a current of 1 m/s. You never get anywhere, and no help on the way home can make up for that.",
      "What counts is time, not speed. You spend a long time in the slow part and only a short time in the fast part. So the slow part has more weight, and the trip always takes longer.",
    ],
    fix: "Work out the time of each leg by itself, distance divided by its own speed. Then add the times, never the speeds.",
    always: "Add the times of the legs, not their speeds.",
  },
  {
    id: "lost-unit", habit: "units", name: "Lost a unit or a power of ten",
    thinking: "The thinking was right, and a step between two units went missing: meters and kilometers, grams and kilograms, or some of the many zeros of c².",
    why: [
      "In this lesson the numbers run from 10¹⁶ down to 10⁻¹³. With such sizes no feeling warns you when a factor of a thousand is gone.",
      "A check that always helps: 1 gram is 9 × 10¹³ joules, about what a large power station gives in a day. If a phone battery comes out at a gram, some zeros are lost.",
    ],
    fix: "Turn everything into meters, kilograms, seconds and joules first. Add up the powers of ten by themselves.",
    always: "Meters, kilograms, seconds first. Then count the powers of ten.",
  },
  {
    id: "atoms-count", habit: "names", name: "Counted atoms instead of energy",
    thinking: "Mass seems to be the amount of stuff, and the stuff is atoms. If no atom comes or goes, the mass should stay. For every scale you have ever used that is true.",
    why: [
      "Weigh the parts of a helium nucleus one by one, two protons and two neutrons, and then the finished nucleus. The nucleus is lighter by almost 1%, though not one particle is missing. The Sun lives from this difference.",
      "What the scale feels is all the energy inside, divided by c². Most of it sits in the particles at rest. But how tightly they are bound, and how fast they move about, counts too.",
    ],
    fix: "Ask whether energy went in or out, as heat, light, charge or work. Then the mass went up or down with it.",
    always: "Energy in, mass up. Energy out, mass down.",
  },
  {
    id: "squeezed", habit: "picture", name: "Pictured something being squeezed",
    thinking: "Shorter sounds as if a force were pressing the thing together. Then the crew should feel it, and the thing should get thinner or thicker in the other directions as well.",
    why: [
      "The ship does not even know that someone flies past it. For the crew nothing has changed. By their rulers it is you who are short, and you do not feel squeezed either.",
      "Across the motion nothing shrinks. Take two equal hoops that fly through each other. If the moving one were narrower, each would have to slip inside the other. Both cannot be.",
    ],
    fix: "It is about measuring: where are both ends at one moment? The two sides disagree about at one moment. No force is needed.",
    always: "Shorter only along the motion, and nobody on board feels it.",
  },
  {
    id: "newton-forever", habit: "limits", name: "Used the old rules near light speed",
    thinking: "One length for everybody, m v, ½ m v² and v = a t have worked for everything so far, so you used the old rules here too. For cars, and even for rockets, nobody would notice the difference.",
    why: [
      "Push with 1 g for two years, and v = a t gives twice the speed of light. Machines have given particles thousands of times the energy with which, by ½ m v², they would reach light speed. They come closer and closer to c, and none has ever passed it.",
      "At 0.99 c the measured momentum is 7 times m v. If the magnets of the big rings were built for m v, the beam would fly into the wall.",
    ],
    fix: "Look at v/c first. Above about a tenth, bring in the root √(1 − v²/c²), for times and lengths as well as for p = γ m v and E = γ m c².",
    always: "Above a tenth of light speed, bring in γ.",
  },
  {
    id: "lost-sign", habit: "direction", name: "Lost which way it counts",
    thinking: "The size is right and a sign turned around, or a piece was added that should be taken away. In the new rule there are two minus signs, and one gets lost easily.",
    why: [
      "Use a slow train as a test. After 10 s at 30 m/s its tail is 300 m along. A bird at 400 m is 100 m ahead of the tail, not 700. So it must be x − v t.",
      "And for the time: of two clocks on a ship the front one is behind for you. The farther forward, the more is taken off. So it must be t − v x / c².",
    ],
    fix: "Take off v t for the place, because the ship has moved up. Take off v x / c² for the time, because clocks farther forward are behind.",
    always: "Both pieces are taken off: x − v t and t − v x / c².",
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
        question: space ? `In ${place}, coasting steadily at ${speed}, you let go of ${thing} without a push. Where is it ${time} later?` : `In ${place} that moves smoothly and straight at ${speed}, you throw ${thing} straight up. It is in the air for ${time}. Where does it come down?`,
        right: [space ? "Still beside your hand" : "In your hand", `You, the air and the ${thing.replace(/^a (set of |ball of )?/, "")} all share the speed of ${speed}, and nothing takes it away.`],
        wrong: [[space ? "Against the rear wall" : "Far behind you", "That would be so if it lost its forward motion on leaving your hand. Nothing takes that away.", "motion-shows-inside"], [space ? "A little behind you" : "A little behind you, the more the faster you go", "Not even a little. Steady motion leaves no trace inside, at any speed.", "motion-shows-inside"]],
        solution: [`Before you let go, everything on board moves along at ${speed}.`, "Nothing pushes forward or backward afterward, so this stays as it is.", "So the thing keeps up with you, and inside all goes as at home."],
        sense: "People play table tennis on ships and pour coffee at 900 km/h.",
        because: "Seen from outside, hand and thing move forward by exactly the same distance in that time, so neither gets ahead.",
      };
    },
    (r) => {
      const [veh, a, b, c] = r.pick([["a train with the blinds down", "It brakes before a station", "It takes a long, gentle bend", "It runs straight at a steady 300 km/h"], ["the hold of a ship without windows", "It turns slowly to the left", "It comes to rest at the quay", "It glides on at a steady 40 km/h"], ["an elevator", "It sets off", "It slows down for the next floor", "It goes up at a steady 10 m/s"]] as const);
      return {
        question: `You are in ${veh}. Which of these can you not notice from inside, by any experiment at all?`,
        right: [c, "Steady motion along a straight line cannot be told from standing still. That is the principle of relativity."],
        wrong: [[a, "Here the velocity changes. Hanging things swing, and you feel it at once.", "motion-shows-inside"], [b, "Here the velocity changes too, in size or in direction, and water in a glass tilts or presses harder.", "motion-shows-inside"]],
        solution: ["Go through the three and ask: does the speed or the direction change?", "In two of them it does, and changes can be felt.", "In the third nothing changes, so nothing inside can give the motion away."],
        sense: "The Earth carries you around the Sun at 30 km/s, and nobody has ever felt it.",
        because: "Newton's laws speak only of changes of velocity. If you add the same steady velocity to everything, no change becomes different.",
      };
    },
    (r) => {
      const [who, v] = r.pick([["A spaceship", 0.5], ["A distant galaxy", 0.6], ["A space probe", 0.1], ["A fast ion", 0.9]] as const), to = r.pick(["toward you", "away from you"]);
      return {
        question: `${who} moves ${to} at ${num(v)} c and sends out a flash of light. How fast do you find the light coming in, through empty space?`,
        right: ["At c", "Light has one speed for everyone, whatever the lamp does."],
        wrong: [[`At ${num(to === "toward you" ? 1 + v : 1 - v)} c`, `You ${to === "toward you" ? "added the speed of the source" : "took off the speed of the source"}. Balls do that, light does not.`, "light-gets-push"], [`At c only if you stand still compared with it`, "Then you could find out who really stands still, and nothing can do that.", "truly-at-rest"]],
        solution: ["A wave that has left its source no longer cares how the source moves.", "And everyone who moves steadily measures the same c.", "So it comes in at c, however fast the source is."],
        sense: "What does change is the color of the light. Stars that move away look redder.",
        because: "Double stars show it: light sent while a star comes toward us never overtakes the light sent while it goes away.",
      };
    },
    (r) => {
      const [thing, job, times] = r.pick([["An egg timer", "ring", [3, 5, 8]], ["A wind-up toy", "run down", [2, 3, 4]], ["A small candle", "burn down", [30, 60, 90]], ["A bowl of yeast dough", "rise", [40, 50, 60]]] as const), time = r.pick(times), v = r.pick(["50%", "80%", "99%"]);
      return {
        question: `${thing} takes ${time} minutes to ${job}, tested at home. A crew takes it along in a ship at a steady ${v} of light speed. How long does it take by a watch on board?`,
        right: [`${time} minutes, as at home`, "For the crew everything goes on as at home. The watch and the thing are slowed alike, seen from outside."],
        wrong: [[`More than ${time} minutes`, "Moving things do run slow, seen from outside. But the watch on board is slow by just the same factor.", "mixed-sides"], [`Less than ${time} minutes`, "Then the crew would know that they are moving, just by looking at the two.", "motion-shows-inside"]],
        solution: ["The watch on board and the thing on board travel together.", "If they disagreed, the crew could find out inside a closed ship that it moves. That is impossible.", `So the watch counts the usual ${time} minutes.`],
        sense: "Only when their watch is compared with clocks outside does something strange show up.",
        because: "The crew may say that they stand still, and at rest the thing has always taken this long.",
      };
    },
  ],
  2: [
    (r) => {
      const v = r.pick([0.5, 0.6, 0.8, 0.9, 0.99]), who = r.pick(PEOPLE);
      return {
        question: `A flash of light passes you. ${who} chases it in a ship at ${v} c. How fast does the flash get away from ${who}, by ${who}'s own rulers and clocks?`,
        right: ["At c", "Everybody who moves steadily measures c, also someone who chases the light."],
        wrong: [[`At ${num(1 - v)} c`, "That is how fast the gap grows for you. For the one in the ship distances and times are different, and the result is c again.", "light-gets-push"], ["At c, but only if the ship's clocks are faulty", "The clocks are good ones, and with good clocks it comes out at c. Time on board really is another time.", "only-light-clocks"]],
        solution: ["By the old rule X = x − v t one would take one speed from the other.", "But then the crew could measure their speed inside, with a flash, and steady motion would show.", "So the old rule must be wrong for fast things, and the crew finds c.", "What gives way are the distances and the times on board."],
        sense: "You may well say that the gap between ship and flash grows slowly. That is your measurement of two things, not the speed of light for the ship.",
        because: "For the crew the ship stands still, and a flash that leaves a ship at rest goes at c.",
      };
    },
    (r) => {
      const what = r.pick(["the heartbeat of the crew", "the growth of the plants on board", "the decay of a lump of radium", "the swing of a wheel on a spring", "the time in which a cut heals"]);
      return {
        question: `Seen from the Earth, the light clock on a fast ship runs slow. What about ${what}?`,
        right: ["It is slow by the same factor", "If it kept another time, the crew would see it drift against the light clock, and so detect their motion."],
        wrong: [["It is not affected, because there is no light in it", "The light clock was only the easiest one to work out. Everything on board keeps the same time.", "only-light-clocks"], ["It is slow too, but one would need to know by how much for each thing", "The factor cannot depend on the thing, or two things side by side would get out of step.", "only-light-clocks"]],
        solution: ["Put the thing beside the light clock and look at both from inside.", "They must keep step, as they do at home, or the crew would find out that they move.", "From outside, the light clock is slow by γ. What keeps step with it is slow by γ too.", "So time itself runs slow on the ship, for everything."],
        sense: "Nobody has to know how a heart works to be sure of this.",
        because: "Muons show it: their decay has nothing to do with mirrors, and yet it slows by exactly the factor of the light clock.",
      };
    },
    (r) => {
      const a = r.pick([0.6, 0.5, 0.8]);
      return {
        question: `Two ships fly past each other in empty space at ${a} c, engines off. In each one the crew says: "We stand still, and the others are moving." Who is right?`,
        right: ["Both may say so, and no experiment can decide", "All laws look the same for both. Only the motion of one compared with the other means something."],
        wrong: [["The one that never had to use its engines", "What happened before is over. Now both glide steadily, and nothing inside either one tells.", "truly-at-rest"], ["The one that finds the other clocks slow", "Each crew finds that the clocks of the others are slow. That gives no winner.", "truly-at-rest"]],
        solution: ["To say who moves, one needs an experiment whose result depends on the speed.", "Each experiment inside a gliding ship goes just as at home.", "Looking out, each one sees only the other one coming.", "So only the speed between the two has a meaning."],
        sense: "It is like two trains side by side at a station: one glides off, and you cannot tell which.",
        because: "Swap the names of the ships in the whole story. Not one word has to be changed, so nothing can favor one of them.",
      };
    },
    (r) => {
      const turn = r.pick(["was turned by a quarter of a turn", "was turned slowly all the way around", "floated on mercury and was kept turning slowly"]);
      return {
        question: `In the race of the two light beams, the instrument ${turn} while one watched the bright and dark bands. Why turn it at all?`,
        right: ["The arms change places, and a delay would then move the bands", "One cannot switch off the ether wind to see where the bands would be without it. So one makes the loser the winner."],
        wrong: [["Turning makes the light go faster along one of the two arms", "Light has its speed in the ether, if there were one, whatever the instrument does. Turning only changes which arm lies along the wind.", "light-gets-push"], ["Only while it is turning can one feel whether it moves", "A steady motion cannot be felt. The idea was to see it with light, and even that failed.", "motion-shows-inside"]],
        solution: ["If there were an ether wind, the beam along it would come in a little later.", "A delay shifts the bands, but from one picture alone nobody can tell where they would be without wind.", "Turn it, and the late beam becomes the early one. The bands would have to move.", "They did not. So there was no delay in the first place."],
        sense: "It is the way to test a scale too: swap the two pans and see whether it still balances.",
        because: "Any fault of the arms, such as one being a little longer, turns along with the instrument. Only a wind from outside would stay where it is.",
      };
    },
  ],
  3: [
    (r) => {
      const [inventor, clock] = [r.pick(PEOPLE), r.pick(["a clock with a steel spring", "a clock that counts drops of water", "a clock that lives on a chemical reaction", "a clock with a heavy spinning wheel"])];
      return {
        question: `${inventor} has built ${clock} and claims that it keeps true time at any speed, while light clocks run slow. If that were true, what could one do with it?`,
        right: ["Find out in a closed ship how fast it is moving", "Put it beside a light clock on board. The two would drift apart by an amount that depends on the speed. So the claim breaks the principle of relativity."],
        wrong: [["Nothing special, since it would only be a better clock", "Better than what? Next to a light clock it would drift, and that drift would show the motion.", "only-light-clocks"], ["Keep the correct time for everyone in the universe", "There is no such time. Observers who move differently disagree, and each of them is right.", "one-true-now"]],
        solution: ["Take both clocks on board and close all windows.", "At rest they agree. In flight, by the claim, the light clock falls behind the other one.", "The crew could then work out their speed from inside, without looking at anything.", "Every experiment ever made says that this cannot be done. So the claim must be wrong."],
        sense: "This is a strong kind of argument. It holds for every clock that anyone will ever build.",
        because: "The same argument covers muons, and there it was measured: they slow down exactly like a light clock.",
      };
    },
    (r) => {
      const thing = r.pick(["two equal hoops fly toward each other, face to face", "a tube and an equal tube fly toward each other, end to end", "two equal rings on one line approach each other"]);
      return {
        question: `Suppose ${thing}. Someone says that a moving thing gets narrower across its motion. Why can that not be?`,
        right: ["Then each would have to pass through the inside of the other", "For each side it is the other one that moves. Only one thing can really happen, and both sides must agree on it."],
        wrong: [["Because there is no force that squeezes it from the sides", "There is no force along the motion either, and there it does get shorter. The reason is another one.", "squeezed"], ["Because no length at all changes when a thing moves", "Lengths along the motion do get shorter. Only across the motion nothing changes, and that is what has to be shown.", "newton-forever"]],
        solution: ["Say you ride with the first. Then the second one moves, would be narrower, and would slip through yours.", "Now ride with the second. Then the first would be narrower and would slip through the other.", "But whether one goes inside the other is a fact. One could see the marks afterward.", "The two stories contradict each other, so there is no change across the motion."],
        sense: "Along the motion there is no such contradiction, because there the two sides do not agree on what is at the same moment.",
        because: "The light clock uses it as well: the gap between its mirrors lies across the motion, so it is the same for both sides.",
      };
    },
    (r) => {
      const wave = r.pick(["the sound of a horn", "a ripple on a pond", "a wave that runs along a rope"]);
      return {
        question: `${capital(wave)} and light have something in common: neither gets faster when its source moves. What is different about light?`,
        right: ["Light has the same speed even for someone who runs toward it", "Other waves have their speed compared with what carries them. Light needs no carrier, and everyone finds c."],
        wrong: [["Nothing, light too is carried by a stuff that fills all space", "That was the idea of the ether. Every search for a wind of it failed.", "light-gets-push"], ["Light is only much faster, so nobody notices the difference", "It was looked for with instruments that would have noticed it easily. The difference is not small. It is zero.", "light-gets-push"]],
        solution: [`For ${wave} there is something that carries it, and its speed is counted from there.`, "Whoever moves through this carrier meets the wave faster or slower.", "For light such a carrier was looked for, and the race of the two beams should have shown its wind.", "It showed nothing. So for light there is only one speed, the same for everyone who measures it."],
        sense: "Run toward a honking car, and the sound comes at you faster than usual. With light nothing of the kind happens.",
        because: "If light had a carrier, a closed train could find out its motion with a flash of light, and the principle of relativity would fail.",
      };
    },
    (r) => {
      const [a, b] = r.pick([["Newton's laws", "Maxwell's laws of light"], ["the laws of moving balls", "the laws of electricity and light"]] as const);
      return {
        question: `Under the old rule X = x − v t, T = t, ${a} look the same on board a ship, and ${b} do not. Under the new rule it is the other way around. How was it decided which one had to change?`,
        right: ["By experiment: light and fast particles fit only the new rule", "There can be only one right rule. So the laws of motion had to be repaired. The momentum got its factor γ."],
        wrong: [["Both rules are right, one for light and one for balls", "Then a ball and a flash together would show the motion of a closed ship. One ship cannot have two rules for its rulers and clocks.", "newton-forever"], ["The old rule is right, and light is slowed by the ship", "The race of the two beams looked for just that and found nothing.", "motion-shows-inside"]],
        solution: ["A rule for changing sides tells how distances and times on board follow from yours. It cannot depend on what one looks at.", "So one of the two sets of laws must fail the test and be changed.", "Light was found to go at c for everyone, which fits the new rule.", "Fast particles were found to have more momentum than m v, by just the factor γ. So it was Newton's law that needed the repair."],
        sense: "For cars and planets the repair is far too small to see. That is why nobody had missed it.",
        because: "With the old rule muons would hardly ever reach the ground, and magnets built for m v could not keep fast protons in their ring.",
      };
    },
  ],
});

/** Out and back in a stream, first with boats and planes, then with light. */
const makeRace = (r: Random, level: Level): Made | null => {
  if (level === 1) {
    const [mover, stream, c, v, base, speeds, way, time] = r.pick([
      ...([[5, 3, 8], [6, 2, 8], [8, 4, 12], [10, 2, 24], [10, 5, 15], [12, 4, 16], [9, 3, 12], [15, 5, 20]] as const).map(([a, b, d]) => ["A boat", "through the water. The river flows at", a, b, d, "km/h", "km", "hour"] as const),
      ...([[200, 40, 480], [250, 50, 600], [300, 60, 720], [180, 20, 800]] as const).map(([a, b, d]) => ["A small plane", "through the air. A steady wind blows at", a, b, d, "km/h", "km", "hour"] as const),
      ...([[1.5, 0.5, 100], [1.2, 0.4, 80], [1, 0.6, 40]] as const).map(([a, b, d]) => ["A swimmer", "through the water. The river flows at", a, b, d, "m/s", "m", "second"] as const),
      ...([[15, 5, 400], [12, 4, 320], [20, 5, 600]] as const).map(([a, b, d]) => ["A drone", "through the air. A steady wind blows at", a, b, d, "m/s", "m", "second"] as const),
    ]), L = base * r.pick(c > 100 ? [0.25, 0.5, 1] : [0.25, 0.5, 1, 1.5, 2]), up = L / (c - v), down = L / (c + v), all = up + down, water = stream.includes("water"), against = water ? "upstream" : "against the wind", it = mover === "A swimmer" ? "the swimmer" : "it";
    return {
      question: `${mover} makes ${num(c)} ${speeds} ${stream} ${num(v)} ${speeds}. ${capital(it)} goes ${num(L)} ${way} straight ${against} and then the same way back. How many ${time}s does the whole trip take?`,
      right: { value: all, why: `Out: ${num(L)} / (${num(c)} − ${num(v)}) = ${num(up)}. Back: ${num(L)} / (${num(c)} + ${num(v)}) = ${num(down)}. Together ${some(all, time)}.` },
      wrong: [
        { value: (2 * L) / c, why: `That is the time without any ${water ? "current" : "wind"}. But the slow leg lasts longer than the fast one, so the losses win.`, mistake: "wind-cancels", work: [`${num(2 * L)} / ${num(c)} = ${some((2 * L) / c, time)}`] },
        { value: up, why: "That is only the way out. The way back is missing.", mistake: "left-out", work: [`${num(L)} / ${num(c - v)} = ${num(up)}`] },
        { value: 2 * up, why: `You let the ${water ? "current" : "wind"} hold back on both ways. On the way home it helps.`, mistake: "left-out", work: [`2 × ${num(up)} = ${num(2 * up)}`] },
        { value: down, why: "That is only the way home, the quick one.", mistake: "left-out", work: [`${num(L)} / ${num(c + v)} = ${num(down)}`] },
      ],
      typed: { unit: `${time}s`, hint: `How fast does ${it} go over the ground on the way out, and how fast on the way home? Find the time of each leg, then add the times.` },
      solution: [`${water ? "Upstream" : "Against the wind"} ${it} makes ${num(c)} − ${num(v)} = ${num(c - v)} ${speeds} over the ground. That takes ${num(L)} / ${num(c - v)} = ${some(up, time)}.`, `On the way home ${it} makes ${num(c)} + ${num(v)} = ${num(c + v)} ${speeds}, and that takes ${num(L)} / ${num(c + v)} = ${some(down, time)}.`, `Together: ${num(up)} + ${num(down)} = ${some(all, time)}.`],
      sense: `Without ${water ? "a current" : "wind"} it would take ${some((2 * L) / c, time)}. It must be more than that, and it is.`,
      proof: () => { const dt = all / 40000; let x = 0, t = 0; while (x < L) { x += (c - v) * dt; t += dt; } while (x > 0) { x -= (c + v) * dt; t += dt; } return t; },
    };
  }
  if (level === 2) {
    const [mover, over, stream, c, v, s, speeds, way] = r.pick([
      ...([[5, 3, 4], [5, 4, 3], [10, 6, 8], [10, 8, 6], [13, 5, 12], [15, 9, 12], [17, 8, 15], [25, 7, 24], [25, 15, 20]] as const).map(([a, b, d]) => ["A boat", "a strait", "a current of", a, b, d, "km/h", "km"] as const),
      ...([[250, 70, 240], [260, 100, 240], [150, 42, 144], [200, 56, 192]] as const).map(([a, b, d]) => ["A small plane", "a gulf", "a steady wind of", a, b, d, "km/h", "km"] as const),
    ]), L = s * r.pick(v > 20 ? [0.25, 0.5, 1] : [0.25, 0.5, 1, 1.5, 2]), across = (2 * L) / s, along = (2 * L * c) / (c * c - v * v), late = r.chance(0.4), flow = v > 20 ? "wind" : "stream", go = v > 20 ? "flies" : "goes";
    const facts = `${mover} makes ${c} ${speeds} through the ${v > 20 ? "air" : "water"}. There is ${stream} ${v} ${speeds}.`;
    if (late) return {
      question: `${facts} One crew ${go} ${num(L)} ${way} straight along the ${flow} and back, another ${go} ${num(L)} ${way} straight across it and back, just as fast through the ${v > 20 ? "air" : "water"}. How many minutes later than the second does the first come home?`,
      right: { value: 60 * (along - across), why: `Along takes ${some(60 * along, "minute")}, across ${num(60 * across)}. The difference is ${num(60 * (along - across))}.` },
      wrong: [
        { value: 0, why: "They do not tie. Both are slower than in still conditions, but the trip along loses more.", mistake: "wind-cancels", work: ["with and against cancel, so both take the same"] },
        { value: 60 * (along - (2 * L) / c), why: `You compared with a trip without any ${flow}. The trip across is slowed down as well.`, mistake: "left-out", work: [`${num(60 * along, 5)} − ${num((120 * L) / c, 5)} = ${some(60 * (along - (2 * L) / c), "minute")}`] },
        { value: 60 * along, why: "That is the time for the trip along. Take off the time for the trip across.", mistake: "stopped-early", work: [`${some(60 * along, "minute")} along`] },
        { value: 60 * across, why: "That is the time for the trip across. The question asks for the difference.", mistake: "stopped-early", work: [`${some(60 * across, "minute")} across`] },
      ],
      typed: { unit: "min", hint: "Work out both times. Along: one slow leg and one fast leg. Across: part of the speed must fight the drift." },
      solution: [`Along: ${num(L)} / ${c - v} + ${num(L)} / ${c + v} = ${some(along, "hour")}, or ${some(60 * along, "minute")}.`, `Across: to come out straight, ${v} of the ${c} ${speeds} must point against the ${flow}. √(${c}² − ${v}²) = ${s} ${speeds} are left.`, `That takes ${num(2 * L)} / ${s} = ${some(across, "hour")}, or ${some(60 * across, "minute")}.`, `The first comes ${num(60 * along)} − ${num(60 * across)} = ${some(60 * (along - across), "minute")} later.`],
      sense: `Compared with still conditions the trip across takes ${num(c / s)} times as long, and the trip along ${num((c * c) / (s * s))} times, which is the square of it.`,
      proof: () => { const sail = (heading: number) => [c * Math.cos(heading) - v, c * Math.sin(heading)], straight = solve((a) => c * Math.cos(a) - v, 0, Math.PI); return 60 * (L / -sail(Math.PI)[0] + L / sail(0)[0] - (2 * L) / sail(straight)[1]); },
    };
    return {
      question: `${facts}${v > 20 ? " It blows from the side." : ""} The ${v > 20 ? "plane" : "boat"} wants to go straight across ${over}, ${num(L)} ${way} wide, and straight back. How many minutes does the round trip take?`,
      right: { value: 60 * across, why: `√(${c}² − ${v}²) = ${s} ${speeds} are left for the way across, and ${num(2 * L)} / ${s} = ${some(across, "hour")}, or ${some(60 * across, "minute")}.` },
      wrong: [
        { value: (120 * L) / c, why: `That would be right without any drift. Some of the ${c} ${speeds} are needed to fight it.`, mistake: "left-out", work: [`${num(2 * L)} / ${c} = ${some((2 * L) / c, "hour")}, or ${some((120 * L) / c, "minute")}`] },
        { value: (120 * L) / (c - v), why: `You took the ${v} off plainly, as if the ${flow} came from ahead. It comes from the side, so Pythagoras decides.`, mistake: "no-square", work: [`${c} − ${v} = ${c - v}`, `${num(2 * L)} / ${c - v} = ${some((2 * L) / (c - v), "hour")}, or ${some((120 * L) / (c - v), "minute")}`] },
        { value: (120 * L) / Math.hypot(c, v), why: `The ${c} ${speeds} are the long side of the triangle, not a short one. So the squares have to be taken from each other.`, mistake: "lost-sign", work: [`√(${c}² + ${v}²) = ${num(Math.hypot(c, v), 5)}`, `${num(2 * L)} / ${num(Math.hypot(c, v), 5)} = ${some((2 * L) / Math.hypot(c, v), "hour")}, or ${some((120 * L) / Math.hypot(c, v), "minute")}`] },
        { value: 30 * across, why: "That is one way. The way back takes as long again.", mistake: "left-out", work: [`${num(L)} / ${s} = ${some(across / 2, "hour")}, or ${some(60 * (across / 2), "minute")}`] },
      ],
      typed: { unit: "min", hint: "It has to point partly against the drift to come out straight across. Which part of its speed is left for the crossing?" },
      solution: [`In each hour the ${flow} carries it ${v} ${way} to the side. So it must point partly against it and win back these ${v} ${way}.`, `The ${c} ${way} of its own motion are the long side of a right triangle, the ${v} ${way} one short side.`, `Left for the crossing: √(${c}² − ${v}²) = √${num(c * c - v * v)} = ${s} ${speeds}.`, `Out and back: ${num(2 * L)} / ${s} = ${some(across, "hour")}, or ${some(60 * across, "minute")}.`],
      sense: `More than the ${some((120 * L) / c, "minute")} without a ${flow}, but less than for a trip along the ${flow}, which would take ${num(60 * along)}.`,
      proof: () => { const straight = solve((a) => c * Math.cos(a) - v, 0, Math.PI); return (120 * L) / (c * Math.sin(straight)); },
    };
  }
  if (r.chance(0.55)) {
    const L = r.pick([5, 8, 11, 16, 22, 30]), v = r.pick([20, 30, 40, 60, 230]), nm = r.pick([450, 500, 550, 600, 650]), b = round(v / 300000, 4), sq = round((v / 300000) ** 2, 4), late = L * sq, waves = late / (nm * 1e-9), turn = r.chance(0.5), right = turn ? 2 * waves : waves;
    if (right < 0.03) return null;
    return {
      question: `Two light beams race out and back over arms that are ${L} m long, one along a supposed ether wind of ${v} km/s${v === 230 ? ", the speed of the Sun in the Galaxy" : v === 30 ? ", the speed of the Earth around the Sun" : ""}, the other across it. The light has a wavelength of ${nm} billionths of a meter. ${turn ? "The instrument is then turned by a quarter of a turn. By how many waves should one beam move compared with the other?" : "By how many waves should the beam along the wind come in behind the other?"}`,
      right: { value: right, why: `The loser is behind by ½ v²/c² of the way of ${2 * L} m, which is ${num(late, 4)} m or ${num(waves, 4)} waves.${turn ? ` After the turn it is ahead by as much, so the shift is twice that, ${three(right)}.` : ""}` },
      wrong: [
        { value: turn ? waves : 2 * waves, why: turn ? "That is the delay in one position. After the turn the loser is the winner, so the shift is twice as large." : "The trip along gets longer by v²/c², that is right. But the trip across gets longer too, by half of that. Only the other half is left.", mistake: "left-out", work: [turn ? `${num(late, 4)} / (${num(nm * 1e-9)}) = ${num(waves, 4)} waves` : `${2 * L} × ${num(sq, 4)} / (${num(nm * 1e-9)}) = ${three(2 * waves)} waves`] },
        { value: ((turn ? 2 : 1) * L * b) / (nm * 1e-9), why: "You used v/c without the square. In the real race it is this square that makes the effect so tiny.", mistake: "no-square", work: [`v/c = ${num(b, 4)}`, `${turn ? "twice " : ""}${L} × ${num(b, 4)} / (${num(nm * 1e-9)}) = ${three(((turn ? 2 : 1) * L * b) / (nm * 1e-9))}`] },
        turn ? { value: 2 * right, why: "You took only the trip along as delayed. The trip across gets longer too, by half as much. Only the other half is left.", mistake: "left-out", work: [`twice ${2 * L} × ${num(sq, 4)} / (${num(nm * 1e-9)}) = ${three(2 * right)} waves`] } : { value: right / 2, why: `The light goes out and back, so its way is ${2 * L} m, not ${L} m.`, mistake: "left-out", work: [`½ × ${num(sq, 4)} × ${L} = ${num(late / 2, 5)} m`, `${num(late / 2, 5)} / (${num(nm * 1e-9)}) = ${three(waves / 2)} waves`] },
      ],
      typed: { unit: "waves", hint: "The trip along gets longer by the share v²/c², the trip across by half of that. What share is the difference? Turn it into meters, then into waves." },
      solution: [`v/c = ${v} / 300,000 = ${num(b, 4)}, and its square is ${num(sq, 4)}.`, "Dividing by 1 − v²/c² makes the trip along longer by the share v²/c². Dividing by the root makes the trip across longer by only half of that. So the loser is behind by ½ v²/c² of the whole way.", `The way out and back is ${2 * L} m: ½ × ${num(sq, 4)} × ${2 * L} = ${num(late, 4)} m.`, `One wave is ${num(nm * 1e-9)} m long, so that is ${num(waves, 4)} waves.`, ...(turn ? [`After a quarter of a turn the arms have changed places. What was ${num(waves, 4)} behind is now ${num(waves, 4)} ahead, a shift of ${three(right)} waves.`] : [])],
      sense: "The real instrument could show a shift of about a hundredth of a wave. Nothing like the expected shift ever came, not in 1887 and not in any later search.",
      proof: () => (((turn ? 2 : 1) * 2 * L * ((b * b) / (1 + Math.sqrt(1 - b * b)))) / (1 - b * b)) / (nm * 1e-9),
    };
  }
  const [c, v, s] = r.pick([[5, 3, 4], [5, 4, 3], [10, 6, 8], [10, 8, 6], [13, 5, 12], [15, 9, 12], [17, 8, 15], [25, 7, 24]] as const), L = c * r.pick([0.4, 0.5, 1, 2, 3, 4]), k = round(s / c, 4), k2 = round((v / c) ** 2, 4), short = round(1 - k2, 4), each = 1 / (c - v) + 1 / (c + v), l = L * k;
  return {
    question: `Two boats make ${c} km/h through the water of a river that flows at ${v} km/h. One goes ${num(L)} km straight across and back. The other goes along the river and back. How far may its turning point be, so that both come home at the same time?`,
    right: { value: l, why: `The way along must be shorter by the factor √(1 − v²/c²) = ${num(k, 4)}: ${num(L)} × ${num(k, 4)} = ${num(l)} km.` },
    wrong: [
      { value: L, why: "With equal ways the boat along the river always loses. With and against do not cancel.", mistake: "wind-cancels", work: [`the same ${num(L)} km`] },
      { value: L * short, why: "You shortened by 1 − v²/c². That would make up for the whole loss along the river. But the boat across loses time as well, so the root is enough.", mistake: "no-square", work: [`1 − ${num(k2, 4)} = ${num(short, 4)}`, `${num(L)} × ${num(short, 4)} = ${num(L * short)} km`] },
      { value: L / k, why: "You made the way longer. The boat along the river is the slower one, so its way has to be shorter.", mistake: "turned-around", work: [`${num(L)} / ${num(k, 4)} = ${num(L / k)} km`] },
      { value: L * (1 - v / c), why: "You took off the share v/c itself. It has to go through the square and the root.", mistake: "no-square", work: [`1 − ${num(v / c, 4)} = ${num(1 - v / c, 4)}`, `${num(L)} × ${num(1 - v / c, 4)} = ${num(L * (1 - v / c))} km`] },
    ],
    typed: { unit: "km", hint: "First the time of the boat across. Then: how far can the other one go upstream and back in the same time?" },
    solution: [`Across, √(${c}² − ${v}²) = ${s} km/h are left. Out and back takes ${num(2 * L)} / ${s} = ${(2 * L) / s === 1 ? "1 hour" : `${num((2 * L) / s, 5)} hours`}.`, `Along, each kilometer out and back takes 1/${c - v} + 1/${c + v} = ${num(each, 5)} hours.`, `So the turning point may be ${num((2 * L) / s, 5)} / ${num(each, 5)} = ${num(l)} km away.`, `That is ${num(L)} × √(1 − v²/c²) = ${num(L)} × ${num(k, 4)}, the shrinking that Lorentz proposed for the race of light.`],
    sense: "Moving light clocks need just this shortening too, or an upright one and a lying one would not tick together.",
    proof: () => solve((q) => q / (c - v) + q / (c + v) - (2 * L) / (c * Math.sin(solve((a) => c * Math.cos(a) - v, 0, Math.PI))), 0, 5 * L),
  };
};

/** Moving clocks run slow: by how much, and what follows. */
const makeClocks = (r: Random, level: Level): Made | null => {
  if (level === 1) {
    const [share, f] = r.pick([["60%", 1.25], ["70%", 1.4], ["80%", 1.67], ["86.6%", 2], ["94.3%", 3], ["96.8%", 4], ["98%", 5]] as const), v = parseFloat(share) / 100;
    const [what, times, unit] = r.pick([["watches a film", [1.5, 2, 2.5], "hours"], ["cooks and eats a meal", [40, 50, 60, 90], "minutes"], ["sleeps", [6, 7, 8, 9], "hours"], ["listens to a song", [3, 4, 5], "minutes"], ["plays a game of chess", [2, 3, 4], "hours"], ["repairs an antenna", [20, 30, 45], "minutes"], ["reads a book", [5, 6, 10], "hours"]] as const), board = r.pick(times), home = board * f, back = r.chance(0.4), who = r.pick(PEOPLE);
    return {
      question: `At ${share} of light speed clocks run slow by a factor of about ${f}. ${who} flies past you at this speed and ${what}. ${back ? `By your clocks it takes ${some(round(home, 4), unit.slice(0, -1))}. How many ${unit} does ${who}'s watch count?` : `By ${who}'s watch it takes ${some(board, unit.slice(0, -1))}. How many ${unit} pass for you?`}`,
      right: back ? { value: board, why: `The moving watch is slow, so it counts less: ${num(home, 4)} / ${f} = ${some(board, unit.slice(0, -1))}.` } : { value: home, why: `More time passes for you: ${num(board)} × ${f} = ${some(round(home, 4), unit.slice(0, -1))}.` },
      wrong: [
        { value: back ? home * f : board / f, why: back ? "You multiplied. But the watch that flies past is the slow one, so it must count less than yours." : "You divided. But the watch that flies past is the slow one, so yours must be further on.", mistake: "turned-around", work: [back ? `${num(home, 4)} × ${f} = ${num(home * f)}` : `${num(board)} / ${f} = ${num(board / f)}`] },
        { value: back ? home : board, why: `That would mean that ${who}'s watch keeps your time. Every clock on board is slow for you, not only a light clock.`, mistake: "only-light-clocks", work: [`the same ${some(round(back ? home : board, 4), unit.slice(0, -1))}`] },
        { value: back ? home * (1 - v) : board * (1 + v), why: "You used the speed itself as the share. The effect comes through the square and the root.", mistake: "no-square", work: [back ? `${num(home, 4)} × (1 − ${num(v)}) = ${num(home * (1 - v))}` : `${num(board)} × (1 + ${num(v)}) = ${num(board * (1 + v))}`] },
      ],
      typed: { unit, hint: "Say it first: whose clock is the slow one? Then you know which of the two numbers is the larger one." },
      solution: [`For you ${who} is moving, so ${who}'s watch runs slow. It shows less than your clocks.`, back ? `Yours count ${f} times as much as the watch. So the watch counts ${num(home, 4)} / ${f} = ${some(board, unit.slice(0, -1))}.` : `For every ${unit.slice(0, -1)} on the watch, ${f} pass for you: ${num(board)} × ${f} = ${some(round(home, 4), unit.slice(0, -1))}.`],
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
          { value: t * root(v), why: "You multiplied by the root. That makes your time the shorter one. But the clock on board is the slow one.", mistake: "turned-around", work: [`${num(t)} × ${num(root(v), 4)} = ${num(t * root(v))}`] },
          { value: t / left(v), why: `You divided by 1 − v²/c² = ${num(left(v), 4)}. The root is still missing.`, mistake: "stopped-early", work: [`${num(t)} / ${num(left(v), 4)} = ${num(t / left(v))}`] },
          { value: t / (1 - v), why: "You used v/c without the square and the root.", mistake: "no-square", work: [`${num(t)} / (1 − ${v}) = ${num(t / (1 - v))}`] },
          { value: t, why: "That is the time on board. For you more has passed, because every clock on board runs slow.", mistake: "only-light-clocks", work: [`${some(t, unit.slice(0, -1))}, as on board`] },
        ],
        typed: { unit, hint: "Square the share of light speed, take it from 1, take the root. That root is how fast the clock on board runs for you." },
        solution: [`v²/c² = ${v}² = ${num(v * v, 4)}, and 1 − ${num(v * v, 4)} = ${num(left(v), 4)}.`, `The root is ${num(root(v), 4)}. So in one of your ${unit} the clock on board counts only ${num(root(v), 4)}.`, `To let it count ${num(t)}, you need ${num(t)} / ${num(root(v), 4)} = ${some(t * g, unit.slice(0, -1))}.`],
        sense: v < 0.4 ? "At 28% of light speed the effect is still small, only 4%." : v > 0.94 ? "So close to light speed the factor grows quickly." : "The factor lies between 1, for slow things, and very large numbers close to c.",
        // The number c² t² − x² is the same for both sides. For them x is 0.
        proof: () => solve((q) => q * q - (v * q) ** 2 - t * t, t, 1000 * t),
      };
    }
    const [name, life, digits] = r.pick([["muon", 2.2, "2.2 millionths of a second"], ["charged pion", 0.026, "0.026 millionths of a second"], ["charged kaon", 0.0124, "0.0124 millionths of a second"]] as const), v = r.pick([0.8, 0.9, 0.95, 0.98, 0.99, 0.995, 0.998]), g = gamma(v), plain = v * 300 * life, d = plain * g;
    return {
      question: `At rest a ${name} lives ${digits} on average. A beam of them flies at ${num(v)} c. How many meters does such a ${name} get on average, before it breaks up? Light goes 300 m in a millionth of a second.`,
      right: { value: d, why: `By our clocks it lives γ = ${num(g, 5)} times as long, and it goes ${num(v * 300)} m in each millionth of a second: ${num(d)} m.` },
      wrong: [
        { value: plain, why: `You used its life at rest. By our clocks everything in a fast ${name} takes longer, also its breaking up.`, mistake: "only-light-clocks", work: [`${num(v * 300)} × ${num(life)} = ${num(plain, 5)} m`] },
        { value: plain / g, why: "You divided by γ. For us its inner clock is slow, so it lives longer and gets farther, not less far.", mistake: "turned-around", work: [`${num(plain, 5)} / ${num(g, 5)} = ${num(plain / g)} m`] },
        { value: plain / left(v), why: `You divided by 1 − v²/c² = ${num(left(v), 4)}. The root is still missing.`, mistake: "stopped-early", work: [`${num(plain, 5)} / ${num(left(v), 4)} = ${num(plain / left(v))} m`] },
      ],
      typed: { unit: "m", hint: "How long does it live by our clocks? Only then multiply by its speed." },
      solution: [`v²/c² = ${num(v * v, 4)}, so 1 − v²/c² = ${num(left(v), 4)}, and the root is ${num(root(v), 4)}.`, `γ = 1 / ${num(root(v), 4)} = ${num(g, 5)}. By our clocks it lives ${num(life)} × ${num(g, 5)} = ${num(life * g, 4)} millionths of a second.`, `In each of them it goes ${num(v)} × 300 = ${num(v * 300)} m, so ${num(v * 300)} × ${num(life * g, 4)} = ${num(d)} m.`],
      sense: `Without the slow clock it would be only ${num(plain, 5)} m. ${name === "muon" ? "That is why so many muons from high up in the air get down to the ground." : "In the laboratory one counts them along the beam and finds the longer way."}`,
      proof: () => { const t = solve((q) => q * q - (v * q) ** 2 - life * life, life, 1000 * life); return 300 * v * t; },
    };
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const [star, D] = r.pick([["the nearest star beyond the Sun, 4.2", 4.2], ["Sirius, 8.6", 8.6], ["a star 6", 6], ["a star 12", 12], ["Vega, 25", 25], ["a star 40", 40], ["a star 100", 100]] as const), v = r.pick([0.6, 0.8, 0.9, 0.96, 0.99, 0.995]), home = round(D / v, 4), board = home * root(v);
    return {
      question: `A ship flies to ${star} light-years away by our measure, at a steady ${num(v)} c. How many years pass for the crew on the way?`,
      right: { value: board, why: `By our clocks it takes ${num(D)} / ${num(v)} = ${some(home, "year")}. The clocks on board are slow and count only the share ${num(root(v), 4)} of that: ${some(board, "year")}.` },
      wrong: [
        { value: home, why: "That is the time by our clocks. On board less time passes.", mistake: "stopped-early", work: [`${num(D)} / ${num(v)} = ${some(home, "year")}`] },
        { value: home / root(v), why: "You made the crew's time longer. For us their clocks run slow, so they count less.", mistake: "turned-around", work: [`${num(home, 4)} / ${num(root(v), 4)} = ${some(home / root(v), "year")}`] },
        { value: home * left(v), why: `You multiplied by 1 − v²/c² = ${num(left(v), 4)}. The root is still missing.`, mistake: "no-square", work: [`${num(home, 4)} × ${num(left(v), 4)} = ${some(home * left(v), "year")}`] },
      ],
      typed: { unit: "years", hint: "First the time by our clocks, with our distance. Then ask what a moving clock counts of it." },
      solution: [`For us the way is ${num(D)} light-years, and at ${num(v)} c that takes ${num(D)} / ${num(v)} = ${some(home, "year")}.`, `√(1 − ${num(v)}²) = ${num(root(v), 4)}. The clocks on board run at this share of ours.`, `So the crew counts ${num(home, 4)} × ${num(root(v), 4)} = ${some(board, "year")}.`],
      sense: `The crew agrees, for another reason: for them the way is only ${num(D)} × ${num(root(v), 4)} = ${num(D * root(v))} light-years long. Nobody has been faster than light.`,
      proof: () => seenBy(v, D, D / v).T,
    };
  }
  if (kind === 1) {
    const [T, t] = r.pick([[3, 5], [4, 5], [5, 13], [12, 13], [8, 17], [15, 17], [7, 25], [24, 25], [6, 10], [9, 15], [12, 20], [20, 29], [1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5]] as const), v = Math.sqrt(1 - (T / t) ** 2), unit = r.pick(["hour", "minute", "year", "second"]);
    return {
      question: `A probe flies past at a steady speed. While our clocks count ${t} ${unit}s, its clock counts only ${T === 1 ? `1 ${unit}` : `${T} ${unit}s`}. How fast is it, as a share of light speed?`,
      right: { value: v, why: `The root √(1 − v²/c²) is ${T}/${t}. So v²/c² = 1 − (${T}/${t})² = ${num(v * v, 4)}, and v = ${num(v)} c.` },
      wrong: [
        { value: 1 - T / t, why: `Its clock is slow by the share ${num(1 - T / t)}, but that is not its speed. Between the two lie a square and a root.`, mistake: "no-square", work: [`1 − ${T}/${t} = ${num(1 - T / t)}`] },
        { value: v * v, why: `${num(v * v, 4)} is v²/c². The root is still missing.`, mistake: "stopped-early", work: [`1 − (${T}/${t})² = ${num(v * v, 4)}`] },
        { value: T / t, why: "That is how fast its clock runs. The faster the probe, the smaller this number gets.", mistake: "stopped-early", work: [`${T} / ${t} = ${num(T / t)}`] },
      ],
      typed: { unit: "c", hint: "Which root says how slowly a moving clock runs? Set it equal to the ratio of the two times, then undo it step by step." },
      solution: [`A moving clock counts the share √(1 − v²/c²) of our time. Here that is ${T}/${t} = ${num(T / t)}.`, `Square both sides: 1 − v²/c² = ${num((T / t) ** 2, 4)}.`, `So v²/c² = 1 − ${num((T / t) ** 2, 4)} = ${num(v * v, 4)}.`, `The root is ${num(v)}. The probe flies at ${num(v)} c.`],
      sense: `Even to lose a tenth of the time, a clock must fly at 0.44 c. So ${num(v)} c is plausible for ${T} out of ${t}.`,
      proof: () => solve((q) => tick(q) - t / T, 0.01, 0.9999),
    };
  }
  const [who, v, spans] = r.pick([["An airliner", 250, [[8, "hours", 3600], [10, "hours", 3600], [12, "hours", 3600]]], ["The space station", 7660, [[1, "day", 86400], [7, "days", 86400], [180, "days", 86400]]], ["A navigation satellite", 3870, [[1, "day", 86400], [10, "days", 86400], [30, "days", 86400]]], ["A high-speed train", 80, [[3, "hours", 3600], [5, "hours", 3600]]], ["A probe on its way out of the solar system", 17000, [[1, "day", 86400], [10, "days", 86400], [365, "days", 86400]]], ["A racing car", 90, [[2, "hours", 3600], [3, "hours", 3600]]], ["The Moon on its way around us", 1022, [[1, "day", 86400], [27, "days", 86400]]]] as const), [n, unit, sec] = r.pick<readonly [number, string, number]>(spans), b = round(v / 3e8, 4), sq = round((v / 3e8) ** 2, 4), t = n * sec, lag = round((sq / 2) * t, 5);
  const [scale, small] = lag > 1e-4 ? [1e3, "thousandths of a second"] : lag > 1e-7 ? [1e6, "millionths of a second"] : [1e9, "billionths of a second"];
  return {
    question: `${who} moves at ${num(v)} m/s. By how many ${small} does a clock on it fall behind ours in ${num(n)} ${unit}, only because of its speed? Take c = 3 × 10⁸ m/s.`,
    right: { value: lag * scale, why: `For slow things the share is ½ v²/c² = ${num(sq / 2, 5)}. Times ${num(t)} seconds that is ${num(lag, 4)} s.` },
    wrong: [
      { value: 2 * lag * scale, why: "The ½ is missing. The root lies only half as far from 1 as the number under it.", mistake: "no-square", work: [`v²/c² × t = ${num(sq, 4)} × ${num(t)} = ${num(2 * lag)} s`] },
      { value: b * t * scale, why: "You used v/c without the square. The effect of everyday speeds is far smaller than that.", mistake: "no-square", work: [`v/c × t = ${num(b, 4)} × ${num(t)} = ${num(b * t)} s`] },
      { value: lag * scale * 1000, why: "The digits are right, but three zeros got lost between the units.", mistake: "lost-unit", work: [`${num(lag, 4)} s turned into the wrong small unit`] },
      { value: lag * scale * 1e-3, why: "The digits are right, but there are three zeros too many between the units.", mistake: "lost-unit", work: [`${num(lag, 4)} s turned into the wrong small unit`] },
    ],
    typed: { unit: small, hint: "At low speed 1/√(1 − v²/c²) is nearly 1 + ½ v²/c². So which share of the time is lost?" },
    solution: [`v/c = ${num(v)} / (3 × 10⁸) = ${num(b, 4)}, and the square is ${num(sq, 4)}.`, `The root √(1 − v²/c²) is nearly 1 − ½ v²/c². So the clock loses the share ${num(sq / 2, 5)} of the time.`, `${num(n)} ${unit} ${n === 1 ? "has" : "have"} ${num(t)} seconds: ${num(sq / 2, 5)} × ${num(t)} = ${num(lag, 4)} s.`, `That is ${num(lag * scale)} ${small}.`],
    sense: "No watch shows that, but atomic clocks do. (High above the ground gravity changes clocks as well. That is another effect, and it comes in a later lesson.)",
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
      question: `For its crew a ${thing} is ${L} m long and ${wide} m wide. It flies past you lengthwise at ${share} of light speed, where √(1 − v²/c²) = ${f}. How wide do you find it?`,
      right: { value: wide, why: `Across the motion nothing changes, so it is ${wide} m wide for you too. Only its length is another one.` },
      wrong: [
        { value: wide * f, why: "Only lengths along the motion get shorter. The width lies across it.", mistake: "squeezed", work: [`${wide} × ${f} = ${num(wide * f)} m`] },
        { value: L * f, why: "That is its length for you. The question asks for the width.", mistake: "stopped-early", work: [`${L} × ${f} = ${num(L * f, 4)} m`] },
        { value: wide / f, why: "It does not swell to the sides either. Nothing is pressed out of it.", mistake: "squeezed", work: [`${wide} / ${f} = ${num(wide / f)} m`] },
      ],
      typed: { unit: "m", hint: "Which way does it fly, and which way does the width lie?" },
      solution: [`The motion is along the length. So the length is shorter for you: ${L} × ${f} = ${num(L * f, 4)} m.`, `The width lies across the motion, and there both sides must agree. It stays ${wide} m.`],
      sense: "Two equal hoops that fly through each other show it: neither can be the narrower one for both sides.",
      proof: () => { const gap = 1, t = tick(v) * gap; return wide * Math.sqrt(t * t - (v * t) ** 2); },
    };
    const own = kind === 1, l = L * f;
    return {
      question: own ? `A ${thing} flies past you at ${share} of light speed, where √(1 − v²/c²) = ${f}. You measure a length of ${num(l)} m. How long is it for its crew?` : `A ${thing} is ${L} m long for its crew. It flies past you at ${share} of light speed, where √(1 − v²/c²) = ${f}. How long do you measure it to be?`,
      right: own ? { value: L, why: `For the crew it is longer than for you: ${num(l)} / ${f} = ${L} m.` } : { value: l, why: `Moving things are shorter along their motion: ${L} × ${f} = ${num(l)} m.` },
      wrong: [
        { value: own ? l * f : L / f, why: own ? "You shortened it once more. The crew, who ride with it, find the largest length of all." : "You made it longer. Only the crew, who ride with it, find its full length.", mistake: "turned-around", work: [own ? `${num(l)} × ${f} = ${num(l * f)} m` : `${L} / ${f} = ${num(L / f, 4)} m`] },
        { value: own ? l : L, why: "That would mean that both sides find the same length. They do so only when they are at rest compared with each other.", mistake: "newton-forever", work: [`the same ${num(own ? l : L)} m`] },
        { value: own ? l / f / f : L * f * f, why: "You used the root twice. A length changes by the root once.", mistake: "no-square", work: [own ? `${num(l)} / ${f}² = ${num(l / f / f)} m` : `${L} × ${f}² = ${num(L * f * f)} m`] },
      ],
      typed: { unit: "m", hint: "Who finds the larger length: the one who rides with it, or the one it flies past?" },
      solution: [`The crew are at rest compared with the ${thing}, so they find its full length.`, own ? `You find only the share ${f} of it. So the full length is ${num(l)} / ${f} = ${L} m.` : `You find only the share ${f} of it: ${L} × ${f} = ${num(l)} m.`],
      sense: "The crew notice nothing. By their rulers it is you who are short.",
      proof: () => (own ? solve((q) => marked(q, v) - l, l, 100 * l) : marked(L, v)),
    };
  }
  if (level === 2) {
    const v = r.pick([0.28, 0.5, 0.6, 0.7, 0.8, 0.9, 0.95, 0.96, 0.98, 0.99]), f = root(v), L = r.pick([30, 45, 60, 75, 90, 120, 150, 180, 240, 300, 600]), thing = r.pick(["spaceship", "space train", "rocket"]);
    if (r.chance(0.45)) return {
      question: `A ${thing} that is ${L} m long for its crew flies past you at a steady ${v} c. How long do you measure it to be?`,
      right: { value: L * f, why: `√(1 − ${v}²) = ${num(f, 4)}, and ${L} × ${num(f, 4)} = ${num(L * f, 4)} m.` },
      wrong: [
        { value: L * (1 - v), why: "You took off the share v/c itself. It has to be squared, taken from 1, and then comes the root.", mistake: "no-square", work: [`${L} × (1 − ${v}) = ${num(L * (1 - v))} m`] },
        { value: L * left(v), why: `You multiplied by 1 − v²/c² = ${num(left(v), 4)}. The root is still missing.`, mistake: "stopped-early", work: [`${L} × ${num(left(v), 4)} = ${num(L * left(v))} m`] },
        { value: L / f, why: "You made it longer. The full length belongs to the crew, everybody else finds less.", mistake: "turned-around", work: [`${L} / ${num(f, 4)} = ${num(L / f, 4)} m`] },
      ],
      typed: { unit: "m", hint: "Square the share of light speed, take it from 1, take the root. Then: longer or shorter?" },
      solution: [`${v}² = ${num(v * v, 4)}, and 1 − ${num(v * v, 4)} = ${num(left(v), 4)}.`, `The root is ${num(f, 4)}. That is the share of the length that is left for you.`, `${L} × ${num(f, 4)} = ${num(L * f, 4)} m.`],
      sense: v < 0.4 ? "At 28% of light speed only 4% are missing. That is why nobody noticed it with trains." : `Less than the ${L} m of the crew, as it must be.`,
      proof: () => marked(L, v),
    };
    const t = (L * f) / (300 * v);
    return {
      question: `A ${thing} is ${L} m long for its crew and flies past you at ${v} c. How long does it take, by your clock, from the moment when its tip passes you until its tail does? Light goes 300 m in a millionth of a second.`,
      right: { value: t, why: `For you it is ${L} × ${num(f, 4)} = ${num(L * f, 4)} m long, and it goes ${num(300 * v)} m in each millionth of a second: ${num(t)}.` },
      wrong: [
        { value: L / (300 * v), why: `You used the crew's length of ${L} m together with your clock. By your rulers the ship is shorter.`, mistake: "mixed-sides", work: [`${L} / ${num(300 * v)} = ${num(L / (300 * v))}`] },
        { value: L / (300 * v * f), why: "You made the ship longer for you. The full length belongs to the crew.", mistake: "turned-around", work: [`${L} / ${num(f, 4)} = ${num(L / f, 4)} m`, `${num(L / f, 4)} / ${num(300 * v)} = ${num(L / (300 * v * f))}`] },
        { value: (L * f) / 300, why: `You let it pass at the speed of light. It makes ${num(300 * v)} m in each millionth of a second.`, mistake: "left-out", work: [`${num(L * f, 4)} / 300 = ${three((L * f) / 300)}`] },
      ],
      typed: { unit: "millionths of a second", hint: "Stay on your side: your length for the ship, divided by its speed." },
      solution: [`√(1 − ${v}²) = ${num(f, 4)}, so for you the ship is ${L} × ${num(f, 4)} = ${num(L * f, 4)} m long.`, `It goes ${v} × 300 = ${num(300 * v)} m in each millionth of a second.`, `Your time is ${num(L * f, 4)} / ${num(300 * v)} = ${num(t)} millionths of a second.`],
      sense: `The crew see you go by along all ${L} m, which takes ${num(L / (300 * v))} by their clocks. They say your clock is slow, and that explains the difference.`,
      proof: () => L / (300 * v) / tick(v),
    };
  }
  if (r.chance(0.5)) {
    const [own, seen, hall, thing] = r.pick([[500, 300, "a tunnel", "train"], [500, 400, "a tunnel", "train"], [400, 320, "a tunnel", "train"], [250, 200, "a hangar", "ship"], [100, 60, "a hangar", "ship"], [130, 50, "a hangar", "ship"], [600, 450, "a tunnel", "train"], [80, 40, "a hangar", "ship"], [340, 160, "a tunnel", "train"], [200, 190, "a hangar", "ship"], [100, 90, "a hangar", "ship"], [1000, 700, "a tunnel", "train"]] as const), f = seen / own, v = root(f);
    return {
      question: `${capital(an(own))} m long ${thing}, measured on board, flies through ${hall} that is ${seen} m long for the people who stand in it. How fast must it fly, as a share of light speed, so that for these people it just fits inside for a moment?`,
      right: { value: v, why: `For them it must be ${seen} / ${own} = ${num(f, 4)} as long. So 1 − v²/c² = ${num(f * f, 4)}, and v = ${num(v)} c.` },
      wrong: [
        { value: 1 - f, why: `The missing share of the length is ${num(1 - f)}, but the speed is not. Between the two lie a square and a root.`, mistake: "no-square", work: [`1 − ${num(f, 4)} = ${num(1 - f)}`] },
        { value: left(f), why: `${num(left(f), 4)} is v²/c². The root is still missing.`, mistake: "stopped-early", work: [`1 − ${num(f * f, 4)} = ${num(left(f), 4)}`] },
        { value: f, why: "That is how short it must get, not how fast it must be. The faster, the smaller this number.", mistake: "stopped-early", work: [`${seen} / ${own} = ${num(f, 4)}`] },
      ],
      typed: { unit: "c", hint: "By what factor must it be shorter for the people in there? Set the root equal to it and undo it step by step." },
      solution: [`It must shrink to the share ${seen} / ${own} = ${num(f, 4)}, so √(1 − v²/c²) = ${num(f, 4)}.`, `Square: 1 − v²/c² = ${num(f * f, 4)}, and v²/c² = ${num(left(f), 4)}.`, `The root is ${num(v)}, so it must fly at ${num(v)} c.`],
      sense: `For the crew it is the ${hall.slice(2)} that is short, only ${num(seen * f)} m. They never fit inside. For them the rear end enters after the front end has left again. The two sides disagree about what happens at the same moment.`,
      proof: () => solve((q) => marked(own, q) - seen, 0.001, 0.9999),
    };
  }
  const v = r.pick([0.6, 0.8, 0.28, 0.96]), f = root(v), hall = r.pick([100, 150, 200, 250, 300, 500]), own = round(hall * r.pick([1.1, 1.2, 1.4, 1.5]), 4), inside = hall * f, out = own - inside;
  return {
    question: `A train is ${num(own)} m long for its driver, and a tunnel is ${hall} m long on the map. The train rushes through at ${v} c. For the driver, how many meters of the train are outside the tunnel at the moment when the middle of the train is in the middle of the tunnel?`,
    right: { value: out, why: `For the driver the tunnel is moving, so it is only ${hall} × ${num(f, 4)} = ${num(inside, 4)} m long. ${num(own)} − ${num(inside, 4)} = ${num(out)} m stick out.` },
    wrong: [
      { value: own - hall, why: "You took the length of the tunnel from the map. For the driver the tunnel rushes past, and so it is shorter.", mistake: "mixed-sides", work: [`${num(own)} − ${hall} = ${num(own - hall)} m`] },
      { value: Math.max(0, own * f - hall), why: "You shortened the train. That is the view of someone who stands at the tunnel. For the driver the train is at rest.", mistake: "truly-at-rest", work: [`${num(own)} × ${num(f, 4)} = ${num(own * f)} m`, own * f > hall ? `${num(own * f)} − ${hall} = ${num(own * f - hall)} m` : "shorter than the tunnel, so nothing is outside"] },
      { value: (own - hall) * f, why: "You shortened both. For the driver only the tunnel moves, so only the tunnel is shorter.", mistake: "mixed-sides", work: [`(${num(own)} − ${hall}) × ${num(f, 4)} = ${num((own - hall) * f)} m`] },
    ],
    typed: { unit: "m", hint: "Sit beside the driver. What moves for you, and what stands still?" },
    solution: [`For the driver the train stands still and has its full ${num(own)} m.`, `The tunnel comes flying at ${v} c. √(1 − ${v}²) = ${num(f, 4)}, so it is ${hall} × ${num(f, 4)} = ${num(inside, 4)} m long.`, `So much of the train is inside. Outside are ${num(own)} − ${num(inside, 4)} = ${num(out)} m.`],
    sense: own * f < hall ? `For people at the tunnel the train is only ${num(own * f)} m long and fits in completely. Both are right, because they mean different moments.` : `For people at the tunnel the train is ${num(own * f)} m long. They too see it stick out, but by less.`,
    proof: () => own - marked(hall, v),
  };
};

/** At the same time: for whom? */
const makeNow = fromCases({
  1: [
    (r) => {
      const [box, a, b, watch] = r.pick([["a railway carriage", "rear door", "front door", "on the platform"], ["a long bus", "rear window", "front window", "at the roadside"], ["a spaceship", "clock at the tail", "clock at the nose", "on a small moon"], ["a long ferry", "cabin wall at the rear", "cabin wall at the front", "on the shore"]] as const);
      return {
        question: `A lamp flashes exactly in the middle of ${box} that moves past you. You stand ${watch}. For you, where does the light arrive first?`,
        right: [`At the ${a}`, "It comes to meet the light, while the other end runs away. The light has the same speed both ways."],
        wrong: [["At both at the same time", "That is so for the people inside. For you the two ends move while the light is on its way.", "one-true-now"], [`At the ${b}, because the motion carries the light forward`, "The lamp gives its light no push. It goes at c both ways, for you too.", "light-gets-push"]],
        solution: ["For you the light goes at c in both directions, whatever the lamp does.", `While it is on its way, the ${a} moves toward the place of the flash and the ${b} away from it.`, `So the light has a shorter way to the ${a} and gets there first.`],
        sense: "For the people inside both ends stand still at equal distances, so for them it arrives at the same time. Both are right.",
        because: `Draw it at the moment when the light reaches the ${a}: the part that goes forward has gone just as far, but the ${b} has moved on and is still ahead of it.`,
      };
    },
    (r) => {
      const what = r.pick(["Two lamps, one above the other,", "Two fireworks at the same spot", "Two bells in one tower", "A flash and a click in the same box"]), v = r.pick(["half of light speed", "80% of light speed", "90% of light speed"]), up = what.includes("above") || what.includes("bells");
      return {
        question: `${what} go off at the same moment for you. A ship flies past horizontally at ${v}. Was it the same moment for its crew?`,
        right: ["Yes, for the crew too", up ? "The two are not apart along the direction of flight, only up and down. Then both sides agree." : "At one and the same place everybody agrees on what happened together."],
        wrong: [["No, moving observers never agree on that", "They disagree only if one event is farther along the direction of flight than the other.", "left-out"], ["Yes, because the same moment is the same for everyone", "Yes is right here, but not for this reason. Put one of them far ahead along the flight, and the crew would disagree.", "one-true-now"]],
        solution: ["Their time is T = γ (t − v x/c²). The two events have the same t for you.", "What could make a difference is x, the place along the flight. Here it is the same for both.", "So T is the same for both as well."],
        sense: "If two things meet at one place, they meet for everyone.",
        because: "Put someone exactly between the two. Both signals reach this person at once, and that is a fact for everybody. For the crew too the two ways to this person are equally long.",
      };
    },
    (r) => {
      const v = r.pick([60, 80, 90]), a = r.pick(PEOPLE);
      return {
        question: `${a} flies past the Earth at a steady ${v}% of light speed. We find that ${a}'s clocks run slow. What does ${a} find out about ours?`,
        right: ["They run slow, by the same factor", `For ${a} we are the ones who move, and the rule is the same for both.`],
        wrong: [["They run fast, so that it all fits", "Then one could tell who truly moves. Steady motion must look the same from both sides.", "truly-at-rest"], ["They run normally, because the Earth does not move", "Compared with what? The Earth has no special place in the rule.", "truly-at-rest"]],
        solution: [`${a} may say: I stand still, and the Earth flies past.`, "All laws hold for both sides, so moving clocks run slow for both.", "The speed is the same, so the factor is the same too."],
        sense: "Two people who walk apart each see the other one get smaller. Nobody finds that contradictory.",
        because: "If only one of the two clocks were slow for both sides, this one would be marked as the moving one, and there would be true rest.",
      };
    },
    (r) => {
      const [first, second] = r.pick([["the tail", "the nose"], ["the rearmost cabin", "the foremost cabin"], ["the stern", "the bow"]] as const), v = r.pick([0.5, 0.6, 0.8]);
      return {
        question: `On a very long spaceship that flies past you at ${v} c the crew has set two clocks to the same time, one in ${first} and one in ${second}. You read both at one moment of yours. What do you find?`,
        right: [`The one in ${second} is behind`, "The front clock lags by v L/c². The farther forward, the more."],
        wrong: [["They show the same, because the crew set them carefully", "They did, by their now. Yours is another one, so for you the clocks were not started together.", "one-true-now"], [`The one in ${second} is ahead`, "It is the other way around. For you the starting signal had to run after the front end and came there late.", "lost-sign"]],
        solution: ["Say the crew starts both clocks with a flash from the middle. For them the light arrives at both at once.", "For you the rear end comes to meet the light, and the front end runs away from it.", `So the clock in ${second} was started later. It is behind, and it stays behind.`],
        sense: "For a real train of 400 m the difference is less than a millionth of a millionth of a second.",
        because: "The rule says T = γ (t − v x/c²). At one t of yours, a larger x gives a smaller T.",
      };
    },
  ],
  2: [
    (r) => {
      const [event, place] = r.pick([["Lightning strikes", "the track"], ["Signal lights flash", "the track"], ["Two sparks jump", "the rail"]] as const), who = r.pick(PEOPLE);
      return {
        question: `${event} at two places along ${place}, at the same moment for people who stand beside it. ${who} rides past in a very fast train and is just halfway between the two places at that moment. Which one came first for ${who}?`,
        right: ["The one ahead of the train", "For someone who moves toward one of the two events, that one happened earlier."],
        wrong: [["Neither, they came at the same moment", "That is the now of the people beside the track. For a rider the now is tilted.", "one-true-now"], ["The one behind, because the train has already passed it", "Which one was passed first does not matter. What counts is T = γ (t − v x/c²), and there a larger x gives an earlier T.", "lost-sign"]],
        solution: [`Seen from the track, ${who} moves toward the light from the front and away from the light from the rear. So the light from the front meets ${who} first.`, `For ${who} both places were equally far away, and light always goes at c.`, "Equal ways at equal speed take equal times. So the light that came in first also set out first.", `For ${who} the event ahead was the earlier one.`],
        sense: `The rule says the same: with t = 0 for both, T is −γ v x/c², and that is below zero for the one ahead.`,
        because: `If ${who} found both at the same moment too, both lights would have to meet the rider together, and people at the track can see that they do not.`,
      };
    },
    (r) => {
      const a = r.pick([4, 8, 12]), b = a * 1.25;
      return {
        question: `A ship passes at 0.6 c. As it flies by a clock of ours far down the line, its own clock shows ${a} seconds and ours shows ${num(b, 4)}. Which of these do the crew and we agree on?`,
        right: [`That the two clocks showed ${a} and ${num(b, 4)} as they met`, "What two clocks show side by side at one place is a fact for everyone."],
        wrong: [["That the clock of the ship runs slow", "We say so. The crew says that our clock down the line was set wrong, ahead of the others, and runs slow itself.", "truly-at-rest"], [`That ${some(b, "second")} have passed since the start`, `We say so. For the crew only ${a} seconds have passed.`, "one-true-now"]],
        solution: ["Two clocks meet at one place. One picture shows both faces, and nobody can argue about it.", "How to read this is another matter. We compare the one clock of the ship with two clocks of ours, one at the start and one down the line.", "The crew does not accept that these two of ours were set together.", "So both agree on the picture, and disagree about which clock is slow."],
        sense: "All the quarrel in relativity is about clocks far away. At one place there is never any.",
        because: "If they disagreed about the faces, one could settle it by looking at the photograph, and one side would be shown wrong.",
      };
    },
    (r) => {
      const v = r.pick([0.6, 0.8]), L = r.pick([100, 200, 300]);
      return {
        question: `Two equal ships, each ${L} m long for its own crew, fly past each other at ${v} c. Each crew measures the other ship and finds only ${num(L * root(v))} m. How can both be right?`,
        right: ["Each marks both ends at one moment, but by its own now", "A moving ship is measured by marking its nose and its tail at the same moment. The two crews disagree about what the same moment is."],
        wrong: [["Only one can be right, the one that really stands still", "Neither can be shown to stand still. Both measurements are good.", "truly-at-rest"], ["Both ships are really squeezed together by their speed", "Nobody on board feels anything, and each crew finds its own ship as long as ever.", "squeezed"]],
        solution: ["To get the length of something that flies past, mark where its nose and its tail are at the same moment.", "The first crew does so at one moment of theirs. For the second crew these two marks were made at different moments, the nose first.", "In between their own ship had not moved, but the ruler of the others had. So of course, they say, the result came out too short.", "The second crew's measurement looks just the same to the first."],
        sense: "The disagreement about lengths and the disagreement about now are one and the same thing.",
        because: "Take away the disagreement about moments, and the two results would contradict each other. With it, each side can explain the result of the other.",
      };
    },
    (r) => {
      const [here, far, dist] = r.pick([["on the Earth", "on Mars", "20 light-minutes"], ["on the Earth", "near Jupiter", "40 light-minutes"], ["on the Moon", "on Mars", "10 light-minutes"]] as const), what = r.pick(["a robot arm breaks", "a volcano starts to smoke", "a probe switches itself off"]);
      return {
        question: `"Right now, at this very moment, ${what} ${far}," says someone ${here}. The distance is ${dist}. What is true about this "right now"?`,
        right: ["It depends on who says it: for a fast traveler, now is another moment there", "Two events far apart can be simultaneous for one and not for another."],
        wrong: [["It is one moment for the whole universe, only the news takes time to arrive", "The news does take time. But even after taking that off, people who move differently get different results.", "one-true-now"], ["It has no meaning at all, one cannot know anything about distant times", "One can. Light and good clocks give a clear answer for each observer. It is just not the same for all.", "left-out"]],
        solution: [`Send a light signal there and back. It left at one time and came home at another, and halfway between is the moment "there", for someone ${here}.`, "A traveler who flies past does the same with other light signals.", "By the rule T = γ (t − v x/c²) the far place comes in through x. So the traveler gets another moment.", "So \"now\" in a distant place belongs to an observer."],
        sense: "At the speed of a rocket the difference is a tiny part of a second. For a very fast ship it would be minutes.",
        because: "Nothing that happens there now can reach us before the light does, so nobody gets into trouble when the two disagree about it.",
      };
    },
  ],
  3: [
    (r) => {
      const [pole, barn] = r.pick([["a long pole", "a barn"], ["a long ladder", "a garage"], ["a long spear", "a tent"]] as const), who = r.pick(PEOPLE);
      return {
        question: `${who} runs with ${pole} at a huge speed through ${barn} that is a bit too short for it. For the people inside it is shortened and fits, and they close and open both doors at one moment while it is in there. For ${who} the ${barn.slice(2)} is the shorter one, and the ${pole.slice(7)} never fits. Why does nothing get hit?`,
        right: [`For ${who} the door ahead closes and opens earlier than the other`, "The front door is open again before the tip gets there, and the rear door closes only when the end is inside."],
        wrong: [["In truth it gets hit, the people inside only believe that it fits", "Whether a door hits something is a fact on which all agree. Nothing is hit.", "truly-at-rest"], ["It is pressed together for a moment by the closing doors", "No door touches it, and the one who carries it notices nothing.", "squeezed"]],
        solution: [`For ${who} the doors rush past, and the ${barn.slice(2)} is too short to hold the whole thing.`, "But the two closings are at different places along the motion. What is one moment for the people inside is not one moment for the runner.", `The event farther ahead comes earlier for ${who}. So the front door closes and opens first, while the tip has not reached it yet.`, "The rear door closes later, when the end has just come in. Nothing is hit, in both stories."],
        sense: "The stories differ in the when, never in whether something breaks.",
        because: "Work out both events with T = γ (t − v x/c²): the same t, but a larger x for the door ahead. It gets the smaller T.",
      };
    },
    (r) => {
      const [cause, effect] = r.pick([["A gun is fired", "a target breaks"], ["A letter is sent off", "it is read"], ["A switch is pressed", "a lamp on another ship lights up"]] as const);
      return {
        question: `${cause}, and later ${effect} because of it. Different observers disagree about times. Can there be one, slower than light, for whom the second event comes first?`,
        right: ["No, because light could get from the first to the second", "The order can turn around only when the two are too far apart in space for light to get from one to the other."],
        wrong: [["Yes, any order can turn around for someone fast enough", "Not any. For that v x/c² would have to be larger than t, and x is at most c t here. So v would have to be more than c.", "left-out"], ["No, because the order of any two events is the same for all", "Two events that no light can join do change their order for some observers. But then neither can be the cause of the other.", "one-true-now"]],
        solution: ["Between the two events lie a time t and a distance x. The cause reached the effect, so x is at most c t.", "For another observer the time between them is T = γ (t − v x/c²).", "v is less than c, and x is at most c t. So v x/c² is less than t, and T stays above zero.", "The effect comes later for everyone."],
        sense: "This is one more reason why nothing can carry a message faster than light: some would get the answer before the question.",
        because: "The number c² t² − x² is the same for all. While it is above zero, T can never pass through zero, so its sign cannot change from one observer to the next.",
      };
    },
    (r) => {
      const D = r.pick([4, 8, 12]), v = 0.8, t = D / v, T = t * 0.6;
      return {
        question: `A crew flies ${D} light-years, by our measure, at 0.8 c. For us it takes ${num(t)} years and their clocks run slow. For them our clocks run slow, and yet they arrive after only ${num(T)} years. How do they explain that they needed so little time?`,
        right: [`For them the way was only ${num(D * 0.6)} light-years long`, "The stars rush past them, so the distance between the stars is shortened."],
        wrong: [["They were faster than light", `By their own numbers ${num(D * 0.6)} light-years took ${num(T)} years, and that is 0.8 c. Only a mix of our distance with their time gives more.`, "mixed-sides"], ["They must admit that their clocks were slow", "For them nothing on board was slow. They stood still, and the star came to them.", "truly-at-rest"]],
        solution: ["On board everything feels normal. No clock there is slow for the crew.", `But the two stars fly past at 0.8 c. So the distance between them is ${D} × 0.6 = ${num(D * 0.6)} light-years.`, `At 0.8 c this takes ${num(D * 0.6)} / 0.8 = ${num(T)} years.`, "What is a slow clock for one side is a short way for the other. The result is the same."],
        sense: "The muons that reach the ground tell the same story: for them the air is only a thin layer.",
        because: `Both must agree on what the clock on board shows at the arrival, because clock and star are then at one place. It shows ${num(T)}.`,
      };
    },
    (r) => {
      const v = r.pick([0.6, 0.8]), who = r.pick(PEOPLE);
      return {
        question: `${who} says: "You find my clock slow and I find yours slow. So take a photograph of both together, and it will show who is wrong." The two fly past each other at a steady ${v} c. What is the answer?`,
        right: ["One picture cannot show how fast either of the clocks runs", "For a rate one has to compare twice, and the two are side by side only once. The second time they are far apart, and then it matters whose now is used."],
        wrong: [["The picture would show that the ship's clock is the slow one", "At the meeting both may show 0. The picture says nothing about the rates.", "truly-at-rest"], ["The picture would come out differently for the two", "A picture of two things at one place is the same for all.", "one-true-now"]],
        solution: ["To say that a clock is slow you must compare it with others at two moments.", "At the first moment both are at one place. That is easy, and all agree.", "At the second moment they are far apart. So one needs a second clock down there, set to the first one.", "How to set it is just what the two sides disagree about. So each finds the other one slow, without any contradiction."],
        sense: `To bring them together a second time, one of the two would have to turn around. Then its motion is not steady any more, and the two sides are not alike.`,
        because: "Each side checks one clock of the other against two of its own. These are two different comparisons, and both can come out as slow.",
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
      question: `${setting} ${units} By your measure ${what} at x = ${num(x)} when your clocks show t = ${t}. At which place X is that for the crew, who measure from their tail?`,
      right: { text: some(X, "light-second"), value: X, why: `X = γ (x − v t) = ${G} × (${num(x)} − ${num(v * t)}) = ${num(X)}.` },
      wrong: [
        { text: some(gap, "light-second"), value: gap, why: "That is the gap by your rulers, the old rule. The rulers on board are short for you, so more of them fit into the gap.", mistake: "newton-forever", work: [`${num(x)} − ${v} × ${t} = ${num(gap)}`] },
        { text: some(g * (x + v * t), "light-second"), value: g * (x + v * t), why: "You added what the ship has covered. The crew measure from their tail, and the tail has moved forward by v t, so this stretch has to be taken off.", mistake: "lost-sign", work: [`${G} × (${num(x)} + ${num(v * t)}) = ${num(g * (x + v * t))}`] },
        { text: some(round(gap / g, 3), "light-second"), value: gap / g, why: "You divided by γ. But their rulers are short for you, so they count more of them, not fewer.", mistake: "turned-around", work: [`${num(gap)} / ${G} = ${three(gap / g)}`] },
        { text: some(g * x, "light-second"), value: g * x, why: "The ship has moved on since its tail passed you. You left out the stretch v t.", mistake: "left-out", work: [`${G} × ${num(x)} = ${num(g * x)}`] },
      ],
      solution: [`Where is the tail by then? It has gone v t = ${v} × ${t} = ${some(v * t, "light-second")}.`, `From the tail to the event it is ${num(x)} − ${num(v * t)} = ${num(gap)} by your rulers.`, `The crew's rulers are short for you, so they count γ times as many: ${G} × ${says(gap)} = ${some(X, "light-second")}.`],
      sense: X < 0 ? "The number is below zero, so for the crew it happens behind their tail. You see it like that too." : "The number is above zero, so it is ahead of the tail for both sides.",
      proof: () => seenBy(v, x, t).X,
    };
  }
  if (level === 2) {
    if (r.chance(0.35)) {
      const L = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), lag = v * L, [front, rear] = r.pick([["nose", "tail"], ["front", "rear"]] as const);
      return {
        question: `A giant ship is ${L} light-seconds long for its crew. They have set the clock at the ${front} and the clock at the ${rear} together. The ship flies past you at ${v} c. When you read both at one moment of yours, by how many seconds is the ${front} clock behind the ${rear} clock?`,
        right: { value: lag, why: `The lag is v L/c² with the crew's own length: ${v} × ${L} = ${some(lag, "second")}.` },
        wrong: [
          { value: 0, why: "The crew set them together by their now. By yours the front one was started later.", mistake: "one-true-now", work: ["set together, so 0 apart"] },
          { value: lag * root(v), why: "You used the short length that you measure. The L in v L/c² is the length for the crew. The shrinking and the slow clocks are in it already.", mistake: "mixed-sides", work: [`${v} × ${num(L * root(v))} = ${num(lag * root(v))} s`] },
          { value: lag * g, why: `You stretched it by γ. ${some(lag * g, "second")} is how much later the front clock was started, by your clocks. On the slow clocks of the ship it is less.`, mistake: "stopped-early", work: [`${num(lag, 4)} × ${G} = ${num(lag * g)} s`] },
          { value: L, why: `${L} seconds is how long light needs along the ship for the crew. The lag is only the share v/c of it.`, mistake: "left-out", work: [`${L} light-seconds, so ${L} s`] },
        ],
        typed: { unit: "s", hint: "The clock in front is behind by v L/c². Which length is L: yours or the crew's?" },
        solution: [`The rule T = γ (t − v x/c²) takes more off the farther forward a clock sits.`, `By your rulers the ship is L/γ long. So at one moment of yours the two differ by γ × v × (L/γ) = v L. The two γ cancel.`, `With L = ${L} light-seconds and c = 1 that is ${v} × ${L} = ${some(lag, "second")}.`],
        sense: "For a real train it is less than a millionth of a millionth of a second. This one is longer than the way from here to the Moon.",
        proof: () => seenBy(v, 0, 0).T - seenBy(v, L * root(v), 0).T,
      };
    }
    const x = r.int(-8, 16), t = r.int(1, 15), off = v * x, T = g * (t - off), what = r.pick(["a flash lights up a rock", "a buoy sends a signal", "a comet breaks in two", "a clock on a far station strikes", "a satellite goes silent"]);
    if (x === 0 || Math.abs(t - off) < 0.3) return null;
    return {
      question: `${setting} ${units} By your measure ${what} at x = ${num(x)} when your clocks show t = ${t}. At what time T does it happen for the crew?`,
      right: { text: some(T, "second"), value: T, why: `T = γ (t − v x) = ${G} × (${t} − ${v} × ${says(x)}) = ${num(T)}.` },
      wrong: [
        { text: some(g * t, "second"), value: g * t, why: "You left out the place. A clock farther along the flight is behind, by v x/c².", mistake: "left-out", work: [`${G} × ${t} = ${num(g * t)}`] },
        { text: some(g * (t + off), "second"), value: g * (t + off), why: "You added the piece with the place. It has to be taken off, because clocks farther forward are behind.", mistake: "lost-sign", work: [`${G} × (${t} ${plus(off)}) = ${num(g * (t + off))}`] },
        { text: some(t - off, "second"), value: t - off, why: `That is only the bracket. The stretch γ = ${G} is still missing.`, mistake: "stopped-early", work: [`${t} − ${v} × ${says(x)} = ${num(t - off)}`] },
        { text: some(round((t - off) / g, 3), "second"), value: (t - off) / g, why: "You divided by γ. In the rule for T the stretch multiplies.", mistake: "turned-around", work: [`${num(t - off)} / ${G} = ${three((t - off) / g)}`] },
      ],
      solution: [`The piece to take off is v x/c² = ${v} × ${says(x)} = ${num(off)}.`, `The bracket: ${t} − ${says(off)} = ${num(t - off)}.`, `Times γ: ${G} × ${says(t - off)} = ${some(T, "second")}.`],
      sense: T < 0 ? "Below zero: for the crew it happened before their tail passed you. For events so far apart the order may differ." : "Both the slow clocks and the clocks out of step are in this one line.",
      proof: () => seenBy(v, x, t).T,
    };
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const d = r.pick([1, 2, 3, 4, 5, 6, 8, 10, 12]), T = g * v * d, [a, b] = r.pick([["Two beacons", "flash"], ["Two stations", "fire a signal rocket"], ["Two mines", "explode"], ["Two buoys", "switch on their lights"]] as const);
    return {
      question: `By your measure ${a.toLowerCase()} lie ${d} light-second${d === 1 ? "" : "s"} apart, one behind the other along the way of ${who}'s ship, which flies at ${v} c (γ = ${G}). For you both ${b} at the same moment. How many seconds lie between the two for ${who}?`,
      right: { value: T, why: `Both have the same t, so only the place makes a difference: γ v Δx/c² = ${G} × ${v} × ${d} = ${some(T, "second")}. The one ahead comes first.` },
      wrong: [
        { value: 0, why: "They are simultaneous for you only. One is farther along the flight, so for the ship they are not.", mistake: "one-true-now", work: ["the same moment for all, so 0"] },
        { value: v * d, why: `That is v Δx/c². The stretch γ = ${G} is still missing.`, mistake: "stopped-early", work: [`${v} × ${d} = ${num(v * d)}`] },
        { value: d / v, why: "That is how long the ship needs from one to the other. The question is about the two events themselves.", mistake: "stopped-early", work: [`${d} / ${v} = ${num(d / v)}`] },
        { value: (v * d) / g, why: "You divided by γ. In the rule for T it multiplies the whole bracket.", mistake: "turned-around", work: [`${num(v * d)} / ${G} = ${num((v * d) / g)}`] },
      ],
      typed: { unit: "s", hint: "Write T = γ (t − v x/c²) for both events and take one from the other. What cancels?" },
      solution: ["For the first event T₁ = γ (t − v x₁/c²), for the second T₂ = γ (t − v x₂/c²).", "The t is the same for both, so it cancels in the difference.", `What is left is γ v (x₂ − x₁)/c² = ${G} × ${v} × ${d}, with c = 1.`, `That is ${some(T, "second")}. The event farther ahead has the smaller T, so it comes first for ${who}.`],
      sense: `Light needs ${some(d, "second")} from one to the other, and for you no time at all lies between the two events. So no signal could join them, and nobody minds which one comes first.`,
      proof: () => seenBy(v, 0, 7).T - seenBy(v, d, 7).T,
    };
  }
  if (kind === 1) {
    const [x, T, t] = r.pick([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17], [7, 24, 25], [24, 7, 25], [9, 12, 15], [12, 9, 15], [20, 21, 29], [21, 20, 29]] as const), k = r.pick([1, 1, 2]), unit = r.pick([["seconds", "light-seconds"], ["minutes", "light-minutes"], ["years", "light-years"]] as const);
    return {
      question: `A probe flies past us at a steady speed. For us it is at a second place ${x * k} ${unit[1]} away from the first ${t * k} ${unit[0]} later. How many ${unit[0]} has its own clock counted between the two?`,
      right: { value: T * k, why: `c² t² − x² is the same for everybody. On the probe x is 0, so T² = ${num((t * k) ** 2)} − ${num((x * k) ** 2)} = ${num((T * k) ** 2)}, and T = ${T * k}.` },
      wrong: [
        { value: t * k, why: "That is our time. The clock on the probe is moving for us, so it counts less.", mistake: "only-light-clocks", work: [`${t * k} ${unit[0]}, as for us`] },
        { value: (t - x) * k, why: "You took the distance from the time plainly. It is the squares that have to be taken from each other.", mistake: "no-square", work: [`${t * k} − ${x * k} = ${(t - x) * k}`] },
        { value: Math.hypot(x, t) * k, why: "You added the squares, as for a distance in space. Time and space go together with a minus sign.", mistake: "lost-sign", work: [`√(${num((t * k) ** 2)} + ${num((x * k) ** 2)}) = ${num(Math.hypot(x, t) * k)}`] },
        { value: (T * k) ** 2, why: `${num((T * k) ** 2)} is the square of the time. The root is still missing.`, mistake: "stopped-early", work: [`${num((t * k) ** 2)} − ${num((x * k) ** 2)} = ${num((T * k) ** 2)}`] },
      ],
      typed: { unit: unit[0], hint: "Which number comes out the same for both sides? On the probe both events happen at one place." },
      solution: [`Both sides find the same number for c² t² − x². With c = 1 it is ${t * k}² − ${x * k}² = ${num((t * k) ** 2)} − ${num((x * k) ** 2)} = ${num((T * k) ** 2)} for us.`, "On the probe both events happen at the same place, right there. So its x is 0, and the number is T² alone.", `T = √${num((T * k) ** 2)} = ${T * k} ${unit[0]}.`],
      sense: `The other way: the speed is ${x}/${t} = ${num(x / t)} c, the root is ${T}/${t}, and ${t * k} × ${T}/${t} = ${T * k}.`,
      proof: () => (t * k) / tick(x / t),
    };
  }
  const x = r.int(3, 20), t = r.int(1, x - 1), u = t / x, [a, b] = r.pick([["A star flares up", "another star flares up"], ["A signal lamp goes on", "a second one goes on"], ["A rock falls on one moon", "a rock falls on another moon"]] as const);
  if (u < 0.08 || u > 0.93) return null;
  return {
    question: `${a}. ${num(t)} ${t === 1 ? "minute" : "minutes"} later by your clocks ${b}, ${x} light-minutes farther along a line. How fast must a ship fly along this line, as a share of light speed, so that both happen at the same moment for its crew?`,
    right: { value: u, why: `The same moment means t − v x/c² = 0 for the time and the distance between them. So v = ${t} / ${x} = ${num(u, 4)} c.` },
    wrong: [
      { value: x / t, why: "That is the speed of someone who is present at both events. It is more than light speed, so nobody can do that.", mistake: "turned-around", work: [`${x} / ${t} = ${num(x / t)}`] },
      { value: Math.sqrt(1 - u * u), why: "That is the root √(1 − v²/c²) at this speed, not the speed itself.", mistake: "stopped-early", work: [`√(1 − ${num(u, 4)}²) = ${num(Math.sqrt(1 - u * u))}`] },
    ],
    typed: { unit: "c", hint: "For the crew the time between them is γ (t − v x/c²). When is that zero?" },
    solution: [`For the crew the time between the two is T = γ (t − v x/c²), with t = ${some(t, "minute")} and x = ${x} light-minutes.`, "It is to be zero, and γ is never zero. So the bracket must be: t = v x/c².", `With c = 1 that gives v = t / x = ${t} / ${x} = ${num(u, 4)}.`],
    sense: `Fly faster than that, and the second one even comes first. That is allowed, because light needs ${x} minutes from one to the other, so neither can have caused the other.`,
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
        ...[1.8, 2.25, 2.7].map((q) => [`The full battery of an electric bicycle holds ${num(q, 4)} million J more than the empty one.`, q * 1e6, true, 1e12, "billionths of a gram"] as const),
        ...[180, 216, 270, 360].map((q) => [`The full battery of an electric car holds ${q} million J more than the empty one.`, q * 1e6, true, 1e9, "millionths of a gram"] as const),
        ...[4, 5, 6.3].map((q) => [`A pot of water takes up ${num(q * 1e5)} J while it is heated. No steam gets out.`, q * 1e5, true, 1e12, "billionths of a gram"] as const),
        ...[9, 13.5, 18].map((q) => [`A full bathtub cools down and gives ${num(q, 4)} million J of heat to the room. No water is lost.`, q * 1e6, false, 1e12, "billionths of a gram"] as const),
        ...[24, 27, 30, 36].map((q) => [`A 500 kg block of steel is heated until it glows. It takes up ${q * 10} million J.`, q * 1e7, true, 1e9, "millionths of a gram"] as const),
        ...[45, 72, 90].map((q) => [`A sealed block of explosive goes off inside a closed steel chamber, which then cools down and gives off ${q / 10} million J of heat.`, q * 1e5, false, 1e12, "billionths of a gram"] as const),
      ]), m = E / C2, ans = m * scale;
      return {
        question: `${story} By how many ${unit} does its mass ${up ? "go up" : "go down"}? Take c² = 9 × 10¹⁶.`,
        right: { value: ans, why: `The mass that belongs to it is E/c² = ${num(m, 4)} kg, and that is ${num(ans)} ${unit}.` },
        wrong: [
          { value: 0, why: "No atom came or went, that is true. But energy did, and energy has mass.", mistake: "atoms-count", work: ["the same atoms, so 0"] },
          { value: ans / 1000, why: "The result of E/c² is in kilograms. You read it as grams.", mistake: "lost-unit", work: [`${num(m, 4)} taken as grams`] },
          { value: ans * 1000, why: "Three zeros too many: a kilogram has only a thousand grams.", mistake: "lost-unit", work: [`${num(m, 4)} kg turned into ${num(m * 1e6)} g`] },
          { value: (E / 3e8) * scale, why: "You divided by c instead of c². Then the units do not come out as kilograms either.", mistake: "no-square", work: [`${num(E, 4)} / (3 × 10⁸) = ${num(E / 3e8)}`] },
        ],
        typed: { unit, hint: "Divide the energy by c². That gives kilograms. Then turn them into the small unit." },
        solution: [`Energy has mass: m = E/c² = ${num(E, 4)} / (9 × 10¹⁶) = ${num(m, 4)} kg.`, `A kilogram is 1,000 grams, so that is ${num(m * 1000)} g.`, `Counted in ${unit}: ${num(ans)}. The mass goes ${up ? "up, because energy came in" : "down, because energy went out"}.`],
        sense: "No scale can show that. In everyday life mass and energy look like two separate things because c² is so huge.",
        proof: () => solve((q) => ((q / scale) * 3e8) * 3e8 - E, 0, 1e6),
      };
    }
    const [what, grams] = r.pick([["a paper clip", 1], ["a sugar cube", 3], ["a sheet of paper", 5], ["a coin", 8], ["a letter", 20], ["an apple", 150], ["a raindrop", 0.05], ["a grain of rice", 0.02], ["a pinch of salt", 0.3]] as const), use = r.pick([1, 0.1, 0.01]), E = (grams / 1000) * C2 * use, ans = E / 1e12, part = use === 1 ? "all" : use === 0.1 ? "a tenth" : "a hundredth";
    return {
      question: `Suppose ${part} of the mass of ${what} of ${num(grams)} g could be turned into energy. How many million million joules would that be? Take c² = 9 × 10¹⁶.`,
      right: { value: ans, why: `${part === "all" ? "The" : capital(part) + " of the"} mass is ${num((grams / 1000) * use)} kg. Times 9 × 10¹⁶ that is ${num(E, 4)} J.` },
      wrong: [
        { value: ans * 1000, why: "The grams went in as they were. In E = m c² the mass has to be in kilograms.", mistake: "lost-unit", work: [`${num(grams * use)} × 9 × 10¹⁶ = ${num(E * 1000)} J`] },
        { value: ((grams / 1000) * use * 3e8) / 1e12, why: "You multiplied by c once. It is c², light speed times light speed.", mistake: "no-square", work: [`${num((grams / 1000) * use)} × 3 × 10⁸ = ${num((grams / 1000) * use * 3e8)}`] },
        { value: ans / 2, why: "There is no ½ here. That belongs to the energy of motion. This is the energy a thing has at rest.", mistake: "newton-forever", work: [`½ m c² = ${num(E / 2)} J`] },
      ],
      typed: { unit: "million million J", hint: "Kilograms first, then times 9 × 10¹⁶. A million million is 10¹²." },
      solution: [`${num(grams)} g = ${num(grams / 1000)} kg.${use === 1 ? "" : ` ${capital(part)} of it is ${num((grams / 1000) * use)} kg.`}`, `E = m c² = ${num((grams / 1000) * use)} × 9 × 10¹⁶ = ${num(E, 4)} J.`, `A million million is 10¹², so that is ${num(ans)} of them.`],
      sense: `To get as much from coal, one would have to burn ${num(E / 3e10, 2)} tonnes of it.`,
      proof: () => solve((q) => (q * 1e12) / 3e8 / 3e8 - (grams / 1000) * use, 0, 1e9),
    };
  }
  if (level === 2) {
    if (r.chance(0.45)) {
      const [who, P, time, sec, scale, unit] = r.pick([
        ...([[1, "a week", 604800], [1, "a month", 2.63e6], [1, "a year", 3.156e7], [3, "a week", 604800], [3, "a month", 2.63e6], [3, "a year", 3.156e7], [4, "a year", 3.156e7]] as const).map(([p, a, s]) => [`A nuclear reactor gives off ${p === 1 ? "one" : p} billion joules of heat in every second.`, p * 1e9, a, s, 1000, "g"] as const),
        ...([[3.8, "a second", 1], [3.8, "a minute", 60]] as const).map(([p, a, s]) => [`The Sun sends out ${p} × 10²⁶ J of light in every second.`, p * 1e26, a, s, 1e-9, "million tonnes"] as const),
        ...([[9.7, "a second", 1], [9.7, "a minute", 60]] as const).map(([p, a, s]) => [`The star Sirius sends out ${p} × 10²⁷ J of light in every second.`, p * 1e27, a, s, 1e-9, "million tonnes"] as const),
        ...([[10, "an hour", 3600], [10, "a day", 86400], [50, "a day", 86400], [2, "a day", 86400]] as const).map(([p, a, s]) => [`A strong laser sends out ${num(p * 1000)} J of light in every second.`, p * 1000, a, s, 1e9, "millionths of a gram"] as const),
        ...([[1.7, "a day", 86400], [1.7, "an hour", 3600]] as const).map(([p, a, s]) => [`Sunlight brings ${p} × 10¹⁷ J to the Earth in every second.`, p * 1e17, a, s, 1e-3, "tonnes"] as const),
      ]), E = P * sec, m = E / C2, ans = m * scale, takes = who.startsWith("Sunlight");
      return {
        question: `${who} How much mass, in ${unit === "g" ? "grams" : unit}, ${takes ? "comes in" : "goes out"} with it in ${time}? Take c² = 9 × 10¹⁶.`,
        right: { value: ans, why: `In ${time} that is ${num(E, 4)} J, and divided by c² it is ${num(m, 4)} kg.` },
        wrong: [
          ...(sec === 1 ? [] : [{ value: ans / sec, why: `That is the mass of one second. In ${time} there are ${num(sec)} seconds.`, mistake: "left-out", work: [`${num(P)} / (9 × 10¹⁶) = ${num(P / C2)} kg`] }]),
          { value: 0, why: "Light and heat carry no atoms. But they carry energy, and energy has mass.", mistake: "atoms-count", work: ["no atoms go with it, so 0"] },
          { value: ans / 1000, why: "Three zeros got lost between the units of mass.", mistake: "lost-unit", work: [`${num(m, 4)} kg turned into the wrong unit`] },
          { value: (E / 3e8) * scale, why: "You divided by c. It has to be c², light speed times light speed.", mistake: "no-square", work: [`${num(E, 4)} / (3 × 10⁸) = ${num(E / 3e8)}`] },
        ],
        typed: { unit, hint: "First all the energy in this time, in joules. Then divide by c², and look at the unit." },
        solution: [sec === 1 ? `In one second it is ${num(P)} J.` : `In every second it is ${num(P)} J, and ${time} has ${num(sec)} seconds. Together ${num(E, 4)} J.`, `The mass that goes with it is E/c² = ${num(E, 4)} / (9 × 10¹⁶) = ${num(m, 4)} kg.`, `That is ${num(ans)} ${unit === "g" ? "grams" : unit}.`],
        sense: who.startsWith("The Sun") ? "It sounds terrible, but the Sun is so heavy that in five billion years it has lost less than a thousandth of itself this way." : who.startsWith("A nuclear") ? "The used fuel is really lighter by that much, though hardly any atom has left it." : "Whoever loses energy gets lighter, whoever takes it in gets heavier.",
        proof: () => { let sum = 0; for (let i = 0; i < 1000; i++) sum += (P * sec) / 1000 / 3e8 / 3e8; return sum * scale; },
      };
    }
    const v = r.pick([0.28, 0.5, 0.6, 0.8, 0.9, 0.95, 0.96, 0.98, 0.99]), thing = r.pick(["proton", "electron", "ion", "small probe"]), p = v * gamma(v), times = r.chance(0.5), f = root(v);
    return {
      question: times ? `${capital(an(thing))} flies at ${v} c. How many times as large as Newton's m v is its real momentum?` : `${capital(an(thing))} of mass m flies at ${v} c. How large is its momentum, counted in units of m c?`,
      right: times ? { value: 1 / f, why: `p = m v/√(1 − v²/c²), so it is larger by 1/${num(f, 4)} = ${num(1 / f, 4)}.` } : { value: p, why: `p = m v/√(1 − v²/c²) = ${v} / ${num(f, 4)} = ${num(p)}, in units of m c.` },
      wrong: times ? [
        { value: 1, why: "That holds only for slow things. At this speed the push that is needed grows by γ.", mistake: "newton-forever", work: ["p = m v, so just the same"] },
        { value: 1 / left(v), why: `You divided by 1 − v²/c² = ${num(left(v), 4)}. The root is still missing.`, mistake: "stopped-early", work: [`1 / ${num(left(v), 4)} = ${num(1 / left(v))}`] },
        { value: f, why: "The root belongs below the line. The momentum gets larger than m v, not smaller.", mistake: "turned-around", work: [`√(1 − ${v}²) = ${num(f, 4)}`] },
      ] : [
        { value: v, why: "That is Newton's m v. At this speed it is too small.", mistake: "newton-forever", work: [`m v = ${v} m c`] },
        { value: v * f, why: "The root belongs below the line. The momentum gets larger than m v, not smaller.", mistake: "turned-around", work: [`${v} × ${num(f, 4)} = ${num(v * f)}`] },
        { value: v / left(v), why: `You divided by 1 − v²/c² = ${num(left(v), 4)}. The root is still missing.`, mistake: "stopped-early", work: [`${v} / ${num(left(v), 4)} = ${num(v / left(v))}`] },
        { value: 1 / f, why: "That is γ alone. The speed itself is still missing.", mistake: "left-out", work: [`1 / ${num(f, 4)} = ${num(1 / f, 4)}`] },
      ],
      typed: { unit: times ? "times" : "m c", hint: "The momentum is m v divided by the root √(1 − v²/c²)." },
      solution: [`v²/c² = ${num(v * v, 4)}, and 1 − ${num(v * v, 4)} = ${num(left(v), 4)}. The root is ${num(f, 4)}.`, `The momentum is m v divided by this root.`, times ? `So it is 1 / ${num(f, 4)} = ${num(1 / f, 4)} times m v.` : `With v = ${v} c that is ${v} / ${num(f, 4)} = ${num(p)} times m c.`],
      sense: v >= 0.9 ? "Near c the speed can hardly grow any more, but the momentum can. That is where the push goes." : "The difference is not large yet. Nearer to c it grows without end.",
      // Another way: E² − p² is always 1 here, with E = γ. So find the p that goes with this speed p/E.
      proof: () => { const q = solve((s) => s / Math.sqrt(1 + s * s) - v, 0, 1000); return times ? q / v : q; },
    };
  }
  if (r.chance(0.5)) {
    const v = r.pick([0.28, 0.5, 0.6, 0.8, 0.9, 0.96, 0.99]), kg = r.pick([1, 2, 5, 10, 20, 100, 500, 1000]), K = (gamma(v) - 1) * kg * 9, all = round(gamma(v) * kg * 9, 5), G = num(gamma(v), 5), thing = kg < 50 ? "probe" : "spaceship", half = (v * v * kg * 9) / 2;
    return {
      question: `How much energy does it take at least to bring ${an(kg)} kg ${thing} from rest to ${v} c? Give it in units of 10¹⁶ J, so that c² is 9.`,
      right: { value: K, why: `The energy grows from m c² to γ m c². The difference is (${G} − 1) × ${num(kg)} × 9 = ${num(K)}.` },
      wrong: [
        { value: half, why: "½ m v² is good only far below light speed. It misses what the root does.", mistake: "newton-forever", work: [`½ × ${num(kg)} × ${num(v * v, 4)} × 9 = ${num(half)}`] },
        { value: K + kg * 9, why: `That is all of γ m c². The part m c² = ${num(kg * 9)} was there before the start, because the ${thing} has mass.`, mistake: "left-out", work: [`${G} × ${num(kg)} × 9 = ${num(K + kg * 9)}`] },
        { value: (1 / left(v) - 1) * kg * 9, why: "The root in γ is missing.", mistake: "no-square", work: [`1 / (1 − ${num(v * v, 4)}) = ${num(1 / left(v), 5)}`, `(${num(1 / left(v), 5)} − 1) × ${num(kg)} × 9 = ${num((1 / left(v) - 1) * kg * 9)}`] },
      ],
      typed: { unit: "× 10¹⁶ J", hint: "The whole energy is γ m c². How much of it did the thing have before anybody pushed?" },
      solution: [`√(1 − ${v}²) = ${num(root(v), 4)}, so γ = ${G}.`, `At rest it has m c² = ${num(kg)} × 9 = ${num(kg * 9)}, in units of 10¹⁶ J. In flight it has γ times as much, ${num(all, 5)}.`, `The difference has to be paid: ${num(all, 5)} − ${num(kg * 9)} = ${num(round(all - kg * 9, 5), 5)}.`],
      sense: `All the people on Earth together use this much energy in about ${worldTime(K * 1e16)}. That is why nothing so heavy has ever flown so fast.`,
      // The work of the push: speed times each small bit of new momentum.
      proof: () => kg * 9 * area((q) => q * slope((s) => s / Math.sqrt(1 - s * s), q, 1e-6), 0, v, 4000),
    };
  }
  const [push, years] = [r.pick([0.5, 1, 1.5, 2, 3]), r.pick([0.5, 1, 1.5, 2, 3, 4, 5])], q = 1.03 * push * years, v = q / Math.sqrt(1 + q * q);
  if (q < 0.7 || q > 8) return null;
  return {
    question: `A ship is pushed with a steady ${num(push)} g for ${num(years)} ${years === 1 ? "year" : "years"} by our clocks. One g for one year would bring it to 1.03 c by Newton's rule. What speed does it really have at the end, as a share of c?`,
    right: { value: v, why: `The momentum grows evenly to ${num(q, 4)} m c. From γ v = ${num(q, 4)} comes v = ${num(q, 4)} / √(1 + ${num(q, 4)}²) = ${num(v)} c.` },
    wrong: [
      { value: q, why: `That is Newton's answer. It is the momentum, in units of m c, that has grown to ${num(q, 4)}. The speed can never pass 1.`, mistake: "newton-forever", work: [`1.03 × ${num(push)} × ${num(years)} = ${num(q, 4)}`] },
      { value: q > 1 ? 1 : q, why: "It comes close, but light speed itself is never reached. That would take a momentum without end.", mistake: "newton-forever", work: [`Newton gives ${num(q, 4)}, cut off at 1`] },
      { value: q / (1 + q), why: "The idea is right, it bends over below 1. But the squares and the root got lost.", mistake: "no-square", work: [`${num(q, 4)} / (1 + ${num(q, 4)}) = ${num(q / (1 + q))}`] },
      { value: 1 / Math.sqrt(1 + q * q), why: "That is 1/γ, how slowly its clock runs at the end. The speed is γ v divided by γ.", mistake: "stopped-early", work: [`1 / √(1 + ${num(q, 4)}²) = ${num(1 / Math.sqrt(1 + q * q))}`] },
    ],
    typed: { unit: "c", hint: "A steady force makes the momentum grow evenly, not the speed. In units of m c the momentum is v/√(1 − v²). Solve that for v." },
    solution: [`A steady force adds the same momentum in every second. So the momentum reaches 1.03 × ${num(push)} × ${num(years)} = ${num(q, 4)}, in units of m c.`, `v/√(1 − v²) = ${num(q, 4)}. Square it: v² = ${num(q * q, 4)} × (1 − v²).`, `So v² × (1 + ${num(q * q, 4)}) = ${num(q * q, 4)}, and v² = ${num((q * q) / (1 + q * q))}.`, `The root is ${num(v)} c.`],
    sense: `The faster it already is, the less speed the same push buys. The rest goes into γ, which is now ${num(Math.sqrt(1 + q * q))}.`,
    // Another way, by energy: in each small step the energy grows by speed times the new bit of momentum.
    proof: () => { let E = 1; const n = 20000, dp = q / n; for (let i = 0; i < n; i++) E += (((i + 0.5) * dp) / E) * dp; return q / E; },
  };
};

const ideas: Idea[] = [
  {
    id: "sealed-train", name: "No wall lets steady motion through", concept: true,
    spot: "Something happens inside a train, a ship or a rocket that moves steadily, or the question is what light, clocks or hearts do there.",
    teach: [
      "Fall asleep on a night train and wake up with the blinds down. It is quiet and nothing shakes. Are you standing at a station or doing 200 km/h? You could throw your keys, pour water, or count your pulse. All of it goes the same way in both cases. You will have to look out of the window.",
      "Take this seriously, without any exception, and it becomes a tool. No experiment inside may give the motion away. Not with balls, not with magnets, not with light, not with your heart.",
      "Now use it on light. Light has a definite speed c. If you could find another number for it when you move, you could read off your motion inside. So you cannot: everybody finds c, also one who chases the flash, and also one toward whom the lamp is flying.",
      "Use it on clocks. If one kind of clock slowed down in flight and another did not, the two would drift apart on board, and you would know that you are moving. So either all are slow, or none. The light clock is slow, as one can work out. So all are.",
    ],
    see: {
      demo: { plot: "addspeeds" },
      guess: "A ship flies at 0.5 c, and on board a ball is thrown forward at 0.5 c. Plain adding gives 1. What do we measure? Then set the speed on board to 1, a flash of light, and change the speed of the ship.",
      saw: "For the ball we measure 0.8 c, less than plain adding says. For the flash the number is 1 at every speed of the ship. Nothing is added to light. (How speeds do add is worked out in the next lesson.)",
    },
    plan: [
      "Is the motion steady, with one speed in a straight line? If not, it can be felt.",
      "Ask what would happen in the same room at rest. The same happens here.",
      "For light: the answer is c, whoever measures and whatever the lamp does.",
      "For a claim about clocks: would it let someone inside find out that they move? Then it is false.",
    ],
    say: {
      ask: "How can you know that a heart beats slower on a fast ship, seen from here, if you know nothing about hearts?",
      points: ["A light clock on board runs slow, that can be worked out", "On board the heart must keep step with it, as at home", "Otherwise the crew would notice that they are moving", "So the heart is slow by the same factor"],
      model: "I only need to know about the light clock. It runs slow, seen from here. Now put it next to the astronaut. On board heart and clock must keep step just as they do at home, for if they drifted apart, the crew could tell that they are moving, and nothing inside may tell them. So whatever slows the light clock slows the heart as well. It is time itself.",
    },
    step: "The train with the blinds down",
    make: makeSealed,
  },
  {
    id: "race", name: "Out and back against the wind",
    spot: "A boat, a plane or a beam of light goes out and home again while a stream or a wind carries it along or pushes it aside.",
    teach: [
      "Walk up an escalator that comes down. If you take 3 steps a second and it brings you back 2, you win only 1 step in each second. Going down with it you do 5. Say there are 15 steps. Up takes 15 seconds, down takes 3, together 18. On a stair that stands still, 30 steps take 10 seconds.",
      "The help did not make up for the trouble. The trouble lasted 15 seconds and the help only 3. So always work out the time of each way, and add the times.",
      "Straight across it is another story. The stream wants to carry you aside, so a part of your speed must work against that. Your own speed is the long side of a right triangle, the stream one short side, and what is left for the crossing is the other: √(c² − v²).",
      "With letters, the trip along is longer than in still water by 1/(1 − v²/c²), and the trip across only by the root of that. In the race of light v was thought to be the ether wind. The two trips should not have tied, and they always did.",
    ],
    see: {
      demo: { plot: "lightrace" },
      guess: "Leave the shrinking at 0. At 0.6 c the trip along takes 1.563 times as long as at rest. At half that speed, 0.3 c, will the delay be half as large? And which beam loses?",
      saw: "At 0.3 c it is 1.099 for the trip along and 1.048 for the trip across. So the delay fell from 56% to 10%, much more than to a half, because v comes in with its square. The beam along the motion loses at every speed.",
    },
    plan: [
      "Along the stream: the speed over the ground is c − v one way and c + v the other.",
      "Time of each way = distance / its speed. Then add the two times.",
      "Straight across: √(c² − v²) is left, on both ways.",
      "For light: how many meters is the loser behind? Divide by the length of a wave.",
      "Check: with a stream every trip takes longer than without, and along it more so.",
    ],
    say: {
      ask: "An airplane flies to a city and back, with a wind that blows from there. The wind holds it up one way and helps the other way. Why does it not come out even?",
      points: ["Against the wind it is slow, so this leg takes long", "With the wind it is fast, so the help lasts only a short time", "Times add, not speeds", "Extreme case: with a wind as fast as the plane it never arrives"],
      model: "Because the wind has more time to hold it back than to help. Against the wind the plane is slow, so that leg takes long. With the wind it is quick, and the help is soon over. The times add up, and the long bad leg counts more. You see it best in the extreme: if the wind were as fast as the plane, it would never get there at all.",
    },
    step: "The race of two light beams",
    before: { lesson: "vectors", what: "how two motions at a right angle are put together with Pythagoras" },
    make: makeRace,
  },
  {
    id: "slow-clocks", name: "Moving clocks run slow",
    spot: "Two times are compared, one on board and one here, or you are asked how fast something must fly, how long it lives, or how old a crew gets.",
    teach: [
      "Bounce a ball straight up and down in a moving bus. For you in the bus its way is a short line up and down. For someone at the bus stop the same bounce is a long zigzag. With a ball nobody minds: from outside it is also faster. But let it be a flash of light. Light may not be faster from outside. A longer way at the same speed takes a longer time.",
      "How much longer? In one second by your clock the light goes 1 light-second along the slant. At 0.6 c the ship has gone 0.6 light-seconds sideways. Pythagoras leaves √(1 − 0.36) = 0.8 for the way up and down. That is all the light clock has counted: 0.8 seconds. This root is the pace of every moving clock.",
      "So there are two directions, and that is where one trips. From your time to theirs, multiply by the root: 5 seconds become 4. From theirs to yours, divide by it: 4 become 5. The moving clock always has the smaller number.",
      "At everyday speeds the square of v/c is tiny. Then the clock loses only the share ½ v²/c². For an airliner that is some 30 billionths of a second a day.",
    ],
    see: {
      demo: { widget: "lightclock" },
      guess: "Set the moving clock to 60% of light speed. When the clock at rest has made 10 ticks, how many has the moving one made? Then guess it for 95%.",
      saw: "At 60% it has made 8 ticks, because the root is 0.8. At 95% it has made only 3, because the root is 0.31. Look at the slanted path of the light too: the flash is as fast in both clocks, but it has farther to go.",
    },
    plan: [
      "Decide which clock is moving for the one who asks. That one shows the smaller number.",
      "Work out the root √(1 − v²/c²): square the share, take it from 1, take the root.",
      "From our time to theirs: times the root. From theirs to ours: divide by the root.",
      "For a way: speed × our time, with our distance. Never mix the two sides.",
      "At everyday speeds take the short form: the clock loses the share ½ v²/c².",
    ],
    say: {
      ask: "Muons live two millionths of a second. Even light gets only 660 m in that time. How can they come down through 10 km of air?",
      points: ["Their life is counted by their own time", "They fly almost at light speed, so their clock runs very slow for us", "For us they live many times longer", "So they get many times farther"],
      model: "The two millionths of a second are counted by the muon's own clock. It flies at almost the speed of light, so for us that clock runs very slow, perhaps 16 times slower. By our clocks the muon lives 16 times longer, and in that time it gets 16 times as far, about 10 km. So many of them reach the ground, and we can count them.",
    },
    step: "How slow, exactly?",
    make: makeClocks,
  },
  {
    id: "short-rulers", name: "Moving things are shorter",
    spot: "The length of something that flies past is asked, or whether it fits into something, or how long it takes to go by.",
    teach: [
      "How would you measure a fish that swims past your ruler? You must read off its nose and its tail at the same moment. Read the tail first and the nose a bit later, and you get too much. So a length has a now in it. And we shall see that two sides do not agree about now. So they cannot agree about lengths either.",
      "Here is the size of it. A ship is 100 m long for its crew. It flies past a post at 0.8 c. For the crew the post comes along the whole 100 m. The clock on the post is slow for them and counts only the share 0.6 of the time that this takes. So for someone at the post the ship is by in 0.6 of the time, at the same speed. Then it is only 60 m long.",
      "So the largest length belongs to the one who rides along. Everybody else multiplies by the root √(1 − v²/c²).",
      "Two warnings. Only lengths along the motion change: a ship gets shorter, never slimmer. And it goes both ways. The crew stand still for themselves, and for them your ruler is the short one.",
    ],
    see: {
      demo: { plot: "lightrace" },
      guess: "Set the speed to 0.8 c and the shrinking to 0. The trip along takes 2.778, the trip across 1.667. How many times as long may the arm along the motion be, so that both trips tie? Work it out, then set the shrinking to 100%.",
      saw: "1.667 / 2.778 = 0.6, and that is the root √(1 − 0.64). With the full shrinking both take 1.667, so the two clocks, one upright and one lying down, tick together. If moving things did not shrink just so, one could see inside that one is moving.",
    },
    plan: [
      "Who rides along with the thing? They find its full length.",
      "Is the length along the motion? If it lies across, nothing changes.",
      "Work out the root √(1 − v²/c²) and multiply the full length by it.",
      "For a time to pass, use length and time of the same side.",
      "Turn the story around: for the other side it is you who are short.",
    ],
    say: {
      ask: "A ship flies past and you find it shorter. Is it really shorter, or does it only look like that?",
      points: ["To measure it you mark both ends at the same moment", "The crew and you disagree about the same moment", "So both lengths are honest measurements", "No force squeezes it, and the crew notice nothing"],
      model: "It is a real measurement, not a trick of the eye. I mark where nose and tail are at one moment, and I find less than the crew do. But nothing has squeezed the ship. The crew say that I did not mark both ends at the same moment, because my now is not theirs. For them my rulers are short. Length belongs to a ship together with the one who measures it.",
    },
    step: "Why lengths must shrink",
    make: makeRulers,
  },
  {
    id: "whose-now", name: "At the same time, for whom?", concept: true,
    spot: "Two events at different places are said to be simultaneous, or two sides each find the other one's clocks slow, and it sounds like a contradiction.",
    teach: [
      "Two friends live at the two ends of a long street. How can they start their stopwatches together? They need a signal. Let somebody exactly in the middle clap or flash. Equal ways, equal speed, so it arrives at both together. That is a perfectly good way to set distant clocks, and there is none better.",
      "Now put the street on a huge ship and let it fly past you. The crew does just that, and for them the clocks are started together. But you see the rear end run toward the light and the front end run away from it. So for you the rear clock is started first, and the front clock is behind from then on.",
      "Nobody has cheated. For events at one place there is never any quarrel. For events apart along the flight, there is a disagreement, and it grows with the distance: v x/c².",
      "This solves the riddle that each finds the other's clock slow. To say that a clock is slow you must compare it twice, and the second time it is far away. Then you need your own now over there, and the other side does not accept it.",
    ],
    see: {
      demo: { plot: "spacetime" },
      guess: "The place is along the bottom, and the time goes up. For you all events at one height are at one moment. The line called now joins the events that are simultaneous for a traveler who is just passing you. At 0.5 c, what time do your clocks show, 2 light-years ahead, at the traveler's now?",
      saw: "They show 1 year, though here it is just 0. That is v x/c² = 0.5 × 2. At 0.9 c it is 1.8 years. The faster the traveler, the more this line is tilted, but it never gets as steep as the path of light.",
    },
    plan: [
      "Name the two events, and for each the place and the moment.",
      "Are they at one place? Then all agree on what happened together and in which order.",
      "Are they apart along the flight? Then ask: simultaneous for whom?",
      "For the one who flies toward an event, it happens earlier. Clocks farther forward are behind.",
      "Tell the story once from each side. The facts at one place must be the same in both.",
    ],
    say: {
      ask: "If I find your clock slow and you find mine slow, must one of us not be wrong?",
      points: ["The two clocks are side by side only once", "To compare a rate one has to compare twice", "The second time they are far apart, and one must know the time over there", "The two sides do not agree about that, so both can be right"],
      model: "No. We are side by side only once, and there we agree on what both clocks show. To say that yours is slow I must look at it a second time, when it is far away, and compare it with a clock of mine that is over there. You say that this clock of mine was set wrong. And I say the same about yours. We make two different comparisons, and each of them comes out honestly.",
    },
    step: "What does “at the same time” mean?",
    make: makeNow,
  },
  {
    id: "new-rule", name: "One rule for place and time",
    spot: "An event is given by where and when for one side, and the place or the time for the other side is asked. Or two clocks on one ship are compared.",
    teach: [
      "Think of a map that was drawn with another north. Each point has two numbers on your map and two others on mine. The town is the same. To go over from one map to the other, one mixes the two numbers. An event is such a point. Its two numbers are where and when, and a flying observer has a map that is tilted against yours.",
      "Build the rule from three facts you know. The tail of the ship has moved on, so take off v t. Their rulers are short for you, so stretch by γ: X = γ (x − v t). Their clocks farther forward are behind, so take off v x/c², and stretch again: T = γ (t − v x/c²).",
      "Try it at 0.8 c, where γ = 5/3. You see a lamp at x = 3 light-seconds flash at t = 9. X = 5/3 × (3 − 7.2) = −7, so it is 7 behind their tail. T = 5/3 × (9 − 2.4) = 11. Check with the number that both must agree on: 9² − 3² = 72 for you, and 11² − 7² = 72 for them.",
      "Set v small and γ becomes 1 and v x/c² disappears. Then X = x − v t and T = t, the old rule.",
    ],
    see: {
      demo: { plot: "spacetime" },
      guess: "Set the speed to 0.6 c and read the two numbers: what your clock shows when theirs shows 1 year, and how far away they are then. Square both and take one from the other. Will the result change at 0.8 c?",
      saw: "At 0.6 c it is 1.25 years and 0.75 light-years: 1.5625 − 0.5625 = 1. At 0.8 c it is 1.67 and 1.33, and again 1. That is the square of the 1 year on their own clock. All sides find the same.",
    },
    plan: [
      "Write down x and t of the event, both from one side. Count in seconds and light-seconds, so that c is 1.",
      "Work out γ = 1/√(1 − v²/c²).",
      "Place: X = γ (x − v t). Time: T = γ (t − v x/c²). First the bracket, then the stretch.",
      "For two events, take the differences in x and in t and use the same rule.",
      "Check with c² t² − x²: it must come out the same on both sides.",
    ],
    say: {
      ask: "What is the piece v x/c² in the rule for time good for? Would the stretch not be enough?",
      points: ["It says that clocks farther forward on the ship are behind", "Without it both sides would agree on what is simultaneous", "Then light would not go at c for both", "At everyday speeds it is far too small to notice"],
      model: "The stretch only says how fast a moving clock runs. But the ship has many clocks, one at each place, and for me they are not set alike: the farther forward, the more behind. The piece v x/c² takes care of that. Without it we would both have the same now, and then light could not go at the same speed for both of us. For a train it is less than a millionth of a millionth of a second.",
    },
    step: "The new rule: the Lorentz transformation",
    make: makeRule,
  },
  {
    id: "heavy-energy", name: "Energy has mass",
    spot: "Something takes up or gives off energy and its mass is asked. Or something flies near light speed, and its momentum, its energy or its speed after a long push is asked.",
    teach: [
      "Push a shopping cart full of excited puppies. When they run about, the cart is a tiny bit harder to push than when they sleep. That sounds like a joke, but for atoms in a hot gas it is true, and it can be worked out. Whatever holds more energy inside is harder to get moving. It has more mass, by the energy divided by c².",
      "Because c² is so huge, 9 × 10¹⁶, the change is tiny. Give a thing 90 million joules, and it gets heavier by 90 million / (9 × 10¹⁶) = 10⁻⁹ kg, a millionth of a gram. Turned around, a single gram holds 9 × 10¹³ J.",
      "The energy of motion counts as well. That is why there is a speed limit. Push a particle with a steady force. At first the push goes into speed. Near c the speed hardly grows any more, but energy and momentum still do: p = γ m v and E = γ m c². It gets harder and harder to push, and c is never reached.",
      "At rest γ is 1, and E is m c². What you have to pay for a flight is only what comes on top: (γ − 1) m c². For slow things that is the old ½ m v².",
    ],
    see: {
      demo: { plot: "speedcost" },
      guess: "Pay as much energy of motion as the thing has at rest, 1 × m c². Newton's rule says 1.41 c. How fast is it really? Then pay ten times as much. How much faster will it be?",
      saw: "For 1 × m c² it reaches 0.866 c, and for 10 × m c² it reaches 0.996 c. Ten times the price for only 15% more speed. Newton would have it at 4.47 c. The energy has no limit, the speed has one.",
    },
    plan: [
      "Did energy go in or come out? Then mass went the same way, even if every atom stayed.",
      "Mass = energy / c², in joules, kilograms and 9 × 10¹⁶. Turn into small units only at the end.",
      "For something fast work out γ first: p = γ m v, and the whole energy is γ m c².",
      "For the cost of a flight take off what it had at rest: (γ − 1) m c².",
      "Check: at a small speed the old formulas must come back.",
    ],
    say: {
      ask: "A hot cup of tea weighs more than the same cup when it is cold. Really? What is there more of?",
      points: ["No atom has been added", "The hot tea holds more energy, its molecules move faster", "Energy has mass, E/c²", "The difference is about a millionth of a millionth of a kilogram, and no scale shows it"],
      model: "Yes, really. There is not one atom more in it. But in the hot tea the molecules move faster, so there is more energy in the cup, and energy has mass. It is the energy divided by c², and c² is so huge that the difference is about a millionth of a millionth of a kilogram. No scale can show that. In atomic nuclei the same effect is almost a hundredth, and there one can weigh it.",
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
      solution: ["Before the toss the apple, your hand and the air all move forward at 80 m/s.", "Your hand gives the apple an upward motion on top. Nothing pushes it forward or backward while it is in the air.", "So it keeps its 80 m/s forward, and in this second it moves on by 80 m, just as your hand does.", "It comes down in your hand."],
      sense: "On a plane at 250 m/s you can throw peanuts into the air and catch them with your mouth.",
    },
    // First, a race on a river. A boat makes 5 km/h through the water, and the river flows at 3 km/h.
    "1jxvzb8": {
      idea: "race", level: 1,
      typed: [
        { value: 3.2, why: "That is the time on a lake. With and against do not cancel, because the slow leg lasts much longer than the fast one.", mistake: "wind-cancels", work: ["16 / 5 = 3.2 hours"] },
        { value: 4, why: "4 hours is the way upstream alone, or a trip straight across and back. Here the way home of 8 km is still missing.", mistake: "left-out", work: ["8 / 2 = 4 hours"] },
        { value: 8, why: "You let the river hold the boat back on both ways. Downstream it helps.", mistake: "left-out", work: ["16 / 2 = 8 hours"] },
        { value: 2, why: "You used the 8 km/h of the way home for both ways. Upstream the boat makes only 2 km/h.", mistake: "left-out", work: ["16 / 8 = 2 hours"] },
        { value: 1, why: "That is the way downstream alone.", mistake: "left-out", work: ["8 / 8 = 1 hour"] },
      ],
      solution: ["Upstream the boat makes 5 − 3 = 2 km/h over the ground, so 8 km take 8 / 2 = 4 hours.", "Downstream it makes 5 + 3 = 8 km/h, so 8 km take 8 / 8 = 1 hour.", "Add the times: 4 + 1 = 5 hours."],
      sense: "Longer than the 3.2 hours on a lake. The river held the boat back for 4 hours and helped it for only 1.",
    },
    // At 60% of light speed clocks run slow by a factor of 1.25. A traveler's watch shows 4 hours.
    e2wysu: {
      idea: "slow-clocks", level: 1,
      typed: [
        { value: 3.2, why: "You divided. But the traveler's watch is the slow one, so your clocks must be further on, not behind.", mistake: "turned-around", work: ["4 / 1.25 = 3.2"] },
        { value: 4, why: "That would mean that the watch keeps your time. Every clock that flies past you is slow, not only a light clock.", mistake: "only-light-clocks", work: ["4 hours, as on the watch"] },
        { value: 6.4, why: "You used the 60% itself. The effect comes through the square and the root, and that is what the 1.25 already contains.", mistake: "no-square", work: ["4 × (1 + 0.6) = 6.4"] },
      ],
      solution: ["For you the traveler moves, so the traveler's watch runs slow and shows the smaller number.", "For each hour on the watch 1.25 hours pass for you.", "4 × 1.25 = 5 hours."],
      sense: "Check it with the root: √(1 − 0.36) = 0.8, and 0.8 of your 5 hours are the 4 on the watch.",
    },
    // Is it only light clocks that slow down?
    "193gvfc": {
      idea: "sealed-train", level: 2, options: [{ mistake: "only-light-clocks" }, null, { mistake: "only-light-clocks" }],
      solution: ["Put a wristwatch and a plant beside the light clock in a closed ship.", "At rest they all keep step. If they fell out of step in flight, the crew would see it and know that they are moving.", "Nothing inside can tell them that. So they keep step in flight too.", "The light clock is slow for you by γ, and so everything else on board is slow by γ."],
      sense: "It has been tested with muons, with atomic clocks on airplanes, and with satellites. Each one was slow by just the factor that belongs to its speed.",
    },
    // A rocket is 100 m long for its crew. It passes you at 80% of light speed.
    lznqrz: {
      idea: "short-rulers", level: 1,
      typed: [
        { value: 166.7, why: "You divided by the root. But the crew, who ride along, find the largest length. Everybody else finds less.", mistake: "turned-around", work: ["100 / 0.6 = 166.7 m"] },
        { value: 100, why: "That is the crew's own length. Someone it flies past finds another one.", mistake: "newton-forever", work: ["the same 100 m"] },
        { value: 20, why: "You took off the 80% itself. It has to go through the square and the root, and that gives the 0.6.", mistake: "no-square", work: ["100 × (1 − 0.8) = 20 m"] },
        { value: 36, why: "0.36 is 1 − v²/c². It still stands under the root, and the root of it is 0.6.", mistake: "no-square", work: ["100 × 0.36 = 36 m"] },
      ],
      solution: ["The crew are at rest compared with the rocket, so the 100 m are its full length.", "For you it moves lengthwise. Then only the share √(1 − v²/c²) = 0.6 is left.", "100 × 0.6 = 60 m."],
      sense: "The width stays as it is. And for the crew it is your meter sticks that are only 60 cm long.",
    },
    // A ship passes the Earth at a steady 60% of light speed. What does the crew find about our clocks?
    fnbnq4: {
      idea: "whose-now", level: 2, options: [null, { mistake: "truly-at-rest" }, { mistake: "truly-at-rest" }],
      solution: ["Sit in the ship. It is quiet and nothing moves. Outside, the Earth flies past at 60% of light speed.", "The same laws hold for the crew as for us. One of them says that clocks that fly past run slow, by γ = 1.25.", "So the crew finds our clocks slow, by the same factor.", "Both can be right, because the clocks are side by side only once. For a second look one needs a now in a distant place, and there the two sides disagree."],
      sense: "If only one side found the other slow, we would know who truly moves. Nothing in nature tells that.",
    },
    // Two flashes happen at the same moment for you. For someone flying past, were they at the same moment?
    "1ij7v93": {
      idea: "whose-now", level: 1, options: [{ mistake: "one-true-now" }, { mistake: "one-true-now" }, null],
      solution: ["For the flyer the time of an event is T = γ (t − v x/c²). It depends on your t and also on the place x along the flight.", "Your two flashes have the same t. If they also have the same x, their T is the same.", "If one was farther along the direction of flight, its x is larger and its T smaller. For the flyer it came first."],
      sense: "The lamp in the carriage is the same story: the passengers find both doors open together, and people on the platform do not.",
    },
    // Test the new rule on light. At what time T does this happen for the crew?
    "1lgs495": {
      idea: "new-rule", level: 2,
      typed: [
        { value: 6.25, why: "You left out the place. The rock is 5 light-seconds along the flight, and clocks farther forward are behind.", mistake: "left-out", work: ["1.25 × 5 = 6.25"] },
        { value: 2, why: "2 is only the bracket. The stretch γ is still missing.", mistake: "stopped-early", work: ["5 − 0.6 × 5 = 2"] },
        { value: 10, why: "You added the piece with the place. It has to be taken off.", mistake: "lost-sign", work: ["1.25 × (5 + 3) = 10"] },
        { value: 4, why: "That would be right for a clock at the ship's tail. This happens at the rock, 5 light-seconds away.", mistake: "mixed-sides", work: ["5 / 1.25 = 4"] },
        { value: 1.6, why: "You divided by γ. In the rule for T the stretch multiplies.", mistake: "turned-around", work: ["(5 − 3) / 1.25 = 1.6"] },
      ],
      solution: ["The event for you: x = 5 light-seconds, t = 5 seconds.", "The piece to take off is v x/c² = 0.6 × 5 = 3.", "The bracket is 5 − 3 = 2, and the stretch makes it 1.25 × 2 = 2.5 seconds.", "The place is X = 1.25 × (5 − 0.6 × 5) = 2.5 light-seconds. So for the crew too the light went at c."],
      sense: "c² t² − x² is 25 − 25 = 0 for you and 6.25 − 6.25 = 0 for the crew. For light it is always zero.",
    },
    // A full phone battery holds 45,000 J more than an empty one. How much more mass, in billionths of a gram?
    cwdgm3: {
      idea: "heavy-energy", level: 2,
      typed: [
        { value: 0, why: "No atom was added when it was charged, that is true. But energy was, and energy has mass.", mistake: "atoms-count", work: ["the same atoms, so 0"] },
        { value: 0.0005, why: "The result 5 × 10⁻¹³ is in kilograms. You read it as grams.", mistake: "lost-unit", work: ["5 × 10⁻¹³ g = 0.0005 billionths of a gram"] },
        { value: 500, why: "Three zeros too many. A kilogram has a thousand grams, not a million.", mistake: "lost-unit", work: ["5 × 10⁻¹³ kg taken as 5 × 10⁻⁷ g"] },
        { value: 1.5e8, why: "You divided by c instead of c².", mistake: "no-square", work: ["45,000 / (3 × 10⁸) = 1.5 × 10⁻⁴ kg"] },
      ],
      solution: ["Energy has mass: m = E/c².", "45,000 / (9 × 10¹⁶) = 5 × 10⁻¹³ kg.", "A kilogram is 1,000 grams, so that is 5 × 10⁻¹⁰ g.", "A billionth of a gram is 10⁻⁹ g. So it is 0.5 of them."],
      sense: "The smallest grain of dust that you can see on the screen weighs about a hundred times more.",
    },
    // A strong sealed box holds air and a burning candle. What does a perfect scale say?
    "1d9lina": {
      idea: "heavy-energy", level: 1, options: [{ mistake: "atoms-count" }, null, { mistake: "left-out" }],
      solution: ["Draw a line around the box. No atom crossed it.", "But heat did. While the box cooled, energy went out through the walls.", "Energy has mass, E/c². So the box has become lighter by the heat that left, divided by c².", "Inside, the atoms are now bound more tightly than before, with less energy. That is where the heat came from."],
      sense: "As long as the box was still hot, with all the heat inside, the scale would have shown no change at all.",
    },
  },
};
