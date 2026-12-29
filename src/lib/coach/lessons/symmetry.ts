/** The coach for "Symmetry in the laws". See README.md in the folder above. */
import { area, fromCases, slope, solve, type Case } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import type { Random } from "../random";
import { capital, G_EARTH as g, many, num, PEOPLE, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "feel-the-move", habit: "everyday", name: "Thought you can feel speed or place",
    thinking: "Whenever you were taken from one place to another, you noticed it: the seat pushed, the road rattled, the wind blew. So it seems that being somewhere else, or moving fast, must show itself somehow.",
    why: [
      "Go through what you really noticed: starting, braking, bumps and curves. All of these are changes of velocity. Now think of an airplane in calm air at 900 km/h. You pour water, and it goes straight into the cup. A dropped coin lands at your feet.",
      "At this moment you race around the Sun at 30 km/s, about a hundred times as fast as that airplane. You had to learn it from a book.",
    ],
    fix: "Ask what a change does to the distances and to the changes of velocity inside the room. A new place or a steady speed touches neither of them.",
    always: "Steady speed and place cannot be felt. Only a change of velocity can.",
  },
  {
    id: "all-is-relative", habit: "limits", name: "Took a rule for one without limits",
    thinking: "Place does not matter, direction does not matter, speed does not matter, names are only an agreement, a lopsided result is only chance. Each of these was right where you met it. After a while such a sentence sounds like a rule for everything, and there seems to be no need to look at the case itself.",
    why: [
      "Sit on an office chair with your eyes shut and let someone spin you. You know it at once, and your arms are pulled outward. No looking out is needed.",
      "Or take the size. A mouse survives a fall from a roof, a horse does not. If size did not matter, both would come out alike. Every rule holds under its own conditions, and nature says yes to some changes and no to others.",
    ],
    fix: "Do not carry a rule over from another case. Ask what it needed there, and look here for one thing that would come out differently: water in a bucket, a load on a bone, a storm that always turns the same way.",
    always: "A rule from another case? First ask whether its conditions hold here.",
  },
  {
    id: "grows-alike", habit: "scaling", name: "Let everything grow alike",
    thinking: "Twice as big sounds like twice as much of everything: twice the height, twice the weight, twice the strength. For a longer rope or a longer road that is even right.",
    why: [
      "Build a cube of two sugar cubes along each edge and count: there are 8, not 2 and not 4. So it weighs 8 times as much. Now look at it from above. It stands on 4 squares.",
      "So 8 times the weight presses on 4 times the ground, and every square carries double. Do it once more with 3 along the edge: 27 cubes stand on 9 squares.",
    ],
    fix: "Ask first whether the thing goes with a length, with an area or with a volume. Then multiply once, twice or three times.",
    always: "Length once, area twice, volume three times.",
  },
  {
    id: "laws-have-arrow", habit: "cause", name: "Blamed the laws for the one-way world",
    thinking: "You have never seen a cup jump back together, so there must be a law that forbids it. It is natural to look for a force that works in only one direction of time.",
    why: [
      "Film two billiard balls that touch and part. Show the film backward, and nobody can say which way is right. Each single touch works both ways, and the touch of two atoms does too.",
      "Now shake a box with 5 red balls on the left and 5 blue ones on the right. They mix. No law stops them from sorting themselves again. With 10 balls you might even see it one day. With as many as there are atoms in an egg, never.",
    ],
    fix: "Ask how many parts are in it. One or two parts: the backward film is fine. A huge number of parts: it would need a teamwork that never happens by chance.",
    always: "One collision runs both ways. A crowd does not, because of the odds.",
  },
  {
    id: "wrong-partner", habit: "names", name: "Mixed up which goes with which",
    thinking: "Place, direction, time, steady speed: they come in one row, and each has a name and a partner. They sound alike, and it is easy to hand the right thing to the wrong neighbor.",
    why: [
      "Each pair can be tested by breaking it. Make gravity weaker on Mondays, and a water mill gives you energy for nothing. So a law that changes with time spoils the energy.",
      "Make one place special, say a wall in the middle of the ice. A puck bounces off and its momentum is gone. Make one direction special, as the Earth's magnetism does for a compass needle, and turning is no longer free.",
    ],
    fix: "Ask what you would do to break the symmetry, and what would then no longer add up.",
    always: "Shift gives momentum, turn gives angular momentum, waiting gives energy.",
  },
  {
    id: "one-side-only", habit: "part", name: "Counted only one side",
    thinking: "You worked out one half of the story correctly, and it looks like a full answer. But there was a second half: what was paid, or what the partner gets.",
    why: [
      "If you buy a bicycle for 90 and sell it for 100, you have not earned 100. The question of a gain always has two numbers in it, and only their difference counts.",
      "It is the same with two things that push each other. What one gains is only half the account. The other one loses exactly as much, and only both together show that nothing was made.",
    ],
    fix: "Make a little table with two rows: in and out, or first and second. Fill in both before you answer.",
    always: "Two rows, two numbers, then compare them.",
  },
  {
    id: "two-kinds-mixed", habit: "picture", name: "Mixed up the two kinds of arrows",
    thinking: "A push, a velocity, a spin, a magnetic field: all are drawn as arrows, so they look like the same kind of thing. It is natural to use one mirror rule for all of them.",
    why: [
      "Lay a mirror on the table and spin a coin on it, standing on its edge. The image hangs upside down below, but it turns the same way around. If the turning has not changed, the arrow that stands for it cannot have changed either. A pencil standing there would point the other way in the mirror.",
      "Now hold the mirror upright beside the spinning coin. The image turns against it, so here the spin arrow has to change. The standing pencil looks just as before.",
    ],
    fix: "Ask first what the arrow stands for. Something that really goes or pulls that way reflects like a pencil. For something that turns, reflect the turning and draw the arrow anew.",
    always: "Does it go somewhere, or does it go around? Then reflect it.",
  },
  {
    id: "one-flip-of-two", habit: "part", name: "Counted one swap and missed the other",
    thinking: "Something was turned around, so the result should come out turned around. That is good thinking for one swap. Here there are two of them, or one is missing that would have to go with it.",
    why: [
      "Turn a glove inside out: a left glove becomes a right one. Do it again, and it is a left glove once more. Two swaps are as good as none.",
      "It is the same with minus signs. One minus turns the number around, two bring it back. So the number of swaps decides, not the fact that something was swapped.",
    ],
    fix: "List every swap on the way from the start to the thing you can measure, and count them. Even: nothing changes. Odd: it turns around.",
    always: "Count the swaps. Two cancel, one does not.",
  },
  {
    id: "agreement-as-fact", habit: "names", name: "Took an agreement for a fact of nature",
    thinking: "Everybody you know calls the same hand “right” and the same end of a needle “north”. A word that all people share feels like a part of the world itself.",
    why: [
      "Try to explain “right” on the telephone to someone who has never heard the word, without “left”, “clockwise” or “north”. You will always end up saying: look at this thing here. A picture does not help either, for they might print it the wrong way around and never know.",
      "“North” is the end of the needle that somebody painted. In a mirror-image needle the painted end pulls the other way, and it works just as well.",
    ],
    fix: "For every word you use, ask: could they find this out by an experiment, or did we agree on it? Only an experiment can carry the message.",
    always: "Ask: did nature decide this, or did we?",
  },
  {
    id: "added-not-multiplied", habit: "adding", name: "Added where it has to be multiplied",
    thinking: "Several things come together, and with most things we count, together means adding. So you added them, or you gave the answer to the side that had more of them.",
    why: [
      "Think of a light with a switch. Flip it once, and it changes. Flip it again, and it is back. After three flips it is changed, but not three times as much. What counts is whether the number of flips is even or odd.",
      "Signs work like that: (−1) × (−1) = +1. A mirror acts on all parts at once, so each part puts in its factor.",
    ],
    fix: "Ask what each part does: does it put something on top, or does it change what is already there by a factor? A factor is multiplied.",
    always: "Factors multiply. Count how many are minus: even or odd?",
  },
  {
    id: "pieces-inside", habit: "picture", name: "Thought the pieces were inside before",
    thinking: "When a toy breaks, you find the parts it was built from. So a particle that breaks up should always give the same pieces, and they should weigh as much as it did.",
    why: [
      "A particle is not a bag. The pions are made at the moment of the decay, out of energy. The same K meson can give two of them, or three, or something else again, each with its own chance.",
      "What has to come out right is the total energy. The mass of a K meson is worth about 494 units (MeV), and a pion takes about 140. Two pions use up 280, and the rest is their motion. Three use up 420, and less is left for motion.",
    ],
    fix: "Do not ask what was inside. Ask what the conservation laws allow: energy, momentum, charge, and perhaps parity.",
    always: "Decay products are made, not let out. Check the laws, not the parts.",
  },
  {
    id: "result-shows-law", habit: "cause", name: "Read the law off one result",
    thinking: "Something came out lopsided, or against the rule, and the laws of nature seem the best place to look for the cause. When there is only one kind around, the other kind looks forbidden.",
    why: [
      "Toss a coin once. It shows heads. That says nothing about coins preferring heads, for it had to show something. Only many fresh tosses can tell.",
      "In some countries everybody drives on the left. No law of nature is behind it. Somebody began, and all the others followed, because copying is easier than changing. In other countries it went the other way.",
    ],
    fix: "Ask two questions. Had it to come out some way? And is every new case a fresh start, or a copy of an old one?",
    always: "One lopsided result proves nothing. Try many fresh starts.",
  },
  {
    id: "mirror-must-hold", habit: "everyday", name: "Was sure the mirror always works",
    thinking: "In a mirror nothing looks impossible. A mirrored kitchen, a mirrored clock, a mirrored car: they could all be built, and they would all work. So it seems plain that this holds for everything.",
    why: [
      "It does hold for everything you can touch, because there only gravity and electricity are at work. All the physicists thought so too, up to 1956. Then Wu lined up cobalt nuclei and looked, and the electrons went mostly to one side.",
      "What seems beyond doubt is only what has always worked so far. Nobody had ever tried it with the weak force.",
    ],
    fix: "Ask which force is at work. With gravity, electricity and the strong force the mirror holds. With the weak force it does not.",
    always: "Mirror question? First ask: is the weak force in it?",
  },
  {
    id: "wrong-base", habit: "reading", name: "Compared with the wrong number",
    thinking: "You had the right two numbers and put them together in a way that also gives a sensible looking result. “How many times”, “how much more” and “what percent” sound nearly the same.",
    why: [
      "Try it with a shirt that costs 40 and one that costs 50. The second costs 1.25 times as much, 10 more, and 25% more. Three true answers to three different questions.",
      "And turned around, the first costs 0.8 times as much as the second. Which number stands below decides what you compare with.",
    ],
    fix: "Say the question in this form: this one, compared with that one. “That one” goes below the line.",
    always: "What stands after “than” goes below the line.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "You worked something out and it came out well, so it looked like the end. But it was a number on the way, not the one that was asked for.",
    why: [
      "It happens most when the first step was the hard one. The relief of having it feels like having finished.",
      "The unit or the size often gives it away. A person who is 21 cm tall, or a neutron that is more than twice as heavy as a proton, cannot be the answer.",
    ],
    fix: "When you have a number, read the last sentence of the question again and say the number together with what it means.",
    always: "Read the last sentence once more before you answer.",
  },
  {
    id: "anti-everything", habit: "names", name: "Turned everything around for antimatter",
    thinking: "The name says “anti”, so everything about it should be the opposite: the charge, the mass, the way it falls, the way it burns. Films help this picture along.",
    why: [
      "A positron was first found by the track it left. It bent the other way in a magnet, and by just as much as an electron would. The charge is opposite, the mass is the same.",
      "In 2023 atoms of anti-hydrogen were let go in a trap at CERN, and they fell down. And their light shows the same colors as the light of hydrogen, as closely as anyone can measure.",
    ],
    fix: "Turn around the charge, and the hand that the weak force prefers. Leave the mass, gravity and the inner workings as they are.",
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
    question: `Two carts collide on a track beside the railway. Seen from the ground, the first cart goes from ${u} m/s forward to ${-v} m/s backward. ${who} watches it from a train that glides forward at ${w} m/s, beside the track. With forward as plus, what does ${who} find for this cart?`,
    right: [`From ${a} to ${b} m/s, and the same force as on the ground`, `Both velocities are ${w} m/s less, so the change is ${num(v - u)} m/s for both observers.`],
    wrong: [[`From ${a} to ${b} m/s, and a weaker force than on the ground`, "A force shows itself in the change of velocity, and the change is the same for both. The gliding of the train has no part in it.", "feel-the-move"], [`From ${a} to ${num(v)} m/s, and so a weaker force than on the ground`, `You took the ${w} m/s of the train away before the crash and forgot them after it. The train still glides.`, "one-side-only"]],
    solution: [`Seen from the train, everything outside has ${w} m/s less forward speed.`, `Before the crash: ${u} − ${w} = ${a} m/s. After it: −${-v} − ${w} = ${b} m/s.`, `The change is ${num(v - u)} m/s, just as for someone on the ground: −${-v} − ${u} = ${num(v - u)}.`, "The crash takes the same time for both, so both find the same force. Newton's law holds in the train as it does outside."],
    sense: "So a crash test can be done on a road or in a moving train, and the damage is the same.",
    because: "The force comes from how far the bumpers of the carts are pressed in. A look from a train window does not change a distance.",
  };
}
function spinRoom(r: Random): Made {
  const R = r.pick([3, 4, 5, 6, 8, 10]), T = r.pick([4, 5, 6, 8, 10, 12, 15, 20]), v = (2 * Math.PI * R) / T, push = (v * v) / R;
  return {
    question: `A round room in space, ${R} m from its middle to the wall, turns once every ${T} seconds. The people inside can tell that it turns: the wall presses against their backs. How many newtons is that for each kilogram?`,
    right: { value: push, why: `The wall moves at 2π × ${R} / ${T} = ${num(v, 4)} m/s, and v² / r is ${num(push)} m/s². That takes ${num(push)} N for each kilogram.` },
    wrong: [
      { value: v, why: `${num(v)} m/s is the speed of the wall. Speed alone presses on nobody. The bending of the path does, and that is v² / r.`, mistake: "stopped-early", work: [`2π × ${R} / ${T} = ${num(v)} m/s`] },
      { value: v / R, why: "The square is missing. Twice the speed means turning twice as fast through a velocity that is twice as large, so it counts twice.", mistake: "grows-alike", work: [`${num(v, 4)} / ${R} = ${num(v / R)}`] },
      { value: v * v, why: `That is v². It still has to be divided by the ${R} m of the radius.`, mistake: "stopped-early", work: [`${num(v, 4)}² = ${num(v * v)}`] },
    ],
    typed: { unit: "N", hint: "First the speed of the wall: once around, 2π r, in the time of one turn. Then the acceleration in a circle is v² / r." },
    solution: ["A steady turn is not one of the symmetries, because every part of the wall changes its velocity all the time.", `The wall goes around 2π × ${R} = ${num(2 * Math.PI * R)} m in ${T} seconds, so v = ${num(v, 4)} m/s.`, `The acceleration toward the middle is v² / r = ${num(v * v, 4)} / ${R} = ${num(push)} m/s².`, `For each kilogram the wall has to push with ${num(push)} N.`],
    sense: `On the Earth it would be 9.8 N. So this is ${num((push / g) * 100, 2)}% of the usual weight. The same room gliding at 30 km/s without turning would give nothing at all.`,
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
      question: `You want to tell strangers on a distant planet how ${long} a ${thing} is: ${num(size)} cm. They do not know our centimeters, but they know the radio waves of hydrogen, each 21.1 cm long. How many of these waves is that?`,
      right: { value: count, why: `${num(size)} / 21.1 = ${num(count, 4)}. The strangers can measure the wave themselves.` },
      wrong: [
        { value: HYDROGEN / size, why: "That is what share of the whole one wave makes. You divided the wrong way around.", mistake: "wrong-base", work: [`21.1 / ${num(size)} = ${num(HYDROGEN / size)}`] },
        { value: size * HYDROGEN, why: "You multiplied. But each wave covers 21.1 cm, so there are fewer waves than centimeters.", mistake: "wrong-base", work: [`${num(size)} × 21.1 = ${num(size * HYDROGEN)}`] },
      ],
      typed: { unit: "waves", hint: "How many pieces of 21.1 cm fit into the whole length?" },
      solution: ["All hydrogen atoms send out radio waves of the same length, here and in the farthest galaxy. So the wave is a ruler that everybody owns.", `Ask how many of them fit into ${num(size)} cm: ${num(size)} / 21.1 = ${num(count, 4)} waves.`],
      sense: `${Math.round(count)} waves are about ${Math.round(count) * 20} cm if you take 20 cm for one. That fits.`,
      proof: () => { let left = size, k = 0; for (; left >= HYDROGEN; k++) left -= HYDROGEN; return k + left / HYDROGEN; },
    };
  }
  return {
    question: `A message from the stars shows a picture of something like a ${thing}. Beside it stands the number ${n}, and a drawing of a hydrogen atom sending out a wave. That wave is 21.1 cm long everywhere. How ${long} is it, in centimeters?`,
    right: { value: cm, why: `The number counts waves: ${n} × 21.1 = ${num(cm)} cm.` },
    wrong: [
      { value: n + HYDROGEN, why: "You added a count to a length. Each of the waves is 21.1 cm long, so take 21.1 that many times.", mistake: "added-not-multiplied", work: [`${n} + 21.1 = ${num(n + HYDROGEN)}`] },
      { value: HYDROGEN, why: `That is one wave. The picture says that there are ${n} of them.`, mistake: "stopped-early", work: ["1 wave = 21.1 cm"] },
      { value: HYDROGEN / n, why: "You divided. That would be the length if the thing were only a small part of one wave.", mistake: "wrong-base", work: [`21.1 / ${n} = ${num(HYDROGEN / n)} cm`] },
    ],
    typed: { unit: "cm", hint: `The ${n} counts waves, and each of them is 21.1 cm long.` },
    solution: ["Strangers cannot know our meter. But hydrogen is the same everywhere, and its wave is always 21.1 cm long.", `So it is as ${long} as ${n} waves laid end to end.`, `${n} × 21.1 = ${num(cm)} cm.`],
    sense: `That is ${num(round(cm / 100, 3))} m, a size that you can check with your own ruler at home.`,
    proof: () => { let sum = 0; for (let i = 0; i < n; i++) sum += HYDROGEN; return sum; },
  };
}

/** Something made n times as large in every direction. */
function grown(r: Random): Made {
  const n = r.pick([1.5, 2, 2.5, 3, 4, 5, 6, 8, 10, 12]), thing = r.pick(["wooden horse", "stone lion", "chocolate rabbit", "clay pot", "loaf of bread", "wax candle", "snowman", "glass marble", "statue of a cat", "block of cheese"]);
  const [ask, power, text] = r.pick([
    ["How many times as heavy is the large one?", 3, "Weight goes with the volume"], ["How many times as many atoms are in the large one?", 3, "The number of atoms goes with the volume, for the atoms themselves do not grow"],
    ["How many times as much foil would it take to wrap the large one?", 2, "Foil goes around the skin, and the skin is an area"], ["A slice is cut straight through the middle of each. How many times as large is the slice of the large one?", 2, "A slice is an area"],
    ["Each of them stands on its base. How many times the load does one square centimeter of ground carry under the large one?", 1, "The weight goes with the volume and the base is an area, so one factor of the size is left over"],
  ] as const);
  const value = n ** power, by = (k: number) => Array.from({ length: k }, () => num(n)).join(" × "), sayWrong = (k: number) => (k === 1 ? "That is how lengths grow." : k === 2 ? "That is how areas grow." : "That is how weights and volumes grow.");
  return {
    question: `A ${thing} is copied in the same material, but ${num(n)} times as long, ${num(n)} times as wide and ${num(n)} times as high. ${ask}`,
    right: { value, why: `${text}: ${power === 1 ? `${by(3)} times the weight on ${by(2)} times the ground leaves ${num(n)}` : `${by(power)} = ${num(value)}`}.` },
    wrong: [
      ...[1, 2, 3].filter((k) => k !== power).map((k) => ({ value: n ** k, why: `${sayWrong(k)} ${text}.`, mistake: "grows-alike", work: [k === 1 ? `${num(n)} times as long, so ${num(n)} times as much` : `${by(k)} = ${num(n ** k)}`] })),
      ...(power > 1 ? [{ value: n * power, why: `You added ${num(n)} to itself. Each direction multiplies what the others have made.`, mistake: "added-not-multiplied", work: [`${power === 2 ? `${num(n)} + ${num(n)}` : `${num(n)} + ${num(n)} + ${num(n)}`} = ${num(n * power)}`] }] : []),
    ],
    typed: { unit: "times", hint: "Is it a length, an area or a volume that counts here? Try it with sugar cubes for a size of 2." },
    solution: power === 1
      ? [`The weight goes with the volume: ${by(3)} = ${num(n ** 3)} times as much.`, `The base is an area: ${by(2)} = ${num(n * n)} times as much ground.`, `So each square centimeter carries ${num(n ** 3)} / ${num(n * n)} = ${num(n)} times the load.`]
      : [`${text}.`, `Every direction puts in a factor of ${num(n)}, and there are ${power === 2 ? "two" : "three"} directions that count: ${by(power)} = ${num(value)}.`],
    sense: `For a size of 2 the sugar cubes give ${power === 1 ? "8 cubes on 4 squares, so 2 on each" : power === 2 ? "4 squares" : "8 cubes"}. ${power === 1 ? "The load grows with the size, and some day the thing breaks." : n === 2 ? "That is the case here." : `For ${num(n)} it has to be ${n > 2 ? "more" : "less"}.`}`,
    proof: () => (power === 3 ? area(() => area(() => n, 0, n, 50), 0, n, 50) : power === 2 ? area(() => n, 0, n) : solve((load) => load * area(() => n, 0, n, 50) - area(() => n * n, 0, n, 50), 0, 50)),
  };
}

/** How tall can a soft cube be? */
function jellyCube(r: Random): Made | null {
  const [what, density, low, high] = r.pick([["fruit jelly", 1050, 20, 100], ["soft cheese", 1000, 15, 80], ["wet sand", 1900, 25, 150], ["whipped cream", 400, 6, 20], ["fresh clay", 1700, 40, 150], ["bread dough", 700, 6, 20]] as const), h = r.pick([2, 3, 4, 5, 10]), k = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15]);
  const press = round((density * 9.8 * h) / 100, 2), hold = press * k, tall = h * k;
  if (tall < low || tall > high) return null;
  return {
    question: `A cube of ${what} ${h} cm tall presses on the plate with ${num(press)} N on each square meter. The ${what} gives way when the load at the bottom reaches ${num(hold)} N on each square meter. How tall, in centimeters, can a cube of it be at most?`,
    right: { value: tall, why: `The load on each square grows with the height, once. ${num(hold)} / ${num(press)} = ${k}, so the cube can be ${k} × ${h} = ${tall} cm tall.` },
    wrong: [
      { value: k, why: `${k} is how many times as tall it may be. The small cube is ${h} cm tall, so multiply.`, mistake: "stopped-early", work: [`${num(hold)} / ${num(press)} = ${k}`] },
      { value: h * Math.cbrt(k), why: "You took the cube root, as for a weight. But here the weight is spread over an area that has grown too. Only one factor of the size is left.", mistake: "grows-alike", work: [`cube root of ${k} = ${num(Math.cbrt(k))}`, `${h} × ${num(Math.cbrt(k))} = ${num(h * Math.cbrt(k))} cm`] },
      { value: h * Math.sqrt(k), why: "You took the square root, as for an area. The load on each square goes with the height itself, not with its square.", mistake: "grows-alike", work: [`√${k} = ${num(Math.sqrt(k))}`, `${h} × ${num(Math.sqrt(k))} = ${num(h * Math.sqrt(k))} cm`] },
    ],
    typed: { unit: "cm", hint: "Above each square centimeter of the bottom stands a column. How does its weight grow when the cube grows?" },
    solution: ["The weight of a cube grows as size × size × size, and its bottom as size × size.", "So the load on each square grows with the size itself: twice as tall, twice the load.", `The ${what} holds ${num(hold)} / ${num(press)} = ${k} times the load that the ${h} cm cube makes.`, `So the cube may be ${k} times as tall: ${k} × ${h} = ${tall} cm.`],
    sense: "A larger one slumps under its own weight, though its shape and its material are the same.",
    proof: () => solve((cm) => (cm / h) * press - hold, 0.1, 10000),
  };
}

