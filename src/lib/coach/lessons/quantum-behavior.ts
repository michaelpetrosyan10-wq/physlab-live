/** The coach for "Quantum behavior". See README.md in the folder above. */
import { type Case, fromCases, solve } from "../tools";
import type { Random } from "../random";
import type { Idea, LessonCoach, Level, Made, Mistake } from "../types";
import { capital, num, PEOPLE, raised, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "hole-or-other", habit: "everyday", name: "It took one hole or the other",
    thinking: "Everything you've ever thrown at a fence with two gaps went through one gap or the other. And an electron always lands in one piece, so it seems it must have come through one of the holes, even if nobody can say which.",
    why: [
      "Test that at a dark stripe. With hole 2 closed, maybe 40 electrons a minute land there. Open hole 2 as well, and hardly any do. If each electron used one hole and didn't care about the other, a second open hole could only bring more of them, never fewer.",
      "The idea isn't nonsense, though. If you put something at the holes that shows which one was used, it comes out true every time, but then the stripes are gone. It's only when nothing shows the hole that assuming \"one or the other\" gives you the wrong numbers.",
    ],
    fix: "Only say which hole it was if something in the world shows it. Otherwise, work with both ways together.",
    always: "If nothing records the hole, don't assume it was one or the other.",
  },
  {
    id: "pieces-or-crowd", habit: "picture", name: "Explained it with pieces or with a crowd",
    thinking: "The stripes look like something waves would do, and they need both holes. So it seems that each electron must split up and spread out like water, or that lots of electrons push each other into place. Both are reasonable ideas, and both can be tested.",
    why: [
      "Start with the crowd. Send the electrons so rarely that each one has landed long before the next one leaves. When this was filmed in 1989, they were about 150 km apart on average, in an apparatus as tall as a person. The stripes appeared anyway.",
      "Now the pieces. Put a counter right behind each hole. If electrons split, both counters would click softly together, but they never do. You always get one full click in one of them. What there is for each hole is an amplitude, and that's a number for working out chances, not a piece of an electron.",
    ],
    fix: "Keep two things apart: what arrives, which is always one whole electron, and what sets the chances, which is the sum of two amplitudes.",
    always: "Electrons land whole. Only the amplitudes add up over both holes.",
  },
  {
    id: "people-matter", habit: "cause", name: "Thought it matters that somebody looks",
    thinking: "The word \"watching\" makes you think of a person, or of a mind that finds something out. So it sounds as if the electron has to notice it's being watched, or as if somebody really has to look before anything changes.",
    why: [
      "Leave the lamp on, lock the room and go home. The next day there are no stripes on the film. Now switch the lamp off and stare at the wall as hard as you can, and the stripes are there. So it's the lamp that counts, not your eyes.",
      "The light has hit the electron and carries a record of the hole away with it, whether anybody reads it or not. A single atom knocked out of place would do the same.",
    ],
    fix: "Whenever you read \"watch\", think \"leave a trace\". Then ask whether anything in the world ends up different for the two ways.",
    always: "Ask what was recorded, never who looked.",
  },
  {
    id: "better-tool", habit: "everyday", name: "Waited for a better tool",
    thinking: "Tools get better every year, and what's blurry today is sharp tomorrow. So this limit looks like a weakness of our lamps and rulers rather than a law of nature.",
    why: [
      "Let's try to build the better lamp. Weaker light has fewer photons, but each one kicks as hard as before. Gentler photons have longer waves, and a flash seen with long waves is a wide blur. By the time the kick is gentle enough to spare the stripes, the blur covers both holes.",
      "With an ordinary tool you can improve one thing and leave the other alone. Here the two are tied together by a single number, h, and it has been the same in every experiment for more than a hundred years.",
    ],
    fix: "Go through what the better tool would have to do, step by step. If it needs a short wave and a gentle kick at the same time, it can't exist.",
    always: "Gentler light is blurrier light, and no tool gets around that.",
  },
  {
    id: "add-chances", habit: "adding", name: "Added chances where amplitudes add",
    thinking: "Two ways lead to the same place, and each has its own chance or strength, so you added the two. That's exactly right for dice, for pellets, and for people coming in through two doors.",
    why: [
      "Take two equal waves that arrive half a wave apart. Each one alone gives an intensity of 1, so if intensities added, you'd get 2. But the crest of one meets the trough of the other and the water stays still, which is 0. You can't get that by adding two positive numbers.",
      "What adds up is the heights, or for electrons the amplitudes, and those can cancel each other. You get the chance at the very end, by squaring the sum.",
    ],
    fix: "As long as nothing records the way, add first and then square. Add the squares only when there is a record.",
    always: "No record: add first, then square.",
  },
  {
    id: "record-ignored", habit: "limits", name: "Didn't compare the two endings",
    thinking: "Which rule you need depends on one quiet question: does the world end up different for the two ways? It's easy to pass over. A tiny trace that nobody will ever read doesn't seem to count. Or it goes the other way, and any contact at all seems to count, even when it's the same for both ways.",
    why: [
      "In a 1998 experiment, atoms could take two ways, and microwaves flipped a switch inside the atom on one of them. The push was far too weak to blur anything, and nobody read the switch. The stripes vanished anyway.",
      "It's all in the ending. One way leaves the world with a flipped switch in it and the other doesn't, so these are two different endings, and different endings never cancel. How small the switch is doesn't matter. But flip it on both ways, and the endings are the same again, so the stripes come back.",
    ],
    fix: "Before you add, compare the two endings. If anything anywhere is different, square first and then add. If they're the same down to the last atom, add first.",
    always: "Compare the endings first. If they differ, square each one, then add.",
  },
  {
    id: "amplitude-is-chance", habit: "names", name: "Mixed up amplitude and chance",
    thinking: "Amplitude and chance go together, and more of one means more of the other. So it's easy to read one as if it were the other, or to assume they grow in the same proportion.",
    why: [
      "A chance is never negative. An amplitude can be, and it can even point in any direction, like an arrow. So they can't be the same thing.",
      "If you double an amplitude, the chance becomes four times as large, not twice. That's exactly what happens in the middle of the screen, where two equal amplitudes give four times as many electrons as one hole.",
    ],
    fix: "To go from an amplitude to a chance, square it. To go from a chance back to the size of the amplitude, take the square root.",
    always: "Chance is amplitude squared. Amplitude is the root of the chance.",
  },
  {
    id: "one-part-only", habit: "part", name: "Left out one part",
    thinking: "What you used is right as far as it goes. There's just one more part that belongs to it, and it's easy to miss: how far one wave lags behind, the 2 in front, the second hole, or the electrons that nobody caught.",
    why: [
      "Check the rule on the easiest case. Two waves of height 1 in step have to give a height of 2, so an intensity of 4, and the rule says 1 + 1 + 2 × 1 × 1 = 4. Leave out the 2 in front and you get 3. Leave out the whole last term and you get 2. Leave out one hole and you get 1.",
      "So every part has a job. The two squares are what each hole gives on its own. The last term is what the two do together, and the lag decides whether they help each other or cancel.",
    ],
    fix: "Write the whole rule down before you put in any numbers. Then find each part of it in the question.",
    always: "Write the full rule first, then fill in every part of it.",
  },
  {
    id: "lost-sign", habit: "direction", name: "Lost a minus sign",
    thinking: "Your sizes are right, but one part went in with the wrong sign. The only thing that tells you whether the second way helps the first or works against it is a small minus sign or the lag, and on paper a lag of 120° looks like any other number.",
    why: [
      "Follow the second wave as it falls behind. In step, it helps as much as it can. A quarter of a wave behind, it neither helps nor hurts. After that it works against the first wave, and at half a wave behind it does so with its full strength.",
      "So past 90° the last term has to be subtracted. If you add it there, a place where the waves work against each other comes out brighter than one where the two have no effect on each other at all.",
    ],
    fix: "Before you calculate, say in words whether the two help each other or work against each other. Then check whether your number is above or below the plain sum.",
    always: "More than a quarter wave behind means less than the plain sum.",
  },
  {
    id: "all-or-nothing", habit: "limits", name: "Thought the lamp was all or nothing",
    thinking: "With the lamp on there are no stripes, and with it off there are. So it seems that all the electrons have to do the same thing: either the lamp ruins the pattern for every one of them, or it's too dim to matter at all.",
    why: [
      "A dim lamp doesn't send weaker photons, it sends fewer of them. So some electrons meet a photon and others don't. The ones that didn't have left no trace anywhere, and nothing about them has changed.",
      "Sort the clicks into two lists, seen and not seen. The seen ones make smooth hills, and the unseen ones make perfect stripes. What you find on the film is both, one on top of the other.",
    ],
    fix: "Split the electrons into seen and unseen. Use the right rule for each group, and add the two groups at the end.",
    always: "Make two lists: the seen ones act like pellets, the unseen like waves.",
  },
  {
    id: "same-start-same-end", habit: "everyday", name: "Same start must mean same end",
    thinking: "If you throw a stone twice in exactly the same way, it lands in the same place twice. If it doesn't, then something was different, or the calculation was wrong. That has worked for every stone and every planet, so you'd expect it here too.",
    why: [
      "Look at a lump of radioactive metal. Its atoms are all alike, far more alike than any two coins. Yet one breaks up now and its neighbor in a thousand years. People have looked for a difference between them for over a century and found none.",
      "With pairs of particles there's an even sharper test. If each one carried hidden instructions from the start, and nothing far away could change it instantly, then certain counts could never go above a certain limit. When people measured those counts, they did go above it.",
    ],
    fix: "Ask what the rules actually promise. For one electron they give the odds, and for many electrons they give the pattern.",
    always: "The same start gives the same odds, not the same landing place.",
  },
  {
    id: "only-small", habit: "limits", name: "Thought it's only about electrons",
    thinking: "You learn these rules with electrons, and nobody has ever seen a ball make stripes. So they sound like special rules for tiny things, while ordinary things follow rules of their own.",
    why: [
      "But where would the border be? People have made stripes with atoms, with molecules of about two thousand atoms, and lately with specks of metal. Nobody has found a size where the rules stop working.",
      "The same rules give stripes for a ball too. They're just so close together that any counter covers an unimaginable number of them and shows the average, and that average is what you see every day.",
    ],
    fix: "Use the same rules for everything, and then ask how large the effect is for this particular thing.",
    always: "The rules hold for everything. Only the size of the effect changes.",
  },
  {
    id: "upside-down", habit: "sums", name: "Put the numbers in the wrong places",
    thinking: "You had the right numbers and the right idea, but two of them traded places: top and bottom of a fraction, or one share and the other. That happens easily when everything is so small and unfamiliar.",
    why: [
      "Say in words what has to happen. More momentum has to give a shorter wave, so p goes on the bottom in λ = h/p. Holes that are closer together have to give wider stripes, so d goes on the bottom in λ L/d.",
      "It works for shares too. Imagine the lamp is off, so nobody is seen and only the stripes should be left. If your formula gives smooth hills there, the two shares have traded places.",
    ],
    fix: "Make one of the numbers huge, or zero, and ask what should happen. Then see if your formula agrees.",
    always: "Try an extreme case before you trust a formula.",
  },
  {
    id: "lost-power", habit: "units", name: "Lost a power of ten",
    thinking: "Your digits are right. But nanometers, thousandths of a nanometer and grams all have to become meters and kilograms before they meet h, and with this many tiny numbers it's easy for one step to slip away.",
    why: [
      "h is given in kilograms, meters and seconds. A wavelength of 500 nm is 500 × 10⁻⁹ m, or 5 × 10⁻⁷ m. If you leave out the 10⁻⁹, your photon pushes a billion times too softly.",
      "It helps to have a few sizes in mind. An atom is about 10⁻¹⁰ m wide, a wave of visible light is a few thousand atoms long, and a hair is about 10⁻⁴ m thick. Compare your answer with these.",
    ],
    fix: "Turn everything into meters, kilograms and seconds first. Then work out the digits and the powers of ten separately.",
    always: "Meters and kilograms first, then digits and powers of ten separately.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped at another number",
    thinking: "Your number is correct and it belongs to this problem, but it isn't the one the question asked for. It's a step along the way, or something right next to the answer, and it feels finished because it took some work to get there.",
    why: [
      "The rule has several steps: find the amplitudes, add them, square. After the second step you have a number that looks finished, but it's still an amplitude, and nobody can count amplitudes on a screen.",
      "Counts work the same way. How many electrons were seen is one thing, and how many of them land at this spot is another.",
    ],
    fix: "Say what your last number is: a height, an amplitude, a chance or a count. Then compare that with the question.",
    always: "Name your last number. Is it what was asked?",
  },
  {
    id: "odds-as-promise", habit: "names", name: "Read the odds as a promise",
    thinking: "A percentage sounds like a statement about what will happen. So it's natural to read it as a yes, as an exact count, or as something that's still owed when it hasn't come yet. Or you go the other way and feel that if it's all chance, nothing can be said at all.",
    why: [
      "Suppose it rains on 3 days out of 10 in April. That can't tell you about the 14th, and a dry week doesn't have to be made up for. Yet over many Aprils the share comes out right, because the number is about many days and not about one.",
      "Electrons work the same way, only more exactly. If the chance for a spot is 20%, then about 2,000 out of 10,000 electrons land there, give or take a few dozen. That's a lot to know, but it doesn't tell you whether the next one will.",
    ],
    fix: "Turn the number into a sentence that starts with \"Out of a hundred tries\". That's exactly what it claims, nothing more and nothing less.",
    always: "Odds are about many tries. They promise nothing for the next one.",
  },
];

const RAD = Math.PI / 180;
/** Below a line a number with a power of ten needs brackets: 6 / (2 × 10⁻⁷). */
const below = (n: number) => (num(n).includes("×") ? `(${num(n)})` : num(n));
/** Planck's constant as this lesson uses it. */
const H = 6.6e-34;
/** A number in brackets when it is below zero, for the middle of a sum. */
const inside = (n: number) => (n < 0 ? `(${num(n)})` : num(n));
/** The cosine of each lag. */
const LAGS = { 0: 1, 60: 0.5, 90: 0, 120: -0.5, 180: -1 } as const;
type Lag = keyof typeof LAGS;
/** What a slow detector measures: the square of the sum, averaged over one full swing, times two so that one wave of height 1 counts as 1. */
function measured(a: number, b: number, lag: number) {
  let sum = 0;
  for (let i = 0; i < 360; i++) sum += (a * Math.cos(i * RAD) + b * Math.cos((i - lag) * RAD)) ** 2;
  return sum / 180;
}
const MEET = [
  "Ripples from two holes in a wall meet at a cork. On its own, the first has a height of", "Sound from two loudspeakers meets at a microphone. On its own, the first has a height of", "Radio waves from two masts meet at a receiver. On its own, the first has a height of",
  "A laser beam is split in two, and the halves meet again on a screen. On its own, the first has a height of", "Two boats send waves across a lake, and they meet at a float. On its own, the first has a height of",
] as const;

