/** What a teacher knows about the lesson on diffraction. See README.md in the folder above. */
import { solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import type { Random } from "../random";
import { AVOGADRO, capital, num, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "energies-added", habit: "adding", name: "Added the lights, not the waves",
    thinking: "Each source brings a certain amount of light, so ten of them should bring ten times as much, and half of them half as much. With ordinary lamps in a room it is exactly so, because their waves are all jumbled.",
    why: [
      "Two equal waves that arrive in step make a wave twice as high. The energy goes with the square of the height, so it is 4 times the light of one, and not 2. What is too much here is missing in other directions, where the two cancel.",
      "If lights always added up like plain numbers, two lights together could never be dark. But a soap film has black places, and so has the pattern behind two slits.",
    ],
    fix: "First add the waves as arrows. Only then square the total to get the brightness.",
    always: "Add the waves first, then square. Never the other way around.",
  },
  {
    id: "square-forgotten", habit: "scaling", name: "Lost or misplaced a square",
    thinking: "You had the right pieces, and one of them went in with the wrong power. Between some things stands a square, a root or a sine, and between others nothing at all. Twice as much of one so often means twice as much of the other that a square is easy to pass over. And once you expect one, it is easy to put it where none belongs.",
    why: [
      "A wave twice as high brings 4 times the energy, and one half as high brings a quarter. So the length of the arrow is not yet the brightness.",
      "Beside a shadow it is the same the other way around. Move the wall 4 times as far away, and the bands are only twice as wide, because √4 is 2.",
    ],
    fix: "Ask what exactly goes with what: the height, the square of the height, a root, or the sine of an angle.",
    always: "Between a height and a brightness there is always a square.",
  },
  {
    id: "two-source-rule", habit: "limits", name: "Used the rule for two waves",
    thinking: "Two waves cancel when one is half a cycle behind the other. That rule is right and you know it well, so it is natural to look for the half wave or the half turn here too.",
    why: [
      "Take four arrows, each turned by 180° from the last. They cancel, that is true. But they have canceled long before, at 90°, where they make a square. With more waves the first darkness comes much sooner than the half turn.",
      "Or take an opening whose two edges differ by half a wave. The edges cancel each other, but the strips in between do not. They are all less than half a wave apart, and they still help each other. About 40 percent of the light is left.",
    ],
    fix: "With many waves, ask when the whole chain closes. That takes one full turn from the first arrow to the last.",
    always: "Many waves go dark after one full turn of the whole chain.",
  },
  {
    id: "upside-down", habit: "sums", name: "Turned the fraction over",
    thinking: "You took the right numbers and put them together the other way around. A short formula turns over quickly, and both ways look equally neat on paper.",
    why: [
      "Test it with an extreme. Lines that are close together throw the colors far apart. So in sin θ the spacing must stand below the line, where a smaller number makes a larger result.",
      "A sine can never be more than 1. If you get 4, or a tiny number where you expect a clear angle, the fraction is standing on its head.",
    ],
    fix: "Say it in words first: does more of this give more or less of that? Then put it above or below the line.",
    always: "Try an extreme number before you trust a fraction.",
  },
  {
    id: "wrong-order", habit: "part", name: "Lost count of the orders",
    thinking: "The first strong beam is the one we talk about most, so the m slips away when it is 1. Then it is missing when it should be 2 or 3, or the count of the beams comes out a little too low or too high.",
    why: [
      "Look at the back of a CD under a lamp. Beside the first rainbow you can find a second one, farther out and wider. Both show the same colors from the same tracks. What tells them apart is only m.",
      "In the second order neighbors differ by 2 whole waves. Everything that goes with the extra path is then twice as large: the sine of the angle, and how finely two colors are told apart. And m = 0 is a beam as well, the one straight on.",
    ],
    fix: "Write down m before you calculate. When you count beams, there is one straight on, and each order stands on both sides.",
    always: "Which order? Write m down first.",
  },
  {
    id: "spacing-or-length", habit: "names", name: "Took the spacing for the whole length",
    thinking: "A row has two lengths: from one line to the next, and from the first line to the last. Both belong to the problem, and the number of lines in a millimeter sounds like a third one. They are easy to mix up.",
    why: [
      "They have different jobs. Cover half of a grating with paper. The colors stay at the same angles, because the spacing has not changed. But they get blurred, because half of the lines are gone. So the spacing says where a beam goes, and the whole length says how thin it is.",
      "And 500 lines in a millimeter is not a spacing of 500 nm. It is 1 mm shared among 500 gaps, and that is 2,000 nm for each.",
    ],
    fix: "Label the two: d from line to line, L from end to end. One millimeter divided by the lines in it gives d.",
    always: "The spacing says where, the whole length says how sharp.",
  },
  {
    id: "one-way-only", habit: "part", name: "Counted only one way",
    thinking: "You followed the wave in one direction: in or out, down or up, to this side or that. That part is right, and it feels complete, because the other half of the trip looks just the same.",
    why: [
      "Shout at a cliff 170 m away. The echo comes back after 1 second and not after half a second, because the sound has to go there and back. A wave that is reflected at the back of a film, or at a lower layer of a crystal, makes the same double trip.",
      "On a slanted grating the way in and the way out both count. And whatever spreads out from the middle, such as a beam or the wave of a flat sheet, goes to both sides.",
    ],
    fix: "Follow the second wave with your finger, from the moment it parts from the first until it is beside it again.",
    always: "Trace the whole detour: there and back, in and out.",
  },
  {
    id: "flip-forgotten", habit: "direction", name: "Forgot that a wave can be turned over",
    thinking: "You counted what is there and compared it as if every wave began the same way up. In most problems that is all there is to it. But here one of the waves is upside down from the start.",
    why: [
      "Let a soap film drain in a ring. At the top it gets so thin that there is no extra path at all, and just there it turns black. Without a flip it would be the brightest place.",
      "Tie a rope to a door handle and send a hump along it. It comes back as a dip. Light does the same when it bounces off something in which it would go slower. Being upside down counts as much as half a wave of extra path. A reversed wave does not only fail to help. It takes away.",
    ],
    fix: "For each wave ask whether it is turned over. One flip swaps bright and dark, and two flips change nothing.",
    always: "Count the flips before you say bright or dark.",
  },
  {
    id: "wave-in-film", habit: "part", name: "Mixed up the waves in air and inside",
    thinking: "There are two wavelengths in play, the one in air and a shorter one inside the film or the glass. The question gives only one of them, and it does not warn you which one counts where.",
    why: [
      "Light goes slower in water or glass, but it shakes just as often. So each wave gets less far before the next one starts, and more of them fit into the same thickness.",
      "In soapy water green light of 532 nm is only 400 nm long. A path of 400 nm in the film is one whole wave there, though it would be only three quarters of a wave in air.",
    ],
    fix: "Ask where the two waves part, and count that path with the wavelength in there, λ/n. In a gap of air n is 1.",
    always: "Inside a material the wave is n times shorter.",
  },
  {
    id: "straight-rays", habit: "everyday", name: "Light only goes straight",
    thinking: "Sunbeams are straight, shadows look sharp, and you cannot see around a corner. So a narrower gap should let a narrower beam through, a wide source should give a wide beam, and behind an edge it should be dark.",
    why: [
      "Hold two fingers upright and close together in front of one eye, and look at a faraway lamp through the gap. As the gap closes, the lamp does not get thinner. It spreads into a streak to the left and right.",
      "Shadows look sharp only because light waves are so short. With sound you notice it at once: behind an open door you hear the talk in the next room wherever you stand.",
    ],
    fix: "Compare the opening with the wavelength. If it is many wavelengths wide, the wave goes nearly straight. If it is only a few, the wave spreads.",
    always: "Squeeze a wave and it spreads.",
  },
  {
    id: "paint-or-prism", habit: "everyday", name: "Looked for paint or a prism",
    thinking: "Colors come from colored things, such as paint and dye, or from a prism. That is true of nearly everything around you, so it is the first place to look.",
    why: [
      "Tilt a CD or blow on a soap bubble, and the colors move. Paint does not do that. And soapy water in a glass has no color at all.",
      "A prism sorts colors too, but by slowing them, and there blue is turned more than red. A grating sends red farther out than blue, because red waves are longer. So you can see which of the two was at work.",
    ],
    fix: "If the colors change when you tilt the thing, look for two or more waves that add up.",
    always: "Colors that move come from waves that add up.",
  },
  {
    id: "magnify-it", habit: "cause", name: "More magnifying shows more",
    thinking: "All your life a stronger lens or a brighter lamp has shown you things that you could not see before. So it seems that there is always a still stronger one that shows the rest.",
    why: [
      "Zoom into a photo on your phone. At first you see more, and then only larger blocks. The finer detail was never in the picture.",
      "A lens turns each point into a small blur. Its size is the wavelength divided by the width of the opening. Magnify, and the blur grows along with everything else. A brighter lamp makes a brighter blur. Only a shorter wave or a wider opening makes it smaller.",
    ],
    fix: "Ask how large the blur is, before any magnifying. What lies closer together than that is lost.",
    always: "Shorter waves or a wider opening. Nothing else sharpens.",
  },
  {
    id: "one-charge-law", habit: "limits", name: "Used the law for one charge",
    thinking: "You know the law for a single shaking charge: its wave goes with the acceleration and gets weaker with the distance. A sheet is made of charges, so it seems that it should do the same.",
    why: [
      "Look at a large white wall and step back. Each brick sends you less light, but more bricks move into the same part of your view, and the wall looks just as bright. With a sheet of charges the two balance exactly.",
      "The rings of a sheet also show you different moments of the past. Each ring brings the change of the velocity at its own moment, and all these changes together are the velocity.",
    ],
    fix: "Ask first whether it is one charge or a sheet that fills your view. For a sheet the field goes with the velocity, and it does not fade.",
    always: "One charge: acceleration, and it fades. A sheet: velocity, and it does not.",
  },
  {
    id: "units", habit: "units", name: "Lost a unit on the way",
    thinking: "The numbers went into the right places, but one of them was in nanometers, millimeters or degrees and the other was not. The names are so alike that they slip past the eye.",
    why: [
      "1 mm is a million nm. So a slip here makes an answer wrong by a factor of a thousand or a million, and that is also how you can notice it.",
      "Angles have two units as well. One radian is 57.3 degrees, and a formula such as λ/L gives the angle in radians.",
    ],
    fix: "Turn all lengths into one unit before you divide. At the end ask whether the size is plausible.",
    always: "Bring all lengths into one unit first.",
  },
  {
    id: "another-question", habit: "reading", name: "Answered another question",
    thinking: "What you worked out is a true number, and it belongs to this problem. But it is a step on the way, or it belongs to another place or another moment than the one in the question.",
    why: [
      "The sine of an angle is not the angle. A sine of 0.5 means 30°, and a sine of 0.3 means about 17°.",
      "It is the same with a row of sources. Straight ahead it is brightest, but the question may stand somewhere else. Say in words what your number is: the brightness straight ahead, the extra path in nanometers, the time for one cycle. Then you see whether that was asked.",
    ],
    fix: "Give your number its full name, with its unit, and compare it with the last sentence of the question.",
    always: "Name your number, then read the question once more.",
  },
  {
    id: "wrong-angle", habit: "viewpoint", name: "Took the wrong angle",
    thinking: "There are several angles in such a picture, and they stand side by side: measured from the upright line or from the surface, the whole turn or half of it, how the ray comes in or how far it is turned.",
    why: [
      "In a crystal θ is measured from the layers. A ray that only grazes them has a small θ, and the lower layer makes hardly any detour for it. So it is the sine that is needed here, for it is small as well. The cosine would be largest just then.",
      "In the formula for a row it is half of φ that goes into the sine, because the triangle at the center of the circle has only half an arrow in it.",
    ],
    fix: "Draw the small triangle and mark the angle in it before you take a sine.",
    always: "Say from which line the angle is measured.",
  },
];

const D = Math.PI / 180;
const sin = (degrees: number) => Math.sin(degrees * D);
const angle = (sine: number) => Math.asin(sine) / D;
/** Numbers in the middle of a sum keep four digits, so that it comes out right as it is written. */
const fine = (x: number) => num(x, 4);
/** "0.25 of a wave", "1.25 waves". */
const part = (x: number, one: string, more: string) => (num(x) === "1" ? `one whole ${one.slice(2)}` : `${num(x)} ${x < 1 ? `of ${one}` : more}`);
/** What should be nothing is nothing, and not 10⁻¹⁵. */
const tidy = (x: number) => (Math.abs(x) < 0.01 ? 0 : x);
/** A power of ten below a line goes into brackets. */
const par = (x: number) => (num(x).includes("×") ? `(${num(x)})` : num(x));
/** Nobody needs five digits in a choice: 564.48 is 564.5 there. */
const neat = (x: number) => (!Number.isInteger(x) && num(x).replace(/\D/g, "").replace(/^0+/, "").length > 4 ? num(round(x, 4)) : num(x));
const twice = (k: number) => (k === 2 ? "twice" : `${k} times`);
const par4 = (x: number) => (fine(x).includes("×") ? `(${fine(x)})` : fine(x));
const isWhole = (x: number) => Math.abs(x - Math.round(x)) < 1e-9;

type Wrong = [value: number, why: string, mistake: string, ...work: string[]];
interface Sum { question: string; value: number; unit?: string; why: string; wrong: Wrong[]; hint: string; solution: string[]; sense: string; proof: () => number; /** Always choices. */ pick?: boolean; show?: (v: number) => string }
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
const sum = (r: Random, { question, value, unit = "", why, wrong, hint, solution, sense, proof, pick, show = (v) => (num(v) === "1" && unit === "times" ? "Just as much" : `${neat(v).replace(/^10(?=[⁻¹²³⁴-⁹])/, "1 × 10")}${unit === "°" || unit === "%" || !unit ? "" : " "}${num(v) === "1" ? unit.replace(/^(\w{3,})s$/, "$1") : unit}`) }: Sum): Made => {
  const choose = pick || r.chance(0.35), possible = wrong.filter(([v]) => Number.isFinite(v) && (v > 0 || (choose && v === 0)));
  return {
    question, solution, sense, proof, right: { value, why, ...(choose && { text: show(value) }) },
    wrong: (choose ? chosen(r, value, possible) : possible).map(([v, because, mistake, ...work]) => ({ value: v, why: because, mistake, ...(choose && { text: show(v) }), ...(work.length > 0 && { work }) })),
    ...(!choose && { typed: { unit, hint } }),
  };
};
interface Say { question: string; right: [text: string, why: string]; wrong: [text: string, why: string, mistake: string, ...work: string[]][]; solution: string[]; sense: string; proof: () => string }
/** A problem with a statement for its answer. The proof works it out with numbers. */
const say = ({ right: [text, why], wrong, ...rest }: Say): Made => ({ ...rest, right: { text, value: text, why }, wrong: wrong.map(([t, w, mistake, ...work]) => ({ text: t, value: t, why: w, mistake, ...(work.length > 0 && { work }) })) });

/** Waves of height 1, laid tip to tail as arrows: each one's delay in degrees is given. The length of the sum. */
const together = (count: number, late: (i: number) => number, height: (i: number) => number = () => 1) => {
  let x = 0, y = 0;
  for (let i = 0; i < count; i++) { x += height(i) * Math.cos(late(i) * D); y += height(i) * Math.sin(late(i) * D); }
  return Math.hypot(x, y);
};
/** Goes outward in small steps from the middle of a beam until the wave no longer gets weaker. */
const firstDark = (size: (x: number) => number, step: number) => { let x = step; while (size(x + step) < size(x)) x += step; return x; };
/** A filter tuned to one wave adds up what it hears. A wave that is `gap` cycles a second away drops out of its sum for the first time after this many seconds. */
const filterTime = (gap: number) => firstDark((t) => together(60, (i) => 6 * gap * t * i), 1 / gap / 300);
/** How much farther it is to a very distant place than from the start of a line, for a point at (x, y). The direction leans `sine` to the side of the upright line. */
const farther = (x: number, y: number, sine: number, far = 1e6) => { const px = far * sine, py = far * Math.sqrt(1 - sine * sine); return Math.hypot(px - x, py - y) - Math.hypot(px, py); };

const LIGHTS = [["red", 656], ["red", 633], ["red", 650], ["orange", 610], ["yellow", 589], ["yellow", 578], ["green", 546], ["green", 532], ["blue-green", 486], ["blue", 450], ["blue", 470], ["violet", 405], ["violet", 420]] as const;
/** Many equal sources: all of them, one of them, what is asked about them, and the word for it. */
const ROWS = [
  ["fine slits with light behind them", "slit", "How bright is it there", "the light"], ["masts that send the same radio wave", "mast", "How much power arrives there", "the signal"],
  ["small loudspeakers that play the same note", "loudspeaker", "How much power arrives there", "the sound"], ["radar aerials that send the same wave", "aerial", "How much power arrives there", "the radar wave"],
  ["mirrors that all throw back the same laser light", "mirror", "How bright is it there", "the light"],
] as const;

