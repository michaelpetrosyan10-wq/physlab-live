/** The coach for "Measuring time and distance". See README.md in the folder above. */
import { area, fromCases, moving, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { an, capital, many, num, PEOPLE, raised, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "grows-evenly", habit: "scaling", name: "Let it grow evenly",
    thinking: "You let one thing grow in step with the other: twice as much of this, twice as much of that. That works for prices and for walking at a steady pace, so it's the first thing everybody tries.",
    why: [
      "Let a marble roll down a tilted book. It creeps at first and races at the end, so it covers more ground in each second than in the one before. That's why twice the time gives you four times the distance, not just twice.",
      "Now shine a flashlight at a wall from 1 m away, and then from 2 m. The bright spot gets twice as wide and also twice as high, so the same light has to cover four times the area, and each bit of wall gets only a quarter of it.",
      "Halving is different again. Fold a sheet of paper three times and you have 8 layers, not 3. In the same way, it takes only three halvings to get down to one eighth, not eight.",
    ],
    fix: "Ask what else changes along the way. If the thing also speeds up, or the light also spreads in a second direction, the factor counts twice. If something keeps halving, count the halvings.",
    always: "If you double one thing, does the other one really just double?",
  },
  {
    id: "square-is-double", habit: "sums", name: "Doubled instead of squaring",
    thinking: `A small raised number looks a lot like "times that number", so 5² turns into 5 × 2, and undoing it turns into taking half. With 2² you even get the right answer, because 2 × 2 is 4 either way.`,
    why: [
      "Think of floor tiles. A square with 3 tiles along each side has 9 tiles, not 6. With 10 along each side it has 100, not 20.",
      "Going back works the same way. If a square floor has 900 tiles, there are 30 along each side, because 30 × 30 = 900. With 450 along each side you'd need more than 200,000 tiles.",
      "Several halvings in a row work like this too. If you halve three times, you divide by 2 × 2 × 2 = 8 and not by 6, so an eighth is left.",
    ],
    fix: `Read 5² as "five fives", and √900 as "which number times itself makes 900?"`,
    always: "Squared means times itself. Check it with 3, which gives 9 and not 6.",
  },
  {
    id: "other-part", habit: "reading", name: "Gave the wrong one of two numbers",
    thinking: "Two numbers belong together here, like what's left and what's gone, or the whole distance and its last stretch. The one you found is real, but it's the partner of the one we were looking for.",
    why: [
      "After two half-lives a quarter of the atoms are left and three quarters are gone. Both are true at the same moment, so only the wording of the question tells you which one to give.",
      "Or take a ball that rolls 1 m in the first second. After three seconds it has gone 9 m in all, but it had already covered 4 of those when the third second began. So in the third second alone it goes 5 m.",
    ],
    fix: "Draw one bar for the whole thing, mark the two parts on it, and point at the one the question asks for.",
    always: "Draw the whole thing as a bar and point at the part you need.",
  },
  {
    id: "heavy-beat", habit: "everyday", name: "Thought the weight makes a difference",
    thinking: "A light thing is easier to get moving, and a heavy one is pulled harder. So it certainly seems as if the weight should have a say in how fast something swings.",
    why: [
      "Both of those are true, and they cancel. If something is twice as heavy, it's pulled twice as hard, but it's also twice as hard to get moving. So it swings exactly as before.",
      "You can try it. Tie a spoon to a string and time ten swings. Then hang three spoons on the same string, and ten swings take just as long. But if you make the string four times as long, each swing takes twice as long.",
    ],
    fix: "Look at the length. Together with gravity, it decides how long a swing takes, and the weight has no say in it.",
    always: "For a pendulum, look at the length and forget the weight.",
  },
  {
    id: "more-means-more", habit: "scaling", name: "Thought more always means more",
    thinking: "Lots of things do grow together, so it's natural to match large with large and long with fast. But here one of the two goes up while the other goes down.",
    why: [
      "Hold a finger close to your nose and blink from one eye to the other. It jumps a lot. Stretch out your arm and it jumps less, so the bigger jump goes with the smaller distance.",
      "Or think of a playground. A swing on long ropes takes its time, and one on short ropes goes back and forth quickly. So a longer pendulum makes a slower clock.",
    ],
    fix: "Before you use a rule, try the two extremes in your head: very near and very far, or very short and very long.",
    always: "Picture an extreme case first. Does the answer go up or down?",
  },
  {
    id: "trusted-one-clock", habit: "limits", name: "Trusted one clock without checking it",
    thinking: "You counted on the clock being right. That's what clocks are for, and in daily life hardly anyone ever checks one.",
    why: [
      "Two things can go wrong. The clock may run unevenly, and you can't tell that by looking at this one clock. Or it runs evenly but didn't start at zero. If a stopwatch already showed 5 minutes when the race began, it gives the wrong time at the end, no matter how well it runs.",
      "That's why we date a rock with two kinds of uranium. It's also why the Earth is no longer our standard clock. Many atomic clocks agreed with each other, and the Earth didn't agree with them.",
    ],
    fix: "Ask two questions about every clock. What did it show at the start? And which other clock, of a different kind, agrees with it?",
    always: "Ask where the clock started and what it was checked against.",
  },
  {
    id: "lost-unit", habit: "units", name: "Lost a unit or a power of ten",
    thinking: "You worked with the right digits, but something next to them got lost, like the milli in mm, a percent sign or a power of ten. That's easy to miss, because the digits themselves look fine.",
    why: [
      "A step of 1 mm and a walk of 1 km have the same digit, but one is a million times as long as the other. When numbers get very large or very small, the digits are the least important part.",
      `Percent means "out of 100". If 2% of the darts hit, that's 2 out of every 100, or 0.02 of them. If you put in a plain 2 instead, the coins would have to cover the whole wall twice.`,
    ],
    fix: "Turn everything into meters, seconds and plain numbers before you calculate. So 0.6 mm becomes 6 × 10⁻⁴ m, and 2% becomes 0.02.",
    always: "First turn everything into meters, seconds and plain numbers.",
  },
  {
    id: "lost-minus", habit: "direction", name: "Dropped a minus sign in an exponent",
    thinking: "You compared the two exponents, which is the right idea. But that small raised minus is easy to overlook, and without it 10⁻¹⁵ looks just like 10¹⁵.",
    why: [
      "Think of the floors of a building. If you start 15 floors below the ground, it's 15 floors up to the street, and then 26 more to get to the 26th. That makes 41 floors, not 11.",
      "Here's one you can check in your head. A millimeter is 10⁻³ m and a kilometer is 10³ m. How many powers of ten lie between them? There are a million millimeters in a kilometer, so it's 6, not 0.",
    ],
    fix: "Draw a line with 10⁰, which is 1, in the middle. Mark both powers on it and count the steps from one to the other.",
    always: "On opposite sides of 1, add the steps. On the same side, subtract them.",
  },
  {
    id: "one-left-out", habit: "part", name: "Left one of the parts out",
    thinking: "More than one thing counts here, and one of them is easy to overlook. It might be the way back of an echo, a factor in front, or a second thing that changes at the same time.",
    why: [
      "Shout at a cliff 340 m away. The sound takes 1 second to get there and another second to come back, so you hear yourself after 2 seconds. If you forgot about the trip back, you'd think the cliff was 680 m away.",
      "It's the same with the shift of a star. In six months the Earth goes from one side of the Sun to the other, and that's twice our distance from the Sun, not once. Nothing in the story points out the second half, so it's easy to miss.",
    ],
    fix: "Make a small sketch of the whole story and mark everything that has a number or a direction. Then check that each of them is in your calculation.",
    always: "Go through the story once more. Is every part of it in my calculation?",
  },
  {
    id: "same-amount", habit: "scaling", name: "Took away the same amount each time",
    thinking: "It seems natural that every step takes away the same amount. So if half goes in the first half-life, the other half should go in the second, and then nothing is left. That's how a candle burns down.",
    why: [
      "Say 1,000 people each flip a coin once a minute, and whoever gets tails goes home. After one minute about 500 are left. Another 500 can't leave in the next minute, because only 500 are still flipping. About 250 of them go.",
      "Atoms do the same. When fewer are left, fewer decay. That's why there's still a little carbon-14 after four or five half-lives.",
    ],
    fix: "Each time, take the fraction of what's still there. Never just subtract the same number twice.",
    always: "Each half-life takes half of what's still there.",
  },
  {
    id: "found-or-true", habit: "viewpoint", name: "Mixed up what's true and what it looks like",
    thinking: "There are two numbers in this story: how things really are, and how they look to someone who's missing a fact. You were thinking about the right thing, but you answered from the other side.",
    why: [
      "Say your kitchen clock is 10 minutes fast and a friend doesn't know it. It's really 8:00, and she reads 8:10. So the time she believes is too late, and the true time is earlier than she thinks. It's one mistake, but it takes opposite words from the two sides.",
      "A crystal that had some lead in it from the start is the same. It's younger than it looks, so the age somebody finds is too old.",
    ],
    fix: `Write two lines, "really" and "what it looks like", and fill in both before you say too large or too small.`,
    always: "Write two lines: how it really is, and how it looks.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "Your number is right, and you do need it along the way. After that much work it feels like the end, but there's still one more step.",
    why: [
      `Say what your number is. "The ball goes 16 times as far" is true, but 16 is a factor and not a distance. "The discs cover 200 cm²" is true, but the question was about one disc.`,
      "Often the unit gives it away. If the question wants meters and you have a plain number, or a number of half-lives, you're not there yet.",
    ],
    fix: "Give your last number a name and a unit, and compare it with the last sentence of the question.",
    always: "Say what your number is, then read the last sentence again.",
  },
  {
    id: "mixed-methods", habit: "names", name: "Mixed up angle and brightness",
    thinking: "You can find the distance to a star from an angle or from its brightness. Both are about distance, so they're easy to mix up, and you used something that belongs to the other one.",
    why: [
      "The triangle needs two views and an angle. It doesn't care how bright anything is, so it works just as well for a black chimney at noon as for a star. The brightness method needs only one view, but you have to know what kind of star it is.",
      "They follow different rules too. When a finger is twice as far away, its jump is half as large. When a lamp is twice as far away, you get a quarter of the light, because light spreads out sideways and also up and down.",
    ],
    fix: "First ask what was measured, an angle or a brightness. Then use only the rule that goes with it.",
    always: "The angle goes with the distance, brightness with the distance squared.",
  },
  {
    id: "just-enlarge", habit: "picture", name: "Thought it only needs enlarging",
    thinking: "A magnifying glass makes small print readable. So it seems that a stronger one, or a better one, should show even smaller things, with no end to it.",
    why: [
      "Zoom into a photo on your phone. At first you see more, but after a while you only get bigger blurs, because there's no finer detail in the picture. It's the same with light. Its waves are about half a thousandth of a millimeter long, and they blur everything much smaller than that before any lens gets to work.",
      "Or feel a key in your pocket with a thick mitten on, and then with your bare fingertip. What helps is a finer finger, not a bigger picture.",
    ],
    fix: "Ask how long the wave is that you're looking with. Only details of about that size or larger can show up.",
    always: "First ask how fine the wave is, then how strong the lens is.",
  },
  {
    id: "strength-not-fineness", habit: "cause", name: "Thought it takes strength",
    thinking: "A stronger beam or a huge machine sounds as if it could force its way to the small thing. Strength helps with anything heavy or tough, so why shouldn't it help here?",
    why: [
      "Small things aren't hard to move. A billion billion lead nuclei weigh about a third of a milligram, and nobody needs a ring 27 km around to push that.",
      "The energy is there for another reason. The shorter a wave is, the more momentum and energy it has. To get a wave as short as a nucleus is wide, you have to give each single particle that much. A thousand weak particles don't help, just as a thousand thick mittens can't feel the shape of a key.",
    ],
    fix: `Read "high energy" as "short waves", and "short waves" as "fine details".`,
    always: "High energy means short waves, and short waves show fine details.",
  },
  {
    id: "upside-down", habit: "sums", name: "Combined the numbers the wrong way",
    thinking: "You had the right numbers, but you multiplied where you should divide, or the other way around, or put them in the wrong places. Once you have all the pieces, it's easy to rush that last choice.",
    why: [
      "Ask what an extreme case would do. Something faster needs less time for the same track, so you have to divide by the speed. If your calculation gives more time for more speed, turn it over.",
      "The units tell you the same thing. If you divide meters by meters per second, you get seconds. If you multiply them, you get something no clock could ever show.",
    ],
    fix: "First say it in words: if there's more of this, is there more or less of that? Then decide whether to multiply or divide.",
    always: "Make one number ten times larger. Does the answer go the right way?",
  },
];

/** "twice", "3 times", "2.5 times". */
const times = (k: number) => (k === 2 ? "twice" : `${num(k)} times`);
/** 10⁻¹⁵, the way the lesson writes it. */
const ten = (n: number) => `10${raised(n)}`;
/** How far something has rolled that starts from rest and covers `first` in the first second. Found by moving it in small steps. */
const rolled = (first: number, t: number) => moving({}, () => [2 * first, 0], (b) => b.t > t - 0.005, 0.01).x;
/** Things that roll or slide from rest: thing, slope, what it covers in the first second in meters, how long such a slope can be, and how short. */
const SLOPES = [
  ["ball", "ramp", [0.1, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5], 14, 1], ["marble", "tilted plank", [0.05, 0.1, 0.15, 0.2, 0.25], 6, 0.6], ["toy car", "tilted board", [0.1, 0.2, 0.3, 0.4], 8, 0.9],
  ["sled", "snowy hill", [0.8, 1, 1.2, 1.5, 1.8, 2], 80, 12], ["soapbox car", "hill road", [0.3, 0.4, 0.5, 0.6, 0.8], 60, 12], ["barrel", "loading ramp", [0.3, 0.4, 0.5, 0.6], 11, 2.5], ["skateboard", "sloping street", [0.2, 0.3, 0.4, 0.5], 30, 7],
] as const;
const NTH = ["", "first", "second", "third", "fourth", "fifth", "sixth", "seventh", "eighth", "ninth"];

/** The share of the atoms that is left after `t`, when the half-life is `T`: many tiny steps, and in each the same small share goes. */
function leftAfter(t: number, T: number): number {
  const steps = 500, h = (Math.LN2 * t) / T / steps;
  let left = 1;
  for (let i = 0; i < steps; i++) left *= (1 - h / 2) / (1 + h / 2);
  return left;
}
/** When only `share` is left, found by letting them decay. */
const timeUntil = (share: number, T: number) => solve((t) => share - leftAfter(t, T), 0, 12 * T);

