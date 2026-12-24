/** What stands behind the lesson "Working with amplitudes". See README.md in the folder above. */
import type { Random } from "../random";
import { type Case, fromCases, solve } from "../tools";
import type { Idea, LessonCoach, Level, Made, Mistake } from "../types";
import { an, capital, many, num, PEOPLE, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "squared-too-soon", habit: "adding", name: "Squared each way before adding",
    thinking: "Each way has its own chance, and with dice and cards one adds the chances of different ways. So you squared each arrow by itself and added the results. That is right as soon as something tells the ways apart. Here nothing does.",
    why: [
      "Two people push a swing. If they push at the same moment, it goes twice as far. If one pushes forward while the other pushes back, it stays where it is. What each push would do alone does not tell you the result. The pushes add first.",
      "The electrons at the two holes showed the same. At some places fewer of them landed after the second hole was opened. Two chances can never add up to less than one of them. Two arrows can.",
    ],
    fix: "Ask first whether anything tells the ways apart. If nothing does, lay the arrows tip to tail and square only the total.",
    always: "Same end: add the arrows first, square last.",
  },
  {
    id: "added-too-soon", habit: "limits", name: "Added arrows of different ends",
    thinking: "In quantum mechanics arrows are put together before squaring, that is what you have learned, so you did it here as well. But the rule has a condition. It holds for different ways to one and the same end, and here the ends differ.",
    why: [
      "A photon ends up in the left detector or in the right one. Afterwards the world looks different, and anyone could check. If these two arrows were allowed to cancel each other, a photon that was surely sent out would be in neither of them.",
      "It is like asking for rain or snow tomorrow. Those are not two ways to the same day. They are two different days, and you add their chances.",
    ],
    fix: "Describe the end exactly, for everything in the apparatus: where each particle is and which way each spin points. Add arrows only where all of this is the same.",
    always: "Different ends: square each one first, then add the chances.",
  },
  {
    id: "looked-or-not", habit: "cause", name: "Thought it matters whether someone looks",
    thinking: "Quantum mechanics is often told as a story about observers. So it seems that the ways count as separate only when a person checks, and that nothing is decided as long as nobody looks.",
    why: [
      "Walk over fresh snow at night. Nobody sees you, and perhaps nobody will ever come by. Still the snow is not as it was. A flipped spin or a scattered photon is such a footprint.",
      "In a crystal there may be 10²³ atoms, and nobody has ever searched them for the one whose spin was turned. The even glow under the beams is there all the same, from the first minute.",
    ],
    fix: "Ask what the world looks like afterwards, not who knows about it.",
    always: "Look for the footprint, not for someone who finds it.",
  },
  {
    id: "plus-for-times", habit: "adding", name: "Mixed up “and then” with “or”",
    thinking: "There are two ways to put arrows together, plus and times, and you took one where the other belongs. Nothing in the numbers warns you. The difference is only in the words: first this and then that, or else either this or that.",
    why: [
      "Three shirts and four pairs of trousers make 12 outfits, not 7. After each shirt you can still take any of the trousers. That is “and then”, and it multiplies.",
      "A bus at eight or a train at nine is an “or”. Those are two ways to arrive, and you count them up. With arrows it is the same. Half of a half is a quarter, so the steps of one way multiply. The ways add.",
    ],
    fix: "Say the situation in one sentence. Where you say “and then”, multiply. Where you say “or”, add.",
    always: "“And then” means times. “Or” means plus.",
  },
  {
    id: "arrow-is-chance", habit: "names", name: "Took the arrow for the chance",
    thinking: "The arrow and the chance belong together, and a longer arrow means a larger chance. So it is easy to use the one as if it were the other, without squaring or without taking the root.",
    why: [
      "An arrow can point against another one and take something away from it. A chance is never below zero. So they cannot be the same thing.",
      "Small numbers show it too. A chance of one in 4 has an arrow 0.5 long, because 0.5 × 0.5 = 0.25. Two such arrows in the same direction are 1 long, and that is a chance of 1. With 0.25 and 0.25 you would have said one half.",
    ],
    fix: "Write beside each number what it is, an arrow or a chance.",
    always: "From arrow to chance: square. From chance to arrow: root.",
  },
  {
    id: "lost-angle", habit: "direction", name: "Lost the angle between the arrows",
    thinking: "You had the right lengths and put them together as plain numbers, or with the wrong sign. The lengths are easy to see. The direction hides in a small remark, such as half a wavelength longer, or turned by 90°.",
    why: [
      "Walk 4 steps, turn, and walk 3 more. You may now be 7 steps from the start, or 5, or only 1. It depends on how far you turned, and on nothing else.",
      "With arrows of 0.4 and 0.3 the chance can be 0.49, 0.25 or 0.01. The ways and their lengths are the same each time. Only the angle has changed.",
    ],
    fix: "Write each arrow as a length and an angle, and find the angle between them before you add. At 0° add, at 180° subtract, at 90° use Pythagoras.",
    always: "Before you add two arrows, ask: which angle is between them?",
  },
  {
    id: "some-left-out", habit: "part", name: "Left out a way or an end",
    thinking: "You followed one way, or one end, carefully to its result, and the others stayed out. That happens easily, because the first one already takes all the attention.",
    why: [
      "A shop has a door in front and another one at the back. Count the people at the front door only. Your number is right, and still it is not the number of customers.",
      "Every way to an end brings an arrow, and every end that counts brings a chance. One arrow left out can turn a dark place into a bright one.",
    ],
    fix: "Make the list first: all the ends that count, and for each end all the ways that lead to it.",
    always: "List all the ends, and under each end all its ways.",
  },
  {
    id: "counts-evenly", habit: "scaling", name: "Let it grow evenly",
    thinking: "Twice as many atoms, twice as many neutrons. A hint of one part in a hundred, an effect of one part in a hundred. For nearly everything one buys or counts that is true, so it comes by itself. Doubling a number where its square belongs is the same habit.",
    why: [
      "Ten people who push a stuck car one after another do not move it. Ten who push at the same moment do. What acts in step does more than the sum of what each one does alone.",
      "With arrows this has a number. Two atoms in step give an arrow of 2 and a chance of 4, three atoms give a chance of 9. And a chance of only 1 in 100 has an arrow of 1 in 10, because 0.1 × 0.1 = 0.01.",
    ],
    fix: "Go by way of the arrows. Work out how their length grows, and square at the end.",
    always: "In step it grows with the square. And a small chance still has a fair-sized arrow.",
  },
  {
    id: "only-the-push", habit: "everyday", name: "Thought that only the push counts",
    thinking: "Two charges repel, and the push decides where they fly. Equal push, equal paths, equal counts. For billiard balls and for planets that is all there is to say, so why look for more?",
    why: [
      "Two electrons with equal spins and two with opposite spins push each other in the same way. At right angles to their line the first kind never arrives, and the second kind does. No push explains that.",
      "The push gives you the arrow for each way. Whether the two arrows are added before squaring or after is another question, and the push has no say in it.",
    ],
    fix: "After the push ask a second question: can the two be told apart in the end?",
    always: "First the push, then ask: could anyone tell which is which?",
  },
  {
    id: "wrong-family", habit: "names", name: "Took the sign of the other family",
    thinking: "You knew that the arrows of twins are put together before squaring. Then you took plus where this kind has minus, or minus where it has plus. Nothing in the picture of a collision shows which one it is.",
    why: [
      "It goes by the spin. Electrons, protons and neutrons have spin one half, and they subtract. The nucleus of ordinary helium has none, and it adds.",
      "The two could hardly be more different. At 90°, where both arrows are equal, adding gives twice as many clicks as for strangers, and subtracting gives none at all. The counter shows at once which kind it is.",
    ],
    fix: "Write down the kind first, and its sign beside it. Only then put the arrows together.",
    always: "Electrons, protons, neutrons: minus. Helium nuclei: plus.",
  },
  {
    id: "forgot-mixture", habit: "part", name: "Took another mixture of spins",
    thinking: "How the spins are mixed stands in a short remark, and it is easy to read past it. So you worked with another mixture than the one in the question: all pairs alike, or half and half where it is not so.",
    why: [
      "Toss two coins many times. In half of the tosses both show the same side, and in the other half they differ. With two unsorted electrons it is the same.",
      "Equal spins are twins, and at 90° they give nothing. Opposite spins are strangers, because the spin tells them apart. The counter gets both kinds of pairs, so it shows an average.",
    ],
    fix: "List the kinds of pairs and how often each one comes. Work out each kind by itself, and average the counts.",
    always: "Unsorted spins: half of the pairs equal, half different. In any other beam, work out the shares first.",
  },
  {
    id: "wrong-end-first", habit: "viewpoint", name: "Counted from the wrong end",
    thinking: "We read from left to right, and we count an angle from the line that is nearest. Here a bracket is read from right to left, each particle's turn is counted from its own direction of flight, and each hole has a near detector of its own.",
    why: [
      "In ⟨x | s⟩ the start stands on the right. Read “from s to x”, and the pieces fit together: each one begins at the place where the one before it ended. Read them the other way, and the electron would leave the screen and end in the source.",
      "A particle that comes from the right flies at 180°. To get into a counter at 30° it must turn by 150°, nearly all the way back. Point along its flight with a finger, turn the finger to the counter, and you feel it.",
    ],
    fix: "For a bracket begin at its right end. For an angle point along the flight of that very particle.",
    always: "Ask where it starts, and count from there.",
  },
  {
    id: "turns-and-waves", habit: "units", name: "Mixed up waves, turns and degrees",
    thinking: "How far an arrow has turned can be told in wavelengths, in full turns, in degrees or in radians. The numbers are very different, and it is easy to take one for another, or a whole wave for half a turn.",
    why: [
      "The minute hand of a clock points the other way after half an hour. After a whole hour it stands where it stood before. An arrow does the same with every wavelength of its path.",
      "The stripes show it. In the middle both paths are equally long, and at the next bright stripe one of them is a whole wavelength longer. Both places are equally bright. The dark one in between belongs to half a wavelength.",
    ],
    fix: "Count in wavelengths first. Then multiply by 360 for degrees, or by 6.283 for radians.",
    always: "One wave is one turn, 360°. Half a wave turns the arrow around.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped at a number on the way",
    thinking: "The number you gave is right, and it belongs to the way to the answer. It took some work, so it felt like the end. But the question asks for something else.",
    why: [
      "The recipe has six steps, and after each of them you hold a number. The arrow for one way, the sum of the arrows, the chance of one end: each of these looks like a result.",
      "Say aloud what your number means, such as “this is the arrow by way of hole 1”. Then read the question aloud. You hear at once that the two do not fit yet.",
    ],
    fix: "Before you answer, say in words what your number stands for.",
    always: "Say what your number means, then read the question again.",
  },
  {
    id: "side-matter", habit: "cause", name: "Took a side matter for the reason",
    thinking: "You looked for what is different here, and you found something true: one thing is heavy and one is light, one is a photon and one an electron, one comes first and one later. It seems that such a difference must decide.",
    why: [
      "The rules do not ask what a thing is. Stripes have been made with light, electrons, neutrons, whole atoms and even molecules of 60 carbon atoms, always by the same two rules.",
      "They ask one thing only: is the world the same at the end, whichever way was used? A heavy thing is hit by air and light all along its way and leaves many traces. That is why it hardly ever interferes, and not because of its weight.",
    ],
    fix: "Leave aside what the things are, and compare the ends.",
    always: "Ask only this: could the ends be told apart?",
  },
  {
    id: "blamed-the-hit", habit: "cause", name: "Blamed the hit",
    thinking: "Something was hit on its way, so it seems natural that the hit spoils the pattern. A push shakes things, and stripes are delicate. For a while even the physicists explained it like that.",
    why: [
      "With light of very long waves every electron is still hit, and the stripes are back. So the hit alone does not wipe them out.",
      "In a crystal every neutron that is turned aside has given a kick. Still there are sharp beams, for the kick is smaller than the blur that the atom has anyway. It gives nothing away.",
    ],
    fix: "Do not ask how hard the hit was. Ask what could be learned from it.",
    always: "It is not the hit that counts, but what it gives away.",
  },
];

const RAD = Math.PI / 180, TURN = 2 * Math.PI;
/** An arrow as two parts, across and up, so that sums and products can be checked without the rule for lengths and angles. */
type Arrow = [across: number, up: number];
const arrow = (length: number, degrees = 0): Arrow => [length * Math.cos(degrees * RAD), length * Math.sin(degrees * RAD)];
const plusArrow = (list: Arrow[]): Arrow => list.reduce<Arrow>((s, a) => [s[0] + a[0], s[1] + a[1]], [0, 0]);
const timesArrow = (list: Arrow[]): Arrow => list.reduce<Arrow>((s, a) => [s[0] * a[0] - s[1] * a[1], s[0] * a[1] + s[1] * a[0]], [1, 0]);
/** The chance that belongs to an arrow. */
const chance = ([a, b]: Arrow) => a * a + b * b;
/** Numbers in the middle of a way get one digit more, so that the next line comes out right as it is written. */
const mid = (x: number) => num(x, 4);
/** Products of tenths, without the dust of computer arithmetic. */
const tidy = (x: number) => (Math.abs(x) < 1e-12 ? 0 : round(x, 10));
/** A small number written out, 0.0004 and not 4 × 10⁻⁴, where it stands among others like it. */
const out = (x: number) => (Math.abs(x) >= 1e-6 && Math.abs(x) < 1e-3 ? String(round(x, 5)) : num(x));
const THINGS = ["electron", "neutron", "photon", "helium atom"] as const;
/** cos of the angles that are used here, as a person would write them. */
const cosOf = (degrees: number) => Math.round(Math.cos(degrees * RAD) * 1e9) / 1e9 + 0;

// ---------- And then, or else ----------

/** "s to 2 to 5 to x" for a product of brackets, read from the right. */
const journey = (product: string) => { const [last, ...parts] = [...product.matchAll(/⟨(\w+) \| (\w+)⟩/g)].reverse(); let at = last[2]; const seen = [at]; for (const [, end, start] of [last, ...parts]) { if (start !== at) return "broken"; at = end; seen.push(at); } return seen.join(" "); };
const brackets = (stops: (string | number)[]) => stops.slice(1).map((end, i) => `⟨${end} | ${stops[i]}⟩`).reverse().join("");

