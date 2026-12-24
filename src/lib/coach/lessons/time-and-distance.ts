/** The coach for "Measuring time and distance". See README.md in the folder above. */
import { area, fromCases, moving, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { an, capital, many, num, PEOPLE, raised, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "grows-evenly", habit: "scaling", name: "Let it grow evenly",
    thinking: "Twice as much of one thing, twice as much of the other. For prices and for walking at a steady pace that is true, so it is the first thing everybody tries.",
    why: [
      "Let a marble roll down a tilted book. At first it creeps, and at the end it races. It cannot cover the same ground in every second, so twice the time brings much more than twice the way. It brings four times the way.",
      "Now hold a flashlight 1 m from a wall, and then 2 m. The bright spot gets twice as wide and also twice as high. The same light has to cover four times the area, so each bit of wall gets only a quarter of it.",
      "With halving it is different again. Fold a sheet of paper three times, and it has 8 layers, not 3. So one eighth is left after three halvings, not after eight.",
    ],
    fix: "Ask what else changes along the way. If the thing also gets faster, or the light also spreads in a second direction, the factor counts twice. If something halves again and again, count the halvings.",
    always: "Double one thing in your head. Does the other really double, or do more?",
  },
  {
    id: "square-is-double", habit: "sums", name: "Took the square for a doubling",
    thinking: "A small raised number looks like \"times that number\". So 5² turns into 5 × 2, and undoing it looks like \"half of it\". For 2² they even agree, because 2 × 2 is 4 either way.",
    why: [
      "Lay floor tiles. A square with 3 tiles along each side holds 9 tiles, not 6. With 10 along each side it holds 100, not 20.",
      "Going back is the same. Which square floor is made of 900 tiles? One with 30 along each side. With 450 along each side you would need more than 200,000 tiles.",
      "Three halvings in a row are of the same kind: 2 × 2 × 2 = 8, so an eighth is left, and not a sixth.",
    ],
    fix: "Read 5² as \"five fives\", and √900 as \"which number, times itself, makes 900?\"",
    always: "Squared means times itself. Check with 3: it gives 9.",
  },
  {
    id: "other-part", habit: "reading", name: "Gave the other one of two numbers",
    thinking: "Two numbers belong together here, such as what is left and what is gone, or the whole way and its last stretch. You had one of them in your hands, and it got taken for the other.",
    why: [
      "After two half-lives a quarter of the atoms is left, and three quarters are gone. Both are true at the same moment. Only the wording says which one to give.",
      "Take a ball that rolls 1 m in the first second. After three seconds it has gone 9 m in all. But during the third second alone it goes only 5 m, for 4 of the 9 were behind it already.",
    ],
    fix: "Draw one bar for the whole. Mark the two parts on it, and point at the one that the question names.",
    always: "Draw the whole as a bar and point at the part that is asked for.",
  },
  {
    id: "heavy-beat", habit: "everyday", name: "Thought the weight sets the beat",
    thinking: "A light thing is easier to get moving, and a heavy one is pulled harder. So it seems that the weight must have a say in how fast something swings.",
    why: [
      "Both halves of that are true, and they cancel. Something twice as heavy is pulled twice as hard, and it is also twice as hard to get moving. So it swings just as before.",
      "Try it. Tie a spoon to a string and time ten swings. Then hang three spoons on the same string. The ten swings take just as long. Now make the string four times as long, and each swing takes twice as long.",
    ],
    fix: "Look at the length. It sets the time of a swing, together with gravity. The weight has no say.",
    always: "For a pendulum, look at the length and forget the weight.",
  },
  {
    id: "more-means-more", habit: "scaling", name: "Thought more always goes with more",
    thinking: "Many things do grow together, so it is natural to pair large with large and long with fast. Here one of the two goes up while the other goes down.",
    why: [
      "Hold a finger close to your nose and blink from one eye to the other. It jumps a lot. Stretch out your arm, and it jumps less. The larger jump belongs to the smaller distance.",
      "Or think of a playground. On long ropes a swing takes its time, and on short ropes it goes quickly. So a longer pendulum makes a slower clock.",
    ],
    fix: "Before you use a rule, try the two ends in your head: very near and very far, or very short and very long.",
    always: "Picture one extreme case first. Does the answer go up or down?",
  },
  {
    id: "trusted-one-clock", habit: "limits", name: "Trusted one clock without a check",
    thinking: "A good clock runs evenly, and you relied on that. It is what clocks are made for, and in daily life hardly anyone checks one.",
    why: [
      "Two things can go wrong. The clock may run unevenly, and nobody who looks at this one clock alone can tell. Or it runs evenly, but it did not start at zero. A stopwatch that already showed 5 minutes when the race began gives a wrong time at the end, however well it runs.",
      "That is why the age of a rock is read from two kinds of uranium. And it is why the Earth lost its job as the standard clock: many atomic clocks agreed with each other, and not with the Earth.",
    ],
    fix: "Ask two questions of every clock: what did it show at the start, and which other clock, of a different kind, agrees with it?",
    always: "Ask where the clock started and what it was checked against.",
  },
  {
    id: "lost-unit", habit: "units", name: "Lost something beside the digits",
    thinking: "You worked with the right digits, and something that stood beside them got lost: the milli in mm, a percent sign, or a small raised power of ten.",
    why: [
      "A step of 1 mm and a walk of 1 km have the same digit, and between them lies a factor of a million. With very large and very small numbers the digits are the smaller part of the story.",
      "Percent means \"out of 100\". If 2% of the darts hit, that is 2 of every 100, or 0.02 of them. With a plain 2 in its place, the coins would have to cover the wall twice over.",
    ],
    fix: "Turn everything into plain meters, seconds and shares before you calculate: 0.6 mm is 6 × 10⁻⁴ m, and 2% is 0.02.",
    always: "First turn everything into meters, seconds and plain shares.",
  },
  {
    id: "lost-minus", habit: "direction", name: "Dropped a minus in a power",
    thinking: "You took one exponent from the other, which is the right idea. But the small raised minus is easy to overlook, and without it 10⁻¹⁵ looks like 10¹⁵.",
    why: [
      "Count the steps like floors of a building. From the 15th floor below the ground up to the street is 15 floors, and from there up to the 26th is 26 more. Together that makes 41, not 11.",
      "Here is a case to check in your head. A millimeter is 10⁻³ m and a kilometer is 10³ m. How many powers of ten lie between them? A kilometer is a million millimeters, so it is 6 and not 0.",
    ],
    fix: "Draw a line with 10⁰, which is 1, in the middle. Mark the two powers on it and count the steps from one to the other.",
    always: "On two sides of 1, add the steps. On the same side, take one from the other.",
  },
  {
    id: "one-left-out", habit: "part", name: "Left one of the parts out",
    thinking: "More than one thing counts here, and one of them is quiet: the way back of an echo, a factor in front, or a second thing that changes at the same time. You worked with the loud one.",
    why: [
      "Shout at a cliff 340 m away. The sound needs 1 second to get there and another second to come back, so you hear yourself after 2 seconds. If you count the 2 seconds as one way, the cliff would be at 680 m.",
      "With a star it is the same. In six months the Earth goes from one side of the Sun to the other. That is twice the distance to the Sun, not once. The second half is easy to forget because nothing in the story shouts it out.",
    ],
    fix: "Make a small sketch of the whole story and mark every part that has a number or a direction. Then see whether each of them is in your sum.",
    always: "Go through the story once more: is every part of it in my sum?",
  },
  {
    id: "same-amount", habit: "scaling", name: "Took away the same amount each time",
    thinking: "One half goes in the first half-life, so it seems that the other half goes in the second, and then nothing is left. A candle burns down like that, the same bit every hour.",
    why: [
      "Let 1,000 people each flip a coin once a minute, and whoever gets tails goes home. After one minute about 500 are left. In the next minute another 500 cannot leave, for only 500 coins are in the air. About 250 go.",
      "Atoms do the same. Fewer atoms, fewer that go. That is why a little carbon-14 is still there after four or five half-lives.",
    ],
    fix: "Take the share from what is still there, every time anew. Never take away the same number twice.",
    always: "Each half-life takes half of what is still there.",
  },
  {
    id: "found-or-true", habit: "viewpoint", name: "Mixed up the true and the found",
    thinking: "There are two numbers in this story: how it really is, and what someone finds who does not know something. You thought about the right thing, and gave the verdict from the other side.",
    why: [
      "A friend does not know that your kitchen clock is 10 minutes fast. It is really 8:00, and she reads 8:10. The time she believes is too late, while the true time is earlier than she thinks. Two views, two opposite words.",
      "With a crystal that had lead in it from the start, it is the same. It is younger than it looks. So the age that somebody finds is too old.",
    ],
    fix: "Write two lines: \"really\" and \"what the person finds\". Fill in both before you say too large or too small.",
    always: "Two lines: how it is, and what the person finds.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "Your number is right, and you need it on the way. After some work it feels like the end. But one more step was left.",
    why: [
      "Say it with its name. \"The ball goes 16 times as far\" is true, but 16 is a factor and not a distance. \"The discs cover 200 cm²\" is true, but the question was about a single disc.",
      "The unit gives it away. If the question wants meters and you hold a plain number, or a number of half-lives, you are not there yet.",
    ],
    fix: "Put a name and a unit on your last number, and compare it with the last sentence of the question.",
    always: "Name your number, then read the last sentence again.",
  },
  {
    id: "mixed-methods", habit: "names", name: "Mixed up angle and brightness",
    thinking: "The distance of a star can be told by an angle or by brightness. The two are easy to mix, and you reached for something that belongs to the other one.",
    why: [
      "The triangle wants two views and an angle. It works for a black chimney at noon just as well as for a star, and it never asks how bright anything is. The brightness method wants one view, and you must know what kind of star it is.",
      "They follow different rules, too. Twice as far, the jump of a finger is half as large. Twice as far, a lamp gives a quarter of the light, because light spreads out in two directions, sideways and up and down.",
    ],
    fix: "Ask first what was measured, an angle or a brightness. Then use only the rule that belongs to it.",
    always: "An angle shrinks with the distance, brightness with the distance squared.",
  },
  {
    id: "just-enlarge", habit: "picture", name: "Thought enlarging is enough",
    thinking: "A magnifying glass makes small print readable. So a stronger one, or a better one, should show smaller things, and there seems to be no end to it.",
    why: [
      "Zoom into a photo on your phone. At first you see more, and then only larger blurs. The picture holds no finer detail, however large you make it. With light it is the same. A wave half a thousandth of a millimeter long blurs everything much smaller than that, before any lens gets hold of it.",
      "Feel a key in your pocket with a thick mitten on, and then with a bare fingertip. What helps is a finer finger, not a larger picture.",
    ],
    fix: "Ask how long the wave is that touches the thing. Only details of about that size or larger can show up.",
    always: "First ask how fine the wave is, then how strong the lens is.",
  },
  {
    id: "strength-not-fineness", habit: "cause", name: "Took it for a matter of strength",
    thinking: "A stronger beam or a huge machine sounds as if it could force its way to the small thing. Strength helps with everything that is heavy or tough, so it should help here too.",
    why: [
      "Small things are not hard to move. A billion billion nuclei of lead weigh about a third of a milligram. Nobody needs a ring 27 km long to push that.",
      "The energy is needed for another reason. The shorter a wave is, the larger are its momentum and its energy. To get a wave as short as a nucleus is wide, you have to give each particle that much. A thousand weak particles do not help, just as a thousand thick mittens do not feel a key.",
    ],
    fix: "Read \"high energy\" as \"short wave\", and \"short wave\" as \"fine detail\".",
    always: "High energy means short waves, and short waves show fine details.",
  },
  {
    id: "upside-down", habit: "sums", name: "Put the numbers together the wrong way",
    thinking: "You had the right numbers, and then multiplied where you should divide, or the other way around. When everything is in place, that last choice is made quickly.",
    why: [
      "Ask what an extreme case would do. Something faster needs less time for the same track, so the speed has to stand below the line. If your way gives more time for more speed, turn it over.",
      "The units tell the same story. Meters divided by meters per second leave seconds. Multiplied, they leave something that no clock can show.",
    ],
    fix: "Say it in words first: more of this, more or less of that? Then choose between times and divided by.",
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
    spot: "Something starts from rest and gets steadily faster, like a ball on a ramp or a falling stone. You know how far it comes in one time and want another time or distance.",
    teach: [
      "Picture a bus that pulls away from a stop. In the first second it moves half a meter. In the next second it moves 1.5 m, then 2.5 m, then 3.5 m. Each second brings one meter more than the one before, because the bus gets faster by the same amount each time.",
      "Now add up from the start: 0.5, then 2, then 4.5, then 8 m. Counted in halves of a meter that is 1, 4, 9, 16. Every time the number of seconds comes out multiplied by itself.",
      "You can see why with coins. Lay down 1 coin. Put 3 around its corner and you have a square of 4. Put 5 around that and you have a square of 9. The border always needs two more coins than the last one: 1, 3, 5, 7. That is just how the extra way grows from second to second.",
      "So one distance is enough to know them all. Take the way of the first second, and multiply it by the time squared.",
    ],
    see: {
      demo: { module: "motion", params: { velocity: 0, acceleration: 2, time: 5 }, sliders: ["acceleration", "time"] },
      guess: "This car covers 1 m in the first second. It drives for 5 seconds. How far does it go in the fifth second alone? Make a guess, then read its position at 4 and at 5 seconds.",
      saw: "It is at 16 m after 4 seconds and at 25 m after 5. So the fifth second alone brings 9 m, nine times as much as the first. The gaps between the dots are 1, 3, 5, 7 and 9 m.",
    },
    plan: [
      "Check that it starts from rest and speeds up steadily. Only then does the rule hold.",
      "Find how many times as long the new time is as the known one.",
      "Multiply that number by itself. This is how many times as far it goes.",
      "If the distance is known and the time is asked, go backward: divide the distances, then take the root.",
      "If only one stretch is asked, take the way up to its end minus the way up to its beginning.",
    ],
    say: {
      ask: "A sled goes 1 m in the first second. Why does it not go 5 m in five seconds?",
      points: ["Five meters would be right for a steady speed", "The sled gets faster all the time", "So each second brings more than the one before", "Together the way grows with the time squared, which makes 25 m"],
      model: "It would go 5 m if every second were like the first. But the sled keeps getting faster. In the second second it goes 3 m, then 5, then 7, then 9. Add them up, and after five seconds it has gone 25 m. That is five times five, the time multiplied by itself.",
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
            { value: d * k, why: `You let the distance grow evenly with the time. But the ${thing} gets faster, so the later seconds bring more than the first.`, mistake: "grows-evenly", work: [`${k} × ${num(d)} = ${num(d * k)} m`] },
            { value: d * 2 * k, why: `Squared means ${k} × ${k}, and not 2 × ${k}.`, mistake: "square-is-double", work: [`2 × ${k} = ${2 * k}`, `${2 * k} × ${num(d)} = ${num(2 * k * d)} m`] },
            { value: k * k, why: `${k * k} is how many times as far it goes. The distance is that many times the ${num(d)} m.`, mistake: "stopped-early", work: [`${k} × ${k} = ${k * k}`] },
            { value: D - d, why: `That is only the way after the first ${one ? "second" : `${t1} seconds`}. The ${num(d)} m before that count as well.`, mistake: "other-part", work: [`${num(D)} − ${num(d)} = ${num(D - d)} m`] },
          ],
          typed: { unit: "m", hint: `How many times as long is it now? The distance grows as that number multiplied by itself.` },
          solution: [`Compare the times: ${t2} seconds are ${k === 2 ? "twice" : `${k} times`} as long as ${one ? "the first second" : `${t1} seconds`}.`, `From rest the distance grows as the time squared, so it is ${k} × ${k} = ${k * k} times as large.`, `${k * k} × ${num(d)} m = ${num(D)} m.`],
          sense: `At the start it is slow. The first ${one ? "second brings" : `${t1} seconds bring`} only ${num(d)} m, and ${t2 - t1 === 1 ? "the next one brings" : `the ${t2 - t1} seconds after that bring`} ${num(D - d)} m.`,
          proof: () => rolled(s, t2),
        };
      }
      if (level === 2) {
        if (r.chance(0.5)) {
          const t = r.int(3, 9), D = round(s * t * t, 6);
          if (D > longest || D < shortest) return null;
          return {
            question: `A ${slope} is ${num(D)} m long. A ${thing} starts from rest at the top and covers ${num(s)} m in the first second. How many seconds does it need from the top to the bottom?`,
            right: { value: t, why: `The whole way is ${num(D)} / ${num(s)} = ${t * t} times as long as the way of the first second. And ${t} × ${t} = ${t * t}, so it takes ${t} seconds.` },
            wrong: [
              { value: t * t, why: `You divided the length into pieces of ${num(s)} m, as if every second were like the first. It gets faster, so it needs far fewer seconds.`, mistake: "grows-evenly", work: [`${num(D)} / ${num(s)} = ${t * t} s`] },
              { value: (t * t) / 2, why: `You took half of ${t * t}. The question is which number, times itself, gives ${t * t}.`, mistake: "square-is-double", work: [`${num(D)} / ${num(s)} = ${t * t}`, `${t * t} / 2 = ${num((t * t) / 2)} s`] },
              { value: Math.sqrt(D), why: `You took the root of the length itself. The ${num(s)} m of the first second have to come in first.`, mistake: "one-left-out", work: [`√${num(D)} = ${num(Math.sqrt(D))} s`] },
            ],
            typed: { unit: "s", hint: `How many times as long as ${num(s)} m is the whole way? Which number, times itself, gives that?` },
            solution: [`The ${thing} covers ${num(s)} m in the first second. The whole way is ${num(D)} / ${num(s)} = ${t * t} times that.`, "The distance grows as the time squared. So ask which number, times itself, gives this factor.", `${t} × ${t} = ${t * t}, so it takes ${t} seconds.`],
            sense: `At a steady ${num(s)} m each second it would take ${t * t} seconds. It gets faster, so ${t} is sensible.`,
            proof: () => moving({}, () => [2 * s, 0], (b) => b.x >= D, 0.001).t,
          };
        }
          const n = r.int(3, 7), all = round(s * n * n, 6), before = round(s * (n - 1) ** 2, 6), part = round(all - before, 6);
          if (all > longest) return null;
          return {
            question: `A ${thing} starts from rest on a ${slope} and covers ${num(s)} m in the first second. How far does it go during the ${NTH[n]} second alone?`,
            right: { value: part, why: `After ${n} seconds it has gone ${num(all)} m, and after ${n - 1} it had gone ${num(before)} m. The difference is ${num(part)} m.` },
            wrong: [
              { value: all, why: `That is the whole way from the start to the end of the ${NTH[n]} second. What lay behind it already has to come off.`, mistake: "other-part", work: [`${n} × ${n} = ${n * n}`, `${n * n} × ${num(s)} = ${num(all)} m`] },
              { value: s, why: `That would be right if every second brought the same ${num(s)} m. But it is faster by now.`, mistake: "grows-evenly", work: [`Each second brings ${num(s)} m.`] },
              { value: n * s, why: `You let the ways of the single seconds grow as 1, 2, 3. They grow as 1, 3, 5, for only then do they add up to 1, 4, 9.`, mistake: "grows-evenly", work: [`${n} × ${num(s)} = ${num(n * s)} m`] },
              { value: before, why: `That is how far it has come when the ${NTH[n]} second begins. The question asks how far it goes from there on.`, mistake: "other-part", work: [`${n - 1} × ${n - 1} × ${num(s)} = ${num(before)} m`] },
            ],
            typed: { unit: "m", hint: `Work out where it is at the end of the ${NTH[n]} second and where it was at the beginning of it.` },
            solution: [`The ${NTH[n]} second runs from ${many(n - 1, "second")} to ${n} seconds after the start.`, `At its end the ${thing} has gone ${n} × ${n} × ${num(s)} = ${num(all)} m.`, `At its beginning it had gone ${n - 1} × ${n - 1} × ${num(s)} = ${num(before)} m.`, `In between it covers ${num(all)} − ${num(before)} = ${num(part)} m.`],
            sense: `That is ${2 * n - 1} times the way of the first second. The single seconds follow the pattern 1, 3, 5, 7 and so on.`,
            proof: () => rolled(s, n) - rolled(s, n - 1),
          };
      }
      if (r.chance(0.5)) {
        const u = r.int(2, 14), m = r.int(2, 5), n = r.not(3, 8, [m]), gap = (2 * m - 1) * u, all = n * n * u, story = r.pick(["A drum beats evenly.", "Water drips evenly from a tap, and each drip is one beat.", "Somebody counts the time in beats of the pulse.", "A bell rings at even beats."]);
        if (all > 1000) return null;
        return {
          question: `${story} A ball starts from rest on a ramp just at a beat. During the ${NTH[m]} beat alone the ball covers ${gap} cm. How far from the start is it after ${n} beats?`,
          right: { value: all, why: `The single beats bring 1, 3, 5, 7 units. The ${NTH[m]} one brings ${2 * m - 1}, so a unit is ${gap} / ${2 * m - 1} = ${u} cm. After ${n} beats it has gone ${n * n} units, ${num(all)} cm.` },
          wrong: [
            { value: gap * n, why: `You gave every beat the same ${gap} cm. The early beats bring less and the later ones more.`, mistake: "grows-evenly", work: [`${n} × ${gap} = ${num(n * gap)} cm`] },
            { value: (n / m) ** 2 * gap, why: `You took the ${gap} cm for the whole way after ${m} beats. It is only what the ${NTH[m]} beat adds to it.`, mistake: "other-part", work: [`${n * n} / ${m * m} × ${gap} = ${num((n / m) ** 2 * gap)} cm`] },
            { value: (2 * n - 1) * u, why: `That is what beat number ${n} brings alone. All the beats before it belong to the way as well.`, mistake: "other-part", work: [`${2 * n - 1} × ${u} = ${(2 * n - 1) * u} cm`] },
            { value: u, why: `${u} cm is the way of the first beat. From there you get to ${n} beats.`, mistake: "stopped-early", work: [`${gap} / ${2 * m - 1} = ${u} cm`] },
          ],
          typed: { unit: "cm", hint: `From rest the whole way grows as 1, 4, 9, 16. How much of that does the ${NTH[m]} beat add?` },
          solution: [`Call the way of the first beat one unit. After 1, 2, 3, 4 beats the ball has gone 1, 4, 9, 16 units.`, `During the ${NTH[m]} beat it goes from ${(m - 1) ** 2} to ${m * m} units, so it covers ${2 * m - 1}.`, `These ${2 * m - 1} units are ${gap} cm, so one unit is ${gap} / ${2 * m - 1} = ${u} cm.`, `After ${n} beats it has gone ${n} × ${n} = ${n * n} units: ${n * n} × ${u} = ${num(all)} cm.`],
          sense: "You never had to know how long a beat is. Galileo did not know it either. Equal beats are enough.",
          proof: () => { const step = rolled(1, m) - rolled(1, m - 1); return (rolled(1, n) / step) * gap; },
        };
      }
        const late = r.int(1, 4), t = late + r.int(1, 4), first = s * t * t, second = round(s * (t - late) ** 2, 6), apart = round(first - second, 6);
        if (first > longest) return null;
        return {
          question: `Two equal ${thing}s start from rest at the same place on a ${slope}, the second one ${many(late, "second")} after the first. Each covers ${num(s)} m in its first second. How far apart are they ${t} seconds after the first one started?`,
          right: { value: apart, why: `The first has been moving for ${t} seconds and is at ${num(first)} m. The second has had only ${many(t - late, "second")} and is at ${num(second)} m. That is ${num(apart)} m.` },
          wrong: [
            { value: s * late * late, why: `That is the lead at the moment when the second one starts. From then on the first is always the faster of the two, so the gap keeps growing.`, mistake: "grows-evenly", work: [`${late} × ${late} × ${num(s)} = ${num(s * late * late)} m`, "The gap stays the same."] },
            { value: second, why: `That is how far the second one has gone. The question asks for the gap between the two.`, mistake: "other-part", work: [`${t - late} × ${t - late} × ${num(s)} = ${num(second)} m`] },
            { value: first, why: `That is how far the first one has gone. The second has set off as well.`, mistake: "one-left-out", work: [`${t} × ${t} × ${num(s)} = ${num(first)} m`] },
            { value: s * late, why: `Being ${many(late, "second")} ahead is not worth the same ${num(s)} m a second all the time. The first one is much faster by then.`, mistake: "grows-evenly", work: [`${late} × ${num(s)} = ${num(s * late)} m`] },
          ],
          typed: { unit: "m", hint: "Work out where each one is at that moment. How long has each been on its way?" },
          solution: [`The first one has been on its way for ${t} seconds: ${t} × ${t} × ${num(s)} = ${num(first)} m.`, `The second one started ${many(late, "second")} later, so it has had ${many(t - late, "second")}: ${t - late} × ${t - late} × ${num(s)} = ${num(second)} m.`, `They are ${num(first)} − ${num(second)} = ${num(apart)} m apart.`],
          sense: "On a level road at steady speed the gap would stay as it was. Here it grows with every second, as between drops that fall from a tap.",
          proof: () => { let gap = 0; const b = { a: 0, va: 0, c: 0, vc: 0 }, dt = 0.002, steps = Math.round(t / dt), start = Math.round(late / dt); for (let i = 0; i < steps; i++) { b.va += s * dt; b.a += b.va * dt; b.va += s * dt; if (i >= start) { b.vc += s * dt; b.c += b.vc * dt; b.vc += s * dt; } gap = b.a - b.c; } return gap; },
        };
    },
  },
  {
    id: "even-beats", name: "What makes a good clock", concept: true,
    spot: "The question is about a clock itself: a pendulum that runs fast or slow, whether beats are even, or which clock to believe.",
    teach: [
      "You are locked in a room without a window, and you want to boil an egg for five minutes. What could you use? Your breath, a tap that drips, a key swinging on a string. All of them do one thing over and over. That is all a clock is: something that repeats, and somebody who counts.",
      "But does your key swing evenly? Looking harder at the key will not tell you. So start the tap and the key together and count both. If 10 swings go with 14 drips now, and again in an hour, and again tomorrow, then two things that know nothing of each other keep in step. The simplest reason is that both are even.",
      "This is how every clock was judged, up to the atomic ones. Many clocks that work in different ways agree, and we call that time. If one of them falls out of step, it is the one that wanders.",
      "The key on its string has one more thing to teach. A longer string makes a slower swing, and a heavier key changes nothing.",
    ],
    see: {
      demo: { module: "pendulum", params: { length: 1, mass: 1, angle: 10 }, sliders: ["angle", "mass", "length"] },
      guess: "A clockmaker wants every swing to take the same time, even when the swings die down. Read the period at 10°. Then let it swing wide, from 80°. Does the wide swing take longer, shorter or just as long?",
      saw: "At 10° one swing there and back takes 2.01 seconds, and at 5° as good as the same. From 80° it takes 2.28 seconds. So the beats are even only as long as the swings are small. That is why the pendulum of a clock moves so little.",
    },
    plan: [
      "Ask what repeats in this clock, and what could make one beat longer or shorter than another.",
      "For a pendulum look at the length: longer means slower. Leave the weight out.",
      "Ask what the clock showed at the start.",
      "Ask which other clock, one that works in a different way, agrees with it. The one that stands alone is the one to doubt.",
    ],
    say: {
      ask: "How do we know that an atomic clock is even, if there is no better clock to test it with?",
      points: ["Nobody can prove that a single clock is even", "You can build many, also of different kinds", "They stay in step with each other", "It would be very odd if all of them were uneven in the same way"],
      model: "You cannot prove it with one clock alone. But you can build many of them, in different countries and with different atoms, and let them run side by side. They stay in step to a tiny fraction of a second. If they were uneven, all of them would have to be uneven in exactly the same way, and nobody can think of a reason for that. So we trust the agreement.",
    },
    step: "What makes a clock?",
    make: fromCases({
      1: [
        (r) => {
          const what = r.pick(["A grandfather clock", "The old clock in a village tower, with a long pendulum,", "A kitchen clock with a small pendulum", "A pendulum clock that somebody built from wood"]), gains = r.chance(0.5), by = r.pick([2, 3, 4, 5, 8]);
          return {
            question: `${what} ${gains ? "gains" : "loses"} ${by} minutes every day. What do you do with the pendulum?`,
            right: [gains ? "Make it a little longer" : "Make it a little shorter", gains ? "The clock runs too fast, so each swing should take more time. A longer pendulum does that." : "The clock runs too slow, so each swing should take less time. A shorter pendulum does that."],
            wrong: [
              [gains ? "Make it a little shorter" : "Make it a little longer", gains ? "That makes each swing quicker still, and the clock gains even more." : "That makes each swing slower still, and the clock loses even more.", "more-means-more"],
              [gains ? "Hang a heavier weight on it" : "Hang a lighter weight on it", "The weight has no say. Gravity pulls a heavier one harder, but it is also harder to get moving.", "heavy-beat"],
            ],
            solution: [gains ? "The clock gains time, so it counts too many swings in a day. Each swing has to take longer." : "The clock loses time, so it counts too few swings in a day. Each swing has to be quicker.", "The time of a swing depends on the length: longer is slower, shorter is quicker. The weight makes no difference.", `So make the pendulum a little ${gains ? "longer" : "shorter"}.`],
            sense: `A day has 1,440 minutes, so ${by} minutes are a very small part of it. A small change of the length is enough. Such clocks have a screw below the weight for it.`,
            because: "On a playground the swing with the long ropes goes slowly and the one with the short ropes goes quickly, whoever sits on it.",
          };
        },
        (r) => {
          const [heavy, light, where] = r.pick([["a grown man", "a small child", "sit on two playground swings with ropes of the same length"], ["a heavy bronze lamp", "a light tin lamp", "hang on chains of the same length in a church"], ["a sack of sand", "an equal sack of feathers", "hang on ropes of the same length from a beam"], ["an iron ball", "a wooden ball of the same size", "hang on threads of the same length"]] as const);
          return {
            question: `${capital(heavy)} and ${light} ${where}. Both are pulled a little to the side and let go at the same moment. Which one is back first?`,
            right: ["Both are back at about the same time", "The time of a swing depends on the length, and the lengths are the same."],
            wrong: [["The heavy one, because it is pulled down harder", "It is pulled harder, that is true. But it is also harder to get moving, by the same factor.", "heavy-beat"], ["The light one, because it is easier to move", "It is easier to move, that is true. But it is also pulled less, by the same factor.", "heavy-beat"]],
            solution: ["Gravity pulls the heavier one harder.", "The heavier one is also harder to get moving, by just the same factor. The two cancel.", "What is left is the length. It is the same for both, so they swing together."],
            sense: "Galileo wrote that he hung a ball of lead and a ball of cork on two equal threads, and that they kept in step for a hundred swings.",
            because: "Cut the heavy one into pieces, each like the light one, on threads of their own. They all swing side by side, so tying them together changes nothing.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), [good, bad, why] = r.pick([
            ["A stone on a string, swinging a little to and fro", "A candle that flickers in the wind", "A candle burns faster in the wind and slower in still air, so equal lengths do not mean equal times."],
            ["Water dripping from a barrel that is always kept full", "Water running out of a barrel that slowly gets empty", "The less water is left, the more slowly it runs. So the last cup takes much longer than the first."],
            ["Sand running again and again through the same glass", "Footsteps on the way around the island", "Nobody walks evenly for hours, uphill and downhill, fresh and tired."],
          ] as const);
          return {
            question: `${who} is stranded on an island without a watch and needs a clock. Which of these is the best one?`,
            right: [good, "It does the same thing over and over, and each beat lasts as long as the one before."],
            wrong: [[bad, why, "trusted-one-clock"], ["Counting to sixty in the head, again and again", "People count faster when they are excited and slower when they are tired, and they do not notice.", "trusted-one-clock"]],
            solution: ["A clock is something that repeats, and somebody who counts.", "It is good if nothing about it changes between the first beat and the last one.", `Go through the choices with this question. Only one passes: ${good.charAt(0).toLowerCase()}${good.slice(1)}.`],
            sense: `${who} can test it: count it against something quite different, such as the time from noon to noon.`,
            because: "Let two of them run side by side and compare the counts every hour. The good one gives the same count again and again.",
          };
        },
      ],
      2: [
        (r) => {
          const who = r.pick(PEOPLE), n = r.pick([10, 20, 25, 50]), off = r.pick([0.2, 0.3, 0.4]);
          return {
            question: `${who} wants to know how long one swing of a pendulum takes. Pressing the button of the stopwatch by hand makes each reading wrong by about ${off} seconds. What helps most?`,
            right: [`Time ${n} swings in a row and divide by ${n}`, `The ${off} seconds of the hand come in only once and are shared among ${n} swings.`],
            wrong: [["Buy a stopwatch that shows thousandths of a second", "The watch is not the trouble. The hand is late or early by far more than that, whatever the watch can show.", "trusted-one-clock"], ["Hang on a heavier weight, so that the swing gets slower", "The weight does not change the time of a swing.", "heavy-beat"]],
            solution: [`The mistake is made when the button is pressed, about ${off} seconds in all.`, `It is just as large for ${n} swings as for one.`, `Divide by ${n}, and the mistake is divided as well: ${off} / ${n} = ${num(off / n)} seconds for each swing.`],
            sense: "It works because the beats are even. That is the one thing you have to trust here.",
            because: "Think of one sheet of a book. You cannot measure its thickness with a ruler, but a hundred sheets together are easy.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), [one, two] = r.pick([["a pendulum clock", "a wind-up watch"], ["a kitchen clock", "an alarm clock"], ["a sand glass", "a water clock"]] as const), by = r.pick([2, 3, 5, 10]);
          return {
            question: `${who} has ${one} and ${two}. Every day they drift ${by} minutes further apart. How can ${who} find out which one is at fault?`,
            right: ["Compare both with other clocks, and see which of the two agrees with them", "One clock cannot judge another. Several that work in different ways can."],
            wrong: [["Believe the one that was more expensive", "A price does not keep time. Only a comparison shows which one wanders.", "trusted-one-clock"], ["Believe the one that has always been right so far", "How does anybody know that it was right so far? That again takes another clock to compare with.", "trusted-one-clock"]],
            solution: ["Two clocks that disagree show that at least one is wrong. They cannot show which one.", "So bring in others that have nothing to do with these two, such as the Sun at noon or the radio.", "The one that stays in step with the others is trusted. The one that stands alone is not."],
            sense: "Sailors used to say: go to sea with one clock or with three, but never with two.",
            because: `If both were off, in opposite directions, only an outside clock could show it. Neither ${one} nor ${two} could.`,
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), [a, b, n] = r.pick([["the drips of a tap", "one noon to the next", 9000], ["the swings of a hanging stone", "one turn of a sand glass to the next", 1800], ["the drips in a cave", "one noon to the next", 21600], ["the turns of a mill wheel", "one ring of the church bell to the next", 240]] as const);
          return {
            question: `${who} counts ${a} from ${b} and gets ${num(n)}. The next time it is ${num(n)} again, and the time after that as well. What does this show?`,
            right: ["Most likely both are even", "Two things that have nothing to do with each other would hardly be uneven in exactly the same way."],
            wrong: [[`${capital(a)} are a perfect clock`, "The count compares two things. It cannot prove that one of them is perfect by itself.", "trusted-one-clock"], [`Only that ${who} counted without a slip`, "The count could be right and still change from time to time, if one of the two were uneven. It does not change, and that says something about both.", "one-left-out"]],
            solution: [`The count says how many of the one fit into the other. If one of them got slower and the other did not, the count would change.`, "It stays the same. So either both are even, or both are uneven in exactly the same way.", "They have nothing to do with each other, so the second would be very odd. We trust the first."],
            sense: "The more different things keep in step, the stronger the case gets. It never becomes a proof.",
            because: "Make one of them uneven in your head, a little slower every day. The count would change from day to day, and it does not.",
          };
        },
        (r) => {
          const [clock, metal] = r.pick([["A tower clock", "an iron rod"], ["A pendulum clock", "a brass rod"], ["A railway station clock of 1850", "a steel rod"]] as const), summer = r.chance(0.5);
          return {
            question: `${clock} has a weight on ${metal}. Metal gets a little longer when it is warm. In ${summer ? "winter" : "summer"} the clock was set right. What does it do in ${summer ? "summer" : "winter"}?`,
            right: [summer ? "It runs a little slow" : "It runs a little fast", summer ? "The warm rod is longer, and a longer pendulum swings more slowly." : "The cold rod is shorter, and a shorter pendulum swings more quickly."],
            wrong: [[summer ? "It runs a little fast" : "It runs a little slow", summer ? "It would, if a longer pendulum swung faster. But it swings more slowly." : "It would, if a shorter pendulum swung more slowly. But it swings faster.", "more-means-more"], ["It runs just the same, because the weight has not changed", "The weight has no say anyway. The length has, and that is what changed.", "heavy-beat"]],
            solution: [`In ${summer ? "summer the rod is warm and a little longer" : "winter the rod is cold and a little shorter"}.`, `${summer ? "A longer pendulum takes more time" : "A shorter pendulum takes less time"} for each swing.`, `So the clock counts ${summer ? "fewer" : "more"} swings in a day and ${summer ? "falls behind" : "gets ahead"}.`],
            sense: "The change is tiny, a few seconds a day. Good old clocks had rods of two metals that made up for it.",
            because: `To set it right again you would have to ${summer ? "raise" : "lower"} the weight a little, and that is just what clockmakers did.`,
          };
        },
      ],
      3: [
        (r) => {
          const [ahead, cause, sense] = r.pick([["falls a little behind in winter and catches up in summer", "the winds, which change with the seasons", "The day changes by about a thousandth of a second. Only clocks that agree far better than that can show it."], ["has fallen behind by many seconds since 1970", "the tides, which brake the Earth", "The Moon and the planets also seem to run ahead of the Earth's time, and all of them in step. They take the side of the atomic clocks."]] as const);
          return {
            question: `Hundreds of atomic clocks around the world stay in step with each other. Measured by them, the turning Earth ${ahead}. What is the simplest reading?`,
            right: ["The Earth does not turn quite evenly", "One thing stands alone and hundreds agree. The one that stands alone is the one that wanders."],
            wrong: [["All the atomic clocks wander together, and the Earth is steady", "Then something would have to reach clocks in every country and disturb them all by the same amount. Nobody knows such a thing.", "trusted-one-clock"], ["Nothing can be said, because the Earth's day is what we call a day", "The word is ours. But whether today's turn and tomorrow's take the same time can be tested, and the test says no.", "trusted-one-clock"]],
            solution: ["No clock is proven right by itself. We go by agreement.", "On one side are hundreds of clocks that keep in step. On the other is the Earth alone.", `For the Earth there is even a good reason: ${cause}. For the atoms there is none.`],
            sense,
            because: "Clocks with different kinds of atoms show the same drift of the Earth. A fault of the clocks would differ from one kind to the other.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), place = r.pick(["the Moon", "Mars"]);
          return {
            question: `${who} takes a pendulum clock and a quartz watch to ${place}, where gravity is weaker than here. The watch keeps time with a shaking crystal. What happens?`,
            right: ["The pendulum clock falls behind the watch", "Weaker gravity pulls the pendulum back more gently, so each swing takes longer. The crystal does not need gravity."],
            wrong: [["The pendulum clock runs ahead, because its weight is lighter there", "The weight is pulled less, but it is just as hard to get moving as here. So it swings more slowly.", "heavy-beat"], ["Both still agree, because a clock shows the time wherever it is", "A clock shows how often something has repeated. If the repeating changes, the clock changes with it.", "trusted-one-clock"]],
            solution: ["Ask of each clock what makes it repeat.", "The pendulum is brought back by gravity. With less gravity it comes back more slowly.", "The crystal is brought back by its own stiffness, and that is the same everywhere.", "So the pendulum clock counts fewer beats, and falls behind."],
            sense: `${place === "Mars" ? "On Mars each swing takes about 1.6 times as long as here." : "On the Moon each swing takes about 2.5 times as long as here."} That is why the choice of the thing that repeats matters.`,
            because: "Go to the extreme. With no gravity at all the pendulum would not come back, and its clock would stand still, while the watch ticks on.",
          };
        },
        {
          question: "Suppose that last night everything in the world became half as fast: all clocks, all atoms, all hearts, the Sun, the light, and your thoughts, all by the same factor. How could we find out?",
          right: ["We could not. Everything still agrees with everything else", "Time is what clocks show when they agree, and they agree as before."],
          wrong: [["An atomic clock would show it, because it is so exact", "It would be half as fast as well, like everything that it is compared with.", "trusted-one-clock"], ["The days would feel twice as long", "Your heart and your thoughts would be half as fast as well. So a day would hold just as many of them as before.", "one-left-out"]],
          solution: ["To notice that a clock is slow, you compare it with another clock.", "Here every single thing that could serve as a clock has changed by the same factor.", "So all comparisons come out as before, and there is nothing left with which to find a difference.", "The question sounds deep, but it has no answer that anybody could check. In physics that is a sign that it says nothing."],
          sense: "It is like asking whether everything has doubled in size overnight, including all the rulers.",
          because: "Write down any measurement of time. It is always a number of beats of one thing during a beat of another, and both numbers have changed alike.",
        },
        (r) => {
          const off = r.pick([150, 300, 400, 700]), wood = r.pick(["old pine trunks", "oak beams from a bog", "very old trees in the mountains"]);
          return {
            question: `The yearly rings of ${wood} are counted. Carbon-14 gives the same wood an age that is ${off} years too small. The count has been checked by three groups. What do you do?`,
            right: ["Use the rings to set the carbon clock right for that age", "Where both clocks work, the one that is checked corrects the other. After that the carbon clock can be used on wood without rings."],
            wrong: [["Believe the carbon-14, because it comes from atoms", "The atoms do decay evenly. But the clock did not start at the same reading in every century, because the air held a different amount.", "trusted-one-clock"], ["Give up carbon-14, because it is wrong", "It is off by a known amount. A clock that is known to run 5 minutes late is still a useful clock.", "one-left-out"]],
            solution: ["The atoms fall apart evenly, so the running of this clock is not the trouble.", "Its start is. The air has not always held the same amount of carbon-14.", "The rings show what the carbon clock should have said for each age.", "So make a table from wood with rings, and use it to correct all other dates."],
            sense: "This is really done. The table now reaches back some 50,000 years, with the help of lake mud, corals and stalagmites.",
            because: "Trees from different continents need nearly the same correction for the same century. So it belongs to the air, and not to the tree or to the atoms.",
          };
        },
      ],
    }),
  },
  {
    id: "powers-of-ten", name: "Tiny and huge: powers of ten",
    spot: "The numbers have many zeros or small raised exponents: how far apart two sizes are, or how long something very fast needs for a track, an echo or a trip through space.",
    teach: [
      "Imagine a very long street. In each house lives something ten times as large as in the house before. In house 0 lives a child, about 1 meter tall. In house 7 lives the Earth, and in house −10, down the other way, lives an atom. The exponent is the number of the house. How far apart are the atom and the Earth? Walk it: 10 houses back to the child, 7 more to the Earth, 17 in all.",
      "Once a speed is known, the same street turns distances into times. On a road with a stone every kilometer, where you drive 1 km a minute, the stones are a clock: at stone 12, twelve minutes have passed. Light is the fastest car of all. It covers 0.3 mm in a picosecond (10⁻¹² s), 30 cm in a nanosecond (10⁻⁹ s) and 300,000 km in a second. So a track of 3 mm means 10 picoseconds.",
      "To divide, do the digits and the exponents apart. For 6 × 10⁻⁴ m at 3 × 10⁸ m/s: 6 / 3 = 2, and −4 − 8 = −12. That gives 2 × 10⁻¹² s.",
      "An echo is the same with one more thought: it goes there and back.",
    ],
    see: {
      demo: { module: "motion", params: { velocity: 20, acceleration: 0, time: 6 }, sliders: ["velocity", "time"] },
      guess: "This car drives at a steady 20 m/s. Hide the time with your hand and look only at the place where it is. When it passes 60 m, how long has it been driving?",
      saw: "Three seconds, because it needs one second for every 20 m. The road itself is the clock. With a particle at 3 × 10⁸ m/s the same idea reads off times that no watch could ever measure.",
    },
    plan: [
      "Write every number as digits times a power of ten, in meters and seconds.",
      "To compare two sizes, count the steps from one exponent to the other. Across 10⁰ the two parts add up.",
      "To find a time, divide the way by the speed: digits by digits, and one exponent minus the other.",
      "Is it an echo? Then the way is there and back.",
      "Bring the result into the unit that is asked for.",
    ],
    say: {
      ask: "How can you measure the life of something that is gone after a millionth of a millionth of a second?",
      points: ["No clock ticks that fast", "But the thing flies at almost the speed of light, which is known", "It leaves a track, and a track can be measured with a ruler", "Length divided by speed is the time"],
      model: "No clock is quick enough for that. But such a particle flies at almost the speed of light, and that speed is known: 0.3 millimeters in a millionth of a millionth of a second. It leaves a track that you can measure under a microscope. If the track is 0.6 millimeters long, it lived twice that time. So the ruler has become the clock.",
    },
    step: "When a ruler becomes the clock",
    before: { lesson: "what-physics-is-about", what: "how to divide powers of ten, with the waves of radio and light as examples" },
    make: (r, level): Made | null => {
      if (level === 1) {
        if (r.chance(0.72)) {
          const LENGTHS = [["A nucleus is about", "m across", -15], ["An atom is about", "m across", -10], ["A virus is about", "m across", -7], ["A bacterium is about", "m long", -6], ["A grain of sand is about", "m across", -3], ["A fingernail is about", "m wide", -2], ["A football field is about", "m long", 2], ["Mount Everest is about", "m high", 4], ["The Earth is about", "m across", 7], ["The Sun is about", "m across", 9], ["The Sun is about", "m away", 11], ["Our galaxy is about", "m across", 21], ["The farthest things we can see are about", "m away", 26]] as const;
          const TIMES = [["Light crosses a nucleus in about", "s", -23], ["One swing of a wave of light takes about", "s", -15], ["Light crosses a room in about", "s", -8], ["The flash of a camera lasts about", "s", -3], ["A day lasts about", "s", 5], ["A month lasts about", "s", 6], ["A long human life lasts about", "s", 9], ["The pyramids of Egypt were built about", "s ago", 11], ["The dinosaurs died out about", "s ago", 15], ["The Earth is about", "s old", 17]] as const;
          const [one, two] = r.some<readonly [string, string, number]>(r.chance(0.6) ? LENGTHS : TIMES, 2), a = Math.max(one[2], two[2]), b = Math.min(one[2], two[2]), steps = a - b, across = a > 0 && b < 0;
          const story = `${one[0]} ${ten(one[2])} ${one[1]}. ${two[0]} ${ten(two[2])} ${two[1]}.`, slip = Math.abs(Math.abs(a) - Math.abs(b)), sum = Math.abs(a) + Math.abs(b);
          const line = across ? `From ${ten(b)} up to 1 it is ${many(-b, "step")}, and from 1 up to ${ten(a)} another ${a}: ${-b} + ${a} = ${steps}.` : `Both lie on the same side of 1, so take the smaller number of steps from the larger: ${Math.max(Math.abs(a), Math.abs(b))} − ${Math.min(Math.abs(a), Math.abs(b))} = ${steps}.`;
          const solution = [`Write down the two exponents: ${num(b)} and ${num(a)}.`, line, `So the larger one is about ${ten(steps)} times as large.`];
          const sense = `Check it by multiplying: ${ten(b)} × ${ten(steps)} = ${ten(a)}, because ${num(b)} + ${steps} = ${num(a)}.`;
          const proof = () => { let n = 0, x = 10 ** b; while (x < 10 ** a / 3) { x *= 10; n++; } return n; };
          const wrongs = [
            ...(across ? [[slip, `You took ${Math.min(-b, a)} from ${Math.max(-b, a)}, as if both exponents were above zero. They lie on two sides of 1, so the steps add up.`, "lost-minus", `${Math.max(-b, a)} − ${Math.min(-b, a)} = ${slip}`]]
              : [[sum, b < 0 ? "You added the two. That would be right if one of them lay above 1 and the other below." : "You added the exponents. That is for multiplying the two numbers, not for comparing them.", b < 0 ? "lost-minus" : "upside-down", `${Math.abs(a)} + ${Math.abs(b)} = ${sum}`]]),
            [Math.abs(a), across ? `That is only the part from 1 up to the larger one. The part below 1 is missing.` : `That is how far the larger one is from 1. The question is how far the two are from each other.`, "other-part", `${Math.abs(a)} steps from 1`],
            [Math.abs(b), across ? `That is only the part from the smaller one up to 1. From there it goes on.` : `That is how far the smaller one is from 1. The question is how far the two are from each other.`, "other-part", `${Math.abs(b)} steps from 1`],
          ] as [number, string, string, string][];
          if (r.chance(0.6)) return {
            question: `${story} How many powers of ten lie between the two?`,
            right: { value: steps, why: line },
            wrong: wrongs.filter(([v]) => v !== 0).map(([value, why, mistake, work]) => ({ value, why, mistake, work: [work] })),
            typed: { unit: "powers of ten", hint: across ? "Taking away a negative number means adding it. Or count the steps up to 10⁰ = 1 first." : "Both exponents lie on the same side of zero. How far apart are they?" },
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
            { value: front * 10 ** lift, why: `You divided the powers of ten and left out the 3 in 3 × 10⁸.`, mistake: "one-left-out", work: [`${num(front)} × ${ten(power)} / 10⁸ = ${num(front * 10 ** lift)}`] },
            { value: 3 * front * 10 ** lift, why: "You multiplied by the 3. The digits have to be divided, just like the powers.", mistake: "upside-down", work: [`3 × ${num(front)} = ${num(3 * front)}`, `${ten(power)} / 10⁸ = ${ten(lift)}`, `${num(3 * front)} × ${ten(lift)} = ${num(3 * front * 10 ** lift)} s`] },
            { value: 3e8 / D, why: "You divided the speed by the distance. A longer way must take more time, not less.", mistake: "upside-down", work: [`3 × 10⁸ / (${num(front)} × ${ten(power)}) = ${num(3e8 / D)}`] },
          ],
          typed: { unit: "s", hint: "Time is distance divided by speed. Divide the digits, and take one exponent from the other." },
          solution: ["Time is distance divided by speed.", `Do the digits first: ${num(front)} / 3 = ${num(front / 3)}.`, `Then the powers: ${power} − 8 = ${lift}, so ${ten(power)} / 10⁸ = ${ten(lift)}.`, `Together ${num(front / 3)} × ${ten(lift)} = ${num(t)} seconds.`],
          sense: t > 7200 ? `That is about ${num(t / 3600, 2)} hours. Even light needs its time out there.` : t > 90 ? `That is ${num(t / 60, 2)} minutes. Even light needs its time out there.` : "Compare: light from the Moon needs a bit more than 1 second.",
          proof: () => { let way = 0, clock = 0; while (way < D) { way += 3e8 * (t / 1000); clock += t / 1000; } return clock; },
        };
      }
      if (level === 2) {
        if (r.chance(0.5)) {
          const [unit, meters, out, seconds, per, name] = r.pick([["mm", 1e-3, "ps", 1e-12, 0.3, "One picosecond (ps) is 10⁻¹² seconds."], ["cm", 1e-2, "ns", 1e-9, 30, "One nanosecond (ns) is 10⁻⁹ seconds."], ["thousandths of a millimeter", 1e-6, "fs", 1e-15, 0.3, "One femtosecond (fs) is 10⁻¹⁵ seconds."]] as const);
          const t = r.pick(unit === "cm" ? [0.5, 1.5, 2, 2.5, 3, 4] : [0.5, 1.5, 2, 3, 4, 5, 6, 8, 12, 15]), L = round(t * per, 6), front = Number((L * meters).toExponential().split("e")[0]), power = Math.floor(Math.log10(L * meters) + 1e-9), exponent = Math.round(Math.log10(seconds));
          return {
            question: `A particle flies at almost the speed of light, 3 × 10⁸ m/s. Before it falls apart it leaves a track ${unit === "thousandths of a millimeter" ? `of ${num(L)} ${unit}` : `${num(L)} ${unit} long`}. How long did it live by our clocks? ${name}`,
            right: { value: t, why: `In 1 ${out} light goes ${num(per)} ${unit}. The track is ${num(L)} / ${num(per)} = ${num(t)} times that long.` },
            wrong: [
              { value: L * per, why: `You multiplied by the ${num(per)}. The question is how many times the ${num(per)} ${unit === "mm" || unit === "cm" ? unit : ""} fit into the track, so divide.`.replace(/ {2,}/g, " "), mistake: "upside-down", work: [`${num(L)} × ${num(per)} = ${num(L * per)}`] },
              { value: per / L, why: "You divided the wrong way around. A longer track must mean a longer life.", mistake: "upside-down", work: [`${num(per)} / ${num(L)} = ${num(per / L)}`] },
              { value: t / meters, why: `The ${unit === "mm" ? "milli in mm" : unit === "cm" ? "centi in cm" : "word thousandths"} got lost on the way. The track is ${num(front)} × ${ten(power)} m.`, mistake: "lost-unit", work: [`${num(L)} / (3 × 10⁸) = ${num(L / 3e8)} s`, `${num(L / 3e8)} s = ${num(t / meters)} ${out}`] },
              { value: L / 3, why: `A power of ten slipped away. Light goes ${num(per)} ${unit === "mm" || unit === "cm" ? unit : "thousandths of a millimeter"} in 1 ${out}, and not 3.`, mistake: "lost-unit", work: [`${num(L)} / 3 = ${num(L / 3)}`] },
            ],
            typed: { unit: out, hint: `Turn the track into meters and divide by 3 × 10⁸ m/s. Or count: in 1 ${out} light goes ${num(per)} ${unit}.` },
            solution: [`The track is ${num(front)} × ${ten(power)} m long.`, `Time is distance divided by speed: ${num(front)} × ${ten(power)} / (3 × 10⁸).`, `Digits: ${num(front)} / 3 = ${num(front / 3)}. Powers: ${num(power)} − 8 = ${num(power - 8)}. That is ${num(front / 3)} × ${ten(power - 8)} s.`, `In units of ${ten(exponent)} s that is ${num(t)} ${out}.`],
            sense: `The shortcut says the same: light needs 1 ${out} for ${num(per)} ${unit}.`,
            proof: () => { const dt = seconds / 200; let way = 0, n = 0; while (way < L * meters * (1 - 1e-9)) { way += 3e8 * dt; n++; } return n / 200; },
          };
        }
          const [story, end, v, times, inner, factor, unit, how, runner] = r.pick([
            ["A ship sends a click of sound down to the sea floor and hears the echo", "How deep is the water?", 1500, [0.2, 0.4, 0.6, 0.8, 1.2, 1.6, 2, 3, 4, 6], "s", 1, "m", "In water sound travels at 1,500 m/s.", "sound"],
            ["A hiker shouts toward a cliff and hears the echo", "How far away is the cliff?", 340, [0.5, 0.8, 1.2, 1.5, 2, 2.5, 3], "s", 1, "m", "In air sound travels at 340 m/s.", "sound"],
            ["A bat squeaks at a moth and hears the echo", "How far away is the moth?", 340, [5, 8, 10, 15, 20, 30], "ms", 1e-3, "m", "Sound travels at 340 m/s, and 1 ms is a thousandth of a second.", "sound"],
            ["A radar station sends a radio pulse toward an airplane and catches the echo", "How far away is the airplane?", 3e5, [0.1, 0.2, 0.3, 0.4, 0.5, 0.8], "ms", 1e-3, "km", "Radio waves travel at 300,000 km/s, and 1 ms is a thousandth of a second.", "pulse"],
            ["A doctor's ultrasound pulse goes into the body and comes back from an organ", "How deep does the organ lie?", 1.5e5, [40, 60, 80, 100, 120, 160], "millionths of a second", 1e-6, "cm", "In the body sound travels at 150,000 cm/s.", "pulse"],
            ["Astronomers send a radar pulse to Venus and catch the echo", "How far away is Venus?", 0.3, [290, 400, 600, 900, 1200, 1500], "s", 1, "million km", "Radar travels at 0.3 million km/s.", "pulse"],
          ] as const);
          const t = r.pick(times), d = (v * t * factor) / 2, shown = `${num(t)} ${inner}`;
          return {
            question: `${story} ${shown} later. ${end} ${how}`,
            right: { value: d, why: `In that time the ${runner} covers ${num(v)} × ${num(t * factor)} = ${num(2 * d)} ${unit}. That is there and back, so the distance is half of it, ${num(d)} ${unit}.` },
            wrong: [
              { value: 2 * d, why: `The echo went there and back. ${num(2 * d)} ${unit} is the whole trip.`, mistake: "one-left-out", work: [`${num(v)} × ${num(t * factor)} = ${num(2 * d)} ${unit}`] },
              { value: 4 * d, why: "You doubled where you should halve. The echo has gone twice the distance, so one distance is half of its way.", mistake: "upside-down", work: [`${num(v)} × ${num(t * factor)} × 2 = ${num(4 * d)} ${unit}`] },
              ...(factor < 1 ? [{ value: d / factor, why: `The time is given in ${inner === "ms" ? "thousandths" : "millionths"} of a second, and that got lost.`, mistake: "lost-unit", work: [`${num(v)} × ${num(t)} / 2 = ${num(d / factor)}`] }] : [{ value: v / t / 2, why: "You divided by the time. An echo that takes longer must come from farther away.", mistake: "upside-down", work: [`${num(v)} / ${num(t)} / 2 = ${num(v / t / 2)}`] }]),
            ],
            typed: { unit, hint: "How far does the echo travel in that time, there and back? And how much of that is the way there?" },
            solution: [`${factor < 1 ? `${shown} are ${num(t * factor)} s. ` : ""}In this time the ${runner} covers speed × time = ${num(v)} × ${num(t * factor)} = ${num(2 * d)} ${unit}.`, "That is the way there and the way back together.", `One way is half of it: ${num(2 * d)} / 2 = ${num(d)} ${unit}.`],
            sense: unit === "million km" ? "Venus is between about 40 and 260 million km away, depending on where the two planets stand." : `Check it forward: ${num(d)} ${unit} there and ${num(d)} ${unit} back make ${num(2 * d)} ${unit}.`,
            proof: () => { const dt = (t * factor) / 2000; return solve((q) => { let at = 0, dir = 1, clock = 0; for (let i = 0; i < 1000000; i++) { at += dir * v * dt; clock += dt; if (dir > 0 && at >= q) dir = -1; if (dir < 0 && at <= 0) break; } return clock - t * factor; }, d / 4, d * 3); },
          };
      }
      const kind = r.int(0, 2);
      if (kind === 2) {
        // The map drawn from angles, and one echo that gives it its scale.
        const m = r.pick([0.4, 0.5, 0.6, 0.7, 0.75, 0.8, 1.4, 1.5, 1.6, 2]), inward = m < 1, gap = round(Math.abs(1 - m), 4), T = r.pick([100, 160, 200, 240, 300, 400, 500, 600, 800]), way = 0.15 * T, D = way / gap, apart = inward ? `1 − ${m} = ${gap}` : `${m} − 1 = ${gap}`;
        if (D < 40 || D > 600) return null;
        return {
          question: `People on a planet of another star have a map of their planets, drawn from angles alone. On this map their own planet is 1 away from the star, and the next one ${inward ? "inward" : "outward"} is ${m} away from it. When ${inward ? "that planet stands exactly between them and the star" : "they stand exactly between the star and that planet"}, a radar echo from it comes back after ${T} seconds. How far is their own planet from the star? Radar travels at 0.3 million km/s.`,
          right: { value: D, why: `One way takes ${num(T / 2)} s, so the two planets are 0.3 × ${num(T / 2)} = ${num(way)} million km apart. On the map that is ${apart}. So the whole 1 is ${num(way)} / ${gap} = ${num(D)} million km.` },
          wrong: [
            { value: 2 * D, why: `The echo went there and back. In ${T} seconds it covered the gap between the planets twice.`, mistake: "one-left-out", work: [`0.3 × ${T} = ${num(2 * way)}`, `${num(2 * way)} / ${gap} = ${num(2 * D)} million km`] },
            { value: way / m, why: `You divided by ${m}. That is the way from the star to the other planet. The echo measured the gap between the two planets.`, mistake: "other-part", work: [`0.3 × ${num(T / 2)} = ${num(way)}`, `${num(way)} / ${m} = ${num(way / m)} million km`] },
            { value: way, why: "That is the distance to the other planet. The question is how far the star is.", mistake: "stopped-early", work: [`0.3 × ${num(T / 2)} = ${num(way)} million km`] },
            { value: way * gap, why: `You multiplied by ${gap}. The gap is only a part of the way to the star, so the whole way must come out larger.`, mistake: "upside-down", work: [`${num(way)} × ${gap} = ${num(way * gap)}`] },
          ],
          typed: { unit: "million km", hint: "The echo gives one distance in kilometers. How long is the same distance on the map?" },
          solution: [`The echo went there and back, so one way took ${T} / 2 = ${num(T / 2)} s.`, `Speed × time: 0.3 × ${num(T / 2)} = ${num(way)} million km. So far apart are the two planets.`, `On the map they are ${apart} apart.`, `So ${gap} on the map stands for ${num(way)} million km, and 1 stands for ${num(way)} / ${gap} = ${num(D)} million km.`],
          sense: "Our own map of the planets got its kilometers in just this way in 1961, with an echo from Venus.",
          proof: () => solve((q) => (2 * Math.abs(q - m * q)) / 0.3 - T, 1, 1e5),
        };
      }
      if (kind === 1) {
        const blur = r.pick([0.4, 0.5, 0.8, 1.6, 2.5, 4, 5, 8]), life = 10 / blur, name = r.pick(["A particle", "A newly found particle", "One of the pieces of a collision"]);
        return {
          question: `${name} falls apart much too soon to leave a track. Its energy is measured many times, and the numbers spread over a hump ${num(blur)} × 10⁻¹¹ joules wide. How long does it live, in units of 10⁻²⁴ seconds? The number that ties the life to the blur is about 10⁻³⁴ joules times seconds.`,
          right: { value: life, why: `The life is about 10⁻³⁴ divided by the blur: 10⁻³⁴ / (${num(blur)} × 10⁻¹¹) = ${num(life)} × 10⁻²⁴ s.` },
          wrong: [
            { value: 2.5 * blur, why: "You let the life grow with the blur. It goes the other way: the shorter the life, the wider the blur.", mistake: "more-means-more", work: ["The delta: blur 2, life 5", `${num(blur)} / 2 × 5 = ${num(2.5 * blur)}`] },
            { value: 1 / blur, why: "A power of ten slipped away. Divide the digits, 1 by the blur, and you get units of 10⁻²³, not 10⁻²⁴.", mistake: "lost-unit", work: [`1 / ${num(blur)} = ${num(1 / blur)}`, "−34 + 11 = −23"] },
            { value: blur / 10, why: "You turned the division over. The blur has to stand below the line.", mistake: "upside-down", work: [`${num(blur)} / 10 = ${num(blur / 10)}`] },
          ],
          typed: { unit: "× 10⁻²⁴ s", hint: "Blur times life is always about 10⁻³⁴. So which of the two goes below the line?" },
          solution: ["Nothing can be timed here, but the blur of the energy tells the life: life = 10⁻³⁴ / blur, in seconds and joules.", `10⁻³⁴ / (${num(blur)} × 10⁻¹¹): the digits give 1 / ${num(blur)} = ${num(1 / blur)}, and the exponents give −34 + 11 = −23.`, `${num(1 / blur)} × 10⁻²³ s is the same as ${num(life)} × 10⁻²⁴ s.`],
          sense: `Compare with the delta: a blur of 2 × 10⁻¹¹ joules and a life of 5 × 10⁻²⁴ seconds. This blur is ${blur > 2 ? "wider, so the life is shorter" : "narrower, so the life is longer"}.`,
          proof: () => { let life = 5; for (let i = 0; i < 2000; i++) life /= (blur / 2) ** (1 / 2000); return life; },
        };
      }
        const [real, size, others] = r.pick([
          ["the Earth, 1.3 × 10⁷ m across,", 1.3e7, [["How large is the Moon, 3.5 × 10⁶ m across", 3.5e6], ["How large is the Sun, 1.4 × 10⁹ m across", 1.4e9], ["How long is the way to the Moon, 3.8 × 10⁸ m", 3.8e8], ["How long is the way to the Sun, 1.5 × 10¹¹ m", 1.5e11]]],
          ["the Sun, 1.4 × 10⁹ m across,", 1.4e9, [["How large is the Earth, 1.3 × 10⁷ m across", 1.3e7], ["How long is the way from the Sun to the Earth, 1.5 × 10¹¹ m", 1.5e11], ["How long is the way to the nearest other star, 4 × 10¹⁶ m", 4e16]]],
          ["an atom of lead, 3.5 × 10⁻¹⁰ m across,", 3.5e-10, [["How large is its nucleus, 1.4 × 10⁻¹⁴ m across", 1.4e-14], ["How large is a virus, 10⁻⁷ m across", 1e-7], ["How large is a living cell, 10⁻⁵ m across", 1e-5]]],
          ["a virus, 10⁻⁷ m across,", 1e-7, [["How large is an atom, 2 × 10⁻¹⁰ m across", 2e-10], ["How large is a living cell, 10⁻⁵ m across", 1e-5], ["How thick is a hair, 8 × 10⁻⁵ m in nature", 8e-5]]],
        ] as const);
        const [object, M] = r.pick([["a marble, 0.015 m across", 0.015], ["an apple, 0.08 m across", 0.08], ["a football, 0.22 m across", 0.22], ["a round table, 1.2 m across", 1.2], ["a house, 10 m across", 10]] as const), [other, x] = r.pick<readonly [string, number]>(others), model = (x * M) / size;
        if (model < 1e-5 || model > 3e8) return null;
        const [unit, per] = model >= 1000 ? (["km", 1000] as const) : model >= 1 ? (["m", 1] as const) : model >= 0.01 ? (["cm", 0.01] as const) : (["mm", 0.001] as const), factor = M / size, by = num(size).includes("×") ? `(${num(size)})` : num(size), sum = `${num(x)} × ${num(M)} / ${by} = ${num(model)} m`;
        return {
          question: `Think of a scale model. In it, ${real} is as large as ${object}. ${other}, in the same model?`,
          right: { value: model / per, why: `Everything changes by the same factor, ${num(M)} / ${by} = ${num(factor)}. So ${sum}${per === 1 ? "" : `, which is ${num(model / per)} ${unit}`}.` },
          wrong: [
            { value: (M * size) / x / per, why: "You divided where you should multiply. Something larger in nature must also be larger in the model.", mistake: "upside-down", work: [`${num(M)} × ${num(size)} / ${num(x).includes("×") ? `(${num(x)})` : num(x)} = ${num((M * size) / x)} m`, ...(per === 1 ? [] : [`${num((M * size) / x)} m = ${num((M * size) / x / per)} ${unit}`])] },
            { value: per === 1 ? model * 1000 : model, why: per === 1 ? "That is the size in millimeters. The answer is wanted in meters." : `That is the size in meters. The answer is wanted in ${unit}.`, mistake: "lost-unit", work: [sum, ...(per === 1 ? [`${num(model)} m = ${num(model * 1000)} mm`] : [])] },
            { value: factor, why: `${num(factor)} is the factor by which everything ${factor > 1 ? "grows" : "shrinks"}. Now multiply the size by it.`, mistake: "stopped-early", work: [`${num(M)} / ${by} = ${num(factor)}`] },
          ],
          typed: { unit, hint: "By which factor does the known thing change? The other one changes by the same factor." },
          solution: [`Find the factor of the model. ${capital(real.split(",")[0])} goes from ${num(size)} m to ${num(M)} m.`, `So everything is multiplied by ${num(M)} / ${by} = ${num(factor)}.`, `Do the same to the other one: ${sum}.`, ...(per === 1 ? [] : [`That is ${num(model / per)} ${unit}.`])],
          sense: `In nature the one is ${num(Math.max(x / size, size / x), 2)} times as large as the other, and in the model it must be the same.`,
          // Zoom in or out a little at a time until the known thing has its new size, and take the other one along.
          proof: () => { let a = size, b = x; while (a > M * 1.0005) { a *= 0.999; b *= 0.999; } while (a < M / 1.0005) { a *= 1.001; b *= 1.001; } return b / per; },
        };
    },
  },
  {
    id: "half-life", name: "Clocks that run by halving",
    spot: "Atoms fall apart, and you are asked how old something is, how much is left, or what goes wrong when the clock did not start at zero. The word half-life is in it.",
    teach: [
      "Take a strip of paper 64 cm long and tear it in the middle. Keep one half and throw the other away: 32 cm. Tear again: 16 cm. Then 8, 4, 2, 1. Every tear takes half of what you still hold. The first one took 32 cm, and the sixth only 1 cm. And there is always something left.",
      "Now let nature do one tear every 5,700 years, and you have carbon-14. If somebody shows you a strip of 8 cm and says that it began with 64, you know how often it was torn: 64, 32, 16, 8. Three times, so 17,100 years have passed. The strip is a clock.",
      "Why half of the rest, and not the same amount each time? Because every atom takes its own chance, and an old atom is as likely to go as a new one. With twice as many atoms, twice as many go today. With half as many, half as many go.",
      "Like every clock, it has to be read from its start. To know how often the strip was torn, you must know how long it was at the beginning.",
    ],
    see: {
      demo: { plot: "carbondate" },
      guess: "After 5,700 years half of the carbon-14 is left. Guess first: how much is left after half that time, about 2,900 years? Three quarters? Then slide the age to 2,900 and read it off.",
      saw: "About 70% is left, not 75%. At the start there are more atoms, so more of them go in the first half of the time. Two such steps in a row leave 0.7 × 0.7, and that is about a half, as it must be.",
    },
    plan: [
      "Decide which number you have: what is left, or what is gone. Turn it into what is left.",
      "Halve again and again, from 1, until you reach that share. Count the halvings.",
      "Number of halvings times the half-life is the age. From an age, divide by the half-life to get the number of halvings.",
      "Ask what was there at the start. Something that was there already, or came in later, moves the hand of the clock.",
    ],
    say: {
      ask: "If half of the atoms are gone after 5,700 years, why are they not all gone after 11,400?",
      points: ["The second half-life takes half of what is left, not half of the beginning", "Fewer atoms are there, so fewer of them fall apart", "Each atom has the same chance as before, however long it has waited", "After 11,400 years a quarter is left"],
      model: "Each atom has the same chance to fall apart in the next 5,700 years, no matter how long it has been there. But now only half as many atoms are there, so only half as many go. The second stretch takes half of the rest, and not another half of the beginning. A half of a half is a quarter, and that much is still there after 11,400 years. After the next stretch it is an eighth.",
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
            question: gone ? `In ${an(found)} from a cave, ${part - 1} of every ${part} atoms of the carbon-14 have changed already. With a half-life of 5,700 years, how old is it?` : `${capital(an(found))} from a cave has only ${SHARE[n]} of its original carbon-14 left. With a half-life of 5,700 years, how old is it?`,
            right: { value: age, why: `${chain(n)}: that is ${n} halvings, so ${n} × 5,700 = ${num(age)} years.` },
            wrong: [
              { value: part * C14, why: `You took 1/${part} for ${part} half-lives. Each half-life halves what is there, so far fewer are needed.`, mistake: "grows-evenly", work: [`${part} × 5,700 = ${num(part * C14)} years`] },
              { value: 2 * (1 - 1 / part) * C14, why: "You let the same amount go in every stretch of time. But fewer atoms are left later on, so fewer of them go.", mistake: "same-amount", work: [`1 − 1/${part} = ${num(1 - 1 / part, 4)} is gone`, `${num(1 - 1 / part, 4)} / 0.5 = ${num(2 - 2 / part, 4)} half-lives`, `${num(2 - 2 / part, 4)} × 5,700 = ${num(2 * (1 - 1 / part) * C14)} years`] },
              { value: n, why: `${n} is the number of halvings. Each of them takes 5,700 years.`, mistake: "stopped-early", work: [`${chain(n)}: ${n} halvings`] },
              { value: C14 / part, why: "You divided the half-life. But if much of it is gone, much time has passed, more than one half-life.", mistake: "upside-down", work: [`5,700 / ${part} = ${num(C14 / part)} years`] },
            ],
            typed: { unit: "years", hint: `How many times do you halve, beginning with 1, until ${gone ? `only 1/${part} is left` : `you reach 1/${part}`}?` },
            solution: [...(gone ? [`If ${part - 1} of ${part} have changed, 1 of ${part} is left.`] : []), `Halve again and again: ${chain(n)}. That takes ${n} halvings.`, "Each halving takes one half-life, 5,700 years.", `${n} × 5,700 = ${num(age)} years.`],
            sense: n > 2 ? "That is from the last ice age, when mammoths were still common. This clock reaches back to about 50,000 years." : "It is older than one half-life, as it must be when less than half is left.",
            proof: () => timeUntil(1 / part, C14),
          };
        }
        const [atom, T, unit] = r.pick(ATOMS), n = r.pick([2, 3, 4]), often = ["twice", "three times", "four times"][n - 2], start = r.pick([80, 160, 240, 320, 400, 480, 640, 800]), left = start / 2 ** n, t = round(n * T, 5), ask = r.chance(0.3) ? "gone" : "left", value = ask === "left" ? left : start - left;
        return {
          question: `The half-life of ${atom} is ${num(T)} ${unit}. A sample holds ${start} nanograms of it. How many nanograms ${ask === "left" ? "are left" : "have fallen apart"} after ${num(t)} ${unit}?`,
          right: { value, why: `${num(t)} / ${num(T)} = ${n} half-lives. Halve ${start} ${often} and ${num(left)} are left${ask === "left" ? "." : `. So ${start} − ${num(left)} = ${num(value)} are gone.`}` },
          wrong: [
            { value: start - value, why: ask === "left" ? "That is what has fallen apart. The question asks what is left." : "That is what is left. The question asks what has fallen apart.", mistake: "other-part", work: [ask === "left" ? `${start} − ${num(left)} = ${num(start - left)}` : `${start} halved ${often} gives ${num(left)}`] },
            ...(ask === "left" ? [
              { value: 0, why: "You let half of the beginning go in every half-life, so that nothing was left after two. But the second one takes only half of the rest.", mistake: "same-amount", work: [`${start} − ${start / 2} − ${start / 2} = 0`] },
              { value: start / (2 * n), why: `You divided by 2 × ${n}. Halving ${often} means dividing by 2, and by 2 again, which makes ${2 ** n}.`, mistake: "square-is-double", work: [`2 × ${n} = ${2 * n}`, `${start} / ${2 * n} = ${num(start / (2 * n))}`] },
            ] : [
              { value: start, why: "You let half of the beginning go in every half-life, so that all was gone after two. But the second one takes only half of the rest.", mistake: "same-amount", work: [`${start / 2} + ${start / 2} = ${start}`] },
              { value: start - start / (2 * n), why: `You divided by 2 × ${n}. Halving ${often} means dividing by 2, and by 2 again, which makes ${2 ** n}.`, mistake: "square-is-double", work: [`${start} / ${2 * n} = ${num(start / (2 * n))}`, `${start} − ${num(start / (2 * n))} = ${num(start - start / (2 * n))}`] },
            ]),
          ],
          typed: { unit: "nanograms", hint: `How many half-lives are ${num(t)} ${unit}? Halve that many times.` },
          solution: [`${num(t)} ${unit} are ${num(t)} / ${num(T)} = ${n} half-lives.`, `Halve ${start} ${often}: ${Array.from({ length: n + 1 }, (_, i) => num(start / 2 ** i)).join(", ")}.`, ...(ask === "left" ? [`So ${num(left)} nanograms are left.`] : [`${num(left)} nanograms are left, so ${start} − ${num(left)} = ${num(value)} have fallen apart.`])],
          sense: `In one step: after ${n} half-lives 1/${2 ** n} is left, and ${start} / ${2 ** n} = ${num(left)}. The other atoms have not vanished. They have turned into another kind.`,
          proof: () => (ask === "left" ? start * leftAfter(t, T) : start * (1 - leftAfter(t, T))),
        };
      }
      if (level === 2) {
        if (r.chance(0.5)) {
          const [atom, T] = r.pick([["uranium-235", 0.7], ["potassium-40", 1.25], ["uranium-238", 4.5]] as const), n = atom === "uranium-238" ? 1 : atom === "potassium-40" ? r.pick([1, 2, 3]) : r.pick([1, 2, 3, 4, 5]), k = 2 ** n - 1, age = round(n * T, 4), stone = atom === "uranium-238" ? "grain in a meteorite" : r.pick(["crystal in a granite", "crystal from a lava flow", "grain in a meteorite", "crystal in an old gneiss"]);
          if (n === 1 && r.chance(0.6)) return null;
          return {
            question: `The half-life of ${atom} is ${num(T)} billion years. For every atom of ${atom} in a ${stone} there ${k === 1 ? "is now 1 atom" : `are now ${k} atoms`} of what it turns into. ${k === 1 ? "No such atom was" : "None of these were"} there at the start. How old is the ${stone.split(" ")[0]}?`,
            right: { value: age, why: `Of every ${k + 1} atoms at the start, 1 is left. That takes ${many(n, "halving")}, so ${n} × ${num(T)} = ${num(age)} billion years.` },
            wrong: [
              { value: round(k * T, 4), why: `You took one half-life for each of the ${k} atoms. But ${k} changed for 1 left means that 1 of ${k + 1} is left, and that is only ${n} halvings.`, mistake: "grows-evenly", work: [`${k} × ${num(T)} = ${num(k * T)}`] },
              { value: round((2 * k * T) / (k + 1), 4), why: `You let the same number go in each half-life. Fewer atoms are left later on, so fewer go.`, mistake: "same-amount", work: [`${k}/${k + 1} is gone`, `${k}/${k + 1} / 0.5 × ${num(T)} = ${num((2 * k * T) / (k + 1))}`] },
              { value: n, why: `${n} is the number of half-lives. Each of them takes ${num(T)} billion years.`, mistake: "stopped-early", work: [`${chain(n)}: ${many(n, "halving")}`] },
              { value: (k + 1) * T, why: `You took 1 of ${k + 1} for ${k + 1} half-lives. Each half-life halves what is there.`, mistake: "grows-evenly", work: [`${k + 1} × ${num(T)} = ${num((k + 1) * T)}`] },
            ],
            typed: { unit: "billion years", hint: `Every one of the ${k === 1 ? "changed atoms" : `${k} atoms`} was once ${atom}. So how many were there at the start for each one that is left?` },
            solution: [`Each changed atom was once ${atom}. So for 1 that is left there were ${k} + 1 = ${k + 1} at the start.`, `The share that is left is 1/${k + 1}. Halve: ${chain(n)}. That is ${many(n, "halving")}.`, `${n} × ${num(T)} = ${num(age)} billion years.`],
            sense: age > 4.4 ? "That is close to the age of the Earth, so it must be one of the oldest things there are, such as a grain from a meteorite." : "The Earth is about 4.6 billion years old, so there is room for that.",
            proof: () => { let before = k + 1, t = 0; const step = 0.0005; while (before > 1) { before *= 1 - Math.LN2 * step; t += step; } return t * T; },
          };
        }
          const [atom, T, unit] = r.pick([...ATOMS, ["carbon-14", 5700, "years"]] as const), x = r.pick([0.5, 1.5, 2.5]), t = round(x * T, 5), left = 100 * 2 ** -x, whole = Math.floor(x), text = ["half of one half-life", "one and a half half-lives", "two and a half half-lives"][whole];
          return {
            question: `The half-life of ${atom} is ${num(T)} ${unit}. What percentage of it is left after ${num(t)} ${unit}?`,
            right: { value: left, why: `That is ${text}. Half of a half-life leaves √½ = 0.707${whole ? `, and ${whole === 1 ? "one whole one leaves ½" : "two whole ones leave ¼"}. Together ${whole === 1 ? "0.5" : "0.25"} × 0.707 = ${num(left / 100)}` : ""}.` },
            wrong: [
              { value: 100 - left, why: "That is the part that is gone. The question asks what is left.", mistake: "other-part", work: [`100 − ${num(left)} = ${num(100 - left)}%`] },
              ...(x === 0.5 ? [{ value: 25, why: "You halved the 50% because the time is half as long. But less time must leave more, not less.", mistake: "more-means-more", work: ["50% × ½ = 25%"] }, { value: 50, why: "That would be right after a whole half-life. Only half of that time has passed.", mistake: "one-left-out", work: ["One half-life leaves 50%."] }]
                : x === 1.5 ? [{ value: 25, why: "You took away 50% for the first half-life and 25% for the next half of one, as if the same amount went all the time.", mistake: "same-amount", work: ["100 − 50 − 25 = 25%"] }, { value: 50, why: "That is right after one half-life. The extra half of one is missing.", mistake: "one-left-out", work: ["One half-life leaves 50%."] }]
                  : [{ value: 25, why: "That is right after two half-lives. The extra half of one is missing.", mistake: "one-left-out", work: ["100, 50, 25"] }, { value: 0, why: "You took away the same 50% each time, and after two half-lives nothing was left. Each one takes only half of the rest.", mistake: "same-amount", work: ["100 − 50 − 50 = 0"] }]),
            ],
            typed: { unit: "%", hint: "Two halves of a half-life in a row must leave a half. Which number, times itself, gives ½?" },
            solution: [`${num(t)} / ${num(T)} = ${num(x)}, so the share left is (½)^${num(x)}.`, "Half of a half-life leaves a share that makes ½ when it is multiplied by itself. That is √½ = 0.707.", whole ? `${whole === 1 ? "The whole half-life leaves 0.5" : "The two whole half-lives leave 0.25"}. Together that is ${whole === 1 ? "0.5" : "0.25"} × 0.707 = ${num(left / 100)}.` : "Check: 0.707 × 0.707 = 0.5.", `So ${num(left)}% is left.`],
            sense: `It lies between ${whole === 0 ? "100% at the start and 50% after one half-life" : whole === 1 ? "50% after one half-life and 25% after two" : "25% after two half-lives and 12.5% after three"}.`,
            proof: () => 100 * leftAfter(t, T),
          };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const atom = "uranium-235", T = 0.7, n = r.int(1, 5), m = r.int(n + 1, 6), u = r.pick([20, 30, 40, 50, 100, 200]), made = u * (2 ** n - 1), all = u * (2 ** m - 1), first = all - made;
        if (all > 20000) return null;
        return {
          question: `For every ${u} atoms of ${atom} in a crystal there are now ${num(all)} atoms of the kind of lead that it turns into. Its half-life is ${num(T)} billion years. Another measurement shows that ${num(first)} of these lead atoms were there from the beginning. How old is the crystal really?`,
          right: { value: round(n * T, 4), why: `Only ${num(all)} − ${num(first)} = ${num(made)} atoms come from ${atom}. So there were ${u} + ${num(made)} = ${num(u + made)} at the start, 1/${2 ** n} is left, and that is ${many(n, "half-life", "half-lives")}.` },
          wrong: [
            { value: round(m * T, 4), why: `You counted all the lead as if the clock had started at zero. ${num(first)} of the atoms were there already.`, mistake: "trusted-one-clock", work: [`${u} + ${num(all)} = ${num(u + all)}`, `${num(u + all)} / ${u} = ${2 ** m}, so ${m} half-lives`] },
            { value: round((m - n) * T, 4), why: `That is how much too old the crystal seems if nobody notices the first lead. The true age is the rest.`, mistake: "other-part", work: [`${m} − ${n} = ${m - n}`, `${m - n} × ${num(T)} = ${num((m - n) * T)}`] },
            { value: round((2 ** n - 1) * T, 4), why: `You divided the new lead by the ${atom} and took that for the number of half-lives.`, mistake: "grows-evenly", work: [`${num(made)} / ${u} = ${2 ** n - 1}`, `${2 ** n - 1} × ${num(T)} = ${num((2 ** n - 1) * T)}`] },
            { value: n, why: `${n} is the number of half-lives. Each of them takes ${num(T)} billion years.`, mistake: "stopped-early", work: [`${chain(n)}: ${many(n, "halving")}`] },
          ],
          typed: { unit: "billion years", hint: `First take away the lead that has nothing to do with the clock. Then ask how many atoms of ${atom} there were at the start.` },
          solution: [`Only the lead that was made inside the crystal counts: ${num(all)} − ${num(first)} = ${num(made)} atoms.`, `Each of them was once ${atom}. So at the start there were ${u} + ${num(made)} = ${num(u + made)} atoms of it.`, `${u} of ${num(u + made)} are left, which is 1/${2 ** n}. That is ${many(n, "halving")}.`, `${n} × ${num(T)} = ${num(n * T)} billion years.`],
          sense: `Without the correction the crystal would seem ${num(m * T)} billion years old, which is too old.`,
          proof: () => timeUntil(u / (u + made), T),
        };
      }
      if (kind === 1) {
        const k = r.pick([3, 4, 5, 6]), what = r.pick(["A piece of coal", "A bone of a dinosaur", "A lump of old peat, far too old for this clock,", "Wood from a tree of 200,000 years ago"]), how = r.pick(["Moss has grown on it", "Roots have grown through it", "It was treated with glue made from milk", ...(k > 4 ? ["It was handled with bare fingers for years"] : [])]);
        const fresh = r.chance(0.5) ? `1 atom of carbon in ${2 ** k}` : `${num(100 / 2 ** k)}% of its carbon`;
        return {
          question: `${what} has no carbon-14 of its own left. ${how}, so that ${fresh} is now fresh carbon from living things. What age does a carbon-14 measurement give? The half-life is 5,700 years.`,
          right: { value: k * C14, why: `The fresh part brings 1/${2 ** k} of the carbon-14 that living things have. That looks like ${k} halvings: ${k} × 5,700 = ${num(k * C14)} years.` },
          wrong: [
            { value: 2 ** k * C14, why: `You took 1/${2 ** k} for ${2 ** k} half-lives. Each half-life halves, so ${k} are enough.`, mistake: "grows-evenly", work: [`${2 ** k} × 5,700 = ${num(2 ** k * C14)} years`] },
            { value: C14 * 2 * (1 - 1 / 2 ** k), why: "You let the same amount go in every stretch of time. Each half-life takes half of the rest.", mistake: "same-amount", work: [`${num(100 - 100 / 2 ** k)}% seems to be gone`, `${num(100 - 100 / 2 ** k)} / 50 × 5,700 = ${num(C14 * 2 * (1 - 1 / 2 ** k))} years`] },
            { value: C14 / 2 ** k, why: "You let little carbon-14 mean little time. But so little carbon-14 looks like a very old thing, not like a young one.", mistake: "more-means-more", work: [`5,700 / ${2 ** k} = ${num(C14 / 2 ** k)} years`] },
          ],
          typed: { unit: "years", hint: "How much carbon-14 is found, compared with something alive? What would the clock say to that share?" },
          solution: ["Its own carbon-14 is gone. All that is found comes from the fresh carbon.", `The fresh part is 1/${2 ** k} of the carbon, so the sample holds 1/${2 ** k} of the carbon-14 of a living thing.`, `The clock reads this as decay: ${chain(k)}, which is ${k} halvings.`, `${k} × 5,700 = ${num(k * C14)} years.`],
          sense: "The true age is far greater. A little fresh carbon makes an old thing look young, which is why such samples are cleaned with great care.",
          proof: () => timeUntil(1 / 2 ** k, C14),
        };
      }
      // Two clocks in one crystal: what the slow one shows when the fast one has gone through n half-lives.
      const n = r.int(1, 6), age = 0.7 * n, left = 100 * 2 ** (-age / 4.5), rest = 2 ** n, u = r.pick([10, 20, 25, 40, 50, 100]), lead = u * (rest - 1);
      return {
        question: `One crystal holds two clocks. For every ${u} atoms of uranium-235 (half-life 0.7 billion years) there are now ${num(lead)} atoms of the lead it makes. None of it was there at the start. What percentage of its uranium-238 (half-life 4.5 billion years) must be left, if both clocks agree?`,
        right: { value: left, why: `${u} of ${num(u + lead)} are left, so ${many(n, "half-life", "half-lives")} have passed, ${num(age)} billion years. For uranium-238 that is ${num(age)} / 4.5 = ${num(age / 4.5)} of a half-life, and ½ to that power is ${num(left / 100)}.` },
        wrong: [
          { value: 100 / rest, why: "That is the share of uranium-235 that is left. The other kind lasts much longer, so more of it is still there.", mistake: "stopped-early", work: [`${u} / ${num(u + lead)} = ${num(100 / rest)}%`] },
          { value: 100 - left, why: "That is the share that has changed. The question asks what is left.", mistake: "other-part", work: [`100 − ${num(left)} = ${num(100 - left)}%`] },
          { value: (100 * age) / 4.5, why: `${num(age / 4.5)} is the part of a half-life that has passed. It is not the share that is left.`, mistake: "stopped-early", work: [`${num(age)} / 4.5 = ${num(age / 4.5)}`] },
          { value: 100 / 2 ** (4.5 / age), why: "You turned the fraction over. It is the time that has passed divided by the half-life.", mistake: "upside-down", work: [`4.5 / ${num(age)} = ${num(4.5 / age)}`, `(½)^${num(4.5 / age)} = ${num(2 ** (-4.5 / age))}`] },
        ],
        typed: { unit: "%", hint: "The first clock gives the age. Then use share left = (½)^(t/T) for the second one. A calculator can do the power." },
        solution: [`First clock: of ${u} + ${num(lead)} = ${num(u + lead)} atoms at the start ${u} are left, which is 1/${rest}. That is ${many(n, "half-life", "half-lives")}.`, `So the age is ${n} × 0.7 = ${num(age)} billion years.`, `Second clock: t / T = ${num(age)} / 4.5 = ${num(age / 4.5)}.`, `Share left = (½)^${num(age / 4.5)} = ${num(left / 100)}, so ${num(left)}%.`],
        sense: `Less than one half-life of the slow clock has passed, so more than half of it must be left.`,
        proof: () => { const t = timeUntil(1 / rest, 0.7); return 100 * leftAfter(t, 4.5); },
      };
    },
  },
  {
    id: "thin-triangle", name: "Two views and a thin triangle",
    spot: "Something is looked at from two places and seems to shift, or it looks a certain number of degrees wide. The question is how far it is, how large it is, or which of two is nearer.",
    teach: [
      "Cut a very thin slice from a very large pizza, one degree wide. A whole pizza has 360 such slices. If the crust of your slice is 1 cm long, how far is it from the crust to the tip? The whole crust is 360 cm around, and that is 2π times the distance to the middle. So the tip is 360 / 6.28 = 57 cm away.",
      "That is the one number to keep: at 1 degree, the slice is 57 times as long as its crust. Cut it 2 degrees wide with the same 1 cm of crust, and the pizza must be smaller: the tip is only 28.5 cm away. Half a degree means 114 cm.",
      "Now put a star at the tip and your two eyes at the ends of the crust. The distance between the eyes you can measure, and the angle you can measure. The long side you get for free, without going there.",
      "It works the other way around, too. Sit at the tip yourself. If something far away looks 1 degree wide, it is 57 times as far away as it is wide.",
    ],
    plan: [
      "Find the short side: the distance between the two places, or the width of the thing.",
      "Find the angle in degrees.",
      "Distance = 57 × short side / angle. A larger angle must give a smaller distance.",
      "If the short side is asked, turn it around: distance × angle / 57.",
      "For two stars seen from the same two places you need no 57. Twice the shift means half the distance.",
    ],
    say: {
      ask: "How can anybody know the distance to a star without going there?",
      points: ["Look at it from two places that are far apart", "It seems to shift against the stars behind it", "The nearer it is, the more it shifts", "From the shift and the distance between the two places the long side of the triangle follows"],
      model: "You look at it twice, half a year apart. In that time the Earth has moved to the other side of the Sun, 300 million kilometers away. A near star seems to have shifted a tiny bit against the far ones behind it, just as a finger jumps when you change eyes. The nearer the star, the larger the jump. The two places and the star make a long thin triangle. I know its short side, I measure the angle at the tip, and that gives the long side.",
    },
    step: "Distances you cannot walk",
    make: (r, level): Made | null => {
      /** The exact triangle, without the shortcut with 57. */
      const farAway = (short: number, degrees: number) => short / (2 * Math.tan((degrees * Math.PI) / 360));
      if (level === 1) {
        const [story, end, shorts, angles, unit] = r.pick([
          ["looks at a pencil with one eye and then with the other. The eyes are SHORT cm apart, and the pencil jumps by ANGLE against the houses far outside the window", "How far away is the pencil?", [6, 6.2, 6.4, 6.6], [2, 3, 4, 5, 6], "cm"],
          ["looks at a lighthouse from two ends of a pier SHORT m long. At night its lamp shifts by ANGLE against the stars", "How far away is the lighthouse?", [50, 80, 120, 150, 200], [1.5, 2, 3, 4, 5], "m"],
          ["looks at a balloon from two hills SHORT m apart. From one hill to the other, the balloon shifts by ANGLE against the mountains far behind it", "How far away is the balloon?", [100, 200, 300, 400], [1.5, 2, 2.5, 4, 5], "m"],
          ["sees a tree on the far side of a lake. From a place SHORT m farther along the shore, the tree seems shifted by ANGLE against the mountains far behind it", "How far away is the tree?", [10, 15, 20, 30], [0.5, 1.5, 2, 3], "m"],
          ["sees a tower from two windows of a house, SHORT m apart. The tower shifts by ANGLE against the hills far behind it", "How far away is the tower?", [8, 10, 12, 16], [0.4, 0.5, 0.8, 2], "m"],
        ] as const), who = r.pick(PEOPLE), b = r.pick(shorts), angle = r.pick(angles), d = (57 * b) / angle, deg = `${num(angle)} degrees`;
        return {
          question: `${who} ${story.replace("SHORT", num(b)).replace("ANGLE", deg)}. ${end}`,
          right: { value: d, why: `At 1 degree it would be 57 × ${num(b)} = ${num(57 * b)} ${unit}. The shift is ${num(angle)} degrees, so ${num(57 * b)} / ${num(angle)} = ${num(d)} ${unit}.` },
          wrong: [
            { value: 57 * b * angle, why: "You multiplied by the angle. But a larger shift means that the thing is nearer, so divide.", mistake: "more-means-more", work: [`57 × ${num(b)} × ${num(angle)} = ${num(57 * b * angle)} ${unit}`] },
            { value: 57 * b, why: `That would be right for a shift of 1 degree. Here it is ${num(angle)} degrees.`, mistake: "stopped-early", work: [`57 × ${num(b)} = ${num(57 * b)} ${unit}`] },
            { value: b / angle, why: "The 57 was left out. At 1 degree the long side is not as long as the short side, but 57 times as long.", mistake: "one-left-out", work: [`${num(b)} / ${num(angle)} = ${num(b / angle)} ${unit}`] },
            { value: (57 * angle) / b, why: "The two numbers changed places. The short side belongs on top and the angle below.", mistake: "upside-down", work: [`57 × ${num(angle)} / ${num(b)} = ${num((57 * angle) / b)}`] },
          ],
          typed: { unit, hint: `At 1 degree the thing is 57 times as far away as the two places are apart. Is it nearer or farther at ${num(angle)} degrees?` },
          solution: [`The short side of the triangle is ${num(b)} ${unit}, and the angle at the far tip is ${num(angle)} degrees.`, `At 1 degree the long side would be 57 times the short one: 57 × ${num(b)} = ${num(57 * b)} ${unit}.`, `At ${num(angle)} degrees it is ${angle > 1 ? `${num(angle)} times shorter` : "longer, because the triangle is thinner"}: ${num(57 * b)} / ${num(angle)} = ${num(d)} ${unit}.`],
          sense: `The triangle is long and thin: ${num(d / b, 2)} times as long as it is wide.`,
          proof: () => farAway(b, angle),
        };
      }
      if (level === 2) {
        if (r.chance(0.5)) {
          const k = r.pick([2, 3, 4, 5, 6, 10]), near = r.pick([4.2, 6, 8, 8.6, 10, 11.4, 12, 16, 20, 25]), far = round(near * k, 4), askFar = r.chance(0.6), value = askFar ? far : near, given = askFar ? near : far, [a, b] = r.pick([["A", "B"], ["X", "Y"], ["P", "Q"]] as const);
          return {
            question: askFar ? `Over six months star ${a} shifts ${times(k)} as much as star ${b}. Star ${a} is ${num(near)} light-years away. How far away is star ${b}?` : `Over six months star ${a} shifts ${times(k)} as much as star ${b}. Star ${b} is ${num(far)} light-years away. How far away is star ${a}?`,
            right: { value, why: `The triangle has the same short side for both. ${capital(times(k))} the shift means 1/${k} of the distance, so ${askFar ? `${b} is ${times(k)} as far: ${k} × ${num(near)}` : `${a} is at ${num(far)} / ${k}`} = ${num(value)} light-years.` },
            wrong: [
              { value: askFar ? near / k : far * k, why: `You let the ${askFar ? "smaller shift mean the smaller distance" : "larger shift mean the larger distance"}. Think of your finger: close to the nose it jumps the most.`, mistake: "more-means-more", work: [askFar ? `${num(near)} / ${k} = ${num(near / k)}` : `${num(far)} × ${k} = ${num(far * k)}`] },
              { value: askFar ? near * k * k : far / (k * k), why: `You used the square of ${k}. That belongs to brightness. A shift goes with the distance itself.`, mistake: "mixed-methods", work: [askFar ? `${k} × ${k} × ${num(near)} = ${num(near * k * k)}` : `${num(far)} / (${k} × ${k}) = ${num(far / (k * k))}`] },
              { value: k, why: `${k} is how many times as far the one is as the other. Now use the ${num(given)} light-years.`, mistake: "stopped-early" },
            ],
            typed: { unit: "light-years", hint: "Which of the two is nearer, the one with the large shift or the one with the small shift?" },
            solution: ["Both stars are seen from the same two places, so the short side of the triangle is the same.", `The star with the larger shift is the nearer one. That is ${a}.`, `Distance = 57 × short side / angle. So ${times(k)} the angle goes with 1/${k} of the distance.`, askFar ? `${b} is ${times(k)} as far as ${a}: ${k} × ${num(near)} = ${num(far)} light-years.` : `${a} is at 1/${k} of the distance of ${b}: ${num(far)} / ${k} = ${num(near)} light-years.`],
            sense: `Check the order: ${a} shifts more and is nearer, ${num(near)} against ${num(far)} light-years.`,
            proof: () => { const base = 0.01, angleOf = (d: number) => (2 * Math.atan(base / 2 / d) * 180) / Math.PI; return askFar ? solve((d) => angleOf(near) - k * angleOf(d), near / 2, near * 200) : solve((d) => angleOf(d) - k * angleOf(far), far / 200, far * 2); },
          };
        }
          const [thing, d, unit, angles, out, per] = r.pick([["The Moon is 384,000 km away and looks", 384000, "km", [0.52], "km", 1], ["The Sun is 150 million km away and looks", 150, "million km", [0.53], "million km", 1], ["A ship seen from the side is 4,000 m away and looks", 4000, "m", [1.5, 2, 2.5, 3], "m", 1], ["A mountain hut is 1,200 m away and looks", 1200, "m", [0.4, 0.5, 0.6, 0.8], "m", 1], ["A cloud is 6,000 m away and looks", 6000, "m", [4, 5, 6], "m", 1], ["A bridge is 2,500 m away and looks", 2500, "m", [3, 4, 5, 6], "m", 1], ["An island is 12 km away and looks", 12, "km", [2, 3, 4, 5], "km", 1], ["Jupiter was 630 million km away when it looked", 630, "million km", [0.013], "million km", 1], ["A crater on the Moon, 384,000 km away, looks", 384000, "km", [0.01, 0.015, 0.02, 0.03], "km", 1]] as const), angle = r.pick(angles), w = (d * angle) / 57 / per, long = /ship|bridge/.test(thing), wide = long ? "long" : "wide", size = long ? "length" : "width";
          return {
            question: `${thing} ${num(angle)} degrees ${wide}. How ${wide} is it really?`,
            right: { value: w, why: `Something that looks 1 degree ${wide} has a ${size} of 1/57 of its distance. Here it looks ${num(angle)} degrees ${wide}: ${num(d)} × ${num(angle)} / 57 = ${num(w)} ${out}.` },
            wrong: [
              { value: d / 57, why: `That would be right if it looked 1 degree ${wide}. It looks ${num(angle)} degrees ${wide}.`, mistake: "stopped-early", work: [`${num(d)} / 57 = ${num(d / 57)} ${out}`] },
              { value: d / 57 / angle, why: `You divided by the angle. But at the same distance, something that looks ${long ? "longer" : "wider"} is ${long ? "longer" : "wider"}. So multiply.`, mistake: "upside-down", work: [`${num(d)} / 57 / ${num(angle)} = ${num(d / 57 / angle)} ${out}`] },
              { value: 57 * d * angle, why: "You multiplied by 57. That finds a long side from a short one. Here the long side is known, and the short one must come out smaller.", mistake: "upside-down", work: [`57 × ${num(d)} × ${num(angle)} = ${num(57 * d * angle)}`] },
              { value: d * angle, why: `The 57 was left out. At 1 degree the ${size} is only 1/57 of the distance.`, mistake: "one-left-out", work: [`${num(d)} × ${num(angle)} = ${num(d * angle)}`] },
            ],
            typed: { unit: out, hint: `Now you sit at the tip of the thin triangle. The distance is the long side, and the ${size} is the short one.` },
            solution: [`Here you sit at the far tip of the triangle. The distance is the long side and the ${size} is the short side.`, `At 1 degree the short side is 1/57 of the long one: ${num(d)} / 57 = ${num(d / 57)} ${unit}.`, `At ${num(angle)} degrees it is ${num(angle)} times that: ${num(d)} × ${num(angle)} / 57 = ${num(w)} ${out}.`],
            sense: `The ${size} has to come out much smaller than the distance: ${num(w)} against ${num(d)} ${unit}.`,
            proof: () => solve((q) => ((2 * Math.atan(q / 2 / d) * 180) / Math.PI) - angle, 0, d),
          };
      }
      if (r.chance(0.5)) {
        const [star, shift, ly] = r.pick([["Proxima Centauri", "0.000427", 4.24], ["Barnard's Star", "0.000304", 5.96], ["Sirius", "0.000211", 8.6], ["Epsilon Eridani", "0.000173", 10.5], ["61 Cygni", "0.000159", 11.4], ["Tau Ceti", "0.000152", 11.9], ["Altair", "0.000108", 16.7], ["Vega", "0.0000723", 25], ["Procyon", "0.000158", 11.5], ["Pollux", "0.0000537", 33.8], ["Arcturus", "0.0000493", 36.7]] as const), angle = Number(shift), km = (57 * 3e8) / angle, years = km / 9.5e12, half = r.chance(0.35);
        const given = half ? (angle / 2).toFixed(shift.length).replace(/0+$/, "") : shift;
        return {
          question: half ? `Lists of stars give half of the shift that a star makes in six months, because it belongs to the distance from the Sun to the Earth, 150 million km. For the star ${star} this is ${given} degrees. How many light-years away is it? One light-year is 9.5 × 10¹² km.` : `Seen from the two sides of the Earth's orbit, 300 million km apart, the star ${star} shifts by ${shift} degrees. How many light-years away is it? One light-year is 9.5 × 10¹² km.`,
          right: { value: years, why: `The distance is 57 × ${half ? 150 : 300} million / ${given} = ${num(km, 4)} km. Divided by 9.5 × 10¹² km, that is ${num(years)} light-years.` },
          wrong: [
            half ? { value: 2 * years, why: "You used the 300 million km across the whole orbit. This angle belongs to half of it, 150 million km.", mistake: "one-left-out", work: [`57 × 300 million / ${given} = ${num(2 * km, 4)} km`, `${num(2 * km, 4)} / (9.5 × 10¹²) = ${num(2 * years)}`] } : { value: years / 2, why: "You used the 150 million km from the Sun to the Earth. In six months we get to the other side, which is twice as far.", mistake: "one-left-out", work: [`57 × 150 million / ${given} = ${num(km / 2, 4)} km`, `${num(km / 2, 4)} / (9.5 × 10¹²) = ${num(years / 2)}`] },
            { value: km / 1e12, why: "That is the distance in millions of millions of kilometers. Now ask how many light-years that is.", mistake: "stopped-early", work: [`57 × ${half ? 150 : 300} million / ${given} = ${num(km, 4)} km`] },
            { value: years / 57, why: "The 57 was left out. At 1 degree the long side is already 57 times the short one.", mistake: "one-left-out", work: [`${half ? 150 : 300} million / ${given} = ${num(km / 57, 4)} km`, `${num(km / 57, 4)} / (9.5 × 10¹²) = ${num(years / 57)}`] },
          ],
          typed: { unit: "light-years", hint: "The same rule as for a finger: 57 times the short side, divided by the angle. Then count how many light-years fit in." },
          solution: [`The short side is ${half ? "150 million km, or 1.5" : "300 million km, or 3"} × 10⁸ km. The angle is ${given} degrees.`, `Distance = 57 × ${half ? 1.5 : 3} × 10⁸ / ${given} = ${num(km, 4)} km.`, `One light-year is 9.5 × 10¹² km. So ${num(km, 4)} / (9.5 × 10¹²) = ${num(years)} light-years.`],
          sense: `The best measurements give ${num(ly)} light-years. The nearest star beyond the Sun is 4.2 light-years away, so nothing smaller than that can be right.`,
          proof: () => farAway(3e8, angle) / 9.5e12,
        };
      }
      const k = r.pick([2, 3, 4, 5, 6, 10]), q = r.pick([1, 1, 4, 9]), [a, b] = r.pick([["A", "B"], ["X", "Y"], ["P", "Q"]] as const), value = (k * k) / q;
      if (Math.abs(value - 1) < 0.1 || (q > 1 && !Number.isInteger(value))) return null;
      return {
        question: `Star ${a} shifts ${times(k)} as much as star ${b} over six months. ${q === 1 ? "Both look equally bright." : `In the sky ${a} looks ${q} times as bright as ${b}.`} How many times as much light as ${a} does ${b} really give off?`,
        right: { value, why: `${b} is ${times(k)} as far away. At that distance light is ${k} × ${k} = ${k * k} times weaker. ${q === 1 ? `To look equally bright, ${b} must give off ${k * k} times as much.` : `But it looks only ${q} times weaker, so it gives off ${k * k} / ${q} = ${num(value)} times as much.`}` },
        wrong: [
          { value: k / q, why: `You used ${k} for the light as well. The shift goes with the distance, but the light goes with its square.`, mistake: "mixed-methods", work: [`${b} is ${times(k)} as far, so ${times(k)} the light${q === 1 ? "" : `, and ${k} / ${q} = ${num(k / q)}`}`] },
          { value: (2 * k) / q, why: `The square of ${k} is ${k} × ${k}, and not 2 × ${k}.`, mistake: "square-is-double", work: [`2 × ${k} = ${2 * k}${q === 1 ? "" : `, and ${2 * k} / ${q} = ${num((2 * k) / q)}`}`] },
          ...(q === 1 ? [{ value: 1 / (k * k), why: `You took ${a} for the one that is farther away. The larger shift belongs to the nearer star.`, mistake: "more-means-more", work: [`1 / (${k} × ${k}) = ${num(1 / (k * k))}`] }] : [{ value: k * k, why: `That would be right if both looked equally bright. But ${a} looks ${q} times as bright.`, mistake: "one-left-out", work: [`${k} × ${k} = ${k * k}`] }, { value: k * k * q, why: `The ${q} went in the wrong way. ${b} looks fainter, so it needs less true brightness, not more.`, mistake: "upside-down", work: [`${k * k} × ${q} = ${k * k * q}`] }]),
        ],
        typed: { unit: "times", hint: "Two steps. The shifts tell how much farther the one star is. Then ask what that distance does to light." },
        solution: [`${a} has the larger shift, so it is the nearer one. ${b} is ${times(k)} as far away.`, `Light spreads over an area. At ${times(k)} the distance it is ${k} × ${k} = ${k * k} times weaker.`, q === 1 ? `Still ${b} looks as bright as ${a}. So it must give off ${k * k} times as much light.` : `If both gave off the same light, ${b} would look ${k * k} times fainter. It looks only ${q} times fainter.`, ...(q === 1 ? [] : [`So it gives off ${k * k} / ${q} = ${num(value)} times as much.`])],
        sense: "This is how astronomers found out that stars are very different. Some give off thousands of times as much light as the Sun.",
        proof: () => { const ball = (d: number) => area((t) => 2 * Math.PI * d * d * Math.sin(t), 0, Math.PI, 200); return ball(k) / ball(1) / q; },
      };
    },
  },
  {
    id: "faint-light", name: "Farther means fainter, by the square",
    spot: "Two lamps or stars of the same kind look differently bright, or one lamp is seen from two distances. You want a distance or a brightness.",
    teach: [
      "Take a can of spray paint. Hold it 10 cm from a wall and press for one second. You get a small round spot, thick with paint. Now hold it 20 cm away and press for one second again. The spot is twice as wide and also twice as high. The same paint covers four times the area, so everywhere it is only a quarter as thick.",
      "At 30 cm the spot is three times as wide and three times as high. That is nine times the area, and a ninth of the paint in each place. Light does the same on its way from a lamp or a star. It does not get tired. It gets spread out.",
      "So the brightness falls with the distance times itself. Turn it around, and you have a ruler for the sky. If a star of the same kind looks 100 times fainter, ask which number, times itself, gives 100. It is ten times as far away.",
      "The rule compares what you see. If the two stars are not equally strong to begin with, that difference has to be counted as well.",
    ],
    plan: [
      "Are the two really equally strong? If not, note by which factor.",
      "From distance to brightness: how many times as far? Multiply that by itself. This is how many times fainter it is.",
      "From brightness to distance: how many times fainter? Take the root.",
      "Multiply the known distance by what you found.",
      "Check the direction: the fainter one of two equal lamps is the farther one.",
    ],
    say: {
      ask: "Why does a lamp twice as far away look four times fainter, and not twice?",
      points: ["The light spreads out as it travels", "At twice the distance its beam is twice as wide and twice as high", "That is four times the area for the same light", "So each spot, also your eye, gets a quarter of it"],
      model: "The light spreads out on its way. Twice as far from the lamp, the beam is twice as wide, and it is also twice as high. So the same light covers four times the area. My eye is a small spot in that area, and it catches only a quarter of what it caught before. Nothing of the light got lost. There is only more room to fill.",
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
          right: { value: k * k, why: `${num(b)} ${unit} is ${times(k)} as far. The light then covers ${num(k)} × ${num(k)} = ${num(k * k)} times the area, so it is ${num(k * k)} times fainter.` },
          wrong: [
            { value: k, why: `You let the light fade evenly with the distance. But it spreads out sideways and also up and down, so the ${num(k)} counts twice.`, mistake: "grows-evenly", work: [`${num(b)} / ${num(a)} = ${num(k)}`] },
            { value: 2 * k, why: `Squared means ${num(k)} × ${num(k)}, and not 2 × ${num(k)}.`, mistake: "square-is-double", work: [`2 × ${num(k)} = ${num(2 * k)}`] },
            { value: 1 / (k * k), why: "That is the share of the light that is left. How many times fainter it is, is that number turned over.", mistake: "upside-down", work: [`1 / ${num(k * k)} = ${num(1 / (k * k))}`] },
          ],
          typed: { unit: "times", hint: "How many times as far is it? The light spreads out in two directions." },
          solution: [`Compare the distances: ${num(b)} / ${num(a)} = ${num(k)}.`, `At ${times(k)} the distance the light covers an area ${times(k)} as wide and ${times(k)} as high.`, `${num(k)} × ${num(k)} = ${num(k * k)}, so it looks ${num(k * k)} times fainter.`],
          sense: "The light itself has not become less. The same light has more area to cover.",
          proof: () => ball(b) / ball(a),
        };
        return {
          question: `${who} knows that ${lamp} is ${num(a)} ${unit} away. A second one, just the same, looks ${num(k * k)} times fainter. How far away is it?`,
          right: { value: b, why: `Which number, times itself, gives ${num(k * k)}? It is ${num(k)}. So the second one is ${num(k)} × ${num(a)} = ${num(b)} ${unit} away.` },
          wrong: [
            { value: a * k * k, why: `You took ${num(k * k)} times fainter for ${num(k * k)} times as far. The light fades with the square, so much less distance is enough.`, mistake: "grows-evenly", work: [`${num(k * k)} × ${num(a)} = ${num(a * k * k)} ${unit}`] },
            { value: (a * k * k) / 2, why: `You took half of ${num(k * k)}. The root of ${num(k * k)} is ${num(k)}.`, mistake: "square-is-double", work: [`${num(k * k)} / 2 = ${num((k * k) / 2)}`, `${num((k * k) / 2)} × ${num(a)} = ${num((a * k * k) / 2)} ${unit}`] },
            { value: k, why: `${num(k)} is how many times as far it is. Multiply it by the ${num(a)} ${unit}.`, mistake: "stopped-early", work: [`√${num(k * k)} = ${num(k)}`] },
          ],
          typed: { unit, hint: `Which number, times itself, gives ${num(k * k)}?` },
          solution: [`Light fades with the square of the distance. So the distance grows with the root of ${num(k * k)}.`, `√${num(k * k)} = ${num(k)}, for ${num(k)} × ${num(k)} = ${num(k * k)}.`, `${num(k)} × ${num(a)} = ${num(b)} ${unit}.`],
          sense: "It looks fainter, so it has to be farther away than the first.",
          proof: () => solve((q) => ball(q) / ball(a) - k * k, a / 2, a * 300),
        };
      }
      if (level === 2) {
        if (r.chance(0.6)) {
          const k = r.pick([3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30, 40, 50, 100]), beats = r.chance(0.35), near = beats ? r.pick([500, 800, 900, 1000, 1200, 1500, 2000]) : r.pick([4.2, 6, 8, 9, 10, 12, 15, 16, 20, 25]), far = round(near * k, 4), F = k * k, sort = beats ? "Two stars swell and shrink with the same slow beat, so in truth they are equally bright." : r.pick(["Two stars have the same color and are of exactly the same type.", "Two stars are twins in every way."]);
          return {
            question: `${sort} The near one is ${num(near)} light-years away. The other looks ${num(F)} times fainter. How far away is it?`,
            right: { value: far, why: `${k} × ${k} = ${num(F)}, so it is ${k} times as far: ${k} × ${num(near)} = ${num(far)} light-years.` },
            wrong: [
              { value: near * F, why: `You took ${num(F)} times fainter for ${num(F)} times as far. Light fades with the square of the distance.`, mistake: "grows-evenly", work: [`${num(F)} × ${num(near)} = ${num(near * F)}`] },
              { value: k, why: `${k} is how many times as far it is. Multiply it by the ${num(near)} light-years of the near one.`, mistake: "stopped-early", work: [`√${num(F)} = ${k}`] },
              { value: (near * F) / 2, why: `You took half of ${num(F)}. The question is which number, times itself, gives ${num(F)}.`, mistake: "square-is-double", work: [`${num(F)} / 2 = ${num(F / 2)}`, `${num(F / 2)} × ${num(near)} = ${num((near * F) / 2)}`] },
              { value: near / k, why: "You divided. That would put the fainter one closer than its twin.", mistake: "more-means-more", work: [`${num(near)} / ${k} = ${num(near / k)}`] },
            ],
            typed: { unit: "light-years", hint: `Brightness falls as the distance squared. Which number times itself is ${num(F)}?` },
            solution: ["The two give off the same light. So the difference comes from the distance alone.", `Brightness falls as the distance squared. The distance is √${num(F)} = ${k} times as large.`, `${k} × ${num(near)} = ${num(far)} light-years.`],
            sense: `It is farther than the near one, as a fainter twin must be. And ${k} times is much less than ${num(F)} times.`,
            proof: () => solve((q) => ball(q) / ball(near) - F, near / 2, near * 500),
          };
        }
          const [planet, far] = r.pick([["Mercury", 0.39], ["Venus", 0.72], ["Mars", 1.52], ["Jupiter", 5.2], ["Saturn", 9.6], ["Uranus", 19.2], ["Neptune", 30], ["a certain comet", r.pick([0.5, 2, 3, 4, 6, 12])], ["the asteroid Ceres", 2.77]] as const), here = 1360, value = here / (far * far);
          return {
            question: `Just above the Earth's air, sunlight brings about ${num(here)} watts to each square meter that faces it. ${capital(planet)} is ${far === 0.5 ? "half" : times(far)} as far from the Sun as we are. How many watts does a square meter get there?`,
            right: { value, why: `At ${num(far)} times the distance the light covers ${num(far)}² = ${num(far * far)} times the area. So ${num(here)} / ${num(far * far)} = ${num(value)} W.` },
            wrong: [
              { value: here / far, why: `You divided by ${num(far)} only once. The light spreads out in two directions, so divide twice.`, mistake: "grows-evenly", work: [`${num(here)} / ${num(far)} = ${num(here / far)} W`] },
              { value: here * far * far, why: `You multiplied. ${far > 1 ? "Farther out there must be less light, not more" : "Nearer to the Sun there must be more light, not less"}.`, mistake: "upside-down", work: [`${num(here)} × ${num(far * far)} = ${num(here * far * far)} W`] },
              { value: here / (2 * far), why: `${num(far)} squared is ${num(far)} × ${num(far)}, and not 2 × ${num(far)}.`, mistake: "square-is-double", work: [`${num(here)} / ${num(2 * far)} = ${num(here / (2 * far))} W`] },
            ],
            typed: { unit: "W", hint: "The same sunlight has to cover a larger or smaller ball around the Sun. How does its area change?" },
            solution: [`The sunlight that passes us spreads out over a ball around the Sun.`, `At ${num(far)} times the distance the area of the ball is ${num(far)} × ${num(far)} = ${num(far * far)} times as large.`, `So each square meter gets ${num(here)} / ${num(far * far)} = ${num(value)} W.`],
            sense: far > 4 ? "So little that spacecraft out there need huge solar panels, or another source of power." : far > 1 ? "Less than here, but still enough for solar panels." : "More than here, as it must be closer to the Sun.",
            proof: () => (here * ball(1)) / ball(far),
          };
      }
      const kind = r.int(0, 3);
      if (kind === 3) {
        // An error on the lowest rung of the ladder.
        const k = r.pick([0.8, 0.9, 1.1, 1.2, 1.25, 1.5, 2]), said = r.pick([1.5, 2, 2.4, 3, 4, 5, 6, 8, 10, 12, 20]), real = said * k, off = k > 1 ? "farther away" : "nearer";
        return {
          question: `Near stars, measured with triangles, show how much light a pulsing star really gives off. With pulsing stars a galaxy was then found to be ${num(said)} million light-years away. Now better triangles show that all the near stars are really ${times(k)} as far away as was thought. How far away is the galaxy?`,
          right: { value: real, why: `The near stars are the measure for all the rest. If they are ${times(k)} as far as was thought, so is everything that was measured with them: ${num(k)} × ${num(said)} = ${num(real)} million light-years.` },
          wrong: [
            { value: said, why: "The galaxy was never measured by itself. It was compared with the near stars, so it moves when they move.", mistake: "one-left-out", work: ["Only the near stars have changed."] },
            { value: said / k, why: `You turned it the wrong way. The near stars are ${off} than was thought, and the galaxy is too.`, mistake: "found-or-true", work: [`${num(said)} / ${num(k)} = ${num(said / k)}`] },
            { value: said * k * k, why: `The square of ${num(k)} belongs to the light. The stars really give off ${num(k * k)} times as much as was thought. From light to distance you take the root again.`, mistake: "mixed-methods", work: [`${num(k)} × ${num(k)} = ${num(k * k)}`, `${num(k * k)} × ${num(said)} = ${num(said * k * k)}`] },
          ],
          typed: { unit: "million light-years", hint: "Suppose a ruler turns out to be longer or shorter than you thought. What happens to everything that you measured with it?" },
          solution: [`The near stars are ${times(k)} as far as was thought, and they still look as bright as before. So they really give off ${num(k)} × ${num(k)} = ${num(k * k)} times as much light as was thought.`, `The pulsing stars in the galaxy are of the same kind. So the same is true for them.`, `How bright they look has not changed either. So their distance goes with the root: √${num(k * k)} = ${num(k)} times as far as was thought.`, `${num(k)} × ${num(said)} = ${num(real)} million light-years.`],
          sense: "This really happened. In 1952 the pulsing stars turned out to give off about 4 times as much light as had been thought, and all galaxies were suddenly twice as far away.",
          proof: () => solve((d) => ball(d) / ball(said) - ball(10 * k) / ball(10), said / 9, said * 9),
        };
      }
      if (kind === 0) {
        const q = r.pick([2, 3, 4, 5, 9, 10, 16, 25]), k = r.pick([4, 5, 6, 8, 10, 12, 15, 20, 30]), F = (k * k) / q, near = r.pick([500, 800, 1000, 1200, 1500, 2000]);
        if (!Number.isInteger(F) || F < 3) return null;
        const [a, b] = r.pick([["A", "B"], ["X", "Y"], ["P", "Q"]] as const);
        return {
          question: `From its slow beat you know that star ${b} really gives off ${q} times as much light as star ${a}. Yet in the sky ${b} looks ${num(F)} times fainter than ${a}, which is ${num(near)} light-years away. How far away is ${b}?`,
          right: { value: near * k, why: `At equal distance ${b} would look ${q} times brighter. It looks ${num(F)} times fainter, so the distance weakens it ${q} × ${num(F)} = ${num(k * k)} times. That is ${times(k)} as far: ${num(near * k)} light-years.` },
          wrong: [
            { value: near * Math.sqrt(F), why: `You treated the two as twins. ${b} is really ${q} times brighter, so it must be farther away than that to look so faint.`, mistake: "one-left-out", work: [`√${num(F)} = ${num(Math.sqrt(F))}`, `${num(Math.sqrt(F))} × ${num(near)} = ${num(near * Math.sqrt(F))}`] },
            { value: near * Math.sqrt(F / q), why: `You divided by the ${q}. A star that is really brighter has to be farther away to look faint, not nearer.`, mistake: "upside-down", work: [`${num(F)} / ${q} = ${num(F / q)}`, `√${num(F / q)} × ${num(near)} = ${num(near * Math.sqrt(F / q))}`] },
            { value: near * k * k, why: `You took ${num(k * k)} times weaker for ${num(k * k)} times as far. Light fades with the square.`, mistake: "grows-evenly", work: [`${q} × ${num(F)} = ${num(k * k)}`, `${num(k * k)} × ${num(near)} = ${num(near * k * k)}`] },
          ],
          typed: { unit: "light-years", hint: `How bright would ${b} look if it stood right beside ${a}? How many times fainter does it look in the sky?` },
          solution: [`Put both side by side in your head. There ${b} would look ${q} times brighter than ${a}.`, `In the sky it looks ${num(F)} times fainter. So its distance weakens it by a factor of ${q} × ${num(F)} = ${num(k * k)}.`, `√${num(k * k)} = ${k}, so ${b} is ${k} times as far away as ${a}.`, `${k} × ${num(near)} = ${num(near * k)} light-years.`],
          sense: "The slower such a star beats, the more light it gives off. Henrietta Leavitt found that in 1912, and it opened the way to other galaxies.",
          proof: () => solve((d) => ball(d) / q / ball(near) - F, near / 2, near * 300),
        };
      }
      if (kind === 1) {
        const pass = r.pick([4, 9, 16, 25]), root = Math.sqrt(pass), k = root * r.pick([2, 3, 4, 5, 6, 8, 10]), near = r.pick([50, 60, 80, 100, 120, 200, 250]), F = k * k, real = (near * k) / root, found = near * k;
        return {
          question: `A star of a known kind is ${near} light-years away. Its twin looks ${num(F)} times fainter. Then it turns out that a cloud of dust lies in front of the twin and lets only 1/${pass} of its light through. How far away is the twin really?`,
          right: { value: real, why: `The dust alone makes it ${pass} times fainter. The distance has to explain only ${num(F)} / ${pass} = ${num(F / pass)}, and the root of that is ${num(k / root)}. So ${num(k / root)} × ${near} = ${num(real)} light-years.` },
          wrong: [
            { value: found, why: `You put the whole faintness down to distance. A part of it, a factor of ${pass}, is the dust.`, mistake: "one-left-out", work: [`√${num(F)} = ${k}`, `${k} × ${near} = ${num(found)}`] },
            { value: found * root, why: "You counted the dust the wrong way. It makes the star look farther away than it is, so the truth is nearer.", mistake: "found-or-true", work: [`${num(F)} × ${pass} = ${num(F * pass)}`, `√${num(F * pass)} × ${near} = ${num(found * root)}`] },
            { value: found / pass, why: `You divided the distance by ${pass}. It is the light that is ${pass} times weaker. The distance changes by the root, ${root}.`, mistake: "grows-evenly", work: [`${num(found)} / ${pass} = ${num(found / pass)}`] },
          ],
          typed: { unit: "light-years", hint: "Two things make the twin faint, the dust and the distance. How much is left for the distance to explain?" },
          solution: [`Two things make the twin fainter: the dust by a factor of ${pass}, and the distance.`, `Together that is ${num(F)}. So the distance explains ${num(F)} / ${pass} = ${num(F / pass)}.`, `√${num(F / pass)} = ${num(k / root)}, so it is really ${num(k / root)} × ${near} = ${num(real)} light-years away.`],
          sense: "Dust makes things look farther away than they are. That was one reason why the first good map of our galaxy came out much too large.",
          proof: () => solve((d) => (ball(d) * pass) / ball(near) - F, near / 4, near * 200),
        };
      }
        const p = r.pick([2, 3, 4, 5]), [one, two, gaps] = r.pick([["strong street lamp", "weak street lamp", [15, 18, 20, 24, 30, 36]], ["large floodlight", "small floodlight", [12, 15, 18, 20, 24, 30, 36]], ["bright lantern", "dim lantern", [3, 6, 9, 12, 15]]] as const), gap = r.pick(gaps), weak = gap / (p + 1);
        if (Math.abs(weak * 4 - Math.round(weak * 4)) > 1e-9) return null;
        const fromWeak = r.chance(0.6), value = fromWeak ? weak : gap - weak;
        return {
          question: `A ${one} gives off ${p * p} times as much light as a ${two}. They stand ${gap} m apart. Between them there is a place where both light your book equally. How far is it from the ${fromWeak ? two : one}?`,
          right: { value, why: `The strong lamp may be ${times(p)} as far away, because ${p} × ${p} = ${p * p}. So the ${gap} m split into ${p} + 1 = ${p + 1} parts of ${num(weak)} m${fromWeak ? "" : `, and ${p} of them lie on the strong side: ${num(value)} m`}.` },
          wrong: [
            { value: fromWeak ? gap / (p * p + 1) : (gap * p * p) / (p * p + 1), why: `You split the way as 1 to ${p * p}, like the strengths. Light fades with the square, so a share of 1 to ${p} is enough.`, mistake: "grows-evenly", work: [`${gap} / ${p * p + 1} = ${num(gap / (p * p + 1))} m`, ...(fromWeak ? [] : [`${p * p} parts: ${num((gap * p * p) / (p * p + 1))} m`])] },
            { value: gap - value, why: `That is the distance from the ${fromWeak ? one : two}. The question asks for the other one.`, mistake: "other-part", work: [`${gap} − ${num(value)} = ${num(gap - value)} m`] },
            { value: gap / 2, why: `In the middle you are equally far from both, and there the strong lamp gives ${p * p} times as much.`, mistake: "one-left-out", work: [`${gap} / 2 = ${num(gap / 2)} m`] },
          ],
          typed: { unit: "m", hint: "How many times as far from the strong lamp must you be, so that its light is weakened to that of the other?" },
          solution: [`Equal light means that the extra strength, ${p * p} times, is used up by the extra distance.`, `Light fades with the square of the distance, so the strong lamp must be √${p * p} = ${p} times as far away.`, `Call the distance to the weak lamp x. Then x + ${p} x = ${gap}, so x = ${gap} / ${p + 1} = ${num(weak)} m.`, ...(fromWeak ? [] : [`From the strong lamp it is ${p} × ${num(weak)} = ${num(value)} m.`])],
          sense: `The place is nearer to the weak lamp, as it should be.`,
          proof: () => { const x = solve((d) => ball(gap - d) / ball(d) - p * p, gap * 1e-3, gap * 0.999); return fromWeak ? x : gap - x; },
        };
    },
  },
  {
    id: "blind-shooting", name: "Sizes from counting blind hits",
    spot: "Many things fly at random at a wall, a yard or a sheet of metal, and some of them hit targets that nobody can see. From the share of hits you find a size, a number or an area.",
    teach: [
      "It is night, and it rains on your terrace. Somewhere out there stand five tin plates. You cannot see them, but you hear them: most drops land without a sound, and now and then one goes \"ping\". If 1 drop in 20 pings, then tin covers 1/20 of the terrace. The rain has measured it for you.",
      "Say the terrace has 10 m². Then the five plates cover 10 / 20 = 0.5 m² together, and each one has 0.1 m². You have found the size of a plate from your bed, by counting.",
      "All it takes is that the rain falls evenly and that no plate lies under another. Then share of hits = area of all targets / whole area. Any one of the numbers can be found from the others.",
      "A nucleus is such a plate in the dark. The rain is a beam of particles, the terrace is a sheet of metal, and the number of plates comes from its weight.",
    ],
    see: {
      demo: { plot: "freepath" },
      guess: "Molecules in air are blind shots, too. Each one flies until it hits another. Set the pressure to 1 atm and the width of a molecule to 0.3 nm, and read how far one flies on average (the mean free path). If molecules were twice as wide, 0.6 nm, would they fly half as far?",
      saw: "Not half as far, but a quarter: 102 nm becomes 26 nm. A target twice as wide has four times the area, and hits go with the area. So whoever counts hits learns the area, and from the area the width.",
    },
    plan: [
      "Write the hits as a share: hits / shots. Two percent is 0.02.",
      "Share × whole area = the area of all the targets together.",
      "Divide by the number of targets to get one of them. If the number is asked, divide by the area of one.",
      "If a radius is asked: area = π r², so divide by π and take the root.",
      "Ask whether targets could hide behind each other, and whether the thrown thing has a size of its own.",
    ],
    say: {
      ask: "How can you measure the size of something that no microscope can show?",
      points: ["Shoot many small things at it at random", "Count what share of them hits", "That share is the covered part of the area", "Divide by the number of targets, which is known from the weight"],
      model: "You shoot blindly, and very often. If the shots are spread evenly, the share that hits is the share of the area that is covered by targets. How many targets there are I know from the weight of the sheet and the weight of one atom. So I divide the covered area by that number, and I have the size of a single nucleus without having seen one.",
    },
    step: "Measuring by blind shooting",
    make: (r, level): Made | null => {
      const [scene, place, shots, one, more, areas, walls, counts] = r.pick([
        ["Tiny pellets fly at random against a wall", "wall", "pellets", "disc", "discs", [5, 10, 20, 25, 40, 50], [5000, 8000, 10000, 20000], [8, 10, 12, 15, 20, 25, 30]],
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
        const setup = `${scene} of ${num(A)} cm². On it are ${N} ${more} of ${a} cm² each, side by side.`;
        if (r.chance(0.6)) return {
          question: `${setup} What percentage of the ${shots} hit a ${one}?`,
          right: { value: pct, why: `Together the ${more} cover ${N} × ${a} = ${num(N * a)} cm². That is ${num(N * a)} / ${num(A)} = ${num(share)} of the ${place}, or ${num(pct)}%.` },
          wrong: [
            { value: pct / N, why: `That is for a single ${one}. There are ${N} of them.`, mistake: "one-left-out", work: [`${a} / ${num(A)} = ${num((100 * a) / A)}%`] },
            { value: share, why: "That is the share as a plain number. Percent means out of 100, so it is 100 times as large.", mistake: "lost-unit", work: [`${num(N * a)} / ${num(A)} = ${num(share)}`] },
            { value: 100 - pct, why: `That is the share that misses. The question asks for the hits.`, mistake: "other-part", work: [`100 − ${num(pct)} = ${num(100 - pct)}%`] },
          ],
          typed: { unit: "%", hint: `How much of the ${place} do all the ${more} cover together?` },
          solution: [`All ${more} together cover ${N} × ${a} = ${num(N * a)} cm².`, `The ${shots} land evenly, so the share that hits is the covered share of the ${place}: ${num(N * a)} / ${num(A)} = ${num(share)}.`, `That is ${num(pct)}%.`],
          sense: `Out of 10,000 ${shots}, about ${num(Math.round(10000 * share))} hit.`,
          proof: () => 100 * counted(a),
        };
        const whole = N * a, said = round(pct, 3);
        if (Math.abs(said - pct) > 1e-9) return null;
        return {
          question: `${scene} of ${num(A)} cm². ${num(said)}% of the ${shots} hit hidden ${more}. How much area do the ${more} cover together?`,
          right: { value: whole, why: `The hits show the covered share. ${num(said)}% of ${num(A)} cm² is ${num(share)} × ${num(A)} = ${num(whole)} cm².` },
          wrong: [
            { value: said * A, why: `The percent sign got lost. ${num(said)}% means ${num(share)}. The ${more} cannot cover more than the whole ${place}.`, mistake: "lost-unit", work: [`${num(said)} × ${num(A)} = ${num(said * A)}`] },
            { value: A - whole, why: `That is the part of the ${place} that is not covered.`, mistake: "other-part", work: [`${num(A)} − ${num(whole)} = ${num(A - whole)} cm²`] },
            { value: A / said, why: `You divided by ${num(said)}. More hits must mean more covered area, so multiply by the share.`, mistake: "upside-down", work: [`${num(A)} / ${num(said)} = ${num(A / said)}`] },
          ],
          typed: { unit: "cm²", hint: `The ${shots} land evenly. So the share that hits is the covered share of the ${place}.` },
          solution: [`The ${shots} land evenly, so ${num(said)}% hits means that ${num(said)}% of the ${place} is covered.`, `${num(said)}% is ${num(share)} as a plain number.`, `${num(share)} × ${num(A)} = ${num(whole)} cm².`],
          sense: `It is a small part of the ${num(A)} cm², as it should be with so few hits.`,
          proof: () => { let covered = 0; for (let i = 0; i < 20000; i++) if ((i + 0.5) / 200 < said) covered += A / 20000; return covered; },
        };
      }
      if (level === 2) {
        const T = r.pick([500, 1000, 2000, 2500, 4000, 5000, 8000, 10000]), H = round(T * share, 9);
        if (!Number.isInteger(H) || H < 10 || share > 0.3) return null;
        const told = r.chance(0.6) ? `Of ${num(T)} ${shots}, ${num(H)} hit a ${one}` : `${num(100 * share)}% of the ${shots} hit a ${one}`, byCount = told.startsWith("Of"), first = byCount ? `The share of hits is ${num(H)} / ${num(T)} = ${num(share)}.` : `${num(100 * share)}% as a plain number is ${num(share)}.`;
        if (r.chance(0.5)) return {
          question: `${scene} of ${num(A)} cm². Hidden on it are ${N} equal ${more}, none covering another. ${told}. What is the area of one ${one}?`,
          right: { value: a, why: `The ${more} cover ${num(share)} × ${num(A)} = ${num(N * a)} cm² together. Shared among ${N}, that is ${num(a)} cm² each.` },
          wrong: [
            { value: N * a, why: `That is the area of all the ${more} together. Share it among the ${N}.`, mistake: "stopped-early", work: [`${num(share)} × ${num(A)} = ${num(N * a)} cm²`] },
            byCount ? { value: A / N, why: `That is the piece of the ${place} that belongs to each ${one}. Only ${num(H)} of ${num(T)} ${shots} hit, so only that share of it is ${one}.`, mistake: "one-left-out", work: [`${num(A)} / ${N} = ${num(A / N)} cm²`] } : { value: 100 * a, why: `The percent sign got lost. ${num(100 * share)}% is ${num(share)} as a plain number.`, mistake: "lost-unit", work: [`${num(100 * share)} × ${num(A)} / ${N} = ${num(100 * a)}`] },
            { value: N * N * a, why: `You multiplied by the number of ${more}. All of them together must be larger than one, so divide.`, mistake: "upside-down", work: [`${num(N * a)} × ${N} = ${num(N * N * a)} cm²`] },
          ],
          typed: { unit: "cm²", hint: `First find how much all the ${more} cover together. Then share it among ${N}.` },
          solution: [first, `So the ${more} cover ${num(share)} × ${num(A)} = ${num(N * a)} cm² together.`, `There are ${N} of them, none covering another: ${num(N * a)} / ${N} = ${num(a)} cm² each.`],
          sense: `A circle of that size is about ${num(2 * Math.sqrt(a / Math.PI), 2)} cm across, which is about right for a ${one}.`,
          proof: () => (a * share) / counted(a),
        };
        return {
          question: `${scene} of ${num(A)} cm². Hidden on it are equal ${more} of ${a} cm² each, none covering another. ${told}. How many ${more} are there?`,
          right: { value: N, why: `Together they cover ${num(share)} × ${num(A)} = ${num(N * a)} cm². Each has ${a} cm², so there are ${num(N * a)} / ${a} = ${N}.` },
          wrong: [
            { value: N * a, why: `That is the area that they cover together. Ask how many pieces of ${a} cm² it holds.`, mistake: "stopped-early", work: [`${num(share)} × ${num(A)} = ${num(N * a)}`] },
            { value: A / a, why: `So many would fill the whole ${place}. Then every one of the ${shots} would hit.`, mistake: "one-left-out", work: [`${num(A)} / ${a} = ${num(A / a)}`] },
            { value: N * a * a, why: `You multiplied by the area of one ${one}. Larger ${more} mean that fewer of them are needed, so divide.`, mistake: "upside-down", work: [`${num(N * a)} × ${a} = ${num(N * a * a)}`] },
          ],
          typed: { unit: more, hint: `How much area do they cover together? How many of ${a} cm² fit into that?` },
          solution: [first, `So the ${more} cover ${num(share)} × ${num(A)} = ${num(N * a)} cm² together.`, `One of them has ${a} cm², so there are ${num(N * a)} / ${a} = ${N}.`],
          sense: `${N} ${more} on ${num(A / 10000)} m² leave most of the ${place} free, as the many misses show.`,
          proof: () => { let covered = 0, n = 0; while (covered < share * A - 1e-6) { covered += a; n++; } return n; },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [metal, dense, radius] = r.pick([["carbon", 11.3, 2.9], ["aluminum", 6, 3.7], ["iron", 8.5, 4.8], ["copper", 8.5, 5], ["silver", 5.9, 5.9], ["gold", 5.9, 7.2], ["lead", 3.3, 7.4], ["uranium", 4.8, 7.7]] as const), thick = r.pick([0.5, 1, 1.5, 2, 3, 4, 5]), front = round(dense * thick, 2), per = front * 1e21, hits = Math.round(per * Math.PI * (radius * 1e-13) ** 2 * 1e4);
        if (hits < 25 || hits > 400) return null;
        const sigma = hits / 1e4 / per / 1e-24, size = 10 * Math.sqrt(sigma / Math.PI), shown = front >= 10 ? `${num(front / 10)} × 10²²` : `${num(front)} × 10²¹`;
        const start = [`The share of hits is ${hits} / 10,000 = ${num(hits / 1e4)}.`, `So one nucleus covers σ = share × A / N = ${num(hits / 1e4)} × 1 / (${shown}) = ${num(sigma)} × 10⁻²⁴ cm².`];
        return {
          question: `A sheet of ${metal}, ${num(thick)} mm thick, holds ${shown} nuclei behind each square centimeter. Of 10,000 fast neutrons that are sent in, ${hits} hit a nucleus. What is the radius of one nucleus, in units of 10⁻¹⁵ m?`,
          right: { value: size, why: `One nucleus covers ${num(hits / 1e4)} / (${shown}) = ${num(sigma)} × 10⁻²⁴ cm². Divided by π, and then the root: ${num(size / 10)} × 10⁻¹² cm, which is ${num(size)} × 10⁻¹⁵ m.` },
          wrong: [
            { value: 10 * Math.sqrt(sigma), why: "The π was left out. The area of a disc is π times its radius squared.", mistake: "one-left-out", work: [`√${num(sigma)} = ${num(Math.sqrt(sigma))}, so ${num(10 * Math.sqrt(sigma))} × 10⁻¹⁵ m`] },
            { value: (10 * sigma) / Math.PI, why: "The root is missing. After dividing by π you have the radius squared.", mistake: "stopped-early", work: [`${num(sigma)} / π = ${num(sigma / Math.PI)}`] },
            { value: 2 * size, why: "That is the whole width of the nucleus. The question asks for the radius.", mistake: "other-part", work: [`2 × ${num(size)} = ${num(2 * size)}`] },
            { value: size / 10, why: "A power of ten slipped away on the way from cm to m. 10⁻¹² cm is 10⁻¹⁴ m.", mistake: "lost-unit", work: [`√(${num(sigma)} / π) = ${num(size / 10)}`] },
          ],
          typed: { unit: "× 10⁻¹⁵ m", hint: "First the area of one nucleus: σ = share × A / N, with A = 1 cm². Then area = π r²." },
          solution: [...start, `The area of a disc is π r², so r² = ${num(sigma)} / π = ${num(sigma / Math.PI)}, times 10⁻²⁴ cm².`, `The root is r = ${num(size / 10)} × 10⁻¹² cm. A centimeter is 10⁻² m, so that is ${num(size)} × 10⁻¹⁵ m.`],
          sense: "Nuclei have radii of about 1 to 8 times 10⁻¹⁵ m, from the lightest to the heaviest. The atom around it is some ten thousand times wider.",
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
          question: `${things} with a radius of ${b} cm are thrown at random at a hidden wall of ${num(wall)} cm². Behind the curtain hang ${n} equal round ${target}s, well apart. ${num(seen)}% of the throws touch one. What is the radius of a ${target}?`,
          right: { value: answer, why: `Each ${target} acts like ${num(seen / 100)} × ${num(wall)} / ${n} = ${num((seen * wall) / 100 / n)} cm², a disc with a radius of ${num(found, 4)} cm. The radius of what was thrown, ${num(b)} cm, is a part of that. So the ${target} has ${num(found, 4)} − ${b} = ${num(answer, 4)} cm.` },
          wrong: [
            { value: found, why: `That is how close the centers come when they touch. The radius of the thrown thing, ${b} cm, is a part of it.`, mistake: "one-left-out", work: [`√(${num((seen * wall) / 100 / n)} / π) = ${num(found, 4)} cm`] },
            { value: found + b, why: `You added the ${b} cm. The thrown thing makes the ${target} seem larger, so the real one is smaller.`, mistake: "found-or-true", work: [`${num(found, 4)} + ${b} = ${num(found + b, 4)} cm`] },
            { value: Math.sqrt(((seen / 100) * wall) / n) - b, why: "The π was left out. The area of a disc is π times its radius squared.", mistake: "one-left-out", work: [`√${num((seen * wall) / 100 / n)} = ${num(Math.sqrt((seen * wall) / 100 / n), 4)}`, `${num(Math.sqrt((seen * wall) / 100 / n), 4)} − ${b} = ${num(Math.sqrt((seen * wall) / 100 / n) - b, 4)} cm`] },
          ],
          typed: { unit: "cm", hint: "From the hits you get the area that each one seems to have. What is in the radius of that area?" },
          solution: [`The share is ${num(seen / 100)}, so all ${target}s together act like ${num(seen / 100)} × ${num(wall)} = ${num((seen * wall) / 100)} cm².`, `Each one acts like ${num((seen * wall) / 100)} / ${n} = ${num((seen * wall) / 100 / n)} cm².`, `That is a disc with a radius of √(${num((seen * wall) / 100 / n)} / π) = ${num(found, 4)} cm.`, `Two round things just touch when their centers are as far apart as the two radii together. So the ${target} has ${num(found, 4)} − ${b} = ${num(answer, 4)} cm.`],
          sense: "With something as thin as a needle you would measure the true size at once. With something thick you measure both together.",
          proof: () => (answer * (seen / 100) * wall) / (n * touches(answer + b)),
        };
      }
      const p = r.pick([5, 10, 15, 20, 25, 30, 40, 50]), n = r.pick([2, 3, 4, 5]), through = 100 * (1 - p / 100) ** n, wantThrough = r.chance(0.6), value = wantThrough ? through : 100 - through, [beam, piece, stuff] = r.pick([["neutrons", "plate", "lead"], ["neutrons", "plate", "iron"], ["very fast protons", "block", "graphite"], ["neutrons", "slab", "concrete"]] as const);
      if (through < 4) return null;
      const steps = Array.from({ length: n + 1 }, (_, i) => num(100 * (1 - p / 100) ** i)).join(", ");
      return {
        question: `A ${piece} of ${stuff} is so thick that some nuclei hide behind others, and it takes ${p}% of a beam of ${beam} away. Now ${n} such ${piece}s stand one behind the other. What percentage of the beam ${wantThrough ? `gets through ${n === 2 ? "both" : "all of them"}` : "do they take away together"}?`,
        right: { value, why: `Each one lets ${100 - p}% of what reaches it through: ${steps}. ${wantThrough ? `So ${num(through)}% gets through.` : `${num(through)}% gets through, and the other ${num(100 - through)}% is taken away.`}` },
        wrong: [
          { value: wantThrough ? 100 - n * p : n * p, why: `You took ${p}% of the whole beam away each time. But the second one meets only what the first let through.`, mistake: "same-amount", work: [wantThrough ? `100 − ${n} × ${p} = ${num(100 - n * p)}%` : `${n} × ${p} = ${n * p}%`] },
          { value: 100 - value, why: wantThrough ? "That is the part that is taken away." : "That is the part that gets through.", mistake: "other-part", work: [wantThrough ? `100 − ${num(through)} = ${num(100 - through)}%` : steps] },
          { value: wantThrough ? 100 - p : p, why: `That is for a single ${piece}. There are ${n} of them.`, mistake: "one-left-out", work: [wantThrough ? `100 − ${p} = ${100 - p}%` : `${p}%`] },
        ].filter((w) => w.value > 0 && w.value < 100.01),
        typed: { unit: "%", hint: "Follow the beam from one to the next. What reaches the second one?" },
        solution: [`One ${piece} takes ${p}% and lets ${100 - p}% through.`, `The next one meets only that part, and again lets ${100 - p}% of it through.`, `So the beam goes ${steps} percent.`, ...(wantThrough ? [`After ${n} of them ${num(through)}% is left.`] : [`${num(through)}% is left, so 100 − ${num(through)} = ${num(100 - through)}% is gone.`])],
        sense: "The simple rule, share = N σ / A, holds only as long as hardly any target hides behind another. When they do, the beam fades like a crowd of atoms with a half-life.",
        proof: () => { let beamLeft = 1; for (let i = 0; i < n; i++) { const reach = beamLeft; let got = 0; for (let j = 0; j < 100; j++) if (j >= p) got += reach / 100; beamLeft = got; } return 100 * (wantThrough ? beamLeft : 1 - beamLeft); },
      };
    },
  },
  {
    id: "short-waves", name: "Small things need short waves", concept: true,
    spot: "Somebody wants to see something very small, or to know exactly where something is, and the question is what that takes: a better lens, a shorter wave, more energy.",
    teach: [
      "Close your eyes and let a friend put a coin on the table. Touch it with your fingertip, and you feel the edge and even the picture on it. Touch it with your elbow, and you feel only that something is there. The coin is the same. What decides is how fine the thing is that you touch it with.",
      "A wave is such a finger, and its length is its thickness. Visible light is about 500 nanometers thick. It can feel a cell, but for atoms, 0.2 nanometers across, it is the elbow. X-rays and fast electrons have waves as short as an atom or shorter, so they can feel the rows of atoms in a crystal.",
      "Now the price. The shorter the wave, the larger the momentum and the energy that come with each particle of it. Ten times finer means ten times the momentum. That is why the smallest things need the largest machines.",
      "And there is a second price. A finger that carries much momentum pushes what it touches. The more exactly you find out where a thing is, the more its motion is disturbed. No clever instrument gets around that.",
    ],
    see: {
      demo: { plot: "bragg" },
      guess: "Waves fall on a crystal, and at some angles the layers of atoms send back a strong beam. Those beams tell the spacing of the layers. The slider gives the wavelength as a multiple of that spacing. Start at 0.5 and make the wave longer and longer. When will the crystal show nothing at all?",
      saw: "At 0.5 there are 4 strong beams, at 1 there are 2, and above 2 there is none left. (The peak at 0 degrees is always there. It is the part of the wave that goes straight on, and it tells nothing about the layers.) A wave more than twice as long as the spacing cannot tell that there are layers. No lens and no patience would help.",
    },
    plan: [
      "Ask how small the detail is that is to be seen.",
      "Compare it with the length of the wave. A wave shows nothing much smaller than itself.",
      "For finer detail take a shorter wave. That means more momentum and energy for each particle.",
      "If place and motion are both asked, remember the limit: the sharper the one, the more blurred the other.",
    ],
    say: {
      ask: "Why don't we build a microscope with a better lens and look at a nucleus in ordinary light?",
      points: ["A lens can only enlarge what the light has picked up", "Light waves are hundreds of nanometers long", "A nucleus is a hundred million times smaller", "The wave rolls past it without a trace"],
      model: "The lens is not the trouble. It can only enlarge what the light brings with it, and the light has picked up nothing. A wave of light is some hundred million times longer than a nucleus is wide. It rolls past, as an ocean swell rolls past a thin post. To notice a nucleus you need waves about as short as it is wide, and only particles of very high energy have those.",
    },
    step: "Down to the atom",
    before: { lesson: "what-physics-is-about", what: "waves of all lengths, and the uncertainty principle" },
    make: fromCases({
      1: [
        (r) => {
          const [thing, wide, times] = r.pick([["a single atom", "about 0.2 nanometers across", "2,500"], ["the rows of atoms in a grain of salt", "about 0.3 nanometers apart", "1,700"], ["the thread of life, DNA", "2 nanometers thick", "250"], ["the nucleus of an atom", "about 0.00001 nanometers across", "50 million"]] as const), who = r.pick(PEOPLE);
          return {
            question: `${who} wants to see ${thing}, ${wide}, with a microscope and ordinary light. The waves of light are about 500 nanometers long. What stands in the way?`,
            right: ["The light waves are far too long", "A wave shows no details much smaller than its own length."],
            wrong: [["The lenses are not good enough yet", "Even a perfect lens can only enlarge what the light has picked up. Here the light has picked up nothing.", "just-enlarge"], ["The lamp is not strong enough", "More light of the same kind means more waves of the same length. Not one of them is any finer.", "strength-not-fineness"]],
            solution: [`Compare the wave with the thing. The wave is about ${times} times as long.`, "A wave that long rolls past, as an ocean swell rolls past a thin post.", "So the light carries no trace of the detail, and no lens can bring it back."],
            sense: "A very good ordinary light microscope shows details of about 200 nanometers. That is enough for cells and bacteria.",
            because: "Take the same microscope and shorter waves, and finer details appear. Take a stronger lamp with the same waves, and nothing new appears.",
          };
        },
        (r) => {
          const [target, size] = r.pick([["the spacing of the atoms in a metal", "0.25 nanometers"], ["the shape of a large molecule", "3 nanometers across"], ["the layers in a crystal of salt", "0.28 nanometers apart"], ["the rows of atoms in a diamond", "0.2 nanometers apart"]] as const);
          return {
            question: `You want to find out about ${target}, ${size}. Which tool can do it?`,
            right: ["X-rays, with waves 0.1 nanometers long", "They are the only ones here that are shorter than the detail you look for."],
            wrong: [["Green light, with waves 550 nanometers long, and the best lens in the world", "The lens enlarges only what the light has picked up, and these waves are far too long to pick up anything so small.", "just-enlarge"], ["Radar, with waves 3 centimeters long, and a very strong transmitter", "Strength does not make a wave finer. This one is many millions of times too long.", "strength-not-fineness"]],
            solution: [`Note how small the detail is: ${size}.`, "Now go through the tools and compare the length of the wave with it.", "Only the X-rays have waves as short as that. The others roll past."],
            sense: "X-rays sent through crystals have shown the inner structure of salt, of metals and of DNA.",
            because: "Try the wrong ones in your head. With waves hundreds or thousands of times longer than the detail, its two ends would get the same part of the same wave and answer as one.",
          };
        },
        (r) => {
          const [post, small, wide, wall, large, long] = r.pick([["a wooden post", "post", "20 cm thick", "a harbor wall", "wall", "300 m long"], ["the leg of a pier", "leg", "half a meter thick", "a rocky island", "island", "500 m wide"], ["the mast of a sunken boat", "mast", "10 cm thick", "a large ship at anchor", "ship", "200 m long"]] as const);
          return {
            question: `Ocean waves, 60 m from crest to crest, roll toward the shore. Behind ${wall}, ${long}, the water is calm. Behind ${post}, ${wide}, the waves go on as if nothing were there. Why?`,
            right: [`The ${small} is much thinner than the wave is long`, "A wave notices only what is about as large as itself or larger."],
            wrong: [["It is too weak to stop such strong waves", "Steel would make no difference, and gentle waves of the same length also go on. What counts is the size.", "strength-not-fineness"], ["It leaves a calm strip as well, only too narrow to see from the shore", "Go close and look. There is no calm strip. The waves close up again right behind it.", "just-enlarge"]],
            solution: ["Compare the length of the wave, 60 m, with the thing in its way.", `The ${large} is several waves long. It takes a piece out of the wave, and behind it the water is calm.`, `The ${small} is a hundred times thinner than the wave is long, or more. The wave bends around it and closes again.`, "Light and an atom do just the same."],
            sense: "Small ripples, a few centimeters long, do leave a trace behind a post. For them it is large.",
            because: "Whoever stands on the shore and sees only the waves could tell that there is a large thing out there, but never that there is a small one.",
          };
        },
      ],
      2: [
        (r) => {
          const k = r.pick([2, 3, 5, 10, 100]), beam = r.pick(["A beam of electrons", "A beam of neutrons", "A beam of protons"]), now = r.pick(["details of a certain size", "the spacing of atoms in a crystal", "the outline of a large molecule"]);
          return {
            question: `${beam} just manages to show ${now}. You want to see details ${k} times smaller. What do you have to change?`,
            right: [`Give each particle ${k} times the momentum`, `Then its wave is ${k} times shorter. Fine details need short waves, and short waves carry large momentum.`],
            wrong: [[`Send ${k} times as many particles`, "Then you get more of the same waves. The picture gets less grainy, but no finer.", "strength-not-fineness"], [`Enlarge the picture ${k} times more`, "That makes the blur larger as well. The detail is not in the picture.", "just-enlarge"], [`Give each particle 1/${k} of the momentum, because smaller things need less`, "Less momentum means a longer wave, and that is coarser. It goes the other way.", "more-means-more"]],
            solution: [`Details ${k} times smaller need waves ${k} times shorter.`, "The momentum of a particle goes the other way from the length of its wave: half the length, twice the momentum.", `So every particle needs ${k} times the momentum, and with it more energy.`],
            sense: "That is the whole reason why machines for smaller things have become larger and larger.",
            because: "In the uncertainty rule the product of the two spreads has a lower limit. If the place is to be known more sharply by a factor, the spread in momentum must be allowed to grow by the same factor.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), thing = r.pick(["a virus", "the wall of a cell", "the surface of a metal"]);
          return {
            question: `${who} looks at ${thing} with a light microscope and then with an electron microscope. Why does the second one show so much more?`,
            right: ["The waves of fast electrons are much shorter than those of light", "Shorter waves can pick up finer details."],
            wrong: [["Electrons hit harder than light, so they go in deeper", "How hard they hit is not the point. They show more because they are finer waves.", "strength-not-fineness"], ["Its magnets enlarge more than any lens of glass", "It does enlarge more. But that would be of no use, if the detail were not in the beam already.", "just-enlarge"]],
            solution: ["Light waves are about 500 nanometers long. Details much smaller than that leave no trace in them.", "Fast electrons are waves as well, with lengths far below the size of an atom.", "So they pick up details that light rolls past. Then it pays to enlarge the picture."],
            sense: "The best electron microscopes show single atoms as dots.",
            because: "Suppose the electrons were so slow that their waves were as long as those of light. Then no magnet, however good, could bring the fine detail back.",
          };
        },
        (r) => {
          const k = r.pick([5, 10, 20]);
          return {
            question: `A new accelerator gives its particles ${k} times as much energy as the old one. They go at almost the speed of light in both. What can physicists do with it that they could not do before?`,
            right: [`Make out details about ${k} times smaller`, "At such speeds the momentum grows along with the energy, so the waves are that much shorter."],
            wrong: [["Move heavier nuclei around", "No strength is needed for that. A nucleus is lighter than any speck of dust.", "strength-not-fineness"], [`Get the same picture ${k} times larger`, "Enlarging is easy and shows nothing new. The gain is in finer detail.", "just-enlarge"]],
            solution: ["More energy at nearly the speed of light means more momentum, by the same factor.", `The length of the wave shrinks by that factor, ${k} times.`, "Shorter waves show finer detail."],
            sense: "Our largest machine now reaches about 10⁻²⁰ m, some hundred thousand times smaller than a proton.",
            because: "Read it backward. If the energy is turned down again, the finest structures blur one after the other, though the detectors are the same.",
          };
        },
        (r) => {
          const [one, a, two, b] = r.pick([["red", "650", "blue", "405"], ["infrared", "780", "red", "650"], ["infrared", "780", "blue", "405"]] as const);
          return {
            question: `A disc player reads tiny marks with ${an(one)} laser, whose waves are ${a} nanometers long. A newer player uses ${two} light, ${b} nanometers long. What does that make possible?`,
            right: ["Smaller marks, so more fits on a disc", "The shorter wave can tell marks apart that lie closer together."],
            wrong: [["Deeper marks, because the light is stronger", "The color says how long the waves are, and not how strong the light is.", "strength-not-fineness"], ["The same marks, only better enlarged", "Then nothing would be gained. The point is that finer marks can be read at all.", "just-enlarge"]],
            solution: ["To read a mark, the wave must not be much longer than the mark is wide.", `${b} nanometers is shorter than ${a}, so finer marks can be told apart.`, "Finer marks need less room, so more of them fit on the same disc."],
            sense: `The gain counts twice, along the track and across it. From the shorter wave alone that is (${a} / ${b})², or about ${num((Number(a) / Number(b)) ** 2, 2)}.`,
            because: `Read the fine new disc with the old ${one} laser, and two neighboring marks melt into one spot.`,
          };
        },
      ],
      3: [
        (r) => {
          const k = r.pick([2, 5, 10, 100]), thing = r.pick(["An electron", "A neutron", "A proton"]);
          return {
            question: `${thing} is held in a trap. Then the trap is made ${k} times narrower. What happens to the smallest possible spread of its momentum?`,
            right: [`It gets ${k} times larger`, `Δx × Δp cannot go below a fixed amount. If Δx is ${k} times smaller, Δp must be allowed to be ${k} times larger.`],
            wrong: [["It gets smaller, because now more is known about the particle", "More is known about its place, and for that very reason less can be known about its momentum. The two pull against each other.", "more-means-more"], ["Nothing, if the instruments are good enough", "The limit does not come from the instruments. It holds for the particle itself.", "just-enlarge"]],
            solution: ["The rule is Δx × Δp ≥ about ½ × 10⁻³⁴, in standard units.", `A trap that is ${k} times narrower makes Δx ${k} times smaller.`, `To keep the product, the smallest Δp gets ${k} times larger.`],
            sense: "This is also why atoms do not collapse. Squeezing the electron closer to the nucleus would make it move too wildly.",
            because: "A wave that fits into a narrower space has to be shorter, and a shorter wave carries more momentum, to the left or to the right.",
          };
        },
        (r) => {
          const nucleus = r.pick(["lead", "gold", "copper"]), [one, two] = r.pick([["neutrons", "electrons"], ["protons", "electrons"]] as const);
          return {
            question: `One team shoots fast ${one} at ${nucleus} and works out the radius of its nucleus. Another shoots ${two} and gets a slightly different radius. Both have worked without a slip. Who is right?`,
            right: ["Both. Each beam measures the size that it feels", "At this scale a size is what a certain particle notices. Another particle may notice a bit more or less."],
            wrong: [["The team with the heavier particles, because they press harder", "Nothing is pressed here. The question is at which distance the particle notices the nucleus.", "strength-not-fineness"], ["Neither. Only a microscope that is strong enough could show the true size", "A microscope would also use some kind of wave, and it would show the size that this wave feels.", "just-enlarge"]],
            solution: ["The radius comes from counting hits, and a hit means that this kind of particle noticed the nucleus.", `${capital(two)} feel its electric charge. ${capital(one)} feel mostly the strong force, which reaches a little beyond the edge.`, "So the two sizes need not be the same. The number belongs to the nucleus together with the particle."],
            sense: "The same holds for larger things. A fog bank has one size for your eyes and another for a radar.",
            because: "Throw peas and then oranges at a row of cups in the dark. The oranges touch more often, though the cups are the same. Both counts are honest.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), year = r.pick([2100, 2200, 2500]);
          return {
            question: `${who} says: "In the year ${year} there will be an instrument that shows exactly where an electron is and exactly how it moves, both at once." What do you answer?`,
            right: ["No. To find the place sharply takes a short wave, and that brings a large push", "The limit is Δx × Δp, and it does not depend on the instrument."],
            wrong: [["Yes. It is only a question of better technology", "Better instruments have reached the limit, and never gone below it. It belongs to the electron, not to the tool.", "just-enlarge"], ["Yes, if one uses light that is so faint that it hardly pushes", "Faint light still comes in single particles, and each one of a short wave pushes just as much. A gentle wave is a long one, and that blurs the place.", "strength-not-fineness"]],
            solution: ["To find the place within Δx you need a wave about as short as Δx.", "A short wave carries a large momentum. When it touches the electron, it changes the motion by an unknown amount.", "Take a longer wave, and the push gets smaller, but the place gets blurred.", "However you choose, Δx × Δp stays above about ½ × 10⁻³⁴."],
            sense: "For a football the limit is there as well, but far too small to notice.",
            because: "The electron itself is described by a wave. A wave squeezed into a point has no single length, so it has no single momentum either. There is nothing hidden that an instrument could find.",
          };
        },
        (r) => {
          const [old, now, factor] = r.pick([["10⁻¹⁸", "10⁻²⁰", "100"], ["10⁻¹⁷", "10⁻²⁰", "1,000"], ["10⁻¹⁵", "10⁻¹⁷", "100"]] as const);
          return {
            question: `One machine can make out details of ${old} m. Another reaches ${now} m. How do the energies of their particles compare? All of them go at almost the speed of light.`,
            right: [`The second one needs about ${factor} times the energy`, `The waves must be ${factor} times shorter, so momentum and energy must be ${factor} times larger.`],
            wrong: [["The second one needs less, because the things it looks at are smaller", "Smaller things need shorter waves, and shorter waves carry more momentum and energy, not less.", "more-means-more"], ["The energies can be the same, if the second one has finer detectors", "The detectors can only record what the waves have picked up. Longer waves have not picked up the detail.", "just-enlarge"]],
            solution: [`Compare the details: ${old} / ${now} = ${factor}.`, `So the waves have to be ${factor} times shorter.`, "Momentum goes the other way from the length of the wave, and near the speed of light the energy goes along with the momentum.", `So the energy has to be ${factor} times larger.`],
            sense: "That is why a new machine often needs a new tunnel, many kilometers long.",
            because: "The limit Δx × Δp says the same: a sharper place by some factor goes with a larger momentum by the same factor.",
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
        { value: 1.2, why: "You gave every second the same 0.3 m. But the ball gets faster, so each second brings more than the one before.", mistake: "grows-evenly", work: ["4 × 0.3 = 1.2 m"] },
        { value: 2.4, why: "You doubled the 4 where it should be squared. Squared means 4 × 4, and not 2 × 4.", mistake: "square-is-double", work: ["2 × 4 = 8", "8 × 0.3 = 2.4 m"] },
        { value: 16, why: "16 is how many times as far it goes. The distance is 16 times the 0.3 m of the first second.", mistake: "stopped-early", work: ["4 × 4 = 16"] },
        { value: 2.1, why: "That is what the fourth second brings alone. The question is about the whole way from the start.", mistake: "other-part", work: ["4.8 − 2.7 = 2.1 m"] },
      ],
      solution: ["The ball starts from rest and gets steadily faster. So its distance grows as the time squared.", "Four seconds are 4 times the first second, so it goes 4 × 4 = 16 times as far.", "16 × 0.3 m = 4.8 m."],
      sense: "The single seconds bring 0.3, 0.9, 1.5 and 2.1 m. Add them up and you get 4.8 m again.",
    },
    // A pendulum clock runs slow. How do you fix it?
    "7k8os0": {
      idea: "even-beats", level: 1, options: [{ mistake: "heavy-beat" }, null, { mistake: "more-means-more" }],
      solution: ["The clock runs slow, so it counts too few swings in a day. Each swing has to take less time.", "The time of a swing depends on the length: shorter is quicker, longer is slower. The weight makes no difference.", "So shorten the pendulum a little."],
      sense: "Old clocks have a small screw under the weight for just this. One turn lifts the weight by a hair.",
    },
    // A particle leaves a track 0.6 mm long before it falls apart.
    ufa10a: {
      idea: "powers-of-ten", level: 2,
      typed: [
        { value: 2000, why: "The milli in mm got lost. The track is 0.0006 m long, and not 0.6 m.", mistake: "lost-unit", work: ["0.6 / (3 × 10⁸) = 2 × 10⁻⁹ s", "2 × 10⁻⁹ s = 2,000 ps"] },
        { value: 0.18, why: "You multiplied by the 0.3 mm that light goes in a picosecond. The question is how often they fit into the track, so divide.", mistake: "upside-down", work: ["0.6 × 0.3 = 0.18"] },
        { value: 0.5, why: "You divided the wrong way around. A longer track must mean a longer life.", mistake: "upside-down", work: ["0.3 / 0.6 = 0.5"] },
        { value: 0.2, why: "A power of ten slipped away. Light goes 0.3 mm in a picosecond, and not 3 mm.", mistake: "lost-unit", work: ["0.6 / 3 = 0.2"] },
      ],
      solution: ["Its speed is known, so the length of the track tells the time: time = distance / speed.", "In meters the track is 0.0006 m, which is 6 × 10⁻⁴ m.", "6 × 10⁻⁴ / (3 × 10⁸): the digits give 6 / 3 = 2, and the exponents give −4 − 8 = −12.", "So it lived 2 × 10⁻¹² s, and 10⁻¹² s is one picosecond: 2 ps."],
      sense: "The shortcut agrees: light goes 0.3 mm in a picosecond, and 0.6 mm is twice that.",
    },
    // A piece of wood has one quarter of its original carbon-14.
    nbiu5m: {
      idea: "half-life", level: 1,
      typed: [
        { value: 8550, why: "You let the same amount go all the time. After the first half-life fewer atoms are left, so fewer of them go.", mistake: "same-amount", work: ["¾ is gone", "0.75 / 0.5 = 1.5 half-lives", "1.5 × 5,700 = 8,550 years"] },
        { value: 22800, why: "You took a quarter for four half-lives. Each half-life halves, so two are enough: a half, then a quarter.", mistake: "grows-evenly", work: ["4 × 5,700 = 22,800 years"] },
        { value: 2, why: "2 is the number of halvings. Each of them takes 5,700 years.", mistake: "stopped-early", work: ["1, ½, ¼: two halvings"] },
        { value: 1425, why: "You divided the half-life by 4. But so much is gone that more than one half-life must have passed.", mistake: "upside-down", work: ["5,700 / 4 = 1,425 years"] },
      ],
      solution: ["Halve again and again, beginning with 1, until you reach a quarter: 1, ½, ¼.", "That takes two halvings.", "Each halving takes one half-life, so 2 × 5,700 = 11,400 years."],
      sense: "More than half is gone, so it must be older than one half-life. It is.",
    },
    // A crystal already had some lead in it when it formed.
    "191kfjg": {
      idea: "half-life", level: 3, options: [{ mistake: "trusted-one-clock" }, { mistake: "found-or-true" }, null],
      solution: ["The student reads the clock like this: every lead atom was once a uranium atom. More lead means more change, and more change means more time.", "But some of the lead was there from the start and never was uranium in this crystal.", "So he counts too much change, and the age he finds is too old.", "The true age is younger. Keep the two apart: what is true, and what he finds."],
      sense: "Think of the extreme. A crystal that formed only today, with some lead in it, would already seem very old to him.",
    },
    // Two observers 6,700 km apart look at the Moon.
    w6tu23: {
      idea: "thin-triangle", level: 1,
      typed: [
        { value: 117.5, why: "You divided by 57. At 1 degree the triangle is long and thin, so the long side is 57 times the short one, not a part of it.", mistake: "upside-down", work: ["6,700 / 57 = 118 km"] },
        { value: 2412000, why: "You took 360 times the short side. That is the whole way around the big circle. The distance to its middle is smaller by a factor of 2π.", mistake: "stopped-early", work: ["360 × 6,700 = 2,412,000 km"] },
        { value: 6700, why: "That is how far the two observers are from each other. At 1 degree the Moon is 57 times as far.", mistake: "one-left-out", work: ["1 degree, so 1 × 6,700 km"] },
      ],
      solution: ["The two observers and the Moon make a long thin triangle. Its short side is 6,700 km, and the angle at the Moon is 1 degree.", "A full circle around the Moon through the observers has 360 such pieces: 360 × 6,700 km.", "That is 2π times the distance. So the distance is 360 / 6.28 = 57 times the short side.", "57 × 6,700 = 381,900, so about 382,000 km."],
      sense: "Radar gives 384,400 km on average. That is about 30 Earths side by side.",
    },
    // Star A shifts twice as much as star B over six months.
    "6qejx3": {
      idea: "thin-triangle", level: 2, options: [null, { mistake: "more-means-more" }, { mistake: "mixed-methods" }],
      solution: ["Both stars are seen from the same two places, the two sides of the Earth's orbit.", "Try it with a finger: near your nose it jumps a lot when you change eyes, and at arm's length it jumps less.", "So the star with the larger shift, A, is the nearer one. Twice the shift means half the distance.", "Nothing about light was used, so the brightness does not matter."],
      sense: "The stars far behind them do not seem to shift at all. That is the extreme case: very far, no shift.",
    },
    // Two stars are of exactly the same type.
    "1qqlpsz": {
      idea: "faint-light", level: 2,
      typed: [
        { value: 7200, why: "You took 900 times fainter for 900 times as far. Light fades with the square of the distance, so much less is enough.", mistake: "grows-evenly", work: ["900 × 8 = 7,200 light-years"] },
        { value: 30, why: "30 is how many times as far it is. Multiply it by the 8 light-years of the near one.", mistake: "stopped-early", work: ["√900 = 30"] },
        { value: 3600, why: "You took half of 900. The question is which number, times itself, gives 900.", mistake: "square-is-double", work: ["900 / 2 = 450", "450 × 8 = 3,600"] },
      ],
      solution: ["They are of the same type, so they give off the same light. The difference comes from the distance alone.", "Light spreads out over an area. At k times the distance it is k × k times fainter.", "Which number, times itself, gives 900? It is 30. So the faint one is 30 times as far away.", "30 × 8 = 240 light-years."],
      sense: "The fainter twin has to be the farther one. And 30 times is much less than 900 times, for the light fades quickly.",
    },
    // A hidden wall has an area of 10,000 cm² and 20 equal discs on it.
    "1lvdmhk": {
      idea: "blind-shooting", level: 2,
      typed: [
        { value: 200, why: "200 cm² is the area of all the discs together. Share it among the 20.", mistake: "stopped-early", work: ["0.02 × 10,000 = 200 cm²"] },
        { value: 1000, why: "The percent sign got lost. 2% is 0.02 as a plain number.", mistake: "lost-unit", work: ["2 × 10,000 = 20,000", "20,000 / 20 = 1,000 cm²"] },
        { value: 500, why: "That is the piece of wall that belongs to each disc. Only 2% of the balls hit, so only 2% of it is disc.", mistake: "one-left-out", work: ["10,000 / 20 = 500 cm²"] },
        { value: 4000, why: "You multiplied by the number of discs. One disc must be smaller than all of them together, so divide.", mistake: "upside-down", work: ["200 × 20 = 4,000 cm²"] },
      ],
      solution: ["The balls land evenly. So if 2% of them hit, the discs cover 2% of the wall.", "2% of 10,000 cm² is 0.02 × 10,000 = 200 cm², for all the discs together.", "There are 20 of them, and none overlaps another: 200 / 20 = 10 cm² each."],
      sense: "A disc of 10 cm² is about 3.6 cm wide, about the size of a bottle cap. Twenty of them on a square meter are easy to miss, as the balls show.",
    },
    // How many powers of ten lie between a nucleus and the farthest things?
    "2nls0a": {
      idea: "powers-of-ten", level: 1,
      typed: [
        { value: 11, why: "You took 15 from 26, as if both exponents were above zero. But 10⁻¹⁵ lies below 1 and 10²⁶ above it, so the steps add up.", mistake: "lost-minus", work: ["26 − 15 = 11"] },
        { value: 26, why: "That is only the way from 1 meter up to the farthest things. The way from the nucleus up to 1 meter is missing.", mistake: "other-part", work: ["10⁰ to 10²⁶ is 26 steps"] },
        { value: 15, why: "That is only the way from a nucleus up to 1 meter. From there it goes on for 26 more steps.", mistake: "other-part", work: ["10⁻¹⁵ to 10⁰ is 15 steps"] },
      ],
      solution: ["Write down the two exponents: −15 and 26.", "From 10⁻¹⁵ up to 10⁰, which is 1, are 15 steps. From there up to 10²⁶ are 26 more.", "15 + 26 = 41. As a sum with signs: 26 − (−15) = 41."],
      sense: "Check it by multiplying: 10⁻¹⁵ × 10⁴¹ = 10²⁶, because −15 + 41 = 26.",
    },
    // Why do physicists need enormous accelerators to study the very smallest things?
    "1hgfis3": {
      idea: "short-waves", level: 1, options: [{ mistake: "just-enlarge" }, null, { mistake: "strength-not-fineness" }],
      solution: ["To see a detail you need a wave that is not much longer than the detail.", "The shorter a wave, the larger the momentum and the energy of each of its particles.", "So the smallest details need particles of the highest energy, and it takes a long machine to give them so much.", "The machine does not enlarge anything. It makes finer fingers."],
      sense: "It is the uncertainty rule seen from another side: a small Δx goes with a large Δp.",
    },
  },
};
