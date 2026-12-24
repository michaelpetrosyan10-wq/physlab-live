/** The coach for "Diffusion": free flights, drift in a field, spreading, and heat in a gas. */
import { area, type Case, fromCases, slope, solve } from "../tools";
import type { Random } from "../random";
import type { Idea, LessonCoach, Level, Made, Mistake } from "../types";
import { an, capital, num, PEOPLE, raised, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "overdue", habit: "everyday", name: "Thought that it is overdue, or lucky",
    thinking: "It has gone on for longer than usual already. So it seems that the next hit must be close, or that this one is of a lucky kind. With buses and with people such a feeling is often right.",
    why: [
      "Roll a die until a six comes. On average that takes six rolls. Now ten rolls have gone by without a six. How many more on average? Still six, because the die does not know what it has shown before.",
      "A flying molecule is like the die. The others are spread out in front of it just as they were at the start. Nothing in it or around it keeps count of the time that has passed.",
    ],
    fix: "Ask what could remember the past. If nothing can, start the clock anew at this moment.",
    always: "No memory: from every moment on, the average wait is the same again.",
  },
  {
    id: "same-amount", habit: "scaling", name: "Took away the same amount each time",
    thinking: "In the first stretch a certain number were lost, so you let the same number go in the next one. A stack of plates or a bank account often shrinks like that.",
    why: [
      "Of 100 molecules 63 are hit within the first mean free path. If 63 were hit in the second one as well, there would be fewer than none left.",
      "Only those that are still flying can be hit. In the second stretch there are 37 of them, and again 63 percent are hit, which is 23. It is the share that stays the same, not the number.",
    ],
    fix: "Multiply by the same share for every equal stretch, and do not take away the same number.",
    always: "The same share is lost each time, never the same amount.",
  },
  {
    id: "equal-flights", habit: "part", name: "Took all flights for equally long",
    thinking: "You reckoned as if every flight lasted about its average. Then half of them would get beyond it, the speed gained would climb to one largest value and be half of that on average, and the square of every flight would be l². If the flights were all alike, you would be right.",
    why: [
      "Say that buses come after gaps of 2 minutes and 18 minutes in turn, so 10 on average. You go to the stop at any moment. Nearly always you land in a long gap, and there you wait 9 minutes on average. Overall it is 8.2 minutes, and not 5.",
      "With molecules it is the same. Some flights are short and a few are very long, and the long ones count for more, in the time you spend in them and in the square. For hits by pure chance they make up exactly for the half, and they double the average square. They also pull the average up, so that only 37 percent of the flights reach it.",
    ],
    fix: "For hits by chance the time since the last one is τ on average, not τ/2. And the average of the squares is 2 l², not l².",
    always: "The long flights count for more: F τ/m without a half, and 2 l².",
  },
  {
    id: "keeps-gaining", habit: "limits", name: "Let it gain speed without end",
    thinking: "A steady force gives a steady acceleration. That is Newton's law, and it is right. So it seems that the speed goes on growing for as long as the force acts.",
    why: [
      "Drop a feather. The Earth pulls on it all the time, and yet after a moment it sinks at a steady speed, because it keeps bumping into air.",
      "Between two hits the ion does gain speed as Newton says. But every hit sends it off in any direction at all, and what it had gained is lost. So it can use the pull only for the time τ, and then it begins again.",
    ],
    fix: "Let the force work only for the time between two hits, about τ. What comes out is a steady drift.",
    always: "Each hit wipes out the gain, so a steady force gives a steady speed.",
  },
  {
    id: "carriers-only", habit: "part", name: "Counted the carriers, not their reach",
    thinking: "You looked at how many there are that carry something: fewer carry less, and as many as before carry as much. That is half of the story, and it is true. The other half is how far each of them gets, now that the gas has changed.",
    why: [
      "Send letters by 100 messengers who can hardly move through a crowd, and then by 50 in streets that are half as full. Each of the 50 now gets twice as far with his bag. In the end as many letters arrive.",
      "The gas itself is the crowd. Take half of it away, and those that are left fly twice as far between hits, since l = 1/(n σ).",
    ],
    fix: "When the density changes, ask two questions: how many carriers are there, and how far does each one fly?",
    always: "Fewer molecules, but longer flights. Look at both.",
  },
  {
    id: "steady-means-still", habit: "change", name: "Took a steady number for standstill",
    thinking: "The number at this place does not change, so nothing seems to flow there. When a pond keeps its level, one thinks of still water.",
    why: [
      "Look at a river. At one bridge the water stands at the same height all day, and yet tons of it pass each second. The level is steady because as much comes as goes.",
      "Whether something flows is decided by the slope of n. Whether the number changes is decided by the difference between two flows, the one that comes in and the one that goes out. Those are two different questions.",
    ],
    fix: "First look at the slope: is there a flow? Then compare the flow in with the flow out: does the number change?",
    always: "Slope makes a flow. Only a bend in the curve makes a change.",
  },
  {
    id: "time-with-distance", habit: "scaling", name: "Let the time grow evenly with the distance",
    thinking: "Five times the way takes five times as long. For a walk, a car or a sound that is right, so it is the first thing that comes to mind.",
    why: [
      "Toss a coin and take one step left or right each time. After 4 tosses you are typically 2 steps away, and after 100 tosses 10 steps. To get 5 times as far took 25 times as many steps.",
      "A molecule keeps undoing its own way. So the distance grows only as the root of the time, and the time grows as the square of the distance.",
    ],
    fix: "Square how many times as far it is. That is how many times as long it takes.",
    always: "Diffusion: five times as far takes twenty-five times as long.",
  },
  {
    id: "one-stream", habit: "part", name: "Saw one stream and not the other",
    thinking: "The crowd moves from full to empty. So you saw one stream in one direction, as if something drove the molecules there. What comes the other way, or what happens on the other side, did not come up.",
    why: [
      "Put 100 blindfolded people on the left half of a field and let each take steps at random. After a while some are on the right. Nobody wanted to go there. Some even came back. There were only more on the left who could cross.",
      "Each molecule goes left as often as right. More cross from the full side because more start there, and what we call the flow is only the difference. In the same way a slice of gas has two sides. What comes in at one goes out at the other, and only both together tell how the number changes.",
    ],
    fix: "Count both sides: how many come, and how many go? And let every single one walk at random.",
    always: "Two streams cross every wall. Look at both of them.",
  },
  {
    id: "straight-flight", habit: "limits", name: "Used the free flight for the whole way",
    thinking: "Molecules fly at 500 m/s, and distance divided by speed gives the time. For something that flies straight on that is the right way.",
    why: [
      "You can smell it yourself. If somebody peels an orange at the other end of a room without any draft, it takes minutes before you notice, and not a hundredth of a second.",
      "In air the straight flight ends after 70 billionths of a meter, and the next one goes any way at all. To get one millimeter in this manner takes some 300 million flights.",
    ],
    fix: "Ask first whether the way is longer than one free flight. If it is, use the random walk: width² = 2 D t.",
    always: "The speed counts only up to the next hit.",
  },
  {
    id: "upside-down", habit: "sums", name: "Turned it the wrong way around",
    thinking: "You had the right numbers and the right idea, and then multiplied where you should divide, or took one divided by the answer.",
    why: [
      "Test it with something extreme. If the molecules were huge, the flights would have to be short. If there were hardly any gas, they would have to be long. If your way says the opposite, it is turned over.",
      "Units help as well. One over a length is no length. n σ is a number for each meter, so only 1/(n σ) can be a distance.",
    ],
    fix: "Say in words which way it has to go: more of this means more or less of that?",
    always: "Make one number huge, and see whether the answer moves the right way.",
  },
  {
    id: "units-lost", habit: "units", name: "Lost a unit on the way",
    thinking: "You did the right calculation, with a number in the wrong unit. Meters, millimeters and billionths of a meter meet here, and Celsius meets kelvin. One of them slipped in, or came out, as it stood.",
    why: [
      "One square meter is a floor tile of a thousand by a thousand millimeters. So 1 m² is a million mm², and not a thousand. With areas every step in the unit counts twice.",
      "Keep some sizes in mind: a free flight in air is about 70 nm, D is about 20 mm²/s for air and 0.002 mm²/s in water. A result that is a thousand times off cannot hide then.",
      "Temperatures have a trap of their own. 20 °C is 293 K. Put the 20 into k T, and it comes out nearly fifteen times too small.",
    ],
    fix: "Turn everything into meters, seconds and kelvin first. Change the unit only in the last line, and square it if it is an area.",
    always: "Meters, seconds and kelvin first, and the wanted unit at the very end.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Gave a number from the middle",
    thinking: "Most of what you did is right. But what came out is a number from the middle, one in which a piece of the rule is still missing, or the answer to a neighboring question. The last sentence asks for something else.",
    why: [
      "The width squared is not the width. If width² is 25 mm², the spot is 5 mm wide, and you can lay a ruler beside it. No ruler shows square millimeters.",
      "Say each number with its name and its unit: this is the area of the target, this is the force, this is how many times as far it is. Then you hear whether it is what was asked.",
    ],
    fix: "Name your number with its unit, and compare it with the last sentence of the question.",
    always: "Name your number, then read the question once more.",
  },
  {
    id: "own-size", habit: "part", name: "Forgot that both have a size",
    thinking: "You took the area of one molecule and the target for the same thing. That would be right if the one that flies were a mere point.",
    why: [
      "Slide two coins toward each other on a table and stop when they touch. Their centers are now two radii apart, one from each coin.",
      "So the center of the flying one hits as soon as it comes within 2 r of another center. The target has the radius 2 r, and its area is four times that of a single molecule.",
    ],
    fix: "Draw a circle around the center of the target with the radius 2 r, which is the full width of a molecule.",
    always: "The target is π times the full width squared.",
  },
  {
    id: "lost-square", habit: "scaling", name: "Lost a square or a root",
    thinking: "Twice as much of one thing, twice as much of the other. Most things go like that. But here an area, a slant or a random walk is in play, and with it comes a square or a root.",
    why: [
      "Hold up a sheet of paper and then one that is twice as wide and twice as high. It hides four times as much of the wall. In the same way molecules of twice the width are hit four times as easily.",
      "It is the same with speeds. Energy goes with v². So four times the temperature makes molecules only twice as fast.",
    ],
    fix: "Before you scale anything, write the power beside it: width², the root of time, the root of temperature.",
    always: "Ask for the power first, and only then double something.",
  },
  {
    id: "two-separate", habit: "names", name: "Took one thing for two",
    thinking: "Being dragged by a force and wandering without one look like two different matters. So the number for the one seems to say nothing about the number for the other.",
    why: [
      "Think of walking through a crowd at a fair. The crowd that slows you down when you want to get somewhere is the same crowd that jostles you about when you just stand there.",
      "In a closed box under a steady pull the molecules pile up, and then nothing changes any more. The dragging down and the wandering up must cancel exactly. That is possible only if D = μ k T, for any kind of molecule.",
    ],
    fix: "Whenever one of the two numbers is known, get the other one from D = μ k T.",
    always: "What brakes the drift also breaks up the wandering: D = μ k T.",
  },
  {
    id: "first-suspect", habit: "cause", name: "Took the nearest reason",
    thinking: "Something in the story sounds like a reason, such as the weight, the shape or the voltage, and in other stories it is one. So you took it before testing whether it can do this here.",
    why: [
      "Test the weight with a worm. An earthworm weighs more than most flatworms, and it is round and crawls very well. So weight cannot be what keeps a flatworm flat. But an earthworm has blood to carry its oxygen, and a flatworm has none.",
      "A reason has to pass such a test: change this one thing alone, and see in your mind whether the rest would follow.",
    ],
    fix: "Go back to the rule of the lesson, and ask which quantity in it the story has changed.",
    always: "Ask which quantity in the formula has changed, and only that one.",
  },
];

/** Boltzmann's constant in joules for each kelvin, and the charge of an electron in coulombs. */
const K = 1.381e-23, Q = 1.602e-19;
const times = (n: number): string => (n === 2 ? "twice" : `${num(n)} times`);
/** A number inside a longer line: "0.002", but "(3 × 10⁸)". */
const par = (n: number, digits = 3): string => { const text = num(n, digits); return /[×⁻]/.test(text) ? `(${text})` : text; };
const root = (n: number): string => `√${par(n)}`;
/** "1 unit", "2.5 units": the word is given in the plural. */
const some = (n: number, words: string): string => `${num(n)} ${n === 1 ? words.slice(0, -1) : words}`;
/** A share of something that is lost bit by bit: every tiny step takes the same share. */
const survive = (x: number, steps = 20000): number => { let left = 1; for (let i = 0; i < steps; i++) left -= left * (x / steps) * (1 - x / steps / 2); return left; };
/**
 * A hump on a fine line, all of it on one place at the start. In every tick a fifth of each place hops to the left and a fifth to the right.
 * Gives the typical width after 0, 1, 2 ... 800 ticks, counted in places. It is worked out once, when the first proof asks for it.
 */
const HOP = 0.2;
let hump: number[] | undefined;
const widths = (): number[] => {
  if (hump) return hump;
  const side = 130, found = [0];
  let n = new Float64Array(2 * side + 1);
  n[side] = 1;
  for (let tick = 1; tick <= 800; tick++) {
    const next = n.slice();
    let square = 0;
    for (let i = 1; i < 2 * side; i++) { next[i] += HOP * (n[i - 1] - 2 * n[i] + n[i + 1]); square += next[i] * (i - side) ** 2; }
    n = next;
    found.push(Math.sqrt(square));
  }
  return (hump = found);
};
/** The width after the time t: the places lie so close that 400 ticks make up this time, because D = HOP × place² / tick. */
const spread = (D: number, t: number): number => widths()[400] * Math.sqrt((D * t) / 400 / HOP);
/** The time until the width is x: the places lie so far apart that this happens after 400 ticks. */
const waiting = (D: number, x: number): number => (400 * HOP * (x / widths()[400]) ** 2) / D;

const WAITS = [["A molecule of air", 0.14, "billionths of a second"], ["A molecule in a poor vacuum", 1.4, "thousandths of a second"], ["An electron in a copper wire", 0.025, "trillionths of a second"], ["A helium atom in a balloon", 0.15, "billionths of a second"], ["An atom in a cloud between the stars", 30, "years"], ["An ion in a flame", 0.6, "billionths of a second"]] as const;
/** The average length of flights of which a share is lost in every meter, from the area under the curve of those still flying. */
const meanFlight = (perMeter: number): number => area((x) => Math.exp(-perMeter * x), 0, 25 / perMeter, 1200);

