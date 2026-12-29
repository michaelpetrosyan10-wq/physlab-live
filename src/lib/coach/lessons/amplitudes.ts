/** What stands behind the lesson "Working with amplitudes". See README.md in the folder above. */
import type { Random } from "../random";
import { type Case, fromCases, solve } from "../tools";
import type { Idea, LessonCoach, Level, Made, Mistake } from "../types";
import { an, capital, many, num, PEOPLE, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "squared-too-soon", habit: "adding", name: "Squared each way before adding",
    thinking: "Each way has its own chance, and with dice or cards you'd add the chances of the different ways. So you squared each arrow by itself and added the results. That's exactly right when something can tell the ways apart, but here nothing does.",
    why: [
      "Think of two people pushing a swing. If they push together, it goes twice as far, and if one pushes forward while the other pushes back, it stays put. Knowing what each push would do alone doesn't tell you the result, because the pushes add first.",
      "The electrons at the two holes behaved the same way. At some places, fewer of them landed after the second hole was opened. Two chances can never add up to less than one of them, but two arrows can.",
    ],
    fix: "First ask whether anything tells the ways apart. If nothing does, lay the arrows tip to tail and square only the total.",
    always: "Same end: add the arrows first, square last.",
  },
  {
    id: "added-too-soon", habit: "limits", name: "Added arrows for different ends",
    thinking: "You've learned that in quantum mechanics we add the arrows before we square, so that's what you did. But there's a condition. It only works for different ways of getting to the same end, and here the ends are different.",
    why: [
      "A photon ends up in the left detector or in the right one. Afterward the world is different, and anyone could check. If those two arrows were allowed to cancel, a photon that you know was sent out would end up in neither.",
      "It's like asking for the chance of rain or snow tomorrow. Those aren't two ways to get the same weather. They're two different results, so you add their chances.",
    ],
    fix: "Describe the end exactly, for everything in the apparatus: where each particle is and which way each spin points. Add arrows only when all of that is the same.",
    always: "Different ends: square each one first, then add the chances.",
  },
  {
    id: "looked-or-not", habit: "cause", name: "Thought it matters whether someone looks",
    thinking: "Quantum mechanics is often told as a story about observers. So it sounds as if the ways only count as separate when a person checks, and nothing is settled as long as nobody looks.",
    why: [
      "Walk across fresh snow at night. Nobody sees you, and maybe nobody will ever come by, but the snow isn't the way it was before. A flipped spin or a scattered photon is a footprint like that.",
      "A crystal may have 10²³ atoms in it, and nobody has ever searched through them for the one with the flipped spin. The even glow between the beams is there anyway.",
    ],
    fix: "Ask what the world is like afterward, not who knows about it.",
    always: "Look for the footprint, not for someone who finds it.",
  },
  {
    id: "plus-for-times", habit: "adding", name: "Mixed up “and then” with “or”",
    thinking: "You can put arrows together by adding or by multiplying, and you used one where the other belongs. The numbers don't warn you when that happens. The difference is only in the story: first this and then that, or else either this or that.",
    why: [
      "Three shirts and four pairs of pants make 12 outfits, not 7, because any of the pants can go with each shirt. That's an “and then,” and it multiplies.",
      "Taking the bus at eight or the train at nine is an “or.” Those are separate ways to get there, so you just list them. Arrows work the same way. You multiply the steps along one way, and you add the different ways.",
    ],
    fix: "Describe what happens in one sentence. Where you say “and then,” multiply. Where you say “or,” add.",
    always: "“And then” means times. “Or” means plus.",
  },
  {
    id: "arrow-is-chance", habit: "names", name: "Took the arrow for the chance",
    thinking: "The arrow and the chance go together, and a longer arrow does mean a bigger chance. So it's easy to use one as if it were the other, and to forget the square or the square root in between.",
    why: [
      "An arrow can point against another one and cancel part of it. A chance can't do that, because it's never below zero. So they can't be the same thing.",
      "Small numbers show it too. A chance of 1 in 4 has an arrow 0.5 long, because 0.5 × 0.5 = 0.25. Two of those arrows in the same direction are 1 long, and that's a chance of 1. If you'd added 0.25 and 0.25, you'd have said one half.",
    ],
    fix: "Next to every number, write whether it's an arrow or a chance.",
    always: "From arrow to chance: square. From chance to arrow: square root.",
  },
  {
    id: "lost-angle", habit: "direction", name: "Lost the angle between the arrows",
    thinking: "You had the lengths, but you put them together like plain numbers, or with the wrong sign. That happens because the lengths are right there in the question, while the direction hides in a short remark like “half a wavelength longer” or “turned by 90°.”",
    why: [
      "Walk 4 steps, turn, and walk 3 more. You could now be 7 steps from where you started, or 5, or only 1. It all depends on how far you turned.",
      "It's the same with arrows. With lengths of 0.4 and 0.3, the chance can be 0.49, 0.25 or 0.01. Nothing about the lengths changes, only the angle.",
    ],
    fix: "Write each arrow as a length and an angle, and find the angle between them before you add. At 0° you add, at 180° you subtract, and at 90° you use Pythagoras.",
    always: "Before you add two arrows, ask what the angle between them is.",
  },
  {
    id: "some-left-out", habit: "part", name: "Left out a way or an end",
    thinking: "You followed one way, or one end, carefully all the way to its result, and the others got left out. That's easy to do, because the first one already takes all your attention.",
    why: [
      "Imagine a store with a front door and a back door. If you count people only at the front, your count may be perfect, but it isn't the number of customers.",
      "Every way to an end has its own arrow, and every end you'd count has its own chance. Leave out one arrow, and a dark place can turn into a bright one.",
    ],
    fix: "Make a list first: all the ends that count, and under each end all the ways to get there.",
    always: "List all the ends, and under each end all its ways.",
  },
  {
    id: "counts-evenly", habit: "scaling", name: "Let it grow in proportion",
    thinking: "Twice as many atoms, so twice as many neutrons. One wrong flash in a hundred, so an effect of one in a hundred. Nearly everything you buy or count works that way, so it feels natural. Doubling a number when you should square it comes from the same habit.",
    why: [
      "If ten people push a stuck car one after another, it doesn't move. If all ten push at the same moment, it does. When things act in step, they do more than you'd get by adding up what each one does alone.",
      "Arrows let us say how much more. Two atoms in step give an arrow of 2 and a chance of 4, and three atoms give a chance of 9. It also means that a chance of only 1 in 100 has an arrow of 1 in 10, because 0.1 × 0.1 = 0.01.",
    ],
    fix: "Go through the arrows. Work out how their total length grows, and square at the end.",
    always: "In step, it grows with the square. And even a small chance has a fair-sized arrow.",
  },
  {
    id: "only-the-push", habit: "everyday", name: "Thought that only the push counts",
    thinking: "Two charges repel, and that push decides where they fly. So the same push should give the same paths and the same count. For billiard balls and planets that's the whole story, so why look for more?",
    why: [
      "Two electrons with equal spins repel each other just as strongly as two with opposite spins. But at right angles to their line, the first kind never shows up and the second kind does. No push can explain that.",
      "What the push gives you is the arrow for each way. Whether you add the two arrows before or after squaring is a separate question, and the push has nothing to say about it.",
    ],
    fix: "Once you know the push, ask a second question: can the two be told apart in the end?",
    always: "First the push, then ask: could anyone tell which is which?",
  },
  {
    id: "wrong-family", habit: "names", name: "Used the sign of the other kind",
    thinking: "You knew what kind of particle you had, but you used a plus where it needs a minus, or a minus where it needs a plus. That's easy to mix up, because nothing in the picture of a collision shows which sign it is.",
    why: [
      "The sign goes with the spin. Electrons, protons and neutrons have spin one half, and they subtract. An ordinary helium nucleus has no spin, and it adds.",
      "The two couldn't be more different. At 90°, where both arrows are equal, adding gives twice as many clicks as two different particles would, and subtracting gives none at all.",
    ],
    fix: "Write down what kind of particle it is, with its sign next to it, before you put the arrows together.",
    always: "Electrons, protons, neutrons: minus. Helium nuclei: plus.",
  },
  {
    id: "forgot-mixture", habit: "part", name: "Used a different mix of spins",
    thinking: "The question tells you how the spins are mixed in one short remark, and it's easy to read right past it. So you worked with a different mix, with all the pairs alike, or with half and half where that isn't so.",
    why: [
      "Toss two coins many times. About half the time they show the same side, and the other half they don't. Two electrons whose spins nobody has lined up work the same way.",
      "If their spins are equal, nothing tells them apart, and at 90° they give nothing. If their spins are opposite, the spin tells them apart, and they do arrive. The counter gets both kinds of pairs, so what it shows is an average.",
    ],
    fix: "List the kinds of pairs and how often each one comes up. Work out each kind by itself, and then average the counts.",
    always: "Random spins: half the pairs equal, half different. For any other beam, work out the shares first.",
  },
  {
    id: "wrong-end-first", habit: "viewpoint", name: "Started from the wrong end",
    thinking: "We read from left to right, and we measure an angle from whatever line is closest. Here you have to watch where things start. A bracket is read from right to left, each particle's turn is measured from its own direction of flight, and each hole has its own near detector.",
    why: [
      "In ⟨x | s⟩ the start is on the right. Read it as “from s to x,” and the pieces fit together, because each one begins where the one before it ended. Read it the other way, and the electron would leave the screen and end up in the source.",
      "A particle coming from the right is flying at 180°. To get into a counter at 30° it has to turn by 150°, nearly all the way back. Point your finger along its flight, then turn it to the counter, and you can feel how far that is.",
    ],
    fix: "For a bracket, start at the right end. For an angle, point along the flight of the particle you're asked about.",
    always: "Ask where it starts, and count from there.",
  },
  {
    id: "turns-and-waves", habit: "units", name: "Mixed up wavelengths, turns and degrees",
    thinking: "You can say how far an arrow has turned in wavelengths, in full turns, in degrees or in radians. The numbers come out very different, so it's easy to take one for another, or to take a whole wavelength for half a turn.",
    why: [
      "After half an hour, the minute hand of a clock points the opposite way. After a whole hour it's back where it started. An arrow does the same thing with every wavelength of its path.",
      "You can see it in the stripes. In the middle both paths are equally long, and at the next bright stripe one of them is a whole wavelength longer. Both places are equally bright. The dark stripe in between is where the difference is half a wavelength.",
    ],
    fix: "Count in wavelengths first. Then multiply by 360 for degrees, or by 6.283 for radians.",
    always: "One wavelength is one full turn, 360°. Half a wavelength turns the arrow to point the other way.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped at a number on the way",
    thinking: "The number you gave is a real step toward the answer. It took some work to get, so it felt like the end. But the question asks for something else.",
    why: [
      "The recipe has six steps, and after nearly every one you're holding a number. The arrow for one way, the sum of the arrows and the chance of one end all look like results.",
      "So say out loud what your number means, such as “this is the arrow by way of hole 1.” Then read the question out loud. You'll hear right away that the two don't match yet.",
    ],
    fix: "Before you answer, say in words what your number stands for.",
    always: "Say what your number means, then read the question again.",
  },
  {
    id: "side-matter", habit: "cause", name: "Picked a difference that doesn't matter",
    thinking: "You looked for what's different here, and you found something true. One thing is heavy and the other is light, one is a photon and the other an electron, or one comes first and the other later. It feels like a difference like that should decide.",
    why: [
      "But the rules don't ask what a thing is. People have made stripes with light, electrons, neutrons, whole atoms and even molecules of 60 carbon atoms, always by the same two rules.",
      "All that matters is whether the world is the same at the end, whichever way was used. Air and light keep hitting a heavy thing along its way, so it leaves lots of traces. That's why it hardly ever interferes, not because of its weight.",
    ],
    fix: "Forget what the things are, and compare the ends.",
    always: "Ask only this: could the ends be told apart?",
  },
  {
    id: "blamed-the-hit", habit: "cause", name: "Blamed the hit",
    thinking: "Something got hit on its way, so it seems natural that the hit is what changes the result. A push shakes things up, and stripes are delicate. For a while even physicists explained it like that.",
    why: [
      "But with light of a very long wavelength, every electron still gets hit, and the stripes are back. So the hit by itself doesn't wipe them out.",
      "It's the same in a crystal. Every neutron that gets deflected has given a kick, and there are sharp beams anyway. The kick is smaller than the atom's own uncertainty in momentum, so it gives nothing away.",
    ],
    fix: "Don't ask how hard the hit was. Ask what you could learn from it.",
    always: "It's not the hit that counts, but what it gives away.",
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
        question: `${capital(an(thing))} meets ${first} ${m} holes, then ${second} ${n} holes, and then it lands somewhere on ${place}. Nothing records which holes it used. How many arrows do you have to add for one spot there?`,
        right: { value: m * n, why: `After any of the ${m} holes it can use any of the ${n}, so there are ${m} × ${n} = ${m * n} ways through, and each way has one arrow.` },
        wrong: [
          { value: m + n, why: `You added the holes. But each way goes through one hole of the first and then one of the second, so each of the ${m} can be followed by any of the ${n}.`, mistake: "plus-for-times", work: [`${m} + ${n} = ${m + n}`] },
          { value: 3 * m * n, why: "You counted the pieces. Each way does have three of them, but you multiply them, and that leaves a single arrow.", mistake: "plus-for-times", work: [`3 × ${m} × ${n} = ${3 * m * n}`] },
          { value: Math.max(m, n), why: "Those are the holes in only one of the two. It has to get through the other one as well.", mistake: "some-left-out", work: [`${Math.max(m, n)} holes, ${Math.max(m, n)} ways`] },
        ],
        typed: { unit: "arrows", hint: "Start with one hole and count the ways to go on from there. Then do the same for the next hole." },
        solution: ["To pick a way, you pick one hole here and then one hole there.", `From the first hole there are ${n} ways to go on, and from the second there are ${n} again${m > 2 ? `, and so on for all ${m}` : ""}.`, `That makes ${m} × ${n} = ${m * n} ways, and each one has one arrow.`],
        sense: "It's like shirts and pants: every shirt goes with every pair of pants.",
        proof: () => { let count = 0; for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) count++; return count; },
      };
    }
    if (kind === 1) {
      const [l1, l2] = r.some([0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9], 2), a1 = r.int(1, 17) * 10, a2 = r.int(1, 17) * 10, length = r.chance(0.5), both = tidy(l1 * l2);
      return {
        question: `${capital(an(thing))} first goes from a source to a hole, with an arrow ${l1} long at ${a1}°. Then it goes from the hole to a counter, with an arrow ${l2} long at ${a2}°. ${length ? "How long is the arrow for the whole trip?" : "What's the angle of the arrow for the whole trip, in degrees?"}`,
        right: { value: length ? both : a1 + a2, why: length ? `It does one and then the other, so the lengths multiply: ${l1} × ${l2} = ${num(both)}.` : `The second piece turns the arrow further, so the angles add: ${a1}° + ${a2}° = ${a1 + a2}°.` },
        wrong: length
          ? [
            { value: tidy(l1 + l2), why: "You added the lengths. That's what you do with two different ways, but here both pieces have to happen, one after the other.", mistake: "plus-for-times", work: [`${l1} + ${l2} = ${num(tidy(l1 + l2))}`] },
            { value: tidy(both ** 2), why: "You squared it, so that's the chance. The question asks for the arrow.", mistake: "arrow-is-chance", work: [`${l1} × ${l2} = ${num(both)}`, `${num(both)}² = ${num(tidy(both ** 2))}`] },
            { value: Math.min(l1, l2), why: "You took just the shorter one, but the other piece makes the arrow shorter still.", mistake: "some-left-out", work: [`the shorter one: ${Math.min(l1, l2)}`] },
          ]
          : [
            { value: Math.abs(a1 - a2), why: "That's the angle between the two. But the second piece keeps turning the arrow from where the first one stopped.", mistake: "lost-angle", work: [`${Math.max(a1, a2)}° − ${Math.min(a1, a2)}° = ${Math.abs(a1 - a2)}°`] },
            { value: (a1 + a2) / 2, why: "You took the average of the two. But the turns come one after the other, so they add up.", mistake: "lost-angle", work: [`(${a1}° + ${a2}°) / 2 = ${num((a1 + a2) / 2)}°`] },
            { value: a1 * a2, why: "It's the lengths that multiply. If you turn by 30° and then by 20°, you've turned by 50°.", mistake: "plus-for-times", work: [`${a1} × ${a2} = ${num(a1 * a2)}`] },
          ],
        typed: { unit: length ? "" : "°", hint: "One piece comes after the other. What does that do to the lengths, and what does it do to the angles?" },
        solution: ["The pieces come one after the other, so we multiply the two arrows.", "To do that, we multiply the lengths and add the angles.", length ? `${l1} × ${l2} = ${num(both)}. (The angle would be ${a1}° + ${a2}° = ${a1 + a2}°.)` : `${a1}° + ${a2}° = ${a1 + a2}°. (The length would be ${l1} × ${l2} = ${num(both)}.)`],
        sense: length ? "Getting past two hurdles is harder than getting past one, so the product has to be shorter than either arrow." : a1 + a2 > 180 ? `That's more than half a turn. On paper it looks the same as turning ${num(360 - a1 - a2)}° the other way.` : "The arrow keeps turning all along the trip, like the hand of a clock.",
        proof: () => { const [x, y] = timesArrow([arrow(l1, a1), arrow(l2, a2)]); return length ? Math.hypot(x, y) : (Math.atan2(y, x) / RAD + 360) % 360; },
      };
    }
    const p = r.pick([2, 4, 5, 10]), q = r.pick([4, 5, 10, 20, 25]), N = p * q * r.pick([2, 3, 4, 5, 6, 8, 10]);
    return {
      question: `Of the ${thing}s that leave a source, 1 in ${p} gets to a hole in the wall. Of those that get to the hole, 1 in ${q} goes on to reach the counter. The source sends out ${num(N)} of them. How many reach the counter?`,
      right: { value: N / (p * q), why: `1 in ${p} of ${num(N)} is ${num(N / p)}, and 1 in ${q} of those is ${num(N / p / q)}.` },
      wrong: [
        { value: tidy(N * (1 / p + 1 / q)), why: "You added the two chances. That's for two different ways, but here each one has to get past both hurdles.", mistake: "plus-for-times", work: [`${num(N)} / ${p} + ${num(N)} / ${q} = ${num(tidy(N * (1 / p + 1 / q)))}`] },
        { value: N / p, why: `That's how many get to the hole. From there, only 1 in ${q} goes on to the counter.`, mistake: "stopped-early", work: [`${num(N)} / ${p} = ${num(N / p)}`] },
        { value: N / q, why: `That would be right if all of them got to the hole, but only 1 in ${p} does.`, mistake: "some-left-out", work: [`${num(N)} / ${q} = ${num(N / q)}`] },
      ],
      typed: { unit: `${thing}s`, hint: "How many get to the hole? And how many of those go on to the counter?" },
      solution: [`Number that get to the hole: ${num(N)} / ${p} = ${num(N / p)}.`, `Number that go on to the counter: ${num(N / p)} / ${q} = ${num(N / p / q)}.`, `So the two chances multiply: 1/${p} × 1/${q} = 1/${p * q}.`],
      sense: `Since the chances multiply, the arrows have to multiply too. If you square √(1/${p}) × √(1/${q}), you get 1/${p * q} again.`,
      proof: () => { let hits = 0; for (let i = 1; i <= N; i++) if (i % p === 0 && (i / p) % q === 0) hits++; return hits; },
    };
  }
  if (level === 2) {
    const kind = r.int(0, 2);
    if (kind === 0) {
      const a = r.int(2, 4), b = r.int(2, 5), c = r.int(2, 5), shut = r.chance(0.5) && b > 2 ? 1 : 0, open = b - shut, ways = a * open * c;
      return {
        question: `Three walls stand one behind the other between a source and a screen, with ${a}, ${b} and ${c} holes. ${shut ? "One hole in the middle wall is covered. " : ""}Nothing records which holes ${an(thing)} uses. How many arrows do you have to add for one spot on the screen?`,
        right: { value: ways, why: `You can pick any open hole in each wall, so there are ${a} × ${open} × ${c} = ${ways} ways.` },
        wrong: [
          { value: a + open + c, why: "You added the holes. But each way goes through all three walls, one after the other, so the choices multiply.", mistake: "plus-for-times", work: [`${a} + ${open} + ${c} = ${a + open + c}`] },
          ...(shut ? [{ value: a * b * c, why: "One hole in the middle wall is covered, so all the ways through it are gone.", mistake: "some-left-out", work: [`${a} × ${b} × ${c} = ${a * b * c}`] }, { value: a * b * c - 1, why: `You took away just one way. But there were ${a} × ${c} = ${a * c} ways through the covered hole.`, mistake: "some-left-out", work: [`${a * b * c} − 1 = ${a * b * c - 1}`] }] : [{ value: a * b, why: `Those are the ways through the first two walls. Each of them can go on through any of ${c} holes.`, mistake: "stopped-early", work: [`${a} × ${b} = ${a * b}`] }]),
          { value: 4 * ways, why: "You counted the pieces. Each way does have four, starting with the one from the source to the first wall. But you multiply them, and that leaves one arrow.", mistake: "plus-for-times", work: [`4 × ${ways} = ${4 * ways}`] },
        ],
        typed: { unit: "arrows", hint: "How many choices are there at each wall? Every way makes one choice at each of them." },
        solution: ["A way is a list: one hole in the first wall, one in the second and one in the third.", ...(shut ? [`In the middle wall, only ${open} of the ${b} holes are open.`] : []), `The choices multiply: ${a} × ${open} × ${c} = ${ways}.`, "For each of these ways, you multiply the four pieces into one arrow. Then you add up all the arrows."],
        sense: "The number of ways grows very fast as you put in more walls. Keep going, and you get to the sum over all paths.",
        proof: () => { let count = 0; for (let i = 0; i < a; i++) for (let j = shut; j < b; j++) for (let k = 0; k < c; k++) count++; return count; },
      };
    }
    if (kind === 1) {
      const [i, j] = [r.int(1, 3), r.int(4, 7)], [from, to] = r.pick([["s", "x"], ["s", "y"], ["r", "x"], ["q", "z"]] as const), right = brackets([from, i, j, to]);
      return {
        question: `${capital(an(thing))} leaves the source ${from}, goes through hole ${i} in the first wall and then hole ${j} in the second, and arrives at ${to}. Which product is the arrow for that way?`,
        right: { text: right, value: right, why: `Read it from the right: from ${from} to ${i}, from ${i} to ${j}, and from ${j} to ${to}.` },
        wrong: [
          { text: brackets([to, j, i, from]), value: brackets([to, j, i, from]), why: `Read this from the right, and it starts at ${to} and ends at ${from}. That's the trip back.`, mistake: "wrong-end-first", work: [`read from the left: ${from}, ${i}, ${j}, ${to}`] },
          { text: brackets([from, j, i, to]), value: brackets([from, j, i, to]), why: `This goes through hole ${j} first and hole ${i} second. But hole ${i} is in the first wall.`, mistake: "wrong-end-first", work: [`from the right: ${from}, ${j}, ${i}, ${to}`] },
          { text: `⟨${i} | ${from}⟩ + ⟨${j} | ${i}⟩ + ⟨${to} | ${j}⟩`, value: "sum", why: "The three pieces come one after the other, so you multiply them. Plus is for different ways.", mistake: "plus-for-times" },
        ],
        solution: ["In a bracket, the start is on the right and the end is on the left.", `The first piece goes from ${from} to hole ${i}, so it's ⟨${i} | ${from}⟩. The second is ⟨${j} | ${i}⟩ and the third is ⟨${to} | ${j}⟩.`, "“And then” means times, so write the first piece at the right end and work your way left.", `That gives ${right}.`],
        sense: "Check the joins: each one should have the same number on both sides.",
        proof: () => [right, brackets([to, j, i, from]), brackets([from, j, i, to])].find((product) => journey(product) === `${from} ${i} ${j} ${to}`) ?? "none",
      };
    }
    const [p, q] = r.some([4, 9, 16, 25, 36, 64, 100], 2), [a, b] = [Math.sqrt(p), Math.sqrt(q)];
    return {
      question: `Of the ${thing}s from a source, 1 in ${p} gets to a small hole. Of those that get to the hole, 1 in ${q} lands on a certain patch of the screen. How long is the arrow for the whole trip, from the source to the patch?`,
      right: { value: 1 / (a * b), why: `The two arrows are 1/${a} and 1/${b} long, because their squares are 1/${p} and 1/${q}. One step follows the other, so multiply: 1/${a} × 1/${b} = 1/${a * b} = ${num(1 / (a * b))}.` },
      wrong: [
        { value: 1 / (p * q), why: "That's the chance for the whole trip. The arrow is its square root.", mistake: "arrow-is-chance", work: [`1/${p} × 1/${q} = 1/${num(p * q)}`] },
        { value: 1 / a + 1 / b, why: "You added the two arrows. But they're two steps of the same way, so you multiply them.", mistake: "plus-for-times", work: [`1/${a} + 1/${b} = ${num(1 / a + 1 / b)}`] },
        { value: 1 / a, why: "That's the arrow from the source to the hole. You still need the second piece.", mistake: "stopped-early", work: [`√(1/${p}) = 1/${a}`] },
      ],
      typed: { unit: "", hint: "Find the arrow for each piece first. What does its square have to be?" },
      solution: [`For the first piece, the square of the arrow is 1/${p}, so the arrow is 1/${a} long.`, `For the second piece, the square is 1/${q}, so the arrow is 1/${b} long.`, `One step follows the other, so multiply: 1/${a} × 1/${b} = 1/${a * b}, which is ${num(1 / (a * b))}.`],
      sense: `Square it and you get 1/${num(p * q)}. That's 1 in ${p} times 1 in ${q}, as it should be.`,
      proof: () => Math.sqrt(1 / p / q),
    };
  }
  const kind = r.int(0, 3);
  if (kind <= 1) {
    const m = r.int(2, 4), n = r.int(2, 5), a = r.pick([0.2, 0.3, 0.4, 0.5]), b = r.pick([0.2, 0.3, 0.4, 0.5]), c = r.pick([0.1, 0.2, 0.3]), one = tidy(a * b * c), marked = kind === 1, sum = tidy(m * n * one), P = marked ? m * (n * one) ** 2 : sum ** 2;
    if (sum > 0.95) return null;
    return {
      question: `${capital(an(thing))} meets a wall with ${m} holes, then one with ${n} holes, then a counter. On every way, the three pieces have arrows ${a}, ${b} and ${c} long, and at the counter all the arrows point the same way. ${marked ? "Whenever something goes through a hole in the first wall, it leaves a mark there. The second wall records nothing." : "Nothing records which holes were used."} What's the chance that the counter clicks?`,
      right: { value: P, why: marked ? `Each hole in the first wall leads to a different end. For each of those, ${n} arrows of ${num(one)} add up to ${num(tidy(n * one))}. Square that and add up all ${m} ends, and you get ${out(P)}.` : `Each way has an arrow ${a} × ${b} × ${c} = ${num(one)} long. All ${m * n} of them point the same way, so together they're ${num(sum)} long, and squared that's ${out(P)}.` },
      wrong: [
        { value: marked ? sum ** 2 : m * n * one ** 2, why: marked ? "You added all the arrows. But the marks in the first wall make different ends, and we only add arrows for the same end." : "You squared each way by itself. Nothing tells the ways apart, so the arrows add first.", mistake: marked ? "added-too-soon" : "squared-too-soon", work: marked ? [`${m * n} × ${num(one)} = ${num(sum)}`, `${num(sum)}² = ${num(sum ** 2)}`] : [`${num(one)}² = ${out(one ** 2)}`, `${m * n} × ${out(one ** 2)} = ${out(m * n * one ** 2)}`] },
        { value: marked ? m * n * one ** 2 : sum, why: marked ? `You squared every way by itself. But the second wall records nothing, so for each hole in the first wall, ${n} arrows add before you square.` : "That's how long the total arrow is. The chance is its square.", mistake: marked ? "squared-too-soon" : "arrow-is-chance", work: marked ? [`${m * n} × ${num(one)}² = ${out(m * n * one ** 2)}`] : [`${m * n} × ${num(one)} = ${num(sum)}`] },
        { value: marked ? (n * one) ** 2 : one ** 2, why: marked ? `That's the chance by way of just one hole in the first wall, and there are ${m} of them.` : `That's the chance for just one way, and there are ${m * n} of them, all in step.`, mistake: "some-left-out", work: [marked ? `(${n} × ${num(one)})² = ${out((n * one) ** 2)}` : `${num(one)}² = ${out(one ** 2)}`] },
      ],
      typed: { unit: "", hint: marked ? "Follow the recipe. How many different ends are there, and how many ways lead to each one?" : "Multiply along one way first. Then count the ways, add them up, and square last." },
      solution: [`Multiply along one way: ${a} × ${b} × ${c} = ${num(one)}.`, marked ? `A mark at a different hole in the first wall means a different end, so there are ${m} ends.` : `There are ${m} × ${n} = ${m * n} ways, and nothing tells them apart, so we add their arrows.`, marked ? `There are ${n} ways to each end, one for each hole in the second wall, and their arrows add: ${n} × ${num(one)} = ${num(tidy(n * one))}.` : `They all point the same way: ${m * n} × ${num(one)} = ${num(sum)}.`, marked ? `Square that: ${num(tidy(n * one))}² = ${out((n * one) ** 2)}. Then add the chances for the ${m} ends: ${m} × ${out((n * one) ** 2)} = ${out(P)}.` : `Square last: ${num(sum)}² = ${out(P)}.`],
      sense: marked ? `Without the marks it would be ${num(sum ** 2)}, which is ${m} times as much. That's what the marks cost you.` : `If every way were marked, it would be only ${out(m * n * one ** 2)}, which is 1/${m * n} of that.`,
      proof: () => { const ends = Array.from({ length: marked ? m : 1 }, () => [] as Arrow[]); for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) ends[marked ? i : 0].push(timesArrow([arrow(a, 40), arrow(b, 75), arrow(c, 20)])); return ends.reduce((s, list) => s + chance(plusArrow(list)), 0); },
    };
  }
  if (kind === 2) {
    const m = r.int(3, 5), n = r.int(3, 6), k = r.int(1, n - 2), ways = (m - 1) * n + k, who = r.pick(["A tube behind hole 1 in the first wall", "A shield behind hole 1 in the first wall"]);
    return {
      question: `A wall has ${m} holes, and a second wall behind it has ${n}. ${who} only lets the ${thing}s get to ${k === 1 ? "one hole" : `${k} of the holes`} in the second wall. From the other holes in the first wall they can get to all ${n}. Nothing records which holes were used. How many arrows do you have to add for one spot on the screen?`,
      right: { value: ways, why: `There ${k === 1 ? "is 1 way" : `are ${k} ways`} through hole 1 and ${n} through each of the other ${m - 1}, so the total is ${k} + ${m - 1} × ${n} = ${ways}.` },
      wrong: [
        { value: m * n, why: `That would be right without the ${who.includes("tube") ? "tube" : "shield"}, but it cuts off ${n - k} of the ways through hole 1.`, mistake: "some-left-out", work: [`${m} × ${n} = ${m * n}`] },
        { value: m * k, why: `You let the ${who.includes("tube") ? "tube" : "shield"} act on all the holes, but it's only behind hole 1.`, mistake: "some-left-out", work: [`${m} × ${k} = ${m * k}`] },
        { value: (m - 1) * n, why: `You left out hole 1 completely, but ${k === 1 ? "one way" : `${k} ways`} through it ${k === 1 ? "is" : "are"} still open.`, mistake: "some-left-out", work: [`${m - 1} × ${n} = ${(m - 1) * n}`] },
        { value: m + n, why: "You added the holes. But each way uses one hole here and then one there.", mistake: "plus-for-times", work: [`${m} + ${n} = ${m + n}`] },
      ],
      typed: { unit: "arrows", hint: "Go hole by hole. How many ways are there from hole 1, and how many from each of the others?" },
      solution: ["“And then” only multiplies when every choice can follow every other one. Here it can't, so we count hole by hole.", `From hole 1 there ${k === 1 ? "is 1 way" : `are ${k} ways`} to go on.`, `From each of the other ${m - 1} holes there are ${n}: ${m - 1} × ${n} = ${(m - 1) * n}.`, `Going through hole 1 or one of the others is an “or,” so we add: ${k} + ${(m - 1) * n} = ${ways}.`],
      sense: `It has to be less than ${m} × ${n} = ${m * n}, which is what you'd get without the ${who.includes("tube") ? "tube" : "shield"}.`,
      proof: () => { let count = 0; for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) if (i > 1 || j <= k) count++; return count; },
    };
  }
  const walls = r.int(3, 10), holes = r.pick([2, 3, 4, 5, 10]), ways = holes ** walls;
  if (ways > 1e6 || walls === holes) return null;
  return {
    question: `You put up ${walls} walls, one behind the other, and cut ${holes} holes in each one. ${capital(an(thing))} goes from a source through all of them to one spot on a screen. How many ways are there, and so how many arrows to add?`,
    right: { value: ways, why: `There are ${holes} choices at each of the ${walls} walls, and the choices multiply. That's ${holes} to the power of ${walls}, which is ${num(ways)}.` },
    wrong: [
      { value: walls * holes, why: `That's how many holes there are in all. But each way picks one hole at every wall, so the choices multiply.`, mistake: "plus-for-times", work: [`${walls} × ${holes} = ${walls * holes}`] },
      { value: walls + holes, why: "You added the two numbers. But there's a new choice at every wall, and choices that follow one another multiply.", mistake: "plus-for-times", work: [`${walls} + ${holes} = ${walls + holes}`] },
      { value: ways / holes, why: "You left out one wall. Every wall brings one more factor.", mistake: "some-left-out", work: [`only ${walls - 1} factors of ${holes}: ${num(ways / holes)}`] },
    ],
    typed: { unit: "ways", hint: `One wall gives ${holes} ways. What does a second wall do to that number, and a third?` },
    solution: [`One wall gives ${holes} ways. After each of them there are ${holes} choices at the second wall, so now there are ${holes * holes}.`, `Every wall after that multiplies the number by ${holes} again.`, `After ${walls} walls that's ${holes} × ${holes} × … (${walls} times) = ${num(ways)} ways.`],
    sense: "With a thousand walls and a thousand holes in each, that number would have three thousand zeros. That's the sum over all paths, and it only works out because most of the arrows cancel.",
    proof: () => { let count = 1; for (let i = 0; i < walls; i++) { let next = 0; for (let j = 0; j < holes; j++) next += count; count = next; } return count; },
  };
};

