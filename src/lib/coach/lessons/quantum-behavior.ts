/** The coach for "Quantum behavior". See README.md in the folder above. */
import { type Case, fromCases, solve } from "../tools";
import type { Random } from "../random";
import type { Idea, LessonCoach, Level, Made, Mistake } from "../types";
import { capital, num, PEOPLE, raised, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "hole-or-other", habit: "everyday", name: "It took one hole or the other",
    thinking: "Everything you ever threw at a fence with two gaps went through one gap or the other. An electron always lands in one piece. So it must have come through one hole, even if nobody can say which.",
    why: [
      "Test it at a dark stripe. With hole 2 closed, perhaps 40 electrons a minute land there. Open hole 2 as well, and hardly any do. If each electron used one hole and noticed nothing of the other, a second open door could only bring more visitors, never fewer.",
      "The sentence is not nonsense. Put something at the holes that shows the way, and it comes out true every time. But then the stripes are gone. It is only when nothing shows the way that the sentence gives wrong numbers.",
    ],
    fix: "Say which hole it was only if something in the world shows it. Otherwise work with both ways together.",
    always: "No record of the hole, no sentence about the hole.",
  },
  {
    id: "pieces-or-crowd", habit: "picture", name: "Explained it with pieces or with a crowd",
    thinking: "The stripes look like the work of waves, and they need both holes. So it seems that each electron comes apart and spreads out like water, or that many of them push each other into place. These are honest tries, and they can be tested.",
    why: [
      "Two electrons? Send them so rarely that each has landed long before the next one starts. In one film of 1989 they were on average 150 km apart, in an apparatus as tall as a person. The stripes came all the same.",
      "Two halves? Put a counter right behind each hole. If electrons split, both would click softly together. They never do. It is always one full click in one of them. What goes both ways is the amplitude, and that is a number for working out chances, not a piece of stuff.",
    ],
    fix: "Keep two things apart: what arrives, which is always one whole electron, and what decides the chances, which is the sum of two amplitudes.",
    always: "Electrons land whole. Only amplitudes go both ways.",
  },
  {
    id: "people-matter", habit: "cause", name: "Thought it matters that somebody looks",
    thinking: "The word \"watching\" makes one think of a person, or of a mind that finds something out. So it seems that the electron must notice it, or that somebody must really look, before anything changes.",
    why: [
      "Leave the lamp on, lock the room and go home. The next day there are no stripes on the film. Now switch the lamp off and stare at the wall as hard as you can. The stripes are there. What counts is the lamp and not the eye.",
      "The light has met the electron and carries the news away, whether anybody reads it or not. One atom pushed out of place would do the same.",
    ],
    fix: "Replace \"watch\" by \"leave a trace\". Ask whether anything in the world ends up different for the two ways.",
    always: "Ask what was recorded, never who looked.",
  },
  {
    id: "better-tool", habit: "everyday", name: "Waited for a better tool",
    thinking: "Tools get better every year, and what is blurred today is sharp tomorrow. So this limit looks like a weakness of our lamps and rulers, and not like a law of nature.",
    why: [
      "Try to build the better lamp. Weaker light is fewer photons, and each of them pushes as hard as before. Gentler photons have longer waves, and a flash seen with long waves is a wide blur. As soon as the push is gentle enough to spare the stripes, the blur covers both holes.",
      "With an ordinary tool you can improve one thing and leave the other alone. Here the two are tied together by one number, h, and that number has been the same in every experiment for more than a hundred years.",
    ],
    fix: "Ask what the better tool would have to do, step by step. If it needs a short wave and a gentle push at once, it cannot exist.",
    always: "Gentler means coarser. No tool gets around that.",
  },
  {
    id: "add-chances", habit: "adding", name: "Added chances where amplitudes add",
    thinking: "Two ways lead to the same place, and each has its own chance or strength. Adding the two is right for dice, for pellets and for visitors through two doors.",
    why: [
      "Take two equal waves that arrive half a wave apart. Each alone gives 1. If the strengths added, there would be 2. But crest meets trough, and the water lies still: 0. No sum of two numbers above zero gives that.",
      "What adds are the heights, and for electrons the amplitudes. They can point against each other. The chance comes only at the end, when you square the sum.",
    ],
    fix: "As long as nothing records the way, add first and then square. Add the squares only when there is a record.",
    always: "No record: add first, then square.",
  },
  {
    id: "record-ignored", habit: "limits", name: "Did not compare the two endings",
    thinking: "Which rule holds depends on one quiet question: is anything different at the end for the two ways? It is easy to pass over. A tiny trace that nobody will read seems not to count. And the other way around, any contact at all seems to count, even one that is the same for both ways.",
    why: [
      "In 1998 atoms were sent on two ways, and microwaves turned a switch inside each atom on one of them. The push was far too weak to blur anything. Nobody read the switch. The stripes vanished.",
      "The reason is the ending. After one way the world has a turned switch in it, and after the other it does not. These are two different endings, and different endings never cancel each other. How large the switch is does not matter. But turn it on both ways alike, and the endings are the same again: the stripes are back.",
    ],
    fix: "Before you add, compare the two endings. If anything anywhere is different, square first and then add. If they are the same down to the last atom, add first.",
    always: "Compare the endings first. Different ones: square each, then add.",
  },
  {
    id: "amplitude-is-chance", habit: "names", name: "Took the amplitude for the chance",
    thinking: "Amplitude and chance belong together, and more of one means more of the other. So it is easy to read the one as if it were the other, or to let them grow in the same step.",
    why: [
      "A chance is never below zero. An amplitude can be, and it can even point in any direction, like an arrow. So they cannot be the same thing.",
      "Double an amplitude, and the chance is not twice but four times as large. That is just what happens in the middle of the screen: two equal amplitudes give four times the electrons of one hole.",
    ],
    fix: "Go from amplitude to chance by squaring, and from chance back to the size of the amplitude by taking the root.",
    always: "Chance is amplitude squared. Amplitude is the root of the chance.",
  },
  {
    id: "one-part-only", habit: "part", name: "Left out one part",
    thinking: "What you used is right as far as it goes. One more piece belongs to it, and it is easy to pass over: how far one wave lags behind, the 2 in front, the second hole, or those electrons that nobody caught.",
    why: [
      "Check the rule on the simplest case. Two waves of height 1 in step must give a height of 2 and an intensity of 4. The rule says 1 + 1 + 2 × 1 × 1 = 4. Leave out the 2 in front and you get 3. Leave out the last piece and you get 2. Leave out one hole and you get 1.",
      "Every piece has a job. The two squares are the holes by themselves. The last piece says how well the two agree, and the lag decides whether it helps or hurts.",
    ],
    fix: "Write the whole rule down before you put in numbers. Then point at each piece in the question.",
    always: "Write the full rule first, then fill every place in it.",
  },
  {
    id: "lost-sign", habit: "direction", name: "Lost a minus sign",
    thinking: "The sizes are right, and one piece went in with the wrong sign. Whether the second way helps the first or works against it is told only by a small minus or by the lag, and on paper a lag of 120° looks like any other number.",
    why: [
      "Follow the second wave as it falls behind. In step it helps fully. A quarter of a wave behind, it neither helps nor hurts. After that it works against the first one, and half a wave behind it does so with all its strength.",
      "So beyond 90° the last piece must be taken away. If yours is added there, the place where the waves fight would be brighter than two waves that have nothing to do with each other.",
    ],
    fix: "Before you calculate, say in words whether the two help or hurt each other. Then see whether your number is above or below the plain sum.",
    always: "More than a quarter wave behind means less than the plain sum.",
  },
  {
    id: "all-or-nothing", habit: "limits", name: "Thought the lamp spoils all or nothing",
    thinking: "With the lamp there are no stripes, and without it there are. So as soon as the lamp is on, or as long as it is only dim, it seems that all the electrons must behave in one of the two ways.",
    why: [
      "A dim lamp does not send weaker photons. It sends fewer. So some electrons meet one and others meet none. Those that met none have left no trace anywhere, and nothing about them has changed.",
      "Sort the clicks into two lists, seen and not seen. The list of the seen makes plain hills and the list of the unseen makes perfect stripes. The film shows both on top of each other.",
    ],
    fix: "Split the electrons into seen and unseen. Give each group its own rule, and add the two groups at the end.",
    always: "Two lists: the seen like pellets, the unseen like waves.",
  },
  {
    id: "same-start-same-end", habit: "everyday", name: "Same start must mean same end",
    thinking: "Throw a stone twice in exactly the same way, and it lands twice in the same place. If it does not, something was different, or the calculation was wrong. That has worked for every stone and every planet.",
    why: [
      "Watch a lump of a radioactive metal. All its atoms are alike, more alike than any two coins. One breaks up now and its neighbor in a thousand years. People have looked for a difference between them for over a century and found none.",
      "For electrons it was tested more sharply. Suppose each carried a hidden note that fixes where it lands, and nothing far away could change it. Then certain counts could not go above a certain limit. They were measured, and they do go above it.",
    ],
    fix: "Ask what the rules promise. For one electron they give the odds. For many they give the pattern.",
    always: "The same start gives the same odds, not the same landing place.",
  },
  {
    id: "only-small", habit: "limits", name: "Thought it is only about electrons",
    thinking: "You meet these rules with electrons, and nobody has ever seen a ball make stripes. So they seem to be special rules for tiny things, and ordinary things seem to have other ones.",
    why: [
      "Where would the border be? Stripes have been made with atoms, with molecules of about two thousand atoms, and lately with specks of metal. Nobody has found a size at which the rules stop.",
      "For a ball the same rules give stripes too. They are only so close together that every counter covers an unimaginable number of them and shows the average. And that is what you see every day.",
    ],
    fix: "Use the same rules for everything, and then ask how large the effect is for this thing.",
    always: "The rules hold for all things. Only the size of the effect differs.",
  },
  {
    id: "upside-down", habit: "sums", name: "Put the numbers in the wrong places",
    thinking: "You had the right numbers and the right idea, and two of them changed places: above and below the line, or this share and the other one. That happens quickly when everything is so small and strange.",
    why: [
      "Ask in words what must happen. More momentum must give a shorter wave, so p belongs below the line in λ = h/p. Holes that are closer together must give wider stripes, so d belongs below the line in λ L/d.",
      "With shares it is the same. Turn the lamp off in your mind: nobody is seen, and only the stripes may be left. If your formula gives plain hills there, the two shares have changed places.",
    ],
    fix: "Make one number huge, or zero, and ask what should happen. Then see if your formula agrees.",
    always: "Try an extreme case before you trust a formula.",
  },
  {
    id: "lost-power", habit: "units", name: "Lost a power of ten",
    thinking: "The digits are right. But nanometers, thousandths of a nanometer and grams have to become meters and kilograms before they meet h, and with so many tiny numbers one step slips away.",
    why: [
      "h is given in kilograms, meters and seconds. A wavelength of 500 nm is 500 × 10⁻⁹ m, which is 5 × 10⁻⁷ m. Leave out the 10⁻⁹, and a flash of light would push a billion times too softly.",
      "A rough picture helps. An atom is about 10⁻¹⁰ m wide, a light wave is a few thousand atoms long, and a hair is about 10⁻⁴ m thick. Compare your answer with these.",
    ],
    fix: "Turn everything into meters, kilograms and seconds first. Then do the digits and the powers of ten apart from each other.",
    always: "Meters and kilograms first. Digits and powers of ten apart.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped at another number",
    thinking: "Your number is a true one, and it belongs to this problem. But it is not the one that was asked for. It comes from the middle of the way or stands beside it, and it feels like the answer because it took some work to get there.",
    why: [
      "The rule has several steps: find the amplitudes, add them, square. After the second step you hold a number that looks finished. But it is still an amplitude, and nobody can count amplitudes on a screen.",
      "The same with counts. How many electrons were seen is one thing, and how many of them land at this spot is another.",
    ],
    fix: "Say what your last number is: a height, an amplitude, a chance, or a count. Then compare it with the question.",
    always: "Name your last number. Is it what was asked?",
  },
  {
    id: "odds-as-promise", habit: "names", name: "Took the odds for a promise",
    thinking: "A percentage sounds like a statement about what will happen. So it is read as a yes, as an exact count, or as something still owed when it has not come yet. Or one gives up: if it is only chance, nothing can be said at all.",
    why: [
      "Suppose it rains on 3 days out of 10 in April. Nobody can tell you about the 14th, and a dry week does not have to be made up for. Yet over many Aprils the share comes out right. The number speaks about many days and not about one.",
      "With electrons it is the same, only more exact. If the chance for a spot is 20%, then of 10,000 electrons about 2,000 land there, give or take a few dozen. That is a lot to know. Whether the next one does is not in it.",
    ],
    fix: "Turn the number into a sentence that begins with \"Out of a hundred tries\". It claims nothing more, and nothing less.",
    always: "Odds speak about many tries. They promise nothing for the next one.",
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
  "Ripples from two holes in a wall meet at a cork. Alone, the first would have the height", "Sound from two loudspeakers meets at a microphone. Alone, the first wave would have the height", "Radio waves from two masts meet at a receiver. Alone, the first would have the height",
  "A laser beam is split in two, and the halves meet again on a screen. Alone, the first would have the height", "Two boats send waves across a lake, and they meet at a float. Alone, the first would have the height",
] as const;

/** Two waves with a lag. */
function waveProblem(r: Random, level: Level): Made | null {
  const story = r.pick(MEET);
  if (level === 1) {
    const a = r.int(1, 9), b = r.int(1, 9), lag = r.pick([0, 0, 180, 180, 90] as Lag[]), c = LAGS[lag], value = a * a + b * b + 2 * a * b * c;
    if (a === b && lag === 180) return null;
    const sum = lag === 0 ? a + b : lag === 180 ? Math.abs(a - b) : Math.sqrt(value);
    return {
      question: `${story} ${a}, and the second one ${b}. They arrive ${lag === 0 ? "in step" : lag === 180 ? "exactly half a wave apart, crest on trough" : "a quarter of a wave apart (90°, and cos 90° = 0)"}. What is the intensity there? One wave of height 1 alone counts as 1.`,
      right: { value, why: lag === 90 ? `The last piece is 2 × ${a} × ${b} × 0 = 0. That leaves ${a}² + ${b}² = ${value}.` : `The heights ${lag ? "work against each other" : "add"}: ${lag ? `${Math.max(a, b)} − ${Math.min(a, b)}` : `${a} + ${b}`} = ${sum}, and ${sum}² = ${value}.` },
      wrong: [
        lag === 90 ? { value: (a + b) ** 2, why: "That is for two waves in step. These are a quarter of a wave apart.", mistake: "one-part-only", work: [`(${a} + ${b})² = ${(a + b) ** 2}`] }
          : { value: a * a + b * b, why: "That is simple adding of the intensities, as with pellets. With waves the heights add first.", mistake: "add-chances", work: [`${a}² + ${b}² = ${a * a + b * b}`] },
        ...(lag === 90 ? [{ value: sum, why: "That is the height of the two together. The intensity is its square.", mistake: "stopped-early", work: [`√${value} = ${num(sum)}`] }]
          : [{ value: sum, why: "That is the height of the two together. The intensity goes as its square.", mistake: "stopped-early", work: [lag ? `${Math.max(a, b)} − ${Math.min(a, b)} = ${sum}` : `${a} + ${b} = ${sum}`] }]),
        { value: lag === 180 ? (a + b) ** 2 : (a - b) ** 2, why: lag === 180 ? "That is for two waves in step. Here crest meets trough." : "You took one from the other. That is for waves that are half a wave apart.", mistake: "lost-sign", work: [lag === 180 ? `(${a} + ${b})² = ${(a + b) ** 2}` : `(${Math.max(a, b)} − ${Math.min(a, b)})² = ${(a - b) ** 2}`] },
        { value: a + b, why: "Those are the two heights added. The intensity goes as the square, and the lag matters too.", mistake: "stopped-early", work: [`${a} + ${b} = ${a + b}`] },
      ],
      typed: { unit: "", hint: "The heights combine first, according to the lag. The intensity is the square of what comes out." },
      solution: lag === 90
        ? [`The full rule is a₁² + a₂² + 2 a₁ a₂ cos δ.`, `At a quarter of a wave cos δ = 0, so the last piece drops out.`, `What is left is ${a}² + ${b}² = ${a * a} + ${b * b} = ${value}.`]
        : [`${lag ? "Crest meets trough, so the heights work against each other" : "Crest meets crest, so the heights add"}: ${lag ? `${Math.max(a, b)} − ${Math.min(a, b)}` : `${a} + ${b}`} = ${sum}.`, `The intensity goes as the square of the height: ${sum}² = ${value}.`, `The full rule gives the same: ${a * a} + ${b * b} ${c < 0 ? "−" : "+"} 2 × ${a} × ${b} = ${value}.`],
      sense: `Two waves that have nothing to do with each other would give ${a * a + b * b}. ${lag === 0 ? "In step they give more." : lag === 180 ? "Crest on trough they give less." : "At a quarter of a wave it comes out just the same."}`,
      proof: () => measured(a, b, lag),
    };
  }
  if (level === 2) {
    const kind = r.int(1, 3), a = r.int(1, 8), b = r.int(1, 8), lag = r.pick([60, 120]), c = lag === 60 ? 0.5 : -0.5, plain = a * a + b * b, piece = 2 * a * b * c, value = plain + piece, sign = c < 0 ? "−" : "+";
    if (kind === 3) {
      const wave = r.pick([6, 9, 12, 15, 18, 24, 30, 60]), far = lag === 60 ? wave / 6 : wave / 3, [thing, unit] = r.pick([["Water waves", "cm"], ["Sound waves", "cm"], ["Radio waves", "m"], ["Microwaves", "mm"]] as const), path = r.pick([20, 30, 45, 60, 75, 90]);
      return {
        question: `${thing} of wavelength ${wave} ${unit} reach a place by two ways. One way is ${path} ${unit} long, the other ${num(path + far)} ${unit}. Alone, the first wave has the height ${a} there and the second ${b}. What is the intensity? (cos 60° = 0.5, cos 120° = −0.5, cos 180° = −1)`,
        right: { value, why: `The second way is ${num(far)} ${unit} longer, 1/${lag === 60 ? 6 : 3} of a wave, so the lag is ${lag}°. Then ${a * a} + ${b * b} ${sign} ${a * b} = ${value}.` },
        wrong: [
          { value: plain, why: "That is simple adding, as with pellets. Waves have the extra piece 2 a₁ a₂ cos δ.", mistake: "add-chances", work: [`${a}² + ${b}² = ${plain}`] },
          { value: (a + b) ** 2, why: `You let them arrive in step. But one has ${num(far)} ${unit} farther to come.`, mistake: "one-part-only", work: [`(${a} + ${b})² = ${(a + b) ** 2}`] },
          { value: plain - piece, why: `The last piece got the wrong sign. The cosine of ${lag}° is ${lag === 60 ? "above" : "below"} zero.`, mistake: "lost-sign", work: [`${plain} ${c < 0 ? "+" : "−"} ${a * b} = ${plain - piece}`] },
          { value: plain + piece / 2, why: "The 2 in front of the last piece was left out.", mistake: "one-part-only", work: [`${plain} ${sign} ${a} × ${b} × 0.5 = ${num(plain + piece / 2)}`] },
        ],
        typed: { unit: "", hint: "What part of a whole wave is the extra way? A whole wave is 360°." },
        solution: [`The second way is longer by ${num(path + far)} − ${path} = ${num(far)} ${unit}.`, `That is ${num(far)}/${wave} = 1/${lag === 60 ? 6 : 3} of a wavelength. A whole wave is 360°, so the lag is ${lag}°.`, `The rule: a₁² + a₂² + 2 a₁ a₂ cos δ = ${a * a} + ${b * b} + 2 × ${a} × ${b} × ${inside(c)}.`, `${plain} ${sign} ${a * b} = ${value}.`],
        sense: `Only the difference of the two ways counts. If both were ten waves longer, nothing would change.`,
        proof: () => measured(a, b, (far / wave) * 360),
      };
    }
    const alone = kind === 2;
    return {
      question: alone
        ? `Two holes in a wall send waves to one spot. With only hole 1 open the intensity there is ${a * a}. With only hole 2 open it is ${b * b}. With both open, one wave lags the other by ${lag}°. What is the intensity then? (cos ${lag}° = ${num(c)})`
        : `${story} ${a}, and the second one ${b}. The second lags ${lag}° behind the first. What is the intensity there? (cos ${lag}° = ${num(c)})`,
      right: { value, why: `${a * a} + ${b * b} + 2 × ${a} × ${b} × ${inside(c)} = ${plain} ${sign} ${a * b} = ${value}.` },
      wrong: [
        { value: plain, why: "That is simple adding of the intensities, as with pellets. Waves have the extra piece 2 a₁ a₂ cos δ.", mistake: "add-chances", work: [`${a * a} + ${b * b} = ${plain}`] },
        ...(alone ? [{ value: a ** 4 + b ** 4 + 2 * a * a * b * b * c, why: `You used ${a * a} and ${b * b} as heights. They are intensities, so the heights are their roots, ${a} and ${b}.`, mistake: "amplitude-is-chance", work: [`${a * a}² + ${b * b}² + 2 × ${a * a} × ${b * b} × ${inside(c)} = ${num(a ** 4 + b ** 4 + 2 * a * a * b * b * c)}`] }] : []),
        { value: plain - piece, why: `The last piece got the wrong sign. The cosine of ${lag}° is ${num(c)}.`, mistake: "lost-sign", work: [`${plain} ${c < 0 ? "+" : "−"} ${a * b} = ${plain - piece}`] },
        { value: plain + piece / 2, why: "The 2 in front of the last piece was left out.", mistake: "one-part-only", work: [`${plain} ${sign} ${a} × ${b} × 0.5 = ${num(plain + piece / 2)}`] },
        { value: (a + b) ** 2, why: `That is for two waves in step. The lag of ${lag}° was left out.`, mistake: "one-part-only", work: [`(${a} + ${b})² = ${(a + b) ** 2}`] },
      ],
      typed: { unit: "", hint: alone ? "First find the two heights. The intensity is the height squared." : "a₁² + a₂² + 2 a₁ a₂ cos δ." },
      solution: [
        alone ? `The intensity is the square of the height. So the heights are √${a * a} = ${a} and √${b * b} = ${b}.` : `The rule for two waves is a₁² + a₂² + 2 a₁ a₂ cos δ.`,
        `The squares: ${a * a} + ${b * b} = ${plain}. This is what two waves would give that have nothing to do with each other.`,
        `The extra piece: 2 × ${a} × ${b} × ${inside(c)} = ${num(piece)}. ${c < 0 ? "It is below zero, because at 120° the second wave works against the first." : "It is above zero, because at 60° the second wave still helps the first."}`,
        `Together: ${plain} ${sign} ${a * b} = ${value}.`,
      ],
      sense: `In step it would be ${(a + b) ** 2}, and half a wave apart ${(a - b) ** 2}. The answer has to lie between them, and it does.`,
      proof: () => measured(a, b, lag),
    };
  }
  const kind = r.int(1, 3);
  if (kind === 1) {
    const [p, q] = r.pick([[1, 2], [1, 3], [2, 3], [3, 4], [3, 5], [2, 5], [4, 5], [1, 4], [1, 5]] as const), hole = r.pick([1, 4, 9, 10, 20, 36, 40, 100]), t = (p / q) ** 2, bright = r.chance(0.5), value = hole * (bright ? (1 + p / q) ** 2 : (1 - p / q) ** 2);
    if (Math.abs(value - round(value, 4)) > 1e-9) return null;
    const both = bright ? q + p : q - p, sum = `${both}/${q}`, square = `${both * both}/${q * q}`, op = bright ? "+" : "−", light = `${p * p}/${q * q}`;
    return {
      question: `Two equal slits, each alone gives the brightness ${hole} on the screen. Now a gray glass is put over one slit. It lets only ${light} of the light through. How bright is the ${bright ? "brightest" : "darkest"} place of the stripes, near the middle?`,
      right: { value, why: `${light} of the light means ${p}/${q} of the wave height. The heights are 1 and ${p}/${q}, and ${bright ? "together they make" : "against each other they leave"} ${sum}. The square of that is ${square}, and ${hole} × ${square} = ${num(value)}.` },
      wrong: [
        { value: hole * (bright ? (1 + t) ** 2 : (1 - t) ** 2), why: `You used ${light} as the wave height. But that is a share of the light, which goes as the square. The height falls only to ${p}/${q}.`, mistake: "amplitude-is-chance", work: [`${hole} × (1 ${op} ${light})² = ${num(hole * (bright ? (1 + t) ** 2 : (1 - t) ** 2))}`] },
        { value: hole * (1 + t), why: "You added the light of the two slits, as with pellets. The heights add first.", mistake: "add-chances", work: [`${hole} + ${light} × ${hole} = ${num(hole * (1 + t))}`] },
        { value: bright ? 4 * hole : 0, why: "That is so for two equal slits. The gray glass has changed one of them.", mistake: "one-part-only", work: [bright ? `4 × ${hole} = ${4 * hole}` : "Crest meets trough, so 0"] },
        { value: hole * (both / q), why: "You used the height of both together. The brightness goes as its square.", mistake: "stopped-early", work: [`1 ${op} ${p}/${q} = ${sum}`, `${hole} × ${sum} = ${num(hole * (both / q))}`] },
      ],
      typed: { unit: "", hint: "First turn the share of the light into a share of the wave height. How do the two go together?" },
      solution: [`Light goes as the square of the wave height. If ${light} of the light is left, the height is the root of that, ${p}/${q} of what it was.`, `At the ${bright ? "brightest place crest meets crest" : "darkest place crest meets trough"}: 1 ${op} ${p}/${q} = ${sum}.`, `The brightness goes as the square: ${sum} × ${sum} = ${square}.`, `One slit alone counts ${hole}, so it is ${hole} × ${square} = ${num(value)}.`],
      sense: bright ? `With both slits clear it would be ${4 * hole}. The glass takes away less than one might think.` : `With both slits clear it would be 0. A weaker wave cannot cancel a stronger one, so the dark places turn gray.`,
      proof: () => hole * measured(1, p / q, bright ? 0 : 180),
    };
  }
  const a = r.int(2, 9), b = r.int(1, 8);
  if (a <= b) return null;
  if (kind === 2) {
    const value = ((a + b) / (a - b)) ** 2;
    if (Math.abs(value - round(value, 4)) > 1e-9 && value > 40) return null;
    return {
      question: `With only hole 1 open, the intensity in the middle of a screen is ${a * a}. With only hole 2 open it is ${b * b}. With both open there are stripes. How many times as strong is the middle of a bright stripe as the middle of a dark one?`,
      right: { value, why: `The heights are ${a} and ${b}. Bright: (${a} + ${b})² = ${(a + b) ** 2}. Dark: (${a} − ${b})² = ${(a - b) ** 2}. That is ${num(value)} times.` },
      wrong: [
        { value: (a * a + b * b) / (a * a - b * b), why: "You added and took away the intensities. It is the heights that add, so take the roots first.", mistake: "add-chances", work: [`(${a * a} + ${b * b}) / (${a * a} − ${b * b}) = ${num((a * a + b * b) / (a * a - b * b))}`] },
        { value: (a + b) / (a - b), why: "That is the ratio of the heights. The intensities go as the squares.", mistake: "stopped-early", work: [`${a + b} / ${a - b} = ${num((a + b) / (a - b))}`] },
        { value: (a + b) ** 2, why: "That is the intensity of the bright stripe. Compare it with the dark one.", mistake: "one-part-only", work: [`(${a} + ${b})² = ${(a + b) ** 2}`] },
        { value: (a / b) ** 2, why: "That compares the two holes alone. The question compares the places where they help and where they fight.", mistake: "one-part-only", work: [`${a * a} / ${b * b} = ${num((a / b) ** 2)}`] },
      ],
      typed: { unit: "times", hint: "Take the roots to get the heights. In a bright stripe they add, in a dark one they are taken from each other." },
      solution: [`Intensity is height squared, so the heights are ${a} and ${b}.`, `Bright stripe, crest on crest: ${a} + ${b} = ${a + b}, and ${a + b}² = ${(a + b) ** 2}.`, `Dark stripe, crest on trough: ${a} − ${b} = ${a - b}, and ${a - b}² = ${(a - b) ** 2}.`, `${(a + b) ** 2} / ${(a - b) ** 2} = ${num(value)}.`],
      sense: `The average of bright and dark is ${((a + b) ** 2 + (a - b) ** 2) / 2}, just ${a * a} + ${b * b}. The waves only move the strength around.`,
      proof: () => measured(a, b, 0) / measured(a, b, 180),
    };
  }
  const lag = r.pick([60, 90, 120]), total = a * a + b * b + 2 * a * b * LAGS[lag as Lag], extra = total - a * a - b * b;
  return {
    question: `With only hole 1 open, a counter measures the intensity ${a * a}. With only hole 2 open it measures ${b * b}, and with both open ${total}. By how many degrees does one wave lag behind the other? (cos 60° = 0.5, cos 90° = 0, cos 120° = −0.5)`,
    right: { text: `${lag}°`, value: lag, why: `The extra piece is ${total} − ${a * a} − ${b * b} = ${num(extra)}. The heights are ${a} and ${b}, so cos δ = ${num(extra)} / (2 × ${a} × ${b}) = ${num(extra / (2 * a * b))}.` },
    wrong: [
      ...(lag === 90 ? [] : [{ text: `${180 - lag}°`, value: 180 - lag, why: `The total is ${extra > 0 ? "above" : "below"} the plain sum ${a * a + b * b}, so the waves ${extra > 0 ? "help" : "hurt"} each other. At ${180 - lag}° it would be the other way around.`, mistake: "lost-sign", work: [`cos δ = ${num(-extra / (2 * a * b))}`] }]),
      ...(lag === 90 ? [{ text: "60°", value: 60, why: `At 60° the total would be ${a * a + b * b + a * b}, more than the plain sum.`, mistake: "one-part-only" }, { text: "120°", value: 120, why: `At 120° the total would be ${a * a + b * b - a * b}, less than the plain sum.`, mistake: "one-part-only" }] : [{ text: "90°", value: 90, why: `At 90° there is no extra piece, and the total would be ${a * a + b * b}.`, mistake: "add-chances", work: [`${a * a} + ${b * b} = ${a * a + b * b}`] }]),
      { text: "0°, they are in step", value: 0, why: `In step the total would be (${a} + ${b})² = ${(a + b) ** 2}.`, mistake: "one-part-only" },
    ],
    solution: [`The heights are the roots: ${a} and ${b}.`, `By plain adding there would be ${a * a} + ${b * b} = ${a * a + b * b}. There are ${total}, so the extra piece is ${num(extra)}.`, `The extra piece is 2 × ${a} × ${b} × cos δ = ${2 * a * b} × cos δ.`, `So cos δ = ${num(extra)} / ${2 * a * b} = ${num(extra / (2 * a * b))}, and that belongs to ${lag}°.`],
    sense: extra > 0 ? "More than the plain sum: the lag is below 90°. It fits." : extra < 0 ? "Less than the plain sum: the lag is above 90°. It fits." : "Exactly the plain sum: the lag is 90°. It fits.",
    proof: () => { for (const x of [0, 60, 90, 120, 180]) if (Math.abs(measured(a, b, x) - total) < 1e-6) return x; return -1; },
  };
}