const noMemory: Idea = {
  id: "no-memory", name: "Hits by chance, without a memory",
  spot: "How many are still flying after some time or distance, how much longer one will fly, or how much of a beam comes through.",
  teach: [
    "Take a die and roll it until a six shows. Each roll has the same chance, one in six. That is all there is to know. Now look at a crowd of 600 people who all do this. After the first roll about 100 are out and 500 go on. After the second about 83 more are out, a sixth of the 500. Each time the same share goes, and so ever fewer.",
    "A molecule rolls such a die in every tiny moment. In a time dt the chance of a hit is dt/τ. Whatever loses the same share in every equal step is a falling exponential: e^(−t/τ). After one τ 37 percent are still free, after two 37 percent of these, which is 13.5, and after three 5 percent.",
    "Now ask one that is still flying after 3 τ how much longer it will last. It rolls the same die as at the start. So the answer is the same as at the start: another τ, on average.",
    "The same goes for distance, with l in place of τ. And for a beam: each thin slice of gas takes out the same share of what comes to it. That is how one measures how big the targets are.",
  ],
  see: {
    demo: { plot: "freepath" },
    guess: "With the first settings the mean free path is 67 nm. Read off how many are still flying at 67 nm, and then at 134 nm. Of those that passed the first 67 nm, what share passes the next 67?",
    saw: "37 percent are left at 67 nm and 13.5 percent at 134 nm. And 13.5 of 37 is again 37 percent. Those that had luck once had no more and no less of it afterward.",
  },
  plan: [
    "How many τ, or how many l, have gone by? Divide.",
    "The share still free is e to minus that number.",
    "For several stretches in a row multiply the shares.",
    "Backward: ln of the share tells how many l it was.",
    "Asked about one that is still flying? Start the clock anew.",
  ],
  say: {
    ask: "A molecule has flown for five times the usual time without a hit. Surely the next hit must come soon?",
    points: ["The molecule keeps no record of its past", "The others are spread in front of it as before", "The chance of a hit in the next moment is always the same", "So on average it flies on for another τ"],
    model: "No. It has been lucky so far, but nothing remembers that. The chance to be hit in the next moment depends only on what is in front of it now, and that is the same as for any other molecule. It is like a die: after ten rolls without a six, a six is no more likely than before. So on average it will fly on for another τ, just like one that was hit a moment ago.",
  },
  step: "How long until the next hit?",
  before: { lesson: "probability", what: "chance, averages, and why coins have no memory" },
  make: (r, level): Made | null => {
    if (level === 1) {
      if (r.chance(0.5)) {
        const [who, tau, unit] = r.pick(WAITS), m = r.pick([0.5, 2, 3, 4, 5, 10]), flown = round(tau * m, 4), right = `About ${num(tau)} ${unit}, as from the start`;
        return {
          question: `${who} flies for ${num(tau)} ${unit} between two hits, on average. This one has already flown for ${num(flown)} ${unit} without a hit. How much longer will it fly, on average?`,
          right: { text: right, value: right, why: "The chance of a hit in the next moment is the same at every moment. Nothing keeps count of the time before." },
          wrong: [
            m < 1
              ? { text: `About ${num(tau - flown)} ${unit}, the rest of its average`, value: "rest", why: "The average is not an allowance that gets used up. The flight ahead is as long, on average, as it was at the start.", mistake: "overdue", work: [`${num(tau)} − ${num(flown)} = ${num(tau - flown)}`] }
              : { text: "Hardly any longer, for its hit is overdue", value: "overdue", why: "The other molecules do not know that it has been missed so far. They are spread in front of it as before.", mistake: "overdue", work: [`${num(flown)} is already ${m === 2 ? "twice" : `${m} times`} the average`] },
            m < 1
              ? { text: `About ${num(tau + flown)} ${unit}`, value: "all", why: "That is how long this flight will have lasted in the end, on average. The question is how much longer it goes on from now.", mistake: "stopped-early", work: [`${num(flown)} + ${num(tau)} = ${num(tau + flown)}`] }
              : { text: `About ${num(flown)} ${unit}, for it is clearly a lucky one`, value: "lucky", why: "Its past says nothing about what lies ahead of it. Luck is not a property that it carries along.", mistake: "overdue" },
          ],
          solution: ["In each tiny moment the chance of a hit is dt/τ. It depends on what is in front of the flyer, and not on its past.", `So at any moment the clock starts anew, and the average wait is the whole ${num(tau)} ${unit} again.`],
          sense: "Try it with a die. After five rolls without a six, count how many more it takes, many times over. It is six on average.",
          // Of those still free after m, how long do they go on? Add up the shares that are still there later.
          proof: () => { const more = area((t) => Math.exp(-t), m, m + 40, 20000) / Math.exp(-m); return Math.abs(more - 1) < 0.001 ? right : "another time"; },
        };
      }
      const k = r.pick([0.5, 1, 1.5, 2, 2.5, 3]), time = r.chance(0.5), [who, tau, unit] = r.pick(WAITS), l = r.pick([70, 150, 200, 7, 12]), x = round((time ? tau : l) * k, 4), share = 100 * Math.exp(-k), lin = 100 - 63.2 * k;
      return {
        question: time ? `${who} is hit after ${num(tau)} ${unit}, on average. What percent of all flights last longer than ${num(x)} ${unit}?` : `In a gas the mean free path is ${l} ${l > 50 ? "nm" : "mm"}. What percent of the molecules fly farther than ${num(x)} ${l > 50 ? "nm" : "mm"} without a hit?`,
        right: { value: share, why: `That is ${k === 1 ? "just" : `${k} times`} the average, and e^(−${k}) = ${num(share / 100)}.` },
        wrong: [
          { value: 100 - share, why: "That is the share that has been hit by then. The question is about those still free.", mistake: "stopped-early", work: [`100 − ${num(share)} = ${num(100 - share)}`] },
          ...(lin > 1 ? [{ value: lin, why: "You let the same number be hit in every equal stretch. But only those that are left can be hit.", mistake: "same-amount", work: [`${k} × 63.2 = ${num(63.2 * k)}`, `100 − ${num(63.2 * k)} = ${num(lin)}`] }] : []),
          { value: 100 * 0.5 ** k, why: "You took the average for the point where half of them are gone. But a few very long flights pull the average up. After one average only 37 percent are left, and not 50.", mistake: "equal-flights", work: [k === 1 ? "Half of them get beyond the average" : `One half for each average: 0.5^${k} = ${num(0.5 ** k)}`] },
          ...(k !== 1 ? [{ value: 36.8, why: `That is the share after just one ${time ? "τ" : "mean free path"}. Here it is ${k} times that.`, mistake: "stopped-early", work: ["e⁻¹ = 0.368"] }] : []),
        ],
        typed: { unit: "%", hint: `How many times the average is that? The share is e to minus this number.` },
        solution: [`${num(x)} / ${num(time ? tau : l)} = ${k}, so it is ${k === 1 ? "just" : `${k} times`} the average.`, `The share still free is e^(−${k}) = ${num(share / 100)}, or ${num(share)} percent.`],
        sense: k < 1 ? "After a short stretch most of them are still flying." : "Fewer than half reach even the average, because a few very long flights pull it up.",
        proof: () => 100 * survive(k),
      };
    }
    if (level === 2) {
      if (r.chance(0.5)) {
        const p = r.pick([90, 80, 70, 60, 50, 40, 30]), m = r.pick([2, 3, 4, 5]), sent = r.pick([100, 1000, 5000, 10000]), through = sent * (p / 100) ** m, flat = sent * (1 - m * (1 - p / 100));
        const [what, slab] = r.pick([["atoms", "a chamber with a thin gas"], ["neutrons", "a plate of steel"], ["electrons", "a thin foil"], ["X-ray lumps", "a layer of tissue"]] as const);
        if (through < 3) return null;
        return {
          question: `Of a beam of ${what} ${p} percent get through ${slab} without a hit. Now ${m} of the same kind stand one behind the other, and ${num(sent)} ${what} are sent in. How many come out without a hit, on average?`,
          right: { value: through, why: `Each one lets ${p} percent of what reaches it pass: ${num(sent)} × ${p / 100}${raised(m)} = ${num(through)}.` },
          wrong: [
            ...(flat > 0.5 ? [{ value: flat, why: `You let each one take out ${num((sent * (100 - p)) / 100)}. The later ones get fewer to begin with, so they take out fewer.`, mistake: "same-amount", work: [`${m} × ${num((sent * (100 - p)) / 100)} = ${num((m * sent * (100 - p)) / 100)}`, `${num(sent)} − ${num((m * sent * (100 - p)) / 100)} = ${num(flat)}`] }] : []),
            { value: (sent * p) / 100, why: "Those are the ones behind the first. The next one takes its share of them as well.", mistake: "stopped-early", work: [`${num(sent)} × ${p / 100} = ${num((sent * p) / 100)}`] },
            { value: (sent * p) / 100 / m, why: `You divided by ${m}. Each one takes the same share of what is left, so the shares multiply.`, mistake: "same-amount", work: [`${num((sent * p) / 100)} / ${m} = ${num((sent * p) / 100 / m)}`] },
            { value: sent - through, why: "Those are the ones that were hit on the way.", mistake: "stopped-early", work: [`${num(sent)} − ${num(through)} = ${num(sent - through)}`] },
          ],
          typed: { unit: what, hint: "What does the second one do with those that come out of the first?" },
          solution: [`The first lets ${p} percent through: ${num((sent * p) / 100)}.`, `Those have no advantage and no handicap. The next one again lets ${p} percent of them through.`, `After ${m} of them: ${num(sent)} × ${Array(m).fill(num(p / 100)).join(" × ")} = ${num(through)}.`],
          sense: "The number gets small quickly, but it never gets to zero. In thick walls a few always come through.",
          proof: () => { let left = sent; for (let i = 0; i < m; i++) left -= (left * (100 - p)) / 100; return left; },
        };
      }
      const l = r.pick([4, 5, 7, 8, 10, 12, 15, 20, 25, 30]), k = r.pick([0.2, 0.3, 0.4, 0.6, 0.8, 1.2, 1.4, 1.6]), x = round(l * k, 4), sent = r.pick([1000, 2000, 5000, 10000, 100000]), out = sent * Math.exp(-k), gas = r.pick(["nitrogen", "argon", "helium", "air"]);
      return {
        question: `In a chamber with very thin ${gas} a molecule flies ${l} cm between two hits, on average. A beam of ${num(sent)} molecules is sent ${num(x)} cm through it. How many arrive without a hit?`,
        right: { value: out, why: `${num(x)} cm are ${k} mean free paths, and ${num(sent)} × e^(−${k}) = ${num(out)}.` },
        wrong: [
          ...(k < 1 ? [{ value: sent * (1 - k), why: "You took the loss of the first bit for the whole way. As the beam gets thinner, fewer are hit in each stretch.", mistake: "same-amount", work: [`${num(x)} / ${l} = ${k}`, `${num(sent)} × (1 − ${k}) = ${num(sent * (1 - k))}`] }] : [{ value: 0, why: "The way is longer than the mean free path, so you let all of them be hit. But l is only an average, and a good part flies farther.", mistake: "same-amount", work: [`${num(x)} cm is more than ${l} cm, so none is left`] }]),
          { value: sent - out, why: "Those are the ones that were hit on the way.", mistake: "stopped-early", work: [`${num(sent)} − ${num(out)} = ${num(sent - out)}`] },
          { value: sent * Math.exp(-1 / k), why: `You divided ${l} by ${num(x)}. A longer way must let fewer through, so the way belongs on top.`, mistake: "upside-down", work: [`${l} / ${num(x)} = ${num(1 / k)}`, `${num(sent)} × e^(−${num(1 / k)}) = ${num(sent * Math.exp(-1 / k))}`] },
        ],
        typed: { unit: "molecules", hint: "How many mean free paths long is the way?" },
        solution: [`The way is ${num(x)} / ${l} = ${k} mean free paths long.`, "In every thin slice the same share of the beam is lost. So what is left is e to minus the number of mean free paths.", `${num(sent)} × e^(−${k}) = ${num(sent)} × ${num(Math.exp(-k))} = ${num(out)}.`],
        sense: "Count those that come out, and you can work backward to the mean free path. That is how it is measured.",
        proof: () => sent * survive(k),
      };
    }
    if (r.chance(0.55)) {
      const [beam, target, n, sigma, power, low, high] = r.pick([["Helium atoms", "nitrogen gas", 2.4e20, 3.5, -19, 0.5, 4], ["Hydrogen molecules", "a thin gas of argon", 1.2e20, 3, -19, 1, 8], ["Fast neutrons", "lead", 3.3e28, 5.5, -28, 2, 15], ["Fast neutrons", "iron", 8.5e28, 3, -28, 1, 10], ["Fast neutrons", "graphite", 1.1e29, 2, -28, 1, 12]] as const);
      const x = r.int(low * 2, high * 2) / 2, share = round(100 * Math.exp((-n * sigma * r.pick([0.8, 0.9, 1, 1.1, 1.2]) * 10 ** power * x) / 100), 2), k = -Math.log(share / 100), value = k / ((n * x) / 100) / 10 ** power;
      if (share > 90 || share < 3) return null;
      return {
        question: `${beam} are sent through ${num(x)} cm of ${target}, and ${num(share)} percent of them come through without a hit. The target holds ${num(n)} ${target === "lead" || target === "iron" || target === "graphite" ? "nuclei" : "molecules"} in a cubic meter. How large is the collision cross-section, in units of 10${raised(power)} m²?`,
        right: { value, why: `n σ x = −ln ${num(share / 100)} = ${num(k)}. So σ = ${num(k)} / (${num(n)} × ${num(x / 100)}) = ${num(value * 10 ** power)} m².` },
        wrong: [
          { value: (1 - share / 100) / ((n * x) / 100) / 10 ** power, why: `You took the ${num(100 - share)} percent that were hit for n σ x. That is right only for a very thin layer, in which hardly any are hit.`, mistake: "same-amount", work: [`${num(1 - share / 100)} / (${num(n)} × ${num(x / 100)})`] },
          { value: value / 100, why: "You left the thickness in centimeters. With a number for each cubic meter it has to be in meters.", mistake: "units-lost", work: [`${num(k)} / (${num(n)} × ${num(x)})`] },
          { value: -Math.log10(share / 100) / ((n * x) / 100) / 10 ** power, why: "You counted in powers of ten. The share falls in powers of e, and one power of ten is 2.3 of those. So take ln.", mistake: "stopped-early", work: [`−log ${num(share / 100)} = ${num(-Math.log10(share / 100))}`] },
        ],
        typed: { unit: `× 10${raised(power)} m²`, hint: "The share that comes through is e^(−x/l), and 1/l is n σ. Take ln of the share." },
        solution: [
          `The share that comes through is e^(−x/l) = ${num(share / 100)}. So x/l = −ln ${num(share / 100)} = ${num(k)}.`,
          `The mean free path is l = ${num(x)} cm / ${num(k)} = ${num(x / k)} cm, which is ${num(x / k / 100)} m.`,
          `And l = 1/(n σ), so σ = 1/(n l) = 1 / (${num(n)} × ${num(x / k / 100)}) = ${num(value * 10 ** power)} m².`,
        ],
        sense: power < -20 ? "A nucleus of that area is about ten thousand times narrower than an atom. Nobody can see it, but a beam can measure it." : "The root of this is about half a nanometer or a little more, which is the size of two molecules side by side.",
        proof: () => solve((s) => survive(((n * x) / 100) * s * 10 ** power, 1000) - share / 100, 0.01, 40),
      };
    }
    const l = r.pick([70, 68, 100, 180, 120]), p = r.pick([4, 6, 8, 10]), c = r.pick([1, 2, 5]), N = c * 10 ** p, way = Math.sqrt(2 * N) * l * 1e-6, gas = l > 150 ? "helium" : l === 120 ? "hydrogen" : l === 100 ? "air on a high mountain" : "air";
    return {
      question: `In ${gas} the mean free path is ${l} nm. A molecule has made ${num(N)} flights, each in any direction at all. Some were short, some long. How far from its start is it typically, in millimeters? Take the root of the average square, in space.`,
      right: { value: way, why: `The average square of a flight is 2 l². After ${num(N)} flights the square of the distance is ${num(N)} × 2 l², and its root is ${root(2 * N)} × ${l} nm = ${num(way)} mm.` },
      wrong: [
        { value: way / Math.SQRT2, why: "You gave every flight the same length. But the long ones count for more in the square, and they double it.", mistake: "equal-flights", work: [`${root(N)} × ${l} nm = ${num(way / Math.SQRT2)} mm`] },
        { value: N * l * 1e-6, why: "That is the length of the whole crooked path. Most of it cancels, because each flight goes another way.", mistake: "straight-flight", work: [`${num(N)} × ${l} nm = ${num(N * l * 1e-6)} mm`] },
        { value: 2 * N * (l * 1e-6) ** 2, why: "That is the square of the distance, in square millimeters. Take the root.", mistake: "stopped-early", work: [`2 × ${num(N)} × (${l} nm)²`] },
        { value: way / 1000, why: "The answer is in meters now. The question asks for millimeters.", mistake: "units-lost", work: [`${num(way / 1000)} m`] },
      ],
      typed: { unit: "mm", hint: "In a random walk the squares add up. And the average square of a flight is larger than l²." },
      solution: [
        "Each flight goes in any direction, so on average it adds its square to the square of the distance.",
        "The flights have different lengths. The average of their squares is 2 l², and not l².",
        `After ${num(N)} flights the square is 2 × ${num(N)} × l², so the distance is ${root(2 * N)} × l = ${num(Math.sqrt(2 * N))} × ${l} nm.`,
        `That is ${num(Math.sqrt(2 * N) * l)} nm, or ${num(way)} mm.`,
      ],
      sense: `The whole path is ${num(N * l * 1e-9)} m long, and that is all that is left of it.`,
      // Another way: take the share of flights that end in each thin strip, and add up their squares.
      proof: () => Math.sqrt(N * area((x) => x * x * (Math.exp(-(x - 0.0005) / l) - Math.exp(-(x + 0.0005) / l)) * 1000, 0, 40 * l, 20000)) * 1e-6,
    };
  },
};

/** Gases with the width of a molecule in nm and its average speed at 300 K in m/s. */
const GASES = [["helium", 0.22, 1260], ["neon", 0.26, 560], ["hydrogen", 0.27, 1780], ["argon", 0.36, 400], ["air", 0.37, 470], ["methane", 0.41, 630], ["carbon dioxide", 0.46, 380]] as const;

const freePath: Idea = {
  id: "free-path", name: "How far to the next hit",
  spot: "The size of the molecules, how many there are, the pressure or the time between hits is given, and the length of a free flight is asked, or the other way around.",
  teach: [
    "Walk through a dark hall in which chairs stand about at random. How far do you get before you bump into one? That depends on how many chairs there are on each square meter, and on how wide you and a chair are together. Twice as many chairs, half the way. Twice the width, half the way again.",
    "A flying molecule goes through space, and there the target is an area. Its center hits another center as soon as it comes within the width of one molecule, 2 r. So it clears a tube whose end has the area σ = π (2 r)². In a tube of length l there are n σ l centers. The flight ends when that number is about one: l = 1/(n σ).",
    "The others fly about as well, and so the hits come more often, by a factor of √2. For air that leaves about 70 nm, some 200 times the width of a molecule.",
    "Once you have l, you have the time too. Something that flies at speed v needs τ = l/v for it.",
  ],
  see: {
    demo: { plot: "freepath" },
    guess: "The mean free path is 67 nm at first. Take the pressure down to 0.5 and read it off again. Go back to 1 and raise the width of a molecule from 0.3 to 0.6 nm. Does twice the width halve the path as well?",
    saw: "Half the pressure gives 134 nm, twice as far. But from 0.3 to 0.6 nm the path falls from 102 to 26 nm, a quarter. The target is an area, so the width counts squared.",
  },
  plan: [
    "What decides the flight: how many targets, n, and how large each one is, σ.",
    "From a width d make σ = π d². From a radius r it is π (2 r)².",
    "l = 1/(n σ), and shorter by √2 if the others move as fast.",
    "Time and distance belong together: l = v τ.",
    "Check: air at the ground has about 70 nm. A thinner gas has more, in proportion.",
  ],
  say: {
    ask: "In space there is almost no gas, and still astronomers speak of a mean free path. What would it be there?",
    points: ["The path is one divided by the number of targets and their size", "With few atoms in each cubic meter it gets enormous", "Between the stars it is far longer than the distance to the Sun", "The rule is the same as in air"],
    model: "It is the same rule as in a room: one divided by the number of targets in each cubic meter times the area of one. In air there are so many that a molecule gets only 70 billionths of a meter. Between the stars there may be a million atoms in a cubic meter, which is some 25 billion billion times fewer. So the flights are longer by that factor, many times the distance from here to the Sun.",
  },
  step: "How far does it get?",
  before: { lesson: "gases", what: "how pressure comes from flying molecules, and how many there are in each cubic meter" },
  make: (r, level): Made | null => {
    if (level === 1) {
      if (r.chance(0.5)) {
        const [gas, , v] = r.pick(GASES), tau = r.pick([0.1, 0.12, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5, 0.8]), l = v * tau, back = r.chance(0.4);
        if (back) return {
          question: `In a tank of ${gas} a molecule flies ${num(l)} nm between two hits, on average, at a speed of ${num(v)} m/s. How long does one flight last, in billionths of a second?`,
          right: { value: tau, why: `l = v τ, so τ = ${num(l)} × 10⁻⁹ m / ${num(v)} m/s = ${num(tau)} × 10⁻⁹ s.` },
          wrong: [
            { value: v / l, why: "You divided the speed by the way. That is how many flights fit into a billionth of a second.", mistake: "upside-down", work: [`${num(v)} / ${num(l)} = ${num(v / l)}`] },
            { value: tau / 1000, why: "A power of ten was lost between nanometers and billionths of a second. Both are 10⁻⁹, so the numbers divide as they are.", mistake: "units-lost", work: [`${num(tau / 1000)}`] },
            { value: (v * l) / 1000, why: "You multiplied. But a longer way takes more time, and a higher speed takes less.", mistake: "upside-down", work: [`${num(v)} × ${num(l)} = ${num(v * l)}`] },
          ],
          typed: { unit: "× 10⁻⁹ s", hint: "Way = speed × time. A nanometer is 10⁻⁹ m." },
          solution: [`Between two hits the molecule flies straight on, so way = speed × time, l = v τ.`, `τ = l / v = ${num(l)} × 10⁻⁹ / ${num(v)} = ${num(tau)} × 10⁻⁹ s.`],
          sense: `So it is hit ${num(1 / tau)} billion times in a second.`,
          proof: () => { let x = 0, t = 0; const dt = tau / 5000; while (x < l * 1e-9 - 1e-15) { x += v * dt * 1e-9; t += dt; } return t; },
        };
        return {
          question: `In a tank of ${gas} a molecule flies at ${num(v)} m/s and is hit after ${tau} billionths of a second, on average. How far does it get between two hits, in nanometers?`,
          right: { value: l, why: `l = v τ = ${num(v)} × ${tau} × 10⁻⁹ m, which is ${num(l)} nm.` },
          wrong: [
            { value: v / tau, why: "You divided. But the longer it flies, the farther it gets, so multiply.", mistake: "upside-down", work: [`${num(v)} / ${tau} = ${num(v / tau)}`] },
            { value: v, why: `That is how many nanometers it flies in one whole billionth of a second. It is hit after ${tau} of that.`, mistake: "stopped-early", work: [`${num(v)} m/s, so ${num(v)} nm in a billionth of a second`] },
            { value: l / 1000, why: "A power of ten was lost. A billionth of a second times a meter each second gives a billionth of a meter.", mistake: "units-lost", work: [`${num(l / 1000)} nm`] },
          ],
          typed: { unit: "nm", hint: "Way = speed × time. A nanometer is a billionth of a meter." },
          solution: ["Between two hits it flies straight on, so way = speed × time.", `l = ${num(v)} m/s × ${tau} × 10⁻⁹ s = ${num(l)} × 10⁻⁹ m, which is ${num(l)} nm.`],
          sense: "For comparison: in ordinary air it is about 70 nm. A thinner gas gives longer flights.",
          proof: () => { let x = 0; for (let i = 0; i < 5000; i++) x += (v * tau) / 5000; return x; },
        };
      }
      const n = r.pick([1, 1.2, 1.5, 2, 2.5, 3, 4, 5]), p = r.int(20, 25), s = r.pick([2, 2.5, 3, 4, 5]), l = 1 / (n * 10 ** p * s * 1e-19), [unit, size] = l < 1e-6 ? ["nm", 1e-9] : l < 1e-3 ? ["micrometers", 1e-6] : ["mm", 1e-3], value = l / size;
      return {
        question: `A gas has ${num(n * 10 ** p)} molecules in each cubic meter, and the collision cross-section is ${s} × 10⁻¹⁹ m². What is the mean free path by the simple formula, in ${unit}?${unit === "micrometers" ? " A micrometer is 10⁻⁶ m." : unit === "nm" ? " 1 nm is 10⁻⁹ m." : ""}`,
        right: { value, why: `n σ = ${num(n * s * 10 ** (p - 19))} per meter, and one divided by this is ${num(l)} m, or ${num(value)} ${unit}.` },
        wrong: [
          { value: n * s * 10 ** (p - 19), why: "That is n σ, the number of hits on each meter of the way. The length of one flight is one divided by it.", mistake: "upside-down", work: [`${num(n * 10 ** p)} × ${s} × 10⁻¹⁹ = ${num(n * s * 10 ** (p - 19))}`] },
          { value: value * 1000, why: `You are off by a factor of a thousand. Turn meters into ${unit} once more: 1 m is ${num(1 / size)} ${unit}.`, mistake: "units-lost", work: [`${num(l)} m = ${num(value * 1000)} ${unit}`] },
        ],
        typed: { unit, hint: "The flight ends when the tube it has cleared holds one target: n σ l = 1." },
        solution: ["The flying molecule clears a tube with the end σ. A length l of it holds n σ l molecules.", `The flight ends when that is about one, so l = 1/(n σ) = 1 / (${num(n * 10 ** p)} × ${s} × 10⁻¹⁹) = ${num(l)} m.`, `That is ${num(value)} ${unit}.`],
        sense: "Air at the ground gives 100 nm by this formula. The fewer molecules, the longer the way.",
        proof: () => meanFlight(n * s * 10 ** (p - 19)) / size,
      };
    }
    if (level === 2) {
      if (r.chance(0.5)) {
        const [gas, d] = r.pick(GASES), atm = r.pick([0.01, 0.02, 0.05, 0.1, 0.2, 0.5, 1, 2, 5]), n = 2.45e25 * atm, area1 = Math.PI * d * d * 1e-18, l = 1 / (Math.SQRT2 * n * area1), value = l * 1e9;
        return {
          question: `A molecule of ${gas} is about ${d} nm wide. In a tank at 300 K there are ${num(n)} of them in each cubic meter. How far does one fly between two hits, in nanometers? Count that the others fly about too, which makes hits √2 times as frequent.`,
          right: { value, why: `σ = π × (${d} × 10⁻⁹)² = ${num(area1)} m². Then l = 1/(√2 n σ) = ${num(l)} m, or ${num(value)} nm.` },
          wrong: [
            { value: value * 4, why: "You took the area of one molecule, π r². But two centers hit when they come within a full width, so the target has the radius 2 r.", mistake: "own-size", work: [`π × (${num(d / 2)} × 10⁻⁹)² = ${num(area1 / 4)} m²`, `l = ${num(value * 4)} nm`] },
            { value: value * Math.SQRT2, why: "That would hold if the others stood still. They move, and that makes hits more frequent by √2.", mistake: "stopped-early", work: [`1 / (${num(n)} × ${num(area1)}) = ${num(l * Math.SQRT2)} m`] },
            { value: value / 1000, why: "A power of ten was lost on the way to nanometers. 1 m is 10⁹ nm.", mistake: "units-lost", work: [`${num(value / 1000)} nm`] },
          ],
          typed: { unit: "nm", hint: "First the target: a circle with the radius of a full width. Then one divided by √2 n σ." },
          solution: [`Two centers hit when they come within one width, ${d} nm. So the target is σ = π × (${d} × 10⁻⁹)² = ${num(area1)} m².`, `n σ = ${num(n)} × ${num(area1)} = ${num(n * area1)} for each meter.`, `The others move too: √2 × ${num(n * area1)} = ${num(Math.SQRT2 * n * area1)} hits on each meter.`, `l = 1 / ${par(Math.SQRT2 * n * area1)} = ${num(l)} m = ${num(value)} nm.`],
          sense: `That is ${num(value / d, 2)} times the width of a molecule. A gas is mostly empty.`,
          proof: () => meanFlight(Math.SQRT2 * n * area1) * 1e9,
        };
      }
      const f = r.pick([2, 3, 4, 5, 10]), thin = r.chance(0.5), g = r.pick([1.5, 2, 3, 0.5]), dens = thin ? 1 / f : f, value = 1 / (dens * g * g), wide = g < 1 ? "half as wide" : g === 2 ? "twice as wide" : `${g} times as wide`;
      if (Math.abs(value - 1) < 0.08) return null;
      return {
        question: `One gas is replaced by another whose molecules are ${wide}. ${thin ? `There are only ${f === 2 ? "half" : `1/${f}`} as many of them in each cubic meter.` : `There are ${times(f)} as many of them in each cubic meter.`} How many times as long is the mean free path now?`,
        right: { value, why: `The target is ${num(g)}² = ${num(g * g)} times as large, and there are ${thin ? `only 1/${f}` : times(f)} as many. l = 1/(n σ) becomes ${num(value)} times as long.` },
        wrong: [
          { value: 1 / (dens * g), why: "You took the width itself. The target is an area, so the width counts squared.", mistake: "lost-square", work: [thin ? `${f} / ${num(g)} = ${num(f / g)}` : `1 / (${f} × ${num(g)}) = ${num(1 / (f * g))}`] },
          { value: dens * g * g, why: "Turn it over. More targets or larger ones make the flight shorter.", mistake: "upside-down", work: [`${thin ? `1/${f}` : f} × ${num(g * g)} = ${num(dens * g * g)}`] },
          { value: 1 / dens, why: "That is only what the number of molecules does. Their size has changed as well.", mistake: "stopped-early", work: [`${thin ? `1/${f}` : capital(times(f))} as many molecules: ${num(1 / dens)} times the way`] },
          { value: 1 / (g * g), why: "That is only what their size does. Their number has changed as well.", mistake: "stopped-early", work: [`1 / ${num(g * g)} = ${num(1 / (g * g))}`] },
        ],
        typed: { unit: "times", hint: "l = 1/(n σ). How does σ change when the width changes?" },
        solution: [`The target is a circle, so σ goes with the square of the width: ${num(g)}² = ${num(g * g)}.`, `The number n ${thin ? `falls to 1/${f} of what it was` : `becomes ${times(f)} as large`}.`, `So n σ becomes ${num(dens * g * g)} times as large, and l = 1/(n σ) becomes 1 / ${num(dens * g * g)} = ${num(value)} times as long.`],
        sense: value > 1 ? "Longer flights: what makes them longer has won." : "Shorter flights: more or larger targets are in the way.",
        proof: () => meanFlight(1e7 * dens * g * g) / meanFlight(1e7),
      };
    }
    if (r.chance(0.5)) {
      const [thing, L] = r.pick([["a television tube", 0.35], ["a vacuum chamber", 0.8], ["a long steel pipe for an electron beam", 3], ["the ring of a small accelerator", 60], ["a vacuum chamber", 0.25], ["an electron microscope", 1.2], ["a glass bulb", 0.1]] as const), many = r.pick([1, 10, 100]), need = L * many, p = (1e5 * 70e-9) / need;
      return {
        question: `In air at 100,000 Pa the mean free path is 70 nm. ${capital(thing)} is ${L} m long, and the mean free path of the air left in it should be ${many === 1 ? "as long as that" : `${many} times as long as that`}. Down to what pressure must one pump, in Pa, at the same temperature?`,
        right: { value: p, why: `The path must become ${num(need)} m, which is ${num(need / 70e-9)} times 70 nm. So the pressure must fall by this factor, to ${num(p)} Pa.` },
        wrong: [
          { value: p * 1000, why: "You are off by a thousand. 70 nm is 70 × 10⁻⁹ m, or 7 × 10⁻⁸ m.", mistake: "units-lost", work: [`100,000 × 70 × 10⁻⁶ / ${num(need)} = ${num(p * 1000)}`] },
          ...(many > 1 ? [{ value: p * many, why: `That is enough for a path of ${L} m. It should be ${many} times as long.`, mistake: "stopped-early", work: [`100,000 × 7 × 10⁻⁸ / ${L} = ${num(p * many)} Pa`] }] : []),
          { value: 1e5 * Math.sqrt(70e-9 / need), why: "You took a root. But the path goes with one divided by the density, without any square or root.", mistake: "lost-square", work: [`100,000 × √(${num(70e-9 / need)}) = ${num(1e5 * Math.sqrt(70e-9 / need))} Pa`] },
          { value: need / 70e-9, why: "That is how many times lower the pressure must be. The question asks for the pressure itself.", mistake: "stopped-early", work: [`${num(need)} / (7 × 10⁻⁸) = ${num(need / 70e-9)}`] },
        ],
        typed: { unit: "Pa", hint: "Half the pressure gives twice the path. How many times longer must the path be?" },
        solution: [`The path should be ${many === 1 ? "" : `${many} × ${L} = `}${num(need)} m.`, `That is ${num(need)} / (7 × 10⁻⁸) = ${num(need / 70e-9)} times as long as in ordinary air.`, "The path goes as one divided by the density, and at one temperature the density goes with the pressure.", `So the pressure must be 100,000 / ${par(need / 70e-9)} = ${num(p)} Pa.`],
        sense: "In such a vacuum a molecule hits the walls far more often than another molecule.",
        proof: () => solve((q) => Math.log(meanFlight((q / 1e5) / 70e-9)) - Math.log(need), p / 7, p * 5),
      };
    }
    const [place, n, v] = r.pick([["a cloud between the stars", 1e7, 1300], ["a thin cloud between the stars", 1e6, 1500], ["a cold cloud in which stars are born", 1e10, 300], ["the gas between two arms of a galaxy", 2e5, 2000], ["the outermost air of the Earth, 600 km up", 1e13, 2500], ["the air 300 km up, where satellites fly", 1e15, 1000]] as const), s = r.pick([1, 2, 3, 4]), l = 1 / (n * s * 1e-19), t = l / v;
    const [unit, size] = t > 3e7 ? ["years", 31557600] : t > 86400 ? ["days", 86400] : t > 3600 ? ["hours", 3600] : t > 60 ? ["minutes", 60] : ["seconds", 1], value = t / size;
    return {
      question: `In ${place} there are only about ${num(n)} atoms in a cubic meter. They fly at ${num(v)} m/s, and the target of each is ${s} × 10⁻¹⁹ m². How long does an atom fly between two hits, on average, in ${unit}? Use the simple formula.`,
      right: { value, why: `l = 1/(n σ) = ${num(l)} m, and at ${num(v)} m/s that takes ${num(t)} s, or ${num(value)} ${unit}.` },
      wrong: [
        { value: l, why: "That is the length of the flight in meters. Divide by the speed to get the time.", mistake: "stopped-early", work: [`1 / (${num(n)} × ${s} × 10⁻¹⁹) = ${num(l)}`] },
        ...(size > 1 ? [{ value: t, why: `That is the time in seconds. The question asks for ${unit}.`, mistake: "stopped-early", work: [`${num(l)} / ${num(v)} = ${num(t)}`] }] : []),
        { value: (l * v) / size, why: "You multiplied by the speed. A faster atom needs less time, so divide.", mistake: "upside-down", work: [`${num(l)} × ${num(v)} = ${num(l * v)}`] },
      ],
      typed: { unit, hint: "First how far it gets, 1/(n σ). Then how long that takes." },
      solution: [`One target takes ${s} × 10⁻¹⁹ m². So l = 1 / (${num(n)} × ${s} × 10⁻¹⁹) = ${num(l)} m.`, `At ${num(v)} m/s that takes ${num(l)} / ${num(v)} = ${num(t)} s.`, ...(size > 1 ? [`Divide by ${num(size)} seconds: ${num(value)} ${unit}.`] : []), "The rule is the same as in a room. Only n is so much smaller."],
      sense: l > 1.5e11 ? `The way is ${num(l / 1.496e11, 2)} times the distance from the Earth to the Sun.` : "In the air around us the same takes a tenth of a billionth of a second.",
      proof: () => meanFlight(n * s * 1e-19) / v / size,
    };
  },
};

