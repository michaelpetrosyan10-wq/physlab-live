/** The coach for "Diffusion": free flights, drift in a field, spreading, and heat in a gas. */
import { area, type Case, fromCases, slope, solve } from "../tools";
import type { Random } from "../random";
import type { Idea, LessonCoach, Level, Made, Mistake } from "../types";
import { an, capital, num, PEOPLE, raised, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "overdue", habit: "everyday", name: "Thought it was overdue, or lucky",
    thinking: "It's already gone on longer than usual, so it feels as if the next hit must be close, or as if this one is just lucky. With buses and people that kind of feeling is often right.",
    why: [
      "Roll a die until you get a six. On average that takes six rolls. Say you've rolled ten times and still haven't seen one. How many more will it take, on average? Still six, because the die has no idea what it showed before.",
      "A flying molecule is like that die. The others are scattered in front of it just as they were at the start, and nothing in it or around it keeps track of how long it's been flying.",
    ],
    fix: "Ask what could possibly remember the past. If nothing can, start the clock again right now.",
    always: "No memory: from any moment on, the average wait is the same.",
  },
  {
    id: "same-amount", habit: "scaling", name: "Took away the same amount each time",
    thinking: "You saw how many were lost in the first stretch, so you took away the same number in the next one. A stack of plates or a bank account often does shrink like that.",
    why: [
      "Out of 100 molecules, 63 get hit within the first mean free path. If another 63 got hit in the second one, you'd have fewer than none left.",
      "Only the ones that are still flying can be hit. In the second stretch there are just 37 of those, and again 63 percent of them get hit, which is 23. So it's the fraction that stays the same, not the number.",
    ],
    fix: "For every equal stretch, multiply by the same fraction instead of subtracting the same number.",
    always: "You lose the same fraction each time, never the same amount.",
  },
  {
    id: "equal-flights", habit: "part", name: "Treated all flights as equally long",
    thinking: "You figured that every flight lasts about the average. Then half of them would get past it, the speed gained would average out to half its top value, and the average square would be l². If the flights really were all alike, you'd be right.",
    why: [
      "Say the gaps between buses are 2 minutes and 18 minutes in turn, so 10 on average. If you show up at a random moment, you'll nearly always land in a long gap, and there you wait 9 minutes on average. Overall it comes to 8.2 minutes, not 5.",
      "It's the same with molecules. A few flights are very long, and those count for more, both in the time you spend in them and in the square. With random hits they make up exactly for the half, and they double the average square. They also pull the average up, so only 37 percent of the flights reach it.",
    ],
    fix: "When hits come at random, the last one was τ ago on average, not τ/2. And the average of the squares is 2 l², not l².",
    always: "The long flights count for more: F τ/m without a half, and 2 l².",
  },
  {
    id: "keeps-gaining", habit: "limits", name: "Let it gain speed forever",
    thinking: "A steady force gives a steady acceleration. That's Newton's law, and it's right. So it seems that the speed should keep growing for as long as the force acts.",
    why: [
      "Drop a feather. The Earth pulls on it the whole time, and yet after a moment it sinks at a steady speed, because it keeps bumping into air.",
      "Between two hits the ion does gain speed, just as Newton says. But every hit sends it off in a random direction, and what it had gained is lost. So the pull only gets a time τ to work with, and then it has to start over.",
    ],
    fix: "Let the force work only for the time between two hits, about τ. What you get is a steady drift.",
    always: "Each hit wipes out the gain, so a steady force gives a steady speed.",
  },
  {
    id: "carriers-only", habit: "part", name: "Counted the carriers, not their reach",
    thinking: "You looked at how many carriers there are: fewer of them carry less, and the same number carry the same. That's true, but it's only half the story. The other half is how far each one gets now that the gas has changed.",
    why: [
      "Send out letters with 100 messengers who can hardly squeeze through the crowd, and then with 50 when the streets are half as full. Each of the 50 now gets twice as far with his bag, so just as much mail gets through.",
      "In a gas, the molecules themselves are the crowd. Take half of them away, and the rest fly twice as far between hits, since l = 1/(n σ).",
    ],
    fix: "When the density changes, ask two questions: how many carriers are there, and how far does each one fly?",
    always: "Fewer molecules, but longer flights. Always look at both.",
  },
  {
    id: "steady-means-still", habit: "change", name: "Thought steady means nothing moves",
    thinking: "The number at this place doesn't change, so it looks as if nothing is flowing there. When a pond keeps its level, we think of still water too.",
    why: [
      "Look at a river. Under a bridge the water stands at the same height all day, and yet tons of it go by every second. The level is steady because as much arrives as leaves.",
      "The slope of n tells you if something flows. The number changes only if the flow coming in is different from the flow going out. Those are two different questions.",
    ],
    fix: "First look at the slope: is there a flow? Then compare the flow in with the flow out: does the number change?",
    always: "A slope makes a flow. Only a bend in the curve makes a change.",
  },
  {
    id: "time-with-distance", habit: "scaling", name: "Let the time grow evenly with distance",
    thinking: "Five times as far takes five times as long. That's right for a walk, a car or a sound, so it's the first thing that comes to mind.",
    why: [
      "Toss a coin and take one step left or right each time. After 4 tosses you're typically 2 steps away, and after 100 tosses 10 steps. So getting 5 times as far took 25 times as many steps.",
      "A molecule keeps undoing its own progress. So its distance grows only as the square root of the time, and the time grows as the square of the distance.",
    ],
    fix: "Take how many times as far it is and square that. That's how many times as long it takes.",
    always: "Diffusion: five times as far takes twenty-five times as long.",
  },
  {
    id: "one-stream", habit: "part", name: "Saw only one of the two streams",
    thinking: "The crowd moves from full to empty, so you pictured one stream in one direction, as if something were driving the molecules there. It's easy to miss what's coming the other way, or what's happening on the other side.",
    why: [
      "Put 100 blindfolded people on the left half of a field and let them all take random steps. After a while some are on the right. Nobody wanted to go there, and some even came back. There were just more people on the left who could cross.",
      "Each molecule goes left as often as right. More of them cross from the full side only because more start there, and the flow is just the difference. A slice of gas has two sides as well: what comes in on one goes out on the other, and you need both to know how the number changes.",
    ],
    fix: "Count both sides: how many come, and how many go? And let every single one wander at random.",
    always: "Two streams cross every wall. Look at both of them.",
  },
  {
    id: "straight-flight", habit: "limits", name: "Used one free flight for the whole trip",
    thinking: "Molecules fly at 500 m/s, and distance divided by speed gives the time. For anything that flies straight ahead, that's exactly right.",
    why: [
      "Your own nose can check this. If somebody peels an orange at the other end of a room with no draft, it takes minutes before you notice, not a hundredth of a second.",
      "In air the straight flight ends after 70 billionths of a meter, and the next one goes off in a random direction. Getting just one millimeter away like that takes some 300 million flights.",
    ],
    fix: "First ask if the distance is longer than one free flight. If it is, use the random walk: width² = 2 D t.",
    always: "The speed only counts until the next hit.",
  },
  {
    id: "upside-down", habit: "sums", name: "Turned it upside down",
    thinking: "You had the right numbers and the right idea, but you multiplied where you should divide, or ended up with one divided by the answer.",
    why: [
      "Test it with something extreme. If the molecules were huge, the flights would have to be short, and if there were hardly any gas, they'd have to be long. If your formula says the opposite, it's upside down.",
      "Units help too. One divided by a length isn't a length. n σ is a number per meter, so only 1/(n σ) can be a distance.",
    ],
    fix: "Say in words which way it should go: does more of this mean more or less of that?",
    always: "Make one number huge and see if the answer moves the right way.",
  },
  {
    id: "units-lost", habit: "units", name: "Lost track of a unit",
    thinking: "You did the right calculation with a number in the wrong unit. That happens easily here, where meters, millimeters and billionths of a meter all meet, and Celsius meets kelvin.",
    why: [
      "Picture one square meter as a floor tile, a thousand by a thousand millimeters. So 1 m² is a million mm², not a thousand. With areas, every step in the unit counts twice.",
      "It helps to remember a few sizes: a free flight in air is about 70 nm, and D is about 20 mm²/s in air and 0.002 mm²/s in water. Then an answer that's a thousand times off can't hide.",
      "Temperatures have a trap of their own. 20 °C is 293 K, so if you put the 20 into k T, it comes out nearly fifteen times too small.",
    ],
    fix: "Turn everything into meters, seconds and kelvin first. Change the unit only in the last line, and square the step if it's an area.",
    always: "Meters, seconds and kelvin first, and the unit they want at the very end.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "Most of what you did is right. But this number comes from the middle of the calculation, with a piece still missing, or it answers a question right next door. The last sentence asks for something else.",
    why: [
      "The width squared isn't the width. If width² is 25 mm², the spot is 5 mm wide, and you can hold a ruler up to it. No ruler shows square millimeters.",
      "Say each number with its name and its unit: this is the area of the target, this is the force, this is how many times as far it is. Then you'll hear whether it's what they asked for.",
    ],
    fix: "Name your number with its unit, and compare it with the last sentence of the question.",
    always: "Name your number, then read the question once more.",
  },
  {
    id: "own-size", habit: "part", name: "Forgot that both have a size",
    thinking: "You used the area of one molecule as the target. That would be right if the one that's flying were just a point.",
    why: [
      "Slide two coins toward each other on a table and stop when they touch. Their centers are now two radii apart, one from each coin.",
      "So the flying molecule hits as soon as its center comes within 2 r of another center. The target has a radius of 2 r, and its area is four times that of a single molecule.",
    ],
    fix: "Draw a circle around the center of the target with a radius of 2 r, the full width of a molecule.",
    always: "The target is π times the full width squared.",
  },
  {
    id: "lost-square", habit: "scaling", name: "Lost a square or a square root",
    thinking: "Twice as much of one thing, twice as much of the other. Most things work like that. But here there's an area, a slant or a random walk involved, and that brings in a square or a square root.",
    why: [
      "Hold up a sheet of paper, and then one that's twice as wide and twice as high. It hides four times as much of the wall. In the same way, molecules of twice the width are four times as easy to hit.",
      "Speeds are like that too. Energy goes as v², so four times the temperature makes molecules only twice as fast.",
    ],
    fix: "Before you scale anything, write the power next to it: width², the square root of time, the square root of temperature.",
    always: "Find the power first, and only then double something.",
  },
  {
    id: "two-separate", habit: "names", name: "Thought one thing was two",
    thinking: "Being dragged by a force and wandering without one seem like two different things. So it looks as if the number for one can't tell you anything about the other.",
    why: [
      "Think of a crowded fair. The crowd that slows you down when you want to get somewhere is the same crowd that jostles you around when you just stand there.",
      "In a closed box under a steady pull, the molecules pile up until nothing changes anymore. Then the drift down and the wandering up must cancel exactly, and that's only possible if D = μ k T, for any kind of molecule.",
    ],
    fix: "Whenever you know one of the two numbers, get the other one from D = μ k T.",
    always: "Whatever slows the drift also breaks up the wandering: D = μ k T.",
  },
  {
    id: "first-suspect", habit: "cause", name: "Went with the nearest reason",
    thinking: "Something in the story sounds like a reason, such as the weight, the shape or the voltage, and in other stories it really is one. So you went with it before testing whether it can do the job here.",
    why: [
      "Take the flatworm, and test its weight. An earthworm weighs more than most flatworms, and yet it's round and crawls very well. So weight can't be what keeps a flatworm flat. But an earthworm has blood to carry its oxygen, and a flatworm doesn't.",
      "A good reason has to pass a test like that: change this one thing alone, and picture whether the rest would follow.",
    ],
    fix: "Go back to the rule from the lesson, and ask which quantity in it has changed in this story.",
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

const WAITS = [["A molecule in air", 0.14, "billionths of a second"], ["A molecule in a poor vacuum", 1.4, "thousandths of a second"], ["An electron in a copper wire", 0.025, "trillionths of a second"], ["A helium atom in a balloon", 0.15, "billionths of a second"], ["An atom in a cloud between the stars", 30, "years"], ["An ion in a flame", 0.6, "billionths of a second"]] as const;
/** The average length of flights of which a share is lost in every meter, from the area under the curve of those still flying. */
const meanFlight = (perMeter: number): number => area((x) => Math.exp(-perMeter * x), 0, 25 / perMeter, 1200);

const noMemory: Idea = {
  id: "no-memory", name: "Random hits, no memory",
  spot: "How many are still flying after some time or distance, how much longer one will fly, or how much of a beam gets through.",
  teach: [
    "Take a die and roll it until you get a six. Each roll has the same chance, one in six, and that's all there is to know. Now picture 600 people who are all doing this. After the first roll about 100 are out and 500 go on. After the second, about 83 more are out, a sixth of the 500. The same fraction goes each time, so the numbers get smaller and smaller.",
    "A molecule rolls a die like that in every tiny moment. In a time dt the chance of a hit is dt/τ, and anything that loses the same fraction in every equal step falls off as an exponential: e^(−t/τ). After one τ, 37 percent are still free. After two it's 37 percent of those, which is 13.5, and after three it's 5 percent.",
    "Now ask how much longer a molecule will last if it's still flying after 3 τ. It's rolling the same die as at the start, so the answer is also the same: another τ, on average.",
    "Distance works the same way, with l in place of τ. So does a beam: each thin slice of gas takes out the same fraction of whatever reaches it. That's how people measure how big the targets are.",
  ],
  see: {
    demo: { plot: "freepath" },
    guess: "With the first settings the mean free path is 67 nm. Read off how many are still flying at 67 nm, and then at 134 nm. Of the ones that made it past the first 67 nm, what fraction makes it past the next 67?",
    saw: "There are 37 percent left at 67 nm and 13.5 percent at 134 nm. And 13.5 out of 37 is 37 percent again. The ones that had been lucky so far were no luckier afterward, and no less lucky either.",
  },
  plan: [
    "How many τ, or how many l, have gone by? Divide.",
    "The fraction still free is e to minus that number.",
    "For several stretches in a row, multiply the fractions.",
    "Going backward, ln of the fraction tells you how many l it was.",
    "Is the question about one that's still flying? Start the clock again.",
  ],
  say: {
    ask: "A molecule has flown five times as long as usual without a hit. Surely the next hit must come soon?",
    points: ["The molecule keeps no record of its past", "The others are scattered in front of it as before", "The chance of a hit in the next moment is always the same", "So on average it flies on for another τ"],
    model: "No. It's been lucky so far, but nothing remembers that. The chance of being hit in the next moment depends only on what's in front of it now, and that's the same as for any other molecule. It's like a die: after ten rolls without a six, a six is no more likely than before. So on average it flies on for another τ, just like one that was hit a moment ago.",
  },
  step: "How long until the next hit?",
  before: { lesson: "probability", what: "chance, averages, and why coins have no memory" },
  make: (r, level): Made | null => {
    if (level === 1) {
      if (r.chance(0.5)) {
        const [who, tau, unit] = r.pick(WAITS), m = r.pick([0.5, 2, 3, 4, 5, 10]), flown = round(tau * m, 4), right = `About ${num(tau)} ${unit}, the same as at the start`;
        return {
          question: `${who} flies for ${num(tau)} ${unit} between two hits, on average. This one has already flown for ${num(flown)} ${unit} without a hit. How much longer will it fly, on average?`,
          right: { text: right, value: right, why: "The chance of a hit in the next moment is always the same, because nothing keeps track of the time before." },
          wrong: [
            m < 1
              ? { text: `About ${num(tau - flown)} ${unit}, the rest of its average`, value: "rest", why: "The average isn't an allowance that gets used up. The flight still ahead is as long, on average, as it was at the start.", mistake: "overdue", work: [`${num(tau)} − ${num(flown)} = ${num(tau - flown)}`] }
              : { text: "Hardly any longer, because it's overdue for a hit", value: "overdue", why: "The other molecules don't know that they've missed it so far. They're scattered in front of it as before.", mistake: "overdue", work: [`${num(flown)} is already ${m === 2 ? "twice" : `${m} times`} the average`] },
            m < 1
              ? { text: `About ${num(tau + flown)} ${unit}`, value: "all", why: "That's how long this flight will have lasted in the end, on average. The question is how much longer it goes on from now.", mistake: "stopped-early", work: [`${num(flown)} + ${num(tau)} = ${num(tau + flown)}`] }
              : { text: `About ${num(flown)} ${unit}, since it's clearly a lucky one`, value: "lucky", why: "Its past tells you nothing about what's ahead of it. Luck isn't something it carries along.", mistake: "overdue" },
          ],
          solution: ["In each tiny moment the chance of a hit is dt/τ. That depends on what's in front of the flyer, not on its past.", `So the clock starts again at every moment, and the average wait is the whole ${num(tau)} ${unit} again.`],
          sense: "Try it with a die. After five rolls without a six, count how many more it takes, and do that many times. You'll get six on average.",
          // Of those still free after m, how long do they go on? Add up the shares that are still there later.
          proof: () => { const more = area((t) => Math.exp(-t), m, m + 40, 20000) / Math.exp(-m); return Math.abs(more - 1) < 0.001 ? right : "another time"; },
        };
      }
      const k = r.pick([0.5, 1, 1.5, 2, 2.5, 3]), time = r.chance(0.5), [who, tau, unit] = r.pick(WAITS), l = r.pick([70, 150, 200, 7, 12]), x = round((time ? tau : l) * k, 4), share = 100 * Math.exp(-k), lin = 100 - 63.2 * k;
      return {
        question: time ? `${who} gets hit after ${num(tau)} ${unit}, on average. What percent of all flights last longer than ${num(x)} ${unit}?` : `In a gas the mean free path is ${l} ${l > 50 ? "nm" : "mm"}. What percent of the molecules fly farther than ${num(x)} ${l > 50 ? "nm" : "mm"} without a hit?`,
        right: { value: share, why: `That's ${k === 1 ? "exactly" : `${k} times`} the average, and e^(−${k}) = ${num(share / 100)}.` },
        wrong: [
          { value: 100 - share, why: "That's the fraction that has been hit by then. The question is about the ones that are still free.", mistake: "stopped-early", work: [`100 − ${num(share)} = ${num(100 - share)}`] },
          ...(lin > 1 ? [{ value: lin, why: "You let the same number get hit in every equal stretch. But only the ones that are left can be hit.", mistake: "same-amount", work: [`${k} × 63.2 = ${num(63.2 * k)}`, `100 − ${num(63.2 * k)} = ${num(lin)}`] }] : []),
          { value: 100 * 0.5 ** k, why: "You figured that half of them are gone after one average. But a few very long flights pull the average up, so by then only 37 percent are left, not 50.", mistake: "equal-flights", work: [k === 1 ? "Half of them get past the average" : `One half for each average: 0.5^${k} = ${num(0.5 ** k)}`] },
          ...(k !== 1 ? [{ value: 36.8, why: `That's the fraction left after just one ${time ? "τ" : "mean free path"}. Here it's ${k} times that.`, mistake: "stopped-early", work: ["e⁻¹ = 0.368"] }] : []),
        ],
        typed: { unit: "%", hint: `How many times the average is that? The fraction is e to minus that number.` },
        solution: [`${num(x)} / ${num(time ? tau : l)} = ${k}, so it's ${k === 1 ? "exactly" : `${k} times`} the average.`, `The fraction still free is e^(−${k}) = ${num(share / 100)}, or ${num(share)} percent.`],
        sense: k < 1 ? "After such a short stretch, most of them should still be flying." : "Fewer than half even reach the average, because a few very long flights pull it up.",
        proof: () => 100 * survive(k),
      };
    }
    if (level === 2) {
      if (r.chance(0.5)) {
        const p = r.pick([90, 80, 70, 60, 50, 40, 30]), m = r.pick([2, 3, 4, 5]), sent = r.pick([100, 1000, 5000, 10000]), through = sent * (p / 100) ** m, flat = sent * (1 - m * (1 - p / 100));
        const [what, slab] = r.pick([["atoms", "a chamber of thin gas"], ["neutrons", "a steel plate"], ["electrons", "a thin foil"], ["X-ray photons", "a layer of tissue"]] as const);
        if (through < 3) return null;
        return {
          question: `You send a beam of ${what} through ${slab}, and ${p} percent of them get through without a hit. Now you put ${m} of the same kind in a row and send in ${num(sent)} ${what}. How many come out without a hit, on average?`,
          right: { value: through, why: `Each one lets through ${p} percent of what reaches it: ${num(sent)} × ${p / 100}${raised(m)} = ${num(through)}.` },
          wrong: [
            ...(flat > 0.5 ? [{ value: flat, why: `You let each one take out ${num((sent * (100 - p)) / 100)}. But fewer reach the later ones, so those take out fewer.`, mistake: "same-amount", work: [`${m} × ${num((sent * (100 - p)) / 100)} = ${num((m * sent * (100 - p)) / 100)}`, `${num(sent)} − ${num((m * sent * (100 - p)) / 100)} = ${num(flat)}`] }] : []),
            { value: (sent * p) / 100, why: "That's how many get past the first one. The next one takes out its fraction of those too.", mistake: "stopped-early", work: [`${num(sent)} × ${p / 100} = ${num((sent * p) / 100)}`] },
            { value: (sent * p) / 100 / m, why: `You divided by ${m}. But each one takes the same fraction of what's left, so the fractions multiply.`, mistake: "same-amount", work: [`${num((sent * p) / 100)} / ${m} = ${num((sent * p) / 100 / m)}`] },
            { value: sent - through, why: "Those are the ones that got hit on the way.", mistake: "stopped-early", work: [`${num(sent)} − ${num(through)} = ${num(sent - through)}`] },
          ],
          typed: { unit: what, hint: "What does the second one do to the ones that come out of the first?" },
          solution: [`The first one lets ${p} percent through, which is ${num((sent * p) / 100)}.`, `Those are no better or worse off than before, so the next one again lets ${p} percent of them through.`, `After ${m} of them: ${num(sent)} × ${Array(m).fill(num(p / 100)).join(" × ")} = ${num(through)}.`],
          sense: "The number shrinks quickly, but the formula never gets to zero. Even through a thick wall, a few can make it.",
          proof: () => { let left = sent; for (let i = 0; i < m; i++) left -= (left * (100 - p)) / 100; return left; },
        };
      }
      const l = r.pick([4, 5, 7, 8, 10, 12, 15, 20, 25, 30]), k = r.pick([0.2, 0.3, 0.4, 0.6, 0.8, 1.2, 1.4, 1.6]), x = round(l * k, 4), sent = r.pick([1000, 2000, 5000, 10000, 100000]), out = sent * Math.exp(-k), gas = r.pick(["nitrogen", "argon", "helium", "air"]);
      return {
        question: `In a chamber of very thin ${gas}, a molecule flies ${l} cm between two hits, on average. You send a beam of ${num(sent)} molecules ${num(x)} cm through it. How many arrive without a hit?`,
        right: { value: out, why: `${num(x)} cm is ${k} mean free paths, and ${num(sent)} × e^(−${k}) = ${num(out)}.` },
        wrong: [
          ...(k < 1 ? [{ value: sent * (1 - k), why: "You used the loss from the first bit for the whole distance. But as the beam gets thinner, fewer get hit in each stretch.", mistake: "same-amount", work: [`${num(x)} / ${l} = ${k}`, `${num(sent)} × (1 − ${k}) = ${num(sent * (1 - k))}`] }] : [{ value: 0, why: "The distance is longer than the mean free path, so you let all of them get hit. But l is only an average, and quite a few fly farther.", mistake: "same-amount", work: [`${num(x)} cm is more than ${l} cm, so none are left`] }]),
          { value: sent - out, why: "Those are the ones that got hit on the way.", mistake: "stopped-early", work: [`${num(sent)} − ${num(out)} = ${num(sent - out)}`] },
          { value: sent * Math.exp(-1 / k), why: `You divided ${l} by ${num(x)}. But a longer distance has to let fewer through, so the distance belongs on top.`, mistake: "upside-down", work: [`${l} / ${num(x)} = ${num(1 / k)}`, `${num(sent)} × e^(−${num(1 / k)}) = ${num(sent * Math.exp(-1 / k))}`] },
        ],
        typed: { unit: "molecules", hint: "How many mean free paths long is the distance?" },
        solution: [`The distance is ${num(x)} / ${l} = ${k} mean free paths.`, "Every thin slice takes out the same fraction of the beam, so what's left is e to minus the number of mean free paths.", `${num(sent)} × e^(−${k}) = ${num(sent)} × ${num(Math.exp(-k))} = ${num(out)}.`],
        sense: "If you count the ones that come out, you can work backward to the mean free path. That's how it's measured.",
        proof: () => sent * survive(k),
      };
    }
    if (r.chance(0.55)) {
      const [beam, target, n, sigma, power, low, high] = r.pick([["Helium atoms", "nitrogen gas", 2.4e20, 3.5, -19, 0.5, 4], ["Hydrogen molecules", "thin argon gas", 1.2e20, 3, -19, 1, 8], ["Fast neutrons", "lead", 3.3e28, 5.5, -28, 2, 15], ["Fast neutrons", "iron", 8.5e28, 3, -28, 1, 10], ["Fast neutrons", "graphite", 1.1e29, 2, -28, 1, 12]] as const);
      const x = r.int(low * 2, high * 2) / 2, share = round(100 * Math.exp((-n * sigma * r.pick([0.8, 0.9, 1, 1.1, 1.2]) * 10 ** power * x) / 100), 2), k = -Math.log(share / 100), value = k / ((n * x) / 100) / 10 ** power;
      if (share > 90 || share < 3) return null;
      return {
        question: `${beam} are sent through ${num(x)} cm of ${target}, and ${num(share)} percent of them come through without a hit. The target has ${num(n)} ${target === "lead" || target === "iron" || target === "graphite" ? "nuclei" : "molecules"} per cubic meter. How large is the collision cross-section, in units of 10${raised(power)} m²?`,
        right: { value, why: `n σ x = −ln ${num(share / 100)} = ${num(k)}. So σ = ${num(k)} / (${num(n)} × ${num(x / 100)}) = ${num(value * 10 ** power)} m².` },
        wrong: [
          { value: (1 - share / 100) / ((n * x) / 100) / 10 ** power, why: `You used the ${num(100 - share)} percent that were hit as n σ x. That only works for a very thin layer, where hardly any get hit.`, mistake: "same-amount", work: [`${num(1 - share / 100)} / (${num(n)} × ${num(x / 100)})`] },
          { value: value / 100, why: "You left the thickness in centimeters. But n counts per cubic meter, so the thickness has to be in meters.", mistake: "units-lost", work: [`${num(k)} / (${num(n)} × ${num(x)})`] },
          { value: -Math.log10(share / 100) / ((n * x) / 100) / 10 ** power, why: "You used powers of ten. But the fraction falls in powers of e, and one power of ten is 2.3 of those, so you need ln.", mistake: "stopped-early", work: [`−log ${num(share / 100)} = ${num(-Math.log10(share / 100))}`] },
        ],
        typed: { unit: `× 10${raised(power)} m²`, hint: "The fraction that comes through is e^(−x/l), and 1/l is n σ. Take ln of the fraction." },
        solution: [
          `The fraction that comes through is e^(−x/l) = ${num(share / 100)}. So x/l = −ln ${num(share / 100)} = ${num(k)}.`,
          `The mean free path is l = ${num(x)} cm / ${num(k)} = ${num(x / k)} cm, which is ${num(x / k / 100)} m.`,
          `Since l = 1/(n σ), we get σ = 1/(n l) = 1 / (${num(n)} × ${num(x / k / 100)}) = ${num(value * 10 ** power)} m².`,
        ],
        sense: power < -20 ? "A nucleus with that area is about ten thousand times narrower than an atom. Nobody can see it, but a beam can measure it." : "The square root of this is about half a nanometer or a bit more, which is the size of two molecules side by side.",
        proof: () => solve((s) => survive(((n * x) / 100) * s * 10 ** power, 1000) - share / 100, 0.01, 40),
      };
    }
    const l = r.pick([70, 68, 100, 180, 120]), p = r.pick([4, 6, 8, 10]), c = r.pick([1, 2, 5]), N = c * 10 ** p, way = Math.sqrt(2 * N) * l * 1e-6, gas = l > 150 ? "helium" : l === 120 ? "hydrogen" : l === 100 ? "air on a high mountain" : "air";
    return {
      question: `In ${gas} the mean free path is ${l} nm. A molecule has made ${num(N)} flights, some short and some long, each in a random direction. How far from its start is it typically, in millimeters? Average the square of the distance in space, then take the square root.`,
      right: { value: way, why: `The average square of a flight is 2 l². After ${num(N)} flights the square of the distance is ${num(N)} × 2 l², and its square root is ${root(2 * N)} × ${l} nm = ${num(way)} mm.` },
      wrong: [
        { value: way / Math.SQRT2, why: "You gave every flight the same length. But the long ones count for more when you square them, and that doubles the average.", mistake: "equal-flights", work: [`${root(N)} × ${l} nm = ${num(way / Math.SQRT2)} mm`] },
        { value: N * l * 1e-6, why: "That's the length of the whole crooked path. Most of it cancels out, because each flight goes in a new direction.", mistake: "straight-flight", work: [`${num(N)} × ${l} nm = ${num(N * l * 1e-6)} mm`] },
        { value: 2 * N * (l * 1e-6) ** 2, why: "That's the square of the distance, in square millimeters. You still have to take the square root.", mistake: "stopped-early", work: [`2 × ${num(N)} × (${l} nm)²`] },
        { value: way / 1000, why: "This is in meters, and the question asks for millimeters.", mistake: "units-lost", work: [`${num(way / 1000)} m`] },
      ],
      typed: { unit: "mm", hint: "In a random walk the squares add up, and the average square of a flight is larger than l²." },
      solution: [
        "Each flight goes in a random direction, so on average it adds its own square to the square of the distance.",
        "The flights have different lengths, so the average of their squares is 2 l², not l².",
        `After ${num(N)} flights the square is 2 × ${num(N)} × l², so the distance is ${root(2 * N)} × l = ${num(Math.sqrt(2 * N))} × ${l} nm.`,
        `That's ${num(Math.sqrt(2 * N) * l)} nm, or ${num(way)} mm.`,
      ],
      sense: `The whole path is ${num(N * l * 1e-9)} m long, and yet this is as far as the molecule got.`,
      // Another way: take the share of flights that end in each thin strip, and add up their squares.
      proof: () => Math.sqrt(N * area((x) => x * x * (Math.exp(-(x - 0.0005) / l) - Math.exp(-(x + 0.0005) / l)) * 1000, 0, 40 * l, 20000)) * 1e-6,
    };
  },
};

/** Gases with the width of a molecule in nm and its average speed at 300 K in m/s. */
const GASES = [["helium", 0.22, 1260], ["neon", 0.26, 560], ["hydrogen", 0.27, 1780], ["argon", 0.36, 400], ["air", 0.37, 470], ["methane", 0.41, 630], ["carbon dioxide", 0.46, 380]] as const;

const freePath: Idea = {
  id: "free-path", name: "How far to the next hit",
  spot: "You know the size of the molecules, how many there are, the pressure or the time between hits, and you want the length of a free flight, or the other way around.",
  teach: [
    "Imagine walking through a dark hall with chairs scattered around at random. How far do you get before you bump into one? That depends on how many chairs there are per square meter, and on how wide you and a chair are together. With twice as many chairs you get half as far, and if both widths double, you also get only half as far.",
    "A flying molecule moves through space, so its target is an area. Its center only has to come within the width of one molecule, 2 r, of another center. So it sweeps out a tube whose end has the area σ = π (2 r)², and a length l of that tube holds n σ l centers. The flight ends when that number is about one: l = 1/(n σ).",
    "The other molecules are flying around too, and that makes hits more frequent by a factor of √2. For air you end up with about 70 nm, which is some 200 times the width of a molecule.",
    "Once you have l, you have the time too. At a speed v, a flight takes τ = l/v.",
  ],
  see: {
    demo: { plot: "freepath" },
    guess: "The mean free path is 67 nm at first. Take the pressure down to 0.5 and read it off again. Then go back to 1 and raise the width of a molecule from 0.3 to 0.6 nm. Does twice the width cut the path in half as well?",
    saw: "Half the pressure gives 134 nm, twice as far. But from 0.3 to 0.6 nm the path falls from 102 to 26 nm, which is a quarter. The target is an area, so the width counts squared.",
  },
  plan: [
    "Two things decide the flight: how many targets there are, n, and how large each one is, σ.",
    "For a width d, use σ = π d². For a radius r, that's π (2 r)².",
    "l = 1/(n σ), and shorter by √2 if the others move just as fast.",
    "Time and distance go together: l = v τ.",
    "Check: air at the ground has about 70 nm. A thinner gas has more, in proportion.",
  ],
  say: {
    ask: "There's almost no gas in space, and yet astronomers talk about a mean free path there. What would it be?",
    points: ["The path is one divided by the number of targets times their size", "With so few atoms in each cubic meter, it gets enormous", "Between the stars it's far longer than the distance to the Sun", "The rule is the same as in air"],
    model: "It's the same rule as in a room: one divided by the number of targets in each cubic meter times the area of one. In air there are so many that a molecule only gets 70 billionths of a meter. Between the stars there may be a million atoms in a cubic meter, some 25 billion billion times fewer. So the flights are longer by that factor, which makes them many times the distance from here to the Sun.",
  },
  step: "How far does it get?",
  before: { lesson: "gases", what: "how pressure comes from flying molecules, and how many there are in each cubic meter" },
  make: (r, level): Made | null => {
    if (level === 1) {
      if (r.chance(0.5)) {
        const [gas, , v] = r.pick(GASES), tau = r.pick([0.1, 0.12, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5, 0.8]), l = v * tau, back = r.chance(0.4);
        if (back) return {
          question: `In a tank of ${gas}, a molecule flies ${num(l)} nm between two hits, on average, at a speed of ${num(v)} m/s. How long does one flight last, in billionths of a second?`,
          right: { value: tau, why: `l = v τ, so τ = ${num(l)} × 10⁻⁹ m / ${num(v)} m/s = ${num(tau)} × 10⁻⁹ s.` },
          wrong: [
            { value: v / l, why: "You divided the speed by the distance. That tells you how many flights fit into a billionth of a second.", mistake: "upside-down", work: [`${num(v)} / ${num(l)} = ${num(v / l)}`] },
            { value: tau / 1000, why: "You lost a power of ten between nanometers and billionths of a second. Both are 10⁻⁹, so you can divide the numbers as they are.", mistake: "units-lost", work: [`${num(tau / 1000)}`] },
            { value: (v * l) / 1000, why: "You multiplied. But a longer distance takes more time and a higher speed takes less, so divide.", mistake: "upside-down", work: [`${num(v)} × ${num(l)} = ${num(v * l)}`] },
          ],
          typed: { unit: "× 10⁻⁹ s", hint: "Distance = speed × time. A nanometer is 10⁻⁹ m." },
          solution: [`Between two hits the molecule flies straight, so distance = speed × time, or l = v τ.`, `τ = l / v = ${num(l)} × 10⁻⁹ / ${num(v)} = ${num(tau)} × 10⁻⁹ s.`],
          sense: `So it gets hit ${num(1 / tau)} billion times a second.`,
          proof: () => { let x = 0, t = 0; const dt = tau / 5000; while (x < l * 1e-9 - 1e-15) { x += v * dt * 1e-9; t += dt; } return t; },
        };
        return {
          question: `In a tank of ${gas}, a molecule flies at ${num(v)} m/s and gets hit after ${tau} billionths of a second, on average. How far does it get between two hits, in nanometers?`,
          right: { value: l, why: `l = v τ = ${num(v)} × ${tau} × 10⁻⁹ m, which is ${num(l)} nm.` },
          wrong: [
            { value: v / tau, why: "You divided. But the longer it flies, the farther it gets, so multiply.", mistake: "upside-down", work: [`${num(v)} / ${tau} = ${num(v / tau)}`] },
            { value: v, why: `That's how many nanometers it flies in one whole billionth of a second. But it gets hit after only ${tau} of that.`, mistake: "stopped-early", work: [`${num(v)} m/s, so ${num(v)} nm in a billionth of a second`] },
            { value: l / 1000, why: "You lost a power of ten. A meter per second for a billionth of a second gives a billionth of a meter.", mistake: "units-lost", work: [`${num(l / 1000)} nm`] },
          ],
          typed: { unit: "nm", hint: "Distance = speed × time. A nanometer is a billionth of a meter." },
          solution: ["Between two hits it flies straight, so distance = speed × time.", `l = ${num(v)} m/s × ${tau} × 10⁻⁹ s = ${num(l)} × 10⁻⁹ m, which is ${num(l)} nm.`],
          sense: "In ordinary air it's about 70 nm. A thinner gas gives longer flights.",
          proof: () => { let x = 0; for (let i = 0; i < 5000; i++) x += (v * tau) / 5000; return x; },
        };
      }
      const n = r.pick([1, 1.2, 1.5, 2, 2.5, 3, 4, 5]), p = r.int(20, 25), s = r.pick([2, 2.5, 3, 4, 5]), l = 1 / (n * 10 ** p * s * 1e-19), [unit, size] = l < 1e-6 ? ["nm", 1e-9] : l < 1e-3 ? ["micrometers", 1e-6] : ["mm", 1e-3], value = l / size;
      return {
        question: `A gas has ${num(n * 10 ** p)} molecules in each cubic meter, and the collision cross-section is ${s} × 10⁻¹⁹ m². What does the simple formula give for the mean free path, in ${unit}?${unit === "micrometers" ? " A micrometer is 10⁻⁶ m." : unit === "nm" ? " 1 nm is 10⁻⁹ m." : ""}`,
        right: { value, why: `n σ = ${num(n * s * 10 ** (p - 19))} per meter, and one divided by that is ${num(l)} m, or ${num(value)} ${unit}.` },
        wrong: [
          { value: n * s * 10 ** (p - 19), why: "That's n σ, the number of hits per meter. The length of one flight is one divided by that.", mistake: "upside-down", work: [`${num(n * 10 ** p)} × ${s} × 10⁻¹⁹ = ${num(n * s * 10 ** (p - 19))}`] },
          { value: value * 1000, why: `You're off by a factor of a thousand. Go from meters to ${unit} once more: 1 m is ${num(1 / size)} ${unit}.`, mistake: "units-lost", work: [`${num(l)} m = ${num(value * 1000)} ${unit}`] },
        ],
        typed: { unit, hint: "The flight ends when the tube it has swept out holds one target: n σ l = 1." },
        solution: ["The flying molecule sweeps out a tube whose end has the area σ. A length l of it holds n σ l molecules.", `The flight ends when that number is about one, so l = 1/(n σ) = 1 / (${num(n * 10 ** p)} × ${s} × 10⁻¹⁹) = ${num(l)} m.`, `That's ${num(value)} ${unit}.`],
        sense: "For air at the ground this formula gives 100 nm. The fewer molecules there are, the longer the flights.",
        proof: () => meanFlight(n * s * 10 ** (p - 19)) / size,
      };
    }
    if (level === 2) {
      if (r.chance(0.5)) {
        const [gas, d] = r.pick(GASES), atm = r.pick([0.01, 0.02, 0.05, 0.1, 0.2, 0.5, 1, 2, 5]), n = 2.45e25 * atm, area1 = Math.PI * d * d * 1e-18, l = 1 / (Math.SQRT2 * n * area1), value = l * 1e9;
        return {
          question: `A molecule of ${gas} is about ${d} nm wide. In a tank at 300 K there are ${num(n)} of them in each cubic meter. How far does one fly between two hits, in nanometers? Remember that the others are flying too, which makes hits √2 times as frequent.`,
          right: { value, why: `σ = π × (${d} × 10⁻⁹)² = ${num(area1)} m². Then l = 1/(√2 n σ) = ${num(l)} m, or ${num(value)} nm.` },
          wrong: [
            { value: value * 4, why: "You took the area of one molecule, π r². But two of them hit when their centers come within a full width, so the target has a radius of 2 r.", mistake: "own-size", work: [`π × (${num(d / 2)} × 10⁻⁹)² = ${num(area1 / 4)} m²`, `l = ${num(value * 4)} nm`] },
            { value: value * Math.SQRT2, why: "That would be right if the others stood still. But they're moving, and that makes hits √2 times as frequent.", mistake: "stopped-early", work: [`1 / (${num(n)} × ${num(area1)}) = ${num(l * Math.SQRT2)} m`] },
            { value: value / 1000, why: "You lost a power of ten on the way to nanometers. 1 m is 10⁹ nm.", mistake: "units-lost", work: [`${num(value / 1000)} nm`] },
          ],
          typed: { unit: "nm", hint: "First the target: a circle whose radius is one full width. Then one divided by √2 n σ." },
          solution: [`Two molecules hit when their centers come within one width, ${d} nm. So the target is σ = π × (${d} × 10⁻⁹)² = ${num(area1)} m².`, `n σ = ${num(n)} × ${num(area1)} = ${num(n * area1)} per meter.`, `The others are moving too, so there are √2 × ${num(n * area1)} = ${num(Math.SQRT2 * n * area1)} hits per meter.`, `l = 1 / ${par(Math.SQRT2 * n * area1)} = ${num(l)} m = ${num(value)} nm.`],
          sense: `That's ${num(value / d, 2)} times the width of a molecule. A gas is mostly empty space.`,
          proof: () => meanFlight(Math.SQRT2 * n * area1) * 1e9,
        };
      }
      const f = r.pick([2, 3, 4, 5, 10]), thin = r.chance(0.5), g = r.pick([1.5, 2, 3, 0.5]), dens = thin ? 1 / f : f, value = 1 / (dens * g * g), wide = g < 1 ? "half as wide" : g === 2 ? "twice as wide" : `${g} times as wide`;
      if (Math.abs(value - 1) < 0.08) return null;
      return {
        question: `You replace one gas with another whose molecules are ${wide}. ${thin ? `There are only ${f === 2 ? "half" : `1/${f}`} as many of them in each cubic meter.` : `There are ${times(f)} as many of them in each cubic meter.`} How many times as long is the mean free path now?`,
        right: { value, why: `The target is ${num(g)}² = ${num(g * g)} times as large, and there are ${thin ? `only 1/${f}` : times(f)} as many. l = 1/(n σ) becomes ${num(value)} times as long.` },
        wrong: [
          { value: 1 / (dens * g), why: "You used the width itself. But the target is an area, so the width counts squared.", mistake: "lost-square", work: [thin ? `${f} / ${num(g)} = ${num(f / g)}` : `1 / (${f} × ${num(g)}) = ${num(1 / (f * g))}`] },
          { value: dens * g * g, why: "This is upside down. More targets, or larger ones, make the flights shorter.", mistake: "upside-down", work: [`${thin ? `1/${f}` : f} × ${num(g * g)} = ${num(dens * g * g)}`] },
          { value: 1 / dens, why: "That's only what the number of molecules does. Their size has changed too.", mistake: "stopped-early", work: [`${thin ? `1/${f}` : capital(times(f))} as many molecules: ${num(1 / dens)} times the distance`] },
          { value: 1 / (g * g), why: "That's only what their size does. Their number has changed too.", mistake: "stopped-early", work: [`1 / ${num(g * g)} = ${num(1 / (g * g))}`] },
        ],
        typed: { unit: "times", hint: "l = 1/(n σ). How does σ change when the width changes?" },
        solution: [`The target is a circle, so σ goes as the square of the width: ${num(g)}² = ${num(g * g)}.`, `The number n ${thin ? `falls to 1/${f} of what it was` : `becomes ${times(f)} as large`}.`, `So n σ becomes ${num(dens * g * g)} times as large, and l = 1/(n σ) becomes 1 / ${num(dens * g * g)} = ${num(value)} times as long.`],
        sense: value > 1 ? "Longer flights, so whatever makes them longer has won." : "Shorter flights, because there are more targets in the way, or larger ones.",
        proof: () => meanFlight(1e7 * dens * g * g) / meanFlight(1e7),
      };
    }
    if (r.chance(0.5)) {
      const [thing, L] = r.pick([["a television tube", 0.35], ["a vacuum chamber", 0.8], ["a long steel pipe for an electron beam", 3], ["the ring of a small accelerator", 60], ["a vacuum chamber", 0.25], ["an electron microscope", 1.2], ["a glass bulb", 0.1]] as const), many = r.pick([1, 10, 100]), need = L * many, p = (1e5 * 70e-9) / need;
      return {
        question: `In air at 100,000 Pa the mean free path is 70 nm. ${capital(thing)} is ${L} m long, and we want the mean free path of the air left in it to be ${many === 1 ? "just as long" : `${many} times as long as that`}. How low does the pressure have to be, in Pa, at the same temperature?`,
        right: { value: p, why: `The path has to become ${num(need)} m, which is ${num(need / 70e-9)} times 70 nm. So the pressure has to drop by the same factor, to ${num(p)} Pa.` },
        wrong: [
          { value: p * 1000, why: "You're off by a thousand. 70 nm is 70 × 10⁻⁹ m, or 7 × 10⁻⁸ m.", mistake: "units-lost", work: [`100,000 × 70 × 10⁻⁶ / ${num(need)} = ${num(p * 1000)}`] },
          ...(many > 1 ? [{ value: p * many, why: `That's enough for a path of ${L} m. But we want it to be ${many} times as long.`, mistake: "stopped-early", work: [`100,000 × 7 × 10⁻⁸ / ${L} = ${num(p * many)} Pa`] }] : []),
          { value: 1e5 * Math.sqrt(70e-9 / need), why: "You took a square root. But the path is one divided by n σ, so there's no square or square root in it.", mistake: "lost-square", work: [`100,000 × √(${num(70e-9 / need)}) = ${num(1e5 * Math.sqrt(70e-9 / need))} Pa`] },
          { value: need / 70e-9, why: "That's how many times lower the pressure has to be. The question asks for the pressure itself.", mistake: "stopped-early", work: [`${num(need)} / (7 × 10⁻⁸) = ${num(need / 70e-9)}`] },
        ],
        typed: { unit: "Pa", hint: "Half the pressure gives twice the path. How many times as long does the path have to be?" },
        solution: [`The path has to be ${many === 1 ? "" : `${many} × ${L} = `}${num(need)} m.`, `That's ${num(need)} / (7 × 10⁻⁸) = ${num(need / 70e-9)} times as long as in ordinary air.`, "The path is one divided by n σ, and at a fixed temperature n is proportional to the pressure.", `So the pressure has to be 100,000 / ${par(need / 70e-9)} = ${num(p)} Pa.`],
        sense: "In a vacuum like that, a molecule hits the walls far more often than it hits another molecule.",
        proof: () => solve((q) => Math.log(meanFlight((q / 1e5) / 70e-9)) - Math.log(need), p / 7, p * 5),
      };
    }
    const [place, n, v] = r.pick([["a cloud between the stars", 1e7, 1300], ["a thin cloud between the stars", 1e6, 1500], ["a cold cloud where stars are born", 1e10, 300], ["the gas between two arms of a galaxy", 2e5, 2000], ["the outermost air of the Earth, 600 km up", 1e13, 2500], ["the air 300 km up, where satellites fly", 1e15, 1000]] as const), s = r.pick([1, 2, 3, 4]), l = 1 / (n * s * 1e-19), t = l / v;
    const [unit, size] = t > 3e7 ? ["years", 31557600] : t > 86400 ? ["days", 86400] : t > 3600 ? ["hours", 3600] : t > 60 ? ["minutes", 60] : ["seconds", 1], value = t / size;
    return {
      question: `In ${place} there are only about ${num(n)} atoms in a cubic meter. They fly at ${num(v)} m/s, and each one is a target of ${s} × 10⁻¹⁹ m². How long does an atom fly between two hits, on average, in ${unit}? Use the simple formula.`,
      right: { value, why: `l = 1/(n σ) = ${num(l)} m, and at ${num(v)} m/s that takes ${num(t)} s, or ${num(value)} ${unit}.` },
      wrong: [
        { value: l, why: "That's the length of the flight in meters. Divide by the speed to get the time.", mistake: "stopped-early", work: [`1 / (${num(n)} × ${s} × 10⁻¹⁹) = ${num(l)}`] },
        ...(size > 1 ? [{ value: t, why: `That's the time in seconds. The question asks for ${unit}.`, mistake: "stopped-early", work: [`${num(l)} / ${num(v)} = ${num(t)}`] }] : []),
        { value: (l * v) / size, why: "You multiplied by the speed. But a faster atom needs less time, so divide.", mistake: "upside-down", work: [`${num(l)} × ${num(v)} = ${num(l * v)}`] },
      ],
      typed: { unit, hint: "First find how far it gets, 1/(n σ). Then how long that takes." },
      solution: [`Each target covers ${s} × 10⁻¹⁹ m², so l = 1 / (${num(n)} × ${s} × 10⁻¹⁹) = ${num(l)} m.`, `At ${num(v)} m/s that takes ${num(l)} / ${num(v)} = ${num(t)} s.`, ...(size > 1 ? [`Divide by ${num(size)} seconds: ${num(value)} ${unit}.`] : []), "It's the same rule as in a room, except that n is so much smaller."],
      sense: l > 1.5e11 ? `That flight is ${num(l / 1.496e11, 2)} times as long as the distance from the Earth to the Sun.` : "In the air around us, the same thing takes about a tenth of a billionth of a second.",
      proof: () => meanFlight(n * s * 1e-19) / v / size,
    };
  },
};

const drift: Idea = {
  id: "drift", name: "A steady pull gives a steady speed",
  spot: "A field pulls on ions or electrons while they keep getting hit, and you want the drift speed, the current or the resistance.",
  teach: [
    "Roll a ball down a board full of nails. It gains speed between two nails, and at each nail it gets thrown off course. So over the whole board it doesn't get faster and faster, but moves down at a steady pace. Tilt the board to pull twice as hard, and the pace is twice as high.",
    "An ion does the same. Between hits it gains F/m of speed each second. Then a hit sends it off in a random direction, and on average the gain is lost. The last hit was a time τ ago on average, so the drift is v = F τ/m. There's no half in it, because at a typical moment you'll find the ion in one of the longer flights.",
    "This drift is small. The ion rushes back and forth at hundreds of meters a second, and on top of that it moves a few meters a second along the field, like a swarm of gnats in a light breeze.",
    "Many ions like that make a current: how many there are, times how fast they drift, times the charge on each. The voltage gives the force and the force gives the drift, so the current is proportional to the voltage, and that's Ohm's law. Fewer hits also mean more drift, so in a thinner gas the same ions carry more current.",
  ],
  see: {
    demo: { plot: "driftsaw" },
    guess: "The field gives this ion 34 m/s of speed in each billionth of a second, and the average time between hits is 0.15 of that. So it gains about 5 m/s in one τ. Where do you think the average line will be: at 5, or at half of it?",
    saw: "It's at 5.2 m/s, not at half. The long flights fill most of the time, and during those the speed climbs far above 5. If you double τ, the drift doubles as well.",
  },
  plan: [
    "What's the force on one ion? In a field it's q V/b.",
    "The drift speed is F τ/m, or μ F with μ = τ/m.",
    "The current is the number per cubic meter × area × charge × drift speed.",
    "Has the gas changed? A thinner gas makes τ longer in proportion.",
    "Check: the drift should be small next to the random speed.",
  ],
  say: {
    ask: "Newton says that a steady force gives a steady acceleration. So why do the charges in a gas or a wire move at a steady speed?",
    points: ["Between two hits they do speed up, just as Newton says", "Every hit sends them off in a random direction, so the gain is lost", "So the pull only gets about one τ to work on them", "On average that makes a steady drift, proportional to the force"],
    model: "Newton is right about each single flight. Between two hits a charge really does speed up. But then it hits something and flies off in a random direction, and on average what it had gained is lost. So it starts again from zero, over and over, and what's left is a small steady drift. If I pull twice as hard, it gains twice as much in each flight, and the drift is twice as fast.",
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
          question: `A field gives an ion in a gas ${g} m/s of extra speed in every billionth of a second, as long as nothing hits it. On average it gets hit after ${tau} billionths of a second, and then it starts over. The field has been on for ${long} billionths of a second. What is the ion's drift speed?`,
          right: { value: v, why: `On average the last hit was ${tau} billionths of a second ago, so the ion has gained ${g} × ${tau} = ${num(v)} m/s.` },
          wrong: [
            { value: v / 2, why: "If all flights were equally long, the average would be half of the gain. But they aren't, and you'll mostly find the ion in the long ones.", mistake: "equal-flights", work: [`½ × ${g} × ${tau} = ${num(v / 2)}`] },
            { value: g * long, why: `That's how fast it would be after ${long} billionths of a second without any hits. But every hit takes away what it had gained.`, mistake: "keeps-gaining", work: [`${g} × ${long} = ${g * long}`] },
            { value: g, why: "That's what it would gain in a whole billionth of a second. It gets hit long before that.", mistake: "keeps-gaining", work: [`${g} m/s`] },
            { value: g / tau, why: "You divided. But with more time between hits it has to get faster, so multiply.", mistake: "upside-down", work: [`${g} / ${tau} = ${num(g / tau)}`] },
          ],
          typed: { unit: "m/s", hint: "How long does the ion get to keep what it gains?" },
          solution: ["Between hits the speed along the field grows steadily. A hit sends the ion off in a random direction, so on average the gain is lost.", `Because the hits come at random, the last one was τ = ${tau} billionths of a second ago on average.`, `So the drift speed is ${g} × ${tau} = ${num(v)} m/s.`],
          sense: "The ion rushes around at hundreds of meters a second, and the drift is just a small shift on top of that.",
          proof: () => drifting(g, tau),
        };
      }
      const what = r.pick([["an ion", "in a flame", "mm/s"], ["a charged speck of dust", "in air", "mm/s"], ["a charged protein", "in water", "micrometers per second"], ["a sodium ion", "in water", "micrometers per second"], ["an ion", "in the upper air", "m/s"]] as const), pace = what[2], v = r.pick([2, 3, 4, 5, 6, 8, 12]), f = r.pick([2, 3, 4, 5, 10]), more = r.chance(0.7), value = more ? v * f : v / f;
      return {
        question: `Under a steady pull, ${what[0]} ${what[1]} drifts at ${v} ${pace}. Then the pull is ${more ? `made ${times(f)} as strong` : `weakened to 1/${f}`}. How fast does it drift now?`,
        right: { value, why: `v = μ F, so the drift is proportional to the force: ${v} ${more ? "×" : "/"} ${f} = ${num(value)} ${pace}.` },
        wrong: [
          { value: more ? v * f * f : v / (f * f), why: "You let the force count twice. In v = μ F there's just one F, without a square.", mistake: "lost-square", work: [`${v} ${more ? "×" : "/"} ${f}² = ${num(more ? v * f * f : v / (f * f))}`] },
          { value: v, why: "It's true that the hits hold it back. But between hits it gains speed in proportion to the pull.", mistake: "first-suspect", work: [`Still ${v} ${pace}`] },
          { value: more ? v / f : v * f, why: more ? "A stronger pull makes it faster, not slower." : "A weaker pull makes it slower, not faster.", mistake: "upside-down", work: [`${v} ${more ? "/" : "×"} ${f} = ${num(more ? v / f : v * f)}`] },
          { value: v * Math.sqrt(more ? f : 1 / f), why: "A square root is right for something that falls freely and keeps its energy. This one keeps losing its speed.", mistake: "lost-square", work: [`${v} × √${more ? f : `(1/${f})`} = ${num(v * Math.sqrt(more ? f : 1 / f))}`] },
        ],
        typed: { unit: pace, hint: "Here the force gives speed, not acceleration: v = μ F." },
        solution: ["It gets hit so often that it only keeps what it gains in a time τ. So v = F τ/m, which is μ F.", `${more ? `${capital(times(f))} the force gives ${times(f)} the drift` : `1/${f} of the force gives 1/${f} of the drift`}: ${num(value)} ${pace}.`],
        sense: "It's like dragging a ball through honey: twice the pull, twice the speed.",
        proof: () => v * (drifting(more ? f : 1 / f, 1) / drifting(1, 1)),
      };
    }
    if (level === 2) {
      if (r.chance(0.5)) {
        const m = r.pick([[3.3e-27, "hydrogen molecule"], [6.6e-27, "helium atom"], [3e-26, "water molecule"], [4.65e-26, "nitrogen molecule"], [5.3e-26, "oxygen molecule"], [6.6e-26, "argon atom"], [7.3e-26, "carbon dioxide molecule"]] as const), V = r.pick([100, 200, 300, 500, 800, 1000]), b = r.pick([1, 2, 3, 4, 5, 8, 10]), tau = r.pick([0.1, 0.15, 0.2, 0.3, 0.5]), E = (V / b) * 100, F = Q * E, v = (F * tau * 1e-9) / m[0];
        if (v > 60 || v < 0.3) return null;
        return {
          question: `Two metal plates in a gas are ${b} cm apart, with ${num(V)} volts between them. ${capital(an(m[1]))} that has lost one electron has a mass of ${num(m[0])} kg. It gets hit after ${tau} × 10⁻⁹ s on average, and then starts over. How fast does it drift? The charge is 1.602 × 10⁻¹⁹ C.`,
          right: { value: v, why: `The field is ${num(V)} V / ${num(b / 100)} m = ${num(E)} V/m, the force is ${num(F)} N, and F τ/m = ${num(v)} m/s.` },
          wrong: [
            { value: v / 2, why: "The half would be right if all flights were equally long. But hits come at random, and the long flights make up for it.", mistake: "equal-flights", work: [`½ × F τ/m = ${num(v / 2)} m/s`] },
            { value: v / 100, why: "You left the distance in centimeters. The field is volts per meter.", mistake: "units-lost", work: [`${num(V)} / ${b} = ${num(V / b)}`] },
            { value: v * (b / 100), why: `You used the ${num(V)} volts as the field. But they're spread over ${b} cm, so divide by the distance.`, mistake: "stopped-early", work: [`F = 1.602 × 10⁻¹⁹ × ${num(V)} = ${num(Q * V)} N`] },
            { value: Math.sqrt((2 * Q * V) / m[0]), why: "That's how fast it would get if it fell through all the voltage without a single hit. But on the way it gets hit many thousands of times.", mistake: "keeps-gaining", work: [`√(2 q V/m) = ${num(Math.sqrt((2 * Q * V) / m[0]))} m/s`] },
          ],
          typed: { unit: "m/s", hint: "First the field, V/b in volts per meter. Then the force, and then F τ/m." },
          solution: [`The field is ${num(V)} V over ${num(b / 100)} m, or ${num(E)} V/m.`, `The force on the charge is 1.602 × 10⁻¹⁹ × ${num(E)} = ${num(F)} N.`, `The ion gains F/m = ${num(F / m[0])} m/s each second and keeps it for a time τ.`, `So v = ${num(F / m[0])} × ${tau} × 10⁻⁹ = ${num(v)} m/s.`],
          sense: "It rushes around at several hundred meters a second, so the drift is far slower than that.",
          proof: () => drifting(F / m[0], tau * 1e-9),
        };
      }
      const g = r.pick([1, 2, 4, 5, 10]), V = r.pick([1, 2, 3, 0.5]), b = r.pick([1, 2, 3, 0.5]), ions = r.pick([1, 1, 2, 3, 0.5]), value = (g * V * ions) / b, I = r.pick([2, 3, 4, 6, 8]);
      if ([g, V, b, ions].filter((c) => c !== 1).length < 2 || Math.abs(value - 1) < 0.1) return null;
      const part = (c: number) => (c === 0.5 ? "half" : times(c));
      const list = [...(g > 1 ? [`all but 1/${g} of the ordinary gas is pumped out`] : []), ...(V !== 1 ? [`the voltage is made ${part(V)} as large`] : []), ...(b !== 1 ? [`the plates are moved until they're ${part(b)} as far apart`] : []), ...(ions !== 1 ? [`there are ${part(ions)} as many ions in each cubic meter`] : [])];
      const told = list.length > 1 ? `${list.slice(0, -1).join(", ")}, and ${list.at(-1)}` : list[0];
      return {
        question: `A current of ${I} microamperes flows between two plates in a gas, carried by ions. Then some things change: ${told}. Everything else stays the same. What is the current now, in microamperes?`,
        right: { value: I * value, why: `I = (q² n μ A/b) V. ${g > 1 ? `With 1/${g} of the gas the ions fly ${times(g)} as long, so μ is ${times(g)} as large. ` : ""}Altogether the current gets multiplied by ${num(value)}.` },
        wrong: [
          ...(g > 1 ? [{ value: (I * value) / g / g, why: `You let the thinner gas carry less. But the gas molecules don't carry any charge. They only get in the way of the ions.`, mistake: "carriers-only", work: [`1/${g} of the gas, 1/${g} of the current`] }, { value: (I * value) / g, why: "You left out the gas. With fewer molecules in the way, the ions fly longer between hits and drift faster.", mistake: "carriers-only", work: ["The ions are the same, so the gas doesn't matter"] }] : []),
          ...(b !== 1 ? [{ value: I * value * b * b, why: `The distance belongs on the bottom. ${b > 1 ? "Farther apart means a weaker field, and so a weaker pull." : "Closer together means a stronger field, and so a stronger pull."}`, mistake: "upside-down", work: [`× ${num(b)} instead of / ${num(b)}`] }] : []),
          ...(V !== 1 ? [{ value: I * value * V, why: "The voltage only counts once. It sets the force, and the force sets the drift.", mistake: "lost-square", work: [`${num(V)}² = ${num(V * V)} for the voltage`] }] : []),
          ...(ions !== 1 ? [{ value: (I * value) / ions, why: "The number of ions has changed too, and they're what carries the current.", mistake: "stopped-early", work: ["The change in the ions left out"] }] : []),
        ],
        typed: { unit: "µA", hint: "Go through I = (q² n μ A/b) V one letter at a time. What does the gas do to μ = τ/m?" },
        solution: [
          "The current is charge × number of ions × area × drift speed, and the drift is proportional to the field V/b and to τ.",
          ...(g > 1 ? [`Only 1/${g} of the gas is left, so the ions fly ${times(g)} as long between hits. That's a factor of ${g}.`] : []),
          ...(V !== 1 || b !== 1 ? [V === b ? "Voltage and distance have changed by the same factor, so the field V/b is the same as before." : `The field V/b becomes ${num(V)} / ${num(b)} = ${num(V / b)} times as large.`] : []),
          ...(ions !== 1 ? [`The number of ions gives a factor of ${num(ions)}.`] : []),
          `All together: ${I} × ${num(value)} = ${num(I * value)} microamperes.`,
        ],
        sense: g > 1 ? "Less gas gives more current. That seems odd until you see that the gas is only in the way." : "The current is proportional to the voltage, and that's Ohm's law.",
        proof: () => (I * ions * drifting((Q * V) / b, g)) / drifting(Q, 1),
      };
    }
    if (r.chance(0.5)) {
      const V = r.pick([50, 100, 200, 300, 400]), b = r.pick([1, 2, 3, 4, 5]), A = r.pick([4, 10, 20, 25, 50]), n = r.pick([1, 2, 3, 5, 8]) * 10 ** r.int(13, 15), mob = r.pick([1, 1.5, 2, 3]) * 1e15, F = (Q * V) / (b / 100), v = mob * F, I = round(Q * n * (A / 1e4) * v, 3), exact = I / (Q * (A / 1e4) * v), pow = Math.floor(Math.log10(exact)), value = exact / 10 ** pow;
      const amps = I * 1e6;
      if (v > 60 || amps < 0.001 || amps > 1000) return null;
      return {
        question: `Hot gas flows between two plates that are ${b} cm apart, with an area of ${A} cm² each and ${V} volts between them. You measure a current of ${num(amps)} microamperes. It's carried by one kind of ion with one missing electron, whose mobility is μ = ${num(mob)} m/s per newton. How many ions are there in a cubic meter, in units of 10${raised(pow)}?`,
        right: { value, why: `The drift speed is μ q V/b = ${num(v)} m/s. So n = I/(q A v) = ${num(exact)}.` },
        wrong: [
          { value: value / 1e4, why: `You left the area in cm². ${A} cm² is only ${num(A / 1e4)} m².`, mistake: "units-lost", work: [`${num(I)} / (1.602 × 10⁻¹⁹ × ${A} × ${num(v)}) = ${num(exact / 1e4)}`] },
          { value: (I / (Q * (A / 1e4) * mob * Q * V)) / 10 ** pow, why: `You used q V as the force. But the voltage is spread over the gap, so the force is q V/b.`, mistake: "stopped-early", work: [`F = 1.602 × 10⁻¹⁹ × ${V} = ${num(Q * V)} N`] },
          { value: value * 2, why: "There's no half in the drift speed. The mobility already tells you how fast an ion drifts under a force.", mistake: "equal-flights", work: [`v = ½ μ F = ${num(v / 2)} m/s`] },
        ],
        typed: { unit: `× 10${raised(pow)}`, hint: "First the drift speed, μ F. Then ask how many ions pass through the area in one second." },
        solution: [
          `The force on one ion is q V/b = 1.602 × 10⁻¹⁹ × ${V} / ${num(b / 100)} = ${num(F)} N.`,
          `It drifts at v = μ F = ${num(mob)} × ${num(F)} = ${num(v)} m/s.`,
          `In one second, all ions within ${num(v)} m of the plate arrive. With ${num(A / 1e4)} m² that's a volume of ${num((A / 1e4) * v)} m³.`,
          `They deliver I/q = ${num(I)} / (1.602 × 10⁻¹⁹) = ${num(I / Q)} charges each second.`,
          `So n = ${num(I / Q)} / ${par((A / 1e4) * v)} = ${num(exact)} in a cubic meter.`,
        ],
        sense: `The gas itself has some 10²⁴ molecules in a cubic meter. So only about one in ${num(10 ** Math.round(24 - pow))} is an ion, and yet you can count them.`,
        proof: () => solve((q) => { let charge = 0; for (let i = 0; i < 1000; i++) charge += Q * q * 10 ** pow * (A / 1e4) * (v / 1000); return charge - I; }, 0.01, 100),
      };
    }
    const m = r.pick([4.65e-26, 5.3e-26, 6.6e-26, 7.3e-26]), tau0 = r.pick([0.15, 0.2, 0.25]), random = r.pick([400, 450, 500]), share = r.pick([5, 10, 20]), thin = r.pick([1, 10, 100]), tau = tau0 * thin, field = ((share / 100) * random * m) / (Q * tau * 1e-9);
    return {
      question: `In a gas, Ohm's law only holds while the drift is small next to the random speed. An ion of ${num(m)} kg flies around at ${random} m/s. In ordinary air it gets hit after ${tau0} × 10⁻⁹ s on average${thin > 1 ? `, but here only 1/${thin} of the air is left` : ""}. At what field, in volts per meter, does its drift reach ${share} percent of the random speed? The charge is 1.602 × 10⁻¹⁹ C.`,
      right: { value: field, why: `The drift has to be ${num((share / 100) * random)} m/s. From v = q E τ/m the field is ${num(field)} V/m${thin > 1 ? `, with a τ ${thin} times as long as in ordinary air` : ""}.` },
      wrong: [
        ...(thin > 1 ? [{ value: field * thin, why: `You used the τ of ordinary air. But with 1/${thin} of the molecules the ion flies ${thin} times as long between hits.`, mistake: "carriers-only", work: [`τ = ${tau0} × 10⁻⁹ s`] }, { value: field * thin * thin, why: "In thinner air the ion flies longer between hits, not shorter.", mistake: "upside-down", work: [`τ = ${tau0} / ${thin} × 10⁻⁹ s`] }] : [{ value: field / (share / 100), why: `That's where the drift is as fast as the random motion itself. The question asks for only ${share} percent of it.`, mistake: "stopped-early", work: [`v = ${random} m/s`] }]),
        { value: field * 2, why: "You put a half into the drift speed. When hits come at random, there isn't one.", mistake: "equal-flights", work: ["v = ½ q E τ/m"] },
      ],
      typed: { unit: "V/m", hint: "First work out the drift speed they want. Then solve v = q E τ/m for E." },
      solution: [`${share} percent of ${random} m/s is ${num((share / 100) * random)} m/s.`, ...(thin > 1 ? [`With 1/${thin} of the air there are fewer hits, so τ = ${thin} × ${tau0} × 10⁻⁹ = ${num(tau)} × 10⁻⁹ s.`] : ["The drift speed is v = q E τ/m."]), `E = v m/(q τ) = ${num((share / 100) * random)} × ${num(m)} / (1.602 × 10⁻¹⁹ × ${num(tau)} × 10⁻⁹) = ${num(field)} V/m.`, "Well below this field the current is proportional to the voltage. Well above it, that's no longer true."],
      sense: "Ordinary air breaks into sparks at about 3 million volts per meter. Thin air needs much less, as neon tubes show.",
      proof: () => solve((e) => drifting((Q * e) / m, tau * 1e-9) - (share / 100) * random, 0, 1e9),
    };
  },
};