const stepsAndWays = (r: Random, level: Level): Made | null => {
  const thing = r.pick(THINGS);
  if (level === 1) {
    const kind = r.int(0, 2);
    if (kind === 0) {
      const m = r.int(2, 6), n = r.int(2, 7), [first, second, place] = r.pick([["a wall with", "a second wall with", "the screen"], ["a plate with", "a second plate with", "the counter"], ["a grid with", "a finer grid with", "the film"]] as const);
      return {
        question: `${capital(an(thing))} meets ${first} ${m} holes, then ${second} ${n} holes, and then it lands somewhere on ${place}. Nothing records its way. How many arrows must be added for one spot there?`,
        right: { value: m * n, why: `After each of the ${m} holes any of the ${n} may follow: ${m} × ${n} = ${m * n} ways, and each way has one arrow.` },
        wrong: [
          { value: m + n, why: `You added the holes. But a way goes through one hole of the first and then through one of the second. To each of the ${m} belong ${n} ways to go on.`, mistake: "plus-for-times", work: [`${m} + ${n} = ${m + n}`] },
          { value: 3 * m * n, why: "You counted the pieces. Each way has three of them, but they are multiplied, and that makes a single arrow.", mistake: "plus-for-times", work: [`3 × ${m} × ${n} = ${3 * m * n}`] },
          { value: Math.max(m, n), why: "Those are the holes of only one of the two. The other one also has to be passed.", mistake: "some-left-out", work: [`${Math.max(m, n)} holes, ${Math.max(m, n)} ways`] },
        ],
        typed: { unit: "arrows", hint: "Take the first hole and count how it can go on. Then do the same for the next one." },
        solution: ["Each way is a choice: one hole here, and then one hole there.", `For the first hole there are ${n} ways to go on, for the second again ${n}${m > 2 ? `, and so for all ${m}` : ""}.`, `That makes ${m} × ${n} = ${m * n} ways, and each brings one arrow.`],
        sense: "It is like shirts and trousers: every shirt goes with every pair of trousers.",
        proof: () => { let count = 0; for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) count++; return count; },
      };
    }
    if (kind === 1) {
      const [l1, l2] = r.some([0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9], 2), a1 = r.int(1, 17) * 10, a2 = r.int(1, 17) * 10, length = r.chance(0.5), both = tidy(l1 * l2);
      return {
        question: `On its way ${an(thing)} first goes from the source to a hole, with an arrow ${l1} long at ${a1}°. Then it goes from the hole to the counter, with an arrow ${l2} long at ${a2}°. ${length ? "How long is the arrow for the whole way?" : "At what angle does the arrow for the whole way stand, in degrees?"}`,
        right: { value: length ? both : a1 + a2, why: length ? `First this, and then that: the lengths multiply. ${l1} × ${l2} = ${num(both)}.` : `Each piece turns the arrow further, so the angles add: ${a1}° + ${a2}° = ${a1 + a2}°.` },
        wrong: length
          ? [
            { value: tidy(l1 + l2), why: "You added the lengths. That belongs to two different ways. Here both pieces have to happen, one after the other.", mistake: "plus-for-times", work: [`${l1} + ${l2} = ${num(tidy(l1 + l2))}`] },
            { value: tidy(both ** 2), why: "That is the square, so the chance. The question asks for the arrow.", mistake: "arrow-is-chance", work: [`${l1} × ${l2} = ${num(both)}`, `${num(both)}² = ${num(tidy(both ** 2))}`] },
            { value: Math.min(l1, l2), why: "You took the shorter one alone. The other piece makes the arrow shorter still.", mistake: "some-left-out", work: [`the weaker one decides: ${Math.min(l1, l2)}`] },
          ]
          : [
            { value: Math.abs(a1 - a2), why: "That is the angle between the two. But the second piece goes on turning from where the first one stopped.", mistake: "lost-angle", work: [`${Math.max(a1, a2)}° − ${Math.min(a1, a2)}° = ${Math.abs(a1 - a2)}°`] },
            { value: (a1 + a2) / 2, why: "You took the middle of the two. That is no rule for arrows. The turns come one after the other.", mistake: "lost-angle", work: [`(${a1}° + ${a2}°) / 2 = ${num((a1 + a2) / 2)}°`] },
            { value: a1 * a2, why: "It is the lengths that multiply. A turn of 30° and then one of 20° is a turn of 50°.", mistake: "plus-for-times", work: [`${a1} × ${a2} = ${num(a1 * a2)}`] },
          ],
        typed: { unit: length ? "" : "°", hint: "The two pieces follow each other. What does that mean for the lengths, and what for the angles?" },
        solution: ["The pieces come one after the other, so the two arrows are multiplied.", `To multiply arrows, multiply the lengths and add the angles.`, length ? `${l1} × ${l2} = ${num(both)}. (The angle would be ${a1}° + ${a2}° = ${a1 + a2}°.)` : `${a1}° + ${a2}° = ${a1 + a2}°. (The length would be ${l1} × ${l2} = ${num(both)}.)`],
        sense: length ? "Two hurdles leave less than one. So the product has to be shorter than each of the two." : a1 + a2 > 180 ? `That is more than half a turn. On paper it looks the same as ${num(360 - a1 - a2)}° the other way around.` : "The arrow keeps turning along the whole way, as the hand of a clock does.",
        proof: () => { const [x, y] = timesArrow([arrow(l1, a1), arrow(l2, a2)]); return length ? Math.hypot(x, y) : (Math.atan2(y, x) / RAD + 360) % 360; },
      };
    }
    const p = r.pick([2, 4, 5, 10]), q = r.pick([4, 5, 10, 20, 25]), N = p * q * r.pick([2, 3, 4, 5, 6, 8, 10]);
    return {
      question: `Of the ${thing}s that leave a source, one in ${p} gets to a hole in the wall. Of those that start from the hole, one in ${q} reaches the counter. The source sends out ${num(N)} of them. How many reach the counter?`,
      right: { value: N / (p * q), why: `One in ${p} of ${num(N)} is ${num(N / p)}, and one in ${q} of these is ${num(N / p / q)}.` },
      wrong: [
        { value: tidy(N * (1 / p + 1 / q)), why: "You added the two chances. That is for two different ways. Here each one has to pass both hurdles.", mistake: "plus-for-times", work: [`${num(N)} / ${p} + ${num(N)} / ${q} = ${num(tidy(N * (1 / p + 1 / q)))}`] },
        { value: N / p, why: `That many get to the hole. From there only one in ${q} goes on to the counter.`, mistake: "stopped-early", work: [`${num(N)} / ${p} = ${num(N / p)}`] },
        { value: N / q, why: `That would be so if all of them got to the hole. Only one in ${p} does.`, mistake: "some-left-out", work: [`${num(N)} / ${q} = ${num(N / q)}`] },
      ],
      typed: { unit: `${thing}s`, hint: "How many get to the hole? And how many of these get to the counter?" },
      solution: [`To the hole: ${num(N)} / ${p} = ${num(N / p)}.`, `From there to the counter: ${num(N / p)} / ${q} = ${num(N / p / q)}.`, `So the two chances multiply: 1/${p} × 1/${q} = 1/${p * q}.`],
      sense: `Because the chances multiply, the arrows must multiply too: √(1/${p}) × √(1/${q}) squared is 1/${p * q} again.`,
      proof: () => { let hits = 0; for (let i = 1; i <= N; i++) if (i % p === 0 && (i / p) % q === 0) hits++; return hits; },
    };
  }
  if (level === 2) {
    const kind = r.int(0, 2);
    if (kind === 0) {
      const a = r.int(2, 4), b = r.int(2, 5), c = r.int(2, 5), shut = r.chance(0.5) && b > 2 ? 1 : 0, open = b - shut, ways = a * open * c;
      return {
        question: `Between a source and a screen stand three walls, one behind the other, with ${a}, ${b} and ${c} holes. ${shut ? "One hole of the middle wall is covered. " : ""}Nothing records which holes ${an(thing)} uses. How many arrows must you add for one spot on the screen?`,
        right: { value: ways, why: `One hole in each wall, freely chosen: ${a} × ${open} × ${c} = ${ways} ways.` },
        wrong: [
          { value: a + open + c, why: "You added the holes. But a way goes through all three walls, one after the other, so the choices multiply.", mistake: "plus-for-times", work: [`${a} + ${open} + ${c} = ${a + open + c}`] },
          ...(shut ? [{ value: a * b * c, why: "One hole in the middle is covered. The ways through it are gone.", mistake: "some-left-out", work: [`${a} × ${b} × ${c} = ${a * b * c}`] }, { value: a * b * c - 1, why: `You took away one single way. But through the covered hole there went ${a} × ${c} = ${a * c} ways.`, mistake: "some-left-out", work: [`${a * b * c} − 1 = ${a * b * c - 1}`] }] : [{ value: a * b, why: `Those are the ways through the first two walls. Each of them can go on through ${c} holes.`, mistake: "stopped-early", work: [`${a} × ${b} = ${a * b}`] }]),
          { value: 4 * ways, why: "You counted the pieces. Each way has four, from the source to the first wall and so on. They are multiplied into one arrow.", mistake: "plus-for-times", work: [`4 × ${ways} = ${4 * ways}`] },
        ],
        typed: { unit: "arrows", hint: "How many choices are there at each wall? A way needs one choice at every wall." },
        solution: ["A way is a list: one hole in the first wall, one in the second, one in the third.", ...(shut ? [`In the middle wall only ${open} of the ${b} holes are open.`] : []), `The choices multiply: ${a} × ${open} × ${c} = ${ways}.`, "For each of these ways the four pieces are multiplied into one arrow. Then all the arrows are added."],
        sense: "The number of ways grows very quickly with the number of walls. That is how one gets from holes to the sum over all paths.",
        proof: () => { let count = 0; for (let i = 0; i < a; i++) for (let j = shut; j < b; j++) for (let k = 0; k < c; k++) count++; return count; },
      };
    }
    if (kind === 1) {
      const [i, j] = [r.int(1, 3), r.int(4, 7)], [from, to] = r.pick([["s", "x"], ["s", "y"], ["r", "x"], ["q", "z"]] as const), right = brackets([from, i, j, to]);
      return {
        question: `${capital(an(thing))} leaves the source ${from}, passes hole ${i} in the first wall and then hole ${j} in the second, and arrives at ${to}. Which product is the arrow for this way?`,
        right: { text: right, value: right, why: `Read it from the right: from ${from} to ${i}, from ${i} to ${j}, from ${j} to ${to}.` },
        wrong: [
          { text: brackets([to, j, i, from]), value: brackets([to, j, i, from]), why: `Read from the right, this starts at ${to} and ends at ${from}. It is the trip back.`, mistake: "wrong-end-first", work: [`read from the left: ${from}, ${i}, ${j}, ${to}`] },
          { text: brackets([from, j, i, to]), value: brackets([from, j, i, to]), why: `Here hole ${j} comes first and hole ${i} afterwards. But hole ${i} is in the first wall.`, mistake: "wrong-end-first", work: [`from the right: ${from}, ${j}, ${i}, ${to}`] },
          { text: `⟨${i} | ${from}⟩ + ⟨${j} | ${i}⟩ + ⟨${to} | ${j}⟩`, value: "sum", why: "The three pieces come one after the other, so they are multiplied. Plus is for different ways.", mistake: "plus-for-times" },
        ],
        solution: ["In a bracket the start stands on the right and the end on the left.", `First piece: from ${from} to hole ${i}, ⟨${i} | ${from}⟩. Second: ⟨${j} | ${i}⟩. Third: ⟨${to} | ${j}⟩.`, "“And then” means times. Write the first piece at the right end and go on to the left.", `That gives ${right}.`],
        sense: "Check the joints: the same number must stand on both sides of each one.",
        proof: () => [right, brackets([to, j, i, from]), brackets([from, j, i, to])].find((product) => journey(product) === `${from} ${i} ${j} ${to}`) ?? "none",
      };
    }
    const [p, q] = r.some([4, 9, 16, 25, 36, 64, 100], 2), [a, b] = [Math.sqrt(p), Math.sqrt(q)];
    return {
      question: `Of the ${thing}s from a source, one in ${p} gets to a small hole. Of those that start from the hole, one in ${q} lands on a certain patch of the screen. How long is the arrow for the whole way, from the source to the patch?`,
      right: { value: 1 / (a * b), why: `The two arrows are 1/${a} and 1/${b} long, because their squares are 1/${p} and 1/${q}. One after the other: 1/${a} × 1/${b} = 1/${a * b} = ${num(1 / (a * b))}.` },
      wrong: [
        { value: 1 / (p * q), why: "That is the chance for the whole way. The arrow is its root.", mistake: "arrow-is-chance", work: [`1/${p} × 1/${q} = 1/${num(p * q)}`] },
        { value: 1 / a + 1 / b, why: "You added the two arrows. They belong to one way, one after the other, so they are multiplied.", mistake: "plus-for-times", work: [`1/${a} + 1/${b} = ${num(1 / a + 1 / b)}`] },
        { value: 1 / a, why: "That is the arrow from the source to the hole. The second piece is still missing.", mistake: "stopped-early", work: [`√(1/${p}) = 1/${a}`] },
      ],
      typed: { unit: "", hint: "Find the arrow for each piece first. What must its square be?" },
      solution: [`First piece: the square of the arrow is 1/${p}, so it is 1/${a} long.`, `Second piece: the square is 1/${q}, so it is 1/${b} long.`, `They come one after the other, so multiply: 1/${a} × 1/${b} = 1/${a * b}, which is ${num(1 / (a * b))}.`],
      sense: `Square it, and you get 1/${num(p * q)}. That is one in ${p} times one in ${q}, as it must be.`,
      proof: () => Math.sqrt(1 / p / q),
    };
  }
  const kind = r.int(0, 3);
  if (kind <= 1) {
    const m = r.int(2, 4), n = r.int(2, 5), a = r.pick([0.2, 0.3, 0.4, 0.5]), b = r.pick([0.2, 0.3, 0.4, 0.5]), c = r.pick([0.1, 0.2, 0.3]), one = tidy(a * b * c), marked = kind === 1, sum = tidy(m * n * one), P = marked ? m * (n * one) ** 2 : sum ** 2;
    if (sum > 0.95) return null;
    return {
      question: `${capital(an(thing))} meets a wall with ${m} holes, then one with ${n} holes, then a counter. The three pieces of every way have arrows ${a}, ${b} and ${c} long, and in the counter all the arrows point the same way. ${marked ? "Each hole of the first wall is marked when something passes it. The holes of the second wall record nothing." : "Nothing records the way."} What is the chance that the counter clicks?`,
      right: { value: P, why: marked ? `Each hole of the first wall leads to an end of its own. For each of them ${n} arrows of ${num(one)} add up to ${num(tidy(n * one))}. Square that, and there are ${m} such ends: ${out(P)}.` : `Each way has an arrow ${a} × ${b} × ${c} = ${num(one)} long. All ${m * n} point the same way: ${num(sum)}. Squared that is ${out(P)}.` },
      wrong: [
        { value: marked ? sum ** 2 : m * n * one ** 2, why: marked ? "You added all the arrows. But the marks in the first wall make different ends, and only ways to the same end may be added." : "You squared each way by itself. Nothing tells them apart, so the arrows add first.", mistake: marked ? "added-too-soon" : "squared-too-soon", work: marked ? [`${m * n} × ${num(one)} = ${num(sum)}`, `${num(sum)}² = ${num(sum ** 2)}`] : [`${num(one)}² = ${out(one ** 2)}`, `${m * n} × ${out(one ** 2)} = ${out(m * n * one ** 2)}`] },
        { value: marked ? m * n * one ** 2 : sum, why: marked ? `You squared every way by itself. But the ${n} holes of the second wall record nothing, so behind each first hole ${n} arrows add before squaring.` : "That is the length of the whole arrow. The chance is its square.", mistake: marked ? "squared-too-soon" : "arrow-is-chance", work: marked ? [`${m * n} × ${num(one)}² = ${out(m * n * one ** 2)}`] : [`${m * n} × ${num(one)} = ${num(sum)}`] },
        { value: marked ? (n * one) ** 2 : one ** 2, why: marked ? `That is the chance by way of one hole of the first wall. There are ${m} of them.` : `That is the chance for one single way. There are ${m * n} of them, all in step.`, mistake: "some-left-out", work: [marked ? `(${n} × ${num(one)})² = ${out((n * one) ** 2)}` : `${num(one)}² = ${out(one ** 2)}`] },
      ],
      typed: { unit: "", hint: marked ? "Go by the recipe. How many different ends are there, and how many ways lead to each of them?" : "Multiply along one way first. Then count the ways, add, and square last." },
      solution: [`Along one way multiply: ${a} × ${b} × ${c} = ${num(one)}.`, marked ? `A mark at a hole of the first wall is a different end. So there are ${m} ends.` : `There are ${m} × ${n} = ${m * n} ways, and nothing tells them apart. So add their arrows.`, marked ? `To each end lead ${n} ways, one for each hole of the second wall: ${n} × ${num(one)} = ${num(tidy(n * one))}.` : `They all point the same way: ${m * n} × ${num(one)} = ${num(sum)}.`, marked ? `Square: ${num(tidy(n * one))}² = ${out((n * one) ** 2)}. Then add the chances of the ${m} ends: ${m} × ${out((n * one) ** 2)} = ${out(P)}.` : `Square last: ${num(sum)}² = ${out(P)}.`],
      sense: marked ? `Without the marks it would be ${num(sum ** 2)}, ${m} times as much. That is what the marks cost.` : `If every way were marked, it would be ${out(m * n * one ** 2)}, only 1/${m * n} of that.`,
      proof: () => { const ends = Array.from({ length: marked ? m : 1 }, () => [] as Arrow[]); for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) ends[marked ? i : 0].push(timesArrow([arrow(a, 40), arrow(b, 75), arrow(c, 20)])); return ends.reduce((s, list) => s + chance(plusArrow(list)), 0); },
    };
  }
  if (kind === 2) {
    const m = r.int(3, 5), n = r.int(3, 6), k = r.int(1, n - 2), ways = (m - 1) * n + k, who = r.pick(["A tube behind hole 1 of the first wall", "A shield behind hole 1 of the first wall"]);
    return {
      question: `A wall has ${m} holes, a second wall behind it has ${n}. ${who} lets the ${thing}s reach only ${k === 1 ? "one hole" : `${k} of the holes`} of the second wall. From the other holes of the first wall all ${n} can be reached. Nothing records the way. How many arrows must be added for one spot on the screen?`,
      right: { value: ways, why: `Through hole 1 there ${k === 1 ? "is 1 way" : `are ${k} ways`}, and through each of the other ${m - 1} there are ${n}: ${k} + ${m - 1} × ${n} = ${ways}.` },
      wrong: [
        { value: m * n, why: `That would be right without the ${who.includes("tube") ? "tube" : "shield"}. It cuts off ${n - k} of the ways through hole 1.`, mistake: "some-left-out", work: [`${m} × ${n} = ${m * n}`] },
        { value: m * k, why: `You let the ${who.includes("tube") ? "tube" : "shield"} act on all the holes. It stands only behind hole 1.`, mistake: "some-left-out", work: [`${m} × ${k} = ${m * k}`] },
        { value: (m - 1) * n, why: `You left out hole 1 altogether. ${k === 1 ? "One way" : `${k} ways`} through it ${k === 1 ? "is" : "are"} still open.`, mistake: "some-left-out", work: [`${m - 1} × ${n} = ${(m - 1) * n}`] },
        { value: m + n, why: "You added the holes. A way takes one hole here and then one there.", mistake: "plus-for-times", work: [`${m} + ${n} = ${m + n}`] },
      ],
      typed: { unit: "arrows", hint: "Count hole by hole: how many ways go on from hole 1, and how many from each of the others?" },
      solution: ["“And then” multiplies only when every choice can follow every other one. Here it cannot, so count hole by hole.", `From hole 1 there ${k === 1 ? "is 1 way" : `are ${k} ways`} to go on.`, `From each of the other ${m - 1} holes there are ${n}: ${m - 1} × ${n} = ${(m - 1) * n}.`, `Different first holes are an “or”, so add: ${k} + ${(m - 1) * n} = ${ways}.`],
      sense: `It must be fewer than ${m} × ${n} = ${m * n}, the number without the ${who.includes("tube") ? "tube" : "shield"}.`,
      proof: () => { let count = 0; for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) if (i > 1 || j <= k) count++; return count; },
    };
  }
  const walls = r.int(3, 10), holes = r.pick([2, 3, 4, 5, 10]), ways = holes ** walls;
  if (ways > 1e6 || walls === holes) return null;
  return {
    question: `You put up ${walls} walls one behind the other, and cut ${holes} holes into each of them. ${capital(an(thing))} goes from a source through all of them to one spot on a screen. How many ways are there, and so how many arrows to add?`,
    right: { value: ways, why: `At each of the ${walls} walls there are ${holes} choices. That is ${holes} multiplied by itself ${walls} times, ${num(ways)}.` },
    wrong: [
      { value: walls * holes, why: `That is the number of holes in all. A way picks one hole at every wall, so the choices multiply again and again.`, mistake: "plus-for-times", work: [`${walls} × ${holes} = ${walls * holes}`] },
      { value: walls + holes, why: "You added the two numbers. But at every single wall there is a new choice, and choices that follow each other multiply.", mistake: "plus-for-times", work: [`${walls} + ${holes} = ${walls + holes}`] },
      { value: ways / holes, why: "One wall was forgotten. Every wall brings one more factor.", mistake: "some-left-out", work: [`only ${walls - 1} factors of ${holes}: ${num(ways / holes)}`] },
    ],
    typed: { unit: "ways", hint: `Begin with one wall: ${holes} ways. What does the second wall make of it, and the third?` },
    solution: [`One wall gives ${holes} ways. After each of them there are ${holes} choices at the second wall, so ${holes * holes}.`, `Every further wall multiplies by ${holes} once more.`, `After ${walls} walls there are ${holes} × ${holes} × … (${walls} times) = ${num(ways)} ways.`],
    sense: "With a thousand walls and a thousand holes in each nobody could write the number down. That is the sum over all paths, and the arrows still manage it, since most of them cancel.",
    proof: () => { let count = 1; for (let i = 0; i < walls; i++) { let next = 0; for (let j = 0; j < holes; j++) next += count; count = next; } return count; },
  };
};

// ---------- From the pieces to the chance ----------

const TWO_WAYS = [["reach a counter through one of two holes", "By hole 1", "by hole 2"], ["reach a counter by way of one of two mirrors", "By the first mirror", "by the second"], ["be scattered into a counter by one of two atoms", "By the first atom", "by the second"]] as const;

