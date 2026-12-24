/** Harmonics: what the coach knows about the lesson. See README.md in the folder above. */
import { usable } from "../build";
import type { Random } from "../random";
import { area, fromCases, slope, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake, Value } from "../types";
import { capital, num, PEOPLE, raised, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "wrong-falloff", habit: "scaling", name: "Let the tones fade the wrong way",
    thinking: "How strong a tone is depends on its number n, and here the n went in too often, too seldom or not at all. One shape has 1/n in its recipe and the next one 1/n², so they are easily swapped.",
    why: [
      "Try to draw the two shapes in one stroke. At the corner of a triangle the pencil only has to turn. At the jump of a square wave it has to be at the bottom and at the top at the same moment. That is much harder, and it takes much more of the fast tones.",
      "In numbers: in a wave with jumps the ninth tone still has 1/9 of the strength of the first. In a wave with mere corners it has 1/81, and nobody misses it.",
    ],
    fix: "Look at the shape first. A jump gives 1/n, a corner without a jump gives 1/n². Then put in the n of the very tone that is asked for.",
    always: "Jump: 1/n. Corner: 1/n². Decide which one before you calculate.",
  },
  {
    id: "wrong-row", habit: "limits", name: "Took the wrong row of tones",
    thinking: "Some waves have every tone in their row, 1, 2, 3, 4 and so on. Others have gaps, and the gaps are not always in the same place. You counted a tone that this sound does not have, or left out one that it has.",
    why: [
      "The second half of a square wave is its first half turned over. A tone with two cycles in a period does exactly the same in both halves. Whatever it improves in one half it spoils in the other, so its amount is zero. The same goes for 4, 6 and 8.",
      "With a plucked string your finger decides. A mode that stands still at that place cannot be pulled aside there. Pluck somewhere else, and other modes are missing.",
    ],
    fix: "Before you use a harmonic, ask whether this wave has it at all. A square wave has only the odd ones. A plucked string lacks those with a node at your finger.",
    always: "First ask which tones are there, then how strong they are.",
  },
  {
    id: "wrong-average", habit: "part", name: "Lost or mixed up an average",
    thinking: "A few small numbers do the work here: 2/π for a hump of a sine, ½ for a squared sine, another ½ if something lasts only half of the time, and a doubling at the end. One of them was left out, went in once too often or took the place of another.",
    why: [
      "Take the numbers 1, 0, −1, 0, a wave in four steps. Their squares are 1, 0, 1, 0, and the average of those is ½. So a tone of strength 1, multiplied by itself, leaves ½ and not 1. That is why the average must be doubled.",
      "A single hump is something else. Heap up sand in the shape of a sine hump and level it off, and it fills 2/π, or 64 percent, of its height. That number belongs to a steady level multiplied by a sine.",
    ],
    fix: "Say what you are averaging: a hump gives 2/π, a squared sine gives ½. Then double, except for the steady part a₀.",
    always: "Hump 2/π, square ½, and double at the end.",
  },
  {
    id: "square-lost", habit: "scaling", name: "Got the square wrong",
    thinking: "The strength of a tone, its energy, and the new tones it makes do not grow together. Twice the strength means four times the energy, and new tones four times as strong. One of these squares was left out, or went in once too often.",
    why: [
      "Make a tone twice as strong. The air now moves twice as far, and it is pushed twice as hard. Twice the push over twice the way is four times the energy.",
      "A bent answer, e x², does the same. With x = 1 it gives e, with x = 2 it gives 4e, and with x = 3 it gives 9e.",
    ],
    fix: "Ask what the question is about: strength, energy or a new tone. For the last two, square the strengths first, and only then add or compare.",
    always: "Energy and new tones: square first, then add or compare.",
  },
  {
    id: "share-of-rest", habit: "part", name: "Took the wrong whole",
    thinking: "The question points at one part, and then the whole is easy to misjudge. Something was missing from your whole, or too much was in it, or you gave what belongs to the others.",
    why: [
      "You eat three slices of a cake that was cut into four. That is 3 out of 4, or 75 percent. Divide by the one slice that is left, and you get 300 percent. Nobody can eat three cakes out of one.",
      "The part you ask about belongs to the whole as well. So it stands above the line and also in the sum below it.",
    ],
    fix: "First add up all that belongs to the whole: every tone, and the steady part if the question counts it. Then divide the part you want by this sum.",
    always: "Part over whole, and the part is inside the whole.",
  },
  {
    id: "look-of-curve", habit: "names", name: "Judged by the look of the curve",
    thinking: "On a screen you see one curve, and its shape and its height catch the eye. So it seems that they tell how strong a tone in it is, or how it sounds. The tones themselves are hidden.",
    why: [
      "Watch three runners with steps of different length. From their feet comes a pattern of taps, and it changes completely if one of them starts half a step later. Yet nobody runs faster or slower than before.",
      "It is the same with tones. Shift them, and the curve changes, while each tone keeps its strength. And in a square wave of height 1 the first tone has the strength 1.27, more than the square wave itself ever reaches.",
    ],
    fix: "Go from the curve to the list: which tones are there, and how strong is each? Heights count from the middle line of the wave.",
    always: "Ask for the list of tones, not for the look of the curve.",
  },
  {
    id: "pitch-mixed", habit: "names", name: "Mixed up pitch, loudness and character",
    thinking: "Pitch, loudness and character all reach your ear together, as one sound. So it is easy to give one of them the job of another.",
    why: [
      "Sing one note, first as \"ah\" and then as \"ee\", first softly and then loudly. Everything about the sound changes except the pitch. So the pitch must depend on something of its own.",
      "The pitch is how often the whole pattern comes back. The loudness is how large the pattern is. The character is what happens within one pattern, and that is the list of harmonics.",
    ],
    fix: "Ask three separate questions: how often does it repeat, how large is it, and which harmonics are in it?",
    always: "Repeats: pitch. Size: loudness. Recipe: character.",
  },
  {
    id: "ground-tones-only", habit: "part", name: "Used only the lowest tones",
    thinking: "A note is called by one number, such as 200 Hz, so it seems to be one tone. The harmonics above it are not mentioned in the question, and they are easy to forget.",
    why: [
      "Strings of 200 and 300 Hz are 100 Hz apart. Nothing in these two numbers could waver slowly. Yet a tuner hears a slow waver as soon as the pair is a little off. It comes from tones near 600 Hz, which both strings make.",
      "Every string sounds its whole row: 200, 400, 600, 800 and more. Two notes meet somewhere in these rows, far above the tones that gave them their names.",
    ],
    fix: "Write out the row for each note, five or six numbers. Then see which two are meant.",
    always: "One note is a whole row. Write the row down first.",
  },
  {
    id: "average-tone", habit: "adding", name: "Expected the tone in the middle",
    thinking: "Two close tones sound like one tone in the middle that swells and fades. You know that from the lesson on beats. So the average seems to be what mixing makes.",
    why: [
      "The tone in the middle is only another way to write the two that are already there. Hang up a row of tuning forks and play 500 and 700 Hz together. The forks for 500 and 700 hum along. The fork for 600 stays silent.",
      "What a bent answer adds is a product, and a product of two tones splits into their sum and their difference. An average never turns up.",
    ],
    fix: "For new tones write three things: twice each tone, the sum, and the difference.",
    always: "New tones are doubles, sums and differences, never the average.",
  },
  {
    id: "always-linear", habit: "limits", name: "Took the answer to be in proportion",
    thinking: "Sounds pass through each other and come out unchanged. Two people can talk at once, and no third voice appears. So it seems that tones can never make a new one.",
    why: [
      "Turn a small radio up as far as it goes. A clear voice becomes harsh. That harshness is made of high tones that nobody sent. The loudspeaker made them, because it could not move as far as it was told to.",
      "Tones leave each other alone only if twice the push gives exactly twice the answer. In air at normal loudness that is very nearly so. In a loudspeaker at its limit, or in a crystal in strong laser light, it is not.",
    ],
    fix: "Ask whether twice the push gives exactly twice the answer. If it does not, expect doubles, sums and differences.",
    always: "Not in proportion? Then new tones come out.",
  },
  {
    id: "upside-down", habit: "sums", name: "Went the opposite way",
    thinking: "You had the right numbers and knew that they belong together. Then one of them went to the wrong side: multiplied instead of divided, or added instead of taken away.",
    why: [
      "Think of real strings. The long ones of a double bass sound low, and the short ones of a violin sound high. So what swings twice as often belongs to half the length, not to twice the length.",
      "The same test works everywhere. Make one number much larger, and ask in words whether the answer should grow or shrink. Then see what your formula does.",
    ],
    fix: "Before you calculate, say which way the answer has to go: up or down, more or less.",
    always: "Say \"up\" or \"down\" first, then calculate.",
  },
  {
    id: "soft-or-deep", habit: "everyday", name: "Judged by what is hard to hear",
    thinking: "Something very soft or very deep seems difficult to catch, and a short click seems like nothing much. So you judged by how the sound feels to your ear.",
    why: [
      "Say \"mmm\" and then \"sss\" into an old telephone, equally loud. The \"mmm\" arrives well. The \"sss\" sounds more like \"fff\", because the line cuts off everything above about 3,400 Hz. Loudness has nothing to do with it.",
      "A soft tone needs a sensitive microphone, not a fast one. A click is over in a thousandth of a second. A thing that changes so quickly cannot be put together from slow waves.",
    ],
    fix: "Ask how suddenly the pressure changes. The more sudden, the higher the tones that are needed.",
    always: "Sudden needs high. Soft or deep does not.",
  },
  {
    id: "strong-wins", habit: "cause", name: "Did not let the other tones cancel",
    thinking: "The other tones are in the wave as well, and some of them may be strong. It is hard to believe that multiplying and averaging wipes them out completely. So it seems that they still count, or that something has to make them weak first.",
    why: [
      "Take two rhythms in four beats: A is 1, 1, −1, −1 and B is 1, −1, 1, −1. Make B a hundred times as strong and multiply it by A. You get 100, −100, −100, 100. None of that is small, and still it adds up to exactly zero.",
      "Now A times A: 1, 1, 1, 1. That can never cancel, however weak A is. What decides is whether the products change their sign.",
    ],
    fix: "Ask of each product: does it lie above zero as much as below? Then it leaves nothing, whatever its size.",
    always: "Other tones cancel. They are not made weaker.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you found is true, and you needed it on the way. It took some work, so it feels like the answer. But the question asks for something a step further on, or for a neighbor of it.",
    why: [
      "In the lesson the third harmonic of one string is 600 Hz and the second of the other is 602 Hz. Nobody hears 602 beats a second. The beats are the difference, and that is one more step.",
      "Or take a string plucked at one third. The sine of 60° says how far the first mode swings at your finger. That is not yet its strength.",
    ],
    fix: "Say in words what your number is. Then read the last sentence of the question again and see whether it wants the same thing.",
    always: "Name your number, then compare it with the question.",
  },
  {
    id: "node-or-hump", habit: "picture", name: "Mixed up where a mode swings and rests",
    thinking: "Each mode stands still at some places and swings widely at others, and the place you pluck decides. You thought of the right mode, but not of how much it moves at just that place.",
    why: [
      "Think of a door. Push at the handle, and it swings open. Push at the hinge, and nothing happens, however hard you push. For a mode the nodes are the hinges.",
      "A mode with four humps has its nodes at 1/4, 1/2 and 3/4 of the string. At 1/8 it is in the middle of a hump, and that is the handle: there the same pull starts it best. Close to the end it moves a little, so it is started a little.",
    ],
    fix: "Draw the mode as humps along the string and mark the place of the finger. On a node it is not started. On top of a hump it is started best.",
    always: "Node at your finger: silent. Hump at your finger: loud.",
  },
  {
    id: "added-plainly", habit: "adding", name: "Added plainly",
    thinking: "Two numbers belong together, so you added them. For prices, and for lengths along one road, that is right. But ratios multiply, strengths that peak at different moments go together like the sides of a right triangle, and wavelengths do not add at all.",
    why: [
      "Go up three octaves. Each one doubles the frequency: 2 × 2 × 2 = 8 times. Adding would give 6. On the piano you walk up by equal steps, but every step multiplies.",
      "A cosine and a sine of the same tone peak a quarter of a cycle apart. When one is at the top, the other is at zero. So strengths of 3 and 4 never add to 7. Together they reach 5, the long side of the triangle.",
    ],
    fix: "Multiply ratios. Put a cosine and a sine together with Pythagoras.",
    always: "Ratios multiply. Cosine and sine: square, add, root.",
  },
];

const PI = Math.PI, sin = Math.sin, cos = Math.cos, rad = PI / 180;
const NTH = ["zeroth", "first", "second", "third", "fourth", "fifth", "sixth", "seventh", "eighth", "ninth", "tenth", "eleventh", "twelfth", "thirteenth", "fourteenth", "fifteenth"];
/** "sin 3ωt" and "cos ωt". */
const wave = (kind: "sin" | "cos", n: number) => `${kind} ${n === 1 ? "" : n}ωt`;
/** How much of tone n is in a wave that repeats after t = 1, by multiplying, averaging and doubling. */
const amount = (f: (t: number) => number, n: number, kind: (x: number) => number = sin) => 2 * area((t) => f(t) * kind(2 * PI * n * t), 0, 1, 3600);
/** The strength of tone n, whenever it peaks. */
const strength = (f: (t: number) => number, n: number) => Math.hypot(amount(f, n), amount(f, n, cos));
/** What stands below the line in the strength of tone n. */
const under = (n: number) => (n === 1 ? "π" : `(${n} × π)`);
const label = (value: number, unit: string) => (unit === "%" ? `${num(value)}%` : `${num(value)} ${value === 1 ? unit.replace("beats", "beat") : unit}`.trim());
/** A question about a number: to type, or with choices. Among the choices the right one is now the smallest, now the largest, now in between. */
const either = (r: Random, unit: string, hint: string, made: Omit<Made, "typed">): Made => {
  if (r.chance(0.5)) return { ...made, typed: { unit, hint } };
  const wrong = usable(made).map((w) => ({ ...w, text: label(w.value as number, unit) })), right = made.right.value as number;
  const low = wrong.filter((w) => (w.value as number) < right), high = wrong.filter((w) => (w.value as number) > right);
  const ways = [0, 1, 2, 3].filter((n) => n <= low.length && n + Math.min(high.length, 3 - n) >= 2);
  const n = ways.length ? r.pick(ways) : 0, kept = new Set([...low.slice(0, n), ...high.slice(0, 3 - n)]);
  return { ...made, right: { ...made.right, text: label(right, unit) }, wrong: ways.length ? wrong.filter((w) => kept.has(w)) : wrong };
};
type Wrong = [value: Value, why: string, mistake: string, work: string[]];
const wrongs = (...list: (Wrong | false)[]): Made["wrong"] => list.flatMap((w) => (w ? [{ value: w[0], why: w[1], mistake: w[2], work: w[3] }] : []));

/** A square wave: high in the first half of the period, low in the second. */
const square = (t: number) => ((t % 1) + 1) % 1 < 0.5 ? 1 : -1;
/** A string of length 1, pulled aside by 1 at the place d. */
const plucked = (d: number) => (x: number) => (x < d ? x / d : (1 - x) / (1 - d));
const modeOf = (d: number, n: number) => 2 * area((x) => plucked(d)(x) * sin(n * PI * x), 0, 1, 3600);

const STRINGS = [["guitar", 65], ["violin", 33], ["cello", 69], ["double bass", 106], ["ukulele", 38], ["banjo", 67], ["bass guitar", 86], ["mandolin", 35]] as const;
const INTERVALS = [["fifth", 2, 3], ["fourth", 3, 4], ["major third", 4, 5], ["minor third", 5, 6], ["major sixth", 3, 5]] as const;