const downhill: Idea = {
  id: "flow-downhill", name: "A flow from many to few",
  spot: "There's more of something on one side than on the other, and you want to know how strongly it flows, or how large D is.",
  teach: [
    "Picture two rooms with an open door between them. In one there are 100 children running around at random, and in the other 60. Each minute, one child in ten happens to run through the door. So 10 go one way and 6 come the other way, which adds up to 4 going over, though no child was trying to. With 100 and 80 children it would be only 2. So what counts is the difference.",
    "A gas has no door, so we imagine a wall. The molecules that cross it from the left had their last hit about one l away on the left, where n is a little higher, and the ones from the right come from where it's a little lower. The steeper n falls, the larger the difference: J = −D dn/dx. The minus sign says that the flow goes downhill.",
    "D is l v/3. With longer flights the molecules come from farther away, where n differs more, and faster ones cross more often. The 3 comes from space: most molecules fly at a slant, and only one of the three directions goes across the wall.",
    "Once you know the flow through a square meter, the rest is like water in a pipe. A wider one lets more through, and a longer one makes the slope gentler.",
  ],
  see: {
    demo: { widget: "walk" },
    guess: "Before you start: will this one walker mostly go to one side, or will it stay near its start? Could you tell from its path on which side there are fewer of its kind?",
    saw: "It goes back and forth without any plan, and nothing in its path points to one side. Only when a lot of them start in one place do more of them leave it than come back.",
  },
  plan: [
    "How steep is it? Take the difference in n and divide it by the distance.",
    "D times the steepness is the flow through one square meter each second.",
    "Multiply by the area to get the whole flow.",
    "If you don't have D, it's l v/3. A thinner gas has a larger l, and so a larger D.",
    "Check the direction: from many to few.",
  ],
  say: {
    ask: "How can a smell spread to the other side of a room if no molecule knows where it's going?",
    points: ["Each molecule is equally likely to go in any direction", "Where there are more, more of them start in each direction", "So more cross from the full side than from the empty one", "The flow is the difference between two crowds, not something any molecule wants"],
    model: "No molecule has to know anything. After each hit, each one flies off in a random direction. But there are more of them on the full side, so more happen to cross to the empty side than come back from it. That difference is what we call the flow. Once both sides are equally full, just as many still cross, but then the two crowds cancel out.",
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
          question: `In ${f === 1 ? "" : f < 1 ? "dense " : "thin "}${gas}, a molecule flies ${num(l)} nm between two hits, at ${num(v)} m/s. How large is D = l v/3, in square millimeters per second?`,
          right: { value, why: `${num(l)} × 10⁻⁹ × ${num(v)} / 3 = ${num(value * 1e-6)} m²/s, which is ${num(value)} mm²/s.` },
          wrong: [
            { value: value * 3, why: "You left out the 3. Most molecules fly at a slant, and only one of the three directions of space goes across the wall.", mistake: "stopped-early", work: [`${num(l)} × 10⁻⁹ × ${num(v)} = ${num(value * 3e-6)}`] },
            { value: value / 1000, why: "1 m² is a million mm², not a thousand. With an area, each step in the unit counts twice.", mistake: "units-lost", work: [`${num(value * 1e-6)} m²/s = ${num(value / 1000)}`] },
            { value: value * 1.5, why: "You took half of l v, because half of them fly each way. But the other half comes from the other side and counts too, and together that makes l v again. The 3 comes from the slanted flights.", mistake: "one-stream", work: [`${num(l)} × 10⁻⁹ × ${num(v)} / 2`] },
          ],
          typed: { unit: "mm²/s", hint: "Use meters and meters per second, and change the unit only at the end." },
          solution: [`l v / 3 = ${num(l)} × 10⁻⁹ m × ${num(v)} m/s / 3 = ${num(value * 1e-6)} m²/s.`, `One square meter is 10⁶ mm², so that's ${num(value)} mm²/s.`],
          sense: "For ordinary air the measured value is about 20 mm²/s, and light gases have more. You can expect a rough picture like this one to be right within a factor of two or so.",
          proof: () => crossingFlow(l * 1e-9, v, 1) * 1e6,
        };
      }
      const [who, D, where] = r.pick([["Perfume", 0.07, "still air"], ["Water vapor", 0.25, "still air"], ["Oxygen", 0.2, "still air"], ["Carbon dioxide", 0.16, "still air"], ["Alcohol vapor", 0.12, "still air"]] as const), a = r.pick([20, 30, 40, 50, 60, 80, 100]), b = r.pick([0, 5, 10, 15, 20]), L = r.pick([2, 4, 5, 10, 20]);
      if (a - b < 10) return null;
      const value = (D * (a - b)) / L;
      return {
        question: `${who} spreads through ${where} along a pipe. At one point there are ${a} billion of its molecules in each cubic centimeter, and ${L} cm farther along ${b === 0 ? "there are none" : `there are only ${b} billion`}. In between, the number falls evenly. D is ${D} cm² per second. How many billion cross each square centimeter in a second?`,
        right: { value, why: `The number falls by ${a - b} over ${L} cm, which is ${num((a - b) / L)} per centimeter. Times D, that's ${num(value)}.` },
        wrong: [
          { value: D * (a - b), why: `You still have to divide by the ${L} cm. The flow depends on how steep the drop is, not on the difference alone.`, mistake: "stopped-early", work: [`${D} × ${a - b} = ${num(D * (a - b))}`] },
          ...(b > 0 ? [{ value: (D * a) / L, why: `Some come back from the other side, where there are ${b} billion. Only the difference counts.`, mistake: "one-stream", work: [`${D} × ${a} / ${L} = ${num((D * a) / L)}`] }] : []),
          { value: (a - b) / L, why: "That's the steepness. How strong the flow is depends on D as well.", mistake: "stopped-early", work: [`${a - b} / ${L} = ${num((a - b) / L)}`] },
          { value: (D * L) / (a - b), why: "Your steepness is upside down. A longer distance makes it gentler, so the distance belongs on the bottom.", mistake: "upside-down", work: [`${L} / ${a - b} = ${num(L / (a - b))}`, `${D} × ${num(L / (a - b))} = ${num((D * L) / (a - b))}`] },
        ],
        typed: { unit: "billion", hint: "Flow = D × steepness. How much does the number fall per centimeter?" },
        solution: [`Over ${L} cm the number falls by ${a} − ${b} = ${a - b} billion per cubic centimeter. So the steepness is ${a - b} / ${L} = ${num((a - b) / L)}.`, `J = D × steepness = ${D} × ${num((a - b) / L)} = ${num(value)} billion through each square centimeter in a second.`],
        sense: "Nobody pushes them across. It's just that more of them start on the full side.",
        // Another way: the flow downhill and the flow back up, counted one by one from the places of the last hits.
        proof: () => { const v = 45000, l = (3 * D) / v; return crossingFlow(l, v, (a - b) / L); },
      };
    }
    if (level === 2) {
      if (r.chance(0.5)) {
        const kind = r.int(0, 2), f = r.pick([2, 4, 5, 10, 20]), g = r.pick([1.5, 2]), hot = r.pick([[300, 600], [250, 400], [300, 450], [280, 350], [300, 1200]] as const);
        const s = kind === 0 ? { tell: `is pumped out until only 1/${f} of it is left, at the same temperature`, l: f, v: 1 } : kind === 1 ? { tell: `is heated in a closed tank from ${hot[0]} to ${num(hot[1])} K`, l: 1, v: Math.sqrt(hot[1] / hot[0]) } : { tell: `is replaced by another one that has just as many molecules in each cubic meter. They fly just as fast, but they're ${g === 2 ? "twice" : "1.5 times"} as wide`, l: 1 / (g * g), v: 1 };
        const value = s.l * s.v;
        const wrong: Made["wrong"] = kind === 0 ? [
          { value: 1 / f, why: "There are fewer molecules, that's right. But D says how far each one wanders, and with fewer in the way it wanders farther.", mistake: "carriers-only", work: [`1/${f} of the gas, 1/${f} of the spreading`] },
          { value: 1, why: "For heat, the number and the flights cancel. Here only the flights count, because D is about each single molecule.", mistake: "first-suspect", work: [`${f} / ${f} = 1`] },
          { value: Math.sqrt(f), why: "You took a square root, but there's none in l = 1/(n σ). The flights get longer by the whole factor.", mistake: "lost-square", work: [`√${f} = ${num(Math.sqrt(f))}`] },
        ] : kind === 1 ? [
          { value: hot[1] / hot[0], why: "The energy is proportional to the temperature. The speed goes as its square root, because the energy has v² in it.", mistake: "lost-square", work: [`${num(hot[1])} / ${hot[0]} = ${num(hot[1] / hot[0])}`] },
          { value: 1, why: "It's true that the flights are as long as before. But the molecules are faster.", mistake: "stopped-early", work: ["Just as many molecules, the same l, the same D"] },
          { value: hot[0] / hot[1], why: "Hot molecules are faster, so they spread faster, not more slowly.", mistake: "upside-down", work: [`${hot[0]} / ${num(hot[1])} = ${num(hot[0] / hot[1])}`] },
        ] : [
          { value: 1 / g, why: "The target is an area, so the width counts squared.", mistake: "lost-square", work: [`1 / ${g} = ${num(1 / g)}`] },
          { value: g * g, why: "Larger molecules get hit more often, so they don't get as far, and they spread more slowly.", mistake: "upside-down", work: [`${g}² = ${num(g * g)}`] },
          { value: 1, why: "There are just as many, and they're just as fast. But they're larger, so their flights are shorter.", mistake: "stopped-early", work: ["The same number, the same speed"] },
        ];
        return {
          question: `A gas ${s.tell}. How many times as large is its D now, if you use D = l v/3?`,
          right: { value, why: kind === 0 ? `With 1/${f} of the molecules in the way, the flights are ${times(f)} as long, and v is the same.` : kind === 1 ? `In a closed tank n stays the same, and so does l. The speed grows by √(${num(hot[1])}/${hot[0]}) = ${num(s.v)}.` : `The target is ${num(g * g)} times as large, so the flights are 1/${num(g * g)} as long.` },
          wrong,
          typed: { unit: "times", hint: "D = l v/3. What happens to l = 1/(n σ), and what happens to the speed?" },
          solution: kind === 0 ? [`l = 1/(n σ). With 1/${f} of the n, the flights are ${times(f)} as long.`, "The temperature is the same, so the speed v is too.", `D = l v/3 becomes ${times(f)} as large.`] : kind === 1 ? ["The tank is closed, so there are just as many molecules in each cubic meter as before, and l = 1/(n σ) stays the same.", "The average energy ½ m v² is proportional to the temperature, so v goes as its square root.", `√(${num(hot[1])} / ${hot[0]}) = √${num(hot[1] / hot[0])} = ${num(s.v)}, and D grows by the same factor.`] : [`The target is σ = π × width², so it becomes ${g}² = ${num(g * g)} times as large.`, `l = 1/(n σ) becomes 1/${num(g * g)} = ${num(value)} times as long.`, "The speed is the same, so D changes by the same factor."],
          sense: kind === 0 ? "In a good vacuum a smell crosses a chamber in an instant, because nothing holds it back." : kind === 1 ? "If the hot gas were free to expand, the flights would get longer too, and D would grow even more." : "That's one reason why the big, bulky molecules of a perfume spread slowly.",
          proof: () => crossingFlow(meanFlight(1e7 / s.l), 500 * s.v, 1) / crossingFlow(meanFlight(1e7), 500, 1),
        };
      }
      const [who, D, pow] = r.pick([["Perfume", 7e-6, 20], ["Carbon dioxide", 1.6e-5, 23], ["Water vapor", 2.5e-5, 23], ["Oxygen", 2e-5, 24]] as const), a = r.pick([2, 3, 4, 5, 6, 8]), b = r.pick([0, 0.5, 1, 1.5]), L = r.pick([10, 20, 25, 40, 50]), A = r.pick([1, 2, 3, 5, 10, 20]);
      const flow = (D * (A / 1e4) * (a - b) * 10 ** pow) / (L / 100), p = Math.floor(Math.log10(flow)), value = flow / 10 ** p;
      return {
        question: `${who} diffuses through a tube of still air that is ${L} cm long and has an opening of ${A} cm². At one end there are ${a} × 10${raised(pow)} of its molecules in a cubic meter, and at the other ${b === 0 ? "none, because a breeze carries them away" : `${b} × 10${raised(pow)}`}. D is ${num(D)} m²/s. After a while the flow is steady. How many molecules come through each second, in units of 10${raised(p)}?`,
        right: { value, why: `J = D × ${num((a - b) * 10 ** pow)} / ${num(L / 100)} = ${num((D * (a - b) * 10 ** pow) / (L / 100))} per square meter, and through ${num(A / 1e4)} m² that's ${num(flow)}.` },
        wrong: [
          { value: value * 1e4, why: "Your area is still in cm². One cm² is 10⁻⁴ m².", mistake: "units-lost", work: [`× ${A} instead of × ${num(A / 1e4)}`] },
          ...(b > 0 ? [{ value: (value * a) / (a - b), why: "Some of them diffuse back from the other end. The steepness comes from the difference.", mistake: "one-stream", work: [`${a} × 10${raised(pow)} / ${num(L / 100)}`] }] : []),
          { value: value / 100, why: "Your length is still in centimeters. The steepness has to be per meter.", mistake: "units-lost", work: [`/ ${L} instead of / ${num(L / 100)}`] },
          { value: value * (L / 100), why: "You left out how long the tube is. A longer one makes the slope gentler and the flow weaker.", mistake: "stopped-early", work: [`D × area × difference = ${num(flow * (L / 100))}`] },
        ],
        typed: { unit: `× 10${raised(p)}`, hint: "Steepness, times D, times the area, all in meters." },
        solution: [`The number falls by ${num((a - b) * 10 ** pow)} over ${num(L / 100)} m, so the steepness is ${num(((a - b) * 10 ** pow) / (L / 100))}.`, `Through each square meter: J = ${num(D)} × ${num(((a - b) * 10 ** pow) / (L / 100))} = ${num((D * (a - b) * 10 ** pow) / (L / 100))} each second.`, `The opening of the tube is only ${num(A / 1e4)} m², so ${num(flow)} come through each second.`],
        sense: "It sounds like a lot, but a gram of the stuff has more than 10²¹ molecules in it. Not much gets through still air.",
        proof: () => { const v = 400, l = (3 * D) / v; return (crossingFlow(l, v, ((a - b) * 10 ** pow) / (L / 100)) * (A / 1e4)) / 10 ** p; },
      };
    }
    if (r.chance(0.5)) {
      const [t, n] = r.pick([[10, 3.14e23], [20, 5.78e23], [25, 7.69e23], [30, 1.01e24], [40, 1.71e24]] as const), L = r.pick([2, 3, 4, 5, 6, 8, 10, 15]), h = r.pick([0, 20, 30, 40, 50, 60]), D = 2.5e-5, J = (D * n * (1 - h / 100)) / (L / 100), value = (J / 3.34e28) * 1000 * 86400;
      return {
        question: `There's water at the bottom of a narrow tube, ${L} cm below the open end. Just above the water there are ${num(n)} vapor molecules in a cubic meter, the equilibrium value at ${t} °C. The moving air at the open end has ${h === 0 ? "none" : `${h} percent of that`}. Inside the tube the air is still, with D = ${num(D)} m²/s. How many millimeters does the water level drop in a day? A cubic meter of water has 3.34 × 10²⁸ molecules.`,
        right: { value, why: `J = D × ${num(n * (1 - h / 100))} / ${num(L / 100)} = ${num(J)} molecules through each square meter in a second. In a day that's a layer of ${num(value)} mm.` },
        wrong: [
          ...(h > 0 ? [{ value: value / (1 - h / 100), why: `The air outside isn't dry. Vapor diffuses back from there too, so only the difference of ${100 - h} percent counts.`, mistake: "one-stream", work: [`${num(n)} / ${num(L / 100)}`] }] : []),
          { value: value / 86400, why: "That's the loss in one second, and a day has 86,400 of them.", mistake: "stopped-early", work: [`${num(J)} / (3.34 × 10²⁸) × 1,000 = ${num(value / 86400)}`] },
          { value: value / 1000, why: "That's the layer in meters. The question asks for millimeters.", mistake: "units-lost", work: [`${num(value / 1000)} m`] },
          { value: value / 100, why: "Your tube length is still in centimeters.", mistake: "units-lost", work: [`/ ${L} instead of / ${num(L / 100)}`] },
        ],
        typed: { unit: "mm", hint: "First find the flow of vapor up the tube, through one square meter. Then ask how thick a layer of water that is." },
        solution: [
          `The number of vapor molecules falls by ${num(n * (1 - h / 100))} per cubic meter over ${num(L / 100)} m.`,
          `J = ${num(D)} × ${num(n * (1 - h / 100))} / ${num(L / 100)} = ${num(J)} molecules through each square meter in a second.`,
          `That's a layer of ${num(J)} / (3.34 × 10²⁸) = ${num(J / 3.34e28)} m each second.`,
          `In a day of 86,400 seconds that makes ${num((J / 3.34e28) * 86400)} m, or ${num(value)} mm.`,
        ],
        sense: "With no air above it, the same water would lose more than a millimeter every second. What holds the vapor back is the slow random walk through the still air.",
        proof: () => { const v = 600, l = (3 * D) / v; return (crossingFlow(l, v, (n * (1 - h / 100)) / (L / 100)) / 3.34e28) * 1000 * 86400; },
      };
    }
    const La = r.pick([10, 20, 30, 40, 60]), Lb = r.pick([10, 20, 30, 40, 60]), Aa = r.pick([1, 2, 3, 4, 6]), Ab = r.pick([1, 2, 3, 4, 6]), ga = Aa / La, gb = Ab / Lb, value = (100 * ga) / (ga + gb), what = r.pick(["perfume", "a colored gas", "carbon dioxide", "a strong smell"]);
    if (Math.abs(value - 50) < 4 || Aa === Ab) return null;
    return {
      question: `Two tubes of still air are joined end to end. The first is ${La} cm long with an opening of ${Aa} cm², and the second is ${Lb} cm long with an opening of ${Ab} cm². The amount of ${what} at the start of the first tube is kept steady, and at the end of the second a breeze carries everything away. Once the flow is steady, how much of it is in each cubic centimeter at the joint, as a percentage of the amount at the start?`,
      right: { value, why: `The same flow goes through both tubes, so the drop over each is proportional to length / area: ${num(La / Aa)} to ${num(Lb / Ab)}. That leaves ${num(value)} percent at the joint.` },
      wrong: [
        { value: 50, why: "The joint lies between the ends, but the number doesn't have to be halfway there. It drops more where the tube is long or narrow.", mistake: "first-suspect", work: ["The joint is between the two, so half"] },
        { value: (100 * Lb) / (La + Lb), why: "You let it drop evenly over the whole length. That's only right if both tubes are equally wide.", mistake: "stopped-early", work: [`${Lb} / (${La} + ${Lb}) = ${num(Lb / (La + Lb))}`] },
        { value: 100 - value, why: `That's how much is lost in the first tube. The question asks what's left at the joint.`, mistake: "stopped-early", work: [`${num(La / Aa)} / ${num(La / Aa + Lb / Ab)} = ${num(1 - value / 100)}`] },
      ],
      typed: { unit: "%", hint: "Nothing piles up at the joint, so the same number goes through both tubes each second. Write D × area × drop / length for each one." },
      solution: [
        "Once the flow is steady, nothing piles up at the joint. So as much comes through the first tube as goes on through the second.",
        "Each flow is D × area × drop / length. If the flows are the same, the drop has to be proportional to length / area.",
        `First tube: ${La} / ${Aa} = ${num(La / Aa)}. Second tube: ${Lb} / ${Ab} = ${num(Lb / Ab)}.`,
        `The whole drop of 100 percent is shared in this ratio. The first tube takes ${num(100 - value)} percent of it, which leaves ${num(value)} percent.`,
      ],
      sense: `The ${La / Aa > Lb / Ab ? "first" : "second"} tube is harder to get through, so most of the drop happens there. It's just like two resistors in a row.`,
      // Another way: a small box at the joint, filled from one side and emptied on the other, until nothing changes.
      proof: () => { let n = 0; for (let i = 0; i < 5000; i++) n += 0.1 * (ga * (100 - n) - gb * n) / (ga + gb); return n; },
    };
  },
};