function thickerLegs(r: Random): Made {
  const [animal, mm] = r.pick([["mouse", [2, 2.5]], ["fox", [8, 10, 12]], ["cat", [8, 9, 10]], ["goat", [18, 20, 24]], ["deer", [22, 25, 30]], ["dog", [12, 15, 18]]] as const), d = r.pick(mm), n = r.pick([2, 2.5, 3, 4, 5, 6]), right = d * n ** 1.5;
  return {
    question: `The leg bones of a ${animal} are ${d} mm thick. Imagine a ${animal} that is ${n} times as large. How thick, in millimeters, must its leg bones be, so that each square millimeter of bone carries no more than before?`,
    right: { value: right, why: `The weight is ${num(n ** 3)} times as much, so the slice through the bone must be ${num(n ** 3)} times as large. Its width then grows by √${num(n ** 3)} = ${num(n ** 1.5)}, and ${num(n ** 1.5)} × ${d} = ${num(right)} mm.` },
    wrong: [
      { value: d * n, why: `With ${num(n * d)} mm the bones would only keep their shape. Each square millimeter would carry ${n} times the load.`, mistake: "grows-alike", work: [`${d} × ${n} = ${num(d * n)} mm`] },
      { value: d * n ** 3, why: "The slice has to grow that much, not the thickness. The thickness counts twice in the slice.", mistake: "stopped-early", work: [`${n} × ${n} × ${n} = ${num(n ** 3)}`, `${num(n ** 3)} × ${d} = ${num(d * n ** 3)} mm`] },
      { value: d * n * n, why: "That is the factor for an area when all grows alike. But here the slice must keep up with the weight.", mistake: "grows-alike", work: [`${n} × ${n} × ${d} = ${num(d * n * n)} mm`] },
    ],
    typed: { unit: "mm", hint: "First: how many times the weight? The slice through the bone has to grow just as much. Then ask what that means for its width." },
    solution: [`The weight goes with the volume: ${n} × ${n} × ${n} = ${num(n ** 3)} times as much.`, `For the same load on each square millimeter, the slice through the bone must also be ${num(n ** 3)} times as large.`, `A slice goes with thickness × thickness. So the thickness grows by √${num(n ** 3)} = ${num(n ** 1.5)}.`, `${num(n ** 1.5)} × ${d} = ${num(right)} mm.`],
    sense: `If all grew alike it would be only ${num(n * d)} mm. That is why large animals look heavy in the legs.`,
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
    question: `${head} Suppose they had the same shape, only in two sizes. How many times the load would each square millimeter of bone carry in the ${large}?`,
    right: { value: n, why: `The load on each square goes with the size, and the size is the cube root of the ratio of the masses: ${num(ratio)} gives ${num(n)}.` },
    wrong: [
      { value: ratio, why: `The weight is ${num(ratio)} times as much, but it rests on thicker bones as well.`, mistake: "stopped-early", work: [`${num(M)} / ${num(m)} = ${num(ratio)}`] },
      { value: Math.sqrt(ratio), why: "You took the square root. The mass goes with size × size × size, so it needs the cube root.", mistake: "grows-alike", work: [`√${num(ratio)} = ${num(Math.sqrt(ratio))}`] },
      { value: n * n, why: `That is how many times as large the slice through a bone is. The load is the weight divided by it.`, mistake: "stopped-early", work: [`cube root of ${num(ratio)} = ${num(n, 4)}`, `${num(n, 4)}² = ${num(n * n)}`] },
    ],
    typed: { unit: "times", hint: "First find how many times as long everything is. Its third power is the ratio of the masses." },
    solution: [`The ratio of the masses is ${num(M)} / ${num(m)} = ${num(ratio)}.`, `With the same shape the mass goes with size × size × size. So the size is the cube root: ${num(n)} times.`, `The bones are ${num(n, 4)}² = ${num(n * n)} times as strong, and they carry ${num(ratio)} times the weight.`, `Each square millimeter carries ${num(ratio)} / ${num(n * n)} = ${num(n)} times as much.`],
    sense: `Bone can take several times the load of standing still, but the ${large} also has to run. So real large animals do not have the shape of small ones.`,
    proof: () => { const size = solve((x) => x * x * x * m - M, 1, 1000); return M / m / (size * size); },
  };
  return {
    question: `${head} Suppose the leg bones of both carry the same load on each square millimeter. How many times as thick are the bones of the ${large}?`,
    right: { value: Math.sqrt(ratio), why: `The slice must be ${num(ratio)} times as large, and a slice goes with the square of the thickness: √${num(ratio)} = ${num(Math.sqrt(ratio))}.` },
    wrong: [
      { value: n, why: `That is how many times as long the bones are. If they were only that much thicker, each square millimeter would carry ${num(n)} times the load.`, mistake: "grows-alike", work: [`cube root of ${num(ratio)} = ${num(n)}`] },
      { value: ratio, why: "The slice has to be that many times as large. The thickness counts twice in it.", mistake: "stopped-early", work: [`${num(M)} / ${num(m)} = ${num(ratio)}`] },
      { value: n * n, why: "That is how a slice grows when everything keeps its shape. Here the slice has to keep up with the weight instead.", mistake: "grows-alike", work: [`cube root of ${num(ratio)} = ${num(n, 4)}`, `${num(n, 4)}² = ${num(n * n)}`] },
    ],
    typed: { unit: "times", hint: "You do not need the size of the animals at all. How much more must the slice through the bone carry?" },
    solution: [`The ${large} weighs ${num(M)} / ${num(m)} = ${num(ratio)} times as much.`, `For the same load on each square millimeter, the slice through its bones must be ${num(ratio)} times as large.`, `The area of a slice goes with thickness × thickness, so the thickness is √${num(ratio)} = ${num(Math.sqrt(ratio))} times as much.`],
    sense: `The animal is only about ${num(n, 2)} times as long. So its bones would be ${num(Math.sqrt(ratio) / n, 2)} times as thick for their length. Real large animals get by with less, because they keep their legs straighter, so that the weight runs along the bone and does not bend it.`,
    proof: () => solve((t) => m * t * t - M, 1, 1e5),
  };
}

const DAYS = ["Mondays", "Tuesdays", "Wednesdays", "Thursdays", "Fridays", "Saturdays", "Sundays"];
/** A mill that lives on a law with a calendar. */
function mill(r: Random): Made {
  const weak = r.pick([7, 8, 8.5, 9, 9.5]), strong = 10, m = r.pick([20, 40, 50, 60, 80, 100, 200, 300, 500]), h = r.pick([4, 5, 8, 10, 12, 15, 20]), day = r.pick(DAYS), gain = m * h * (strong - weak);
  const stuff = r.pick(["water", "sand", "stone", "scrap iron"]), down = stuff === "water" ? "run down through a water mill" : "come down again on a rope that turns a mill";
  return {
    question: `Imagine that gravity pulled each kilogram with ${num(weak)} N on ${day}, and with ${strong} N on all other days. One ${day.slice(0, -1)} you lift ${m} kg of ${stuff} by ${h} m. The next day you let it ${down}. Without friction, how many joules do you gain for nothing?`,
    right: { value: gain, why: `You pay ${m} × ${num(weak)} × ${h} = ${num(m * weak * h)} J and get back ${m} × ${strong} × ${h} = ${num(m * strong * h)} J.` },
    wrong: [
      { value: m * strong * h, why: `That is what you get back. Lifting it on ${day.slice(0, -1)} was not free.`, mistake: "one-side-only", work: [`${m} × ${strong} × ${h} = ${num(m * strong * h)} J`] },
      { value: m * weak * h, why: "That is what you paid. Now see what comes back the next day.", mistake: "one-side-only", work: [`${m} × ${num(weak)} × ${h} = ${num(m * weak * h)} J`] },
      { value: m * (strong - weak), why: `That is how much stronger the pull is, in newtons. The energy is this force times the ${h} m.`, mistake: "stopped-early", work: [`${m} × ${num(strong - weak)} = ${num(m * (strong - weak))}`] },
      { value: m * h * (strong + weak), why: "You added what you paid to what you got. To find a gain, subtract the one from the other.", mistake: "added-not-multiplied", work: [`${num(m * strong * h)} + ${num(m * weak * h)} = ${num(m * h * (strong + weak))} J`] },
    ],
    typed: { unit: "J", hint: "Energy is mass × pull on each kilogram × height. Work it out for both days." },
    solution: [`Lifting costs mass × pull × height: ${m} × ${num(weak)} × ${h} = ${num(m * weak * h)} J.`, `Coming down it gives ${m} × ${strong} × ${h} = ${num(m * strong * h)} J.`, `The difference is ${num(m * strong * h)} − ${num(m * weak * h)} = ${num(gain)} J, out of nothing, week after week.`],
    sense: "Nobody has ever found such a mill. If the laws are the same on all days, it cannot exist. That is what energy conservation comes from.",
    proof: () => area(() => m * strong, 0, h) - area(() => m * weak, 0, h),
  };
}
/** The same trick with a spring or a balloon whose law depends on the date. */
function springMill(r: Random): Made {
  const soft = r.pick([200, 300, 400, 500, 600]), hard = soft + r.pick([50, 100, 150, 200]), x = r.pick([0.1, 0.2, 0.3, 0.4, 0.5]), day = r.pick(DAYS), who = r.pick(PEOPLE), gain = 0.5 * (hard - soft) * x * x;
  return {
    question: `Imagine that a certain spring had a stiffness of ${soft} N/m on ${day} and of ${hard} N/m on all other days. ${who} stretches it by ${x} m on a ${day.slice(0, -1)}, locks it, and lets it do work the day after. The energy in a spring is ½ k x². How many joules are gained for nothing?`,
    right: { value: gain, why: `Stretching costs ½ × ${soft} × ${x}² = ${num(0.5 * soft * x * x)} J, and the next day ½ × ${hard} × ${x}² = ${num(0.5 * hard * x * x)} J come out.` },
    wrong: [
      { value: 0.5 * hard * x * x, why: "That is what comes out. Take away what went in the day before.", mistake: "one-side-only", work: [`½ × ${hard} × ${x}² = ${num(0.5 * hard * x * x)} J`] },
      { value: 0.5 * soft * x * x, why: "That is what it costs to stretch it. The gain is what comes out beyond that.", mistake: "one-side-only", work: [`½ × ${soft} × ${x}² = ${num(0.5 * soft * x * x)} J`] },
      { value: 0.5 * (hard - soft) * x, why: "The stretch counts twice. Pulling it farther means a longer way and a stronger pull too.", mistake: "grows-alike", work: [`½ × ${hard - soft} × ${x} = ${num(0.5 * (hard - soft) * x)} J`] },
    ],
    typed: { unit: "J", hint: "Work out ½ k x² with the stiffness of each day, and compare." },
    solution: [`On ${day.slice(0, -1)} the spring is soft. Stretching it costs ½ × ${soft} × ${x}² = ${num(0.5 * soft * x * x)} J.`, `The next day it is stiffer at the same stretch, so it now holds ½ × ${hard} × ${x}² = ${num(0.5 * hard * x * x)} J.`, `The gain is ${num(0.5 * hard * x * x)} − ${num(0.5 * soft * x * x)} = ${num(gain)} J.`],
    sense: "It is a small amount, but free, and it could be had every week. A law with a calendar in it breaks the conservation of energy, whatever force it is about.",
    proof: () => area((s) => hard * s, 0, x) - area((s) => soft * s, 0, x),
  };
}
/** When the place does matter: how quickly the total momentum, or the total angular momentum, changes. */
function brokenShift(r: Random): Made {
  if (r.chance(0.5)) {
    const cm = r.pick([1, 2, 4, 5]), d = cm / 100, F = r.pick([5, 10, 15, 20, 25, 30, 40, 50, 60]), dU = F * d, way = r.pick(["right", "left"]);
    return {
      question: `Two particles pull on each other near a big magnet. If you shift both together by ${cm} cm to the ${way}, their stored energy falls by ${num(dU)} J. So here the place does matter. How much does their total momentum toward the ${way} grow each second at this place?`,
      right: { value: F, why: `Energy per step is force: ${num(dU)} J / ${d} m = ${num(F)} N in all, and a force is momentum per second.` },
      wrong: [
        { value: dU / cm, why: `You divided by ${cm}, the centimeters. A joule is a newton times a meter, so the step has to be in meters.`, mistake: "wrong-base", work: [`${num(dU)} / ${cm} = ${num(dU / cm)}`] },
        { value: dU * d, why: "You multiplied. Work is force times step, so to find the force you have to divide by the step.", mistake: "wrong-base", work: [`${num(dU)} × ${d} = ${num(dU * d)}`] },
        { value: dU, why: "That is the energy. How far the pair had to go for it matters just as much.", mistake: "stopped-early", work: [`${num(dU)} J`] },
        { value: F / 2, why: "You shared the force between the two particles. The question is about both together.", mistake: "one-side-only", work: [`${num(F)} / 2 = ${num(F / 2)}`] },
      ],
      typed: { unit: "kg·m/s", hint: "In the lesson the energy did not change, so F₁ d + F₂ d was zero. What is it here?" },
      solution: [`Shift both by d = ${d} m. The forces do the work F₁ d + F₂ d, and that comes out of the stored energy: ${num(dU)} J.`, `So F₁ + F₂ = ${num(dU)} / ${d} = ${num(F)} N. If the place did not matter, this would be zero.`, `Force is how fast momentum changes. So the total momentum of the pair grows by ${num(F)} kg·m/s every second toward the ${way}.`],
      sense: "Nothing is lost. The magnet gets the same amount the other way. Shift the magnet along with the pair, and the stored energy no longer changes: the three together keep their momentum.",
      proof: () => { const energy = (x: number) => -F * x; return -(energy(d) - energy(0)) / d; },
    };
  }
  const degrees = r.pick([1, 2, 5]), a = (degrees * Math.PI) / 180, T = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15]), dU = round(T * a, 4), twist = dU / a;
  return {
    question: `A rod with two strong magnets on it lies on smooth ice, near a big electromagnet. If the whole rod is turned by ${degrees}° toward north, the stored energy falls by ${num(dU)} J. So here the direction does matter. How large is the total twist on the rod, in newton-meters?`,
    right: { value: twist, why: `For a turn, work is twist times angle in radians. ${degrees}° is ${num(a, 4)} radians, and ${num(dU)} / ${num(a, 4)} = ${num(twist)}.` },
    wrong: [
      { value: dU / degrees, why: "You divided by the degrees. Work is twist times angle only when the angle is in radians.", mistake: "wrong-base", work: [`${num(dU)} / ${degrees} = ${num(dU / degrees)}`] },
      { value: dU * a, why: "You multiplied. Work is twist times angle, so the twist is the work divided by the angle.", mistake: "wrong-base", work: [`${num(dU)} × ${num(a, 4)} = ${num(dU * a)}`] },
      { value: dU, why: degrees === 1 ? "That is the energy for a turn by 1 degree. The unit that fits is the radian." : "That is the energy. The angle of the turn has to come in too.", mistake: "stopped-early", work: [`${num(dU)} J`] },
    ],
    typed: { unit: "N·m", hint: "Work is twist times angle, with the angle in radians. One degree is 0.01745 radians." },
    solution: ["If no direction were special, a turn would change nothing, and all twists would add up to zero.", `Here the turn by ${degrees}° = ${num(a, 4)} radians brings out ${num(dU)} J.`, `Work is twist times angle, so the total twist is ${num(dU)} / ${num(a, 4)} = ${num(twist)} N·m.`, "Twist is how fast angular momentum changes. So the angular momentum of the rod is not conserved: it begins to turn toward north."],
    sense: "The big electromagnet gets the opposite twist. Turn the rod and the electromagnet together, and nothing changes: together they keep their angular momentum.",
    proof: () => slope((angle) => (dU / a) * angle, 0),
  };
}