const ideas: Idea[] = [
  {
    id: "arrow-chain", name: "Many equal waves in a row",
    spot: "Several equal sources stand in a row, and each wave comes a little later than the one before. How strong is the sum, or when is it gone?",
    teach: [
      "Think of a folding ruler with 12 pieces. Opened out straight it is as long as it can be. Bend every joint by the same small angle, and it curls. Bend every joint by 30°, and the last piece touches the first, because 12 × 30° is one full turn. The distance from end to end is then zero.",
      "Each piece is one wave. The angle at the joint is how much later it comes than the wave before. The straight line from end to end is the height of all the waves together. So straight ahead, where nothing is late, 12 waves give a height of 12, and the energy is 12 × 12 = 144 times that of one.",
      "Bend it farther than the ring, and the end runs past the start. After one and a half turns the two ends lie on opposite sides of the circle, and a little light is back. In between you need the formula: divide sin(nφ/2) by sin(φ/2), and square. The upper sine belongs to the whole ruler, and the lower one to a single piece.",
    ],
    see: {
      demo: { widget: "arrowrow" },
      guess: "Set 12 arrows and an angle of 0°. The strength reads 144. At 30° it is gone. Now guess how strong the faint beam behind this first darkness gets, before you turn on to about 45°.",
      saw: "It reaches only about 7, which is a twentieth of the 144. The chain has gone around one and a half times there, so its ends are no farther apart than the width of a small circle.",
    },
    plan: [
      "Find φ, the angle by which each wave is later than the one before.",
      "Straight ahead φ is 0: the height is n and the brightness is n².",
      "The first darkness is where n × φ is 360°.",
      "Anywhere else: sin(nφ/2) divided by sin(φ/2), and then square it.",
    ],
    say: {
      ask: "Ten loudspeakers play the same note in step. Straight ahead you get 100 times the power of one. Where do the other 90 come from?",
      points: ["Waves in step add their heights, so the height is 10 times as large", "Energy goes with the square of the height", "In most other directions the waves cancel and little arrives", "Over all directions together it is just what ten loudspeakers send out"],
      model: "Straight ahead all ten waves arrive in step, so the sum is ten times as high, and its energy is a hundred times as large. No energy is made. In most other directions the waves are out of step and nearly cancel, so less arrives there than ten loudspeakers would give on their own. The beam is strong because it is narrow. If you add up all directions, you get ten times one loudspeaker.",
    },
    step: "The formula for n sources",
    before: { lesson: "interference", what: "how two waves are added as arrows, and what it means that one is late by an angle" },
    make: (r, level): Made | null => {
      const [manyOf, one, ask, what] = r.pick(ROWS), alone = `compared with one ${one} alone`;
      const row = (n: number) => r.pick([`${n} equal ${manyOf} stand in a row, all in step.`, `A row is made of ${n} equal ${manyOf}, all in step.`, `Take ${n} equal ${manyOf}, evenly spaced in a row and all in step.`]);
      if (level === 1) {
        if (r.chance(0.5)) {
          const n = r.pick([3, 4, 5, 6, 7, 8, 9, 10, 12, 15, 20, 25, 30, 40, 50]);
          if (r.chance(0.6)) return sum(r, {
            question: `${row(n)} You are far away, straight ahead of the row. ${ask}, ${alone}?`,
            value: n * n, unit: "times",
            why: `All the waves arrive in step, so the sum is ${n} times as high. The energy goes with the square: ${n} × ${n} = ${num(n * n)}.`,
            wrong: [
              [n, `That is how many times higher the wave is. The energy goes with the square of the height.`, "energies-added", `${n} times 1 is ${n}`],
              [2 * n, `The square of ${n} is ${n} × ${n}, not 2 × ${n}.`, "square-forgotten", `2 × ${n} = ${2 * n}`],
              ],
            hint: "How high is the sum of the waves when all of them are in step? The energy goes with the square of that.",
            solution: ["Straight ahead all the paths are equally long, so all the waves arrive in step.", `Laid tip to tail, the ${n} arrows make one straight line, ${n} times as long as one of them.`, `The energy goes with the square of the height: ${n} × ${n} = ${num(n * n)}.`],
            sense: `It is more than ${n} ${one === "slit" ? "slits" : `${one}s`} give on average. In other directions there is less, and all in all it comes out even.`,
            proof: () => together(n, () => 0) ** 2,
          });
          return sum(r, {
            question: `A row is made of equal ${manyOf}, all in step. Far away, straight ahead, ${what} is ${num(n * n)} times as strong as from one ${one} alone. How many are there in the row?`,
            value: n, unit: `${one}s`,
            why: `The height is √${num(n * n)} = ${n} times that of one wave, so ${n} waves arrive in step.`,
            wrong: [
              [n * n, "Then each one would only add its own energy. But the waves add first, and the energy goes with the square of the sum.", "energies-added", `${num(n * n)} times the energy, ${num(n * n)} of them`],
              [(n * n) / 2, "You halved it. To undo a square, take the root.", "square-forgotten", `${num(n * n)} / 2 = ${num((n * n) / 2)}`],
              [n * n * n * n, "You squared once more. The square has to be undone.", "upside-down", `${num(n * n)}² = ${num(n ** 4)}`],
            ],
            hint: "The energy is the square of the height. How high must the sum be?",
            solution: ["Straight ahead all the waves are in step, so n of them make a wave n times as high.", `Then the energy is n² times that of one, and here n² = ${num(n * n)}.`, `The root is ${n}.`],
            sense: `Try it: ${n} arrows in a line are ${n} long, and ${n} × ${n} is ${num(n * n)}.`,
            proof: () => { let k = 1; while (together(k, () => 0) ** 2 < n * n - 1e-6) k++; return k; },
          });
        }
        const n = r.pick([3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20, 24, 30, 36, 40, 45, 60, 72, 90, 100, 120]), first = 360 / n;
        return sum(r, {
          question: `${row(n)} You start straight ahead of the row and walk slowly to one side, until ${what} is gone for the first time. By how many degrees does each wave now arrive later than the one before it?`,
          value: first, unit: "°",
          why: `The ${n} arrows have curled into a closed ring. That is one full turn in ${n} equal steps: 360° / ${n} = ${num(first)}°.`,
          wrong: [
            [180, `At 180° neighbors do cancel in pairs. But long before that, the ${n} arrows have closed into a ring.`, "two-source-rule", "half a turn from each to the next"],
            [180 / n, "Then the whole chain has made only half a turn, and its ends lie across the circle from each other. A good part of the wave is left.", "two-source-rule", `180° / ${n} = ${num(180 / n)}°`],
            [360, "That is the turn of the whole chain. If each arrow were turned by 360° from the last, all would be in step again.", "another-question", "one full turn"],
          ],
          hint: "The total is nothing when the chain of arrows closes into a ring. How far has it turned in all?",
          solution: ["Each wave is an arrow, turned a little farther than the one before.", "The sum is nothing for the first time when the chain has curled into a ring, so that its end meets its beginning.", `A ring is one full turn, 360°. Shared among ${n} arrows, that is 360° / ${n} = ${num(first)}°.`],
          sense: `${n > 20 ? "So little is enough, because there are so many of them. That is why a long row makes a thin beam." : "More sources would need an even smaller angle, and their beam would be thinner."}`,
          proof: () => firstDark((x) => together(n, (i) => i * x), first / 300),
        });
      }
      if (level === 2) {
        if (r.chance(0.65)) {
          const n = r.pick([3, 4, 5, 6, 7, 8, 9, 10, 12]), late = r.pick([10, 12, 15, 20, 24, 30, 36, 40, 45, 50, 60, 70, 72, 80, 90, 100, 110, 120, 135, 140, 150]), whole = (n * late) / 2, half = late / 2;
          const up = round(sin(whole), 4), down = round(sin(half), 4), ratio = up / down, value = ratio * ratio;
          if (value < 0.1 || whole > 540 || Math.abs(value - n) < 0.06 * n || Math.abs(value - 1) < 0.02) return null;
          return sum(r, {
            question: `${row(n)} You look at it from the side. There each wave arrives ${late}° later than the one before. ${ask}, ${alone}? (sin ${num(whole)}° = ${num(up)}, sin ${num(half)}° = ${num(down)}.)`,
            value, unit: "times",
            why: `Half of the whole turn is ${num(whole)}° and half of one step is ${num(half)}°. The square of ${num(up)} / ${num(down)} is ${num(value)}.`,
            wrong: [
              [Math.abs(ratio), "That is how high the wave is. The energy goes with the square of it.", "square-forgotten", `${num(Math.abs(up))} / ${num(down)} = ${num(Math.abs(ratio))}`],
              [n, `You added the energies of ${n} waves. The waves themselves add first, and here they partly cancel.`, "energies-added", `${n} × 1 = ${n}`],
              [n * n, "That is the brightness straight ahead, where all the waves are in step. Here each one is late.", "another-question", `${n}² = ${n * n}`],
              [tidy((sin(2 * whole) / sin(late)) ** 2), "You used the whole angles. In the triangle at the center of the circle there is only half of each.", "wrong-angle", `sin(${num(2 * whole)}°) / sin(${late}°), squared`],
            ],
            hint: "Take the sine of half the whole turn, divide by the sine of half a step, and square.",
            solution: [
              `The arrows curl. In all the chain turns by ${n} × ${late}° = ${num(2 * whole)}°.`,
              `The formula needs half of each angle: ${num(whole)}° for the whole chain and ${num(half)}° for a single arrow.`,
              `The height, compared with one wave, is ${num(Math.abs(up))} / ${num(down)} = ${fine(Math.abs(up / down))}.${up < 0 ? " (The minus sign of the sine drops out, because we square.)" : ""}`,
              `The energy is the square of that, about ${num(value)}.`,
            ],
            sense: `Straight ahead it would be ${n * n}. To the side the chain is curled, so it has to be less.`,
            proof: () => together(n, (i) => i * late) ** 2,
          });
        }
        const n = r.pick([4, 5, 6, 8, 9, 10, 12, 15, 18, 20, 27, 30, 36, 45, 54, 60]), late = 540 / n, down = round(sin(270 / n), 4), value = 1 / (down * down);
        return sum(r, {
          question: `${row(n)} You walk to the side, past the first darkness, until a little of ${what} is back. There the whole chain of ${n} arrows makes one and a half turns. ${ask}, ${alone}? (sin ${num(270 / n)}° = ${num(down)}.)`,
          value, unit: "times",
          why: `Half of one and a half turns is 270°, and its sine is −1. Half of one step is ${num(270 / n)}°. So the height is 1 / ${num(down)} and the energy is the square of it, ${num(value)}.`,
          wrong: [
            [1 / down, "That is the height of the wave. Square it to get the energy.", "square-forgotten", `1 / ${num(down)} = ${num(1 / down)}`],
            [n * n, "That is the strong beam straight ahead, where the chain is stretched out. Here it goes around one and a half times.", "another-question", `${n}² = ${num(n * n)}`],
            [n, `You added the energies of ${n} waves. But the arrows go around in a circle, and most of them cancel.`, "energies-added", `${n} × 1 = ${n}`],
          ],
          hint: "Half of the whole turn is 270°. Half of one step is a much smaller angle.",
          solution: [
            `One and a half turns are 540°. Shared among ${n} arrows, each step is ${num(late)}°.`,
            `The formula needs the halves: 270° for the whole chain and ${num(270 / n)}° for one step.`,
            `The height is sin 270° / sin ${num(270 / n)}°. Without its sign that is 1 / ${num(down)} = ${num(1 / down)}.`,
            `Squared, it is about ${num(value)} times one ${one}.`,
          ],
          sense: `Straight ahead it is ${num(n * n)}, so this faint beam has only about 1/${Math.round((n * n) / value)} of that.`,
          proof: () => together(n, (i) => i * late) ** 2,
        });
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const n = r.pick([3, 4, 5, 6, 8]), wave = r.pick([0.5, 1, 2, 3, 4, 5, 6, 10]), share = r.pick([0.25, 0.3, 0.4, 0.5, 0.6, 0.75, 1]), s = r.pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.8]), set = r.pick([-60, -45, -30, 30, 45, 60, 90]);
        const path = 360 * share * s, late = path + set, u = round(sin((n * late) / 2), 4), v = round(sin(late / 2), 4), value = (u / v) ** 2, plain = (sin((n * path) / 2) / sin(path / 2)) ** 2;
        if (!isWhole(path) || late < 10 || late > 170 || value < 0.2 || value > 0.95 * n * n || Math.abs(value - n) < 0.06 * n || Math.abs(value - 1) < 0.02) return null;
        return sum(r, {
          question: `${n} equal aerials stand in a row, ${num(share * wave)} m apart, and send radio waves ${num(wave)} m long. You are far away in a direction with sin θ = ${s}, where each aerial is a little farther from you than the one before. Besides, each one is set to run ${Math.abs(set)}° ${set > 0 ? "later" : "earlier"} than the one before. How much power reaches you, compared with one aerial?`,
          value, unit: "times",
          why: `The longer path makes each wave ${num(path)}° late, and the setting makes it ${Math.abs(set)}° ${set > 0 ? "later still" : "earlier"}. That leaves φ = ${num(late)}°, and the formula gives ${num(value)}.`,
          wrong: [
            [plain, `You counted only the longer path. The aerials also run ${Math.abs(set)}° out of step on purpose.`, "another-question", `φ = ${num(path)}°, which gives ${num(plain)}`],
            [Math.sqrt(value), "That is the height of the wave. Square it to get the power.", "square-forgotten", `${num(Math.sqrt(value))}`],
            [n, `You added the powers of ${n} aerials. The waves add first, and they are not in step here.`, "energies-added", `${n} × 1 = ${n}`],
            [n * n, "That would need all the waves in step.", "another-question", `${n}² = ${n * n}`],
          ],
          hint: "First find the whole lag φ from one wave to the next: 360° × d sin θ / λ from the longer path, and then the setting.",
          solution: [
            `The next aerial is farther from you by d sin θ = ${num(share * wave)} × ${s} = ${num(share * wave * s)} m. That is ${num(share * s)} of a wavelength, or ${num(path)}°.`,
            `Together with the setting, each wave is ${num(path)}° ${set > 0 ? "+" : "−"} ${Math.abs(set)}° = ${num(late)}° later than the one before.`,
            `Half of the whole turn is ${n} × ${num(late)}° / 2 = ${num((n * late) / 2)}°, and half of one step is ${num(late / 2)}°.`,
            `Their sines are ${num(u)} and ${num(v)}. The height is ${num(Math.abs(u))} / ${num(v)} = ${fine(Math.abs(u / v))}, and its square is about ${num(value)}.`,
          ],
          sense: `${set < 0 ? "The setting makes up for a part of the longer path, so the beam is turned toward your side." : "The setting makes the lag even larger, so the beam is turned away from you."} The most it could be is ${n * n}.`,
          proof: () => { let x = 0, y = 0; for (let i = 0; i < n; i++) { const a = 2 * Math.PI * (farther(-i * share, 0, s) + (i * set) / 360); x += Math.cos(a); y += Math.sin(a); } return x * x + y * y; },
        });
      }
      if (kind === 1) {
        const n = r.pick([5, 6, 7, 8, 9, 10, 12, 15, 16, 20, 25]), k = r.int(1, Math.min(4, Math.floor((n - 1) / 2))), left = n - 2 * k, value = 100 * (left / n) ** 2, [things, how] = r.pick([["loudspeakers", "Someone has swapped the two wires of"], ["aerials", "By mistake the cables are turned around at"], ["underwater loudspeakers of a ship's sonar", "The plugs are the wrong way around at"]] as const);
        return sum(r, {
          question: `${n} equal ${things} stand in a row and should all run in step. ${how} ${k === 1 ? "one" : k} of them, so ${k === 1 ? "this one pushes" : "these push"} whenever the others pull. What percent of the full power is left far away, straight ahead?`,
          value, unit: "%",
          why: `${n - k} arrows point forward and ${k} ${k === 1 ? "points" : "point"} back. That leaves ${left} of ${n} in height, and (${left}/${n})² = ${num(value / 100)} of the power.`,
          wrong: [
            [100 * ((n - k) / n) ** 2, `You counted the reversed ${k === 1 ? "one" : "ones"} as missing. But ${k === 1 ? "it still sends" : "they still send"}, and ${k === 1 ? "its wave takes" : "their waves take"} away from the others.`, "flip-forgotten", `(${n - k}/${n})² = ${num(((n - k) / n) ** 2)}`],
            [(100 * left) / n, "That is what is left of the height. The power goes with the square of it.", "square-forgotten", `${left}/${n} = ${num(left / n)}`],
            [(100 * (n - k)) / n, "You counted the power of those that are right. The waves add first, and only then comes the square.", "energies-added", `${n - k}/${n} = ${num((n - k) / n)}`],
          ],
          hint: "Lay the arrows in a line. Which way do the reversed ones point?",
          solution: [
            "Straight ahead all the paths are equally long, so the arrows lie along one line.",
            `${n - k} of them point forward. The ${k === 1 ? "reversed one points" : `${k} reversed ones point`} backward and ${k === 1 ? "takes" : "take"} away as much as ${k === 1 ? "one" : `${k}`} of the others ${k === 1 ? "gives" : "give"}.`,
            `The sum is ${n - k} − ${k} = ${left} long, instead of ${n}.`,
            `The power goes with the square: (${left}/${n})² = ${num(value / 100)}, or ${num(value)} percent.`,
          ],
          sense: `${k === 1 ? "One reversed source costs" : `${k} reversed sources cost`} ${num(100 - value)} percent of the power, though everything still runs.`,
          // Watch the sum over one cycle and average its square.
          proof: () => { let bad = 0, good = 0; for (let t = 0; t < 360; t += 3) { let a = 0; for (let i = 0; i < n; i++) a += (i < k ? -1 : 1) * Math.cos(t * D); bad += a * a; good += (n * Math.cos(t * D)) ** 2; } return (100 * bad) / good; },
        });
      }
      const n = r.pick([10, 12, 15, 20, 25, 30, 40]), k = r.pick([2, 3, 4, 5]);
      const less = k === 2 ? "half" : `1/${k}`;
      const words = (high: number, wide: number) => `${twice(high)} as strong and ${wide > 1 ? `${twice(wide)} as wide` : wide === 1 ? "just as wide" : wide === 0.5 ? "half as wide" : `1/${Math.round(1 / wide)} as wide`}`;
      return say({
        question: `A row has ${n} equal ${manyOf}, all in step. You make it longer with more of them at the same spacing, until there are ${k * n}. What happens to the beam straight ahead?`,
        right: [`It gets ${words(k * k, 1 / k)}`, `The sum is ${twice(k)} as high, so the energy is ${k * k} times as large. And ${twice(k)} as many arrows close into a ring with ${less} of the angle.`],
        wrong: [
          [`It gets ${words(k, 1)}`, `The waves add before they are squared, so the energy there grows by ${k} × ${k}. And a longer row makes a thinner beam.`, "energies-added", `${twice(k)} as many, ${twice(k)} as much`],
          [`It gets ${words(k * k, k)}`, "The strength is right. But a wider row makes the beam thinner: with more arrows, a smaller angle already closes the ring.", "straight-rays", "a wider row, a wider beam"],
          [`It gets ${words(k, 1 / k)}`, `The width is right. But it is the height that is ${twice(k)} as large, and the energy goes with its square.`, "square-forgotten", `${twice(k)} the height`],
        ],
        solution: [
          `Straight ahead ${twice(k)} as many arrows lie in one line. The sum is ${twice(k)} as high, and the energy ${k} × ${k} = ${k * k} times as large.`,
          `The beam ends where the chain closes into a ring. With ${n} arrows each step is 360° / ${n} = ${num(360 / n)}°, and with ${k * n} arrows only ${num(360 / (k * n))}°.`,
          `The spacing is the same, so ${less} of the step means ${less} of the way to the side.`,
        ],
        sense: `${k * k} times as strong in ${less} of the width carries ${twice(k)} the energy, which is just what ${twice(k)} as many send out.`,
        proof: () => {
          const high = Math.round((together(k * n, () => 0) / together(n, () => 0)) ** 2), dark = (m: number) => firstDark((x) => together(m, (i) => i * x), 360 / m / 60);
          return `It gets ${words(high, Math.round((dark(k * n) / dark(n)) * 60) / 60)}`;
        },
      });
    },
  },
  {
    id: "grating", name: "Where a grating sends each color",
    spot: "Light meets many fine lines, evenly spaced: a grating, a CD, wires, rows of atoms. Where do the strong beams go, and how many are there?",
    teach: [
      "Lay a board 2 m long flat on the floor and lift one end by 50 cm. It rises at the slope whose sine is 50/200 = 0.25. Lift the end by 70 cm, and the board stands steeper, with a sine of 0.35. You cannot lift it by more than 2 m, however hard you try.",
      "Between two neighboring lines of a grating lies such a board. Its length is the spacing d, and how far its end is lifted is the extra path of one wave. All the waves agree when this extra path is a whole wavelength. So red, with its longer waves, has to lean farther than blue. The rule is d sin θ = λ.",
      "Lift the end by two or three wavelengths, and all agree again. Those are the higher orders, d sin θ = m λ. The board also says when it is over: if m λ is longer than d, there is no such beam. Lines closer together than one wavelength give no side beam at all to light that comes straight in.",
      "If the light comes in at a slant, it is already out of step when it arrives. Then what counts is the difference of the two paths: d (sin θ out − sin θ in) = m λ.",
    ],
    see: {
      demo: { plot: "grating" },
      guess: "Set 10 slits with a spacing of 2 wavelengths. The first beam beside the middle stands at 30°. If you double the spacing to 4 wavelengths, will it move outward or inward? And how many beams will there be on each side?",
      saw: "It moves inward, to about 14.5°, for now sin θ is 1/4. A second beam stands at 30° and a third at about 49°. (The fourth would be at 90°, beyond the end of the graph.) Wider spacing brings the beams closer together. The number of slits does not move them. It only makes them thinner.",
    },
    plan: [
      "Find the spacing d. If the lines in a millimeter are given, divide 1 mm by them.",
      "Write down the order m, and put all lengths into nanometers.",
      "sin θ = m λ / d. If that comes out above 1, there is no such beam.",
      "Read the last sentence: does it want the sine, the angle, or the number of beams?",
      "If the light comes in at a slant, add the sine of the way in.",
    ],
    say: {
      ask: "Why does a CD show a rainbow, and why is red farther out than blue?",
      points: ["The tracks are evenly spaced, and each throws back a wave", "In some directions neighbors differ by one whole wavelength, and all agree", "Red waves are longer, so they need a larger angle for that", "No dye and no prism is needed"],
      model: "The tracks on a CD are fine lines, evenly spaced, and each of them sends light back. In most directions these waves cancel. They agree only where the path from one track is a whole wavelength longer than from the next. For a longer wave I have to lean farther to the side before that happens. Red has the longest waves, so its bright direction is farther out than that of blue, and white light is spread into a rainbow.",
    },
    step: "Reading colors",
    before: { lesson: "interference", what: "the small triangle with the extra path d sin θ in it, and why whole wavelengths give a strong beam" },
    make: (r, level): Made | null => {
      const [color, wave] = r.pick(LIGHTS);
      if (level === 1) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const three = r.some([["violet", 410], ["blue", 460], ["green", 530], ["yellow", 580], ["orange", 610], ["red", 680]] as const, 3).toSorted((a, b) => a[1] - b[1]), out = r.chance(0.6), pick = out ? three[2] : three[0], other = out ? three[0] : three[2];
          const [thing, d] = r.pick([["the back of a CD", 1600], ["a grating", 2000], ["a DVD", 740], ["the fine wires of a sieve", 5000], ["a strip of holographic foil", 1000]] as const);
          const names = r.shuffle(three).map(([c]) => c);
          return say({
            question: `Light of three colors, ${names[0]}, ${names[1]} and ${names[2]}, falls on ${thing}. In the first rainbow beside the middle, which of them lies ${out ? "farthest from" : "closest to"} the middle?`,
            right: [capital(pick[0]), `Its waves are the ${out ? "longest" : "shortest"} of the three, so neighbors get one wave out of step at the ${out ? "largest" : "smallest"} angle.`],
            wrong: [
              [capital(other[0]), `In a prism ${other[0]} would be there. A grating does it the other way around, for it goes by the length of the waves.`, "paint-or-prism", out ? `${other[0]} is bent most` : `${other[0]} is bent least`],
              [capital(three[1][0]), "Its wavelength lies between the other two, and so does its direction.", "another-question", "the one in between"],
            ],
            solution: ["The strong beams are where neighbors differ by one whole wavelength: d sin θ = λ.", "The spacing d is the same for all colors, so a longer wave needs a larger angle.", `Of these three, ${pick[0]} has the ${out ? "longest" : "shortest"} waves, about ${pick[1]} nm. So it lies ${out ? "farthest out" : "closest to the middle"}.`],
            sense: "The order from the inside out is violet, blue, green, yellow, orange, red. With a prism it is the other way around.",
            proof: () => capital(three.toSorted((a, b) => (out ? -1 : 1) * (solve((s) => farther(-1, 0, s) - a[1] / d, 0, 0.999) - solve((s) => farther(-1, 0, s) - b[1] / d, 0, 0.999)))[0][0]),
          });
        }
        const d = r.pick([800, 1000, 1200, 1250, 1500, 1600, 1800, 2000, 2400, 2500, 3000, 3200, 4000, 5000]);
        if (wave / d > 0.85) return null;
        if (kind === 1) return sum(r, {
          question: `A grating has lines ${num(d)} nm apart. ${capital(color)} light of ${wave} nm falls straight on it. What is sin θ for the first bright beam beside the middle?`,
          value: wave / d,
          why: `Neighbors must differ by one whole wavelength: d sin θ = λ. So sin θ = ${wave} / ${num(d)} = ${num(wave / d)}.`,
          wrong: [
            [d / wave, "No sine is larger than 1. The spacing belongs below the line.", "upside-down", `${num(d)} / ${wave} = ${num(d / wave)}`],
            [wave / (2 * d), "There neighbors are only half a wave apart, and they cancel. For a strong beam it must be a whole one.", "two-source-rule", `${wave / 2} / ${num(d)} = ${num(wave / (2 * d))}`],
            [(2 * wave) / d, "That is the second beam, where neighbors differ by two waves.", "wrong-order", `2 × ${wave} / ${num(d)} = ${num((2 * wave) / d)}`],
            [angle(wave / d), "That is the angle in degrees. The question asks for its sine.", "another-question", `θ = ${num(angle(wave / d))}°`],
          ],
          hint: "In the first beam neighbors differ by one wavelength: d sin θ = λ.",
          solution: ["In a strong beam all the waves are in step, so neighbors differ by a whole number of wavelengths.", `In the first one beside the middle it is just one: d sin θ = λ.`, `So sin θ = ${wave} / ${num(d)} = ${num(wave / d)}.`],
          sense: `That is an angle of about ${num(angle(wave / d), 2)}°. A sine must lie between 0 and 1, and this one does.`,
          proof: () => solve((s) => farther(-1, 0, s) - wave / d, 0, 0.999),
        });
        const s = round(wave / d);
        return sum(r, {
          question: `The light of a lamp has only one color. It falls straight on a grating with lines ${num(d)} nm apart, and the first bright beam beside the middle is at sin θ = ${num(s)}. How long are the waves, in nm?`,
          value: d * s, unit: "nm",
          why: `In the first beam neighbors differ by one wavelength, and that is d sin θ = ${num(d)} × ${num(s)} = ${num(d * s, 4)} nm.`,
          wrong: [
            [d / s, "That would be longer than the spacing. The extra path is a part of d, so multiply by the sine.", "upside-down", `${num(d)} / ${num(s)} = ${num(d / s)}`],
            [(d * s) / 2, "Half a wave from one to the next makes them cancel. In the bright beam it is a whole one.", "two-source-rule", `${num(d)} × ${num(s)} / 2 = ${num((d * s) / 2)}`],
            [2 * d * s, "The extra path from one line to the next is d sin θ, counted once. It is one wavelength in the first beam.", "wrong-order", `2 × ${num(d)} × ${num(s)} = ${num(2 * d * s)}`],
          ],
          hint: "How much farther is it from one line than from the next? In the first beam that is one wavelength.",
          solution: ["The path from one line is longer than from the next by d sin θ.", "In the first bright beam this is exactly one wavelength.", `λ = ${num(d)} × ${num(s)} = ${num(d * s, 4)} nm.`],
          sense: `That is ${color} light. It lies between 400 and 700 nm, as every wave that we can see does.`,
          proof: () => farther(-1, 0, s) * d,
        });
      }
      if (level === 2) {
        const N = r.pick([100, 150, 200, 250, 300, 400, 500, 600, 800, 1000, 1200]), d = 1e6 / N, most = d / wave;
        if (r.chance(0.55)) {
          const m = r.pick([1, 2, 2, 2, 3, 3, 4]), s = (m * wave) / d, value = angle(s);
          if (s > 0.93 || s < 0.08) return null;
          const naive = (m * wave) / N;
          return sum(r, {
            question: `A grating has ${num(N)} lines in each millimeter. ${capital(color)} light of ${wave} nm falls straight on it. At what angle from the middle does the beam of order ${m} leave?`,
            value, unit: "°",
            why: `The lines are ${fine(d)} nm apart, so sin θ = ${m === 1 ? "" : `${m} × `}${wave} / ${fine(d)} = ${num(s)}, and θ = ${num(value)}°.`,
            wrong: [
              ...(m > 1 ? [[angle(wave / d), `That is the first order. In order ${m} neighbors differ by ${m} waves.`, "wrong-order", `sin θ = ${wave} / ${fine(d)} = ${num(wave / d)}`] as Wrong] : []),
              ...(naive < 1 ? [[angle(naive), `You took ${num(N)} for the spacing in nm. It is the number of lines in 1 mm, so the spacing is 1,000,000 nm / ${num(N)}.`, "spacing-or-length", `sin θ = ${m === 1 ? "" : `${m} × `}${wave} / ${num(N)} = ${num(naive)}`] as Wrong] : []),
              [90 - value, "That is the angle measured from the surface of the grating. In this rule θ is measured from straight ahead.", "wrong-angle", `90° − ${num(value)}° = ${num(90 - value)}°`],
              [s, "That is the sine. One step is left: which angle has this sine?", "another-question", `sin θ = ${num(s)}`],
            ],
            hint: "First the spacing: 1 mm is 1,000,000 nm, shared among the lines. Then d sin θ = m λ.",
            solution: [
              `One millimeter is 1,000,000 nm. Shared among ${num(N)} gaps, that makes d = ${num(d, 4)} nm.`,
              `In order ${m} neighbors differ by ${m === 1 ? "one wave" : `${m} waves`}: sin θ = ${m === 1 ? "" : `${m} × `}${wave} / ${num(d, 4)} = ${num(s)}.`,
              `The angle with this sine is ${num(value)}°.`,
            ],
            sense: `${s > 0.7 ? "That is far to the side. The next order may not exist any more." : "The sine is well below 1, so there is such a beam."}`,
            proof: () => solve((a) => farther(-1, 0, sin(a)) - (m * wave) / d, 0, 89),
          });
        }
        const M = Math.floor(most), rest = most - M;
        if (M < 1 || M > 7 || rest < 0.06 || rest > 0.94) return null;
        const byLines = r.chance(0.5);
        return sum(r, {
          question: `${capital(color)} light of ${wave} nm falls straight on a grating with ${byLines ? `${num(N)} lines in each millimeter` : `lines ${fine(d)} nm apart`}. How many bright beams come out on the other side in all, counting the one straight on?`,
          value: 2 * M + 1, unit: "beams",
          why: `d is ${num(most)} wavelengths long, so the order can go up to ${M}. That makes ${M} on each side and one in the middle.`,
          wrong: [
            [2 * M, "You left out the beam straight on, with m = 0. It is there for every grating.", "wrong-order", `2 × ${M} = ${2 * M}`],
            [M, "That is the highest order. Each order comes out on both sides, and there is one beam in the middle.", "wrong-order", `${fine(d)} / ${wave} = ${num(most)}, so ${M}`],
            [2 * M + 3, `Order ${M + 1} would need a sine of ${num((M + 1) / most)}, and no sine is larger than 1.`, "wrong-order", `2 × ${M + 1} + 1 = ${2 * M + 3}`],
          ],
          hint: "The sine cannot be more than 1. Which is the highest order m that fits? Then count both sides and the middle.",
          solution: [
            `${byLines ? `The spacing is 1,000,000 / ${num(N)} = ${num(d, 4)} nm. ` : ""}In order m the sine is m × ${wave} / ${num(d, 4)}, and it can be 1 at the most.`,
            `So m can be at most ${num(d, 4)} / ${wave} = ${num(most)}. The highest whole number is ${M}.`,
            `On each side there ${M === 1 ? "is 1 beam" : `are ${M} beams`}, and one goes straight on: 2 × ${M} + 1 = ${2 * M + 1}.`,
          ],
          sense: "It must be an odd number, because the two sides are alike and there is one in the middle.",
          // Look in all directions with 12 lines and count the peaks.
          proof: () => { let count = 0; for (let k = -3000; k <= 3000; k++) { const p = (x: number) => together(12, (i) => 360 * i * most * (x / 3001)); if (p(k) > 11.5 && p(k) >= p(k - 1) && p(k) > p(k + 1)) count++; } return count; },
        });
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [m1, m2, low, high] = r.pick([[2, 3, 630, 700], [3, 2, 405, 460], [3, 4, 560, 700], [4, 3, 420, 520], [1, 2, 820, 1300], [4, 5, 520, 700], [2, 1, 201, 340]] as const), first = 5 * Math.ceil(r.int(low, high) / 5), value = (m1 * first) / m2;
        const kindOf = (l: number) => (l < 400 ? "ultraviolet" : l > 700 ? "infrared" : l < 440 ? "violet" : l < 490 ? "blue" : l < 565 ? "green" : l < 590 ? "yellow" : l < 625 ? "orange" : "red");
        if (value > 700 || value < 400) return null;
        return sum(r, {
          question: `Behind a grating a detector stands where ${kindOf(first)} light of ${num(first)} nm arrives in order ${m1}. At exactly the same angle, light of another wavelength arrives in order ${m2}. A filter should keep it out. Which wavelength is that, in nm?`,
          value, unit: "nm",
          why: `The same angle means the same extra path: ${m1} × ${num(first)} = ${num(m1 * first)} nm. In order ${m2} that is ${m2 === 1 ? "one wave" : `${m2} waves`} of ${num(value)} nm.`,
          wrong: [
            [(m2 * first) / m1, `The orders are swapped. ${m2 === 1 ? "One wave" : `${m2} waves`} of this length would be ${num((m2 * m2 * first) / m1)} nm long, not ${num(m1 * first)}.`, "upside-down", `${m2} × ${num(first)} / ${m1} = ${num((m2 * first) / m1)}`],
            [first, "Light of the same wavelength goes to another angle in another order. It cannot arrive here.", "wrong-order", `${num(first)} nm again`],
            [m1 * first, `That is the extra path from one line to the next. It holds ${m2 === 1 ? "one wave" : `${m2} waves`} of the light you look for.`, "another-question", `${m1} × ${num(first)} = ${num(m1 * first)}`],
          ],
          hint: "At one angle the extra path d sin θ is the same for all light. How many waves of each kind fit into it?",
          solution: [
            "At one angle the extra path from one line to the next, d sin θ, is the same for every kind of light.",
            `For the first light it is ${m1} × ${num(first)} = ${num(m1 * first)} nm.`,
            `The other light must fit into it ${m2 === 1 ? "once" : m2 === 2 ? "twice" : `${m2} times`}: λ = ${num(m1 * first)} / ${m2} = ${num(value)} nm.`,
          ],
          sense: `That is ${kindOf(value)} light. ${m2 > m1 ? "In the higher order it needs shorter waves to reach the same angle." : "In the lower order it needs longer waves to reach the same angle."}`,
          // On a grating with lines 5,000 nm apart, find the angle of the first and then the wave that has a peak there.
          proof: () => { const s = solve((q) => farther(-1, 0, q) * 5000 - m1 * first, 0, 0.99); return (farther(-1, 0, s) * 5000) / m2; },
        });
      }
      if (kind === 1) {
        const a = r.pick([0.1, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.5, 0.6]), N = r.pick([200, 300, 400, 500, 600, 800, 1000, 1200]), d = 1e6 / N, m = r.pick([1, 1, 2, 3]), step = (m * wave) / d, value = a + step;
        if (value > 0.97 || step < 0.08) return null;
        return sum(r, {
          question: `Light of ${wave} nm comes in at a slant on a grating with ${num(N)} lines in each millimeter, with sin θ in = ${a}. It is thrown back on the other side of the upright line. What is sin θ out for the beam of order ${m} that lies farther out than the plain reflection?`,
          value,
          why: `d (sin θ out − sin θ in) = ${m === 1 ? "λ" : `${m} λ`}, so sin θ out = ${a} + ${num(step)} = ${num(value)}.`,
          wrong: [
            [step, "That would be right for light that comes straight down. Here the lines are already out of step when the light arrives.", "one-way-only", `${m === 1 ? "" : `${m} × `}${wave} / ${fine(d)} = ${num(step)}`],
            [a, "That is the plain reflection, with m = 0. All colors go there.", "another-question", `sin θ out = sin θ in = ${a}`],
            ...(m > 1 ? [[a + wave / d, `That is order 1. In order ${m} neighbors differ by ${m} waves.`, "wrong-order", `${a} + ${num(wave / d)} = ${num(a + wave / d)}`] as Wrong] : []),
            [Math.abs(step - a), "On this side the two sines are not taken from each other. The way out has to make up for the way in and bring the extra waves on top.", "wrong-angle", `${num(step)} and ${a} differ by ${num(Math.abs(step - a))}`],
          ],
          hint: "What counts is the difference between the way out and the way in: d (sin θ out − sin θ in) = m λ.",
          solution: [
            `The spacing is 1,000,000 / ${num(N)} = ${num(d, 4)} nm.`,
            "One neighbor has the longer way in and the other the longer way out. What is left between them must be a whole number of waves.",
            `d (sin θ out − sin θ in) = ${m === 1 ? "λ" : `${m} λ`}, so the two sines differ by ${m === 1 ? "" : `${m} × `}${wave} / ${num(d, 4)} = ${num(step)}.`,
            `sin θ out = ${a} + ${num(step)} = ${num(value)}.`,
          ],
          sense: `For m = 0 it would leave at ${a}, just as from a mirror. The plain reflection stays in its place, and the colors stand beside it.`,
          // Follow both rays from a far lamp to a far eye.
          proof: () => solve((s) => farther(0, 0, s) - farther(1, 0, s) + (farther(0, 0, -a) - farther(1, 0, -a)) - (m * wave) / d, a, 0.9999),
        });
      }
      const [thing, waves, wave2] = r.pick([["a radio telescope", "radio waves", 21], ["a dish for satellite television", "radio waves", 2.5], ["an airport radar", "radar waves", 10], ["a ship's radar", "radar waves", 3.2], ["a rain radar", "radar waves", 5.4], ["a mobile phone mast", "radio waves", 15], ["a wireless network", "radio waves", 12.5], ["a wireless network", "radio waves", 5.8], ["a police radar", "radar waves", 1.2], ["a television transmitter", "radio waves", 60], ["a satellite navigation receiver", "radio waves", 19]] as const), all = r.chance(0.6), limit = all ? wave2 / 2 : wave2;
      return sum(r, {
        question: `A mirror for the ${waves} of ${thing}, ${wave2} cm long, is made of thin wires side by side. ${all ? "The waves may come in at any angle." : "The waves always come straight in."} It should throw them back like a mirror, with no other beam anywhere. How far apart may the wires be at the most, in cm?`,
        value: limit, unit: "cm",
        why: all ? `Two sines can differ by 2 at the most, so neighbors differ by at most 2 d. That must stay below one wavelength, so d must stay below ${num(limit)} cm.` : `The first side beam needs sin θ = λ/d, and that must be more than 1. So d must stay below one wavelength, ${wave2} cm.`,
        wrong: [
          all
            ? [wave2, "That is enough for waves that come straight in. A wave that skims in along the wires and is thrown back gets the extra path twice, in and out.", "one-way-only", `d = λ = ${wave2} cm`]
            : [wave2 / 2, "That would be needed if the waves came in at every angle. Straight in, only the way out counts.", "another-question", `d = λ/2 = ${num(wave2 / 2)} cm`],
          [2 * wave2, "With wires that far apart there are side beams. Closer wires have fewer of them.", "upside-down", `d = 2 λ = ${num(2 * wave2)} cm`],
          [wave2 / 4, "That is safe, but closer than it needs to be.", "another-question", `d = λ/4 = ${num(wave2 / 4)} cm`],
        ],
        hint: all ? "The extra path between neighbors is d times the difference of two sines. How large can that be?" : "Where would the first side beam be? When does it no longer exist?",
        solution: all ? [
          "The wires are a grating. A side beam appears where neighbors differ by a whole wavelength: d (sin θ out − sin θ in) = λ.",
          "The largest difference is for a wave that skims in along the surface and is thrown straight back. One sine is 1 and the other is −1, so they differ by 2.",
          `So the extra path is never more than 2 d. If 2 d is less than ${wave2} cm, there is no side beam at any angle.`,
          `d must stay below ${wave2} / 2 = ${num(limit)} cm.`,
        ] : [
          "The wires are a grating. For waves that come straight in, the first side beam is where d sin θ = λ.",
          "A sine is never more than 1, so the extra path is never more than d.",
          `If d is less than one wavelength, ${wave2} cm, no angle will do, and only the plain reflection is left.`,
        ],
        sense: "In practice the wires are set much closer still, so that hardly any of the wave slips through. For visible light they would have to be less than about 200 nm apart. The rows of atoms in a metal are far closer than that.",
        proof: () => { let most = 0; for (let i = all ? -100 : 0; i <= (all ? 100 : 0); i++) for (let o = -100; o <= 100; o++) most = Math.max(most, Math.abs(o - i) / 100); return wave2 / most; },
      });
    },
  },
  {
    id: "telling-apart", name: "Telling two colors or tones apart",
    spot: "Two waves have nearly the same wavelength or frequency. How many lines, or how much time, does it take to see that there are two?",
    teach: [
      "You wait at a traffic light behind two cars that signal to the left. At first their lamps blink together. After a while they blink in turn, and later together again. Watch for only one blink, and you would swear that they keep the same time. You need patience to see that they differ.",
      "Say one blinks 90 times a minute and the other 92 times. The quick one gains 2 blinks in a minute, so it takes half a minute to gain one whole blink. That is the rule: to notice a difference of Δf in frequency, watch for a time of about 1/Δf.",
      "A grating does the same with light. The wave from the last line has a longer path than the wave from the first line, by m n wavelengths. So the light meets itself as it was m n vibrations ago. If another color gains one whole wave in that count, its peak falls into the first dark place of the other, and you see two. One wave in m n: that is Δλ/λ = 1/(m n).",
      "So the fineness of the lines does not count, only their number and the order.",
    ],
    see: {
      demo: { plot: "sodium" },
      guess: "The two yellows of sodium differ by 0.6 nm. With 500 lines in the first order you see one lump. What will help more: 1,000 lines in the first order, or 500 lines in the second?",
      saw: "Both do the same. Each time the graph says that a difference of 0.59 nm can be shown, and the lump splits into two peaks. Only the product of lines and order counts, because it says over how many waves the light is compared with itself.",
    },
    plan: [
      "Write down the difference, in frequency or in wavelength.",
      "For tones and signals: the time is 1/Δf.",
      "For a grating: Δλ/λ = 1/(m n). Here n is the number of lines that are lit, not their spacing.",
      "Lines in a millimeter times the lit millimeters gives n.",
      "Check: a smaller difference must need more lines or more time.",
    ],
    say: {
      ask: "Why can nobody tell two nearly equal notes apart in a tenth of a second, however good the ears are?",
      points: ["Two nearly equal waves start in step and drift apart slowly", "In a short time the quicker one has gained hardly anything", "Only after a time of about 1/Δf has it gained a whole cycle", "The limit is in the waves themselves, not in the ear"],
      model: "Say the notes are 440 and 441 cycles a second. The quicker one gains one cycle in a whole second. After a tenth of a second it is only a tenth of a cycle ahead, and the two waves still look the same. There is nothing yet that an ear or a machine could notice. So it is not the ear that is too poor. The difference needs time to show, about one divided by the difference in frequency.",
    },
    step: "How close may two colors be?",
    make: (r, level): Made | null => {
      if (level === 1) {
        if (r.chance(0.5)) {
          const f = r.pick([220, 262, 330, 392, 440, 523, 660, 880]), gap = r.pick([0.1, 0.2, 0.25, 0.4, 0.5, 0.8, 1.25, 2, 2.5, 4, 5]), T = 1 / gap, what = r.pick(["flutes", "violin strings", "tuning forks", "trumpets", "organ pipes", "guitar strings", "singers"]);
          return sum(r, {
            question: `Two ${what} give nearly the same note, one at ${f} Hz and the other at ${num(f + gap, 5)} Hz. How many seconds must you listen, until one is a whole cycle ahead and you can be sure that they differ?`,
            value: T, unit: "s",
            why: `The quicker one gains ${num(gap)} cycles in each second. To gain a whole one it needs 1 / ${num(gap)} = ${num(T)} seconds.`,
            wrong: [
              [gap, "That is the difference in frequency. A smaller difference must need more time, not less.", "upside-down", `${num(f + gap, 5)} − ${f} = ${num(gap)}`],
              [T / 2, "By then one is only half a cycle ahead. The rule asks for a whole one.", "two-source-rule", `½ / ${num(gap)} = ${num(T / 2)}`],
              [1 / f, "That is how long one single cycle lasts. In so short a time the two have hardly begun to part.", "another-question", `1 / ${f} = ${num(1 / f)}`],
            ],
            hint: "How many cycles does the quicker one gain in each second? How long does it take to gain one?",
            solution: [`The frequencies differ by ${num(gap)} Hz, so the quicker one gains ${num(gap)} cycles in every second.`, `For one whole cycle it needs 1 / ${num(gap)} = ${num(T)} seconds.`],
            sense: `In ${num(T)} s the two make ${num(f * T)} and ${num(f * T + 1)} cycles, just one apart.`,
            proof: () => filterTime(gap),
          });
        }
        const [color, wave] = r.pick(LIGHTS), n = r.pick([200, 300, 400, 500, 600, 800, 1000, 1200, 1500, 2000, 2500, 3000, 4000, 5000]), d = r.pick([1200, 1600, 2000, 2500, 4000]);
        return sum(r, {
          question: `A grating has lines ${num(d)} nm apart, and ${num(n)} of them are lit. In the first order, what is the smallest difference between two wavelengths near ${wave} nm (${color}) that it can show, in nm?`,
          value: wave / n, unit: "nm",
          why: `In the first order the difference may be one part in ${num(n)}: ${wave} / ${num(n)} = ${num(wave / n)} nm.`,
          wrong: [
            [wave / d, "You divided by the spacing. The spacing only says where the colors go. How well they are told apart depends on how many lines there are.", "spacing-or-length", `${wave} / ${num(d)} = ${num(wave / d)}`],
            [n / wave, "More lines must make the smallest difference smaller, so the number of lines belongs below the line.", "upside-down", `${num(n)} / ${wave} = ${num(n / wave)}`],
            [wave / (2 * n), "Between the peak and the first darkness the extra path over the whole grating grows by one whole wave, not by half of one.", "two-source-rule", `${wave} / (2 × ${num(n)}) = ${num(wave / (2 * n))}`],
          ],
          hint: "Δλ / λ = 1 / (m n), with m = 1.",
          solution: [`Over the whole grating the paths differ by about ${num(n)} waves in the first order.`, `A color that fits one more wave into the same path has its peak where the first one goes dark. So the two differ by one part in ${num(n)}.`, `Δλ = ${wave} / ${num(n)} = ${num(wave / n)} nm. The spacing is not needed.`],
          sense: `${wave / n < 0.6 ? "It could split the two yellows of a street lamp, which are 0.6 nm apart." : "It could not split the two yellows of a street lamp, which are only 0.6 nm apart."}`,
          proof: () => { const groups = 50, dark = firstDark((x) => together(groups, (i) => (i * 360 * x) / groups), 1 / 400); return (dark * wave) / n; },
        });
      }
      if (level === 2) {
        if (r.chance(0.5)) {
          const [what, a, b] = r.pick([["The two yellow lines of sodium", 589, 589.6], ["The yellow line of helium and the nearest one of sodium", 587.6, 589], ["The two yellow lines of mercury", 577, 579.1], ["Two green lines of magnesium", 517.3, 518.4], ["Two red lines of potassium", 766.5, 769.9], ["Two violet lines of calcium", 393.4, 396.8], ["Two blue lines of cesium", 455.5, 459.3], ["The red line of ordinary hydrogen and that of heavy hydrogen", 656.1, 656.28], ["Two orange lines of neon", 607.4, 609.6], ["Two green lines of copper", 510.6, 515.3]] as const);
          const m = r.int(1, 4), gap = b - a, mean = (a + b) / 2, value = mean / (m * gap);
          return sum(r, {
            question: `${what} are at ${num(a, 5)} nm and ${num(b, 5)} nm. You look at them with a grating in order ${m}. About how many lines of the grating must be lit, so that you see two colors and not one?`,
            value, unit: "lines", show: (v) => `${num(v < 20 ? round(v, 3) : Math.round(v))} lines`,
            why: `They differ by ${num(gap)} nm, one part in ${fine(mean / gap)}. So m n must be ${fine(mean / gap)}${m > 1 ? `, and n is ${fine(mean / gap)} / ${m} = ${fine(value)}` : ""}.`,
            wrong: [
              ...(m > 1 ? [[mean / gap, `That is m n. In order ${m} each line counts ${m === 2 ? "twice" : `${m} times`}, so fewer lines are enough.`, "wrong-order", `${num(mean, 5)} / ${num(gap)} = ${fine(mean / gap)}`], [(m * mean) / gap, "A higher order helps, so it must make the number smaller.", "upside-down", `${m} × ${fine(mean / gap)} = ${num((m * mean) / gap)}`]] as Wrong[] : []),
              [value / 2, "With so few lines the peak of one lies halfway to the first darkness of the other, and you see one lump.", "two-source-rule", `${fine(value)} / 2 = ${num(value / 2)}`],
              [mean / m, "The difference between the two colors has to come in. The closer they are, the more lines it takes.", "another-question", m === 1 ? `${num(mean, 5)}, the wavelength itself` : `${num(mean, 5)} / ${m} = ${num(mean / m)}`],
            ],
            hint: "Δλ / λ = 1 / (m n). Work out the share by which the two differ, and solve for n.",
            solution: [
              `The two differ by ${num(b, 5)} − ${num(a, 5)} = ${num(gap)} nm.`,
              `That is one part in ${num(mean, 5)} / ${num(gap)} = ${fine(mean / gap)}.`,
              `A grating can show one part in m n. So m n must be at least ${fine(mean / gap)}.`,
              m === 1 ? `In the first order that is about ${num(Math.round(value))} lines.` : `In order ${m} that takes n = ${fine(mean / gap)} / ${m} = ${fine(value)}${fine(value) === num(Math.round(value)) ? "" : `, so about ${num(Math.round(value))}`} lines.`,
            ],
            sense: `${value > 1500 ? "That is a lot, but a grating with 1,000 lines in each millimeter has them within a few millimeters." : "That is not many. A piece of a grating as wide as a grain of rice has enough."}`,
            proof: () => { const dark = firstDark((x) => together(40, (i) => (i * 360 * x) / 40), 1 / 400); return solve((n) => gap / mean - dark / (m * n), 1, 1e5); },
          });
        }
        const [color, wave] = r.pick(LIGHTS), N = r.pick([100, 200, 300, 500, 600, 1000, 1200]), wide = r.pick([2, 4, 5, 8, 10, 15, 20, 25, 30, 50]), m = r.pick([1, 2, 2, 3]), n = N * wide, value = wave / (m * n);
        if ((m * wave * N) / 1e6 > 0.95) return null;
        return sum(r, {
          question: `A grating has ${num(N)} lines in each millimeter, and a beam ${wide} mm wide falls on it. In order ${m}, what is the smallest difference between two wavelengths near ${wave} nm (${color}) that it can show, in nm?`,
          value, unit: "nm",
          why: `${num(N)} × ${wide} = ${num(n)} lines are lit. In order ${m} the difference may be one part in ${num(m * n)}, and ${wave} / ${num(m * n)} = ${num(value)} nm.`,
          wrong: [
            [wave / (m * N), `You used the lines of a single millimeter. The beam lights ${wide} mm of them.`, "spacing-or-length", `${wave} / ${m === 1 ? "" : `(${m} × `}${num(N)}${m === 1 ? "" : ")"} = ${num(wave / (m * N))}`],
            ...(m > 1 ? [[wave / n, `That is right for the first order. In order ${m} the light is compared over ${twice(m)} as many waves.`, "wrong-order", `${wave} / ${num(n)} = ${num(wave / n)}`] as Wrong] : [[wave / (2 * n), "One whole wave more over the grating is needed to get from the peak to the first darkness, not half a wave.", "two-source-rule", `${wave} / (2 × ${num(n)}) = ${num(wave / (2 * n))}`] as Wrong]),
            [(m * wave) / n, `A higher order tells colors apart better, so the ${m} belongs below the line.`, "upside-down", `${m} × ${wave} / ${num(n)} = ${num((m * wave) / n)}`],
          ],
          hint: "First count the lines that are lit. Then Δλ / λ = 1 / (m n).",
          solution: [
            `The beam lights ${wide} mm with ${num(N)} lines in each, so n = ${num(n)} lines.`,
            `In order ${m} the longest and the shortest path differ by m n = ${num(m * n)} waves.`,
            `So a difference of one part in ${num(m * n)} can be seen: ${wave} / ${num(m * n)} = ${num(value)} nm.`,
          ],
          sense: "A wider beam would do better, because more lines help. It is also why such instruments are large.",
          proof: () => { const groups = 40; return (firstDark((x) => together(groups, (i) => (i * 360 * x) / groups), 1 / 400) * wave) / (m * n); },
        });
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [color, wave] = r.pick(LIGHTS), wide = r.pick([1, 2, 2.5, 4, 5, 8, 10, 12, 20]), s = r.pick([0.25, 0.3, 0.4, 0.5, 0.6, 0.75, 0.8, 0.9]), way = wide * 1e7 * s, value = (wave * wave) / way;
        return sum(r, {
          question: `You are not told the number of lines on a grating, nor the order. You only know that ${num(wide)} cm of it are lit, straight from the front, and that light near ${wave} nm (${color}) leaves in your direction with sin θ = ${s}. What is the smallest difference in wavelength that you can see there, in nm?`,
          value, unit: "nm",
          why: `From end to end the paths differ by ${num(wide)} cm × ${s} = ${num(way)} nm. That is ${num(way / wave)} waves, so one part in ${num(way / wave)} can be seen: ${num(value)} nm.`,
          wrong: [
            [(wave * wave) / (wide * 1e7), "You took the whole width as the extra path. Only the share sin θ of it points toward you.", "another-question", `${num(wide * 1e7)} / ${wave} = ${num((wide * 1e7) / wave)} waves`],
            [value * 1e6, "1 cm is 10 million nm. With 10 in its place the answer comes out a million times too large.", "units", `${num(wide)} cm = ${num(wide * 10)} nm`],
            [value / 2, "It takes one whole wave more over the full width to go from the peak to the first darkness, not half a wave.", "two-source-rule", `${num(value)} / 2 = ${num(value / 2)}`],
            [way / wave, "That is the number of waves in the extra path. The smallest difference is one part in this number.", "another-question", `${num(way)} / ${wave} = ${num(way / wave)}`],
          ],
          hint: "The product m n is the number of waves by which the longest path exceeds the shortest. You can get it from the width and the angle.",
          solution: [
            "In the rule Δλ/λ = 1/(m n) the product m n is the number of waves by which the paths from the two ends differ.",
            `The small triangle gives this path without counting lines: ${num(wide * 1e7)} nm × ${s} = ${num(way)} nm.`,
            `That is ${num(way)} / ${wave} = ${num(way / wave)} waves.`,
            `So the smallest difference is ${wave} / ${num(way / wave)} = ${num(value)} nm.`,
          ],
          sense: "Finer lines would send the same color to this angle in a lower order. The two changes make up for each other, so only the width and the angle count.",
          // Take 60 lines on this width, and see which wavelength fits one more wave into the whole path.
          proof: () => { const lines = 60, step = way / lines; return solve((g) => { let x = 0; for (let i = 0; i < lines; i++) x += step / wave - step / (wave + g); return x - 1; }, 0, wave / 2); },
        });
      }
      if (kind === 1) {
        const [clock, f, days, late] = r.pick([["Two quartz watches tick inside at 32,768 Hz", 32768, "day", [0.1, 0.2, 0.25, 0.4, 0.5, 1, 1.5, 2]], ["Two good quartz clocks tick inside at 100,000 Hz", 1e5, "day", [0.01, 0.02, 0.05, 0.1, 0.2]], ["Two laboratory clocks tick inside at 10 million Hz", 1e7, "day", [0.0001, 0.0002, 0.0005, 0.001, 0.002]], ["Two computers have clocks that tick at 25 million Hz", 2.5e7, "day", [0.5, 1, 2, 4]]] as const), x = r.pick(late), share = x / 86400, gap = f * share, value = 1 / gap;
        return sum(r, {
          question: `${clock}, but one of them gains ${num(x)} s on the other in a ${days}. A device compares the ticks. How many seconds does it take until one clock is a whole tick ahead? (A day has 86,400 s.)`,
          value, unit: "s",
          why: `The share is ${num(x)} / 86,400 = ${fine(share)}. So the ticks differ by ${fine(gap)} in each second, and one whole tick takes ${num(value)} s.`,
          wrong: [
            [gap, "That is how many ticks one gains in each second. The time for one tick is one divided by it.", "upside-down", `${num(f)} × ${fine(share)} = ${fine(gap)}`],
            [1 / f, "That is the time of a single tick. In so short a time neither gets ahead.", "another-question", `1 / ${par(f)} = ${num(1 / f)}`],
            [value / 2, "Then it is only half a tick ahead.", "two-source-rule", `${fine(value)} / 2 = ${num(value / 2)}`],
            [86400 / x, "That is how long it takes to gain a whole second. A tick is much shorter.", "another-question", `86,400 / ${par(x)} = ${num(86400 / x)}`],
          ],
          hint: "What share of the time does it gain? The frequencies differ by the same share.",
          solution: [
            `In 86,400 s it gains ${num(x)} s, a share of ${num(x)} / 86,400 = ${fine(share)}.`,
            `The frequencies differ by the same share: Δf = ${num(f)} × ${fine(share)} = ${fine(gap)} Hz.`,
            `One is a whole tick ahead after 1/Δf = 1 / ${fine(gap)} = ${num(value)} s.`,
          ],
          sense: "Nobody has to wait for days to find out that a clock is slightly off. The faster it ticks inside, the sooner a small difference shows.",
          proof: () => { const ticks = 86400 / x; return ticks / f; },
        });
      }
      const [who, sound, per, unit, gaps] = r.pick([["A police radar measures the speed of cars", "Each m/s of speed raises the frequency of the echo by 160 Hz", 160, "m/s", [0.2, 0.25, 0.5, 1, 2]], ["A bat finds insects by the echo of its call", "Each m/s of speed raises the frequency of the echo by 290 Hz", 290, "m/s", [0.1, 0.2, 0.25, 0.5]], ["A doctor listens with ultrasound to the flow of blood", "Each cm/s of speed raises the frequency of the echo by 52 Hz", 52, "cm/s", [0.5, 1, 2, 4, 5]], ["A rain radar measures how fast the drops move", "Each m/s of speed raises the frequency of the echo by 37 Hz", 37, "m/s", [0.25, 0.5, 1, 2]], ["A radar at a tennis court measures how fast the ball is served", "Each m/s of speed raises the frequency of the echo by 70 Hz", 70, "m/s", [0.1, 0.2, 0.5, 1]], ["A small radar opens a door when somebody walks toward it", "Each m/s of speed raises the frequency of the echo by 160 Hz", 160, "m/s", [0.05, 0.1, 0.2, 0.4]]] as const), v = r.pick(gaps), gap = per * v, value = 1000 / gap;
      return sum(r, {
        question: `${who}. ${sound}. It should tell apart two speeds that differ by ${num(v)} ${unit}. For how many thousandths of a second must it listen to the echo at least?`,
        value, unit: "thousandths of a second",
        why: `The two echoes differ by ${per} × ${num(v)} = ${num(gap)} Hz. The time is 1 / ${num(gap)} s, and that is ${num(value)} thousandths of a second.`,
        wrong: [
          [1000 / per, `That is for speeds that differ by a whole ${unit}. Here the difference is ${num(v)} ${unit}.`, "another-question", `1 / ${per} s = ${num(1000 / per)} thousandths`],
          [value / 2, "By then one echo is only half a cycle ahead of the other. It takes a whole one.", "two-source-rule", `½ / ${num(gap)} s = ${num(value / 2)} thousandths`],
          [gap, "That is the difference in frequency. A smaller difference needs a longer time.", "upside-down", `${per} × ${num(v)} = ${num(gap)}`],
          [1 / gap, "That is the time in seconds. The question asks for thousandths.", "units", `1 / ${num(gap)} = ${num(1 / gap)}`],
        ],
        hint: "First the difference between the frequencies of the two echoes. Then T = 1/Δf.",
        solution: [
          `Speeds that differ by ${num(v)} ${unit} give echoes that differ by ${per} × ${num(v)} = ${num(gap)} Hz.`,
          "To notice a difference Δf, compare for a time 1/Δf. Then one wave is a whole cycle ahead.",
          `1 / ${num(gap)} = ${num(1 / gap)} s, or ${num(value)} thousandths of a second.`,
        ],
        sense: "A finer reading of the speed needs a longer look. No cleverness gets around this, for the rule is about the waves and not about the instrument.",
        proof: () => filterTime(gap) * 1000,
      });
    },
  },
  {
    id: "opening", name: "One opening, and how far a wave spreads",
    spot: "A wave goes through one gap, lens, dish or pupil. How far does it spread, how sharp is the picture, or how wide must the opening be?",
    teach: [
      "Stand in front of a large loudspeaker and then walk to the side. The low notes stay, but the high ones fade. The cone is only a small part of a low note's wave, so all its points push together, whichever way you look. For a high note it is several waves wide. Off to the side the far edge of the cone runs late compared with the near edge, and the wave dies.",
      "How far to the side? When the far edge is one whole wave behind the near one, all delays from 0 to 360° are there in equal shares, and nothing is left. With an opening of width L that happens at sin θ = λ/L.",
      "Take waves of 1 cm. An opening of 2 cm sends them out to 30° on each side. One of 100 cm sends them only to 0.6°. So a narrow opening makes a wide beam, and a wide one makes a thin beam.",
      "A telescope, an eye and a camera are openings too. Each star becomes a small spot, about λ/L wide in angle. No lens behind it can undo that. For a round opening the dark edge lies at 1.22 λ/L.",
    ],
    see: {
      demo: { plot: "opening" },
      guess: "The opening is 5 wavelengths wide, and the first darkness is at 11.5°. Make it half as wide, 2.5 wavelengths. Will the beam behind it get thinner or wider?",
      saw: "Wider: the first darkness moves out to about 23.6°. At 10 wavelengths it moves in to 5.7°. Squeezing the opening always widens the beam. At 1 wavelength the dark edge has moved to 90°, and the light fills all the space behind.",
    },
    plan: [
      "Put the wavelength and the width into one unit.",
      "Divide: sin θ = λ / L. For a round opening take 1.22 λ/L.",
      "For small angles this is the angle in radians. Times 57.3 it is in degrees.",
      "Times the distance, it says how far to the side the edge lies.",
      "Check: a narrower opening or a longer wave must spread more.",
    ],
    say: {
      ask: "Why do astronomers build ever wider telescopes, when they could magnify the picture more?",
      points: ["Light from one star spreads a little at the opening of the telescope", "So each star becomes a small spot, about λ/L wide", "Magnifying makes the spots larger, not sharper", "Only a wider opening or a shorter wave makes the spots smaller"],
      model: "When light passes through the opening of a telescope it spreads a little, so each star becomes a small spot. The size of the spot is about the wavelength divided by the width of the opening. If two stars are closer together than that, their spots melt into one. Magnifying makes the one spot bigger, and it is still one spot. With a mirror twice as wide the spots are half as large, and then the two come apart.",
    },
    step: "The narrower, the wider",
    before: { lesson: "interference", what: "the small triangle, and why waves that differ by a whole cycle are in step again" },
    make: (r, level): Made | null => {
      const [waves, gap, where, unit, lengths, narrowest, widest] = r.pick([["water waves", "a gap", " in the wall of a harbor", "m", [8, 10, 15, 20, 25, 30], 15, 300], ["sound waves", "an open window", "", "m", [0.1, 0.2, 0.25, 0.4, 0.5], 0.3, 1.6], ["sound waves", "an open door", "", "m", [0.2, 0.3, 0.4, 0.5, 0.6], 0.6, 2], ["sound waves", "a gap", " between two heavy curtains", "cm", [2, 4, 5, 8, 10, 15], 8, 60], ["microwaves", "a slit", " in a metal plate", "cm", [1, 1.5, 2, 3], 1, 60], ["light waves", "a very fine slit", "", "nm", [450, 500, 550, 600, 650], 500, 90000]] as const), wave = r.pick(lengths);
      if (level === 1) {
        if (r.chance(0.35)) {
          const [who, l, measure, slot, wall, sizes] = r.pick([["Light of 0.0005 mm wavelength passes", 0.0005, "mm", "a slit", "", [0.02, 0.04, 0.06, 0.1, 0.12]], ["Red light of 0.00065 mm wavelength passes", 0.00065, "mm", "a slit", "", [0.03, 0.06, 0.12, 0.24]], ["Water waves 10 m long pass", 10, "m", "a gap", " in the wall of a harbor", [120, 180, 240]], ["Microwaves 3 cm long pass", 3, "cm", "an opening", " in a metal wall", [36, 48, 60, 90]], ["Ultrasound with waves 0.5 mm long passes", 0.5, "mm", "an opening", " in a plate", [6, 12, 18, 24]]] as const);
          const k = r.pick([2, 3, 4]), narrow = r.chance(0.6), L = r.pick(sizes), after = narrow ? L / k : L * k, part = k === 2 ? "half" : `1/${k}`, shape = (x: number) => `${capital(x > 1 ? `about ${twice(x)}` : x === 1 ? "just" : `about ${Math.round(1 / x) === 2 ? "half" : `1/${Math.round(1 / x)}`}`)} as wide as before`;
          const change = narrow ? k : 1 / k;
          return say({
            question: `${who} through ${slot} ${num(L)} ${measure} wide${wall}. How wide is the beam far behind it, if the opening is made ${narrow ? (k === 2 ? "half as wide" : `${k} times narrower`) : `${twice(k)} as wide`}?`,
            right: [shape(change), `The dark edge of the beam lies at sin θ = λ/L. ${narrow ? `With ${part} of the width it is ${twice(k)} as far out.` : `With ${twice(k)} the width it is at ${part} of the angle.`}`],
            wrong: [
              [shape(1 / change), "That would be so if waves went only straight ahead. Far behind the opening it is the spreading that makes the width, and that goes the other way around.", "straight-rays", narrow ? "a narrower opening, a narrower beam" : "a wider opening, a wider beam"],
              [shape(1), "The spreading depends on how many wavelengths fit across the opening, and that number has changed.", "straight-rays", "the wave is the same, so the beam is the same"],
              [shape(change * change), "The direction is right. But the edge goes evenly with 1/L, and no square is needed.", "square-forgotten", `${k} × ${k} = ${k * k}`],
            ],
            solution: ["The beam ends where the paths from the two edges of the opening differ by one whole wavelength: L sin θ = λ.", `Before, that was at sin θ = ${num(l)} / ${num(L)} = ${num(l / L)}. Now it is at ${num(l)} / ${num(after)} = ${num(l / after)}.`, `For such small angles that is ${narrow ? twice(k) : part} the angle, and far away also ${narrow ? twice(k) : part} the width.`],
            sense: "Squeeze a wave and it spreads. Give it room and it goes straight on.",
            proof: () => { const edge = (w: number) => solve((q) => farther(-1, 0, q) - l / w, 0, 0.999), ratio = edge(after) / edge(L); return shape(ratio > 1 ? Math.round(ratio) : 1 / Math.round(1 / ratio)); },
          });
        }
        const k = r.pick([1.25, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10, 12]), L = k * wave, value = angle(1 / k);
        if (L > widest || L < narrowest) return null;
        return sum(r, {
          question: `${capital(waves)} ${num(wave)} ${unit} long come straight at ${gap} ${num(L)} ${unit} wide${where}. Behind it you go from straight ahead to one side. At what angle is the wave gone for the first time?`,
          value, unit: "°",
          why: `There the paths from the two edges differ by one wavelength: sin θ = ${num(wave)} / ${num(L)} = ${num(1 / k)}, so θ = ${num(value)}°.`,
          wrong: [
            [angle(1 / (2 * k)), "There the two edges differ by half a wave and cancel each other. But everything in between still helps, so it is not dark yet.", "two-source-rule", `sin θ = ${num(wave)} / (2 × ${num(L)}) = ${num(1 / (2 * k))}`],
            [90 - value, "That is the angle measured from the wall. In the rule it is measured from straight ahead.", "wrong-angle", `90° − ${num(value)}° = ${num(90 - value)}°`],
            [1 / k, "That is the sine. Which angle has this sine?", "another-question", `sin θ = ${num(1 / k)}`],
          ],
          hint: "Edge to edge, the paths must differ by one whole wavelength: L sin θ = λ.",
          solution: ["Every point of the opening sends a wave to you. Off to the side they come from different distances.", "When the far edge is one whole wavelength farther than the near one, each point has a partner half the opening away that is just opposite. Nothing is left.", `L sin θ = λ, so sin θ = ${num(wave)} / ${num(L)} = ${num(1 / k)}. That is an angle of ${num(value)}°.`],
          sense: `The opening is ${num(k)} wavelengths wide. ${k <= 1.5 ? "That is narrow, so the wave spreads far to both sides." : k >= 8 ? "That is wide, so the wave stays rather close to straight ahead." : "With a wider one the beam would be thinner."}`,
          proof: () => angle(firstDark((s) => together(200, (i) => 360 * k * s * ((i + 0.5) / 200)), 1 / k / 300)),
        });
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const [color, l] = r.pick(LIGHTS), slit = r.pick([0.02, 0.04, 0.05, 0.08, 0.1, 0.2, 0.25]), far = r.pick([1, 1.5, 2, 2.5, 3, 4, 5]), y = (far * l * 1e-6) / slit * 1000, whole = r.chance(0.4), value = whole ? 2 * y : y;
          return sum(r, {
            question: `${capital(color)} laser light of ${l} nm shines through a slit ${slit} mm wide onto a wall ${num(far)} m away. ${whole ? "How wide is the bright band in the middle, from dark edge to dark edge, in mm?" : "How far is it from the middle of the bright band to its dark edge, in mm?"}`,
            value, unit: "mm",
            why: `The edge lies at an angle of λ/L = ${num((l * 1e-6) / slit)} radians. Over ${num(far)} m that is ${num(y)} mm${whole ? ", and the band reaches as far on both sides" : ""}.`,
            wrong: [
              whole
                ? [y, "That is from the middle to one edge. The band reaches just as far to the other side.", "one-way-only", `${num(far * 1000)} × ${num((l * 1e-6) / slit)} = ${num(y)}`]
                : [2 * y, "That is the whole band, from edge to edge. The question starts in the middle.", "another-question", `2 × ${num(y)} = ${num(2 * y)}`],
              [whole ? NaN : y / 2, "That is where the two edges of the slit differ by half a wave. The rest of the slit still sends light there.", "two-source-rule", `λ/(2 L) in place of λ/L`],
              [slit, "The slit itself is that wide. But the light spreads behind it, and on the wall the band is much wider.", "straight-rays", `${slit} mm, straight through`],
              [value / 1000, "The distance was in meters and the answer should be in millimeters.", "units", `${num(far)} × ${num((l * 1e-6) / slit)}`],
            ],
            hint: "The angle in radians is λ/L, both in the same unit. Times the distance, it is the way along the wall.",
            solution: [
              `In millimeters the wave is ${num(l * 1e-6)} mm long, so λ/L = ${num(l * 1e-6)} / ${slit} = ${num((l * 1e-6) / slit)}.`,
              "For so small an angle the sine and the angle in radians are the same.",
              `On a wall ${num(far * 1000)} mm away the edge lies ${num(far * 1000)} × ${num((l * 1e-6) / slit)} = ${num(y)} mm from the middle.`,
              ...(whole ? [`The band reaches as far to the other side, so it is 2 × ${num(y)} = ${num(value)} mm wide.`] : []),
            ],
            sense: `The slit is only ${slit} mm wide, so the light has really spread. A slit half as wide would give a band twice as wide.`,
            proof: () => { const y0 = firstDark((q) => together(150, (i) => (360 * (Math.hypot(far * 1000, q + slit * ((i + 0.5) / 150 - 0.5)) - Math.hypot(far * 1000, q))) / (l * 1e-6)), y / 300); return whole ? 2 * y0 : y0; },
          });
        }
        if (kind === 1) {
          const [dish, wide, l] = r.pick([["The radio telescope at Parkes in Australia", 64, 0.21], ["The radio telescope at Parkes in Australia", 64, 0.13], ["The radio telescope at Effelsberg in Germany", 100, 0.06], ["The radio telescope at Effelsberg in Germany", 100, 0.028], ["The radio telescope at Jodrell Bank in England", 76, 0.18], ["The radio telescope at Jodrell Bank in England", 76, 0.21], ["A dish for satellite television", 0.6, 0.025], ["A dish for satellite television", 0.8, 0.025], ["A dish for satellite television", 1.2, 0.025], ["A rain radar", 4.2, 0.054], ["A rain radar", 8.5, 0.107], ["The radar aerial of a ship", 2, 0.032], ["The radar aerial of an airport", 13, 0.23], ["The radar aerial of an airport", 6, 0.1], ["A dish that talks to a space probe", 34, 0.036], ["A dish that talks to a space probe", 70, 0.036], ["A dish that talks to a space probe", 70, 0.13], ["A telephone link between two hills", 1.5, 0.04], ["A telephone link between two hills", 2.4, 0.05]] as const), value = (57.3 * l) / wide;
          return sum(r, {
            question: `${dish} is ${wide} m wide and works with waves ${l} m long. About how many degrees is it from the middle of its beam to the dark edge? (Use λ/L. One radian is 57.3°.)`,
            value, unit: "°",
            why: `λ/L = ${l} / ${wide} = ${num(l / wide)} radians, and times 57.3 that is ${num(value)}°.`,
            wrong: [
              [l / wide, "That is the angle in radians. Multiply by 57.3 to get degrees.", "units", `${l} / ${wide} = ${num(l / wide)}`],
              [wide / l, "A wider dish must have a thinner beam. So the width belongs below the line.", "upside-down", `${wide} / ${l} = ${num(wide / l)}`],
              [value / 2, "When the two edges differ by half a wave, the beam is only weaker, not dark. It takes a whole wave.", "two-source-rule", `${num(value)}° / 2 = ${num(value / 2)}°`],
              [2 * value, "That is the whole beam, from dark edge to dark edge. The question starts in the middle.", "another-question", `2 × ${num(value)}° = ${num(2 * value)}°`],
            ],
            hint: "For small angles λ/L is the angle in radians. Turn it into degrees.",
            solution: ["A dish that listens has the same beam as if it were sending. Its edge is where the paths to the two rims differ by one wavelength.", `That is an angle of λ/L = ${l} / ${wide} = ${fine(l / wide)} radians.`, `One radian is 57.3°, so the angle is ${fine(l / wide)} × 57.3 = ${num(value)}°.`],
            sense: `The full Moon is half a degree wide. ${value > 0.5 ? "This beam is wider than that." : "This beam is thinner than that, so the dish must be aimed with care."}`,
            proof: () => (firstDark((a) => together(150, (i) => (360 * wide * Math.sin(a) * ((i + 0.5) / 150)) / l), l / wide / 300) * 57.3),
          });
        }
        const [scope, l] = r.pick([["A microscope works with violet light of 400 nm", 400], ["A microscope works with green light of 550 nm", 550], ["A microscope works with red light of 650 nm", 650], ["A microscope works with yellow light of 580 nm", 580], ["A microscope works with soft X-rays of 2.4 nm", 2.4], ["A microscope works with soft X-rays of 4 nm", 4]] as const);
        const things = [["a hair (70,000 nm wide)", 70000], ["a grain of pollen (25,000 nm wide)", 25000], ["a red blood cell (7,500 nm wide)", 7500], ["a large bacterium (3,000 nm wide)", 3000], ["a bacterium (1,500 nm wide)", 1500], ["a flu virus (100 nm wide)", 100], ["a polio virus (30 nm wide)", 30], ["a small virus (20 nm wide)", 20], ["a sugar molecule (0.9 nm wide)", 0.9], ["a gold atom (0.3 nm wide)", 0.3], ["a water molecule (0.28 nm wide)", 0.28]] as const;
        const can = r.some(things.filter(([, w]) => w > 1.6 * l), 2).toSorted((a, b) => a[1] - b[1]), not = r.some(things.filter(([, w]) => w < 0.35 * l), 2).toSorted((a, b) => b[1] - a[1]);
        if (can.length < 2 || not.length < 2) return null;
        const list = r.shuffle([...can, ...not]).map(([t]) => t);
        return say({
          question: `${scope}. It is as good as such an instrument can be, and you may magnify as much as you like. Here are ${list[0]}, ${list[1]}, ${list[2]} and ${list[3]}. Which is the smallest of these whose shape it can show?`,
          right: [capital(can[0][0]), `Such a microscope shows details down to about half a wavelength, here ${num(l / 2)} nm. This one is larger, and the smaller ones are far below.`],
          wrong: [
            [capital(not[0][0]), `That is smaller than half a wavelength, ${num(l / 2)} nm. Magnify it, and you get a larger blur.`, "magnify-it", "magnified enough, everything can be seen"],
            [capital(not[1][0]), "Then nothing at all would be too small. But the wave itself sets a limit, and this is far below it.", "magnify-it", "with a strong lamp and a strong lens there is no limit"],
            [capital(can[1][0]), `It can show this one too. But there is a smaller one on the list that is still larger than ${num(l / 2)} nm.`, "another-question", "large enough to be safe"],
          ],
          solution: ["At the lens every point becomes a small blur. In the best case it is about half a wavelength wide.", `Here that is ${num(l)} / 2 = ${num(l / 2)} nm.`, `${capital(not[0][0])} is lost in the blur. ${capital(can[0][0])} is not.`],
          sense: l > 100 ? "That is why nearly all viruses stayed unseen until there were microscopes with electrons, which have much shorter waves." : "Shorter waves show more, but such X-rays are hard to make and to focus.",
          proof: () => capital([...can, ...not].filter(([, w]) => w > l / 2).toSorted((a, b) => a[1] - b[1])[0][0]),
        });
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        if (r.chance(0.5)) {
          const pupil = r.pick([2, 2.5, 3, 4, 5, 6]), l = r.pick([500, 550, 580]), [who, pair, s] = r.pick([["At night a car comes toward you on a long straight road. Its headlights", "headlights", 1.4], ["At night a truck comes toward you on a long straight road. Its headlights", "headlights", 1.9], ["Far away stands a house with two lamps. The lamps", "lamps", 3], ["On a tower far away there are two small lamps. They", "lamps", 1], ["Two people far away hold torches. The torches", "torches", 0.8], ["A boat far out at night has two lamps. They", "lamps", 2.5]] as const), value = (s * pupil * 1e-3) / (1.22 * l * 1e-9) / 1000;
          return sum(r, {
            question: `${who} are ${s} m apart. Your pupil is ${pupil} mm wide, and the light is about ${l} nm long. If your eye were as good as light allows, up to what distance could you still see two ${pair} and not one, in km? (Use 1.22 λ/L.)`,
            value, unit: "km",
            why: `The smallest angle is 1.22 × ${l} nm / ${pupil} mm = ${num((1.22 * l * 1e-6) / pupil)} radians. Two ${pair} ${s} m apart make this angle at ${num(value)} km.`,
            wrong: [
              [value * 1.22, "That is for a square opening. The pupil is round, and its blur is 1.22 times as wide.", "another-question", `${s} m × ${pupil} mm / ${l} nm = ${num(value * 1.22)} km`],
              [value * 1000, "That is the distance in meters.", "units", `${s} / ${par4((1.22 * l * 1e-6) / pupil)} = ${num(value * 1000)} m`],
              [(s * l * 1e-6) / (1.22 * pupil * 1e-3) / 1000, "A wider pupil must see farther, not less far.", "upside-down", "width and wavelength swapped"],
            ],
            hint: "First the smallest angle, 1.22 λ/L in radians. At which distance do the two make this angle?",
            solution: [
              `Each lamp becomes a small blur in your eye. Two can be told apart if they are at least 1.22 λ/L apart in angle.`,
              `λ is ${num(l * 1e-6)} mm, so the angle is 1.22 × ${num(l * 1e-6)} / ${pupil} = ${fine((1.22 * l * 1e-6) / pupil)} radians.`,
              "A small angle in radians is the width divided by the distance. So the distance is the width divided by the angle.",
              `${s} m / ${par4((1.22 * l * 1e-6) / pupil)} = ${num(value * 1000)} m, or ${num(value)} km.`,
            ],
            sense: "Real eyes get only a half or a third as far, because the lens of the eye is not perfect and the air is unsteady.",
            proof: () => solve((km) => Math.atan(s / (km * 1000)) - 1.2197 * ((l * 1e-9) / (pupil * 1e-3)), 0.1, 200),
          });
        }
        const [story, far, l, xs, thing] = r.pick([
          ["A satellite looks down from a height of 500 km", 5e5, 550, [0.2, 0.25, 0.3, 0.5, 1], "on the ground"], ["A satellite looks down from a height of 700 km", 7e5, 600, [0.3, 0.5, 1, 2], "on the ground"],
          ["A telescope looks at the Moon, 384,000 km away", 3.84e8, 550, [100, 200, 400, 500, 1000], "on the Moon"], ["A camera on an airplane looks down from 10 km", 1e4, 550, [0.05, 0.1, 0.2], "on the ground"], ["A telescope on a hill looks at a town 30 km away", 3e4, 580, [0.1, 0.2, 0.25, 0.5], "in the town"],
          ["A probe flies past an asteroid at a distance of 2,000 km", 2e6, 600, [2, 4, 5, 10], "on the asteroid"], ["A telescope in space looks at Mars, 80 million km away", 8e10, 500, [20000, 40000, 50000], "on Mars"],
        ] as const), x = r.pick(xs), L = (1.22 * l * 1e-9 * far) / x;
        return sum(r, {
          question: `${story}. How wide must its round opening be at least, so that it can show things ${num(x)} m apart ${thing}, in cm? The light is ${l} nm long. (Use 1.22 λ/L.)`,
          value: L * 100, unit: "cm",
          why: `The things make an angle of ${num(x)} / ${par(far)} = ${num(x / far)} radians. That must be 1.22 λ/L, so L = ${num(L * 100)} cm.`,
          wrong: [
            [(L * 100) / 1.22, "That would do for a square opening. A round one has a blur 1.22 times as wide.", "another-question", `${l} nm / ${par4(x / far)} = ${num((L * 100) / 1.22)} cm`],
            [L, "That is the width in meters.", "units", `${num(L)} m`],
            [(1.22 * l * 1e-9 * far * x) * 100, "Finer details need a wider opening. So their size belongs below the line.", "upside-down", `1.22 × ${l} nm × ${num(far)} × ${num(x)}`],
          ],
          hint: "Which angle do the two things make at this distance? The blur must not be larger than that.",
          solution: [
            `Seen from there, things ${num(x)} m apart make an angle of ${num(x)} / ${par(far)} = ${fine(x / far)} radians.`,
            "The blur of a round opening is 1.22 λ/L. It must not be larger than this angle.",
            `So L = 1.22 × ${num(l * 1e-9)} / ${par4(x / far)} = ${num(L)} m, and that is ${num(L * 100)} cm.`,
          ],
          sense: L > 0.6 ? "That is a large mirror. For still finer details it would have to be even wider." : "That is a mirror you could carry. Something ten times finer would need one ten times as wide.",
          proof: () => solve((w) => (1.2197 * l * 1e-9) / w - Math.atan(x / far), L / 10, L * 10) * 100,
        });
      }
      if (kind === 1) {
        const n = r.pick([10, 12, 14, 20, 25, 27, 30, 50]), apart = r.pick([15, 20, 25, 30, 40, 50, 100, 150]), l = r.pick([0.06, 0.1, 0.13, 0.2, 0.21, 0.5]), edge = (57.3 * l) / (n * apart), next = (57.3 * l) / apart, wantEdge = r.chance(0.5), value = wantEdge ? edge : next;
        return sum(r, {
          question: `${n} radio dishes stand ${apart} m apart in one long row and work together. They listen to waves ${l} m long. ${wantEdge ? "How many degrees is it from the middle of the main beam to its dark edge?" : "How many degrees beside the main beam is the next beam that is just as strong?"} (One radian is 57.3°.)`,
          value, unit: "°",
          why: wantEdge ? `The whole row of ${n} × ${apart} = ${num(n * apart)} m makes the beam thin: ${l} / ${num(n * apart)} radians, or ${num(edge)}°.` : `Neighbors ${apart} m apart must differ by one whole wave: ${l} / ${apart} radians, or ${num(next)}°.`,
          wrong: [
            wantEdge
              ? [next, `That is where neighbors differ by a whole wave and all dishes agree again: the next strong beam. The width of a beam comes from the whole row, ${num(n * apart)} m.`, "spacing-or-length", `57.3 × ${l} / ${apart} = ${num(next)}`]
              : [edge, `That is the dark edge of the main beam. The next beam comes from the spacing of ${apart} m, not from the whole row.`, "spacing-or-length", `57.3 × ${l} / ${num(n * apart)} = ${num(edge)}`],
            [value / 57.3, "That is the angle in radians.", "units", `${l} / ${num(wantEdge ? n * apart : apart)} = ${num(value / 57.3)}`],
            [value / 2, wantEdge ? "Half a wave over the whole row is not enough to close the chain of arrows." : "There neighbors differ by half a wave, and they cancel.", "two-source-rule", `${num(value)}° / 2 = ${num(value / 2)}°`],
          ],
          hint: wantEdge ? "What makes a beam thin: the distance between neighbors, or the length of the whole row?" : "All the dishes agree again where neighbors differ by one whole wave.",
          solution: [
            "The row works like a grating. The spacing says where the strong beams are, and the whole length says how thin each of them is.",
            wantEdge ? `The whole row is about ${n} × ${apart} = ${num(n * apart)} m long. The beam ends where its two ends differ by one wave.` : `The next strong beam is where neighbors, ${apart} m apart, differ by one whole wave.`,
            `That is ${l} / ${num(wantEdge ? n * apart : apart)} = ${num(value / 57.3)} radians.`,
            `Times 57.3, it is ${num(value)}°.`,
          ],
          sense: wantEdge ? `The next strong beam stands at ${num(next)}°, ${n} times as far out.` : `Each beam is only ${num(edge)}° wide from its middle to its edge, so there is much darkness between the two.`,
          proof: () => {
            const at = (a: number) => together(n, (i) => (360 * i * apart * Math.sin(a / 57.3)) / l), dark = firstDark(at, edge / 200);
            if (wantEdge) return dark;
            let best = 0, place = 0;
            for (let a = next / 2; a < next * 1.4; a += next / 2000) if (at(a) > best) { best = at(a); place = a; }
            return place;
          },
        });
      }
      const [k, L, s] = r.pick([[0.25, 5, 0.05], [0.25, 2.5, 0.1], [0.5, 5, 0.1], [0.5, 2.5, 0.2], [0.5, 1.25, 0.4], [0.75, 5, 0.15], [0.75, 3, 0.25], [0.75, 1.5, 0.5], [1.25, 5, 0.25], [1.25, 2.5, 0.5], [1.5, 5, 0.3], [1.5, 3, 0.5], [1.5, 2, 0.75], [1.5, 10, 0.15], [0.5, 10, 0.05], [0.75, 7.5, 0.1], [2.5, 5, 0.5], [2.5, 10, 0.25]] as const), half = 180 * k, top = Math.abs(round(sin(half), 4)), below = round(Math.PI * k, 4), ratio = top / below, value = 100 * ratio * ratio;
      if (L * wave > widest || L * wave < narrowest) return null;
      return sum(r, {
        question: `${capital(waves)} ${num(wave)} ${unit} long pass through an opening ${num(L * wave)} ${unit} wide. You look off to the side, where sin θ = ${s}. How much energy arrives there, in percent of what arrives straight ahead? (sin ${num(half)}° = ${num(round(sin(half), 4))}, and in radians ${num(half)}° is ${num(below)}.)`,
        value, unit: "%",
        why: `From edge to edge the arrows make ${part(k, "a full turn", "full turns")}. Half of that is ${num(half)}°, and (${num(top)} / ${num(below)})² = ${num(value / 100)}.`,
        wrong: [
          [100 * ratio, "That is the height of the wave. The energy goes with the square of it.", "square-forgotten", `${num(top)} / ${num(below)} = ${num(ratio)}`],
          [tidy(100 * Math.cos(half * D) ** 2), "You added only the two waves from the edges. Everything between them sends too.", "two-source-rule", `cos² ${num(half)}° = ${num(tidy(Math.cos(half * D) ** 2))}`],
          [tidy(100 * (sin(2 * half) / (2 * Math.PI * k)) ** 2), "You used the whole turn Φ. The formula needs half of it, above and below the line.", "wrong-angle", `Φ = ${num(2 * half)}° in place of Φ/2`],
          [100 * sin(half) ** 2, "You left out what stands below the line. It says how long the curled chain is.", "another-question", `sin² ${num(half)}° = ${num(sin(half) ** 2)}`],
        ],
        hint: "How many wavelengths is it from edge to edge, L sin θ/λ? Each one is a full turn Φ. The formula needs Φ/2.",
        solution: [
          `From edge to edge the paths differ by L sin θ = ${num(L * wave)} × ${s} = ${num(k * wave)} ${unit}, and that is ${part(k, "a wavelength", "wavelengths")}.`,
          `So the arrows turn by Φ = ${num(k)} × 360° = ${num(2 * half)}° in all, and Φ/2 is ${num(half)}°, or ${num(below)} in radians.`,
          `The height, compared with straight ahead, is sin(Φ/2) / (Φ/2). Without its sign that is ${num(top)} / ${num(below)} = ${fine(ratio)}.`,
          `The energy goes with the square: ${num(value / 100)}, or ${num(value)} percent.`,
        ],
        sense: k < 1 ? "This is still inside the main beam, which ends where the difference is one whole wavelength." : "This lies beyond the first darkness, in one of the faint side beams.",
        proof: () => 100 * (together(400, (i) => (360 * k * (i + 0.5)) / 400) / 400) ** 2,
      });
    },
  },
  {
    id: "film", name: "Two reflections from a thin film",
    spot: "Light comes back from the front and the back of something thin: a soap bubble, oil on water, a coat on a lens, a gap of air. Which color is bright, and which is gone?",
    teach: [
      "Think of two runners who start together. One turns around at the door, and the other runs through the hall to its far wall and back. The second is late by twice the length of the hall. In a film the second runner is the wave from the back face, and it is late by twice the thickness.",
      "Then count in the right steps. Inside the film the waves are n times shorter, so more of them fit into the same way. That is why the detour counts as 2 n t. In soapy water, 100 nm of thickness counts as 2 × 1.33 × 100 = 266 nm.",
      "Last, look at the turn itself. A wave that bounces off something in which it would go slower comes back upside down, like a hump on a rope that is tied to a wall. If only one of the two waves is turned over, they start out opposite. Then a detour of a whole wave leaves them opposite, and the color is gone, while half a wave brings them into step.",
      "If both are turned over, or neither, the flips do not matter, and everything is the usual way: a whole wave is bright, and half a wave is dark.",
    ],
    see: {
      demo: { plot: "film" },
      guess: "Start at 100 nm, where all three colors are strong. Now make the soap film thicker. Which color will go out first: blue, green or red?",
      saw: "Blue goes first, near 170 nm. Green follows near 210 nm, and red near 240 nm. A color is gone when the detour holds one whole wave of it, and blue has the shortest waves. Each time one color is missing you see the mixture of the other two.",
    },
    plan: [
      "The detour is twice the thickness, and it counts n times: 2 n t.",
      "Divide it by the wavelength in air. That is how many waves the second one is late.",
      "Count the flips: a wave flips when it bounces off something in which it would go slower.",
      "One flip: whole numbers are dark and halves are bright. No flip or two flips: the other way around.",
    ],
    say: {
      ask: "Why does a soap film turn black just before it bursts?",
      points: ["Light comes back from the front and from the back", "When the film is almost gone, there is no detour between the two", "One of them is turned upside down and the other is not", "So they cancel for every color, and nothing comes back"],
      model: "Two waves come back from the film, one from the front and one from the back. When the film is very thin, both have gone the same way, so you would expect them to help each other. But the front one is turned upside down, because it bounced off water, where light goes slower. The back one bounced off air and is not turned over. So they are exact opposites and cancel, for all colors at once. No light comes back, and the film looks black.",
    },
    step: "How late is the second wave?",
    before: { lesson: "least-time", what: "that light seems to go n times slower in water and glass" },
    make: (r, level): Made | null => {
      const [color, wave] = r.pick(LIGHTS);
      if (level === 1) {
        if (r.chance(0.4)) {
          const [from, slow1, onto, slow2] = r.pick([["air", 1, "water", 1.33], ["water", 1.33, "air", 1], ["glass", 1.5, "air", 1], ["air", 1, "glass", 1.5], ["water", 1.33, "oil", 1.47], ["oil", 1.47, "water", 1.33], ["air", 1, "a diamond", 2.42], ["the inside of a diamond", 2.42, "air", 1], ["the thin coat of a lens", 1.38, "the glass below it", 1.5], ["glass", 1.5, "water", 1.33], ["water", 1.33, "glass", 1.5], ["air", 1, "oil", 1.47], ["soapy water", 1.34, "the air behind the film", 1], ["oil", 1.47, "heavy glass", 1.7], ["heavy glass", 1.7, "ordinary glass", 1.5]] as const), flips = slow2 > slow1;
          return say({
            question: `Light travels through ${from} (index ${slow1}) and meets ${onto} (index ${slow2}). A little of it is thrown back. How does the wave come back?`,
            right: flips ? ["Upside down, a trough where a crest arrived", `In ${onto} light would go slower, since the index is larger there. A wave that bounces off something slower is turned over.`] : ["The same way up, a crest where a crest arrived", `In ${onto} light would go faster, since the index is smaller there. Then nothing is turned over.`],
            wrong: [
              flips ? ["The same way up, a crest where a crest arrived", "That happens when it bounces off something in which it would go faster.", "flip-forgotten", "a reflection only turns the direction around"] : ["Upside down, a trough where a crest arrived", "That happens only when it bounces off something in which it would go slower. Here it would go faster.", "flip-forgotten", "every reflection turns the wave over"],
              ["With shorter waves than it arrived with", "The wavelength belongs to the material the wave is in, and it comes back into the same one. Only up and down can change.", "wave-in-film", "λ/n for the wave that comes back"],
            ],
            solution: ["The rule: light comes back upside down when it bounces off something in which it would go slower.", "A larger index means slower light.", `Here it goes from ${slow1} to ${slow2}, so in ${onto} it would go ${flips ? "slower, and the wave is turned over" : "faster, and the wave stays as it is"}.`],
            sense: "Compare a rope: tied to a wall, a hump comes back as a dip. With its end hanging free, it comes back as a hump.",
            // Two ropes tied together, one light and one heavy: the height at the knot must be the same on both sides, and so must the slope.
            proof: () => { const back = solve((q) => (1 - q) * slow1 - (1 + q) * slow2, -1, 1); return back < 0 ? "Upside down, a trough where a crest arrived" : "The same way up, a crest where a crest arrived"; },
          });
        }
        const [film, n] = r.pick([["A soap film", 1.33], ["A film of oil on water", 1.47], ["A thin plastic film", 1.5], ["A thin coat of clear lacquer", 1.52], ["A thin flake of mica", 1.58], ["The thin wing of a fly", 1.56], ["A thin coat on a lens", 1.38]] as const), t = 10 * r.int(10, 90), way = 2 * n * t, waves = r.chance(0.6), value = waves ? way / wave : way;
        return sum(r, {
          question: `${film} is ${t} nm thick, and light goes ${n} times slower in it than in air. ${capital(color)} light of ${wave} nm comes back from its front and from its back. ${waves ? "By how many wavelengths does the detour through the film put the second wave behind?" : "The second wave makes a detour through the film. How many nm of air does this detour count as?"}`,
          value, unit: waves ? "wavelengths" : "nm",
          why: `The detour is 2 × ${t} = ${num(2 * t)} nm in the film, and that counts ${n} times, as ${num(way, 4)} nm.${waves ? ` It holds ${num(way, 4)} / ${wave} = ${num(value)} wavelengths.` : ""}`,
          wrong: [
            [value / n, `In the film the waves are ${n} times shorter, so more of them fit in.`, "wave-in-film", waves ? `${num(2 * t)} / ${wave} = ${num(value / n)}` : `2 × ${t} = ${num(2 * t)}`],
            [value / 2, "The second wave goes through the film twice, there and back.", "one-way-only", waves ? `${n} × ${t} / ${wave} = ${num(value / 2)}` : `${n} × ${t} = ${num(value / 2)}`],
            [value / (n * n), `You divided by ${n}. In the film the waves are shorter, so the detour counts more, not less.`, "upside-down", `${num(2 * t)} / ${n}${waves ? ` / ${wave}` : ""} = ${num(value / (n * n))}`],
          ],
          hint: "There and back, and n times as many waves as in air: 2 n t.",
          solution: [`The second wave goes through the film and back, 2 × ${t} = ${num(2 * t)} nm farther.`, `In the film each wave is ${n} times shorter. So this path counts as ${n} × ${num(2 * t)} = ${num(way, 4)} nm in air.`, ...(waves ? [`Divided by the wavelength in air: ${num(way, 4)} / ${wave} = ${num(value)} wavelengths.`] : [])],
          sense: waves ? "Whether that is bright or dark also depends on the flips. This is only the detour." : "It is longer than twice the thickness, because light needs more time in the film.",
          // Another way: by the clock. The time in the film, times the vibrations in each second, or times the speed in air.
          proof: () => { const c = 2.998e17, time = (2 * t) / (c / n); return waves ? time * (c / wave) : time * c; },
        });
      }
      if (level === 2) {
        const [layer, above, n, below] = r.pick([["A soap film hangs in the air. The index of soapy water is 1.33", 1, 1.33, 1], ["A lens of glass, index 1.5, has a thin coat with index 1.38", 1, 1.38, 1.5], ["Oil with index 1.47 floats on water with index 1.33", 1, 1.47, 1.33], ["A pane of glass, index 1.5, has a thin coat with index 2.4", 1, 2.4, 1.5], ["A chip of silicon, index 3.9, has a thin layer of glass on it with index 1.46", 1, 1.46, 3.9], ["A thin film of water, index 1.33, covers a pane of glass with index 1.5", 1, 1.33, 1.5], ["Two panes of glass, index 1.5, lie on each other with a thin gap of air between them", 1.5, 1, 1.5], ["A thin plastic film with index 1.5 hangs in the air", 1, 1.5, 1]] as const);
        const flips = Number(n > above) + Number(below > n), odd = flips === 1, thing = n === 1 ? "gap" : /coat/.test(layer) ? "coat" : /layer/.test(layer) ? "layer" : "film";
        const told = flips === 2 ? "Both waves are turned over, so the flips do not matter." : `Only the wave from the ${n > above ? "front" : "back"} is turned over, so the two start out opposite.`;
        /** Brightness of the two waves together, 0 to 4, with the flips counted one by one. */
        const bright = (t: number) => together(2, (i) => (i === 0 ? (n > above ? 180 : 0) : (360 * 2 * n * t) / wave + (below > n ? 180 : 0))) ** 2;
        if (r.chance(0.55)) {
          const gone = r.chance(0.5), half = gone !== odd, value = half ? wave / (4 * n) : wave / (2 * n), other = half ? value * 2 : value / 2;
          return sum(r, {
            question: `${layer}. How thick must the ${thing} be at least, so that ${color} light of ${wave} nm ${gone ? "is canceled as far as it can be" : "comes back as strongly as possible"}, in nm?${half ? "" : " (Not counting a thickness of almost nothing.)"}`,
            value, unit: "nm",
            why: `${told} To ${gone ? "cancel" : "agree"} they need a detour of ${half ? "half a wave" : "a whole wave"}: 2 n t = ${num(half ? wave / 2 : wave)} nm, so t = ${num(value)} nm.`,
            wrong: [
              [other, flips === 2 ? "You swapped bright and dark. That is right with one flip, but here both waves are turned over." : "You left out the flip. One of the two waves is turned over, and that swaps bright and dark.", "flip-forgotten", `2 n t = ${num(half ? wave : wave / 2)} nm`],
              ...(n > 1 ? [[value * n, `In the ${thing} the waves are ${n} times shorter than ${wave} nm.`, "wave-in-film", `2 t = ${num(half ? wave / 2 : wave)} nm`] as Wrong] : []),
              [value * 2, `The second wave crosses the ${thing} twice, so half of that thickness is enough.`, "one-way-only", `n t = ${num(half ? wave / 2 : wave)} nm`],
              [value * n * n, "The index belongs below the line: shorter waves need less thickness.", "upside-down", `${num(half ? wave / 4 : wave / 2)} × ${n} = ${num(value * n * n)}`],
            ],
            hint: "Count the flips first. Then decide whether the detour 2 n t must be half a wave or a whole one.",
            solution: [
              `At the front the light goes from index ${above} to ${n}, so that wave ${n > above ? "is turned over" : "is not turned over"}. At the back it goes from ${n} to ${below}, so that one ${below > n ? "is turned over" : "is not turned over"}.`,
              told,
              `To ${gone ? "work against each other" : "help each other"}, the detour must be ${half ? "half a wave" : "a whole wave"}: 2 n t = ${num(half ? wave / 2 : wave)} nm.`,
              `t = ${num(half ? wave / 2 : wave)} / (2 × ${n}) = ${num(value)} nm.`,
            ],
            sense: `That is about ${num(70000 / value, 1)} times thinner than a hair.${gone && above !== below ? " The two waves are not equally strong, so a little light is still left." : ""}`,
            proof: () => { const goal = (t: number) => (gone ? -1 : 1) * bright(t); let t = 2; while (goal(t + 0.2) < goal(t)) t += 0.2; while (goal(t + 0.2) >= goal(t)) t += 0.2; return t; },
          });
        }
        const t = 5 * r.int(8, 130), waves = (2 * n * t) / wave, off = Math.abs(waves * 2 - Math.round(waves * 2)) / 2, whole = Math.round(waves * 2) % 2 === 0;
        if (off > 0.05 || waves < 0.4) return null;
        const strong = whole !== odd, yes = "It comes back about as strongly as possible", no = "It comes back about as weakly as possible";
        return say({
          question: `${layer}. The ${thing} is ${t} nm thick. How does ${color} light of ${wave} nm come back from it?`,
          right: [strong ? yes : no, `The detour counts as 2 × ${n} × ${t} = ${num(2 * n * t, 4)} nm, about ${waves < 0.75 ? "half a wave" : waves < 1.25 ? "one whole wave" : `${num(Math.round(waves * 2) / 2)} waves`}. ${told}`],
          wrong: [
            [strong ? no : yes, flips === 2 ? "You counted one flip. But here both waves are turned over, and that changes nothing." : "The count of the waves is not enough. One of the two is turned over, and that swaps bright and dark.", "flip-forgotten", `${num(waves)} waves: ${whole ? "a whole number, so bright" : "a half is left over, so dark"}`],
            [`Just like every other color, for the ${thing} itself is clear`, "It has no color of its own, that is right. But two waves come back, and the thickness says how late one of them is. For each color that is a different part of a wave.", "paint-or-prism", "only paint and dye treat colors differently"],
          ],
          solution: [
            `The second wave goes through the ${thing} twice. That counts as 2 × ${n} × ${t} = ${num(2 * n * t, 4)} nm.`,
            `It holds ${num(2 * n * t, 4)} / ${wave} = ${num(waves)} waves, close to ${whole ? "a whole number" : "a whole number and a half"}.`,
            told,
            `${odd ? (whole ? "So after whole waves they are still opposite" : "The extra half wave makes up for the flip, and they come into step") : whole ? "After whole waves they are in step" : "The extra half wave makes them opposite"}: the color ${strong ? "is strong" : `is ${above === below ? "missing" : "weak"}`}.`,
          ],
          sense: strong ? "Other colors come back less strongly, so you see a tint of this one." : above === below ? "White light without this color looks tinted by the colors that are left." : "The two waves are not equally strong here, so a little is left. White light looks tinted by the other colors.",
          proof: () => (bright(t) > 2 ? yes : no),
        });
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [film, n] = r.pick([["A soap film", 1.33], ["A soap film", 1.34], ["A thin film of glass, blown until it floats,", 1.5], ["A thin plastic film", 1.5], ["A film of oil on water", 1.47]] as const), t = 5 * r.int(34, 130), way = 2 * n * t, dark = [1, 2, 3, 4, 5].filter((m) => way / m > 400 && way / m < 700), strong = [0.5, 1.5, 2.5, 3.5, 4.5].map((m) => way / m).filter((l) => l > 390 && l < 760);
        // Nothing else may lie so close to the ends of the range that one has to argue about it.
        if (dark.length !== 1 || !strong.length || [1, 2, 3, 4, 5].filter((m) => way / m > 385 && way / m < 720).length !== 1) return null;
        const m = dark[0], value = way / m;
        return sum(r, {
          question: `${film} is ${t} nm thick, with an index of ${n}. White light falls straight on it. Only one of the reflected waves is turned over. Exactly one wavelength between 400 and 700 nm is missing from the light that comes back. Which one is it, in nm?`,
          value, unit: "nm",
          why: `The detour counts as ${num(way, 4)} nm. With one flip a color is gone when this is a whole number of waves, and ${m === 1 ? "one wave" : `${m} waves`} of ${num(value)} nm ${m === 1 ? "fits" : "fit"}.`,
          wrong: [
            ...strong.slice(0, 2).map((l) => [l, "This one comes back strongest. One of the waves is turned over, so a half left over makes the two agree.", "flip-forgotten", `${num(way, 4)} / ${num(way / l)} = ${num(l)}`] as Wrong),
            ...[1, 2, 3].map((k) => (2 * t) / k).filter((l) => l > 390 && l < 760).slice(0, 1).map((l) => [l, `You compared with the thickness alone. In the film the waves are ${n} times shorter.`, "wave-in-film", `2 × ${t} nm holds whole waves of ${num(l)} nm`] as Wrong),
            [way, "That is the detour, counted in air. Which wave between 400 and 700 nm fits into it a whole number of times?", "another-question", `2 × ${n} × ${t} = ${num(way, 4)}`],
            [n * t, "That is only one way through the film. The second wave goes there and back.", "one-way-only", `${n} × ${t} = ${num(n * t)}`],
          ],
          hint: "Work out 2 n t. With one flip, a color is gone when a whole number of its waves fits in.",
          solution: [
            `The detour counts as 2 × ${n} × ${t} = ${num(way, 4)} nm.`,
            "One wave is turned over and the other is not. So they cancel when the detour is a whole number of waves.",
            `Try them: ${[1, 2, 3, 4].slice(Math.max(0, m - 2), m + 1).map((k) => `${num(way, 4)} / ${k} = ${num(way / k)}`).join(", ")}. Only ${num(value)} nm lies between 400 and 700.`,
          ],
          sense: `A film of another thickness would lose another color. That is why a draining film runs through one tint after another.`,
          // Go through all visible waves and look for the weakest.
          proof: () => { let best = 9, place = 0; for (let l = 400; l <= 700; l += 0.5) { const b = together(2, (i) => (i === 0 ? 180 : (360 * way) / l)); if (b < best) { best = b; place = l; } } return place; },
        });
      }
      if (kind === 1) {
        const [strip, short, low, high] = r.pick([["a hair", "hair", 160, 340], ["a strip of thin foil", "foil", 35, 60], ["a thread of a spider", "thread", 6, 20], ["a fiber of cotton", "fiber", 40, 80], ["a strip of thin paper", "paper", 60, 120], ["a flake of mica", "flake", 15, 50]] as const), N = r.int(low, high), value = (N * wave) / 2000;
        return sum(r, {
          question: `Two flat panes of glass touch along one edge. At the opposite edge ${strip} keeps them apart, so there is a thin wedge of air between them. In ${color} light of ${wave} nm, looking straight down, you count ${N} dark stripes. The last one is right at the opposite edge, and the dark line where the panes touch is not counted. How thick is the ${short}, in thousandths of a millimeter?`,
          value, unit: "thousandths of a mm",
          why: `From stripe to stripe the gap grows by half a wave, ${wave / 2} nm. ${N} times that is ${num((N * wave) / 2)} nm, or ${num(value)} thousandths of a millimeter.`,
          wrong: [
            [2 * value, "You let the gap grow by a whole wave from stripe to stripe. But the light crosses the gap twice, so half a wave is enough.", "one-way-only", `${N} × ${wave} nm = ${num(2 * value * 1000)} nm`],
            [value / 1.5, "You divided by the index of glass. The two waves part in the gap, and the gap is filled with air.", "wave-in-film", `${num(value)} / 1.5 = ${num(value / 1.5)}`],
            [value * 1000, "That is the thickness in nanometers. A thousandth of a millimeter is 1,000 nm.", "units", `${N} × ${wave / 2} = ${num(value * 1000)}`],
          ],
          hint: "By how much does the gap grow from one dark stripe to the next? The light crosses it twice.",
          solution: ["Light comes back from the lower side of the upper pane and from the upper side of the lower pane. The second wave crosses the gap twice.", "From one dark stripe to the next the detour grows by one whole wave, so the gap grows by half a wave.", `Half a wave is ${wave / 2} nm. With ${N} stripes that makes ${N} × ${wave / 2} = ${num((N * wave) / 2)} nm.`, `This is ${num(value)} thousandths of a millimeter.`],
          sense: "You have measured something this thin with nothing but two panes of glass, a lamp and counting.",
          proof: () => { let dark = 0, x = 0; const step = wave / 200, b = (y: number) => together(2, (i) => (i === 0 ? 0 : 180 + (720 * y) / wave)); while (dark < N) { x += step; if (b(x) <= b(x - step) && b(x) < b(x + step) && b(x) < 0.1) dark++; } return x / 1000; },
        });
      }
      const [story, n, verb] = r.pick([["A soap film drains and gets thinner", 1.33, "thinner"], ["A drop of oil spreads on water and gets thinner", 1.47, "thinner"], ["In a chip factory a layer of glass is slowly eaten away by gas", 1.46, "thinner"], ["In a chip factory a layer of glass grows on silicon", 1.46, "thicker"], ["A coat of lacquer dries and gets thinner", 1.52, "thinner"], ["Frost grows as a clear film on a cold window", 1.31, "thicker"], ["A thin film of alcohol dries on a pane of glass", 1.36, "thinner"]] as const), k = r.int(2, 12), laser = r.pick([405, 450, 532, 633, 650]), value = (k * laser) / (2 * n);
      return sum(r, {
        question: `${story}. A laser of ${laser} nm shines straight on it, and a meter watches the light that comes back. After a first dark moment it gets dark ${k} more times. By how much has the film become ${verb} from the first dark moment to the last, in nm? (Its index is ${n}.)`,
        value, unit: "nm",
        why: `From one dark moment to the next the detour 2 n t changes by one wave. So the thickness changes by ${laser} / (2 × ${n}) = ${fine(laser / (2 * n))} nm each time, and ${k} times that is ${num(value)} nm.`,
        wrong: [
          [2 * value, "The light crosses the film twice, so half as much thickness makes one wave of detour.", "one-way-only", `${k} × ${laser} / ${n} = ${num(2 * value)}`],
          [value * n, `In the film the waves are ${n} times shorter than ${laser} nm.`, "wave-in-film", `${k} × ${laser} / 2 = ${num(value * n)}`],
          [value / 2, "Half a wave more leads from dark to bright. To the next dark moment it takes a whole one.", "two-source-rule", `${k} × ${laser} / (4 × ${n}) = ${num(value / 2)}`],
          [value / k, `That is one step. There were ${k} of them.`, "another-question", `${laser} / (2 × ${n}) = ${num(value / k)}`],
        ],
        hint: "By how much must the thickness change, so that the detour 2 n t changes by one whole wave?",
        solution: ["The flips are the same all the time, so they do not matter here. Only the change counts.", "From dark to dark the detour 2 n t changes by one whole wavelength.", `One such step is ${laser} / (2 × ${n}) = ${fine(laser / (2 * n))} nm of thickness.`, `${k} steps make ${k} × ${fine(laser / (2 * n))} = ${num(value)} nm.`],
        sense: "This is how factories measure layers far thinner than a wave while they are being made.",
        proof: () => { let count = 0, t = 0, start = -1; const b = (x: number) => together(2, (i) => (i === 0 ? 180 : (720 * n * x) / laser)), step = laser / 400; while (count <= k) { t += step; if (b(t) <= b(t - step) && b(t) < b(t + step)) { count++; if (start < 0) start = t; } } return t - start; },
      });
    },
  },
  {
    id: "crystal", name: "X-rays and layers of atoms",
    spot: "X-rays fall on a crystal, and there is a strong spot at some angle. Find the angle, the wavelength or the distance between the layers.",
    teach: [
      "Clap your hands once in front of a long flight of stairs. Each step sends back a small echo, and the echo of the next step comes a little later. You hear them as a short chirp. If the steps are 35 cm deep, each echo has to go 35 cm farther there and 35 cm farther back. So the echoes follow each other every 70 cm, and sound with waves of 70 cm comes back strongest.",
      "A crystal is such a staircase for X-rays. Its layers of atoms are the steps, a few tenths of a nanometer apart. Each layer sends back a little, and all of them agree only if the detour from one layer to the next is a whole wavelength.",
      "The rays usually come in at a slant. Then the detour is shorter, for only a part of the way leads downward. It is d sin θ on the way in and d sin θ on the way out, with θ measured from the layers. So the rule is 2 d sin θ = m λ.",
      "Two layers would only make it somewhat brighter there. Millions of layers make a sharp spot, and darkness everywhere else.",
    ],
    see: {
      demo: { plot: "bragg" },
      guess: "The wave is as long as the distance between the layers, and there are strong beams at 30° and at 90°. Now make the waves longer, step by step. What happens to the first beam, and at which wavelength does it disappear?",
      saw: "It moves out, to about 44° at 1.4 times the distance and to 90° at 2 times. Beyond that no angle is left. The detour is never more than there and back through one layer, 2 d, so longer waves cannot fit. That is why visible light shows nothing of the atoms.",
    },
    plan: [
      "The detour from layer to layer is 2 d sin θ, there and back.",
      "In a spot of order m it is m wavelengths. If nothing is said, m is 1.",
      "Is θ measured from the layers? If the ray has turned by an angle, θ is half of that angle.",
      "Solve for what is asked. The sine must stay below 1.",
    ],
    say: {
      ask: "How can you measure the distance between atoms, when no ordinary microscope shows them?",
      points: ["X-rays have waves about as short as the distance between the layers", "Each layer throws back a little", "They all agree only at certain angles, where the detour is a whole wavelength", "From the angle and the wavelength you get the distance"],
      model: "I send X-rays of a known wavelength at the crystal and turn it slowly. Each layer of atoms throws back a little of them. At most angles these waves are out of step and cancel. At one angle the detour from layer to layer is just one wavelength, all the layers agree, and I see a bright spot. The detour is twice the distance times the sine of the angle, so I can work out the distance. I have measured atoms with an angle.",
    },
    step: "When do all the layers agree?",
    before: { lesson: "atoms", what: "how atoms sit in regular rows in a crystal" },
    make: (r, level): Made | null => {
      const [tube, wave] = r.pick([["a copper tube", 0.154], ["a molybdenum tube", 0.071], ["a cobalt tube", 0.179], ["an iron tube", 0.194], ["a chromium tube", 0.229], ["a silver tube", 0.056]] as const);
      const [stuff, d] = r.pick([["table salt", 0.282], ["silicon", 0.314], ["copper", 0.209], ["aluminum", 0.234], ["gold", 0.235], ["diamond", 0.206], ["graphite", 0.335], ["iron", 0.203], ["silver", 0.236], ["quartz", 0.334], ["potassium chloride", 0.315], ["lithium fluoride", 0.201], ["germanium", 0.327], ["nickel", 0.203], ["lead", 0.286], ["mica", 0.998]] as const);
      const s = round(wave / (2 * d));
      /** The detour at the lower of two layers, in units of their distance: from a far source down to it, and on to a far detector. */
      const detour = (sine: number) => { const across = Math.sqrt(1 - sine * sine); return farther(0, -1, -across) + farther(0, -1, across); };
      if (s > 0.95) return null;
      if (level === 1) {
        if (r.chance(0.5)) return sum(r, {
          question: `X-rays from ${tube} have waves ${wave} nm long. They fall on a crystal of ${stuff}. The first strong spot from its layers comes at sin θ = ${num(s)}, measured from the layers. How far apart are the layers, in nm?`,
          value: wave / (2 * s), unit: "nm",
          why: `In the first spot 2 d sin θ is one wavelength, so d = ${wave} / (2 × ${num(s)}) = ${num(wave / (2 * s))} nm.`,
          wrong: [
            [wave / s, "The wave goes down to the lower layer and up again. The detour is d sin θ twice.", "one-way-only", `${wave} / ${num(s)} = ${num(wave / s)}`],
            [(wave * s) / 2, "At a smaller angle the layers must be farther apart. So the sine belongs below the line.", "upside-down", `${wave} × ${num(s)} / 2 = ${num((wave * s) / 2)}`],
            [wave / (2 * Math.sqrt(1 - s * s)), "You used the cosine. That would be right if the angle were measured from the upright line.", "wrong-angle", `${wave} / (2 cos θ) = ${num(wave / (2 * Math.sqrt(1 - s * s)))}`],
            [2 * wave * s, "Solve 2 d sin θ = λ for d: the 2 and the sine both go below the line.", "upside-down", `2 × ${wave} × ${num(s)} = ${num(2 * wave * s)}`],
          ],
          hint: "The detour from layer to layer is 2 d sin θ. In the first spot it is one wavelength.",
          solution: ["The second ray goes deeper by one layer: d sin θ farther down, and as much on the way up.", "In the first strong spot this detour is one wavelength: 2 d sin θ = λ.", `d = λ / (2 sin θ) = ${wave} / (2 × ${num(s)}) = ${num(wave / (2 * s))} nm.`],
          sense: "Atoms are a few tenths of a nanometer apart, so the size is right.",
          proof: () => solve((x) => detour(s) * x - wave, 0.001, 20),
        });
        const value = angle(wave / (2 * d));
        return sum(r, {
          question: `X-rays from ${tube}, ${wave} nm long, fall on a crystal of ${stuff}, whose layers are ${d} nm apart. At what angle to the layers is the first strong spot?`,
          value, unit: "°",
          why: `2 d sin θ = λ gives sin θ = ${wave} / (2 × ${d}) = ${num(s)}, and that is ${num(value)}°.`,
          wrong: [
            [wave / d < 1 ? angle(wave / d) : 0, "The detour is there and back, so it is 2 d sin θ and not d sin θ.", "one-way-only", `sin θ = ${wave} / ${d} = ${num(wave / d)}`],
            [90 - value, "That is the angle measured from the upright line. In this rule it is measured from the layers.", "wrong-angle", `90° − ${num(value)}° = ${num(90 - value)}°`],
            [2 * value, "That is how far the ray is turned from its old direction. The angle to the layers is half of it.", "wrong-angle", `2 × ${num(value)}° = ${num(2 * value)}°`],
            [s, "That is the sine of the angle.", "another-question", `sin θ = ${num(s)}`],
          ],
          hint: "2 d sin θ = λ. First the sine, then the angle.",
          solution: ["All the layers agree when the detour from one to the next is one wavelength: 2 d sin θ = λ.", `sin θ = ${wave} / (2 × ${d}) = ${num(s)}.`, `The angle with this sine is ${num(value)}°.`],
          sense: value > 45 ? "The wave is long compared with the layers, so the ray must come in steeply." : "The rays only have to come in at a rather flat angle.",
          proof: () => solve((a) => detour(sin(a)) * d - wave, 0.01, 89.9),
        });
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const m = r.pick([2, 2, 3, 4]), sine = (m * wave) / (2 * d), value = angle(sine);
          if (sine > 0.97) return null;
          return sum(r, {
            question: `X-rays from ${tube}, ${wave} nm long, fall on ${stuff}, whose layers are ${d} nm apart. At what angle to the layers is the strong spot of order ${m}?`,
            value, unit: "°",
            why: `In order ${m} the detour is ${m} waves: sin θ = ${m} × ${wave} / (2 × ${d}) = ${num(sine)}, and θ is ${num(value)}°.`,
            wrong: [
              [angle(wave / (2 * d)), `That is the first spot. In order ${m} neighbors differ by ${m} waves.`, "wrong-order", `sin θ = ${wave} / (2 × ${d}) = ${num(s)}`],
              [m * angle(wave / (2 * d)), `The sine becomes ${m} times as large, and not the angle.`, "square-forgotten", `${m} × ${num(angle(wave / (2 * d)))}° = ${num(m * angle(wave / (2 * d)))}°`],
              [2 * sine < 1 ? angle(2 * sine) : 0, "The detour is there and back, 2 d sin θ.", "one-way-only", `sin θ = ${m} × ${wave} / ${d} = ${num(2 * sine)}`],
              [90 - value, "That is the angle from the upright line. Here it is measured from the layers.", "wrong-angle", `90° − ${num(value)}° = ${num(90 - value)}°`],
            ],
            hint: "2 d sin θ = m λ. Solve for the sine first.",
            solution: ["The detour from layer to layer is 2 d sin θ, there and back.", `In order ${m} it is ${m} wavelengths: sin θ = ${m} × ${wave} / (2 × ${d}) = ${num(sine)}.`, `The angle with this sine is ${num(value)}°.`],
            sense: `The first spot is at ${num(angle(s))}°. The higher orders come at steeper angles.`,
            proof: () => solve((a) => detour(sin(a)) * d - m * wave, 0.01, 89.9),
          });
        }
        if (kind === 1) {
          const most = (2 * d) / wave, M = Math.floor(most);
          if (M < 2 || M > 14 || most - M < 0.05 || most - M > 0.95) return null;
          return sum(r, {
            question: `X-rays from ${tube}, ${wave} nm long, fall on ${stuff}, whose layers are ${d} nm apart. You turn the crystal, so that the angle to the layers goes from 0° to 90°. At how many angles do you find a strong spot from these layers?`,
            value: M, unit: "angles",
            why: `The detour is at most 2 × ${d} = ${num(2 * d)} nm. That holds ${num(most)} waves, so the orders 1 to ${M} are possible.`,
            wrong: [
              [Math.floor(d / wave), "You counted the way down only. There and back makes twice as much room.", "one-way-only", `${d} / ${wave} = ${num(d / wave)}`],
              [M + 1, `Order ${M + 1} would need a sine of ${num((M + 1) / most)}. No sine is larger than 1.`, "wrong-order", `${num(most)}, rounded up: ${M + 1}`],
              [2 * M + 1, "That is how you count the beams of a grating, on both sides and in the middle. Here the angle only goes from flat to upright, and the order starts at 1.", "wrong-order", `2 × ${M} + 1 = ${2 * M + 1}`],
              [1, `That is only the first one. Longer detours, of 2 waves${M > 2 ? " or more" : ""}, are possible too.`, "wrong-order", "2 d sin θ = λ"],
            ],
            hint: "How long can the detour be at the most? How many whole waves fit into it?",
            solution: ["The detour is 2 d sin θ. It grows from 0 for a grazing ray to 2 d for one that comes straight down.", `2 d is ${num(2 * d)} nm, and that is ${num(2 * d)} / ${wave} = ${num(most)} waves.`, `Each whole number up to ${M} gives one angle. So there are ${M}.`],
            sense: "Shorter waves would fit in more often and give more spots.",
            proof: () => { let count = 0; for (let k = 1; k <= 8999; k++) if (Math.floor((detour(k / 9000) * d) / wave) > Math.floor((detour((k - 1) / 9000) * d) / wave + 1e-9)) count++; return count; },
          });
        }
        const turned = round(2 * angle(wave / (2 * d)), 3), theta = turned / 2, value = wave / (2 * sin(theta));
        return sum(r, {
          question: `X-rays ${wave} nm long hit a crystal of ${stuff}. The first strong spot appears where the rays have been turned by ${num(turned)}° from their old direction. How far apart are the layers, in nm?`,
          value, unit: "nm",
          why: `A mirror turns a ray by twice the angle to its surface, so θ = ${num(theta, 4)}°. Then d = ${wave} / (2 × sin ${num(theta, 4)}°) = ${num(value)} nm.`,
          wrong: [
            [wave / (2 * sin(turned)), `${num(turned)}° is the angle between the old and the new direction. The angle to the layers is half of it.`, "wrong-angle", `${wave} / (2 × sin ${num(turned)}°) = ${num(wave / (2 * sin(turned)))}`],
            [wave / sin(theta), "The wave goes down to the next layer and up again, so the detour counts twice.", "one-way-only", `${wave} / sin ${num(theta, 4)}° = ${num(wave / sin(theta))}`],
            [(wave * sin(theta)) / 2, "The sine belongs below the line: d = λ / (2 sin θ).", "upside-down", `${wave} × ${fine(sin(theta))} / 2 = ${num((wave * sin(theta)) / 2)}`],
          ],
          hint: "The ray comes in at θ to the layers and leaves at θ on the other side. By how much is it turned in all?",
          solution: [
            "The ray comes in at the angle θ to the layers and leaves at the same angle. So it is turned by 2 θ in all.",
            `θ = ${num(turned)}° / 2 = ${num(theta, 4)}°, and its sine is ${fine(sin(theta))}.`,
            `In the first spot 2 d sin θ = λ, so d = ${wave} / (2 × ${fine(sin(theta))}) = ${num(value)} nm.`,
          ],
          sense: "This is how it is done in practice. The detector shows how far the ray is turned, and nobody sees the layers.",
          // Turn the arrow of the ray by the measured angle and take the detour from the change of the arrow.
          proof: () => { const change = Math.hypot(Math.cos(turned * D) - 1, Math.sin(turned * D)); return wave / change; },
        });
      }
      if (r.chance(0.5)) {
        const [salt, density, u] = r.pick([["table salt (sodium and chlorine)", 2165, 58.44], ["potassium chloride", 1984, 74.55], ["lithium fluoride", 2635, 25.94], ["magnesium oxide", 3580, 40.3], ["potassium bromide", 2750, 119], ["sodium fluoride", 2790, 41.99], ["lead sulfide", 7600, 239.3], ["silver bromide", 6470, 187.8]] as const);
        const pair = round((u / 1000 / AVOGADRO) * 1e26, 3), volume = (pair * 1e-26) / (2 * density), side = Math.cbrt(volume) * 1e9, sine = wave / (2 * side), wantAngle = sine < 0.95 && r.chance(0.6), value = wantAngle ? angle(sine) : side;
        const wrongSide = Math.cbrt(2 * volume) * 1e9;
        return sum(r, {
          question: `In a crystal of ${salt} two kinds of atoms sit in turn at the corners of small cubes, so that there is one atom for each cube. A cubic meter weighs ${num(density)} kg, and a pair of atoms, one of each kind, weighs ${num(pair)} × 10⁻²⁶ kg. ${wantAngle ? `At what angle to the layers do X-rays of ${wave} nm give the first strong spot? (The layers are one side of a cube apart.)` : "How long is the side of such a cube, which is the distance between the layers, in nm?"}`,
          value, unit: wantAngle ? "°" : "nm",
          why: `One atom has a cube of ${num(volume)} m³ to itself, so the side is ${fine(side)} nm.${wantAngle ? ` Then sin θ = ${wave} / (2 × ${fine(side)}) = ${num(sine)}, and θ is ${num(value)}°.` : ""}`,
          wrong: [
            [wantAngle ? angle(wave / (2 * wrongSide)) : wrongSide, "That is a cube for a pair of atoms. Each cube belongs to one atom only, so it has half that volume.", "another-question", `${num(pair)} × 10⁻²⁶ / ${num(density)} = ${num(2 * volume)} m³`],
            ...(wantAngle ? [[2 * sine < 1 ? angle(2 * sine) : 0, "The detour from layer to layer is there and back, 2 d sin θ.", "one-way-only", `sin θ = ${wave} / ${fine(side)}`], [2 * value, "That is how far the ray is turned. The angle to the layers is half of it.", "wrong-angle", `2 × ${num(value)}°`]] as Wrong[] : [[side / 10, "A nanometer is 10⁻⁹ m. One power of ten was lost.", "units", `${num(side / 1e9)} m`], [wrongSide / 2, "You halved the side of the cube for a pair. But a cube with half the side has only an eighth of the volume. Halve the volume first, and then take the root.", "square-forgotten", `${fine(wrongSide)} / 2 = ${num(wrongSide / 2)}`]] as Wrong[]),
          ],
          hint: "How much room does one atom have? First the volume for a pair, then half of it, then the third root.",
          solution: [
            `A pair of atoms weighs ${num(pair)} × 10⁻²⁶ kg, so its share of a cubic meter is that divided by ${num(density)}: ${num(2 * volume)} m³.`,
            `Each of the two atoms has half of it, ${num(volume)} m³.`,
            `The side of such a cube is the third root, ${fine(side / 1e9)} m or ${fine(side)} nm.`,
            ...(wantAngle ? [`Now the rule for the layers: sin θ = ${wave} / (2 × ${fine(side)}) = ${num(sine)}, so θ = ${num(value)}°.`] : []),
          ],
          sense: "A scale and an angle have to agree here. In this way it was first found out how long the waves of X-rays really are.",
          // Build a block of a million layers each way and look for the side at which it has the right weight.
          proof: () => { const found = solve((q) => (1e6 ** 3 * (pair * 1e-26)) / 2 / (q * 1e-9 * 1e6) ** 3 - density, 0.05, 2); return wantAngle ? solve((a) => detour(sin(a)) * found - wave, 0.01, 89.9) : found; },
        });
      }
      const far = r.pick([4, 5, 8, 10, 12, 15, 20, 25]), theta = angle(wave / (2 * d)), value = far * Math.tan(2 * theta * D);
      if (2 * theta > 72 || 2 * theta < 9) return null;
      return sum(r, {
        question: `A fine powder of ${stuff} holds tiny crystals that lie in every direction. A thin beam of X-rays, ${wave} nm long, goes through it. The layers are ${d} nm apart. On a flat film ${far} cm behind the powder you see a bright ring around the middle. What is the radius of the first ring, in cm?`,
        value, unit: "cm",
        why: `The crystals that lie right have θ = ${fine(theta)}° and turn the ray by ${fine(2 * theta)}°. On the film that is ${far} × tan ${fine(2 * theta)}° = ${num(value)} cm.`,
        wrong: [
          [far * Math.tan(theta * D), "You used the angle to the layers. The ray is turned by twice that angle.", "wrong-angle", `${far} × tan ${fine(theta)}° = ${num(far * Math.tan(theta * D))}`],
          [wave / d < 0.98 ? far * Math.abs(Math.tan(2 * angle(wave / d) * D)) : 0, "The detour is there and back, so sin θ is λ/(2d) and not λ/d.", "one-way-only", `sin θ = ${wave} / ${d}`],
          [2 * value, "That is how wide the ring is from side to side. The radius is half of it.", "another-question", `2 × ${num(value)} = ${num(2 * value)}`],
        ],
        hint: "Which angle to the layers gives a strong beam? And by how much does a mirror turn a ray that comes in at this angle?",
        solution: [
          "Among so many tiny crystals there are always some that lie at the right angle, in every direction around the beam. Together they make a ring.",
          `For them sin θ = ${wave} / (2 × ${d}) = ${num(s)}, so θ = ${fine(theta)}°.`,
          `The ray comes in at θ and leaves at θ, so it is turned by 2 θ = ${fine(2 * theta)}°.`,
          `Over ${far} cm it moves out by ${far} × tan ${fine(2 * theta)}° = ${num(value)} cm.`,
        ],
        sense: "Each kind of layer makes its own ring. The pattern of rings is a fingerprint, and it tells which powder it is.",
        // Follow the arrow of the ray: its change must be square to the layers and as long as λ/d.
        proof: () => { const a = solve((q) => Math.hypot(Math.cos(q * D) - 1, Math.sin(q * D)) - wave / d, 0, 170); return (far * Math.sin(a * D)) / Math.cos(a * D); },
      });
    },
  },
  {
    id: "shadow-edge", name: "The edge of a shadow",
    spot: "Something with an edge stands in the light, or in any other wave: a blade, a wall, a disc, a round hole. How bright is it at a spot behind it?",
    teach: [
      "Two people push a car, equally hard. Send one away, and half of the push is left. A wave behind a straight edge is like that. At the spot right behind the edge the covered half and the open half would each have given the same, so half of the wave is left. But the energy goes with the square, and half the height brings only a quarter of the light.",
      "To see how it goes on beside the edge, ask how much farther it is from each strip of the open part. A strip at the height h has an extra path of h²/(2b), with b the distance to the wall. The square matters: twice as high, four times the extra path.",
      "So the strips close to the straight line all help each other, and higher ones soon turn against them. The change comes where the extra path is half a wave, at h = √(λ b). That is also about how wide the bright and dark bands beside a shadow are. For light on a wall 1 m away it is 0.7 mm. For sound it is about a meter, and that is why you hardly notice shadows of sound.",
      "Behind a round disc all points of the rim are equally far from the middle, so the waves from all around it arrive there in step.",
    ],
    see: {
      demo: { plot: "shadow" },
      guess: "The wall is 1 m away and the light is 500 nm long. The first bright band lies 0.61 mm beside the edge. Move the wall to 4 m. Will the band move out to twice as far, or to four times as far?",
      saw: "To twice as far, 1.22 mm. The width of the bands goes with the root of the distance. And at the edge itself the brightness stays exactly a quarter, whatever the distance and the color.",
    },
    plan: [
      "Is the spot right behind a straight edge? Then half of the wave is there and a quarter of the light.",
      "If a share of the wave is given, square it to get the share of the light.",
      "The extra path from a height h is h²/(2b). Compare it with the wavelength.",
      "The bands are about √(λ b) wide. Four times the distance makes them twice as wide.",
    ],
    say: {
      ask: "A board covers exactly half of a light beam. Why is it not half as bright at the spot right behind the edge, but only a quarter?",
      points: ["Every open strip sends its wave to this spot, and the waves add up", "The covered half and the open half are mirror images, so each gave half of the wave", "Brightness goes with the square of the wave", "Half times half is a quarter"],
      model: "The light at that spot comes from the whole beam, and all its parts add up as waves. Seen from the spot right behind the edge, the covered half and the open half are mirror images, so each of them gave half of the wave. Now one half is gone, and the wave is half as high. Brightness goes with the square of the height, so a quarter of the light is left. The rest has not vanished. It is found in the bright bands beside the edge.",
    },
    step: "The edge of a shadow",
    before: { lesson: "lenses", what: "how much longer a slanted way is than a straight one: about h²/(2b)" },
    make: (r, level): Made | null => {
      const [color, wave] = r.pick(LIGHTS);
      if (level === 1) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const [source, thing, cover] = r.pick([["Light from a faraway lamp falls on a wall", "a razor blade", "the blade"], ["A wide laser beam falls on a screen", "a sheet of metal", "the sheet"], ["Radio waves from a faraway station reach a flat field", "a long steel wall", "the wall"], ["Light from a bright star falls on a detector in a dark room", "a straight shutter", "the shutter"], ["A steady tone comes from far away over open ground", "a long high wall", "the wall"], ["Water waves roll straight toward a beach", "a long pier wall", "the pier"], ["Radar waves come in level over the sea", "a tall steel screen", "the screen"]] as const), M = 4 * r.int(3, 60);
          return sum(r, {
            question: `${source}. A meter shows ${M} units. Now ${thing} is brought in, with its straight edge just in line with the meter, so that it covers exactly half. What does the meter show, right behind the edge of ${cover}?`,
            value: M / 4, unit: "units", pick: true,
            why: "The covered half and the open half are mirror images, so half of the wave is left. The energy goes with the square, and that is a quarter.",
            wrong: [
              [M / 2, "Half of the wave is left, but not half of the energy. First the waves add up, and then comes the square.", "energies-added", `${M} / 2 = ${num(M / 2)}`],
              [0, "It would be dark if waves only went straight on. But each open strip also sends its wave to the spot behind the edge.", "straight-rays", "the shadow begins here"],
              [M, "The meter is only just at the edge. But half of the strips that used to help are covered now.", "straight-rays", "the path from the source to the meter is still open"],
            ],
            hint: "How much of the wave is left? And how does the energy go with the height of the wave?",
            solution: ["Every strip of the arriving wave sends a part to the meter. The strips on the two sides of the straight line are mirror images, so each side gives half of the wave.", "One side is covered. The wave at the meter is half as high.", `The energy goes with the square: ½ × ½ = ¼, and ${M} / 4 = ${num(M / 4)} units.`],
            sense: "This holds for every distance and every wavelength, because the two halves are mirror images in any case.",
            // Lay all strips tip to tail, half of them open. The far ones are faded out gently.
            proof: () => { const total = (from: number) => { let x = 0, y = 0; for (let u = from; u < 8; u += 0.002) { const a = (Math.PI * u * u) / 2, fade = Math.exp(-u * u / 14); x += Math.cos(a) * fade; y += Math.sin(a) * fade; } return x * x + y * y; }; return (M * total(0.001)) / total(-8 + 0.001); },
          });
        }
        if (kind === 1) {
          const p = r.pick([10, 20, 30, 40, 60, 70, 80, 90, 110, 115, 117]), M = r.pick([100, 200, 400, 500, 1000]), place = p > 100 ? "a little way out in the light beside a shadow" : p >= 50 ? "close to the edge of a shadow, on the lit side" : "a little way inside a shadow", light = (p * p) / 10000;
          if (M * light < 1.5) return null;
          return sum(r, {
            question: `A straight edge covers a part of a wide beam of light. At a spot ${place}, the open strips together give a wave ${p} percent as high as with nothing in the way. A meter showed ${num(M)} units before. What does it show now, in units?`,
            value: M * light, unit: "units",
            why: `The light goes with the square of the wave: ${num(p / 100)}² = ${num(light)}, and ${num(light)} × ${num(M)} = ${num(M * light)}.`,
            wrong: [
              [(M * p) / 100, "That share is the height of the wave. The light goes with the square of it.", "square-forgotten", `${num(p / 100)} × ${num(M)} = ${num((M * p) / 100)}`],
              [M * Math.sqrt(p / 100), "You took the root. From the wave to the light it is the square.", "upside-down", `√${num(p / 100)} × ${num(M)} = ${num(M * Math.sqrt(p / 100))}`],
              [Math.abs(M * (1 - light)), "That is the difference from before. The question asks what is there now.", "another-question", `${num(M)} and ${num(M * light)} differ by ${num(Math.abs(M * (1 - light)))}`],
            ],
            hint: "How does the light go with the height of the wave?",
            solution: ["First all the open strips add up as waves. That has been done already.", `The height is ${num(p / 100)} of what it was, and the light goes with its square: ${num(p / 100)} × ${num(p / 100)} = ${num(light)}.`, `${num(light)} × ${num(M)} = ${num(M * light)} units.`],
            sense: p > 100 ? "Beside a shadow it can be brighter than without anything in the way. That light is missing in the dark bands." : "A little less wave makes much less light.",
            proof: () => { let now = 0, before = 0; for (let t = 0; t < 360; t += 10) { now += ((p / 100) * Math.cos(t * D)) ** 2; before += Math.cos(t * D) ** 2; } return (M * now) / before; },
          });
        }
        const h = r.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1, 1.2, 1.5, 2, 3]), b = r.pick([0.5, 1, 1.5, 2, 2.5, 3, 4, 5]), extra = ((h * 1e-3) ** 2 / (2 * b)) * 1e9;
        if (extra < 20 || extra > 5000) return null;
        return sum(r, {
          question: `Light passes an edge and falls on a wall ${num(b)} m behind it. One strip of the open part lies ${num(h)} mm beside the straight line to your spot on the wall. How much longer is its path than the straight one, in nm?`,
          value: extra, unit: "nm",
          why: `The extra path is h²/(2b) = (${num(h)} mm)² / (2 × ${num(b * 1000)} mm), and that is ${num(extra)} nm.`,
          wrong: [
            [2 * extra, "You left out the 2. It comes from the square (b + extra)², which holds the extra path twice.", "square-forgotten", `h²/b = ${num(2 * extra)} nm`],
            [(h / (2 * b * 1000)) * 1e6, "The extra path goes with the square of h, not with h itself.", "square-forgotten", `h/(2b), as ${num((h / (2 * b * 1000)) * 1e6)}`],
            [extra / 1000, "1 mm is a million nm. A factor of a thousand was lost.", "units", "as if 1 mm were 1,000 nm"],
          ],
          hint: "Pythagoras gives about h²/(2b). Put both into millimeters first. 1 mm is 1,000,000 nm.",
          solution: ["The strip, the straight line and your spot make a long thin right-angled triangle.", `Its slanted side is longer than the straight one by about h²/(2b) = ${num(h)}² / (2 × ${num(b * 1000)}) = ${num((h * h) / (2 * b * 1000))} mm.`, `In nanometers that is ${num(extra)} nm.`],
          sense: `Green light is about 500 nm long, so this is ${part(extra / 500, "a wave", "waves")}. So small a difference in the paths decides whether the strip helps or not.`,
          proof: () => (Math.hypot(b, h * 1e-3) - b) * 1e9,
        });
      }
      if (level === 2) {
        if (r.chance(0.5)) {
          const [what, l, unit, bs, ls] = r.pick([["Light from a small faraway lamp passes the edge of a blade", "nm", "mm", [0.5, 1, 1.5, 2, 3, 4, 5, 8, 10], [450, 500, 550, 600, 650]], ["Sound from far away passes the end of a high wall", "m", "m", [5, 8, 10, 15, 20, 30], [0.2, 0.34, 0.5, 0.7, 1]], ["Water waves pass the end of a long pier", "m", "m", [50, 80, 100, 150, 200, 300], [5, 8, 10, 15, 20]], ["Radio waves from a faraway star pass the edge of the Moon and reach the Earth, 384,000 km behind it", "m", "km", [3.84e8], [0.03, 0.05, 0.1, 0.13, 0.2, 0.21, 0.5, 1]], ["Radio waves pass the edge of a hill", "m", "m", [500, 1000, 2000, 3000, 5000], [0.1, 0.2, 0.5, 1, 3]]] as const);
          const b = r.pick(bs), len = r.pick(ls), meters = l === "nm" ? len * 1e-9 : len;
          if (meters > 0.06 * b) return null;
          const w = Math.sqrt(meters * b), scale = unit === "mm" ? 1000 : unit === "km" ? 0.001 : 1, value = w * scale;
          return sum(r, {
            question: `${what}${b > 1e8 ? "" : `. You look at it ${num(b)} m behind the edge`}. The waves are ${num(len)} ${l} long. About how wide are the bright and dark bands beside the shadow, in ${unit}? (Use √(λ b).)`,
            value, unit,
            why: `√(λ b) = √(${num(meters)} × ${num(b)}) = ${num(w)} m${unit === "m" ? "" : `, or ${num(value)} ${unit}`}.`,
            wrong: [
              [meters * b * scale, "You left out the root. A wavelength times a distance is an area, and the width is the side of a square with that area.", "square-forgotten", `${num(meters)} × ${num(b)} = ${num(meters * b)}`],
              ...(unit === "m" ? [] : [[w, "That is the width in meters.", "units", `√(${num(meters)} × ${num(b)}) = ${num(w)}`] as Wrong]),
              [Math.sqrt(meters / b) * scale, "Farther behind the edge the bands are wider, not narrower. So the distance belongs beside the wavelength.", "upside-down", `√(λ/b) = ${num(Math.sqrt(meters / b))}`],
              [meters * scale, "The bands are much wider than one wave. The distance to the edge spreads them.", "another-question", `λ = ${num(meters)} m`],
            ],
            hint: "Put both into meters, multiply, and take the root.",
            solution: ["The strips near the straight line help each other as long as their extra path is less than half a wave.", "h²/(2b) = λ/2 gives h = √(λ b), and that sets the width of the bands.", `√(${num(meters)} × ${num(b)}) = √(${num(meters * b)}) = ${num(w)} m${unit === "m" ? "." : `, and that is ${num(value)} ${unit}.`}`],
            sense: `${l === "nm" ? "So narrow a band is easy to miss, and that is why shadows look sharp." : "For such long waves the edge of the shadow is wide and soft."}`,
            proof: () => solve((h) => Math.hypot(b, h) - b - meters / 2, 0, b > 1e8 ? b / 1000 : 2 * b) * scale,
          });
        }
        const b1 = r.pick([0.5, 1, 1.5, 2, 3]), k = r.pick([4, 9, 16, 2.25, 6.25, 0.25]), b2 = b1 * k, first = r.pick([400, 440, 460, 480]), w1 = round(Math.sqrt(first * 1e-9 * b1) * 1000, 2), l2 = r.chance(0.5) ? first : Math.round(first * 1.44), change = Math.sqrt((b2 * l2) / (b1 * first)), value = w1 * change, lin = (b2 * l2) / (b1 * first);
        return sum(r, {
          question: `Beside the shadow of a straight edge the bands are about ${w1} mm wide, with a wall ${num(b1)} m behind the edge and light of ${first} nm. ${l2 === first ? `Now the wall is moved to ${num(b2)} m.` : `Now the wall is moved to ${num(b2)} m, and the light is changed to ${l2} nm.`} How wide are the bands now, in mm?`,
          value, unit: "mm",
          why: `The width goes with √(λ b). The distance is now ${num(k)} times what it was${l2 === first ? "" : ` and the wavelength ${num(l2 / first)} times`}, so the width is ${num(change)} times what it was.`,
          wrong: [
            [w1 * lin, "You let the width grow evenly with the distance. It goes with the root.", "square-forgotten", `${w1} × ${fine(lin)} = ${num(w1 * lin)}`],
            ...(l2 === first ? [[w1, "The distance does matter. Farther away the paths differ less, and the bands are wider.", "straight-rays", "a shadow keeps its shape"] as Wrong] : [[w1 * Math.sqrt(k), "You counted the new distance, but the color has changed as well.", "another-question", `${w1} × √${num(k)} = ${num(w1 * Math.sqrt(k))}`] as Wrong]),
            [w1 / change, "Longer waves and a larger distance make wider bands.", "upside-down", `${w1} / ${num(change)} = ${num(w1 / change)}`],
          ],
          hint: "The width goes with √(λ b). By which factor has λ b changed?",
          solution: ["The bands are about √(λ b) wide, so only the factor of λ b counts.", l2 === first ? `The distance is ${num(k)} times what it was, and the color is the same.` : `The distance is ${num(k)} times and the wavelength ${num(l2 / first)} times what it was. Together that is ${fine(lin)}.`, `The root of ${fine(lin)} is ${fine(change)}, and ${w1} × ${fine(change)} = ${num(value)} mm.`],
          sense: `${k > 1 ? "Moving the wall away makes the bands wider, but less than you might think." : "Closer to the edge the bands are finer. Right behind it the shadow is almost perfectly sharp."}`,
          proof: () => { const h = (b: number, l: number) => solve((x) => Math.hypot(b, x) - b - l * 0.5e-9, 0, 1); return (w1 * h(b2, l2)) / h(b1, first); },
        });
      }
      const kind = r.int(0, 3);
      if (kind === 0) {
        const [disc, a] = r.pick([["A steel ball 2 mm wide", 1], ["A round drop of black paint, 3 mm wide, on clean glass", 1.5], ["A smooth coin 16 mm wide", 8], ["A smooth ball bearing 4 mm wide", 2], ["A round disc of tin 5 mm wide", 2.5], ["The round head of a pin, 1.5 mm wide,", 0.75]] as const), M = 4 * r.int(5, 50), b = r.pick(a > 5 ? [10, 15, 20] : [1, 2, 3, 4]);
        return sum(r, {
          question: `${disc} is held by thin threads in the light of a small faraway laser, and its round shadow falls on a wall ${b} m behind it. Before, the wall showed ${M} units of light everywhere. About how much does a tiny meter show at the exact middle of the shadow?`.replace("on clean glass is held by thin threads in", "on clean glass, stands in"),
          value: M, unit: "units", pick: true,
          why: "All points of the rim are equally far from the middle of the shadow, so their waves arrive there in step. The spot is about as bright as if the disc were not there.",
          wrong: [
            [0, "It is dark almost everywhere else in the shadow. But the waves from all around the rim have equally long paths to the middle, and there they agree.", "straight-rays", "the disc keeps the light out"],
            [M / 4, "That is the rule for the edge of a straight shadow. Here the open part goes all the way around the spot.", "another-question", `${M} / 4 = ${num(M / 4)}`],
            [M / 2, "Nothing is cut in half here. The open part lies like a ring around the spot.", "energies-added", `${M} / 2 = ${num(M / 2)}`],
          ],
          hint: "How do the paths from the different points of the rim to the middle of the shadow compare?",
          solution: [
            "Cut the open part into thin rings around the disc. All points of one ring are equally far from the middle, so they give one common arrow.",
            "From ring to ring the arrow turns, and the chain runs around a circle. Very slowly it winds inward and ends at the center.",
            "The disc takes away only the first arrows. What is left begins at another point of the same circle and ends at the same center.",
            `The line from there to the center is as long as before, so the light is the same: about ${M} units.`,
          ],
          sense: "It sounds absurd, and that is what Poisson thought as well. Then Arago looked, and the bright spot was there.",
          // Add up the rings outside the disc, each as strong as its step in the way r, and let the far ones fade gently.
          proof: () => { const ring = (from: number) => { let x = 0, y = 0; for (let q = from; q < from + 60; q += 0.01) { const f = Math.exp(-((q / 25) ** 2)); x += Math.cos(2 * Math.PI * q) * f; y += Math.sin(2 * Math.PI * q) * f; } return x * x + y * y; }, off = (Math.hypot(b, a * 1e-3) - b) / 5e-7; return M * (ring(off % 1 + 0.005) / ring(0.005)); },
        });
      }
      if (kind === 1) {
        const b = r.pick([0.5, 0.8, 1, 1.5, 2, 2.5, 3, 4]), far = r.pick([0.2, 0.25, 0.3, 1 / 3, 0.5, 0.5, 0.6, 2 / 3, 0.7, 0.75, 1.25, 1.5]), a = round(Math.sqrt(2 * b * far * wave * 1e-9) * 1000, 4), q = (a * 1e-3) ** 2 / (2 * b) / (wave * 1e-9), value = 4 * sin(180 * q) ** 2;
        return sum(r, {
          question: `${capital(color)} light of ${wave} nm comes straight at a metal sheet with a round hole. Its radius is ${num(a)} mm. A meter stands ${num(b)} m behind the exact middle of the hole. How bright is it there, compared with no sheet at all? (Rings of the open part give arrows that run around a circle. With no sheet at all the chain ends at the center of this circle.)`,
          value, unit: "times",
          why: `The rim is ${part(q, "a wave", "waves")} farther away than the middle, so the chain has turned by ${num(360 * q)}°. The line across it is 2 sin ${num(180 * q)}° = ${num(2 * Math.abs(sin(180 * q)))} times the radius of the circle, and the square of that is ${num(value)}.`,
          wrong: [
            [2 * Math.abs(sin(180 * q)), "That is the height of the wave. The light goes with the square of it.", "square-forgotten", `2 sin ${num(180 * q)}° = ${num(2 * Math.abs(sin(180 * q)))}`],
            [1, "It would be the same if light only went straight on. But the waves from the outer part of the hole arrive there too, and they are out of step with those from the middle.", "straight-rays", "the straight path to the meter is open"],
            [tidy(4 * sin(360 * q) ** 2), "You used the whole turn. The triangle at the center of the circle has only half of it.", "wrong-angle", `2 sin ${num(360 * q)}°, squared`],
          ],
          hint: "How many waves farther away is the rim than the middle, a²/(2 b λ)? That is how far the chain has turned.",
          solution: [
            `The rim is farther from the meter than the middle by a²/(2b) = ${num(q * wave)} nm, and that is ${part(q, "a wave", "waves")}.`,
            `Rings that lie farther out are larger but also a bit farther away, and all give equally long arrows. So the chain runs evenly around a circle. At the rim it has turned by ${num(360 * q)}°.`,
            `The line from its start to its end is 2 s sin ${num(180 * q)}°, with s the radius of the circle. With no sheet the chain winds in to the center, and the line is s.`,
            `The wave is 2 sin ${num(180 * q)}° = ${num(2 * Math.abs(sin(180 * q)))} times as high, and the light is the square of that, ${num(value)}.`,
          ],
          sense: value > 1.05 ? "Brighter with a sheet than without one! The sheet has covered strips that would have worked against the others." : "A larger or a smaller hole could make it four times as bright as without the sheet.",
          // Add up thin rings: each counts as much as its step in the way. The radius of the circle is 1/(2π) waves.
          proof: () => { let x = 0, y = 0; const steps = 4000; for (let i = 0; i < steps; i++) { const r1 = (a * 1e-3 * i) / steps, r2 = (a * 1e-3 * (i + 1)) / steps, w1 = (Math.hypot(b, r1) - b) / (wave * 1e-9), w2 = (Math.hypot(b, r2) - b) / (wave * 1e-9), m = Math.PI * (w1 + w2); x += Math.cos(m) * (w2 - w1); y += Math.sin(m) * (w2 - w1); } return (x * x + y * y) * (2 * Math.PI) ** 2; },
        });
      }
      if (kind === 2) {
        const [lamp, wide, far] = r.pick([["A bulb", 60, [20, 30, 50, 100]], ["A candle flame", 10, [5, 8, 10, 20]], ["The lamp of a phone", 3, [2, 3, 5, 8]], ["A street lamp", 300, [30, 50, 100, 200]], ["The headlight of a bicycle", 40, [20, 40, 60, 100]], ["The Sun", 1.39e12, [1.5e11]]] as const), A = r.pick(far), b = r.pick([0.2, 0.5, 1, 1.5, 2, 3, 4]), smear = (wide * b) / A, band = Math.sqrt(wave * 1e-9 * b) * 1000, value = smear / band;
        if (value < 0.02 || (value > 0.8 && value < 1.25)) return null;
        return sum(r, {
          question: `${lamp} is ${wide > 1e6 ? "1.39 million km wide and 150 million km away" : `${wide} mm wide and stands ${A} m away`} from a straight edge. The shadow falls on a wall ${num(b)} m behind the edge. Every point of the lamp makes its own bands in a slightly different place, so they are smeared out. How many times as wide as a band, √(λ b), is this smear? Take waves of ${wave} nm.`,
          value, unit: "times",
          why: `The smear is ${num(smear)} mm and a band is ${num(band)} mm, so it is ${num(value)} times as wide. ${value > 1 ? "The bands blur into a soft edge." : value > 0.3 ? "At least the first bands can still be seen." : "The bands can be seen."}`,
          wrong: [
            [smear, "That is the smear in millimeters. Compare it with the width of a band.", "another-question", `${num(smear)} mm`],
            [1 / value, "You divided the other way around. The question is how many bands fit into the smear.", "upside-down", `${num(band)} / ${num(smear)} = ${num(1 / value)}`],
            [smear / (wave * 1e-6 * b * 1000), "You left out the root in √(λ b).", "square-forgotten", `λ b in place of √(λ b)`],
          ],
          hint: "The lamp, seen from the edge, has the same angle as its smear on the wall. Then work out √(λ b).",
          solution: [
            "Light from the left side of the lamp puts the shadow a little to the right, and the other way around. Seen from the edge, lamp and smear have the same angle.",
            `The smear is ${wide > 1e6 ? "1.39 / 150" : `${wide} mm / ${num(A * 1000)} mm`} of the ${num(b * 1000)} mm to the wall, and that is ${num(smear)} mm.`,
            `A band is √(${num(wave * 1e-9)} × ${num(b)}) m wide, or ${fine(band)} mm.`,
            `${fine(smear)} / ${fine(band)} = ${num(value)}.`,
          ],
          sense: value > 1 ? "To see the bands you need a smaller lamp, or one farther away." : "The lamp is small enough and far enough away. Look closely, and you find the bands beside the shadow.",
          proof: () => { const y = (side: number) => (-side * b) / A, h = solve((q) => Math.hypot(b, q) - b - wave * 0.5e-9, 0, 1); return (Math.abs(y(wide / 2) - y(-wide / 2)) / 1000) / h; },
        });
      }
      const M = 16 * r.int(5, 60), open = r.chance(0.5), [who, place] = r.pick([["A laser beam", "screen"], ["The light of a small faraway lamp", "wall"], ["A wide beam of radio waves", "detector"], ["The light of a bright star", "detector"]] as const), value = open ? M / 16 : (9 * M) / 16;
      return sum(r, {
        question: open
          ? `${who} gives ${num(M)} units everywhere on a ${place}. A large board with a corner cut out of it stands in the way. Only one quarter of the beam is open, the part above and to the right of the inner corner. What does a meter show at the spot right behind this corner?`
          : `${who} gives ${num(M)} units everywhere on a ${place}. A large square board is brought in, so that it covers only one quarter of the beam, the part below and to the left of its corner. What does a meter show at the spot right behind this corner?`,
        value, unit: "units", pick: true,
        why: open ? "The four quarters are alike as seen from this spot, so one of them gives a quarter of the wave. The light is the square of that, 1/16." : "The four quarters are alike as seen from this spot. Three are open, so 3/4 of the wave is left. The light is the square of that, 9/16.",
        wrong: [
          open ? [M / 4, "A quarter of the wave is left, not a quarter of the light. The square still has to come.", "energies-added", `${num(M)} / 4 = ${num(M / 4)}`] : [(3 * M) / 4, "Three quarters of the wave are left, not three quarters of the light. The square still has to come.", "energies-added", `¾ × ${num(M)} = ${num((3 * M) / 4)}`],
          open ? [0, "Every open strip sends its wave to this spot too. It is not dark at the edge of a shadow.", "straight-rays", "the shadow begins here"] : [M, "The covered quarter used to send its wave to this spot. Now that part is missing.", "straight-rays", "the straight path is still open"],
          open ? [M / 2, "That would be more than behind a straight edge, though less is open here.", "square-forgotten", `√¼ × ${num(M)} = ${num(M / 2)}`] : [M / 4, "That is the rule for a straight edge, which covers half of the beam. Here only a quarter is covered.", "another-question", `${num(M)} / 4 = ${num(M / 4)}`],
        ],
        hint: "Seen from the spot behind the corner, how do the four quarters of the beam compare?",
        solution: ["Seen from the spot right behind the corner, the four quarters of the beam are mirror images of each other. So each of them gives a quarter of the wave.", open ? "One quarter is open, so the wave is ¼ as high as before." : "Three quarters are open, so the wave is ¾ as high as before.", open ? `The light goes with the square: ¼ × ¼ = 1/16, and ${num(M)} / 16 = ${num(value)} units.` : `The light goes with the square: ¾ × ¾ = 9/16, and ${num(M)} × 9 / 16 = ${num(value)} units.`],
        sense: open ? "Behind a straight edge there is a quarter of the light, and here a quarter of that. It fits: two edges, each of them halves the wave." : "It is less than full light and more than behind a straight edge, as it should be.",
        // Two edges, one after the other: each adds up its own strips along one direction.
        proof: () => {
          const line = (from: number): [number, number] => { let x = 0, y = 0; for (let u = from; u < 8; u += 0.004) { const a = (Math.PI * u * u) / 2, fade = Math.exp((-u * u) / 14); x += Math.cos(a) * fade; y += Math.sin(a) * fade; } return [x, y]; };
          const [p, q] = line(0.002), [s, t] = line(-8 + 0.002), quarter = [p * p - q * q, 2 * p * q], all = [s * s - t * t, 2 * s * t], left = open ? quarter : [all[0] - quarter[0], all[1] - quarter[1]];
          return (M * Math.hypot(left[0], left[1]) ** 2) / Math.hypot(all[0], all[1]) ** 2;
        },
      });
    },
  },
  {
    id: "sheet", name: "A whole sheet of shaking charges",
    spot: "The sources fill a large flat sheet and all shake together. How strong is the field in front of it, when does it arrive, and what does it follow?",
    teach: [
      "Stand in front of a long white wall in the sun and step back. Each brick sends you less light, but the same part of your view now holds more bricks. The wall looks as bright as before. A large sheet of charges is like that. Farther rings are weaker charge by charge, but they hold more charges, and the two balance exactly. So its wave does not fade with the distance.",
      "Now the time. The spot nearest to you shows how it moves a moment ago, and rings farther out show older moments. Each ring gives you its acceleration, times the short time that this ring stands for. An acceleration times a short time is a change of velocity.",
      "So the sheet reads its past to you, like a list of payments: plus 3, plus 2, minus 1. Add up the whole list, and you have what is in the account now, 4. All the changes of velocity together are the velocity. That is why a sheet's field goes with the velocity of its charges, though each single charge sends only when it is accelerated.",
      "The news is late by z/c, the time for the trip from the nearest spot. In formula form: E = −(η q/2ε₀c) × the velocity at the time t − z/c.",
    ],
    see: {
      demo: { plot: "sheetpulse" },
      guess: "At time 0 all the charges of a sheet begin to move, and they keep a steady velocity for 15 ns. A single charge would send something only at the start and at the stop. What will the sheet send in between? Look at the electric field after 10 ns and after 20 ns.",
      saw: "While the charges move, the sheet sends a steady field, equally strong near and far. Its front moves out 3 m in 10 ns and 6 m in 20 ns, and when the charges stop, the field ends 4.5 m behind the front. It copies the velocity. (The other curve is the magnetic field, which comes in a later lesson.)",
    },
    plan: [
      "Is it one charge or a sheet that fills your view? One charge: acceleration, and 1/r. A sheet: velocity, and no fading.",
      "Go back in time by z/c. Light covers 0.3 m in a billionth of a second.",
      "Take the velocity the charges had at that moment.",
      "With two sheets, or with light that was there before, add the waves as arrows.",
    ],
    say: {
      ask: "Every single charge gets weaker as you step back. How can the field of a whole sheet of them stay the same?",
      points: ["Sort the charges into rings that are equally far from you", "A farther ring is weaker charge by charge", "But it has more charges, by just the same factor", "So all rings count alike, and the distance only makes the news later"],
      model: "I sort the charges into thin rings, so that all charges in one ring are equally far from me. A ring twice as far away has charges that each give half the field, but it has twice as many of them. So every ring gives the same. When I step back nothing is lost, and only the news arrives a bit later. That holds as long as the sheet still looks huge. Once I am so far away that I can see its rim, the outer rings are missing, and it begins to fade.",
    },
    step: "Adding up the past",
    before: { lesson: "electromagnetic-radiation", what: "the field of one shaking charge: it goes with the acceleration, falls as 1/r and arrives late" },
    make: (r, level): Made | null => {
      /** Adds up the rings: each gives the acceleration at its own moment. Charges rest before time 0. Times in ns, distances in m. */
      const rings = (a: (t: number) => number, t: number, z: number, dt = 0.01) => { let total = 0; for (let late = z / 0.3 + dt / 2; late < t; late += dt) total += a(t - late) * dt; return total; };
      if (level === 1) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const sheet = r.chance(0.55), z1 = r.pick([2, 3, 4, 5, 6, 8, 10]), k = r.pick([2, 3, 4, 5, 10]), E = r.pick([12, 15, 18, 20, 24, 30, 40, 60, 90, 120]), value = sheet ? E : E / k, z2 = z1 * k;
          return sum(r, {
            question: sheet
              ? `A very large flat sheet is full of charges that all shake together. ${z1} m in front of it the field swings up to ${E} mV/m. How large is it ${z2} m in front of the sheet, where it still fills your view?`
              : `A single charge shakes with very short waves. ${z1} m from it the field of its wave swings up to ${E} mV/m. How large is it ${z2} m away, in the same direction?`,
            value, unit: "mV/m", pick: true,
            why: sheet ? "A ring farther out has weaker charges but more of them, by the same factor. So nothing is lost with the distance, and only the news comes later." : `The wave of one charge falls as 1/r. ${k} times as far away it is 1/${k} as strong.`,
            wrong: sheet ? [
              [E / k, "That is the law for the wave of one charge. A sheet has more and more charges to offer as you step back.", "one-charge-law", `${E} / ${k} = ${num(E / k)}`],
              [E / (k * k), "That is how the field of a charge at rest falls. This is the wave of a whole sheet.", "one-charge-law", `${E} / ${k}² = ${num(E / (k * k))}`],
            ] : [
              [E, "That holds for a large sheet, where more charges come into view as you step back. Here there is only one.", "another-question", `${E}, as in front of a sheet`],
              [E / (k * k), "The energy falls with the square. The field of the wave falls evenly, as 1/r.", "square-forgotten", `${E} / ${k}² = ${num(E / (k * k))}`],
              [E * k, "Farther away it cannot be stronger.", "upside-down", `${E} × ${k} = ${E * k}`],
            ],
            hint: "Is it one charge, or a sheet that fills your view?",
            solution: sheet ? ["Sort the charges into rings around the nearest spot. All charges in a ring are equally far from you.", "A ring twice as far away has twice as many charges, and each of them gives half as much. So every ring counts alike.", `The distance drops out: still ${E} mV/m.`] : ["There is only one charge, so no others come into view when you step back.", "Its wave falls as 1/r.", `${E} / ${k} = ${num(E / k)} mV/m.`],
            sense: sheet ? "It begins to fade only where you can see that the sheet has an end." : "The energy falls with the square of that, because it spreads over larger and larger spheres.",
            // Rings for the sheet, each with its own number of charges and its own distance. For one charge, equal energy through both spheres.
            proof: () => {
              if (!sheet) return solve((e) => e * e * z2 * z2 - E * E * z1 * z1, 0, E * 2);
              const at = (z: number) => { let x = 0, y = 0; for (let far = z + 0.005; far < z + 60; far += 0.01) { const count = 2 * Math.PI * far * 0.01, each = Math.exp(-(((far - z) / 25) ** 2)) / far; x += count * each * Math.cos(6 * far); y += count * each * Math.sin(6 * far); } return Math.hypot(x, y); };
              return (E * at(z2)) / at(z1);
            },
          });
        }
        if (kind === 1) {
          const z = r.pick([0.6, 0.9, 1.2, 1.5, 1.8, 2.1, 2.4, 3, 3.6, 4.5, 6, 7.5, 9, 12, 15, 18, 24, 30]), begin = r.pick([0, 0, 5, 10, 20]), value = begin + z / 0.3, what = r.pick(["begin to move", "begin to shake", "are pushed for the first time"]);
          return sum(r, {
            question: `At the time ${begin} ns all the charges in a large flat sheet ${what}. You stand ${num(z)} m in front of it. At what time does the field reach you, in ns? (Light covers 0.3 m in one ns, a billionth of a second.)`,
            value, unit: "ns",
            why: `The first news comes from the nearest spot, ${num(z)} m away. It takes ${num(z)} / 0.3 = ${num(z / 0.3)} ns${begin ? `, and it set out at ${begin} ns` : ""}.`,
            wrong: [
              [begin + z * 0.3, "Divide the distance by the speed. A longer path takes more time than that.", "upside-down", `${num(z)} × 0.3 = ${num(z * 0.3)}`],
              ...(begin ? [[z / 0.3, `That is how long the news is on its way. It set out only at ${begin} ns.`, "another-question", `${num(z)} / 0.3 = ${num(z / 0.3)}`] as Wrong, [begin, "That is when the charges begin. The field needs time for its way to you.", "another-question", `at once, at ${begin} ns`] as Wrong] : [[z, "That would be a speed of 1 m in each ns. Light covers 0.3 m.", "units", `${num(z)} m, ${num(z)} ns`] as Wrong, [2 * value, "The news does not have to come back. It goes one way only.", "another-question", `2 × ${num(value)} = ${num(2 * value)}`] as Wrong]),
            ],
            hint: "The first news comes from the spot nearest to you. How long does it take?",
            solution: ["Every charge sends its news at the speed of light.", `The nearest spot is ${num(z)} m away, so its news needs ${num(z)} / 0.3 = ${num(z / 0.3)} ns.`, ...(begin ? [`It set out at ${begin} ns and arrives at ${begin} + ${num(z / 0.3)} = ${num(value)} ns.`] : ["All other spots are farther away, and their news comes later."])],
            sense: "The distance makes the field of a sheet later, but not weaker.",
            proof: () => begin + solve((t) => (rings((u) => (u < 0.05 ? 1 : 0), t, z, 0.001) > 0 ? 1 : -1), 0, 120),
          });
        }
        const list = Array.from({ length: r.pick([3, 4]) }, () => r.not(-3, 6, [0])), total = list.reduce((a, b) => a + b), k = r.pick([2, 3, 4, 5, 10]), last = list.at(-1)!, all = list.reduce((a, b) => a + Math.abs(b), 0);
        if (total < 2 || !list.some((x) => x < 0) || last === total || last === list[0]) return null;
        const told = list.map((x) => (x > 0 ? `gain ${x}` : `lose ${-x}`)), written = list.map((x, i) => (i === 0 ? num(x) : `${x < 0 ? "−" : "+"} ${Math.abs(x)}`)).join(" ");
        if (list[0] < 0) return null;
        return sum(r, {
          question: `The charges in a very large flat sheet start from rest. First they ${told.slice(0, -1).join(" mm/s, then they ")} mm/s, and at last they ${told.at(-1)} mm/s. For each mm/s of their velocity the sheet gives a field of ${k} mV/m. How large is the field in front of it when all this news has arrived, in mV/m?`,
          value: k * total, unit: "mV/m",
          why: `A sheet's field goes with the velocity, and that is the sum of all the changes: ${written} = ${total} mm/s. Times ${k} that is ${k * total} mV/m.`,
          wrong: [
            [k * all, "A loss of velocity sends a field that points the other way. It has to be taken away, not added.", "flip-forgotten", `${list.map((x) => Math.abs(x)).join(" + ")} = ${all}, times ${k}`],
            [k * Math.abs(last), "That is only the last change. A single charge would show you that. A sheet shows the sum of all the changes.", "one-charge-law", `${Math.abs(last)} × ${k} = ${k * Math.abs(last)}`],
            [total, `That is the velocity in mm/s. Each mm/s gives ${k} mV/m.`, "another-question", `${written} = ${total}`],
          ],
          hint: "The rings of the sheet bring you all the changes of velocity, from the first to the last. What do they add up to?",
          solution: ["Each ring of the sheet brings the change of velocity at its own moment, and all rings count alike.", `All the changes together are the velocity itself: ${written} = ${total} mm/s.`, `Each mm/s gives ${k} mV/m, so the field is ${total} × ${k} = ${k * total} mV/m.`],
          sense: "If the charges now went on at this velocity, the field would stay as it is, though nothing is accelerated any more.",
          proof: () => k * rings((t) => (t < list.length ? list[Math.floor(t)] : 0), list.length + 12, 3),
        });
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const [z, rho, far] = r.pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [6, 8, 10], [8, 6, 10], [8, 15, 17], [15, 8, 17], [9, 12, 15], [12, 9, 15], [12, 16, 20], [7, 24, 25], [1.5, 2, 2.5], [2, 1.5, 2.5], [2.5, 6, 6.5]] as const), value = (far - z) / 0.3;
          return sum(r, {
            question: `All the charges in a large flat sheet begin to shake at the same moment. You stand ${z} m in front of it. How much later than from the nearest spot does the first news come from the ring of charges with a radius of ${rho} m around that spot, in ns? (Light covers 0.3 m in one ns.)`,
            value, unit: "ns",
            why: `The ring is √(${z}² + ${rho}²) = ${far} m away, ${num(far - z)} m farther than the nearest spot. Light needs ${num(far - z)} / 0.3 = ${num(value)} ns for that.`,
            wrong: [
              [far / 0.3, `That is the whole time from the ring to you. The question is how much later than the news from the nearest spot, which needs ${num(z / 0.3)} ns.`, "another-question", `${far} / 0.3 = ${num(far / 0.3)}`],
              [rho / 0.3, "The news goes straight from the ring to you, and not first along the sheet to the nearest spot.", "another-question", `${rho} / 0.3 = ${num(rho / 0.3)}`],
              [far - z, "That is the extra path in meters. Divide it by the speed of light.", "another-question", `${far} − ${z} = ${num(far - z)} m`],
            ],
            hint: "How far is the ring from you? Take away the distance to the nearest spot. Then divide by the speed.",
            solution: [`The path to the ring is the long side of a right-angled triangle: √(${z}² + ${rho}²) = ${far} m.`, `The nearest spot is ${z} m away, so the ring is ${num(far - z)} m farther.`, `${num(far - z)} / 0.3 = ${num(value)} ns.`],
            sense: "So at any moment you see the sheet at many moments of its past at once, the older the farther out.",
            proof: () => { let way = 0; for (let i = 0; i < 20000; i++) { const p = (rho * (i + 0.5)) / 20000; way += (p / Math.hypot(z, p)) * (rho / 20000); } return way / 0.3; },
          });
        }
        if (kind === 1) {
          const a = r.pick([0.5, 1, 1.5, 2, 3, 4]), T = r.pick([5, 8, 10, 12, 15, 20]), late = r.pick([2, 3, 4, 5, 6, 8, 10, 15, 20]), z = round(late * 0.3, 3), t = r.int(late + 2, late + T + 12), then = t - late, v = a * Math.min(then, T), now = a * Math.min(t, T), k = r.pick([1, 2, 4, 5]), steady = then >= T;
          return sum(r, {
            question: `The charges in a very large flat sheet are at rest until the time 0. Then for ${T} ns they gain ${a} mm/s in every ns, and after that they keep their velocity. For each mm/s the sheet gives a field of ${k} mV/m. You stand ${z} m in front of it. How large is the field that you feel at the time ${t} ns, in mV/m? (Light covers 0.3 m in one ns.)`,
            value: k * v, unit: "mV/m",
            why: `What you feel now set out ${late} ns ago, at ${then} ns. By then the charges had ${steady ? `finished speeding up and moved at ${num(v)} mm/s` : `reached ${a} × ${then} = ${num(v)} mm/s`}.`,
            wrong: [
              ...(now === v ? [] : [[k * now, `That is how fast they move at ${t} ns. The news of it is still on its way to you.`, "another-question", `at ${t} ns: ${num(now)} mm/s, times ${k}`] as Wrong]),
              [k * a, "You took the acceleration. That is the law for one charge. A sheet's field goes with the velocity.", "one-charge-law", `${a} × ${k} = ${num(k * a)}`],
              [z > 1.1 ? (k * v) / z : NaN, "You let the field fade with the distance. The wave of a large sheet does not get weaker.", "one-charge-law", `${num(k * v)} / ${z} = ${num((k * v) / z)}`],
              [v, `That is the velocity in mm/s. Each mm/s gives ${k} mV/m.`, "another-question", `${num(v)} mm/s`],
            ],
            hint: "How old is the news when it reaches you? How fast did the charges move at that moment?",
            solution: [`The news needs ${z} / 0.3 = ${late} ns to reach you. So at ${t} ns you feel what the charges did at ${t} − ${late} = ${then} ns.`, steady ? `By then they had gained ${a} mm/s in each of ${T} ns, and kept what they had: ${num(v)} mm/s.` : `By then they had gained ${a} mm/s in each of ${then} ns: ${num(v)} mm/s.`, `The field goes with the velocity: ${num(v)} × ${k} = ${num(k * v)} mV/m.`],
            sense: steady ? "The charges are not accelerated any more, and still the field is there. A single charge would have stopped sending." : "Close to the sheet the field would already be stronger. Yours is older news.",
            proof: () => k * rings((u) => (u < T ? a : 0), t, z),
          });
        }
        const [K, eta, v] = r.pick([[0.8, 1e16, 500], [1.6, 1e16, 1000], [0.32, 2e15, 1000], [3.2, 2e16, 1000], [0.48, 3e15, 1000], [0.64, 4e15, 1000], [2.4, 3e16, 500], [0.16, 1e15, 1000], [4.8, 1e16, 3000], [0.8, 5e15, 1000], [1.6, 5e15, 2000], [9.6, 2e16, 3000], [6.4, 4e16, 1000], [0.096, 2e14, 3000], [0.24, 5e14, 3000], [1.28, 4e15, 2000]] as const), value = K / 0.0053;
        const direct = r.chance(0.5), z = r.pick([1, 2, 3, 5, 10]);
        return sum(r, {
          question: direct
            ? `${num(eta)} electrons on each square meter of a very large sheet, each with a charge of 1.6 × 10⁻¹⁹ C, shake together. Their greatest velocity is ${num(v)} m/s. How large does the field ${z} m in front of the sheet get, in V/m? (ε₀ c = 0.00265 in these units.)`
            : `In a very large sheet the charges shake together. The number on each square meter, times their charge, times their greatest velocity is η q v = ${num(K)} in units of ampere per meter. How large does the field ${z} m in front of the sheet get, in V/m? (ε₀ c = 0.00265 in these units.)`,
          value, unit: "V/m",
          why: `E = η q v / (2 ε₀ c) = ${num(K)} / (2 × 0.00265) = ${num(value)} V/m, at any distance.`,
          wrong: [
            [2 * value, "You left out the 2 below the line. The sheet sends to both sides, and only half of it comes your way.", "one-way-only", `${num(K)} / 0.00265 = ${num(2 * value)}`],
            ...(z > 1 ? [[value / z, "The wave of a large sheet does not get weaker with the distance.", "one-charge-law", `${num(value)} / ${z} = ${num(value / z)}`] as Wrong] : []),
            [K * 0.0053, "Those numbers belong below the line.", "upside-down", `${num(K)} × 2 × 0.00265 = ${num(K * 0.0053)}`],
          ],
          hint: "E = η q v / (2 ε₀ c). Is the distance needed?",
          solution: [...(direct ? [`First the charges and their velocity: ${num(eta)} × 1.6 × 10⁻¹⁹ × ${num(v)} = ${num(K)}.`] : ["The law of the sheet is E = η q v / (2 ε₀ c), with the velocity of the charges."]), `Below the line stands 2 × 0.00265 = 0.0053.`, `E = ${num(K)} / 0.0053 = ${num(value)} V/m.`, `The ${z} m only ${z === 1 ? "makes" : "make"} the field arrive later.`],
          sense: "Bright sunlight has a field of some 600 V/m, so this is a wave of an ordinary size.",
          // Ring by ring: charges on the ring times the field of one, 1/(4π ε₀ c² r), for one unit of time each.
          proof: () => { const c = 2.998e8, e0 = 0.00265 / c, dt = 1e-10, a = v / 1e-7; let e = 0; for (let i = 0; i < 1000; i++) { const far = z + (i + 0.5) * c * dt; e += (eta * 1.6e-19 * 2 * Math.PI * far * c * dt * a) / (4 * Math.PI * e0 * c * c * far); } return e; },
        });
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const wave = r.pick([0.6, 1.2, 1.5, 2, 3, 4, 6]), share = r.pick([0.25, 0.25, 1 / 3, 1 / 6, 0.5, 0.75, 2 / 3, 1]), gap = wave * share, set = r.pick([0, 0, 60, 90, -60, -90, 120]), late = 360 * share + set, E = r.pick([10, 20, 25, 40, 50]), z = r.pick([2, 5, 10, 20]), value = 2 * E * Math.abs(Math.cos((late / 2) * D));
        if (value < 0.1 * E || !isWhole(gap * 100) || late < 0) return null;
        return sum(r, {
          question: `Two very large flat sheets of shaking charges stand one behind the other, ${num(gap)} m apart. Each one alone gives a wave ${num(wave)} m long, with a field of ${E} mV/m. ${set === 0 ? "They shake in step." : `The one in the back shakes ${Math.abs(set)}° ${set > 0 ? "later" : "earlier"} than the one in front.`} You stand ${z} m in front of the front one. How large is the field of both together, in mV/m?`,
          value, unit: "mV/m",
          why: `Both waves are ${E} mV/m high, whatever the distance. The one from the back is ${num(late)}° late, and two equal arrows with this angle between them make ${num(value)} mV/m.`,
          wrong: [
            [2 * E, `That needs both waves in step. The one from the back is ${num(late)}° late.`, "energies-added", `${E} + ${E} = ${2 * E}`],
            [E + (E * z) / (z + gap), "You let the wave of the farther sheet fade. A large sheet's wave does not fade. It is only later.", "one-charge-law", `${E} + ${E} × ${z} / ${num(z + gap)} = ${num(E + (E * z) / (z + gap))}`],
            ...(set === 0 ? [] : [[tidy(2 * E * Math.abs(Math.cos(180 * share * D))), `You counted only the longer path. The sheet in the back also shakes ${Math.abs(set)}° ${set > 0 ? "later" : "earlier"}.`, "another-question", `${num(360 * share)}° in place of ${num(late)}°`] as Wrong]),
            [tidy(Math.abs(2 * E * Math.cos(late * D))), "The sum of two equal arrows points halfway between them, so half of the angle goes into the cosine.", "wrong-angle", `2 × ${E} × cos ${num(late)}°, without its sign`],
          ],
          hint: "The wave of a sheet does not fade. So you only need to know by which angle the wave from the back is late.",
          solution: [
            `The wave of a large sheet does not get weaker, so both arrive with ${E} mV/m.`,
            `The one from the back has ${num(gap)} m farther to go. That is ${part(share, "a wavelength", "wavelengths")}, or ${num(360 * share)}°.${set === 0 ? "" : ` It also sets out ${Math.abs(set)}° ${set > 0 ? "later" : "earlier"}, and that makes ${num(late)}°.`}`,
            `Two equal arrows with ${num(late)}° between them make 2 × ${E} × cos ${num(late / 2)}°.`,
            `Without its sign, that is ${num(value)} mV/m.`,
          ],
          sense: value > 1.95 * E ? "In step they double the field, and that is four times the energy." : value < 1.05 * E ? "They work against each other on your side. Seen from the back it can be quite different." : "It lies between nothing and twice one sheet.",
          proof: () => { let most = 0; for (let t = 0; t < 360; t += 0.25) most = Math.max(most, E * Math.cos((t - (360 * z) / wave) * D) + E * Math.cos((t - set - (360 * (z + gap)) / wave) * D)); return most; },
        });
      }
      if (kind === 1) {
        const E = r.pick([100, 200, 300, 400, 500, 600]), share = r.pick([0.03, 0.04, 0.05, 0.06, 0.08, 0.1, 0.12, 0.15, 0.2]), e = E * share, value = Math.atan(share) / D, film = r.pick(["a sheet of glass much thinner than a wave", "a very thin layer of a clear plastic", "a very thin film of clear crystal", "a very thin layer of water"]);
        return sum(r, {
          question: `Light with a field of ${E} V/m goes straight through ${film}. It shakes the charges there, all in step along the sheet, and they send a flat wave of their own, ${num(e)} V/m high and a quarter of a cycle later than the light. By how many degrees is the sum of the two behind the light itself?`,
          value, unit: "°",
          why: `The small arrow stands square on the large one. The sum leans back by the angle whose tangent is ${num(e)} / ${E} = ${share}, and that is ${num(value)}°.`,
          wrong: [
            [90, "That is how late the wave of the charges is. The sum lies close to the much larger wave of the light.", "another-question", "a quarter of a cycle"],
            [90 * share, `The angle does not grow evenly up to 90°. Draw the triangle: ${num(e)} across and ${E} along.`, "square-forgotten", `${share} × 90° = ${num(90 * share)}°`],
            [share, "That is the angle in radians, nearly. In degrees it is 57.3 times as much.", "units", `${num(e)} / ${E} = ${share}`],
          ],
          hint: "Draw the light as a long arrow and the wave of the charges as a short one, turned back by 90°. Lay them tip to tail.",
          solution: [
            "Behind the sheet both waves travel together, the light itself and the flat wave of the charges. Neither fades with the distance.",
            `As arrows, one is ${E} long. The other is ${num(e)} long and stands at a right angle to it, turned back by a quarter turn.`,
            `Tip to tail they make a right-angled triangle. The sum leans back by the angle with the tangent ${num(e)} / ${E} = ${share}.`,
            `That is ${num(value)}°.`,
          ],
          sense: "The sum is late, though each of the two waves goes at the full speed of light. That is how glass seems to slow light, and the next lesson builds on it.",
          proof: () => { let most = 0, place = 0; for (let t = -5; t < 30; t += 0.005) { const f = E * Math.cos(t * D) + e * Math.cos((t - 90) * D); if (f > most) { most = f; place = t; } } return place; },
        });
      }
      const k = r.pick([2, 3, 4, 5]), j = r.pick([1, 1, 2, 3]), sheet = r.chance(0.65), value = sheet ? j * k : j * k * k;
      return sum(r, {
        question: `${sheet ? "The charges in a very large flat sheet" : "A single charge"} ${sheet ? "swing" : "swings"} back and forth. Now ${sheet ? "they swing" : "it swings"} ${twice(k)} as often in each second${j === 1 ? ", and just as far as before" : `, and also ${twice(j)} as far`}. How many times as large does the field of ${sheet ? "their" : "its"} wave get at the place where you stand?`,
        value, unit: "times",
        why: sheet ? `The field of a sheet goes with the velocity. ${j === 1 ? "" : `${twice(j)} as far and `}${twice(k)} as often makes the greatest velocity ${twice(j * k)} as large.` : `The wave of one charge goes with its acceleration, and that grows with the square of the frequency: ${j === 1 ? "" : `${j} × `}${k} × ${k} = ${value}.`,
        wrong: sheet ? [
          [j * k * k, "That is right for one charge, whose wave goes with the acceleration. The field of a sheet goes with the velocity.", "one-charge-law", `${j === 1 ? "" : `${j} × `}${k} × ${k} = ${j * k * k}`],
          [(j * k) ** 2, "That is how much the energy grows. The question asks for the field.", "another-question", `${j * k}² = ${(j * k) ** 2}`],
          [j === 1 ? 1 : j, "How often they swing counts as well. The same distance in a shorter time needs a higher velocity.", "another-question", j === 1 ? "just as far, so just as strong" : `${twice(j)} as far, ${twice(j)} as strong`],
        ] : [
          [j * k, "That is how the velocity grows, and it would be right for a sheet. A single charge sends according to its acceleration.", "another-question", j === 1 ? `${twice(k)} as often, ${twice(k)} as strong` : `${j} × ${k} = ${j * k}`],
          [(j * k * k) ** 2, "That is how much the energy grows. The question asks for the field.", "another-question", `${j * k * k}² = ${(j * k * k) ** 2}`],
          [2 * j * k, `The square of ${k} is ${k} × ${k}, not 2 × ${k}.`, "square-forgotten", `${j === 1 ? "" : `${j} × `}2 × ${k} = ${2 * j * k}`],
        ],
        hint: "Does the field go with the velocity here or with the acceleration? How does that grow with the frequency?",
        solution: sheet ? [
          "One charge sends according to its acceleration. But all the rings of a sheet add up to the velocity.",
          `The greatest velocity of a swing is ω times how far it goes. The frequency is ${twice(k)} as large${j === 1 ? " and they swing just as far" : ` and they swing ${twice(j)} as far`}.`,
          `So the velocity, and with it the field, grows ${j === 1 ? "" : `${j} × ${k} = `}${num(j * k)} times.`,
        ] : [
          "There is only one charge, so its wave goes with the acceleration.",
          `The greatest acceleration of a swing is ω² times how far it goes. ${capital(twice(k))} the frequency makes ${k * k} times the acceleration.`,
          `${j === 1 ? "It swings just as far as before" : `It also swings ${twice(j)} as far`}, so the field grows ${j === 1 ? "" : `${j} × ${k * k} = `}${value} times.`,
        ],
        sense: sheet ? "For a single charge the square of the frequency would count. Adding up the rings has taken one of the two factors away." : "A whole sheet of such charges would do less: there only the velocity counts.",
        proof: () => {
          const top = (w: number, x: number) => {
            const place = (t: number) => (t <= 0 ? 0 : x * (1 - Math.exp(-((t / 12) ** 2))) * Math.sin(w * t)), push = (t: number) => (place(t + 0.01) - 2 * place(t) + place(t - 0.01)) / 1e-4;
            let most = 0;
            if (!sheet) { for (let t = 45; t < 55; t += 0.02) most = Math.max(most, Math.abs(push(t))); return most; }
            // All the rings, from the news of long ago to that of the nearest spot, kept as a running sum.
            let run = 0;
            for (let t = 0; t < 55; t += 0.02) { run += push(t + 0.01) * 0.02; if (t > 45) most = Math.max(most, Math.abs(run)); }
            return most;
          };
          return top(k * 0.9, j) / top(0.9, 1);
        },
      });
    },
  },
];