const bendCases: Record<Level, (Case | ((r: Random) => Case))[]> = {
  1: [
    (r) => {
      const [stuff, place] = r.pick([["perfume", "a slice of air in a corridor"], ["sugar", "a thin layer of still water"], ["dye", "a slice of jelly"], ["carbon dioxide", "a slice of the pipe between two rooms"]] as const), a = r.pick([300, 500, 800, 900]), b = r.pick([a, a - 100, a + 100]), more = b < a ? "grows" : b > a ? "falls" : "stays the same";
      const right = more === "grows" ? `It grows by ${a - b} billion each second` : more === "falls" ? `It falls by ${b - a} billion each second` : "It stays the same, though a lot flows through";
      return {
        question: `Every second, ${a} billion molecules of ${stuff} come into ${place} from the left, and ${b} billion go out on the right. What happens to the number inside?`,
        right: [right, more === "stays the same" ? "As much comes in as goes out, so nothing piles up and nothing runs out." : `What counts is what comes in minus what goes out: ${a} − ${b}.`],
        wrong: more === "stays the same"
          ? [["It stays the same, because nothing flows there", `${a} billion a second is a lot of flow. The number is steady because the two sides match.`, "steady-means-still"], [`It grows by ${a} billion each second`, "Just as many leave on the other side in the same second.", "one-stream"]]
          : [["It stays the same, because the flow is steady", "The flow may be steady, but it isn't the same on both sides. The difference has to build up inside, or come out of what's there.", "steady-means-still"], [more === "grows" ? `It grows by ${a} billion each second` : `It falls by ${b} billion each second`, "You only looked at one side of the slice.", "one-stream"]],
        solution: ["Draw the slice with two arrows, one going in and one going out.", `In: ${a}. Out: ${b}. The difference is ${more === "stays the same" ? "zero, so the number stays as it is" : `${Math.abs(a - b)}, so it ${more}`}.`],
        sense: "It's like your wallet: what counts is what comes in minus what goes out.",
        because: "Molecules don't vanish, and no new ones are made. So whatever doesn't go out has to be inside still.",
      };
    },
    (r) => {
      const [stuff, where] = r.pick([["ink", "in still water"], ["onion smell", "in a quiet room"], ["colored gas", "in still air"], ["salt", "in a still tank of water"]] as const);
      return {
        question: `There's a thick spot of ${stuff} ${where}, and it gets thinner toward both sides. What happens right at the top of the hump, and why?`,
        right: ["The number falls, because more leave on both sides than come in", "From the top it's downhill on both sides, so there's a flow away in both directions."],
        wrong: [["It stays the same, because the curve is level at the top and nothing flows", "It's true that there's no slope exactly at the top. But a little to the left and right there is one, and it leads away on both sides.", "steady-means-still"], ["It falls, because the molecules are looking for empty places", "It does fall, but no molecule is looking for anything. There are just more of them starting at the top than next to it.", "one-stream"]],
        solution: ["Take a thin slice around the top.", "On its left the curve slopes down to the left, so there's a flow out that way. On its right, the same thing happens to the right.", "Molecules flow out on both sides and nothing makes up for it, so the number falls and the hump gets lower."],
        sense: "Left alone, every hump gets lower and wider. None ever gets higher.",
        because: "Some molecules of the slice wander off to both sides, and fewer wander in from the thinner places next to it to replace them.",
      };
    },
    (r) => {
      const [thing, a, b] = r.pick([["Two rooms with an open door", "left", "right"], ["Two tanks joined by a pipe", "upper", "lower"], ["The two halves of a box, with the wall between them taken out,", "left", "right"]] as const), gas = r.pick(["perfume", "helium", "colored gas"]);
      return {
        question: `${thing} have had the same amount of ${gas} in each cubic meter for hours. Do molecules of ${gas} still go from the ${a} side to the ${b} one?`,
        right: [`Yes, and just as many come back from the ${b} side`, "They fly around just as before. It's just that the two crowds are equal now, so they cancel out."],
        wrong: [["No, because there's no reason to go to the other side anymore", "There never was a reason. They crossed by chance before, and they still do.", "one-stream"], ["No, because the numbers aren't changing anymore", "Steady numbers tell you that the two flows are equal, not that nobody crosses.", "steady-means-still"]],
        solution: [`Every now and then a molecule happens to cross over, no matter what's on the other side.`, "With equal numbers on both sides, equally many cross each way.", "So the net flow is zero, but the traffic is as lively as ever."],
        sense: "If you marked some of them, after a while you'd find marked ones everywhere.",
        because: "At the same temperature the molecules move just as fast as before. Nothing has slowed them down.",
      };
    },
    (r) => {
      const k = r.int(20, 80), who = r.pick(PEOPLE);
      return {
        question: `${who} follows a single dye molecule in a glass of still water. There's much more dye on its left than on its right. It has just been hit. What's the chance that it goes to the right next?`,
        right: ["One half, the same as to the left", "The water hits it equally from all sides. The dye around it makes no difference to it."],
        wrong: [["More than one half, since there's less dye on the right", "The dye as a whole does move to the right. But that comes from the numbers on both sides, not from any single molecule.", "one-stream"], [`Less than one half, since the last ${k} hits already pushed it to the right`, "The hits have no memory, so what happened before doesn't count.", "overdue"]],
        solution: ["Water molecules hit it from all sides with the same chance.", "It doesn't notice where the other dye molecules are, so left and right are equally likely."],
        sense: "The dye still spreads to the right, because more of them start on the left.",
        because: "If you took all the other dye away, this one molecule would wander in just the same way.",
      };
    },
  ],
  2: [
    (r) => {
      const [stuff, from, to] = r.pick([["Perfume", "a room full of it", "a clean one"], ["Carbon dioxide", "a tank", "the open air"], ["Salt", "a tank of brine", "a tank that's flushed with fresh water"], ["Water vapor", "a wet cellar", "a dry attic"]] as const), a = r.pick([80, 90, 100, 120]);
      return {
        question: `${stuff} diffuses through a long tube from ${from} to ${to}. After a while the number falls in a straight line, from ${a} at one end to zero at the other. How strong is the flow a quarter of the way along, compared with three quarters of the way?`,
        right: ["Equally strong", "The flow depends on the slope, and a straight line has the same slope everywhere."],
        wrong: [["Three times as strong, since there are three times as many there", "It's true that three times as many cross toward the far end there. But nearly three times as many come back too. What's left over depends on the slope, and that's the same.", "one-stream"], ["Stronger near the start, because some get lost on the way", "Then they'd be piling up in the tube, and the numbers would still be changing.", "first-suspect"]],
        solution: ["The flow is D times the slope of the curve.", "A straight line drops by the same amount in every centimeter.", "So the flow is the same everywhere in the tube, and what comes in at one end goes out at the other."],
        sense: "In a steady state it has to be like this, or the number in between would grow or shrink.",
        because: "Take the part of the tube between the two places. The number in it is steady, so as much has to come in as goes out.",
      };
    },
    (r) => {
      const c = r.pick([60, 70, 80]), left = c + r.pick([30, 40, 50]), drop = r.pick([10, 15, 20]), right = c - drop, rise = left - c - (c - right), who = r.pick(PEOPLE);
      return {
        question: `${who} divides a tube of still water into equal slices and counts the dye in three neighbors: ${left}, ${c} and ${right} units. In a minute, a tenth of the difference between two neighbors moves across. How does the middle slice change in the next minute?`,
        right: [`It gains ${some(rise / 10, "units")}`, `${some((left - c) / 10, "units")} ${left - c === 10 ? "comes" : "come"} in from the left, and ${num((c - right) / 10)} ${c - right === 10 ? "goes" : "go"} out on the right.`],
        wrong: [[`It loses ${some((c - right) / 10, "units")}`, "That's only what goes out on the right. More than that comes in from the left.", "one-stream", [`(${c} − ${right}) / 10 = ${num((c - right) / 10)}`]], ["It doesn't change, because dye flows steadily from left to right", "It does flow, but not evenly. The slope on the left is steeper than the one on the right.", "steady-means-still"], [`It gains ${num((left - right) / 10)} units`, "You let both flows go into the slice. But on the right side the dye goes out, so you have to subtract that part.", "one-stream", [`(${left} − ${right}) / 10 = ${num((left - right) / 10)}`]]],
        solution: [`From the left: (${left} − ${c}) / 10 = ${some((left - c) / 10, "units")} in.`, `To the right: (${c} − ${right}) / 10 = ${some((c - right) / 10, "units")} out.`, `So the middle gains ${num((left - c) / 10)} − ${num((c - right) / 10)} = ${some(rise / 10, "units")}.`],
        sense: `The middle is below the average of its two neighbors, ${num((left + right) / 2)}. Any slice that's below that average fills up.`,
        because: "The curve sags at the middle slice, like a hanging rope. In a sag the number always grows.",
      };
    },
    (r) => {
      const v = r.pick([10, 20, 50, 100]), stuff = r.pick(["dye", "sugar", "oxygen"]);
      return {
        question: `At a certain place in still water there are ${v} units of ${stuff}. The curve of n slopes there, and it's bent like a hanging rope: on both sides it lies above the straight line that just touches it here. What happens to the number here?`,
        right: ["It grows", "In a sag, more comes in on the steeper side than goes out on the other."],
        wrong: [["It falls, because it flows on downhill", "It does flow on. But at the same time, more comes down from the steep side.", "one-stream"], ["It stays the same, because the slope carries everything through", "A slope makes a flow. But the bend decides whether the two flows are equal, and here they aren't.", "steady-means-still"]],
        solution: ["The flow on each side depends on the slope there.", "In a sag, the curve is steeper on the side it comes down from than on the side where it goes on down.", "So more comes in than goes out, and the number grows."],
        sense: "On a hump it's the other way around. So hollows fill and humps shrink, until everything is even.",
        because: "The number here is less than the average of its neighbors, so mixing with them can only raise it.",
      };
    },
    (r) => {
      const [stuff, m] = r.pick([["ink", "water"], ["syrup", "tea"], ["dye", "jelly"]] as const);
      return {
        question: `A drop of ${stuff} spreads in still ${m}. You watch a place some distance away from the drop. How does the amount there change over time?`,
        right: ["It grows at first, and later it falls again", "First the edge of the hump reaches the place. Later the whole hump gets so low that there's less everywhere."],
        wrong: [["It grows until it's as thick as the drop was", "There's only so much in the drop. The more room it takes up, the thinner it has to be.", "first-suspect"], ["It falls from the start, because a spreading drop gets thinner", "In the middle that's right. But out here there was nothing at first, so it can only grow.", "first-suspect"]],
        solution: ["At the start there's nothing at this place.", "Out on the side of a hump the curve sags, and there the number grows.", "The hump gets wider, until the place lies under its rounded top. From then on the number falls.", "In the end the drop is spread thinly over everything."],
        sense: "The turn comes when the width of the hump is as large as the distance to the place.",
        because: "The total amount stays the same. Out here it first has to arrive and in the end thin out, so somewhere in between there has to be a highest point.",
      };
    },
  ],
  3: [
    (r) => {
      const [stuff, eater] = r.pick([["Oxygen", "living cells that use it up"], ["Sugar", "bacteria that eat it"], ["A poison gas", "charcoal that traps it"]] as const);
      return {
        question: `${stuff} diffuses into a layer of ${eater} at every depth. After a while the amounts stop changing. What does the curve of n look like, from the surface inward?`,
        right: ["It drops steeply at first, then more and more gently", "Each slice keeps some for itself, so less and less flows on. And a weaker flow needs a gentler slope."],
        wrong: [["It's a straight line, since nothing changes anymore", "On a straight line the flow is the same everywhere. But here every slice takes some out, so it has to get more than it passes on.", "steady-means-still"], ["It's level, because the amounts are in balance", "Without a slope nothing would flow in, and the inside would get nothing.", "steady-means-still"]],
        solution: ["In the steady state, each slice gets exactly what it takes out plus what it passes on.", "So in every slice the flow in is larger than the flow out.", "The flow depends on the slope, so the slope has to get gentler from slice to slice on the way in."],
        sense: "It's like this in your own tissue between two fine blood vessels. If they were too far apart, the middle would get nothing.",
        because: "Where a curve sags, diffusion alone would make the number grow. But here exactly that much gets taken away all the time, so it stays the same.",
      };
    },
    (r) => {
      const [A1, A2] = r.pick([[4, 1], [6, 2], [9, 3], [10, 2]] as const), k = A1 / A2, stuff = r.pick(["a gas", "perfume", "water vapor"]);
      return {
        question: `Halfway along, a tube narrows from ${A1} cm² to ${A2} cm². ${capital(stuff)} diffuses through it at a steady rate. How do the slopes of the curve of n compare in the two parts?`,
        right: [`In the narrow part it's ${times(k)} as steep`, `The same number has to get through 1/${k} of the area each second. So each square centimeter has to carry ${times(k)} as much.`],
        wrong: [["They're equal, since the same amount flows through both", "The total is the same, but it goes through different areas. The slope gives the flow through each square centimeter.", "first-suspect"], [`In the wide part it's ${times(k)} as steep`, "In the wide part each square centimeter doesn't have much to carry, so a gentle slope is enough.", "upside-down"]],
        solution: ["In the steady state nothing piles up, so the same number goes through both parts each second.", "That number is D × slope × area.", `The narrow part has 1/${k} of the area, so its slope has to be ${times(k)} as large.`],
        sense: "So the number drops quickly where the tube is narrow, because that's the part that holds back the flow.",
        because: "If the slopes were equal, more would come through the wide part than the narrow one could take, and it would pile up at the joint.",
      };
    },
    (r) => {
      const [body, hot, cold] = r.pick([["A metal rod", 100, 0], ["A brick wall", 20, 0], ["A glass rod", 80, 20], ["A stone slab", 60, 10]] as const);
      return {
        question: `${body} is kept at ${hot} °C on one side and at ${cold} °C on the other. Heat spreads through it by the same rule as molecules through a gas. At first all of it was at ${cold} °C. What does the temperature in the middle do?`,
        right: [`It rises to ${num((hot + cold) / 2)} °C and stops there, but heat keeps flowing through`, "In the end the temperature falls in a straight line, and then as much heat comes in as goes out."],
        wrong: [[`It rises to ${hot} °C, because heat keeps coming in`, "Heat also goes out on the cold side, and the warmer the middle gets, the more of it does.", "one-stream"], ["It rises, and once it stops, the heat has stopped flowing too", "The temperature stops rising because the two flows are equal. As long as there's a slope, heat flows.", "steady-means-still"]],
        solution: ["At first the curve sags: hot on one side and cold everywhere else. In a sag the temperature rises.", "As the curve gets straighter, the temperature rises more slowly.", `Once it's a straight line, nothing changes anymore. The middle is then halfway between ${hot} and ${cold}, at ${num((hot + cold) / 2)} °C.`, "The slope is still there, so heat keeps flowing."],
        sense: "It's the same in the wall of a heated house in winter. The temperatures are steady, and the whole time you're paying for the heat that goes out.",
        because: "The same equation has the same solutions, whether it's about molecules or heat. A straight line has no bend, so it doesn't change.",
      };
    },
    (r) => {
      const [mid, side] = r.pick([[100, 80], [90, 50], [120, 60], [60, 40]] as const), who = r.pick(PEOPLE);
      return {
        question: `${who} puts two drops of dye in still water, side by side. The curve between them has a dip with ${side} units, and the two tops have ${mid}. Which of these can happen by diffusion alone?`,
        right: [`The dip fills up past ${side}, and then everything thins out`, "On both sides of the dip there's more dye, so it gets fed from both."],
        wrong: [[`One top grows above ${mid}, because the dye collects there`, "A top loses dye on both sides. For it to grow, more would have to come uphill than go downhill.", "one-stream"], [`The dip stays at ${side}, because it's level at its lowest point`, "There's no slope exactly at the lowest point, but there is one on each side of it, and both lead inward.", "steady-means-still"]],
        solution: ["In a dip the flows from both sides lead inward, so the number grows.", "At a top the flows lead outward, so the number falls.", "So the two humps merge into one, and that one gets lower and wider."],
        sense: "If you ever see a film where two humps grow apart, it's running backward.",
        because: "Each slice moves toward the average of its neighbors, so no slice can ever get above the highest one there was.",
      };
    },
  ],
};