const ideas: Idea[] = [
  {
    id: "same-note", name: "What makes a note sound as it does", concept: true,
    spot: "The question is about pitch, loudness or the character of a sound: why two instruments differ, what the ear notices, or what is left when some tones are missing.",
    teach: [
      "Drum a little pattern on the table: long, short, short. Repeat it again and again. You can change three things. You can repeat it faster. You can drum harder. Or you can take another pattern. A note is the same thing, only hundreds of times a second. How often the pattern comes back is the pitch, how hard you drum is the loudness, and the pattern itself is the character.",
      "There are two ways to tell a friend about the pattern. You can draw the curve. Or you can give a list: this much of the first harmonic, this much of the second, and so on. The two are not equally good. Your ear works like the list. It notices how strong each tone is, and it hardly notices when each one peaks. So curves that look quite different can sound the same.",
      "The pitch does not sit in the lowest tone. Let three lamps blink 3, 4 and 5 times a second. All three flash together once a second, though none of them blinks once a second. In the same way tones of 300, 400 and 500 Hz make a pattern that comes back 100 times a second, and you hear a note of 100 Hz.",
    ],
    see: {
      demo: { plot: "timbre" },
      guess: "Shift the higher tones to 90° and look at the average of the square, which stands for the energy. Will it go up, go down or stay, now that the curve looks so different?",
      saw: "It stays at 0.80 for every shift. The curve gets other bumps, but each tone is as strong as before. The list is the same, and the list is what your ear goes by.",
    },
    plan: [
      "Ask how often the whole pattern repeats. That is the pitch, even if no tone of that frequency is in it.",
      "Ask how large it is. That is the loudness.",
      "Ask for the list: how strong is each harmonic compared with the others? That is the character.",
      "When each tone peaks changes the curve. For the ear you can leave it out, almost always.",
    ],
    say: {
      ask: "The tiny speaker of my phone cannot make tones below 300 Hz. Why does my grandfather's voice still sound low?",
      points: ["His voice is a whole row of harmonics", "Several of them are above 300 Hz and get through", "Together they still repeat as often as his vocal cords open", "The pitch is how often the pattern repeats"],
      model: "His voice is not one tone. It is a whole row, say 120, 240, 360, 480, 600 Hz and more. The phone loses the first two, but the others get through. Together they make a pattern that still comes back 120 times a second. That is what I hear as the pitch, so the voice stays low. It only sounds thinner, because the recipe has changed.",
    },
    step: "What your ear does with it",
    before: { lesson: "modes", what: "why a string vibrates at 1, 2, 3 and more times its lowest frequency, and at nothing in between" },
    make: fromCases({
      1: [
        (r) => {
          // A flute has no notes below 262 Hz.
          const [a, b] = r.some(["flute", "violin", "clarinet", "trumpet", "guitar", "cello", "saxophone", "piano"], 2), note = r.pick([196, 220, 262, 294, 330, 392, 440].filter((f) => f >= 262 || (a !== "flute" && b !== "flute")));
          return {
            question: `A ${a} and a ${b} play the same note of ${note} Hz, equally loud. A microphone shows the wave of each on a screen. What do the two curves have in common?`,
            right: [`Both repeat ${note} times a second`, "The same note means the same pitch, and the pitch is how often the pattern comes back."],
            wrong: [["Both have the same shape", "If the shapes and so the harmonics were the same, you could not tell the instruments apart. The shape is what differs.", "pitch-mixed"], ["Nothing, because they sound different", "They differ in only one of three things. The pitch and the loudness are the same.", "pitch-mixed"], [`Both are pure tones of ${note} Hz`, `${note} Hz is only the first of a whole row of harmonics. Strings and pipes sound many at once.`, "ground-tones-only"]],
            solution: [`Same note means same pitch, so both patterns come back ${note} times a second.`, "Equally loud means that they are about equally large.", "What is left is the shape within one period, and with it the list of harmonics. That is where they differ."],
            sense: "You tell the two apart at once, so something has to be different. It is neither the pitch nor the loudness.",
            because: `Tune one of them until the beats between the two are gone. Then both must go through their pattern equally often, whatever the pattern looks like.`,
          };
        },
        (r) => {
          const [note, how] = r.pick([["A card held against the spokes of a wheel that turns fast and steadily", "the spokes come by at equal times"], ["A stick pulled along a long fence, fast and at a steady speed", "the boards come at equal times"], ["Air blown through the holes of a disk that spins steadily", "the puffs of air come at equal times"], ["A fly that beats its wings 200 times a second", "every wing beat is like the last one"]] as const);
          const [one, two] = r.some(["Gravel that slides off a truck", "The applause in a full hall", "Rain on a tin roof", "A tray of cutlery that falls down the stairs", "Dry leaves that you walk through"], 2);
          return {
            question: "Which of these gives a sound with a clear pitch?",
            right: [note, `Here ${how}, so the same pattern comes back again and again. That is a note.`],
            wrong: [[one, "Every knock comes at a random time. No pattern repeats, so this is a noise.", "pitch-mixed"], [two, "It is made of many small sounds without any order. Nothing repeats, so your ear finds no pitch.", "pitch-mixed"]],
            solution: ["A pitch is how often a pattern repeats. So look for the one sound that repeats evenly.", `${note}: ${how}.`, "In the others each small sound comes when it likes. They are noises."],
            sense: "If the even one gets faster, you hear its note rise. With the others you only hear more noise.",
            because: "Film the source and take pictures at equal times. Only here can you choose the times so that every picture looks the same.",
          };
        },
        (r) => {
          const what = r.pick(["a steady note of a violin", "a long organ note", "a held note of a trumpet", "the steady hum of a machine"]), times = r.pick(["twice", "three times", "half"]);
          return {
            question: `A recording of ${what} is played ${times} as strong as before, and nothing else is changed. What happens to its list of harmonics?`,
            right: [`Every harmonic becomes ${times} as strong`, "The whole curve is multiplied by one number, and so is every tone in it."],
            wrong: [["Only the first harmonic changes, since it makes the note", "The first one is only a part of the note. The volume knob multiplies everything.", "ground-tones-only"], [`All the harmonics move to ${times} the frequency`, "That would change the pitch. How large a wave is has nothing to do with how often it repeats.", "pitch-mixed"]],
            solution: ["Write the wave as a sum of tones, each with its strength.", "Multiply the sum by one number, and every term is multiplied by it.", `So the strengths all change alike, and the frequencies stay. It is the same note with the same character, only ${times === "half" ? "softer" : "louder"}.`],
            sense: "A violin does not turn into a flute when you turn the volume knob.",
            because: "Pick out any one tone by multiplying and averaging. The average is made from the same curve, only taller or lower, so it changes by just that number, for every tone.",
          };
        },
        (r) => {
          const p = r.pick([10, 20, 25, 50]), f0 = r.pick([200, 300, 400]), what = r.pick(["a cello", "a clarinet", "a singer", "an accordion"]);
          return {
            question: `You play a recording of ${what}, a steady note of ${f0} Hz, ${p} percent too fast. What happens to its harmonics?`,
            right: [`All their frequencies go up by ${p} percent, the strengths stay`, "The same curve runs through in less time. Every tone in it swings faster by the same factor."],
            wrong: [[`Only the first one moves, to ${num(f0 * (1 + p / 100))} Hz`, `Then the others would no longer be at 2, 3, 4 times the first. But the faster curve still repeats, so its tones must still fit.`, "ground-tones-only"], ["They stay where they are, the note is only shorter", "It is shorter, and every swing in it is shorter as well. So every tone is higher.", "pitch-mixed"]],
            solution: [`Everything in the recording takes less time, so the pattern repeats ${p} percent more often: ${num(f0 * (1 + p / 100))} Hz.`, "Each harmonic makes the same number of swings in the shorter time, so each one goes up by the same factor.", "How far the curve goes up and down has not changed, so the strengths stay."],
            sense: "That is why voices sound like chipmunks when a recording runs too fast.",
            because: "Think of the picture of the wave on a strip of paper. Pulling the strip faster under your eye does not redraw it, so the list of strengths read off it stays the same.",
          };
        },
      ],
      2: [
        (r) => {
          const f0 = r.pick([90, 100, 110, 120, 130, 150, 180, 200]), [who, what] = r.pick([["A small telephone", "the sound of a voice"], ["An old kitchen radio", "the sound of a cello"], ["A cheap loudspeaker", "the sound of a bass guitar"], ["A toy speaker", "the sound of a trombone"]] as const);
          return {
            question: `${who} plays ${what}, but it loses the two lowest harmonics. What comes out are tones of ${[3, 4, 5, 6].map((n) => num(n * f0)).join(", ").replace(/, (?=[^ ]*$)/, " and ")} Hz. Which pitch do you hear?`,
            right: [`${f0} Hz`, `All four tones go through whole cycles in 1/${f0} of a second. So the pattern still comes back ${f0} times a second.`],
            wrong: [[`${3 * f0} Hz, the lowest tone that is left`, "The pitch is not the lowest tone. It is how often the whole pattern repeats, and the pattern takes three cycles of this tone.", "pitch-mixed"], [`${num(4.5 * f0)} Hz, the average of the four`, "Nothing in this sound repeats that often. The ear does not average the frequencies.", "average-tone"]],
            solution: [`The tones are 3, 4, 5 and 6 times ${f0} Hz.`, `After 1/${f0} of a second they have made 3, 4, 5 and 6 whole cycles. All of them are back at their start together, and not earlier.`, `So the whole shape repeats ${f0} times a second, and that is the pitch, though no tone of ${f0} Hz is there.`],
            sense: "The sound is thinner than the real one, but the tune is right. That is why music works on a phone at all.",
            because: `Neighbors in the row are ${f0} Hz apart, so each pair of them beats ${f0} times a second. Every pair tells the ear the same rhythm.`,
          };
        },
        (r) => {
          const a = r.pick([0.4, 0.5, 0.6, 0.8]), b = r.pick([0.2, 0.3, 0.7]), shift = r.pick([45, 60, 90, 180]);
          return {
            question: `A computer makes two notes of 220 Hz. Both have harmonics of strength 1, ${a} and ${b}. In the second note the higher two are shifted by ${shift}°. On the screen the curves look quite different. How do they sound?`,
            right: ["Almost exactly alike", "The ear goes by the strengths, and those are the same. It hardly notices when each tone peaks."],
            wrong: [["Clearly different, since the curves are different", "The curve changes with the shift, but the list of strengths does not, and the ear works with the list.", "look-of-curve"], ["The second one sounds higher", "Both patterns repeat 220 times a second, so the pitch is the same.", "pitch-mixed"], ["The second one is softer, because some tones cancel", "Tones of different frequency never cancel for good. The average of the square is the same for both.", "look-of-curve"]],
            solution: ["Pitch: both repeat 220 times a second.", "Loudness: the energy is the sum of the squares of the strengths, and those are the same.", `Character: the strengths 1, ${a} and ${b} are the same as well.`, "Only the timing differs, and the ear almost ignores it."],
            sense: "In a room the echoes shift every tone by a different amount all the time, and yet a violin stays a violin.",
            because: "In the inner ear each tone shakes its own part of the coiled strip. A shift only means that one part starts its shaking a little later than another.",
          };
        },
        (r) => {
          const [from, to] = r.pick([["ee", "ah"], ["oo", "ee"], ["ah", "oh"], ["oh", "ee"]] as const), who = r.pick(PEOPLE), f0 = r.pick([150, 180, 220, 260]);
          return {
            question: `${who} holds a note of ${f0} Hz and changes from "${from}" to "${to}". What has changed in the sound?`,
            right: ["Which harmonics are strong and which are weak", "The vocal cords make the same row of tones as before. Mouth and throat now strengthen other ones."],
            wrong: [["How often the vocal cords open and close", "Then the pitch would change. A singer can change the vowel and keep the note exactly.", "pitch-mixed"], ["The first harmonic, the others are the same", "The character lies in the whole row. The vowels differ mostly in tones well above the first.", "ground-tones-only"], ["Only the moments at which the tones peak", "The ear hardly notices those, and you hear the change at once.", "look-of-curve"]],
            solution: [`The note stays, so the pattern still repeats ${f0} times a second, and the harmonics are still at ${f0}, ${2 * f0}, ${3 * f0} Hz and so on.`, "Tongue, lips and jaw change the shape of the hollow above the cords, and with it the modes of the air inside.", "Harmonics near these modes come out strong, the others weak. So the recipe changes, and with it the vowel."],
            sense: "Whisper the two vowels. Even without any note you can tell them apart, because the hollow is what makes the difference.",
            because: "Keep your mouth in one shape and slide the note up and down. The vowel stays the same while the pitch changes, so the two must have separate causes.",
          };
        },
        (r) => {
          const [inst, soft] = r.pick([["a violin", "a soft flute"], ["a trumpet", "a tuning fork"], ["an oboe", "a tuning fork"], ["an accordion", "someone who whistles"]] as const), bare = inst.replace(/^an? /, ""), f0 = r.pick([262, 330, 440, 494]);
          return {
            question: `The sound of ${inst} playing ${f0} Hz goes through a filter that lets only frequencies below ${num(1.5 * f0)} Hz pass. What do you hear?`,
            right: [`The same note, but it sounds like ${soft}`, "Only the first harmonic is left. The pitch stays, and the character is gone."],
            wrong: [["Nothing at all, because the note has been cut to pieces", "The first harmonic is still there, and it is a tone by itself. The character is gone, not the note.", "pitch-mixed"], [`The same ${bare}, only softer`, `The character of the ${bare} was in the higher harmonics, and those are gone.`, "pitch-mixed"], ["A lower note", `The first harmonic is at ${f0} Hz, as before. Nothing lower was added.`, "pitch-mixed"]],
            solution: [`The harmonics are at ${f0}, ${2 * f0}, ${num(3 * f0)} Hz and so on. Only the first is below ${num(1.5 * f0)} Hz.`, `A pure tone of ${f0} Hz repeats ${f0} times a second, so the pitch is the same.`, `All that made it ${inst} lay in the higher tones. What is left is a plain tone.`],
            sense: `The same happens through a thick wall: the high tones stay behind, and all instruments sound dull and alike.`,
            because: `Run it backward: start from a pure tone of ${f0} Hz and add the higher tones one by one. The pitch never moves, and the ${bare} comes back bit by bit.`,
          };
        },
      ],
      3: [
        (r) => {
          const f0 = r.pick([80, 100, 120, 150]), row = r.pick([[3, 5, 7], [5, 7, 9]] as const), tones = row.map((n) => n * f0);
          return {
            question: `A sound is made of three tones: ${tones[0]}, ${tones[1]} and ${num(tones[2])} Hz. How often does its whole pattern repeat?`,
            right: [`${f0} times a second`, `${f0} Hz is the largest frequency that fits into all three a whole number of times: ${row.join(", ")}.`],
            wrong: [[`${2 * f0} times a second, the difference between neighbors`, `That works when the row has no gaps. But ${2 * f0} does not go into ${tones[0]} a whole number of times. After 1/${2 * f0} of a second the first tone has made ${num(row[0] / 2)} cycles and is upside down.`, "wrong-row"], [`${tones[0]} times a second, the lowest tone`, `After one cycle of the lowest tone the next one has made ${row[1]}/${row[0]} cycles. It is not back at its start.`, "pitch-mixed"], [`${tones[1]} times a second, the average`, "Averaging frequencies says nothing about when all three are back together.", "average-tone"]],
            solution: ["The pattern has come back when every tone has made a whole number of cycles.", `Look for the largest frequency that divides ${tones[0]}, ${tones[1]} and ${num(tones[2])}. That is ${f0} Hz.`, `In 1/${f0} of a second the tones make ${row.join(", ")} cycles, and no shorter time will do for all of them.`, "They are odd harmonics of a note whose first harmonic is missing."],
            sense: "A clarinet makes such a row in its low notes: mostly the odd harmonics.",
            because: `After half of that time every one of the three has made an odd number of half cycles, so the whole curve is just upside down. Only after the full time is it itself again.`,
          };
        },
        (r) => {
          const what = r.pick(["a long steady organ note", "the middle of a long violin note", "a steady note of an accordion"]);
          return {
            question: `You cut one second out of ${what} and play it backward. What does it sound like?`,
            right: ["The same as forward", "Backward, each tone still has its frequency and its strength. Only the timing between the tones is turned around, and the ear hardly notices that."],
            wrong: [["Quite different, since the curve is now a mirror image", "The curve is a mirror image, that is true. But the list of strengths is the same, and that is what you hear.", "look-of-curve"], ["Lower, because the wave runs the other way", "It still repeats just as often each second, only in the other direction.", "pitch-mixed"]],
            solution: ["Take one harmonic. Played backward, a sine is still a sine of the same frequency and strength. Only its peaks come at other moments.", "So the list of strengths is the same for the whole note.", "The curve is a mirror image, but the ear hardly hears when each tone peaks."],
            sense: "A piano note played backward does sound strange. There the strengths change with time: a sudden start and a slow fading. In a steady note nothing changes.",
            because: "Averages over one period decide how much of each tone there is. An average does not care in which order the numbers come.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE);
          return {
            question: `${who} breathes in a little helium at a show and speaks. The vocal cords open and close about as often as before, yet the voice sounds like a cartoon. What has changed?`,
            right: ["The throat and mouth now strengthen higher harmonics than before", "Sound is much faster in helium, so the modes of the air in mouth and throat lie higher. The row of tones is the same, the recipe is not."],
            wrong: [["The pitch, because light gas vibrates faster", "The pitch comes from the cords, and they are flesh, not gas. They set the row of tones, and it hardly moves.", "pitch-mixed"], ["All the harmonics have moved up together", "They sit at 1, 2, 3 and more times the rhythm of the cords. If that stays, they stay, and with them the pitch.", "pitch-mixed"], ["Only the lowest tone has become weaker", "The whole row is weighted in a new way, and the change is greatest among the higher tones.", "ground-tones-only"]],
            solution: ["The cords give the rhythm, and with it the row of harmonics. That has hardly changed.", "The hollow above the cords has modes of its own. Their frequency is the speed of sound divided by a wavelength that the size of the hollow fixes.", "In helium sound is faster, so these modes are higher. They now strengthen harmonics farther up in the row."],
            sense: "A bell or a guitar string in helium does not change its note much either. A flute does, for there the air itself sets the rhythm.",
            because: "Ask for a song. The melody is still right in helium, so the pitch is still under control of the cords, and only the character can have changed.",
          };
        },
        (r) => {
          const [p, q] = r.pick([[0.5, 0.2], [0.6, 0.3], [0.4, 0.4], [0.8, 0.2]] as const), k = r.pick([2, 3, 4]);
          return {
            question: `Note A has harmonics of strength 1, ${p} and ${q}. Note B has ${k}, ${num(k * p)} and ${num(k * q)}, and its tones peak at other moments. Both repeat 200 times a second. How does B differ from A to the ear?`,
            right: ["It is only louder", `Every strength is ${k} times as large, so the strengths compare with each other just as before. The timing hardly counts.`],
            wrong: [["It is louder and has another character", `Character is how the strengths compare with each other. 1 to ${p} to ${q} is the same as ${k} to ${num(k * p)} to ${num(k * q)}.`, "pitch-mixed"], ["It sounds different, because its curve has another shape", "The other timing does give another curve. The ear goes by the list of strengths.", "look-of-curve"], ["It is higher", "Both repeat 200 times a second.", "pitch-mixed"]],
            solution: ["Pitch: both repeat 200 times a second, so it is the same.", `Character: divide the strengths of B by ${k}. You get 1, ${p} and ${q}, the recipe of A.`, `Loudness: all strengths are ${k} times as large, so the energy is ${k * k} times as large.`, "The shifted peaks change the look of the curve, not the sound."],
            sense: "It is like a paint recipe: twice as much of every color gives more paint, not another color.",
            because: "Turn the volume of B down by the right amount. Then the two lists are equal line by line, and there is nothing left by which the ear could tell them apart.",
          };
        },
      ],
    }),
  },
  {
    id: "take-out-a-tone", name: "Take one tone out of the mixture",
    spot: "The question is how much of one tone is in a wave, or why you multiply by a sine and average. The signs aₙ, bₙ or cₙ appear.",
    teach: [
      "Try it first with two rhythms of four beats. A is 1, 1, −1, −1 and B is 1, −1, 1, −1. Somebody mixes them, 3 times A and 5 times B, and shows you only the result: 8, −2, 2, −8. How much A is in it?",
      "Multiply beat by beat with A: 8, −2, −2, 8. The average is 12/4 = 3. There it is. The 5 times B has left no trace, for B times A is 1, −1, −1, 1, and that averages to zero. A times A is 1, 1, 1, 1, and it stays.",
      "Sines do the same. Two different harmonics multiplied together lie above zero as much as below. Only a sine times itself never goes below zero. There is just one difference: a squared sine runs between 0 and 1, so its average is ½ and not 1. The average shows half of the strength, and you double it.",
      "So the test tone is like a key that fits one lock. All the other tones may be as strong as they like. They swing both ways and cancel themselves.",
    ],
    see: {
      demo: { plot: "fourierpick" },
      guess: "Set n = 5. The second curve now has ten humps. How many lie above zero and how many below? What share of the area is left over?",
      saw: "Six humps lie above and four below, so two of ten are left, a fifth. The amount is 0.25, a fifth of the 1.27 for n = 1. For every even n the humps come out equal, and nothing is left.",
    },
    plan: [
      "Which tone do you want? Write it down: sin or cos, and its n.",
      "Multiply the wave by it. Every other tone averages to zero, also the steady part.",
      "The tone itself leaves half of its strength, because a squared sine has the average ½.",
      "So take the average over one period and double it. Only for the steady part a₀ you take the plain average of the wave.",
      "If you have a cosine part and a sine part, the whole strength is √(a² + b²).",
    ],
    say: {
      ask: "All the tones of a note are mixed into one curve. How can you ever get a single one out again?",
      points: ["Multiply the curve by the tone you look for", "Average over one whole period", "Every other tone gives a product that lies above zero as much as below", "The tone itself gives a square, which is never negative and has the average ½, so you double"],
      model: "I multiply the whole curve by the tone I am looking for and average over one period. Any other harmonic, multiplied by my tone, swings above and below zero equally and averages to nothing, however strong it is. Only my tone times itself is a square, which never goes below zero. Its average is one half of its strength, so I double what I get.",
    },
    step: "How to find the recipe",
    before: { lesson: "beats", what: "the rules for the cosine of a sum and of a difference, which turn a product of two waves into a sum" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const [thing, unit] = r.pick([["The voltage of a microphone", "mV"], ["The extra pressure of a note", "mPa"], ["The voltage at an antenna", "µV"], ["The current in a loudspeaker", "mA"], ["The position of a string", "mm"]] as const);
        const [p, q, s] = r.some([1, 2, 3, 4, 5], 3).sort((a, b) => a - b), a0 = r.int(0, 6), [P, Q, S] = [r.int(2, 12), r.int(2, 12), r.int(2, 12)], kinds = [r.pick(["sin", "cos"] as const), r.pick(["sin", "cos"] as const), r.pick(["sin", "cos"] as const)];
        const terms = [[P, kinds[0], p], [Q, kinds[1], q], [S, kinds[2], s]] as const, [size, kind, n] = r.pick(terms), test = wave(kind, n), recipe = `${a0 ? `${a0} + ` : ""}${terms.map(([x, k, m]) => `${x === 1 ? "" : `${x} `}${wave(k, m)}`).join(" + ")}`;
        const f = (t: number) => a0 + terms.reduce((sum, [x, k, m]) => sum + x * (k === "sin" ? sin : cos)(2 * PI * m * t), 0), left = () => area((t) => f(t) * (kind === "sin" ? sin : cos)(2 * PI * n * t), 0, 1);
        if (r.chance(0.55)) return either(r, unit, `Which of the terms does not cancel when you multiply by ${test}? And what is the average of a squared sine?`, {
          question: `${thing} is ${recipe}, in ${unit}. You multiply it by ${test} and average over one period. What comes out?`,
          right: { value: size / 2, why: `Only the term with ${test} survives. It gives ${size} times the average of ${kind}², and that is ½.` },
          wrong: wrongs(
            [size, `The average is only half of the strength, because a squared ${kind === "sin" ? "sine" : "cosine"} has the average ½ and not 1.`, "wrong-average", [`${size} × 1 = ${size}`]],
            [a0 + (P + Q + S) / 2, "You let the other terms survive as well. Each of them, multiplied by this tone, lies above zero as much as below.", "strong-wins", [`${a0 ? `${a0} + ` : ""}(${P} + ${Q} + ${S}) / 2 = ${num(a0 + (P + Q + S) / 2)}`]],
            [(size * 2) / PI, `2/π is the average of a single hump of a sine. Here the ${kind === "sin" ? "sine" : "cosine"} is multiplied by itself, and a square has the average ½.`, "wrong-average", [`${size} × 0.637 = ${num((size * 2) / PI)}`]],
            size !== Math.max(P, Q, S) && [Math.max(P, Q, S) / 2, "That is the strongest tone in the wave. Strength does not decide which one survives. The tone you multiply by does.", "strong-wins", [`${Math.max(P, Q, S)} / 2 = ${num(Math.max(P, Q, S) / 2)}`]],
          ),
          solution: [`Look at the terms one by one. Each is multiplied by ${test}.`, `Every term with another tone${a0 ? ", and the steady part," : ""} gives a product that lies above zero as much as below. It averages to zero.`, `What stays is ${size} ${kind}² ${n === 1 ? "" : n}ωt. The average of a squared ${kind === "sin" ? "sine" : "cosine"} is ½, so ${size} × ½ = ${num(size / 2)} ${unit}.`],
          sense: `Double it, and you have the ${size} of the recipe back.`,
          proof: left,
        });
        return either(r, unit, "The average of a squared sine or cosine is ½. So what you measured is only a part of the strength.", {
          question: `Nobody knows the recipe of a wave. You multiply it by ${test}, average over one period, and get ${num(size / 2)} ${unit}. How strong is this tone in the wave?`,
          right: { value: size, why: `The average is half of the strength, so the strength is 2 × ${num(size / 2)} = ${size} ${unit}.` },
          wrong: wrongs(
            [size / 2, `That is the average itself. It shows only half of the strength, because a squared ${kind === "sin" ? "sine" : "cosine"} has the average ½.`, "wrong-average", [`The average is ${num(size / 2)}, so the strength is ${num(size / 2)}.`]],
            [size / 4, "You halved once more. The average has already been halved by the square, so now you have to double.", "upside-down", [`${num(size / 2)} / 2 = ${num(size / 4)}`]],
            [(size * PI) / 4, "You divided by 2/π, the average of a hump. Here the tone was multiplied by itself, and a square has the average ½.", "wrong-average", [`${num(size / 2)} / 0.637 = ${num((size * PI) / 4)}`]],
          ),
          solution: ["All the other tones have averaged to zero, so what you have comes from this tone alone.", `It is the strength times the average of ${kind}², and that average is ½.`, `So the strength is 2 × ${num(size / 2)} = ${size} ${unit}.`],
          sense: "The rule in the lesson says the same: 2 × average of the wave times the tone.",
          proof: () => solve((b) => area((t) => b * (kind === "sin" ? sin : cos)(2 * PI * n * t) ** 2, 0, 1) - size / 2, 0, 100),
        });
      }
      if (level === 2) {
        if (r.chance(0.5)) {
          const [story, unit, highs] = r.pick([["A timer chip switches its output", "V", [5, 6, 8, 9, 12, 15]], ["A heater is switched, and the current jumps", "A", [6, 8, 10, 12]], ["A lamp is switched, and its brightness jumps", "units", [10, 12, 20, 50]], ["A pump makes the pressure in a pipe jump", "kPa", [10, 20, 30, 40]]] as const);
          const P = r.pick(highs), Q = r.chance(0.3) ? 0 : r.int(1, Math.max(1, Math.floor(P / 2))), ask = r.pick(["b1", "b1", "a0"] as const), b1 = (2 * (P - Q)) / PI, a0 = (P + Q) / 2, f = (t: number) => (t < 0.5 ? P : Q);
          const told = `${story} between ${P} and ${Q} ${unit}, again and again. In the first half of each period it is at ${P}, in the second half at ${Q}.`;
          if (ask === "a0") return either(r, unit, "a₀ is the plain average of the wave.", {
            question: `${told} How large is the steady part a₀ of this wave?`,
            right: { value: a0, why: `The steady part is the plain average: (${P} + ${Q}) / 2 = ${num(a0)} ${unit}.` },
            wrong: wrongs(
              [P + Q, "You doubled. That is right for the tones, whose squares average to ½. The steady part is not multiplied by anything, so nothing has to be made good.", "wrong-average", [`2 × ${num(a0)} = ${P + Q}`]],
              [(P - Q) / 2, "That is how far the wave jumps up and down from its middle. The steady part is the height of the middle itself.", "look-of-curve", [`(${P} − ${Q}) / 2 = ${num((P - Q) / 2)}`]],
              [b1, "That is the strength of the first tone. You multiplied by the sine, but for a₀ you take the wave as it is.", "stopped-early", [`2 × (${P} − ${Q}) / π = ${num(b1)}`]],
              [(P * 2) / PI, "2/π is the average of a hump of a sine. This wave is flat, so its average needs no 2/π.", "wrong-average", [`${P} × 0.637 = ${num((P * 2) / PI)}`]],
            ),
            solution: ["Every tone lies above zero as much as below, so over a whole period only a₀ is left in the average.", `The wave is at ${P} for half of the time and at ${Q} for the other half.`, `The average is (${P} + ${Q}) / 2 = ${num(a0)} ${unit}.`],
            sense: "It lies in the middle between the two levels, where a slow meter would show it.",
            proof: () => area(f, 0, 1),
          });
          return either(r, unit, "Multiply by sin ωt. It is one hump above zero in the first half, one below in the second. The average height of a hump is 2/π.", {
            question: `${told} How strong is its first tone, sin ωt?`,
            right: { value: b1, why: `The average of the wave times sin ωt is (${P} − ${Q}) / π = ${num((P - Q) / PI)}, and doubled that is ${num(b1)} ${unit}.` },
            wrong: wrongs(
              [(P - Q) / PI, "That is the average of the wave times the sine. It shows half of the strength, so it still has to be doubled.", "wrong-average", [`½ × ${P} × 2/π − ½ × ${Q} × 2/π = ${num((P - Q) / PI)}`]],
              Q > 0 && [(4 * P) / PI, `You used ${P} as the height of a square wave. Heights count from the middle, and here the middle is not zero but ${num(a0)}.`, "look-of-curve", [`4 × ${P} / π = ${num((4 * P) / PI)}`]],
              [(P - Q) / 2, "That is half of the jump, the height of the wave over its middle. The first tone is a little stronger than that.", "look-of-curve", [`(${P} − ${Q}) / 2 = ${num((P - Q) / 2)}`]],
              Q > 0 && [(2 * (P + Q)) / PI, "You added the two halves. But in the second half the sine is below zero, so that part has to be taken away.", "upside-down", [`2 × (${P} + ${Q}) / π = ${num((2 * (P + Q)) / PI)}`]],
              Q === 0 && [(4 * P) / PI, `That is a wave between ${P} and −${P}. This one goes down only to zero, so its height over the middle is ${num(P / 2)}.`, "look-of-curve", [`4 × ${P} / π = ${num((4 * P) / PI)}`]],
            ),
            solution: [
              "Multiply the wave by sin ωt and average over one period.",
              `In the first half the sine is a hump with the average height 2/π. That gives ½ × ${P} × 2/π = ${num(P / PI)}.`,
              `In the second half the hump is below zero. That gives −½ × ${Q} × 2/π = ${num(-Q / PI)}.`,
              `Together that is ${num((P - Q) / PI)}. Double it, because a squared sine averages to ½: ${num(b1)} ${unit}.`,
            ],
            sense: `Another way to see it: the wave is a steady ${num(a0)} and a square wave of height ${num((P - Q) / 2)}. Its first tone is 4/π times that height, a bit more than the height itself.`,
            proof: () => amount(f, 1),
          });
        }
        const V = r.pick([5, 6, 8, 9, 10, 12, 15, 17, 20, 24, 28, 34, 50, 170, 325]), ask = r.pick(["b1", "a0"] as const), f = (t: number) => (t < 0.5 ? V * sin(2 * PI * t) : 0), one = r.pick(["A diode", "A rectifier with one diode", "A cheap charger with one diode"]);
        const told = `${one} lets only the upper half of an alternating voltage through. In the first half of each period you have ${V} sin ωt volts, in the second half nothing.`;
        if (ask === "a0") return either(r, "V", "What is the average height of a sine hump? And for how much of the time is there a hump?", {
          question: `${told} How large is the steady part of this voltage?`,
          right: { value: V / PI, why: `A hump has the average 2/π of its height, and there is a hump for only half of the time: ${V} × 2/π × ½ = ${num(V / PI)} V.` },
          wrong: wrongs(
            [(2 * V) / PI, "That is the average while the hump lasts. In the other half of the time there is nothing, and that half counts too.", "wrong-average", [`${V} × 0.637 = ${num((2 * V) / PI)}`]],
            [V / 2, "You took the middle between top and zero. The curve does not spend its time evenly between them, and for half of the period it is zero.", "look-of-curve", [`${V} / 2 = ${num(V / 2)}`]],
            [V / 4, "¼ comes from a squared sine. The steady part is the average of the wave itself, without multiplying.", "wrong-average", [`${V} × ½ × ½ = ${num(V / 4)}`]],
          ),
          solution: ["The steady part is the plain average of the wave over one period.", `One hump of a sine has the average height 2/π, so while it lasts the average is ${V} × 0.637 = ${num((2 * V) / PI)} V.`, `It lasts for half of the period. Over the whole period the average is half of that: ${num(V / PI)} V.`],
          sense: "This is how alternating voltage turns into a steady one. The tones that are left over are the hum that a good charger has to smooth away.",
          proof: () => area(f, 0, 1),
        });
        return either(r, "V", "Multiply by sin ωt. In the first half you get a squared sine, in the second half nothing.", {
          question: `${told} How strong is the first tone, sin ωt, in this voltage?`,
          right: { value: V / 2, why: `Times sin ωt it is ${V} sin² ωt for half of the time. The average is ${V} × ½ × ½ = ${num(V / 4)}, and doubled that is ${num(V / 2)} V.` },
          wrong: wrongs(
            [V, `The top of the curve is ${V} V high. But the tone sin ωt goes on through the whole period, and half of it has been cut away.`, "look-of-curve", [`The top is at ${V}, so the tone has the strength ${V}.`]],
            [V / 4, "That is the average after multiplying. It still has to be doubled.", "wrong-average", [`${V} × ½ × ½ = ${num(V / 4)}`]],
            [(2 * V) / PI, "You used 2/π, the average of a hump. But the hump is multiplied by the sine once more, and a squared sine has the average ½.", "wrong-average", [`2 × ½ × ${V} × 0.637 = ${num((2 * V) / PI)}`]],
          ),
          solution: ["Multiply the wave by sin ωt and average over one period.", `In the first half you get ${V} sin² ωt. The average of a squared sine over a hump is ½, so ${num(V / 2)}.`, `In the second half you get zero. Over the whole period the average is ${num(V / 4)}.`, `Double it: ${num(V / 2)} V.`],
          sense: "It fits: half of the sine went through, and half of the tone is left. The rest of the curve is the steady part and higher tones.",
          proof: () => amount(f, 1),
        });
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [x, y, z] = r.pick([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13], [9, 12, 15], [8, 15, 17]] as const), k = r.pick([0.5, 1, 2, 0.2]), a = x * k, b = y * k, n = r.int(1, 6), unit = r.pick(["mV", "mPa", "mm", "V"]);
        return either(r, unit, "Each average shows half of its part. And the cosine and the sine of one tone do not peak at the same moment.", {
          question: `A wave is multiplied by ${wave("cos", n)} and averaged over one period. That gives ${num(a / 2)} ${unit}. Multiplied by ${wave("sin", n)} it gives ${num(b / 2)} ${unit}. How strong is the ${NTH[n]} harmonic, whenever it peaks?`,
          right: { value: z * k, why: `Doubled, the two parts are a = ${num(a)} and b = ${num(b)}. Together they have the strength √(${num(a)}² + ${num(b)}²) = ${num(z * k)} ${unit}.` },
          wrong: wrongs(
            [(z * k) / 2, "You put the two averages together. Each of them is only half of its part, so the result has to be doubled.", "wrong-average", [`√(${num(a / 2)}² + ${num(b / 2)}²) = ${num((z * k) / 2)}`]],
            [a + b, "You added the two parts. But when the cosine is at its top, the sine is at zero. They never reach their tops together.", "added-plainly", [`${num(a)} + ${num(b)} = ${num(a + b)}`]],
            [(a + b) / 2, "You added the two averages. They still have to be doubled, and a cosine and a sine go together like the two sides of a right triangle.", "added-plainly", [`${num(a / 2)} + ${num(b / 2)} = ${num((a + b) / 2)}`]],
          ),
          solution: [`Each average shows half of the strength, because squares average to ½. So a = 2 × ${num(a / 2)} = ${num(a)} and b = 2 × ${num(b / 2)} = ${num(b)}.`, "The cosine part and the sine part peak a quarter of a cycle apart, like two arrows at a right angle.", `The whole tone has the strength √(${num(a)}² + ${num(b)}²) = ${num(z * k)} ${unit}.`],
          sense: `It is more than the larger part, ${num(Math.max(a, b))}, and less than the sum, ${num(a + b)}.`,
          proof: () => { let top = 0; for (let i = 0; i < 20000; i++) top = Math.max(top, a * cos((2 * PI * i) / 20000) + b * sin((2 * PI * i) / 20000)); return top; },
        });
      }
      if (kind === 1) {
        const [x, y, z] = r.pick([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13], [8, 15, 17], [7, 24, 25]] as const), k = r.pick([0.5, 1, 0.1, 0.25]), n = r.int(1, 6), re = x * k * r.sign(), im = y * k * r.sign(), size = z * k;
        return either(r, "mV", "The size of cₙ is only half of the story: a second number turns the other way around.", {
          question: `In the shorter way of writing, a computer finds c${"₀₁₂₃₄₅₆"[n]} = average of f(t) e^(−i${n === 1 ? "" : n}ωt) = ${num(re)} ${im < 0 ? "−" : "+"} ${num(Math.abs(im))} i, in millivolts. How strong is the ${NTH[n]} harmonic, the √(a² + b²) of the ordinary way?`,
          right: { value: 2 * size, why: `cₙ = ½ (aₙ − i bₙ), so its size √(${num(Math.abs(re))}² + ${num(Math.abs(im))}²) = ${num(size)} is half of the strength. The strength is ${num(2 * size)} mV.` },
          wrong: wrongs(
            [size, "That is the size of cₙ. The tone is made of two spinning numbers, one turning each way, and this is only one of them.", "wrong-average", [`√(${num(Math.abs(re))}² + ${num(Math.abs(im))}²) = ${num(size)}`]],
            [2 * (Math.abs(re) + Math.abs(im)), "You added the real part and the part with i. They stand at a right angle, so use Pythagoras.", "added-plainly", [`2 × (${num(Math.abs(re))} + ${num(Math.abs(im))}) = ${num(2 * (Math.abs(re) + Math.abs(im)))}`]],
            [2 * Math.abs(re), "That is only the cosine part, aₙ. The number with the i holds the sine part, bₙ.", "stopped-early", [`2 × ${num(Math.abs(re))} = ${num(2 * Math.abs(re))}`]],
          ),
          solution: ["The lesson gives cₙ = ½ (aₙ − i bₙ).", `So a = 2 × ${re < 0 ? `(${num(re)})` : num(re)} = ${num(2 * re)} and b = −2 × ${im < 0 ? `(${num(im)})` : num(im)} = ${num(-2 * im)}.`, `The strength is √(a² + b²) = √(${num(2 * Math.abs(re))}² + ${num(2 * Math.abs(im))}²) = ${num(2 * size)} mV.`, `Shorter: it is twice the size of cₙ, 2 × ${num(size)}, because two spinning numbers of this size make one real tone.`],
          sense: "The two partners turn opposite ways. When both point along the real axis their sizes add up, and that is the peak of the tone.",
          proof: () => { let top = 0; for (let i = 0; i < 20000; i++) { const t = (2 * PI * i) / 20000; top = Math.max(top, 2 * (re * cos(t) - im * sin(t))); } return top; },
        });
      }
      const a0 = r.int(3, 9), a1 = r.not(-5, 5, [0]), b1 = r.not(-6, 6, [0]), a2 = r.int(-1, 1), four = [a0 + a1 + a2, a0 + b1 - a2, a0 - a1 + a2, a0 - b1 - a2], ask = r.pick(["sin", "cos"] as const), value = ask === "sin" ? b1 : a1, test = ask === "sin" ? [0, 1, 0, -1] : [1, 0, -1, 0];
      if (four.some((x) => x < 0)) return null;
      const [plus1, minus1] = ask === "sin" ? [four[1], four[3]] : [four[0], four[2]];
      return either(r, "units", "Do just what the rule says, with four numbers in place of a curve: multiply, average, double.", {
        question: `A chip measures a wave at four equally spaced moments in one period, at 0, ¼, ½ and ¾ of it, and gets ${four.join(", ")}. The wave holds nothing above the second harmonic. How strong is its ${wave(ask, 1)} part, with its sign?`,
        right: { value, why: `At these moments ${wave(ask, 1)} is ${test.map((x) => num(x)).join(", ")}. The average of the products is (${plus1} − ${minus1}) / 4 = ${num(value / 2)}, and doubled that is ${num(value)}.` },
        wrong: wrongs(
          [value / 2, "That is the average of the products. The squares of the test tone, such as 1, 0, 1, 0, average to ½, so it has to be doubled.", "wrong-average", [`(${plus1} − ${minus1}) / 4 = ${num(value / 2)}`]],
          [value * 2, "You added up the four products and did not take their average. Divide by 4, then double.", "wrong-average", [`${plus1} − ${minus1} = ${num(value * 2)}`]],
          [plus1, `That is what the chip measured when ${wave(ask, 1)} was at its top. The steady part and the other tones are still in it.`, "look-of-curve", [`At the top of the test tone the chip shows ${plus1}.`]],
          [-value, `The sign is turned around. The value at the top of ${wave(ask, 1)} counts plus, the one at the bottom minus.`, "upside-down", [`(${minus1} − ${plus1}) / 4 = ${num(-value / 2)}`, `2 × ${value > 0 ? `(${num(-value / 2)})` : num(-value / 2)} = ${num(-value)}`]],
        ),
        solution: [`At the four moments the test tone ${wave(ask, 1)} is ${test.map((x) => num(x)).join(", ")}.`, `Multiply: ${four.map((x, i) => num(x * test[i])).join(", ")}.`, `The average of these is ${num(value / 2)}.`, `Double it: ${num(value)}. The steady part, the other half of the first tone and the second harmonic have all dropped out.`],
        sense: "This is how a phone or a computer finds the recipe of a sound, only with thousands of numbers in place of four.",
        // The curve that belongs to the four numbers, tested over the whole period.
        proof: () => amount((t) => a0 + a1 * cos(2 * PI * t) + b1 * sin(2 * PI * t) + a2 * cos(4 * PI * t), 1, ask === "sin" ? sin : cos),
      });
    },
  },
  {
    id: "square-wave", name: "The recipe of a square wave",
    spot: "Something jumps between two levels and stays on each for the same time: a switch, a clock signal, a buzzer. You are asked for one of its tones.",
    teach: [
      "Suppose you must fill a square box as well as you can with one sine hump. A hump as high as the box leaves the corners empty on both sides. It pays to take a taller one that sticks out in the middle and fills the corners better. The best one is 1.27 times as high as the box. That number is 4/π, the strength of the first tone.",
      "The third tone repairs the worst of what is left. It pushes the middle down and the shoulders up, and it has a third of the strength. The fifth repairs what the third has left, with a fifth of the strength. In the middle of the box the sum runs 1.27, 0.85, 1.10, 0.92, 1.06 and so on, closer and closer to 1.",
      "Why no second and no fourth? Turn the first half of the wave upside down and you have the second half. An even tone does not do that. It goes through the same motion in both halves. So what helps on one side hurts just as much on the other.",
      "The height always counts from the middle. A signal that jumps between 0 and 5 volts is a steady 2.5 volts and a square wave of height 2.5.",
    ],
    see: {
      demo: { plot: "fourier" },
      guess: "Begin with one tone. Will the top of this sine lie below the goal of 1, touch it, or stick out above it? Then add a second one. What happens in the middle of the box?",
      saw: "One tone sticks out, up to 1.27. With two the middle is pushed down to 0.85, with three it goes up again to 1.10. Every new tone corrects the one before it, and each time by less.",
    },
    plan: [
      "Find the height: half of the jump, counted from the middle line.",
      "Check that n is odd. The even tones are not there.",
      "The strength of tone n is 4 × height / (n π).",
      "Compare with the first tone, 1.27 times the height. Tone n must be n times weaker.",
    ],
    say: {
      ask: "The square wave never goes higher than 1. How can its first tone have the strength 1.27?",
      points: ["The first tone is not alone", "It has to be tall to fill the corners of the square", "In the middle the third tone pushes it down again", "Only the sum of all tones has the height 1"],
      model: "The first tone is only one of many, and the wave is the sum. A sine as high as the wave would leave too much empty at the corners, so the best fit is a taller one, 1.27. In the middle, where it sticks out, the third tone is negative and pushes it down. The fifth corrects that again. Only all of them together have the height 1.",
    },
    step: "The square wave, worked out",
    make: (r, level): Made | null => {
      if (level === 1) {
        const [thing, unit, heights] = r.pick([["The voltage of a test signal", "V", [2, 3, 5, 6, 8, 9, 12, 15, 20]], ["The voltage of a small power inverter", "V", [100, 120, 150, 170]], ["The current through a coil", "mA", [4, 10, 20, 25, 40]], ["The pressure in front of a buzzer", "Pa", [0.2, 0.5, 1, 2]]] as const), h = r.pick(heights), n = r.pick([1, 3, 3, 5, 5, 7, 9]), value = (4 * h) / (n * PI);
        if (r.chance(0.35)) {
          const f0 = r.pick([50, 100, 150, 200, 250, 300, 400, 440, 500, 1000]), k = r.int(2, 5), answer = (2 * k - 1) * f0;
          return either(r, "Hz", "Which multiples of the basic frequency does a square wave have?", {
            question: `A buzzer makes a square wave that repeats ${num(f0)} times a second. List the tones it holds, from the lowest up. Which frequency has the ${NTH[k]} one in the list?`,
            right: { value: answer, why: `Only odd multiples are there: ${Array.from({ length: k }, (_, i) => num((2 * i + 1) * f0)).join(", ")} Hz.` },
            wrong: wrongs(
              [k * f0, `You counted the even multiples too. ${k > 2 ? `${num(2 * f0)} Hz` : "The second harmonic"} is not in a square wave.`, "wrong-row", [`${k} × ${num(f0)} = ${num(k * f0)}`]],
              [2 * k * f0, "You counted the even multiples. It is the odd ones that are there, beginning with the first.", "wrong-row", [`2 × ${k} × ${num(f0)} = ${num(2 * k * f0)}`]],
              [f0 / (2 * k - 1), "Harmonics are faster than the basic tone, not slower. They have to make whole cycles within one period.", "upside-down", [`${num(f0)} / ${2 * k - 1} = ${num(f0 / (2 * k - 1))}`]],
            ),
            solution: ["The second half of a square wave is its first half turned over, so only odd harmonics are in it.", `They are at 1, 3, 5 and so on times ${num(f0)} Hz. The ${NTH[k]} odd number is ${2 * k - 1}.`, `${2 * k - 1} × ${num(f0)} = ${num(answer)} Hz.`],
            sense: "The tones lie twice as far apart as in a wave that has all of its harmonics.",
            proof: () => { let found = 0, m = 0; while (found < k) if (amount(square, ++m) > 1e-6) found++; return m * f0; },
          });
        }
        return either(r, unit, "For a wave of height 1 the strength of tone n is 4/(n π).", {
          question: `${thing} jumps between +${num(h)} and −${num(h)} ${unit} and stays equally long at each. How strong is its ${NTH[n]} harmonic?`,
          right: { value, why: `4 × ${num(h)} / ${under(n)} = ${num(value)} ${unit}.` },
          wrong: wrongs(
            n > 1 && [(4 * h) / PI, `That is the first harmonic. The ${NTH[n]} one is ${n} times weaker.`, "wrong-falloff", [`4 × ${num(h)} / π = ${num((4 * h) / PI)}`]],
            [h / n, n === 1 ? "That is the height of the wave. The first tone is taller, 4/π times that, because it has to fill the corners." : `You began with ${num(h)}, the height of the wave. The first tone is stronger than that: ${num((4 * h) / PI)}.`, "look-of-curve", [n === 1 ? `Height ${num(h)}, so strength ${num(h)}.` : `${num(h)} / ${n} = ${num(h / n)}`]],
            [(2 * h) / (n * PI), "That is the average of the wave times the test tone. It shows half of the strength, so it has to be doubled.", "wrong-average", [`2 × ${num(h)} / ${under(n)} = ${num((2 * h) / (n * PI))}`]],
            n > 1 && [(4 * h) / (n * n * PI), "You divided by n². That is how the tones fade in a wave with corners only. This one has jumps, and there it is 1/n.", "wrong-falloff", [`4 × ${num(h)} / (${n * n} × π) = ${num((4 * h) / (n * n * PI))}`]],
            n === 1 && [(8 * h) / PI, "You used the whole jump, from the bottom to the top. The height counts from the middle.", "look-of-curve", [`4 × ${num(2 * h)} / π = ${num((8 * h) / PI)}`]],
          ),
          solution: [`The wave has the height ${num(h)} ${unit} on each side of the middle line.`, `The first tone is 4/π times the height: 1.273 × ${num(h)} = ${n > 1 ? num((4 * h) / PI, 4) : num((4 * h) / PI)} ${unit}.`, ...(n > 1 ? [`${n} is odd, so this tone is there, and it is ${n} times weaker: ${num((4 * h) / PI, 4)} / ${n} = ${num(value)} ${unit}.`] : [])],
          sense: n === 1 ? "A bit more than the height of the wave. The third tone pushes the middle down again." : `Less than half of the height ${num(h)}, as it should be for one of the finer corrections.`,
          proof: () => amount((t) => h * square(t), n),
        });
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const V = r.pick([1.8, 3.3, 5, 9, 12, 15, 24]), n = r.pick([1, 3, 5, 7]), value = (2 * V) / (n * PI), what = r.pick(V > 5 ? ["The voltage of a blinking turn signal", "The signal that dims a lamp to half brightness", "The output of a timer chip"] : ["The clock signal of a small computer", "The output of a logic chip", "The signal line of a sensor"]);
          return either(r, "V", "How far is each level from the middle line?", {
            question: `${what} jumps between 0 and ${num(V)} volts, half of the time at each. How strong is its ${NTH[n]} harmonic?`,
            right: { value, why: `The height over the middle line is ${num(V / 2)} V. So the strength is 4 × ${num(V / 2)} / ${under(n)} = ${num(value)} V.` },
            wrong: wrongs(
              [(4 * V) / (n * PI), `You used ${num(V)} V as the height. The wave swings around ${num(V / 2)} V, and from there it is only ${num(V / 2)} V to each side.`, "look-of-curve", [`4 × ${num(V)} / ${under(n)} = ${num((4 * V) / (n * PI))}`]],
              n > 1 && [(2 * V) / PI, `That is the first harmonic. The ${NTH[n]} is ${n} times weaker.`, "wrong-falloff", [`4 × ${num(V / 2)} / π = ${num((2 * V) / PI)}`]],
              n > 1 && [(2 * V) / (n * n * PI), "You divided by n². This wave has jumps, so its tones fade as 1/n.", "wrong-falloff", [`4 × ${num(V / 2)} / (${n * n} × π) = ${num((2 * V) / (n * n * PI))}`]],
              n === 1 && [V / 2, "That is the steady part, and also the height of the wave. The first tone is 4/π times the height.", "look-of-curve", [`${num(V)} / 2 = ${num(V / 2)}`]],
              n === 1 && [V / PI, "That is the average of the wave times the test tone, which shows only half of the strength.", "wrong-average", [`2 × ${num(V / 2)} / π = ${num(V / PI)}`]],
            ),
            solution: [`Split the signal: a steady ${num(V / 2)} V, and a square wave that jumps between +${num(V / 2)} and −${num(V / 2)} V.`, "The steady part adds nothing to any tone.", `The square wave of height ${num(V / 2)} V has the first tone 4 × ${num(V / 2)} / π = ${num((2 * V) / PI)} V.`, ...(n > 1 ? [`The ${NTH[n]} is ${n} times weaker: ${num(value)} V.`] : [])],
            sense: "Shift the whole wave up or down, and no tone changes. Only the steady part does.",
            proof: () => amount((t) => (t < 0.5 ? V : 0), n),
          });
        }
        if (kind === 1) {
          const h = r.pick([2, 3, 4, 5, 6, 8, 9, 10, 12, 15, 20, 24]), n = r.pick([3, 5, 7]), A = round((4 * h) / (n * PI), 3), first = r.chance(0.4), value = first ? n * A : (n * PI * A) / 4;
          return either(r, "V", first ? "How do the tones of a square wave fade?" : "First find the first harmonic. It is 1.27 times the height.", {
            question: `A meter picks one tone out of a square wave: the ${NTH[n]} harmonic has a strength of ${num(A)} volts. How ${first ? "strong is the first harmonic" : "high is the wave, counted from its middle line"}?`,
            right: { value, why: first ? `The tones fade as 1/n, so the first is ${n} times as strong: ${n} × ${num(A)} = ${num(value)} V.` : `The first harmonic is ${n} × ${num(A)} = ${num(n * A)} V, and that is 4/π times the height. So the height is ${num(value)} V.` },
            wrong: wrongs(
              first ? [(n * PI * A) / 4, "That is the height of the wave. The first harmonic is 1.27 times as large.", "stopped-early", [`${n} × ${num(A)} × π / 4 = ${num((n * PI * A) / 4)}`]] : [n * A, "That is the strength of the first harmonic. It is 1.27 times the height of the wave, so one step is left.", "look-of-curve", [`${n} × ${num(A)} = ${num(n * A)}`]],
              [first ? n * n * A : (n * n * PI * A) / 4, "You multiplied by n². A wave with jumps fades as 1/n, not as 1/n².", "wrong-falloff", first ? [`${n * n} × ${num(A)} = ${num(n * n * A)}`] : [`${n * n} × ${num(A)} × π / 4 = ${num((n * n * PI * A) / 4)}`]],
              [first ? A / n : A / n / 1.2732, "You went the wrong way: the first harmonic is stronger than the higher ones, not weaker.", "upside-down", first ? [`${num(A)} / ${n} = ${num(A / n)}`] : [`${num(A)} / ${n} / 1.273 = ${num(A / n / 1.2732)}`]],
              !first && [(4 * n * A) / PI, "You multiplied by 4/π once more. It has to be divided out, for the height is less than the first harmonic.", "upside-down", [`${num(n * A)} × 1.273 = ${num((4 * n * A) / PI)}`]],
            ),
            solution: ["In a square wave tone n has 1/n of the strength of the first.", `So the first one has ${n} × ${num(A)} = ${num(n * A)} V.`, first ? `That is what was asked for. The wave itself would be ${num((n * PI * A) / 4)} V high, a little less.` : `The first one is 4/π = 1.273 times the height. The height is ${num(n * A)} / 1.273 = ${num(value)} V.`],
            sense: first ? "It must be stronger than any other tone in the wave, and it is." : "A little less than the first harmonic, as it has to be: the first tone sticks out above the wave.",
            proof: () => solve((height) => amount((t) => height * square(t), n) - A, 0, 1000) * (first ? amount(square, 1) : 1),
          });
        }
        const h = r.pick([1, 2, 5, 6, 10, 12, 20]), k = r.int(2, 4), signs = [1, -1, 1, -1], row = Array.from({ length: k }, (_, i) => (4 * h) / ((2 * i + 1) * PI)), value = row.reduce((s, x, i) => s + signs[i] * x, 0), plain = row.reduce((s, x) => s + x, 0);
        return either(r, "V", "At this moment the first sine is at its top. Where are the third and the fifth?", {
          question: `Somebody builds a square wave of height ${h} V from its first ${["", "", "two", "three", "four"][k]} tones only (n = ${row.map((_, i) => 2 * i + 1).join(", ")}). How high is this sum a quarter of the way through the period, in the middle of the upper half?`,
          right: { value, why: `There the sines are ${row.map((_, i) => num(signs[i])).join(", ")}. So the sum is ${row.map((x, i) => `${i ? (signs[i] > 0 ? "+ " : "− ") : ""}${num(x, 4)}`).join(" ")} = ${num(value)} V.` },
          wrong: wrongs(
            [plain, "You added all of them. But when the first sine is at its top, the third is at its bottom, the fifth at the top again, and so on.", "upside-down", [`${row.map((x) => num(x, 4)).join(" + ")} = ${num(plain)}`]],
            [h, `Only the whole endless row gives ${h} V. With a few tones the middle is still too high or too low.`, "look-of-curve", [`The wave is ${h} V high, so the sum is too.`]],
            [row[0], "That is the first tone alone. The others are not zero at this moment.", "ground-tones-only", [`4 × ${h} / π = ${num(row[0])}`]],
          ),
          solution: [`The strengths are 4 × ${h} / (n π): ${row.map((x) => num(x, 4)).join(", ")} V.`, `A quarter of the way through, the first sine has done 90° and is 1. The third has done 270° and is −1.${k > 2 ? " The fifth has done 450°, one turn and 90°, and is 1 again." : ""}${k > 3 ? " The seventh is −1." : ""}`, `The sum is ${row.map((x, i) => `${i ? (signs[i] > 0 ? "+ " : "− ") : ""}${num(x, 4)}`).join(" ")} = ${num(value)} V.`],
          sense: `It misses the goal of ${h} V by ${num(Math.abs(100 * (value / h - 1)), 2)} percent. Each new tone overshoots to the other side by a little less.`,
          proof: () => { let sum = 0; for (let i = 1; i < 2 * k; i++) sum += amount((t) => h * square(t), i) * sin((PI / 2) * i); return sum; },
        });
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const V = r.pick([12, 24, 48, 170, 325]), [share, parts] = r.pick([[1 / 6, "a sixth"], [1 / 12, "a twelfth"], [1 / 8, "an eighth"], [1 / 10, "a tenth"], [1 / 4, "a quarter"]] as const), n = r.pick([1, 3, 5, 7]), turn = 180 * share, half = V / 2, plain = (4 * V) / (n * PI), value = plain * Math.abs(cos(n * turn * rad));
        if (Math.abs(cos(n * turn * rad)) < 0.12) return null;
        const f = (t: number) => { const x = ((t % 1) + 1) % 1; return x < share / 2 || x > 1 - share / 2 || Math.abs(x - 0.5) < share / 2 ? 0 : x < 0.5 ? V : -V; };
        return either(r, "V", `Think of two square waves of height ${num(half)} V, one a little early and one a little late.`, {
          question: `A cheap power inverter does not jump straight from +${V} to −${V} volts. In between it rests at zero, each time for ${parts} of the period. How strong is its ${NTH[n]} harmonic?`,
          right: { value, why: `It is the sum of two square waves of ${num(half)} V, shifted ${num(turn)}° to either side. Their tones number ${n} are shifted by ${num(n * turn)}°, which leaves the share cos ${num(n * turn)}°${cos(n * turn * rad) < 0 ? ", without its sign" : ""}. So ${num(plain)} × ${num(Math.abs(cos(n * turn * rad)))} = ${num(value)} V.` },
          wrong: wrongs(
            [plain, "That is a square wave without rests. The rests change the recipe, and that is why they are there.", "stopped-early", [`4 × ${V} / ${under(n)} = ${num(plain)}`]],
            n > 1 && [plain * cos(turn * rad), `The shift was not multiplied by ${n}. In the same short time tone ${n} turns ${n} times as far as the first.`, "wrong-falloff", [`${num(plain)} × cos ${num(turn)}° = ${num(plain * cos(turn * rad))}`]],
            [plain / 2, `That is this tone in one of the two square waves of ${num(half)} V. The tone of the other one still has to be added, as an arrow that points another way.`, "stopped-early", [`4 × ${num(half)} / ${under(n)} = ${num(plain / 2)}`]],
            [plain * (1 - 2 * share), "You took away the share of the time in which it rests. How strong a tone is depends on when the voltage is there, not only on how long.", "look-of-curve", [`${num(plain)} × ${num(1 - 2 * share)} = ${num(plain * (1 - 2 * share))}`]],
          ),
          solution: [
            `Add two square waves of height ${num(half)} V, one a bit early and one a bit late. Where they agree you get ±${V} V, and where they differ you get zero.`,
            `Each rest lasts ${parts} of the period, or ${num(360 * share)}°. So one wave is ${num(turn)}° early and the other ${num(turn)}° late.`,
            `Tone ${n} of each has the strength 4 × ${num(half)} / ${under(n)} = ${num(plain / 2)} V, and it is shifted by ${n === 1 ? "" : `${n} × ${num(turn)}° = `}${num(n * turn)}°.`,
            `Two arrows of this length, ${num(n * turn)}° to either side, add up to 2 × ${num(plain / 2)} × cos ${num(n * turn)}°. The size of that is ${num(value)} V.`,
          ],
          sense: "With rests of a sixth of the period the angle for the third tone is 90°, and it vanishes. That is why many inverters rest for about that long. The third tone would only make a motor hot.",
          proof: () => strength(f, n),
        });
      }
      if (kind === 1) {
        const f0 = r.pick([100, 200, 250, 400, 500]), k = r.pick([3, 5]), h1 = r.pick([3, 4, 5, 6, 9, 10, 12]), h2 = r.pick([1, 2, 3, 4]), same = r.chance(0.5), one = (4 * h1) / (k * PI), two = (4 * h2) / PI, value = Math.abs(one + (same ? two : -two));
        if (value < 0.15) return null;
        return either(r, "V", `Both waves have a tone at ${num(k * f0)} Hz. Which number does it have in each of them?`, {
          question: `A square wave of height ${h1} V repeats ${f0} times a second. Another one of height ${h2} V repeats ${num(k * f0)} times a second. They are added, so that the second ${same ? "jumps up" : "jumps down"} whenever the first jumps up. How strong is the tone of ${num(k * f0)} Hz in the sum?`,
          right: { value, why: `The slow wave brings its ${NTH[k]} harmonic, ${num(one)} V, and the fast one its first, ${num(two)} V. They swing ${same ? "together, so they add up" : "against each other, so one takes away from the other"}: ${num(value)} V.` },
          wrong: wrongs(
            [two, `That is only the fast wave. The slow one has a tone at ${num(k * f0)} Hz too, its ${NTH[k]} harmonic.`, "ground-tones-only", [`4 × ${h2} / π = ${num(two)}`]],
            [Math.abs(one + (same ? -two : two)), same ? "Both sines rise from zero when the waves jump up, so they swing together and add up." : "The second wave is turned over, so its tone swings against the other one and takes away from it.", "upside-down", [`${num(Math.max(one, two), 4)} ${same ? "−" : "+"} ${num(Math.min(one, two), 4)} = ${num(Math.abs(one + (same ? -two : two)))}`]],
            [(4 * (h1 + (same ? h2 : -h2))) / (k * PI), `You treated the ${num(k * f0)} Hz as the ${NTH[k]} harmonic of both. For the fast wave it is the first, and that is ${k} times as strong.`, "wrong-falloff", [`4 × (${h1} ${same ? "+" : "−"} ${h2}) / (${k} × π) = ${num((4 * (h1 + (same ? h2 : -h2))) / (k * PI))}`]],
          ).filter((w) => (w.value as number) > 0),
          solution: [`The slow wave has its tones at 1, 3, 5 and so on times ${f0} Hz. The one at ${num(k * f0)} Hz is number ${k}: 4 × ${h1} / (${k} × π) = ${num(one, 4)} V.`, `For the fast wave ${num(k * f0)} Hz is the first tone: 4 × ${h2} / π = ${num(two, 4)} V.`, `Both are at zero at the same moment. ${same ? "They also rise together" : "One rises while the other falls"}, so ${same ? "the strengths add up" : "the smaller strength is taken from the larger"}.`, `${num(Math.max(one, two), 4)} ${same ? "+" : "−"} ${num(Math.min(one, two), 4)} = ${num(value)} V.`],
          sense: "Tones of the same frequency may be added like this only because they peak at the same moment or at opposite ones.",
          proof: () => Math.abs(amount((t) => h1 * square(t) + (same ? 1 : -1) * h2 * square(k * t), k)),
        });
      }
      const f0 = r.pick([1, 2, 3, 4, 5]), h = r.pick([2, 3, 5, 6, 8, 10, 12]), n = r.pick([3, 5, 7, 9]), low = r.chance(0.5), from = low ? (n - 1.5) * f0 : (n - 0.5) * f0, to = low ? (n + 0.5) * f0 : (n + 1.5) * f0, even = low ? n - 1 : n + 1, value = (4 * h) / (n * PI);
      return either(r, "V", "Which harmonics lie in the window, and which of these does a square wave have?", {
        question: `A square wave jumps between +${h} and −${h} V and repeats ${num(f0 * 1000)} times a second. A filter lets only tones between ${num(from)} and ${num(to)} kHz through. How strong is what comes out?`,
        right: { value, why: `Harmonics ${Math.min(n, even)} and ${Math.max(n, even)} would fit into the window, but a square wave has no even ones. Number ${n} has 4 × ${h} / (${n} × π) = ${num(value)} V.` },
        wrong: wrongs(
          [value + (4 * h) / (even * PI), `You counted number ${even} as well. A square wave has only odd harmonics.`, "wrong-row", [`${num(value, 4)} + 4 × ${h} / (${even} × π) = ${num(value + (4 * h) / (even * PI))}`]],
          [h, `The filter takes away nearly everything of the ${h} V. Only one of the finer tones gets through.`, "look-of-curve", [`The wave is ${h} V high, so ${h} V come out.`]],
          [(4 * h) / (n * n * PI), "You divided by n². For a wave with jumps it is 1/n.", "wrong-falloff", [`4 × ${h} / (${n * n} × π) = ${num((4 * h) / (n * n * PI))}`]],
          [(4 * h) / PI, `That is the first harmonic, at ${f0} kHz. It does not get through the filter.`, "ground-tones-only", [`4 × ${h} / π = ${num((4 * h) / PI)}`]],
        ),
        solution: [`The harmonics lie at multiples of ${f0} kHz. In the window lie ${Math.min(n, even) * f0} kHz, number ${Math.min(n, even)}, and ${Math.max(n, even) * f0} kHz, number ${Math.max(n, even)}.`, `A square wave has only odd ones, so only number ${n} comes through.`, `Its strength is 4 × ${h} / (${n} × π) = ${num(value)} V.`, `What comes out is a pure tone of ${n * f0} kHz.`],
        sense: "This is a real trick of electronics: make a cheap square wave and fish a fast pure tone out of it.",
        proof: () => { let sum = 0; for (let m = 1; m < 14; m++) if (m * f0 > from && m * f0 < to) sum += Math.abs(amount((t) => h * square(t), m)); return sum; },
      });
    },
  },
  {
    id: "sudden-needs-high", name: "Sudden changes need high tones",
    spot: "The question is how quickly the tones fade as n grows, how high a recorder must reach, or what a jump, a corner or a short click needs.",
    teach: [
      "Paint a square with a broad brush, and its corners come out round. A detail finer than the brush cannot be painted. A pure tone is such a brush. A tone of 1,000 Hz takes half a thousandth of a second to go from its bottom to its top. If something has to jump ten times as fast, you need a brush ten times as fine: 10,000 Hz.",
      "So look for the sharpest place of a wave. If it jumps, the row of tones is long and fades slowly, as 1/n. If it only has a corner, the row fades as 1/n². The tenth tone then has 10 percent of the first in one case and 1 percent in the other.",
      "The two rules are really one. The slope of sin nωt is n times as strong as the sine itself. So going from a shape to its slope multiplies tone n by n. The slope of a corner is a jump. Turn that around: if the slope has 1/n, the shape has 1/n².",
      "And a short click is a jump up and a jump down close together. The shorter it is, the higher up its row of tones reaches.",
    ],
    see: {
      demo: { plot: "fourier" },
      guess: "Add 5 tones and look at the top of the overshoot beside the jump. It is about 0.18 too high. With 25 tones the sum is much better. Will the overshoot be much lower as well?",
      saw: "It stays just as high, about 1.18, and only gets narrower. A jump is never quite finished. That is what the slow fading as 1/n looks like.",
    },
    plan: [
      "Look for the sharpest place in one period: a jump, a corner, or a corner only in the slope.",
      "Jump 1/n, corner 1/n², corner in the slope 1/n³.",
      "Compare tone n with the first one, or find the n at which the tones become too weak to matter.",
      "Turn n into a frequency: n times the basic one.",
    ],
    say: {
      ask: "On an old telephone line an \"s\" sounds like an \"f\", but an \"m\" comes through well. Why?",
      points: ["The line lets only tones up to about 3,400 Hz through", "An \"s\" is a rapid hiss, made mostly of higher tones", "An \"m\" changes slowly and needs only low tones", "What is cut off is the fast, sudden part of a sound"],
      model: "The line cuts off everything above about 3,400 Hz. An \"s\" is a rapid hiss, and most of it lies higher than that, so what makes it an \"s\" is lost. An \"m\" is a smooth hum. The air moves slowly to and fro, and low tones are enough to build that. The faster a sound changes, the higher the tones it needs.",
    },
    step: "Build a square wave",
    before: { lesson: "harmonic-oscillator", what: "that the slope of a sine is a cosine, and that the factor in front of the time comes out" },
    make: (r, level): Made | null => {
      const JUMPS = ["A sawtooth wave rises evenly and drops at once", "The bow lets the string slip, and the force on the bridge drops suddenly in every period", "A valve opens suddenly in every turn, and the pressure jumps"], CORNERS = ["A wave climbs evenly, turns sharply and falls evenly, without any jump", "A string is pulled into a sharp corner", "A cam pushes a rod up evenly and lets it down evenly, with a sharp turn between"];
      if (level === 1) {
        if (r.chance(0.45)) {
          const f0 = r.pick([110, 150, 200, 220, 250, 300, 330, 400, 440, 500, 600]), k = r.int(3, 6), top = (2 * k - 1) * f0, dev = r.pick(["A buzzer", "A doorbell", "An old computer game", "An alarm clock"]);
          return either(r, "Hz", "Which harmonics does a square wave have? Write down the first few.", {
            question: `${dev} makes a square wave of ${f0} Hz. You want to record its first ${["", "", "", "three", "four", "five", "six"][k]} tones, so that the jumps stay fairly sharp. Up to which frequency must the recorder work?`,
            right: { value: top, why: `A square wave has only odd harmonics. Number ${k} in the list is the ${NTH[2 * k - 1]} harmonic, at ${2 * k - 1} × ${f0} = ${num(top)} Hz.` },
            wrong: wrongs(
              [k * f0, "You counted all harmonics, the even ones too. A square wave does not have those, so the row reaches higher up.", "wrong-row", [`${k} × ${f0} = ${num(k * f0)}`]],
              [f0, `That is the pitch, the lowest tone. A recorder that ends there would give a plain sine without any jump.`, "ground-tones-only", [`The note has ${f0} Hz.`]],
              [2 * k * f0, "That is an even harmonic, and a square wave has none. The last one you want lies a step lower.", "wrong-row", [`2 × ${k} × ${f0} = ${num(2 * k * f0)}`]],
            ),
            solution: [`The harmonics of a square wave have the numbers ${Array.from({ length: k }, (_, i) => 2 * i + 1).join(", ")}.`, `The last one lies at ${2 * k - 1} × ${f0} = ${num(top)} Hz.`, "What lies higher makes the jumps still sharper, but the recorder will cut it off."],
            sense: `A young person hears up to about 20,000 Hz, so ${num(top)} Hz is well within reach of a good recorder.`,
            proof: () => { let found = 0, m = 0; while (found < k) if (amount(square, ++m) > 1e-6) found++; return m * f0; },
          });
        }
        const jump = r.chance(0.5), story = r.pick(jump ? JUMPS : CORNERS), n = r.pick(jump ? [2, 3, 4, 5, 6, 8, 10] : [2, 3, 4, 5, 6]), value = 100 / (jump ? n : n * n), d = r.pick([0.29, 0.31, 0.37]);
        return either(r, "%", "Does the shape jump, or does it only have a corner?", {
          question: `${story}. By the rule of thumb, how strong is its ${NTH[n]} harmonic compared with the first?`,
          right: { value, why: jump ? `The shape has a jump, so its tones fade as 1/n: 1/${n} is ${num(value)} percent.` : `The shape has a corner but no jump, so its tones fade as 1/n²: 1/${n * n} is ${num(value)} percent.` },
          wrong: wrongs(
            [100 / (jump ? n * n : n), jump ? "That is the rule for a corner. A jump is sharper, and its tones fade more slowly." : "That is the rule for a jump. A corner is gentler, and its tones fade faster.", "wrong-falloff", [jump ? `1/${n}² = 1/${n * n}` : `1/${n} = ${num(100 / n)} percent`]],
            [100, "All tones equally strong would be a single sharp spike in each period. In real shapes the high tones are weaker.", "wrong-falloff", ["Every tone counts the same: 100 percent."]],
            [100 / n ** 3, "You divided once too often. That would be a shape without any corner, where only the slope has one.", "wrong-falloff", [`1/${n}³ = 1/${num(n ** 3)}`]],
          ),
          solution: [`Look for the sharpest place. Here it is ${jump ? "a jump" : "a corner, and there is no jump"}.`, jump ? "With a jump the tones fade as 1/n." : "With a corner they fade as 1/n².", `For n = ${n} that is 1/${jump ? n : n * n}, or ${num(value)} percent of the first.`],
          sense: jump ? "Jumps keep a long tail of high tones. That is why such waves sound sharp." : "Only a few tones matter here, so the sound is softer than that of a wave with jumps.",
          // For a real shape: a sawtooth, or a corner at an odd place, with the place itself divided out.
          proof: () => (jump ? (100 * strength((t) => 1 - 2 * t, n)) / strength((t) => 1 - 2 * t, 1) : (100 * Math.abs(modeOf(d, n) / sin(n * PI * d))) / Math.abs(modeOf(d, 1) / sin(PI * d))),
        });
      }
      if (level === 2) {
        const jump = r.chance(0.5), f0 = r.pick([50, 80, 100, 110, 150, 200, 220, 250, 300, 400]), p = r.pick(jump ? [5, 10, 4, 2, 2.5] : [1, 4, 0.25, 0.04, 0.16]), n = Math.round(jump ? 100 / p : 10 / Math.sqrt(p)), crossed = jump ? 10 / Math.sqrt(p) : 100 / p, top = n * f0;
        if (top > 20000 || crossed * f0 > 500000 || Math.abs((jump ? 100 / p : 10 / Math.sqrt(p)) - n) > 1e-9) return null;
        const story = r.pick(jump ? JUMPS : CORNERS);
        return either(r, "Hz", `At which n has the strength fallen to ${num(p)} percent of the first?`, {
          question: `${story}. This repeats ${f0} times a second. Tones weaker than ${num(p)} percent of the first do not matter to you. Up to which frequency do you have to record?`,
          right: { value: top, why: jump ? `The shape jumps, so tone n has 1/n of the first. ${num(p)} percent is reached at n = ${n}, and ${n} × ${f0} = ${num(top)} Hz.` : `A corner without a jump gives 1/n². ${num(p)} percent is 1/${num(n * n)}, so n = ${n}, and ${n} × ${f0} = ${num(top)} Hz.` },
          wrong: wrongs(
            [crossed * f0, jump ? "You used 1/n², the rule for a corner. A jump keeps its high tones much longer." : "You used 1/n, the rule for a jump. With a corner the tones fade as 1/n², so you need far fewer of them.", "wrong-falloff", [jump ? `n² = 100 / ${num(p)}, so n = ${num(crossed)}` : `n = 100 / ${num(p)} = ${num(crossed)}`, `${num(crossed)} × ${f0} = ${num(crossed * f0)}`]],
            [n, `${n} is the number of the harmonic. Its frequency is ${n} times ${f0} Hz.`, "stopped-early", [jump ? `100 / ${num(p)} = ${n}` : `√(100 / ${num(p)}) = ${n}`]],
            [f0, "That covers only the lowest tone. All the sharpness lies in the tones above it.", "ground-tones-only", [`The sound repeats ${f0} times a second.`]],
          ),
          solution: [`The sharpest place is ${jump ? "a jump, so the tones fade as 1/n" : "a corner, so the tones fade as 1/n²"}.`, jump ? `1/n = ${num(p / 100)} gives n = ${n}.` : `1/n² = ${num(p / 100)} gives n² = ${num(n * n)}, so n = ${n}.`, `This harmonic lies at ${n} × ${f0} = ${num(top)} Hz.`],
          sense: jump ? "A shape with a jump is expensive to record: even weak tones far up belong to it." : `With a jump in place of the corner you would have to go up to number ${num(100 / p)}.`,
          proof: () => { let m = 1; while ((jump ? 1 / m : 1 / (m * m)) * 100 > p * 1.0001) m++; return m * f0; },
        });
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const ms = r.pick([0.1, 0.2, 0.25, 0.4, 0.5, 1, 2]), missing = 1000 / ms, rep = r.pick([2, 4, 5, 8, 10]), f0 = missing / rep, share = 1 / rep, time = String(ms / 1000), what = f0 > 300 ? "A test device sends pulses" : r.pick(["A machine clicks", "A ticket printer clicks", "A signal lamp flashes", "A test device sends pulses"]);
        if (f0 < 20) return null;
        return either(r, "Hz", "Multiply the pulse by a tone and average. When is a sine above zero as much as below during the pulse?", {
          question: `${what} ${num(f0)} times a second. Each pulse lasts ${ms} ${ms === 1 ? "thousandth" : "thousandths"} of a second, with sharp edges, and between them there is nothing. Which is the lowest frequency in the row of harmonics that is missing?`,
          right: { value: missing, why: `A tone that makes exactly one whole cycle during the pulse averages to zero over it. One cycle in ${time} s means ${num(missing)} Hz.` },
          wrong: wrongs(
            [missing / 2, "This tone makes half a cycle during the pulse. Its hump stays on one side of zero, so nothing cancels. It is there, and it is strong.", "wrong-row", [`1 / (2 × ${time}) = ${num(missing / 2)}`]],
            [2 * f0, "The second harmonic is missing in a square wave, where the pulse lasts for half of the period. This pulse is shorter.", "wrong-row", [`2 × ${num(f0)} = ${num(2 * f0)}`]],
            [f0, "That is how often the pulses come, the pitch. It is the first harmonic, and it is there.", "pitch-mixed", [`${num(f0)} pulses a second`]],
          ),
          solution: ["How much of a tone is in the row? Multiply by the tone and average. Only the time of the pulse counts, since there is nothing in between.", "If the tone makes one whole cycle during the pulse, it lies above zero as much as below. So its amount is zero, for the sine and for the cosine.", `One cycle in ${time} s is a frequency of 1 / ${time} = ${num(missing)} Hz.`, `It is harmonic number ${num(missing)} / ${num(f0)} = ${rep}, and all lower ones are there.`],
          sense: "Make the pulse half as long, and this gap moves twice as high. Short clicks need high frequencies.",
          proof: () => { let m = 1; while (strength((t) => (t < share ? 1 : 0), m) > 1e-3) m++; return m * f0; },
        });
      }
      if (kind === 1) {
        const n = r.pick([2, 3, 4, 5, 6, 8, 10]), p = r.pick([0.5, 1, 1.5, 2, 3, 4]), twice = r.chance(0.5), value = p * (twice ? n * n : n), thing = r.pick(["the cone of a loudspeaker", "the skin of a drum driven by a machine", "a needle that writes a sound track", "the tip of a vibrating reed", "a table in a shaking test"]);
        if (value > 100) return null;
        return either(r, "%", "What happens to sin nωt when you go to its slope?", {
          question: `In the position of ${thing} the ${NTH[n]} harmonic has ${num(p)} percent of the strength of the first. How strong is it, compared with the first, in the ${twice ? "acceleration" : "velocity"}?`,
          right: { value, why: twice ? `The acceleration is the slope of the slope. Each slope makes tone ${n} grow ${n} times compared with the first: ${num(p)} × ${n} × ${n} = ${num(value)} percent.` : `The velocity is the slope of the position. The slope of sin nωt is n times as strong, so ${num(p)} × ${n} = ${num(value)} percent.` },
          wrong: wrongs(
            [p, "The recipe does not stay the same when you go to the slope. A fast tone of the same size is much steeper than a slow one.", "wrong-falloff", [`${num(p)} percent, as before`]],
            [p * (twice ? n : n * n), twice ? "That is the velocity. The acceleration is the slope once more, so there is another factor." : "You went to the slope twice. The velocity is only the first slope.", "wrong-falloff", [twice ? `${num(p)} × ${n} = ${num(p * n)}` : `${num(p)} × ${n} × ${n} = ${num(p * n * n)}`]],
            [p / n, "You divided by n. That happens when you go from the slope back to the shape.", "upside-down", [`${num(p)} / ${n} = ${num(p / n)}`]],
          ),
          solution: ["Write the two tones as sin ωt and sin nωt with their strengths.", `The slope of sin ωt has the strength ω, and the slope of sin ${n}ωt has the strength ${n}ω. So the velocity has ${n} times the share.`, twice ? `The acceleration is the slope of the velocity, and there it grows ${n} times once more: ${num(p)} × ${n * n} = ${num(value)} percent.` : `${num(p)} × ${n} = ${num(value)} percent.`],
          sense: "This is why a small kink that you can hardly see in a motion can be clearly heard. The ear hears the fast part.",
          proof: () => { const x = (t: number) => sin(2 * PI * t) + (p / 100) * sin(2 * PI * n * t), v = (t: number) => slope(x, t, 1e-4), a = (t: number) => (x(t + 1e-3) - 2 * x(t) + x(t - 1e-3)) / 1e-6, g = twice ? a : v; return (100 * strength(g, n)) / strength(g, 1); },
        });
      }
      const n = r.pick([3, 5, 7]), value = 100 / n ** 3, arc = r.pick(["The path of a skier in even turns, seen from above,", "The current in a coil, drawn against the time,", "The height of a wavy roof along its length", "The place of a cart that is pushed forward and backward in turn, always equally hard, drawn against the time,", "A garden wall that swings left and right, seen from above,"]);
      return either(r, "%", "What does the slope of this shape look like, and how do the tones of the slope fade?", {
        question: `${arc} is made of bowl-shaped arcs, turned one way and then the other. They join smoothly, without a corner. Only the slope has corners: it rises and falls in straight lines. How strong is the ${NTH[n]} harmonic of the shape itself, compared with the first?`,
        right: { value, why: `The slope has corners, so its tones fade as 1/n². Going back from the slope to the shape divides by n once more: 1/${n}³ = ${num(value)} percent.` },
        wrong: wrongs(
          [100 / (n * n), "That is how the tones of the slope fade. The shape itself is smoother than its slope.", "wrong-falloff", [`1/${n}² = ${num(100 / (n * n))} percent`]],
          [100 / n, "That is the rule for a shape with a jump. Here neither the shape nor its slope jumps.", "wrong-falloff", [`1/${n} = ${num(100 / n)} percent`]],
          [100 / n ** 4, "You divided by n once too often. Only one step leads from the slope back to the shape.", "wrong-falloff", [`1/${n}⁴ = ${num(100 / n ** 4)} percent`]],
        ),
        solution: ["Begin with the slope. It is made of straight lines with corners, so its tones fade as 1/n².", "Going from a shape to its slope multiplies tone n by n. So going back divides by n.", `The shape fades as 1/n² × 1/n = 1/n³. For n = ${n} that is 1/${n ** 3}, or ${num(value)} percent.`],
        sense: "Such a curve looks almost like a sine, and it nearly is one.",
        proof: () => { const f = (t: number) => (t < 0.5 ? t * (0.5 - t) : -(t - 0.5) * (1 - t)); return (100 * strength(f, n)) / strength(f, 1); },
      });
    },
  },
  {
    id: "pluck-place", name: "Where you pluck decides",
    spot: "A string is pulled aside at one place and let go, and you are asked which modes start, how strongly, or which are missing.",
    teach: [
      "Push a door at the handle and it swings open easily. Push it right at the hinge and it does not move at all. For a string every mode is such a door. Its nodes are the hinges, and the tops of its humps are the handles. Your finger pushes all the doors at once, and only at one place.",
      "So for each mode ask: how far does it swing just where my finger is? That is sin(nπd/L), a number between 0 and 1 in size. Zero means that you push on the hinge. In the middle of the string, for instance, the modes 2, 4 and 6 have a node, and none of them sounds.",
      "Then comes the second factor, 1/n². The pulled string has a corner, and corners fade like that. Multiply the two. Pluck at a quarter: mode 1 has 0.71, mode 2 has 1/4 = 0.25, mode 3 has 0.71/9 = 0.08, and mode 4 has nothing.",
    ],
    see: {
      demo: { plot: "pluckplace" },
      guess: "Pluck in the middle, at 0.5. Modes 2 and 4 show 0%, and mode 3 shows 11%. Now move the place toward the end, one step at a time, to 0.1. Will the three shares grow all the way, or will one of them sink on the way?",
      saw: "Mode 2 grows all the way, to 48%. Mode 3 first sinks to 2% near a third of the string, where it has a node, and mode 4 goes back to 0% at 0.25. Then both rise, to 29% and 19%. Close to the end no low mode has a node, so a whole row of them is started. That is the bright sound near the bridge.",
    },
    plan: [
      "Turn the place into an angle: 180° times d/L is the angle for mode 1, and mode n has n times that.",
      "Take the sine of it. It says how far this mode swings at your finger. Zero means that the mode is missing.",
      "Divide by n², because the pulled string has a corner.",
      "Compare with mode 1, which has its own sine.",
    ],
    say: {
      ask: "Why does a guitar sound soft when I pluck over the middle of the string and sharp when I pluck near the bridge?",
      points: ["Plucking starts many modes at once", "A mode with a node at my finger is not started", "In the middle all the even modes have a node, and the rest are weak", "Near the end no low mode has a node, so many high modes sound as well"],
      model: "When I pull the string aside I start many modes at once, each one as well as it can swing at my finger. In the middle all the even modes have a node, so they are missing, and mostly the first one sounds. Near the bridge none of the lower modes has a node. They all get their share, compared with a first mode that is weaker there too. Many high tones together sound sharp and bright.",
    },
    step: "Where you pluck decides",
    before: { lesson: "modes", what: "the modes of a string, with their humps and their nodes" },
    make: (r, level): Made | null => {
      const [what, L] = r.pick(STRINGS);
      if (level === 1) {
        const n = r.int(3, 9), d = L / n;
        if (r.chance(0.5)) return either(r, "cm", `Mode ${n} divides the string into ${n} equal humps. Where are its nodes?`, {
          question: `The string of a ${what} is ${L} cm long. Pluck it at the right place, and the ${NTH[n]} mode is not started. How far from the bridge is the nearest such place?`,
          right: { value: d, why: `Mode ${n} has ${n} humps of equal length, so its first node is ${L} / ${n} = ${num(d)} cm from the end.` },
          wrong: wrongs(
            [d / 2, `There mode ${n} has the top of its first hump. You would start it as well as it can be started.`, "node-or-hump", [`${L} / ${2 * n} = ${num(d / 2)}`]],
            [L / (n - 1), `That is a node of mode ${n - 1}. A mode with ${n} humps has a node after every ${NTH[n]} of the string.`, "node-or-hump", [`${L} / ${n - 1} = ${num(L / (n - 1))}`]],
            [L / 2, n % 2 ? `The middle of the string is a node of the even modes. Mode ${n} has the top of a hump there.` : `The middle is a node of mode ${n} too, but not the one nearest to the bridge.`, "node-or-hump", [`${L} / 2 = ${num(L / 2)}`]],
          ),
          solution: [`Mode ${n} divides the string into ${n} humps, each ${L} / ${n} = ${num(d)} cm long.`, "Between two humps there is a node, a place that stands still.", `The first of them is ${num(d)} cm from the bridge. Pull there, and this mode is not pulled aside.`],
          sense: `Mode ${2 * n} has a node there as well, so it is missing too.`,
          proof: () => { let x = 0.02; const y = (q: number) => modeOf(q, n); while (y(x) > 0 && x < 0.6) x += 0.01; return L * solve(y, x - 0.01, x); },
        });
        const dText = num(d, 4);
        return either(r, "", "How many times does the distance to your finger fit into the string?", {
          question: `You pluck the ${L} cm string of a ${what} at ${dText} cm from the bridge. What is the number of the lowest mode that is missing?`,
          right: { value: n, why: `${L} / ${dText} = ${n}. So your finger is on the first node of mode ${n}, and no lower mode has a node there.` },
          wrong: wrongs(
            n % 2 === 0 && [n / 2, `Mode ${n / 2} has the top of a hump at your finger. You start it as well as you can. You need the mode with a node there.`, "node-or-hump", [`${L} / (2 × ${dText}) = ${num(n / 2)}`]],
            [2 * n, `Mode ${2 * n} is missing too, but it is not the lowest one.`, "stopped-early", [`${L} / ${num(d / 2)} = ${2 * n}`]],
            [n - 1, `Mode ${n - 1} has its first node farther out, at ${L} / ${n - 1} = ${num(L / (n - 1))} cm.`, "node-or-hump", [`${n} parts, so ${n - 1} nodes and mode ${n - 1}`]],
            [2, "The second mode is missing only if you pluck in the middle.", "wrong-row", ["The even modes are missing, beginning with 2."]],
          ),
          solution: ["A mode is missing if it stands still at your finger.", `Mode n has its nodes at L/n, 2L/n and so on. The first of them is at ${dText} cm if n = ${L} / ${dText} = ${n}.`, `Lower modes have longer humps, and their first nodes lie farther out. So ${n} is the lowest one missing.`],
          sense: "Pluck closer to the bridge, and the first missing mode is higher. The sound has more tones and is brighter.",
          proof: () => { let m = 1; while (Math.abs(modeOf(1 / n, m)) > 1e-5) m++; return m; },
        });
      }
      if (level === 2) {
        const [top, k, place] = r.pick([[1, 2, "in the middle"], [1, 3, "at one third of its length"], [1, 4, "at a quarter of its length"], [1, 5, "at one fifth of its length"], [2, 5, "at two fifths of its length"], [1, 6, "at one sixth of its length"], [1, 8, "at one eighth of its length"], [1, 10, "at one tenth of its length"], [1, 12, "at one twelfth of its length"]] as const), n = r.int(2, 6), d = top / k, angle = (180 * top) / k, s1 = sin(angle * rad), sn = sin(n * angle * rad);
        if (Math.abs(sn) < 0.02) return null;
        const value = (100 * Math.abs(sn)) / (n * n * s1), one = num(s1), many = num(Math.abs(sn));
        return either(r, "%", `The strength goes as sin(nπd/L) ÷ n². For the first mode the angle is ${num(angle)}°.`, {
          question: `The string of a ${what} is plucked ${place}. How strong is its ${NTH[n]} mode compared with the first?`,
          right: { value, why: `The sines are sin ${num(angle)}° = ${one} for the first and${sn < 0 ? ", without its sign," : ""} sin ${num(n * angle)}° = ${many} for the ${NTH[n]}. So the share is ${many} / (${n * n} × ${one}) = ${num(value)} percent.` },
          wrong: wrongs(
            [100 / (n * n), `You left out the place. At your finger the two modes do not swing equally far: ${many} against ${one}.`, "node-or-hump", [`1/${n}² = ${num(100 / (n * n))} percent`]],
            [(100 * Math.abs(sn)) / s1, `You left out the 1/n². A string pulled into a corner starts its high modes much more weakly.`, "wrong-falloff", [`${many} / ${one} = ${num((100 * Math.abs(sn)) / s1)} percent`]],
            [(100 * Math.abs(sn)) / (n * s1), `You divided by ${n} once. That is the rule for a jump. A plucked string has a corner, and there it is n².`, "wrong-falloff", [`${many} / (${n} × ${one}) = ${num((100 * Math.abs(sn)) / (n * s1))} percent`]],
            [(100 * Math.abs(sn)) / (n * n), `You did not compare with the first mode. It has a sine of its own, ${one}.`, "stopped-early", [`${many} / ${n * n} = ${num((100 * Math.abs(sn)) / (n * n))} percent`]],
          ),
          solution: [`The angle for mode 1 is 180° × ${top}/${k} = ${num(angle)}°, and its sine is ${one}.`, `The ${NTH[n]} mode has ${n} times the angle, ${num(n * angle)}°. The size of its sine is ${many}. ${sn < 0 ? "A minus sign only says that it starts to the other side." : "So much of it is found at your finger."}`, `Divide it by ${n}² = ${n * n}: ${many} / ${n * n} = ${num(Math.abs(sn) / (n * n))}.`, `Compared with the first: ${num(Math.abs(sn) / (n * n))} / ${one} = ${num(value)} percent.`],
          sense: "The n² makes the high modes weak wherever you pluck. The place only decides between more and less of each.",
          proof: () => (100 * Math.abs(modeOf(d, n))) / modeOf(d, 1),
        });
      }
      if (r.chance(0.5)) {
        const f0 = r.pick([82, 98, 110, 131, 147, 165, 196, 220, 247, 294, 330]), m = r.pick([2, 3, 4]), k = r.pick([2, 3, 4, 5, 6, 8].filter((q) => q !== m)), kept = Array.from({ length: 24 }, (_, i) => i + 1).filter((i) => i % m === 0 && i % k !== 0), second = r.chance(0.6), n = kept[second ? 1 : 0], value = n * f0;
        if (!n) return null;
        const PART = ["", "", "in the middle", "at one third", "at a quarter", "at one fifth", "at one sixth", "", "at one eighth"], naive = (second ? 2 : 1) * m;
        const made: Omit<Made, "typed"> = {
          question: `A string of ${f0} Hz is plucked ${PART[k]} of its length. Right after that a finger touches it very lightly ${PART[m]} of its length${m === 2 || k === 2 ? "" : ", measured from the same end"}, and is taken away again. What is the ${second ? "second lowest" : "lowest"} frequency that goes on sounding?`,
          right: { value, why: `The touch stops every mode that moves at that place. Only those with a number divisible by ${m} are left. The pluck did not start those divisible by ${k}. ${second ? `The first two left over are ${kept[0]} and ${kept[1]}` : `The first one left over is ${kept[0]}`}, so ${n} × ${f0} = ${num(value)} Hz.` },
          wrong: wrongs(
            [naive * f0, `Mode ${naive} has a node where the finger touched, but also where the string was plucked. It was never started.`, "wrong-row", [`${naive} × ${f0} = ${num(naive * f0)}`]],
            (!second || m > 2) && [second ? 2 * f0 : f0, "The touch has stopped this mode, for it moves where the finger was.", "node-or-hump", [second ? `2 × ${f0} = ${num(2 * f0)}` : `The string has ${f0} Hz.`]],
            second && [kept[0] * f0, "That is the lowest one. The next one was asked for.", "stopped-early", [`${kept[0]} × ${f0} = ${num(kept[0] * f0)}`]],
            [f0 / m, "Less string swinging as one piece means a higher tone, not a lower one.", "upside-down", [`${f0} / ${m} = ${num(f0 / m)}`]],
            [(m + 1) * f0, `Mode ${m + 1} moves where the finger touched, so it has died away.`, "node-or-hump", [`${m + 1} × ${f0} = ${num((m + 1) * f0)}`]],
          ),
          solution: [`Plucking ${PART[k]} starts every mode except number ${k}, ${2 * k}, ${3 * k} and so on, which have a node there.`, `The light touch ${PART[m]} stops every mode that moves there. Only those with a node at that place go on: ${m}, ${2 * m}, ${3 * m}, ${4 * m} and so on.`, `Both together leave ${kept.slice(0, 4).join(", ")} and so on.`, `The ${second ? "second" : "first"} of them is number ${n}: ${n} × ${f0} = ${num(value)} Hz.`],
          sense: "Players call these tones flageolets. They sound clear and thin, because the lowest tone of the string is gone.",
          proof: () => { const sounds: number[] = []; for (let i = 1; sounds.length < 2; i++) if (Math.abs(sin((i * PI) / m)) < 1e-9 && Math.abs(modeOf(1 / k, i)) > 1e-5) sounds.push(i); return sounds[second ? 1 : 0] * f0; },
        };
        return either(r, "Hz", "Which modes stand still where the finger touched? And which of these did the pluck start?", made);
      }
      const h = r.pick([1, 2, 3, 4, 5]), k = r.pick([2, 3, 4, 5, 6, 8, 10]), n = r.int(1, 4), d = 1 / k, sn = sin(n * PI * d), full = (2 * h) / (PI * PI * d * (1 - d)), value = (full * sn) / (n * n);
      if (sn < 0.05 || value < 0.01) return null;
      const dcm = num(L / k), angle = num((180 * n) / k);
      return either(r, "mm", "Going deeper has the full formula: 2 h L² sin(nπd/L) / (π² n² d (L − d)).", {
        question: `The ${L} cm string of a ${what} is pulled aside by ${h} mm at ${dcm} cm from one end and let go. How strong is mode ${n}? Use the full formula of the lesson, 2 h L² sin(nπd/L) / (π² n² d (L − d)).`,
        right: { value, why: `L²/(d (L − d)) is ${num(1 / (d * (1 - d)))}, the angle is ${angle}°, and so the strength is 2 × ${h} × ${num(1 / (d * (1 - d)))} × ${num(sn)} / (9.87 × ${n * n}) = ${num(value)} mm.` },
        wrong: wrongs(
          [full / (n * n), `You left out the sine. At the place of your finger mode ${n} has only ${num(sn)} of its full height.`, "node-or-hump", [`2 × ${h} × ${num(1 / (d * (1 - d)))} / (9.87 × ${n * n}) = ${num(full / (n * n))}`]],
          [value / 2, "The 2 in front is missing. The average shows only half of the strength, so it has to be doubled.", "wrong-average", [`${h} × ${num(1 / (d * (1 - d)))} × ${num(sn)} / (9.87 × ${n * n}) = ${num(value / 2)}`]],
          n > 1 && [value * n * n, `You left out the n². Mode ${n} is ${n * n} times weaker for that reason.`, "wrong-falloff", [`2 × ${h} × ${num(1 / (d * (1 - d)))} × ${num(sn)} / 9.87 = ${num(value * n * n)}`]],
          [h * sn, `You took the pull of ${h} mm times the height of the mode. But the pull is shared among all the modes.`, "look-of-curve", [`${h} × ${num(sn)} = ${num(h * sn)}`]],
        ),
        solution: [`The place: d/L = 1/${k}, so the angle nπd/L is ${n === 1 ? "" : `${n} × `}180° / ${k} = ${angle}°. Its sine is ${num(sn)}.`, `The lengths: L²/(d (L − d)) = 1 / (1/${k} × ${k - 1}/${k}) = ${num(1 / (d * (1 - d)))}. The centimeters drop out.`, `Below stands π² n² = 9.87 × ${n * n} = ${num(PI * PI * n * n)}.`, `2 × ${h} × ${num(1 / (d * (1 - d)))} × ${num(sn)} / ${num(PI * PI * n * n)} = ${num(value)} mm.`],
        sense: n === 1 ? `Compare it with the ${h} mm of the pull. The sharp corner itself needs the higher modes too.` : `Only a part of the ${h} mm, as it should be. The first mode takes the largest part.`,
        proof: () => h * modeOf(d, n),
      });
    },
  },
  {
    id: "energy-shares", name: "Each tone keeps its own energy",
    spot: "Energy, power or the average of a square is asked, or which share of the whole one harmonic has.",
    teach: [
      "Walk 4 m east and then 2 m north. The square of your distance from the start is 16 + 4 = 20, by Pythagoras. The two walks do not mix, because they are at a right angle. Different harmonics behave in the same way. The product of two of them averages to zero, and that is what a right angle is for tones.",
      "So a note is like a long diagonal through many directions. The square of the whole is the sum of the squares of its parts. A tone of strength 4 and one of strength 2 have energies like 16 and 4. The first has 16 out of 20, or 80 percent, though it is only twice as strong.",
      "One number has to be remembered: the average of a squared sine is ½. So a tone of strength b brings ½ b² to the average of the square. A steady part a₀ does not swing, so it brings its whole square, a₀².",
      "It also works backward. If you know the average of the square of the whole, and all tones but one, the rest belongs to the missing one.",
    ],
    see: {
      demo: { plot: "timbre" },
      guess: "Set the third harmonic to 0 and the second to 1, as strong as the first. Read off the average of the square. Then set the second to 0.5. By how much does its part of the average drop: to a half or to a quarter?",
      saw: "The first tone alone gives 0.50. With an equal second one the average is 1.00. With half the strength it is about 0.63, so the second tone now brings 0.125, a quarter of what it brought before.",
    },
    plan: [
      "Write down the strength of every tone, and the steady part if there is one.",
      "If a tone has a cosine and a sine part, use a² + b².",
      "Square each strength and halve it. The steady part is squared but not halved.",
      "Add them all up: that is the average of the square, the energy of the whole.",
      "For a share, divide the part by this sum.",
    ],
    say: {
      ask: "In a square wave the third harmonic has a third of the strength of the first. Why does it have only a ninth of its energy?",
      points: ["Energy goes with the square of the strength", "The air moves a third as far and is pushed a third as hard", "A third times a third is a ninth", "The energies of the harmonics just add up"],
      model: "The energy of a tone goes with the square of its strength. With a third of the strength the air moves a third as far and is pushed a third as hard, and both count. A third of a third is a ninth. The two tones do not disturb each other, so the energy of the whole wave is the sum: one part for the first, a ninth of that for the third, and so on.",
    },
    step: "Where the energy goes",
    before: { lesson: "sound", what: "why the speed of the air goes with the extra pressure, so that a sound of twice the strength has four times the energy" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const three = r.chance(0.35), list = Array.from({ length: three ? 3 : 2 }, () => r.int(1, 9)), i = r.int(0, list.length - 1), total = list.reduce((s, x) => s + x * x, 0), value = (100 * list[i] ** 2) / total, plain = list.reduce((s, x) => s + x, 0), ns = r.some([1, 2, 3, 4, 5], list.length).sort((a, b) => a - b), others = list.filter((_, j) => j !== i), rest = total - list[i] ** 2;
        if (new Set(list).size < list.length || value < 3 || value > 97) return null;
        const what = r.pick(["The sound of an organ pipe", "A note from a computer", "The hum of a transformer", "The sound of a whistle", "The voltage of a signal"]), join = (xs: (string | number)[]) => `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`;
        return either(r, "%", "Energy goes with the square of the strength. And a share is a part of the whole.", {
          question: `${what} holds only the harmonics ${join(ns)}, with strengths ${join(list)}. What percentage of the energy is in the ${NTH[ns[i]]} harmonic?`,
          right: { value, why: `The energies are like ${join(list.map((x) => x * x))}, together ${total}. The share is ${list[i] ** 2} / ${total} = ${num(value)} percent.` },
          wrong: wrongs(
            [(100 * list[i]) / plain, "You compared the strengths themselves. Energy goes with their squares.", "square-lost", [`${list[i]} / (${list.join(" + ")}) = ${num((100 * list[i]) / plain)} percent`]],
            [(100 * list[i] ** 2) / rest, `You divided by the energy of the other ${others.length > 1 ? "tones" : "tone"} alone. The whole is all of them together, this one too.`, "share-of-rest", [`${list[i] ** 2} / ${rest} = ${num((100 * list[i] ** 2) / rest)} percent`]],
            [100 - value, `That is the share of the ${others.length > 1 ? "others" : "other one"}.`, "share-of-rest", [`${rest} / ${total} = ${num(100 - value)} percent`]],
          ),
          solution: [`Square the strengths: ${list.map((x) => `${x}² = ${x * x}`).join(", ")}.`, `The whole is ${list.map((x) => x * x).join(" + ")} = ${total}. The halves drop out, since every tone has one.`, `The share is ${list[i] ** 2} / ${total} = ${num(value)} percent.`],
          sense: list[i] === Math.max(...list) ? "The strongest tone has an even larger share of the energy than of the strength." : "A weaker tone has an even smaller share of the energy than of the strength.",
          proof: () => { const f = (t: number, only?: number) => list.reduce((s, x, j) => s + (only === undefined || only === j ? x * sin(2 * PI * ns[j] * t + j) : 0), 0); return (100 * area((t) => f(t, i) ** 2, 0, 1)) / area((t) => f(t) ** 2, 0, 1); },
        });
      }
      if (level === 2) {
        const [a0, a, b, c] = [r.int(0, 6), r.int(1, 8), r.int(0, 6), r.int(1, 8)], m = r.int(2, 6), heat = r.chance(0.45), R = r.pick([2, 4, 5, 8, 10]), sum = a0 * a0 + (a * a + b * b + c * c) / 2, value = heat ? sum / R : sum;
        const f = (t: number) => a0 + a * cos(2 * PI * t) + b * sin(2 * PI * t) + c * sin(2 * PI * m * t), text = `${a0 ? `${a0} + ` : ""}${a === 1 ? "" : `${a} `}cos ωt${b ? ` + ${b === 1 ? "" : `${b} `}sin ωt` : ""} + ${c === 1 ? "" : `${c} `}sin ${m}ωt`;
        if (!a0 && !b) return null;
        const tones = [a, ...(b ? [b] : []), c], squares = tones.map((x) => x * x), all = a0 * a0 + squares.reduce((s, x) => s + x, 0), unit = heat ? "W" : "square units", per = heat ? R : 1, tail = (line: string, x: number) => [line, ...(heat ? [`${num(x, 5)} / ${R} = ${num(x / R)} W`] : [])];
        const half = (all / 2), added = (a0 + tones.reduce((s, x) => s + x, 0)) ** 2 / 2;
        return either(r, unit, "Square each strength and halve it. The steady part does not swing, so it is not halved.", {
          question: heat ? `The voltage across a heater of ${R} ohms is ${text}, in volts. The power at each moment is the square of the voltage divided by the ohms. How large is it on average?` : `A wave is f(t) = ${text}. What is the average of f² over one period?`,
          right: { value, why: `The average of the square is ${a0 ? `${a0}² + ` : ""}½ (${squares.join(" + ")}) = ${num(sum)}${heat ? `, and divided by ${R} ohms that is ${num(value)} W` : ""}.` },
          wrong: wrongs(
            [all / per, "You left out the ½. A squared sine swings between 0 and 1, so on average it is only a half.", "wrong-average", tail(`${a0 ? `${a0 * a0} + ` : ""}${squares.join(" + ")} = ${num(all)}`, all)],
            a0 > 0 && [half / per, "You halved the steady part too. It does not swing, so its square is there all the time.", "wrong-average", tail(`(${a0 * a0} + ${squares.join(" + ")}) / 2 = ${num(half)}`, half)],
            [added / per, "You added the strengths first and squared the sum. The tones do not peak together, and the products of different tones average to zero. Square first, then add.", "added-plainly", tail(`(${[...(a0 ? [a0] : []), ...tones].join(" + ")})² / 2 = ${num(added)}`, added)],
            a0 > 0 && [(sum - a0 * a0) / per, "You left out the steady part. It has energy too, although it does not swing.", "share-of-rest", tail(`½ (${squares.join(" + ")}) = ${num(sum - a0 * a0)}`, sum - a0 * a0)],
          ),
          solution: ["Squaring the sum gives many products. Those of two different terms average to zero, and only the squares stay.", ...(a0 ? [`The steady part gives its whole square: ${a0}² = ${a0 * a0}.`] : []), `Every sine or cosine gives half of its square: ½ (${squares.join(" + ")}) = ${num(sum - a0 * a0)}.`, `${a0 ? `Together ${a0 * a0} + ${num(sum - a0 * a0)} = ${num(sum)}` : `So the average of the square is ${num(sum)}`}${heat ? `, and divided by ${R} ohms that is ${num(value)} W` : ""}.`],
          sense: heat ? "Each part heats as if it were alone. That is what \"they do not disturb each other's books\" means." : `The curve itself reaches up to at most ${a0 + tones.reduce((s, x) => s + x, 0)}, and the square of that is much more than this average, as it should be.`,
          proof: () => area((t) => f(t) ** 2, 0, 1) / per,
        });
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const shape = r.pick(["square", "saw"] as const), k = r.int(1, 4), above = r.chance(0.4), P = r.pick([5, 8, 10, 12, 15, 20, 25, 30, 40, 50, 60, 100]), ns = Array.from({ length: k }, (_, i) => (shape === "square" ? 2 * i + 1 : i + 1)), one = shape === "square" ? 8 / PI ** 2 : 6 / PI ** 2, share = one * ns.reduce((s, n) => s + 1 / (n * n), 0), value = P * (above ? 1 - share : share);
        const plain = ns.reduce((s, n) => s + 1 / n, 0), list = ns.length > 1 ? `${ns.slice(0, -1).join(", ")} and ${ns[ns.length - 1]}` : "1";
        return either(r, "W", "Find the share of the first harmonic first. The others have 1/n² of its energy.", {
          question: `A ${shape === "square" ? "square wave" : "sawtooth wave"} would bring ${P} W to a loudspeaker. ${shape === "square" ? "" : "(It runs evenly from −h to h and jumps back. The average of its square is h²/3, and tone n has the strength 2h/(nπ).) "}A filter ${above ? "takes out" : "lets through"} only the ${ns.length > 1 ? `harmonics ${list}` : "first harmonic"}. How much power is left?`,
          right: { value, why: `The first harmonic has ${num(100 * one)} percent of the energy, and tone n has 1/n² of that. ${ns.length > 1 ? `Harmonics ${list} have ${num(100 * share)} percent together. ` : ""}${above ? `What is left is ${num(100 * (1 - share))} percent` : "That is what gets through"}, so ${num(value)} W.` },
          wrong: wrongs(
            [P * (above ? share : 1 - share), above ? "That is the part that the filter takes out." : "That is the part that the filter keeps back.", "share-of-rest", [`${P} × ${num(above ? share : 1 - share, 4)} = ${num(P * (above ? share : 1 - share))}`]],
            k > 1 && !above && [P * one * plain, "You let the energy fade as 1/n. That is how the strengths fade. Energy goes with their squares.", "square-lost", [`${num(P * one)} × (${ns.map((n) => (n === 1 ? "1" : `1/${n}`)).join(" + ")}) = ${num(P * one * plain)}`]],
            shape === "square" && [P * (above ? 1 - share / 2 : share * 2), "The average of the square of a tone is half the square of its strength. The half went missing or went in twice.", "wrong-average", [`Share of the first harmonic: ${above ? "¼ × (4/π)² = 0.405" : "(4/π)² = 1.62"}`, `With the others and the ${P} W that makes ${num(P * (above ? 1 - share / 2 : share * 2))} W`]],
            [P * (above ? 1 - one : one), ns.length > 1 ? "That counts only the first harmonic." : "", "ground-tones-only", [`${P} × ${num(above ? 1 - one : one, 4)} = ${num(P * (above ? 1 - one : one))}`]],
            k === 1 && !above && [P * (shape === "square" ? 4 / PI : 2 / PI), "You used the strength of the first tone in place of its energy. Square it and halve it.", "square-lost", [`${P} × ${shape === "square" ? "4/π" : "2/π"} = ${num(P * (shape === "square" ? 4 / PI : 2 / PI))}`]],
          ).filter((w) => w.why && (w.value as number) > 0),
          solution: [shape === "square" ? "A square wave of height 1 always has the square 1. Its first tone brings ½ × (4/π)² = 0.8106 of that." : "Take h = 1. The average of the square is 1/3, and the first tone brings ½ × (2/π)² = 0.2026. That is 0.2026 × 3 = 0.6079 of the whole.", `Tone n has 1/n of the strength, so 1/n² of the energy.${ns.length > 1 ? ` For ${list} the sum is ${num(one, 4)} × (${ns.map((n) => (n === 1 ? "1" : `1/${n * n}`)).join(" + ")}) = ${num(share, 4)}.` : ""}`, above ? `These are taken out, so 1 − ${num(share, 4)} = ${num(1 - share, 4)} of the energy is left.` : `So ${num(100 * share)} percent of the energy gets through.`, `${num(above ? 1 - share : share, 4)} × ${P} = ${num(value)} W.`],
          sense: shape === "square" ? "Nearly all the energy sits in the first few tones. The many high ones make the edges sharp and carry very little." : "A sawtooth has the even tones too, so its first tone has a smaller share than in a square wave.",
          proof: () => { const f = shape === "square" ? square : (t: number) => 2 * t - 1, whole = area((t) => f(t) ** 2, 0, 1), part = ns.reduce((s, n) => s + strength(f, n) ** 2 / 2, 0) / whole; return P * (above ? 1 - part : part); },
        });
      }
      if (kind === 1) {
        const a0 = r.int(0, 5), b1 = r.int(2, 8), x = r.int(1, 8), avg = a0 * a0 + (b1 * b1 + x * x) / 2, n = r.int(2, 7), rest = avg - a0 * a0 - (b1 * b1) / 2;
        return either(r, "V", "How much of the average is left when you take away what the known parts bring?", {
          question: `A meter shows that the average of the square of a voltage is ${num(avg)}, in volts squared. The voltage has ${a0 ? `a steady part of ${a0} V, ` : ""}a first harmonic of strength ${b1} V${a0 ? "," : ""} and one more, the ${NTH[n]}. How strong is the ${NTH[n]}?`,
          right: { value: x, why: `The known parts bring ${a0 ? `${a0 * a0} + ` : ""}½ × ${b1}² = ${num(avg - rest)}. The rest, ${num(rest)}, is ½ x², so x = ${x} V.` },
          wrong: wrongs(
            [Math.sqrt(rest), "You forgot that a tone brings only half of its square. So the square is twice the rest.", "wrong-average", [`√${num(rest)} = ${num(Math.sqrt(rest))}`]],
            [rest, `${num(rest)} is what this tone brings to the average of the square. It is ½ x², and x itself is asked.`, "stopped-early", [`${num(avg)} − ${num(avg - rest)} = ${num(rest)}`]],
            [2 * rest, "That is x². The root is still missing.", "square-lost", [`2 × ${num(rest)} = ${num(2 * rest)}`]],
            avg - a0 * a0 - b1 * b1 > 0 && [Math.sqrt(2 * (avg - a0 * a0 - b1 * b1)), "You took away the whole square of the first harmonic. It brings only half of it.", "wrong-average", [`${num(avg)} − ${a0 ? `${a0 * a0} − ` : ""}${b1 * b1} = ${num(avg - a0 * a0 - b1 * b1)}`, `√(2 × ${num(avg - a0 * a0 - b1 * b1)}) = ${num(Math.sqrt(2 * (avg - a0 * a0 - b1 * b1)))}`]],
          ),
          solution: ["The energies of the parts add up, and nothing else comes in.", `${a0 ? `The steady part brings ${a0}² = ${a0 * a0}, and the` : "The"} first harmonic brings ½ × ${b1}² = ${num((b1 * b1) / 2)}.`, `What is left is ${num(avg)} − ${num(avg - rest)} = ${num(rest)}.`, `This is ½ x², so x² = ${num(2 * rest)} and x = ${x} V.`],
          sense: "The meter knows nothing about harmonics. Still, bookkeeping alone finds the hidden one.",
          proof: () => solve((q) => area((t) => (a0 + b1 * sin(2 * PI * t) + q * sin(2 * PI * n * t)) ** 2, 0, 1, 400) - avg, 0, 50),
        });
      }
      const T = r.pick([1, 2, 3, 4, 6]), H = (T * T) / 4, ask = r.pick(["share", "strength"] as const), n = r.int(2, 5);
      const f = (t: number) => (T * (t - 0.5)) ** 2;
      if (ask === "strength") return either(r, "mm", "Going deeper has the result aₙ = T²/(π² n²).", {
        question: `A curve is made of bowl-shaped arcs, f = (t − T/2)² in each period, with T = ${T} s and f in millimeters. It is ${num(H)} mm high at its corners. How strong is its ${NTH[n]} harmonic?`,
        right: { value: (T * T) / (PI ** 2 * n * n), why: `T²/(π² n²) = ${T * T} / (9.87 × ${n * n}) = ${num((T * T) / (PI ** 2 * n * n))} mm.` },
        wrong: wrongs(
          [(T * T) / (PI ** 2 * n), "You divided by n. The bowls meet in a corner and do not jump, so it is n².", "wrong-falloff", [`${T * T} / (9.87 × ${n}) = ${num((T * T) / (PI ** 2 * n))}`]],
          [(T * T) / (2 * PI ** 2 * n * n), "That is the average of the product, which shows half of the strength.", "wrong-average", [`½ × ${T * T} / (9.87 × ${n * n}) = ${num((T * T) / (2 * PI ** 2 * n * n))}`]],
          [H / (n * n), "You began with the height of the corners. All the harmonics together make that height, and the first one alone has less.", "look-of-curve", [`${num(H)} / ${n * n} = ${num(H / (n * n))}`]],
        ),
        solution: ["Trading the shape for its slope twice gives aₙ = 4/(n² ω²), with ω = 2π/T.", `So aₙ = T²/(π² n²), and T² = ${T * T}.`, `${T * T} / (9.87 × ${n * n}) = ${num((T * T) / (PI ** 2 * n * n))} mm.`],
        sense: "The bowls meet in a corner, so the tones must fade as 1/n². They do.",
        proof: () => strength(f, n),
      });
      // The tone asked for is number m, one less than n, so that the first one comes up too.
      const m = n - 1, share = (T ** 4 / (2 * PI ** 4 * m ** 4)) / (T ** 4 / 180), value = 100 * share, times4 = m > 1 ? ` × ${m ** 4}` : "", whole = (100 * share * 80) / 180, below = (text: string) => (m > 1 ? `(${text}${times4})` : text);
      return either(r, "%", "Take the steady part out of the average of the square first. What is left belongs to all the tones.", {
        question: `A curve is made of bowl-shaped arcs, f = (t − T/2)² in each period T. Going deeper gives the average of f² as T⁴/80, the average of f as T²/12, and the strength of tone n as T²/(π² n²). Which share of the energy of all the tones, without the steady part, is in the ${NTH[m]} harmonic?`,
        right: { value, why: `All tones together bring T⁴/80 − T⁴/144 = T⁴/180. Tone ${m} brings T⁴/(2π⁴${times4}). The share is 90/${below("π⁴")} = ${num(value)} percent.` },
        wrong: wrongs(
          [whole, "You left the steady part in the whole. The question is about the energy of the tones only.", "share-of-rest", [`T⁴/(2π⁴${times4}) ÷ (T⁴/80) = ${num(whole)} percent`]],
          [2 * value, "The ½ is missing. A tone brings half of the square of its strength.", "wrong-average", [`T⁴/${below("π⁴")} ÷ (T⁴/180) = ${num(2 * value)} percent`]],
          m > 1 && [value * m * m, "You let the energy fade as 1/n². That is how the strengths fade, and energy goes with their squares.", "square-lost", [`92.4 / ${m ** 2} = ${num(value * m * m)} percent`]],
          m === 1 && [100 - value, "That is what is left for all the other tones.", "share-of-rest", [`100 − ${num(value, 4)} = ${num(100 - value)} percent`]],
        ),
        solution: ["The average of f² is the square of the steady part plus the energies of all the tones.", "So the tones have T⁴/80 − (T²/12)² = T⁴/80 − T⁴/144 = T⁴/180 together.", `Tone ${m} has ½ × (T²/${m > 1 ? `(π² × ${m * m})` : "π²"})² = T⁴/(2π⁴${times4}).`, `The share is 180/(2π⁴${times4}) = ${num(value)} percent. The T has dropped out.`],
        sense: "Set all these shares together equal to 1, and you have the sum 1 + 1/16 + 1/81 + … = π⁴/90 from the lesson.",
        proof: () => { const mean = area(f, 0, 1); return (100 * (strength(f, m) ** 2 / 2)) / area((t) => (f(t) - mean) ** 2, 0, 1); },
      });
    },
  },
  {
    id: "shared-harmonics", name: "Notes that share harmonics",
    spot: "Two notes sound together, or one is a fifth, a third or an octave above another. You are asked where their tones meet, how they beat, or which frequency a note of a scale has.",
    teach: [
      "Put two ladders side by side against a wall. One has a rung every 20 cm, the other every 30 cm. At 60 cm, 120 cm and 180 cm two rungs are at the same height. A note is such a ladder: its harmonics are rungs at 1, 2, 3 and more times the lowest. Two notes agree when many rungs meet low down.",
      "With 200 and 300 Hz the third rung of the first and the second rung of the other are both at 600 Hz. Now the second note is a little off, 301 Hz. Its second rung is at 602. Two tones at 600 and 602 Hz beat twice a second. That is what you hear, not the 101 Hz between the notes.",
      "An interval is a ratio, not a distance. A fifth up means times 3/2, wherever you begin. Two intervals one after the other multiply. That is why the piano can never be perfect. Multiply by 3/2 as often as you like, and you never land exactly on a power of 2, because a power of 3 is never a power of 2.",
    ],
    see: {
      demo: { plot: "beatloud" },
      guess: "These two tones stand for two rungs that should meet. Make the second one as strong as the first and set the difference to 2 Hz. How often does the sound fade away in one second? And with 0.5 Hz?",
      saw: "It fades twice a second, and with 0.5 Hz only once in two seconds. The beats count the difference. When a tuner brings the rungs together, the wavering gets slower and slower and stops.",
    },
    plan: [
      "Write the ratio of the interval as two small whole numbers, such as 3 to 2.",
      "The rungs that meet: the lower note uses the larger number, the higher note the smaller one.",
      "Work out both frequencies. If they are equal, the interval is pure. If not, their difference is the number of beats each second.",
      "To go up by several intervals, multiply the ratios.",
    ],
    say: {
      ask: "How can a tuner hear that a fifth is a tiny bit off, when the two notes are 100 Hz apart?",
      points: ["Each string sounds a whole row of harmonics", "The third harmonic of the lower and the second of the higher should be equal", "If the fifth is off, these two differ by a few hertz", "Two tones that differ by a few hertz beat, and the tuner counts the beats"],
      model: "The tuner does not listen to the two lowest tones. Each string also sounds its harmonics. The third of the lower string and the second of the higher one should fall together. If the fifth is a little off, they differ by a hertz or two, and then they beat, once or twice a second. The tuner turns the pin until this slow wavering stops.",
    },
    step: "Why some notes agree",
    before: { lesson: "beats", what: "why two tones that are close together swell and fade, as often as their frequencies differ" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const [name, p, q] = r.pick(INTERVALS), base = r.pick([20, 25, 30, 40, 50, 55, 60, 65, 70, 80]), low = p * base, high = q * base, kind = r.int(0, 2), [a, b] = r.pick(([["violin", "flute", 196, 262], ["guitar string", "second guitar string", 82, 82], ["cello", "viola", 65, 131], ["organ pipe", "second pipe", 20, 20], ["horn", "trumpet", 62, 165]] as const).filter((x) => low >= x[2] && high >= x[3]));
        if (kind === 0) return either(r, "Hz", "Write the harmonics of both notes in two rows.", {
          question: `A ${a} plays ${low} Hz and a ${b} plays ${high} Hz, a ${name} higher. Both have all their harmonics. What is the lowest frequency at which both have a tone?`,
          right: { value: p * q * base, why: `${q} × ${low} = ${num(p * q * base)} and ${p} × ${high} = ${num(p * q * base)}. No lower rung is in both rows.` },
          wrong: wrongs(
            [2 * high, `${2 * high} Hz is a tone of the higher note. In the row of the lower one it would be number ${num((2 * high) / low)}, and there is no such harmonic.`, "wrong-row", [`2 × ${high} = ${2 * high}`]],
            [low + high, "You added the two. That gives no harmonic of either note.", "added-plainly", [`${low} + ${high} = ${low + high}`]],
            [base, `${base} Hz goes into both of them, but it is lower than both. Harmonics lie above their note, never below it.`, "upside-down", [`${low} = ${p} × ${base}, ${high} = ${q} × ${base}`]],
          ),
          solution: [`The lower note has ${Array.from({ length: q }, (_, i) => num((i + 1) * low)).join(", ")} Hz and so on.`, `The higher one has ${Array.from({ length: p }, (_, i) => num((i + 1) * high)).join(", ")} Hz and so on.`, `The first number in both rows is ${num(p * q * base)} Hz.`],
          sense: "The lower down the two rows meet, the smoother the pair sounds.",
          proof: () => { for (let f = 1; ; f++) if (f % low === 0 && f % high === 0) return f; },
        });
        if (kind === 1) {
          const [second, p2, q2] = r.pick(INTERVALS), start = r.pick([100, 110, 120, 132, 150, 160, 180, 200, 220, 240, 264, 300]), one = (start * q) / p, value = (one * q2) / p2;
          return either(r, "Hz", "A step up is a factor. What does the second step start from?", {
            question: `Start at ${start} Hz. Go up by a pure ${name}, ${q} to ${p}, and from there by a pure ${second}, ${q2} to ${p2}. Which frequency do you reach?`,
            right: { value, why: `${start} × ${q}/${p} = ${num(one)} Hz, and ${num(one)} × ${q2}/${p2} = ${num(value)} Hz.` },
            wrong: wrongs(
              [start * (1 + (q - p) / p + (q2 - p2) / p2), "You measured both steps from the first note and added them. The second step starts from a higher note, so it covers more hertz.", "added-plainly", [`${start} + ${num((start * (q - p)) / p)} + ${num((start * (q2 - p2)) / p2)} = ${num(start * (1 + (q - p) / p + (q2 - p2) / p2))}`]],
              [one, "That is after the first step. The second one is still to come.", "stopped-early", [`${start} × ${q}/${p} = ${num(one)}`]],
              [(start * p * p2) / q / q2, "You turned the ratios over and went down. A higher note has the higher frequency.", "upside-down", [`${start} × ${p}/${q} × ${p2}/${q2} = ${num((start * p * p2) / q / q2)}`]],
              [start * (q / p + q2 / p2), "You added the two ratios. They have to be multiplied.", "added-plainly", [`${start} × (${q}/${p} + ${q2}/${p2}) = ${num(start * (q / p + q2 / p2))}`]],
            ),
            solution: ["Each interval is a factor, and the second one starts where the first one ends.", `First step: ${start} × ${q}/${p} = ${num(one)} Hz.`, `Second step: ${num(one)} × ${q2}/${p2} = ${num(value)} Hz.`],
            sense: Math.abs((q * q2) / (p * p2) - 2) < 1e-9 ? "Together these two make just an octave: twice the frequency." : `Together that is ${num((q * q2) / (p * p2))} times the first note. An octave would be 2 times.`,
            // Harmonic q of the old note is harmonic p of the new one, twice over.
            proof: () => solve((x) => p2 * x - q2 * solve((y) => p * y - q * start, 1, 5000), 1, 9000),
          });
        }
        const L = r.pick([30, 36, 40, 45, 48, 60, 64, 66, 72, 75, 80, 90, 120]), value = (L * p) / q;
        return either(r, "cm", "Half the length gives twice the frequency. So which way must the ratio go in?", {
          question: `Two equal strings are equally tight. One is ${L} cm long. How long must the sounding part of the other be, so that it plays a pure ${name} higher, ${q} to ${p}?`,
          right: { value, why: `A frequency ${q}/${p} times as high needs a length ${p}/${q} times as long: ${L} × ${p}/${q} = ${num(value)} cm.` },
          wrong: wrongs(
            [(L * q) / p, "That string is longer, so it would sound lower. Short strings are the high ones.", "upside-down", [`${L} × ${q}/${p} = ${num((L * q) / p)}`]],
            [L / 2, `Half the length gives an octave, twice the frequency. That shows the way, but here ${q}/${p} of the frequency is wanted.`, "stopped-early", [`${L} / 2 = ${num(L / 2)}`]],
            [L - (L * (q - p)) / p, `You took away ${num((100 * (q - p)) / p)} percent of the length. But the length is divided by the ratio, not made shorter by the same percentage.`, "added-plainly", [`${L} − ${num((L * (q - p)) / p)} = ${num(L - (L * (q - p)) / p)}`]],
          ),
          solution: ["On equal strings a wave runs equally fast. A string of half the length is through with its trip in half the time, so its frequency is twice as high.", `So length and frequency go opposite ways. For ${q}/${p} of the frequency take ${p}/${q} of the length.`, `${L} × ${p}/${q} = ${num(value)} cm.`],
          sense: `It is shorter than ${L} cm and longer than half of it, as it should be for a step of less than an octave.`,
          proof: () => solve((x) => 1 / (2 * x) / (1 / (2 * L)) - q / p, 1, 200),
        });
      }
      if (level === 2) {
        const [name, p, q] = r.pick(INTERVALS), base = r.pick([20, 25, 30, 40, 44, 50, 55, 60, 65, 66, 70, 80, 88]), low = p * base, pure = q * base, off = r.pick([-3, -2, -1.5, -1, -0.5, 0.5, 1, 1.5, 2, 3]), high = pure + off, beats = Math.abs(q * low - p * high), instrument = r.pick(["Two strings of a piano", "Two pipes of an organ", "Two strings of a harp", ...(low >= 196 ? ["Two strings of a violin"] : [])]);
        if (p < 2 || beats > 12) return null;
        if (r.chance(0.35)) return either(r, "Hz", "The beats belong to two harmonics. Which harmonic of the higher note is one of them?", {
          question: `${instrument} should make a pure ${name}, ${q} to ${p}. The lower one gives exactly ${low} Hz. The two harmonics that should fall together beat ${beats === 1 ? "once" : `${num(beats)} times`} a second, and the higher note is a little too ${off > 0 ? "high" : "low"}. By how many hertz is it off?`,
          right: { value: Math.abs(off), why: `Harmonic ${p} of the higher note is ${num(beats)} Hz off, and that is ${p} times as much as the note itself: ${num(beats)} / ${p} = ${num(Math.abs(off))} Hz.` },
          wrong: wrongs(
            [beats, `That is how far harmonic ${p} of the higher note is off. The note itself is off ${p} times less.`, "ground-tones-only", [`${num(beats)} ${beats === 1 ? "beat" : "beats"} a second, so ${num(beats)} Hz`]],
            [beats * p, "You multiplied. But the harmonic is off by more than the note, so you have to divide.", "upside-down", [`${num(beats)} × ${p} = ${num(beats * p)}`]],
            [beats / q, `You divided by ${q}, the number of the lower note's harmonic. For the higher note it is number ${p}.`, "upside-down", [`${num(beats)} / ${q} = ${num(beats / q)}`]],
          ),
          solution: [`In a pure ${name} harmonic ${q} of the lower note and harmonic ${p} of the higher note are equal, here ${num(q * low)} Hz.`, `Now they beat ${beats === 1 ? "once" : `${num(beats)} times`} a second, so harmonic ${p} of the higher note is ${num(beats)} Hz away from that.`, `It is ${p} times the note, so the note is off by ${num(beats)} / ${p} = ${num(Math.abs(off))} Hz. It gives ${num(high, 5)} Hz in place of ${pure} Hz.`],
          sense: "The harmonics work like a magnifying glass. They make a small mistake large enough to hear.",
          proof: () => solve((x) => p * x - (q * low + Math.sign(off) * beats), 1, 5000) - pure > 0 ? high - pure : pure - high,
        });
        return either(r, "beats a second", "Find the two harmonics that should be equal. The beats are their difference.", {
          question: `${instrument} should make a pure ${name}, ${q} to ${p}. The lower one gives ${low} Hz. The higher one should give ${pure} Hz but gives ${num(high, 5)} Hz. The two harmonics that should fall together now beat. How many times a second?`,
          right: { value: beats, why: `${q} × ${low} = ${num(q * low)} Hz and ${p} × ${num(high, 5)} = ${num(p * high, 5)} Hz. The difference is ${num(beats)}.` },
          wrong: wrongs(
            [Math.abs(off), `That is how far the higher note itself is off. Its harmonic number ${p} is off ${p} times as much.`, "ground-tones-only", [`${pure} and ${num(high, 5)}: a difference of ${num(Math.abs(off))}`]],
            [q * Math.abs(off), `You used harmonic ${q} of the higher note. It is the lower note that needs the larger number.`, "upside-down", [`${q} × ${num(Math.abs(off))} = ${num(q * Math.abs(off))}`]],
            [high - low, "That is the distance between the two notes. It is far too fast to be heard as a wavering.", "ground-tones-only", [`${num(high, 5)} − ${low} = ${num(high - low, 5)}`]],
          ),
          solution: [`In a pure ${name} harmonic ${q} of the lower note and harmonic ${p} of the higher note are equal.`, `Now they are ${q} × ${low} = ${num(q * low)} Hz and ${p} × ${num(high, 5)} = ${num(p * high, 5)} Hz.`, `Two close tones beat as often as they differ: ${num(beats)} ${beats === 1 ? "time" : "times"} a second.`],
          sense: `A mistake of only ${num(Math.abs(off))} Hz becomes easy to hear, because the harmonics make it ${p} times as large.`,
          // The time until one harmonic is a whole cycle ahead of the other.
          proof: () => 1 / solve((t) => Math.abs(q * low * t - p * high * t) - 1, 0, 10),
        });
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [name, p, q, steps] = r.pick([["fifth", 2, 3, 7], ["fourth", 3, 4, 5], ["major third", 4, 5, 4], ["minor third", 5, 6, 3]] as const), f0 = r.pick([110, 131, 147, 165, 196, 220, 247, 262, 294, 330]), ratio = round(2 ** (steps / 12), 6), high = f0 * ratio, value = round(Math.abs(p * high - q * f0), 3), six = (x: number) => num(round(x, 6), 6);
        return either(r, "beats a second", "Compare the two harmonics that would fall together in a pure interval. Keep all digits until the end.", {
          question: `On a piano every half step has the same ratio, 1.05946, and a ${name} is ${steps} half steps, a ratio of ${six(ratio)}. A pure one would be ${q}/${p}. The lower note is ${f0} Hz. How often do harmonic ${q} of the lower and harmonic ${p} of the higher note beat?`,
          right: { value, why: `${q} × ${f0} = ${num(q * f0)} Hz, and ${p} × ${six(ratio)} × ${f0} = ${six(p * high)} Hz. The difference is ${num(round(value, 3))}.` },
          wrong: wrongs(
            [value / p, `That is how far the higher note itself is from the pure one. Its harmonic number ${p} is off ${p} times as much.`, "ground-tones-only", [`${six(high)} against ${six((f0 * q) / p)}: about ${num(round(value / p, 4), 4)}`]],
            [high - f0, "That is the distance between the two notes, far too fast for a wavering.", "ground-tones-only", [`${six(high)} − ${f0} = ${num(high - f0)}`]],
            [(q * value) / p, `You compared harmonic ${q} of both notes. For the higher note it is number ${p}.`, "upside-down", [`${q} × ${num(round(value / p, 4), 4)} = ${num(round((q * value) / p, 3))}`]],
          ),
          solution: [`The higher note is ${six(ratio)} × ${f0} = ${six(high)} Hz.`, `Its harmonic ${p} is ${six(p * high)} Hz, and harmonic ${q} of the lower note is ${num(q * f0)} Hz.`, `In a pure ${name} the two would be equal. Here they differ by ${num(round(value, 3))} Hz, and that is the number of beats each second.`],
          sense: steps === 7 || steps === 5 ? "Slow enough to be heard only if you listen for it. Fifths and fourths are nearly pure on a piano." : "That is a clear roughness. The thirds pay the price for a piano that can play in every key.",
          proof: () => { let note = f0; for (let i = 0; i < steps; i++) note *= Math.exp(Math.LN2 / 12); return Math.abs(p * note - q * f0); },
        });
      }
      if (kind === 1) {
        const [from, a, b, to, c, d, name, p, q] = r.pick([["D", 9, 8, "A", 5, 3, "fifth", 2, 3], ["D", 9, 8, "F", 4, 3, "minor third", 5, 6], ["A", 5, 3, "the next D", 9, 4, "fourth", 3, 4]] as const), C = r.pick([240, 246, 252, 256, 258, 261, 264, 270, 276, 280, 288]);
        const low = (C * a) / b, high = (C * c) / d, one = q * low, two = p * high, value = Math.abs(one - two), five = (x: number) => num(round(x, 5), 5);
        return either(r, "beats a second", `Work out ${from} and ${to} in hertz first. Then compare the harmonics that would be equal in a pure ${name}.`, {
          question: `In the scale made of pure chords, ${from} is ${a}/${b} of C and ${to} is ${c}/${d} of C. Here C has ${C} Hz. From ${from} up to ${to} should be a ${name}, ${q} to ${p}. How often do harmonic ${q} of ${from} and harmonic ${p} of ${to} beat?`,
          right: { value, why: `${from} has ${five(low)} Hz and ${to} has ${five(high)} Hz. ${q} × ${five(low)} = ${five(one)} and ${p} × ${five(high)} = ${five(two)}. They differ by ${num(value)}.` },
          wrong: wrongs(
            [value / p, `That is how far ${to} itself is from a pure ${name}. Its harmonic ${p} is off ${p} times as much.`, "ground-tones-only", [`${five(low)} × ${q}/${p} = ${five((low * q) / p)}`, `${five((low * q) / p)} against ${five(high)}: ${num(value / p)}`]],
            [high - low, "That is the distance between the two notes. It is far too fast for a wavering.", "ground-tones-only", [`${five(high)} − ${five(low)} = ${num(round(high - low, 4), 4)}`]],
            [(q * value) / p, `You used harmonic ${q} for both notes. For the higher note it is harmonic ${p}.`, "upside-down", [`${q} × ${num(value / p)} = ${num((q * value) / p)}`]],
          ),
          solution: [`${from} = ${C} × ${a}/${b} = ${five(low)} Hz and ${to} = ${C} × ${c}/${d} = ${five(high)} Hz.`, `Harmonic ${q} of ${from} is ${five(one)} Hz, harmonic ${p} of ${to} is ${five(two)} Hz.`, `In a pure ${name} they would be equal. They differ by ${num(value)} Hz, so there are ${num(value)} beats a second.`],
          sense: "The scale was built to sound right from C. Start on another note, and some of its steps come out rough. This is one of them.",
          proof: () => 1 / solve((t) => Math.abs(one * t - two * t) - 1, 0, 1),
        });
      }
      const [name, q, p, count, octaves] = r.pick([["fifths", 3, 2, 2, 1], ["fifths", 3, 2, 3, 1], ["fifths", 3, 2, 4, 2], ["fifths", 3, 2, 5, 2], ["major thirds", 5, 4, 2, 0], ["major thirds", 5, 4, 3, 0], ["fourths", 4, 3, 2, 0], ["fourths", 4, 3, 3, 1], ["fourths", 4, 3, 4, 1]] as const), start = r.pick([100, 110, 120, 128, 160, 200, 220, 256, 264, 300]), up = start * (q / p) ** count, value = up / 2 ** octaves, words = ["no", "one octave", "two octaves"];
      return either(r, "Hz", "Every step multiplies. An octave down divides by 2.", {
        question: `Start at ${start} Hz and go up by ${["", "", "two", "three", "four", "five"][count]} pure ${name}, ${q} to ${p} each${octaves ? `, and then down by ${words[octaves]}` : ""}. Where do you land?`,
        right: { value, why: `${start} × (${q}/${p})${raised(count)} = ${num(round(up, 6), 6)} Hz${octaves ? `, and divided by ${2 ** octaves} that is ${num(round(value, 6), 6)} Hz` : ""}.` },
        wrong: wrongs(
          [(start * (1 + (count * (q - p)) / p)) / 2 ** octaves, `You added ${num((start * (q - p)) / p)} Hz for every step. But each step starts from a higher note, so it is a factor and covers more hertz each time.`, "added-plainly", [`${start} + ${count} × ${num((start * (q - p)) / p)} = ${num(start * (1 + (count * (q - p)) / p))}`, ...(octaves ? [`${num(start * (1 + (count * (q - p)) / p))} / ${2 ** octaves} = ${num((start * (1 + (count * (q - p)) / p)) / 2 ** octaves)}`] : [])]],
          octaves > 0 && [up, `That is before you go down by ${words[octaves]}.`, "stopped-early", [`${start} × ${num(round((q / p) ** count, 6), 6)} = ${num(round(up, 6), 6)}`]],
          octaves > 1 && [up / 2, "Two octaves down means dividing by 2 twice.", "stopped-early", [`${num(round(up, 6), 6)} / 2 = ${num(round(up / 2, 6), 6)}`]],
          [(start * (p / q) ** count) / (octaves ? 2 ** octaves : 1), "You went down in place of up. A step up makes the frequency larger.", "upside-down", [`${start} × ${num(round((p / q) ** count, 4), 4)}${octaves ? ` / ${2 ** octaves}` : ""} = ${num((start * (p / q) ** count) / 2 ** octaves)}`]],
          octaves === 0 && [(start * q) / p, "That is only the first step.", "stopped-early", [`${start} × ${q}/${p} = ${num((start * q) / p)}`]],
        ),
        solution: [`Each step multiplies the frequency by ${q}/${p}. ${capital(["", "", "two", "three", "four", "five"][count])} steps multiply it by ${num(round((q / p) ** count, 6), 6)}.`, `${start} × ${num(round((q / p) ** count, 6), 6)} = ${num(round(up, 6), 6)} Hz.`, octaves ? `Going down by ${words[octaves]} divides by ${2 ** octaves}: ${num(round(value, 6), 6)} Hz.` : "No octave has to be taken away here."],
        sense: name === "major thirds" && count === 3 ? "Three major thirds should make an octave, and on a piano they do. Pure ones fall a little short of twice the first note." : name === "fifths" && count === 4 ? "This should be a major third, 1.25 times the first note. Pure fifths give 1.266, a little too much." : "However many pure steps you take, you never come back exactly to an octave of the first note.",
        proof: () => { let f = start; for (let i = 0; i < count; i++) f = solve((x) => p * x - q * f, 1, 20000); for (let i = 0; i < octaves; i++) f = solve((x) => 2 * x - f, 1, 20000); return f; },
      });
    },
  },
  {
    id: "new-tones", name: "Bent answers make new tones",
    spot: "Something does not answer in exact proportion: a loudspeaker at its limit, a crystal in laser light, a receiver. New frequencies come out that nobody put in.",
    teach: [
      "Take a wave in four steps: 1, 0, −1, 0, and again 1, 0, −1, 0. Square it: 1, 0, 1, 0, 1, 0, 1, 0. Look at the rhythm. The square comes back twice as often as the wave, and it lies above zero on average. Those are the two new things: a tone at twice the frequency and a steady part of ½.",
      "Anything whose answer is a little bent has such a square in it: output = x + e x². The first part passes the tone on. The second part, small as e is, adds the new ones.",
      "Now put two tones in, 500 and 700 Hz. Together they swell and fade 200 times a second. The square is large in every swell and small between, so it goes up and down 200 times a second. That is a true tone now, the difference. The product of the two also has the sum in it, 1,200 Hz.",
      "And the square has one more trick. Put in twice as much, and the new tones are four times as strong. So they are hidden in weak sounds and weak light, and they come out in strong ones.",
    ],
    see: {
      demo: { plot: "bent" },
      guess: "Set the bend to 0.5 and the second tone to 1. New tones appear at 10 cycles, twice the first tone, and at 1 and 11 cycles, the difference and the sum. Which of them will be the strongest?",
      saw: "The ones at 1 and 11 have 0.50, the one at 10 has 0.25. A mixed product occurs twice when you square a sum, so sum and difference come out twice as strong as the doubles.",
    },
    plan: [
      "Ask whether the answer is in proportion. If it is, no new tones come out.",
      "Write down what the square gives: twice each tone, every sum, every difference, and a steady part.",
      "For strengths: a tone of strength p gives ½ e p² at twice its frequency. Two tones of the strengths p and q give e p q at the sum and as much at the difference.",
      "For light, work with frequencies. Twice the frequency is half the wavelength.",
    ],
    say: {
      ask: "I play two clean, high tones over a cheap loudspeaker at full volume and hear a low hum as well. Where does it come from?",
      points: ["The loudspeaker does not answer in proportion when it is pushed hard", "So its answer has a part that goes with the square of the input", "The square of two tones contains their difference and their sum", "The difference of two high tones can be a low tone"],
      model: "The hum was made in the loudspeaker. Pushed so hard, it no longer moves in proportion to the signal, so its motion has a small part with the square in it. Squaring two tones gives products, and a product of two tones is a tone at the sum and one at the difference. If the two high ones are 100 Hz apart, the difference is a 100 Hz hum. Turn the volume down, and it fades much faster than the rest.",
    },
    step: "When things do not answer in proportion",
    before: { lesson: "beats", what: "that a product of two cosines is a tone at the sum and a tone at the difference" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const [wave0, laser] = r.pick([[1064, "a neodymium laser"], [1030, "an ytterbium laser"], [946, "a neodymium laser on its weaker line"], [1342, "a neodymium laser on its longest line"], [800, "a titanium and sapphire laser"], [694, "a ruby laser"], [1550, "a laser for glass fibers"], [1120, "a fiber laser"], [914, "a neodymium laser in another crystal"], [860, "a diode laser"], [976, "a pump diode"], [1178, "a fiber laser for making yellow light"]] as const), back = r.chance(0.4), value = back ? wave0 : wave0 / 2;
          const color = (l: number) => (l < 400 ? "in the ultraviolet" : l < 450 ? "violet" : l < 495 ? "blue" : l < 570 ? "green" : l < 590 ? "yellow" : l < 620 ? "orange" : l < 720 ? "red" : "in the infrared, where the eye sees nothing");
          return either(r, "nm", "Light goes at the same speed in both cases. If it swings twice as often, how long is one wave?", {
            question: back ? `Light of ${num(wave0 / 2)} nm comes out of a crystal that doubles the frequency. The light that went in came from ${laser}. What was its wavelength?` : `Light of ${num(wave0)} nm from ${laser} goes through a crystal that doubles the frequency. What wavelength comes out?`,
            right: { value, why: back ? `The light that went in swings half as often, so its waves are twice as long: 2 × ${num(wave0 / 2)} = ${num(wave0)} nm.` : `Twice the frequency at the same speed means half the wavelength: ${num(wave0)} / 2 = ${num(wave0 / 2)} nm.` },
            wrong: wrongs(
              [back ? wave0 / 4 : 2 * wave0, back ? "You halved it once more. The light that went in was slower in its rhythm, so its waves were longer." : "You doubled the wavelength. What swings twice as often gets only half as far in one swing.", "upside-down", [back ? `${num(wave0 / 2)} / 2 = ${num(wave0 / 4)}` : `2 × ${num(wave0)} = ${num(2 * wave0)}`]],
              [back ? wave0 / 2 : wave0, "That would be right if the crystal answered in exact proportion. Then the light would come out as it went in.", "always-linear", ["The light only passes through."]],
              [back ? 2 * wave0 : wave0 / 4, "That is a factor of 4. The frequency changes by a factor of 2, and the wavelength by the same factor the other way.", "square-lost", [back ? `4 × ${num(wave0 / 2)} = ${num(2 * wave0)}` : `${num(wave0)} / 4 = ${num(wave0 / 4)}`]],
            ),
            solution: ["Wavelength times frequency is the speed of light, and that is the same before and behind the crystal.", `The frequency ${back ? "of the light that went in is half as large, so its wavelength is twice as long" : "is doubled, so the wavelength is halved"}.`, `${back ? `2 × ${num(wave0 / 2)}` : `${num(wave0)} / 2`} = ${num(value)} nm.`],
            sense: wave0 >= 1440 ? "Both lie in the infrared, where the eye sees nothing. Only an instrument can tell the two apart." : `The light that comes out is ${color(wave0 / 2)}. What went in was ${color(wave0)}.`,
            proof: () => { const out = (t: number) => cos(2 * PI * t) ** 2; let best = 1; for (let n = 1; n < 6; n++) if (strength(out, n) > strength(out, best)) best = n; return back ? (wave0 / 2) * best : wave0 / best; },
          });
        }
        const f1 = 10 * r.int(20, 90), f2 = f1 + 10 * r.int(3, 60), ask = r.pick(["difference", "sum", "low", "high"] as const), where = r.pick(["go into a loudspeaker that is driven too hard", "go into an amplifier that is not quite linear", "reach an ear, both of them very loud", "go into a cheap microphone close to its limit"]);
        const value = ask === "sum" ? f1 + f2 : ask === "difference" ? f2 - f1 : ask === "low" ? Math.min(f2 - f1, 2 * f1) : 2 * f2;
        if ([f1, f2].some((x) => Math.abs(x - value) < 0.05 * value)) return null;
        const asks = { difference: "What frequency has the difference tone that it adds?", sum: "What frequency has the sum tone that it adds?", low: "Its answer is x + e x². Which is the lowest new tone that comes out?", high: "Its answer is x + e x². Which is the highest new tone that comes out?" };
        return either(r, "Hz", "The square of two tones gives twice each one, their sum and their difference.", {
          question: `Two tones, ${f1} Hz and ${num(f2)} Hz, ${where}. ${asks[ask]}`,
          right: { value, why: ask === "sum" ? `${f1} + ${num(f2)} = ${num(value)} Hz.` : ask === "high" ? `The new tones are ${num(f2 - f1)}, ${num(2 * f1)}, ${num(f1 + f2)} and ${num(2 * f2)} Hz. The highest is twice the higher tone.` : `The new tones are ${num(f2 - f1)}, ${num(2 * f1)}, ${num(f1 + f2)} and ${num(2 * f2)} Hz${ask === "low" ? `, and the lowest of them is ${num(value)} Hz` : `. The difference is ${num(f2)} − ${f1} = ${num(value)} Hz`}.` },
          wrong: wrongs(
            [(f1 + f2) / 2, "That is the average. Two close tones may sound like one near the middle, but nothing new swings at that frequency.", "average-tone", [`(${f1} + ${num(f2)}) / 2 = ${num((f1 + f2) / 2)}`]],
            [ask === "low" ? f1 : f2, "That tone was in the input. It comes out as well, but it is not new.", "always-linear", ["Only what goes in comes out."]],
            [ask === "sum" ? f2 - f1 : ask === "difference" ? f1 + f2 : ask === "low" ? 2 * f1 : f1 + f2, ask === "sum" ? "That is the difference. It comes out too, but the sum was asked." : ask === "difference" ? "That is the sum. It comes out too, but the difference was asked." : ask === "low" ? "That tone does come out, but there is a lower one." : "That tone does come out, but there is a higher one.", "stopped-early", [ask === "sum" ? `${num(f2)} − ${f1} = ${num(f2 - f1)}` : ask === "low" ? `2 × ${f1} = ${num(2 * f1)}` : `${f1} + ${num(f2)} = ${num(f1 + f2)}`]],
          ),
          solution: ["The part e x² contains the square of the sum of both tones.", `Squaring gives each tone at twice its frequency, ${num(2 * f1)} and ${num(2 * f2)} Hz, and from the mixed product the sum, ${num(f1 + f2)} Hz, and the difference, ${num(f2 - f1)} Hz.`, `So the answer is ${num(value)} Hz.`],
          sense: value < f1 ? "A deep tone can come out of two higher ones. The ear notices it, because nobody has played it." : "New tones above the old ones make the sound harsh.",
          // Look for the tones in the square of the sum itself.
          proof: () => { const g = 10, a = f1 / g, b = f2 / g, out = (t: number) => (cos(2 * PI * a * t) + cos(2 * PI * b * t)) ** 2, there = (n: number) => Math.abs(2 * area((t) => out(t) * cos(2 * PI * n * t), 0, 1, 8 * b + 7)) > 0.1; const found = [2 * a, a, b, 2 * b, a + b, b - a, (a + b) / 2].filter((n) => Number.isInteger(n) && there(n)).sort((x, y) => x - y); return g * (ask === "low" ? found[0] : ask === "high" ? found[found.length - 1] : ask === "sum" ? found.find((n) => n !== 2 * a && n > b && n !== 2 * b) ?? NaN : found.find((n) => n !== 2 * a && n < b) ?? NaN); },
        });
      }
      if (level === 2) {
        const e = r.pick([0.02, 0.04, 0.05, 0.1, 0.2]), A = r.int(1, 6), B = r.int(1, 6), two = r.chance(0.5), fa = r.int(4, 9) * 100, fb = fa + r.int(1, 3) * 100;
        if (two) {
          const value = e * A * B, sum = r.chance(0.5);
          return either(r, "V", "Which product stands in the square of a sum? How often does it occur?", {
            question: `An amplifier answers with x + ${e} x², in volts. The input is ${A === 1 ? "" : `${A} `}cos At + ${B === 1 ? "" : `${B} `}cos Bt, two tones of ${fa} and ${num(fb)} Hz. How strong is the new tone at ${num(sum ? fa + fb : fb - fa)} Hz?`,
            right: { value, why: `That is the ${sum ? "sum" : "difference"}. The square holds 2 × ${A} × ${B} cos At cos Bt, and this product splits into sum and difference with ${A * B} each. Times ${e} that is ${num(value)} V.` },
            wrong: wrongs(
              [value / 2, "You used the ½ that belongs to the doubled tones. The mixed product occurs twice in the square, so sum and difference are stronger.", "wrong-average", [`½ × ${e} × ${A} × ${B} = ${num(value / 2)}`]],
              [2 * value, `2 × ${A} × ${B} is the whole product. It splits evenly into two tones, the sum and the difference.`, "wrong-average", [`${e} × 2 × ${A} × ${B} = ${num(2 * value)}`]],
              [e * (A + B), "You added the strengths. In the square they are multiplied.", "added-plainly", [`${e} × (${A} + ${B}) = ${num(e * (A + B))}`]],
              A !== B && [(e * Math.max(A, B) ** 2) / 2, `That is the doubled tone of the stronger input. At the ${sum ? "sum" : "difference"} both inputs work together.`, "stopped-early", [`½ × ${e} × ${Math.max(A, B)}² = ${num((e * Math.max(A, B) ** 2) / 2)}`]],
            ),
            solution: [`The new tones come from ${e} x². Square the sum: the two squares and the mixed product 2 × ${A} × ${B} cos At cos Bt.`, `By the rule for products, 2 cos At cos Bt = cos (A + B)t + cos (A − B)t. So the sum and the difference each get ${A} × ${B} = ${A * B}.`, `Times ${e}: ${num(value)} V at ${num(fa + fb)} Hz, and as much at ${num(fb - fa)} Hz.`],
            sense: "If one of the two tones is switched off, this new tone is gone. It needs both.",
            proof: () => Math.abs(2 * area((t) => { const x = A * cos(2 * PI * (fa / 100) * t) + B * cos(2 * PI * (fb / 100) * t); return (x + e * x * x) * cos((2 * PI * (sum ? fa + fb : fb - fa) * t) / 100); }, 0, 1, 1000)),
          });
        }
        const steady = r.chance(0.4), value = (e * A * A) / 2;
        if (A === 1 || e * A > 0.6) return null;
        return either(r, "V", "What is the square of a cosine, written as a steady part and a tone?", {
          question: `The output of an amplifier is x + ${e} x², in volts. The input is one tone, x = ${A} cos ωt. How ${steady ? "large is the steady voltage that is new in the output" : "strong is the new tone at twice the frequency"}?`,
          right: { value, why: `${e} × ${A}² cos² ωt = ${num(e * A * A)} × (½ + ½ cos 2ωt). So the ${steady ? "steady part" : "new tone"} is ${num(value)} V.` },
          wrong: wrongs(
            [e * A * A, "The ½ is missing. The square of a cosine is half steady and half a tone.", "wrong-average", [`${e} × ${A}² = ${num(e * A * A)}`]],
            [(e * A) / 2, `You used ${A} in place of ${A}². The whole input is squared, its strength as well.`, "square-lost", [`½ × ${e} × ${A} = ${num((e * A) / 2)}`]],
            [e / 2, `That holds for an input of strength 1. Here it is ${A}, and that comes in squared.`, "square-lost", [`${e} / 2 = ${num(e / 2)}`]],
            [A, "That is the tone that went in. It comes out too, at its own frequency.", "always-linear", [`${A} in, ${A} out`]],
          ),
          solution: ["The first part, x, only passes the tone on. Look at the second.", `${e} x² = ${e} × ${A}² × cos² ωt = ${num(e * A * A)} cos² ωt.`, "And cos² ωt = ½ + ½ cos 2ωt: half of it is steady, half is a tone at twice the frequency.", `So both new parts have ½ × ${num(e * A * A)} = ${num(value)} V.`],
          sense: `Next to the ${A} V of the tone itself that is ${num((100 * value) / A)} percent. Double the input, and the share doubles as well.`,
          proof: () => { const out = (t: number) => { const x = A * cos(2 * PI * t); return x + e * x * x; }; return steady ? area(out, 0, 1) : strength(out, 2); },
        });
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const p0 = r.pick([0.5, 1, 2, 3, 4]), k = r.pick([2, 3, 4, 5, 1.5, 2.5]), out = r.pick([2, 3, 4, 5, 6, 8, 10]), value = out * k * k, [stuff, into] = r.pick([["infrared light", "green"], ["red light", "ultraviolet"], ["infrared light", "blue"]] as const);
        if (value / 1000 > 0.08 * p0 * k) return null;
        return either(r, "mW", "The new wave's strength goes with the square of the old one's strength. And power goes with the square of a strength.", {
          question: `A crystal turns a little ${stuff} into ${into} light of twice the frequency. A beam of ${p0} W gives ${out} mW. The beam is made ${k} times as powerful. How much ${into} light comes out now?`,
          right: { value, why: `The new power goes with the square of the old power. ${k} times the power gives ${k} × ${k} = ${num(k * k)} times as much: ${num(value)} mW.` },
          wrong: wrongs(
            [out * k, `You let it grow in proportion. That is right for the light that only passes through. New light goes with the square.`, "square-lost", [`${k} × ${out} = ${num(k * out)}`]],
            [out, "The amount changes with the beam. If the crystal answered in proportion, there would be no new light at all.", "always-linear", [`${out} mW, as before`]],
            [out * k ** 4, `You used the fourth power. That would be right if the strength of the wave had grown ${k} times. Here it is the power, which is already a square.`, "square-lost", [`${k}⁴ × ${out} = ${num(k ** 4 * out)}`]],
          ),
          solution: ["The new wave comes from e x². So its strength goes with the square of the strength of the old wave.", "The power of the old wave also goes with the square of its strength. So the strength of the new wave goes with the power of the old one.", "The power of the new wave is the square of its strength, so it goes with the square of the old power.", `${k}² × ${out} = ${num(k * k)} × ${out} = ${num(value)} mW.`],
          sense: "That is why this effect had to wait for the laser. A lamp a thousand times weaker makes a million times less new light.",
          proof: () => { const made = (s: number) => strength((t) => { const x = s * cos(2 * PI * t); return x + 0.01 * x * x; }, 2) ** 2; return (out * made(Math.sqrt(k))) / made(1); },
        });
      }
      if (kind === 1) {
        const [l1, l2] = r.pick([[1064, 532], [1064, 808], [1550, 1064], [1550, 780], [800, 400], [1064, 1550], [1030, 515], [1064, 860], [1319, 1064], [1342, 671], [810, 532], [1550, 980]] as const), six = (x: number) => String(round(x, 4)).slice(0, 9), value = 1 / (1 / l1 + 1 / l2), diff = 1 / Math.abs(1 / l1 - 1 / l2);
        return either(r, "nm", "Frequencies are added, not wavelengths. The frequency goes as 1 divided by the wavelength.", {
          question: `Two strong laser beams of ${num(l1)} nm and ${num(l2)} nm meet in a crystal, and light with the sum of the two frequencies comes out. What is its wavelength?`,
          right: { value, why: `The frequencies add, so 1/λ = 1/${num(l1)} + 1/${num(l2)}. That gives ${num(value)} nm.` },
          wrong: wrongs(
            [l1 + l2, "You added the wavelengths. It is the frequencies that add, and a higher frequency means a shorter wave.", "added-plainly", [`${num(l1)} + ${num(l2)} = ${num(l1 + l2)}`]],
            [(l1 + l2) / 2, "The average of the two does not come out of the crystal. New light has the sum or the difference of the frequencies.", "average-tone", [`(${num(l1)} + ${num(l2)}) / 2 = ${num((l1 + l2) / 2)}`]],
            [diff, "You took one frequency from the other. That is the difference, which can come out too, but the sum was asked.", "upside-down", [`1/${num(Math.min(l1, l2))} − 1/${num(Math.max(l1, l2))} = 1/${num(diff)}`]],
          ),
          solution: ["The crystal multiplies the two waves, and a product has the sum of the frequencies in it.", `A frequency is the speed of light divided by the wavelength. So the sum is c/${num(l1)} + c/${num(l2)}, and this is c/λ.`, `The c drops out: 1/λ = ${six(1 / l1)} + ${six(1 / l2)} = ${six(1 / value)}, counted in waves for each nanometer.`, `Turn it over: λ = ${num(value)} nm.`],
          sense: `It is shorter than each of the two, ${num(Math.min(l1, l2))} nm included. It has to be, for it swings faster than both.`,
          // Count waves along a short stretch of light: those of both beams together.
          proof: () => { const stretch = 1e6; return stretch / (stretch / l1 + stretch / l2); },
        });
      }
      const step = r.pick([0.4, 0.5, 0.6, 0.8, 1, 1.2, 1.4]), radio = r.chance(0.5), A = radio ? round(r.int(880, 1060) / 10, 5) : 100 * r.int(8, 30), gap = radio ? step : 100 * r.int(1, 5), B = round(A + gap, 6), lower = r.chance(0.5), value = round(lower ? 2 * A - B : 2 * B - A, 6), unit = radio ? "MHz" : "Hz", five = (x: number) => num(round(x, 6), 5);
      if (radio) {
        // Neighbors on the dial are too close to be told apart by three percent, so ask for the distance.
        const far = r.pick([2, 3]), value2 = round((far - 1) * gap, 6), kHz = round(value2 * 1000, 6);
        return either(r, "kHz", `Work out ${far === 2 ? "twice the lower frequency minus the higher one" : "3 times the lower frequency minus twice the higher one"}. Then compare with the lower station.`, {
          question: `Two radio stations, at ${five(A)} and ${five(B)} MHz, are so strong that the input of a receiver is driven past its limit. Its answer is bent in a complicated way and also makes a tone at ${far === 2 ? "twice the lower frequency minus the higher one" : "3 times the lower frequency minus twice the higher one"}. How far below the lower station does this ghost appear, in kilohertz?`,
          right: { value: kHz, why: `${far} × ${five(A)} − ${far === 2 ? "" : `${far - 1} × `}${five(B)} = ${five(far * A - (far - 1) * B)} MHz. That is ${num(kHz)} kHz below ${five(A)}.` },
          wrong: wrongs(
            [round(gap * 1000, 6) * (far === 2 ? 2 : 1), far === 2 ? "You counted the distance from the higher station. The lower one was asked." : `That is one distance. 3 times the lower minus twice the higher lies two distances away.`, "stopped-early", [far === 2 ? `${five(B)} − ${five(2 * A - B)} = ${five(2 * gap)} MHz` : `${five(B)} − ${five(A)} = ${five(gap)} MHz`]],
            [(gap * 1000) / 2, "That is half of the distance, the way to the average. Bent answers do not make averages.", "average-tone", [`${num(gap * 1000)} / 2 = ${num(gap * 500)}`]],
            [far * gap * 1000 * (far === 2 ? 1.5 : 1), `You took ${far === 2 ? 3 : far} distances. Count again: the lower station itself is the starting point.`, "stopped-early", [`${far === 2 ? 3 : far} × ${num(gap * 1000)} = ${num(far * gap * 1000 * (far === 2 ? 1.5 : 1))}`]],
          ),
          solution: [`A doubled tone at ${five(2 * A)} MHz would be far away from both. But a further bend multiplies it with the other station again, and that gives sums and differences.`, `${far} × ${five(A)} = ${five(far * A)} MHz, less ${far === 2 ? "" : `${far - 1} × ${five(B)} = `}${five((far - 1) * B)} MHz, is ${five(far * A - (far - 1) * B)} MHz.`, `The lower station is at ${five(A)} MHz, so the ghost lies ${five(value2)} MHz or ${num(kHz)} kHz below it.`],
          sense: "The ghost sits among the real stations, and no filter can take it out afterward. So the input of a receiver must stay in proportion even next to a strong sender.",
          proof: () => { const n1 = 20, n2 = 23, power = 2 * far - 1, out = (t: number) => (cos(2 * PI * n1 * t) + cos(2 * PI * n2 * t)) ** power; let n = n1 - 1, seen = 0; for (; n > 0; n--) if (Math.abs(2 * area((t) => out(t) * cos(2 * PI * n * t), 0, 1, 1200)) > 1e-3 && ++seen === far - 1) break; return ((n1 - n) / (n2 - n1)) * gap * 1000; },
        });
      }
      if (value <= 0 || value === 2 * (lower ? B : A) || Math.abs(value - A) < 0.07 * A || Math.abs(value - B) < 0.07 * B) return null;
      return either(r, unit, "First double one tone. Then let the doubled tone and the other one make a difference.", {
        question: `A tone of ${num(A)} Hz and one of ${num(B)} Hz go through two cheap amplifiers, one after the other. Each answers with x + e x². The first one doubles, among other things, the ${lower ? "lower" : "higher"} tone. In the second one this new tone and the ${lower ? "higher" : "lower"} one make a difference tone. Which frequency has it?`,
        right: { value, why: `2 × ${num(lower ? A : B)} − ${num(lower ? B : A)} = ${num(value)} Hz.` },
        wrong: wrongs(
          [gap, "That is the difference of the two tones that went in. It is made as well, but here the doubled tone is one of the partners.", "stopped-early", [`${num(B)} − ${num(A)} = ${num(gap)}`]],
          [2 * (lower ? A : B) + (lower ? B : A), "That is the sum. It is made too, but the question asks for the difference.", "upside-down", [`2 × ${num(lower ? A : B)} + ${num(lower ? B : A)} = ${num(2 * (lower ? A : B) + (lower ? B : A))}`]],
          [(A + B) / 2, "That is the average, and no bent answer makes it.", "average-tone", [`(${num(A)} + ${num(B)}) / 2 = ${num((A + B) / 2)}`]],
          [2 * (lower ? A : B), "That is the doubled tone. The difference with the other one is still to come.", "stopped-early", [`2 × ${num(lower ? A : B)} = ${num(2 * (lower ? A : B))}`]],
        ),
        solution: [`The square in the first amplifier makes a tone at 2 × ${num(lower ? A : B)} = ${num(2 * (lower ? A : B))} Hz.`, `This tone and the one of ${num(lower ? B : A)} Hz enter the second amplifier together.`, `Its square makes their difference: ${num(2 * (lower ? A : B))} − ${num(lower ? B : A)} = ${num(value)} Hz.`],
        sense: "It lies close to the tones that were played, so it is much more disturbing than the doubles far above.",
        proof: () => { const g = 100, a = A / g, b = B / g, first = (t: number) => { const x = cos(2 * PI * a * t) + cos(2 * PI * b * t); return x + 0.1 * x * x; }, tone = lower ? a : b, partner = lower ? b : a, double = 2 * area((t) => first(t) * cos(4 * PI * tone * t), 0, 1, 1000), second = (t: number) => (double * cos(4 * PI * tone * t) + cos(2 * PI * partner * t)) ** 2; for (let n = 1; n < 2 * tone; n++) if (n !== 2 * partner && Math.abs(2 * area((t) => second(t) * cos(2 * PI * n * t), 0, 1, 1000)) > 1e-4) return n * g; return NaN; },
      });
    },
  },
];