/** Two waves with a lag. */
function waveProblem(r: Random, level: Level): Made | null {
  const story = r.pick(MEET);
  if (level === 1) {
    const a = r.int(1, 9), b = r.int(1, 9), lag = r.pick([0, 0, 180, 180, 90] as Lag[]), c = LAGS[lag], value = a * a + b * b + 2 * a * b * c;
    if (a === b && lag === 180) return null;
    const sum = lag === 0 ? a + b : lag === 180 ? Math.abs(a - b) : Math.sqrt(value);
    return {
      question: `${story} ${a}, and the second ${b}. They arrive ${lag === 0 ? "in step" : lag === 180 ? "exactly half a wave apart, crest on trough" : "a quarter of a wave apart (90°, and cos 90° = 0)"}. What is the intensity there? (A single wave of height 1 has an intensity of 1.)`,
      right: { value, why: lag === 90 ? `The last term is 2 × ${a} × ${b} × 0 = 0, which leaves ${a}² + ${b}² = ${value}.` : `The heights ${lag ? "work against each other" : "add"}: ${lag ? `${Math.max(a, b)} − ${Math.min(a, b)}` : `${a} + ${b}`} = ${sum}, and ${sum}² = ${value}.` },
      wrong: [
        lag === 90 ? { value: (a + b) ** 2, why: "That's for two waves in step. These are a quarter of a wave apart.", mistake: "one-part-only", work: [`(${a} + ${b})² = ${(a + b) ** 2}`] }
          : { value: a * a + b * b, why: "You added the two intensities, which is right for pellets. With waves, the heights add first.", mistake: "add-chances", work: [`${a}² + ${b}² = ${a * a + b * b}`] },
        ...(lag === 90 ? [{ value: sum, why: "That's the height of the two waves together. The intensity is its square.", mistake: "stopped-early", work: [`√${value} = ${num(sum)}`] }]
          : [{ value: sum, why: "That's the height of the two waves together. The intensity is its square.", mistake: "stopped-early", work: [lag ? `${Math.max(a, b)} − ${Math.min(a, b)} = ${sum}` : `${a} + ${b} = ${sum}`] }]),
        { value: lag === 180 ? (a + b) ** 2 : (a - b) ** 2, why: lag === 180 ? "That's for two waves in step. Here crest meets trough." : "You subtracted one from the other, which is for waves that are half a wave apart.", mistake: "lost-sign", work: [lag === 180 ? `(${a} + ${b})² = ${(a + b) ** 2}` : `(${Math.max(a, b)} − ${Math.min(a, b)})² = ${(a - b) ** 2}`] },
        { value: a + b, why: "Those are just the two heights added. The lag matters too, and the intensity goes as the square.", mistake: "stopped-early", work: [`${a} + ${b} = ${a + b}`] },
      ],
      typed: { unit: "", hint: "Combine the heights first, and let the lag tell you how. Then square what you get." },
      solution: lag === 90
        ? [`The full rule is a₁² + a₂² + 2 a₁ a₂ cos δ.`, `A quarter of a wave is 90°, and cos 90° = 0, so the last term drops out.`, `That leaves ${a}² + ${b}² = ${a * a} + ${b * b} = ${value}.`]
        : [`${lag ? "Crest meets trough, so the heights work against each other" : "Crest meets crest, so the heights add"}: ${lag ? `${Math.max(a, b)} − ${Math.min(a, b)}` : `${a} + ${b}`} = ${sum}.`, `The intensity is the square of that height: ${sum}² = ${value}.`, `The full rule agrees: ${a * a} + ${b * b} ${c < 0 ? "−" : "+"} 2 × ${a} × ${b} = ${value}.`],
      sense: `Plain adding would give ${a * a + b * b}. ${lag === 0 ? "Waves in step give more than that." : lag === 180 ? "Crest on trough gives less than that." : "At a quarter of a wave, you get exactly that."}`,
      proof: () => measured(a, b, lag),
    };
  }
  if (level === 2) {
    const kind = r.int(1, 3), a = r.int(1, 8), b = r.int(1, 8), lag = r.pick([60, 120]), c = lag === 60 ? 0.5 : -0.5, plain = a * a + b * b, piece = 2 * a * b * c, value = plain + piece, sign = c < 0 ? "−" : "+";
    if (kind === 3) {
      const wave = r.pick([6, 9, 12, 15, 18, 24, 30, 60]), far = lag === 60 ? wave / 6 : wave / 3, [thing, unit] = r.pick([["Water waves", "cm"], ["Sound waves", "cm"], ["Radio waves", "m"], ["Microwaves", "mm"]] as const), path = r.pick([20, 30, 45, 60, 75, 90]);
      return {
        question: `${thing} of wavelength ${wave} ${unit} reach a place along two paths. One path is ${path} ${unit} long and the other is ${num(path + far)} ${unit}. On its own, the first wave has a height of ${a} there, and the second ${b}. What is the intensity? (cos 60° = 0.5, cos 120° = −0.5, cos 180° = −1)`,
        right: { value, why: `The second path is ${num(far)} ${unit} longer, which is 1/${lag === 60 ? 6 : 3} of a wave, so the lag is ${lag}°. Then ${a * a} + ${b * b} ${sign} ${a * b} = ${value}.` },
        wrong: [
          { value: plain, why: "You added the two intensities, which is right for pellets. Waves also have the term 2 a₁ a₂ cos δ.", mistake: "add-chances", work: [`${a}² + ${b}² = ${plain}`] },
          { value: (a + b) ** 2, why: `That's for two waves in step. But one of these has ${num(far)} ${unit} farther to go.`, mistake: "one-part-only", work: [`(${a} + ${b})² = ${(a + b) ** 2}`] },
          { value: plain - piece, why: `The last term got the wrong sign. The cosine of ${lag}° is ${lag === 60 ? "positive" : "negative"}.`, mistake: "lost-sign", work: [`${plain} ${c < 0 ? "+" : "−"} ${a * b} = ${plain - piece}`] },
          { value: plain + piece / 2, why: "The 2 in front of the last term got left out.", mistake: "one-part-only", work: [`${plain} ${sign} ${a} × ${b} × 0.5 = ${num(plain + piece / 2)}`] },
        ],
        typed: { unit: "", hint: "What fraction of a whole wave is the extra distance? A whole wave is 360°." },
        solution: [`The second path is longer by ${num(path + far)} − ${path} = ${num(far)} ${unit}.`, `That is ${num(far)}/${wave} = 1/${lag === 60 ? 6 : 3} of a wavelength. A whole wave is 360°, so the lag is ${lag}°.`, `Now use the rule: a₁² + a₂² + 2 a₁ a₂ cos δ = ${a * a} + ${b * b} + 2 × ${a} × ${b} × ${inside(c)}.`, `That gives ${plain} ${sign} ${a * b} = ${value}.`],
        sense: `Only the difference between the two paths counts. If you made both of them ten waves longer, nothing would change.`,
        proof: () => measured(a, b, (far / wave) * 360),
      };
    }
    const alone = kind === 2;
    return {
      question: alone
        ? `Two holes in a wall send waves to one spot. With only hole 1 open, the intensity there is ${a * a}. With only hole 2 open, it's ${b * b}. With both open, one wave lags the other by ${lag}°. What is the intensity then? (cos ${lag}° = ${num(c)})`
        : `${story} ${a}, and the second ${b}. The second lags ${lag}° behind the first. What is the intensity there? (cos ${lag}° = ${num(c)})`,
      right: { value, why: `${a * a} + ${b * b} + 2 × ${a} × ${b} × ${inside(c)} = ${plain} ${sign} ${a * b} = ${value}.` },
      wrong: [
        { value: plain, why: "You added the two intensities, which is right for pellets. Waves also have the term 2 a₁ a₂ cos δ.", mistake: "add-chances", work: [`${a * a} + ${b * b} = ${plain}`] },
        ...(alone ? [{ value: a ** 4 + b ** 4 + 2 * a * a * b * b * c, why: `You used ${a * a} and ${b * b} as heights, but they're intensities. The heights are their roots, ${a} and ${b}.`, mistake: "amplitude-is-chance", work: [`${a * a}² + ${b * b}² + 2 × ${a * a} × ${b * b} × ${inside(c)} = ${num(a ** 4 + b ** 4 + 2 * a * a * b * b * c)}`] }] : []),
        { value: plain - piece, why: `The last term got the wrong sign. The cosine of ${lag}° is ${num(c)}.`, mistake: "lost-sign", work: [`${plain} ${c < 0 ? "+" : "−"} ${a * b} = ${plain - piece}`] },
        { value: plain + piece / 2, why: "The 2 in front of the last term got left out.", mistake: "one-part-only", work: [`${plain} ${sign} ${a} × ${b} × 0.5 = ${num(plain + piece / 2)}`] },
        { value: (a + b) ** 2, why: `That's for two waves in step. The lag of ${lag}° got left out.`, mistake: "one-part-only", work: [`(${a} + ${b})² = ${(a + b) ** 2}`] },
      ],
      typed: { unit: "", hint: alone ? "Find the two heights first. The intensity is the height squared." : "Use a₁² + a₂² + 2 a₁ a₂ cos δ." },
      solution: [
        alone ? `The intensity is the square of the height, so the heights are √${a * a} = ${a} and √${b * b} = ${b}.` : `The rule for two waves is a₁² + a₂² + 2 a₁ a₂ cos δ.`,
        `The squares give ${a * a} + ${b * b} = ${plain}. That's what plain adding would give.`,
        `The last term is 2 × ${a} × ${b} × ${inside(c)} = ${num(piece)}. ${c < 0 ? "It's negative, because at 120° the second wave works against the first." : "It's positive, because at 60° the second wave still helps the first."}`,
        `Together that's ${plain} ${sign} ${a * b} = ${value}.`,
      ],
      sense: `In step you'd get ${(a + b) ** 2}, and half a wave apart ${(a - b) ** 2}. The answer has to lie between those two, and it does.`,
      proof: () => measured(a, b, lag),
    };
  }
  const kind = r.int(1, 3);
  if (kind === 1) {
    const [p, q] = r.pick([[1, 2], [1, 3], [2, 3], [3, 4], [3, 5], [2, 5], [4, 5], [1, 4], [1, 5]] as const), hole = r.pick([1, 4, 9, 10, 20, 36, 40, 100]), t = (p / q) ** 2, bright = r.chance(0.5), value = hole * (bright ? (1 + p / q) ** 2 : (1 - p / q) ** 2);
    if (Math.abs(value - round(value, 4)) > 1e-9) return null;
    const both = bright ? q + p : q - p, sum = `${both}/${q}`, square = `${both * both}/${q * q}`, op = bright ? "+" : "−", light = `${p * p}/${q * q}`;
    return {
      question: `Each of two equal slits alone gives a brightness of ${hole} on the screen. Now you put gray glass over one slit, and it lets only ${light} of the light through. How bright is the ${bright ? "brightest" : "darkest"} place in the stripes near the middle?`,
      right: { value, why: `${light} of the light means ${p}/${q} of the wave height. The heights are 1 and ${p}/${q}, and ${bright ? "together they make" : "working against each other they leave"} ${sum}. The square of that is ${square}, and ${hole} × ${square} = ${num(value)}.` },
      wrong: [
        { value: hole * (bright ? (1 + t) ** 2 : (1 - t) ** 2), why: `You used ${light} for the wave height. But that's the fraction of the light, which goes as the square. The height only drops to ${p}/${q}.`, mistake: "amplitude-is-chance", work: [`${hole} × (1 ${op} ${light})² = ${num(hole * (bright ? (1 + t) ** 2 : (1 - t) ** 2))}`] },
        { value: hole * (1 + t), why: "You added the light from the two slits, as you would with pellets. The heights add first.", mistake: "add-chances", work: [`${hole} + ${light} × ${hole} = ${num(hole * (1 + t))}`] },
        { value: bright ? 4 * hole : 0, why: "That's for two equal slits, but the gray glass has changed one of them.", mistake: "one-part-only", work: [bright ? `4 × ${hole} = ${4 * hole}` : "Crest meets trough, so 0"] },
        { value: hole * (both / q), why: "You used the height of the two waves together. The brightness goes as its square.", mistake: "stopped-early", work: [`1 ${op} ${p}/${q} = ${sum}`, `${hole} × ${sum} = ${num(hole * (both / q))}`] },
      ],
      typed: { unit: "", hint: "First turn the fraction of the light into a fraction of the wave height. How are the two related?" },
      solution: [`Light goes as the square of the wave height. If ${light} of the light is left, take the root, and the height is ${p}/${q} of what it was.`, `At the ${bright ? "brightest place crest meets crest" : "darkest place crest meets trough"}, so the height is 1 ${op} ${p}/${q} = ${sum}.`, `The brightness goes as the square: ${sum} × ${sum} = ${square}.`, `One slit alone gives ${hole}, so the answer is ${hole} × ${square} = ${num(value)}.`],
      sense: bright ? `With both slits clear it would be ${4 * hole}. The glass takes away less than you might expect.` : `With both slits clear it would be 0. A weaker wave can't completely cancel a stronger one, so the dark places turn gray.`,
      proof: () => hole * measured(1, p / q, bright ? 0 : 180),
    };
  }
  const a = r.int(2, 9), b = r.int(1, 8);
  if (a <= b) return null;
  if (kind === 2) {
    const value = ((a + b) / (a - b)) ** 2;
    if (Math.abs(value - round(value, 4)) > 1e-9 && value > 40) return null;
    return {
      question: `With only hole 1 open, the intensity in the middle of a screen is ${a * a}. With only hole 2 open, it's ${b * b}. With both open there are stripes. How many times as large is the intensity in the middle of a bright stripe as in the middle of a dark one?`,
      right: { value, why: `The heights are ${a} and ${b}. A bright stripe gets (${a} + ${b})² = ${(a + b) ** 2}. A dark one gets (${a} − ${b})² = ${(a - b) ** 2}. The ratio is ${num(value)}.` },
      wrong: [
        { value: (a * a + b * b) / (a * a - b * b), why: "You added and subtracted the intensities. It's the heights that add, so take the roots first.", mistake: "add-chances", work: [`(${a * a} + ${b * b}) / (${a * a} − ${b * b}) = ${num((a * a + b * b) / (a * a - b * b))}`] },
        { value: (a + b) / (a - b), why: "That's the ratio of the heights. The intensities go as the squares.", mistake: "stopped-early", work: [`${a + b} / ${a - b} = ${num((a + b) / (a - b))}`] },
        { value: (a + b) ** 2, why: "That's the intensity of the bright stripe. You still have to compare it with the dark one.", mistake: "one-part-only", work: [`(${a} + ${b})² = ${(a + b) ** 2}`] },
        { value: (a / b) ** 2, why: "That compares the two holes on their own. The question compares a place where the waves help each other with one where they cancel.", mistake: "one-part-only", work: [`${a * a} / ${b * b} = ${num((a / b) ** 2)}`] },
      ],
      typed: { unit: "times", hint: "Take the roots to get the heights. In a bright stripe they add, and in a dark one you subtract them." },
      solution: [`Intensity is height squared, so the heights are ${a} and ${b}.`, `In a bright stripe, crest meets crest: ${a} + ${b} = ${a + b}, and ${a + b}² = ${(a + b) ** 2}.`, `In a dark stripe, crest meets trough: ${a} − ${b} = ${a - b}, and ${a - b}² = ${(a - b) ** 2}.`, `The ratio is ${(a + b) ** 2} / ${(a - b) ** 2} = ${num(value)}.`],
      sense: `The average of bright and dark is ${((a + b) ** 2 + (a - b) ** 2) / 2}, exactly ${a * a} + ${b * b}. The waves don't lose any energy, they only move it around.`,
      proof: () => measured(a, b, 0) / measured(a, b, 180),
    };
  }
  const lag = r.pick([60, 90, 120]), total = a * a + b * b + 2 * a * b * LAGS[lag as Lag], extra = total - a * a - b * b;
  return {
    question: `With only hole 1 open, a counter measures the intensity ${a * a}. With only hole 2 open it measures ${b * b}, and with both open it measures ${total}. By how many degrees does one wave lag behind the other? (cos 60° = 0.5, cos 90° = 0, cos 120° = −0.5)`,
    right: { text: `${lag}°`, value: lag, why: `The last term must be ${total} − ${a * a} − ${b * b} = ${num(extra)}. The heights are ${a} and ${b}, so cos δ = ${num(extra)} / (2 × ${a} × ${b}) = ${num(extra / (2 * a * b))}.` },
    wrong: [
      ...(lag === 90 ? [] : [{ text: `${180 - lag}°`, value: 180 - lag, why: `The total is ${extra > 0 ? "above" : "below"} the plain sum ${a * a + b * b}, so the waves ${extra > 0 ? "help" : "work against"} each other. At ${180 - lag}° it would be the other way around.`, mistake: "lost-sign", work: [`cos δ = ${num(-extra / (2 * a * b))}`] }]),
      ...(lag === 90 ? [{ text: "60°", value: 60, why: `At 60° the total would be ${a * a + b * b + a * b}, more than the plain sum.`, mistake: "one-part-only" }, { text: "120°", value: 120, why: `At 120° the total would be ${a * a + b * b - a * b}, less than the plain sum.`, mistake: "one-part-only" }] : [{ text: "90°", value: 90, why: `At 90° the last term is zero, and the total would be ${a * a + b * b}.`, mistake: "add-chances", work: [`${a * a} + ${b * b} = ${a * a + b * b}`] }]),
      { text: "0°, they are in step", value: 0, why: `In step the total would be (${a} + ${b})² = ${(a + b) ** 2}.`, mistake: "one-part-only" },
    ],
    solution: [`The heights are the roots of the intensities, ${a} and ${b}.`, `Plain adding would give ${a * a} + ${b * b} = ${a * a + b * b}. The counter measures ${total}, so the last term must be ${num(extra)}.`, `That term is 2 × ${a} × ${b} × cos δ = ${2 * a * b} × cos δ.`, `So cos δ = ${num(extra)} / ${2 * a * b} = ${num(extra / (2 * a * b))}, and that's the cosine of ${lag}°.`],
    sense: extra > 0 ? "The total is more than the plain sum, so the lag has to be less than 90°, and it is." : extra < 0 ? "The total is less than the plain sum, so the lag has to be more than 90°, and it is." : "The total is exactly the plain sum, and that's what happens at 90°.",
    proof: () => { for (const x of [0, 60, 90, 120, 180]) if (Math.abs(measured(a, b, x) - total) < 1e-6) return x; return -1; },
  };
}