const bentCurve: Idea = {
  id: "bent-curve", name: "Does the number change?", concept: true,
  spot: "Something flows through a place, and you want to know if the number there grows, falls or stays the same, or what one single molecule does.",
  teach: [
    "Think of a lobby with two doors at noon. People come in through one and go out through the other. If 50 come in each minute and 50 go out, the number inside never changes, and yet it's a busy place. If 50 come in and only 40 go out, it fills up. To know which it is, you have to look at both doors.",
    "A thin slice of gas is like that lobby, and the slope of the curve decides how many come through each door. If the slope is the same on both sides, as much comes in as goes out, and the number stays the same. That's a straight line.",
    "If the curve is bent, the two slopes are different. On a hump it's downhill on both sides, so both doors lead out and the number falls. In a hollow both lead in, and it grows. So it's the bend that decides: dn/dt = D d²n/dx².",
    "Here's a quick test. Compare a place with the average of its two neighbors. If it's above the average it falls, if it's below it rises, and if it's right at the average it stays the same.",
  ],
  see: {
    demo: { plot: "diffuse" },
    guess: "Watch position 2, to the right of the middle, while you move the time from 0.5 to 20. In the middle the amount of ink only goes down. What does it do at 2?",
    saw: "At 2 it first grows, from 0.01 at time 0.5 to about 0.14 at time 4, and then it falls again to 0.09 at time 20. As long as the curve sags there, the place fills up. Once it lies under the rounded top, it empties.",
  },
  plan: [
    "Draw a thin slice with a flow on each side.",
    "How large is each flow? It depends on the slope there, and it goes downhill.",
    "Take in minus out: does the number grow, fall or stay the same?",
    "Straight curve: it stays the same. Hump: it falls. Hollow: it grows.",
    "One single molecule goes left or right with equal chance, whatever the curve looks like.",
  ],
  say: {
    ask: "The number of molecules in the middle of a pipe has been the same for an hour. Does that mean nothing is moving there?",
    points: ["No, there can be a strong flow the whole time", "The flow depends on the slope of the curve", "The number stays the same when as many come in as go out", "That's what happens when the curve is a straight line"],
    model: "No, a lot can be flowing through. Whether something flows depends on the slope: if there are more on the left than on the right, more come over from the left. The number in the middle only changes if the flow in and the flow out are different. When the curve is a straight line, they're equal. Then the number is steady, like the level of a river, and the flow keeps going.",
  },
  step: "How the hump flattens",
  before: { lesson: "describing-motion", what: "what a slope tells you, and how the slope itself can change" },
  make: fromCases(bendCases),
};

