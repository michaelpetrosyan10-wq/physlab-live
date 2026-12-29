import { fromCases, slope, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { capital, many, num, PEOPLE, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "even-growth", habit: "scaling", name: "Let it grow evenly",
    thinking: "Twice as much of one thing, twice as much of the other. It is true for so many things, for prices and for steady trips, that you used it here without asking. For small angles it even works.",
    why: [
      "Follow it to a steep case. If water divided the angle by 1.33, light at 80° would go on at 60°. Measured, it goes on at 48°. What water divides is the sine, and the sine of 80° is hardly larger than that of 70°.",
      "The time lost beside the best path does not grow evenly either. The dog loses a hundredth of a second when it goes in 1 m from the best place. At 10 m it is not ten hundredths but nearly a hundred. Ten times the mistake, a hundred times the loss.",
    ],
    fix: "Ask what the rule is about. For bending it is the sine, so go from the angle to the sine and back. Beside a flat place it is the square of the distance.",
    always: "Double one thing and check: does the other really double?",
  },
  {
    id: "wrong-way-around", habit: "direction", name: "Turned it the wrong way around",
    thinking: "You had the right pieces: two sides, two angles or two distances, one above and one below. Then they changed places, or a step went backward: multiplied in place of divided, taken away in place of added. It happens easily, because a rule with two sides looks just the same when it is held the other way around.",
    why: [
      "Ask the dog. It is slow in the water, so it takes a short, steep way through it and makes up for that on the sand. Light does the same. On its slow side it goes steeply, so the angle there is the smaller one. If your numbers say otherwise, the dog would be swimming the long way.",
      "An extreme case shows it too. In a material that is a hundred times slower, light would dive almost straight through, at an angle near zero. Dividing by 100 gives that. Multiplying cannot.",
    ],
    fix: "Before you calculate, say in words which side is slower, or which distance is longer, and what that must do to the answer.",
    always: "Slower side, steeper path, smaller angle. Say it before you calculate.",
  },
  {
    id: "dense-is-fast", habit: "everyday", name: "Let light run faster in glass",
    thinking: "Sound runs more than four times as fast in water as in air, and faster still in steel. And light bends toward the glass, as if the glass pulled it in. So it seems that a dense material should speed light up.",
    why: [
      "Nothing beats light in empty space, 300,000 km/s. If you find more than that for light in glass, or less time for glass than for the same stretch of air, the rule has been turned over.",
      "The straw in a glass of water tells you the same. In water the light takes the steeper way, close to straight up. Someone in a hurry takes the short way through the part where the going is slow. So water is the slow part for light.",
    ],
    fix: "Read n as a count: what takes one second in empty space takes n seconds in the material. Speeds are divided by n, times are multiplied by it.",
    always: "n counts how many times slower. Nothing beats 300,000 km/s.",
  },
  {
    id: "shortest-is-quickest", habit: "names", name: "Took the shortest for the quickest",
    thinking: "On one kind of ground the shortest way is also the quickest, and a straight line is the shortest of all. So the two words come to mean the same thing.",
    why: [
      "Think of a trip by car. The short way goes through three villages, and the highway is 10 km longer. You take the highway and are there first.",
      "The dog on the beach can count it out. The straight line to the ball takes 48.6 seconds. Going in 43 m farther along makes the way longer, and it takes only 36.8. As soon as there are two speeds, meters no longer tell you the time.",
    ],
    fix: "Cut the way into stretches with one speed each. Work out the time for each stretch, and add the times.",
    always: "Count seconds, not meters. Each stretch has its own speed.",
  },
  {
    id: "picture-on-glass", habit: "picture", name: "Saw the picture on the glass",
    thinking: "A mirror hangs on the wall like a painting. A painting that shows you in full size has to be as tall as you are, and it is as far away as the wall. So the same should be true of a mirror.",
    why: [
      "After a hot shower, stand in front of the foggy mirror, close one eye, and trace the outline of your head on the glass with a finger. Then measure it. It is only half as tall as your head.",
      "The glass is no painting. It is a window, and you look through it at someone who stands as far behind it as you stand in front. A camera knows this. To take a sharp picture of you in a mirror 1 m away, it has to be set to 2 m.",
    ],
    fix: "Draw the image behind the glass, just as far back as the thing is in front. Then draw straight lines from your eye to it, and see where they cross the glass.",
    always: "The image is behind the glass, as far back as the thing is in front.",
  },
  {
    id: "step-back", habit: "everyday", name: "Thought that distance changes it",
    thinking: "Through a real window it matters a lot how close you stand, and far things look small. So it seems that the right size of a mirror must depend on where you stand in front of it.",
    why: [
      "Try it. Look for the lowest point of yourself that you can still see in the bathroom mirror, perhaps a button on your shirt. Now step back two paces. It is still the same button.",
      "When you step back, your image steps back as well. So the glass is always just halfway between your eyes and the image, near or far. And halfway to something you need a window half as tall.",
    ],
    fix: "Compare two distances: from you to the glass, and from you to the image. For your own image the first is always half of the second.",
    always: "The mirror is always halfway to your own image.",
  },
  {
    id: "eye-trusts", habit: "viewpoint", name: "Trusted that things are where they look",
    thinking: "Your eyes are right nearly all the time. A cup stands where you see it, and you can reach out and take it. So why should it be different here?",
    why: [
      "Put a coin into a bowl and step back until the rim just hides it. Let someone pour in water, slowly. The coin comes into view, though neither you nor the coin has moved.",
      "Its light turned at the surface, and your eye cannot know that. All it gets is the direction in which the light comes in at the very end. It puts the coin straight out along that last stretch.",
    ],
    fix: "Draw the way of the light from the thing to the eye, with its bends. Then draw the last stretch straight back. There the thing seems to be.",
    always: "The eye goes straight back along the last stretch of the light.",
  },
  {
    id: "heat-is-seen", habit: "cause", name: "Thought the air itself shows",
    thinking: "Over a hot road or a fire the air dances, so it looks as if you could see the heat rise. And where something shines and looks wet, there should be water, or at least vapor.",
    why: [
      "Hold a burning candle in front of a plain white wall. Above the flame you see nothing at all, though the air there is very hot. Now hold it in front of a page of print. The letters wobble. What you see is the light of the letters, bent now this way and now that.",
      "The wet patch on the road moves on as you come closer, and it shows you the blue of the sky, or a car upside down. Hot air and water vapor are clear. They have no light of their own to show.",
    ],
    fix: "Ask whose light arrives at your eye, and what bent it on the way.",
    always: "Ask whose light it is. Clear air only bends it.",
  },
  {
    id: "only-the-least", habit: "limits", name: "Let only the quickest path count",
    thinking: "The rule is called least time. So it seems that only the very lowest value counts, and that light may use one path only, the quickest of all. Any other path would be against the rule, unless it takes exactly as long.",
    why: [
      "Stand at a calm lake in the evening and look at a lamp on the far shore. You see the lamp, and you see it again in the water. The way over the water is longer, and the light takes it all the same.",
      "What the two ways share is this: shift either one a little, and its time hardly changes. A place where the time is flat can be the lowest point of all, or only lower than its neighbors, or even higher than they are.",
    ],
    fix: "Do not compare a path with all the others. Compare it with its close neighbors, and ask whether they take almost the same time.",
    always: "Not the least of all, but flat among its neighbors.",
  },
  {
    id: "surface-adds", habit: "cause", name: "Thought the surface makes it stronger",
    thinking: "It arrives surprisingly strong. So something on the way must have made it stronger, as a loudspeaker does with a voice.",
    why: [
      "Hold a magnifying glass in the sun over a light stone, only for a moment, for the spot gets hot. In the middle it is dazzling. But look around it: the lens throws a shadow there. The light in the spot is just the light that is missing there.",
      "A ceiling, a mirror and a lens have no battery. They can only send on what reaches them. If one place gets more, another place gets less.",
    ],
    fix: "Ask where the light or sound would have gone without this surface. Then see how many ways now lead to one place.",
    always: "It is gathered, not made. Look for the place where it is missing.",
  },
  {
    id: "all-alike", habit: "adding", name: "Let every path count alike",
    thinking: "Every point of a mirror does get light from the lamp, and it does pass some of it on. More ways open, more light. So it seems that all these ways should count the same.",
    why: [
      "Look at a small lamp in a mirror with one eye closed, and let a friend slide a coin over the glass. At nearly every place the coin changes nothing. At one single place it makes the lamp disappear.",
      "Think of two people who push a swing. If one pushes forward while the other pushes back, nothing happens, however strong they are. Waves that arrive out of step cancel in the same way. Only where neighbors arrive together does something build up.",
    ],
    fix: "Ask how much later the wave of the neighboring path arrives. In step they add up. Half a wave late, they cancel.",
    always: "Ask whether the neighbors arrive in step. Only then do they count.",
  },
  {
    id: "narrow-is-sharp", habit: "everyday", name: "A smaller hole, a finer ray",
    thinking: "Sunlight through a door makes a wide patch, through a window a smaller one, and through a gap in the curtain a thin line. So an even finer hole should make the finest ray of all.",
    why: [
      "Look at a distant street lamp at night through the gap between two pencils, held close to one eye. Press them together slowly. When the gap gets very fine, the lamp does not get thinner. Its light smears out to both sides.",
      "A sharp ray needs its neighbors, for they cancel the light in all the other directions. When the gap is hardly wider than a wave, those neighbors are gone, and nothing cancels any more.",
    ],
    fix: "Compare the opening with the wavelength. Many waves wide, and it cuts out a ray. About one wave wide, and the light spreads out.",
    always: "Close to the size of a wave, narrower means wider.",
  },
  {
    id: "light-as-ball", habit: "picture", name: "Treated light like a little ball",
    thinking: "A ball flies straight on, and a ball that is larger than the hole does not get through. Light even arrives in single packets, so it is natural to picture it as something small and round.",
    why: [
      "Leave a door open by 2 cm and listen from another corner of the hall. The waves of a voice are about a meter long. Still you hear it, and not only straight behind the gap.",
      "A wavelength is no thickness. It is the distance from one crest to the next along the way. A narrow gap lets less through, but it does not hold the wave back because it is too fat.",
    ],
    fix: "Ask about ways and times, not about something that has to fit. Which ways are open, and do their waves arrive in step?",
    always: "The wavelength lies along the way. It is no width that has to fit.",
  },
  {
    id: "added-chances", habit: "adding", name: "Added the chances, not the arrows",
    thinking: "With two lottery tickets you have twice the chance of winning, and with ten tickets ten times. So ten open paths should give ten times the chance.",
    why: [
      "If chances added up, another open path could never make a place darker. But it does. Two waves that arrive half a wave apart leave darkness, where each of them alone gives light.",
      "Take two equal arrows. Head to tail in the same direction they reach 2 far, and the chance is 4. In opposite directions they reach nowhere, and the chance is 0. Adding chances would give 2 both times.",
    ],
    fix: "First lay all the arrows head to tail. Then measure once from the start to the end, and square that one length.",
    always: "First add the arrows. Then square, once, at the end.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is true, and you need it. But it is a number from the middle of the way. It feels like the answer, because it took some work to get there.",
    why: [
      "The unit gives it away. A sine is a plain number between 0 and 1, and an angle has degrees. If you are asked for an angle and hold a plain 0.5, you have not arrived yet. The angle with this sine is 30°.",
      "Say your number in a full sentence: \"this is the time for the whole way\", or \"this is the length of the total arrow\". Then read the last sentence of the question again. If the two do not fit, a step is left.",
    ],
    fix: "Before you answer, say what your number is, with its unit. Compare it with what is asked.",
    always: "Name your number, then read the question once more.",
  },
  {
    id: "one-part-only", habit: "part", name: "Counted only one part",
    thinking: "One part of the problem stands out, and you worked with that: one of two materials, one of two stretches, one of two distances. The other one is easy to overlook, because it looks like a detail.",
    why: [
      "Try leaving something out on purpose. Without the n of the second material, diamond would bend light no more than water does. Without the second stretch, a trip through the whole ocean would be over at the beach.",
      "Every surface has two sides, and every way has a beginning and an end. Each of them has its own speed or its own length, and both go into the answer.",
    ],
    fix: "Make a list before you calculate: every stretch, every material, every distance. Tick each one off when you have used it.",
    always: "Tick off every number in the question before you answer.",
  },
];

const D = Math.PI / 180, C = 300_000;
const sine = (degrees: number) => Math.sin(degrees * D);
const angleOf = (s: number) => Math.asin(s) / D;
/** Numbers in the middle of a sum keep four digits, and the sum goes on from these, so that it comes out right as it is written. */
const fine = (x: number) => round(x, 4);
type Wrong = Made["wrong"][number];
/** The same problem with choices in place of the box. */
const withChoices = ({ typed, ...made }: Made & { typed: { unit: string } }): Made => {
  const say = (v: Wrong["value"]) => (typeof v === "string" ? v : `${num(v)}${typed.unit && typed.unit !== "°" ? " " : ""}${typed.unit}`);
  return { ...made, right: { ...made.right, text: say(made.right.value) }, wrong: made.wrong.map((w) => ({ ...w, text: say(w.value) })) };
};
/** Where a curve with one hollow is lowest. */
const lowest = (f: (x: number) => number, from: number, to: number) => {
  let [a, b] = [from, to];
  for (let i = 0; i < 90; i++) { const p = a + (b - a) / 3, q = b - (b - a) / 3; if (f(p) < f(q)) b = q; else a = p; }
  return (a + b) / 2;
};
/** Walks a broken line in small steps and reads the clock. `speed` depends on how far down it is. */
const clock = (points: readonly (readonly [x: number, y: number])[], speed: (y: number) => number) => {
  let time = 0;
  points.slice(1).forEach(([x, y], i) => {
    const [x0, y0] = points[i];
    for (let k = 0; k < 400; k++) time += Math.hypot(x - x0, y - y0) / 400 / speed(y0 + ((k + 0.5) / 400) * (y - y0));
  });
  return time;
};
/** The angle behind a surface, found with Fermat's idea alone: the one for which a small shift of the crossing point does not change the time. */
const quickestAngle = (n1: number, n2: number, angle: number) => {
  const x0 = Math.tan(angle * D);
  return solve((b) => slope((x) => n1 * Math.hypot(x, 1) + n2 * Math.hypot(x0 + Math.tan(b * D) - x, 1), x0), 0, 89.999);
};

const CLEAR = [["water", 1.33], ["ice", 1.31], ["alcohol", 1.36], ["olive oil", 1.47], ["plexiglass", 1.49], ["window glass", 1.52], ["a salt crystal", 1.54], ["heavy flint glass", 1.7], ["sapphire", 1.77], ["zircon", 1.93], ["diamond", 2.42]] as const;
/** Three whole sides of a right triangle: down, along, and the slanted way. */
const SAND = [[9, 40, 41], [12, 35, 37], [20, 48, 52], [10, 24, 26], [16, 30, 34], [15, 36, 39], [18, 24, 30], [20, 21, 29]] as const;
const SEA = [[24, 7, 25], [24, 10, 26], [30, 16, 34], [40, 9, 41], [15, 8, 17], [12, 5, 13], [32, 24, 40], [36, 15, 39]] as const;