const waysToChance = (r: Random, level: Level): Made | null => {
  const thing = r.pick(THINGS);
  if (level === 1) {
    const kind = r.int(0, 2);
    if (kind === 0) {
      const a = r.pick([0.3, 0.4, 0.5, 0.6]), b = r.pick([0.1, 0.2, 0.3, 0.4]), same = r.chance(0.5), sum = tidy(same ? a + b : a - b), P = tidy(sum * sum), [story, one, two] = r.pick(TWO_WAYS);
      if (sum <= 0) return null;
      return {
        question: `${capital(an(thing))} can ${story}. ${one} the arrow is ${a} long, ${two} it is ${b} long. Nothing tells which way it took, and at the counter the two arrows point ${same ? "the same way" : "opposite ways"}. What is the chance of a click?`,
        right: { value: P, why: `Nothing tells the ways apart, so the arrows ${same ? `add: ${a} + ${b}` : `work against each other: ${a} − ${b}`} = ${num(sum)}. Squared that is ${num(P)}.` },
        wrong: [
          { value: tidy(a * a + b * b), why: "You squared each arrow first and added the chances. That is for ways that can be told apart.", mistake: "squared-too-soon", work: [`${a}² + ${b}² = ${num(tidy(a * a))} + ${num(tidy(b * b))} = ${num(tidy(a * a + b * b))}`] },
          { value: sum, why: "That is the length of the total arrow. The chance is its square.", mistake: "arrow-is-chance", work: [`${a} ${same ? "+" : "−"} ${b} = ${num(sum)}`] },
          { value: tidy((same ? a - b : a + b) ** 2), why: `The arrows point ${same ? "the same way, so they help each other" : "opposite ways, so one takes away from the other"}.`, mistake: "lost-angle", work: [`${a} ${same ? "−" : "+"} ${b} = ${num(tidy(same ? a - b : a + b))}`, `squared: ${num(tidy((same ? a - b : a + b) ** 2))}`] },
        ],
        typed: { unit: "", hint: "Nothing tells the ways apart. So what comes first, adding or squaring?" },
        solution: ["Both ways lead to the same end, and nothing tells them apart. So the arrows are added first.", `They point ${same ? "the same way" : "opposite ways"}: ${a} ${same ? "+" : "−"} ${b} = ${num(sum)}.`, `The chance is the square: ${num(sum)}² = ${num(P)}.`],
        sense: `Alone the ways would give ${num(tidy(a * a))} and ${num(tidy(b * b))}. Together they give ${same ? "more" : "less"} than the sum of the two, because they are ${same ? "in step" : "against each other"}.`,
        proof: () => chance(plusArrow([arrow(a, 70), arrow(b, same ? 70 : 250)])),
      };
    }
    if (kind === 1) {
      const [top, below] = r.pick([[1, 2], [1, 4], [3, 4], [1, 3], [2, 3], [1, 6], [1, 8], [3, 8], [1, 5], [2, 5]] as const), wave = r.pick([0.04, 0.05, 0.1, 0.12, 0.2, 0.24, 0.4]), more = tidy((wave * top) / below), angle = (360 * top) / below;
      if (round(more, 3) !== more) return null;
      return {
        question: `Two paths lead ${an(thing)} to the same spot. Its waves are ${wave} nm long, and one path is ${num(more, 4)} nm longer than the other. By how many degrees is the arrow of the longer path turned farther?`,
        right: { value: angle, why: `${num(more, 4)} nm of ${wave} nm is ${top}/${below} of a wave. One wave is one turn, 360°, so it is ${num(angle)}°.` },
        wrong: [
          { value: angle / 2, why: "You took half a turn for a whole wave. After one full wavelength the arrow has gone around once and stands as before.", mistake: "turns-and-waves", work: [`${top}/${below} × 180° = ${num(angle / 2)}°`] },
          { value: tidy(more / wave), why: "That is the part of a turn. The question asks for degrees, and a full turn has 360.", mistake: "stopped-early", work: [`${num(more, 4)} / ${wave} = ${num(tidy(more / wave))}`] },
          { value: (360 * below) / top, why: "The fraction stands on its head. A small difference turns the arrow only a little.", mistake: "turns-and-waves", work: [`${wave} / ${num(more, 4)} × 360° = ${num((360 * below) / top)}°`] },
        ],
        typed: { unit: "°", hint: "What part of one wavelength is the difference? One whole wavelength turns the arrow around once." },
        solution: ["Along its path an arrow turns once around for each wavelength.", `The difference is ${num(more, 4)} / ${wave} = ${top}/${below} of a wavelength.`, `So the arrow is turned farther by ${top}/${below} × 360° = ${num(angle)}°.`],
        sense: angle === 180 ? "Opposite ways: if the arrows are equally long, nothing arrives at that spot." : angle < 90 || angle > 270 ? "The two arrows still point mostly the same way, so more arrives than the two ways would bring separately." : angle === 90 || angle === 270 ? "At a right angle the two neither help nor hinder each other." : "The two arrows point mostly against each other, so less arrives than the two ways would bring separately.",
        proof: () => { let turned = 0; for (let i = 0; i < 1000; i++) turned += ((more / 1000) * TURN) / wave; return turned / RAD; },
      };
    }
    const k = r.pick([2, 3, 4, 5, 10]), near = r.pick([1, 2, 3, 5]), closer = r.chance(0.35), far = near * k, base = r.pick([1, 2, 3, 4, 5, 6, 8, 9]) * k * k * r.pick([1, 10]), [from, to] = closer ? [far, near] : [near, far], given = closer ? base / (k * k) : base, right = closer ? base : base / (k * k);
    return {
      question: `A small source sends ${thing}s out evenly in all directions. A counter ${from === 1 ? "1 meter" : `${from} meters`} away clicks ${many(given, "time")} a minute. How often does it click ${to === 1 ? "1 meter" : `${to} meters`} away?`,
      right: { value: right, why: `The distance is ${k} times ${closer ? "smaller" : "larger"}, so the arrow is ${k} times ${closer ? "longer" : "shorter"}, and its square ${k * k} times ${closer ? "larger" : "smaller"}.` },
      wrong: [
        { value: closer ? given * k : given / k, why: "That is how the length of the arrow changes. The count goes with its square.", mistake: "arrow-is-chance", work: [`${num(given)} ${closer ? "×" : "/"} ${k} = ${num(closer ? given * k : given / k)}`] },
        { value: closer ? given * k ** 4 : given / k ** 4, why: `You took 1/r² for the arrow and squared it once more. The arrow goes as 1/r, and the count as 1/r².`, mistake: "arrow-is-chance", work: [`${k} × ${k} × ${k} × ${k} = ${num(k ** 4)}`, `${num(given)} ${closer ? "×" : "/"} ${num(k ** 4)} = ${num(closer ? given * k ** 4 : given / k ** 4)}`] },
      ],
      typed: { unit: "a minute", hint: "The arrow goes as 1 divided by the distance. And the count?" },
      solution: [`The arrow for empty space has the length 1/r. At ${k} times ${closer ? "less" : "more"} distance it is ${k} times ${closer ? "longer" : "shorter"}.`, `The count goes with the square of the arrow: ${k} × ${k} = ${k * k} times ${closer ? "more" : "less"}.`, `${num(given)} ${closer ? "×" : "/"} ${k * k} = ${num(right)} a minute.`],
      sense: "Think of a sphere around the source. All of them pass through it, and at twice the distance it has four times the skin.",
      proof: () => (given * (4 * Math.PI * from * from)) / (4 * Math.PI * to * to),
    };
  }
  if (level === 2) {
    const kind = r.int(0, 2);
    if (kind === 2) {
      const [i, j] = r.pick([[2, 1], [3, 1], [3, 2], [4, 1], [4, 3], [5, 2], [5, 3], [5, 4], [6, 1]] as const), u = r.pick([1, 2, 3, 4, 5, 10]), same = r.chance(0.5), n1 = i * i * u, n2 = j * j * u, both = (same ? i + j : i - j) ** 2 * u, [story] = r.pick(TWO_WAYS), swap = r.chance(0.5);
      return {
        question: `${capital(`${thing}s`)} can ${story}, and nothing tells which way they took. With only the first way open the counter clicks ${many(swap ? n2 : n1, "time")} a minute, with only the second open ${many(swap ? n1 : n2, "time")}. In the counter the two arrows point ${same ? "the same way" : "opposite ways"}. How many clicks a minute are there with both ways open?`,
        right: { value: both, why: `Counts go as squares, so the arrows are as ${swap ? `${j} to ${i}` : `${i} to ${j}`}. ${same ? `Together ${i} + ${j} = ${i + j}` : `Against each other ${i} − ${j} = ${i - j}`}, and ${same ? i + j : i - j}² × ${u} = ${num(both)}.` },
        wrong: [
          { value: n1 + n2, why: "You added the counts. That would be right if something told the two ways apart.", mistake: "squared-too-soon", work: [`${num(n1)} + ${num(n2)} = ${num(n1 + n2)}`] },
          { value: (same ? i - j : i + j) ** 2 * u, why: `The arrows point ${same ? "the same way" : "opposite ways"}. You put them together the other way.`, mistake: "lost-angle", work: [`(${i} ${same ? "−" : "+"} ${j})² × ${u} = ${num((same ? i - j : i + j) ** 2 * u)}`] },
          same ? { value: 2 * (n1 + n2), why: "Four times one way is right only when both ways are equally strong. Take the root of each count to get the arrows.", mistake: "arrow-is-chance", work: [`2 × (${num(n1)} + ${num(n2)}) = ${num(2 * (n1 + n2))}`] } : { value: n1 - n2, why: "You subtracted the counts. It is the arrows that work against each other, so take the roots first.", mistake: "arrow-is-chance", work: [`${num(n1)} − ${num(n2)} = ${num(n1 - n2)}`] },
        ],
        typed: { unit: "a minute", hint: "A count goes with the square of the arrow. How long are the two arrows compared with each other?" },
        solution: [`The counts are squares. ${num(n1)} = ${i}² × ${u} and ${num(n2)} = ${j}² × ${u}, so the arrows are as ${i} to ${j}.`, `They point ${same ? "the same way" : "opposite ways"}: ${i} ${same ? "+" : "−"} ${j} = ${same ? i + j : i - j}.`, `Square, and put the ${u} back: ${same ? i + j : i - j}² × ${u} = ${num(both)} a minute.`],
        sense: `If the ways could be told apart, it would be ${num(n1 + n2)}. ${same ? "In step it is more" : "Against each other it is less"}, and at other spots of the screen it is the other way around.`,
        proof: () => chance(plusArrow([arrow(Math.sqrt(n1), 10), arrow(Math.sqrt(n2), same ? 10 : 190)])),
      };
    }
    const lengths = r.some([0.3, 0.4, 0.5, 0.6, 0.7, 0.8], 3), [a, b, c] = lengths, d = r.pick([0.2, 0.3, 0.4, 0.5, 0.6]), one = tidy(a * b), two = tidy(c * d), angle = kind === 0 ? r.pick([0, 180]) : r.pick([60, 90, 90, 120]), cos = cosOf(angle), squares = tidy(one * one + two * two), P = tidy(squares + 2 * one * two * cos);
    if (P < 0.002 || (angle === 180 && Math.abs(one - two) < 0.03)) return null;
    const a1 = r.int(1, 6) * 10, a2 = r.int(1, 6) * 10, first = a1 + a2, c1 = r.int(1, 8) * 10, c2 = first + angle - c1, [story, way1, way2] = r.pick(TWO_WAYS);
    if (c2 < 10) return null;
    const pieces = kind === 1, sum = tidy(Math.sqrt(P));
    return {
      question: `${capital(an(thing))} can ${story}, and nothing tells which way it took. ${way1} the two pieces have arrows ${a} and ${b} long${pieces ? `, at ${a1}° and ${a2}°` : ""}. ${capital(way2)} they are ${c} and ${d} long${pieces ? `, at ${c1}° and ${c2}°` : ""}. ${pieces ? "" : `In the counter the two arrows point ${angle ? "opposite ways" : "the same way"}. `}What is the chance of a click?${angle === 60 || angle === 120 ? ` (cos ${angle}° = ${num(cos)})` : ""}`,
      right: { value: P, why: `Along the ways: ${a} × ${b} = ${num(one)} and ${c} × ${d} = ${num(two)}. ${pieces ? `They are ${angle}° apart: ${num(tidy(one * one))} + ${num(tidy(two * two))}${cos ? ` ${cos < 0 ? "−" : "+"} ${num(tidy(Math.abs(2 * one * two * cos)))}` : ""} = ${num(P)}.` : `Together ${num(Math.max(one, two))} ${angle ? "−" : "+"} ${num(Math.min(one, two))} = ${num(sum)}, and squared ${num(P)}.`}` },
      wrong: [
        ...(cos ? [{ value: squares, why: "You squared each way by itself. Nothing tells them apart, so the arrows have to be added first.", mistake: "squared-too-soon", work: [`${num(one)}² + ${num(two)}² = ${num(squares)}`] }] : []),
        ...(pieces ? [{ value: tidy((one + two) ** 2), why: `You added the lengths as if the arrows pointed the same way. They stand ${angle}° apart.`, mistake: "lost-angle", work: [`(${num(one)} + ${num(two)})² = ${num(tidy((one + two) ** 2))}`] }] : []),
        { value: sum, why: "That is the length of the total arrow. The chance is its square.", mistake: "arrow-is-chance", work: [`the arrow is ${num(sum)} long`] },
        { value: tidy(one * one), why: `That is the chance if only the first way were open. The second one brings an arrow too.`, mistake: "some-left-out", work: [`${num(one)}² = ${num(tidy(one * one))}`] },
        { value: tidy(((a + b) * (c + d)) ** 2), why: "Along one way the pieces multiply, and the two ways add. You did it the other way around.", mistake: "plus-for-times", work: [`(${a} + ${b}) × (${c} + ${d}) = ${num(tidy((a + b) * (c + d)))}`] },
      ],
      typed: { unit: "", hint: "Multiply along each way. Add the two ways, with the angle between them. Square last." },
      solution: [
        `First way: multiply the lengths, ${a} × ${b} = ${num(one)}${pieces ? `, and add the angles, ${a1}° + ${a2}° = ${first}°` : ""}.`,
        `Second way: ${c} × ${d} = ${num(two)}${pieces ? `, at ${c1}° + ${c2}° = ${c1 + c2}°` : ""}.`,
        ...(pieces ? [`The arrows are ${angle}° apart. ${angle === 90 ? "At a right angle Pythagoras gives the square of the sum at once" : "The square of the sum is a² + b² + 2 a b cos δ"}: ${num(tidy(one * one))} + ${num(tidy(two * two))}${cos ? ` ${cos < 0 ? "−" : "+"} 2 × ${num(one)} × ${num(two)} × ${num(Math.abs(cos))}` : ""} = ${num(P)}.`, "That is already the square of the length, so it is the chance."]
          : [`Nothing tells the ways apart, so add the arrows. They point ${angle ? "opposite ways" : "the same way"}: ${num(sum)}.`, `Square last: ${num(sum)}² = ${num(P)}.`]),
      ],
      sense: cos === 0 ? "At a right angle the result is the same as if the ways could be told apart. Only there." : `If the ways could be told apart, it would be ${num(squares)}. The angle makes it ${cos > 0 ? "more" : "less"}.`,
      proof: () => chance(plusArrow(pieces ? [timesArrow([arrow(a, a1), arrow(b, a2)]), timesArrow([arrow(c, c1), arrow(d, c2)])] : [timesArrow([arrow(a, 20), arrow(b, 35)]), timesArrow([arrow(c, 40), arrow(d, 15 + angle)])])),
    };
  }
  const kind = r.int(0, 3);
  if (kind === 0) {
    const wave = r.pick([0.04, 0.05, 0.06, 0.1]), d = r.pick([200, 250, 400, 500]), L = r.pick([0.2, 0.3, 0.5, 1]), stripe = (wave * L * 1e6) / d, [top, below, times] = r.pick([[1, 6, 3], [1, 4, 2], [1, 3, 1], [2, 3, 1], [3, 4, 2], [5, 6, 3], [1, 1, 4]] as const), x = tidy((stripe * top) / below), n = r.pick([20, 30, 40, 50, 60, 80, 100]), shown = Number(x.toPrecision(4));
    if (Math.abs(shown - x) > 1e-9) return null;
    const more = tidy((d * x) / (L * 1e6)), waves = tidy(more / wave), angle = (360 * top) / below;
    return {
      question: `Electrons with waves of ${wave} nm pass two holes ${d} nm apart and land on a screen ${L} m behind. With one hole open a counter clicks ${n} times a minute, wherever it stands near the middle. Now both are open, and nothing records the way. How often does it click at x = ${num(x, 4)} thousandths of a mm from the middle? (One path is longer by d x/L.)`,
      right: { value: n * times, why: `d x/L = ${num(more, 4)} nm is ${waves === 1 ? "one whole wave" : `${num(waves)} of a wave`}, so the arrows are ${num(angle)}° apart. With both 1 long the square is 1 + 1 + 2 cos ${num(angle)}° = ${times}. So ${times} × ${n} = ${num(n * times)}.` },
      wrong: [
        { value: 2 * n, why: "You added the counts of the two holes. Then there would be no stripes, and at every place it would be the same.", mistake: "squared-too-soon", work: [`${n} + ${n} = ${2 * n}`] },
        { value: 4 * n, why: "That is the count in the middle, where both paths are equally long. Here one arrow is turned against the other.", mistake: "lost-angle", work: [`(1 + 1)² × ${n} = ${4 * n}`] },
        { value: tidy(n * (2 + 2 * cosOf(angle / 2))), why: "You took a whole wave for half a turn. One wavelength more turns the arrow all the way around, by 360°.", mistake: "turns-and-waves", work: [`${num(waves)} × 180° = ${num(angle / 2)}°`, `2 + 2 cos ${num(angle / 2)}° = ${num(tidy(2 + 2 * cosOf(angle / 2)))}`] },
      ],
      typed: { unit: "a minute", hint: "How much longer is one path, counted in wavelengths? That gives the angle between the two arrows." },
      solution: [`The difference of the paths is d x/L = ${d} nm × ${num(x, 4)} × 10⁻⁶ m / ${L} m = ${num(more, 4)} nm.`, `That is ${num(more, 4)} / ${wave} = ${num(waves)} of a wave, so one arrow is turned by ${num(waves)} × 360° = ${num(angle)}° against the other.`, `Let each arrow be 1 long. The square of the sum is 1 + 1 + 2 cos ${num(angle)}° = 2 ${cosOf(angle) < 0 ? "−" : "+"} ${num(Math.abs(2 * cosOf(angle)))} = ${times}.`, `One hole alone gives 1, which is ${n} clicks. So there are ${times} × ${n} = ${num(n * times)} a minute.`],
      sense: `Along the screen the count goes between 0 and ${num(4 * n)}. The bright stripes are ${num(stripe)} thousandths of a mm apart.`,
      proof: () => { const [r1, r2] = [Math.hypot(L, x * 1e-6 + d * 5e-10), Math.hypot(L, x * 1e-6 - d * 5e-10)], extra = (2 * d * 1e-9 * x * 1e-6) / (r1 + r2); return n * chance(plusArrow([arrow(1, (360 * extra) / (wave * 1e-9)), arrow(1)])); },
    };
  }
  if (kind === 1) {
    const [part, arrowPart] = r.pick([[10000, 0.01], [2500, 0.02], [400, 0.05], [100, 0.1], [25, 0.2], [625, 0.04]] as const), strong = r.pick([1000, 2000, 5000, 10000, 40000]), more = r.chance(0.5), right = tidy(((more ? 1 + arrowPart : 1 - arrowPart) ** 2 - 1) * strong), size = Math.abs(right), weak = strong / part;
    if (weak < 0.1) return null;
    return {
      question: `A counter gets ${num(strong)} ${thing}s an hour along a strong path. A second path is very weak. Alone it would bring only ${num(weak)} an hour. Nothing tells the two apart. You change the length of the weak path a little, so that its arrow turns. By how many an hour does the count ${more ? "rise above" : "fall below"} ${num(strong)} at the most?`,
      right: { value: size, why: `The weak count is 1/${num(part)} of the strong one, so its arrow is 1/${num(1 / arrowPart)} = ${arrowPart} as long. ${more ? `(1 + ${arrowPart})²` : `(1 − ${arrowPart})²`} = ${num(tidy((more ? 1 + arrowPart : 1 - arrowPart) ** 2), 6)}, and that is ${num(size)} ${more ? "more" : "fewer"}.` },
      wrong: [
        { value: weak, why: `${more ? "You added the counts" : "You took the weak count away"}. But before squaring the weak arrow is not 1/${num(part)} of the strong one, it is ${arrowPart} of it.`, mistake: "squared-too-soon", work: [`${num(strong)} ${more ? "+" : "−"} ${num(weak)}, so a change of ${num(weak)}`] },
        { value: strong * arrowPart, why: "You multiplied out only once. In the square the product of the two arrows comes twice.", mistake: "some-left-out", work: [`${arrowPart} × ${num(strong)} = ${num(strong * arrowPart)}`] },
        { value: tidy((more ? 1 + arrowPart : 1 - arrowPart) ** 2 * strong), why: `That is the whole count. The question asks how much it lies ${more ? "above" : "below"} ${num(strong)}.`, mistake: "stopped-early", work: [`${num(strong)} × ${num(tidy((more ? 1 + arrowPart : 1 - arrowPart) ** 2), 6)} = ${num(tidy((more ? 1 + arrowPart : 1 - arrowPart) ** 2 * strong), 6)}`] },
      ],
      typed: { unit: "an hour", hint: "From the counts go to the arrows. How long is the weak one, compared with the strong one?" },
      solution: [`The counts are as ${num(part)} to 1. The arrows are their roots, so they are as ${num(1 / arrowPart)} to 1.`, `Let the strong arrow be 1 and the weak one ${arrowPart} long.`, `At ${more ? "best they point the same way" : "worst they point opposite ways"}: 1 ${more ? "+" : "−"} ${arrowPart} = ${num(more ? 1 + arrowPart : tidy(1 - arrowPart), 5)}, squared ${num(tidy((more ? 1 + arrowPart : 1 - arrowPart) ** 2), 6)}.`, `That is ${num(size / strong, 4)} ${more ? "above" : "below"} 1, and ${num(size / strong, 4)} × ${num(strong)} = ${num(size)}.`],
      sense: `Alone it brings ${num(weak)} an hour, and as a partner it shifts the count by ${num(size)}. That is why physicists look for very weak things by letting them interfere with strong ones.`,
      proof: () => { let best = 0; for (let i = 0; i <= 720; i++) best = more ? Math.max(best, chance(plusArrow([arrow(1), arrow(arrowPart, i / 2)])) - 1) : Math.max(best, 1 - chance(plusArrow([arrow(1), arrow(arrowPart, i / 2)]))); return best * strong; },
    };
  }
  if (kind === 2) {
    const [r1, r2] = r.pick([[1, 2], [2, 3], [1, 3], [3, 4], [2, 4], [3, 6], [4, 5], [2, 5], [3, 5], [4, 6]] as const), half = r.chance(0.5), whole = r.pick([10, 20, 25, 40, 50]), wave = round((r2 - r1) / (whole + (half ? 0.5 : 0)), 4), lcm = r1 % 2 === 0 && r2 % 2 === 0 ? (r1 * r2) / 2 : r1 * r2, base = lcm * lcm * r.pick([1, 2, 3, 4, 5]), sign = half ? -1 : 1, right = tidy(base * (1 / r1 + sign / r2) ** 2);
    const count = (r2 - r1) / wave, over = (q: number) => (q === 1 ? "1" : `1/${q}`), share = (q: number) => (q === 1 ? num(base) : `${num(base)}/${q}`);
    if (Math.abs(count - whole - (half ? 0.5 : 0)) > 0.004 || base > 40000) return null;
    return {
      question: `Two small senders of microwaves run in step. A receiver 1 m away from one of them alone shows ${num(base)} units. The units count the photons that arrive. Now the receiver stands ${r1} m from the one and ${r2} m from the other, and nothing tells from which sender a photon came. The waves are ${num(wave * 100, 4)} cm long. How many units does it show?`,
      right: { value: right, why: `The arrows are ${over(r1)} and ${over(r2)} long. The difference of the paths, ${r2 - r1} m, is ${num(whole + (half ? 0.5 : 0))} waves, so they point ${half ? "opposite ways" : "the same way"}. (${over(r1)} ${half ? "−" : "+"} ${over(r2)})² × ${num(base)} = ${num(right)}.` },
      wrong: [
        { value: tidy(base * (1 / r1 ** 2 + 1 / r2 ** 2)), why: "You worked out both counts and added them. Nothing tells the senders apart, so the arrows come first.", mistake: "squared-too-soon", work: [`${share(r1 * r1)} + ${share(r2 * r2)} = ${num(tidy(base * (1 / r1 ** 2 + 1 / r2 ** 2)))}`] },
        { value: tidy(base * (1 / r1 - sign / r2) ** 2), why: half ? `${num(whole + 0.5)} waves end with half a wave. The arrows stand against each other.` : `${whole} whole waves turn the arrow all the way around each time. In the end it points as before.`, mistake: "turns-and-waves", work: [`(${over(r1)} ${half ? "+" : "−"} ${over(r2)})² × ${num(base)} = ${num(tidy(base * (1 / r1 - sign / r2) ** 2))}`] },
        { value: tidy(base * (1 / r1 ** 2 + sign / r2 ** 2) ** 2), why: "You let the arrows shrink as 1/r². That is how the count shrinks. The arrow goes as 1/r.", mistake: "arrow-is-chance", work: [`(${over(r1 * r1)} ${half ? "−" : "+"} ${over(r2 * r2)})² × ${num(base)} = ${num(tidy(base * (1 / r1 ** 2 + sign / r2 ** 2) ** 2))}`] },
      ],
      typed: { unit: "units", hint: "Two things are needed: how long is each arrow, 1/r, and how many waves are the two paths apart?" },
      solution: [`Lengths: the arrow goes as 1/r. If it is 1 at a distance of 1 m, the two are ${over(r1)} and ${over(r2)}.`, `Angle: the paths differ by ${r2 - r1} m, and that is ${num((r2 - r1) * 100)} / ${num(wave * 100, 4)} = ${num(whole + (half ? 0.5 : 0))} waves. ${half ? "Half a wave is left over, so the arrows point opposite ways." : "Whole waves only, so the arrows point the same way."}`, `Sum: ${over(r1)} ${half ? "−" : "+"} ${over(r2)} = ${num(1 / r1 + sign / r2, 4)}.`, `Square, times the count at 1 m: ${num((1 / r1 + sign / r2) ** 2, 4)} × ${num(base)} = ${num(right)}.`],
      sense: `The nearer sender alone would give ${num(base / r1 ** 2)}, the farther one ${num(base / r2 ** 2)}. ${half ? "Together they give less than the nearer one alone." : "Together they give more than the sum."}`,
      proof: () => base * chance(plusArrow([arrow(1 / r1, (360 * r1) / wave), arrow(1 / r2, (360 * r2) / wave)])),
    };
  }
  const [top, below, times, total] = r.pick([[1, 6, 4, 2], [1, 4, 1, 1], [1, 2, 1, -1], [1, 1, 9, 3], [5, 6, 4, 2], [3, 4, 1, 1], [2, 1, 9, 3]] as const), n = r.pick([10, 15, 20, 25, 30, 40, 50, 60]), angle = (360 * top) / below, cos = cosOf(angle), part = top % below === 0 ? many(top / below, "whole wavelength") : `${top}/${below} of a wavelength`;
  return {
    question: `A wall has three equal holes in a row. ${capital(an(thing))} can go through any of them, and nothing records which. At one spot of the screen each hole alone would give ${n} clicks an hour. From one hole to the next the path gets longer by ${part}. How many clicks an hour are there with all three open?`,
    right: { value: n * times, why: `The arrows are turned by ${num(angle)}° from one to the next. ${total === 3 ? "All three point the same way: 3 long, and squared 9." : `The two outer ones together lie along the middle one and give 2 cos ${num(angle)}° = ${num(2 * cos)}. With the middle one that is ${num(1 + 2 * cos)}, and squared ${times}.`} So ${times} × ${n} = ${num(times * n)}.` },
    wrong: [
      { value: 3 * n, why: "You added the three counts. That is right only if something tells the holes apart.", mistake: "squared-too-soon", work: [`3 × ${n} = ${3 * n}`] },
      total === 3 ? { value: n, why: "You let two of the arrows cancel. After a whole wavelength an arrow stands as before, so all three agree.", mistake: "turns-and-waves", work: ["1 + 1 − 1 = 1"] } : { value: 9 * n, why: `You laid all three in one line. But each is turned by ${num(angle)}° against its neighbor.`, mistake: "lost-angle", work: [`3² × ${n} = ${9 * n}`] },
      ...(cos > -1 ? [{ value: tidy(n * (2 + 2 * cos)), why: "That is what two neighboring holes give. The third one brings an arrow as well.", mistake: "some-left-out", work: [`2 holes: (2 + 2 cos ${num(angle)}°) × ${n} = ${num(tidy(n * (2 + 2 * cos)))}`] }] : []),
      ...(total === 2 ? [{ value: 2 * n, why: "The three arrows do make a sum of 2. The count goes with its square.", mistake: "arrow-is-chance", work: [`2 × ${n} = ${2 * n}`] }] : []),
    ],
    typed: { unit: "an hour", hint: "Lay three arrows of length 1 tip to tail, each turned a bit farther. Take the middle one as your line." },
    solution: [`One wavelength is a full turn, so ${part} ${top > below ? "turn" : "turns"} the arrow by ${num(angle)}°${angle >= 360 ? ", and that leaves it as it was" : ""}.`, `Turn the paper so that the middle arrow points to the right. The other two then stand at +${num(angle)}° and −${num(angle)}°.`, "Their parts up and down cancel. Their parts to the right are cos δ each.", `The sum is 1 + 2 cos ${num(angle)}° = 1 ${cos < 0 ? "−" : "+"} ${num(Math.abs(2 * cos))} = ${num(1 + 2 * cos)}, and squared ${times}.`, `One hole alone gives ${n}. So all three give ${times} × ${n} = ${num(times * n)} an hour.`],
    sense: times < 3 ? "So three open holes can bring fewer than three separate ones would. It depends on the spot." : "In the brightest directions three holes give 9 times as much as one. In others they give nothing at all.",
    proof: () => n * chance(plusArrow([0, 1, 2].map((i) => arrow(1, 13 + i * angle)))),
  };
};

// ---------- The lamp that only half tells ----------

/** Pairs of amplitudes with a² + b² = 1, near detector first. */
const LAMPS = [[0.8, 0.6], [0.96, 0.28]] as const;
const signed = (n: number) => (n < 0 ? `(${num(n)})` : num(n));
const both = (a: number, p: number, b: number, q: number) => { const second = tidy(b * q); return `${num(tidy(a * p))} ${second < 0 ? "−" : "+"} ${num(Math.abs(second))}`; };