/** What spreads where, with D in m² per second. */
const SPREADS = [["sugar", "still water", 5e-10], ["salt", "still water", 1.5e-9], ["oxygen", "still water", 2e-9], ["a protein", "still water", 1e-10], ["a dye", "clear jelly", 4e-10], ["a perfume", "still air", 7e-6], ["water vapor", "still air", 2.5e-5], ["carbon", "steel at 1,000 °C", 3e-11]] as const;
/** The unit of time in which a number of seconds is easy to read. */
const clock = (t: number): readonly [string, number] => (t >= 2 * 31557600 ? ["years", 31557600] : t >= 2 * 86400 ? ["days", 86400] : t >= 7200 ? ["hours", 3600] : t >= 120 ? ["minutes", 60] : ["seconds", 1]);
const lengthUnit = (x: number): readonly [string, number] => (x >= 0.01 ? ["cm", 0.01] : x > 0.00009 ? ["mm", 0.001] : ["thousandths of a millimeter", 1e-6]);

const spreadTime: Idea = {
  id: "spread-time", name: "Quick over short distances, hopeless over long ones",
  spot: "Something spreads without wind or stirring. You know the distance and want the time, or the other way around.",
  teach: [
    "Imagine someone who has lost all sense of direction and takes one step a second, each in a random direction. After 100 seconds he's typically 10 steps away, and after 10,000 seconds 100 steps. Getting ten times as far took a hundred times as long, because most of his steps undo each other.",
    "For molecules that becomes width² = 2 D t, where the width is the typical distance along one direction and D tells you how quickly they wander. For a small molecule it's about 10⁻⁹ m² per second in water and some 10⁻⁵ in air, ten thousand times as much.",
    "Try it for a cell, a hundredth of a millimeter: t = 10⁻¹⁰/(2 × 10⁻⁹) = 0.05 seconds. One centimeter is a thousand times as far, so it takes a million times as long, 14 hours. And a meter takes 16 years.",
    "That's why small creatures can live on diffusion alone, while large ones need a heart and lungs. And when a smell crosses a room within a minute, it was moving air that carried it.",
  ],
  see: {
    demo: { plot: "diffuse" },
    guess: "At time 1 the typical spread is 1. When will it be 4: at time 4, at 8, or later? Move the slider until the readout shows it.",
    saw: "It takes until time 16. To get four times as wide, it needs sixteen times as long. And from 16 to 20 the spread hardly grows anymore, while at the start it shoots ahead.",
  },
  plan: [
    "Is the air or the liquid still? If it moves, that does most of the carrying.",
    "To compare two distances, ask how many times as far it is. Square that, and you have how many times as long it takes.",
    "If you know D: t = x²/(2 D), or x = √(2 D t), with everything in meters and seconds.",
    "Ask how far away the farthest point is. If it comes from two sides, that's only half the thickness.",
    "Check it against a cell: 0.01 mm in water takes about a twentieth of a second.",
  ],
  say: {
    ask: "Oxygen gets from a fine blood vessel to a cell by itself in a moment. Why can't it get from your lungs to your toes the same way?",
    points: ["Diffusion is a random walk", "The time goes as the square of the distance", "A hundredth of a millimeter takes a fraction of a second", "A meter is a hundred thousand times as far, so it takes ten billion times as long, many years"],
    model: "Because the time grows with the square of the distance. It's only a hundredth of a millimeter to the next cell, and that takes a fraction of a second. To my toes it's more than a meter. That's over a hundred thousand times as far, so it takes more than ten billion times as long, which is many years. So the blood carries the oxygen the long way, and diffusion only does the last bit.",
  },
  step: "Good over short distances",
  before: { lesson: "brownian-motion", what: "why a random walk of N steps gets only √N steps away" },
  make: (r, level): Made | null => {
    if (level === 1) {
      const f = r.pick([2, 3, 4, 5, 6, 8, 10, 20]), who = r.pick([["A dye", "in still water", "mm", 0.001, 4e-10], ["Sugar", "in tea that nobody stirs", "mm", 0.001, 5e-10], ["A perfume", "in still air", "cm", 0.01, 7e-6], ["Salt", "in jelly", "mm", 0.001, 1.2e-9], ["Carbon", "in red-hot steel", "mm", 0.001, 3e-11], ["A protein", "in still water", "mm", 0.001, 9e-11]] as const), x = r.pick([1, 2, 3, 4, 5, 6]), real = (x * who[3]) ** 2 / (2 * who[4]) / r.pick([0.8, 1, 1.25]), [unit, size] = clock(real), t = round(real / size, real / size < 10 ? 1 : 2), back = r.chance(0.35);
      if (t * f * f > 5000) return null;
      const long = some(t, unit);
      if (back) return {
        question: `${who[0]} ${who[1]} spreads ${x} ${who[2]} in ${long}. How far has it spread after ${num(t * f * f)} ${unit}, in ${who[2]}?`,
        right: { value: x * f, why: `That's ${f * f} times as long. The distance grows as the square root of the time, √${f * f} = ${f}, so it's ${x} × ${f} = ${x * f}.` },
        wrong: [
          { value: x * f * f, why: "You let the distance grow evenly with the time. But the longer a random walk goes on, the more slowly it gets away.", mistake: "time-with-distance", work: [`${x} × ${f * f} = ${num(x * f * f)}`] },
          { value: f, why: `${f} is how many times as far it gets. The question asks for the distance.`, mistake: "stopped-early", work: [`√${f * f} = ${f}`] },
          { value: x * f ** 4, why: "You squared where you need a square root. The time goes as the square of the distance, so the distance goes as the square root of the time.", mistake: "lost-square", work: [`${x} × ${f * f}² = ${num(x * f ** 4)}`] },
        ],
        typed: { unit: who[2], hint: "How many times as long is it? The distance goes as the square root of that." },
        solution: [`${num(t * f * f)} / ${t} = ${f * f}, so it's ${f * f} times as long.`, `The square of the distance is proportional to the time. So the distance is √${f * f} = ${f} times as large, which is ${x * f} ${who[2]}.`],
        sense: "The first bit goes fast, and then it drags on.",
        proof: () => (x * widths()[2 * f * f]) / widths()[2],
      };
      return {
        question: `${who[0]} ${who[1]} spreads ${x} ${who[2]} in ${long}. How many ${unit} does it take to spread ${x * f} ${who[2]}?`,
        right: { value: t * f * f, why: `That's ${times(f)} as far, so it takes ${f}² = ${f * f} times as long.` },
        wrong: [
          { value: t * f, why: `It's ${times(f)} as far, but that takes more than ${times(f)} as long, because a random walker keeps undoing its own progress.`, mistake: "time-with-distance", work: [`${x * f} / ${x} = ${f}`, `${f} × ${t} = ${t * f}`] },
          { value: t * Math.sqrt(f), why: "The square root answers the other question, how far it gets in a given time. For the time you need the square.", mistake: "lost-square", work: [`${t} × √${f} = ${num(t * Math.sqrt(f))}`] },
          { value: f * f, why: `${f * f} is how many times as long it takes. The first ${x} ${who[2]} took ${long}.`, mistake: "stopped-early", work: [`${f}² = ${f * f}`] },
        ],
        typed: { unit, hint: "How many times as far is it? The time goes as the square of that." },
        solution: [`${x * f} / ${x} = ${f}, so it's ${times(f)} as far.`, `In a random walk the time goes as the square of the distance, so it takes ${f}² = ${f * f} times as long.`, `${f * f} × ${t} = ${num(t * f * f)} ${unit}.`],
        sense: "If you ever see it go much faster than this, something is moving or stirring it.",
        proof: () => (widths().findIndex((w) => w > f * widths()[2] * 0.9999) / 2) * t,
      };
    }
    if (level === 2) {
      const [what, where, D] = r.pick(SPREADS), gas = D > 1e-7, metal = where.startsWith("steel");
      if (r.chance(0.55)) {
        const x = r.pick(gas ? [0.01, 0.05, 0.1, 0.5, 1, 3, 5] : metal ? [1e-4, 2e-4, 5e-4, 1e-3, 2e-3] : [1e-5, 5e-5, 1e-4, 1e-3, 5e-3, 1e-2, 0.05]), t = (x * x) / (2 * D), [unit, size] = clock(t), [lu, ls] = lengthUnit(x), value = t / size;
        if (t < 0.01) return null;
        return {
          question: `How long does ${what} take to spread ${x < 1 ? `${num(x / ls)} ${lu}` : `${x} m`} through ${where} by diffusion alone? D is ${num(D)} m²/s. Give the time in ${unit}.`,
          right: { value, why: `t = x²/(2 D) = (${num(x)})² / (2 × ${num(D)}) = ${num(t)} s${size > 1 ? `, or ${num(value)} ${unit}` : ""}.` },
          wrong: [
            { value: value * 2, why: "You left out the 2. Along one direction, width² = 2 D t.", mistake: "stopped-early", work: [`(${num(x)})² / ${par(D)} = ${num(2 * t)} s`] },
            { value: x / (2 * D) / size, why: "You didn't square the distance. The units show it: m² divided by m²/s gives seconds.", mistake: "time-with-distance", work: [`${num(x)} / (2 × ${num(D)}) = ${num(x / (2 * D))}`] },
            ...(size > 1 ? [{ value: t, why: `That's the time in seconds. The question asks for ${unit}.`, mistake: "stopped-early", work: [`${num(t)} s`] }] : [{ value: value * 100, why: "Your length is off by a factor of ten, and squaring makes that a hundred. Try turning it into meters again.", mistake: "units-lost", work: [`(${num(x * 10)})² / (2 × ${num(D)}) = ${num(t * 100)} s`] }]),
          ],
          typed: { unit, hint: "width² = 2 D t, with the width in meters." },
          solution: [`In meters the distance is ${num(x)}, and its square is ${num(x * x)}.`, `Since width² = 2 D t, we get t = ${num(x * x)} / (2 × ${num(D)}) = ${num(t)} s.`, ...(size > 1 ? [`Divide by ${num(size)}, and that's ${num(value)} ${unit}.`] : ["That's all it takes over such a short distance."])],
          sense: gas ? x > 0.4 ? "In a real room the air moves, so the smell gets there much sooner than that." : "In water, the same distance would take some ten thousand times as long." : metal ? "That's how steel gets a hard skin: it spends hours in glowing coal dust for a layer about a millimeter thick." : x < 1e-3 ? "Over such a small distance diffusion is quick, and it doesn't cost any energy." : what === "sugar" || what === "salt" ? "That's why we use a spoon." : "Without any stirring, even a few millimeters take a while.",
          proof: () => waiting(D, x) / size,
        };
      }
      const time = r.pick([["a second", 1], ["10 seconds", 10], ["a minute", 60], ["10 minutes", 600], ["an hour", 3600], ["a day", 86400], ["a week", 604800], ["a year", 31557600]] as const), x = Math.sqrt(2 * D * time[1]), [lu, ls] = lengthUnit(x), value = x / ls;
      if (gas && time[1] > 1e5) return null;
      return {
        question: `How far does ${what} spread through ${where} in ${time[0]} by diffusion alone? D is ${num(D)} m²/s. Give the typical distance along one direction, in ${lu}.`,
        right: { value, why: `x = √(2 D t) = √(2 × ${num(D)} × ${num(time[1])}) = ${num(x)} m, or ${num(value)} ${lu}.` },
        wrong: [
          { value: value / Math.SQRT2, why: "You left out the 2. Along one direction, width² = 2 D t.", mistake: "stopped-early", work: [`√(${num(D)} × ${num(time[1])}) = ${num(x / Math.SQRT2)} m`] },
          { value: (x * x) / ls, why: "That's the width squared. You still have to take the square root.", mistake: "stopped-early", work: [`2 × ${num(D)} × ${num(time[1])} = ${num(x * x)}`] },
          { value: value * 10, why: `You lost a power of ten on the way to ${lu}.`, mistake: "units-lost", work: [`${num(x)} m = ${num(value * 10)} ${lu}`] },
          { value: (x * Math.sqrt(time[1])) / ls, why: "You took the time out of the square root. But the distance doesn't grow evenly with the time.", mistake: "time-with-distance", work: [`√(2 × ${num(D)}) × ${num(time[1])}`] },
        ],
        typed: { unit: lu, hint: "width² = 2 D t. Put in the seconds, take the square root, and then change the unit." },
        solution: [`2 D t = 2 × ${num(D)} × ${num(time[1])} = ${num(x * x)} m², and that's the square of the width.`, `Its square root is ${num(x)} m.`, `In ${lu} that's ${num(value)}.`],
        sense: `In four times the time it would only get twice as far, ${num(2 * value)} ${lu}.`,
        proof: () => spread(D, time[1]) / ls,
      };
    }
    if (r.chance(0.5)) {
      const [stream, u, D, what, place] = r.pick([["Blood creeps through the finest vessels", 5e-4, 2e-9, "oxygen", "the blood"], ["The sap in a large plant cell streams around", 1e-5, 1e-9, "sugar", "the sap"], ["Groundwater seeps through sand", 1e-6, 1e-9, "salt", "the water"], ["Air drifts through a quiet room", 0.05, 7e-6, "a perfume", "the air"], ["Sap rises in a tree", 1e-3, 5e-10, "sugar", "the sap"], ["Water flows slowly through a gill", 1e-3, 2e-9, "oxygen", "the water"]] as const), k = r.pick([1, 1, 2, 0.5]), v = u * k, x = (2 * D) / v, [lu, ls] = lengthUnit(x), value = x / ls;
      return {
        question: `${stream} at ${num(v * 1000)} mm per second. It carries ${what} along, which also diffuses in ${place} with D = ${num(D)} m²/s. Over short distances diffusion is quicker than being carried. At what distance do both take equally long, in ${lu}?`,
        right: { value, why: `Being carried takes x/v, and diffusion takes x²/(2 D). Those are equal at x = 2 D/v = ${num(x)} m, or ${num(value)} ${lu}.` },
        wrong: [
          { value: value / 2, why: "You lost the 2 from width² = 2 D t.", mistake: "stopped-early", work: [`D/v = ${num(x / 2)} m`] },
          { value: value / 1000, why: "You left the speed in millimeters per second. In meters per second the number is a thousand times smaller, so the distance comes out a thousand times larger.", mistake: "units-lost", work: [`2 × ${num(D)} / ${par(v * 1000)} = ${num(x / 1000)}`] },
          { value: v / (2 * D), why: "Your fraction is upside down. A faster stream takes over at a shorter distance, so the speed belongs on the bottom.", mistake: "upside-down", work: [`v/(2 D) = ${num(v / (2 * D))}`] },
        ],
        typed: { unit: lu, hint: "Write down the time for each of the two. One goes as x, the other as x²." },
        solution: [`Being carried over a distance x takes a time x / v, with v = ${num(v)} m/s.`, "Diffusion takes x²/(2 D).", "Set them equal: x²/(2 D) = x/v. Divide both sides by x and you get x = 2 D/v.", `x = 2 × ${num(D)} / ${par(v)} = ${num(x)} m, which is ${num(value)} ${lu}.`],
        sense: "Below this distance diffusion wins, and above it the stream does. That's why nature uses vessels for the long haul and diffusion for the last bit.",
        proof: () => solve((q) => waiting(D, q) - q / v, x / 6, x * 5) / ls,
      };
    }
    const [creature, D] = r.pick([["A flatworm", 1.5e-9], ["A leech with no blood vessels", 1.5e-9], ["A clump of growing cells in a dish", 1.2e-9], ["A film of bacteria between two streams of water", 1.6e-9], ["The body of a jellyfish between its two skins", 1.8e-9]] as const), t = r.pick([20, 30, 60, 100, 120, 200, 300]), x = Math.sqrt(2 * D * t), value = 2000 * x;
    return {
      question: `${creature} gets its oxygen only by diffusion, from above and from below. Inside it, D is ${num(D)} m²/s. No cell should have to wait longer than ${t} seconds for new oxygen. How thick can it be at most, in millimeters?`,
      right: { value, why: `In ${t} s oxygen gets √(2 × ${num(D)} × ${t}) = ${num(x)} m far. It comes from both sides, so the thickness can be twice that, ${num(value)} mm.` },
      wrong: [
        { value: value / 2, why: "That's how far oxygen gets from one side. But the other side brings in some too, so it can be twice as thick.", mistake: "stopped-early", work: [`√(2 × ${num(D)} × ${t}) = ${num(x)} m`] },
        { value: value * Math.SQRT2, why: "You doubled inside the square root as well. First find how far it gets from one side, and then double that.", mistake: "lost-square", work: [`2 × √(4 × ${num(D)} × ${t}) = ${num((value * Math.SQRT2) / 1000)} m`] },
        { value: 2 * x * x * 1e6, why: "You left out the square root. 2 D t is the square of the distance.", mistake: "lost-square", work: [`2 × ${num(D)} × ${t} = ${num(x * x)}`] },
        { value: value * 10, why: "You lost a power of ten between meters and millimeters.", mistake: "units-lost", work: [`${num(2 * x)} m = ${num(value * 10)} mm`] },
      ],
      typed: { unit: "mm", hint: "How far does oxygen get in this time? And which cell is the farthest from any surface?" },
      solution: [`In ${t} seconds, oxygen gets x = √(2 D t) = √(2 × ${num(D)} × ${t}) = ${num(x)} m from the surface.`, "The hardest cell to reach is the one in the middle, the same distance from both surfaces.", `So the thickness can be 2 × ${num(x)} = ${num(2 * x)} m, which is ${num(value)} mm.`],
      sense: "A body like this can be as long and as wide as it likes, but it has to stay thin. If it were twice as thick, its cells would have to wait four times as long.",
      proof: () => 2000 * spread(D, t),
    };
  },
};

