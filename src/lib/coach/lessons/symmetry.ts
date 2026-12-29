/** The coach for "Symmetry in the laws". See README.md in the folder above. */
import { area, fromCases, slope, solve, type Case } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import type { Random } from "../random";
import { capital, G_EARTH as g, many, num, PEOPLE, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "feel-the-move", habit: "everyday", name: "Thought you can feel speed or place",
    thinking: "Whenever you've traveled anywhere, you've noticed it, because the seat pushed, the road rattled or the wind blew. So it seems that being somewhere else, or moving fast, has to show up somehow.",
    why: [
      "What you actually noticed was starting, braking, bumps and curves, and those are all changes of velocity. Now think of an airplane in calm air at 900 km/h. You pour water and it goes straight into the cup. You drop a coin and it lands at your feet.",
      "Right now you're racing around the Sun at 30 km/s, more than a hundred times as fast as that airplane, and you only know it because somebody told you.",
    ],
    fix: "Ask what the change does to the distances and to the changes of velocity inside the room. A new place or a steady speed doesn't touch either of them.",
    always: "You can't feel place or steady speed, only a change of velocity.",
  },
  {
    id: "all-is-relative", habit: "limits", name: "Stretched a rule too far",
    thinking: "Place doesn't matter, direction doesn't matter, speed doesn't matter, names are only an agreement, a lopsided result is only chance. Each of these was right where you met it. After a while a sentence like that sounds as if it's true everywhere, and it's easy to stop checking the case in front of you.",
    why: [
      "Sit in an office chair with your eyes shut and let someone spin you. You know it at once, because your arms are pulled outward, and you didn't have to look at anything.",
      "Or think about size. A mouse can survive a fall from a roof and a horse can't. If size didn't matter, they'd do equally well. Every rule comes with conditions, and nature says yes to some changes and no to others.",
    ],
    fix: "Before you borrow a rule from another case, ask what it needed there. Then look for one thing here that would come out differently: water in a bucket, the load on a bone, a storm that always turns the same way.",
    always: "Borrowing a rule from another case? Check that its conditions hold here.",
  },
  {
    id: "grows-alike", habit: "scaling", name: "Let everything grow at the same rate",
    thinking: "Twice as big sounds like twice as much of everything: twice the height, twice the weight, twice the strength. For a longer rope or a longer road, that's even right.",
    why: [
      "Build a cube with two sugar cubes along each edge and count them. There are 8, not 2 and not 4, so it weighs 8 times as much. But it covers only 4 squares of the table.",
      "So 8 times the weight presses on 4 times the area, and every square carries double. With 3 along each edge, it's 27 cubes on 9 squares, and every square carries triple.",
    ],
    fix: "First ask whether the thing goes with a length, an area or a volume. Then multiply by the size once, twice or three times.",
    always: "Length once, area twice, volume three times.",
  },
  {
    id: "laws-have-arrow", habit: "cause", name: "Blamed the laws for the one-way world",
    thinking: "You've never seen a broken cup jump back together, so it feels as if some law must forbid it. It's natural to look for a force that only works in one direction of time.",
    why: [
      "Film two billiard balls that hit and bounce apart, and run the film backward. Nobody can tell which version is the real one. The same goes for two atoms that collide.",
      "Now shake a box with 5 red balls on the left and 5 blue ones on the right. They mix, though no law stops them from sorting themselves out again. With 10 balls you might even see it happen one day. With as many as there are atoms in an egg, you never will.",
    ],
    fix: "Ask how many parts are involved. With one or two, the backward film is fine. With a huge number, it would take teamwork that never happens by chance.",
    always: "One collision can run both ways. A crowd can't, because of the odds.",
  },
  {
    id: "wrong-partner", habit: "names", name: "Mixed up which goes with which",
    thinking: "Place, direction, time and steady speed all come up together, and each has its own partner. They sound so much alike that it's easy to match a true statement with the wrong neighbor.",
    why: [
      "You can test each pair by breaking it. If gravity were weaker on Mondays, a water mill could give you energy for nothing. So a law that changes with time ruins the conservation of energy.",
      "Make one place special, say with a wall in the middle of the ice, and a puck that hits it doesn't keep its momentum. Make one direction special, the way the Earth's magnetism does for a compass needle, and the needle starts turning, so it doesn't keep its angular momentum.",
    ],
    fix: "Ask how you'd break the symmetry, and what would stop adding up if you did.",
    always: "Shift gives momentum, turn gives angular momentum, waiting gives energy.",
  },
  {
    id: "one-side-only", habit: "part", name: "Counted only one side",
    thinking: "You worked out one half of the story correctly, and it looks like a complete answer. But there was a second half, such as what was paid, or what the partner gets.",
    why: [
      "If you buy a bicycle for 90 and sell it for 100, you haven't earned 100. A gain always involves two numbers, and what counts is the difference between them.",
      "Two things that push each other work the same way. What one gains is only half the story, because the other loses exactly as much. You need both to see that nothing was made.",
    ],
    fix: "Make a little table with two rows, in and out, or first and second. Fill in both before you answer.",
    always: "Fill in both rows, then compare them.",
  },
  {
    id: "two-kinds-mixed", habit: "picture", name: "Mixed up the two kinds of arrows",
    thinking: "A push, a velocity, a spin and a magnetic field are all drawn as arrows, so they look like the same kind of thing. It's natural to use one mirror rule for all of them.",
    why: [
      "Lay a mirror on the table and spin a coin on its edge on top of it. The image hangs upside down below, but it turns the same way. If the turning hasn't changed, then the arrow that stands for it can't have changed either. A pencil standing there would point the other way in the mirror.",
      "Now hold the mirror upright beside the spinning coin. This time the image turns the opposite way, so the spin arrow has to change, while a standing pencil looks just as it did.",
    ],
    fix: "First ask what the arrow stands for. Something that really moves or pulls that way reflects like a pencil. For something that turns, reflect the turning and then draw a new arrow.",
    always: "Ask whether it goes somewhere or goes around, and only then reflect it.",
  },
  {
    id: "one-flip-of-two", habit: "part", name: "Counted one swap and missed the other",
    thinking: "Something was reversed, so the result should come out reversed. That's good thinking when there's one swap. Here there are two of them, or there's a second one that should have come along and didn't.",
    why: [
      "Turn a left glove inside out and it fits your right hand. Do it again and it's a left glove once more. The second swap undoes the first.",
      "Minus signs do the same thing. One minus reverses the number and a second one brings it back. So what matters is how many swaps there were, not just that something was swapped.",
    ],
    fix: "List every swap between the start and the thing you can measure, and count them. If the number is even, nothing changes. If it's odd, the result is reversed.",
    always: "Count the swaps, because two of them cancel and one doesn't.",
  },
  {
    id: "agreement-as-fact", habit: "names", name: "Took an agreement for a fact of nature",
    thinking: "Everybody you know calls the same hand “right” and the same end of a needle “north.” When everyone shares a word, it starts to feel like part of the world itself.",
    why: [
      "Try explaining “right” over the phone to someone who has never heard the word, without using “left,” “clockwise” or “north.” Sooner or later you'll want to say “look at this thing here.” A picture doesn't help, because they might print it the wrong way around and never know.",
      "And “north” is just the end of the needle that somebody painted. In a mirror-image needle the painted end swings the other way, and it works just as well.",
    ],
    fix: "For every word you use, ask whether they could find it out by an experiment or whether it's something we agreed on. Only an experiment can carry the message.",
    always: "Ask who decided this, nature or us?",
  },
  {
    id: "added-not-multiplied", habit: "adding", name: "Added where you have to multiply",
    thinking: "Several things come together, and with most things we count, together means adding. So you added them, or you went with whichever kind there was more of.",
    why: [
      "Think of a light with a switch. Flip it once and it changes, and flip it again and it's back. After three flips it has changed, but not three times as much. All that counts is whether the number of flips is even or odd.",
      "Signs work like that too: (−1) × (−1) = +1. A mirror acts on all the parts at once, and each part contributes its own factor.",
    ],
    fix: "Ask what each part does. Does it put something on top, or does it change what's already there by a factor? Factors get multiplied.",
    always: "Multiply factors, and ask whether the number of minus signs is even or odd.",
  },
  {
    id: "pieces-inside", habit: "picture", name: "Thought the pieces were inside before",
    thinking: "When a toy breaks, you find the parts it was built from. So it makes sense that a particle breaking up should always give the same pieces, and that they should weigh as much as it did.",
    why: [
      "But a particle isn't a bag of parts. The pions are made out of energy at the moment of the decay. The same K meson can give two of them, or three, or something else entirely, each with its own chance.",
      "What has to come out right is the total energy. The mass of a K meson is worth about 494 MeV, and a pion takes about 140. Two pions use up 280, and the rest becomes their motion. Three use up 420, which leaves less for motion.",
    ],
    fix: "Don't ask what was inside. Ask what the conservation laws allow: energy, momentum, charge and sometimes parity.",
    always: "The pieces of a decay are made, not let out, so check the laws.",
  },
  {
    id: "result-shows-law", habit: "cause", name: "Read the law off one result",
    thinking: "Something came out lopsided, or against the rule, and the laws of nature look like the obvious place to find the cause. When only one kind is around, the other kind seems forbidden.",
    why: [
      "Toss a coin once and it shows heads. That doesn't mean coins prefer heads, because it had to show something. It takes many fresh tosses to find out.",
      "In some countries everybody drives on the left, and no law of nature is behind it. Somebody started, and the others followed because copying is easier than changing. In other countries it went the other way.",
    ],
    fix: "Ask two questions. Did it have to come out some way or other? And is every new case a fresh start, or a copy of an old one?",
    always: "One lopsided result proves nothing. Try many fresh starts.",
  },
  {
    id: "mirror-must-hold", habit: "everyday", name: "Was sure the mirror always works",
    thinking: "Nothing you see in a mirror looks impossible. You could build a mirrored kitchen, a mirrored clock or a mirrored car, and they'd all work. So it seems only natural that this holds for everything.",
    why: [
      "It does hold for everything you can touch, because only gravity and electricity are at work there. Nearly all physicists were just as sure, up to 1956. Then Wu lined up cobalt nuclei and looked, and more electrons went to one side.",
      "When something seems beyond doubt, it may only be that it has always worked so far. Nobody had ever tried the mirror with the weak force.",
    ],
    fix: "Ask which force is at work. The mirror holds for gravity, electricity and the strong force, but not for the weak force.",
    always: "Mirror question? First ask whether the weak force is in it.",
  },
  {
    id: "wrong-base", habit: "reading", name: "Compared with the wrong number",
    thinking: "You had the right two numbers and combined them in a way that also gives a sensible-looking result. “How many times,” “how much more” and “what percent” sound nearly the same.",
    why: [
      "Take one shirt that costs 40 and another that costs 50. The second costs 1.25 times as much, or 10 more, or 25% more. Those are three true answers to three different questions.",
      "Turn it around, and the first shirt costs 0.8 times as much as the second. The number you divide by is the one you're comparing with.",
    ],
    fix: "Say the question in this form: this one, compared with that one. Then divide by “that one.”",
    always: "Divide by whatever comes after “than” or the last “as.”",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "You worked something out and it came out well, so it felt like the end. But it was a number along the way, not the one the question wanted.",
    why: [
      "This happens most when the first step was the hard one, because the relief of getting it feels like being finished.",
      "The unit or the size often gives it away. A person who's 21 cm tall can't be the answer, and neither can a neutron that's more than twice as heavy as a proton.",
    ],
    fix: "When you have a number, read the last sentence of the question again and say out loud what your number means.",
    always: "Read the last sentence once more before you answer.",
  },
  {
    id: "anti-everything", habit: "names", name: "Reversed everything for antimatter",
    thinking: "The name says “anti,” so it sounds as if everything should be the opposite: the charge, the mass, the way it falls, the light it gives off. Movies help that picture along.",
    why: [
      "The positron was discovered by the track it left. In a magnetic field it curved the opposite way from an electron, and by just as much. So its charge is opposite, but its mass is the same.",
      "In 2023, atoms of anti-hydrogen were released from a trap at CERN, and they fell down. Their light also has the same colors as the light of hydrogen, as closely as anyone can measure.",
    ],
    fix: "Reverse the charge, and the hand that the weak force prefers. Leave the mass, gravity and the inner workings alone.",
    always: "Opposite charge, same mass, and it falls down too.",
  },
];

type Maker = (r: Random, level: 1 | 2 | 3) => Made | null;
/** Mostly situations, and now and then a calculation: `share` says how often at each level. */
const mix = (share: [number, number, number], numbers: Maker, situations: Maker): Maker => (r, level) => (r.chance(share[level - 1]) ? numbers : situations)(r, level);

/** A crash seen from a train: every velocity is smaller by the speed of the train, and no change of velocity is any different. */
function crashFromTrain(who: string, u: number, v: number, w: number): Case {
  const a = num(u - w), b = num(v - w);
  return {
    question: `Two carts collide on a track beside the railway. Seen from the ground, the first cart goes from ${u} m/s forward to ${-v} m/s backward. ${who} watches from a train gliding forward at ${w} m/s, alongside the track. Counting forward as plus, what does ${who} find for this cart?`,
    right: [`From ${a} to ${b} m/s, and the same force as on the ground`, `Both velocities are ${w} m/s less, so the change is ${num(v - u)} m/s for both observers.`],
    wrong: [[`From ${a} to ${b} m/s, and a weaker force than on the ground`, "A force shows up in the change of velocity, and that's the same for both of them. The gliding of the train doesn't come into it.", "feel-the-move"], [`From ${a} to ${num(v)} m/s, and so a weaker force than on the ground`, `You subtracted the train's ${w} m/s before the crash but not after it. The train is still gliding.`, "one-side-only"]],
    solution: [`Seen from the train, everything outside has ${w} m/s less forward speed.`, `Before the crash that makes ${u} − ${w} = ${a} m/s, and after it −${-v} − ${w} = ${b} m/s.`, `The change is ${num(v - u)} m/s, just as it is for someone on the ground: −${-v} − ${u} = ${num(v - u)}.`, "The crash takes the same time for both, so both find the same force. Newton's law works in the train just as it does outside."],
    sense: "That's why you could run a crash test on a road or in a moving train and get the same damage.",
    because: "The force depends on how far the carts' bumpers are squeezed, and watching from a train window doesn't change a distance.",
  };
}
function spinRoom(r: Random): Made {
  const R = r.pick([3, 4, 5, 6, 8, 10]), T = r.pick([4, 5, 6, 8, 10, 12, 15, 20]), v = (2 * Math.PI * R) / T, push = (v * v) / R;
  return {
    question: `A round room in space, ${R} m from its center to the wall, turns once every ${T} seconds. The people inside can tell it's turning, because the wall presses against their backs. How many newtons is that for each kilogram?`,
    right: { value: push, why: `The wall moves at 2π × ${R} / ${T} = ${num(v, 4)} m/s, and v² / r is ${num(push)} m/s². That takes ${num(push)} N for each kilogram.` },
    wrong: [
      { value: v, why: `${num(v)} m/s is the speed of the wall. Speed alone doesn't press on anybody. What does is the constant change of direction, and that's v² / r.`, mistake: "stopped-early", work: [`2π × ${R} / ${T} = ${num(v)} m/s`] },
      { value: v / R, why: "The square is missing. At twice the speed, the velocity is twice as large and also swings around twice as fast, so the speed counts twice.", mistake: "grows-alike", work: [`${num(v, 4)} / ${R} = ${num(v / R)}`] },
      { value: v * v, why: `That's v². You still have to divide it by the radius of ${R} m.`, mistake: "stopped-early", work: [`${num(v, 4)}² = ${num(v * v)}`] },
    ],
    typed: { unit: "N", hint: "Start with the speed of the wall, which goes once around, 2π r, in the time of one turn. The acceleration in a circle is v² / r." },
    solution: ["Steady turning isn't a symmetry, because every part of the wall keeps changing its velocity.", `The wall goes around 2π × ${R} = ${num(2 * Math.PI * R)} m in ${T} seconds, so v = ${num(v, 4)} m/s.`, `The acceleration toward the center is v² / r = ${num(v * v, 4)} / ${R} = ${num(push)} m/s².`, `So the wall has to push with ${num(push)} N on each kilogram.`],
    sense: `On Earth it would be 9.8 N, so this is ${num((push / g) * 100, 2)}% of your usual weight. If the same room glided at 30 km/s without turning, you'd feel nothing at all.`,
    proof: () => { const x = (t: number) => R * Math.cos((2 * Math.PI * t) / T), h = T / 1000; return (2 * x(0) - x(h) - x(-h)) / (h * h); },
  };
}

const HYDROGEN = 21.1;
/** Lengths told in waves of hydrogen, as on the plate of Pioneer 10. */
function inWaves(r: Random): Made {
  const [thing, long, waves] = r.pick([["child", "tall", [5, 6]], ["door", "high", [9, 10]], ["bicycle", "long", [8, 9]], ["table", "long", [6, 7, 11]], ["small car", "long", [17, 18, 19]], ["city bus", "long", [52, 57]], ["bed", "long", [9, 10]], ["horse", "long", [11, 12]], ["rowing boat", "long", [15, 20, 25]], ["dolphin", "long", [12, 13, 14]], ["giraffe", "tall", [22, 24]], ["flagpole", "high", [38, 40, 45]]] as const);
  const n = r.pick(waves), cm = n * HYDROGEN;
  if (r.chance(0.35)) {
    const size = round(cm, 2), count = size / HYDROGEN;
    return {
      question: `You want to tell strangers on a distant planet how ${long} a ${thing} is: ${num(size)} cm. They don't know our centimeters, but they know the radio waves of hydrogen, each 21.1 cm long. How many of these waves is that?`,
      right: { value: count, why: `${num(size)} / 21.1 = ${num(count, 4)}, and the strangers can measure the wave themselves.` },
      wrong: [
        { value: HYDROGEN / size, why: "That's what fraction of the whole length one wave makes up. You divided the wrong way around.", mistake: "wrong-base", work: [`21.1 / ${num(size)} = ${num(HYDROGEN / size)}`] },
        { value: size * HYDROGEN, why: "You multiplied. But each wave covers 21.1 cm, so there have to be fewer waves than centimeters.", mistake: "wrong-base", work: [`${num(size)} × 21.1 = ${num(size * HYDROGEN)}`] },
      ],
      typed: { unit: "waves", hint: "How many pieces of 21.1 cm fit into the whole length?" },
      solution: ["All hydrogen atoms send out radio waves of the same length, here and in the farthest galaxy, so the wave is a ruler that everybody owns.", `Ask how many of them fit into ${num(size)} cm: ${num(size)} / 21.1 = ${num(count, 4)} waves.`],
      sense: `As a rough check, call one wave 20 cm. Then ${Math.round(count)} waves are about ${Math.round(count) * 20} cm, which fits.`,
      proof: () => { let left = size, k = 0; for (; left >= HYDROGEN; k++) left -= HYDROGEN; return k + left / HYDROGEN; },
    };
  }
  return {
    question: `A message from the stars shows a picture of something like a ${thing}. Beside it are the number ${n} and a drawing of a hydrogen atom sending out a wave, which is 21.1 cm long everywhere. How ${long} is the thing in the picture, in centimeters?`,
    right: { value: cm, why: `The number counts waves, so it's ${n} × 21.1 = ${num(cm)} cm.` },
    wrong: [
      { value: n + HYDROGEN, why: "You added a count to a length. Each wave is 21.1 cm long, so you need 21.1 that many times.", mistake: "added-not-multiplied", work: [`${n} + 21.1 = ${num(n + HYDROGEN)}`] },
      { value: HYDROGEN, why: `That's one wave, and the picture says there are ${n} of them.`, mistake: "stopped-early", work: ["1 wave = 21.1 cm"] },
      { value: HYDROGEN / n, why: "You divided. That would be right if the thing were only a small part of one wave.", mistake: "wrong-base", work: [`21.1 / ${n} = ${num(HYDROGEN / n)} cm`] },
    ],
    typed: { unit: "cm", hint: `The ${n} counts waves, and each of them is 21.1 cm long.` },
    solution: ["Strangers can't know our meter. But hydrogen is the same everywhere, and its wave is always 21.1 cm long.", `So the thing is as ${long} as ${n} waves laid end to end.`, `${n} × 21.1 = ${num(cm)} cm.`],
    sense: `That's ${num(round(cm / 100, 3))} m, which you can compare with a real one.`,
    proof: () => { let sum = 0; for (let i = 0; i < n; i++) sum += HYDROGEN; return sum; },
  };
}

/** Something made n times as large in every direction. */
function grown(r: Random): Made {
  const n = r.pick([1.5, 2, 2.5, 3, 4, 5, 6, 8, 10, 12]), thing = r.pick(["wooden horse", "stone lion", "chocolate rabbit", "clay pot", "loaf of bread", "wax candle", "snowman", "glass marble", "statue of a cat", "block of cheese"]);
  const [ask, power, text] = r.pick([
    ["How many times as heavy is the large one?", 3, "Weight goes with the volume"], ["How many times as many atoms are in the large one?", 3, "The number of atoms goes with the volume, because the atoms themselves don't grow"],
    ["How many times as much foil would it take to wrap the large one?", 2, "Foil covers the surface, and a surface is an area"], ["You cut a slice straight through the middle of each. How many times as large is the slice of the large one?", 2, "A slice is an area"],
    ["Each of them stands on its base. How many times the load does each square centimeter of ground carry under the large one?", 1, "The weight goes with the volume and the base is an area, so one factor of the size is left over"],
  ] as const);
  const value = n ** power, by = (k: number) => Array.from({ length: k }, () => num(n)).join(" × "), sayWrong = (k: number) => (k === 1 ? "That's how lengths grow." : k === 2 ? "That's how areas grow." : "That's how weights and volumes grow.");
  return {
    question: `Someone copies a ${thing} in the same material, but ${num(n)} times as long, ${num(n)} times as wide and ${num(n)} times as high. ${ask}`,
    right: { value, why: `${text}: ${power === 1 ? `${by(3)} times the weight on ${by(2)} times the ground leaves ${num(n)}` : `${by(power)} = ${num(value)}`}.` },
    wrong: [
      ...[1, 2, 3].filter((k) => k !== power).map((k) => ({ value: n ** k, why: `${sayWrong(k)} ${text}.`, mistake: "grows-alike", work: [k === 1 ? `${num(n)} times as long, so ${num(n)} times as much` : `${by(k)} = ${num(n ** k)}`] })),
      ...(power > 1 ? [{ value: n * power, why: `You added ${num(n)} to itself. But each direction multiplies what the others have already made.`, mistake: "added-not-multiplied", work: [`${power === 2 ? `${num(n)} + ${num(n)}` : `${num(n)} + ${num(n)} + ${num(n)}`} = ${num(n * power)}`] }] : []),
    ],
    typed: { unit: "times", hint: "Is it a length, an area or a volume that counts here? Try it with sugar cubes for a size of 2." },
    solution: power === 1
      ? [`The weight goes with the volume, so it's ${by(3)} = ${num(n ** 3)} times as much.`, `The base is an area, so it covers ${by(2)} = ${num(n * n)} times as much ground.`, `Each square centimeter then carries ${num(n ** 3)} / ${num(n * n)} = ${num(n)} times the load.`]
      : [`${text}.`, `Every direction contributes a factor of ${num(n)}, and there are ${power === 2 ? "two" : "three"} directions that count: ${by(power)} = ${num(value)}.`],
    sense: `For a size of 2, sugar cubes give ${power === 1 ? "8 cubes on 4 squares, so 2 on each" : power === 2 ? "4 squares" : "8 cubes"}. ${power === 1 ? "The load grows with the size, so at some size the thing breaks." : n === 2 ? "That's the case here." : `For ${num(n)} it has to be ${n > 2 ? "more" : "less"}.`}`,
    proof: () => (power === 3 ? area(() => area(() => n, 0, n, 50), 0, n, 50) : power === 2 ? area(() => n, 0, n) : solve((load) => load * area(() => n, 0, n, 50) - area(() => n * n, 0, n, 50), 0, 50)),
  };
}

/** How tall can a soft cube be? */
function jellyCube(r: Random): Made | null {
  const [what, density, low, high] = r.pick([["fruit jelly", 1050, 20, 100], ["soft cheese", 1000, 15, 80], ["wet sand", 1900, 25, 150], ["whipped cream", 400, 6, 20], ["fresh clay", 1700, 40, 150], ["bread dough", 700, 6, 20]] as const), h = r.pick([2, 3, 4, 5, 10]), k = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15]);
  const press = round((density * 9.8 * h) / 100, 2), hold = press * k, tall = h * k;
  if (tall < low || tall > high) return null;
  return {
    question: `A cube of ${what} ${h} cm tall presses on the plate with ${num(press)} N on each square meter. The ${what} gives way when the load at the bottom reaches ${num(hold)} N on each square meter. What's the tallest cube of it that can stand, in centimeters?`,
    right: { value: tall, why: `The load on each square grows in step with the height. ${num(hold)} / ${num(press)} = ${k}, so the cube can be ${k} × ${h} = ${tall} cm tall.` },
    wrong: [
      { value: k, why: `${k} is how many times as tall it can be. The small cube is ${h} cm tall, so you still have to multiply.`, mistake: "stopped-early", work: [`${num(hold)} / ${num(press)} = ${k}`] },
      { value: h * Math.cbrt(k), why: "You took the cube root, as you would for a weight. But here the weight is spread over an area that has grown too, so only one factor of the size is left.", mistake: "grows-alike", work: [`cube root of ${k} = ${num(Math.cbrt(k))}`, `${h} × ${num(Math.cbrt(k))} = ${num(h * Math.cbrt(k))} cm`] },
      { value: h * Math.sqrt(k), why: "You took the square root, as you would for an area. The load on each square goes with the height itself, not with its square.", mistake: "grows-alike", work: [`√${k} = ${num(Math.sqrt(k))}`, `${h} × ${num(Math.sqrt(k))} = ${num(h * Math.sqrt(k))} cm`] },
    ],
    typed: { unit: "cm", hint: "Picture the column that stands on one square centimeter of the bottom. How does its weight grow when the cube grows?" },
    solution: ["The weight of a cube grows as size × size × size, and the area of its bottom as size × size.", "So the load on each square grows with the size itself: twice as tall, twice the load.", `The ${what} can take ${num(hold)} / ${num(press)} = ${k} times the load that the ${h} cm cube puts on it.`, `So the cube can be ${k} times as tall: ${k} × ${h} = ${tall} cm.`],
    sense: "A larger one slumps under its own weight, even though its shape and material are the same.",
    proof: () => solve((cm) => (cm / h) * press - hold, 0.1, 10000),
  };
}