const spyLamp = (r: Random, level: Level): Made | null => {
  if (level === 1) {
    const kind = r.int(0, 2);
    if (kind === 0) {
      const wrong = r.pick([1, 2, 4, 5, 9, 10, 16, 20, 25, 30, 36, 40]), near = r.chance(0.35), share = (near ? 100 - wrong : wrong) / 100, size = Math.sqrt(share), other = Math.sqrt(1 - share);
      return {
        question: `A lamp shines on two holes, and each electron that passes scatters one photon. ${wrong} in 100 of the photons ${wrong === 1 ? "goes" : "go"} into the detector at the wrong hole. How long is the arrow for a photon to go into the ${near ? "right" : "wrong"} detector?`,
        right: { value: size, why: `The share is the square of the arrow. The share is ${num(share)}, so the arrow is √${num(share)} = ${num(size)} long.` },
        wrong: [
          { value: share, why: "That is the chance. The arrow is its root, and for a small chance the root is a good deal larger.", mistake: "arrow-is-chance", work: [`${near ? 100 - wrong : wrong} / 100 = ${num(share)}`] },
          { value: other, why: `That is the arrow for the ${near ? "wrong" : "right"} detector.`, mistake: "wrong-end-first", work: [`√${num(1 - share)} = ${num(other)}`] },
          { value: near ? 1 - Math.sqrt(1 - share) : share ** 2, why: near ? "You took the other arrow away from 1. It is the squares that add up to 1, not the arrows." : "You squared the share. From a chance to its arrow you take the root.", mistake: "arrow-is-chance", work: [near ? `1 − ${num(other)} = ${num(1 - other)}` : `${num(share)}² = ${num(share ** 2)}`] },
        ],
        typed: { unit: "", hint: "The square of the arrow is the share of the photons. So how do you get from the share to the arrow?" },
        solution: [`Of 100 photons ${near ? 100 - wrong : wrong} go there. That is a chance of ${num(share)}.`, "A chance is the square of an arrow, so the arrow is the root of the chance.", `√${num(share)} = ${num(size)}.`],
        sense: `Together the two squares must make 1: ${num(share)} + ${num(tidy(1 - share))} = 1.`,
        proof: () => solve((q) => q * q - share, 0, 1),
      };
    }
    const f1 = r.pick([1, 2, 3, 4, 5, 6]), f2 = r.pick([1, 2, 3, 4, 5]) * r.sign(), unitless = `φ₁ = ${num(f1)} and φ₂ = ${num(f2)}`;
    if (kind === 1) {
      const [a, b] = r.pick(LAMPS), D = r.pick([1, 2] as const), first = D === 1 ? a : b, second = D === 1 ? b : a, right = tidy(first * f1 + second * f2);
      if (Math.abs(right) < 0.1) return null;
      return {
        question: `Behind two holes with a lamp the arrows for one spot are ${unitless}. A photon goes to the detector at its own hole with the arrow a = ${a}, and to the other one with b = ${b}. What is the arrow for the end "electron at this spot, photon in D${D === 1 ? "₁" : "₂"}"? D₁ stands at hole 1 and D₂ at hole 2.`,
        right: { value: right, why: `By hole 1 the photon goes to its ${D === 1 ? "near" : "far"} detector, ${first} φ₁. By hole 2 to its ${D === 1 ? "far" : "near"} one, ${second} φ₂. Same end, so add: ${both(first, f1, second, f2)} = ${num(right)}.` },
        wrong: [
          { value: tidy(second * f1 + first * f2), why: `You exchanged near and far. D${D === 1 ? "₁" : "₂"} is near hole ${D}, so a belongs to φ${D === 1 ? "₁" : "₂"}.`, mistake: "wrong-end-first", work: [`${second} × ${f1} + ${first} × ${signed(f2)} = ${num(tidy(second * f1 + first * f2))}`] },
          { value: tidy(D === 1 ? a * f1 : a * f2), why: `You counted only the hole where D${D === 1 ? "₁" : "₂"} stands. A photon from the other hole may get into it too.`, mistake: "some-left-out", work: [`${a} × ${signed(D === 1 ? f1 : f2)} = ${num(tidy(D === 1 ? a * f1 : a * f2))}`] },
          { value: right * right, why: "That is the chance of this end. The question asks for its arrow.", mistake: "arrow-is-chance", work: [`${signed(right)}² = ${num(right * right)}`] },
        ],
        typed: { unit: "", hint: `There are two ways to this end: by hole 1 and by hole 2. In which of them is D${D === 1 ? "₁" : "₂"} the near detector?` },
        solution: [`By hole 1, and then the photon goes into D${D === 1 ? "₁" : "₂"}: ${first} × ${f1} = ${num(tidy(first * f1))}.`, `By hole 2, and then the photon goes into D${D === 1 ? "₁" : "₂"}: ${second} × ${signed(f2)} = ${num(tidy(second * f2))}.`, `The end is the same, electron and photon and all. So add: ${both(first, f1, second, f2)} = ${num(right)}.`],
        sense: "If b were zero, only the hole at this detector would count, and its flash would give the way away.",
        proof: () => { const ways = [{ hole: 1, size: f1 }, { hole: 2, size: f2 }]; return ways.reduce((s, w) => s + w.size * (w.hole === D ? a : b), 0); },
      };
    }
    const lamp = r.pick(["perfect", "none", "blind"] as const), apart = f1 * f1 + f2 * f2, together = (f1 + f2) ** 2, right = lamp === "perfect" ? apart : together;
    if (together === 0 || f1 * f2 === 0) return null;
    return {
      question: `At one spot behind two holes the electron's arrows are ${unitless}. ${lamp === "perfect" ? "A lamp shines on the holes, and each flash tells for certain which hole was used." : lamp === "none" ? "There is no lamp, and nothing records the way." : "A lamp with waves much longer than the distance of the holes shines on them. Every electron is hit, but the flash goes into each detector equally often, whichever hole was used."} How large is the chance at this spot, in the same units?`,
      right: { value: right, why: lamp === "perfect" ? `The flash tells the ways apart, so square each first: ${f1}² + ${signed(f2)}² = ${apart}.` : `Nothing tells the ways apart, so add first: ${f1} ${f2 < 0 ? "−" : "+"} ${Math.abs(f2)} = ${num(f1 + f2)}, and squared ${together}.` },
      wrong: [
        { value: lamp === "perfect" ? together : apart, why: lamp === "perfect" ? "You added the arrows first. That holds only when no flash tells the hole." : lamp === "none" ? "You squared each arrow by itself. That holds only when something tells the hole." : "Every electron was hit, that is true. But the flash says nothing about the hole, so the arrows add as if there were no lamp.", mistake: lamp === "perfect" ? "added-too-soon" : lamp === "none" ? "squared-too-soon" : "blamed-the-hit", work: [lamp === "perfect" ? `(${f1} ${f2 < 0 ? "−" : "+"} ${Math.abs(f2)})² = ${together}` : `${f1}² + ${signed(f2)}² = ${apart}`] },
        { value: (f1 - f2) ** 2, why: "The sign of the second arrow was turned around.", mistake: "lost-angle", work: [`${f1} ${f2 < 0 ? "+" : "−"} ${Math.abs(f2)} = ${num(f1 - f2)}`, `squared: ${(f1 - f2) ** 2}`] },
        { value: f1 * f1, why: "That is the chance if only hole 1 were open.", mistake: "some-left-out", work: [`${f1}² = ${f1 * f1}`] },
      ],
      typed: { unit: "", hint: "Can anything that is left behind tell which hole it was? Then square first. If not, add first." },
      solution: [lamp === "perfect" ? "Each flash tells the hole for certain. So there are two different ends." : lamp === "none" ? "Nothing records the way. So both holes lead to one and the same end." : "The flash is equally likely in both detectors. So it says nothing about the hole.", lamp === "perfect" ? `Square each arrow: ${f1 * f1} and ${f2 * f2}.` : `Add the arrows: ${f1} ${f2 < 0 ? "−" : "+"} ${Math.abs(f2)} = ${num(f1 + f2)}.`, lamp === "perfect" ? `Add the chances: ${f1 * f1} + ${f2 * f2} = ${apart}.` : `Square last: ${signed(f1 + f2)}² = ${together}.`],
      sense: lamp === "blind" ? "It is not the hit that wipes out the stripes, but what it gives away. Here it gives away nothing." : `${lamp === "perfect" ? "Without the lamp" : "With a perfect lamp"} it would be ${lamp === "perfect" ? together : apart} at this spot.`,
      proof: () => { const [a, b] = lamp === "perfect" ? [1, 0] : [Math.SQRT1_2, Math.SQRT1_2]; return (a * f1 + b * f2) ** 2 + (a * f2 + b * f1) ** 2; },
    };
  }
  if (level === 2) {
    const kind = r.int(0, 2);
    if (kind === 1) {
      const wrong = r.pick([1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30, 35, 40]), [a, b] = [Math.sqrt(1 - wrong / 100), Math.sqrt(wrong / 100)], left = 200 * a * b, hills = r.pick(["A lamp stands behind two holes", "Two holes are lit by a lamp with rather long waves", "A blurred lens looks at two holes with a lamp between them"]);
      return {
        question: `${hills}. Each electron gives one flash, and ${wrong} in 100 flashes ${wrong === 1 ? "ends" : "end"} up in the detector at the wrong hole. How much is left of the stripes, in percent of the full stripes without a lamp?`,
        right: { value: left, why: `The stripes are multiplied by 2 a b. a = √${num(1 - wrong / 100)} = ${num(a)} and b = √${num(wrong / 100)} = ${num(b)}, so 2 a b = ${num(left / 100)}, or ${num(left)} percent.` },
        wrong: [
          { value: 2 * wrong, why: `You let the stripes come back evenly with the doubt. It goes by the arrows, and the arrow for the wrong detector is ${num(b)}, much more than ${num(wrong / 100)}.`, mistake: "counts-evenly", work: [`2 × ${wrong} = ${2 * wrong} percent`] },
          { value: wrong, why: "That is how often the flash is wrong. The stripes come from the product of the two arrows, a and b.", mistake: "counts-evenly", work: [`${many(wrong, "wrong flash", "wrong flashes")} in 100, ${wrong} percent of the stripes`] },
          { value: (200 * wrong * (100 - wrong)) / 1e4, why: "You multiplied the two shares. The arrows are their roots.", mistake: "arrow-is-chance", work: [`2 × ${num(1 - wrong / 100)} × ${num(wrong / 100)} = ${num((2 * wrong * (100 - wrong)) / 1e4)}`] },
          { value: left / 2, why: "That is a b. The two together come twice, once with a flash in D₁ and once with one in D₂.", mistake: "some-left-out", work: [`${num(a)} × ${num(b)} = ${num(a * b)}`] },
        ],
        typed: { unit: "percent", hint: "From the shares to the arrows a and b. Then 2 a b tells what is left." },
        solution: [`The shares are the squares: a² = ${num(1 - wrong / 100)} and b² = ${num(wrong / 100)}.`, `So a = ${mid(a)} and b = ${mid(b)}.`, "Squaring a φ₁ + b φ₂ and a φ₂ + b φ₁ and adding leaves the two hills as they are and multiplies the stripes by 2 a b.", `2 × ${mid(a)} × ${mid(b)} = ${num(left / 100)}, so ${num(left)} percent are left.`],
        sense: wrong <= 10 ? "A flash that is wrong only now and then already gives back a good part of the stripes." : "At 50 wrong flashes in 100 it would be all of them, because then a flash tells nothing.",
        // Bright and dark place of the real pattern: how deep are the stripes compared with the hills?
        proof: () => { const P = (q: number) => (a + b * q) ** 2 + (a * q + b) ** 2; return (100 * (P(1) - P(-1))) / (P(1) + P(-1)); },
      };
    }
    const [a, b] = r.pick(LAMPS), f1 = r.pick([1, 2, 3, 4, 5]), f2 = r.pick([1, 2, 3, 4, 5]) * (r.chance(0.65) ? -1 : 1), d1 = tidy(a * f1 + b * f2), d2 = tidy(a * f2 + b * f1), all = d1 * d1 + d2 * d2, D = r.pick([1, 2] as const), one = kind === 2, right = one ? (D === 1 ? d1 : d2) ** 2 : all;
    if (right < 0.05) return null;
    return {
      question: `At one spot behind two holes the electron's arrows are φ₁ = ${f1} and φ₂ = ${num(f2)}. A lamp stands at the holes. The photon goes to the detector at the electron's own hole with the arrow a = ${a}, and to the other one with b = ${b}. How large is the chance that an electron lands at this spot ${one ? `with a flash in D${D === 1 ? "₁" : "₂"}, the detector at hole ${D}` : "when you do not care where the photon went"}, in the same units?`,
      right: { value: right, why: one ? `Two ways lead to this end: ${D === 1 ? `a φ₁ + b φ₂ = ${both(a, f1, b, f2)} = ${num(d1)}` : `a φ₂ + b φ₁ = ${both(a, f2, b, f1)} = ${num(d2)}`}. Squared that is ${num(right)}.` : `D₁: ${both(a, f1, b, f2)} = ${num(d1)}. D₂: ${both(a, f2, b, f1)} = ${num(d2)}. Two ends, so square each and add: ${mid(d1 * d1)} + ${mid(d2 * d2)} = ${num(round(all, 4))}.` },
      wrong: one
        ? [
          { value: all, why: "That is the chance for both detectors together. The question asks for one of them.", mistake: "stopped-early", work: [`${mid(d1 * d1)} + ${mid(d2 * d2)} = ${num(round(all, 4))}`] },
          { value: (D === 1 ? d2 : d1) ** 2, why: `That is the end with the flash in the other detector. Near and far were exchanged.`, mistake: "wrong-end-first", work: [`${signed(D === 1 ? d2 : d1)}² = ${num((D === 1 ? d2 : d1) ** 2)}`] },
          { value: (a * (D === 1 ? f1 : f2)) ** 2 + (b * (D === 1 ? f2 : f1)) ** 2, why: "You squared each way before adding. Both ways lead to the same end here, so the arrows add first.", mistake: "squared-too-soon", work: [`${signed(tidy(a * (D === 1 ? f1 : f2)))}² + ${signed(tidy(b * (D === 1 ? f2 : f1)))}² = ${num((a * (D === 1 ? f1 : f2)) ** 2 + (b * (D === 1 ? f2 : f1)) ** 2)}`] },
        ]
        : [
          { value: f1 * f1 + f2 * f2, why: "That would be a perfect lamp. This one sometimes sends the flash to the wrong detector, and so a part of the interference is left.", mistake: "squared-too-soon", work: [`${f1}² + ${signed(f2)}² = ${f1 * f1 + f2 * f2}`] },
          { value: d1 * d1, why: "That is the end with the flash in D₁. A flash in D₂ counts too.", mistake: "some-left-out", work: [`${signed(d1)}² = ${mid(d1 * d1)}`] },
          { value: (d1 + d2) ** 2, why: "You added the arrows of the two detectors. But a photon in D₁ and a photon in D₂ are different ends.", mistake: "added-too-soon", work: [`${num(d1)} ${d2 < 0 ? "−" : "+"} ${num(Math.abs(d2))} = ${num(tidy(d1 + d2))}`, `squared: ${num((d1 + d2) ** 2)}`] },
          { value: (f1 + f2) ** 2, why: "That is the chance with no lamp at all.", mistake: "added-too-soon", work: [`(${f1} ${f2 < 0 ? "−" : "+"} ${Math.abs(f2)})² = ${(f1 + f2) ** 2}`] },
        ],
      typed: { unit: "", hint: one ? "Two ways lead to this one end. Add their arrows, then square." : "There are two ends, a flash in D₁ and a flash in D₂. Do each one by itself: add, then square. Then add the chances." },
      solution: one
        ? [`The end is: electron at the spot, photon in D${D === 1 ? "₁" : "₂"}. There are two ways to it.`, D === 1 ? `By hole 1 the photon goes near, a φ₁ = ${num(tidy(a * f1))}. By hole 2 it goes far, b φ₂ = ${num(tidy(b * f2))}.` : `By hole 2 the photon goes near, a φ₂ = ${num(tidy(a * f2))}. By hole 1 it goes far, b φ₁ = ${num(tidy(b * f1))}.`, `Same end, so add: ${num(D === 1 ? d1 : d2)}. Then square: ${num(right)}.`]
        : [`Flash in D₁: a φ₁ + b φ₂ = ${both(a, f1, b, f2)} = ${num(d1)}, squared ${mid(d1 * d1)}.`, `Flash in D₂: a φ₂ + b φ₁ = ${both(a, f2, b, f1)} = ${num(d2)}, squared ${mid(d2 * d2)}.`, "The photon is in another place, so these are different ends. Their chances add, whether or not you look.", `${mid(d1 * d1)} + ${mid(d2 * d2)} = ${num(round(all, 4))}.`],
      sense: `Without a lamp it would be ${(f1 + f2) ** 2}, with a perfect lamp ${f1 * f1 + f2 * f2}. For both detectors together this lamp gives ${num(round(all, 4))}, in between.`,
      proof: () => { const flash = 2 * a * b, whole = f1 * f1 + f2 * f2 + flash * 2 * f1 * f2; return one ? whole - (D === 1 ? d2 : d1) ** 2 : whole; },
    };
  }
  const kind = r.int(0, 2);
  if (kind <= 1) {
    const wrong = r.pick([1, 2, 3, 4, 5, 8, 10, 15, 20, 25, 30, 36]), depth = 2 * Math.sqrt((wrong / 100) * (1 - wrong / 100)), base = r.pick([50, 100, 200, 250, 500, 1000]), top = Math.round(base * (1 + depth)), low = Math.round(base * (1 - depth)), seen = (top - low) / (top + low), half = seen / 2, share = (1 - Math.sqrt(1 - seen * seen)) / 2;
    if (kind === 1 && low < 8) return null;
    const shown = kind === 0 ? round(100 * depth, 3) : 100 * seen, v = shown / 100, w = kind === 0 ? (1 - Math.sqrt(1 - v * v)) / 2 : share, h2 = kind === 0 ? v / 2 : half;
    return {
      question: kind === 0
        ? `A lamp stands at two holes. You find that ${num(shown)} percent of the stripes are left. More than half of the flashes go to the right detector. What percent of them go to the wrong one? (a² + b² = 1, and the stripes are multiplied by 2 a b.)`
        : `A lamp stands at two equal holes, and nothing tells you how good it is. On the screen the bright stripes get ${num(top)} electrons an hour and the dark ones ${num(low)}. Without the lamp the dark ones would get none. What percent of the flashes go to the wrong detector? (Bright and dark go as 1 + 2 a b and 1 − 2 a b, with a² + b² = 1.)`,
      right: { value: 100 * w, why: `2 a b = ${num(v)}, so a² b² = ${num(h2 * h2)}. The shares a² and b² add up to 1 and multiply to ${num(h2 * h2)}: that is ${num(1 - w)} and ${num(w)}.` },
      wrong: [
        { value: shown / 2, why: "You let the stripes go evenly with the wrong flashes. A small share has a much larger arrow, so far fewer wrong flashes are enough.", mistake: "counts-evenly", work: [`${num(shown)} / 2 = ${num(shown / 2)}`] },
        { value: 100 * h2 * h2, why: "That is a² times b². To get b² alone, use that a² is 1 − b².", mistake: "stopped-early", work: [`(${num(v)} / 2)² = ${num(h2 * h2)}`] },
        { value: 100 * Math.sqrt(w), why: "That is the arrow b. The share of the flashes is its square.", mistake: "arrow-is-chance", work: [`b = ${num(Math.sqrt(w))}`] },
        { value: 100 * (1 - w), why: "That is the share that goes to the right detector.", mistake: "wrong-end-first", work: [`a² = ${num(1 - w)}`] },
      ],
      typed: { unit: "percent", hint: "Call the share of wrong flashes w. Then 2 a b is 2 √(w (1 − w)). Try a few shares, or solve for w." },
      solution: [
        kind === 0 ? `The stripes are multiplied by 2 a b, so 2 a b = ${num(v)}.` : `Half the sum of bright and dark is ${num((top + low) / 2)}, half the difference ${num((top - low) / 2)}. So 2 a b = ${num((top - low) / 2)} / ${num((top + low) / 2)} = ${mid(v)}.`,
        `Then a b = ${mid(h2)}, and a² b² = ${mid(h2 * h2)}.`,
        `Call b² = w. Then a² = 1 − w, and w (1 − w) = ${mid(h2 * h2)}.`,
        `That is w² − w + ${mid(h2 * h2)} = 0, so w = ½ − √(¼ − ${mid(h2 * h2)}) = ${num(w)}.`,
        `So ${num(100 * w)} percent of the flashes are wrong.`,
      ],
      sense: `Test it: ${mid(w)} × ${mid(1 - w)} = ${num(round(w * (1 - w), 3))}. A little doubt gives back a lot of stripes.`,
      proof: () => 100 * solve((q) => { const [a, b] = [Math.sqrt(1 - q), Math.sqrt(q)], P = (s: number) => (a + b * s) ** 2 + (a * s + b) ** 2; return (P(1) - P(-1)) / (P(1) + P(-1)) - v; }, 1e-9, 0.5),
    };
  }
  const missed = r.pick([10, 20, 25, 30, 40, 50, 60, 70, 75, 80, 90]), n = r.pick([20, 40, 50, 60, 100, 120, 200]), bright = r.chance(0.5), q = missed / 100, right = tidy(n * (bright ? 2 + 2 * q : 2 * (1 - q)));
  return {
    question: `A lamp at two holes is so dim that ${missed} in 100 electrons pass without scattering any photon. Each of the others gives a flash that tells its hole for certain. With one hole open and no lamp a counter gets ${n} electrons an hour. It stands at a place where the two arrows point ${bright ? "the same way" : "opposite ways"}. How many does it get with both holes open and the dim lamp on?`,
    right: { value: right, why: `The unseen ones leave nothing behind, so their arrows add: ${bright ? `4 × ${n}` : "0"}, for ${missed} in 100. For the seen ones it is 2 × ${n}, for ${100 - missed} in 100. ${bright ? `${num(tidy(q * 4 * n))} + ${num(tidy((1 - q) * 2 * n))} = ` : ""}${num(right)}.` },
    wrong: [
      { value: 2 * n, why: "You treated all of them as seen. Those that pass without a flash leave no trace of their way.", mistake: "some-left-out", work: [`${n} + ${n} = ${2 * n}`] },
      bright ? { value: 4 * n, why: "You treated all of them as unseen. A flash tells the hole, and then the arrows do not add.", mistake: "added-too-soon", work: [`(1 + 1)² × ${n} = ${4 * n}`] } : { value: tidy(n * (2 + 2 * q)), why: "You let the arrows of the unseen ones help each other. At this place they point opposite ways and cancel.", mistake: "lost-angle", work: [`${num(q)} × ${4 * n} + ${num(tidy(1 - q))} × ${2 * n} = ${num(tidy(n * (2 + 2 * q)))}`] },
      bright
        ? { value: tidy(4 * q * n), why: "Those are the ones without a flash. The seen ones arrive as well.", mistake: "stopped-early", work: [`${num(q)} × ${4 * n} = ${num(tidy(4 * q * n))}`] }
        : { value: tidy((1 - q) * n), why: "You counted the seen ones from one hole only. They come through both.", mistake: "some-left-out", work: [`${num(tidy(1 - q))} × ${n} = ${num(tidy((1 - q) * n))}`] },
    ],
    typed: { unit: "an hour", hint: "Sort the electrons into two groups, with a flash and without one. Which rule holds for each group?" },
    solution: [`No flash, ${missed} in 100: nothing tells the hole. The arrows add, ${bright ? `and (1 + 1)² gives 4 × ${n} = ${4 * n}` : "and 1 − 1 gives nothing"}.`, `With a flash, ${100 - missed} in 100: the hole is known. The chances add, 2 × ${n} = ${2 * n}.`, "Flash and no flash are different ends, so the two groups are added as counts, each with its share.", `${num(q)} × ${bright ? 4 * n : 0} + ${num(tidy(1 - q))} × ${2 * n} = ${num(right)}.`],
    sense: `With no lamp it would be ${bright ? 4 * n : 0}, with a bright lamp ${2 * n}. The dim one lies in between.`,
    // Follow the ends one by one: no flash, flash at hole 1, flash at hole 2.
    proof: () => { const s = bright ? 1 : -1; return n * (q * (1 + s) ** 2 + (1 - q) * 1 ** 2 + (1 - q) * s ** 2); },
  };
};

// ---------- Many atoms, many arrows ----------

/** The row of n arrows, each turned further than the one before, squared. */
const rowChance = (n: number, degrees: number, size = 1) => chance(plusArrow(Array.from({ length: n }, (_, i) => arrow(size, i * degrees))));