const drift: Idea = {
  id: "drift", name: "A steady pull gives a steady speed",
  spot: "Ions or electrons are pulled by a field while they keep being hit. The drift speed, the current or the resistance is asked.",
  teach: [
    "Roll a ball down a board full of nails. Between two nails it gains speed, and at each nail it loses its way. So over the whole board it does not get faster and faster. It moves down at a steady pace. Tilt the board twice as much, and the pace is twice as high.",
    "An ion does the same. Between hits it gains F/m of speed each second. A hit sends it off in any direction, and what it had gained is gone on average. It gets to keep it for a time τ, so the drift is v = F τ/m. No half belongs there: at a typical moment you find the ion inside one of the longer flights.",
    "This drift is small. The ion rushes to and fro at hundreds of meters a second, and on top of it goes a few meters a second along the field, like a swarm of gnats in a light breeze.",
    "Many such ions make a current: how many there are, times how fast they drift, times the charge of each. The voltage gives the force, the force gives the drift, and so the current goes with the voltage. That is Ohm's law. And fewer hits mean more drift. In a thinner gas the same ions carry more.",
  ],
  see: {
    demo: { plot: "driftsaw" },
    guess: "The field gives this ion 34 m/s of speed in each billionth of a second, and the average time between hits is 0.15 of that. So it gains about 5 m/s in one τ. Where will the average line lie: at 5, or at half of it?",
    saw: "At 5.2 m/s, and not at half. The long flights fill most of the time, and in them the speed climbs far above 5. Double τ, and the drift doubles as well.",
  },
  plan: [
    "What is the force on one ion? In a field it is q V/b.",
    "The drift speed is F τ/m, or μ F with μ = τ/m.",
    "The current is the number in each cubic meter × area × charge × drift speed.",
    "Has the gas changed? A thinner gas makes τ longer in proportion.",
    "Check: the drift should be small beside the random speed.",
  ],
  say: {
    ask: "Newton says that a steady force gives a steady acceleration. Why do the charges in a gas or a wire move at a steady speed?",
    points: ["Between two hits they do speed up, just as Newton says", "Every hit sends them off in any direction, so the gain is lost", "So they can only use the pull for about one τ", "On average this is a steady drift that goes with the force"],
    model: "Newton is right for each single flight. Between two hits a charge really speeds up. But then it hits something and flies off in any direction at all, and what it had gained is lost on average. So it starts again from zero, over and over. What is left is a small steady drift. If I pull twice as hard, it gains twice as much in each flight, and the drift is twice as fast.",
  },
  step: "Give it a steady pull",
  before: { lesson: "newtons-laws", what: "how a force changes the velocity, F = m a" },
  make: (r, level): Made | null => {
    /** The speed gained since the last hit, averaged over all moments: flights by chance, each counted for as long as it lasts. */
    const drifting = (gain: number, tau: number) => area((t) => gain * t * (Math.exp(-t / tau) / tau), 0, 30 * tau, 1500);
    if (level === 1) {
      if (r.chance(0.5)) {
        const g = r.pick([10, 15, 20, 25, 30, 40, 50, 60]), tau = r.pick([0.05, 0.1, 0.12, 0.15, 0.2, 0.25, 0.3]), v = g * tau, long = r.pick([2, 3, 5]);
        return {
          question: `A field gives an ion in a gas ${g} m/s of extra speed in every billionth of a second, as long as nothing hits it. It is hit after ${tau} billionths of a second, on average, and then starts anew. The field has been on for ${long} billionths of a second. What is its drift speed?`,
          right: { value: v, why: `At a typical moment the last hit was ${tau} billionths of a second ago, so it has gained ${g} × ${tau} = ${num(v)} m/s.` },
          wrong: [
            { value: v / 2, why: "With equally long flights the average would be half of the gain. But the flights differ, and you find the ion mostly in the long ones.", mistake: "equal-flights", work: [`½ × ${g} × ${tau} = ${num(v / 2)}`] },
            { value: g * long, why: `That is how fast it would be after ${long} billionths of a second without any hits. But every hit takes away what it had gained.`, mistake: "keeps-gaining", work: [`${g} × ${long} = ${g * long}`] },
            { value: g, why: "That is what it would gain in a whole billionth of a second. It is hit long before that.", mistake: "keeps-gaining", work: [`${g} m/s`] },
            { value: g / tau, why: "You divided. But a longer time between hits must give more speed.", mistake: "upside-down", work: [`${g} / ${tau} = ${num(g / tau)}`] },
          ],
          typed: { unit: "m/s", hint: "How long does the ion get to keep what it gains?" },
          solution: ["Between hits the speed along the field grows evenly. A hit sends the ion off in any direction, so the gain is lost on average.", `At a typical moment the time since the last hit is τ = ${tau} billionths of a second, because the hits come by chance.`, `So the drift speed is ${g} × ${tau} = ${num(v)} m/s.`],
          sense: "It rushes about at hundreds of meters a second. The drift is a small shift on top of that.",
          proof: () => drifting(g, tau),
        };
      }
      const what = r.pick([["an ion", "in a flame", "mm/s"], ["a charged speck of dust", "in air", "mm/s"], ["a protein with a charge", "in water", "micrometers per second"], ["a sodium ion", "in water", "micrometers per second"], ["an ion", "in the upper air", "m/s"]] as const), pace = what[2], v = r.pick([2, 3, 4, 5, 6, 8, 12]), f = r.pick([2, 3, 4, 5, 10]), more = r.chance(0.7), value = more ? v * f : v / f;
      return {
        question: `Under a steady pull ${what[0]} ${what[1]} drifts at ${v} ${pace}. The pull is ${more ? `made ${times(f)} as strong` : `weakened to 1/${f}`}. How fast does it drift now?`,
        right: { value, why: `v = μ F, so the drift goes with the force: ${v} ${more ? "×" : "/"} ${f} = ${num(value)} ${pace}.` },
        wrong: [
          { value: more ? v * f * f : v / (f * f), why: "You let the force count twice. In v = μ F it stands only once, without a square.", mistake: "lost-square", work: [`${v} ${more ? "×" : "/"} ${f}² = ${num(more ? v * f * f : v / (f * f))}`] },
          { value: v, why: "The hits set the pace, that is true. But between hits it gains speed in proportion to the pull.", mistake: "first-suspect", work: [`Still ${v} ${pace}`] },
          { value: more ? v / f : v * f, why: more ? "A stronger pull makes it faster and not slower." : "A weaker pull makes it slower and not faster.", mistake: "upside-down", work: [`${v} ${more ? "/" : "×"} ${f} = ${num(more ? v / f : v * f)}`] },
          { value: v * Math.sqrt(more ? f : 1 / f), why: "A root belongs to the energy of something that falls freely. This one keeps losing its speed.", mistake: "lost-square", work: [`${v} × √${more ? f : `(1/${f})`} = ${num(v * Math.sqrt(more ? f : 1 / f))}`] },
        ],
        typed: { unit: pace, hint: "Force gives speed here, not acceleration: v = μ F." },
        solution: ["It is hit so often that it only keeps what it gains in a time τ. So v = F τ/m, which is μ F.", `${more ? `${capital(times(f))} the force gives ${times(f)} the drift` : `1/${f} of the force gives 1/${f} of the drift`}: ${num(value)} ${pace}.`],
        sense: "A ball that you drag through honey behaves like that too: twice the pull, twice the speed.",
        proof: () => v * (drifting(more ? f : 1 / f, 1) / drifting(1, 1)),
      };
    }
    if (level === 2) {
      if (r.chance(0.5)) {
        const m = r.pick([[3.3e-27, "hydrogen molecule"], [6.6e-27, "helium atom"], [3e-26, "water molecule"], [4.65e-26, "nitrogen molecule"], [5.3e-26, "oxygen molecule"], [6.6e-26, "argon atom"], [7.3e-26, "carbon dioxide molecule"]] as const), V = r.pick([100, 200, 300, 500, 800, 1000]), b = r.pick([1, 2, 3, 4, 5, 8, 10]), tau = r.pick([0.1, 0.15, 0.2, 0.3, 0.5]), E = (V / b) * 100, F = Q * E, v = (F * tau * 1e-9) / m[0];
        if (v > 60 || v < 0.3) return null;
        return {
          question: `Two metal plates in a gas are ${b} cm apart, with ${num(V)} volts between them. ${capital(an(m[1]))} that has lost one electron, with a mass of ${num(m[0])} kg, is hit after ${tau} × 10⁻⁹ s on average, and then starts anew. How fast does it drift? The charge is 1.602 × 10⁻¹⁹ C.`,
          right: { value: v, why: `The field is ${num(V)} V / ${num(b / 100)} m = ${num(E)} V/m, the force ${num(F)} N, and F τ/m = ${num(v)} m/s.` },
          wrong: [
            { value: v / 2, why: "The half would be right if all flights were equally long. They come by chance, and the long ones make up for it.", mistake: "equal-flights", work: [`½ × F τ/m = ${num(v / 2)} m/s`] },
            { value: v / 100, why: "You left the distance in centimeters. The field is volts for each meter.", mistake: "units-lost", work: [`${num(V)} / ${b} = ${num(V / b)}`] },
            { value: v * (b / 100), why: `You took the ${num(V)} volts for the field. They are spread over ${b} cm, so divide by the distance.`, mistake: "stopped-early", work: [`F = 1.602 × 10⁻¹⁹ × ${num(V)} = ${num(Q * V)} N`] },
            { value: Math.sqrt((2 * Q * V) / m[0]), why: "That is how fast it would get by falling through all the voltage without a single hit. It is hit many thousands of times on the way.", mistake: "keeps-gaining", work: [`√(2 q V/m) = ${num(Math.sqrt((2 * Q * V) / m[0]))} m/s`] },
          ],
          typed: { unit: "m/s", hint: "Field first, V/b in volts per meter. Then the force, and then F τ/m." },
          solution: [`The field is ${num(V)} V over ${num(b / 100)} m: ${num(E)} V/m.`, `The force on the charge is 1.602 × 10⁻¹⁹ × ${num(E)} = ${num(F)} N.`, `The ion gains F/m = ${num(F / m[0])} m/s each second and keeps it for a time τ.`, `So v = ${num(F / m[0])} × ${tau} × 10⁻⁹ = ${num(v)} m/s.`],
          sense: "Its random speed is several hundred meters a second. The drift is far smaller.",
          proof: () => drifting(F / m[0], tau * 1e-9),
        };
      }
      const g = r.pick([1, 2, 4, 5, 10]), V = r.pick([1, 2, 3, 0.5]), b = r.pick([1, 2, 3, 0.5]), ions = r.pick([1, 1, 2, 3, 0.5]), value = (g * V * ions) / b, I = r.pick([2, 3, 4, 6, 8]);
      if ([g, V, b, ions].filter((c) => c !== 1).length < 2 || Math.abs(value - 1) < 0.1) return null;
      const part = (c: number) => (c === 0.5 ? "half" : times(c));
      const list = [...(g > 1 ? [`all but 1/${g} of the ordinary gas is pumped out`] : []), ...(V !== 1 ? [`the voltage is made ${part(V)} as large`] : []), ...(b !== 1 ? [`the plates are set ${part(b)} as far apart`] : []), ...(ions !== 1 ? [`there are ${part(ions)} as many ions in each cubic meter`] : [])];
      const told = list.length > 1 ? `${list.slice(0, -1).join(", ")} and ${list.at(-1)}` : list[0];
      return {
        question: `Between two plates in a gas a current of ${I} microamperes flows, carried by ions. Then several things are changed: ${told}. Nothing else changes. What is the current now, in microamperes?`,
        right: { value: I * value, why: `I = (q² n μ A/b) V. ${g > 1 ? `With 1/${g} of the gas the ions fly ${times(g)} as long, so μ is ${times(g)} as large. ` : ""}In all the current is multiplied by ${num(value)}.` },
        wrong: [
          ...(g > 1 ? [{ value: (I * value) / g / g, why: `You let the thinner gas carry less. The gas molecules carry nothing, they are only in the way of the ions.`, mistake: "carriers-only", work: [`1/${g} of the gas, 1/${g} of the current`] }, { value: (I * value) / g, why: "You left the gas out. With fewer molecules in the way the ions fly longer between hits and drift faster.", mistake: "carriers-only", work: ["The ions are the same, so the gas does not matter"] }] : []),
          ...(b !== 1 ? [{ value: I * value * b * b, why: `The distance belongs below. ${b > 1 ? "Farther apart means a weaker field, and so a weaker pull." : "Closer together means a stronger field, and so a stronger pull."}`, mistake: "upside-down", work: [`× ${num(b)} instead of / ${num(b)}`] }] : []),
          ...(V !== 1 ? [{ value: I * value * V, why: "The voltage counts once. It sets the force, and the force sets the drift.", mistake: "lost-square", work: [`${num(V)}² = ${num(V * V)} for the voltage`] }] : []),
          ...(ions !== 1 ? [{ value: (I * value) / ions, why: "The number of ions has changed as well, and they are what carries the current.", mistake: "stopped-early", work: ["The ions left out"] }] : []),
        ],
        typed: { unit: "µA", hint: "Go through I = (q² n μ A/b) V one letter at a time. What does the gas do to μ = τ/m?" },
        solution: [
          "The current is charge × number of ions × area × drift speed, and the drift goes with the field V/b and with τ.",
          ...(g > 1 ? [`Only 1/${g} of the gas is left, so the ions fly ${times(g)} as long between hits. Factor ${g}.`] : []),
          ...(V !== 1 || b !== 1 ? [V === b ? "Voltage and distance have changed by the same factor, so the field V/b is as before." : `The field V/b becomes ${num(V)} / ${num(b)} = ${num(V / b)} times as large.`] : []),
          ...(ions !== 1 ? [`The number of ions gives a factor of ${num(ions)}.`] : []),
          `Together: ${I} × ${num(value)} = ${num(I * value)} microamperes.`,
        ],
        sense: g > 1 ? "Less gas and more current: that seems odd until one sees that the gas is only in the way." : "The current goes with the voltage, and that is Ohm's law.",
        proof: () => (I * ions * drifting((Q * V) / b, g)) / drifting(Q, 1),
      };
    }
    if (r.chance(0.5)) {
      const V = r.pick([50, 100, 200, 300, 400]), b = r.pick([1, 2, 3, 4, 5]), A = r.pick([4, 10, 20, 25, 50]), n = r.pick([1, 2, 3, 5, 8]) * 10 ** r.int(13, 15), mob = r.pick([1, 1.5, 2, 3]) * 1e15, F = (Q * V) / (b / 100), v = mob * F, I = round(Q * n * (A / 1e4) * v, 3), exact = I / (Q * (A / 1e4) * v), pow = Math.floor(Math.log10(exact)), value = exact / 10 ** pow;
      const amps = I * 1e6;
      if (v > 60 || amps < 0.001 || amps > 1000) return null;
      return {
        question: `Hot gas flows between two plates ${b} cm apart, each ${A} cm² large, with ${V} volts between them. A current of ${num(amps)} microamperes flows. One kind of ion carries it, with one missing electron each, and its mobility is μ = ${num(mob)} m/s for each newton. How many ions are there in a cubic meter, in units of 10${raised(pow)}?`,
        right: { value, why: `The drift speed is μ q V/b = ${num(v)} m/s. So n = I/(q A v) = ${num(exact)}.` },
        wrong: [
          { value: value / 1e4, why: `You left the area in cm². ${A} cm² are only ${num(A / 1e4)} m².`, mistake: "units-lost", work: [`${num(I)} / (1.602 × 10⁻¹⁹ × ${A} × ${num(v)}) = ${num(exact / 1e4)}`] },
          { value: (I / (Q * (A / 1e4) * mob * Q * V)) / 10 ** pow, why: `You took q V for the force. The voltage is spread over the gap, so the force is q V/b.`, mistake: "stopped-early", work: [`F = 1.602 × 10⁻¹⁹ × ${V} = ${num(Q * V)} N`] },
          { value: value * 2, why: "There is no half in the drift speed. The mobility already tells how fast an ion drifts under a force.", mistake: "equal-flights", work: [`v = ½ μ F = ${num(v / 2)} m/s`] },
        ],
        typed: { unit: `× 10${raised(pow)}`, hint: "First the drift speed, μ F. Then ask how many ions pass through the area in one second." },
        solution: [
          `The force on one ion is q V/b = 1.602 × 10⁻¹⁹ × ${V} / ${num(b / 100)} = ${num(F)} N.`,
          `It drifts at v = μ F = ${num(mob)} × ${num(F)} = ${num(v)} m/s.`,
          `In one second all ions within ${num(v)} m of the plate arrive. On ${num(A / 1e4)} m² that is a volume of ${num((A / 1e4) * v)} m³.`,
          `They bring I/q = ${num(I)} / (1.602 × 10⁻¹⁹) = ${num(I / Q)} charges each second.`,
          `So n = ${num(I / Q)} / ${par((A / 1e4) * v)} = ${num(exact)} in a cubic meter.`,
        ],
        sense: `The gas itself holds some 10²⁴ molecules in a cubic meter. So hardly one in ${num(10 ** Math.round(24 - pow))} is an ion, and still one can count them.`,
        proof: () => solve((q) => { let charge = 0; for (let i = 0; i < 1000; i++) charge += Q * q * 10 ** pow * (A / 1e4) * (v / 1000); return charge - I; }, 0.01, 100),
      };
    }
    const m = r.pick([4.65e-26, 5.3e-26, 6.6e-26, 7.3e-26]), tau0 = r.pick([0.15, 0.2, 0.25]), random = r.pick([400, 450, 500]), share = r.pick([5, 10, 20]), thin = r.pick([1, 10, 100]), tau = tau0 * thin, field = ((share / 100) * random * m) / (Q * tau * 1e-9);
    return {
      question: `Ohm's law holds in a gas only while the drift is small beside the random speed. An ion of ${num(m)} kg flies about at ${random} m/s. In ordinary air it is hit after ${tau0} × 10⁻⁹ s on average${thin > 1 ? `, and here only 1/${thin} of the air is left` : ""}. At what field, in volts per meter, does its drift reach ${share} percent of the random speed? The charge is 1.602 × 10⁻¹⁹ C.`,
      right: { value: field, why: `The drift must be ${num((share / 100) * random)} m/s. From v = q E τ/m the field is ${num(field)} V/m${thin > 1 ? `, with a τ ${thin} times as long as in ordinary air` : ""}.` },
      wrong: [
        ...(thin > 1 ? [{ value: field * thin, why: `You used the τ of ordinary air. With 1/${thin} of the molecules the ion flies ${thin} times as long between hits.`, mistake: "carriers-only", work: [`τ = ${tau0} × 10⁻⁹ s`] }, { value: field * thin * thin, why: "In thinner air the ion flies longer, not shorter.", mistake: "upside-down", work: [`τ = ${tau0} / ${thin} × 10⁻⁹ s`] }] : [{ value: field / (share / 100), why: `That is where the drift is as fast as the random motion itself. Only ${share} percent of it is asked for.`, mistake: "stopped-early", work: [`v = ${random} m/s`] }]),
        { value: field * 2, why: "You put a half into the drift speed. For hits by chance there is none.", mistake: "equal-flights", work: ["v = ½ q E τ/m"] },
      ],
      typed: { unit: "V/m", hint: "First the drift speed that is meant. Then turn v = q E τ/m around." },
      solution: [`${share} percent of ${random} m/s is ${num((share / 100) * random)} m/s.`, ...(thin > 1 ? [`With 1/${thin} of the air there are fewer hits, so τ = ${thin} × ${tau0} × 10⁻⁹ = ${num(tau)} × 10⁻⁹ s.`] : ["The drift speed is v = q E τ/m."]), `E = v m/(q τ) = ${num((share / 100) * random)} × ${num(m)} / (1.602 × 10⁻¹⁹ × ${num(tau)} × 10⁻⁹) = ${num(field)} V/m.`, "Well below this field the current goes with the voltage. Well above it the rule breaks down."],
      sense: "Ordinary air breaks into sparks at about 3 million volts per meter. In thin air much less is enough, as neon tubes show.",
      proof: () => solve((e) => drifting((Q * e) / m, tau * 1e-9) - (share / 100) * random, 0, 1e9),
    };
  },
};