function thickerLegs(r: Random): Made {
  const [animal, mm] = r.pick([["mouse", [2, 2.5]], ["fox", [8, 10, 12]], ["cat", [8, 9, 10]], ["goat", [18, 20, 24]], ["deer", [22, 25, 30]], ["dog", [12, 15, 18]]] as const), d = r.pick(mm), n = r.pick([2, 2.5, 3, 4, 5, 6]), right = d * n ** 1.5;
  return {
    question: `The leg bones of a ${animal} are ${d} mm thick. Imagine a ${animal} that's ${n} times as large. How thick, in millimeters, do its leg bones have to be so that each square millimeter of bone carries no more than before?`,
    right: { value: right, why: `The weight is ${num(n ** 3)} times as much, so the slice through the bone has to be ${num(n ** 3)} times as large. That makes the bone √${num(n ** 3)} = ${num(n ** 1.5)} times as thick, and ${num(n ** 1.5)} × ${d} = ${num(right)} mm.` },
    wrong: [
      { value: d * n, why: `With ${num(n * d)} mm, the bones would only keep their shape, and each square millimeter would carry ${n} times the load.`, mistake: "grows-alike", work: [`${d} × ${n} = ${num(d * n)} mm`] },
      { value: d * n ** 3, why: "It's the area of the slice that has to grow that much, not the thickness. The thickness counts twice in the area.", mistake: "stopped-early", work: [`${n} × ${n} × ${n} = ${num(n ** 3)}`, `${num(n ** 3)} × ${d} = ${num(d * n ** 3)} mm`] },
      { value: d * n * n, why: "That's how much an area grows when everything keeps its shape. But here the slice has to keep up with the weight.", mistake: "grows-alike", work: [`${n} × ${n} × ${d} = ${num(d * n * n)} mm`] },
    ],
    typed: { unit: "mm", hint: "First, how many times the weight is it? The slice through the bone has to grow just as much. Then ask what that means for the thickness." },
    solution: [`The weight goes with the volume, so it's ${n} × ${n} × ${n} = ${num(n ** 3)} times as much.`, `To keep the load on each square millimeter the same, the slice through the bone also has to be ${num(n ** 3)} times as large.`, `The area of a slice goes with thickness × thickness, so the thickness grows by √${num(n ** 3)} = ${num(n ** 1.5)}.`, `${num(n ** 1.5)} × ${d} = ${num(right)} mm.`],
    sense: `If everything kept its shape, it would be only ${num(n * d)} mm. That's why large animals have such heavy-looking legs.`,
    proof: () => solve((x) => (n ** 3 / (x * x)) * (d * d) - 1, d, d * 200),
  };
}

const ANIMALS = [["mouse", 0.025], ["rat", 0.3], ["rabbit", 2], ["cat", 4], ["fox", 6], ["dog", 30], ["goat", 50], ["lion", 190], ["horse", 500], ["bison", 800], ["elephant", 5000]] as const;
/** Two real animals: from their masses to their sizes and bones. */
function twoAnimals(r: Random): Made | null {
  const [a, b] = r.some([...ANIMALS.keys()], 2).sort((x, y) => x - y), [little, m] = ANIMALS[a], [large, M] = ANIMALS[b], ratio = M / m;
  if (ratio < 7) return null;
  const n = Math.cbrt(ratio), kind = r.int(0, 1), head = `A ${little} has a mass of ${num(m)} kg and ${/^[aeiou]/.test(large) ? "an" : "a"} ${large} one of ${num(M)} kg.`;
  if (kind === 0) return {
    question: `${head} Suppose they had the same shape, just in two sizes. How many times the load would each square millimeter of bone carry in the ${large}?`,
    right: { value: n, why: `The load on each square goes with the size, and the size is the cube root of the ratio of the masses. For ${num(ratio)} that's ${num(n)}.` },
    wrong: [
      { value: ratio, why: `The weight is ${num(ratio)} times as much, but it also rests on thicker bones.`, mistake: "stopped-early", work: [`${num(M)} / ${num(m)} = ${num(ratio)}`] },
      { value: Math.sqrt(ratio), why: "You took the square root. The mass goes with size × size × size, so you need the cube root.", mistake: "grows-alike", work: [`√${num(ratio)} = ${num(Math.sqrt(ratio))}`] },
      { value: n * n, why: `That's how many times as large the slice through a bone is. The load is the weight divided by that.`, mistake: "stopped-early", work: [`cube root of ${num(ratio)} = ${num(n, 4)}`, `${num(n, 4)}² = ${num(n * n)}`] },
    ],
    typed: { unit: "times", hint: "First find how many times as long everything is. Its third power is the ratio of the masses." },
    solution: [`The ratio of the masses is ${num(M)} / ${num(m)} = ${num(ratio)}.`, `With the same shape, the mass goes with size × size × size. So the size is the cube root, ${num(n)} times.`, `The bones are ${num(n, 4)}² = ${num(n * n)} times as strong, and they carry ${num(ratio)} times the weight.`, `So each square millimeter carries ${num(ratio)} / ${num(n * n)} = ${num(n)} times as much.`],
    sense: `Bone can take several times the load of standing still, but the ${large} also has to run. That's why real large animals aren't built like small ones.`,
    proof: () => { const size = solve((x) => x * x * x * m - M, 1, 1000); return M / m / (size * size); },
  };
  return {
    question: `${head} Suppose the leg bones of both carry the same load on each square millimeter. How many times as thick are the bones of the ${large}?`,
    right: { value: Math.sqrt(ratio), why: `The slice has to be ${num(ratio)} times as large, and its area goes with the square of the thickness, so the bones are √${num(ratio)} = ${num(Math.sqrt(ratio))} times as thick.` },
    wrong: [
      { value: n, why: `That's how many times as long the bones are. If they were only that much thicker, each square millimeter would carry ${num(n)} times the load.`, mistake: "grows-alike", work: [`cube root of ${num(ratio)} = ${num(n)}`] },
      { value: ratio, why: "The area of the slice has to be that many times as large, and the thickness counts twice in it.", mistake: "stopped-early", work: [`${num(M)} / ${num(m)} = ${num(ratio)}`] },
      { value: n * n, why: "That's how a slice grows when everything keeps its shape. Here it has to keep up with the weight instead.", mistake: "grows-alike", work: [`cube root of ${num(ratio)} = ${num(n, 4)}`, `${num(n, 4)}² = ${num(n * n)}`] },
    ],
    typed: { unit: "times", hint: "You don't need the size of the animals at all. How much more does the slice through the bone have to carry?" },
    solution: [`The ${large} weighs ${num(M)} / ${num(m)} = ${num(ratio)} times as much.`, `To keep the load on each square millimeter the same, the slice through its bones has to be ${num(ratio)} times as large.`, `The area of a slice goes with thickness × thickness, so the bones are √${num(ratio)} = ${num(Math.sqrt(ratio))} times as thick.`],
    sense: `The animal is only about ${num(n, 2)} times as long, so its bones would be ${num(Math.sqrt(ratio) / n, 2)} times as thick for their length. Real large animals get by with less, because they keep their legs straighter, so the weight runs along the bone and doesn't bend it.`,
    proof: () => solve((t) => m * t * t - M, 1, 1e5),
  };
}

const DAYS = ["Mondays", "Tuesdays", "Wednesdays", "Thursdays", "Fridays", "Saturdays", "Sundays"];
/** A mill that lives on a law with a calendar. */
function mill(r: Random): Made {
  const weak = r.pick([7, 8, 8.5, 9, 9.5]), strong = 10, m = r.pick([20, 40, 50, 60, 80, 100, 200, 300, 500]), h = r.pick([4, 5, 8, 10, 12, 15, 20]), day = r.pick(DAYS), gain = m * h * (strong - weak);
  const stuff = r.pick(["water", "sand", "stone", "scrap iron"]), down = stuff === "water" ? "run down through a water mill" : "come back down on a rope that turns a mill";
  return {
    question: `Imagine that gravity pulled on each kilogram with ${num(weak)} N on ${day} and with ${strong} N on all other days. One ${day.slice(0, -1)} you lift ${m} kg of ${stuff} by ${h} m, and the next day you let it ${down}. Without friction, how many joules do you gain for nothing?`,
    right: { value: gain, why: `You pay ${m} × ${num(weak)} × ${h} = ${num(m * weak * h)} J and get back ${m} × ${strong} × ${h} = ${num(m * strong * h)} J.` },
    wrong: [
      { value: m * strong * h, why: `That's what you get back. But lifting it on ${day.slice(0, -1)} wasn't free.`, mistake: "one-side-only", work: [`${m} × ${strong} × ${h} = ${num(m * strong * h)} J`] },
      { value: m * weak * h, why: "That's what you paid. Now work out what comes back the next day.", mistake: "one-side-only", work: [`${m} × ${num(weak)} × ${h} = ${num(m * weak * h)} J`] },
      { value: m * (strong - weak), why: `That's how much stronger the pull is, in newtons. The energy is this force times the ${h} m.`, mistake: "stopped-early", work: [`${m} × ${num(strong - weak)} = ${num(m * (strong - weak))}`] },
      { value: m * h * (strong + weak), why: "You added what you paid to what you got back. To find a gain, you subtract.", mistake: "added-not-multiplied", work: [`${num(m * strong * h)} + ${num(m * weak * h)} = ${num(m * h * (strong + weak))} J`] },
    ],
    typed: { unit: "J", hint: "Energy is mass × pull on each kilogram × height. Work it out for both days." },
    solution: [`Lifting costs mass × pull × height, which is ${m} × ${num(weak)} × ${h} = ${num(m * weak * h)} J.`, `Coming back down, it gives you ${m} × ${strong} × ${h} = ${num(m * strong * h)} J.`, `The difference is ${num(m * strong * h)} − ${num(m * weak * h)} = ${num(gain)} J, out of nothing, week after week.`],
    sense: "Nobody has ever found a mill like this. If the laws are the same every day, it can't exist, and that's where the conservation of energy comes from.",
    proof: () => area(() => m * strong, 0, h) - area(() => m * weak, 0, h),
  };
}
/** The same trick with a spring or a balloon whose law depends on the date. */
function springMill(r: Random): Made {
  const soft = r.pick([200, 300, 400, 500, 600]), hard = soft + r.pick([50, 100, 150, 200]), x = r.pick([0.1, 0.2, 0.3, 0.4, 0.5]), day = r.pick(DAYS), who = r.pick(PEOPLE), gain = 0.5 * (hard - soft) * x * x;
  return {
    question: `Imagine a spring with a stiffness of ${soft} N/m on ${day} and ${hard} N/m on all other days. ${who} stretches it by ${x} m on a ${day.slice(0, -1)}, locks it, and lets it do work the day after. The energy in a spring is ½ k x². How many joules are gained for nothing?`,
    right: { value: gain, why: `Stretching it costs ½ × ${soft} × ${x}² = ${num(0.5 * soft * x * x)} J, and the next day ½ × ${hard} × ${x}² = ${num(0.5 * hard * x * x)} J come out.` },
    wrong: [
      { value: 0.5 * hard * x * x, why: "That's what comes out. You still have to subtract what went in the day before.", mistake: "one-side-only", work: [`½ × ${hard} × ${x}² = ${num(0.5 * hard * x * x)} J`] },
      { value: 0.5 * soft * x * x, why: "That's what it costs to stretch it. The gain is whatever comes out beyond that.", mistake: "one-side-only", work: [`½ × ${soft} × ${x}² = ${num(0.5 * soft * x * x)} J`] },
      { value: 0.5 * (hard - soft) * x, why: "The stretch counts twice, because pulling farther means a longer distance and also a stronger pull.", mistake: "grows-alike", work: [`½ × ${hard - soft} × ${x} = ${num(0.5 * (hard - soft) * x)} J`] },
    ],
    typed: { unit: "J", hint: "Work out ½ k x² with the stiffness of each day, and compare." },
    solution: [`On ${day.slice(0, -1)} the spring is soft, and stretching it costs ½ × ${soft} × ${x}² = ${num(0.5 * soft * x * x)} J.`, `The next day it's stiffer at the same stretch, so it now holds ½ × ${hard} × ${x}² = ${num(0.5 * hard * x * x)} J.`, `The gain is ${num(0.5 * hard * x * x)} − ${num(0.5 * soft * x * x)} = ${num(gain)} J.`],
    sense: "It isn't much, but it's free, and you could have it every week. A law with a calendar in it breaks the conservation of energy, whatever force it's about.",
    proof: () => area((s) => hard * s, 0, x) - area((s) => soft * s, 0, x),
  };
}
/** When the place does matter: how quickly the total momentum, or the total angular momentum, changes. */
function brokenShift(r: Random): Made {
  if (r.chance(0.5)) {
    const cm = r.pick([1, 2, 4, 5]), d = cm / 100, F = r.pick([5, 10, 15, 20, 25, 30, 40, 50, 60]), dU = F * d, way = r.pick(["right", "left"]);
    return {
      question: `Two particles pull on each other near a big magnet. If you shift both together by ${cm} cm to the ${way}, their stored energy falls by ${num(dU)} J, so here the place does matter. How much momentum toward the ${way} do the two gain together each second at this place?`,
      right: { value: F, why: `Energy per step is force, so it's ${num(dU)} J / ${d} m = ${num(F)} N in all, and force is momentum per second.` },
      wrong: [
        { value: dU / cm, why: `You divided by ${cm}, the number of centimeters. A joule is a newton times a meter, so the step has to be in meters.`, mistake: "wrong-base", work: [`${num(dU)} / ${cm} = ${num(dU / cm)}`] },
        { value: dU * d, why: "You multiplied. Work is force times step, so to get the force you have to divide by the step.", mistake: "wrong-base", work: [`${num(dU)} × ${d} = ${num(dU * d)}`] },
        { value: dU, why: "That's the energy. You also need to use how far the pair moved to release it.", mistake: "stopped-early", work: [`${num(dU)} J`] },
        { value: F / 2, why: "You split the force between the two particles, but the question is about both together.", mistake: "one-side-only", work: [`${num(F)} / 2 = ${num(F / 2)}`] },
      ],
      typed: { unit: "kg·m/s", hint: "In the lesson the energy didn't change, so F₁ d + F₂ d was zero. What is it here?" },
      solution: [`Shift both by d = ${d} m. The forces do the work F₁ d + F₂ d, and that comes out of the stored energy, so it's ${num(dU)} J.`, `So F₁ + F₂ = ${num(dU)} / ${d} = ${num(F)} N. If the place didn't matter, this would be zero.`, `Force is how fast momentum changes, so the pair gains ${num(F)} kg·m/s of momentum toward the ${way} every second.`],
      sense: "Nothing is lost, because the magnet gets the same amount the other way. If you shift the magnet along with the pair, the stored energy doesn't change, so the three together keep their momentum.",
      proof: () => { const energy = (x: number) => -F * x; return -(energy(d) - energy(0)) / d; },
    };
  }
  const degrees = r.pick([1, 2, 5]), a = (degrees * Math.PI) / 180, T = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15]), dU = round(T * a, 4), twist = dU / a;
  return {
    question: `A rod with two strong magnets on it lies on smooth ice, near a big electromagnet. If you turn the whole rod by ${degrees}° toward north, the stored energy falls by ${num(dU)} J, so here the direction does matter. How large is the total torque on the rod, in newton-meters?`,
    right: { value: twist, why: `For a turn, work is torque times angle in radians. ${degrees}° is ${num(a, 4)} radians, and ${num(dU)} / ${num(a, 4)} = ${num(twist)}.` },
    wrong: [
      { value: dU / degrees, why: "You divided by the degrees. Work is torque times angle only when the angle is in radians.", mistake: "wrong-base", work: [`${num(dU)} / ${degrees} = ${num(dU / degrees)}`] },
      { value: dU * a, why: "You multiplied. Work is torque times angle, so to get the torque you divide the work by the angle.", mistake: "wrong-base", work: [`${num(dU)} × ${num(a, 4)} = ${num(dU * a)}`] },
      { value: dU, why: degrees === 1 ? "That's the energy for a turn of 1 degree. The unit you need here is the radian." : "That's the energy. You still have to bring in the angle of the turn.", mistake: "stopped-early", work: [`${num(dU)} J`] },
    ],
    typed: { unit: "N·m", hint: "Work is torque times angle, with the angle in radians. One degree is 0.01745 radians." },
    solution: ["If no direction were special, a turn would change nothing, and all the torques would add up to zero.", `Here a turn of ${degrees}° = ${num(a, 4)} radians releases ${num(dU)} J.`, `Work is torque times angle, so the total torque is ${num(dU)} / ${num(a, 4)} = ${num(twist)} N·m.`, "Torque is how fast angular momentum changes, so the rod's angular momentum isn't conserved. It starts to turn toward north."],
    sense: "The big electromagnet gets the opposite torque. If you turn the rod and the electromagnet together, nothing changes, so together they keep their angular momentum.",
    proof: () => slope((angle) => (dU / a) * angle, 0),
  };
}

const PAIRS = [
  { change: "shift it to another place", fact: "They are the same everywhere", keeps: "Momentum", broken: "one spot in empty space pulled on everything that came near, with nothing sitting there" },
  { change: "turn it to face another way", fact: "They are the same in every direction", keeps: "Angular momentum", broken: "every rod in empty space swung around by itself until it pointed at one particular star" },
  { change: "do it at a later time", fact: "They do not change with time", keeps: "Energy", broken: "every magnet got a little stronger each summer and a little weaker each winter, all by itself" },
] as const;
/** "shift it to another place" said about everything and not about one experiment. */
const things = (p: (typeof PAIRS)[number]) => p.change.replace(" it ", " things ");
const pairsUp: Maker = fromCases({
  1: [
    (r) => {
      const i = r.int(0, 2), [a, b] = [0, 1, 2].filter((k) => k !== i).map((k) => PAIRS[k]), it = PAIRS[i];
      return {
        question: `Think of an experiment, such as ${r.pick(["a swinging pendulum with the Earth below it", "two balls that collide", "a chemical reaction", "a spinning top along with everything that affects it"])}. You ${it.change}, and it works the same. Which conserved quantity goes with this symmetry?`,
        right: [it.keeps, `${["Shifting", "Turning", "Waiting"][i]} makes no difference, and that's what keeps this one fixed.`],
        wrong: [a, b].map((p) => [p.keeps, `That one goes with another symmetry, the one that lets you ${p.change} with no effect.`, "wrong-partner"]),
        solution: [`The change here is to ${it.change}.`, ["For a small shift, work is force times step. If nothing changes, the forces must add up to zero, and it's forces that change momentum.", "For a small turn, work is torque times angle. If nothing changes, the torques must add up to zero, and it's torques that change angular momentum.", "If the laws are the same after you wait, then what you pay today is what you get back tomorrow. So the energy can't grow or shrink."][i], `So this symmetry keeps the ${it.keeps.toLowerCase()} fixed.`],
        sense: "There's a way to remember the pairs. Place goes with moving along, direction with moving around, and time with paying now and getting it back later.",
        because: `Break it and see what you lose. Suppose ${it.broken}. Then the ${it.keeps.toLowerCase()} of something all alone would change, with nothing around to take it up.`,
      };
    },
    (r) => {
      const i = r.int(0, 2), it = PAIRS[i], [a, b] = [0, 1, 2].filter((k) => k !== i).map((k) => PAIRS[k]);
      const story = [["Two skaters push each other off on smooth ice. Whatever momentum one gains, the other gains the opposite way", "Two boats are pulled together by a rope. Their total momentum stays zero", "A gun recoils, and its momentum just balances the bullet's"], ["A skater pulls in both arms and spins faster, but the angular momentum stays the same", "A planet speeds up as it gets closer to the Sun, but its angular momentum stays the same"], ["A swing goes down and up again without friction, and its energy stays the same the whole time", "A stone is thrown up and comes back just as fast. No energy was lost or gained"]][i];
      return {
        question: `${r.pick(story)}. Which fact about the laws does this go with?`,
        right: [it.fact, `This fact and the conservation of ${it.keeps.toLowerCase()} are two sides of the same thing.`],
        wrong: [a, b].map((p) => [p.fact, `That's true too, but it goes with the conservation of ${p.keeps.toLowerCase()}.`, "wrong-partner"]),
        solution: [`What stays the same here is the ${it.keeps.toLowerCase()}.`, `Ask which change in the laws would ruin that. It would happen if ${it.broken}.`, `So it goes with this fact about the laws: ${it.fact.charAt(0).toLowerCase()}${it.fact.slice(1)}.`],
        sense: "In 1918 Emmy Noether proved that pairs like this are no accident.",
        because: `Think of ${["shifting both together. Their distance doesn't change, so the pushes do no work in total and must be opposite", "turning everything together. No distance changes, so the torques do no work in total and must cancel", "doing it a week later. It goes the same way, so you can't gain energy by waiting"][i]}.`,
      };
    },
  ],
  2: [], 3: [],
});