// ---------- From the pieces to the chance ----------

const TWO_WAYS = [["reach a counter through one of two holes", "By way of hole 1", "by way of hole 2"], ["reach a counter by way of one of two mirrors", "By way of the first mirror", "by way of the second"], ["be scattered into a counter by one of two atoms", "By way of the first atom", "by way of the second"]] as const;

const waysToChance = (r: Random, level: Level): Made | null => {
  const thing = r.pick(THINGS);
  if (level === 1) {
    const kind = r.int(0, 2);
    if (kind === 0) {
      const a = r.pick([0.3, 0.4, 0.5, 0.6]), b = r.pick([0.1, 0.2, 0.3, 0.4]), same = r.chance(0.5), sum = tidy(same ? a + b : a - b), P = tidy(sum * sum), [story, one, two] = r.pick(TWO_WAYS);
      if (sum <= 0) return null;
      return {
        question: `${capital(an(thing))} can ${story}. ${one} the arrow is ${a} long, and ${two} it's ${b} long. Nothing tells which way it took, and at the counter the two arrows point ${same ? "the same way" : "in opposite directions"}. What's the chance of a click?`,
        right: { value: P, why: `Nothing tells the ways apart, so you ${same ? `add the arrows first: ${a} + ${b}` : `put the arrows together first, and they work against each other: ${a} − ${b}`} = ${num(sum)}. Squared, that's ${num(P)}.` },
        wrong: [
          { value: tidy(a * a + b * b), why: "You squared each arrow first and then added the chances. That's for ways you can tell apart.", mistake: "squared-too-soon", work: [`${a}² + ${b}² = ${num(tidy(a * a))} + ${num(tidy(b * b))} = ${num(tidy(a * a + b * b))}`] },
          { value: sum, why: "That's how long the total arrow is. The chance is its square.", mistake: "arrow-is-chance", work: [`${a} ${same ? "+" : "−"} ${b} = ${num(sum)}`] },
          { value: tidy((same ? a - b : a + b) ** 2), why: `The arrows point ${same ? "the same way, so they add" : "in opposite directions, so one cancels part of the other"}.`, mistake: "lost-angle", work: [`${a} ${same ? "−" : "+"} ${b} = ${num(tidy(same ? a - b : a + b))}`, `squared: ${num(tidy((same ? a - b : a + b) ** 2))}`] },
        ],
        typed: { unit: "", hint: "Nothing tells the ways apart, so what comes first, adding or squaring?" },
        solution: ["Both ways lead to the same end, and nothing tells them apart, so we add the arrows first.", `They point ${same ? "the same way" : "in opposite directions"}: ${a} ${same ? "+" : "−"} ${b} = ${num(sum)}.`, `The chance is the square: ${num(sum)}² = ${num(P)}.`],
        sense: `By themselves the ways would give ${num(tidy(a * a))} and ${num(tidy(b * b))}. Together they give ${same ? "more" : "less"} than the sum of those, because the arrows ${same ? "are in step" : "work against each other"}.`,
        proof: () => chance(plusArrow([arrow(a, 70), arrow(b, same ? 70 : 250)])),
      };
    }
    if (kind === 1) {
      const [top, below] = r.pick([[1, 2], [1, 4], [3, 4], [1, 3], [2, 3], [1, 6], [1, 8], [3, 8], [1, 5], [2, 5]] as const), wave = r.pick([0.04, 0.05, 0.1, 0.12, 0.2, 0.24, 0.4]), more = tidy((wave * top) / below), angle = (360 * top) / below;
      if (round(more, 3) !== more) return null;
      return {
        question: `Two paths take ${an(thing)} to the same spot. Its wavelength is ${wave} nm, and one path is ${num(more, 4)} nm longer than the other. By how many more degrees does the arrow turn on the longer path?`,
        right: { value: angle, why: `${num(more, 4)} nm is ${top}/${below} of the ${wave} nm wavelength. One wavelength is one full turn, 360°, so the arrow turns by ${num(angle)}° more.` },
        wrong: [
          { value: angle / 2, why: "You took a whole wavelength for half a turn. After one full wavelength the arrow has gone all the way around and points the way it did at the start.", mistake: "turns-and-waves", work: [`${top}/${below} × 180° = ${num(angle / 2)}°`] },
          { value: tidy(more / wave), why: "That's what fraction of a turn it is. The question asks for degrees, and a full turn has 360.", mistake: "stopped-early", work: [`${num(more, 4)} / ${wave} = ${num(tidy(more / wave))}`] },
          { value: (360 * below) / top, why: "You have the fraction upside down. A small difference turns the arrow only a little.", mistake: "turns-and-waves", work: [`${wave} / ${num(more, 4)} × 360° = ${num((360 * below) / top)}°`] },
        ],
        typed: { unit: "°", hint: "What fraction of a wavelength is the difference? One whole wavelength turns the arrow around once." },
        solution: ["An arrow turns once around for every wavelength of its path.", `The difference is ${num(more, 4)} / ${wave} = ${top}/${below} of a wavelength.`, `So on the longer path the arrow turns by another ${top}/${below} × 360° = ${num(angle)}°.`],
        sense: angle === 180 ? "Now the arrows point in opposite directions. If they're equally long, nothing arrives at that spot." : angle < 90 || angle > 270 ? "The two arrows still point mostly the same way, so more arrives than you'd get by adding the two chances." : angle === 90 || angle === 270 ? "At a right angle the two arrows neither help nor cancel each other." : "The two arrows point mostly against each other, so less arrives than you'd get by adding the two chances.",
        proof: () => { let turned = 0; for (let i = 0; i < 1000; i++) turned += ((more / 1000) * TURN) / wave; return turned / RAD; },
      };
    }
    const k = r.pick([2, 3, 4, 5, 10]), near = r.pick([1, 2, 3, 5]), closer = r.chance(0.35), far = near * k, base = r.pick([1, 2, 3, 4, 5, 6, 8, 9]) * k * k * r.pick([1, 10]), [from, to] = closer ? [far, near] : [near, far], given = closer ? base / (k * k) : base, right = closer ? base : base / (k * k);
    return {
      question: `A small source sends ${thing}s out evenly in all directions. A counter ${from === 1 ? "1 meter" : `${from} meters`} away clicks ${many(given, "time")} a minute. How many times a minute would it click ${to === 1 ? "1 meter" : `${to} meters`} away?`,
      right: { value: right, why: `${closer ? `It's ${k} times closer` : `It's ${k} times as far away`}, so the arrow is ${closer ? `${k} times as long` : `1/${k} as long`}, and the count is ${closer ? `${k * k} times as big` : `1/${k * k} as big`}.` },
      wrong: [
        { value: closer ? given * k : given / k, why: "That's how the length of the arrow changes. The count goes as its square.", mistake: "arrow-is-chance", work: [`${num(given)} ${closer ? "×" : "/"} ${k} = ${num(closer ? given * k : given / k)}`] },
        { value: closer ? given * k ** 4 : given / k ** 4, why: "You used 1/r² for the arrow and then squared it again. The arrow goes as 1/r, and the count as 1/r².", mistake: "arrow-is-chance", work: [`${k} × ${k} × ${k} × ${k} = ${num(k ** 4)}`, `${num(given)} ${closer ? "×" : "/"} ${num(k ** 4)} = ${num(closer ? given * k ** 4 : given / k ** 4)}`] },
      ],
      typed: { unit: "a minute", hint: "The arrow goes as 1 divided by the distance. So how does the count go?" },
      solution: [`In empty space the arrow's length goes as 1/r. ${closer ? `At 1/${k} of the distance it's ${k} times as long` : `At ${k} times the distance it's 1/${k} as long`}.`, `The count goes as the square of the arrow, and ${k} × ${k} = ${k * k}, so it's ${closer ? `${k * k} times as big` : `1/${k * k} as big`}.`, `${num(given)} ${closer ? "×" : "/"} ${k * k} = ${num(right)} a minute.`],
      sense: "Think of a sphere around the source. Everything the source sends out passes through it, and at twice the distance that's spread over four times the area.",
      proof: () => (given * (4 * Math.PI * from * from)) / (4 * Math.PI * to * to),
    };
  }
  if (level === 2) {
    const kind = r.int(0, 2);
    if (kind === 2) {
      const [i, j] = r.pick([[2, 1], [3, 1], [3, 2], [4, 1], [4, 3], [5, 2], [5, 3], [5, 4], [6, 1]] as const), u = r.pick([1, 2, 3, 4, 5, 10]), same = r.chance(0.5), n1 = i * i * u, n2 = j * j * u, both = (same ? i + j : i - j) ** 2 * u, [story] = r.pick(TWO_WAYS), swap = r.chance(0.5);
      return {
        question: `${capital(`${thing}s`)} can ${story}, and nothing tells which way they took. With only the first way open the counter clicks ${many(swap ? n2 : n1, "time")} a minute, and with only the second open it clicks ${many(swap ? n1 : n2, "time")}. At the counter the two arrows point ${same ? "the same way" : "in opposite directions"}. How many clicks a minute do you get with both ways open?`,
        right: { value: both, why: `Counts go as the squares of the arrows, so the arrows are in the ratio ${swap ? `${j} to ${i}` : `${i} to ${j}`}. ${same ? `Pointing the same way they give ${i} + ${j} = ${i + j}` : `Pointing in opposite directions they give ${i} − ${j} = ${i - j}`}, and ${same ? i + j : i - j}² × ${u} = ${num(both)}.` },
        wrong: [
          { value: n1 + n2, why: "You added the counts. That would be right if something told the two ways apart.", mistake: "squared-too-soon", work: [`${num(n1)} + ${num(n2)} = ${num(n1 + n2)}`] },
          { value: (same ? i - j : i + j) ** 2 * u, why: `The arrows point ${same ? "the same way, but you subtracted them" : "in opposite directions, but you added them"}.`, mistake: "lost-angle", work: [`(${i} ${same ? "−" : "+"} ${j})² × ${u} = ${num((same ? i - j : i + j) ** 2 * u)}`] },
          same ? { value: 2 * (n1 + n2), why: "Four times one way is only right when both ways are equally strong. Take the square root of each count to get the arrows.", mistake: "arrow-is-chance", work: [`2 × (${num(n1)} + ${num(n2)}) = ${num(2 * (n1 + n2))}`] } : { value: n1 - n2, why: "You subtracted the counts. It's the arrows that work against each other, so take the square roots first.", mistake: "arrow-is-chance", work: [`${num(n1)} − ${num(n2)} = ${num(n1 - n2)}`] },
        ],
        typed: { unit: "a minute", hint: "A count goes as the square of the arrow. How long are the two arrows compared with each other?" },
        solution: [`The counts are squares. ${num(n1)} = ${i}² × ${u} and ${num(n2)} = ${j}² × ${u}, so the arrows are in the ratio ${i} to ${j}.`, `They point ${same ? "the same way" : "in opposite directions"}: ${i} ${same ? "+" : "−"} ${j} = ${same ? i + j : i - j}.`, `Square that and put the ${u} back in: ${same ? i + j : i - j}² × ${u} = ${num(both)} a minute.`],
        sense: `If you could tell the ways apart, you'd get ${num(n1 + n2)}. ${same ? "Here it's more, because the arrows are in step" : "Here it's less, because the arrows work against each other"}. At other places it's the other way around.`,
        proof: () => chance(plusArrow([arrow(Math.sqrt(n1), 10), arrow(Math.sqrt(n2), same ? 10 : 190)])),
      };
    }
    const lengths = r.some([0.3, 0.4, 0.5, 0.6, 0.7, 0.8], 3), [a, b, c] = lengths, d = r.pick([0.2, 0.3, 0.4, 0.5, 0.6]), one = tidy(a * b), two = tidy(c * d), angle = kind === 0 ? r.pick([0, 180]) : r.pick([60, 90, 90, 120]), cos = cosOf(angle), squares = tidy(one * one + two * two), P = tidy(squares + 2 * one * two * cos);
    if (P < 0.002 || (angle === 180 && Math.abs(one - two) < 0.03)) return null;
    const a1 = r.int(1, 6) * 10, a2 = r.int(1, 6) * 10, first = a1 + a2, c1 = r.int(1, 8) * 10, c2 = first + angle - c1, [story, way1, way2] = r.pick(TWO_WAYS);
    if (c2 < 10) return null;
    const pieces = kind === 1, sum = tidy(Math.sqrt(P));
    return {
      question: `${capital(an(thing))} can ${story}, and nothing tells which way it took. ${way1} the two pieces have arrows ${a} and ${b} long${pieces ? `, at ${a1}° and ${a2}°` : ""}. ${capital(way2)} they're ${c} and ${d} long${pieces ? `, at ${c1}° and ${c2}°` : ""}. ${pieces ? "" : `At the counter the two arrows point ${angle ? "in opposite directions" : "the same way"}. `}What's the chance of a click?${angle === 60 || angle === 120 ? ` (cos ${angle}° = ${num(cos)})` : ""}`,
      right: { value: P, why: `Multiply along each way: ${a} × ${b} = ${num(one)} and ${c} × ${d} = ${num(two)}. ${pieces ? `The two arrows are ${angle}° apart, so the square of the total is ${num(tidy(one * one))} + ${num(tidy(two * two))}${cos ? ` ${cos < 0 ? "−" : "+"} ${num(tidy(Math.abs(2 * one * two * cos)))}` : ""} = ${num(P)}.` : `Together they give ${num(Math.max(one, two))} ${angle ? "−" : "+"} ${num(Math.min(one, two))} = ${num(sum)}, and squared that's ${num(P)}.`}` },
      wrong: [
        ...(cos ? [{ value: squares, why: "You squared each way by itself. Nothing tells the ways apart, so you have to add the arrows first.", mistake: "squared-too-soon", work: [`${num(one)}² + ${num(two)}² = ${num(squares)}`] }] : []),
        ...(pieces ? [{ value: tidy((one + two) ** 2), why: `You added the lengths as if the arrows pointed the same way, but they're ${angle}° apart.`, mistake: "lost-angle", work: [`(${num(one)} + ${num(two)})² = ${num(tidy((one + two) ** 2))}`] }] : []),
        { value: sum, why: "That's how long the total arrow is. The chance is its square.", mistake: "arrow-is-chance", work: [`the arrow is ${num(sum)} long`] },
        { value: tidy(one * one), why: "That would be the chance with only the first way open. The second one has an arrow too.", mistake: "some-left-out", work: [`${num(one)}² = ${num(tidy(one * one))}`] },
        { value: tidy(((a + b) * (c + d)) ** 2), why: "The pieces along one way multiply, and the two ways add. You did it the other way around.", mistake: "plus-for-times", work: [`(${a} + ${b}) × (${c} + ${d}) = ${num(tidy((a + b) * (c + d)))}`] },
      ],
      typed: { unit: "", hint: "Multiply along each way. Then add the two ways, using the angle between them, and square last." },
      solution: [
        `Along the first way, multiply the lengths, ${a} × ${b} = ${num(one)}${pieces ? `, and add the angles, ${a1}° + ${a2}° = ${first}°` : ""}.`,
        `The second way gives ${c} × ${d} = ${num(two)}${pieces ? `, at ${c1}° + ${c2}° = ${c1 + c2}°` : ""}.`,
        ...(pieces ? [`The arrows are ${angle}° apart. ${angle === 90 ? "At a right angle, Pythagoras gives us the square of the total right away" : "The square of the total is a² + b² + 2 a b cos δ"}: ${num(tidy(one * one))} + ${num(tidy(two * two))}${cos ? ` ${cos < 0 ? "−" : "+"} 2 × ${num(one)} × ${num(two)} × ${num(Math.abs(cos))}` : ""} = ${num(P)}.`, "That's already the square of the length, so it's the chance."]
          : [`Nothing tells the ways apart, so we add the arrows. They point ${angle ? "in opposite directions" : "the same way"}, so the total is ${num(sum)} long.`, `Square last: ${num(sum)}² = ${num(P)}.`]),
      ],
      sense: cos === 0 ? "At a right angle you get the same result as if you could tell the ways apart." : `If you could tell the ways apart, you'd get ${num(squares)}. The angle makes it ${cos > 0 ? "more" : "less"}.`,
      proof: () => chance(plusArrow(pieces ? [timesArrow([arrow(a, a1), arrow(b, a2)]), timesArrow([arrow(c, c1), arrow(d, c2)])] : [timesArrow([arrow(a, 20), arrow(b, 35)]), timesArrow([arrow(c, 40), arrow(d, 15 + angle)])])),
    };
  }
  const kind = r.int(0, 3);
  if (kind === 0) {
    const wave = r.pick([0.04, 0.05, 0.06, 0.1]), d = r.pick([200, 250, 400, 500]), L = r.pick([0.2, 0.3, 0.5, 1]), stripe = (wave * L * 1e6) / d, [top, below, times] = r.pick([[1, 6, 3], [1, 4, 2], [1, 3, 1], [2, 3, 1], [3, 4, 2], [5, 6, 3], [1, 1, 4]] as const), x = tidy((stripe * top) / below), n = r.pick([20, 30, 40, 50, 60, 80, 100]), shown = Number(x.toPrecision(4));
    if (Math.abs(shown - x) > 1e-9) return null;
    const more = tidy((d * x) / (L * 1e6)), waves = tidy(more / wave), angle = (360 * top) / below;
    return {
      question: `Electrons with a wavelength of ${wave} nm go through two holes ${d} nm apart and land on a screen ${L} m away. With one hole open, a counter near the middle clicks ${n} times a minute, wherever you put it. Now both holes are open, and nothing records which one was used. How many times a minute does it click at x = ${num(x, 4)} micrometers from the middle? (One path is d x/L longer than the other.)`,
      right: { value: n * times, why: `d x/L = ${num(more, 4)} nm is ${waves === 1 ? "one whole wavelength" : `${num(waves)} of a wavelength`}, so the arrows are ${num(angle)}° apart. If each is 1 long, the square of the total is 1 + 1 + 2 cos ${num(angle)}° = ${times}, and ${times} × ${n} = ${num(n * times)}.` },
      wrong: [
        { value: 2 * n, why: "You added the counts for the two holes. But then you'd get the same count everywhere, with no stripes.", mistake: "squared-too-soon", work: [`${n} + ${n} = ${2 * n}`] },
        { value: 4 * n, why: "That's the count in the middle, where both paths are equally long. Here one arrow has turned compared with the other.", mistake: "lost-angle", work: [`(1 + 1)² × ${n} = ${4 * n}`] },
        { value: tidy(n * (2 + 2 * cosOf(angle / 2))), why: "You took a whole wavelength for half a turn. An extra wavelength turns the arrow all the way around, by 360°.", mistake: "turns-and-waves", work: [`${num(waves)} × 180° = ${num(angle / 2)}°`, `2 + 2 cos ${num(angle / 2)}° = ${num(tidy(2 + 2 * cosOf(angle / 2)))}`] },
      ],
      typed: { unit: "a minute", hint: "How many wavelengths longer is one path? That tells you the angle between the two arrows." },
      solution: [`One path is longer by d x/L = ${d} nm × ${num(x, 4)} × 10⁻⁶ m / ${L} m = ${num(more, 4)} nm.`, `That's ${num(more, 4)} / ${wave} = ${num(waves)} ${waves === 1 ? "wavelength" : "of a wavelength"}, so one arrow has turned ${num(waves)} × 360° = ${num(angle)}° more than the other.`, `Let each arrow be 1 long. Then the square of the total is 1 + 1 + 2 cos ${num(angle)}° = 2 ${cosOf(angle) < 0 ? "−" : "+"} ${num(Math.abs(2 * cosOf(angle)))} = ${times}.`, `One hole alone gives 1, and that's ${n} clicks. So now we get ${times} × ${n} = ${num(n * times)} a minute.`],
      sense: `As you move along the screen, the count goes back and forth between 0 and ${num(4 * n)}. The bright stripes are ${num(stripe)} micrometers apart.`,
      proof: () => { const [r1, r2] = [Math.hypot(L, x * 1e-6 + d * 5e-10), Math.hypot(L, x * 1e-6 - d * 5e-10)], extra = (2 * d * 1e-9 * x * 1e-6) / (r1 + r2); return n * chance(plusArrow([arrow(1, (360 * extra) / (wave * 1e-9)), arrow(1)])); },
    };
  }
  if (kind === 1) {
    const [part, arrowPart] = r.pick([[10000, 0.01], [2500, 0.02], [400, 0.05], [100, 0.1], [25, 0.2], [625, 0.04]] as const), strong = r.pick([1000, 2000, 5000, 10000, 40000]), more = r.chance(0.5), right = tidy(((more ? 1 + arrowPart : 1 - arrowPart) ** 2 - 1) * strong), size = Math.abs(right), weak = strong / part;
    if (weak < 0.1) return null;
    return {
      question: `A counter gets ${num(strong)} ${thing}s an hour along a strong path. There's also a very weak path, which would bring only ${num(weak)} an hour by itself. Nothing tells the two apart. You change the length of the weak path a little, so that its arrow turns. What's the most by which the hourly count can ${more ? "rise above" : "fall below"} ${num(strong)}?`,
      right: { value: size, why: `The weak count is 1/${num(part)} of the strong one, so the weak arrow is 1/${num(1 / arrowPart)} = ${arrowPart} as long. ${more ? `(1 + ${arrowPart})²` : `(1 − ${arrowPart})²`} = ${num(tidy((more ? 1 + arrowPart : 1 - arrowPart) ** 2), 6)}, and that's ${num(size)} ${more ? "more" : "fewer"} an hour.` },
      wrong: [
        { value: weak, why: `You ${more ? "added the weak count" : "subtracted the weak count"}. But we put arrows together before we square, and the weak arrow is ${arrowPart} of the strong one, not 1/${num(part)} of it.`, mistake: "squared-too-soon", work: [`${num(strong)} ${more ? "+" : "−"} ${num(weak)}, so a change of ${num(weak)}`] },
        { value: strong * arrowPart, why: "You counted the product of the two arrows once. When you multiply out the square, it shows up twice.", mistake: "some-left-out", work: [`${arrowPart} × ${num(strong)} = ${num(strong * arrowPart)}`] },
        { value: tidy((more ? 1 + arrowPart : 1 - arrowPart) ** 2 * strong), why: `That's the whole count. The question asks how far it is ${more ? "above" : "below"} ${num(strong)}.`, mistake: "stopped-early", work: [`${num(strong)} × ${num(tidy((more ? 1 + arrowPart : 1 - arrowPart) ** 2), 6)} = ${num(tidy((more ? 1 + arrowPart : 1 - arrowPart) ** 2 * strong), 6)}`] },
      ],
      typed: { unit: "an hour", hint: "Go from the counts to the arrows. How long is the weak one compared with the strong one?" },
      solution: [`The counts are in the ratio ${num(part)} to 1. The arrows are their square roots, so they're in the ratio ${num(1 / arrowPart)} to 1.`, `Let the strong arrow be 1 long. Then the weak one is ${arrowPart} long.`, `The count ${more ? "is highest when they point the same way" : "is lowest when they point in opposite directions"}: 1 ${more ? "+" : "−"} ${arrowPart} = ${num(more ? 1 + arrowPart : tidy(1 - arrowPart), 5)}, and squared that's ${num(tidy((more ? 1 + arrowPart : 1 - arrowPart) ** 2), 6)}.`, `That's ${num(size / strong, 4)} ${more ? "above" : "below"} 1, and ${num(size / strong, 4)} × ${num(strong)} = ${num(size)}.`],
      sense: `By itself the weak path brings ${num(weak)} an hour, but together with the strong one it changes the count by ${num(size)}. That's why physicists look for very faint things by letting them interfere with strong ones.`,
      proof: () => { let best = 0; for (let i = 0; i <= 720; i++) best = more ? Math.max(best, chance(plusArrow([arrow(1), arrow(arrowPart, i / 2)])) - 1) : Math.max(best, 1 - chance(plusArrow([arrow(1), arrow(arrowPart, i / 2)]))); return best * strong; },
    };
  }
  if (kind === 2) {
    const [r1, r2] = r.pick([[1, 2], [2, 3], [1, 3], [3, 4], [2, 4], [3, 6], [4, 5], [2, 5], [3, 5], [4, 6]] as const), half = r.chance(0.5), whole = r.pick([10, 20, 25, 40, 50]), wave = round((r2 - r1) / (whole + (half ? 0.5 : 0)), 4), lcm = r1 % 2 === 0 && r2 % 2 === 0 ? (r1 * r2) / 2 : r1 * r2, base = lcm * lcm * r.pick([1, 2, 3, 4, 5]), sign = half ? -1 : 1, right = tidy(base * (1 / r1 + sign / r2) ** 2);
    const count = (r2 - r1) / wave, over = (q: number) => (q === 1 ? "1" : `1/${q}`), share = (q: number) => (q === 1 ? num(base) : `${num(base)}/${q}`);
    if (Math.abs(count - whole - (half ? 0.5 : 0)) > 0.004 || base > 40000) return null;
    return {
      question: `Two small microwave transmitters run in step. With only one of them on, a receiver 1 m away from it shows ${num(base)} units, which count the photons that arrive. Now both are on, and the receiver is ${r1} m from one and ${r2} m from the other. Nothing tells which transmitter a photon came from. The wavelength is ${num(wave * 100, 4)} cm. How many units does it show?`,
      right: { value: right, why: `The arrows are ${over(r1)} and ${over(r2)} long. The paths differ by ${r2 - r1} m, which is ${num(whole + (half ? 0.5 : 0))} wavelengths, so the arrows point ${half ? "in opposite directions" : "the same way"}. (${over(r1)} ${half ? "−" : "+"} ${over(r2)})² × ${num(base)} = ${num(right)}.` },
      wrong: [
        { value: tidy(base * (1 / r1 ** 2 + 1 / r2 ** 2)), why: "You worked out both counts and added them. Nothing tells the transmitters apart, so the arrows add first.", mistake: "squared-too-soon", work: [`${share(r1 * r1)} + ${share(r2 * r2)} = ${num(tidy(base * (1 / r1 ** 2 + 1 / r2 ** 2)))}`] },
        { value: tidy(base * (1 / r1 - sign / r2) ** 2), why: half ? `After ${num(whole + 0.5)} wavelengths there's half a wavelength left over, so the arrows point in opposite directions.` : `Each of the ${whole} whole wavelengths turns the arrow all the way around, so it ends up pointing the same way as before.`, mistake: "turns-and-waves", work: [`(${over(r1)} ${half ? "+" : "−"} ${over(r2)})² × ${num(base)} = ${num(tidy(base * (1 / r1 - sign / r2) ** 2))}`] },
        { value: tidy(base * (1 / r1 ** 2 + sign / r2 ** 2) ** 2), why: "You let the arrows shrink as 1/r². That's how the count shrinks, but the arrow goes as 1/r.", mistake: "arrow-is-chance", work: [`(${over(r1 * r1)} ${half ? "−" : "+"} ${over(r2 * r2)})² × ${num(base)} = ${num(tidy(base * (1 / r1 ** 2 + sign / r2 ** 2) ** 2))}`] },
      ],
      typed: { unit: "units", hint: "You need two things: how long each arrow is, which goes as 1/r, and how many wavelengths the two paths differ by." },
      solution: [`An arrow's length goes as 1/r. If it's 1 at a distance of 1 m, the two arrows are ${over(r1)} and ${over(r2)} long.`, `For the angle, the paths differ by ${r2 - r1} m, which is ${num((r2 - r1) * 100)} / ${num(wave * 100, 4)} = ${num(whole + (half ? 0.5 : 0))} wavelengths. ${half ? "Half a wavelength is left over, so the arrows point in opposite directions." : "That's a whole number, so the arrows point the same way."}`, `Put them together: ${over(r1)} ${half ? "−" : "+"} ${over(r2)} = ${num(1 / r1 + sign / r2, 4)}.`, `Square that and multiply by the count at 1 m: ${num((1 / r1 + sign / r2) ** 2, 4)} × ${num(base)} = ${num(right)}.`],
      sense: `The nearer transmitter alone would give ${num(base / r1 ** 2)}, and the farther one ${num(base / r2 ** 2)}. ${half ? "Together they give less than the nearer one alone." : "Together they give more than the sum of the two."}`,
      proof: () => base * chance(plusArrow([arrow(1 / r1, (360 * r1) / wave), arrow(1 / r2, (360 * r2) / wave)])),
    };
  }
  const [top, below, times, total] = r.pick([[1, 6, 4, 2], [1, 4, 1, 1], [1, 2, 1, -1], [1, 1, 9, 3], [5, 6, 4, 2], [3, 4, 1, 1], [2, 1, 9, 3]] as const), n = r.pick([10, 15, 20, 25, 30, 40, 50, 60]), angle = (360 * top) / below, cos = cosOf(angle), part = top % below === 0 ? many(top / below, "whole wavelength") : `${top}/${below} of a wavelength`;
  return {
    question: `A wall has three equal holes in a row. ${capital(an(thing))} can go through any of them, and nothing records which. At one spot on the screen, each hole by itself would give ${n} clicks an hour. From one hole to the next, the path gets longer by ${part}. How many clicks an hour do you get with all three open?`,
    right: { value: n * times, why: `Each arrow is turned by ${num(angle)}° compared with the one before. ${total === 3 ? "So all three point the same way. Together they're 3 long, and squared that's 9." : `The two outer ones together point along the middle one and give 2 cos ${num(angle)}° = ${num(2 * cos)}. With the middle one that's ${num(1 + 2 * cos)}, and squared it's ${times}.`} So we get ${times} × ${n} = ${num(times * n)}.` },
    wrong: [
      { value: 3 * n, why: "You added the three counts. That's only right if something tells the holes apart.", mistake: "squared-too-soon", work: [`3 × ${n} = ${3 * n}`] },
      total === 3 ? { value: n, why: "You let two of the arrows cancel. But a whole wavelength brings an arrow back to where it was, so all three point the same way.", mistake: "turns-and-waves", work: ["1 + 1 − 1 = 1"] } : { value: 9 * n, why: `You laid all three in one line, but each one is turned by ${num(angle)}° compared with its neighbor.`, mistake: "lost-angle", work: [`3² × ${n} = ${9 * n}`] },
      ...(cos > -1 ? [{ value: tidy(n * (2 + 2 * cos)), why: "That's what two neighboring holes give. The third one has an arrow as well.", mistake: "some-left-out", work: [`2 holes: (2 + 2 cos ${num(angle)}°) × ${n} = ${num(tidy(n * (2 + 2 * cos)))}`] }] : []),
      ...(total === 2 ? [{ value: 2 * n, why: "The three arrows do add up to 2. But the count goes as the square of that.", mistake: "arrow-is-chance", work: [`2 × ${n} = ${2 * n}`] }] : []),
    ],
    typed: { unit: "an hour", hint: "Lay three arrows of length 1 tip to tail, each turned a bit further than the last. Then measure everything along the middle one." },
    solution: [`One wavelength is a full turn, so ${part} ${top > below ? "turn" : "turns"} the arrow by ${num(angle)}°${angle >= 360 ? ", and it ends up pointing the same way as before" : ""}.`, `Turn the paper so the middle arrow points to the right. Then the other two are at +${num(angle)}° and −${num(angle)}°.`, "The up and down parts of those two cancel, and the part to the right is cos δ for each.", `So the sum is 1 + 2 cos ${num(angle)}° = 1 ${cos < 0 ? "−" : "+"} ${num(Math.abs(2 * cos))} = ${num(1 + 2 * cos)}, and squared that's ${times}.`, `One hole alone gives ${n}, so all three give ${times} × ${n} = ${num(times * n)} an hour.`],
    sense: times < 3 ? "So at some spots, three open holes bring fewer clicks than you'd get by adding up the three holes separately." : "In the brightest directions, three holes give 9 times as much as one. In others they give nothing at all.",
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
        question: `A lamp shines on two holes, and each electron that goes through scatters one photon. ${wrong} in 100 of the photons ${wrong === 1 ? "goes" : "go"} into the detector at the wrong hole. How long is the arrow for a photon to go into the ${near ? "right" : "wrong"} detector?`,
        right: { value: size, why: `The share of the photons is the square of the arrow. Here it's ${num(share)}, so the arrow is √${num(share)} = ${num(size)} long.` },
        wrong: [
          { value: share, why: "That's the chance. The arrow is its square root, and that's always bigger when the chance is less than 1.", mistake: "arrow-is-chance", work: [`${near ? 100 - wrong : wrong} / 100 = ${num(share)}`] },
          { value: other, why: `That's the arrow for the ${near ? "wrong" : "right"} detector.`, mistake: "wrong-end-first", work: [`√${num(1 - share)} = ${num(other)}`] },
          { value: near ? 1 - Math.sqrt(1 - share) : share ** 2, why: near ? "You subtracted the other arrow from 1. But it's the squares that add up to 1, not the arrows." : "You squared the share. To get from a chance to its arrow, you take the square root.", mistake: "arrow-is-chance", work: [near ? `1 − ${num(other)} = ${num(1 - other)}` : `${num(share)}² = ${num(share ** 2)}`] },
        ],
        typed: { unit: "", hint: "The square of the arrow gives the share of the photons. So how do you get from the share to the arrow?" },
        solution: [`Out of 100 photons, ${near ? 100 - wrong : wrong} ${!near && wrong === 1 ? "goes" : "go"} there, so the chance is ${num(share)}.`, "A chance is the square of an arrow, so the arrow is the square root of the chance.", `√${num(share)} = ${num(size)}.`],
        sense: `The two squares have to add up to 1, and they do: ${num(share)} + ${num(tidy(1 - share))} = 1.`,
        proof: () => solve((q) => q * q - share, 0, 1),
      };
    }
    const f1 = r.pick([1, 2, 3, 4, 5, 6]), f2 = r.pick([1, 2, 3, 4, 5]) * r.sign(), unitless = `φ₁ = ${num(f1)} and φ₂ = ${num(f2)}`;
    if (kind === 1) {
      const [a, b] = r.pick(LAMPS), D = r.pick([1, 2] as const), first = D === 1 ? a : b, second = D === 1 ? b : a, right = tidy(first * f1 + second * f2);
      if (Math.abs(right) < 0.1) return null;
      return {
        question: `There's a lamp behind two holes, with detector D₁ at hole 1 and D₂ at hole 2. At one spot on the screen the electron's arrows are ${unitless}. The arrow for a photon to go to the detector at its own hole is a = ${a}, and to the other one it's b = ${b}. What's the arrow for the end "electron at this spot, photon in D${D === 1 ? "₁" : "₂"}"?`,
        right: { value: right, why: `By way of hole 1 the photon goes to its ${D === 1 ? "near" : "far"} detector, which gives ${first} φ₁. By way of hole 2 it goes to its ${D === 1 ? "far" : "near"} one, which gives ${second} φ₂. It's the same end, so add: ${both(first, f1, second, f2)} = ${num(right)}.` },
        wrong: [
          { value: tidy(second * f1 + first * f2), why: `You swapped near and far. D${D === 1 ? "₁" : "₂"} is the near detector for hole ${D}, so a goes with φ${D === 1 ? "₁" : "₂"}.`, mistake: "wrong-end-first", work: [`${second} × ${f1} + ${first} × ${signed(f2)} = ${num(tidy(second * f1 + first * f2))}`] },
          { value: tidy(D === 1 ? a * f1 : a * f2), why: `You only counted the hole next to D${D === 1 ? "₁" : "₂"}. A photon from the other hole can get in there too.`, mistake: "some-left-out", work: [`${a} × ${signed(D === 1 ? f1 : f2)} = ${num(tidy(D === 1 ? a * f1 : a * f2))}`] },
          { value: right * right, why: "That's the chance for this end. The question asks for its arrow.", mistake: "arrow-is-chance", work: [`${signed(right)}² = ${num(right * right)}`] },
        ],
        typed: { unit: "", hint: `There are two ways to this end, through hole 1 and through hole 2. For which of them is D${D === 1 ? "₁" : "₂"} the near detector?` },
        solution: [`The electron goes through hole 1, and then its photon goes into D${D === 1 ? "₁" : "₂"}: ${first} × ${f1} = ${num(tidy(first * f1))}.`, `Or the electron goes through hole 2, and then its photon goes into D${D === 1 ? "₁" : "₂"}: ${second} × ${signed(f2)} = ${num(tidy(second * f2))}.`, `Either way, the electron and the photon end up in the same places. So we add: ${both(first, f1, second, f2)} = ${num(right)}.`],
        sense: "If b were zero, only the hole next to this detector would count, and a flash there would tell you for sure which hole it was.",
        proof: () => { const ways = [{ hole: 1, size: f1 }, { hole: 2, size: f2 }]; return ways.reduce((s, w) => s + w.size * (w.hole === D ? a : b), 0); },
      };
    }
    const lamp = r.pick(["perfect", "none", "blind"] as const), apart = f1 * f1 + f2 * f2, together = (f1 + f2) ** 2, right = lamp === "perfect" ? apart : together;
    if (together === 0 || f1 * f2 === 0) return null;
    return {
      question: `At one spot behind two holes, the electron's arrows are ${unitless}. ${lamp === "perfect" ? "A lamp shines on the holes, and each flash tells you for certain which hole was used." : lamp === "none" ? "There's no lamp, and nothing records which hole was used." : "A lamp shines on the holes, but the wavelength of its light is much longer than the distance between them. Every electron gets hit, but the flash goes into either detector equally often, whichever hole was used."} How big is the chance at this spot, in the same units?`,
      right: { value: right, why: lamp === "perfect" ? `The flash tells the ways apart, so square each arrow first: ${f1}² + ${signed(f2)}² = ${apart}.` : `Nothing tells the ways apart, so add first: ${f1} ${f2 < 0 ? "−" : "+"} ${Math.abs(f2)} = ${num(f1 + f2)}, and squared that's ${together}.` },
      wrong: [
        { value: lamp === "perfect" ? together : apart, why: lamp === "perfect" ? "You added the arrows first. That's only right when no flash gives away the hole." : lamp === "none" ? "You squared each arrow by itself. That's only right when something gives away the hole." : "It's true that every electron was hit. But the flash says nothing about the hole, so the arrows add as if there were no lamp.", mistake: lamp === "perfect" ? "added-too-soon" : lamp === "none" ? "squared-too-soon" : "blamed-the-hit", work: [lamp === "perfect" ? `(${f1} ${f2 < 0 ? "−" : "+"} ${Math.abs(f2)})² = ${together}` : `${f1}² + ${signed(f2)}² = ${apart}`] },
        { value: (f1 - f2) ** 2, why: "You turned the second arrow around. Check its sign.", mistake: "lost-angle", work: [`${f1} ${f2 < 0 ? "+" : "−"} ${Math.abs(f2)} = ${num(f1 - f2)}`, `squared: ${(f1 - f2) ** 2}`] },
        { value: f1 * f1, why: "That's the chance if only hole 1 were open.", mistake: "some-left-out", work: [`${f1}² = ${f1 * f1}`] },
      ],
      typed: { unit: "", hint: "Is anything left behind that tells which hole it was? If so, square first. If not, add first." },
      solution: [lamp === "perfect" ? "Each flash tells you the hole for certain, so there are two different ends." : lamp === "none" ? "Nothing records which hole was used, so both holes lead to the same end." : "The flash is equally likely in either detector, so it says nothing about the hole.", lamp === "perfect" ? `Square each arrow: ${f1 * f1} and ${f2 * f2}.` : `Add the arrows: ${f1} ${f2 < 0 ? "−" : "+"} ${Math.abs(f2)} = ${num(f1 + f2)}.`, lamp === "perfect" ? `Add the chances: ${f1 * f1} + ${f2 * f2} = ${apart}.` : `Square last: ${signed(f1 + f2)}² = ${together}.`],
      sense: lamp === "blind" ? "What wipes out the stripes isn't the hit, but what it gives away. Here it gives away nothing." : `${lamp === "perfect" ? "Without the lamp" : "With a perfect lamp"} you'd get ${lamp === "perfect" ? together : apart} at this spot.`,
      proof: () => { const [a, b] = lamp === "perfect" ? [1, 0] : [Math.SQRT1_2, Math.SQRT1_2]; return (a * f1 + b * f2) ** 2 + (a * f2 + b * f1) ** 2; },
    };
  }
  if (level === 2) {
    const kind = r.int(0, 2);
    if (kind === 1) {
      const wrong = r.pick([1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30, 35, 40]), [a, b] = [Math.sqrt(1 - wrong / 100), Math.sqrt(wrong / 100)], left = 200 * a * b, hills = r.pick(["There's a lamp behind two holes", "Two holes are lit by a lamp with a fairly long wavelength", "Two holes have a lamp between them, seen through a blurry lens"]);
      return {
        question: `${hills}. Each electron gives one flash, and ${wrong} in 100 flashes ${wrong === 1 ? "ends" : "end"} up in the detector at the wrong hole. How much is left of the stripes, as a percentage of the full stripes without a lamp?`,
        right: { value: left, why: `The lamp multiplies the stripes by 2 a b. Here a = √${num(1 - wrong / 100)} = ${num(a)} and b = √${num(wrong / 100)} = ${num(b)}, so 2 a b = ${num(left / 100)}, or ${num(left)} percent.` },
        wrong: [
          { value: 2 * wrong, why: `You let the stripes come back in proportion to the wrong flashes. But they go by the arrows, and the arrow for the wrong detector is ${num(b)}, much more than ${num(wrong / 100)}.`, mistake: "counts-evenly", work: [`2 × ${wrong} = ${2 * wrong} percent`] },
          { value: wrong, why: "That's how often the flash is wrong. The stripes depend on the product of the two arrows, a and b.", mistake: "counts-evenly", work: [`${many(wrong, "wrong flash", "wrong flashes")} in 100, ${wrong} percent of the stripes`] },
          { value: (200 * wrong * (100 - wrong)) / 1e4, why: "You multiplied the two shares. The arrows are their square roots.", mistake: "arrow-is-chance", work: [`2 × ${num(1 - wrong / 100)} × ${num(wrong / 100)} = ${num((2 * wrong * (100 - wrong)) / 1e4)}`] },
          { value: left / 2, why: "That's a b. You need it twice, once for a flash in D₁ and once for a flash in D₂.", mistake: "some-left-out", work: [`${num(a)} × ${num(b)} = ${num(a * b)}`] },
        ],
        typed: { unit: "percent", hint: "Go from the shares to the arrows a and b. Then 2 a b tells you what's left." },
        solution: [`The shares are the squares of the arrows: a² = ${num(1 - wrong / 100)} and b² = ${num(wrong / 100)}.`, `So a = ${mid(a)} and b = ${mid(b)}.`, "If you square a φ₁ + b φ₂ and a φ₂ + b φ₁ and add the two, the plain hills stay as they are and the stripes get multiplied by 2 a b.", `2 × ${mid(a)} × ${mid(b)} = ${num(left / 100)}, so ${num(left)} percent of the stripes are left.`],
        sense: wrong <= 10 ? "Even if the flash is wrong only now and then, a good part of the stripes comes back." : "If 50 in 100 flashes were wrong, all of the stripes would be back, because then a flash tells you nothing.",
        // Bright and dark place of the real pattern: how deep are the stripes compared with the hills?
        proof: () => { const P = (q: number) => (a + b * q) ** 2 + (a * q + b) ** 2; return (100 * (P(1) - P(-1))) / (P(1) + P(-1)); },
      };
    }
    const [a, b] = r.pick(LAMPS), f1 = r.pick([1, 2, 3, 4, 5]), f2 = r.pick([1, 2, 3, 4, 5]) * (r.chance(0.65) ? -1 : 1), d1 = tidy(a * f1 + b * f2), d2 = tidy(a * f2 + b * f1), all = d1 * d1 + d2 * d2, D = r.pick([1, 2] as const), one = kind === 2, right = one ? (D === 1 ? d1 : d2) ** 2 : all;
    if (right < 0.05) return null;
    return {
      question: `At one spot behind two holes, the electron's arrows are φ₁ = ${f1} and φ₂ = ${num(f2)}. There's a lamp at the holes. The arrow for the photon to go to the detector at the electron's own hole is a = ${a}, and to the other one it's b = ${b}. How big is the chance, in the same units, that an electron lands at this spot ${one ? `with a flash in D${D === 1 ? "₁" : "₂"}, the detector at hole ${D}` : "if you don't care where the photon went"}?`,
      right: { value: right, why: one ? `There are two ways to this end: ${D === 1 ? `a φ₁ + b φ₂ = ${both(a, f1, b, f2)} = ${num(d1)}` : `a φ₂ + b φ₁ = ${both(a, f2, b, f1)} = ${num(d2)}`}. Squared, that's ${num(right)}.` : `D₁ gives ${both(a, f1, b, f2)} = ${num(d1)}, and D₂ gives ${both(a, f2, b, f1)} = ${num(d2)}. Those are two ends, so square each one and add: ${mid(d1 * d1)} + ${mid(d2 * d2)} = ${num(round(all, 4))}.` },
      wrong: one
        ? [
          { value: all, why: "That's the chance for both detectors together. The question asks about just one of them.", mistake: "stopped-early", work: [`${mid(d1 * d1)} + ${mid(d2 * d2)} = ${num(round(all, 4))}`] },
          { value: (D === 1 ? d2 : d1) ** 2, why: "That's the end with the flash in the other detector. You swapped near and far.", mistake: "wrong-end-first", work: [`${signed(D === 1 ? d2 : d1)}² = ${num((D === 1 ? d2 : d1) ** 2)}`] },
          { value: (a * (D === 1 ? f1 : f2)) ** 2 + (b * (D === 1 ? f2 : f1)) ** 2, why: "You squared each way before adding. But both ways lead to the same end here, so the arrows add first.", mistake: "squared-too-soon", work: [`${signed(tidy(a * (D === 1 ? f1 : f2)))}² + ${signed(tidy(b * (D === 1 ? f2 : f1)))}² = ${num((a * (D === 1 ? f1 : f2)) ** 2 + (b * (D === 1 ? f2 : f1)) ** 2)}`] },
        ]
        : [
          { value: f1 * f1 + f2 * f2, why: "That would be right for a perfect lamp. This one sometimes sends the flash to the wrong detector, so some of the interference is left.", mistake: "squared-too-soon", work: [`${f1}² + ${signed(f2)}² = ${f1 * f1 + f2 * f2}`] },
          { value: d1 * d1, why: "That's the end with the flash in D₁. A flash in D₂ counts too.", mistake: "some-left-out", work: [`${signed(d1)}² = ${mid(d1 * d1)}`] },
          { value: (d1 + d2) ** 2, why: "You added the arrows for the two detectors. But a photon in D₁ and a photon in D₂ are different ends.", mistake: "added-too-soon", work: [`${num(d1)} ${d2 < 0 ? "−" : "+"} ${num(Math.abs(d2))} = ${num(tidy(d1 + d2))}`, `squared: ${num((d1 + d2) ** 2)}`] },
          { value: (f1 + f2) ** 2, why: "That's the chance with no lamp at all.", mistake: "added-too-soon", work: [`(${f1} ${f2 < 0 ? "−" : "+"} ${Math.abs(f2)})² = ${(f1 + f2) ** 2}`] },
        ],
      typed: { unit: "", hint: one ? "There are two ways to this one end. Add their arrows, then square." : "There are two ends, a flash in D₁ and a flash in D₂. For each one, add its two arrows and square. Then add the chances." },
      solution: one
        ? [`The end is an electron at this spot and a photon in D${D === 1 ? "₁" : "₂"}. There are two ways to get there.`, D === 1 ? `By way of hole 1, the photon goes to the near detector: a φ₁ = ${num(tidy(a * f1))}. By way of hole 2, it goes to the far one: b φ₂ = ${num(tidy(b * f2))}.` : `By way of hole 2, the photon goes to the near detector: a φ₂ = ${num(tidy(a * f2))}. By way of hole 1, it goes to the far one: b φ₁ = ${num(tidy(b * f1))}.`, `It's the same end, so we add and get ${num(D === 1 ? d1 : d2)}. Squared, that's ${num(right)}.`]
        : [`For a flash in D₁, a φ₁ + b φ₂ = ${both(a, f1, b, f2)} = ${num(d1)}, and squared that's ${mid(d1 * d1)}.`, `For a flash in D₂, a φ₂ + b φ₁ = ${both(a, f2, b, f1)} = ${num(d2)}, and squared that's ${mid(d2 * d2)}.`, "The photon ends up in a different place, so these are different ends. Their chances add, whether or not you look.", `${mid(d1 * d1)} + ${mid(d2 * d2)} = ${num(round(all, 4))}.`],
      sense: `Without a lamp it would be ${(f1 + f2) ** 2}, and with a perfect lamp it would be ${f1 * f1 + f2 * f2}. With this lamp, both detectors together give ${num(round(all, 4))}, which is in between.`,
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
        ? `There's a lamp at two holes, and you find that ${num(shown)} percent of the stripes are left. More than half of the flashes go to the right detector. What percent of them go to the wrong one? (a² + b² = 1, and the stripes are multiplied by 2 a b.)`
        : `There's a lamp at two equal holes, and you want to know how good it is. On the screen, the bright stripes get ${num(top)} electrons an hour and the dark ones get ${num(low)}. Without the lamp, the dark ones would get none. What percent of the flashes go to the wrong detector? (Bright and dark go as 1 + 2 a b and 1 − 2 a b, with a² + b² = 1.)`,
      right: { value: 100 * w, why: `2 a b = ${num(v)}, so a² b² = ${num(h2 * h2)}. The two shares a² and b² add up to 1 and multiply to ${num(h2 * h2)}, so they're ${num(1 - w)} and ${num(w)}.` },
      wrong: [
        { value: shown / 2, why: "You let the stripes grow in proportion to the wrong flashes. But a small share has a much bigger arrow, so it takes fewer wrong flashes than that.", mistake: "counts-evenly", work: [`${num(shown)} / 2 = ${num(shown / 2)}`] },
        { value: 100 * h2 * h2, why: "That's a² times b². To get b² by itself, use the fact that a² is 1 − b².", mistake: "stopped-early", work: [`(${num(v)} / 2)² = ${num(h2 * h2)}`] },
        { value: 100 * Math.sqrt(w), why: "That's the arrow b. The share of the flashes is its square.", mistake: "arrow-is-chance", work: [`b = ${num(Math.sqrt(w))}`] },
        { value: 100 * (1 - w), why: "That's the share that goes to the right detector.", mistake: "wrong-end-first", work: [`a² = ${num(1 - w)}`] },
      ],
      typed: { unit: "percent", hint: "Call the share of wrong flashes w. Then 2 a b is 2 √(w (1 − w)). You can try a few values, or solve for w." },
      solution: [
        kind === 0 ? `The lamp multiplies the stripes by 2 a b, so 2 a b = ${num(v)}.` : `Half the sum of bright and dark is ${num((top + low) / 2)}, and half the difference is ${num((top - low) / 2)}. So 2 a b = ${num((top - low) / 2)} / ${num((top + low) / 2)} = ${mid(v)}.`,
        `Then a b = ${mid(h2)} and a² b² = ${mid(h2 * h2)}.`,
        `Let's write w for b². Then a² = 1 − w, and w (1 − w) = ${mid(h2 * h2)}.`,
        `That's w² − w + ${mid(h2 * h2)} = 0, so w = ½ − √(¼ − ${mid(h2 * h2)}) = ${num(w)}.`,
        `So ${num(100 * w)} percent of the flashes go to the wrong detector.`,
      ],
      sense: `Let's check it: ${mid(w)} × ${mid(1 - w)} = ${num(round(w * (1 - w), 3))}. It takes fewer wrong flashes than you'd think to bring back the stripes.`,
      proof: () => 100 * solve((q) => { const [a, b] = [Math.sqrt(1 - q), Math.sqrt(q)], P = (s: number) => (a + b * s) ** 2 + (a * s + b) ** 2; return (P(1) - P(-1)) / (P(1) + P(-1)) - v; }, 1e-9, 0.5),
    };
  }
  const missed = r.pick([10, 20, 25, 30, 40, 50, 60, 70, 75, 80, 90]), n = r.pick([20, 40, 50, 60, 100, 120, 200]), bright = r.chance(0.5), q = missed / 100, right = tidy(n * (bright ? 2 + 2 * q : 2 * (1 - q)));
  return {
    question: `A lamp at two holes is so dim that ${missed} in 100 electrons get by without scattering a photon. Each of the others gives a flash that tells you its hole for certain. With one hole open and no lamp, a counter gets ${n} electrons an hour. It's at a place where the two arrows point ${bright ? "the same way" : "in opposite directions"}. How many electrons an hour does it get with both holes open and the dim lamp on?`,
    right: { value: right, why: `For the ${missed} in 100 without a flash, nothing is left behind, so the arrows add and give ${bright ? `4 × ${n}` : "0"}. For the other ${100 - missed} in 100 the chances add and give 2 × ${n}. Weigh each group by its share, and you get ${bright ? `${num(tidy(q * 4 * n))} + ${num(tidy((1 - q) * 2 * n))} = ` : ""}${num(right)}.` },
    wrong: [
      { value: 2 * n, why: "You treated all of them as if they'd given a flash. The ones that get by without a flash leave no trace of which hole they used.", mistake: "some-left-out", work: [`${n} + ${n} = ${2 * n}`] },
      bright ? { value: 4 * n, why: "You treated all of them as if there were no flash. But a flash gives away the hole, and then the arrows don't add.", mistake: "added-too-soon", work: [`(1 + 1)² × ${n} = ${4 * n}`] } : { value: tidy(n * (2 + 2 * q)), why: "You let the arrows of the ones without a flash help each other. At this place they point in opposite directions and cancel.", mistake: "lost-angle", work: [`${num(q)} × ${4 * n} + ${num(tidy(1 - q))} × ${2 * n} = ${num(tidy(n * (2 + 2 * q)))}`] },
      bright
        ? { value: tidy(4 * q * n), why: "Those are just the ones without a flash. The ones with a flash arrive as well.", mistake: "stopped-early", work: [`${num(q)} × ${4 * n} = ${num(tidy(4 * q * n))}`] }
        : { value: tidy((1 - q) * n), why: "You counted the ones with a flash from only one hole, but they come through both.", mistake: "some-left-out", work: [`${num(tidy(1 - q))} × ${n} = ${num(tidy((1 - q) * n))}`] },
    ],
    typed: { unit: "an hour", hint: "Sort the electrons into two groups, with a flash and without. Which rule goes with each group?" },
    solution: [`Without a flash, ${missed} in 100: nothing gives away the hole, so the arrows add. ${bright ? `(1 + 1)² gives 4 × ${n} = ${4 * n}` : "1 − 1 gives nothing"}.`, `With a flash, ${100 - missed} in 100: we know the hole, so the chances add, and that gives 2 × ${n} = ${2 * n}.`, "Flash and no flash are different ends, so we add the counts for the two groups, each with its share.", `${num(q)} × ${bright ? 4 * n : 0} + ${num(tidy(1 - q))} × ${2 * n} = ${num(right)}.`],
    sense: `With no lamp it would be ${bright ? 4 * n : 0}, and with a bright lamp ${2 * n}. The dim one is in between.`,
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
        question: `In a certain direction, a single atom would send ${num(one)} ${one === 1 ? "neutron" : "neutrons"} ${time} into a counter. Now there are ${n} of these atoms in a crystal, and in this direction their arrows all point the same way. ${flips ? "But these atoms flip the spin of every neutron they scatter, and their own spin flips with it." : "Nothing records which atom did the scattering."} How many neutrons ${time} does the counter get?`,
        right: { value: right, why: flips ? `Each flipped atom is a different end, so the chances add: ${n} × ${num(one)} = ${num(right)}.` : `The arrows add, so the total is ${n} times as long as one. Its square is ${n}² = ${num(n * n)} times as big, and that gives ${num(right)}.` },
        wrong: [
          { value: flips ? n * n * one : n * one, why: flips ? "You added the arrows. But you could find the atom with the flipped spin afterward, so each atom is a different end." : "You added the chances. That's only right if something tells you which atom it was.", mistake: flips ? "added-too-soon" : "squared-too-soon", work: [flips ? `${n}² × ${num(one)} = ${num(n * n * one)}` : `${n} × ${num(one)} = ${num(n * one)}`] },
          { value: 2 * n * one, why: flips ? "Each atom counts once, so there's nothing to double here." : "Squaring a number means multiplying it by itself, not by two.", mistake: "counts-evenly", work: [`2 × ${n} × ${num(one)} = ${num(2 * n * one)}`] },
          { value: one, why: `That's what one atom gives, but all ${n} of them take part.`, mistake: "some-left-out", work: [`one atom: ${num(one)}`] },
        ],
        typed: { unit: time, hint: flips ? "Could you find the atom afterward? If so, what do you add, arrows or chances?" : "How long is the sum of all the arrows? And what's its square?" },
        solution: flips
          ? ["Ask what's left behind. One atom in the crystal now has its spin flipped.", "You could find out which one it is. So each atom is a different end, whichever way its arrow points.", `Square each one first, then add: ${n} × ${num(one)} = ${num(right)}.`]
          : ["Nothing tells the atoms apart, so we add the arrows first.", `They all point the same way, so the sum is ${n} times as long as one arrow.`, `The count goes as the square: ${n}² × ${num(one)} = ${num(n * n)} × ${num(one)} = ${num(right)}.`],
        sense: flips ? `If no spins flipped, it would be ${num(n * n * one)} in this direction, ${n} times as many.` : "You don't get these extra neutrons for free. In nearly all other directions the arrows cancel, and far fewer arrive than separate atoms would send.",
        proof: () => { const ends = flips ? Array.from({ length: n }, () => [arrow(Math.sqrt(one), 33)]) : [Array.from({ length: n }, () => arrow(Math.sqrt(one), 33))]; return ends.reduce((s, list) => s + chance(plusArrow(list)), 0); },
      };
    }
    const k = r.pick([3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20, 24, 30, 36, 40, 45, 60, 72]), degrees = 360 / k, asWave = r.chance(0.5), wave = r.pick([0.12, 0.18, 0.2, 0.24, 0.3]), who = r.pick(["Atoms sit in a row", "Many small scatterers sit in a row", "The lines of a grating are side by side"]);
    return {
      question: `${who}. In one direction, the path by way of each one is a little longer than the path by way of its neighbor${asWave ? `, by 1/${k} of a wavelength of ${wave} nm` : `, so that each arrow is turned by ${num(degrees)}° compared with the one before`}. All the arrows are equally long. How many of them does it take until the sum is zero for the first time?`,
      right: { value: k, why: `Each arrow is turned by another ${num(degrees)}°. After ${k} of them that's ${k} × ${num(degrees)}° = 360°, and the row closes into a ring.` },
      wrong: [
        { value: k / 2, why: "By then the row has only turned halfway around. The arrows make half a ring, and the sum is as long as the ring is wide.", mistake: "turns-and-waves", work: [`180° / ${num(degrees)}° = ${num(k / 2)}`] },
        { value: 2 * k, why: "By then the ring has closed twice. The first time was after one full turn.", mistake: "turns-and-waves", work: [`720° / ${num(degrees)}° = ${2 * k}`] },
        { value: degrees === k ? 90 : degrees, why: degrees === k ? "With 90 arrows the row has gone all the way around more than once. It closes for the first time at 360°." : "That's the angle from one arrow to the next. The question asks how many arrows there are.", mistake: "stopped-early", work: [`${num(degrees)}° each`] },
      ],
      typed: { unit: "arrows", hint: "Lay them tip to tail. Each one bends the row a little more. When does it get back to where it started?" },
      solution: [asWave ? `One wavelength is a full turn, so 1/${k} of one turns the arrow by 360° / ${k} = ${num(degrees)}°. (It doesn't matter how long the wavelength is.)` : `If you lay the arrows tip to tail, the row bends by ${num(degrees)}° at every joint.`, "When the bends add up to 360°, the row closes into a ring, and the sum is zero.", `That takes 360° / ${num(degrees)}° = ${k} arrows.`],
      sense: "The smaller the turn from one arrow to the next, the more arrows it takes. That's why a big crystal is so picky about the direction.",
      proof: () => { for (let n = 2; n < 200; n++) if (rowChance(n, degrees) < 1e-9) return n; return 0; },
    };
  }
  if (level === 2) {
    const kind = r.int(0, 2);
    if (kind === 0) {
      const n = r.pick([10, 20, 30, 40, 50, 100, 200]), share = r.pick([5, 10, 20, 25, 30, 40, 50]), one = r.pick([1, 2, 5]), want = r.pick(["straight", "flipped", "between"] as const), s = share / 100, beam = tidy((1 - s) * n * n * one), glow = tidy(s * n * one), right = want === "straight" ? beam : glow;
      return {
        question: `A crystal has ${n} atoms. One atom alone would send ${many(one, "neutron")} an hour into a counter, ${100 - share} in 100 of them unflipped and ${share} in 100 with a flipped spin. With every flip, the atom's own spin flips too. ${want === "straight" ? "The counter is in a sharp beam, where all the arrows are in step. How many unflipped neutrons an hour does it get?" : want === "flipped" ? "The counter is in a sharp beam, where all the arrows are in step. How many flipped neutrons an hour does it get?" : "The counter is between two beams, where the arrows for the unflipped neutrons cancel completely. How many neutrons an hour does it still get?"}`,
        right: { value: right, why: want === "straight" ? `Unflipped neutrons leave no mark, so the arrows add. That gives ${n}² = ${num(n * n)} times what one atom gives, which is ${num(tidy((1 - s) * one))}, so we get ${num(beam)}.` : `Each flip marks its atom, so the chances add: ${n} × ${num(tidy(s * one))} = ${num(glow)}. ${want === "between" ? "The unflipped ones cancel here." : "It's the same in every direction."}` },
        wrong: [
          want === "straight"
            ? { value: tidy((1 - s) * n * one), why: "You added the chances for the atoms. But an unflipped neutron leaves nothing behind that could tell you its atom, so the arrows add.", mistake: "squared-too-soon", work: [`${num(tidy((1 - s) * one))} × ${n} = ${num(tidy((1 - s) * n * one))}`] }
            : { value: tidy(s * n * n * one), why: `You added the arrows. But every flip marks one atom, and you could find it. So the ${n} atoms are ${n} different ends.`, mistake: "added-too-soon", work: [`${num(tidy(s * one))} × ${n}² = ${num(tidy(s * n * n * one))}`] },
          { value: n * n * one, why: `You counted all the neutrons as unflipped. But ${share} in 100 of them flip a spin, and those don't make beams.`, mistake: "some-left-out", work: [`${n}² × ${one} = ${num(n * n * one)}`] },
          { value: want === "between" ? n * one : want === "straight" ? beam + glow : tidy(s * one), why: want === "between" ? "You counted the unflipped ones too, but they cancel here. Only the flipped ones arrive." : want === "straight" ? "That's everything the counter gets. The question asks only for the unflipped ones." : `That's what one atom gives, and there are ${n} of them.`, mistake: want === "flipped" ? "some-left-out" : "stopped-early", work: [want === "between" ? `${n} × ${one} = ${num(n * one)}` : want === "straight" ? `${num(beam)} + ${num(glow)} = ${num(beam + glow)}` : `${num(s)} × ${one} = ${num(tidy(s * one))}`] },
        ],
        typed: { unit: "an hour", hint: "Sort the neutrons into two groups, with a flip and without. For which group could you find the atom afterward?" },
        solution: [`Without a flip, nothing tells the atoms apart. So the arrows add, and in a beam that gives ${n}² times what one atom gives.`, `With a flip, the atom is marked. So the chances add, and that gives ${n} times what one atom gives, in every direction.`, want === "straight" ? `One atom gives ${num(1 - s)} × ${one} = ${num(tidy((1 - s) * one))} unflipped an hour. Multiply that by ${num(n * n)} and you get ${num(beam)}.` : `One atom gives ${num(s)} × ${one} = ${num(tidy(s * one))} flipped an hour. Multiply that by ${n} and you get ${num(glow)}.${want === "between" ? " The unflipped ones cancel in this direction." : ""}`],
        sense: want === "straight" ? `The flipped ones add only ${num(glow)} here, so in a beam you'd hardly notice the glow.` : `In a beam there are ${num(beam)} unflipped ones as well. So the glow is easiest to see between the beams.`,
        proof: () => { const f = Math.sqrt((1 - s) * one), g = Math.sqrt(s * one); if (want === "straight") return rowChance(n, 0, f); let sum = 0; for (let i = 0; i < n; i++) sum += chance(arrow(g, 77 * i)); return sum + (want === "between" ? rowChance(n, 360 / n, f) : 0); },
      };
    }
    if (kind === 1) {
      const k = r.pick([2, 3, 4, 5]), beam = r.pick([400, 900, 1200, 2500, 3600, 8000]), glow = r.pick([5, 8, 10, 12, 20, 25]), want = r.pick(["beam", "glow"] as const), right = want === "beam" ? beam * k * k : glow * k;
      return {
        question: `A small crystal gives sharp beams of neutrons. A tiny counter in the exact middle of a beam gets ${num(beam)} unflipped neutrons a minute. Between the beams it gets an even glow of ${glow} a minute, from neutrons that flipped a spin. Now you take a crystal with ${k === 2 ? "twice" : `${k} times`} as many atoms of the same kind. ${want === "beam" ? "How many unflipped neutrons a minute does the counter get in the middle of the beam" : "How many a minute does it get from the glow"}?`,
        right: { value: right, why: want === "beam" ? `In a beam the arrows add. The sum is ${k === 2 ? "twice" : `${k} times`} as long, so its square is ${k * k} times as big, and that gives ${num(right)}.` : `In the glow every atom is a different end, so the chances add: ${k} × ${glow} = ${right}.` },
        wrong: [
          { value: want === "beam" ? beam * k : glow * k * k, why: want === "beam" ? "You let the beam grow in proportion to the number of atoms. But the arrows add, so the count goes as the square." : `You squared the ${k}. That's for arrows in step, but the flipped neutrons have marked their atoms, so for them the chances add.`, mistake: want === "beam" ? "counts-evenly" : "added-too-soon", work: [want === "beam" ? `${k} × ${num(beam)} = ${num(beam * k)}` : `${k * k} × ${glow} = ${glow * k * k}`] },
          { value: want === "beam" ? beam : glow, why: "More atoms do send more neutrons, both into the beams and between them.", mistake: "some-left-out", work: ["as before"] },
          { value: want === "beam" ? 2 * k * beam : 2 * k * glow, why: `${k}² is ${k} times ${k}, but you took two times ${k}${want === "glow" ? ". And the glow doesn't need a square at all" : ""}.`, mistake: "counts-evenly", work: [`2 × ${k} × ${num(want === "beam" ? beam : glow)} = ${num(want === "beam" ? 2 * k * beam : 2 * k * glow)}`] },
        ],
        typed: { unit: "a minute", hint: want === "beam" ? "In a beam, do the arrows add or the chances?" : "Could you find the atom that was flipped? So what adds, arrows or chances?" },
        solution: [want === "beam" ? "Unflipped neutrons leave no mark, so in a beam the arrows of all the atoms add." : "A flipped neutron leaves its atom flipped too, so each atom is a different end.", want === "beam" ? `With ${k === 2 ? "twice" : `${k} times`} as many atoms, the sum is ${k === 2 ? "twice" : `${k} times`} as long, and we have to square it.` : "So the chances of the atoms add, and there's nothing to square.", `${want === "beam" ? `${k}² × ${num(beam)}` : `${k} × ${glow}`} = ${num(right)} a minute.`],
        sense: `${want === "beam" ? "So the more atoms you have, the higher the middle of a beam towers above the glow" : `The middle of a beam grows ${k * k} times over, so the glow falls further and further behind`}. The beams also get narrower, so no neutrons come from nowhere.`,
        proof: () => { const small = 6; return want === "beam" ? (beam * rowChance(small * k, 0)) / rowChance(small, 0) : (glow * Array.from({ length: small * k }, (_, i) => chance(arrow(0.4, 50 * i))).reduce((x, y) => x + y)) / (small * 0.16); },
      };
    }
    const [k, sums] = r.pick([[2, [1]], [3, [1, 1]], [4, [1, 2, 1]], [6, [1, 3, 4, 3, 1]]] as const), rings = r.int(1, 6), left = r.int(1, k - 1), n = rings * k + left, right = sums[left - 1], degrees = 360 / k, alone = r.pick([1, 5, 10, 20, 50, 100]);
    return {
      question: `${n} atoms sit in a row, and nothing records which one scatters a neutron. In one direction, the path by way of each atom is 1/${k} of a wavelength longer than by way of its neighbor. One atom alone would give ${many(alone, "click")} a minute there. How many clicks a minute do all ${n} give?`,
      right: { value: right * alone, why: `Every ${k} arrows close into a ring and give nothing. ${n} is ${rings} × ${k} + ${left}, so ${many(left, "arrow")} ${left === 1 ? "is" : "are"} left over${left > 1 ? `, each turned by ${num(degrees)}°, and the square of their sum is ${right}` : ""}. That gives ${right * alone} a minute.` },
      wrong: [
        { value: n * alone, why: "You added the chances. But nothing tells the atoms apart, so you have to lay the arrows tip to tail first.", mistake: "squared-too-soon", work: [`${n} × ${alone} = ${num(n * alone)}`] },
        { value: n * n * alone, why: `You put all of them in one line, but each one is turned by ${num(degrees)}° compared with its neighbor.`, mistake: "lost-angle", work: [`${n}² × ${alone} = ${num(n * n * alone)}`] },
        { value: left * left * alone, why: `You're right that the rings drop out. But the ${left} arrows left over don't all point the same way either.`, mistake: "lost-angle", work: [`${left}² × ${alone} = ${left * left * alone}`] },
      ],
      typed: { unit: "a minute", hint: `Each arrow is turned by another ${num(degrees)}°. How many does it take to get back to where the row started?` },
      solution: [`Each arrow is turned by 360° / ${k} = ${num(degrees)}° compared with the one before.`, `So ${k} of them make a full turn, close into a ring and add up to nothing.`, `${n} = ${rings} × ${k} + ${left}. The rings drop out, and ${many(left, "arrow")} ${left === 1 ? "is" : "are"} left over.`, left === 1 ? "A single arrow is 1 long, and its square is 1." : `${left === 2 && k === 4 ? "Those two are at a right angle, so the square of their sum is 1² + 1² = 2." : left === k - 1 ? "They make a ring with one arrow missing, so their sum is as long as that one arrow, which is 1." : left === 2 ? "Those two are 60° apart, so the square of their sum is 1 + 1 + 2 × 0.5 = 3." : left === 4 ? "They make a ring with two arrows missing, so their sum is as long as the sum of those two. The missing ones are 60° apart, and the square is 1 + 1 + 2 × 0.5 = 3." : "They're at 0°, 60° and 120°. The outer two together give 1 along the middle one, so the sum is 2 long, and squared that's 4."}`, `${right} × ${alone} = ${many(right * alone, "click")} a minute.`],
      sense: `In step they would give ${num(n * n * alone)}. So between the beams there's next to nothing, however many atoms you have.`,
      proof: () => alone * rowChance(n, degrees),
    };
  }
  const kind = r.int(0, 3);
  if (kind === 0) {
    const n = r.pick([20, 40, 50, 80, 100, 200, 500]), share = r.pick([5, 10, 20, 25, 30, 40]), one = r.pick([1, 2, 5]), glow = tidy((share / 100) * n * one), beam = tidy((1 - share / 100) * n * n * one);
    return {
      question: `Neutrons hit a crystal of ${n} atoms. One atom alone would send ${many(one, "neutron")} an hour into a counter. Between the sharp beams, where the arrows cancel, the counter still gets ${num(glow)} an hour, all with a flipped spin. How many unflipped neutrons an hour will it get in the middle of a beam?`,
      right: { value: beam, why: `The glow is ${n} times what one atom flips, so one atom flips ${num(glow / n)} an hour. That leaves ${num(one - glow / n)} unflipped, and in a beam you get ${n}² times that: ${num(beam)}.` },
      wrong: [
        { value: n * n * one, why: "You forgot that some of them flip a spin, and those don't take part in the beam.", mistake: "some-left-out", work: [`${n}² × ${one} = ${num(n * n * one)}`] },
        { value: tidy((1 - share / 100) * n * one), why: "You added the chances for the unflipped ones. But they leave no mark, so their arrows add.", mistake: "squared-too-soon", work: [`${num(one - glow / n)} × ${n} = ${num(tidy((1 - share / 100) * n * one))}`] },
        { value: tidy((one - glow / n / n) * n * n), why: `You divided the glow by ${n}². But each flipped atom is a different end, so the glow only grows as ${n}.`, mistake: "added-too-soon", work: [`${num(glow)} / ${n}² = ${num(glow / n / n)}`] },
        { value: glow * n, why: "Those are the flipped ones, counted as if they were in step.", mistake: "added-too-soon", work: [`${num(glow)} × ${n} = ${num(glow * n)}`] },
      ],
      typed: { unit: "an hour", hint: "Start with the glow. What does it tell you about a single atom?" },
      solution: [`Only the flipped ones arrive between the beams, and for them the chances add. So one atom gives ${num(glow)} / ${n} = ${num(glow / n)} flipped neutrons an hour.`, `One atom sends ${one} in all, so ${one} − ${num(glow / n)} = ${num(one - glow / n)} of them are unflipped.`, `In a beam, all ${n} arrows for the unflipped ones add, which gives ${n}² = ${num(n * n)} times as many.`, `${num(n * n)} × ${num(one - glow / n)} = ${num(beam)} an hour.`],
      sense: `The beam is ${num(beam / glow, 2)} times as strong as the glow. But you can still see the glow easily, because it goes everywhere and the beams don't.`,
      proof: () => { const flipped = solve((q) => { let sum = 0; for (let i = 0; i < n; i++) sum += q; return sum - glow; }, 0, one); return rowChance(n, 0, Math.sqrt(one - flipped)); },
    };
  }
  if (kind === 1) {
    const n = r.int(2, 6), f = r.pick([1, 2, 3, 4, 5]), g = tidy(f * r.pick([0.1, 0.2, 0.3, 0.4, 0.5])), step = r.chance(0.5) ? 0 : 180, plain = step ? (n % 2) * f : n * f, right = tidy(plain ** 2 + n * g * g);
    return {
      question: `A tiny crystal has just ${n} atoms in a row. Each one has an arrow of ${f} for scattering a neutron without a flip, and an arrow of ${num(g)} for flipping its spin. In the direction of the counter, the path by way of each atom is ${step ? "half a wavelength" : "a whole wavelength"} longer than by way of its neighbor. The counter clicks for every neutron, flipped or not. How big is the chance of a click, in the same units?`,
      right: { value: right, why: `Without a flip there's one end, and the arrows ${step ? `alternate, so ${n % 2 ? `one of them is left, ${f}` : "they cancel"}` : `all line up, ${n} × ${f} = ${n * f}`}. Squared, that's ${num(plain ** 2)}. With a flip there are ${n} ends, each with ${num(g)}² = ${num(tidy(g * g))}. All together that's ${num(right)}.` },
      wrong: [
        { value: step ? tidy(n * g * g + (n * f) ** 2) : plain ** 2, why: step ? "You had all the arrows point the same way. But half a wavelength more turns every second one to point the other way." : "You left out the flipped ones. The counter clicks for them as well.", mistake: step ? "turns-and-waves" : "some-left-out", work: [step ? `(${n} × ${f})² + ${n} × ${num(tidy(g * g))} = ${num(tidy(n * g * g + (n * f) ** 2))}` : `(${n} × ${f})² = ${num(plain ** 2)}`] },
        { value: tidy(n * f * f + n * g * g), why: "You squared every arrow by itself. But for the unflipped neutrons nothing tells the atoms apart, so those arrows add first.", mistake: "squared-too-soon", work: [`${n} × ${f * f} + ${n} × ${num(tidy(g * g))} = ${num(tidy(n * f * f + n * g * g))}`] },
        { value: tidy((step ? (n % 2) * (f + g) : n * (f + g)) ** 2), why: "You added the arrows with a flip and without one. But a flipped atom makes a different end, so those never add.", mistake: "added-too-soon", work: [`${f} + ${num(g)} = ${num(tidy(f + g))} for each atom`] },
      ].filter((w) => w.value > 0),
      typed: { unit: "", hint: `Follow the recipe. There are ${n + 1} different ends: either nothing flipped, or one of the ${n} atoms did.` },
      solution: [`Start with the ends. Either nothing flipped, or exactly one of the ${n} atoms did, so there are 1 + ${n} = ${n + 1} ends.`, `If nothing flipped, there are ${n} ways to get there. ${step ? `Each arrow points against the one before, so ${n % 2 ? `all but one cancel, and ${f} is left` : "they cancel in pairs, and nothing is left"}.` : `The arrows all line up: ${n} × ${f} = ${n * f}.`} Squared, that's ${num(plain ** 2)}.`, `If one particular atom flipped, there's only one way, with ${num(g)}² = ${num(tidy(g * g))}. There are ${n} atoms it could be, so that's ${num(tidy(n * g * g))}.`, `These are different ends, so we add the chances: ${num(plain ** 2)} + ${num(tidy(n * g * g))} = ${num(right)}.`],
      sense: step ? (n % 2 ? "However many atoms you add to the row, the unflipped neutrons here never bring more than a single atom would." : "In this direction the unflipped ones cancel, and only the glow is left.") : "In a beam, the glow adds only a little.",
      proof: () => { const ends: Arrow[][] = [Array.from({ length: n }, (_, i) => arrow(f, i * step)), ...Array.from({ length: n }, (_, i) => [arrow(g, i * step)])]; return ends.reduce((s, list) => s + chance(plusArrow(list)), 0); },
    };
  }
  if (kind === 2) {
    const n = r.pick([20, 50, 100, 200, 500, 1000, 2000, 5000]), wave = r.pick([0.1, 0.12, 0.15, 0.2, 0.25, 0.3]), space = r.pick([0.2, 0.25, 0.3, 0.4, 0.5]), angle = wave / (n * space), degrees = angle / RAD;
    if (angle > 0.09) return null;
    return {
      question: `${num(n)} atoms sit in a row, ${space} nm apart. Neutrons with a wavelength of ${wave} nm come in at right angles to the row. Straight ahead, all the paths are equally long, and there's a strong beam. At a small angle θ, the path by way of each atom is ${space} nm × θ longer than by way of its neighbor, with θ in radians. How many degrees away from the beam is the sum of all the arrows zero for the first time?`,
      right: { value: degrees, why: `The ring closes when the ${num(n)} arrows have made one full turn, which means the path differences along the row add up to one wavelength: ${num(n)} × ${space} × θ = ${wave}. That gives θ = ${num(angle)} radians, or ${num(degrees)}°.` },
      wrong: [
        { value: wave / space / RAD, why: "You made each path a whole wavelength longer than the next. Then the arrows would all line up again and make another beam.", mistake: "turns-and-waves", work: [`${wave} / ${space} = ${num(wave / space)} radians`] },
        { value: angle, why: "That's in radians. One radian is 57.3 degrees.", mistake: "stopped-early", work: [`${wave} / (${num(n)} × ${space}) = ${num(angle)}`] },
        { value: degrees / 2, why: "At that angle the row has only turned halfway around. It's bent into half a ring, and its sum isn't zero yet.", mistake: "turns-and-waves", work: [`half a wavelength over the whole row: ${num(degrees / 2)}°`] },
      ],
      typed: { unit: "°", hint: "How much does each arrow have to turn so that all of them together make one full turn?" },
      solution: [`${num(n)} arrows close into a ring when each one is turned by 1/${num(n)} of a full turn.`, `So each path has to be 1/${num(n)} of a wavelength longer than its neighbor's, which is ${mid(wave / n)} nm.`, `${space} × θ = ${mid(wave / n)}, so θ = ${mid(angle)} radians.`, `Multiply by 57.3, and that's ${num(degrees)}°.`],
      sense: "With ten times as many atoms, the beam would be ten times narrower. And a crystal you can hold in your hand has millions of atoms in a row.",
      // Seen from the middle arrow the sum has only one part. Tilt a little more each time until that part changes its sign.
      proof: () => { const sum = (t: number) => { let s = 0; for (let i = 0; i < n; i++) s += Math.cos(((i - (n - 1) / 2) * TURN * space * t) / wave); return s; }; let t = 1e-6; while (sum(t * 1.4) > 0) t *= 1.4; return solve(sum, t, t * 1.4) / RAD; },
    };
  }
  const pairs = r.pick([3, 4, 5, 6, 10, 20, 25, 50]), [u, v] = r.pick([[5, 3], [4, 3], [3, 2], [5, 4], [3, 1], [4, 1], [5, 2], [2, 1], [6, 4]] as const), step = r.chance(0.65) ? 180 : 0, right = step ? (pairs * (u - v)) ** 2 : (pairs * (u + v)) ** 2;
  return {
    question: `In a row of ${2 * pairs} atoms, two kinds take turns: A, B, A, B and so on. The arrow for scattering a neutron without a flip is ${u} for A and ${v} for B. In the direction of the counter, each path is ${step ? "half a wavelength" : "a whole wavelength"} longer than the one before. Nothing records which atom it was. How big is the chance, in the same units?`,
    right: { value: right, why: step ? `Neighbors point in opposite directions, so each pair leaves ${u} − ${v} = ${u - v}. The ${pairs} pairs give ${pairs * (u - v)}, and squared that's ${num(right)}.` : `All the arrows line up. Each pair gives ${u} + ${v} = ${u + v}, so ${pairs} pairs give ${pairs * (u + v)}, and squared that's ${num(right)}.` },
    wrong: [
      { value: pairs * (u * u + v * v), why: "You squared each atom by itself. There may be two kinds of atoms, but that doesn't tell you which one was hit.", mistake: "squared-too-soon", work: [`${pairs} × (${u * u} + ${v * v}) = ${num(pairs * (u * u + v * v))}`] },
      { value: step ? (pairs * (u + v)) ** 2 : (pairs * (u - v)) ** 2, why: step ? "You had them all point the same way. But half a wavelength more turns every second arrow to point the other way." : "You had neighbors work against each other. But a whole wavelength more brings an arrow back to where it was.", mistake: "turns-and-waves", work: [`(${pairs} × ${step ? u + v : u - v})² = ${num(step ? (pairs * (u + v)) ** 2 : (pairs * (u - v)) ** 2)}`] },
      { value: pairs * (step ? u - v : u + v) ** 2, why: "You squared each pair and then added. But the pairs are in step with each other, and nothing tells them apart either.", mistake: "squared-too-soon", work: [`${pairs} × ${step ? u - v : u + v}² = ${num(pairs * (step ? u - v : u + v) ** 2)}`] },
    ],
    typed: { unit: "", hint: "Put two neighbors together first. What does the pair give? Then ask how one pair's arrow points compared with the next." },
    solution: [`Each arrow is turned by ${step ? "half a turn" : "a full turn"} compared with the one before.`, step ? `So two neighbors work against each other, and a pair leaves ${u} − ${v} = ${u - v}.` : `So they all point the same way, and a pair gives ${u} + ${v} = ${u + v}.`, `From one pair to the next it's ${step ? "one whole wavelength" : "two whole wavelengths"}, so the ${pairs} pairs line up: ${pairs} × ${step ? u - v : u + v} = ${pairs * (step ? u - v : u + v)}.`, `Square last: ${pairs * (step ? u - v : u + v)}² = ${num(right)}.`],
    sense: step ? "If both kinds had equal arrows, nothing would arrive here. So an extra, weak beam like this one tells you that two kinds take turns." : "This is an ordinary beam, and by itself it doesn't show that there are two kinds.",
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
          ? `Two beams of helium nuclei, all of the same kind, meet head-on. A counter at 90° to their line clicks ${given} times ${time}. Now one of them is replaced by an equally strong beam of a different kind of nucleus, with the same push. The counter clicks for both kinds. How many clicks ${time} does it give now?`
          : `Beams of two different kinds of nuclei meet head-on. A counter at 90° to their line clicks for both kinds, ${given} times ${time}. Now both beams are ordinary helium nuclei, with the same push between them and beams just as strong. How many clicks ${time} does it give now?`,
        right: { value: right, why: back ? `For two different kinds we square first and get 2 |f|². For two helium nuclei it was 4 |f|², so now it's half as many, ${right}.` : `For two different kinds it was 2 |f|². For two helium nuclei the arrows add first to 2 f, and squared that's 4 |f|². So we get twice as many, ${right}.` },
        wrong: [
          { value: given, why: "It's true that the push is the same. But whether you can tell the two ends apart has changed.", mistake: "only-the-push", work: ["same push, same count"] },
          { value: back ? 2 * given : 4 * c, why: back ? "It goes the other way. At 90°, two helium nuclei give more clicks than two different kinds, not fewer." : "You compared 4 |f|² with 1 |f|². But two different kinds have two ways as well, so they already give 2 |f|².", mistake: back ? "wrong-family" : "some-left-out", work: [back ? `2 × ${given} = ${2 * given}` : `4 × ${c} = ${4 * c}`] },
          { value: back ? c / 2 : c / 2, why: back ? "That's only one of the two kinds. The counter clicks for both." : "Half would be right for an ordinary beam of electrons. But helium nuclei have no spin, and their arrows add.", mistake: back ? "some-left-out" : "wrong-family", work: [`${num(c / 2)} ${time}`] },
        ],
        typed: { unit: time, hint: "At 90° both ways have the same arrow f. For which pair do you add before squaring, and for which one after?" },
        solution: ["At 90° there are two ways to get a click, and both have the same arrow f.", "With different kinds, you could check which one is in the counter. So square first: |f|² + |f|² = 2 |f|².", "With two helium nuclei, nobody can say which one it is. So add first: f + f = 2 f, and squared that's 4 |f|².", `Going ${back ? "from helium and helium to two different kinds, you get half as many" : "from two different kinds to helium and helium, you get twice as many"}: ${right} ${time}.`],
        sense: "James Chadwick measured this in 1930. If you picture the nuclei as little charged balls, there's no way to get that factor of two.",
        proof: () => (given * collide(1, 1, back ? 0 : 1)) / collide(1, 1, back ? 1 : 0),
      };
    }
    if (kind === 1) {
      const angle = r.pick([10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80]), [left, other] = r.pick([["A helium nucleus", "a neon nucleus"], ["An electron", "another electron"], ["A proton", "another proton"], ["A carbon nucleus", "an oxygen nucleus"]] as const), right = r.chance(0.7) ? 180 - angle : angle;
      return {
        question: `${left} comes from the left and ${other} from the right, with equal and opposite momentum, and they repel each other. A counter is at ${angle}°, measured from the direction the one from the left was flying. By how many degrees does the one from the ${right === angle ? "left" : "right"} have to turn to land in the counter?`,
        right: { value: right, why: right === angle ? `The counter's angle is measured from this one's own line of flight, so it turns by just ${angle}°.` : `It was flying the other way, at 180° to that line. So it has to turn by 180° − ${angle}° = ${right}°.` },
        wrong: [
          { value: 180 - right, why: right === angle ? "That's how far the one from the other side has to turn." : "That's how far the one from the left has to turn. This one flies in the opposite direction, so its turn is different.", mistake: "wrong-end-first", work: [`${180 - right}°`] },
          { value: right === angle ? 90 - angle : 180 + angle, why: right === angle ? "The angle is measured from the line of flight, not from the direction at right angles to it." : "You never have to turn by more than 180°. If you go around the other side, it's less.", mistake: "wrong-end-first", work: [right === angle ? `90° − ${angle}° = ${90 - angle}°` : `180° + ${angle}° = ${180 + angle}°`] },
        ],
        typed: { unit: "°", hint: "Point your finger along this particle's own flight. Then turn it toward the counter." },
        solution: [`The counter is at ${angle}°, measured from the direction the one from the left was flying.`, right === angle ? "That's the one we're asked about, so it turns by just this angle." : "The one from the right flies the opposite way, at 180°.", right === angle ? `So its turn is ${angle}°, and its arrow is f(${angle}°).` : `From 180° to ${angle}° is a turn of ${right}°, so its arrow is f(${right}°).`],
        sense: "The two turns always add up to 180°, so they're equal only at 90°.",
        proof: () => { const flight = right === angle ? [1, 0] : [-1, 0], to = [Math.cos(angle * RAD), Math.sin(angle * RAD)]; return Math.acos(flight[0] * to[0] + flight[1] * to[1]) / RAD; },
      };
    }
    const [f1, f2] = r.pick([[2, 1], [3, 1], [4, 1], [5, 1], [3, 2], [4, 2], [5, 2], [4, 3], [5, 3], [6, 1]] as const), [who, sign] = r.pick([["two different kinds of nuclei", 0], ["two ordinary helium nuclei", 1], ["two electrons with the same spin", -1], ["two protons with the same spin", -1], ["two neutrons with the same spin", -1]] as const), right = collide(f1, f2, sign);
    return {
      question: `${capital(who)} collide head-on. For a certain counter, the arrow for the gentler turn is ${f1} long and the arrow for the sharper turn is ${f2} long, and before you put in any sign, both point the same way. The counter clicks for either particle. How big is the chance of a click, in the same units?`,
      right: { value: round(right, 8), why: sign === 0 ? `You can tell them apart, so square first: ${f1}² + ${f2}² = ${num(right)}.` : `Nobody can tell which one is in the counter, so ${sign > 0 ? `add first: (${f1} + ${f2})²` : `subtract first: (${f1} − ${f2})²`} = ${num(round(right, 8))}.` },
      wrong: [
        { value: sign === 0 ? (f1 + f2) ** 2 : f1 * f1 + f2 * f2, why: sign === 0 ? "You added the arrows. But these are two different kinds, and you could check which one is in the counter." : "You squared first. That's for two particles you can tell apart, but here nothing marks them.", mistake: sign === 0 ? "added-too-soon" : "squared-too-soon", work: [sign === 0 ? `(${f1} + ${f2})² = ${(f1 + f2) ** 2}` : `${f1}² + ${f2}² = ${f1 * f1 + f2 * f2}`] },
        { value: sign === 1 ? (f1 - f2) ** 2 : sign === -1 ? (f1 + f2) ** 2 : (f1 - f2) ** 2, why: sign === 0 ? "You subtracted, as you would for electrons with the same spin. But these two are different, so you add their chances." : `You used the wrong sign. ${sign > 0 ? "Helium nuclei have no spin, and they add." : `${capital(who.split(" ")[1])} have spin one half, and they subtract.`}`, mistake: sign === 0 ? "added-too-soon" : "wrong-family", work: [`(${f1} ${sign === -1 ? "+" : "−"} ${f2})² = ${sign === -1 ? (f1 + f2) ** 2 : (f1 - f2) ** 2}`] },
        { value: f1 * f1, why: "That's only one of the two ways. The other particle can land in the counter too.", mistake: "some-left-out", work: [`${f1}² = ${f1 * f1}`] },
      ],
      typed: { unit: "", hint: "First ask whether anyone could tell afterward which of the two is in the counter. If not, which sign goes with this kind?" },
      solution: ["There are two ways to get a click, because either one of the pair can land in the counter.", sign === 0 ? "They're different kinds, so these are two different ends. Square first, then add." : `Nothing tells them apart, so it's the same end both ways. ${sign > 0 ? "Helium nuclei add their arrows." : `${capital(who.split(" ")[1])} subtract their arrows.`}`, sign === 0 ? `${f1}² + ${f2}² = ${f1 * f1} + ${f2 * f2} = ${num(right)}.` : `${f1} ${sign > 0 ? "+" : "−"} ${f2} = ${sign > 0 ? f1 + f2 : f1 - f2}, and squared that's ${num(round(right, 8))}.`],
      sense: `Two different kinds give ${f1 * f1 + f2 * f2}, twins that add give ${(f1 + f2) ** 2} and twins that subtract give ${(f1 - f2) ** 2}. The average of the last two is always the first.`,
      proof: () => (sign === 0 ? f1 * f1 + f2 * f2 : f1 * f1 + f2 * f2 + sign * 2 * f1 * f2),
    };
  }
  if (level === 2) {
    const kind = r.int(0, 2);
    if (kind === 0) {
      const what = r.pick(HALVES), c = r.pick([10, 12, 16, 20, 24, 28, 30, 36, 40, 50, 60, 80, 100, 120, 160, 200]), beams = r.pick(["mixed", "mixed", "opposite", "helium"] as const), right = beams === "mixed" ? c / 2 : beams === "opposite" ? c : 2 * c;
      return {
        question: `If ${beams === "helium" ? "two helium nuclei" : `all ${what}`} were as different from each other as two kinds of atoms, a counter at 90° would get ${c} clicks a minute when two beams meet head-on. ${beams === "mixed" ? `How many does it get for real ${what} in ordinary beams, with spins up and down at random?` : beams === "opposite" ? `In a real experiment, all the ${what} from the left have spin up and all those from the right have spin down, and no spin changes. How many clicks a minute does it get?` : "How many does it get for real helium nuclei, which have no spin?"}`,
        right: { value: right, why: beams === "mixed" ? `Half of the pairs have equal spins and give nothing at 90°. You can tell the other half apart, so they give half of ${c}, which is ${right}.` : beams === "opposite" ? `The spin always tells the two apart, so they count as two different kinds and give ${c}.` : `Nobody can tell them apart, and their arrows add. That gives 4 |f|² instead of 2 |f|², so ${right}.` },
        wrong: [
          beams === "opposite" ? { value: c / 2, why: "That's for spins that point up and down at random. Here every pair is one up and one down.", mistake: "forgot-mixture", work: [`${c} / 2 = ${c / 2}`] } : { value: c, why: beams === "mixed" ? "You treated every pair as if you could tell the two apart. But half of the pairs have equal spins, and those never come out at 90°." : "The push alone doesn't decide it. You can't tell two helium nuclei apart, so their arrows add.", mistake: beams === "mixed" ? "forgot-mixture" : "only-the-push", work: [`all pairs count: ${c}`] },
          { value: beams === "helium" ? c / 2 : 2 * c, why: beams === "helium" ? "That's what an ordinary beam of electrons would give. Helium nuclei add." : `You added the arrows, as for helium nuclei. ${capital(what)} with equal spins subtract, and with opposite spins you can tell them apart.`, mistake: "wrong-family", work: [beams === "helium" ? `${c} / 2 = ${c / 2}` : `2 × ${c} = ${2 * c}`] },
          { value: c / 4, why: beams === "mixed" ? "You counted only one of the two kinds of unequal pairs. Up with down and down with up both give clicks." : "No kind of pair gives this few here. Go through them one by one.", mistake: "some-left-out", work: [`${c} / 4 = ${c / 4}`] },
        ],
        typed: { unit: "a minute", hint: "What kinds of pairs meet here, and how often does each one come up? What does each kind give at 90°?" },
        solution: beams === "mixed"
          ? ["Four kinds of pairs come up equally often: up and up, down and down, up and down, and down and up.", "With equal spins, nothing tells the two apart, so the arrows subtract. At 90° that's f − f, which is nothing.", `With opposite spins, the spin tells them apart. If every pair were like that, you'd get ${c}.`, `But they're only half of all the pairs: ${c} / 2 = ${right}.`]
          : beams === "opposite"
            ? ["Every pair is one with spin up and one with spin down.", "The spins don't change, so “up in the counter” and “down in the counter” are two different ends.", `Square first, then add: 2 |f|², the same as for two different kinds. So we get ${c} clicks.`]
            : ["The two nuclei are exactly alike, and they have no spin that could mark them.", "So the two ways lead to the same end, and for helium the arrows add: f + f = 2 f.", `Squared, that's 4 |f|², twice the ${c} we'd get if you could tell them apart. So the counter gets ${right}.`],
        sense: `Here's the whole list for 90°: ${2 * c} for helium nuclei, ${c} for two you can tell apart, ${c / 2} for spin one half in ordinary beams, and none for spin one half with equal spins.`,
        proof: () => { const one = c / collide(1, 1, 0), spins = ([[1, 1], [1, -1], [-1, 1], [-1, -1]] as const).filter(([p, q]) => (beams === "mixed" ? true : p === 1 && q === -1)); return beams === "helium" ? one * collide(1, 1, 1) : (one * spins.map(([p, q]) => collide(1, 1, p === q ? -1 : 0)).reduce((x, y) => x + y, 0)) / spins.length; },
      };
    }
    const [angle, s] = r.pick(TURNS), k = r.pick([1, 2, 5, 10]), f1 = 1 / s, f2 = 1 / (1 - s), [who, sign] = r.pick([["two different nuclei", 0], ["two ordinary helium nuclei", 1], ["two electrons with equal spins", -1], ["two protons with equal spins", -1]] as const), opposite = sign !== 0 && r.chance(0.4), right = k * collide(f1, f2, sign, opposite ? 180 : 0), plus = sign * (opposite ? -1 : 1), units = k === 1 ? "in units where an arrow of 1 gives a chance of 1" : `if an arrow of 1 gives ${k} clicks an hour`;
    return {
      question: `${capital(who)} meet head-on and repel each other. The arrow for a turn by θ is 1/sin²(θ/2) long. A counter is at ${angle}°. sin² of ${angle / 2}° is ${s}, and sin² of ${(180 - angle) / 2}° is ${num(tidy(1 - s))}. ${opposite ? "The particles are slow, and the push has turned the two arrows so that they point in opposite directions." : "The particles are fast, and the two arrows point the same way."} The counter clicks for either of the two. What does it show, ${units}?`,
      right: { value: right, why: `The arrows are ${mid(f1)} and ${mid(f2)} long. ${sign === 0 ? "These are different kinds, so square first and then add" : `${sign > 0 ? "Helium nuclei add" : `${capital(who.split(" ")[1])} subtract`}${opposite ? ", but the arrows point in opposite directions, which turns that around" : ""}: (${mid(f1)} ${plus > 0 ? "+" : "−"} ${mid(f2)})²`}. That gives ${num(right / k)}${k === 1 ? "" : `, and times ${k} it's ${num(right)}`}.` },
      wrong: [
        { value: k * (sign === 0 ? (f1 + f2) ** 2 : f1 * f1 + f2 * f2), why: sign === 0 ? "You added the arrows. But you can tell two different nuclei apart, so square each one first." : "You squared first. But nothing tells these two apart, so put the arrows together before you square.", mistake: sign === 0 ? "added-too-soon" : "squared-too-soon", work: [sign === 0 ? `(${mid(f1)} + ${mid(f2)})² = ${num((f1 + f2) ** 2)}` : `${mid(f1)}² + ${mid(f2)}² = ${num(f1 * f1 + f2 * f2)}`] },
        ...(sign === 0 ? [] : [{ value: k * (plus > 0 ? f1 - f2 : f1 + f2) ** 2, why: opposite ? "Two things can turn an arrow around here, the kind of particle and the push. You used only one of them." : `You used the sign of the other kind. ${sign > 0 ? "Helium nuclei add." : `${capital(who.split(" ")[1])} subtract.`}`, mistake: opposite ? "lost-angle" : "wrong-family", work: [`(${mid(f1)} ${plus > 0 ? "−" : "+"} ${mid(f2)})² = ${num((plus > 0 ? f1 - f2 : f1 + f2) ** 2)}`] }]),
        { value: k * f1 * f1, why: "That's only for the one with the gentler turn. The other one can land in the counter too.", mistake: "some-left-out", work: [`${mid(f1)}² = ${num(f1 * f1)}`] },
      ],
      typed: { unit: k === 1 ? "" : "an hour", hint: `One of the two has to turn by ${angle}°, and the other by ${180 - angle}°. Find both arrows, then ask whether you could tell the particles apart.` },
      solution: [`One way needs a turn of ${angle}°, so its arrow is 1 / ${s} = ${mid(f1)}.`, `The other way needs 180° − ${angle}° = ${180 - angle}°, so its arrow is 1 / ${num(tidy(1 - s))} = ${mid(f2)}.`, sign === 0 ? "Different kinds make different ends, so whichever way the arrows point, we square first and then add." : `Nobody can tell them apart. ${sign > 0 ? "Helium nuclei add their arrows" : `${capital(who.split(" ")[1])} with equal spins subtract them`}.${opposite ? ` But these arrows point in opposite directions, so in the end we ${plus > 0 ? "add" : "subtract"} the lengths.` : ""}`, sign === 0 ? `${mid(f1)}² + ${mid(f2)}² = ${num(f1 * f1 + f2 * f2)}.` : `(${mid(f1)} ${plus > 0 ? "+" : "−"} ${mid(f2)})² = ${num(right / k)}.`, ...(k === 1 ? [] : [`Multiply by ${k}, and that's ${num(right)} clicks an hour.`])],
      sense: sign === 0 ? "When you can tell the two apart, the angle between the arrows makes no difference. If you couldn't, it would make all the difference." : `Two you could tell apart would give ${num(k * (f1 * f1 + f2 * f2))} here. These give ${plus > 0 ? "more" : "less"}.`,
      proof: () => k * (f1 * f1 + f2 * f2 + 2 * plus * f1 * f2),
    };
  }
  const kind = r.int(0, 3);
  if (kind === 0) {
    const [f1, f2] = r.pick([[2, 1], [3, 1], [4, 1], [5, 1], [3, 2], [4, 2], [5, 2], [4, 3], [5, 3], [6, 2], [6, 1]] as const), what = r.pick(HALVES), opposite = r.chance(0.4), s = opposite ? -1 : 1, right = f1 * f1 + f2 * f2 - s * f1 * f2, twin = (f1 - s * f2) ** 2;
    return {
      question: `Two ordinary beams of ${what}, with spins up and down at random, meet head-on. For a counter that isn't at 90°, the arrow for the gentler turn is ${f1} long and the arrow for the sharper turn is ${f2} long. Before you put in any sign, the two point ${opposite ? "in opposite directions" : "the same way"}. What's the average chance of a click for one pair?`,
      right: { value: right, why: `Equal spins give (${f1} ${opposite ? "+" : "−"} ${f2})² = ${twin}, and opposite spins give ${f1}² + ${f2}² = ${f1 * f1 + f2 * f2}. Each kind is half of the pairs, so the average is (${twin} + ${f1 * f1 + f2 * f2}) / 2 = ${right}.` },
      wrong: [
        { value: f1 * f1 + f2 * f2, why: "You treated every pair as if you could tell the two apart. But half of the pairs have equal spins, and those subtract.", mistake: "forgot-mixture", work: [`${f1}² + ${f2}² = ${f1 * f1 + f2 * f2}`] },
        { value: twin, why: "You treated every pair as twins. But half of the pairs have opposite spins, and the spin tells them apart.", mistake: "forgot-mixture", work: [`(${f1} ${opposite ? "+" : "−"} ${f2})² = ${twin}`] },
        { value: (f1 * f1 + f2 * f2) / 2, why: "Half would be right at 90°, where equal spins give nothing. Here the two arrows aren't equal, so they don't cancel completely.", mistake: "some-left-out", work: [`(${f1 * f1 + f2 * f2} + 0) / 2 = ${num((f1 * f1 + f2 * f2) / 2)}`] },
        { value: ((f1 + s * f2) ** 2 + f1 * f1 + f2 * f2) / 2, why: `You added the arrows for equal spins. But ${what} subtract.`, mistake: "wrong-family", work: [`(${(f1 + s * f2) ** 2} + ${f1 * f1 + f2 * f2}) / 2 = ${num(((f1 + s * f2) ** 2 + f1 * f1 + f2 * f2) / 2)}`] },
      ],
      typed: { unit: "", hint: "Sort the pairs into two halves, equal spins and opposite spins. Work out each half by itself, then take the average." },
      solution: ["Half of the pairs have equal spins. Nobody can tell those two apart, so their arrows subtract.", `${opposite ? `The arrows point in opposite directions, so the minus sign turns one of them back: ${f1} + ${f2}` : `${f1} − ${f2}`} = ${f1 - s * f2}, and squared that's ${twin}.`, `The other half have opposite spins, and the spin tells them apart: ${f1}² + ${f2}² = ${f1 * f1 + f2 * f2}.`, `The pairs start out differently, so we average the chances: (${twin} + ${f1 * f1 + f2 * f2}) / 2 = ${right}.`],
      sense: `It should be halfway between ${Math.min(twin, f1 * f1 + f2 * f2)} and ${Math.max(twin, f1 * f1 + f2 * f2)}, and it is.`,
      proof: () => [[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([p, q]) => collide(f1, f2, p === q ? -1 : 0, opposite ? 180 : 0)).reduce((x, y) => x + y) / 4,
    };
  }
  if (kind === 1) {
    const what = r.pick(HALVES), up = r.pick([60, 70, 75, 80, 90, 95]), c = r.pick([20, 40, 50, 60, 80, 100, 200, 400]), u = up / 100, equal = u * u + (1 - u) ** 2, right = tidy(c * (1 - equal));
    return {
      question: `In both beams, ${up} in 100 of the ${what} have spin up and the others have spin down, all mixed at random. If you could tell any two of them apart, a counter at 90° would click ${c} times a minute. How many times a minute does it really click?`,
      right: { value: right, why: `Only pairs with opposite spins come out at 90°. Their share is 2 × ${num(u)} × ${num(tidy(1 - u))} = ${num(tidy(1 - equal))}, and ${num(tidy(1 - equal))} × ${c} = ${num(right)}.` },
      wrong: [
        { value: c / 2, why: "Half would be right if up and down were equally common. Here they aren't, so equal spins meet more often than that.", mistake: "forgot-mixture", work: [`${c} / 2 = ${c / 2}`] },
        { value: tidy(c * equal), why: "You worked out how many pairs have equal spins. Those never come out at 90°, and the question is about the rest.", mistake: "stopped-early", work: [`${num(u)}² + ${num(tidy(1 - u))}² = ${num(tidy(equal))}`, `× ${c} = ${num(tidy(c * equal))}`] },
        { value: tidy(c * u * (1 - u)), why: "You counted up from the left with down from the right. Down from the left with up from the right gives clicks as well.", mistake: "some-left-out", work: [`${num(u)} × ${num(tidy(1 - u))} × ${c} = ${num(tidy(c * u * (1 - u)))}`] },
        { value: tidy(c * (1 - u)), why: "That's how many have spin down. But a click needs a pair with one of each.", mistake: "stopped-early", work: [`${num(tidy(1 - u))} × ${c} = ${num(tidy(c * (1 - u)))}`] },
      ],
      typed: { unit: "a minute", hint: "Which pairs give clicks at 90°? With these shares, how often do you get a pair like that?" },
      solution: ["Equal spins subtract, and at 90° that leaves nothing. So only opposite spins give clicks, and those you can tell apart.", `Up from the left and down from the right is ${num(u)} × ${num(tidy(1 - u))} = ${num(tidy(u * (1 - u)))} of the pairs.`, `Down from the left and up from the right comes up just as often, so together that's ${num(tidy(1 - equal))}.`, `${num(tidy(1 - equal))} × ${c} = ${num(right)} clicks a minute.`],
      sense: `With all spins up you'd get none, and with half up and half down you'd get ${c / 2}. So a counter at 90° can tell you how well the spins in a beam are lined up.`,
      proof: () => { let sum = 0; for (let i = 0; i < 100; i++) for (let j = 0; j < 100; j++) sum += collide(1, 1, i < up === j < up ? -1 : 0); return (c * sum) / 10000 / collide(1, 1, 0); },
    };
  }
  if (kind === 2) {
    const share = r.pick([10, 20, 25, 30, 40, 50, 60, 70, 75, 80, 90]), c = r.pick([20, 40, 60, 80, 100, 120, 200]), q = share / 100, right = tidy(c * (1 + q)), [other, why] = r.pick([["helium-3, which has the same charge but a different nucleus", "helium-3"], ["another kind of nucleus that feels exactly the same push", "the other kind"]] as const);
    return {
      question: `A beam of pure ordinary helium nuclei meets a second beam in which ${share} in 100 are ordinary helium too. The rest are ${other}. If you could tell every pair apart, a counter at 90° would click ${c} times a minute. How many times a minute does it click? (Assume the push and the speeds are the same for all pairs.)`,
      right: { value: right, why: `In ${share} of 100 pairs both are ordinary helium, and those give 2 × ${c}. You can tell the other pairs apart, and they give ${c}. The average is ${num(q)} × ${2 * c} + ${num(tidy(1 - q))} × ${c} = ${num(right)}.` },
      wrong: [
        { value: c, why: "You treated all pairs as if you could tell them apart. But you can't do that with two ordinary helium nuclei.", mistake: "only-the-push", work: ["the same push for all"] },
        { value: 2 * c, why: `You treated all pairs as twins. But you can tell the two apart when one of them is ${why}.`, mistake: "added-too-soon", work: [`2 × ${c} = ${2 * c}`] },
        { value: tidy(2 * q * c), why: "Those are the clicks from pairs of ordinary helium alone. The other pairs give clicks too.", mistake: "some-left-out", work: [`${num(q)} × ${2 * c} = ${num(tidy(2 * q * c))}`] },
        { value: tidy(c * (1 - q)), why: "You let ordinary helium cancel at 90°, the way electrons with equal spins do. But helium nuclei add.", mistake: "wrong-family", work: [`${num(tidy(1 - q))} × ${c} = ${num(tidy(c * (1 - q)))}`] },
      ],
      typed: { unit: "a minute", hint: "What two kinds of pairs meet here, and how often does each come up? What does each kind give at 90°?" },
      solution: ["There are two kinds of pairs, those you can tell apart and those you can't.", `Ordinary helium with ordinary helium makes up ${share} of every 100 pairs. You can't tell those apart, so their arrows add and give 4 |f|², twice as many clicks: ${2 * c}.`, `Ordinary helium with ${why} makes up the other ${100 - share}. You can tell those apart, so they give ${c}.`, `Each pair is one kind or the other from the start, so we average the counts: ${num(q)} × ${2 * c} + ${num(tidy(1 - q))} × ${c} = ${num(right)}.`],
      sense: `It has to be between ${c} and ${2 * c}. The purer the second beam is, the closer you get to ${2 * c}.`,
      proof: () => { let sum = 0; for (let i = 0; i < 100; i++) sum += collide(1, 1, i < share ? 1 : 0); return (c * sum) / 100 / collide(1, 1, 0); },
    };
  }
  const share = r.pick([10, 20, 25, 30, 40, 50, 60, 70, 75, 80, 90]), c = r.pick([20, 40, 60, 80, 100, 120, 200]), q = share / 100, helium = r.chance(0.5), what = helium ? "ordinary helium nuclei" : `${r.pick(HALVES)} with equal spins`, right = tidy(helium ? c * (2 - q) : c * q);
  return {
    question: `Two beams of ${what} meet head-on, with a counter at 90°. You shine light on them to follow each one along its path. In ${share} of 100 collisions, the scattered light really does tell which one came from where. In the others it tells nothing. Two different kinds would give ${c} clicks a minute. How many do you get here?`,
    right: { value: right, why: `Where the light tells them apart, they count as two different kinds and give ${c}. Where it doesn't, their arrows ${helium ? `add and give 2 × ${c}` : "subtract and give nothing"}. ${num(q)} × ${c} + ${num(tidy(1 - q))} × ${helium ? 2 * c : 0} = ${num(right)}.` },
    wrong: [
      { value: helium ? 2 * c : c, why: helium ? "You left out the light. Where it carries a record, you could tell the two ends apart." : "You treated every collision as if the light told them apart. In the others nothing does, and their arrows cancel.", mistake: helium ? "looked-or-not" : "some-left-out", work: [helium ? `4 |f|² for all: ${2 * c}` : `2 |f|² for all: ${c}`] },
      { value: helium ? c : tidy((c * q) / 2), why: helium ? "You treated every collision as if the light told them apart. In the others it gives nothing away, and the arrows add." : "You counted only one of the two particles. When the light tells them apart, either one can land in the counter, and both ways count.", mistake: helium ? "blamed-the-hit" : "some-left-out", work: [helium ? `2 |f|² for all: ${c}` : `|f|² for each, ${num(q)} × ${c} / 2 = ${num(tidy((c * q) / 2))}`] },
      { value: tidy(helium ? c * (1 + q) : c * (2 - q)), why: helium ? "You swapped the two groups. The ones the light tells apart are the ones that give less." : "You let the ones that weren't told apart add, as helium nuclei do. But with spin one half and equal spins, they subtract.", mistake: helium ? "added-too-soon" : "wrong-family", work: [`${num(tidy(helium ? c * (1 + q) : c * (2 - q)))} a minute`] },
    ],
    typed: { unit: "a minute", hint: "Make two groups, one where the light tells them apart and one where it doesn't. Which rule goes with each?" },
    solution: [`In ${share} of 100 the light carries a record, so the two ends are different. Square first: 2 |f|², which is ${c}.`, `In the other ${100 - share} nothing tells them apart. ${helium ? `The arrows add, and 4 |f|² is ${2 * c}.` : "The arrows subtract, and f − f is nothing."}`, `The average is ${num(q)} × ${c} + ${num(tidy(1 - q))} × ${helium ? 2 * c : 0} = ${num(right)}.`],
    sense: helium ? `So the better you follow them, the fewer clicks you get at 90°, down to ${c}.` : `So the light makes clicks show up where there were none before, up to ${c} if you follow them all.`,
    proof: () => { let sum = 0; for (let i = 0; i < 100; i++) sum += collide(1, 1, i < share ? 0 : helium ? 1 : -1); return (c * sum) / 100 / collide(1, 1, 0); },
  };
};

// ---------- Same end or different ends? ----------

const ends: Record<Level, (Case | ((r: Random) => Case))[]> = {
  1: [
    (r) => {
      const [thing, first, second] = r.pick([["An electron", "through one of two holes", "the holes"], ["A photon", "by way of one of two mirrors", "the mirrors"], ["A neutron", "by scattering off one of two equal atoms", "the atoms"], ["A helium atom", "through one of two slits", "the slits"]] as const);
      return {
        question: `${thing} can reach a counter ${first}. Nothing at ${second} or anywhere else gets changed by it. How do you find the chance of a click?`,
        right: ["Add the two arrows, then square", "Both ways lead to the same end, and nothing in the world tells them apart."],
        wrong: [
          ["Square the two arrows, then add", "That's for ways you can tell apart. Here nothing is left behind that could tell you.", "squared-too-soon"],
          ["Multiply the two arrows, then square", "You multiply for steps that follow one another. Here it goes one way or the other.", "plus-for-times"],
        ],
        solution: ["Describe the end: the counter has clicked, and everything else is as it was before.", "Two ways lead to that same end. That's an “or,” so the arrows add.", "Nothing tells the ways apart, so the squaring comes last."],
        sense: "That's why there are stripes: at some places the two arrows line up, and at others they cancel.",
        because: "Close one of the two ways, and at some places the count goes up. That can only happen if the arrows were added before squaring.",
      };
    },
    (r) => {
      const [thing, trace, short] = r.pick([["An electron", "a loose molecule that always starts to spin when an electron flies past", "the molecule is spinning"], ["A helium atom", "a thin film that loses one of its atoms when something flies through", "the film has lost an atom"], ["A neutron", "a nucleus whose spin always flips when a neutron goes by", "the spin has flipped"], ["A photon", "a tiny mirror that swings a little after each push", "the mirror is swinging"]] as const), note = r.pick(["Nobody ever looks at it", "Nobody in the laboratory knows about it", "It would take weeks to check, and nobody does"]);
      return {
        question: `${thing} can reach a screen through hole 1 or hole 2. At hole 1 there's ${trace}. ${note}. Do the arrows for the two ways add before squaring?`,
        right: ["No, because the world ends up different for each way", `After going through hole 1, ${short}. After going through hole 2, nothing has changed there. That difference is enough.`],
        wrong: [
          ["Yes, because nobody knows which hole it was", "It doesn't depend on what people know. The trace is there, and that's enough.", "looked-or-not"],
          ["Yes, because both ways lead to the same place on the screen", "The place is the same, but there's more to the end than the place. Everything else counts too, and that's where the two differ.", "added-too-soon"],
        ],
        solution: ["Describe both ends completely, including everything that was touched.", `By way of hole 1, it's on the screen and ${short}. By way of hole 2, it's on the screen and nothing else has changed.`, "Those are two different ends. So square each arrow by itself, and add the chances."],
        sense: "The stripes on the screen are gone, and they'd come right back if you took away the thing at hole 1.",
        because: "Afterward you could sort the marks on the screen into two piles, those with a trace and those without. Each pile shows only the plain hill behind one hole, and two plain hills on top of each other don't make stripes.",
      };
    },
    (r) => {
      const [first, second, claim] = r.pick([["photons", "heavy atoms", "the particle is heavy"], ["neutrons", "electrons", "the particle has a charge"], ["light", "molecules of 60 carbon atoms", "it's light or matter"], ["slow neutrons", "fast ones", "the particle is fast"]] as const);
      return {
        question: `You do an experiment with two ways to a counter, first with ${first} and then with ${second}. In each case, what decides whether you add arrows before squaring or chances after it?`,
        right: ["Whether the ways can be told apart", "What counts is whether any trace is left in the end, even if nobody reads it. That one question works for every kind of particle."],
        wrong: [
          [`Whether ${claim}`, "The rule is the same for all of them. Something like that only matters if it leads to a trace.", "side-matter"],
          ["Whether anybody is watching the ways", "What counts is a trace, not people.", "looked-or-not"],
        ],
        solution: ["Stripes have been seen with photons, electrons, neutrons, atoms and large molecules.", "So the kind of particle can't be what decides.", "In every one of these experiments, the stripes disappear as soon as something records the way."],
        sense: "Large things rarely show stripes, because air and light hit them all the time, and every hit records something.",
        because: "Take the same kind of electron with and without a lamp at the holes. Nothing about the electron is different, but the stripes come and go.",
      };
    },
    (r) => {
      const [thing, p, q] = r.pick([["An electron", "at one spot on a screen", "at another spot"], ["A neutron", "in counter A", "in counter B"], ["A photon", "on the upper film", "on the lower film"]] as const);
      return {
        question: `${thing} can end up ${p} or ${q}. You know the arrow for each. How do you find the chance that it ends up in one or the other?`,
        right: ["Square each arrow, then add the chances", "These are two different ends, and arrows only add for ways to the same end."],
        wrong: [
          ["Add the two arrows, then square", "Then the two could cancel, and the particle wouldn't be in either place. Different places are different ends.", "added-too-soon"],
          ["Multiply the two arrows, then square", "You multiply when two things both have to happen. But it can't end up in both places.", "plus-for-times"],
        ],
        solution: [`You can tell the end ${p} from the end ${q} by looking at where the particle is.`, "So each end has its own chance, the square of its arrow.", "“One or the other” counts both, so add the two chances."],
        sense: "If you add up the chances for all the places where it can end up, you have to get 1.",
        because: "Put a separate counter at each place. The total number of clicks is just the clicks of one plus the clicks of the other.",
      };
    },
    (r) => {
      const n = r.pick([3, 4, 5]);
      return {
        question: `The recipe has two kinds of adding: arrows before squaring, and chances after squaring. An electron can reach a spot through ${n} holes, and when it lands there, the photon from a lamp may be in either of 2 detectors. What do you add for the holes, and what for the detectors?`,
        right: [`The ${n} holes: add arrows. The 2 detectors: add chances`, "The holes are ways to the same end. The detectors are different ends, because the photon is in a different place."],
        wrong: [
          [`The ${n} holes: add chances. The 2 detectors: add arrows`, "It's the other way around. At the end you can tell where the photon is, but for any one end you can't tell which hole the electron used.", "squared-too-soon"],
          ["Add arrows for both, since nobody looks at the detectors", "It doesn't matter whether anybody looks. A photon in one detector is a different end from a photon in the other.", "looked-or-not"],
        ],
        solution: ["Describe one end completely: electron at the spot, photon in detector 1.", `There are ${n} ways to this end, one through each hole, and their arrows add.`, "Photon in detector 2 is a different end, so do the same thing again for that one.", "Square each of the two sums, and add the two chances."],
        sense: "First you add arrows within each end, then you add chances over the ends. Nearly everything depends on getting that order right.",
        because: "“Where is the photon now?” has an answer that anyone could check. “Which hole was it?” doesn't have one, once you've described the end completely.",
      };
    },
  ],
  2: [
    (r) => {
      const [mark, detail] = r.pick([["the light also goes through a film that turns its polarization by 90°", "the polarization"], ["the mirror also moves a grain of dust", "the moved grain of dust"], ["an atom in the mirror takes a little of the photon's energy and keeps it", "the changed atom"], ["the photon arrives a little later, and the counter notes the time", "the time of arrival"]] as const);
      return {
        question: `Light goes to a counter by way of two mirrors, one photon at a time. On one of the ways, ${mark}. Nobody makes any use of that. What happens to the bright and dark stripes?`,
        right: ["They disappear, because the two ways now end differently", `${capital(detail)} tells them apart, and it doesn't matter whether anyone uses that.`],
        wrong: [
          ["They stay, because nobody makes use of the difference", "It doesn't matter whether anyone uses it. It's enough that the world is different at the end.", "looked-or-not"],
          ["They stay, because it's still the same light", "It's the same kind of light, but the ends are different, and only ways to the same end can interfere.", "side-matter"],
        ],
        solution: ["Describe the end with everything in it, the photon in the counter and also what was left behind.", `Because of ${detail}, the two ways don't lead to the same end.`, "So square each arrow first, then add. The result no longer depends on the angle between them, and the stripes are gone."],
        sense: "If you could completely undo the difference before the end, the stripes would be back.",
        because: "Stripes come from the angle between the arrows, which changes from place to place. If the arrows aren't added, that angle has no effect, so every place gets the same.",
      };
    },
    (r) => {
      const [thing, one, two] = r.pick([["electrons", "spin up", "spin down"], ["neutrons", "spin up", "spin down"], ["protons", "spin up", "spin down"]] as const);
      return {
        question: `Two ${thing} meet, one with ${one} and one with ${two}, and no spin changes along the way. The counter can't see spins, and it clicks for either one. How do you combine the two ways?`,
        right: ["Square each arrow, then add, as for two different kinds", "The spin tells the two apart, whether or not the counter can see it."],
        wrong: [
          ["Subtract the arrows, then square, since both are of the same kind", "Being the same kind isn't enough. Everything has to be equal, including the spin.", "added-too-soon"],
          ["Add the arrows first, since the counter can't tell", "It doesn't matter what the counter can see. A better one could tell, so the ends are different.", "looked-or-not"],
        ],
        solution: ["The two ends are “up in the counter, down on the other side” and “down in the counter, up on the other side.”", "The world is different in those two cases, and another detector could check it.", "So they're different ends: |f(θ)|² + |f(180° − θ)|²."],
        sense: "At 90° that gives 2 |f|², while two with equal spins never come out there at all.",
        because: "Put a filter in front of the counter that only lets spin up through. Now it gets just the clicks from one of the two ways. So all along, the counter was getting two separate counts.",
      };
    },
    {
      question: "When an atom in a crystal deflects a neutron, it gets a kick. Why doesn't the kick tell us which atom it was, so that there are still sharp beams?",
      right: ["Because the atom is mostly left in the same state", "The atom is confined to a small space, so its momentum is uncertain by more than the kick. A push much smaller than that uncertainty leaves no mark."],
      wrong: [
        ["Because the kick is too weak for our instruments", "Better instruments wouldn't help. The atom is mostly in exactly the same state before and after.", "looked-or-not"],
        ["It does tell us, and that's why a crystal can't make any beams", "A crystal does make beams, and strong ones. A kick is only a mark if it changes the state of what was hit.", "blamed-the-hit"],
      ],
      solution: ["Each atom is held in a small space by its neighbors, so the uncertainty principle says its momentum is spread out a lot.", "The kick from a slow neutron is smaller than that spread.", "So afterward the atom is mostly in exactly the same state as before. The crystal as a whole takes up the push.", "With no trace, it's all one end, and the arrows add."],
      sense: "In diamond, the uncertainty is about four times as big as the kick. Now and then a neutron does set the atoms vibrating, and those neutrons don't belong to the beams.",
      because: "Replace the crystal with a gas of loose atoms. There the kick does change the state of one atom, and the sharp beams are gone.",
    },
    (r) => {
      const [clean, dirty, reason] = r.pick([["carbon-12", "ordinary hydrogen", "The nucleus of carbon-12 has no spin that could flip, and the nucleus of hydrogen does"], ["oxygen-16", "ordinary hydrogen", "The nucleus of oxygen-16 has no spin that could flip, and the nucleus of hydrogen does"], ["heavy hydrogen", "ordinary hydrogen", "With ordinary hydrogen it matters a lot which way the spin of the nucleus points, and with heavy hydrogen much less"]] as const);
      return {
        question: `In a beam of neutrons, a sample with ${dirty} glows evenly in all directions. Put a sample with ${clean} in its place, and it hardly glows at all and gives clear beams. Why?`,
        right: ["Spins that can flip mark their atom, and then the arrows don't add", `${reason}. When no atom is marked, the arrows of all the atoms add and make sharp beams.`],
        wrong: [
          ["Hydrogen is so light that the neutrons just knock it around", "It is light, but heavy hydrogen is light too, and it glows far less. The even glow comes from the spins, not from the weight.", "blamed-the-hit"],
          ["The glow shows up because people look at hydrogen more closely", "Nobody has to look. The glow is there from the first neutron on.", "looked-or-not"],
        ],
        solution: ["An even glow means that chances were added, not arrows. So something marks the atoms.", "A neutron can trade spins with a nucleus that has one. Then that nucleus is flipped, and you could find it.", `${reason}.`, "When nothing is marked, all the arrows add, and only sharp beams are left."],
        sense: "That's why people often put heavy hydrogen into large molecules before they study them with neutrons.",
        because: "Line up all the spins, both the neutrons' and the nuclei's. Then there's nothing to trade, and this glow disappears, even though you haven't replaced a single atom.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE);
      return {
        question: `${who} says, "The lamp spoils the stripes because the light kicks the electrons." Which experiment speaks against that?`,
        right: ["With a very long wavelength the stripes come back, though every electron is hit", "That light hits every electron too, but its flash is a big blur that covers both holes. So it hits without telling you anything."],
        wrong: [
          ["With a weaker lamp the stripes come back, because each hit is softer than before", "Weaker light means fewer photons, not softer ones. An electron that gets hit is hit just as hard as before.", "blamed-the-hit"],
          ["With nobody in the room the stripes come back", "They don't. The flash leaves its record in the detector or in the wall, with or without people.", "looked-or-not"],
        ],
        solution: ["To test the idea, we need hits that give nothing away.", "A long wavelength does exactly that. Every electron scatters a photon, but the flash is bigger than the distance between the holes.", "And then the full stripes are there. So what matters isn't the hit, but what it gives away."],
        sense: "In the formula that's the case a = b. A flash is equally likely in either detector, and both ends contain φ₁ + φ₂.",
        because: "The formula with a and b says nothing about how strong a kick is, and it still gives the right count for every wavelength of the lamp.",
      };
    },
  ],
  3: [
    (r) => {
      const [first, second] = r.pick([["helium-4 against helium-4", "helium-4 against helium-3"], ["carbon-12 against carbon-12", "carbon-12 against carbon-13"]] as const);
      return {
        question: `Try ${first}, and then ${second}. Both pairs have the same charges, and we'll take the same speeds and the same push. At 90° the first pair gives about twice as many clicks. How can that be, when nothing about the push has changed?`,
        right: ["In the first pair both are exactly alike, so the arrows add", "Nobody can say which of the two is in the counter, so we add before squaring. In the other pair the nuclei are different, which tells the two ends apart, so the chances add."],
        wrong: [
          ["In the first pair the nuclei also attract each other a little", "You don't need an extra force. The arrow for each way is the same in both cases, and only the way we combine them is different.", "only-the-push"],
          ["The heavier nucleus flies more slowly and misses the counter", "That would shift things a little, but it couldn't give a factor of exactly two at 90°.", "side-matter"],
        ],
        solution: ["In both cases there are two ways to get a click, and at 90° both have the same arrow f.", "If the nuclei are different, anyone could check which one it was, so |f|² + |f|² = 2 |f|².", "If they're alike and have no spin, the two ends are one and the same, so |f + f|² = 4 |f|².", "So the factor of two comes from the rule for adding, and from nothing else."],
        sense: "It may be the strangest thing in this lesson. Just because you can't tell two things apart, a counter clicks twice as often.",
        because: "At other angles the count for the identical pair ripples, sometimes above the count for the other pair and sometimes below it. An extra force wouldn't go up and down like that.",
      };
    },
    (r) => {
      const share = r.pick([5, 10, 20]);
      return {
        question: `All the nuclei in a crystal point down, and all the neutrons come in pointing up. ${share} in 100 of them trade spins with a nucleus and come out pointing down. In front of the counter you put a filter that only lets through neutrons that still point up. What does the counter see as you move it around the crystal?`,
        right: ["The same sharp beams, with almost nothing between them", "The neutrons that get through have left no mark. All their arrows add, and the glow has been filtered out."],
        wrong: [
          ["The same as without the filter, only a little weaker", "The filter doesn't take out some of everything. It takes out just the even glow, and the beams hardly lose anything.", "some-left-out"],
          ["No beams anymore, because the filter is a way of looking", "Checking the neutron's spin tells you nothing about the atom when no spin was flipped.", "looked-or-not"],
        ],
        solution: ["Two groups of neutrons come out of the crystal. Without a flip their arrows add, and with a flip their chances add.", "The first group makes the beams, and the second makes the even glow.", "The filter keeps out the second group. So the beams stay, and the glow is gone."],
        sense: "Laboratories do exactly this to find out which part of a pattern comes from the spins.",
        because: "Turn the filter around, so that only flipped neutrons get through. Now you see the opposite: an even glow with no beams at all.",
      };
    },
    (r) => {
      const what = r.pick(["You use neutrons with a much shorter wavelength", "You send the neutrons in with ten times the speed"]);
      return {
        question: `A crystal gives sharp beams with slow neutrons. ${what}. Now each kick is bigger than the uncertainty in the momentum of an atom in the crystal. What happens to the interference?`,
        right: ["Most of it is lost, because the kick now leaves a mark", "The kick changes the state of the atom that was hit. You can tell an atom that has started vibrating from the others, so each atom becomes a different end."],
        wrong: [
          ["Nothing changes, because the arrows always add in a crystal", "They only add as long as nothing marks the atom, and a crystal doesn't guarantee that.", "added-too-soon"],
          ["It gets stronger, because a harder hit gives a longer arrow", "A harder hit doesn't help the arrows to add. It gives away which atom it was.", "side-matter"],
        ],
        solution: ["Ask what's left behind. A push much smaller than the uncertainty leaves the atom in the state it was in.", "With faster neutrons, the push is bigger than the uncertainty. Afterward the atom is vibrating in a way it wasn't before.", "That's a mark, so the ends are different, and the chances add.", "The beams get weak, and more and more neutrons go into the even part."],
        sense: "Heating a crystal weakens the beams too. When an atom is already vibrating, it's easier for a kick to change how it vibrates.",
        because: "With very fast neutrons, a solid scatters just like a gas of loose atoms. Each hit is between one neutron and one nucleus, and the other atoms play no part.",
      };
    },
    {
      question: "The count for an ordinary beam of electrons is ½ |f(θ) − f(180° − θ)|² + ½ (|f(θ)|² + |f(180° − θ)|²). Why do we add the two halves as chances and not as arrows?",
      right: ["Because the two kinds of pairs are different from the start", "Their spins are different, and different starts never interfere. A pair with equal spins is a different event from a pair with opposite spins, from beginning to end."],
      wrong: [
        ["Because the counter can't see the spins", "It doesn't matter what the counter can see. Even if it could see spins, we'd still add the halves as chances.", "looked-or-not"],
        ["Because electrons subtract, and there can't be two minus signs", "The minus sign belongs inside the first half, where nothing tells the two electrons apart. It has nothing to do with how we put the halves together.", "wrong-family"],
      ],
      solution: ["A beam with spins up and down at random is a mixture. Every single pair has either equal spins or opposite ones.", "Within one kind of pair, there are two ways to get a click, and that's where the rules for arrows apply.", "Between the two kinds, there are no arrows to add, because they begin differently and end differently.", "So we average them, as if we'd tossed two coins for each pair."],
      sense: "If someone mixes up two different experiments, you work out each one by itself and average the results. This is the same thing.",
      because: "You could sort the pairs by their spins beforehand and run them on different days. You'd just add up the counts from the two days, and mixing the days together changes nothing.",
    },
    (r) => {
      const [things, trace] = r.pick([["two helium nuclei", "a photon that shows which one came from the left"], ["two protons with equal spins", "a photon that shows which one came from the left"], ["two electrons with equal spins", "a flash of light that shows which one came from the left"]] as const), helium = things.includes("helium");
      return {
        question: `Somebody wants to follow ${things} through their collision, so they scatter light from them and get ${trace}. What does the counter at 90° show now?`,
        right: ["As many clicks as for two different particles", "The light now carries a record, so you could tell the two ends apart, and the chances add: 2 |f|²."],
        wrong: [
          [helium ? "Still twice as many as for different particles" : "Still nothing at all", "That's only true as long as nothing tells them apart, and now the scattered light does.", "added-too-soon"],
          ["Nobody can say, because the light has knocked them around", "Compared with how hard the two push on each other, the kick from a photon is tiny. What changes the count is the record that the photon carries.", "blamed-the-hit"],
        ],
        solution: ["Without the light, the two ends are one and the same, so we put the arrows together before squaring.", "With the light, there's a record of which one came from where.", "So now there are two ends, and we square each one by itself: |f|² + |f|² = 2 |f|²."],
        sense: "It's the lamp at the two holes again. If there's a record of the way, the interference is gone.",
        because: "Watch the photons too. Where a photon ends up depends on which way it was, so you could sort the clicks into two separate piles, and the counts of two piles just add.",
      };
    },
  ],
};

const ideas: Idea[] = [
  {
    id: "steps-and-ways", name: "Multiply or add?",
    spot: "Something goes through several pieces one after another, or has several ways open. You have to count the ways, put the pieces together or write them with brackets.",
    teach: [
      "Plan a day trip. Two roads lead to the village, and from there three paths go on to the lake. How many trips are there? Three if you take the first road, and three more if you take the second, so 2 × 3 = 6. Every trip is one road and then one path, and that “and then” is what multiplies.",
      "Chances work the same way. Say 1 bus in 2 is on time, and 1 boat in 5 still has a free seat. Then the trip works out 1 time in 10, because half of a fifth is a tenth. A chance is the square of an arrow, so the arrows have to multiply as well. You multiply their lengths, and since each piece turns the arrow further, you add the angles.",
      "Now for “or.” You can get to the lake by the first road or by the second, and those are separate trips. With arrows, that means you work out one arrow for each way and then add them all up.",
      "The brackets are just a ticket, printed from right to left. ⟨x | 5⟩⟨5 | 2⟩⟨2 | s⟩ takes you from s to 2, from 2 to 5 and from 5 to x. The joins have to fit, just as with trains, where you leave from the station you arrived at.",
    ],
    see: {
      demo: { plot: "patharrows" },
      guess: "When there are walls and holes everywhere, every path is a way of its own. Here the paths add their arrows one after another. Look at the line “Total so far”. Will it grow evenly from left to right, or mostly in one part?",
      saw: "It grows mostly in the middle, between about −1 and +1. The paths there are less than half a wavelength longer than the quickest one, so their arrows mostly agree. Farther out the arrows turn faster and faster, and the total just wobbles. With shorter waves, at 3, the part that counts shrinks to ±0.41.",
    },
    plan: [
      "Say it in words: is it first this and then that, or either this or that?",
      "For “and then,” multiply the lengths and add the angles.",
      "For “or,” list the ways, find one arrow for each, and add them.",
      "To count the ways, multiply the choices at each wall. If some choices don't go together, count hole by hole.",
      "In a bracket, the start is on the right. Check that the joins fit.",
    ],
    say: {
      ask: "Why do you multiply the arrows along one way but add the arrows of different ways?",
      points: ["Along one way, both steps have to happen", "If 1 in 4 gets past the first step and 1 in 10 of those gets past the second, that's 1 in 40", "Different ways are alternatives that lead to the same end", "Alternatives can line up or cancel, so you lay their arrows tip to tail"],
      model: "Along one way, both steps have to happen, one after the other. If 1 electron in 4 gets to the hole and 1 in 10 of those goes on to the screen, that's 1 in 40. So the chances multiply, and the arrows have to multiply with them. Different ways are something else. The electron doesn't need all of them, because each one leads to the same end. So we lay those arrows tip to tail, and they can line up or cancel.",
    },
    step: "Cut each way into pieces",
    before: { lesson: "the-only-mystery", what: "what an amplitude is, and why two open holes make stripes" },
    make: stepsAndWays,
  },
  {
    id: "ways-to-chance", name: "From the pieces to the chance",
    spot: "You're given lengths and angles, or paths and wavelengths, and the question is how often a counter clicks.",
    teach: [
      "Think of a copy machine. Copy a drawing at 50 percent, then copy the copy at 40 percent, and it's a fifth of its original size, because the sizes multiply. If the sheet was also crooked by 30° the first time and by another 20° the second, the drawing is turned by 50°, because the angles add. Multiplying arrows is exactly that.",
      "Now you have one arrow for each way, and you lay them tip to tail. With lengths 3 and 4, the total can be 7 if they point the same way, 1 if they point in opposite directions, and 5 at a right angle. For any angle δ between them, the square of the total is a² + b² + 2 a b cos δ. That square is the chance, so you square last, and only once.",
      "So where do the angle and the length come from? An arrow turns once around for every wavelength of its path, so if one path is half a wavelength longer, its arrow points the opposite way. And for a small source the length goes as 1/r, because the same particles are spread over a sphere whose area grows as r².",
      "If you're given counts instead of arrows, take square roots first. A way that brings 9 clicks and one that brings 4 have arrows of 3 and 2. Together they can give anything between 1 and 25 clicks.",
    ],
    see: {
      demo: { widget: "vectors" },
      guess: "Set A to length 4 and B to length 3. With both at 0° the sum is 7 long, and squared that's 49. Now turn B to 90° and then to 180°. How long will the sum be each time, and what are the squares?",
      saw: "At 90° the sum is 5 long, and squared that's 25, exactly 16 + 9. At 180° it's only 1 long, and squared that's 1. Neither arrow has changed its length, but the chance has dropped from 49 to 1.",
    },
    plan: [
      "Along each way, multiply the lengths and add the angles.",
      "Find the angle between the ways. A path difference of one wavelength is 360°.",
      "Could anything tell the ways apart? If not, lay the arrows tip to tail.",
      "Square the total, once and at the very end.",
      "Check that it's between (a − b)² and (a + b)².",
    ],
    say: {
      ask: "Two ways lead to a counter. By itself, one gives 9 clicks a minute and the other gives 4. How can you get 25 with both open?",
      points: ["The counts are the squares of the arrows", "So the arrows are 3 and 2 long", "If nothing tells the ways apart, the arrows add first", "In step you get 3 + 2 = 5, and squared that's 25, but at other places it's as little as 1"],
      model: "It's the arrows that add, not the clicks. The clicks go as the square of an arrow, so the two arrows are 3 and 2 long. If nothing tells the ways apart, we lay them tip to tail. Where they point the same way we get 5, and squared that's 25. Where they point in opposite directions we get 1, and squared that's only 1. If you average over all the places it's 13 again, so the extra clicks don't come from nowhere.",
    },
    step: "Work one through",
    before: { lesson: "vectors", what: "how two arrows are added tip to tail" },
    make: waysToChance,
  },
  {
    id: "spy-lamp", name: "A lamp that's sometimes wrong",
    spot: "There's a lamp at the holes, but it's sometimes wrong or misses some electrons. You want to know what's left of the stripes.",
    teach: [
      "Imagine a building with two doors, and a doorman who writes down who came in by which door. If he sees well, his notes tell you everything. If he needs glasses, he's wrong now and then. And if he's just guessing, his notes are worthless. The flash from a lamp is like that doorman. The more you can trust it, the weaker the stripes.",
      "Let a be the arrow for a flash in the right detector and b the one for the wrong detector. Their squares are the shares of the flashes, so a² + b² = 1. Now follow the recipe. The end “electron here, flash in D₁” can happen by way of hole 1, a φ₁, or by way of hole 2, b φ₂. It's the same end, so add and then square. For D₂, do the same with a φ₂ + b φ₁. Those are two different ends, so add the two chances.",
      "Multiply it all out, and something simple is left. The two plain hills stay, and the stripes get multiplied by 2 a b. With a perfect lamp b is 0, so there are no stripes. If a flash is wrong half the time, 2 a b is 1, and all of the stripes are there.",
      "In between, the arrows can surprise you. If only 1 flash in 100 is wrong, b isn't 0.01 but 0.1, and 20 percent of the stripes are back.",
    ],
    see: {
      demo: { plot: "flashcount" },
      guess: "Let 20 in 100 flashes reach the wrong detector. How much of the stripes will be left: 20 percent, 40 percent or 80 percent? Make a guess, and then look below the graph.",
      saw: "It's 80 percent. The arrows are 0.89 and 0.45, and twice their product is 0.80. With 10 wrong flashes in 100 it's 60 percent, and with only 1 in 100 it's already 20. It takes very few wrong flashes to bring back a lot of the stripes.",
    },
    plan: [
      "Turn the shares into arrows: a and b are the square roots, with a² + b² = 1.",
      "List the ends: flash in D₁, flash in D₂, and maybe no flash at all.",
      "For each end, add the ways through hole 1 and hole 2, and square.",
      "Add the chances for the different ends.",
      "Check that it's between the values for no lamp and for a perfect lamp.",
    ],
    say: {
      ask: "A lamp hits every electron at the holes. How can there still be stripes?",
      points: ["The hit by itself doesn't decide it", "What counts is whether the flash gives away the hole", "With a long wavelength, the flash is a blur that covers both holes", "Then both holes lead to the same end, and the arrows add"],
      model: "Getting hit isn't what wipes out the stripes. What counts is whether the flash gives away the hole. If the light has a long wavelength, a flash is a big blur that covers both holes, and it goes into either detector equally often. So the flash tells you nothing about which hole the electron used. Both ways lead to the same end, their arrows add, and the stripes are there. With a short wavelength, the flash gives away the hole, and the stripes are gone.",
    },
    step: "Four ways and two ends",
    before: { lesson: "the-only-mystery", what: "what a lamp at the two holes does to the stripes" },
    make: spyLamp,
  },
  {
    id: "same-end", name: "Same end or different ends?", concept: true,
    spot: "The question is whether arrows add or chances add, or whether something interferes. It may bring in a trace, a flipped spin or somebody watching.",
    teach: [
      "Two hikers come down to the same cabin, one over the mountain pass and one through the valley. If they both show up clean and dry, nobody can say who took which way. If the one from the pass has snow on their boots, anyone can. It doesn't matter whether somebody looks at the boots, because the snow is there.",
      "Quantum mechanics asks exactly that question. Describe the end completely, with everything in it: the particle, its spin, every photon that was scattered, every atom that was flipped. If two ways lead to an end where all of that is the same, add their arrows and square once. If anything at all is different, even a single spin, square each one by itself and add the chances.",
      "It doesn't matter how heavy the particle is, whether it has a charge or who's watching. It doesn't even matter how hard something was hit, only whether it's different afterward. An atom held in a crystal can take a small push and still be in the same state as before. Then there's no trace, and the arrows add.",
      "One more thing. Sometimes the beginnings are different, like the spins in an ordinary beam. Then no arrows add between them. You work out each kind by itself and take the average.",
    ],
    see: {
      demo: { plot: "neutronglow" },
      guess: "At first no neutron flips a spin, and you see sharp beams. Now set the flipped ones to 50 percent, with 10 atoms in the row. What will you find between the beams, and what will happen to the beams themselves?",
      saw: "Now there's an even glow between the beams, the same in all directions, 5 times what one atom gives. The flipped neutrons add only as chances. The beams have dropped to half, from 100 to 50 times one atom, because only the unflipped half still add as arrows.",
    },
    plan: [
      "Describe the end completely: every particle, every spin, every trace.",
      "Do two ways lead to an end where all of that is the same? Then add their arrows.",
      "Is anything different? Then square each one, and add the chances.",
      "Leave people out of it. If you could find out in principle, that's enough.",
    ],
    say: {
      ask: "What does it mean to say you can tell two ways apart, if nobody is there to do it?",
      points: ["It means the world is different at the end", "A trace is enough: a flipped spin, a scattered photon, a moved grain of dust", "It has to be possible in principle to find it", "Nobody has to look for it"],
      model: "It means that something in the world is different at the end, depending on the way. A spin has flipped, a photon has flown off, or a grain of dust has moved. If somebody searched, they could find that trace. That's enough, and nobody actually has to do it. It's like footprints in the snow, which are there whether or not anybody comes by. If there's no trace like that, the two ways end in exactly the same world, and then their arrows add.",
    },
    step: "The recipe",
    before: { lesson: "the-only-mystery", what: "when the stripes appear and when they vanish" },
    make: fromCases(ends),
  },
  {
    id: "many-atoms", name: "Many atoms, many arrows",
    spot: "Many equal atoms scatter something, and you want the strength of a beam, the glow around it, or the direction where everything cancels.",
    teach: [
      "Two hundred people are walking across a light footbridge. If everyone steps at their own pace, the bridge trembles a little. If they all step at the same moment, it swings a long way, and that has really happened. It's the same people with the same feet, and the only difference is whether they're in step.",
      "The atoms in a crystal are like that crowd. In some directions, each path is longer than its neighbor's by a whole number of wavelengths, so all N arrows point the same way. The sum is N long, and the count goes as N². With 200 atoms that's 40,000 times what one atom gives.",
      "In most other directions, each arrow is turned a bit compared with the one before. Lay them tip to tail and the row bends, like a chain. After a full turn it closes into a ring, and nothing is left. The more atoms there are, the smaller the turn it takes to close the ring, and that's why big crystals make sharp beams.",
      "But a neutron can also flip the spin of the atom that scatters it. That atom is now marked, so it's a different end. For these neutrons the chances add, so the count only goes as N, and it's the same in every direction. That's the glow.",
    ],
    see: {
      demo: { widget: "arrowrow" },
      guess: "Take 8 arrows with an angle of 5° from one to the next. How long will the sum be, nearly 8 or a lot less? Then find the smallest angle at which 8 arrows add up to nothing.",
      saw: "At 5° the sum is still 7.8 long, because the row bends by only 35° in all. At 45° it has closed into a ring, since 8 × 45° = 360°, and nothing is left. With 20 arrows, an angle of 18° is enough. The longer the row, the smaller the turn that wipes it out.",
    },
    plan: [
      "Sort the neutrons: which ones leave a mark on their atom, and which don't?",
      "No mark: lay the arrows tip to tail. In step, the count is N² times one atom.",
      "Out of step: how many arrows make one full turn? A ring like that gives nothing.",
      "With a mark: the count is N times one atom, in every direction.",
      "Those are different ends, so add the two parts as counts.",
    ],
    say: {
      ask: "Two hundred atoms send 40,000 times as many neutrons into a beam as one atom does. Aren't we getting something for nothing?",
      points: ["In the beam all the arrows are in step, so they add up to 200", "The count goes as the square, 40,000", "In nearly all other directions the arrows cancel", "Far fewer arrive there than from separate atoms, so overall nothing is gained"],
      model: "No, it only looks that way if you're standing in the beam. There all 200 arrows point the same way, so the sum is 200 long, and squared that's 40,000. But the beams are narrow. In nearly all other directions the arrows curl up and cancel, and far fewer neutrons arrive than 200 separate atoms would send. If you add up all the directions, the crystal hasn't made any neutrons. It has just gathered them into a few directions.",
    },
    step: "Eight atoms in a row",
    before: { lesson: "interference", what: "how a row of equal senders gives a few strong directions" },
    make: manyAtoms,
  },
  {
    id: "twins", name: "Two particles you can't tell apart",
    spot: "Two particles collide, and a counter clicks for either one. They may be the same kind or not, with spins that are lined up or random.",
    teach: [
      "A red billiard ball and a white one hit each other, and one of them rolls into the side pocket. Which one? You look at the color. If both are white, you can still follow each one with your eyes. But two helium nuclei have no color, no scratch and no path that anyone could follow. So “the left one in the counter” and “the right one in the counter” aren't two ends that look alike. They're one and the same end.",
      "And there are two ways to get to it. Either one nucleus turns by θ, or the other turns by 180° − θ. Call the arrows f₁ and f₂. Two different kinds, call them strangers, give f₁² + f₂². Twins like helium give (f₁ + f₂)². At 90° both arrows are the same, so that's 2 against 4.",
      "Some twins subtract instead, and give (f₁ − f₂)². Electrons, protons and neutrons all do, because they have spin one half. At 90° nothing is left. We take this minus sign from experiment.",
      "Then there's the spin itself. You can tell an electron with spin up from one with spin down, so those two count as strangers. In an ordinary beam, half of the pairs have equal spins and half have opposite ones. So you take the average, and at 90° that's half of what strangers would give.",
    ],
    see: {
      demo: { plot: "twins" },
      guess: "Leave the push at 0 and read off the three numbers at 90°. Then set the angle to 60°, where the arrow for the gentler turn is three times as long as the other one. Which of the three will be biggest? And will the average of the two kinds of twins still equal the number for strangers?",
      saw: "At 90° you get 2.00, 4.00 and 0.00. At 60° strangers give 4.44, twins that add give 7.11 and twins that subtract give 1.78. Those are in the ratio 10 to 16 to 4, which is 3² + 1², (3 + 1)² and (3 − 1)². And the average of 16 and 4 is 10 again.",
    },
    plan: [
      "There are two ways: one particle turns by θ, or the other turns by 180° − θ. Find both arrows.",
      "Could anything tell the two apart, such as their kind or their spin? Then square first and add.",
      "If not, helium nuclei add, and electrons, protons and neutrons subtract. Then square.",
      "With random spins, half of the pairs are twins and half are strangers. Average the counts.",
      "Check at 90°: 2 for strangers, 4 or 0 for twins.",
    ],
    say: {
      ask: "Two electrons with the same spin never come out at right angles to the line they came in on. Does something push them away from there?",
      points: ["There's nothing special about the push at 90°", "There are two ways to the same end, and nobody can tell which it was", "At 90° both ways have the same arrow", "Electrons subtract, and f − f is nothing"],
      model: "No, nothing pushes them away. Electrons with opposite spins repel each other just as strongly, and they do come out there. But when the spins are equal, nobody can say which of the two is in the counter. So there are two ways to the same end, and for electrons we subtract one arrow from the other. At 90° both turns are the same, so the two arrows are the same, and f minus f is nothing.",
    },
    step: "Who hit the counter?",
    before: { lesson: "momentum", what: "why two things that meet with equal and opposite momentum also leave in opposite directions" },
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
      solution: ["Say it in words: first from A to B, and then from B to C. Both steps have to happen.", "If 1 in 4 gets to B, and 1 in 10 of those gets to C, that's 1 in 40. So the chances multiply.", "A chance is the square of an arrow, so the arrows have to multiply too. You multiply the lengths, and the angles add."],
      sense: "Every extra step makes it less likely. Multiply two arrows shorter than 1 and you get something shorter than both, but adding their lengths would give you more.",
    },
    // A wall with 2 holes, then a wall with 3 holes, then a screen.
    "nb5t8t": {
      idea: "steps-and-ways", level: 1,
      typed: [
        { value: 5, why: "You added the holes. But after either of the 2 holes it can use any of the 3, so it's 2 times 3.", mistake: "plus-for-times", work: ["2 + 3 = 5"] },
        { value: 18, why: "You counted the pieces. Each way does have three, but you multiply them, and that leaves a single arrow.", mistake: "plus-for-times", work: ["6 ways × 3 pieces = 18"] },
        { value: 3, why: "That's right for one of the holes in the first wall, but there are two of them.", mistake: "some-left-out", work: ["1 × 3 = 3"] },
        { value: 2, why: "Those are the holes in the first wall. Behind each of them there are three ways to go on.", mistake: "some-left-out", work: ["2 holes, 2 ways"] },
      ],
      solution: ["A way is one hole in the first wall and then one hole in the second.", "From hole 1 there are 3 ways to go on, and from hole 2 there are 3 again.", "That makes 2 × 3 = 6 ways, and each has one arrow, which is a product of three pieces."],
      sense: "If you number the holes 1 and 2, then 3, 4 and 5, you can write them all down: 1 and 3, 1 and 4, 1 and 5, 2 and 3, 2 and 4, 2 and 5.",
    },
    // Two ways: 0.5 and 0.6, 0.5 and 0.2, pointing the same way.
    "x4ty3p": {
      idea: "ways-to-chance", level: 2,
      typed: [
        { value: 0.1, why: "You squared each way and then added the chances. But nothing tells the ways apart, so the arrows add before you square.", mistake: "squared-too-soon", work: ["0.30² + 0.10² = 0.09 + 0.01 = 0.10"] },
        { value: 0.4, why: "That's how long the total arrow is. The chance is its square.", mistake: "arrow-is-chance", work: ["0.30 + 0.10 = 0.40"] },
        { value: 0.04, why: "You subtracted one arrow from the other. But they point the same way, so they add.", mistake: "lost-angle", work: ["0.30 − 0.10 = 0.20", "0.20² = 0.04"] },
        { value: 0.09, why: "That's the chance for the first way alone. The second way has an arrow too.", mistake: "some-left-out", work: ["0.5 × 0.6 = 0.30", "0.30² = 0.09"] },
        { value: 0.77, why: "You added along each way and then multiplied the ways. It's the other way around.", mistake: "plus-for-times", work: ["(0.5 + 0.6) × (0.5 + 0.2) = 0.77"] },
      ],
      solution: ["Along the first way, one piece follows the other, so multiply: 0.5 × 0.6 = 0.30.", "The second way gives 0.5 × 0.2 = 0.10.", "Nothing tells the ways apart, and both arrows point the same way, so we add: 0.30 + 0.10 = 0.40.", "Square last: 0.40² = 0.16."],
      sense: "By itself, the second way would give a chance of only 0.01. But together with the first one, it raises the chance from 0.09 to 0.16.",
    },
    // At a dark stripe φ₁ = 1 and φ₂ = −1, with a = 0.8 and b = 0.6.
    "uhmvqy": {
      idea: "spy-lamp", level: 2,
      typed: [
        { value: 2, why: "You squared φ₁ and φ₂ by themselves, which is right for a perfect lamp. This one often sends the photon to the wrong detector, so the arrows still cancel most of the way.", mistake: "squared-too-soon", work: ["1² + (−1)² = 2"] },
        { value: 0.04, why: "That's the end with the photon in D₁. The end with the photon in D₂ gives just as much.", mistake: "some-left-out", work: ["(0.8 − 0.6)² = 0.04"] },
        { value: 3.92, why: "The minus sign of φ₂ got lost. Without it, this would be a bright stripe.", mistake: "lost-angle", work: ["(0.8 + 0.6)² = 1.96", "2 × 1.96 = 3.92"] },
        { value: 0.4, why: "You added the lengths of the two arrows. Square each of them first.", mistake: "arrow-is-chance", work: ["0.2 + 0.2 = 0.4"] },
      ],
      solution: ["There are two ends, a flash in D₁ and a flash in D₂.", "For D₁, a φ₁ + b φ₂ = 0.8 × 1 + 0.6 × (−1) = 0.2, and squared that's 0.04.", "For D₂, a φ₂ + b φ₁ = 0.8 × (−1) + 0.6 × 1 = −0.2, and squared that's 0.04 too.", "Those are different ends, so add the chances: 0.04 + 0.04 = 0.08."],
      sense: "It should be between 0, for no lamp, and 2, for a perfect one. It's much closer to 0, so this lamp tells you very little.",
    },
    // Why not also add the arrows for photon in D₁ and photon in D₂?
    "qeg3qd": {
      idea: "same-end", level: 2, options: [{ mistake: "side-matter" }, null, { mistake: "side-matter" }],
      solution: ["Describe the two ends completely. One is electron at x, photon in D₁. The other is electron at x, photon in D₂.", "The photon is in a different place in each, so the world is different, and anyone could find out.", "Arrows only add for ways to the same end. So we square each of the two sums, and then add the chances.", "It makes no difference that we didn't care about the photon."],
      sense: "Within each end the arrows do add. For D₁ that's a φ₁ + b φ₂, and each of those terms is an arrow for an electron and a photon together.",
    },
    // 200 atoms scatter exactly in step.
    "18t12z3": {
      idea: "many-atoms", level: 2,
      typed: [
        { value: 200, why: "You added the chances for the 200 atoms. That would be right if something recorded which atom it was.", mistake: "squared-too-soon", work: ["200 × 1 = 200"] },
        { value: 400, why: "You doubled it instead of squaring. 200² is 200 times 200.", mistake: "counts-evenly", work: ["2 × 200 = 400"] },
        { value: 14.14, why: "You took the square root. To get from an arrow to a chance, you square.", mistake: "arrow-is-chance", work: ["√200 = 14.1"] },
      ],
      solution: ["Nothing records the atom, so all 200 ways lead to the same end, and the arrows add.", "They're in step, so the sum is 200 times as long as one arrow.", "The count goes as the square: 200² = 40,000 times 1 neutron an hour."],
      sense: "The extra neutrons aren't free. In nearly all other directions the arrows cancel, and far fewer than 200 arrive.",
    },
    // A neutron flipped the spin of one atom, but nobody checked which.
    "1et49f1": {
      idea: "same-end", level: 1, options: [{ mistake: "looked-or-not" }, { mistake: "added-too-soon" }, null],
      solution: ["Compare the ends. A world where atom 5 has flipped is different from one where atom 6 has flipped.", "You could find out which atom it was, even though nobody has to.", "So every atom is a different end. Square each arrow, then add. These neutrons don't interfere."],
      sense: "You can see it in the experiment: the neutrons with a flipped spin make an even glow, without any beams.",
    },
    // Both are helium nuclei, the counter stands at 90°.
    "2ihlh1": {
      idea: "twins", level: 1, options: [{ mistake: "only-the-push" }, null, { mistake: "some-left-out" }],
      solution: ["There are two ways to get a click: the nucleus from the left lands in the counter, or the one from the right does.", "You could tell helium from neon, so there it was |f|² + |f|² = 2 |f|².", "Nothing can tell two helium nuclei apart. So it's one and the same end, and the arrows add first.", "f + f = 2 f, and squared that's 4 |f|², twice as many."],
      sense: "If more of them come out at the side, fewer come out in other directions. The total number of nuclei stays the same.",
    },
    // Strangers would give 40 clicks a minute at 90°. Real electrons in an ordinary beam?
    "133xt0p": {
      idea: "twins", level: 2,
      typed: [
        { value: 40, why: "You treated every pair as if you could tell the two apart. But half of the pairs have equal spins, and those never come out at 90°.", mistake: "forgot-mixture", work: ["2 |f|² for every pair: 40"] },
        { value: 80, why: "You added the arrows, as for helium nuclei. But electrons with equal spins subtract, and with opposite spins you can tell them apart.", mistake: "wrong-family", work: ["2 × 40 = 80"] },
        { value: 10, why: "You counted only one of the two unequal pairs. Up with down and down with up both give clicks.", mistake: "some-left-out", work: ["a quarter of 40 is 10"] },
        { value: 0, why: "That's right for pairs with equal spins. But in an ordinary beam, half of the pairs have opposite spins.", mistake: "forgot-mixture", work: ["f − f = 0 for every pair"] },
      ],
      solution: ["In an ordinary beam, four kinds of pairs are equally common: up and up, down and down, up and down, and down and up.", "With equal spins, nothing tells them apart, and electrons subtract. At 90° that's f − f = 0.", "With opposite spins, the spin tells them apart, so if every pair were like that you'd get 40.", "But they're only half of the pairs: ½ × 0 + ½ × 40 = 20."],
      sense: "If you sorted the beams and only let spin up through, the counter would never click.",
    },
    // What has the final say about whether to add amplitudes or chances?
    "1dyje4c": {
      idea: "same-end", level: 1, options: [null, { mistake: "side-matter" }, { mistake: "looked-or-not" }],
      solution: ["The rules never ask how heavy a particle is or who's in the room.", "They ask whether the ways end in exactly the same world. If they do, the arrows add.", "If anything is different at the end, such as a photon, a spin or a grain of dust, the chances add."],
      sense: "With heavy things you nearly always add chances, but only because air and light hit them all the time, and every hit leaves a trace.",
    },
  },
};