export const coach: LessonCoach = {
  lesson: "harmonics", mistakes, ideas,
  questions: {
    // A square wave jumps between +10 volts and −10 volts. How strong is its third harmonic?
    "1yktzit": {
      idea: "square-wave", level: 1,
      typed: [
        { value: 12.73, why: "That is the first harmonic. The third is three times weaker.", mistake: "wrong-falloff", work: ["4 × 10 / π = 12.7"] },
        { value: 3.333, why: "You took a third of the 10 volts. But the first tone is taller than the wave itself: 12.7 volts.", mistake: "look-of-curve", work: ["10 / 3 = 3.33"] },
        { value: 2.122, why: "That is the average of the wave times the test tone. It shows only half of the strength, so it has to be doubled.", mistake: "wrong-average", work: ["2 × 10 / (3 × π) = 2.12"] },
        { value: 1.415, why: "You divided by 3². That is the rule for a shape with corners. A square wave jumps, and its tones fade as 1/n.", mistake: "wrong-falloff", work: ["4 × 10 / (9 × π) = 1.41"] },
        { value: 8.488, why: "You used the whole jump of 20 volts as the height. The height counts from the middle, and there it is 10 volts to each side.", mistake: "look-of-curve", work: ["4 × 20 / (3 × π) = 8.49"] },
      ],
      solution: ["The wave has the height 10 volts on each side of zero.", "The first tone of a square wave is 4/π = 1.27 times the height: 12.7 volts. It has to stick out, so that it fills the corners.", "Tone number n is n times weaker, and 3 is odd, so the third tone is there.", "12.7 / 3 = 4.24 volts."],
      sense: "Check the middle of the wave with the first three tones: 12.7 − 4.24 + 2.55 = 11.0. The sum is on its way to 10.",
    },
    // Why does multiplying by sin 3ωt and averaging pick out the third harmonic and nothing else?
    zz08r0: {
      idea: "take-out-a-tone", level: 2, options: [{ mistake: "strong-wins" }, { mistake: "strong-wins" }, null],
      solution: ["Look at the product with another harmonic. By the rule for products it is the difference of two cosines, each with a whole number of cycles in the period.", "Such a cosine lies above zero as much as below. So the average is zero, however strong that harmonic is.", "The third harmonic times itself is a square. It never goes below zero, and its average is ½.", "So only the third harmonic is left in the average."],
      sense: "Think of the four beats 1, 1, −1, −1. Multiplied by 1, −1, 1, −1 they give 1, −1, −1, 1, and that adds up to zero. Multiplied by themselves they give 1, 1, 1, 1.",
    },
    // You pluck a string at one third of its length. How strong is its second mode compared with the first?
    vqka2b: {
      idea: "pluck-place", level: 2,
      typed: [
        { value: 50, why: "You divided by n once. That is the rule for a jump. A plucked string has a corner, and there the strength falls as 1/n².", mistake: "wrong-falloff", work: ["1/2 = 50 percent"] },
        { value: 100, why: "The two sines are equal, that is right. But there is also the 1/n² of the corner.", mistake: "wrong-falloff", work: ["sin 120° / sin 60° = 1"] },
        { value: 21.65, why: "That is the strength of the second mode by itself. The first mode has a sine as well, 0.866, and you have to divide by it.", mistake: "stopped-early", work: ["0.866 / 4 = 0.217"] },
        { value: 400, why: "You divided the first by the second. The question asks for the second compared with the first.", mistake: "upside-down", work: ["1 / (1/4) = 4"] },
      ],
      solution: ["The strength of mode n goes as sin(nπd/L) / n², with d/L = 1/3.", "Mode 1 has the angle 60° and the sine 0.866. Mode 2 has 120°, and its sine is 0.866 as well. At your finger both swing equally far.", "So only the n² decides: 1 against 1/4.", "The second mode has 25 percent of the first."],
      sense: "Mode 3 has its node at one third, so its sine, sin 180°, is zero. It is missing.",
    },
    // Where should you pluck a string so that its fourth harmonic is missing?
    a9am0c: {
      idea: "pluck-place", level: 1, options: [{ mistake: "node-or-hump" }, { mistake: "node-or-hump" }, null],
      solution: ["The fourth harmonic is the mode with four humps, each a quarter of the string long.", "Between the humps it has nodes, at 1/4, 1/2 and 3/4 of the string. There it does not move.", "Pull the string aside at a node, and this mode is not pulled along. So pluck at one quarter."],
      sense: "At one eighth you are on top of the first hump, the best place to start it. In the middle it would be missing too, along with all the even modes.",
    },
    // Two instruments play the same note, equally loud. What makes them sound different?
    "1udey0d": {
      idea: "same-note", level: 1, options: [null, { mistake: "pitch-mixed" }, { mistake: "look-of-curve" }],
      solution: ["The same note means that both patterns repeat equally often. So the basic frequency cannot be the difference.", "What is left is the shape within one period, and that is a list of harmonics with their strengths.", "When each one peaks changes the picture on a screen, but the ear hardly notices it. So it is the strengths."],
      sense: "Take away the higher harmonics with a filter, and a violin sounds like a soft flute.",
    },
    // A note has only two harmonics. The first has strength 4 and the second has strength 2.
    "28ais8": {
      idea: "energy-shares", level: 1,
      typed: [
        { value: 66.67, why: "You compared the strengths themselves. Energy goes with their squares.", mistake: "square-lost", work: ["4 / (4 + 2) = 66.7 percent"] },
        { value: 20, why: "That is the share of the second harmonic.", mistake: "share-of-rest", work: ["4 / 20 = 20 percent"] },
        { value: 400, why: "You divided by the energy of the second harmonic alone. The whole is both together.", mistake: "share-of-rest", work: ["16 / 4 = 400 percent"] },
      ],
      solution: ["The energy of a tone goes with the square of its strength.", "The first has 4² = 16, the second 2² = 4. The halves are the same for both and drop out.", "The whole is 16 + 4 = 20, so the first has 16 / 20 = 80 percent."],
      sense: "Twice as strong means four times the energy, and 80 is indeed four times 20.",
    },
    // One string plays 200 Hz. Another should play 300 Hz but gives 301 Hz.
    "1aoejtp": {
      idea: "shared-harmonics", level: 2,
      typed: [
        { value: 1, why: "That is how far the note itself is off. But it is its second harmonic that beats, and that is off twice as much.", mistake: "ground-tones-only", work: ["301 − 300 = 1"] },
        { value: 101, why: "That is the distance between the two notes. The beats come from two harmonics that nearly agree.", mistake: "ground-tones-only", work: ["301 − 200 = 101"] },
        { value: 3, why: "You used the third harmonic of the higher string. There it is the second, and the third belongs to the lower string.", mistake: "upside-down", work: ["3 × 1 = 3"] },
        { value: 602, why: "That is the frequency of one of the two harmonics. The beats are the difference between them.", mistake: "stopped-early", work: ["2 × 301 = 602"] },
      ],
      solution: ["The third harmonic of the first string is 3 × 200 = 600 Hz.", "The second harmonic of the other is 2 × 301 = 602 Hz.", "Two tones that lie close together beat as often as they differ: 602 − 600 = 2 times a second."],
      sense: "Two beats a second are easy to count. At exactly 300 Hz they would stop, and then the fifth is pure.",
    },
    // A green laser pointer makes infrared light of 1,064 nm.
    "1kop93m": {
      idea: "new-tones", level: 1,
      typed: [
        { value: 2128, why: "You doubled the wavelength. But light that swings twice as often gets only half as far in one swing.", mistake: "upside-down", work: ["2 × 1,064 = 2,128"] },
        { value: 1064, why: "That would be right if the crystal answered in exact proportion. Then the light would come out as it went in.", mistake: "always-linear", work: ["The light only passes through."] },
        { value: 266, why: "That is a factor of 4. The frequency is doubled, so the wavelength is halved, and only once.", mistake: "square-lost", work: ["1,064 / 4 = 266"] },
      ],
      solution: ["Wavelength times frequency is the speed of light. That is the same before and behind the crystal.", "The frequency is doubled, so the wavelength must be halved.", "1,064 / 2 = 532 nm."],
      sense: "Green light lies between about 500 and 570 nm. The pointer is green, so it fits.",
    },
    // You feed tones of 500 Hz and 700 Hz into a loudspeaker that is not quite linear.
    "1drs2br": {
      idea: "new-tones", level: 1, options: [{ mistake: "average-tone" }, null, { mistake: "always-linear" }],
      solution: ["The loudspeaker is not quite linear, so its answer has a small part with x² in it.", "Squaring the two tones gives doubles, 1,000 and 1,400 Hz, and from their product the sum, 1,200 Hz, and the difference, 200 Hz.", "Of the three choices only 200 Hz is among them."],
      sense: "The two tones together swell and fade 200 times a second. The square makes a real tone out of this swelling.",
    },
    // Which of these needs the highest frequencies to record well?
    "1qh9g0f": {
      idea: "sudden-needs-high", level: 1, options: [{ mistake: "soft-or-deep" }, null, { mistake: "soft-or-deep" }],
      solution: ["Ask how suddenly the pressure changes in each sound.", "A hum and a low organ note change smoothly. A few low tones are enough to build them.", "A click jumps. To build a jump you need a long row of tones that fade only as 1/n, up to very high ones."],
      sense: "On a dull loudspeaker a hum sounds as it should. A click turns into a soft thud.",
    },
  },
};