const partlySymmetric: Maker = fromCases({
  1: [],
  2: [
    (r) => {
      const F = r.pick([2, 3, 4, 5, 6, 8]), mm = r.pick([1, 2, 5]), W = num((F * mm) / 1000), [a, b] = r.pick([["two magnets", "magnet"], ["two charged balls", "ball"], ["two carts joined by a spring", "cart"]] as const);
      return {
        question: `Far from everything else, ${a} push each other apart. In your mind, you shift both together by ${mm} mm to the right. The force on the right ${b} is ${F} N to the right, so it does ${W} J of work. What about the work on the left ${b}?`,
        right: [`It's −${W} J`, "The distance between them hasn't changed, so the stored energy is the same, and the work on the two must add up to zero."],
        wrong: [[`It's also +${W} J`, "Then the shift would have released energy, though nothing between the two has changed. The total has to be zero.", "one-side-only"], ["It's zero", "Zero is the total for both. The left one by itself is pushed to the left while you shift it to the right.", "stopped-early"]],
        solution: ["No place is special, so shifting both together doesn't change the stored energy.", `That means the work on the right one and the work on the left one add up to zero.`, `So the left one gets −${W} J. Its force is ${F} N to the left, against the shift.`, "The two forces are equal and opposite, and that's all it takes to keep the total momentum the same."],
        sense: "So action equals reaction isn't a separate law here. It follows from the fact that it doesn't matter where you are.",
        because: `You can also check the forces. If the left one were pushed with less than ${F} N, the pair would speed up to the right all by itself, with nothing around to push it.`,
      };
    },
    (r) => {
      const i = r.int(0, 2), it = PAIRS[i], [a, b] = [0, 1, 2].filter((k) => k !== i).map((k) => PAIRS[k]);
      return {
        question: `Imagine a world in which ${it.broken}. Which quantity would no longer be conserved there?`,
        right: [it.keeps, `In our world you can ${things(it)} with no effect. This law breaks that symmetry, which was what kept the ${it.keeps.toLowerCase()} fixed.`],
        wrong: [a, b].map((p) => [p.keeps, i === 0 && p === PAIRS[1] ? "Turning around that one spot doesn't change any distance, so the angular momentum around it is still conserved. It's a shift that makes a difference." : `For that, it would have to matter whether you ${things(p)}, and the strange law says nothing about that.`, "wrong-partner"]),
        solution: ["Ask which change now makes a difference.", `In this world it matters whether you ${things(it)}.`, `That was the symmetry behind the ${it.keeps.toLowerCase()}.`, `So something all alone could gain or lose ${it.keeps.toLowerCase()}, with no partner to balance it.`],
        sense: "Nobody has ever seen this in our world, and people have looked very carefully.",
        because: ["Let a stone rest near that spot. It starts moving toward it, and nothing else starts moving the other way.", "Let a rod rest in empty space. It starts to turn, and nothing else starts to turn the other way.", "Pull two magnets apart in winter, when it's easy, and let them pull each other together in summer. You get back more than you paid."][i],
      };
    },
    (r) => {
      const [thing, lost] = r.pick([["A puck slides over smooth ice and bounces off the boards at the edge", "momentum"], ["A tennis ball hits a wall and flies back", "momentum"], ["A billiard ball bounces off the cushion of the table", "momentum"]] as const);
      return {
        question: `${thing}. Its ${lost} isn't the same afterward. Where's the broken symmetry?`,
        right: ["In its surroundings, because the wall stands in one place", "If you shift only the thing that bounces, its distance to the wall changes. Shift the wall and the Earth along with it, and nothing is broken."],
        wrong: [["In the laws. They aren't quite the same everywhere", "The laws are fine. Shift the wall along too, and everything goes the same way. You were only looking at one part of it.", "result-shows-law"], ["Nowhere, because some energy was lost in the bounce", "Even a perfect bounce reverses the momentum. Energy goes with time, and momentum goes with place.", "wrong-partner"]],
        solution: ["The symmetry of place says that if you shift everything that matters, nothing changes.", "If you shift only the thing that bounces, its distance to the wall changes, and that does matter. So by itself it has no such symmetry, and its momentum can change.", "Shift it together with the wall and the Earth, and nothing changes. So their total momentum stays the same.", "The Earth takes up the momentum that's lost here, but it's too heavy for anyone to notice."],
        sense: "A symmetry belongs to the whole system. When you look at one part, always ask what you left out.",
        because: "Hang the wall on ropes, and you'd see it swing back after the hit. The lost momentum has gone into it.",
      };
    },
  ],
  3: [
    (r) => {
      const who = r.pick(["A stone", "A basketball", "An arrow"]), v = r.pick([6, 8, 10, 12]);
      return {
        question: `${who} flies over a wide level plain, and we'll ignore the air. It goes forward at ${v} m/s, first up and then down. Which part of its momentum stays the same, and why?`,
        right: ["The part along the ground, because all places there are alike", "Shift it sideways and its stored energy m g h doesn't change. Shift it upward and it does."],
        wrong: [["Both parts, because momentum is always conserved", "That holds for it and the Earth together. By itself it gets pulled down, so its upward part keeps changing.", "all-is-relative"], ["Neither part, because gravity acts on it all the time", "Gravity pulls straight down, so it does nothing to the part along the ground.", "one-side-only"]],
        solution: ["Test each direction with a small shift.", "Sideways, the height stays the same, and so does the stored energy m g h. No force acts in that direction, so that part of the momentum stays.", "Upward, the height changes, and the stored energy with it. There's a force m g downward, so that part changes.", "So a symmetry in one direction conserves the momentum in that one direction."],
        sense: `It keeps its ${v} m/s along the ground until it lands, just as the lesson on Newton's laws found when it treated the two directions separately.`,
        because: "Watch its shadow with the Sun straight overhead. The shadow moves along at a steady speed while the height goes up and down.",
      };
    },
    (r) => {
      const [wire, noun, bug, whose] = r.pick([["An endless straight charged wire", "wire", "an electron", "the electron's"], ["An endless flat wall with electric charge spread evenly over it", "wall", "a light charged ball", "the ball's"], ["An endless straight charged rod", "rod", "a proton", "the proton's"]] as const), wall = noun === "wall";
      return {
        question: `${wire} stands still in empty space, and ${bug} moves near it. Which part of ${whose} momentum stays the same?`,
        right: [`The part along the ${noun}`, `Shift it along the ${noun} and nothing is different. Shift it toward the ${noun} and the stored energy changes.`],
        wrong: [[`The part straight toward the ${noun}`, "That's the direction in which the place matters most, because near isn't the same as far. So a force acts there.", "wrong-partner"], ["All of it, because space is the same everywhere", `Empty space is. But the ${noun} is standing in it, and you didn't shift that along.`, "all-is-relative"], ["None of it, because an electric force acts on it", `That force points straight toward or away from the ${noun}, so it has no part along it.`, "one-side-only"]],
        solution: [`Try small shifts of the moving thing alone, because the ${noun} stays where it is.`, `Along the ${noun}, which is endless and even, every place looks alike. So no force acts in this direction.`, `Toward it, the distance changes, and the stored energy with it. So a force acts.`, `Only the momentum along the ${noun} stays the same.`],
        sense: wall ? "It's also why a ball that bounces off a smooth wall keeps its speed along the wall." : `There's a second symmetry here. Turning around the ${noun} changes nothing, so the angular momentum around the ${noun} stays the same too.`,
        because: `If there were a pull along the ${noun}, it would have to point one way or the other, and nothing about an even, endless ${noun} could decide which.`,
      };
    },
    () => ({
      question: "A comet falls in a long curve around the Sun. We'll treat the Sun as fixed. The comet's momentum changes all the time, but its angular momentum around the Sun doesn't. Why?",
      right: ["Turning it around the Sun is a symmetry, and shifting it isn't", "Turn it and nothing changes. Shift it and its distance to the Sun changes. So only the angular momentum around the Sun is conserved."],
      wrong: [["Angular momentum is conserved for everything, momentum only for collisions", "Neither one belongs to certain events. Each goes with a symmetry, and here the fixed Sun breaks one of the two.", "wrong-partner"], ["The comet moves too fast for the Sun to change its angular momentum", "Speed has nothing to do with it. The pull points straight at the Sun, so it has no torque around the Sun at any speed.", "feel-the-move"]],
      solution: ["The stored energy depends only on the distance to the Sun.", "Turn the comet around the Sun by any small angle, and the distance is the same. That means no work and no torque, so the angular momentum around the Sun stays.", "Shift the comet by a small step, and in general the distance changes. Work is done and a force acts, so the momentum changes.", "If you count the Sun too and shift both together, their total momentum stays as well."],
      sense: "This is Kepler's old rule that equal areas are swept out in equal times. It's the symmetry of direction, seen in the sky.",
      because: "The pull points straight at the Sun, and pulling straight toward the axle can't turn a wheel.",
    }),
    (r) => {
      const [toy, how, gains] = r.pick([["A stone swings on a string, and someone", "pulls the string a bit shorter whenever the stone is at its lowest point and lets it out again whenever it's at its highest", "swings higher and higher"], ["A ball bounces between two walls without loss, and one wall", "slowly moves toward the other", "gets faster at every bounce"], ["A mass bounces on a spring without loss, and someone", "makes the spring a bit stiffer every time it's stretched", "moves with more and more energy"]] as const);
      const it = toy.startsWith("A stone") ? "the stone" : toy.startsWith("A ball") ? "the ball" : "the mass";
      return {
        question: `${toy} ${how}. So ${it} ${gains}. The laws of nature haven't changed with time. Which symmetry is missing for ${it}?`,
        right: ["The symmetry of time, because its surroundings change", "Its energy can change because the conditions around it change with time. Whoever changes them pays for it."],
        wrong: [["The symmetry of place, because it moves back and forth", "The motion isn't the problem. If nobody changed anything, it would move back and forth just as well and keep its energy.", "wrong-partner"], ["None. So energy isn't always conserved", "The total still is. Whoever does the pulling, pushing or stiffening loses exactly what is gained here.", "result-shows-law"]],
        solution: [`Look only at ${it}. Its energy grows.`, "The energy of one part stays the same only if the forces on it follow the same rule at all times.", "Here someone changes the rule as time goes on, so waiting isn't a symmetry for this part.", "If you count whoever makes the change, the rule for the whole is always the same, and the total energy stays the same."],
        sense: "It's the Monday mill once more. There the law itself would have to change from day to day. Here only the surroundings change, and somebody pays for it.",
        because: "Stop making changes, and from then on the energy stays the same, however fast the motion is.",
      };
    },
    (r) => {
      const a = r.pick([0.3, 0.4, 0.5]);
      return {
        question: `In a perfect crystal the atoms repeat every ${a} nanometers. You can shift an electron inside by exactly that step, and everything is as before. Is its momentum strictly conserved, as in empty space?`,
        right: ["No. Shifting it by part of a step does make a difference", `A shift by ${a} nm changes nothing, but a shift by a tenth of that does. Momentum is conserved only if even the smallest shift changes nothing, and between the atoms the electron still feels hills and valleys.`],
        wrong: [["Yes. A symmetry of place always conserves momentum", "Only if it works for steps as small as you like. This one works for whole steps and nothing in between.", "all-is-relative"], ["Yes, because the atoms stand still and can't take up momentum", "The crystal is heavy, but it can still take up momentum. What counts is whether a force acts on the electron.", "one-side-only"]],
        solution: ["The argument in the lesson used a tiny shift. Work is force times step, and it had to be zero.", `Here a tiny shift does change the stored energy, and only after a full ${a} nm is it the same again.`, "So forces act on the electron between the atoms, and its momentum goes up and down.", "To conserve momentum, a symmetry has to be one you can do a little at a time, like a shift in empty space."],
        sense: "The symmetry in whole steps is still worth something. In quantum mechanics it lets electrons run through a perfect crystal without bumping into it.",
        because: "Think of a staircase. Every step looks like the last one, but a ball rolling down it still feels forces at the edges.",
      };
    },
  ],
});

type Arrow = [east: number, north: number, up: number];
const WAYS = { east: [1, 0, 0], west: [-1, 0, 0], north: [0, 1, 0], south: [0, -1, 0], up: [0, 0, 1], down: [0, 0, -1] } as const satisfies Record<string, Arrow>;
type Way = keyof typeof WAYS;
const OPPOSITE: Record<Way, Way> = { east: "west", west: "east", north: "south", south: "north", up: "down", down: "up" };
const cross = (a: readonly number[], b: readonly number[]): Arrow => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const wayOf = (a: readonly number[]): Way => (Object.keys(WAYS) as Way[]).find((w) => WAYS[w].every((c, i) => c === a[i]))!;
/** Mirrors, with the direction that points straight at the glass. */
const MIRRORS = [["lies flat on the floor", 2, "The mirror lies flat, so it swaps up and down and leaves the rest alone."], ["stands upright on the east side", 0, "The mirror stands on the east side, so it swaps east and west and leaves the rest alone."], ["stands upright on the north side", 1, "The mirror stands on the north side, so it swaps north and south and leaves the rest alone."]] as const;
/** What the mirror makes of an ordinary arrow, such as a step. */
const reflect = (a: readonly number[], normal: number): Arrow => a.map((c, i) => (i === normal ? -c || 0 : c)) as Arrow;
/** The arrow of a turning: reflect two ordinary arrows that go around that way, and take their product again. */
function reflectTurning(way: Way, normal: number): Way {
  const spin = WAYS[way], axis = spin.findIndex((c) => c !== 0), one: Arrow = [0, 0, 0];
  one[(axis + 1) % 3] = 1;
  const two = cross(spin, one);
  return wayOf(cross(reflect(one, normal), reflect(two, normal)));
}
const SEEN: Record<Way, string> = { up: "Seen from above, it turns counterclockwise", down: "Seen from above, it turns clockwise", north: "Seen from the north, it turns counterclockwise", south: "Seen from the south, it turns counterclockwise", east: "Seen from the east, it turns counterclockwise", west: "Seen from the west, it turns counterclockwise" };

/** One arrow and one mirror. */
function oneArrow(r: Random, level = 1): Made {
  const turns = level > 1 || r.chance(0.6), way = r.pick(Object.keys(WAYS) as Way[]), [place, normal, swaps] = r.pick(MIRRORS), into = WAYS[way][normal] !== 0;
  const [thing, name] = turns
    ? r.pick([["A wheel spins, and its spin arrow", "spin arrow"], ["A top spins, and its spin arrow", "spin arrow"], ["Somebody twists a screw. The arrow of the torque", "arrow of the torque"], ["Current runs around in a coil. The magnetic field inside", "magnetic field"], ["A globe turns on its stand. The arrow of its angular momentum", "arrow of the angular momentum"]] as const)
    : r.pick([["A bird flies along. Its velocity", "velocity"], ["Somebody pulls on a rope. The arrow of the pull", "arrow of the pull"], ["A charge is pushed by an electric field. The electric field", "electric field"], ["A ball gets faster and faster. The arrow of its acceleration", "arrow of the acceleration"], ["An ant crawls along a stick. The arrow of its step", "arrow of the step"]] as const);
  const right: Way = turns === into ? way : OPPOSITE[way], points = way === "up" || way === "down" ? `straight ${way}` : way, side = (Object.keys(WAYS) as Way[]).filter((w) => w !== way && w !== OPPOSITE[way]);
  const say = (w: Way) => (w === "up" || w === "down" ? `Straight ${w}` : capital(w));
  const reason = turns
    ? into ? "This arrow stands for a turning, and it points straight at the mirror. The turning looks the same in there, so the arrow stays." : "This arrow stands for a turning, and it lies along the mirror. In there the turning goes the other way, so the arrow is reversed."
    : into ? "This is a real push or motion, and it points straight at the mirror. In there it comes the other way." : "This is a real push or motion along the mirror, and the image goes along with it.";
  return {
    question: `${thing} points ${points}. A mirror ${place} of it. Which way does the ${name} point in the mirror image?`.replace("floor of it", "floor below it"),
    right: { text: say(right), value: right, why: reason },
    wrong: [
      { text: say(OPPOSITE[right]), value: OPPOSITE[right], why: turns ? `A pencil in its place would do that. But nothing here actually points. Something goes around, and in this mirror it goes around ${into ? "the same way" : "the other way"}.` : "That's how the arrow of a turning behaves, but nothing goes around here. This arrow has a real direction, like a pencil lying there.", mistake: "two-kinds-mixed", work: [turns ? "I reflected the arrow like a pencil." : "I treated it like the arrow of a wheel."] },
      { text: say(r.pick(side)), value: "side", why: "When an arrow lies along the mirror or points straight at it, the mirror either reverses it or leaves it as it is. It never turns it by a quarter.", mistake: "two-kinds-mixed" },
    ],
    solution: [
      turns ? "First ask what the arrow stands for. Here something goes around, and we only give it an arrow with our right hand." : "First ask what the arrow stands for. Here something really moves or pulls that way, so it reflects like a pencil.",
      swaps,
      turns ? `${SEEN[way]}. ${into ? "The mirror swaps the two ends of the axle, but not the direction of turning." : "The mirror reverses one of the directions in the circle, so in there it goes around the other way."}` : `The arrow points ${points}, so it's ${into ? "one of the two that get swapped" : "one of those that stay"}.`,
      `So in the mirror it points ${right === "up" || right === "down" ? `straight ${right}` : right}.`,
    ],
    sense: turns ? "That's just the opposite of what a pencil would do, and it's why the two kinds have names: polar for steps, axial for turnings." : "You can try it with a pencil in front of a mirror at home.",
    proof: () => (turns ? reflectTurning(way, normal) : wayOf(reflect(WAYS[way], normal))),
  };
}

/** A charge in a magnetic field, seen in a mirror: does the same law hold in there? */
function chargeInMirror(r: Random): Made {
  const all = Object.keys(WAYS) as Way[], v = r.pick(all), B = r.pick(all.filter((w) => w !== v && w !== OPPOSITE[v])), plus = r.chance(0.5), [place, normal, swaps] = r.pick(MIRRORS), who = plus ? "proton" : "electron";
  const push = wayOf(cross(WAYS[v], WAYS[B]).map((c) => (plus ? c : -c || 0))), v2 = wayOf(reflect(WAYS[v], normal)), F2 = wayOf(reflect(WAYS[push], normal)), B2 = reflectTurning(B, normal);
  const say = (field: Way, force: Way) => `The field points ${field} and the push ${force}`;
  return {
    question: `${capital(plus ? "a" : "an")} ${who} flies ${v}. The magnetic field points ${B}, and the ${who} is pushed ${push}. A mirror ${place} of the experiment. In the mirror the ${who} flies ${v2}. What about the field and the push in there?`.replace("floor of the", "floor below the"),
    right: { text: say(B2, F2), value: `${B2} ${F2}`, why: "The push reflects like a pencil. The field comes from charges going around in a coil, so it reflects like the arrow of a wheel." },
    wrong: [
      { text: say(OPPOSITE[B2], F2), value: `${OPPOSITE[B2]} ${F2}`, why: "You reflected the field like a pencil. But B stands for a current that goes around, so it does just the opposite.", mistake: "two-kinds-mixed", work: ["The push and the field are both arrows, so both reflect alike."] },
      { text: say(B2, OPPOSITE[F2]), value: `${B2} ${OPPOSITE[F2]}`, why: "The charge really is pushed that way, so the push reflects like a pencil. You can see it from the way the path bends in the mirror.", mistake: "two-kinds-mixed", work: ["The push and the field both reflect like the arrow of a wheel."] },
      { text: say(OPPOSITE[B2], OPPOSITE[F2]), value: `${OPPOSITE[B2]} ${OPPOSITE[F2]}`, why: "You gave each of the two the other one's rule.", mistake: "two-kinds-mixed" },
    ],
    solution: [
      swaps,
      `The velocity and the push are ordinary arrows, like a pencil. So in the mirror the ${who} flies ${v2} and is pushed ${F2}.`,
      `The field is the arrow of a turning, because it comes from a current that goes around. ${B2 === B ? "It points straight at the mirror, so it stays" : "It lies along the mirror, so it's reversed"}: ${B2}.`,
      `Check it with the law. With your right hand, point your fingers ${v2} and curl them ${B2}. Your thumb points ${plus ? F2 : `${OPPOSITE[F2]}, and for a minus charge the push goes the other way, ${F2}`}, so it fits.`,
    ],
    sense: "The same law holds in the mirror. So magnetism doesn't know left from right, even though we use a right hand to work it out.",
    proof: () => { const again = wayOf(cross(WAYS[v2], WAYS[B2]).map((c) => (plus ? c : -c || 0))); return `${B2} ${again}`; },
  };
}

const handsAndScrews: Maker = fromCases({
  1: [],
  2: [
    (r) => {
      const [first, second, thing, turned, same] = r.pick([
        ["for finding B from a current", "for finding the push of B on the second wire", "two parallel wires with currents running the same way", "They would say that the wires push each other apart", "The wires pull together"],
        ["for the arrow of the spin", "for the arrow of gravity's torque", "a spinning top that leans over", "They would say that the top swings around the wrong way", "The top swings around the same way"],
        ["for finding B from the current in a coil", "for finding the push of B on a flying electron", "an electron between two coils", "They would say that the electron curves to the wrong side", "The electron curves to the same side"],
        ["for the arrow of the turning Earth", "for the sideways push on moving air", "the winds on the turning Earth", "They would say that storms in the north turn clockwise", "The storms turn as they do on our maps"],
      ] as const), both = r.chance(0.5), who = r.pick(["Another school", "A country far away", "A class of left-handers", "An old book"]), it = who === "An old book" ? "The book" : "They";
      return {
        question: `${who} uses the left hand ${first}${both ? `, and the left hand again ${second}` : `, but the right hand, as we do, ${second}`}. ${it === "They" ? "They" : "It"} work${it === "They" ? "" : "s"} out what happens with ${thing}. How does the result compare with what really happens?`,
        right: both ? [`${same}. Everything you can see comes out right`, "Two rules, two left hands: the second swap undoes the first."] : [turned.replace("They would say", "It comes out reversed. They would say").replace("They would", it === "They" ? "They would" : "It would"), "Only one of the two hands was changed, and one swap reverses the result."],
        wrong: both
          ? [[turned.replace("They would", it === "They" ? "They would" : "It would"), "One left hand would do that. Here there are two, and they cancel.", "one-flip-of-two"], ["The first arrow is wrong, so nothing after it can be right", "The arrow in the middle does point the opposite way from ours. But it's only a step along the way, and the second rule reverses it back.", "agreement-as-fact"]]
          : [[`${same}. A rule about hands can't change nature`, "Nature doesn't change, but this prediction does. To get it right, you have to use the same hand in both rules.", "one-flip-of-two"], ["You can't say, because hands are only an agreement", "They are, but you have to stick to an agreement all the way through, and this one was broken in the middle.", "all-is-relative"]],
        solution: ["Count how many times a hand is used between what goes in and what comes out.", `Here it's twice: once ${first}, and once ${second}.`, both ? "Both times it was the left hand. The first one reverses the arrow in the middle, and the second one undoes that in the result." : "The left hand was used only once. So the arrow in the middle is reversed, and nothing brings it back.", both ? "What you can see is the same as with two right hands." : "The predicted push or turning points the wrong way."],
        sense: "Everything you can measure about magnets and spinning things needs an even number of hands.",
        because: both ? "A cross product changes its sign when you use the other hand. Two of them in a row give (−1) × (−1) = +1." : "A cross product changes its sign when you use the other hand. One such change is a factor of −1, and it stays in the result.",
      };
    },
    (r) => {
      const [thing, hand] = r.pick([["An ordinary screw", "right"], ["A corkscrew", "right"], ["The DNA in your cells is a twisted ladder. Its twist", "right"], ["The shell of a common garden snail", "right"], ["The screw thread that holds the left pedal of a bicycle", "left"]] as const), other = hand === "right" ? "left" : "right", where = r.pick(["lies flat below it, with the screw axis upright", "stands beside it, along the screw axis", "stands in front of one end, so that the screw axis points straight at it"]);
      const axis = where.replaceAll("screw axis", thing.includes("snail") || thing.includes("DNA") ? "axis" : "thread's axis");
      return {
        question: `${thing} is ${hand}-handed. A mirror ${axis}. Which hand does the image have?`,
        right: [`The ${other} one, wherever the mirror stands`, "A screw ties a turning to a direction along its axis. A mirror reverses just one of the two, and that changes the hand."],
        wrong: [[`The ${hand} one, because in ${where.startsWith("stands beside") ? "this mirror the axis isn't reversed" : "this mirror the turning isn't reversed"}`, `That's only one of the two things to check. ${where.startsWith("stands beside") ? "The axis stays, but the turning is reversed." : "The turning stays, but the direction along the axis is reversed."}`, "one-flip-of-two"], [`It depends on where the mirror stands: here it's the ${hand} one`, "Moving the mirror only shows you the same image turned around in space, and turning never changes a left shoe into a right one.", "two-kinds-mixed"]],
        solution: ["The hand of a screw tells you how going around and going forward belong together.", "If the mirror stands beside the axis, it reverses the going around and leaves the going forward alone.", "If the axis points at the mirror, it's the other way: the going around stays and the going forward is reversed.", `One of the two is always reversed, never both. So the image is always ${other}-handed.`],
        sense: "Hold your right hand up to any mirror, in any position, and you'll always see a left hand.",
        because: `Suppose some mirror gave a ${hand}-handed image. Then you could turn the image until it matched the original. But the mirror image of a screw never matches, just as a left glove never fits a right hand.`,
      };
    },
    () => ({
      question: "A wire lies over a compass, in line with the needle. You switch on the current, and the end marked N swings to the west. In a mirror standing upright along the wire, the end marked N swings to the east. Could you really build the mirror experiment?",
      right: ["Yes. In a true mirror copy, the end marked N is a south pole", "The electrons in the copied needle circle the other way, so its field points the other way. The wire doesn't care about the paint."],
      wrong: [["No. A current always turns north to the same side, so the image shows something impossible", "It would be impossible if the mirror needle were an ordinary one. But its inside is mirrored too, all the way down to its electrons.", "agreement-as-fact"], ["Yes, but only if the current is reversed as well", "The current runs along the mirror, so in the image it runs the same way as before. Nothing has to be reversed there.", "one-flip-of-two"]],
      solution: ["A mirror copy has to copy everything, including what goes on inside the needle.", "The needle is a magnet because its electrons circle and spin in step. In the mirror they go around the other way.", "So the needle's magnetism is reversed but the paint isn't, and the end marked N is now a south pole.", "A south pole swings the other way, to the east. So the mirror experiment works by the same laws."],
      sense: "“North” is a word we painted on one end. Nature has no such mark.",
      because: "Follow only what the charges do. Currents that run the same way pull each other, both in the wire and inside the needle, and that says nothing about left or right.",
    }),
  ],
  3: [
    (r) => {
      const [spin, thing] = r.pick([["nuclei whose spin arrows are lined up", "electron"], ["muons whose spin arrows are lined up", "positron"], ["Λ particles whose spin arrows are lined up", "proton"]] as const);
      return {
        question: `You study the decay of ${spin}. Each one sends out a ${thing}. Which finding would prove that the mirror image of this decay doesn't happen in nature?`.replace("a electron", "an electron"),
        right: [`More ${thing}s fly along the spin arrow than against it`, `Put a mirror across the arrow. The spin arrow stays, but the flight of the ${thing} is reversed, so the image shows more of them going against the arrow.`],
        wrong: [[`More ${thing}s fly off at right angles to the spin arrow than along its line`, "The mirror image looks just the same, with many to the sides and few at both ends. So it proves nothing.", "two-kinds-mixed"], [`The ${thing}s come out slower than expected`, "Speed is the same in the mirror, so no finding about speeds alone can tell the two worlds apart.", "result-shows-law"], [`As many ${thing}s fly along the spin arrow as against it`, "That's just what the mirror asks for, and the image shows the same.", "mirror-must-hold"]],
        solution: ["Look for something that changes in the mirror.", "Put the mirror across the spin arrow. The arrow of a turning stays the same when it points at the mirror.", `The velocity of the ${thing} is an ordinary arrow, so it's reversed. “Along the spin” becomes “against the spin.”`, "So a preference for one of the two becomes the opposite preference. If we find one, the mirror image doesn't happen in nature."],
        sense: "It takes an ordinary arrow together with the arrow of a turning. That's what Wu looked for, and before 1956 nobody had tested it for the weak force.",
        because: "Count the reversals. Every mirror reverses either the spin or the velocity when they lie along the same line, so their product changes sign. If nature respected the mirror, that product would have to be zero on average.",
      };
    },
    (r) => {
      const [what, uses] = r.pick([["the energy stored in the field, which goes with B × B, the size squared", "B with itself"], ["how strongly two coils pull on each other, which goes with the product of their two fields", "the B of one coil with the B of the other"]] as const);
      return {
        question: `Someone finds every magnetic field with the left hand, and works out ${what}. No other rule about hands is needed. Is the result right?`,
        right: ["Yes. The field comes in twice, and it's reversed both times", "Two reversed arrows give the same product as two that aren't: (−1) × (−1) = +1."],
        wrong: [["No. With the left hand B points the wrong way, so the result has the wrong sign", "One reversed B would do that. But here it comes in twice.", "one-flip-of-two"], ["No. Magnetic fields really do follow the right hand", "All they follow is the currents. Which arrow we draw for them is something we agreed on.", "agreement-as-fact"]],
        solution: ["Count how many times a hand was used on the way to the result.", `The result combines ${uses}, so the hand comes in twice.`, "Each left hand gives its field a factor of −1.", "(−1) × (−1) = +1, so the result is the same as with the right hand."],
        sense: "Nothing you can measure in magnetism ever depends on which hand you use.",
        because: "You could do it all without B, using only the charges, their motions and the pushes between them. Then you wouldn't need a hand anywhere, so it can't matter in the end.",
      };
    },
    (r) => {
      const [name, dir, spin] = r.pick([["a neutrino", "north", "south"], ["a neutrino", "up", "down"], ["a neutrino", "east", "west"]] as const), k = r.int(0, 2), place = MIRRORS[k][0];
      const normal = MIRRORS[k][1], flies = wayOf(reflect(WAYS[dir], normal)), turns = reflectTurning(spin, normal);
      return {
        question: `Every neutrino is made left-handed, with its spin arrow pointing against its flight. Take ${name} that flies ${dir}, with its spin arrow pointing ${spin}. A mirror ${place}. What does the image show?`,
        right: [`It flies ${flies}, with its spin arrow ${turns}: a right-handed one`, "The flight and the spin arrow follow opposite rules, so just one of them is reversed. Now both point the same way."],
        wrong: [[`It flies ${flies}, with its spin arrow ${OPPOSITE[turns]}: a left-handed one again`, "You reflected both arrows by the same rule. But the spin arrow stands for a turning, so it follows the other rule.", "two-kinds-mixed"], [`It flies ${OPPOSITE[flies]}, with its spin arrow ${OPPOSITE[turns]}: a right-handed one`, "You got the hand right, but both arrows point the wrong way. The flight reflects like a pencil.", "two-kinds-mixed"]],
        solution: [MIRRORS[k][2], `The flight is an ordinary arrow. It points ${dir}, so in the mirror it points ${flies}.`, `The spin arrow stands for a turning and does the opposite of what a pencil would. It points ${spin}, so in the mirror it points ${turns}.`, "Now both point the same way. That's right-handed, and nobody has ever caught a neutrino like that."],
        sense: "So the mirror image of a neutrino is something we don't find in nature. It's the clearest sign that the weak force knows left from right.",
        because: "In a mirror, a left-handed screw is always a right-handed screw, wherever you hold the mirror. A neutrino that flies and spins is that kind of screw.",
      };
    },
  ],
});