const ideas: Idea[] = [
  {
    id: "slower-by-n", name: "n counts how many times slower",
    spot: "A speed in glass or water, an index, or the time light takes for a stretch. Also any trip with a quick part and a slow part.",
    teach: [
      "Walk down an empty corridor, then down the same corridor full of people. If the crowd makes you 1.5 times slower, then what took one second now takes one and a half. That is all the index says. n is the time a stretch takes in the material, for every second it takes in empty space.",
      "Now with light. In a billionth of a second, a nanosecond, it covers 30 cm in empty space, the length of a school ruler. In glass with n = 1.5 it gets only 20 cm far. So for a glass rod of 60 cm it needs 3 nanoseconds instead of 2.",
      "Two rules say the same thing. The speed is v = c/n, divided. The time is n times the time in empty space, multiplied. If you mix them up, light in glass would come out faster than light can ever be.",
      "That makes ways easy to compare. Count each centimeter of glass as 1.5 cm of air, and add up the whole way. The way with the smallest total is the quickest, even if it is not the shortest.",
    ],
    see: {
      demo: { plot: "leasttime" },
      guess: "At the start the dog swims 1.5 m/s and runs 6 m/s, so the water is 4 times slower. Set the swimming speed to 3 m/s, only 2 times slower. Will the best place to jump in move toward the straight line, which enters at 50 m, or away from it?",
      saw: "It moves toward it, from about 93 m to 84 m. The less the water slows the dog, the less a detour is worth. Only when both speeds are equal is the straight line the best.",
    },
    plan: [
      "Cut the way into stretches with one speed each.",
      "In a material the speed is c/n. Divide.",
      "The time for a stretch is its length divided by its speed, or n times what it takes in empty space.",
      "Add up the times. Only then compare two ways.",
      "Check: more material can only make it later, never sooner.",
    ],
    say: {
      ask: "Glass has n = 1.5. What does that number really tell you, and why can n not be 0.5?",
      points: ["n compares the speed in empty space with the speed in the material", "In glass light is 1.5 times slower, about 200,000 km/s", "A stretch of glass takes 1.5 times as long as the same stretch of empty space", "An n below 1 would mean faster than light in empty space"],
      model: "It says that light is 1.5 times slower in glass than in empty space. It goes about 200,000 km/s instead of 300,000, and every stretch of glass takes 1.5 times as long. An n of 0.5 would mean that light goes twice as fast in there as in empty space, and no signal can do that.",
    },
    step: "Snell's rule from the quickest path",
    make: (r, level): Made | null => {
      const who = r.pick(PEOPLE);
      if (level === 1) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const [name, n] = r.pick(CLEAR), v = C / n;
          const made = {
            question: `Light goes 300,000 km/s in empty space. ${capital(name)} has an index of n = ${n}. How fast is light in there?`,
            right: { value: v, why: `It is ${n} times slower there: 300,000 / ${n} = ${num(v)} km/s.` },
            wrong: [
              { value: C * n, why: "You multiplied. That would make light faster than in empty space, and nothing is.", mistake: "dense-is-fast", work: [`300,000 × ${n} = ${num(C * n)} km/s`] },
              { value: C, why: "That is the speed in empty space. The material slows the light down, and n says by how much.", mistake: "one-part-only", work: ["The speed stays 300,000 km/s."] },
            ],
            typed: { unit: "km/s", hint: "n counts how many times slower light is in the material." },
            solution: ["The index counts how many times slower light is in the material than in empty space.", `So divide: 300,000 / ${n} = ${num(v)} km/s.`],
            sense: `Slower than in empty space, as it must be. It would still go around the Earth ${num(v / 40000, 2)} times in one second.`,
            proof: () => 1 / clock([[0, 0], [1, 0]], () => C / n),
          };
          return r.chance(0.35) ? withChoices(made) : made;
        }
        if (kind === 1) {
          const [stuff, n] = r.pick([["a clear liquid", 1.25], ["a clear liquid", 1.4], ["a clear gel", 1.2], ["a new kind of glass", 1.5], ["a new kind of glass", 1.6], ["a clear plastic", 1.6], ["a clear crystal", 1.875], ["a clear crystal", 2], ["a clear crystal", 2.4], ["a yellowish crystal", 2.5]] as const), v = fine(C / n);
          return {
            question: `${who} measures the speed of light in ${stuff}: ${num(v, 4)} km/s. In empty space it is 300,000 km/s. What is the index n of the ${stuff.split(" ").at(-1)}?`,
            right: { value: n, why: `Light is 300,000 / ${num(v, 4)} = ${n} times slower in it.` },
            wrong: [
              { value: 1 / n, why: "The fraction is upside down. An index below 1 would mean that light is faster in there than in empty space.", mistake: "dense-is-fast", work: [`${num(v, 4)} / 300,000 = ${num(1 / n)}`] },
              { value: n - 1, why: `That is only what comes on top of 1. The index counts all of it: light is ${n} times slower.`, mistake: "one-part-only", work: [`300,000 − ${num(v, 4)} = ${num(C - v, 4)}`, `${num(C - v, 4)} / ${num(v, 4)} = ${num(n - 1)}`] },
              { value: 1 - 1 / n, why: "That is the share of the speed that is lost. The index asks how many times the light is slower.", mistake: "stopped-early", work: [`300,000 − ${num(v, 4)} = ${num(C - v, 4)}`, `${num(C - v, 4)} / 300,000 = ${num(1 - 1 / n)}`] },
            ],
            typed: { unit: "", hint: "How many times does the slow speed go into the fast one?" },
            solution: ["The index is the speed in empty space divided by the speed in the material: n = c/v.", `n = 300,000 / ${num(v, 4)} = ${n}.`],
            sense: `More than 1, as every index of this kind must be. ${n < 1.4 ? "It lies near that of water, 1.33." : n < 1.8 ? "Ordinary glass has about 1.5." : "That is a lot. Diamond, one of the strongest, has 2.42."}`,
            proof: () => clock([[0, 0], [9, 0]], () => v) / clock([[0, 0], [9, 0]], () => C),
          };
        }
        const [thing, n, lengths] = r.pick([["glass fiber", 1.47, [30, 60, 90, 120, 150, 300]], ["clear plastic fiber", 1.49, [15, 30, 45, 60]], ["water", 1.33, [3, 6, 9, 12]], ["clear ice", 1.31, [1.5, 3, 4.5, 6]]] as const), L = r.pick(lengths), empty = L / 0.3, t = n * empty;
        const made = {
          question: `In empty space light covers 0.3 m in a nanosecond, a billionth of a second. How many nanoseconds does it need to go through ${L} m of ${thing} with n = ${n}?`,
          right: { value: t, why: `In empty space it would take ${L} / 0.3 = ${num(empty)} ns. Here it takes ${n} times as long: ${num(t)} ns.` },
          wrong: [
            { value: empty / n, why: "You divided by n. That is right for the speed, but a slower light needs more time, not less.", mistake: "dense-is-fast", work: [`${L} / 0.3 = ${num(empty)}`, `${num(empty)} / ${n} = ${num(empty / n)} ns`] },
            { value: empty, why: "That is the time in empty space. The material makes it longer.", mistake: "one-part-only", work: [`${L} / 0.3 = ${num(empty)} ns`] },
          ],
          typed: { unit: "ns", hint: "First the time in empty space. Then ask what the index does to a time." },
          solution: [`In empty space it would take ${L} / 0.3 = ${num(empty)} ns.`, `The index says that every stretch takes ${n} times as long here: ${num(empty)} × ${n} = ${num(t)} ns.`],
          sense: "More than in empty space, as it has to be. Yet it is over in far less than the blink of an eye, which takes 100 million nanoseconds.",
          proof: () => clock([[0, 0], [0, L]], () => 0.3 / n),
        };
        return r.chance(0.3) ? withChoices(made) : made;
      }
      if (level === 2) {
        if (r.chance(0.55)) {
          const [name, n, thick] = r.pick([["window glass", 1.5, [3, 6, 9, 12, 15, 30]], ["plexiglass", 1.5, [6, 9, 12, 18, 24, 60]], ["ice", 1.3, [30, 60, 90]], ["sapphire", 1.8, [3, 6, 9]], ["diamond", 2.4, [1.5, 3, 4.5]], ["heavy glass", 1.7, [6, 9, 12, 15, 21]]] as const), d = r.pick(thick), empty = d / 0.3, delay = (n - 1) * empty;
          return {
            question: `A flash of light is on its way to a detector. Someone puts a plate of ${name}, ${d} mm thick with n = ${n}, straight across its path. How many picoseconds later does the flash arrive because of the plate? In a picosecond light covers 0.3 mm of air.`,
            right: { value: delay, why: `The plate takes ${n} × ${num(empty)} = ${num(n * empty)} ps. The same stretch of air took ${num(empty)} ps before, so ${num(delay)} ps come on top.` },
            wrong: [
              { value: n * empty, why: `That is the whole time inside the plate. But the light had to cross these ${d} mm before too, through air.`, mistake: "stopped-early", work: [`${d} / 0.3 = ${num(empty)}`, `${num(empty)} × ${n} = ${num(n * empty)} ps`] },
              { value: empty, why: `That is the time for ${d} mm of air. It says nothing yet about the plate.`, mistake: "one-part-only", work: [`${d} / 0.3 = ${num(empty)} ps`] },
              { value: empty - fine(empty / n), why: "You divided the time by n, as if light were quicker in the plate. It takes n times as long.", mistake: "dense-is-fast", work: [`${num(empty)} / ${n} = ${num(empty / n, 4)}`, `${num(empty)} − ${num(empty / n, 4)} = ${num(empty - fine(empty / n))} ps`] },
            ],
            typed: { unit: "ps", hint: `Compare two times for the same ${d} mm: once filled with air, once with the plate.` },
            solution: [`Without the plate, light crosses these ${d} mm of air in ${d} / 0.3 = ${num(empty)} ps.`, `With the plate it takes ${n} times as long: ${num(n * empty)} ps.`, `The rest of the way is the same in both cases. So it arrives ${num(n * empty)} − ${num(empty)} = ${num(delay)} ps later.`],
            sense: `Only the part of n above 1 counts, here ${num(n - 1)}. A plate with n = 1 would be just like air and change nothing.`,
            proof: () => clock([[0, 0], [0, 2 * d]], (y) => (y < d ? 0.3 / n : 0.3)) - clock([[0, 0], [0, 2 * d]], () => 0.3),
          };
        }
        const a = r.pick([0.6, 0.9, 1.2, 1.5, 1.8, 2.4, 3]), b = r.pick([0.9, 1.2, 1.5, 1.8, 2.1, 3, 3.6]), n = 1.33, t = (a + n * b) / 0.3;
        const [place, liquid] = r.pick([["the water in a swimming pool", "water"], ["the water in a well", "water"], ["the water in a big fish tank", "water"], ["the clear water in a harbor", "water"]] as const);
        return {
          question: `A lamp hangs ${a} m above ${place}. The ${liquid} is ${b} m deep, with n = 1.33. How many nanoseconds does a flash need to get straight down to the bottom? In a nanosecond light covers 0.3 m of air.`,
          right: { value: t, why: `Air: ${num(a / 0.3)} ns. Water: ${num(b / 0.3)} × 1.33 = ${num((n * b) / 0.3)} ns. Together ${num(t)} ns.` },
          wrong: [
            { value: (a + b) / 0.3, why: "You added the meters as if they were all alike. A meter of water takes 1.33 times as long as a meter of air.", mistake: "shortest-is-quickest", work: [`${a} + ${b} = ${num(a + b)} m`, `${num(a + b)} / 0.3 = ${num((a + b) / 0.3)} ns`] },
            { value: (n * b) / 0.3, why: "That is the water alone. The stretch through the air takes time as well.", mistake: "one-part-only", work: [`${b} / 0.3 × 1.33 = ${num((n * b) / 0.3)} ns`] },
            { value: (a + b / n) / 0.3, why: "You let the light run faster in the water. There every stretch takes longer.", mistake: "dense-is-fast", work: [`${b} / 1.33 = ${num(b / n)}`, `(${a} + ${num(b / n)}) / 0.3 = ${num((a + round(b / n)) / 0.3)} ns`] },
            { value: (n * (a + b)) / 0.3, why: "You slowed the light down on the whole way. In the air it runs at full speed.", mistake: "one-part-only", work: [`(${a} + ${b}) × 1.33 / 0.3 = ${num((n * (a + b)) / 0.3)} ns`] },
          ],
          typed: { unit: "ns", hint: "Two stretches, two speeds. Work out a time for each one, then add." },
          solution: [`Air: ${a} / 0.3 = ${num(a / 0.3)} ns.`, `Water: in air these ${b} m would take ${b} / 0.3 = ${num(b / 0.3)} ns. In water it is 1.33 times that, ${num((n * b) / 0.3)} ns.`, `Together: ${num(a / 0.3)} + ${num((n * b) / 0.3)} = ${num(t)} ns.`],
          sense: `Through air alone it would be ${num((a + b) / 0.3)} ns. It must be more than that, and less than 1.33 times that.`,
          proof: () => clock([[0, 0], [0, a], [0, a + b]], (y) => (y < a ? 0.3 : 0.3 / n)),
        };
      }
      if (r.chance(0.62)) {
        const [a, x1, s1] = r.pick(SAND), [b, x2, s2] = r.pick(SEA), run = r.pick([5, 6, 7]), swim = r.pick([1, 1.2, 1.5, 2]);
        const L = fine(Math.hypot(x1 + x2, a + b)), dry = fine((L * a) / (a + b)), wet = fine((L * b) / (a + b)), straight = fine(dry / run + wet / swim), t = fine(s1 / run + s2 / swim), saved = straight - t;
        if (saved < 2) return null;
        const [hero, goal] = r.pick([["A lifeguard", "a swimmer in trouble"], ["A dog", "a stick in the lake"], [who, "a boat that has come loose"]] as const);
        return {
          question: `${hero} runs ${run} m/s on the sand and swims ${swim} m/s. ${capital(goal)} is ${b} m out from the water's edge and ${x1 + x2} m farther along the beach. ${hero === who ? who : `The ${hero.split(" ")[1]}`} starts ${a} m from the water's edge, and could go in a straight line. How many seconds does it save to go into the water ${x1} m along the beach instead?`,
          right: { value: saved, why: `Straight: ${num(dry, 4)} m of sand and ${num(wet, 4)} m of water, ${num(straight, 4)} s. The other way: ${s1} m and ${s2} m, ${num(t, 4)} s. That saves ${num(saved)} s.` },
          wrong: [
            { value: t, why: "That is the time for the better way. Compare it with the time along the straight line.", mistake: "stopped-early", work: [`${s1} / ${run} + ${s2} / ${swim} = ${num(t, 4)} s`] },
            { value: wet / swim - s2 / swim, why: "You compared only the swimming. The longer run costs some time too.", mistake: "one-part-only", work: [`${num(wet, 4)} / ${swim} − ${s2} / ${swim} = ${num((wet - s2) / swim)} s`] },
            { value: s1 + s2 - L, why: "That is how many meters longer the way is. What counts is the time, and here the longer way takes less of it.", mistake: "shortest-is-quickest", work: [`${s1} + ${s2} − ${num(L, 4)} = ${num(s1 + s2 - L)} m`] },
            { value: straight, why: "That is the time along the straight line. The question asks how much less the other way takes.", mistake: "stopped-early", work: [`${num(dry, 4)} / ${run} + ${num(wet, 4)} / ${swim} = ${num(straight, 4)} s`] },
          ],
          typed: { unit: "s", hint: "Find four lengths with Pythagoras: sand and water on the straight line, sand and water on the other way. Then turn them into times." },
          solution: [
            `The straight line goes ${x1 + x2} m along and ${a + b} m out. It is √(${x1 + x2}² + ${a + b}²) = ${num(L, 4)} m long.`,
            `Of these, ${a} parts in ${a + b} are sand: ${num(dry, 4)} m. The other ${num(wet, 4)} m are water.`,
            `Time: ${num(dry, 4)} / ${run} + ${num(wet, 4)} / ${swim} = ${num(straight, 4)} s.`,
            `The other way has √(${x1}² + ${a}²) = ${s1} m of sand and √(${x2}² + ${b}²) = ${s2} m of water.`,
            `Time: ${s1} / ${run} + ${s2} / ${swim} = ${num(t, 4)} s.`,
            `It saves ${num(straight, 4)} − ${num(t, 4)} = ${num(saved)} s.`,
          ],
          sense: `The second way is ${num(s1 + s2 - L)} m longer and still quicker, because it swaps slow meters for fast ones.`,
          proof: () => { const speed = (y: number) => (y < a ? run : swim), edge = ((x1 + x2) * a) / (a + b); return clock([[0, 0], [edge, a], [x1 + x2, a + b]], speed) - clock([[0, 0], [x1, a], [x1 + x2, a + b]], speed); },
        };
      }
      const [route, cable] = r.pick([["London to New York", 6600], ["Lisbon to Rio de Janeiro", 9000], ["Tokyo to Seattle", 9000], ["Cape Town to London", 14400], ["Sydney to Los Angeles", 13500], ["Mumbai to Marseille", 12000]] as const), sat = Math.round((cable * r.pick([1.1, 1.15, 1.2, 1.25])) / 300) * 300, n = 1.47;
      const slow = (n * cable) / 300, fast = sat / 300, ahead = slow - fast;
      return {
        question: `A message goes from ${route} as light through ${num(cable)} km of glass cable with n = 1.47. A second one goes at the same moment by radio, from satellite to satellite. That way is ${num(sat)} km long, almost all of it through empty space. How many milliseconds does the satellite message arrive before the other? In a millisecond light covers 300 km of empty space.`,
        right: { value: ahead, why: `Cable: ${num(cable)} / 300 × 1.47 = ${num(slow)} ms. Satellites: ${num(sat)} / 300 = ${num(fast)} ms. That is ${num(ahead)} ms less.` },
        wrong: [
          { value: (sat - cable) / 300, why: "You compared the lengths alone. By that the cable would win. But light in glass is 1.47 times slower.", mistake: "shortest-is-quickest", work: [`${num(sat)} − ${num(cable)} = ${num(sat - cable)} km`, `${num(sat - cable)} / 300 = ${num((sat - cable) / 300)} ms`] },
          { value: slow, why: "That is how long the message in the cable takes. The question asks for its delay behind the other one.", mistake: "stopped-early", work: [`${num(cable)} / 300 × 1.47 = ${num(slow)} ms`] },
          { value: fast - fine(cable / 300 / n), why: "You divided the time by n, as if glass made light quicker. Then the satellites would be far behind.", mistake: "dense-is-fast", work: [`${num(cable)} / 300 / 1.47 = ${num(cable / 300 / n, 4)} ms`, `${num(fast)} − ${num(cable / 300 / n, 4)} = ${num(fast - fine(cable / 300 / n))} ms`] },
        ],
        typed: { unit: "ms", hint: "Work out one time for each way. Which of them has to be multiplied by n?" },
        solution: [`Through the cable: in empty space ${num(cable)} km would take ${num(cable)} / 300 = ${num(cable / 300)} ms. In glass it takes 1.47 times as long, ${num(slow)} ms.`, `By satellite: ${num(sat)} / 300 = ${num(fast)} ms.`, `The satellite message is ${num(slow)} − ${num(fast)} = ${num(ahead)} ms ahead, though its way is ${num(sat - cable)} km longer.`],
        sense: "Real networks of low satellites do win this race over long distances. Some traders pay a lot for such milliseconds.",
        // Where is the light in the cable when the radio message arrives, and how long does the rest take?
        proof: () => { const gone = (300 / n) * fast; return clock([[0, 0], [cable - gone, 0]], () => 300 / n); },
      };
    },
  },
  {
    id: "bending", name: "How much a beam bends",
    spot: "A beam crosses from one clear material into another, or tries to get out. An angle or a sine is asked, or whether it gets out at all.",
    teach: [
      "Push a shopping cart at a slant from smooth pavement onto grass. The front wheel that reaches the grass first is slowed down, while the other one still rolls freely. So the cart swings around and runs into the grass more steeply. Coming back out, the first wheel to be free runs ahead, and the cart swings the other way.",
      "How far does it swing? Lean a stick of length 1 against a wall, and look at how far its foot stands from the wall. That distance is the sine of the angle between stick and wall. Upright: 0. Flat on the floor: 1. At 30° it is 0.5. The rule speaks about this number: index times sine is the same on both sides. Into glass with n = 1.5 a sine of 0.6 becomes 0.4, because 1 × 0.6 = 1.5 × 0.4.",
      "Going out, the sine grows: 0.4 in the glass becomes 0.6 in the air. But what about 0.8? That would make 1.2, and no stick reaches 1.2 far. So there is no way out, and all the light stays inside. The last angle that still gets out has the sine 1/1.5.",
    ],
    see: {
      demo: { module: "refraction", params: { angle: 40, index1: 1, index2: 2.42 }, sliders: ["angle", "index1", "index2"] },
      guess: "Light goes from air into diamond at 40° and is bent to about 15°. Will 80° give 30°? Guess, then try. After that, turn it around: start in diamond (2.42) and go out into air (1). At which angle does the light no longer get out?",
      saw: "80° gives only 24°, not 30°. The sine of 80° is just 1.5 times that of 40°, and not twice as large. From diamond into air there is no way out beyond 24.4°. So much of the light that gets into a cut diamond is thrown back inside and comes out again at the top. That is a large part of its sparkle.",
    },
    plan: [
      "Say which side is slower. There the angle, measured from the normal, the line that stands straight up from the surface, will be the smaller one.",
      "Turn the known angle into its sine.",
      "Index times sine is the same on both sides. For air the index is 1.",
      "If the new sine comes out above 1, no light gets through. If not, turn it back into an angle.",
      "Check it against the first step.",
    ],
    say: {
      ask: "Why can light always get into a diamond, but not always out of it?",
      points: ["Index times sine is the same on both sides", "Going in, the sine gets smaller, so there is always an angle for it", "Going out, the sine gets 2.42 times larger", "A sine cannot be more than 1, so steep rays get out and slanted ones do not"],
      model: "Index times sine has to be the same on both sides. Going in, the sine is divided by 2.42, and there is always an angle with such a small sine. Going out, the sine is multiplied by 2.42. If that makes more than 1, there is no such angle, so there is no path out. The light is then reflected back inside.",
    },
    step: "Any two materials",
    before: { lesson: "vectors", what: "how a slanted line splits into a part across and a part along, which is what the sine measures" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const [name, n] = r.pick(CLEAR.filter(([, k]) => k < 2)), s = r.pick([0.3, 0.4, 0.45, 0.5, 0.6, 0.7, 0.75, 0.8, 0.9]), out = r.chance(0.4), who = r.pick(PEOPLE);
        if (r.chance(0.3)) {
          const m = r.pick([1.25, 1.5, 1.6, 2, 2.5]), s1 = r.pick([0.5, 0.6, 0.75, 0.8, 0.9]), s2 = s1 / m;
          if (round(s2, 3) !== s2) return null;
          return {
            question: `${who} sends a beam from air into an unknown clear material. The sine of the angle in air is ${s1}, and the sine of the angle in the material is ${s2}. What is the index of the material?`,
            right: { value: m, why: `1 × ${s1} = n × ${s2}, so n = ${s1} / ${s2} = ${num(m)}.` },
            wrong: [
              { value: s2 / s1, why: "The fraction is upside down. An index below 1 would mean that light is faster in there than in empty space.", mistake: "wrong-way-around", work: [`${s2} / ${s1} = ${num(s2 / s1)}`] },
              { value: s1 * s2, why: `You multiplied the two sines. The rule asks which number, times ${s2}, gives ${s1}.`, mistake: "wrong-way-around", work: [`${s1} × ${s2} = ${num(s1 * s2)}`] },
            ],
            typed: { unit: "", hint: "Index times sine is the same on both sides, and for air the index is 1." },
            solution: [`Index times sine is the same on both sides: 1 × ${s1} = n × ${s2}.`, `So n = ${s1} / ${s2} = ${num(m)}.`],
            sense: `More than 1, and that fits: the angle in the material is the smaller one, so light is slower there.`,
            proof: () => solve((q) => quickestAngle(1, q, angleOf(s1)) - angleOf(s2), 1.01, 4),
          };
        }
        const value = out ? s * n : s / n;
        if (value > 0.97) return null;
        const made = {
          question: out
            ? `Inside ${name}, with n = ${n}, a beam comes up to the surface at an angle whose sine is ${s}. It goes out into the air. What is the sine of its angle there?`
            : `A beam in air meets ${name}, with n = ${n}, at an angle whose sine is ${s}. What is the sine of its angle inside?`,
          right: { value, why: out ? `${n} × ${s} = 1 × sin θ₂, so the sine in the air is ${num(value)}.` : `1 × ${s} = ${n} × sin θ₂, so the sine inside is ${s} / ${n} = ${num(value)}.` },
          wrong: [
            { value: out ? s / n : s * n, why: out ? "You divided. That is the rule for the way in. In the air light is quicker, so there the angle is the larger one." : `You multiplied. ${s * n > 1 ? "No angle has a sine above 1. And inside" : "Inside"} the light is slower, so the angle has to get smaller.`, mistake: "wrong-way-around", work: [out ? `${s} / ${n} = ${num(s / n)}` : `${s} × ${n} = ${num(s * n)}`] },
            { value: s, why: "That would be a beam that goes straight on. It bends, because its speed changes at the surface.", mistake: "one-part-only", work: [`sin θ₂ = ${s} as before`] },
          ],
          typed: { unit: "", hint: "Index times sine is the same on both sides. For air the index is 1." },
          solution: [`Index times sine is the same on both sides of the surface. For air the index is 1.`, out ? `${n} × ${s} = 1 × sin θ₂.` : `1 × ${s} = ${n} × sin θ₂.`, out ? `sin θ₂ = ${num(value)}.` : `sin θ₂ = ${s} / ${n} = ${num(value)}.`],
          sense: out ? `The sine got larger, so the beam leans over more in the air, where it is quicker. That is from about ${num(angleOf(s), 2)}° to ${num(angleOf(value), 2)}°.` : `The sine got smaller, so the beam goes on more steeply, as it should in a slower material. That is from about ${num(angleOf(s), 2)}° to ${num(angleOf(value), 2)}°.`,
          proof: () => sine(out ? quickestAngle(n, 1, angleOf(s)) : quickestAngle(1, n, angleOf(s))),
        };
        return r.chance(out ? 0.6 : 0.2) ? withChoices(made) : made;
      }
      if (level === 2) {
        if (r.chance(0.35)) {
          const n = r.pick([1.3, 1.33, 1.36, 1.4, 1.47, 1.5, 1.6, 1.7]), a1 = r.pick([50, 55, 60, 65, 70, 75]), a2 = Math.round(angleOf(sine(a1) / n) * 2) / 2, s1 = round(sine(a1)), s2 = round(sine(a2)), found = s1 / s2;
          const who = r.pick(PEOPLE), stuff = r.pick(["a clear oil", "a syrup", "a clear plastic", "an unknown liquid", "a kind of glass"]);
          return {
            question: `${who} sends a beam from air into ${stuff}. In air it makes ${a1}° with the normal, and inside ${num(a2)}°. What is the index n? (sin ${a1}° = ${s1} and sin ${num(a2)}° = ${s2})`,
            right: { value: found, why: `1 × ${s1} = n × ${s2}, so n = ${s1} / ${s2} = ${num(found)}.` },
            wrong: [
              { value: a1 / a2, why: "You divided the angles. The rule is about their sines, and those do not grow evenly with the angle.", mistake: "even-growth", work: [`${a1} / ${num(a2)} = ${num(a1 / a2)}`] },
              { value: s2 / s1, why: "The fraction is upside down. An index below 1 would mean that light is faster in there than in empty space.", mistake: "wrong-way-around", work: [`${s2} / ${s1} = ${num(s2 / s1)}`] },
              { value: s1 * s2, why: `You multiplied the two sines. The rule asks which number, times ${s2}, gives ${s1}.`, mistake: "wrong-way-around", work: [`${s1} × ${s2} = ${num(s1 * s2)}`] },
            ],
            typed: { unit: "", hint: "Use the sines, not the angles. For air the index is 1." },
            solution: ["Index times sine is the same on both sides, and for air the index is 1.", `1 × sin ${a1}° = n × sin ${num(a2)}°, so 1 × ${s1} = n × ${s2}.`, `n = ${s1} / ${s2} = ${num(found)}.`],
            sense: `Clear liquids and plastics lie between about 1.3 and 1.7, so this is a likely number.`,
            proof: () => solve((q) => quickestAngle(1, q, a1) - a2, 1.01, 4),
          };
        }
        const [from, n1, into, n2] = r.pick([["water", 1.33, "glass", 1.5], ["water", 1.33, "sapphire", 1.77], ["water", 1.33, "heavy glass", 1.7], ["water", 1.33, "diamond", 2.42], ["air", 1, "water", 1.33], ["air", 1, "ice", 1.31], ["air", 1, "sapphire", 1.77], ["air", 1, "diamond", 2.42], ["oil", 1.47, "water", 1.33], ["glass", 1.5, "water", 1.33], ["heavy glass", 1.7, "water", 1.33], ["glass", 1.5, "heavy glass", 1.7]] as const);
        const a1 = r.pick([35, 40, 45, 50, 55, 60, 65, 70]), s1 = round(sine(a1)), both = n1 * s1, s2 = round(both / n2);
        if (s2 > 0.95) return null;
        const a2 = angleOf(s2), swapped = (n2 * s1) / n1;
        return {
          question: `A beam in ${from} meets ${into}${into === "water" ? "" : " at a flat face"}. In the ${from} it makes an angle of ${a1}° with the normal. ${n1 === 1 ? `The index of ${into} is ${n2}` : `The index of ${from} is ${n1}, and that of ${into} is ${n2}`}. What is the angle in the ${into}, in degrees? (sin ${a1}° = ${s1})`,
          right: { value: a2, why: `${n1} × ${s1} = ${n2} × sin θ₂, so sin θ₂ = ${s2}, and that is ${num(a2)}°.` },
          wrong: [
            { value: (a1 * n1) / n2, why: "You put the angles into the rule. It holds for their sines, and at such slanted angles that makes a difference.", mistake: "even-growth", work: [`${a1} × ${n1} / ${n2} = ${num((a1 * n1) / n2)}°`] },
            { value: s2, why: `${s2} is the sine of the angle. One step is left: which angle has this sine?`, mistake: "stopped-early", work: [`${n1} × ${s1} / ${n2} = ${s2}`] },
            ...(swapped < 1 ? [{ value: angleOf(swapped), why: `The two indices changed places. Light is ${n2 > n1 ? "slower" : "quicker"} in the ${into}, so the angle there has to be the ${n2 > n1 ? "smaller" : "larger"} one.`, mistake: "wrong-way-around", work: [`${s1} × ${n2} / ${n1} = ${num(swapped)}`, `That is ${num(angleOf(swapped))}°.`] }] : []),
            ...(n1 > 1 ? [{ value: angleOf(s1 / n2), why: `You left out the ${n1} of the ${from}, as if the beam came from air.`, mistake: "one-part-only", work: [`${s1} / ${n2} = ${num(s1 / n2)}`, `That is ${num(angleOf(s1 / n2))}°.`] }] : []),
            { value: a1, why: "That would be a beam that goes straight on. Its speed changes at the surface, so it bends.", mistake: "one-part-only", work: [`${a1}° on both sides`] },
          ],
          typed: { unit: "°", hint: `Index times sine is the same on both sides. At the end you need the angle whose sine you found: the key sin⁻¹ on a calculator.` },
          solution: ["Index times sine is the same on both sides of the surface.", `In the ${from}: ${n1} × sin ${a1}° = ${n1} × ${s1} = ${num(both, 5)}.`, `In the ${into}: ${n2} × sin θ₂ = ${num(both, 5)}, so sin θ₂ = ${num(both, 5)} / ${n2} = ${s2}.`, `The angle with this sine is ${num(a2)}°.`],
          sense: `The light is ${n2 > n1 ? "slower" : "quicker"} in the ${into}, so the beam should go on ${n2 > n1 ? "more steeply" : "more slanted"}. It does.`,
          proof: () => quickestAngle(n1, n2, a1),
        };
      }
      if (r.chance(0.55)) {
        const [liquid, n] = r.pick([["water", 1.33], ["water", 1.33], ["alcohol", 1.36], ["clear oil", 1.47], ["glycerin", 1.47], ["syrup", 1.5]] as const), looking = liquid === "water" && r.chance(0.6), h = looking ? r.pick([2, 3, 4, 5, 6, 8, 10]) : r.pick([10, 15, 20, 30, 40, 60]), unit = looking ? "m" : "cm";
        const last = round(1 / n), edge = round(angleOf(last)), radius = round(h * fine(Math.tan(edge * D))), who = r.pick(PEOPLE);
        return {
          question: looking
            ? `${who} dives ${h} m deep in a calm lake and looks up. All the light from above the water comes in through a bright round window in the surface, and around it the surface is a dark mirror. How large is the radius of this window, in m? (n = 1.33)`
            : `A tiny lamp lies at the bottom of a wide tank, ${h} cm below the calm surface of ${liquid} with n = ${n}. Its light gets out only through a circle right above it. How large is the radius of this circle, in cm?`,
          right: { value: radius, why: `At the edge the light skims along the surface, so sin θ = 1/${n} = ${last}, θ = ${edge}°. And ${h} × tan ${edge}° = ${num(radius)} ${unit}.` },
          wrong: [
            { value: h / n, why: `${last} is the sine, a share of the slanted way. The ${h} ${unit} are the upright side of the triangle, so you need the tangent.`, mistake: "stopped-early", work: [`${h} / ${n} = ${num(h / n)} ${unit}`] },
            { value: h * Math.tan((90 / n) * D), why: `You divided the angle of 90° by ${n}. The rule divides the sine of it.`, mistake: "even-growth", work: [`90 / ${n} = ${num(90 / n)}°`, `${h} × tan ${num(90 / n)}° = ${num(h * Math.tan(round(90 / n) * D))} ${unit}`] },
            { value: h * n, why: `You multiplied the depth by the index. The index belongs to the sines, not to a length.`, mistake: "wrong-way-around", work: [`${h} × ${n} = ${num(h * n)} ${unit}`] },
          ],
          typed: { unit, hint: "At the edge of the circle the light in the air just skims along the surface, at 90°. What is its angle in the liquid?" },
          solution: [`At the edge of the circle the light runs along the surface outside: 90°, with the sine 1.`, `So ${n} × sin θ = 1 × 1, and sin θ = 1/${n} = ${last}. That is θ = ${edge}°.`, `Beyond this angle the sine outside would have to be more than 1, and there is no way out.`, `The depth ${h} ${unit} is the upright side of the triangle, and the radius is ${h} × tan ${edge}° = ${h} × ${num(Math.tan(edge * D), 4)} = ${num(radius)} ${unit}.`],
          sense: looking ? "The window reaches a little farther to each side than you are deep. A fish sees the whole sky and the trees on the shore squeezed into it." : "The larger the index, the smaller the circle. That is why so much light stays trapped in a diamond.",
          proof: () => h * Math.tan(quickestAngle(1, n, 89.98) * D),
        };
      }
      const [middle, n2] = r.pick([["water", 1.33], ["oil", 1.47], ["alcohol", 1.36]] as const), [floor, n3] = r.pick([["glass", 1.5], ["heavy glass", 1.7], ["sapphire", 1.77], ["plexiglass", 1.49]] as const), a1 = r.pick([45, 50, 55, 60, 65, 70, 75]), s1 = round(sine(a1)), s3 = round(s1 / n3), a3 = angleOf(s3);
      return {
        question: `Light goes from air into a layer of ${middle} (n = ${n2}), and from there into the flat ${floor} floor of the tank (n = ${n3}). In the air it makes ${a1}° with the normal. What is its angle in the ${floor}, in degrees? (sin ${a1}° = ${s1})`,
        right: { value: a3, why: `Index times sine stays the same through all the layers: ${s1} = ${n3} × sin θ₃. So sin θ₃ = ${s3} and θ₃ = ${num(a3)}°.` },
        wrong: [
          { value: angleOf(s1 / n2 / n3), why: `You divided by ${n2} and then by ${n3}. But at the second surface the light comes from ${middle}, not from air, so there you divide by ${n3} / ${n2}.`, mistake: "one-part-only", work: [`${s1} / ${n2} / ${n3} = ${num(s1 / n2 / n3)}`, `That is ${num(angleOf(s1 / n2 / n3))}°.`] },
          { value: angleOf(s1 / n2), why: `That is the angle in the ${middle}. There is one more surface to cross.`, mistake: "stopped-early", work: [`${s1} / ${n2} = ${num(s1 / n2)}`, `That is ${num(angleOf(s1 / n2))}°.`] },
          { value: a1 / n3, why: "You divided the angle by the index. The rule divides the sine.", mistake: "even-growth", work: [`${a1} / ${n3} = ${num(a1 / n3)}°`] },
        ],
        typed: { unit: "°", hint: `Index times sine is the same in the air, in the ${middle} and in the ${floor}.` },
        solution: ["The faces are parallel, so the light leaves each layer at the same angle at which it came into it.", `So index times sine is one and the same number everywhere: in the air it is 1 × ${s1} = ${s1}.`, `In the ${floor}: ${n3} × sin θ₃ = ${s1}, so sin θ₃ = ${s1} / ${n3} = ${s3}.`, `That is θ₃ = ${num(a3)}°. The ${middle} in between has dropped out.`],
        sense: `Step by step it is the same: ${num(angleOf(s1 / n2))}° in the ${middle}, then ${num(a3)}° in the ${floor}.`,
        proof: () => quickestAngle(n2, n3, quickestAngle(1, n2, a1)),
      };
    },
  },
  {
    id: "mirror", name: "The image behind the glass",
    spot: "A mirror, an echo or a ball that bounces: where it hits, how long the way is, how large the mirror must be, or where the image seems to stand.",
    teach: [
      "Hold a phone in front of the bathroom mirror and take a picture of yourself. The camera has to set its focus to the right distance. With the mirror 1 m away it does not focus on 1 m but on 2. For the light it is just as if you stood behind the glass, as far back as you are in front.",
      "So treat a mirror as a window into a second room, where everything stands turned around. Every way from a lamp over the mirror to your eye is as long as a way from the lamp's copy to your eye. The shortest of those is a straight line. Draw it, and where it goes through the window, there the light bounces.",
      "With numbers: a lamp is 1 m and your eye 2 m from a mirrored wall, and along the wall you are 6 m apart. The copy is 1 m behind the wall, so on the way to your eye the line covers 1 m, then 2 m, straight away from the wall. A third of the way is done when it goes through the wall. So the light bounces 2 m along, a third of the 6 m. It is closer to the one that is closer to the wall, and both angles match.",
    ],
    see: {
      demo: { plot: "mirrorpath" },
      guess: "Set the lamp to 3 m and the eye to 1 m. The two are 4 m apart. Where will the shortest way touch the mirror: in the middle at 2 m, closer to the lamp, or closer to the eye? Move the bounce point and read the length and the two angles.",
      saw: "The lowest point is at 3 m, close to the eye, because the eye is lower. There the way is 5.657 m long and both angles are 45°. At 2 m the angles are 34° and 63°, and the way is longer. The middle is right only when both are equally high.",
    },
    plan: [
      "Draw the mirror as a line, and the copy of one end behind it, just as far back.",
      "Draw a straight line from the other end to the copy.",
      "Its length is the length of the whole way. Where it crosses the mirror, the light bounces.",
      "Use triangles with the same slant: twice as far from the mirror, twice as far along it.",
      "Test it: at the bounce point the two angles must match.",
    ],
    say: {
      ask: "Why does a mirror half as tall as you show you from head to shoes, no matter how far away you stand?",
      points: ["Your image stands as far behind the glass as you stand in front", "So the glass is halfway between your eyes and the image", "Halfway to something you need a window half as tall", "Step back, and the image steps back too, so it stays halfway"],
      model: "My image stands behind the glass, as far back as I am in front. So the glass is a window just halfway between my eyes and the image. Halfway to something, the lines to its top and bottom are only half as far apart. If I step back, my image steps back as well, the glass is still halfway, and half my height is still enough.",
    },
    step: "The trick with the image",
    make: (r, level): Made | null => {
      const who = r.pick(PEOPLE);
      if (level === 1) {
        if (r.chance(0.6)) {
          const [person, tall] = r.pick([[who, [150, 156, 164, 168, 172, 176, 184, 188]], ["A basketball player", [200, 204, 208]], ["A child", [104, 112, 120, 128, 136]], ["A dancer", [160, 164, 172]]] as const), H = r.pick(tall), d = r.pick([1, 1.5, 2, 3]);
          const half = () => {
            // The bounce points of light from the hair and from the shoes, for eyes a little below the top. The shortest ways, found by trying.
            const eye = 0.93 * H, bounce = (from: number) => lowest((y) => Math.hypot(100 * d, y - from) + Math.hypot(100 * d, eye - y), 0, H);
            return bounce(H) - bounce(0);
          };
          return {
            question: `${person} is ${H} cm tall and stands ${d} m in front of a wall. How tall must a mirror on this wall be at least, to show ${person === who ? who : `the ${person.split(" ").slice(1).join(" ")}`} from hair to shoes?`,
            right: { text: `${H / 2} cm`, value: H / 2, why: "The image stands as far behind the glass as the person stands in front. So the glass is halfway to it, and there half the height is enough." },
            wrong: [
              { text: `${H} cm`, value: H, why: "The image is as tall as the person. But it stands behind the glass, twice as far from the eyes. Through a window halfway there, half the height is enough.", mistake: "picture-on-glass", work: [`${H} cm of person need ${H} cm of mirror.`] },
              { text: "It depends: from farther back a smaller mirror would do", value: "distance", why: "Farther back, the image is farther away too. The glass is always halfway between eyes and image, so the distance drops out.", mistake: "step-back" },
            ],
            solution: [`The image seems to stand ${d} m behind the glass, so it is ${2 * d} m from the eyes.`, `The glass is at ${d} m, just halfway.`, `The lines from the eyes to the top and to the bottom of the image are ${H} cm apart at the image, and half of that at the glass: ${H / 2} cm.`],
            sense: `Its lower edge has to hang halfway between the eyes and the floor. Lower down, the mirror would only show the floor.`,
            proof: half,
          };
        }
        const a = r.pick([0.5, 0.8, 1, 1.2, 1.5]), b = r.pick([1.5, 2, 2.4, 2.5, 3, 3.6, 4]), thing = r.pick(["a clock", "a lamp", "a picture", "a door handle"]);
        if (b < 1.4 * a) return null;
        const made = {
          question: `${who} stands ${a} m in front of a mirror. ${capital(thing)} is straight behind ${who}, ${b} m from the mirror. How far from ${who}'s eyes does the image of ${thing.replace(/^a /, "the ")} seem to be?`,
          right: { value: a + b, why: `The image is ${b} m behind the glass, and the glass is ${a} m away: ${b} + ${a} = ${num(a + b)} m.` },
          wrong: [
            { value: b, why: `The image is ${b} m behind the glass. From ${who}'s eyes to the glass it is another ${a} m.`, mistake: "one-part-only", work: [`Behind the glass: ${b} m`] },
            { value: a, why: "The image is not on the glass. It is as far behind it as the thing is in front.", mistake: "picture-on-glass", work: [`The glass is ${a} m away.`] },
            { value: b - a, why: `That is how far ${thing.replace(/^a /, "the ")} itself is from ${who}. Its light goes to the mirror first and then back.`, mistake: "one-part-only", work: [`${b} − ${a} = ${num(b - a)} m`] },
          ],
          typed: { unit: "m", hint: "How far behind the glass is the image? And how far is it from the eyes to the glass?" },
          solution: [`The image is as far behind the glass as ${thing.replace(/^a /, "the ")} is in front: ${b} m.`, `From the eyes to the glass it is ${a} m.`, `Together ${a} + ${b} = ${num(a + b)} m.`],
          sense: `It is also the length of the real way of the light: ${b} m to the mirror and ${a} m back.`,
          proof: () => clock([[0, 0], [0, b]], () => 1) + clock([[0, b], [0, b - a]], () => 1),
        };
        return r.chance(0.4) ? withChoices(made) : made;
      }
      if (level === 2) {
        const [one, other, wall] = r.pick([["a lamp", "your eye", "a mirror on the floor"], ["a candle", "a camera", "a table with a mirror top"], ["a laser", "a detector", "a level mirror"], ["a street lamp", "your eye", "a calm pond"]] as const);
        const the = (thing: string) => thing.replace(/^a /, "the "), small = one === "a street lamp" ? 1 : one === "a lamp" ? 0.5 : 0.1;
        /** Heights that such things really have, in meters. */
        const real = (a: number, b: number) => one === "a street lamp" ? a >= 3 && a <= 9 && b <= 2 : one === "a lamp" ? a <= 3 && b <= 2 : one === "a candle" ? a <= 1 && b <= 1.5 : a <= 1.8 && b <= 1.8;
        if (r.chance(0.5)) {
          const a = r.int(2, 9), b = r.int(2, 9), k = r.pick([1, 2, 3]), W = (a + b) * k, x = a * k;
          if (a === b) return null;
          const [A, B, G] = [a, b, W].map((v) => round(v * small));
          if (!real(A, B)) return null;
          return {
            question: `${capital(one)} is ${A} m above ${wall}, and ${other} is ${B} m above it. Along the surface they are ${G} m apart. How far from the point straight below ${the(one)} does the light touch the surface?`,
            right: { value: x * small, why: `Straight to the image it goes down ${num(A + B)} m, and the surface comes after ${A} of them. So it is ${A}/${num(A + B)} of the way along: ${G} × ${A} / ${num(A + B)} = ${num(x * small)} m.` },
            wrong: [
              { value: (G * B) / (A + B), why: `That is the distance from the point below ${the(other)}. The light touches the surface closer to the one that is lower.`, mistake: "wrong-way-around", work: [`${G} × ${B} / ${num(A + B)} = ${num((G * B) / (A + B))} m`] },
              { value: G / 2, why: "The middle is right only when both are equally high. Here the two angles would not match.", mistake: "one-part-only", work: [`${G} / 2 = ${num(G / 2)} m`] },
              { value: (G * A) / B, why: `You compared ${A} with ${B}. But the ${G} m along belong to the whole way down, ${A} + ${B} = ${num(A + B)} m.`, mistake: "one-part-only", work: [`${G} × ${A} / ${B} = ${num((G * A) / B)} m`] },
            ],
            typed: { unit: "m", hint: "Put a copy of one of them just as far below the surface, and draw a straight line to it. Which share of the way along is done when it crosses the surface?" },
            solution: [
              `Imagine a copy of ${the(other)} ${B} m below the surface. The shortest way there is a straight line.`,
              `On this line the light goes down ${A} m to the surface and then ${B} m more, ${num(A + B)} m in all.`,
              `The line has the same slant all the way. When it crosses the surface, it has gone down ${A} of ${num(A + B)} m. So it has also gone ${A}/${num(A + B)} of the ${G} m along.`,
              `${G} × ${A} / ${num(A + B)} = ${num(x * small)} m.`,
            ],
            sense: `Then ${num(G - x * small)} m are left. The two slopes match: ${num(x * small)} / ${A} = ${num(k)} and ${num(G - x * small)} / ${B} = ${num(k)}.`,
            proof: () => lowest((q) => Math.hypot(q, A) + Math.hypot(G - q, B), 0, G),
          };
        }
        const [up, along, way] = r.pick([[3, 4, 5], [5, 12, 13], [8, 6, 10], [6, 8, 10], [8, 15, 17], [9, 12, 15], [12, 9, 15], [12, 16, 20], [15, 8, 17], [15, 20, 25], [7, 24, 25]] as const), a = r.int(1, up - 1), b = up - a, [A, B, G, L] = [a, b, along, way].map((v) => round(v * small));
        if (!real(A, B)) return null;
        const under = A + Math.hypot(G, B), direct = Math.hypot(G, A - B);
        return {
          question: `${capital(one)} is ${A} m above ${wall}, and ${other} is ${B} m above it. Along the surface they are ${G} m apart. How long is the way that the light takes from ${the(one)} over the surface to ${the(other)}?`,
          right: { value: L, why: `The way is as long as a straight line to the image: ${G} m along and ${A} + ${B} = ${num(A + B)} m down. √(${G}² + ${num(A + B)}²) = ${L} m.` },
          wrong: [
            { value: direct, why: "That is the straight way through the air. The light over the surface has to go down and up again.", mistake: "only-the-least", work: [A === B ? `Straight across: ${G} m` : `√(${G}² + ${num(Math.abs(A - B))}²) = ${num(direct)} m`] },
            { value: under, why: `That way goes straight down first and then to ${the(other)}. It is open, but there a tiny shift already changes its length, so neighbors cancel its light.`, mistake: "all-alike", work: [`${A} + √(${G}² + ${B}²) = ${num(under)} m`] },
          ],
          typed: { unit: "m", hint: "Fold the second half of the way down below the surface. Then the whole way is one straight line." },
          solution: [`Imagine a copy of ${the(other)} ${B} m below the surface. Every way over the surface is as long as a way to this copy.`, `The one that the light takes is the straight line. It goes ${G} m along and ${A} + ${B} = ${num(A + B)} m down.`, `Pythagoras: ${G}² + ${num(A + B)}² = ${num(G * G + (A + B) ** 2, 5)}, and the root is ${L} m.`],
          sense: `Longer than the straight way through the air, ${num(direct)} m, as it must be.`,
          proof: () => { const f = (q: number) => Math.hypot(q, A) + Math.hypot(G - q, B); return f(lowest(f, 0, G)); },
        };
      }
      if (r.chance(0.5)) {
        const [place, hs, ds, Ws, behind] = r.pick([["The rear mirror of a car", [15, 20, 25], [50, 60, 80], [20, 25, 30, 40], "a long building"], ["A shaving mirror on the wall", [15, 20, 25], [40, 50, 60], [2, 2.5, 3], "the wall behind"], ["A mirror in a shop", [40, 50, 60], [100, 150, 200], [6, 8, 9, 12], "the wall behind"]] as const);
        const h = r.pick(hs), d = r.pick(ds), W = r.pick(Ws), D1 = d / 100, all = W + D1, times = fine(all / D1), seen = (h / 100) * times, back = behind === "the wall behind" ? `the wall behind ${who}` : behind;
        return {
          question: `${place} is flat and ${h} cm wide, and it is ${d} cm from ${who}, who looks into it with one eye. It shows ${back}, which is ${W} m from the mirror. How wide a piece of ${behind === "a long building" ? "the building" : "that wall"} can ${who} see in it, in m?`,
          right: { value: seen, why: `The image is ${W} m behind the glass, so ${num(all)} m from the eye. That is ${num(times, 4)} times as far as the glass, so the piece is ${num(times, 4)} times ${h} cm wide: ${num(seen)} m.` },
          wrong: [
            { value: h / 100, why: "That would be a picture painted on the glass. A mirror is a window, and through a window you see a larger piece, the farther away it is.", mistake: "picture-on-glass", work: [`${h} cm = ${num(h / 100)} m`] },
            { value: (2 * h) / 100, why: "Twice the size of the mirror is right only for yourself, because your image is just as far behind the glass as your eyes are in front. This is much farther away.", mistake: "one-part-only", work: [`2 × ${h} = ${2 * h} cm`] },
            { value: ((h / 100) * W) / D1, why: `You compared ${W} m with the ${d} cm. But from the eye to the image it is both together.`, mistake: "one-part-only", work: [`${W} / ${num(D1)} = ${num(W / D1, 4)}`, `${num(W / D1, 4)} × ${num(h / 100)} = ${num((h / 100) * fine(W / D1))} m`] },
          ],
          typed: { unit: "m", hint: "The mirror is a window. How many times as far from the eye as the glass is the image?" },
          solution: [
            `The image stands as far behind the glass as the thing is in front: ${W} m.`,
            `From the eye it is ${num(D1)} m to the glass and ${W} m more to the image, ${num(all)} m in all.`,
            `That is ${num(all)} / ${num(D1)} = ${num(times, 4)} times as far. Lines from the eye through the left and the right edge of the glass are there ${num(times, 4)} times as far apart as at the glass.`,
            `${num(h / 100)} × ${num(times, 4)} = ${num(seen)} m.`,
          ],
          sense: "Come closer to the mirror, and you see more of what is behind you, as at a real window. Only for your own image does the distance make no difference.",
          // How high up may a point be, so that its shortest way still touches the glass at the upper edge?
          proof: () => 2 * solve((y) => lowest((q) => Math.hypot(D1, q) + Math.hypot(W, y - q), 0, y) - h / 200, h / 200, 100),
        };
      }
      const [sum, along, way] = r.pick([[30, 40, 50], [50, 120, 130], [60, 80, 100], [40, 30, 50], [60, 45, 75], [80, 60, 100], [80, 150, 170], [90, 120, 150], [50, 100, Math.hypot(50, 100)], [60, 100, Math.hypot(60, 100)]] as const), a = 5 * r.int(1, sum / 5 - 1), b = sum - a, k = r.pick([1, 2, 5]), middle = Math.hypot(along / 2, a) * k + Math.hypot(along / 2, b) * k;
      const [story, place, second] = r.pick([
        [`${who} walks from a tent to a straight river, fetches water at any point of the bank, and brings it to a campfire`, "The tent", "campfire"],
        ["A horse goes from its stable to a straight river, drinks at any point of the bank, and goes on to a gate", "The stable", "gate"],
        [`${who} runs from a hut to the straight shore of a lake, rinses a pot anywhere along it, and runs on to a boat house`, "The hut", "boat house"],
        ["A robot rolls from its charger to a long straight wall, touches it at any point, and rolls on to a door", "The charger", "door"],
      ] as const), bank = story.includes("wall") ? "wall" : story.includes("shore") ? "shore" : "bank";
      const first = a * k + Math.hypot(along, b) * k;
      if (bank === "wall" && (sum > 60 || k > 1)) return null;
      return {
        question: `${story}. ${place} is ${a * k} m from the ${bank} and the ${second} ${b * k} m, both on the same side. Along the ${bank} they are ${along * k} m apart. How long is the shortest possible way, in m?`,
        right: { value: way * k, why: `Put a copy of the ${second} ${b * k} m behind the ${bank}. The straight line to it goes ${along * k} m along and ${a * k} + ${b * k} = ${sum * k} m across: ${num(way * k, 4)} m.` },
        wrong: [
          { value: Math.hypot(along, a - b) * k, why: `That is the straight way, and it never touches the ${bank}.`, mistake: "one-part-only", work: [a === b ? `Straight there: ${along * k} m` : `√(${along * k}² + ${Math.abs(a - b) * k}²) = ${num(Math.hypot(along, a - b) * k, 4)} m`] },
          { value: first, why: `Straight to the nearest point of the ${bank} is not the best. The second half gets too long.`, mistake: "one-part-only", work: [`${a * k} + √(${along * k}² + ${b * k}²) = ${num(first, 4)} m`] },
          { value: middle, why: `You went over the middle of the ${bank}. That is best only when both ends are equally far from it.`, mistake: "one-part-only", work: [`√(${num((along * k) / 2)}² + ${a * k}²) + √(${num((along * k) / 2)}² + ${b * k}²) = ${num(middle, 4)} m`] },
        ],
        typed: { unit: "m", hint: "This is a mirror problem in disguise. Which line is the mirror?" },
        solution: [
          "There is no light here, but the question is the same as for a mirror: the shortest way from one point to a line and on to a second point.",
          `Put a copy of the ${second} ${b * k} m behind the ${bank}. From any point of the ${bank} it is just as far to the copy as to the ${second} itself.`,
          `The shortest way to the copy is a straight line: ${along * k} m along and ${a * k} + ${b * k} = ${sum * k} m across.`,
          `√(${along * k}² + ${sum * k}²) = ${num(way * k, 4)} m.`,
        ],
        sense: "At the best point the way in and the way out make equal angles, just as light does at a mirror.",
        proof: () => { const f = (q: number) => Math.hypot(q, a * k) + Math.hypot(along * k - q, b * k); return f(lowest(f, 0, along * k)); },
      };
    },
  },
  {
    id: "curved-paths", name: "Curved ways through the air", concept: true,
    spot: "The speed changes little by little: hot and cold air, thick and thin air, or layers in a liquid or a glass fiber. Something seems to be where it is not.",
    teach: [
      "Two people carry a long pole between them, side by side, one on a path and one in deep sand. The one in the sand is slower. So the pole swings around, and the two turn toward the sand, step by step, though nobody meant to turn.",
      "A beam of light is like that pole, only much smaller. If its lower side runs through slower air, the whole beam swings downward. If the lower side runs through faster air, it swings upward. So light always curves toward the slower side. Cold air and thick air are slow. Hot air and thin air are quick.",
      "Is that still the quickest path? Yes. Seen as a whole, the path bulges out into the fast air, stays there longer, and comes back. That is why it curves toward the slow side.",
      "Then there is your eye. It gets only the last few steps of the light, and looks straight back along them. So a thing seems to be where the last stretch points. If the light comes in from above, the thing looks higher than it is.",
    ],
    see: {
      demo: { module: "refraction", params: { angle: 80, index1: 1.01, index2: 1 }, sliders: ["angle", "index1"] },
      guess: "Over a hot road a layer of slightly slower air lies on slightly faster air. Here the two differ by only 1 in 100. Can so small a difference turn a beam back up? Start at 80° and go up one degree at a time.",
      saw: "At 81° it still gets through. At 82° all of it goes back up, as from a mirror. A tiny difference is enough when the light comes in nearly flat. In real air the difference is a few hundred times smaller still, so only light within a fraction of a degree of the road is turned. That is why the wet patch lies far ahead of you and never at your feet.",
    },
    plan: [
      "Find the slow side: colder, thicker, or with the larger index.",
      "The light curves toward the slow side.",
      "Draw the whole path from the thing to the eye.",
      "Draw the last stretch straight back. There the thing seems to be.",
    ],
    say: {
      ask: "Why is there never any water when you get to the wet patch on a hot road?",
      points: ["The patch is light from the sky", "Close to the road the air is hot, and light is quicker there", "Light that comes in nearly flat curves back up to the eye", "The eye looks straight back along the last stretch and sees sky on the road", "Closer by, the light would have to turn too sharply, so the patch moves on"],
      model: "The patch is a piece of sky. Close to the road the air is very hot, and light is a little quicker there. Light that comes down nearly flat curves back up and into my eye. My eye looks straight back along the last stretch and sees sky where the road is. It works only for light that comes in nearly flat, so the patch always stays far ahead of me.",
    },
    step: "When the speed changes little by little",
    make: fromCases({
      1: [
        (r) => {
          const [thing, piece] = r.pick([["the Sun", "first bright edge"], ["the full Moon", "first edge"], ["the planet Venus", "first gleam"]] as const), sea = r.pick(["the sea", "a flat plain", "a wide lake"]);
          return {
            question: `You stand by ${sea} and wait for ${thing} to rise. Now the ${piece} shows above the horizon. Where is ${thing} really at this moment?`,
            right: ["Still below the horizon", "Its light curves around the Earth a little, because the air near the ground is thicker and slower. The eye looks straight back along the last stretch, and that points too high."],
            wrong: [["Just where you see it", "That would be so without air. In the air the light has come along a curve, and your eye knows nothing of that.", "eye-trusts"], ["A little higher than it looks", "It is the other way around. The light comes in more steeply through the thick air than it would on a straight line, so things look too high.", "wrong-way-around"]],
            solution: ["The slow side is the thick air near the ground.", "Light curves toward the slow side, so its path bends downward, around the Earth.", "Its last stretch comes in from a little above the true direction, and the eye looks straight back along it.", `So ${thing} seems higher than it is. At the horizon that makes about half a degree, so it is really still below.`],
            sense: "Half a degree is as much as the Sun or the Moon is wide. So when you see the whole disk stand on the horizon, all of it is still below.",
            because: "Cut the air into level layers and use index times sine at each border. On the way down the index grows, so the light gets steeper from layer to layer. It comes in more steeply than it set out, and the eye looks back along that steeper line.",
          };
        },
        (r) => {
          const [place, walker] = r.pick([["a desert plain in the afternoon", "a traveler"], ["an airport runway in summer", "a worker"], ["a wide salt flat at noon", "a cyclist"], ["a long black parking lot in the sun", "a driver"]] as const);
          return {
            question: `On ${place}, ${walker} sees a shining patch of blue water far ahead. It moves on as one comes closer. What is it?`,
            right: ["Light from the sky that has curved upward in the hot air near the ground", "Close to the hot ground light is quicker, so light that comes in nearly flat curves back up, toward the cooler air and into the eye."],
            wrong: [["A thin layer of water vapor over the ground", "Water vapor is as clear as air. It shines no more than the air in your room.", "heat-is-seen"], ["Real water that dries up before one gets there", "The eye says so, but it only looks straight back along the last stretch of the light. Nothing is there.", "eye-trusts"]],
            solution: ["The ground heats the air just above it. Hot air is thin, and light is a little quicker in it.", "Light curves toward the slow side, and that is up here. So light from the sky dips down and comes up again.", "The eye looks straight back along its last stretch and sees the blue of the sky on the ground."],
            sense: "Take a photo of it. The camera shows the patch too, so it is not in the head. But it is in the wrong place.",
            because: "The patch shows the color of the sky, and trees or cars in it stand upside down. Neither vapor nor heat could do that.",
          };
        },
        (r) => {
          const [source, behind] = r.pick([["a campfire", "the trees behind it seem"], ["a hot barbecue", "the fence behind it seems"], ["a burning candle", "the print on the page behind it seems"], ["the engine of a parked airplane", "the houses behind it seem"], ["a hot radiator", "the flowers on the curtain behind it seem"]] as const);
          return {
            question: `You look across the top of ${source}, and ${behind} to dance and wobble. What are you seeing?`,
            right: ["Light from behind, bent this way and that by streams of hot and cold air", "Hot and cold air pass by all the time. Each stream bends the light a little differently, so the place it seems to come from keeps shifting."],
            wrong: [["The heat itself, as it rises", "Heat has no picture of its own. Without something behind it you would see nothing at all there.", "heat-is-seen"], ["Things that really shake a little as they get warm", "They stand still. Look past the hot air from the side, and nothing moves.", "eye-trusts"]],
            solution: ["The light comes from the things behind, and on its way it crosses warm and cool streams of air.", "It is quicker in the warm ones, so each stream bends it a little.", "The streams move on, and the bends change. The eye looks straight back along the last stretch, which points somewhere else at every moment."],
            sense: "Stars twinkle for the same reason. Their light crosses many kilometers of moving air.",
            because: "Hold a plain white sheet behind the hot air, and the dance is gone, though the heat is still there.",
          };
        },
        (r) => {
          const [low, high, slow] = r.pick([["hot", "cool", "up"], ["cold", "warm", "down"]] as const), where = r.pick(["over a plain", "over a lake", "over a field", "over a long road"]);
          return {
            question: `One still day the air ${where} is ${low} close to the surface and ${high} a few meters up. A beam of light sets off exactly level. Which way does it curve?`,
            right: [slow === "up" ? "Upward, toward the cool air" : "Downward, toward the cold air", "The side of the beam in the cooler air is slower. It falls behind, and the beam swings toward it."],
            wrong: [[slow === "up" ? "Downward, toward the hot air" : "Upward, toward the warm air", "That is the quick side. The quick side of the beam runs ahead, and so the beam swings away from it.", "wrong-way-around"], ["Not at all, light travels in straight lines", "In air that is alike everywhere it does. Here the speed changes from layer to layer, and the straight line is not the quickest.", "shortest-is-quickest"]],
            solution: [`Light is quicker in ${slow === "up" ? "hot" : "warm"} air and slower in ${slow === "up" ? "cool" : "cold"} air.`, `So the slow side is ${slow === "up" ? "above" : "below"} the beam.`, `The beam swings toward its slow side: ${slow === "up" ? "upward" : "downward"}.`],
            sense: slow === "up" ? "This is the case of the hot road, where light from the sky is turned back up." : "This happens over cold water and snow. Then distant shores seem to float in the air.",
            because: `Think of a stack of thin layers, and use index times sine at each border. Toward the ${slow === "up" ? "cool layers above" : "cold layers below"} the index grows, so the beam gets steeper and steeper in that direction.`,
          };
        },
      ],
      2: [
        (r) => {
          const [thing, sea] = r.pick([["a ship", "a cold sea in spring"], ["an island", "an icy fjord"], ["a lighthouse", "a cold lake on a warm day"], ["an iceberg", "the polar sea"]] as const);
          return {
            question: `Over ${sea} the air is coldest just above the water and gets warmer higher up. Far out there is ${thing}. How does it look from the shore?`,
            right: ["Lifted up, above its true place", "The slow side is below, so the light curves downward and comes to the eye from a little above. Looking straight back, the eye puts the thing too high."],
            wrong: [["Sunk down, lower than its true place", "That is the picture over hot ground, where the light curves upward and comes to the eye from below.", "wrong-way-around"], ["Just where it is, only paler", "The layers of air bend its light. The eye cannot know that and takes it for straight.", "eye-trusts"]],
            solution: ["Cold air is thicker, and light is slower in it. So the slow side is down by the water.", "Light curves toward the slow side: its path is a bow that bulges upward.", "It comes in to the eye from slightly above, and the eye looks straight back along that last stretch.", `So ${thing.replace(/^an? /, "the ")} looks lifted. Sometimes one can even see things that lie behind the horizon.`],
            sense: "Sailors have told of ships that sail through the sky. In the cold air of the polar seas it is quite common.",
            because: "It is the hot road turned upside down. There the slow air is above and the sky shows below. Here the slow air is below, and the thing shows above.",
          };
        },
        (r) => {
          const place = r.pick(["In Singapore", "In Nairobi", "In Quito", "On a ship off the coast of Gabon"]);
          return {
            question: `${place}, close to the equator, day and night should last 12 hours each in late March. The air bends sunlight around the Earth a little. What does that do to the time between sunrise and sunset?`,
            right: ["It gets a few minutes longer", "In the morning you see the Sun before it is up, and in the evening you still see it when it has already gone down. Both add to the day."],
            wrong: [["It gets a few minutes shorter", "That would mean that the Sun looks lower than it is. But the light curves toward the thick air below, so the Sun looks too high.", "wrong-way-around"], ["Nothing, because sunrise and sunset shift by the same amount", "They shift by the same amount, but in opposite directions. The sunrise comes earlier, and the sunset later.", "one-part-only"]],
            solution: ["The Sun near the horizon looks about half a degree higher than it is.", "The Sun moves half a degree across the sky in about two minutes.", "In the morning it shows about two minutes early, and in the evening it stays about two minutes longer.", "So the day is about four minutes longer than it would be without air."],
            sense: "Tables of sunrise and sunset take this into account. They use a little over half a degree.",
            because: "Seen from space, light that grazes the Earth is bent around it. So at every moment slightly more than half of the ground lies in the light, and every place spends more than half of its time there.",
          };
        },
        (r) => {
          const [who, what] = r.pick([["people talking in a boat", "every word"], ["a radio on the far shore", "the music"], ["a dog on the other side", "the barking"]] as const);
          return {
            question: `On a calm evening the air just above a lake is cool, and the air higher up is still warm. From far across the water you hear ${who} remarkably well. Sound is slower in cool air, and it obeys least time too. What happens?`,
            right: ["The sound curves down toward the cool air and comes back to the water", "Sound that would have been lost in the sky swings toward its slow side, which is below. So more of it reaches you."],
            wrong: [["The water makes the sound stronger", "Water has no sound of its own to add. More of the sound that is there comes your way.", "surface-adds"], ["The sound curves up into the warm air, because there it can travel faster", "The quick side of a wave runs ahead, so the wave swings away from it, toward the slow side below.", "wrong-way-around"]],
            solution: ["The rule of the quickest path holds for sound as for light.", "Sound is slower in cool air, so the slow side is down by the lake.", "The waves swing toward the slow side. Sound that set off a little upward comes back down.", `So ${what} that would have gone up and away is bent back to your ear.`],
            sense: "At noon, with hot ground and cool air above, it is the other way around, and voices carry badly.",
            because: "The upper part of the wave runs ahead in the warm air, so the front of the wave tips over forward and heads down toward the water.",
          };
        },
        (r) => {
          const [thing, top] = r.pick([["a white van", "roof"], ["a truck", "roof"], ["a palm tree", "crown"], ["a camel", "head"]] as const);
          return {
            question: `Far away on a hot flat road you see ${thing}, and below it a second one that stands on its ${top}. How does the upside-down one come about?`,
            right: ["Light that dips down to the hot air curves back up, as if from a mirror", `Two paths lead to the eye. On the lower one, light from the ${top} comes in from farther below, so the ${top} seems to be at the bottom.`],
            wrong: [["There must be a film of water on the road that acts as a mirror", "The road is dry. Hot air does the same as a mirror when light comes in nearly flat.", "heat-is-seen"], ["Only one path can be the quickest, so one of the two pictures is just imagined", "Both paths are real, and a camera shows both pictures. Each of them is flat among its own neighbors.", "only-the-least"]],
            solution: ["Light reaches the eye by two ways: one nearly straight through the air, and one that dips down near the hot road.", "On the second one the light curves back up, toward the cooler, slower air.", "It comes to the eye from below, and the eye looks straight back along it. So it sees a second picture under the first.", "As in a mirror on the floor, what is high up appears low down in this picture."],
            sense: "A calm lake shows the same: trees on the shore stand on their heads in the water.",
            because: `Follow two rays from the ${top} and from the bottom. Like at a mirror, the one from higher up comes in to the eye at the steeper angle from below.`,
          };
        },
      ],
      3: [
        (r) => {
          const [thing, shape] = r.pick([["the Sun", "a round disk"], ["the full Moon", "a round disk"]] as const), place = r.pick(["over the sea", "over a wide plain", "seen from an airplane"]);
          return {
            question: `Close to the horizon the air lifts things more, the lower they stand: right at the horizon by about 0.55°, and half a degree higher up by about 0.45°. What does ${thing}, ${shape}, look like just before it sets ${place}?`,
            right: ["Flattened, wider than it is tall", "Its lower edge is lifted more than its upper edge. So the two come closer together, while the width stays the same."],
            wrong: [["Stretched, taller than it is wide", "That would need the upper edge to be lifted more. But the upper edge shines through less of the thick air.", "wrong-way-around"], ["As round as ever, only higher up", "That would be true if the whole disk were lifted alike. The lower edge is lifted more.", "one-part-only"]],
            solution: ["The light from the lower edge comes through more thick air than the light from the upper edge.", "So the lower edge is lifted by about 0.55° and the upper edge by about 0.45°.", "The disk is about 0.5° tall. It loses 0.1° of that, so it looks only about 0.4° tall.", "To the left and right nothing pushes the edges together, so it stays 0.5° wide."],
            sense: "Look at photos of sunsets over the sea. The Sun really is an oval in them, about a fifth lower than it is wide.",
            because: "Imagine rows of lights at equal steps in height. After the lifting, the low rows are crowded together. A disk painted on these rows is pressed flat from below.",
          };
        },
        (r) => {
          const [from, to] = r.pick([["Japan", "Hawaii"], ["Turkey", "Canada"], ["Alaska", "Spain"], ["Indonesia", "Kenya"]] as const);
          return {
            question: `The waves of an earthquake in ${from} are picked up in ${to}. In the rock below us they get faster, the deeper it is. Which way did the first waves to arrive take?`,
            right: ["A bow that dips deeper into the Earth than the straight line does", "Down there they are quicker. A detour through fast rock costs meters but saves time, as for the dog on the sand."],
            wrong: [["The straight line through the Earth, since it is the shortest", "It is the shortest, but not the quickest. A little deeper the waves run faster, and that is worth a detour.", "shortest-is-quickest"], ["A bow that stays closer to the surface, where the rock is less pressed together", "There the waves are slower, so that way would be longer and slower too.", "wrong-way-around"]],
            solution: ["The first waves are those on the quickest path, and the quickest path stays longer where the going is fast.", "Fast rock lies deep. So the path goes down more steeply than the straight line and dips below it.", "In between, the waves curve toward their slow side, and that is back up to the surface."],
            sense: "The times of arrival at many stations tell how fast the rock is at each depth. This is how we know the inside of the Earth.",
            because: "Cut the Earth into shells and use index times sine at each border. Going down, the waves come into faster shells and lean over more and more, until they run level. Then they come up again in the same way.",
          };
        },
        (r) => {
          const [setting, slow, thing] = r.pick([["In some glass fibers the glass is slowest along the middle and gets quicker, little by little, toward the outside", "middle", "ray of light"], ["In the ocean, sound is slowest about 1 km down. Above and below that layer it is quicker", "slow layer", "call of a whale"], ["In a tank with carefully stacked liquids light is slowest halfway up, and quicker above and below", "slow layer", "beam of light"]] as const);
          return {
            question: `${setting}. A ${thing} sets off along the ${slow}, but slightly aslant. What happens to it?`,
            right: [`It is bent back to the ${slow} again and again, and weaves along it`, "Wherever it strays, the slow side is the one it came from. So it always swings back."],
            wrong: [["It is drawn out into the quicker part and gets lost there", "A wave does not turn to where it could run faster. It swings toward its slow side.", "wrong-way-around"], ["It goes straight on until it hits something", "That would be so if the speed were the same everywhere. Here one side of it is always slower than the other.", "shortest-is-quickest"]],
            solution: [`It starts aslant, so it soon leaves the ${slow}.`, `Now the side toward the ${slow} runs slower than the other side.`, "It swings toward the slow side, comes back, crosses over, and on the other side the same thing happens.", `So it stays near the ${slow} for the whole way.`],
            sense: "The calls of large whales have been heard more than a thousand kilometers away, through the slow layer of the ocean.",
            because: "Use index times sine. Moving outward the index falls, so the sine must grow. When it reaches 1, the path runs along the layers, and it can only turn back.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE);
          return {
            question: `${who} imagines a planet whose air gets thinner with height so quickly that light, sent off level, curves down more strongly than the ground does. What would one see, standing on such a planet?`,
            right: ["There is no horizon: the ground seems to rise on all sides, like the inside of a bowl", "Light from places far around the curve still comes to the eye, and it comes in from above. So the eye puts these places higher and higher."],
            wrong: [["The horizon is closer than on the Earth, and the ground seems to fall away", "That would need light that curves upward, away from the ground, as over a hot road.", "wrong-way-around"], ["The same as on any ball of that size, because the ground is where it is", "The ground is where it is, but you see it by light that came along curves. The eye takes them for straight lines.", "eye-trusts"]],
            solution: ["The slow side is the thick air at the ground, so light curves downward.", "Here it curves even more than the ground. So light from beyond the usual horizon is led around to you.", "It comes in from above the level line, and the eye looks straight back along it.", "The farther away a place is, the higher it seems. The ground looks like a bowl, with you at the bottom."],
            sense: "On the Earth light curves only about a sixth as strongly as the ground, so we do have a horizon. It is only a little farther away than without air.",
            because: "Measure everything against rays of light instead of rulers. The rays bend down more than the ground, so compared with them the ground bends up.",
          };
        },
      ],
    }),
  },
  {
    id: "equal-times", name: "To focus, make all the ways equal",
    spot: "Light or sound from one point comes together at another: a dish, an oval ceiling, a lens. Or you must find out how much glass makes two ways equal.",
    teach: [
      "Some friends want to arrive at a restaurant at the same moment, from the same house, on different roads. The one with the longest road takes a car, the others walk or take a detour. It works only if every road takes the same time. A focus is such a meeting: thousands of ways, one time.",
      "With one kind of material everywhere, equal times mean equal lengths. Mark two points on paper, 8 cm apart, and look for all the places where the two distances add up to 10 cm: 5 and 5, 4 and 6, 3 and 7. They lie on an oval. Bend a mirror into this shape, and every way from one point over the mirror to the other is 10 cm long.",
      "With glass you have a second way to do it. The straight way through the middle of a lens is too short. So put glass there. A piece of glass with n = 1.5 and a thickness of 2 cm counts as 3 cm of air, so it makes the way seem 1 cm longer. Every centimeter of glass adds the part of n above 1, here half a centimeter.",
    ],
    see: {
      demo: { plot: "lensdelay" },
      guess: "Light starts 30 cm in front of a lens. Set the focal length to 12 cm. One curve shows how much longer the way over the edge is, the other how much time is saved there because the glass is thinner. At which distance of the screen do the two cancel? Start at 30 cm and move it.",
      saw: "At 20 cm the sum lies flat on zero, over the whole width of the lens. All the ways take the same time, and there the image is sharp. At 25 cm the light over the edge is already 0.7 trillionths of a second early. That is more than 350 waves of green light.",
    },
    plan: [
      "Pick two ways from the start to the meeting point, the easiest ones, such as the middle and the edge.",
      "Write down the length of each, stretch by stretch.",
      "Glass counts n times. In place of air, each centimeter of it adds n − 1 centimeters.",
      "Set the two totals equal and solve for what is asked.",
    ],
    say: {
      ask: "Why is a satellite dish curved just the way it is, and not flat like a mirror on the wall?",
      points: ["The waves come from far away, as one straight front", "All of them should meet at the receiver in step", "So every way, over the middle or over the edge, must be equally long", "A flat plate would send the waves back side by side, and they would never meet"],
      model: "The waves from the satellite arrive as one flat front. To give a strong signal, everything that hits the dish has to reach the receiver at the same moment. So the way over the middle and the way over the edge must be equally long. A wave that reaches the edge sooner needs a longer way from there. The curve of the dish arranges that for every point. A flat plate would just send the waves straight back.",
    },
    step: "Make every path equally quick",
    make: (r, level): Made | null => {
      const who = r.pick(PEOPLE);
      if (level === 1) {
        if (r.chance(0.55)) {
          const [room, sound] = r.pick([["A hall has an oval ceiling, an ellipse", "a whisper"], ["An oval room has bare stone walls", "a whisper"], ["An old subway station has an oval vault", "a quiet voice"], ["A museum has an oval dome", "the ticking of a watch"]] as const);
          const a = r.int(4, 14), b = r.int(8, 24), c = r.not(4, 22, [a, b]), d = a + b - c;
          if (d < 3) return null;
          const made = {
            question: `${room}. What starts at one of its two special points, such as ${sound}, meets again at the other one. One way goes ${a} m up to the stone and then ${b} m on to the second point. Another way goes ${c} m to the stone. How many meters are left on this second way?`,
            right: { value: d, why: `All the ways are equally long: ${a} + ${b} = ${a + b} m. So ${a + b} − ${c} = ${d} m are left.` },
            wrong: [
              { value: b, why: "The second halves are not alike. It is the whole way that is always the same, both halves together.", mistake: "one-part-only", work: [`${b} m as on the first way`] },
              { value: c, why: `That would be right only for a way over the very middle. The whole way must be ${a + b} m, and ${c} + ${c} is not.`, mistake: "one-part-only", work: [`${c} m up and ${c} m down`] },
              { value: b + c - a, why: "You kept the difference the same. What stays the same is the sum of the two halves.", mistake: "wrong-way-around", work: [`${b} − ${a} = ${num(b - a)}`, `${c} ${b - a < 0 ? "−" : "+"} ${Math.abs(b - a)} = ${num(b + c - a)}`] },
            ].filter((w) => w.value > 0),
            typed: { unit: "m", hint: "For everything to arrive together, what must be the same for all the ways?" },
            solution: ["The sound meets again at one point because it arrives at one moment. So all the ways are equally long.", `The first way is ${a} + ${b} = ${a + b} m long.`, `The second one must be ${a + b} m as well. After ${c} m there are ${a + b} − ${c} = ${d} m left.`],
            sense: `It is the pencil on the string: one piece gets ${c > a ? "longer" : "shorter"}, and the other one gets just as much ${c > a ? "shorter" : "longer"}.`,
            // Lay the oval out on the ground and measure the second distance on it.
            proof: () => { const long = (a + b) / 2, e = (Math.max(Math.abs(a - long), Math.abs(c - long)) + long) / 2, x = ((c - long) * long) / e, y = Math.sqrt((long * long - e * e) * (1 - (x / long) ** 2)); return Math.hypot(e - x, y); },
          };
          return r.chance(0.4) ? withChoices(made) : made;
        }
        const deep = r.pick([5, 8, 10, 12, 15, 20, 25]), f = deep + r.pick([20, 25, 30, 35, 40, 45, 55, 60]), [dish, wave] = r.pick([["A satellite dish", "radio waves from the satellite"], ["The mirror of a solar cooker", "sunlight"], ["A round dish for listening to birds", "the song of a bird far away"], ["The dish of a radio telescope model", "radio waves from space"]] as const);
        return {
          question: `${dish} is ${deep} cm deep. The point where ${wave} meet${/waves/.test(wave) ? "" : "s"} is ${f} cm above the middle of the dish, higher than its rim. How far is it from the rim to this point?`,
          right: { value: f + deep, why: `A wave that hits the middle goes ${deep} cm farther down and then ${f} cm up. One that hits the rim must have just as long a way from there: ${f + deep} cm.` },
          wrong: [
            { value: f, why: `That is the distance from the middle. But the wave to the middle first has to go ${deep} cm deeper, and the wave at the rim has to make up for that.`, mistake: "one-part-only", work: [`${f} cm from every point of the dish`] },
            { value: f - deep, why: "That is only how much higher the point is than the rim. The way from the rim goes at a slant, so it is longer.", mistake: "wrong-way-around", work: [`${f} − ${deep} = ${f - deep} cm`] },
          ],
          typed: { unit: "cm", hint: "Start counting when the wave is level with the rim. How far does it still go over the middle? And over the rim?" },
          solution: ["The wave comes from far away, straight down, as one level front. Start counting when it is level with the rim.", `Over the middle: ${deep} cm down to the bottom of the dish, and ${f} cm up to the meeting point. That is ${f + deep} cm.`, `At the rim it is reflected at once. All ways must be equally long, so from there it is also ${f + deep} cm.`],
          sense: "Farther than from the middle. The rim gets the wave first, so its way afterwards must be the longer one.",
          // The rim lies on the curve h² = 4 f x, which is the shape a dish must have.
          proof: () => { const h = Math.sqrt(4 * f * deep); return Math.hypot(h, f - deep); },
        };
      }
      if (level === 2) {
        if (r.chance(0.5)) {
          const [name, n] = r.pick([["window glass", 1.5], ["plexiglass", 1.49], ["heavy glass", 1.7], ["heavy glass", 1.8], ["a clear gel", 1.33], ["sapphire", 1.77], ["a clear plastic", 1.6], ["diamond", 2.42]] as const), extra = r.pick(name === "diamond" ? [0.5, 1, 1.42] : [1, 1.5, 2, 2.4, 3, 4, 4.5, 6]), t = extra / (n - 1);
          return {
            question: `Two ways lead through the air from one point to another. One of them is ${extra} mm longer. How thick a plate of ${name} (n = ${n}) must stand in the shorter one, so that light takes the same time on both?`,
            right: { value: t, why: `Each millimeter of it counts as ${n} mm of air, so it adds ${num(n - 1)} mm. For ${extra} mm you need ${extra} / ${num(n - 1)} = ${num(t)} mm.` },
            wrong: [
              { value: extra / n, why: `A plate of that thickness counts as ${extra} mm of air. But it also takes the place of ${num(extra / n)} mm of air that were there before.`, mistake: "one-part-only", work: [`${extra} / ${n} = ${num(extra / n)} mm`] },
              { value: extra * (n - 1), why: `You multiplied by the part above 1. Check it: ${num(extra * (n - 1))} mm of the plate would add only ${num(round(extra * (n - 1) ** 2))} mm.`, mistake: "wrong-way-around", work: [`${extra} × ${num(n - 1)} = ${num(extra * (n - 1))} mm`] },
              { value: extra, why: `A plate ${extra} mm thick does not lengthen the way by ${extra} mm. It stands where air was, and only the part of n above 1 is added.`, mistake: "shortest-is-quickest", work: [`${extra} mm are missing, so ${extra} mm of plate`] },
            ],
            typed: { unit: "mm", hint: "The plate stands where there was air before. How much does one millimeter of it add?" },
            solution: ["Count everything in millimeters of air.", `One millimeter of the plate counts as ${n}. But it takes the place of one millimeter of air. So it adds ${n} − 1 = ${num(n - 1)}.`, `The shorter way needs ${extra} mm more: t × ${num(n - 1)} = ${extra}.`, `t = ${extra} / ${num(n - 1)} = ${num(t)} mm.`],
            sense: n < 2 ? "Thicker than the difference of the ways, because each millimeter adds less than a millimeter." : "With such a slow material a thinner plate is enough.",
            proof: () => solve((q) => clock([[0, 0], [0, q], [0, 100]], (y) => (y < q ? 1 / n : 1)) - (100 + extra), 0.001, 99),
          };
        }
        const [gap, L] = r.pick([[6, 10], [8, 10], [24, 26], [12, 20], [16, 20], [30, 34], [16, 34], [24, 30], [18, 30], [40, 50], [10, 26], [14, 50], [40, 58], [42, 58]] as const), outside = r.chance(0.5), top = Math.sqrt(L * L - gap * gap) / 2;
        if (outside) return {
          question: `${who} draws an oval with two pins ${gap} cm apart and a string of ${L} cm, tied to both pins and pulled tight by a pencil. How far from the nearer pin is the pencil when it is on the straight line through both pins, beyond one of them?`,
          right: { value: (L - gap) / 2, why: `The string goes from the far pin past the near one to the pencil and back. The ${gap} cm between the pins are covered once, and the rest, ${L - gap} cm, goes out and back.` },
          wrong: [
            { value: L - gap, why: "That is what is left of the string. But it goes out to the pencil and back again.", mistake: "stopped-early", work: [`${L} − ${gap} = ${L - gap} cm`] },
            { value: L / 2, why: "That is where the pencil would be from each pin if it stood just as far from both.", mistake: "one-part-only", work: [`${L} / 2 = ${num(L / 2)} cm`] },
            { value: (L + gap) / 2, why: "That is the distance from the farther pin. The nearer one is asked.", mistake: "stopped-early", work: [`(${L} + ${gap}) / 2 = ${num((L + gap) / 2)} cm`] },
          ],
          typed: { unit: "cm", hint: "Follow the string from one pin to the pencil and on to the other pin. Which piece is covered twice?" },
          solution: [`The string is always ${L} cm long: distance to one pin plus distance to the other.`, `On the line through the pins the pencil is x from the near pin and x + ${gap} from the far one.`, `x + x + ${gap} = ${L}, so 2 x = ${L - gap} and x = ${num((L - gap) / 2)} cm.`],
          sense: `Check: ${num((L - gap) / 2)} + ${num((L + gap) / 2)} = ${L} cm.`,
          proof: () => solve((x) => x + Math.abs(x + gap) - L, 0, L),
        };
        return {
          question: `An oval hall is ${gap} m from one special point to the other. Every way from the first point over the ceiling to the second is ${L} m long. How high above the line between the two points is the ceiling, right over the middle?`,
          right: { value: top, why: `Over the middle both halves are ${num(L / 2)} m long. Each is the long side of a right triangle with ${num(gap / 2)} m along the floor, so the height is ${num(top)} m.` },
          wrong: [
            { value: L / 2, why: "That is the slanted way from one point up to the ceiling. The height is the upright side of the triangle.", mistake: "stopped-early", work: [`${L} / 2 = ${num(L / 2)} m`] },
            { value: (L - gap) / 2, why: "That is how far the oval reaches beyond each special point along the floor, not how high it is.", mistake: "one-part-only", work: [`(${L} − ${gap}) / 2 = ${num((L - gap) / 2)} m`] },
            { value: Math.sqrt(L * L - gap * gap), why: "You used the whole way and the whole distance. The triangle over the middle has only half of each.", mistake: "one-part-only", work: [`√(${L}² − ${gap}²) = ${num(2 * top)} m`] },
          ],
          typed: { unit: "m", hint: "Over the middle the two halves of the way are equally long. Draw the right triangle under one of them." },
          solution: [`All the ways are ${L} m long. Over the middle both halves are alike, ${num(L / 2)} m each.`, `Along the floor each half covers ${num(gap / 2)} m.`, `Pythagoras: the height is √(${num(L / 2)}² − ${num(gap / 2)}²) = √${num((L * L - gap * gap) / 4, 4)} = ${num(top)} m.`],
          sense: `The straight way between the points is ${gap} m, so the way over the ceiling is ${L - gap} m longer.`,
          proof: () => solve((h) => 2 * Math.hypot(gap / 2, h) - L, 0, L),
        };
      }
      if (r.chance(0.5)) {
        const s = r.pick([10, 12, 15, 20, 24, 30, 40]), h = r.pick([2, 3, 4, 5]), same = r.chance(0.5), s2 = same ? s : r.pick([10, 12, 15, 20, 24, 30, 40]), n = r.pick([1.5, 1.6, 1.7, 1.8]);
        if (h > s / 3 || h > s2 / 3) return null;
        const w1 = round(Math.hypot(s, h), 5), w2 = round(Math.hypot(s2, h), 5), extra = Number((w1 + w2 - s - s2).toFixed(4)), t = extra / (n - 1);
        if (extra < 0.15 || t > 2) return null;
        return {
          question: `${who} wants all the light from a small lamp to meet at one point ${s + s2} cm away. A thin lens stands between them, ${s} cm from the lamp${same ? ", just halfway" : ` and ${s2} cm from the point`}. It is ${h} cm from its middle to its edge, where the glass (n = ${n}) runs out to nothing. How thick must the glass be in the middle, in cm?`,
          right: { value: t, why: `Over the edge the way is ${num(w1, 5)} + ${num(w2, 5)} − ${s + s2} = ${num(extra)} cm longer. Each centimeter of glass adds ${num(n - 1)}, so ${num(extra)} / ${num(n - 1)} = ${num(t)} cm.` },
          wrong: [
            { value: extra, why: "That is how much longer the way over the edge is. The glass takes the place of air, so each centimeter of it makes up for only a part of that.", mistake: "stopped-early", work: [`${num(w1, 5)} + ${num(w2, 5)} − ${s + s2} = ${num(extra)} cm`] },
            { value: extra / n, why: `Glass counts ${n} times, but the air it replaces counts once. So only ${num(n - 1)} for each centimeter is gained.`, mistake: "one-part-only", work: [`${num(extra)} / ${n} = ${num(extra / n)} cm`] },
            { value: (w1 - s) / (n - 1), why: "You looked only at the way from the lamp to the lens. The second half, down to the point, is longer over the edge as well.", mistake: "one-part-only", work: [`${num(w1, 5)} − ${s} = ${num(w1 - s)}`, `${num(w1 - s)} / ${num(n - 1)} = ${num((w1 - s) / (n - 1))} cm`] },
          ],
          typed: { unit: "cm", hint: "Find the way over the edge with Pythagoras, once on each side. How much longer is it than the way through the middle?" },
          solution: [
            "All the ways must take the same time. Compare the one through the middle with the one over the edge.",
            `Over the edge: √(${s}² + ${h}²) + √(${s2}² + ${h}²) = ${num(w1, 5)} + ${num(w2, 5)} = ${num(w1 + w2, 5)} cm.`,
            `Straight through the middle it is ${s + s2} cm, so ${num(extra)} cm are missing there.`,
            `The glass stands where air was. Each centimeter of it adds ${n} − 1 = ${num(n - 1)}.`,
            `Thickness: ${num(extra)} / ${num(n - 1)} = ${num(t)} cm.`,
          ],
          sense: "A few millimeters up to a few centimeters is what a magnifying glass looks like. A wider lens would have to be much thicker.",
          proof: () => solve((q) => clock([[0, 0], [0, s - q / 2], [0, s + q / 2], [0, s + s2]], (y) => (Math.abs(y - s) < q / 2 ? 1 / n : 1)) - clock([[0, 0], [h, s], [0, s + s2]], () => 1), 0.01, 9.9),
        };
      }
      const [half, deep, thing] = r.pick([[40, 10, "A satellite dish"], [60, 15, "A satellite dish"], [30, 5, "A solar cooker"], [50, 12.5, "A solar cooker"], [60, 20, "A solar cooker"], [20, 4, "A dish for recording birds"], [30, 10, "A dish for recording birds"], [100, 20, "A radio dish"], [120, 30, "A radio dish"], [150, 25, "A radio dish"], [200, 40, "A radio dish"], [90, 27, "A satellite dish"], [45, 9, "A satellite dish"], [6, 2.5, "The mirror of a headlight"], [8, 3.2, "The mirror of a headlight"], [5, 2, "The mirror of a flashlight"], [3, 1.2, "The mirror of a flashlight"]] as const), k = r.pick([1, 1, 1.2, 1.5, 0.8]), H = round(half * k), X = round(deep * k), f = (H * H) / (4 * X);
      const lamp = thing.startsWith("The mirror");
      return {
        question: `${thing} is ${num(2 * H)} cm across and ${num(X)} cm deep, and curved so that all the ways are equally long. How far from its middle ${lamp ? "must the tiny lamp sit, so that the light leaves as one straight beam" : thing === "A solar cooker" ? "does the sunlight meet" : "do the waves from far away meet"}? Count in cm.`,
        right: { value: f, why: `Over the middle: ${num(X)} + f. Over the rim: √(${num(H)}² + (f − ${num(X)})²). Setting them equal gives ${num(H)}² = 4 × ${num(X)} × f, so f = ${num(f)} cm.` },
        wrong: [
          { value: ((2 * H) ** 2) / (4 * X), why: `You used the full width. In the triangle at the rim stands the distance from the middle to the rim, ${num(H)} cm.`, mistake: "one-part-only", work: [`${num(2 * H)}² / (4 × ${num(X)}) = ${num(((2 * H) ** 2) / (4 * X))} cm`] },
          { value: (H * H) / (2 * X), why: "Both sides of the equation have a term with f in it: 2 f x on one side and −2 f x on the other. Together they make 4 f x.", mistake: "one-part-only", work: [`${num(H)}² / (2 × ${num(X)}) = ${num((H * H) / (2 * X))} cm`] },
          { value: (X * X) / (4 * H), why: "The two lengths changed places. A flat dish, with a small depth, must have its meeting point far away.", mistake: "wrong-way-around", work: [`${num(X)}² / (4 × ${num(H)}) = ${num((X * X) / (4 * H))} cm`] },
        ],
        typed: { unit: "cm", hint: "Call the distance f. Start when the wave is level with the rim, and write down the way over the middle and the way over the rim." },
        solution: [
          `${lamp ? "Light can run its way backward, so ask where a straight beam from far away would meet. " : ""}Call the distance f, and start counting when the wave is level with the rim.`,
          `Over the middle: ${num(X)} cm down and f back up, together f + ${num(X)}.`,
          `Over the rim: a slanted way, ${num(H)} cm to the side and f − ${num(X)} up. That is √(${num(H)}² + (f − ${num(X)})²).`,
          `The two must be equal. Square both sides, and the root is gone: f² + 2 × ${num(X)} × f + ${num(X)}² = ${num(H)}² + f² − 2 × ${num(X)} × f + ${num(X)}².`,
          `f² and ${num(X)}² stand on both sides and cancel. Bring the 2 × ${num(X)} × f from the right over to the left, and it is there twice: 4 × ${num(X)} × f = ${num(H)}².`,
          `f = ${num(H * H, 6)} / ${num(4 * X)} = ${num(f)} cm.`,
        ],
        sense: `Check it: over the middle ${num(f + X, 4)} cm, over the rim √(${num(H)}² + ${num(Math.abs(f - X), 4)}²) = ${num(Math.hypot(H, f - X), 4)} cm.`,
        proof: () => solve((q) => q + X - Math.hypot(H, q - X), 0.01, 5000),
      };
    },
  },
  {
    id: "flat-among-neighbors", name: "Not the least, but flat", concept: true,
    spot: "Light takes a way that is not the quickest of all, or several ways at once. Or you must judge whether a path is one that light takes.",
    teach: [
      "Hike over hills in thick fog. You see nothing, but your feet tell you something. On a slope every step to one side takes you up or down. At the very bottom of a hollow a small step changes nothing you could feel. On the very top it is just the same. So your feet cannot tell the lowest place from the highest one, but they can tell flat from slanted.",
      "Light tests its paths like that. Take a path and shift it a little. Does the time change right away, longer to one side and shorter to the other? Then the path lies on a slope, and light does not come along it. Does the time stay almost as it was, whichever way you shift? Then the path is flat, and light uses it.",
      "How flat is flat? Go away from the best place by one step, and the time grows by some tiny amount. Go two steps, and it grows by four times that. Ten steps, a hundred times. So right at the place itself the loss is as good as nothing, and that holds for a whole little bundle of neighbors.",
      "There can be several flat places. A lamp over a lake has two: the straight way, and the way over the water. Light goes along both, though one of them takes longer.",
    ],
    see: {
      demo: { plot: "mirrorpath" },
      guess: "Set the lamp and the eye to 1 m. The best bounce point is then in the middle, at 2 m. Read the length there. How much longer is the way at 2.1 m, and how much longer at 3 m, ten times as far off? Will it be ten times as much?",
      saw: "In the middle the way is 4.472 m long. At 2.1 m it is 4.473, only 1 mm more. At 3 m it is 4.576, about 104 mm more. Ten times as far off costs about a hundred times as much. That is what flat means.",
    },
    plan: [
      "Pick the one path you want to test.",
      "Shift it a little to one side, then to the other. How does the time change?",
      "Longer on one side, shorter on the other: a slope. Light does not take it.",
      "Hardly any change on both sides: flat. Light takes it, even if other paths are quicker.",
      "Near a flat place, twice the shift costs four times the time.",
    ],
    say: {
      ask: "If light always takes the quickest way, why can I see a lamp in a mirror at all? The straight way is quicker.",
      points: ["Least time is not quite the right word", "What counts is that close neighbors take almost the same time", "The straight way is flat among its neighbors", "The way over the one right spot of the mirror is flat among its own neighbors too"],
      model: "Because it does not have to be the quickest of all. Light takes every path whose close neighbors take almost the same time. The straight way is like that. But the way over one certain spot of the mirror is like that too: move the spot a little, and the length hardly changes. So light comes along both, and I see the lamp twice.",
    },
    step: "Least time, or just flat?",
    make: fromCases({
      1: [
        (r) => {
          const [lamp, mirror] = r.pick([["a lighthouse", "the calm water of the bay"], ["a street lamp", "a big puddle"], ["the evening star", "a still pond"], ["a candle", "a polished table"], ["the headlights of a car", "a wet road without wind"]] as const);
          return {
            question: `You see ${lamp} directly, and once more in ${mirror}. The way over the surface is longer. Why does light come along it all the same?`,
            right: ["Because close neighbors of this way take almost the same time", "A way need not be the quickest of all. It only has to be flat among its own neighbors, and this one is."],
            wrong: [["Because both ways take exactly the same time", "They do not. The way over the surface is a detour, and so it takes longer.", "only-the-least"], ["Because light goes over every spot of the surface alike, near and far", "Then the whole surface would shine alike. You see the light in one place only, so one way is special.", "all-alike"]],
            solution: ["Compare the way over the surface with its neighbors, not with the straight way.", "Shift the spot where the light touches the surface by a little. One half of the way gets longer, the other half shorter by just as much.", "So the time hardly changes. The way is flat, and light takes it."],
            sense: "The picture in the surface is paler, because much of the light is lost there. But it is as sharp as the lamp itself.",
            because: "The straight way and the way over the surface do not lie side by side. One of them cannot spoil the other, just as two valleys in different places both have a bottom.",
          };
        },
        (r) => {
          const [off1, cost] = r.pick([[1, 0.01], [2, 0.04], [1, 0.02], [3, 0.1]] as const), k = r.pick([2, 3, 4, 5, 10].filter((q) => q * off1 <= 10)), who = r.pick(["A dog", "A lifeguard", "A runner"]);
          return {
            question: `${who} takes the quickest way over sand and water to a goal. Going into the water ${off1} m beside the best place costs ${cost} seconds. About how much does it cost to go in ${k * off1} m beside it?`,
            right: [`About ${many(cost * k * k, "second")}`, `Near the lowest point the loss grows with the square of the distance. ${k} times as far off costs ${k} × ${k} = ${k * k} times as much.`],
            wrong: [[`About ${many(cost * k, "second")}`, `That would be a steady slope. But at the best place the curve is flat, and it gets steeper the farther you go.`, "even-growth", [`${cost} × ${k} = ${num(cost * k)}`]], [`Still about ${cost} seconds, because near the best place nothing changes`, "Nothing changes for very small shifts. Farther out the curve rises, and faster and faster.", "one-part-only"]],
            solution: ["At the best place the curve of the time is flat, like the bottom of a bowl.", `From there it rises with the square of the distance: twice as far off, four times the loss.`, `${k * off1} m is ${k} times as far as ${off1} m, so the loss is ${k} × ${k} = ${k * k} times as large.`, `${k * k} × ${cost} = ${many(cost * k * k, "second")}.`],
            sense: "So a tiny mistake costs practically nothing, and a large one costs dearly.",
            because: "The slope itself grows evenly from zero as you move away. Moving out by equal steps adds more and more each time: 1, 3, 5, 7, and these add up to the squares 1, 4, 9, 16.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE);
          return {
            question: `${who} walks over hills in thick fog. At one spot, a small step in any direction hardly changes the height at all. What can ${who} be sure of?`,
            right: ["The spot is flat. It may be a bottom, but just as well a top", "The feet notice only whether the ground slants. Bottom and top feel the same."],
            wrong: [["It is the lowest spot of the whole country", "There may be deeper hollows elsewhere, and on a hilltop it would feel just the same.", "only-the-least"], ["It is on an even slope, for there a small step changes the height only a little", "On an even slope half the step gives half the height, however small the step is. On flat ground the change shrinks much faster: half the step, only a quarter of the height.", "even-growth"]],
            solution: ["On a slope a step to one side takes you up, and a step to the other side takes you down.", "Only where the ground is flat does a small step change nothing.", "That happens at the bottom of a hollow, on top of a hill, and on the saddle of a pass.", "Light tests its paths in the same way. It notices flat, and not lowest."],
            sense: "This is why the exact rule for light says flat, though the name of the rule says least.",
            because: "If the ground slanted at all, a small step the right way would lower you by a share of the step. To rule that out it is enough that the slant is zero, on a top as well as in a hollow.",
          };
        },
      ],
      2: [
        (r) => {
          const who = r.pick(PEOPLE), mirror = r.pick(["A small strongly curved mirror is built into an oval room, so that it touches the oval wall at one point", "In an oval room a strongly curved hollow mirror just touches the wall at one point"]);
          return {
            question: `${mirror} and lies inside the oval everywhere else. A lamp stands at one special point of the oval, and ${who} at the other. The way over the touching point is longer than all its neighbors on this mirror. Does ${who} see the lamp there?`,
            right: ["Yes, because around that point the length is flat", "A shift to either side makes the way a little shorter, but at first by hardly anything. That is all light needs."],
            wrong: [["No, because light never takes the longest way", "Light does not compare long and short. It only matters that close neighbors take almost the same time.", "only-the-least"], ["Yes, but only because light takes every way over a mirror", "Then the lamp would show at every spot of it. It shows at this one spot, because only here do the neighbors agree.", "all-alike"]],
            solution: ["Over the oval wall all the ways are equally long.", "The mirror touches the oval at one point and lies inside it elsewhere. So its other ways are shorter, like a string that hangs loose.", "The way over the touching point is the longest, the top of a hill. And on top of a hill it is flat.", "Flat is what counts. Light bounces there, and the two angles match."],
            sense: "For the two angles it makes no difference how strongly the mirror is curved. Only its direction at that point matters.",
            because: "Right at the touching point the mirror and the oval wall have the same direction, and the wall is known to send the light from one special point to the other.",
          };
        },
        (r) => {
          const thing = r.pick(["a crinkled sheet of foil", "a wavy old shop window", "a dented car door", "a pond with gentle waves"]);
          return {
            question: `At night you see one and the same street lamp at three different spots on ${thing}. What does that tell you about the ways of the light?`,
            right: ["Over this surface there are three ways that are flat among their neighbors", "Every such way brings light, and each one shows the lamp in its own direction."],
            wrong: [["Only one of them is the quickest, so the other two cannot be real", "A camera shows all three. A way need not be the quickest, only flat among its neighbors.", "only-the-least"], ["Light comes over every spot, and three of them are just a little brighter", "In between there is no lamp at all, not even a weak one. There the ways of neighbors differ too much.", "all-alike"]],
            solution: ["A curved surface can have several spots where the two angles match.", "At each of them a small shift hardly changes the length of the way.", "So there are three flat ways, and light comes along all of them. Each shows the lamp where its last stretch points."],
            sense: "On moving water the spots wander, melt together and split again. That is the glitter of lamps on a pond.",
            because: "The length over such a surface goes up and down like a landscape. A landscape can have several hollows and tops, and each of them is flat.",
          };
        },
        (r) => {
          const off = r.pick(["20 cm", "a hand's width", "half a step"]), who = r.pick(PEOPLE);
          return {
            question: `${who} sees a lamp in a mirror. The way over a spot ${off} beside the right one is only 1 cm longer. Light would need only about 30 trillionths of a second more. Why is no lamp to be seen there?`,
            right: ["Because there a tiny shift already changes the length, so neighbors arrive out of step", "The way lies on a slope. It is not the extra time itself that counts, but how quickly it changes from one neighbor to the next."],
            wrong: [["Because it takes longer, and light always takes the quicker way", "The way over the whole mirror takes longer than the straight one, and still you see the lamp in it. Longer alone is no reason.", "only-the-least"], ["It is there, only a little paler", "Look closely: there is nothing. A slope makes the neighbors cancel completely.", "all-alike"]],
            solution: ["Test the way over that spot: shift it by a little.", "The two angles do not match there. So one half gets longer faster than the other half gets shorter.", "The way changes by many waves within a millimeter or two. Neighbors arrive out of step and cancel.", "At the right spot the change is zero, and a whole patch of neighbors arrives together."],
            sense: "One centimeter is about 20,000 waves of light. For light that is a lot.",
            because: "Cover the right spot with a coin. The lamp is gone, though all the other spots are as open as before. So they had not brought any of its light.",
          };
        },
        (r) => {
          const [d, best] = r.pick([["0.4 seconds", "37"], ["half a second", "42"], ["0.3 seconds", "31"]] as const);
          return {
            question: `A dog's best time to the ball is ${best} seconds, and going into the water 1 m beside the best place costs it 0.01 seconds. You film it, and it arrives only ${d} later than that. Can you conclude that it went into the water within a few centimeters of the best place?`,
            right: ["No, it may well have been several meters off", "Near the best place the time hardly changes. So a time that is nearly perfect still leaves a wide range of places."],
            wrong: [["Yes, a time so close to the best one means a place so close to the best one", "That would be so on a steady slope. Here the curve is flat, and meters cost only fractions of a second.", "even-growth"], ["Yes, for with any other place it would not be the quickest way at all", "It was not the quickest way. It was a little slower, and near a flat place many ways are only a little slower.", "only-the-least"]],
            solution: ["Near its lowest point the time grows with the square of the distance.", "One meter off costs a hundredth of a second, so ten meters cost about a whole second.", `A loss of ${d} fits a place some 5 to 7 m off.`, "The time tells little about the place, just because the curve is flat there."],
            sense: "It is good news for the dog. It need not find the best place exactly.",
            because: "Read it from the graph of the lesson: draw a level line a little above the lowest point. It cuts the curve in two places that lie many meters apart.",
          };
        },
      ],
      3: [
        (r) => {
          const n = r.pick([1.5, 1.33]), below = n === 1.5 ? "glass" : "water", air = r.pick([0.6, 0.75, 0.8, 0.9]), flat = r.chance(0.3), off = [0.3, 0.35, 0.4, 0.45, 0.5, 0.55, 0.6, 0.65, 0.7].filter((s) => s < air && Math.abs(air - n * s) >= 0.06);
          const inside = flat ? round(air / n, 2) : r.pick(off), gain = round(n * inside, 4), diff = air - gain, near = Math.abs(diff) < 0.02;
          const verdict = near ? "It is already in the right place" : diff > 0 ? "Back the other way" : "Farther the same way";
          const others = ["It is already in the right place", "Back the other way", "Farther the same way"].filter((v) => v !== verdict);
          const why = (v: string): [string, string, string] => v === "It is already in the right place"
            ? [v, `One stretch grows and the other one shrinks, but not by the same time. ${num(Math.abs(diff))} cm of air are left over for each centimeter.`, "one-part-only"]
            : v === "Back the other way"
              ? [v, `You compared the centimeters, ${air} and ${inside}. But one in the ${below} counts ${n} times.`, "shortest-is-quickest"]
              : [v, near ? "Gain and loss are equal, so there is nothing to win on either side." : `That would make the way even slower. Each centimeter costs ${air} and saves only ${num(gain)}.`, "wrong-way-around"];
          return {
            question: `A path of light goes from air into ${below} with n = ${n}. You shift the crossing point by 1 cm to the right. The stretch in air gets ${air} cm longer, and the stretch in the ${below} gets ${inside} cm shorter. Where does the light really cross?`,
            right: [verdict, near ? `In time, ${inside} cm of ${below} count as ${n} × ${inside} = ${num(gain)} cm of air, as much as the ${air} cm lost. Nothing changes, so the place is flat.` : `In time, ${inside} cm of ${below} count as ${n} × ${inside} = ${num(gain)} cm of air. The shift costs ${air}, so it ${diff > 0 ? "loses" : "wins"} ${num(Math.abs(diff))} cm in all.`],
            wrong: others.map(why),
            solution: [
              "Compare times, not centimeters. Count everything in centimeters of air.",
              `The air stretch grows by ${air}. The ${below} stretch shrinks by ${inside}, and that counts ${n} times: ${n} × ${inside} = ${num(gain)}.`,
              near ? `${air} lost and ${num(gain)} won: practically no change. So the path is flat among its neighbors, and light takes it.` : diff > 0 ? `${air} lost and only ${num(gain)} won. Moving right makes it slower, so the better place lies to the left.` : `Only ${air} lost and ${num(gain)} won. Moving right makes it quicker, so the better place lies farther right.`,
            ],
            sense: `These numbers are the sines of the two angles. Flat means 1 × ${air} = ${n} × sin θ₂, which is Snell's rule.`,
            because: `By Snell's rule the light that leaves the air at the sine ${air} must go on at the sine ${air} / ${n} = ${num(air / n)}. Here the path has ${inside}${near ? ", which agrees" : diff > 0 ? ", so it leans over too little in there" : ", so it leans over too much in there"}.`,
          };
        },
        (r) => {
          const [mirror, who] = [r.pick(["A mirror on the wall ends 30 cm before the spot where the two angles would match", "A mirror was cut off a hand's width before the spot where the two angles would match", "The part of a mirror with the matching bounce point is covered with black tape"]), r.pick(PEOPLE)];
          return {
            question: `${mirror}. Of all the ways over what is left of it, the one over its edge is the quickest. Does ${who} see the lamp at the edge?`,
            right: ["No, for at the edge the time is not flat", "Move the spot inward, and the time grows at once. The edge is only the end of a slope, not the bottom of a bowl."],
            wrong: [["Yes, because it is the quickest way that is left", "Quickest is not what counts. A path must be flat among its neighbors, and this one is not.", "only-the-least"], ["Yes, for every bit of mirror sends some of the lamp's light", "Every bit does, but neighbors on a slope arrive out of step and cancel.", "all-alike"]],
            solution: ["The time over the mirror is a bowl, and its bottom lies at the matching spot. That spot is gone.", "What is left of the mirror lies on the wall of the bowl. The edge is its lowest place.", "But there the wall is slanted. Shift the spot inward a little, and the time changes at once.", "So no bundle of neighbors arrives together, and no lamp is seen."],
            sense: "In daily life you know it well: step aside, and the lamp slides out of the mirror over its edge and is gone.",
            because: "At the edge the angles do not match, and the old rule of equal angles already says that no ray goes that way. All one can find with good instruments is an extremely faint glow at the edge.",
          };
        },
        (r) => {
          const k = r.pick([2, 3, 4, 10]);
          return {
            question: `A lamp and your eye are both 1 m from a mirror, and you look at the lamp almost straight in it. A bounce point that is 1 mm off makes the way longer by a millionth of a meter, about 2 waves of light. How many waves is it if the point is ${k} mm off?`,
            right: [`About ${2 * k * k} waves`, `The extra length goes with the square of the shift: ${k} × ${k} = ${k * k} times 2 waves.`],
            wrong: [[`About ${2 * k} waves`, "That would be an even slope. Around the best point the extra length grows with the square.", "even-growth", [`2 × ${k} = ${2 * k}`]], ["Still about 2 waves, for all ways near the best one are equally long", "Only for the very closest neighbors is that nearly true. A few millimeters are already many waves.", "all-alike"]],
            solution: ["At the best point the length is flat, so the extra length starts from nothing.", "It grows with the square of the shift: twice as far, four times as much.", `For ${k} mm it is ${k} × ${k} = ${k * k} times as much as for 1 mm: ${k * k} × 2 = ${2 * k * k} waves.`],
            sense: "Only within about half a millimeter is the difference less than half a wave. So only a tiny patch of the mirror really shows you the lamp.",
            because: `By Pythagoras each half of the way is √(1² + x²) m long. For a small x that is 1 + x²/2, so both halves together are longer by x². With x = ${k} thousandths of a meter this gives ${k * k} millionths of a meter.`,
          };
        },
        (r) => {
          const name = r.pick(["an oval mirror", "a dish pointed at a star"]);
          return {
            question: `With ${name}, light meets at a focus. There all the ways over the mirror take exactly the same time. Which of these ways does the light use?`,
            right: ["All of them, because every one is flat among its neighbors", "If all the times are equal, shifting any path changes nothing at all. So no path is left out."],
            wrong: [["Only the one over the middle, because one way has to be the quickest", "None of them is quicker than the others. There is no reason to prefer one.", "only-the-least"], ["None, because light needs one quickest way to follow", "Light needs no single quickest way. It needs neighbors that agree, and here all of them do.", "only-the-least"]],
            solution: ["Test any way over the mirror: shift its spot a little.", "The new way takes the same time as the old one, since all of them take the same time.", "So every way is flat, and light comes along all of them.", "That is why a focus is so bright: the light of the whole mirror arrives at one point, in step."],
            sense: "At a flat mirror only a patch of a millimeter brings the light. Here the whole mirror does.",
            because: "Cover any part of such a mirror, and the focus gets a little darker, wherever the covered part lies. So every part had been bringing light.",
          };
        },
      ],
    }),
  },
  {
    id: "neighbors-in-step", name: "Why it works: neighbors in step", concept: true,
    spot: "The question asks why light keeps to one path, what a hole or a cover changes, or why sound goes around corners and light does not.",
    teach: [
      "Think of a crowd that claps. If all clap at the same moment, it is a bang. If everybody claps a little later than the neighbor, it is an even rustle, and nothing stands out. Light on its many ways is like that crowd. Every way brings its wave to your eye, and what counts is whether the waves come at the same moment.",
      "Near the flat place the ways are almost equally quick. So their waves come in step, and they add up to something strong. On a slope each way is a bit slower than the one beside it. For every wave that comes up there is another one, a little to the side, that comes down at that moment. The two cancel. That is why nothing is left of those ways, and it looks as if light had never tried them.",
      "So a ray is not a thing that flies along a line. It is what remains when all the other ways have cancelled each other. Take away the ways that do the cancelling, with a tiny hole, and light appears where there was none before.",
      "How wide is the bundle that counts? It reaches out to where the way is half a wave longer. For light in a room that is about a millimeter. With longer waves it is wider: for sound it is as wide as a door.",
    ],
    see: {
      demo: { plot: "patharrows" },
      guess: "The first curve shows the wave of each path, the second one adds them up from the left. Set the shortness of the waves to 0.5 and see where the total climbs. Then set it to 2, so that the waves are four times as short. Will the part that matters become four times as narrow?",
      saw: "It gets only half as wide: the paths that are less than half a wave late reach out to 1 at first, and then to 0.5. The extra length grows with the square of the distance, so waves four times as short make the bundle half as wide. Outside of it the curve flips up and down, and the total hardly moves.",
    },
    plan: [
      "Find the flat place. Around it lies the bundle of ways whose waves arrive in step.",
      "Ask what is open and what is blocked. Does the whole bundle get through?",
      "If the opening is many waves wide, the neighbors cancel everything off to the side, and a sharp ray is left.",
      "If it is only about one wave wide, nothing cancels, and the light spreads out.",
    ],
    say: {
      ask: "How can light find the quickest path without trying the others first?",
      points: ["In a sense the light does go by every path", "Each path brings a wave to the end", "Near the flat place the waves arrive in step and add up", "Everywhere else neighbors arrive out of step and cancel", "So what is left looks like a single chosen path"],
      model: "It does not choose at all. A wave goes along every possible path. Near the quickest one the neighbors take almost the same time, so their waves arrive in step and add up. Everywhere else a path has a neighbor whose wave comes half a beat later, and the two cancel. What is left looks as if the light had picked one path in advance.",
    },
    step: "But how does it know?",
    make: fromCases({
      1: [
        (r) => {
          const [source, from, to] = r.pick([["a laser pointer", "0.05 mm", "0.01 mm"], ["a laser pointer", "0.02 mm", "0.005 mm"], ["a green laser", "0.04 mm", "0.01 mm"]] as const);
          return {
            question: `You shine ${source} through a very fine slit onto a wall. Then you narrow the slit from ${from} to ${to}. What happens to the stripe of light on the wall?`,
            right: ["It gets wider and paler", "The slit is now only ten or twenty waves wide. Fewer neighbors are left to cancel the light that goes off to the sides."],
            wrong: [["It gets thinner, like the slit", "That is true for wide openings. A slit of so few waves no longer cuts out a ray. It lets the light spread.", "narrow-is-sharp"], ["It disappears, because light does not fit through any more", "Less light gets through, but it does get through. The wavelength is no thickness that has to fit.", "light-as-ball"]],
            solution: ["A wave of visible light is about 0.0005 mm long. Even at first the slit is no more than about a hundred waves wide.", "What keeps a beam narrow is that the ways off to the side cancel each other.", "The narrower the slit, the fewer ways are left to cancel, so light gets farther to the sides."],
            sense: "The stripe is also paler, since less light comes through and it is spread over more of the wall.",
            because: "To the side, the two edges of the slit differ in their distance to the wall. Only when they differ by about a whole wave does the light cancel, and with a narrower slit that takes a larger angle.",
          };
        },
        (r) => {
          const [sound, place] = r.pick([["a friend talking", "the next room"], ["a radio", "the kitchen"], ["someone humming", "the bathroom"], ["a guitar", "the hall"]] as const);
          return {
            question: `The door to ${place} is open. You stand beside it, not in front. You hear ${sound} in there, but you see nothing of it. Sound waves here are about 1 m long, light waves half a thousandth of a millimeter. What makes the difference?`,
            right: ["For sound the door is about one wave wide, so the sound spreads out. For light it is more than a million waves wide", "Ways off to the side cancel only when the opening is many waves wide. For light it is, for sound it is not."],
            wrong: [["Sound can take every way, but light is only allowed the quickest one", "Both follow the same rule. In both cases neighbors that arrive out of step cancel. Only the wavelengths differ.", "only-the-least"], ["Light is too fast to turn the corner, like a ball thrown hard", "Speed is not the reason. Radio waves are just as fast as light, and long ones go around houses and hills.", "light-as-ball"]],
            solution: ["Compare the opening with the wavelength.", "Sound: 1 m of door for waves of 1 m. That is one wave, so nothing cancels off to the side.", "Light: about 1 m of door for waves of 0.0005 mm. That is two million waves, so everything off to the side cancels.", "So sound comes around the corner, and light keeps to straight lines."],
            sense: "Low notes with their long waves get around corners better still. From a party far away you hear mostly the bass.",
            because: "With a slit as fine as its own waves, light does spread out like the sound at the door. And very high notes, with waves of a few centimeters, are already much weaker beside the door.",
          };
        },
        (r) => {
          const [from, to] = r.pick([["a lamp", "your eye"], ["a star", "a telescope"], ["a candle", "a camera"]] as const);
          return {
            question: `Waves go from ${from} to ${to} on every possible way, even on the most crooked ones. Why does the light then seem to come along one straight line?`,
            right: ["Because only near the straight line do the waves of neighboring ways arrive in step", "They add up there. On all the crooked ways each wave has a neighbor that cancels it."],
            wrong: [["Because the waves on the crooked ways arrive too late to be seen", "They would arrive only a tiny bit later, and the light goes on shining all the time. Late is no problem, out of step is.", "only-the-least"], ["Because all ways count, but the straight one is the average of them", "It is no average. The crooked ways cancel among themselves and leave nothing behind.", "all-alike"]],
            solution: ["The straight line is the quickest way, and there the time is flat.", "So a small bundle of ways around it takes almost the same time. Their waves arrive in step and add up.", "Take a crooked way. The ones beside it are quicker on one side and slower on the other, so their waves are out of step.", "Those waves cancel, and the bundle around the straight line is all that is left."],
            sense: "Cover just this bundle, with a hand or a board, and the light is gone, though all the crooked ways are still open.",
            because: "Were the crooked ways to count, light would come around the edge of every wall, and there would be no shadows.",
          };
        },
        (r) => {
          const n = r.pick(["half", "a third", "three quarters"]), who = r.pick(PEOPLE);
          return {
            question: `${who} sees a small lamp in a wide mirror, and covers ${n} of the mirror with cardboard. The spot where the two angles match stays free, with a hand's width around it. How does the lamp look now?`,
            right: ["Just as before", "The bundle of ways that arrive in step is only about a millimeter wide, and it is still open. The covered ways had cancelled each other anyway."],
            wrong: [["Paler, because light from so many spots is missing", "Those spots did send waves. But the waves of neighboring spots cancelled, so nothing that you saw is missing.", "all-alike"], ["Only a part of the lamp can still be seen", "The picture is not spread over the glass. It lies behind the mirror, and you see it through the free part.", "picture-on-glass"]],
            solution: ["The light you see comes over a tiny patch around the matching spot.", "All other spots lie on a slope. Their waves cancel among neighbors.", "The cover takes away only such spots, so nothing changes."],
            sense: "The other way around it is dramatic: a coin on the matching spot, and the lamp is gone.",
            because: "From the picture of a lamp in its middle you can never tell how large a mirror is. If the far parts added light, large mirrors would show brighter lamps than small ones.",
          };
        },
      ],
      2: [
        (r) => {
          const [long, short, much] = r.pick([["red light to blue light", "blue light", "a bit"], ["radio waves to light", "light", "very much"], ["a low hum to a high whistle", "the whistle", "much"]] as const);
          return {
            question: `Around the quickest way lies a bundle of ways whose waves arrive in step. Now you go from ${long}. What happens to the width of this bundle?`,
            right: [`It gets ${much} narrower`, "With shorter waves a smaller extra length is already half a wave. So the ways fall out of step sooner."],
            wrong: [[`It gets ${much} wider`, "It is the long waves that forgive a detour. For short ones even a tiny detour is half a wave.", "wrong-way-around"], ["It stays the same, because the quickest way is the same", "The way in the middle is the same. How far its neighbors stay in step depends on the wavelength.", "one-part-only"]],
            solution: ["The bundle reaches out to where a way is half a wave longer than the quickest one.", `${capital(short)} has the shorter waves, so half a wave is a smaller detour.`, "So the bundle ends closer to the middle.", "It does not shrink evenly: waves four times as short make it half as wide."],
            sense: "This is why light, with its tiny waves, seems to run along thin lines, and why sound seems to be everywhere in a room.",
            because: "In the extreme case of waves with no length at all, only the one exact path would be left. That is a ray in geometry.",
          };
        },
        (r) => {
          const hours = r.pick(["an hour", "a whole night", "a week"]);
          return {
            question: `Light so faint that only one photon at a time crosses the room falls on a hole hardly wider than a wave. Behind it is a photographic plate. What is on the plate after ${hours}?`,
            right: ["Single dots, spread over a wide area, as bright light would spread there", "Each photon arrives at one place. But how likely each place is follows from all the ways through the hole, and they lead to all sides."],
            wrong: [["Dots only straight behind the hole, for a single photon flies straight on", "That is how a ball would do it. For a photon too, every way through the hole counts, and none of the sideways ones is cancelled.", "light-as-ball"], ["A thin sharp line, because each photon has only one way", "A sharp line needs many neighbors that cancel everything beside it. Here they have been taken away.", "narrow-is-sharp"]],
            solution: ["Every photon arrives whole, as a single dot.", "Where it may arrive follows from the arrows of all the ways through the hole.", "Behind so fine a hole no direction is cancelled, so all of them are possible.", "Dot after dot, the same wide spread builds up that bright light makes at once."],
            sense: "Dimming the light makes the dots rarer, not weaker, and it does not change the pattern.",
            because: "Bright light is nothing but many photons. If each of them kept straight on, their sum could not spread out either, and that is what we see it do.",
          };
        },
        (r) => {
          const [what, wave] = r.pick([["A radio link", "waves of 10 cm"], ["A radio link", "waves of 3 cm"], ["A link between two mountain huts", "radio waves of 5 cm"]] as const);
          return {
            question: `${what} uses ${wave} over 20 km. A new house does not touch the straight line, it only comes within 2 m of it. Still the signal gets weaker. A light beam along the same line would not be bothered. Why?`,
            right: ["For such long waves the bundle that arrives in step is many meters wide, and the house cuts into it", "The signal is brought by the whole bundle, not by the line alone. For light the bundle is only about 10 cm wide here."],
            wrong: [["The waves are so thick that they brush against the house", "A wavelength lies along the way and has no thickness. What is wide is the bundle of ways that count.", "light-as-ball"], ["The house makes the straight way longer, so it is not the quickest any more", "The straight line is still free and still the quickest. But it does not work alone.", "only-the-least"]],
            solution: ["The waves arrive in step on all ways that are less than half a wave longer than the straight one.", "With waves of centimeters over 20 km, such ways reach many meters to the side in the middle.", "The house blocks a part of them, and their share of the signal is missing.", "Light waves are about 100,000 times as short, so their bundle is a few hundred times as narrow."],
            sense: "Builders of radio links keep a wide tube free around the line, and not only the line itself.",
            because: "Take a detour of 10 m to the side in the middle of 20 km. By Pythagoras each half gets longer by 10² / 20,000 m, half a centimeter, and both together by 1 cm. For waves of 3 to 10 cm that is less than half a wave, so this way still helps.",
          };
        },
        (r) => {
          const [who, tool] = [r.pick(PEOPLE), r.pick(["a needle hole in foil", "the gap between two razor blades", "a fine scratch in a blackened glass"])];
          return {
            question: `${who} wants to make the thinnest possible ray of light in a dark room, and uses ${tool}, narrower and narrower. What will ${who} find?`,
            right: ["At first the spot on the wall shrinks, but from a certain width on it grows again", "A wide opening cuts out a ray. A very narrow one takes away the neighbors that keep the ray together."],
            wrong: [["The spot shrinks with the opening, down to a ray as thin as one likes", "So it seems with doors and windows. But near the size of a wave the light opens like a fan.", "narrow-is-sharp"], ["The spot shrinks until, at the width of one wave, all light is stopped", "Even through such a fine opening light passes. It goes out to all sides and is faint.", "light-as-ball"]],
            solution: ["Two things make the spot wide: the width of the opening, and the spreading of the waves.", "A narrower opening makes the first smaller and the second larger.", "So somewhere in between lies the thinnest spot. For a wall some meters away it is about a millimeter wide.", "An endlessly thin ray does not exist. It takes a whole bundle to make one."],
            sense: "A pinhole camera has a tiny hole in place of a lens. Whoever builds one finds out that there is one best size for it: with a finer hole the picture gets blurred again.",
            because: "The bundle that arrives in step is itself about a millimeter wide in a room. An opening smaller than that cuts into the bundle, and what is left no longer behaves like a ray.",
          };
        },
      ],
      3: [
        (r) => {
          const who = r.pick(PEOPLE);
          return {
            question: `At a certain part of a mirror, far from the matching spot, the waves of neighboring strips arrive in turn up, down, up, down. ${who} scratches the silver off every second strip, just those that arrive "down". What happens?`,
            right: ["Light from the lamp now reaches the eye over this part of the mirror", "The strips that are left all arrive in step, so they add up. Before, the scratched strips had cancelled them."],
            wrong: [["Nothing, because light does not go over this part of the mirror", "It did go there all the time. It only cancelled itself, and now half of the cancelling waves are gone.", "only-the-least"], ["It stays dark, and the matching spot gets darker as well, since there is less mirror", "The matching spot is untouched. And here less mirror gives more light, because what is gone was working against the rest.", "all-alike"]],
            solution: ["Waves arrive over this part too, but every strip has a neighbor that arrives half a wave later.", "Together they cancel. That is why this part looks dark.", "Take away all those that arrive \"down\". What remains arrives \"up\" every time.", "Now the waves add up, and light comes from a place where no equal angles are to be found."],
            sense: "A music disc does this for you. Its fine rows send light to your eye from places where a plain mirror would be dark, and each color comes from its own place.",
            because: "Count with +1 and −1: ten strips give +1 −1 +1 −1 and so on, which is 0. Without the minus strips it is 5. Removing silver took away only minus signs.",
          };
        },
        (r) => {
          const what = r.pick(["Light goes from a small lamp to a point on a wall", "Sound goes from a small loudspeaker to a microphone", "Radio waves go from a sender to a receiver"]);
          return {
            question: `${what}. In between you put up a screen with cut-out rings. Its solid rings block just those ways whose waves would arrive about half a wave late. The rest is open. How strong is what arrives, compared with no screen at all?`,
            right: ["Stronger than without the screen", "The blocked ways had been working against the others. Without them, everything that arrives is in step."],
            wrong: [["Weaker, because half of the ways are blocked", "Less wave gets through in all. But what counts at this point is whether the parts help each other, and now they do.", "all-alike"], ["Just the same, because the straight way is still open", "The straight way does not work alone. All the open ways are added up.", "only-the-least"]],
            solution: ["Without the screen, waves arrive over all ways, some up and some down. Most of them cancel.", "The rings take away those that arrive down.", "All that is left arrives up, so the total is larger than before.", "The screen gathers the waves at this point, like a lens without any glass."],
            sense: "Such ring screens are really used, for example to focus X-rays, for which there are hardly any lenses.",
            because: "As numbers: the rings give +1 −1 +1 −1 and so on, and that adds up to about ½. The plus signs alone add up to several.",
          };
        },
        (r) => {
          const spot = r.pick(["a dark place on the wall", "a place on the wall where no light arrives"]), who = r.pick(PEOPLE);
          return {
            question: `Light falls through two very fine slits side by side onto a wall. ${who} finds ${spot} and then closes one of the slits. What happens at that place?`,
            right: ["It gets brighter", "The two waves had cancelled each other there. Now one of them comes alone, and nothing takes it away."],
            wrong: [["It stays dark, since now even less light comes through", "Less light comes through in all, but at this place the second slit had been working against the first.", "all-alike"], ["It stays dark, because no straight way leads there from the open slit", "Behind a very fine slit light spreads out to all sides, so it does get there.", "only-the-least"]],
            solution: ["Each slit alone sends light to that place, for fine slits spread it everywhere.", "With both open, the two ways differ by half a wave there. One comes up while the other comes down, and the sum is nothing.", "Close one slit, and the other wave arrives alone. The place is no longer dark."],
            sense: "Two open doors can let in less than one. No picture of light as little balls can explain that.",
            because: "Two arrows of length 1 that point in opposite directions give a total of 0. Cover one of them, and a total of 1 is left.",
          };
        },
        (r) => {
          const [small, big] = r.pick([["10 cm", "20 cm"], ["20 cm", "2 m"], ["15 cm", "60 cm"], ["1 m", "5 m"]] as const);
          return {
            question: `At the focus of a telescope all the ways over its mirror arrive in step. A tiny step beside the focus, the ways from the left and the right edge begin to differ. How does the bright spot of a mirror ${big} wide compare with that of a mirror ${small} wide?`,
            right: ["It is smaller", "Ways from edges farther apart fall out of step sooner when you go to the side. So the light cancels closer to the focus."],
            wrong: [["It is larger, because the mirror is larger", "The spot is no small copy of the mirror. It ends where the ways from the two edges cancel.", "wrong-way-around"], ["It is of the same size, only brighter, since every focus is a point", "It would be a point if waves had no length. The spot has a size, and the width of the mirror decides it.", "one-part-only"]],
            solution: ["At the focus itself all the ways take the same time.", "A little to the side, the way from one edge gets longer and the way from the other edge shorter.", "When the edges are far apart, this difference grows quickly and soon reaches a whole wave. There the light cancels.", "So a wide mirror makes a small spot. That is why wide telescopes see finer detail."],
            sense: "It is the fine slit in another dress. The narrower the opening, the wider the light spreads.",
            because: "Take a mirror hardly wider than a wave. All the ways over it are equally long to every place, so its light goes everywhere. Wider mirrors must therefore end up with smaller spots.",
          };
        },
      ],
    }),
  },
  {
    id: "adding-arrows", name: "Add the arrows, then square",
    spot: "Several paths each give an arrow, or a wave, and you are asked for the chance, or how bright it gets.",
    teach: [
      "You go for a walk and take one step for every path: always one meter, but in the direction in which the arrow of that path points. At the end nobody asks how many steps you took. The only thing that counts is how far you are from where you began. The chance goes with the square of that distance.",
      "Ten steps straight ahead: you are 10 m away, and 10 × 10 is 100. Five steps ahead and five back: you are at the start, and the chance is 0, though you took ten steps as well. Three steps east and four steps north: 5 m away, which makes 25.",
      "Which way does an arrow point? It is like the hand of a clock that turns once around for every wave. A path that is a whole wave longer points the same way again. Half a wave longer, and it points the opposite way. A quarter of a wave is a quarter turn.",
      "So never square the single arrows and add the squares. That would be like counting the steps. Add first, square last.",
    ],
    see: {
      demo: { widget: "arrowrow" },
      guess: "Take 10 arrows and set the angle between neighbors to 0°. How strong is the total, if one alone counts as 1? Then turn the angle up. At how many degrees will the total be nothing for the first time?",
      saw: "In step they reach 10 far, and the strength is 100. At 36° the chain closes and the total is nothing, because 10 × 36° is one full turn. With only 5 arrows it takes 72°. The more paths there are, the sooner a small difference makes them cancel.",
    },
    plan: [
      "Give every path an arrow. How far has it turned? Once around for each whole wave of extra length.",
      "Lay the arrows head to tail. Opposite ones cancel, and arrows at a right angle need Pythagoras.",
      "Measure from the first tail to the last head. That is the total arrow.",
      "Square it, once, at the very end.",
    ],
    say: {
      ask: "Two paths lead to a detector. Each alone gives 100 clicks an hour. With both open there are none at all. How can two hundred turn into nothing?",
      points: ["Clicks cannot be added, arrows can", "Each path gives an arrow of the same length", "Here the paths differ by half a wave, so the arrows point in opposite directions", "Their sum is zero, and zero squared is zero", "At other places the arrows agree, and there one gets 400"],
      model: "The clicks do not add up. The arrows do. Each path gives an arrow, and here one path is half a wave longer, so its arrow points the opposite way. Head to tail they lead back to the start, the total is zero, and the square of zero is zero. Nothing has been lost, though. At other places the two arrows agree, and there come 400 clicks instead of 200.",
    },
    step: "An arrow for every path",
    before: { lesson: "vectors", what: "laying arrows head to tail, and Pythagoras for a right angle" },
    make: (r, level): Made | null => {
      /** How strong waves with these phases are together, watched over one full cycle: twice the average of the square. */
      const watched = (waves: readonly (readonly [size: number, turns: number])[]) => {
        let sum = 0;
        for (let i = 0; i < 360; i++) sum += waves.reduce((t, [size, turns]) => t + size * Math.cos((i + 0.5) * D - 2 * Math.PI * turns), 0) ** 2;
        return sum / 180;
      };
      if (level === 1) {
        const n = r.int(2, 20), what = r.pick(["Neighboring paths", "Paths over the middle of a mirror", "Paths through a lens"]);
        if (r.chance(0.5)) {
          const p = r.pick([0.0001, 0.0002, 0.0005, 0.001, 0.002]), all = p * n * n;
          if (all > 0.5 || n < 3) return null;
          return {
            question: `${what} lead a photon to a detector, ${n} of them, and all their arrows point the same way. With only one of them open, the photon arrives with a chance of ${num(p)}. What is the chance with all ${n} open?`,
            right: { value: all, why: `The total arrow is ${n} times as long, and its square ${n} × ${n} = ${n * n} times as large. ${n * n} × ${num(p)} = ${num(all)}.` },
            wrong: [
              { value: p * n, why: `You added the chances. What adds up is the arrows, and the chance goes with the square of their total.`, mistake: "added-chances", work: [`${n} × ${num(p)} = ${num(p * n)}`] },
              { value: p, why: "That is one path alone. The others bring their arrows too.", mistake: "one-part-only", work: [`Still ${num(p)}`] },
              { value: n * n, why: `${n * n} is how many times more likely it gets. One step is left: multiply the ${num(p)} by it.`, mistake: "stopped-early", work: [`${n} × ${n} = ${n * n}`] },
            ],
            typed: { unit: "", hint: "How many times as long is the total arrow? And what happens to its square?" },
            solution: [`All arrows point the same way, so head to tail they are ${n} times as long as one of them.`, `The chance goes with the square: ${n} × ${n} = ${n * n} times.`, `${n * n} × ${num(p)} = ${num(all)}.`],
            sense: "Still below 1, as every chance must be.",
            proof: () => (p * watched(Array.from({ length: n }, () => [1, 0.3] as const))) / watched([[1, 0.3]]),
          };
        }
        const len = r.pick([1, 1, 2, 3, 0.5]), square = (n * len) ** 2, one = len === 1;
        const made = {
          question: one
            ? `${what} lead a photon to a detector, ${n} of them. Each gives an arrow of length 1, and all point the same way. How many times more likely is the photon to arrive than with only one path open?`
            : `${what} lead a photon to a detector, ${n} of them. Each gives an arrow of length ${len}, and all point the same way. What is the square of the total arrow?`,
          right: { value: square, why: `Head to tail the arrows reach ${n} × ${len} = ${num(n * len)}, and ${num(n * len)}² = ${num(square)}.` },
          wrong: [
            { value: n * len * len, why: one ? "You added the chances, one for each path. But arrows in step reach far, and the square of the whole length counts." : "You squared each arrow first and then added. The arrows are added first, and only the total is squared.", mistake: "added-chances", work: [one ? `${n} paths, ${n} times the chance` : `${n} × ${len}² = ${num(n * len * len)}`] },
            ...(one ? [] : [{ value: n * len, why: "That is the total arrow. Its square is asked.", mistake: "stopped-early", work: [`${n} × ${len} = ${num(n * len)}`] }]),
            { value: 2 * n * len, why: "Squaring means times itself, not times two.", mistake: "even-growth", work: [`2 × ${num(n * len)} = ${num(2 * n * len)}`] },
          ],
          typed: { unit: "", hint: "First lay the arrows head to tail. Then square the whole length." },
          solution: [`They all point the same way, so the total arrow is ${n} × ${len} = ${num(n * len)} long.`, `The chance goes with the square of it: ${num(n * len)} × ${num(n * len)} = ${num(square)}.`],
          sense: `${one ? `More than ${n} times.` : `${n} separate squares would give only ${num(n * len * len)}.`} That is the gift of paths that agree.`,
          proof: () => (one ? 1 : len * len) * (watched(Array.from({ length: n }, () => [1, 0.1] as const)) / watched([[1, 0.1]])),
        };
        return r.chance(0.35) ? withChoices(made) : made;
      }
      if (level === 2) {
        if (r.chance(0.5)) {
          const [a, b] = r.pick([[3, 4], [4, 3], [6, 8], [5, 12], [2, 3], [4, 6], [7, 3], [2, 5], [3, 6], [8, 6], [4, 7], [2, 4]] as const), turn = r.pick(["a quarter of a wave later", "a quarter of a wave earlier"]);
          return {
            question: `Some paths give an arrow of length 1 each. ${a} of them arrive in step. ${b} others arrive in step with each other, but ${turn} than the first group. How many times as likely is the photon to arrive as with one path alone?`,
            right: { value: a * a + b * b, why: `A quarter of a wave is a quarter turn, so the two groups stand at a right angle: ${a}² + ${b}² = ${a * a + b * b}.` },
            wrong: [
              { value: (a + b) ** 2, why: "That would be right if all the arrows pointed the same way. The second group is turned by a right angle.", mistake: "one-part-only", work: [`(${a} + ${b})² = ${(a + b) ** 2}`] },
              { value: a + b, why: "You added the chances of the single paths. Within each group the arrows add first, and that makes them strong.", mistake: "added-chances", work: [`${a} + ${b} = ${a + b}`] },
              { value: Math.hypot(a, b), why: "That is the length of the total arrow. The chance goes with its square.", mistake: "stopped-early", work: [`√(${a}² + ${b}²) = ${num(Math.hypot(a, b))}`] },
              { value: (a - b) ** 2, why: "You let the groups work against each other. That would take half a wave, not a quarter.", mistake: "wrong-way-around", work: [`(${a} − ${b})² = ${(a - b) ** 2}`] },
            ],
            typed: { unit: "", hint: "A whole wave is a full turn. How far is a quarter of a wave? Draw the two long arrows." },
            solution: [`The first group makes one arrow of length ${a}, the second one of length ${b}.`, "A whole wave later is a full turn, so a quarter of a wave is a quarter turn. The two arrows stand at a right angle.", `Pythagoras gives the square of the total at once: ${a}² + ${b}² = ${a * a + b * b}.`],
            sense: `It lies between the two extremes, ${(a - b) ** 2} if they worked against each other and ${(a + b) ** 2} if all agreed.`,
            proof: () => watched([[a, 0], [b, 0.25]]) / watched([[1, 0]]),
          };
        }
        const a = r.int(3, 12), b = r.int(1, a - 1), net = a - b;
        return {
          question: `At a detector ${a} paths arrive in step, and ${b === 1 ? "one more path arrives" : `${b} more paths arrive`} exactly half a wave later. Each path alone gives an arrow of length 1. How many times as likely is the photon to arrive as with one path alone?`,
          right: { value: net * net, why: `Half a wave later means the opposite direction. ${a} − ${b} = ${net}, and ${net}² = ${net * net}.` },
          wrong: [
            { value: (a + b) ** 2, why: "You let all the arrows point the same way. Those that come half a wave later point backward.", mistake: "one-part-only", work: [`(${a} + ${b})² = ${(a + b) ** 2}`] },
            { value: a * a + b * b, why: "You squared the two groups one by one. First add the arrows, with their directions, and then square once.", mistake: "added-chances", work: [`${a}² + ${b}² = ${a * a + b * b}`] },
            { value: a * a - b * b, why: "You squared first and then took away. The arrows cancel before anything is squared.", mistake: "added-chances", work: [`${a}² − ${b}² = ${a * a - b * b}`] },
            { value: net, why: `${net} is the length of the total arrow. The chance goes with its square.`, mistake: "stopped-early", work: [`${a} − ${b} = ${net}`] },
          ],
          typed: { unit: "", hint: "Which way does an arrow point that arrives half a wave later?" },
          solution: [`${a} arrows in the same direction reach ${a} far.`, `Half a wave is half a turn, so the other ${b === 1 ? "arrow points" : `${b} arrows point`} straight back.`, `The total arrow is ${a} − ${b} = ${net} long.`, `The chance goes with the square: ${net}² = ${net * net}.`],
          sense: `Close the ${b === 1 ? "one that works" : `${b} that work`} against the others, and it rises to ${a * a}. Fewer open paths, more light.`,
          proof: () => watched([[a, 0.2], [b, 0.7]]) / watched([[1, 0]]),
        };
      }
      if (r.chance(0.6)) {
        const wave = r.pick([2, 3, 4, 5, 6, 8]), base = r.pick([40, 50, 60, 80, 100, 120]), who = r.pick(PEOPLE), count = r.pick([3, 3, 4]);
        const quarters = [0, ...Array.from({ length: count - 1 }, () => r.int(1, 13))], ways = quarters.map((q) => base + (q * wave) / 4);
        if (new Set(quarters).size < count) return null;
        const ends = quarters.map((q) => q % 4), side = ends.filter((q) => q === 0).length - ends.filter((q) => q === 2).length, up = ends.filter((q) => q === 1).length - ends.filter((q) => q === 3).length, square = side * side + up * up;
        if (square === 0 || square === count * count) return null;
        const NAMES = ["up", "right", "down", "left"], names = ends.map((q) => NAMES[q]);
        const total = Math.sqrt(square), list = (parts: string[]) => `${parts.slice(0, -1).join(", ")} and ${parts.at(-1)}`;
        const left = side === 0 || up === 0 ? `One direction is left, with a length of ${Math.abs(side + up)}, and its square is ${square}.` : `What is left stands at a right angle, ${Math.abs(side)} and ${Math.abs(up)}. The square of the total is ${Math.abs(side)}² + ${Math.abs(up)}² = ${square}.`;
        return {
          question: `Microwaves with a wavelength of ${wave} cm reach ${who}'s receiver by ${count} ways: ${list(ways.map((w) => `${num(w, 5)}`))} cm long. By each way alone they are equally strong. With all ${count} open, how many times as strong is the signal as by one way alone?`,
          right: { value: square, why: `Counted in quarter turns the arrows point ${list(names)}. The square of their sum is ${square}.` },
          wrong: [
            { value: count, why: "You added the strengths. Waves add as arrows, and only the square of the total gives the strength.", mistake: "added-chances", work: [`${count} ways, ${count} times as strong`] },
            { value: count * count, why: "That would be right if all of them arrived in step. The extra lengths turn their arrows away from each other.", mistake: "one-part-only", work: [`${count}² = ${count * count}`] },
            { value: total, why: "That is the length of the total arrow. The strength goes with its square.", mistake: "stopped-early", work: [`Total arrow: ${num(total)}`] },
          ],
          typed: { unit: "", hint: "Take the first way as 0 and count the extra length of the others in waves. Whole waves do not matter. What is left turns the arrow." },
          solution: [
            `Take the arrow of the first way as pointing up. The others are longer by ${list(ways.slice(1).map((w) => `${num(w - base)}`))} cm, which is ${list(quarters.slice(1).map((q) => num(q / 4)))} waves.`,
            "Whole waves are full turns and change nothing. A quarter of a wave turns the arrow by a quarter turn.",
            `So the arrows point ${list(names)}. Opposite ones cancel.`,
            left,
          ],
          sense: `All in step it would be ${count * count} times, and one way alone is 1.`,
          proof: () => watched(ways.map((w) => [1, w / wave] as const)) / watched([[1, 0]]),
        };
      }
      const [n, step] = r.pick([[4, 90], [6, 60], [8, 45], [12, 30]] as const), k = r.pick(n === 4 ? [1, 2] : n === 6 ? [1, 2, 3] : [2, 3]), size = r.pick([1, 2, 3, 5]), cards = r.pick(["a card", "a strip of tape", "a small screen"]);
      const total = fine(size * (k === 1 ? 1 : k === 2 ? 2 * Math.cos((step / 2) * D) : 1 + 2 * Math.cos(step * D))), square = total * total;
      return {
        question: `${n} paths give arrows of length ${size}, spread evenly around a circle, ${step}° from one to the next. Together they make nothing, and the place is dark. Now ${cards} blocks ${k === 1 ? "one path" : `${k} paths whose arrows stand next to each other`}. What is the square of the total arrow now?`,
        right: { value: square, why: `All ${n} together are zero. So what is left is just as long as the blocked part, only turned around. That is a length of ${num(total, 4)}, with the square ${num(square)}.` },
        wrong: [
          { value: (n - k) * size * size, why: `You added the squares of the ${n - k} arrows that are left. First add them as arrows.`, mistake: "added-chances", work: [`${n - k} × ${size}² = ${num((n - k) * size * size)}`] },
          { value: ((n - k) * size) ** 2, why: `You laid the ${n - k} open arrows in one straight line. They still point in different directions, and most of them cancel.`, mistake: "all-alike", work: [`(${n - k} × ${size})² = ${num(((n - k) * size) ** 2)}`] },
          { value: total, why: "That is the length of the total arrow. Its square is asked.", mistake: "stopped-early", work: [`Total arrow: ${num(total, 4)}`] },
        ],
        typed: { unit: "", hint: "Before, all the arrows together made zero. If you take some away, how does the rest compare with what you took?" },
        solution: [
          `Open arrows plus blocked arrows make zero. So the open ones together are the opposite of the blocked ones, and just as long.`,
          k === 1 ? `The blocked part is one arrow of length ${size}.` : k === 2 ? `The blocked part is two arrows of length ${size}, ${step}° apart. Along the line halfway between them each reaches ${size} × cos ${num(step / 2)}°, so together ${num(total, 4)}.` : `The blocked part is three arrows. Along the middle one they reach ${size} + 2 × ${size} × cos ${step}° = ${num(total, 4)}. To the sides the outer two cancel.`,
          `So the total of the open ones is ${num(total, 4)} long, and its square is ${num(square)}.`,
        ],
        sense: "Blocking some paths makes a dark place light up. That is how a small hole or a scratched mirror sends light where there was none.",
        proof: () => (size * size * watched(Array.from({ length: n - k }, (_, i) => [1, ((i + k) * step) / 360] as const))) / watched([[1, 0]]),
      };
    },
  },
];

export const coach: LessonCoach = {
  lesson: "least-time", mistakes, ideas,
  questions: {
    // Light in air meets glass with n = 1.5 at an angle whose sine is 0.75.
    "1fu0r9e": {
      idea: "bending", level: 1,
      typed: [
        { value: 0.5, why: "0.5 is the sine of the angle. One step is left: which angle has the sine 0.5?", mistake: "stopped-early", work: ["0.75 / 1.5 = 0.5"] },
        { value: 32.7, why: "You divided the angle by 1.5. The rule divides the sine. The two results are close here, but at steeper angles they drift far apart.", mistake: "even-growth", work: ["49° / 1.5 = 32.7°"] },
        { value: 49, why: "That would be a beam that goes straight on. It bends, because light is slower in glass.", mistake: "one-part-only", work: ["49° on both sides"] },
        { value: 73.5, why: "You multiplied the angle by 1.5. In glass light is slower, so it goes on more steeply, at a smaller angle.", mistake: "wrong-way-around", work: ["49° × 1.5 = 73.5°"] },
      ],
      solution: ["Index times sine is the same on both sides of the surface. For air the index is 1, so 1 × 0.75 = 1.5 × sin θ₂.", "sin θ₂ = 0.75 / 1.5 = 0.5.", "Now go from the sine back to the angle. A slanted line whose sideways part is half its length stands at 30°.", "So the beam goes on at 30° to the normal."],
      sense: "From 49° to 30°: steeper, closer to the normal, as it should be in the slower material.",
    },
    // You are 170 cm tall and want to see yourself from shoes to hair.
    "1cenvpd": {
      idea: "mirror", level: 2, options: [{ mistake: "picture-on-glass", work: ["170 cm of person need 170 cm of mirror."] }, null, { mistake: "step-back" }],
      solution: ["Your image stands as far behind the glass as you stand in front of it, and it is 170 cm tall.", "So the glass is a window exactly halfway between your eyes and the image.", "The lines from your eyes to the hair and to the shoes of the image are 170 cm apart at the image. Halfway they are only half as far apart: 85 cm.", "Step back, and the image steps back too. The glass is still halfway, so the distance drops out."],
      sense: "It must hang at the right height, with its lower edge halfway between your eyes and the floor. Light from your shoes is reflected just there.",
    },
    // Light goes 300,000 km/s in empty space and 1.5 times slower in glass.
    "1svsutm": {
      idea: "slower-by-n", level: 1,
      typed: [
        { value: 450000, why: "You multiplied. That would make light faster than in empty space, and nothing is.", mistake: "dense-is-fast", work: ["300,000 × 1.5 = 450,000 km/s"] },
        { value: 300000, why: "That is the speed in empty space. Glass slows the light down, and n says by how much.", mistake: "one-part-only", work: ["The speed stays 300,000 km/s."] },
        { value: 150000, why: "You used only the .5 of the 1.5 and took half away. But 1.5 times slower means that 300,000 is one and a half times the new speed, so you have to divide by all of it.", mistake: "one-part-only", work: ["300,000 × 0.5 = 150,000 km/s"] },
      ],
      solution: ["1.5 times slower means: what light covers in 1 second in empty space takes 1.5 seconds in glass.", "So in 1 second it gets 1.5 times less far: 300,000 / 1.5 = 200,000 km.", "Its speed in glass is 200,000 km/s."],
      sense: "Check it the other way: 1.5 × 200,000 = 300,000. It is still fast enough to go around the Earth five times in one second.",
    },
    // In water, with n = 4/3, a beam meets a glass surface at an angle whose sine is 0.9.
    "83yw6t": {
      idea: "bending", level: 2,
      typed: [
        { value: 0.6, why: "You left out the index of the water, as if the beam came from air. Both sides have an index here.", mistake: "one-part-only", work: ["0.9 / 1.5 = 0.6"] },
        { value: 1.2, why: "1.2 is index times sine, the number that both sides share. Divide it by the index of the glass. A sine cannot be more than 1.", mistake: "stopped-early", work: ["4/3 × 0.9 = 1.2"] },
        { value: 1.0125, why: "The two indices changed places. That gives a sine above 1, and there is no such angle.", mistake: "wrong-way-around", work: ["1.5 × 0.9 / (4/3) = 1.0125"] },
        { value: 0.9, why: "That would be a beam that goes straight on. Glass is a little slower than water, so it bends a little.", mistake: "one-part-only", work: ["sin θ₂ = 0.9 as before"] },
      ],
      solution: ["Index times sine is the same on both sides of the surface.", "In the water: 4/3 × 0.9 = 1.2.", "In the glass: 1.5 × sin θ₂ = 1.2.", "So sin θ₂ = 1.2 / 1.5 = 0.8."],
      sense: "A little smaller than 0.9. Glass is only slightly slower than water, so the bend must be small.",
    },
    // The Sun seems to touch the horizon. Where is it really?
    "1t74c3n": {
      idea: "curved-paths", level: 2, options: [{ mistake: "eye-trusts" }, { mistake: "wrong-way-around" }, null],
      solution: ["Air near the ground is thicker, and light is a little slower there. So the slow side is below.", "Light curves toward the slow side. Its path bends downward, along with the curve of the Earth.", "So the last stretch reaches your eye from a little above the true direction.", "Your eye looks straight back along this stretch and puts the Sun too high, by about half a degree. That is just the width of the Sun, so really it is already below the horizon."],
      sense: "It gives you about two more minutes of evening sun every day.",
    },
    // A hot road shimmers as if it were wet.
    "107u0mh": {
      idea: "curved-paths", level: 2, options: [null, { mistake: "heat-is-seen" }, { mistake: "heat-is-seen" }],
      solution: ["Ask whose light it is. It is bright and bluish like the sky, so it is light from the sky.", "Just above the road the air is hot and thin, and light is a little quicker there. The slow side is above.", "Light that comes down nearly flat curves toward the slow side, so it turns back up and into your eye.", "Your eye looks straight back along the last stretch and sees sky on the road. We know bright sky on the ground only from puddles."],
      sense: "The wet patch moves away as you drive toward it, because the light must come in nearly flat to be turned.",
    },
    // A hall has a ceiling shaped like an ellipse.
    "1jb35oe": {
      idea: "equal-times", level: 2, options: [{ mistake: "only-the-least" }, { mistake: "surface-adds" }, null],
      solution: ["The whisper goes out in all directions. Most of it hits the ceiling, at very many different spots.", "For an ellipse the way from one special point to the ceiling and on to the other special point is always equally long.", "So all these parts arrive at your friend at the same moment and add up.", "A few steps to the side the ways differ in length. There the parts arrive one after the other, and the whisper is lost."],
      sense: "It is the pencil on the string: wherever the pencil is, the string keeps its length.",
    },
    // A lamp hangs above a mirror.
    "1lf41ii": {
      idea: "flat-among-neighbors", level: 3, options: [null, { mistake: "all-alike" }, { mistake: "only-the-least" }],
      solution: ["Do not compare the way over the mirror with the straight way. Compare it with its own neighbors.", "Move the bounce point a little. The way in gets longer and the way out shorter, or the other way around, by equal amounts. The time hardly changes.", "So this way is flat among its neighbors, and that is all light needs.", "The straight way is flat as well. There are two such ways, so you see the lamp twice."],
      sense: "With two mirrors you can see it three times and more. Each picture belongs to one flat way.",
    },
    // You block everything except a tiny hole on the quickest path.
    ck5uyo: {
      idea: "neighbors-in-step", level: 2, options: [{ mistake: "narrow-is-sharp" }, null, { mistake: "light-as-ball" }],
      solution: ["A ray is sharp because, off to the side, every way has a neighbor that arrives half a wave later and cancels it.", "The hole is hardly wider than one wave. All the ways through it are almost equally long, in every direction.", "So nothing is left that could cancel the light off to the side.", "It goes out from the hole in all directions, like rings from a stone in a pond."],
      sense: "Sound does it at every door, because a door is about as wide as its waves are long.",
    },
    // Ten neighboring paths each give an arrow of length 1.
    "1vuajdp": {
      idea: "adding-arrows", level: 1,
      typed: [
        { value: 10, why: "10 is the length of the total arrow, and also what you get by adding ten chances. But the chance goes with the square of the total.", mistake: "added-chances", work: ["10 paths, 10 times the chance"] },
        { value: 20, why: "You doubled the 10. Squaring means times itself.", mistake: "even-growth", work: ["2 × 10 = 20"] },
        { value: 1, why: "That is one path alone. All ten bring an arrow, and all point the same way.", mistake: "one-part-only", work: ["1² = 1"] },
      ],
      solution: ["All ten arrows point the same way. Head to tail they make one arrow of length 10.", "The chance goes with the square of the total length: 10 × 10 = 100.", "One path alone gives 1 × 1 = 1. So the photon is 100 times more likely to arrive."],
      sense: "Ten paths that agree do far more than ten times as much. In return there are other places where they cancel, and the photon arrives there less often.",
    },
  },
};