const manyAtoms = (r: Random, level: Level): Made | null => {
  if (level === 1) {
    const kind = r.int(0, 2), n = r.pick([3, 5, 6, 8, 10, 12, 20, 30, 40, 50, 60, 100]), one = r.pick([0.5, 1, 2, 3, 4, 5]);
    if (kind <= 1) {
      const flips = kind === 1, right = flips ? n * one : n * n * one, time = r.pick(["an hour", "a minute", "a day"]);
      return {
        question: `In a certain direction a single atom would send ${num(one)} ${one === 1 ? "neutron" : "neutrons"} ${time} into a counter. Now ${n} such atoms sit in a crystal, and in this direction their arrows all point the same way. ${flips ? "But these atoms turn the spin of every neutron that they scatter, and their own spin turns with it." : "Nothing records which atom did it."} How many neutrons ${time} does the counter get?`,
        right: { value: right, why: flips ? `Each turned atom is an end of its own, so the chances add: ${n} × ${num(one)} = ${num(right)}.` : `The arrows add, so the total is ${n} times as long, and its square ${n}² = ${num(n * n)} times as large: ${num(right)}.` },
        wrong: [
          { value: flips ? n * n * one : n * one, why: flips ? "You added the arrows. But the atom whose spin was turned can be found afterwards, so each atom is a different end." : "You added the chances. That holds only if something tells which atom it was.", mistake: flips ? "added-too-soon" : "squared-too-soon", work: [flips ? `${n}² × ${num(one)} = ${num(n * n * one)}` : `${n} × ${num(one)} = ${num(n * one)}`] },
          { value: 2 * n * one, why: flips ? "Each atom counts once. There is nothing to double here." : "The square of a number is that number times itself, not its double.", mistake: "counts-evenly", work: [`2 × ${n} × ${num(one)} = ${num(2 * n * one)}`] },
          { value: one, why: `That is what one atom gives. All ${n} take part.`, mistake: "some-left-out", work: [`one atom: ${num(one)}`] },
        ],
        typed: { unit: time, hint: flips ? "Could one find the atom afterwards? Then what has to be added, arrows or chances?" : "How long is the sum of all the arrows? And then its square?" },
        solution: flips
          ? ["Ask what is left behind. One atom in the crystal now has its spin turned.", "Which one it is could be found out. So each atom is a different end, whichever way its arrow points.", `Square each one first, then add: ${n} × ${num(one)} = ${num(right)}.`]
          : ["Nothing tells the atoms apart, so the arrows are added first.", `All point the same way: the sum is ${n} times as long as one arrow.`, `The count goes with the square: ${n}² × ${num(one)} = ${num(n * n)} × ${num(one)} = ${num(right)}.`],
        sense: flips ? `Without the turned spins it would be ${num(n * n * one)} in this direction, ${n} times as many.` : "This is no gift. In nearly all other directions the arrows cancel, and there it is far less than from separate atoms.",
        proof: () => { const ends = flips ? Array.from({ length: n }, () => [arrow(Math.sqrt(one), 33)]) : [Array.from({ length: n }, () => arrow(Math.sqrt(one), 33))]; return ends.reduce((s, list) => s + chance(plusArrow(list)), 0); },
      };
    }
    const k = r.pick([3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20, 24, 30, 36, 40, 45, 60, 72]), degrees = 360 / k, asWave = r.chance(0.5), wave = r.pick([0.12, 0.18, 0.2, 0.24, 0.3]), who = r.pick(["Atoms sit in a row", "Many small scatterers stand in a row", "The lines of a grating lie side by side"]);
    return {
      question: `${who}. In one direction the path by each of them is a little longer than the path by its neighbor${asWave ? `, by 1/${k} of a wavelength of ${wave} nm` : `, so that each arrow is turned by ${num(degrees)}° against the one before`}. All arrows are equally long. How many of them does it take until the sum is zero for the first time?`,
      right: { value: k, why: `Each arrow is turned by ${num(degrees)}° more. After ${k} of them that is ${k} × ${num(degrees)}° = 360°, and the row closes into a ring.` },
      wrong: [
        { value: k / 2, why: "By then the row has turned only half around. The arrows form half a ring, and the sum is as long as its width.", mistake: "turns-and-waves", work: [`180° / ${num(degrees)}° = ${num(k / 2)}`] },
        { value: 2 * k, why: "Then the ring has closed twice. The first time was after one full turn.", mistake: "turns-and-waves", work: [`720° / ${num(degrees)}° = ${2 * k}`] },
        { value: degrees === k ? 90 : degrees, why: degrees === k ? "That makes a quarter of a turn in another count. The ring closes at 360°." : "That is the angle from one to the next. The question asks how many arrows there are.", mistake: "stopped-early", work: [`${num(degrees)}° each`] },
      ],
      typed: { unit: "arrows", hint: "Lay them tip to tail. Each one bends the row a little. When does the row come back to its start?" },
      solution: [asWave ? `One wavelength is a full turn, so 1/${k} of it turns the arrow by 360° / ${k} = ${num(degrees)}°. (The length of the wave does not matter for this.)` : `Laid tip to tail, the row bends by ${num(degrees)}° at every joint.`, "When the bends add up to 360°, the row is a closed ring, and the sum is zero.", `360° / ${num(degrees)}° = ${k} arrows.`],
      sense: "The smaller the turn from one to the next, the more arrows it takes. That is why a large crystal is so choosy about the direction.",
      proof: () => { for (let n = 2; n < 200; n++) if (rowChance(n, degrees) < 1e-9) return n; return 0; },
    };
  }
  if (level === 2) {
    const kind = r.int(0, 2);
    if (kind === 0) {
      const n = r.pick([10, 20, 30, 40, 50, 100, 200]), share = r.pick([5, 10, 20, 25, 30, 40, 50]), one = r.pick([1, 2, 5]), want = r.pick(["straight", "flipped", "between"] as const), s = share / 100, beam = tidy((1 - s) * n * n * one), glow = tidy(s * n * one), right = want === "straight" ? beam : glow;
      return {
        question: `A crystal has ${n} atoms. One atom alone would send ${many(one, "neutron")} an hour into a counter, ${100 - share} in 100 of them unchanged and ${share} in 100 with a flipped spin. A flip leaves that atom's own spin turned. ${want === "straight" ? "The counter stands in a sharp beam, where all paths are in step. How many unchanged neutrons an hour does it get?" : want === "flipped" ? "The counter stands in a sharp beam, where all paths are in step. How many flipped neutrons an hour does it get?" : "The counter stands between two beams, where the arrows of the atoms cancel completely. How many neutrons an hour does it still get?"}`,
        right: { value: right, why: want === "straight" ? `Unchanged ones leave no mark, so the arrows add: ${n}² = ${num(n * n)} times what one atom gives, ${num(tidy((1 - s) * one))}. That is ${num(beam)}.` : `Each flip marks its atom, so the chances add: ${n} times ${num(tidy(s * one))}, or ${num(glow)}. ${want === "between" ? "The unchanged ones cancel here." : "That is so in every direction."}` },
        wrong: [
          want === "straight"
            ? { value: tidy((1 - s) * n * one), why: "You added the chances of the atoms. An unchanged neutron leaves nothing behind that could tell its atom, so the arrows add.", mistake: "squared-too-soon", work: [`${num(tidy((1 - s) * one))} × ${n} = ${num(tidy((1 - s) * n * one))}`] }
            : { value: tidy(s * n * n * one), why: `You added the arrows. But every flip leaves one atom turned, and it could be found. So the ${n} atoms are ${n} different ends.`, mistake: "added-too-soon", work: [`${num(tidy(s * one))} × ${n}² = ${num(tidy(s * n * n * one))}`] },
          { value: n * n * one, why: `You counted all the neutrons as unchanged. ${share} in 100 of them flip a spin and do not make beams.`, mistake: "some-left-out", work: [`${n}² × ${one} = ${num(n * n * one)}`] },
          { value: want === "between" ? n * one : want === "straight" ? beam + glow : tidy(s * one), why: want === "between" ? "The unchanged ones are in it too, and they cancel here. Only the flipped ones arrive." : want === "straight" ? "That is everything the counter gets. The question asks only for the unchanged ones." : `That is what one atom gives. There are ${n} of them.`, mistake: want === "flipped" ? "some-left-out" : "stopped-early", work: [want === "between" ? `${n} × ${one} = ${num(n * one)}` : want === "straight" ? `${num(beam)} + ${num(glow)} = ${num(beam + glow)}` : `${num(s)} × ${one} = ${num(tidy(s * one))}`] },
        ],
        typed: { unit: "an hour", hint: "Sort the neutrons into two groups, with a flip and without. Could the atom be found afterwards?" },
        solution: [`Without a flip nothing tells the atoms apart. The arrows add, and in a beam that gives ${n}² times one atom.`, `With a flip the atom is marked. The chances add, and that gives ${n} times one atom, in every direction.`, want === "straight" ? `Unchanged from one atom: ${num(1 - s)} × ${one} = ${num(tidy((1 - s) * one))} an hour. Times ${num(n * n)} that is ${num(beam)}.` : `Flipped from one atom: ${num(s)} × ${one} = ${num(tidy(s * one))} an hour. Times ${n} that is ${num(glow)}.${want === "between" ? " The unchanged ones cancel in this direction." : ""}`],
        sense: want === "straight" ? `The flipped ones add only ${num(glow)} here. So in a beam the glow hardly shows.` : `In a beam there are ${num(beam)} unchanged ones beside it. The glow shows best between the beams.`,
        proof: () => { const f = Math.sqrt((1 - s) * one), g = Math.sqrt(s * one); if (want === "straight") return rowChance(n, 0, f); let sum = 0; for (let i = 0; i < n; i++) sum += chance(arrow(g, 77 * i)); return sum + (want === "between" ? rowChance(n, 360 / n, f) : 0); },
      };
    }
    if (kind === 1) {
      const k = r.pick([2, 3, 4, 5]), beam = r.pick([400, 900, 1200, 2500, 3600, 8000]), glow = r.pick([5, 8, 10, 12, 20, 25]), want = r.pick(["beam", "glow"] as const), right = want === "beam" ? beam * k * k : glow * k;
      return {
        question: `A small crystal gives sharp beams of neutrons. A tiny counter in the very middle of a beam gets ${num(beam)} unchanged neutrons a minute. Between the beams it gets an even glow of ${glow} a minute, from neutrons that flipped a spin. You take a crystal with ${k === 2 ? "twice" : `${k} times`} as many atoms of the same kind. ${want === "beam" ? "How many unchanged neutrons a minute does the counter get in the middle of the beam" : "How many a minute does it get from the glow"} now?`,
        right: { value: right, why: want === "beam" ? `In a beam the arrows add. The sum is ${k === 2 ? "twice" : `${k} times`} as long, and its square ${k * k} times as large: ${num(right)}.` : `In the glow every atom is an end of its own, so the chances add: ${k} × ${glow} = ${right}.` },
        wrong: [
          { value: want === "beam" ? beam * k : glow * k * k, why: want === "beam" ? `You let the beam grow evenly with the atoms. Their arrows add, so the count goes with the square.` : `You squared the ${k}. That is for arrows in step. The flipped neutrons have marked their atoms, and for them the chances add.`, mistake: want === "beam" ? "counts-evenly" : "added-too-soon", work: [want === "beam" ? `${k} × ${num(beam)} = ${num(beam * k)}` : `${k * k} × ${glow} = ${glow * k * k}`] },
          { value: want === "beam" ? beam : glow, why: "More atoms do bring more neutrons, both in the beams and between them.", mistake: "some-left-out", work: ["as before"] },
          { value: want === "beam" ? 2 * k * beam : 2 * k * glow, why: `${k}² is ${k} times ${k}, and here you took two times ${k}${want === "glow" ? ", and for the glow no square is needed at all" : ""}.`, mistake: "counts-evenly", work: [`2 × ${k} × ${num(want === "beam" ? beam : glow)} = ${num(want === "beam" ? 2 * k * beam : 2 * k * glow)}`] },
        ],
        typed: { unit: "a minute", hint: want === "beam" ? "What adds in a beam, the arrows or the chances?" : "Could one find the atom that was flipped? What adds then?" },
        solution: [want === "beam" ? "Unchanged neutrons leave no mark, so in a beam the arrows of all atoms add." : "A flipped neutron leaves its atom turned, so each atom is a different end.", want === "beam" ? `${k === 2 ? "Twice" : `${k} times`} as many atoms make the sum ${k === 2 ? "twice" : `${k} times`} as long.` : "So the chances of the atoms add, without a square.", `${want === "beam" ? `${k}² × ${num(beam)}` : `${k} × ${glow}`} = ${num(right)} a minute.`],
        sense: `So the ${want === "beam" ? "middle of a beam rises ever higher above the glow" : `glow falls further and further behind the middle of a beam, which grows ${k * k} times`}. The beams also get narrower, so nothing comes from nowhere.`,
        proof: () => { const small = 6; return want === "beam" ? (beam * rowChance(small * k, 0)) / rowChance(small, 0) : (glow * Array.from({ length: small * k }, (_, i) => chance(arrow(0.4, 50 * i))).reduce((x, y) => x + y)) / (small * 0.16); },
      };
    }
    const [k, sums] = r.pick([[2, [1]], [3, [1, 1]], [4, [1, 2, 1]], [6, [1, 3, 4, 3, 1]]] as const), rings = r.int(1, 6), left = r.int(1, k - 1), n = rings * k + left, right = sums[left - 1], degrees = 360 / k, alone = r.pick([1, 5, 10, 20, 50, 100]);
    return {
      question: `${n} atoms sit in a row, and nothing records which one scatters a neutron. In one direction the path by each atom is 1/${k} of a wavelength longer than by its neighbor. One atom alone would give ${many(alone, "click")} a minute there. How many clicks a minute do all ${n} give?`,
      right: { value: right * alone, why: `Every ${k} arrows close into a ring and give nothing. ${n} is ${rings} × ${k} + ${left}, so ${many(left, "arrow")} ${left === 1 ? "is" : "are"} left${left > 1 ? `, each turned by ${num(degrees)}°, and the square of their sum is ${right}` : ""}. So ${right * alone} a minute.` },
      wrong: [
        { value: n * alone, why: "You added the chances. Nothing tells the atoms apart, so lay the arrows tip to tail first.", mistake: "squared-too-soon", work: [`${n} × ${alone} = ${num(n * alone)}`] },
        { value: n * n * alone, why: `You put all of them in one line. But each is turned by ${num(degrees)}° against its neighbor.`, mistake: "lost-angle", work: [`${n}² × ${alone} = ${num(n * n * alone)}`] },
        { value: left * left * alone, why: `The rings are gone, that is right. But the ${left} that are left do not point the same way either.`, mistake: "lost-angle", work: [`${left}² × ${alone} = ${left * left * alone}`] },
      ],
      typed: { unit: "a minute", hint: `Each arrow is turned by ${num(degrees)}°. After how many of them is the row back at its start?` },
      solution: [`Each arrow is turned by 360° / ${k} = ${num(degrees)}° against the one before.`, `So ${k} of them make a full turn, close into a ring and add up to nothing.`, `${n} = ${rings} × ${k} + ${left}. The rings drop out, and ${many(left, "arrow")} ${left === 1 ? "is" : "are"} left.`, left === 1 ? "A single arrow has the length 1, and its square is 1." : `${left === 2 && k === 4 ? "Two at a right angle: 1² + 1² = 2." : left === k - 1 ? "They are a ring with one arrow missing, so their sum is as long as that one: 1." : left === 2 ? "Two that stand 60° apart: 1 + 1 + 2 × 0.5 = 3." : left === 4 ? "They are a ring with two arrows missing. So their sum is as long as that of the missing two, which stand 60° apart: 1 + 1 + 2 × 0.5 = 3." : "Three, at 0°, 60° and 120°: the outer two together give 1 along the middle one, so the sum is 2, and squared 4."}`, `${right} × ${alone} = ${right * alone} clicks a minute.`],
      sense: `In step they would give ${num(n * n * alone)}. So between the beams next to nothing is left, however many atoms there are.`,
      proof: () => alone * rowChance(n, degrees),
    };
  }
  const kind = r.int(0, 3);
  if (kind === 0) {
    const n = r.pick([20, 40, 50, 80, 100, 200, 500]), share = r.pick([5, 10, 20, 25, 30, 40]), one = r.pick([1, 2, 5]), glow = tidy((share / 100) * n * one), beam = tidy((1 - share / 100) * n * n * one);
    return {
      question: `A crystal of ${n} atoms is hit by neutrons. One atom alone would send ${many(one, "neutron")} an hour into a counter. Between the sharp beams, where the arrows cancel, the counter still gets ${num(glow)} an hour, all with a flipped spin. How many unchanged neutrons an hour will it get in the middle of a beam?`,
      right: { value: beam, why: `The glow is ${n} times what one atom gives with a flip, so one atom flips ${num(glow / n)} of its ${one}. That leaves ${num(one - glow / n)} unchanged, and in a beam these grow ${n}² times: ${num(beam)}.` },
      wrong: [
        { value: n * n * one, why: `You forgot that a part of them flips a spin. Those do not take part in the beam.`, mistake: "some-left-out", work: [`${n}² × ${one} = ${num(n * n * one)}`] },
        { value: tidy((1 - share / 100) * n * one), why: "You added the chances of the unchanged ones. They leave no mark, so their arrows add.", mistake: "squared-too-soon", work: [`${num(one - glow / n)} × ${n} = ${num(tidy((1 - share / 100) * n * one))}`] },
        { value: tidy((one - glow / n / n) * n * n), why: `You divided the glow by ${n}². The glow grows only as ${n}, for each flipped atom is an end of its own.`, mistake: "added-too-soon", work: [`${num(glow)} / ${n}² = ${num(glow / n / n)}`] },
        { value: glow * n, why: "Those are the flipped ones, counted as if they were in step.", mistake: "added-too-soon", work: [`${num(glow)} × ${n} = ${num(glow * n)}`] },
      ],
      typed: { unit: "an hour", hint: "Use the glow first. What does it tell about a single atom?" },
      solution: [`Between the beams only the flipped ones arrive, and for them the chances add. So one atom gives ${num(glow)} / ${n} = ${num(glow / n)} flipped neutrons an hour.`, `One atom sends ${one} in all, so ${one} − ${num(glow / n)} = ${num(one - glow / n)} unchanged ones.`, `In a beam all ${n} arrows of the unchanged ones add: ${n}² = ${num(n * n)} times as many.`, `${num(n * n)} × ${num(one - glow / n)} = ${num(beam)} an hour.`],
      sense: `Beam and glow stand as ${num(beam / glow, 2)} to 1. And still the glow is easy to see, because it is everywhere.`,
      proof: () => { const flipped = solve((q) => { let sum = 0; for (let i = 0; i < n; i++) sum += q; return sum - glow; }, 0, one); return rowChance(n, 0, Math.sqrt(one - flipped)); },
    };
  }
  if (kind === 1) {
    const n = r.int(2, 6), f = r.pick([1, 2, 3, 4, 5]), g = tidy(f * r.pick([0.1, 0.2, 0.3, 0.4, 0.5])), step = r.chance(0.5) ? 0 : 180, plain = step ? (n % 2) * f : n * f, right = tidy(plain ** 2 + n * g * g);
    return {
      question: `A tiny crystal has only ${n} atoms in a row. Each has an arrow of ${f} for scattering a neutron without a change, and an arrow of ${num(g)} for flipping its spin. In the direction of the counter the path by each atom is ${step ? "half a wavelength" : "a whole wavelength"} longer than by its neighbor. The counter clicks for every neutron, flipped or not. How large is the chance of a click, in the same units?`,
      right: { value: right, why: `Unchanged: one end, and the arrows ${step ? `alternate, so ${n % 2 ? `one of them is left, ${f}` : "they cancel"}` : `all agree, ${n} × ${f} = ${n * f}`}. Squared ${num(plain ** 2)}. Flipped: ${n} ends with ${num(g)}² = ${num(tidy(g * g))} each. Together ${num(right)}.` },
      wrong: [
        { value: step ? tidy(n * g * g + (n * f) ** 2) : plain ** 2, why: step ? "You let all arrows agree. Half a wavelength more turns every second one around." : "You left out the flipped ones. The counter clicks for them as well.", mistake: step ? "turns-and-waves" : "some-left-out", work: [step ? `(${n} × ${f})² + ${n} × ${num(tidy(g * g))} = ${num(tidy(n * g * g + (n * f) ** 2))}` : `(${n} × ${f})² = ${num(plain ** 2)}`] },
        { value: tidy(n * f * f + n * g * g), why: "You squared every arrow by itself. For the unchanged neutrons nothing tells the atoms apart, so their arrows add first.", mistake: "squared-too-soon", work: [`${n} × ${f * f} + ${n} × ${num(tidy(g * g))} = ${num(tidy(n * f * f + n * g * g))}`] },
        { value: tidy((step ? (n % 2) * (f + g) : n * (f + g)) ** 2), why: "You added the arrows with and without a flip. A turned atom is another end, so they never add.", mistake: "added-too-soon", work: [`${f} + ${num(g)} = ${num(tidy(f + g))} for each atom`] },
      ].filter((w) => w.value > 0),
      typed: { unit: "", hint: `Follow the recipe. There are ${n + 1} different ends: nothing flipped, or one of the ${n} atoms flipped.` },
      solution: [`The ends: nothing flipped, or just one of the ${n} atoms flipped. That is 1 + ${n} = ${n + 1} ends.`, `Nothing flipped: ${n} ways lead to it. ${step ? `Each arrow points against the one before: ${n % 2 ? `all but one cancel, and ${f} is left` : "they cancel in pairs, and nothing is left"}.` : `They all agree: ${n} × ${f} = ${n * f}.`} Squared: ${num(plain ** 2)}.`, `One atom flipped: only one way each. ${num(g)}² = ${num(tidy(g * g))}, and that ${n} times: ${num(tidy(n * g * g))}.`, `Different ends, so add the chances: ${num(plain ** 2)} + ${num(tidy(n * g * g))} = ${num(right)}.`],
      sense: step ? (n % 2 ? "However many atoms the row has, here the unchanged ones bring no more than a single atom would." : "In this direction the unchanged ones cancel, and only the glow is left.") : "In the beam the glow is only a small addition.",
      proof: () => { const ends: Arrow[][] = [Array.from({ length: n }, (_, i) => arrow(f, i * step)), ...Array.from({ length: n }, (_, i) => [arrow(g, i * step)])]; return ends.reduce((s, list) => s + chance(plusArrow(list)), 0); },
    };
  }
  if (kind === 2) {
    const n = r.pick([20, 50, 100, 200, 500, 1000, 2000, 5000]), wave = r.pick([0.1, 0.12, 0.15, 0.2, 0.25, 0.3]), space = r.pick([0.2, 0.25, 0.3, 0.4, 0.5]), angle = wave / (n * space), degrees = angle / RAD;
    if (angle > 0.09) return null;
    return {
      question: `${num(n)} atoms sit in a row, ${space} nm apart. Neutrons with waves of ${wave} nm come at right angles to the row. Straight ahead all paths are equally long, and there is a strong beam. At a small angle θ the path by each atom is longer by ${space} nm × θ than by its neighbor, with θ in radians. At what angle beside the beam is the sum of all arrows zero for the first time, in degrees?`,
      right: { value: degrees, why: `The ring closes when the ${num(n)} arrows have made one full turn, so when the paths of the first and the last differ by about one wave: ${num(n)} × ${space} × θ = ${wave}. That gives θ = ${num(angle)} radians, or ${num(degrees)}°.` },
      wrong: [
        { value: wave / space / RAD, why: `That is where each path is a whole wave longer than the next. There the arrows all agree again, and it is another beam.`, mistake: "turns-and-waves", work: [`${wave} / ${space} = ${num(wave / space)} radians`] },
        { value: angle, why: "That is in radians. One radian is 57.3 degrees.", mistake: "stopped-early", work: [`${wave} / (${num(n)} × ${space}) = ${num(angle)}`] },
        { value: degrees / 2, why: "Then the row has turned only half around. It is bent into half a ring, and its sum is not zero yet.", mistake: "turns-and-waves", work: [`half a wave over the whole row: ${num(degrees / 2)}°`] },
      ],
      typed: { unit: "°", hint: "By how much must each arrow be turned, so that all of them together make one full turn?" },
      solution: [`${num(n)} arrows close into a ring when each is turned by 1/${num(n)} of a full turn.`, `So each path must be longer than its neighbor's by 1/${num(n)} of a wavelength, ${mid(wave / n)} nm.`, `${space} × θ = ${mid(wave / n)}, so θ = ${mid(angle)} radians.`, `Times 57.3 that is ${num(degrees)}°.`],
      sense: `With ten times as many atoms the beam would be ten times narrower. A crystal you can hold has millions of atoms in a row.`,
      // Seen from the middle arrow the sum has only one part. Tilt a little more each time until that part changes its sign.
      proof: () => { const sum = (t: number) => { let s = 0; for (let i = 0; i < n; i++) s += Math.cos(((i - (n - 1) / 2) * TURN * space * t) / wave); return s; }; let t = 1e-6; while (sum(t * 1.4) > 0) t *= 1.4; return solve(sum, t, t * 1.4) / RAD; },
    };
  }
  const pairs = r.pick([3, 4, 5, 6, 10, 20, 25, 50]), [u, v] = r.pick([[5, 3], [4, 3], [3, 2], [5, 4], [3, 1], [4, 1], [5, 2], [2, 1], [6, 4]] as const), step = r.chance(0.65) ? 180 : 0, right = step ? (pairs * (u - v)) ** 2 : (pairs * (u + v)) ** 2;
  return {
    question: `In a row of ${2 * pairs} atoms two kinds take turns: A, B, A, B and so on. The arrow for scattering a neutron without a change is ${u} for A and ${v} for B. In the direction of the counter each path is ${step ? "half a wavelength" : "a whole wavelength"} longer than the one before. Nothing records which atom it was. How large is the chance, in the same units?`,
    right: { value: right, why: step ? `Neighbors point opposite ways, so each pair leaves ${u} − ${v} = ${u - v}. ${pairs} pairs give ${pairs * (u - v)}, and squared ${num(right)}.` : `All arrows agree. Each pair gives ${u} + ${v} = ${u + v}, ${pairs} pairs ${pairs * (u + v)}, and squared ${num(right)}.` },
    wrong: [
      { value: pairs * (u * u + v * v), why: "You squared each atom by itself. That the atoms are of two kinds does not tell which one of them was hit.", mistake: "squared-too-soon", work: [`${pairs} × (${u * u} + ${v * v}) = ${num(pairs * (u * u + v * v))}`] },
      { value: step ? (pairs * (u + v)) ** 2 : (pairs * (u - v)) ** 2, why: step ? "You let them all agree. Half a wavelength more turns every second arrow around." : "You let neighbors work against each other. A whole wavelength more brings the arrow back to where it stood.", mistake: "turns-and-waves", work: [`(${pairs} × ${step ? u + v : u - v})² = ${num(step ? (pairs * (u + v)) ** 2 : (pairs * (u - v)) ** 2)}`] },
      { value: pairs * (step ? u - v : u + v) ** 2, why: "You squared each pair and then added. The pairs are in step with each other, and nothing tells them apart either.", mistake: "squared-too-soon", work: [`${pairs} × ${step ? u - v : u + v}² = ${num(pairs * (step ? u - v : u + v) ** 2)}`] },
    ],
    typed: { unit: "", hint: "Take two neighbors together first. What does such a pair leave? Then ask how the pairs stand to each other." },
    solution: [`Each arrow is turned by ${step ? "half a turn" : "a full turn"} against the one before.`, step ? `So two neighbors work against each other. A pair leaves ${u} − ${v} = ${u - v}.` : `So all point the same way. A pair gives ${u} + ${v} = ${u + v}.`, `From pair to pair it is ${step ? "one whole wavelength" : "two whole wavelengths"}, so the ${pairs} pairs agree: ${pairs} × ${step ? u - v : u + v} = ${pairs * (step ? u - v : u + v)}.`, `Square last: ${pairs * (step ? u - v : u + v)}² = ${num(right)}.`],
    sense: step ? "If both kinds had equal arrows, nothing would arrive here. A weak extra beam like this one tells that two kinds take turns." : "This is an ordinary beam. It does not show that there are two kinds.",
    proof: () => chance(plusArrow(Array.from({ length: 2 * pairs }, (_, i) => arrow(i % 2 ? v : u, i * step)))),
  };
};

// ---------- Two that nobody can tell apart ----------

/** What a counter gets when two things collide and either of them may land in it. sign: +1 adds, −1 subtracts, 0 strangers. */
const collide = (f1: number, f2: number, sign: 1 | -1 | 0, apart = 0) => (sign === 0 ? chance(arrow(f1, 20)) + chance(arrow(f2, 20 + apart)) : chance(plusArrow([arrow(f1, 20), arrow(f2, 20 + apart + (sign < 0 ? 180 : 0))])));
/** sin² of half the angle for the smaller turn. The other one has the rest up to 1. */
const TURNS = [[60, 0.25], [70, 0.329], [80, 0.413], [50, 0.179]] as const;
const HALVES = ["electrons", "protons", "neutrons"] as const;