/** What two open holes do, and what they do not do. */
const HOLES: Record<Level, (Case | ((r: Random) => Case))[]> = {
  1: [
    (r) => {
      const what = r.pick(["electrons", "photons of light", "atoms", "neutrons"]);
      return {
        question: `A counter behind two slits clicks whenever one of the ${what} arrives. Now you turn the source down to a tenth. What do you hear?`,
        right: ["The clicks come ten times less often, but each one is as loud as before", "They arrive in whole lumps. You can have fewer lumps, but not smaller ones."],
        wrong: [["The clicks come just as often, but each one is ten times softer", "That's how water waves behave, where the ripples can be as small as you like. Here each click is one whole thing.", "pieces-or-crowd"], ["It sounds the same at first, and then the clicks slowly fade out", "Nothing fades. As long as anything arrives, it arrives whole.", "pieces-or-crowd"]],
        solution: ["A click means that one whole thing has arrived.", "Turning the source down means that fewer of them set out.", "So you get fewer clicks. There's no such thing as a tenth of a click."],
        sense: "In this way they're like pellets. It's only the pattern that many of them make that looks like water.",
        because: "Put two counters side by side, and you never hear them click together, each at half the loudness.",
      };
    },
    (r) => {
      const [p1, p2] = r.pick([[30, 20], [40, 10], [25, 25], [50, 15], [35, 30]] as const);
      return {
        question: `A machine sprays steel pellets at a wall with two holes. With only hole 1 open, ${p1} a minute land in a certain tray. With only hole 2 open, it's ${p2}. How many land there when both are open?`,
        right: [`${p1 + p2} a minute`, "Each pellet came through one hole or the other, so the two groups add."],
        wrong: [[`Anything from nearly 0 to more than ${p1 + p2}, depending on the place`, "That's how waves behave, and electrons too. Pellets don't cancel each other.", "record-ignored"], [`${Math.max(p1, p2)} a minute, since the better hole decides`, "The other hole is open too, and its pellets don't go away.", "one-part-only"]],
        solution: ["For steel pellets the simple story works: each one goes through one hole or the other.", `So the pellets in the tray fall into two groups, ${p1} a minute from hole 1 and ${p2} from hole 2.`, `Together that's ${p1} + ${p2} = ${p1 + p2} a minute.`],
        sense: "It's like a store with two doors. To get all the customers, you add up both doors.",
        because: "Paint every pellet that comes through hole 1 red. Then count the red ones and the plain ones in the tray, and you'll find that no pellet is missing and none is counted twice.",
      };
    },
    (r) => {
      const n = r.pick([10, 12, 15, 20]);
      return {
        question: `You send ${n} electrons through two slits, one at a time, and mark where each one lands. What will the ${n} marks look like?`,
        right: ["Scattered, with no clear pattern yet", "Each one lands whole, at one place. You only see the stripes once there are hundreds."],
        wrong: [[`Each mark is already a faint set of stripes`, "One electron makes one dot. The stripes are in the chances, and chances only show up over many tries.", "pieces-or-crowd"], [`Two small heaps, one behind each slit`, "That's what you'd get if each electron flew straight through one slit. But even now there are places where hardly any will ever land.", "hole-or-other"]],
        solution: ["Each electron makes one dot, and nobody can say in advance where it will be.", "The amplitudes tell you where dots are likely and where they aren't.", `With ${n} dots you can't see that yet, just as ${n} rolls of a die can't tell you whether it's fair.`, "After many hundreds, the stripes stand out."],
        sense: "In the films people have made of this, you see nothing but specks for a long while. Then the stripes slowly grow out of them.",
        because: "If a single electron made faint stripes, the counters all along the screen would click softly at once. But only one of them clicks.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), gap = r.pick(["hour", "minute", "ten minutes"]);
      return {
        question: `${who} sends just one electron through two slits every ${gap}, so each one has landed long before the next one leaves. After a huge number of them, what's on the screen?`,
        right: ["Stripes, the same as always", "Each electron follows the same chances, no matter what the others are doing or did."],
        wrong: [["One broad hill without stripes, because no two electrons can meet", "They don't have to meet. The stripes don't come from electrons pushing each other.", "pieces-or-crowd"], ["Two narrow heaps, because a lone electron must choose a slit", "That would be true if each one used one slit and didn't care about the other. The dark stripes show that this is wrong.", "hole-or-other"]],
        solution: ["The stripes come from this: each electron has two ways to go, and nothing records which one.", "So for every single electron the two amplitudes add. They cancel at some places and help each other at others.", "That's true for the first electron and the last, however long you wait in between.", "Put all the dots together and you see stripes."],
        sense: "It works with light too. In 1909 somebody photographed the stripes around the shadow of a needle with light so weak that the picture took months.",
        because: "If the electrons made the pattern by pushing each other, the stripes would get weaker as you turn the source down. They don't.",
      };
    },
    (r) => {
      const [a, b] = r.pick([["a steel pellet", "a water wave"], ["a grain of sand", "a sound wave"], ["a marble", "a ripple in a pond"]] as const);
      return {
        question: `In what way is an electron like ${a}, and in what way is it like ${b}?`,
        right: [`It arrives whole like ${a}, but its chances come from amplitudes that add like the heights of ${b}`, "One picture fits how it arrives, and the other fits the arithmetic. Neither fits everything."],
        wrong: [[`It is like ${a} while it flies, and then it turns into ${b} at the moment when it lands`, "If anything it's the reverse, since it lands whole. The rules don't give you a picture of it on the way.", "pieces-or-crowd"], [`It is really just ${a}, and only a big crowd of them flying together behaves like ${b}`, "You get the stripes even when you send them one at a time, so it can't be the crowd.", "pieces-or-crowd"]],
        solution: ["Listen to the counters. You get one full click at one place, never half a click, so electrons come in lumps.", "Look at the pattern. There are dark places where either hole alone would send some, so something is canceling, the way wave heights do.", "So you need both words, each for its own part of the story."],
        sense: "People tried for years to pick one of the two pictures, and in the end both had to give way.",
        because: "Without the lumps you can't explain the clicks. Without adding amplitudes you can't explain the dark stripes.",
      };
    },
  ],
  2: [
    (r) => {
      const one = r.pick([40, 50, 60, 80, 100, 120]);
      return {
        question: `In the middle of the stripes, ${4 * one} electrons a minute arrive. With only one hole open it's ${one}, whichever hole it is. You close hole 2. How many arrivals does the middle lose?`,
        right: [`${3 * one} a minute, three quarters of them`, `It drops from ${4 * one} to ${one}. With pellets you'd lose only half.`],
        wrong: [[`${2 * one} a minute, half of them`, `That would be right if half of the ${4 * one} had come through hole 2. Then ${2 * one} would be left, but only ${one} are.`, "hole-or-other", [`${4 * one} / 2 = ${2 * one}`]], [`${one} a minute, as many as hole 2 brings`, `With hole 1 alone you get ${one}. So everything above that is lost.`, "hole-or-other", [`Hole 2 alone brings ${one}, so ${one} are missing.`]]],
        solution: [`Before, it was ${4 * one}. Afterward only hole 1 is open, so it's ${one}.`, `The loss is ${4 * one} − ${one} = ${3 * one}.`, "It's that much because two equal amplitudes in step add to twice the length, and that gives four times the chance.", "Take one of them away, and only a quarter is left."],
        sense: "To make up for it, there are other places where closing a hole brings more electrons. Over the whole screen it evens out.",
        because: `If each electron belonged to one hole, the two together could bring at most ${one} + ${one} = ${2 * one}. There were twice as many.`,
      };
    },
    (r) => {
      const n = r.pick([20, 30, 40, 50, 60]);
      return {
        question: `Near the middle of the screen, between two bright stripes, almost no electrons arrive while both holes are open. You close hole 2. What will a counter at this place show?`,
        right: [`More electrons than before, maybe ${n} a minute`, "Now there's only one amplitude left, and nothing cancels it."],
        wrong: [["Still almost none, because closing a hole can't bring more electrons", "That's right for pellets. Here the two ways were working against each other, and now one of them is gone.", "hole-or-other"], ["Exactly half of almost none", "Half would be right if half of the electrons at this place had come through each hole.", "hole-or-other"]],
        solution: ["This is a dark stripe, so the two amplitudes are equally long and point in opposite directions. Their sum is zero.", "When you close hole 2, one of them is gone.", "The other one is on its own now, and its square isn't zero.", `So electrons arrive there, ${n} a minute or whatever one hole gives.`],
        sense: "Nothing shows more clearly that you can't say \"each electron took one hole and didn't care about the other\".",
        because: "Take two arrows that cancel and remove one of them. What's left is one full arrow.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE);
      return {
        question: `${who} has an idea: "The electrons push each other in the slits, and that's what makes the stripes." Which test would settle it best?`,
        right: ["Send the electrons one at a time, and see if the stripes stay", "If pushing makes the stripes, electrons that travel alone can't make them."],
        wrong: [["Turn the source up so they push harder, and see if the stripes get brighter", "They'd get brighter either way, since more electrons arrive. That doesn't settle anything.", "one-part-only"], ["Use a strong lamp to watch closely how they push each other", "The lamp itself wipes out the stripes, so there would be nothing left to explain.", "one-part-only"]],
        solution: ["A good test is one where the idea predicts something different from its rival.", "If electrons push each other into stripes, the stripes must vanish when each one is alone.", "If it's the two ways of a single electron that add, the stripes must stay.", "People have done it, and the stripes stay."],
        sense: "In one film of this, the electrons were about 150 km apart on average, with less than 2 m to go.",
        because: "With one electron at a time, there's nothing else in the apparatus for it to push. So if there are still stripes, something else must be making them.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE);
      return {
        question: `${who} tries to save the simple story: "Maybe they go in through hole 1, back through hole 2 and in again. With both holes open, there are more paths like that." What's the argument against it?`,
        right: ["At some places, opening the second hole takes electrons away", "More paths can only bring more electrons. These would have to add some in the middle and take some away beside it, both at once."],
        wrong: [["There isn't any. More paths explain why the middle gets four times as many", "They might explain the middle. But the same paths also have to explain the dark stripes.", "one-part-only"], ["The holes are too small for an electron to turn around in", "How would you know that? The real trouble is in the numbers, and they rule out every path.", "hole-or-other"]],
        solution: ["The story has to explain two facts with the same paths.", "In the middle, two open holes bring four times as many electrons as one. More paths could do that.", "At a dark stripe, two open holes bring fewer than one. More paths can only add, so they can't do that.", "So no winding path does both, unless an electron at hole 1 somehow knows whether hole 2 is open."],
        sense: "There is one known way out: a wave that goes through both holes and steers the electron. But then things far away have to affect it instantly.",
        because: "Any path you can draw through one hole alone is still there when the other hole opens. So its electrons should still arrive in the dark stripe.",
      };
    },
    (r) => {
      const [x, y] = r.pick([[100, 100], [60, 60], [80, 80]] as const);
      return {
        question: `At a certain spot, ${x} electrons an hour arrive through hole 1 alone and ${y} through hole 2 alone. Now both holes are open and nothing watches them. Which of these counts is impossible for electrons?`,
        right: [`${5 * x}`, `Two equal amplitudes can make a sum at most twice as long. That's four times one hole, or ${4 * x}.`],
        wrong: [["0", "If the two amplitudes point in opposite directions, they cancel. There are places like that.", "hole-or-other"], [`${2 * x}`, "That's the plain sum. You get it where one wave is a quarter of a wave behind the other.", "one-part-only"], [`${4 * x}`, "That's exactly what you get when the two are in step: twice the length, four times the chance.", "amplitude-is-chance"]],
        solution: [`Each hole alone gives ${x}, so the two amplitudes are equally long.`, "If they point the same way, they add up to twice the length, and the chance is 4 times as large.", "If they point in opposite directions, nothing is left.", `So anything from 0 to ${4 * x} is possible, and nothing above that.`],
        sense: `Averaged over many stripes it's ${2 * x}, the same as for pellets.`,
        because: "Two arrows never reach farther than when they lie along one line, so that's the largest sum there is.",
      };
    },
  ],
  3: [
    (r) => {
      const n = r.pick([400, 800, 1000, 2000]), what = r.pick(["photon", "neutron"]);
      return {
        question: `A half-silvered plate splits a beam in two, and mirrors bring the halves together at a second plate like it, with counters A and B behind it. The paths are set so that all ${n} clicks come at A and none at B, even though only one ${what} is on its way at a time. Now you block one of the two paths. What does B do?`,
        right: [`It starts to click, about ${n / 4} times`, "At B the two amplitudes canceled. Take one away, and nothing cancels the other."],
        wrong: [["It stays silent, since blocking a path can't send more there", "That would be right if each one had taken one path and didn't care about the other.", "hole-or-other"], [`It clicks ${n / 2} times, for the half that isn't blocked`, `It's true that half of them get past the block. But then the second plate splits those again, ${n / 4} to A and ${n / 4} to B.`, "one-part-only"]],
        solution: ["This is the double slit in another form, with two paths and two places to arrive. A is a bright stripe and B is a dark one.", `With one path blocked, half of the ${n} are stopped there and ${n / 2} get through.`, "Now there's only one amplitude at the second plate, and it splits evenly between A and B.", `So each counter gets ${n / 4}. B clicks because of an obstacle that these ${what}s never touched.`],
        sense: "Many labs have done this. You can even use it to find out that an object is there without anything having hit it.",
        because: `Compare it with the slits. With one hole closed, the dark place gets as many as the bright one, and here it's ${n / 4} and ${n / 4}.`,
      };
    },
    (r) => {
      const one = r.pick([10, 20, 30]);
      return {
        question: `Now there are three equal slits instead of two. In the middle, all three amplitudes are in step, and one slit alone gives ${one} electrons a minute there. How many arrive with all three open, and how many if you then close one?`,
        right: [`${9 * one}, and then ${4 * one}`, "Three times the amplitude gives nine times the chance, and twice the amplitude gives four times."],
        wrong: [[`${3 * one}, and then ${2 * one}`, "You added the chances, as for pellets. In step, the amplitudes add first.", "add-chances", [`3 × ${one} = ${3 * one}`, `2 × ${one} = ${2 * one}`]], [`${6 * one}, and then ${4 * one}`, `The 4 for two slits is right. But three amplitudes add up to 3, and that squared is 9.`, "amplitude-is-chance", [`2 more for each slit: 2, 4, 6`]]],
        solution: [`Call the amplitude of one slit 1. Its chance is 1 × 1, and that stands for ${one} a minute.`, `Three in step make 1 + 1 + 1 = 3, and 3² = 9, so you get ${9 * one} a minute.`, `Two in step give 2² = 4, so ${4 * one} a minute.`, `Closing one slit out of three takes away ${5 * one} of the ${9 * one}, more than half.`],
        sense: `Over the whole screen, three slits only let through three times as many as one. So other places must get much less than ${3 * one}.`,
        because: "Put three equal arrows tip to tail along a line, and together they're three times as long. A square with that side has nine times the area.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), k = r.pick([3, 5, 10]);
      return {
        question: `${who} argues: "An electron that lands in the middle came through one of the holes. Say half of them came through hole 1. Then hole 1 brings half of the electrons there, twice as many as when it's open alone. So opening hole 2 must help electrons through hole 1." What's wrong with that?`,
        right: ["The first sentence. With no record, you can't sort the electrons by holes", "It's the sorting that leads to this strange help from the other hole, and nobody has ever seen that help."],
        wrong: [["Nothing. The open hole really does pull more electrons through hole 1", "Then a counter at hole 1 should notice. But it finds the same number whether hole 2 is open or not.", "hole-or-other"], ["Only the number. The share for hole 1 should be a quarter and not a half", "Any share runs into the same trouble. It's the sharing itself that doesn't work.", "one-part-only"]],
        solution: ["Go through the argument step by step and ask what was actually measured.", "We did measure how many land in the middle, with one hole open and with two.", "We didn't measure which hole each one used. If you do, the count in the middle drops to the plain sum, and there's no help left to explain.", "So the argument mixes up two different experiments, one with a lamp and one without."],
        sense: "It's a good habit: whenever a sentence starts with \"it came through hole 1\", ask what showed that.",
        because: `At a dark stripe, the same argument would say that opening hole 2 holds back the electrons at hole 1. The same hole can't help and hinder at once, and switch between them ${k} times across the screen.`,
      };
    },
    (r) => {
      const [thing, size] = r.pick([["soccer-ball-shaped molecules with 60 carbon atoms", "about 700"], ["molecules with about two thousand atoms", "about 25,000"]] as const);
      return {
        question: `People have sent beams of ${thing} through gratings of fine slits. Each molecule weighs as much as ${size} hydrogen atoms. What do you see behind the slits if nothing records the way?`,
        right: ["Stripes, though each molecule arrives whole, at one place", "The rules don't ask how large a thing is."],
        wrong: [["One broad hill, because something that large must take one slit", "It does land in one piece, but so do electrons. Without a record, the amplitudes add.", "only-small"], ["Stripes, but only because the many atoms in it go through different slits", "The molecule arrives whole and unbroken. If its atoms had taken separate ways, it would come out in pieces.", "pieces-or-crowd"]],
        solution: ["Whether you get stripes doesn't depend on size. It depends on whether anything records the way.", "The apparatus is pumped empty, so nothing hits the molecules, and they aren't hot enough to glow and give their way away.", "So for each molecule as a whole, the two amplitudes add.", "The stripes are very close together, because a heavy thing has a short wavelength, but they're there."],
        sense: "In principle a real ball would do the same. But nobody could keep the air and the light away from it, and its stripes would be far too fine to see.",
        because: "These stripes were first seen in 1999, with the 60-atom molecules. The distance between them fits the wavelength of the whole molecule, not of one of its atoms.",
      };
    },
  ],
};

/** Counts for a group in which the lamp catches a share, found by walking through the electrons one after another. */
function sorted(caught: number, seen: number, unseen: number) {
  let sum = 0;
  for (let i = 0; i < 1000; i++) sum += (i < caught * 1000 - 1e-6 ? seen : unseen) / 1000;
  return sum;
}

/** Seen and unseen: two groups on one screen. */
function lampProblem(r: Random, level: Level): Made | null {
  const thing = r.pick(["electrons", "electrons", "atoms", "neutrons"]), percent = r.pick([10, 20, 25, 30, 40, 50, 60, 70, 75, 80, 90]), f = percent / 100, P = r.pick([10, 20, 30, 40, 50, 60, 80, 100, 120, 150, 200]), lamp = r.pick(["A dim lamp", "A weak beam of light", "A lamp behind the wall"]);
  if (level === 1) {
    if (r.chance(0.3)) {
      const N = r.pick([200, 400, 600, 800, 1000, 2000, 4000]), value = (N * f) / 2;
      return {
        question: `${num(N)} ${thing} come through two equal holes. ${lamp} catches ${percent}% of them, the same share at each hole, and the rest go by unseen. How many are on the list "seen at hole 1"?`,
        right: { value, why: `${percent}% of ${num(N)} is ${num(N * f)} seen, and half of those are at hole 1.` },
        wrong: [
          { value: N * f, why: "That's how many are seen in total. Half of them are on the list for hole 2.", mistake: "stopped-early", work: [`${num(N)} × ${num(f)} = ${num(N * f)}`] },
          { value: N / 2, why: "That would be right if the lamp caught every one. But there's a third list too, the ones not seen.", mistake: "all-or-nothing", work: [`${num(N)} / 2 = ${num(N / 2)}`] },
          { value: (N * (1 - f)) / 2, why: `You used the ${100 - percent}% that weren't seen. For those, nobody can say which hole it was.`, mistake: "upside-down", work: [`${num(N)} × ${num(1 - f)} / 2 = ${num((N * (1 - f)) / 2)}`] },
        ],
        typed: { unit: thing, hint: "Start with how many the lamp caught in total." },
        solution: [`The lamp catches ${percent}%: ${num(N)} × ${num(f)} = ${num(N * f)}.`, `The holes are equal, so each gets half of those: ${num(value)}.`, `The other ${num(N * (1 - f))} are on a third list, "not seen", and that list doesn't name a hole.`],
        sense: "It's tempting to divide up the unseen ones between the holes too. But they make stripes, and that shows you can't.",
        proof: () => { let count = 0; for (let i = 0; i < N; i++) if (i % 100 < percent && Math.floor(i / 100) % 2 === 0) count++; return count; },
      };
    }
    const value = f * 2 * P, time = r.pick(["minute", "hour"]);
    return {
      question: `At a dark spot, no ${thing} arrive while nothing watches the holes. With one hole open, ${P} ${time === "hour" ? "an" : "a"} ${time} arrive there, whichever hole it is. ${lamp} now catches ${percent}% of all ${thing} at the holes. How many arrive at the spot each ${time}?`,
      right: { value, why: `If all were seen, they'd behave like pellets and give ${P} + ${P} = ${2 * P}. Only ${percent}% are, and the others still give none here, so it's ${num(f)} × ${2 * P} = ${num(value)}.` },
      wrong: [
        { value: 2 * P, why: `That would be right if the lamp caught all of them. But ${100 - percent}% go by unseen, and they still avoid this spot.`, mistake: "all-or-nothing", work: [`${P} + ${P} = ${2 * P}`] },
        { value: 0, why: "The unseen ones do still avoid the spot, but the ones that were seen don't.", mistake: "all-or-nothing", work: ["The lamp is only dim, so nothing changes."] },
        { value: f * P, why: "You counted one hole. The seen ones come through either hole, so both count.", mistake: "one-part-only", work: [`${num(f)} × ${P} = ${num(f * P)}`] },
        { value: (1 - f) * 2 * P, why: `You used the share of the unseen, but those are the ones that make the dark stripe.`, mistake: "upside-down", work: [`${num(1 - f)} × ${2 * P} = ${num((1 - f) * 2 * P)}`] },
      ],
      typed: { unit: `${time === "hour" ? "an" : "a"} ${time}`, hint: "Split them into two groups. What does each group do at this spot?" },
      solution: [`Make two groups: ${percent}% are seen, and ${100 - percent}% aren't.`, `The unseen ones left no trace, so they make stripes as before, and at this spot that means none.`, `The seen ones behave like pellets, so the two holes add. If all were seen, that would be ${P} + ${P} = ${2 * P}.`, `With ${percent}% seen, it's ${num(f)} × ${2 * P} = ${num(value)} each ${time}.`],
      sense: `With no lamp you'd get 0, and with a strong one ${2 * P}. The answer, ${num(value)}, lies between those.`,
      proof: () => sorted(f, 2 * P, 0),
    };
  }
  if (level === 2) {
    const kind = r.int(1, 2), bright = r.chance(0.5), one = P, two = bright ? P : r.pick([10, 20, 30, 40, 50, 60, 80]), plain = one + two, free = bright ? 4 * P : r.pick([5, 10, 15, 30, 45, 70, 90, 100, 130, 160, 200]);
    if (!bright && (free > (Math.sqrt(one) + Math.sqrt(two)) ** 2 || free < (Math.sqrt(one) - Math.sqrt(two)) ** 2 || Math.abs(free - plain) < 0.2 * plain)) return null;
    const value = f * plain + (1 - f) * free, place = bright ? "in the middle of a bright stripe" : "at a certain spot";
    if (kind === 1) return {
      question: `${capital(place)}, ${free} ${thing} a minute arrive while nothing watches. With only hole 1 open it's ${one}, and with only hole 2 open it's ${two}. ${lamp} now catches ${percent}% of them at the holes. How many a minute arrive there now?`,
      right: { value, why: `The seen ones bring ${num(f)} × (${one} + ${two}) = ${num(f * plain)}. The unseen ones bring ${num(1 - f)} × ${free} = ${num((1 - f) * free)}. Together that's ${num(value)}.` },
      wrong: [
        { value: plain, why: `That's what you'd get if all were seen. But ${100 - percent}% weren't, and they still make their stripes.`, mistake: "all-or-nothing", work: [`${one} + ${two} = ${plain}`] },
        { value: free, why: `That's what you'd get without the lamp. But ${percent}% were seen, and those now behave like pellets.`, mistake: "all-or-nothing", work: [`Still ${free}`] },
        { value: (1 - f) * plain + f * free, why: "The two shares have traded places. The seen ones are like pellets, and the unseen ones are like waves.", mistake: "upside-down", work: [`${num(1 - f)} × ${plain} + ${num(f)} × ${free} = ${num((1 - f) * plain + f * free)}`] },
        { value: (1 - f) * free, why: "Those are just the unseen ones. The seen ones land here too.", mistake: "one-part-only", work: [`${num(1 - f)} × ${free} = ${num((1 - f) * free)}`] },
      ],
      typed: { unit: "a minute", hint: "What would this spot get if all were seen, and what if none were? Mix the two in the right shares." },
      solution: [`If all were seen, they'd behave like pellets: ${one} + ${two} = ${plain}.`, `If none were seen, it would be ${free}, the count without a lamp.`, `The ${percent}% that are seen bring ${num(f)} × ${plain} = ${num(f * plain)}. The ${100 - percent}% that aren't bring ${num(1 - f)} × ${free} = ${num((1 - f) * free)}.`, `Together that's ${num(value)} a minute.`],
      sense: `It has to lie between ${Math.min(plain, free)} and ${Math.max(plain, free)}, and it does.`,
      proof: () => sorted(f, plain, free),
    };
    return {
      question: `Without a lamp, ${free} ${thing} a minute arrive ${place}. With a very strong lamp that catches every one of them at the holes, it's ${plain}. With a dim lamp it's ${num(value)}. What percent does the dim lamp catch?`,
      right: { value: percent, why: `The dim lamp changes the count by ${num(Math.abs(value - free))}, and a strong lamp would change it by ${Math.abs(plain - free)}. That's ${percent}%.` },
      wrong: [
        { value: 100 - percent, why: "That's the share that goes by unseen.", mistake: "upside-down", work: [`${num(Math.abs(plain - value))} / ${Math.abs(plain - free)} = ${num(1 - f)}`] },
        { value: (value / plain) * 100, why: "You compared the count with the one for the strong lamp. But the unseen ones land here too, so start from the count without a lamp.", mistake: "one-part-only", work: [`${num(value)} / ${plain} = ${num(value / plain)}`] },
        { value: (Math.abs(value - free) / free) * 100, why: `You compared the change with ${free}. Compare it with the full change that a strong lamp makes.`, mistake: "one-part-only", work: [`${num(Math.abs(value - free))} / ${free} = ${num(Math.abs(value - free) / free)}`] },
      ].filter((w) => w.value <= 100),
      typed: { unit: "%", hint: "The strong lamp makes the full change in the count. How much of that change does the dim lamp make?" },
      solution: [`With no lamp it's ${free}, and with all of them caught it's ${plain}. So the full change is ${Math.abs(plain - free)}.`, `The dim lamp takes it from ${free} to ${num(value)}, which is a change of ${num(Math.abs(value - free))}.`, `${num(Math.abs(value - free))} / ${Math.abs(plain - free)} = ${num(f)}, so ${percent}% are caught.`],
      sense: "So the stripes alone can tell you how good a lamp is. You never have to look at a flash.",
      proof: () => 100 * solve((x) => (plain > free ? 1 : -1) * (sorted(Math.round(x * 1000) / 1000, plain, free) - value), 0, 1),
    };
  }
  const kind = r.int(1, 2);
  if (kind === 1) {
    const [left, root] = r.pick([[25, 0.5], [36, 0.6], [49, 0.7], [64, 0.8], [81, 0.9], [16, 0.4], [9, 0.3]] as const), caught = 100 - left, dark = r.chance(0.6), s = dark ? -1 : 1, value = (caught / 100) * P + P * (1 + s * root) ** 2;
    return {
      question: `A lamp shines only on hole 1. It catches ${caught}% of the ${thing} there, and none at hole 2. Each hole alone gives ${P} a minute at a spot that is ${dark ? "perfectly dark" : "the middle of a bright stripe"} without the lamp. How many a minute arrive there now? (If ${left}% of a beam gets by unseen, the amplitude for that is √${num(left / 100)} = ${num(root)} times what it was.)`,
      right: { value, why: `The ones seen at hole 1 bring ${num(caught / 100)} × ${P} = ${num((caught / 100) * P)}. For the unseen, the amplitudes ${num(root)} and 1 ${dark ? "work against each other" : "add"}, which gives ${num(1 + s * root)}² × ${P} = ${num(P * (1 + s * root) ** 2)}.` },
      wrong: [
        { value: dark ? (caught / 100) * 2 * P : (caught / 100) * 2 * P + (left / 100) * 4 * P, why: `That's right for a lamp that catches ${caught}% at both holes. Here none are caught at hole 2, so the two amplitudes for the unseen aren't equal anymore.`, mistake: "one-part-only", work: dark ? [`${num(caught / 100)} × ${2 * P} = ${num((caught / 100) * 2 * P)}`] : [`${num(caught / 100)} × ${2 * P} + ${num(left / 100)} × ${4 * P} = ${num((caught / 100) * 2 * P + (left / 100) * 4 * P)}`] },
        { value: (caught / 100) * P + (left / 100) * P + P, why: "You added chances for the unseen ones too. Nothing records which way they went, so their amplitudes add first.", mistake: "add-chances", work: [`${num((caught / 100) * P)} + ${num((left / 100) * P)} + ${P} = ${2 * P}`] },
        { value: P * (1 + s * root) ** 2, why: "Those are just the unseen ones. The ones seen at hole 1 land here too.", mistake: "one-part-only", work: [`${num(1 + s * root)}² × ${P} = ${num(P * (1 + s * root) ** 2)}`] },
        { value: (caught / 100) * P + P * (1 + (s * left) / 100) ** 2, why: `${left}% is a share of the ${thing}, so it's a chance. The amplitude is its root, ${num(root)}.`, mistake: "amplitude-is-chance", work: [`1 ${dark ? "−" : "+"} ${num(left / 100)} = ${num(1 + (s * left) / 100)}`, `${num((caught / 100) * P)} + ${num(1 + (s * left) / 100)}² × ${P} = ${num((caught / 100) * P + P * (1 + (s * left) / 100) ** 2)}`] },
      ],
      typed: { unit: "a minute", hint: "There are two endings, seen at hole 1 or not seen. The second one can happen in two ways, and their amplitudes add." },
      solution: [
        `There are two different endings. The first, seen at hole 1, can only happen one way: ${num(caught / 100)} × ${P} = ${num((caught / 100) * P)} a minute.`,
        `The second, not seen, can happen in two ways: it came through hole 1 and slipped past the lamp, or it came through hole 2. Nothing tells you which, so the amplitudes add.`,
        `Say that a hole without a lamp has an amplitude of 1. Then hole 1 has ${num(root)} left and hole 2 has 1. ${dark ? "They point in opposite directions" : "They point the same way"}: 1 ${dark ? "−" : "+"} ${num(root)} = ${num(1 + s * root)}.`,
        `The square is ${num((1 + s * root) ** 2)}, and ${num((1 + s * root) ** 2)} × ${P} = ${num(P * (1 + s * root) ** 2)} a minute.`,
        `The chances of different endings add: ${num((caught / 100) * P)} + ${num(P * (1 + s * root) ** 2)} = ${num(value)}.`,
      ],
      sense: `If the lamp caught all of them at hole 1, an unseen one would have to be from hole 2. Then you'd get ${P} + ${P} = ${2 * P}, as with pellets, and this lamp takes you part of the way there.`,
      // The stripes shrink with the amplitude that is left at hole 1.
      proof: () => P + P + s * 2 * P * Math.sqrt(1 - caught / 100),
    };
  }
  const value = (2 - f) / f, back = r.chance(0.4);
  if (value > 25) return null;
  const strong = 2 * P * f + 4 * P * (1 - f), weak = 2 * P * f;
  return back ? {
    question: `In the bright stripes near the middle, ${num(strong)} ${thing} a minute arrive, and in the dark stripes beside them ${num(weak)}. Without a lamp, the dark stripes would be empty. What percent of the ${thing} does the lamp at the holes catch?`,
    right: { value: percent, why: `Call one hole alone 1. Then dark is 2f and bright is 2f + 4(1 − f) = 4 − 2f. Together they make 4, which here is ${num(strong + weak)}. So 2f is ${num(weak)} / ${below((strong + weak) / 4)} = ${num(2 * f)}, and f = ${num(f)}.` },
    wrong: [
      { value: (weak / strong) * 100, why: "You divided dark by bright. But the bright stripe has both seen and unseen ones in it.", mistake: "one-part-only", work: [`${num(weak)} / ${below(strong)} = ${num(weak / strong)}`] },
      { value: 100 - percent, why: "That's the share that goes by unseen.", mistake: "upside-down", work: [`1 − ${num(f)} = ${num(1 - f)}`] },
      { value: (weak / (strong + weak)) * 100, why: "Dark and bright together make 4 units, and dark is 2f of them. The 2 got left out.", mistake: "one-part-only", work: [`${num(weak)} / ${below(strong + weak)} = ${num(weak / (strong + weak))}`] },
    ],
    typed: { unit: "%", hint: "Call one hole alone 1 and the caught share f. How much is in a dark stripe then, and how much in a bright one? Add the two." },
    solution: [`Call what one hole alone gives 1, and the caught share f.`, `In a dark stripe only the seen ones land, and the two holes add, so it gets 2f.`, `In a bright stripe the seen ones give 2f and the unseen ones 4 × (1 − f). Together that's 4 − 2f.`, `Bright and dark add up to 4, whatever f is. Here they add up to ${num(strong + weak)}, so 1 stands for ${num((strong + weak) / 4)}.`, `Then 2f = ${num(weak)} / ${below((strong + weak) / 4)} = ${num(2 * f)}, so f = ${num(f)}, which is ${percent}%.`],
    sense: "If the dark stripe got as many as the bright one, the lamp would be catching all of them. If it were empty, the lamp would be catching none.",
    proof: () => 100 * solve((x) => (2 * x) / (4 - 2 * x) - weak / strong, 0, 1),
  } : {
    question: `A lamp catches ${percent}% of the ${thing} at two equal holes. Without the lamp, the dark stripes would be empty. Near the center of the screen, how many times as many arrive in the middle of a bright stripe as in the middle of a dark one?`,
    right: { value, why: `Call one hole alone 1. Then bright is ${num(f)} × 2 + ${num(1 - f)} × 4 = ${num(4 - 2 * f)}, and dark is ${num(f)} × 2 = ${num(2 * f)}. The ratio is ${num(value)}.` },
    wrong: [
      { value: (1 - f) / f, why: "You compared the unseen with the seen. But the seen ones land in the bright stripes too, and there the unseen ones count four times, not once.", mistake: "one-part-only", work: [`${num(1 - f)} / ${below(f)} = ${num((1 - f) / f)}`] },
      { value: (2 * (1 - f)) / f, why: "The seen ones land in the bright stripe too.", mistake: "one-part-only", work: [`${num(1 - f)} × 4 = ${num(4 * (1 - f))}`, `${num(4 * (1 - f))} / ${below(2 * f)} = ${num((2 * (1 - f)) / f)}`] },
      { value: 4 - 2 * f, why: "That's what the bright stripe gets, with one hole alone as 1. You still have to compare it with the dark one.", mistake: "stopped-early", work: [`${num(2 * f)} + ${num(4 * (1 - f))} = ${num(4 - 2 * f)}`] },
      { value: f / (2 - f), why: "The division is upside down. The bright stripe has to get more, so the ratio must be above 1.", mistake: "upside-down", work: [`${num(2 * f)} / ${below(4 - 2 * f)} = ${num(f / (2 - f))}`] },
    ].filter((w) => w.value > 0),
    typed: { unit: "times", hint: "Call one hole alone 1. What do the seen ones give in each kind of stripe, and what do the unseen ones give?" },
    solution: [`Call what one hole alone gives 1.`, `The seen ones give 1 + 1 = 2 everywhere near the center. They're ${percent}% of the total, so that's ${num(f)} × 2 = ${num(2 * f)} in both kinds of stripe.`, `The unseen ones give 4 in a bright stripe and 0 in a dark one. They're ${100 - percent}%, so that's ${num(1 - f)} × 4 = ${num(4 * (1 - f))} in a bright stripe and nothing in a dark one.`, `A bright stripe gets ${num(2 * f)} + ${num(4 * (1 - f))} = ${num(4 - 2 * f)}. A dark one gets ${num(2 * f)}. The ratio is ${num(value)}.`],
    sense: "If the lamp caught all of them, the ratio would be 1 and the stripes would be gone. The fewer it catches, the larger the ratio gets.",
    proof: () => sorted(f, 2, 4) / sorted(f, 2, 0),
  };
}

/** Too rough or too coarse: the photon that looks at an electron. */
function photonProblem(r: Random, level: Level): Made | null {
  const LIGHTS = [["X-rays", 0.1], ["X-rays", 1], ["ultraviolet light", 100], ["ultraviolet light", 200], ["blue light", 450], ["green light", 550], ["red light", 660], ["infrared light", 1000], ["infrared light", 10000]] as const;
  const [light, nm] = r.pick(LIGHTS), given = "(h = 6.6 × 10⁻³⁴ in standard units, and 1 nm is 10⁻⁹ m.)";
  if (level === 1) {
    const kind = r.int(1, 3);
    if (kind === 1) {
      const n = r.pick([0.1, 0.2, 0.5, 1, 2, 5, 10, 20, 50, 100, 150, 200, 250, 300, 400, 450, 500, 550, 600, 660, 700, 750, 800, 1000, 1500, 2000]), p = H / (n * 1e-9), power = Math.floor(Math.log10(p) + 1e-9), value = p / 10 ** power;
      return {
        question: `How hard can one photon with a wavelength of ${num(n)} nm push? Give its momentum in units of 10${raised(power)} kg·m/s. ${given}`,
        right: { value, why: `p = h/λ = 6.6 × 10⁻³⁴ / (${num(n)} × 10⁻⁹) = ${num(p)} kg·m/s.` },
        wrong: [
          { value: value / 1e9, why: "The nanometers went in as if they were meters. 1 nm is only 10⁻⁹ m, so the push is a billion times larger.", mistake: "lost-power", work: [`6.6 × 10⁻³⁴ / ${below(n)} = ${num(H / n)}`] },
          { value: (n * 1e-9) / H / 10 ** Math.floor(Math.log10((n * 1e-9) / H) + 1e-9), why: "The division is upside down. A longer wave has to push less, so λ goes on the bottom.", mistake: "upside-down", work: [`${num(n)} × 10⁻⁹ / (6.6 × 10⁻³⁴) = ${num((n * 1e-9) / H)}`] },
          { value: (H * n * 1e-9) / 10 ** Math.floor(Math.log10(H * n * 1e-9) + 1e-9), why: "You multiplied. A longer wave has to push less, so divide by λ.", mistake: "upside-down", work: [`6.6 × 10⁻³⁴ × ${num(n)} × 10⁻⁹ = ${num(H * n * 1e-9)}`] },
        ],
        typed: { unit: `× 10${raised(power)}`, hint: "p = h/λ, with λ in meters." },
        solution: [`A photon has momentum p = h/λ. When something absorbs it, it hands all of that over, and that's its push.`, `In meters, λ = ${num(n)} × 10⁻⁹ = ${num(n * 1e-9)} m.`, `So p = 6.6 × 10⁻³⁴ / ${below(n * 1e-9)} = ${num(p)} kg·m/s.`],
        sense: `An electron at 1,000 km/s has a momentum of about 9 × 10⁻²⁵. ${p > 3e-25 ? "So a photon like this can knock it far off course." : "So a photon like this only pushes it aside a little."}`,
        proof: () => solve((x) => x * 10 ** power * n * 1e-9 - H, 0, 100) ,
      };
    }
    if (kind === 2) {
      const [other, far] = r.pick(LIGHTS);
      if (far <= nm * 1.05) return null;
      const value = far / nm;
      return {
        question: `Compare a photon of ${light} with a wavelength of ${num(nm)} nm and a photon of ${other} with a wavelength of ${num(far)} nm. How many times as hard can the first one push an electron as the second?`,
        right: { value, why: `The push goes as 1/λ, so the ratio is ${num(far)}/${num(nm)} = ${num(value)}.` },
        wrong: [
          { value: 1 / value, why: "That compares the second with the first. The shorter wave pushes harder.", mistake: "upside-down", work: [`${num(nm)} / ${below(far)} = ${num(1 / value)}`] },
          { value: far - nm, why: "That's the difference between the wavelengths. \"How many times\" asks for the ratio.", mistake: "stopped-early", work: [`${num(far)} − ${num(nm)} = ${num(far - nm)}`] },
        ],
        typed: { unit: "times", hint: "p = h/λ. What happens to p when λ gets smaller?" },
        solution: [`The push of a photon is its momentum, p = h/λ.`, `h is the same for both, so the push goes as 1/λ.`, `The second wave is ${num(far)}/${num(nm)} = ${num(value)} times as long, so the first photon pushes ${num(value)} times as hard.`],
        sense: "A photon's energy goes as 1/λ too. That's why X-rays can damage living cells, while red light only warms them.",
        proof: () => H / (nm * 1e-9) / (H / (far * 1e-9)),
      };
    }
    const d = r.pick([100, 200, 300, 500, 800, 1000]), factor = r.pick([0.05, 0.1, 0.2, 5, 10, 20]), wave = d * factor, short = factor < 1;
    const yes = "The flash shows the hole, and there are no stripes", no = "The flash doesn't show the hole, and the stripes are back";
    return {
      question: `Two holes are ${num(d)} nm apart. A lamp behind them, with light of wavelength ${num(wave)} nm, catches every electron. What do you see?`,
      right: { text: short ? yes : no, value: short ? yes : no, why: short ? `Each flash is a blur about ${num(wave)} nm wide, much less than the ${num(d)} nm between the holes.` : `Each flash is a blur about ${num(wave)} nm wide. It covers both holes, and the push is too gentle to spoil the stripes.` },
      wrong: [
        { text: "The flash shows the hole, and the stripes are there as well", value: "both", why: "That's what everybody would like. But a wave short enough to show the hole also pushes hard enough to wipe out the stripes.", mistake: "better-tool" },
        { text: short ? no : yes, value: short ? no : yes, why: short ? `The blur is only ${num(wave)} nm wide and the holes are ${num(d)} nm apart, so it's easy to tell which one flashed.` : `A flash seen with waves of ${num(wave)} nm is a blur about that wide. It covers both holes.`, mistake: "upside-down" },
        { text: "There are no stripes in any case, because the lamp is on", value: "none", why: short ? "It's true that there are none here, but it isn't always true. With long waves they come back." : "A lamp only spoils the stripes if it can show the hole, and this one can't.", mistake: "all-or-nothing" },
      ].filter((w) => !(short && w.value === "none")),
      solution: [`A flash seen with light of wavelength λ is a blur about λ wide, which here is ${num(wave)} nm.`, `The holes are ${num(d)} nm apart, so the blur is ${short ? "much smaller than" : "much larger than"} this distance.`, short ? "So you can tell which hole it was. But such a short wave has a large push, h/λ, and the stripes are gone." : "So you can't tell which hole it was. But such a long wave has only a small push, h/λ, and the stripes stay."],
      sense: "It always works out this way. You can have the hole or the stripes, but not both.",
      // Ask the push instead of the blur: how many stripe widths does it shift the electron? The answer is d/λ.
      proof: () => (H / wave / (H / d) > 1 ? yes : no),
    };
  }
  if (level === 2) {
    const kind = r.int(1, 2);
    if (kind === 1) {
      const d = r.pick([100, 150, 200, 250, 300, 400, 500, 600, 800, 1000, 1200]), k = r.pick([2, 3, 4, 5, 10]), p = H / (d * 1e-9), power = Math.floor(Math.log10(p) + 1e-9), value = p / 10 ** power, twice = r.chance(0.4);
      const wave = twice ? d / k : d, q = H / (wave * 1e-9), pow = Math.floor(Math.log10(q) + 1e-9), answer = twice ? q / 10 ** pow : value;
      return {
        question: twice
          ? `Two holes are ${num(d)} nm apart. To tell them apart easily, you want a flash whose blur is only 1/${k} of that distance. How large is the push h/λ of one photon then? Answer in units of 10${raised(pow)} kg·m/s. ${given}`
          : `Two holes are ${num(d)} nm apart. You want a flash that can just barely show the hole, so its blur can be as wide as the distance between the holes. What's the smallest push h/λ a photon like that can have? Answer in units of 10${raised(power)} kg·m/s. ${given}`,
        right: { value: answer, why: `The wavelength is ${num(wave)} nm, so p = 6.6 × 10⁻³⁴ / ${below(wave * 1e-9)} = ${num(q)} kg·m/s.` },
        wrong: [
          ...(twice ? [{ value: p / 10 ** pow, why: `That's for a blur as wide as the whole distance. For 1/${k} of it, the wave has to be ${k} times shorter, which makes the push ${k} times larger.`, mistake: "one-part-only", work: [`6.6 × 10⁻³⁴ / ${below(d * 1e-9)} = ${num(p)}`] }, { value: p / k / 10 ** pow, why: "A sharper flash needs a shorter wave, and a shorter wave pushes harder, not more softly.", mistake: "better-tool", work: [`${num(p)} / ${k} = ${num(p / k)}`] }] : []),
          { value: answer / 1e9, why: "The nanometers went in as if they were meters.", mistake: "lost-power", work: [`6.6 × 10⁻³⁴ / ${below(wave)} = ${num(H / wave)}`] },
          { value: (wave * 1e-9) / H / 10 ** Math.floor(Math.log10((wave * 1e-9) / H) + 1e-9), why: "The division is upside down. A sharper flash has to push harder.", mistake: "upside-down", work: [`${num(wave * 1e-9)} / (6.6 × 10⁻³⁴) = ${num((wave * 1e-9) / H)}`] },
        ],
        typed: { unit: `× 10${raised(twice ? pow : power)}`, hint: "What's the longest wave you can use? Then p = h/λ." },
        solution: [`A flash is a blur about as wide as the wavelength, so here λ is ${twice ? `${num(d)} / ${k} = ${num(wave)} nm` : `at most ${num(d)} nm`}.`, `In meters, that's ${num(wave * 1e-9)} m.`, `The push is p = h/λ = 6.6 × 10⁻³⁴ / ${below(wave * 1e-9)} = ${num(q)} kg·m/s.`],
        sense: "You can't get away with a smaller push. A gentler photon has a longer wave, and that makes the flash blurrier than you wanted.",
        proof: () => { const w = solve((x) => x * k - (twice ? d : d * k), 0, 1e5); return solve((x) => x * 10 ** (twice ? pow : power) * w * 1e-9 - H, 0, 100); },
      };
    }
    const speed = r.pick([1, 2, 3, 5, 8, 10]), wave = r.pick([1, 10, 50, 100, 200, 400, 550, 660, 1000]), pe = 9.1e-31 * speed * 1e6, pp = H / (wave * 1e-9), value = pe / pp;
    return {
      question: `An electron flies at ${speed} million m/s. Its mass is 9.1 × 10⁻³¹ kg. A photon with a wavelength of ${num(wave)} nm hits it. How many times as large is the electron's momentum as the photon's push h/λ? ${given}`,
      right: { value, why: `The electron has 9.1 × 10⁻³¹ × ${num(speed * 1e6)} = ${num(pe)}. The photon has 6.6 × 10⁻³⁴ / ${below(wave * 1e-9)} = ${num(pp)}. The ratio is ${num(value)}.` },
      wrong: [
        { value: 1 / value, why: "That compares the photon with the electron. The question asks for it the other way around.", mistake: "upside-down", work: [`${num(pp)} / ${below(pe)} = ${num(1 / value)}`] },
        { value: value * 1e9, why: "The nanometers went in as if they were meters, so the photon came out a billion times too weak.", mistake: "lost-power", work: [`6.6 × 10⁻³⁴ / ${below(wave)} = ${num(H / wave)}`, `${num(pe)} / ${below(H / wave)} = ${num(value * 1e9)}`] },
        { value: value / 1e6, why: `The speed is ${speed} million m/s, not ${speed} m/s.`, mistake: "lost-power", work: [`9.1 × 10⁻³¹ × ${speed} = ${num(9.1e-31 * speed)}`, `${num(9.1e-31 * speed)} / ${below(pp)} = ${num(value / 1e6)}`] },
      ],
      typed: { unit: "times", hint: "Use p = m v for the electron and p = h/λ for the photon, both in kilograms, meters and seconds." },
      solution: [`The electron has p = m v = 9.1 × 10⁻³¹ × ${num(speed * 1e6)} = ${num(pe)} kg·m/s.`, `The photon has p = h/λ = 6.6 × 10⁻³⁴ / ${below(wave * 1e-9)} = ${num(pp)} kg·m/s.`, `The ratio is ${num(pe)} / ${below(pp)} = ${num(value)}.`],
      sense: value > 20 ? `So the photon turns the electron by at most about 1/${num(value, 2)} of a radian. That sounds like nothing, but the angle between neighboring stripes is tiny too.` : value > 3 ? `So the photon can turn the electron by about 1/${num(value, 2)} of a radian, or roughly ${num(Math.round(57.3 / value))}°. Two bright stripes are usually only a small fraction of a degree apart, so nothing is left of the pattern.` : "The photon's push is about as large as the electron's own momentum, or even larger, so the electron can fly off in a completely different direction.",
      // Another way: compare the two wavelengths. Momenta compare the other way around.
      proof: () => wave * 1e-9 / (H / pe),
    };
  }
  const d = r.pick([100, 200, 250, 300, 400, 500, 600, 800, 1000]), k = r.pick([0.1, 0.2, 0.25, 0.5, 2, 2.5, 4, 5, 8, 10]), wave = round(d / k, 4), gap = r.pick([0.01, 0.02, 0.05, 0.1, 0.2]), beam = r.pick([0.005, 0.01, 0.02, 0.05]);
  if (r.chance(0.5)) {
    const shift = gap * k;
    return {
      question: `Two holes are ${num(d)} nm apart, and the bright stripes on the screen are ${num(gap)} mm apart. A photon with a wavelength of ${num(wave)} nm hits an electron behind the holes and gives it its whole momentum sideways. How far does that shift the electron on the screen, in millimeters? (Two angles help here. The stripes are λe/d apart, where λe is the electron's wavelength, and the photon turns the path by its own momentum divided by the electron's.)`,
      right: { value: shift, why: `The turn is (h/λ)/(h/λe) = λe/λ, and one stripe is λe/d. So the shift is worth d/λ = ${num(d)}/${num(wave)} = ${num(k)} stripes, which is ${num(shift)} mm.` },
      wrong: [
        { value: gap / k, why: `You used λ/d. A longer wave has to push less, so λ goes on the bottom.`, mistake: "upside-down", work: [`${num(wave)} / ${below(d)} = ${num(1 / k)} stripes`, `${num(1 / k)} × ${num(gap)} = ${num(gap / k)} mm`] },
        { value: k, why: "That's the shift counted in stripes. The question asks for millimeters.", mistake: "stopped-early", work: [`${num(d)} / ${below(wave)} = ${num(k)}`] },
        { value: gap, why: "That's the distance from one stripe to the next. How far the electron gets shifted depends on the photon.", mistake: "one-part-only", work: [`One stripe: ${num(gap)} mm`] },
      ],
      typed: { unit: "mm", hint: "Use h/λ and h/λe to find the angle of the turn. What cancels? Then compare it with the angle between two stripes." },
      solution: [`Momentum is h divided by the wavelength for both, so the photon turns the path by (h/λ) / (h/λe) = λe/λ. Planck's constant cancels.`, `The angle from one stripe to the next is λe/d.`, `So the push is worth (λe/λ) / (λe/d) = d/λ stripes. The electron's own wavelength cancels too.`, `Here d/λ = ${num(d)} / ${below(wave)} = ${num(k)}, and ${num(k)} × ${num(gap)} mm = ${num(shift)} mm.`],
      sense: k > 1 ? "Shifts of more than a whole stripe smear out the pattern. And with a wave this short you can see the hole, so the two go together again." : "The shift is only a fraction of a stripe, so the pattern survives, at least partly. And with a wave this long you can't see the hole clearly, so the two go together again.",
      proof: () => { const e = 0.02e-9, turn = H / (wave * 1e-9) / (H / e), far = (gap * 1e-3) / (e / (d * 1e-9)); return turn * far * 1000; },
    };
  }
  const L = r.pick([0.2, 0.5, 1, 2]), stripe = ((beam * 1e-9 * L) / (d * 1e-9)) * 1e6, value = ((beam * 1e-9) / (wave * 1e-9)) * L * 1e6;
  return {
    question: `Electrons with a wavelength of ${num(beam)} nm pass two holes that are ${num(d)} nm apart. The screen is ${num(L)} m behind them. A photon with a wavelength of ${num(wave)} nm hits one of the electrons and gives it its whole momentum sideways. How far does that shift the electron on the screen, in millionths of a meter?`,
    right: { value, why: `The angle of the turn is the photon's momentum divided by the electron's: (h/${num(wave)}) / (h/${num(beam)}) = ${num(beam)}/${num(wave)} = ${num(beam / wave)}. Over ${num(L)} m, that makes ${num(value)} millionths of a meter.` },
    wrong: [
      { value: stripe, why: `That's the distance between two stripes, λ L/d for the electrons. The photon's push depends on its own wavelength.`, mistake: "one-part-only", work: [`${num(beam)} × ${num(L)} / ${below(d)} = ${num(stripe * 1e-6)} m, or ${num(stripe)} millionths`] },
      { value: (wave / beam) * L, why: "The momenta went in upside down. The photon has the longer wave, so it has the smaller momentum.", mistake: "upside-down", work: [`${num(wave)} / ${num(beam)} = ${num(wave / beam)}`, `${num(wave / beam)} × ${num(L)} = ${num((wave / beam) * L)}`] },
      { value: (beam / wave) * L, why: `That's right in meters, but the question asks for millionths of a meter.`, mistake: "lost-power", work: [`${num(beam / wave)} × ${num(L)} = ${num((beam / wave) * L)}`] },
    ],
    typed: { unit: "millionths", hint: "The angle of the turn is the sideways momentum divided by the forward momentum. Each of those is h over a wavelength." },
    solution: [`The electron's forward momentum is h/${num(beam)}, and it gets h/${num(wave)} sideways, with both wavelengths in nm.`, `The angle is sideways divided by forward: ${num(beam)} / ${below(wave)} = ${num(beam / wave)} radians. The h cancels.`, `On the screen, ${num(L)} m away, that makes ${num(beam / wave)} × ${num(L)} = ${num((beam / wave) * L)} m, or ${num(value)} millionths of a meter.`, `Compare that with the stripes, which are λ L/d = ${num(stripe)} millionths apart. The shift divided by that is ${num(value / stripe)}, which is exactly d/λ for the light.`],
    sense: k > 1 ? "Electrons shifted by more than a stripe fill in the dark places. That fits, because light with a wave this short can show the hole." : "The shift is less than one stripe, so some of the pattern survives. That fits, because light with a wave this long can't show the hole clearly.",
    proof: () => { const p = H / (beam * 1e-9), kick = H / (wave * 1e-9), v = p / 9.1e-31, time = L / v; return (kick / 9.1e-31) * time * 1e6; },
  };
}

/** The chance when each group of ways leaves its own trace: turn the groups against each other in every possible way and take the average. */
function overAllTurns(groups: number[][]) {
  const steps = 720;
  let sum = 0;
  for (let i = 0; i < steps; i++) {
    let x = 0, y = 0;
    groups.forEach((g, j) => { const total = g.reduce((p, q) => p + q, 0), turn = (2 * Math.PI * i * j * j) / steps; x += total * Math.cos(turn); y += total * Math.sin(turn); });
    sum += (x * x + y * y) / steps;
  }
  return sum;
}
const sumOf = (list: readonly number[]) => list.map((x, i) => (i ? `${x < 0 ? "−" : "+"} ${num(Math.abs(x))}` : num(x))).join(" ");
const TRACES = ["knocks an atom out of its place", "flips a tiny magnet", "sets off a flash", "leaves a gas atom glowing", "flips a switch inside an atom"] as const;
const NONE = ["Nothing records which way it went", "Nothing anywhere ends up different for the two ways", "It leaves no trace of which way it went"] as const;

/** Add first or square first. */
function rulesProblem(r: Random, level: Level): Made | null {
  if (level === 1) {
    const small = r.chance(0.6), pick = () => (small ? r.int(1, 6) / 10 : r.int(1, 9)), a = pick(), b = pick() * (r.chance(0.4) ? -1 : 1), open = r.chance(0.6), what = r.pick(["An electron", "A photon", "An atom", "A neutron"]);
    if (a === -b || (small && Math.abs(a + b) > 0.95)) return null;
    const free = (a + b) ** 2, plain = a * a + b * b, value = open ? free : plain, trace = r.pick(TRACES);
    return {
      question: `${what} can reach a counter in two ways, with the amplitudes ${num(a)} and ${num(b)}. ${open ? r.pick(NONE) : `On the first way it ${trace}, and on the second it doesn't`}. The chance goes as the square. ${small ? "What is the chance?" : "What number do you get for the chance?"}`,
      right: { value, why: open ? `Nothing tells the ways apart, so add first: ${sumOf([a, b])} = ${num(a + b)}. The square of that is ${num(value)}.` : `The two endings are different, so square first: ${num(a * a)} + ${num(b * b)} = ${num(value)}.` },
      wrong: [
        { value: open ? plain : free, why: open ? "You squared first and then added. That's only right when something records the way." : "You added first and then squared. But the trace tells the ways apart, so these are two different endings.", mistake: open ? "add-chances" : "record-ignored", work: [open ? `${num(a)}² + ${inside(b)}² = ${num(plain)}` : `(${sumOf([a, b])})² = ${num(free)}`] },
        { value: Math.abs(a + b), why: "That's the amplitude for both ways together. The chance is its square.", mistake: "stopped-early", work: [`${sumOf([a, b])} = ${num(a + b)}`] },
        { value: (a - b) ** 2, why: `The second amplitude is ${num(b)}. You used it with the opposite sign.`, mistake: "lost-sign", work: [`(${sumOf([a, -b])})² = ${num((a - b) ** 2)}`] },
      ],
      typed: { unit: "", hint: open ? "Could anything tell the two ways apart? If not, add before you square." : "Is the world the same after both ways? If not, square before you add." },
      solution: open
        ? [`First ask whether anything tells the two ways apart. Here nothing does.`, `So the amplitudes add first: ${sumOf([a, b])} = ${num(a + b)}.`, `Then square: ${inside(a + b)}² = ${num(value)}.`]
        : [`First ask whether anything tells the two ways apart. Here something does, because the first way leaves a trace in the world and the second doesn't.`, `Different endings never cancel, so square each one: ${num(a)}² = ${num(a * a)} and ${inside(b)}² = ${num(b * b)}.`, `Then add: ${num(a * a)} + ${num(b * b)} = ${num(value)}.`],
      sense: open ? `With a record of the way it would be ${num(plain)}. ${b < 0 ? "Here the two amplitudes work against each other, so you get less." : "Here the two amplitudes help each other, so you get more."}` : `Without the trace it would be ${num(free)}. With the trace, the two ways can't ${b < 0 ? "cancel" : "help"} each other anymore.`,
      proof: () => (open ? overAllTurns([[a, b]]) : overAllTurns([[a], [b]])),
    };
  }
  if (level === 2) {
    const a = r.pick([0.1, 0.2, 0.3, 0.4, 0.5]), b = r.pick([0.1, 0.2, 0.3, 0.4, 0.5]), rel = r.pick(["step", "against", "record"] as const);
    if (a === b && rel === "against") return null;
    const [story, one, two] = rel !== "record" && r.chance(0.35) ? ["Light can bounce off a thin film in two ways, from its front and from its back", "the front alone", "the back alone"] as const : r.pick([
      ["An electron can reach a counter through two slits", "slit 1 alone", "slit 2 alone"],
      ["A photon can reach a detector by way of either of two mirrors", "the first mirror alone", "the second mirror alone"], ["An atom can reach a detector through either of two gratings", "the first grating alone", "the second grating alone"],
    ] as const), s = rel === "against" ? -1 : 1, plain = a * a + b * b, free = (a + s * b) ** 2, value = rel === "record" ? plain : free;
    return {
      question: `${story}. With ${one} the chance is ${num(a * a)}, and with ${two} it's ${num(b * b)}. Now both ways are open. ${rel === "record" ? `But taking one of them ${r.pick(TRACES)}, though nobody ever looks.` : `Nothing records the way, and the two amplitudes ${rel === "step" ? "are in step" : "point in exactly opposite directions"}.`} What is the chance?`,
      right: { value, why: rel === "record" ? `The trace tells the ways apart, so the chances add: ${num(a * a)} + ${num(b * b)} = ${num(value)}.` : `The amplitudes are the roots, ${num(a)} and ${num(b)}. ${rel === "step" ? "Added" : "Subtracted"}, they give ${num(Math.abs(a + s * b))}, and the square of that is ${num(value)}.` },
      wrong: [
        rel === "record" ? { value: (a + b) ** 2, why: "You added the amplitudes first. But the two ways end differently, because one leaves a trace and the other doesn't.", mistake: "record-ignored", work: [`(${num(a)} + ${num(b)})² = ${num((a + b) ** 2)}`] }
          : { value: plain, why: "You added the chances. Nothing records the way, so the amplitudes add first.", mistake: "add-chances", work: [`${num(a * a)} + ${num(b * b)} = ${num(plain)}`] },
        { value: Math.abs(a + s * b), why: rel === "record" ? "Those are the two amplitudes added. Here the chances add." : "That's the amplitude for both ways together. The chance is its square.", mistake: rel === "record" ? "amplitude-is-chance" : "stopped-early", work: [`${num(Math.max(a, b))} ${s < 0 ? "−" : "+"} ${num(Math.min(a, b))} = ${num(Math.abs(a + s * b))}`] },
        { value: (a * a + s * b * b) ** 2, why: "You squared the chances, but a chance is already a square. The amplitude is its root.", mistake: "amplitude-is-chance", work: [`(${num(Math.max(a, b) ** 2)} ${s < 0 ? "−" : "+"} ${num(Math.min(a, b) ** 2)})² = ${num((a * a + s * b * b) ** 2)}`] },
        { value: (a - s * b) ** 2, why: rel === "step" ? "That's for amplitudes that point in opposite directions. These are in step." : rel === "against" ? "That's for amplitudes that are in step. These point in opposite directions." : "You subtracted one amplitude from the other. That's for two ways that cancel and leave no trace, but here one of them leaves a trace.", mistake: rel === "record" ? "record-ignored" : "lost-sign", work: [`(${num(a)} ${s < 0 ? "+" : "−"} ${num(b)})² = ${num((a - s * b) ** 2)}`] },
      ],
      typed: { unit: "", hint: rel === "record" ? "Compare the world after one way with the world after the other." : "The numbers you have are chances. How do you get the amplitudes from them?" },
      solution: rel === "record"
        ? [`One of the ways leaves a trace, so the two have different endings, whether anybody looks or not.`, `That means each ending has its own chance, and the chances add.`, `So it's ${num(a * a)} + ${num(b * b)} = ${num(value)}.`]
        : [`Nothing tells the ways apart, so we add the amplitudes before squaring. That means we need the amplitudes first.`, `The amplitude is the root of the chance: √${num(a * a)} = ${num(a)} and √${num(b * b)} = ${num(b)}.`, `${rel === "step" ? "In step they add" : "They point in opposite directions, so subtract one from the other"}: ${num(Math.max(a, b))} ${s < 0 ? "−" : "+"} ${num(Math.min(a, b))} = ${num(Math.abs(a + s * b))}.`, `The chance is the square: ${num(Math.abs(a + s * b))}² = ${num(value)}.`],
      sense: rel === "step" ? `More than ${num(plain)}, the plain sum, because the two ways help each other.` : rel === "against" ? `Less than ${num(plain)}, the plain sum, because the two ways partly cancel. A thin coating on glass cuts down reflections in the same way.` : "It's the same as for pellets. Any trace of the way brings back plain adding.",
      proof: () => (rel === "record" ? overAllTurns([[a], [b]]) : overAllTurns([[a, s * b]])),
    };
  }
  const kind = r.int(1, 2), trace = r.pick(TRACES.slice(0, 2));
  if (kind === 1) {
    const n = r.int(3, 6), P = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), seen = r.int(1, n - 1), rest = n - seen, together = r.chance(0.5), value = P * (rest * rest + (together ? seen * seen : seen));
    if (seen === 1 && together) return null;
    const which = seen === 1 ? "One of the slits has" : `${["", "", "Two", "Three", "Four", "Five"][seen]} of the slits have`;
    return {
      question: `A wall has ${n} equal slits. In the middle of the screen all the amplitudes are in step, and one slit alone gives ${P} electrons a minute there. ${which} a marker behind ${seen === 1 ? "it. An electron that comes through there" : "them. An electron that comes through one of these"} ${trace}${seen === 1 ? "" : together ? ", the same one for all of them" : ", a different one for each slit"}. How many electrons a minute arrive in the middle?`,
      right: { value, why: `With no trace there ${rest === 1 ? "is" : "are"} ${rest} way${rest === 1 ? "" : "s"}, ${rest}² = ${rest * rest}. With a trace there ${seen === 1 ? "is one way, which gives 1" : together ? `are ${seen} ways with the same ending, ${seen}² = ${seen * seen}` : `are ${seen} different endings, ${seen} × 1`}. Together that's ${num(value / P)}, times ${P}.` },
      wrong: [
        { value: P * n * n, why: "You added all the amplitudes, but a marked way ends differently from an unmarked one.", mistake: "record-ignored", work: [`${n}² × ${P} = ${P * n * n}`] },
        { value: P * n, why: "You added the chances for all the slits, as for pellets. When ways have the same ending, their amplitudes add first.", mistake: "add-chances", work: [`${n} × ${P} = ${P * n}`] },
        ...(seen > 1 ? [{ value: P * (rest * rest + (together ? seen : seen * seen)), why: together ? "The marked slits all leave the same trace. Nothing tells them apart from each other, so their amplitudes add." : "Each marked slit leaves its own trace, so you can tell even these apart from each other.", mistake: together ? "add-chances" : "record-ignored", work: [together ? `${rest}² + ${seen} = ${rest * rest + seen}` : `${rest}² + ${seen}² = ${rest * rest + seen * seen}`, `× ${P} = ${P * (rest * rest + (together ? seen : seen * seen))}`] }] : []),
        { value: P * rest * rest, why: "Those are just the electrons that left no trace. The others arrive too.", mistake: "one-part-only", work: [`${rest}² × ${P} = ${P * rest * rest}`] },
      ],
      typed: { unit: "a minute", hint: "Sort the ways by their endings. Within one ending, add first and then square. Then add the squares of the different endings." },
      solution: [`Sort the ${n} ways by how the world looks afterward.`, `With no trace there ${rest === 1 ? "is one way" : `are ${rest} ways with the same ending`}. ${rest === 1 ? "Its square is 1." : `The amplitudes add to ${rest}, and the square is ${rest * rest}.`}`, seen === 1 ? "With a trace there's one way, and its square is 1." : together ? `With the same trace there are ${seen} ways, and nothing tells them apart. They add to ${seen}, and the square is ${seen * seen}.` : `The marked slits each leave their own trace, so they give ${seen} different endings. Each one brings 1, so together they bring ${seen}.`, `The chances of different endings add: ${rest * rest} + ${together ? seen * seen : seen} = ${value / P}.`, `One slit alone gives ${P}, so ${value / P} × ${P} = ${value} a minute.`],
      sense: `With no markers it would be ${P * n * n}, and with a separate marker for every slit ${P * n}. The answer ${rest === 1 && !together ? "matches the second one, because a single unmarked slit can be told apart too" : "lies between those"}.`,
      proof: () => { const ends = [Array(rest).fill(1) as number[], ...(together ? [Array(seen).fill(1) as number[]] : Array.from({ length: seen }, () => [1]))]; return P * overAllTurns(ends); },
    };
  }
  const amps = Array.from({ length: r.pick([3, 4]) }, () => (r.int(1, 5) * (r.chance(0.35) ? -1 : 1)) / 10), four = amps.length === 4, first = amps.slice(0, 2), second = amps.slice(2);
  const A = first[0] + first[1], B = second.reduce((x, y) => x + y, 0), all = Math.round((A + B) * 10) / 10, value = A * A + B * B;
  if (Math.abs(A) < 0.05 || Math.abs(B) < 0.05 || value > 0.95 || (first[0] > 0 && first[1] > 0 && !four)) return null;
  return {
    question: `A photon can reach a detector in ${four ? "four" : "three"} ways, with the amplitudes ${amps.slice(0, -1).map((x) => num(x)).join(", ")} and ${num(amps[amps.length - 1])}. ${four ? `On each of the last two ways it ${trace}, the same one in both cases` : `On the last way it ${trace}`}. On the first two ways it leaves no trace. What is the chance that it arrives?`,
    right: { value, why: `With no trace, ${sumOf(first)} = ${num(A)}, squared ${num(A * A)}. With the trace, ${four ? `${sumOf(second)} = ${num(B)}, squared` : `${num(B)}, squared`} ${num(B * B)}. Together that's ${num(value)}.` },
    wrong: [
      { value: all * all, why: "You added all the amplitudes, but the trace tells some of the ways apart from the others.", mistake: "record-ignored", work: [`(${sumOf(amps)})² = ${num(all * all)}`] },
      { value: amps.reduce((t, x) => t + x * x, 0), why: "You squared every way by itself. But nothing tells ways with the same ending apart, so their amplitudes add first.", mistake: "add-chances", work: [`${amps.map((x) => num(x * x)).join(" + ")} = ${num(amps.reduce((t, x) => t + x * x, 0))}`] },
      { value: A * A, why: "That's the chance of arriving without a trace. The detector clicks in the other case too.", mistake: "one-part-only", work: [`${inside(A)}² = ${num(A * A)}`] },
      { value: Math.abs(A) + Math.abs(B), why: "You added the amplitudes of the two endings. You have to square each one first.", mistake: "stopped-early", work: [`${num(Math.abs(A))} + ${num(Math.abs(B))} = ${num(Math.abs(A) + Math.abs(B))}`] },
    ],
    typed: { unit: "", hint: "Sort the ways by their endings, trace or no trace. Within one ending, add first." },
    solution: [`There are two different endings: no trace, and a trace.`, `Without a trace, nothing tells the first two ways apart, so ${sumOf(first)} = ${num(A)}. The square is ${num(A * A)}.`, four ? `The last two leave the same trace, so nothing tells them apart either: ${sumOf(second)} = ${num(B)}. The square is ${num(B * B)}.` : `With the trace there's only one way, and its square is ${inside(B)}² = ${num(B * B)}.`, `The chances of different endings add: ${num(A * A)} + ${num(B * B)} = ${num(value)}.`],
    sense: "A chance has to lie between 0 and 1, and this one does. The trick is to sort the ways before you add anything.",
    proof: () => overAllTurns([first, second]),
  };
}

/** Could anything tell the way? */
const RECORDS: Record<Level, (Case | ((r: Random) => Case))[]> = {
  1: [
    (r) => {
      const [mark, at] = r.pick([["knocks an atom out of its place in the wall", "the atom"], ["leaves a grain of silver on a film", "the grain"], ["leaves a gas atom glowing for a moment", "the glow"], ["flips a tiny magnet", "the magnet"]] as const);
      return {
        question: `Every electron that goes through hole 1 ${mark}. Hole 2 leaves no mark. The lab is locked, and nobody will ever check. Are there stripes on the screen?`,
        right: ["No, because the way is recorded", `The world is different after the two ways. ${capital(at)} makes the difference.`],
        wrong: [["Yes, because nobody looks", "The rules don't ask who looks. They ask whether the two endings are the same.", "people-matter"], ["Yes, because such a small mark can't matter", "The size of the mark doesn't matter. Even a single atom is a record.", "record-ignored"]],
        solution: ["Compare the world after way 1 with the world after way 2.", `What gives it away is ${at}: way 1 leaves that mark, and way 2 doesn't.`, "So these are two different endings. Their chances add, and nothing can cancel.", "The film shows a smooth hill."],
        sense: "With good enough instruments, somebody could find out which way each electron went. It's enough that this is possible, even if nobody ever does it.",
        because: "Suppose it did depend on somebody checking. Each electron has landed long before anybody could check, so checking would have to move dots that are already on the film.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), act = r.pick(["stares at the holes as hard as possible", "stands right beside the holes and thinks about nothing else", "points a camera with an open shutter at the holes"]);
      return {
        question: `The room is pitch dark. ${who} ${act} while electrons go through one by one. A passing electron doesn't change anything at the holes. Are there stripes?`,
        right: ["Yes, because nothing records the way", "With no light, nothing carries off any news of the hole, and nothing is left behind."],
        wrong: [["No, because somebody is watching", "Watching without light doesn't catch anything. What counts is a trace, not how hard you try.", "people-matter"], ["Only half as strong, because it's half watched", "There's no halfway here. Not one electron has left a trace.", "people-matter"]],
        solution: ["Does an electron at hole 1 leave the world different from one at hole 2?", "There's no light to bounce off it, and nothing at the holes changes.", `So there's no trace of any kind. It makes no difference that ${who} is in the room.`, "The amplitudes add, and you get stripes."],
        sense: "In these experiments, \"watch\" always means that something in the world has interacted with the electron.",
        because: "If you take the person away, nothing about the electrons or the holes has changed. So the screen can't change either.",
      };
    },
    (r) => {
      const [job, trace] = r.pick([["writes the flashes down in a book that is burned unread", "Burning the book doesn't even get rid of the trace. The ashes and the smoke are still a little different."], ["sends the signals into a computer that is switched off", "Switching the computer off doesn't get rid of the trace. The signals ran into the wires and warmed them a little."], ["shines into an empty corner, where the wall swallows the light", "Even in the corner there's still a trace. The wall is a tiny bit warmer where the light hit it."]] as const);
      return {
        question: `A strong lamp behind the wall lights up every electron at the holes. The scattered light then ${job.startsWith("shines") ? job.replace("shines", "goes") : `reaches a machine that ${job}`}. What happens to the stripes?`,
        right: ["They're gone, whatever happens to the light", "The light hit the electron and carried off a record of the hole. It doesn't matter what becomes of it later."],
        wrong: [["They stay, because in the end nobody knows the way", "It isn't about whether anybody knows. The light went off differently for the two holes.", "people-matter"], ["They come back at the moment when the record is destroyed", "Each electron landed long before that, and its dot stays where it is.", "people-matter"]],
        solution: ["The lamp catches every electron, and the scattered light starts out near one hole or near the other.", "So from that moment on, the world is different for the two ways.", "Different endings don't cancel. The chances add, and you get a smooth hill.", "Whatever happens to the light afterward, it can't change a dot on the film."],
        sense: trace,
        because: "The electron lands a tiny moment after it meets the light. Nothing people do later can reach back and change that.",
      };
    },
    (r) => {
      const [kind, p, q] = r.pick([["There are two holes, and at each one a magnet flips when an electron goes through", "one magnet flipped here", "another one flipped there"], ["A lamp shines on the two holes, but its waves are much longer than the distance between them", "", ""], ["A wall with two holes is held so firmly that it doesn't show in any way which hole was used", "", ""]] as const), marked = p !== "";
      return {
        question: `${kind}. Which rule gives the chance to land at a spot?`,
        right: marked ? ["Square each amplitude first, and then add: P = |φ₁|² + |φ₂|²", `The two ways end differently: ${p}, ${q}.`] : ["Add the amplitudes first, and then square: P = |φ₁ + φ₂|²", "Nothing shows the way, so the two endings are the same."],
        wrong: marked ? [["Add the amplitudes first, and then square: P = |φ₁ + φ₂|²", "That's for ways that nothing tells apart. Here a magnet does.", "record-ignored"], ["Square both and take the average: P = (|φ₁|² + |φ₂|²) / 2", "With both holes open, both groups arrive in full. Nothing gets halved.", "one-part-only"]]
          : [["Square each amplitude first, and then add: P = |φ₁|² + |φ₂|²", "That's for ways that something tells apart. Here nothing does.", "add-chances"], ["Take only the larger of the two amplitudes, and square it", "Both ways are open, so both amplitudes count.", "one-part-only"]],
        solution: ["First ask whether anything in the world could tell the two ways apart.", marked ? "Yes, because afterward one magnet or the other is flipped." : "No, the world ends up the same after both ways.", marked ? "So these are two events. Square first, then add, and you get no stripes." : "So this is one event that can happen in two ways. Add first, then square, and you get stripes."],
        sense: marked ? "Two different endings can never cancel each other." : kind.startsWith("A lamp") ? "Light with long waves does hit the electron. But the flash is one big blur over both holes, so it tells you nothing." : "The electron does push the wall. But a wall that's held this firmly doesn't show the push, so nothing is given away.",
        because: marked ? "Somebody could read the magnets later and sort the dots into two heaps, and each heap would have to be a smooth hill." : "Nobody could sort the dots into two heaps afterward, not even with the best instruments.",
      };
    },
  ],
  2: [
    (r) => {
      const same = r.chance(0.5);
      return {
        question: `Light goes through two slits. In front of each slit is a filter that only lets through light that shakes in one direction. ${same ? "Both filters let through light that shakes up and down." : "The left one lets through light that shakes up and down, and the right one light that shakes sideways."} Are there stripes?`,
        right: same ? ["Yes. Both ways leave the light the same", "Behind the slits, nothing about a photon tells you which slit it was."] : ["No. How the light shakes gives away the slit", "Each photon now carries a mark: up and down for left, sideways for right."],
        wrong: same ? [["No, because each photon has met a filter", "It has, but the filters treat both ways alike, so that doesn't mark anything.", "record-ignored"], ["No, because the filters show that the light was there", "They might show that light came through, but not which of the two slits it used.", "record-ignored"]]
          : [["Yes, because nobody measures how it shakes", "Nobody has to. The mark is there, and it makes the two endings different.", "people-matter"], ["Yes, because the filters don't push the photons aside", "It doesn't take a push. A mark is enough.", "record-ignored"]],
        solution: ["Does anything tell the two ways apart?", same ? "No, both filters do the same thing to the light. Behind them, a photon from the left slit is just like one from the right." : "Yes, the light itself does. If you checked how it shakes, you'd know the slit.", same ? "So the amplitudes add, and there are stripes." : "So the endings are different, the chances add, and there are no stripes."],
        sense: same ? "The filters only take away some of the light, the same amount on both sides." : "You could guess this from a rope. A shake up and down and a shake sideways can't cancel each other.",
        because: same ? "Turn both filters together by any angle you like, and the two slits still treat the light alike." : "Turn one of the filters until the two agree, and the stripes appear, though just as many photons get through.",
      };
    },
    (r) => {
      const what = r.pick(["molecules", "atoms"]);
      return {
        question: `Heavy ${what} fly through two slits and make stripes. Then the pump that keeps the box empty gets weaker, and more and more air gets in. What happens to the stripes?`,
        right: [`They fade step by step, as more and more ${what} hit air`, "An air molecule that gets hit carries off a record of the way. The air does what the lamp did, though nobody meant it to."],
        wrong: [["They stay as they are, because the air isn't a measuring instrument", "It doesn't have to be one. Anything the passing particle changes is a record.", "people-matter"], ["They vanish all at once as soon as the first bit of air gets in", "Only the ones that hit something lose their stripes. The others still make them, so it goes step by step.", "all-or-nothing"]],
        solution: [`When one of the ${what} bumps into the air, it sends an air molecule off in another direction.`, "Where that happened shows which way it took, so this one belongs on the list of the seen.", "The ones that hit nothing are on the list of the unseen, and they still make stripes.", "The more air there is, the longer the first list gets, and the paler the stripes."],
        sense: "People have measured this, and the stripes faded just as fast as the calculation said.",
        because: "It's the same as slowly turning up a dim lamp. The share that gets caught grows, and the pattern slides from stripes to a smooth hill.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE);
      return {
        question: `${who} says: "It's only the kick that spoils the stripes. If I marked the way without any kick, the stripes would stay." Which experiment settles that?`,
        right: ["One that marks the atoms with hardly any push. The stripes vanished", "The marks were tiny switches inside the atoms, flipped by microwaves. The push was far too weak to matter, so the record alone is enough."],
        wrong: [["One with a stronger lamp, where more kicks went with fewer stripes", "It shows that kicks and losing the stripes go together. But a lamp gives you a kick and a record, so it can't tell you which one did it.", "one-part-only"], ["None. Every mark needs a kick, so the question can't be tested", "That's true for a lamp. But you can flip a tiny switch inside an atom with hardly any push, and that was done in 1998.", "one-part-only"]],
        solution: ["There are two suspects that always turn up together, the kick and the record.", "To tell them apart, you need an experiment with only one of them.", "Microwaves can mark the way inside an atom, and because their waves are long, their push is tiny.", "The stripes vanished anyway. So it was the record."],
        sense: "You'd track down a broken part in a machine the same way, by changing one thing at a time.",
        because: "If the kick were the cause, the size of the kick would have to matter. In that experiment it was thousands of times too small.",
      };
    },
    (r) => {
      const n = r.pick([90, 95, 98]);
      return {
        question: `The lamp behind the holes is on, but it's so weak that ${n} out of 100 electrons go by without meeting a photon. What do those ${n} do?`,
        right: ["They make perfect stripes", "They left no trace anywhere, so nothing has changed for them."],
        wrong: [["They make weaker stripes, because the lamp was on", `The lamp only matters to an electron that meets its light, and these ${n} didn't meet any.`, "all-or-nothing"], ["They make no stripes, since somebody was watching the holes", "Nobody saw these. Watching means leaving a trace, and they left none.", "people-matter"]],
        solution: ["Light comes in lumps, so a weak lamp sends fewer photons, not weaker ones.", `${100 - n} out of 100 electrons met a photon and left a trace. They make smooth hills.`, `The other ${n} met nothing. For them the two ways end the same, so their amplitudes add.`, "On the film both groups lie on top of each other, and the stripes look only slightly pale."],
        sense: `If you could pick out just the dots of these ${n}, their dark stripes would be empty.`,
        because: "Suppose one of the unseen electrons knew about the lamp. What could have told it? It never met anything that came from there.",
      };
    },
  ],
  3: [
    (r) => {
      const second = r.chance(0.5), who = r.pick(["neutrons", "atoms"]);
      return {
        question: `A beam of ${who} is split between two ways. Each particle is like a tiny magnet that points up. On way 1, a coil turns it over so it points down. ${second ? "On way 2, a second coil turns it over as well." : "On way 2 it stays up."} Then the two ways meet at a screen. Are there stripes?`,
        right: second ? ["Yes, because both ways now end with the magnet down", "So nothing tells them apart. One coil alone would mark the way, and the second one removes the difference."] : ["No. Up or down tells you the way", "Each of them carries the mark along inside it."],
        wrong: second ? [["No, because now there are two marks instead of one", "A mark only counts if it's different for the two ways, and these two are the same.", "record-ignored"], ["No, because each of them was changed on the way", "Being changed isn't what matters. It would have to be changed differently on the two ways.", "record-ignored"]]
          : [["Yes, because a coil doesn't notice what flies through it", "The coil doesn't have to notice anything. The mark is on the particle itself.", "people-matter"], ["Yes, because turning a magnet over doesn't change the path", "The path does stay the same, but the endings don't.", "record-ignored"]],
        solution: ["Write down the ending for each way, with everything that belongs to it.", `Way 1 ends at the screen with the magnet down. Way 2 ends at the screen with the magnet ${second ? "down" : "up"}.`, second ? "The two endings are the same, so the amplitudes add, and there are stripes." : "The two endings are different, so the chances add, and there are no stripes."],
        sense: second ? "This has been done with neutrons in a crystal. It's a nice test, because it doesn't touch the paths at all." : "If you turn it over on way 2 as well, the stripes come back.",
        because: second ? "If you catch one at the screen and look at its magnet, you find \"down\" every time, so you learn nothing about the way." : "If you catch one at the screen and look at its magnet, you know the way at once.",
      };
    },
    (r) => {
      const [cold, hot] = r.pick([["a few hundred degrees", "nearly 3,000 degrees"], ["1,000 degrees", "about 2,700 degrees"]] as const);
      return {
        question: `Molecules of 70 carbon atoms make stripes behind a grating when they're at ${cold}. When they're heated to ${hot}, so that they glow as they fly, the stripes are gone. Nothing else was changed. Why?`,
        right: ["The light they send out shows which way they took", "A glowing thing records its own path, so you don't even need a lamp."],
        wrong: [["Hot molecules fly faster and miss the slits", "A different speed changes the distance between the stripes. It doesn't wipe them out.", "one-part-only"], ["Such a large thing only follows the rules while it's cold", "The rules are the same. What's new is that now there's a record.", "only-small"]],
        solution: ["What's new when the molecules are hot is that they glow, so each one sends out photons on the way.", "The hotter they are, the shorter the waves of that light, and short waves can show where the molecule is sharply enough to tell the way.", "The light flies off into the room and is lost, but it's still a record.", "So the two ways end differently, and the stripes fade."],
        sense: "This is one reason nobody sees stripes with everyday things. They're warm, so they send out heat rays all the time, and the air never stops hitting them.",
        because: "At temperatures in between, the stripes were pale. The few photons sent out then had long waves, which only show roughly where the molecule is.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE);
      return {
        question: `${who} has a clever plan: "I'll put a counter only at hole 1, a perfect one that doesn't stop anything, and nothing at hole 2. The electrons that the counter doesn't report were never touched, so they must still make stripes." What will they make?`,
        right: ["A smooth hill behind hole 2, without any stripes", "A silent counter is a record too. If it reports every electron at hole 1, then no report means hole 2."],
        wrong: [["Stripes, because nothing has touched them on their way", "Touching isn't what counts. A silent counter tells you the way just as surely as a click.", "record-ignored"], ["Stripes, but only half as strong as without the counter", "For stripes, both ways must end the same. With a perfect counter, no electron has two ways like that.", "record-ignored"]],
        solution: ["Write down the endings. Through hole 1, the counter has reported. Through hole 2, it hasn't.", "These are two different endings, so the amplitude of one can't cancel the other.", "The electrons without a report have only one way left, through hole 2.", "And one way alone makes a smooth hill."],
        sense: "With a dim lamp it was different. There, \"not seen\" could mean either hole, and that's why those electrons made stripes.",
        because: "Count them. There are just as many electrons without a report as arrive when hole 1 is closed, and with hole 1 closed you get a smooth hill.",
      };
    },
    (r) => {
      const thing = r.pick(["A speck of dust", "A grain of sand", "A bacterium"]);
      return {
        question: `${thing} lies in sunlight. By the rules, it could in principle have an amplitude for each of two holes at once. Why has nobody ever seen it make stripes?`,
        right: ["Because light and air keep recording where it is", "They hit it all the time, so the world around it records its way over and over, a huge number of times each second."],
        wrong: [["Because it's large enough for the ordinary laws to take over", "Nobody has found a size where the rules change. What's different is the record.", "only-small"], ["Because we haven't looked closely enough", "Looking more closely would mean putting more light on it, and that makes an even better record.", "better-tool"]],
        solution: ["To get stripes, you need two ways that nothing in the world tells apart.", "But sunlight bounces off it all the time, and so do the molecules of the air.", "Each of them flies off a little differently, depending on where it hit.", "So the way gets recorded over and over again, and the amplitudes for the two ways never get to add."],
        sense: "On top of that, its wavelength is far smaller than an atom, so the stripes would be much too fine to see.",
        because: "The people who made stripes with large molecules had to prevent exactly this. They pumped out the air and made sure the molecules didn't glow on the way.",
      };
    },
  ],
};

const SCALE = (x: number) => Math.floor(Math.log10(Math.abs(x)) + 1e-9);
/** Things that move: name, mass in kg, speeds in m/s, and something to compare with. */
const MOVERS = [
  ["An electron", 9.1e-31, [1e6, 2e6, 3e6, 5e6, 6e6], "That's roughly the size of an atom or a few atoms side by side, so a crystal can show these waves."],
  ["A neutron", 1.7e-27, [500, 1000, 1500, 2000, 2500], "That's roughly the size of an atom or a few atoms side by side, which is why people use neutrons like these to look into crystals."],
  ["A helium atom", 6.6e-27, [500, 1000, 1200, 1500, 2000], "That's no larger than the atom itself, and people have still made stripes with atoms like these."],
  ["A molecule of 60 carbon atoms", 1.2e-24, [100, 150, 200, 220, 250], "That's more than a hundred times smaller than the molecule itself, and people have still made stripes with them."],
  ["A bacterium", 1e-15, [1e-5, 2e-5, 3e-5, 5e-5], "An atom is about 10⁻¹⁰ m wide. This wave is more than a thousand times smaller, so nobody has seen stripes from bacteria."],
  ["A grain of dust", 1e-9, [0.001, 0.002, 0.005, 0.01], "A proton is about 10⁻¹⁵ m wide, and this wave is a million times smaller still, or more."],
  ["A golf ball", 0.046, [20, 30, 40, 50, 60, 70], "A proton is about 10⁻¹⁵ m wide, and this wave is about a billion billion times smaller. No counter is that narrow."],
  ["A steel pellet", 0.005, [100, 150, 200, 250, 300], "A proton is about 10⁻¹⁵ m wide, and this wave is about a billion billion times smaller. No counter is that narrow."],
  ["A walking person", 70, [1, 1.2, 1.5, 2], "That's about a hundred billion billion times smaller than a proton, so walking through a doorway won't get you any stripes."],
] as const;

/** The size of h: waves of things, and the limit for place and momentum. */
function limitProblem(r: Random, level: Level): Made | null {
  const given = "(h = 6.6 × 10⁻³⁴ in standard units.)";
  if (level === 1) {
    if (r.chance(0.55)) {
      const [name, m, speeds, sense] = r.pick(MOVERS), v = r.pick(speeds), p = m * v, wave = H / p, e = SCALE(wave), value = wave / 10 ** e;
      return {
        question: `${name} has a mass of ${num(m)} kg and moves at ${num(v)} m/s. What is its wavelength, λ = h/p? Answer in units of 10${raised(e)} m. ${given}`,
        right: { value, why: `The momentum is ${num(m)} × ${num(v)} = ${num(p)}, and 6.6 × 10⁻³⁴ / ${below(p)} = ${num(wave)} m.` },
        wrong: [
          { value: p / H / 10 ** SCALE(p / H), why: "The division is upside down. More momentum has to give a shorter wave.", mistake: "upside-down", work: [`${num(p)} / (6.6 × 10⁻³⁴) = ${num(p / H)}`] },
          { value: H / m / 10 ** e, why: "The speed got left out. Momentum is mass times speed.", mistake: "one-part-only", work: [`6.6 × 10⁻³⁴ / ${below(m)} = ${num(H / m)}`] },
          { value: (H * p) / 10 ** SCALE(H * p), why: "You multiplied, but λ = h/p. The more momentum, the shorter the wave.", mistake: "upside-down", work: [`6.6 × 10⁻³⁴ × ${num(p)} = ${num(H * p)}`] },
          { value: p / 10 ** SCALE(p), why: "Those are the digits of the momentum. The wavelength is h divided by that.", mistake: "stopped-early", work: [`${num(m)} × ${num(v)} = ${num(p)}`] },
        ],
        typed: { unit: `× 10${raised(e)} m`, hint: "Find the momentum first, mass times speed. Then divide h by it." },
        solution: [`The momentum is p = m v = ${num(m)} × ${num(v)} = ${num(p)} kg·m/s.`, `The wavelength is λ = h/p = 6.6 × 10⁻³⁴ / ${below(p)} = ${num(wave)} m.`],
        sense,
        proof: () => solve((x) => x * 10 ** e * m * v - H, 0, 100),
      };
    }
    const [thing, room, words] = r.pick([["an electron", 1e-10, "an atom"], ["an electron", 2e-10, "an atom"], ["an electron", 5e-9, "a tiny crystal"], ["an electron", 2e-8, "a wire on a chip"], ["a proton", 5e-15, "an atomic nucleus"], ["a proton", 1e-14, "a large atomic nucleus"], ["an atom", 1e-6, "a trap made of light"], ["an atom", 5e-7, "a trap made of light"], ["a neutron", 3e-7, "a narrow slit"], ["an electron", 6e-7, "a slit"], ["an electron", 4e-10, "a small molecule"], ["an atom", 2.5e-6, "a trap made of light"]] as const);
    const e0 = SCALE(room), digits = round(room / 10 ** e0, 3), p = H / room, e = SCALE(p), value = p / 10 ** e;
    return {
      question: `You know that ${thing} is somewhere inside ${words}, ${num(digits)} × 10${raised(e0)} m wide. Roughly how uncertain does its momentum have to be, at the very least? Use Δx Δp = h, and answer in units of 10${raised(e)} kg·m/s. ${given}`,
      right: { value, why: `Δp = h/Δx = 6.6 × 10⁻³⁴ / (${num(digits)} × 10${raised(e0)}) = ${num(p)} kg·m/s.` },
      wrong: [
        { value: room / H / 10 ** SCALE(room / H), why: "The division is upside down. A tighter space has to mean a more uncertain momentum.", mistake: "upside-down", work: [`${num(digits)} × 10${raised(e0)} / (6.6 × 10⁻³⁴) = ${num(room / H)}`] },
        { value: (H * room) / 10 ** SCALE(H * room), why: "You multiplied. The product of the two uncertainties is h, so divide h by the one you know.", mistake: "upside-down", work: [`6.6 × 10⁻³⁴ × ${num(digits)} × 10${raised(e0)} = ${num(H * room)}`] },
        { value: value * 10, why: `The digits are right, but one power of ten got lost. 10⁻³⁴ divided by 10${raised(e0)} is 10${raised(-34 - e0)}.`, mistake: "lost-power", work: [`${num(p * 10)}`] },
      ],
      typed: { unit: `× 10${raised(e)}`, hint: "The product of the two uncertainties is about h, and you know one of them." },
      solution: [`The limit says Δx Δp is at least about h.`, `Here Δx is the width of the space it's in, ${num(digits)} × 10${raised(e0)} m.`, `So Δp = h/Δx = 6.6 × 10⁻³⁴ / (${num(digits)} × 10${raised(e0)}) = ${num(p)} kg·m/s.`],
      sense: "The tighter the space, the wilder the motion inside. (For typical spreads the exact limit is h/4π, about twelve times smaller. Here we only want the rough size.)",
      proof: () => solve((x) => x * 10 ** e * room - H, 0, 100),
    };
  }
  if (level === 2) {
    const kind = r.int(1, 2);
    if (kind === 1) {
      const [thing, m, place, sense] = r.pick([
        ["An electron", 9.1e-31, [1e-10, 2e-10, 3e-10, 5e-10, 5e-9, 1e-8, 5e-8], "An electron is so light that even this tiny uncertainty in momentum means a high speed. It can't sit still in there."], ["A proton", 1.7e-27, [5e-15, 1e-14, 1e-10, 2e-10, 1e-9], "A proton is about 1,800 times as heavy as an electron, so in the same space its speed is only about 1/1,800 as uncertain."],
        ["A grain of dust", 1e-9, [1e-6, 2e-6, 5e-6, 1e-5], "At this speed, it would take millions of years to move by the width of a hair. For dust the limit makes no difference you could notice."], ["A virus", 1e-18, [1e-7, 2e-7, 5e-7], "In an hour that adds up to a few hundredths of a millimeter at most. The water molecules around it knock it about much faster than that."], ["A steel pellet", 0.005, [1e-6, 1e-4, 1e-3], "That's slower than anything you could ever measure. For pellets, you can forget about the limit."],
      ] as const), dx = r.pick(place), dp = H / dx, v = dp / m, e = SCALE(v), value = v / 10 ** e;
      return {
        question: `${thing} has a mass of ${num(m)} kg, and you know its position to within ${num(dx)} m. Roughly how uncertain does its speed have to be, at the very least? Use Δx Δp = h with p = m v, and answer in units of 10${raised(e)} m/s. ${given}`,
        right: { value, why: `Δp = 6.6 × 10⁻³⁴ / ${below(dx)} = ${num(dp)}, and dividing by the mass gives ${num(v)} m/s.` },
        wrong: [
          { value: dp / 10 ** SCALE(dp), why: "Those are the digits of the uncertainty in momentum. To get the speed, divide by the mass.", mistake: "stopped-early", work: [`6.6 × 10⁻³⁴ / ${below(dx)} = ${num(dp)}`] },
          { value: (dp * m) / 10 ** SCALE(dp * m), why: "You multiplied by the mass. A heavier thing has to have a less uncertain speed, so divide.", mistake: "upside-down", work: [`${num(dp)} × ${num(m)} = ${num(dp * m)}`] },
          { value: ((H * dx) / m) / 10 ** SCALE((H * dx) / m), why: "You multiplied by the width. A tighter space has to give a larger uncertainty, so divide.", mistake: "upside-down", work: [`6.6 × 10⁻³⁴ × ${num(dx)} / ${below(m)} = ${num((H * dx) / m)}`] },
          { value: value * 1000, why: "The digits are right, but some powers of ten got lost. Work out the digits and the powers separately.", mistake: "lost-power", work: [`${num(v * 1000)} m/s`] },
        ],
        typed: { unit: `× 10${raised(e)} m/s`, hint: "Get Δp from the width first. Then use p = m v to get the speed." },
        solution: [`The uncertainty in momentum is at least about h/Δx = 6.6 × 10⁻³⁴ / ${below(dx)} = ${num(dp)} kg·m/s.`, `Momentum is mass times speed, so Δv = Δp/m.`, `That gives Δv = ${num(dp)} / ${below(m)} = ${num(v)} m/s.`],
        sense,
        proof: () => solve((x) => m * x * 10 ** e * dx - H, 0, 100),
      };
    }
    const beam = r.pick([0.005, 0.01, 0.02, 0.05, 0.1]), d = r.pick([100, 200, 250, 300, 400, 500, 800, 1000]), L = r.pick([0.2, 0.25, 0.5, 1, 1.5, 2]), value = ((beam * L) / d) * 1e6, back = r.chance(0.3);
    return {
      question: back
        ? `Electrons with a wavelength of ${num(beam)} nm pass two slits and make bright stripes ${num(value)} millionths of a meter apart on a screen ${num(L)} m away. How far apart are the slits, in nm?`
        : `Electrons with a wavelength of ${num(beam)} nm pass two slits that are ${num(d)} nm apart. The screen is ${num(L)} m behind them. How far is it from one bright stripe to the next, in millionths of a meter?`,
      right: back ? { value: d, why: `The stripes are λ L/d apart, so d = λ L / (distance between stripes) = ${num(beam)} × ${num(L)} / ${below(value * 1e-6)} = ${num(d)} nm.` } : { value, why: `The distance is λ L/d = ${num(beam)} × ${num(L)} / ${below(d)} = ${num(value * 1e-6)} m, or ${num(value)} millionths.` },
      wrong: back ? [
        { value: beam * L * value, why: "You multiplied by the distance between the stripes. Slits that are closer together make wider stripes, so that distance goes on the bottom.", mistake: "upside-down", work: [`${num(beam)} × ${num(L)} × ${num(value)} = ${num(beam * L * value)}`] },
        { value: (beam * L) / value, why: "The digits are right, but the distance between the stripes is in millionths of a meter, and it went in as if it were meters.", mistake: "lost-power", work: [`${num(beam)} × ${num(L)} / ${below(value)} = ${num((beam * L) / value)}`] },
      ] : [
        { value: ((d * L) / beam) * 1e6, why: "You swapped λ and d. Slits that are closer together have to give wider stripes, so d goes on the bottom.", mistake: "upside-down", work: [`${num(d)} × ${num(L)} / ${below(beam)} = ${num((d * L) / beam)} m`] },
        { value: value * 1e-6, why: "That's right in meters, but the question asks for millionths of a meter.", mistake: "lost-power", work: [`${num(beam)} × ${num(L)} / ${below(d)} = ${num(value * 1e-6)}`] },
        { value: value / L, why: `That's the distance on a screen 1 m away. This one is ${num(L)} m away.`, mistake: "one-part-only", work: [`${num(beam)} / ${below(d)} = ${num(beam / d)}`] },
      ],
      typed: { unit: back ? "nm" : "millionths", hint: "Neighboring stripes are an angle λ/d apart. On a screen a distance L away, that makes λ L/d." },
      solution: back
        ? [`Neighboring stripes are an angle λ/d apart, which makes λ L/d on the screen.`, `Here that's ${num(value)} millionths of a meter, or ${num(value * 1e-6)} m.`, `Solve for d: d = λ L / ${below(value * 1e-6)} = ${num(beam)} × ${num(L)} / ${below(value * 1e-6)} = ${num(d)} nm.`]
        : [`From one bright stripe to the next, one path gets longer by one wavelength compared with the other. That's an angle of λ/d.`, `λ/d = ${num(beam)} / ${below(d)} = ${num(beam / d)}. Both are in nm, so the units cancel.`, `On a screen ${num(L)} m away, that makes ${num(beam / d)} × ${num(L)} = ${num(value * 1e-6)} m, which is ${num(value)} millionths of a meter.`],
      sense: value < 100 ? "A hair is about 70 millionths of a meter thick. You'd have to magnify a pattern this fine to see it clearly." : "A hair is about 70 millionths of a meter thick, so these stripes are farther apart than that. You only get them this wide with slits this close together and a screen this far away.",
      // The place on the screen where the way from one slit is longer by exactly one wavelength.
      proof: () => {
        const extra = (x: number, gap: number) => { const near = Math.hypot(L, x - gap / 2), far = Math.hypot(L, x + gap / 2); return (2 * x * gap) / (near + far); };
        return back ? solve((gap) => extra(value * 1e-6, gap * 1e-9) - beam * 1e-9, 1, 1e5) : solve((x) => extra(x * 1e-6, d * 1e-9) - beam * 1e-9, 0, 1e5);
      },
    };
  }
  const kind = r.int(1, 3);
  if (kind === 1) {
    const beam = r.pick([0.005, 0.01, 0.02, 0.05]), d = r.pick([200, 250, 400, 500, 800, 1000]), L = r.pick([0.2, 0.5, 1, 2]), p = H / (beam * 1e-9), kick = (p * d * 1e-9) / L, e = SCALE(kick), blur = (H / kick) * 1e6, ask = r.chance(0.5);
    return {
      question: `The wall with the two holes stands on rollers. Electrons with momentum p = ${num(p)} kg·m/s go through and reach the middle of a screen ${num(L)} m away. The holes are ${num(d)} nm apart. ${ask ? `How much does the wall's kick differ between the two holes, p d/L? Answer in units of 10${raised(e)} kg·m/s.` : `To tell the holes apart, you have to know the wall's momentum to within p d/L. How uncertain does that make the wall's position, at the very least, in millionths of a meter? Use Δx Δp = h with h = 6.6 × 10⁻³⁴.`}`,
      right: ask ? { value: kick / 10 ** e, why: `The two paths differ in direction by d/L = ${num((d * 1e-9) / L)}, so the kicks differ by ${num(p)} × ${num((d * 1e-9) / L)} = ${num(kick)}.` }
        : { value: blur, why: `The kicks differ by Δp = p d/L = ${num(kick)}, and h/Δp = 6.6 × 10⁻³⁴ / ${below(kick)} = ${num(blur * 1e-6)} m.` },
      wrong: ask ? [
        { value: p / 10 ** SCALE(p), why: "Those are the digits of the electron's whole momentum. The two kicks differ only by the small part that turns the path.", mistake: "one-part-only", work: [`p = ${num(p)}`] },
        { value: (p * L) / (d * 1e-9) / 10 ** SCALE((p * L) / (d * 1e-9)), why: "The angle is upside down. A screen farther away has to mean a smaller turn.", mistake: "upside-down", work: [`${num(L)} / ${below(d * 1e-9)} = ${num(L / (d * 1e-9))}`, `${num(p)} × ${num(L / (d * 1e-9))} = ${num((p * L) / (d * 1e-9))}`] },
        { value: ((p * d) / L) / 10 ** e, why: "The nanometers went in as if they were meters.", mistake: "lost-power", work: [`${num(p)} × ${num(d)} / ${below(L)} = ${num((p * d) / L)}`] },
      ] : [
        { value: (H / p) * 1e6, why: "You used the electron's whole momentum. What you need is the much smaller difference between the two kicks.", mistake: "one-part-only", work: [`6.6 × 10⁻³⁴ / ${below(p)} = ${num(H / p)} m`] },
        { value: d / 1000, why: "That's the distance between the holes. The uncertainty comes from the wall's momentum.", mistake: "stopped-early", work: [`${num(d)} nm = ${num(d / 1000)} millionths of a meter`] },
        { value: blur / 1e6, why: "That's right in meters, but the question asks for millionths of a meter.", mistake: "lost-power", work: [`6.6 × 10⁻³⁴ / ${below(kick)} = ${num(blur * 1e-6)}`] },
      ],
      typed: { unit: ask ? `× 10${raised(e)}` : "millionths", hint: ask ? "The two paths differ in direction by a small angle, d/L. Multiply the momentum by that." : "Find the difference between the kicks first. Then the limit gives you the smallest uncertainty in the wall's position." },
      solution: [
        `From one hole the electron has to be turned a little one way, and from the other hole the other way. The two directions differ by d/L = ${num(d * 1e-9)} / ${below(L)} = ${num((d * 1e-9) / L)} radians.`,
        `So the kicks differ by p d/L = ${num(p)} × ${num((d * 1e-9) / L)} = ${num(kick)} kg·m/s.`,
        ...(ask ? [`To tell the holes apart by the kick, you'd have to know the wall's momentum better than that.`] : [`You have to know the wall's momentum to within that, so its position is uncertain by h/Δp = 6.6 × 10⁻³⁴ / ${below(kick)} = ${num(blur * 1e-6)} m.`, `That's ${num(blur)} millionths of a meter, exactly the distance from one stripe to the next: λ L/d = ${num(beam * 1e-9)} × ${num(L)} / ${below(d * 1e-9)} = ${num(blur * 1e-6)} m.`]),
      ],
      sense: ask ? `Knowing the wall's momentum that well makes its position uncertain by h divided by this, ${num(blur)} millionths of a meter. That's a whole stripe, so the pattern is gone.` : "So you only know where the holes are to within a whole stripe, and the pattern gets smeared flat. The trick fails by just enough.",
      proof: () => {
        // Turn the arrow of the momentum toward the middle of the screen from each hole, and compare the parts across.
        const up = Math.atan2(d * 0.5e-9, L), across = 2 * p * Math.sin(up);
        return ask ? across / 10 ** e : (H / across) * 1e6;
      },
    };
  }
  if (kind === 2) {
    const [name, m, v] = r.pick([["Steel pellets of 5 g", 0.005, 200], ["Golf balls of 46 g", 0.046, 50], ["Grains of sand of 1 mg", 1e-6, 10], ["Raindrops of 4 mg", 4e-6, 6], ["Grains of dust of 10⁻⁹ kg", 1e-9, 1]] as const), d = r.pick([0.01, 0.02, 0.05, 0.1]), L = r.pick([2, 5, 10]), w = r.pick([0.001, 0.002, 0.005, 0.01]), wave = H / (m * v), gap = (wave * L) / d, count = w / gap, e = SCALE(count), value = count / 10 ** e;
    return {
      question: `${name} fly at ${v} m/s through two holes that are ${num(d * 100)} cm apart. By the rules they make stripes too, λ L/d apart on a wall ${L} m away. How many of these stripes does a counter ${num(w * 1000)} mm wide cover? Answer in units of 10${raised(e)}. ${given}`,
      right: { value, why: `The wavelength is h/(m v) = ${num(wave, 4)} m, so the stripes are ${num(gap, 4)} m apart. That puts ${num(count)} of them in ${num(w)} m.` },
      wrong: [
        { value: w / wave / 10 ** SCALE(w / wave), why: "You divided by the wavelength. The stripes are λ L/d apart, not λ.", mistake: "one-part-only", work: [`${num(w)} / (${num(wave, 4)}) = ${num(w / wave)}`] },
        { value: w / ((wave * d) / L) / 10 ** SCALE(w / ((wave * d) / L)), why: "You swapped d and L. A wall farther away has wider stripes, so L goes on top.", mistake: "upside-down", work: [`λ d/L = ${num((wave * d) / L, 4)} m`, `${num(w)} / (${num((wave * d) / L, 4)}) = ${num(w / ((wave * d) / L))}`] },
        { value: gap / 10 ** SCALE(gap), why: "Those are the digits of the distance between two stripes. There's one step left: how many times does that fit into the counter?", mistake: "stopped-early", work: [`λ L/d = ${num(gap)} m`] },
      ],
      typed: { unit: `× 10${raised(e)}`, hint: "Find the wavelength, then the distance between the stripes, then how many times that fits into the counter." },
      solution: [`The wavelength is λ = h/(m v) = 6.6 × 10⁻³⁴ / (${num(m)} × ${v}) = ${num(wave, 4)} m.`, `The stripes are λ L/d = ${num(wave, 4)} × ${L} / ${below(d)} = ${num(gap, 4)} m apart.`, `The counter is ${num(w)} m wide, so it covers ${num(w)} / (${num(gap, 4)}) = ${num(count)} stripes.`],
      sense: "The counter shows the average over all of them, and that average is P₁ + P₂. That's the common sense we all grew up with.",
      proof: () => { const turnsPerMeter = (d / L) * ((m * v) / H); return (turnsPerMeter * w) / 10 ** e; },
    };
  }
  const k = r.pick([2, 3, 4, 5, 10, 20]), what = r.pick([
    ["The holes are moved", "times closer together", "d", k], ["The screen is moved", "times farther away", "L", k], ["The electrons now get", "times the momentum", "p", 1 / k], ["The wall is made", "times heavier", "M", 1],
  ] as const), [front, words, sym, factor] = what, answers = [`${k} times as uncertain as before`, "Just as uncertain as before", `Only 1/${k} as uncertain as before`], right = factor === 1 ? 1 : factor > 1 ? 0 : 2;
  const reason: Record<string, string> = { d: `The kicks differ by p d/L. With d ${k} times smaller, they're ${k} times harder to tell apart, so you have to know the momentum ${k} times better.`, L: `The kicks differ by p d/L. With L ${k} times larger, they're ${k} times harder to tell apart, so you have to know the momentum ${k} times better.`, p: `The kicks differ by p d/L. With ${k} times the momentum, they're ${k} times easier to tell apart, so you don't have to know the wall's momentum as well.`, M: "The kicks differ by p d/L, and the wall's mass isn't in there. The limit is about momentum, not speed." };
  const before = { d: 5e-7, L: 1, p: 3e-23, M: 0.001 }, after = { ...before, [sym]: sym === "d" ? before.d / k : before[sym] * k }, uncertain = (x: typeof before) => { const speeds = (x.p * x.d) / (x.L * x.M); return H / (x.M * speeds); };
  return {
    question: `You measure the kick to a wall on rollers just well enough to tell which of its two holes an electron took. That makes the wall's position uncertain by a certain amount. ${front} ${k} ${words}, and again you measure just well enough to tell the holes apart. How uncertain is the wall's position now?`,
    right: { text: answers[right], value: answers[right], why: reason[sym] },
    wrong: answers.flatMap((text, i) => (i === right ? [] : [{
      text, value: text,
      why: i === 1 ? "The difference between the two kicks, p d/L, has changed. So how well you need to know the wall's momentum has changed too." : factor === 1 ? `The two kicks differ by p d/L, whatever the wall weighs. A heavy wall moves more slowly, but what counts is the momentum.` : `That's the opposite change. First ask whether the two kicks now differ by more or by less.`,
      mistake: i === 1 ? "one-part-only" : factor === 1 ? "better-tool" : "upside-down",
    }])),
    solution: [
      "The kicks from the two holes differ by p d/L, so that's how well you have to know the wall's momentum.",
      `${sym === "M" ? "The wall's mass isn't in there, so nothing changes." : `This difference is now ${factor > 1 ? `${k} times smaller` : `${k} times larger`}.`}`,
      `The wall's position is uncertain by h divided by that, h L/(p d). So the uncertainty is ${factor === 1 ? "the same as before" : factor > 1 ? `${k} times as large` : `${k} times smaller`}.`,
      "With λ = h/p this is λ L/d, exactly the distance from one stripe to the next. The stripes change by the same factor, so whatever you do, the pattern gets smeared by one whole stripe.",
    ],
    sense: "Nobody has found a way around this, with heavy walls or light ones. If the kick shows the hole, the stripes are gone.",
    proof: () => { const ratio = uncertain(after) / uncertain(before); return answers[ratio > 1.01 ? 0 : ratio < 0.99 ? 2 : 1]; },
  };
}

/** What can be foretold, and what cannot. */
const ODDS: Record<Level, (Case | ((r: Random) => Case))[]> = {
  1: [
    (r) => {
      const [what, end, first, second] = r.pick([["electrons leave the same source", "land on a screen behind two slits", "far to the left", "a little to the right"], ["photons come from the same laser", "hit a half-silvered mirror", "goes through", "bounces back"], ["neutrons come from the same reactor at the same speed", "hit a crystal", "goes straight on", "is deflected"]] as const);
      const [one, two] = end.startsWith("land") ? [`One lands ${first} and one ${second}`, "landing place"] : [`One ${first}, and one ${second}`, "outcome"];
      return {
        question: `Two ${what} in exactly the same way and ${end}. ${one}. What do the rules say?`,
        right: [`That's normal. The same start fixes the chances, not the ${two}`, "Both had the same odds. The odds tell you how often something happens, not what happens this time."],
        wrong: [["They must have been different at the start in some way that we missed", "That would be true of stones. Here nobody has ever found a difference like that, and careful tests speak against it.", "same-start-same-end"], ["The rules failed for one of the two", "The rules never said what a single one would do, so they can't fail at that.", "same-start-same-end"]],
        solution: ["The rules give you a chance for each outcome.", "Both of them started the same way, so both had the same chances.", "Two tries with the same chances can come out differently.", "Only when you have a lot of them do the shares settle down to what the rules say."],
        sense: "If you find this strange, that's fine. The people who discovered it did too.",
        because: "The rules give a number for each outcome, and here it's neither 0 nor 1. So the rules themselves say that both outcomes must happen now and then.",
      };
    },
    (r) => {
      const share = r.pick([10, 15, 20, 25, 30]), many = r.pick([1000, 2000, 10000]), off = many < 5000 ? "A dozen or two" : "A few dozen";
      return {
        question: `At one strip of the screen, the chance for an electron to land is ${share}%. You send ${num(many)} electrons. What can you say in advance?`,
        right: [`About ${num((many * share) / 100)} will land there, but not which ones`, "With many electrons, the chances turn into nearly fixed shares."],
        wrong: [["Nothing at all, because each landing is pure chance", "You can't say much about one electron. But for this many, the share is nearly certain.", "odds-as-promise"], [`Exactly ${num((many * share) / 100)} will land there`, `Over many tries the share comes close to the chance, but it's hardly ever exact. ${off} more or less would be quite normal.`, "odds-as-promise"]],
        solution: [`For one electron, all you know is the chance, ${share}%.`, `Out of ${num(many)} electrons, about ${share}% land there, which is ${num((many * share) / 100)}.`, "The real count will be a little off, and it changes each time you try.", "Nobody can say which electrons they'll be."],
        sense: "It's like a casino. Nobody there knows the next roll of the dice, but the owner has a good idea of what the year will bring in.",
        because: "Do it twice and compare. The two counts will be close to each other, but there's no telling which electrons will land there either time.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), better = r.pick(["a much better electron gun", "a computer a million times faster", "an apparatus built a hundred times more precisely"]);
      return {
        question: `${who} wants to know in advance where the next electron will land, and orders ${better}. Will it help?`,
        right: ["No. Even with exactly the same start they land in different places", "A better tool might improve the start. But the start doesn't decide the place, only the odds, and nobody has ever been able to say more than that."],
        wrong: [["Yes, if it's good enough. With better data the place could be calculated", "That works for stones. For electrons, even a perfect start only fixes the chances.", "same-start-same-end"], ["Yes, but only for slow electrons", "Slow or fast makes no difference. The rules give chances for all of them.", "better-tool"]],
        solution: ["The best thing a better tool could give you is a start that's always exactly the same.", "But electrons that start in the same way already land in different places.", "So the spread doesn't come from a sloppy start.", "A better tool may sharpen the pattern, but it won't tell you where the next dot will be."],
        sense: "A better source does help in another way, though. It makes the dark stripes really dark.",
        because: "Take the best source there is, and the dots still come at random. If the start were the problem, better sources should have shown less chance over the years.",
      };
    },
    (r) => {
      const n = r.pick([5, 8, 10]);
      return {
        question: `The last ${n} electrons have all landed on the left half of the screen, though the pattern is the same on both sides. What about the next one?`,
        right: ["Left and right are equally likely, as always", "No electron knows where the others landed."],
        wrong: [["More likely right, so that the pattern comes out even", "Nothing keeps score. The pattern evens out because many more will follow, about half of them on each side.", "odds-as-promise"], ["More likely left, because something seems to steer them there", `A run of ${n} happens by itself now and then. If the pattern is even, nothing is steering.`, "same-start-same-end"]],
        solution: ["The chances come from the amplitudes for the ways of this one electron.", "The earlier ones have already landed, so they don't play any part.", "That makes the chances the same for every electron: half and half."],
        sense: "It's just like a fair coin, which has no memory either.",
        because: "Send the electrons a year apart, and you still get the same pattern. So no message passes from one to the next.",
      };
    },
  ],
  2: [
    (r) => {
      const [thing, why] = r.pick([["a throw of dice", "how the dice were thrown, the push of the air, the bounces on the table"], ["where a pellet lands behind the two holes", "how the shaky machine was pointing, and which edge the pellet grazed"], ["the weather a month from now", "winds and temperatures in every corner of the air"]] as const);
      return {
        question: `Nobody can predict ${thing}, and nobody can predict where an electron lands. In what way are the two different, as most physicists see it?`,
        right: ["Something decides the first in advance, but not the second", `The first is decided by ${why}. We just don't know all that well enough. For the electron, the chance seems to be part of nature itself.`],
        wrong: [["There's no difference. In both cases we know too little", "People hoped so for a long time. But it has been tested, and hidden causes that the electron carries with it don't fit.", "same-start-same-end"], ["The electron is only harder to predict, since it's so small", "Being small does make it harder to measure, but that's not the point. Even the same start gives different endings.", "only-small"]],
        solution: ["For each one, ask: if you repeated it in exactly the same way, would the same thing happen?", "For the first one, yes, as far as we know. The start and whatever happens along the way decide everything.", "For the electron, no. With the same start, it lands here one time and there the next.", "So we use chance for two reasons: because we don't know enough, or because there's nothing more to know."],
        sense: "Some physicists still look for a deeper cause. The tests only leave them strange ones, which have to act instantly over any distance.",
        because: "The more we know, the better our predictions of the first kind get. For a single electron, nearly a hundred years of better tools haven't changed a thing.",
      };
    },
    (r) => {
      const t = r.pick(["8 days", "29 years", "5 years"]), what = { "8 days": "iodine", "29 years": "strontium", "5 years": "cobalt" }[t]!;
      return {
        question: `A lump holds billions of identical atoms of a radioactive kind of ${what}. After about ${t}, half of them have broken up. One breaks up now, while its neighbor lasts for a long time. Which statement fits quantum mechanics?`,
        right: ["Both were alike and had the same chance in every hour", "It just happened to be this one. The rules give you the chance, not the moment."],
        wrong: [["The one that broke up must have been older or weaker", "Atoms don't age. One that has lasted for years has the same chance in the next hour as a fresh one.", "same-start-same-end"], ["The neighbor will break up soon, since it's due", "No atom is ever due. It has no memory of the time that has passed.", "odds-as-promise"]],
        solution: ["All atoms of one kind are alike. Nobody has ever found a mark that tells one from another.", "Each of them has the same chance of breaking up in the next hour.", `With billions of them, that gives a very exact rule for the lump: half of them in about ${t}.`, "But for a single atom, all it gives you is the odds."],
        sense: "It's the same as with the dots on the screen. The crowd follows a law, and any single one can surprise you.",
        because: "If atoms wore out, an old lump would break up faster and faster. It doesn't. Each time the same period passes, half of what's left goes, never more.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), share = r.pick([60, 70, 80, 90]);
      return {
        question: `Quantum mechanics says that an atom takes way A with a chance of ${share}% and way B with ${100 - share}%. ${who} sends one atom, and it takes way B. "So the theory is wrong," says ${who}. What do you answer?`,
        right: ["One atom can't test a share, but many atoms can", `Send a thousand, and see if about ${share}% take way A. You can only test a statement about chances with many tries.`],
        wrong: [["Right, the theory should have said way B", "It did say that way B happens now and then, and this was one of those times.", "odds-as-promise"], ["The atom wasn't prepared well. A good one takes way A", `Even perfectly prepared atoms take way B ${100 - share} times out of 100.`, "same-start-same-end"]],
        solution: [`The theory said way A ${share} times out of 100, and way B ${100 - share} times.`, "So one atom taking way B doesn't go against it. That's part of what it predicts.", "To test the theory, repeat this many times and compare the shares.", `If only 300 out of 1,000 atoms took way A, the theory would be in trouble.`],
        sense: "Tested this way, the rules have been checked harder than almost anything else in science, and they've never failed.",
        because: `If way B never happened, then the theory would be wrong, because it says ${100 - share}% and not 0.`,
      };
    },
    (r) => {
      const who = r.pick(PEOPLE);
      return {
        question: `${who} says: "If it's pure chance where an electron lands, then physics isn't an exact science anymore." What would you say to that?`,
        right: ["The single dot is chance, but the odds are fixed exactly", "You can calculate them and test them. What you can predict has changed: not each event, but the odds of every event."],
        wrong: [["That's right. If it's chance, nothing can be calculated", "You can calculate where every stripe is, and how dark it is, and it fits the measurements.", "odds-as-promise"], ["The chance will go away when the theory is finished", "The theory gives chances on purpose, and every test so far says this isn't a gap.", "better-tool"]],
        solution: ["What can you calculate? The amplitude for each place, and from it the chance.", "You can do that as exactly as you like, and the stripes turn up right where they should.", "What you can't calculate is which place the next electron will pick.", "So the science is exact, but it's about odds, and nobody gets to choose those."],
        sense: "Some numbers that come out of these rules have been checked to ten decimal places and more.",
        because: "Two labs on opposite sides of the Earth find the same pattern, even though none of their single dots can be predicted.",
      };
    },
  ],
  3: [
    (r) => {
      const [A, B] = r.some(["Anna's station", "the harbor station", "the hill station", "Boris's station", "the river station"], 2);
      return {
        question: `Two photons made together fly to two far places, ${A} and ${B}. Suppose both carry instructions from the start that fix how each will answer any question it's asked there, and nothing passes between them. Then a certain count of equal answers can never go above a fixed limit. The measured count is above it. What follows?`,
        right: ["At least one of the two assumptions must be wrong", "Either there are no such instructions, or something far away acts instantly. The limit follows from the two assumptions together, so if it's broken, they can't both be true."],
        wrong: [["The instructions exist, but they're hard to read", "The limit holds for instructions of any kind, whether you can read them or not. That's the beauty of the test.", "same-start-same-end"], ["The measurement must be wrong, since the same start has to give the same end", "It has been repeated for fifty years, in many labs and with fewer and fewer loopholes.", "same-start-same-end"]],
        solution: ["The argument goes like this: if there are instructions and nothing acts from far away, then the count stays below the limit.", "The count is above the limit.", "So those two things can't both be true, and at least one of them has to go.", "Most physicists give up the instructions. A few keep them and accept that things can act instantly over any distance."],
        sense: "John Bell worked out this limit in 1964, and the experiments won a Nobel Prize in 2022.",
        because: "Turn it around. If any instructions could break the limit, they'd have to show up in a table of all possible instructions. You can go through that table, and there aren't any.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE);
      return {
        question: `De Broglie and Bohm told the story another way: each electron takes one hole, and a wave through both holes steers it. Where it starts decides where it lands, but nobody can know that starting place well enough. ${who} asks whether an experiment with two slits can show that this story is wrong. What's right?`,
        right: ["No. It gives the same chances for every spot, so the screen can't decide", "If two stories make the same predictions, you can't tell them apart by checking the predictions."],
        wrong: [["Yes. The stripes show that no electron takes just one of the two holes", "They show that it can't take one hole and not care about the other. Here the wave makes the other hole matter.", "hole-or-other"], ["Yes. Send one electron at a time, and there's no wave to steer it", "In this story each electron has its own wave, so sending them one at a time makes no difference.", "pieces-or-crowd"]],
        solution: ["An experiment compares predictions with counts.", "This story predicts the same count at each place as the usual rules do.", "So whatever comes out, it agrees with both or with neither.", "The price you pay for the story is a different one: what happens at one place has to act instantly on a linked particle far away."],
        sense: "Most physicists don't use this story, but not because an experiment has ruled it out.",
        because: "To decide between two stories, you need a case where they predict different things. For the slits, nobody has found one.",
      };
    },
    (r) => {
      const [p, n] = r.pick([[5, 10], [5, 20], [8, 20], [10, 10], [10, 20], [15, 10], [20, 10]] as const);
      return {
        question: `At a certain spot, each electron you send has a chance of ${p}% to land. After ${n} electrons, not one has landed there. Two friends argue about it. One says the theory is wrong, and the other says the next one is now more likely to land there. Who is right?`,
        right: [`Neither. ${n} tries are too few, and the chance stays at ${p}%`, "Chance needs many tries to show itself, and it has no memory."],
        wrong: [["The first. The theory promised that some would land there", `It gave a chance, not a promise. It happens ${num(100 * (1 - p / 100) ** n, 2)} times in 100 that none of ${n} lands there.`, "odds-as-promise"], ["The second. So many misses have to be made up for", "Nothing gets made up for. The shares come out right because many more electrons follow.", "odds-as-promise"]],
        solution: [`How likely is it that none lands there? Each one misses with a chance of ${num(1 - p / 100)}, so for ${n} misses you multiply ${n} of those together and get ${num((1 - p / 100) ** n)}.`, "That happens often enough that it's no reason to doubt the theory.", `The next electron starts the same way as the others, so its chance is still ${p}%.`, "To test the theory, send thousands and compare the share."],
        sense: `Out of 10,000 electrons, about ${num(100 * p)} should land there. If it were only half that many, you'd have a good reason to doubt.`,
        because: "Each electron is a new try with the same amplitudes. The earlier ones aren't part of any of its ways, so they can't change its chance.",
      };
    },
    (r) => {
      const thing = r.pick(["a photon", "an electron", "a neutron"]), who = r.pick(PEOPLE);
      return {
        question: `${capital(thing)} is sent at a plate that lets half of them through. ${who} says: "Before it's measured, it has already gone one way. We just don't know which." But when the two ways are brought back together, all of them end up at one counter and none at the other. What does that tell you about the sentence?`,
        right: ["It fails in this simple form. Both counters would have to click", "One way alone leads to each counter half of the time. So if each one had gone one way and didn't care about the other, half of them would end up at each."],
        wrong: [["Nothing. It has gone one way, and the counters only confirm it", "Block one way, and the silent counter starts to click. So as long as both are open, both ways matter.", "hole-or-other"], ["It holds. The two halves of it meet again at the counter", "No counter ever finds half of one. What meets there is the two amplitudes.", "pieces-or-crowd"]],
        solution: ["Test the sentence with numbers. Suppose each one has gone one way and doesn't care about the other.", "Then the second plate would send it to either counter half of the time, as it does when one way is blocked.", "So both counters would click equally often.", "But one stays silent, so the sentence gives the wrong numbers. If you want to keep it, the empty way has to affect the one that was taken."],
        sense: "\"We just don't know\" is right for a coin under a cup, but it isn't right here. That's the whole riddle of quantum mechanics.",
        because: "A coin under a cup shows heads or tails no matter what you do on the other side of the table. Here it matters whether the other way is open, even though nothing was ever found on it.",
      };
    },
  ],
};

const ideas: Idea[] = [
  {
    id: "wave-sum", name: "Two waves that lag",
    spot: "Two waves meet at one place. You know their heights, or how strong each one is alone, and how far one lags behind the other.",
    teach: [
      "Two friends push a swing. If they push at the same moment, the pushes add. If one pushes forward while the other pulls back, only the difference is left. And if one of them is a quarter of a swing late, that push neither helps nor hurts much. So pushes of 3 and 2 can act like 5, like 1, or like anything in between.",
      "Waves work the same way. The heights combine first, and the lag decides how. Then you square the result to get the intensity. In step, that's 3 + 2 = 5, so 25. Half a wave apart, it's 3 − 2 = 1, so 1. A quarter of a wave apart, you get 9 + 4 = 13, as if the two waves had no effect on each other.",
      "One rule covers every case: a₁² + a₂² + 2 a₁ a₂ cos δ. The first two terms are what each wave gives alone, and the last one is how much they help or hurt each other. The cosine goes from +1 in step, through 0 at a quarter of a wave, to −1 at half a wave.",
      "If you're told how strong each wave is alone, take the root first. An intensity of 9 means a height of 3.",
    ],
    see: {
      demo: { plot: "superpose" },
      guess: "Set the first wave to size 1 and the second to 0.5. Shift the second by 0° and then by 180°, and read off how high the sum gets. The two heights will differ by a factor of 3. By what factor do the intensities differ?",
      saw: "In step the sum is 1.5 high, and at 180° it's only 0.5. The intensities go as the squares, 2.25 and 0.25, so they differ by a factor of 9. Notice too that the weaker wave never cancels the stronger one completely. For that, the two have to be equally high.",
    },
    plan: [
      "Check whether you have heights or intensities. If it's an intensity, take the root.",
      "Find the lag. A path that's one whole wave longer means 360°.",
      "Put everything into a₁² + a₂² + 2 a₁ a₂ cos δ, and keep the sign of the cosine.",
      "Compare with a₁² + a₂². Below 90° your answer must be more, and above 90° less.",
    ],
    say: {
      ask: "Two loudspeakers play the same tone. How can it be quieter at one spot with both on than with only one?",
      points: ["Two waves arrive, and it's their heights that add, not their loudness", "One path is longer, so one wave arrives later", "If it's half a wave late, one pushes while the other pulls", "What's left is the difference between the two heights"],
      model: "Two waves arrive at each spot, one from each loudspeaker. What adds up is the push of the air at every moment, not the loudness. If one path is longer by half a wavelength, one wave pushes just when the other pulls, so they cancel, or nearly so. Turn one loudspeaker off and nothing cancels the other one anymore, so it gets louder. If you step to the side, both paths change and the tone comes back.",
    },
    step: "Next, water",
    before: { lesson: "interference", what: "how two waves of any size and timing add, and where the cosine term comes from" },
    make: waveProblem,
  },
  {
    id: "two-open-holes", name: "What two open holes really do", concept: true,
    spot: "Things go through two holes or along two paths, nothing watches, and one of the ways gets closed or opened. Or somebody tries to explain the stripes with a picture.",
    teach: [
      "Imagine a crowd coming into a hall that has two doors. With only door 1 open, 40 people end up in a certain corner, and with only door 2 open it's also 40. Now open both. You'd expect 80, or maybe a few less because of the crush, but you'd never expect the corner to be empty. Everybody came in by one door or the other, and an open door doesn't send anyone away.",
      "With electrons, that corner can be empty. This isn't somebody's opinion; people have counted. So \"each one came through one door and didn't care about the other\" can't be right for electrons.",
      "Does that mean electrons aren't whole things? No, because each click is one full click at one place. There's no piece of an electron for each hole, but there is a number for each hole that we use to work out the chances, the amplitude. The two amplitudes add like arrows. Where they point the same way, the chance is four times that of one hole, and where they point in opposite directions, it's zero.",
      "Nobody can tell you what the electron \"really does\" in between. What we can calculate is what gets counted, and that comes out right every time.",
    ],
    see: {
      demo: { plot: "whichhole" },
      guess: "Set the share that the lamp catches to 0, so nobody is watching. In the middle, one hole alone gives about 0.95. At the first dark place beside it, one hole alone gives 0.78 and the other gives 1. What do you expect at these two places with both holes open? Write it down, then read it off.",
      saw: "In the middle it's 3.81, four times one hole, where pellets would give 1.90. At the dark place it's 0.01, even though either hole alone sends plenty of electrons there. The same rule gives you both numbers: add the amplitudes, then square.",
    },
    plan: [
      "Does anything show which way it went? If not, don't sort the electrons by holes.",
      "Picture one amplitude for each open way. Which way does each arrow point at this spot?",
      "If they point the same way, you get four times one hole. If they point in opposite directions, you get nothing.",
      "To see what closing a hole does, take one arrow away and square what's left.",
    ],
    say: {
      ask: "How can fewer electrons arrive at a spot when you open a second hole for them?",
      points: ["If each one took one hole and didn't care about the other, a second hole could only add electrons", "The count goes down, so that story is wrong", "Each way has an amplitude, and the two can point in opposite directions", "Then their sum is small, and so is the chance"],
      model: "If each electron took one hole and didn't care about the other, a second hole could only bring more of them. But at some spots the count goes down, so that story must be wrong. What does work is this: each way has an amplitude, which is like an arrow, and with both holes open the arrows add. At these spots they point in opposite directions, so nothing is left. Close one hole and the other arrow is on its own, so electrons arrive there again. And each one still lands whole.",
    },
    step: "Try to keep the simple story",
    before: { lesson: "interference", what: "how two waves can cancel at one place and help each other at another" },
    make: fromCases(HOLES),
  },
  {
    id: "seen-and-unseen", name: "The seen and the unseen",
    spot: "A dim lamp catches a share of the electrons at the holes. You want to know how many arrive somewhere, or how large that share is.",
    teach: [
      "Think of a class where each child paints one dot on a big sheet of paper. Some of them follow plan A, which makes smooth hills, and the rest follow plan B, which makes stripes. The finished picture is just both plans on top of each other. To find how many dots there are at one place, work out each group separately and add.",
      "A dim lamp splits the electrons in the same way. The ones that meet a photon are seen, and they behave like pellets, so a spot gets what hole 1 brings plus what hole 2 brings. The ones that don't meet a photon do what they'd do without a lamp: four times one hole in a bright stripe, nothing in a dark one.",
      "Say one hole brings 60 a minute and the lamp catches a third. In a dark stripe, the seen ones bring a third of 120, which is 40, and the unseen ones bring nothing. In a bright stripe the seen ones bring 40 again, but now the unseen ones add two thirds of 240, which is 160, so together it's 200.",
      "Turning the lamp down doesn't make every electron a little less seen. It makes the seen group smaller.",
    ],
    see: {
      demo: { plot: "whichhole" },
      guess: "At 0% the dark stripe beside the middle is empty, and at 100% you can hardly tell it was ever there. How large does the share have to be for the dark stripe to get half as many electrons as the middle: 30%, 50% or 70%? Guess, then move the slider.",
      saw: "It takes about 70%. By then the middle is down to about 2.5 and the dark stripe is up to about 1.25. The unseen ones are less than a third of the electrons, but they still make a clear pattern on top of the smooth hills. So it takes a pretty bright lamp to wipe out the stripes.",
    },
    plan: [
      "Make two groups: the share that's seen, and the rest.",
      "What would this spot get if all of them were seen? One hole plus the other.",
      "What would it get if none were seen? That's the count without a lamp.",
      "Take each group's share of its own number, then add the two.",
      "Check that your answer lies between the two extremes.",
    ],
    say: {
      ask: "If the lamp is so dim that it misses most electrons, why don't all of them make slightly paler stripes?",
      points: ["Light comes in lumps, so a dim lamp sends fewer photons, not weaker ones", "An electron either meets a photon or it doesn't", "The ones that met one behave like pellets, and the others make perfect stripes", "The film shows both groups on top of each other"],
      model: "Light comes in lumps, so a dim lamp doesn't touch every electron a little. It hits some of them at full strength and misses the others. The ones that were hit have left a trace, and they land like pellets. The ones that were missed have left no trace at all, so their stripes are as clear as ever. On the film the two groups lie on top of each other, and that looks like paler stripes, but neither group has pale stripes of its own.",
    },
    step: "Can we look more gently?",
    make: lampProblem,
  },
  {
    id: "gentle-light", name: "Too blurry or too rough",
    spot: "You use light of a certain wavelength to see which hole an electron took, and the question is about its push, its blur, or what happens to the stripes.",
    teach: [
      "Suppose you have to find a feather on a table in the dark by throwing balls at it. Tennis balls would blow it away, so you want something gentler. But imagine nature had an odd rule: the gentler the throw, the bigger the ball has to be. By the time the ball is gentle enough to leave the feather alone, it's so big that you can't tell where it hit.",
      "Light is like that. A photon pushes with p = h/λ, so a long wave pushes gently. But a flash is a blur about λ wide, so a long wave shows the place only roughly. The same λ that makes the push small makes the blur large.",
      "Say the holes are 500 nm apart. With λ = 100 nm the blur is small and you can see the hole, but the push is worth 5 stripes, so the electron could land anywhere. With λ = 2,000 nm the push is worth only a quarter of a stripe and the pattern survives, but now the blur is four times as wide as the gap between the holes.",
      "The push is always worth d/λ stripes, no matter how fast the electrons are. So just when λ gets shorter than d and you begin to see the hole, the push grows to more than a stripe.",
    ],
    see: {
      demo: { plot: "flashcount" },
      guess: "Put a detector beside each hole to catch the flashes. With short waves, each flash reaches the detector at its own hole. The longer the waves, the wider the blur, and the more flashes end up in the wrong detector. The slider sets how many. At 50% a flash tells you nothing about the hole. Where will the stripes be at full strength? And how much of them is left at 10%, when nine out of ten flashes still name the right hole?",
      saw: "At 0% you know the hole every time, and the total is a smooth hill. At 50% you've lost the hole, and the stripes are back at full strength. At 10% there's still 60% of the stripes left, more than most people guess. So you can have a little of both, but never the hole for certain and full stripes at once.",
    },
    plan: [
      "Compare the wavelength λ with the distance d between the holes.",
      "If λ is much smaller than d, you see the hole. If it's much larger, you get one blur over both.",
      "The push is h/λ, with λ in meters.",
      "To see what the push does, divide it by the electron's momentum. That gives you the angle.",
      "Compare that with the angle between two stripes. The push is worth d/λ stripes.",
    ],
    say: {
      ask: "Why not use light so soft that it doesn't disturb the electron, and see the hole anyway?",
      points: ["Weaker light only means fewer photons, not softer ones", "A softer photon has a longer wave", "A flash seen with long waves is a wide blur", "Once it's soft enough to spare the stripes, the blur covers both holes"],
      model: "Turning the lamp down doesn't make the photons softer, it just means there are fewer of them. To get softer photons I need light with a longer wavelength, because the push is h divided by the wavelength. But a flash seen with that light is a blur about as wide as the wave. By the time the push is soft enough to spare the stripes, the blur is wider than the distance between the holes, so I can't tell which hole it was anymore.",
    },
    step: "Can we look more gently?",
    before: { lesson: "diffraction", what: "why no lens can make a flash sharper than about one wavelength" },
    make: photonProblem,
  },
  {
    id: "add-or-square", name: "Add first or square first?",
    spot: "You're given amplitudes or chances for two or more ways, and you want the chance of the whole event.",
    teach: [
      "Two people carry sand to your garden, one through the front gate and one through the back. The next morning there's sand from both, and the piles add. Now two people use the same bank account, and one puts money in while the other takes it out. The next morning you only find the difference. Both of these are adding. What's different is what gets added.",
      "As long as nothing anywhere tells the ways apart, quantum mechanics works like the bank account. Each way has an amplitude, with a sign or a direction, and you add them all before you square. With 0.5 and −0.3 the sum is 0.2, so the chance is 0.04.",
      "If something does tell the ways apart, you have two events with different endings, and it works like the sand. Each ending has its own chance, 0.25 and 0.09, and they add up to 0.34. Chances are never negative, so nothing cancels.",
      "With more than two ways, sort them first. Ways with the same ending share an account, so add their amplitudes and square. After that, add up the chances of the different endings.",
    ],
    plan: [
      "Check whether you have amplitudes or chances. The amplitude is the root of the chance.",
      "Sort the ways by their endings. Which of them leave the world in exactly the same state?",
      "Within one ending, add the amplitudes with their signs, then square.",
      "Add the chances of the different endings.",
      "Check that the chance lies between 0 and 1.",
    ],
    say: {
      ask: "When do I add the chances, as with dice, and when do I add something else?",
      points: ["If something records the way, or could tell it, add the chances", "If nothing anywhere tells the ways apart, add the amplitudes first and square the sum", "Amplitudes can have opposite signs, so they can cancel", "It doesn't matter whether anybody looks"],
      model: "I ask whether the world ends up the same whichever way it went. If there's any trace that differs, even one flipped atom, these are different events, and I add their chances as I would with dice. If there's no difference at all, it's one event that can happen in two ways. Then I add the amplitudes, which can have opposite signs, and square the sum. That's how two ways that are each possible can give a chance of zero together.",
    },
    step: "The rules",
    before: { lesson: "probability", what: "what a chance is, and when the chances of different cases add" },
    make: rulesProblem,
  },
  {
    id: "any-record", name: "Could anything tell the way?", concept: true,
    spot: "A marker, a lamp, some gas or a change in the particle itself might show which way it went, and you're asked whether there are stripes.",
    teach: [
      "A burglar can get into a house through the door or the window. Nobody saw him, but if he used the window, there's a scratch on the frame. That scratch is there whether the police come today, next year or never. So the world has a record of the way he took, even if no person knows about it.",
      "For electrons, that's all that counts. Compare the whole world after way 1 with the whole world after way 2, down to the last atom. Is a magnet flipped? Did a photon fly off from a different place? Was an air molecule pushed aside? If you find any difference, these are two different endings, and different endings never cancel, so there are no stripes.",
      "If there's no difference at all, the amplitudes add and you get stripes. It doesn't matter how hard somebody stares, how large the thing is, or how bright the lamp was that missed it.",
      "An experiment with atoms in 1998 showed that it's the record that does this and not the push. Microwaves flipped a tiny switch inside the atoms with hardly any push at all, and that alone took the stripes away.",
    ],
    see: {
      demo: { widget: "slits" },
      guess: "Press Watch the holes and turn your head away. Send 500 without looking, and then look at the screen. The lamps were on, but you weren't watching. Will there be stripes?",
      saw: "There are no stripes, only a broad hill. It's the lamp at the holes that takes them away, and the lamp doesn't care whether you look. Press Stop watching and send 500 more with your eyes shut, and the stripes are there. So your looking makes no difference either way.",
    },
    plan: [
      "Write down the world after way 1, including the particle itself and everything it touched.",
      "Do the same for way 2.",
      "If there's any difference, however small, square first. No stripes.",
      "If there's no difference at all, add first. Stripes.",
      "Don't ask who looked, how large the mark is, or what happens to it later.",
    ],
    say: {
      ask: "Do electrons behave differently because a conscious person observes them?",
      points: ["No person is needed. A lamp in a locked room takes the stripes away just as well", "What matters is whether anything in the world ends up different for the two ways", "A photon, an atom or a flipped magnet is enough", "Staring in the dark changes nothing"],
      model: "No. In a locked room with the lamp on there are no stripes, even though nobody is looking. In the dark there are stripes, however hard I stare. What counts is whether the electron leaves a trace that's different for the two ways. That could be a photon that bounced off it, or a single atom that got moved. \"Observe\" is an unfortunate word for that, and \"leave a trace\" would be a better one.",
    },
    step: "The rules",
    make: fromCases(RECORDS),
  },
  {
    id: "size-of-h", name: "The limit set by h",
    spot: "Somebody wants to know position and momentum together, or you need the wavelength of a thing, or a wall gets a kick that's supposed to give away the hole.",
    teach: [
      "Take a photo of a swing. With a very short exposure you see exactly where it is, but nothing about how it moves. With a long exposure the smear shows you how it moves, but not where it is. For the swing, that's only a problem with the camera. For very small things, nature itself makes you choose.",
      "How much you have to give up is set by one number, h = 6.6 × 10⁻³⁴. The uncertainty in position times the uncertainty in momentum is at least about h. Shut an electron up in an atom, 10⁻¹⁰ m wide, and its momentum is uncertain by 6.6 × 10⁻²⁴. For something that light, that means speeds of thousands of kilometers per second.",
      "The same number sets the wavelength of things, λ = h/p. For the electron in the atom, the wave is about as long as the atom is wide. For a golf ball it's a billion billion times smaller than a proton. The rules are the same for both, but h is tiny next to everything a golf ball does.",
      "The limit also protects the rules. If you want to read the hole from the wall's kick, you have to know the wall's momentum very precisely. Then its position is uncertain by one whole stripe, so the pattern is gone. Without the limit you could have both the hole and the stripes, and the rules would contradict each other.",
    ],
    see: {
      demo: { plot: "opening" },
      guess: "You can see the same limit when a beam goes through a single narrow opening. The opening tells you where each particle is, sideways, and the width of the beam behind it tells you how large its sideways momentum can be. Set the width to 10 wavelengths, then to 5. Will the beam behind it get narrower or wider? And what happens to width times angle?",
      saw: "The first dark place moves from 5.7° out to 11.5°, twice as far. So knowing the position twice as well costs you twice the spread sideways. The product stays the same: 10 × 5.7 is 57, and 5 × 11.5 is about the same. That fixed product is the uncertainty principle at work.",
    },
    plan: [
      "Turn everything into meters, kilograms and seconds.",
      "For the wavelength of a thing, find the momentum p = m v first, then λ = h/p.",
      "For the limit, divide h by the uncertainty you know to get the other one.",
      "For a speed, divide the uncertainty in momentum by the mass.",
      "Compare with something you know: an atom is 10⁻¹⁰ m, a proton 10⁻¹⁵ m, a stripe λ L/d.",
    ],
    say: {
      ask: "If electrons make stripes, why don't tennis balls that fly through two windows?",
      points: ["The rules are the same for both", "The wavelength is h divided by the momentum, and a ball has a huge momentum", "So its stripes are closer together than anything can measure", "Every counter shows the average, and the average is plain adding"],
      model: "By the rules, they do. But the wavelength is h divided by the momentum, and a tennis ball has so much momentum that its wave is a billion billion times smaller than a proton. The stripes are just as ridiculously close together. Whatever I use to catch the balls covers an unimaginable number of bright and dark stripes at once, so it shows their average. And that average is the plain sum of the two windows, which is what I see in everyday life.",
    },
    step: "Can we cheat with a rolling wall?",
    make: limitProblem,
  },
  {
    id: "only-odds", name: "Only the odds are fixed", concept: true,
    spot: "One electron, photon or atom does this and another does that, even though both started out the same. What can you predict, and what can't you?",
    teach: [
      "Ask a baker how many rolls will be sold tomorrow, and you'll get a pretty good answer. Ask whether you, personally, will buy one, and the baker can only guess. But that's just because the baker doesn't know you, while you know very well whether you like rolls. So here's the question: does an electron also know something that we don't?",
      "People have tested that. Suppose each particle carries hidden instructions from the start, and nothing far away can change them instantly. Then certain counts have an upper limit, and the measured counts go above it. So most physicists think there are no such instructions. The landing place isn't hidden from us. It just hasn't been decided yet.",
      "That doesn't make the rules vague. You can work out the amplitude for every place as exactly as you like, and its square is the chance. Send a million electrons, and the shares come out as calculated. Send one, and all you have is a chance for each place.",
      "So the same start gives the same odds, but not the same ending. That's also why a single dot can't prove or disprove the theory. It takes many of them.",
    ],
    see: {
      demo: { widget: "slits" },
      guess: "Before each press of Send one, write down whether the electron will land left or right of the middle. Do this ten times. How often will you be right? Then make another guess: what will the screen look like after pressing Send 500 twice?",
      saw: "For single electrons you were probably right about half the time, as with a coin, and practice doesn't help. For the thousand, you could be sure there would be stripes, and you could say where they'd be and where almost nothing would land. Each dot is chance, but the pattern is a law.",
    },
    plan: [
      "Is the question about one event or about many?",
      "For one, you can only give the chance. The same start can end differently.",
      "For many, the shares come close to the chances, but they're hardly ever exact.",
      "Don't look for a hidden difference, and don't expect anything to be made up for later.",
    ],
    say: {
      ask: "Isn't quantum chance just like a die: if we knew everything about the throw, we could calculate it?",
      points: ["How a die lands follows from how it's thrown, and we just don't know that well enough", "Electrons that start in exactly the same way still end differently", "Hidden instructions would keep certain counts below a limit, and the measurements go above it", "What is fixed is the odds, and those are fixed very exactly"],
      model: "For a die, yes. How it lands follows from the throw, and we just don't know the throw well enough. People hoped it would be the same for electrons. But if particles carried hidden instructions from the start, and nothing far away could change them instantly, certain counts would have to stay below a limit. When people measured them, they went above it. So as far as we know, nothing decides the landing place in advance. Only the odds are fixed, and those are fixed very exactly.",
    },
    step: "What we do not know",
    before: { lesson: "probability", what: "what a chance says about one try, and what it says about many" },
    make: fromCases(ODDS),
  },
];

export const coach: LessonCoach = {
  lesson: "quantum-behavior",
  mistakes,
  ideas,
  questions: {
    // Waves of heights 3 and 2, one lags by 60°. Intensity?
    "1ldm1hg": {
      idea: "wave-sum", level: 2,
      typed: [
        { value: 13, why: "You added the two intensities, which is right for pellets. Waves also have the term 2 a₁ a₂ cos δ.", mistake: "add-chances", work: ["3² + 2² = 13"] },
        { value: 25, why: "That's for two waves in step. The lag of 60° got left out.", mistake: "one-part-only", work: ["(3 + 2)² = 25"] },
        { value: 16, why: "The 2 in front of the last term got left out.", mistake: "one-part-only", work: ["9 + 4 + 3 × 2 × 0.5 = 16"] },
        { value: 7, why: "The last term got the wrong sign. The cosine of 60° is positive, so the waves help each other.", mistake: "lost-sign", work: ["13 − 6 = 7"] },
        { value: 4.36, why: "That's the height of the two waves together. The intensity is its square.", mistake: "stopped-early", work: ["√19 = 4.36"] },
      ],
      solution: ["The rule for two waves is a₁² + a₂² + 2 a₁ a₂ cos δ.", "The squares give 3² + 2² = 9 + 4 = 13. That's what the two waves bring on their own.", "The last term is 2 × 3 × 2 × cos 60° = 12 × 0.5 = 6. It's positive, because at 60° the second wave still helps the first.", "Together that's 13 + 6 = 19."],
      sense: "It lies between 1, for half a wave apart, and 25, for in step. And it's above 13, as it has to be when the lag is less than 90°.",
    },
    // Close hole 2, and some dark places get brighter. What does that tell you?
    isz8ds: {
      idea: "two-open-holes", level: 2, options: [{ mistake: "pieces-or-crowd", work: ["Hole 2 is closed, so there's nobody to push the others aside."] }, null, { mistake: "pieces-or-crowd", work: ["It needs both holes, so it must go through both."] }],
      solution: ["Suppose each electron took one hole and didn't care about the other.", "Then a dark place would get the electrons from hole 1 plus the ones from hole 2, and closing hole 2 could only make it darker.", "But it gets brighter, so what we supposed must be wrong.", "What works is an amplitude for each way. At the dark place the two point in opposite directions, and once a hole is closed, nothing cancels the other one."],
      sense: "What's nice about this argument is that it only uses counts. You don't need any picture of what an electron looks like.",
    },
    // Dark spot, 40 a minute with one hole open, a quarter are caught.
    "1yz2mbu": {
      idea: "seen-and-unseen", level: 1,
      typed: [
        { value: 80, why: "That would be right if the lamp caught every electron. Three quarters get by unseen, and they still avoid this spot.", mistake: "all-or-nothing", work: ["40 + 40 = 80"] },
        { value: 10, why: "You counted one hole. The seen electrons come through either hole, so both count.", mistake: "one-part-only", work: ["0.25 × 40 = 10"] },
        { value: 60, why: "You gave the 80 to the unseen three quarters, but those are the ones that make the dark stripe.", mistake: "upside-down", work: ["0.75 × 80 = 60"] },
        { value: 0, why: "The unseen ones do still avoid the spot, but the quarter that was seen doesn't.", mistake: "all-or-nothing", work: ["The lamp is only dim, so nothing changes."] },
        { value: 40, why: "That's what one hole gives alone. Here both are open, and most electrons aren't seen.", mistake: "one-part-only", work: ["One hole: 40"] },
      ],
      solution: ["Make two groups: a quarter are seen, and three quarters aren't.", "The unseen ones left no trace, so they make stripes as before, and at this spot that means none.", "If all of them were seen, they'd behave like pellets: 40 + 40 = 80 a minute.", "Only a quarter are, so it's 0.25 × 80 = 20 a minute."],
      sense: "Without a lamp you'd get 0, and with a strong one 80. A lamp that catches a quarter takes you a quarter of the way.",
    },
    // Why does watching destroy the stripes?
    "181p7rd": {
      idea: "gentle-light", level: 2, options: [null, { mistake: "people-matter", work: ["Being watched makes them behave."] }, { mistake: "better-tool", work: ["With a finer lamp both should be possible."] }],
      solution: ["To see an electron at a hole, light has to bounce off it. You can't use less than one photon, and a photon pushes with h/λ.", "To push less you need a longer wave, but then the flash is a blur about λ wide.", "Once λ is larger than the distance between the holes, the blur covers both. The stripes come back, but you've lost the hole.", "So whatever shows you the hole also wipes out the stripes. It has nothing to do with people."],
      sense: "Try the extremes. With very short waves the hole is clear and the pattern is gone. With very long waves the pattern is clear and the hole is gone.",
    },
    // Two ways have amplitudes 3 and 4, in step.
    "68uzt6": {
      idea: "add-or-square", level: 1,
      typed: [
        { value: 25, why: "You squared first and then added. That's only right when something tells the ways apart.", mistake: "add-chances", work: ["3² + 4² = 9 + 16 = 25"] },
        { value: 7, why: "7 is the amplitude for both ways together. The chance goes as its square.", mistake: "stopped-early", work: ["3 + 4 = 7"] },
        { value: 5, why: "That's the long side of a right triangle with sides 3 and 4. In step, the two arrows lie along one line, so their lengths just add.", mistake: "one-part-only", work: ["√(3² + 4²) = 5"] },
        { value: 1, why: "That's for amplitudes that point in opposite directions. These are in step.", mistake: "lost-sign", work: ["(4 − 3)² = 1"] },
      ],
      solution: ["Nothing tells the two ways apart, so this is one event that can happen in two ways.", "That means the amplitudes add first. In step they point the same way: 3 + 4 = 7.", "The chance goes as the square: 7² = 49."],
      sense: "With a record of the way it would be 25. In step the two ways help each other, so it has to be more than that.",
    },
    // Each electron that passes hole 1 flips a tiny magnet, and nobody checks.
    a0b13n: {
      idea: "any-record", level: 1, options: [{ mistake: "people-matter", work: ["What nobody knows can't matter."] }, { mistake: "record-ignored", work: ["A tiny magnet is hardly there."] }, null],
      solution: ["Compare the world after the two ways. After hole 1 the first magnet is flipped, and after hole 2 the other one is.", "So there are two different endings, and you could read off the way at any time afterward.", "Different endings don't cancel, so the chances add: P = |φ₁|² + |φ₂|².", "That gives a smooth hill without stripes, whether anybody reads the magnets or not."],
      sense: "If it mattered whether somebody reads them, then reading them a year later would have to move dots on a film that was finished long ago.",
    },
    // What if someone beat the uncertainty principle?
    "12k6gfg": {
      idea: "size-of-h", level: 2, options: [{ mistake: "only-small", work: ["It's a rule for electrons, so other things aren't affected."] }, null, { mistake: "better-tool", work: ["Less uncertainty, more exact theory"] }],
      solution: ["Put the wall with the holes on rollers. The kick it gets differs for the two holes by p d/L.", "To read the hole from the kick, you have to know the wall's momentum that well. The limit then makes its position uncertain by h L/(p d) = λ L/d, one whole stripe, so the pattern is smeared out.", "If someone beat the limit, you could know both the kick and the wall's position sharply.", "Then you'd know the hole and still have the stripes. The rules say that's impossible, so the theory would fall."],
      sense: "Notice that it was the wall that had to obey the limit, not the electron. If even one thing could escape it, everything would break.",
    },
    // Two electrons leave in exactly the same way and land at different places.
    "7gfn5k": {
      idea: "only-odds", level: 1, options: [{ mistake: "same-start-same-end", work: ["Different endings must have different causes."] }, null, { mistake: "same-start-same-end", work: ["It couldn't say where the second one lands, so it's wrong."] }],
      solution: ["What do the rules give us? An amplitude for each place, and its square is the chance of landing there.", "Both electrons started the same way, so both have the same chances.", "Two tries with the same chances can still come out differently, like two tosses of a coin.", "But unlike the coin, nothing hidden decided it in advance, as far as we know. Only with many electrons do the shares come out as calculated."],
      sense: "Send a thousand and you can be sure of the stripes. Send one and all you can do is bet.",
    },
  },
};