/** How thick water is at some temperatures in °C, compared with 20 °C. */
const THICKNESS: Record<number, number> = { 5: 1.517, 10: 1.305, 20: 1, 25: 0.889, 37: 0.691, 40: 0.652, 50: 0.546, 60: 0.466, 70: 0.403, 80: 0.354 };

const dragAndWander: Idea = {
  id: "drag-and-wander", name: "What slows the drift also breaks up the wandering",
  spot: "You know how easily something is dragged or how quickly it spreads, and you want the other one. Or you're given a pull together with D.",
  teach: [
    "Try to walk straight through a dense crowd, and you'll only move slowly. Now stand in the same crowd and let yourself be pushed around, and you hardly get away from your spot. In a thin crowd both are easier. It's the same crowd that does both, so the two must be connected.",
    "The first number is the mobility μ, the drift speed for each newton of pull, and the second is D. Both depend on the time τ that a molecule gets to go its own way: μ = τ/m and D = k T τ/m. If you divide them, τ and m cancel, and you get D = μ k T.",
    "There's a proof that doesn't use collisions at all. Pull the molecules in a closed box toward the floor. They pile up as e^(−F x/(k T)), and then the pile stays as it is. So each second, as much must wander up as gets dragged down, and that's only possible if D = μ k T. It doesn't matter what the molecule looks like or what it's swimming in.",
    "So one easy measurement gives you a hard one. Watch how a speck wanders, and you know how fast it will sink.",
  ],
  see: {
    demo: { plot: "grainwalk" },
    guess: "This is a grain wandering around with nobody pulling on it. Read off how far it gets in 1 minute. Then make the liquid 4 times as thick, so it would be only a quarter as easy to drag. Does that matter to a grain that's left alone?",
    saw: "It does. The distance falls from 7.2 to 3.6 thousandths of a millimeter. That's half as far, so width² = 2 D t is a quarter, and so is D. The drag alone has slowed the wandering, just as D = μ k T says.",
  },
  plan: [
    "Which one do you know, μ or D? You get the other one from D = μ k T.",
    "At a fixed temperature the two go up and down together, by the same factor.",
    "With a pull F, the drift speed is μ F = D F/(k T).",
    "If the temperature changes, so does k T, and usually μ does too.",
    "Use kelvin, and joules for k T: at 20 °C it's 4.05 × 10⁻²¹ J.",
  ],
  say: {
    ask: "If I want to know how fast a virus spreads in water by itself, why does it help to drag it with a force?",
    points: ["The same hits from the water molecules are behind both", "If it's hard to drag, it's also hard for it to wander away", "The two are linked by D = μ k T", "So from the drag speed I can work out the spreading, for any shape"],
    model: "Because the same hits do both. The water molecules that hold the virus back when I drag it also break up its wandering when I leave it alone. The link is D = μ k T, and it holds for any size and shape. So I pull with a known force and measure how fast it drifts, and that gives me the mobility. Times k T, that's D, and once I have D I know how far it spreads in an hour or a day.",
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
        question: `In ${at}, ${who} has D = ${num(start0)} m²/s. In ${medium} at the same temperature, it can be dragged ${easier ? `${times(f)} as easily` : `only 1/${num(f)} as easily`}. How large is its D there, in units of 10${raised(p)} m²/s?`,
        right: { value, why: `D = μ k T. At the same temperature D is proportional to μ, so it's ${easier ? times(f) : `1/${num(f)}`} as large: ${num(value0)} m²/s.` },
        wrong: [
          { value: start, why: "It's true that nobody pulls on it when it wanders. But the hits that slow it down when it's pulled also break up its free flights.", mistake: "two-separate", work: [`D has nothing to do with dragging, so it's still ${num(start0)}`] },
          { value: start * (easier ? 1 / f : f), why: easier ? "If it's easier to drag, it also wanders more easily, so D gets larger." : "If it's harder to drag, it also wanders less easily, so D gets smaller.", mistake: "upside-down", work: [`${num(start0)} ${easier ? "/" : "×"} ${f}`] },
          { value: start * Math.sqrt(easier ? f : 1 / f), why: "D is proportional to μ itself. The square root belongs to the distance, which is √(2 D t).", mistake: "lost-square", work: [`${num(start0)} × √${easier ? f : `(1/${num(f)})`}`] },
        ],
        typed: { unit: `× 10${raised(p)} m²/s`, hint: "D = μ k T. Which of the three things on the right has changed?" },
        solution: ["D = μ k T holds for any molecule in any liquid.", `T is the same, and μ is ${easier ? `${times(f)} as large` : `1/${num(f)} of what it was`}.`, `So D is ${easier ? `${times(f)} as large` : `1/${num(f)} as large`}: ${num(value0)} m²/s.`],
        sense: easier ? "In a thin liquid it moves around more easily, whether it's pulled or not." : "In a thick liquid nothing spreads quickly, and nothing sinks quickly either.",
        proof: () => { const mu = start0 / (K * 293); return fromPile(easier ? mu * f : mu / f, 293) / 10 ** p; },
      };
      const t = r.pick([10, 20, 25, 37, 50]), T = t + 273, m0 = r.pick([1, 1.5, 2, 3, 4, 5, 8]), q = r.pick([9, 10, 11, 12]), D = m0 * 10 ** q * K * T, pd = Math.floor(Math.log10(D) + 1e-9), v2 = D / 10 ** pd;
      if (D > 6e-9) return null;
      return {
        question: `In a liquid at ${t} °C, a molecule drifts at ${num(m0 * 10 ** q)} m/s for each newton of pull. How large is its D, in units of 10${raised(pd)} m²/s? k = 1.381 × 10⁻²³ J per kelvin.`,
        right: { value: v2, why: `D = μ k T = ${num(m0 * 10 ** q)} × 1.381 × 10⁻²³ × ${T} = ${num(D)} m²/s.` },
        wrong: [
          { value: (v2 * t) / T, why: `You put ${t} °C into k T. But the temperature has to count from absolute zero, so it's ${T} K.`, mistake: "units-lost", work: [`${num(m0 * 10 ** q)} × 1.381 × 10⁻²³ × ${t} = ${num((D * t) / T)}`] },
          { value: v2 * 1.5, why: "You used 3/2 k T, the average energy of motion. But there's no 3/2 in D = μ k T, because D is about one direction.", mistake: "stopped-early", work: [`3/2 × ${num(D)} = ${num(1.5 * D)} m²/s`] },
          { value: v2 * 3, why: "You counted all three directions. But D is about spreading along one line.", mistake: "stopped-early", work: [`3 × ${num(D)} = ${num(3 * D)} m²/s`] },
        ],
        typed: { unit: `× 10${raised(pd)} m²/s`, hint: "D = μ k T, with T in kelvin." },
        solution: [`${t} °C is ${T} K, so k T = 1.381 × 10⁻²³ × ${T} = ${num(K * T)} J.`, `D = μ k T = ${num(m0 * 10 ** q)} × ${num(K * T)} = ${num(D)} m²/s.`],
        sense: "A sugar molecule in water has about 5 × 10⁻¹⁰, and a large protein has ten times less.",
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
            ...(z > 1 ? [{ value: micro / z, why: `You counted one charge. But this one carries ${z}, and the field pulls on each of them.`, mistake: "stopped-early", work: [`F = 1.602 × 10⁻¹⁹ × ${num(E)} = ${num(Q * E)} N`] }] : []),
            { value: (micro * T) / t, why: `You put ${t} °C into k T. It has to be ${T} K.`, mistake: "units-lost", work: [`k T = 1.381 × 10⁻²³ × ${t}`] },
            { value: micro / 1.5, why: "You used 3/2 k T, the average energy of motion. The formula is D = μ k T, without the 3/2.", mistake: "stopped-early", work: [`μ = D/(3/2 k T) = ${num(D / (1.5 * K * T))}`] },
            { value: micro / 2, why: "There's no half in the drift. The mobility already is the drift speed for each newton.", mistake: "equal-flights", work: [`½ × ${num(micro)}`] },
          ],
          typed: { unit: "µm/s", hint: "Get the mobility from D, as D/(k T). Then multiply by the force, q E." },
          solution: [`k T = 1.381 × 10⁻²³ × ${T} = ${num(K * T)} J.`, `The mobility is μ = D/(k T) = ${num(D)} / ${par(K * T)} = ${num(D / (K * T))} m/s per newton.`, `The force is ${z === 1 ? "" : `${z} × `}1.602 × 10⁻¹⁹ × ${num(E)} = ${num(F)} N.`, `v = μ F = ${num(v)} m/s, or ${num(micro)} micrometers per second.`],
          sense: "That's slow, and yet it's how people sort molecules in a gel: after an hour the quick ones are ahead of the slow ones.",
          proof: () => solve((q) => fromPile(q / F, T) - D, v / 9, v * 9) * 1e6,
        };
      }
      const t2 = r.pick([40, 50, 60, 70, 80]), T2 = t2 + 273, g = round(THICKNESS[t] / THICKNESS[t2], 2), value = (g * T2) / T, up = r.chance(0.6);
      if (t2 - t < 15) return null;
      return {
        question: up ? `Water is warmed from ${t} to ${t2} °C. It gets thinner, and ${what} in it can now be dragged ${times(g)} as easily. How many times as large does its D become?` : `Water is warmed from ${t} to ${t2} °C, and the D of ${what} in it becomes ${num(round(value, 3))} times as large. How many times as easily can it be dragged now?`,
        right: up ? { value, why: `D = μ k T. μ grows by a factor of ${num(g)}, and T by ${T2} / ${T} = ${num(T2 / T)}. Together that's ${num(value)}.` } : { value: (round(value, 3) * T) / T2, why: `μ = D/(k T). D becomes ${num(round(value, 3))} times as large and T ${num(T2 / T)} times, so μ becomes ${num((round(value, 3) * T) / T2)} times as large.` },
        wrong: up ? [
          { value: g, why: "That's only what the thinner water does. The molecules also hit harder, by the ratio of the absolute temperatures.", mistake: "stopped-early", work: [`Only μ: ${num(g)}`] },
          { value: (g * t2) / t, why: "You used the ratio of the Celsius numbers. In k T the temperature counts from absolute zero.", mistake: "units-lost", work: [`${t2} / ${t} = ${num(t2 / t)}`] },
          { value: T2 / T, why: "That's only what the heat in k T does. The water has also become thinner.", mistake: "two-separate", work: [`${T2} / ${T} = ${num(T2 / T)}`] },
          { value: (g * T) / T2, why: "The hits get stronger when it's warmer, so this factor helps the wandering and doesn't hold it back.", mistake: "upside-down", work: [`${num(g)} / ${num(T2 / T)} = ${num((g * T) / T2)}`] },
        ] : [
          { value: round(value, 3), why: "Part of the growth in D comes from the stronger hits, which have nothing to do with the drag. Divide by the ratio of the temperatures.", mistake: "stopped-early", work: [`The same factor as D: ${num(round(value, 3))}`] },
          { value: (round(value, 3) * t) / t2, why: "You used the ratio of the Celsius numbers. In k T the temperature counts from absolute zero.", mistake: "units-lost", work: [`${t2} / ${t} = ${num(t2 / t)}`] },
          { value: (round(value, 3) * T2) / T, why: "You multiplied by the ratio of the temperatures. But D already includes it, so divide.", mistake: "upside-down", work: [`${num(round(value, 3))} × ${num(T2 / T)} = ${num((round(value, 3) * T2) / T)}`] },
        ],
        typed: { unit: "times", hint: "D = μ k T. Two things on the right have changed. Use kelvin." },
        solution: [`In kelvin the temperatures are ${T} and ${T2}, so k T grows by a factor of ${T2} / ${T} = ${num(T2 / T)}.`, ...(up ? [`The mobility grows by a factor of ${num(g)}.`, `So D = μ k T grows by a factor of ${num(g)} × ${num(T2 / T)} = ${num(value)}.`] : [`D = μ k T has grown by a factor of ${num(round(value, 3))}.`, `So μ has grown by a factor of ${num(round(value, 3))} / ${num(T2 / T)} = ${num((round(value, 3) * T) / T2)}.`])],
        sense: "The thinner water does more than the stronger hits. That's why everything spreads so much faster in hot tea.",
        proof: () => (up ? fromPile(g * 1e11, T2) / fromPile(1e11, T) : solve((q) => fromPile(q * 1e11, T2) / fromPile(1e11, T) - round(value, 3), 0.1, 9)),
      };
    }
    if (r.chance(0.5)) {
      const t = r.pick([20, 25]), T = t + 273, [stuff, D, m] = r.pick([["a small protein", 1.1e-10, 4e-24], ["hemoglobin, the red protein in blood,", 7e-11, 2.7e-23], ["a large protein", 4e-11, 2e-22], ["a small virus", 1.5e-11, 4e-21]] as const), heavy = r.pick([1e4, 2e4, 5e4, 1e5, 2e5]), a = heavy * 9.8, F = m * a, v = (D * F) / (K * T), mm = r.pick([1, 2, 5, 10]), secs = mm / 1000 / v, [unit, size] = clock(secs), value = secs / size;
      if (secs < 100 || secs > 6e5) return null;
      return {
        question: `In water at ${t} °C, ${stuff} has D = ${num(D)} m²/s. The mass of one molecule or particle is ${num(m)} kg, after subtracting the water it pushes aside. In an ultracentrifuge everything seems ${num(heavy)} times as heavy as normal. How long does it take to drift ${mm} mm outward, in ${unit}? k = 1.381 × 10⁻²³ J per kelvin.`,
        right: { value, why: `The pull is ${num(F)} N and μ = D/(k T) = ${num(D / (K * T))}, so it drifts at ${num(v)} m/s. For ${mm} mm that takes ${num(value)} ${unit}.` },
        wrong: [
          { value: value * heavy, why: `You used its normal weight. But in the ultracentrifuge the pull is ${num(heavy)} times as strong.`, mistake: "stopped-early", work: [`F = ${num(m)} × 9.8 = ${num(m * 9.8)} N`] },
          { value: (mm / 1000) ** 2 / (2 * D) / size, why: "That's how long it takes to wander that far without any pull. But here it's being dragged.", mistake: "first-suspect", work: [`x²/(2 D) = ${num((mm / 1000) ** 2 / (2 * D))} s`] },
          { value: value * 9.8, why: "You used mass times the factor as the force. But a force is mass times acceleration, and here the acceleration is 9.8 times the factor.", mistake: "stopped-early", work: [`F = ${num(m)} × ${num(heavy)} = ${num(m * heavy)}`] },
        ],
        typed: { unit, hint: "First the pull: mass × 9.8 × the factor. Then the drift speed D F/(k T), and then the time." },
        solution: [`The pull is ${num(m)} × 9.8 × ${num(heavy)} = ${num(F)} N.`, `D gives us the mobility: D/(k T) = ${num(D)} / ${par(K * T)} = ${num(D / (K * T))}.`, `The drift speed is μ F = ${num(v)} m/s.`, `At this speed, ${num(mm / 1000)} m takes ${num(mm / 1000)} / ${par(v)} = ${num(secs)} s, which is ${num(value)} ${unit}.`],
        sense: "At its normal weight it would take thousands of times as long, and by then the wandering would have mixed everything up again.",
        proof: () => (mm / 1000) / solve((q) => fromPile(q / F, T) - D, v / 9, v * 9) / size,
      };
    }
    const T = r.pick([288, 290, 293, 295, 298, 300]), sec = r.pick([10, 20, 30, 60, 120]), rad = r.pick([0.2, 0.25, 0.3, 0.4, 0.5]), mu = 1 / (6 * Math.PI * 1e-3 * rad * 1e-6), x = round(Math.sqrt(2 * mu * K * T * sec) * 1e6, 3), F = r.pick([1, 2, 3, 5]) * 1e-14, v = round(mu * F * 1e6, 3), k = (x * 1e-6) ** 2 / (2 * sec) / ((v * 1e-6) / F) / T, who = r.pick(PEOPLE);
    return {
      question: `${who} drags a tiny bead through water with a force of ${num(F)} N, and it drifts at ${num(v)} micrometers per second. Then ${who} lets it wander, and in ${sec} seconds it typically gets ${num(x)} micrometers away along one line. The water is at ${T} K. What does that give for Boltzmann's constant, in units of 10⁻²³ J per kelvin?`,
      right: { value: k * 1e23, why: `μ = ${num((v * 1e-6) / F)} and D = x²/(2 t) = ${num((x * 1e-6) ** 2 / (2 * sec))}. So k = D/(μ T) = ${num(k)} J per kelvin.` },
      wrong: [
        { value: k * 2e23, why: "You left out the 2: x² = 2 D t.", mistake: "stopped-early", work: [`D = x²/t = ${num((x * 1e-6) ** 2 / sec)}`] },
        { value: (k * 2e23) / 3, why: "You used 3/2 k T, the average energy of motion. For spreading along one line it's D = μ k T.", mistake: "stopped-early", work: ["D = μ × 3/2 k T"] },
        { value: k * T * 1e23, why: `That's k T, in units of 10⁻²³ J. Divide it by the ${T} K.`, mistake: "stopped-early", work: [`D/μ = ${num(k * T)}`] },
      ],
      typed: { unit: "× 10⁻²³ J/K", hint: "Dragging it gives μ = v/F, and letting it wander gives D = x²/(2 t). Then use D = μ k T." },
      solution: [`Dragging: μ = v/F = ${num(v)} × 10⁻⁶ / ${par(F)} = ${num((v * 1e-6) / F)} m/s per newton.`, `Wandering: D = x²/(2 t) = (${num(x)} × 10⁻⁶)² / (2 × ${sec}) = ${num((x * 1e-6) ** 2 / (2 * sec))} m²/s.`, `D = μ k T, so k = D/(μ T) = ${num((x * 1e-6) ** 2 / (2 * sec))} / (${num((v * 1e-6) / F)} × ${T}).`, `That gives ${num(k)} J per kelvin.`],
      sense: "Today's value is 1.381 × 10⁻²³, and it tells you how many atoms there are in a gram. So with a bead under a microscope, you can count atoms.",
      proof: () => solve((q) => { const D = (v * 1e-6 / F) * q * 1e-23 * T; return spread(D, sec) - x * 1e-6; }, 0.3, 6),
    };
  },
};