const downhill: Idea = {
  id: "flow-downhill", name: "A flow from many to few",
  spot: "There is more of something on one side than on the other, and the question is how strongly it flows, or how large D is.",
  teach: [
    "Two rooms with an open door between them. In one there are 100 children running about at random, in the other 60. Each minute one child in ten happens to run through the door. So 10 go one way and 6 come the other way. On balance 4 go over, though no child wanted to. If you make the rooms 100 and 80, only 2 go over. What counts is the difference.",
    "In a gas there is no door, so take an imaginary wall. Those who cross it from the left had their last hit about one l away on the left, where n is a little higher. Those from the right come from where it is a little lower. The steeper n falls, the larger the difference: J = −D dn/dx. The minus sign says that it flows downhill.",
    "D is l v/3. Longer flights bring the news from farther away, and faster ones bring it more often. The 3 comes from space: most molecules fly at a slant, and of the three directions only one goes across the wall.",
    "Once the flow through a square meter is known, the rest is like water in a pipe: a wider one lets more through, and a longer one makes the slope gentler.",
  ],
  see: {
    demo: { widget: "walk" },
    guess: "Before you start: will this one walker go mostly to one side, or will it stay near its start? Could you tell from its path on which side there are fewer of its kind?",
    saw: "It goes to and fro without any plan, and nothing in its path points to one side. Only when very many start at one place do more of them leave it than come back.",
  },
  plan: [
    "How steep is it? Take the difference of n, divided by the distance.",
    "D times the steepness is the flow through one square meter each second.",
    "Times the area gives the whole flow.",
    "If D is not given, it is l v/3. A thinner gas has a larger l and so a larger D.",
    "Check the direction: from many to few.",
  ],
  say: {
    ask: "How can a smell spread to the other side of a room, if no molecule knows where it is going?",
    points: ["Each molecule goes any way with the same chance", "Where there are more, more start in each direction", "So more cross from the full side than from the empty one", "The flow is the difference between two crowds, not a wish of any molecule"],
    model: "No molecule has to know anything. Each one flies in any direction after each hit. But on the full side there are more of them, so more happen to cross to the empty side than come back from it. The difference is what we call the flow. As soon as both sides are equally full, just as many still cross, but then the two crowds cancel.",
  },
  step: "Spreading without a push",
  before: { lesson: "brownian-motion", what: "the random walk, and how far it gets" },
  make: (r, level): Made | null => {
    /** The flow through a wall when each molecule brings along the n of the place of its last hit, one flight away on its slant. */
    const crossingFlow = (l: number, v: number, steep: number) => area((c) => 0.5 * v * c * (l * c) * steep, -1, 1, 400);
    if (level === 1) {
      if (r.chance(0.5)) {
        const [gas, l0, v] = r.pick([["air", 70, 470], ["helium", 180, 1260], ["hydrogen", 120, 1780], ["argon", 65, 400], ["carbon dioxide", 42, 380], ["neon", 130, 560]] as const), f = r.pick([1, 2, 5, 10, 0.5]), l = l0 * f, value = ((l * 1e-9 * v) / 3) * 1e6;
        return {
          question: `In ${f === 1 ? "" : f < 1 ? "dense " : "thin "}${gas} a molecule flies ${num(l)} nm between two hits, at ${num(v)} m/s. How large is D = l v/3, in square millimeters per second?`,
          right: { value, why: `${num(l)} × 10⁻⁹ × ${num(v)} / 3 = ${num(value * 1e-6)} m²/s, which is ${num(value)} mm²/s.` },
          wrong: [
            { value: value * 3, why: "The 3 is missing. Most molecules fly at a slant, and only one of the three directions of space goes across the wall.", mistake: "stopped-early", work: [`${num(l)} × 10⁻⁹ × ${num(v)} = ${num(value * 3e-6)}`] },
            { value: value / 1000, why: "1 m² is a million mm², and not a thousand. With an area each step in the unit counts twice.", mistake: "units-lost", work: [`${num(value * 1e-6)} m²/s = ${num(value / 1000)}`] },
            { value: value * 1.5, why: "You took half of l v, because half of them fly each way. But the other half brings its news from the other side, and together that is l v again. The 3 comes from the slanted flights.", mistake: "one-stream", work: [`${num(l)} × 10⁻⁹ × ${num(v)} / 2`] },
          ],
          typed: { unit: "mm²/s", hint: "Put in meters and meters per second, and change the unit only at the end." },
          solution: [`l v / 3 = ${num(l)} × 10⁻⁹ m × ${num(v)} m/s / 3 = ${num(value * 1e-6)} m²/s.`, `One square meter is 10⁶ mm², so this is ${num(value)} mm²/s.`],
          sense: "For ordinary air one measures about 20 mm²/s, for light gases more. A rough picture like this one is right within a factor of two or so.",
          proof: () => crossingFlow(l * 1e-9, v, 1) * 1e6,
        };
      }
      const [who, D, where] = r.pick([["Perfume", 0.07, "still air"], ["Water vapor", 0.25, "still air"], ["Oxygen", 0.2, "still air"], ["Carbon dioxide", 0.16, "still air"], ["Alcohol vapor", 0.12, "still air"]] as const), a = r.pick([20, 30, 40, 50, 60, 80, 100]), b = r.pick([0, 5, 10, 15, 20]), L = r.pick([2, 4, 5, 10, 20]);
      if (a - b < 10) return null;
      const value = (D * (a - b)) / L;
      return {
        question: `${who} spreads through ${where} along a pipe. At one place there are ${a} billion of its molecules in each cubic centimeter, and ${L} cm farther on ${b === 0 ? "there are none" : `only ${b} billion`}. In between the number falls evenly. D is ${D} cm² per second. How many billion cross each square centimeter in a second?`,
        right: { value, why: `The number falls by ${a - b} over ${L} cm, which is ${num((a - b) / L)} for each centimeter. Times D that is ${num(value)}.` },
        wrong: [
          { value: D * (a - b), why: `Divide by the ${L} cm. The flow goes with how steep the fall is, and not with the difference alone.`, mistake: "stopped-early", work: [`${D} × ${a - b} = ${num(D * (a - b))}`] },
          ...(b > 0 ? [{ value: (D * a) / L, why: `Some come back from the other side, where there are ${b} billion. Only the difference counts.`, mistake: "one-stream", work: [`${D} × ${a} / ${L} = ${num((D * a) / L)}`] }] : []),
          { value: (a - b) / L, why: "That is the steepness. How strong the flow is depends on D as well.", mistake: "stopped-early", work: [`${a - b} / ${L} = ${num((a - b) / L)}`] },
          { value: (D * L) / (a - b), why: "The steepness is turned over. A longer way makes it gentler, so the distance belongs below.", mistake: "upside-down", work: [`${L} / ${a - b} = ${num(L / (a - b))}`, `${D} × ${num(L / (a - b))} = ${num((D * L) / (a - b))}`] },
        ],
        typed: { unit: "billion", hint: "Flow = D × steepness. How much does the number fall for each centimeter?" },
        solution: [`Over ${L} cm the number falls by ${a} − ${b} = ${a - b} billion for each cubic centimeter. The steepness is ${a - b} / ${L} = ${num((a - b) / L)}.`, `J = D × steepness = ${D} × ${num((a - b) / L)} = ${num(value)} billion through each square centimeter in a second.`],
        sense: "Nobody pushes them over. More of them start on the full side, and that is all.",
        // Another way: the flow downhill and the flow back up, counted one by one from the places of the last hits.
        proof: () => { const v = 45000, l = (3 * D) / v; return crossingFlow(l, v, (a - b) / L); },
      };
    }
    if (level === 2) {
      if (r.chance(0.5)) {
        const kind = r.int(0, 2), f = r.pick([2, 4, 5, 10, 20]), g = r.pick([1.5, 2]), hot = r.pick([[300, 600], [250, 400], [300, 450], [280, 350], [300, 1200]] as const);
        const s = kind === 0 ? { tell: `is pumped out until only 1/${f} of it is left, at the same temperature`, l: f, v: 1 } : kind === 1 ? { tell: `is heated in a closed tank from ${hot[0]} to ${num(hot[1])} K`, l: 1, v: Math.sqrt(hot[1] / hot[0]) } : { tell: `is replaced by another one, with as many molecules in each cubic meter. They fly just as fast, but they are ${g === 2 ? "twice" : "1.5 times"} as wide`, l: 1 / (g * g), v: 1 };
        const value = s.l * s.v;
        const wrong: Made["wrong"] = kind === 0 ? [
          { value: 1 / f, why: "Fewer molecules, that is right. But D says how far each one wanders, and with fewer in the way it wanders farther.", mistake: "carriers-only", work: [`1/${f} of the gas, 1/${f} of the spreading`] },
          { value: 1, why: "The number and the flights cancel for heat. Here only the flights count, because D is about each single molecule.", mistake: "first-suspect", work: [`${f} / ${f} = 1`] },
          { value: Math.sqrt(f), why: "The flights go with the room between the molecules without any root: l = 1/(n σ).", mistake: "lost-square", work: [`√${f} = ${num(Math.sqrt(f))}`] },
        ] : kind === 1 ? [
          { value: hot[1] / hot[0], why: "The energy goes with the temperature. The speed goes with its root, for energy holds v².", mistake: "lost-square", work: [`${num(hot[1])} / ${hot[0]} = ${num(hot[1] / hot[0])}`] },
          { value: 1, why: "The flights are as long as before, that is true. But the molecules are faster.", mistake: "stopped-early", work: ["As many molecules, the same l, the same D"] },
          { value: hot[0] / hot[1], why: "Hot molecules are faster, so they spread faster and not more slowly.", mistake: "upside-down", work: [`${hot[0]} / ${num(hot[1])} = ${num(hot[0] / hot[1])}`] },
        ] : [
          { value: 1 / g, why: "The target is an area, so the width counts squared.", mistake: "lost-square", work: [`1 / ${g} = ${num(1 / g)}`] },
          { value: g * g, why: "Larger molecules are hit more often. So they get less far and spread more slowly.", mistake: "upside-down", work: [`${g}² = ${num(g * g)}`] },
          { value: 1, why: "They are as many and as fast as before. But they are larger, and so their flights are shorter.", mistake: "stopped-early", work: ["The same number, the same speed"] },
        ];
        return {
          question: `A gas ${s.tell}. How many times as large is its D afterward, by D = l v/3?`,
          right: { value, why: kind === 0 ? `With 1/${f} of the molecules in the way the flights are ${times(f)} as long, and v is the same.` : kind === 1 ? `In a closed tank n stays, so l stays. The speed grows by √(${num(hot[1])}/${hot[0]}) = ${num(s.v)}.` : `The target is ${num(g * g)} times as large, so the flights are 1/${num(g * g)} as long.` },
          wrong,
          typed: { unit: "times", hint: "D = l v/3. What happens to l = 1/(n σ), and what to the speed?" },
          solution: kind === 0 ? [`l = 1/(n σ). With n at 1/${f} the flights are ${times(f)} as long.`, "The temperature is the same, so the speed v is too.", `D = l v/3 becomes ${times(f)} as large.`] : kind === 1 ? ["The tank is closed, so there are as many molecules in each cubic meter as before. l = 1/(n σ) stays.", "The average energy ½ m v² goes with the temperature, so v goes with its root.", `√(${num(hot[1])} / ${hot[0]}) = √${num(hot[1] / hot[0])} = ${num(s.v)}, and D grows by the same factor.`] : [`The target is σ = π × width², so it is ${g}² = ${num(g * g)} times as large.`, `l = 1/(n σ) becomes 1/${num(g * g)} = ${num(value)} times as long.`, "The speed is the same, so D changes by the same factor."],
          sense: kind === 0 ? "In a good vacuum a smell crosses a chamber in an instant. Nothing holds it back." : kind === 1 ? "If the hot gas could swell as well, the flights would also get longer, and D would grow still more." : "This is one reason why the heavy, bulky molecules of a perfume spread slowly.",
          proof: () => crossingFlow(meanFlight(1e7 / s.l), 500 * s.v, 1) / crossingFlow(meanFlight(1e7), 500, 1),
        };
      }
      const [who, D, pow] = r.pick([["Perfume", 7e-6, 20], ["Carbon dioxide", 1.6e-5, 23], ["Water vapor", 2.5e-5, 23], ["Oxygen", 2e-5, 24]] as const), a = r.pick([2, 3, 4, 5, 6, 8]), b = r.pick([0, 0.5, 1, 1.5]), L = r.pick([10, 20, 25, 40, 50]), A = r.pick([1, 2, 3, 5, 10, 20]);
      const flow = (D * (A / 1e4) * (a - b) * 10 ** pow) / (L / 100), p = Math.floor(Math.log10(flow)), value = flow / 10 ** p;
      return {
        question: `${who} diffuses through a tube of still air, ${L} cm long and ${A} cm² wide. At one end there are ${a} × 10${raised(pow)} of its molecules in a cubic meter, at the other ${b === 0 ? "none, because a breeze takes them away" : `${b} × 10${raised(pow)}`}. D is ${num(D)} m²/s. After a while the flow is steady. How many molecules come through each second, in units of 10${raised(p)}?`,
        right: { value, why: `J = D × ${num((a - b) * 10 ** pow)} / ${num(L / 100)} = ${num((D * (a - b) * 10 ** pow) / (L / 100))} for each square meter, and on ${num(A / 1e4)} m² that is ${num(flow)}.` },
        wrong: [
          { value: value * 1e4, why: "The area is still in cm². One cm² is 10⁻⁴ m².", mistake: "units-lost", work: [`× ${A} instead of × ${num(A / 1e4)}`] },
          ...(b > 0 ? [{ value: (value * a) / (a - b), why: "Some diffuse back from the other end. The steepness goes with the difference.", mistake: "one-stream", work: [`${a} × 10${raised(pow)} / ${num(L / 100)}`] }] : []),
          { value: value / 100, why: "The length is still in centimeters. The steepness has to be for each meter.", mistake: "units-lost", work: [`/ ${L} instead of / ${num(L / 100)}`] },
          { value: value * (L / 100), why: "You left out how long the tube is. A longer one makes the slope gentler and the flow weaker.", mistake: "stopped-early", work: [`D × area × difference = ${num(flow * (L / 100))}`] },
        ],
        typed: { unit: `× 10${raised(p)}`, hint: "Steepness, times D, times the area. All in meters." },
        solution: [`The number falls by ${num((a - b) * 10 ** pow)} over ${num(L / 100)} m. The steepness is ${num(((a - b) * 10 ** pow) / (L / 100))}.`, `Through each square meter: J = ${num(D)} × ${num(((a - b) * 10 ** pow) / (L / 100))} = ${num((D * (a - b) * 10 ** pow) / (L / 100))} each second.`, `The tube has only ${num(A / 1e4)} m²: ${num(flow)} each second.`],
        sense: "It sounds like a lot, but a gram of such a stuff holds more than 10²¹ molecules. In still air little gets through.",
        proof: () => { const v = 400, l = (3 * D) / v; return (crossingFlow(l, v, ((a - b) * 10 ** pow) / (L / 100)) * (A / 1e4)) / 10 ** p; },
      };
    }
    if (r.chance(0.5)) {
      const [t, n] = r.pick([[10, 3.14e23], [20, 5.78e23], [25, 7.69e23], [30, 1.01e24], [40, 1.71e24]] as const), L = r.pick([2, 3, 4, 5, 6, 8, 10, 15]), h = r.pick([0, 20, 30, 40, 50, 60]), D = 2.5e-5, J = (D * n * (1 - h / 100)) / (L / 100), value = (J / 3.34e28) * 1000 * 86400;
      return {
        question: `Water stands at the bottom of a narrow tube, ${L} cm below the open end. Just above the water its vapor holds ${num(n)} molecules in a cubic meter, as in balance at ${t} °C. The moving air at the open end holds ${h === 0 ? "none" : `${h} percent of that`}. In the tube the air is still, with D = ${num(D)} m²/s. By how many millimeters does the water sink in a day? A cubic meter of water holds 3.34 × 10²⁸ molecules.`,
        right: { value, why: `J = D × ${num(n * (1 - h / 100))} / ${num(L / 100)} = ${num(J)} molecules through each square meter in a second. That is a layer of ${num(value)} mm in a day.` },
        wrong: [
          ...(h > 0 ? [{ value: value / (1 - h / 100), why: `The air outside is not dry. Vapor diffuses back from there, so only the difference of ${100 - h} percent counts.`, mistake: "one-stream", work: [`${num(n)} / ${num(L / 100)}`] }] : []),
          { value: value / 86400, why: "That is the loss in one second. A day has 86,400 of them.", mistake: "stopped-early", work: [`${num(J)} / (3.34 × 10²⁸) × 1,000 = ${num(value / 86400)}`] },
          { value: value / 1000, why: "That is the layer in meters.", mistake: "units-lost", work: [`${num(value / 1000)} m`] },
          { value: value / 100, why: "The length of the tube is still in centimeters.", mistake: "units-lost", work: [`/ ${L} instead of / ${num(L / 100)}`] },
        ],
        typed: { unit: "mm", hint: "First the flow of vapor up the tube, through one square meter. Then ask how thick a layer of water that is." },
        solution: [
          `The vapor falls by ${num(n * (1 - h / 100))} over ${num(L / 100)} m.`,
          `J = ${num(D)} × ${num(n * (1 - h / 100))} / ${num(L / 100)} = ${num(J)} molecules through each square meter in a second.`,
          `That is a layer of ${num(J)} / (3.34 × 10²⁸) = ${num(J / 3.34e28)} m each second.`,
          `In a day of 86,400 seconds it is ${num((J / 3.34e28) * 86400)} m, or ${num(value)} mm.`,
        ],
        sense: "With no air above it the same water would lose more than a millimeter in every second. It is the slow walk through the still air that holds the vapor back.",
        proof: () => { const v = 600, l = (3 * D) / v; return (crossingFlow(l, v, (n * (1 - h / 100)) / (L / 100)) / 3.34e28) * 1000 * 86400; },
      };
    }
    const La = r.pick([10, 20, 30, 40, 60]), Lb = r.pick([10, 20, 30, 40, 60]), Aa = r.pick([1, 2, 3, 4, 6]), Ab = r.pick([1, 2, 3, 4, 6]), ga = Aa / La, gb = Ab / Lb, value = (100 * ga) / (ga + gb), what = r.pick(["perfume", "a colored gas", "carbon dioxide", "a sharp smell"]);
    if (Math.abs(value - 50) < 4 || Aa === Ab) return null;
    return {
      question: `Two tubes with still air are joined end to end. The first is ${La} cm long and ${Aa} cm² wide, the second ${Lb} cm long and ${Ab} cm² wide. At the start of the first there is always the same amount of ${what}, and at the end of the second a breeze takes everything away. Once the flow is steady, how much of it is there in each cubic centimeter at the joint, in percent of that at the start?`,
      right: { value, why: `The same flow passes both tubes. The fall over each goes with length / area: ${num(La / Aa)} to ${num(Lb / Ab)}. So ${num(value)} percent are left at the joint.` },
      wrong: [
        { value: 50, why: "Halfway in number is not halfway along. The number falls more where the tube is long or narrow.", mistake: "first-suspect", work: ["The joint lies between the two, so half"] },
        { value: (100 * Lb) / (La + Lb), why: "You let it fall evenly along the whole way. That is right only if both tubes are equally wide.", mistake: "stopped-early", work: [`${Lb} / (${La} + ${Lb}) = ${num(Lb / (La + Lb))}`] },
        { value: 100 - value, why: `That is how much is lost in the first tube. The question is what is left at the joint.`, mistake: "stopped-early", work: [`${num(La / Aa)} / ${num(La / Aa + Lb / Ab)} = ${num(1 - value / 100)}`] },
      ],
      typed: { unit: "%", hint: "Nothing piles up at the joint, so the same number passes both tubes in a second. Write D × area × fall / length for each." },
      solution: [
        "In the steady state nothing piles up at the joint. So as much comes through the first tube as goes on through the second.",
        "Each flow is D × area × fall / length. The same flow means that the fall goes with length / area.",
        `First tube: ${La} / ${Aa} = ${num(La / Aa)}. Second tube: ${Lb} / ${Ab} = ${num(Lb / Ab)}.`,
        `The whole fall of 100 percent is shared in this ratio. In the first tube ${num(100 - value)} percent are lost, so ${num(value)} percent are left.`,
      ],
      sense: `The ${La / Aa > Lb / Ab ? "first" : "second"} tube is the harder one to get through, and so most of the fall is there. It is just like two resistors in a row.`,
      // Another way: a small box at the joint, filled from one side and emptied on the other, until nothing changes.
      proof: () => { let n = 0; for (let i = 0; i < 5000; i++) n += 0.1 * (ga * (100 - n) - gb * n) / (ga + gb); return n; },
    };
  },
};

