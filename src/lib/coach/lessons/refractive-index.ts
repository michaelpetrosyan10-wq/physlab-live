/** What a teacher knows about the lesson on the refractive index. See README.md in the folder above. */
import type { Random } from "../random";
import { fromCases, moving, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { capital, many, num, raised, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "stops-and-goes", habit: "picture", name: "Light bumps from atom to atom",
    thinking: "Glass is full of atoms, and anyone who has to push through a crowd moves more slowly. So you picture light going from atom to atom, getting caught for a moment at each one and then sent on. Plenty of books draw it that way.",
    why: [
      "We know what light looks like when it bumps its way through something, because that's fog. The light gets thrown from drop to drop and comes out in every direction, so you can't make out the lamp anymore. But you can read a street sign through a clean window, so there the light kept its direction exactly.",
      "Light that bumped along would also come out at all sorts of times, because no two bits of it would be equally lucky. Real light comes out of glass as one orderly wave, crest after crest.",
    ],
    fix: "Leave the lamp's wave alone and let it travel at c. Then ask what the shaken electrons add to it.",
    always: "Nothing gets caught or held. It's the sum of the waves that comes late.",
  },
  {
    id: "light-changes", habit: "names", name: "Thought the light itself had changed",
    thinking: "Light seems slower in glass, and when things slow down they've usually lost something, like energy or strength. So you'd expect light to come out a little tired or with a different color, or to need time to get going again.",
    why: [
      "Look at a red fish in a big aquarium. It's the same red whether the light comes through 10 cm of water or a whole meter. The frequency hasn't changed, because the electrons shake exactly as often as the light that pushes them.",
      "And behind the glass, light is back at full speed immediately. A ball that has rolled through sand stays slow, but light was never slowed like that. Each single wave was going at c the whole time.",
    ],
    fix: "Keep the frequency fixed. Inside the glass, only the distance from crest to crest gets shorter.",
    always: "The frequency stays the same. Only the spacing of the crests changes.",
  },
  {
    id: "field-is-stopped", habit: "cause", name: "Thought matter stops a field",
    thinking: "It's dark behind a wall, so the wall seems to have stopped the light the way it would stop a ball. There was something in front, and there's nothing behind.",
    why: [
      "But no wall can stop the field of a charge, because that field goes on through everything. What the wall can do is add a field of its own, made by its shaken electrons. If the two are exactly opposite, they add up to nothing.",
      "Noise-canceling headphones do the same thing. The noise of the airplane still reaches your ear, but the headphones add a second sound that's exactly opposite, and what you hear is quiet.",
    ],
    fix: "When it's dark somewhere, ask which two fields are canceling there. Neither of them is gone.",
    always: "Dark means the fields add up to zero, not that one was stopped.",
  },
  {
    id: "whole-not-extra", habit: "change", name: "Used n where n − 1 belongs",
    thinking: "The index is the number you're given for the material, so you put it into the calculation as it was. And the word delay does sound as if it meant the whole time spent in the glass.",
    why: [
      "Try it on empty space, where n is 1. If the delay were n d/c, then even empty space would make light late, and late compared with what? With n − 1 the delay comes out zero, as it should.",
      "A train that takes 30 minutes instead of 20 is 10 minutes late, not 30. It's the same when you pump twice as much air into a tank. The 1 in 1.0003 belongs to empty space, so it doesn't double. Only the 0.0003 comes from the air.",
    ],
    fix: "Split n into two parts: the 1 is empty space, and n − 1 is what the electrons do.",
    always: "Delay, density and electrons belong with n − 1, never with n.",
  },
  {
    id: "upside-down", habit: "sums", name: "Turned it upside down",
    thinking: "You had the right numbers, but you multiplied where you should have divided, or the other way around. In a short formula it's easy to mix up what's on top and what's on the bottom.",
    why: [
      "To catch this, make one of the numbers huge. A very thick plate has to make light later, a much denser gas has to have a bigger effect, and very long waves have to fit into a plate fewer times. If your formula says the opposite, it's upside down.",
      "The units help too. Meters divided by meters per second gives you seconds. Multiply them instead, and you get something that isn't a time at all.",
    ],
    fix: "Before you calculate, say in words whether more of this gives you more or less of that.",
    always: "Make one number huge and see which way the answer goes.",
  },
  {
    id: "square-forgotten", habit: "scaling", name: "Lost or misplaced a square",
    thinking: "Usually twice as much of one thing gives twice as much of the other, so it's easy to miss a square or a root hiding in between. And once a square has caught you, it's just as easy to put one where it doesn't belong.",
    why: [
      "The energy of light goes as the square of its field. Two equal waves in step make twice the field, but four times the energy. It has to be a square, because otherwise a wave turned upside down would carry less than no energy.",
      "For the electrons, it's ω² that counts. Shake a free electron twice as fast and it swings only a quarter as far, because it has half as long to pick up speed and then half as long to travel.",
    ],
    fix: "Look for the little 2 before you scale anything. Then double one quantity and work the answer out again from the start.",
    always: "Field or energy? There's a square between them.",
  },
  {
    id: "equal-amounts", habit: "scaling", name: "Took away equal amounts",
    thinking: "All the layers are the same, so it seems each one should take away the same amount. If the first takes half, the second would take the other half, and nothing would be left.",
    why: [
      "Hold a pair of sunglasses in front of a lamp, and then a second pair behind the first. It gets darker, but not black. The second pair receives less light than the first, so it also takes away less.",
      "If each layer took the same amount, three layers that take 40 percent each would let through less than nothing.",
    ],
    fix: "Ask what fraction of the arriving light a layer lets through, and multiply those fractions.",
    always: "Equal layers take equal fractions, so multiply. Don't subtract.",
  },
  {
    id: "prism-or-grating", habit: "names", name: "Mixed up prism and grating",
    thinking: "Red has the longer waves, so you expect it to turn more. With a grating that's right, and it does send red farther out than blue. A prism makes a rainbow that looks much the same, so it's natural to use the same rule.",
    why: [
      "But they work differently. A grating adds up waves from many lines, and there the length of the wave sets the angle. A prism turns light because the electrons reply late, and how strongly they reply depends on the frequency.",
      "Look at a prism in the sun, or at the edge of a fish tank. The blue end of the rainbow is always the one that's turned farthest from the light's old direction. Blue is closer to the electrons' natural frequency in the ultraviolet, so it shakes them harder.",
    ],
    fix: "For glass and water, ask which color is closer to the electrons' natural frequency. That one is delayed more and bent more.",
    always: "Grating: long waves turn more. Prism: high frequencies turn more.",
  },
  {
    id: "part-only", habit: "part", name: "Counted only part of it",
    thinking: "What you used does matter, and it was enough to get an answer. But there was a second thing next to it in the problem, and that one is easy to read past.",
    why: [
      "A garage with 100 bicycles and a garage with 100 cars hold the same number of vehicles, but not the same number of wheels. Gases are like that. Equal tanks hold equal numbers of molecules, but a carbon dioxide molecule brings 22 electrons and a hydrogen molecule only 2.",
      "What matters to the light is everything that replies, added up. That depends on how many electrons there are and on how strongly each one replies.",
    ],
    fix: "Before you calculate, list everything the result depends on. At the end, check that you've used it all.",
    always: "How many are there, and how strongly does each one reply? Count both.",
  },
  {
    id: "crest-is-a-thing", habit: "picture", name: "Took a crest for an object",
    thinking: "You can follow a crest with your finger just as you'd follow a car. So it seems to be a thing that goes from here to there and could take a letter along.",
    why: [
      "Sweep a flashlight across the clouds. A flick of your wrist sends the bright spot racing over them, and on a cloud far enough away it would go faster than light. But nothing moves from cloud to cloud, because each one gets its own light straight from you.",
      "In a steady wave, every crest is like the one before. If you watch them go by, all you learn is that the wave is still on. To say something new you have to change the wave, and the change travels at c at most.",
    ],
    fix: "Ask whether something is passed along from place to place, or whether each place gets its own share from somewhere else.",
    always: "News is a change in the wave, not a crest.",
  },
  {
    id: "nothing-beats-light", habit: "limits", name: "Believed nothing at all can outrun light",
    thinking: "Relativity says that nothing goes faster than light, and that sounds as if it covered everything that moves in any sense. So when a speed comes out above c, it looks like a mistake.",
    why: [
      "The rule is about objects and messages, and a shadow, a bright spot or a crest is neither. Imagine standing in the middle of a round hall with a lamp that turns once a second. If the wall were 100,000 km away, the spot would run along it at more than twice the speed of light.",
      "And yet nobody at the wall could use that spot to send a word to the person next to them. So no rule is broken.",
    ],
    fix: "Say the whole rule: no object, no energy and no message goes faster than c.",
    always: "The speed limit is for messages, not for patterns.",
  },
  {
    id: "answer-adds", habit: "cause", name: "Thought the reply always adds light",
    thinking: "The electrons add a wave of their own, and adding something sounds like more light. At their natural frequency they reply most strongly, so you'd expect that color to come out brightest.",
    why: [
      "What matters is the timing. At its natural frequency an electron swings a quarter of a cycle behind the push, and the sheet adds another quarter. So the reply is half a cycle late, which means it pushes up when the light pushes down, and the beam gets weaker.",
      "You can feel where the energy goes when you push a swing at its own frequency, because it takes in all the work you do. The electrons take in energy like that, and the beam loses it. That's why you find a dark line exactly where the reply is strongest.",
    ],
    fix: "Don't just ask how strong the reply is. Ask when it comes, because a quarter of a cycle late delays the light and half a cycle late weakens it.",
    always: "A strong reply that comes half a cycle late makes the light weaker.",
  },
  {
    id: "not-choosy", habit: "limits", name: "Treated all colors alike",
    thinking: "Light is light, so whatever a material does to one color, you'd expect it to do to all of them. That's how it is with a curtain or a layer of dust, which dims every color at once.",
    why: [
      "Hold down the pedal of a piano and sing a note into it. Only the strings tuned to your note start to sound, and the rest stay quiet. Atoms are like that too. Each kind replies strongly at its own natural frequencies and hardly at all to anything else.",
      "You can see it in red glass, which is clear for red light and black for green. If it treated all colors alike, it would look gray.",
    ],
    fix: "Take each color separately and ask how far it is from the material's natural frequencies.",
    always: "Near a natural frequency light is absorbed. Far from it, light gets through.",
  },
  {
    id: "wrong-side", habit: "direction", name: "On the wrong side of the natural frequency",
    thinking: "The crests come late on one side of a natural frequency and early on the other, and those are easy to swap. Glass and water, with n above 1, only ever show you one side. And a longer wave means a lower frequency, which flips the comparison once more.",
    why: [
      "Hang your keys on a long rubber band and move your hand up and down. If you go slowly, the keys follow your hand. If you go fast, they move up when your hand moves down. Their natural frequency lies in between, and that's where the motion flips over.",
      "An electron shaken faster than its natural frequency also moves against the push. Its wave then comes early instead of late, and n is below 1. In the formula, ω₀² − ω² has become negative.",
    ],
    fix: "Compare the two frequencies first. If the light's is lower than the electrons', n is above 1. If it's higher, n is below 1.",
    always: "Which is faster, the light or the electron? Ask that first.",
  },
  {
    id: "units", habit: "units", name: "Lost a unit or a power of ten",
    thinking: "Your method was right, but somewhere a millimeter became a meter, a radian became a degree, or a power of ten slipped by one. With numbers as large and as small as these, that happens to everybody.",
    why: [
      "Powers of ten are easy to check by themselves. Do the numbers in front first, and then only the exponents. 10²⁸ ÷ 10³² is 10⁻⁴, whatever is in front.",
      "Then compare with something you know. For a gas, n − 1 is a few ten-thousandths, and for glass it's about a half. If your gas comes out at 3, there's a power of ten missing.",
    ],
    fix: "Turn everything into meters, seconds and radians first. Then do the powers of ten on a line of their own.",
    always: "Front numbers first, then the powers of ten by themselves.",
  },
  {
    id: "another-question", habit: "reading", name: "Answered a different question",
    thinking: "Your answer isn't nonsense, and it belongs close to this problem. But it's either a step along the way or the answer to a slightly different question.",
    why: [
      "A layer that lets 80 percent through takes away 20 percent. Both numbers are right, but only one of them was asked for. A delay is like that too, since you can give it in nanometers, in waves or in degrees.",
      "The last sentence of a question tells you which one it wants, and in what unit. After a long calculation it's easy to have forgotten.",
    ],
    fix: "Say exactly what your number is, with its unit. Then read the last sentence of the question again.",
    always: "Name your number, then read the last sentence again.",
  },
];

const D = Math.PI / 180, C = 3e8;
/** Charge of the electron squared, divided by ε₀ and by its mass. The lesson works it out and rounds it to this. */
const PULL = 3200;
/** Numbers in the middle of a sum keep four digits. */
const fine = (x: number) => num(x, 4);
/** The same for a place below the line: a power of ten goes into brackets there. */
const par = (x: number) => (num(x).includes("×") ? `(${num(x)})` : num(x));
/** Large and small numbers as the lesson writes them, with the power that the reader needs: power(5.4e25) is "5.4 × 10²⁵". */
const power = (x: number, digits = 3) => { const p = Math.floor(Math.log10(x) + 1e-9), front = round(x / 10 ** p, digits); return front >= 10 ? `1 × 10${raised(p + 1)}` : `${front} × 10${raised(p)}`; };

/** Nobody needs five digits in a choice: 59.049 is 59.05 there. */
/** What should be nothing is nothing, and not 10⁻¹⁴. */
const tidy = (x: number) => Math.round(x * 1e6) / 1e6;
const neat = (x: number) => (!Number.isInteger(x) && num(x).replace(/\D/g, "").replace(/^0+/, "").length > 4 ? num(round(x, 4)) : num(x));
const twice = (k: number) => ({ 2: "twice", 0.5: "half", 0.25: "a quarter", 0.1: "a tenth" }[k] ?? `${num(k)} times`);

type Wrong = [value: number, why: string, mistake: string, ...work: string[]];
interface Sum { question: string; value: number; unit?: string; why: string; wrong: Wrong[]; hint: string; solution: string[]; sense: string; proof: () => number; show?: (v: number) => string }
/** Two or three wrong choices that differ clearly, with the right one at any place among them. */
const chosen = (r: Random, value: number, wrong: Wrong[]) => {
  const kept: Wrong[] = [];
  for (const w of wrong) if (![value, ...kept.map(([v]) => v)].some((v) => Math.abs(v - w[0]) <= 0.06 * Math.max(v, w[0]))) kept.push(w);
  const under = kept.filter(([v]) => v < value), over = kept.filter(([v]) => v > value);
  const places = [0, 1, 2, 3].filter((p) => p <= under.length && p + Math.min(over.length, 3 - p) >= 2);
  if (!places.length) return kept;
  const place = r.pick(places);
  return [...under.slice(0, place), ...over.slice(0, 3 - place)];
};
/** A problem with a number for its answer. Sometimes it is typed, and sometimes it is chosen. */
const sum = (r: Random, { question, value, unit = "", why, wrong, hint, solution, sense, proof, show = (v) => (num(v) === "1" && unit === "times" ? "Just as much" : `${unit.startsWith("×") ? "N = " : ""}${neat(v).replace(/^10(?=[⁻¹²³⁴-⁹])/, "1 × 10")}${unit === "°" || unit === "%" || !unit ? "" : " "}${num(v) === "1" ? unit.replace(/^(\w{3,})s$/, "$1") : unit}`) }: Sum): Made => {
  const choose = r.chance(0.35), possible = wrong.filter(([v]) => Number.isFinite(v) && (v > 0 || (choose && v === 0)));
  return {
    question, solution, sense, proof, right: { value, why, ...(choose && { text: show(value) }) },
    wrong: (choose ? chosen(r, value, possible) : possible).map(([v, because, mistake, ...work]) => ({ value: v, why: because, mistake, ...(choose && { text: show(v) }), ...(work.length > 0 && { work }) })),
    ...(!choose && { typed: { unit, hint } }),
  };
};
interface Say { question: string; right: [text: string, why: string]; wrong: [text: string, why: string, mistake: string, ...work: string[]][]; solution: string[]; sense: string; proof: () => string }
/** A problem with a statement for its answer. The proof works it out with numbers. */
const say = ({ right: [text, why], wrong, ...rest }: Say): Made => ({ ...rest, right: { text, value: text, why }, wrong: wrong.map(([t, w, mistake, ...work]) => ({ text: t, value: t, why: w, mistake, ...(work.length > 0 && { work }) })) });

/** When the sum of waves has its crest, in degrees behind the first one, and how high it is. Found by looking at every moment. */
const crest = (waves: [height: number, late: number][]): [late: number, height: number] => {
  let most = -9, place = 0;
  for (let t = -180; t < 180; t += 0.01) { const f = waves.reduce((all, [h, late]) => all + h * Math.cos((t - late) * D), 0); if (f > most) { most = f; place = t; } }
  return [place, most];
};
/**
 * How far an electron on its spring swings when it is pushed `ratio` times as fast as its own rhythm, moved in small steps. Below zero: against
 * the push. In a steady swing it must follow the rhythm of the push exactly, and only one starting place does that.
 */
const swing = (ratio: number) => {
  const off = (start: number) => { const b = moving({ x: start }, (q) => [Math.cos(ratio * q.t) - q.x, 0], (q) => q.t > 0.8995, 0.001); return b.x - start * Math.cos(ratio * b.t); };
  const [none, one] = [off(0), off(1)];
  return -none / (one - none);
};
/** Measured at 0 °C and normal pressure: the electrons in a molecule, and n − 1 in thousandths. All of them stay a gas when they are pressed or cooled as told here. */
const GASES = [["hydrogen", 2, 0.132], ["helium", 2, 0.035], ["nitrogen", 14, 0.298], ["oxygen", 16, 0.271], ["neon", 10, 0.067], ["argon", 18, 0.283], ["methane", 10, 0.444], ["carbon dioxide", 22, 0.45], ["krypton", 36, 0.427], ["carbon monoxide", 14, 0.338]] as const;
const COLORS = [["red", 656], ["orange", 610], ["yellow", 589], ["green", 530], ["blue", 486], ["violet", 410]] as const;