const WAVES: [text: string, f: (x: number) => number][] = [
  ["x", (x) => x], ["x²", (x) => x * x], ["x³", (x) => x ** 3], ["5 x", (x) => 5 * x], ["x⁴ + 1", (x) => x ** 4 + 1], ["3 − x²", (x) => 3 - x * x], ["x³ − 4 x", (x) => x ** 3 - 4 * x], ["2 x² + 7", (x) => 2 * x * x + 7],
  ["1 / (1 + x²)", (x) => 1 / (1 + x * x)], ["x / (1 + x²)", (x) => x / (1 + x * x)], ["x² + x", (x) => x * x + x], ["x³ + 1", (x) => x ** 3 + 1], ["2 − x", (x) => 2 - x],
];
/** 1 when a wave stays as it is in the mirror, −1 when it changes sign, 0 when it does neither. */
const evenOrOdd = (f: (x: number) => number) => (f(-1.7) === f(1.7) && f(-0.6) === f(0.6) ? 1 : f(-1.7) === -f(1.7) && f(-0.6) === -f(0.6) ? -1 : 0);
const signWord = (s: number) => (s === 1 ? "plus" : "minus"), signOf = (list: readonly number[]) => list.reduce((a, b) => a * b, 1);

/** What a mirror does to a wave that is given by a formula. */
function waveInMirror(r: Random): Made {
  const [text, f] = r.pick(WAVES), kind = evenOrOdd(f), at = r.pick([1, 2]), a = f(at), b = f(-at);
  const say = ["It changes, but not just in its sign: neither plus nor minus", "It stays exactly the same: plus", "It becomes its own opposite: minus"], names = [0, 1, -1], right = names.indexOf(kind);
  return {
    question: `Along a line, the wave of a particle is given by ${text}. The mirror stands at x = 0 and turns x into −x. What does it do to this wave?`,
    right: { text: say[right], value: kind, why: `Put in x = ${at} and x = −${at}, and you get ${num(a)} and ${num(b)}. ${kind === 1 ? "The two are equal, and it's the same at every other distance." : kind === -1 ? "The two differ only in sign, and it's the same at every other distance." : "They're neither equal nor opposite."}` },
    wrong: [0, 1, 2].filter((i) => i !== right).map((i) => ({
      text: say[i], value: names[i], mistake: "one-flip-of-two", work: i === 0 ? undefined : [`I only looked at ${kind === 0 ? "one part of the formula" : "the sign in front"}.`],
      why: i === 1 ? `Then the values at ${at} and at −${at} would have to be equal. They are ${num(a)} and ${num(b)}.` : i === 2 ? `Then the value at −${at} would have to be the opposite of the one at ${at}. They are ${num(b)} and ${num(a)}.` : `It has one of the two clean forms. Compare the values at ${at} and at −${at}: ${num(a)} and ${num(b)}.`,
    })),
    solution: ["The mirror moves each value on the right to the same distance on the left, and the other way around.", `Test it at ${at} and at −${at}, and you get ${num(a)} and ${num(b)}.`, kind === 1 ? "They're equal. The formula only has even powers of x, where the minus signs cancel, so the parity is plus." : kind === -1 ? "They're opposite. When x changes its sign, the whole formula does too, so the parity is minus." : "One part of the formula keeps its sign and the other changes it. The mixture does neither, so it has no parity."],
    sense: kind === 0 ? "A mixture like this is larger on one side than on the other, and that's just what a lopsided decay looks like." : "A wave with a parity, plus or minus, is equally strong on both sides. Only its sign can differ.",
    proof: () => { let same = 0, opposite = 0; for (let x = 0.1; x < 3; x += 0.1) { if (Math.abs(f(x) - f(-x)) < 1e-9) same++; if (Math.abs(f(x) + f(-x)) < 1e-9) opposite++; } return same > 28 ? 1 : opposite > 28 ? -1 : 0; },
  };
}

const PARTICLES = [["pion", -1], ["K meson", -1], ["photon", -1], ["proton", 1], ["neutron", 1], ["electron", 1], ["positron", -1], ["antiproton", -1]] as const;
/** The sign of several particles together. */
function totalSign(r: Random): Made | null {
  const pions = r.chance(0.5), parts = pions ? [["pion", -1, r.int(2, 6)] as const] : r.some(PARTICLES, 2).map(([name, s], i) => [name, s, i ? r.int(1, 2) : r.int(1, 3)] as const);
  const list = parts.flatMap(([, s, n]) => Array.from({ length: n }, () => s as number)), minus = list.filter((s) => s < 0).length, right = signOf(list), sum = list.reduce((a, b) => a + b, 0);
  if (minus === 0 || sum === right) return null;
  const told = parts.map(([name, , n]) => many(n, name)).join(" and "), given = pions ? "Each pion has the sign minus" : `The sign of a ${parts[0][0]} is ${signWord(parts[0][1])} and that of ${/^[aeiou]/.test(parts[1][0]) ? "an" : "a"} ${parts[1][0]} is ${signWord(parts[1][1])}`.replace("a electron", "an electron").replace("a antiproton", "an antiproton");
  const line = list.map((s) => (s > 0 ? "(+1)" : "(−1)")).join(" × ");
  return {
    question: `A state consists of ${told}. ${given}, and the way they move doesn't add any further sign. What's the sign, or parity, of the whole state?`,
    right: { text: capital(signWord(right)), value: right, why: `${line} = ${right > 0 ? "+1" : "−1"}. There ${minus === 1 ? "is 1 minus sign" : `are ${minus} minus signs`}, which is an ${minus % 2 ? "odd" : "even"} number.` },
    wrong: [
      { text: capital(signWord(-right)), value: -right, why: minus % 2 ? "Minus signs cancel in pairs, but here one is left over. An odd number of them gives minus." : "Minus signs cancel in pairs, so an even number of them leaves none.", mistake: minus % 2 ? "one-flip-of-two" : "added-not-multiplied", work: [minus % 2 ? "Minus and minus make plus." : "There are minus signs in it, so the whole is minus."] },
      { text: `${num(sum)}, because the signs add up`, value: sum, why: "A mirror reflects all the parts at once, and each one contributes a factor. You multiply factors, so the result is always plus or minus one.", mistake: "added-not-multiplied", work: [`${list.map((s, i) => (i ? (s > 0 ? "+ 1" : "− 1") : s > 0 ? "1" : "−1")).join(" ")} = ${num(sum)}`] },
    ],
    solution: ["In the mirror, each particle's part of the wave gets multiplied by its own sign.", `All of them are reflected together, so the signs are multiplied: ${line}.`, `Now count the minus signs, and you get ${minus}. That's ${minus % 2 ? "odd, so one is left over" : "even, so they cancel in pairs"}. The whole is ${signWord(right)}.`],
    sense: "That's all you ever need: count the minus signs, and ask whether the number is even or odd.",
    proof: () => { let s = 1; for (const one of list) if (one < 0) s = -s; return s; },
  };
}

/** Which numbers of pions does a force that respects the mirror allow? */
function whichPions(r: Random): Made {
  const start = r.sign(), ok = start > 0 ? r.pick([2, 4]) : r.pick([3, 5]), bad = r.some(start > 0 ? [3, 5, 1] : [2, 4, 6], 2), force = r.pick(["the strong force", "the electric force"]);
  return {
    question: `A heavy particle has the sign ${signWord(start)}. It breaks up through ${force}, which respects the mirror. Only pions come out, each with the sign minus, and nothing else affects the sign. Which number of pions is possible?`,
    right: { text: `${ok} pions`, value: ok, why: `${ok} minus signs make ${signWord(signOf(Array(ok).fill(-1)))}, which is the sign the particle had.` },
    wrong: bad.map((n) => ({ text: many(n, "pion"), value: n, why: `${many(n, "minus sign", "minus signs")} would give ${signWord(n % 2 ? -1 : 1)}. But the particle has ${signWord(start)}, and this force can't change the sign.`, mistake: start > 0 ? "one-flip-of-two" : "added-not-multiplied", work: [n === 1 ? "One pion gives one factor of −1" : `${Array(n).fill("(−1)").join(" × ")} = ${n % 2 ? "−1" : "+1"}`] })),
    solution: [`A force that respects the mirror can't change the total sign. It's ${signWord(start)} before, so it has to be ${signWord(start)} after.`, "Each pion contributes a factor of −1.", `To get ${signWord(start)}, you need an ${start > 0 ? "even" : "odd"} number of them, and the only one here is ${ok}.`],
    sense: "Energy has a say too, because the particle needs enough mass to make them all. But the sign alone already rules out every other number here.",
    proof: () => { const fits = [ok, ...bad].filter((n) => (-1) ** n === start); return fits.length === 1 ? fits[0] : -1; },
  };
}

/** An even and an odd part together make a wave lopsided. */
function mixedWave(r: Random): Made {
  const a = r.pick([0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.45, 0.5]), up = 1 + a, down = 1 - a, right = (up / down) ** 2, one = r.pick(["electron", "positron", "pion"]), way = r.pick([["up", "down"], ["north", "south"], ["to the right", "to the left"]] as const);
  return {
    question: `In a weak decay, the wave of the outgoing ${one} has two parts: an even part, 1 in all directions, and an odd part, +${a} straight ${way[0]} and −${a} straight ${way[1]}. The chance goes with the square of the whole wave. How many times as often does the ${one} fly straight ${way[0]} as straight ${way[1]}?`.replaceAll("straight to the", "to the"),
    right: { value: right, why: `The parts add up to ${num(up)} on one side and ${num(down)} on the other. The squares are ${num(up * up)} and ${num(down * down)}.` },
    wrong: [
      { value: up / down, why: "That compares the waves. The chance goes with the square of the wave.", mistake: "stopped-early", work: [`${num(up)} / ${num(down)} = ${num(up / down)}`] },
      { value: 1, why: "Each part alone would give the same on both sides. Together they don't, because on one side they add and on the other they work against each other.", mistake: "mirror-must-hold", work: [`1² + ${a}² is the same on both sides`] },
      { value: up * up, why: `That compares with a wave of 1. On the other side the wave is only ${num(down)}.`, mistake: "wrong-base", work: [`${num(up)}² = ${num(up * up)}`] },
    ],
    typed: { unit: "times", hint: "First add the two parts, for each side separately. Then square." },
    solution: [`On one side the two parts add up to 1 + ${a} = ${num(up)}. On the other side it's 1 − ${a} = ${num(down)}.`, `The chance goes with the square: ${num(up)}² = ${num(up * up)} and ${num(down)}² = ${num(down * down)}.`, `${num(up * up)} / ${num(down * down)} = ${num(right)}.`],
    sense: "An even wave alone is equally strong on both sides, and so is an odd one, because squaring removes its sign. Only a mixture of the two is lopsided. That's how broken parity shows itself, and it's what Wu saw.",
    proof: () => { const chance = (side: number) => 1 + 2 * a * side + a * a; return chance(1) / chance(-1); },
  };
}

/** Particles that circle each other bring in a sign of their own. */
function orbitSign(r: Random): Made {
  const L = r.int(1, 4), pair = r.pick([["two pions", [-1, -1]], ["a proton and a pion", [1, -1]], ["a K meson and a pion", [-1, -1]], ["a proton and a neutron", [1, 1]], ["a neutron and a pion", [1, -1]], ["an antiproton and a pion", [-1, -1]]] as const), own = signOf(pair[1]), turn = (-1) ** L, right = own * turn;
  return {
    question: `When particles circle each other with L units of angular momentum, their motion contributes one more factor of −1 for each unit. The signs are minus for the pion, the K meson and the antiproton, and plus for the proton and the neutron. What's the sign of ${pair[0]} with L = ${L}?`,
    right: { text: capital(signWord(right)), value: right, why: `The particles give ${signWord(own)}, and the motion gives ${signWord(turn)}. Together that's ${signWord(right)}.` },
    wrong: [
      { text: capital(signWord(-right)), value: -right, why: turn < 0 ? `That leaves out the motion, which contributes a minus when L = ${L}.` : `With L = ${L}, the motion contributes ${L} minus signs, and they cancel.`, mistake: "one-flip-of-two", work: [turn < 0 ? `Particles alone: ${signWord(own)}` : `Particles ${signWord(own)}, and one minus for the motion`] },
      { text: `${many(L, "unit")} more than the particles have`, value: "more", why: "Parity isn't an amount that grows. It's only plus or minus, and each unit of L reverses it once.", mistake: "added-not-multiplied" },
    ],
    solution: [`For the particles themselves, it's ${pair[1].map((s) => (s > 0 ? "(+1)" : "(−1)")).join(" × ")} = ${own > 0 ? "+1" : "−1"}.`, `The motion contributes ${many(L, "factor")} of −1, which makes ${turn > 0 ? "+1" : "−1"}.`, `Together that's ${own > 0 ? "(+1)" : "(−1)"} × ${turn > 0 ? "(+1)" : "(−1)"} = ${right > 0 ? "+1" : "−1"}, so ${signWord(right)}.`],
    sense: "This is how a rho meson, whose sign is minus, can break up into two pions by the strong force: the two fly apart with L = 1. The K meson and the pions have no spin, so there L has to be 0, and that way out is closed.",
    proof: () => { let s = 1; for (const one of [...pair[1], ...Array.from({ length: L }, () => -1)]) s *= one; return s; },
  };
}

const parityStories: Maker = fromCases({
  1: [],
  2: [
    (r) => {
      const [name, start, end, out] = r.pick([["K meson", "minus", "plus", "two pions"], ["Λ particle", "plus", "plus or minus, mixed", "a proton and a pion"]] as const);
      return {
        question: `A ${name} has the sign ${start}. It breaks up into ${out}, and the sign of what comes out is ${end}. Which force did it?`,
        right: ["The weak force, because the sign wasn't kept", "It's the only one that can change the parity."],
        wrong: [["The strong force, because it's by far the strongest", "The strong force respects the mirror, so it can't turn a plus into a minus or mix the two.", "mirror-must-hold"], ["The electric force, because the pieces are charged", "Electricity respects the mirror too. The charges of the pieces don't tell you which force was at work.", "mirror-must-hold"]],
        solution: ["Compare the sign before and after.", `Before it's ${start}, and after it's ${end}. So parity wasn't conserved.`, "Gravity, electricity and the strong force all conserve it. Only the weak force doesn't."],
        sense: "The lifetime points the same way. Weak decays of particles like this take around 10⁻¹⁰ to 10⁻⁸ seconds, while the strong force would need only about 10⁻²³.",
        because: "If one of the other forces had done it, the mirror image would have to be just as possible. For this decay it isn't.",
      };
    },
    (r) => {
      const pick = r.int(0, 2), [q, text, why] = ([
        ["the same mass and the same lifetime", "They might be the same particle", "Different particles nearly always have different masses and lifetimes, so two that agree in both would be a strange accident."],
        ["opposite signs of parity", "They have to be two particles, if parity is always conserved", "One particle has one sign, and a force that conserves parity can't turn it into the other."],
        ["the same mass, the same lifetime and opposite signs", "Either they're two perfect twins, or parity isn't always conserved", "The masses say one particle and the signs say two, so something everybody took for granted had to go."],
      ] as const)[pick];
      return {
        question: `Around 1953, one particle was seen to break up into two pions and another into three. Measurements showed that the two had ${q}. What does this alone suggest?`,
        right: [text, why],
        wrong: [[pick === 1 ? "They must be one particle, because both give pions" : "They must be two particles, because one particle breaks up in only one way", pick === 1 ? "Many different particles give pions, so what comes out doesn't tell you what was there before." : "Many particles have several ways to break up, each with its own chance.", "pieces-inside"], ["One had three pions inside it, and the other had two", "Pions are made out of energy during the decay. They didn't have to be inside before.", "pieces-inside"]],
        solution: ["Go through the measurements one at a time.", `Here the two have ${q}.`, why, "In 1956 Lee and Yang suggested the way out: there's one particle, and a force that doesn't conserve parity."],
        sense: "It's good detective work. When two clues contradict each other, something nobody had questioned must be false.",
        because: "Any other explanation needs something nobody had ever seen, such as a law that gives two different particles exactly the same mass and lifetime.",
      };
    },
  ],
  3: [
    () => ({
      question: "The eta meson has a mass of 548 MeV, no spin, and the sign minus. Two pions together have only about 280 MeV, so there's plenty of energy for them. Yet nobody has ever seen an eta break up into just two pions. Why?",
      right: ["Two pions would have the other sign, plus", "The forces at work here keep the sign. With no spin, the motion doesn't add a sign, so two pions make (−1) × (−1) = +1. The eta has −1."],
      wrong: [["The mass doesn't come out right, because 280 isn't 548", "The rest would go into motion, as it does in many decays. Too much mass is never a problem, only too little.", "pieces-inside"], ["The eta is made of three pions, not two", "It isn't made of pions at all. They're made at the moment of the decay.", "pieces-inside"]],
      solution: ["Check the energy first. 548 is more than 280, so that would be allowed.", "Then check the sign. Two pions without angular momentum have (−1) × (−1) = +1, but the eta has −1.", "The eta breaks up through the strong and the electric force, and both respect the mirror, so the sign can't change.", "Three pions have (−1) × (−1) × (−1) = −1. That fits, and it's one of the ways an eta usually does break up."],
      sense: "The weak force could do it, but it's so slow that the eta is gone long before. The K meson had no faster way out, so there the weak force got its chance.",
      because: "The eta lives about a hundred thousand times longer than particles of similar mass that are free to break up into two pions. Something must be holding it back, and it isn't a lack of energy.",
    }),
    (r) => {
      const who = r.pick(PEOPLE);
      return {
        question: `It's 1956. ${who} says, “Perhaps the K meson is one particle, and the weak force doesn't conserve parity.” Which experiment can decide whether that's true?`,
        right: ["See whether weak decays prefer one way along the spin arrow", "Take another weak decay, line up the spins, and compare the two directions. If the weak force doesn't respect the mirror, it should show there as well. This was Wu's test."],
        wrong: [["Measure the K meson's mass more and more precisely", "That can only show once more that the masses agree, and perfect twins would agree too. It tells you nothing about the signs, which are the other half of the puzzle.", "one-side-only"], ["See whether electric forces between atoms know left from right", "That had been tested very well, and they don't. But it says nothing about a different force.", "mirror-must-hold"]],
        solution: ["The idea says something about a force, not just about one particle.", "So look at the same force somewhere else, where you can test it directly.", "Along a spin arrow and against it are each other's mirror images. If the counts differ, nature doesn't respect the mirror.", "Lee and Yang suggested this, and Wu did it with cobalt-60."],
        sense: "A good test doesn't just repeat the puzzle. It asks nature the same question in a new place.",
        because: "If nature respected the mirror, the two directions would have to be equally common. So a lopsided count along the spin can't be explained any other way.",
      };
    },
  ],
});

