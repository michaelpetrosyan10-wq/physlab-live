/** What a teacher knows about the lesson on the refractive index. See README.md in the folder above. */
import type { Random } from "../random";
import { fromCases, moving, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { capital, many, num, raised, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "stops-and-goes", habit: "picture", name: "Light bumps from atom to atom",
    thinking: "Glass is full of atoms, and something that has to push through a crowd gets on more slowly. So light seems to run from atom to atom, to be caught for a moment each time and then sent on. It is a picture that many books use.",
    why: [
      "Look at what comes out of a crowd of bumps: fog. In fog the light really is thrown from drop to drop, and it comes out in all directions, so you see no lamp any more. Through a clean window you can read a street sign. The light has kept its direction exactly.",
      "And it would come out at all kinds of times, since no two parts of the light would have the same luck. But a wave leaves glass in step with itself, crest after crest.",
    ],
    fix: "Leave the lamp's wave alone. It goes on at c. Ask what the shaken electrons add to it.",
    always: "Nothing is caught and held. The sum of the waves comes late.",
  },
  {
    id: "light-changes", habit: "names", name: "Thought that the light itself had changed",
    thinking: "Inside glass light seems slower, and something that has become slower has usually lost something: energy, strength or its color. So it seems that light must come out a little changed or tired, or needs time to get going again.",
    why: [
      "Look through a thick aquarium at a red fish. The red is the same red, whether the light comes through 10 cm of water or through 1 m. The rhythm of the light has not changed, because the electrons shake in just that rhythm.",
      "Behind the glass the light is at full speed at once. If it had been slowed like a ball that rolls through sand, it would stay slow. But each single wave was at full speed all the time.",
    ],
    fix: "Keep the frequency fixed. Inside only the distance from crest to crest gets shorter.",
    always: "The rhythm stays. Only the spacing of the crests changes.",
  },
  {
    id: "field-is-stopped", habit: "cause", name: "Thought that matter stops a field",
    thinking: "Behind a wall it is dark, so the wall seems to have stopped the light, as it would stop a ball. You see that something was there in front and nothing is there behind.",
    why: [
      "No wall can stop the field of a charge. The field goes on through everything. What a wall can do is to add a field of its own, made by its shaken electrons. If the two are opposite, their sum is nothing.",
      "Headphones that cancel noise work in the same way. The noise of the airplane still reaches your ear. A second sound is added that is just the opposite, and you hear silence.",
    ],
    fix: "For darkness ask: which two fields cancel here? Neither of them is gone.",
    always: "Dark means a sum of zero, and not a field that was stopped.",
  },
  {
    id: "whole-not-extra", habit: "change", name: "Took n where n − 1 belongs",
    thinking: "The index is the number that is given for the material, so you put it into the calculation as it stands. The word delay sounds like the whole time in the glass.",
    why: [
      "Test it with nothing at all. For empty space n is 1. If the delay were n d/c, even empty space would hold light back, compared with itself. With n − 1 the delay is zero, as it must be.",
      "Think of a train that takes 30 minutes in place of 20. It is 10 minutes late, not 30. And if you pump twice as much air into a tank, the 1 in 1.0003 does not double. It belongs to empty space. Only the 0.0003 is the work of the air.",
    ],
    fix: "Split n into two parts: the 1 is empty space, and n − 1 is what the electrons do.",
    always: "Delay, density and electrons go with n − 1, never with n.",
  },
  {
    id: "upside-down", habit: "sums", name: "Turned it over",
    thinking: "You used the right numbers and multiplied where you should divide, or the other way around. In a short formula it is easy to mix up what stands above and what stands below the line.",
    why: [
      "An extreme case shows it. Make one of the numbers huge. A very thick plate must hold light back more, a much denser gas must have a larger effect, and very long waves must fit fewer times into a plate. If your formula says the opposite, it stands on its head.",
      "The units tell as well. Meters divided by meters per second gives seconds. Multiplied, they give something that is no time at all.",
    ],
    fix: "Before you calculate, say it in words: more of this gives more or less of that.",
    always: "Make one number huge and see which way the answer goes.",
  },
  {
    id: "square-forgotten", habit: "scaling", name: "Lost or misplaced a square",
    thinking: "Twice as much of one thing, twice as much of the other. That holds so often that a square or a root between the two is easy to pass over. And once you have met such a square, it is just as easy to put one where none belongs.",
    why: [
      "The energy of light goes with the square of its field. Two equal waves in step make twice the field, and four times the energy. If energy went evenly with the field, a wave turned upside down would have energy below zero.",
      "For the electrons it is ω² that counts. A push that shakes twice as fast gives a free electron a quarter of the swing, for it has half the time to speed up, and then half the time to travel.",
    ],
    fix: "Look for the little 2 before you scale. Double one thing and work the answer out again from the start.",
    always: "Field or energy? Between them stands a square.",
  },
  {
    id: "equal-amounts", habit: "scaling", name: "Took away equal amounts",
    thinking: "Each layer is the same, so each should take away the same amount. If the first one takes half, the second seems to take the other half, and nothing should be left.",
    why: [
      "Hold one pair of sunglasses in front of a lamp, and then a second pair behind the first. It gets darker, but it does not go dark. The second pair receives less light, so it also takes away less.",
      "If equal amounts went, three layers that take 40 percent each would let through less than nothing.",
    ],
    fix: "Ask what part of the arriving light a layer lets through, and multiply these parts.",
    always: "Equal layers take equal shares. Multiply, do not subtract.",
  },
  {
    id: "prism-or-grating", habit: "names", name: "Mixed up prism and grating",
    thinking: "Red has the longer waves, so it should be turned more. In the last lesson that was right: a grating sends red farther out than blue. A prism makes a rainbow as well, and it looks much the same.",
    why: [
      "The two work in different ways. A grating adds waves from many lines, and there the length of the wave sets the angle. A prism turns light because the electrons answer late, and there the rhythm counts.",
      "Look at a sunlit prism or at the edge of a fish tank. The blue end of the colors is always the one that is bent farthest from the old direction. Blue is closer to the rhythm of the electrons in the ultraviolet, so it shakes them harder.",
    ],
    fix: "For glass and water ask: which color is closer to the electrons' own rhythm? That one is delayed and bent more.",
    always: "Grating: long waves farther. Prism: fast shaking farther.",
  },
  {
    id: "part-only", habit: "part", name: "Counted only a part",
    thinking: "You took one thing into account that really counts, and it already gave an answer. The second one stands beside it in the text and is easy to pass over.",
    why: [
      "A garage with 100 bicycles and one with 100 cars hold equally many vehicles, but not equally many wheels. With gases it is the same. Equal tanks hold equally many molecules, but a molecule of carbon dioxide brings 22 electrons and one of hydrogen only 2.",
      "What counts for the light is the sum over everything that answers: how many electrons there are, and how strongly each one answers.",
    ],
    fix: "List what the result depends on before you calculate, and tick each item off at the end.",
    always: "How many, and how strongly does each one answer? Count both.",
  },
  {
    id: "crest-is-a-thing", habit: "picture", name: "Took a crest for a thing that travels",
    thinking: "You can follow a crest with your finger, as you follow a car. So it seems to be something that goes from here to there and could carry a letter with it.",
    why: [
      "Sweep a flashlight over the clouds. With a turn of your wrist the bright spot runs over them, and on a cloud far enough away it would run faster than light. But nothing moves from cloud to cloud. Each cloud gets its own light, straight from you.",
      "In a steady wave one crest is like the next. Someone who watches them pass learns only that the wave is still on. To tell something new you must change the wave, and the change travels at c at the most.",
    ],
    fix: "Ask whether something is handed on from place to place, or whether each place gets its own share from elsewhere.",
    always: "News is a change in the wave, not a crest.",
  },
  {
    id: "nothing-beats-light", habit: "limits", name: "Nothing at all may be faster than light",
    thinking: "Relativity says that nothing goes faster than light. That sounds as if it held for everything that moves in any sense, so a result above c must be a mistake.",
    why: [
      "The rule is about things and messages. Shadows, bright spots and crests are neither. Stand in the middle of a round hall with a lamp that turns once a second. If the wall were 100,000 km away, the spot would run along it at more than twice the speed of light.",
      "Nobody on the wall could use this spot to send a word to his neighbor. So nothing is wrong with it.",
    ],
    fix: "Say the rule in full: no thing, no energy and no message goes faster than c.",
    always: "The limit holds for messages, not for patterns.",
  },
  {
    id: "answer-adds", habit: "cause", name: "Thought that the reply always adds light",
    thinking: "The electrons answer most strongly at their own rhythm. A strong reply sounds like much light, so just this color should come out brightest.",
    why: [
      "The timing decides. At its own rhythm an electron swings a quarter cycle behind the push, and the sheet adds another quarter. So the reply is half a cycle late. It pushes up where the light pushes down, and it takes away from the beam.",
      "You can feel the energy side of it on a swing. Push in its rhythm, and it takes up all your work. What the electrons take up is missing in the beam. That is why a dark line stands at the place of the strongest reply.",
    ],
    fix: "Ask not only how strong the reply is but also when it comes: a quarter late slows, half a cycle late weakens.",
    always: "Strong reply, half a cycle late: the light gets weaker.",
  },
  {
    id: "not-choosy", habit: "limits", name: "Let all colors be treated alike",
    thinking: "Something stands in the way of the light, so the light should get weaker, and white light should get weaker in all its colors alike. With a curtain or a layer of dust it is so.",
    why: [
      "Sing into a piano with its pedal pressed. Only the strings that have your note begin to sound. The others stay still. Atoms are like that: each kind answers strongly to its own rhythms and hardly at all to the rest.",
      "Red glass shows it. It is quite clear for red and black for green. If it took all colors alike, it would be gray.",
    ],
    fix: "For every color ask separately how far it is from the rhythms of the material.",
    always: "Close to a rhythm it is swallowed. Far from it, it passes.",
  },
  {
    id: "wrong-side", habit: "direction", name: "On the wrong side of the rhythm",
    thinking: "On one side of a rhythm the crests come late, and on the other side they come early. The two are easy to swap. Every table shows only the side of glass and water, with n above 1. And a longer wave means a slower shake, which turns the comparison around once more.",
    why: [
      "Hang a set of keys on a long rubber band and move your hand up and down. Slowly, the keys follow the hand. Quickly, they go up when your hand goes down. In between lies their own rhythm, and there the motion turns over.",
      "An electron that is shaken faster than its own rhythm moves against the push. Then its wave comes early instead of late, and n is below 1. In the formula ω₀² − ω² has turned negative.",
    ],
    fix: "First compare the two rhythms. Light slower than the electrons: n above 1. Light faster: n below 1.",
    always: "Which is faster, the light or the electron? Ask that first.",
  },
  {
    id: "units", habit: "units", name: "Lost a unit or a power of ten",
    thinking: "The method was right, and somewhere a millimeter was taken for a meter, a radian for a degree, or a power of ten slipped by one. With numbers as large and small as these it happens to everybody.",
    why: [
      "Powers of ten are easy to check on their own. Do the front numbers first and then only the exponents. 10²⁸ ÷ 10³² is 10⁻⁴, whatever stands in front.",
      "And compare with something known. n − 1 is a few ten-thousandths for a gas and about a half for glass. If a gas comes out at 3, a power of ten is missing.",
    ],
    fix: "Turn everything into meters, seconds and radians first. Then do the powers of ten in a line of their own.",
    always: "Front numbers first, then the powers of ten alone.",
  },
  {
    id: "another-question", habit: "reading", name: "Answered another question",
    thinking: "What you found is a true number and it belongs to this problem. But it is a step on the way, or it answers a question that stands close to the one that was asked.",
    why: [
      "A layer that lets 80 percent through takes away 20 percent. Both numbers are right, and only one of them was asked for. In the same way a delay can be given in nanometers, in waves or in degrees.",
      "The last sentence of a question says which one it wants, and in which unit. After a long calculation it is easy to have forgotten it.",
    ],
    fix: "Give your number its full name, with its unit. Then read the last sentence once more.",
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
    spot: "The question asks what light really does in glass, water or a wall, what the electrons add to it, and why it seems slower or is gone.",
    teach: [
      "A singer stands on a stage and a choir stands around you. The choir listens and hums each note after her, a moment late. What reaches your ear is her voice plus the hum. The top of each swell comes a little later than hers alone, though nobody has held her voice back.",
      "Glass is such a choir. The light shakes the electrons, and they hum along with waves of their own. We call that their reply. Every wave, hers and theirs, travels at the full speed c, for between the atoms there is only empty space. Only the sum has its crests late. And the next layer adds a little more delay, and so on. That is all there is to light being slow in glass.",
      "What the choir does depends on its timing. A quarter of a cycle late: the sum comes late. Half a cycle late: the sum gets weaker. A quarter of a cycle early: the sum comes early. And if the reply is strong enough and just opposite, nothing is left. That is a wall. Behind it both fields are there, the lamp's and the wall's, and they add up to zero.",
    ],
    see: {
      demo: { plot: "reply" },
      guess: "Set the reply to size 0.5 and 90° late. Both waves go at the same speed. Guess by how many degrees the total comes late, and whether it is higher or lower than the light alone. Then try 180° and 270°.",
      saw: "At 90° the total is 27° late and a little higher, 1.12. At 180° it is on time but only half as high. At 270° it comes 27° early. The timing of the reply decides everything, and no wave was ever slowed.",
    },
    plan: [
      "List the waves that are there: the lamp's own wave, and one from everything that the light shakes.",
      "Let each of them go on at c. None is held back, used up or stopped.",
      "Ask how late the added wave is: a quarter, a half or three quarters of a cycle.",
      "Add them up. Only the sum is what you see.",
    ],
    say: {
      ask: "If every wave in glass goes at the speed of light, why does a flash need longer to get through a pane than through air?",
      points: ["The light shakes the electrons in the glass", "They send out waves of their own, a quarter of a cycle later", "All these waves travel at c", "Their sum has its crests a little later than the first wave alone"],
      model: "The light makes the electrons in the glass shake, and shaken electrons send out waves. These waves also go at the speed of light, but they start a little late, because an electron needs time to swing. Behind the pane I get the first wave plus all the late ones. Added up, that is a wave whose crests come a little later. So the delay is made by adding, and no single wave was slow.",
    },
    step: "The glass answers back",
    before: { lesson: "electromagnetic-radiation", what: "that every charge that changes its speed sends out a wave, and that this wave travels at c" },
    make: fromCases({
      1: [
        (r) => {
          const [thing, n] = r.pick([["a thick block of glass", 1.5], ["a tank of water", 1.33], ["a diamond", 2.42], ["a sheet of clear plastic", 1.49], ["a block of ice", 1.31]] as const);
          return {
            question: `Light goes through ${thing}, where it seems to be ${n} times slower. How fast is it in the air behind it?`,
            right: ["At full speed again, with no more delay added", "Every wave has been going at c all the time. Behind it there are no more electrons that add something late."],
            wrong: [["Still slower, because it has lost speed on the way", "It has not lost anything. Only the sum of the waves was late, and no new delay is added in the air.", "light-changes"], ["Slow at first, and then it picks up speed again", "Nothing has to pick up speed. There never was a slow wave.", "light-changes"]],
            solution: ["Inside, the lamp's wave and the waves of the electrons all travel at c. Only their sum has late crests.", "In the air behind it hardly any electrons are left to answer.", "So no more delay is added, and the crests move on at c."],
            sense: "A ball that has rolled through sand stays slow. Light does not, and that shows that it was never slowed like a ball.",
            because: "If the light stayed slow, stars seen through a window would show it, and laser beams through many lenses would crawl. Nothing like that has ever been measured.",
          };
        },
        (r) => {
          const [color, wave, thing, n] = r.pick([["Red", 650, "water", 1.33], ["Green", 530, "glass", 1.5], ["Blue", 450, "plastic", 1.49], ["Yellow", 589, "diamond", 2.42], ["Violet", 405, "oil", 1.47]] as const);
          return {
            question: `${color} light of ${wave} nm goes from air into ${thing}. What is different about it in there?`,
            right: ["Its crests are closer together", `Just as many pass in each second. The electrons shake in the rhythm of the light, so the rhythm stays. The wave is only ${num(wave / n)} nm long in there.`],
            wrong: [["Fewer crests pass in each second", "Then crests would have to pile up at the surface. As many as come in each second must go on.", "light-changes"], ["Its color changes, because the wave is shorter", "Your eye and the electrons go by the rhythm, and that has not changed. Back in the air the wave has its old length again.", "light-changes"]],
            solution: ["As many crests must leave the surface in each second as arrive there. So the frequency stays the same.", `In there the crests seem to move ${n} times slower.`, `So they follow each other ${n} times closer: ${wave} / ${n} = ${num(wave / n)} nm.`],
            sense: "It is like cars that come from a fast road into a slow street: just as many each minute, but closer together.",
            because: `A diver sees a red towel as red under water as in the air, from close by. If the rhythm changed, all colors would.`,
          };
        },
        (r) => {
          const thing = r.pick(["window glass", "water", "a clear crystal", "plastic wrap"]);
          return {
            question: `Between the electrons and nuclei in ${thing} there is only empty space. How fast does each single wave travel there, the one from the lamp and the ones from the electrons?`,
            right: ["All at c, the full speed of light", "Every electric field travels at c, from whatever charge it comes."],
            wrong: [["All at c/n, the slower speed", "That is how the crests of the sum seem to move. The single waves know nothing of n.", "light-changes"], ["The lamp's wave at c, and the others more slowly", "The electrons' waves start late, because an electron needs time to swing. But then they go at c as well.", "light-changes"]],
            solution: ["A field makes its way at c, and it does not matter which charge has sent it.", "The electrons only start their waves a bit later than the light that shakes them.", "So each wave goes at c, and only the crests of the sum are late."],
            sense: "The number n belongs to the sum. It would make no sense for a single wave.",
            because: "Take the electrons away one by one. The lamp's wave goes on exactly as before, and it would be strange if it had known how many there were.",
          };
        },
      ],
      2: [
        (r) => {
          const late = r.pick([90, 180, 270] as const), a = r.pick([0.1, 0.2, 0.3, 0.4]), [who, where] = r.pick([["light", "a thin layer of gas"], ["light", "a very thin film"], ["a radio wave", "a sheet of thin wires"], ["light", "a thin sheet of dye"], ["a radar wave", "a thin sheet of plastic"]] as const);
          const texts = { 90: "The sum comes a little late", 180: "The sum comes on time, but it is weaker", 270: "The sum comes a little early" } as const;
          const why = { 90: "The late wave helps just after the crest, when the first one begins to fall. That moves the top of the sum back.", 180: "Where one pushes up, the other pushes down. The sum is lower and keeps its timing.", 270: "Three quarters late is the same as a quarter early. It helps just before the crest, and that moves the top forward." } as const;
          return {
            question: `Behind ${where} two waves arrive: the ${who.replace(/^a /, "")} itself with height 1, and the reply of the electrons with height ${a}, ${late === 90 ? "a quarter of a cycle" : late === 180 ? "half a cycle" : "three quarters of a cycle"} later. What is their sum like?`,
            right: [texts[late], why[late]],
            wrong: late === 90 ? [[texts[180], "For that the two would have to be opposite, half a cycle apart.", "another-question"], [texts[270], "The reply comes later, and it can only pull the crest toward itself.", "wrong-side"], ["Each wave keeps its own crest, so the sum has two", "Two waves of the same rhythm always add up to one wave of that rhythm.", "crest-is-a-thing"]]
              : late === 180 ? [[texts[90], "That happens when the reply is a quarter of a cycle late.", "another-question"], ["The sum is stronger, because something was added", "What was added points the other way. Adding something negative makes less.", "answer-adds"]]
              : [[texts[90], "Count around the circle: three quarters late is as good as a quarter early.", "wrong-side"], [texts[180], "For that the two would have to be exactly opposite.", "another-question"]],
            solution: ["Draw the first wave as an arrow of length 1, and the reply as a short arrow at its tip.", late === 90 ? "A quarter of a cycle later means a quarter turn back. The short arrow points square to the first, on the late side." : late === 180 ? "Half a cycle later means half a turn. The short arrow points straight back along the first." : "Three quarters later means three quarters of a turn back, and that is a quarter turn forward. The short arrow points to the early side.", late === 180 ? `The sum is ${num(1 - a)} long and has the same direction: weaker, and on time.` : `The sum leans ${late === 90 ? "back" : "forward"} by about ${num(crest([[1, 0], [a, late]])[0] * (late === 90 ? 1 : -1), 2)}°.`],
            sense: late === 90 ? "This is what glass does. Light seems slower." : late === 180 ? "This is what happens close to the electrons' own rhythm. Light is swallowed." : "This is what free electrons do. The crests seem to run faster than light.",
            because: `Put numbers in, an eighth of a cycle to each side of the first wave's crest, and look on which side the sum is larger: ${late === 90 ? "on the late side" : late === 270 ? "on the early side" : "it is equal on both sides, and smaller than 1 at the crest"}.`,
          };
        },
        (r) => {
          const [wave, wall, source] = r.pick([["light", "a brick wall", "the lamp"], ["light", "a sheet of aluminum foil", "the Sun"], ["radio waves", "the metal walls of an elevator", "the transmitter"], ["microwaves", "the metal case of an oven", "the tube that makes them"], ["light", "a steel plate", "the laser"], ["radio waves", "the walls of a closed metal box", "the phone mast"]] as const);
          return {
            question: `Behind ${wall} nothing can be found of the ${wave} from ${source}. What has become of the field of ${source} there?`,
            right: ["It is there, and the field of the charges cancels it", "A field goes on through everything, just as before. But the charges that it shakes send waves of their own. Nothing is found because two fields add up to zero."],
            wrong: [["It ends at the surface, because the charges have stopped it", "Charges can only add a field of their own. They cannot end another one.", "field-is-stopped"], ["It has been used up on the way through", "The charges do take some energy out of the sum. But the field that one far charge makes at a place does not get used up.", "field-is-stopped"]],
            solution: [`The field of ${source} reaches every place, also those behind ${wall}.`, "On its way it shakes the charges in the metal or stone, and they send waves too.", "Behind it these waves are just opposite to the first one. The sum is zero."],
            sense: "It is the same adding that makes light late in glass, only so strong that nothing is left.",
            because: "Cut a hole into it, and waves are found behind the hole at once. They did not have to be let in. The part that canceled them is missing.",
          };
        },
        (r) => {
          const [thing, seen] = r.pick([["a clean window", "a street sign on the other side is perfectly sharp"], ["the lens of a camera", "every point comes out as a sharp point"], ["a glass of clear water", "a laser beam goes in as a thin beam and comes out as a thin beam"], ["a block of clear ice", "you can read a newspaper behind it"]] as const);
          return {
            question: `A friend says: "In glass or water light bumps into the atoms and waits a moment at each one. That is why it is slower." But look through ${thing}: ${seen}. What does that tell you?`,
            right: ["The story is wrong, for after bumps the light would go anywhere", "What bumps comes out anywhere and at any time. Here direction and timing are kept."],
            wrong: [["The story is right, for the light only waits and then goes on as before", "Which atom would know from where the light came and where it was going? What is caught and sent again goes anywhere.", "stops-and-goes"], ["The light has gone between the atoms without touching them", "Then it would not be late at all. It is late, so the electrons do take part.", "part-only"]],
            solution: ["Something that is caught by an atom and sent out again has forgotten its direction.", "Fog and milk do just that, and you see no clear picture through them.", `Through ${thing} you do. So the delay has another cause: the electrons add their waves, all in step, and the sum comes late.`],
            sense: "Fog and clear water are both made of water. The difference is whether the light keeps its order.",
            because: "The delay is the same for every bit of the light, to a tiny part of one vibration. Chance bumps could never be so exact.",
          };
        },
      ],
      3: [
        (r) => {
          const lamp = r.pick([4, 5, 6, 8, 9, 10, 12]), plug = r.int(1, lamp - 2), rest = lamp - plug, hole = r.pick(["a round disc", "a small square", "a narrow strip", "a piece as large as a coin"]);
          return {
            question: `Behind a metal wall it is dark. At one spot and one moment the lamp's field there is +${lamp}, and ${hole} in the wall, not yet cut out, gives −${plug}. Now this piece is cut out and taken away. What is the field at that spot at such a moment?`,
            right: [`+${plug}`, `The rest of the wall gives −${rest}. Without the piece, ${lamp} − ${rest} = ${plug} is left, just the opposite of what the piece gave.`],
            wrong: [[`+${lamp}, the whole field of the lamp`, "The rest of the wall is still there, and its charges still answer.", "part-only"], [`−${plug}`, "That was the field of the piece, and it is gone. What is left is what it used to cancel.", "another-question"], ["0, because the rest of the wall is still there", "It was zero with all three together. Take one away, and the other two no longer add up to zero.", "field-is-stopped"]],
            solution: [`Before the cut the sum is zero: +${lamp} from the lamp, −${plug} from the piece, and the rest of the wall.`, `So the rest of the wall gives −${rest}.`, `Without the piece: ${lamp} − ${rest} = +${plug}.`],
            sense: "The light behind a hole looks as if the missing piece were sending it, only turned over. That is why slits may be treated as if they were full of sources.",
            because: `Put the piece back in. Its −${plug} must bring the field to zero again, so there must have been +${plug} before.`,
          };
        },
        (r) => {
          const wave = r.pick([480, 500, 540, 560, 600, 640, 660]), [thing, n, body] = r.pick([["glass", 1.5, "a thick piece of glass"], ["water", 1.33, "a deep pool of water"], ["heavy glass", 1.6, "a thick piece of heavy glass"], ["plastic", 1.49, "a thick piece of plastic"]] as const), inside = wave / n, deep = wave / (2 * (n + 1)), going = num(deep / inside), coming = num(deep / wave);
          return {
            question: `Light of ${wave} nm falls on ${body} (n = ${n}). Each thin layer in it sends a weak wave of its own back toward you, and such a single wave travels at c even in there. How much deeper lies the layer whose wave just cancels that of the first layer?`,
            right: [`${fine(deep)} nm, half a wave for in and out together`, `It is ${going} of a wave on the way in and ${coming} on the way out. Going in, the crests are ${fine(inside)} nm apart, and the single wave that comes out is ${wave} nm long. Only at this depth do the two lags make half a wave.`],
            wrong: [
              [`${fine(inside / 4)} nm, a quarter of a wave in the ${thing}`, `That takes the short waves for both parts of the trip. But the wave of one layer alone comes out at c, and it is ${wave} nm long even in the ${thing}.`, "light-changes", [`going in: ${fine(inside / 4)} / ${fine(inside)} = 0.25`, `coming out, taken as another 0.25`]],
              [`${fine(inside / 2)} nm, half a wave in the ${thing}`, "That is half a wave on the way in alone. The wave of the deeper layer also has the longer way out.", "part-only", [`${fine(inside)} / 2 = ${fine(inside / 2)}`]],
              [`${num(wave / 4)} nm, a quarter of the wave in air`, "That takes the long waves for both parts of the trip. Going in, the light is the sum of all the waves, and its crests lie closer together.", "part-only", [`${wave} / 4 = ${num(wave / 4)}`]],
            ],
            solution: [`Going in, the light is the sum of all the waves. Its crests are only ${wave} / ${n} = ${fine(inside)} nm apart.`, `Coming out, the wave of one layer is a single wave. It goes at c, so it is ${wave} nm long.`, `A layer that lies ${fine(deep)} nm deeper is shaken ${fine(deep)} / ${fine(inside)} = ${going} of a wave later, and its wave needs ${fine(deep)} / ${wave} = ${coming} of a wave more to come out.`, "Together that is half a wave. Where one of the two pushes up, the other pushes down."],
            sense: `So nearly every layer has a partner that cancels it, and only a little light comes back, from the faces of the ${thing}. That is the pale mirror picture in a shop window.`,
            because: "Forward it is different: a deeper layer is shaken later but has less far to go, so all forward waves arrive nearly in step. Backward the two lags add up instead of making up for each other.",
          };
        },
        (r) => {
          const [front, back] = r.pick([["1 mm", "9 mm"], ["2 mm", "7 mm"], ["1 cm", "5 cm"], ["3 mm", "8 mm"]] as const);
          return {
            question: `Light goes straight through a thick pane. An electron ${front} deep and another ${back} deep both send a wave onward to you, behind the pane. How do these two waves arrive?`,
            right: ["In step, so that they help each other", "The deeper electron is shaken later, but its wave has less far to go. The two make up for each other."],
            wrong: [["The one from deeper inside comes later, because it is shaken later", "It is shaken later, that is right. But its wave is already farther on its way to you.", "part-only"], ["The one from deeper inside comes earlier, because it has less far to go", "Its way is shorter, that is right. But it also had to wait for the light.", "part-only"], ["Out of step, so that they cancel", "That is so for the waves that go back toward the lamp. Forward, all of them agree.", "another-question"]],
            solution: ["The light needs time to reach the deeper electron, so its wave sets out later.", "But from there the way to you is shorter by just the same distance.", "Later start and shorter way cancel. All forward waves arrive in step and build up the delay."],
            sense: "If they did not agree, a thick pane would not be clear.",
            because: "Follow one crest along the straight line. It passes the first electron, then the second, and the waves that both of them send forward run along beside it all the way.",
          };
        },
      ],
    }),
  },
  {
    id: "delay", name: "How late, in time and in degrees",
    spot: "A thickness and an index are given, and you want to know how late the light is: in seconds, in wavelengths, in degrees, or as the wave that must be added.",
    teach: [
      "Two friends run 100 m side by side. One of them has a stretch of 10 m of deep snow on the track, where each step takes her 1.5 times as long. How late is she? Not 1.5 times the 10 m. She needs the time for 15 m instead of 10, so she is behind by the time for 5 m. That is 0.5 × 10. The 0.5 is n − 1, and the 10 is the thickness.",
      "So a pane acts like an extra path of (n − 1) d in empty space. Divide it by c, and you have the delay in seconds. Divide it by the wavelength, and you have it in waves. Each wave is one full turn: 360°, or 2π.",
      "For a very thin layer the angle φ is small, and then something handy happens. To turn an arrow of length 1 back by the small angle φ, you add a small arrow of length φ, square to it. So the delay in radians is also the size of the wave that the layer has to add.",
    ],
    see: {
      demo: { plot: "reply" },
      guess: "Set the timing to 90° late. A reply of size 0.1 is 0.1 radians, and that is 5.7°. Read off how late the total is for 0.1, then for 0.3. Does the delay in radians stay the same as the size?",
      saw: "At 0.1 the total is 6° late, and at 0.3 it is 17° late, which is 0.3 radians. As long as the reply is small, its size and the delay in radians are the same number.",
    },
    plan: [
      "Work out the extra path, (n − 1) d. Take n − 1 and not n.",
      "For the time, divide by c. For the number of waves, divide by the wavelength in air.",
      "Times 360 it is in degrees, times 6.28 in radians.",
      "For a thin layer, the angle in radians is also the size of the wave that is added.",
    ],
    say: {
      ask: "Why does the delay of a pane go with n − 1, and not with n?",
      points: ["Without the pane, light would also need time for that distance", "That time is d/c, and with the pane it is n d/c", "The delay is the difference of the two", "With n = 1 there must be no delay at all"],
      model: "Being late means being later than without the pane. Without it the light would need the time d over c for the same distance. With it, it seems to need n times as long. The difference is n minus 1, times d over c. You can check it with empty space. There n is 1, and nothing is late. If the delay went with n itself, even empty space would hold light back.",
    },
    step: "The delay as an angle",
    before: { lesson: "interference", what: "how a delay is counted as an angle, 360° for each wavelength" },
    make: (r, level): Made | null => {
      const [stuff, n] = r.pick([["window glass", 1.5], ["water", 1.33], ["plexiglass", 1.49], ["heavy glass", 1.7], ["ice", 1.31], ["quartz glass", 1.46], ["sapphire", 1.77], ["diamond", 2.42]] as const);
      const light = r.pick([450, 480, 500, 540, 550, 600, 650]);
      if (level === 1) {
        if (r.chance(0.6)) {
          const d = r.pick(stuff === "diamond" || stuff === "sapphire" ? [1, 2, 3, 4, 5] : [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 30]), value = ((n - 1) * d * 1e-3) / C * 1e12;
          return sum(r, {
            question: `Light goes straight through ${d} mm of ${stuff}, with an index of ${n}. How much later does it arrive than without it, in trillionths of a second? (Light covers 0.3 mm in a trillionth of a second.)`,
            value, unit: "trillionths of a second",
            why: `It acts like an extra path of (${n} − 1) × ${d} = ${num((n - 1) * d)} mm, and ${num((n - 1) * d)} / 0.3 = ${num(value)}.`,
            wrong: [
              [(n * d) / 0.3, `That is the whole time in the ${stuff}. Without it the light would also need ${num(d / 0.3)} for this distance.`, "whole-not-extra", `${n} × ${d} / 0.3 = ${num((n * d) / 0.3)}`],
              [d / 0.3, `That is the time for ${d} mm of empty space. The question is how much longer it takes.`, "another-question", `${d} / 0.3 = ${num(d / 0.3)}`],
              [(n - 1) * d * 0.3, "A longer path takes more time, so divide by the speed.", "upside-down", `${num((n - 1) * d)} × 0.3 = ${num((n - 1) * d * 0.3)}`],
              [(n - 1) * d, "That is the extra path in millimeters. How long does light need for it?", "another-question", `(${n} − 1) × ${d} = ${num((n - 1) * d)} mm`],
            ],
            hint: "By how much longer does the path seem? Then divide by the 0.3 mm that light covers in this unit of time.",
            solution: [`Without the ${stuff}, light needs ${d} / 0.3 = ${fine(d / 0.3)} units for this distance.`, `With it, it needs ${n} times as long. So it is late by (${n} − 1) times ${fine(d / 0.3)}.`, `${num(n - 1)} × ${fine(d / 0.3)} = ${num(value)} trillionths of a second.`],
            sense: "No clock on your wall could show it. But a wave of light vibrates several hundred times in each trillionth of a second.",
            // Walk through it in thin slices, each at the slower pace, and compare with the clock outside.
            proof: () => { let slow = 0, fast = 0; for (let i = 0; i < 1000; i++) { slow += d / 1000 / (0.3 / n); fast += d / 1000 / 0.3; } return slow - fast; },
          });
        }
        return sum(r, {
          question: `Light is ${light} nm long in air. How long are its waves in ${stuff}, with an index of ${n}, in nm?`,
          value: light / n, unit: "nm",
          why: `Just as many crests pass in each second, but they seem to move ${n} times slower. So they lie ${n} times closer: ${light} / ${n} = ${num(light / n)} nm.`,
          wrong: [
            [light * n, `They move more slowly, so in one vibration they get less far. The waves are shorter, not longer.`, "upside-down", `${light} × ${n} = ${num(light * n)}`],
            [light, "The rhythm stays the same, but not the length. A crest gets less far before the next one follows.", "light-changes", `${light} nm, as in air`],
            [light / (n * n), "You divided twice, as if the rhythm of the light had changed along with the speed of its crests. The rhythm stays as it is.", "light-changes", `${light} / ${n} / ${n} = ${num(light / (n * n))}`],
          ],
          hint: "The frequency stays the same. What does a lower speed do to the distance between two crests?",
          solution: ["The electrons shake in the rhythm of the light, so the frequency stays the same.", `The crests seem to move at c/${n}, so in one vibration they get ${n} times less far.`, `${light} / ${n} = ${num(light / n)} nm.`],
          sense: "Behind it, in the air, the waves have their old length again.",
          proof: () => { const beats = C / (light * 1e-9); return (C / n / beats) * 1e9; },
        });
      }
      if (level === 2) {
        if (r.chance(0.5)) {
          const [film, m] = r.pick([["A plate of glass", 1.5], ["A film of water", 1.33], ["A thin plastic foil", 1.5], ["A film of oil", 1.47], ["A thin flake of mica", 1.58], ["A thin layer of ice", 1.31]] as const), d = r.pick([10, 15, 20, 25, 30, 40, 50, 60, 80, 100, 120, 150, 200, 300]), value = (360 * (m - 1) * d) / light;
          if (value > 170) return null;
          return sum(r, {
            question: `${film}, ${d} nm thick and with an index of ${m}, lies in the way of light of ${light} nm. By how many degrees of its cycle does the light come later? (One wavelength is 360°.)`,
            value, unit: "°",
            why: `The extra path is (${m} − 1) × ${d} = ${num((m - 1) * d)} nm. That is ${num(((m - 1) * d) / light)} of a wavelength, and times 360° it is ${num(value)}°.`,
            wrong: [
              [(360 * m * d) / light, "You took n itself. The layer replaces some air, in which light also needs time.", "whole-not-extra", `360° × ${m} × ${d} / ${light} = ${num((360 * m * d) / light)}°`],
              [value / 57.3, "That is the angle in radians.", "units", `6.28 × ${num((m - 1) * d)} / ${light} = ${num(value / 57.3)}`],
              [(360 * d) / light, "That is how far the wave turns in this distance without the layer. The question is how much more it is with it.", "another-question", `360° × ${d} / ${light} = ${num((360 * d) / light)}°`],
              [(m - 1) * d, "That is the extra path in nanometers. What part of a wavelength is it?", "another-question", `(${m} − 1) × ${d} = ${num((m - 1) * d)} nm`],
            ],
            hint: "The layer acts like an extra path of (n − 1) d. What share of a wavelength is that?",
            solution: [`The layer acts like an extra path of (${m} − 1) × ${d} = ${num((m - 1) * d)} nm in empty space.`, `That is ${num((m - 1) * d)} / ${light} = ${num(((m - 1) * d) / light)} of a wavelength.`, `One wavelength is 360°, so the light is ${num(value)}° late.`],
            sense: value < 20 ? "For so thin a layer the angle is small, and thicker pieces are only many of these in a row." : "This is no longer a small angle, but the way of counting is the same.",
            proof: () => { const beats = C / (light * 1e-9), slow = (d * 1e-9) / (C / m), fast = (d * 1e-9) / C; return 360 * (slow * beats - fast * beats); },
          });
        }
        const [where, stuff, n] = r.pick([["A slide for a microscope", "window glass", 1.5], ["A slide for a microscope", "quartz glass", 1.46], ["A small window in a laser", "sapphire", 1.77], ["A small window in a laser", "quartz glass", 1.46], ["A small window in a laser", "diamond", 2.42], ["A cover on a light sensor", "plexiglass", 1.49], ["The cover of a watch", "sapphire", 1.77], ["A piece cut from a lens", "heavy glass", 1.7]] as const);
        const d = r.pick([0.2, 0.3, 0.5, 0.8, 1, 1.2, 1.5, 2, 3]), value = ((n - 1) * d * 1e6) / light;
        return sum(r, {
          question: `${where} is made of ${stuff}, with an index of ${n}, and is ${num(d)} mm thick. By how many wavelengths does light of ${light} nm come out later than without it?`,
          value, unit: "wavelengths",
          why: `The extra path is (${n} − 1) × ${num(d)} mm = ${num((n - 1) * d)} mm, or ${num((n - 1) * d * 1e6)} nm. Divided by ${light} nm that is ${num(value)} waves.`,
          wrong: [
            [(n * d * 1e6) / light, `That is how many waves fit into the ${stuff}. Without it, ${num((d * 1e6) / light)} would lie there anyway.`, "whole-not-extra", `${n} × ${num(d * 1e6)} / ${light} = ${num((n * d * 1e6) / light)}`],
            [value / 1000, "1 mm is a million nm, not a thousand.", "units", `${num((n - 1) * d * 1000)} / ${light} = ${num(value / 1000)}`],
            [(d * 1e6) / light, "That is how many waves lie in the same thickness of air. How many more are there now?", "another-question", `${num(d * 1e6)} / ${light} = ${num((d * 1e6) / light)}`],
            [value * 360, "That is the delay in degrees. Each wavelength counts 360 of them.", "units", `360 × ${num(value)}`],
          ],
          hint: "The extra path is (n − 1) d. Put it into nanometers, and see how many waves it holds.",
          solution: [`In the same thickness of air there are ${num(d * 1e6)} / ${light} = ${fine((d * 1e6) / light)} waves.`, `In the ${stuff} they are ${n} times shorter, so there are ${n} times as many.`, `The difference is (${n} − 1) × ${fine((d * 1e6) / light)} = ${num(value)} waves.`],
          sense: "So the delay is tiny for a clock and large for the light. A change of the thickness by a thousandth of a millimeter can be measured in this way.",
          proof: () => (d * 1e6) / (light / n) - (d * 1e6) / light,
        });
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [gas, , tenths] = r.pick(GASES), long = r.pick([5, 8, 10, 12, 15, 20, 25, 30]), [name, l] = r.pick([["yellow", 589], ["red", 633], ["green", 546], ["red", 650], ["green", 532]] as const), count = Math.round((tenths * 1e-3 * long * 1e7) / l), value = (count * l) / (long * 1e7) * 1e6;
        if (count < 6) return null;
        return sum(r, {
          question: `A beam of ${name} light, ${l} nm long, is split in two. One half goes through a tube ${long} cm long. While the tube, empty at first, is slowly filled with ${gas}, the two halves come into step again ${count} times. What is n − 1 for the gas in the tube, in millionths?`,
          value, unit: "millionths",
          why: `Each time the light in the tube has fallen behind by one more wave. So (n − 1) × ${long} cm holds ${count} waves, and n − 1 = ${count} × ${l} nm / ${long} cm = ${num(value)} millionths.`,
          wrong: [
            [value / 2, "Being in step comes back after a whole wave, not after half a wave.", "another-question", `${count} × ${num(l / 2)} nm / ${long} cm = ${num(value / 2)} millionths`],
            [value * 10, "1 cm is 10 million nm. A power of ten was lost.", "units", `${count} × ${l} / ${par(long * 1e6)}`],
            [1e6 / value, "The number of waves belongs above the line. More delay means a larger n − 1.", "upside-down", `${long} cm / (${count} × ${l} nm) = ${num((long * 1e7) / (count * l))}`],
            [value + 1e6, "That is n itself, in millionths. The question asks for n − 1.", "whole-not-extra", `n = 1 + ${num(value)} millionths`],
          ],
          hint: "Each new meeting is one wavelength of extra delay. The extra path in the tube is (n − 1) times its length.",
          solution: ["Each time the two halves are in step again, the one in the tube has fallen behind by one whole wavelength more.", `After ${count} times the extra path is ${count} × ${l} = ${num(count * l)} nm.`, `This is (n − 1) times the length of the tube, ${num(long * 1e7)} nm.`, `n − 1 = ${num(count * l)} / ${par(long * 1e7)} = ${num(value / 1e6)}, or ${num(value)} millionths.`],
          sense: "This is how n is measured for gases, where it is much too close to 1 for a prism.",
          // Let the gas in little by little, and count how often the two halves agree.
          proof: () => { const meetings = (extra: number) => { let seen = 0, before = 1; for (let i = 1; i <= 4000; i++) { const now = Math.sin((2 * Math.PI * extra * i * long * 1e7) / 4000 / l); if (before < 0 && now >= -1e-9) seen++; before = now < -1e-9 ? -1 : 1; } return seen; }; return solve((m) => meetings(m * 1e-6) - count + 0.5, value * 0.7, value * 1.3); },
        });
      }
      if (kind === 1) {
        const [layer, m, unit, ds] = r.pick([["A layer of air", 1.0003, "nm", [10000, 20000, 25000, 30000, 40000, 50000]], ["A film of water", 1.33, "nm", [5, 10, 15, 20, 25]], ["A film of glass", 1.5, "nm", [4, 5, 8, 10, 12, 15]], ["A layer of carbon dioxide", 1.00045, "nm", [8000, 10000, 15000, 20000, 25000, 30000]]] as const), d = r.pick(ds), phi = (2 * Math.PI * (m - 1) * d) / light, value = 100 * phi;
        if (phi > 0.21 || phi < 0.01) return null;
        return sum(r, {
          question: `${layer} is ${num(d)} ${unit} thick, with n = ${m}. Light of ${light} nm goes through it. How high must the wave be that its electrons add, in percent of the light's own height, to make the light just as late as it is?`,
          value, unit: "%",
          why: `The light is late by 2π × (n − 1) d / λ = 6.28 × ${num((m - 1) * d)} / ${light} = ${num(phi)} radians. For a small angle that is also the size of the wave to be added.`,
          wrong: [
            [(100 * (m - 1) * d) / light, "That is the delay as a share of a wavelength. The arrow turns by 2π radians for each wavelength.", "another-question", `${num((m - 1) * d)} / ${light} = ${num(((m - 1) * d) / light)}`],
            [(value * 57.3) / 100, "That is the delay in degrees. The small arrow is as long as the angle in radians.", "units", `${num(phi)} × 57.3 = ${num(phi * 57.3)}°`],
            ...(m > 1.1 ? [[(2 * Math.PI * m * d * 100) / light, "You took n itself. Without the layer the light would also need time for this distance.", "whole-not-extra", `6.28 × ${m} × ${d} / ${light}`] as Wrong] : []),
            [100 * phi * phi, "That is how the energy goes. The question asks for the height.", "square-forgotten", `${num(phi)}² = ${num(phi * phi)}`],
          ],
          hint: "First the delay as an angle in radians. The tip of an arrow of length 1 moves by just this much.",
          solution: [`The extra path is (n − 1) d = ${num((m - 1) * d)} nm, and that is ${num(((m - 1) * d) / light)} of a wavelength.`, `Each wavelength is 2π = 6.28 radians, so φ = ${num(phi)}.`, "Turn an arrow of length 1 back by a small angle φ, and its tip moves by φ. This is the small arrow that must be added, a quarter of a cycle late.", `So the added wave has ${num(value)} percent of the height of the light.`],
          sense: "It is a small wave, and still it is enough. In a thick piece layer after layer adds its share, and the delay grows to thousands of waves.",
          // Turn an arrow of length 1 by the delay and measure how far its tip has moved.
          proof: () => { const goal = (360 * (m - 1) * d) / light; return 100 * Math.hypot(Math.cos(goal * D) - 1, Math.sin(goal * D)); },
        });
      }
      const [one, n1, two, n2] = r.pick([["glass", 1.5, "water", 1.33], ["heavy glass", 1.7, "plexiglass", 1.49], ["diamond", 2.42, "glass", 1.5], ["sapphire", 1.77, "ice", 1.31], ["quartz glass", 1.46, "water", 1.33], ["plexiglass", 1.49, "ice", 1.31], ["heavy glass", 1.7, "water", 1.33]] as const), swap = r.chance(0.5), [a, na, b, nb] = swap ? [two, n2, one, n1] : [one, n1, two, n2], d = r.pick([1, 2, 3, 4, 5, 6, 8, 10, 12]), value = ((na - 1) * d) / (nb - 1);
      return sum(r, {
        question: `Two beams start together. One goes through ${d} mm of ${a} (n = ${na}). The other one goes through ${b} (n = ${nb}). How thick must the ${b} be, so that both beams come out equally late, in mm?`,
        value, unit: "mm",
        why: `The delay goes with (n − 1) d. So ${num(nb - 1)} × d must be ${num(na - 1)} × ${d} = ${num((na - 1) * d)}, and d is ${num(value)} mm.`,
        wrong: [
          [(na * d) / nb, "You compared n itself. But a beam in air needs time for the distance too, and only what is more than that makes it late.", "whole-not-extra", `${na} × ${d} / ${nb} = ${num((na * d) / nb)}`],
          [((nb - 1) * d) / (na - 1), `The ${nb > na ? "larger" : "smaller"} index needs ${nb > na ? "less" : "more"} thickness for the same delay.`, "upside-down", `${num(nb - 1)} × ${d} / ${num(na - 1)} = ${num(((nb - 1) * d) / (na - 1))}`],
          [d, `Equally thick pieces do not make them equally late. In ${nb > na ? b : a} the electrons answer more strongly.`, "part-only", `${d} mm, as thick as the other`],
        ],
        hint: "The delay goes with (n − 1) times the thickness. Make it equal for both.",
        solution: [`The delay of a piece is (n − 1) d/c. Both beams are in air on the rest of the way, so only this counts.`, `The first one: ${num(na - 1)} × ${d} = ${num((na - 1) * d)} mm of extra path.`, `The second one must have as much: ${num(nb - 1)} × d = ${num((na - 1) * d)}.`, `d = ${num((na - 1) * d)} / ${num(nb - 1)} = ${num(value)} mm.`],
        sense: `The ${b} has the ${nb > na ? "larger" : "smaller"} index, so it has to be ${nb > na ? "thinner" : "thicker"}.`,
        proof: () => solve((x) => { const race = (t: number, m: number) => t / (C / m) + (100 - t) / C; return race(x, nb) - race(d, na); }, 0, 99),
      });
    },
  },
  {
    id: "electron-count", name: "Where the index comes from",
    spot: "The index of a gas or a liquid is to be found from its electrons, or it changes with the density. The formula with N and ω₀² − ω² belongs here.",
    teach: [
      "Count the choir and ask how loudly each one sings. That is the whole formula for n − 1. On top stands N, the number of electrons in each cubic meter. Below stands ω₀² − ω², which says how hard it is to get one of them swinging.",
      "Start with the count. Press a gas together to 5 times the density. In each cubic meter there are now 5 times as many electrons, and they send 5 times as much. So n − 1 becomes 5 times as large. The 1 stays, for it is the empty space.",
      "Then the single electron. It sits on a spring. A stiff spring means a fast rhythm ω₀ of its own, a small swing and a weak reply. Light far below this rhythm hardly notices ω in the formula. Then n − 1 is about N × 1,600 / ω₀². The 1,600 is half of q²/(ε₀ m) and is the same for every electron in the world.",
      "The strength of the light does not appear. Brighter light shakes the electrons harder, and the reply grows by just the same factor as the light, so the delay stays as it is.",
    ],
    see: {
      demo: { plot: "dispersion" },
      guess: "The curve for n − 1 is drawn so that it begins at 1 on the far left, where the light is very slow. Yellow light in hydrogen stands at about 0.14, for its ω is only a seventh of ω₀. Set the drag to 0.2. How much higher will the curve be there? And at 0.5, half the electrons' rhythm?",
      saw: "At 0.14 you see no difference. It is only 2 percent. So far below the rhythm of the electrons, ω hardly counts, and n − 1 is set by how many there are and how stiffly they are held. At 0.5 the curve has risen to about 1.3, for there ω² takes a quarter away from ω₀².",
    },
    plan: [
      "Work with n − 1. Put the 1 back only at the end.",
      "Count electrons, not molecules: molecules in each cubic meter times electrons in each.",
      "If only the density changes, n − 1 changes by the same factor.",
      "For the formula: first the top, N × 3,200 / 2, then the bottom, ω₀² − ω², then divide.",
      "Check the size: a few ten-thousandths for a gas, a few tenths for a liquid.",
    ],
    say: {
      ask: "Water vapor hardly bends light, and water bends it a lot. Yet both are the same molecules. Why?",
      points: ["Each molecule answers the light in about the same way in both", "In water there are more than a thousand times as many in each cubic meter", "All the replies add up", "So n − 1 is more than a thousand times larger"],
      model: "Every water molecule sends out its small wave when light shakes it, and it does that in vapor and in water alike. But in a cubic meter of water there are more than a thousand times as many molecules as in a cubic meter of vapor. All their waves add up, so the delay is more than a thousand times larger. For vapor n is 1.00025, and for water it comes out near 1.3. It is the same reply, given by many more.",
    },
    step: "What the formula says",
    before: { lesson: "resonance", what: "how far a weight on a spring swings when it is pushed in another rhythm than its own" },
    make: (r, level): Made | null => {
      const [gas, each, tenths] = r.pick(GASES);
      if (level === 1) {
        if (r.chance(0.3)) {
          const k = r.pick([2, 3, 4, 5, 10, 100]);
          return sum(r, {
            question: `For ${gas} at 0 °C and normal pressure n − 1 is ${tenths} thousandths. This was measured with a weak lamp. What is it for a lamp that is ${twice(k)} as bright, in thousandths?`,
            value: tenths, unit: "thousandths",
            why: "Brighter light shakes the electrons harder, so they send more, in just the same measure as the light itself. The delay stays the same.",
            wrong: [
              [tenths * k, `The electrons send more, that is right. But the light is stronger by the same factor, and only the share counts.`, "part-only", `${tenths} × ${k} = ${num(tenths * k)}`],
              [tenths * Math.sqrt(k), `The field grows with the root of the brightness, that is right. But the field of the light and the reply grow together.`, "part-only", `${tenths} × √${k} = ${num(tenths * Math.sqrt(k))}`],
              [tenths / k, "More light does not make the electrons lazier. Swing and push grow alike.", "upside-down", `${tenths} / ${k} = ${num(tenths / k)}`],
            ],
            hint: "How does the reply of the electrons grow, compared with the light that shakes them?",
            solution: ["In stronger light each electron swings farther, just as much as the push is stronger.", "So the wave that the electrons add grows by the same factor as the light.", `The angle by which the sum is late depends only on the ratio of the two. n − 1 is still ${tenths} thousandths.`],
            sense: "In the formula E cancels. If n depended on the brightness, the picture in a window would change when the Sun comes out.",
            proof: () => { const late = (e: number) => crest([[e, 0], [0.2 * e, 90]])[0]; return (tenths * late(Math.sqrt(k))) / late(1); },
          });
        }
        const [story, k] = r.pick([["is pressed into a tank until it is 5 times as dense", 5], ["is pressed into a bottle until it is 20 times as dense", 20], ["is pressed together to 3 times the density", 3], ["is pumped into a tube until there are 8 times as many molecules in it", 8], ["is pressed into a tank until it is 12 times as dense", 12], ["is pumped out of a jar until only a quarter of the molecules are left", 0.25], ["is pumped out of a tube until only a tenth of the molecules are left", 0.1], ["is heated in an open jar until it is only half as dense", 0.5], ["is cooled until it is 1.25 times as dense", 1.25], ["is pressed together to 6 times the density", 6]] as const);
        return sum(r, {
          question: `For ${gas} at 0 °C and normal pressure n − 1 is ${tenths} thousandths. The gas ${story}. What is n − 1 now, in thousandths?`,
          value: tenths * k, unit: "thousandths",
          why: `n − 1 goes with the number of electrons in each cubic meter. There are ${twice(k)} as many now, so it is ${k} × ${tenths} = ${num(tenths * k)} thousandths.`,
          wrong: [
            [tenths / k, k > 1 ? "More electrons in the way must have a larger effect, not a smaller one." : "Fewer electrons in the way must have a smaller effect, not a larger one.", "upside-down", `${tenths} / ${k} = ${num(tenths / k)}`],
            ...(k > 1 ? [[1000 * (k - 1) + tenths * k, `You multiplied n itself. The 1 in it is empty space, and that does not get denser.`, "whole-not-extra", `${k} × (1 + ${tenths} thousandths) − 1`] as Wrong] : []),
            [tenths * k * k, "The count goes in once. No square is needed here.", "square-forgotten", `${tenths} × ${k}² = ${num(tenths * k * k)}`],
            [tenths, "The molecules are the same, but there are not equally many in the way of the light any more.", "part-only", `${tenths}, as before`],
          ],
          hint: "How has the number of electrons in each cubic meter changed? n − 1 goes along with it.",
          solution: ["Each electron adds its small wave, and all of them add up.", `In each cubic meter there are now ${twice(k)} as many electrons.`, `So n − 1 is ${twice(k)} what it was: ${k} × ${tenths} = ${num(tenths * k)} thousandths.`],
          sense: k > 1 ? "This is still close to nothing for the eye. Glass has 500 thousandths." : "Hot air over a road is a little thinner too, and the change of n is enough to make things shimmer.",
          // Send light through one layer after another and add up the delays.
          proof: () => { let late = 0; for (let i = 0; i < 1000; i++) late += (tenths / 1000) * k; return late; },
        });
      }
      if (level === 2) {
        if (r.chance(0.5)) {
          const k = r.pick([1, 1, 2, 3, 4, 5, 10]), value = (2.7 * each * k);
          return sum(r, {
            question: `At 0 °C and normal pressure every gas holds 2.7 × 10²⁵ molecules in each cubic meter. A molecule of ${gas} has ${each} electrons${gas === "helium" || gas === "neon" || gas === "argon" || gas === "krypton" ? " (it is a single atom)" : ""}. The gas is ${k === 1 ? "at normal pressure" : `pressed together to ${k} times this density`}. What is the N in the formula for the index, in units of 10²⁵?`,
            value, unit: "× 10²⁵",
            why: `N counts electrons, not molecules: ${k === 1 ? "" : `${k} × `}2.7 × ${each} = ${num(value)}, in units of 10²⁵.`,
            wrong: [
              [2.7 * k, `Those are the molecules. Each one brings ${each} electrons, and every electron answers.`, "part-only", k === 1 ? "2.7 molecules, in units of 10²⁵" : `${k} × 2.7 = ${num(2.7 * k)}`],
              ...(k > 1 ? [[2.7 * each, `That is for normal pressure. Now there are ${k} times as many in the same room.`, "part-only", `2.7 × ${each} = ${num(2.7 * each)}`] as Wrong] : [[2.7 / each, "Each molecule brings several electrons, so there are more electrons than molecules.", "upside-down", `2.7 / ${each} = ${num(2.7 / each)}`] as Wrong, [each, "That is the number in one molecule. How many molecules are there?", "part-only", `${each} electrons`] as Wrong]),
              [value * each, `Count the ${each} electrons only once.`, "square-forgotten", `2.7 × ${each}²`],
            ],
            hint: "What does N count: molecules or electrons?",
            solution: ["Light shakes electrons, and each of them sends its own wave. So N is the number of electrons in each cubic meter.", `Molecules: ${k === 1 ? "2.7" : `${k} × 2.7 = ${num(2.7 * k)}`}, in units of 10²⁵.`, `Each brings ${each} electrons: ${num(2.7 * k)} × ${each} = ${num(value)}.`, `So N = ${num(value)} × 10²⁵.`],
            sense: "Not all of these electrons are held equally tightly. The innermost ones hardly take part, so a real gas has a somewhat smaller index than such a count suggests.",
            proof: () => { let count = 0; for (let i = 0; i < 27; i++) for (let e = 0; e < each; e++) count += 0.1; return count * k; },
          });
        }
        const [name, thin, light, heavy, real] = r.pick([["water", 0.254, 0.804, 1000, 1.33], ["nitrogen", 0.298, 1.25, 807, 1.2], ["oxygen", 0.271, 1.43, 1141, 1.22], ["argon", 0.283, 1.78, 1396, 1.23], ["hydrogen", 0.139, 0.09, 71, 1.11], ["helium", 0.035, 0.179, 125, 1.025], ["ammonia", 0.376, 0.771, 682, 1.33], ["neon", 0.067, 0.9, 1207, 1.09], ["methane", 0.444, 0.717, 423, 1.27], ["krypton", 0.427, 3.75, 2413, 1.3], ["xenon", 0.702, 5.89, 2942, 1.39], ["chlorine", 0.773, 3.21, 1563, 1.38]] as const), value = (thin * heavy) / light / 1000, whole = r.chance(0.5);
        return sum(r, {
          question: `${name === "water" ? "Worked out for 0 °C and normal pressure, water vapor" : `As a gas at 0 °C and normal pressure, ${name}`} has n − 1 = ${thin} thousandths, and a cubic meter of it weighs ${num(light)} kg. As a liquid, a cubic meter weighs ${num(heavy)} kg. Say that each molecule answers the light just as before. What should ${whole ? "n − 1" : "the index minus 1"} then be for the liquid, as a plain number?`,
          value,
          why: `In the liquid there are ${num(heavy)} / ${num(light)} = ${fine(heavy / light)} times as many molecules in each cubic meter. So n − 1 is ${fine(heavy / light)} × ${thin} thousandths = ${num(value)}.`,
          wrong: [
            [(thin * light) / heavy / 1000, "Denser stuff must have a larger effect. The ratio of the weights is turned over.", "upside-down", `${thin} × ${num(light)} / ${num(heavy)}`],
            [value * 1000, "That is in thousandths. As a plain number it is a thousand times smaller.", "units", `${thin} × ${fine(heavy / light)} = ${num(value * 1000)}`],
            [(thin * heavy) / 1000, `You multiplied by ${num(heavy)} alone. A cubic meter of the gas does not weigh 1 kg but ${num(light)} kg.`, "part-only", `${thin} × ${num(heavy)} = ${num(thin * heavy)} thousandths, or ${num((thin * heavy) / 1000)}`],
            [heavy / light, "That is how many times denser the liquid is. n − 1 of the gas has to be multiplied by it.", "another-question", `${num(heavy)} / ${num(light)} = ${fine(heavy / light)}`],
          ],
          hint: "How many times as many molecules are in each cubic meter of the liquid? The weights tell you.",
          solution: ["The molecules are the same, only packed more closely. So their number grows with the weight of a cubic meter.", `${num(heavy)} / ${num(light)} = ${fine(heavy / light)} times as many.`, `n − 1 grows by the same factor: ${fine(heavy / light)} × ${thin} = ${num(value * 1000)} thousandths, or ${num(value)}.`],
          sense: `So n should be about ${num(1 + value)}, and ${real} is measured.${Math.abs(real - 1 - value) < 0.012 ? " That is very good for so simple a count." : " In a dense liquid the molecules also feel each other's waves, and a later lesson adds that."}`,
          proof: () => { let late = 0; const layers = 1000; for (let i = 0; i < layers; i++) late += (thin / 1000 / light) * (heavy / layers); return late; },
        });
      }
      const N = 2.7e25 * each, top = (N * PULL) / 2;
      if (r.chance(0.45)) {
        const square = top / (tenths / 1000), own = Math.sqrt(square), value = ((2 * Math.PI * C) / own) * 1e9;
        return sum(r, {
          question: `At 0 °C and normal pressure ${gas} holds ${power(N)} electrons in each cubic meter, and n − 1 is ${tenths} thousandths for light of long waves, so that ω² can be left out. If all its electrons had one rhythm, to which wavelength would it belong, in nm? (q²/(ε₀ m) = 3,200 and c = 3 × 10⁸ m/s.)`,
          value, unit: "nm",
          why: `ω₀² = N × 1,600 / (n − 1) = ${power(square)}, so ω₀ = ${power(own)}. Then λ₀ = 2π c / ω₀ = ${num(value)} nm.`,
          wrong: [
            [value / (2 * Math.PI), "You left out the 2π. ω counts radians, and a full turn has 6.28 of them.", "units", `c / ω₀ = ${num(value / (2 * Math.PI))} nm`],
            [value * Math.sqrt(each), `You put in the molecules. Each one brings ${each} electrons.`, "part-only", `N = 2.7 × 10²⁵`],
            [value / Math.SQRT2, "You left out the 2 below the line. The sheet sends to both sides, and only half goes your way.", "part-only", `ω₀² = N × 3,200 / (n − 1)`],
            ...(Math.floor(Math.log10(square)) % 2 === 1 ? [[value * Math.sqrt(10), `The power of ten was not even when you took the root. Write ${power(square)} as ${num(square / 10 ** (Math.floor(Math.log10(square)) - 1))} × 10${raised(Math.floor(Math.log10(square)) - 1)} first.`, "units", `${num(value * Math.sqrt(10))} nm`] as Wrong] : []),
            [value / each, "You multiplied by the electrons of a molecule once more. They are already in N.", "part-only", `${num(value / each)} nm`],
          ],
          hint: "Solve n − 1 = N × 3,200 / (2 ω₀²) for ω₀². Then the root, and then the wavelength 2π c / ω₀.",
          solution: [
            "Without ω² the formula reads n − 1 = N q² / (2 ε₀ m ω₀²).",
            `The top is ${power(N)} × 3,200 / 2 = ${power(top)}.`,
            `ω₀² = ${power(top)} / ${par(tenths / 1000)} = ${power(square)}, and the root is ω₀ = ${power(own)} in each second.`,
            `λ₀ = 2π c / ω₀ = 2π × 3 × 10⁸ / (${power(own)}) = ${num(value)} nm.`,
          ],
          sense: "That is far in the ultraviolet. So the gas is clear for all visible light, as it should be, and it begins to swallow light only at very short waves.",
          proof: () => solve((l) => { const w = (2 * Math.PI * C) / (l * 1e-9); return tenths / 1000 - (N * PULL) / (2 * w * w); }, 10, 400) ,
        });
      }
      const own = r.pick([60, 70, 80, 90, 100, 110, 120, 150]), l = r.pick([240, 300, 400, 450, 500, 550, 600, 650]), e = r.pick([2, 4, 6, 8, 10, 12, 14]), k = r.pick([1, 1, 2, 5]), all = 2.7e25 * e * k, upper = (all * PULL) / 2, w0 = ((2 * Math.PI * C) / own) * 1e9, w = ((2 * Math.PI * C) / l) * 1e9, below = w0 * w0 - w * w, value = (upper / below) * 1000;
      if (value > 8 || value < 0.02) return null;
      return sum(r, {
        question: `A gas holds ${power(all)} electrons in each cubic meter. Their own rhythm belongs to ultraviolet light of ${own} nm. What is n − 1 for light of ${l} nm, in thousandths? (q²/(ε₀ m) = 3,200 and c = 3 × 10⁸ m/s.)`,
        value, unit: "thousandths",
        why: `The top is ${power(upper, 4)}. The bottom is ω₀² − ω² = ${power(w0 * w0, 4)} − ${power(w * w, 4)} = ${power(below, 4)}. Their ratio is ${num(value)} thousandths.`,
        wrong: [
          [2 * value, "You left out the 2 below the line.", "part-only", `N × 3,200 / (ω₀² − ω²) = ${num(2 * value)} thousandths`],
          [value * 4 * Math.PI ** 2, "You used the cycles in each second. In the formula stands ω, and that is 2π times as much.", "units", `(c/λ₀)² − (c/λ)² below the line`],
          [value / 10, "The method is right, but one power of ten was lost. Do the exponents in a line of their own.", "units", `${num(value / 10)} thousandths`],
          [(1000 * upper) / (w * w), "You used only the rhythm of the light. What counts is how far it is from the electrons' own rhythm.", "part-only", `${power(upper, 4)} / (${power(w * w, 4)})`],
          [(1000 * upper) / (w0 - w) ** 2, "Square each of the two first, and then subtract. The square of a difference is something else.", "square-forgotten", `(ω₀ − ω)² below the line`],
        ],
        hint: "First N × 3,200 / 2. Then ω = 2π c / λ for both, square each, and subtract.",
        solution: [
          `The top: ${power(all)} × 3,200 / 2 = ${power(upper, 4)}.`,
          `The electrons: ω₀ = 2π × 3 × 10⁸ / (${own} × 10⁻⁹) = ${power(w0, 4)}, and its square is ${power(w0 * w0, 4)}.`,
          `The light: ω = 2π × 3 × 10⁸ / (${l} × 10⁻⁹) = ${power(w, 4)}, and its square is ${power(w * w, 4)}.`,
          `The bottom: ${power(w0 * w0, 4)} − ${power(w * w, 4)} = ${power(below, 4)}.`,
          `n − 1 = ${power(upper, 4)} / (${power(below, 4)}) = ${num(value / 1000)}, or ${num(value)} thousandths.`,
        ],
        sense: `The light's own ω² is only ${num((100 * w * w) / (w0 * w0), 2)} percent of the electrons'. ${own / l > 0.25 ? "Here it already counts a little." : "So it hardly matters here."}`,
        // Push one electron on its spring in small steps, and take the answer of the whole sheet from how far it swings.
        proof: () => 1000 * ((all * PULL) / 2) * (swing(own / l) / (w0 * w0)),
      });
    },
  },
  {
    id: "own-rhythm", name: "Close to the electrons' own rhythm",
    spot: "Colors are compared: which one is bent more, which one is swallowed, what is clear, and what happens beyond the rhythm of the electrons.",
    teach: [
      "Hold a child's swing by its chain and push at different rhythms. Slowly, the swing follows a little. The closer you come to its own rhythm, the farther it goes. Just in its rhythm it takes up all the work that you can give. Beyond it, it moves against your hand, and hardly at all.",
      "In glass and water the electrons' own rhythm is in the ultraviolet, faster than any visible light. Blue is closer to it than red. So blue shakes the electrons harder, is held back more, and is bent more. That is the rainbow of a prism.",
      "Just at a rhythm the material swallows the light, for there the reply comes half a cycle late and takes away from the beam. So a material is clear for all light that is far from its rhythms, and dark for light that hits one. A thin gas has very sharp rhythms, and it cuts thin dark lines into the rainbow.",
      "Heavier things on springs of the same kind have slower rhythms, with the root of the mass. That is why whole atoms in glass have theirs in the infrared, far below the electrons.",
    ],
    see: {
      demo: { plot: "dispersion" },
      guess: "Below the electrons' own rhythm the index rises toward it. What do you expect just at 1, where the light has the same rhythm, and beyond it? Then lower the drag from 0.3 to 0.2 and guess what happens to the hump of the absorption.",
      saw: "The curve shows n − 1, so 0 there means n = 1. The index rises, falls steeply through 1 around the natural rhythm, and comes out below 1. The absorption is large only there. With drag 0.2 its peak grows from 3.3 to 5, and it gets narrower. Little drag makes sharp lines, as in a thin gas.",
    },
    plan: [
      "Find the material's natural rhythms. In glass and water they lie in the ultraviolet and in the infrared.",
      "Remember that shorter waves shake faster.",
      "Light below the rhythm: n above 1, and the closer it is, the larger.",
      "Light just at the rhythm is swallowed. Light above it has n below 1.",
    ],
    say: {
      ask: "Glass is clear for the light that we see, but a heat camera cannot look through a window. How can the same glass be both?",
      points: ["Glass swallows light only close to one of its own rhythms", "Its electrons have theirs in the ultraviolet", "Its atoms are much heavier, so theirs are much slower, in the infrared", "Visible light lies in the gap between them"],
      model: "Glass takes up light only when the light shakes in one of the rhythms that the glass has itself. The light electrons swing fast, in the rhythm of ultraviolet light. The heavy atoms swing slowly, in the rhythm of infrared light. Visible light lies between the two, far from both, and passes. The heat camera sees infrared, and that is just what the atoms of the glass take up. For its light a window is as dark as a wall.",
    },
    step: "Through the resonance",
    before: { lesson: "resonance", what: "that a swing grows when the push comes close to its own rhythm, and turns against the push beyond it" },
    make: (r, level): Made | null => {
      /** n − 1 for a color, in any unit, from a swinging electron with its rhythm at `own` nm. */
      const answer = (own: number, l: number) => swing(own / l);
      if (level === 1) {
        if (r.chance(0.6)) {
          const three = r.some(COLORS, 3).toSorted((a, b) => a[1] - b[1]), most = r.chance(0.6), [name, l] = most ? three[0] : three[2], other = most ? three[2] : three[0], mixed = r.shuffle(three).map(([c]) => c), [thing, word] = r.pick([["a glass prism", "bent"], ["a prism filled with water", "bent"], ["the edge of a thick lens", "bent"], ["a cut diamond", "bent"], ["a raindrop", "bent"], ["a thick glass plate, straight through", "delayed"]] as const);
          return say({
            question: `${capital(mixed[0])}, ${mixed[1]} and ${mixed[2]} light go through ${thing}. Which of the three is ${word} the ${most ? "most" : "least"}?`,
            right: [capital(name), `It shakes the ${most ? "fastest" : "slowest"} of the three, so it is ${most ? "closest to" : "farthest from"} the electrons' own rhythm in the ultraviolet.`],
            wrong: [
              [capital(other[0]), `With a grating it would be so, for there the longest waves go farthest. Here the electrons' reply counts, and ${other[0]} is ${most ? "farthest from" : "closest to"} their rhythm.`, "prism-or-grating", `${other[0]} has the ${most ? "longest" : "shortest"} waves`],
              [capital(three[1][0]), "Its rhythm lies between the other two, and so does its delay.", "another-question", "the one in between"],
              ["All three alike", "Each wave goes at c, that is right. But the electrons answer each color differently, and their reply makes the delay.", "not-choosy", "all light goes at c"],
            ],
            solution: ["The electrons in clear things have their own rhythm in the ultraviolet, faster than any visible light.", "The closer the light is to it, the harder they swing, and the larger is n.", `Of these three, ${name} with ${l} nm shakes the ${most ? "fastest" : "slowest"}. So it is ${word} the ${most ? "most" : "least"}.`],
            sense: "In a rainbow made by a prism, violet is always at the end that is bent farthest.",
            proof: () => capital(three.toSorted((a, b) => (most ? -1 : 1) * (answer(90, a[1]) - answer(90, b[1])))[0][0]),
          });
        }
        const [gas, l, color] = r.pick([["sodium vapor", 589, "yellow"], ["glowing-hot hydrogen", 656, "red"], ["barium vapor", 554, "green"], ["lithium vapor", 671, "red"], ["cesium vapor", 455, "blue"], ["calcium vapor", 423, "violet"], ["rubidium vapor", 420, "violet"], ["strontium vapor", 461, "blue"], ["indium vapor", 410, "violet"]] as const), lamp = r.pick(["the light of a bulb", "sunlight", "the white light of an arc lamp", "the light of a white-hot wire"]);
        return say({
          question: `${capital(gas)} has a strong natural rhythm at ${l} nm. You send ${lamp} through a tube of it and then through a prism. What do you see?`,
          right: [`The rainbow with a thin dark line in the ${color}`, "Only there do the electrons swing strongly, and their reply comes half a cycle late. It takes this color out of the beam."],
          wrong: [
            [`Only a thin ${color} line`, `The gas answers most strongly to this ${color}, that is right. But the reply works against the beam and weakens it.`, "answer-adds", "a strong reply, much light"],
            ["The whole rainbow, a little darker everywhere", "The other colors are far from its rhythm, so they pass with hardly any loss.", "not-choosy", "something in the way dims all the light"],
          ],
          solution: ["White light holds all colors. The gas has its own rhythm at one of them.", "The other colors shake the electrons only a little, and nearly nothing is lost.", `At ${l} nm the electrons take up energy, and their wave is opposite to the light. There a thin dark line is missing from the rainbow.`],
          sense: "Astronomers find such lines in the light of the stars, and they tell which atoms are there.",
          proof: () => { const left = (x: number) => { const a = 1 - (l / x) ** 2, b = 0.001; return 1 - (0.9 * b * b) / (a * a + b * b); }; return left(l) < 0.2 && left(l * 1.05) > 0.99 ? `The rainbow with a thin dark line in the ${color}` : "The whole rainbow, a little darker everywhere"; },
        });
      }
      if (level === 2) {
        if (r.chance(0.55)) {
          const [glass, own, base] = r.pick([["common window glass", 90, 0.514], ["common window glass", 100, 0.514], ["heavy glass", 130, 0.7], ["heavy glass", 140, 0.75], ["quartz glass", 90, 0.456], ["plexiglass", 105, 0.488], ["a clear crystal", 120, 0.6], ["a clear crystal", 150, 0.8]] as const), [l1, l2] = r.pick([[656, 486], [656, 434], [650, 450], [700, 420], [589, 405], [656, 404]] as const), q1 = 1 - (own / l1) ** 2, q2 = 1 - (own / l2) ** 2, factor = q1 / q2, value = (base * (factor - 1)) * 1000;
          if (value < 3) return null;
          return sum(r, {
            question: `For ${glass} n − 1 is ${base} in light of ${l1} nm. Take one natural rhythm for its electrons, at ${own} nm in the ultraviolet. By how much is n larger for light of ${l2} nm, in thousandths?`,
            value, unit: "thousandths",
            why: `ω₀² − ω² falls from ${fine(q1)} to ${fine(q2)} of ω₀². So n − 1 grows by the factor ${fine(factor)}, from ${base} to ${fine(base * factor)}.`,
            wrong: [
              [((1 + base) * (factor - 1)) * 1000, "You let the whole n grow. The factor belongs to n − 1, for the 1 is empty space.", "whole-not-extra", `${num(1 + base)} × ${fine(factor)} − ${num(1 + base)}`],
              [base * ((1 - own / l1) / (1 - own / l2) - 1) * 1000, "The formula has the squares of the rhythms in it. Square the ratios of the wavelengths first.", "square-forgotten", `1 − ${own}/${l1} and 1 − ${own}/${l2}, without squares`],
              [base * (l1 / l2 - 1) * 1000, "n − 1 does not go evenly with the rhythm. What counts is how near it is to the electrons' own.", "part-only", `${base} × ${l1} / ${l2} − ${base}`],
              [base * factor * 1000, "That is the new n − 1. The question asks how much it has grown.", "another-question", `${base} × ${fine(factor)} = ${fine(base * factor)}`],
            ],
            hint: "ω/ω₀ is the ratio of the wavelengths turned around. Work out 1 − (ω/ω₀)² for both colors.",
            solution: [
              `Shorter waves shake faster, so ω/ω₀ is ${own} / ${l1} = ${fine(own / l1)} for the first color and ${own} / ${l2} = ${fine(own / l2)} for the second.`,
              `ω₀² − ω² is then ${fine(q1)} and ${fine(q2)} of ω₀².`,
              `It stands below the line. So n − 1 grows by ${fine(q1)} / ${fine(q2)} = ${fine(factor)}, from ${base} to ${fine(base * factor)}.`,
              `That is ${num(value)} thousandths more.`,
            ],
            sense: "It is a small difference, but it is enough to spread white light into a rainbow.",
            proof: () => 1000 * base * (answer(own, l2) / answer(own, l1) - 1),
          });
        }
        const [thing, uv, ir] = r.pick([["Window glass", 100, 10000], ["Quartz glass", 90, 9000], ["Water", 80, 2900], ["A salt crystal", 110, 60000], ["Fluorite, a clear crystal,", 110, 38000], ["Clear plastic", 120, 3400]] as const), lights = [["ultraviolet light of 100 nm", 100], ["ultraviolet light of 85 nm", 85], ["violet light of 400 nm", 400], ["green light of 550 nm", 550], ["red light of 650 nm", 650], ["infrared light of 1,000 nm", 1000], ["infrared light of 3,000 nm", 3000], ["infrared light of 5,200 nm", 5200], ["infrared light of 9,500 nm", 9500], ["infrared light of 35,000 nm", 35000], ["infrared light of 55,000 nm", 55000]] as const;
        const lost = (l: number) => [uv, ir].some((o) => Math.abs(l / o - 1) < 0.2), free = (l: number) => l > 2 * uv && l < 0.25 * ir;
        const gone = r.shuffle(lights.filter(([, l]) => lost(l))), pass = r.shuffle(lights.filter(([, l]) => free(l))), one = gone[0];
        if (!one || pass.length < 3) return null;
        const names = r.shuffle([one, ...pass.slice(0, 3)]).map(([t]) => t);
        return say({
          question: `${thing} has two strong natural rhythms: that of its electrons at ${uv} nm, and that of its atoms at ${num(ir)} nm. You send in ${names[0]}, ${names[1]}, ${names[2]} and ${names[3]}. Which of them does not get through?`,
          right: [capital(one[0]), `It is close to ${Math.abs(one[1] / uv - 1) < 0.2 ? "the rhythm of the electrons" : "the rhythm of the atoms"}. The reply is strong there and takes the light out of the beam.`],
          wrong: pass.slice(0, 3).map(([t, l]): [string, string, string, string] => [capital(t), l > 700 ? "It is far from both rhythms, so hardly anything answers. That we cannot see it does not matter." : "It is far from both rhythms, and it passes nearly without loss.", "not-choosy", `${num(l)} nm, next to ${uv} and ${num(ir)} nm`]),
          solution: ["Light is swallowed only close to a natural rhythm of the material.", `Compare each wavelength with ${uv} nm and with ${num(ir)} nm.`, `Only ${one[0]} comes close to one of them. All the others lie far off and pass.`],
          sense: "Whether something is clear is a question about a color and a material together. Nothing is clear for all light.",
          proof: () => { const taken = (l: number) => [uv, ir].reduce((all, o) => { const q = o / l, a = 1 - q * q, b = 0.1 * q; return all + b / (a * a + b * b); }, 0); return capital([one, ...pass.slice(0, 3)].toSorted((a, b) => taken(b[1]) - taken(a[1]))[0][0]); },
        });
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [gas, l] = r.pick([["Sodium vapor", 589], ["Lithium vapor", 671], ["Calcium vapor", 423], ["Cesium vapor", 852], ["Strontium vapor", 461], ["Barium vapor", 554], ["Indium vapor", 410]] as const), away = r.pick([3, 5, 8, 10, 15, 20]), shorter = r.chance(0.5), other = shorter ? l - away : l + away, both = l + (shorter ? away : -away);
        const above = "n is a little above 1, so its crests come late", below = "n is a little below 1, so its crests come early";
        return say({
          question: `${gas} has a strong natural rhythm at ${l} nm. Light of ${other} nm goes through it, just far enough from the rhythm not to be swallowed. What is n for this light, as far as this rhythm makes it?`,
          right: [shorter ? below : above, shorter ? `${other} nm is shorter than ${l} nm, so this light shakes faster than the electrons like to go. They move against the push, and their wave comes early.` : `${other} nm is longer than ${l} nm, so this light shakes more slowly than the electrons' own rhythm. They follow the push, and their wave comes late.`],
          wrong: [
            [shorter ? above : below, shorter ? "That is for light slower than the rhythm, as in glass. Shorter waves shake faster." : "That is for light faster than the rhythm. Longer waves shake more slowly.", "wrong-side", `${other} nm is ${shorter ? "less" : "more"} than ${l} nm, taken for a ${shorter ? "slower" : "faster"} rhythm`],
            ["n is exactly 1, because the gas is so thin", "Even a thin gas answers strongly this close to its rhythm. That is just where it can be measured well.", "part-only", "few atoms, no effect"],
          ],
          solution: [`Compare the rhythms. Shorter waves shake faster, so light of ${other} nm is ${shorter ? "faster" : "slower"} than the electrons' own rhythm at ${l} nm.`, `So ω₀² − ω² is ${shorter ? "below" : "above"} zero.`, `It stands below the line in n − 1. So n is ${shorter ? "below 1, and the crests come early" : "above 1, and the crests come late"}.`],
          sense: `For light of ${both} nm, on the other side of the rhythm, it is just the other way around.`,
          proof: () => (swing(l / other) > 0 ? above : below),
        });
      }
      if (kind === 1) {
        const [glass, red, blue] = r.pick([["common glass", 1.514, 1.522], ["heavy glass", 1.715, 1.738], ["heavy glass", 1.645, 1.661], ["water between thin panes of glass", 1.331, 1.337], ["quartz glass", 1.456, 1.463], ["plexiglass", 1.488, 1.497]] as const), wedge = r.pick([2, 3, 4, 5, 6, 7]), far = r.pick([1, 2, 3, 4, 5, 8, 10]), gap = blue - red, value = (gap * wedge * far * 100) / 57.3;
        return sum(r, {
          question: `A thin wedge of ${glass} with an angle of ${wedge}° turns a beam by (n − 1) × ${wedge}°. For red light n is ${red}, and for blue light it is ${blue}. White light goes through and falls on a wall ${far} m away. How far apart are red and blue there, in cm? (One radian is 57.3°.)`,
          value, unit: "cm",
          why: `The two are turned by angles that differ by ${num(gap)} × ${wedge}° = ${num(gap * wedge)}°. Over ${far} m that makes ${num(value)} cm.`,
          wrong: [
            [((red - 1) * wedge * far * 100) / 57.3, "That is how far the red light is moved from the straight path. The blue one is moved nearly as far, and only the difference counts.", "another-question", `${num(red - 1)} × ${wedge}° = ${num((red - 1) * wedge)}°`],
            [value * 57.3, "You took the angle in degrees for radians.", "units", `${num(gap * wedge)} × ${far * 100} = ${num(value * 57.3)}`],
            [value / 100, "The wall is given in meters, and the answer should be in centimeters.", "units", `${num(gap * wedge)} / 57.3 × ${far} = ${num(value / 100)}`],
            [(gap * far * 100) / 57.3, `You left out the angle of the wedge. It counts ${wedge} times.`, "part-only", `${num(gap)}° in place of ${num(gap * wedge)}°`],
          ],
          hint: "By how much do the two angles differ? Turn it into radians and multiply by the distance.",
          solution: [`Red is turned by ${num(red - 1)} × ${wedge}°, and blue by ${num(blue - 1)} × ${wedge}°.`, `The difference is ${num(gap)} × ${wedge}° = ${num(gap * wedge)}°. In radians that is ${num(gap * wedge)} / 57.3 = ${fine((gap * wedge) / 57.3)}.`, `On a wall ${far * 100} cm away it makes ${far * 100} × ${fine((gap * wedge) / 57.3)} = ${num(value)} cm.`],
          sense: "Blue lies farther from the straight path than red. A lens has the same fault at its rim, and good cameras combine two kinds of glass to undo it.",
          proof: () => far * 100 * (Math.tan(((blue - 1) * wedge) / 57.3) - Math.tan(((red - 1) * wedge) / 57.3)),
        });
      }
      const own = r.pick([80, 90, 100, 110, 120, 150]), root = r.pick([120, 150, 160, 170, 180, 200, 220, 250]), stiff = r.pick([1, 1, 4]), value = ((own * root) / Math.sqrt(stiff)) / 1000;
      return sum(r, {
        question: `In a clear crystal the electrons have a natural rhythm that belongs to light of ${own} nm. Whole atoms in it are ${num(root * root)} times as heavy as an electron, and the springs that hold them are ${stiff === 1 ? "just as stiff" : `${stiff} times as stiff`}. To which wavelength does the atoms' rhythm belong, in thousandths of a millimeter? (The rhythm goes with √(k/m).)`,
        value, unit: "thousandths of a mm",
        why: `√${num(root * root)} = ${root}, so the atoms swing ${stiff === 1 ? `${root} times slower` : `${root} / ${Math.sqrt(stiff)} = ${num(root / Math.sqrt(stiff))} times slower`}. The wave is longer by the same factor: ${num(value * 1000)} nm, or ${num(value)} thousandths of a millimeter.`,
        wrong: [
          [((own * root * root) / stiff) / 1000, "You left out the root. A weight 4 times as heavy still swings half as fast.", "square-forgotten", `${own} nm × ${num((root * root) / stiff)}`],
          [((own / root) * Math.sqrt(stiff)) / 1000, "Heavy things swing more slowly, and a slow rhythm belongs to long waves.", "upside-down", `${own} / ${num(root / Math.sqrt(stiff))} = ${num((own / root) * Math.sqrt(stiff))} nm`],
          ...(stiff === 1 ? [] : [[(own * root) / 1000, "You left out the stiffer spring. It makes the rhythm faster again.", "part-only", `${own} × ${root} = ${num(own * root)} nm`] as Wrong]),
          [value * 1000, "That is in nanometers. A thousandth of a millimeter holds 1,000 of them.", "units", `${num(value * 1000)} nm`],
        ],
        hint: "How many times slower does the heavy thing swing? A rhythm that much slower belongs to a wave that much longer.",
        solution: [`The rhythm goes with √(k/m). The mass is ${num(root * root)} times as large, and its root is ${root}.`, stiff === 1 ? `So the atoms swing ${root} times slower than the electrons.` : `The spring is ${stiff} times as stiff, and its root is ${Math.sqrt(stiff)}. So the atoms swing ${root} / ${Math.sqrt(stiff)} = ${num(root / Math.sqrt(stiff))} times slower.`, "Light of a slower rhythm has longer waves, by the same factor.", `${own} nm × ${num(root / Math.sqrt(stiff))} = ${num(value * 1000)} nm, and that is ${num(value)} thousandths of a millimeter.`],
        sense: "That is infrared light, far beyond red. Between the two rhythms lies a wide gap in which the crystal is clear.",
        // Let both swing freely in small steps and time a quarter of a swing.
        proof: () => { const time = (k: number, m: number) => { const about = Math.sqrt(m / k); return moving({ x: 1 }, (b) => [-(k / m) * b.x, 0], (b) => b.x <= 0, about / 2000).t; }; return (own * time(stiff, root * root)) / time(1, 1) / 1000; },
      });
    },
  },
  {
    id: "free-electrons", name: "Free electrons and an index below 1",
    spot: "Radio waves meet the electrons high in the air, or X-rays meet any matter. Nothing holds the electrons back there, and n is a little below 1.",
    teach: [
      "Lay a ball on smooth ice and tie nothing to it. Pull it to and fro with a soft rubber band. While you pull to the right it speeds up to the right, but at that moment it is still on the left and only just being stopped there. It is always on the other side from where you pull. A free electron does the same with light.",
      "So its reply is turned over, compared with an electron in glass. It comes a quarter of a cycle early, and the crests of the sum come early. That is n below 1.",
      "How much? Take the formula and leave out the spring, ω₀ = 0. What is left is 1 − n = N × 1,600 / ω². Shake twice as fast, and the electron has half the time to get going and half the time to travel. It swings only a quarter as far. So the effect falls with the square of the frequency.",
      "For X-rays every electron is as good as free. They shake so fast that the springs of the atoms hardly matter. But ω² is then so huge that n lies below 1 by only a few millionths.",
    ],
    see: {
      demo: { plot: "lag" },
      guess: "A free electron has no rhythm of its own, so every push is far above it. Set the damping to 0.05 and look at the right end of the curve, at 2.5 times the natural frequency. How far does the motion run behind the push there?",
      saw: "By nearly 180°, half a cycle. The thing moves right when you push left. Far on the left of the graph it was 0°, in step. That is the difference between an electron in glass and a free one, and it turns late crests into early ones.",
    },
    plan: [
      "Leave out ω₀. For a free electron, or for X-rays, it does not count.",
      "Work with 1 − n = N × 1,600 / ω², where ω is 2π times the frequency.",
      "If only the frequency changes, use the square: twice the frequency, a quarter of the effect.",
      "If only the number of electrons changes, the effect changes evenly.",
    ],
    say: {
      ask: "Why do long radio waves come back from high in the sky, while the short waves of a satellite go right through?",
      points: ["High up there are free electrons, and they make n smaller than 1", "The effect goes with one over the square of the frequency", "Short waves shake so fast that the electrons hardly move", "Long waves shake slowly, n drops far below 1, and the wave bends back"],
      model: "High above us there are free electrons, and any radio wave shakes them. A long wave shakes slowly, so in each half cycle an electron has time to swing far, and it sends a strong reply. That bends the wave more and more until it comes back down. The short waves of a satellite shake a hundred times faster. The electrons hardly begin to move before the push turns around, so their reply is ten thousand times weaker, and the wave goes straight through.",
    },
    step: "Free electrons, high above us",
    before: { lesson: "resonance", what: "that a weight pushed much faster than its own rhythm moves against the push, and only a little" },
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
            question: `High in the air, ${r.pick(m > 1 ? ["before sunrise", "at the end of the night", "early in the morning"] : ["at noon", "in the afternoon", "before sunset"])}, n is ${many(start, "thousandth")} below 1 for radio waves of ${f} MHz. Some hours later there are ${what} free electrons in each cubic meter. How far below 1 is n now for the same waves, in thousandths?`,
            value: start * m, unit: "thousandths",
            why: `Each free electron adds its share, so 1 − n goes evenly with their number: ${m} × ${start} = ${num(start * m)}.`,
            wrong: [
              [start * m * m, "The square belongs to the frequency. The number of electrons counts evenly.", "square-forgotten", `${start} × ${m}² = ${num(start * m * m)}`],
              [start / m, m > 1 ? "More electrons must have a larger effect." : "Fewer electrons must have a smaller effect.", "upside-down", `${start} / ${m} = ${num(start / m)}`],
              [start, "The waves are the same, but there are not equally many electrons to answer them.", "part-only", `${start}, as before`],
            ],
            hint: "How does the reply change when there are more electrons, or fewer?",
            solution: ["Every free electron in the way sends its own small wave, and they all add up.", `There are ${what} now.`, `So 1 − n is ${m} × ${start} = ${num(start * m)} thousandths.`],
            sense: m > 1 ? "During the day the Sun's rays knock more and more electrons free up there." : "After dark the electrons find their atoms again, and there are fewer of them. That is why far radio stations sound different at night.",
            proof: () => { let all = 0; for (let i = 0; i < 100; i++) all += (start / 100) * m; return all; },
          });
        }
        return sum(r, {
          question: `High in the air n is ${many(start, "thousandth")} below 1 for radio waves of ${f} MHz. How far below 1 is it for waves of ${num(f * k)} MHz, in thousandths?`,
          value: start / (k * k), unit: "thousandths",
          why: `For free electrons 1 − n goes as one over the square of the frequency. The frequency is ${k < 1 ? "half" : `${k} times`} as large, so the effect is ${start} / ${num(k * k)} = ${num(start / (k * k))}.`,
          wrong: [
            [start / k, "You left out the square. A faster push gives the electron less time to speed up and less time to travel.", "square-forgotten", `${start} / ${k} = ${num(start / k)}`],
            [start * k * k, "A faster push moves the electrons less, so the effect must get smaller when the frequency rises.", "upside-down", `${start} × ${num(k * k)} = ${num(start * k * k)}`],
            [start, "The electrons are the same, but they answer a faster push more weakly.", "part-only", `${start}, as before`],
          ],
          hint: "In 1 − n = N × 1,600 / ω² the frequency stands below the line, with its square.",
          solution: ["A free electron has no spring, so only the rhythm of the push counts. The formula is 1 − n = N × 1,600 / ω².", `The frequency is ${k < 1 ? "half" : `${k} times`} as large, and its square is ${k < 1 ? "a quarter" : `${num(k * k)} times`} as large.`, `So 1 − n is ${start} / ${num(k * k)} = ${num(start / (k * k))} thousandths.`],
          sense: k > 1 ? "The higher the frequency, the less a wave notices the electrons. Satellites use very high ones for this reason." : "Going down in frequency, the effect grows quickly. Long waves are bent so much that they come back to the ground.",
          // How far does a free thing swing when it is pushed to and fro? Move it in small steps for half a cycle and measure the way.
          proof: () => { const way = (q: number) => moving({}, (b) => [Math.cos(q * b.t), 0], (b) => b.t >= Math.PI / q - 1e-9, Math.PI / q / 2000).x; return (start * way(k)) / way(1); },
        });
      }
      if (level === 2) {
        if (r.chance(0.55)) {
          const a = r.pick([1, 2, 3, 5, 8]), p = r.pick([10, 11, 12]), N = a * 10 ** p, f = r.pick([20, 30, 50, 80, 100, 150, 200, 400]), w = 2 * Math.PI * f * 1e6, value = ((N * PULL) / 2 / (w * w)) * 1e6;
          if (value > 20000 || value < 5 || N > 4e12) return null;
          return sum(r, {
            question: `In a layer high above the Earth there are ${power(N)} free electrons in each cubic meter. How far below 1 is n there for radio waves of ${f} MHz, in millionths? (q²/(ε₀ m) = 3,200, and ω = 2π × the frequency.)`,
            value, unit: "millionths",
            why: `The top is ${power(N)} × 1,600 = ${power(N * 1600)}, and ω² is ${power(w * w, 4)}. Their ratio is ${num(value)} millionths.`,
            wrong: [
              [value * 4 * Math.PI ** 2, "You used the frequency itself. In the formula stands ω, and that is 6.28 times as much.", "units", `${power(N * 1600)} / (${f} × 10⁶)²`],
              [2 * value, "You left out the 2 below the line.", "part-only", `${power(N)} × 3,200 / ω²`],
              [value / 10, "The method is right, but one power of ten was lost. Do the exponents in a line of their own.", "units", `${num(value / 10)} millionths`],
              [value / 1000, "Those are thousandths. The question asks for millionths.", "units", `${num(value / 1000)} thousandths`],
            ],
            hint: "1 − n = N × 3,200 / (2 ω²). First ω = 2π × the frequency in cycles a second (2π is 6.28), then its square.",
            solution: [
              "Free electrons have no rhythm of their own, so ω₀ is 0 and 1 − n = N × 3,200 / (2 ω²).",
              `The top is ${power(N)} × 1,600 = ${power(N * 1600)}.`,
              `ω = 2π × ${f} × 10⁶ = ${power(w, 4)}, and its square is ${power(w * w, 4)}.`,
              `${power(N * 1600)} / (${power(w * w, 4)}) = ${num(value / 1e6)}, or ${num(value)} millionths.`,
            ],
            sense: value > 2000 ? "That is a clear effect. At a few megahertz it would be so strong that the waves turn around." : "The wave hardly notices the electrons. Over hundreds of kilometers it still adds up to something that can be measured.",
            // Shake one free electron in small steps, take its greatest velocity, and let the sheet answer with it.
            proof: () => { const push = 1e-6, b = moving({}, (q) => [push * Math.cos(w * q.t), 0], (q) => w * q.t >= Math.PI / 2 - 1e-9, Math.PI / 2 / w / 2000); return ((N * PULL * b.vx) / (2 * w * push)) * 1e6; },
          });
        }
        const [stuff, N] = r.pick([["water", 3.3e29], ["glass", 7.5e29], ["aluminum", 7.8e29], ["diamond", 1.06e30], ["plastic", 3.9e29], ["ice", 3.1e29], ["graphite", 6.8e29], ["beryllium", 4.9e29]] as const), l = r.pick([0.05, 0.07, 0.1, 0.12, 0.154, 0.2]), w = (2 * Math.PI * C) / (l * 1e-9), value = ((N * PULL) / 2 / (w * w)) * 1e6;
        return sum(r, {
          question: `X-rays ${l} nm long shake far faster than nearly all electrons in ${stuff} like to go. So all ${power(N)} electrons in each cubic meter may be treated as free. How far below 1 is n, in millionths? (q²/(ε₀ m) = 3,200 and c = 3 × 10⁸ m/s.)`,
          value, unit: "millionths",
          why: `ω = 2π c / λ = ${power(w, 4)}, and 1 − n = ${power(N * 1600)} / (${power(w * w, 4)}) = ${num(value)} millionths.`,
          wrong: [
            [value * 4 * Math.PI ** 2, "You left out the 2π. In the formula stands ω, in radians.", "units", "c/λ in place of 2π c/λ"],
            [2 * value, "You left out the 2 below the line.", "part-only", `${power(N)} × 3,200 / ω²`],
            [value / 10, "The method is right, but one power of ten was lost. The square of 10¹⁹ is 10³⁸.", "units", `${num(value / 10)} millionths`],
            [value * 2 * Math.PI, "You squared c/λ, but not the 2π. The whole ω is squared.", "square-forgotten", "2π (c/λ)² in place of (2π c/λ)²"],
          ],
          hint: "ω = 2π c / λ. Then 1 − n = N × 3,200 / (2 ω²).",
          solution: ["Light that shakes much faster than the electrons' own rhythm leaves the spring no time. So ω₀² can be left out.", `ω = 2π × 3 × 10⁸ / (${l} × 10⁻⁹) = ${power(w, 4)}, and its square is ${power(w * w, 4)}.`, `The top is ${power(N)} × 1,600 = ${power(N * 1600)}.`, `1 − n = ${power(N * 1600)} / (${power(w * w, 4)}), and that is ${num(value)} millionths.`],
          sense: "So little bends X-rays hardly at all, and that is why there are no ordinary lenses for them. The crests run a bit faster than c, but no message does.",
          proof: () => { const push = 1, b = moving({}, (q) => [push * Math.cos(q.t), 0], (q) => q.t >= Math.PI / 2 - 1e-9, 0.001); return ((N * PULL * b.vx) / 2) * (l * 1e-9 / C / 2 / Math.PI) ** 2 * 1e6; },
        });
      }
      if (r.chance(0.5)) {
        const deep = r.pick([50, 100, 150, 200, 300]), a = r.pick([1, 2, 3, 4, 5, 6, 8]), N = a * 1e11, [who, f] = r.pick([["a navigation satellite", 1.5e9], ["a navigation satellite", 1.2e9], ["a weather satellite", 1.37e8], ["a small research satellite", 4.35e8], ["a satellite for telephones", 1.6e9], ["a space probe", 2.3e9]] as const), w = 2 * Math.PI * f, less = (N * PULL) / 2 / (w * w), l = C / f, value = (less * deep * 1000) / l;
        if (value < 0.3 || value > 900) return null;
        return sum(r, {
          question: `The signal of ${who}, at ${num(f / 1e6)} MHz, comes straight down through a layer ${deep} km thick with ${power(N)} free electrons in each cubic meter. By how many wavelengths do its crests arrive earlier than they would without the layer? (q²/(ε₀ m) = 3,200 and c = 3 × 10⁸ m/s.)`,
          value, unit: "wavelengths",
          why: `1 − n is ${fine(less * 1e6)} millionths. Over ${deep} km that makes ${fine(less * deep * 1000)} m, and with waves of ${fine(l)} m it is ${num(value)} of them.`,
          wrong: [
            [(deep * 1000) / l, "That is how many waves lie in the layer in all. The electrons change only a tiny share of it, 1 − n.", "whole-not-extra", `${num(deep * 1000)} / ${fine(l)} = ${num((deep * 1000) / l)}`],
            [value * 4 * Math.PI ** 2, "You used the frequency in place of ω. That leaves out the 2π, and it would count with its square.", "units", "f² in place of (2π f)²"],
            [less * deep * 1000, "That is the distance in meters by which the crests are ahead. How many wavelengths is it?", "another-question", `${fine(less * 1e6)} millionths × ${num(deep * 1000)} m = ${fine(less * deep * 1000)} m`],
            [2 * value, "You left out the 2 below the line.", "part-only", "N × 3,200 / ω²"],
          ],
          hint: "First 1 − n. Times the thickness it is the extra path that the crests seem to save. How many wavelengths is that?",
          solution: [
            `ω = 2π × ${power(f)} = ${power(w, 4)}, and its square is ${power(w * w, 4)}.`,
            `1 − n = ${power(N)} × 1,600 / (${power(w * w, 4)}) = ${fine(less * 1e6)} millionths.`,
            `Over ${num(deep * 1000)} m the crests get ahead by ${fine(less * 1e6)} millionths of that, or ${fine(less * deep * 1000)} m.`,
            `The waves are 3 × 10⁸ / (${power(f)}) = ${fine(l)} m long, so that is ${num(value)} wavelengths.`,
          ],
          sense: "Receivers for navigation have to correct for this, or they would be off by meters. Two frequencies help: the lower one is changed more, and from the difference one gets the number of electrons.",
          proof: () => { let ahead = 0; for (let i = 0; i < 1000; i++) { const piece = deep, n = 1 - less; ahead += (piece / C - piece / (C / n)) * f; } return ahead; },
        });
      }
      const n1 = r.pick([0.2, 0.4, 0.5, 0.8, 1, 1.5, 2, 4]), f = r.pick([30, 40, 50, 60, 80, 100, 150]), w = 2 * Math.PI * f * 1e6, value = ((n1 / 1000) * w * w * 2) / PULL / 1e11;
      if (value < 0.3 || value > 25) return null;
      return sum(r, {
        question: `A rocket sends radio waves of ${f} MHz down through a layer of free electrons. From the way they are bent one finds that n in the layer is ${num(1 - n1 / 1000, 5)}. How many free electrons are there in each cubic meter, in units of 10¹¹? (q²/(ε₀ m) = 3,200.)`,
        value, unit: "× 10¹¹",
        why: `1 − n = ${many(n1, "thousandth")} = N × 1,600 / ω². So N = ${num(n1 / 1000)} × ${power(w * w, 4)} / 1,600 = ${num(value)} × 10¹¹.`,
        wrong: [
          [value / 2, "You left out the 2 that stands below the line in the formula.", "part-only", `${num(n1 / 1000)} × ω² / 3,200`],
          [value / (4 * Math.PI ** 2), "You used the frequency itself. ω is 6.28 times as much.", "units", `f = ${f} × 10⁶ in place of ω`],
          [(value * 1000) / n1, "You put in n, or 1, where the small difference 1 − n belongs. Empty space has no electrons.", "whole-not-extra", "ω² / 1,600"],
          [value * 10, "A power of ten was lost. Do the exponents in a line of their own.", "units", `${num(value * 10)}`],
        ],
        hint: "Solve 1 − n = N × 3,200 / (2 ω²) for N.",
        solution: [`1 − n is ${num(n1 / 1000)}.`, `ω = 2π × ${f} × 10⁶ = ${power(w, 4)}, and its square is ${power(w * w, 4)}.`, `From 1 − n = N × 1,600 / ω² we get N = (1 − n) × ω² / 1,600.`, `N = ${num(n1 / 1000)} × ${power(w * w, 4)} / 1,600 = ${power(value * 1e11)}${value >= 1 && value < 9.99 ? "" : `, and that is ${num(value)} × 10¹¹`}.`],
        sense: "Nobody has to go up there and count. The air at the ground holds more than ten million million times as many molecules.",
        proof: () => solve((q) => ((q * 1e11 * PULL) / 2) * -(1 / (w * w)) + n1 / 1000, 0, 1e5),
      });
    },
  },
  {
    id: "news", name: "Crests, spots and messages", concept: true,
    spot: "Something seems to go faster than light: a crest, a spot of light, a shadow, a crossing point. The question is what it is, and whether it can carry news.",
    teach: [
      "At a football game the crowd makes a wave. People stand up and sit down one after another, and a hump runs around the stadium. No person runs. If everybody had a clock and stood up at an agreed time, the hump could go around in a thousandth of a second. It would be faster than any runner, and still nobody would have moved from his seat.",
      "A crest is such a hump. It is the place where the sum of the waves is highest just now. With n = 0.996 it goes a little faster than light, and nothing is broken by that, for nothing is handed on from place to place.",
      "Now try to use it. A steady wave has looked the same for hours, so its crests tell you nothing new. To send news you have to change something: switch it on, make it stronger, stop it. The change starts at the lamp and travels with the single waves, and each of these goes at c.",
      "The very first bit of a light meets electrons that are still at rest. They have had no time to answer. So it goes through anything at just c, whatever n may be.",
    ],
    see: {
      demo: { plot: "wavegroup" },
      guess: "Ripples run at 2 m/s inside a lump that moves at 1 m/s. Watch one ripple while you move the time from 0 to 10 s. It is faster than the lump. What happens to it when it gets to the front?",
      saw: "It fades away at the front of the lump, and new ripples grow at the back. The ripples outrun the lump and still get nowhere ahead of it. What can carry a message is the lump, and it goes at its own, slower speed.",
    },
    plan: [
      "Name what moves: a thing, a message, or only a pattern.",
      "Ask whether anything is handed on from place to place, or whether each place gets its share from elsewhere.",
      "For a message, look for the change in the wave. It started at the source and goes at c at the most.",
      "Patterns may be as fast as they like.",
    ],
    say: {
      ask: "If crests can go faster than light, why can nobody use them to send a message to Mars more quickly?",
      points: ["In a steady wave each crest is like the last one, so it tells nothing new", "A message needs a change in the wave", "The change is carried by waves that all travel at c", "So it never arrives before light would"],
      model: "In a steady wave all crests look alike. Somebody on Mars who watches them pass learns only that the wave is on, and that was known before. If I want to say something new, I must change the wave, for example switch it off. This change starts at my transmitter and is carried by fields that go at the speed of light. The crests may slide forward inside the wave, but in front of the change they still show the old, steady wave. So the news comes at c, and never before.",
    },
    step: "Crests faster than light",
    before: { lesson: "time-and-distance", what: "how long light needs for the distances around us, on the Earth and in space" },
    make: fromCases({
      1: [
        (r) => {
          const [spot, what] = r.pick([["A strong laser on the Earth points at the Moon. You turn your wrist, and the red spot sweeps over the Moon", "the spot"], ["A lighthouse turns, and its beam sweeps over a bank of clouds far out at sea", "the bright spot on the clouds"], ["A bird flies past a lamp, and its huge shadow runs over a hillside far away", "the shadow"], ["The lamps around a shop sign go on one after another, set by a very fast clock", "the bright place in the sign"], ["In a stadium everybody stands up at an agreed moment, one after another", "the hump that runs around"]] as const);
          return {
            question: `${spot}. Could ${what} move faster than light, if the distances were large enough?`,
            right: ["Yes, for nothing travels from place to place along with it", "Each place has its own turn, set from elsewhere. Nothing is handed on from one place to the next."],
            wrong: [["No, because nothing at all may move faster than light", "The rule is about things and messages. This is neither.", "nothing-beats-light"], ["Yes, and so one could send a message along with it", "Those at one place cannot put anything into it for those at the next. It does not pass from one to the other.", "crest-is-a-thing"]],
            solution: ["Ask what is really moving. Here each place has its own turn, and nothing goes from one to the next.", `So ${what} is a pattern and not a thing.`, "The limit c holds for things, energy and messages. A pattern may be faster."],
            sense: "Two people in the path of such a pattern both see it. But the first cannot use it to tell the second anything.",
            because: "The source could be set up long before, with everything planned. Then it is plain that no place needs to know anything about the others.",
          };
        },
        (r) => {
          const [wave, stuff, n] = r.pick([["X-rays", "glass", "4 millionths less than 1"], ["FM radio waves", "the layer of free electrons high in the air", "0.996"], ["X-rays", "water", "2 millionths less than 1"], ["radio waves of 50 MHz", "the thin gas of electrons above us", "0.984"], ["X-rays", "aluminum", "8 millionths less than 1"]] as const);
          return {
            question: `For ${wave} in ${stuff} n is ${n}. What does that say about the crests of a steady wave?`,
            right: ["They move a little faster than c, and that breaks no law", "The crests move at c/n, and n is below 1. A crest is only the place where the sum is highest."],
            wrong: [["They move a little slower than c, as in every material", "That is so when n is above 1. Here n is below 1, and c/n is more than c.", "wrong-side"], ["This n cannot be right, because nothing is faster than light", "It has been measured. No thing and no message moves with the crests, so the law is safe.", "nothing-beats-light"]],
            solution: ["The crests move at c/n.", `Here n is ${n}. Dividing by a number below 1 makes the speed a little more than c.`, "A crest is a place in a pattern. No energy and no message has to move along with it."],
            sense: "The electrons are shaken faster than they like to go, and their reply comes early. So the sum has its crests early.",
            because: "Each single wave in there goes at just c. The adding shifts the top of the sum forward, and it does so again in every layer.",
          };
        },
      ],
      2: [
        (r) => {
          const [d, stuff, n] = r.pick([[3, "glass", 1.5], [6, "glass", 1.5], [9, "water", 1.33], [12, "water", 1.33], [30, "clear plastic", 1.5], [15, "ice", 1.31], [18, "glass fiber", 1.46]] as const);
          return {
            question: `A lamp is switched on, and its light has to go through ${d} m of ${stuff} with an index of ${n}. When can the very first trace of it arrive at the other end? (Light covers 0.3 m in one ns.)`,
            right: [`After ${num(d / 0.3)} ns, as in empty space`, `At the first moment the electrons are still at rest and have no reply to add. So the first trace goes at c: ${d} / 0.3 = ${num(d / 0.3)}.`],
            wrong: [[`After ${num((n * d) / 0.3)} ns, because light goes ${n} times slower in there`, "That is when the steady wave has built up. The index holds only once the electrons have settled into their swing.", "stops-and-goes", [`${n} × ${d} / 0.3 = ${num((n * d) / 0.3)}`]], [`After ${num(((n - 1) * d) / 0.3)} ns`, "That is the delay of the steady wave, compared with empty space. The light also has to cover the distance.", "another-question", [`(${n} − 1) × ${d} / 0.3 = ${num(((n - 1) * d) / 0.3)}`]]],
            solution: ["The lamp's own wave goes at c through everything, for nothing holds it back.", "The electrons have mass, so they need time to get going. At the first moment they add nothing.", `So the first trace needs ${d} / 0.3 = ${num(d / 0.3)} ns. It is very faint, and the full light follows later.`],
            sense: "No matter how large n is, the first news of the light comes at c.",
            because: "The formula for n was made with a swing that goes on and on. Something that has just begun is no such swing, so n says nothing about it.",
          };
        },
        (r) => {
          const [who, plan] = r.pick([["An engineer", "to count the crests of a steady wave of X-rays as they come out of a long rod, because they move faster than c"], ["A student", "to send word to a friend with the crests of a steady radio wave through a layer where n is 0.9"], ["An inventor", "to beat the fastest cable with the fast crests of X-rays in glass"]] as const), bit = r.pick(["\"buy\" or \"sell\"", "yes or no", "the result of a game", "the winning number of a lottery"]);
          return {
            question: `${who} wants ${plan}. The news to be sent is ${bit}. Why does it not work?`,
            right: ["The crests of a steady wave are all the same", "The other side sees crest after crest, just as before. To say something, the sender must change the wave. Only a change is news, and it is carried by waves that go at c."],
            wrong: [["The crests do not really move faster than c", "They do, wherever n is below 1. But they carry nothing.", "nothing-beats-light"], ["The crests are too close together to be counted", "That is only a matter of better instruments. The best one would still find nothing new in them.", "crest-is-a-thing"]],
            solution: ["Ask what the other side learns. A crest of a steady wave was to be expected, and it says nothing.", "So something has to be changed: the wave is switched off, or made stronger.", "This change starts at the sender. It is carried by the single waves, and each of these goes at c.", "The crests in front of the change still belong to the old steady wave."],
            sense: "The first moment of a change is the only thing that tells news, and it never outruns light.",
            because: "Imagine that the sender falls asleep before he chooses. The crests that are already on the way go on in just the same manner. So they cannot have known the choice.",
          };
        },
      ],
      3: [
        (r) => {
          const [near, far, km, times] = r.pick([["the left edge of the Moon", "its right edge", 3500, [0.005, 0.01]], ["one side of the rings of Saturn", "the other side", 270000, [0.3, 0.45]], ["one edge of the planet Jupiter", "the other edge", 140000, [0.2, 0.25]], ["one side of a cloud of dust in space", "the other side", 900000, [1, 2]]] as const), t = r.pick<number>(times), speed = km / t;
          return {
            question: `A laser spot sweeps from ${near} to ${far}, ${num(km)} km away, in ${num(t)} s. That is ${num(speed)} km/s, more than the 300,000 km/s of light. Somebody at the first place sees the spot and wants to warn somebody at the second. What is the quickest way?`,
            right: [`A flash of light, which needs ${num(km / 3e5)} s`, "The spot comes from the laser, and nobody on its way can put a message into it. The quickest messenger is light itself."],
            wrong: [["To mark the spot as it passes, so that it takes the warning along", "There is nothing that could be marked. The light of the next place left the laser on its own and never was here.", "crest-is-a-thing"], ["There is no way, because the spot itself cannot be so fast", "The spot can be that fast. It is only a row of places that are lit one after the other.", "nothing-beats-light"]],
            solution: ["The light that makes the spot comes straight from the laser to each place, at c.", "Nothing goes from the first place to the second along with the spot.", `A message between them must travel by itself, and light is the quickest: ${num(km)} / 300,000 = ${num(km / 3e5)} s.`],
            sense: `The spot gets there first, after ${num(t)} s. But it brings nothing from the first place.`,
            because: "Cover the first place with a cloth. The spot appears at the second place at the same moment and just as bright. So nothing in it came from the first.",
          };
        },
        (r) => {
          const [wave, stuff, early] = r.pick([["a steady radio wave", "a cloud of free electrons", "a few cycles"], ["a steady beam of X-rays", "a long block of glass", "many cycles"], ["a steady microwave", "a tube with a thin hot gas of electrons", "a tenth of a cycle"]] as const);
          return {
            question: `Behind ${stuff} the crests of ${wave} come ${early} earlier than without it. At noon the sender switches the wave off for good. The last crest was sent at noon. When is the end of the wave seen behind it, compared with empty space?`,
            right: ["Not earlier, because the end is a change and goes at c", "A change is carried by waves that go at c. Only the crests of the steady wave come early."],
            wrong: [[`Earlier, by ${early}, like all the crests`, "The crests come early because the electrons answer a steady wave. When the lamp's wave ends, the end itself has to arrive first, and it goes at c.", "crest-is-a-thing"], ["Never, because the electrons go on swinging by themselves", "They do swing on for a little while, and their waves die away soon. The end is only a bit blurred.", "part-only"]],
            solution: ["Early crests come from adding. The electrons answer a wave that has been there for a long time.", "The switching off is something new. The electrons learn of it when the end of the lamp's own wave reaches them, and that goes at c.", "So behind it too the change shows up at c at the earliest, and then the swinging of the electrons dies away."],
            sense: "If the end came early, one could switch off a lamp and be told of it before light could say so.",
            because: "Up to the moment when the end arrives at c, every electron has felt just what it would have felt if the wave had gone on. So nothing can differ before that.",
          };
        },
        (r) => {
          const n = r.pick([0.98, 0.99, 0.995, 0.996, 0.998, 0.9]), speed = 300000 / n;
          return {
            question: `In a layer of free electrons n is ${n} for a certain radio wave. A friend works out 300,000 / ${n} = ${num(Math.round(speed))} km/s and says: "So the energy of the wave travels faster than light." What is right?`,
            right: ["The crests move at this speed, but the energy and any message do not", "c/n is the speed of the crests of a steady wave. What is really carried goes at c or slower."],
            wrong: [["The friend is right, because the wave is where its crests are", "The crests only show where the sum is highest. New ones form at one end of a wave train and vanish at the other.", "crest-is-a-thing"], [`The speed must be 300,000 × ${n} = ${num(Math.round(300000 * n))} km/s, because n always makes light slower`, "The crests move at c/n. Below 1 the index makes them faster and not slower.", "wrong-side"]],
            solution: [`The crests of the steady wave do move at c/n = ${num(Math.round(speed))} km/s.`, "But a crest is a place in a pattern, and nothing moves along with it.", "Send a short piece of the wave, and you see it: the crests run through the piece from back to front and vanish there. The piece itself is slower than light."],
            sense: "In a graph with a lump of ripples you can watch this. The ripples may be twice as fast as the lump.",
            because: "Energy that arrived before light could have come would be a message: it would tell that somebody has switched on.",
          };
        },
      ],
    }),
  },
  {
    id: "equal-shares", name: "Equal layers take equal shares",
    spot: "Light fades on its way through dark glass, water, a filter or a metal. How much is left after so many layers, or how thick must it be?",
    teach: [
      "Fold a sheet of paper in half, and again, and again. Each fold halves what is there now, not what was there at the start. After three folds the sheet has one eighth of its size, and it never gets to nothing.",
      "Light in dark glass goes the same way. A layer cannot know how bright the light was at the window. It takes its share of what arrives. If a millimeter lets 80 percent through, two of them let 0.8 × 0.8 = 64 percent through, and three 51 percent. That is what the e in the formula means: the same factor for each equal step.",
      "The field and the light fade at different rates. The light goes with the square of the field. If a layer leaves 0.9 of the field, it leaves 0.81 of the light.",
      "How quick the fading is, the second part n₂ of the index says. The light falls by the factor e^(−4π n₂) in each wavelength λ, measured in air. For clear glass n₂ is nearly zero, and for a metal it is a few whole units, so that the light is gone within a small part of a wave.",
    ],
    see: {
      demo: { plot: "skin" },
      guess: "This is a slow wave that fades in copper. At 50 Hz the field falls to 0.37 within about 9.3 mm. Guess how much is left after twice that depth: nothing, 0.14 or 0.18?",
      saw: "About 0.14, and that is 0.37 × 0.37. After a third step, just beyond the end of the graph, it would be 0.05. Each equal step leaves the same share of what arrived, so the curve comes ever closer to zero and never touches it.",
    },
    plan: [
      "Find the factor for one layer: the share that gets through, not the share that is taken away.",
      "Multiply it by itself, once for each layer.",
      "Is the field meant or the light? The light goes with the square of the field.",
      "To go back from many layers to one, take the root.",
      "Check: something is always left, and never more than before.",
    ],
    say: {
      ask: "One layer of dark glass takes half of the light. Why do two layers not take all of it?",
      points: ["The second layer gets only the half that is left", "It takes half of that, a quarter of the whole", "So a quarter still comes out", "Equal layers take equal shares and not equal amounts"],
      model: "The first layer takes half of the light, so only half arrives at the second one. The second layer is made of the same glass, and it also takes half of what it gets. Half of a half is a quarter. So a quarter of the light still comes out. A layer does not take a fixed amount, it takes a fixed share. That is why there is always a little left, however many layers I add.",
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
          why: `Each ${layer} leaves ${num(p)} of what it gets. Here there are ${m} of them: ${times(p, m)} = ${num(value / 100)}.`,
          wrong: [
            [tidy(100 - m * 100 * (1 - p)), `You took away ${num(100 * (1 - p))} percent of the first light each time. But the second ${layer} gets less light and takes away less.`, "equal-amounts", `100 − ${m} × ${num(100 * (1 - p))} = ${num(tidy(100 - m * 100 * (1 - p)))}`],
            [100 * (1 - p ** m), "That is what has been taken away. The question asks for what is left.", "another-question", `100 − ${num(value)} = ${num(100 - value)}`],
            [(100 * p) / m, "The layers do not share the light among them. Each one leaves its share of what arrives.", "equal-amounts", `${num(100 * p)} / ${m} = ${num((100 * p) / m)}`],
            ...(taken ? [[100 * (1 - p) ** m, "You multiplied the shares that are taken away. What goes on to the next layer is what is left.", "another-question", `${times(1 - p, m)} = ${num((1 - p) ** m)}`] as Wrong] : []),
            [100 * p, `That is after the first ${layer}. There are ${m} of them.`, "part-only", `${num(100 * p)} percent`],
          ],
          hint: `Follow the light from ${layer} to ${layer}. What part of the arriving light goes on each time?`,
          solution: [
            taken ? `If ${num(100 * (1 - p))} percent are taken away, ${num(100 * p)} percent go on. That is a factor of ${num(p)}.` : `Each ${layer} leaves ${num(p)} of what it gets.`,
            `After ${thick(2)} it is ${num(p)} × ${num(p)} = ${num(p * p)}${m > 2 ? `, after ${thick(3)} ${num(p * p)} × ${num(p)} = ${num(p ** 3)}` : ""}${m > 3 ? ", and so on" : ""}.`,
            m > 3 ? `After ${thick(m)} it is ${times(p, m)} = ${num(p ** m)}, or ${num(value)} percent.` : `That is ${num(value)} percent.`,
          ],
          sense: "There is always something left, because no layer takes more than its share.",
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
              [100 - (100 - whole) / m, `You shared the loss evenly. But the first ${layer} gets the most light, so it also takes away the most.`, "equal-amounts", `100 − ${num(100 - whole)} / ${m} = ${num(100 - (100 - whole) / m)}`],
              [whole / m, "One layer alone must let through more than all of them together.", "equal-amounts", `${num(whole)} / ${m} = ${num(whole / m)}`],
              [100 - value, "That is what one layer takes away.", "another-question", `100 − ${num(value)} = ${num(100 - value)}`],
              ...(m > 2 ? [[100 * Math.sqrt(whole / 100), `That is right for 2 layers. Here there are ${m} equal factors.`, "part-only", `√${num(whole / 100)} = ${num(Math.sqrt(whole / 100))}`] as Wrong] : []),
            ],
            hint: `${m} equal factors make ${num(whole / 100)}. How large is each of them?`,
            solution: [`Let one ${layer} leave the share p. Then ${m} of them leave ${Array.from({ length: m }, () => "p").join(" × ")}, or p to the power ${m}.`, `So p to the power ${m} is ${num(whole / 100)}.`, `Take the root: p = ${num(value / 100)}, or ${num(value)} percent.`, `Check it: ${times(value / 100, m)} = ${num(whole / 100)}.`],
            sense: "One layer lets through more than several, and less than everything.",
            proof: () => 100 * solve((q) => { let left = 1; for (let i = 0; i < m; i++) left *= q; return left - whole / 100; }, 0, 1),
          });
        }
        if (kind === 1) {
          const half = r.pick([2, 3, 5, 10, 20]), goal = r.pick([25, 12.5, 10, 5, 1, 0.1]), value = (half * Math.log(100 / goal)) / Math.LN2, u = unit === "layers" ? "mm" : unit, piece = unit === "layers" ? "a block of dark plastic" : thing;
          return sum(r, {
            question: `In ${piece} half of the light is left after ${half} ${u}. After how many ${u} is only ${goal} percent left?`,
            value, unit: u,
            why: `The light must be halved ${num(Math.log2(100 / goal))} times, and each halving takes ${half} ${u}.`,
            wrong: [
              [(half * (100 - goal)) / 50, `You let ${half} ${u} take 50 percent of the first light each time. Then after ${2 * half} ${u} nothing would be left.`, "equal-amounts", `${half} × ${num(100 - goal)} / 50 = ${num((half * (100 - goal)) / 50)}`],
              [(half * 50) / goal, "You divided the shares. But the light is halved again and again, and that goes much faster.", "equal-amounts", `${half} × 50 / ${goal} = ${num((half * 50) / goal)}`],
              [Math.log2(100 / goal), `That is how many times it is halved. Each time takes ${half} ${u}.`, "another-question", `${num(Math.log2(100 / goal))} halvings`],
            ],
            hint: `How often must you halve 100 to get to ${goal}?`,
            solution: [`After ${half} ${u} it is 50 percent, after ${2 * half} ${u} 25, after ${3 * half} ${u} 12.5, and so on.`, `To get from 100 to ${goal} you need a factor of ${num(100 / goal)}, and that is 2 to the power ${num(Math.log2(100 / goal))}.`, `So it takes ${num(Math.log2(100 / goal))} × ${half} = ${num(value)} ${u}.`],
            sense: "The last bit of light takes long to disappear. That is why shielding has to be thick to be safe.",
            proof: () => { let left = 100, at = 0; const step = half / 2000, keep = Math.pow(0.5, 1 / 2000); while (left > goal) { left *= keep; at += step; } return at; },
          });
        }
        const f = r.pick([0.95, 0.9, 0.8, 0.7, 0.6]), m = r.pick([1, 2, 3, 4]), value = 100 * f ** (2 * m);
        return sum(r, {
          question: `Each ${layer} of ${thing} leaves ${num(f)} of the electric field of the light that reaches it. What percent of the light, that is of its energy, is left after ${m === 1 ? (unit === "layers" ? "one layer" : `one ${layer}`) : thick(m)}?`,
          value, unit: "%",
          why: `The light goes with the square of the field, so each ${layer} leaves ${num(f)}² = ${num(f * f)} of it.${m > 1 ? ` After ${thick(m)} that is ${num(value / 100)}.` : ""}`,
          wrong: [
            [100 * f ** m, "That is the share of the field. The light goes with the square of it.", "square-forgotten", `${num(f)}${m > 1 ? ` × ${times(f, m - 1)} = ${num(f ** m)}` : ""}`],
            [tidy(100 - 2 * m * 100 * (1 - f)), "You took away equal amounts. Each layer takes a share of what arrives.", "equal-amounts", `100 − ${2 * m} × ${num(100 * (1 - f))} = ${num(tidy(100 - 2 * m * 100 * (1 - f)))}`],
            [100 - value, "That is what has been taken away.", "another-question", `100 − ${num(value)} = ${num(100 - value)}`],
          ],
          hint: "How does the energy of light go with its field? Then go from layer to layer.",
          solution: ["The energy goes with the square of the field.", `So one ${layer} leaves ${num(f)} × ${num(f)} = ${num(f * f)} of the light.`, m === 1 ? `That is ${num(value)} percent.` : `${m} of them leave ${times(f * f, m)} = ${num(value / 100)}, or ${num(value)} percent.`],
          sense: "The light fades twice as quickly as the field, and that is what your eye sees.",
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
          question: `The second part of the index of ${stuff}, n₂, is about ${second} for light of ${l} nm. The light fades as e^(−4π n₂ z/λ), with z the depth. How deep in ${words} of it is the light down to 37 percent, that is to 1/e, in ${unit2}?`,
          value, unit: unit2,
          why: `The power must be −1, so 4π n₂ z = λ and z = ${l} nm / (12.57 × ${num(second)}) = ${num(value)} ${unit2}.`,
          wrong: [
            [2 * value, "That is where the field is down to 37 percent. The light goes with its square and fades twice as fast.", "square-forgotten", `λ / (2π n₂) = ${num(2 * value)} ${unit2}`],
            [value * 4 * Math.PI, "You left out the 4π. The arrow of the wave turns 2π in each wavelength, and the square makes it 4π.", "part-only", `λ / n₂ = ${num(value * 4 * Math.PI)} ${unit2}`],
            [l * 1e-9 * 4 * Math.PI * second * scale, "A larger n₂ must make the light fade sooner. It belongs below the line.", "upside-down", `4π × ${num(second)} × ${l} nm`],
          ],
          hint: "e^(−1) is 0.37. At which depth is 4π n₂ z/λ just 1?",
          solution: ["1/e means that the power of e is −1.", "So 4π n₂ z/λ = 1.", `z = λ / (4π n₂) = ${l} nm / (12.57 × ${num(second)}) = ${num(value)} ${unit2}.`],
          sense: second > 1 ? "That is a small part of a wavelength, some dozens of atoms deep. A film that thin already makes a mirror." : second > 0.001 ? "That is much thinner than a hair. So a thick piece looks black or shiny, but a thin enough slice lets some light through." : "A few millimeters of it make bright sunlight pleasant.",
          proof: () => { let field = 1, z = 0; const step = (value / scale) / 20000, turn = (2 * Math.PI * second) / (l * 1e-9); while (field * field > Math.exp(-1)) { field -= field * turn * step; z += step; } return z * scale; },
        });
      }
      const [a, pa, b, pb] = r.pick([["red", 0.9, "green", 0.6], ["red", 0.8, "blue", 0.4], ["blue", 0.95, "red", 0.7], ["green", 0.9, "red", 0.6], ["yellow", 0.9, "blue", 0.5], ["blue", 0.98, "red", 0.8], ["green", 0.8, "violet", 0.4]] as const), m = r.pick([2, 3, 4, 5, 6]), start = r.pick([1, 1, 2]), value = (pa / pb) ** m / start;
      if (value < 1.3) return null;
      return sum(r, {
        question: `Each ${layer} of ${thing} lets through ${num(100 * pa)} percent of ${a} light and ${num(100 * pb)} percent of ${b} light. ${start === 1 ? `Equal amounts of both go in.` : `${capital(b)} goes in twice as bright as ${a}.`} How many times as bright as ${b} is ${a} after ${thick(m)}?`,
        value, unit: "times", show: (v) => (num(v) === "1" ? "Just as bright" : `${neat(v)} times`),
        why: `In each ${layer} ${a} gains a factor of ${num(pa)} / ${num(pb)} = ${fine(pa / pb)} on ${b}. After ${m} that is ${num((pa / pb) ** m)}${start === 1 ? "" : `, and half of it because ${b} began twice as bright`}.`,
        wrong: [
          [pa / pb / start, `That is after one ${layer}. The ratio grows by this factor in each of the ${m}.`, "part-only", `${num(pa)} / ${num(pb)}${start === 1 ? "" : " / 2"} = ${num(pa / pb / start)}`],
          [(m * pa) / pb / start, `You multiplied the ratio by ${m}. But each ${layer} multiplies it once more by the same factor.`, "equal-amounts", `${m} × ${fine(pa / pb)}${start === 1 ? "" : " / 2"} = ${num((m * pa) / pb / start)}`],
          [pa ** m, `That is the share of the ${a} light that is left. The question compares it with ${b}.`, "another-question", `${times(pa, m)} = ${num(pa ** m)}`],
          ...(start === 1 ? [] : [[(pa / pb) ** m, `You left out that ${b} began twice as bright.`, "part-only", `${num((pa / pb) ** m)}`] as Wrong]),
        ],
        hint: `By what factor does ${a} get ahead of ${b} in one ${layer}?`,
        solution: [`After ${thick(m)} the share ${num(pa ** m)} of the ${a} light is left, and ${num(pb ** m)} of the ${b} light.`, `The ratio of these two is ${num((pa / pb) ** m)}. You get the same with ${fine(pa / pb)} to the power ${m}.`, start === 1 ? "Both began equally bright, so this is the answer." : `${capital(b)} began twice as bright, so half of that is left: ${num(value)}.`],
        sense: "A small difference in each layer becomes a deep color in many. A thin piece of colored glass looks pale, and a thick one of the same glass looks dark and strongly colored.",
        proof: () => { let x = 1, y = start as number; for (let i = 0; i < m; i++) { x -= x * (1 - pa); y -= y * (1 - pb); } return x / y; },
      });
    },
  },
  {
    id: "light-energy", name: "Energy, field and work",
    spot: "Watts on a square meter and volts per meter meet in one problem, or the question is what a beam gives to the electrons.",
    teach: [
      "The energy that crosses a square meter in each second is S = ε₀ c × the average of E². The number in front, 0.00265, was not guessed. It comes from bookkeeping: what the electrons take in must be missing from the beam. Only this number makes the two equal, whatever the material.",
      "Because of the square, the field changes less than you may think. Go from a full Moon to full sunlight. That is some 400,000 times the energy, and only about 630 times the field.",
      "The same square shows what a reply costs. Add a small field A to a large field E. The energy becomes E² + 2EA + A². The last piece is tiny. The middle one is what counts, and it depends on the timing. Half a cycle late: twice the share of A is lost. A quarter late: nothing is lost on average, and the light is only delayed.",
      "It fits with work, which is force times velocity. When push and velocity are in step, the electron takes in energy all the time. When they are a quarter of a cycle apart, it gives back in one quarter what it took in the one before.",
    ],
    see: {
      demo: { plot: "acpower" },
      guess: "Read the first curve as the push of the light and the second as the velocity of the electron. The third is their product, the power that the electron takes in. Guess its average when the two are in step, and when they are 90° apart. Then set 0° and 90°.",
      saw: "In step the power is never below zero, and its average is half of the largest value. At 90° it is above zero as long as below, and the average is 0. That is clear glass: the electrons borrow energy and give all of it back.",
    },
    plan: [
      "Decide which way you go: from the field to the energy you square, and back you take the root.",
      "S = 0.00265 × the average of E². With the root of the average square, it is just 0.00265 × E².",
      "If only a factor is asked, leave the numbers out: k times the field, k² times the energy.",
      "For a small added field use 2 A/E. Half a cycle late, it is a loss.",
    ],
    say: {
      ask: "Clear glass shakes with the light all the time. Why does it cost the light no energy?",
      points: ["Work is force times velocity", "In clear glass the velocity is a quarter of a cycle away from the push", "So the electrons take in energy in one quarter and give it back in the next", "On average nothing is taken"],
      model: "The light does work on an electron when it pushes in the direction in which the electron moves. In clear glass the push and the velocity are a quarter of a cycle apart. So for a quarter of the time they agree and the electron takes in energy, and in the next quarter they are against each other and it gives it back. On average nothing stays in the glass. Only near the electrons' own rhythm do the two get into step, and then the glass takes energy out of the light.",
    },
    step: "Do the accounts balance?",
    before: { lesson: "interference", what: "that the energy of a wave goes with the average square of its field" },
    make: (r, level): Made | null => {
      const SOURCES = [["Light from the full Moon brings", [0.002, 0.003]], ["The light of a reading lamp brings", [2, 3, 4, 5]], ["Bright sunlight brings", [800, 900, 1000]], ["Sunlight on Mars brings", [500, 590]], ["Sunlight at the Earth, above the air, brings", [1360]], ["Sunlight on a cloudy day brings", [100, 150, 200]], ["The beam of a laser pointer brings", [300, 500, 1200]], ["The radio waves near a phone mast bring", [0.01, 0.05, 0.1, 0.5]], ["The radio waves of a far station bring", [1e-6, 4e-6, 1e-5]], ["A laser for cutting steel brings", [1e10, 4e10]], ["The light of a candle, seen from across a table, brings", [0.01, 0.02]], ["The light of a small spotlight on a stage brings", [100, 200]]] as const;
      const [who, list] = r.pick(SOURCES), S = r.pick(list as readonly number[]), E = Math.sqrt(S / 0.00265);
      if (level === 1) {
        if (r.chance(0.5)) return sum(r, {
          question: `${who} ${num(S)} joules to each square meter in every second. How large is the field, as the root of its average square, in V/m? (S = ε₀ c × the average of E², and ε₀ c = 0.00265.)`,
          value: E, unit: "V/m",
          why: `The average of E² is ${num(S)} / 0.00265 = ${num(S / 0.00265)}, and the root of that is ${num(E)} V/m.`,
          wrong: [
            [S / 0.00265, "That is the average of the square. Take the root of it.", "square-forgotten", `${num(S)} / 0.00265 = ${num(S / 0.00265)}`],
            [Math.sqrt(S * 0.00265), "To get E² you have to divide by the number in front.", "upside-down", `√(${num(S)} × 0.00265) = ${num(Math.sqrt(S * 0.00265))}`],
            [E / 2, "You halved it. To undo a square, take the root of the whole number.", "square-forgotten", `${num(E)} / 2 = ${num(E / 2)}`],
          ],
          hint: "Divide S by 0.00265. What you get is still a square.",
          solution: [`S = 0.00265 × the average of E². So the average of E² is ${num(S)} / 0.00265 = ${num(S / 0.00265)}.`, `The root is ${num(E)} V/m.`],
          sense: "The fields that hold electrons in their atoms are some hundred billion volts per meter. Next to them this is a gentle nudge.",
          proof: () => solve((e) => { let all = 0; for (let t = 0; t < 360; t += 10) all += (Math.SQRT2 * e * Math.cos(t * D)) ** 2; return (0.00265 * all) / 36 - S; }, 0, 1e7),
        });
        const e = r.pick([1, 2, 5, 10, 20, 30, 50, 60, 100, 200, 300, 500, 600, 800]), what = r.pick(["the light of a lamp", "a radio wave", "a laser beam", "the light of a projector", "a radar wave", "a beam of microwaves"]), value = 0.00265 * e * e;
        return sum(r, {
          question: `The field of ${what} is ${e} V/m, as the root of its average square. How much energy does it bring to each square meter in every second, in joules? (ε₀ c = 0.00265.)`,
          value, unit: "J",
          why: `S = 0.00265 × ${e}² = 0.00265 × ${num(e * e)} = ${num(value)}.`,
          wrong: [
            [0.00265 * e, "The energy goes with the square of the field.", "square-forgotten", `0.00265 × ${e} = ${num(0.00265 * e)}`],
            [(e * e) / 0.00265, "The number belongs in front, as a factor.", "upside-down", `${num(e * e)} / 0.00265 = ${num((e * e) / 0.00265)}`],
            [0.00265 * 2 * e, `The square of ${e} is ${e} × ${e}, not 2 × ${e}.`, "square-forgotten", `0.00265 × 2 × ${e} = ${num(0.0053 * e)}`],
          ],
          hint: "S = ε₀ c × the average of E². Square the field first.",
          solution: [`The square of the field is ${e} × ${e} = ${num(e * e)}.`, `Times 0.00265 it is ${num(value)} joules on each square meter in every second.`],
          sense: value < 1 ? "Bright sunlight brings 1,000, so this is weak light." : value > 1500 ? "Bright sunlight brings 1,000, so this is stronger than the Sun at noon." : value < 500 ? "Bright sunlight brings 1,000, so this is still a good deal weaker." : "Bright sunlight brings 1,000, so this is about as strong.",
          proof: () => { let all = 0; for (let t = 0; t < 360; t += 10) all += (Math.SQRT2 * e * Math.cos(t * D)) ** 2; return (0.00265 * all) / 36; },
        });
      }
      if (level === 2) {
        if (r.chance(0.5)) {
          const k = r.pick([2, 3, 4, 5, 10]), byField = r.chance(0.5), [act, much, fields] = r.pick([["A lens gathers the light of a lamp", "a spot", [10, 20, 30, 50, 80]], ["A mirror gathers sunlight", "a patch", [400, 500, 600]], ["A dish gathers a radio wave", "a spot", [0.02, 0.05, 0.1, 0.2]], ["A laser beam is narrowed by two lenses", "a beam", [100, 200, 300, 400]], ["A telescope gathers the light of a planet", "a thin beam", [0.005, 0.008, 0.01]]] as const), e = r.pick<number>(fields);
          const value = byField ? e * k : k * k;
          return sum(r, {
            question: `${act} into ${much} that is ${k} times narrower in both directions. ${byField ? `The field was ${e} V/m before. How large is it now, in V/m?` : "How many times as much energy falls on each square meter now?"} No light is lost.`,
            value, unit: byField ? "V/m" : "times",
            why: byField ? `The same energy falls on ${k} × ${k} = ${k * k} times less area, so S is ${k * k} times as large. The field goes with the root, so it is ${k} times as large: ${num(value)} V/m.` : `${k} times narrower in both directions means ${k * k} times less area for the same energy.`,
            wrong: byField ? [
              [e * k * k, `That is the factor for the energy. The field goes with its root.`, "square-forgotten", `${e} × ${k * k} = ${num(e * k * k)}`],
              [e * Math.sqrt(k), `The area is ${k * k} times smaller, not ${k} times, for the beam is narrower in both directions.`, "part-only", `${e} × √${k} = ${num(e * Math.sqrt(k))}`],
              [e, "No energy is lost, but it now falls on less area. So the light is stronger there.", "part-only", `${e} V/m, as before`],
            ] : [
              [k, "It is narrower in both directions, so the area shrinks twice.", "part-only", `${k} times narrower, ${k} times stronger`],
              [k ** 4, `The area is ${k * k} times smaller, and the energy goes evenly with that. No further square is needed.`, "square-forgotten", `${k * k}² = ${num(k ** 4)}`],
              [2 * k, `Both directions count, but as a product: ${k} × ${k}.`, "square-forgotten", `${k} + ${k} = ${2 * k}`],
            ],
            hint: byField ? "How many times smaller is the area? The energy grows by that factor. And the field?" : "How many times smaller is the area on which the same energy falls?",
            solution: [`The spot is ${k} times narrower and ${k} times lower, so its area is ${k * k} times smaller.`, `The same energy falls on it, so each square meter gets ${k * k} times as much.`, byField ? `The energy goes with the square of the field. So the field is √${k * k} = ${k} times as large: ${e} × ${k} = ${num(value)} V/m.` : `So S is ${k * k} times as large. (The field is only ${k} times as large.)`],
            sense: "A burning glass works like this. The energy grows quickly, and the field more slowly.",
            proof: () => { const area = 7.3, before = 0.00265 * e * e * area, S2 = before / ((area / k) / k); return byField ? Math.sqrt(S2 / 0.00265) : S2 / (0.00265 * e * e); },
          });
        }
        const [lamp, P] = r.pick([["A bulb", 5], ["A bulb", 8], ["A bright lamp", 20], ["A street lamp", 40], ["A small transmitter", 100], ["A radio transmitter", 1000], ["A radio transmitter", 5000], ["A camping lamp", 3]] as const), d = r.pick(P >= 100 ? [100, 200, 500, 1000, 2000] : [1, 2, 3, 5, 10]), s = P / (4 * Math.PI * d * d), value = Math.sqrt(s / 0.00265);
        return sum(r, {
          question: `${lamp} sends out ${num(P)} watts, evenly in all directions. How large is the field at a distance of ${num(d)} m, as the root of its average square, in V/m? (ε₀ c = 0.00265.)`,
          value, unit: "V/m",
          why: `On each square meter there fall ${num(P)} / (12.57 × ${num(d)}²) = ${fine(s)} watts. Then E = √(${fine(s)} / 0.00265) = ${num(value)} V/m.`,
          wrong: [
            [Math.sqrt(P / 0.00265), "You put all the watts on one square meter. They are spread over a whole sphere.", "part-only", `√(${num(P)} / 0.00265) = ${num(Math.sqrt(P / 0.00265))}`],
            [s / 0.00265, "That is the average of the square. Take the root of it.", "square-forgotten", `${fine(s)} / 0.00265 = ${fine(s / 0.00265)}`],
            [Math.sqrt(P / (4 * Math.PI * d) / 0.00265), "The area of the sphere goes with the square of the distance.", "square-forgotten", `${num(P)} / (12.57 × ${num(d)}) in place of ${num(P)} / (12.57 × ${num(d)}²)`],
            [value / d, `The energy falls with the square of the distance, that is right. It has been used already, and the field falls only as 1/r.`, "square-forgotten", `${num(value)} / ${num(d)} = ${num(value / d)}`],
          ],
          hint: "First the watts on each square meter: divide by the area of the sphere, 4π r². Then from the energy to the field.",
          solution: [`The energy spreads over a sphere of the area 4π r² = 12.57 × ${num(d)}² = ${fine(4 * Math.PI * d * d)} m².`, `Each square meter gets ${num(P)} / ${fine(4 * Math.PI * d * d).includes("×") ? `(${fine(4 * Math.PI * d * d)})` : fine(4 * Math.PI * d * d)} = ${fine(s)} watts.`, `The average of E² is ${fine(s)} / 0.00265 = ${fine(s / 0.00265)}.`, `The root is ${num(value)} V/m.`],
          sense: "Twice as far away the energy is a quarter, and the field a half. That is the 1/r law for the wave of a charge.",
          proof: () => solve((q) => 0.00265 * q * q * 4 * Math.PI * d * d - P, 0, 1e4),
        });
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const share = r.pick([0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1, 1.5, 2]), late = r.pick([180, 180, 180, 90, 120, 150]), exact = 100 * (1 - ((1 + (share / 100) * Math.cos(late * D)) ** 2 + ((share / 100) * Math.sin(late * D)) ** 2)), about = -2 * share * Math.cos(late * D), [stuff] = r.pick([["a thin layer of dye"], ["a thin film of colored plastic"], ["a thin sheet of dark glass"], ["a short tube of gas"]] as const);
        if (late === 90) return null;
        return sum(r, {
          question: `Light goes through ${stuff}. The electrons in it answer with a wave that is ${share} percent as high as the light and comes ${late}° later. What percent of its energy does the light lose?`,
          value: about, unit: "%",
          why: `${late === 180 ? "Half a cycle late means straight against the light" : `Only the part that is straight against the light counts, ${share} × ${num(-Math.cos(late * D))} = ${num(-share * Math.cos(late * D))} percent`}. The energy goes with the square, so the loss is twice that: ${num(about)} percent.`,
          wrong: [
            [about / 2, "That is how much lower the wave gets. The energy goes with the square, and it loses twice as large a share.", "square-forgotten", `${num(about / 2)} percent less height`],
            [(share * share) / 100, "That is the energy of the small wave alone. What counts is the middle piece, 2 E A.", "part-only", `${share}² in ten-thousandths`],
            ...(late === 180 ? [] : [[2 * share, "Only a part of the small wave points against the light. For all of it, it would have to be 180° late.", "part-only", `2 × ${share} = ${num(2 * share)}`] as Wrong]),
            [100 - about, "That is what is left of the energy.", "another-question", `100 − ${num(about)} = ${num(100 - about)}`],
          ],
          hint: "The field behind it is E minus a little. What does that do to E²?",
          solution: [
            late === 180 ? "Half a cycle late: where the light pushes up, the reply pushes down. The height is E − A." : `The arrow of the reply is turned back by ${late}°. Along the light it has the part ${share} × cos ${late}° = ${num(share * Math.cos(late * D))} percent.`,
            `So the wave gets ${num(about / 2)} percent lower.`,
            late === 180 ? "The energy goes with the square: (E − A)² = E² − 2 E A + A², and A² is so small that it can be left out." : "The energy goes with the square, so a wave that is lower by a small share loses twice that share of its energy.",
            `The loss is 2 × ${num(about / 2)} = ${num(about)} percent.`,
          ],
          sense: "This energy is not lost to the world. The electrons have taken it in, and it warms the material.",
          proof: () => exact + (share * share) / 100,
        });
      }
      if (kind === 1) {
        const v = r.pick([0.2, 0.3, 0.5, 0.8, 1, 1.5, 2, 3, 5]), F = r.pick([2, 3, 4, 5, 8, 10, 20]), late = r.pick([0, 30, 45, 60, 75]), value = 0.5 * F * v * Math.cos(late * D);
        return sum(r, {
          question: `In a material the light pushes each electron with a force that swings up to ${F} units. The electron's velocity swings up to ${num(v)} units, ${late === 0 ? "just in step with the push" : `${late}° out of step with the push`}. How much energy does it take in per second, on average, in units of force times velocity?`,
          value,
          why: `Power is force times velocity. The average over a cycle is half of ${F} × ${num(v)}${late === 0 ? "" : `, times cos ${late}° = ${num(Math.cos(late * D))}`}: ${num(value)}.`,
          wrong: [
            [F * v * Math.cos(late * D), "That would be right if both stayed at their greatest value. They swing, and the average of the product is half of that.", "part-only", `${F} × ${num(v)}${late === 0 ? "" : ` × ${num(Math.cos(late * D))}`} = ${num(F * v * Math.cos(late * D))}`],
            ...(late === 0 ? [[0.25 * F * v, "The average is taken once, over the product, and not for each of the two.", "part-only", `½ × ${F} × ½ × ${num(v)} = ${num(0.25 * F * v)}`] as Wrong]
              : [[0.5 * F * v, "That is for push and velocity in step. Here they are out of step, and for a part of the time the electron gives energy back.", "part-only", `½ × ${F} × ${num(v)} = ${num(0.5 * F * v)}`] as Wrong, [0.5 * F * v * Math.sin(late * D), "The sine belongs to the part that is lent and given back in every cycle. What the electron keeps goes with the cosine.", "another-question", `½ × ${F} × ${num(v)} × sin ${late}°`] as Wrong]),
          ],
          hint: "The average of cos² over a cycle is one half. What part of the velocity is in step with the push?",
          solution: [
            "At each moment the power is force times velocity.",
            late === 0 ? "Both reach their greatest value together, so the product is never below zero." : `Split the velocity. The part in step with the push is ${num(v)} × cos ${late}° = ${num(v * Math.cos(late * D))}. The part a quarter of a cycle away takes in nothing on average.`,
            `The average of the product is half of its greatest value: ½ × ${F} × ${num(v * Math.cos(late * D))} = ${num(value)}.`,
          ],
          sense: late === 0 ? "This is the case just at the electrons' own rhythm, where the light is swallowed." : "At 90° nothing would be taken in, and the material would be clear.",
          proof: () => { let all = 0; for (let t = 0; t < 3600; t++) all += F * Math.cos((t * D) / 10) * v * Math.cos((t / 10 - late) * D); return all / 3600; },
        });
      }
      const k = r.pick([2, 3, 4, 5, 10]), one = r.pick([10, 20, 30, 50, 100, 200]), step = r.chance(0.5), S1 = 0.00265 * one * one, value = step ? k * k * S1 : k * S1;
      return sum(r, {
        question: `${{ 2: "Two", 3: "Three", 4: "Four", 5: "Five", 10: "Ten" }[k]} equal lasers shine on the same spot. Each one alone gives a field of ${one} V/m there, as the root of its average square. ${step ? "All of them are locked together, so that their waves arrive in step." : "They are not locked together, so their waves are out of step in a way that changes all the time."} How much energy falls on each square meter in every second, on average, in joules? (ε₀ c = 0.00265.)`,
        value, unit: "J",
        why: step ? `In step the fields add to ${k} × ${one} = ${num(k * one)} V/m, and 0.00265 × ${num(k * one)}² = ${num(value)}.` : `Without a fixed timing only the energies add: ${k} × 0.00265 × ${one}² = ${num(value)}.`,
        wrong: [
          step ? [k * S1, "That is right for lasers that are not locked together. In step the fields add first, and then comes the square.", "square-forgotten", `${k} × ${num(S1)} = ${num(k * S1)}`] : [k * k * S1, "That needs waves that arrive in step all the time. Here the timing changes, and on average the energies add.", "square-forgotten", `0.00265 × ${num(k * one)}² = ${num(k * k * S1)}`],
          [S1, `That is one laser alone. There are ${k} of them.`, "part-only", `0.00265 × ${one}² = ${num(S1)}`],
          [0.00265 * k * one, "The energy goes with the square of the field.", "square-forgotten", `0.00265 × ${num(k * one)} = ${num(0.00265 * k * one)}`],
        ],
        hint: step ? "First add the fields. Then square." : "With a timing that changes all the time, what adds up on average: the fields or the energies?",
        solution: [`One laser brings 0.00265 × ${one}² = ${num(S1)} joules to each square meter in every second.`, step ? `In step the fields add: ${k} times the field.` : "When the timing changes all the time, the waves help each other as often as they cancel. On average the energies add.", step ? `The energy goes with the square, so it is ${k * k} times as much: ${num(value)}.` : `So it is ${twice(k)} as much: ${num(value)}.`],
        sense: step ? "No energy is made. In step on this spot means out of step beside it, and less arrives there." : "It is what you expect from ordinary lamps.",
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
      idea: "late-sum", level: 1, options: [{ mistake: "stops-and-goes", work: ["from atom to atom, with a stop at each"] }, null, { mistake: "light-changes", work: ["slower, so it must have lost something"] }],
      solution: ["The light shakes the electrons in the glass, and shaken electrons send out waves of their own.", "All these waves, the old one and the new ones, travel at c.", "The new ones are a quarter of a cycle late. Added to the old one, they give a sum whose crests come a little later.", "Layer after layer adds a little more delay. That looks as if the light went slower."],
      sense: "Behind the glass no more late waves are added. So the light goes on at full speed at once, with its color unchanged.",
    },
    // A layer of gas, 50,000 nm thick, with n = 1.0004.
    p9ah9z: {
      idea: "delay", level: 2,
      typed: [
        { value: 0.25, why: "That is the angle in radians. The question asks for degrees.", mistake: "units", work: ["6.28 × 20 / 500 = 0.25"] },
        { value: 20, why: "That is the extra distance in nanometers. What share of a wavelength is it?", mistake: "another-question", work: ["0.0004 × 50,000 = 20 nm"] },
        { value: 36014.4, why: "You used n itself. Without the gas the light would also need time for the 50,000 nm, and that does not count as late.", mistake: "whole-not-extra", work: ["1.0004 × 50,000 / 500 = 100.04 waves", "100.04 × 360° = 36,014.4°"] },
        { value: 0.04, why: "That is the share of a wavelength. Each whole wavelength is 360 degrees.", mistake: "another-question", work: ["20 / 500 = 0.04"] },
      ],
      solution: ["The layer acts like an extra distance of (n − 1) d in empty space: 0.0004 × 50,000 = 20 nm.", "One wavelength is 500 nm, so this is 20 / 500 = 0.04 of a wavelength.", "A whole wavelength is 360°. So the light is 0.04 × 360° = 14.4° late."],
      sense: "A layer thinner than a hair, and a gas that you cannot see, already turn the arrow by a clear angle.",
    },
    // Air is pumped into a tank until it is 5 times as dense.
    "1b5bqql": {
      idea: "electron-count", level: 1,
      typed: [
        { value: 0.06, why: "More electrons in the way must have a larger effect, not a smaller one.", mistake: "upside-down", work: ["0.3 / 5 = 0.06 thousandths"] },
        { value: 4001.5, why: "You multiplied n itself. The 1 in it is empty space, and that does not get denser.", mistake: "whole-not-extra", work: ["5 × 1.0003 = 5.0015", "5.0015 − 1 = 4.0015"] },
        { value: 0.3, why: "The molecules are the same, but now 5 times as many of them stand in the way of the light.", mistake: "part-only", work: ["0.3 thousandths, as before"] },
        { value: 7.5, why: "The number of electrons counts once. No square is needed here.", mistake: "square-forgotten", work: ["0.3 × 5² = 7.5"] },
      ],
      solution: ["n − 1 is what the electrons add, and it goes with their number N in each cubic meter.", "5 times as dense means 5 times as many electrons.", "5 × 0.0003 = 0.0015, and that is 1.5 thousandths."],
      sense: "Even then n is only 1.0015. For glass n − 1 is 500 thousandths, so this air still bends light more than 300 times less than glass.",
    },
    // Which color bends more in a glass prism?
    dgsp1i: {
      idea: "own-rhythm", level: 1, options: [null, { mistake: "prism-or-grating", work: ["Red has the longest waves, so it goes farthest."] }, { mistake: "not-choosy", work: ["All light goes at c."] }],
      solution: ["The electrons in glass have their own rhythm in the ultraviolet, faster than any visible light.", "Blue shakes faster than red, so it is closer to this rhythm. It makes the electrons swing farther.", "A stronger reply means more delay, a larger n, and more bending. For a common glass n is 1.522 for blue and 1.514 for red."],
      sense: "With a grating it is red that goes farthest. So a rainbow tells you whether glass or fine lines have made it.",
    },
    // X-ray crests and a message.
    ju2pzq: {
      idea: "news", level: 1, options: [{ mistake: "crest-is-a-thing", work: ["The crests get there first, so let them carry the news."] }, { mistake: "nothing-beats-light", work: ["Nothing is faster than light, and so the crests are not either."] }, null],
      solution: ["In glass n is a little below 1 for X-rays, so the crests really move a little faster than c.", "But a crest is only the place where the sum is highest just now. In a steady wave all crests are alike and tell nothing new.", "To send news you must change the wave. The change starts at the sender, and it is carried by fields that all travel at c."],
      sense: "It is like the spot of a flashlight that sweeps over the clouds. It may be as fast as you like, and it takes nothing along.",
    },
    // Radio waves of 200 MHz in place of 100 MHz.
    "10yd1ld": {
      idea: "free-electrons", level: 1,
      typed: [
        { value: 2, why: "You left out the square. In the time of one push an electron speeds up half as long and then travels half as long.", mistake: "square-forgotten", work: ["4 / 2 = 2"] },
        { value: 16, why: "A faster push moves the electrons less, so the effect must get smaller.", mistake: "upside-down", work: ["4 × 2² = 16"] },
        { value: 8, why: "ω² stands below the line. Twice the frequency makes the effect smaller, and by its square.", mistake: "upside-down", work: ["4 × 2 = 8"] },
        { value: 4, why: "The electrons are the same, but they answer a faster push more weakly.", mistake: "part-only", work: ["4, as before"] },
      ],
      solution: ["A free electron has no spring, so ω₀ is 0, and 1 − n = N q² / (2 ε₀ m ω²).", "The frequency is 2 times as large, so ω² is 4 times as large. It stands below the line.", "4 thousandths / 4 = 1 thousandth."],
      sense: "The higher the frequency, the less a wave notices the electrons. That is why satellites use high frequencies.",
    },
    // Dark glass, 1 mm lets half of the light through.
    "1ogjv51": {
      idea: "equal-shares", level: 1,
      typed: [
        { value: 16.7, why: "You divided the 50 percent among 3 layers. But each layer halves what it gets.", mistake: "equal-amounts", work: ["50 / 3 = 16.7"] },
        { value: 87.5, why: "That is what has been taken away. The question asks for what gets through.", mistake: "another-question", work: ["100 − 12.5 = 87.5"] },
        { value: 25, why: "That is after 2 mm. One more millimeter halves it again.", mistake: "part-only", work: ["½ × ½ = ¼"] },
        { value: 50, why: "That is after the first millimeter. Two more follow, and each of them halves the light again.", mistake: "part-only", work: ["½ of the light"] },
      ],
      solution: ["The first millimeter lets half of the light through.", "The second one gets only this half, and halves it: a quarter is left.", "The third one halves the quarter: 1/8 is left, and that is 12.5 percent."],
      sense: "If each millimeter took half of the first light, nothing would be left after 2 mm. But two dark glasses in a row are not perfectly black.",
    },
    // White light through a gas with a yellow resonance.
    znt9f6: {
      idea: "own-rhythm", level: 1, options: [{ mistake: "answer-adds", work: ["The gas answers yellow most strongly, so yellow is what you see."] }, null, { mistake: "not-choosy", work: ["A gas in the way makes everything a bit darker."] }],
      solution: ["White light holds all colors. Most of them are far from the rhythm of the gas and pass with hardly any loss.", "Yellow light hits the rhythm. The electrons swing strongly, and their reply comes half a cycle late, straight against the light.", "So this one color is weakened, and the electrons take in its energy. The prism shows a rainbow with a thin dark line in the yellow."],
      sense: "A glowing gas shows the same line as a bright one. Taking in and giving off happen in the same rhythm.",
    },
    // The field of bright sunlight.
    m9nv1q: {
      idea: "light-energy", level: 1,
      typed: [
        { value: 377000, why: "That is the average of the square of the field. Take the root of it.", mistake: "square-forgotten", work: ["1,000 / 0.00265 = 377,000"] },
        { value: 1.63, why: "To get E² you have to divide by the number in front, not multiply.", mistake: "upside-down", work: ["√(1,000 × 0.00265) = 1.63"] },
        { value: 868, why: "That is the greatest value in each swing, √2 times as much. The question asks for the root of the average square.", mistake: "another-question", work: ["614 × 1.414 = 868"] },
      ],
      solution: ["S = ε₀ c × the average of E². So the average of E² is 1,000 / 0.00265, about 377,000.", "The root of 377,000 is about 614 V/m.", "This is the typical field, the root of the average square."],
      sense: "A battery of 6 volts whose two ends are 1 cm apart makes about as strong a field. The fields that hold electrons in atoms are nearly a billion times stronger.",
    },
    // Behind a wall it is dark. What is the lamp's field doing there?
    mv9qgx: {
      idea: "late-sum", level: 2, options: [null, { mistake: "field-is-stopped", work: ["Nothing is there, so nothing came through."] }, { mistake: "field-is-stopped", work: ["The wall is in the way, so the field has to go around it."] }],
      solution: ["The field of a charge goes on through everything. Nothing can end it.", "In the wall it shakes the electrons, and they send out waves of their own.", "Behind the wall these waves are just opposite to the lamp's. Both are there, and their sum is zero."],
      sense: "It is the same adding as in glass. There the reply is weak and late, and here it is strong and opposite.",
    },
  },
};