const twins = (r: Random, level: Level): Made | null => {
  if (level === 1) {
    const kind = r.int(0, 2);
    if (kind === 0) {
      const c = r.pick([6, 8, 10, 12, 15, 20, 24, 30, 35, 40, 50, 60, 75, 80, 100, 120, 150, 200]), back = r.chance(0.4), given = back ? 2 * c : c, right = back ? c : 2 * c, time = r.pick(["a minute", "an hour"]);
      return {
        question: back
          ? `Two beams of helium nuclei, all of the same kind, meet head-on. A counter at 90° to their line clicks ${given} times ${time}. Now one of the beams is replaced by another kind of nucleus, with the same push and the same strength of the beam. The counter clicks for both kinds. How often does it click now?`
          : `Beams of two different kinds of nuclei meet head-on. A counter at 90° to their line clicks for both kinds, ${given} times ${time}. Now both beams are ordinary helium nuclei, with the same push between them and beams just as strong. How often does it click now?`,
        right: { value: right, why: back ? `For strangers square first: 2 |f|². For helium twins it was 4 |f|², so now it is half: ${right}.` : `For strangers it is 2 |f|². Helium twins add their arrows first, 2 f, and squared that is 4 |f|². So twice as many: ${right}.` },
        wrong: [
          { value: given, why: "The push is the same, that is true. But whether the two ends can be told apart has changed.", mistake: "only-the-push", work: ["same push, same count"] },
          { value: back ? 2 * given : 4 * c, why: back ? "It goes the other way. Twins that add give more at 90°, strangers give less." : `4 |f|² is to be compared with 2 |f|², not with 1 |f|². Two different kinds have two ways as well.`, mistake: back ? "wrong-family" : "some-left-out", work: [back ? `2 × ${given} = ${2 * given}` : `4 × ${c} = ${4 * c}`] },
          { value: back ? c / 2 : c / 2, why: back ? "That is only one of the two kinds. The counter clicks for both of them." : "Half would be right for an ordinary beam of electrons. Helium nuclei have no spin, and their arrows add.", mistake: back ? "some-left-out" : "wrong-family", work: [`${num(c / 2)} ${time}`] },
        ],
        typed: { unit: time, hint: "At 90° both ways have the same arrow f. For which pair do you add before squaring, and for which one after?" },
        solution: ["At 90° there are two ways to a click, and both have the same arrow f.", "Different kinds: one could check which one is in the counter. So square first: |f|² + |f|² = 2 |f|².", "Two helium nuclei: nobody can say which it is. So add first: f + f = 2 f, and squared 4 |f|².", `${back ? "From twins to strangers it is half" : "From strangers to twins it is twice as many"}: ${right} ${time}.`],
        sense: "James Chadwick measured it in 1930. No picture of little charged balls gives a factor of two.",
        proof: () => (given * collide(1, 1, back ? 0 : 1)) / collide(1, 1, back ? 1 : 0),
      };
    }
    if (kind === 1) {
      const angle = r.pick([10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80]), [left, other] = r.pick([["A helium nucleus", "a neon nucleus"], ["An electron", "another electron"], ["A proton", "another proton"], ["A carbon nucleus", "an oxygen nucleus"]] as const), right = r.chance(0.7) ? 180 - angle : angle;
      return {
        question: `${left} comes from the left, ${other} from the right, with equal and opposite momentum, and they push each other aside. A counter stands ${angle}° away from the line on which the one from the left flies on. By how many degrees must the one from the ${right === angle ? "left" : "right"} be turned to land in the counter?`,
        right: { value: right, why: right === angle ? `The angle of the counter is counted from its own line of flight. So it is just ${angle}°.` : `It flies the other way, at 180° to that line. So it has to turn by 180° − ${angle}° = ${right}°.` },
        wrong: [
          { value: 180 - right, why: right === angle ? "That is the turn for the one that comes from the other side." : "That is the turn for the one from the left. This one flies in the opposite direction, so it has to turn much farther.", mistake: "wrong-end-first", work: [`${180 - right}°`] },
          { value: right === angle ? 90 - angle : 180 + angle, why: right === angle ? "The angle is counted from the line of flight, not from the direction across it." : "The turn away from a line is never more than 180°. Go around the other side, and it is less.", mistake: "wrong-end-first", work: [right === angle ? `90° − ${angle}° = ${90 - angle}°` : `180° + ${angle}° = ${180 + angle}°`] },
        ],
        typed: { unit: "°", hint: "Point along the flight of this very particle. Then turn your finger toward the counter." },
        solution: [`The counter stands at ${angle}°, counted from the direction in which the one from the left flies.`, right === angle ? "That one has to turn by just this angle." : `The one from the right flies the opposite way, at 180°.`, right === angle ? `So its turn is ${angle}°, and its arrow is f(${angle}°).` : `From 180° to ${angle}° it is ${right}°, and its arrow is f(${right}°).`],
        sense: "The two turns always add up to 180°. Only at 90° are they equal.",
        proof: () => { const flight = right === angle ? [1, 0] : [-1, 0], to = [Math.cos(angle * RAD), Math.sin(angle * RAD)]; return Math.acos(flight[0] * to[0] + flight[1] * to[1]) / RAD; },
      };
    }
    const [f1, f2] = r.pick([[2, 1], [3, 1], [4, 1], [5, 1], [3, 2], [4, 2], [5, 2], [4, 3], [5, 3], [6, 1]] as const), [who, sign] = r.pick([["two different kinds of nuclei", 0], ["two ordinary helium nuclei", 1], ["two electrons with the same spin", -1], ["two protons with the same spin", -1], ["two neutrons with the same spin", -1]] as const), right = collide(f1, f2, sign);
    return {
      question: `${capital(who)} collide head-on. For a certain counter the arrow for the smaller turn is ${f1} long, and the one for the sharper turn ${f2}, and before anything else is done both point the same way. How large is the chance that the counter clicks, for either of them, in the same units?`,
      right: { value: round(right, 8), why: sign === 0 ? `They can be told apart, so square first: ${f1}² + ${f2}² = ${num(right)}.` : `Nobody can tell which one is in the counter, so ${sign > 0 ? `add first: (${f1} + ${f2})²` : `subtract first: (${f1} − ${f2})²`} = ${num(round(right, 8))}.` },
      wrong: [
        { value: sign === 0 ? (f1 + f2) ** 2 : f1 * f1 + f2 * f2, why: sign === 0 ? "You added the arrows. But the two kinds differ, and one could check which one is in the counter." : "You squared first. That is for two that can be told apart, and here nothing marks them.", mistake: sign === 0 ? "added-too-soon" : "squared-too-soon", work: [sign === 0 ? `(${f1} + ${f2})² = ${(f1 + f2) ** 2}` : `${f1}² + ${f2}² = ${f1 * f1 + f2 * f2}`] },
        { value: sign === 1 ? (f1 - f2) ** 2 : sign === -1 ? (f1 + f2) ** 2 : (f1 - f2) ** 2, why: sign === 0 ? "You subtracted, as for electrons with the same spin. These two are different, so nothing is subtracted." : `You took the wrong sign. ${sign > 0 ? "Helium nuclei have no spin, and they add." : `${capital(who.split(" ")[1])} have spin one half, and they subtract.`}`, mistake: sign === 0 ? "added-too-soon" : "wrong-family", work: [`(${f1} ${sign === -1 ? "+" : "−"} ${f2})² = ${sign === -1 ? (f1 + f2) ** 2 : (f1 - f2) ** 2}`] },
        { value: f1 * f1, why: "That is only one of the two ways. The other one of the pair may land in the counter too.", mistake: "some-left-out", work: [`${f1}² = ${f1 * f1}`] },
      ],
      typed: { unit: "", hint: "First ask: could anyone tell afterwards which of the two is in the counter? If not, which sign belongs to this kind?" },
      solution: ["There are two ways to a click: the one or the other of the pair lands in the counter.", sign === 0 ? "They are of different kinds, so these are two different ends. Square first, then add." : `They are alike in everything, so it is one and the same end. ${sign > 0 ? "Helium nuclei add their arrows." : `${capital(who.split(" ")[1])} subtract their arrows.`}`, sign === 0 ? `${f1}² + ${f2}² = ${f1 * f1} + ${f2 * f2} = ${num(right)}.` : `${f1} ${sign > 0 ? "+" : "−"} ${f2} = ${sign > 0 ? f1 + f2 : f1 - f2}, and squared ${num(round(right, 8))}.`],
      sense: `Strangers give ${f1 * f1 + f2 * f2}, twins that add ${(f1 + f2) ** 2} and twins that subtract ${(f1 - f2) ** 2}. The last two have the first one as their average.`,
      proof: () => (sign === 0 ? f1 * f1 + f2 * f2 : f1 * f1 + f2 * f2 + sign * 2 * f1 * f2),
    };
  }
  if (level === 2) {
    const kind = r.int(0, 2);
    if (kind === 0) {
      const what = r.pick(HALVES), c = r.pick([10, 12, 16, 20, 24, 28, 30, 36, 40, 50, 60, 80, 100, 120, 160, 200]), beams = r.pick(["mixed", "mixed", "opposite", "helium"] as const), right = beams === "mixed" ? c / 2 : beams === "opposite" ? c : 2 * c;
      return {
        question: `If ${beams === "helium" ? "two helium nuclei" : `all ${what}`} were as different from each other as two kinds of atoms, a counter at 90° would get ${c} clicks a minute when two beams meet head-on. ${beams === "mixed" ? `How many does it get for real ${what} in ordinary beams, whose spins point up and down at random?` : beams === "opposite" ? `In a real experiment all the ${what} from the left have spin up and all from the right spin down, and no spin changes. How many clicks does it get?` : "How many does it get for real helium nuclei, which have no spin?"}`,
        right: { value: right, why: beams === "mixed" ? `Half of the pairs have equal spins and give nothing at 90°. The other half can be told apart and give half of ${c}, so ${right}.` : beams === "opposite" ? `The spin tells the two apart, always. So they count as strangers: ${c}.` : `Nobody can tell them apart, and their arrows add: 4 |f|² in place of 2 |f|². That is ${right}.` },
        wrong: [
          beams === "opposite" ? { value: c / 2, why: "That is for spins that point both ways at random. Here every pair is one up and one down.", mistake: "forgot-mixture", work: [`${c} / 2 = ${c / 2}`] } : { value: c, why: beams === "mixed" ? "You treated all pairs as strangers. Half of them have equal spins, and those are twins." : "The push alone does not decide. Two helium nuclei cannot be told apart.", mistake: beams === "mixed" ? "forgot-mixture" : "only-the-push", work: [`all pairs count: ${c}`] },
          { value: beams === "helium" ? c / 2 : 2 * c, why: beams === "helium" ? "That is what an ordinary beam of electrons would give. Helium nuclei add." : `You added the arrows, as for helium nuclei. ${capital(what)} with equal spins subtract, and with opposite spins they can be told apart.`, mistake: "wrong-family", work: [beams === "helium" ? `${c} / 2 = ${c / 2}` : `2 × ${c} = ${2 * c}`] },
          { value: c / 4, why: beams === "mixed" ? "You counted only one of the two kinds of unequal pairs. Up with down and down with up both give clicks." : "No kind of pair gives so few here. Go through them one by one.", mistake: "some-left-out", work: [`${c} / 4 = ${c / 4}`] },
        ],
        typed: { unit: "a minute", hint: "Which kinds of pairs meet here, and how often each? What does each kind give at 90°?" },
        solution: beams === "mixed"
          ? ["Four kinds of pairs meet equally often: up and up, down and down, up and down, down and up.", `Equal spins: nothing tells them apart, and the arrows subtract. At 90° that is f − f, nothing.`, `Opposite spins: the spin tells them apart, so they count as strangers and would give ${c} if all pairs were like that.`, `They are half of all pairs: ${c} / 2 = ${right}.`]
          : beams === "opposite"
            ? ["Every pair is one with spin up and one with spin down.", "The spins do not change. So “up in the counter” and “down in the counter” are two different ends.", `Square first, then add: 2 |f|², just as for strangers. So ${c} clicks.`]
            : ["The two nuclei are alike in everything, and they have no spin that could mark them.", "So the two ways lead to the same end, and for helium the arrows add: f + f = 2 f.", `Squared that is 4 |f|², twice the ${c} of strangers: ${right}.`],
        sense: `At 90° twins that add give ${2 * c}, strangers ${c}, an unsorted beam with spin one half ${c / 2}, and equal spins one half none at all.`,
        proof: () => { const one = c / collide(1, 1, 0), spins = ([[1, 1], [1, -1], [-1, 1], [-1, -1]] as const).filter(([p, q]) => (beams === "mixed" ? true : p === 1 && q === -1)); return beams === "helium" ? one * collide(1, 1, 1) : (one * spins.map(([p, q]) => collide(1, 1, p === q ? -1 : 0)).reduce((x, y) => x + y, 0)) / spins.length; },
      };
    }
    const [angle, s] = r.pick(TURNS), k = r.pick([1, 2, 5, 10]), f1 = 1 / s, f2 = 1 / (1 - s), [who, sign] = r.pick([["two different nuclei", 0], ["two ordinary helium nuclei", 1], ["two electrons with equal spins", -1], ["two protons with equal spins", -1]] as const), opposite = sign !== 0 && r.chance(0.4), right = k * collide(f1, f2, sign, opposite ? 180 : 0), plus = sign * (opposite ? -1 : 1), units = k === 1 ? "in units where an arrow of 1 gives a chance of 1" : `when an arrow of 1 gives ${k} clicks an hour`;
    return {
      question: `${capital(who)} push each other aside. The arrow for a turn by θ is 1/sin²(θ/2) long. A counter stands at ${angle}°. sin² of ${angle / 2}° is ${s}, and sin² of ${(180 - angle) / 2}° is ${num(tidy(1 - s))}. ${opposite ? "The particles are slow, and the push has turned the two arrows so that they point opposite ways." : "The particles are fast, and the two arrows point the same way."} The counter clicks for either of the two. What does it show, ${units}?`,
      right: { value: right, why: `The arrows are ${mid(f1)} and ${mid(f2)} long. ${sign === 0 ? "Different kinds: square first and add" : `${sign > 0 ? "Helium adds" : `${capital(who.split(" ")[1])} subtract`}${opposite ? ", and the arrows are opposite, which turns that around" : ""}: (${mid(f1)} ${plus > 0 ? "+" : "−"} ${mid(f2)})²`}. That gives ${num(right / k)}${k === 1 ? "" : `, times ${k} is ${num(right)}`}.` },
      wrong: [
        { value: k * (sign === 0 ? (f1 + f2) ** 2 : f1 * f1 + f2 * f2), why: sign === 0 ? "You added the arrows. Two different nuclei can be told apart, so square each one first." : "You squared first. Nothing tells these two apart, so put the arrows together before you square.", mistake: sign === 0 ? "added-too-soon" : "squared-too-soon", work: [sign === 0 ? `(${mid(f1)} + ${mid(f2)})² = ${num((f1 + f2) ** 2)}` : `${mid(f1)}² + ${mid(f2)}² = ${num(f1 * f1 + f2 * f2)}`] },
        ...(sign === 0 ? [] : [{ value: k * (plus > 0 ? f1 - f2 : f1 + f2) ** 2, why: opposite ? "Two things turn an arrow around here: the kind of particle and the push. You took only one of them." : `You took the sign of the other family. ${sign > 0 ? "Helium nuclei add." : `${capital(who.split(" ")[1])} subtract.`}`, mistake: opposite ? "lost-angle" : "wrong-family", work: [`(${mid(f1)} ${plus > 0 ? "−" : "+"} ${mid(f2)})² = ${num((plus > 0 ? f1 - f2 : f1 + f2) ** 2)}`] }]),
        { value: k * f1 * f1, why: "That is only the one with the smaller turn. The other one may land in the counter too.", mistake: "some-left-out", work: [`${mid(f1)}² = ${num(f1 * f1)}`] },
      ],
      typed: { unit: k === 1 ? "" : "an hour", hint: `One of the two must be turned by ${angle}°, the other by ${180 - angle}°. Find both arrows, then ask whether they can be told apart.` },
      solution: [`One way needs a turn of ${angle}°: 1 / ${s} = ${mid(f1)}.`, `The other way needs 180° − ${angle}° = ${180 - angle}°: 1 / ${num(tidy(1 - s))} = ${mid(f2)}.`, sign === 0 ? "Different kinds are different ends, whichever way the arrows point: square first, then add." : `Nobody can tell them apart. ${sign > 0 ? "Helium nuclei add their arrows" : `${capital(who.split(" ")[1])} with equal spins subtract them`}.${opposite ? ` The arrows point opposite ways, so in the end the lengths are ${plus > 0 ? "added" : "subtracted"}.` : ""}`, sign === 0 ? `${mid(f1)}² + ${mid(f2)}² = ${num(f1 * f1 + f2 * f2)}.` : `(${mid(f1)} ${plus > 0 ? "+" : "−"} ${mid(f2)})² = ${num(right / k)}.`, ...(k === 1 ? [] : [`Times ${k} that is ${num(right)} clicks an hour.`])],
      sense: sign === 0 ? "For strangers it makes no difference how the two arrows stand to each other. For twins it would make all the difference." : `Strangers would give ${num(k * (f1 * f1 + f2 * f2))} here. These twins give ${plus > 0 ? "more" : "less"}.`,
      proof: () => k * (f1 * f1 + f2 * f2 + 2 * plus * f1 * f2),
    };
  }
  const kind = r.int(0, 3);
  if (kind === 0) {
    const [f1, f2] = r.pick([[2, 1], [3, 1], [4, 1], [5, 1], [3, 2], [4, 2], [5, 2], [4, 3], [5, 3], [6, 2], [6, 1]] as const), what = r.pick(HALVES), opposite = r.chance(0.4), s = opposite ? -1 : 1, right = f1 * f1 + f2 * f2 - s * f1 * f2, twin = (f1 - s * f2) ** 2;
    return {
      question: `Two ordinary beams of ${what}, with spins up and down at random, meet head-on. For a counter away from 90° the arrow for the smaller turn is ${f1} long and the one for the sharper turn ${f2}. The two point ${opposite ? "opposite ways" : "the same way"}, before any sign for twins is put in. How large is the chance of a click for one pair, on the average?`,
      right: { value: right, why: `Equal spins: (${f1} ${opposite ? "+" : "−"} ${f2})² = ${twin}. Opposite spins: ${f1}² + ${f2}² = ${f1 * f1 + f2 * f2}. Each kind is half of the pairs: (${twin} + ${f1 * f1 + f2 * f2}) / 2 = ${right}.` },
      wrong: [
        { value: f1 * f1 + f2 * f2, why: "You treated all pairs as strangers. Half of them have equal spins, and those subtract.", mistake: "forgot-mixture", work: [`${f1}² + ${f2}² = ${f1 * f1 + f2 * f2}`] },
        { value: twin, why: "You treated all pairs as twins. Half of them have opposite spins, and the spin tells them apart.", mistake: "forgot-mixture", work: [`(${f1} ${opposite ? "+" : "−"} ${f2})² = ${twin}`] },
        { value: (f1 * f1 + f2 * f2) / 2, why: "At 90° the twins give nothing, and half would be right. Here the two arrows are not equal, so something of them is left.", mistake: "some-left-out", work: [`(${f1 * f1 + f2 * f2} + 0) / 2 = ${num((f1 * f1 + f2 * f2) / 2)}`] },
        { value: ((f1 + s * f2) ** 2 + f1 * f1 + f2 * f2) / 2, why: `You added the arrows of the twins. ${capital(what)} subtract.`, mistake: "wrong-family", work: [`(${(f1 + s * f2) ** 2} + ${f1 * f1 + f2 * f2}) / 2 = ${num(((f1 + s * f2) ** 2 + f1 * f1 + f2 * f2) / 2)}`] },
      ],
      typed: { unit: "", hint: "Sort the pairs into two halves, equal spins and opposite spins. Work out each half by itself, then average." },
      solution: ["Half of the pairs have equal spins. Nobody can tell the two apart, and their arrows subtract.", `${opposite ? `The arrows are opposite, so minus one of them turns it back: ${f1} + ${f2}` : `${f1} − ${f2}`} = ${f1 - s * f2}, and squared ${twin}.`, `The other half have opposite spins, and the spin tells them apart: ${f1}² + ${f2}² = ${f1 * f1 + f2 * f2}.`, `Different starts, so average the chances: (${twin} + ${f1 * f1 + f2 * f2}) / 2 = ${right}.`],
      sense: `It must lie between ${Math.min(twin, f1 * f1 + f2 * f2)} and ${Math.max(twin, f1 * f1 + f2 * f2)}, halfway.`,
      proof: () => [[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([p, q]) => collide(f1, f2, p === q ? -1 : 0, opposite ? 180 : 0)).reduce((x, y) => x + y) / 4,
    };
  }
  if (kind === 1) {
    const what = r.pick(HALVES), up = r.pick([60, 70, 75, 80, 90, 95]), c = r.pick([20, 40, 50, 60, 80, 100, 200, 400]), u = up / 100, equal = u * u + (1 - u) ** 2, right = tidy(c * (1 - equal));
    return {
      question: `In both beams ${up} in 100 of the ${what} have spin up, the others spin down, all mixed at random. If any two of them could be told apart, a counter at 90° would click ${c} times a minute. How often does it really click?`,
      right: { value: right, why: `Only pairs with opposite spins get to 90°. Their share is 2 × ${num(u)} × ${num(tidy(1 - u))} = ${num(tidy(1 - equal))}, and ${num(tidy(1 - equal))} × ${c} = ${num(right)}.` },
      wrong: [
        { value: c / 2, why: "Half would be right if up and down were equally common. Here they are not, so equal spins meet more often.", mistake: "forgot-mixture", work: [`${c} / 2 = ${c / 2}`] },
        { value: tidy(c * equal), why: "You worked out how many pairs have equal spins. Those are the ones that never get to 90°, and the question asks for the rest.", mistake: "stopped-early", work: [`${num(u)}² + ${num(tidy(1 - u))}² = ${num(tidy(equal))}`, `× ${c} = ${num(tidy(c * equal))}`] },
        { value: tidy(c * u * (1 - u)), why: "You counted up from the left with down from the right. Down from the left with up from the right gives clicks as well.", mistake: "some-left-out", work: [`${num(u)} × ${num(tidy(1 - u))} × ${c} = ${num(tidy(c * u * (1 - u)))}`] },
        { value: tidy(c * (1 - u)), why: `That is how many have spin down. What counts is the pair, one of each.`, mistake: "stopped-early", work: [`${num(tidy(1 - u))} × ${c} = ${num(tidy(c * (1 - u)))}`] },
      ],
      typed: { unit: "a minute", hint: "Which pairs give clicks at 90°? How often does such a pair meet, with these shares?" },
      solution: ["Equal spins subtract, and at 90° nothing is left of them. Only opposite spins give clicks, and they count as strangers.", `Up from the left and down from the right: ${num(u)} × ${num(tidy(1 - u))} = ${num(tidy(u * (1 - u)))} of the pairs.`, `Down from the left and up from the right: just as many. Together ${num(tidy(1 - equal))}.`, `${num(tidy(1 - equal))} × ${c} = ${num(right)} clicks a minute.`],
      sense: `With all spins up it would be none, and with spins half and half ${c / 2}. So a counter at 90° measures how well a beam is sorted.`,
      proof: () => { let sum = 0; for (let i = 0; i < 100; i++) for (let j = 0; j < 100; j++) sum += collide(1, 1, i < up === j < up ? -1 : 0); return (c * sum) / 10000 / collide(1, 1, 0); },
    };
  }
  if (kind === 2) {
    const share = r.pick([10, 20, 25, 30, 40, 50, 60, 70, 75, 80, 90]), c = r.pick([20, 40, 60, 80, 100, 120, 200]), q = share / 100, right = tidy(c * (1 + q)), [other, why] = r.pick([["helium-3, which has the same charge and differs in the nucleus", "helium-3"], ["another kind of nucleus that is pushed in just the same way", "the other kind"]] as const);
    return {
      question: `A beam of pure ordinary helium nuclei meets a second beam in which ${share} in 100 are ordinary helium too. The rest is ${other}. If all pairs were strangers, a counter at 90° would click ${c} times a minute. How often does it click? (Take the push and the speeds as equal for all pairs.)`,
      right: { value: right, why: `${share} in 100 pairs are twins and give 2 × ${c}. The others are strangers and give ${c}. On the average ${num(q)} × ${2 * c} + ${num(tidy(1 - q))} × ${c} = ${num(right)}.` },
      wrong: [
        { value: c, why: "You treated all pairs alike, as strangers. Those of two ordinary helium nuclei cannot be told apart.", mistake: "only-the-push", work: ["the same push for all"] },
        { value: 2 * c, why: `You treated all pairs as twins. But a pair with ${why} can be told apart.`, mistake: "added-too-soon", work: [`2 × ${c} = ${2 * c}`] },
        { value: tidy(2 * q * c), why: "Those are the clicks from the twins alone. The strangers give clicks too.", mistake: "some-left-out", work: [`${num(q)} × ${2 * c} = ${num(tidy(2 * q * c))}`] },
        { value: tidy(c * (1 - q)), why: "You let the twins cancel at 90°, as electrons with equal spins do. Helium nuclei add.", mistake: "wrong-family", work: [`${num(tidy(1 - q))} × ${c} = ${num(tidy(c * (1 - q)))}`] },
      ],
      typed: { unit: "a minute", hint: "Which two kinds of pairs meet here, and how often? What does each kind give at 90°?" },
      solution: ["Two kinds of pairs meet, twins and strangers.", `Two ordinary helium nuclei: ${share} in 100 pairs. Their arrows add, 4 |f|², twice as many as for strangers: ${2 * c}.`, `Ordinary helium and ${why}: ${100 - share} in 100 pairs. They can be told apart, so ${c}.`, `A pair is either the one or the other from the start, so average the counts: ${num(q)} × ${2 * c} + ${num(tidy(1 - q))} × ${c} = ${num(right)}.`],
      sense: `It must lie between ${c} and ${2 * c}. The purer the second beam, the nearer to ${2 * c}.`,
      proof: () => { let sum = 0; for (let i = 0; i < 100; i++) sum += collide(1, 1, i < share ? 1 : 0); return (c * sum) / 100 / collide(1, 1, 0); },
    };
  }
  const share = r.pick([10, 20, 25, 30, 40, 50, 60, 70, 75, 80, 90]), c = r.pick([20, 40, 60, 80, 100, 120, 200]), q = share / 100, helium = r.chance(0.5), what = helium ? "ordinary helium nuclei" : `${r.pick(HALVES)} with equal spins`, right = tidy(helium ? c * (2 - q) : c * q);
  return {
    question: `Two beams of ${what} meet head-on, with a counter at 90°. You shine light on them to follow each one on its way. In ${share} of 100 collisions the scattered light really tells which one came from where. In the others it tells nothing. Two kinds that differ would give ${c} clicks a minute. How many are there here?`,
    right: { value: right, why: `Where the light tells them apart they count as strangers, ${c}. Where it does not, they are twins and give ${helium ? `2 × ${c}` : "nothing"}. ${num(q)} × ${c} + ${num(tidy(1 - q))} × ${helium ? 2 * c : 0} = ${num(right)}.` },
    wrong: [
      { value: helium ? 2 * c : c, why: helium ? "You left the light out. Where it carries a record, the two ends can be told apart." : "You took all collisions as followed. In the others nothing tells the two apart, and their arrows cancel.", mistake: helium ? "looked-or-not" : "some-left-out", work: [helium ? `4 |f|² for all: ${2 * c}` : `2 |f|² for all: ${c}`] },
      { value: helium ? c : tidy((c * q) / 2), why: helium ? "You took all collisions as followed. In the others the light gives nothing away, and the arrows add." : "You counted only one of the two that may land in the counter. For a pair that was followed both ways count.", mistake: helium ? "blamed-the-hit" : "some-left-out", work: [helium ? `2 |f|² for all: ${c}` : `|f|² for each, ${num(q)} × ${c} / 2 = ${num(tidy((c * q) / 2))}`] },
      { value: tidy(helium ? c * (1 + q) : c * (2 - q)), why: helium ? "You exchanged the two groups. The ones that are followed are the strangers, and they give less." : "You let the unfollowed ones add, as helium nuclei do. With equal spins one half they subtract.", mistake: helium ? "added-too-soon" : "wrong-family", work: [`${num(tidy(helium ? c * (1 + q) : c * (2 - q)))} a minute`] },
    ],
    typed: { unit: "a minute", hint: "Make two groups, followed and not followed. Which rule holds for each?" },
    solution: [`Followed, ${share} in 100: the light carries a record, so the two ends differ. Square first: 2 |f|², that is ${c}.`, `Not followed, ${100 - share} in 100: nothing tells them apart. ${helium ? `The arrows add, 4 |f|², that is ${2 * c}.` : "The arrows subtract, f − f, and nothing arrives."}`, `On the average ${num(q)} × ${c} + ${num(tidy(1 - q))} × ${helium ? 2 * c : 0} = ${num(right)}.`],
    sense: helium ? `So the more closely you follow them, the fewer clicks there are at 90°, down to ${c}.` : `So the light makes clicks appear where there were none before. At the most it is ${c}.`,
    proof: () => { let sum = 0; for (let i = 0; i < 100; i++) sum += collide(1, 1, i < share ? 0 : helium ? 1 : -1); return (c * sum) / 100 / collide(1, 1, 0); },
  };
};

// ---------- Same end or different ends? ----------

const ends: Record<Level, (Case | ((r: Random) => Case))[]> = {
  1: [
    (r) => {
      const [thing, first, second] = r.pick([["An electron", "through one of two holes", "the holes"], ["A photon", "by way of one of two mirrors", "the mirrors"], ["A neutron", "off one of two equal atoms", "the atoms"], ["A helium atom", "through one of two slits", "the slits"]] as const);
      return {
        question: `${thing} can reach a counter ${first}. Nothing at ${second} or anywhere else is changed by it. How do you find the chance of a click?`,
        right: ["Add the two arrows, then square", "Both ways lead to one and the same end, and nothing in the world tells them apart."],
        wrong: [
          ["Square the two arrows, then add", "That is for ways that can be told apart. Here nothing is left behind that could tell.", "squared-too-soon"],
          ["Multiply the two arrows, then square", "Multiplying belongs to steps that follow each other. Here it is one way or the other.", "plus-for-times"],
        ],
        solution: ["Describe the end: the counter has clicked, and everything else is as before.", "Two ways lead to just this end. It is an “or”, so the arrows add.", "Nothing tells the ways apart, so the squaring comes last."],
        sense: "That is why there are stripes: the two arrows can help or cancel each other.",
        because: "Close one of the two ways, and at some places the count goes up. Only arrows that were added before squaring can do that.",
      };
    },
    (r) => {
      const [thing, trace, short] = r.pick([["An electron", "a loose molecule that always begins to spin when an electron flies past", "the molecule spins"], ["A helium atom", "a thin film that loses one of its atoms when something flies through", "the film has lost an atom"], ["A neutron", "a nucleus whose spin always turns over when a neutron passes", "the spin has turned over"], ["A photon", "a tiny mirror that swings a little after each push", "the mirror swings"]] as const), note = r.pick(["Nobody ever looks at it", "Nobody in the laboratory knows about it", "It would take weeks to check it, and nobody does"]);
      return {
        question: `${thing} can reach a screen through hole 1 or hole 2. At hole 1 there is ${trace}. ${note}. Do the arrows of the two ways add before squaring?`,
        right: ["No, for the two ways end in different worlds", `By hole 1, ${short} afterwards. By hole 2 it is as before. That difference is enough.`],
        wrong: [
          ["Yes, because nobody knows which hole it was", "It does not go by what people know. The trace is there, and a trace is enough.", "looked-or-not"],
          ["Yes, because both ways lead to the same place on the screen", "The place is the same, but the end is more than the place. Everything else belongs to it too, and there the two differ.", "added-too-soon"],
        ],
        solution: ["Describe both ends completely, with everything that was touched.", `Way 1: it is on the screen, and ${short}. Way 2: it is on the screen, and nothing else has changed.`, "These are two different ends. So square each arrow by itself, and add the chances."],
        sense: "The stripes on the screen are gone, and they would come back at once if you took the thing at hole 1 away.",
        because: "Afterwards one could sort the marks on the screen into two piles, those with a trace and those without. Each pile shows only the plain hill behind one hole, and two hills on top of each other make no stripes.",
      };
    },
    (r) => {
      const [first, second, claim] = r.pick([["photons", "heavy atoms", "the particle is heavy"], ["neutrons", "electrons", "the particle has a charge"], ["light", "molecules of 60 carbon atoms", "it is light or matter"], ["slow neutrons", "fast ones", "the particle is fast"]] as const);
      return {
        question: `An experiment with two ways to a counter is done with ${first} and then with ${second}. What decides each time whether arrows are added before squaring, or chances after it?`,
        right: ["Whether the ways can be told apart", "What counts is any trace that is left in the end, whether it is read or not. This one question holds for every kind of particle."],
        wrong: [
          [`Whether ${claim}`, "The rule is the same for all. Such a property matters only if it leads to a trace.", "side-matter"],
          ["Whether anybody is watching the ways", "It goes by traces and not by people.", "looked-or-not"],
        ],
        solution: ["Stripes have been seen with photons, electrons, neutrons, atoms and large molecules.", "So the kind of particle cannot be what decides.", "In every one of these experiments the stripes vanish as soon as something records the way."],
        sense: "Large things rarely show stripes, because air and light hit them all the time, and every hit records something.",
        because: "Take one and the same electron with and without a lamp at the holes. Nothing about the electron is different, and yet the stripes come and go.",
      };
    },
    (r) => {
      const [thing, p, q] = r.pick([["An electron", "on the left half of a screen", "on the right half"], ["A neutron", "in counter A", "in counter B"], ["A photon", "on the upper film", "on the lower film"]] as const);
      return {
        question: `${thing} can end ${p} or ${q}. You know the arrow for each. How do you find the chance that it ends in one or the other?`,
        right: ["Square each arrow, then add the chances", "These are two different ends. Only ways to the same end have arrows that add."],
        wrong: [
          ["Add the two arrows, then square", "Then the two could cancel, and the particle would be in neither place. Different places are different ends.", "added-too-soon"],
          ["Multiply the two arrows, then square", "Multiplying is for two things that both happen. It cannot end in both places.", "plus-for-times"],
        ],
        solution: [`The end ${p} and the end ${q} can be told apart by looking where it is.`, "So each end has a chance of its own, the square of its arrow.", "“One or the other” counts both, so add the two chances."],
        sense: "If you add the chances of all the places where it can end, you must get 1.",
        because: "Put a separate counter at each place. The clicks of the one and the clicks of the other are added like apples.",
      };
    },
    (r) => {
      const n = r.pick([3, 4, 5]);
      return {
        question: `In the recipe there are two kinds of adding: arrows before squaring, and chances after squaring. An electron can reach a spot through ${n} holes, and at that spot the photon from a lamp may be in one of 2 detectors. Which belongs to which?`,
        right: [`The ${n} holes: add arrows. The 2 detectors: add chances`, "The holes are ways to one end. The detectors are different ends, for the photon is somewhere else."],
        wrong: [
          [`The ${n} holes: add chances. The 2 detectors: add arrows`, "It is the other way around. Where the photon is at the end can be told. By which hole the electron came to a given end cannot.", "squared-too-soon"],
          ["Add arrows for both, since nobody looks at the detectors", "It does not matter whether somebody looks. A photon in the one detector is another end than a photon in the other.", "looked-or-not"],
        ],
        solution: ["Describe one end completely: electron at the spot, photon in detector 1.", `To this end lead ${n} ways, one through each hole. Their arrows add.`, "Photon in detector 2 is another end. Do the same for it.", "Square each of the two sums, and add the two chances."],
        sense: "First inside one end, then over the ends. That order is the whole art.",
        because: "The question “where is the photon now?” has an answer that anyone could check. The question “through which hole?” has none, once the end is fully described.",
      };
    },
  ],
  2: [
    (r) => {
      const [mark, detail] = r.pick([["the light also passes a film that turns its polarization by 90°", "the polarization"], ["the mirror also moves a grain of dust", "the grain of dust"], ["an atom in the mirror takes a little of the energy of the photon and keeps it", "the changed atom"], ["the photon arrives a little later by one of the ways, and the counter notes the time", "the time of arrival"]] as const);
      return {
        question: `Light goes to a counter by way of two mirrors, one photon at a time. On one of the ways ${mark}. Nobody uses that. What happens to the bright and dark stripes?`,
        right: ["They vanish, because the two ways now end differently", `${capital(detail)} tells them apart, and it does not matter whether anyone uses that.`],
        wrong: [
          ["They stay, because nobody makes use of the difference", "Whether it is used does not count. It is enough that the world is different at the end.", "looked-or-not"],
          ["They stay, because it is still the same light", "It is the same kind of light. But the ends differ, and only ways to one end can interfere.", "side-matter"],
        ],
        solution: ["Describe the end, with everything in it: the photon in the counter, and also what was left behind.", `Because of ${detail} the two ways do not lead to the same end.`, "So square each arrow first, then add. The result no longer depends on the angle between them, and the stripes are gone."],
        sense: "If you could undo the difference completely, before the end, the stripes would be back.",
        because: "The angle between the arrows changes from place to place. Without adding them it has no effect, so every place gets the same.",
      };
    },
    (r) => {
      const [thing, one, two] = r.pick([["electrons", "spin up", "spin down"], ["neutrons", "spin up", "spin down"], ["protons", "spin up", "spin down"]] as const);
      return {
        question: `Two ${thing} meet, one with ${one} and one with ${two}, and no spin changes on the way. A counter that cannot see spins clicks for either of them. How do the two ways combine?`,
        right: ["Square each arrow, then add, as for two strangers", "The spin tells the two apart, whether or not the counter can see it."],
        wrong: [
          ["Subtract the arrows, then square, since both are of the same kind", "They would be twins only if everything were equal, the spin as well.", "added-too-soon"],
          ["Add the arrows, since the counter cannot tell", "What the counter can see does not matter. A better one could tell, so the ends are different.", "looked-or-not"],
        ],
        solution: ["The ends are “up in the counter, down on the other side” and “down in the counter, up on the other side”.", "The world is different in these two cases. Another detector could check it.", "So they are different ends: |f(θ)|² + |f(180° − θ)|²."],
        sense: "At 90° that gives 2 |f|², while two with equal spins never get there at all.",
        because: "Put a filter for spin up in front of the counter. It lets through just the clicks of one way, so the counter had been getting two separate counts.",
      };
    },
    {
      question: "A neutron that is thrown aside by an atom in a crystal gives that atom a kick. Why does the kick not tell which atom it was, so that there are still sharp beams?",
      right: ["Because the atom is mostly left in the same state", "The atom is held in a small place, so its momentum is blurred by more than the kick. A push much smaller than this blur leaves no mark."],
      wrong: [
        ["Because the kick is too weak for our instruments", "Better instruments would not help. The state of the atom before and after is mostly the very same.", "looked-or-not"],
        ["It does tell, and that is why there can be no beams in a crystal", "There are beams, and strong ones. A kick is a mark only if it changes the state of what was hit.", "blamed-the-hit"],
      ],
      solution: ["Its neighbors hold each atom in a small place, so its momentum is spread widely. That is the uncertainty principle.", "The kick of a slow neutron is smaller than this spread.", "So afterwards the atom is mostly in just the same state as before. The crystal as a whole takes up the push.", "No trace, one end, and the arrows add."],
      sense: "In diamond the blur is about four times as large as the kick. Now and then an atom does start to shake, and such neutrons do not belong to the beams.",
      because: "Put loose atoms of a gas in the place of the crystal. There the kick does change the state of one atom, and the sharp beams are gone.",
    },
    (r) => {
      const [clean, dirty, reason] = r.pick([["carbon-12", "ordinary hydrogen", "The nucleus of carbon-12 has no spin that could be turned, and the one of hydrogen has"], ["oxygen-16", "ordinary hydrogen", "The nucleus of oxygen-16 has no spin that could be turned, and the one of hydrogen has"], ["heavy hydrogen", "ordinary hydrogen", "With ordinary hydrogen it matters very much which way the spin of the nucleus points, and with heavy hydrogen far less"]] as const);
      return {
        question: `In a beam of neutrons a sample with ${dirty} glows evenly in all directions. A sample with ${clean} in its place hardly glows at all and gives clear beams. What is the reason?`,
        right: ["Spins that can be flipped mark their atom, and then no arrows add", `${reason}. Without marks the arrows of all atoms add to sharp beams.`],
        wrong: [
          ["Hydrogen is so light that it is knocked about by the neutrons", "It is light, and heavy hydrogen is not much heavier. But the even glow comes from the spins, not from the weight.", "blamed-the-hit"],
          ["The glow comes from people looking at hydrogen more closely", "Nobody has to look. The glow is there from the first neutron on.", "looked-or-not"],
        ],
        solution: ["An even glow means that chances were added, not arrows. So something marks the atoms.", "The neutron can exchange its spin with a nucleus that has one. Then this nucleus is turned, and it could be found.", `${reason}.`, "Where nothing is marked, all arrows add, and only sharp beams are left."],
        sense: "For the same reason people put heavy hydrogen into large molecules before they study them with neutrons.",
        because: "Line up all spins, those of the neutrons and those of the nuclei. Then nothing can be exchanged, and this glow fades, although not a single atom was replaced.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE);
      return {
        question: `${who} says: "The lamp spoils the stripes because the light kicks the electrons." Which experiment speaks against that?`,
        right: ["With very long waves the stripes come back, though each one is hit", "Such light hits every electron too. But its flash is a large blur that covers both holes. It hits, and it does not tell."],
        wrong: [
          ["With weaker light the stripes come back, because each hit is softer", "Weaker light means fewer photons, not softer ones. An electron that is hit is hit as hard as before.", "blamed-the-hit"],
          ["With nobody in the room the stripes come back", "They do not. The flash leaves its record in the detector or in the wall, with or without people.", "looked-or-not"],
        ],
        solution: ["To test the idea we need hits that give nothing away.", "That is just what long waves do. Every electron scatters a photon, but the flash is larger than the distance between the holes.", "In that case the stripes are there in full. So it is not the hit, it is what the hit gives away."],
        sense: "In the formula it is a = b: a flash is equally likely in both detectors, and both ends contain φ₁ + φ₂.",
        because: "The formula with a and b contains no strength of any kick at all, and it fits the measurements at every color of the lamp.",
      };
    },
  ],
  3: [
    (r) => {
      const [first, second] = r.pick([["Helium-4 against helium-4", "helium-4 against helium-3"], ["Carbon-12 against carbon-12", "carbon-12 against carbon-13"]] as const);
      return {
        question: `${first} and then ${second}: both pairs have the same charges, and we take the same speeds and the same push. At 90° the first pair gives about twice as many clicks. How can that be, when nothing about the push has changed?`,
        right: ["In the first pair both are exactly alike, so the arrows add", "Nobody can say which of the two is in the counter, so the adding comes before the squaring. The other pair differs in its nuclei. That tells the two ends apart, and then the chances add."],
        wrong: [
          ["The nuclei of the first pair attract each other besides", "No extra force is needed. The arrows for each way are the same in both cases. Only the way they are combined differs.", "only-the-push"],
          ["The heavier nucleus flies more slowly and misses the counter", "That would shift things a little. It could not give a factor of just two at 90°.", "side-matter"],
        ],
        solution: ["In both cases there are two ways to a click, and at 90° both have the same arrow f.", "Unlike nuclei: anyone could check which one it was. |f|² + |f|² = 2 |f|².", "Like nuclei without spin: the two ends are one. |f + f|² = 4 |f|².", "So the factor of two comes from the rule of adding alone."],
        sense: "It is the strangest thing in this lesson: that two things cannot be told apart has an effect that a counter can count.",
        because: "At other angles the like pair shows ripples, sometimes above and sometimes below the unlike pair. An extra force would not go up and down like that.",
      };
    },
    (r) => {
      const share = r.pick([5, 10, 20]);
      return {
        question: `All nuclei of a crystal point down, and all neutrons come in pointing up. ${share} in 100 of them swap spins with a nucleus and come out pointing down. In front of the counter you put a filter that lets only neutrons pass that still point up. What does the counter see as you move it around the crystal?`,
        right: ["The same sharp beams, with nearly nothing between them", "All neutrons that pass have left no mark. For them all arrows add, and the glow has been kept out."],
        wrong: [
          ["The same as without the filter, only a little weaker", "What is kept out is not a part of everything. It is just the even glow, and in the beams hardly anything is missing.", "some-left-out"],
          ["No beams any more, because the filter is a way of looking", "Looking at the neutron's spin tells nothing about the atom when no spin was turned.", "looked-or-not"],
        ],
        solution: ["Two groups come out of the crystal: those without a flip, whose arrows add, and those with one, whose chances add.", "The first group makes the beams, the second the even glow.", "The filter keeps out the second group. So the beams stay, and the glow is gone."],
        sense: "Laboratories do just this to find out which part of a pattern belongs to the spins.",
        because: "Turn the filter around, so that only flipped neutrons pass. Then the picture is reversed: an even glow with no beams at all.",
      };
    },
    (r) => {
      const what = r.pick(["You use neutrons with much shorter waves", "You send the neutrons in with ten times the speed"]);
      return {
        question: `A crystal gives sharp beams with slow neutrons. ${what}. Each kick is now larger than the blur in momentum that an atom in the crystal has. What becomes of the interference?`,
        right: ["Most of it is lost, because the kick now leaves a mark", "It changes the state of the atom that was hit. An atom that has started to shake can be told from the others. So each atom becomes an end of its own."],
        wrong: [
          ["Nothing changes, for the arrows always add in a crystal", "They add only as long as nothing marks the atom. A crystal does not guarantee that.", "added-too-soon"],
          ["It gets stronger, because a harder hit gives a longer arrow", "A harder hit does not help the arrows to add. It gives away which atom it was.", "side-matter"],
        ],
        solution: ["Ask what is left behind. A push that is much smaller than the blur leaves the atom in its state.", `With faster neutrons the push is larger than the blur. The atom shakes afterwards, and it did not before.`, "That is a mark, so the ends differ, and the chances add.", "The beams get weak, and more and more neutrons go into the even part."],
        sense: "The beams also get weaker when a crystal is warm. An atom that shakes already is easier to push into another state of shaking.",
        because: "With very fast neutrons a solid scatters just like a gas of loose atoms. Each hit is then an affair between one neutron and one nucleus.",
      };
    },
    {
      question: "The count for an ordinary beam of electrons is ½ |f(θ) − f(180° − θ)|² + ½ (|f(θ)|² + |f(180° − θ)|²). Why are the two halves added as chances and not as arrows?",
      right: ["Because the two kinds of pairs differ from the start", "They differ by their spins, and different starts never interfere. A pair with equal spins is another event than a pair with opposite spins, from beginning to end."],
      wrong: [
        ["Because the counter cannot see the spins", "That it cannot see them does not matter. Even if it could, the halves would be added as chances.", "looked-or-not"],
        ["Because electrons subtract, and a minus sign must not come twice", "The minus sign belongs inside the first half, where the two electrons are twins. It has nothing to do with the halves.", "wrong-family"],
      ],
      solution: ["A beam whose spins point both ways at random is a mixture. Each single pair has either equal or opposite spins.", "Inside one kind of pair there are two ways to a click, and there the rules for arrows apply.", "Between the kinds there is nothing to add as arrows, for they are different beginnings and different ends.", "So one averages, as with two coins that are tossed for each pair."],
      sense: "It is the same with a bag of mixed experiments: one does each by itself and averages the results.",
      because: "You could sort the pairs by their spins beforehand and run them on different days. The counts of the two days add up, and mixing the days changes nothing.",
    },
    (r) => {
      const [things, trace] = r.pick([["two helium nuclei", "a photon that shows which one came from the left"], ["two protons with equal spins", "a photon that shows which one came from the left"], ["two electrons with equal spins", "a flash of light that shows which one came from the left"]] as const), helium = things.includes("helium");
      return {
        question: `Somebody wants to follow ${things} during their collision and scatters light from them: ${trace}. What does the counter at 90° show then?`,
        right: ["As many clicks as for two different particles", "The light now carries a record. So the two ends can be told apart, and the chances add: 2 |f|²."],
        wrong: [
          [helium ? "Still twice as many as for different particles" : "Still nothing at all", "That holds only as long as nothing tells them apart. The scattered light does.", "added-too-soon"],
          ["Nobody can foretell it, because the light has knocked them about", "Beside the push of the two on each other the kick of a photon is tiny. What changes the count is the record that the photon carries.", "blamed-the-hit"],
        ],
        solution: ["Without the light the two ends are one and the same, and the arrows are put together before squaring.", "With the light there is a record of which one came from where.", "So there are two ends, and each one is squared by itself: |f|² + |f|² = 2 |f|²."],
        sense: "It is the lamp at the two holes once more. A record of the way costs the interference.",
        because: "Count the photons too. The photons that belong to the one way arrive elsewhere than those of the other, so there are two separate piles of clicks, and piles add.",
      };
    },
  ],
};

const ideas: Idea[] = [
  {
    id: "steps-and-ways", name: "And then, or else",
    spot: "Something goes through several pieces one after another, or has several ways open: count the ways, put pieces together, or write them with brackets.",
    teach: [
      "Plan a day trip. Two roads lead to the village, and three paths go on from there to the lake. How many trips are there? Take the first road: three. Take the second road: three again. So 2 × 3 = 6. Each trip is one road and then one path. The word “and then” multiplies.",
      "Chances do the same. Say one bus in 2 is on time, and one boat in 5 still has a free seat. Then one trip in 10 works out. Half of a fifth is a tenth. And since a chance is the square of an arrow, the arrows must multiply as well: their lengths multiply, and what each piece turns the arrow is added to the turn before.",
      "Now “or”. You may reach the lake by the first road or by the second. Those are separate trips, and you list them side by side. For arrows that means: work out one arrow for each way, and then add them all.",
      "The brackets are only a ticket, printed from right to left. ⟨x | 5⟩⟨5 | 2⟩⟨2 | s⟩ says: from s to 2, from 2 to 5, from 5 to x. The joints must fit, as with trains: you leave from the station where you arrived.",
    ],
    see: {
      demo: { plot: "patharrows" },
      guess: "With walls and holes everywhere, every path is a way of its own. Here each path in turn adds its arrow. Look at the line “Total so far”. Will it grow evenly from left to right, or mainly in one part?",
      saw: "It grows mainly in the middle, between about −1 and +1. There the paths differ by less than half a wave from the quickest one, and their arrows agree. Farther out the arrows turn faster and faster, and the total only trembles. With shorter waves, at 3, the part that counts shrinks to ±0.41.",
    },
    plan: [
      "Say it in words: first this and then that, or else this or that?",
      "“And then”: multiply the lengths and add the angles.",
      "“Or”: list the ways, one arrow for each, and add them.",
      "To count the ways, multiply the choices at each wall. If some choices do not fit together, count hole by hole.",
      "In a bracket the start stands on the right. Check that the joints fit.",
    ],
    say: {
      ask: "Why do you multiply the arrows along one way but add the arrows of different ways?",
      points: ["Along one way both steps have to happen", "If one in 4 passes the first step and one in 10 of these the second, it is one in 40", "Different ways are alternatives to the same end", "Alternatives can help or cancel each other, so their arrows are laid tip to tail"],
      model: "Along one way both steps have to happen, one after the other. If one electron in 4 gets to the hole and one in 10 of these gets on to the screen, that makes one in 40. So chances multiply, and the arrows with them. Different ways are something else. The electron does not need all of them, each one is a possibility for the same end. These arrows are laid tip to tail, so they can help each other or cancel.",
    },
    step: "Cut each way into pieces",
    before: { lesson: "the-only-mystery", what: "what an amplitude is, and why two open holes make stripes" },
    make: stepsAndWays,
  },
  {
    id: "ways-to-chance", name: "From the pieces to the chance",
    spot: "Lengths and angles are given, or paths and wavelengths, and the question is how often a counter clicks.",
    teach: [
      "Think of a copying machine. Copy a drawing at 50 percent, and copy the copy at 40 percent. It is now a fifth of the size: the sizes multiply. Lay the sheet a little askew each time, by 30° and then by 20°, and the drawing is turned by 50°: the angles add. That is all there is to a chain of arrows.",
      "At the end you have one arrow for each way. Lay them tip to tail. With 3 and 4 the total can be 7 if they point the same way, 1 if they point opposite ways, and 5 at a right angle. In general its square is a² + b² + 2 a b cos δ, with δ for the angle between them. Then the chance is that square. So the squaring comes last, and only once.",
      "And where do angle and length come from? An arrow turns around once for every wavelength of its path. So half a wavelength more means that it points the other way. And from a small source its length goes as 1/r, because the same particles are spread over a sphere whose skin grows as r².",
      "If you know counts instead of arrows, take roots first. A way that brings 9 clicks and one that brings 4 have arrows of 3 and 2. Together that is anything between 1 and 25 clicks.",
    ],
    see: {
      demo: { widget: "vectors" },
      guess: "Set A to length 4 and B to length 3. With both at 0° the sum is 7 long, and squared 49. Now turn B to 90° and then to 180°. How long will the sum be, and what are the squares?",
      saw: "At 90° the sum is 5 long, squared 25, and that is just 16 + 9. At 180° it is only 1 long, squared 1. The two arrows have not changed their lengths, and the chance has gone from 49 down to 1.",
    },
    plan: [
      "Along each way multiply the lengths and add the angles.",
      "Find the angle between the ways. A difference of one wavelength is 360°.",
      "Could anything tell the ways apart? If not, lay the arrows tip to tail.",
      "Square the total, once and last.",
      "Check: it must lie between (a − b)² and (a + b)².",
    ],
    say: {
      ask: "Two ways lead to a counter. One alone gives 9 clicks a minute, the other alone 4. Why can it be 25 with both open?",
      points: ["The counts are squares of arrows", "The arrows are 3 and 2 long", "If nothing tells the ways apart, the arrows add first", "In step 3 + 2 = 5, and squared 25. Elsewhere it is as little as 1"],
      model: "What adds is not the clicks but the arrows. The clicks go with the square of an arrow, so the two arrows are 3 and 2 long. If nothing tells the ways apart, they are laid tip to tail. Where they point the same way, that makes 5, and squared 25. Where they point opposite ways, it makes 1, and squared only 1. On the average over all places it is 13 again, so nothing comes from nowhere.",
    },
    step: "Work one through",
    before: { lesson: "vectors", what: "how two arrows are added tip to tail" },
    make: waysToChance,
  },
  {
    id: "spy-lamp", name: "The lamp that only half tells",
    spot: "A lamp or another spy stands at the holes. It is sometimes wrong, or misses some, and you want to know what is left of the stripes.",
    teach: [
      "Twins live in a house with two doors, and a doorman writes down who came through which door. If he sees well, his notes tell you everything. If he needs glasses, he is wrong now and then. And if he guesses, his notes are worth nothing. The flash of a lamp is such a doorman. The more his notes can be trusted, the weaker the stripes.",
      "Call a the arrow for a flash in the right detector and b the one for the wrong detector. Their squares are the shares of the flashes, so a² + b² = 1. Now go by the recipe. The end “electron here, flash in D₁” can come about by hole 1, a φ₁, or by hole 2, b φ₂. Same end: add, then square. For D₂ do the same with a φ₂ + b φ₁. Two different ends: add the two chances.",
      "Multiply it out, and something simple is left. The two plain hills stay, and the stripes are multiplied by 2 a b. With a perfect lamp b is 0, and there are no stripes. If a flash is wrong half of the time, 2 a b is 1, and they are all there.",
      "In between, the arrows surprise you. If only 1 flash in 100 is wrong, b is not 0.01 but 0.1, and 20 percent of the stripes are back.",
    ],
    see: {
      demo: { plot: "flashcount" },
      guess: "Let 20 in 100 flashes reach the wrong detector. How much of the stripes will be left: 20 percent, 40 percent or 80 percent? Guess, and then look below the graph.",
      saw: "It is 80 percent. The arrows are 0.89 and 0.45, and twice their product is 0.80. At 10 wrong flashes in 100 it is 60 percent, and at only 1 in 100 already 20. A little doubt gives back a lot.",
    },
    plan: [
      "Turn shares into arrows: a and b are the roots, with a² + b² = 1.",
      "List the ends: flash in D₁, flash in D₂, and perhaps no flash at all.",
      "For each end add the ways by hole 1 and by hole 2, and square.",
      "Add the chances of the ends.",
      "Check: it must lie between the values for no lamp and for a perfect lamp.",
    ],
    say: {
      ask: "A lamp hits every electron at the holes. Why can there still be stripes?",
      points: ["The hit alone does not decide", "What counts is whether the flash tells the hole", "With long waves the flash is a blur that covers both holes", "Then both holes lead to the same end, and the arrows add"],
      model: "Being hit is not what wipes out the stripes. What counts is whether the flash gives the hole away. If the light has long waves, a flash is a large blur that covers both holes, and it goes into either detector equally often. Then the photon ends up in the same place whichever hole the electron used. Both ways lead to the same end, their arrows add, and the stripes are there. With short waves the flash tells the hole, and the stripes are gone.",
    },
    step: "Four ways and two ends",
    before: { lesson: "the-only-mystery", what: "what a lamp at the two holes does to the stripes" },
    make: spyLamp,
  },
  {
    id: "same-end", name: "Same end or different ends?", concept: true,
    spot: "The question is whether arrows add or chances add, whether something interferes, or what a trace, a flipped spin or a spectator has to do with it.",
    teach: [
      "Two hikers come down to the same hut, one over the pass and one through the valley. If both arrive clean and dry, nobody can say who took which way. If the one from the pass has snow on the boots, everybody can. It does not matter whether the host looks at the boots. The snow is there.",
      "That is the whole question in quantum mechanics as well. Describe the end completely, with everything in it: the particle, its spin, every photon that was scattered, every atom that was turned. If two ways lead to an end that is the same in all of this, add their arrows, and square once. If anything at all differs, even one single spin, square each by itself and add the chances.",
      "It does not matter how heavy the particle is, whether it has a charge or who is watching. It does not matter either how hard something was hit, but only whether it is different afterwards. An atom held in a crystal can take a small push and still be in the same state as before. Then there is no trace, and the arrows add.",
      "One more thing: a mixture. If the beginnings differ, for example the spins in an unsorted beam, then nothing adds as arrows between them. Work out each kind by itself and average.",
    ],
    see: {
      demo: { plot: "neutronglow" },
      guess: "First no neutron flips a spin: you see sharp beams. Now set the flipped ones to 50 percent, with 10 atoms in the row. What will you find between the beams, and what will become of the beams?",
      saw: "Between the beams there is now an even glow, the same in all directions, 5 times what one atom gives. The beams have fallen to half, from 100 to 50 times one atom. The unflipped ones still add as arrows, and the flipped ones only as chances.",
    },
    plan: [
      "Describe the end completely: every particle, every spin, every trace.",
      "Do two ways lead to an end that is the same in all of this? Then add their arrows.",
      "Is anything different? Then square each, and add the chances.",
      "Leave people out of it. Could it be found out in principle? That is enough.",
    ],
    say: {
      ask: "What does it mean that two ways can be told apart, if nobody is there to tell them apart?",
      points: ["It means that the world is different at the end", "A trace is enough: a turned spin, a scattered photon, a moved grain", "It must be possible in principle to find it", "Nobody has to look for it"],
      model: "It means that something in the world is different at the end, depending on the way. A spin has been turned, a photon has flown off, a grain of dust has moved. If somebody searched, that trace could be found. That is enough, and nobody has to do it. It is like footprints in the snow: they are there, whether or not anybody comes by. If there is no such trace, the two ways end in exactly the same world, and then their arrows add.",
    },
    step: "The recipe",
    before: { lesson: "the-only-mystery", what: "when the stripes appear and when they vanish" },
    make: fromCases(ends),
  },
  {
    id: "many-atoms", name: "Many atoms, many arrows",
    spot: "Many equal atoms scatter something, and you want the strength of a beam, the glow beside it, or the direction where everything cancels.",
    teach: [
      "Two hundred people stand on a light footbridge. If each one steps when it suits them, the bridge trembles a little. If all step at the same moment, it swings far out, and that has really happened. The same people, the same feet. The difference is only whether they are in step.",
      "Atoms in a crystal are such a crowd. In a direction where each path is a whole number of wavelengths longer than its neighbor's, all N arrows point the same way. The sum is N long, and the count goes with N². With 200 atoms that is 40,000 times one atom.",
      "In most other directions each arrow is turned a bit against the one before. Lay them tip to tail and the row bends, like a chain of links. After a full turn it closes into a ring, and nothing is left. The more atoms, the smaller the turn that is enough for this. So large crystals make sharp beams.",
      "But a neutron can also turn the spin of the atom that throws it aside. This atom is then marked, and it is an end of its own. For these neutrons the chances add, so the count goes only with N, and it is the same in all directions. That is the glow.",
    ],
    see: {
      demo: { widget: "arrowrow" },
      guess: "Take 8 arrows and an angle of 5° from one to the next. How long will the sum be, nearly 8 or much less? Then find the smallest angle at which 8 arrows add up to nothing.",
      saw: "At 5° the sum is still 7.8 long, for the row bends by only 35° in all. At 45° it has closed into a ring, 8 × 45° = 360°, and nothing is left. With 20 arrows an angle of 18° is enough. The longer the row, the smaller the turn that wipes it out.",
    },
    plan: [
      "Sort them: which neutrons leave a mark on their atom, and which do not?",
      "No mark: lay the arrows tip to tail. In step the count is N² times one atom.",
      "Out of step: how many arrows make one full turn? Such rings give nothing.",
      "With a mark: the count is N times one atom, in every direction.",
      "Different ends, so add the two parts as counts.",
    ],
    say: {
      ask: "Two hundred atoms send 40,000 times as many neutrons into a beam as one atom. Is that not getting something for nothing?",
      points: ["In the beam all the arrows are in step, so they add to 200", "The count goes with the square, 40,000", "In nearly all other directions the arrows cancel", "There arrive far fewer than from separate atoms, and on the whole nothing is gained"],
      model: "No, it only looks like that if you stand in the beam. There all 200 arrows point the same way, so the sum is 200 long, and squared that is 40,000. But the beams are narrow. In nearly all other directions the arrows curl up and cancel, and much less arrives there than from 200 separate atoms. If you add up all directions, the crystal has not made any neutrons. It has only gathered them into a few directions.",
    },
    step: "Eight atoms in a row",
    before: { lesson: "interference", what: "how a row of equal senders gives a few strong directions" },
    make: manyAtoms,
  },
  {
    id: "twins", name: "Two that nobody can tell apart",
    spot: "Two particles collide, and a counter clicks for either of them. They are of the same kind or not, with sorted or unsorted spins.",
    teach: [
      "Two billiard balls hit each other, a red one and a white one. One of them rolls into the pocket at the side. Which one? You look at the color. Now take two white balls. You could still follow each one with your eyes. But two helium nuclei have no color, no scratch and no path that anyone could follow. “The left one in the counter” and “the right one in the counter” are then not two ends that look alike. They are one and the same end.",
      "So there are two ways to this one end. One nucleus is turned by θ, or the other by 180° − θ. Call the arrows f₁ and f₂. Different kinds: f₁² + f₂². Twins like helium: (f₁ + f₂)². At 90° both arrows are the same, so it is 2 against 4.",
      "Some twins subtract: (f₁ − f₂)². Electrons, protons and neutrons do, all those with spin one half. At 90° nothing is left. We take this minus sign from experiment.",
      "Then the spin itself. An electron with spin up and one with spin down can be told apart, so they count as strangers. In an unsorted beam half of the pairs have equal spins and half have opposite ones. So one averages, and at 90° that gives half of what strangers would give.",
    ],
    see: {
      demo: { plot: "twins" },
      guess: "Leave the push at 0 and read off the three numbers at 90°. Then set the angle to 60°. There the arrow for the smaller turn is three times as long as the other one. Which of the three will be largest, and will the average of the two kinds of twins still be the number for strangers?",
      saw: "At 90° it is 2.00, 4.00 and 0.00. At 60° strangers have 4.44, twins that add 7.11 and twins that subtract 1.78. They go as 10, 16 and 4, which is 3² + 1², (3 + 1)² and (3 − 1)². And the average of 16 and 4 is 10 again.",
    },
    plan: [
      "Two ways: a turn by θ for the one, a turn by 180° − θ for the other. Find both arrows.",
      "Could anything tell the two apart, their kind or their spin? Then square first and add.",
      "If not: helium nuclei add, and electrons, protons and neutrons subtract. Then square.",
      "Unsorted spins: half of the pairs are twins and half are strangers. Average the counts.",
      "Check at 90°: 2 for strangers, 4 or 0 for twins.",
    ],
    say: {
      ask: "Two electrons with the same spin never come out at right angles to their line. Does something push them away from there?",
      points: ["The push at 90° is nothing special", "There are two ways to the same end, and nobody can tell which it was", "At 90° both ways have the same arrow", "Electrons subtract, and f − f is nothing"],
      model: "No push keeps them away. Electrons with opposite spins repel each other just as strongly, and they do arrive there. With equal spins nobody can say which of the two is in the counter. So there are two ways to one and the same end, and for electrons the one arrow is subtracted from the other. At 90° both turns are equal, so the two arrows are equal too, and f minus f is nothing.",
    },
    step: "Who hit the counter?",
    before: { lesson: "momentum", what: "why two bodies that meet with equal and opposite momentum also leave back to back" },
    make: twins,
  },
];

export const coach: LessonCoach = {
  lesson: "amplitudes",
  mistakes,
  ideas,
  questions: {
    // To go from A to C, a particle must pass B.
    "gfdu7d": {
      idea: "steps-and-ways", level: 1, options: [{ mistake: "plus-for-times" }, null, { mistake: "some-left-out" }],
      solution: ["Say it in words: first from A to B, and then from B to C. Both steps have to happen.", "If one in 4 gets to B, and one in 10 of these gets to C, that is one in 40. So the chances multiply.", "A chance is the square of an arrow, so the arrows multiply too: lengths times lengths, and the angles add."],
      sense: "Each step can only make it less likely. A product of two arrows shorter than 1 is shorter than both. A sum would be longer.",
    },
    // A wall with 2 holes, then a wall with 3 holes, then a screen.
    "1w1h8tk": {
      idea: "steps-and-ways", level: 1,
      typed: [
        { value: 5, why: "You added the holes. But after each of the 2 holes any of the 3 can follow, so it is 2 times 3.", mistake: "plus-for-times", work: ["2 + 3 = 5"] },
        { value: 18, why: "You counted the pieces. Each way has three, and they are multiplied into a single arrow.", mistake: "plus-for-times", work: ["6 ways × 3 pieces = 18"] },
        { value: 3, why: "That is right for one of the holes in the first wall. There are two of them.", mistake: "some-left-out", work: ["1 × 3 = 3"] },
        { value: 2, why: "Those are the holes of the first wall. Behind each of them there are three ways to go on.", mistake: "some-left-out", work: ["2 holes, 2 ways"] },
      ],
      solution: ["A way is one hole of the first wall and then one hole of the second.", "From hole 1 there are 3 ways to go on, and from hole 2 again 3.", "That makes 2 × 3 = 6 ways, and each has one arrow, a product of three pieces."],
      sense: "You can write them all down: 1 and 3, 1 and 4, 1 and 5, 2 and 3, 2 and 4, 2 and 5.",
    },
    // Two ways: 0.5 and 0.6, 0.5 and 0.2, pointing the same way.
    "x4ty3p": {
      idea: "ways-to-chance", level: 2,
      typed: [
        { value: 0.1, why: "You squared each way and then added the chances. Nothing tells the ways apart, so the arrows add before squaring.", mistake: "squared-too-soon", work: ["0.30² + 0.10² = 0.09 + 0.01 = 0.10"] },
        { value: 0.4, why: "That is the length of the whole arrow. The chance is its square.", mistake: "arrow-is-chance", work: ["0.30 + 0.10 = 0.40"] },
        { value: 0.04, why: "You took one arrow away from the other. They point the same way, so they add.", mistake: "lost-angle", work: ["0.30 − 0.10 = 0.20", "0.20² = 0.04"] },
        { value: 0.09, why: "That is the chance with the first way alone. The second way brings an arrow too.", mistake: "some-left-out", work: ["0.5 × 0.6 = 0.30", "0.30² = 0.09"] },
        { value: 0.77, why: "Along each way you added, and then you multiplied the ways. It is the other way around.", mistake: "plus-for-times", work: ["(0.5 + 0.6) × (0.5 + 0.2) = 0.77"] },
      ],
      solution: ["First way, one piece after the other: 0.5 × 0.6 = 0.30.", "Second way: 0.5 × 0.2 = 0.10.", "Nothing tells the ways apart, and both arrows point the same way: 0.30 + 0.10 = 0.40.", "Square last: 0.40² = 0.16."],
      sense: "The second way alone would give a chance of only 0.01. As a partner of the first one it lifts the chance from 0.09 to 0.16.",
    },
    // At a dark stripe φ₁ = 1 and φ₂ = −1, with a = 0.8 and b = 0.6.
    "uhmvqy": {
      idea: "spy-lamp", level: 2,
      typed: [
        { value: 2, why: "You squared φ₁ and φ₂ by themselves. That is a perfect lamp. This one often sends the photon to the wrong detector, and then a good part of the cancelling is left.", mistake: "squared-too-soon", work: ["1² + (−1)² = 2"] },
        { value: 0.04, why: "That is the end with the photon in D₁. The end with the photon in D₂ gives just as much.", mistake: "some-left-out", work: ["(0.8 − 0.6)² = 0.04"] },
        { value: 3.92, why: "The minus sign of φ₂ got lost. Then this would be a bright place.", mistake: "lost-angle", work: ["(0.8 + 0.6)² = 1.96", "2 × 1.96 = 3.92"] },
        { value: 0.4, why: "Those are the lengths of the two arrows, added. Square each of them first.", mistake: "arrow-is-chance", work: ["0.2 + 0.2 = 0.4"] },
      ],
      solution: ["There are two ends, a flash in D₁ and a flash in D₂.", "D₁: a φ₁ + b φ₂ = 0.8 × 1 + 0.6 × (−1) = 0.2, squared 0.04.", "D₂: a φ₂ + b φ₁ = 0.8 × (−1) + 0.6 × 1 = −0.2, squared 0.04.", "Different ends, so add the chances: 0.04 + 0.04 = 0.08."],
      sense: "It lies between 0, which it would be with no lamp, and 2, with a perfect one. It is much nearer to 0, so this lamp tells very little.",
    },
    // Why not also add the arrows for photon in D₁ and photon in D₂?
    "qeg3qd": {
      idea: "same-end", level: 2, options: [{ mistake: "side-matter" }, null, { mistake: "side-matter" }],
      solution: ["Describe the two ends completely. One: electron at x, photon in D₁. The other: electron at x, photon in D₂.", "In the one the photon is here, in the other it is there. The world is different, and anyone could find out.", "Arrows add only for ways to one and the same end. So square each of the two sums, and then add the chances.", "That we did not care about the photon changes nothing about this."],
      sense: "Inside each end arrows do add: for D₁ it is a φ₁ + b φ₂, and there an electron and a photon stand in the same arrow.",
    },
    // 200 atoms scatter exactly in step.
    "18t12z3": {
      idea: "many-atoms", level: 2,
      typed: [
        { value: 200, why: "You added the chances of the 200 atoms. That would be right if something recorded which atom it was.", mistake: "squared-too-soon", work: ["200 × 1 = 200"] },
        { value: 400, why: "You doubled where a square belongs. 200² is 200 times 200.", mistake: "counts-evenly", work: ["2 × 200 = 400"] },
        { value: 14.14, why: "You took the root. From arrow to chance you square.", mistake: "arrow-is-chance", work: ["√200 = 14.1"] },
      ],
      solution: ["Nothing records the atom, so all 200 ways lead to the same end, and the arrows add.", "They are in step, so the sum is 200 times as long as one arrow.", "The count goes with the square: 200² = 40,000 times 1 neutron an hour."],
      sense: "It is not a gift. In nearly all other directions the arrows cancel, and there far fewer than 200 arrive.",
    },
    // A neutron flipped the spin of one atom, but nobody checked which.
    "1et49f1": {
      idea: "same-end", level: 1, options: [{ mistake: "looked-or-not" }, { mistake: "added-too-soon" }, null],
      solution: ["Compare the ends. “Atom 5 now points the other way” is another world than “atom 6 now points the other way”.", "It could be found out which atom it was. Nobody has to do it.", "So every atom is an end of its own. Square each arrow, then add. These neutrons do not interfere."],
      sense: "It shows in the experiment: the neutrons with a flipped spin make an even glow, without any beams.",
    },
    // Both are helium nuclei, the counter stands at 90°.
    "2ihlh1": {
      idea: "twins", level: 1, options: [{ mistake: "only-the-push" }, null, { mistake: "some-left-out" }],
      solution: ["There are two ways to a click: the one from the left lands in the counter, or the one from the right.", "Helium and neon could be told apart, so there it was |f|² + |f|² = 2 |f|².", "Two helium nuclei cannot be told apart by anything. So it is one and the same end, and the arrows add first.", "f + f = 2 f, and squared that is 4 |f|², twice as many."],
      sense: "If more of them come out at the side, fewer come out elsewhere. No nuclei are made.",
    },
    // Strangers would give 40 clicks a minute at 90°. Real electrons in an ordinary beam?
    "133xt0p": {
      idea: "twins", level: 2,
      typed: [
        { value: 40, why: "You treated all pairs as strangers. Half of them have equal spins, and those never get to 90°.", mistake: "forgot-mixture", work: ["2 |f|² for every pair: 40"] },
        { value: 80, why: "You added the arrows, as for helium nuclei. Electrons with equal spins subtract, and with opposite spins they can be told apart.", mistake: "wrong-family", work: ["2 × 40 = 80"] },
        { value: 10, why: "You counted only one of the two unequal pairs. Up with down and down with up both give clicks.", mistake: "some-left-out", work: ["a quarter of 40 is 10"] },
        { value: 0, why: "That is right for pairs with equal spins. In an ordinary beam half of the pairs have opposite spins.", mistake: "forgot-mixture", work: ["f − f = 0 for every pair"] },
      ],
      solution: ["In an ordinary beam four kinds of pairs are equally common: up and up, down and down, up and down, down and up.", "Equal spins: nothing tells them apart, and electrons subtract. At 90° that is f − f = 0.", "Opposite spins: the spin tells them apart, so they count as strangers and would give 40.", "These are half of the pairs: ½ × 0 + ½ × 40 = 20."],
      sense: "If you sorted the beam and let only spin up through, the counter would fall silent.",
    },
    // What has the final say about whether to add amplitudes or chances?
    "1dyje4c": {
      idea: "same-end", level: 1, options: [null, { mistake: "side-matter" }, { mistake: "looked-or-not" }],
      solution: ["The rules never ask what a particle weighs, nor who is in the room.", "They ask whether the ways end in the same world. Then the arrows add.", "If anything differs at the end, such as a photon, a spin or a grain of dust, the chances add."],
      sense: "Heavy things mostly add chances, but only because air and light hit them all the time, and every hit leaves a trace.",
    },
  },
};