export const coach: LessonCoach = {
  lesson: "diffraction", mistakes, ideas,
  questions: {
    // Four equal sources stand in a row, each wave 60° behind the one before.
    "18hwsmd": {
      idea: "arrow-chain", level: 2,
      typed: [
        { value: 1.73, why: "That is the height of the wave. The brightness goes with the square of it.", mistake: "square-forgotten", work: ["0.866 / 0.5 = 1.73"] },
        { value: 4, why: "You added the light of four sources. The waves add first, and here they partly cancel.", mistake: "energies-added", work: ["4 × 1 = 4"] },
        { value: 16, why: "That is the brightness straight ahead, where all four waves are in step. Here each one is 60° late.", mistake: "another-question", work: ["4² = 16"] },
        { value: 1, why: "You used the whole angles, 240° and 60°. In the triangle at the center of the circle there is only half of each.", mistake: "wrong-angle", work: ["sin² 240° / sin² 60° = 0.75 / 0.75 = 1"] },
      ],
      solution: ["The four arrows curl, each turned by 60° from the last. In all that is 4 × 60° = 240°.", "The formula needs half of each angle: 120° for the whole chain and 30° for a single arrow.", "The sines are already squared: sin² 120° = 0.75 and sin² 30° = 0.25.", "0.75 / 0.25 = 3. So it is 3 times as bright as one source."],
      sense: "It is less than the 16 straight ahead, as it must be. With six such arrows the ring would close, and it would be dark.",
    },
    // A grating has lines 2,000 nm apart.
    bviblg: {
      idea: "grating", level: 1,
      typed: [
        { value: 4, why: "No sine is larger than 1. The spacing belongs below the line.", mistake: "upside-down", work: ["2,000 / 500 = 4"] },
        { value: 14.5, why: "That is the angle in degrees. The question asks for its sine.", mistake: "another-question", work: ["sin θ = 0.25, so θ = 14.5°"] },
        { value: 0.125, why: "There neighbors are only half a wave apart, and they cancel. In a bright beam it is a whole one.", mistake: "two-source-rule", work: ["250 / 2,000 = 0.125"] },
        { value: 0.5, why: "That is the second beam, where neighbors differ by two waves.", mistake: "wrong-order", work: ["2 × 500 / 2,000 = 0.5"] },
      ],
      solution: ["In a bright beam all the lines are in step, so neighbors differ by a whole number of wavelengths. In the first beam it is one.", "The small triangle gives the extra path from line to line: d sin θ. So d sin θ = λ.", "sin θ = 500 / 2,000 = 0.25, an angle of about 14.5°."],
      sense: "The lines are four waves apart. So a quarter of the spacing is enough for one wave of difference.",
    },
    // Why does the back of a CD show rainbow colors?
    "1s0k9u1": {
      idea: "grating", level: 1, options: [{ mistake: "paint-or-prism", work: ["Something that shows colors is colored."] }, null, { mistake: "paint-or-prism", work: ["A prism makes a rainbow, so this must be one."] }],
      solution: ["On a CD there is a long spiral of fine tracks, 1,600 nm apart. Each stretch of track throws light back.", "In most directions these waves cancel. They agree only where neighbors differ by a whole wavelength: d sin θ = m λ.", "Red waves are longer than blue ones, so each color has its own bright direction. You see them side by side."],
      sense: "Tilt the CD, and the colors run across it. Paint would stay where it is.",
    },
    // Light of wavelength 600 nm falls straight on a grating with lines only 300 nm apart.
    "1dcdne6": {
      idea: "grating", level: 2, options: [null, { mistake: "upside-down", work: ["sin θ = 300 / 600 = 0.5, so θ = 30°"] }, { mistake: "upside-down", work: ["finer lines, more beams"] }],
      solution: ["For the first side beam neighbors must differ by one whole wavelength, 600 nm.", "But the lines are only 300 nm apart, and the extra path can never be longer than the distance between them.", "In the formula: sin θ = 600 / 300 = 2, and there is no such angle. Only the light straight on is left."],
      sense: "That is why a mirror is a mirror. Its atoms sit so close together that no side beam is possible.",
    },
    // A grating has 5,000 lines lit, second order, near 500 nm.
    "6izwmi": {
      idea: "telling-apart", level: 2,
      typed: [
        { value: 0.1, why: "That is right for the first order. In the second the light is compared over twice as many waves.", mistake: "wrong-order", work: ["500 / 5,000 = 0.1 nm"] },
        { value: 0.2, why: "A higher order tells colors apart better, so the 2 belongs below the line.", mistake: "upside-down", work: ["2 × 500 / 5,000 = 0.2"] },
        { value: 20, why: "More lines must make the smallest difference smaller. The wavelength belongs above the line.", mistake: "upside-down", work: ["10,000 / 500 = 20"] },
        { value: 0.025, why: "From the peak to the first darkness the extra path grows by a whole wave, not by half of one.", mistake: "two-source-rule", work: ["500 / (2 × 10,000) = 0.025"] },
      ],
      solution: ["In the second order each line is 2 waves behind the one before. Over 5,000 lines that makes 10,000 waves.", "Another color can be told apart if it fits one wave more into the same path. That is one part in 10,000.", "Δλ = 500 / 10,000 = 0.05 nm."],
      sense: "The two yellows of sodium are 0.6 nm apart. This grating could tell colors apart that are twelve times closer.",
    },
    // Two flutes, 440 Hz and 440.5 Hz.
    amh395: {
      idea: "telling-apart", level: 1,
      typed: [
        { value: 0.5, why: "That is the difference in frequency. A smaller difference must need more time, not less.", mistake: "upside-down", work: ["440.5 − 440 = 0.5"] },
        { value: 1, why: "By then one flute is only half a cycle ahead. The rule asks for a whole one.", mistake: "two-source-rule", work: ["½ / 0.5 = 1 s"] },
        { value: 0.00227, why: "That is how long a single cycle lasts. In so short a time the two have hardly begun to part.", mistake: "another-question", work: ["1 / 440 = 0.00227 s"] },
      ],
      solution: ["The frequencies differ by 0.5 Hz. So the quicker flute gains half a cycle in each second.", "To be a whole cycle ahead it needs 1 / 0.5 = 2 seconds.", "Then the two have been in step, out of step and in step again, and you know that they differ."],
      sense: "In 2 seconds one flute makes 880 cycles and the other 881.",
    },
    // A radio telescope is 100 m wide, waves 0.21 m long.
    t5hm56: {
      idea: "opening", level: 2,
      typed: [
        { value: 0.0021, why: "That is the angle in radians. Multiply by 57.3 to get degrees.", mistake: "units", work: ["0.21 / 100 = 0.0021"] },
        { value: 27300, why: "A wider dish must have a thinner beam. So the width belongs below the line.", mistake: "upside-down", work: ["100 / 0.21 = 476", "476 × 57.3 = 27,300"] },
        { value: 0.24, why: "That is the whole beam, from dark edge to dark edge. The question starts in the middle.", mistake: "another-question", work: ["2 × 0.12 = 0.24"] },
        { value: 0.06, why: "When the two rims differ by half a wave, the beam is weaker but not dark. It takes a whole wave.", mistake: "two-source-rule", work: ["0.21 / 200 × 57.3 = 0.06"] },
      ],
      solution: ["A dish that listens has the same beam as if it were sending.", "The beam ends where the paths to the two rims differ by one wavelength: L sin θ = λ.", "sin θ = 0.21 / 100 = 0.0021. For so small an angle that is the angle itself, in radians.", "0.0021 × 57.3 = 0.12 degrees."],
      sense: "The full Moon is half a degree wide. Your eye, with its tiny pupil, sees finer than this giant dish, because light waves are some 400,000 times shorter.",
    },
    // Can a perfect ordinary microscope show separate atoms?
    w1hwna: {
      idea: "opening", level: 2, options: [{ mistake: "magnify-it", work: ["Everything becomes visible, if only it is made large enough."] }, { mistake: "magnify-it", work: ["More light, more detail."] }, null],
      solution: ["At the lens light spreads a little, and so every point of the metal becomes a small blur.", "In the best case this blur is about half a wavelength wide. For visible light that is some 250 nm.", "Atoms are about 0.3 nm apart, almost a thousand times less. So hundreds of atoms in a row lie within one blur, and nothing can take them apart afterwards."],
      sense: "It is like trying to feel the letters of a book with a fingertip more than a meter wide.",
    },
    // A camera lens has a thin coat with index 1.38.
    dyl4st: {
      idea: "film", level: 2,
      typed: [
        { value: 138, why: "In the coat the waves are 1.38 times shorter than 552 nm. So less thickness is enough.", mistake: "wave-in-film", work: ["2 t = 276, so t = 138 nm"] },
        { value: 200, why: "Either the light was taken only one way through the coat, or the detour was made a whole wave. It is there and back, and half a wave.", mistake: "one-way-only", work: ["1.38 × t = 276, so t = 200 nm"] },
        { value: 276, why: "That is the detour, half a wave. The thickness is smaller, because 2 n t is equal to it.", mistake: "another-question", work: ["552 / 2 = 276"] },
      ],
      solution: ["Light comes back from the front of the coat and from the glass behind it. Each time it bounces off something slower, so both waves are turned over. The flips do not matter.", "To cancel, the second wave must be half a wave late: 2 n t = 552 / 2 = 276 nm.", "2 × 1.38 = 2.76, so t = 276 / 2.76 = 100 nm."],
      sense: "In the coat green light is 552 / 1.38 = 400 nm long. A quarter of that is 100 nm, and there and back it makes half a wave.",
    },
    // X-rays 0.154 nm long fall on a crystal of table salt.
    "1pml2dj": {
      idea: "crystal", level: 1,
      typed: [
        { value: 0.564, why: "The wave goes down to the lower layer and up again. The detour is d sin θ twice.", mistake: "one-way-only", work: ["0.154 / 0.273 = 0.564"] },
        { value: 0.021, why: "The sine and the 2 both belong below the line.", mistake: "upside-down", work: ["0.154 × 0.273 / 2 = 0.021"] },
        { value: 0.08, why: "You used the cosine. The angle is measured from the layers, so the sine is needed.", mistake: "wrong-angle", work: ["cos θ = 0.962", "0.154 / (2 × 0.962) = 0.08"] },
      ],
      solution: ["The second ray goes one layer deeper. That is d sin θ farther on the way down, and as much on the way up.", "In the first strong spot this detour is one wavelength: 2 d sin θ = λ.", "d = λ / (2 sin θ) = 0.154 / (2 × 0.273) = 0.154 / 0.546 = 0.282 nm."],
      sense: "Atoms are a few tenths of a nanometer apart, so the size is right.",
    },
    // A board covers exactly half of the beam.
    "1ut62ta": {
      idea: "shadow-edge", level: 1, options: [{ mistake: "energies-added", work: ["half of the beam, half of the light"] }, null, { mistake: "straight-rays", work: ["Behind the edge the shadow begins."] }],
      solution: ["Every open strip of the beam sends its wave to the spot, and all these waves add up.", "Seen from the spot right behind the edge, the covered half and the open half are mirror images. So each of them gave half of the wave.", "Now one half is gone, and the wave is half as high.", "Brightness goes with the square: ½ × ½ = ¼."],
      sense: "The light that is missing here is found beside the edge, where the first bright band is brighter than full light.",
    },
    // Poisson's objection to Fresnel.
    yzev0g: {
      idea: "shadow-edge", level: 2, options: [{ mistake: "straight-rays", work: ["Behind a disc there can be no light."] }, null, { mistake: "straight-rays", work: ["Light in the shadow must have gone straight through."] }],
      solution: ["If light is a wave, every point beside the disc sends waves into the shadow.", "All points on the rim are equally far from the middle of the shadow. So the waves from all around arrive there in step.", "In the middle there must be a bright spot. Poisson thought that this was absurd.", "Arago made the experiment, and the spot was there."],
      sense: "You can see it yourself with a small steel ball glued to clean glass, in the light of a laser that a little lens has spread out.",
    },
    // Twice as far from a very large sheet of shaking charges.
    "7z706k": {
      idea: "sheet", level: 1, options: [{ mistake: "one-charge-law", work: ["twice as far, ¼ as strong"] }, { mistake: "one-charge-law", work: ["twice as far, ½ as strong"] }, null],
      solution: ["Sort the charges into rings around the spot nearest to you. All charges in one ring are equally far from you.", "A ring that is twice as far away holds twice as many charges, and the field of each is half as strong. So all rings count alike.", "The distance drops out of the sum. It only says how late the news arrives, by z/c."],
      sense: "A long bright wall is like that. Step back, and just as much light falls on your face, until you can see where the wall ends.",
    },
  },
};