/** Pairs of nuclei with protons and neutrons swapped, and the energy in MeV that takes each one apart. */
const TWINS = [["tritium", 8.48, "helium-3", 7.72], ["lithium-7", 39.24, "beryllium-7", 37.6], ["boron-11", 76.2, "carbon-11", 73.44], ["carbon-13", 97.11, "nitrogen-13", 94.11], ["nitrogen-15", 115.49, "oxygen-15", 111.96], ["oxygen-17", 131.76, "fluorine-17", 128.22]] as const;
/** How nearly equal are two things? In percent. */
function percentApart(r: Random): Made {
  const kind = r.int(0, 2);
  const [head, ask, big, small, unit, sense] = ((): [string, string, number, number, string, string] => {
    if (kind === 0) {
      const [one, a, two, b] = r.pick(TWINS);
      return [`The nuclei ${one} and ${two} are twins with protons and neutrons swapped. It takes ${num(a, 5)} MeV to pull ${one} apart, and ${num(b, 5)} MeV for ${two}.`, `What percentage more does it take for ${one} than for ${two}?`, a, b, "MeV", "The strong force treats protons and neutrons almost alike. Most of the small difference that's left comes from the electric push between the protons."];
    }
    if (kind === 1) {
      const [one, a, two, b, tail] = r.pick([["neutron", 939.57, "proton", 938.27, "That's too close to be chance, but it isn't zero."], ["charged pion", 139.57, "neutral pion", 134.98, "The electric charge makes a small difference between two particles that the strong force treats alike."], ["neutral K meson", 497.61, "charged K meson", 493.68, "They're two members of one family, nearly equal but not quite."]] as const);
      return [`A ${one} has a mass of ${num(a, 5)} MeV and a ${two} ${num(b, 5)} MeV.`, `By what percentage is the ${one} heavier than the ${two}?`, a, b, "MeV", tail];
    }
    const b = r.int(38, 60) * 100, a = b + r.pick([60, 100, 120, 150, 200, 240, 300, 400, 500]);
    return [`Two counters stand on the two sides of a source, one the mirror image of the other. In an hour the left one counts ${num(b)} electrons and the right one ${num(a)}.`, "By what percentage does the right one count more than the left one?", a, b, "electrons", "If nature respects the mirror, the counts should be equal, apart from the scatter of chance. Whether this is more than chance is the next thing to test."];
  })();
  const gap = big - small, right = (gap / small) * 100;
  return {
    question: `${head} ${ask}`,
    right: { value: right, why: `The difference is ${num(gap)}, and ${num(gap)} / ${num(small, 5)} × 100 = ${num(right)}%.` },
    wrong: [
      { value: gap, why: `That's the difference in ${unit}. A percentage compares it with the whole.`, mistake: "stopped-early", work: [`${num(big, 5)} − ${num(small, 5)} = ${num(gap)}`] },
      { value: gap / small, why: "That's the fraction as a plain number. For a percentage, multiply by 100.", mistake: "stopped-early", work: [`${num(gap)} / ${num(small, 5)} = ${num(gap / small)}`] },
      { value: (big / small) * 100, why: "That compares the whole of one with the whole of the other. The question only asks how much is extra.", mistake: "wrong-base", work: [`${num(big, 5)} / ${num(small, 5)} × 100 = ${num((big / small) * 100)}`] },
    ],
    typed: { unit: "%", hint: "Take the difference, divide by the one that comes after “than,” and multiply by 100." },
    solution: [`How much more is it? ${num(big, 5)} − ${num(small, 5)} = ${num(gap)} ${unit}.`, `Compare that with the one after “than”: ${num(gap)} / ${num(small, 5)} = ${num(gap / small)}. As a percentage, that's ${num(right)}%.`],
    sense,
    proof: () => solve((p) => small * (1 + p / 100) - big, 0, 100),
  };
}
/** How many times as many? */
function countsCompared(r: Random): Made {
  const down = r.int(30, 90) * 100, share = r.pick([0.4, 0.45, 0.5, 0.55, 0.6, 0.65, 0.7, 0.75, 0.8]), up = Math.round((down * share) / 50) * 50, flip = r.chance(0.4), [high, low] = flip ? ["below", "above"] : ["against the spin arrow", "along the spin arrow"];
  return {
    question: `Cobalt nuclei are lined up in the cold. ${flip ? "Their spin arrows point up. " : ""}Over the same time, ${num(down)} electrons are counted ${flip ? "straight below" : "straight against the spin arrow"} the crystal and ${num(up)} ${flip ? "straight above it" : "straight along it"}. How many times as many come out ${high} as ${low}?`.replace("against the spin arrow the crystal", "against the spin arrow"),
    right: { value: down / up, why: `${num(down)} / ${num(up)} = ${num(down / up)}.` },
    wrong: [
      { value: up / down, why: `You compared the wrong way around. The question ends with “as ${low},” so that's the count you divide by.`, mistake: "wrong-base", work: [`${num(up)} / ${num(down)} = ${num(up / down)}`] },
      { value: down - up, why: "That's how many more there are, not how many times as many.", mistake: "wrong-base", work: [`${num(down)} − ${num(up)} = ${num(down - up)}`] },
      { value: down / (down + up), why: "That's the fraction of all the electrons that were counted. The question compares the two sides with each other.", mistake: "wrong-base", work: [`${num(down)} + ${num(up)} = ${num(down + up)}`, `${num(down)} / ${num(down + up)} = ${num(down / (down + up))}`] },
    ],
    typed: { unit: "times", hint: "Divide one count by the other. Which one comes after the last “as”?" },
    solution: ["If nature respected the mirror, the two counts would be equal and their ratio would be 1.", `Here it's ${num(down)} / ${num(up)} = ${num(down / up)}.`],
    sense: "If the ratio differs from 1 by more than chance can explain, the mirror image of this decay doesn't happen.",
    proof: () => { let left = down, k = 0; for (; left >= up; k++) left -= up; return k + left / up; },
  };
}
/** Wu's formula used forward: 1 − (v/c) × line-up × cos(angle). */
function wuForward(r: Random): Made {
  const v = r.pick([0.4, 0.5, 0.6, 0.65, 0.7, 0.75]), P = r.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9]), a = v * P, low = 1 - a, high = 1 + a;
  const head = `Electrons from cobalt-60 come out at ${v} of the speed of light. The nuclei are lined up to ${num(P * 100)}%. The count in a direction goes with 1 − (speed) × (line-up) × cos(angle from the spin arrow)`;
  if (r.chance(0.4)) {
    const N = r.pick([200, 400, 500, 800, 1000, 1500, 2000]), angle = r.pick([0, 60, 120, 180] as const), c = { 0: 1, 60: 0.5, 120: -0.5, 180: -1 }[angle], right = N * (1 - a * c);
    return {
      question: `${head}. When it's warm and there's no line-up, a counter shows ${num(N)} electrons a minute. How many does it show in the cold, at ${angle}° from the spin arrow?`,
      right: { value: right, why: `1 − ${v} × ${P} × ${c < 0 ? `(${num(c)})` : num(c)} = ${num(1 - a * c)}, and ${num(1 - a * c)} × ${num(N)} = ${num(right)}.` },
      wrong: [
        { value: N * (1 + a * c), why: angle < 90 ? "You let more of them come out toward the arrow. They prefer the side against it, so there are fewer here." : "Beyond 90° the cosine is below zero. The two minus signs make a plus, so there are more here, not fewer.", mistake: "one-flip-of-two", work: [`1 + ${v} × ${P} × ${c < 0 ? `(${num(c)})` : num(c)} = ${num(1 + a * c)}`, `${num(1 + a * c)} × ${num(N)} = ${num(N * (1 + a * c))}`] },
        { value: N * (1 - v * c), why: `You left out the line-up. Only some of the nuclei point along the field, and the rest hide the effect.`, mistake: "one-side-only", work: [`1 − ${v} × ${c < 0 ? `(${num(c)})` : num(c)} = ${num(1 - v * c)}`] },
        { value: N, why: "That's the count without any preference. In the cold the nuclei are lined up, and the preference shows.", mistake: "mirror-must-hold", work: ["The same in all directions"] },
      ],
      typed: { unit: "electrons", hint: angle === 180 || angle === 0 ? `The cosine of ${angle}° is ${num(c)}.` : `The cosine of ${angle}° is ${num(c)}. Watch the signs.` },
      solution: [`The cosine of ${angle}° is ${num(c)}.`, `So the count is 1 − ${v} × ${P} × ${c < 0 ? `(${num(c)})` : num(c)} = ${num(1 - a * c)} times what it is without line-up.`, `That makes ${num(1 - a * c)} × ${num(N)} = ${num(right)} electrons a minute.`],
      sense: `At 90° it would still be ${num(N)}. ${angle < 90 ? "On the side the arrow points to, there are fewer." : "On the side away from the arrow, there are more."}`,
      proof: () => { const e = [Math.sin((angle * Math.PI) / 180), Math.cos((angle * Math.PI) / 180)], spin = [0, 1]; return N * (1 - v * P * (e[0] * spin[0] + e[1] * spin[1])); },
    };
  }
  return {
    question: `${head}. How many times as many come out straight against the arrow as straight along it?`,
    right: { value: high / low, why: `Along the arrow it's 1 − ${v} × ${P} = ${num(low)}, and against it 1 + ${v} × ${P} = ${num(high)}. Then ${num(high)} / ${num(low)} = ${num(high / low)}.` },
    wrong: [
      { value: (1 + v) / (1 - v), why: `That's for nuclei that are all lined up. Here it's only ${num(P * 100)}%.`, mistake: "one-side-only", work: [`${num(1 + v)} / ${num(1 - v)} = ${num((1 + v) / (1 - v))}`] },
      { value: high, why: "That compares with the average over all directions, but the other side has fewer than the average.", mistake: "wrong-base", work: [`1 + ${v} × ${P} = ${num(high)}`] },
      { value: 1, why: "That's what the mirror asks for, and what everybody expected. The weak force doesn't respect the mirror.", mistake: "mirror-must-hold", work: ["Along and against are mirror images, so both are equal."] },
      { value: low / high, why: "You compared the wrong way around. More of them fly against the arrow, so the number has to be above 1.", mistake: "wrong-base", work: [`${num(low)} / ${num(high)} = ${num(low / high)}`] },
    ],
    typed: { unit: "times", hint: "Along the arrow the cosine is 1, and against it −1. Work out both counts, then divide." },
    solution: [`Straight along the arrow the cosine is 1, so the count is 1 − ${v} × ${P} = ${num(low)}.`, `Straight against it the cosine is −1, so the count is 1 + ${v} × ${P} = ${num(high)}.`, `${num(high)} / ${num(low)} = ${num(high / low)}.`],
    sense: "Better line-up and faster electrons both make the two sides more unequal. Without either one, the ratio would be 1.",
    proof: () => { const line = (cos: number) => { let sum = 0; for (let i = 0; i < 1000; i++) sum += i < 500 * (1 + P) ? 1 - v * cos : 1 + v * cos; return sum / 1000; }; return line(-1) / line(1); },
  };
}
/** Harder: backward, over a whole half of space, or against the scatter of chance. */
function lopsidedStretch(r: Random): Made | null {
  const kind = r.int(0, 2);
  if (kind === 0) {
    const v = r.pick([0.5, 0.6, 0.7, 0.75]), P = r.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8]), ratio = round((1 + v * P) / (1 - v * P), 4), a = (ratio - 1) / (ratio + 1), right = (a / v) * 100;
    return {
      question: `Electrons leave cobalt nuclei at ${v} of the speed of light. The count goes with 1 − (speed) × (line-up) × cos(angle from the spin arrow). ${num(ratio, 4)} times as many come out straight against the arrow as straight along it. What percentage is the line-up?`,
      right: { value: right, why: `Speed times line-up is (${num(ratio, 4)} − 1) / (${num(ratio, 4)} + 1) = ${num(a)}, and ${num(a)} / ${v} = ${num(right / 100)}.` },
      wrong: [
        { value: a * 100, why: `That's speed times line-up together. You still have to divide by the speed, ${v}.`, mistake: "stopped-early", work: [`${num(ratio - 1)} / ${num(ratio + 1)} = ${num(a)}`] },
        { value: ((ratio - 1) / v) * 100, why: "You treated the ratio as 1 plus the effect. But the side along the arrow has lost as much as the other side has gained.", mistake: "one-side-only", work: [`${num(ratio, 4)} − 1 = ${num(ratio - 1)}`, `${num(ratio - 1)} / ${v} = ${num((ratio - 1) / v)}`] },
        { value: v * a * 100, why: "You multiplied by the speed. The effect is speed times line-up, so to get the line-up you have to divide.", mistake: "wrong-base", work: [`${num(a)} × ${v} = ${num(a * v)}`] },
      ],
      typed: { unit: "%", hint: "Call speed times line-up a. Then (1 + a) / (1 − a) is the given ratio, and you can solve for a." },
      solution: [`Let a stand for speed × line-up. Against the arrow the count is 1 + a, and along it 1 − a.`, `So (1 + a) / (1 − a) = ${num(ratio, 4)}. Multiply out, and you get 1 + a = ${num(ratio, 4)} − ${num(ratio, 4)} a.`, `That gives ${num(ratio + 1, 4)} a = ${num(ratio - 1, 4)}, so a = ${num(a)}.`, `The line-up is a / speed = ${num(a)} / ${v} = ${num(right / 100)}, or ${num(right)}%.`],
      sense: "In Wu's experiment the nuclei fell out of line within minutes as the crystal warmed up, and the two counts came together again.",
      proof: () => 100 * solve((p) => (1 + v * p) / (1 - v * p) - ratio, 0, 1),
    };
  }
  if (kind === 1) {
    const v = r.pick([0.5, 0.6, 0.7, 0.75]), P = r.pick([0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1]), a = v * P, right = (0.5 + a / 4) * 100;
    return {
      question: `The spin arrows of cobalt nuclei point up, lined up to ${num(P * 100)}%, and the electrons leave at ${v} of the speed of light. The count in a direction goes with 1 − ${v} × ${P} × cos(angle from the arrow). What percentage of all the electrons go into the lower half of space?`,
      right: { value: right, why: `Over the lower half the cosine averages −½, so the average count there is 1 + ${num(a)} / 2 = ${num(1 + a / 2)}. Half of all directions lie there, which makes ${num(right)}%.` },
      wrong: [
        { value: (0.5 + a / 2) * 100, why: "That would be right if all of them flew straight up or straight down. Most fly at a slant, and there the preference is weaker.", mistake: "one-side-only", work: [`(1 + ${num(a)}) / 2 = ${num(0.5 + a / 2)}`] },
        { value: 50, why: "That's what the mirror asks for. The weak force prefers the side against the arrow.", mistake: "mirror-must-hold", work: ["Half of the directions, so half of the electrons"] },
        { value: (a / 4) * 100, why: "That's only the extra that the lower half gets. You still have to add its fair share of 50%.", mistake: "stopped-early", work: [`${num(a)} / 4 = ${num(a / 4)}`] },
      ],
      typed: { unit: "%", hint: "All values of the cosine from −1 to 1 are equally common in space. What's the average over the lower half?" },
      solution: ["In space, every value of the cosine is equally common. It's a fact about spheres: slices of equal height have equal surface.", "In the lower half the cosine runs from −1 to 0, so on average it's −½.", `The average count there is 1 + ${num(a)} × ½ = ${num(1 + a / 2)}, and in the upper half it's ${num(1 - a / 2)}.`, `So the lower half gets ${num(1 + a / 2)} / 2 = ${num(0.5 + a / 4)} of them all, or ${num(right)}%.`],
      sense: "This is always less lopsided than straight up against straight down, because electrons that fly out sideways show no preference. That's why it pays to put a counter close to the axis, as Wu did.",
      proof: () => (100 * area((c) => 1 - a * c, -1, 0)) / area((c) => 1 - a * c, -1, 1),
    };
  }
  const N = r.pick([400, 900, 1600, 2500, 3600, 4900, 6400, 8100, 10000, 22500, 40000]), root = Math.sqrt(N), k = r.pick([0.5, 1.5, 2, 3, 4, 5, 6, 8]), gap = k * root, high = (N + gap) / 2, low = (N - gap) / 2;
  if (!Number.isInteger(high) || gap / N > 0.3) return null;
  const known = k >= 3;
  return {
    question: `Two counters are mirror images of each other. One counts ${num(high)} electrons, the other ${num(low)}. If nature respects the mirror, the difference is pure chance, and typically about as large as the square root of the total count. How many times that typical size is the difference here?`,
    right: { value: k, why: `The difference is ${num(gap)}, the total is ${num(N)}, and √${num(N)} = ${num(root)}. So it's ${num(gap)} / ${num(root)} = ${num(k)} times.` },
    wrong: [
      { value: gap / Math.sqrt(high), why: "You took the root of one count only. The scatter comes from both counters together.", mistake: "one-side-only", work: [`√${num(high)} = ${num(Math.sqrt(high), 4)}`, `${num(gap)} / ${num(Math.sqrt(high), 4)} = ${num(gap / Math.sqrt(high))}`] },
      { value: gap, why: "That's the difference itself. You still have to compare it with what chance alone does.", mistake: "stopped-early", work: [`${num(high)} − ${num(low)} = ${num(gap)}`] },
      { value: gap / N, why: "You compared with the total. But chance doesn't scatter by the whole count, only by about its square root.", mistake: "wrong-base", work: [`${num(gap)} / ${num(N)} = ${num(gap / N)}`] },
    ],
    typed: { unit: "times", hint: "First find the difference and the total. Then take the square root of the total." },
    solution: [`The difference is ${num(high)} − ${num(low)} = ${num(gap)}.`, `The total is ${num(N)}, so chance alone typically gives about √${num(N)} = ${num(root)}.`, `So it's ${num(gap)} / ${num(root)} = ${num(k)} times the typical size.`],
    sense: known ? `Chance alone does this ${k === 3 ? "only about once in 400 tries" : "so rarely that you can rule it out"}. Something here ${k === 3 ? "is worth a closer look" : "knows left from right"}.` : "There's nothing special about a difference like this. You'd need many more counts before you could say anything about the mirror.",
    proof: () => { let spread = 0; for (let i = 0; i < N; i++) spread += 1; return (high - low) / solve((s) => s * s - spread, 0, N); },
  };
}

/** Swaps on a neutrino: the mirror changes the hand, antimatter changes the kind. Only two of the four are found in nature. */
function swapChain(r: Random): Made {
  const steps = Array.from({ length: r.int(2, 4) }, () => r.pick(["mirror", "anti"] as const)), start = r.chance(0.5);
  const mirrors = steps.filter((s) => s === "mirror").length, antis = steps.length - mirrors, left = start === (mirrors % 2 === 0), matter = start === (antis % 2 === 0);
  const name = (isLeft: boolean, isMatter: boolean) => `${isLeft ? "left" : "right"}-handed ${isMatter ? "neutrino" : "antineutrino"}`, exists = left === matter;
  const say = (isLeft: boolean, isMatter: boolean) => `A ${name(isLeft, isMatter)}, ${isLeft === isMatter ? "which is found in nature" : "which isn't found in nature"}`;
  const often = (n: number) => ["zero times", "once", "twice", "three times", "four times"][n];
  const told = steps.map((s) => (s === "mirror" ? "a mirror image" : "matter swapped for antimatter")).join(", then ");
  return {
    question: `Start with a ${name(start, start)}, which is found in nature. Now make these changes one after the other: ${told}. What do you get?`,
    right: { text: say(left, matter), value: name(left, matter), why: `The mirror is used ${often(mirrors)}, so the hand is ${mirrors % 2 ? "changed" : "as before"}. The swap to antimatter is used ${often(antis)}, so the kind is ${antis % 2 ? "changed" : "as before"}. ${exists ? "Left-handed neutrinos and right-handed antineutrinos" : "Of the four, only left-handed neutrinos and right-handed antineutrinos"} are found.` },
    wrong: [[!left, matter], [left, !matter], [!left, !matter]].map(([a, b]) => ({
      text: say(a, b), value: name(a, b), mistake: "one-flip-of-two",
      why: a !== left && b !== matter ? `Neither the hand nor the kind fits. The mirror is used ${often(mirrors)} and the other swap ${often(antis)}.` : a !== left ? `The hand is wrong. Only the mirror changes it, and that's used ${often(mirrors)}.` : `The kind is wrong. Only the swap to antimatter changes it, and that's used ${often(antis)}.`,
    })),
    solution: ["Keep two columns, one for the hand and one for the kind. A mirror changes only the hand, and swapping matter and antimatter changes only the kind.", `The mirror is used ${often(mirrors)}. That's ${mirrors % 2 ? "odd, so the hand is changed" : "even, so the hand is what it was at the start"}, and it's ${left ? "left" : "right"}-handed.`, `The other swap is used ${often(antis)}. That's ${antis % 2 ? "odd, so the kind is changed" : "even, so the kind is what it was at the start"}, and it's ${matter ? "a neutrino" : "an antineutrino"}.`, `Only left-handed neutrinos and right-handed antineutrinos have ever been caught, so this one is ${exists ? "found" : "not found"} in nature.`],
    sense: "One swap alone always leads to something nobody has ever caught. Both together lead back to something real, and that's the double mirror of the lesson.",
    proof: () => { let h = start, k = start; for (const s of steps) if (s === "mirror") h = !h; else k = !k; return name(h, k); },
  };
}

/** Which way do the light particles fly: Wu's experiment with every combination of swaps. */
function wuWorlds(r: Random): Made {
  const anti = r.chance(0.5), mirror = r.chance(0.5), way = r.pick(["up", "down", "north", "south", "east", "west"] as Way[]), axis = WAYS[way].findIndex((c) => c !== 0), [place, , swaps] = MIRRORS.find(([, n]) => n === axis)!;
  const real = anti ? way : OPPOSITE[way], seen = mirror ? OPPOSITE[real] : real, what = anti ? "positrons" : "electrons", nuclei = anti ? "anti-cobalt nuclei" : "cobalt nuclei";
  const arrow = way === "up" || way === "down" ? `straight ${way}` : way, there = mirror ? " in the mirror" : "";
  return {
    question: `${capital(nuclei)} are lined up with their spin arrows pointing ${arrow}. ${mirror ? `You see the experiment only in a mirror that ${place} of it.` : "You watch the experiment directly, without a mirror."} Which way do most of the ${what} fly${there}?`.replace("floor of it", "floor below it"),
    right: { text: `Most fly ${seen}`, value: seen, why: `${anti ? "Antimatter prefers the direction along the spin arrow" : "Ordinary matter prefers the direction against the spin arrow"}, which is ${real}. ${mirror ? "The flight points at the mirror, so in there it's reversed." : "There's no mirror, so that's what you see."}` },
    wrong: [
      { text: `Most fly ${OPPOSITE[seen]}`, value: OPPOSITE[seen], mistake: "one-flip-of-two", why: mirror && anti ? "Two things are swapped here, matter for antimatter and left for right. Count both." : mirror ? `That's what happens in the room: ${real}. In the mirror, a flight that points at the glass is reversed.` : anti ? "Ordinary cobalt would do that. Antimatter prefers the other side." : "Anti-cobalt would do that. Ordinary matter sends them against the spin arrow." },
      { text: "The same number fly both ways", value: "equal", mistake: "mirror-must-hold", why: "That's what everybody expected before 1956. But the decay comes from the weak force, which doesn't treat the two sides alike." },
    ],
    solution: [`Start with the real experiment. ${anti ? "Antimatter is right-handed where matter is left-handed, so its positrons go mostly along the spin arrow" : "In ordinary cobalt the electrons go mostly against the spin arrow"}, which is ${real}.`, ...(mirror ? [swaps, `So a flight ${real} becomes a flight ${seen}. The spin arrow stands for a turning, and since it points at the mirror, it stays ${way}.`] : ["There's no mirror, so nothing else is reversed.", `Most of the ${what} fly ${seen}.`])],
    sense: anti === mirror ? "Here most fly against the spin arrow, as in Wu's experiment. " + (anti ? "The two swaps have canceled." : "Nothing was swapped.") : "Here most fly along the spin arrow. With ordinary cobalt, seen directly, that never happens.",
    proof: () => { let s = -1; if (anti) s = -s; if (mirror) s = -s; return s > 0 ? way : OPPOSITE[way]; },
  };
}