/** Gases with their width in nm, speed at 300 K in m/s, and the heat that one molecule takes up for each kelvin, in units of k. */
const HEATS = [["air", 0.37, 470, 2.5], ["nitrogen", 0.37, 475, 2.5], ["argon", 0.36, 400, 1.5], ["helium", 0.22, 1260, 1.5], ["neon", 0.26, 560, 1.5], ["hydrogen", 0.27, 1780, 2.5]] as const;

const heatCarried: Idea = {
  id: "heat-carried", name: "Fewer carriers, longer flights",
  spot: "Heat crosses a gap with gas in it, such as two panes, a thermos or a foam. The gas gets thinner, warmer or replaced, and you want to know what the heat does.",
  teach: [
    "Imagine people carrying water from a well to a fire. With 100 of them crowded together, each one can only pass a bucket along to the next. With 50, each one has to walk twice as far with it. There are half as many carriers, but each one takes every bucket twice as far, so just as much water arrives.",
    "Molecules carry heat like that. One from the warm side takes its bit of energy along for one free flight and then hands it on. At half the density there are half as many of them, but the flights are twice as long, because l = 1/(n σ). So in κ = n c v l/3 the n and the l cancel, which leaves κ = c v/(3 σ). The thinner air carries heat just as well as before.",
    "That works until the flights are as long as the gap. Then nobody can carry a bucket any farther, because the wall is in the way. From there on, fewer molecules really do mean less heat, in proportion.",
    "That's why a thermos needs a really good vacuum. At normal pressure a flight is 70 nm. To make it as long as a gap of 5 mm, there has to be about 70,000 times less air.",
  ],
  see: {
    demo: { plot: "thermos" },
    guess: "The gap is 5 mm. Go from 5 to 2 on the pressure scale, which means pumping out all but a thousandth of the air. How much less heat do you think gets through? Make your guess first. Then go on to 0 and to −2.",
    saw: "At 2 it's still 96 percent, though only a thousandth of the air is left. At 0 it's 19 percent, because now the flights are longer than the gap. At −2 it's a fifth of one percent. So the last steps are the ones that really help.",
  },
  plan: [
    "How long is a free flight now? It's 70 nm in ordinary air, and longer in proportion when the air is thinner.",
    "Compare that with the gap.",
    "If it's much shorter than the gap, the density doesn't matter: κ = c v/(3 σ).",
    "If it's longer than the gap, the wall ends the flight, and the heat is proportional to the number of molecules.",
    "The heat through a wall or a gap is κ × area × temperature difference / thickness.",
  ],
  say: {
    ask: "I pumped nine tenths of the air out of my double window, and it doesn't keep the room any warmer. Why not?",
    points: ["Only a tenth of the molecules are left to carry heat", "But each one flies ten times as far before it hands its heat on", "The two cancel", "Pumping only helps once the flights are as long as the gap"],
    model: "Because the molecules that are left make up for it. There are only a tenth as many, but with so few in the way, each one flies ten times as far and takes its heat ten times as far. So just as much gets across. That only changes once the flights are as long as the gap between the panes. Then the glass stops them, and from there on every bit of air you pump out counts. But to get there you'd have to take out nearly all of it.",
  },
  step: "Carrying heat",
  before: { lesson: "gases", what: "how the speed of the molecules depends on the temperature" },
  make: (r, level): Made | null => {
    /** Heat carried through one wall: each molecule brings along the warmth of the place of its last hit. The hits are with others and, in a narrow gap, with the walls. */
    const carried = (n: number, l: number, v = 500, c = 1) => area((s) => 0.5 * n * c * v * s * (l * s), -1, 1, 400);
    if (level === 1) {
      if (r.chance(0.5)) {
        const f = r.pick([2, 3, 4, 5, 10, 20, 50, 100]), gap = r.pick([4, 5, 6, 8, 10, 12, 15, 20]), dens = r.chance(0.3) && f <= 10, [what, hot] = r.pick([["two panes of a window", "the warm pane"], ["the walls of a cooler", "the warm wall"], ["the two walls of a cheap flask", "the hot wall"], ["a radiator and a metal plate", "the radiator"]] as const), W = r.pick([20, 30, 40, 50, 60, 80, 100, 120]);
        return {
          question: `There's a gap of ${gap} mm with still air between ${what}. The air molecules carry ${W} watts across from ${hot}. ${dens ? `Then air is pumped in until there's ${times(f)} as much` : `Then air is pumped out until only 1/${f} of it is left`}. How many watts do they carry now?`,
          right: { value: W, why: `There are ${dens ? `${times(f)} as many carriers` : `1/${f} as many carriers`}, but each flight is ${dens ? `1/${f} as long` : `${times(f)} as long`}. The two cancel, because the flights are still far shorter than the gap.` },
          wrong: [
            { value: dens ? W * f : W / f, why: `You counted the molecules. But each one now carries its load ${dens ? `only 1/${f} as far` : `${times(f)} as far`}.`, mistake: "carriers-only", work: [dens ? `${W} × ${f} = ${num(W * f)}` : `${W} / ${f} = ${num(W / f)}`] },
            { value: dens ? W / f : W * f, why: "You only counted the length of the flights. The number of carriers has changed too.", mistake: "stopped-early", work: [dens ? `${W} / ${f} = ${num(W / f)}` : `${W} × ${f} = ${num(W * f)}`] },
            { value: dens ? W * f * f : W / (f * f), why: "Both the number and the flights count, but they work against each other.", mistake: "carriers-only", work: [dens ? `${W} × ${f}² = ${num(W * f * f)}` : `${W} / ${f}² = ${num(W / (f * f))}`] },
          ],
          typed: { unit: "W", hint: "Two things change: how many carriers there are, and how far each one takes its load." },
          solution: [`The number of carriers n becomes ${dens ? `${times(f)} as large` : `1/${f} of what it was`}.`, `The mean free path l = 1/(n σ) becomes ${dens ? `1/${f} as long` : `${times(f)} as long`}: about ${num(dens ? 70 / f : 70 * f)} nm, which is still tiny next to ${gap} mm.`, `The heat is proportional to n × l, and that hasn't changed, so it's still ${W} watts.`],
          sense: "Maxwell didn't believe this at first. So he and his wife tested the same thing with the friction of air, and it was true.",
          proof: () => (W * carried(dens ? f : 1 / f, meanFlight(dens ? f : 1 / f))) / carried(1, meanFlight(1)),
        };
      }
      const area2 = r.pick([0.5, 1, 1.5, 2, 3]), d = r.pick([5, 8, 10, 12, 15, 20]), dT = r.pick([10, 15, 20, 25, 30]), [stuff, kap] = r.pick([["still air", 0.026], ["argon", 0.018], ["still air", 0.026], ["krypton", 0.0095]] as const), P = (kap * area2 * dT) / (d / 1000);
      return {
        question: `A gap of ${d} mm is filled with ${stuff}, with κ = ${kap} watts per meter per degree. It has an area of ${area2} m², and one side is ${dT} degrees warmer than the other. How much heat do the molecules carry across each second, in watts?`,
        right: { value: P, why: `The temperature falls by ${num(dT / (d / 1000), 4)} degrees per meter. Times κ and the area: ${kap} × ${num(dT / (d / 1000), 4)} × ${area2} = ${num(P)} W.` },
        wrong: [
          { value: P / 1000, why: "Your thickness is still in millimeters. κ goes with a drop in degrees per meter.", mistake: "units-lost", work: [`${kap} × ${area2} × ${dT} / ${d} = ${num(P / 1000)}`] },
          ...(area2 !== 1 ? [{ value: P / area2, why: `That's for one square meter. This gap has ${area2}.`, mistake: "stopped-early", work: [`${kap} × ${num(dT / (d / 1000), 4)} = ${num(P / area2)}`] }] : []),
          { value: kap * area2 * dT * (d / 1000), why: "You multiplied by the thickness. But a thicker layer lets less heat through, so divide.", mistake: "upside-down", work: [`${kap} × ${area2} × ${dT} × ${num(d / 1000)}`] },
          { value: kap * area2 * dT, why: "You left out the thickness. It decides how steeply the temperature falls.", mistake: "stopped-early", work: [`${kap} × ${area2} × ${dT} = ${num(kap * area2 * dT)}`] },
        ],
        typed: { unit: "W", hint: "How many degrees does the temperature fall per meter? Use the thickness in meters." },
        solution: [`The temperature falls by ${dT} degrees over ${num(d / 1000)} m, which is ${num(dT / (d / 1000), 4)} degrees per meter.`, `So ${kap} × ${num(dT / (d / 1000), 4)} = ${num((kap * dT) / (d / 1000))} watts go through one square meter, and through ${area2} m² it's ${num(P)} watts.`],
        sense: "A real window loses more than that. Heat also crosses as light, and in a wide gap the gas starts to circulate.",
        proof: () => { const n = 2.4e25, v = 470, l = 7e-8, c = (3 * kap) / (n * v * l); return (carried(n, l, v, c) * area2 * dT) / (d / 1000); },
      };
    }
    if (level === 2) {
      if (r.chance(0.55)) {
        const [gas, w, v0, c] = r.pick(HEATS), T = r.pick([200, 250, 300, 400, 500, 600]), v = round(v0 * Math.sqrt(T / 300), 3), sigma = round(Math.PI * w * w, 3), kap = (c * K * v) / (3 * sigma * 1e-18), value = kap * 1000, p = r.pick(["", ", in a flask at ordinary pressure,", ", in a tank at five times ordinary pressure,", ", in a tube at a tenth of ordinary pressure,"]);
        return {
          question: `In ${gas} at ${T} K${p} a molecule flies at ${num(v)} m/s and has a cross-section of ${num(sigma * 10)} × 10⁻¹⁹ m². It takes up ${c} k of energy per degree, with k = 1.381 × 10⁻²³ J per kelvin. What does the simple theory give for κ, in thousandths of a watt per meter per degree?`,
          right: { value, why: `κ = c v/(3 σ) = ${num(c * K)} × ${num(v)} / (3 × ${num(sigma * 1e-18)}) = ${num(kap)}. The pressure drops out.` },
          wrong: [
            { value: value * 3, why: "You left out the 3. Because most molecules fly at a slant, only a third of l v counts across the gap.", mistake: "stopped-early", work: [`${num(c * K)} × ${num(v)} / ${par(sigma * 1e-18)} = ${num(3 * kap)}`] },
            { value: value / c, why: `You used k for the energy one molecule takes up. For ${gas} it's ${c} k per degree.`, mistake: "stopped-early", work: [`1.381 × 10⁻²³ × ${num(v)} / (3 σ) = ${num(kap / c)}`] },
            ...(p.includes("five") ? [{ value: value * 5, why: "There are five times as many molecules, but their flights are only a fifth as long, so the pressure drops out.", mistake: "carriers-only", work: [`5 × ${num(value)} = ${num(5 * value)}`] }] : p.includes("tenth") ? [{ value: value / 10, why: "There are a tenth as many molecules, but their flights are ten times as long, so the pressure drops out.", mistake: "carriers-only", work: [`${num(value)} / 10 = ${num(value / 10)}`] }] : []),
            { value: kap, why: "That's in watts per meter per degree. The question asks for thousandths of that.", mistake: "units-lost", work: [`κ = ${num(kap)}`] },
          ].slice(0, 4),
          typed: { unit: "thousandths of W/(m·K)", hint: "Put l = 1/(n σ) into κ = n c v l/3. What's left?" },
          solution: ["κ = n c v l/3, and l = 1/(n σ). So n cancels, and that leaves κ = c v/(3 σ).", `c = ${c} × 1.381 × 10⁻²³ = ${num(c * K)} J per degree.`, `κ = ${num(c * K)} × ${num(v)} / (3 × ${num(sigma * 1e-18)}) = ${num(kap)} watts per meter per degree.`, `That's ${num(value)} thousandths.`],
          sense: `Real gases carry two to three times as much, because the fast molecules take more energy along and also fly farther with it. For air at 300 K the measured value is 26 thousandths.`,
          proof: () => { const n = 1e25; return carried(n, meanFlight(n * sigma * 1e-18), v, c * K) * 1000; },
        };
      }
      const [T1, T2] = r.pick([[300, 600], [300, 1200], [200, 400], [250, 500], [280, 350], [300, 450], [100, 400]] as const), f = r.pick([1, 1, 2, 5, 10]), value = Math.sqrt(T2 / T1), gas = r.pick(["Air", "Nitrogen", "Argon", "Helium"]), P = r.pick([4, 5, 6, 8, 10]);
      return {
        question: `${gas} in a closed container carries ${P} watts of heat across a gap whose sides differ a little in temperature. Then everything is heated from ${T1} to ${num(T2)} K${f > 1 ? `, and all but 1/${f} of the gas is let out` : ""}. The difference between the sides stays the same. How many watts get across now, by the simple theory with hard balls?`,
        right: { value: P * value, why: `κ = c v/(3 σ). ${f > 1 ? "The number of molecules drops out. " : ""}The speed v grows by √(${num(T2)}/${T1}) = ${num(value)}: ${P} × ${num(value)} = ${num(P * value)}.` },
        wrong: [
          { value: (P * T2) / T1, why: "The energy goes as the temperature, but the speed only goes as its square root.", mistake: "lost-square", work: [`${num(T2)} / ${T1} = ${num(T2 / T1)}`, `${P} × ${num(T2 / T1)} = ${num((P * T2) / T1)}`] },
          ...(f > 1 ? [{ value: (P * value) / f, why: `There are 1/${f} as many carriers, but each one flies ${times(f)} as far, so the number drops out.`, mistake: "carriers-only", work: [`${num(P * value)} / ${f} = ${num((P * value) / f)}`] }] : []),
          { value: P, why: "You're right that the number of molecules doesn't matter. But they're faster now, so they bring their loads across more often.", mistake: "stopped-early", work: ["The density drops out, so nothing changes"] },
          { value: P / value, why: "Faster molecules carry more, not less.", mistake: "upside-down", work: [`${P} / ${num(value)} = ${num(P / value)}`] },
        ],
        typed: { unit: "W", hint: "κ = c v/(3 σ). Which of these letters depends on the temperature?" },
        solution: ["In κ = n c v l/3 the n cancels because l = 1/(n σ). So κ = c v/(3 σ).", `The only thing that changes here is the speed. ½ m v² is proportional to T, so v goes as √T: √(${num(T2)} / ${T1}) = ${num(value)}.`, `${P} × ${num(value)} = ${num(P * value)} watts.`],
        sense: "The measured value grows a bit more than that, because fast molecules are harder to turn aside.",
        proof: () => (P * carried(1 / f, meanFlight(1 / f), 500 * value)) / carried(1, meanFlight(1), 500),
      };
    }
    if (r.chance(0.5)) {
      const [thing, gap] = r.pick([["the walls of a thermos", 5], ["the walls of a tank for liquid helium", 20], ["the panes of a vacuum window", 0.2], ["the walls of a thermos jug", 8], ["the walls of a steel bottle", 3], ["the walls of a pipe for liquid nitrogen", 30]] as const), k = r.pick([1, 1, 10, 100]), g = gap / 1000, p = (1e5 * 70e-9) / g / k;
      return {
        question: `At 100,000 Pa an air molecule flies 70 nm between two hits. There's a gap of ${gap} mm between ${thing}. How far down do you have to pump the pressure, in Pa, until the free path is ${k === 1 ? "just as long as the gap, so that pumping starts to help" : `${k} times as long as the gap`}?`,
        right: { value: p, why: `The path has to become ${num(g * k)} m, which is ${num((g * k) / 70e-9)} times 70 nm. So the pressure is 100,000 Pa divided by that, or ${num(p)} Pa.` },
        wrong: [
          { value: p * 1000, why: "You lost a factor of a thousand. 70 nm is 7 × 10⁻⁸ m, and the gap has to be in meters too.", mistake: "units-lost", work: [`${num(p * 1000)} Pa`] },
          { value: (g * k) / 70e-9, why: "That's how many times lower the pressure has to be. The question asks for the pressure that's left.", mistake: "stopped-early", work: [`${num(g * k)} / (7 × 10⁻⁸) = ${num((g * k) / 70e-9)}`] },
          ...(k > 1 ? [{ value: p * k, why: `At that pressure the path is as long as the gap. But we want it to be ${k} times as long.`, mistake: "stopped-early", work: [`100,000 × 7 × 10⁻⁸ / ${par(g)} = ${num(p * k)} Pa`] }, { value: p * k * k, why: "A longer path needs a lower pressure, not a higher one.", mistake: "upside-down", work: [`${num(p * k)} × ${k} = ${num(p * k * k)} Pa`] }] : [{ value: 1e5 * Math.sqrt(70e-9 / g), why: "The path is one divided by n σ, so there's no square root in it.", mistake: "lost-square", work: [`100,000 × √(${num(70e-9 / g)})`] }]),
        ],
        typed: { unit: "Pa", hint: "Half the pressure gives twice the path. How many times 70 nm does it have to be?" },
        solution: [`The path has to be ${k === 1 ? "" : `${k} × ${par(g)} = `}${num(g * k)} m.`, `In ordinary air it's 7 × 10⁻⁸ m, so it has to become ${num((g * k) / 70e-9)} times as long.`, "At a fixed temperature the density is proportional to the pressure, and the path is proportional to one divided by the density.", `So the pressure has to be 100,000 / ${par((g * k) / 70e-9)} = ${num(p)} Pa.`],
        sense: k === 1 ? "Far above this pressure, pumping doesn't help at all. Far below it, every bit you pump out cuts the heat in proportion." : `At this pressure the air carries only about 1/${k} of what it did at the start, or somewhat less.`,
        proof: () => solve((q) => Math.log(meanFlight(q / 1e5 / 70e-9)) - Math.log(g * k), p / 7, p * 5),
      };
    }
    const pore = r.pick([5, 10, 15, 20, 25, 30, 35, 50, 70, 100, 140]), share = r.pick([1, 1, 0.5, 0.2, 0.1]), l = 70 / share, both = 1 / (1 / l + 1 / pore), value = both / l, [foam, room] = r.pick([["Porous glass", "holes"], ["A light insulating powder", "gaps"], ["Aerogel, the lightest solid there is,", "holes"]] as const);
    return {
      question: `${foam} has ${room} of only ${pore} nm. In open air ${share === 1 ? "at ordinary pressure" : `at ${share === 0.5 ? "half" : share === 0.2 ? "a fifth" : "a tenth"} of ordinary pressure`}, a molecule flies ${num(l)} nm before it hits another one. In the ${room} it also hits a wall about once every ${pore} nm. By what percentage does the air there carry less heat than open air of the same density?`,
      right: { value: 100 * (1 - value), why: `The hits add up: 1/${num(l)} + 1/${pore} per nanometer, so a flight is only ${num(both)} nm instead of ${num(l)}. The heat is proportional to n × l, and that drops by ${num(100 * (1 - value))} percent.` },
      wrong: [
        { value: 100 * value, why: "That's how much is left. The question asks how much less it is.", mistake: "stopped-early", work: [`${num(both)} / ${num(l)} = ${num(value)}`] },
        ...(pore < l ? [{ value: 100 * (1 - pore / l), why: `You let only the walls end the flights. But hits with other molecules cut them short too.`, mistake: "stopped-early", work: [`${pore} / ${num(l)} = ${num(pore / l)}`] }] : []),
        { value: 0, why: "The number of molecules only drops out as long as other molecules are what ends a flight. Here the walls end many of them too.", mistake: "first-suspect", work: ["The heat doesn't depend on the density, so nothing changes"] },
      ],
      typed: { unit: "%", hint: "How many hits are there per nanometer, with molecules and walls together? One divided by that is the new flight." },
      solution: [`In each nanometer there are 1/${num(l)} hits with molecules and 1/${pore} with walls: ${num(1 / l)} + ${num(1 / pore)} = ${num(1 / l + 1 / pore)}.`, `So a flight is 1 / ${num(1 / l + 1 / pore)} = ${num(both)} nm long, instead of ${num(l)} nm.`, "There are just as many carriers as before, but each one takes its load less far, so the heat is proportional to the length of the flight.", `That's ${num(both)} / ${num(l)} = ${num(value)} of what it was, so ${num(100 * (1 - value))} percent less.`],
      sense: "That's how a solid can insulate even better than still air. Its walls cut the flights short.",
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
      solution: ["In every tiny moment dt the chance of a hit is dt/τ. That depends on how many molecules are in front of it, not on what happened before.", "So after 3 τ it's in the same position as a molecule that was hit a moment ago.", "And that one flies for τ, on average. So the answer is another τ."],
      sense: "Only 5 percent of all flights last as long as 3 τ. But of those that do, 37 percent again go on for another τ or more.",
    },
    // What is the mean free path from this simple formula, in nanometers?
    "1os7m0g": {
      idea: "free-path", level: 1,
      typed: [
        { value: 1e7, why: "That's n σ, the number of hits per meter. The length of one flight is one divided by that.", mistake: "upside-down", work: ["2.5 × 10²⁵ × 4 × 10⁻¹⁹ = 10⁷"] },
        { value: 70.7, why: "You took into account that the others move too. That's closer to the truth, but the question asks for the simple formula, where they stand still.", mistake: "stopped-early", work: ["100 / √2 = 70.7"] },
        { value: 0.1, why: "You lost a power of ten. 10⁻⁷ m is 100 × 10⁻⁹ m.", mistake: "units-lost", work: ["10⁻⁷ m = 0.1 nm"] },
        { value: 25, why: "You made the target four times as large. But σ is already the area for two molecules that hit, so use it as it is.", mistake: "own-size", work: ["σ × 4 = 1.6 × 10⁻¹⁸ m²", "l = 25 nm"] },
      ],
      solution: ["The flying molecule sweeps out a tube whose end has the area σ. A length l of it holds n σ l other molecules.", "The flight ends when that number is about one, so l = 1/(n σ).", "n σ = 2.5 × 10²⁵ × 4 × 10⁻¹⁹ = 10⁷ per meter.", "l = 1/10⁷ = 10⁻⁷ m, which is 100 nm."],
      sense: "That's some 300 times the width of a molecule. So a gas is mostly empty, and still no molecule gets far in it.",
    },
    // An ion feels a force of 1.6 × 10⁻¹⁵ N. What is its drift speed?
    b76ygs: {
      idea: "drift", level: 1,
      typed: [
        { value: 2.5, why: "The half would be right if all flights were equally long. But hits come at random, and the long flights make up for it.", mistake: "equal-flights", work: ["½ × F τ/m = 2.5 m/s"] },
        { value: 3.33e10, why: "That's the acceleration, the speed it would gain in a whole second. But it gets hit long before that.", mistake: "keeps-gaining", work: ["1.6 × 10⁻¹⁵ / (4.8 × 10⁻²⁶) = 3.33 × 10¹⁰"] },
        { value: 500, why: "That's about its random speed, back and forth. The drift is the small part that the force adds.", mistake: "straight-flight", work: ["Molecules move at about 500 m/s"] },
        { value: 0.2, why: "Your fraction is upside down. A larger force has to give more drift, and a larger mass less.", mistake: "upside-down", work: ["m / (F τ) = 0.2"] },
      ],
      solution: ["Between two hits the ion gains F/m = 1.6 × 10⁻¹⁵ / (4.8 × 10⁻²⁶) = 3.33 × 10¹⁰ m/s each second.", "On average its last hit was τ = 1.5 × 10⁻¹⁰ s ago, and that hit wiped out whatever it had gained before.", "So the drift is 3.33 × 10¹⁰ × 1.5 × 10⁻¹⁰ = 5 m/s."],
      sense: "It rushes around at 500 m/s, and on top of that it drifts at 5 m/s, about as fast as a bicycle.",
    },
    // You pump out half of the ordinary gas but leave all the ions in. What happens to the current?
    "1c3h0dw": {
      idea: "drift", level: 2, options: [{ mistake: "carriers-only" }, { mistake: "carriers-only" }, null],
      solution: ["The ions carry the current, and there are just as many of them as before.", "The ordinary gas only gets in the way. With half of it gone, the ions fly twice as long between hits.", "So τ is twice as large, and so is the drift speed F τ/m.", "Twice the drift gives twice the current."],
      sense: "It's also why a neon tube needs thin gas. In dense gas the charges hardly get going.",
    },
    // After a while, n falls in a straight line from one end of the pipe to the other. What happens in the middle?
    s0wcsi: {
      idea: "bent-curve", level: 2, options: [{ mistake: "steady-means-still" }, { mistake: "one-stream" }, null],
      solution: ["Is there a flow? The number falls along the pipe, so there's a slope, and a slope makes a flow: J = −D dn/dx.", "Does the number change? It only does if the flow into a slice is different from the flow out.", "A straight line has the same slope on both sides of the slice, so as much comes in as goes out.", "So perfume flows through all the time, and the number in the middle stays the same."],
      sense: "If you closed the pipe at the clean end, it would fill up until n was the same everywhere, and then the flow would stop.",
    },
    // In perfectly still water a dye spreads 2 mm in 1 hour. How many hours does it need to spread 1 cm?
    "1xrj5py": {
      idea: "spread-time", level: 1,
      typed: [
        { value: 5, why: "It's five times as far, but that takes more than five times as long. A random walker keeps undoing its own progress, so the time goes as the square.", mistake: "time-with-distance", work: ["10 mm / 2 mm = 5", "5 × 1 hour = 5 hours"] },
        { value: 0.25, why: "You compared 1 with 2 and forgot the units. 1 cm is 10 mm, which is five times as far as 2 mm.", mistake: "units-lost", work: ["(1/2)² = 0.25"] },
        { value: 2.24, why: "The square root answers the other question, how far it gets in a given time. For the time you need the square.", mistake: "lost-square", work: ["√5 = 2.24"] },
        { value: 100, why: "You squared the 10 mm. What counts is how many times as far that is, compared with the 2 mm.", mistake: "stopped-early", work: ["10² = 100"] },
      ],
      solution: ["1 cm is 10 mm, which is 5 times 2 mm.", "Width² = 2 D t, so the time goes as the square of the distance.", "That makes it 5² = 25 times as long, or 25 hours."],
      sense: "10 cm would take a hundred times as long as 1 cm, more than three months. That's why we stir.",
    },
    // Take a mean free path of 7 × 10⁻⁸ m and a speed of 500 m/s. What is D = l v/3, in square millimeters per second?
    "1lw3vs1": {
      idea: "flow-downhill", level: 1,
      typed: [
        { value: 35, why: "You left out the 3. Only one of the three directions of space goes across the wall.", mistake: "stopped-early", work: ["7 × 10⁻⁸ × 500 = 3.5 × 10⁻⁵ m²/s, or 35 mm²/s"] },
        { value: 0.01167, why: "1 m² is a million mm², not a thousand. With an area, each step in the unit counts twice.", mistake: "units-lost", work: ["1.17 × 10⁻⁵ × 1,000 = 0.0117"] },
        { value: 17.5, why: "You took half of l v, because half of them fly each way. But the other half comes from the other side and counts too, and together that makes l v again. The 3 comes from the slanted flights.", mistake: "one-stream", work: ["3.5 × 10⁻⁵ / 2 = 1.75 × 10⁻⁵ m²/s, or 17.5 mm²/s"] },
        { value: 1.167e-5, why: "That's in square meters per second. The question asks for square millimeters.", mistake: "units-lost", work: ["7 × 10⁻⁸ × 500 / 3 = 1.17 × 10⁻⁵"] },
      ],
      solution: ["l v / 3 = 7 × 10⁻⁸ × 500 / 3 = 1.17 × 10⁻⁵ m²/s.", "1 m² is 1,000 mm × 1,000 mm = 10⁶ mm².", "So D = 1.17 × 10⁻⁵ × 10⁶ = 11.7 mm² per second."],
      sense: "The measured value for air is closer to 20. With just one average flight and one average speed, you can't expect to get much closer.",
    },
    // A certain molecule is dragged along only a tenth as easily as in water. How fast does it diffuse there?
    "134q4km": {
      idea: "drag-and-wander", level: 1, options: [null, { mistake: "two-separate" }, { mistake: "two-separate" }],
      solution: ["If it's only a tenth as easy to drag, its mobility μ is a tenth of what it is in water.", "D = μ k T, and the temperature is the same.", "So D is a tenth as well. The shape of the molecule is already included in μ."],
      sense: "Give it ten times as long, and it gets just as far as in water.",
    },
    // You pump out nine tenths of the air between two panes. By how much does the heat carried by the air go down?
    "10yms31": {
      idea: "heat-carried", level: 1, options: [null, { mistake: "carriers-only" }, { mistake: "carriers-only" }],
      solution: ["A tenth of the molecules are left, so there are a tenth as many carriers.", "With only a tenth as many in the way, each one flies ten times as far: 0.7 thousandths of a millimeter instead of 0.07.", "That's still tiny next to 5 mm, so hardly any flight ends at the glass.", "There are a tenth as many carriers and each one goes ten times as far, so the heat stays the same."],
      sense: "It only starts to go down when a flight gets as long as the gap. For 5 mm there would have to be about 70,000 times less air.",
    },
    // Flatworms have no lungs and no blood vessels. All the big ones are flat and thin. Why?
    "1dcbpzz": {
      idea: "spread-time", level: 2, options: [{ mistake: "first-suspect" }, null, { mistake: "first-suspect" }],
      solution: ["Without lungs and blood, oxygen has to get from the skin to every cell by diffusion.", "The time for that goes as the square of the distance. A tenth of a millimeter takes a few seconds, but a centimeter takes many hours.", "In a flat body every cell is close to the skin, no matter how long and wide the worm is.", "So it can grow long and wide, but not thick."],
      sense: "Your own body has the same problem. It solves it with blood vessels that come within a few hundredths of a millimeter of nearly every cell.",
    },
  },
};