const ideas: Idea[] = [
  {
    id: "time-squared", name: "Distance grows with the time squared",
    spot: "Something starts from rest and speeds up steadily, like a ball on a ramp or a falling stone. You know how far it gets in one time, and you want another time or distance.",
    teach: [
      "Picture a bus pulling away from a stop. In the first second it moves half a meter, in the next second 1.5 m, then 2.5 m, then 3.5 m. Each second adds one meter more than the second before, because the bus gains the same amount of speed every time.",
      "Now add those up from the start: 0.5, then 2, then 4.5, then 8 m. If you count in half meters, that's 1, 4, 9, 16. Each time you get the number of seconds multiplied by itself.",
      "You can see why with coins. Lay down 1 coin. Put 3 around its corner and you have a square of 4. Put 5 around that and you have a square of 9. Each new border needs two more coins than the last one, 1, 3, 5, 7, and that's just how the distance per second grows. So the total is always a square.",
      "That means one distance is enough to find all the others. Take the distance in the first second and multiply it by the time squared.",
    ],
    see: {
      demo: { module: "motion", params: { velocity: 0, acceleration: 2, time: 5 }, sliders: ["acceleration", "time"] },
      guess: "This car covers 1 m in the first second, and it drives for 5 seconds. How far does it go in the fifth second alone? Make a guess, then read its position at 4 and at 5 seconds.",
      saw: "It's at 16 m after 4 seconds and at 25 m after 5, so in the fifth second alone it goes 9 m, nine times as far as in the first. The gaps between the dots are 1, 3, 5, 7 and 9 m.",
    },
    plan: [
      "Check that it starts from rest and speeds up steadily, because the rule only works then.",
      "Find how many times as long the new time is as the one you know.",
      "Multiply that number by itself. That's how many times as far it goes.",
      "If you know the distance and want the time, go backward: divide the distances, then take the square root.",
      "If you want just one stretch, take the distance at its end minus the distance at its beginning.",
    ],
    say: {
      ask: "A sled goes 1 m in the first second. Why doesn't it go 5 m in five seconds?",
      points: ["Five meters would be right at a steady speed", "But the sled gets faster all the time", "So it goes farther in each second than in the one before", "The total distance grows as the time squared, which makes 25 m"],
      model: "It would go 5 m if every second were like the first one. But the sled keeps getting faster, so in the second second it goes 3 m, then 5, then 7, then 9. If you add those up, it has gone 25 m after five seconds. That's five times five, the time multiplied by itself.",
    },
    step: "Repeat Galileo's experiment",
    make: (r, level): Made | null => {
      const [thing, slope, firsts, longest, shortest] = r.pick(SLOPES), s = r.pick(firsts);
      if (level === 1) {
        const t1 = r.pick([1, 1, 1, 2, 3, 4, 5]), k = t1 === 1 ? r.int(2, 8) : r.pick([2, 3, 4]), t2 = k * t1, d = round(s * t1 * t1, 6), D = round(d * k * k, 6), one = t1 === 1;
        if (D > longest) return null;
        return {
          question: `A ${thing} starts from rest on a ${slope}${one ? ` and covers ${num(d)} m in the first second` : `. After ${t1} seconds it has gone ${num(d)} m`}. How far has it gone after ${t2} seconds?`,
          right: { value: D, why: `${k === 2 ? "Twice" : `${k} times`} the time means ${k} × ${k} = ${k * k} times the distance: ${k * k} × ${num(d)} = ${num(D)} m.` },
          wrong: [
            { value: d * k, why: `You let the distance grow evenly with the time. But the ${thing} keeps getting faster, so it covers more ground in the later seconds than in the first.`, mistake: "grows-evenly", work: [`${k} × ${num(d)} = ${num(d * k)} m`] },
            { value: d * 2 * k, why: `Squared means ${k} × ${k}, not 2 × ${k}.`, mistake: "square-is-double", work: [`2 × ${k} = ${2 * k}`, `${2 * k} × ${num(d)} = ${num(2 * k * d)} m`] },
            { value: k * k, why: `${k * k} is how many times as far it goes. You still have to multiply the ${num(d)} m by it.`, mistake: "stopped-early", work: [`${k} × ${k} = ${k * k}`] },
            { value: D - d, why: `That's only how far it goes once the first ${one ? "second is" : `${t1} seconds are`} over. The ${num(d)} m before that counts too.`, mistake: "other-part", work: [`${num(D)} − ${num(d)} = ${num(D - d)} m`] },
          ],
          typed: { unit: "m", hint: "How many times as long is it now? The distance grows by that number multiplied by itself." },
          solution: [`Compare the times: ${t2} seconds is ${k === 2 ? "twice" : `${k} times`} as long as ${one ? "the first second" : `${t1} seconds`}.`, `From rest, the distance grows as the time squared, so it's ${k} × ${k} = ${k * k} times as large.`, `${k * k} × ${num(d)} m = ${num(D)} m.`],
          sense: `It starts out slowly. In the first ${one ? "second" : `${t1} seconds`} it goes only ${num(d)} m, but in the ${t2 - t1 === 1 ? "next one" : `${t2 - t1} seconds after that`} it goes ${num(D - d)} m.`,
          proof: () => rolled(s, t2),
        };
      }
      if (level === 2) {
        if (r.chance(0.5)) {
          const t = r.int(3, 9), D = round(s * t * t, 6);
          if (D > longest || D < shortest) return null;
          return {
            question: `A ${slope} is ${num(D)} m long. A ${thing} starts from rest at the top and covers ${num(s)} m in the first second. How many seconds does it take to get to the bottom?`,
            right: { value: t, why: `The ${slope} is ${num(D)} / ${num(s)} = ${t * t} times as long as the distance in the first second. Since ${t} × ${t} = ${t * t}, it takes ${t} seconds.` },
            wrong: [
              { value: t * t, why: `You divided the length into pieces of ${num(s)} m, as if every second were like the first. But it keeps getting faster, so it needs far fewer seconds.`, mistake: "grows-evenly", work: [`${num(D)} / ${num(s)} = ${t * t} s`] },
              { value: (t * t) / 2, why: `You took half of ${t * t}. What you need is the number that gives ${t * t} when you multiply it by itself.`, mistake: "square-is-double", work: [`${num(D)} / ${num(s)} = ${t * t}`, `${t * t} / 2 = ${num((t * t) / 2)} s`] },
              { value: Math.sqrt(D), why: `You took the square root of the length itself. First you have to divide by the ${num(s)} m of the first second.`, mistake: "one-left-out", work: [`√${num(D)} = ${num(Math.sqrt(D))} s`] },
            ],
            typed: { unit: "s", hint: `How many times as long as ${num(s)} m is the whole ${slope}? And which number times itself gives that?` },
            solution: [`The ${thing} covers ${num(s)} m in the first second, and the whole ${slope} is ${num(D)} / ${num(s)} = ${t * t} times that.`, "The distance grows as the time squared, so we need the number that gives this factor when it's multiplied by itself.", `${t} × ${t} = ${t * t}, so it takes ${t} seconds.`],
            sense: `At a steady ${num(s)} m per second it would take ${t * t} seconds. It keeps getting faster, so ${t} seconds makes sense.`,
            proof: () => moving({}, () => [2 * s, 0], (b) => b.x >= D, 0.001).t,
          };
        }
          const n = r.int(3, 7), all = round(s * n * n, 6), before = round(s * (n - 1) ** 2, 6), part = round(all - before, 6);
          if (all > longest) return null;
          return {
            question: `A ${thing} starts from rest on a ${slope} and covers ${num(s)} m in the first second. How far does it go during the ${NTH[n]} second alone?`,
            right: { value: part, why: `After ${n} seconds it has gone ${num(all)} m, and after ${n - 1} it had gone ${num(before)} m. The difference is ${num(part)} m.` },
            wrong: [
              { value: all, why: `That's the whole distance from the start to the end of the ${NTH[n]} second. You have to subtract what it had already covered before.`, mistake: "other-part", work: [`${n} × ${n} = ${n * n}`, `${n * n} × ${num(s)} = ${num(all)} m`] },
              { value: s, why: `That would be right if it went the same ${num(s)} m in every second. But it's much faster by now.`, mistake: "grows-evenly", work: [`${num(s)} m in every second`] },
              { value: n * s, why: "You let the distances in the single seconds grow as 1, 2, 3. They grow as 1, 3, 5, because only then do they add up to 1, 4, 9.", mistake: "grows-evenly", work: [`${n} × ${num(s)} = ${num(n * s)} m`] },
              { value: before, why: `That's how far it has gone when the ${NTH[n]} second begins. We want to know how far it goes from there.`, mistake: "other-part", work: [`${n - 1} × ${n - 1} × ${num(s)} = ${num(before)} m`] },
            ],
            typed: { unit: "m", hint: `Where is it at the end of the ${NTH[n]} second, and where was it at the beginning?` },
            solution: [`The ${NTH[n]} second runs from ${many(n - 1, "second")} to ${n} seconds after the start.`, `At the end of it, the ${thing} has gone ${n} × ${n} × ${num(s)} = ${num(all)} m.`, `At the beginning, it had gone ${n - 1} × ${n - 1} × ${num(s)} = ${num(before)} m.`, `So in between it covers ${num(all)} − ${num(before)} = ${num(part)} m.`],
            sense: `That's ${2 * n - 1} times the distance in the first second, which fits the pattern 1, 3, 5, 7 and so on.`,
            proof: () => rolled(s, n) - rolled(s, n - 1),
          };
      }
      if (r.chance(0.5)) {
        const u = r.int(2, 14), m = r.int(2, 5), n = r.not(3, 8, [m]), gap = (2 * m - 1) * u, all = n * n * u, story = r.pick(["A drum beats steadily.", "Water drips steadily from a faucet, and each drip is one beat.", "Somebody counts the time in heartbeats.", "A bell rings in a steady rhythm."]);
        if (all > 1000) return null;
        return {
          question: `${story} A ball starts from rest on a ramp right on a beat. During the ${NTH[m]} beat alone it covers ${gap} cm. How far from the start is it after ${n} beats?`,
          right: { value: all, why: `In each beat the ball covers 1, 3, 5, 7 units. In the ${NTH[m]} one it covers ${2 * m - 1}, so a unit is ${gap} / ${2 * m - 1} = ${u} cm. After ${n} beats it has gone ${n * n} units, or ${num(all)} cm.` },
          wrong: [
            { value: gap * n, why: `You gave every beat the same ${gap} cm. But the ball covers less in the early beats and more in the later ones.`, mistake: "grows-evenly", work: [`${n} × ${gap} = ${num(n * gap)} cm`] },
            { value: (n / m) ** 2 * gap, why: `You used the ${gap} cm as the whole distance after ${m} beats. It's only what the ${NTH[m]} beat adds.`, mistake: "other-part", work: [`${n * n} / ${m * m} × ${gap} = ${num((n / m) ** 2 * gap)} cm`] },
            { value: (2 * n - 1) * u, why: `That's what beat number ${n} adds by itself. All the beats before it count too.`, mistake: "other-part", work: [`${2 * n - 1} × ${u} = ${(2 * n - 1) * u} cm`] },
            { value: u, why: `${u} cm is the distance in the first beat. From there you can get to ${n} beats.`, mistake: "stopped-early", work: [`${gap} / ${2 * m - 1} = ${u} cm`] },
          ],
          typed: { unit: "cm", hint: `From rest, the whole distance grows as 1, 4, 9, 16. How much of that does the ${NTH[m]} beat add?` },
          solution: ["Call the distance in the first beat one unit. After 1, 2, 3, 4 beats the ball has gone 1, 4, 9, 16 units.", `During the ${NTH[m]} beat it goes from ${(m - 1) ** 2} to ${m * m} units, so it covers ${2 * m - 1}.`, `Those ${2 * m - 1} units are ${gap} cm, so one unit is ${gap} / ${2 * m - 1} = ${u} cm.`, `After ${n} beats it has gone ${n} × ${n} = ${n * n} units: ${n * n} × ${u} = ${num(all)} cm.`],
          sense: "Notice that you never had to know how long a beat is. As long as the beats are even, the pattern works, and Galileo relied on that too.",
          proof: () => { const step = rolled(1, m) - rolled(1, m - 1); return (rolled(1, n) / step) * gap; },
        };
      }
        const late = r.int(1, 4), t = late + r.int(1, 4), first = s * t * t, second = round(s * (t - late) ** 2, 6), apart = round(first - second, 6);
        if (first > longest) return null;
        return {
          question: `Two identical ${thing}s start from rest at the same place on a ${slope}, the second one ${many(late, "second")} after the first. Each covers ${num(s)} m in its first second. How far apart are they ${t} seconds after the first one started?`,
          right: { value: apart, why: `The first one has been moving for ${t} seconds, so it's at ${num(first)} m. The second one has had only ${many(t - late, "second")}, so it's at ${num(second)} m. That leaves ${num(apart)} m between them.` },
          wrong: [
            { value: s * late * late, why: "That's the lead when the second one starts. From then on the first one is always faster, so the gap keeps growing.", mistake: "grows-evenly", work: [`${late} × ${late} × ${num(s)} = ${num(s * late * late)} m`, "the gap stays the same"] },
            { value: second, why: "That's how far the second one has gone. We want the gap between the two.", mistake: "other-part", work: [`${t - late} × ${t - late} × ${num(s)} = ${num(second)} m`] },
            { value: first, why: "That's how far the first one has gone. But the second one has been moving too.", mistake: "one-left-out", work: [`${t} × ${t} × ${num(s)} = ${num(first)} m`] },
            { value: s * late, why: `You counted ${num(s)} m for each second of the head start. But the first one is much faster by then, so its lead is worth more.`, mistake: "grows-evenly", work: [`${late} × ${num(s)} = ${num(s * late)} m`] },
          ],
          typed: { unit: "m", hint: "How long has each one been moving? Work out where each of them is at that moment." },
          solution: [`The first one has been moving for ${t} seconds: ${t} × ${t} × ${num(s)} = ${num(first)} m.`, `The second one started ${many(late, "second")} later, so it has had ${many(t - late, "second")}: ${t - late} × ${t - late} × ${num(s)} = ${num(second)} m.`, `So they're ${num(first)} − ${num(second)} = ${num(apart)} m apart.`],
          sense: "At a steady speed the gap would stay the same. Here it grows every second, and it's the same with drops falling from a faucet.",
          proof: () => { let gap = 0; const b = { a: 0, va: 0, c: 0, vc: 0 }, dt = 0.002, steps = Math.round(t / dt), start = Math.round(late / dt); for (let i = 0; i < steps; i++) { b.va += s * dt; b.a += b.va * dt; b.va += s * dt; if (i >= start) { b.vc += s * dt; b.c += b.vc * dt; b.vc += s * dt; } gap = b.a - b.c; } return gap; },
        };
    },
  },
  {
    id: "even-beats", name: "What makes a good clock", concept: true,
    spot: "The question is about a clock itself. Maybe a pendulum runs fast or slow, or you have to tell whether beats are even, or which clock to believe.",
    teach: [
      "You're locked in a room without a window, and you want to boil an egg for five minutes. What could you use as a clock? You could use your breath, a dripping faucet, or a key swinging on a string. All of them do one thing over and over, and that's all a clock is, something that repeats and somebody who counts.",
      "But does your key swing evenly? You can't tell by looking harder at the key. So start counting the drips and the swings together. Say you get 14 drips for every 10 swings, and you get the same an hour later, and again tomorrow. Then two things that have nothing to do with each other are keeping in step, and the simplest explanation is that both are even.",
      "Every clock has been judged this way, all the way up to atomic ones. We trust many clocks that work in different ways and still agree. If one of them falls out of step with the rest, that's the one that wanders.",
      "The key on its string can teach you one more thing. A longer string makes it swing more slowly, and a heavier key changes nothing.",
    ],
    see: {
      demo: { module: "pendulum", params: { length: 1, mass: 1, angle: 10 }, sliders: ["angle", "mass", "length"] },
      guess: "A clockmaker wants every swing to take the same time, even as the swings die down. Read the period at 10°, then let it swing wide, from 80°. Does the wide swing take longer, shorter or just as long?",
      saw: "From 10° one swing there and back takes 2.01 seconds, and from 5° it's practically the same. From 80° it takes 2.28 seconds. So the beats are even only as long as the swings are small, and that's why the pendulum in a clock moves so little.",
    },
    plan: [
      "Ask what repeats in this clock, and what could make one beat longer or shorter than another.",
      "For a pendulum, look at the length. Longer means slower, and the weight doesn't matter.",
      "Ask what the clock showed at the start.",
      "Ask which other clock, one that works in a different way, agrees with it. If one stands alone, that's the one to doubt.",
    ],
    say: {
      ask: "How do we know that an atomic clock is even, if there's no better clock to test it with?",
      points: ["Nobody can prove that a single clock is even", "But you can build many, even of different kinds", "They stay in step with each other", "It would be very odd if they were all uneven in exactly the same way"],
      model: "You can't prove it with one clock alone. But you can build many of them, in different countries and with different atoms, and let them run side by side. They stay in step to within a tiny fraction of a second. If they were uneven, they'd all have to be uneven in exactly the same way, and nobody can think of a reason for that. So what we trust is the agreement.",
    },
    step: "What makes a clock?",
    make: fromCases({
      1: [
        (r) => {
          const what = r.pick(["A grandfather clock", "An old tower clock with a long pendulum", "A kitchen clock with a small pendulum", "A homemade wooden pendulum clock"]), gains = r.chance(0.5), by = r.pick([2, 3, 4, 5, 8]);
          return {
            question: `${what} ${gains ? "gains" : "loses"} ${by} minutes every day. What should you do with the pendulum?`,
            right: [gains ? "Make it a little longer" : "Make it a little shorter", gains ? "The clock runs too fast, so each swing should take more time, and that's what a longer pendulum does." : "The clock runs too slow, so each swing should take less time, and that's what a shorter pendulum does."],
            wrong: [
              [gains ? "Make it a little shorter" : "Make it a little longer", gains ? "That makes each swing even quicker, so the clock would gain even more." : "That makes each swing even slower, so the clock would lose even more.", "more-means-more"],
              [gains ? "Hang a heavier weight on it" : "Hang a lighter weight on it", "The weight makes no difference. Gravity pulls harder on a heavier one, but it's also harder to get moving.", "heavy-beat"],
            ],
            solution: [gains ? "The clock gains time, so it counts too many swings in a day. Each swing has to take longer." : "The clock loses time, so it counts too few swings in a day. Each swing has to be quicker.", "The time of a swing depends on the length. A longer pendulum is slower and a shorter one is quicker, and the weight makes no difference.", `So make the pendulum a little ${gains ? "longer" : "shorter"}.`],
            sense: `A day has 1,440 minutes, so ${by} minutes is a very small part of it, and a small change in length is enough. These clocks have a screw below the weight for exactly that.`,
            because: "On a playground, the swing with long ropes goes slowly and the one with short ropes goes quickly, no matter who sits on it.",
          };
        },
        (r) => {
          const [heavy, light, where] = r.pick([["a grown man", "a small child", "sit on two playground swings with ropes of the same length"], ["a heavy bronze lamp", "a light tin lamp", "hang on chains of the same length in a church"], ["a sack of sand", "a sack of feathers the same size", "hang on ropes of the same length from a beam"], ["an iron ball", "a wooden ball of the same size", "hang on threads of the same length"]] as const);
          return {
            question: `${capital(heavy)} and ${light} ${where}. Both are pulled a little to the side and let go at the same moment. Which one is back first?`,
            right: ["Both are back at about the same time", "The time of a swing depends only on the length, and the lengths are the same."],
            wrong: [["The heavy one, because it's pulled down harder", "It's true that it's pulled harder. But it's also harder to get moving, by the same factor.", "heavy-beat"], ["The light one, because it's easier to move", "It's true that it's easier to move. But it's also pulled less, by the same factor.", "heavy-beat"]],
            solution: ["Gravity pulls harder on the heavy one.", "But the heavy one is also harder to get moving, by exactly the same factor, so the two effects cancel.", "All that's left is the length. It's the same for both, so they swing together."],
            sense: "Galileo wrote that he hung a lead ball and a cork ball on two equal threads, and that they stayed in step for a hundred swings.",
            because: "Imagine several copies of the light one side by side, together as heavy as the heavy one. They'd all swing in step, so joining them into one heavy thing would change nothing.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), [good, bad, why] = r.pick([
            ["A stone on a string, swinging a little to and fro", "A candle that flickers in the wind", "A candle burns faster in the wind and slower in still air, so equal lengths don't mean equal times."],
            ["Water dripping from a barrel that is always kept full", "Water running out of a barrel that slowly gets empty", "The less water is left, the more slowly it runs out. So the last cup takes much longer than the first."],
            ["Sand running through the same glass, over and over", "Footsteps on a walk around the island", "Nobody walks evenly for hours, uphill and downhill, fresh and tired."],
          ] as const);
          return {
            question: `${who} is stranded on an island without a watch and needs a clock. Which of these works best?`,
            right: [good, "It does the same thing over and over, and each beat lasts as long as the one before."],
            wrong: [[bad, why, "trusted-one-clock"], ["Counting to sixty in your head, over and over", "People count faster when they're excited and slower when they're tired, and they don't notice it.", "trusted-one-clock"]],
            solution: ["A clock is something that repeats, and somebody who counts.", "It's a good one if nothing about it changes from the first beat to the last.", `Check each of the choices for that, and only one passes: ${good.charAt(0).toLowerCase()}${good.slice(1)}.`],
            sense: `${who} can test it by counting it against something completely different, like the time from noon to noon.`,
            because: "Let two of the same kind run side by side and compare the counts every hour. With the good one, you get the same count again and again.",
          };
        },
      ],
      2: [
        (r) => {
          const who = r.pick(PEOPLE), n = r.pick([10, 20, 25, 50]), off = r.pick([0.2, 0.3, 0.4]);
          return {
            question: `${who} wants to know how long one swing of a pendulum takes. But pressing the stopwatch by hand makes each reading wrong by about ${off} seconds. What helps most?`,
            right: [`Time ${n} swings in a row and divide by ${n}`, `The ${off} seconds come in only once, and now they're spread over ${n} swings.`],
            wrong: [["Buy a stopwatch that shows thousandths of a second", "The watch isn't the problem. Your hand is early or late by far more than that, no matter what the watch can show.", "trusted-one-clock"], ["Hang on a heavier weight, so that it swings more slowly", "The weight doesn't change the time of a swing.", "heavy-beat"]],
            solution: [`The error comes from pressing the button, and it's about ${off} seconds in all.`, `It's just as large for ${n} swings as it is for one.`, `When you divide by ${n}, you divide the error too: ${off} / ${n} = ${num(off / n)} seconds for each swing.`],
            sense: "This works because the beats are even, and that's the one thing you have to trust here.",
            because: "Think of the pages of a book. You can't measure the thickness of one sheet with a ruler, but for a hundred sheets together it's easy.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), [one, two] = r.pick([["a pendulum clock", "a wind-up watch"], ["a kitchen clock", "an alarm clock"], ["a sand glass", "a water clock"]] as const), by = r.pick([2, 3, 5, 10]);
          return {
            question: `${who} has ${one} and ${two}. Every day they drift ${by} minutes further apart. How can ${who} find out which one is wrong?`,
            right: ["Compare both with other clocks and see which of the two agrees", "One clock can't judge another, but several clocks that work in different ways can."],
            wrong: [["Believe the one that cost more, because it was made with more care", "A price doesn't keep time. You have to compare them with other clocks to see which one wanders.", "trusted-one-clock"], ["Believe the one that has always been right so far", "How does anybody know that it was right so far? You'd need another clock to tell.", "trusted-one-clock"]],
            solution: ["If two clocks disagree, at least one of them is wrong, but you can't tell which.", "So bring in others that have nothing to do with these two, like the Sun at noon or the time signal on the radio.", "Trust the one that stays in step with the others, and not the one that stands alone."],
            sense: "There's an old saying among sailors: take one clock to sea or take three, but never two.",
            because: `If both were off, in opposite directions, only an outside clock could show it. Neither ${one} nor ${two} could.`,
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), [a, b, n] = r.pick([["the drips of a faucet", "one noon to the next", 9000], ["the swings of a hanging stone", "one turn of a sand glass to the next", 1800], ["the drips in a cave", "one noon to the next", 21600], ["the turns of a mill wheel", "one ring of the church bell to the next", 240]] as const);
          return {
            question: `${who} counts ${a} from ${b} and gets ${num(n)}. The next time it's ${num(n)} again, and the time after that too. What does this tell us?`,
            right: ["Most likely both of them are even", "Two things that have nothing to do with each other would hardly be uneven in exactly the same way."],
            wrong: [[`${capital(a)} are a perfect clock`, "The count compares two things. It can't prove that one of them is perfect by itself.", "trusted-one-clock"], [`Only that ${who} counted correctly`, "Even a correct count would change from time to time if one of the two were uneven. It doesn't change, and that tells you something about both.", "one-left-out"]],
            solution: ["The count tells you how many of the one fit into the other. If only one of them got slower, the count would change.", "It stays the same, so either both are even or both are uneven in exactly the same way.", "They have nothing to do with each other, so it would be very odd if they were uneven in the same way. That's why we trust that both are even."],
            sense: "The more different things keep in step, the stronger the case gets, though it never becomes a proof.",
            because: "Imagine one of them getting a little slower every day. Then the count would change from day to day, and it doesn't.",
          };
        },
        (r) => {
          const [clock, metal] = r.pick([["A tower clock", "an iron rod"], ["A pendulum clock", "a brass rod"], ["An old station clock", "a steel rod"]] as const), summer = r.chance(0.5);
          return {
            question: `${clock} has a weight on ${metal}. Metal gets a little longer when it's warm. If the clock was set right in ${summer ? "winter" : "summer"}, what does it do in ${summer ? "summer" : "winter"}?`,
            right: [summer ? "It runs a little slow" : "It runs a little fast", summer ? "The warm rod is longer, and a longer pendulum swings more slowly." : "The cold rod is shorter, and a shorter pendulum swings faster."],
            wrong: [[summer ? "It runs a little fast" : "It runs a little slow", summer ? "It would if a longer pendulum swung faster, but it swings more slowly." : "It would if a shorter pendulum swung more slowly, but it swings faster.", "more-means-more"], ["It runs the same, because the weight hasn't changed", "The weight doesn't matter anyway. The length does, and that's what changed.", "heavy-beat"]],
            solution: [`In ${summer ? "summer the rod is warm, so it's a little longer" : "winter the rod is cold, so it's a little shorter"}.`, `${summer ? "A longer pendulum takes more time" : "A shorter pendulum takes less time"} for each swing.`, `So the clock counts ${summer ? "fewer" : "more"} swings in a day and ${summer ? "falls behind" : "gets ahead"}.`],
            sense: "The change is tiny, a few seconds a day. The best old clocks had rods made of two metals that canceled it out.",
            because: `To set it right again you'd have to ${summer ? "raise" : "lower"} the weight a little, and that's exactly what clockmakers did.`,
          };
        },
      ],
      3: [
        (r) => {
          const [ahead, cause, sense] = r.pick([["falls a little behind in winter and catches up in summer", "the winds, which change with the seasons", "The day changes by about a thousandth of a second, and only clocks that agree far better than that can show it."], ["has fallen behind by many seconds since 1970", "the tides, which brake the Earth", "The Moon and the planets also seem to run ahead of the Earth's time, all by the same amount. So they take the side of the atomic clocks."]] as const);
          return {
            question: `Hundreds of atomic clocks around the world stay in step with each other. Measured by them, the turning Earth ${ahead}. What's the simplest explanation?`,
            right: ["The Earth doesn't turn quite evenly", "Hundreds of clocks agree and one stands alone, so the one that stands alone is the one that wanders."],
            wrong: [["All the atomic clocks wander together, and the Earth is steady", "Then something would have to reach clocks in every country and disturb them all by the same amount. Nobody knows of anything like that.", "trusted-one-clock"], ["We can't say, because the Earth's day is what we call a day", "We chose the word, but we can still test whether today's turn takes as long as tomorrow's, and it doesn't.", "trusted-one-clock"]],
            solution: ["No clock can be proven right by itself, so we go by agreement.", "On one side there are hundreds of clocks that keep in step, and on the other there's the Earth alone.", `For the Earth we even know a good reason: ${cause}. For the atoms we know of none.`],
            sense,
            because: "Clocks with different kinds of atoms all show the same drift of the Earth. If the clocks were at fault, each kind would show a different one.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), place = r.pick(["the Moon", "Mars"]);
          return {
            question: `${who} takes a pendulum clock and a quartz watch to ${place}, where gravity is weaker than here. The watch keeps time with a vibrating crystal. What happens?`,
            right: ["The pendulum clock falls behind the watch", "Weaker gravity pulls the pendulum back more gently, so each swing takes longer. The crystal doesn't need gravity."],
            wrong: [["The pendulum clock runs ahead, because its weight is lighter there", "The weight is pulled less, but it's just as hard to get moving as it is here. So it swings more slowly.", "heavy-beat"], ["Both still agree, because a clock shows the time wherever it is", "A clock only shows how often something has repeated. If the repeats get slower, so does the clock.", "trusted-one-clock"]],
            solution: ["For each clock, ask what makes it repeat.", "Gravity brings the pendulum back. With less gravity it comes back more slowly.", "The crystal springs back because it's stiff, and it's just as stiff everywhere.", "So the pendulum clock counts fewer beats and falls behind."],
            sense: `${place === "Mars" ? "On Mars each swing takes about 1.6 times as long as it does here." : "On the Moon each swing takes about 2.5 times as long as it does here."} So it matters what you choose to count.`,
            because: "Take the extreme case. With no gravity at all the pendulum wouldn't come back, so its clock would stand still while the watch kept ticking.",
          };
        },
        {
          question: "Suppose that last night everything in the world became half as fast. All clocks, atoms and hearts, the Sun, light and even your thoughts slowed down by the same factor. How could we find out?",
          right: ["We couldn't, because everything would still agree", "Time is what clocks show when they agree, and they agree just as before."],
          wrong: [["An atomic clock would show it, because it's so precise", "It would be half as fast too, like everything you could compare it with.", "trusted-one-clock"], ["The days would feel twice as long", "Your heart and your thoughts would be half as fast too, so just as many of them would fit into a day as before.", "one-left-out"]],
          solution: ["To notice that a clock is slow, you have to compare it with another clock.", "But here everything that could serve as a clock has slowed down by the same factor.", "So every comparison comes out as before, and there's nothing left that could show a difference.", "It sounds like a deep question, but nobody could ever check an answer. In physics that's a sign that the question doesn't mean anything."],
          sense: "It's like asking whether everything has doubled in size overnight, including all the rulers.",
          because: "Any measurement of time compares the beats of one thing with the beats of another. Here both have slowed down alike, so the numbers stay the same.",
        },
        (r) => {
          const off = r.pick([150, 300, 400, 700]), wood = r.pick(["old pine trunks", "oak trunks from a bog", "very old mountain trees"]);
          return {
            question: `Someone counts the yearly rings of ${wood}. Carbon-14 gives the same wood an age that's ${off} years too small. Three groups have checked the count. What do you do?`,
            right: ["Use the rings to correct the carbon clock for that age", "Where both clocks work, the one that has been checked corrects the other. After that you can use the carbon clock on wood without rings."],
            wrong: [["Believe the carbon-14, because it comes from atoms", "The atoms do decay evenly. But this clock didn't start at the same reading in every century, because the air held different amounts of carbon-14.", "trusted-one-clock"], ["Give up on carbon-14, because it gives the wrong age", "It's off by an amount that you know. If you know that a clock is 5 minutes slow, you can still use it.", "one-left-out"]],
            solution: ["The atoms decay evenly, so there's nothing wrong with how this clock runs.", "The trouble is where it starts, because the air hasn't always held the same amount of carbon-14.", "The rings tell us what the carbon clock should have shown for each age.", "So we can make a table from wood with rings and use it to correct all other dates."],
            sense: "This is how it's really done. With the help of lake mud, corals and stalagmites, the table now reaches back some 50,000 years.",
            because: "Trees from different continents need nearly the same correction for the same century. So it comes from the air, not from the tree or the atoms.",
          };
        },
      ],
    }),
  },
  {
    id: "powers-of-ten", name: "Tiny and huge: powers of ten",
    spot: "There are lots of zeros or small raised exponents. You want to know how far apart two sizes are, or how long something very fast needs for a track, an echo or a trip through space.",
    teach: [
      "Imagine a very long street where everything in one house is ten times as large as in the house before. In house 0 lives a child, about 1 meter tall. In house 7 lives the Earth, and in house −10, down the other way, lives an atom. The exponent is the house number. So how far apart are the atom and the Earth? It's 10 houses from the atom to the child and 7 more to the Earth, 17 in all.",
      "If you know the speed, a distance also gives you a time. Say you drive 1 km a minute on a road with a marker every kilometer. Then the markers are a clock, and at marker 12 you've been driving for twelve minutes. Light is faster than anything else. It covers 0.3 mm in a picosecond (10⁻¹² s), 30 cm in a nanosecond (10⁻⁹ s) and 300,000 km in a second. So a track of 3 mm means 10 picoseconds.",
      "When you divide, handle the digits and the exponents separately. For 6 × 10⁻⁴ m at 3 × 10⁸ m/s, you get 6 / 3 = 2 and −4 − 8 = −12, so the time is 2 × 10⁻¹² s.",
      "An echo works the same way, except that it goes there and back.",
    ],
    see: {
      demo: { module: "motion", params: { velocity: 20, acceleration: 0, time: 6 }, sliders: ["velocity", "time"] },
      guess: "This car drives at a steady 20 m/s. Cover the time with your hand and look only at the position. When it passes 60 m, how long has it been driving?",
      saw: "It has been driving for three seconds, because it needs one second for every 20 m. So the road itself is the clock. With a particle at 3 × 10⁸ m/s, the same idea gives you times that no stopwatch could ever measure.",
    },
    plan: [
      "Write every number as digits times a power of ten, in meters and seconds.",
      "To compare two sizes, count the steps from one exponent to the other. If they're on opposite sides of 10⁰, add the two parts.",
      "To find a time, divide the distance by the speed. Divide the digits, and subtract the exponents.",
      "If it's an echo, remember that the distance is there and back.",
      "Turn the result into the unit the question asks for.",
    ],
    say: {
      ask: "How can you measure the life of something that's gone after a millionth of a millionth of a second?",
      points: ["No clock ticks that fast", "But the particle flies at almost the speed of light, and we know that speed", "It leaves a track, and you can measure a track with a ruler", "The length divided by the speed is the time"],
      model: "No clock is fast enough for that. But a particle like this flies at almost the speed of light, and we know how fast that is: 0.3 millimeters in a millionth of a millionth of a second. It leaves a track that you can measure under a microscope. If the track is 0.6 millimeters long, the particle lived twice that time. So the ruler has become the clock.",
    },
    step: "When a ruler becomes the clock",
    before: { lesson: "what-physics-is-about", what: "how to divide powers of ten, with radio and light waves as examples" },
    make: (r, level): Made | null => {
      if (level === 1) {
        if (r.chance(0.72)) {
          const LENGTHS = [["A nucleus is about", "m across", -15], ["An atom is about", "m across", -10], ["A virus is about", "m across", -7], ["A bacterium is about", "m long", -6], ["A grain of sand is about", "m across", -3], ["A fingernail is about", "m wide", -2], ["A football field is about", "m long", 2], ["Mount Everest is about", "m high", 4], ["The Earth is about", "m across", 7], ["The Sun is about", "m across", 9], ["The Sun is about", "m away", 11], ["Our galaxy is about", "m across", 21], ["The farthest things we can see are about", "m away", 26]] as const;
          const TIMES = [["Light crosses a nucleus in about", "s", -23], ["One swing of a light wave takes about", "s", -15], ["Light crosses a room in about", "s", -8], ["A camera flash lasts about", "s", -3], ["A day lasts about", "s", 5], ["A month lasts about", "s", 6], ["A long human life lasts about", "s", 9], ["The pyramids of Egypt were built about", "s ago", 11], ["The dinosaurs died out about", "s ago", 15], ["The Earth is about", "s old", 17]] as const;
          const [one, two] = r.some<readonly [string, string, number]>(r.chance(0.6) ? LENGTHS : TIMES, 2), a = Math.max(one[2], two[2]), b = Math.min(one[2], two[2]), steps = a - b, across = a > 0 && b < 0;
          const story = `${one[0]} ${ten(one[2])} ${one[1]}. ${two[0]} ${ten(two[2])} ${two[1]}.`, slip = Math.abs(Math.abs(a) - Math.abs(b)), sum = Math.abs(a) + Math.abs(b);
          const line = across ? `From ${ten(b)} up to 1 it's ${many(-b, "step")}, and from 1 up to ${ten(a)} it's another ${a}: ${-b} + ${a} = ${steps}.` : `Both are on the same side of 1, so subtract the smaller number of steps from the larger: ${Math.max(Math.abs(a), Math.abs(b))} − ${Math.min(Math.abs(a), Math.abs(b))} = ${steps}.`;
          const solution = [`Write down the two exponents: ${num(b)} and ${num(a)}.`, line, `So the larger one is about ${ten(steps)} times as large.`];
          const sense = `You can check it by multiplying: ${ten(b)} × ${ten(steps)} = ${ten(a)}, because ${num(b)} + ${steps} = ${num(a)}.`;
          const proof = () => { let n = 0, x = 10 ** b; while (x < 10 ** a / 3) { x *= 10; n++; } return n; };
          const wrongs = [
            ...(across ? [[slip, `You subtracted ${Math.min(-b, a)} from ${Math.max(-b, a)}, as if both exponents were above zero. But they're on opposite sides of 1, so the steps add up.`, "lost-minus", `${Math.max(-b, a)} − ${Math.min(-b, a)} = ${slip}`]]
              : [[sum, b < 0 ? "You added the two. That would be right if one of them were above 1 and the other below." : "You added the exponents. You do that to multiply the two numbers, not to compare them.", b < 0 ? "lost-minus" : "upside-down", `${Math.abs(a)} + ${Math.abs(b)} = ${sum}`]]),
            [Math.abs(a), across ? `That's only the part from 1 up to the larger one. The part below 1 is missing.` : `That's how far the larger one is from 1. We want to know how far the two are from each other.`, "other-part", `${Math.abs(a)} steps from 1`],
            [Math.abs(b), across ? `That's only the part from the smaller one up to 1. You still have to go on from there.` : `That's how far the smaller one is from 1. We want to know how far the two are from each other.`, "other-part", `${Math.abs(b)} steps from 1`],
          ] as [number, string, string, string][];
          if (r.chance(0.6)) return {
            question: `${story} How many powers of ten lie between the two?`,
            right: { value: steps, why: line },
            wrong: wrongs.filter(([v]) => v !== 0).map(([value, why, mistake, work]) => ({ value, why, mistake, work: [work] })),
            typed: { unit: "powers of ten", hint: across ? "Subtracting a negative number means adding it. Or first count the steps up to 10⁰ = 1." : "Both exponents are on the same side of zero. How far apart are they?" },
            solution, sense, proof,
          };
          return {
            question: `${story} How many times does the smaller number fit into the larger one?`,
            right: { text: `About ${ten(steps)} times`, value: 10 ** steps, why: line },
            wrong: wrongs.filter(([v]) => v !== 0).map(([v, why, mistake, work]) => ({ text: `About ${ten(v)} times`, value: 10 ** v, why, mistake, work: [work] })),
            solution, sense, proof: () => 10 ** proof(),
          };
        }
        const [what, front, power, unit] = r.pick([["Light from the Sun has to cover", 1.5, 11, "to reach the Earth"], ["A radio signal from a rover on Mars has to cover", r.pick([0.6, 0.9, 1.2, 1.8, 2.4, 3.6]), 11, "to reach the Earth"], ["Sunlight has to cover", 7.8, 11, "to reach Jupiter"], ["Sunlight has to cover", 1.44, 12, "to reach Saturn"], ["Sunlight has to cover", 4.5, 12, "to reach Neptune"], ["A radio signal from a probe has to cover", r.pick([2.4, 3.3, 5.4, 6.6, 9]), r.pick([9, 10, 12]), "to reach the Earth"], ["A radar pulse covers", r.pick([1.2, 2.1, 4.5, 6, 7.5]), r.pick([9, 10]), "on its way to an asteroid"]] as const);
        const D = front * 10 ** power, t = D / 3e8, lift = power - 8;
        return {
          question: `${what} ${num(front)} × ${ten(power)} m ${unit}. It travels at 3 × 10⁸ m/s. How many seconds does that take?`,
          right: { value: t, why: `Time is distance divided by speed: ${num(front)} / 3 = ${num(front / 3)} and ${ten(power)} / 10⁸ = ${ten(lift)}, so ${num(t)} s.` },
          wrong: [
            { value: front * 10 ** lift, why: "You divided the powers of ten but left out the 3 in 3 × 10⁸.", mistake: "one-left-out", work: [`${num(front)} × ${ten(power)} / 10⁸ = ${num(front * 10 ** lift)}`] },
            { value: 3 * front * 10 ** lift, why: "You multiplied by the 3. You have to divide the digits, just like the powers.", mistake: "upside-down", work: [`3 × ${num(front)} = ${num(3 * front)}`, `${ten(power)} / 10⁸ = ${ten(lift)}`, `${num(3 * front)} × ${ten(lift)} = ${num(3 * front * 10 ** lift)} s`] },
            { value: 3e8 / D, why: "You divided the speed by the distance. But a longer trip has to take more time, not less.", mistake: "upside-down", work: [`3 × 10⁸ / (${num(front)} × ${ten(power)}) = ${num(3e8 / D)}`] },
          ],
          typed: { unit: "s", hint: "Time is distance divided by speed. Divide the digits and subtract the exponents." },
          solution: ["Time is distance divided by speed.", `First the digits: ${num(front)} / 3 = ${num(front / 3)}.`, `Then the powers: ${power} − 8 = ${lift}, so ${ten(power)} / 10⁸ = ${ten(lift)}.`, `Together that's ${num(front / 3)} × ${ten(lift)} = ${num(t)} seconds.`],
          sense: t > 7200 ? `That's about ${num(t / 3600, 2)} hours. Out there, even light takes a while.` : t > 90 ? `That's about ${num(t / 60, 2)} minutes. Out there, even light takes a while.` : "For comparison, light from the Moon takes a bit more than 1 second.",
          proof: () => { let way = 0, clock = 0; while (way < D) { way += 3e8 * (t / 1000); clock += t / 1000; } return clock; },
        };
      }
      if (level === 2) {
        if (r.chance(0.5)) {
          const [unit, meters, out, seconds, per, name] = r.pick([["mm", 1e-3, "ps", 1e-12, 0.3, "One picosecond (ps) is 10⁻¹² seconds."], ["cm", 1e-2, "ns", 1e-9, 30, "One nanosecond (ns) is 10⁻⁹ seconds."], ["thousandths of a millimeter", 1e-6, "fs", 1e-15, 0.3, "One femtosecond (fs) is 10⁻¹⁵ seconds."]] as const);
          const t = r.pick(unit === "cm" ? [0.5, 1.5, 2, 2.5, 3, 4] : [0.5, 1.5, 2, 3, 4, 5, 6, 8, 12, 15]), L = round(t * per, 6), front = Number((L * meters).toExponential().split("e")[0]), power = Math.floor(Math.log10(L * meters) + 1e-9), exponent = Math.round(Math.log10(seconds));
          return {
            question: `A particle flies at almost the speed of light, 3 × 10⁸ m/s. Before it falls apart, it leaves a track ${unit === "thousandths of a millimeter" ? `of ${num(L)} ${unit}` : `${num(L)} ${unit} long`}. How long did it live by our clocks? ${name}`,
            right: { value: t, why: `In 1 ${out} light goes ${num(per)} ${unit}. The track is ${num(L)} / ${num(per)} = ${num(t)} times as long as that.` },
            wrong: [
              { value: L * per, why: `You multiplied by the ${num(per)}. But you want to know how often ${num(per)} ${unit === "mm" || unit === "cm" ? unit : ""} fits into the track, so divide.`.replace(/ {2,}/g, " "), mistake: "upside-down", work: [`${num(L)} × ${num(per)} = ${num(L * per)}`] },
              { value: per / L, why: "You divided the wrong way around. A longer track has to mean a longer life.", mistake: "upside-down", work: [`${num(per)} / ${num(L)} = ${num(per / L)}`] },
              { value: t / meters, why: `The ${unit === "mm" ? "milli in mm" : unit === "cm" ? "centi in cm" : "word thousandths"} got lost along the way. The track is ${num(front)} × ${ten(power)} m long.`, mistake: "lost-unit", work: [`${num(L)} / (3 × 10⁸) = ${num(L / 3e8)} s`, `${num(L / 3e8)} s = ${num(t / meters)} ${out}`] },
              { value: L / 3, why: `You're off by a power of ten. Light goes ${num(per)} ${unit === "mm" || unit === "cm" ? unit : "thousandths of a millimeter"} in 1 ${out}, not 3.`, mistake: "lost-unit", work: [`${num(L)} / 3 = ${num(L / 3)}`] },
            ],
            typed: { unit: out, hint: `Turn the track into meters and divide by 3 × 10⁸ m/s. Or use the shortcut that light goes ${num(per)} ${unit} in 1 ${out}.` },
            solution: [`The track is ${num(front)} × ${ten(power)} m long.`, `Time is distance divided by speed: ${num(front)} × ${ten(power)} / (3 × 10⁸).`, `The digits give ${num(front)} / 3 = ${num(front / 3)} and the powers give ${num(power)} − 8 = ${num(power - 8)}. That's ${num(front / 3)} × ${ten(power - 8)} s.`, `Since 1 ${out} is ${ten(exponent)} s, that's ${num(t)} ${out}.`],
            sense: `The shortcut gives the same answer, because light goes ${num(per)} ${unit} in 1 ${out}.`,
            proof: () => { const dt = seconds / 200; let way = 0, n = 0; while (way < L * meters * (1 - 1e-9)) { way += 3e8 * dt; n++; } return n / 200; },
          };
        }
          const [story, end, v, times, inner, factor, unit, how, runner] = r.pick([
            ["A ship sends a click of sound down to the seafloor and hears the echo", "How deep is the water?", 1500, [0.2, 0.4, 0.6, 0.8, 1.2, 1.6, 2, 3, 4, 6], "s", 1, "m", "In water, sound travels at 1,500 m/s.", "sound"],
            ["A hiker shouts toward a cliff and hears the echo", "How far away is the cliff?", 340, [0.5, 0.8, 1.2, 1.5, 2, 2.5, 3], "s", 1, "m", "In air, sound travels at 340 m/s.", "sound"],
            ["A bat squeaks at a moth and hears the echo", "How far away is the moth?", 340, [5, 8, 10, 15, 20, 30], "ms", 1e-3, "m", "Sound travels at 340 m/s, and 1 ms is a thousandth of a second.", "sound"],
            ["A radar station sends a radio pulse toward an airplane and catches the echo", "How far away is the airplane?", 3e5, [0.1, 0.2, 0.3, 0.4, 0.5, 0.8], "ms", 1e-3, "km", "Radio waves travel at 300,000 km/s, and 1 ms is a thousandth of a second.", "pulse"],
            ["A doctor's ultrasound pulse goes into the body and comes back from an organ", "How deep does the organ lie?", 1.5e5, [40, 60, 80, 100, 120, 160], "millionths of a second", 1e-6, "cm", "In the body, sound travels at 150,000 cm/s.", "pulse"],
            ["Astronomers send a radar pulse to Venus and catch the echo", "How far away is Venus?", 0.3, [290, 400, 600, 900, 1200, 1500], "s", 1, "million km", "Radar travels at 0.3 million km/s.", "pulse"],
          ] as const);
          const t = r.pick(times), d = (v * t * factor) / 2, shown = `${num(t)} ${inner}`;
          return {
            question: `${story} ${shown} later. ${end} ${how}`,
            right: { value: d, why: `In that time the ${runner} covers ${num(v)} × ${num(t * factor)} = ${num(2 * d)} ${unit}. That's there and back, so the distance is half of it, ${num(d)} ${unit}.` },
            wrong: [
              { value: 2 * d, why: `The echo went there and back, so ${num(2 * d)} ${unit} is the whole trip.`, mistake: "one-left-out", work: [`${num(v)} × ${num(t * factor)} = ${num(2 * d)} ${unit}`] },
              { value: 4 * d, why: "You doubled where you should halve. The echo travels twice the distance, so you want half of what it covers.", mistake: "upside-down", work: [`${num(v)} × ${num(t * factor)} × 2 = ${num(4 * d)} ${unit}`] },
              ...(factor < 1 ? [{ value: d / factor, why: `The time is in ${inner === "ms" ? "thousandths" : "millionths"} of a second, and that got lost.`, mistake: "lost-unit", work: [`${num(v)} × ${num(t)} / 2 = ${num(d / factor)}`] }] : [{ value: v / t / 2, why: "You divided by the time. But an echo that takes longer has to come from farther away.", mistake: "upside-down", work: [`${num(v)} / ${num(t)} / 2 = ${num(v / t / 2)}`] }]),
            ],
            typed: { unit, hint: "How far does the echo travel in that time, there and back? And how much of that is just the way there?" },
            solution: [`${factor < 1 ? `${shown} is ${num(t * factor)} s. ` : ""}In that time the ${runner} covers speed × time = ${num(v)} × ${num(t * factor)} = ${num(2 * d)} ${unit}.`, "That's the trip there and the trip back together.", `One way is half of it: ${num(2 * d)} / 2 = ${num(d)} ${unit}.`],
            sense: unit === "million km" ? "Venus is anywhere from about 40 to 260 million km away, depending on where the two planets are." : `You can check it: ${num(d)} ${unit} there and ${num(d)} ${unit} back makes ${num(2 * d)} ${unit}.`,
            proof: () => { const dt = (t * factor) / 2000; return solve((q) => { let at = 0, dir = 1, clock = 0; for (let i = 0; i < 1000000; i++) { at += dir * v * dt; clock += dt; if (dir > 0 && at >= q) dir = -1; if (dir < 0 && at <= 0) break; } return clock - t * factor; }, d / 4, d * 3); },
          };
      }
      const kind = r.int(0, 2);
      if (kind === 2) {
        // The map drawn from angles, and one echo that gives it its scale.
        const m = r.pick([0.4, 0.5, 0.6, 0.7, 0.75, 0.8, 1.4, 1.5, 1.6, 2]), inward = m < 1, gap = round(Math.abs(1 - m), 4), T = r.pick([100, 160, 200, 240, 300, 400, 500, 600, 800]), way = 0.15 * T, D = way / gap, apart = inward ? `1 − ${m} = ${gap}` : `${m} − 1 = ${gap}`;
        if (D < 40 || D > 600) return null;
        return {
          question: `People on a planet of another star have a map of their planets, drawn from angles alone. On it, their own planet is 1 away from the star, and the next one ${inward ? "inward" : "outward"} is ${m} away. When ${inward ? "that planet is exactly between them and the star" : "they're exactly between the star and that planet"}, a radar echo from it comes back after ${T} seconds. How far is their own planet from the star? Radar travels at 0.3 million km/s.`,
          right: { value: D, why: `One way takes ${num(T / 2)} s, so the two planets are 0.3 × ${num(T / 2)} = ${num(way)} million km apart. On the map that's ${apart}. So the whole 1 is ${num(way)} / ${gap} = ${num(D)} million km.` },
          wrong: [
            { value: 2 * D, why: `The echo went there and back, so in ${T} seconds it crossed the gap between the planets twice.`, mistake: "one-left-out", work: [`0.3 × ${T} = ${num(2 * way)}`, `${num(2 * way)} / ${gap} = ${num(2 * D)} million km`] },
            { value: way / m, why: `You divided by ${m}, which is the distance from the star to the other planet. But the echo measured the gap between the two planets.`, mistake: "other-part", work: [`0.3 × ${num(T / 2)} = ${num(way)}`, `${num(way)} / ${m} = ${num(way / m)} million km`] },
            { value: way, why: "That's the distance to the other planet. We want to know how far away the star is.", mistake: "stopped-early", work: [`0.3 × ${num(T / 2)} = ${num(way)} million km`] },
            { value: way * gap, why: `You multiplied by ${gap}. But the echo tells you how long ${gap} on the map is, so to get the whole 1 you have to divide.`, mistake: "upside-down", work: [`${num(way)} × ${gap} = ${num(way * gap)}`] },
          ],
          typed: { unit: "million km", hint: "The echo gives you one distance in kilometers. How long is that same distance on the map?" },
          solution: [`The echo went there and back, so one way took ${T} / 2 = ${num(T / 2)} s.`, `Speed × time is 0.3 × ${num(T / 2)} = ${num(way)} million km, so that's how far apart the two planets are.`, `On the map they're ${apart} apart.`, `So ${gap} on the map stands for ${num(way)} million km, and 1 stands for ${num(way)} / ${gap} = ${num(D)} million km.`],
          sense: "We got the scale for our own map of the planets in just this way in 1961, with an echo from Venus.",
          proof: () => solve((q) => (2 * Math.abs(q - m * q)) / 0.3 - T, 1, 1e5),
        };
      }
      if (kind === 1) {
        const blur = r.pick([0.4, 0.5, 0.8, 1.6, 2.5, 4, 5, 8]), life = 10 / blur, name = r.pick(["A particle", "A newly found particle", "A particle from a collision"]);
        return {
          question: `${name} falls apart much too soon to leave a track. Its energy is measured many times, and the results spread over a hump ${num(blur)} × 10⁻¹¹ joules wide. How long does it live, in units of 10⁻²⁴ seconds? The blur times the life is about 10⁻³⁴ joules times seconds.`,
          right: { value: life, why: `The life is about 10⁻³⁴ divided by the blur: 10⁻³⁴ / (${num(blur)} × 10⁻¹¹) = ${num(life)} × 10⁻²⁴ s.` },
          wrong: [
            { value: 2.5 * blur, why: "You let the life grow with the blur, but it goes the other way. The shorter the life, the wider the blur.", mistake: "more-means-more", work: ["The delta: blur 2, life 5", `${num(blur)} / 2 × 5 = ${num(2.5 * blur)}`] },
            { value: 1 / blur, why: "You're off by a power of ten. If you divide the digits, 1 by the blur, you get units of 10⁻²³, not 10⁻²⁴.", mistake: "lost-unit", work: [`1 / ${num(blur)} = ${num(1 / blur)}`, "−34 + 11 = −23"] },
            { value: blur / 10, why: "You turned the division over. You have to divide by the blur.", mistake: "upside-down", work: [`${num(blur)} / 10 = ${num(blur / 10)}`] },
          ],
          typed: { unit: "× 10⁻²⁴ s", hint: "The blur times the life is always about 10⁻³⁴. So what do you divide by what?" },
          solution: ["Nobody can time this directly, but the blur in the energy tells us the life: life = 10⁻³⁴ / blur, in seconds and joules.", `In 10⁻³⁴ / (${num(blur)} × 10⁻¹¹), the digits give 1 / ${num(blur)} = ${num(1 / blur)} and the exponents give −34 + 11 = −23.`, `${num(1 / blur)} × 10⁻²³ s is the same as ${num(life)} × 10⁻²⁴ s.`],
          sense: `Compare it with the delta, which has a blur of 2 × 10⁻¹¹ joules and a life of 5 × 10⁻²⁴ seconds. This blur is ${blur > 2 ? "wider, so the life is shorter" : "narrower, so the life is longer"}.`,
          proof: () => { let life = 5; for (let i = 0; i < 2000; i++) life /= (blur / 2) ** (1 / 2000); return life; },
        };
      }
        const [real, size, others] = r.pick([
          ["the Earth, 1.3 × 10⁷ m across,", 1.3e7, [["How large is the Moon, 3.5 × 10⁶ m across", 3.5e6], ["How large is the Sun, 1.4 × 10⁹ m across", 1.4e9], ["How far is it to the Moon, 3.8 × 10⁸ m", 3.8e8], ["How far is it to the Sun, 1.5 × 10¹¹ m", 1.5e11]]],
          ["the Sun, 1.4 × 10⁹ m across,", 1.4e9, [["How large is the Earth, 1.3 × 10⁷ m across", 1.3e7], ["How far is it from the Sun to the Earth, 1.5 × 10¹¹ m", 1.5e11], ["How far is it to the nearest other star, 4 × 10¹⁶ m", 4e16]]],
          ["an atom of lead, 3.5 × 10⁻¹⁰ m across,", 3.5e-10, [["How large is its nucleus, 1.4 × 10⁻¹⁴ m across", 1.4e-14], ["How large is a virus, 10⁻⁷ m across", 1e-7], ["How large is a living cell, 10⁻⁵ m across", 1e-5]]],
          ["a virus, 10⁻⁷ m across,", 1e-7, [["How large is an atom, 2 × 10⁻¹⁰ m across", 2e-10], ["How large is a living cell, 10⁻⁵ m across", 1e-5], ["How thick is a hair, 8 × 10⁻⁵ m in nature", 8e-5]]],
        ] as const);
        const [object, M] = r.pick([["a marble, 0.015 m across", 0.015], ["an apple, 0.08 m across", 0.08], ["a football, 0.22 m across", 0.22], ["a round table, 1.2 m across", 1.2], ["a house, 10 m across", 10]] as const), [other, x] = r.pick<readonly [string, number]>(others), model = (x * M) / size;
        if (model < 1e-5 || model > 3e8) return null;
        const [unit, per] = model >= 1000 ? (["km", 1000] as const) : model >= 1 ? (["m", 1] as const) : model >= 0.01 ? (["cm", 0.01] as const) : (["mm", 0.001] as const), factor = M / size, by = num(size).includes("×") ? `(${num(size)})` : num(size), sum = `${num(x)} × ${num(M)} / ${by} = ${num(model)} m`;
        return {
          question: `Imagine a scale model in which ${real} is as large as ${object}. ${other}, in the same model?`,
          right: { value: model / per, why: `Everything is scaled by the same factor, ${num(M)} / ${by} = ${num(factor)}. So ${sum}${per === 1 ? "" : `, which is ${num(model / per)} ${unit}`}.` },
          wrong: [
            { value: (M * size) / x / per, why: "You divided where you should multiply. Something that's larger in nature has to be larger in the model too.", mistake: "upside-down", work: [`${num(M)} × ${num(size)} / ${num(x).includes("×") ? `(${num(x)})` : num(x)} = ${num((M * size) / x)} m`, ...(per === 1 ? [] : [`${num((M * size) / x)} m = ${num((M * size) / x / per)} ${unit}`])] },
            { value: per === 1 ? model * 1000 : model, why: per === 1 ? "That's the size in millimeters, but we want it in meters." : `That's the size in meters, but we want it in ${unit}.`, mistake: "lost-unit", work: [sum, ...(per === 1 ? [`${num(model)} m = ${num(model * 1000)} mm`] : [])] },
            { value: factor, why: `${num(factor)} is the factor by which everything ${factor > 1 ? "grows" : "shrinks"}. Now multiply the size by it.`, mistake: "stopped-early", work: [`${num(M)} / ${by} = ${num(factor)}`] },
          ],
          typed: { unit, hint: "By what factor does the size you know change? The other one changes by the same factor." },
          solution: [`First find the scale of the model. ${capital(real.split(",")[0])} goes from ${num(size)} m to ${num(M)} m.`, `So everything gets multiplied by ${num(M)} / ${by} = ${num(factor)}.`, `Do the same to the other one: ${sum}.`, ...(per === 1 ? [] : [`That's ${num(model / per)} ${unit}.`])],
          sense: `In nature the larger of the two is ${num(Math.max(x / size, size / x), 2)} times the smaller one, and that has to stay the same in the model.`,
          // Zoom in or out a little at a time until the known thing has its new size, and take the other one along.
          proof: () => { let a = size, b = x; while (a > M * 1.0005) { a *= 0.999; b *= 0.999; } while (a < M / 1.0005) { a *= 1.001; b *= 1.001; } return b / per; },
        };
    },
  },
  {
    id: "half-life", name: "Clocks that run by halving",
    spot: "Atoms are decaying, and you want to know how old something is, how much is left, or what goes wrong when the clock didn't start at zero. You'll see the word half-life in it.",
    teach: [
      "Take a strip of paper 64 cm long, tear it in the middle, and throw one half away. You have 32 cm left. Tear it again and you have 16, then 8, 4, 2, 1. Every tear takes half of what you're still holding, so the first one takes 32 cm and the sixth takes only 1 cm. And there's always something left.",
      "Now imagine one tear every 5,700 years, and you have carbon-14. If somebody shows you a strip of 8 cm and says it started out at 64, you know how often it was torn: 64, 32, 16, 8. That's three times, so 17,100 years have passed. The strip is a clock.",
      "Why is it half of what's left, and not the same amount each time? Because every atom takes its own chance, and an old atom is just as likely to decay as a new one. So if there are half as many atoms, only half as many decay today.",
      "Like any clock, this one has to start somewhere. You can't tell how often the strip was torn unless you know how long it was at the beginning.",
    ],
    see: {
      demo: { plot: "carbondate" },
      guess: "After 5,700 years half of the carbon-14 is left. How much is left after half that time, about 2,900 years? Is it three quarters? Make a guess, then slide the age to 2,900 and read it off.",
      saw: "About 70% is left, not 75%. There are more atoms at the start, so more of them decay in the first half of the time. Two of these steps in a row leave 0.7 × 0.7, which is about a half, just as it should be.",
    },
    plan: [
      "See whether you have what's left or what's gone, and turn it into what's left.",
      "Start with 1 and keep halving until you get to that fraction. Count the halvings.",
      "The number of halvings times the half-life is the age. If you know the age instead, divide it by the half-life to get the number of halvings.",
      "Ask what was there at the start. Anything that was already there, or got in later, makes the clock read wrong.",
    ],
    say: {
      ask: "If half of the atoms are gone after 5,700 years, why aren't they all gone after 11,400?",
      points: ["The second half-life takes half of what's left, not half of what we started with", "There are fewer atoms, so fewer of them decay", "Each atom has the same chance as before, no matter how long it has waited", "After 11,400 years a quarter is left"],
      model: "Each atom has the same chance of decaying in the next 5,700 years, no matter how long it has been there. But now there are only half as many atoms, so only half as many decay. The second half-life takes half of what's left, and not another half of what we started with. Half of a half is a quarter, so that's how much is still there after 11,400 years. After the next half-life it's an eighth.",
    },
    step: "Clocks for very long times",
    make: (r, level): Made | null => {
      /** Name, half-life, unit, what it is about. */
      const ATOMS = [["iodine-131", 8, "days"], ["radon-222", 3.8, "days"], ["technetium-99m", 6, "hours"], ["cesium-137", 30, "years"], ["cobalt-60", 5.3, "years"], ["strontium-90", 29, "years"], ["hydrogen-3", 12.3, "years"], ["fluorine-18", 110, "minutes"], ["phosphorus-32", 14, "days"], ["sodium-24", 15, "hours"]] as const;
      const FIND = ["bone needle", "lump of charcoal", "antler tool", "reindeer bone", "mammoth tusk", "wolf's tooth", "ivory bead", "piece of burnt wood"];
      const SHARE = ["all", "one half", "one quarter", "one eighth", "one sixteenth", "1/32"], C14 = 5700;
      const chain = (n: number) => Array.from({ length: n + 1 }, (_, i) => (i === 0 ? "1" : `1/${2 ** i}`)).join(", ");
      if (level === 1) {
        if (r.chance(0.35)) {
          const n = r.pick([2, 3, 3, 4, 5]), found = r.pick(FIND), age = n * C14, part = 2 ** n, gone = r.chance(0.3);
          return {
            question: gone ? `In ${an(found)} from a cave, ${part - 1} of every ${part} carbon-14 atoms have already decayed. With a half-life of 5,700 years, how old is it?` : `${capital(an(found))} from a cave has only ${SHARE[n]} of its original carbon-14 left. With a half-life of 5,700 years, how old is it?`,
            right: { value: age, why: `${chain(n)}: that's ${n} halvings, so ${n} × 5,700 = ${num(age)} years.` },
            wrong: [
              { value: part * C14, why: `You took 1/${part} to mean ${part} half-lives. But each half-life halves what's there, so it takes far fewer.`, mistake: "grows-evenly", work: [`${part} × 5,700 = ${num(part * C14)} years`] },
              { value: 2 * (1 - 1 / part) * C14, why: "You let the same amount go in every stretch of time. But there are fewer atoms later on, so fewer of them decay.", mistake: "same-amount", work: [`1 − 1/${part} = ${num(1 - 1 / part, 4)} is gone`, `${num(1 - 1 / part, 4)} / 0.5 = ${num(2 - 2 / part, 4)} half-lives`, `${num(2 - 2 / part, 4)} × 5,700 = ${num(2 * (1 - 1 / part) * C14)} years`] },
              { value: n, why: `${n} is the number of halvings, and each of them takes 5,700 years.`, mistake: "stopped-early", work: [`${chain(n)}: ${n} halvings`] },
              { value: C14 / part, why: "You divided the half-life. But less than half is left, so more than one half-life must have passed.", mistake: "upside-down", work: [`5,700 / ${part} = ${num(C14 / part)} years`] },
            ],
            typed: { unit: "years", hint: `Start with 1. How many times do you have to halve it until ${gone ? `only 1/${part} is left` : `you get to 1/${part}`}?` },
            solution: [...(gone ? [`If ${part - 1} out of ${part} have decayed, 1 out of ${part} is left.`] : []), `Keep halving: ${chain(n)}. That takes ${n} halvings.`, "Each halving takes one half-life, 5,700 years.", `${n} × 5,700 = ${num(age)} years.`],
            sense: n > 2 ? "That was during the last ice age, when there were still mammoths. This clock reaches back about 50,000 years." : "Less than half is left, so it has to be older than one half-life, and it is.",
            proof: () => timeUntil(1 / part, C14),
          };
        }
        const [atom, T, unit] = r.pick(ATOMS), n = r.pick([2, 3, 4]), often = ["twice", "three times", "four times"][n - 2], start = r.pick([80, 160, 240, 320, 400, 480, 640, 800]), left = start / 2 ** n, t = round(n * T, 5), ask = r.chance(0.3) ? "gone" : "left", value = ask === "left" ? left : start - left;
        return {
          question: `The half-life of ${atom} is ${num(T)} ${unit}. A sample holds ${start} nanograms of it. How many nanograms ${ask === "left" ? "are left" : "have decayed"} after ${num(t)} ${unit}?`,
          right: { value, why: `${num(t)} / ${num(T)} = ${n} half-lives. Halve ${start} ${often} and ${num(left)} are left${ask === "left" ? "." : `, so ${start} − ${num(left)} = ${num(value)} are gone.`}` },
          wrong: [
            { value: start - value, why: ask === "left" ? "That's how much has decayed. We want to know how much is left." : "That's how much is left. We want to know how much has decayed.", mistake: "other-part", work: [ask === "left" ? `${start} − ${num(left)} = ${num(start - left)}` : `${start} halved ${often} gives ${num(left)}`] },
            ...(ask === "left" ? [
              { value: 0, why: "You took half of the original amount in every half-life, so nothing was left after two. But the second one takes only half of what's left.", mistake: "same-amount", work: [`${start} − ${start / 2} − ${start / 2} = 0`] },
              { value: start / (2 * n), why: `You divided by 2 × ${n}. But halving ${often} means dividing by 2 each time, and that makes ${2 ** n}.`, mistake: "square-is-double", work: [`2 × ${n} = ${2 * n}`, `${start} / ${2 * n} = ${num(start / (2 * n))}`] },
            ] : [
              { value: start, why: "You took half of the original amount in every half-life, so it was all gone after two. But the second one takes only half of what's left.", mistake: "same-amount", work: [`${start / 2} + ${start / 2} = ${start}`] },
              { value: start - start / (2 * n), why: `You divided by 2 × ${n}. But halving ${often} means dividing by 2 each time, and that makes ${2 ** n}.`, mistake: "square-is-double", work: [`${start} / ${2 * n} = ${num(start / (2 * n))}`, `${start} − ${num(start / (2 * n))} = ${num(start - start / (2 * n))}`] },
            ]),
          ],
          typed: { unit: "nanograms", hint: `How many half-lives is ${num(t)} ${unit}? Halve the amount that many times.` },
          solution: [`${num(t)} ${unit} is ${num(t)} / ${num(T)} = ${n} half-lives.`, `Halve ${start} ${often}: ${Array.from({ length: n + 1 }, (_, i) => num(start / 2 ** i)).join(", ")}.`, ...(ask === "left" ? [`So ${num(left)} nanograms are left.`] : [`${num(left)} nanograms are left, so ${start} − ${num(left)} = ${num(value)} have decayed.`])],
          sense: `You can also do it in one step. After ${n} half-lives 1/${2 ** n} is left, and ${start} / ${2 ** n} = ${num(left)}. The other atoms haven't vanished, they've turned into another kind.`,
          proof: () => (ask === "left" ? start * leftAfter(t, T) : start * (1 - leftAfter(t, T))),
        };
      }
      if (level === 2) {
        if (r.chance(0.5)) {
          const [atom, T] = r.pick([["uranium-235", 0.7], ["potassium-40", 1.25], ["uranium-238", 4.5]] as const), n = atom === "uranium-238" ? 1 : atom === "potassium-40" ? r.pick([1, 2, 3]) : r.pick([1, 2, 3, 4, 5]), k = 2 ** n - 1, age = round(n * T, 4), stone = atom === "uranium-238" ? "grain from a meteorite" : r.pick(["crystal from a piece of granite", "crystal from a lava flow", "grain from a meteorite", "crystal from a very old rock"]);
          if (n === 1 && r.chance(0.6)) return null;
          return {
            question: `The half-life of ${atom} is ${num(T)} billion years. In a ${stone}, for every atom of ${atom} there ${k === 1 ? "is now 1 atom" : `are now ${k} atoms`} of what it turns into. ${k === 1 ? "None of those atoms were" : "None of these were"} there at the start. How old is the ${stone.split(" ")[0]}?`,
            right: { value: age, why: `Out of every ${k + 1} atoms at the start, 1 is left. That takes ${many(n, "halving")}, so the age is ${n} × ${num(T)} = ${num(age)} billion years.` },
            wrong: [
              { value: round(k * T, 4), why: `You took one half-life for each of the ${k} atoms. But if ${k} have changed for every 1 that's left, then 1 out of ${k + 1} is left, and that takes only ${n} halvings.`, mistake: "grows-evenly", work: [`${k} × ${num(T)} = ${num(k * T)}`] },
              { value: round((2 * k * T) / (k + 1), 4), why: "You let the same number go in each half-life. But there are fewer atoms later on, so fewer of them decay.", mistake: "same-amount", work: [`${k}/${k + 1} is gone`, `${k}/${k + 1} / 0.5 × ${num(T)} = ${num((2 * k * T) / (k + 1))}`] },
              { value: n, why: `${n} is the number of half-lives, and each of them takes ${num(T)} billion years.`, mistake: "stopped-early", work: [`${chain(n)}: ${many(n, "halving")}`] },
              { value: (k + 1) * T, why: `You took 1 out of ${k + 1} to mean ${many(k + 1, "half-life", "half-lives")}. But each half-life halves what's there.`, mistake: "grows-evenly", work: [`${k + 1} × ${num(T)} = ${num((k + 1) * T)}`] },
            ],
            typed: { unit: "billion years", hint: `Every one of the ${k === 1 ? "changed atoms" : `${k} atoms`} was once ${atom}. So for each atom that's left, how many were there at the start?` },
            solution: [`Each changed atom was once ${atom}. So for every 1 that's left, there were ${k} + 1 = ${k + 1} at the start.`, `The fraction left is 1/${k + 1}. Halve until you get there: ${chain(n)}. That's ${many(n, "halving")}.`, `${n} × ${num(T)} = ${num(age)} billion years.`],
            sense: age > 4.4 ? "That's close to the age of the Earth, and meteorites really are that old. They're left over from the time when the planets formed." : "The Earth is about 4.6 billion years old, so that's possible.",
            proof: () => { let before = k + 1, t = 0; const step = 0.0005; while (before > 1) { before *= 1 - Math.LN2 * step; t += step; } return t * T; },
          };
        }
          const [atom, T, unit] = r.pick([...ATOMS, ["carbon-14", 5700, "years"]] as const), x = r.pick([0.5, 1.5, 2.5]), t = round(x * T, 5), left = 100 * 2 ** -x, whole = Math.floor(x), text = ["0.5 of a half-life", "one and a half half-lives", "two and a half half-lives"][whole];
          return {
            question: `The half-life of ${atom} is ${num(T)} ${unit}. What percentage of it is left after ${num(t)} ${unit}?`,
            right: { value: left, why: `That's ${text}. Half of a half-life leaves √½ = 0.707${whole ? `, and ${whole === 1 ? "a whole one leaves ½" : "two whole ones leave ¼"}. Together that's ${whole === 1 ? "0.5" : "0.25"} × 0.707 = ${num(left / 100)}` : ""}.` },
            wrong: [
              { value: 100 - left, why: "That's how much is gone. We want to know how much is left.", mistake: "other-part", work: [`100 − ${num(left)} = ${num(100 - left)}%`] },
              ...(x === 0.5 ? [{ value: 25, why: "You halved the 50% because the time is half as long. But after less time there has to be more left, not less.", mistake: "more-means-more", work: ["50% × ½ = 25%"] }, { value: 50, why: "That would be right after a whole half-life. Only half of that time has passed.", mistake: "one-left-out", work: ["One half-life leaves 50%."] }]
                : x === 1.5 ? [{ value: 25, why: "You took away 50% for the first half-life and 25% for the next half of one, as if the same amount decayed all the time.", mistake: "same-amount", work: ["100 − 50 − 25 = 25%"] }, { value: 50, why: "That's what is left after one half-life. You still need the extra half of one.", mistake: "one-left-out", work: ["One half-life leaves 50%."] }]
                  : [{ value: 25, why: "That's what is left after two half-lives. You still need the extra half of one.", mistake: "one-left-out", work: ["100, 50, 25"] }, { value: 0, why: "You took away the same 50% each time, so nothing was left after two half-lives. But each one takes only half of what's still there.", mistake: "same-amount", work: ["100 − 50 − 50 = 0"] }]),
            ],
            typed: { unit: "%", hint: "Two halves of a half-life in a row have to leave a half. Which number times itself gives ½?" },
            solution: [`${num(t)} / ${num(T)} = ${num(x)}, so the fraction left is (½)^${num(x)}.`, "Half of a half-life has to leave a fraction that gives ½ when you multiply it by itself. That's √½ = 0.707.", whole ? `${whole === 1 ? "The whole half-life leaves 0.5" : "The two whole half-lives leave 0.25"}. Together that's ${whole === 1 ? "0.5" : "0.25"} × 0.707 = ${num(left / 100)}.` : "Check: 0.707 × 0.707 = 0.5.", `So ${num(left)}% is left.`],
            sense: `That's between ${whole === 0 ? "100% at the start and 50% after one half-life" : whole === 1 ? "50% after one half-life and 25% after two" : "25% after two half-lives and 12.5% after three"}.`,
            proof: () => 100 * leftAfter(t, T),
          };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const atom = "uranium-235", T = 0.7, n = r.int(1, 5), m = r.int(n + 1, 6), u = r.pick([20, 30, 40, 50, 100, 200]), made = u * (2 ** n - 1), all = u * (2 ** m - 1), first = all - made;
        if (all > 20000) return null;
        return {
          question: `In a crystal, for every ${u} atoms of ${atom} there are now ${num(all)} atoms of the kind of lead it turns into. Its half-life is ${num(T)} billion years. Another measurement shows that ${num(first)} of these lead atoms were there from the beginning. How old is the crystal really?`,
          right: { value: round(n * T, 4), why: `Only ${num(all)} − ${num(first)} = ${num(made)} lead atoms come from ${atom}. So there were ${u} + ${num(made)} = ${num(u + made)} uranium atoms at the start, and 1/${2 ** n} of them are left. That's ${many(n, "half-life", "half-lives")}.` },
          wrong: [
            { value: round(m * T, 4), why: `You counted all the lead, as if the clock had started at zero. But ${num(first)} of those atoms were already there.`, mistake: "trusted-one-clock", work: [`${u} + ${num(all)} = ${num(u + all)}`, `${num(u + all)} / ${u} = ${2 ** m}, so ${m} half-lives`] },
            { value: round((m - n) * T, 4), why: "That's how much too old the crystal seems if nobody notices the lead it started with. We want the true age.", mistake: "other-part", work: [`${m} − ${n} = ${m - n}`, `${m - n} × ${num(T)} = ${num((m - n) * T)}`] },
            { value: round((2 ** n - 1) * T, 4), why: `You divided the new lead by the ${atom} and took the result as the number of half-lives.`, mistake: "grows-evenly", work: [`${num(made)} / ${u} = ${2 ** n - 1}`, `${2 ** n - 1} × ${num(T)} = ${num((2 ** n - 1) * T)}`] },
            { value: n, why: `${n} is the number of half-lives, and each of them takes ${num(T)} billion years.`, mistake: "stopped-early", work: [`${chain(n)}: ${many(n, "halving")}`] },
          ],
          typed: { unit: "billion years", hint: `First subtract the lead that was there from the start. Then ask how many atoms of ${atom} the crystal started with.` },
          solution: [`Only the lead that was made inside the crystal counts, and that's ${num(all)} − ${num(first)} = ${num(made)} atoms.`, `Each of them was once ${atom}, so at the start there were ${u} + ${num(made)} = ${num(u + made)} atoms of it.`, `Now ${u} of ${num(u + made)} are left, which is 1/${2 ** n}. That's ${many(n, "halving")}.`, `${n} × ${num(T)} = ${num(n * T)} billion years.`],
          sense: `Without the correction, you'd think the crystal was ${num(m * T)} billion years old, which is too old.`,
          proof: () => timeUntil(u / (u + made), T),
        };
      }
      if (kind === 1) {
        const k = r.pick([3, 4, 5, 6]), what = r.pick(["A piece of coal", "A dinosaur bone", "A lump of peat", "Wood from a tree that died 200,000 years ago"]), how = r.pick(["Moss has grown on it", "Roots have grown through it", "It was treated with glue made from milk", ...(k > 4 ? ["People have handled it with bare fingers for years"] : [])]);
        const fresh = r.chance(0.5) ? `1 atom of carbon in ${2 ** k}` : `${num(100 / 2 ** k)}% of its carbon`;
        return {
          question: `${what} is so old that it has no carbon-14 of its own left. ${how}, and now ${fresh} is fresh carbon from living things. What age does a carbon-14 measurement give? The half-life is 5,700 years.`,
          right: { value: k * C14, why: `The fresh carbon brings in 1/${2 ** k} of the carbon-14 that living things have. That looks like ${k} halvings, so ${k} × 5,700 = ${num(k * C14)} years.` },
          wrong: [
            { value: 2 ** k * C14, why: `You took 1/${2 ** k} to mean ${2 ** k} half-lives. But each half-life halves what's there, so ${k} are enough.`, mistake: "grows-evenly", work: [`${2 ** k} × 5,700 = ${num(2 ** k * C14)} years`] },
            { value: C14 * 2 * (1 - 1 / 2 ** k), why: "You let the same amount go in every stretch of time. But each half-life takes half of what's left.", mistake: "same-amount", work: [`${num(100 - 100 / 2 ** k)}% seems to be gone`, `${num(100 - 100 / 2 ** k)} / 50 × 5,700 = ${num(C14 * 2 * (1 - 1 / 2 ** k))} years`] },
            { value: C14 / 2 ** k, why: "You let a little carbon-14 mean a short time. It's the other way around, because the less there is, the older the thing looks.", mistake: "more-means-more", work: [`5,700 / ${2 ** k} = ${num(C14 / 2 ** k)} years`] },
          ],
          typed: { unit: "years", hint: "How much carbon-14 is there, compared with something alive? What would the clock say about that fraction?" },
          solution: ["Its own carbon-14 is gone, so all the carbon-14 we find comes from the fresh carbon.", `The fresh part is 1/${2 ** k} of the carbon, so the sample has 1/${2 ** k} of the carbon-14 of a living thing.`, `The clock takes this for decay: ${chain(k)}, which is ${k} halvings.`, `${k} × 5,700 = ${num(k * C14)} years.`],
          sense: "The true age is far greater. A little fresh carbon makes an old thing look young, so samples have to be cleaned very carefully.",
          proof: () => timeUntil(1 / 2 ** k, C14),
        };
      }
      // Two clocks in one crystal: what the slow one shows when the fast one has gone through n half-lives.
      const n = r.int(1, 6), age = 0.7 * n, left = 100 * 2 ** (-age / 4.5), rest = 2 ** n, u = r.pick([10, 20, 25, 40, 50, 100]), lead = u * (rest - 1);
      return {
        question: `One crystal contains two clocks. For every ${u} atoms of uranium-235 (half-life 0.7 billion years) there are now ${num(lead)} atoms of the lead it makes, and none of that lead was there at the start. If both clocks agree, what percentage of the uranium-238 (half-life 4.5 billion years) is left?`,
        right: { value: left, why: `${u} of ${num(u + lead)} are left, so ${many(n, "half-life has", "half-lives have")} passed, or ${num(age)} billion years. For uranium-238 that's ${num(age)} / 4.5 = ${num(age / 4.5)} of a half-life, and ½ to that power is ${num(left / 100)}.` },
        wrong: [
          { value: 100 / rest, why: "That's how much uranium-235 is left. The other kind lasts much longer, so more of it is still there.", mistake: "stopped-early", work: [`${u} / ${num(u + lead)} = ${num(100 / rest)}%`] },
          { value: 100 - left, why: "That's how much has decayed. We want to know how much is left.", mistake: "other-part", work: [`100 − ${num(left)} = ${num(100 - left)}%`] },
          { value: (100 * age) / 4.5, why: `${num(age / 4.5)} is the part of a half-life that has passed. It isn't the fraction that's left.`, mistake: "stopped-early", work: [`${num(age)} / 4.5 = ${num(age / 4.5)}`] },
          { value: 100 / 2 ** (4.5 / age), why: "You turned the fraction over. It should be the time that has passed divided by the half-life.", mistake: "upside-down", work: [`4.5 / ${num(age)} = ${num(4.5 / age)}`, `(½)^${num(4.5 / age)} = ${num(2 ** (-4.5 / age))}`] },
        ],
        typed: { unit: "%", hint: "The first clock gives you the age. Then use share left = (½)^(t/T) for the second one. You can do the power on a calculator." },
        solution: [`On the first clock, ${u} of the ${u} + ${num(lead)} = ${num(u + lead)} atoms at the start are left, which is 1/${rest}. That's ${many(n, "half-life", "half-lives")}.`, `So the age is ${n} × 0.7 = ${num(age)} billion years.`, `On the second clock, t / T = ${num(age)} / 4.5 = ${num(age / 4.5)}.`, `Share left = (½)^${num(age / 4.5)} = ${num(left / 100)}, so ${num(left)}%.`],
        sense: "On the slow clock less than one half-life has passed, so more than half of it has to be left.",
        proof: () => { const t = timeUntil(1 / rest, 0.7); return 100 * leftAfter(t, 4.5); },
      };
    },
  },
  {
    id: "thin-triangle", name: "Two views and a thin triangle",
    spot: "You look at something from two places and it seems to shift, or it looks a certain number of degrees wide. You want to know how far away it is, how large it is, or which of two things is closer.",
    teach: [
      "Cut a very thin slice from a very large pizza, just one degree wide. The whole pizza has 360 slices like that. If the crust of your slice is 1 cm long, how far is it from the crust to the tip? The whole crust is 360 cm around, and that's 2π times the distance to the middle. So the tip is 360 / 6.28 = 57 cm away.",
      "That's the one number to remember: at 1 degree, the slice is 57 times as long as its crust. If the slice is 2 degrees wide with the same 1 cm of crust, it comes from a smaller pizza, and the tip is only 28.5 cm away. At half a degree it's 114 cm.",
      "Now put a star at the tip and your two eyes at the ends of the crust. You can measure the distance between your eyes, and you can measure the angle. That gives you the long side without ever going there.",
      "It works the other way around too. Imagine you're sitting at the tip yourself. If something far away looks 1 degree wide, it's 57 times as far away as it is wide.",
    ],
    plan: [
      "Find the short side, which is the distance between the two places or the width of the thing.",
      "Find the angle in degrees.",
      "Distance = 57 × short side / angle. Check that a larger angle gives you a smaller distance.",
      "If you want the short side, turn it around: distance × angle / 57.",
      "For two stars seen from the same two places, you don't need the 57. Twice the shift means half the distance.",
    ],
    say: {
      ask: "How can anybody know the distance to a star without going there?",
      points: ["Look at it from two places that are far apart", "It seems to shift against the stars far behind it", "The closer it is, the more it shifts", "The shift and the distance between the two places give you the long side of the triangle"],
      model: "You look at it twice, half a year apart. By then the Earth has moved to the other side of the Sun, 300 million kilometers away. A nearby star seems to have shifted a tiny bit against the ones far behind it, just as your finger jumps when you change eyes, and the closer the star, the larger the jump. The two places and the star make a long thin triangle. I know its short side and I can measure the angle at the tip, so I can work out the long side.",
    },
    step: "Distances you cannot walk",
    make: (r, level): Made | null => {
      /** The exact triangle, without the shortcut with 57. */
      const farAway = (short: number, degrees: number) => short / (2 * Math.tan((degrees * Math.PI) / 360));
      if (level === 1) {
        const [story, end, shorts, angles, unit] = r.pick([
          ["looks at a pencil with one eye and then with the other. The eyes are SHORT cm apart, and the pencil jumps by ANGLE against the houses far down the street", "How far away is the pencil?", [6, 6.2, 6.4, 6.6], [2, 3, 4, 5, 6], "cm"],
          ["looks at a lighthouse from two ends of a pier SHORT m long. At night its lamp shifts by ANGLE against the stars", "How far away is the lighthouse?", [50, 80, 120, 150, 200], [1.5, 2, 3, 4, 5], "m"],
          ["looks at a balloon from two hills SHORT m apart. From one hill to the other, the balloon shifts by ANGLE against the mountains far behind it", "How far away is the balloon?", [100, 200, 300, 400], [1.5, 2, 2.5, 4, 5], "m"],
          ["sees a tree on the far side of a lake. From a place SHORT m farther along the shore, the tree has shifted by ANGLE against the mountains far behind it", "How far away is the tree?", [10, 15, 20, 30], [0.5, 1.5, 2, 3], "m"],
          ["sees a tower from two windows of a house, SHORT m apart. The tower shifts by ANGLE against the hills far behind it", "How far away is the tower?", [8, 10, 12, 16], [0.4, 0.5, 0.8, 2], "m"],
        ] as const), who = r.pick(PEOPLE), b = r.pick(shorts), angle = r.pick(angles), d = (57 * b) / angle, deg = `${num(angle)} degrees`;
        return {
          question: `${who} ${story.replace("SHORT", num(b)).replace("ANGLE", deg)}. ${end}`,
          right: { value: d, why: `At 1 degree it would be 57 × ${num(b)} = ${num(57 * b)} ${unit} away. The shift is ${num(angle)} degrees, so it's ${num(57 * b)} / ${num(angle)} = ${num(d)} ${unit}.` },
          wrong: [
            { value: 57 * b * angle, why: "You multiplied by the angle. But a larger shift means that the thing is closer, so divide.", mistake: "more-means-more", work: [`57 × ${num(b)} × ${num(angle)} = ${num(57 * b * angle)} ${unit}`] },
            { value: 57 * b, why: `That would be right for a shift of 1 degree, but here it's ${num(angle)} degrees.`, mistake: "stopped-early", work: [`57 × ${num(b)} = ${num(57 * b)} ${unit}`] },
            { value: b / angle, why: "You left out the 57. At 1 degree the long side isn't as long as the short side, it's 57 times as long.", mistake: "one-left-out", work: [`${num(b)} / ${num(angle)} = ${num(b / angle)} ${unit}`] },
            { value: (57 * angle) / b, why: "You switched the two numbers. You have to multiply by the short side and divide by the angle.", mistake: "upside-down", work: [`57 × ${num(angle)} / ${num(b)} = ${num((57 * angle) / b)}`] },
          ],
          typed: { unit, hint: `At 1 degree, the thing is 57 times as far away as the two places are apart. Is it closer or farther at ${num(angle)} degrees?` },
          solution: [`The short side of the triangle is ${num(b)} ${unit}, and the angle at the far tip is ${num(angle)} degrees.`, `At 1 degree the long side would be 57 times the short one: 57 × ${num(b)} = ${num(57 * b)} ${unit}.`, `At ${num(angle)} degrees it's ${angle > 1 ? `${num(angle)} times shorter` : "longer, because the triangle is thinner"}: ${num(57 * b)} / ${num(angle)} = ${num(d)} ${unit}.`],
          sense: `The triangle really is long and thin, ${num(d / b, 2)} times as long as it is wide.`,
          proof: () => farAway(b, angle),
        };
      }
      if (level === 2) {
        if (r.chance(0.5)) {
          const k = r.pick([2, 3, 4, 5, 6, 10]), near = r.pick([4.2, 6, 8, 8.6, 10, 11.4, 12, 16, 20, 25]), far = round(near * k, 4), askFar = r.chance(0.6), value = askFar ? far : near, given = askFar ? near : far, [a, b] = r.pick([["A", "B"], ["X", "Y"], ["P", "Q"]] as const);
          return {
            question: askFar ? `Over six months star ${a} shifts ${times(k)} as much as star ${b}. Star ${a} is ${num(near)} light-years away. How far away is star ${b}?` : `Over six months star ${a} shifts ${times(k)} as much as star ${b}. Star ${b} is ${num(far)} light-years away. How far away is star ${a}?`,
            right: { value, why: `The triangle has the same short side for both. ${capital(times(k))} the shift means 1/${k} of the distance, so ${askFar ? `${b} is ${times(k)} as far away, at ${k} × ${num(near)}` : `${a} is at ${num(far)} / ${k}`} = ${num(value)} light-years.` },
            wrong: [
              { value: askFar ? near / k : far * k, why: `You let the ${askFar ? "smaller shift mean the smaller distance" : "larger shift mean the larger distance"}. But think of your finger, which jumps the most when it's close to your nose.`, mistake: "more-means-more", work: [askFar ? `${num(near)} / ${k} = ${num(near / k)}` : `${num(far)} × ${k} = ${num(far * k)}`] },
              { value: askFar ? near * k * k : far / (k * k), why: `You used the square of ${k}. That belongs to brightness, but a shift goes with the distance itself.`, mistake: "mixed-methods", work: [askFar ? `${k} × ${k} × ${num(near)} = ${num(near * k * k)}` : `${num(far)} / (${k} × ${k}) = ${num(far / (k * k))}`] },
              { value: k, why: `${k} is how many times as far away one of them is as the other. Now use the ${num(given)} light-years.`, mistake: "stopped-early" },
            ],
            typed: { unit: "light-years", hint: "Which of the two is closer, the one with the large shift or the one with the small shift?" },
            solution: ["We see both stars from the same two places, so the short side of the triangle is the same.", `The star with the larger shift is the closer one, and that's ${a}.`, `Distance = 57 × short side / angle, so ${times(k)} the angle means 1/${k} of the distance.`, askFar ? `${b} is ${times(k)} as far away as ${a}: ${k} × ${num(near)} = ${num(far)} light-years.` : `${a} is at 1/${k} of the distance of ${b}: ${num(far)} / ${k} = ${num(near)} light-years.`],
            sense: `Check that the order is right. ${a} shifts more, so it should be closer, and it is: ${num(near)} against ${num(far)} light-years.`,
            proof: () => { const base = 0.01, angleOf = (d: number) => (2 * Math.atan(base / 2 / d) * 180) / Math.PI; return askFar ? solve((d) => angleOf(near) - k * angleOf(d), near / 2, near * 200) : solve((d) => angleOf(d) - k * angleOf(far), far / 200, far * 2); },
          };
        }
          const [thing, d, unit, angles, out, per] = r.pick([["The Moon is 384,000 km away and looks", 384000, "km", [0.52], "km", 1], ["The Sun is 150 million km away and looks", 150, "million km", [0.53], "million km", 1], ["A ship is 4,000 m away, and from the side it looks", 4000, "m", [1.5, 2, 2.5, 3], "m", 1], ["A mountain hut is 1,200 m away and looks", 1200, "m", [0.4, 0.5, 0.6, 0.8], "m", 1], ["A cloud is 6,000 m away and looks", 6000, "m", [4, 5, 6], "m", 1], ["A bridge is 2,500 m away and looks", 2500, "m", [3, 4, 5, 6], "m", 1], ["An island is 12 km away and looks", 12, "km", [2, 3, 4, 5], "km", 1], ["Jupiter was 630 million km away when it looked", 630, "million km", [0.013], "million km", 1], ["A crater on the Moon, 384,000 km away, looks", 384000, "km", [0.01, 0.015, 0.02, 0.03], "km", 1]] as const), angle = r.pick(angles), w = (d * angle) / 57 / per, long = /ship|bridge/.test(thing), wide = long ? "long" : "wide", size = long ? "length" : "width";
          return {
            question: `${thing} ${num(angle)} degrees ${wide}. How ${wide} is it really?`,
            right: { value: w, why: `Something that looks 1 degree ${wide} has a ${size} of 1/57 of its distance. This looks ${num(angle)} degrees ${wide}, so it's ${num(d)} × ${num(angle)} / 57 = ${num(w)} ${out}.` },
            wrong: [
              { value: d / 57, why: `That would be right if it looked 1 degree ${wide}, but it looks ${num(angle)} degrees ${wide}.`, mistake: "stopped-early", work: [`${num(d)} / 57 = ${num(d / 57)} ${out}`] },
              { value: d / 57 / angle, why: `You divided by the angle. But if something looks ${long ? "longer" : "wider"} at the same distance, it is ${long ? "longer" : "wider"}, so multiply.`, mistake: "upside-down", work: [`${num(d)} / 57 / ${num(angle)} = ${num(d / 57 / angle)} ${out}`] },
              { value: 57 * d * angle, why: "You multiplied by 57, which takes you from the short side to the long one. Here you know the long side, and the short one has to come out smaller.", mistake: "upside-down", work: [`57 × ${num(d)} × ${num(angle)} = ${num(57 * d * angle)}`] },
              { value: d * angle, why: `You left out the 57. At 1 degree the ${size} is only 1/57 of the distance.`, mistake: "one-left-out", work: [`${num(d)} × ${num(angle)} = ${num(d * angle)}`] },
            ],
            typed: { unit: out, hint: `Now you're sitting at the tip of the thin triangle. The distance is the long side, and the ${size} is the short one.` },
            solution: [`Here you're at the far tip of the triangle, so the distance is the long side and the ${size} is the short side.`, `At 1 degree the short side is 1/57 of the long one: ${num(d)} / 57 = ${num(d / 57)} ${unit}.`, `At ${num(angle)} degrees it's ${num(angle)} times that: ${num(d)} × ${num(angle)} / 57 = ${num(w)} ${out}.`],
            sense: `The ${size} should come out much smaller than the distance, and it does: ${num(w)} against ${num(d)} ${unit}.`,
            proof: () => solve((q) => ((2 * Math.atan(q / 2 / d) * 180) / Math.PI) - angle, 0, d),
          };
      }
      if (r.chance(0.5)) {
        const [star, shift, ly] = r.pick([["Proxima Centauri", "0.000427", 4.24], ["Barnard's Star", "0.000304", 5.96], ["Sirius", "0.000211", 8.6], ["Epsilon Eridani", "0.000173", 10.5], ["61 Cygni", "0.000159", 11.4], ["Tau Ceti", "0.000152", 11.9], ["Altair", "0.000108", 16.7], ["Vega", "0.0000723", 25], ["Procyon", "0.000158", 11.5], ["Pollux", "0.0000537", 33.8], ["Arcturus", "0.0000493", 36.7]] as const), angle = Number(shift), km = (57 * 3e8) / angle, years = km / 9.5e12, half = r.chance(0.35);
        const given = half ? (angle / 2).toFixed(shift.length).replace(/0+$/, "") : shift;
        return {
          question: half ? `Star catalogs give only half of the shift a star makes in six months. That half goes with the distance from the Sun to the Earth, 150 million km. For the star ${star} it's ${given} degrees. How many light-years away is it? One light-year is 9.5 × 10¹² km.` : `Seen from the two sides of the Earth's orbit, 300 million km apart, the star ${star} shifts by ${shift} degrees. How many light-years away is it? One light-year is 9.5 × 10¹² km.`,
          right: { value: years, why: `The distance is 57 × ${half ? 150 : 300} million / ${given} = ${num(km, 4)} km. Divide that by 9.5 × 10¹² km and you get ${num(years)} light-years.` },
          wrong: [
            half ? { value: 2 * years, why: "You used the 300 million km across the whole orbit. But this angle goes with half of that, 150 million km.", mistake: "one-left-out", work: [`57 × 300 million / ${given} = ${num(2 * km, 4)} km`, `${num(2 * km, 4)} / (9.5 × 10¹²) = ${num(2 * years)}`] } : { value: years / 2, why: "You used the 150 million km from the Sun to the Earth. But in six months we get to the other side of the Sun, which is twice as far.", mistake: "one-left-out", work: [`57 × 150 million / ${given} = ${num(km / 2, 4)} km`, `${num(km / 2, 4)} / (9.5 × 10¹²) = ${num(years / 2)}`] },
            { value: km / 1e12, why: "That's the distance in trillions of kilometers. You still have to find how many light-years that is.", mistake: "stopped-early", work: [`57 × ${half ? 150 : 300} million / ${given} = ${num(km, 4)} km`] },
            { value: years / 57, why: "You left out the 57. At 1 degree the long side is already 57 times the short one.", mistake: "one-left-out", work: [`${half ? 150 : 300} million / ${given} = ${num(km / 57, 4)} km`, `${num(km / 57, 4)} / (9.5 × 10¹²) = ${num(years / 57)}`] },
          ],
          typed: { unit: "light-years", hint: "It's the same rule as for a finger, 57 times the short side divided by the angle. Then find how many light-years that is." },
          solution: [`The short side is ${half ? "150 million km, or 1.5" : "300 million km, or 3"} × 10⁸ km. The angle is ${given} degrees.`, `Distance = 57 × ${half ? 1.5 : 3} × 10⁸ / ${given} = ${num(km, 4)} km.`, `One light-year is 9.5 × 10¹² km. So ${num(km, 4)} / (9.5 × 10¹²) = ${num(years)} light-years.`],
          sense: `The best measurements give ${num(ly)} light-years. The nearest star beyond the Sun is 4.2 light-years away, so anything smaller than that can't be right.`,
          proof: () => farAway(3e8, angle) / 9.5e12,
        };
      }
      const k = r.pick([2, 3, 4, 5, 6, 10]), q = r.pick([1, 1, 4, 9]), [a, b] = r.pick([["A", "B"], ["X", "Y"], ["P", "Q"]] as const), value = (k * k) / q;
      if (Math.abs(value - 1) < 0.1 || (q > 1 && !Number.isInteger(value))) return null;
      return {
        question: `Star ${a} shifts ${times(k)} as much as star ${b} over six months. ${q === 1 ? "They look equally bright." : `In the sky ${a} looks ${q} times as bright as ${b}.`} How many times as much light as ${a} does ${b} really give off?`,
        right: { value, why: `${b} is ${times(k)} as far away, and at that distance light is ${k} × ${k} = ${k * k} times weaker. ${q === 1 ? `To look equally bright, ${b} has to give off ${k * k} times as much.` : `But it looks only ${q} times fainter, so it gives off ${k * k} / ${q} = ${num(value)} times as much.`}` },
        wrong: [
          { value: k / q, why: `You used ${k} for the light too. The shift goes with the distance, but the light goes with its square.`, mistake: "mixed-methods", work: [`${b} is ${times(k)} as far, so ${times(k)} the light${q === 1 ? "" : `, and ${k} / ${q} = ${num(k / q)}`}`] },
          { value: (2 * k) / q, why: `The square of ${k} is ${k} × ${k}, not 2 × ${k}.`, mistake: "square-is-double", work: [`2 × ${k} = ${2 * k}${q === 1 ? "" : `, and ${2 * k} / ${q} = ${num((2 * k) / q)}`}`] },
          ...(q === 1 ? [{ value: 1 / (k * k), why: `You took ${a} to be the one that's farther away. But the larger shift belongs to the closer star.`, mistake: "more-means-more", work: [`1 / (${k} × ${k}) = ${num(1 / (k * k))}`] }] : [{ value: k * k, why: `That would be right if both looked equally bright. But ${a} looks ${q} times as bright.`, mistake: "one-left-out", work: [`${k} × ${k} = ${k * k}`] }, { value: k * k * q, why: `You used the ${q} the wrong way around. ${b} looks fainter, so it needs to give off less light, not more.`, mistake: "upside-down", work: [`${k * k} × ${q} = ${k * k * q}`] }]),
        ],
        typed: { unit: "times", hint: "It takes two steps. The shifts tell you how much farther away one star is. Then ask what that distance does to its light." },
        solution: [`${a} has the larger shift, so it's the closer one, and ${b} is ${times(k)} as far away.`, `Light spreads out over an area, so at ${times(k)} the distance it's ${k} × ${k} = ${k * k} times weaker.`, q === 1 ? `But ${b} still looks as bright as ${a}, so it has to give off ${k * k} times as much light.` : `If they both gave off the same light, ${b} would look ${k * k} times fainter. It looks only ${q} times fainter.`, ...(q === 1 ? [] : [`So it gives off ${k * k} / ${q} = ${num(value)} times as much.`])],
        sense: "This is how astronomers found out how different stars are. Some give off thousands of times as much light as the Sun.",
        proof: () => { const ball = (d: number) => area((t) => 2 * Math.PI * d * d * Math.sin(t), 0, Math.PI, 200); return ball(k) / ball(1) / q; },
      };
    },
  },
  {
    id: "faint-light", name: "Farther means fainter, by the square",
    spot: "Two lamps or stars of the same kind don't look equally bright, or you see one lamp from two distances. You want a distance or a brightness.",
    teach: [
      "Hold a can of spray paint 10 cm from a wall and press for one second. You get a small round spot, thick with paint. Now do the same from 20 cm away. The spot is twice as wide and also twice as high, so the same paint covers four times the area, and everywhere it's only a quarter as thick.",
      "From 30 cm the spot is three times as wide and three times as high. That's nine times the area, with a ninth of the paint in each place. Light does the same on its way from a lamp or a star. It doesn't get tired, it just gets spread out.",
      "So the brightness falls with the square of the distance. If you turn that around, you have a ruler for the sky. Say a star of the same kind looks 100 times fainter. Which number times itself gives 100? It's ten, so the star is ten times as far away.",
      "The rule compares how bright things look. If the two stars don't give off the same light to begin with, you have to count that difference too.",
    ],
    plan: [
      "Do the two really give off the same light? If not, write down by what factor they differ.",
      "From distance to brightness: find how many times as far away it is and multiply that by itself. That's how many times fainter it looks.",
      "From brightness to distance: find how many times fainter it looks and take the square root.",
      "Multiply the distance you know by that number.",
      "Check the direction. If two lamps are equally strong, the fainter one is farther away.",
    ],
    say: {
      ask: "Why does a lamp twice as far away look four times fainter, and not just twice?",
      points: ["The light spreads out as it travels", "At twice the distance the beam is twice as wide and twice as high", "So the same light covers four times the area", "Each spot, including your eye, gets a quarter of it"],
      model: "The light spreads out as it travels. At twice the distance the beam is twice as wide, and it's also twice as high, so the same light covers four times the area. My eye is only a small spot in that area, and it catches just a quarter of what it caught before. None of the light got lost. It just has more room to fill.",
    },
    step: "When the triangle gets too thin",
    make: (r, level): Made | null => {
      /** The area of a ball of light, added up from thin rings. */
      const ball = (d: number) => area((t) => 2 * Math.PI * d * d * Math.sin(t), 0, Math.PI, 60);
      if (level === 1) {
        const [lamp, near, unit, most] = r.pick([["a candle", [1, 2, 3, 5], "m", 100], ["a street lamp", [5, 8, 10, 20], "m", 400], ["the headlight of a motorcycle", [20, 40, 50, 100], "m", 2000], ["a flashlight", [2, 3, 4, 10], "m", 200], ["a lantern on a boat", [10, 20, 25, 50], "m", 1000], ["a campfire", [4, 5, 10, 15], "m", 500]] as const), k = r.pick([2, 3, 4, 5, 6, 8, 10, 1.5, 2.5]), a = r.pick(near), b = round(a * k, 4), who = r.pick(PEOPLE);
        if (b > most) return null;
        if (r.chance(0.55)) return {
          question: `${who} sees ${lamp} from ${num(a)} ${unit} away, and then from ${num(b)} ${unit} away. How many times fainter does it look from there?`,
          right: { value: k * k, why: `${num(b)} ${unit} is ${times(k)} as far. There the light covers ${num(k)} × ${num(k)} = ${num(k * k)} times the area, so it looks ${num(k * k)} times fainter.` },
          wrong: [
            { value: k, why: `You let the light fade evenly with the distance. But it spreads out sideways and also up and down, so the ${num(k)} counts twice.`, mistake: "grows-evenly", work: [`${num(b)} / ${num(a)} = ${num(k)}`] },
            { value: 2 * k, why: `Squared means ${num(k)} × ${num(k)}, not 2 × ${num(k)}.`, mistake: "square-is-double", work: [`2 × ${num(k)} = ${num(2 * k)}`] },
            { value: 1 / (k * k), why: "That's the fraction of the light that's left. Turn it over, and you have how many times fainter it looks.", mistake: "upside-down", work: [`1 / ${num(k * k)} = ${num(1 / (k * k))}`] },
          ],
          typed: { unit: "times", hint: "How many times as far away is it? Remember that light spreads out in two directions." },
          solution: [`Compare the distances: ${num(b)} / ${num(a)} = ${num(k)}.`, `At ${times(k)} the distance, the light covers an area that's ${times(k)} as wide and ${times(k)} as high.`, `${num(k)} × ${num(k)} = ${num(k * k)}, so it looks ${num(k * k)} times fainter.`],
          sense: "The light itself hasn't gotten weaker. There's just more area for it to cover.",
          proof: () => ball(b) / ball(a),
        };
        return {
          question: `${who} knows that ${lamp} is ${num(a)} ${unit} away. Another one exactly like it looks ${num(k * k)} times fainter. How far away is that one?`,
          right: { value: b, why: `Which number times itself gives ${num(k * k)}? It's ${num(k)}, so the other one is ${num(k)} × ${num(a)} = ${num(b)} ${unit} away.` },
          wrong: [
            { value: a * k * k, why: `You took ${num(k * k)} times fainter to mean ${num(k * k)} times as far. But light fades with the square of the distance, so it doesn't have to be nearly that far.`, mistake: "grows-evenly", work: [`${num(k * k)} × ${num(a)} = ${num(a * k * k)} ${unit}`] },
            { value: (a * k * k) / 2, why: `You took half of ${num(k * k)}. But the square root of ${num(k * k)} is ${num(k)}.`, mistake: "square-is-double", work: [`${num(k * k)} / 2 = ${num((k * k) / 2)}`, `${num((k * k) / 2)} × ${num(a)} = ${num((a * k * k) / 2)} ${unit}`] },
            { value: k, why: `${num(k)} is how many times as far away it is. Now multiply that by the ${num(a)} ${unit}.`, mistake: "stopped-early", work: [`√${num(k * k)} = ${num(k)}`] },
          ],
          typed: { unit, hint: `Which number times itself gives ${num(k * k)}?` },
          solution: [`Light fades with the square of the distance, so the distance goes with the square root of ${num(k * k)}.`, `√${num(k * k)} = ${num(k)}, because ${num(k)} × ${num(k)} = ${num(k * k)}.`, `${num(k)} × ${num(a)} = ${num(b)} ${unit}.`],
          sense: "It looks fainter, so it has to be farther away than the first one.",
          proof: () => solve((q) => ball(q) / ball(a) - k * k, a / 2, a * 300),
        };
      }
      if (level === 2) {
        if (r.chance(0.6)) {
          const k = r.pick([3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30, 40, 50, 100]), beats = r.chance(0.35), near = beats ? r.pick([500, 800, 900, 1000, 1200, 1500, 2000]) : r.pick([4.2, 6, 8, 9, 10, 12, 15, 16, 20, 25]), far = round(near * k, 4), F = k * k, sort = beats ? "Two stars swell and shrink in the same slow rhythm, so they really give off the same light." : r.pick(["Two stars have the same color and are exactly the same type.", "Two stars are twins in every way."]);
          return {
            question: `${sort} The near one is ${num(near)} light-years away. The other looks ${num(F)} times fainter. How far away is the faint one?`,
            right: { value: far, why: `${k} × ${k} = ${num(F)}, so it's ${k} times as far away, and ${k} × ${num(near)} = ${num(far)} light-years.` },
            wrong: [
              { value: near * F, why: `You took ${num(F)} times fainter to mean ${num(F)} times as far. But light fades with the square of the distance.`, mistake: "grows-evenly", work: [`${num(F)} × ${num(near)} = ${num(near * F)}`] },
              { value: k, why: `${k} is how many times as far away it is. Now multiply that by the ${num(near)} light-years of the near one.`, mistake: "stopped-early", work: [`√${num(F)} = ${k}`] },
              { value: (near * F) / 2, why: `You took half of ${num(F)}. What you need is the number that gives ${num(F)} when you multiply it by itself.`, mistake: "square-is-double", work: [`${num(F)} / 2 = ${num(F / 2)}`, `${num(F / 2)} × ${num(near)} = ${num((near * F) / 2)}`] },
              { value: near / k, why: "You divided, and that would put the fainter star closer than its twin.", mistake: "more-means-more", work: [`${num(near)} / ${k} = ${num(near / k)}`] },
            ],
            typed: { unit: "light-years", hint: `Brightness falls off as the square of the distance. Which number times itself is ${num(F)}?` },
            solution: ["The two give off the same light, so the difference comes from the distance alone.", `Brightness falls off as the square of the distance, so it's √${num(F)} = ${k} times as far away.`, `${k} × ${num(near)} = ${num(far)} light-years.`],
            sense: `It's farther away than the near one, as a fainter twin has to be. But ${k} times as far is much less than ${num(F)} times.`,
            proof: () => solve((q) => ball(q) / ball(near) - F, near / 2, near * 500),
          };
        }
          const [planet, far] = r.pick([["Mercury", 0.39], ["Venus", 0.72], ["Mars", 1.52], ["Jupiter", 5.2], ["Saturn", 9.6], ["Uranus", 19.2], ["Neptune", 30], ["a comet", r.pick([0.5, 2, 3, 4, 6, 12])], ["the asteroid Ceres", 2.77]] as const), here = 1360, value = here / (far * far);
          return {
            question: `Just above the Earth's air, sunlight brings about ${num(here)} watts to each square meter that faces it. ${capital(planet)} is ${far === 0.5 ? "half" : times(far)} as far from the Sun as we are. How many watts does a square meter get there?`,
            right: { value, why: `At ${num(far)} times the distance, the light covers ${num(far)}² = ${num(far * far)} times the area. So a square meter gets ${num(here)} / ${num(far * far)} = ${num(value)} W.` },
            wrong: [
              { value: here / far, why: `You divided by ${num(far)} only once. Light spreads out in two directions, so you have to divide twice.`, mistake: "grows-evenly", work: [`${num(here)} / ${num(far)} = ${num(here / far)} W`] },
              { value: here * far * far, why: `You multiplied. But ${far > 1 ? "farther from the Sun there has to be less light, not more" : "closer to the Sun there has to be more light, not less"}.`, mistake: "upside-down", work: [`${num(here)} × ${num(far * far)} = ${num(here * far * far)} W`] },
              { value: here / (2 * far), why: `${num(far)} squared is ${num(far)} × ${num(far)}, not 2 × ${num(far)}.`, mistake: "square-is-double", work: [`${num(here)} / ${num(2 * far)} = ${num(here / (2 * far))} W`] },
            ],
            typed: { unit: "W", hint: "Picture a ball around the Sun, with all the sunlight spread over its surface. How does the area of that ball change with the distance?" },
            solution: ["The sunlight spreads out over a ball around the Sun, and the ball gets larger with the distance.", `At ${num(far)} times the distance, the area of the ball is ${num(far)} × ${num(far)} = ${num(far * far)} times as large.`, `So each square meter gets ${num(here)} / ${num(far * far)} = ${num(value)} W.`],
            sense: far > 4 ? "That's so little that spacecraft out there need huge solar panels or another source of power." : far > 1 ? "That's less than here, but still enough for solar panels." : "That's more than we get, because it's closer to the Sun.",
            proof: () => (here * ball(1)) / ball(far),
          };
      }
      const kind = r.int(0, 3);
      if (kind === 3) {
        // An error on the lowest rung of the ladder.
        const k = r.pick([0.8, 0.9, 1.1, 1.2, 1.25, 1.5, 2]), said = r.pick([1.5, 2, 2.4, 3, 4, 5, 6, 8, 10, 12, 20]), real = said * k, off = k > 1 ? "farther away" : "closer";
        return {
          question: `Triangles gave the distances to near stars, and from those we learned how much light a pulsing star really gives off. With pulsing stars, a galaxy was then found to be ${num(said)} million light-years away. Now better triangles show that all the near stars are really ${times(k)} as far away as we thought. How far away is the galaxy?`,
          right: { value: real, why: `We measured everything else with the near stars. If they're ${times(k)} as far away as we thought, so is the galaxy: ${num(k)} × ${num(said)} = ${num(real)} million light-years.` },
          wrong: [
            { value: said, why: "Nobody measured the galaxy by itself. Its distance came from comparing it with the near stars, so if they move, it moves too.", mistake: "one-left-out", work: ["Only the near stars have changed."] },
            { value: said / k, why: `You turned it the wrong way. The near stars are ${off} than we thought, so the galaxy is too.`, mistake: "found-or-true", work: [`${num(said)} / ${num(k)} = ${num(said / k)}`] },
            { value: said * k * k, why: `The square of ${num(k)} belongs to the light. The stars really give off ${num(k * k)} times as much as we thought, but to get from light to distance you take the square root again.`, mistake: "mixed-methods", work: [`${num(k)} × ${num(k)} = ${num(k * k)}`, `${num(k * k)} × ${num(said)} = ${num(said * k * k)}`] },
          ],
          typed: { unit: "million light-years", hint: "Suppose your ruler turns out to be longer or shorter than you thought. What happens to everything you measured with it?" },
          solution: [`The near stars are ${times(k)} as far away as we thought, and they still look as bright as before. So they really give off ${num(k)} × ${num(k)} = ${num(k * k)} times as much light as we thought.`, "The pulsing stars in the galaxy are the same kind, so the same is true for them.", `They still look as bright as before too, so their distance goes with the square root: √${num(k * k)} = ${num(k)} times as far as we thought.`, `${num(k)} × ${num(said)} = ${num(real)} million light-years.`],
          sense: "This really happened. In 1952 it turned out that the pulsing stars give off about 4 times as much light as people had thought, and suddenly all the galaxies were twice as far away.",
          proof: () => solve((d) => ball(d) / ball(said) - ball(10 * k) / ball(10), said / 9, said * 9),
        };
      }
      if (kind === 0) {
        const q = r.pick([2, 3, 4, 5, 9, 10, 16, 25]), k = r.pick([4, 5, 6, 8, 10, 12, 15, 20, 30]), F = (k * k) / q, near = r.pick([500, 800, 1000, 1200, 1500, 2000]);
        if (!Number.isInteger(F) || F < 3) return null;
        const [a, b] = r.pick([["A", "B"], ["X", "Y"], ["P", "Q"]] as const);
        return {
          question: `The slow rhythm of star ${b} tells you that it really gives off ${q} times as much light as star ${a}. But in the sky ${b} looks ${num(F)} times fainter than ${a}, which is ${num(near)} light-years away. How far away is ${b}?`,
          right: { value: near * k, why: `At the same distance ${b} would look ${q} times brighter, but it looks ${num(F)} times fainter. So the distance weakens its light ${q} × ${num(F)} = ${num(k * k)} times. That means it's ${times(k)} as far away, ${num(near * k)} light-years.` },
          wrong: [
            { value: near * Math.sqrt(F), why: `You treated the two as twins. But ${b} really gives off ${q} times as much light, so it has to be even farther away to look that faint.`, mistake: "one-left-out", work: [`√${num(F)} = ${num(Math.sqrt(F))}`, `${num(Math.sqrt(F))} × ${num(near)} = ${num(near * Math.sqrt(F))}`] },
            { value: near * Math.sqrt(F / q), why: `You divided by the ${q}. But a star that gives off more light has to be farther away to look faint, not closer.`, mistake: "upside-down", work: [`${num(F)} / ${q} = ${num(F / q)}`, `√${num(F / q)} × ${num(near)} = ${num(near * Math.sqrt(F / q))}`] },
            { value: near * k * k, why: `You took ${num(k * k)} times weaker to mean ${num(k * k)} times as far. But light fades with the square of the distance.`, mistake: "grows-evenly", work: [`${q} × ${num(F)} = ${num(k * k)}`, `${num(k * k)} × ${num(near)} = ${num(near * k * k)}`] },
          ],
          typed: { unit: "light-years", hint: `How bright would ${b} look if it were right next to ${a}? And how much fainter than ${a} does it look in the sky?` },
          solution: [`Imagine the two side by side. There ${b} would look ${q} times brighter than ${a}.`, `In the sky it looks ${num(F)} times fainter, so its distance weakens the light by a factor of ${q} × ${num(F)} = ${num(k * k)}.`, `√${num(k * k)} = ${k}, so ${b} is ${k} times as far away as ${a}.`, `${k} × ${num(near)} = ${num(near * k)} light-years.`],
          sense: "The slower a star like this pulses, the more light it gives off. Henrietta Leavitt found that in 1912, and it opened the way to other galaxies.",
          proof: () => solve((d) => ball(d) / q / ball(near) - F, near / 2, near * 300),
        };
      }
      if (kind === 1) {
        const pass = r.pick([4, 9, 16, 25]), root = Math.sqrt(pass), k = root * r.pick([2, 3, 4, 5, 6, 8, 10]), near = r.pick([50, 60, 80, 100, 120, 200, 250]), F = k * k, real = (near * k) / root, found = near * k;
        return {
          question: `A star of a known kind is ${near} light-years away. Its twin looks ${num(F)} times fainter. But then it turns out that there's a cloud of dust in front of the twin, and it lets only 1/${pass} of the light through. How far away is the twin really?`,
          right: { value: real, why: `The dust alone makes it ${pass} times fainter. That leaves ${num(F)} / ${pass} = ${num(F / pass)} for the distance, and the square root of that is ${num(k / root)}. So it's ${num(k / root)} × ${near} = ${num(real)} light-years away.` },
          wrong: [
            { value: found, why: `You explained all of the faintness by the distance. But a factor of ${pass} comes from the dust.`, mistake: "one-left-out", work: [`√${num(F)} = ${k}`, `${k} × ${near} = ${num(found)}`] },
            { value: found * root, why: "You counted the dust the wrong way around. It makes the star look farther away than it is, so the star is really closer.", mistake: "found-or-true", work: [`${num(F)} × ${pass} = ${num(F * pass)}`, `√${num(F * pass)} × ${near} = ${num(found * root)}`] },
            { value: found / pass, why: `You divided the distance by ${pass}. But it's the light that's ${pass} times weaker, and the distance changes only by the square root, ${root}.`, mistake: "grows-evenly", work: [`${num(found)} / ${pass} = ${num(found / pass)}`] },
          ],
          typed: { unit: "light-years", hint: "Two things make the twin faint, the dust and the distance. How much of the faintness is left for the distance to explain?" },
          solution: [`Two things make the twin fainter. One is the dust, by a factor of ${pass}, and the other is the distance.`, `Together they make it ${num(F)} times fainter, so the distance accounts for ${num(F)} / ${pass} = ${num(F / pass)}.`, `√${num(F / pass)} = ${num(k / root)}, so it's really ${num(k / root)} × ${near} = ${num(real)} light-years away.`],
          sense: "Dust makes things look farther away than they are. That's one reason why the first good map of our galaxy came out much too large.",
          proof: () => solve((d) => (ball(d) * pass) / ball(near) - F, near / 4, near * 200),
        };
      }
        const p = r.pick([2, 3, 4, 5]), [one, two, gaps] = r.pick([["strong street lamp", "weak street lamp", [15, 18, 20, 24, 30, 36]], ["large floodlight", "small floodlight", [12, 15, 18, 20, 24, 30, 36]], ["bright lantern", "dim lantern", [3, 6, 9, 12, 15]]] as const), gap = r.pick(gaps), weak = gap / (p + 1);
        if (Math.abs(weak * 4 - Math.round(weak * 4)) > 1e-9) return null;
        const fromWeak = r.chance(0.6), value = fromWeak ? weak : gap - weak;
        return {
          question: `A ${one} gives off ${p * p} times as much light as a ${two}. They're ${gap} m apart. Somewhere on the line between them, both light up your book equally. How far is that place from the ${fromWeak ? two : one}?`,
          right: { value, why: `The strong lamp can be ${times(p)} as far away, because ${p} × ${p} = ${p * p}. So the ${gap} m split into ${p} + 1 = ${p + 1} parts of ${num(weak)} m${fromWeak ? ", and one of them is on the weak side" : `, and ${p} of them are on the strong side: ${num(value)} m`}.` },
          wrong: [
            { value: fromWeak ? gap / (p * p + 1) : (gap * p * p) / (p * p + 1), why: `You split the distance 1 to ${p * p}, like the strengths of the lamps. But light fades with the square of the distance, so 1 to ${p} is enough.`, mistake: "grows-evenly", work: [`${gap} / ${p * p + 1} = ${num(gap / (p * p + 1))} m`, ...(fromWeak ? [] : [`${p * p} parts: ${num((gap * p * p) / (p * p + 1))} m`])] },
            { value: gap - value, why: `That's the distance from the ${fromWeak ? one : two}. We want the distance from the other one.`, mistake: "other-part", work: [`${gap} − ${num(value)} = ${num(gap - value)} m`] },
            { value: gap / 2, why: `In the middle you're equally far from both, so there the strong lamp gives you ${p * p} times as much light.`, mistake: "one-left-out", work: [`${gap} / 2 = ${num(gap / 2)} m`] },
          ],
          typed: { unit: "m", hint: "The strong lamp has to be farther away, so that its light is as weak as the other one's. How many times as far?" },
          solution: [`The strong lamp gives off ${p * p} times as much light, so its extra distance has to weaken it ${p * p} times.`, `Light fades with the square of the distance, so the strong lamp has to be √${p * p} = ${p} times as far away.`, `Call the distance to the weak lamp x. Then x + ${p} x = ${gap}, so x = ${gap} / ${p + 1} = ${num(weak)} m.`, ...(fromWeak ? [] : [`From the strong lamp that's ${p} × ${num(weak)} = ${num(value)} m.`])],
          sense: "The place is closer to the weak lamp, as it should be.",
          proof: () => { const x = solve((d) => ball(gap - d) / ball(d) - p * p, gap * 1e-3, gap * 0.999); return fromWeak ? x : gap - x; },
        };
    },
  },
  {
    id: "blind-shooting", name: "Sizes from counting blind hits",
    spot: "Lots of things fly at random at a wall, a yard or a sheet of metal, and some of them hit targets that nobody can see. From the fraction that hits, you find a size, a number or an area.",
    teach: [
      `It's night, and it's raining on your terrace. Somewhere out there are five tin plates. You can't see them, but you can hear them, because most drops land without a sound and now and then one goes "ping". If 1 drop in 20 pings, the tin must cover 1/20 of the terrace. The rain has measured it for you.`,
      "Say the terrace has an area of 10 m². Then the five plates together cover 10 / 20 = 0.5 m², and each one has 0.1 m². You've found the size of a plate without getting out of bed, just by counting.",
      "It works as long as the rain falls evenly and no plate is under another. Then share that hits = area of all targets / whole area. If you know all but one of these numbers, you can find the last one.",
      "A nucleus is like one of those plates in the dark. The rain is a beam of particles, the terrace is a sheet of metal, and the weight of the sheet tells you how many plates there are.",
    ],
    see: {
      demo: { plot: "freepath" },
      guess: "Molecules in air fly blindly too, and each one goes on until it hits another. Set the pressure to 1 atm and the width of a molecule to 0.3 nm, and read how far one flies on average (the mean free path). If molecules were twice as wide, 0.6 nm, would they fly half as far?",
      saw: "They'd fly only a quarter as far, because 102 nm becomes 26 nm. A target twice as wide has four times the area, and the number of hits goes with the area. So if you count hits you learn the area, and the area tells you the width.",
    },
    plan: [
      "Write the hits as a fraction: hits / shots. Two percent is 0.02.",
      "Multiply that by the whole area, and you have the area of all the targets together.",
      "To get one target, divide by the number of targets. If you want the number instead, divide by the area of one.",
      "If you want a radius, use area = π r². Divide by π and take the square root.",
      "Ask whether targets could be hiding behind each other, and whether the thing you throw has a size of its own.",
    ],
    say: {
      ask: "How can you measure the size of something that no microscope can show?",
      points: ["Shoot lots of small things at it at random", "Count what fraction of them hits", "That's the fraction of the area that the targets cover", "Divide by the number of targets, which you know from the weight"],
      model: "You shoot blindly, and very often. If the shots are spread evenly, the fraction that hits is the fraction of the area that's covered by targets. I know how many targets there are from the weight of the sheet and the weight of one atom. So I divide the covered area by that number, and I have the size of a single nucleus without ever having seen one.",
    },
    step: "Measuring by blind shooting",
    make: (r, level): Made | null => {
      const [scene, place, shots, one, more, areas, walls, counts] = r.pick([
        ["Tiny pellets fly at random at a wall", "wall", "pellets", "disc", "discs", [5, 10, 20, 25, 40, 50], [5000, 8000, 10000, 20000], [8, 10, 12, 15, 20, 25, 30]],
        ["Darts fly blindly through a curtain at a wall", "wall", "darts", "coin", "coins", [3, 4, 5, 6], [2000, 4000, 5000, 10000], [10, 20, 25, 40, 50]],
        ["Rain falls evenly on a terrace", "terrace", "drops", "saucer", "saucers", [150, 200, 250], [40000, 60000, 80000, 100000], [4, 5, 6, 8, 10, 12]],
        ["Hail falls evenly on a yard", "yard", "hailstones", "flowerpot", "flowerpots", [200, 300, 400], [100000, 200000], [5, 8, 10, 20, 30]],
        ["Paint spatters evenly over a poster", "poster", "drops", "sticker", "stickers", [2, 4, 6, 9], [3000, 6000], [10, 15, 20, 30]],
      ] as const), a = r.pick(areas), A = r.pick(walls), N = r.pick(counts), share = (N * a) / A;
      /** One shot at every tenth of a square centimeter: the share that lands on a target of this size. */
      const counted = (size: number) => { const cell = Math.round((A / N) * 10), big = Math.min(cell, 20000); let hits = 0; for (let i = 0; i < big; i++) if (((i + 0.5) / big) * cell < size * 10) hits++; return hits / big; };
      if (level === 1) {
        if (share > 0.3 || share < 0.004) return null;
        const pct = 100 * share;
        const setup = `${scene} of ${num(A)} cm². There are ${N} ${more} of ${a} cm² each on it, side by side.`;
        if (r.chance(0.6)) return {
          question: `${setup} What percentage of the ${shots} hit a ${one}?`,
          right: { value: pct, why: `Together the ${more} cover ${N} × ${a} = ${num(N * a)} cm². That's ${num(N * a)} / ${num(A)} = ${num(share)} of the ${place}, or ${num(pct)}%.` },
          wrong: [
            { value: pct / N, why: `That's for a single ${one}, but there are ${N} of them.`, mistake: "one-left-out", work: [`${a} / ${num(A)} = ${num((100 * a) / A)}%`] },
            { value: share, why: "That's the fraction as a plain number. Percent means out of 100, so it's 100 times as large.", mistake: "lost-unit", work: [`${num(N * a)} / ${num(A)} = ${num(share)}`] },
            { value: 100 - pct, why: "That's how many miss. We want to know how many hit.", mistake: "other-part", work: [`100 − ${num(pct)} = ${num(100 - pct)}%`] },
          ],
          typed: { unit: "%", hint: `What fraction of the ${place} do all the ${more} cover together?` },
          solution: [`Together the ${more} cover ${N} × ${a} = ${num(N * a)} cm².`, `The ${shots} land evenly, so the fraction that hits is the fraction of the ${place} that's covered: ${num(N * a)} / ${num(A)} = ${num(share)}.`, `That's ${num(pct)}%.`],
          sense: `Out of 10,000 ${shots}, about ${num(Math.round(10000 * share))} hit.`,
          proof: () => 100 * counted(a),
        };
        const whole = N * a, said = round(pct, 3);
        if (Math.abs(said - pct) > 1e-9) return null;
        return {
          question: `${scene} of ${num(A)} cm². ${num(said)}% of the ${shots} hit hidden ${more}. How much area do the ${more} cover together?`,
          right: { value: whole, why: `The hits tell you what fraction is covered. ${num(said)}% of ${num(A)} cm² is ${num(share)} × ${num(A)} = ${num(whole)} cm².` },
          wrong: [
            { value: said * A, why: `The percent sign got lost. ${num(said)}% means ${num(share)}, and the ${more} can't cover more than the whole ${place}.`, mistake: "lost-unit", work: [`${num(said)} × ${num(A)} = ${num(said * A)}`] },
            { value: A - whole, why: `That's the part of the ${place} that isn't covered.`, mistake: "other-part", work: [`${num(A)} − ${num(whole)} = ${num(A - whole)} cm²`] },
            { value: A / said, why: `You divided by ${num(said)}. But more hits mean more covered area, so you have to multiply by the fraction.`, mistake: "upside-down", work: [`${num(A)} / ${num(said)} = ${num(A / said)}`] },
          ],
          typed: { unit: "cm²", hint: `The ${shots} land evenly, so the fraction that hits is the fraction of the ${place} that's covered.` },
          solution: [`The ${shots} land evenly, so if ${num(said)}% of them hit, ${num(said)}% of the ${place} is covered.`, `As a plain number, ${num(said)}% is ${num(share)}.`, `${num(share)} × ${num(A)} = ${num(whole)} cm².`],
          sense: `It's a small part of the ${num(A)} cm², as it should be with so few hits.`,
          proof: () => { let covered = 0; for (let i = 0; i < 20000; i++) if ((i + 0.5) / 200 < said) covered += A / 20000; return covered; },
        };
      }
      if (level === 2) {
        const T = r.pick([500, 1000, 2000, 2500, 4000, 5000, 8000, 10000]), H = round(T * share, 9);
        if (!Number.isInteger(H) || H < 10 || share > 0.3) return null;
        const told = r.chance(0.6) ? `Of ${num(T)} ${shots}, ${num(H)} hit a ${one}` : `${num(100 * share)}% of the ${shots} hit a ${one}`, byCount = told.startsWith("Of"), first = byCount ? `The fraction that hits is ${num(H)} / ${num(T)} = ${num(share)}.` : `As a plain number, ${num(100 * share)}% is ${num(share)}.`;
        if (r.chance(0.5)) return {
          question: `${scene} of ${num(A)} cm². There are ${N} equal ${more} hidden on it, none covering another. ${told}. What is the area of one ${one}?`,
          right: { value: a, why: `Together the ${more} cover ${num(share)} × ${num(A)} = ${num(N * a)} cm². Divide that by ${N}, and each one has ${num(a)} cm².` },
          wrong: [
            { value: N * a, why: `That's the area of all the ${more} together. Divide it by ${N} to get one.`, mistake: "stopped-early", work: [`${num(share)} × ${num(A)} = ${num(N * a)} cm²`] },
            byCount ? { value: A / N, why: `That's how much of the ${place} there is for each ${one}. But only ${num(H)} of ${num(T)} ${shots} hit, so the ${one} covers only that fraction of it.`, mistake: "one-left-out", work: [`${num(A)} / ${N} = ${num(A / N)} cm²`] } : { value: 100 * a, why: `The percent sign got lost. As a plain number, ${num(100 * share)}% is ${num(share)}.`, mistake: "lost-unit", work: [`${num(100 * share)} × ${num(A)} / ${N} = ${num(100 * a)}`] },
            { value: N * N * a, why: `You multiplied by the number of ${more}. But one of them has to be smaller than all of them together, so divide.`, mistake: "upside-down", work: [`${num(N * a)} × ${N} = ${num(N * N * a)} cm²`] },
          ],
          typed: { unit: "cm²", hint: `First find how much area all the ${more} cover together. Then divide it by ${N}.` },
          solution: [first, `So together the ${more} cover ${num(share)} × ${num(A)} = ${num(N * a)} cm².`, `There are ${N} of them and none covers another, so each has ${num(N * a)} / ${N} = ${num(a)} cm².`],
          sense: `A circle of that size is about ${num(2 * Math.sqrt(a / Math.PI), 2)} cm across, which is about right for a ${one}.`,
          proof: () => (a * share) / counted(a),
        };
        return {
          question: `${scene} of ${num(A)} cm². There are equal ${more} of ${a} cm² each hidden on it, none covering another. ${told}. How many ${more} are there?`,
          right: { value: N, why: `Together they cover ${num(share)} × ${num(A)} = ${num(N * a)} cm². Each has ${a} cm², so there are ${num(N * a)} / ${a} = ${N}.` },
          wrong: [
            { value: N * a, why: `That's the area they cover together. How many pieces of ${a} cm² fit into it?`, mistake: "stopped-early", work: [`${num(share)} × ${num(A)} = ${num(N * a)}`] },
            { value: A / a, why: `That many would fill the whole ${place}, and then every one of the ${shots} would hit.`, mistake: "one-left-out", work: [`${num(A)} / ${a} = ${num(A / a)}`] },
            { value: N * a * a, why: `You multiplied by the area of one ${one}. But if the ${more} are larger, it takes fewer of them to cover the same area, so divide.`, mistake: "upside-down", work: [`${num(N * a)} × ${a} = ${num(N * a * a)}`] },
          ],
          typed: { unit: more, hint: `How much area do they cover together? How many pieces of ${a} cm² fit into that?` },
          solution: [first, `So together the ${more} cover ${num(share)} × ${num(A)} = ${num(N * a)} cm².`, `One of them has ${a} cm², so there are ${num(N * a)} / ${a} = ${N}.`],
          sense: `With ${N} ${more} on ${num(A / 10000)} m², most of the ${place} is still free, and that's why so many miss.`,
          proof: () => { let covered = 0, n = 0; while (covered < share * A - 1e-6) { covered += a; n++; } return n; },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [metal, dense, radius] = r.pick([["carbon", 11.3, 2.9], ["aluminum", 6, 3.7], ["iron", 8.5, 4.8], ["copper", 8.5, 5], ["silver", 5.9, 5.9], ["gold", 5.9, 7.2], ["lead", 3.3, 7.4], ["uranium", 4.8, 7.7]] as const), thick = r.pick([0.5, 1, 1.5, 2, 3, 4, 5]), front = round(dense * thick, 2), per = front * 1e21, hits = Math.round(per * Math.PI * (radius * 1e-13) ** 2 * 1e4);
        if (hits < 25 || hits > 400) return null;
        const sigma = hits / 1e4 / per / 1e-24, size = 10 * Math.sqrt(sigma / Math.PI), shown = front >= 10 ? `${num(front / 10)} × 10²²` : `${num(front)} × 10²¹`;
        const start = [`The fraction that hits is ${hits} / 10,000 = ${num(hits / 1e4)}.`, `So one nucleus covers σ = share × A / N = ${num(hits / 1e4)} × 1 / (${shown}) = ${num(sigma)} × 10⁻²⁴ cm².`];
        return {
          question: `A sheet of ${metal} is ${num(thick)} mm thick and has ${shown} nuclei behind each square centimeter. Out of 10,000 fast neutrons sent into it, ${hits} hit a nucleus. What is the radius of one nucleus, in units of 10⁻¹⁵ m?`,
          right: { value: size, why: `One nucleus covers ${num(hits / 1e4)} / (${shown}) = ${num(sigma)} × 10⁻²⁴ cm². Divide by π and take the square root, and you get ${num(size / 10)} × 10⁻¹² cm, or ${num(size)} × 10⁻¹⁵ m.` },
          wrong: [
            { value: 10 * Math.sqrt(sigma), why: "You left out the π. The area of a disc is π times its radius squared.", mistake: "one-left-out", work: [`√${num(sigma)} = ${num(Math.sqrt(sigma))}, so ${num(10 * Math.sqrt(sigma))} × 10⁻¹⁵ m`] },
            { value: (10 * sigma) / Math.PI, why: "You still have to take the square root. After you divide by π, you have the radius squared.", mistake: "stopped-early", work: [`${num(sigma)} / π = ${num(sigma / Math.PI)}`] },
            { value: 2 * size, why: "That's the whole width of the nucleus. We want the radius.", mistake: "other-part", work: [`2 × ${num(size)} = ${num(2 * size)}`] },
            { value: size / 10, why: "You lost a power of ten going from cm to m. 10⁻¹² cm is 10⁻¹⁴ m.", mistake: "lost-unit", work: [`√(${num(sigma)} / π) = ${num(size / 10)}`] },
          ],
          typed: { unit: "× 10⁻¹⁵ m", hint: "First find the area of one nucleus with σ = share × A / N, where A = 1 cm². Then use area = π r²." },
          solution: [...start, `The area of a disc is π r², so r² = ${num(sigma)} / π = ${num(sigma / Math.PI)}, times 10⁻²⁴ cm².`, `The square root is r = ${num(size / 10)} × 10⁻¹² cm. A centimeter is 10⁻² m, so that's ${num(size)} × 10⁻¹⁵ m.`],
          sense: "Nuclei have radii of about 1 to 8 times 10⁻¹⁵ m, from the lightest to the heaviest. The atom around one is ten thousand times wider or more.",
          proof: () => { const disc = area((x) => 2 * Math.sqrt(Math.max(0, 1 - x * x)), -1, 1, 1000); return solve((q) => per * disc * (q * 1e-13) ** 2 - hits / 1e4, 0.1, 100); },
        };
      }
      if (kind === 1) {
        const [things, radii, target] = r.pick([["Wooden balls", [1, 2, 3, 4, 5], "disc"], ["Rubber balls", [1, 2, 3, 4], "plate"], ["Tennis balls", [3.3], "bell"], ["Oranges", [4], "lid"], ["Marbles", [1], "coin"]] as const);
        const R = target === "coin" ? r.pick([1.2, 1.5, 1.8, 2]) : r.pick([4, 5, 6, 8, 10, 12]), b = r.pick(radii), n = r.pick([10, 15, 20, 25, 30, 40]), wall = target === "coin" ? r.pick([5000, 8000, 10000]) : r.pick([20000, 30000, 40000, 50000, 60000, 80000]), felt = Math.PI * (R + b) ** 2, sh = (n * felt) / wall;
        if (b > R || sh > 0.25 || sh < 0.01) return null;
        const touches = (reach: number) => { let hits = 0; const m = 200, side = 2 * (R + b + 2); for (let i = 0; i < m; i++) for (let j = 0; j < m; j++) if (Math.hypot(((i + 0.5) / m - 0.5) * side, ((j + 0.5) / m - 0.5) * side) < reach) hits++; return (hits / (m * m)) * side * side; };
        const seen = round(100 * sh, 3), found = Math.sqrt(((seen / 100) * wall) / n / Math.PI), answer = found - b;
        return {
          question: `${things} with a radius of ${b} cm are thrown at random at a wall of ${num(wall)} cm² that's hidden by a curtain. Behind the curtain hang ${n} equal round ${target}s, well apart. ${num(seen)}% of the throws touch one. What is the radius of a ${target}?`,
          right: { value: answer, why: `Each ${target} acts like ${num(seen / 100)} × ${num(wall)} / ${n} = ${num((seen * wall) / 100 / n)} cm², a disc with a radius of ${num(found, 4)} cm. But that includes the ${num(b)} cm radius of the thing you throw. So the ${target} has a radius of ${num(found, 4)} − ${b} = ${num(answer, 4)} cm.` },
          wrong: [
            { value: found, why: `That's how close the centers are when the two touch. It includes the radius of the thing you throw, ${b} cm.`, mistake: "one-left-out", work: [`√(${num((seen * wall) / 100 / n)} / π) = ${num(found, 4)} cm`] },
            { value: found + b, why: `You added the ${b} cm. But the size of the thing you throw makes the ${target} seem larger, so the real one is smaller.`, mistake: "found-or-true", work: [`${num(found, 4)} + ${b} = ${num(found + b, 4)} cm`] },
            { value: Math.sqrt(((seen / 100) * wall) / n) - b, why: "You left out the π. The area of a disc is π times its radius squared.", mistake: "one-left-out", work: [`√${num((seen * wall) / 100 / n)} = ${num(Math.sqrt((seen * wall) / 100 / n), 4)}`, `${num(Math.sqrt((seen * wall) / 100 / n), 4)} − ${b} = ${num(Math.sqrt((seen * wall) / 100 / n) - b, 4)} cm`] },
          ],
          typed: { unit: "cm", hint: "The hits tell you how large each one seems to be. What two things add up to the radius of that area?" },
          solution: [`The fraction that hits is ${num(seen / 100)}, so all the ${target}s together act like ${num(seen / 100)} × ${num(wall)} = ${num((seen * wall) / 100)} cm².`, `Each one acts like ${num((seen * wall) / 100)} / ${n} = ${num((seen * wall) / 100 / n)} cm².`, `That's a disc with a radius of √(${num((seen * wall) / 100 / n)} / π) = ${num(found, 4)} cm.`, `When two round things just touch, the distance between their centers is the two radii added together. So the ${target} has a radius of ${num(found, 4)} − ${b} = ${num(answer, 4)} cm.`],
          sense: "If you threw something as thin as a needle, you'd get the true size right away. With something thick, you measure the two together.",
          proof: () => (answer * (seen / 100) * wall) / (n * touches(answer + b)),
        };
      }
      const p = r.pick([5, 10, 15, 20, 25, 30, 40, 50]), n = r.pick([2, 3, 4, 5]), through = 100 * (1 - p / 100) ** n, wantThrough = r.chance(0.6), value = wantThrough ? through : 100 - through, [beam, piece, stuff] = r.pick([["neutrons", "plate", "lead"], ["neutrons", "plate", "iron"], ["very fast protons", "block", "graphite"], ["neutrons", "slab", "concrete"]] as const);
      if (through < 4) return null;
      const steps = Array.from({ length: n + 1 }, (_, i) => num(100 * (1 - p / 100) ** i)).join(", ");
      return {
        question: `A ${piece} of ${stuff} is so thick that some nuclei hide behind others, and it takes ${p}% out of a beam of ${beam}. Now ${n} of these ${piece}s stand one behind the other. What percentage of the beam ${wantThrough ? `gets through ${n === 2 ? "both" : "all of them"}` : "do they take out together"}?`,
        right: { value, why: `Each one lets through ${100 - p}% of what reaches it: ${steps}. ${wantThrough ? `So ${num(through)}% gets through.` : `So ${num(through)}% gets through, and the other ${num(100 - through)}% is taken out.`}` },
        wrong: [
          { value: wantThrough ? 100 - n * p : n * p, why: `You took out ${p}% of the whole beam each time. But the second one gets only what the first one let through.`, mistake: "same-amount", work: [wantThrough ? `100 − ${n} × ${p} = ${num(100 - n * p)}%` : `${n} × ${p} = ${n * p}%`] },
          { value: 100 - value, why: wantThrough ? "That's the part that's taken out." : "That's the part that gets through.", mistake: "other-part", work: [wantThrough ? `100 − ${num(through)} = ${num(100 - through)}%` : steps] },
          { value: wantThrough ? 100 - p : p, why: `That's for a single ${piece}, but there are ${n} of them.`, mistake: "one-left-out", work: [wantThrough ? `100 − ${p} = ${100 - p}%` : `${p}%`] },
        ].filter((w) => w.value > 0 && w.value < 100.01),
        typed: { unit: "%", hint: "Follow the beam from one to the next. How much of it reaches the second one?" },
        solution: [`One ${piece} takes out ${p}% and lets ${100 - p}% through.`, `The next one gets only that part, and again it lets ${100 - p}% of it through.`, `So what's left of the beam goes ${steps} percent.`, ...(wantThrough ? [`After ${n} of them, ${num(through)}% is left.`] : [`${num(through)}% is left, so 100 − ${num(through)} = ${num(100 - through)}% is gone.`])],
        sense: "The rule share = N σ / A works only as long as hardly any target hides behind another. When many do, the beam fades the way atoms with a half-life do.",
        proof: () => { let beamLeft = 1; for (let i = 0; i < n; i++) { const reach = beamLeft; let got = 0; for (let j = 0; j < 100; j++) if (j >= p) got += reach / 100; beamLeft = got; } return 100 * (wantThrough ? beamLeft : 1 - beamLeft); },
      };
    },
  },
  {
    id: "short-waves", name: "Small things need short waves", concept: true,
    spot: "Somebody wants to see something very small, or to know exactly where something is. What does it take: a better lens, a shorter wave, more energy?",
    teach: [
      "Close your eyes and let a friend put a coin on the table. If you touch it with your fingertip, you feel the edge and even the picture on it. If you touch it with your elbow, you feel only that something is there. The coin is the same, so what matters is how fine the thing is that you touch it with.",
      "A wave is like that finger, and its length is how thick the finger is. Visible light is about 500 nanometers long. That's fine enough to feel a cell, but for an atom, 0.2 nanometers across, it's worse than an elbow. X-rays and fast electrons have waves as short as an atom or shorter, so they can feel the rows of atoms in a crystal.",
      "But that comes at a price. The shorter the wave, the larger the momentum and energy of each particle in it. For details ten times finer you need ten times the momentum. That's why the smallest things need the largest machines.",
      "There's a second price too. A finger with a lot of momentum pushes whatever it touches. So the more exactly you find out where a thing is, the more you disturb its motion, and no clever instrument gets around that.",
    ],
    see: {
      demo: { plot: "bragg" },
      guess: "When waves fall on a crystal, the layers of atoms send back a strong beam at certain angles. Those beams tell you how far apart the layers are. The slider sets the wavelength as a multiple of that spacing. Start at 0.5 and make the wave longer and longer. When does the crystal stop showing you anything?",
      saw: "At 0.5 there are 4 strong beams, at 1 there are 2, and above 2 there are none left. (The peak at 0 degrees is always there. It's the part of the wave that goes straight on, so it tells you nothing about the layers.) If a wave is more than twice as long as the spacing, it can't show you that there are layers, and no lens or patience would help.",
    },
    plan: [
      "Ask how small the detail is that you want to see.",
      "Compare it with the length of the wave. A wave can't show anything much smaller than itself.",
      "For finer detail you need a shorter wave, and that means more momentum and energy for each particle.",
      "If the question is about both position and motion, remember the limit. The better you know one, the less you can know about the other.",
    ],
    say: {
      ask: "Why don't we build a microscope with a better lens and look at a nucleus in ordinary light?",
      points: ["A lens can only enlarge what the light has picked up", "Light waves are hundreds of nanometers long", "A nucleus is about a hundred million times smaller", "So the wave rolls past it without a trace"],
      model: "The lens isn't the problem. It can only enlarge what the light brings with it, and here the light hasn't picked up anything. A light wave is about a hundred million times longer than a nucleus is wide, so it rolls past the way an ocean swell rolls past a thin post. To notice a nucleus you need waves about as short as it is wide, and only particles with very high energy have those.",
    },
    step: "Down to the atom",
    before: { lesson: "what-physics-is-about", what: "waves of all lengths, and the uncertainty principle" },
    make: fromCases({
      1: [
        (r) => {
          const [thing, wide, times] = r.pick([["a single atom", "about 0.2 nanometers across", "2,500"], ["the rows of atoms in a grain of salt", "about 0.3 nanometers apart", "1,700"], ["a strand of DNA", "about 2 nanometers thick", "250"], ["the nucleus of an atom", "about 0.00001 nanometers across", "50 million"]] as const), who = r.pick(PEOPLE);
          return {
            question: `${who} wants to see ${thing}, ${wide}, using a microscope and ordinary light. The waves of light are about 500 nanometers long. What stands in the way?`,
            right: ["The light waves are far too long", "A wave can't show details much smaller than its own length."],
            wrong: [["The lenses are not good enough yet", "Even a perfect lens can only enlarge what the light has picked up, and here the light hasn't picked up anything.", "just-enlarge"], ["The lamp isn't strong enough", "More light of the same kind means more waves of the same length, and none of them is any finer.", "strength-not-fineness"]],
            solution: [`Compare the wave with the thing. The wave is about ${times} times as long.`, "A wave that long rolls past, the way an ocean swell rolls past a thin post.", "So the light carries no trace of the detail, and no lens can bring it back."],
            sense: "A very good ordinary light microscope shows details of about 200 nanometers, which is enough for cells and bacteria.",
            because: "If you keep the microscope and use shorter waves, finer details appear. If you use a stronger lamp with the same waves, nothing new appears.",
          };
        },
        (r) => {
          const [target, size] = r.pick([["the spacing of the atoms in a metal", "0.25 nanometers"], ["the shape of a large molecule", "3 nanometers across"], ["the layers in a crystal of salt", "0.28 nanometers apart"], ["the rows of atoms in a diamond", "0.2 nanometers apart"]] as const);
          return {
            question: `You want to find out about ${target}, ${size}. Which of these can do it?`,
            right: ["X-rays, with waves 0.1 nanometers long", "Of the three, only this one has waves shorter than the detail you're looking for."],
            wrong: [["Green light, with waves 550 nanometers long, and the best lens in the world", "A lens can enlarge only what the light has picked up, and these waves are far too long to pick up anything so small.", "just-enlarge"], ["Radar, with waves 3 centimeters long, and a very strong transmitter", "A stronger wave isn't a finer one, and this one is many millions of times too long.", "strength-not-fineness"]],
            solution: [`First note how small the detail is: ${size}.`, "Then go through the choices and compare the length of each wave with that.", "Only the X-rays have waves that short. The others roll past."],
            sense: "X-rays sent through crystals have shown us the inner structure of salt, metals and DNA.",
            because: "Imagine using one of the others. If the wave is a thousand times longer than the detail, both ends of the detail get the same part of the wave at the same time, so they answer as if they were one thing.",
          };
        },
        (r) => {
          const [post, small, wide, wall, large, long] = r.pick([["a wooden post", "post", "20 cm thick", "a harbor wall", "wall", "300 m long"], ["the leg of a pier", "leg", "half a meter thick", "a rocky island", "island", "500 m wide"], ["the mast of a sunken boat", "mast", "10 cm thick", "a large ship at anchor", "ship", "200 m long"]] as const);
          return {
            question: `Ocean waves, 60 m from crest to crest, roll toward the shore. Behind ${wall}, ${long}, the water is calm. But behind ${post}, ${wide}, the waves go on as if nothing were there. Why?`,
            right: [`The ${small} is much thinner than the wave is long`, "A wave notices only things that are about as large as itself, or larger."],
            wrong: [["It's too weak to stop such strong waves", "Even a steel one would make no difference, and gentle waves of the same length go on just the same. It's the size that counts.", "strength-not-fineness"], ["It leaves a calm strip too, but one that's too narrow to see from the shore", "If you went close to look, you wouldn't find a calm strip. The waves close up again right behind it.", "just-enlarge"]],
            solution: ["Compare the length of the wave, 60 m, with the thing in its way.", `The ${large} is several waves long, so it takes a piece out of the wave, and the water behind it is calm.`, `The ${small} is a hundred times thinner than the wave is long, or even more. So the wave bends around it and closes up again.`, "Light does the same when it meets an atom."],
            sense: "Small ripples, less than ten centimeters long, do leave a trace behind it. To them it's large.",
            because: "Someone on the shore who sees only the waves can tell that there's a large thing out there, but not that there's a small one.",
          };
        },
      ],
      2: [
        (r) => {
          const k = r.pick([2, 3, 5, 10, 100]), beam = r.pick(["A beam of electrons", "A beam of neutrons", "A beam of protons"]), now = r.pick(["details of a certain size", "the spacing of atoms in a crystal", "the outline of a large molecule"]);
          return {
            question: `${beam} is just fine enough to show ${now}. You want to see details ${k} times smaller. What do you have to change?`,
            right: [`Give each particle ${times(k)} the momentum`, `Then its wave is ${k} times shorter. Fine details need short waves, and short waves have a large momentum.`],
            wrong: [[`Send ${times(k)} as many particles`, "That only gives you more of the same waves. The picture gets less grainy, but no finer.", "strength-not-fineness"], [`Enlarge the picture ${k} times more`, "That makes the blur larger too, because the detail isn't in the picture.", "just-enlarge"], [`Give each particle 1/${k} of the momentum, because smaller things need less`, "Less momentum means a longer wave, and that shows you less detail, not more.", "more-means-more"]],
            solution: [`For details ${k} times smaller you need waves ${k} times shorter.`, "The momentum of a particle goes the opposite way from the length of its wave, so half the length means twice the momentum.", `So every particle needs ${times(k)} the momentum, and that takes more energy.`],
            sense: "That's why the machines for studying smaller and smaller things have gotten larger and larger.",
            because: "The uncertainty principle sets a lower limit for Δx × Δp. So if you want to know the position better by some factor, the spread in momentum has to be allowed to grow by the same factor.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), thing = r.pick(["a virus", "the wall of a cell", "the surface of a metal"]);
          return {
            question: `${who} looks at ${thing} with a light microscope and then with an electron microscope. Why does the second one show so much more?`,
            right: ["Fast electrons have much shorter waves than light", "Shorter waves can pick up finer details."],
            wrong: [["Electrons hit harder than light, so they go in deeper", "It doesn't matter how hard they hit. They show more because their waves are finer.", "strength-not-fineness"], ["Its magnets enlarge more than any lens of glass", "It does enlarge more, but that would be useless if the detail weren't in the beam already.", "just-enlarge"]],
            solution: ["Light waves are about 500 nanometers long, so details much smaller than that leave no trace in them.", "Fast electrons have waves too, and those are far shorter than an atom is wide.", "So they pick up details that light rolls past, and then it's worth enlarging the picture."],
            sense: "The best electron microscopes show single atoms as dots.",
            because: "Suppose the electrons were so slow that their waves were as long as light waves. Then no magnet, however good, could bring back the fine detail.",
          };
        },
        (r) => {
          const k = r.pick([5, 10, 20]);
          return {
            question: `A new accelerator gives its particles ${times(k)} as much energy as the old one. In both of them the particles go at almost the speed of light. What can physicists do now that they couldn't do before?`,
            right: [`See details about ${k} times smaller`, "At these speeds the momentum grows along with the energy, so the waves are that much shorter."],
            wrong: [["Move heavier nuclei around", "You don't need strength for that. A nucleus is lighter than any speck of dust.", "strength-not-fineness"], [`Get the same picture ${k} times larger`, "Enlarging is easy, but it shows nothing new. What you gain here is finer detail.", "just-enlarge"]],
            solution: ["Near the speed of light, more energy means more momentum, by the same factor.", `The waves get shorter by that factor, ${k} times.`, "And shorter waves show finer detail."],
            sense: "Our largest machine now reaches about 10⁻²⁰ m, some hundred thousand times smaller than a proton.",
            because: "Now go backward. If you turn the energy down again, the finest details blur one after the other, even though the detectors are the same.",
          };
        },
        (r) => {
          const [one, a, two, b] = r.pick([["red", "650", "blue", "405"], ["infrared", "780", "red", "650"], ["infrared", "780", "blue", "405"]] as const);
          return {
            question: `A disc player reads tiny marks with ${an(one)} laser, whose waves are ${a} nanometers long. A newer player uses ${two} light with waves ${b} nanometers long. What does that make possible?`,
            right: ["Smaller marks, so more fits on a disc", "The shorter wave can tell marks apart that are closer together."],
            wrong: [["Deeper marks, because the light is stronger", "The color tells you how long the waves are, not how strong the light is.", "strength-not-fineness"], ["The same marks, but better enlarged", "That wouldn't gain anything. What matters is that the player can read finer marks at all.", "just-enlarge"]],
            solution: ["To read a mark, the wave must not be much longer than the mark is wide.", `${b} nanometers is shorter than ${a}, so the new light can tell finer marks apart.`, "Finer marks take up less room, so more of them fit on the same disc."],
            sense: `The gain counts twice, along the track and across it. The shorter wave alone gives you (${a} / ${b})², or about ${num((Number(a) / Number(b)) ** 2, 2)} times as much.`,
            because: `If you read the new disc with the old ${one} laser, two neighboring marks would melt into one spot.`,
          };
        },
      ],
      3: [
        (r) => {
          const k = r.pick([2, 5, 10, 100]), thing = r.pick(["An electron", "A neutron", "A proton"]);
          return {
            question: `${thing} is held in a trap. Then the trap is made ${k} times narrower. What happens to the smallest possible spread in its momentum?`,
            right: [`It gets ${k} times larger`, `Δx × Δp can't go below a fixed amount. If Δx is ${k} times smaller, Δp has to be at least ${k} times larger than it could be before.`],
            wrong: [["It gets smaller, because now we know more about the particle", "We know more about its position, and that's exactly why we can know less about its momentum. The two pull against each other.", "more-means-more"], ["Nothing, if the instruments are good enough", "The limit doesn't come from the instruments. It holds for the particle itself.", "just-enlarge"]],
            solution: ["The rule is Δx × Δp ≥ about ½ × 10⁻³⁴, in standard units.", `A trap that is ${k} times narrower makes Δx ${k} times smaller.`, `The product has to stay above the limit, so the smallest possible Δp gets ${k} times larger.`],
            sense: "This is also why atoms don't collapse. If you squeezed the electron closer to the nucleus, it would have to move too wildly.",
            because: "A wave that fits into a narrower space has to be shorter, and a shorter wave has more momentum, to the left or to the right.",
          };
        },
        (r) => {
          const nucleus = r.pick(["lead", "gold", "copper"]), [one, two] = r.pick([["neutrons", "electrons"], ["protons", "electrons"]] as const);
          return {
            question: `One team shoots fast ${one} at ${nucleus} and works out the radius of its nucleus. Another team shoots ${two} and gets a slightly different radius. Neither made a mistake. Who is right?`,
            right: ["Both, because each beam measures the size that it feels", "At this scale, size means what a certain particle notices, and another particle may notice a bit more or less."],
            wrong: [["The team with the heavier particles, because they press harder", "Nothing gets pressed here. What counts is how close the particle has to come before it notices the nucleus.", "strength-not-fineness"], ["Neither, because only a strong enough microscope could show the true size", "A microscope uses some kind of wave too, so it would show the size that this wave feels.", "just-enlarge"]],
            solution: ["The radius comes from what happens to the particles in the beam, so it depends on what they notice.", `${capital(two)} feel the electric charge of the nucleus. ${capital(one)} feel mostly the strong force, which reaches a little beyond the edge.`, "So the two sizes don't have to be the same. The number belongs to the nucleus and the particle together."],
            sense: "It's the same with larger things. A fog bank has one size for your eyes and another for a radar.",
            because: "Throw peas and then oranges at a row of cups in the dark. The oranges touch a cup more often, even though the cups are the same, and both counts are honest.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), year = r.pick([2100, 2200, 2500]);
          return {
            question: `${who} says: "In the year ${year} there will be an instrument that shows exactly where an electron is and exactly how it's moving, both at once." What do you answer?`,
            right: ["No, because a wave short enough to find it also knocks it hard", "The limit is on Δx × Δp, and it doesn't depend on the instrument."],
            wrong: [["Yes, because it's only a question of better technology", "Better instruments can get closer to the limit, but never below it. It belongs to the electron, not to the tool.", "just-enlarge"], ["Yes, if you use light that's so faint that it hardly pushes", "Faint light still comes in single particles, and with a short wave each of them pushes just as hard. A gentle wave is a long one, and that blurs the position.", "strength-not-fineness"]],
            solution: ["To find the position to within Δx, you need a wave about as short as Δx.", "A short wave has a large momentum. When it hits the electron, it changes the motion by an amount nobody can know.", "With a longer wave the push gets smaller, but the position gets blurred.", "Whatever you choose, Δx × Δp stays above about ½ × 10⁻³⁴."],
            sense: "There's a limit for a football too, but it's far too small to notice.",
            because: "The electron itself has a wave. If you squeeze a wave into a point, it no longer has one length, so it doesn't have one momentum either. There's nothing hidden there for an instrument to find.",
          };
        },
        (r) => {
          const [old, now, factor] = r.pick([["10⁻¹⁸", "10⁻²⁰", "100"], ["10⁻¹⁷", "10⁻²⁰", "1,000"], ["10⁻¹⁵", "10⁻¹⁷", "100"]] as const);
          return {
            question: `One machine can show details of ${old} m, and another reaches ${now} m. In both of them the particles go at almost the speed of light. How do their energies compare?`,
            right: [`The second one needs about ${factor} times the energy`, `Its waves have to be ${factor} times shorter, so the momentum and the energy have to be ${factor} times larger.`],
            wrong: [["The second one needs less, because it looks at smaller things", "Smaller things need shorter waves, and shorter waves have more momentum and energy, not less.", "more-means-more"], ["They can be the same, if the second one has finer detectors", "Detectors can only record what the waves have picked up, and longer waves haven't picked up the detail.", "just-enlarge"]],
            solution: [`Compare the details: ${old} / ${now} = ${factor}.`, `So the waves have to be ${factor} times shorter.`, "The momentum goes the opposite way from the length of the wave, and near the speed of light the energy grows along with the momentum.", `So the energy has to be ${factor} times larger.`],
            sense: "That's why a new machine often needs a new tunnel, many kilometers long.",
            because: "The limit on Δx × Δp tells you the same thing. If you want to know the position better by some factor, the momentum has to be larger by the same factor.",
          };
        },
      ],
    }),
  },
];

export const coach: LessonCoach = {
  lesson: "time-and-distance", mistakes, ideas,
  questions: {
    // A ball starts from rest on a ramp and rolls 0.3 m in the first second.
    "3fg87s": {
      idea: "time-squared", level: 1,
      typed: [
        { value: 1.2, why: "You gave every second the same 0.3 m. But the ball keeps getting faster, so it goes farther in each second than in the one before.", mistake: "grows-evenly", work: ["4 × 0.3 = 1.2 m"] },
        { value: 2.4, why: "You doubled the 4 when you should have squared it. Squared means 4 × 4, not 2 × 4.", mistake: "square-is-double", work: ["2 × 4 = 8", "8 × 0.3 = 2.4 m"] },
        { value: 16, why: "16 is how many times as far it goes. The distance is 16 times the 0.3 m from the first second.", mistake: "stopped-early", work: ["4 × 4 = 16"] },
        { value: 2.1, why: "That's how far it goes in the fourth second alone. We want the whole distance from the start.", mistake: "other-part", work: ["4.8 − 2.7 = 2.1 m"] },
      ],
      solution: ["The ball starts from rest and speeds up steadily, so its distance grows as the time squared.", "Four seconds is 4 times as long as the first second, so it goes 4 × 4 = 16 times as far.", "16 × 0.3 m = 4.8 m."],
      sense: "In the single seconds it goes 0.3, 0.9, 1.5 and 2.1 m. Add those up and you get 4.8 m again.",
    },
    // A pendulum clock runs slow. How do you fix it?
    "7k8os0": {
      idea: "even-beats", level: 1, options: [{ mistake: "heavy-beat" }, null, { mistake: "more-means-more" }],
      solution: ["The clock runs slow, so it counts too few swings in a day. Each swing has to take less time.", "The time of a swing depends on the length. A shorter pendulum is quicker and a longer one is slower, and the weight makes no difference.", "So shorten the pendulum a little."],
      sense: "Old clocks have a small screw under the weight for exactly this. One turn lifts the weight by just a hair.",
    },
    // A particle leaves a track 0.6 mm long before it falls apart.
    ufa10a: {
      idea: "powers-of-ten", level: 2,
      typed: [
        { value: 2000, why: "The milli in mm got lost. The track is 0.0006 m long, not 0.6 m.", mistake: "lost-unit", work: ["0.6 / (3 × 10⁸) = 2 × 10⁻⁹ s", "2 × 10⁻⁹ s = 2,000 ps"] },
        { value: 0.18, why: "You multiplied by the 0.3 mm that light goes in a picosecond. But you want to know how often that fits into the track, so divide.", mistake: "upside-down", work: ["0.6 × 0.3 = 0.18"] },
        { value: 0.5, why: "You divided the wrong way around. A longer track has to mean a longer life.", mistake: "upside-down", work: ["0.3 / 0.6 = 0.5"] },
        { value: 0.2, why: "You're off by a power of ten. Light goes 0.3 mm in a picosecond, not 3 mm.", mistake: "lost-unit", work: ["0.6 / 3 = 0.2"] },
      ],
      solution: ["We know the speed, so the length of the track gives us the time: time = distance / speed.", "In meters the track is 0.0006 m, which is 6 × 10⁻⁴ m.", "In 6 × 10⁻⁴ / (3 × 10⁸), the digits give 6 / 3 = 2 and the exponents give −4 − 8 = −12.", "So it lived 2 × 10⁻¹² s. One picosecond is 10⁻¹² s, so that's 2 ps."],
      sense: "The shortcut gives the same answer. Light goes 0.3 mm in a picosecond, and 0.6 mm is twice that.",
    },
    // A piece of wood has one quarter of its original carbon-14.
    nbiu5m: {
      idea: "half-life", level: 1,
      typed: [
        { value: 8550, why: "You let the same amount go all the time. But after the first half-life there are fewer atoms left, so fewer of them decay.", mistake: "same-amount", work: ["¾ is gone", "0.75 / 0.5 = 1.5 half-lives", "1.5 × 5,700 = 8,550 years"] },
        { value: 22800, why: "You took a quarter to mean four half-lives. But each half-life halves what's there, so two are enough: a half, then a quarter.", mistake: "grows-evenly", work: ["4 × 5,700 = 22,800 years"] },
        { value: 2, why: "2 is the number of halvings, and each of them takes 5,700 years.", mistake: "stopped-early", work: ["1, ½, ¼: two halvings"] },
        { value: 1425, why: "You divided the half-life by 4. But less than half is left, so more than one half-life must have passed.", mistake: "upside-down", work: ["5,700 / 4 = 1,425 years"] },
      ],
      solution: ["Start with 1 and keep halving until you get to a quarter: 1, ½, ¼.", "That takes two halvings.", "Each halving takes one half-life, so 2 × 5,700 = 11,400 years."],
      sense: "More than half is gone, so it has to be older than one half-life, and it is.",
    },
    // A crystal already had some lead in it when it formed.
    "191kfjg": {
      idea: "half-life", level: 3, options: [{ mistake: "trusted-one-clock" }, { mistake: "found-or-true" }, null],
      solution: ["The student thinks every lead atom was once a uranium atom. To him, more lead means that more uranium has changed, and that takes more time.", "But some of the lead was there from the start and was never uranium in this crystal.", "So he counts too much change, and the age he finds is too old.", "The crystal is really younger than that. It helps to keep what's true apart from what he finds."],
      sense: "Try an extreme case. If a crystal formed only today with some lead in it, he would already think it was very old.",
    },
    // Two observers 6,700 km apart look at the Moon.
    w6tu23: {
      idea: "thin-triangle", level: 1,
      typed: [
        { value: 117.5, why: "You divided by 57. But at 1 degree the triangle is long and thin, so the long side is 57 times the short one, not a small part of it.", mistake: "upside-down", work: ["6,700 / 57 = 118 km"] },
        { value: 2412000, why: "You took 360 times the short side, and that's the distance all the way around the big circle. The distance to its middle is 2π times smaller.", mistake: "stopped-early", work: ["360 × 6,700 = 2,412,000 km"] },
        { value: 6700, why: "That's how far apart the two observers are. At 1 degree, the Moon is 57 times as far away as that.", mistake: "one-left-out", work: ["1 degree, so 1 × 6,700 km"] },
      ],
      solution: ["The two observers and the Moon make a long thin triangle. The short side is 6,700 km, and the angle at the Moon is 1 degree.", "Imagine a full circle around the Moon that passes through the observers. It has 360 pieces like this one, so it's 360 × 6,700 km around.", "That's 2π times the distance, so the distance is 360 / 6.28 = 57 times the short side.", "57 × 6,700 = 381,900, so about 382,000 km."],
      sense: "The average distance measured with radar is 384,400 km. That's about 30 Earths side by side.",
    },
    // Star A shifts twice as much as star B over six months.
    "6qejx3": {
      idea: "thin-triangle", level: 2, options: [null, { mistake: "more-means-more" }, { mistake: "mixed-methods" }],
      solution: ["We see both stars from the same two places, on opposite sides of the Earth's orbit.", "Try it with a finger. Near your nose it jumps a lot when you change eyes, and at arm's length it jumps less.", "So the star with the larger shift, A, is the closer one. Twice the shift means half the distance.", "We never used anything about light, so it doesn't matter how bright they are."],
      sense: "The stars far behind them don't seem to shift at all. That's the extreme case, very far away and no shift.",
    },
    // Two stars are of exactly the same type.
    "1qqlpsz": {
      idea: "faint-light", level: 2,
      typed: [
        { value: 7200, why: "You took 900 times fainter to mean 900 times as far. But light fades with the square of the distance, so it doesn't have to be nearly that far.", mistake: "grows-evenly", work: ["900 × 8 = 7,200 light-years"] },
        { value: 30, why: "30 is how many times as far away it is. Now multiply that by the 8 light-years of the near one.", mistake: "stopped-early", work: ["√900 = 30"] },
        { value: 3600, why: "You took half of 900. What you need is the number that gives 900 when you multiply it by itself.", mistake: "square-is-double", work: ["900 / 2 = 450", "450 × 8 = 3,600"] },
      ],
      solution: ["They're the same type, so they give off the same light. The difference comes from the distance alone.", "Light spreads out over an area, so at k times the distance it's k × k times fainter.", "Which number times itself gives 900? It's 30, so the faint star is 30 times as far away.", "30 × 8 = 240 light-years."],
      sense: "The fainter twin has to be the farther one, and it is. But 30 times as far is much less than 900 times, because light fades so quickly.",
    },
    // A hidden wall has an area of 10,000 cm² and 20 equal discs on it.
    "1lvdmhk": {
      idea: "blind-shooting", level: 2,
      typed: [
        { value: 200, why: "200 cm² is the area of all the discs together. Divide it by 20 to get one.", mistake: "stopped-early", work: ["0.02 × 10,000 = 200 cm²"] },
        { value: 1000, why: "The percent sign got lost. As a plain number, 2% is 0.02.", mistake: "lost-unit", work: ["2 × 10,000 = 20,000", "20,000 / 20 = 1,000 cm²"] },
        { value: 500, why: "That's how much of the wall there is for each disc. But only 2% of the balls hit, so the disc covers only 2% of it.", mistake: "one-left-out", work: ["10,000 / 20 = 500 cm²"] },
        { value: 4000, why: "You multiplied by the number of discs. But one disc has to be smaller than all of them together, so divide.", mistake: "upside-down", work: ["200 × 20 = 4,000 cm²"] },
      ],
      solution: ["The balls land evenly, so if 2% of them hit, the discs cover 2% of the wall.", "2% of 10,000 cm² is 0.02 × 10,000 = 200 cm², and that's for all the discs together.", "There are 20 of them and none overlap, so each has 200 / 20 = 10 cm²."],
      sense: "A disc of 10 cm² is about 3.6 cm wide, a little wider than a bottle cap. Twenty of them on a square meter are easy to miss, and that's why so few balls hit.",
    },
    // How many powers of ten lie between a nucleus and the farthest things?
    "2nls0a": {
      idea: "powers-of-ten", level: 1,
      typed: [
        { value: 11, why: "You subtracted 15 from 26, as if both exponents were above zero. But 10⁻¹⁵ is below 1 and 10²⁶ is above it, so the steps add up.", mistake: "lost-minus", work: ["26 − 15 = 11"] },
        { value: 26, why: "That's only the part from 1 meter up to the farthest things. The part from the nucleus up to 1 meter is missing.", mistake: "other-part", work: ["10⁰ to 10²⁶ is 26 steps"] },
        { value: 15, why: "That's only the part from a nucleus up to 1 meter. From there it's 26 more steps.", mistake: "other-part", work: ["10⁻¹⁵ to 10⁰ is 15 steps"] },
      ],
      solution: ["Write down the two exponents: −15 and 26.", "From 10⁻¹⁵ up to 10⁰, which is 1, it's 15 steps. From there up to 10²⁶ it's 26 more.", "That makes 15 + 26 = 41. You can also subtract the exponents: 26 − (−15) = 41."],
      sense: "You can check it by multiplying: 10⁻¹⁵ × 10⁴¹ = 10²⁶, because −15 + 41 = 26.",
    },
    // Why do physicists need enormous accelerators to study the very smallest things?
    "1hgfis3": {
      idea: "short-waves", level: 1, options: [{ mistake: "just-enlarge" }, null, { mistake: "strength-not-fineness" }],
      solution: ["To see a detail, you need a wave that isn't much longer than the detail.", "The shorter the wave, the larger the momentum and energy of each of its particles.", "So the smallest details need particles with the highest energy, and it takes an enormous machine to give them that much.", "The machine doesn't enlarge anything. It makes finer waves."],
      sense: "It's the uncertainty principle from another side, because a small Δx goes with a large Δp.",
    },
  },
};