const ideas: Idea[] = [
  {
    id: "late-sum", name: "A sum that comes late", concept: true,
    spot: "You're asked what light really does in glass, water or a wall, what the electrons add to it, or why it seems slower or disappears.",
    teach: [
      "Picture a singer on a stage and a choir standing around you. The choir listens and hums each note after her, a moment late. What reaches your ear is her voice plus the hum, so each swell of sound peaks a little later than it would with her alone, even though nobody held her voice back.",
      "Glass is that kind of choir. The light shakes the electrons, and they hum along with waves of their own, which we call their reply. All of these waves travel at c, because there's only empty space between the atoms. It's just their sum that has its crests late, and every layer of glass adds a little more delay. That's all there is to light being slow in glass.",
      "What the choir does to the sound depends on its timing. If the reply is a quarter of a cycle late, the sum comes late. If it's half a cycle late, the sum gets weaker, and if it's a quarter of a cycle early, the sum comes early. And when the reply is exactly opposite and strong enough, nothing is left, which is what happens behind a wall. The lamp's field and the wall's field are both there, and they add up to zero.",
    ],
    see: {
      demo: { plot: "reply" },
      guess: "Set the reply to size 0.5 and 90° late. Both waves travel at the same speed. How many degrees late do you think the total will be, and will it be higher or lower than the light alone? Then try 180° and 270°.",
      saw: "At 90° the total is 27° late and a little higher, 1.12. At 180° it's on time but only half as high, and at 270° it comes 27° early. The timing of the reply decides everything, and none of the waves was ever slowed down.",
    },
    plan: [
      "List the waves that are there: the lamp's own, plus one from everything the light shakes.",
      "Let each of them travel at c. None of them gets held back, used up or stopped.",
      "Ask how late the added wave is: a quarter, a half or three quarters of a cycle.",
      "Add them up, because the sum is all you ever see.",
    ],
    say: {
      ask: "If every wave in glass travels at the speed of light, why does it take light longer to get through a windowpane than through the same thickness of air?",
      points: ["The light shakes the electrons in the glass", "They send out waves of their own, a quarter of a cycle late", "All these waves travel at c", "The crests of the sum come a little later than those of the first wave alone"],
      model: "The light makes the electrons in the glass shake, and shaken electrons send out waves. Those waves travel at the speed of light too, but they run a quarter of a cycle behind the light that caused them. Behind the glass I get the first wave plus all the late ones, and when you add those up, the crests come a little later. So the delay comes from the adding, and no single wave was ever slow.",
    },
    step: "The glass answers back",
    before: { lesson: "electromagnetic-radiation", what: "that a charge sends out a wave whenever its velocity changes, and that this wave travels at c" },
    make: fromCases({
      1: [
        (r) => {
          const [thing, n] = r.pick([["a thick block of glass", 1.5], ["a tank of water", 1.33], ["a diamond", 2.42], ["a sheet of clear plastic", 1.49], ["a block of ice", 1.31]] as const);
          return {
            question: `Light goes through ${thing}, where it seems to be ${n} times slower. How fast is it in the air on the other side?`,
            right: ["At full speed again, with no more delay added", "Every wave was traveling at c the whole time. On the other side there are hardly any electrons left to add something late."],
            wrong: [["Still slower, because it lost speed on the way through", "It didn't lose anything. Only the sum of the waves was late, and the air adds almost no new delay.", "light-changes"], ["Slow at first, and then it picks up speed again", "Nothing has to pick up speed, because no wave was ever slow.", "light-changes"]],
            solution: ["Inside, the lamp's wave and the electrons' waves all travel at c. Only their sum has late crests.", "In the air on the other side, there are hardly any electrons to reply.", "So almost no more delay is added, and the crests move on at full speed."],
            sense: "A ball that has rolled through sand stays slow afterward. Light doesn't, so it can't have been slowed the way a ball is.",
            because: "If light stayed slow, a laser beam sent through many lenses would get slower with each one. Nobody has ever measured anything like that.",
          };
        },
        (r) => {
          const [color, wave, thing, n] = r.pick([["Red", 650, "water", 1.33], ["Green", 530, "glass", 1.5], ["Blue", 450, "plastic", 1.49], ["Yellow", 589, "diamond", 2.42], ["Violet", 405, "oil", 1.47]] as const);
          return {
            question: `${color} light with a wavelength of ${wave} nm goes from air into ${thing}. What's different about it in there?`,
            right: ["Its crests are closer together", `Just as many crests go by every second, because the electrons shake at the frequency of the light. But they move along more slowly, so the wavelength in there is only ${num(wave / n)} nm.`],
            wrong: [["Fewer crests go by every second", "Then crests would have to pile up at the surface. As many have to go on each second as arrive.", "light-changes"], ["Its color changes, because the wave is shorter", "Your eye and the electrons both respond to the frequency, and that hasn't changed. Back in the air, the wave has its old length again.", "light-changes"]],
            solution: ["As many crests have to leave the surface every second as arrive there, so the frequency stays the same.", `Inside, the crests seem to move ${n} times slower.`, `So they're ${n} times closer together: ${wave} / ${n} = ${num(wave / n)} nm.`],
            sense: "It's like cars turning off a fast road into a slow street. Just as many go by each minute, but they're closer together.",
            because: `To a diver, a red towel held up close is as red underwater as it is in the air. If the frequency changed, every color would change.`,
          };
        },
        (r) => {
          const thing = r.pick(["window glass", "water", "a clear crystal", "plastic wrap"]);
          return {
            question: `Between the electrons and nuclei in ${thing} there's only empty space. How fast does each single wave travel there, the lamp's as well as the electrons'?`,
            right: ["All at c, the full speed of light", "Every electric field travels at c, no matter which charge it comes from."],
            wrong: [["All at c/n, the slower speed", "That's how the crests of the sum seem to move. A single wave knows nothing about n.", "light-changes"], ["The lamp's wave at c, and the others more slowly", "The electrons' waves run a little behind, because of how an electron swings. But they travel at c too.", "light-changes"]],
            solution: ["A field travels at c, and it doesn't matter which charge sent it.", "The electrons' waves only run a little behind the light that shakes them.", "So each wave travels at c, and only the crests of the sum come late."],
            sense: "The number n belongs to the sum. For a single wave it wouldn't mean anything.",
            because: "Imagine taking the electrons away one by one. The lamp's wave goes on exactly as before, because it never depended on how many there were.",
          };
        },
      ],
      2: [
        (r) => {
          const late = r.pick([90, 180, 270] as const), a = r.pick([0.1, 0.2, 0.3, 0.4]), [who, where] = r.pick([["light", "a thin layer of gas"], ["light", "a very thin film"], ["a radio wave", "a sheet of thin wires"], ["light", "a thin sheet of dye"], ["a radar wave", "a thin sheet of plastic"]] as const);
          const texts = { 90: "The sum comes a little late", 180: "The sum comes on time, but it's weaker", 270: "The sum comes a little early" } as const;
          const why = { 90: "The late wave is still rising when the first one starts to fall. That moves the peak of the sum back.", 180: "Wherever one pushes up, the other pushes down. So the sum is lower, but its timing doesn't change.", 270: "Three quarters late is the same as a quarter early. The reply helps just before the crest, and that moves the peak forward." } as const;
          return {
            question: `Behind ${where}, two waves arrive: the ${who.replace(/^a /, "")} itself with height 1, and the electrons' reply with height ${a}, ${late === 90 ? "a quarter of a cycle" : late === 180 ? "half a cycle" : "three quarters of a cycle"} later. What does their sum look like?`,
            right: [texts[late], why[late]],
            wrong: late === 90 ? [[texts[180], "For that, the two would have to be opposite, half a cycle apart.", "another-question"], [texts[270], "The reply comes later, and it can only pull the crest toward itself.", "wrong-side"], ["Each wave keeps its own crest, so the sum has two", "Two waves with the same frequency always add up to a single wave with that frequency.", "crest-is-a-thing"]]
              : late === 180 ? [[texts[90], "That's what happens when the reply is a quarter of a cycle late.", "another-question"], ["The sum is stronger, because something was added", "What was added points the other way, and adding something negative makes less.", "answer-adds"]]
              : [[texts[90], "Go around the circle: three quarters of a turn late is the same as a quarter of a turn early.", "wrong-side"], [texts[180], "For that, the two would have to be exactly opposite.", "another-question"]],
            solution: ["Draw the first wave as an arrow of length 1, and put the reply at its tip as a short arrow.", late === 90 ? "A quarter of a cycle later means a quarter turn back, so the short arrow is at a right angle to the first, on the late side." : late === 180 ? "Half a cycle later means half a turn, so the short arrow points straight back along the first." : "Three quarters of a cycle later is three quarters of a turn back, which is the same as a quarter turn forward. So the short arrow is on the early side.", late === 180 ? `The sum is ${num(1 - a)} long and points the same way, so it's weaker and on time.` : `The sum leans ${late === 90 ? "back" : "forward"} by about ${num(crest([[1, 0], [a, late]])[0] * (late === 90 ? 1 : -1), 2)}°.`],
            sense: late === 90 ? "This is what glass does, and it makes light seem slower." : late === 180 ? "This is what happens near the electrons' natural frequency, where light gets absorbed." : "This is what free electrons do, and it makes the crests move faster than c.",
            because: `Try some numbers. Go an eighth of a cycle to each side of the first wave's crest and see where the sum is larger: ${late === 90 ? "on the late side" : late === 270 ? "on the early side" : "it's equal on both sides, and smaller than 1 at the crest"}.`,
          };
        },
        (r) => {
          const [wave, wall, source] = r.pick([["light", "a brick wall", "the lamp"], ["light", "a sheet of aluminum foil", "the Sun"], ["radio waves", "the metal walls of an elevator", "the transmitter"], ["microwaves", "the metal case of an oven", "the tube that makes them"], ["light", "a steel plate", "the laser"], ["radio waves", "the walls of a closed metal box", "the phone mast"]] as const);
          return {
            question: `Behind ${wall}, you can't find any trace of the ${wave} from ${source}. What has happened there to the field of ${source}?`,
            right: ["It's there, and the field of the charges cancels it", "The field goes on through everything, just as before. But the charges it shakes send out waves of their own, and you find nothing because the two fields add up to zero."],
            wrong: [["It ends at the surface, because the charges stopped it", "All that charges can do is add a field of their own. They can't end another one.", "field-is-stopped"], ["It got used up on the way through", "The charges do take some energy out of the sum. But the field that one distant charge makes at a place doesn't get used up.", "field-is-stopped"]],
            solution: [`The field of ${source} reaches every place, even behind ${wall}.`, `On its way it shakes the charges in ${wall}, and they send out waves too.`, "On the far side, those waves are exactly opposite to the first one, so the sum is zero."],
            sense: "It's the same adding that makes light late in glass, only so strong that nothing is left.",
            because: "Cut a hole there, and you find waves behind the hole. They didn't have to be let in. What's missing now is the piece that was canceling them.",
          };
        },
        (r) => {
          const [thing, seen] = r.pick([["a clean window", "a street sign on the other side looks perfectly sharp"], ["the lens of a camera", "every point comes out as a sharp point"], ["a glass of clear water", "a laser beam goes in as a thin beam and comes out as a thin beam"], ["a block of clear ice", "you can read a newspaper behind it"]] as const);
          return {
            question: `A friend says: "In glass or water, light bumps into the atoms and waits a moment at each one. That's why it's slower." But think of ${thing}: ${seen}. What does that tell you?`,
            right: ["The story is wrong, because bumps would scatter the light", "Light that bumps around comes out in any direction, at any time. Here both the direction and the timing are kept."],
            wrong: [["The story is right, since the light only waits and then goes on", "How would an atom know where the light came from and where it was headed? Light that's caught and sent out again can go anywhere.", "stops-and-goes"], ["The light went between the atoms without touching them", "Then it wouldn't be late at all. It is late, so the electrons must be taking part.", "part-only"]],
            solution: ["Light that has been caught by an atom and sent out again has forgotten its direction.", "Fog and milk do exactly that, and you can't see a clear picture through them.", `With ${thing}, the light keeps its order. So the delay must come from something else: the electrons add their waves, all in step, and the sum comes late.`],
            sense: "Fog and clear water are both made of water. The difference is whether the light keeps its order.",
            because: "Every bit of the light is delayed by the same amount, to a tiny fraction of one vibration. Random bumps could never be that exact.",
          };
        },
      ],
      3: [
        (r) => {
          const lamp = r.pick([4, 5, 6, 8, 9, 10, 12]), plug = r.int(1, lamp - 2), rest = lamp - plug, hole = r.pick(["a round disc", "a small square", "a narrow strip", "a piece the size of a coin"]);
          return {
            question: `It's dark behind a metal wall. At one spot and one moment, the lamp's field there is +${lamp}, and ${hole} of the wall, not yet cut out, gives −${plug}. Now that piece is cut out and taken away. What's the field at that spot at such a moment?`,
            right: [`+${plug}`, `The rest of the wall gives −${rest}. Without the piece, ${lamp} − ${rest} = ${plug} is left, exactly the opposite of what the piece gave.`],
            wrong: [[`+${lamp}, the whole field of the lamp`, "The rest of the wall is still there, and its charges are still replying.", "part-only"], [`−${plug}`, "That was the field of the piece, and it's gone. What's left is what the piece used to cancel.", "another-question"], ["0, because the rest of the wall is still there", "It was zero with all three together. Take one of them away, and the other two no longer add up to zero.", "field-is-stopped"]],
            solution: [`Before the cut the sum is zero, made up of +${lamp} from the lamp, −${plug} from the piece, and the rest of the wall.`, `So the rest of the wall gives −${rest}.`, `Without the piece: ${lamp} − ${rest} = +${plug}.`],
            sense: "The light behind a hole looks as if the missing piece were sending it, only turned upside down. That's why we can treat slits as if they were full of sources.",
            because: `Put the piece back in. Its −${plug} has to bring the field back to zero, so there must have been +${plug} before.`,
          };
        },
        (r) => {
          const wave = r.pick([480, 500, 540, 560, 600, 640, 660]), [thing, n, body] = r.pick([["glass", 1.5, "a thick piece of glass"], ["water", 1.33, "a deep pool of water"], ["heavy glass", 1.6, "a thick piece of heavy glass"], ["plastic", 1.49, "a thick piece of plastic"]] as const), inside = wave / n, deep = wave / (2 * (n + 1)), going = num(deep / inside), coming = num(deep / wave);
          return {
            question: `Light with a wavelength of ${wave} nm falls on ${body} (n = ${n}). Each thin layer in it sends a weak wave of its own back toward you, and such a single wave travels at c even in there. How much deeper is the layer whose wave just cancels the first layer's?`,
            right: [`${fine(deep)} nm, half a wave for in and out together`, `That's ${going} of a wave going in and ${coming} coming out. Going in, the crests are ${fine(inside)} nm apart, but the single wave that comes out is ${wave} nm long. Only at this depth do the two lags add up to half a wave.`],
            wrong: [
              [`${fine(inside / 4)} nm, a quarter of a wave in the ${thing}`, `That uses the short waves both going in and coming out. But the wave of a single layer comes out at c, so it's ${wave} nm long even in the ${thing}.`, "light-changes", [`going in: ${fine(inside / 4)} / ${fine(inside)} = 0.25`, `coming out, taken as another 0.25`]],
              [`${fine(inside / 2)} nm, half a wave in the ${thing}`, "That makes half a wave just going in. The deeper layer's wave also has farther to come back out.", "part-only", [`${fine(inside)} / 2 = ${fine(inside / 2)}`]],
              [`${num(wave / 4)} nm, a quarter of the wave in air`, "That uses the long waves both ways. Going in, the light is the sum of all the waves, and its crests are closer together.", "part-only", [`${wave} / 4 = ${num(wave / 4)}`]],
            ],
            solution: [`Going in, the light is the sum of all the waves, and its crests are only ${wave} / ${n} = ${fine(inside)} nm apart.`, `Coming out, the wave of one layer is a single wave. It travels at c, so it's ${wave} nm long.`, `A layer ${fine(deep)} nm deeper is shaken ${fine(deep)} / ${fine(inside)} = ${going} of a wave later, and its wave takes another ${fine(deep)} / ${wave} = ${coming} of a wave to come out.`, "Together that's half a wave, so whenever one pushes up, the other pushes down."],
            sense: `So nearly every layer has a partner that cancels it. Only a little light comes back, from the front and back faces of the ${thing}, like the pale image you see in a shop window.`,
            because: "Going forward it's different. The deeper layer is shaken later but has less far to go, so the two forward waves arrive nearly in step. Going backward, the two lags add up instead of making up for each other.",
          };
        },
        (r) => {
          const [front, back] = r.pick([["1 mm", "9 mm"], ["2 mm", "7 mm"], ["1 cm", "5 cm"], ["3 mm", "8 mm"]] as const);
          return {
            question: `Light goes straight through a tube of very thin gas, at a thousandth of normal pressure. An electron ${front} in and another ${back} in both send a wave on to you, beyond the far end. How do those two waves arrive?`,
            right: ["Almost exactly in step, so they help each other", "The electron farther in is shaken later, but its wave has less far to go. The two almost exactly make up for each other."],
            wrong: [["The one from farther in is late, because it's shaken later", "It is shaken later. But by then its wave is also closer to you.", "part-only"], ["The one from farther in is early, because it's closer to you", "It does have less far to go. But it also had to wait for the light.", "part-only"], ["Out of step, so that they cancel", "That can happen to waves going back toward the lamp. Going forward, they agree.", "another-question"]],
            solution: ["The light takes time to reach the electron farther in, so that one's wave sets out later.", "But from there it has less far to go to reach you, by the same distance.", "The later start and the shorter trip almost exactly cancel, so the forward waves arrive in step and build up."],
            sense: "In glass the light falls behind by a lot more along the way, so there only waves from neighboring layers are nearly in step.",
            because: "Follow one crest along a straight line. It passes the first electron and then the second, and the waves they send forward run along beside it the whole way.",
          };
        },
      ],
    }),
  },
  {
    id: "delay", name: "How late, in time and in degrees",
    spot: "You're given a thickness and an index, and you want to know how late the light is in seconds, wavelengths or degrees, or what wave has to be added.",
    teach: [
      "Two friends run 100 m side by side, but one of them has 10 m of deep snow on her track, where every step takes her 1.5 times as long. How far behind is she? The snow costs her the time for 15 m instead of 10, so she's behind by the time for 5 m. That's 0.5 × 10, where the 0.5 is n − 1 and the 10 is the thickness.",
      "So a pane of glass acts like an extra path of (n − 1) d in empty space. Divide that by c and you have the delay in seconds. Divide it by the wavelength and you have it in waves, and each wave is one full turn, which is 360° or 2π.",
      "For a very thin layer the angle φ is small, and then something handy happens. To turn an arrow of length 1 back by a small angle φ, you add a small arrow of length φ at a right angle to it. So the delay in radians is also the size of the wave the layer has to add.",
    ],
    see: {
      demo: { plot: "reply" },
      guess: "Set the timing to 90° late. A reply of size 0.1 should make the light 0.1 radians late, which is 5.7°. Read off how late the total is for 0.1, and then for 0.3. Does the delay in radians stay equal to the size?",
      saw: "At 0.1 the total is 6° late, and at 0.3 it's 17° late, which is 0.3 radians. As long as the reply is small, its size and the delay in radians are the same number.",
    },
    plan: [
      "Work out the extra path, (n − 1) d. Make sure it's n − 1 and not n.",
      "For the time, divide by c. For the number of waves, divide by the wavelength in air.",
      "Multiply the number of waves by 360 for degrees, or by 6.28 for radians.",
      "For a thin layer, the angle in radians is also the size of the wave that's added.",
    ],
    say: {
      ask: "Why is the delay of a pane of glass proportional to n − 1, and not to n?",
      points: ["Light would need time for that distance even without the glass", "That time is d/c, and with the glass it's n d/c", "The delay is the difference between the two", "With n = 1 there must be no delay at all"],
      model: "Being late means arriving later than you would without the glass. Without it, light needs the time d over c for that distance, and with it, it seems to need n times as long. The difference is n minus 1, times d over c. You can check it with empty space, where n is 1 and nothing is late. If the delay were proportional to n itself, even empty space would hold light back.",
    },
    step: "The delay as an angle",
    before: { lesson: "interference", what: "how a delay is counted as an angle, with 360° for each wavelength" },
    make: (r, level): Made | null => {
      const [stuff, n] = r.pick([["window glass", 1.5], ["water", 1.33], ["plexiglass", 1.49], ["heavy glass", 1.7], ["ice", 1.31], ["quartz glass", 1.46], ["sapphire", 1.77], ["diamond", 2.42]] as const);
      const light = r.pick([450, 480, 500, 540, 550, 600, 650]);
      if (level === 1) {
        if (r.chance(0.6)) {
          const d = r.pick(stuff === "diamond" || stuff === "sapphire" ? [1, 2, 3, 4, 5] : [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 30]), value = ((n - 1) * d * 1e-3) / C * 1e12;
          return sum(r, {
            question: `Light goes straight through ${d} mm of ${stuff}, with an index of ${n}. How much later does it arrive than it would without the ${stuff}, in trillionths of a second? (Light covers 0.3 mm in a trillionth of a second.)`,
            value, unit: "trillionths of a second",
            why: `It acts like an extra path of (${n} − 1) × ${d} = ${num((n - 1) * d)} mm, and ${num((n - 1) * d)} / 0.3 = ${num(value)}.`,
            wrong: [
              [(n * d) / 0.3, `That's the whole time in the ${stuff}. Even without it, light would need ${num(d / 0.3)} units for this distance.`, "whole-not-extra", `${n} × ${d} / 0.3 = ${num((n * d) / 0.3)}`],
              [d / 0.3, `That's the time for ${d} mm of empty space. The question is how much longer it takes than that.`, "another-question", `${d} / 0.3 = ${num(d / 0.3)}`],
              [(n - 1) * d * 0.3, "A longer path takes more time, so you divide by the speed.", "upside-down", `${num((n - 1) * d)} × 0.3 = ${num((n - 1) * d * 0.3)}`],
              [(n - 1) * d, "That's the extra path in millimeters. How long does light need to cover it?", "another-question", `(${n} − 1) × ${d} = ${num((n - 1) * d)} mm`],
            ],
            hint: "How much longer does the path seem to be? Then divide by the 0.3 mm that light covers in this unit of time.",
            solution: [`Without the ${stuff}, light needs ${d} / 0.3 = ${fine(d / 0.3)} units for this distance.`, `With it, light needs ${n} times as long. So it's late by (${n} − 1) times ${fine(d / 0.3)}.`, `${num(n - 1)} × ${fine(d / 0.3)} = ${num(value)} trillionths of a second.`],
            sense: "You'd never notice it on a clock. But light vibrates several hundred times in every trillionth of a second, so for the light it's a lot.",
            // Walk through it in thin slices, each at the slower pace, and compare with the clock outside.
            proof: () => { let slow = 0, fast = 0; for (let i = 0; i < 1000; i++) { slow += d / 1000 / (0.3 / n); fast += d / 1000 / 0.3; } return slow - fast; },
          });
        }
        return sum(r, {
          question: `Light has a wavelength of ${light} nm in air. How long are its waves in ${stuff}, with an index of ${n}, in nm?`,
          value: light / n, unit: "nm",
          why: `Just as many crests go by every second, but they seem to move ${n} times slower. So they're ${n} times closer together: ${light} / ${n} = ${num(light / n)} nm.`,
          wrong: [
            [light * n, `The crests move more slowly, so they don't get as far in one vibration. The waves get shorter, not longer.`, "upside-down", `${light} × ${n} = ${num(light * n)}`],
            [light, "The frequency stays the same, but the length doesn't. A crest doesn't get as far before the next one follows.", "light-changes", `${light} nm, as in air`],
            [light / (n * n), "You divided twice, as if the light's frequency had changed along with the speed of its crests. The frequency stays as it is.", "light-changes", `${light} / ${n} / ${n} = ${num(light / (n * n))}`],
          ],
          hint: "The frequency stays the same. So what does a lower speed do to the distance between two crests?",
          solution: ["The electrons shake at the frequency of the light, so the frequency stays the same.", `The crests seem to move at c/${n}, so in one vibration they get ${n} times less far.`, `${light} / ${n} = ${num(light / n)} nm.`],
          sense: "When the light comes back out into the air, the waves have their old length again.",
          proof: () => { const beats = C / (light * 1e-9); return (C / n / beats) * 1e9; },
        });
      }
      if (level === 2) {
        if (r.chance(0.5)) {
          const [film, m] = r.pick([["A plate of glass", 1.5], ["A film of water", 1.33], ["A thin plastic foil", 1.5], ["A film of oil", 1.47], ["A thin flake of mica", 1.58], ["A thin layer of ice", 1.31]] as const), d = r.pick([10, 15, 20, 25, 30, 40, 50, 60, 80, 100, 120, 150, 200, 300]), value = (360 * (m - 1) * d) / light;
          if (value > 170) return null;
          return sum(r, {
            question: `${film}, ${d} nm thick with an index of ${m}, is in the path of light with a wavelength of ${light} nm. How many degrees of its cycle does the light fall behind? (One wavelength is 360°.)`,
            value, unit: "°",
            why: `The extra path is (${m} − 1) × ${d} = ${num((m - 1) * d)} nm. That's ${num(((m - 1) * d) / light)} of a wavelength, and multiplied by 360° it gives ${num(value)}°.`,
            wrong: [
              [(360 * m * d) / light, "You used n itself. But the layer takes the place of some air, and light would need time to cross that too.", "whole-not-extra", `360° × ${m} × ${d} / ${light} = ${num((360 * m * d) / light)}°`],
              [value / 57.3, "That's the angle in radians.", "units", `6.28 × ${num((m - 1) * d)} / ${light} = ${num(value / 57.3)}`],
              [(360 * d) / light, "That's how far the wave turns over this distance without the layer. The question is how much more it turns with it.", "another-question", `360° × ${d} / ${light} = ${num((360 * d) / light)}°`],
              [(m - 1) * d, "That's the extra path in nanometers. What fraction of a wavelength is it?", "another-question", `(${m} − 1) × ${d} = ${num((m - 1) * d)} nm`],
            ],
            hint: "The layer acts like an extra path of (n − 1) d. What fraction of a wavelength is that?",
            solution: [`The layer acts like an extra path of (${m} − 1) × ${d} = ${num((m - 1) * d)} nm in empty space.`, `That's ${num((m - 1) * d)} / ${light} = ${num(((m - 1) * d) / light)} of a wavelength.`, `One wavelength is 360°, so the light is ${num(value)}° late.`],
            sense: value < 20 ? "A layer this thin only makes a small angle. A thicker piece is just many of these in a row." : "This angle isn't small anymore, but you count it the same way.",
            proof: () => { const beats = C / (light * 1e-9), slow = (d * 1e-9) / (C / m), fast = (d * 1e-9) / C; return 360 * (slow * beats - fast * beats); },
          });
        }
        const [where, stuff, n] = r.pick([["A slide for a microscope", "window glass", 1.5], ["A slide for a microscope", "quartz glass", 1.46], ["A small window in a laser", "sapphire", 1.77], ["A small window in a laser", "quartz glass", 1.46], ["A small window in a laser", "diamond", 2.42], ["A cover on a light sensor", "plexiglass", 1.49], ["The cover of a watch", "sapphire", 1.77], ["A piece cut from a lens", "heavy glass", 1.7]] as const);
        const d = r.pick([0.2, 0.3, 0.5, 0.8, 1, 1.2, 1.5, 2, 3]), value = ((n - 1) * d * 1e6) / light;
        return sum(r, {
          question: `${where} is made of ${stuff}, with an index of ${n}, and is ${num(d)} mm thick. How far does light of ${light} nm fall behind in it, counted in wavelengths?`,
          value, unit: "wavelengths",
          why: `The extra path is (${n} − 1) × ${num(d)} mm = ${num((n - 1) * d)} mm, or ${num((n - 1) * d * 1e6)} nm. Divided by ${light} nm, that's ${num(value)} waves.`,
          wrong: [
            [(n * d * 1e6) / light, `That's how many waves fit into the ${stuff}. Even without it, there would be ${num((d * 1e6) / light)} in that space.`, "whole-not-extra", `${n} × ${num(d * 1e6)} / ${light} = ${num((n * d * 1e6) / light)}`],
            [value / 1000, "1 mm is a million nm, not a thousand.", "units", `${num((n - 1) * d * 1000)} / ${light} = ${num(value / 1000)}`],
            [(d * 1e6) / light, "That's how many waves fit into the same thickness of air. How many more are there now?", "another-question", `${num(d * 1e6)} / ${light} = ${num((d * 1e6) / light)}`],
            [value * 360, "That's the delay in degrees. Each wavelength counts as 360 of them.", "units", `360 × ${num(value)}`],
          ],
          hint: "The extra path is (n − 1) d. Turn it into nanometers and see how many waves fit into it.",
          solution: [`The same thickness of air holds ${num(d * 1e6)} / ${light} = ${fine((d * 1e6) / light)} waves.`, `In the ${stuff} they're ${n} times shorter, so there are ${n} times as many.`, `The difference is (${n} − 1) × ${fine((d * 1e6) / light)} = ${num(value)} waves.`],
          sense: "So a delay that's tiny for a clock is huge for the light. If the thickness changed by just a thousandth of a millimeter, you could measure it this way.",
          proof: () => (d * 1e6) / (light / n) - (d * 1e6) / light,
        });
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [gas, , tenths] = r.pick(GASES), long = r.pick([5, 8, 10, 12, 15, 20, 25, 30]), [name, l] = r.pick([["yellow", 589], ["red", 633], ["green", 546], ["red", 650], ["green", 532]] as const), count = Math.round((tenths * 1e-3 * long * 1e7) / l), value = (count * l) / (long * 1e7) * 1e6;
        if (count < 6) return null;
        return sum(r, {
          question: `A beam of ${name} light, with a wavelength of ${l} nm, is split in two. One half goes through a tube ${long} cm long. The tube starts out empty, and while it's slowly filled with ${gas}, the two halves come back into step ${count} times. What is n − 1 for the gas in the tube, in millionths?`,
          value, unit: "millionths",
          why: `Each time, the light in the tube has fallen behind by one more wave. So (n − 1) × ${long} cm holds ${count} waves, and n − 1 = ${count} × ${l} nm / ${long} cm = ${num(value)} millionths.`,
          wrong: [
            [value / 2, "The two halves are back in step after a whole wave, not after half a wave.", "another-question", `${count} × ${num(l / 2)} nm / ${long} cm = ${num(value / 2)} millionths`],
            [value * 10, "1 cm is 10 million nm, so there's a power of ten missing.", "units", `${count} × ${l} / ${par(long * 1e6)}`],
            [1e6 / value, "The number of waves belongs on top. More delay means a larger n − 1.", "upside-down", `${long} cm / (${count} × ${l} nm) = ${num((long * 1e7) / (count * l))}`],
            [value + 1e6, "That's n itself, in millionths. The question asks for n − 1.", "whole-not-extra", `n = 1 + ${num(value)} millionths`],
          ],
          hint: "Every time they're back in step, there's one more wavelength of delay. And the extra path in the tube is (n − 1) times its length.",
          solution: ["Each time the two halves are back in step, the one in the tube has fallen behind by one more whole wavelength.", `After ${count} times, the extra path is ${count} × ${l} = ${num(count * l)} nm.`, `That's (n − 1) times the length of the tube, ${num(long * 1e7)} nm.`, `n − 1 = ${num(count * l)} / ${par(long * 1e7)} = ${num(value / 1e6)}, or ${num(value)} millionths.`],
          sense: "This is how n is measured for gases, because it's much too close to 1 to measure with a prism.",
          // Let the gas in little by little, and count how often the two halves agree.
          proof: () => { const meetings = (extra: number) => { let seen = 0, before = 1; for (let i = 1; i <= 4000; i++) { const now = Math.sin((2 * Math.PI * extra * i * long * 1e7) / 4000 / l); if (before < 0 && now >= -1e-9) seen++; before = now < -1e-9 ? -1 : 1; } return seen; }; return solve((m) => meetings(m * 1e-6) - count + 0.5, value * 0.7, value * 1.3); },
        });
      }
      if (kind === 1) {
        const [layer, m, unit, ds] = r.pick([["A layer of air", 1.0003, "nm", [10000, 20000, 25000, 30000, 40000, 50000]], ["A film of water", 1.33, "nm", [5, 10, 15, 20, 25]], ["A film of glass", 1.5, "nm", [4, 5, 8, 10, 12, 15]], ["A layer of carbon dioxide", 1.00045, "nm", [8000, 10000, 15000, 20000, 25000, 30000]]] as const), d = r.pick(ds), phi = (2 * Math.PI * (m - 1) * d) / light, value = 100 * phi;
        if (phi > 0.21 || phi < 0.01) return null;
        return sum(r, {
          question: `${layer} is ${num(d)} ${unit} thick, with n = ${m}. Light with a wavelength of ${light} nm goes through it and comes out a little late. How high is the wave that its electrons add to make it late, in percent of the light's own height?`,
          value, unit: "%",
          why: `The light is late by 2π × (n − 1) d / λ = 6.28 × ${num((m - 1) * d)} / ${light} = ${num(phi)} radians. For a small angle, that's also the size of the wave to add.`,
          wrong: [
            [(100 * (m - 1) * d) / light, "That's the delay as a fraction of a wavelength. The arrow turns through 2π radians for each wavelength.", "another-question", `${num((m - 1) * d)} / ${light} = ${num(((m - 1) * d) / light)}`],
            [(value * 57.3) / 100, "That's the delay in degrees. The small arrow is as long as the angle in radians.", "units", `${num(phi)} × 57.3 = ${num(phi * 57.3)}°`],
            ...(m > 1.1 ? [[(2 * Math.PI * m * d * 100) / light, "You used n itself. Even without the layer, light would need time for this distance.", "whole-not-extra", `6.28 × ${m} × ${d} / ${light}`] as Wrong] : []),
            [100 * phi * phi, "That's how the energy goes. The question asks for the height.", "square-forgotten", `${num(phi)}² = ${num(phi * phi)}`],
          ],
          hint: "First find the delay as an angle in radians. The tip of an arrow of length 1 moves by exactly that much.",
          solution: [`The extra path is (n − 1) d = ${num((m - 1) * d)} nm, which is ${num(((m - 1) * d) / light)} of a wavelength.`, `Each wavelength is 2π = 6.28 radians, so φ = ${num(phi)}.`, "Turn an arrow of length 1 back by a small angle φ, and its tip moves by φ. That's the small arrow we have to add, a quarter of a cycle late.", `So the added wave is ${num(value)} percent as high as the light.`],
          sense: "It's a small wave, but it's enough. In a thick piece, every layer adds its own, and the delay grows to thousands of waves.",
          // Turn an arrow of length 1 by the delay and measure how far its tip has moved.
          proof: () => { const goal = (360 * (m - 1) * d) / light; return 100 * Math.hypot(Math.cos(goal * D) - 1, Math.sin(goal * D)); },
        });
      }
      const [one, n1, two, n2] = r.pick([["glass", 1.5, "water", 1.33], ["heavy glass", 1.7, "plexiglass", 1.49], ["diamond", 2.42, "glass", 1.5], ["sapphire", 1.77, "ice", 1.31], ["quartz glass", 1.46, "water", 1.33], ["plexiglass", 1.49, "ice", 1.31], ["heavy glass", 1.7, "water", 1.33]] as const), swap = r.chance(0.5), [a, na, b, nb] = swap ? [two, n2, one, n1] : [one, n1, two, n2], d = r.pick([1, 2, 3, 4, 5, 6, 8, 10, 12]), value = ((na - 1) * d) / (nb - 1);
      return sum(r, {
        question: `Two beams start together. One goes through ${d} mm of ${a} (n = ${na}), and the other goes through ${b} (n = ${nb}). How thick does the ${b} have to be to make both beams equally late, in mm?`,
        value, unit: "mm",
        why: `The delay is proportional to (n − 1) d. So ${num(nb - 1)} × d has to be ${num(na - 1)} × ${d} = ${num((na - 1) * d)}, which makes d ${num(value)} mm.`,
        wrong: [
          [(na * d) / nb, "You compared n itself. But a beam in air needs time for that distance too, and only the time beyond that makes it late.", "whole-not-extra", `${na} × ${d} / ${nb} = ${num((na * d) / nb)}`],
          [((nb - 1) * d) / (na - 1), `The ${nb > na ? "larger" : "smaller"} index needs ${nb > na ? "less" : "more"} thickness for the same delay.`, "upside-down", `${num(nb - 1)} × ${d} / ${num(na - 1)} = ${num(((nb - 1) * d) / (na - 1))}`],
          [d, `Two pieces of the same thickness don't make the beams equally late. The electrons in ${nb > na ? b : a} reply more strongly.`, "part-only", `${d} mm, as thick as the other`],
        ],
        hint: "The delay is proportional to (n − 1) times the thickness. Make that the same for both.",
        solution: [`The delay of a piece is (n − 1) d/c. Both beams are in air for the rest of the trip, so that's all that counts.`, `The first piece has ${num(na - 1)} × ${d} = ${num((na - 1) * d)} mm of extra path.`, `The second one needs the same: ${num(nb - 1)} × d = ${num((na - 1) * d)}.`, `d = ${num((na - 1) * d)} / ${num(nb - 1)} = ${num(value)} mm.`],
        sense: `The ${b} has the ${nb > na ? "larger" : "smaller"} index, so it has to be ${nb > na ? "thinner" : "thicker"}.`,
        proof: () => solve((x) => { const race = (t: number, m: number) => t / (C / m) + (100 - t) / C; return race(x, nb) - race(d, na); }, 0, 99),
      });
    },
  },
  {
    id: "electron-count", name: "Where the index comes from",
    spot: "You have to find the index of a gas or a liquid from its electrons, or see how it changes with density. The formula with N and ω₀² − ω² belongs here.",
    teach: [
      "The formula for n − 1 looks like a lot, but it only asks two things: how many singers are in the choir, and how loud is each one? On top is N, the number of electrons in each cubic meter. On the bottom is ω₀² − ω², which tells you how hard it is to get one of them swinging.",
      "Start with how many. Squeeze a gas to 5 times its density, and every cubic meter holds 5 times as many electrons, which together send 5 times as much. So n − 1 gets 5 times as large. The 1 stays put, because it belongs to empty space.",
      "Now the single electron. It's on a spring, and a stiff spring means a high natural frequency ω₀, a small swing and a weak reply. For light far below that frequency, ω hardly matters, and n − 1 is about N × 1,600 / ω₀². The 1,600 is half of q²/(ε₀ m), and it's the same for every electron in the world.",
      "Notice that the strength of the light isn't in there. Brighter light shakes the electrons harder, but then their reply grows by the same factor as the light, so the delay doesn't change.",
    ],
    see: {
      demo: { plot: "dispersion" },
      guess: "The curve for n − 1 is drawn so that it starts at 1 on the far left, where the light vibrates very slowly. Yellow light in hydrogen is at about 0.14, because its ω is only a seventh of ω₀. Set the drag to 0.2. How much higher will the curve be there? And at 0.5, half the electrons' natural frequency?",
      saw: "At 0.14 it's only 2 percent higher, too little to see. That far below the electrons' natural frequency, ω hardly counts, and n − 1 depends only on how many electrons there are and how stiffly they're held. At 0.5 the curve is up to about 1.3, because there ω² takes a quarter away from ω₀².",
    },
    plan: [
      "Work with n − 1, and put the 1 back only at the end.",
      "Count electrons, not molecules. That's the molecules in each cubic meter times the electrons in each one.",
      "If only the density changes, n − 1 changes by the same factor.",
      "For the formula, do the top first, N × 3,200 / 2, then the bottom, ω₀² − ω², and then divide.",
      "Check the size: a few ten-thousandths for a gas, a few tenths for a liquid.",
    ],
    say: {
      ask: "Water vapor hardly bends light at all, and liquid water bends it a lot. But they're made of the same molecules, so why?",
      points: ["Each molecule replies to the light in about the same way in both", "Water has more than a thousand times as many molecules in each cubic meter", "All the replies add up", "So n − 1 is more than a thousand times larger"],
      model: "Every water molecule sends out a small wave when light shakes it, and it does that in vapor and in water alike. But a cubic meter of water holds more than a thousand times as many molecules as a cubic meter of vapor. All their waves add up, so the delay is more than a thousand times larger too. For vapor n is 1.00025, and for water it comes out near 1.3. Each molecule does the same thing, but in water there are far more of them.",
    },
    step: "What the formula says",
    before: { lesson: "resonance", what: "how far a weight on a spring swings when you push it at a frequency that isn't its own" },
    make: (r, level): Made | null => {
      const [gas, each, tenths] = r.pick(GASES);
      if (level === 1) {
        if (r.chance(0.3)) {
          const k = r.pick([2, 3, 4, 5, 10, 100]);
          return sum(r, {
            question: `For ${gas} at 0 °C and normal pressure, n − 1 is ${tenths} thousandths, measured with a weak lamp. What is it with a lamp that's ${twice(k)} as bright, in thousandths?`,
            value: tenths, unit: "thousandths",
            why: "Brighter light shakes the electrons harder, so they send more, but only in proportion to the light itself. The delay stays the same.",
            wrong: [
              [tenths * k, `The electrons do send more. But the light is stronger by the same factor, and only the ratio of the two matters.`, "part-only", `${tenths} × ${k} = ${num(tenths * k)}`],
              [tenths * Math.sqrt(k), `The field does grow with the root of the brightness. But the light's field and the reply grow together, so their ratio stays the same.`, "part-only", `${tenths} × √${k} = ${num(tenths * Math.sqrt(k))}`],
              [tenths / k, "More light doesn't make the electrons lazy. They swing farther in proportion to the push.", "upside-down", `${tenths} / ${k} = ${num(tenths / k)}`],
            ],
            hint: "How does the electrons' reply grow, compared with the light that shakes them?",
            solution: ["In stronger light, each electron swings farther in proportion to the push.", "So the wave the electrons add grows by the same factor as the light.", `How late the sum is depends only on the ratio of the two, so n − 1 is still ${tenths} thousandths.`],
            sense: "In the formula, E cancels. If n depended on the brightness, the view through a window would shift whenever the Sun came out.",
            proof: () => { const late = (e: number) => crest([[e, 0], [0.2 * e, 90]])[0]; return (tenths * late(Math.sqrt(k))) / late(1); },
          });
        }
        const [story, k] = r.pick([["is pumped into a tank until it's 5 times as dense", 5], ["is pumped into a bottle until it's 20 times as dense", 20], ["is squeezed to 3 times its density", 3], ["is pumped into a tube until there are 8 times as many molecules in it", 8], ["is pumped into a tank until it's 12 times as dense", 12], ["is pumped out of a jar until only a quarter of the molecules are left", 0.25], ["is pumped out of a tube until only a tenth of the molecules are left", 0.1], ["is heated in an open jar until it's only half as dense", 0.5], ["is cooled until it's 1.25 times as dense", 1.25], ["is squeezed to 6 times its density", 6]] as const);
        return sum(r, {
          question: `For ${gas} at 0 °C and normal pressure, n − 1 is ${tenths} thousandths. The gas ${story}. What is n − 1 now, in thousandths?`,
          value: tenths * k, unit: "thousandths",
          why: `n − 1 is proportional to the number of electrons in each cubic meter. Now there are ${twice(k)} as many, so it's ${k} × ${tenths} = ${num(tenths * k)} thousandths.`,
          wrong: [
            [tenths / k, k > 1 ? "With more electrons in the way, the effect has to get larger, not smaller." : "With fewer electrons in the way, the effect has to get smaller, not larger.", "upside-down", `${tenths} / ${k} = ${num(tenths / k)}`],
            ...(k > 1 ? [[1000 * (k - 1) + tenths * k, `You multiplied n itself. The 1 in it is empty space, and that doesn't get any denser.`, "whole-not-extra", `${k} × (1 + ${tenths} thousandths) − 1`] as Wrong] : []),
            [tenths * k * k, "The number of electrons counts only once here, without a square.", "square-forgotten", `${tenths} × ${k}² = ${num(tenths * k * k)}`],
            [tenths, "The molecules are the same, but the number of them in the light's way has changed.", "part-only", `${tenths}, as before`],
          ],
          hint: "How has the number of electrons in each cubic meter changed? n − 1 changes in proportion.",
          solution: ["Each electron adds its small wave, and all of those add up.", `Each cubic meter now holds ${twice(k)} as many electrons.`, `So n − 1 changes by the same factor: ${k} × ${tenths} = ${num(tenths * k)} thousandths.`],
          sense: k > 1 ? "Your eye would still hardly notice. For glass, n − 1 is 500 thousandths." : "Hot air over a road is a little thinner too, and even that small change in n makes things shimmer.",
          // Send light through one layer after another and add up the delays.
          proof: () => { let late = 0; for (let i = 0; i < 1000; i++) late += (tenths / 1000) * k; return late; },
        });
      }
      if (level === 2) {
        if (r.chance(0.5)) {
          const k = r.pick([1, 1, 2, 3, 4, 5, 10]), value = (2.7 * each * k);
          return sum(r, {
            question: `At 0 °C and normal pressure, every gas has 2.7 × 10²⁵ molecules in each cubic meter. A molecule of ${gas} has ${each} electrons${gas === "helium" || gas === "neon" || gas === "argon" || gas === "krypton" ? " (it's a single atom)" : ""}. The gas is ${k === 1 ? "at normal pressure" : `squeezed to ${k} times this density`}. What is the N in the formula for the index, in units of 10²⁵?`,
            value, unit: "× 10²⁵",
            why: `N counts electrons, not molecules: ${k === 1 ? "" : `${k} × `}2.7 × ${each} = ${num(value)}, in units of 10²⁵.`,
            wrong: [
              [2.7 * k, `Those are the molecules. Each one brings ${each} electrons, and every electron replies.`, "part-only", k === 1 ? "2.7 molecules, in units of 10²⁵" : `${k} × 2.7 = ${num(2.7 * k)}`],
              ...(k > 1 ? [[2.7 * each, `That's at normal pressure. Now there are ${k} times as many in the same space.`, "part-only", `2.7 × ${each} = ${num(2.7 * each)}`] as Wrong] : [[2.7 / each, "Each molecule brings several electrons, so there are more electrons than molecules.", "upside-down", `2.7 / ${each} = ${num(2.7 / each)}`] as Wrong, [each, "That's how many there are in one molecule. How many molecules are there?", "part-only", `${each} electrons`] as Wrong]),
              [value * each, `You counted the ${each} electrons twice. They belong in there once.`, "square-forgotten", `2.7 × ${each}²`],
            ],
            hint: "Does N count molecules or electrons?",
            solution: ["Light shakes electrons, and each of them sends its own wave. So N is the number of electrons in each cubic meter.", `Molecules: ${k === 1 ? "2.7" : `${k} × 2.7 = ${num(2.7 * k)}`}, in units of 10²⁵.`, `Each brings ${each} electrons: ${num(2.7 * k)} × ${each} = ${num(value)}.`, `So N = ${num(value)} × 10²⁵.`],
            sense: "Not all of these electrons are held equally tightly, and the innermost ones hardly take part. So a real gas has a somewhat smaller index than a count like this suggests.",
            proof: () => { let count = 0; for (let i = 0; i < 27; i++) for (let e = 0; e < each; e++) count += 0.1; return count * k; },
          });
        }
        const [name, thin, light, heavy, real] = r.pick([["water", 0.254, 0.804, 1000, 1.33], ["nitrogen", 0.298, 1.25, 807, 1.2], ["oxygen", 0.271, 1.43, 1141, 1.22], ["argon", 0.283, 1.78, 1396, 1.23], ["hydrogen", 0.139, 0.09, 71, 1.11], ["helium", 0.035, 0.179, 125, 1.025], ["ammonia", 0.376, 0.771, 682, 1.33], ["neon", 0.067, 0.9, 1207, 1.09], ["methane", 0.444, 0.717, 423, 1.27], ["krypton", 0.427, 3.75, 2413, 1.3], ["xenon", 0.702, 5.89, 2942, 1.39], ["chlorine", 0.773, 3.21, 1563, 1.38]] as const), value = (thin * heavy) / light / 1000, whole = r.chance(0.5);
        return sum(r, {
          question: `${name === "water" ? "Worked out for 0 °C and normal pressure, water vapor" : `As a gas at 0 °C and normal pressure, ${name}`} has n − 1 = ${thin} thousandths, and a cubic meter of it weighs ${num(light)} kg. As a liquid, a cubic meter weighs ${num(heavy)} kg. If each molecule replies to the light just as before, what should ${whole ? "n − 1" : "the index minus 1"} be for the liquid, as a plain number?`,
          value,
          why: `The liquid has ${num(heavy)} / ${num(light)} = ${fine(heavy / light)} times as many molecules in each cubic meter. So n − 1 is ${fine(heavy / light)} × ${thin} thousandths = ${num(value)}.`,
          wrong: [
            [(thin * light) / heavy / 1000, "Something denser has to have a larger effect. You have the ratio of the weights upside down.", "upside-down", `${thin} × ${num(light)} / ${num(heavy)}`],
            [value * 1000, "That's in thousandths. As a plain number it's a thousand times smaller.", "units", `${thin} × ${fine(heavy / light)} = ${num(value * 1000)}`],
            [(thin * heavy) / 1000, `You multiplied by ${num(heavy)} alone. But a cubic meter of the gas weighs ${num(light)} kg, not 1 kg.`, "part-only", `${thin} × ${num(heavy)} = ${num(thin * heavy)} thousandths, or ${num((thin * heavy) / 1000)}`],
            [heavy / light, "That's how many times denser the liquid is. Now multiply the gas's n − 1 by it.", "another-question", `${num(heavy)} / ${num(light)} = ${fine(heavy / light)}`],
          ],
          hint: "How many times as many molecules does a cubic meter of the liquid hold? The weights tell you.",
          solution: ["The molecules are the same, only packed closer together. So the number of them grows in proportion to the weight of a cubic meter.", `${num(heavy)} / ${num(light)} = ${fine(heavy / light)} times as many.`, `n − 1 grows by the same factor: ${fine(heavy / light)} × ${thin} = ${num(value * 1000)} thousandths, or ${num(value)}.`],
          sense: `So n should be about ${num(1 + value)}, and the measured value is ${real}.${Math.abs(real - 1 - value) < 0.012 ? " That's very good for such a simple count." : " In a dense liquid the molecules also feel each other's waves, and a later lesson adds that."}`,
          proof: () => { let late = 0; const layers = 1000; for (let i = 0; i < layers; i++) late += (thin / 1000 / light) * (heavy / layers); return late; },
        });
      }
      const N = 2.7e25 * each, top = (N * PULL) / 2;
      if (r.chance(0.45)) {
        const square = top / (tenths / 1000), own = Math.sqrt(square), value = ((2 * Math.PI * C) / own) * 1e9;
        return sum(r, {
          question: `At 0 °C and normal pressure, ${gas} has ${power(N)} electrons in each cubic meter, and n − 1 is ${tenths} thousandths for light with waves so long that you can leave out ω². If all its electrons had a single natural frequency, what wavelength would belong to it, in nm? (q²/(ε₀ m) = 3,200 and c = 3 × 10⁸ m/s.)`,
          value, unit: "nm",
          why: `ω₀² = N × 1,600 / (n − 1) = ${power(square)}, so ω₀ = ${power(own)}. Then λ₀ = 2π c / ω₀ = ${num(value)} nm.`,
          wrong: [
            [value / (2 * Math.PI), "You left out the 2π. ω counts radians, and a full turn has 6.28 of them.", "units", `c / ω₀ = ${num(value / (2 * Math.PI))} nm`],
            [value * Math.sqrt(each), `You used the number of molecules. Each one brings ${each} electrons.`, "part-only", `N = 2.7 × 10²⁵`],
            [value / Math.SQRT2, "You left out the 2 on the bottom. The sheet sends waves both ways, and only half of it goes your way.", "part-only", `ω₀² = N × 3,200 / (n − 1)`],
            ...(Math.floor(Math.log10(square)) % 2 === 1 ? [[value * Math.sqrt(10), `The power of ten wasn't even when you took the root. Write ${power(square)} as ${num(square / 10 ** (Math.floor(Math.log10(square)) - 1))} × 10${raised(Math.floor(Math.log10(square)) - 1)} first.`, "units", `${num(value * Math.sqrt(10))} nm`] as Wrong] : []),
            [value / each, "You multiplied by the electrons in a molecule once more. They're already in N.", "part-only", `${num(value / each)} nm`],
          ],
          hint: "Solve n − 1 = N × 3,200 / (2 ω₀²) for ω₀². Take the root, and then the wavelength is 2π c / ω₀.",
          solution: [
            "Without ω², the formula is n − 1 = N q² / (2 ε₀ m ω₀²).",
            `The top is ${power(N)} × 3,200 / 2 = ${power(top)}.`,
            `ω₀² = ${power(top)} / ${par(tenths / 1000)} = ${power(square)}, and the root is ω₀ = ${power(own)} per second.`,
            `λ₀ = 2π c / ω₀ = 2π × 3 × 10⁸ / (${power(own)}) = ${num(value)} nm.`,
          ],
          sense: "That's far in the ultraviolet. So the gas is clear for all visible light, as it should be, and only begins to absorb light with very short waves.",
          proof: () => solve((l) => { const w = (2 * Math.PI * C) / (l * 1e-9); return tenths / 1000 - (N * PULL) / (2 * w * w); }, 10, 400) ,
        });
      }
      const own = r.pick([60, 70, 80, 90, 100, 110, 120, 150]), l = r.pick([240, 300, 400, 450, 500, 550, 600, 650]), e = r.pick([2, 4, 6, 8, 10, 12, 14]), k = r.pick([1, 1, 2, 5]), all = 2.7e25 * e * k, upper = (all * PULL) / 2, w0 = ((2 * Math.PI * C) / own) * 1e9, w = ((2 * Math.PI * C) / l) * 1e9, below = w0 * w0 - w * w, value = (upper / below) * 1000;
      if (value > 8 || value < 0.02) return null;
      return sum(r, {
        question: `A gas has ${power(all)} electrons in each cubic meter. Their natural frequency is that of ultraviolet light of ${own} nm. What is n − 1 for light of ${l} nm, in thousandths? (q²/(ε₀ m) = 3,200 and c = 3 × 10⁸ m/s.)`,
        value, unit: "thousandths",
        why: `The top is ${power(upper, 4)}. The bottom is ω₀² − ω² = ${power(w0 * w0, 4)} − ${power(w * w, 4)} = ${power(below, 4)}. Divide them and you get ${num(value)} thousandths.`,
        wrong: [
          [2 * value, "You left out the 2 on the bottom.", "part-only", `N × 3,200 / (ω₀² − ω²) = ${num(2 * value)} thousandths`],
          [value * 4 * Math.PI ** 2, "You used cycles per second. The formula has ω in it, and that's 2π times as much.", "units", `(c/λ₀)² − (c/λ)² on the bottom`],
          [value / 10, "The method is right, but you lost a power of ten. Do the exponents on a line of their own.", "units", `${num(value / 10)} thousandths`],
          [(1000 * upper) / (w * w), "You used only the light's frequency. What counts is how far it is from the electrons' natural frequency.", "part-only", `${power(upper, 4)} / (${power(w * w, 4)})`],
          [(1000 * upper) / (w0 - w) ** 2, "Square each of the two first, and then subtract. The square of a difference is something else.", "square-forgotten", `(ω₀ − ω)² on the bottom`],
        ],
        hint: "Start with N × 3,200 / 2. Then find ω = 2π c / λ for both, square each one, and subtract.",
        solution: [
          `The top: ${power(all)} × 3,200 / 2 = ${power(upper, 4)}.`,
          `The electrons: ω₀ = 2π × 3 × 10⁸ / (${own} × 10⁻⁹) = ${power(w0, 4)}, and its square is ${power(w0 * w0, 4)}.`,
          `The light: ω = 2π × 3 × 10⁸ / (${l} × 10⁻⁹) = ${power(w, 4)}, and its square is ${power(w * w, 4)}.`,
          `The bottom: ${power(w0 * w0, 4)} − ${power(w * w, 4)} = ${power(below, 4)}.`,
          `n − 1 = ${power(upper, 4)} / (${power(below, 4)}) = ${num(value / 1000)}, or ${num(value)} thousandths.`,
        ],
        sense: `The light's own ω² is only ${num((100 * w * w) / (w0 * w0), 2)} percent of the electrons'. ${own / l > 0.25 ? "Here it's already starting to matter." : "So it hardly matters here."}`,
        // Push one electron on its spring in small steps, and take the answer of the whole sheet from how far it swings.
        proof: () => 1000 * ((all * PULL) / 2) * (swing(own / l) / (w0 * w0)),
      });
    },
  },
  {
    id: "own-rhythm", name: "Close to the electrons' natural frequency",
    spot: "You compare colors: which one bends more, which one is absorbed, why something is clear, or what happens above the electrons' natural frequency.",
    teach: [
      "Hold a child's swing by its chain and move your hand back and forth. If you go slowly, the swing just follows your hand a little. As you get closer to its natural frequency, it goes farther and farther, and right at that frequency it takes in all the work you can give it. Go faster than that, and it moves against your hand, and only a little.",
      "In glass and water, the electrons' natural frequency is in the ultraviolet, higher than for any visible light. Blue is closer to it than red. So blue shakes the electrons harder, which means it's delayed more and bent more, and that's where the rainbow of a prism comes from.",
      "Right at a natural frequency the material absorbs the light, because there the reply comes half a cycle late and cancels part of the beam. So a material is clear for light that's far from its natural frequencies and dark for light that hits one. In a thin gas these resonances are very narrow, so it cuts thin dark lines into the rainbow.",
      "Heavier things on the same kind of spring swing more slowly, by the root of the mass. That's why whole atoms in glass have their natural frequencies in the infrared, far below those of the electrons.",
    ],
    see: {
      demo: { plot: "dispersion" },
      guess: "Below the electrons' natural frequency, the index rises toward it. What do you expect right at 1, where the light has the same frequency, and what beyond it? Then lower the drag from 0.3 to 0.2 and guess what happens to the hump of the absorption.",
      saw: "The curve shows n − 1, so 0 there means n = 1. The index rises, falls steeply through 1 around the natural frequency, and comes out below 1. The absorption is large only there. With drag 0.2 its peak grows from 3.3 to 5 and gets narrower, and that's why a thin gas, with very little drag, makes such sharp lines.",
    },
    plan: [
      "Find the material's natural frequencies. In glass and water, they're in the ultraviolet and in the infrared.",
      "Remember that a shorter wavelength means a higher frequency.",
      "For light below the natural frequency, n is above 1, and the closer the light gets, the larger n is.",
      "Light right at the natural frequency is absorbed. For light above it, n is below 1.",
    ],
    say: {
      ask: "Glass is clear for the light we see, but a heat camera can't look through a window. How can the same glass be both?",
      points: ["Glass absorbs light only near one of its natural frequencies", "For its electrons, those are in the ultraviolet", "Its atoms are much heavier, so theirs are much lower, in the infrared", "Visible light falls in the gap between them"],
      model: "Glass absorbs light only when the light vibrates near one of the glass's own natural frequencies. Electrons have very little mass, so they swing fast, at the frequencies of ultraviolet light. Whole atoms are much heavier, so they swing slowly, at the frequencies of infrared light. Visible light falls between the two, far from both, so it gets through. The heat camera uses infrared, which is exactly what the atoms in the glass absorb. To that camera, a window is as dark as a wall.",
    },
    step: "Through the resonance",
    before: { lesson: "resonance", what: "that a swing grows when you push it near its natural frequency, and moves against the push above it" },
    make: (r, level): Made | null => {
      /** n − 1 for a color, in any unit, from a swinging electron with its rhythm at `own` nm. */
      const answer = (own: number, l: number) => swing(own / l);
      if (level === 1) {
        if (r.chance(0.6)) {
          const three = r.some(COLORS, 3).toSorted((a, b) => a[1] - b[1]), most = r.chance(0.6), [name, l] = most ? three[0] : three[2], other = most ? three[2] : three[0], mixed = r.shuffle(three).map(([c]) => c), [thing, word] = r.pick([["a glass prism", "bent"], ["a prism filled with water", "bent"], ["the edge of a thick lens", "bent"], ["a cut diamond", "bent"], ["a raindrop", "bent"], ["a thick glass plate at a right angle", "delayed"]] as const);
          return say({
            question: `${capital(mixed[0])}, ${mixed[1]} and ${mixed[2]} light go through ${thing}. Which of the three is ${word} the ${most ? "most" : "least"}?`,
            right: [capital(name), `It has the ${most ? "highest" : "lowest"} frequency of the three, so it's ${most ? "closest to" : "farthest from"} the electrons' natural frequency in the ultraviolet.`],
            wrong: [
              [capital(other[0]), `That would be right for a grating, where the ${most ? "longest waves turn the most" : "shortest waves turn the least"}. Here it's the electrons' reply that counts, and ${other[0]} is ${most ? "farthest from" : "closest to"} their natural frequency.`, "prism-or-grating", `${other[0]} has the ${most ? "longest" : "shortest"} waves`],
              [capital(three[1][0]), "Its frequency is between the other two, and so is its delay.", "another-question", "the one in between"],
              ["All three alike", "Each single wave does travel at c. But the electrons reply differently to each color, and their reply makes the delay.", "not-choosy", "all light goes at c"],
            ],
            solution: ["The electrons in clear materials have their natural frequency in the ultraviolet, higher than for any visible light.", "The closer the light is to it, the farther they swing, and the larger n is.", `Of these three, ${name} at ${l} nm has the ${most ? "highest" : "lowest"} frequency. So it's ${word} the ${most ? "most" : "least"}.`],
            sense: "In a rainbow from a prism, violet is always at the end that's bent the most.",
            proof: () => capital(three.toSorted((a, b) => (most ? -1 : 1) * (answer(90, a[1]) - answer(90, b[1])))[0][0]),
          });
        }
        const [gas, l, color] = r.pick([["sodium vapor", 589, "yellow"], ["glowing-hot hydrogen", 656, "red"], ["barium vapor", 554, "green"], ["lithium vapor", 671, "red"], ["cesium vapor", 455, "blue"], ["calcium vapor", 423, "violet"], ["rubidium vapor", 420, "violet"], ["strontium vapor", 461, "blue"], ["indium vapor", 410, "violet"]] as const), lamp = r.pick(["the light of a bulb", "sunlight", "the white light of an arc lamp", "the light of a white-hot wire"]);
        return say({
          question: `${capital(gas)} has a strong natural frequency at a wavelength of ${l} nm. You send ${lamp} through a tube of it and then through a prism. What do you see?`,
          right: [`The rainbow with a thin dark line in the ${color}`, "Only there do the electrons swing strongly, and their reply comes half a cycle late. So it takes that color out of the beam."],
          wrong: [
            [`Only a thin ${color} line`, `The gas does reply most strongly to this ${color}. But the reply works against the beam and makes it weaker.`, "answer-adds", "a strong reply, so a lot of light"],
            ["The whole rainbow, a little darker everywhere", "The other colors are far from the natural frequency, so they get through with hardly any loss.", "not-choosy", "something in the way dims all the light"],
          ],
          solution: ["White light contains every color, and the gas has a natural frequency at one of them.", "The other colors shake the electrons only a little, so almost nothing is lost.", `At ${l} nm the electrons take in energy, and their wave is opposite to the light. That leaves a thin dark line in the rainbow.`],
          sense: "Astronomers find lines like these in the light of stars, and can tell from them which atoms are there.",
          proof: () => { const left = (x: number) => { const a = 1 - (l / x) ** 2, b = 0.001; return 1 - (0.9 * b * b) / (a * a + b * b); }; return left(l) < 0.2 && left(l * 1.05) > 0.99 ? `The rainbow with a thin dark line in the ${color}` : "The whole rainbow, a little darker everywhere"; },
        });
      }
      if (level === 2) {
        if (r.chance(0.55)) {
          const [glass, own, base] = r.pick([["common window glass", 90, 0.514], ["common window glass", 100, 0.514], ["heavy glass", 130, 0.7], ["heavy glass", 140, 0.75], ["quartz glass", 90, 0.456], ["plexiglass", 105, 0.488], ["a clear crystal", 120, 0.6], ["a clear crystal", 150, 0.8]] as const), [l1, l2] = r.pick([[656, 486], [656, 434], [650, 450], [700, 420], [589, 405], [656, 404]] as const), q1 = 1 - (own / l1) ** 2, q2 = 1 - (own / l2) ** 2, factor = q1 / q2, value = (base * (factor - 1)) * 1000;
          if (value < 3) return null;
          return sum(r, {
            question: `For ${glass}, n − 1 is ${base} in light of ${l1} nm. Suppose its electrons have a single natural frequency, at ${own} nm in the ultraviolet. How much larger is n for light of ${l2} nm, in thousandths?`,
            value, unit: "thousandths",
            why: `ω₀² − ω² falls from ${fine(q1)} to ${fine(q2)} of ω₀². So n − 1 grows by a factor of ${fine(factor)}, from ${base} to ${fine(base * factor)}.`,
            wrong: [
              [((1 + base) * (factor - 1)) * 1000, "You let all of n grow. The factor belongs to n − 1, because the 1 is empty space.", "whole-not-extra", `${num(1 + base)} × ${fine(factor)} − ${num(1 + base)}`],
              [base * ((1 - own / l1) / (1 - own / l2) - 1) * 1000, "The formula uses the squares of the frequencies. Square the ratios of the wavelengths first.", "square-forgotten", `1 − ${own}/${l1} and 1 − ${own}/${l2}, without squares`],
              [base * (l1 / l2 - 1) * 1000, "n − 1 isn't proportional to the frequency. What counts is how close the light is to the electrons' natural frequency.", "part-only", `${base} × ${l1} / ${l2} − ${base}`],
              [base * factor * 1000, "That's the new n − 1. The question asks how much it has grown.", "another-question", `${base} × ${fine(factor)} = ${fine(base * factor)}`],
            ],
            hint: "ω/ω₀ is the ratio of the wavelengths turned upside down. Work out 1 − (ω/ω₀)² for both colors.",
            solution: [
              `A shorter wavelength means a higher frequency, so ω/ω₀ is ${own} / ${l1} = ${fine(own / l1)} for the first color and ${own} / ${l2} = ${fine(own / l2)} for the second.`,
              `That makes ω₀² − ω² equal to ${fine(q1)} and ${fine(q2)} of ω₀².`,
              `It's on the bottom of the fraction. So n − 1 grows by a factor of ${fine(q1)} / ${fine(q2)} = ${fine(factor)}, from ${base} to ${fine(base * factor)}.`,
              `That's ${num(value)} thousandths more.`,
            ],
            sense: "It's a small difference, but it's enough to spread white light into a rainbow.",
            proof: () => 1000 * base * (answer(own, l2) / answer(own, l1) - 1),
          });
        }
        const [thing, uv, ir] = r.pick([["Window glass", 100, 10000], ["Quartz glass", 90, 9000], ["Water", 80, 2900], ["A salt crystal", 110, 60000], ["Fluorite, a clear crystal,", 110, 38000], ["Clear plastic", 120, 3400]] as const), lights = [["ultraviolet light of 100 nm", 100], ["ultraviolet light of 85 nm", 85], ["violet light of 400 nm", 400], ["green light of 550 nm", 550], ["red light of 650 nm", 650], ["infrared light of 1,000 nm", 1000], ["infrared light of 3,000 nm", 3000], ["infrared light of 5,200 nm", 5200], ["infrared light of 9,500 nm", 9500], ["infrared light of 35,000 nm", 35000], ["infrared light of 55,000 nm", 55000]] as const;
        const lost = (l: number) => [uv, ir].some((o) => Math.abs(l / o - 1) < 0.2), free = (l: number) => l > 2 * uv && l < 0.25 * ir;
        const gone = r.shuffle(lights.filter(([, l]) => lost(l))), pass = r.shuffle(lights.filter(([, l]) => free(l))), one = gone[0];
        if (!one || pass.length < 3) return null;
        const names = r.shuffle([one, ...pass.slice(0, 3)]).map(([t]) => t);
        return say({
          question: `${thing} has two strong natural frequencies: its electrons' at ${uv} nm, and its atoms' at ${num(ir)} nm. You send in ${names[0]}, ${names[1]}, ${names[2]} and ${names[3]}. Which of them doesn't get through?`,
          right: [capital(one[0]), `It's close to the natural frequency of ${Math.abs(one[1] / uv - 1) < 0.2 ? "the electrons" : "the atoms"}. The reply is strong there and takes the light out of the beam.`],
          wrong: pass.slice(0, 3).map(([t, l]): [string, string, string, string] => [capital(t), l > 700 ? "It's far from both natural frequencies, so hardly anything replies. It doesn't matter that we can't see it." : "It's far from both natural frequencies, so it gets through almost without loss.", "not-choosy", `${num(l)} nm, next to ${uv} and ${num(ir)} nm`]),
          solution: ["Light is absorbed only near one of the material's natural frequencies.", `So compare each wavelength with ${uv} nm and with ${num(ir)} nm.`, `Only ${one[0]} comes close to one of them. All the others are far away and get through.`],
          sense: "Whether something is clear depends on the color as well as the material. Nothing is clear for all light.",
          proof: () => { const taken = (l: number) => [uv, ir].reduce((all, o) => { const q = o / l, a = 1 - q * q, b = 0.1 * q; return all + b / (a * a + b * b); }, 0); return capital([one, ...pass.slice(0, 3)].toSorted((a, b) => taken(b[1]) - taken(a[1]))[0][0]); },
        });
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [gas, l] = r.pick([["Sodium vapor", 589], ["Lithium vapor", 671], ["Calcium vapor", 423], ["Cesium vapor", 852], ["Strontium vapor", 461], ["Barium vapor", 554], ["Indium vapor", 410]] as const), away = r.pick([3, 5, 8, 10, 15, 20]), shorter = r.chance(0.5), other = shorter ? l - away : l + away, both = l + (shorter ? away : -away);
        const above = "n is a little above 1, so its crests come late", below = "n is a little below 1, so its crests come early";
        return say({
          question: `${gas} has a strong natural frequency at a wavelength of ${l} nm. Light of ${other} nm goes through it, just far enough away not to be absorbed. Counting only this one resonance, what is n for this light?`,
          right: [shorter ? below : above, shorter ? `${other} nm is shorter than ${l} nm, so this light vibrates faster than the electrons would by themselves. They move against the push, and their wave comes early.` : `${other} nm is longer than ${l} nm, so this light vibrates more slowly than the electrons would by themselves. They follow the push, and their wave comes late.`],
          wrong: [
            [shorter ? above : below, shorter ? "That's for light below the natural frequency, as in glass. A shorter wavelength means a higher frequency." : "That's for light above the natural frequency. A longer wavelength means a lower frequency.", "wrong-side", `${other} nm is ${shorter ? "less" : "more"} than ${l} nm, taken to mean a ${shorter ? "lower" : "higher"} frequency`],
            ["n is exactly 1, because the gas is so thin", "Even a thin gas replies strongly this close to its natural frequency. That's exactly where it's easy to measure.", "part-only", "few atoms, no effect"],
          ],
          solution: [`Compare the frequencies. A shorter wavelength means a higher frequency, so light of ${other} nm is ${shorter ? "above" : "below"} the electrons' natural frequency at ${l} nm.`, `So ω₀² − ω² is ${shorter ? "below" : "above"} zero.`, `It's on the bottom of the fraction in n − 1. So n is ${shorter ? "below 1, and the crests come early" : "above 1, and the crests come late"}.`],
          sense: `For light of ${both} nm, on the other side of the natural frequency, it's exactly the other way around.`,
          proof: () => (swing(l / other) > 0 ? above : below),
        });
      }
      if (kind === 1) {
        const [glass, red, blue] = r.pick([["common glass", 1.514, 1.522], ["heavy glass", 1.715, 1.738], ["heavy glass", 1.645, 1.661], ["water between thin panes of glass", 1.331, 1.337], ["quartz glass", 1.456, 1.463], ["plexiglass", 1.488, 1.497]] as const), wedge = r.pick([2, 3, 4, 5, 6, 7]), far = r.pick([1, 2, 3, 4, 5, 8, 10]), gap = blue - red, value = (gap * wedge * far * 100) / 57.3;
        return sum(r, {
          question: `A thin wedge of ${glass} with an angle of ${wedge}° turns a beam by (n − 1) × ${wedge}°. For red light n is ${red}, and for blue light it's ${blue}. White light goes through and falls on a wall ${far} m away. How far apart are red and blue there, in cm? (One radian is 57.3°.)`,
          value, unit: "cm",
          why: `Their angles differ by ${num(gap)} × ${wedge}° = ${num(gap * wedge)}°. Over ${far} m that makes ${num(value)} cm.`,
          wrong: [
            [((red - 1) * wedge * far * 100) / 57.3, "That's how far red lands from the straight path. Blue lands almost as far away, and only the difference counts.", "another-question", `${num(red - 1)} × ${wedge}° = ${num((red - 1) * wedge)}°`],
            [value * 57.3, "You used the angle in degrees as if it were in radians.", "units", `${num(gap * wedge)} × ${far * 100} = ${num(value * 57.3)}`],
            [value / 100, "The distance to the wall is in meters, but the answer should be in centimeters.", "units", `${num(gap * wedge)} / 57.3 × ${far} = ${num(value / 100)}`],
            [(gap * far * 100) / 57.3, `You left out the angle of the wedge. The difference in n counts ${wedge} times.`, "part-only", `${num(gap)}° instead of ${num(gap * wedge)}°`],
          ],
          hint: "How much do the two angles differ? Turn that into radians and multiply by the distance.",
          solution: [`Red is turned by ${num(red - 1)} × ${wedge}°, and blue by ${num(blue - 1)} × ${wedge}°.`, `The difference is ${num(gap)} × ${wedge}° = ${num(gap * wedge)}°. In radians that's ${num(gap * wedge)} / 57.3 = ${fine((gap * wedge) / 57.3)}.`, `On a wall ${far * 100} cm away, that makes ${far * 100} × ${fine((gap * wedge) / 57.3)} = ${num(value)} cm.`],
          sense: "Blue lands farther from the straight path than red. Lenses have the same problem near the rim, so good cameras combine two kinds of glass to undo it.",
          proof: () => far * 100 * (Math.tan(((blue - 1) * wedge) / 57.3) - Math.tan(((red - 1) * wedge) / 57.3)),
        });
      }
      const own = r.pick([80, 90, 100, 110, 120, 150]), root = r.pick([120, 150, 160, 170, 180, 200, 220, 250]), stiff = r.pick([1, 1, 4]), value = ((own * root) / Math.sqrt(stiff)) / 1000;
      return sum(r, {
        question: `In a clear crystal, the electrons' natural frequency is that of light of ${own} nm. Whole atoms in it are ${num(root * root)} times as heavy as an electron, and the springs that hold them are ${stiff === 1 ? "just as stiff" : `${stiff} times as stiff`}. What wavelength belongs to the atoms' natural frequency, in thousandths of a millimeter? (The natural frequency goes as √(k/m).)`,
        value, unit: "thousandths of a mm",
        why: `√${num(root * root)} = ${root}, so the atoms swing ${stiff === 1 ? `${root} times slower` : `${root} / ${Math.sqrt(stiff)} = ${num(root / Math.sqrt(stiff))} times slower`}. The wavelength is longer by the same factor: ${num(value * 1000)} nm, or ${num(value)} thousandths of a millimeter.`,
        wrong: [
          [((own * root * root) / stiff) / 1000, "You left out the root. A weight that's 4 times as heavy still swings half as fast.", "square-forgotten", `${own} nm × ${num((root * root) / stiff)}`],
          [((own / root) * Math.sqrt(stiff)) / 1000, "Heavy things swing more slowly, and a low frequency means long waves.", "upside-down", `${own} / ${num(root / Math.sqrt(stiff))} = ${num((own / root) * Math.sqrt(stiff))} nm`],
          ...(stiff === 1 ? [] : [[(own * root) / 1000, "You left out the stiffer spring. It makes the atoms swing faster again.", "part-only", `${own} × ${root} = ${num(own * root)} nm`] as Wrong]),
          [value * 1000, "That's in nanometers. There are 1,000 of them in a thousandth of a millimeter.", "units", `${num(value * 1000)} nm`],
        ],
        hint: "How many times slower do the heavy atoms swing? The wavelength is longer by the same factor.",
        solution: [`The natural frequency goes as √(k/m). The mass is ${num(root * root)} times as large, and the root of that is ${root}.`, stiff === 1 ? `So the atoms swing ${root} times slower than the electrons.` : `The spring is ${stiff} times as stiff, and the root of that is ${Math.sqrt(stiff)}. So the atoms swing ${root} / ${Math.sqrt(stiff)} = ${num(root / Math.sqrt(stiff))} times slower.`, "Light with a lower frequency has longer waves, by the same factor.", `${own} nm × ${num(root / Math.sqrt(stiff))} = ${num(value * 1000)} nm, which is ${num(value)} thousandths of a millimeter.`],
        sense: "That's infrared light, far beyond red. Between the two natural frequencies there's a wide gap where the crystal is clear.",
        // Let both swing freely in small steps and time a quarter of a swing.
        proof: () => { const time = (k: number, m: number) => { const about = Math.sqrt(m / k); return moving({ x: 1 }, (b) => [-(k / m) * b.x, 0], (b) => b.x <= 0, about / 2000).t; }; return (own * time(stiff, root * root)) / time(1, 1) / 1000; },
      });
    },
  },
  {
    id: "free-electrons", name: "Free electrons and an index below 1",
    spot: "Radio waves meet free electrons high in the air, or X-rays meet any kind of matter. No spring matters there, and n is a little below 1.",
    teach: [
      "Put a ball on smooth ice and pull it back and forth with a soft rubber band. While you're pulling to the right, the ball is still over on the left, where your pull has to stop it before it can come back. So it's always on the opposite side from where you're pulling. A free electron does the same thing with light.",
      "Its reply is therefore upside down compared with that of an electron in glass. It comes a quarter of a cycle early instead of late, so the crests of the sum come early too. That's what n below 1 means.",
      "How far below? Take the formula and leave out the spring by setting ω₀ = 0. What's left is 1 − n = N × 1,600 / ω². If you shake the electron twice as fast, it has half the time to get going and half the time to travel, so it swings only a quarter as far. That's why the effect falls as the square of the frequency.",
      "For X-rays, nearly every electron might as well be free, because they shake it so fast that the spring in the atom hardly matters. But then ω² is enormous, so n is below 1 by only a few millionths.",
    ],
    see: {
      demo: { plot: "lag" },
      guess: "A free electron has no natural frequency, so for it every push is far above resonance. Set the damping to 0.05 and look at the right end of the curve, at 2.5 times the natural frequency. How far does the motion run behind the push there?",
      saw: "By nearly 180°, or half a cycle, so the thing moves right when you push left. Far on the left of the graph it was 0°, in step with you. That's the difference between an electron in glass and a free one, and it's what turns late crests into early ones.",
    },
    plan: [
      "Leave out ω₀. For free electrons and for X-rays it doesn't count.",
      "Work with 1 − n = N × 1,600 / ω², where ω is 2π times the frequency.",
      "If only the frequency changes, use the square: twice the frequency gives a quarter of the effect.",
      "If only the number of electrons changes, the effect changes in proportion.",
    ],
    say: {
      ask: "Why do long radio waves come back down from high in the sky, while the short waves of a satellite go right through?",
      points: ["There are free electrons high up, and they make n smaller than 1", "The effect goes as one over the square of the frequency", "Short waves shake so fast that the electrons hardly move", "Long waves shake slowly, so n drops far below 1 and the wave bends back"],
      model: "High above us there are free electrons, and any radio wave shakes them. A long wave shakes slowly, so in each half cycle an electron has time to swing far, and it sends a strong reply. That bends the wave more and more until it comes back down. The waves of a satellite can shake a hundred times faster. Then the electrons hardly get moving before the push turns around, so they swing only a ten-thousandth as far, and the wave goes almost straight through.",
    },
    step: "Free electrons, high above us",
    before: { lesson: "resonance", what: "that a weight pushed much faster than its natural frequency moves against the push, and only a little" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const byCount = r.chance(0.3), start = r.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1, 1.2, 2, 3, 4]), f = r.pick([50, 60, 80, 100, 120, 150]), k = r.pick([2, 3, 4, 5, 0.5]);
        /** The free electrons that belong to this, in each cubic meter. More than 4 × 10¹² are never found up there. */
        const count = ((start / 1000) * (2 * Math.PI * f * 1e6) ** 2) / (PULL / 2);
        if (count > 4e12) return null;
        if (byCount) {
          const m = r.pick([2, 3, 5, 10, 0.5, 0.1]), what = m === 0.5 ? "only half as many" : m === 0.1 ? "only a tenth as many" : `${twice(m)} as many`;
          if (count * m > 4e12) return null;
          return sum(r, {
            question: `High in the air ${r.pick(m > 1 ? ["before sunrise", "at the end of the night", "early in the morning"] : ["at noon", "in the afternoon", "before sunset"])}, n is ${many(start, "thousandth")} below 1 for radio waves of ${f} MHz. Some hours later there are ${what} free electrons in each cubic meter. How far below 1 is n now for the same waves, in thousandths?`,
            value: start * m, unit: "thousandths",
            why: `Each free electron adds its own small wave, so 1 − n is proportional to how many there are: ${m} × ${start} = ${num(start * m)}.`,
            wrong: [
              [start * m * m, "The square belongs to the frequency. The number of electrons counts just once.", "square-forgotten", `${start} × ${m}² = ${num(start * m * m)}`],
              [start / m, m > 1 ? "More electrons have to make the effect larger." : "Fewer electrons have to make the effect smaller.", "upside-down", `${start} / ${m} = ${num(start / m)}`],
              [start, "The waves are the same, but the number of electrons replying to them has changed.", "part-only", `${start}, as before`],
            ],
            hint: "What happens to the reply when there are more electrons, or fewer?",
            solution: ["Every free electron in the way sends its own small wave, and they all add up.", `There are ${what} now.`, `So 1 − n is ${m} × ${start} = ${num(start * m)} thousandths.`],
            sense: m > 1 ? "During the day, the Sun's rays keep knocking more electrons loose up there." : "After dark, the electrons find their way back to atoms, so there are fewer of them. That's why distant radio stations sound different at night.",
            proof: () => { let all = 0; for (let i = 0; i < 100; i++) all += (start / 100) * m; return all; },
          });
        }
        return sum(r, {
          question: `High in the air, n is ${many(start, "thousandth")} below 1 for radio waves of ${f} MHz. How far below 1 is it for waves of ${num(f * k)} MHz, in thousandths?`,
          value: start / (k * k), unit: "thousandths",
          why: `For free electrons, 1 − n goes as one over the square of the frequency. The frequency is ${k < 1 ? "half" : `${k} times`} as large, so the effect is ${start} / ${num(k * k)} = ${num(start / (k * k))}.`,
          wrong: [
            [start / k, "You left out the square. A faster push gives the electron less time to speed up, and then less time to travel.", "square-forgotten", `${start} / ${k} = ${num(start / k)}`],
            [start * k * k, "A faster push moves the electrons less, so the effect has to get smaller when the frequency goes up.", "upside-down", `${start} × ${num(k * k)} = ${num(start * k * k)}`],
            [start, "The electrons are the same, but they reply more weakly to a faster push.", "part-only", `${start}, as before`],
          ],
          hint: "In 1 − n = N × 1,600 / ω², the frequency is on the bottom, and it's squared.",
          solution: ["A free electron has no spring, so only the frequency of the push counts. The formula is 1 − n = N × 1,600 / ω².", `The frequency is ${k < 1 ? "half" : `${k} times`} as large, and its square is ${k < 1 ? "a quarter" : `${num(k * k)} times`} as large.`, `So 1 − n is ${start} / ${num(k * k)} = ${num(start / (k * k))} thousandths.`],
          sense: k > 1 ? "The higher the frequency, the less a wave notices the electrons. That's why satellites use very high ones." : "The effect grows quickly as you go down in frequency. Long waves are bent so much that they come back to the ground.",
          // How far does a free thing swing when it is pushed to and fro? Move it in small steps for half a cycle and measure the way.
          proof: () => { const way = (q: number) => moving({}, (b) => [Math.cos(q * b.t), 0], (b) => b.t >= Math.PI / q - 1e-9, Math.PI / q / 2000).x; return (start * way(k)) / way(1); },
        });
      }
      if (level === 2) {
        if (r.chance(0.55)) {
          const a = r.pick([1, 2, 3, 5, 8]), p = r.pick([10, 11, 12]), N = a * 10 ** p, f = r.pick([20, 30, 50, 80, 100, 150, 200, 400]), w = 2 * Math.PI * f * 1e6, value = ((N * PULL) / 2 / (w * w)) * 1e6;
          if (value > 20000 || value < 5 || N > 4e12) return null;
          return sum(r, {
            question: `A layer high above the Earth has ${power(N)} free electrons in each cubic meter. How far below 1 is n there for radio waves of ${f} MHz, in millionths? (q²/(ε₀ m) = 3,200, and ω = 2π × the frequency.)`,
            value, unit: "millionths",
            why: `The top is ${power(N)} × 1,600 = ${power(N * 1600)}, and ω² is ${power(w * w, 4)}. Divide them and you get ${num(value)} millionths.`,
            wrong: [
              [value * 4 * Math.PI ** 2, "You used the frequency itself. The formula has ω in it, and that's 6.28 times as much.", "units", `${power(N * 1600)} / (${f} × 10⁶)²`],
              [2 * value, "You left out the 2 on the bottom.", "part-only", `${power(N)} × 3,200 / ω²`],
              [value / 10, "The method is right, but you lost a power of ten. Do the exponents on a line of their own.", "units", `${num(value / 10)} millionths`],
              [value / 1000, "Those are thousandths. The question asks for millionths.", "units", `${num(value / 1000)} thousandths`],
            ],
            hint: "Use 1 − n = N × 3,200 / (2 ω²). First find ω = 2π × the frequency in cycles per second (2π is 6.28), then square it.",
            solution: [
              "Free electrons have no natural frequency, so ω₀ is 0 and 1 − n = N × 3,200 / (2 ω²).",
              `The top is ${power(N)} × 1,600 = ${power(N * 1600)}.`,
              `ω = 2π × ${f} × 10⁶ = ${power(w, 4)}, and its square is ${power(w * w, 4)}.`,
              `${power(N * 1600)} / (${power(w * w, 4)}) = ${num(value / 1e6)}, or ${num(value)} millionths.`,
            ],
            sense: value > 2000 ? "That's a clear effect. At a few megahertz it would be so strong that the waves turn around." : "The wave hardly notices the electrons. But over hundreds of kilometers it still adds up to something you can measure.",
            // Shake one free electron in small steps, take its greatest velocity, and let the sheet answer with it.
            proof: () => { const push = 1e-6, b = moving({}, (q) => [push * Math.cos(w * q.t), 0], (q) => w * q.t >= Math.PI / 2 - 1e-9, Math.PI / 2 / w / 2000); return ((N * PULL * b.vx) / (2 * w * push)) * 1e6; },
          });
        }
        const [stuff, N] = r.pick([["water", 3.3e29], ["glass", 7.5e29], ["aluminum", 7.8e29], ["diamond", 1.06e30], ["plastic", 3.9e29], ["ice", 3.1e29], ["graphite", 6.8e29], ["beryllium", 4.9e29]] as const), l = r.pick([0.05, 0.07, 0.1, 0.12, 0.154, 0.2]), w = (2 * Math.PI * C) / (l * 1e-9), value = ((N * PULL) / 2 / (w * w)) * 1e6;
        return sum(r, {
          question: `X-rays with a wavelength of ${l} nm shake far faster than nearly all the electrons in ${stuff} would swing by themselves. So we can treat all ${power(N)} electrons in each cubic meter as free. How far below 1 is n, in millionths? (q²/(ε₀ m) = 3,200 and c = 3 × 10⁸ m/s.)`,
          value, unit: "millionths",
          why: `ω = 2π c / λ = ${power(w, 4)}, and 1 − n = ${power(N * 1600)} / (${power(w * w, 4)}) = ${num(value)} millionths.`,
          wrong: [
            [value * 4 * Math.PI ** 2, "You left out the 2π. The formula has ω in it, and ω counts radians.", "units", "c/λ instead of 2π c/λ"],
            [2 * value, "You left out the 2 on the bottom.", "part-only", `${power(N)} × 3,200 / ω²`],
            [value / 10, "The method is right, but you lost a power of ten. The square of 10¹⁹ is 10³⁸.", "units", `${num(value / 10)} millionths`],
            [value * 2 * Math.PI, "You squared c/λ, but not the 2π. All of ω gets squared.", "square-forgotten", "2π (c/λ)² instead of (2π c/λ)²"],
          ],
          hint: "ω = 2π c / λ. Then 1 − n = N × 3,200 / (2 ω²).",
          solution: ["Light far above the electrons' natural frequency gives the spring no time to matter, so we can leave out ω₀².", `ω = 2π × 3 × 10⁸ / (${l} × 10⁻⁹) = ${power(w, 4)}, and its square is ${power(w * w, 4)}.`, `The top is ${power(N)} × 1,600 = ${power(N * 1600)}.`, `1 − n = ${power(N * 1600)} / (${power(w * w, 4)}), which is ${num(value)} millionths.`],
          sense: "An index this close to 1 hardly bends X-rays at all, and that's why there are no ordinary lenses for them. The crests move a tiny bit faster than c, but no message does.",
          proof: () => { const push = 1, b = moving({}, (q) => [push * Math.cos(q.t), 0], (q) => q.t >= Math.PI / 2 - 1e-9, 0.001); return ((N * PULL * b.vx) / 2) * (l * 1e-9 / C / 2 / Math.PI) ** 2 * 1e6; },
        });
      }
      if (r.chance(0.5)) {
        const deep = r.pick([50, 100, 150, 200, 300]), a = r.pick([1, 2, 3, 4, 5, 6, 8]), N = a * 1e11, [who, f] = r.pick([["a navigation satellite", 1.5e9], ["a navigation satellite", 1.2e9], ["a weather satellite", 1.37e8], ["a small research satellite", 4.35e8], ["a satellite for telephones", 1.6e9], ["a space probe", 2.3e9]] as const), w = 2 * Math.PI * f, less = (N * PULL) / 2 / (w * w), l = C / f, value = (less * deep * 1000) / l;
        if (value < 0.3 || value > 900) return null;
        return sum(r, {
          question: `The signal of ${who}, at ${num(f / 1e6)} MHz, comes straight down through a layer ${deep} km thick with ${power(N)} free electrons in each cubic meter. By how many wavelengths do its crests come earlier than they would without the layer? (q²/(ε₀ m) = 3,200 and c = 3 × 10⁸ m/s.)`,
          value, unit: "wavelengths",
          why: `1 − n is ${fine(less * 1e6)} millionths. Over ${deep} km that makes ${fine(less * deep * 1000)} m, and with waves ${fine(l)} m long, that's ${num(value)} of them.`,
          wrong: [
            [(deep * 1000) / l, "That's how many waves fit into the whole layer. The electrons change only a tiny fraction of that, 1 − n.", "whole-not-extra", `${num(deep * 1000)} / ${fine(l)} = ${num((deep * 1000) / l)}`],
            [value * 4 * Math.PI ** 2, "You used the frequency instead of ω. That leaves out the 2π, which has to be squared too.", "units", "f² instead of (2π f)²"],
            [less * deep * 1000, "That's how many meters the crests are ahead. How many wavelengths is that?", "another-question", `${fine(less * 1e6)} millionths × ${num(deep * 1000)} m = ${fine(less * deep * 1000)} m`],
            [2 * value, "You left out the 2 on the bottom.", "part-only", "N × 3,200 / ω²"],
          ],
          hint: "Find 1 − n first. Multiplied by the thickness, it gives the distance the crests seem to save. How many wavelengths is that?",
          solution: [
            `ω = 2π × ${power(f)} = ${power(w, 4)}, and its square is ${power(w * w, 4)}.`,
            `1 − n = ${power(N)} × 1,600 / (${power(w * w, 4)}) = ${fine(less * 1e6)} millionths.`,
            `Over ${num(deep * 1000)} m the crests get ahead by ${fine(less * 1e6)} millionths of that, or ${fine(less * deep * 1000)} m.`,
            `The waves are 3 × 10⁸ / (${power(f)}) = ${fine(l)} m long, so that's ${num(value)} wavelengths.`,
          ],
          sense: "Navigation receivers have to correct for the electrons, or they'd be off by meters. Using two frequencies helps, because the lower one is affected more, and the difference tells you how many electrons there are.",
          proof: () => { let ahead = 0; for (let i = 0; i < 1000; i++) { const piece = deep, n = 1 - less; ahead += (piece / C - piece / (C / n)) * f; } return ahead; },
        });
      }
      const n1 = r.pick([0.2, 0.4, 0.5, 0.8, 1, 1.5, 2, 4]), f = r.pick([30, 40, 50, 60, 80, 100, 150]), w = 2 * Math.PI * f * 1e6, value = ((n1 / 1000) * w * w * 2) / PULL / 1e11;
      if (value < 0.3 || value > 25) return null;
      return sum(r, {
        question: `A rocket sends radio waves of ${f} MHz down through a layer of free electrons. From the way they bend, we find that n in the layer is ${num(1 - n1 / 1000, 5)}. How many free electrons are there in each cubic meter, in units of 10¹¹? (q²/(ε₀ m) = 3,200.)`,
        value, unit: "× 10¹¹",
        why: `1 − n = ${many(n1, "thousandth")} = N × 1,600 / ω². So N = ${num(n1 / 1000)} × ${power(w * w, 4)} / 1,600 = ${num(value)} × 10¹¹.`,
        wrong: [
          [value / 2, "You left out the 2 on the bottom of the formula.", "part-only", `${num(n1 / 1000)} × ω² / 3,200`],
          [value / (4 * Math.PI ** 2), "You used the frequency itself. ω is 6.28 times as much.", "units", `f = ${f} × 10⁶ instead of ω`],
          [(value * 1000) / n1, "You put in n, or 1, where the small difference 1 − n belongs. Empty space has no electrons.", "whole-not-extra", "ω² / 1,600"],
          [value * 10, "You lost a power of ten. Do the exponents on a line of their own.", "units", `${num(value * 10)}`],
        ],
        hint: "Solve 1 − n = N × 3,200 / (2 ω²) for N.",
        solution: [`1 − n is ${num(n1 / 1000)}.`, `ω = 2π × ${f} × 10⁶ = ${power(w, 4)}, and its square is ${power(w * w, 4)}.`, `From 1 − n = N × 1,600 / ω² we get N = (1 − n) × ω² / 1,600.`, `N = ${num(n1 / 1000)} × ${power(w * w, 4)} / 1,600 = ${power(value * 1e11)}${value >= 1 && value < 9.99 ? "" : `, which is ${num(value)} × 10¹¹`}.`],
        sense: "So we can count them without going up there. The air at the ground has more than ten million million times as many molecules.",
        proof: () => solve((q) => ((q * 1e11 * PULL) / 2) * -(1 / (w * w)) + n1 / 1000, 0, 1e5),
      });
    },
  },
  {
    id: "news", name: "Crests, spots and messages", concept: true,
    spot: "Something seems to go faster than light, like a crest, a spot of light or a shadow. You're asked what it is, and whether it can carry news.",
    teach: [
      "At a football game, the crowd makes a wave. People stand up and sit down one after another, and a hump runs around the stadium, though nobody runs at all. If everyone had a clock and stood up at an agreed time, the hump could go around in a thousandth of a second. It would beat any runner, and still nobody would have left their seat.",
      "A crest is that kind of hump. It's the place where the sum of the waves happens to be highest right now. With n = 0.996 it moves a little faster than light, and that breaks no law, because nothing is passed along from place to place.",
      "Now try to send news with it. A steady wave has looked the same for hours, so its crests tell you nothing new. To say something, you have to change the wave by switching it on, making it stronger or stopping it. That change starts at the lamp and is carried by the single waves, and each of those travels at c.",
      "Even the very first bit of light obeys this. It meets electrons that are still at rest and haven't had time to reply, so it goes through anything at exactly c, whatever n is.",
    ],
    see: {
      demo: { plot: "wavegroup" },
      guess: "Ripples run at 2 m/s inside a lump that moves at 1 m/s. Pick one ripple and watch it while you move the time from 0 to 10 s. It's faster than the lump, so what happens when it gets to the front?",
      saw: "It fades away at the front of the lump, while new ripples grow at the back. The ripples run faster than the lump, but they never get out ahead of it. If anything here can carry a message, it's the lump, and that moves at its own slower speed.",
    },
    plan: [
      "Say what's moving: an object, a message, or only a pattern.",
      "Ask whether anything is passed along from place to place, or whether each place gets its light or its turn from somewhere else.",
      "For a message, look for the change in the wave. It started at the source and travels at c at most.",
      "Patterns can go as fast as they like.",
    ],
    say: {
      ask: "If crests can go faster than light, why can't anybody use them to get a message to Mars sooner?",
      points: ["In a steady wave, each crest is like the last one, so it tells you nothing new", "A message needs a change in the wave", "The change is carried by waves that all travel at c", "So it never arrives before light would"],
      model: "In a steady wave, all the crests look alike. Somebody on Mars who watches them go by learns only that the wave is on, and they knew that already. If I want to say something new, I have to change the wave, for example by switching it off. That change starts at my transmitter and is carried by fields that travel at the speed of light. The crests may slide forward inside the wave, but ahead of the change they still show the old steady wave. So the news comes at c, and never sooner.",
    },
    step: "Crests faster than light",
    before: { lesson: "time-and-distance", what: "how long light needs to cover the distances around us, on Earth and in space" },
    make: fromCases({
      1: [
        (r) => {
          const [spot, what] = r.pick([["A strong laser on Earth is pointed at the Moon. You turn your wrist, and the red spot sweeps across the Moon", "the spot"], ["A lighthouse turns, and its beam sweeps across a bank of clouds far out at sea", "the bright spot on the clouds"], ["A bird flies past a lamp, and its huge shadow runs across a distant hillside", "the shadow"], ["The light bulbs around a shop sign go on one after another, controlled by a very fast clock", "the bright place in the sign"], ["In a stadium, everyone stands up at an agreed moment, one person after another", "the hump that runs around"]] as const);
          return {
            question: `${spot}. Could ${what} move faster than light if the distances were large enough?`,
            right: ["Yes, because nothing travels along with it from place to place", "Each place has its own turn, set from somewhere else. Nothing is passed from one place to the next."],
            wrong: [["No, because nothing at all can move faster than light", "The rule is about objects and messages. This is neither.", "nothing-beats-light"], ["Yes, and that means you could send a message along with it", "The people at one place can't put anything into it for the people at the next, because it doesn't pass from one to the other.", "crest-is-a-thing"]],
            solution: ["Ask what's really moving. Here each place has its own turn, and nothing goes from one to the next.", `So ${what} is a pattern and not an object.`, "The limit c is for objects, energy and messages. A pattern can go faster."],
            sense: "Two people in the path of a pattern like this both see it. But the first can't use it to tell the second anything.",
            because: "You could plan it all and set it up long in advance. Then it's clear that no place needs to know anything about the others.",
          };
        },
        (r) => {
          const [wave, stuff, n] = r.pick([["X-rays", "glass", "4 millionths less than 1"], ["FM radio waves", "the layer of free electrons high in the air", "0.996"], ["X-rays", "water", "2 millionths less than 1"], ["radio waves of 50 MHz", "the thin gas of electrons above us", "0.984"], ["X-rays", "aluminum", "8 millionths less than 1"]] as const);
          return {
            question: `For ${wave} in ${stuff}, n is ${n}. What does that tell you about the crests of a steady wave?`,
            right: ["They move a little faster than c, and that breaks no law", "The crests move at c/n, and n is below 1. A crest is only the place where the sum is highest."],
            wrong: [["They move a little slower than c, as in every material", "That's true when n is above 1. Here n is below 1, so c/n is more than c.", "wrong-side"], ["This n can't be right, because nothing is faster than light", "It has been measured. No object and no message moves with the crests, so no law is broken.", "nothing-beats-light"]],
            solution: ["The crests move at c/n.", `Here n is ${n}. Dividing by a number just below 1 makes the speed a little more than c.`, "A crest is a place in a pattern. No energy and no message has to move along with it."],
            sense: "The electrons are shaken faster than they would swing by themselves, so their reply comes early, and the crests of the sum come early too.",
            because: "Each single wave in there travels at exactly c. Adding them shifts the peak of the sum forward a bit, and that happens again in every layer.",
          };
        },
      ],
      2: [
        (r) => {
          const [d, stuff, n] = r.pick([[3, "glass", 1.5], [6, "glass", 1.5], [9, "water", 1.33], [12, "water", 1.33], [30, "clear plastic", 1.5], [15, "ice", 1.31], [18, "glass fiber", 1.46]] as const);
          return {
            question: `A lamp is switched on, and its light has to go through ${d} m of ${stuff} with an index of ${n}. When can the very first trace of it arrive at the other end? (Light covers 0.3 m in one ns.)`,
            right: [`After ${num(d / 0.3)} ns, as in empty space`, `At the first moment the electrons are still at rest and have no reply to add. So the first trace travels at c: ${d} / 0.3 = ${num(d / 0.3)}.`],
            wrong: [[`After ${num((n * d) / 0.3)} ns, because light is ${n} times slower in there`, "That would be right for the crests of a steady wave. The index only applies once the electrons have settled into their swing.", "stops-and-goes", [`${n} × ${d} / 0.3 = ${num((n * d) / 0.3)}`]], [`After ${num(((n - 1) * d) / 0.3)} ns, the delay in the material`, "That's how far a steady wave falls behind one in empty space. The light also has to cover the distance.", "another-question", [`(${n} − 1) × ${d} / 0.3 = ${num(((n - 1) * d) / 0.3)}`]]],
            solution: ["The lamp's own wave travels at c through everything, because nothing holds it back.", "The electrons have mass, so they need time to get moving. At the first moment they add nothing.", `So the first trace needs ${d} / 0.3 = ${num(d / 0.3)} ns. It's very faint, and the full light follows later.`],
            sense: "No matter how large n is, the first news of the light travels at c.",
            because: "We found the formula for n from a swing that goes on and on. Something that has only just begun isn't that kind of swing, so n says nothing about it.",
          };
        },
        (r) => {
          const [who, plan] = r.pick([["An engineer", "to send news with the crests of a steady wave of X-rays going through a long glass rod, because they move faster than c"], ["A student", "to send word to a friend with the crests of a steady radio wave, through a layer where n is 0.9"], ["An inventor", "to beat the fastest cable by using the fast crests of X-rays in glass"]] as const), bit = r.pick(["\"buy\" or \"sell\"", "yes or no", "the result of a game", "the winning number of a lottery"]);
          return {
            question: `${who} wants ${plan}. The news to send is ${bit}. Why doesn't it work?`,
            right: ["The crests of a steady wave are all the same", "The other side sees crest after crest, exactly as before. To say something, the sender has to change the wave. Only a change is news, and it's carried by waves that travel at c."],
            wrong: [["The crests don't really move faster than c", "They do, wherever n is below 1. But they carry nothing.", "nothing-beats-light"], ["The crests are too close together to count", "Better instruments could take care of that. But even the best one would find nothing new in the crests.", "crest-is-a-thing"]],
            solution: ["Ask what the other side learns. They already expected the next crest of a steady wave, so it tells them nothing.", "So something has to change: the wave gets switched off, say, or made stronger.", "This change starts at the sender. It's carried by the single waves, and each of those travels at c.", "The crests ahead of the change still belong to the old steady wave."],
            sense: "Only the moment when something changes carries news, and that never outruns light.",
            because: "Imagine that the sender falls asleep before choosing what to say. The crests already on their way go on exactly the same, so they can't have known the choice.",
          };
        },
      ],
      3: [
        (r) => {
          const [near, far, km, times] = r.pick([["the left edge of the Moon", "its right edge", 3500, [0.005, 0.01]], ["one side of the rings of Saturn", "the other side", 270000, [0.3, 0.45]], ["one edge of the planet Jupiter", "the other edge", 140000, [0.2, 0.25]], ["one side of a cloud of dust in space", "the other side", 900000, [1, 2]]] as const), t = r.pick<number>(times), speed = km / t;
          return {
            question: `A laser spot sweeps from ${near} to ${far}, ${num(km)} km away, in ${num(t)} s. That's ${num(speed)} km/s, more than light's 300,000 km/s. Somebody at the first place sees the spot and wants to warn somebody at the second. What's the quickest way?`,
            right: [`A flash of light, which needs ${num(km / 3e5)} s`, "The spot comes from the laser, and nobody along the way can put a message into it. The fastest messenger is light itself."],
            wrong: [["To mark the spot as it goes by, so that it takes the warning along", "There's nothing to mark. The light that hits the next place left the laser separately and was never here.", "crest-is-a-thing"], ["There's no way, because the spot itself can't be that fast", "The spot can be that fast. It's only a row of places that light up one after another.", "nothing-beats-light"]],
            solution: ["The light that makes the spot comes straight from the laser to each place, at c.", "Nothing goes from the first place to the second along with the spot.", `A message between them has to travel by itself, and light is the fastest: ${num(km)} / 300,000 = ${num(km / 3e5)} s.`],
            sense: `The spot gets there first, after ${num(t)} s. But it brings nothing from the first place.`,
            because: "Cover the first place with a cloth. The spot still appears at the second place at the same moment and just as bright, so nothing in it came from the first.",
          };
        },
        (r) => {
          const [wave, stuff, early] = r.pick([["a steady radio wave", "a cloud of free electrons", "a few cycles"], ["a steady beam of X-rays", "a long block of glass", "many cycles"], ["a steady microwave", "a tube of thin hot gas with free electrons", "a tenth of a cycle"]] as const);
          return {
            question: `Behind ${stuff}, the crests of ${wave} come ${early} earlier than they would without it. At noon the sender switches the wave off for good. When does the end of the wave show up there, compared with empty space?`,
            right: ["No earlier, because the end is a change and travels at c", "A change is carried by waves that travel at c. Only the crests of the steady wave come early."],
            wrong: [[`Earlier by ${early}, like all the crests`, "The crests come early because the electrons are replying to a steady wave. They can't reply to the end of it before the end gets there, and it travels at c.", "crest-is-a-thing"], ["Never, because the electrons go on swinging by themselves", "They do keep swinging for a little while, but their waves soon die away. The end is only a bit blurred.", "part-only"]],
            solution: ["Early crests come from adding, when the electrons reply to a wave that has been there for a long time.", "Switching off is something new. The electrons only find out when the end of the lamp's own wave reaches them, and that travels at c.", "So the end can't show up any sooner than it would in empty space, and after that the electrons' swinging dies away."],
            sense: "If the end came early, you could switch off a lamp and somebody would know before light could tell them.",
            because: "Until the end arrives at c, every electron has felt exactly what it would have felt if the wave had gone on. So nothing can be different before then.",
          };
        },
        (r) => {
          const n = r.pick([0.98, 0.99, 0.995, 0.996, 0.998, 0.9]), speed = 300000 / n;
          return {
            question: `In a layer of free electrons, n is ${n} for a certain radio wave. A friend works out 300,000 / ${n} = ${num(Math.round(speed))} km/s and says: "So the energy of the wave travels faster than light." What's right?`,
            right: ["The crests move at this speed, but the energy and any message don't", "c/n is the speed of the crests of a steady wave. Whatever is really carried travels at c or slower."],
            wrong: [["The friend is right, because the wave is where its crests are", "The crests only show where the sum is highest. In a short piece of the wave, new ones form at the back and vanish at the front.", "crest-is-a-thing"], [`The speed must be 300,000 × ${n} = ${num(Math.round(300000 * n))} km/s, because n always makes light slower`, "The crests move at c/n. When n is below 1, that makes them faster, not slower.", "wrong-side"]],
            solution: [`The crests of the steady wave really do move at c/n = ${num(Math.round(speed))} km/s.`, "But a crest is a place in a pattern, and nothing has to move along with it.", "You can see it if you send a short piece of the wave. The crests run through it from back to front and vanish there, while the piece itself is slower than light."],
            sense: "You can watch this in a graph of a lump of ripples, where the ripples can be twice as fast as the lump.",
            because: "If energy arrived before light could, that would already be a message, because it would tell you that somebody had switched something on.",
          };
        },
      ],
    }),
  },
  {
    id: "equal-shares", name: "Equal layers take equal fractions",
    spot: "Light fades on its way through dark glass, water, a filter or a metal. You want to know how much is left after so many layers, or how thick it has to be.",
    teach: [
      "Fold a sheet of paper in half, and again, and again. Each fold halves what's there now, not what was there at the start. After three folds the sheet is an eighth of its size, and however often you fold, it never gets to nothing.",
      "Light in dark glass does the same thing. A layer can't know how bright the light was when it entered the glass, so it takes a fraction of whatever arrives. If one millimeter lets 80 percent through, two let through 0.8 × 0.8 = 64 percent, and three let through 51 percent. That's what the e in the formula means: the same factor for every equal step.",
      "The field and the light fade at different rates, because the light goes as the square of the field. If a layer leaves 0.9 of the field, it leaves 0.81 of the light.",
      "How fast the light fades is set by n₂, the second part of the index. The light falls by a factor of e^(−4π n₂) in each wavelength λ, measured in air. For clear glass n₂ is nearly zero. For a metal it's a few whole units, so the light is gone within a small fraction of a wave.",
    ],
    see: {
      demo: { plot: "skin" },
      guess: "This is a slow wave fading in copper. At 50 Hz the field falls to 0.37 within about 9.3 mm. Guess how much is left after twice that depth: nothing, 0.14 or 0.18?",
      saw: "About 0.14, which is 0.37 × 0.37. After a third step, just beyond the end of the graph, it would be 0.05. Each equal step leaves the same fraction of what arrived, so the curve gets closer and closer to zero and never touches it.",
    },
    plan: [
      "Find the factor for one layer. That's the fraction that gets through, not the fraction that's taken away.",
      "Multiply it by itself, once for each layer.",
      "Check whether you're asked about the field or the light. The light goes as the square of the field.",
      "To go back from many layers to one, take the root.",
      "Check that some light is left, but less than went in.",
    ],
    say: {
      ask: "One layer of dark glass takes half of the light. Why don't two layers take all of it?",
      points: ["The second layer gets only the half that's left", "It takes half of that, a quarter of the whole", "So a quarter still comes out", "Equal layers take equal fractions, not equal amounts"],
      model: "The first layer takes half of the light, so only half arrives at the second one. The second layer is made of the same glass, so it also takes half of what it gets, and half of a half is a quarter. So a quarter of the light still comes out. A layer takes a fixed fraction, not a fixed amount. That's why there's always a little left, however many layers I add.",
    },
    step: "The same share in every layer",
    before: { lesson: "algebra", what: "powers and roots, and the number e" },
    make: (r, level): Made | null => {
      const [thing, layer, unit] = r.pick([["dark glass", "millimeter", "mm"], ["colored plastic", "millimeter", "mm"], ["muddy water", "centimeter", "cm"], ["the murky water of a harbor", "meter", "m"], ["green glass", "centimeter", "cm"], ["tinted window film", "layer", "layers"], ["smoky air", "meter", "m"], ["ink in water", "millimeter", "mm"]] as const);
      /** "0.7 × 0.7 × 0.7", so that nobody has to wonder how often the factor is taken. */
      const times = (p: number, m: number) => Array.from({ length: m }, () => num(p)).join(" × ");
      const thick = (m: number) => (unit === "layers" ? `${m} layers` : `${m} ${unit}`);
      if (level === 1) {
        const p = r.pick([0.5, 0.6, 0.7, 0.8, 0.9, 0.4, 0.3, 0.2]), m = r.pick([2, 3, 4, 5]), taken = r.chance(0.35), value = 100 * p ** m;
        if (value < 0.5) return null;
        return sum(r, {
          question: `Each ${layer} of ${thing} ${taken ? `takes away ${num(100 * (1 - p))} percent of the light that reaches it` : `lets through ${num(100 * p)} percent of the light that reaches it`}. What percent of the light is left after ${thick(m)}?`,
          value, unit: "%",
          why: `Each ${layer} leaves ${num(p)} of what it gets, and there are ${m} of them: ${times(p, m)} = ${num(value / 100)}.`,
          wrong: [
            [tidy(100 - m * 100 * (1 - p)), `You took away ${num(100 * (1 - p))} percent of the original light each time. But the second ${layer} gets less light, so it takes away less.`, "equal-amounts", `100 − ${m} × ${num(100 * (1 - p))} = ${num(tidy(100 - m * 100 * (1 - p)))}`],
            [100 * (1 - p ** m), "That's what has been taken away. The question asks for what's left.", "another-question", `100 − ${num(value)} = ${num(100 - value)}`],
            [(100 * p) / m, "The layers don't split the light among themselves. Each one lets through a fraction of what arrives.", "equal-amounts", `${num(100 * p)} / ${m} = ${num((100 * p) / m)}`],
            ...(taken ? [[100 * (1 - p) ** m, "You multiplied the fractions that are taken away. What goes on to the next layer is what's left.", "another-question", `${times(1 - p, m)} = ${num((1 - p) ** m)}`] as Wrong] : []),
            [100 * p, `That's after the first ${layer}. There are ${m} of them.`, "part-only", `${num(100 * p)} percent`],
          ],
          hint: `Follow the light from ${layer} to ${layer}. What fraction of the arriving light goes on each time?`,
          solution: [
            taken ? `If ${num(100 * (1 - p))} percent is taken away, ${num(100 * p)} percent goes on. That's a factor of ${num(p)}.` : `Each ${layer} leaves ${num(p)} of what it gets.`,
            `After ${thick(2)} it's ${num(p)} × ${num(p)} = ${num(p * p)}${m > 2 ? `, after ${thick(3)} ${num(p * p)} × ${num(p)} = ${num(p ** 3)}` : ""}${m > 3 ? ", and so on" : ""}.`,
            m > 3 ? `After ${thick(m)} it's ${times(p, m)} = ${num(p ** m)}, or ${num(value)} percent.` : `That's ${num(value)} percent.`,
          ],
          sense: "There's always something left, because each layer takes only a fraction of what it gets.",
          // Send 200,000 bits of light through and let each layer keep its share of those that come.
          proof: () => { let left = 200000; for (let i = 0; i < m; i++) left -= left * (1 - p); return left / 2000; },
        });
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const p = r.pick([0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.85, 0.9]), m = r.pick([2, 3, 4, 5]), whole = round(100 * p ** m), value = 100 * Math.pow(whole / 100, 1 / m);
          if (whole < 1) return null;
          return sum(r, {
            question: `${capital(thing)}, ${thick(m)}${unit === "layers" ? "" : " thick"}, lets ${num(whole)} percent of the light through. What percent does a single ${layer} let through?`,
            value, unit: "%",
            why: `${m} equal factors make ${num(whole / 100)}. The ${m === 2 ? "square root" : `${m}th root`.replace("3th", "third")} of that is ${num(value / 100)}.`,
            wrong: [
              [100 - (100 - whole) / m, `You split the loss evenly. But the first ${layer} gets the most light, so it also takes away the most.`, "equal-amounts", `100 − ${num(100 - whole)} / ${m} = ${num(100 - (100 - whole) / m)}`],
              [whole / m, "One layer alone has to let through more than all of them together.", "equal-amounts", `${num(whole)} / ${m} = ${num(whole / m)}`],
              [100 - value, "That's what one layer takes away.", "another-question", `100 − ${num(value)} = ${num(100 - value)}`],
              ...(m > 2 ? [[100 * Math.sqrt(whole / 100), `That would be right for 2 layers. Here there are ${m} equal factors.`, "part-only", `√${num(whole / 100)} = ${num(Math.sqrt(whole / 100))}`] as Wrong] : []),
            ],
            hint: `${m} equal factors make ${num(whole / 100)}. How big is each one?`,
            solution: [`Say one ${layer} leaves the fraction p. Then ${m} of them leave ${Array.from({ length: m }, () => "p").join(" × ")}, or p to the power ${m}.`, `So p to the power ${m} is ${num(whole / 100)}.`, `Take the root: p = ${num(value / 100)}, or ${num(value)} percent.`, `Check: ${times(value / 100, m)} = ${num(whole / 100)}.`],
            sense: "One layer lets through more than several do, but less than everything.",
            proof: () => 100 * solve((q) => { let left = 1; for (let i = 0; i < m; i++) left *= q; return left - whole / 100; }, 0, 1),
          });
        }
        if (kind === 1) {
          const half = r.pick([2, 3, 5, 10, 20]), goal = r.pick([25, 12.5, 10, 5, 1, 0.1]), value = (half * Math.log(100 / goal)) / Math.LN2, u = unit === "layers" ? "mm" : unit, piece = unit === "layers" ? "a block of dark plastic" : thing;
          return sum(r, {
            question: `In ${piece}, half of the light is left after ${half} ${u}. After how many ${u} is only ${goal} percent left?`,
            value, unit: u,
            why: `The light has to be halved ${num(Math.log2(100 / goal))} times, and each halving takes ${half} ${u}.`,
            wrong: [
              [(half * (100 - goal)) / 50, `You let every ${half} ${u} take 50 percent of the original light. Then nothing would be left after ${2 * half} ${u}.`, "equal-amounts", `${half} × ${num(100 - goal)} / 50 = ${num((half * (100 - goal)) / 50)}`],
              [(half * 50) / goal, "You divided the percentages. But the light gets halved again and again, so it takes much less thickness than that.", "equal-amounts", `${half} × 50 / ${goal} = ${num((half * 50) / goal)}`],
              [Math.log2(100 / goal), `That's how many times it gets halved. Each time takes ${half} ${u}.`, "another-question", `${num(Math.log2(100 / goal))} halvings`],
            ],
            hint: `How many times do you have to halve 100 to get to ${goal}?`,
            solution: [`After ${half} ${u} it's 50 percent, after ${2 * half} ${u} 25, after ${3 * half} ${u} 12.5, and so on.`, `To get from 100 to ${goal} you need a factor of ${num(100 / goal)}, which is 2 to the power ${num(Math.log2(100 / goal))}.`, `So it takes ${num(Math.log2(100 / goal))} × ${half} = ${num(value)} ${u}.`],
            sense: "The last bit of light is hard to get rid of. That's why shielding has to be thick to be safe.",
            proof: () => { let left = 100, at = 0; const step = half / 2000, keep = Math.pow(0.5, 1 / 2000); while (left > goal) { left *= keep; at += step; } return at; },
          });
        }
        const f = r.pick([0.95, 0.9, 0.8, 0.7, 0.6]), m = r.pick([1, 2, 3, 4]), value = 100 * f ** (2 * m);
        return sum(r, {
          question: `Each ${layer} of ${thing} leaves ${num(f)} of the electric field of the light that reaches it. What percent of the light's energy is left after ${m === 1 ? (unit === "layers" ? "one layer" : `one ${layer}`) : thick(m)}?`,
          value, unit: "%",
          why: `The light goes as the square of the field, so each ${layer} leaves ${num(f)}² = ${num(f * f)} of it.${m > 1 ? ` After ${thick(m)} that's ${num(value / 100)}.` : ""}`,
          wrong: [
            [100 * f ** m, "That's the fraction of the field that's left. The light goes as its square.", "square-forgotten", `${num(f)}${m > 1 ? ` × ${times(f, m - 1)} = ${num(f ** m)}` : ""}`],
            [tidy(100 - 2 * m * 100 * (1 - f)), "You kept taking away the same amount. But each time, only a fraction of what's still there gets taken.", "equal-amounts", `100 − ${2 * m} × ${num(100 * (1 - f))} = ${num(tidy(100 - 2 * m * 100 * (1 - f)))}`],
            [100 - value, "That's what has been taken away.", "another-question", `100 − ${num(value)} = ${num(100 - value)}`],
          ],
          hint: "How does the energy of light depend on its field? Once you have that, go from layer to layer.",
          solution: ["The energy goes as the square of the field.", `So one ${layer} leaves ${num(f)} × ${num(f)} = ${num(f * f)} of the light.`, m === 1 ? `That's ${num(value)} percent.` : `${m} of them leave ${times(f * f, m)} = ${num(value / 100)}, or ${num(value)} percent.`],
          sense: "The light fades twice as fast as the field, and the light is what your eye sees.",
          proof: () => { let field = 1; for (let i = 0; i < m; i++) field *= f; let was = 0, is = 0; for (let t = 0; t < 360; t += 5) { was += Math.cos(t * D) ** 2; is += (field * Math.cos(t * D)) ** 2; } return (100 * is) / was; },
        });
      }
      if (r.chance(0.5)) {
        /** The second part of the index as it is measured, for each wavelength in nm. */
        const [stuff, table, unit2, scale, words] = r.pick([
          ["silver", [[500, 3.1], [550, 3.6], [600, 4], [650, 4.4]], "nm", 1e9, "a sheet"], ["gold", [[500, 1.9], [550, 2.5], [600, 3.1], [650, 3.6]], "nm", 1e9, "a leaf"],
          ["aluminum", [[500, 6.1], [550, 6.7], [600, 7.3], [650, 7.8]], "nm", 1e9, "a sheet"], ["copper", [[500, 2.5], [550, 2.6], [600, 3.1], [650, 3.6]], "nm", 1e9, "a sheet"],
          ["the glass of dark sunglasses", [[500, 0.00004], [550, 0.00004], [600, 0.00005], [650, 0.00005]], "mm", 1e3, "a lens"], ["gray glass", [[500, 0.00001], [550, 0.00001], [600, 0.00001], [650, 0.00001]], "mm", 1e3, "a filter"],
          ["silicon", [[500, 0.07], [550, 0.04], [600, 0.026], [650, 0.016]], "nm", 1e9, "a plate"], ["a black stone", [[500, 0.01], [550, 0.01], [600, 0.01], [650, 0.01]], "nm", 1e9, "a slice"],
        ] as const), [l, second] = r.pick<readonly [number, number]>(table), value = ((l * 1e-9) / (4 * Math.PI * second)) * scale;
        return sum(r, {
          question: `The second part of the index of ${stuff}, n₂, is about ${second} for light of ${l} nm. The light fades as e^(−4π n₂ z/λ), where z is the depth. How deep in ${words} of it is the light down to 37 percent, which is 1/e, in ${unit2}?`,
          value, unit: unit2,
          why: `The power has to be −1, so 4π n₂ z = λ and z = ${l} nm / (12.57 × ${num(second)}) = ${num(value)} ${unit2}.`,
          wrong: [
            [2 * value, "That's where the field is down to 37 percent. The light goes as its square and fades twice as fast.", "square-forgotten", `λ / (2π n₂) = ${num(2 * value)} ${unit2}`],
            [value * 4 * Math.PI, "You left out the 4π. The wave's arrow turns 2π in each wavelength, and squaring the field makes that 4π.", "part-only", `λ / n₂ = ${num(value * 4 * Math.PI)} ${unit2}`],
            [l * 1e-9 * 4 * Math.PI * second * scale, "A larger n₂ has to make the light fade sooner, so it belongs on the bottom.", "upside-down", `4π × ${num(second)} × ${l} nm`],
          ],
          hint: "e^(−1) is 0.37. At what depth is 4π n₂ z/λ equal to 1?",
          solution: ["1/e means that the power of e is −1.", "So 4π n₂ z/λ = 1.", `z = λ / (4π n₂) = ${l} nm / (12.57 × ${num(second)}) = ${num(value)} ${unit2}.`],
          sense: second > 1 ? "That's a small fraction of a wavelength, only some dozens of atoms deep. Even a film that thin already makes a mirror." : second > 0.001 ? "That's much thinner than a hair. So a thick piece looks black or shiny, but a thin enough slice lets some light through." : "A few millimeters of it make bright sunlight comfortable.",
          proof: () => { let field = 1, z = 0; const step = (value / scale) / 20000, turn = (2 * Math.PI * second) / (l * 1e-9); while (field * field > Math.exp(-1)) { field -= field * turn * step; z += step; } return z * scale; },
        });
      }
      const [a, pa, b, pb] = r.pick([["red", 0.9, "green", 0.6], ["red", 0.8, "blue", 0.4], ["blue", 0.95, "red", 0.7], ["green", 0.9, "red", 0.6], ["yellow", 0.9, "blue", 0.5], ["blue", 0.98, "red", 0.8], ["green", 0.8, "violet", 0.4]] as const), m = r.pick([2, 3, 4, 5, 6]), start = r.pick([1, 1, 2]), value = (pa / pb) ** m / start;
      if (value < 1.3) return null;
      return sum(r, {
        question: `Each ${layer} of ${thing} lets through ${num(100 * pa)} percent of ${a} light and ${num(100 * pb)} percent of ${b} light. ${start === 1 ? `Equal amounts of both go in.` : `${capital(b)} goes in twice as bright as ${a}.`} After ${thick(m)}, how many times as bright is ${a} as ${b}?`,
        value, unit: "times", show: (v) => (num(v) === "1" ? "Just as bright" : `${neat(v)} times`),
        why: `In each ${layer}, ${a} gains a factor of ${num(pa)} / ${num(pb)} = ${fine(pa / pb)} on ${b}. After ${m} of them that's ${num((pa / pb) ** m)}${start === 1 ? "" : `, and then half of that because ${b} started twice as bright`}.`,
        wrong: [
          [pa / pb / start, `That's after one ${layer}. The ratio grows by this factor in each of the ${m}.`, "part-only", `${num(pa)} / ${num(pb)}${start === 1 ? "" : " / 2"} = ${num(pa / pb / start)}`],
          [(m * pa) / pb / start, `You multiplied the ratio by ${m}. But each ${layer} multiplies it by the same factor once more.`, "equal-amounts", `${m} × ${fine(pa / pb)}${start === 1 ? "" : " / 2"} = ${num((m * pa) / pb / start)}`],
          [pa ** m, `That's the fraction of the ${a} light that's left. The question compares it with ${b}.`, "another-question", `${times(pa, m)} = ${num(pa ** m)}`],
          ...(start === 1 ? [] : [[(pa / pb) ** m, `You left out that ${b} started twice as bright.`, "part-only", `${num((pa / pb) ** m)}`] as Wrong]),
        ],
        hint: `By what factor does ${a} get ahead of ${b} in one ${layer}?`,
        solution: [`After ${thick(m)}, ${num(pa ** m)} of the ${a} light is left, and ${num(pb ** m)} of the ${b} light.`, `The ratio of those two is ${num((pa / pb) ** m)}. You get the same from ${fine(pa / pb)} to the power ${m}.`, start === 1 ? "Both started equally bright, so that's the answer." : `${capital(b)} started twice as bright, so we take half of that: ${num(value)}.`],
        sense: "A small difference in each layer becomes a deep color after many. That's why a thin piece of colored glass looks pale, while a thick piece of the same glass is dark and strongly colored.",
        proof: () => { let x = 1, y = start as number; for (let i = 0; i < m; i++) { x -= x * (1 - pa); y -= y * (1 - pb); } return x / y; },
      });
    },
  },
  {
    id: "light-energy", name: "Energy, field and work",
    spot: "A problem has both watts per square meter and volts per meter in it, or it asks how much energy a beam gives to the electrons.",
    teach: [
      "The energy that crosses a square meter every second is S = ε₀ c × the average of E². The number in front, 0.00265, isn't a guess. It comes from bookkeeping, because whatever the electrons take in has to be missing from the beam. Only this number makes the two equal, whatever the material is.",
      "Because of the square, the field changes less than you might think. Go from a full Moon to full sunlight, and the energy is about 400,000 times as large, but the field only about 630 times.",
      "The same square tells you what a reply costs. Add a small field A to a large field E, and the energy becomes E² + 2EA + A². The last piece is tiny, so it's the middle one that counts, and it depends on the timing. If A is half a cycle late and 1 percent of E, the light loses 2 percent of its energy. If it's a quarter late, nothing is lost on average, and the light is only delayed.",
      "It all fits with work, which is force times velocity when we count it per second. When the push and the velocity are in step, the electron takes in energy all the time. When they're a quarter of a cycle apart, it gives back in one quarter what it took in the one before.",
    ],
    see: {
      demo: { plot: "acpower" },
      guess: "Read the first curve as the push of the light and the second as the velocity of the electron. The third is the two multiplied, which is the power the electron takes in. Guess its average when the two are in step, and when they're 90° apart. Then set 0° and 90°.",
      saw: "In step, the power never goes below zero, and its average is half of its largest value. At 90° it's below zero as long as it's above, so the average is 0. That's clear glass, where the electrons borrow energy and give all of it back.",
    },
    plan: [
      "Decide which way you're going. From field to energy you square, and from energy to field you take the root.",
      "S = 0.00265 × the average of E². If the field is given as the root of its average square, that's just 0.00265 × E².",
      "If you're only asked for a factor, leave the numbers out: k times the field is k² times the energy.",
      "For a small added field, the fraction of the energy that changes is 2 A/E. If it's half a cycle late, that's a loss.",
    ],
    say: {
      ask: "The electrons in clear glass shake with the light all the time. Why doesn't that cost the light any energy?",
      points: ["Work per second is force times velocity", "In clear glass, the velocity is a quarter of a cycle away from the push", "So the electrons take in energy for a quarter of a cycle and give it back in the next", "On average, nothing is taken"],
      model: "The light does work on an electron when it pushes in the direction the electron is moving. In clear glass, the push and the velocity are a quarter of a cycle apart. So for a quarter of a cycle they agree and the electron takes in energy, and in the next quarter they're against each other and it gives the energy back. On average nothing stays in the glass. Only near the electrons' natural frequency do the two get into step, and then the glass takes energy out of the light.",
    },
    step: "Do the accounts balance?",
    before: { lesson: "interference", what: "that the energy of a wave goes as the average square of its field" },
    make: (r, level): Made | null => {
      const SOURCES = [["Light from the full Moon brings", [0.002, 0.003]], ["The light of a reading lamp brings", [2, 3, 4, 5]], ["Bright sunlight brings", [800, 900, 1000]], ["Sunlight on Mars brings", [500, 590]], ["Sunlight at the Earth, above the air, brings", [1360]], ["Daylight under a cloudy sky brings", [100, 150, 200]], ["The beam of a laser pointer brings", [300, 500, 1200]], ["The radio waves near a phone mast bring", [0.01, 0.05, 0.1, 0.5]], ["The radio waves from a distant station bring", [1e-6, 4e-6, 1e-5]], ["A laser for cutting steel brings", [1e10, 4e10]], ["The light of a candle, seen from across a table, brings", [0.01, 0.02]], ["The light of a small spotlight on a stage brings", [100, 200]]] as const;
      const [who, list] = r.pick(SOURCES), S = r.pick(list as readonly number[]), E = Math.sqrt(S / 0.00265);
      if (level === 1) {
        if (r.chance(0.5)) return sum(r, {
          question: `${who} ${num(S)} joules to each square meter every second. How large is the field, as the root of its average square, in V/m? (S = ε₀ c × the average of E², and ε₀ c = 0.00265.)`,
          value: E, unit: "V/m",
          why: `The average of E² is ${num(S)} / 0.00265 = ${num(S / 0.00265)}, and the root of that is ${num(E)} V/m.`,
          wrong: [
            [S / 0.00265, "That's the average of the square. Now take the root of it.", "square-forgotten", `${num(S)} / 0.00265 = ${num(S / 0.00265)}`],
            [Math.sqrt(S * 0.00265), "To get E², you have to divide by the number in front.", "upside-down", `√(${num(S)} × 0.00265) = ${num(Math.sqrt(S * 0.00265))}`],
            [E / 2, "You halved it. To undo a square, you take the root of the whole number.", "square-forgotten", `${num(E)} / 2 = ${num(E / 2)}`],
          ],
          hint: "Divide S by 0.00265. What you get is still a square.",
          solution: [`S = 0.00265 × the average of E². So the average of E² is ${num(S)} / 0.00265 = ${num(S / 0.00265)}.`, `The root is ${num(E)} V/m.`],
          sense: "Next to the fields that hold electrons in their atoms, some hundred billion volts per meter, this is tiny.",
          proof: () => solve((e) => { let all = 0; for (let t = 0; t < 360; t += 10) all += (Math.SQRT2 * e * Math.cos(t * D)) ** 2; return (0.00265 * all) / 36 - S; }, 0, 1e7),
        });
        const e = r.pick([1, 2, 5, 10, 20, 30, 50, 60, 100, 200, 300, 500, 600, 800]), what = r.pick(["the light of a lamp", "a radio wave", "a laser beam", "the light of a projector", "a radar wave", "a beam of microwaves"]), value = 0.00265 * e * e;
        return sum(r, {
          question: `The field of ${what} is ${e} V/m, as the root of its average square. How much energy does it bring to each square meter every second, in joules? (ε₀ c = 0.00265.)`,
          value, unit: "J",
          why: `S = 0.00265 × ${e}² = 0.00265 × ${num(e * e)} = ${num(value)}.`,
          wrong: [
            [0.00265 * e, "The energy goes as the square of the field.", "square-forgotten", `0.00265 × ${e} = ${num(0.00265 * e)}`],
            [(e * e) / 0.00265, "The number belongs in front, so you multiply by it.", "upside-down", `${num(e * e)} / 0.00265 = ${num((e * e) / 0.00265)}`],
            [0.00265 * 2 * e, `The square of ${e} is ${e} × ${e}, not 2 × ${e}.`, "square-forgotten", `0.00265 × 2 × ${e} = ${num(0.0053 * e)}`],
          ],
          hint: "S = ε₀ c × the average of E². Square the field first.",
          solution: [`The square of the field is ${e} × ${e} = ${num(e * e)}.`, `Multiplied by 0.00265, that's ${num(value)} joules on each square meter every second.`],
          sense: value < 1 ? "Bright sunlight brings 1,000, so this is very weak." : value > 1500 ? "Bright sunlight brings 1,000, so this is stronger than the Sun at noon." : value < 500 ? "Bright sunlight brings 1,000, so this is still quite a bit weaker." : "Bright sunlight brings 1,000, so this is about as strong.",
          proof: () => { let all = 0; for (let t = 0; t < 360; t += 10) all += (Math.SQRT2 * e * Math.cos(t * D)) ** 2; return (0.00265 * all) / 36; },
        });
      }
      if (level === 2) {
        if (r.chance(0.5)) {
          const k = r.pick([2, 3, 4, 5, 10]), byField = r.chance(0.5), [act, much, fields] = r.pick([["A lens focuses the light of a lamp", "a spot", [10, 20, 30, 50, 80]], ["A mirror focuses sunlight", "a patch", [400, 500, 600]], ["A dish focuses a radio wave", "a spot", [0.02, 0.05, 0.1, 0.2]], ["A laser beam is narrowed by two lenses", "a beam", [100, 200, 300, 400]], ["A telescope gathers the light of a planet", "a thin beam", [0.005, 0.008, 0.01]]] as const), e = r.pick<number>(fields);
          const value = byField ? e * k : k * k;
          return sum(r, {
            question: `${act} into ${much} that's ${k} times narrower in both directions. ${byField ? `The field was ${e} V/m before. How large is it now, in V/m?` : "How many times as much energy falls on each square meter now?"} No light is lost.`,
            value, unit: byField ? "V/m" : "times",
            why: byField ? `The same energy falls on ${k} × ${k} = ${k * k} times less area, so S is ${k * k} times as large. The field goes as the root of that, so it's ${k} times as large: ${num(value)} V/m.` : `Being ${k} times narrower in both directions means ${k * k} times less area for the same energy.`,
            wrong: byField ? [
              [e * k * k, `That's the factor for the energy. The field goes as its root.`, "square-forgotten", `${e} × ${k * k} = ${num(e * k * k)}`],
              [e * Math.sqrt(k), `The area is ${k * k} times smaller, not ${k} times, because the beam gets narrower in both directions.`, "part-only", `${e} × √${k} = ${num(e * Math.sqrt(k))}`],
              [e, "No energy is lost, but it now falls on a smaller area. So the light is stronger there.", "part-only", `${e} V/m, as before`],
            ] : [
              [k, "It gets narrower in both directions, so the factor counts twice.", "part-only", `${k} times narrower, ${k} times stronger`],
              [k ** 4, `The area is ${k * k} times smaller, and the energy on each square meter grows by that same factor. It doesn't need another square.`, "square-forgotten", `${k * k}² = ${num(k ** 4)}`],
              [2 * k, `Both directions count, but you multiply them: ${k} × ${k}.`, "square-forgotten", `${k} + ${k} = ${2 * k}`],
            ],
            hint: byField ? "How many times smaller is the area? The energy grows by that factor. So what does the field do?" : "The same energy falls on a smaller area. How many times smaller is it?",
            solution: [`The spot is ${k} times narrower one way and ${k} times narrower the other way, so its area is ${k * k} times smaller.`, `The same energy falls on it, so each square meter gets ${k * k} times as much.`, byField ? `The energy goes as the square of the field. So the field is √${k * k} = ${k} times as large: ${e} × ${k} = ${num(value)} V/m.` : `So S is ${k * k} times as large. (The field is only ${k} times as large.)`],
            sense: "A magnifying glass that burns paper works like this. The energy grows quickly, and the field more slowly.",
            proof: () => { const area = 7.3, before = 0.00265 * e * e * area, S2 = before / ((area / k) / k); return byField ? Math.sqrt(S2 / 0.00265) : S2 / (0.00265 * e * e); },
          });
        }
        const [lamp, P] = r.pick([["A bulb", 5], ["A bulb", 8], ["A bright lamp", 20], ["A street lamp", 40], ["A small transmitter", 100], ["A radio transmitter", 1000], ["A radio transmitter", 5000], ["A camping lamp", 3]] as const), d = r.pick(P >= 100 ? [100, 200, 500, 1000, 2000] : [1, 2, 3, 5, 10]), s = P / (4 * Math.PI * d * d), value = Math.sqrt(s / 0.00265);
        return sum(r, {
          question: `${lamp} sends out ${num(P)} watts, evenly in all directions. How large is the field ${num(d)} m away, as the root of its average square, in V/m? (ε₀ c = 0.00265.)`,
          value, unit: "V/m",
          why: `Each square meter gets ${num(P)} / (12.57 × ${num(d)}²) = ${fine(s)} watts. Then E = √(${fine(s)} / 0.00265) = ${num(value)} V/m.`,
          wrong: [
            [Math.sqrt(P / 0.00265), "You put all the watts on one square meter. But they're spread over a whole sphere.", "part-only", `√(${num(P)} / 0.00265) = ${num(Math.sqrt(P / 0.00265))}`],
            [s / 0.00265, "That's the average of the square. Now take the root of it.", "square-forgotten", `${fine(s)} / 0.00265 = ${fine(s / 0.00265)}`],
            [Math.sqrt(P / (4 * Math.PI * d) / 0.00265), "The area of the sphere goes as the square of the distance.", "square-forgotten", `${num(P)} / (12.57 × ${num(d)}) instead of ${num(P)} / (12.57 × ${num(d)}²)`],
            [value / d, `You divided by the distance once too often. The energy falls as its square, which you'd already used, and the field falls only as 1/r.`, "square-forgotten", `${num(value)} / ${num(d)} = ${num(value / d)}`],
          ],
          hint: "First find the watts on each square meter by dividing by the area of the sphere, 4π r². Then go from the energy to the field.",
          solution: [`The energy spreads over a sphere with an area of 4π r² = 12.57 × ${num(d)}² = ${fine(4 * Math.PI * d * d)} m².`, `Each square meter gets ${num(P)} / ${fine(4 * Math.PI * d * d).includes("×") ? `(${fine(4 * Math.PI * d * d)})` : fine(4 * Math.PI * d * d)} = ${fine(s)} watts.`, `The average of E² is ${fine(s)} / 0.00265 = ${fine(s / 0.00265)}.`, `The root is ${num(value)} V/m.`],
          sense: "Twice as far away, the energy is a quarter and the field a half. That's the 1/r law for the wave from a charge.",
          proof: () => solve((q) => 0.00265 * q * q * 4 * Math.PI * d * d - P, 0, 1e4),
        });
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const share = r.pick([0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1, 1.5, 2]), late = r.pick([180, 180, 180, 90, 120, 150]), exact = 100 * (1 - ((1 + (share / 100) * Math.cos(late * D)) ** 2 + ((share / 100) * Math.sin(late * D)) ** 2)), about = -2 * share * Math.cos(late * D), [stuff] = r.pick([["a thin layer of dye"], ["a thin film of colored plastic"], ["a thin sheet of dark glass"], ["a short tube of gas"]] as const);
        if (late === 90) return null;
        return sum(r, {
          question: `Light goes through ${stuff}. The electrons in it reply with a wave that's ${share} percent as high as the light and comes ${late}° later. What percent of its energy does the light lose?`,
          value: about, unit: "%",
          why: `${late === 180 ? "Half a cycle late means directly against the light" : `Only the part directly against the light counts, ${share} × ${num(-Math.cos(late * D))} = ${num(-share * Math.cos(late * D))} percent`}. The energy goes as the square, so the loss is twice that: ${num(about)} percent.`,
          wrong: [
            [about / 2, "That's how much lower the wave gets. The energy goes as the square, so it loses twice that percentage.", "square-forgotten", `${num(about / 2)} percent less height`],
            [(share * share) / 100, "That's the energy of the small wave alone. What counts is the middle piece, 2 E A.", "part-only", `${share}² in ten-thousandths`],
            ...(late === 180 ? [] : [[2 * share, "Only part of the small wave points against the light. For all of it to do that, it would have to be 180° late.", "part-only", `2 × ${share} = ${num(2 * share)}`] as Wrong]),
            [100 - about, "That's how much of the energy is left.", "another-question", `100 − ${num(about)} = ${num(100 - about)}`],
          ],
          hint: "Behind the material, the field is E minus a little. What does that do to E²?",
          solution: [
            late === 180 ? "Half a cycle late means that the reply pushes down where the light pushes up. So the height is E − A." : `The arrow of the reply is turned back by ${late}°. The part of it along the light is ${share} × cos ${late}° = ${num(share * Math.cos(late * D))} percent.`,
            `So the wave gets ${num(about / 2)} percent lower.`,
            late === 180 ? "The energy goes as the square: (E − A)² = E² − 2 E A + A², and A² is so small that we can leave it out." : "The energy goes as the square, so if the wave gets lower by a small percentage, its energy drops by twice that percentage.",
            `The loss is 2 × ${num(about / 2)} = ${num(about)} percent.`,
          ],
          sense: "The energy isn't gone. The electrons have taken it in, and it warms the material.",
          proof: () => exact + (share * share) / 100,
        });
      }
      if (kind === 1) {
        const v = r.pick([0.2, 0.3, 0.5, 0.8, 1, 1.5, 2, 3, 5]), F = r.pick([2, 3, 4, 5, 8, 10, 20]), late = r.pick([0, 30, 45, 60, 75]), value = 0.5 * F * v * Math.cos(late * D);
        return sum(r, {
          question: `In a material, the light pushes each electron with a force that swings up to ${F} units. The electron's velocity swings up to ${num(v)} units, ${late === 0 ? "exactly in step with the push" : `${late}° out of step with the push`}. How much energy does it take in per second, on average, in units of force times velocity?`,
          value,
          why: `Power is force times velocity. The average over a cycle is half of ${F} × ${num(v)}${late === 0 ? "" : `, times cos ${late}° = ${num(Math.cos(late * D))}`}: ${num(value)}.`,
          wrong: [
            [F * v * Math.cos(late * D), "That would be right if both stayed at their largest value. But they swing, and the average of the product is half of that.", "part-only", `${F} × ${num(v)}${late === 0 ? "" : ` × ${num(Math.cos(late * D))}`} = ${num(F * v * Math.cos(late * D))}`],
            ...(late === 0 ? [[0.25 * F * v, "You only take the average once, over the product, and not for each of the two.", "part-only", `½ × ${F} × ½ × ${num(v)} = ${num(0.25 * F * v)}`] as Wrong]
              : [[0.5 * F * v, "That's for push and velocity in step. Here they're out of step, so for part of the time the electron gives energy back.", "part-only", `½ × ${F} × ${num(v)} = ${num(0.5 * F * v)}`] as Wrong, [0.5 * F * v * Math.sin(late * D), "The sine belongs to the part that's borrowed and given back in every cycle. What the electron keeps goes with the cosine.", "another-question", `½ × ${F} × ${num(v)} × sin ${late}°`] as Wrong]),
          ],
          hint: "The average of cos² over a cycle is one half. How much of the velocity is in step with the push?",
          solution: [
            "At each moment the power is force times velocity.",
            late === 0 ? "Both reach their largest value together, so the product is never below zero." : `Split the velocity in two. The part in step with the push is ${num(v)} × cos ${late}° = ${num(v * Math.cos(late * D))}. The part a quarter of a cycle away takes in nothing on average.`,
            `The average of the product is half of its largest value: ½ × ${F} × ${num(v * Math.cos(late * D))} = ${num(value)}.`,
          ],
          sense: late === 0 ? "This is what happens right at the electrons' natural frequency, where the light is absorbed." : "At 90° the electron would take in nothing, and the material would be clear.",
          proof: () => { let all = 0; for (let t = 0; t < 3600; t++) all += F * Math.cos((t * D) / 10) * v * Math.cos((t / 10 - late) * D); return all / 3600; },
        });
      }
      const k = r.pick([2, 3, 4, 5, 10]), one = r.pick([10, 20, 30, 50, 100, 200]), step = r.chance(0.5), S1 = 0.00265 * one * one, value = step ? k * k * S1 : k * S1;
      return sum(r, {
        question: `${{ 2: "Two", 3: "Three", 4: "Four", 5: "Five", 10: "Ten" }[k]} equal lasers shine on the same spot. Each one alone gives a field of ${one} V/m there, as the root of its average square. ${step ? "They're all locked together, so their waves arrive in step." : "They're not locked together, so the timing between their waves changes all the time."} How much energy falls on each square meter every second, on average, in joules? (ε₀ c = 0.00265.)`,
        value, unit: "J",
        why: step ? `In step, the fields add up to ${k} × ${one} = ${num(k * one)} V/m, and 0.00265 × ${num(k * one)}² = ${num(value)}.` : `Without a fixed timing, only the energies add: ${k} × 0.00265 × ${one}² = ${num(value)}.`,
        wrong: [
          step ? [k * S1, "That's right for lasers that aren't locked together. In step, the fields add first, and then you square.", "square-forgotten", `${k} × ${num(S1)} = ${num(k * S1)}`] : [k * k * S1, "For that, the waves would have to arrive in step all the time. Here the timing keeps changing, and on average the energies add.", "square-forgotten", `0.00265 × ${num(k * one)}² = ${num(k * k * S1)}`],
          [S1, `That's one laser alone. There are ${k} of them.`, "part-only", `0.00265 × ${one}² = ${num(S1)}`],
          [0.00265 * k * one, "The energy goes as the square of the field.", "square-forgotten", `0.00265 × ${num(k * one)} = ${num(0.00265 * k * one)}`],
        ],
        hint: step ? "Add the fields first. Then square." : "The timing changes all the time. So what adds up on average, the fields or the energies?",
        solution: [`One laser brings 0.00265 × ${one}² = ${num(S1)} joules to each square meter every second.`, step ? `In step the fields add: ${k} times the field.` : "When the timing changes all the time, the waves help each other as often as they cancel. So on average the energies add.", step ? `The energy goes as the square, so it's ${k * k} times as much: ${num(value)}.` : `So it's ${twice(k)} as much: ${num(value)}.`],
        sense: step ? "No energy is created. If the waves are in step on this spot, they're out of step next to it, and less arrives there." : "That's what you'd expect from ordinary lamps.",
        proof: () => { let all = 0, count = 0; const turns = step ? [0] : Array.from({ length: 24 }, (_, i) => i * 15); for (const a of turns) for (let t = 0; t < 360; t += 5) { let f = 0; for (let i = 0; i < k; i++) f += Math.SQRT2 * one * Math.cos((t + a * i) * D); all += f * f; count++; } return (0.00265 * all) / count; },
      });
    },
  },
];