const bendCases: Record<Level, (Case | ((r: Random) => Case))[]> = {
  1: [
    (r) => {
      const [stuff, place] = r.pick([["perfume", "a slice of air in a corridor"], ["sugar", "a thin layer of still water"], ["a dye", "a slice of a jelly"], ["carbon dioxide", "a slice of the pipe between two rooms"]] as const), a = r.pick([300, 500, 800, 900]), b = r.pick([a, a - 100, a + 100]), more = b < a ? "grows" : b > a ? "falls" : "stays the same";
      const right = more === "grows" ? `It grows by ${a - b} billion each second` : more === "falls" ? `It falls by ${b - a} billion each second` : "It stays the same, though much flows through";
      return {
        question: `From the left ${a} billion molecules of ${stuff} come into ${place} each second, and ${b} billion go out to the right. What happens to the number inside?`,
        right: [right, more === "stays the same" ? "As much comes in as goes out. So nothing piles up, and nothing gets less." : `What counts is what comes in, less what goes out: ${a} − ${b}.`],
        wrong: more === "stays the same"
          ? [["It stays the same, because nothing flows there", `${a} billion a second is a lot of flow. The number is steady because both sides are equal.`, "steady-means-still"], [`It grows by ${a} billion each second`, "Just as many leave on the other side in the same second.", "one-stream"]]
          : [["It stays the same, because the flow goes on steadily", "The flow may be steady, but it is not the same on both sides. The difference stays inside or is missing there.", "steady-means-still"], [more === "grows" ? `It grows by ${a} billion each second` : `It falls by ${b} billion each second`, "You looked at one side of the slice only.", "one-stream"]],
        solution: ["Draw the slice with two arrows, one in and one out.", `In: ${a}. Out: ${b}. The difference is ${more === "stays the same" ? "zero, so the number stays as it is" : `${Math.abs(a - b)}, so it ${more}`}.`],
        sense: "It is like your purse: what counts is what comes in, less what goes out.",
        because: "Molecules do not vanish and are not made. So whatever does not go out must still be inside.",
      };
    },
    (r) => {
      const [stuff, where] = r.pick([["ink", "in still water"], ["the smell of an onion", "in a quiet room"], ["a cloud of gas", "in still air"], ["salt", "in a still tank of water"]] as const);
      return {
        question: `In the middle there is a thick spot of ${stuff}, ${where}, and it gets thinner to both sides. What happens right at the top of the hump, and why?`,
        right: ["The number falls, because more leave to both sides than come in", "At the top it goes downhill on both sides. So the flow leads away both ways."],
        wrong: [["It stays, for at the top the curve is level and nothing flows", "Just at the top there is no slope, that is true. But a little to the left and right there is, and it leads away on both sides.", "steady-means-still"], ["It falls, because the molecules seek the empty places", "It does fall. But no molecule seeks anything. More start at the top than next to it, that is all.", "one-stream"]],
        solution: ["Take a thin slice around the top.", "To its left the curve slopes down to the left, so there is a flow out to the left. On the right side it is the same to the right.", "Out on both sides and nothing in: the number falls, and the hump gets lower."],
        sense: "Every hump gets lower and wider by itself. None ever gets higher.",
        because: "Some molecules of the slice wander off to both sides, and from the thinner places beside it fewer wander in to replace them.",
      };
    },
    (r) => {
      const [thing, a, b] = r.pick([["Two rooms with an open door", "left", "right"], ["Two tanks joined by a pipe", "upper", "lower"], ["Two halves of a box, after the wall between them was taken out,", "left", "right"]] as const), gas = r.pick(["perfume", "helium", "a colored gas"]);
      return {
        question: `${thing} have held the same amount of ${gas} in each cubic meter for hours. Do molecules of ${gas} still go from the ${a} side to the ${b} one?`,
        right: [`Yes, and just as many come back from the ${b} side`, "They fly about as before. Only the two crowds are equal now, so they cancel."],
        wrong: [["No, for there is no reason any more to go to the other side", "There never was one. They crossed by chance before, and they still do.", "one-stream"], ["No, because the numbers do not change any more", "Steady numbers say that the two flows are equal. They do not say that nobody crosses.", "steady-means-still"]],
        solution: [`A molecule near the opening flies through it now and then, whatever is on the other side.`, "With equal numbers on both sides equally many cross each way.", "The flow on balance is zero, and the traffic is as lively as ever."],
        sense: "Mark some of them, and after a while you find marked ones everywhere.",
        because: "Molecules at the same temperature move just as fast as before. Nothing has slowed them down.",
      };
    },
    (r) => {
      const k = r.int(20, 80), who = r.pick(PEOPLE);
      return {
        question: `${who} follows a single dyed molecule in a glass of still water. On its left there is much more dye than on its right. It has just been hit. With what chance does it go to the right next?`,
        right: ["One half, the same as to the left", "The hits by the water come from all sides alike. The dye around it does not matter to it."],
        wrong: [["More than one half, since there is less dye on the right", "The dye as a whole moves to the right. But that comes from the numbers on both sides, and not from any single one.", "one-stream"], [`Less than one half, for the last ${k} hits have pushed it to the right already`, "The hits have no memory. What happened before does not count.", "overdue"]],
        solution: ["A molecule is hit by water molecules from all sides, with the same chance.", "It does not notice where the other dye molecules are. So left and right are equally likely."],
        sense: "The dye still spreads to the right, because on the left more of them start.",
        because: "Take all the other dye away, and this one molecule would wander in just the same way.",
      };
    },
  ],
  2: [
    (r) => {
      const [stuff, from, to] = r.pick([["Perfume", "a room full of it", "a clean one"], ["Carbon dioxide", "a tank", "the open air"], ["Salt", "a tank of brine", "a tank that is flushed with fresh water"], ["Water vapor", "a wet cellar", "a dry attic"]] as const), a = r.pick([80, 90, 100, 120]);
      return {
        question: `${stuff} diffuses through a long tube from ${from} to ${to}. After a while the number falls in a straight line, from ${a} at one end to zero at the other. How strong is the flow at the first quarter of the tube, compared with the last quarter?`,
        right: ["Equally strong", "The flow goes with the slope, and a straight line has the same slope everywhere."],
        wrong: [["Three times as strong, since there are three times as many there", "Three times as many cross to the far side there, that is true. But nearly three times as many come back as well. What is left over goes with the slope, and that is the same.", "one-stream"], ["Stronger at the start, for some get lost on the way", "Then they would pile up in the tube, and the numbers would still be changing.", "first-suspect"]],
        solution: ["The flow is D times the slope of the curve.", "A straight line falls by the same amount for every centimeter.", "So the flow is the same everywhere in the tube. What comes in at one end goes out at the other."],
        sense: "In a steady state it must be so, or the number in between would grow or shrink.",
        because: "Take the part of the tube between the two places. The number in it is steady, so as much must come in as goes out.",
      };
    },
    (r) => {
      const c = r.pick([60, 70, 80]), left = c + r.pick([30, 40, 50]), drop = r.pick([10, 15, 20]), right = c - drop, rise = left - c - (c - right), who = r.pick(PEOPLE);
      return {
        question: `${who} divides a tube of still water into equal slices and counts the dye in three neighbors: ${left}, ${c} and ${right} units. Between two neighbors a tenth of their difference goes over in a minute. How does the middle slice change in the next minute?`,
        right: [`It gains ${some(rise / 10, "units")}`, `${some((left - c) / 10, "units")} ${left - c === 10 ? "comes" : "come"} in from the left, and ${num((c - right) / 10)} ${c - right === 10 ? "goes" : "go"} out to the right.`],
        wrong: [[`It loses ${some((c - right) / 10, "units")}`, "That is only what goes out on the right. More than that comes in from the left.", "one-stream", [`(${c} − ${right}) / 10 = ${num((c - right) / 10)}`]], ["It does not change, for dye flows steadily from left to right", "It flows, but not evenly. The slope on the left is steeper than on the right.", "steady-means-still"], [`It gains ${num((left - right) / 10)} units`, "You let both flows lead into the slice. On the right side the dye goes out, so that part has to be taken away.", "one-stream", [`(${left} − ${right}) / 10 = ${num((left - right) / 10)}`]]],
        solution: [`From the left: (${left} − ${c}) / 10 = ${some((left - c) / 10, "units")} in.`, `To the right: (${c} − ${right}) / 10 = ${some((c - right) / 10, "units")} out.`, `On balance the middle gains ${num((left - c) / 10)} − ${num((c - right) / 10)} = ${some(rise / 10, "units")}.`],
        sense: `The middle lies below the average of its two neighbors, ${num((left + right) / 2)}. Whatever lies below that average fills up.`,
        because: "The curve sags at the middle slice, like a rope that hangs through. In a sag the number always grows.",
      };
    },
    (r) => {
      const v = r.pick([10, 20, 50, 100]), stuff = r.pick(["a dye", "sugar", "oxygen"]);
      return {
        question: `At a certain place in still water there are ${v} units of ${stuff}. The curve of the numbers slopes there and is bent like a hanging rope: on both sides it lies above the straight line that just touches it here. What happens to the number here?`,
        right: ["It grows", "In a sag more comes in on the steeper side than goes out on the other."],
        wrong: [["It falls, because the stuff flows on downhill", "It does flow on. But more comes down from the steep side at the same time.", "one-stream"], ["It stays, as long as there is a slope that carries the stuff through", "A slope makes a flow. The bend decides whether the two flows are equal, and here they are not.", "steady-means-still"]],
        solution: ["The flow on each side goes with the slope there.", "In a sag the curve is steeper where it comes from above than where it goes on downward.", "So more comes in than goes out, and the number grows."],
        sense: "It is the other way around on a hump. So hollows fill and humps shrink, until all is even.",
        because: "The number here is less than the average of its neighbors. Mixing with them can only raise it.",
      };
    },
    (r) => {
      const [stuff, m] = r.pick([["ink", "water"], ["sugar", "tea"], ["a dye", "jelly"]] as const);
      return {
        question: `A drop of ${stuff} spreads in still ${m}. You watch a place at some distance from the drop. How does the amount there change in time?`,
        right: ["It grows at first, and later it falls again", "First the edge of the hump reaches the place. Later the whole hump gets so low that there is less everywhere."],
        wrong: [["It grows until it is as thick as the drop was", "The drop holds only so much. The more room it takes, the thinner it must be.", "first-suspect"], ["It falls from the start, for a spreading drop gets thinner", "In the middle that is right. Out here there was nothing at first, so it can only grow.", "first-suspect"]],
        solution: ["At the start there is nothing at this place.", "Out on the flank the curve of a hump sags, and there the number grows.", "The hump gets wider, until the place lies under its rounded top. From then on it falls.", "In the end the drop is spread thinly over everything."],
        sense: "The turn comes when the width of the hump is as large as the distance of the place.",
        because: "The total amount stays the same. Far out it must first come and at last thin out, so there has to be a highest point in between.",
      };
    },
  ],
  3: [
    (r) => {
      const [stuff, eater] = r.pick([["Oxygen", "living cells that use it up"], ["Sugar", "bacteria that eat it"], ["A poison gas", "a filter that swallows it"]] as const);
      return {
        question: `${stuff} diffuses into a layer of ${eater}, all along the way. After a while the amounts no longer change. What does the curve of the numbers look like, from the surface inward?`,
        right: ["It falls steeply at first and then more and more gently", "Each slice keeps some of it back, so less and less flows on. A weaker flow needs a gentler slope."],
        wrong: [["It is a straight line, since nothing changes any more", "A straight line has the same flow everywhere. Here every slice must get more than it passes on, for it uses some up.", "steady-means-still"], ["It is level, because the amounts are in balance", "Without a slope nothing would flow in, and the inside would get nothing.", "steady-means-still"]],
        solution: ["In the steady state each slice gets just what it uses up and passes on.", "So the flow in is larger than the flow out, at every slice.", "The flow goes with the slope. So the slope must get gentler from slice to slice, inward."],
        sense: "That is how it looks in your own tissue between two fine blood vessels. If they are too far apart, the middle gets nothing.",
        because: "In a curve that sags the number would grow by itself. Here what is used up takes away just this growth, and so it stays.",
      };
    },
    (r) => {
      const [A1, A2] = r.pick([[4, 1], [6, 2], [9, 3], [10, 2]] as const), k = A1 / A2, stuff = r.pick(["a gas", "perfume", "water vapor"]);
      return {
        question: `Halfway along, a tube gets narrower: from ${A1} cm² to ${A2} cm². ${capital(stuff)} diffuses through it steadily. How do the slopes of the number curve compare in the two parts?`,
        right: [`In the narrow part it is ${times(k)} as steep`, `The same number must pass each second through 1/${k} of the area. So each square centimeter must carry ${times(k)} as much.`],
        wrong: [["They are equal, since the same amount flows through both", "The same amount in all, but through different areas. The slope gives the flow for each square centimeter.", "first-suspect"], [`In the wide part it is ${times(k)} as steep`, "In the wide part each square centimeter has little to carry, so a gentle slope is enough.", "upside-down"]],
        solution: ["In the steady state nothing piles up, so both parts pass the same number each second.", "This number is D × slope × area.", `The narrow part has 1/${k} of the area, so its slope must be ${times(k)} as large.`],
        sense: "So the number falls quickly where it is narrow. The narrow part is what holds back the flow.",
        because: "If the slopes were equal, more would come through the wide part than the narrow one takes on, and it would pile up at the joint.",
      };
    },
    (r) => {
      const [body, hot, cold] = r.pick([["A metal rod", 100, 0], ["A brick wall", 20, 0], ["A glass rod", 80, 20], ["A stone slab", 60, 10]] as const);
      return {
        question: `${body} is kept at ${hot} °C at one side and at ${cold} °C at the other. Heat spreads in it by the same rule as molecules do in a gas. At first the whole of it was at ${cold} °C. How does the temperature in the middle behave?`,
        right: [`It rises, more and more slowly, and stops at ${num((hot + cold) / 2)} °C, while heat goes on flowing through`, "At the end the temperature falls in a straight line. Then as much heat comes in as goes out."],
        wrong: [[`It rises to ${hot} °C, because heat keeps coming in`, "Heat also goes out on the cold side. The warmer the middle, the more of it.", "one-stream"], ["It rises, and when it stops, the heat has stopped flowing too", "The temperature stops because the two flows are equal. As long as there is a slope, heat flows.", "steady-means-still"]],
        solution: ["At first the curve sags: hot at one side, cold everywhere else. In a sag the temperature rises.", "The curve gets straighter, and the rise gets slower.", `When it is a straight line, nothing changes any more. In the middle that is halfway between ${hot} and ${cold}: ${num((hot + cold) / 2)} °C.`, "The slope is still there, so heat flows on."],
        sense: "It is the same in the wall of a heated house in winter: steady temperatures, and all the time you pay for the heat that goes out.",
        because: "The same equation has the same answers, whether it is about molecules or about heat. A straight line has no bend, and so it does not change.",
      };
    },
    (r) => {
      const [mid, side] = r.pick([[100, 80], [90, 50], [120, 60], [60, 40]] as const), who = r.pick(PEOPLE);
      return {
        question: `${who} mixes up two drops of dye, one beside the other. Between them the curve has a dip with ${side} units, and the two tops have ${mid}. Which of these can happen by diffusion alone?`,
        right: [`The dip fills up to more than ${side}, and then everything gets thinner`, "Next to a dip the number is higher on both sides, so it is fed from both."],
        wrong: [[`One top grows above ${mid}, as the dye collects there`, "A top loses to both sides. For it to grow, more would have to come uphill than go downhill.", "one-stream"], [`The dip stays at ${side}, because it is level at its lowest point`, "At the lowest point there is no slope, but on both sides of it there is, and both lead inward.", "steady-means-still"]],
        solution: ["In a dip the flows from both sides lead inward, so the number grows.", "On a top the flows lead outward, so it falls.", "So the two humps grow together into one, and this one gets lower and wider."],
        sense: "A film of it that shows two humps growing apart must be running backward.",
        because: "Each slice moves toward the average of its neighbors. So no slice can ever get above the highest one that there was.",
      };
    },
  ],
};

const bentCurve: Idea = {
  id: "bent-curve", name: "Does the number change?", concept: true,
  spot: "Something flows through a place, and the question is whether the number there grows, falls or stays, or what one single molecule does.",
  teach: [
    "Think of a room with two doors at noon. People come in by one and go out by the other. If 50 come in each minute and 50 go out, there are always as many in the room, and yet it is a busy place. If 50 come in and 40 go out, it fills. To know which it is you have to look at both doors.",
    "A thin slice of gas is such a room. How many come through a door is decided by the slope of the curve there. If the slope is the same on both sides, as much comes in as goes out, and the number stays. That is a straight line.",
    "If the curve is bent, the two slopes differ. On a hump it goes downhill on both sides, so both doors lead out and the number falls. In a hollow both lead in, and it grows. So the bend decides: dn/dt = D d²n/dx².",
    "Here is a quick test. Compare a place with the average of its two neighbors. If it lies above the average it falls, if it lies below it rises, and if it is just the average it stays.",
  ],
  see: {
    demo: { plot: "diffuse" },
    guess: "Watch the place 2, to the right of the middle, while you move the time from 0.5 to 20. In the middle the ink only gets less. What does it do at 2?",
    saw: "At 2 it first grows, from 0.01 at time 0.5 to about 0.14 at time 4, and then it falls again to 0.09 at time 20. As long as the place lies on the sagging flank, it fills. Once it lies under the rounded top, it empties.",
  },
  plan: [
    "Draw a thin slice with a flow on each side.",
    "How large is each flow? It goes with the slope there, downhill.",
    "In minus out: does the number grow, fall or stay?",
    "Straight curve: it stays. Hump: it falls. Hollow: it grows.",
    "And one single molecule goes left or right with equal chance, whatever the curve.",
  ],
  say: {
    ask: "The number of molecules in the middle of a pipe has been the same for an hour. Does that mean that nothing moves there?",
    points: ["No, there can be a strong flow all the time", "The flow goes with the slope of the curve", "The number stays when as many come in as go out", "That is so when the curve is a straight line"],
    model: "No, a lot can be flowing through. Whether something flows depends on the slope: if there are more on the left than on the right, more come over from the left. The number in the middle changes only if more come in than go out. When the curve is a straight line, both are equal. Then the number is steady, like the level of a river, and the flow goes on.",
  },
  step: "How the hump flattens",
  before: { lesson: "describing-motion", what: "what a slope tells, and how the slope itself can change" },
  make: fromCases(bendCases),
};

/** What spreads where, with D in m² per second. */
const SPREADS = [["sugar", "still water", 5e-10], ["salt", "still water", 1.5e-9], ["oxygen", "still water", 2e-9], ["a protein", "still water", 1e-10], ["a dye", "a clear jelly", 4e-10], ["a perfume", "still air", 7e-6], ["water vapor", "still air", 2.5e-5], ["carbon", "steel at 1,000 °C", 3e-11]] as const;
/** The unit of time in which a number of seconds is easy to read. */
const clock = (t: number): readonly [string, number] => (t >= 2 * 31557600 ? ["years", 31557600] : t >= 2 * 86400 ? ["days", 86400] : t >= 7200 ? ["hours", 3600] : t >= 120 ? ["minutes", 60] : ["seconds", 1]);
const lengthUnit = (x: number): readonly [string, number] => (x >= 0.01 ? ["cm", 0.01] : x > 0.00009 ? ["mm", 0.001] : ["thousandths of a millimeter", 1e-6]);