const bothMirrors: Maker = fromCases({
  1: [
    (r) => {
      const [anti, plain, charge, no] = r.pick([["positron", "electron", "Its charge", "curves the other way"], ["antiproton", "proton", "Its charge", "curves the other way"], ["anti-hydrogen nucleus", "hydrogen nucleus", "Its charge", "curves the other way"]] as const);
      return {
        question: `What is opposite in ${/^[aeiou]/.test(anti) ? "an" : "a"} ${anti}, compared with ${/^[aeiou]/.test(plain) ? "an" : "a"} ${plain}?`,
        right: [`${charge}, and the hand that the weak force prefers in it`, `In a magnetic field it ${no}. Its mass, and everything that depends on mass, is the same.`],
        wrong: [["Its mass, which is below zero", "Its mass is the same and above zero. It takes just as hard a push to get it moving.", "anti-everything"], ["Everything about it: its charge, its mass and the way it falls", "Only the charge and the hand are swapped. Anti-hydrogen has been seen to fall down.", "anti-everything"]],
        solution: ["Each kind of particle has a partner with the same mass and the opposite charge.", `In a magnetic field it curves just as much as the ${plain}, but to the other side. So its charge is opposite and its mass is the same.`, "The weak force also treats it as right-handed where it treats the usual one as left-handed, so the hand is swapped too."],
        sense: "When the two meet, both masses turn into radiation or lighter particles. If one mass were below zero, they'd cancel without a flash.",
        because: "Making a pair like this costs the mass of both, which is twice the mass of one. If one of them had a mass below zero, the pair would cost nothing.",
      };
    },
    (r) => {
      const thing = r.pick(["A cloud of anti-hydrogen atoms", "A drop of anti-water", "A small anti-iron ball"]);
      return {
        question: `${thing} is released in an empty chamber on Earth. ${r.pick(["Which way does it go?", "What does gravity do to it?"])}`,
        right: ["It falls down, as ordinary matter does", "Gravity goes with mass and energy, and those are the same. CERN saw anti-hydrogen fall in 2023."],
        wrong: [["It rises, because matter pushes it away", "The charges are swapped, but gravity doesn't care about charge. It goes with mass and energy.", "anti-everything"], ["It floats, because gravity doesn't act on it", "Gravity acts on everything that has energy, even on light.", "anti-everything"]],
        solution: ["Swapping matter and antimatter reverses the charges.", "Gravity doesn't care about charge. It pulls on mass and energy, and those are the same as before.", "So it falls down. The first test with anti-hydrogen agreed with this, within its accuracy."],
        sense: "The chamber has to be empty because if it touched any air, or the wall, it would vanish in a flash along with some ordinary atoms.",
        because: "A photon is its own antiparticle, and starlight bends toward the Sun. So being “anti” can't mean being pushed away.",
      };
    },
    (r) => {
      const place = r.pick(["A star of antimatter shines, with anti-hydrogen in its gas", "A lamp filled with anti-hydrogen shines"]);
      return {
        question: `${place}. How does its light compare with the light of ordinary hydrogen?`,
        right: ["It has exactly the same colors as ours", "The colors come from electric forces, which don't change when all the charges are swapped."],
        wrong: [["It has the opposite colors from ours", "Swapping all the charges leaves every push and pull as it was. So the atom has the same energies, and the same colors.", "anti-everything"], ["It gives off anti-light, which we couldn't see", "The photon is its own antiparticle, so there's only one kind of light.", "anti-everything"]],
        solution: ["In anti-hydrogen a positron orbits an antiproton, so both charges are swapped.", "Plus and minus still attract just as strongly, and the masses are the same.", "So the atom has the same energies and gives off the same colors."],
        sense: "At CERN, one of these colors has been compared with the one from ordinary hydrogen. They agree to about a part in a trillion.",
        because: "Swap the names plus and minus in every book on electricity, and no result would change. An anti-atom is that swap made real.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE);
      const bad = r.some([["Send a photo of a person raising the right hand", "They have to put the dots on a screen, and you can't tell them which side to start from."], ["Say that it's the side away from the human heart", "They've never seen a human, and if they have hearts themselves, those could be anywhere."], ["Say that DNA is twisted like a right-handed screw", "Life on their planet may have started with the other hand. Then their own molecules would tell them the opposite."], ["Say which way a compass needle swings near a wire", "For that, they have to know which end we call north, and to tell them that you need left and right again."], ["Say that it's the way a clock's hands move when they pass the top", "They've never seen our clocks, and might build theirs to run the other way."]] as const, 2);
      return {
        question: `${who} talks by radio with someone in a distant galaxy, who understands our words for up, down, forward and spin, but not for right and left. Which message can really explain “right”?`,
        right: ["Let them see where lined-up cobalt nuclei send electrons", "They line up the nuclei and see on which side most of the electrons come out. The weak force itself knows the difference, so the experiment gives the same answer in every laboratory made of matter."],
        wrong: bad.map(([a, b]) => [a, b, "agreement-as-fact"]),
        solution: ["The message has to point to something nature decides, not to something we agreed on or something that started by chance.", "Gravity, electricity and the strong force all work the same in the mirror, so no experiment with them can help.", "The weak force doesn't. In Wu's experiment, if you look from the side where most of the electrons come out, the nuclei turn clockwise.", "Once they know “clockwise,” they can work out “right.”"],
        sense: "Before 1957, the correct answer to this question would have been that it can't be done.",
        because: "Suppose the friend built everything in mirror image by mistake. In all the other experiments nothing would look wrong. Only here do the electrons come out on the other side, and that gives the mistake away.",
      };
    },
  ],
  2: [
    (r) => {
      const [device, does] = r.pick([["a clock that ticks once for every 1,000 electrons that lined-up cobalt nuclei send up into a counter", "runs at the same pace"], ["a toy car that steers left or right by comparing the electrons counted above and below lined-up nuclei", "drives the mirrored path"], ["a door that opens when more electrons go up than down from lined-up nuclei", "works just as well"]] as const);
      const ask = r.int(0, 1);
      return {
        question: `Think of ${device}. ${ask ? "Someone builds its exact mirror image from ordinary matter. Does the copy work like a mirror image of the first one?" : `Someone wants a mirror copy that ${does}. How must it be built?`}`,
        right: ask ? ["No. In the copy the electrons go mostly to the wrong side", "Ordinary matter sends them against the spin arrow, in every copy. In the mirror image they fly along it."] : ["As a mirror image, and out of antimatter", "Each of the two swaps reverses the preference of the weak force. Together they cancel, nearly exactly."],
        wrong: ask ? [["Yes. A good mirror copy of a machine always works", "That's true of machines with gears, springs and wires. This one uses the weak force.", "mirror-must-hold"], ["Yes, but only if the two are far apart", "Distance has nothing to do with it. The laws don't care about the place, but the weak force does care about the mirror.", "mirror-must-hold"]] : [["As a mirror image, out of ordinary matter", "Then most electrons go to the wrong side, because ordinary matter still sends them against the spin arrow.", "mirror-must-hold"], ["With the same shape, but out of antimatter", "Antimatter sends its positrons to the other side. One swap alone isn't enough.", "one-flip-of-two"]],
        solution: ["The heart of the device is a decay by the weak force, which knows left from right.", "In the mirror image, a spin arrow that points at the mirror stays, but the flight of the electrons is reversed.", "Real cobalt doesn't do that, but anti-cobalt does.", "So a mirror copy that works has to be made of antimatter."],
        sense: "For a music box, a car or a computer, the mirror copy alone would do. Hardly anything in daily life uses the weak force.",
        because: "Count the swaps. The mirror is one and antimatter is another, and each of them reverses the weak force's preference. So it only comes out as before if you make both swaps or neither.",
      };
    },
  ],
  3: [
    (r) => {
      const [greets, who] = r.pick([["You told your friend to greet you with the right hand", "a friend in a distant galaxy, known only by radio"], ["You agreed that both ships will fly past each other on the right side", "a crew from a distant galaxy, known only by radio"]] as const), hand = greets.includes("hand") ? "The friend holds out the left hand" : "The other ship comes on the left side";
      return {
        question: `You explained “right” with Wu's experiment to ${who}. ${greets}. Now you meet in space. ${hand}. What's the first thing you should think of?`,
        right: ["Keep away, because they may be made of antimatter", "Then their nuclei were anti-cobalt. Most of the positrons came out on the other side, so they learned the wrong hand."],
        wrong: [["Nothing special. They just forgot what you said", "Maybe. But there's one honest reason for exactly this mistake, and it's deadly, because a touch would turn both of you into radiation.", "agreement-as-fact"], ["Their laws of nature are different from ours", "They follow the same laws. The same law sends the electrons of matter one way and the positrons of antimatter the other.", "result-shows-law"]],
        solution: ["The message used the weak force, and the side where most of the light particles come out.", "That's exactly where matter and antimatter differ. Anti-cobalt sends them mostly to the other side.", "Someone made of antimatter would do everything right and still learn the opposite hand.", "Matter and antimatter vanish together in a flash, so don't go any closer."],
        sense: "You could find this out by radio beforehand, using the small crack that was discovered in the K mesons in 1964.",
        because: "If you swap left and right and also matter and antimatter, the weak force looks the same again. So nothing in Wu's experiment itself could have warned either of you.",
      };
    },
    (r) => {
      const same = r.chance(0.5);
      return {
        question: `You ask by radio: “Watch the decays of long-lived neutral K mesons into an electron or a positron. Is the slightly more common light particle the same kind as the ones in your atoms?” The answer is ${same ? "yes" : "no"}. What do you learn?`,
        right: same ? ["The friend is made of antimatter", "The positron is the more common one everywhere. If the friend's atoms have positrons in them, they're anti-atoms."] : ["The friend is made of matter, like us", "The positron is the more common one, for us and for everybody. It isn't in our atoms, and it isn't in the friend's."],
        wrong: [[same ? "The friend is made of matter, like us" : "The friend is made of antimatter", `For us the answer is no, because the positron is slightly more common and our atoms have electrons. ${same ? "The friend gave the opposite answer." : "The friend gave the same answer as we would."}`, "one-flip-of-two"], ["Nothing. They may use the names the other way around", "That's why the question doesn't name the charge. It only asks whether two things are the same, and you don't need an agreement for that.", "all-is-relative"]],
        solution: ["These K mesons decay the same way everywhere, whoever is watching. The positron comes about 301 times for every 299 electrons.", "Our atoms have electrons, so for us the answer is no.", `The friend says ${same ? "yes, so the friend's atoms have positrons, and that's antimatter" : "no, so the friend's atoms have electrons too, and that's matter"}.`],
        sense: "It works because you can ask “the same or not?” without any words for plus, minus, left or right.",
        because: "The long-lived neutral K meson is a fixed mixture of matter and antimatter, the same one for everybody. So it's a neutral judge between the two.",
      };
    },
    (r) => {
      const [which, exact, why, m] = r.pick([
        ["the mirror alone", "The weak force breaks it, and by a lot", "Wu saw far more electrons on one side than on the other.", "mirror"],
        ["matter and antimatter swapped, and nothing else", "The weak force breaks it, and by a lot", "Anti-cobalt prefers the other side of the spin arrow. And a swapped neutrino would be a left-handed antineutrino, which nobody has ever caught.", "anti"],
        ["the mirror and antimatter together", "It nearly holds, but has a small crack", "In 1964 about one in 500 decays of a certain kind broke this rule.", "double"],
        ["the mirror, antimatter and the film run backward, all three at once", "It holds exactly, as far as anyone knows", "Our best theories demand it, and every test so far agrees.", "triple"],
      ] as const);
      const others = ["The weak force breaks it, and by a lot", "It nearly holds, but has a small crack", "It holds exactly, as far as anyone knows"].filter((t) => t !== exact);
      return {
        question: `Think of this change: ${which}. How good a symmetry of nature is that?`,
        right: [exact, why],
        wrong: others.map((t) => [t, t.startsWith("It holds exactly") ? "People believed that about each of these changes for a while, until somebody looked." : t.startsWith("It nearly holds") ? (m === "triple" ? "Nobody has found a crack here. The mirror with antimatter has one, and the backward film has one that just makes up for it." : "This is no small effect. In Wu's experiment the two sides were plainly different.") : m === "double" ? "Each of the two alone is broken by a lot. Together the two breaks cancel, except for a small remainder." : "Each part of it alone is broken. But when you do all three at once, the breaks make up for each other.", t.startsWith("It holds exactly") ? "mirror-must-hold" : "one-flip-of-two"]),
        solution: ["Go through the discoveries in order.", "In 1957 people found that the mirror alone fails for the weak force, and so does swapping matter and antimatter alone.", "In 1964 the K mesons showed that the two together are nearly right, but have a small crack.", "The film run backward has a crack of the same size. All three at once still hold in every test."],
        sense: "Gravity, electricity and the strong force respect every one of these changes. Only the weak force makes the difference.",
        because: m === "triple" ? "If the double mirror and the backward film are cracked by the same amount, the triple change can still be exact, and that's just what's been measured." : m === "double" ? "Swap a neutrino's hand and also its kind, and you get a right-handed antineutrino, which does exist. But the K mesons show that the match isn't perfect." : "Do it to a neutrino, and you get something nobody has ever caught. So this change can't be a symmetry.",
      };
    },
  ],
});

/** How rare it is that chance alone makes something tidy. */
function tidyByChance(r: Random): Made {
  const n = r.int(5, 14), way = 2 ** n, kind = r.int(0, 2);
  const [story, all, start] = [
    [`A box holds ${n} atoms that fly around freely, each as often in the left half as in the right. You take lots of photographs`, "all of them in the left half", "One photograph in how many shows"],
    [`Someone tosses ${n} coins at once, again and again`, "all of them heads up", "One throw in how many shows"],
    [`${n} tiny iron grains cool far from any magnet. Each one ends up with its magnetism pointing up or down, equally often. You do it many times`, "all of them pointing up", "One try in how many ends with"],
  ][kind];
  return {
    question: `${story}. ${start} ${all}?`,
    right: { value: way, why: `Each one has a chance of ½, and they all have to agree. ½ multiplied ${n} times is 1/${num(way)}.` },
    wrong: [
      { value: 2 * n, why: `You multiplied 2 by ${n}. But every new one doubles the number of possible patterns, so you have to multiply 2 by itself.`, mistake: "added-not-multiplied", work: [`2 × ${n} = ${2 * n}`] },
      { value: n * n, why: "It grows much faster than a square, because each new one doubles it.", mistake: "grows-alike", work: [`${n} × ${n} = ${n * n}`] },
      { value: way / 2, why: "You counted one too few. The first one has to come out this way too.", mistake: "one-side-only", work: [`2 multiplied ${n - 1} times = ${num(way / 2)}`] },
    ],
    typed: { unit: "", hint: "With one, it's one in 2. With two, it's one in 4. How does it go on?" },
    solution: [`Each has two ways to come out, so the number of patterns for ${n} of them is 2 × 2 × 2 and so on, with ${n} twos.`, `That makes ${num(way)} patterns, all equally likely.`, `Only one of those patterns has ${all}, so it happens once in ${num(way)}.`],
    sense: `No law forbids it, and with ${n} you could wait for it to happen. But an egg has about 10²⁵ atoms. For them the number would have more than 10²⁴ digits, so nobody will ever see it, and that's all there is behind the one-way world.`,
    proof: () => { let found = 0; for (let pattern = 0; pattern < way; pattern++) if (pattern === way - 1) found++; return way / found; },
  };
}
/** Sending a bounced ball back is not the backward film. */
function sendBack(r: Random): Made {
  const e = r.pick([0.4, 0.5, 0.6, 0.7, 0.75, 0.8]), v = r.pick([2, 3, 4, 5, 6, 8, 10]), after = v * e, again = after * e, [ball, wall] = r.pick([["a tennis ball", "a wall"], ["a toy cart", "a rubber stop"], ["a steel ball", "a steel plate"], ["a billiard ball", "the cushion"], ["a clay marble", "a stone block"]] as const), it = ball.split(" ").slice(1).join(" ");
  return {
    question: `${capital(ball)} rolls into ${wall} at ${v} m/s and leaves at ${num(after)} m/s. At every bounce it keeps the same fraction of its speed. In a film run backward, the ${it} would come in at ${num(after)} m/s and leave at ${v}. Now try it for real and send the ${it} back at ${num(after)} m/s. How fast does it leave?`,
    right: { value: again, why: `It keeps ${num(after)} / ${v} = ${e} of its speed at every bounce, and ${e} × ${num(after)} = ${num(again)} m/s.` },
    wrong: [
      { value: v, why: `That's what the backward film shows, and no law forbids it. But all the jiggling atoms would have to turn around too and push together. You only turned the ${it} around.`, mistake: "one-flip-of-two", work: ["The laws run both ways, so I get the start back."] },
      { value: after, why: "Then nothing would be lost this time. But every bounce shakes the atoms and loses some of the speed.", mistake: "one-side-only", work: [`${num(after)} m/s in, ${num(after)} m/s out`] },
      { value: after - (v - after), why: "You took away the same amount as before. But what stays the same is the fraction, not the amount.", mistake: "wrong-base", work: [`${v} − ${num(after)} = ${num(v - after)}`, `${num(after)} − ${num(v - after)} = ${num(after - (v - after))} m/s`] },
    ].filter((w) => w.value > 0.05),
    typed: { unit: "m/s", hint: "What fraction of its speed does it keep at a bounce? It keeps that same fraction again." },
    solution: [`At the first bounce it keeps ${num(after)} / ${v} = ${e} of its speed. The rest of the energy goes into the jiggling of atoms.`, `When you send it back at ${num(after)} m/s, it keeps the same fraction again: ${e} × ${num(after)} = ${num(again)} m/s.`, `The backward film would need ${v} m/s. For that, the atoms would have to give their jiggling back, all at the right moment.`],
    sense: "The law for each single atom runs both ways. The bounce of a whole ball doesn't, because so many atoms take part in it.",
    proof: () => Math.sqrt(solve((energy) => energy / after ** 2 - after ** 2 / v ** 2, 0, v * v)),
  };
}

const evenLaw: Maker = fromCases({
  1: [
    (r) => {
      const [thing, way, what, all] = r.pick([["A pencil balanced on its point falls toward the window", "toward the window", "falling", "directions"], ["A round drop of hot iron cools far from any magnet, and its magnetism ends up pointing north", "north", "cooling iron", "directions"], ["You press down on a thin upright rod until it bends, and it bends to the east", "to the east", "bending", "sides"], ["You put a marble exactly on top of a round hill, and it rolls down to the south", "to the south", "gravity", "directions"]] as const);
      return {
        question: `${thing}. Do the laws of ${what} prefer this ${all === "sides" ? "side" : "direction"}?`,
        right: ["No. It had to go some way, and chance decided", `The law treats all ${all} alike. Only the result has a direction.`],
        wrong: [[`Yes, or it wouldn't have gone ${way}`, `It couldn't stay in the middle. Do it a great many times, and all ${all} come up.`, "result-shows-law"], ["Yes, but only a little, or it would happen faster", "How fast it goes says nothing about which way it prefers. Only many fresh tries can show that.", "result-shows-law"]],
        solution: [`First ask whether it had to go some way. It did, because it can't stay in the middle.`, "A tiny push decided which way, such as a breath of air or the jiggling of the atoms, and that was chance.", `So one result says nothing about the law. In many fresh tries, all ${all} would come up equally often.`],
        sense: "Physicists call this a broken symmetry. The law is even, but the result isn't.",
        because: `Turn the whole setup around and do it many times. If the law preferred ${way.replace("to ", "").replace("toward ", "")}, most results would still go that way, but they don't.`,
      };
    },
    (r) => {
      const [thing, few, many2] = r.pick([["A raw egg falls and breaks", "an atom of the shell hits an atom of the floor", "all the atoms of the egg and the floor"], ["A drop of ink spreads in a glass of water", "a water molecule bumps an ink particle", "all the ink particles and water molecules"], ["A wave washes a sandcastle flat", "one grain bumps another", "all the grains and all the water"], ["A cup of tea cools down in a cold room", "a molecule of tea hands energy to one in the air", "all the molecules of tea and air"], ["A window breaks into a thousand pieces", "one atom lets go of its neighbor", "all the atoms along the cracks"]] as const);
      return {
        question: `${thing}. If you run the film backward, it looks absurd. Why does that never happen in real life?`,
        right: ["It's allowed, but far too unlikely", `It would take ${many2} moving in just the right way at once. No law forbids that, but the odds do.`],
        wrong: [["The forces between atoms only work forward in time", `Look at one single step, where ${few}. Run backward, that's a perfectly good event.`, "laws-have-arrow"], ["Energy would have to come from nothing", "All the energy is still there, spread over the atoms as jiggling. It would only have to come together again.", "laws-have-arrow"]],
        solution: [`Take one small step of it, where ${few}. The backward film of that could happen just as well.`, "So the laws don't have a direction of time in them.", `But for the whole film to run backward, ${many2} would have to work together by chance. That's possible, but it never happens.`],
        sense: "With five or ten parts, you might see it one day. With as many parts as there are atoms, it wouldn't happen in the whole life of the universe.",
        because: "Count the patterns. There are countless ways to be broken, spread out or mixed, and hardly any ways to be whole. Anything that wanders around by chance ends up among the countless ones.",
      };
    },
    (r) => {
      const [story, start] = r.pick([["Nearly all garden snails have shells that wind to the right", "Snails inherit the way they wind from their parents"], ["In a certain country everybody drives on the left side of the road", "Anyone who starts driving there does what all the others do"], ["Most clocks in the world go around the same way", "Clockmakers copied the first ones, and those followed the shadow of a sundial north of the equator"], ["All known living things build their proteins from left-handed parts", "Living things come from living things, back to a common ancestor"]] as const);
      return {
        question: `${story}. Does there have to be a law of nature that prefers this side?`,
        right: ["No. One early choice may have been copied ever since", `${start}. So they all count as one toss of a coin, not as many.`],
        wrong: [["Yes. So many cases can't be chance", "They'd be many cases if each had started fresh. But they're copies of one another.", "result-shows-law"], ["Yes. The other kind couldn't work", "The mirror image of any of them would work just as well. The forces at work there don't know left from right.", "result-shows-law"]],
        solution: ["Ask whether every case is a fresh start or a copy.", `${start}.`, "So the large number proves nothing about the laws. There was one beginning, and it could have gone the other way."],
        sense: story.startsWith("All known") ? "If you make such molecules in the laboratory from simple materials, you get equal amounts of both hands." : "Look for a place where it started separately, and you may well find the other side.",
        because: "Imagine the whole story in a mirror, from the very beginning. Nothing in it would break any law of gravity or electricity.",
      };
    },
  ],
  2: [
    (r) => {
      const [what, test, how, bad] = r.pick([
        ["Someone claims that cooling iron prefers to be magnetic toward the northeast", "Cool a thousand separate grains and count the directions", "Cool a thousand small grains, each lying a different way and shielded from the Earth's magnetism, and count the directions", "Cool the same grain once more, slowly and with great care"],
        ["Someone claims that nature prefers right-handed crystals of a certain salt", "Let crystals form in hundreds of clean dishes and count both kinds", "Let the salt crystallize in hundreds of separate clean dishes, and count both kinds", "Break one right-handed crystal into a thousand bits and let them grow"],
        ["Someone claims that amino acids like to be left-handed", "Make them without any living thing and measure both amounts", "Make them from simple materials, without any living thing, and measure the amounts of both", "Look at the proteins of a thousand different animals and plants"],
      ] as const);
      return {
        question: `${what}. Which test can really show whether the law has such a preference?`,
        right: [test, "This gives you many fresh starts, and nothing passes on an earlier choice. That's the only way a preference in the law can show itself."],
        wrong: [[bad, "These cases aren't fresh. Something carries the old choice over: the same surroundings, the same seed or the same ancestors.", "result-shows-law"], ["You don't need one. The case we know already shows it", "It had to come out some way. One toss of a coin doesn't show what the coin prefers.", "result-shows-law"]],
        solution: ["If the law is lopsided, it has to show in fresh starts, at least in the long run.", "But a lopsided result can also come from one early accident that was copied.", "So the test needs many separate starts, with nothing carried over.", `Here that means: ${how.charAt(0).toLowerCase()}${how.slice(1)}.`],
        sense: "If about half come out each way, the law is even, and the rest is history.",
        because: "To judge by chance, you need separate tries. A thousand copies of one try still count as one, and one toss tells you nothing.",
      };
    },
    (r) => {
      const [north, thing] = r.pick([["Big storms north of the equator all turn the same way, counterclockwise as seen from above", "storms"], ["Winds north of the equator always curve toward their right side", "winds"], ["A long pendulum in Paris always turns its line of swing clockwise", "pendulums"]] as const);
      return {
        question: `${north}. It happens every time, year after year. Does this show that the laws of motion know left from right?`,
        right: ["No. The way the Earth turns sets the direction", `The Earth could turn the other way. In a mirror image it does, and there the ${thing} turn the other way too. So the laws don't prefer a side.`],
        wrong: [["Yes. Every fresh start comes out the same, so it must be the law", "It's a good idea to look at fresh starts. But these all share something lopsided in their surroundings, which is the turning of the Earth.", "result-shows-law"], ["No. It's pure chance which way each one goes", "Chance would give both ways equally often. Here something does decide, and it's the way the Earth turns.", "all-is-relative"]],
        solution: ["All cases come out the same, so something does decide.", "Look for something lopsided in the surroundings before you blame the laws. Here it's the Earth, which turns in one direction.", `If you mirror everything, the Earth turns the other way, and the ${thing} follow. That really happens south of the equator, where the Earth, seen from above, turns the other way.`, "So the law is even, but the surroundings aren't."],
        sense: "In Wu's experiment the only lopsided thing around was the spin itself, and when she reversed it, the preference reversed too. So there it had to be the law.",
        because: "South of the equator everything goes the other way, by the same laws. A law with a favorite side wouldn't care which half of the Earth you're on.",
      };
    },
  ],
  3: [
    () => ({
      question: "A salt called sodium chlorate forms left-handed and right-handed crystals. In quiet dishes you get about half of each kind. But if you keep stirring the liquid, one dish gives nearly all left ones and the next nearly all right ones. How does this fit together?",
      right: ["The first crystal in a dish passes on its hand", "Stirring breaks it up, and the bits keep growing. So in one stirred dish, all the crystals come from the first one. Over many dishes both hands come up equally often, because the law is even."],
      wrong: [["Stirring makes the law of crystals lopsided", "Then all the stirred dishes would come out the same way. But they come out left as often as right.", "result-shows-law"], ["The way you stir decides the hand", "People tried that. Even when they're stirred the same way each time, some dishes come out left and others right.", "result-shows-law"]],
      solution: ["In a quiet dish, many crystals start separately, each with its own toss of the coin. So you get about as many of each hand.", "In a stirred dish, the first crystal gets knocked into many tiny bits, and they all grow on with its hand before others can start.", "So one early accident decides for the whole dish, and another dish has a different accident.", "Many dishes together still give half and half. The law is even, though each result isn't."],
      sense: "This was discovered around 1990. Many people think life may have come to its one hand in a similar way, with one early start that has been copied ever since.",
      because: "Count dishes, not crystals. However many crystals it holds, a stirred dish is a single toss, and over many dishes the tosses come out even.",
    }),
    (r) => {
      const grain = r.pick(["A grain of iron cools and ends up magnetic toward the northeast", "A pencil falls to the left", "A cooling magnet settles on one direction out of all of them"]);
      return {
        question: `${grain}. In Wu's experiment, more electrons leave against the spin arrow than along it. In both cases something comes out lopsided. What's the difference?`,
        right: ["Only Wu's result comes out the same way at every try", "The other one changes from try to try, so it's just an accident of one case. Wu's result is in the law itself."],
        wrong: [["There is none. In both cases the law is lopsided", "In the first case the law is even, and only the result is lopsided. Repeat it, and it comes out another way.", "result-shows-law"], ["Wu's result was an accident too, just with more electrons", "Then other samples would prefer the other side. But every sample, with either direction of the field, gave more against the arrow.", "mirror-must-hold"]],
        solution: ["The test is always the same: try many fresh starts.", "With iron, pencils and magnets, all directions come up equally often. So the law is even.", "With cobalt nuclei, each new sample, on any day and in any laboratory, sends more electrons against the spin arrow.", "Reverse the spin, and the preference reverses with it. Nothing else around is lopsided, so it has to be in the law."],
        sense: "If you average over many cases, the first kind of lopsidedness disappears, while the second kind only gets clearer.",
        because: "With accidents, the difference gets smaller compared with the total as you add more samples. In Wu's experiment it stayed the same fraction, however long they counted.",
      };
    },
    () => ({
      question: "Early in the universe, matter and antimatter were made in pairs, in equal amounts. Why can't pure chance explain that some matter is left over today?",
      right: ["The two come and go in pairs, so no surplus can arise", "Chance only decides which pairs meet. For something to be left over, the laws themselves have to treat the two a little differently."],
      wrong: [["It can. It had to come out some way, like a falling pencil", "A pencil has to fall. But equal amounts can perfectly well vanish completely and leave only light. Nothing forces a surplus.", "result-shows-law"], ["Because the antimatter fell upward and flew away", "Antimatter falls down like matter. And nobody has ever seen a region full of antimatter in the sky.", "anti-everything"]],
      solution: ["Keep track of the difference, the number of particles minus the number of antiparticles.", "Every pair that's made adds one to both, and every pair that vanishes takes one from both. So the difference stays zero.", "To get away from zero, some process has to favor one of the two. So here the lopsidedness has to be in a law.", "People have known of cracks like that since 1964, but the ones we've found are far too small to explain what's left."],
      sense: "Only about one particle was left over for every billion pairs. All the stars and all of us are made of those leftovers, and nobody knows for sure where they came from.",
      because: "Suppose chance had moved matter to one side and antimatter to the other. Somewhere they would still touch, and we'd see the flashes from there. Nobody has found any.",
    }),
  ],
});

const ideas: Idea[] = [
  {
    id: "same-laws", name: "What the laws don't notice", concept: true,
    spot: "Someone moves, turns, delays, speeds up or films an experiment, or sits in a closed room and wants to find something out.",
    teach: [
      "Think of the rules of chess. A bishop moves diagonally, and that's true on a board in Rome and on a board in an airplane, facing north or facing east, today and next year. The rules only talk about where the pieces are relative to each other, never about where the board is. The laws of nature are like that. They care about distances between things and about changes of velocity, not about the address.",
      "Why doesn't steady speed matter? Suppose you pour coffee in an airplane going 250 m/s. The coffee falls for 0.2 seconds, and in that time the cup moves forward by 50 m. But the coffee had the same 250 m/s when it left the pot, so it moves forward by 50 m too. Everything in the cabin shares the same extra speed, so it drops out whenever you compare two things.",
      "Spinning is different. One edge of a turntable moves one way while the opposite edge moves the other way, so there's no single velocity you could subtract from everything. Every part has to be pulled toward the center all the time, and that takes a force you can feel.",
      "Running the film backward is one more change of this kind. Every velocity is reversed, but the accelerations aren't. So the same forces explain both films.",
    ],
    see: {
      demo: { module: "collision", params: { mass1: 1, mass2: 3, bounciness: 1, velocity1: 4, velocity2: 0 }, sliders: ["velocity1", "velocity2"] },
      guess: "Orange comes in at 4 m/s, and green is standing still. Run it and write down the two velocities afterward, −2 and 2. Now imagine watching the same crash from a car driving along at 1 m/s. To see what you'd see from there, set the velocities to 3 and −1. What will come out this time? Guess before you run it.",
      saw: "It ends with −3 and 1. Every velocity is 1 m/s less, both before the crash and after it, but orange still changes by −6 and green by 2. The crash doesn't depend on the car at all, so from the crash alone you could never tell which of the two films was taken from the road.",
    },
    plan: [
      "Say exactly what was changed: the place, the direction, the date, the speed, the size, or the direction of time.",
      "Ask whether everything that matters was changed along with it, perhaps even the Earth.",
      "Ask what the change does to the distances and to the changes of velocity inside.",
      "If it touches neither of them, nobody can notice. Otherwise, say what comes out differently.",
    ],
    say: {
      ask: "A friend says, “In a train without windows, I'd surely notice that we're going 300 km/h.” What do you answer?",
      points: ["Everything in the train shares the speed", "Forces only show up in changes of velocity", "What you notice are bumps, curves and braking", "On a perfectly smooth, straight track no experiment can tell"],
      model: "What you notice in a train is shaking, curves and braking, and every one of those is a change of velocity. On a perfectly smooth, straight track there'd be nothing left to notice. The air, your coffee and you all share the 300 km/h, so compared with each other nothing moves. No experiment inside could tell you that you weren't standing at a station.",
    },
    step: "Gliding yes, spinning no",
    before: { lesson: "newtons-laws", what: "force goes with the change of velocity, not with the velocity itself" },
    make: mix([0, 0, 0.25], spinRoom, fromCases({
      1: [
        (r) => {
          const [where, fast] = r.pick([["a ship that glides over a calm sea", ["20 km/h", "30 km/h", "40 km/h"]], ["an airplane that flies straight through calm air", ["700 km/h", "800 km/h", "900 km/h"]], ["a train that floats on magnets along a straight track", ["300 km/h", "430 km/h", "500 km/h"]]] as const);
          return {
            question: `You sit in a closed cabin of ${where} at a steady ${r.pick(fast)}. Nothing shakes. Which experiment in the cabin shows you that you're moving?`,
            right: ["No experiment in the cabin can show that", "Everything in the cabin shares the velocity, and only a change of velocity leaves a trace."],
            wrong: [["Drop a coin and see whether it lands behind you", "The coin has the same forward speed as you, and it keeps that speed while it falls. So it lands at your feet.", "feel-the-move"], ["Hang up a key and see whether it leans back", "It leans back only while the speed is increasing. At a steady speed it hangs straight down.", "feel-the-move"], ["Time how fast a pendulum swings there", "The watch and the pendulum both run just as they would at home, because both are riding along.", "feel-the-move"]],
            solution: ["The cabin moves at a steady speed in a straight line, so it doesn't change its velocity.", "The coin, the key and the pendulum have the same forward speed as you from the start, and they keep it.", "Forces go with changes of velocity, and the gliding doesn't cause any. So nothing comes out differently."],
            sense: "People play table tennis on ships and pour coffee in airplanes, and nobody has to aim differently.",
            because: "Someone in a second ship gliding the other way could say, with just as much right, that you're the one at rest. An experiment inside would have to decide between you, but it knows nothing about the other ship.",
          };
        },
        (r) => {
          const quiet = r.some([
            [`It was taken ${r.pick([300, 500, 900])} km away from here`, "The laws don't care about the address. As long as the surroundings are alike, everything comes out alike.", "feel-the-move"],
            [`It was turned to face ${r.pick(["east", "west", "south"])}, and now it's at rest again`, "Facing another way doesn't change any distance or any force. You could only notice the turning itself, and that's over.", "feel-the-move"],
            [`It now glides through space at a steady ${r.pick([10, 20, 30])} km/s`, "Steady motion in a straight line leaves no trace inside.", "feel-the-move"],
            [`${r.pick(["Two", "Five", "Ten"])} years have gone by inside`, "The laws are the same today and in ten years. There's no date in them.", "feel-the-move"],
          ] as const, 2);
          const T = r.pick([5, 8, 10, 12, 15]);
          return {
            question: `While you slept, something was done to your closed room in space. When you wake up and let go of a pen, it drifts away in a curve. What was done to the room?`,
            right: [`It now turns around once every ${T} seconds`, "Steady turning isn't a symmetry. The free pen goes straight on, and the room turns around it."],
            wrong: quiet.map(([a, b, c]) => [a, b, c]),
            solution: ["The laws don't notice place, direction, date or steady speed, so none of those changes can bend the path of a pen.", "In a turning room, every part of the wall keeps changing direction.", "The free pen doesn't. It goes straight, so from inside the turning room its path looks like a curve."],
            sense: "It's like walking straight across a merry-go-round. To the riders, you seem to walk in a curve.",
            because: "Nothing pushes the pen, so for someone outside it flies straight. A straight path can only look curved to you if your room keeps changing its velocity.",
          };
        },
        (r) => {
          const all = [
            [`Galileo let a ball roll down a ramp around 1600. Today a class in the same town builds the same ramp and finds the same rule for the times.`, "They are the same at all times"],
            [`The light of a galaxy ${r.pick([2, 5, 8])} billion light-years away shows the same pattern of hydrogen colors as a lamp in the laboratory, only stretched on the way.`, "They are the same everywhere"],
            [`A pendulum swings from north to south. Then someone turns the whole stand, so that it swings from east to west. Each swing takes the same time as before.`, "They are the same in every direction"],
            [`Two carts collide on a track in a laboratory. The same crash in a train that glides at a steady ${r.pick([100, 200, 300])} km/h gives the same results.`, "They are the same at every steady speed"],
          ] as const;
          // Light from far away is old too, so "at all times" would be a second right answer there.
          const i = r.int(0, 3), others = r.shuffle([0, 1, 2, 3].filter((k) => k !== i && !(i === 1 && k === 0))).slice(0, 2);
          const what = ["the date", "the place", "the direction", "the speed"];
          return {
            question: `${all[i][0]} Which fact about the laws does this show?`,
            right: [all[i][1], `What changed here is ${what[i]}, and it made no difference.`],
            wrong: others.map((k) => [all[k][1], `That's true too, but this isn't a test of ${what[k]}. What changed is ${what[i]}.`, "wrong-partner"]),
            solution: ["Look for the one thing that differs between the two experiments.", `Here it's ${what[i]}. Everything else that matters is the same.`, `The result is the same too, so the laws don't care about ${what[i]}.`],
            sense: i === 1 ? "The light is also billions of years old, so the same pattern tells you something about the past as well." : "A symmetry always works like this: you change something, and it makes no difference.",
            because: `If the laws did care about ${what[i]}, this comparison is exactly where it would have shown up.`,
          };
        },
      ],
      2: [
        (r) => {
          const [from, to, left, reason] = r.pick([
            ["from the coast to a hut at 4,000 m", "in the mountains", "the old distance to the Earth", "The clock is now 4 km farther from the center of the Earth, and the Earth's pull is a little weaker there"],
            ["from Norway to a town on the equator", "at the equator", "the old distance to the center of the Earth", "The Earth bulges a little around the equator, so the clock is now farther from its center. The ground there also moves in a much wider circle every day, and that takes away a bit more of the weight"],
            ["from the Earth to a station on the Moon", "on the Moon", "the Earth itself, whose pull is part of the clock", "On the Moon it's the Moon that pulls, only about a sixth as strongly"],
          ] as const);
          return {
            question: `A pendulum clock is carried ${from}. It runs slow there, though nothing in it is broken. Do the laws of nature depend on the place after all?`,
            right: ["No. The pull on the pendulum is weaker there", `Something that matters was left behind: ${left}. ${reason}. So it's the surroundings that differ, not the laws.`],
            wrong: [[`Yes. The laws ${to} are a little different`, "The same laws even predict how much the clock runs slow. What changed is the pull that goes into them.", "feel-the-move"], ["No. The clock must have been damaged on the way", "The clock is fine. Carry it back, and it keeps the right time again. It isn't true that a move never has an effect, because this one also changed the pull.", "all-is-relative"]],
            solution: ["The symmetry of place says that if you move everything that matters, the result is the same.", "For a pendulum the Earth matters, because its pull is what brings the swing back.", `The clock was moved, but the Earth wasn't. ${reason}.`, "A weaker pull means slower swings, by the same laws as before."],
            sense: `${to === "on the Moon" ? "There the clock needs about two and a half hours to show that one hour has passed." : "It's a matter of one to three minutes a day."} If you moved the clock and the whole Earth together, the clock wouldn't notice a thing.`,
            because: "A clock with a spring instead of a pendulum keeps its time when you carry it the same way. If the laws themselves were different there, it would go wrong too.",
          };
        },
        (r) => {
          const [story, v, a, on, back] = r.pick([["A ball flies straight up", r.pick([4, 6, 8, 12]), g, "up", "down"], ["A car rolls forward and brakes", r.pick([10, 15, 20, 25]), r.pick([2, 3, 4]), "forward", "backward"], ["A train pulls in forward and slows down", r.pick([8, 12, 16]), r.pick([0.5, 0.8]), "forward", "backward"]] as const);
          return {
            question: `${story}. At one moment it's moving at ${v} m/s and losing ${a} m/s every second. You run the film backward. What do you see at that same moment?`,
            right: [`It moves ${back} at ${v} m/s, and its acceleration points ${back}`, "The velocity is reversed and the acceleration isn't. So the same force explains both films."],
            wrong: [[`It moves ${back} at ${v} m/s, and its acceleration points ${on}`, "In the backward film the velocities are reversed, and so is their order in time. For the acceleration, these two swaps cancel.", "one-flip-of-two"], [`It moves ${on} at ${v} m/s and gains ${a} m/s every second`, `Running a film backward reverses the motion itself, so it has to move ${back}. You only turned losing speed into gaining it.`, "one-flip-of-two"]],
            solution: [`In the real film the velocity is ${v} m/s ${on}, and it's shrinking. So the acceleration points ${back}.`, `Backward, the pictures come in the opposite order. What moved ${on} now moves ${back} at ${v} m/s.`, `In the real film it was faster a moment earlier, so in the backward film it's faster a moment later. It gains speed ${back}.`, `If it gains speed ${back}, its acceleration points ${back}. That hasn't changed.`],
            sense: story.startsWith("A ball") ? "This is just what a falling ball looks like. Nobody could tell the backward film from a real one." : "It looks like something setting off backward with the same steady push, and that can really happen.",
            because: `Take two moments a tenth of a second apart, first +${v} and then +${num(v - a / 10, 4)}. Backward they come as −${num(v - a / 10, 4)} and then −${v}. The change is −${num(a / 10)} both times.`,
          };
        },
        (r) => {
          const [u1, m2] = r.pick([[4, 3], [3, 2], [6, 2], [6, 5], [5, 4]] as const), w = r.pick([1, 2, 3]), v1 = (u1 * (1 - m2)) / (1 + m2), who = r.pick(PEOPLE);
          if (w === u1) return crashFromTrain(who, 4, -2, 1);
          return crashFromTrain(who, u1, v1, w);
        },
        (r) => {
          const a = r.pick([1, 2, 3, 5]), v = r.pick([50, 200, 1000]), t = r.pick([20, 60, 90]);
          return {
            question: `Three closed rooms float far from any planet. Room A glides at a steady ${num(v)} km/s. Room B gets ${a} m/s faster every second. Room C was turned upside down ${t} minutes ago and has been at rest since. In which rooms can the people inside find out what's going on?`,
            right: ["Only in room B", "Its velocity is changing. Loose things get left behind and seem to fall to the rear wall."],
            wrong: [["In A and in B, because both of them move", "Room A moves, but nothing in it changes its velocity. The people there see exactly what they'd see at rest.", "feel-the-move"], ["In none of them, because all motion is relative", "Steady motion is relative, but speeding up isn't. In room B, a pen that you let go of drifts to the rear wall.", "all-is-relative"]],
            solution: [`In room A, everything shares the ${num(v)} km/s. No velocity changes, so nothing shows.`, "Room C faces another way now, but the laws have no special direction, so nothing shows there either.", `In room B, a pen that you let go of keeps its velocity while the room gets ${a} m/s faster every second. The pen seems to fall at ${a} m/s² toward the rear.`, "So only the people in room B can tell."],
            sense: `In room B you could stand on the rear wall, with about ${num(round((a / 9.8) * 100, 1))}% of your usual weight.`,
            because: "Subtract the same steady velocity from everything in A, and you have a room at rest. For B, no steady velocity will do, because a moment later it's wrong again.",
          };
        },
      ],
      3: [
        (r) => {
          const [place, sees] = r.pick([["at the South Pole", "goes around once a day"], ["in Paris", "goes around once in about 32 hours"], ["in Oslo", "goes around once in about 28 hours"]] as const);
          return {
            question: `A laboratory ${place} has no windows. Could the people inside find out that the Earth turns?`,
            right: ["Yes. A long pendulum's line of swing would slowly turn", `Here this line ${sees}. Turning isn't a symmetry of the laws. The pendulum keeps its direction as well as it can while the floor turns under it.`],
            wrong: [["No. All motion is relative, so nobody can say who turns", "That's true for steady motion in a straight line. In a turn the velocity keeps changing, and that leaves a trace.", "all-is-relative"], ["Yes. The Earth races around the Sun at 30 km/s, and you can feel speed", "Speed alone leaves no trace at all. It's the turning of the Earth that you can find from inside.", "feel-the-move"]],
            solution: ["The laboratory doesn't just glide. It goes around with the Earth, so it's a very slow turntable.", "On a turntable, something that swings freely doesn't turn along with the floor.", `So the line of the swing seems to turn slowly. Here it ${sees}.`, "In 1851 Léon Foucault hung a pendulum like this in Paris, 67 m long, and people came to see the Earth turn."],
            sense: "The effect is weak, because one turn a day is slow. But it's also what makes storms swirl and winds curve.",
            because: "Imagine the pendulum hanging exactly above the pole. Seen from the stars, its swing keeps one direction while the floor goes around under it once a day, and you'd have to notice that.",
          };
        },
        (r) => {
          const [thing, way] = r.pick([["An electron", "counterclockwise"], ["A proton", "clockwise"], ["An electron", "clockwise"], ["A proton", "counterclockwise"]] as const);
          return {
            question: `${thing} flies ${way} in a circle between two coils that carry a steady current. At one moment you reverse its velocity, as in a film run backward. Does it now go back along its old circle?`,
            right: ["Only if you reverse the current too", "The magnetic push depends on the velocity and on the field. In the backward film, the charges in the coils run backward as well."],
            wrong: [["Yes, because the laws run both ways in time", "They do, but only when everything runs backward. The current in the coils is a motion too, and you left it as it was.", "one-flip-of-two"], ["No, magnetism only works in one direction of time", "If you reverse the coil current along with the particle, it does go back along its path. So the law works in both directions.", "laws-have-arrow"]],
            solution: ["The push on a moving charge is q v × B. If you reverse only v, the push is reversed too.", "The particle would then curve to the other side and start a new circle beside the old one.", "In a real backward film the charges in the coils go backward as well, so B is reversed.", "The two swaps, v and B, cancel in the push. It points the same way as before, and the particle goes back along its old path."],
            sense: "Running the film backward means running all of it backward, down to the last electron in the wire.",
            because: "On the old circle, the push points to its center. To go around it backward, the push still has to point there, and with v reversed that only works if B is reversed as well.",
          };
        },
        (r) => {
          const share = r.pick(["half", "a third", "three quarters", "nine tenths"]), who = r.pick(PEOPLE);
          return {
            question: `${who} glides past the Earth at ${share} of the speed of light, measuring inside the spaceship how fast the light of a lamp travels from the back wall to the front. What does ${who} find?`,
            right: ["The usual speed of light, as in any room at rest", "Gliding is a symmetry of all the laws, including the law of light. Otherwise light would give away the speed of the ship."],
            wrong: [["Less, because the front wall runs away from the light", "Seen from the Earth, the wall does run away. But the ship's clocks and rulers differ too, by just as much as it takes.", "feel-the-move"], ["More, because the ship's speed adds to it", "Then a flash of light would tell you inside how fast you were gliding. No such experiment has ever worked.", "feel-the-move"]],
            solution: ["The ship glides steadily in a straight line, so no experiment inside can show that it's moving.", "Measuring the speed of light inside is one such experiment.", "So the result has to be the same as at rest, about 300,000 km/s.", "For that to work out, clocks and lengths have to change with motion, and that's what Einstein found."],
            sense: "The Earth itself moves around the Sun at 30 km/s, in opposite directions in June and December, and light is equally fast in both months.",
            because: `If ${who} found another number, the difference would give away the speed of the ship without a look outside, and one state of rest would be special.`,
          };
        },
        (r) => {
          const [rule, tells, other] = r.pick([
            ["springs get a little weaker the faster they move through space", "how fast the train is going", "where the train is"],
            ["two magnets pull a little harder when they're lined up north to south than east to west", "which way the train is heading", "how fast the train is going"],
            ["a candle burns a little faster for every kilometer closer to one particular star", "where the train is", "which way the train is heading"],
          ] as const);
          return {
            question: `Imagine a world with a strange law: ${rule}. ${r.pick(PEOPLE)} sits in a closed, smoothly gliding train in that world, with some very good instruments. What could someone find out from inside?`,
            right: [`${capital(tells)}`, "The strange law makes this one thing matter, and if something matters you can measure it from inside."],
            wrong: [["Nothing. From inside, nobody can find that out, whatever the laws are", "That's true in our world only because of how our laws are, and we know it from experiments. With other laws it would be different.", "all-is-relative"], [`${capital(other)}`, "The strange law doesn't mention that, so it makes no difference to any experiment.", "wrong-partner"]],
            solution: ["In our world, nobody inside could find out the place, the heading or the steady speed, because no law depends on them.", `In that world one law does, because ${rule}.`, `If you measure that carefully, you can work out ${tells}.`, "So a symmetry isn't a matter of logic. It's a fact about the laws, and we have to test it."],
            sense: "People have looked for effects like this with the finest clocks and scales, and so far they've found none.",
            because: "If something changes the result of an experiment, you can read it off from the result. That's how every instrument works.",
          };
        },
      ],
    })),
  },
  {
    id: "size-ruler", name: "Size makes a difference",
    spot: "Something is made larger or smaller in the same shape and material, or a length is given in atoms or waves instead of meters.",
    teach: [
      "Think of sugar cubes. One cube covers one square of the table. Now build a cube that's 2 along every edge. You need 8 sugar cubes, and it covers 4 squares. With 3 along the edge you need 27, on 9 squares, and with 10 you need 1,000, on 100. So the weight grows faster than the area it rests on, and each square has to carry 2, 3 or 10 times as much.",
      "That's really the whole idea. A length grows with the size once. Skin, paint and the slice through a bone are areas, so the size counts twice. Weight, food and the number of atoms go with the volume, so it counts three times.",
      "Now you can see why nature notices size. Each square of a stone can hold a certain load, and it makes no difference how large the building is. If you make everything ten times as large, each square carries ten times the load, and at some size it breaks.",
      "Why can each square only hold a fixed load? Because it's made of a fixed number of atoms, and atoms come in just one size. That makes them a ruler that everybody in the universe owns. If you say a length is “eight waves of hydrogen,” nobody needs a meter.",
    ],
    see: {
      demo: { plot: "scaling" },
      guess: "Set the size to 3. How many times as heavy is the animal, and how many times as strong is a bone? Then guess how much thicker the legs have to be to stay as safe as before: 3 times, or more?",
      saw: "At 3 times the size it weighs 27 times as much, but the bone can hold only 9 times as much, so each piece of bone carries 3 times the load. The legs have to be 5.2 times as thick, not 3 times, because 5.2 × 5.2 gives the 27.",
    },
    plan: [
      "Find how many times larger every length becomes, and call it n.",
      "For each thing, ask whether it's a length, an area or a volume. That gives n, n² or n³.",
      "For the load on each square, divide n³ by n², which leaves n.",
      "If you're given the masses instead, work backward: n is the cube root of their ratio.",
      "Check with sugar cubes, using n = 2.",
    ],
    say: {
      ask: "In movies, an ant grows to the size of a car. Why couldn't it even stand?",
      points: ["Its weight goes with the volume", "The strength of its legs goes with the area of a slice", "So each piece of leg carries a load that grows with the size", "You can't fix it by scaling, because the atoms don't grow along with it"],
      model: "Say it becomes a thousand times as long. Then it weighs a billion times as much, but its legs are only a million times as strong, because strength goes with the slice through the leg. So each piece of leg has to carry a thousand times the load it was made for, and it would collapse at once. To carry that weight, the legs would have to be far thicker for their length, and then it wouldn't look like an ant anymore.",
    },
    step: "Size matters",
    make: (r, level): Made | null => {
      if (level === 1) return r.chance(0.4) ? inWaves(r) : grown(r);
      if (level === 2) return (r.chance(0.5) ? jellyCube : thickerLegs)(r);
      return twoAnimals(r);
    },
  },
  {
    id: "symmetry-gives", name: "A symmetry keeps something fixed", concept: true,
    spot: "Energy, momentum or angular momentum is conserved, or isn't, and the question is why. Or a law has a calendar in it.",
    teach: [
      "Think of a large, perfectly level sheet of ice, and slowly push a puck to some other place on it. It costs you nothing, because every place is as good as every other. Could there be a force on the puck that wants to move it somewhere? No, because then your slow push would have cost or gained energy. If there's no special place, there's no force, and so the puck's momentum stays as it is.",
      "Now put a dent in the ice, and one place is special. The puck speeds up toward it, so its momentum changes. Breaking the symmetry and losing the conserved momentum are two sides of the same thing.",
      "For two things that pull on each other, treat them as a pair. If you shift both together, nothing changes. So the two pulls do no work in total, and that forces them to be equal and opposite. What one gains, the other loses.",
      "If you turn the pair instead of shifting it, the same argument gives you angular momentum, and if you wait, it gives you energy. Each time you make a change that the laws don't notice, and for each one there's a quantity that stays fixed.",
    ],
    see: {
      demo: { module: "collision", params: { mass1: 2, mass2: 1, bounciness: 1, velocity1: 3, velocity2: 0 }, sliders: ["bounciness", "velocity1", "velocity2"] },
      guess: "The push between the carts depends only on their distance, and no place on the track is special. So which number has to stay the same through the crash, whatever the bounciness: the total momentum or the energy of motion? Try bounciness 1, then 0.5, then 0, and read both.",
      saw: "The total momentum is 6 kg·m/s before and after, every time. The energy of motion is 9 J before, and afterward it's 9, 6.75 or 6 J, because the rest has gone into the jiggling of the atoms. The symmetry of place conserves momentum. Energy is conserved as well, but only if you count it in all its forms.",
    },
    plan: [
      "Ask what you can change without any effect: shift everything, turn everything, or wait.",
      "Shift gives momentum, turn gives angular momentum, waiting gives energy.",
      "If you leave something behind, such as a wall, the Sun or the ground, the symmetry may be broken for the part you're looking at.",
      "To get numbers, use the change in stored energy. For a small shift it's force times step, and for a small turn it's torque times angle.",
    ],
    say: {
      ask: "Why should momentum have anything to do with the fact that no place is special?",
      points: ["Shift two things together, and their distance stays the same", "So the stored energy stays the same and the forces do no work in total", "Then the two forces are equal and opposite", "What one gains in momentum the other loses"],
      model: "Take two things that pull on each other, and move both a little to the side. Their distance is the same, and since no place is special, their stored energy is the same too. But if one pulled harder than the other, the shift would have cost or released energy. So the pulls have to be equal and opposite. A pull is momentum per second, so whatever one gains, the other loses, and the total stays the same.",
    },
    step: "A symmetry gives you something that is conserved",
    before: { lesson: "momentum", what: "why momentum is conserved when two things push each other" },
    make: (r, level) => {
      if (level === 1) return r.chance(0.55) ? mill(r) : pairsUp(r, 1);
      return r.chance(0.4) ? (level === 2 ? springMill : brokenShift)(r) : partlySymmetric(r, level);
    },
  },
  {
    id: "mirror-arrows", name: "Arrows in the mirror", concept: true,
    spot: "A mirror stands beside an experiment, you have to reflect a spin arrow or a magnetic field, or somebody uses the wrong hand.",
    teach: [
      "Stand in front of a bathroom mirror and point at it, and your image points back at you. Point to the side, and the image points to the same side. So for anything that really goes somewhere, the mirror reverses only the direction straight into the glass and leaves the rest alone.",
      "Now move your finger around in a circle on the glass, like the hand of a clock. The finger of the image touches yours the whole time, so it goes around the same way. The arrow of this turning is something we get from a right-hand rule, and it points straight into the glass or straight out of it. The mirror would reverse a pencil that pointed that way, but it doesn't reverse this arrow, because the turning hasn't changed.",
      "Next, draw the circle flat above a table that stands against the mirror, as if you were stirring soup. In the image the far side becomes the near side, so the soup goes around the other way. This time the arrow, which points up along the glass, does have to be reversed.",
      "So there are two kinds of arrows, with opposite rules. A magnetic field belongs to the second kind, because it comes from charges that go around. And whenever you use a hand twice on the way to something you can see, it doesn't matter which hand it was.",
    ],
    plan: [
      "Which direction points straight into the glass? That's the only one that gets swapped.",
      "Does the arrow stand for a real push or motion, or for a turning?",
      "A push or a motion is reversed only if it points at the glass.",
      "A spin, a torque or a magnetic field is reversed only if its arrow lies along the glass.",
      "With hand rules, count the hands. Two left hands give the same result as two right hands.",
    ],
    say: {
      ask: "Your friend says, “Magnetism has a right-hand rule. So nature does know right from left.” What do you answer?",
      points: ["The arrow B is something we draw, with a hand that we chose", "To see an effect you need a second hand rule, for the push on a moving charge", "With the left hand both times, the push is the same", "So no magnetic experiment can tell left from right"],
      model: "The arrow of a magnetic field is something we made up. We point a thumb along the current, and we say B goes the way the fingers curl. But nobody ever sees B. What you see is the push on a moving charge, and to find that you use your hand a second time. If you use the left hand both times, the two changes cancel and the push is the same. So the rule is about our bookkeeping, not about nature.",
    },
    step: "Two kinds of arrows",
    before: { lesson: "vectors", what: "the cross product, and how the right hand gives a turning an arrow" },
    make: (r, level) => (level === 1 ? oneArrow(r) : level === 2 ? (r.chance(0.2) ? oneArrow(r, 2) : handsAndScrews(r, 2)) : r.chance(0.45) ? chargeInMirror(r) : handsAndScrews(r, 3)),
  },
  {
    id: "parity-sign", name: "Parity: plus or minus", concept: true,
    spot: "A wave or a group of particles gets a plus or a minus from the mirror, or a decay is allowed or forbidden because of it.",
    teach: [
      "Fold a sheet of paper in the middle and draw a hill on it, half on each side. In a mirror along the fold, the hill looks the same. Now draw a crest on the right and an equal trough on the left. In the mirror they trade places, so every height becomes its opposite. We call the first kind plus and the second kind minus. Most drawings are neither, but these two are the clean cases.",
      "If you reflect something twice, you're back where you started. So the mirror's factor, used twice, has to give 1, and only +1 and −1 can do that.",
      "Now take several particles. The mirror reflects them all at once, and each one contributes its own sign, so you multiply the signs. As with a light switch, all that counts is whether the number of minus signs is even or odd. Two pions give plus, and three give minus.",
      "If a force doesn't know left from right, it can't turn one kind into the other, so the sign has to be the same before and after. If a sign does change, then the force that did it knows left from right.",
    ],
    see: {
      demo: { plot: "evenkeep" },
      guess: "Here a particle has two homes, and one is the mirror image of the other. It starts in the even state, equally at home in both. With lopsidedness 0, the law treats both homes alike. Will the particle stay even? Then set the lopsidedness to 1 and guess again.",
      saw: "With 0, the line stays at 1 for all time, because a law that treats both sides alike can never spoil an even state. With 1, the particle leaves it again and again, and at times the chance that it's still even is only 50%. If parity changes, the law must be lopsided.",
    },
    plan: [
      "Write down the sign of every part, and one more −1 for each unit of L if they circle each other.",
      "Multiply them by counting the minus signs. Even gives plus, odd gives minus.",
      "Compare the sign before and after.",
      "If it's the same, any force could have done it. If it's different, only the weak force could.",
    ],
    say: {
      ask: "Why did two pions here and three pions there shake up all of physics?",
      points: ["A pion has the sign minus, so two give plus and three give minus", "A particle has one sign, and the known forces keep it", "But the mass and the lifetime said it was one particle", "So the force behind these decays doesn't keep the sign: it knows left from right"],
      model: "The mirror gives each pion a minus, and the signs get multiplied, so two pions are plus and three are minus. If every force respected the mirror, one particle couldn't do both. But whatever was breaking up had the same mass and the same lifetime in both cases. So it was one particle after all, and the rule had to go. The weak force doesn't respect the mirror, and nobody had ever checked.",
    },
    step: "A puzzle that did not go away",
    make: (r, level) => {
      if (level === 1) return r.chance(0.35) ? waveInMirror(r) : totalSign(r);
      if (level === 2) return r.chance(0.6) ? whichPions(r) : parityStories(r, 2);
      return r.chance(0.7) ? (r.chance(0.5) ? mixedWave : orbitSign)(r) : parityStories(r, 3);
    },
  },
  {
    id: "how-lopsided", name: "Put a number on it",
    spot: "You have to compare two sides, two counts or two nearly equal things: how many times as many, or by what percentage.",
    teach: [
      "Suppose a friend tells you a coin is unfair. The first thing you'd ask is how unfair. Is it 52 heads in 100 tosses, or 90? It's the same with a broken symmetry. It becomes physics when you can say how much it's broken, and compare that with what chance would do.",
      "There are two ways to say it. If the two sides are far apart, divide them: 130 on one side and 70 on the other is 1.86 times as many. If they're nearly equal, look only at the difference and compare it with the whole: 939.57 and 938.27 differ by 1.30, which is 0.14%.",
      "In Wu's experiment, two things decide how lopsided the count is. The electrons have to be fast, because only the fast ones are nearly all left-handed. And the nuclei have to be lined up, because any that point the wrong way hide the effect of the others. So the effect is speed times line-up. Along the spin arrow the count is 1 minus that, and against it 1 plus that.",
      "Then ask about chance. If 10,000 counts are split between two equal counters, a difference of 100 is quite usual, because 100 is the square root of 10,000. A difference of 1,000 isn't.",
    ],
    see: {
      demo: { plot: "mirrortest" },
      guess: "At a line-up of 0%, both curves are flat. Set it to 50%. How many times as many electrons go against the arrow as along it? Then guess for 100%: twice that number, or more?",
      saw: "At 50% it's 0.7 along and 1.3 against, so 1.86 times as many. At 100% it's 0.4 and 1.6, so 4 times. The two counts change evenly with the line-up, but their ratio doesn't, because one goes up while the other goes down. At 90° nothing changes at all.",
    },
    plan: [
      "Find the two numbers you have to compare.",
      "Divide by whatever comes after “than” or the last “as.”",
      "For “how many times,” divide one whole by the other. For “what percentage more,” divide the difference.",
      "For Wu's counts, it's 1 minus speed × line-up along the arrow, and 1 plus that against it.",
      "Ask whether chance alone could do it, by comparing with the square root of the total count.",
    ],
    say: {
      ask: "Why wasn't it enough for Wu to find that some electrons go down and some go up?",
      points: ["The mirror asks for equal numbers, not for no electrons", "So you have to count both directions and compare them", "Chance always makes a small difference, about the square root of the count", "The difference she saw was far larger, and it went away with the line-up"],
      model: "Some always go up and some go down, even if nature respects the mirror. What the mirror asks for is equal numbers. So she had to count both and compare them, and the difference had to be far larger than chance makes it, which is about the square root of the count. It was. And as the crystal warmed up and the nuclei fell out of line, the difference faded away. So it really came from the spin.",
    },
    step: "How strong is the preference?",
    before: { lesson: "probability", what: "how large a difference chance alone makes when you count a lot" },
    make: (r, level) => (level === 1 ? (r.chance(0.6) ? percentApart : countsCompared) : level === 2 ? wuForward : lopsidedStretch)(r),
  },
  {
    id: "double-mirror", name: "The mirror and antimatter", concept: true,
    spot: "The weak force meets a mirror or antimatter, someone tries to explain left and right by radio, or somebody builds a copy of a decay experiment.",
    teach: [
      "Think of a light on a staircase with one switch upstairs and another downstairs. Flip either of them, and the light changes. Flip both, and it's back to what it was. The weak force has two switches like that. One is the mirror, and the other is antimatter.",
      "Ordinary cobalt sends its electrons mostly against the spin arrow. Flip the first switch by looking at it in a mirror, and there they go along the arrow. Flip the second one instead by taking anti-cobalt, and its positrons go along the arrow too. Flip both, and they go against it again.",
      "So the weak force notices each switch by itself, but when you flip both, it can hardly tell that you did anything. That's why it can help you explain “right” to a stranger only if you know the stranger is made of matter.",
      "The light has a tiny flaw, though. In the decays of K mesons, flipping both switches doesn't bring back exactly the same light. A third switch, running the film backward, has just the same flaw. Flip all three at once, and as far as anyone knows the match is exact.",
    ],
    see: {
      demo: { plot: "mirrortest" },
      guess: "Set the line-up to 60%. One curve is our world, and the other is its mirror image. A friend measures the angles in a real experiment, with no mirror, and gets exactly the curve of the mirror image. How can that be?",
      saw: "Along the arrow our world gives 0.64, and the mirror image gives 1.36. No cobalt of ours ever gives 1.36, but anti-cobalt does. So your friend's nuclei are antimatter. The curve of the mirror image is real after all, just not for our kind of matter.",
    },
    plan: [
      "Ask whether the weak force is involved. If not, neither the mirror nor antimatter changes anything.",
      "Start with what you know: matter sends electrons against the spin arrow, and neutrinos are left-handed.",
      "Count the swaps, mirror and antimatter. One reverses the preference, and two bring it back.",
      "If the question asks for “exactly,” remember the small crack from 1964.",
    ],
    say: {
      ask: "Why can you explain “right” by radio, but only if the other person is made of matter?",
      points: ["Only the weak force knows left from right", "In Wu's experiment most electrons leave on one side of the turning", "Antimatter does it the other way around", "So a friend made of antimatter would learn the opposite hand without noticing"],
      model: "Only one force of nature can tell left from right, and that's the weak force. So I ask my friend to line up cobalt nuclei and see on which side most of the electrons leave. Seen from there, the nuclei turn clockwise, and once my friend knows clockwise, right is easy to explain. But anti-cobalt sends its positrons to the other side. If my friend is made of antimatter, my friend can do everything correctly and still learn the wrong hand.",
    },
    step: "Antimatter turns it around",
    make: (r, level) => (level === 1 ? bothMirrors(r, 1) : level === 2 ? (r.chance(0.7) ? wuWorlds(r) : bothMirrors(r, 2)) : r.chance(0.4) ? swapChain(r) : bothMirrors(r, 3)),
  },
  {
    id: "law-or-result", name: "Even law, lopsided result", concept: true,
    spot: "Something in the world is lopsided, one-handed or only runs one way in time, and the question is whether the laws of nature are to blame.",
    teach: [
      "Toss one coin, and it shows heads. The coin is fair, but the result isn't half and half, and it can't be, because a coin has to show something. So a perfectly even law can give a lopsided result every single time.",
      "Now suppose the first toss gets copied, and everybody who comes later lays down a coin the same way as the one before. After a while there are a million heads and no tails, and a visitor would swear that nature prefers heads. But there was only one toss. That may be what happened with the left-handed parts of life.",
      "The one-way world works in a similar way. Any single bump between two atoms could run either way. But of all the ways to arrange 10²⁵ atoms, nearly all look like a broken egg and hardly any like a whole one, so chance never finds the way back.",
      "So when you see something lopsided, check three things before you blame the law. Did it have to come out some way? Was one choice copied? Or is something around it already lopsided?",
    ],
    see: {
      demo: { plot: "tosses" },
      guess: "Think of 10 grains of iron, each equally likely to end up pointing left or right. Set 10 tries and a chance of 0.5. The hill has the same shape on both sides, so the law is even. How often do you think the result is even too, 5 and 5? Read the height at 5.",
      saw: "Only about 0.25. In three out of four tries the result is lopsided, though the law is perfectly even. With 60 tries, exactly 30 comes up only about once in ten. And with 10, the chance that all of them end up on one side is so small you can hardly see it, about one in a thousand for each side.",
    },
    plan: [
      "Did it have to come out some way or other? Then one result says nothing.",
      "Is each case a fresh start, or a copy of an earlier one?",
      "Is something in the surroundings already lopsided, such as the turning Earth?",
      "How many parts are involved? One or two can run both ways in time, but a crowd can't.",
      "Only if every fresh start in even surroundings comes out the same way is the law itself lopsided.",
    ],
    say: {
      ask: "If all the laws run both ways in time, why do we grow older and never younger?",
      points: ["Any single collision of atoms could run either way", "Our bodies are made of a huge number of atoms", "To run backward, all of them would need just the right motion at once", "That isn't forbidden, only incredibly unlikely"],
      model: "If you watch two atoms bump into each other, you can't tell whether the film is running forward or backward. But I'm made of an enormous number of atoms. For me to grow younger, all of them would have to do exactly the right thing at the same moment. No law forbids it. It's just that there are so many more ways to be worn out than to be new that chance always leads to the worn-out kind.",
    },
    step: "Why nearly?",
    make: (r, level) => (level === 2 && r.chance(0.35) ? tidyByChance(r) : level === 3 && r.chance(0.35) ? sendBack(r) : evenLaw(r, level)),
  },
];

export const coach: LessonCoach = {
  lesson: "symmetry",
  mistakes,
  ideas,
  questions: {
    // You wake in a sealed room, far from any planet.
    "1jzz4n8": {
      idea: "same-laws", level: 2, options: [{ mistake: "feel-the-move" }, { mistake: "feel-the-move" }, null],
      solution: ["For each change, ask whether it touches the distances or the changes of velocity inside the room.", "A new place doesn't. Empty space is the same everywhere, so nothing comes out differently.", "A steady 1,000 km/s doesn't either. Everything inside shares it, and no velocity changes.", "A turn once a minute does. Every part of the room keeps changing direction, but a loose thing doesn't, so loose things drift to the walls.", "So the turning is the only one you can discover from inside."],
      sense: "With a wall 5 m from the center, a turn in 60 seconds gives v² / r = 0.055 m/s². That's only about 1/180 of your usual weight, but it's easy to measure.",
    },
    // In 1972 the space probe Pioneer 10 left with a metal plate.
    "1rkwaxw": {
      idea: "size-ruler", level: 1,
      typed: [
        { value: 21.1, why: "That's one wave. The number beside the woman says there are 8 of them.", mistake: "stopped-early", work: ["1 wave = 21.1 cm"] },
        { value: 29.1, why: "You added a count to a length. The 8 tells you how many times to take the 21.1 cm.", mistake: "added-not-multiplied", work: ["8 + 21.1 = 29.1"] },
        { value: 2.6375, why: "You divided the wave into 8 parts. But the woman is 8 waves tall, not an eighth of one.", mistake: "wrong-base", work: ["21.1 / 8 = 2.64 cm"] },
      ],
      solution: ["Strangers don't know the meter. But hydrogen is the same everywhere, and its radio wave is always 21.1 cm long.", "The number 8 counts these waves. Laid end to end, they reach from her feet to the top of her head.", "8 × 21.1 = 168.8 cm."],
      sense: "1.69 m is a normal height for a person. If size were a symmetry, atoms could come in any size, and there'd be no ruler like this.",
    },
    // Why does a film of a breaking egg look wrong when run backward?
    "15zoyxy": {
      idea: "law-or-result", level: 1, options: [{ mistake: "laws-have-arrow" }, null, { mistake: "laws-have-arrow" }],
      solution: ["Look at one single step, where two atoms bump and move apart. Run backward, they bump and move apart too, so that's just as possible.", "Gravity is fine as well. A ball that goes up and a ball that comes down are each other's backward film.", "So nothing in the laws forbids the backward egg.", "But an egg has about 10²⁵ atoms, and all of them would need just the right motion at the same moment.", "That's possible, but so unlikely that it never happens. It's the odds that give time its direction."],
      sense: "With two carts and a perfect bounce, the backward film really happens. You can try it in the experiment in this lesson.",
    },
    // Energy is conserved. Which fact about the laws does that go with?
    "1gnk9ef": {
      idea: "symmetry-gives", level: 1, options: [{ mistake: "wrong-partner" }, { mistake: "wrong-partner" }, null],
      solution: ["Ask how you could cheat if one of these facts weren't true.", "If the laws changed with the day, you could lift water on a day when it's light and let it down on a day when it's heavy. You'd gain energy.", "So energy is conserved only if the laws are the same at all times.", "The same everywhere goes with momentum, and the same in every direction goes with angular momentum."],
      sense: "One way to remember it is that energy goes with time, because you pay today and get it back tomorrow.",
    },
    // Suppose gravity pulled with 9 newtons on each kilogram on Mondays.
    "1v4r7ho": {
      idea: "symmetry-gives", level: 1,
      typed: [
        { value: 5000, why: "That's what the mill gives you on Tuesday. But lifting the water on Monday wasn't free.", mistake: "one-side-only", work: ["50 × 10 × 10 = 5,000 J"] },
        { value: 4500, why: "That's what you pay on Monday. The gain is whatever comes back beyond that.", mistake: "one-side-only", work: ["50 × 9 × 10 = 4,500 J"] },
        { value: 50, why: "That's how much harder all the water is pulled on Tuesday, in newtons. The water also moves 10 m, and energy is force times distance.", mistake: "stopped-early", work: ["50 × (10 − 9) = 50"] },
        { value: 9500, why: "You added what you paid to what you got back. To find a gain, you subtract.", mistake: "added-not-multiplied", work: ["5,000 + 4,500 = 9,500 J"] },
      ],
      solution: ["The energy for lifting is mass × pull on each kilogram × height.", "On Monday you pay 50 × 9 × 10 = 4,500 J.", "On Tuesday the same water comes down the same 10 m, but it's pulled harder, so you get 50 × 10 × 10 = 5,000 J.", "The gain is 5,000 − 4,500 = 500 J, week after week."],
      sense: "500 J would lift a person by about 70 cm, for nothing. Nobody has ever found a mill like this, and that's a good sign that the laws don't change with time.",
    },
    // All known life builds its proteins from left-handed parts.
    "117u3vb": {
      idea: "law-or-result", level: 1, options: [null, { mistake: "result-shows-law" }, { mistake: "result-shows-law" }],
      solution: ["Ask whether all living things are fresh starts or copies.", "They have common ancestors. Each cell hands on its machinery, and that machinery only fits one hand.", "So the whole living world counts as one toss of the coin.", "The electric forces that hold molecules together don't know left from right. A mirror-image creature, with mirror-image food, should live just as well."],
      sense: "If you make these molecules in the laboratory from simple materials, you get equal amounts of both hands. There, the coin is tossed again for each molecule.",
    },
    // A top spins with its arrow pointing straight up.
    nqjtiu: {
      idea: "mirror-arrows", level: 1, options: [{ mistake: "two-kinds-mixed", work: ["The mirror turns everything upside down.", "So the arrow points down."] }, null, { mistake: "two-kinds-mixed" }],
      solution: ["Forget the arrow at first and look at the turning. Let's say that, seen from above, the top goes around counterclockwise.", "The mirror on the floor swaps up and down. It doesn't swap any of the directions in which the rim moves.", "So, seen from above, the image goes around the same way.", "Curl your right hand along with it, and your thumb points up, as before."],
      sense: "Try it with a coin spinning on a mirror. The coin and its image touch at one point and turn along with each other.",
    },
    // A class agrees to use the left hand in every rule for magnetism.
    "1s1ianf": {
      idea: "mirror-arrows", level: 2, options: [null, { mistake: "one-flip-of-two", work: ["The left hand reverses B.", "So the force is reversed too."] }, { mistake: "one-flip-of-two" }],
      solution: ["It takes two steps to get from the currents to a push, and each of them uses a hand.", "Step one goes from the current to B. With the left hand, B points the opposite way.", "Step two goes from v and B to the force. With the left hand, the result is reversed once more.", "The two swaps cancel, so every push, pull and swing comes out as it does with the right hand."],
      sense: "Only the arrow in between, B, looks different in their books. Nobody has ever seen B, only what it does.",
    },
    // Why were two decays, one into two pions and one into three, such a puzzle?
    tvls3u: {
      idea: "parity-sign", level: 2, options: [{ mistake: "pieces-inside" }, { mistake: "pieces-inside" }, null],
      solution: ["Every pion has the sign minus, and the signs get multiplied.", "Two pions make (−1) × (−1) = +1. Three pions make (−1) × (−1) × (−1) = −1.", "One particle has one sign. If no force can change it, one particle can't do both, so there had to be two particles.", "But the mass and the lifetime agreed as closely as anyone could measure, which pointed to one particle.", "The way out is that it's one particle, and the weak force doesn't keep the sign."],
      sense: "There's nothing wrong with a particle that can break up in several ways. The only trouble was the sign.",
    },
    // Half lined up, the count along the arrow is 0.7, and against it 1.3.
    arw03b: {
      idea: "how-lopsided", level: 1,
      typed: [
        { value: 0.538, why: "You divided the wrong way around. More electrons fly against the arrow, so the number has to be above 1.", mistake: "wrong-base", work: ["0.7 / 1.3 = 0.538"] },
        { value: 1.3, why: "That compares with the average, which is 1. The question compares with the other side, and that has only 0.7.", mistake: "wrong-base", work: ["1.3 / 1 = 1.3"] },
        { value: 0.6, why: "That's the difference. “How many times” asks you to divide.", mistake: "wrong-base", work: ["1.3 − 0.7 = 0.6"] },
        { value: 0.857, why: "That's only the extra part, 0.6 more for every 0.7. The question asks how many times as many there are in all.", mistake: "wrong-base", work: ["0.6 / 0.7 = 0.857"] },
      ],
      solution: ["Compared with the average, the count is 1.3 against the arrow and 0.7 along it.", "“How many times” means you divide one by the other.", "1.3 / 0.7 = 1.857, so about 1.86 times as many go against the arrow."],
      sense: "If nature respected the mirror, it would be 1. With all the nuclei lined up, it would be 1.6 / 0.4 = 4.",
    },
    // You talk by radio to someone in a distant galaxy.
    pi8p6: {
      idea: "double-mirror", level: 1, options: [{ mistake: "agreement-as-fact" }, null, { mistake: "agreement-as-fact" }],
      solution: ["The message has to point to something nature itself decides.", "A picture doesn't do that. Whether its first dot belongs on the left or on the right is something we agreed on.", "A compass doesn't either. Which end we call north is an agreement too, and magnetism works the same in the mirror.", "The weak force does. Look at lined-up cobalt nuclei from the side where most of the electrons come out, and they turn clockwise.", "Once your friend knows “clockwise,” your friend can work out “right.”"],
      sense: "There's still one catch. If your friend is made of antimatter, the result is the opposite hand, and that's what the next step of the lesson is about.",
    },
    // You build an alarm that rings after a million ticks.
    "21i1k5": {
      idea: "double-mirror", level: 3, options: [null, { mistake: "mirror-must-hold", work: ["A mirror copy has the same parts, so it does the same."] }, { mistake: "one-flip-of-two" }],
      solution: ["In the first alarm most electrons fly up into the counter. They fly against the spin arrow, so the arrow points down.", "Put a mirror on the floor and build the image from ordinary matter. Its spin arrow still points down and its counter is below, but real electrons still go up, so most of them miss it.", "Build the same shape from antimatter, and the positrons go along the arrow, which is down. So they miss the counter above.", "Now make both changes. The mirrored counter is below, and the positrons fly down. The preference has been reversed twice, so the alarm rings on time, apart from the tiny crack of 1964."],
      sense: "It works the same way wherever you put the mirror. One swap makes the alarm fail, and two make it work again.",
    },
    // A proton has a mass of 938.27 units and a neutron 939.57 units.
    b8wian: {
      idea: "how-lopsided", level: 1,
      typed: [
        { value: 1.3, why: "That's the difference in MeV. A percentage compares it with the whole mass.", mistake: "stopped-early", work: ["939.57 − 938.27 = 1.30"] },
        { value: 0.001386, why: "That's the fraction as a plain number. For a percentage, multiply by 100.", mistake: "stopped-early", work: ["1.30 / 938.27 = 0.001386"] },
        { value: 100.139, why: "That's the whole neutron as a percentage of the proton. The question only asks how much is extra.", mistake: "wrong-base", work: ["939.57 / 938.27 × 100 = 100.14"] },
      ],
      solution: ["How much heavier is it? 939.57 − 938.27 = 1.30 MeV.", "Compared with the proton, that's 1.30 / 938.27 = 0.001386.", "As a percentage, it's 0.001386 × 100 = 0.1386%."],
      sense: "It's like two people of 72 kg who differ by 100 grams. That's too close to be chance, but it still isn't equal.",
    },
    // A tiny grain of hot iron cools far from any magnet.
    "1dxnaoy": {
      idea: "law-or-result", level: 2, options: [{ mistake: "result-shows-law" }, { mistake: "result-shows-law" }, null],
      solution: ["In iron, the little magnets want to point the same way as their neighbors. The law doesn't say which way that is.", "So the grain has to end up with some direction, and a tiny accident decides which.", "Cool a thousand grains that lie every which way, and their directions are spread evenly.", "The law treats all directions alike, but each single result has only one. That's a broken symmetry."],
      sense: "Compare this with Wu, where every new sample gave the same preference. There the law itself is lopsided. Here every new grain gives another direction.",
    },
  },
};