const PAIRS = [
  { change: "shift it to another place", fact: "They are the same everywhere", keeps: "Momentum", broken: "one place in empty space pulled on everything that came near, with nothing sitting there" },
  { change: "turn it to face another way", fact: "They are the same in every direction", keeps: "Angular momentum", broken: "every rod in empty space swung around by itself until it pointed to one certain star" },
  { change: "do it at a later time", fact: "They do not change with time", keeps: "Energy", broken: "every magnet became a little stronger each summer and weaker each winter, all by itself" },
] as const;
/** "shift it to another place" said about everything and not about one experiment. */
const things = (p: (typeof PAIRS)[number]) => p.change.replace(" it ", " things ");
const pairsUp: Maker = fromCases({
  1: [
    (r) => {
      const i = r.int(0, 2), [a, b] = [0, 1, 2].filter((k) => k !== i).map((k) => PAIRS[k]), it = PAIRS[i];
      return {
        question: `Think of an experiment, such as ${r.pick(["a swinging pendulum with the Earth below it", "two balls that collide", "a chemical reaction", "a spinning top with all that matters to it"])}. You ${it.change}, and it works the same. Which conserved quantity goes with this symmetry?`,
        right: [it.keeps, `${["Shifting", "Turning", "Waiting"][i]} without effect is what keeps this one fixed.`],
        wrong: [a, b].map((p) => [p.keeps, `That one goes with another symmetry: you can ${p.change} without effect.`, "wrong-partner"]),
        solution: [`The change here is to ${it.change}.`, ["For a small shift, work is force times step. No change means that the forces add up to zero, and forces change momentum.", "For a small turn, work is twist times angle. No change means that the twists add up to zero, and twists change angular momentum.", "If you wait and the laws are the same, what you pay today is what you get back tomorrow. So the energy cannot grow or shrink."][i], `So this symmetry keeps the ${it.keeps.toLowerCase()} fixed.`],
        sense: "Each pair has something in common: place goes with moving along, direction with moving around, and time with paying now and getting back later.",
        because: `Break it and see what is lost. Suppose ${it.broken}. Then the ${it.keeps.toLowerCase()} of a lonely thing would change with nothing around to take it up.`,
      };
    },
    (r) => {
      const i = r.int(0, 2), it = PAIRS[i], [a, b] = [0, 1, 2].filter((k) => k !== i).map((k) => PAIRS[k]);
      const story = [["Two skaters push each other off on smooth ice. What one gains in momentum, the other gains the other way", "Two boats are pulled together by a rope. Their total momentum stays zero", "A gun recoils, and its momentum just balances that of the bullet"], ["A skater pulls in both arms and turns faster, and the angular momentum stays the same", "A planet speeds up when it comes nearer to the Sun, and its angular momentum stays the same"], ["A swing goes down and up again without friction. The energy stays the same all the time", "A stone is thrown up and comes back just as fast. No energy was lost or gained"]][i];
      return {
        question: `${r.pick(story)}. To which fact about the laws does this belong?`,
        right: [it.fact, `This fact and the conservation of ${it.keeps.toLowerCase()} are two sides of one thing.`],
        wrong: [a, b].map((p) => [p.fact, `That is also true, but it goes with the conservation of ${p.keeps.toLowerCase()}.`, "wrong-partner"]),
        solution: [`What stays the same here is the ${it.keeps.toLowerCase()}.`, `Ask which change of the laws would spoil it: suppose ${it.broken}.`, `So it belongs to this fact about the laws: ${it.fact.charAt(0).toLowerCase()}${it.fact.slice(1)}.`],
        sense: "Emmy Noether proved in 1918 that such pairs are no accident.",
        because: `Think of ${["shifting both together: their distance does not change, so the pushes do no work in all and must be opposite", "turning everything together: no distance changes, so the twists do no work in all and must cancel", "doing it a week later: it goes the same way, so no trick with waiting can gain energy"][i]}.`,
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
        question: `Far from everything else, ${a} push each other apart. In your mind you shift both together by ${mm} mm to the right. The force on the right ${b} is ${F} N to the right, so it does ${W} J of work. What about the work on the left ${b}?`,
        right: [`It is −${W} J`, "The distance between them has not changed, so the stored energy is the same, and the two works must add up to nothing."],
        wrong: [[`It is also +${W} J`, "Then the shift would have given energy, though nothing between the two has changed. Their total has to be zero.", "one-side-only"], ["It is zero", "Zero is what the two give together. The left one alone is pushed to the left while you shift it to the right.", "stopped-early"]],
        solution: ["No place is special, so shifting both together changes nothing in the stored energy.", `So the work on the right one and the work on the left one add up to zero.`, `The left one gets −${W} J. Its force is ${F} N to the left, against the shift.`, "Equal and opposite forces: that is all it takes for the total momentum to stay the same."],
        sense: "The law “action equals reaction” is no separate gift. It follows from “it does not matter where you are”.",
        because: `Test it from the side of the forces. If the left one were pushed with less than ${F} N, the pair would speed up to the right all by itself, with nothing around that pushes it.`,
      };
    },
    (r) => {
      const i = r.int(0, 2), it = PAIRS[i], [a, b] = [0, 1, 2].filter((k) => k !== i).map((k) => PAIRS[k]);
      return {
        question: `Imagine a world in which ${it.broken}. Which quantity would no longer be conserved there?`,
        right: [it.keeps, `In our world you can ${things(it)} without effect. This law breaks that symmetry, and it was what kept the ${it.keeps.toLowerCase()} fixed.`],
        wrong: [a, b].map((p) => [p.keeps, i === 0 && p === PAIRS[1] ? "Turning around that one place changes no distance, so the angular momentum around it still stays. A shift is what makes a difference." : `For this it would have to matter whether you ${things(p)}. The strange law says nothing about that.`, "wrong-partner"]),
        solution: ["Ask which change now makes a difference.", `In this world it matters whether you ${things(it)}.`, `That was the symmetry behind the ${it.keeps.toLowerCase()}.`, `So a lonely thing could gain or lose ${it.keeps.toLowerCase()} with no partner to balance it.`],
        sense: "In our world nobody has ever seen this, and people have looked with great care.",
        because: ["Let a stone rest near that place. It begins to move toward it, and nothing else begins to move the other way.", "Let a rod rest in empty space. It begins to turn, and nothing else begins to turn the other way.", "Pull two magnets apart in winter, when it is easy, and let them pull each other together in summer. You get back more than you paid."][i],
      };
    },
    (r) => {
      const [thing, lost] = r.pick([["A puck slides over smooth ice and bounces off the boards at the edge", "momentum"], ["A tennis ball hits a wall and flies back", "momentum"], ["A billiard ball bounces off the cushion of the table", "momentum"]] as const);
      return {
        question: `${thing}. Its ${lost} is not the same afterward. Where is the broken symmetry?`,
        right: ["In its surroundings. The wall stands at one place only", "For the ball alone it matters how far away the wall is. Count the wall and the Earth in, and shift everything: then nothing is broken."],
        wrong: [["In the laws. They are not quite the same everywhere", "The laws are fine. Shift the ball together with the wall, and all goes the same way. Only you looked at a part of it.", "result-shows-law"], ["Nowhere, for the ball lost some energy in the bounce", "Even a perfect bounce turns the momentum around. Energy goes with time, momentum with place.", "wrong-partner"]],
        solution: ["The symmetry of place says: shift everything that matters, and nothing changes.", "If you shift only the ball, it is nearer to the wall, and that does matter. So for the ball alone no symmetry holds, and its momentum can change.", "Shift the ball and the wall and the Earth together, and nothing changes. Their total momentum stays the same.", "So the Earth takes up what the ball loses. It is too heavy for anyone to notice."],
        sense: "A symmetry belongs to a whole. When you look at a part, always ask what you left standing.",
        because: "Hang the wall on ropes, and you see it swing back after the hit. What the ball lost has gone into it.",
      };
    },
  ],
  3: [
    (r) => {
      const who = r.pick(["A stone", "A basketball", "An arrow"]), v = r.pick([6, 8, 10, 12]);
      return {
        question: `${who} flies over a wide level plain. Think the air away. It goes forward at ${v} m/s, and first up, then down. Which part of its momentum stays the same, and why?`,
        right: ["The part along the ground, for all places there are alike", "Shift it sideways, and its stored energy m g h does not change. Shift it upward, and it does."],
        wrong: [["Both parts, because momentum is always conserved", "The momentum of the thing together with the Earth is. Alone it is pulled down, and its upward part changes all the time.", "all-is-relative"], ["Neither part, because gravity acts on it all the time", "Gravity pulls straight down. It has nothing to say about the part along the ground.", "one-side-only"]],
        solution: ["Test each direction with a small shift.", "Sideways: the height stays the same, so the stored energy m g h does too. No force acts sideways, and that part of the momentum stays.", "Upward: the height changes, and with it the stored energy. A force acts, m g downward, and that part changes.", "So a symmetry in one direction keeps the momentum in that one direction."],
        sense: `It keeps its ${v} m/s along the ground until it lands, just as the lesson on Newton's laws found with two columns.`,
        because: "Watch its shadow with the Sun straight overhead. The shadow runs on evenly, while the height goes up and down.",
      };
    },
    (r) => {
      const [wire, noun, bug, whose] = r.pick([["An endless straight charged wire", "wire", "an electron", "the electron's"], ["An endless even wall with electric charge all over it", "wall", "a light charged ball", "the ball's"], ["An endless straight charged rod", "rod", "a proton", "the proton's"]] as const), wall = noun === "wall";
      return {
        question: `${wire} stands still in empty space, and ${bug} moves near it. Which part of ${whose} momentum stays the same?`,
        right: [`The part along the ${noun}`, `Shift it along the ${noun}, and nothing is different. Shift it toward the ${noun}, and the stored energy changes.`],
        wrong: [[`The part straight toward the ${noun}`, "In that direction the place matters most of all: near is not like far. So a force acts there.", "wrong-partner"], ["All of it, because space is the same everywhere", `Empty space is. But the ${noun} stands in it, and you did not shift it along.`, "all-is-relative"], ["None of it, because it is attracted", `The pull points straight toward the ${noun}. It has no part along it.`, "one-side-only"]],
        solution: [`Try small shifts of the moving thing alone, for the ${noun} stays where it is.`, `Along the ${noun}: it is endless and even, so every place looks alike. No force acts in this direction.`, "Toward it: the distance changes, and with it the stored energy. A force acts.", `So only the momentum along the ${noun} stays the same.`],
        sense: wall ? "This is why a ball that bounces along a smooth wall keeps its speed along it." : `There is a second symmetry: turning around the ${noun} changes nothing. So the angular momentum around the ${noun} stays the same too.`,
        because: `If there were a pull along the ${noun}, it would have to point one way or the other. Nothing about an even, endless ${noun} could tell which.`,
      };
    },
    () => ({
      question: "A comet falls in a long curve around the Sun. We treat the Sun as fixed. The comet's momentum changes all the time, but its angular momentum around the Sun does not. Why?",
      right: ["Turning it around the Sun is a symmetry, and shifting it is not", "Turn it, and nothing changes. Shift it, and its distance to the Sun changes. So only the angular momentum about the Sun is kept."],
      wrong: [["Angular momentum is conserved for everything, momentum only for collisions", "Neither belongs to certain events. Each goes with a symmetry, and here one of the two symmetries is broken by the fixed Sun.", "wrong-partner"], ["The comet moves too fast for the Sun to change its angular momentum", "Speed has nothing to do with it. The pull points straight to the Sun, so it has no twist about the Sun at any speed.", "feel-the-move"]],
      solution: ["The stored energy depends only on the distance to the Sun.", "Turn the comet around the Sun by any small angle: the distance is the same. No work, no twist, so the angular momentum about the Sun stays.", "Shift the comet by a small step: the distance changes in general. Work is done, a force acts, so the momentum changes.", "Count the Sun in and shift both together, and the momentum of both together stays as well."],
      sense: "That is Kepler's old rule of equal areas in equal times. It is the symmetry of direction, seen in the sky.",
      because: "The pull is a line straight to the Sun, and a pull straight toward the axle cannot turn a wheel.",
    }),
    (r) => {
      const [toy, how, gains] = r.pick([["A stone swings on a string, and someone", "pulls the string a bit shorter whenever the stone is at its lowest point, and lets it out again whenever it is at its highest", "swings higher and higher"], ["A ball bounces between two walls without loss, and one wall", "slowly moves toward the other", "gets faster at every bounce"], ["A mass swings on a spring without loss, and someone", "makes the spring stiffer a bit at a time, always when it is stretched", "swings with more and more energy"]] as const);
      const it = toy.startsWith("A stone") ? "the stone" : toy.startsWith("A ball") ? "the ball" : "the mass";
      return {
        question: `${toy} ${how}. So ${it} ${gains}. The laws of nature have not changed with time. Which symmetry is missing for ${it}?`,
        right: ["The symmetry of time, for its surroundings change", "Its energy may change because the conditions around it change with time. Whoever changes them pays for it."],
        wrong: [["The symmetry of place, for it moves back and forth", "Moving is not the matter. With nobody changing anything it would move back and forth just as well, and keep its energy.", "wrong-partner"], ["None. So energy is not always conserved", "The total still is. Whoever does the pulling, pushing or stiffening loses just what is gained here.", "result-shows-law"]],
        solution: [`Look only at ${it}. Its energy grows.`, "Energy stays the same for a part only if the forces on it follow the same rule at all times.", "Here someone changes the rule as time goes on, so waiting is no symmetry for this part.", "Count in whoever makes the change, and the rule for the whole is always the same. The total energy stays."],
        sense: "It is the Monday mill once more. There the law itself would have to change with the days, here only the surroundings do, and somebody pays.",
        because: "Stop the changing, and from then on the energy stays the same, however fast the motion is.",
      };
    },
    (r) => {
      const a = r.pick([0.3, 0.4, 0.5]);
      return {
        question: `In a perfect crystal the atoms repeat every ${a} nanometers. An electron inside can be shifted by exactly that step, and everything is as before. Is its momentum strictly conserved, as in empty space?`,
        right: ["No. A shift by a part of the step does make a difference", `A shift by ${a} nm changes nothing, but a shift by a tenth of it does. To keep the momentum, even the smallest shift must change nothing. The electron still feels hills and valleys between the atoms.`],
        wrong: [["Yes. A symmetry of place always keeps the momentum", "Only one that works for steps as small as you like. This one works for whole steps and nothing between.", "all-is-relative"], ["Yes, for the atoms stand still and cannot take any momentum", "The crystal is heavy, but it can take momentum all the same. What counts is whether a force acts on the electron.", "one-side-only"]],
        solution: ["The argument in the lesson used a tiny shift: work is force times step, and it had to be zero.", `Here a tiny shift does change the stored energy. Only after a full ${a} nm is it the same again.`, "So forces act on the electron between the atoms, and its momentum goes up and down.", "The symmetry must be one you can do a little at a time, like a shift in empty space."],
        sense: "The symmetry in whole steps is still worth something. In quantum mechanics it lets electrons run through a perfect crystal without bumping into it.",
        because: "Think of a stair. Every step looks like the last one, yet a ball on it does feel forces at the edges.",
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
const MIRRORS = [["lies flat on the floor", 2, "The mirror lies flat, so it swaps up and down and leaves the rest."], ["stands upright on the east side", 0, "The mirror stands on the east side, so it swaps east and west and leaves the rest."], ["stands upright on the north side", 1, "The mirror stands on the north side, so it swaps north and south and leaves the rest."]] as const;
/** What the mirror makes of an ordinary arrow, such as a step. */
const reflect = (a: readonly number[], normal: number): Arrow => a.map((c, i) => (i === normal ? -c || 0 : c)) as Arrow;
/** The arrow of a turning: reflect two ordinary arrows that go around that way, and take their product again. */
function reflectTurning(way: Way, normal: number): Way {
  const spin = WAYS[way], axis = spin.findIndex((c) => c !== 0), one: Arrow = [0, 0, 0];
  one[(axis + 1) % 3] = 1;
  const two = cross(spin, one);
  return wayOf(cross(reflect(one, normal), reflect(two, normal)));
}
const SEEN: Record<Way, string> = { up: "Seen from above it turns against the clock", down: "Seen from above it turns with the clock", north: "Seen from the north it turns against the clock", south: "Seen from the south it turns against the clock", east: "Seen from the east it turns against the clock", west: "Seen from the west it turns against the clock" };

/** One arrow and one mirror. */
function oneArrow(r: Random, level = 1): Made {
  const turns = level > 1 || r.chance(0.6), way = r.pick(Object.keys(WAYS) as Way[]), [place, normal, swaps] = r.pick(MIRRORS), into = WAYS[way][normal] !== 0;
  const [thing, name] = turns
    ? r.pick([["A wheel spins, and its spin arrow", "spin arrow"], ["A top spins, and its spin arrow", "spin arrow"], ["Somebody twists a screw. The arrow of the twist", "arrow of the twist"], ["Current runs around in a coil. The magnetic field inside", "magnetic field"], ["A globe turns on its stand. The arrow of its angular momentum", "arrow of the angular momentum"]] as const)
    : r.pick([["A bird flies along. Its velocity", "velocity"], ["Somebody pulls on a rope. The arrow of the pull", "arrow of the pull"], ["A charge is pushed by an electric field. The electric field", "electric field"], ["A ball gets faster and faster. The arrow of its acceleration", "arrow of the acceleration"], ["An ant crawls along a stick. The arrow of its step", "arrow of the step"]] as const);
  const right: Way = turns === into ? way : OPPOSITE[way], points = way === "up" || way === "down" ? `straight ${way}` : way, side = (Object.keys(WAYS) as Way[]).filter((w) => w !== way && w !== OPPOSITE[way]);
  const say = (w: Way) => (w === "up" || w === "down" ? `Straight ${w}` : capital(w));
  const reason = turns
    ? into ? "This arrow stands for a turning, and it points straight at the mirror. The turning looks the same in there, so the arrow stays." : "This arrow stands for a turning, and it lies along the mirror. In there the turning goes the other way around, so the arrow is reversed."
    : into ? "This is a real push or motion, and it points straight at the mirror. In there it comes the other way." : "This is a real push or motion along the mirror. The image goes along with it.";
  return {
    question: `${thing} points ${points}. A mirror ${place} of it. Which way does the ${name} point in the mirror?`.replace("floor of it", "floor below it"),
    right: { text: say(right), value: right, why: reason },
    wrong: [
      { text: say(OPPOSITE[right]), value: OPPOSITE[right], why: turns ? `A pencil in its place would do that. But nothing here points. Something goes around, and in this mirror it goes around ${into ? "the same way" : "the other way"}.` : "That is how the arrow of a turning behaves. Nothing goes around here. This arrow has a real direction, like a pencil lying there.", mistake: "two-kinds-mixed", work: [turns ? "I reflected the arrow like a pencil." : "I treated it like the arrow of a wheel."] },
      { text: say(r.pick(side)), value: "side", why: "A mirror can turn an arrow around or leave it as it is, if it points straight at the glass or along it. It never turns it by a quarter.", mistake: "two-kinds-mixed" },
    ],
    solution: [
      turns ? "First ask what the arrow stands for. Here something goes around, and the right hand only gives it an arrow." : "First ask what the arrow stands for. Here something really moves or pulls that way, so it reflects like a pencil.",
      swaps,
      turns ? `${SEEN[way]}. ${into ? "The mirror swaps the two ends of the axle, but not the way around." : "The mirror swaps one direction in the circle, so in there it goes around the other way."}` : `The arrow points ${points}, so it is ${into ? "one of the two that are swapped" : "one of those that stay"}.`,
      `So in the mirror it points ${right === "up" || right === "down" ? `straight ${right}` : right}.`,
    ],
    sense: turns ? "It is just the opposite of what a pencil would do. That is why these two kinds have names: polar for steps, axial for turnings." : "Try it with a pencil in front of a mirror at home.",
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
    right: { text: say(B2, F2), value: `${B2} ${F2}`, why: "The push reflects like a pencil. The field comes from charges that go around in a coil, so it reflects like the arrow of a wheel." },
    wrong: [
      { text: say(OPPOSITE[B2], F2), value: `${OPPOSITE[B2]} ${F2}`, why: "You reflected the field like a pencil. But B stands for a current that goes around, so it does just the opposite.", mistake: "two-kinds-mixed", work: ["The push and the field are both arrows, so both reflect alike."] },
      { text: say(B2, OPPOSITE[F2]), value: `${B2} ${OPPOSITE[F2]}`, why: "The push really pulls that way, so it reflects like a pencil. Look where the path bends in the mirror.", mistake: "two-kinds-mixed", work: ["The push and the field both reflect like the arrow of a wheel."] },
      { text: say(OPPOSITE[B2], OPPOSITE[F2]), value: `${OPPOSITE[B2]} ${OPPOSITE[F2]}`, why: "You gave each of the two the rule of the other.", mistake: "two-kinds-mixed" },
    ],
    solution: [
      swaps,
      `The velocity and the push are ordinary arrows, like a pencil. So in the mirror the ${who} flies ${v2} and is pushed ${F2}.`,
      `The field is the arrow of a turning, for it comes from a current that goes around. ${B2 === B ? "It points straight at the mirror, so it stays" : "It lies along the mirror, so it is reversed"}: ${B2}.`,
      `Check it with the law. Right hand, fingers ${v2}, curl them ${B2}: the thumb points ${plus ? F2 : `${OPPOSITE[F2]}, and for a minus charge the push goes the other way, ${F2}`}. It fits.`,
    ],
    sense: "The same law holds in the mirror. So magnetism does not know left from right, though we use a right hand to work it out.",
    proof: () => { const again = wayOf(cross(WAYS[v2], WAYS[B2]).map((c) => (plus ? c : -c || 0))); return `${B2} ${again}`; },
  };
}

const handsAndScrews: Maker = fromCases({
  1: [],
  2: [
    (r) => {
      const [first, second, thing, turned, same] = r.pick([
        ["for finding B from a current", "for finding the push of B on the second wire", "two parallel wires with currents the same way", "They would say that the wires push each other apart", "The wires pull together"],
        ["for the arrow of the spin", "for the arrow of the twist of gravity", "a spinning top that leans over", "They would say that the top swings around the wrong way", "The top swings around the same way"],
        ["for finding B from the current in a coil", "for finding the push of B on a flying electron", "an electron between two coils", "They would say that the electron curves to the wrong side", "The electron curves to the same side"],
        ["for the arrow of the turning Earth", "for the sideways push on moving air", "the winds on the turning Earth", "They would say that storms in the north turn with the clock", "The storms turn as they do on our maps"],
      ] as const), both = r.chance(0.5), who = r.pick(["Another school", "A country far away", "A class of left-handers", "An old book"]), it = who === "An old book" ? "The book" : "They";
      return {
        question: `${who} uses the left hand ${first}${both ? `, and the left hand again ${second}` : `, but the right hand, as we do, ${second}`}. ${it === "They" ? "They" : "It"} work${it === "They" ? "" : "s"} out what happens with ${thing}. How does the result compare with what really happens?`,
        right: both ? [`${same}. All that can be seen comes out right`, "Two rules, two left hands: the second swap undoes the first."] : [turned.replace("They would say", "It comes out turned around. They would say").replace("They would", it === "They" ? "They would" : "It would"), "Only one of the two hands was changed. One swap turns the result around."],
        wrong: both
          ? [[turned.replace("They would", it === "They" ? "They would" : "It would"), "One left hand would do that. Here there are two, and they cancel.", "one-flip-of-two"], ["The first arrow is wrong, so nothing after it can be right", "The arrow in the middle points the other way from ours. But it is only a step on the way, and the second rule turns it back.", "agreement-as-fact"]]
          : [[`${same}. A rule about hands cannot change nature`, "Nature does not change, but this prediction does. To get it right the same hand has to be used in both rules.", "one-flip-of-two"], ["Nothing can be said, since hands are only an agreement", "They are, but an agreement has to be kept all the way through. This one was broken in the middle.", "all-is-relative"]],
        solution: ["Count how often a hand is used on the way from what goes in to what comes out.", `Here it is twice: once ${first}, and once ${second}.`, both ? "Both times the left hand was taken. The arrow in the middle is reversed, and the second left hand reverses the result back." : "The left hand was taken only once. So the arrow in the middle is reversed, and nothing brings it back.", both ? "What can be seen is the same as with two right hands." : "The predicted push or turning points the wrong way."],
        sense: "All that can be measured in magnetism and in spinning things needs an even number of hands.",
        because: both ? "A cross product changes its sign when the other hand is used. Two of them in a row give (−1) × (−1) = +1." : "A cross product changes its sign when the other hand is used. One such change is a factor of −1, and it stays in the result.",
      };
    },
    (r) => {
      const [thing, hand] = r.pick([["An ordinary screw", "right"], ["A corkscrew", "right"], ["The DNA in your cells is a twisted ladder. Its twist", "right"], ["The shell of a common garden snail", "right"], ["The screw thread that holds the left pedal of a bicycle", "left"]] as const), other = hand === "right" ? "left" : "right", where = r.pick(["lies flat below it, with the screw axis upright", "stands beside it, along the screw axis", "stands in front of one end, so that the screw axis points straight at it"]);
      const axis = where.replaceAll("screw axis", thing.includes("snail") || thing.includes("DNA") ? "axis" : "thread's axis");
      return {
        question: `${thing} is ${hand}-handed. A mirror ${axis}. Which hand does the image have?`,
        right: [`The ${other} one, wherever the mirror stands`, "A screw joins a turning to a direction along its axis. A mirror reverses just one of the two, and that changes the hand."],
        wrong: [[`The ${hand} one, for in ${where.startsWith("stands beside") ? "this mirror the axis is not reversed" : "this mirror the turning is not reversed"}`, `You looked at only one of the two. ${where.startsWith("stands beside") ? "The axis stays, but the turning is reversed." : "The turning stays, but the direction along the axis is reversed."}`, "one-flip-of-two"], [`It depends on the place of the mirror: here it is the ${hand} one`, "Another place of the mirror only shows the same image turned around in space. Turning never changes a left shoe into a right one.", "two-kinds-mixed"]],
        solution: ["The hand of a screw tells how going around and going forward belong together.", "If the mirror stands beside the axis, it reverses the going around and leaves the going forward.", "If the axis points at the mirror, it leaves the going around and reverses the going forward.", `One of the two is always reversed, never both. So the image is always ${other}-handed.`],
        sense: "Hold your right hand up to any mirror, in any position. You always see a left hand.",
        because: `Suppose some mirror gave a ${hand}-handed image. Then the image could be laid on the original by turning it. But a mirror image of a screw never fits, just as a left glove never fits a right hand.`,
      };
    },
    () => ({
      question: "A wire lies over a compass, in line with the needle. The current is switched on, and the end marked N swings to the west. In a mirror that stands upright along the wire, the end marked N swings to the east. Can the mirror experiment really be built?",
      right: ["Yes. In a true mirror copy of the needle the end marked N is a south pole", "The electrons in the copied needle circle the other way, so its field points the other way. The paint does not matter to the wire."],
      wrong: [["No. A current always turns north to the same side, so the image shows a forbidden thing", "It would be forbidden if the mirror needle were an ordinary one. But its inside is mirrored too, down to its electrons.", "agreement-as-fact"], ["Yes, but only if the current is reversed as well", "The current runs along the mirror, so the image has it the same way as before. Nothing has to be reversed there.", "one-flip-of-two"]],
      solution: ["A mirror copy has to copy everything, also what goes on inside the needle.", "The needle is a magnet because electrons in it turn in step. In the mirror they turn the other way.", "So the arrow of the needle's own field is reversed against the paint: the end marked N now is a south pole.", "A south pole swings the other way, to the east. The mirror experiment works by the same laws."],
      sense: "“North” is a word that we painted on one end. Nature has no such mark.",
      because: "Follow only what the charges do. Currents that run the same way pull each other, in the wire and inside the needle, and this says nothing about left or right.",
    }),
  ],
  3: [
    (r) => {
      const [spin, thing] = r.pick([["nuclei whose spin arrows are lined up", "electron"], ["muons whose spin arrows are lined up", "positron"], ["Λ particles whose spin arrows are lined up", "proton"]] as const);
      return {
        question: `You study the decay of ${spin}. Each one sends out a ${thing}. Which finding would prove that the mirror image of this decay does not happen in nature?`.replace("a electron", "an electron"),
        right: [`More ${thing}s fly along the spin arrow than against it`, `Put a mirror across the arrow. The spin arrow stays, the flight of the ${thing} is reversed. So the image shows more of them against the arrow.`],
        wrong: [[`More ${thing}s fly off at right angles to the spin arrow than along its line`, "The mirror image looks just the same: many to the sides, few at both ends. So nothing is proven.", "two-kinds-mixed"], [`The ${thing}s come out slower than expected`, "Speed is the same in the mirror. No finding about speeds alone can tell the two worlds apart.", "result-shows-law"], [`As many ${thing}s fly along the spin arrow as against it`, "This is just what the mirror asks for. The image shows the same.", "mirror-must-hold"]],
        solution: ["Look for something that changes in the mirror.", "Take a mirror across the spin arrow. The arrow of a turning that points at the mirror stays.", `The velocity of the ${thing} is an ordinary arrow and is reversed. So “along the spin” becomes “against the spin”.`, "A preference for one of the two turns into the opposite preference. If we see one, the mirror image is not seen in nature."],
        sense: "It takes an ordinary arrow together with the arrow of a turning. That is what Wu looked for, and before 1956 nobody had measured such a thing.",
        because: "Count the reversals. Spin with velocity: one of them is reversed in every mirror, so their product changes sign. An honest mirror world would need that product to be zero on average.",
      };
    },
    (r) => {
      const [what, uses] = r.pick([["the energy stored in the field, which goes with B × B, the size squared", "B with itself"], ["how strongly two coils pull each other, which goes with the product of their two fields", "the B of one coil with the B of the other"]] as const);
      return {
        question: `Someone finds every magnetic field with the left hand, and works out ${what}. No other rule about hands is needed. Is the result right?`,
        right: ["Yes. The field comes in twice, and both times it is reversed", "Two reversed arrows give the same product as two that are not: (−1) × (−1) = +1."],
        wrong: [["No. With the left hand B points the wrong way, so the result has the wrong sign", "One reversed B would do that. Here it comes in twice.", "one-flip-of-two"], ["No. Magnetic fields really do follow the right hand", "They follow nothing but the currents. Which arrow we draw for them is an agreement.", "agreement-as-fact"]],
        solution: ["Count how often a hand was used on the way to the result.", `The result needs ${uses}. So the hand comes in twice.`, "Each left hand gives a factor of −1 for its field.", "(−1) × (−1) = +1, so the result is the same as with the right hand."],
        sense: "Nothing that can be measured in magnetism ever depends on the hand.",
        because: "One could do it all without B: only with charges, their motions and the pushes between them. Then no hand is needed anywhere, so it cannot matter in the end.",
      };
    },
    (r) => {
      const [name, dir, spin] = r.pick([["a neutrino", "north", "south"], ["a neutrino", "up", "down"], ["a neutrino", "east", "west"]] as const), k = r.int(0, 2), place = MIRRORS[k][0];
      const normal = MIRRORS[k][1], flies = wayOf(reflect(WAYS[dir], normal)), turns = reflectTurning(spin, normal);
      return {
        question: `Every neutrino that is made is left-handed: its spin arrow points against its flight. Take ${name} that flies ${dir}, with its spin arrow pointing ${spin}. A mirror ${place}. What does the image show?`,
        right: [`It flies ${flies}, with its spin arrow ${turns}: a right-handed one`, "The flight and the spin arrow follow opposite rules, so just one of them is reversed. Now both point the same way."],
        wrong: [[`It flies ${flies}, with its spin arrow ${OPPOSITE[turns]}: a left-handed one again`, "You reflected both arrows by the same rule. The spin arrow stands for a turning and follows the other rule.", "two-kinds-mixed"], [`It flies ${OPPOSITE[flies]}, with its spin arrow ${OPPOSITE[turns]}: a right-handed one`, "The hand is right, but both arrows are the wrong way around. The flight reflects like a pencil.", "two-kinds-mixed"]],
        solution: [MIRRORS[k][2], `The flight is an ordinary arrow. It points ${dir}, so in the mirror it points ${flies}.`, `The spin arrow stands for a turning and does the opposite of a pencil. It points ${spin}, so in the mirror it points ${turns}.`, "Now both point the same way. That is right-handed, and nobody has ever caught such a neutrino."],
        sense: "So the mirror image of a neutrino is something that we do not find in nature. It is the clearest sign that the weak force knows left from right.",
        because: "A left-handed screw in a mirror is always a right-handed screw, wherever you hold the mirror. A neutrino that flies and turns is such a screw.",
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
  const say = ["It is changed, but not only in its sign: neither plus nor minus", "It stays exactly the same: plus", "It becomes its own opposite: minus"], names = [0, 1, -1], right = names.indexOf(kind);
  return {
    question: `Along a line the wave of a particle is given by ${text}. The mirror stands at x = 0 and turns x into −x. What does it do to this wave?`,
    right: { text: say[right], value: kind, why: `Put in x = ${at} and x = −${at}: ${num(a)} and ${num(b)}. ${kind === 1 ? "The two are equal, and so it is at every other place." : kind === -1 ? "The two differ only in sign, and so it is at every other place." : "They are neither equal nor opposite."}` },
    wrong: [0, 1, 2].filter((i) => i !== right).map((i) => ({
      text: say[i], value: names[i], mistake: "one-flip-of-two", work: i === 0 ? undefined : [`I looked at ${kind === 0 ? "one part of the formula" : "the sign in front"} only.`],
      why: i === 1 ? `Then the values at ${at} and at −${at} would have to be equal. They are ${num(a)} and ${num(b)}.` : i === 2 ? `Then the value at −${at} would have to be the opposite of the one at ${at}. They are ${num(b)} and ${num(a)}.` : `It has one of the two clean forms. Compare the values at ${at} and at −${at}: ${num(a)} and ${num(b)}.`,
    })),
    solution: ["The mirror puts the value from the right side to the same distance on the left, and the other way around.", `Test it at ${at} and at −${at}: ${num(a)} and ${num(b)}.`, kind === 1 ? "They are equal. In every term x comes an even number of times, and two minus signs cancel. Its parity is plus." : kind === -1 ? "They are opposite. In every term x comes an odd number of times, so one minus sign stays. Its parity is minus." : "One part of the formula keeps its sign and the other changes it. The mixture does neither, so it has no parity."],
    sense: kind === 0 ? "Such a mixture is larger on one side than on the other. That is just what a lopsided decay looks like." : "A wave with a parity, plus or minus, is equally strong on both sides. Only its sign may differ.",
    proof: () => { let same = 0, opposite = 0; for (let x = 0.1; x < 3; x += 0.1) { if (Math.abs(f(x) - f(-x)) < 1e-9) same++; if (Math.abs(f(x) + f(-x)) < 1e-9) opposite++; } return same > 28 ? 1 : opposite > 28 ? -1 : 0; },
  };
}

const PARTICLES = [["pion", -1], ["K meson", -1], ["photon", -1], ["proton", 1], ["neutron", 1], ["electron", 1], ["positron", -1], ["antiproton", -1]] as const;
/** The sign of several particles together. */
function totalSign(r: Random): Made | null {
  const pions = r.chance(0.5), parts = pions ? [["pion", -1, r.int(2, 6)] as const] : r.some(PARTICLES, 2).map(([name, s], i) => [name, s, i ? r.int(1, 2) : r.int(1, 3)] as const);
  const list = parts.flatMap(([, s, n]) => Array.from({ length: n }, () => s as number)), minus = list.filter((s) => s < 0).length, right = signOf(list), sum = list.reduce((a, b) => a + b, 0);
  if (minus === 0 || sum === right) return null;
  const told = parts.map(([name, , n]) => many(n, name)).join(" and "), given = pions ? "Each pion has the sign minus" : `The sign of a ${parts[0][0]} is ${signWord(parts[0][1])}, that of ${/^[aeiou]/.test(parts[1][0]) ? "an" : "a"} ${parts[1][0]} is ${signWord(parts[1][1])}`.replace("a electron", "an electron").replace("a antiproton", "an antiproton");
  const line = list.map((s) => (s > 0 ? "(+1)" : "(−1)")).join(" × ");
  return {
    question: `A state consists of ${told}. ${given}, and the way they move brings in no further sign. What is the sign, the parity, of the whole?`,
    right: { text: capital(signWord(right)), value: right, why: `${line} = ${right > 0 ? "+1" : "−1"}. There ${minus === 1 ? "is 1 minus sign" : `are ${minus} minus signs`}, an ${minus % 2 ? "odd" : "even"} number.` },
    wrong: [
      { text: capital(signWord(-right)), value: -right, why: minus % 2 ? "Two minus signs cancel, but one is left over in the end. An odd number of them gives minus." : "Each pair of minus signs cancels. An even number of them leaves nothing.", mistake: minus % 2 ? "one-flip-of-two" : "added-not-multiplied", work: [minus % 2 ? "Minus and minus make plus." : "There are minus signs in it, so the whole is minus."] },
      { text: `${num(sum)}, because the signs add up`, value: sum, why: "A mirror reflects all parts at once, and each one puts in its factor. Factors are multiplied. The result is always plus or minus one.", mistake: "added-not-multiplied", work: [`${list.map((s, i) => (i ? (s > 0 ? "+ 1" : "− 1") : s > 0 ? "1" : "−1")).join(" ")} = ${num(sum)}`] },
    ],
    solution: ["In the mirror each particle's part of the wave is multiplied by its own sign.", `All of them are reflected together, so the signs are multiplied: ${line}.`, `Count the minus signs: ${minus}. That is ${minus % 2 ? "odd, so one is left over" : "even, so they cancel in pairs"}. The whole is ${signWord(right)}.`],
    sense: "You never need more than that: count the minus signs, and ask whether the number is even or odd.",
    proof: () => { let s = 1; for (const one of list) if (one < 0) s = -s; return s; },
  };
}

/** Which numbers of pions does a force that respects the mirror allow? */
function whichPions(r: Random): Made {
  const start = r.sign(), ok = start > 0 ? r.pick([2, 4]) : r.pick([3, 5]), bad = r.some(start > 0 ? [3, 5, 1] : [2, 4, 6], 2), force = r.pick(["the strong force", "the electric force"]);
  return {
    question: `A heavy particle has the sign ${signWord(start)}. It breaks up through ${force}, which respects the mirror. Only pions come out, each with the sign minus, and nothing else changes the sign. Which number of pions is possible?`,
    right: { text: `${ok} pions`, value: ok, why: `${ok} minus signs make ${signWord(signOf(Array(ok).fill(-1)))}, the sign that the particle had.` },
    wrong: bad.map((n) => ({ text: many(n, "pion"), value: n, why: `${many(n, "minus sign", "minus signs")} would give ${signWord(n % 2 ? -1 : 1)}. But the particle has ${signWord(start)}, and this force cannot change the sign.`, mistake: start > 0 ? "one-flip-of-two" : "added-not-multiplied", work: [n === 1 ? "One pion gives one factor of −1" : `${Array(n).fill("(−1)").join(" × ")} = ${n % 2 ? "−1" : "+1"}`] })),
    solution: [`A force that respects the mirror cannot change the total sign. It is ${signWord(start)} before, so it must be ${signWord(start)} after.`, "Each pion puts in a factor of −1.", `For ${signWord(start)} you need an ${start > 0 ? "even" : "odd"} number of them. Of these only ${ok} fits.`],
    sense: "Energy has a say too: there must be enough mass to make them all. But the sign alone already rules out every other number here.",
    proof: () => { const fits = [ok, ...bad].filter((n) => (-1) ** n === start); return fits.length === 1 ? fits[0] : -1; },
  };
}

/** An even and an odd part together make a wave lopsided. */
function mixedWave(r: Random): Made {
  const a = r.pick([0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.45, 0.5]), up = 1 + a, down = 1 - a, right = (up / down) ** 2, one = r.pick(["electron", "positron", "pion"]), way = r.pick([["up", "down"], ["north", "south"], ["to the right", "to the left"]] as const);
  return {
    question: `In a weak decay the wave of the outgoing ${one} has two parts: an even part, 1 in all directions, and an odd part, +${a} straight ${way[0]} and −${a} straight ${way[1]}. The chance goes with the square of the whole wave. How many times as often does the ${one} fly straight ${way[0]} as straight ${way[1]}?`.replaceAll("straight to the", "to the"),
    right: { value: right, why: `The parts add to ${num(up)} on one side and ${num(down)} on the other. The squares are ${num(up * up)} and ${num(down * down)}.` },
    wrong: [
      { value: up / down, why: "That compares the waves. The chance goes with the square of the wave.", mistake: "stopped-early", work: [`${num(up)} / ${num(down)} = ${num(up / down)}`] },
      { value: 1, why: "Each part alone would give the same on both sides. Together they do not, for on one side they help each other and on the other they do not.", mistake: "mirror-must-hold", work: [`1² + ${a}² is the same on both sides`] },
      { value: up * up, why: `That compares with a wave of 1. On the other side the wave is only ${num(down)}.`, mistake: "wrong-base", work: [`${num(up)}² = ${num(up * up)}`] },
    ],
    typed: { unit: "times", hint: "Add the two parts first, for each side by itself. Then square." },
    solution: [`On the one side the two parts add up: 1 + ${a} = ${num(up)}. On the other side: 1 − ${a} = ${num(down)}.`, `The chance goes with the square: ${num(up)}² = ${num(up * up)} and ${num(down)}² = ${num(down * down)}.`, `${num(up * up)} / ${num(down * down)} = ${num(right)}.`],
    sense: "An even wave alone is the same on both sides, and so is an odd one, because its sign is squared away. Only a mixture of both signs is lopsided. That is how a broken parity shows itself, and it is what Wu saw.",
    proof: () => { const chance = (side: number) => 1 + 2 * a * side + a * a; return chance(1) / chance(-1); },
  };
}

/** Particles that circle each other bring in a sign of their own. */
function orbitSign(r: Random): Made {
  const L = r.int(1, 4), pair = r.pick([["two pions", [-1, -1]], ["a proton and a pion", [1, -1]], ["a K meson and a pion", [-1, -1]], ["a proton and a neutron", [1, 1]], ["a neutron and a pion", [1, -1]], ["an antiproton and a pion", [-1, -1]]] as const), own = signOf(pair[1]), turn = (-1) ** L, right = own * turn;
  return {
    question: `When particles circle each other with L units of angular momentum, their motion brings in one more factor of −1 for each unit. The signs: pion minus, K meson minus, antiproton minus, proton and neutron plus. What is the sign of ${pair[0]} with L = ${L}?`,
    right: { text: capital(signWord(right)), value: right, why: `The particles give ${signWord(own)}, and the motion gives ${signWord(turn)}. Together that is ${signWord(right)}.` },
    wrong: [
      { text: capital(signWord(-right)), value: -right, why: turn < 0 ? `That leaves out the motion. L = ${L} brings in a minus.` : `With L = ${L} the motion brings in ${L} minus signs, and they cancel.`, mistake: "one-flip-of-two", work: [turn < 0 ? `Particles alone: ${signWord(own)}` : `Particles ${signWord(own)}, and one minus for the motion`] },
      { text: `${many(L, "unit")} more than the particles have`, value: "more", why: "Parity is no amount that grows. It is only plus or minus, and each unit of L turns it around once.", mistake: "added-not-multiplied" },
    ],
    solution: [`The particles themselves: ${pair[1].map((s) => (s > 0 ? "(+1)" : "(−1)")).join(" × ")} = ${own > 0 ? "+1" : "−1"}.`, `The motion: ${many(L, "factor")} of −1, which makes ${turn > 0 ? "+1" : "−1"}.`, `Together: ${own > 0 ? "(+1)" : "(−1)"} × ${turn > 0 ? "(+1)" : "(−1)"} = ${right > 0 ? "+1" : "−1"}, so ${signWord(right)}.`],
    sense: "In this way a rho meson, whose sign is minus, can break up into two pions by the strong force: the two fly apart with L = 1. The K meson has no spin, so there L is 0 and this way out is closed.",
    proof: () => { let s = 1; for (const one of [...pair[1], ...Array.from({ length: L }, () => -1)]) s *= one; return s; },
  };
}

const parityStories: Maker = fromCases({
  1: [],
  2: [
    (r) => {
      const [name, start, end, out] = r.pick([["K meson", "minus", "plus", "two pions"], ["Λ particle", "plus", "plus or minus, mixed", "a proton and a pion"]] as const);
      return {
        question: `A ${name} has the sign ${start}. It breaks up into ${out}, and the sign of what comes out is ${end}. Which force has done it?`,
        right: ["The weak force, for the sign has not been kept", "It is the only one that can change the parity."],
        wrong: [["The strong force, for it is by far the strongest", "The strong force respects the mirror. It cannot turn a plus into a minus or mix the two.", "mirror-must-hold"], ["The electric force, for the pieces carry charges", "Electricity respects the mirror too. Charged pieces do not say which force was at work.", "mirror-must-hold"]],
        solution: ["Compare the sign before and after.", `Before it is ${start}, and after it is ${end}. So the parity was not kept.`, "Gravity, electricity and the strong force all keep it. Only the weak force does not."],
        sense: "Its lifetime tells the same. Weak decays of such particles take around 10⁻¹⁰ to 10⁻⁸ seconds. The strong force would need only about 10⁻²³.",
        because: "If one of the other forces had done it, then all of its work would have to look right in a mirror. This decay does not.",
      };
    },
    (r) => {
      const pick = r.int(0, 2), [q, text, why] = ([
        ["the same mass and the same lifetime", "They might be one and the same particle", "Different particles nearly always have different masses and lifetimes. Two that agree in both would be a strange accident."],
        ["opposite signs of parity", "They have to be two particles, if parity is always kept", "One particle has one sign, and a force that keeps parity cannot turn it into the other."],
        ["the same mass, the same lifetime and opposite signs", "Either they are two perfect twins, or parity is not always kept", "The masses say one particle, the signs say two. Something that everybody took for granted had to go."],
      ] as const)[pick];
      return {
        question: `Around 1953 one particle was seen to break up into two pions and another into three. Measurements showed that the two had ${q}. What does this alone suggest?`,
        right: [text, why],
        wrong: [[pick === 1 ? "They are surely one particle, since both give pions" : "They are surely two particles, since one particle breaks up in only one way", pick === 1 ? "Many different particles give pions. What comes out does not show what was there before." : "Many particles have several ways to break up, each with its own chance.", "pieces-inside"], ["The three pions were inside the one and the two inside the other", "Pions are made in the decay, out of energy. Nothing had to be inside before.", "pieces-inside"]],
        solution: ["Go through what was measured, one thing at a time.", `Here it is ${q}.`, why, "In 1956 Lee and Yang drew the conclusion: one particle, and a force that does not keep parity."],
        sense: "It is good detective work: two clues contradict each other, so one of the things that nobody had questioned must be false.",
        because: "The other explanations need something never seen before: a law that gives two different particles exactly the same mass and lifetime.",
      };
    },
  ],
  3: [
    () => ({
      question: "The eta meson weighs 548 units, has no spin and has the sign minus. Two pions together weigh about 280 units, so there is plenty of energy for them. Yet nobody has ever seen an eta break up into just two pions. Why?",
      right: ["Two pions would have the other sign, plus", "The forces that act here keep the sign. With no spin the motion brings in no sign, so two pions make (−1) × (−1) = +1. The eta has −1."],
      wrong: [["The mass does not come out right: 280 is not 548", "The rest would go into motion, as in many decays. Too much mass is never a problem, only too little.", "pieces-inside"], ["The eta is made of three pions, not of two", "It is not made of pions at all. They are made in the moment of the decay.", "pieces-inside"]],
      solution: ["Check energy first: 548 is more than 280, so it would be allowed.", "Check the sign: two pions without angular momentum have (−1) × (−1) = +1. The eta has −1.", "It breaks up through the strong and the electric force, and both respect the mirror. So the sign cannot change.", "Three pions have (−1) × (−1) × (−1) = −1. That fits, and it is indeed one of the usual ways."],
      sense: "The weak force could do it, but it is so slow that the eta is gone long before. In the K meson nothing faster was possible, and there the weak force had its chance.",
      because: "The eta lives about a hundred thousand times longer than other particles of its mass that are free to break up into pions. Something must be holding it back, and it is not a lack of energy.",
    }),
    (r) => {
      const who = r.pick(PEOPLE);
      return {
        question: `It is 1956. ${who} says: \"Perhaps the K meson is one particle, and the weak force does not keep parity.\" Which experiment can decide whether this is so?`,
        right: ["Look whether weak decays prefer one way along the spin arrow", "Take another weak decay, line up the spins, and compare the two directions. If the weak force does not keep the mirror, it should show in other weak decays as well. This was Wu's test."],
        wrong: [["Measure the mass of the K meson more and more precisely", "That can only show once more that the masses agree. A perfect twin would agree as well. The other half of the puzzle, the signs, stays as it was.", "one-side-only"], ["Look whether electric forces between atoms know left from right", "That had been tested very well, and they do not. But it says nothing about another force.", "mirror-must-hold"]],
        solution: ["The idea says something about a force, not only about one particle.", "So look at the same force in another place, where it can be tested directly.", "Along a spin arrow and against it are each other's mirror images. If the counts differ, the mirror is broken.", "Lee and Yang suggested this, and Wu did it with cobalt-60."],
        sense: "A good test does not repeat the puzzle. It asks the same question of nature in a new place.",
        because: "A lopsided count along the spin has no other explanation. With a mirror that holds, the two directions would have to be equally common.",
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
      return [`The nuclei ${one} and ${two} are twins with protons and neutrons swapped. It takes ${num(a, 5)} MeV to pull ${one} apart, and ${num(b, 5)} MeV for ${two}.`, `By how many percent more is it for ${one} than for ${two}?`, a, b, "MeV", "The strong force treats protons and neutrons almost alike. Most of the small rest is the electric push between the protons."];
    }
    if (kind === 1) {
      const [one, a, two, b, tail] = r.pick([["neutron", 939.57, "proton", 938.27, "So close that it cannot be chance, but not equal."], ["charged pion", 139.57, "neutral pion", 134.98, "The electric charge makes a small difference between two particles that the strong force treats alike."], ["neutral K meson", 497.61, "charged K meson", 493.68, "Two members of one family, nearly equal and not quite."]] as const);
      return [`A ${one} has a mass of ${num(a, 5)} units and a ${two} of ${num(b, 5)} units.`, `By how many percent is the ${one} heavier?`, a, b, "units", tail];
    }
    const b = r.int(38, 60) * 100, a = b + r.pick([60, 100, 120, 150, 200, 240, 300, 400, 500]);
    return [`Two counters stand on the two sides of a source, one the mirror image of the other. In an hour the left one counts ${num(b)} electrons and the right one ${num(a)}.`, "By how many percent does the right one count more than the left one?", a, b, "electrons", "A mirror that holds asks for equal counts, apart from the scatter of chance. Whether this is more than chance has to be tested next."];
  })();
  const gap = big - small, right = (gap / small) * 100;
  return {
    question: `${head} ${ask}`,
    right: { value: right, why: `The difference is ${num(gap)}, and ${num(gap)} / ${num(small, 5)} × 100 = ${num(right)}%.` },
    wrong: [
      { value: gap, why: `That is the difference in ${unit}. A percentage compares it with the whole.`, mistake: "stopped-early", work: [`${num(big, 5)} − ${num(small, 5)} = ${num(gap)}`] },
      { value: gap / small, why: "That is the share as a plain number. For percent, multiply by 100.", mistake: "stopped-early", work: [`${num(gap)} / ${num(small, 5)} = ${num(gap / small)}`] },
      { value: (big / small) * 100, why: "That compares the whole of one with the whole of the other. The question is only about what it has more.", mistake: "wrong-base", work: [`${num(big, 5)} / ${num(small, 5)} × 100 = ${num((big / small) * 100)}`] },
    ],
    typed: { unit: "%", hint: "Difference, divided by what stands after “than”, times 100." },
    solution: [`How much more is it? ${num(big, 5)} − ${num(small, 5)} = ${num(gap)} ${unit}.`, `Compare this with the one after “than”: ${num(gap)} / ${num(small, 5)} = ${num(gap / small)}. As a percentage that is ${num(right)}%.`],
    sense,
    proof: () => solve((p) => small * (1 + p / 100) - big, 0, 100),
  };
}
/** How many times as many? */
function countsCompared(r: Random): Made {
  const down = r.int(30, 90) * 100, share = r.pick([0.4, 0.45, 0.5, 0.55, 0.6, 0.65, 0.7, 0.75, 0.8]), up = Math.round((down * share) / 50) * 50, flip = r.chance(0.4), [high, low] = flip ? ["below", "above"] : ["against the spin arrow", "along the spin arrow"];
  return {
    question: `Cobalt nuclei are lined up in the cold. ${flip ? "Their spin arrows point up. " : ""}In the same time ${num(down)} electrons are counted ${flip ? "straight below" : "straight against the spin arrow"} the crystal and ${num(up)} ${flip ? "straight above it" : "straight along it"}. How many times as many come out ${high} as ${low}?`.replace("against the spin arrow the crystal", "against the spin arrow"),
    right: { value: down / up, why: `${num(down)} / ${num(up)} = ${num(down / up)}.` },
    wrong: [
      { value: up / down, why: `You compared the other way around. After “as” stands “${low}”, so that count goes below the line.`, mistake: "wrong-base", work: [`${num(up)} / ${num(down)} = ${num(up / down)}`] },
      { value: down - up, why: "That is how many more there are, not how many times as many.", mistake: "wrong-base", work: [`${num(down)} − ${num(up)} = ${num(down - up)}`] },
      { value: down / (down + up), why: "That is the share of all the electrons that were counted. The question compares the two sides with each other.", mistake: "wrong-base", work: [`${num(down)} + ${num(up)} = ${num(down + up)}`, `${num(down)} / ${num(down + up)} = ${num(down / (down + up))}`] },
    ],
    typed: { unit: "times", hint: "Divide the one count by the other. Which one stands after “as”?" },
    solution: ["The mirror asks for equal counts on the two sides, so their ratio would be 1.", `Here it is ${num(down)} / ${num(up)} = ${num(down / up)}.`],
    sense: "Anything other than 1 that is more than chance means that the mirror image of this decay does not happen.",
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
      question: `${head}. Warm, without any line-up, a counter shows ${num(N)} electrons a minute. How many does it show in the cold, at ${angle}° from the spin arrow?`,
      right: { value: right, why: `1 − ${v} × ${P} × ${c < 0 ? `(${num(c)})` : num(c)} = ${num(1 - a * c)}, and ${num(1 - a * c)} × ${num(N)} = ${num(right)}.` },
      wrong: [
        { value: N * (1 + a * c), why: angle < 90 ? "You let more of them come out toward the arrow. They prefer the side against it, so there are fewer here." : "Beyond 90° the cosine is below zero. Two minus signs make a plus, so there are more here, not fewer.", mistake: "one-flip-of-two", work: [`1 + ${v} × ${P} × ${c < 0 ? `(${num(c)})` : num(c)} = ${num(1 + a * c)}`, `${num(1 + a * c)} × ${num(N)} = ${num(N * (1 + a * c))}`] },
        { value: N * (1 - v * c), why: `You left out the line-up. Only a part of the nuclei points along the field, and the rest hides the effect.`, mistake: "one-side-only", work: [`1 − ${v} × ${c < 0 ? `(${num(c)})` : num(c)} = ${num(1 - v * c)}`] },
        { value: N, why: "That is the count without any preference. In the cold the nuclei are lined up, and the preference shows.", mistake: "mirror-must-hold", work: ["The same in all directions"] },
      ],
      typed: { unit: "electrons", hint: angle === 180 || angle === 0 ? `The cosine of ${angle}° is ${num(c)}.` : `The cosine of ${angle}° is ${num(c)}. Watch the signs.` },
      solution: [`The cosine of ${angle}° is ${num(c)}.`, `So the count is 1 − ${v} × ${P} × ${c < 0 ? `(${num(c)})` : num(c)} = ${num(1 - a * c)} times what it is without line-up.`, `${num(1 - a * c)} × ${num(N)} = ${num(right)} electrons a minute.`],
      sense: `At 90° it would still be ${num(N)}. ${angle < 90 ? "On the side of the arrow there are fewer." : "On the side away from the arrow there are more."}`,
      proof: () => { const e = [Math.sin((angle * Math.PI) / 180), Math.cos((angle * Math.PI) / 180)], spin = [0, 1]; return N * (1 - v * P * (e[0] * spin[0] + e[1] * spin[1])); },
    };
  }
  return {
    question: `${head}. How many times as many come out straight against the arrow as straight along it?`,
    right: { value: high / low, why: `Along: 1 − ${v} × ${P} = ${num(low)}. Against: 1 + ${v} × ${P} = ${num(high)}. And ${num(high)} / ${num(low)} = ${num(high / low)}.` },
    wrong: [
      { value: (1 + v) / (1 - v), why: `That holds for nuclei that are all lined up. Here it is only ${num(P * 100)}%.`, mistake: "one-side-only", work: [`${num(1 + v)} / ${num(1 - v)} = ${num((1 + v) / (1 - v))}`] },
      { value: high, why: "That compares with the average over all directions. The other side has fewer than the average.", mistake: "wrong-base", work: [`1 + ${v} × ${P} = ${num(high)}`] },
      { value: 1, why: "That is what the mirror asks for, and what everybody expected. The weak force does not obey it.", mistake: "mirror-must-hold", work: ["Along and against are mirror images, so both are equal."] },
      { value: low / high, why: "You compared the other way around. More of them fly against the arrow, so the number must be above 1.", mistake: "wrong-base", work: [`${num(low)} / ${num(high)} = ${num(low / high)}`] },
    ],
    typed: { unit: "times", hint: "Along the arrow the cosine is 1, and against it −1. Work out both counts, then divide." },
    solution: [`Straight along the arrow the cosine is 1: 1 − ${v} × ${P} = ${num(low)}.`, `Straight against it the cosine is −1: 1 + ${v} × ${P} = ${num(high)}.`, `${num(high)} / ${num(low)} = ${num(high / low)}.`],
    sense: "Better line-up and faster electrons both make the two sides more unequal. With none of either, the ratio would be 1.",
    proof: () => { const line = (cos: number) => { let sum = 0; for (let i = 0; i < 1000; i++) sum += i < 500 * (1 + P) ? 1 - v * cos : 1 + v * cos; return sum / 1000; }; return line(-1) / line(1); },
  };
}
/** Harder: backward, over a whole half of space, or against the scatter of chance. */
function lopsidedStretch(r: Random): Made | null {
  const kind = r.int(0, 2);
  if (kind === 0) {
    const v = r.pick([0.5, 0.6, 0.7, 0.75]), P = r.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8]), ratio = round((1 + v * P) / (1 - v * P), 4), a = (ratio - 1) / (ratio + 1), right = (a / v) * 100;
    return {
      question: `Electrons leave cobalt nuclei at ${v} of the speed of light. The count goes with 1 − (speed) × (line-up) × cos(angle from the spin arrow). ${num(ratio, 4)} times as many come out straight against the arrow as straight along it. To what percentage are the nuclei lined up?`,
      right: { value: right, why: `Speed times line-up is (${num(ratio, 4)} − 1) / (${num(ratio, 4)} + 1) = ${num(a)}, and ${num(a)} / ${v} = ${num(right / 100)}.` },
      wrong: [
        { value: a * 100, why: `That is speed times line-up together. The speed of ${v} still has to be divided out.`, mistake: "stopped-early", work: [`${num(ratio - 1)} / ${num(ratio + 1)} = ${num(a)}`] },
        { value: ((ratio - 1) / v) * 100, why: "You took the ratio for 1 plus the effect. But the side along the arrow has lost as much as the other has gained.", mistake: "one-side-only", work: [`${num(ratio, 4)} − 1 = ${num(ratio - 1)}`, `${num(ratio - 1)} / ${v} = ${num((ratio - 1) / v)}`] },
        { value: v * a * 100, why: "You multiplied by the speed. The effect is speed times line-up, so to get the line-up you have to divide.", mistake: "wrong-base", work: [`${num(a)} × ${v} = ${num(a * v)}`] },
      ],
      typed: { unit: "%", hint: "Call speed times line-up a. Then (1 + a) / (1 − a) is the given ratio. Solve for a." },
      solution: [`Call speed × line-up a. Against the arrow the count is 1 + a, along it 1 − a.`, `(1 + a) / (1 − a) = ${num(ratio, 4)}. Multiply out: 1 + a = ${num(ratio, 4)} − ${num(ratio, 4)} a.`, `So ${num(ratio + 1, 4)} a = ${num(ratio - 1, 4)}, and a = ${num(a)}.`, `The line-up is a / speed = ${num(a)} / ${v} = ${num(right / 100)}, or ${num(right)}%.`],
      sense: "In Wu's experiment the warming crystal lost its line-up within minutes, and the two counts came together again.",
      proof: () => 100 * solve((p) => (1 + v * p) / (1 - v * p) - ratio, 0, 1),
    };
  }
  if (kind === 1) {
    const v = r.pick([0.5, 0.6, 0.7, 0.75]), P = r.pick([0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1]), a = v * P, right = (0.5 + a / 4) * 100;
    return {
      question: `The spin arrows of cobalt nuclei point up, lined up to ${num(P * 100)}%, and the electrons leave at ${v} of the speed of light. The count in a direction goes with 1 − ${v} × ${P} × cos(angle from the arrow). What percentage of all electrons goes into the lower half of space?`,
      right: { value: right, why: `Over the lower half the cosine averages −½. So the average there is 1 + ${num(a)} / 2 = ${num(1 + a / 2)}, and half of all directions lie there: ${num(right)}%.` },
      wrong: [
        { value: (0.5 + a / 2) * 100, why: "That would be right if all of them flew straight up or straight down. Most fly at a slant, and there the preference is weaker.", mistake: "one-side-only", work: [`(1 + ${num(a)}) / 2 = ${num(0.5 + a / 2)}`] },
        { value: 50, why: "That is what the mirror asks for. The weak force prefers the side against the arrow.", mistake: "mirror-must-hold", work: ["Half of the directions, so half of the electrons"] },
        { value: (a / 4) * 100, why: "That is only what the lower half gets beyond its fair share. The fair share of 50% comes on top.", mistake: "stopped-early", work: [`${num(a)} / 4 = ${num(a / 4)}`] },
      ],
      typed: { unit: "%", hint: "All values of the cosine from −1 to 1 are equally common in space. What is its average over the lower half?" },
      solution: ["In space every value of the cosine is equally common. That is a fact about the ball: slices of equal height have equal skin.", "In the lower half the cosine runs from −1 to 0, so on average it is −½.", `The average count there is 1 + ${num(a)} × ½ = ${num(1 + a / 2)}, and above it is ${num(1 - a / 2)}.`, `The lower half gets ${num(1 + a / 2)} / 2 = ${num(0.5 + a / 4)} of all, or ${num(right)}%.`],
      sense: "It is always less lopsided than straight up against straight down, because sideways nothing is preferred. That is why Wu set her counter close to the axis.",
      proof: () => (100 * area((c) => 1 - a * c, -1, 0)) / area((c) => 1 - a * c, -1, 1),
    };
  }
  const N = r.pick([400, 900, 1600, 2500, 3600, 4900, 6400, 8100, 10000, 22500, 40000]), root = Math.sqrt(N), k = r.pick([0.5, 1.5, 2, 3, 4, 5, 6, 8]), gap = k * root, high = (N + gap) / 2, low = (N - gap) / 2;
  if (!Number.isInteger(high) || gap / N > 0.3) return null;
  const known = k >= 3;
  return {
    question: `Two counters are mirror images of each other. One counts ${num(high)} electrons, the other ${num(low)}. If the mirror holds, the difference is pure chance, and typically about as large as the square root of the total count. How many times that typical size is the difference here?`,
    right: { value: k, why: `The difference is ${num(gap)}, the total ${num(N)}, and √${num(N)} = ${num(root)}. So it is ${num(gap)} / ${num(root)} = ${num(k)} times.` },
    wrong: [
      { value: gap / Math.sqrt(high), why: "You took the root of one count only. The scatter comes from both counters together.", mistake: "one-side-only", work: [`√${num(high)} = ${num(Math.sqrt(high), 4)}`, `${num(gap)} / ${num(Math.sqrt(high), 4)} = ${num(gap / Math.sqrt(high))}`] },
      { value: gap, why: "That is the difference itself. It has to be compared with what chance alone does.", mistake: "stopped-early", work: [`${num(high)} − ${num(low)} = ${num(gap)}`] },
      { value: gap / N, why: "You compared with the total. Chance does not scatter by the whole count but by its square root.", mistake: "wrong-base", work: [`${num(gap)} / ${num(N)} = ${num(gap / N)}`] },
    ],
    typed: { unit: "times", hint: "First the difference and the total. Then the square root of the total." },
    solution: [`The difference is ${num(high)} − ${num(low)} = ${num(gap)}.`, `The total is ${num(N)}, so chance alone typically gives about √${num(N)} = ${num(root)}.`, `${num(gap)} / ${num(root)} = ${num(k)} times the typical size.`],
    sense: known ? `Chance alone does this ${k === 3 ? "only about once in 400 tries" : "so rarely that it can be ruled out"}. Something here ${k === 3 ? "is worth a closer look" : "knows left from right"}.` : "Such a difference is nothing special. It takes many more counts before one can say anything about the mirror.",
    proof: () => { let spread = 0; for (let i = 0; i < N; i++) spread += 1; return (high - low) / solve((s) => s * s - spread, 0, N); },
  };
}

/** Swaps on a neutrino: the mirror changes the hand, antimatter changes the kind. Only two of the four are found in nature. */
function swapChain(r: Random): Made {
  const steps = Array.from({ length: r.int(2, 4) }, () => r.pick(["mirror", "anti"] as const)), start = r.chance(0.5);
  const mirrors = steps.filter((s) => s === "mirror").length, antis = steps.length - mirrors, left = start === (mirrors % 2 === 0), matter = start === (antis % 2 === 0);
  const name = (isLeft: boolean, isMatter: boolean) => `${isLeft ? "left" : "right"}-handed ${isMatter ? "neutrino" : "antineutrino"}`, exists = left === matter;
  const say = (isLeft: boolean, isMatter: boolean) => `A ${name(isLeft, isMatter)}, and it is ${isLeft === isMatter ? "found in nature" : "not found in nature"}`;
  const often = (n: number) => ["not at all", "once", "twice", "three times", "four times"][n];
  const told = steps.map((s) => (s === "mirror" ? "a mirror image" : "matter swapped for antimatter")).join(", then ");
  return {
    question: `Start with a ${name(start, start)}, which is found in nature. Now make these changes one after the other: ${told}. What do you get?`,
    right: { text: say(left, matter), value: name(left, matter), why: `Mirror ${often(mirrors)}: the hand is ${mirrors % 2 ? "changed" : "as before"}. Antimatter ${often(antis)}: the kind is ${antis % 2 ? "changed" : "as before"}. ${exists ? "Left-handed neutrinos and right-handed antineutrinos" : "Of the four, only left-handed neutrinos and right-handed antineutrinos"} are found.` },
    wrong: [[!left, matter], [left, !matter], [!left, !matter]].map(([a, b]) => ({
      text: say(a, b), value: name(a, b), mistake: "one-flip-of-two",
      why: a !== left && b !== matter ? `Neither fits. The mirror comes ${often(mirrors)}, the other swap ${often(antis)}.` : a !== left ? `The hand is wrong. It changes only with the mirror, and that comes ${often(mirrors)}.` : `The kind is wrong. It changes only with the swap to antimatter, and that comes ${often(antis)}.`,
    })),
    solution: ["Keep two columns: the hand, and the kind. A mirror changes only the hand. Swapping matter and antimatter changes only the kind.", `The mirror comes ${often(mirrors)}: ${mirrors % 2 ? "odd, so the hand is changed" : "even, so the hand is as at the start"}. It is ${left ? "left" : "right"}-handed.`, `The other swap comes ${often(antis)}: ${antis % 2 ? "odd, so the kind is changed" : "even, so the kind is as at the start"}. It is ${matter ? "a neutrino" : "an antineutrino"}.`, `In nature only left-handed neutrinos and right-handed antineutrinos have been caught. So this one is ${exists ? "found" : "not found"}.`],
    sense: "One swap alone always leads to something that nobody has caught. Both together lead back to something real. That is the double mirror of the lesson.",
    proof: () => { let h = start, k = start; for (const s of steps) if (s === "mirror") h = !h; else k = !k; return name(h, k); },
  };
}

/** Which way do the light particles fly: Wu's experiment with every combination of swaps. */
function wuWorlds(r: Random): Made {
  const anti = r.chance(0.5), mirror = r.chance(0.5), way = r.pick(["up", "down", "north", "south", "east", "west"] as Way[]), axis = WAYS[way].findIndex((c) => c !== 0), [place, , swaps] = MIRRORS.find(([, n]) => n === axis)!;
  const real = anti ? way : OPPOSITE[way], seen = mirror ? OPPOSITE[real] : real, what = anti ? "positrons" : "electrons", nuclei = anti ? "anti-cobalt nuclei" : "cobalt nuclei";
  const arrow = way === "up" || way === "down" ? `straight ${way}` : way, there = mirror ? " in the mirror" : "";
  return {
    question: `${capital(nuclei)} are lined up with their spin arrows pointing ${arrow}. ${mirror ? `You look at the experiment only in a mirror that ${place} of it.` : "You watch the experiment directly, without a mirror."} Which way do most of the ${what} fly${there}?`.replace("floor of it", "floor below it"),
    right: { text: `Most fly ${seen}`, value: seen, why: `${anti ? "Antimatter prefers the direction along the spin arrow" : "Ordinary matter prefers the direction against the spin arrow"}: ${real}. ${mirror ? "The flight points at the mirror, so in there it is reversed." : "There is no mirror, so that is what you see."}` },
    wrong: [
      { text: `Most fly ${OPPOSITE[seen]}`, value: OPPOSITE[seen], mistake: "one-flip-of-two", why: mirror && anti ? "Two things are swapped here: antimatter and the mirror. Count both." : mirror ? `That is what happens in the room: ${real}. In the mirror a flight that points at the glass is reversed.` : anti ? "Ordinary cobalt would do that. Antimatter prefers the other side." : "Anti-cobalt would do that. Ordinary matter sends them against the spin arrow." },
      { text: "Equally many fly both ways", value: "equal", mistake: "mirror-must-hold", why: "That is what everybody expected before 1956. The decay comes from the weak force, and it does not treat the two sides alike." },
    ],
    solution: [`First the real experiment. ${anti ? "Antimatter is right-handed where matter is left-handed, so its positrons go mostly along the spin arrow" : "In ordinary cobalt the electrons go mostly against the spin arrow"}: ${real}.`, ...(mirror ? [swaps, `So the flight ${real} becomes ${seen}. The spin arrow stands for a turning, and pointing at the mirror it stays ${way}.`] : ["There is no mirror, so nothing else is reversed.", `Most of the ${what} fly ${seen}.`])],
    sense: anti === mirror ? "Here most fly against the spin arrow, as in Wu's experiment. " + (anti ? "The two swaps have cancelled." : "Nothing was swapped.") : "Here most fly along the spin arrow. With ordinary cobalt, seen directly, that never happens.",
    proof: () => { let s = -1; if (anti) s = -s; if (mirror) s = -s; return s > 0 ? way : OPPOSITE[way]; },
  };
}

const bothMirrors: Maker = fromCases({
  1: [
    (r) => {
      const [anti, plain, charge, no] = r.pick([["positron", "electron", "Its charge", "bends in a magnet"], ["antiproton", "proton", "Its charge", "bends in a magnet"], ["anti-hydrogen nucleus", "hydrogen nucleus", "Its charge", "bends in a magnet"]] as const);
      return {
        question: `What is opposite in ${/^[aeiou]/.test(anti) ? "an" : "a"} ${anti}, compared with ${/^[aeiou]/.test(plain) ? "an" : "a"} ${plain}?`,
        right: [`${charge}, and the hand that the weak force prefers in it`, `So it ${no} the other way. All that has to do with mass is the same.`],
        wrong: [["Its mass, which is below zero", "Its mass is the same and above zero. It takes just as hard a push to get it moving.", "anti-everything"], ["Everything about it: charge, mass and the way it falls", "Only the charge and the hand are swapped. Anti-hydrogen has been seen to fall down.", "anti-everything"]],
        solution: ["Each kind of particle has a partner with the same mass and the opposite charge.", `In a magnet it bends just as much as the ${plain}, but to the other side. So the charge is opposite and the mass is the same.`, "The weak force treats it as right-handed where the usual one is left-handed. That is the other thing that is swapped."],
        sense: "When the two meet, both masses turn into radiation or lighter particles. A mass below zero would have cancelled without a flash.",
        because: "Making such a pair costs the mass of both, twice the mass of one. If one of them had a mass below zero, the pair would cost nothing.",
      };
    },
    (r) => {
      const thing = r.pick(["A cloud of anti-hydrogen atoms", "A drop of anti-water", "A small anti-iron ball"]);
      return {
        question: `${thing} is let go in an empty chamber on the Earth. ${r.pick(["Which way does it go?", "What does gravity do to it?"])}`,
        right: ["It falls down, as ordinary matter does", "Gravity goes with mass and energy, and these are the same. It was seen at CERN in 2023."],
        wrong: [["It rises, because matter pushes it away", "The charges are swapped, but gravity does not ask for charge. It goes with mass and energy.", "anti-everything"], ["It floats, because gravity does not act on it", "Gravity acts on everything that has energy, even on light.", "anti-everything"]],
        solution: ["Swapping matter and antimatter turns the charges around.", "Gravity does not care about charge. It pulls on mass and energy, and these are the same as before.", "So it falls down. The first test with anti-hydrogen agreed with this, within its accuracy."],
        sense: "The chamber must be empty for another reason: a single touch of air or wall, and it would vanish in a flash together with some ordinary atoms.",
        because: "Take a photon, which is its own antiparticle. Starlight bends toward the Sun, so “being anti” cannot mean being pushed away.",
      };
    },
    (r) => {
      const place = r.pick(["A star of antimatter shines, with anti-hydrogen in its gas", "A lamp filled with anti-hydrogen shines"]);
      return {
        question: `${place}. How does its light compare with that of ordinary hydrogen?`,
        right: ["It has just the same colors as ours", "The colors come from electric forces, and these do not notice when all charges are swapped."],
        wrong: [["It has the opposite colors to ours", "Swapping all charges leaves every push and pull as it was. So the energies of the atom are the same, and so are the colors.", "anti-everything"], ["It gives off anti-light, which we could not see", "The photon is its own antiparticle. There is only one kind of light.", "anti-everything"]],
        solution: ["In anti-hydrogen a positron goes around an antiproton. Both charges are swapped.", "Plus and minus still attract, with the same strength, and the masses are the same.", "So the atom has the same energies and gives off the same colors."],
        sense: "At CERN one of these colors has been compared with that of ordinary hydrogen. They agree to about a part in a trillion.",
        because: "Rename plus and minus in all books of electricity, and no result would change. An anti-atom is just that renaming made real.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE);
      const bad = r.some([["Send a photograph of a person who raises the right hand", "They have to put the dots on a screen, and nobody can tell them which side to begin with."], ["Say that it is the side away from the human heart", "They have never seen a human. And their own hearts, if they have any, may lie anywhere."], ["Say that DNA is twisted like a right-handed screw", "On their planet life may have begun with the other hand. Then their own molecules would tell them the opposite."], ["Say which way a compass needle swings near a wire", "For that they must know which end we call north, and to tell them you need left and right again."], ["Say that it is the way the hands of a clock go when they pass the top", "They have never seen our clocks, and might build theirs the other way around."]] as const, 2);
      return {
        question: `${who} talks by radio with someone in a far galaxy, who understands our words for up, down, forward and spin, but not for right and left. Which message can really explain “right”?`,
        right: ["Let them see where lined-up cobalt nuclei send electrons", "They line up the nuclei and see on which side of the turning most electrons come out. The weak force itself knows the difference. Both can do this experiment, and it gives the same answer in every laboratory made of matter."],
        wrong: bad.map(([a, b]) => [a, b, "agreement-as-fact"]),
        solution: ["The message must point to something that nature decides, not to something that we agreed on or that began by chance.", "Gravity, electricity and the strong force all work the same in the mirror. No experiment with them can help.", "The weak force does not. In Wu's experiment most electrons leave on the side from which the nuclei are seen to turn with the clock.", "From “with the clock” they get to “right”."],
        sense: "Before 1957 the right answer to this question would have been: it cannot be done.",
        because: "Suppose the friend built everything in mirror image by mistake. In all the other experiments nothing would look wrong. Only here the electrons come out on the other side, and the mistake shows.",
      };
    },
  ],
  2: [
    (r) => {
      const [device, does] = r.pick([["a clock that ticks once for every 1,000 electrons that lined-up cobalt nuclei send up into a counter", "runs at the same pace"], ["a toy car that steers to the left or right by comparing the electrons counted above and below lined-up nuclei", "drives the mirrored path"], ["a door that opens when more electrons go up than down from lined-up nuclei", "works just as well"]] as const);
      const ask = r.int(0, 1);
      return {
        question: `Think of ${device}. ${ask ? "Someone builds its exact mirror image from ordinary matter. Does the copy work like a mirror image of the first one?" : `Someone wants a mirror copy that ${does}. How must it be built?`}`,
        right: ask ? ["No. In the copy the electrons go mostly to the wrong side", "Ordinary matter sends them against the spin arrow, in every copy. In the mirror picture they fly along it."] : ["As a mirror image, and out of antimatter", "Each of the two swaps turns the preference of the weak force around. Together they cancel, nearly exactly."],
        wrong: ask ? [["Yes. A good mirror copy of a machine always works", "That holds for machines with gears, springs and wires. This one uses the weak force.", "mirror-must-hold"], ["Yes, but only if the two are far apart", "Distance plays no part. The place does not matter to the laws, but the mirror does here.", "mirror-must-hold"]] : [["As a mirror image, out of ordinary matter", "Then most electrons go to the wrong side, because ordinary matter still prefers the direction against the spin arrow.", "mirror-must-hold"], ["With the same shape, but out of antimatter", "Antimatter sends its positrons to the other side. One swap alone is not enough.", "one-flip-of-two"]],
        solution: ["Its heart is a decay by the weak force, and that knows left from right.", "In a mirror picture the spin arrow that points at the mirror stays, and the flight of the electrons is reversed.", "Real cobalt does not do that. Anti-cobalt does.", "So a working mirror copy has to be made of antimatter."],
        sense: "For a music box, a car or a computer the mirror copy alone would do. Hardly anything in daily life uses the weak force.",
        because: "Count the swaps: the mirror is one, and antimatter is another. The weak force is turned around by each of them, so only none or both of them leave the preference as it was.",
      };
    },
  ],
  3: [
    (r) => {
      const [greets, who] = r.pick([["You told your friend to greet you with the right hand", "a friend in a far galaxy, known only by radio"], ["You agreed that both ships fly past each other on the right side", "a crew from a far galaxy, known only by radio"]] as const), hand = greets.includes("hand") ? "The friend holds out the left hand" : "The other ship comes on the left side";
      return {
        question: `You explained “right” with Wu's experiment to ${who}. ${greets}. Now you meet in space. ${hand}. What should you think of first?`,
        right: ["Keep away. The other side may be made of antimatter", "Their nuclei were anti-cobalt. Most positrons came out on the other side, and so they learned the wrong hand."],
        wrong: [["Nothing special. They have only forgotten what you said", "It could be. But there is one honest reason for just this mistake, and it is deadly: a touch would turn both of you into radiation.", "agreement-as-fact"], ["Their laws of nature are different from ours", "They follow the same laws. The same law sends the electrons of matter one way and the positrons of antimatter the other.", "result-shows-law"]],
        solution: ["The message used the weak force: the side on which most of the light particles come out.", "Matter and antimatter differ in just this. Anti-cobalt sends them mostly to the other side.", "A friend made of antimatter would do everything right and still learn the opposite hand.", "Matter and antimatter vanish together in a flash. So do not shake that hand."],
        sense: "It can be found out by radio beforehand, with the small crack that was found in the K mesons in 1964.",
        because: "With a mirror and antimatter at once, the weak force looks the same again. So nothing in Wu's experiment itself could have warned either of you.",
      };
    },
    (r) => {
      const same = r.chance(0.5);
      return {
        question: `You ask by radio: “Watch the decays of long-lived neutral K mesons into an electron or a positron. Is the slightly more common light particle the same kind as those in your atoms?” The answer is ${same ? "yes" : "no"}. What do you learn?`,
        right: same ? ["The friend is made of antimatter", "The positron is the more common one everywhere. If it sits in the friend's atoms, those are anti-atoms."] : ["The friend is made of matter, like us", "The positron is the more common one, for us and for everybody. It is not in our atoms, and not in the friend's."],
        wrong: [[same ? "The friend is made of matter, like us" : "The friend is made of antimatter", `For us the answer is no: the positron is a little more common, and our atoms hold electrons. ${same ? "The friend's answer is the other one." : "The friend's answer is the same as ours."}`, "one-flip-of-two"], ["Nothing. They may use the names the other way around", "That is why the question uses no name for the charge. It only asks whether two things are the same, and that needs no agreement.", "all-is-relative"]],
        solution: ["These K mesons decay in the same way everywhere, whoever watches. The positron comes about 301 times for 299 electrons.", "In our atoms there are electrons, so for us the answer is no.", `The friend says ${same ? "yes, so the friend's atoms hold positrons. That is antimatter" : "no, so the friend's atoms hold electrons too. That is matter"}.`],
        sense: "It works because a question about “the same or not” needs no words for plus, minus, left or right.",
        because: "The long-lived neutral K meson is its own fixed mixture of matter and antimatter, the same one for everybody. So it is a neutral judge between the two.",
      };
    },
    (r) => {
      const [which, exact, why, m] = r.pick([
        ["the mirror alone", "It is broken by the weak force, and strongly", "Wu saw far more electrons on one side than on the other.", "mirror"],
        ["matter and antimatter swapped, and nothing else", "It is broken by the weak force, and strongly", "Anti-cobalt prefers the other side of the spin arrow. And a swapped neutrino would be a left-handed antineutrino, which nobody has caught.", "anti"],
        ["the mirror and antimatter together", "It holds nearly, with a small crack", "In 1964 about one in 500 of certain decays broke this rule.", "double"],
        ["the mirror, antimatter and the film run backward, all three at once", "It holds exactly, as far as anyone knows", "Our best theories demand it, and every test so far agrees.", "triple"],
      ] as const);
      const others = ["It is broken by the weak force, and strongly", "It holds nearly, with a small crack", "It holds exactly, as far as anyone knows"].filter((t) => t !== exact);
      return {
        question: `Think of this change: ${which}. How good a symmetry of nature is it?`,
        right: [exact, why],
        wrong: others.map((t) => [t, t.startsWith("It holds exactly") ? "People believed that of each of these changes for a while, until somebody looked." : t.startsWith("It holds nearly") ? (m === "triple" ? "No crack has been found here. Mirror and antimatter alone have one, and the backward film has one that just makes up for it." : "It is no small effect. In Wu's experiment the two sides differed plainly.") : m === "double" ? "Each of the two alone is broken strongly. Together the two breaks cancel, except for a small rest." : "Each part of it alone is broken. But the breaks make up for each other when all three are done at once.", t.startsWith("It holds exactly") ? "mirror-must-hold" : "one-flip-of-two"]),
        solution: ["Go through what was found, one step after the other.", "1957: the mirror alone fails for the weak force, and so does the swap of matter and antimatter alone.", "1964: the two together are nearly right, but K mesons show a small crack.", "The film run backward has a crack of the same size. All three at once still hold in every test."],
        sense: "Gravity, electricity and the strong force respect every one of these changes. Only the weak force makes the difference.",
        because: m === "triple" ? "If the double mirror and the backward film are cracked by the same amount, the triple change can still be exact. That is just what is measured." : m === "double" ? "Swap the hand of a neutrino and swap its kind, and you get a right-handed antineutrino, which does exist. But the K mesons show that the match is not perfect." : "Do it to a neutrino, and you get something that nobody has ever caught. So this change cannot be a symmetry.",
      };
    },
  ],
});

/** How rare it is that chance alone makes something tidy. */
function tidyByChance(r: Random): Made {
  const n = r.int(5, 14), way = 2 ** n, kind = r.int(0, 2);
  const [story, all, start] = [
    [`A box holds ${n} atoms that fly about freely, each as often in the left half as in the right. You take many photographs`, "all of them in the left half", "One photograph in how many shows"],
    [`Someone tosses ${n} coins at once, again and again`, "all of them with heads up", "One throw in how many shows"],
    [`${n} tiny iron grains cool far from any magnet. Each one ends up with its magnetism pointing up or down, both equally often. You do it many times`, "all of them pointing up", "One try in how many ends with"],
  ][kind];
  return {
    question: `${story}. ${start} ${all}?`,
    right: { value: way, why: `Each one has a chance of ½, and all must agree: ½ multiplied ${n} times is 1/${num(way)}.` },
    wrong: [
      { value: 2 * n, why: `You multiplied 2 by ${n}. But every new one doubles the number of possible patterns, so 2 is multiplied by itself.`, mistake: "added-not-multiplied", work: [`2 × ${n} = ${2 * n}`] },
      { value: n * n, why: "It grows much faster than a square. Each new one doubles it.", mistake: "grows-alike", work: [`${n} × ${n} = ${n * n}`] },
      { value: way / 2, why: "You counted one too few. The first one has to come out this way too.", mistake: "one-side-only", work: [`2 multiplied ${n - 1} times = ${num(way / 2)}`] },
    ],
    typed: { unit: "", hint: "With one it is one in 2. With two it is one in 4. How does it go on?" },
    solution: [`Each has two ways to come out, so ${n} of them have 2 × 2 × 2 and so on, ${n} times, different patterns.`, `That is ${num(way)} patterns, all equally likely.`, `Only one of them has ${all}, so it happens once in ${num(way)}.`],
    sense: `No law forbids it, and with ${n} you could wait for it. An egg has about 10²⁵ atoms. Then the number has more than 10²⁴ digits, and nobody will ever see it. That is all there is behind the one-way world.`,
    proof: () => { let found = 0; for (let pattern = 0; pattern < way; pattern++) if (pattern === way - 1) found++; return way / found; },
  };
}
/** Sending a bounced ball back is not the backward film. */
function sendBack(r: Random): Made {
  const e = r.pick([0.4, 0.5, 0.6, 0.7, 0.75, 0.8]), v = r.pick([2, 3, 4, 5, 6, 8, 10]), after = v * e, again = after * e, [ball, wall] = r.pick([["a tennis ball", "a wall"], ["a toy cart", "a rubber stop"], ["a steel ball", "a steel plate"], ["a billiard ball", "the cushion"], ["a clay marble", "a stone block"]] as const), it = ball.split(" ").slice(1).join(" ");
  return {
    question: `${capital(ball)} rolls into ${wall} at ${v} m/s and leaves at ${num(after)} m/s. At every bounce it keeps the same share of its speed. In a film run backward the ${it} would come in at ${num(after)} m/s and leave at ${v}. Now try it for real: send the ${it} back at ${num(after)} m/s. How fast does it leave?`,
    right: { value: again, why: `It keeps ${num(after)} / ${v} = ${e} of its speed at every bounce: ${e} × ${num(after)} = ${num(again)} m/s.` },
    wrong: [
      { value: v, why: `The backward film shows this, and no law forbids it. But for it all the jiggling atoms would have to turn around too and push together. You only turned the ${it} around.`, mistake: "one-flip-of-two", work: ["The laws run both ways, so I get the start back."] },
      { value: after, why: "Then nothing would be lost this time. But each bounce shakes the atoms and takes its share.", mistake: "one-side-only", work: [`${num(after)} m/s in, ${num(after)} m/s out`] },
      { value: after - (v - after), why: "You took away the same amount as before. What stays the same is the share, not the amount.", mistake: "wrong-base", work: [`${v} − ${num(after)} = ${num(v - after)}`, `${num(after)} − ${num(v - after)} = ${num(after - (v - after))} m/s`] },
    ].filter((w) => w.value > 0.05),
    typed: { unit: "m/s", hint: "Which share of its speed does it keep at a bounce? That share counts again." },
    solution: [`At the first bounce it keeps ${num(after)} / ${v} = ${e} of its speed. The rest of the energy goes into the jiggling of atoms.`, `Sent back at ${num(after)} m/s, it loses a share again: ${e} × ${num(after)} = ${num(again)} m/s.`, `The backward film would need ${v} m/s. For that the atoms would have to give their jiggling back, all at the right moment.`],
    sense: "The law of each single atom runs both ways. The bounce of a whole ball does not, because of the huge number of atoms that take part.",
    proof: () => Math.sqrt(solve((energy) => energy / after ** 2 - after ** 2 / v ** 2, 0, v * v)),
  };
}

const evenLaw: Maker = fromCases({
  1: [
    (r) => {
      const [thing, way, what, all] = r.pick([["A pencil balanced on its point falls toward the window", "toward the window", "falling", "directions"], ["A round drop of hot iron cools far from any magnet, and its magnetism ends up pointing north", "north", "cooling iron", "directions"], ["A thin upright rod is pressed from above until it bends, and it bends to the east", "to the east", "bending", "sides"], ["A marble is put exactly on top of a round hill and rolls down to the south", "to the south", "gravity", "directions"]] as const);
      return {
        question: `${thing}. Do the laws of ${what} prefer this ${all === "sides" ? "side" : "direction"}?`,
        right: ["No. It had to go some way, and chance decided", `The law treats all ${all} alike. Only the result has one.`],
        wrong: [[`Yes, or else it would not have gone ${way}`, `It could not stay in the middle. Do it a hundred times, and all ${all} come up.`, "result-shows-law"], ["Yes, but only a little, or it would happen faster", "How fast it goes says nothing about a preferred way. Only many fresh tries can show one.", "result-shows-law"]],
        solution: [`Ask first: had it to go some way? Yes, for the middle does not hold.`, "A tiny push of chance decided, such as a breath of air or the jiggling of the atoms.", `One result therefore says nothing about the law. Many fresh tries would show all ${all} equally often.`],
        sense: "Physicists call it a broken symmetry: the law is even, and the result is not.",
        because: `Turn the whole setup around and do it again. If the law preferred ${way.replace("to ", "").replace("toward ", "")}, the result would not turn along with your setup. It has no such habit.`,
      };
    },
    (r) => {
      const [thing, few, many2] = r.pick([["A raw egg falls and breaks", "an atom of the shell hits an atom of the floor", "all the atoms of egg and floor"], ["A drop of ink spreads in a glass of water", "one ink particle is bumped by one water molecule", "all the ink particles and molecules"], ["A sandcastle is washed flat by a wave", "one grain bumps another", "all the grains and all the water"], ["A cup of tea cools down in a cold room", "one molecule of tea hands energy to one of the air", "all the molecules of tea and air"], ["A window breaks into a thousand pieces", "one atom lets go of its neighbor", "all the atoms along the cracks"]] as const);
      return {
        question: `${thing}. The film of it, run backward, looks absurd. Why does that not happen in real life?`,
        right: ["It is allowed, but far too unlikely", `It would need ${many2} to move in just the right way at once. No law forbids it. The odds do.`],
        wrong: [["The forces between atoms work only forward in time", `Look at one single step: ${few}. Run backward, that is a perfectly good event.`, "laws-have-arrow"], ["Energy would have to come from nothing", "All the energy is still there, spread over the atoms as jiggling. It would only have to come together again.", "laws-have-arrow"]],
        solution: [`Take one small step of it: ${few}. Its backward film could happen just as well.`, "So the laws have no direction of time in them.", `For the whole film to run backward, ${many2} would have to work together by chance. That is possible and never happens.`],
        sense: "With five or ten parts you might see it one day. With as many as there are atoms, not in the whole life of the universe.",
        because: "Count the patterns. There are countless ways to be broken, spread or mixed, and hardly any to be whole. Whoever wanders about by chance ends up among the countless ones.",
      };
    },
    (r) => {
      const [story, start] = r.pick([["Nearly all garden snails have shells that wind to the right", "Snails inherit the way they wind from their parents"], ["In a certain country everybody drives on the left side of the road", "Whoever begins to drive there does what all the others do"], ["Most clocks in the world go around the same way", "Clockmakers copied the first ones, and those followed the shadow of a sundial north of the equator"], ["All known living things build their proteins from left-handed parts", "Living things come from living things, back to a common beginning"]] as const);
      return {
        question: `${story}. Must there be a law of nature that prefers this side?`,
        right: ["No. One early choice has been copied", `${start}. So they all count as one toss of a coin, not as many.`],
        wrong: [["Yes. So many cases cannot be chance", "They would be many cases if each had started afresh. But they are copies of one another.", "result-shows-law"], ["Yes. The other kind could not work", "The mirror image of each of them would work just as well. The forces at work there do not know left from right.", "result-shows-law"]],
        solution: ["Ask whether every case is a fresh start or a copy.", `${start}.`, "So the great number proves nothing about the laws. There was one beginning, and it could have gone the other way."],
        sense: story.startsWith("All known") ? "In the laboratory, from simple materials, both hands come out in equal amounts." : "Look for a place where it began separately, and you may well find the other side.",
        because: "Imagine the whole of it in a mirror, from the first beginning on. Nothing in it would break any law of gravity or electricity.",
      };
    },
  ],
  2: [
    (r) => {
      const [what, test, how, bad] = r.pick([
        ["Someone claims that cooling iron prefers to be magnetic toward the northeast", "Cool a thousand separate grains and count the directions", "Cool a thousand small grains, each lying a different way and shielded from the Earth's magnetism, and count the directions", "Cool the same grain once more, slowly and with great care"],
        ["Someone claims that nature prefers right-handed crystals of a certain salt", "Let crystals form in hundreds of clean dishes and count both kinds", "Let the salt crystallize in hundreds of separate clean dishes, and count both kinds", "Break one right-handed crystal into a thousand bits and let them grow"],
        ["Someone claims that amino acids like to be left-handed", "Make them without any living thing and measure both shares", "Make them from simple materials, without any living thing, and measure the shares of both", "Look at the proteins of a thousand different animals and plants"],
      ] as const);
      return {
        question: `${what}. Which test can really show whether the law has such a preference?`,
        right: [test, "Many fresh starts, with nothing that hands on the choice of an earlier one: only so can a preference of the law show."],
        wrong: [[bad, "Here the cases are not fresh. Something carries the old choice over: the same surroundings, the same seed or the same ancestors.", "result-shows-law"], ["None is needed. The one known case already shows it", "It had to come out some way. One toss of a coin does not show what the coin prefers.", "result-shows-law"]],
        solution: ["A lopsided law must show in every fresh start, at least in the long run.", "A lopsided result can come from one early accident that was copied.", "So the test needs many separate beginnings with nothing carried over.", `Here that means: ${how.charAt(0).toLowerCase()}${how.slice(1)}.`],
        sense: "If about half come out each way, the law is even. The rest is history.",
        because: "The square root rule for chance needs separate tries. A thousand copies of one try count as one, and one toss tells nothing.",
      };
    },
    (r) => {
      const [north, thing] = r.pick([["Big storms north of the equator all turn the same way, against the clock seen from above", "storms"], ["Winds north of the equator are always bent toward their right side", "winds"], ["A long pendulum in Paris always turns its line of swing with the clock", "pendulums"]] as const);
      return {
        question: `${north}. Every one of them, year after year. Does this show that the laws of motion know left from right?`,
        right: ["No. The way the Earth turns sets the direction", `The Earth could turn the other way. In a mirror image it does, and there the ${thing} turn aside the other way. All fits.`],
        wrong: [["Yes. Every fresh start comes out the same, so it must be the law", "Fresh starts, that is well thought. But they all share one thing around them that is not even: the turning of the Earth.", "result-shows-law"], ["No. It is pure chance which way each one goes", "Chance would give both ways equally often. Here something decides, and it is the way the Earth turns.", "all-is-relative"]],
        solution: ["All cases come out the same, so something does decide.", "Look for something lopsided in the surroundings before you blame the laws. Here the Earth turns, and in one direction.", `Mirror everything, the Earth too: it turns the other way, and the ${thing} follow. That is what really happens south of the equator, where the Earth, seen from above, turns the other way.`, "So the law is even, and the surroundings are not."],
        sense: "In Wu's experiment the only lopsided thing around was the spin itself, and after reversing it the preference reversed too. That is why there it had to be the law.",
        because: "South of the equator everything goes the other way, by the same laws. A law with a favorite side would not care on which half of the Earth you are.",
      };
    },
  ],
  3: [
    () => ({
      question: "A salt called sodium chlorate forms left-handed and right-handed crystals. In quiet dishes about half are of each kind. If the liquid is stirred all the time, one dish gives nearly only left ones, the next nearly only right ones. How does this fit together?",
      right: ["The first crystal in a dish passes on its hand", "Stirring breaks it up, and its bits grow on. So within one stirred dish all are children of one first crystal. Over many dishes both hands come equally often, for the law is even."],
      wrong: [["Stirring makes the law of crystals lopsided", "Then all stirred dishes would come out the same way. But they come out left as often as right.", "result-shows-law"], ["The way of stirring decides the hand", "People tried that. Stirred the same way each time, some dishes still come out left and others right.", "result-shows-law"]],
      solution: ["Quiet dish: many crystals begin separately, each with its own toss of the coin. Both hands come out about equally.", "Stirred dish: the first crystal is knocked into many tiny bits, and all of them grow on with its hand before others begin.", "So one early accident decides for the whole dish. Another dish has another accident.", "Many dishes together still give half and half. The law is even, and each result is not."],
      sense: "This was found around 1990. Many think that life may have come to its one hand in a similar way: one early start, copied ever since.",
      because: "Count dishes, not crystals. A stirred dish is a single toss, however many crystals lie in it, and the tosses come out evenly.",
    }),
    (r) => {
      const grain = r.pick(["A grain of iron cools and points northeast", "A pencil falls to the left", "A cooling magnet chooses one direction out of all"]);
      return {
        question: `${grain}. In Wu's experiment most electrons leave against the spin arrow. In both cases something comes out lopsided. What is the difference?`,
        right: ["Only Wu's result comes out the same way at every try", "The other one differs from try to try. So that is an accident of one case, and Wu's result is in the law itself."],
        wrong: [["There is none. Both show a broken symmetry of the law", "In the first case the law is even, and only the result is lopsided. Repeat it, and another direction comes out.", "result-shows-law"], ["Wu's result was an accident too, only with many electrons", "Then other samples would prefer the other side. But every sample, with either direction of the field, gave more against the arrow.", "mirror-must-hold"]],
        solution: ["The test is always the same: many fresh starts.", "Iron, pencils and magnets: all directions come up equally often. The law is even.", "Cobalt nuclei: each new sample, on every day, in every laboratory, sends more electrons against the spin arrow.", "Turn the spin around, and the preference turns with it. Nothing else around is lopsided, so it sits in the law."],
        sense: "The first kind of lopsidedness can be undone by averaging over many cases. The second kind only grows clearer.",
        because: "With accidents, the difference in many samples together shrinks compared with the total. In Wu's experiment it stayed at the same share, however long they counted.",
      };
    },
    () => ({
      question: "Early in the universe matter and antimatter were made in pairs, in equal amounts. Why can pure chance not explain that some matter is left over today?",
      right: ["The two come and go in pairs, so no surplus can arise", "Chance decides only which pairs meet. For something to be left over, the laws themselves must treat the two a little differently."],
      wrong: [["It can. It had to come out one way, like a pencil that falls", "A pencil has to fall. But equal amounts can very well vanish completely, and leave only light. Nothing forces a surplus.", "result-shows-law"], ["Because the antimatter fell upward and flew away", "Antimatter falls down like matter. And no region full of antimatter has been seen in the sky.", "anti-everything"]],
      solution: ["Count the difference: the number of particles minus the number of antiparticles.", "Every pair that is made adds one to both, and every pair that vanishes takes one from both. The difference stays zero.", "To get away from zero, some process must favor one of the two. So here the lopsidedness has to be in a law.", "Such cracks are known since 1964, but the ones found so far are far too small to explain what is left."],
      sense: "Only about one particle in a billion was left over. All stars and all of us are made of this rest. Where it comes from is one of the great open questions.",
      because: "Suppose chance had moved matter to one side and antimatter to the other. Then somewhere they would still touch, and we would see the flashes there. None has been found.",
    }),
  ],
});

const ideas: Idea[] = [
  {
    id: "same-laws", name: "What the laws do not notice", concept: true,
    spot: "Someone moves, turns, delays, speeds up or films an experiment, or sits in a closed room and wants to find something out.",
    teach: [
      "Think of the rules of chess. A bishop moves along the slanted lines. That is true on a board in Rome and on a board in an airplane, facing north or facing east, today and next year. The rules speak only about how the pieces stand to each other. They never ask where the board is. The laws of nature are like that. They ask about distances between things and about changes of velocity, not about the address.",
      "Why does steady speed not matter? You pour coffee in an airplane at 250 m/s. It falls for 0.2 seconds, and in that time the cup moves on by 50 m. The coffee had the same 250 m/s when it left the pot, so it moves on by 50 m too. Everything in the cabin shares the same extra speed, and in every difference it drops out.",
      "Spinning is something else. On a turntable the edge moves one way on one side and the opposite way on the other. There is no single speed to take away from everything. Each part is bent toward the middle all the time, and that costs a force you can feel.",
      "The film run backward is one more change of this kind. Each velocity turns around, but the accelerations do not. So the same forces fit both films.",
    ],
    see: {
      demo: { module: "collision", params: { mass1: 1, mass2: 3, bounciness: 1, velocity1: 4, velocity2: 0 }, sliders: ["velocity1", "velocity2"] },
      guess: "Orange comes at 4 m/s, green stands still. Run it and note the two velocities afterward, −2 and 2. Now watch the same crash from a car that drives along at 1 m/s. To see what you would see from there, set the velocities to 3 and −1. What will come out this time? Guess before you run it.",
      saw: "It ends with −3 and 1. Every velocity is 1 m/s less, before the crash and after it. Orange changes by −6 and green by 2, just as before. The crash knows nothing about the car, and from the crash alone you could never tell which of the two films was taken from the road.",
    },
    plan: [
      "Say exactly what was changed: the place, the direction, the date, the speed, the size, or the way time runs.",
      "Ask whether everything that matters was changed along with it, perhaps even the Earth.",
      "Ask what it does to the distances and to the changes of velocity inside.",
      "Neither one touched: nobody can notice. Otherwise name what comes out differently.",
    ],
    say: {
      ask: "A friend says: \"In a train without windows I would surely notice that we are going 300 km/h.\" What do you answer?",
      points: ["Everything in the train shares the speed", "Forces show themselves only in changes of velocity", "What one notices are bumps, curves and braking", "On a perfectly smooth straight track no experiment can tell"],
      model: "What you notice in a train is shaking, curves and braking, and each of those is a change of velocity. If the track were perfectly smooth and straight, nothing would be left. The air, your coffee and you all share the 300 km/h, so among yourselves nothing moves. No experiment inside could tell the difference from standing at a station.",
    },
    step: "Gliding yes, spinning no",
    before: { lesson: "newtons-laws", what: "force goes with the change of velocity, not with the velocity" },
    make: mix([0, 0, 0.25], spinRoom, fromCases({
      1: [
        (r) => {
          const [where, fast] = r.pick([["a ship that glides over a flat calm sea", ["20 km/h", "30 km/h", "40 km/h"]], ["an airplane that flies straight through calm air", ["700 km/h", "800 km/h", "900 km/h"]], ["a train that floats on magnets along a straight track", ["300 km/h", "430 km/h", "500 km/h"]]] as const);
          return {
            question: `You sit in a closed cabin of ${where} at a steady ${r.pick(fast)}. Nothing shakes. Which experiment in the cabin shows you that you are moving?`,
            right: ["No experiment in the cabin can show it", "Everything in the cabin shares the velocity, and only a change of velocity leaves a trace."],
            wrong: [["Drop a coin and see whether it lands behind you", "The coin has the same speed forward as you, and it keeps it while it falls. It lands at your feet.", "feel-the-move"], ["Hang up a key and see whether it leans back", "It leans back only while the speed grows. At a steady speed it hangs straight down.", "feel-the-move"], ["Time how fast a pendulum swings there", "Watch and pendulum run just as they would at home, for both ride along.", "feel-the-move"]],
            solution: ["The cabin moves at a steady speed along a straight line, so nothing in it changes its velocity.", "The coin, the key and the pendulum have the same speed as you from the start and keep it.", "Forces go with changes of velocity. None of them changes, so nothing comes out differently."],
            sense: "People play table tennis on ships and pour coffee in airplanes, and nobody has to aim differently.",
            because: "Someone in a second ship that glides the other way could say with the same right that you are the one at rest. An experiment inside would have to decide between you, and it knows nothing of the other ship.",
          };
        },
        (r) => {
          const quiet = r.some([
            [`It was taken ${r.pick([300, 500, 900])} km away from here`, "The laws do not ask for the address. As long as the surroundings are alike, all comes out alike.", "feel-the-move"],
            [`It was turned to face ${r.pick(["east", "west", "south"])}, and it stands still again`, "Facing another way changes no distance and no force. Only the turning itself could be noticed, and that is over.", "feel-the-move"],
            [`It now glides through space at a steady ${r.pick([10, 20, 30])} km/s`, "Steady motion in a straight line leaves no trace inside.", "feel-the-move"],
            [`${r.pick(["Two", "Five", "Ten"])} years have gone by in it`, "The laws are the same today and in ten years. There is no date in them.", "feel-the-move"],
          ] as const, 2);
          const T = r.pick([5, 8, 10, 12, 15]);
          return {
            question: `While you slept, something was done to your closed room in space. When you wake and let go of a pen, it drifts away in a curve. What was done to the room?`,
            right: [`It now turns around once every ${T} seconds`, "Turning steadily is no symmetry. A free pen goes straight on, and the room turns away around it."],
            wrong: quiet.map(([a, b, c]) => [a, b, c]),
            solution: ["Place, direction, date and steady speed are changes that the laws do not notice. None of them can bend the path of a pen.", "In a turning room every part of the wall is bent around all the time.", "The free pen is not. It goes straight, and seen from the turning room its path is a curve."],
            sense: "It is like walking straight across a merry-go-round. To the riders you seem to walk in a curve.",
            because: "The pen has nothing that pushes it, so for someone outside it flies straight. Only if your room changes its velocity all the time can a straight path look bent to you.",
          };
        },
        (r) => {
          const all = [
            [`Galileo let a ball roll down a ramp around 1600. In the same town a class builds the same ramp today, and it finds the same rule for the times.`, "They are the same at all times"],
            [`The light of a galaxy ${r.pick([2, 5, 8])} billion light-years away shows the same pattern of hydrogen colors as a lamp in the laboratory, only stretched on the way.`, "They are the same everywhere"],
            [`A pendulum is set up so that it swings from north to south. Then the whole stand is turned, so that it swings from east to west. The time of a swing is the same.`, "They are the same in every direction"],
            [`Two carts collide on a track in a laboratory. The same crash in a train that glides at a steady ${r.pick([100, 200, 300])} km/h gives the same results.`, "They are the same at every steady speed"],
          ] as const;
          // Light from far away is old too, so "at all times" would be a second right answer there.
          const i = r.int(0, 3), others = r.shuffle([0, 1, 2, 3].filter((k) => k !== i && !(i === 1 && k === 0))).slice(0, 2);
          const what = ["the date", "the place", "the direction", "the speed"];
          return {
            question: `${all[i][0]} Which fact about the laws shows here?`,
            right: [all[i][1], `What was changed here is ${what[i]}, and it made no difference.`],
            wrong: others.map((k) => [all[k][1], `That is true as well, but here ${what[k]} is not what was tested. What changed is ${what[i]}.`, "wrong-partner"]),
            solution: ["Look for the one thing that differs between the two experiments.", `Here it is ${what[i]}. Everything else that matters is alike.`, `The result is the same, so the laws do not care about ${what[i]}.`],
            sense: i === 1 ? "The light is also billions of years old. So the same pattern tells you something about the past as well." : "A symmetry always has this form: change something, and see that nothing comes of it.",
            because: `If the laws did care about ${what[i]}, this is just the comparison in which it would have shown.`,
          };
        },
      ],
      2: [
        (r) => {
          const [from, to, left, reason] = r.pick([
            ["from the coast to a hut at 4,000 m", "in the mountains", "the old distance to the Earth", "The clock is now 4 km farther from the center of the Earth, and there the Earth pulls a little less"],
            ["from Norway to a town on the equator", "at the equator", "the old distance to the center of the Earth", "The Earth is a little thicker around the equator, so the clock is now farther from its center. The ground there also moves in a much wider circle every day, and that takes away a bit more of the weight"],
            ["from the Earth to a station on the Moon", "on the Moon", "the Earth itself, whose pull is a part of the clock", "On the Moon it is the Moon that pulls, with only about a sixth of the strength"],
          ] as const);
          return {
            question: `A pendulum clock is carried ${from}. There it runs slow, though nothing in it has broken. Do the laws of nature depend on the place after all?`,
            right: ["No. The pull on the pendulum is weaker there", `Something that matters was left behind: ${left}. ${reason}. The surroundings differ, not the laws.`],
            wrong: [[`Yes. The laws ${to} are a little different`, "The same laws even predict by how much the clock runs slow. What changed is the pull that goes into them.", "feel-the-move"], ["No. So the clock must have been damaged on the way", "It is quite healthy. Carry it back, and it is right again. Not every change is without effect: this one also changed the pull.", "all-is-relative"]],
            solution: ["A symmetry of place says: move everything that matters, and the result is the same.", "For a pendulum the Earth matters, for its pull brings the swing back.", `The clock was moved and the Earth was not. ${reason}.`, "A weaker pull means slower swings, by the same laws as before."],
            sense: `${to === "on the Moon" ? "There the clock needs about two and a half hours for what it calls one hour." : "It is a matter of one to three minutes in a day."} Move the clock and the whole Earth together, and the clock would not notice a thing.`,
            because: "A clock with a spring instead of a pendulum, carried the same way, keeps its time. If the laws themselves were different there, it would go wrong as well.",
          };
        },
        (r) => {
          const [story, v, a, on, back] = r.pick([["A ball flies straight up", r.pick([4, 6, 8, 12]), g, "up", "down"], ["A car rolls forward and brakes", r.pick([10, 15, 20, 25]), r.pick([2, 3, 4]), "forward", "backward"], ["A train pulls in forward and slows down", r.pick([8, 12, 16]), r.pick([0.5, 0.8]), "forward", "backward"]] as const);
          return {
            question: `${story}. At one moment it moves at ${v} m/s and loses ${a} m/s every second. You run the film of it backward. What do you see at that same moment?`,
            right: [`It moves ${back} at ${v} m/s, and its acceleration points ${back}`, "The velocity turns around and the acceleration does not. So the same force fits both films."],
            wrong: [[`It moves ${back} at ${v} m/s, and its acceleration points ${on}`, "In the backward film the velocities turn around, and their order in time turns around too. In the acceleration these two swaps cancel.", "one-flip-of-two"], [`It moves ${on} at ${v} m/s and gains ${a} m/s every second`, `Running a film backward turns the motion itself around, so it has to move ${back}. You turned only the gaining and losing.`, "one-flip-of-two"]],
            solution: [`In the real film the velocity is ${v} m/s ${on}, and it shrinks. So the acceleration points ${back}.`, `Backward, the pictures come in the opposite order. What moved ${on} now moves ${back} at ${v} m/s.`, `A moment later in this film it is faster, since a moment earlier in the real one it was. It gains speed ${back}.`, `Gaining speed ${back} means an acceleration that points ${back}. It has not changed.`],
            sense: story.startsWith("A ball") ? "A falling ball looks just like this. Nobody could tell the backward film from a real one." : "It looks like something that sets off backward with the same steady push. That can really happen.",
            because: `Take two moments a tenth of a second apart: +${v} and then +${num(v - a / 10, 4)}. Backward they come as −${num(v - a / 10, 4)} and then −${v}. The change is −${num(a / 10)} both times.`,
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
            question: `Three closed rooms float far from any planet. Room A glides at a steady ${num(v)} km/s. Room B gets ${a} m/s faster every second. Room C was turned upside down ${t} minutes ago and has been at rest since. In which rooms can the people inside find out what is going on?`,
            right: ["Only in room B", "Its velocity changes. Loose things are left behind and seem to fall to the rear wall."],
            wrong: [["In A and in B, because both of them move", "Room A moves, but nothing in it changes its velocity. The people there see the same as if they were at rest.", "feel-the-move"], ["In none of them, because all motion is relative", "Steady motion is relative. Getting faster is not: in room B a pen that you let go drifts to the rear wall.", "all-is-relative"]],
            solution: [`Room A: all things share the ${num(v)} km/s. No velocity changes, and nothing shows.`, "Room C: it faces another way now. The laws know no special direction, so nothing shows.", `Room B: a pen that you let go keeps its velocity, while the room gets ${a} m/s faster every second. The pen seems to fall at ${a} m/s² toward the rear.`, "So only the people in room B can tell."],
            sense: `In room B you could stand on the rear wall, with about ${num(round((a / 9.8) * 100, 1))}% of your usual weight.`,
            because: "Take away the same steady velocity from everything in A, and it is a room at rest. For B no steady velocity will do, for a moment later it is wrong again.",
          };
        },
      ],
      3: [
        (r) => {
          const [place, sees] = r.pick([["at the South Pole", "goes around once a day"], ["in Paris", "goes around once in about 32 hours"], ["in Oslo", "goes around once in about 28 hours"]] as const);
          return {
            question: `A laboratory ${place} has no windows. Could the people in it find out that the Earth turns?`,
            right: ["Yes. A long pendulum would slowly turn its line of swing", `Here this line ${sees}. Turning is no symmetry of the laws. The pendulum keeps its direction as well as it can, and the floor turns away under it.`],
            wrong: [["No. All motion is relative, so nobody can say who turns", "That holds for steady motion in a straight line. In a turn the velocity changes all the time, and this leaves a trace.", "all-is-relative"], ["Yes. The Earth races around the Sun at 30 km/s, and speed can be felt", "Speed alone leaves no trace at all. Only the turning of the Earth can be found from inside.", "feel-the-move"]],
            solution: ["The laboratory does not glide. It goes around with the Earth, so it is a very slow turntable.", "On a turntable a thing that swings freely does not turn along.", `So the line of the swing seems to turn slowly: here it ${sees}.`, "Léon Foucault hung such a pendulum 67 m long in Paris in 1851, and people came to see the Earth turn."],
            sense: "The effect is weak because one turn a day is slow. Along with it, storms curl and winds curve aside.",
            because: "Imagine the pendulum hung exactly above the pole. Seen from the stars its swing keeps one direction, and a floor that goes around under it once a day would have to notice.",
          };
        },
        (r) => {
          const [thing, way] = r.pick([["An electron", "against the clock"], ["A proton", "with the clock"], ["An electron", "with the clock"], ["A proton", "against the clock"]] as const);
          return {
            question: `${thing} flies in a circle, ${way}, between two coils that carry a steady current. At one moment you turn its velocity around, as in a film run backward. Does it now go back along its old circle?`,
            right: ["Only if the current is turned around too", "The magnetic push depends on the velocity and on the field. In the backward film the charges in the coils run backward as well."],
            wrong: [["Yes, for the laws run both ways in time", "They do, but only when everything runs backward. The current in the coils is a motion too, and you left it as it was.", "one-flip-of-two"], ["No, magnetism is a force with an arrow of time", "Turn around the coil current along with the particle, and it does run its path back. The law has no arrow.", "laws-have-arrow"]],
            solution: ["The push on a moving charge is q v × B. If only v turns around, the push turns around too.", "The particle would then bend to the other side and start a new circle beside the old one.", "In a real backward film the charges in the coils go backward as well, so B turns around.", "Two swaps, v and B, cancel in the push. It points as before, and the old path is run backward."],
            sense: "Running it backward means all of it, down to the last electron in the wire.",
            because: "On the old circle the push points to its center. To run it backward the push must still point there, and with v turned around this works only if B turns around as well.",
          };
        },
        (r) => {
          const share = r.pick(["half", "a third", "three quarters", "nine tenths"]), who = r.pick(PEOPLE);
          return {
            question: `${who} glides past the Earth at ${share} of the speed of light, and measures in the spaceship how fast the light of a lamp runs from the back wall to the front. What does ${who} find?`,
            right: ["The usual speed of light, as in any room at rest", "Gliding is a symmetry of all laws, and the law of light belongs to them. Otherwise light would betray the speed of the ship."],
            wrong: [["Less, because the front wall runs away from the light", "Seen from the Earth the wall does run away. But the clocks and rulers of the ship differ too, by just as much as is needed.", "feel-the-move"], ["More, because the ship's speed is added to it", "Then a flash of light would tell you inside how fast you glide. No such experiment has ever worked.", "feel-the-move"]],
            solution: ["The ship glides steadily and straight, so no experiment inside can show that it moves.", "To measure light inside is one such experiment.", "So the result must be the same as at rest: about 300,000 km/s.", "For this to work out, clocks and lengths must change with motion. That is what Einstein found."],
            sense: "The Earth itself glides around the Sun at 30 km/s, and light is equally fast in June and in December.",
            because: `If ${who} found another number, the difference would tell the speed of the ship without a look outside, and one state of rest would be special.`,
          };
        },
        (r) => {
          const [rule, tells, other] = r.pick([
            ["springs get a little weaker the faster they move through space", "how fast the train is going", "where the train is"],
            ["two magnets pull a little harder when they lie from north to south than from east to west", "which way the train is heading", "how fast the train is going"],
            ["a candle burns a little faster for every kilometer closer to one certain star", "where the train is", "which way the train is heading"],
          ] as const);
          return {
            question: `Imagine a world with a strange law: ${rule}. ${r.pick(PEOPLE)} sits in a closed, smoothly gliding train in that world, with some very good instruments. What could be found out inside?`,
            right: [`${capital(tells)}`, "The strange law makes this one thing matter, and what matters can be measured from inside."],
            wrong: [["Nothing. From inside nobody can find out such things, whatever the laws are", "That we cannot is a property of our laws, found by experiment. With other laws it would be different.", "all-is-relative"], [`${capital(other)}`, "The strange law does not mention it. So it makes no difference to any experiment.", "wrong-partner"]],
            solution: ["In our world nobody inside could find out place, heading or steady speed, because no law depends on them.", `In that world one law does: ${rule}.`, `Measure it carefully, and you can work out from the result ${tells}.`, "So a symmetry is no matter of logic. It is a fact about the laws that has to be tested."],
            sense: "People have looked for such effects with the finest clocks and scales, and found none so far.",
            because: "A thing that changes the result of an experiment can be read off from the result. That is what an instrument is.",
          };
        },
      ],
    })),
  },
  {
    id: "size-ruler", name: "Size is not free",
    spot: "Something is made larger or smaller in the same shape and material, or a length is given in atoms or waves instead of meters.",
    teach: [
      "Take sugar cubes. One cube stands on one square. Now build a cube that is 2 along every edge. You need 8 of them, and it stands on 4 squares. With 3 along the edge you need 27, on 9 squares. With 10 it is 1,000 on 100. So the weight runs away from the ground it stands on, and each square has to carry 2, 3 or 10 times as much.",
      "That is all there is to it. Something with a length grows once with the size. Skin, paint and the slice through a bone are areas, so they grow twice. Weight, food and the number of atoms go with the volume and grow three times.",
      "Now you see why nature notices the size. A stone holds a certain load on each square, and it does not ask how large the building is. If you make everything ten times as large, each square carries ten times the load, and some day it breaks.",
      "Why does each square hold a fixed load? Because it is a fixed number of atoms, and atoms come in one size only. That makes them a ruler that everybody in the universe owns. A length told as \"eight waves of hydrogen\" needs no meter.",
    ],
    see: {
      demo: { plot: "scaling" },
      guess: "Set the size to 3. How many times as heavy is the animal, and how many times as strong is a bone? Then guess how much thicker the legs must be to be as safe as before: 3 times, or more?",
      saw: "At 3 times the size it weighs 27 times as much, and the bone holds 9 times as much. Each piece of bone carries 3 times the load. The legs must be 5.2 times as thick, not 3 times, because 5.2 × 5.2 gives the 27.",
    },
    plan: [
      "Find how many times larger every length becomes. Call it n.",
      "Ask of each thing: is it a length, an area or a volume? That gives n, n² or n³.",
      "For a load on each square, divide: n³ by n² leaves n.",
      "If the masses are given instead, go back: n is the cube root of their ratio.",
      "Check with sugar cubes, for n = 2.",
    ],
    say: {
      ask: "In films an ant grows to the size of a car. Why could it not even stand?",
      points: ["Its weight goes with the volume", "The strength of its legs goes with the area of a slice", "So each piece of leg carries a load that grows with the size", "It cannot be fixed by scaling, because the atoms do not grow along"],
      model: "Say it becomes a thousand times as long. Then it has a thousand million times the weight, but its legs are only a million times as strong, because strength goes with the slice through the leg. Each piece of leg has to carry a thousand times the load it was made for. It would break down at once. To carry that weight, the legs would have to be far thicker for their length, and then it would no longer look like an ant.",
    },
    step: "Size matters",
    make: (r, level): Made | null => {
      if (level === 1) return r.chance(0.4) ? inWaves(r) : grown(r);
      if (level === 2) return (r.chance(0.5) ? jellyCube : thickerLegs)(r);
      return twoAnimals(r);
    },
  },
  {
    id: "symmetry-gives", name: "Every symmetry keeps a quantity", concept: true,
    spot: "Energy, momentum or angular momentum is conserved, or not, and the question is why. Or a law has a calendar in it.",
    teach: [
      "Think of a large, perfectly level sheet of ice. Push a puck along by hand, slowly, to any other place. It costs you nothing, because every place is as good as every other. Now ask: is there a force on the puck that wants to move it somewhere? There cannot be one, or your slow push would have cost or gained energy. No special place, no force, and so its momentum stays as it is.",
      "Put a dent in the ice, and it is over. Now one place is special. The puck speeds up toward it, and its momentum changes. So a special place and a lost momentum are the same thing seen from two sides.",
      "Two things that pull on each other count as one here. Shift both together, and nothing changes. So the two pulls must do no work together, and that forces them to be equal and opposite. What one gains, the other loses.",
      "Turn instead of shifting, and the same words give angular momentum. Wait instead of turning, and they give energy. In each case you make a change that nature ignores, and in return she keeps one number fixed for you.",
    ],
    see: {
      demo: { module: "collision", params: { mass1: 2, mass2: 1, bounciness: 1, velocity1: 3, velocity2: 0 }, sliders: ["bounciness", "velocity1", "velocity2"] },
      guess: "The carts push each other only by their distance, and no place on the track is special. Which number must then stay the same through the crash, whatever the bounciness: the total momentum or the movement energy? Try bounciness 1, then 0.5, then 0, and read both.",
      saw: "The total momentum is 6 kg·m/s before and after, every time. The movement energy is 9 J before. Afterward it is 9, 6.75 or 6 J. What is missing has gone into the jiggling of the atoms. The symmetry of place keeps the momentum. The energy is kept as well, but only if you count it in all its forms.",
    },
    plan: [
      "Ask what can be changed without any effect: shift everything, turn everything, or wait.",
      "Shift gives momentum, turn gives angular momentum, waiting gives energy.",
      "If something outside is not changed along, such as a wall, the Sun or the ground, that symmetry may be broken for the part you look at.",
      "In numbers: change of stored energy for a small shift is force times step, for a small turn twist times angle.",
    ],
    say: {
      ask: "Why should momentum have anything to do with the fact that no place is special?",
      points: ["Shift two things together, and their distance stays the same", "So the stored energy stays the same and the forces do no work in all", "Then the two forces are equal and opposite", "What one gains in momentum the other loses"],
      model: "Take two things that pull on each other, and move both a little to the side. Their distance is the same, so nothing in their energy has changed. That is what it means that no place is special. But if they pulled with different strength, the shift would have cost or given work. So the pulls are equal and opposite. A pull is momentum per second, so what one gains, the other loses, and the total stays.",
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
    spot: "A mirror stands beside an experiment, a spin arrow or a magnetic field is to be reflected, or somebody uses the wrong hand.",
    teach: [
      "Stand in front of a bathroom mirror and point at it. Your image points back at you. Point to the side, and the image points to the same side. So for anything that really goes somewhere, only the direction straight into the glass is reversed. All else stays.",
      "Now move your finger around in a circle on the glass, like the hand of a clock. The finger of the image touches yours all the time, so it goes around the same way. But what we call the arrow of this turning is a rule about right hands: it points straight at the glass. A pencil in its place would be reversed. This arrow is not, because the turning is not.",
      "Then draw the circle in the air above a table that stands against the mirror, as if stirring soup. In the image the far side becomes the near side, and the soup goes around the other way. Now the arrow, which points up along the glass, has to be reversed.",
      "So there are two kinds of arrows with opposite rules. A magnetic field belongs to the second kind, for it comes from charges that go around. And whenever a hand is used twice on the way to something you can see, it does not matter which hand it was.",
    ],
    plan: [
      "Which direction points straight into the glass? Only this one is swapped.",
      "Does the arrow stand for a real push or motion, or for a turning?",
      "A push or motion is reversed only if it points at the glass.",
      "A turning, spin, twist or magnetic field is reversed only if its arrow lies along the glass.",
      "With hand rules, count the hands. Two left ones are as good as two right ones.",
    ],
    say: {
      ask: "Your friend says: \"Magnetism has a right-hand rule. So nature does know right from left.\" What do you answer?",
      points: ["The arrow B is something we draw, with a hand that we chose", "To see an effect you need a second hand rule, for the push on a moving charge", "With the left hand both times the push is the same", "So no magnetic experiment can tell left from right"],
      model: "The arrow of a magnetic field is our own invention. We curl a hand along the current and call the thumb B. But nobody ever sees B. What you see is a push on a moving charge, and to find it you use the hand a second time. Take the left hand both times, and the two mistakes cancel. The push is the same. So the rule is about our bookkeeping, not about nature.",
    },
    step: "Two kinds of arrows",
    before: { lesson: "vectors", what: "the cross product, and how the right hand gives a turning an arrow" },
    make: (r, level) => (level === 1 ? oneArrow(r) : level === 2 ? (r.chance(0.2) ? oneArrow(r, 2) : handsAndScrews(r, 2)) : r.chance(0.45) ? chargeInMirror(r) : handsAndScrews(r, 3)),
  },
  {
    id: "parity-sign", name: "Parity: plus or minus", concept: true,
    spot: "A wave or a group of particles gets a plus or a minus from the mirror, or a decay is allowed or forbidden because of it.",
    teach: [
      "Fold a sheet of paper in the middle and draw a hill on it, half on each side. In the mirror the hill looks the same. Now draw a hill on the right and an equal valley on the left. In the mirror the valley is on the right and the hill on the left: every height has become its opposite. These two are the clean cases. We call the first one plus and the second one minus.",
      "Do it twice, and you are back where you began. So the factor, taken twice, must give 1, and only +1 and −1 can do that.",
      "Now several particles. The mirror reflects them all at once, and each one puts in its own sign. So the signs are multiplied. It is like a light switch: only whether the number of minus signs is even or odd counts. Two pions give plus, three give minus.",
      "If a force does not know left from right, it cannot make the one kind out of the other. So the sign must be the same before and after. When a sign does change, the force that did it knows left from right.",
    ],
    see: {
      demo: { plot: "evenkeep" },
      guess: "Here a particle has two homes, one the mirror image of the other. It starts in the even state, at home in both alike. With lopsidedness 0 the law is the same for both. Will the particle stay even? Then set the lopsidedness to 1 and guess again.",
      saw: "With 0 the line stays at 1 for all time. A law that treats both sides alike can never spoil an even state. With 1 the particle leaves it again and again, and now and then the chance of still being even is only 50%. A sign that changes is the mark of a lopsided law.",
    },
    plan: [
      "Write down the sign of every part, and a further −1 for each unit of L if they circle each other.",
      "Multiply them. Count the minus signs: even gives plus, odd gives minus.",
      "Compare before and after.",
      "Same sign: every force may do it. Another sign: only the weak force can.",
    ],
    say: {
      ask: "Why did two pions here and three pions there shake up all of physics?",
      points: ["A pion has the sign minus, so two give plus and three give minus", "A particle has one sign, and the known forces keep it", "But mass and lifetime said that it is one particle", "So the force behind these decays does not keep the sign: it knows left from right"],
      model: "The mirror gives each pion a minus, and signs are multiplied. So two pions are plus and three are minus. If every force respected the mirror, one particle could not do both. But the two decays came from things with the same mass and the same lifetime. So it was one particle after all, and the rule had to go. The weak force does not respect the mirror, and nobody had ever checked it.",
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
    spot: "Two sides, two counts or two nearly equal things are to be compared: how many times as many, or by how many percent.",
    teach: [
      "A friend says that a coin is crooked. Your first question is: how crooked? 52 heads in 100 tosses, or 90? A broken symmetry is worth little as a word. It becomes physics when you can say how much, and compare it with what chance would do.",
      "There are two ways to say it. If the two sides are far apart, divide: 130 on one side and 70 on the other is 1.86 times as many. If they are nearly equal, look only at the difference and compare it with the whole: 939.57 and 938.27 differ by 1.30, which is 0.14%.",
      "In Wu's experiment two things decide how lopsided it is. The electrons must be fast, for only fast ones are nearly all left-handed. And the nuclei must be lined up. If half of them point the wrong way, one half hides what the other shows. So the effect is speed times line-up. Along the spin arrow the count is 1 minus that, against it 1 plus that.",
      "Then ask about chance. Of 10,000 counts split between two equal counters, a difference of 100 is quite usual, because 100 is the root of 10,000. A difference of 1,000 is not.",
    ],
    see: {
      demo: { plot: "mirrortest" },
      guess: "At a line-up of 0% both curves are flat. Set it to 50%. How many times as many electrons go against the arrow as along it? Then guess for 100%: twice that number, or more?",
      saw: "At 50% it is 0.7 along and 1.3 against, so 1.86 times. At 100% it is 0.4 and 1.6, so 4 times. The two counts change evenly with the line-up, but their ratio does not, because one goes up while the other goes down. At 90° nothing changes at all.",
    },
    plan: [
      "Find the two numbers that are to be compared.",
      "What stands after \"than\" or \"as\" goes below the line.",
      "For \"how many times\", divide the wholes. For \"how many percent more\", divide the difference.",
      "For Wu's counts: 1 minus speed × line-up along the arrow, 1 plus it on the other side.",
      "Ask whether chance alone could do it: the square root of the count.",
    ],
    say: {
      ask: "Why was it not enough for Wu to find that some electrons go down and some go up?",
      points: ["The mirror asks for equal numbers, not for no electrons", "So the two directions have to be counted and compared", "Chance always makes a small difference, about the root of the count", "The difference she saw was far larger, and it went away with the line-up"],
      model: "Some always go up and some down, in a mirror-true world too. What the mirror asks for is that both are equally many. So she had to count both and compare, and the difference had to be far larger than chance makes it, which is about the root of the count. It was. And when the crystal warmed up and the nuclei lost their direction, the difference faded away. So it really came from the spin.",
    },
    step: "How strong is the preference?",
    before: { lesson: "probability", what: "how large a difference chance alone makes in many counts" },
    make: (r, level) => (level === 1 ? (r.chance(0.6) ? percentApart : countsCompared) : level === 2 ? wuForward : lopsidedStretch)(r),
  },
  {
    id: "double-mirror", name: "The mirror and antimatter", concept: true,
    spot: "The weak force meets a mirror or antimatter, someone tries to explain left and right by radio, or a copy of a decay experiment is built.",
    teach: [
      "Think of the lamp in a staircase that has a switch upstairs and another one downstairs. Flip either of them, and the light changes. Flip both, and it is as it was. The weak force has two such switches. One is called mirror, the other antimatter.",
      "Ordinary cobalt sends its electrons mostly against the spin arrow. Flip the first switch and look at it in a mirror: there they go along the arrow. Flip the second one instead and take anti-cobalt: its positrons go along the arrow too. Flip both, and they go against it again.",
      "So the weak force can tell a hand, and it can tell matter from antimatter, but it nearly cannot tell the two together from none at all. That is why it helps you to explain \"right\" to a stranger only if you know that the stranger is made of matter.",
      "The lamp has a tiny flaw. In the decays of K mesons, both switches together do not bring back exactly the same light. A third switch, the film run backward, has just the same flaw. All three at once are exact, as far as anyone knows.",
    ],
    see: {
      demo: { plot: "mirrortest" },
      guess: "Set the line-up to 60%. One curve is our world, the other its mirror image. A friend measures only the angles, and gets exactly the curve of the mirror image, with a real experiment and no mirror. How can that be?",
      saw: "Along the arrow our world gives 0.64, the mirror image 1.36. No cobalt of ours ever gives 1.36. But anti-cobalt does. So the friend's nuclei are antimatter. The curve of the mirror image is real, in a world of the other kind.",
    },
    plan: [
      "Ask whether the weak force is in it. If not, neither the mirror nor antimatter changes anything.",
      "Start with what is known: matter sends electrons against the spin arrow, and neutrinos are left-handed.",
      "Count the swaps: mirror, antimatter. One turns the preference around, two bring it back.",
      "For the last bit of doubt remember the small crack from 1964.",
    ],
    say: {
      ask: "Why can you explain \"right\" by radio, but only if the other one is made of matter?",
      points: ["Only the weak force knows left from right", "In Wu's experiment most electrons leave on one side of the turning", "Antimatter does it the other way around", "So a friend of antimatter would learn the opposite hand without noticing"],
      model: "Only one force of nature tells left from right, the weak one. So I ask my friend to line up cobalt nuclei and see on which side most of the electrons leave. From there the nuclei turn with the clock, and then right is explained. But anti-cobalt sends its positrons to the other side. If my friend is made of antimatter, everything is done correctly and still comes out the wrong way around.",
    },
    step: "Antimatter turns it around",
    make: (r, level) => (level === 1 ? bothMirrors(r, 1) : level === 2 ? (r.chance(0.7) ? wuWorlds(r) : bothMirrors(r, 2)) : r.chance(0.4) ? swapChain(r) : bothMirrors(r, 3)),
  },
  {
    id: "law-or-result", name: "Even law, uneven result", concept: true,
    spot: "Something in the world is lopsided, one-handed or runs only one way in time, and the question is whether the laws of nature are to blame.",
    teach: [
      "Toss one coin. It shows heads. The coin is fair, and still the result is not half and half. It cannot be: a coin has to show something. So a perfectly even law can give an uneven result, every single time.",
      "Now let the first toss be copied. Everybody who comes later lays down a coin the same way as the one before. After a while there are a million heads and no tails, and a visitor would swear that nature prefers heads. Yet there was only one toss. That is how it may have gone with the left-handed parts of life.",
      "Time is a case of the same kind. Each bump between two atoms could run either way. But of all the ways in which 10²⁵ atoms can lie about, nearly all look like a broken egg. A whole one is a rare pattern, and chance never finds the way back to it.",
      "So when you see something lopsided, look for three things before you accuse the law: did it have to come out some way, was one choice copied, or is something around it lopsided already?",
    ],
    see: {
      demo: { plot: "tosses" },
      guess: "Think of 10 grains of iron, each of which ends up pointing left or right with the same chance. Set 10 tries and a chance of 0.5. The hill has the same shape on both sides: the law is even. How often do you think the result is even too, 5 and 5? Read the height at 5.",
      saw: "Only about 0.25. In three out of four tries the result is lopsided, though the law is perfectly even. With 60 tries exactly 30 comes only about once in ten. At the far ends, all to one side, the chance is hardly to be seen: about one in a thousand for each side with 10.",
    },
    plan: [
      "Did it have to come out some way or other? Then one result says nothing.",
      "Is each case a fresh start, or a copy of an earlier one?",
      "Is something in the surroundings lopsided already, such as the turning Earth?",
      "How many parts take part? One or two run both ways in time, a crowd does not.",
      "Only if every fresh start in even surroundings comes out the same way, the law itself is lopsided.",
    ],
    say: {
      ask: "If all laws run both ways in time, why do we grow older and never younger?",
      points: ["Each single collision of atoms could run either way", "Our bodies consist of a huge number of atoms", "To run backward, all of them would need just the right motion at once", "That is not forbidden, only unbelievably unlikely"],
      model: "Look at two atoms that bump into each other, and you cannot tell whether the film runs forward or backward. But I am made of an enormous number of atoms. For me to grow younger, all of them would have to do exactly the right thing at the same moment. No law forbids it. There are only so many more ways to be worn out than to be new that chance always leads to the first kind.",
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
      solution: ["Ask of each change: does it touch the distances or the changes of velocity inside the room?", "A new place: no. Empty space is alike everywhere, so nothing comes out differently.", "A steady 1,000 km/s: no. Everything inside shares it, and no velocity changes.", "A turn once a minute: yes. Every part of the room is bent around all the time, and a loose thing is not. So loose things drift to the walls.", "Only the turning can be found out from inside."],
      sense: "With a wall 5 m from the middle, a turn in 60 seconds gives v² / r = 0.055 m/s². That is about 1/180 of your usual weight, little, but easy to measure.",
    },
    // In 1972 the space probe Pioneer 10 left with a metal plate.
    "1rkwaxw": {
      idea: "size-ruler", level: 1,
      typed: [
        { value: 21.1, why: "That is one wave. The number beside the woman says that there are 8 of them.", mistake: "stopped-early", work: ["1 wave = 21.1 cm"] },
        { value: 29.1, why: "You added a count to a length. The 8 says how many times the 21.1 cm are taken.", mistake: "added-not-multiplied", work: ["8 + 21.1 = 29.1"] },
        { value: 2.6375, why: "You divided the wave into 8 parts. But the woman is 8 waves tall, not an eighth of one.", mistake: "wrong-base", work: ["21.1 / 8 = 2.64 cm"] },
      ],
      solution: ["Strangers do not know the meter. But hydrogen is the same everywhere, and its radio wave is always 21.1 cm long.", "The number 8 counts these waves. Laid end to end they reach from her feet to the top of her head.", "8 × 21.1 = 168.8 cm."],
      sense: "1.69 m is a usual height for a person. If size were a symmetry, atoms could come in any size, and there would be no such ruler.",
    },
    // Why does a film of a breaking egg look wrong when run backward?
    "15zoyxy": {
      idea: "law-or-result", level: 1, options: [{ mistake: "laws-have-arrow" }, null, { mistake: "laws-have-arrow" }],
      solution: ["Look at one single step: two atoms bump and part. Run backward, they bump and part. That is just as possible.", "Gravity is fine as well. A ball that goes up and a ball that comes down are each other's backward film.", "So nothing in the laws forbids the backward egg.", "But an egg has about 10²⁵ atoms, and all of them would need just the right motion at one moment.", "That is possible and so unlikely that it never happens. The odds give time its direction."],
      sense: "With two carts and a perfect bounce the backward film is real. You can try it in the experiment of this lesson.",
    },
    // Energy is conserved. Which fact about the laws does that go with?
    "1gnk9ef": {
      idea: "symmetry-gives", level: 1, options: [{ mistake: "wrong-partner" }, { mistake: "wrong-partner" }, null],
      solution: ["Ask how you could cheat, if one of these facts were not true.", "If the laws changed with the day, you could lift water on a day when it is light and let it down on a day when it is heavy. You would gain energy.", "So the energy is safe only if the laws are the same at all times.", "The same everywhere goes with momentum, and the same in every direction goes with angular momentum."],
      sense: "Energy and time go together: pay today, get back tomorrow. That is a good way to remember it.",
    },
    // Suppose gravity pulled with 9 newtons on each kilogram on Mondays.
    "1v4r7ho": {
      idea: "symmetry-gives", level: 1,
      typed: [
        { value: 5000, why: "That is what the mill gives you on Tuesday. Lifting the water on Monday was not free.", mistake: "one-side-only", work: ["50 × 10 × 10 = 5,000 J"] },
        { value: 4500, why: "That is what you pay on Monday. The gain is what comes back beyond it.", mistake: "one-side-only", work: ["50 × 9 × 10 = 4,500 J"] },
        { value: 50, why: "That is how much stronger the pull on all the water is on Tuesday, in newtons. The water also moves 10 m, and energy is force times distance.", mistake: "stopped-early", work: ["50 × (10 − 9) = 50"] },
        { value: 9500, why: "You added what you paid to what you got. For a gain, take the one from the other.", mistake: "added-not-multiplied", work: ["5,000 + 4,500 = 9,500 J"] },
      ],
      solution: ["Energy for lifting is mass × pull on each kilogram × height.", "On Monday you pay 50 × 9 × 10 = 4,500 J.", "On Tuesday the same water comes down the same 10 m, but it is pulled harder: 50 × 10 × 10 = 5,000 J.", "The gain is 5,000 − 4,500 = 500 J, week after week."],
      sense: "500 J would lift a person by about 70 cm, for nothing. Nobody has ever found such a mill, and that is a test of the laws: they do not change with time.",
    },
    // All known life builds its proteins from left-handed parts.
    "117u3vb": {
      idea: "law-or-result", level: 1, options: [null, { mistake: "result-shows-law" }, { mistake: "result-shows-law" }],
      solution: ["Ask whether all living things are fresh starts or copies.", "They have common ancestors. Each cell hands on its machinery, and this machinery fits only one hand.", "So the whole living world counts as one toss of the coin.", "The electric forces that hold molecules together do not know left from right. A mirror-image creature, with mirror-image food, should live just as well."],
      sense: "In the laboratory, from simple materials, both hands come out in equal amounts. There the coin is tossed afresh for each molecule.",
    },
    // A top spins with its arrow pointing straight up.
    nqjtiu: {
      idea: "mirror-arrows", level: 1, options: [{ mistake: "two-kinds-mixed", work: ["The mirror turns everything upside down.", "So the arrow points down."] }, null, { mistake: "two-kinds-mixed" }],
      solution: ["Forget the arrow at first and look at the turning. Seen from above, the top goes around, say, against the clock.", "The mirror on the floor swaps up and down. It does not swap any of the directions in which the rim moves.", "So the image goes around the same way, seen from above.", "Curl your right hand along with it: the thumb points up, as before."],
      sense: "Try it with a coin that spins on a mirror. Coin and image touch at one point and turn along with each other.",
    },
    // A class agrees to use the left hand in every rule for magnetism.
    "1s1ianf": {
      idea: "mirror-arrows", level: 2, options: [null, { mistake: "one-flip-of-two", work: ["The left hand turns B around.", "So the force is turned around too."] }, { mistake: "one-flip-of-two" }],
      solution: ["Two steps lead from the currents to a push. Each of them uses a hand.", "Step one: from the current to B. With the left hand B points the opposite way.", "Step two: from v and B to the force. With the left hand the result is turned around once more.", "Two turns cancel. Every push, pull and swing comes out as with the right hand."],
      sense: "Only the arrow in between, B, looks different in their books. Nobody has ever seen a B. We only see what it does.",
    },
    // Why were two decays, one into two pions and one into three, such a puzzle?
    tvls3u: {
      idea: "parity-sign", level: 2, options: [{ mistake: "pieces-inside" }, { mistake: "pieces-inside" }, null],
      solution: ["Every pion has the sign minus, and signs are multiplied.", "Two pions: (−1) × (−1) = +1. Three pions: (−1) × (−1) × (−1) = −1.", "One particle has one sign. If a force cannot change it, one particle cannot do both. So there had to be two particles.", "But the mass and the lifetime agreed as closely as anyone could measure. That spoke for one particle.", "The way out: it is one particle, and the weak force does not keep the sign."],
      sense: "Nothing is wrong with a particle that has several ways to break up. The trouble was only the sign.",
    },
    // Half lined up, the count along the arrow is 0.7, and against it 1.3.
    arw03b: {
      idea: "how-lopsided", level: 1,
      typed: [
        { value: 0.538, why: "You divided the other way around. More electrons fly against the arrow, so the number must be above 1.", mistake: "wrong-base", work: ["0.7 / 1.3 = 0.538"] },
        { value: 1.3, why: "That compares with the average, which is 1. The question compares with the other side, and that has only 0.7.", mistake: "wrong-base", work: ["1.3 / 1 = 1.3"] },
        { value: 0.6, why: "That is the difference. “How many times” asks for a division.", mistake: "wrong-base", work: ["1.3 − 0.7 = 0.6"] },
        { value: 0.857, why: "That is only what comes on top: 0.6 more, for every 0.7. The question is how many times as many there are in all.", mistake: "wrong-base", work: ["0.6 / 0.7 = 0.857"] },
      ],
      solution: ["Against the arrow the count is 1.3, along it 0.7, compared with the average.", "“How many times” means: divide the one by the other.", "1.3 / 0.7 = 1.857, so about 1.86 times as many go against the arrow."],
      sense: "A mirror that holds would give 1. With all nuclei lined up it would be 1.6 / 0.4 = 4.",
    },
    // You talk by radio to someone in a distant galaxy.
    pi8p6: {
      idea: "double-mirror", level: 1, options: [{ mistake: "agreement-as-fact" }, null, { mistake: "agreement-as-fact" }],
      solution: ["The message must point to something that nature itself decides.", "A picture does not. Whether its first dot belongs on the left or on the right is an agreement.", "A compass does not. Which end is called north is an agreement too, and magnetism works the same in the mirror.", "The weak force does. Lined-up cobalt nuclei send most electrons to the side from which they are seen to turn with the clock.", "From “with the clock” your friend can work out “right”."],
      sense: "One doubt is left. If your friend is made of antimatter, the result is the opposite one. The next step of the lesson is about that.",
    },
    // You build an alarm that rings after a million ticks.
    "21i1k5": {
      idea: "double-mirror", level: 3, options: [null, { mistake: "mirror-must-hold", work: ["A mirror copy has the same parts, so it does the same."] }, { mistake: "one-flip-of-two" }],
      solution: ["In the first alarm most electrons fly up into the counter. They fly against the spin arrow, so the arrow points down.", "Mirror image of ordinary matter, with a mirror on the floor: the spin arrow stays down, and the picture shows them flying down to the mirrored counter. Real electrons still go up, so most miss it.", "The same shape in antimatter: the positrons go along the arrow, down, and miss the counter above.", "Both changes at once: the mirrored counter is below, and the positrons fly down. The preference is turned around twice, and the alarm rings on time, apart from the tiny crack of 1964."],
      sense: "It is the same with any other place of the mirror. One swap makes it fail, two make it work again.",
    },
    // A proton has a mass of 938.27 units and a neutron 939.57 units.
    b8wian: {
      idea: "how-lopsided", level: 1,
      typed: [
        { value: 1.3, why: "That is the difference in units. A percentage compares it with the whole mass.", mistake: "stopped-early", work: ["939.57 − 938.27 = 1.30"] },
        { value: 0.001386, why: "That is the share as a plain number. For percent, multiply by 100.", mistake: "stopped-early", work: ["1.30 / 938.27 = 0.001386"] },
        { value: 100.139, why: "That is the whole neutron in percent of the proton. The question is only what it has more.", mistake: "wrong-base", work: ["939.57 / 938.27 × 100 = 100.14"] },
      ],
      solution: ["How much heavier is it? 939.57 − 938.27 = 1.30 units.", "Compared with the proton: 1.30 / 938.27 = 0.001386.", "In percent: 0.001386 × 100 = 0.1386%."],
      sense: "That is like two people of 72 kg who differ by 100 grams. Too close for chance, and still not equal.",
    },
    // A tiny grain of hot iron cools far from any magnet.
    "1dxnaoy": {
      idea: "law-or-result", level: 2, options: [{ mistake: "result-shows-law" }, { mistake: "result-shows-law" }, null],
      solution: ["In iron the little magnets want to point the same way as their neighbors. Which way that is, the law does not say.", "So the grain must end up with some direction, and a tiny chance decides which.", "Cool a thousand grains that lie every which way, and their directions are spread evenly.", "The law is even in all directions, and each single result has only one. That is a broken symmetry."],
      sense: "Ask for the difference to Wu: there every new sample gave the same preference. That is a lopsided law. Here every new grain gives another direction.",
    },
  },
};