const spreadTime: Idea = {
  id: "spread-time", name: "Quick over short ways, hopeless over long ones",
  spot: "Something spreads without wind or stirring. A distance is given and the time is asked, or the other way around.",
  teach: [
    "Someone who has lost all sense of direction takes one step a second, each any way at all. After 100 seconds he is typically 10 steps away, after 10,000 seconds 100 steps. For ten times the distance he needed a hundred times the time, since most of his steps undo each other.",
    "For molecules this reads width² = 2 D t. D says how good the wanderer is. A small molecule has about 10⁻⁹ m² per second in water, and some 10⁻⁵ in air, ten thousand times as much. The width is the typical distance along one direction.",
    "Put in a cell, a hundredth of a millimeter: t = 10⁻¹⁰/(2 × 10⁻⁹) = 0.05 seconds. Put in one centimeter, a thousand times as far: a million times as long, 14 hours. Put in a meter: 16 years.",
    "So small creatures live on diffusion alone, and large ones need a heart and lungs. And when a smell crosses a room within a minute, it was carried by moving air.",
  ],
  see: {
    demo: { plot: "diffuse" },
    guess: "At time 1 the typical spread is 1. At what time will it be 4: at 4, at 8, or later? Move the slider until the readout shows it.",
    saw: "It takes until time 16. Four times as wide needs sixteen times as long. And from 16 to 20 the spread hardly grows any more, while at the start it leaps ahead.",
  },
  plan: [
    "Is the medium still? If it moves, that does most of the carrying.",
    "For a comparison: how many times as far? Square that, and you have how many times as long.",
    "With D: t = x²/(2 D), or x = √(2 D t). Everything in meters and seconds.",
    "Ask how far the farthest point is. From two sides it is only half the thickness.",
    "Check it against a cell: 0.01 mm in water takes about a twentieth of a second.",
  ],
  say: {
    ask: "Oxygen gets from a fine blood vessel to a cell by itself in a moment. Why can it not get from your lungs to your toes in the same way?",
    points: ["Diffusion is a random walk", "The time goes with the square of the distance", "A hundredth of a millimeter takes a fraction of a second", "A meter is a hundred thousand times as far, so ten billion times as long, many years"],
    model: "Because the time grows with the square of the distance. To the next cell it is only a hundredth of a millimeter, and that takes a fraction of a second. To my toes it is more than a meter. That is over a hundred thousand times as far, and so it takes more than ten billion times as long, many years. That is why the blood carries the oxygen the long way, and diffusion does only the last bit.",
  },
  step: "Good over short distances",
  before: { lesson: "brownian-motion", what: "why a random walk of N steps gets only √N steps away" },
  make: (r, level): Made | null => {
    if (level === 1) {
      const f = r.pick([2, 3, 4, 5, 6, 8, 10, 20]), who = r.pick([["A dye", "in still water", "mm", 0.001, 4e-10], ["Sugar", "in tea that nobody stirs", "mm", 0.001, 5e-10], ["A perfume", "in still air", "cm", 0.01, 7e-6], ["Salt", "in a jelly", "mm", 0.001, 1.2e-9], ["Carbon", "in glowing steel", "mm", 0.001, 3e-11], ["A protein", "in still water", "mm", 0.001, 9e-11]] as const), x = r.pick([1, 2, 3, 4, 5, 6]), real = (x * who[3]) ** 2 / (2 * who[4]) / r.pick([0.8, 1, 1.25]), [unit, size] = clock(real), t = round(real / size, real / size < 10 ? 1 : 2), back = r.chance(0.35);
      if (t * f * f > 5000) return null;
      const long = some(t, unit);
      if (back) return {
        question: `${who[0]} spreads ${x} ${who[2]} in ${long}, ${who[1]}. How far has it spread after ${num(t * f * f)} ${unit}, in ${who[2]}?`,
        right: { value: x * f, why: `That is ${f * f} times as long. The distance grows with the root, √${f * f} = ${f}: ${x} × ${f} = ${x * f}.` },
        wrong: [
          { value: x * f * f, why: "You let the distance grow evenly with the time. A random walk gets slower and slower at getting away.", mistake: "time-with-distance", work: [`${x} × ${f * f} = ${num(x * f * f)}`] },
          { value: f, why: `${f} is how many times as far it is. The question asks for the distance.`, mistake: "stopped-early", work: [`√${f * f} = ${f}`] },
          { value: x * f ** 4, why: "You squared where a root belongs. The time goes with the square of the distance, so the distance goes with the root of the time.", mistake: "lost-square", work: [`${x} × ${f * f}² = ${num(x * f ** 4)}`] },
        ],
        typed: { unit: who[2], hint: "How many times as long is it? The distance goes with the root of that." },
        solution: [`${num(t * f * f)} / ${t} = ${f * f}, so it is ${f * f} times as long.`, `Distance² goes with the time. So the distance is √${f * f} = ${f} times as large: ${x * f} ${who[2]}.`],
        sense: "The first bit goes fast, and then it drags on.",
        proof: () => (x * widths()[2 * f * f]) / widths()[2],
      };
      return {
        question: `${who[0]} spreads ${x} ${who[2]} in ${long}, ${who[1]}. How many ${unit} does it need for ${x * f} ${who[2]}?`,
        right: { value: t * f * f, why: `That is ${times(f)} as far, and it takes ${f}² = ${f * f} times as long.` },
        wrong: [
          { value: t * f, why: `${capital(times(f))} as far, but not ${times(f)} as long. The walker keeps going back on its own way.`, mistake: "time-with-distance", work: [`${x * f} / ${x} = ${f}`, `${f} × ${t} = ${t * f}`] },
          { value: t * Math.sqrt(f), why: "The root belongs to the other question, how far it gets in a given time. For the time you need the square.", mistake: "lost-square", work: [`${t} × √${f} = ${num(t * Math.sqrt(f))}`] },
          { value: f * f, why: `${f * f} is how many times as long it takes. The first ${x} ${who[2]} took ${long}.`, mistake: "stopped-early", work: [`${f}² = ${f * f}`] },
        ],
        typed: { unit, hint: "How many times as far is it? The time goes with the square of that." },
        solution: [`${x * f} / ${x} = ${f}, so it is ${times(f)} as far.`, `In a random walk the time goes with the square of the distance: ${f}² = ${f * f} times as long.`, `${f * f} × ${t} = ${num(t * f * f)} ${unit}.`],
        sense: "If you see it go much faster than this, something is moving or stirring.",
        proof: () => (widths().findIndex((w) => w > f * widths()[2] * 0.9999) / 2) * t,
      };
    }
    if (level === 2) {
      const [what, where, D] = r.pick(SPREADS), gas = D > 1e-7, metal = where.startsWith("steel");
      if (r.chance(0.55)) {
        const x = r.pick(gas ? [0.01, 0.05, 0.1, 0.5, 1, 3, 5] : metal ? [1e-4, 2e-4, 5e-4, 1e-3, 2e-3] : [1e-5, 5e-5, 1e-4, 1e-3, 5e-3, 1e-2, 0.05]), t = (x * x) / (2 * D), [unit, size] = clock(t), [lu, ls] = lengthUnit(x), value = t / size;
        if (t < 0.01) return null;
        return {
          question: `How long does ${what} take to spread ${x < 1 ? `${num(x / ls)} ${lu}` : `${x} m`} through ${where}, by diffusion alone? D is ${num(D)} m²/s. Give the time in ${unit}.`,
          right: { value, why: `t = x²/(2 D) = (${num(x)})² / (2 × ${num(D)}) = ${num(t)} s${size > 1 ? `, or ${num(value)} ${unit}` : ""}.` },
          wrong: [
            { value: value * 2, why: "The 2 is missing. Along one direction width² = 2 D t.", mistake: "stopped-early", work: [`(${num(x)})² / ${par(D)} = ${num(2 * t)} s`] },
            { value: x / (2 * D) / size, why: "The distance is not squared. The units show it: m² divided by m²/s gives seconds.", mistake: "time-with-distance", work: [`${num(x)} / (2 × ${num(D)}) = ${num(x / (2 * D))}`] },
            ...(size > 1 ? [{ value: t, why: `That is the time in seconds. The question asks for ${unit}.`, mistake: "stopped-early", work: [`${num(t)} s`] }] : [{ value: value * 100, why: "The length is ten times off, and squared that makes a hundred. Turn it into meters once more.", mistake: "units-lost", work: [`(${num(x * 10)})² / (2 × ${num(D)}) = ${num(t * 100)} s`] }]),
          ],
          typed: { unit, hint: "width² = 2 D t, with the width in meters." },
          solution: [`In meters the distance is ${num(x)}, and its square is ${num(x * x)}.`, `From width² = 2 D t comes t = ${num(x * x)} / (2 × ${num(D)}) = ${num(t)} s.`, ...(size > 1 ? [`Divided by ${num(size)} that is ${num(value)} ${unit}.`] : ["That is all it takes over such a short way."])],
          sense: gas ? x > 0.4 ? "In a real room the air moves, and the smell arrives much sooner than that." : "In water the same way would take some ten thousand times as long." : metal ? "This is how steel gets a hard skin: hours in glowing coal dust for a millimeter." : x < 1e-3 ? "Over such a small way diffusion is quick, and it costs nothing." : what === "sugar" || what === "salt" ? "So a spoon is a good invention." : "Without any stirring even a few millimeters take their time.",
          proof: () => waiting(D, x) / size,
        };
      }
      const time = r.pick([["a second", 1], ["10 seconds", 10], ["a minute", 60], ["10 minutes", 600], ["an hour", 3600], ["a day", 86400], ["a week", 604800], ["a year", 31557600]] as const), x = Math.sqrt(2 * D * time[1]), [lu, ls] = lengthUnit(x), value = x / ls;
      if (gas && time[1] > 1e5) return null;
      return {
        question: `How far does ${what} spread through ${where} in ${time[0]}, by diffusion alone? D is ${num(D)} m²/s. Give the typical distance along one direction, in ${lu}.`,
        right: { value, why: `x = √(2 D t) = √(2 × ${num(D)} × ${num(time[1])}) = ${num(x)} m, or ${num(value)} ${lu}.` },
        wrong: [
          { value: value / Math.SQRT2, why: "The 2 is missing. Along one direction width² = 2 D t.", mistake: "stopped-early", work: [`√(${num(D)} × ${num(time[1])}) = ${num(x / Math.SQRT2)} m`] },
          { value: (x * x) / ls, why: "That is the width squared. Take the root.", mistake: "stopped-early", work: [`2 × ${num(D)} × ${num(time[1])} = ${num(x * x)}`] },
          { value: value * 10, why: `A power of ten was lost on the way to ${lu}.`, mistake: "units-lost", work: [`${num(x)} m = ${num(value * 10)} ${lu}`] },
          { value: (x * Math.sqrt(time[1])) / ls, why: "You took the time out of the root. The distance does not grow evenly with the time.", mistake: "time-with-distance", work: [`√(2 × ${num(D)}) × ${num(time[1])}`] },
        ],
        typed: { unit: lu, hint: "width² = 2 D t. Put in the seconds, take the root, and then change the unit." },
        solution: [`2 D t = 2 × ${num(D)} × ${num(time[1])} = ${num(x * x)} m². That is the square of the width.`, `The root is ${num(x)} m.`, `In ${lu} that is ${num(value)}.`],
        sense: `In four times the time it would get only twice as far, ${num(2 * value)} ${lu}.`,
        proof: () => spread(D, time[1]) / ls,
      };
    }
    if (r.chance(0.5)) {
      const [stream, u, D, what, place] = r.pick([["Blood creeps through the finest vessels", 5e-4, 2e-9, "oxygen", "the blood"], ["The juice in a large plant cell streams around", 1e-5, 1e-9, "sugar", "the juice"], ["Ground water seeps through sand", 1e-6, 1e-9, "salt", "the water"], ["Air drifts through a quiet room", 0.05, 7e-6, "a perfume", "the air"], ["Sap rises in a tree", 1e-3, 5e-10, "sugar", "the sap"], ["Water flows slowly through a gill", 1e-3, 2e-9, "oxygen", "the water"]] as const), k = r.pick([1, 1, 2, 0.5]), v = u * k, x = (2 * D) / v, [lu, ls] = lengthUnit(x), value = x / ls;
      return {
        question: `${stream} at ${num(v * 1000)} mm per second. It carries ${what} along, and this also diffuses in ${place} with D = ${num(D)} m²/s. Up to what distance is diffusion quicker than being carried? Give the distance at which both take equally long, in ${lu}.`,
        right: { value, why: `Being carried takes x/v, and diffusion takes x²/(2 D). They are equal at x = 2 D/v = ${num(x)} m, or ${num(value)} ${lu}.` },
        wrong: [
          { value: value / 2, why: "The 2 of width² = 2 D t got lost.", mistake: "stopped-early", work: [`D/v = ${num(x / 2)} m`] },
          { value: value / 1000, why: "You left the speed in millimeters per second. In meters per second the number is a thousand times smaller, and so the distance is a thousand times larger.", mistake: "units-lost", work: [`2 × ${num(D)} / ${par(v * 1000)} = ${num(x / 1000)}`] },
          { value: v / (2 * D), why: "The fraction is turned over. A faster stream wins over a shorter way already, so the speed belongs below.", mistake: "upside-down", work: [`v/(2 D) = ${num(v / (2 * D))}`] },
        ],
        typed: { unit: lu, hint: "Write down the time for both ways. One goes with x, the other with x²." },
        solution: [`Carried along, the way x takes the time x / v, with v = ${num(v)} m/s.`, "By diffusion it takes x²/(2 D).", "Set them equal: x²/(2 D) = x/v. Divide by x and get x = 2 D/v.", `x = 2 × ${num(D)} / ${par(v)} = ${num(x)} m, which is ${num(value)} ${lu}.`],
        sense: "Below this diffusion wins, above it the stream. So nature uses vessels for the long way and diffusion for the last bit.",
        proof: () => solve((q) => waiting(D, q) - q / v, x / 6, x * 5) / ls,
      };
    }
    const [creature, D] = r.pick([["A flatworm", 1.5e-9], ["A leech that has no blood vessels", 1.5e-9], ["A clump of growing cells in a dish", 1.2e-9], ["A film of bacteria between two streams of water", 1.6e-9], ["The body of a jellyfish between its two skins", 1.8e-9]] as const), t = r.pick([20, 30, 60, 100, 120, 200, 300]), x = Math.sqrt(2 * D * t), value = 2000 * x;
    return {
      question: `${creature} gets its oxygen only by diffusion, from above and from below. In it D is ${num(D)} m²/s. No cell may have to wait longer than ${t} seconds for new oxygen. How thick may it be at most, in millimeters?`,
      right: { value, why: `In ${t} s oxygen gets √(2 × ${num(D)} × ${t}) = ${num(x)} m far. It comes from both sides, so the whole may be twice that, ${num(value)} mm.` },
      wrong: [
        { value: value / 2, why: "That is how far oxygen gets from one side. The other side brings some as well, so the whole may be twice as thick.", mistake: "stopped-early", work: [`√(2 × ${num(D)} × ${t}) = ${num(x)} m`] },
        { value: value * Math.SQRT2, why: "You doubled inside the root as well. First find how far it gets from one side, and then double that.", mistake: "lost-square", work: [`2 × √(4 × ${num(D)} × ${t}) = ${num((value * Math.SQRT2) / 1000)} m`] },
        { value: 2 * x * x * 1e6, why: "You left out the root. 2 D t is the square of the distance.", mistake: "lost-square", work: [`2 × ${num(D)} × ${t} = ${num(x * x)}`] },
        { value: value * 10, why: "A power of ten was lost between meters and millimeters.", mistake: "units-lost", work: [`${num(2 * x)} m = ${num(value * 10)} mm`] },
      ],
      typed: { unit: "mm", hint: "How far does it get in this time? And which cell is the farthest from any surface?" },
      solution: [`In ${t} seconds oxygen gets x = √(2 D t) = √(2 × ${num(D)} × ${t}) = ${num(x)} m from the surface.`, "The cell that is hardest to reach lies in the middle, at the same distance from both surfaces.", `So the whole may be 2 × ${num(x)} = ${num(2 * x)} m thick, which is ${num(value)} mm.`],
      sense: "A body like this can be as long and as wide as it likes, but it has to stay thin. To be twice as thick, its cells would have to wait four times as long.",
      proof: () => 2000 * spread(D, t),
    };
  },
};

/** How thick water is at some temperatures in °C, compared with 20 °C. */
const THICKNESS: Record<number, number> = { 5: 1.517, 10: 1.305, 20: 1, 25: 0.889, 37: 0.691, 40: 0.652, 50: 0.546, 60: 0.466, 70: 0.403, 80: 0.354 };