/** What two open holes do, and what they do not do. */
const HOLES: Record<Level, (Case | ((r: Random) => Case))[]> = {
  1: [
    (r) => {
      const what = r.pick(["electrons", "photons of light", "atoms", "neutrons"]);
      return {
        question: `A counter behind two slits clicks when one of the ${what} arrives. Now the source is turned down to a tenth. What do you hear?`,
        right: ["The clicks come ten times less often, and each one is as loud as before", "They arrive in whole lumps. There can be fewer lumps, but no smaller ones."],
        wrong: [["The clicks come just as often, and each one is ten times softer", "That is how water waves behave: smaller ripples, and any size is possible. Here each click is one whole thing.", "pieces-or-crowd"], ["At first the same, and then the clicks fade out", "Nothing fades. As long as anything arrives, it arrives whole.", "pieces-or-crowd"]],
        solution: ["What does a click mean? One whole thing has arrived.", "Turning the source down means that fewer of them set out.", "So there are fewer clicks. A tenth of a click does not exist."],
        sense: "In this way they are like pellets. It is only the pattern of many of them that is like water.",
        because: "Put two counters side by side, and they never click together with half the loudness each.",
      };
    },
    (r) => {
      const [p1, p2] = r.pick([[30, 20], [40, 10], [25, 25], [50, 15], [35, 30]] as const);
      return {
        question: `Steel pellets fly at a wall with two holes. With only hole 1 open, ${p1} a minute land in a certain tray. With only hole 2 open it is ${p2}. How many land there when both are open?`,
        right: [`${p1 + p2} a minute`, "Each pellet came through one hole or the other, so the two groups add."],
        wrong: [[`Anything from nearly 0 to more than ${p1 + p2}, depending on the place`, "That is how waves behave, and electrons. Pellets do not cancel each other.", "record-ignored"], [`${Math.max(p1, p2)} a minute, since the better hole decides`, "The other hole is open too, and its pellets do not go away.", "one-part-only"]],
        solution: ["For a steel pellet the simple story is good: one hole or the other.", `So the pellets in the tray fall into two groups. ${p1} a minute come by hole 1 and ${p2} by hole 2.`, `Together ${p1} + ${p2} = ${p1 + p2} a minute.`],
        sense: "It is like a shop with two doors. The visitors add up.",
        because: "Paint the pellets that touch hole 1 red. Then count the red ones and the plain ones in the tray. No pellet is missing and none is counted twice.",
      };
    },
    (r) => {
      const n = r.pick([10, 12, 15, 20]);
      return {
        question: `You send ${n} electrons through two slits, one at a time, and mark where each one lands. What will the ${n} marks look like?`,
        right: ["Scattered, with no clear pattern yet", "Each one lands whole at one place. The stripes show only when there are hundreds."],
        wrong: [[`Each mark is already a faint set of stripes`, "One electron makes one dot. The stripes are in the chances, and chances show only in many tries.", "pieces-or-crowd"], [`Two small heaps, one behind each slit`, "That would be so if each electron flew straight through one slit. Even now, some places are ones where hardly any will ever land.", "hole-or-other"]],
        solution: ["One electron, one dot. Where it lands, nobody can say beforehand.", "The amplitudes say where dots are likely and where they are not.", `With ${n} dots you cannot see this yet, just as ${n} rolls of a die do not show that it is fair.`, "After many hundreds the stripes stand out."],
        sense: "In the films that people have taken, one sees nothing but specks for a long while. Then the stripes grow out of them.",
        because: "If a single electron made faint stripes, the counters along the screen would all click softly at once. Only one of them clicks.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), gap = r.pick(["hour", "minute", "ten minutes"]);
      return {
        question: `${who} sends only one electron through two slits every ${gap}, so that each has landed long before the next one leaves. After very many of them, what is on the screen?`,
        right: ["Stripes, as always", "Each electron follows the same chances, whatever the others do or did."],
        wrong: [["One broad hill without stripes, because no two electrons can meet", "They do not have to meet. The stripes do not come from electrons that push each other.", "pieces-or-crowd"], ["Two narrow heaps, because a lone electron must choose a slit", "It would be so if each used one slit and noticed nothing of the other. The dark stripes show that this is wrong.", "hole-or-other"]],
        solution: ["What makes the stripes? For each electron there are two ways, and nothing records which one.", "So for each one the two amplitudes add. They cancel at some places and help at others.", "That holds for the first electron and for the last, however long the waits are.", "All the dots together show it: stripes."],
        sense: "It works with light as well. In 1909 the stripes around the shadow of a needle were photographed with a light so weak that the film took months.",
        because: "If the electrons made the pattern by pushing each other, the stripes would get weaker as the source is turned down. They do not.",
      };
    },
    (r) => {
      const [a, b] = r.pick([["a steel pellet", "a water wave"], ["a grain of sand", "a sound wave"], ["a marble", "a ripple in a pond"]] as const);
      return {
        question: `In which way is an electron like ${a}, and in which way like ${b}?`,
        right: [`It arrives whole like ${a}, and the chances for where it lands add up like the heights of ${b}`, "One picture fits the arriving, the other the arithmetic. Neither fits everything."],
        wrong: [[`It is like ${a} while it flies and turns into ${b} when it lands`, "It is rather the reverse: it lands whole. How to picture it on the way, the rules do not say.", "pieces-or-crowd"], [`It is really ${a}, and only the crowd of them behaves like ${b}`, "The stripes also come when they are sent one at a time. So it is not a matter of the crowd.", "pieces-or-crowd"]],
        solution: ["What do the counters say? One full click at one place, never half a click. That is lumps.", "What does the pattern say? Dark places where either hole alone would send some. That is heights that cancel.", "So both words are needed, each for its own part of the story."],
        sense: "People tried for years to choose one of the two pictures. Both had to give way.",
        because: "Take away the lumps, and the clicks cannot be explained. Take away the adding of amplitudes, and the dark stripes cannot.",
      };
    },
  ],
  2: [
    (r) => {
      const one = r.pick([40, 50, 60, 80, 100, 120]);
      return {
        question: `In the middle of the stripes ${4 * one} electrons a minute arrive. With only one hole open it is ${one}, whichever hole it is. You close hole 2. How many arrivals does the middle lose?`,
        right: [`${3 * one} a minute, three quarters of them`, `From ${4 * one} it drops to ${one}. Pellets would lose only half.`],
        wrong: [[`${2 * one} a minute, half of them`, `So it would be if half of the ${4 * one} had come by hole 2. Then ${2 * one} would be left. But ${one} are left.`, "hole-or-other", [`${4 * one} / 2 = ${2 * one}`]], [`${one} a minute, as many as hole 2 brings`, `With hole 1 alone there are ${one}. So the loss is everything above that.`, "hole-or-other", [`Hole 2 alone brings ${one}, so ${one} are missing.`]]],
        solution: [`Before: ${4 * one}. After: only hole 1 is open, so ${one}.`, `The loss is ${4 * one} − ${one} = ${3 * one}.`, "Two equal amplitudes in step make twice the height, and twice the height is four times the chance.", "Take one of them away, and a quarter is left."],
        sense: "In exchange there are places where closing a hole brings more. Over the whole screen the books balance.",
        because: `If each electron belonged to one hole, both holes together could bring at most ${one} + ${one} = ${2 * one}. There were twice as many.`,
      };
    },
    (r) => {
      const n = r.pick([20, 30, 40, 50, 60]);
      return {
        question: `Close to the middle of the screen, between two bright stripes, almost no electrons arrive while both holes are open. You close hole 2. What will the counter at this place show?`,
        right: [`More electrons than before, perhaps ${n} a minute`, "Now only one amplitude is left, and nothing cancels it."],
        wrong: [["Still almost none, because a closed hole cannot bring more electrons", "For pellets that is right. Here the two ways were working against each other, and one of them is gone.", "hole-or-other"], ["Exactly half of almost none", "Halving would be right if half of the electrons at this place had come by each hole.", "hole-or-other"]],
        solution: ["It is a dark stripe: the two amplitudes are equally long and point against each other. Their sum is nothing.", "Close hole 2, and one amplitude is gone.", "The other one is left alone, and its square is not nothing.", `So electrons arrive there, ${n} a minute or whatever one hole gives.`],
        sense: "No other fact shows so plainly that one cannot say: each electron took one hole and noticed nothing of the other.",
        because: "Add two arrows that cancel, and take one away. What is left is one full arrow.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE);
      return {
        question: `${who} has an idea: "The electrons push each other in the slits, and that makes the stripes." Which test would decide it best?`,
        right: ["Send the electrons one at a time, and see if the stripes stay", "If pushing makes the stripes, a lone electron cannot take part in them."],
        wrong: [["Turn the source up so that they push harder, and see if the stripes get brighter", "They would get brighter in any case, since more electrons arrive. That decides nothing.", "one-part-only"], ["Watch closely with a strong lamp how they push each other", "The lamp itself wipes out the stripes, so there would be nothing left to explain.", "one-part-only"]],
        solution: ["A good test is one in which the idea predicts something else than its rival.", "If electrons push each other, the stripes must vanish when each one is alone.", "If the two ways of one electron add, the stripes must stay.", "It has been done. They stay."],
        sense: "The electrons in one such film were on average 150 km apart, with less than 2 m to go.",
        because: "With one electron at a time, there is nothing in the apparatus that it could push or be pushed by, and so any stripes must have another cause.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE);
      return {
        question: `${who} tries to save the simple story: "Perhaps they go in at hole 1, back through hole 2 and in again. With both open there are more such tracks." What speaks against it?`,
        right: ["At some places opening the second hole takes electrons away", "More tracks can only bring more electrons. These would have to add in the middle and take away beside it, at the same time."],
        wrong: [["Nothing. More tracks would explain why the middle gets four times as many", "It would do for the middle. But the same tracks must also explain the dark stripes.", "one-part-only"], ["The holes are too small for an electron to turn around", "How would one know that? The trouble lies in the numbers, and they rule out every track.", "hole-or-other"]],
        solution: ["The story must explain two facts with the same tracks.", "Middle: with both holes open four times as many as with one. More tracks could do that.", "Dark stripe: with both holes open fewer than with one. More tracks can only add.", "So no kind of winding track does both, unless a track at hole 1 knows whether hole 2 is open."],
        sense: "There is one known way out: a wave that goes through both holes and steers the electron. Then things far away must act on it at once.",
        because: "Whatever tracks you draw through one hole alone, those tracks still exist when the other one opens. Their electrons should still arrive in the dark stripe.",
      };
    },
    (r) => {
      const [x, y] = r.pick([[100, 100], [60, 60], [80, 80]] as const);
      return {
        question: `At a certain spot ${x} electrons an hour arrive through hole 1 alone and ${y} through hole 2 alone. With both holes open, which of these counts is impossible for electrons, if nothing watches the holes?`,
        right: [`${5 * x}`, `Two equal amplitudes can at most double the height. That is four times one hole, or ${4 * x}.`],
        wrong: [["0", "If the two amplitudes point against each other, they cancel. Such places exist.", "hole-or-other"], [`${2 * x}`, "That is the plain sum. It happens where one wave is a quarter of a wave behind the other.", "one-part-only"], [`${4 * x}`, "That is just what comes when both are in step: twice the height, four times the chance.", "amplitude-is-chance"]],
        solution: [`Each hole alone gives ${x}. So the two amplitudes are equally long.`, "Pointing the same way, they add to twice the length, and the chance is 4 times as large.", "Pointing against each other, they leave nothing.", `So everything from 0 to ${4 * x} is possible, and nothing above it.`],
        sense: `On average over all places it is ${2 * x}, the same as for pellets.`,
        because: "Two arrows can never reach farther than when they lie in one line. That is the largest sum there is.",
      };
    },
  ],
  3: [
    (r) => {
      const n = r.pick([400, 800, 1000, 2000]), what = r.pick(["photon", "neutron"]);
      return {
        question: `A half-silvered plate splits a beam in two, mirrors bring the halves together at a second such plate, and behind it stand counters A and B. The ways are set so that all ${n} clicks come at A and none at B, though only one ${what} is under way at a time. Now you block one of the two ways. What does B do?`,
        right: [`It starts to click, about ${n / 4} times`, "At B the two amplitudes canceled. Take one away, and nothing cancels the other."],
        wrong: [["It stays silent, since blocking a way cannot send more there", "That would be right if each one had taken one way and noticed nothing of the other.", "hole-or-other"], [`It clicks ${n / 2} times, for the half that is not blocked`, `Half of them get past the block, that is true. But the second plate then splits them again: ${n / 4} to A and ${n / 4} to B.`, "one-part-only"]],
        solution: ["It is the double slit in another shape: two ways, two places to arrive. B is a dark stripe, A a bright one.", `With one way blocked, half of the ${n} are stopped there. ${n / 2} get through.`, "At the second plate there is now only one amplitude. It splits evenly between A and B.", `So each counter gets ${n / 4}. B clicks because something is in the way that these ${what}s never touched.`],
        sense: "This is done in many laboratories. One can even find out in this way that a thing is there without anything having hit it.",
        because: `Compare with the slits: with one hole closed, the dark place gets as many as the bright one. Here ${n / 4} and ${n / 4}.`,
      };
    },
    (r) => {
      const one = r.pick([10, 20, 30]);
      return {
        question: `Three equal slits instead of two. In the middle all three amplitudes are in step. One slit alone gives ${one} electrons a minute there. How many come with all three open, and how many if one is then closed?`,
        right: [`${9 * one}, and then ${4 * one}`, "Three times the height is nine times the chance, and twice the height is four times."],
        wrong: [[`${3 * one}, and then ${2 * one}`, "That is adding the chances, as for pellets. In step the amplitudes add first.", "add-chances", [`3 × ${one} = ${3 * one}`, `2 × ${one} = ${2 * one}`]], [`${6 * one}, and then ${4 * one}`, `The 4 for two slits is right. But three amplitudes make a height of 3, and that squared is 9.`, "amplitude-is-chance", [`2 more for each slit: 2, 4, 6`]]],
        solution: [`Call the amplitude of one slit 1. Its chance is 1 × 1, and that stands for ${one} a minute.`, `Three in step: 1 + 1 + 1 = 3, and 3² = 9. So ${9 * one} a minute.`, `Two in step: 2² = 4. So ${4 * one} a minute.`, `Closing one slit of three takes away ${5 * one} of ${9 * one}, more than half.`],
        sense: `Over the whole screen three slits let through only three times as many as one. So other places get much less than ${3 * one}.`,
        because: "Lay three equal arrows tip to tail along a line, and the row is three times as long. A square on that row has nine times the area.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), k = r.pick([3, 5, 10]);
      return {
        question: `${who} argues: "An electron that lands in the middle came by one of the holes. Let half have come by hole 1. So hole 1 brings half of the electrons there, twice as many as when it is open alone. Opening hole 2 must help the electrons at hole 1 along." What is wrong with that?`,
        right: ["The first sentence. Without a record of the way, the electrons cannot be sorted by holes", "The sorting is what leads to the strange help from the other hole. Nobody has seen it."],
        wrong: [["Nothing. The open hole really pulls more electrons through hole 1", "Then a counter at hole 1 should notice it. It finds the same number, whether hole 2 is open or not.", "hole-or-other"], ["Only the number. It should be a quarter and not a half", "Any share runs into the same trouble. It is the sharing out that fails.", "one-part-only"]],
        solution: ["Go through it step by step and ask what was measured.", "Measured: how many land in the middle with one hole open and with two.", "Not measured: which hole each of them used. When it is measured, the count in the middle drops to the plain sum, and no help is needed.", "So the argument mixes two different experiments, one with a lamp and one without."],
        sense: "It is a good exercise: whenever a sentence begins with \"it came by hole 1\", ask what showed it.",
        because: `At a dark stripe the same argument would say that the open hole 2 hinders the electrons at hole 1. The same hole cannot help and hinder, ${k} times in turn across the screen.`,
      };
    },
    (r) => {
      const [thing, size] = r.pick([["football-shaped molecules with 60 carbon atoms", "about 700"], ["molecules with about two thousand atoms", "about 25,000"]] as const);
      return {
        question: `Beams of ${thing} have been sent through gratings of fine slits. Each one weighs as much as ${size} hydrogen atoms. What is seen behind the slits, if nothing records the way?`,
        right: ["Stripes, though each molecule arrives whole, at one place", "The rules do not ask how large a thing is."],
        wrong: [["One broad hill, because something that large must take one slit", "It lands in one piece, but that is so for electrons too. Without a record the amplitudes add.", "only-small"], ["Stripes, but only because the many atoms in it go through different slits", "The molecule arrives whole and unbroken. If its parts went separate ways, it would come out in pieces.", "pieces-or-crowd"]],
        solution: ["What decides about stripes? Not the size, but whether anything records the way.", "The apparatus is pumped empty, so that nothing hits the molecules. And they are not so hot that they would glow and give their way away.", "Then for each molecule as a whole the two amplitudes add.", "The stripes are very close together, because a heavy thing has a short wavelength. But they are there."],
        sense: "With a football made of leather it would be the same in principle. Only nobody could keep the air and the light away from it, and the stripes would be far too fine.",
        because: "Such stripes were first seen in 1999 with the 60 atoms, and the distance between them fits the wavelength of the whole molecule, not of one of its atoms.",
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
        question: `${num(N)} ${thing} come through two equal holes. ${lamp} catches ${percent}% of them, at either hole alike. The rest go by unseen. How many are on the list "seen at hole 1"?`,
        right: { value, why: `${percent}% of ${num(N)} is ${num(N * f)} seen, and half of these are at hole 1.` },
        wrong: [
          { value: N * f, why: "That is how many are seen in all. Half of them are on the list for hole 2.", mistake: "stopped-early", work: [`${num(N)} × ${num(f)} = ${num(N * f)}`] },
          { value: N / 2, why: "That would be right if the lamp caught every one. But there is a third list as well: not seen.", mistake: "all-or-nothing", work: [`${num(N)} / 2 = ${num(N / 2)}`] },
          { value: (N * (1 - f)) / 2, why: `You used the ${100 - percent}% that were not seen. About those nobody can say which hole it was.`, mistake: "upside-down", work: [`${num(N)} × ${num(1 - f)} / 2 = ${num((N * (1 - f)) / 2)}`] },
        ],
        typed: { unit: thing, hint: "First: how many did the lamp catch at all?" },
        solution: [`The lamp catches ${percent}%: ${num(N)} × ${num(f)} = ${num(N * f)}.`, `The holes are equal, so each gets half of these: ${num(value)}.`, `The other ${num(N * (1 - f))} are on a third list, "not seen", without a hole beside them.`],
        sense: "It would be tempting to share out the unseen ones as well. But the stripes that they make show that this cannot be done.",
        proof: () => { let count = 0; for (let i = 0; i < N; i++) if (i % 100 < percent && Math.floor(i / 100) % 2 === 0) count++; return count; },
      };
    }
    const value = f * 2 * P, time = r.pick(["minute", "hour"]);
    return {
      question: `At a dark spot no ${thing} arrive while nothing watches the holes. With one hole open, ${P} ${time === "hour" ? "an" : "a"} ${time} arrive there, whichever hole it is. ${lamp} now catches ${percent}% of all ${thing} at the holes. How many arrive at the spot each ${time}?`,
      right: { value, why: `The ${percent}% that are seen behave like pellets, ${P} + ${P} = ${2 * P}. The others still give none here. ${num(f)} × ${2 * P} = ${num(value)}.` },
      wrong: [
        { value: 2 * P, why: `That would be right if the lamp caught all of them. ${100 - percent}% go by unseen, and they still avoid this spot.`, mistake: "all-or-nothing", work: [`${P} + ${P} = ${2 * P}`] },
        { value: 0, why: "The unseen ones still avoid the spot. But those that were seen do not.", mistake: "all-or-nothing", work: ["The lamp is only dim, so nothing changes."] },
        { value: f * P, why: "You counted one hole. The seen ones come by either hole, so both hills count.", mistake: "one-part-only", work: [`${num(f)} × ${P} = ${num(f * P)}`] },
        { value: (1 - f) * 2 * P, why: `You took the share of the unseen. They are the ones that make the dark stripe.`, mistake: "upside-down", work: [`${num(1 - f)} × ${2 * P} = ${num((1 - f) * 2 * P)}`] },
      ],
      typed: { unit: `${time === "hour" ? "an" : "a"} ${time}`, hint: "Two groups. What does each of them do at this spot?" },
      solution: [`Make two groups: ${percent}% are seen, ${100 - percent}% are not.`, `The unseen ones left no trace, so they make stripes as before. Here that means none.`, `The seen ones behave like pellets, so both holes add: ${P} + ${P} = ${2 * P} if all were seen.`, `With ${percent}% it is ${num(f)} × ${2 * P} = ${num(value)} each ${time}.`],
      sense: `With no lamp it is 0, with a strong lamp ${2 * P}. ${num(value)} lies between.`,
      proof: () => sorted(f, 2 * P, 0),
    };
  }
  if (level === 2) {
    const kind = r.int(1, 2), bright = r.chance(0.5), one = P, two = bright ? P : r.pick([10, 20, 30, 40, 50, 60, 80]), plain = one + two, free = bright ? 4 * P : r.pick([5, 10, 15, 30, 45, 70, 90, 100, 130, 160, 200]);
    if (!bright && (free > (Math.sqrt(one) + Math.sqrt(two)) ** 2 || free < (Math.sqrt(one) - Math.sqrt(two)) ** 2 || Math.abs(free - plain) < 0.2 * plain)) return null;
    const value = f * plain + (1 - f) * free, place = bright ? "in the middle of a bright stripe" : "at a certain spot";
    if (kind === 1) return {
      question: `${capital(place)} ${free} ${thing} a minute arrive while nothing watches. With only hole 1 open it is ${one}, and with only hole 2 open ${two}. ${lamp} now catches ${percent}% of them at the holes. How many a minute arrive there now?`,
      right: { value, why: `Seen: ${num(f)} × (${one} + ${two}) = ${num(f * plain)}. Unseen: ${num(1 - f)} × ${free} = ${num((1 - f) * free)}. Together ${num(value)}.` },
      wrong: [
        { value: plain, why: `So it would be if all were seen. ${100 - percent}% were not, and they still make their stripes.`, mistake: "all-or-nothing", work: [`${one} + ${two} = ${plain}`] },
        { value: free, why: `So it would be without the lamp. The ${percent}% that were seen now behave like pellets.`, mistake: "all-or-nothing", work: [`Still ${free}`] },
        { value: (1 - f) * plain + f * free, why: "The two shares have changed places. The seen ones are like pellets, the unseen ones like waves.", mistake: "upside-down", work: [`${num(1 - f)} × ${plain} + ${num(f)} × ${free} = ${num((1 - f) * plain + f * free)}`] },
        { value: (1 - f) * free, why: "Those are the unseen ones alone. The seen ones land here too.", mistake: "one-part-only", work: [`${num(1 - f)} × ${free} = ${num((1 - f) * free)}`] },
      ],
      typed: { unit: "a minute", hint: "What would the spot get if all were seen? And if none were? Mix the two in the right shares." },
      solution: [`If all were seen, they would behave like pellets: ${one} + ${two} = ${plain}.`, `If none were seen, it would be ${free}, as measured.`, `Seen are ${percent}%: ${num(f)} × ${plain} = ${num(f * plain)}. Unseen are ${100 - percent}%: ${num(1 - f)} × ${free} = ${num((1 - f) * free)}.`, `Together ${num(value)} a minute.`],
      sense: `It has to lie between ${Math.min(plain, free)} and ${Math.max(plain, free)}, and it does.`,
      proof: () => sorted(f, plain, free),
    };
    return {
      question: `Without a lamp ${free} ${thing} a minute arrive ${place}. With a very strong lamp, which catches every one of them at the holes, it is ${plain}. With a dim lamp it is ${num(value)}. What percent does the dim lamp catch?`,
      right: { value: percent, why: `The lamp has moved the count by ${num(Math.abs(value - free))} out of the ${Math.abs(plain - free)} that a strong lamp would. That is ${percent}%.` },
      wrong: [
        { value: 100 - percent, why: "That is the share that goes by unseen.", mistake: "upside-down", work: [`${num(Math.abs(plain - value))} / ${Math.abs(plain - free)} = ${num(1 - f)}`] },
        { value: (value / plain) * 100, why: "You compared the count with that of the strong lamp. But the unseen ones land here as well, so begin from the count without a lamp.", mistake: "one-part-only", work: [`${num(value)} / ${plain} = ${num(value / plain)}`] },
        { value: (Math.abs(value - free) / free) * 100, why: `You compared the change with the ${free}. Compare it with the whole change that a strong lamp makes.`, mistake: "one-part-only", work: [`${num(Math.abs(value - free))} / ${free} = ${num(Math.abs(value - free) / free)}`] },
      ].filter((w) => w.value <= 100),
      typed: { unit: "%", hint: "The strong lamp changes the count fully. How much of this change does the dim lamp make?" },
      solution: [`No lamp: ${free}. All caught: ${plain}. The whole change is ${Math.abs(plain - free)}.`, `The dim lamp has changed it from ${free} to ${num(value)}, by ${num(Math.abs(value - free))}.`, `${num(Math.abs(value - free))} / ${Math.abs(plain - free)} = ${num(f)}, so ${percent}% are caught.`],
      sense: "So you can find out how good a lamp is without ever looking at a flash, from the stripes alone.",
      proof: () => 100 * solve((x) => (plain > free ? 1 : -1) * (sorted(Math.round(x * 1000) / 1000, plain, free) - value), 0, 1),
    };
  }
  const kind = r.int(1, 2);
  if (kind === 1) {
    const [left, root] = r.pick([[25, 0.5], [36, 0.6], [49, 0.7], [64, 0.8], [81, 0.9], [16, 0.4], [9, 0.3]] as const), caught = 100 - left, dark = r.chance(0.6), s = dark ? -1 : 1, value = (caught / 100) * P + P * (1 + s * root) ** 2;
    return {
      question: `This lamp shines only on hole 1. It catches ${caught}% of the ${thing} there, and none at hole 2. Each hole alone gives ${P} a minute at a spot that is ${dark ? "perfectly dark" : "the middle of a bright stripe"} without the lamp. How many a minute arrive there now? (If ${left}% of a beam get by unseen, the amplitude for that is √${num(left / 100)} = ${num(root)} times what it was.)`,
      right: { value, why: `Seen at hole 1: ${num(caught / 100)} × ${P} = ${num((caught / 100) * P)}. Unseen: the amplitudes ${num(root)} and 1 ${dark ? "work against each other" : "add"}, ${num(1 + s * root)}² × ${P} = ${num(P * (1 + s * root) ** 2)}.` },
      wrong: [
        { value: dark ? (caught / 100) * 2 * P : (caught / 100) * 2 * P + (left / 100) * 4 * P, why: `That is the rule for a lamp that catches ${caught}% at both holes. At hole 2 nobody is caught here, and the two amplitudes of the unseen are no longer equal.`, mistake: "one-part-only", work: dark ? [`${num(caught / 100)} × ${2 * P} = ${num((caught / 100) * 2 * P)}`] : [`${num(caught / 100)} × ${2 * P} + ${num(left / 100)} × ${4 * P} = ${num((caught / 100) * 2 * P + (left / 100) * 4 * P)}`] },
        { value: (caught / 100) * P + (left / 100) * P + P, why: "You added chances for the unseen as well. Nothing records their way, so their amplitudes add first.", mistake: "add-chances", work: [`${num((caught / 100) * P)} + ${num((left / 100) * P)} + ${P} = ${2 * P}`] },
        { value: P * (1 + s * root) ** 2, why: "Those are the unseen ones. The ones seen at hole 1 land here too.", mistake: "one-part-only", work: [`${num(1 + s * root)}² × ${P} = ${num(P * (1 + s * root) ** 2)}`] },
        { value: (caught / 100) * P + P * (1 + (s * left) / 100) ** 2, why: `${left}% is a share of the electrons, so a chance. The amplitude is its root, ${num(root)}.`, mistake: "amplitude-is-chance", work: [`1 ${dark ? "−" : "+"} ${num(left / 100)} = ${num(1 + (s * left) / 100)}`, `${num((caught / 100) * P)} + ${num(1 + (s * left) / 100)}² × ${P} = ${num((caught / 100) * P + P * (1 + (s * left) / 100) ** 2)}`] },
      ],
      typed: { unit: "a minute", hint: "Two endings: seen at hole 1, or not seen. For the second there are two ways, and their amplitudes add." },
      solution: [
        `Two different endings. Seen at hole 1: that is one way only, ${num(caught / 100)} × ${P} = ${num((caught / 100) * P)} a minute.`,
        `Not seen: it came by hole 1 and slipped past the lamp, or by hole 2. Nothing tells which, so the amplitudes add.`,
        `Call the amplitude of a free hole 1. Hole 1 has ${num(root)} left, hole 2 has 1. ${dark ? "They point against each other" : "They point the same way"}: 1 ${dark ? "−" : "+"} ${num(root)} = ${num(1 + s * root)}.`,
        `Its square is ${num((1 + s * root) ** 2)}, and ${num((1 + s * root) ** 2)} × ${P} = ${num(P * (1 + s * root) ** 2)} a minute.`,
        `Different endings add: ${num((caught / 100) * P)} + ${num(P * (1 + s * root) ** 2)} = ${num(value)}.`,
      ],
      sense: `If the lamp caught all of them at hole 1, the unseen ones would surely be from hole 2. Then it would be ${P} + ${P} = ${2 * P}, like pellets. We are on the way there.`,
      // The stripes shrink with the amplitude that is left at hole 1.
      proof: () => P + P + s * 2 * P * Math.sqrt(1 - caught / 100),
    };
  }
  const value = (2 - f) / f, back = r.chance(0.4);
  if (value > 25) return null;
  const strong = 2 * P * f + 4 * P * (1 - f), weak = 2 * P * f;
  return back ? {
    question: `In the bright stripes near the middle ${num(strong)} ${thing} a minute arrive, in the dark stripes beside them ${num(weak)}. Without any lamp the dark stripes would be quite empty. What percent of the ${thing} does the lamp at the holes catch?`,
    right: { value: percent, why: `With one hole alone counted as 1, dark is 2f and bright is 2f + 4(1 − f) = 4 − 2f. Bright and dark together are 4, which here is ${num(strong + weak)}. So dark, 2f, is ${num(weak)} / ${below((strong + weak) / 4)} = ${num(2 * f)}, and f = ${num(f)}.` },
    wrong: [
      { value: (weak / strong) * 100, why: "You compared dark with bright. But in the bright stripe there are seen ones as well as unseen ones.", mistake: "one-part-only", work: [`${num(weak)} / ${below(strong)} = ${num(weak / strong)}`] },
      { value: 100 - percent, why: "That is the share that goes by unseen.", mistake: "upside-down", work: [`1 − ${num(f)} = ${num(1 - f)}`] },
      { value: (weak / (strong + weak)) * 100, why: "Dark and bright together stand for 4 units, and dark for 2f of them. You forgot the 2.", mistake: "one-part-only", work: [`${num(weak)} / ${below(strong + weak)} = ${num(weak / (strong + weak))}`] },
    ],
    typed: { unit: "%", hint: "Call one hole alone 1 and the caught share f. What is then in a dark stripe, and what in a bright one? Add them." },
    solution: [`Call what one hole alone gives 1, and the caught share f.`, `Dark stripe: only the seen ones land there, and both holes add: 2f.`, `Bright stripe: the seen ones give 2f, the unseen ones 4 × (1 − f). Together 4 − 2f.`, `Bright and dark together are 4, whatever f is. Here they are ${num(strong + weak)}, so 1 stands for ${num((strong + weak) / 4)}.`, `Then 2f = ${num(weak)} / ${below((strong + weak) / 4)} = ${num(2 * f)}, so f = ${num(f)}, which is ${percent}%.`],
    sense: "If the dark stripe were as bright as the bright one, all would have been caught. If it were empty, none.",
    proof: () => 100 * solve((x) => (2 * x) / (4 - 2 * x) - weak / strong, 0, 1),
  } : {
    question: `A lamp catches ${percent}% of the ${thing} at two equal holes. Without the lamp the dark stripes would be quite empty. How many times as many arrive in the middle of a bright stripe as in the middle of a dark one, near the center?`,
    right: { value, why: `With one hole alone counted as 1: bright is ${num(f)} × 2 + ${num(1 - f)} × 4 = ${num(4 - 2 * f)}, dark is ${num(f)} × 2 = ${num(2 * f)}. The ratio is ${num(value)}.` },
    wrong: [
      { value: (1 - f) / f, why: "You compared the unseen with the seen. But the seen ones land in the bright stripes too, and in step the unseen ones count four and not one.", mistake: "one-part-only", work: [`${num(1 - f)} / ${below(f)} = ${num((1 - f) / f)}`] },
      { value: (2 * (1 - f)) / f, why: "The seen ones land in the bright stripe as well.", mistake: "one-part-only", work: [`${num(1 - f)} × 4 = ${num(4 * (1 - f))}`, `${num(4 * (1 - f))} / ${below(2 * f)} = ${num((2 * (1 - f)) / f)}`] },
      { value: 4 - 2 * f, why: "That is what arrives in the bright stripe, counted in single holes. Compare it with the dark one.", mistake: "stopped-early", work: [`${num(2 * f)} + ${num(4 * (1 - f))} = ${num(4 - 2 * f)}`] },
      { value: f / (2 - f), why: "You divided the wrong way around. The bright one must come out larger.", mistake: "upside-down", work: [`${num(2 * f)} / ${below(4 - 2 * f)} = ${num(f / (2 - f))}`] },
    ].filter((w) => w.value > 0),
    typed: { unit: "times", hint: "Count in units of one hole alone. What do the seen ones give in each stripe, and what the unseen ones?" },
    solution: [`Call what one hole alone gives 1.`, `The seen ones, ${percent}%, give 1 + 1 = 2 everywhere near the center: ${num(f)} × 2 = ${num(2 * f)} in both kinds of stripe.`, `The unseen ones, ${100 - percent}%, give 4 in a bright stripe and 0 in a dark one: ${num(1 - f)} × 4 = ${num(4 * (1 - f))}, and nothing.`, `Bright: ${num(2 * f)} + ${num(4 * (1 - f))} = ${num(4 - 2 * f)}. Dark: ${num(2 * f)}. The ratio is ${num(value)}.`],
    sense: "If all were caught, the ratio would be 1 and the stripes gone. The fewer are caught, the larger it gets.",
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
        question: `How large is the push that one photon of wavelength ${num(n)} nm can give? Answer in units of 10${raised(power)} kg·m/s. ${given}`,
        right: { value, why: `p = h/λ = 6.6 × 10⁻³⁴ / (${num(n)} × 10⁻⁹) = ${num(p)} kg·m/s.` },
        wrong: [
          { value: value / 1e9, why: "The nanometers went in as meters. 1 nm is only 10⁻⁹ m, so the push is a billion times larger.", mistake: "lost-power", work: [`6.6 × 10⁻³⁴ / ${below(n)} = ${num(H / n)}`] },
          { value: (n * 1e-9) / H / 10 ** Math.floor(Math.log10((n * 1e-9) / H) + 1e-9), why: "The division is upside down. A longer wave must push less, so λ belongs below the line.", mistake: "upside-down", work: [`${num(n)} × 10⁻⁹ / (6.6 × 10⁻³⁴) = ${num((n * 1e-9) / H)}`] },
          { value: (H * n * 1e-9) / 10 ** Math.floor(Math.log10(H * n * 1e-9) + 1e-9), why: "You multiplied. A longer wave must push less, so divide by λ.", mistake: "upside-down", work: [`6.6 × 10⁻³⁴ × ${num(n)} × 10⁻⁹ = ${num(H * n * 1e-9)}`] },
        ],
        typed: { unit: `× 10${raised(power)}`, hint: "p = h/λ, with λ in meters." },
        solution: [`A photon carries the momentum p = h/λ. When it is caught, it hands all of it over, and that is its push.`, `In meters λ = ${num(n)} × 10⁻⁹ = ${num(n * 1e-9)} m.`, `p = 6.6 × 10⁻³⁴ / ${below(n * 1e-9)} = ${num(p)} kg·m/s.`],
        sense: `An electron at 1,000 km/s has a momentum of about 9 × 10⁻²⁵. ${p > 3e-25 ? "So such a photon can throw it far off its course." : "So such a photon pushes it aside only a little."}`,
        proof: () => solve((x) => x * 10 ** power * n * 1e-9 - H, 0, 100) ,
      };
    }
    if (kind === 2) {
      const [other, far] = r.pick(LIGHTS);
      if (far <= nm * 1.05) return null;
      const value = far / nm;
      return {
        question: `One photon of ${light} with a wavelength of ${num(nm)} nm, or one of ${other} with ${num(far)} nm: how many times harder can the first one push an electron than the second?`,
        right: { value, why: `The push goes as 1/λ, and ${num(far)}/${num(nm)} = ${num(value)}.` },
        wrong: [
          { value: 1 / value, why: "That is how the second compares with the first. The shorter wave pushes harder.", mistake: "upside-down", work: [`${num(nm)} / ${below(far)} = ${num(1 / value)}`] },
          { value: far - nm, why: "That is the difference of the wavelengths. \"How many times\" asks for the ratio.", mistake: "stopped-early", work: [`${num(far)} − ${num(nm)} = ${num(far - nm)}`] },
        ],
        typed: { unit: "times", hint: "p = h/λ. What happens to p when λ gets smaller?" },
        solution: [`The push of a photon is its momentum, p = h/λ.`, `h is the same for both. So the pushes compare as 1/λ.`, `The second wave is ${num(far)}/${num(nm)} = ${num(value)} times as long, so the first photon pushes ${num(value)} times as hard.`],
        sense: "The energy of a photon goes the same way, as 1/λ. That is why X-rays can damage living cells, while red light only warms them.",
        proof: () => H / (nm * 1e-9) / (H / (far * 1e-9)),
      };
    }
    const d = r.pick([100, 200, 300, 500, 800, 1000]), factor = r.pick([0.05, 0.1, 0.2, 5, 10, 20]), wave = d * factor, short = factor < 1;
    const yes = "The flash shows the hole, and there are no stripes", no = "The flash does not show the hole, and the stripes are back";
    return {
      question: `Two holes are ${num(d)} nm apart. A lamp with light of wavelength ${num(wave)} nm catches every electron behind them. What do you see?`,
      right: { text: short ? yes : no, value: short ? yes : no, why: short ? `The blur of a flash is about ${num(wave)} nm wide, much less than the ${num(d)} nm between the holes.` : `The blur of a flash is about ${num(wave)} nm wide. It covers both holes, and the push is too gentle to spoil the stripes.` },
      wrong: [
        { text: "The flash shows the hole, and the stripes are there as well", value: "both", why: "That is what everybody would like. But a wave short enough to show the hole pushes hard enough to wipe out the stripes.", mistake: "better-tool" },
        { text: short ? no : yes, value: short ? no : yes, why: short ? `The blur is ${num(wave)} nm, and the holes are ${num(d)} nm apart. That is easy to tell apart.` : `A flash seen with waves of ${num(wave)} nm is a blur about that wide. It covers both holes.`, mistake: "upside-down" },
        { text: "There are no stripes in any case, because the lamp is on", value: "none", why: short ? "Here it is true that there are none, but not in any case. With long waves they come back." : "A lamp spoils the stripes only if it can show the hole. This one cannot.", mistake: "all-or-nothing" },
      ].filter((w) => !(short && w.value === "none")),
      solution: [`A flash seen with light of wavelength λ is a blur about λ wide: here ${num(wave)} nm.`, `The holes are ${num(d)} nm apart. So the blur is ${short ? "much smaller than" : "much larger than"} this distance.`, short ? "You can tell the hole. Then the push h/λ is large, and the stripes are gone." : "You cannot tell the hole. Then the push h/λ is small, and the stripes stay."],
      sense: "The two always go together: hole or stripes, never both.",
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
          ? `To tell two holes apart that are ${num(d)} nm from each other, you want a flash whose blur is only 1/${k} of that distance. How large is then the push h/λ of one photon? Answer in units of 10${raised(pow)} kg·m/s. ${given}`
          : `Two holes are ${num(d)} nm apart. With what push h/λ, at the least, does a photon hit the electron if the flash is just able to show the hole? Its blur may then be as wide as the distance of the holes. Answer in units of 10${raised(power)} kg·m/s. ${given}`,
        right: { value: answer, why: `The wavelength is ${num(wave)} nm, so p = 6.6 × 10⁻³⁴ / ${below(wave * 1e-9)} = ${num(q)} kg·m/s.` },
        wrong: [
          ...(twice ? [{ value: p / 10 ** pow, why: `That is for a blur as wide as the whole distance. For 1/${k} of it the wave must be ${k} times shorter, and the push ${k} times larger.`, mistake: "one-part-only", work: [`6.6 × 10⁻³⁴ / ${below(d * 1e-9)} = ${num(p)}`] }, { value: p / k / 10 ** pow, why: "A finer flash needs a shorter wave, and that pushes harder, not more softly.", mistake: "better-tool", work: [`${num(p)} / ${k} = ${num(p / k)}`] }] : []),
          { value: answer / 1e9, why: "The nanometers went in as meters.", mistake: "lost-power", work: [`6.6 × 10⁻³⁴ / ${below(wave)} = ${num(H / wave)}`] },
          { value: (wave * 1e-9) / H / 10 ** Math.floor(Math.log10((wave * 1e-9) / H) + 1e-9), why: "The division is upside down. A finer flash must push harder.", mistake: "upside-down", work: [`${num(wave * 1e-9)} / (6.6 × 10⁻³⁴) = ${num((wave * 1e-9) / H)}`] },
        ],
        typed: { unit: `× 10${raised(twice ? pow : power)}`, hint: "How long may the wave be at most? Then p = h/λ." },
        solution: [`A flash is a blur about as wide as the wavelength. So here λ is ${twice ? `${num(d)} / ${k} = ${num(wave)} nm` : `at most ${num(d)} nm`}.`, `In meters that is ${num(wave * 1e-9)} m.`, `The push: p = h/λ = 6.6 × 10⁻³⁴ / ${below(wave * 1e-9)} = ${num(q)} kg·m/s.`],
        sense: "A smaller push is not to be had. Whoever wants a gentler photon has to take a longer wave, and then the blur covers both holes.",
        proof: () => { const w = solve((x) => x * k - (twice ? d : d * k), 0, 1e5); return solve((x) => x * 10 ** (twice ? pow : power) * w * 1e-9 - H, 0, 100); },
      };
    }
    const speed = r.pick([1, 2, 3, 5, 8, 10]), wave = r.pick([1, 10, 50, 100, 200, 400, 550, 660, 1000]), pe = 9.1e-31 * speed * 1e6, pp = H / (wave * 1e-9), value = pe / pp;
    return {
      question: `An electron flies at ${speed} million m/s. Its mass is 9.1 × 10⁻³¹ kg. It is hit by a photon with a wavelength of ${num(wave)} nm. How many times as large is the momentum of the electron as the push h/λ of the photon? ${given}`,
      right: { value, why: `Electron: 9.1 × 10⁻³¹ × ${num(speed * 1e6)} = ${num(pe)}. Photon: 6.6 × 10⁻³⁴ / ${below(wave * 1e-9)} = ${num(pp)}. The ratio is ${num(value)}.` },
      wrong: [
        { value: 1 / value, why: "That is how the photon compares with the electron. The question asks it the other way around.", mistake: "upside-down", work: [`${num(pp)} / ${below(pe)} = ${num(1 / value)}`] },
        { value: value * 1e9, why: "The nanometers went in as meters, so the photon came out a billion times too weak.", mistake: "lost-power", work: [`6.6 × 10⁻³⁴ / ${below(wave)} = ${num(H / wave)}`, `${num(pe)} / ${below(H / wave)} = ${num(value * 1e9)}`] },
        { value: value / 1e6, why: `The speed is ${speed} million m/s, not ${speed} m/s.`, mistake: "lost-power", work: [`9.1 × 10⁻³¹ × ${speed} = ${num(9.1e-31 * speed)}`, `${num(9.1e-31 * speed)} / ${below(pp)} = ${num(value / 1e6)}`] },
      ],
      typed: { unit: "times", hint: "p = m v for the electron, p = h/λ for the photon. Both in kilograms, meters and seconds." },
      solution: [`The electron: p = m v = 9.1 × 10⁻³¹ × ${num(speed * 1e6)} = ${num(pe)} kg·m/s.`, `The photon: p = h/λ = 6.6 × 10⁻³⁴ / ${below(wave * 1e-9)} = ${num(pp)} kg·m/s.`, `${num(pe)} / ${below(pp)} = ${num(value)}.`],
      sense: value > 20 ? `So the photon turns the electron by only about 1/${num(value, 2)} radian. That sounds like nothing. But neighboring stripes differ by a tiny angle as well.` : value > 3 ? `So the photon turns the electron by about 1/${num(value, 2)} radian, some ${num(Math.round(57.3 / value))}°. Between two bright stripes there is only a small part of a degree, so nothing is left of the pattern.` : "Such a photon hits the electron about as hard as a ball hits another ball. The electron flies off in quite another direction.",
      // Another way: compare the two wavelengths. Momenta compare the other way around.
      proof: () => wave * 1e-9 / (H / pe),
    };
  }
  const d = r.pick([100, 200, 250, 300, 400, 500, 600, 800, 1000]), k = r.pick([0.1, 0.2, 0.25, 0.5, 2, 2.5, 4, 5, 8, 10]), wave = round(d / k, 4), gap = r.pick([0.01, 0.02, 0.05, 0.1, 0.2]), beam = r.pick([0.005, 0.01, 0.02, 0.05]);
  if (r.chance(0.5)) {
    const shift = gap * k;
    return {
      question: `Two holes are ${num(d)} nm apart, and the bright stripes on the screen are ${num(gap)} mm from each other. A photon with a wavelength of ${num(wave)} nm hits an electron behind the holes and gives it its whole momentum sideways. By how much does the electron miss its place on the screen, in millimeters? (Two angles are of use: the stripes are λe/d apart, with λe for the wavelength of the electron, and the photon turns the path by its momentum divided by that of the electron.)`,
      right: { value: shift, why: `The turn is (h/λ)/(h/λe) = λe/λ, and one stripe is λe/d. So the electron misses by d/λ = ${num(d)}/${num(wave)} = ${num(k)} stripes, ${num(shift)} mm.` },
      wrong: [
        { value: gap / k, why: `You took λ/d. A longer wave must push less, so λ belongs below the line.`, mistake: "upside-down", work: [`${num(wave)} / ${below(d)} = ${num(1 / k)} stripes`, `${num(1 / k)} × ${num(gap)} = ${num(gap / k)} mm`] },
        { value: k, why: "That is how many stripes it misses by. The question asks for millimeters.", mistake: "stopped-early", work: [`${num(d)} / ${below(wave)} = ${num(k)}`] },
        { value: gap, why: "That is the distance of one stripe. How far the electron is pushed depends on the photon.", mistake: "one-part-only", work: [`One stripe: ${num(gap)} mm`] },
      ],
      typed: { unit: "mm", hint: "Put h/λ and h/λe into the turn. What drops out? Then compare with the angle of one stripe." },
      solution: [`Momentum is h/λ for both. So the photon turns the path by (h/λ) / (h/λe) = λe/λ. Planck's constant drops out.`, `From one stripe to the next the angle is λe/d.`, `So the push is worth (λe/λ) / (λe/d) = d/λ stripes. The electron's own wavelength drops out too.`, `Here d/λ = ${num(d)} / ${below(wave)} = ${num(k)}, and ${num(k)} × ${num(gap)} mm = ${num(shift)} mm.`],
      sense: k > 1 ? "The electron can land a whole stripe or more away from its place, so the stripes are blurred. And with such a short wave the hole can be seen. The two go together." : "The electron misses its place by only a part of a stripe, so the stripes survive. And with such a long wave the hole cannot be seen. The two go together.",
      proof: () => { const e = 0.02e-9, turn = H / (wave * 1e-9) / (H / e), far = (gap * 1e-3) / (e / (d * 1e-9)); return turn * far * 1000; },
    };
  }
  const L = r.pick([0.2, 0.5, 1, 2]), stripe = ((beam * 1e-9 * L) / (d * 1e-9)) * 1e6, value = ((beam * 1e-9) / (wave * 1e-9)) * L * 1e6;
  return {
    question: `Electrons with a wavelength of ${num(beam)} nm pass two holes that are ${num(d)} nm apart. The screen is ${num(L)} m behind them. A photon with a wavelength of ${num(wave)} nm hits one of them and gives it its whole momentum sideways. By how many millionths of a meter does this electron miss its place on the screen?`,
    right: { value, why: `The turn is the photon's momentum divided by the electron's: (h/${num(wave)}) / (h/${num(beam)}) = ${num(beam)}/${num(wave)} = ${num(beam / wave)}. Over ${num(L)} m that is ${num(value)} millionths of a meter.` },
    wrong: [
      { value: stripe, why: `That is the distance between two stripes, λ L/d for the electrons. The push of the photon has to do with its own wavelength.`, mistake: "one-part-only", work: [`${num(beam)} × ${num(L)} / ${below(d)} = ${num(stripe * 1e-6)} m, or ${num(stripe)} millionths`] },
      { value: (wave / beam) * L, why: "The momenta went in upside down. The photon has the longer wave, and so the smaller momentum.", mistake: "upside-down", work: [`${num(wave)} / ${num(beam)} = ${num(wave / beam)}`, `${num(wave / beam)} × ${num(L)} = ${num((wave / beam) * L)}`] },
      { value: (beam / wave) * L, why: `That is right in meters. A meter has a million millionths.`, mistake: "lost-power", work: [`${num(beam / wave)} × ${num(L)} = ${num((beam / wave) * L)}`] },
    ],
    typed: { unit: "millionths", hint: "The electron turns by an angle: sideways momentum divided by forward momentum. Both are h over a wavelength." },
    solution: [`Forward the electron has h/${num(beam)}, sideways it gets h/${num(wave)}, with both wavelengths in nm.`, `The angle is sideways by forward: ${num(beam)} / ${below(wave)} = ${num(beam / wave)} radians. The h drops out.`, `On the screen, ${num(L)} m away, that is ${num(beam / wave)} × ${num(L)} = ${num((beam / wave) * L)} m, or ${num(value)} millionths of a meter.`, `Compare it with the stripes. They are λ L/d = ${num(stripe)} millionths apart, so the electron misses by ${num(value / stripe)} stripes. That is just d/λ of the light.`],
    sense: k > 1 ? "Pushed by more than one stripe, such electrons fill the dark places. The light had a short wave, so it can show the hole." : "Pushed by less than one stripe, such electrons leave the pattern nearly as it was. The light had a long wave, so it cannot show the hole.",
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
const TRACES = ["knocks an atom out of its place", "flips a tiny magnet", "sets off a flash", "leaves a gas atom glowing", "turns a switch inside an atom"] as const;
const NONE = ["Nothing records which way it was", "Nothing anywhere is different for the two ways", "No trace of the way is left"] as const;

/** Add first or square first. */
function rulesProblem(r: Random, level: Level): Made | null {
  if (level === 1) {
    const small = r.chance(0.6), pick = () => (small ? r.int(1, 6) / 10 : r.int(1, 9)), a = pick(), b = pick() * (r.chance(0.4) ? -1 : 1), open = r.chance(0.6), what = r.pick(["An electron", "A photon", "An atom", "A neutron"]);
    if (a === -b || (small && Math.abs(a + b) > 0.95)) return null;
    const free = (a + b) ** 2, plain = a * a + b * b, value = open ? free : plain, trace = r.pick(TRACES);
    return {
      question: `${what} can reach a counter in two ways, with the amplitudes ${num(a)} and ${num(b)}. ${open ? r.pick(NONE) : `On the first way it ${trace}, on the second it does not`}. The chance goes as the square. ${small ? "What is the chance?" : "What number stands for the chance?"}`,
      right: { value, why: open ? `Nothing tells the ways apart, so add first: ${sumOf([a, b])} = ${num(a + b)}, and squared that is ${num(value)}.` : `The two endings are different, so square first: ${num(a * a)} + ${num(b * b)} = ${num(value)}.` },
      wrong: [
        { value: open ? plain : free, why: open ? "You squared first and then added. That is right only when something records the way." : "You added first and then squared. But the trace tells the ways apart, so these are two different endings.", mistake: open ? "add-chances" : "record-ignored", work: [open ? `${num(a)}² + ${inside(b)}² = ${num(plain)}` : `(${sumOf([a, b])})² = ${num(free)}`] },
        { value: Math.abs(a + b), why: "That is the amplitude for both ways together. The chance is its square.", mistake: "stopped-early", work: [`${sumOf([a, b])} = ${num(a + b)}`] },
        { value: (a - b) ** 2, why: `The second amplitude is ${num(b)}. You used it with the other sign.`, mistake: "lost-sign", work: [`(${sumOf([a, -b])})² = ${num((a - b) ** 2)}`] },
      ],
      typed: { unit: "", hint: open ? "Is there anything that could tell the two ways apart? If not, add before you square." : "Is the world the same after both ways? If not, square before you add." },
      solution: open
        ? [`First question: does anything tell the two ways apart? No.`, `So the amplitudes add first: ${sumOf([a, b])} = ${num(a + b)}.`, `Then square: ${inside(a + b)}² = ${num(value)}.`]
        : [`First question: does anything tell the two ways apart? Yes. After the first way the world has a trace in it, and after the second it has not.`, `Different endings never cancel, so square each one: ${num(a)}² = ${num(a * a)} and ${inside(b)}² = ${num(b * b)}.`, `Then add: ${num(a * a)} + ${num(b * b)} = ${num(value)}.`],
      sense: open ? `With a record of the way it would be ${num(plain)}. ${b < 0 ? "The two amplitudes work against each other, so it comes out smaller." : "The two amplitudes help each other, so it comes out larger."}` : `Without the trace it would be ${num(free)}. The trace takes away the ${b < 0 ? "fight" : "help"} between the two ways.`,
      proof: () => (open ? overAllTurns([[a, b]]) : overAllTurns([[a], [b]])),
    };
  }
  if (level === 2) {
    const a = r.pick([0.1, 0.2, 0.3, 0.4, 0.5]), b = r.pick([0.1, 0.2, 0.3, 0.4, 0.5]), rel = r.pick(["step", "against", "record"] as const);
    if (a === b && rel === "against") return null;
    const [story, one, two] = rel !== "record" && r.chance(0.35) ? ["Light can come back from a thin film in two ways, from its front and from its back", "the front alone", "the back alone"] as const : r.pick([
      ["An electron can reach a counter through two slits", "slit 1 alone", "slit 2 alone"],
      ["A photon can reach a detector over two mirrors", "the first mirror alone", "the second mirror alone"], ["An atom can reach a detector through either of two gratings", "the first grating alone", "the second grating alone"],
    ] as const), s = rel === "against" ? -1 : 1, plain = a * a + b * b, free = (a + s * b) ** 2, value = rel === "record" ? plain : free;
    return {
      question: `${story}. With ${one} the chance is ${num(a * a)}, with ${two} it is ${num(b * b)}. Now both ways are open. ${rel === "record" ? `But one of them ${r.pick(TRACES)}, though nobody ever looks at it.` : `Nothing records the way, and the two amplitudes ${rel === "step" ? "are in step" : "point exactly against each other"}.`} What is the chance?`,
      right: { value, why: rel === "record" ? `The trace tells the ways apart, so the chances add: ${num(a * a)} + ${num(b * b)} = ${num(value)}.` : `The amplitudes are the roots, ${num(a)} and ${num(b)}. ${rel === "step" ? "Added" : "Against each other"} they give ${num(Math.abs(a + s * b))}, and squared ${num(value)}.` },
      wrong: [
        rel === "record" ? { value: (a + b) ** 2, why: "You added the amplitudes first. But the two ways end differently: one leaves a trace, and the other does not.", mistake: "record-ignored", work: [`(${num(a)} + ${num(b)})² = ${num((a + b) ** 2)}`] }
          : { value: plain, why: "You added the chances. Nothing records the way, so the amplitudes add first.", mistake: "add-chances", work: [`${num(a * a)} + ${num(b * b)} = ${num(plain)}`] },
        { value: Math.abs(a + s * b), why: rel === "record" ? "Those are the two amplitudes added. Here the chances add." : "That is the amplitude of both ways together. The chance is its square.", mistake: rel === "record" ? "amplitude-is-chance" : "stopped-early", work: [`${num(Math.max(a, b))} ${s < 0 ? "−" : "+"} ${num(Math.min(a, b))} = ${num(Math.abs(a + s * b))}`] },
        { value: (a * a + s * b * b) ** 2, why: "You squared the chances. A chance is already a square. The amplitude is its root.", mistake: "amplitude-is-chance", work: [`(${num(Math.max(a, b) ** 2)} ${s < 0 ? "−" : "+"} ${num(Math.min(a, b) ** 2)})² = ${num((a * a + s * b * b) ** 2)}`] },
        { value: (a - s * b) ** 2, why: rel === "step" ? "That is for amplitudes that point against each other. These are in step." : rel === "against" ? "That is for amplitudes that are in step. These point against each other." : "You took one amplitude from the other. That is for two ways that work against each other and leave no trace. Here one of them leaves a trace.", mistake: rel === "record" ? "record-ignored" : "lost-sign", work: [`(${num(a)} ${s < 0 ? "+" : "−"} ${num(b)})² = ${num((a - s * b) ** 2)}`] },
      ],
      typed: { unit: "", hint: rel === "record" ? "Compare the world after one way with the world after the other." : "What you know are chances. How do you get the amplitudes from them?" },
      solution: rel === "record"
        ? [`One of the ways leaves a trace. So the two ways have different endings, whether anybody looks or not.`, `Then each ending has its own chance, and the chances add.`, `${num(a * a)} + ${num(b * b)} = ${num(value)}.`]
        : [`Nothing tells the ways apart, so the amplitudes add before squaring. We need them first.`, `The amplitude is the root of the chance: √${num(a * a)} = ${num(a)} and √${num(b * b)} = ${num(b)}.`, `${rel === "step" ? "In step they add" : "Against each other, one is taken from the other"}: ${num(Math.max(a, b))} ${s < 0 ? "−" : "+"} ${num(Math.min(a, b))} = ${num(Math.abs(a + s * b))}.`, `The chance is the square: ${num(Math.abs(a + s * b))}² = ${num(value)}.`],
      sense: rel === "step" ? `More than ${num(plain)}, the plain sum, because the two ways help each other.` : rel === "against" ? `Less than ${num(plain)}, the plain sum, because they fight. This is how a thin coat on glass keeps it from shining.` : "The same as for pellets. Any trace of the way brings plain adding back.",
      proof: () => (rel === "record" ? overAllTurns([[a], [b]]) : overAllTurns([[a, s * b]])),
    };
  }
  const kind = r.int(1, 2), trace = r.pick(TRACES.slice(0, 2));
  if (kind === 1) {
    const n = r.int(3, 6), P = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), seen = r.int(1, n - 1), rest = n - seen, together = r.chance(0.5), value = P * (rest * rest + (together ? seen * seen : seen));
    if (seen === 1 && together) return null;
    const which = seen === 1 ? "One of the slits has" : `${["", "", "Two", "Three", "Four", "Five"][seen]} of the slits have`;
    return {
      question: `A wall has ${n} equal slits. In the middle of the screen all the amplitudes are in step, and one slit alone gives ${P} electrons a minute there. ${which} a marker behind ${seen === 1 ? "it. An electron that comes through there" : "them. An electron that comes through one of these"} ${trace}${seen === 1 ? "" : together ? ", the same one for all of them" : ", another one for each slit"}. How many electrons a minute arrive in the middle?`,
      right: { value, why: `Without a trace: ${rest} way${rest === 1 ? "" : "s"}, ${rest}² = ${rest * rest}. With a trace: ${seen === 1 ? "one way, 1" : together ? `${seen} ways with the same ending, ${seen}² = ${seen * seen}` : `${seen} different endings, ${seen} × 1`}. Together ${num(value / P)}, times ${P}.` },
      wrong: [
        { value: P * n * n, why: "You added all the amplitudes. But the marked ways end differently from the others.", mistake: "record-ignored", work: [`${n}² × ${P} = ${P * n * n}`] },
        { value: P * n, why: "You added the chances of all slits, as for pellets. Among ways with the same ending the amplitudes add first.", mistake: "add-chances", work: [`${n} × ${P} = ${P * n}`] },
        ...(seen > 1 ? [{ value: P * (rest * rest + (together ? seen : seen * seen)), why: together ? "The marked slits all leave the same trace. Nothing tells them apart from each other, so their amplitudes add." : "Each marked slit leaves its own trace. So even these can be told apart from each other.", mistake: together ? "add-chances" : "record-ignored", work: [together ? `${rest}² + ${seen} = ${rest * rest + seen}` : `${rest}² + ${seen}² = ${rest * rest + seen * seen}`, `× ${P} = ${P * (rest * rest + (together ? seen : seen * seen))}`] }] : []),
        { value: P * rest * rest, why: "Those are the electrons that left no trace. The others arrive as well.", mistake: "one-part-only", work: [`${rest}² × ${P} = ${P * rest * rest}`] },
      ],
      typed: { unit: "a minute", hint: "Sort the ways by their endings. Within one ending add first, then square. Between endings add the squares." },
      solution: [`Sort the ${n} ways by how the world looks afterwards.`, `No trace: ${rest === 1 ? "one way" : `${rest} ways with one and the same ending`}. ${rest === 1 ? "Its square is 1." : `The amplitudes add to ${rest}, and the square is ${rest * rest}.`}`, seen === 1 ? "A trace: one way, and its square is 1." : together ? `The same trace: ${seen} ways that nothing tells apart. They add to ${seen}, and the square is ${seen * seen}.` : `Its own trace for each: ${seen} different endings. Each gives 1, together ${seen}.`, `Different endings add: ${rest * rest} + ${together ? seen * seen : seen} = ${value / P}.`, `One slit alone gives ${P}, so ${value / P} × ${P} = ${value} a minute.`],
      sense: `With no markers it would be ${P * n * n}, with a separate marker for every slit ${P * n}. The answer lies between.`,
      proof: () => { const ends = [Array(rest).fill(1) as number[], ...(together ? [Array(seen).fill(1) as number[]] : Array.from({ length: seen }, () => [1]))]; return P * overAllTurns(ends); },
    };
  }
  const amps = Array.from({ length: r.pick([3, 4]) }, () => (r.int(1, 5) * (r.chance(0.35) ? -1 : 1)) / 10), four = amps.length === 4, first = amps.slice(0, 2), second = amps.slice(2);
  const A = first[0] + first[1], B = second.reduce((x, y) => x + y, 0), all = Math.round((A + B) * 10) / 10, value = A * A + B * B;
  if (Math.abs(A) < 0.05 || Math.abs(B) < 0.05 || value > 0.95 || (first[0] > 0 && first[1] > 0 && !four)) return null;
  return {
    question: `A photon can reach a detector in ${four ? "four" : "three"} ways, with the amplitudes ${amps.slice(0, -1).map((x) => num(x)).join(", ")} and ${num(amps[amps.length - 1])}. ${four ? `On each of the last two ways it ${trace}, and it is the same one in both cases` : `On the last way it ${trace}`}. On the first two it leaves no trace. What is the chance that it arrives?`,
    right: { value, why: `No trace: ${sumOf(first)} = ${num(A)}, squared ${num(A * A)}. With the trace: ${four ? `${sumOf(second)} = ${num(B)}, squared` : `${num(B)}, squared`} ${num(B * B)}. Together ${num(value)}.` },
    wrong: [
      { value: all * all, why: "You added all the amplitudes. But the trace tells some of the ways apart from the others.", mistake: "record-ignored", work: [`(${sumOf(amps)})² = ${num(all * all)}`] },
      { value: amps.reduce((t, x) => t + x * x, 0), why: "You squared every way by itself. But ways with the same ending cannot be told apart, so their amplitudes add first.", mistake: "add-chances", work: [`${amps.map((x) => num(x * x)).join(" + ")} = ${num(amps.reduce((t, x) => t + x * x, 0))}`] },
      { value: A * A, why: "That is the chance to arrive without a trace. The detector clicks in the other case as well.", mistake: "one-part-only", work: [`${inside(A)}² = ${num(A * A)}`] },
      { value: Math.abs(A) + Math.abs(B), why: "You added the amplitudes of the two endings. For each ending the chance is the square.", mistake: "stopped-early", work: [`${num(Math.abs(A))} + ${num(Math.abs(B))} = ${num(Math.abs(A) + Math.abs(B))}`] },
    ],
    typed: { unit: "", hint: "Sort the ways by their endings: trace or no trace. Within one ending add first." },
    solution: [`There are two different endings: no trace, and a trace.`, `No trace: nothing tells the first two ways apart, so ${sumOf(first)} = ${num(A)}. The square is ${num(A * A)}.`, four ? `The same trace: nothing tells the last two apart, so ${sumOf(second)} = ${num(B)}. The square is ${num(B * B)}.` : `With the trace there is only one way. Its square is ${inside(B)}² = ${num(B * B)}.`, `Different endings: the chances add. ${num(A * A)} + ${num(B * B)} = ${num(value)}.`],
    sense: "A chance must lie between 0 and 1, and this one does. The whole art is to sort the ways before adding.",
    proof: () => overAllTurns([first, second]),
  };
}

/** Could anything tell the way? */
const RECORDS: Record<Level, (Case | ((r: Random) => Case))[]> = {
  1: [
    (r) => {
      const [mark, at] = r.pick([["knocks an atom out of its place in the wall", "the atom"], ["makes a grain of silver on a film", "the grain"], ["leaves a gas atom glowing for a moment", "the glow"], ["flips a tiny magnet", "the magnet"]] as const);
      return {
        question: `Every electron that passes hole 1 ${mark}. Hole 2 leaves no mark. The laboratory is locked, and nobody will ever check. Are there stripes on the screen?`,
        right: ["No, because the way is recorded", `The world is different after the two ways. ${capital(at)} makes the difference.`],
        wrong: [["Yes, because nobody looks", "The rules do not ask who looks. They ask whether the two endings are the same.", "people-matter"], ["Yes, because so small a mark cannot matter", "The size of the mark does not come into it. One atom is record enough.", "record-ignored"]],
        solution: ["Compare the world after way 1 with the world after way 2.", `After way 1 there is something that is not there after way 2: ${at}.`, "So these are two different endings. Their chances add, and nothing can cancel.", "The film shows a plain hill."],
        sense: "With good enough instruments one could find out the way of each electron. That it is possible is enough, even if nobody ever does it.",
        because: "Suppose it did depend on somebody checking. Each electron has landed long before anybody could check. So the check would have to move dots that are already on the film.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), act = r.pick(["stares at the holes as hard as possible", "stands right beside the holes and thinks about nothing else", "points a camera with an open shutter at the holes"]);
      return {
        question: `The room is pitch dark. ${who} ${act}, while electrons go through one by one. Nothing at the holes is changed by an electron that passes. Are there stripes?`,
        right: ["Yes, because nothing records the way", "Without light no news of the hole gets to anybody, and nothing is left behind."],
        wrong: [["No, because somebody is watching", "Watching without light catches nothing. What counts is a trace, not an effort.", "people-matter"], ["Only half as strong, because it is half watched", "There is no half here. No electron has left a trace.", "people-matter"]],
        solution: ["Does an electron at hole 1 leave the world different from one at hole 2?", "There is no light that could bounce off it, and nothing at the holes changes.", `So no trace of any kind. That ${who} is in the room makes no difference.`, "The amplitudes add, and there are stripes."],
        sense: "The word \"watch\" in these experiments always means: something in the world has interacted with the electron.",
        because: "Take the person away, and nothing about the electrons or the holes has changed. So the screen cannot change either.",
      };
    },
    (r) => {
      const [job, trace] = r.pick([["writes the flashes down in a book that is burned unread", "Burning the book does not even wipe out the trace. The ashes and the smoke still differ a little."], ["sends the signals into a computer that is switched off", "That the computer is off does not wipe out the trace. The signals have run into the wires and warmed them a little."], ["shines into an empty corner, where the wall swallows the light", "Even in the corner the trace is not wiped out. The wall is a tiny bit warmer where the light fell on it."]] as const);
      return {
        question: `A strong lamp behind the wall meets every electron at the holes. Its light then ${job.startsWith("shines") ? job.replace("shines", "goes") : `reaches a machine that ${job}`}. What happens to the stripes?`,
        right: ["They are gone", "The light met the electron and carried off the news of the hole. What becomes of it later does not matter."],
        wrong: [["They stay, because in the end nobody knows the way", "Whether anybody knows is not the question. The light went off differently for the two holes.", "people-matter"], ["They come back at the moment when the news is destroyed", "Each electron has landed long before. Its dot stays where it is.", "people-matter"]],
        solution: ["The lamp catches every electron. The scattered light starts near one hole or near the other.", "So the world is different for the two ways, right from that moment.", "Different endings do not cancel. The chances add, and there is a plain hill.", "Whatever becomes of the light afterwards, it changes no dot on the film."],
        sense: trace,
        because: "The electron lands a tiny moment after it has met the light. Nothing that people do later can reach back to it.",
      };
    },
    (r) => {
      const [kind, p, q] = r.pick([["Two holes, and at each a magnet that flips when an electron passes", "one magnet flipped here", "another one flipped there"], ["A lamp whose waves are much longer than the distance of the holes", "", ""], ["A wall so firmly built that it does not show in any way which hole was used", "", ""]] as const), marked = p !== "";
      return {
        question: `${kind}. Which rule holds for the chance to land at a spot?`,
        right: marked ? ["Square each amplitude first, and then add: P = |φ₁|² + |φ₂|²", `The two ways end differently: ${p}, ${q}.`] : ["Add the amplitudes first, and then square: P = |φ₁ + φ₂|²", "Nothing shows the way, so the two endings are the same."],
        wrong: marked ? [["Add the amplitudes first, and then square: P = |φ₁ + φ₂|²", "That is for ways that nothing tells apart. Here a magnet does.", "record-ignored"], ["Square both and take the average: P = (|φ₁|² + |φ₂|²) / 2", "With both holes open both groups arrive in full. Nothing is halved.", "one-part-only"]]
          : [["Square each amplitude first, and then add: P = |φ₁|² + |φ₂|²", "That is for ways that something tells apart. Here nothing does.", "add-chances"], ["Take only the larger of the two amplitudes, and square it", "Both ways are open, so both have a say.", "one-part-only"]],
        solution: ["Ask first: could anything in the world tell the two ways apart?", marked ? "Yes. Afterwards one magnet or the other is flipped." : "No. Whatever happens, the world looks the same after both ways.", marked ? "So these are two events. Square first, then add. No stripes." : "So this is one event with two ways. Add first, then square. Stripes."],
        sense: marked ? "Two different endings can never cancel each other." : kind.startsWith("A lamp") ? "Light with long waves does hit the electron. But its flash is one big blur over both holes and tells nothing." : "The electron does push the wall. But a wall that is held so firmly shows nothing of it, and so the push gives nothing away.",
        because: marked ? "Later one could read the magnets and sort the dots into two heaps, and each heap would have to be a plain hill." : "Nobody could sort the dots into two heaps afterwards, not even with the best instruments.",
      };
    },
  ],
  2: [
    (r) => {
      const same = r.chance(0.5);
      return {
        question: `Light goes through two slits. A piece of film in front of each slit lets only light through that shakes in one direction. ${same ? "Both films let through light that shakes up and down." : "The left one lets through light that shakes up and down, the right one light that shakes sideways."} Are there stripes?`,
        right: same ? ["Yes. Both ways leave the light the same", "Behind the slits nothing about a photon tells which slit it was."] : ["No. How the light shakes tells the slit", "Each photon now carries a mark: up and down for left, sideways for right."],
        wrong: same ? [["No, because each photon has met a film", "It has met something, but the films treat both ways alike. That marks nothing.", "record-ignored"], ["No, because the films show that the light was there", "They show that light came, but not through which of the two slits.", "record-ignored"]]
          : [["Yes, because nobody measures how it shakes", "Nobody has to. The mark is there, and it makes the two endings different.", "people-matter"], ["Yes, because the films do not push the photons aside", "It does not take a push. A mark alone is enough.", "record-ignored"]],
        solution: ["Does anything tell the two ways apart?", same ? "Both films do the same to the light. Behind them a photon from the left slit is like one from the right." : "Yes, the light itself. One look at how it shakes would tell the slit.", same ? "So the amplitudes add, and there are stripes." : "So the endings are different, the chances add, and there are no stripes."],
        sense: same ? "The films only take some of the light away, equally on both sides." : "With a rope it is no surprise either: a shake up and down and a shake sideways cannot cancel each other.",
        because: same ? "Turn both films together by any angle, and nothing about the comparison of the two slits changes." : "Turn one of the films until both agree, and the stripes appear, though there is no less light and no fewer photons.",
      };
    },
    (r) => {
      const what = r.pick(["molecules", "atoms"]);
      return {
        question: `Heavy ${what} fly through two slits and make stripes. The pump that keeps the box empty gets weaker, and more and more air gets in. What happens to the stripes?`,
        right: [`They fade step by step, as more and more ${what} hit air`, "An air molecule that is hit carries off the news of the way. The air plays the part of the lamp, though nobody meant it to."],
        wrong: [["They stay as they are, because the air is not a measuring instrument", "It does not have to be one. Whatever is changed by the passing particle is a record.", "people-matter"], ["They vanish all at once as soon as the first bit of air gets in", "Only those that hit something lose their stripes. The others still make them. So it goes step by step.", "all-or-nothing"]],
        solution: [`When one of the ${what} bumps into the air, it pushes an air molecule in another direction.`, "Where that happened shows the way it took. So this one is on the list of the seen.", "Those that hit nothing are on the list of the unseen and still make stripes.", "The more air, the longer the first list, and the paler the stripes."],
        sense: "This has been measured, and the stripes faded just as fast as was calculated.",
        because: "It is the same as turning up a dim lamp step by step. The share of the caught ones grows, and the pattern slides over from stripes to a plain hill.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE);
      return {
        question: `${who} says: "It is only the kick that spoils the stripes. If I marked the way without any kick, the stripes would stay." Which experiment decides that?`,
        right: ["One that marks the atoms with hardly any push. The stripes vanished", "The marks were tiny switches inside the atoms, turned by microwaves. The push was far too weak to matter, so the record alone is enough."],
        wrong: [["One with a stronger lamp. More kicks, fewer stripes", "It shows that kicks go along with losing the stripes. It cannot tell kick from record, because a lamp gives both.", "one-part-only"], ["None. Every mark needs a kick, so the question cannot be tested", "With a lamp that is so. But a tiny switch inside an atom can be turned with hardly any push. That was done in 1998.", "one-part-only"]],
        solution: ["Two suspects always turn up together: the kick and the record.", "To tell them apart, one needs an experiment with only one of them.", "Microwaves can mark the way inside an atom. Their waves are long, so their push is tiny.", "The stripes vanished all the same. So the record did it."],
        sense: "This is how one finds the guilty part in a machine too: change one thing at a time.",
        because: "If the kick were the cause, the size of the kick would have to matter. In that experiment it was thousands of times too small.",
      };
    },
    (r) => {
      const n = r.pick([90, 95, 98]);
      return {
        question: `The lamp behind the holes is on, but it is so weak that ${n} of 100 electrons go by without meeting a photon. What do the ${n} do?`,
        right: ["They make perfect stripes", "They left no trace anywhere, so for them nothing has changed."],
        wrong: [["They make weaker stripes, because the lamp was on", `Whether a lamp is on matters only to an electron that meets its light. The ${n} met none.`, "all-or-nothing"], ["They make no stripes, since somebody was watching the holes", "Nobody saw these. Watching means leaving a trace, and they left none.", "people-matter"]],
        solution: ["Light comes in lumps. A weak lamp sends fewer photons, and not weaker ones.", `${100 - n} of 100 electrons met a photon and left a trace. They make plain hills.`, `The other ${n} met nothing. For them the two ways end alike, so their amplitudes add.`, "On the film both groups lie on top of each other. The stripes are only slightly pale."],
        sense: `If you could pick out the dots of these ${n}, their dark stripes would be quite empty.`,
        because: "Suppose one of the unseen knew about the lamp. What could have told it? It met nothing that came from there.",
      };
    },
  ],
  3: [
    (r) => {
      const second = r.chance(0.5), who = r.pick(["neutrons", "atoms"]);
      return {
        question: `A beam of ${who} is split into two ways. Each of them is like a tiny magnet that points up. On way 1 a coil turns it over, so that it points down. ${second ? "On way 2 there is a second coil that turns it over as well." : "On way 2 it stays up."} Then the two ways meet at a screen. Are there stripes?`,
        right: second ? ["Yes, because both ways now end with the magnet down", "So nothing tells them apart. One coil alone would mark the way, and the second one removes the difference."] : ["No. Up or down tells the way", "The mark travels along inside each of them."],
        wrong: second ? [["No, because now there are two marks instead of one", "A mark counts only if it is different for the two ways. These two are the same.", "record-ignored"], ["No, because each of them was changed on the way", "It is not a matter of being changed, but of being changed differently.", "record-ignored"]]
          : [["Yes, because a coil does not notice what flies through it", "The coil need not notice anything. The mark is on the particle itself.", "people-matter"], ["Yes, because turning a magnet over does not change the path", "The path stays the same. But the endings are no longer the same.", "record-ignored"]],
        solution: ["Write down the ending for each way, with everything that belongs to it.", `Way 1: at the screen, magnet down. Way 2: at the screen, magnet ${second ? "down" : "up"}.`, second ? "The two endings are the same. So the amplitudes add, and there are stripes." : "The two endings differ. So the chances add, and there are no stripes."],
        sense: second ? "This was done with neutrons in a crystal. It is a fine test, because nothing about the paths is touched." : "Turn way 2 over as well, and the stripes come back.",
        because: second ? "If you catch one at the screen and look at its magnet, you find \"down\" every time and learn nothing about the way." : "If you catch one at the screen and look at its magnet, you know the way at once.",
      };
    },
    (r) => {
      const [cold, hot] = r.pick([["a few hundred degrees", "nearly 3,000 degrees"], ["1,000 degrees", "about 2,700 degrees"]] as const);
      return {
        question: `Molecules of 70 carbon atoms make stripes behind a grating when they are at ${cold}. Heated to ${hot}, so that they glow on their way, they make none. Nothing else was changed. What is the reason?`,
        right: ["The light they send out shows which way they took", "A glowing thing records its own path. No lamp is needed."],
        wrong: [["Hot molecules fly faster and miss the slits", "Speed changes the distance between the stripes. It does not wipe them out.", "one-part-only"], ["So large a thing follows the rules only while it is cold", "The rules are the same. What has changed is that there is now a record.", "only-small"]],
        solution: ["What is new when the molecules are hot? They glow, so each one sends out photons on the way.", "The hotter they are, the shorter are the waves of this light. Short waves show the place of the molecule finely enough to tell the way.", "This light goes off into the room and is lost, but it is a record all the same.", "So the two ways end differently, and the stripes fade."],
        sense: "Here is one reason why nobody sees stripes with everyday things. They are warm, they send out heat rays all the time, and the air never stops touching them.",
        because: "In between, at medium heat, the stripes were pale: the few photons sent out then were of long waves, which show the place only roughly.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE);
      return {
        question: `${who} wants to be clever: "I put a counter only at hole 1, a perfect one that stops nothing. At hole 2 I put nothing. Those electrons that the counter does not report were never touched, so they must still make stripes." What will they make?`,
        right: ["A plain hill behind hole 2, without any stripes", "That the counter keeps silent is a record as well. If it reports each one at hole 1, then no report means hole 2."],
        wrong: [["Stripes, because nothing has touched them on their way", "It is not the touch that counts. The silent counter tells the way just as surely as the clicking one.", "record-ignored"], ["Stripes, but only half as strong as without the counter", "For stripes both ways must end alike. With a perfect counter none of the electrons has two such ways.", "record-ignored"]],
        solution: ["Write down the endings. By hole 1: the counter has reported. By hole 2: it has not.", "These are two different endings, so no amplitude of one can cancel the other.", "The electrons without a report have only one way left, hole 2.", "One way makes a plain hill."],
        sense: "With a dim lamp it was different. There, not seen could mean either hole, and so those electrons made stripes.",
        because: "Count them: the electrons without a report are just as many as arrive when hole 1 is closed. And with hole 1 closed there is a plain hill.",
      };
    },
    (r) => {
      const thing = r.pick(["A speck of dust", "A grain of sand", "A bacterium"]);
      return {
        question: `${thing} lies in sunlight. By the rules its amplitude could, in principle, pass through two holes at once. Why has nobody ever seen stripes from it?`,
        right: ["Because light and air keep recording where it is", "They hit it without a pause. Its way is written down in the world around it a huge number of times each second."],
        wrong: [["Because it is large enough for the ordinary laws to take over", "Nobody has found a size at which the rules change. The record is what differs.", "only-small"], ["Because we have not looked closely enough", "Looking more closely would mean more light on it, and so an even better record.", "better-tool"]],
        solution: ["Stripes need two ways that nothing in the world tells apart.", "Sunlight bounces off the thing all the time. So do the molecules of the air.", "Each of them flies off a little differently, depending on where the thing is.", "So its way is recorded over and over again. The amplitudes for the two ways never get to add."],
        sense: "On top of that, its wavelength is far smaller than an atom, so the stripes would be much too fine.",
        because: "Those who made stripes with large molecules had to do just this: pump out the air, and make sure that the molecules did not glow on their way.",
      };
    },
  ],
};

const SCALE = (x: number) => Math.floor(Math.log10(Math.abs(x)) + 1e-9);
/** Things that move: name, mass in kg, speeds in m/s, and something to compare with. */
const MOVERS = [
  ["An electron", 9.1e-31, [1e6, 2e6, 3e6, 5e6, 6e6], "That is about as wide as an atom, or a few atoms side by side. Such waves can be seen with the help of crystals."],
  ["A neutron", 1.7e-27, [500, 1000, 1500, 2000, 2500], "That is about as wide as an atom, or a few atoms side by side. So such neutrons are used for looking into crystals."],
  ["A helium atom", 6.6e-27, [500, 1000, 1200, 1500, 2000], "That is no larger than the atom itself, and still such atoms have been made to show stripes."],
  ["A molecule of 60 carbon atoms", 1.2e-24, [100, 150, 200, 220, 250], "That is more than a hundred times smaller than the molecule itself. And still such molecules have made stripes."],
  ["A bacterium", 1e-15, [1e-5, 2e-5, 3e-5, 5e-5], "An atom is about 10⁻¹⁰ m wide. This is more than a thousand times smaller, so nobody has seen stripes from bacteria."],
  ["A grain of dust", 1e-9, [0.001, 0.002, 0.005, 0.01], "A proton is about 10⁻¹⁵ m wide. This wave is smaller than that by a factor of a million or more."],
  ["A golf ball", 0.046, [20, 30, 40, 50, 60, 70], "A proton is about 10⁻¹⁵ m wide. This wave is smaller by a factor of a billion billion. No counter is that narrow."],
  ["A steel pellet", 0.005, [100, 150, 200, 250, 300], "A proton is about 10⁻¹⁵ m wide. This wave is smaller by a factor of a billion billion. No counter is that narrow."],
  ["A walking person", 70, [1, 1.2, 1.5, 2], "That is a hundred billion billion times smaller than a proton. Nobody need fear to make stripes at a door."],
] as const;

/** The size of h: waves of things, and the limit for place and momentum. */
function limitProblem(r: Random, level: Level): Made | null {
  const given = "(h = 6.6 × 10⁻³⁴ in standard units.)";
  if (level === 1) {
    if (r.chance(0.55)) {
      const [name, m, speeds, sense] = r.pick(MOVERS), v = r.pick(speeds), p = m * v, wave = H / p, e = SCALE(wave), value = wave / 10 ** e;
      return {
        question: `${name} has a mass of ${num(m)} kg and moves at ${num(v)} m/s. How long is its wave, λ = h/p? Answer in units of 10${raised(e)} m. ${given}`,
        right: { value, why: `p = ${num(m)} × ${num(v)} = ${num(p)}, and 6.6 × 10⁻³⁴ / ${below(p)} = ${num(wave)} m.` },
        wrong: [
          { value: p / H / 10 ** SCALE(p / H), why: "The division is upside down. More momentum must give a shorter wave.", mistake: "upside-down", work: [`${num(p)} / (6.6 × 10⁻³⁴) = ${num(p / H)}`] },
          { value: H / m / 10 ** e, why: "The speed was left out. The momentum is mass times speed.", mistake: "one-part-only", work: [`6.6 × 10⁻³⁴ / ${below(m)} = ${num(H / m)}`] },
          { value: (H * p) / 10 ** SCALE(H * p), why: "You multiplied. λ = h/p: the more momentum, the shorter the wave.", mistake: "upside-down", work: [`6.6 × 10⁻³⁴ × ${num(p)} = ${num(H * p)}`] },
          { value: p / 10 ** SCALE(p), why: "Those are the digits of the momentum. The wavelength is h divided by it.", mistake: "stopped-early", work: [`${num(m)} × ${num(v)} = ${num(p)}`] },
        ],
        typed: { unit: `× 10${raised(e)} m`, hint: "First the momentum, mass times speed. Then h divided by it." },
        solution: [`The momentum is p = m v = ${num(m)} × ${num(v)} = ${num(p)} kg·m/s.`, `λ = h/p = 6.6 × 10⁻³⁴ / ${below(p)} = ${num(wave)} m.`],
        sense,
        proof: () => solve((x) => x * 10 ** e * m * v - H, 0, 100),
      };
    }
    const [thing, room, words] = r.pick([["an electron", 1e-10, "an atom"], ["an electron", 2e-10, "an atom"], ["an electron", 5e-9, "a tiny crystal"], ["an electron", 2e-8, "a wire on a chip"], ["a proton", 5e-15, "an atomic nucleus"], ["a proton", 1e-14, "a large atomic nucleus"], ["an atom", 1e-6, "a trap made of light"], ["an atom", 5e-7, "a trap made of light"], ["a neutron", 3e-7, "a narrow slit"], ["an electron", 6e-7, "a slit"], ["an electron", 4e-10, "a small molecule"], ["an atom", 2.5e-6, "a trap made of light"]] as const);
    const e0 = SCALE(room), digits = round(room / 10 ** e0, 3), p = H / room, e = SCALE(p), value = p / 10 ** e;
    return {
      question: `You know that ${thing} is somewhere inside ${words}, ${num(digits)} × 10${raised(e0)} m wide. About how large, at the least, is then the spread in its momentum? Use Δx Δp = h, and answer in units of 10${raised(e)} kg·m/s. ${given}`,
      right: { value, why: `Δp = h/Δx = 6.6 × 10⁻³⁴ / (${num(digits)} × 10${raised(e0)}) = ${num(p)} kg·m/s.` },
      wrong: [
        { value: room / H / 10 ** SCALE(room / H), why: "The division is upside down. A tighter place must mean a larger spread in momentum.", mistake: "upside-down", work: [`${num(digits)} × 10${raised(e0)} / (6.6 × 10⁻³⁴) = ${num(room / H)}`] },
        { value: (H * room) / 10 ** SCALE(H * room), why: "You multiplied. The product of the two spreads is h, so divide h by the one you know.", mistake: "upside-down", work: [`6.6 × 10⁻³⁴ × ${num(digits)} × 10${raised(e0)} = ${num(H * room)}`] },
        { value: value * 10, why: `The digits are right, and one power of ten was lost. 10⁻³⁴ divided by 10${raised(e0)} is 10${raised(-34 - e0)}.`, mistake: "lost-power", work: [`${num(p * 10)}`] },
      ],
      typed: { unit: `× 10${raised(e)}`, hint: "The product of the two spreads is about h. You know one of them." },
      solution: [`The limit says Δx Δp is at least about h.`, `Here Δx is the width of the place: ${num(digits)} × 10${raised(e0)} m.`, `Δp = h/Δx = 6.6 × 10⁻³⁴ / (${num(digits)} × 10${raised(e0)}) = ${num(p)} kg·m/s.`],
      sense: "The tighter the place, the wilder the motion inside. (For typical spreads the exact limit is h/4π, about twelve times less. The size is what counts here.)",
      proof: () => solve((x) => x * 10 ** e * room - H, 0, 100),
    };
  }
  if (level === 2) {
    const kind = r.int(1, 2);
    if (kind === 1) {
      const [thing, m, place, sense] = r.pick([
        ["An electron", 9.1e-31, [1e-10, 2e-10, 3e-10, 5e-10, 5e-9, 1e-8, 5e-8], "An electron is so light that even this small spread in momentum is a high speed. It cannot sit still in there."], ["A proton", 1.7e-27, [5e-15, 1e-14, 1e-10, 2e-10, 1e-9], "A proton is about 1,800 times as heavy as an electron, so in the same place it needs to move only about 1/1,800 as fast."],
        ["A grain of dust", 1e-9, [1e-6, 2e-6, 5e-6, 1e-5], "At this speed it would take millions of years to move by the width of a hair. For dust the limit means nothing."], ["A virus", 1e-18, [1e-7, 2e-7, 5e-7], "In an hour that is a few hundredths of a millimeter at most. The knocks of the water around it move it much faster."], ["A steel pellet", 0.005, [1e-6, 1e-4, 1e-3], "That is slower than anything one could ever measure. For pellets you may forget the limit."],
      ] as const), dx = r.pick(place), dp = H / dx, v = dp / m, e = SCALE(v), value = v / 10 ** e;
      return {
        question: `${thing} has a mass of ${num(m)} kg, and you know its place to within ${num(dx)} m. About how large is then the spread in its speed, at the least? Use Δx Δp = h with p = m v, and answer in units of 10${raised(e)} m/s. ${given}`,
        right: { value, why: `Δp = 6.6 × 10⁻³⁴ / ${below(dx)} = ${num(dp)}, and divided by the mass that is ${num(v)} m/s.` },
        wrong: [
          { value: dp / 10 ** SCALE(dp), why: "Those are the digits of the spread in momentum. For the speed, divide by the mass.", mistake: "stopped-early", work: [`6.6 × 10⁻³⁴ / ${below(dx)} = ${num(dp)}`] },
          { value: (dp * m) / 10 ** SCALE(dp * m), why: "You multiplied by the mass. A heavy thing must have the smaller spread in speed.", mistake: "upside-down", work: [`${num(dp)} × ${num(m)} = ${num(dp * m)}`] },
          { value: ((H * dx) / m) / 10 ** SCALE((H * dx) / m), why: "You multiplied by the width. A tighter place must give a larger spread.", mistake: "upside-down", work: [`6.6 × 10⁻³⁴ × ${num(dx)} / ${below(m)} = ${num((H * dx) / m)}`] },
          { value: value * 1000, why: "The digits are right, and some powers of ten were lost. Do the digits and the powers apart from each other.", mistake: "lost-power", work: [`${num(v * 1000)} m/s`] },
        ],
        typed: { unit: `× 10${raised(e)} m/s`, hint: "First Δp from the width. Then the speed from p = m v." },
        solution: [`The spread in momentum is at least about h/Δx = 6.6 × 10⁻³⁴ / ${below(dx)} = ${num(dp)} kg·m/s.`, `Momentum is mass times speed, so Δv = Δp/m.`, `Δv = ${num(dp)} / ${below(m)} = ${num(v)} m/s.`],
        sense,
        proof: () => solve((x) => m * x * 10 ** e * dx - H, 0, 100),
      };
    }
    const beam = r.pick([0.005, 0.01, 0.02, 0.05, 0.1]), d = r.pick([100, 200, 250, 300, 400, 500, 800, 1000]), L = r.pick([0.2, 0.25, 0.5, 1, 1.5, 2]), value = ((beam * L) / d) * 1e6, back = r.chance(0.3);
    return {
      question: back
        ? `Electrons with a wavelength of ${num(beam)} nm pass two slits and make stripes that are ${num(value)} millionths of a meter apart on a screen ${num(L)} m away. How far apart are the slits, in nm?`
        : `Electrons with a wavelength of ${num(beam)} nm pass two slits that are ${num(d)} nm apart. The screen is ${num(L)} m behind them. How far is it from one bright stripe to the next, in millionths of a meter?`,
      right: back ? { value: d, why: `The stripes are λ L/d apart, so d = λ L / (distance of the stripes) = ${num(beam)} × ${num(L)} / ${below(value * 1e-6)} = ${num(d)} nm.` } : { value, why: `λ L/d = ${num(beam)} × ${num(L)} / ${below(d)} = ${num(value * 1e-6)} m, or ${num(value)} millionths.` },
      wrong: back ? [
        { value: beam * L * value, why: "You multiplied by the distance of the stripes. Slits that are closer together make wider stripes, so it belongs below the line.", mistake: "upside-down", work: [`${num(beam)} × ${num(L)} × ${num(value)} = ${num(beam * L * value)}`] },
        { value: (beam * L) / value, why: "The digits are right. The distance of the stripes went in as meters, and it is in millionths of a meter.", mistake: "lost-power", work: [`${num(beam)} × ${num(L)} / ${below(value)} = ${num((beam * L) / value)}`] },
      ] : [
        { value: ((d * L) / beam) * 1e6, why: "You turned λ and d around. Slits that are closer together must give wider stripes, so d belongs below the line.", mistake: "upside-down", work: [`${num(d)} × ${num(L)} / ${below(beam)} = ${num((d * L) / beam)} m`] },
        { value: value * 1e-6, why: "That is right in meters. The question asks for millionths of a meter.", mistake: "lost-power", work: [`${num(beam)} × ${num(L)} / ${below(d)} = ${num(value * 1e-6)}`] },
        { value: value / L, why: `That would be the distance at 1 m. The screen is ${num(L)} m away.`, mistake: "one-part-only", work: [`${num(beam)} / ${below(d)} = ${num(beam / d)}`] },
      ],
      typed: { unit: back ? "nm" : "millionths", hint: "Neighboring stripes are an angle λ/d apart. On a screen at the distance L that is λ L/d." },
      solution: back
        ? [`Neighboring stripes are λ/d apart as an angle, and λ L/d on the screen.`, `Here that is ${num(value)} millionths of a meter, or ${num(value * 1e-6)} m.`, `Turn it around: d = λ L / ${below(value * 1e-6)} = ${num(beam)} × ${num(L)} / ${below(value * 1e-6)} = ${num(d)} nm.`]
        : [`From one bright stripe to the next one way gets longer by one wavelength. That is an angle of λ/d.`, `λ/d = ${num(beam)} / ${below(d)} = ${num(beam / d)}. Both are in nm, so the unit drops out.`, `On a screen ${num(L)} m away: ${num(beam / d)} × ${num(L)} = ${num(value * 1e-6)} m, which is ${num(value)} millionths of a meter.`],
      sense: value < 100 ? "A hair is about 70 millionths of a meter thick. That is why such patterns have to be enlarged before anybody can see them." : "A hair is about 70 millionths of a meter thick, so these stripes are wider than that. It takes slits this close together and a screen this far away to get them so wide.",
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
      question: `The wall with the two holes stands on rollers. Electrons of momentum p = ${num(p)} kg·m/s fly to the middle of the screen, ${num(L)} m away. The holes are ${num(d)} nm apart. ${ask ? `By how much do the kicks to the wall differ for the two holes, p d/L? Answer in units of 10${raised(e)} kg·m/s.` : `To tell the holes apart, you must know the wall's momentum to within p d/L. How uncertain is then the place of the wall, at the least, in millionths of a meter? Use Δx Δp = h with h = 6.6 × 10⁻³⁴.`}`,
      right: ask ? { value: kick / 10 ** e, why: `The two paths differ in direction by d/L = ${num((d * 1e-9) / L)}, so the kicks differ by ${num(p)} × ${num((d * 1e-9) / L)} = ${num(kick)}.` }
        : { value: blur, why: `Δp = p d/L = ${num(kick)}, and h/Δp = 6.6 × 10⁻³⁴ / ${below(kick)} = ${num(blur * 1e-6)} m.` },
      wrong: ask ? [
        { value: p / 10 ** SCALE(p), why: "Those are the digits of the electron's whole momentum. The wall gets only the small part that turns the path.", mistake: "one-part-only", work: [`p = ${num(p)}`] },
        { value: (p * L) / (d * 1e-9) / 10 ** SCALE((p * L) / (d * 1e-9)), why: "The angle is upside down. A screen farther away must mean a smaller turn.", mistake: "upside-down", work: [`${num(L)} / ${below(d * 1e-9)} = ${num(L / (d * 1e-9))}`, `${num(p)} × ${num(L / (d * 1e-9))} = ${num((p * L) / (d * 1e-9))}`] },
        { value: ((p * d) / L) / 10 ** e, why: "The nanometers went in as meters.", mistake: "lost-power", work: [`${num(p)} × ${num(d)} / ${below(L)} = ${num((p * d) / L)}`] },
      ] : [
        { value: (H / p) * 1e6, why: "You used the electron's whole momentum. What you must know is the much smaller difference of the two kicks.", mistake: "one-part-only", work: [`6.6 × 10⁻³⁴ / ${below(p)} = ${num(H / p)} m`] },
        { value: d / 1000, why: "That is the distance of the holes. The uncertainty comes from the momentum of the wall.", mistake: "stopped-early", work: [`${num(d)} nm = ${num(d / 1000)} millionths of a meter`] },
        { value: blur / 1e6, why: "That is right in meters. The question asks for millionths of a meter.", mistake: "lost-power", work: [`6.6 × 10⁻³⁴ / ${below(kick)} = ${num(blur * 1e-6)}`] },
      ],
      typed: { unit: ask ? `× 10${raised(e)}` : "millionths", hint: ask ? "The turn of the path is a small angle, d/L. What share of the momentum is that?" : "First the difference of the kicks. Then the limit gives the least spread in the place of the wall." },
      solution: [
        `From one hole the electron must be turned a little one way, from the other hole the other way. The two directions differ by d/L = ${num(d * 1e-9)} / ${below(L)} = ${num((d * 1e-9) / L)} radians.`,
        `So the kicks differ by p d/L = ${num(p)} × ${num((d * 1e-9) / L)} = ${num(kick)} kg·m/s.`,
        ...(ask ? [`Whoever wants to tell the holes apart by the kick must know the wall's momentum better than that.`] : [`The wall's momentum must be known to within that. Then its place is uncertain by h/Δp = 6.6 × 10⁻³⁴ / ${below(kick)} = ${num(blur * 1e-6)} m.`, `That is ${num(blur)} millionths of a meter. It is just the distance from one stripe to the next: λ L/d = ${num(beam * 1e-9)} × ${num(L)} / ${below(d * 1e-9)} = ${num(blur * 1e-6)} m.`]),
      ],
      sense: ask ? `Knowing a wall's momentum that well makes its place uncertain by h divided by this, ${num(blur)} millionths of a meter. That is a whole stripe, and the pattern is gone.` : "So the holes are somewhere within a whole stripe, and the pattern is smeared flat. The trick fails by just enough.",
      proof: () => {
        // Turn the arrow of the momentum toward the middle of the screen from each hole, and compare the parts across.
        const up = Math.atan2(d * 0.5e-9, L), across = 2 * p * Math.sin(up);
        return ask ? across / 10 ** e : (H / across) * 1e6;
      },
    };
  }
  if (kind === 2) {
    const [name, m, v] = r.pick([["Steel pellets of 5 g", 0.005, 200], ["Golf balls of 46 g", 0.046, 50], ["Grains of sand of 1 mg", 1e-6, 10], ["Drops of rain of 4 mg", 4e-6, 6], ["Grains of dust of 10⁻⁹ kg", 1e-9, 1]] as const), d = r.pick([0.01, 0.02, 0.05, 0.1]), L = r.pick([2, 5, 10]), w = r.pick([0.001, 0.002, 0.005, 0.01]), wave = H / (m * v), gap = (wave * L) / d, count = w / gap, e = SCALE(count), value = count / 10 ** e;
    return {
      question: `${name} fly at ${v} m/s through two holes that are ${num(d * 100)} cm apart. By the rules they make stripes too, λ L/d from each other on a wall ${L} m away. How many of these stripes does a counter ${num(w * 1000)} mm wide cover? Answer in units of 10${raised(e)}. ${given}`,
      right: { value, why: `λ = h/(m v) = ${num(wave, 4)} m, so the stripes are ${num(gap, 4)} m apart. In ${num(w)} m there are ${num(count)} of them.` },
      wrong: [
        { value: w / wave / 10 ** SCALE(w / wave), why: "You divided by the wavelength. The stripes are λ L/d apart, not λ.", mistake: "one-part-only", work: [`${num(w)} / (${num(wave, 4)}) = ${num(w / wave)}`] },
        { value: w / ((wave * d) / L) / 10 ** SCALE(w / ((wave * d) / L)), why: "The holes and the wall have changed places. A wall farther away has wider stripes, so L belongs above the line.", mistake: "upside-down", work: [`λ d/L = ${num((wave * d) / L, 4)} m`, `${num(w)} / (${num((wave * d) / L, 4)}) = ${num(w / ((wave * d) / L))}`] },
        { value: gap / 10 ** SCALE(gap), why: "Those are the digits of the distance between two stripes. One step is left: how often does it fit into the counter?", mistake: "stopped-early", work: [`λ L/d = ${num(gap)} m`] },
      ],
      typed: { unit: `× 10${raised(e)}`, hint: "First the wavelength, then the distance of the stripes, then how often it fits into the counter." },
      solution: [`The wavelength: λ = h/(m v) = 6.6 × 10⁻³⁴ / (${num(m)} × ${v}) = ${num(wave, 4)} m.`, `The stripes: λ L/d = ${num(wave, 4)} × ${L} / ${below(d)} = ${num(gap, 4)} m from one to the next.`, `The counter is ${num(w)} m wide, so it covers ${num(w)} / (${num(gap, 4)}) = ${num(count)} stripes.`],
      sense: "It reports the average over all of them, and the average of the stripes is P₁ + P₂. That is the common sense we grew up with.",
      proof: () => { const turnsPerMeter = (d / L) * ((m * v) / H); return (turnsPerMeter * w) / 10 ** e; },
    };
  }
  const k = r.pick([2, 3, 4, 5, 10, 20]), what = r.pick([
    ["The holes are moved", "times closer together", "d", k], ["The screen is moved", "times farther away", "L", k], ["The electrons are given", "times the momentum", "p", 1 / k], ["The wall is made", "times heavier", "M", 1],
  ] as const), [front, words, sym, factor] = what, answers = [`${k} times as uncertain as before`, "Just as uncertain as before", `Only 1/${k} as uncertain as before`], right = factor === 1 ? 1 : factor > 1 ? 0 : 2;
  const reason: Record<string, string> = { d: `The kicks differ by p d/L. With d ${k} times smaller they are ${k} times harder to tell apart, so the momentum must be known ${k} times better.`, L: `The kicks differ by p d/L. With L ${k} times larger they are ${k} times harder to tell apart, so the momentum must be known ${k} times better.`, p: `The kicks differ by p d/L. With ${k} times the momentum they are ${k} times easier to tell apart.`, M: "The kicks differ by p d/L, and the mass of the wall does not come into it. The limit speaks about momentum, not about speed." };
  const before = { d: 5e-7, L: 1, p: 3e-23, M: 0.001 }, after = { ...before, [sym]: sym === "d" ? before.d / k : before[sym] * k }, uncertain = (x: typeof before) => { const speeds = (x.p * x.d) / (x.L * x.M); return H / (x.M * speeds); };
  return {
    question: `You measure the kick to a wall on rollers, just well enough to tell which of the two holes an electron took. Then the place of the wall is uncertain by some amount. ${front} ${k} ${words}. How uncertain is the place of the wall now, if you can again just tell the holes apart?`,
    right: { text: answers[right], value: answers[right], why: reason[sym] },
    wrong: answers.flatMap((text, i) => (i === right ? [] : [{
      text, value: text,
      why: i === 1 ? "The difference of the two kicks, p d/L, has changed. So the momentum of the wall must be known to another degree than before." : factor === 1 ? `The two kicks differ by p d/L, whatever the wall weighs. A heavy wall moves more slowly, but it is the momentum that counts.` : `That is the change the other way around. Ask first: do the two kicks now differ by more or by less?`,
      mistake: i === 1 ? "one-part-only" : factor === 1 ? "better-tool" : "upside-down",
    }])),
    solution: [
      "The kicks from the two holes differ by p d/L. That is how well the momentum of the wall must be known.",
      `${sym === "M" ? "The mass of the wall is not in it, so nothing changes." : `This difference is now ${factor > 1 ? `${k} times smaller` : `${k} times larger`}.`}`,
      `The place of the wall is uncertain by h divided by that, h L/(p d). So it is ${factor === 1 ? "the same as before" : factor > 1 ? `${k} times as large` : `${k} times smaller`}.`,
      "With λ = h/p this is λ L/d, exactly the distance from one stripe to the next. The stripes change by the same factor. So whatever you change, the pattern is always smeared by one whole stripe.",
    ],
    sense: "Nobody has found a way around it, with heavy walls or light ones. If the kick shows the hole, the stripes are gone.",
    proof: () => { const ratio = uncertain(after) / uncertain(before); return answers[ratio > 1.01 ? 0 : ratio < 0.99 ? 2 : 1]; },
  };
}

/** What can be foretold, and what cannot. */
const ODDS: Record<Level, (Case | ((r: Random) => Case))[]> = {
  1: [
    (r) => {
      const [what, end, first, second] = r.pick([["electrons leave the same source", "land on a screen behind two slits", "far to the left", "a little to the right"], ["photons come from the same laser", "meet a half-silvered mirror", "goes through", "is thrown back"], ["neutrons come from the same reactor at the same speed", "meet a crystal", "goes straight on", "is turned aside"]] as const);
      const [one, two] = end.startsWith("land") ? [`One lands ${first} and one ${second}`, "landing place"] : [`One ${first}, and one ${second}`, "fate"];
      return {
        question: `Two ${what} in exactly the same way and ${end}. ${one}. What do the rules say?`,
        right: [`That is normal. The same start fixes the chances, not the ${two}`, "Both had the same odds. The odds say how often something happens, not what happens this time."],
        wrong: [["They must have been different at the start in some way that we missed", "So it would be for stones. Here nobody has found such a difference, and careful tests speak against it.", "same-start-same-end"], ["The rules failed for one of the two", "The rules never said what a single one does. They cannot fail at something they do not claim.", "same-start-same-end"]],
        solution: ["What do the rules give? A chance for each outcome.", "Both were in the same situation, so both had the same chances.", "Two tries with the same chances can come out differently.", "Only with very many of them do the shares settle down to what the rules say."],
        sense: "It is strange, and you may find it strange. The people who found it did too.",
        because: "The rules name a number for each outcome, and this number is neither 0 nor 1. So by their own words both outcomes must happen now and then.",
      };
    },
    (r) => {
      const share = r.pick([10, 15, 20, 25, 30]), many = r.pick([1000, 2000, 10000]), off = many < 5000 ? "A dozen or two" : "A few dozen";
      return {
        question: `At one strip of the screen the chance for an electron to land is ${share}%. You send ${num(many)} electrons. What can you say beforehand?`,
        right: [`About ${num((many * share) / 100)} will land there, but not which ones`, "The chances turn into nearly fixed shares when there are many."],
        wrong: [["Nothing at all, because each landing is pure chance", "For one electron you can say little. For this many the share is nearly certain.", "odds-as-promise"], [`Exactly ${num((many * share) / 100)} will land there`, `A share of many tries comes close to the chance, but it is hardly ever exact. ${off} more or less would be quite normal.`, "odds-as-promise"]],
        solution: [`For one electron the only thing you know is the chance, ${share}%.`, `Of ${num(many)} electrons about ${share}% land there: ${num((many * share) / 100)}.`, "The true count will be a little off, and it changes from one try to the next.", "Which electrons they will be, nobody can say."],
        sense: "It is like dice: nobody knows the next throw, and still every casino knows its yearly earnings quite well.",
        because: "Do it twice and compare. The two counts will be close to each other, but the lists of which electrons landed there have nothing in common.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), better = r.pick(["a much better electron gun", "a computer a million times faster", "an apparatus built a hundred times more exactly"]);
      return {
        question: `${who} wants to know beforehand where the next electron will land, and orders ${better}. Will it help?`,
        right: ["No. Even with exactly the same start they land in different places", "A tool can make the start better. But the start does not settle the place, only the odds, and nobody has ever been able to say more."],
        wrong: [["Yes, if it is good enough. With better data the place could be calculated", "So it is with stones. For electrons even a perfect start fixes only the chances.", "same-start-same-end"], ["Yes, but only for slow electrons", "Slow or fast makes no difference. The rules give chances for all of them.", "better-tool"]],
        solution: ["What would the better tool have to give? A start that is always the same.", "But electrons that start in the same way already land in different places.", "So the spread does not come from an inexact start.", "A better tool makes the odds sharper, and it does not tell the next dot."],
        sense: "It does help in another way. With a good source the dark stripes become really dark.",
        because: "Take the best source there is, and the dots still come at random. If the start were the trouble, better sources should have shown less chance over the years.",
      };
    },
    (r) => {
      const n = r.pick([5, 8, 10]);
      return {
        question: `The last ${n} electrons have all landed on the left half of the screen. The pattern is the same on both sides. What about the next one?`,
        right: ["Left and right are equally likely, as always", "No electron knows where the others have landed."],
        wrong: [["More likely right, so that the pattern comes out even", "Nothing keeps the books. The pattern gets even because many more will follow, half of them on each side.", "odds-as-promise"], ["More likely left, because something seems to steer them there", `A run of ${n} happens by itself now and then. If the pattern is even, nothing steers.`, "same-start-same-end"]],
        solution: ["What are the chances made of? Of the amplitudes for the ways of this one electron.", "The earlier ones have landed and take no part.", "So the chances are the same for each electron: half and half."],
        sense: "It is the same with a fair coin. It has no memory.",
        because: "Send the electrons a year apart from each other, and the pattern is the same. So there is no news that passes from one to the next.",
      };
    },
  ],
  2: [
    (r) => {
      const [thing, why] = r.pick([["a throw of dice", "how the dice were thrown, the push of the air, the bounces on the table"], ["where a pellet lands behind the two holes", "how the shaky machine pointed, and at which edge the pellet was grazed"], ["the weather in a month", "winds and warmth in every corner of the air"]] as const);
      return {
        question: `Nobody can foretell ${thing}, and nobody can foretell where an electron lands. In what way are the two different, as most physicists see it?`,
        right: ["Something fixes the first one, and nothing fixes the second", `The first is settled by ${why}. We only do not know it well enough. For the electron the chance seems to belong to nature itself.`],
        wrong: [["There is no difference. In both cases we know too little", "That was the hope for a long time. For electrons it has been tested, and hidden causes that stay with the electron do not fit.", "same-start-same-end"], ["The electron is only harder to foretell, since it is so small", "Small size makes measuring harder, but that is not the point. Even the same start gives different ends.", "only-small"]],
        solution: ["Ask in each case: if you repeated it in exactly the same way, would the same thing happen?", "For the first one, yes, as far as we know. Everything is settled by the start and by what happens on the way.", "For the electron, no. The same start gives now this and now that.", "So chance is used for two reasons: because we do not know, and because there is nothing more to know."],
        sense: "Some physicists still look for a deeper cause. The tests leave them only strange ones, which must act at once over any distance.",
        because: "Better knowledge has made forecasts of the first kind better and better. For the single electron nearly a hundred years of better tools have changed nothing.",
      };
    },
    (r) => {
      const t = r.pick(["8 days", "29 years", "5 years"]), what = { "8 days": "iodine", "29 years": "strontium", "5 years": "cobalt" }[t]!;
      return {
        question: `A lump holds billions of equal atoms of a radioactive kind of ${what}. After about ${t} half of them have broken up. One breaks up now, and its neighbor lives on for a long time. Which statement fits with quantum mechanics?`,
        right: ["Both were alike and had the same chance in every hour", "It happened to strike one of them. The rules give the chance and not the moment."],
        wrong: [["The one that broke up must have been older or weaker", "Atoms do not age. One that has lived for years has the same chance in the next hour as a fresh one.", "same-start-same-end"], ["The neighbor will break up soon, since it is due", "No atom is ever due. It has no memory of the time that has passed.", "odds-as-promise"]],
        solution: ["All atoms of one kind are alike. Nobody has found any mark that tells the one from the other.", "Each has the same chance to break up in the next hour.", `With billions of them, that gives a very exact rule for the lump: half in about ${t}.`, "For a single atom it says nothing but the odds."],
        sense: "It is the same thing as with the dots on the screen: the crowd obeys a law, and the single one surprises.",
        because: "If atoms wore out, an old lump would break up faster and faster. It does not: in each such time half of what is left goes, never more.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), share = r.pick([60, 70, 80, 90]);
      return {
        question: `Quantum mechanics says that an atom takes way A with ${share}% and way B with ${100 - share}%. ${who} sends one atom, and it takes way B. "So the theory is wrong," says ${who}. What do you answer?`,
        right: ["One atom is no test of a share. Many atoms are", `Send a thousand, and see if about ${share}% take way A. A statement about chances can be tested only with many tries.`],
        wrong: [["Right, the theory should have said way B", "It said that way B happens too, now and then. This was one of these cases.", "odds-as-promise"], ["The atom was not prepared well. A good one takes way A", `Even perfectly prepared atoms take way B in ${100 - share} of 100 cases.`, "same-start-same-end"]],
        solution: [`What did the theory claim? In ${share} of 100 cases way A, in ${100 - share} way B.`, "One case of way B does not go against that. It belongs to it.", "To test it, repeat it many times and compare the shares.", `If of 1,000 atoms only 300 took way A, then the theory would be in trouble.`],
        sense: "In this sense the rules have been tested harder than almost anything else in science, and they have never failed.",
        because: `If way B never happened, then the theory would be wrong, for it says ${100 - share}% and not 0.`,
      };
    },
    (r) => {
      const who = r.pick(PEOPLE);
      return {
        question: `${who} says: "If the landing place of an electron is pure chance, then physics is no exact science any more." What would you say to that?`,
        right: ["The single dot is chance, but the odds are fixed exactly", "They can be calculated and tested. What can be foretold has changed: not each event, but the odds of all events."],
        wrong: [["That is right. With chance nothing can be calculated", "The place of every stripe can be calculated, and how dark it is. It fits the measurements.", "odds-as-promise"], ["The chance will go away when the theory is finished", "The theory gives chances on purpose. All tests so far say that this is not a gap.", "better-tool"]],
        solution: ["What can be calculated? The amplitude for each place, and from it the chance.", "How exact is it? As exact as one likes. The stripes are where they should be.", "What cannot be calculated? Which place the next electron will take.", "So the science is exact. It is about odds, and these are not a matter of taste."],
        sense: "Some numbers that come from these rules have been checked to ten decimal places and more.",
        because: "Two laboratories on two sides of the Earth find the same pattern, though no two of their electrons do the same.",
      };
    },
  ],
  3: [
    (r) => {
      const [A, B] = r.some(["Anna's station", "the harbor station", "the hill station", "Boris's station", "the river station"], 2);
      return {
        question: `Two photons made together fly to two far places, ${A} and ${B}. Suppose both carry a note from the start that fixes how each will answer to any question asked there, and nothing passes between them. Then a certain count of equal answers can never go above a fixed limit. The measured count is above it. What follows?`,
        right: ["At least one of the two assumptions must be wrong", "Either there is no such note, or something far away acts at once. The limit was worked out from both together. If it is broken, they cannot both hold."],
        wrong: [["The notes exist, but they are hard to read", "The limit holds for notes of any kind, readable or not. That is the beauty of the test.", "same-start-same-end"], ["The measurement must be wrong, since the same start has to give the same end", "It has been repeated for fifty years, in many laboratories and with ever fewer loopholes.", "same-start-same-end"]],
        solution: ["The argument runs like this: if note and no action from afar, then the count is below the limit.", "The count is above the limit.", "So \"note and no action from afar\" is not true. At least one part of it must go.", "Most physicists drop the note. A few keep it and accept that things act at once over any distance."],
        sense: "John Bell worked out this limit in 1964, and the experiments were honored with a Nobel Prize in 2022.",
        because: "Turn it around: if somebody could write notes that break the limit, a simple table of all possible notes would have to contain one that does. One can go through the table, and there is none.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE);
      return {
        question: `There is another way to tell the story, by de Broglie and Bohm: each electron takes one hole, and a wave through both holes steers it. The first place decides where it lands, but nobody can know this place well enough. ${who} asks whether an experiment with two slits can show that this story is wrong. What is right?`,
        right: ["No. It gives the same chances for every spot, so the screen cannot decide", "Two stories with the same predictions cannot be told apart by looking at the predictions."],
        wrong: [["Yes. The stripes show that no electron takes one hole", "They show that it cannot take one hole and notice nothing of the other. Here the wave tells it about the other.", "hole-or-other"], ["Yes. Send one electron at a time, and its wave has nothing to go through", "Each electron has its own wave in this story. One at a time makes no difference.", "pieces-or-crowd"]],
        solution: ["What does an experiment compare? Predictions with counts.", "This story predicts the same count at each place as the usual rules do.", "So whatever comes out, it agrees with both or with neither.", "The price of the story is another one: what happens at one place must act at once on an electron far away."],
        sense: "Most physicists do without this story, but not because an experiment has ruled it out.",
        because: "To decide between two stories you need a place where they say different things. For the slits nobody has found one.",
      };
    },
    (r) => {
      const [p, n] = r.pick([[5, 10], [5, 20], [8, 20], [10, 10], [10, 20], [15, 10], [20, 10]] as const);
      return {
        question: `At a certain spot the chance for an electron to land is ${p}% for each one sent. After ${n} electrons not one has landed there. Two friends argue. One says that the theory is wrong, the other that the next one is now more likely to land there. Who is right?`,
        right: [`Neither. ${n} tries are too few, and the chance stays at ${p}%`, "Chance needs many tries to show itself, and it has no memory."],
        wrong: [["The first. The theory promised that some would land there", `It gave a chance and no promise. That none of ${n} lands there happens ${num(100 * (1 - p / 100) ** n, 2)} times in 100.`, "odds-as-promise"], ["The second. So many misses have to be made up for", "Nothing is made up for. The shares come out right because many more electrons follow.", "odds-as-promise"]],
        solution: [`How likely is it that none lands there? Each one misses with ${num(1 - p / 100)}, so ${n} of them miss with ${num(1 - p / 100)} multiplied by itself ${n} times: ${num((1 - p / 100) ** n)}.`, "That happens often enough. It is no reason to doubt the theory.", `The next electron starts in the same way as the others. So its chance is again ${p}%.`, "To test the theory, send thousands and compare the share."],
        sense: `Of 10,000 electrons about ${num(100 * p)} should land there. If it were only half as many, there would be good reason to doubt.`,
        because: "Each electron is a new try with the same amplitudes. The past ones are no part of its ways, and so they cannot change its chance.",
      };
    },
    (r) => {
      const thing = r.pick(["a photon", "an electron", "a neutron"]), who = r.pick(PEOPLE);
      return {
        question: `${capital(thing)} is sent at a plate that lets half of them through. ${who} says: "Before it is measured, it has already gone one way. We just do not know which." With the two ways led together again, all of them end at one counter and none at the other. What does that say about the sentence?`,
        right: ["It fails in this simple form. Both counters would have to click", "One way alone leads to each counter in half of the cases. So if each one had gone one way and noticed nothing of the other, half of them would end at each."],
        wrong: [["Nothing. It has gone one way, and the counters only confirm it", "Block one way, and the silent counter begins to click. So both ways have a say as long as both are open.", "hole-or-other"], ["It holds. The two halves of it meet again at the counter", "No counter ever finds half of one. It is the two amplitudes that meet.", "pieces-or-crowd"]],
        solution: ["Test the sentence with numbers. Suppose each one has gone one way and notices nothing of the other.", "Then the second plate would send it to either counter in half of the cases, as it does when one way is blocked.", "So both counters would click equally often.", "But one stays silent. So the sentence gives wrong numbers. Whoever wants to keep it must let the empty way act on the other one."],
        sense: "\"We just do not know\" is right for a coin under a cup. It is not right here, and this is the whole riddle of quantum mechanics.",
        because: "A coin under a cup shows heads or tails, whatever is done with the other side of the table. Here it matters whether the other way is open, though nothing was ever found on it.",
      };
    },
  ],
};

const ideas: Idea[] = [
  {
    id: "wave-sum", name: "Two waves that lag",
    spot: "Two waves meet at one place. Their heights are given, or the strength of each alone, and how far one lags behind the other.",
    teach: [
      "Two friends push a swing. If both push at the same moment, the pushes add. If one pushes forward while the other pulls back, only the difference is left. And if one pushes a quarter of a swing too late, the push neither helps nor hurts much. So two pushes of 3 and 2 can do the work of 5, of 1, or of anything between.",
      "Waves are like that. First the heights go together, with the lag taken into account. Only then comes the strength, or intensity, which is the square of the height. In step: 3 + 2 = 5, and 25. Half a wave apart: 3 − 2 = 1, and 1. A quarter of a wave apart: 9 + 4 = 13, as if the two had nothing to do with each other.",
      "One rule covers all of it: a₁² + a₂² + 2 a₁ a₂ cos δ. The first two pieces are what each wave gives alone. The last one is the help or the harm. Its cosine runs from +1 in step, over 0 at a quarter of a wave, to −1 at half a wave.",
      "If you know how strong each wave is alone, take the root first. A strength of 9 means a height of 3.",
    ],
    see: {
      demo: { plot: "superpose" },
      guess: "Set the first wave to size 1 and the second to 0.5. Shift the second by 0° and then by 180°, and read off how high the sum gets. The heights will differ by a factor of 3. By what factor do the intensities differ?",
      saw: "In step the sum is 1.5 high, at 180° only 0.5. The intensities go as the squares, 2.25 and 0.25, so they differ by a factor of 9. And the weaker wave never brings the stronger one to rest. For full darkness the two must be equally high.",
    },
    plan: [
      "Do you have heights or intensities? From an intensity take the root.",
      "Find the lag. A whole wave of extra way is 360°.",
      "Put everything into a₁² + a₂² + 2 a₁ a₂ cos δ, with the sign of the cosine.",
      "Compare with a₁² + a₂². Below 90° it must be more, above 90° less.",
    ],
    say: {
      ask: "Two loudspeakers play the same tone. How can it be quieter at one spot with both on than with only one?",
      points: ["Two waves arrive, and their heights add, not their loudness", "One way is longer, so one wave comes later", "If it is half a wave late, one pushes while the other pulls", "What is left is the difference of the two heights"],
      model: "At each spot two waves arrive, one from each loudspeaker. What adds is the push of the air at every moment, not the loudness. If one way is longer by half a wavelength, one wave pushes just when the other pulls, and they cancel or nearly so. Turn one loudspeaker off, and nothing is left to cancel the other. So it gets louder. A step to the side changes the two ways, and the tone is back.",
    },
    step: "Next, water",
    before: { lesson: "interference", what: "how two waves of any size and timing add, and where the piece with the cosine comes from" },
    make: waveProblem,
  },
  {
    id: "two-open-holes", name: "What two open holes really do", concept: true,
    spot: "Things are sent through two holes or along two ways, nothing watches, and one is closed or opened. Or somebody explains the stripes with a picture.",
    teach: [
      "Imagine a hall with two doors and a crowd that comes in. In one corner stand 40 people when only door 1 is open, and 40 when only door 2 is open. Now open both. You expect 80, perhaps a little fewer because of the crush. You would never expect the corner to be empty. People came by one door or by the other, and an open door sends nobody away.",
      "With electrons the corner can be empty. That is not an opinion or a picture. It is counted. So the sentence \"each came by one door and noticed nothing of the other\" cannot be right for them.",
      "Does this mean that electrons are not whole things? No. Each click is one full click, at one place. What passes through both holes is not a piece of the electron but a number for working out the chances: an amplitude for each way. The two add like arrows. Where they point the same way, the chance is four times that of one hole. Where they point against each other, it is nothing.",
      "Nobody can tell you what the electron \"really does\" in between. What can be told is what is counted, and that comes out right every time.",
    ],
    see: {
      demo: { plot: "whichhole" },
      guess: "Set the share that the lamp catches to 0, so nobody watches. One hole alone gives about 0.95 in the middle. At the first dark place beside it one hole alone gives 0.78 and the other 1. What do you expect at these two places with both holes open? Write it down and then read it off.",
      saw: "In the middle it is 3.81, four times one hole, where pellets would give 1.90. At the dark place it is 0.01, though each hole alone sends plenty there. One and the same rule gives both: add the amplitudes, then square.",
    },
    plan: [
      "Is there anything that shows the way? If not, do not sort the electrons by holes.",
      "Think of one amplitude for each open way. Which way do they point at this spot?",
      "The same way: four times one hole. Against each other: nothing.",
      "To see what closing a hole does, take one of the two away and square what is left.",
    ],
    say: {
      ask: "How can fewer electrons arrive at a spot when you open a second hole for them?",
      points: ["If each took one hole and noticed nothing of the other, a second hole could only add", "The count goes down, so this story is wrong", "Each way has an amplitude, and the two can point against each other", "Then their sum is small, and so is the chance"],
      model: "If each electron took one hole and noticed nothing of the other, a second hole could only bring more. But at some spots the count goes down. So this story is wrong. What works is this: each way has an amplitude, like an arrow, and with both holes open the arrows add. At these spots they point against each other, and nothing is left. Close one hole, and the other arrow stands alone, so electrons arrive there again. Each one still lands whole.",
    },
    step: "Try to keep the simple story",
    before: { lesson: "interference", what: "how two waves can cancel each other at one place and help each other at another" },
    make: fromCases(HOLES),
  },
  {
    id: "seen-and-unseen", name: "The seen and the unseen",
    spot: "A dim lamp catches a share of the electrons at the holes, and you are asked how many arrive somewhere, or how large the share is.",
    teach: [
      "Think of a class in which each child paints one dot. Some follow plan A, which gives plain hills, and the others follow plan B, which gives stripes. The picture on the wall is both plans on top of each other. To know how many dots there are at one place, ask each group for itself and add.",
      "A dim lamp divides the electrons in just this way. Those that meet a photon are seen. They behave like pellets, and at a spot they give what hole 1 brings plus what hole 2 brings. Those that meet none are not seen. They give what is there without a lamp: four times one hole in a bright stripe, nothing in a dark one.",
      "Say one hole brings 60 a minute, and the lamp catches a third. In a dark stripe the seen ones bring a third of 120, which is 40, and the unseen ones bring nothing. In a bright stripe it is 40 again, plus two thirds of 240, which is 160. Together 200.",
      "Turning the lamp down does not make each electron a little bit seen. It makes the first group smaller.",
    ],
    see: {
      demo: { plot: "whichhole" },
      guess: "At 0% the dark stripe beside the middle is empty, and at 100% it is as good as gone. How large must the share be for the dark stripe to get half as many electrons as the middle: 30%, 50% or 70%? Guess, and then move the slider.",
      saw: "It takes about 70%. The middle is then down to about 2.5, and the dark stripe has come up to about 1.25. The unseen ones, less than a third, still make a clear pattern on top of the plain hills. So a rather bright lamp is needed to wipe out the stripes.",
    },
    plan: [
      "Make two groups: the share that is seen, and the rest.",
      "What would this spot get if all were seen? One hole plus the other.",
      "What would it get if none were seen? That is the count without a lamp.",
      "Each group gets its share of its own number. Then add.",
      "Check: the answer must lie between the two extremes.",
    ],
    say: {
      ask: "If the lamp is so dim that it misses most electrons, why don't all of them make slightly paler stripes?",
      points: ["Light comes in lumps, so a dim lamp sends fewer photons and not weaker ones", "An electron meets a photon or it does not", "Those that met one behave like pellets, the others make perfect stripes", "The film shows both groups on top of each other"],
      model: "Light comes in lumps. A dim lamp does not touch every electron a little. It hits some of them fully and misses the others. The ones that were hit have left a trace and land like pellets. The ones that were missed have left no trace at all, so they make stripes as clear as ever. On the film the two groups lie on top of each other, and that looks like paler stripes. But no single group has pale ones.",
    },
    step: "Can we look more gently?",
    make: lampProblem,
  },
  {
    id: "gentle-light", name: "Too coarse or too rough",
    spot: "Light with a certain wavelength is to show which hole an electron took, and you are asked about its push, its blur, or what becomes of the stripes.",
    teach: [
      "Find out in the dark where a feather lies on a table. You may throw tennis balls at it, or peas. Tennis balls blow it away, so you try peas. But suppose that nature ties the two things together in an odd way: the gentler the throw, the larger the ball must be. In the end the ball is so gentle that the feather stays, and so large that you cannot say where it hit.",
      "Light is like that. One photon pushes with p = h/λ, so a long wave pushes gently. But a flash is a blur about λ wide, so a long wave shows the place only roughly. One and the same number, λ, makes the push small and the blur large.",
      "Let the holes be 500 nm apart. With λ = 100 nm the blur is small, and you see the hole. The push is then worth 5 stripes, so the electron may land anywhere. With λ = 2,000 nm the push is worth only a quarter of a stripe, and the pattern survives. But the blur is four times as wide as the distance of the holes.",
      "How many stripes the push is worth comes out as d/λ, always, whatever the speed of the electrons. When λ gets smaller than d, you begin to see the hole. At the same moment the push becomes larger than a stripe.",
    ],
    see: {
      demo: { plot: "flashcount" },
      guess: "Put a detector beside each hole to catch the flashes. With short waves each flash reaches the detector of its own hole. The longer the waves, the wider the blur, and the more flashes end up in the wrong detector. The slider says how many. At 50% a flash tells nothing about the hole. Where will the stripes be at full strength? And how much of them do you expect at 10%, when nine of ten flashes still name the right hole?",
      saw: "At 0% the hole is known every time, and the total is a plain hill. At 50% the hole is lost, and the stripes are back at full strength. At 10% there are 60% of the stripes left, more than most people guess. So one can have a little of both, but never the hole for certain and full stripes at once.",
    },
    plan: [
      "Compare the wavelength λ with the distance d between the holes.",
      "λ much smaller than d: the hole is seen. λ much larger: one blur over both.",
      "The push is h/λ, with λ in meters.",
      "To see what the push does, divide it by the momentum of the electron. That is the angle.",
      "Compare with the angle between two stripes. The push is worth d/λ stripes.",
    ],
    say: {
      ask: "Why not use light so soft that it does not disturb the electron, and see the hole anyway?",
      points: ["Weaker light only means fewer photons, not softer ones", "A softer photon has a longer wave", "A flash of long waves is a wide blur", "When it is soft enough for the stripes, the blur covers both holes"],
      model: "Turning the lamp down does not make the photons softer, there are only fewer of them. To get softer photons I must take light with a longer wave, because the push is h divided by the wavelength. But a flash that is seen with such light is a blur about as wide as the wave. By the time the push is soft enough to spare the stripes, the blur is wider than the distance between the holes, and I can no longer tell which one it was.",
    },
    step: "Can we look more gently?",
    before: { lesson: "diffraction", what: "why no lens can make a flash sharper than about one wavelength" },
    make: photonProblem,
  },
  {
    id: "add-or-square", name: "Add first or square first?",
    spot: "Amplitudes or chances for two or more ways are given, and you are asked for the chance of the whole event.",
    teach: [
      "Two people carry sand to your garden, one by the front gate and one by the back gate. Next morning there is sand from both, and the piles add. Now two people write on the same bank account, one puts money in and the other takes it out. Next morning you find only the difference. Both are adding. What differs is what gets added.",
      "In quantum mechanics it works like the bank account, as long as nothing anywhere tells the ways apart. Each way has an amplitude, with a sign or a direction. Add them all, and square the result. With 0.5 and −0.3 that gives 0.2, and the chance is 0.04.",
      "If something does tell the ways apart, there are two events with different endings. Then it works like the sand. Each ending has its own chance, 0.25 and 0.09, and these add to 0.34. Chances are never below zero, so nothing cancels.",
      "With more than two ways, sort them first. Ways with the same ending belong into one account: add, then square. Then put the endings side by side and add their chances.",
    ],
    plan: [
      "Do you have amplitudes or chances? The amplitude is the root of the chance.",
      "Sort the ways by their endings. Is the world exactly the same after two of them?",
      "Within one ending, add the amplitudes with their signs, and then square.",
      "Add the chances of the different endings.",
      "Check that the chance lies between 0 and 1.",
    ],
    say: {
      ask: "When do I add the chances, as with dice, and when do I add something else?",
      points: ["If something records the way, or could tell it, add the chances", "If nothing anywhere tells the ways apart, add the amplitudes first and square the sum", "Amplitudes can have opposite signs, so they can cancel", "Whether anybody looks does not matter"],
      model: "I ask whether the world ends up the same whichever way it went. If there is any trace that differs, even one flipped atom, these are different events, and I add their chances as with dice. If there is no difference at all, it is one event with two ways. Then I add the amplitudes, which can have opposite signs, and square the sum. So two ways that are each possible can together give a chance of zero.",
    },
    step: "The rules",
    before: { lesson: "probability", what: "what a chance is, and when the chances of different cases add" },
    make: rulesProblem,
  },
  {
    id: "any-record", name: "Could anything tell the way?", concept: true,
    spot: "A marker, a lamp, a gas or a changed particle might show which way it went, and you are asked whether there are stripes.",
    teach: [
      "A burglar can come in by the door or by the window. Nobody saw him. But if he came by the window, there is one scratch on the frame. The scratch is there whether the police come today, next year or never. In this sense the way is known to the world, though not to any person.",
      "For electrons this is all that counts. Go through the whole world after way 1 and after way 2, down to the last atom. Is there any difference? A flipped magnet, a photon that flew off from another place, a molecule of air pushed aside? Then the two endings are different, and different endings never cancel. No stripes.",
      "If there is no difference at all, the amplitudes add, and there are stripes. It does not matter how hard somebody stares, how large the thing is, or how strong the lamp was that missed it.",
      "That it is the record and not the push was shown with atoms in 1998. A tiny switch inside them was turned by microwaves, with hardly any push. That alone took the stripes away.",
    ],
    see: {
      demo: { widget: "slits" },
      guess: "Press Watch the holes and turn your head away. Send 500 without looking, and then look at the screen. In this experiment the lamps were on, but you did not watch. Will there be stripes?",
      saw: "No stripes, only a broad hill. What takes them away is the lamp at the holes, and it does not care whether you look. Press Stop watching and send 500 once more with your eyes shut, and the stripes are there. Your looking has no part in it either way.",
    },
    plan: [
      "Write down the world after way 1, with everything the particle has touched and with the particle itself.",
      "Write down the world after way 2.",
      "Any difference, however small: square first, no stripes.",
      "No difference at all: add first, stripes.",
      "Do not ask who looked, how large the mark is, or what happens to it later.",
    ],
    say: {
      ask: "Do electrons behave differently because a conscious person observes them?",
      points: ["No person is needed. A lamp in a locked room takes the stripes away just as well", "What matters is whether anything in the world ends up different for the two ways", "A photon, an atom or a flipped magnet is enough", "Staring in the dark changes nothing"],
      model: "No. In a locked room with the lamp on there are no stripes, though nobody looks. In the dark there are stripes, however hard I stare. What counts is whether the electron leaves a trace that differs for the two ways. That can be a photon that bounced off, or a single atom that was moved. \"Observe\" is an unlucky word for it. \"Leave a trace\" would be better.",
    },
    step: "The rules",
    make: fromCases(RECORDS),
  },
  {
    id: "size-of-h", name: "The limit set by h",
    spot: "Place and momentum are to be known together, a thing has a wavelength, or a wall gets a kick that is to give away the hole.",
    teach: [
      "Take a photograph of a swing. With a short flash you see exactly where it is, and nothing about how it moves. With a long exposure you see from the smear how it moves, and no longer where it is. For the swing this is only a matter of the camera. For very small things nature herself has set such a trade.",
      "The terms of the trade are one number, h = 6.6 × 10⁻³⁴. The spread in the place times the spread in the momentum is at least about h. Shut an electron into an atom, 10⁻¹⁰ m wide, and its momentum is spread by 6.6 × 10⁻²⁴. For so light a thing that means speeds of thousands of kilometers a second.",
      "The same number says how long the waves of things are: λ = h/p. For the electron in the atom the wave is as long as the atom. For a golf ball it is a billion billion times shorter than a proton is wide. The rules are the same. Only h is tiny next to everything a golf ball does.",
      "And the limit has a job. Whoever wants to read the hole from the kick to the wall must know the wall's momentum very well. Then its place is uncertain, by just the distance from one stripe to the next. Without the limit the hole and the stripes could be had together, and the rules would contradict each other.",
    ],
    see: {
      demo: { plot: "opening" },
      guess: "The same limit can be seen when a beam goes through one narrow opening. The opening says where each particle is, sideways. The width of the beam behind it says how large its sideways momentum may be. Set the width to 10 wavelengths, then to 5. Will the beam behind it get narrower or wider? And what happens to width times angle?",
      saw: "The first darkness moves from 5.7° out to 11.5°, twice as far. A place known twice as well costs twice the spread sideways. The product stays the same: 10 × 5.7 is 57, and 5 × 11.5 is about the same. This fixed product is the uncertainty principle at work.",
    },
    plan: [
      "Turn everything into meters, kilograms and seconds.",
      "For the wave of a thing: momentum p = m v first, then λ = h/p.",
      "For the limit: the unknown spread is h divided by the known one.",
      "For a speed, divide the spread in momentum by the mass.",
      "Compare with something: an atom 10⁻¹⁰ m, a proton 10⁻¹⁵ m, a stripe λ L/d.",
    ],
    say: {
      ask: "If electrons make stripes, why don't tennis balls that fly through two windows?",
      points: ["The rules are the same for both", "The wavelength is h divided by the momentum, and a ball has a huge momentum", "So its stripes are closer together than anything can measure", "Every counter shows the average, and the average is plain adding"],
      model: "By the rules they do. But the wavelength is h divided by the momentum. A tennis ball has so much momentum that its wave is a billion billion times smaller than a proton. The stripes would be just as absurdly close together. Whatever I use to catch the balls covers an unimaginable number of bright and dark stripes at once and shows their average. That average is the plain sum of the two windows, as I know it from daily life.",
    },
    step: "Can we cheat with a rolling wall?",
    make: limitProblem,
  },
  {
    id: "only-odds", name: "Only the odds are fixed", concept: true,
    spot: "One electron, photon or atom does this and another one does that, though both began alike. What can be foretold, and what not?",
    teach: [
      "Ask a baker how many rolls will be sold tomorrow, and the answer is quite good. Ask whether you, personally, will buy one, and the baker can only guess. For the baker that is ignorance: you know very well whether you are hungry. The question is whether an electron, too, knows something that we do not.",
      "People have tested this. Suppose that each electron or photon carries a note from the start, and that nothing far away can change it at once. Then certain counts have an upper limit. The measured counts lie above it. So most physicists think that there is no note. The place is not hidden. It is not settled yet.",
      "This does not make the rules vague. The amplitude can be worked out for every place, as exactly as you like, and its square is the chance. Send a million electrons, and the shares come out as calculated. Send one, and you have a chance for each place and no more.",
      "So the same start gives the same odds. It does not give the same end. A single dot can neither prove nor refute the theory. Only many can.",
    ],
    see: {
      demo: { widget: "slits" },
      guess: "Before each press of Send one, write down whether the electron will land left or right of the middle. Do this ten times. How often will you be right? Then make another guess: what will the screen look like after two times 500?",
      saw: "For single electrons you were right about half the time, as with a coin, and practice does not help. For the thousand you could be sure of the stripes, of where they are and where nothing lands. The single dot is chance, and the pattern is a law.",
    },
    plan: [
      "Is the question about one event or about many?",
      "One: only the chance can be given. The same start may end differently.",
      "Many: the shares come close to the chances, never quite exactly.",
      "Do not look for a hidden difference, and do not expect anything to be made up for later.",
    ],
    say: {
      ask: "Isn't quantum chance just like a die: if we knew everything about the throw, we could calculate it?",
      points: ["A die follows from how it is thrown, and we only do not know that well enough", "Electrons that start in exactly the same way still end differently", "Hidden notes would keep certain counts below a limit, and the measurements go above it", "What is fixed are the odds, and these very exactly"],
      model: "For a die, yes. How it falls follows from the throw, and we just do not know the throw well enough. For electrons people hoped for the same. But if each one carried a hidden note from the start, and nothing far away could change it at once, certain counts would have to stay below a limit. They were measured, and they go above it. So as far as we know nothing has settled the landing place beforehand. Only the odds are fixed, and those very exactly.",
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
        { value: 13, why: "That is simple adding of the intensities, as with pellets. Waves have the extra piece 2 a₁ a₂ cos δ.", mistake: "add-chances", work: ["3² + 2² = 13"] },
        { value: 25, why: "That is for two waves in step. The lag of 60° was left out.", mistake: "one-part-only", work: ["(3 + 2)² = 25"] },
        { value: 16, why: "The 2 in front of the last piece was left out.", mistake: "one-part-only", work: ["9 + 4 + 3 × 2 × 0.5 = 16"] },
        { value: 7, why: "The last piece got the wrong sign. The cosine of 60° is above zero, so the waves help each other.", mistake: "lost-sign", work: ["13 − 6 = 7"] },
        { value: 4.36, why: "That is the height of the two together. The intensity is its square.", mistake: "stopped-early", work: ["√19 = 4.36"] },
      ],
      solution: ["The rule for two waves is a₁² + a₂² + 2 a₁ a₂ cos δ.", "The squares: 3² + 2² = 9 + 4 = 13. This is what each wave gives by itself.", "The extra piece: 2 × 3 × 2 × cos 60° = 12 × 0.5 = 6. At 60° the second wave still helps the first.", "Together 13 + 6 = 19."],
      sense: "It lies between 1, for half a wave apart, and 25, for in step. And it is above 13, as it must be for a lag below 90°.",
    },
    // Close hole 2, and some dark places get brighter. What does that tell you?
    isz8ds: {
      idea: "two-open-holes", level: 2, options: [{ mistake: "pieces-or-crowd", work: ["Hole 2 is closed, so nobody is there to push the others aside."] }, null, { mistake: "pieces-or-crowd", work: ["It needs both holes, so it must go through both."] }],
      solution: ["Suppose each electron took one hole and noticed nothing of the other.", "Then a dark place gets those from hole 1 plus those from hole 2. Closing hole 2 could only make it darker.", "But it gets brighter. So the supposition is wrong.", "What works: each way has an amplitude. At the dark place the two point against each other, and with one hole closed nothing cancels the other one."],
      sense: "It is a clean argument. It uses only counts, and no picture of what an electron looks like.",
    },
    // Dark spot, 40 a minute with one hole open, a quarter are caught.
    "1yz2mbu": {
      idea: "seen-and-unseen", level: 1,
      typed: [
        { value: 80, why: "That would be right if the lamp caught every electron. Three quarters go by unseen, and they still avoid this spot.", mistake: "all-or-nothing", work: ["40 + 40 = 80"] },
        { value: 10, why: "You counted one hole. The seen ones come by either hole, so both count.", mistake: "one-part-only", work: ["0.25 × 40 = 10"] },
        { value: 60, why: "You gave the 80 to the unseen three quarters. They are the ones that make the dark stripe.", mistake: "upside-down", work: ["0.75 × 80 = 60"] },
        { value: 0, why: "The unseen ones still avoid the spot. But the quarter that was seen does not.", mistake: "all-or-nothing", work: ["The lamp is only dim, so nothing changes."] },
        { value: 40, why: "That is what one hole gives alone. Here both are open, and most electrons are not seen.", mistake: "one-part-only", work: ["One hole: 40"] },
      ],
      solution: ["Make two groups: a quarter is seen, three quarters are not.", "The unseen ones left no trace. They make stripes as before, and here that means none.", "If all were seen, they would behave like pellets: 40 + 40 = 80 a minute.", "Only a quarter is, so 0.25 × 80 = 20 a minute."],
      sense: "Without a lamp 0, with a strong one 80. A lamp that catches a quarter goes a quarter of the way.",
    },
    // Why does watching destroy the stripes?
    "181p7rd": {
      idea: "gentle-light", level: 2, options: [null, { mistake: "people-matter", work: ["Being watched makes them behave."] }, { mistake: "better-tool", work: ["With a finer lamp both should be possible."] }],
      solution: ["To see an electron at a hole, light has to bounce off it. One photon is the least there is, and it pushes with h/λ.", "To push less, one must take a longer wave. But then the flash is a blur about λ wide.", "When λ is larger than the distance of the holes, the blur covers both. The stripes return, and the hole is lost.", "So whatever shows the hole also wipes out the stripes. It has nothing to do with people."],
      sense: "Go through the extremes. Very short waves: the hole is clear, and the pattern is gone. Very long waves: the pattern is clear, and the hole is gone.",
    },
    // Two ways have amplitudes 3 and 4, in step.
    "68uzt6": {
      idea: "add-or-square", level: 1,
      typed: [
        { value: 25, why: "You squared first and then added. That is right only when something tells the ways apart.", mistake: "add-chances", work: ["3² + 4² = 9 + 16 = 25"] },
        { value: 7, why: "7 is the amplitude for both ways together. The chance goes as its square.", mistake: "stopped-early", work: ["3 + 4 = 7"] },
        { value: 5, why: "That is the long side of a triangle with the sides 3 and 4. In step the two arrows lie in one line, so they add plainly.", mistake: "one-part-only", work: ["√(3² + 4²) = 5"] },
        { value: 1, why: "That is for amplitudes that point against each other. These are in step.", mistake: "lost-sign", work: ["(4 − 3)² = 1"] },
      ],
      solution: ["Nothing tells the two ways apart, so it is one event with two ways.", "Then the amplitudes add first. In step they point the same way: 3 + 4 = 7.", "The chance goes as the square: 7² = 49."],
      sense: "With a record of the way it would be 25. In step the two ways help each other, so it must be more than that.",
    },
    // Each electron that passes hole 1 flips a tiny magnet, and nobody checks.
    a0b13n: {
      idea: "any-record", level: 1, options: [{ mistake: "people-matter", work: ["What nobody knows cannot matter."] }, { mistake: "record-ignored", work: ["A tiny magnet is hardly there."] }, null],
      solution: ["Compare the world after the two ways. By hole 1, the first magnet is flipped. By hole 2, the other one is.", "So there are two different endings, and one could tell the way at any time afterwards.", "Different endings do not cancel. The chances add: P = |φ₁|² + |φ₂|².", "That is a plain hill without stripes, whether anybody reads the magnets or not."],
      sense: "If it mattered whether somebody reads them, reading them a year later would have to move dots on a film that is long finished.",
    },
    // What if someone beat the uncertainty principle?
    "12k6gfg": {
      idea: "size-of-h", level: 2, options: [{ mistake: "only-small", work: ["It is a rule for electrons, so other things are not affected."] }, null, { mistake: "better-tool", work: ["Less uncertainty, more exact theory"] }],
      solution: ["Put the wall with the holes on rollers. The kick to the wall differs for the two holes by p d/L.", "To read the hole from it, the wall's momentum must be known that well. The limit then makes its place uncertain by h L/(p d) = λ L/d, one whole stripe. So the pattern is smeared out.", "If someone beat the limit, both the kick and the place of the wall would be sharp.", "Then the hole would be known and the stripes would still be there. The rules say that this cannot be. So the theory would fall."],
      sense: "Notice that it was the wall that had to obey the limit, not the electron. A single thing that escaped it would be enough to break everything.",
    },
    // Two electrons leave in exactly the same way and land at different places.
    "7gfn5k": {
      idea: "only-odds", level: 1, options: [{ mistake: "same-start-same-end", work: ["Different ends must have different causes."] }, null, { mistake: "same-start-same-end", work: ["It could not say where the second one lands, so it is wrong."] }],
      solution: ["What do the rules give? An amplitude for each place, and its square is the chance to land there.", "Both electrons started alike, so both have the same chances.", "Two tries with the same chances can come out differently, as with two throws of a coin.", "The difference to the coin: as far as we know, nothing hidden has settled it beforehand. Only with many electrons do the shares come out as calculated."],
      sense: "Send a thousand and you can be sure of the stripes. Send one and you can only bet.",
    },
  },
};