export const coach: LessonCoach = {
  lesson: "refractive-index", mistakes, ideas,
  questions: {
    // What really happens to light inside glass?
    "15zkdp9": {
      idea: "late-sum", level: 1, options: [{ mistake: "stops-and-goes", work: ["from atom to atom, with a stop at each one"] }, null, { mistake: "light-changes", work: ["slower, so it must have lost something"] }],
      solution: ["The light shakes the electrons in the glass, and shaken electrons send out waves of their own.", "All these waves, the original one and the new ones, travel at c.", "The new ones are a quarter of a cycle late. When you add them to the original, the crests of the sum come a little later.", "Layer after layer adds a little more delay, and that looks as if the light were going slower."],
      sense: "Behind the glass, no more late waves are added. So the light is back at full speed immediately, with its color unchanged.",
    },
    // A layer of gas, 50,000 nm thick, with n = 1.0004.
    p9ah9z: {
      idea: "delay", level: 2,
      typed: [
        { value: 0.25, why: "That's the angle in radians. The question asks for degrees.", mistake: "units", work: ["6.28 × 20 / 500 = 0.25"] },
        { value: 20, why: "That's the extra distance in nanometers. What fraction of a wavelength is it?", mistake: "another-question", work: ["0.0004 × 50,000 = 20 nm"] },
        { value: 36014.4, why: "You used n itself. Light would need time for the 50,000 nm even without the gas, and that doesn't count as being late.", mistake: "whole-not-extra", work: ["1.0004 × 50,000 / 500 = 100.04 waves", "100.04 × 360° = 36,014.4°"] },
        { value: 0.04, why: "That's the fraction of a wavelength. Each whole wavelength is 360 degrees.", mistake: "another-question", work: ["20 / 500 = 0.04"] },
      ],
      solution: ["The layer acts like an extra distance of (n − 1) d in empty space: 0.0004 × 50,000 = 20 nm.", "One wavelength is 500 nm, so that's 20 / 500 = 0.04 of a wavelength.", "A whole wavelength is 360°, so the light is 0.04 × 360° = 14.4° late."],
      sense: "The layer is thinner than a hair and the gas is invisible, but together they already turn the arrow by an angle you can see.",
    },
    // Air is pumped into a tank until it is 5 times as dense.
    "1b5bqql": {
      idea: "electron-count", level: 1,
      typed: [
        { value: 0.06, why: "With more electrons in the way, the effect has to get larger, not smaller.", mistake: "upside-down", work: ["0.3 / 5 = 0.06 thousandths"] },
        { value: 4001.5, why: "You multiplied n itself. The 1 in it is empty space, and that doesn't get any denser.", mistake: "whole-not-extra", work: ["5 × 1.0003 = 5.0015", "5.0015 − 1 = 4.0015"] },
        { value: 0.3, why: "The molecules are the same, but now there are 5 times as many of them in the light's way.", mistake: "part-only", work: ["0.3 thousandths, as before"] },
        { value: 7.5, why: "The number of electrons counts only once here, without a square.", mistake: "square-forgotten", work: ["0.3 × 5² = 7.5"] },
      ],
      solution: ["n − 1 is what the electrons add, and it's proportional to N, how many there are in each cubic meter.", "5 times as dense means 5 times as many electrons.", "5 × 0.0003 = 0.0015, which is 1.5 thousandths."],
      sense: "Even then n is only 1.0015. For glass, n − 1 is 500 thousandths, over 300 times as much.",
    },
    // Which color bends more in a glass prism?
    dgsp1i: {
      idea: "own-rhythm", level: 1, options: [null, { mistake: "prism-or-grating", work: ["Red has the longest waves, so it turns the most."] }, { mistake: "not-choosy", work: ["All light goes at c."] }],
      solution: ["The electrons in glass have their natural frequency in the ultraviolet, higher than for any visible light.", "Blue has a higher frequency than red, so it's closer to that natural frequency and makes the electrons swing farther.", "A stronger reply means more delay, a larger n and more bending. For an ordinary glass, n is 1.522 for blue and 1.514 for red."],
      sense: "With a grating, it's red that turns the most. So you can tell from a rainbow whether glass or fine lines made it.",
    },
    // X-ray crests and a message.
    ju2pzq: {
      idea: "news", level: 1, options: [{ mistake: "crest-is-a-thing", work: ["The crests get there first, so let them carry the news."] }, { mistake: "nothing-beats-light", work: ["Nothing is faster than light, so the crests can't be either."] }, null],
      solution: ["For X-rays, n in glass is a little below 1, so the crests really do move a little faster than c.", "But a crest is only the place where the sum is highest right now. In a steady wave all the crests are alike, so they tell you nothing new.", "To send news, you have to change the wave. The change starts at the sender, and it's carried by fields that all travel at c."],
      sense: "It's like the spot of a flashlight sweeping across the clouds. It can go as fast as you like, but it takes nothing along.",
    },
    // Radio waves of 200 MHz in place of 100 MHz.
    "10yd1ld": {
      idea: "free-electrons", level: 1,
      typed: [
        { value: 2, why: "You left out the square. A push that's twice as fast gives the electron half the time to speed up and then half the time to travel.", mistake: "square-forgotten", work: ["4 / 2 = 2"] },
        { value: 16, why: "A faster push moves the electrons less, so the effect has to get smaller.", mistake: "upside-down", work: ["4 × 2² = 16"] },
        { value: 8, why: "ω² is on the bottom of the fraction. Doubling the frequency makes the effect smaller, and by the square.", mistake: "upside-down", work: ["4 × 2 = 8"] },
        { value: 4, why: "The electrons are the same, but they reply more weakly to a faster push.", mistake: "part-only", work: ["4, as before"] },
      ],
      solution: ["A free electron has no spring, so ω₀ is 0, and 1 − n = N q² / (2 ε₀ m ω²).", "The frequency is 2 times as large, so ω² is 4 times as large, and it's on the bottom of the fraction.", "4 thousandths / 4 = 1 thousandth."],
      sense: "The higher the frequency, the less a wave notices the electrons. That's why satellites use high frequencies.",
    },
    // Dark glass, 1 mm lets half of the light through.
    "1ogjv51": {
      idea: "equal-shares", level: 1,
      typed: [
        { value: 16.7, why: "You divided the 50 percent among 3 layers. But each layer halves whatever it gets.", mistake: "equal-amounts", work: ["50 / 3 = 16.7"] },
        { value: 87.5, why: "That's what has been taken away. The question asks for what gets through.", mistake: "another-question", work: ["100 − 12.5 = 87.5"] },
        { value: 25, why: "That's after 2 mm. One more millimeter halves it again.", mistake: "part-only", work: ["½ × ½ = ¼"] },
        { value: 50, why: "That's after the first millimeter. There are two more, and each of them halves the light again.", mistake: "part-only", work: ["½ of the light"] },
      ],
      solution: ["The first millimeter lets half of the light through.", "The second one gets only that half and halves it, so a quarter is left.", "The third one halves the quarter, so 1/8 is left, which is 12.5 percent."],
      sense: "If each millimeter took half of the original light, nothing would be left after 2 mm. But two dark glasses in a row aren't perfectly black.",
    },
    // White light through a gas with a yellow resonance.
    znt9f6: {
      idea: "own-rhythm", level: 1, options: [{ mistake: "answer-adds", work: ["The gas replies most strongly to yellow, so yellow is what you see."] }, null, { mistake: "not-choosy", work: ["A gas in the way makes everything a bit dimmer."] }],
      solution: ["White light contains every color. Most of them are far from the gas's natural frequency and get through with hardly any loss.", "Yellow light hits the natural frequency. The electrons swing strongly, and their reply comes half a cycle late, directly against the light.", "So this one color gets weaker, and the electrons take in its energy. The prism shows a rainbow with a thin dark line in the yellow."],
      sense: "If the gas is hot enough to glow, you see the same line shining brightly, because it gives out light at the frequency where it absorbs it.",
    },
    // The field of bright sunlight.
    m9nv1q: {
      idea: "light-energy", level: 1,
      typed: [
        { value: 377000, why: "That's the average of the square of the field. Now take the root of it.", mistake: "square-forgotten", work: ["1,000 / 0.00265 = 377,000"] },
        { value: 1.63, why: "To get E², you have to divide by the number in front, not multiply.", mistake: "upside-down", work: ["√(1,000 × 0.00265) = 1.63"] },
        { value: 868, why: "That's the largest value in each swing, √2 times as much. The question asks for the root of the average square.", mistake: "another-question", work: ["614 × 1.414 = 868"] },
      ],
      solution: ["S = ε₀ c × the average of E², so the average of E² is 1,000 / 0.00265, about 377,000.", "The root of 377,000 is about 614 V/m.", "That's the typical field, the root of the average square."],
      sense: "You'd get about the same field from a 6 volt battery with its two ends 1 cm apart. The fields that hold electrons in atoms are nearly a billion times stronger.",
    },
    // Behind a wall it is dark. What is the lamp's field doing there?
    mv9qgx: {
      idea: "late-sum", level: 2, options: [null, { mistake: "field-is-stopped", work: ["Nothing is there, so nothing came through."] }, { mistake: "field-is-stopped", work: ["The wall is in the way, so the field has to go around it."] }],
      solution: ["The field of a charge goes on through everything, and nothing can end it.", "In the wall it shakes the electrons, and they send out waves of their own.", "Behind the wall, those waves are exactly opposite to the lamp's. Both are there, and they add up to zero."],
      sense: "It's the same adding as in glass. In glass the reply is weak and a quarter of a cycle late, and here it's strong and exactly opposite.",
    },
  },
};