const dragAndWander: Idea = {
  id: "drag-and-wander", name: "What brakes the drift also breaks up the wandering",
  spot: "One of two numbers is known, how easily something is dragged or how quickly it spreads, and the other one is asked. Or a pull and D are given together.",
  teach: [
    "Try to walk straight through a dense crowd: you get on slowly. Now stand in the same crowd and let yourself be pushed about: you hardly get away from your place. In a thin crowd both go better. It is the same crowd that does both, so the two must belong together.",
    "The first number is the mobility μ, the drift speed for each newton of pull. The second is D. Both contain the time τ in which a molecule can go its own way: μ = τ/m and D = k T τ/m. Divide them and τ and m are gone. D = μ k T.",
    "There is a proof that needs no collisions at all. Pull molecules to the floor of a closed box. They pile up as e^(−F x/(k T)), and then the pile stays as it is. So what is dragged down each second must equal what wanders up. That can be true only if D = μ k T. It does not ask what the molecule looks like or what it swims in.",
    "So one easy measurement gives you a hard one. Watch how a speck wanders, and you know how fast it will sink.",
  ],
  see: {
    demo: { plot: "grainwalk" },
    guess: "This is the wandering of a grain that nobody pulls. Read off how far it gets in 1 minute. Then make the liquid 4 times as thick, so that dragging it would go only a quarter as easily. Does that matter to a grain that is left alone?",
    saw: "It does. The distance falls from 7.2 to 3.6 thousandths of a millimeter. That is half as far, so width² = 2 D t is a quarter, and with it D. The drag alone has set the wandering, just as D = μ k T says.",
  },
  plan: [
    "Which one is known, μ or D? The other one is D = μ k T.",
    "At one temperature the two go up and down together, by the same factor.",
    "With a pull F: the drift speed is μ F = D F/(k T).",
    "Another temperature: k T changes, and μ usually changes too.",
    "Use kelvin, and joules for k T: at 20 °C it is 4.05 × 10⁻²¹ J.",
  ],
  say: {
    ask: "If I want to know how fast a virus spreads in water by itself, why does it help me to drag it with a force?",
    points: ["Both are governed by the same hits of the water molecules", "If it is hard to drag, it is also hard for it to wander away", "The two are linked by D = μ k T", "So from the drag speed I can work out the spreading, for any shape"],
    model: "Because the same hits do both. The water molecules that hold the virus back when I drag it are the ones that break up its wandering when I leave it alone. The link is D = μ k T, and it holds for any size and shape. So I pull with a known force, measure how fast it drifts, and get the mobility. Times k T that gives me D, and with D I know how far it spreads in an hour or a day.",
  },
  step: "Two things that turn out to be one",
  before: { lesson: "brownian-motion", what: "how a grain wanders in water, and what the drag does to it" },
  make: (r, level): Made | null => {
    /** The pile of molecules under a steady pull, e^(−F x/(k T)). Its steepness must balance the drift, and that gives D for a given μ. */
    const fromPile = (mu: number, T: number) => { const F = 1e-14, n = (x: number) => Math.exp((-F * x) / (K * T)), x = (K * T) / F; return (mu * F * n(x)) / -slope(n, x, x * 1e-4); };
    const [what, D0, at] = r.pick([["a sugar molecule", 5e-10, "water"], ["a protein", 8e-11, "water"], ["a virus", 5e-12, "water"], ["an oxygen molecule", 2e-9, "water"], ["a speck of dust", 4e-13, "water"], ["a salt ion", 1.5e-9, "water"]] as const);
    if (level === 1) {
      // Real liquids: how many times thinner or thicker than water they are.
      const easier = r.chance(0.3), [medium, f] = easier ? r.pick([["gasoline", 2], ["acetone", 3], ["ether", 4]] as const) : r.pick([["strong sugar water", 3], ["strong sugar water", 5], ["a thin syrup", 10], ["a thin syrup", 20], ["a syrup", 50], ["a syrup", 100], ["glycerin with a little water in it", 200], ["a thick syrup", 1000]] as const);
      const [who, start0] = easier ? r.pick([["an oxygen molecule", 2e-9], ["a speck of dust", 4e-13], ["a speck of soot", 2e-12]] as const) : ([what, D0] as const), value0 = start0 * (easier ? f : 1 / f), p = Math.floor(Math.log10(value0) + 1e-9), value = value0 / 10 ** p, start = start0 / 10 ** p;
      if (r.chance(0.55)) return {
        question: `In ${at} ${who} has D = ${num(start0)} m²/s. In ${medium} at the same temperature it is dragged along ${easier ? `${times(f)} as easily` : `only 1/${num(f)} as easily`}. How large is its D there, in units of 10${raised(p)} m²/s?`,
        right: { value, why: `D = μ k T. At the same temperature D goes with μ, so it is ${easier ? times(f) : `1/${num(f)}`} as large: ${num(value0)} m²/s.` },
        wrong: [
          { value: start, why: "Nobody pulls on it when it wanders, that is true. But the same hits that brake a pulled one also break up its free way.", mistake: "two-separate", work: [`D has nothing to do with dragging, so still ${num(start0)}`] },
          { value: start * (easier ? 1 / f : f), why: easier ? "What is dragged easily also wanders easily, so D gets larger." : "What is hard to drag also wanders badly, so D gets smaller.", mistake: "upside-down", work: [`${num(start0)} ${easier ? "/" : "×"} ${f}`] },
          { value: start * Math.sqrt(easier ? f : 1 / f), why: "D goes with μ itself. The root belongs to the distance, which is √(2 D t).", mistake: "lost-square", work: [`${num(start0)} × √${easier ? f : `(1/${num(f)})`}`] },
        ],
        typed: { unit: `× 10${raised(p)} m²/s`, hint: "D = μ k T. Which of the three letters has changed?" },
        solution: ["The relation D = μ k T holds for any molecule in any liquid.", `T is the same, and μ is ${easier ? `${times(f)} as large` : `1/${num(f)} of what it was`}.`, `So D is ${easier ? `${times(f)} as large` : `1/${num(f)} as large`}: ${num(value0)} m²/s.`],
        sense: easier ? "In a thin liquid it gets about more easily, pulled or not." : "In a thick liquid nothing spreads quickly, and nothing sinks quickly either.",
        proof: () => { const mu = start0 / (K * 293); return fromPile(easier ? mu * f : mu / f, 293) / 10 ** p; },
      };
      const t = r.pick([10, 20, 25, 37, 50]), T = t + 273, m0 = r.pick([1, 1.5, 2, 3, 4, 5, 8]), q = r.pick([9, 10, 11, 12]), D = m0 * 10 ** q * K * T, pd = Math.floor(Math.log10(D) + 1e-9), v2 = D / 10 ** pd;
      if (D > 6e-9) return null;
      return {
        question: `A molecule in a liquid at ${t} °C drifts at ${num(m0 * 10 ** q)} m/s for each newton of pull. How large is its D, in units of 10${raised(pd)} m²/s? k = 1.381 × 10⁻²³ J per kelvin.`,
        right: { value: v2, why: `D = μ k T = ${num(m0 * 10 ** q)} × 1.381 × 10⁻²³ × ${T} = ${num(D)} m²/s.` },
        wrong: [
          { value: (v2 * t) / T, why: `You put ${t} °C into k T. The temperature must count from absolute zero, ${T} K.`, mistake: "units-lost", work: [`${num(m0 * 10 ** q)} × 1.381 × 10⁻²³ × ${t} = ${num((D * t) / T)}`] },
          { value: v2 * 1.5, why: "You took 3/2 k T, the average energy of motion. In D = μ k T there is no 3/2, because D is about one direction.", mistake: "stopped-early", work: [`3/2 × ${num(D)} = ${num(1.5 * D)} m²/s`] },
          { value: v2 * 3, why: "You counted all three directions. D is for spreading along one line.", mistake: "stopped-early", work: [`3 × ${num(D)} = ${num(3 * D)} m²/s`] },
        ],
        typed: { unit: `× 10${raised(pd)} m²/s`, hint: "D = μ k T, with T in kelvin." },
        solution: [`${t} °C is ${T} K, so k T = 1.381 × 10⁻²³ × ${T} = ${num(K * T)} J.`, `D = μ k T = ${num(m0 * 10 ** q)} × ${num(K * T)} = ${num(D)} m²/s.`],
        sense: "A sugar molecule in water has about 5 × 10⁻¹⁰, a large protein ten times less.",
        proof: () => fromPile(m0 * 10 ** q, T) / 10 ** pd,
      };
    }
    if (level === 2) {
      const t = r.pick([5, 10, 20, 25, 37]), T = t + 273;
      if (r.chance(0.5)) {
        const [ion, D, z] = r.pick([["A sodium ion", 1.3e-9, 1], ["A chloride ion", 2e-9, 1], ["A potassium ion", 2e-9, 1], ["A calcium ion", 8e-10, 2], ["A piece of DNA with 40 charges on it", 5e-11, 40], ["A protein with 8 charges on it", 8e-11, 8]] as const), E = r.pick([100, 200, 300, 500, 800, 1000, 2000]), F = z * Q * E, v = (D * F) / (K * T), micro = v * 1e6;
        return {
          question: `${ion} spreads in water with D = ${num(D)} m²/s at ${t} °C. ${z === 1 ? "It carries one charge of 1.602 × 10⁻¹⁹ C." : z === 2 ? "It carries two charges of 1.602 × 10⁻¹⁹ C each." : `Each of the ${z} is 1.602 × 10⁻¹⁹ C.`} How fast does it drift in a field of ${num(E)} V/m, in micrometers per second? k = 1.381 × 10⁻²³ J per kelvin.`,
          right: { value: micro, why: `μ = D/(k T) = ${num(D / (K * T))}, and the force is ${num(F)} N. So v = μ F = ${num(v)} m/s.` },
          wrong: [
            ...(z > 1 ? [{ value: micro / z, why: `You counted one charge. This one carries ${z}, and the field pulls on each of them.`, mistake: "stopped-early", work: [`F = 1.602 × 10⁻¹⁹ × ${num(E)} = ${num(Q * E)} N`] }] : []),
            { value: (micro * T) / t, why: `You put ${t} °C into k T. Take ${T} K.`, mistake: "units-lost", work: [`k T = 1.381 × 10⁻²³ × ${t}`] },
            { value: micro / 1.5, why: "You used 3/2 k T, the average energy. The relation is D = μ k T, without the 3/2.", mistake: "stopped-early", work: [`μ = D/(3/2 k T) = ${num(D / (1.5 * K * T))}`] },
            { value: micro / 2, why: "There is no half in the drift. The mobility is already the drift speed for each newton.", mistake: "equal-flights", work: [`½ × ${num(micro)}`] },
          ],
          typed: { unit: "µm/s", hint: "From D get the mobility, D/(k T). Then multiply by the force, q E." },
          solution: [`k T = 1.381 × 10⁻²³ × ${T} = ${num(K * T)} J.`, `The mobility is μ = D/(k T) = ${num(D)} / ${par(K * T)} = ${num(D / (K * T))} m/s for each newton.`, `The force is ${z === 1 ? "" : `${z} × `}1.602 × 10⁻¹⁹ × ${num(E)} = ${num(F)} N.`, `v = μ F = ${num(v)} m/s, or ${num(micro)} micrometers per second.`],
          sense: "That is slow, and yet it is how molecules are sorted in a jelly: after an hour the quick ones are ahead of the slow ones.",
          proof: () => solve((q) => fromPile(q / F, T) - D, v / 9, v * 9) * 1e6,
        };
      }
      const t2 = r.pick([40, 50, 60, 70, 80]), T2 = t2 + 273, g = round(THICKNESS[t] / THICKNESS[t2], 2), value = (g * T2) / T, up = r.chance(0.6);
      if (t2 - t < 15) return null;
      return {
        question: up ? `Water is warmed from ${t} to ${t2} °C. It gets thinner, and ${what} in it is now dragged along ${times(g)} as easily. How many times as large does its D become?` : `Water is warmed from ${t} to ${t2} °C, and the D of ${what} in it turns out to become ${num(round(value, 3))} times as large. How many times as easily is it dragged along now?`,
        right: up ? { value, why: `D = μ k T: μ grows ${num(g)} times and T by ${T2} / ${T} = ${num(T2 / T)}. Together that is ${num(value)}.` } : { value: (round(value, 3) * T) / T2, why: `μ = D/(k T). D grows ${num(round(value, 3))} times and T ${num(T2 / T)} times, so μ grows ${num((round(value, 3) * T) / T2)} times.` },
        wrong: up ? [
          { value: g, why: "That is the part of the water. The molecules also kick harder, by the ratio of the absolute temperatures.", mistake: "stopped-early", work: [`Only μ: ${num(g)}`] },
          { value: (g * t2) / t, why: "You took the ratio of the Celsius numbers. In k T the temperature counts from absolute zero.", mistake: "units-lost", work: [`${t2} / ${t} = ${num(t2 / t)}`] },
          { value: T2 / T, why: "That is the part of the heat alone. The water has become thinner as well.", mistake: "two-separate", work: [`${T2} / ${T} = ${num(T2 / T)}`] },
          { value: (g * T) / T2, why: "The kicks get stronger with the heat, so this factor helps and does not hold back.", mistake: "upside-down", work: [`${num(g)} / ${num(T2 / T)} = ${num((g * T) / T2)}`] },
        ] : [
          { value: round(value, 3), why: "A part of the growth of D comes from the stronger kicks, and that has nothing to do with the drag. Divide by the ratio of the temperatures.", mistake: "stopped-early", work: [`The same factor as D: ${num(round(value, 3))}`] },
          { value: (round(value, 3) * t) / t2, why: "You took the ratio of the Celsius numbers. In k T the temperature counts from absolute zero.", mistake: "units-lost", work: [`${t2} / ${t} = ${num(t2 / t)}`] },
          { value: (round(value, 3) * T2) / T, why: "You multiplied by the ratio of the temperatures. D holds it already, so divide.", mistake: "upside-down", work: [`${num(round(value, 3))} × ${num(T2 / T)} = ${num((round(value, 3) * T2) / T)}`] },
        ],
        typed: { unit: "times", hint: "D = μ k T. Two letters on the right have changed. Use kelvin." },
        solution: [`In kelvin the temperatures are ${T} and ${T2}. k T grows by ${T2} / ${T} = ${num(T2 / T)}.`, ...(up ? [`The mobility grows by ${num(g)}.`, `D = μ k T grows by ${num(g)} × ${num(T2 / T)} = ${num(value)}.`] : [`D = μ k T has grown by ${num(round(value, 3))}.`, `So μ has grown by ${num(round(value, 3))} / ${num(T2 / T)} = ${num((round(value, 3) * T) / T2)}.`])],
        sense: "The thinner water does more than the stronger kicks. That is why everything spreads so much faster in hot tea.",
        proof: () => (up ? fromPile(g * 1e11, T2) / fromPile(1e11, T) : solve((q) => fromPile(q * 1e11, T2) / fromPile(1e11, T) - round(value, 3), 0.1, 9)),
      };
    }
    if (r.chance(0.5)) {
      const t = r.pick([20, 25]), T = t + 273, [stuff, D, m] = r.pick([["a small protein", 1.1e-10, 4e-24], ["hemoglobin, the red stuff of the blood,", 7e-11, 2.7e-23], ["a large protein", 4e-11, 2e-22], ["a small virus", 1.5e-11, 4e-21]] as const), heavy = r.pick([1e4, 2e4, 5e4, 1e5, 2e5]), a = heavy * 9.8, F = m * a, v = (D * F) / (K * T), mm = r.pick([1, 2, 5, 10]), secs = mm / 1000 / v, [unit, size] = clock(secs), value = secs / size;
      if (secs < 100 || secs > 6e5) return null;
      return {
        question: `In water at ${t} °C ${stuff} has D = ${num(D)} m²/s. Its mass, less that of the water it pushes aside, is ${num(m)} kg. In an ultracentrifuge everything seems ${num(heavy)} times as heavy as normal. How long does it take to drift ${mm} mm outward, in ${unit}? k = 1.381 × 10⁻²³ J per kelvin.`,
        right: { value, why: `The pull is ${num(F)} N and μ = D/(k T) = ${num(D / (K * T))}, so it drifts at ${num(v)} m/s. For ${mm} mm that is ${num(value)} ${unit}.` },
        wrong: [
          { value: value * heavy, why: `You used its normal weight. In the machine the pull is ${num(heavy)} times as strong.`, mistake: "stopped-early", work: [`F = ${num(m)} × 9.8 = ${num(m * 9.8)} N`] },
          { value: (mm / 1000) ** 2 / (2 * D) / size, why: "That is how long it takes to wander so far without any pull. Here it is dragged.", mistake: "first-suspect", work: [`x²/(2 D) = ${num((mm / 1000) ** 2 / (2 * D))} s`] },
          { value: value * 9.8, why: "You used the kilograms for the force. A force is mass times acceleration, and here that is 9.8 times the factor.", mistake: "stopped-early", work: [`F = ${num(m)} × ${num(heavy)} = ${num(m * heavy)}`] },
        ],
        typed: { unit, hint: "Pull first: mass × 9.8 × the factor. Then the drift speed D F/(k T), and then the time." },
        solution: [`The pull is ${num(m)} × 9.8 × ${num(heavy)} = ${num(F)} N.`, `From D comes the mobility: D/(k T) = ${num(D)} / ${par(K * T)} = ${num(D / (K * T))}.`, `The drift speed is μ F = ${num(v)} m/s.`, `At this speed the way of ${num(mm / 1000)} m takes ${num(mm / 1000)} / ${par(v)} = ${num(secs)} s, which is ${num(value)} ${unit}.`],
        sense: "In normal weight it would take thousands of times as long, and the wandering would mix everything up again before that.",
        proof: () => (mm / 1000) / solve((q) => fromPile(q / F, T) - D, v / 9, v * 9) / size,
      };
    }
    const T = r.pick([288, 290, 293, 295, 298, 300]), sec = r.pick([10, 20, 30, 60, 120]), rad = r.pick([0.2, 0.25, 0.3, 0.4, 0.5]), mu = 1 / (6 * Math.PI * 1e-3 * rad * 1e-6), x = round(Math.sqrt(2 * mu * K * T * sec) * 1e6, 3), F = r.pick([1, 2, 3, 5]) * 1e-14, v = round(mu * F * 1e6, 3), k = (x * 1e-6) ** 2 / (2 * sec) / ((v * 1e-6) / F) / T, who = r.pick(PEOPLE);
    return {
      question: `${who} drags a tiny bead through water with a force of ${num(F)} N, and it drifts at ${num(v)} micrometers per second. Then ${who} lets it wander. In ${sec} seconds it typically gets ${num(x)} micrometers away along one line. The water is at ${T} K. What value of Boltzmann's constant follows, in units of 10⁻²³ J per kelvin?`,
      right: { value: k * 1e23, why: `μ = ${num((v * 1e-6) / F)} and D = x²/(2 t) = ${num((x * 1e-6) ** 2 / (2 * sec))}. So k = D/(μ T) = ${num(k)} J per kelvin.` },
      wrong: [
        { value: k * 2e23, why: "The 2 is missing: x² = 2 D t.", mistake: "stopped-early", work: [`D = x²/t = ${num((x * 1e-6) ** 2 / sec)}`] },
        { value: (k * 2e23) / 3, why: "You put in 3/2 k T, the average energy of motion. For the spreading along one line it is D = μ k T.", mistake: "stopped-early", work: ["D = μ × 3/2 k T"] },
        { value: k * T * 1e23, why: `That is k T, in units of 10⁻²³ J. Divide by the ${T} K.`, mistake: "stopped-early", work: [`D/μ = ${num(k * T)}`] },
      ],
      typed: { unit: "× 10⁻²³ J/K", hint: "The dragging gives μ = v/F. The wandering gives D = x²/(2 t). And D = μ k T." },
      solution: [`Dragging: μ = v/F = ${num(v)} × 10⁻⁶ / ${par(F)} = ${num((v * 1e-6) / F)} m/s for each newton.`, `Wandering: D = x²/(2 t) = (${num(x)} × 10⁻⁶)² / (2 × ${sec}) = ${num((x * 1e-6) ** 2 / (2 * sec))} m²/s.`, `D = μ k T, so k = D/(μ T) = ${num((x * 1e-6) ** 2 / (2 * sec))} / (${num((v * 1e-6) / F)} × ${T}).`, `That gives ${num(k)} J per kelvin.`],
      sense: "Today's value is 1.381 × 10⁻²³. From it one gets the number of atoms in a gram. So a bead under a microscope has counted the atoms.",
      proof: () => solve((q) => { const D = (v * 1e-6 / F) * q * 1e-23 * T; return spread(D, sec) - x * 1e-6; }, 0.3, 6),
    };
  },
};

/** Gases with their width in nm, speed at 300 K in m/s, and the heat that one molecule takes up for each kelvin, in units of k. */
const HEATS = [["air", 0.37, 470, 2.5], ["nitrogen", 0.37, 475, 2.5], ["argon", 0.36, 400, 1.5], ["helium", 0.22, 1260, 1.5], ["neon", 0.26, 560, 1.5], ["hydrogen", 0.27, 1780, 2.5]] as const;

const heatCarried: Idea = {
  id: "heat-carried", name: "Fewer carriers with longer legs",
  spot: "Heat crosses a gap with gas in it: two panes, a thermos, a foam. The gas is thinned, warmed or replaced, and the question is what the heat does.",
  teach: [
    "Water is to be carried from a well to a fire. With 100 people crowded together, each can only pass a bucket on to the next one. With 50 people, each has to walk twice as far with it. Half as many carriers, but each one brings every bucket twice as far. In the end just as much water arrives.",
    "Molecules are such carriers. One from the warm side takes its bit of energy along for one free flight and then hands it on. In a gas at half the density there are half as many, but the flights are twice as long, for l = 1/(n σ). In κ = n c v l/3 the n and the l cancel: κ = c v/(3 σ). So the thinner air is as good a carrier as before.",
    "This goes on until the flights are as long as the gap. Then nobody can carry a bucket farther, because the wall is in the way. From there on fewer molecules do mean less heat, in proportion.",
    "So a thermos needs a really good vacuum. At normal pressure a flight is 70 nm. To make it as long as a gap of 5 mm the air has to be thinned about 70,000 times.",
  ],
  see: {
    demo: { plot: "thermos" },
    guess: "The gap is 5 mm. Go from 5 to 2 on the pressure scale, so pump out all but a thousandth of the air. How much less heat gets through? Say it first. Then go on to 0 and to −2.",
    saw: "At 2 it is still 96 percent, though only a thousandth of the air is left. At 0 it is 19 percent, for now the flights are longer than the gap. At −2 it is a fifth of one percent. All the gain lies in the last steps.",
  },
  plan: [
    "How long is a free flight now? 70 nm in ordinary air, and longer in proportion when the air is thinner.",
    "Compare it with the gap.",
    "Much shorter than the gap: the density does not matter. κ = c v/(3 σ).",
    "Longer than the gap: the wall ends the flight, and the heat goes with the number of molecules.",
    "Heat through a wall or a gap: κ × area × difference in temperature / thickness.",
  ],
  say: {
    ask: "I pumped nine tenths of the air out of my double window, and it keeps the room no warmer. Why?",
    points: ["A tenth of the molecules is left to carry heat", "But each one flies ten times as far before it hands its heat on", "The two cancel", "It helps only when the flights are as long as the gap"],
    model: "Because the molecules that are left make up for it. There are only a tenth as many, but with so few in the way each flies ten times as far and carries its heat ten times as far. So just as much gets across. That changes only when the flights get as long as the gap between the panes. Then the glass stops them, and from there on every bit of air that you pump out counts. For that you would have to take out nearly everything.",
  },
  step: "Carrying heat",
  before: { lesson: "gases", what: "how the speed of the molecules hangs together with the temperature" },
  make: (r, level): Made | null => {
    /** Heat carried through one wall: each molecule brings along the warmth of the place of its last hit. The hits are with others and, in a narrow gap, with the walls. */
    const carried = (n: number, l: number, v = 500, c = 1) => area((s) => 0.5 * n * c * v * s * (l * s), -1, 1, 400);
    if (level === 1) {
      if (r.chance(0.5)) {
        const f = r.pick([2, 3, 4, 5, 10, 20, 50, 100]), gap = r.pick([4, 5, 6, 8, 10, 12, 15, 20]), dens = r.chance(0.3) && f <= 10, [what, hot] = r.pick([["two panes of a window", "the warm pane"], ["the walls of a cold box", "the warm wall"], ["the two walls of a cheap flask", "the hot wall"], ["a radiator and a metal plate", "the radiator"]] as const), W = r.pick([20, 30, 40, 50, 60, 80, 100, 120]);
        return {
          question: `Between ${what} there is a gap of ${gap} mm with still air. Molecules of the air carry ${W} watts across from ${hot}. ${dens ? `Then air is pumped in until there is ${times(f)} as much` : `Then air is pumped out until only 1/${f} of it is left`}. How many watts do they carry now?`,
          right: { value: W, why: `${dens ? `${capital(times(f))} as many carriers` : `1/${f} of the carriers`}, but each flight is ${dens ? `1/${f} as long` : `${times(f)} as long`}. The two cancel, for the flights are still far shorter than the gap.` },
          wrong: [
            { value: dens ? W * f : W / f, why: `You counted the molecules. But each of them now carries its load ${dens ? `only 1/${f} as far` : `${times(f)} as far`}.`, mistake: "carriers-only", work: [dens ? `${W} × ${f} = ${num(W * f)}` : `${W} / ${f} = ${num(W / f)}`] },
            { value: dens ? W / f : W * f, why: "You counted only the length of the flights. The number of carriers has changed as well.", mistake: "stopped-early", work: [dens ? `${W} / ${f} = ${num(W / f)}` : `${W} × ${f} = ${num(W * f)}`] },
            { value: dens ? W * f * f : W / (f * f), why: "Both the number and the flights count, but they pull in opposite directions.", mistake: "carriers-only", work: [dens ? `${W} × ${f}² = ${num(W * f * f)}` : `${W} / ${f}² = ${num(W / (f * f))}`] },
          ],
          typed: { unit: "W", hint: "Two things change: how many carry, and how far each one carries its load." },
          solution: [`The number of carriers n becomes ${dens ? `${times(f)} as large` : `1/${f}`}.`, `The mean free path l = 1/(n σ) becomes ${dens ? `1/${f}` : `${times(f)} as long`}: about ${num(dens ? 70 / f : 70 * f)} nm, still nothing beside ${gap} mm.`, `The heat goes with n × l, and that has not changed: ${W} watts.`],
          sense: "Maxwell did not believe this at first. He and his wife tested the same thing with the friction of air, and it was true.",
          proof: () => (W * carried(dens ? f : 1 / f, meanFlight(dens ? f : 1 / f))) / carried(1, meanFlight(1)),
        };
      }
      const area2 = r.pick([0.5, 1, 1.5, 2, 3]), d = r.pick([5, 8, 10, 12, 15, 20]), dT = r.pick([10, 15, 20, 25, 30]), [stuff, kap] = r.pick([["still air", 0.026], ["argon", 0.018], ["still air", 0.026], ["krypton", 0.0095]] as const), P = (kap * area2 * dT) / (d / 1000);
      return {
        question: `A gap of ${d} mm is filled with ${stuff}, with κ = ${kap} watts per meter per degree. It is ${area2} m² large, and one side is ${dT} degrees warmer than the other. How much heat do the molecules carry across each second, in watts?`,
        right: { value: P, why: `The temperature falls by ${num(dT / (d / 1000), 4)} degrees per meter. Times κ and the area: ${kap} × ${num(dT / (d / 1000), 4)} × ${area2} = ${num(P)} W.` },
        wrong: [
          { value: P / 1000, why: "The thickness is still in millimeters. κ is for a fall of one degree per meter.", mistake: "units-lost", work: [`${kap} × ${area2} × ${dT} / ${d} = ${num(P / 1000)}`] },
          ...(area2 !== 1 ? [{ value: P / area2, why: `That is for one square meter. The gap has ${area2}.`, mistake: "stopped-early", work: [`${kap} × ${num(dT / (d / 1000), 4)} = ${num(P / area2)}`] }] : []),
          { value: kap * area2 * dT * (d / 1000), why: "You multiplied by the thickness. A thicker layer lets less heat through.", mistake: "upside-down", work: [`${kap} × ${area2} × ${dT} × ${num(d / 1000)}`] },
          { value: kap * area2 * dT, why: "You left out the thickness. It decides how steeply the temperature falls.", mistake: "stopped-early", work: [`${kap} × ${area2} × ${dT} = ${num(kap * area2 * dT)}`] },
        ],
        typed: { unit: "W", hint: "How many degrees does the temperature fall on each meter? Use the thickness in meters." },
        solution: [`The temperature falls by ${dT} degrees over ${num(d / 1000)} m. That is ${num(dT / (d / 1000), 4)} degrees per meter.`, `Through one square meter go ${kap} × ${num(dT / (d / 1000), 4)} = ${num((kap * dT) / (d / 1000))} watts, and through ${area2} m² ${num(P)} watts.`],
        sense: "A real window loses more than that. Heat also crosses as light, and in a wide gap the gas begins to circulate.",
        proof: () => { const n = 2.4e25, v = 470, l = 7e-8, c = (3 * kap) / (n * v * l); return (carried(n, l, v, c) * area2 * dT) / (d / 1000); },
      };
    }
    if (level === 2) {
      if (r.chance(0.55)) {
        const [gas, w, v0, c] = r.pick(HEATS), T = r.pick([200, 250, 300, 400, 500, 600]), v = round(v0 * Math.sqrt(T / 300), 3), sigma = round(Math.PI * w * w, 3), kap = (c * K * v) / (3 * sigma * 1e-18), value = kap * 1000, p = r.pick(["", ", in a flask at ordinary pressure,", ", in a tank at five times the ordinary pressure,", ", in a tube with a tenth of the ordinary pressure,"]);
        return {
          question: `In ${gas} at ${T} K${p} a molecule flies at ${num(v)} m/s and has a cross-section of ${num(sigma * 10)} × 10⁻¹⁹ m². It takes up ${c} k of energy for each degree, with k = 1.381 × 10⁻²³ J per kelvin. What does the simple theory give for κ, in thousandths of a watt per meter per degree?`,
          right: { value, why: `κ = c v/(3 σ) = ${num(c * K)} × ${num(v)} / (3 × ${num(sigma * 1e-18)}) = ${num(kap)}. The pressure drops out.` },
          wrong: [
            { value: value * 3, why: "The 3 is missing. Only a third of the slanted motion goes across the gap.", mistake: "stopped-early", work: [`${num(c * K)} × ${num(v)} / ${par(sigma * 1e-18)} = ${num(3 * kap)}`] },
            { value: value / c, why: `You took k for the energy that one molecule takes up. For ${gas} it is ${c} k for each degree.`, mistake: "stopped-early", work: [`1.381 × 10⁻²³ × ${num(v)} / (3 σ) = ${num(kap / c)}`] },
            ...(p.includes("five") ? [{ value: value * 5, why: "Five times as many molecules, but flights only a fifth as long. The pressure drops out.", mistake: "carriers-only", work: [`5 × ${num(value)} = ${num(5 * value)}`] }] : p.includes("tenth") ? [{ value: value / 10, why: "A tenth of the molecules, but flights ten times as long. The pressure drops out.", mistake: "carriers-only", work: [`${num(value)} / 10 = ${num(value / 10)}`] }] : []),
            { value: kap, why: "That is in watts per meter per degree. The question asks for thousandths of that.", mistake: "units-lost", work: [`κ = ${num(kap)}`] },
          ].slice(0, 4),
          typed: { unit: "thousandths of W/(m·K)", hint: "Put l = 1/(n σ) into κ = n c v l/3. What is left?" },
          solution: ["κ = n c v l/3, and l = 1/(n σ). So n cancels, and κ = c v/(3 σ).", `c = ${c} × 1.381 × 10⁻²³ = ${num(c * K)} J for each degree.`, `κ = ${num(c * K)} × ${num(v)} / (3 × ${num(sigma * 1e-18)}) = ${num(kap)} watts per meter per degree.`, `That is ${num(value)} thousandths.`],
          sense: `Real gases do two to three times better, because the quick molecules carry more and also fly farther with it. For air one measures 26 thousandths at 300 K.`,
          proof: () => { const n = 1e25; return carried(n, meanFlight(n * sigma * 1e-18), v, c * K) * 1000; },
        };
      }
      const [T1, T2] = r.pick([[300, 600], [300, 1200], [200, 400], [250, 500], [280, 350], [300, 450], [100, 400]] as const), f = r.pick([1, 1, 2, 5, 10]), value = Math.sqrt(T2 / T1), gas = r.pick(["Air", "Nitrogen", "Argon", "Helium"]), P = r.pick([4, 5, 6, 8, 10]);
      return {
        question: `${gas} in a closed vessel carries ${P} watts of heat across a gap, for a small difference in temperature between its sides. Then everything is heated from ${T1} to ${num(T2)} K${f > 1 ? `, and all but 1/${f} of the gas is let out` : ""}. The difference between the sides is the same as before. How many watts are carried now, by the simple theory with hard balls?`,
        right: { value: P * value, why: `κ = c v/(3 σ). ${f > 1 ? "The number of molecules drops out. " : ""}The speed v grows by √(${num(T2)}/${T1}) = ${num(value)}: ${P} × ${num(value)} = ${num(P * value)}.` },
        wrong: [
          { value: (P * T2) / T1, why: "The energy grows with the temperature, but the speed only with its root.", mistake: "lost-square", work: [`${num(T2)} / ${T1} = ${num(T2 / T1)}`, `${P} × ${num(T2 / T1)} = ${num((P * T2) / T1)}`] },
          ...(f > 1 ? [{ value: (P * value) / f, why: `1/${f} of the carriers, but each one flies ${times(f)} as far. The number drops out.`, mistake: "carriers-only", work: [`${num(P * value)} / ${f} = ${num((P * value) / f)}`] }] : []),
          { value: P, why: "The number of molecules does not matter, that is right. But they are faster now, and bring their load across more often.", mistake: "stopped-early", work: ["The density drops out, so nothing changes"] },
          { value: P / value, why: "Faster molecules carry more, not less.", mistake: "upside-down", work: [`${P} / ${num(value)} = ${num(P / value)}`] },
        ],
        typed: { unit: "W", hint: "κ = c v/(3 σ). Which of these letters depends on the temperature?" },
        solution: ["In κ = n c v l/3 the n cancels against l = 1/(n σ). So κ = c v/(3 σ).", `Of these only the speed changes. ½ m v² goes with T, so v goes with √T: √(${num(T2)} / ${T1}) = ${num(value)}.`, `${P} × ${num(value)} = ${num(P * value)} watts.`],
        sense: "Measured, it grows somewhat more than that, because quick molecules are harder to turn aside.",
        proof: () => (P * carried(1 / f, meanFlight(1 / f), 500 * value)) / carried(1, meanFlight(1), 500),
      };
    }
    if (r.chance(0.5)) {
      const [thing, gap] = r.pick([["the walls of a thermos flask", 5], ["the walls of a tank for liquid helium", 20], ["the panes of a vacuum window", 0.2], ["the walls of a thermos jug", 8], ["the walls of a steel bottle", 3], ["the walls of a pipe for liquid nitrogen", 30]] as const), k = r.pick([1, 1, 10, 100]), g = gap / 1000, p = (1e5 * 70e-9) / g / k;
      return {
        question: `At 100,000 Pa a molecule of air flies 70 nm between two hits. Between ${thing} there is a gap of ${gap} mm. To what pressure, in Pa, must the air be pumped down until its free path is ${k === 1 ? "just as long as the gap, so that pumping begins to help" : `${k} times as long as the gap`}?`,
        right: { value: p, why: `The path must become ${num(g * k)} m, which is ${num((g * k) / 70e-9)} times 70 nm. So the pressure is 100,000 Pa divided by this, ${num(p)} Pa.` },
        wrong: [
          { value: p * 1000, why: "A factor of a thousand was lost. 70 nm is 7 × 10⁻⁸ m, and the gap has to be in meters as well.", mistake: "units-lost", work: [`${num(p * 1000)} Pa`] },
          { value: (g * k) / 70e-9, why: "That is how many times the air must be thinned. The question asks for the pressure that is left.", mistake: "stopped-early", work: [`${num(g * k)} / (7 × 10⁻⁸) = ${num((g * k) / 70e-9)}`] },
          ...(k > 1 ? [{ value: p * k, why: `There the path is as long as the gap. It should be ${k} times as long.`, mistake: "stopped-early", work: [`100,000 × 7 × 10⁻⁸ / ${par(g)} = ${num(p * k)} Pa`] }, { value: p * k * k, why: "A longer path needs a lower pressure, not a higher one.", mistake: "upside-down", work: [`${num(p * k)} × ${k} = ${num(p * k * k)} Pa`] }] : [{ value: 1e5 * Math.sqrt(70e-9 / g), why: "The path goes with one divided by the density. No root belongs there.", mistake: "lost-square", work: [`100,000 × √(${num(70e-9 / g)})`] }]),
        ],
        typed: { unit: "Pa", hint: "Half the pressure gives twice the path. How many times 70 nm must it be?" },
        solution: [`The path should be ${k === 1 ? "" : `${k} × ${par(g)} = `}${num(g * k)} m.`, `In ordinary air it is 7 × 10⁻⁸ m. So it must become ${num((g * k) / 70e-9)} times as long.`, "At one temperature the density goes with the pressure, and the path goes as one divided by it.", `So the pressure must be 100,000 / ${par((g * k) / 70e-9)} = ${num(p)} Pa.`],
        sense: k === 1 ? "Far above this pressure all the pumping is in vain. Far below it every step helps in proportion." : `Here the air carries only about 1/${k} of what it did at the start, or somewhat less.`,
        proof: () => solve((q) => Math.log(meanFlight(q / 1e5 / 70e-9)) - Math.log(g * k), p / 7, p * 5),
      };
    }
    const pore = r.pick([5, 10, 15, 20, 25, 30, 35, 50, 70, 100, 140]), share = r.pick([1, 1, 0.5, 0.2, 0.1]), l = 70 / share, both = 1 / (1 / l + 1 / pore), value = both / l, [foam, room] = r.pick([["Porous glass", "holes"], ["A light insulating powder", "gaps"], ["An aerogel, the lightest solid stuff there is,", "holes"]] as const);
    return {
      question: `${foam} has ${room} of only ${pore} nm. In open air ${share === 1 ? "at ordinary pressure" : `at ${share === 0.5 ? "half" : share === 0.2 ? "a fifth" : "a tenth"} of the ordinary pressure`} a molecule flies ${num(l)} nm before it hits another one. In the ${room} it also hits a wall about once every ${pore} nm of its way. By what percentage is the heat that the air carries there less than in open air of the same density?`,
      right: { value: 100 * (1 - value), why: `The hits add up: 1/${num(l)} + 1/${pore} on each nanometer, so a flight is only ${num(both)} nm instead of ${num(l)}. The heat goes with n × l, and that falls by ${num(100 * (1 - value))} percent.` },
      wrong: [
        { value: 100 * value, why: "That is how much is left. The question asks how much less it is.", mistake: "stopped-early", work: [`${num(both)} / ${num(l)} = ${num(value)}`] },
        ...(pore < l ? [{ value: 100 * (1 - pore / l), why: `You let the flights end only at the walls. But hits with other molecules cut them short as well.`, mistake: "stopped-early", work: [`${pore} / ${num(l)} = ${num(pore / l)}`] }] : []),
        { value: 0, why: "The number of molecules drops out only as long as nothing but other molecules ends a flight. Here the walls are closer than that.", mistake: "first-suspect", work: ["The heat does not depend on the density, so nothing changes"] },
      ],
      typed: { unit: "%", hint: "How many hits are there on each nanometer of the way, with molecules and with walls together? One divided by that is the new flight." },
      solution: [`On each nanometer there are 1/${num(l)} hits with molecules and 1/${pore} with walls: ${num(1 / l)} + ${num(1 / pore)} = ${num(1 / l + 1 / pore)}.`, `So a flight is 1 / ${num(1 / l + 1 / pore)} = ${num(both)} nm long, instead of ${num(l)} nm.`, "There are as many carriers as before, but each brings its load less far. The heat goes with the flight.", `It is ${num(both)} / ${num(l)} = ${num(value)} of the old one, so ${num(100 * (1 - value))} percent less.`],
      sense: "This is how a solid can keep heat better than still air does. The flights end at walls that are closer than the next molecule.",
      proof: () => 100 * (1 - carried(1, meanFlight(1 / l + 1 / pore)) / carried(1, meanFlight(1 / l))),
    };
  },
};

/** The numbers in a line of work, as they are written: "0.75", "1,200" and "3 × 10⁸". */
const written = (line: string): string[] => line.match(/−?(?:[\d,.]*\d × )?10[⁻⁰¹²³⁴-⁹]+|−?[\d,.]*\d/g) ?? [];
/**
 * Wrong work is of use only if it ends in the very number that was typed. Where the last line stops one step before that, because it was an
 * intermediate number, another unit or only words, this adds the end.
 */
const toTheEnd = (idea: Idea): Idea => ({
  ...idea,
  make: (r, level) => {
    const made = idea.make(r, level);
    if (!made?.typed) return made;
    const { unit } = made.typed;
    const end = (n: number) => (unit === "times" ? `a factor of ${num(n)}` : unit === "%" ? `${num(n)} percent` : `${num(n)} ${n === 1 && /^[a-z]{4,}s$/.test(unit) ? unit.slice(0, -1) : unit}`);
    return { ...made, wrong: made.wrong.map((w) => (w.work && typeof w.value === "number" && !written(w.work.at(-1)!).includes(num(w.value)) ? { ...w, work: [...w.work, `That gives ${end(w.value)}`] } : w)) };
  },
});

export const coach: LessonCoach = {
  lesson: "diffusion", mistakes, ideas: [noMemory, freePath, drift, downhill, bentCurve, spreadTime, dragAndWander, heatCarried].map(toTheEnd),
  questions: {
    // The average time between hits is τ. A certain molecule has already flown for 3τ without a hit.
    "7pdnvc": {
      idea: "no-memory", level: 1, options: [{ mistake: "overdue" }, null, { mistake: "overdue" }],
      solution: ["In every tiny moment dt the chance of a hit is dt/τ. It depends on how many molecules are in front of it, and not on what has been.", "So after 3 τ it is in the same position as one that was hit a moment ago.", "And that one flies for τ, on average. So another τ."],
      sense: "Only 5 percent of all flights last as long as 3 τ. But of those that do, again 37 percent go on for a further τ or more.",
    },
    // What is the mean free path from this simple formula, in nanometers?
    "1os7m0g": {
      idea: "free-path", level: 1,
      typed: [
        { value: 1e7, why: "That is n σ, the number of hits on each meter of the way. The length of one flight is one divided by it.", mistake: "upside-down", work: ["2.5 × 10²⁵ × 4 × 10⁻¹⁹ = 10⁷"] },
        { value: 70.7, why: "You counted that the others move too. That is nearer to the truth, but the question asks for the simple formula, in which they stand still.", mistake: "stopped-early", work: ["100 / √2 = 70.7"] },
        { value: 0.1, why: "A power of ten was lost. 10⁻⁷ m is 100 × 10⁻⁹ m.", mistake: "units-lost", work: ["10⁻⁷ m = 0.1 nm"] },
        { value: 25, why: "You made the target four times as large. σ is already the area for two centers that hit, so it goes in as it is.", mistake: "own-size", work: ["σ × 4 = 1.6 × 10⁻¹⁸ m²", "l = 25 nm"] },
      ],
      solution: ["The flying molecule clears a tube with the end σ. A length l of it holds n σ l other molecules.", "The flight ends when that number is about one, so l = 1/(n σ).", "n σ = 2.5 × 10²⁵ × 4 × 10⁻¹⁹ = 10⁷ for each meter.", "l = 1/10⁷ = 10⁻⁷ m, and that is 100 nm."],
      sense: "It is some 300 times the width of a molecule. So a gas is mostly empty, and still nobody gets far in it.",
    },
    // An ion feels a force of 1.6 × 10⁻¹⁵ N. What is its drift speed?
    b76ygs: {
      idea: "drift", level: 1,
      typed: [
        { value: 2.5, why: "The half would be right if all flights were equally long. They come by chance, and the long ones make up for it.", mistake: "equal-flights", work: ["½ × F τ/m = 2.5 m/s"] },
        { value: 3.33e10, why: "That is the acceleration, the speed it would gain in a whole second. It is hit long before that.", mistake: "keeps-gaining", work: ["1.6 × 10⁻¹⁵ / (4.8 × 10⁻²⁶) = 3.33 × 10¹⁰"] },
        { value: 500, why: "That is about its random speed, to and fro. The drift is the small part that the force adds.", mistake: "straight-flight", work: ["Molecules move at about 500 m/s"] },
        { value: 0.2, why: "The fraction is turned over. A larger force must give more drift, and a larger mass less.", mistake: "upside-down", work: ["m / (F τ) = 0.2"] },
      ],
      solution: ["Between two hits the ion gains F/m = 1.6 × 10⁻¹⁵ / (4.8 × 10⁻²⁶) = 3.33 × 10¹⁰ m/s each second.", "At a typical moment its last hit was τ = 1.5 × 10⁻¹⁰ s ago. Every hit wipes out what it had gained.", "So the drift is 3.33 × 10¹⁰ × 1.5 × 10⁻¹⁰ = 5 m/s."],
      sense: "It rushes about at 500 m/s. The drift of 5 m/s on top of that is as fast as a bicycle.",
    },
    // You pump out half of the ordinary gas but leave all the ions in. What happens to the current?
    "1c3h0dw": {
      idea: "drift", level: 2, options: [{ mistake: "carriers-only" }, { mistake: "carriers-only" }, null],
      solution: ["The current is carried by the ions, and there are as many of them as before.", "The ordinary gas is only in the way. With half of it gone, the ions fly twice as long between hits.", "So τ is twice as large, and the drift speed F τ/m as well.", "Twice the drift gives twice the current."],
      sense: "That is why the glow in a neon tube needs thin gas. In thick gas the charges hardly get going.",
    },
    // After a while, n falls in a straight line from one end of the pipe to the other. What happens in the middle?
    s0wcsi: {
      idea: "bent-curve", level: 2, options: [{ mistake: "steady-means-still" }, { mistake: "one-stream" }, null],
      solution: ["Is there a flow? The number falls from left to right, so there is a slope, and with it a flow: J = −D dn/dx.", "Does the number change? Then more would have to come into a slice than go out.", "A straight line has the same slope on both sides of the slice. So as much comes in as goes out.", "Perfume flows through all the time, and the number in the middle stays."],
      sense: "Close the pipe at one end, and it is over: then it fills up until all is even.",
    },
    // In perfectly still water a dye spreads 2 mm in 1 hour. How many hours does it need to spread 1 cm?
    "1xrj5py": {
      idea: "spread-time", level: 1,
      typed: [
        { value: 5, why: "Five times as far, but not five times as long. The walker keeps undoing its own way, so the time goes with the square.", mistake: "time-with-distance", work: ["10 mm / 2 mm = 5", "5 × 1 hour = 5 hours"] },
        { value: 0.25, why: "You compared 1 with 2 and forgot the units. 1 cm is 10 mm, five times as far as 2 mm.", mistake: "units-lost", work: ["(1/2)² = 0.25"] },
        { value: 2.24, why: "The root belongs to the other question, how far it gets in a given time. For the time you need the square.", mistake: "lost-square", work: ["√5 = 2.24"] },
        { value: 100, why: "You squared the 10 mm. What counts is how many times as far it is, compared with the 2 mm.", mistake: "stopped-early", work: ["10² = 100"] },
      ],
      solution: ["1 cm is 10 mm, and that is 5 times 2 mm.", "Width² = 2 D t, so the time goes with the square of the distance.", "5² = 25 times as long: 25 hours."],
      sense: "For 10 cm it would be a hundred times as long again, more than three months. Without stirring nothing gets mixed.",
    },
    // Take a mean free path of 7 × 10⁻⁸ m and a speed of 500 m/s. What is D = l v/3, in square millimeters per second?
    "1lw3vs1": {
      idea: "flow-downhill", level: 1,
      typed: [
        { value: 35, why: "The 3 is missing. Only one of the three directions of space goes across the wall.", mistake: "stopped-early", work: ["7 × 10⁻⁸ × 500 = 3.5 × 10⁻⁵ m²/s, or 35 mm²/s"] },
        { value: 0.01167, why: "1 m² is a million mm², and not a thousand. With an area each step in the unit counts twice.", mistake: "units-lost", work: ["1.17 × 10⁻⁵ × 1,000 = 0.0117"] },
        { value: 17.5, why: "You took half of l v, because half of them fly each way. But the other half brings its news from the other side, and together that is l v again. The 3 comes from the slanted flights.", mistake: "one-stream", work: ["3.5 × 10⁻⁵ / 2 = 1.75 × 10⁻⁵ m²/s, or 17.5 mm²/s"] },
        { value: 1.167e-5, why: "That is in square meters per second. The question asks for square millimeters.", mistake: "units-lost", work: ["7 × 10⁻⁸ × 500 / 3 = 1.17 × 10⁻⁵"] },
      ],
      solution: ["l v / 3 = 7 × 10⁻⁸ × 500 / 3 = 1.17 × 10⁻⁵ m²/s.", "1 m² is 1,000 mm × 1,000 mm = 10⁶ mm².", "So D = 1.17 × 10⁻⁵ × 10⁶ = 11.7 mm² per second."],
      sense: "Measured, it is nearer to 20 for air. A picture with one average flight and one average speed cannot be much better than that.",
    },
    // A certain molecule is dragged along only a tenth as easily as in water. How fast does it diffuse there?
    "134q4km": {
      idea: "drag-and-wander", level: 1, options: [null, { mistake: "two-separate" }, { mistake: "two-separate" }],
      solution: ["Dragged a tenth as easily means that the mobility μ is a tenth of what it is in water.", "D = μ k T, and the temperature is the same.", "So D is a tenth as well. The shape of the molecule is already contained in μ."],
      sense: "In a time ten times as long it gets just as far as in water.",
    },
    // You pump out nine tenths of the air between two panes. By how much does the heat carried by the air go down?
    "10yms31": {
      idea: "heat-carried", level: 1, options: [null, { mistake: "carriers-only" }, { mistake: "carriers-only" }],
      solution: ["A tenth of the molecules is left, so there are a tenth as many carriers.", "With a tenth in the way each one flies ten times as far: 0.7 thousandths of a millimeter instead of 0.07.", "That is still nothing beside 5 mm, so no flight ends at the glass.", "A tenth of the carriers, each with ten times the reach: the heat stays as it was."],
      sense: "It begins to go down when a flight gets as long as the gap. For 5 mm the air would have to be thinned about 70,000 times.",
    },
    // Flatworms have no lungs and no blood vessels. All the big ones are flat and thin. Why?
    "1dcbpzz": {
      idea: "spread-time", level: 2, options: [{ mistake: "first-suspect" }, null, { mistake: "first-suspect" }],
      solution: ["Without lungs and blood the oxygen has to get to every cell by diffusion, from the skin inward.", "The time for that goes with the square of the distance. A tenth of a millimeter takes a few seconds, and a centimeter takes many hours.", "In a flat body every cell is close to the skin, however long and wide the worm is.", "So it can grow long and wide, but not thick."],
      sense: "Your own body has the same problem, and solves it with blood vessels that run within a few hundredths of a millimeter of nearly every cell.",
    },
  },
};
