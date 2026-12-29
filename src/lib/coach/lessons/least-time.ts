import { fromCases, slope, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { capital, many, num, PEOPLE, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "even-growth", habit: "scaling", name: "Expected it to grow in proportion",
    thinking: "Twice as much of one thing gives twice as much of the other. That's true of prices and of steady trips, so it's natural to expect it here too. For small angles it even comes out about right.",
    why: [
      "But try a steep case. If water divided the angle by 1.33, light at 80° would continue at 60°. When you measure it, it continues at 48°. What water divides is the sine, and the sine of 80° is hardly bigger than the sine of 70°.",
      "It's the same with the time lost next to the best path. The dog loses a hundredth of a second if it jumps in 1 m from the best place. If it's 10 m off, it loses nearly a whole second. The mistake is ten times bigger, and it costs a hundred times more.",
    ],
    fix: "Ask what the rule is about. When light bends it's the sine, so go from the angle to the sine and back. Near the flat bottom of a curve it's the square of the distance.",
    always: "If you double one thing, check whether the other really doubles.",
  },
  {
    id: "wrong-way-around", habit: "direction", name: "Got it backward",
    thinking: "You had the right pieces, but two of them traded places, or one step went backward, like multiplying where you should divide. It happens easily, because a rule with two sides looks just as good when you hold it the wrong way around.",
    why: [
      "The dog can help you here. It's slow in the water, so it takes a short, steep path there and makes up for it on the sand. Light does the same. On its slow side it goes more steeply, so that's where the angle is smaller. If your numbers say otherwise, your dog is taking the long swim.",
      "An extreme case shows it too. In a material where light is a hundred times slower, it would dive in almost straight, at an angle near zero. You get that if you divide the sine by 100, but never if you multiply.",
    ],
    fix: "Before you calculate, say in words which side is slower, or which distance is longer, and what that should do to the answer.",
    always: "Slower side, steeper path, smaller angle. Say it before you calculate.",
  },
  {
    id: "dense-is-fast", habit: "everyday", name: "Let light go faster in glass",
    thinking: "Sound goes more than four times as fast in water as in air, and even faster in steel. Light also bends toward the normal as it enters glass, as if the glass pulled it in. So it seems that a dense material should speed light up.",
    why: [
      "But nothing beats light in empty space, at 300,000 km/s. If you get more than that for light in glass, or if glass takes less time than the same stretch of air, the rule got turned upside down.",
      "The way light bends says so too. In water it takes a steeper path, closer to straight down. That's what you do when you're in a hurry: you keep the slow part of the trip short. So water must be the slow part.",
    ],
    fix: "Read n as a count: what takes one second in empty space takes n seconds in the material. So you divide a speed by n, and you multiply a time by it.",
    always: "n tells you how many times slower light is. Nothing beats 300,000 km/s.",
  },
  {
    id: "shortest-is-quickest", habit: "names", name: "Took the shortest path for the quickest",
    thinking: "If you go at the same speed everywhere, the shortest path is also the quickest, and a straight line is the shortest of all. So after a while the two words seem to mean the same thing.",
    why: [
      "Think of a trip by car. The short route goes through three villages, and the highway is 10 km longer. You take the highway, and you get there first.",
      "The dog on the beach shows it with numbers. Along the straight line to the ball it needs 48.6 seconds. If it jumps in 43 m farther down the shore, the path is longer, but it takes only 36.8. Once there are two speeds, distance alone can't tell you the time.",
    ],
    fix: "Cut the path into stretches with one speed each, work out the time for each stretch, and add the times.",
    always: "Count seconds, not meters. Every stretch has its own speed.",
  },
  {
    id: "picture-on-glass", habit: "picture", name: "Put the image on the glass",
    thinking: "A mirror hangs on the wall like a painting. A painting that shows you life-size has to be as tall as you are, and it's as far away as the wall. So it seems that the same should be true of a mirror.",
    why: [
      "After a hot shower, stand in front of the foggy mirror, close one eye, and trace the outline of your head on the glass with a finger. Then measure it. It's only half as tall as your head.",
      "That's because the glass works like a window, not a painting. You look through it at someone who stands as far behind it as you stand in front. A camera shows this too: to take a sharp picture of yourself in a mirror 1 m away, it has to focus at 2 m.",
    ],
    fix: "Draw the image behind the glass, as far back as the real thing is in front. Then draw straight lines from your eye to the image and see where they cross the glass.",
    always: "The image is behind the glass, as far back as the real thing is in front.",
  },
  {
    id: "step-back", habit: "everyday", name: "Thought your distance matters",
    thinking: "With a real window it matters a lot how close you stand, and things look smaller from far away. So it seems that the size of mirror you need should depend on where you stand.",
    why: [
      "Try it in the bathroom. Find the lowest part of yourself that you can still see in the mirror, maybe a button on your shirt. Then take two steps back. It's still the same button.",
      "When you step back, your image steps back too. So the glass is always exactly halfway between your eyes and your image, whether you're near or far. And a window halfway there only has to be half as tall.",
    ],
    fix: "Compare two distances, from you to the glass and from you to the image. For your own image the first is always half of the second.",
    always: "The mirror is always halfway to your own image.",
  },
  {
    id: "eye-trusts", habit: "viewpoint", name: "Trusted that things are where you see them",
    thinking: "Your eyes are right nearly all the time. If you see a cup on the table, you can reach out and pick it up right there. So why should it be any different here?",
    why: [
      "Put a coin in a bowl and step back until the rim just hides it. Then ask someone to pour in water slowly. The coin comes into view, though neither you nor the coin has moved.",
      "The light from the coin bent at the surface, and your eye has no way of knowing that. It can only tell what direction the light has when it arrives, so it puts the coin straight back along that last stretch.",
    ],
    fix: "Draw the path of the light from the thing to your eye, bends and all. Then extend the last stretch straight back. That's where the thing seems to be.",
    always: "Your eye looks straight back along the last stretch of the light.",
  },
  {
    id: "heat-is-seen", habit: "cause", name: "Thought you can see the air itself",
    thinking: "Over a hot road or a fire the air dances, so it looks as if you can see the heat rising. And where the road shines as if it's wet, you'd expect water, or at least vapor.",
    why: [
      "Hold a burning candle in front of a plain white wall. Above the flame you see nothing at all, even though the air there is very hot. Now hold it in front of a page of print, and the letters wobble. What you see is light from the letters, bent first one way and then another.",
      "The wet patch on the road moves away as you get closer, and it shows you blue sky, or a car upside down. Hot air and water vapor can't do that on their own. They're transparent, so any picture you see there comes from something else.",
    ],
    fix: "Ask where the light reaching your eye started, and what bent it on the way.",
    always: "Ask where the light came from. Clear air only bends it.",
  },
  {
    id: "only-the-least", habit: "limits", name: "Let only the quickest path count",
    thinking: "The rule is called least time. So it sounds as if only the very lowest value counts, and light may use just one path, the quickest of all. Any other path would break the rule, unless it takes exactly as long.",
    why: [
      "Stand by a calm lake in the evening and look at a lamp on the far shore. You see the lamp, and you see it again in the water. The path by way of the water is longer, and light takes it anyway.",
      "What the two paths have in common is that if you shift either one a little, its time hardly changes. The time is flat there. It can be flat at the lowest point of all, at a point that's only lower than its neighbors, or even at the top of a hill.",
    ],
    fix: "Don't compare a path with all the others. Compare it with its close neighbors, and ask whether they take almost the same time.",
    always: "It doesn't have to be the least of all, only flat among its neighbors.",
  },
  {
    id: "surface-adds", habit: "cause", name: "Thought the surface makes it stronger",
    thinking: "What arrives is surprisingly strong. So it seems that something along the way must have boosted it, the way a loudspeaker boosts a voice.",
    why: [
      "Hold a magnifying glass in the sun over a light-colored stone, but only for a moment, because the spot gets hot. The spot in the middle is dazzling, but look around it and you'll find a shadow. The light in the spot is exactly the light that's missing there.",
      "A ceiling, a mirror or a lens has no battery. It can only pass on what reaches it, so if one place gets more, another place gets less.",
    ],
    fix: "Ask where the light or sound would have gone without this surface. Then see how many paths now lead to the same place.",
    always: "It's been collected, not created. Look for the place where it's missing.",
  },
  {
    id: "all-alike", habit: "adding", name: "Let every path count the same",
    thinking: "Every point of a mirror does get light from the lamp, and it does pass some of it on. If more paths are open, more light should arrive. So it seems that all of these paths should count the same.",
    why: [
      "Look at a small lamp in a mirror with one eye closed, and have a friend slide a coin across the glass. Almost everywhere, the coin makes no difference. But at one single spot it makes the lamp disappear.",
      "Think of two people pushing the same swing. If one pushes forward while the other pushes back, nothing happens, no matter how strong they are. Waves that arrive out of step cancel in the same way. Something builds up only where neighboring waves arrive together.",
    ],
    fix: "Ask how much later the wave from the neighboring path arrives. If it's in step, the two add up. If it's half a wave late, they cancel.",
    always: "Paths count only if their neighbors arrive in step with them.",
  },
  {
    id: "narrow-is-sharp", habit: "everyday", name: "Expected a finer ray from a smaller hole",
    thinking: "Sunlight through a door makes a wide patch, through a window a smaller one, and through a gap in the curtains a thin line. So an even smaller hole should make the thinnest ray of all.",
    why: [
      "At night, look at a distant street lamp through the gap between two pencils, held close to one eye. Slowly press them together. When the gap gets very fine, the lamp doesn't look any thinner. Its light smears out to both sides.",
      "That's because a sharp ray needs its neighbors to cancel the light in all the other directions. When the gap is hardly wider than a wave, those neighbors are blocked, and nothing cancels the light anymore.",
    ],
    fix: "Compare the opening with the wavelength. If it's many waves wide, it cuts out a ray. If it's about one wave wide, the light spreads out.",
    always: "Near the size of a wave, a narrower opening makes a wider beam.",
  },
  {
    id: "light-as-ball", habit: "picture", name: "Treated light like a tiny ball",
    thinking: "A ball flies straight ahead, and it can't get through a hole smaller than itself. Light even arrives in single packets, so it's natural to picture it as something small and round.",
    why: [
      "Leave a door open by 2 cm and listen from the far corner of the hallway. The waves of a voice are about a meter long, and you still hear it, even when you aren't straight in front of the gap.",
      "The wavelength isn't how thick a wave is. It's the distance from one crest to the next along the path. A narrow gap lets less through, but the wave can't get stuck in it.",
    ],
    fix: "Don't ask whether something fits. Ask which paths are open, and whether their waves arrive in step.",
    always: "Wavelength is measured along the path. It isn't a width that has to fit.",
  },
  {
    id: "added-chances", habit: "adding", name: "Added the chances, not the arrows",
    thinking: "With two lottery tickets you have twice the chance of winning, and with ten tickets you have ten times. So ten open paths should give ten times the chance.",
    why: [
      "If chances added up, opening another path could never make a place darker. But it can. Two waves that arrive half a wave apart leave darkness, in a place where either of them alone gives light.",
      "Take two arrows of length 1. If they point the same way, the total is 2 long, and its square is 4. If they point in opposite directions, the total is 0, and so is its square. Adding the chances would give 2 both times.",
    ],
    fix: "First lay all the arrows head to tail. Then measure once, from the start to the end, and square that one length.",
    always: "Add the arrows first, and square once, at the end.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is true, and you do need it. But it's a number from partway through, and it feels like the answer because it took some work to get there.",
    why: [
      "What kind of number it is gives it away. A sine is a plain number between 0 and 1, and an angle is in degrees. If you're asked for an angle and you have a plain 0.5, you still need the angle with that sine, which is 30°.",
      "Say what your number is in a full sentence, like \"this is the time for the whole path\" or \"this is the length of the total arrow\". Then read the end of the question again. If the two don't match, there's still a step to go.",
    ],
    fix: "Before you answer, say what your number is, with its unit, and compare that with what the question asks for.",
    always: "Say what your number is, then read the question once more.",
  },
  {
    id: "one-part-only", habit: "part", name: "Counted only one part",
    thinking: "One part of the problem stood out, and you worked with that: one of two materials, one of two stretches, one of two distances. The other part is easy to miss, because it looks like a detail.",
    why: [
      "Try leaving something out on purpose and see what happens. Without the n of diamond, diamond would bend light no more than water does. And if you leave out the swim, the dog has the ball as soon as it reaches the water.",
      "Every surface has two sides, and every trip has a beginning and an end. Each of them has its own speed or its own length, and they all go into the answer.",
    ],
    fix: "Before you calculate, list every stretch, every material and every distance. Check each one off when you've used it.",
    always: "Check off every number in the question before you answer.",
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

const CLEAR = [["water", 1.33], ["ice", 1.31], ["alcohol", 1.36], ["a salt crystal", 1.47], ["plexiglass", 1.49], ["window glass", 1.52], ["a salt crystal", 1.54], ["heavy flint glass", 1.7], ["sapphire", 1.77], ["zircon", 1.93], ["diamond", 2.42]] as const;
/** Three whole sides of a right triangle: down, along, and the slanted way. */
const SAND = [[9, 40, 41], [12, 35, 37], [20, 48, 52], [10, 24, 26], [16, 30, 34], [15, 36, 39], [18, 24, 30], [20, 21, 29]] as const;
const SEA = [[24, 7, 25], [24, 10, 26], [30, 16, 34], [40, 9, 41], [15, 8, 17], [12, 5, 13], [32, 24, 40], [36, 15, 39]] as const;

const ideas: Idea[] = [
  {
    id: "slower-by-n", name: "n tells you how many times slower",
    spot: "A speed in glass or water, an index, or the time light needs for a stretch. Also any trip with a fast part and a slow part.",
    teach: [
      "Walk down an empty hallway, and then down the same hallway full of people. If the crowd makes you 1.5 times slower, then what took one second now takes one and a half. That's all the index says. For every second light needs in empty space, it needs n seconds in the material.",
      "Now let's do it with light. In a billionth of a second, called a nanosecond, light covers 30 cm of empty space, about the length of a school ruler. In glass with n = 1.5 it gets only 20 cm. So to get through a glass rod 60 cm long it needs 3 nanoseconds instead of 2.",
      "You can say that in two ways. The speed is v = c/n, so you divide by n. The time is n times the time in empty space, so you multiply. If you mix them up, light in glass comes out faster than light can ever be.",
      "This makes it easy to compare paths. Count each centimeter of glass as 1.5 cm of air and add up the whole path. The path with the smallest total is the quickest, even if it isn't the shortest.",
    ],
    see: {
      demo: { plot: "leasttime" },
      guess: "At first the dog swims at 1.5 m/s and runs at 6 m/s, so it's 4 times slower in the water. Now set the swimming speed to 3 m/s, which is only 2 times slower. Will the best place to jump in move toward the straight line, which enters at 50 m, or away from it?",
      saw: "It moves toward the straight line, from about 93 m to 84 m. The less the water slows the dog down, the less a detour is worth. The straight line is best only when the two speeds are equal.",
    },
    plan: [
      "Cut the path into stretches with one speed each.",
      "In a material the speed is c/n, so divide.",
      "The time for a stretch is its length divided by the speed, or n times what it takes in empty space.",
      "Add up the times, and only then compare two paths.",
      "Check: material in the way can only make light later, never earlier.",
    ],
    say: {
      ask: "Glass has n = 1.5. What does that number really tell you, and why can't n be 0.5?",
      points: ["n compares the speed in empty space with the speed in the material", "In glass light is 1.5 times slower, about 200,000 km/s", "A stretch of glass takes 1.5 times as long as the same stretch of empty space", "An n below 1 would mean light goes faster than it does in empty space"],
      model: "It says that light is 1.5 times slower in glass than in empty space. It goes about 200,000 km/s instead of 300,000, and every stretch of glass takes 1.5 times as long. If n were 0.5, light would go twice as fast in there as in empty space, and no signal can do that.",
    },
    step: "Snell's rule from the quickest path",
    make: (r, level): Made | null => {
      const who = r.pick(PEOPLE);
      if (level === 1) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const [name, n] = r.pick(CLEAR), v = C / n;
          const made = {
            question: `Light goes 300,000 km/s in empty space. ${capital(name)} has an index of n = ${n}. How fast does light go in there?`,
            right: { value: v, why: `Light is ${n} times slower there: 300,000 / ${n} = ${num(v)} km/s.` },
            wrong: [
              { value: C * n, why: "You multiplied. That would make light faster than it is in empty space, and nothing is.", mistake: "dense-is-fast", work: [`300,000 × ${n} = ${num(C * n)} km/s`] },
              { value: C, why: "That's the speed in empty space. The material slows light down, and n tells you by how much.", mistake: "one-part-only", work: ["The speed stays 300,000 km/s."] },
            ],
            typed: { unit: "km/s", hint: "n tells you how many times slower light is in the material." },
            solution: ["The index tells you how many times slower light is in the material than in empty space.", `So we divide: 300,000 / ${n} = ${num(v)} km/s.`],
            sense: `It's slower than in empty space, as it has to be, but still fast enough to go around the Earth ${num(v / 40000, 2)} times in one second.`,
            proof: () => 1 / clock([[0, 0], [1, 0]], () => C / n),
          };
          return r.chance(0.35) ? withChoices(made) : made;
        }
        if (kind === 1) {
          const [stuff, n] = r.pick([["a clear liquid", 1.25], ["a clear liquid", 1.4], ["a clear gel", 1.2], ["a new kind of glass", 1.5], ["a new kind of glass", 1.6], ["a clear plastic", 1.6], ["a clear crystal", 1.875], ["a clear crystal", 2], ["a clear crystal", 2.4], ["a yellowish crystal", 2.5]] as const), v = fine(C / n);
          return {
            question: `${who} measures the speed of light in ${stuff} and gets ${num(v, 4)} km/s. In empty space it's 300,000 km/s. What is the index n of the ${stuff.split(" ").at(-1)}?`,
            right: { value: n, why: `Divide the two speeds: 300,000 / ${num(v, 4)} = ${n}.` },
            wrong: [
              { value: 1 / n, why: "The fraction is upside down. An index below 1 would mean that light is faster in there than in empty space.", mistake: "dense-is-fast", work: [`${num(v, 4)} / 300,000 = ${num(1 / n)}`] },
              { value: n - 1, why: `That's only the part above 1. The index is the whole ratio, because light is ${n} times slower.`, mistake: "one-part-only", work: [`300,000 − ${num(v, 4)} = ${num(C - v, 4)}`, `${num(C - v, 4)} / ${num(v, 4)} = ${num(n - 1)}`] },
              { value: 1 - 1 / n, why: "That's the fraction of the speed that light loses. The index tells you how many times slower it is.", mistake: "stopped-early", work: [`300,000 − ${num(v, 4)} = ${num(C - v, 4)}`, `${num(C - v, 4)} / 300,000 = ${num(1 - 1 / n)}`] },
            ],
            typed: { unit: "", hint: "How many times does the slower speed go into the faster one?" },
            solution: ["The index is the speed in empty space divided by the speed in the material: n = c/v.", `n = 300,000 / ${num(v, 4)} = ${n}.`],
            sense: `It's more than 1, as it should be. ${n < 1.4 ? "It's close to water, which has 1.33." : n < 1.8 ? "Ordinary glass has about 1.5." : "That's a lot. Diamond, one of the highest, has 2.42."}`,
            proof: () => clock([[0, 0], [9, 0]], () => v) / clock([[0, 0], [9, 0]], () => C),
          };
        }
        const [thing, n, lengths] = r.pick([["glass fiber", 1.47, [30, 60, 90, 120, 150, 300]], ["clear plastic fiber", 1.49, [15, 30, 45, 60]], ["water", 1.33, [3, 6, 9, 12]], ["clear ice", 1.31, [1.5, 3, 4.5, 6]]] as const), L = r.pick(lengths), empty = L / 0.3, t = n * empty;
        const made = {
          question: `In empty space light covers 0.3 m in a nanosecond, a billionth of a second. How many nanoseconds does it need to get through ${L} m of ${thing} with n = ${n}?`,
          right: { value: t, why: `In empty space it would take ${L} / 0.3 = ${num(empty)} ns. Here it takes ${n} times as long: ${num(t)} ns.` },
          wrong: [
            { value: empty / n, why: "You divided by n. That works for the speed, but light that's slower needs more time, not less.", mistake: "dense-is-fast", work: [`${L} / 0.3 = ${num(empty)}`, `${num(empty)} / ${n} = ${num(empty / n)} ns`] },
            { value: empty, why: "That's the time in empty space. In the material it takes longer.", mistake: "one-part-only", work: [`${L} / 0.3 = ${num(empty)} ns`] },
          ],
          typed: { unit: "ns", hint: "Find the time in empty space first. Then ask what the index does to a time." },
          solution: [`In empty space it would take ${L} / 0.3 = ${num(empty)} ns.`, `The index says that every stretch takes ${n} times as long here: ${num(empty)} × ${n} = ${num(t)} ns.`],
          sense: "It's more than in empty space, as it has to be. And it's still far quicker than the blink of an eye, which takes 100 million nanoseconds.",
          proof: () => clock([[0, 0], [0, L]], () => 0.3 / n),
        };
        return r.chance(0.3) ? withChoices(made) : made;
      }
      if (level === 2) {
        if (r.chance(0.55)) {
          const [name, n, thick] = r.pick([["window glass", 1.5, [3, 6, 9, 12, 15, 30]], ["plexiglass", 1.5, [6, 9, 12, 18, 24, 60]], ["ice", 1.3, [30, 60, 90]], ["sapphire", 1.8, [3, 6, 9]], ["diamond", 2.4, [1.5, 3, 4.5]], ["heavy glass", 1.7, [6, 9, 12, 15, 21]]] as const), d = r.pick(thick), empty = d / 0.3, delay = (n - 1) * empty;
          return {
            question: `A flash of light is on its way to a detector. Someone puts a plate of ${name} straight across its path, ${d} mm thick and with n = ${n}. How many picoseconds later does the flash arrive because of the plate? In a picosecond light covers 0.3 mm of air.`,
            right: { value: delay, why: `The plate takes ${n} × ${num(empty)} = ${num(n * empty)} ps. The same stretch of air used to take ${num(empty)} ps, so the flash is ${num(delay)} ps later.` },
            wrong: [
              { value: n * empty, why: `That's the whole time inside the plate. But without the plate, light had to cross those ${d} mm too, through air.`, mistake: "stopped-early", work: [`${d} / 0.3 = ${num(empty)}`, `${num(empty)} × ${n} = ${num(n * empty)} ps`] },
              { value: empty, why: `That's the time for ${d} mm of air. It doesn't tell you anything about the plate yet.`, mistake: "one-part-only", work: [`${d} / 0.3 = ${num(empty)} ps`] },
              { value: empty - fine(empty / n), why: "You divided the time by n, as if light were faster in the plate. It takes n times as long.", mistake: "dense-is-fast", work: [`${num(empty)} / ${n} = ${num(empty / n, 4)}`, `${num(empty)} − ${num(empty / n, 4)} = ${num(empty - fine(empty / n))} ps`] },
            ],
            typed: { unit: "ps", hint: `Compare two times for the same ${d} mm, once with air there and once with the plate.` },
            solution: [`Without the plate, light crosses those ${d} mm of air in ${d} / 0.3 = ${num(empty)} ps.`, `With the plate it takes ${n} times as long, which is ${num(n * empty)} ps.`, `The rest of the path is the same in both cases, so the flash arrives ${num(n * empty)} − ${num(empty)} = ${num(delay)} ps later.`],
            sense: `Only the part of n above 1 matters, and here that's ${num(n - 1)}. A plate with n = 1 would be just like air and wouldn't change a thing.`,
            proof: () => clock([[0, 0], [0, 2 * d]], (y) => (y < d ? 0.3 / n : 0.3)) - clock([[0, 0], [0, 2 * d]], () => 0.3),
          };
        }
        const a = r.pick([0.6, 0.9, 1.2, 1.5, 1.8, 2.4, 3]), b = r.pick([0.9, 1.2, 1.5, 1.8, 2.1, 3, 3.6]), n = 1.33, t = (a + n * b) / 0.3;
        const [place, liquid] = r.pick([["the water in a swimming pool", "water"], ["the water in a well", "water"], ["the water in a big fish tank", "water"], ["the clear water in a harbor", "water"]] as const);
        return {
          question: `A lamp hangs ${a} m above ${place}. The ${liquid} is ${b} m deep and has n = 1.33. How many nanoseconds does a flash need to get straight down to the bottom? In a nanosecond light covers 0.3 m of air.`,
          right: { value: t, why: `Air: ${num(a / 0.3)} ns. Water: ${num(b / 0.3)} × 1.33 = ${num((n * b) / 0.3)} ns. That's ${num(t)} ns altogether.` },
          wrong: [
            { value: (a + b) / 0.3, why: "You added the meters as if they were all the same. A meter of water takes 1.33 times as long as a meter of air.", mistake: "shortest-is-quickest", work: [`${a} + ${b} = ${num(a + b)} m`, `${num(a + b)} / 0.3 = ${num((a + b) / 0.3)} ns`] },
            { value: (n * b) / 0.3, why: "That's only the water. Light needs time to get through the air too.", mistake: "one-part-only", work: [`${b} / 0.3 × 1.33 = ${num((n * b) / 0.3)} ns`] },
            { value: (a + b / n) / 0.3, why: "You let light go faster in the water. It's slower there, so every stretch takes longer.", mistake: "dense-is-fast", work: [`${b} / 1.33 = ${num(b / n)}`, `(${a} + ${num(b / n)}) / 0.3 = ${num((a + round(b / n)) / 0.3)} ns`] },
            { value: (n * (a + b)) / 0.3, why: "You slowed the light down for the whole trip. In the air it goes at full speed.", mistake: "one-part-only", work: [`(${a} + ${b}) × 1.33 / 0.3 = ${num((n * (a + b)) / 0.3)} ns`] },
          ],
          typed: { unit: "ns", hint: "There are two stretches with two speeds. Find the time for each one, then add." },
          solution: [`Air: ${a} / 0.3 = ${num(a / 0.3)} ns.`, `Water: in air those ${b} m would take ${b} / 0.3 = ${num(b / 0.3)} ns. In water it's 1.33 times that, ${num((n * b) / 0.3)} ns.`, `Together: ${num(a / 0.3)} + ${num((n * b) / 0.3)} = ${num(t)} ns.`],
          sense: `Through air alone it would be ${num((a + b) / 0.3)} ns. The answer has to be more than that, but less than 1.33 times that.`,
          proof: () => clock([[0, 0], [0, a], [0, a + b]], (y) => (y < a ? 0.3 : 0.3 / n)),
        };
      }
      if (r.chance(0.62)) {
        const [a, x1, s1] = r.pick(SAND), [b, x2, s2] = r.pick(SEA), run = r.pick([5, 6, 7]), swim = r.pick([1, 1.2, 1.5, 2]);
        const L = fine(Math.hypot(x1 + x2, a + b)), dry = fine((L * a) / (a + b)), wet = fine((L * b) / (a + b)), straight = fine(dry / run + wet / swim), t = fine(s1 / run + s2 / swim), saved = straight - t;
        if (saved < 2) return null;
        const [hero, goal] = r.pick([["A lifeguard", "a swimmer in trouble"], ["A dog", "a stick in the lake"], [who, "a boat that has come loose"]] as const);
        return {
          question: `${hero} runs ${run} m/s on the sand and swims ${swim} m/s. ${capital(goal)} is ${b} m out from the water's edge and ${x1 + x2} m farther down the beach. ${hero === who ? who : `The ${hero.split(" ")[1]}`} starts ${a} m from the water's edge and could go in a straight line. How many seconds does it save to enter the water ${x1} m down the beach instead?`,
          right: { value: saved, why: `Straight: ${num(dry, 4)} m of sand and ${num(wet, 4)} m of water, ${num(straight, 4)} s. The other path: ${s1} m and ${s2} m, ${num(t, 4)} s. That saves ${num(saved)} s.` },
          wrong: [
            { value: t, why: "That's the time for the better path. Now compare it with the time along the straight line.", mistake: "stopped-early", work: [`${s1} / ${run} + ${s2} / ${swim} = ${num(t, 4)} s`] },
            { value: wet / swim - s2 / swim, why: "You compared only the swimming. The longer run costs some time too.", mistake: "one-part-only", work: [`${num(wet, 4)} / ${swim} − ${s2} / ${swim} = ${num((wet - s2) / swim)} s`] },
            { value: s1 + s2 - L, why: "That's how many meters longer the path is. What we want is the time, and here the longer path takes less of it.", mistake: "shortest-is-quickest", work: [`${s1} + ${s2} − ${num(L, 4)} = ${num(s1 + s2 - L)} m`] },
            { value: straight, why: "That's the time along the straight line. The question asks how much less the other path takes.", mistake: "stopped-early", work: [`${num(dry, 4)} / ${run} + ${num(wet, 4)} / ${swim} = ${num(straight, 4)} s`] },
          ],
          typed: { unit: "s", hint: "Use Pythagoras to find the sand and the water part of each path. Then turn those four lengths into times." },
          solution: [
            `The straight line goes ${x1 + x2} m along the beach and ${a + b} m out, so it's √(${x1 + x2}² + ${a + b}²) = ${num(L, 4)} m long.`,
            `Sand makes up ${a} of the ${a + b} m out, so it's the same fraction of the line: ${num(dry, 4)} m. The other ${num(wet, 4)} m is water.`,
            `Time: ${num(dry, 4)} / ${run} + ${num(wet, 4)} / ${swim} = ${num(straight, 4)} s.`,
            `The other path has √(${x1}² + ${a}²) = ${s1} m of sand and √(${x2}² + ${b}²) = ${s2} m of water.`,
            `Time: ${s1} / ${run} + ${s2} / ${swim} = ${num(t, 4)} s.`,
            `So it saves ${num(straight, 4)} − ${num(t, 4)} = ${num(saved)} s.`,
          ],
          sense: `The second path is ${num(s1 + s2 - L)} m longer and still quicker, because it trades slow meters for fast ones.`,
          proof: () => { const speed = (y: number) => (y < a ? run : swim), edge = ((x1 + x2) * a) / (a + b); return clock([[0, 0], [edge, a], [x1 + x2, a + b]], speed) - clock([[0, 0], [x1, a], [x1 + x2, a + b]], speed); },
        };
      }
      const [route, cable] = r.pick([["London to New York", 6600], ["Lisbon to Rio de Janeiro", 9000], ["Tokyo to Seattle", 9000], ["Cape Town to London", 14400], ["Sydney to Los Angeles", 13500], ["Mumbai to Marseille", 12000]] as const), sat = Math.round((cable * r.pick([1.1, 1.15, 1.2, 1.25])) / 300) * 300, n = 1.47;
      const slow = (n * cable) / 300, fast = sat / 300, ahead = slow - fast;
      return {
        question: `A message goes from ${route} as light through ${num(cable)} km of glass cable with n = 1.47. At the same moment a second one leaves by radio, passed from satellite to satellite. Its path is ${num(sat)} km long, almost all of it through empty space. How many milliseconds earlier does the satellite message arrive? In a millisecond light covers 300 km of empty space.`,
        right: { value: ahead, why: `Cable: ${num(cable)} / 300 × 1.47 = ${num(slow)} ms. Satellites: ${num(sat)} / 300 = ${num(fast)} ms. That's ${num(ahead)} ms less.` },
        wrong: [
          { value: (sat - cable) / 300, why: "You compared only the lengths. By that measure the cable would win, but light in glass is 1.47 times slower.", mistake: "shortest-is-quickest", work: [`${num(sat)} − ${num(cable)} = ${num(sat - cable)} km`, `${num(sat - cable)} / 300 = ${num((sat - cable) / 300)} ms`] },
          { value: slow, why: "That's how long the message in the cable takes. The question asks how far it falls behind the other one.", mistake: "stopped-early", work: [`${num(cable)} / 300 × 1.47 = ${num(slow)} ms`] },
          { value: fast - fine(cable / 300 / n), why: "You divided the time by n, as if glass made light faster. Then the satellites would be far behind.", mistake: "dense-is-fast", work: [`${num(cable)} / 300 / 1.47 = ${num(cable / 300 / n, 4)} ms`, `${num(fast)} − ${num(cable / 300 / n, 4)} = ${num(fast - fine(cable / 300 / n))} ms`] },
        ],
        typed: { unit: "ms", hint: "Find the time for each path. Which of them has to be multiplied by n?" },
        solution: [`Through the cable: in empty space ${num(cable)} km would take ${num(cable)} / 300 = ${num(cable / 300)} ms. In glass it takes 1.47 times as long, ${num(slow)} ms.`, `By satellite: ${num(sat)} / 300 = ${num(fast)} ms.`, `The satellite message is ${num(slow)} − ${num(fast)} = ${num(ahead)} ms ahead, even though its path is ${num(sat - cable)} km longer.`],
        sense: "Real networks of low satellites do win this race over long distances, and some traders pay a lot for milliseconds like these.",
        // Where is the light in the cable when the radio message arrives, and how long does the rest take?
        proof: () => { const gone = (300 / n) * fast; return clock([[0, 0], [cable - gone, 0]], () => 300 / n); },
      };
    },
  },
  {
    id: "bending", name: "How much a beam bends",
    spot: "A beam crosses from one clear material into another, or tries to get out. You need an angle or a sine, or you have to say whether it gets out at all.",
    teach: [
      "Push a shopping cart at a slant from smooth pavement onto grass. The front wheel that reaches the grass first slows down while the other one still rolls freely, so the cart swings around and heads into the grass more steeply. On the way back out, the first wheel to get free runs ahead, and the cart swings the other way.",
      "How far does it swing? Lean a stick of length 1 against a wall and look at how far its foot is from the wall. That distance is the sine of the angle between stick and wall. If the stick is upright it's 0, at 30° it's 0.5, and flat on the floor it's 1. Snell's law is about this number: the index times the sine is the same on both sides. Going into glass with n = 1.5, a sine of 0.6 becomes 0.4, because 1 × 0.6 = 1.5 × 0.4.",
      "On the way out the sine grows, so 0.4 in the glass becomes 0.6 in the air. But what about 0.8? That would have to become 1.2, and a stick of length 1 can't reach 1.2 from the wall. So there's no way out, and all the light stays inside. The last angle that still gets out is the critical angle, and its sine is 1/1.5.",
    ],
    see: {
      demo: { module: "refraction", params: { angle: 40, index1: 1, index2: 2.42 }, sliders: ["angle", "index1", "index2"] },
      guess: "Light goes from air into diamond at 40° and bends to about 15°. Will 80° give you 30°? Guess, then try it. After that, turn it around: start in diamond (2.42) and go out into air (1). At what angle does the light stop getting out?",
      saw: "80° gives only 24°, not 30°, because the sine of 80° is just 1.5 times the sine of 40°, not twice as big. From diamond into air nothing gets out beyond 24.4°. So a lot of the light that enters a cut diamond is reflected back inside until it comes out again at the top. That's a big part of its sparkle.",
    },
    plan: [
      "Say which side is slower. That's where the angle will be smaller, measured from the normal, the line at a right angle to the surface.",
      "Turn the known angle into its sine.",
      "The index times the sine is the same on both sides. For air the index is 1.",
      "If the new sine comes out above 1, no light gets through. Otherwise turn it back into an angle.",
      "Check the result against your first step.",
    ],
    say: {
      ask: "Why can light always get into a diamond, but not always out of it?",
      points: ["The index times the sine is the same on both sides", "On the way in the sine gets smaller, so there's always an angle that fits", "On the way out the sine gets 2.42 times bigger", "A sine can't be more than 1, so steep rays get out and slanted ones don't"],
      model: "The index times the sine has to be the same on both sides. On the way in the sine is divided by 2.42, and there's always an angle with such a small sine. On the way out the sine is multiplied by 2.42. If that comes to more than 1, no angle fits, so there's no path out, and all the light is reflected back inside.",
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
            question: `${who} sends a beam from air into an unknown clear material. The sine of the angle is ${s1} in the air and ${s2} in the material. What is the index of the material?`,
            right: { value: m, why: `1 × ${s1} = n × ${s2}, so n = ${s1} / ${s2} = ${num(m)}.` },
            wrong: [
              { value: s2 / s1, why: "The fraction is upside down. An index below 1 would mean that light is faster in there than in empty space.", mistake: "wrong-way-around", work: [`${s2} / ${s1} = ${num(s2 / s1)}`] },
              { value: s1 * s2, why: `You multiplied the two sines. The question is which number, times ${s2}, gives ${s1}.`, mistake: "wrong-way-around", work: [`${s1} × ${s2} = ${num(s1 * s2)}`] },
            ],
            typed: { unit: "", hint: "The index times the sine is the same on both sides, and for air the index is 1." },
            solution: [`The index times the sine is the same on both sides: 1 × ${s1} = n × ${s2}.`, `So n = ${s1} / ${s2} = ${num(m)}.`],
            sense: `It's more than 1, and that fits, because the angle in the material is the smaller one. So light is slower there.`,
            proof: () => solve((q) => quickestAngle(1, q, angleOf(s1)) - angleOf(s2), 1.01, 4),
          };
        }
        const value = out ? s * n : s / n;
        if (value > 0.97) return null;
        const made = {
          question: out
            ? `Inside ${name}, with n = ${n}, a beam reaches the surface at an angle whose sine is ${s}. It goes out into the air. What is the sine of its angle there?`
            : `A beam in air meets ${name}, with n = ${n}, at an angle whose sine is ${s}. What is the sine of its angle inside?`,
          right: { value, why: out ? `${n} × ${s} = 1 × sin θ₂, so the sine in the air is ${num(value)}.` : `1 × ${s} = ${n} × sin θ₂, so the sine inside is ${s} / ${n} = ${num(value)}.` },
          wrong: [
            { value: out ? s / n : s * n, why: out ? "You divided, and that's for the way in. Light is faster in the air, so that's where the angle is bigger." : `You multiplied. ${s * n > 1 ? "No angle has a sine above 1. And inside" : "Inside"} light is slower, so the angle has to get smaller.`, mistake: "wrong-way-around", work: [out ? `${s} / ${n} = ${num(s / n)}` : `${s} × ${n} = ${num(s * n)}`] },
            { value: s, why: "That would be a beam that goes straight on. This one bends, because its speed changes at the surface.", mistake: "one-part-only", work: [`sin θ₂ = ${s} as before`] },
          ],
          typed: { unit: "", hint: "The index times the sine is the same on both sides. For air the index is 1." },
          solution: [`The index times the sine is the same on both sides of the surface, and for air the index is 1.`, out ? `${n} × ${s} = 1 × sin θ₂.` : `1 × ${s} = ${n} × sin θ₂.`, out ? `sin θ₂ = ${num(value)}.` : `sin θ₂ = ${s} / ${n} = ${num(value)}.`],
          sense: out ? `The sine got bigger, so the beam leans over more in the air, where it's faster. It goes from about ${num(angleOf(s), 2)}° to ${num(angleOf(value), 2)}°.` : `The sine got smaller, so the beam goes on more steeply, as it should in a slower material. It goes from about ${num(angleOf(s), 2)}° to ${num(angleOf(value), 2)}°.`,
          proof: () => sine(out ? quickestAngle(n, 1, angleOf(s)) : quickestAngle(1, n, angleOf(s))),
        };
        return r.chance(out ? 0.6 : 0.2) ? withChoices(made) : made;
      }
      if (level === 2) {
        if (r.chance(0.35)) {
          const n = r.pick([1.3, 1.33, 1.36, 1.4, 1.47, 1.5, 1.6, 1.7]), a1 = r.pick([50, 55, 60, 65, 70, 75]), a2 = Math.round(angleOf(sine(a1) / n) * 2) / 2, s1 = round(sine(a1)), s2 = round(sine(a2)), found = s1 / s2;
          const who = r.pick(PEOPLE), stuff = r.pick(["a clear oil", "a syrup", "a clear plastic", "an unknown liquid", "a kind of glass"]);
          return {
            question: `${who} sends a beam from air into ${stuff}. It makes an angle of ${a1}° with the normal in the air, and ${num(a2)}° inside. What is the index n? (sin ${a1}° = ${s1} and sin ${num(a2)}° = ${s2})`,
            right: { value: found, why: `1 × ${s1} = n × ${s2}, so n = ${s1} / ${s2} = ${num(found)}.` },
            wrong: [
              { value: a1 / a2, why: "You divided the angles. Snell's law is about their sines, and those don't grow in proportion to the angle.", mistake: "even-growth", work: [`${a1} / ${num(a2)} = ${num(a1 / a2)}`] },
              { value: s2 / s1, why: "The fraction is upside down. An index below 1 would mean that light is faster in there than in empty space.", mistake: "wrong-way-around", work: [`${s2} / ${s1} = ${num(s2 / s1)}`] },
              { value: s1 * s2, why: `You multiplied the two sines. The question is which number, times ${s2}, gives ${s1}.`, mistake: "wrong-way-around", work: [`${s1} × ${s2} = ${num(s1 * s2)}`] },
            ],
            typed: { unit: "", hint: "Use the sines, not the angles. For air the index is 1." },
            solution: ["The index times the sine is the same on both sides, and for air the index is 1.", `1 × sin ${a1}° = n × sin ${num(a2)}°, so 1 × ${s1} = n × ${s2}.`, `n = ${s1} / ${s2} = ${num(found)}.`],
            sense: `Clear liquids and solids like these mostly lie between about 1.3 and 1.7, so this is a believable number.`,
            proof: () => solve((q) => quickestAngle(1, q, a1) - a2, 1.01, 4),
          };
        }
        const [from, n1, into, n2] = r.pick([["water", 1.33, "glass", 1.5], ["water", 1.33, "sapphire", 1.77], ["water", 1.33, "heavy glass", 1.7], ["water", 1.33, "diamond", 2.42], ["air", 1, "water", 1.33], ["air", 1, "ice", 1.31], ["air", 1, "sapphire", 1.77], ["air", 1, "diamond", 2.42], ["oil", 1.47, "water", 1.33], ["glass", 1.5, "water", 1.33], ["heavy glass", 1.7, "water", 1.33], ["glass", 1.5, "heavy glass", 1.7]] as const);
        const a1 = r.pick([35, 40, 45, 50, 55, 60, 65, 70]), s1 = round(sine(a1)), both = n1 * s1, s2 = round(both / n2);
        if (s2 > 0.95) return null;
        const a2 = angleOf(s2), swapped = (n2 * s1) / n1;
        return {
          question: `A beam in ${from} meets ${into}${into === "water" ? "" : " at a flat face"}. In the ${from} it makes an angle of ${a1}° with the normal. ${n1 === 1 ? `The index of ${into} is ${n2}` : `The index of ${from} is ${n1}, and that of ${into} is ${n2}`}. What is the angle in the ${into}, in degrees? (sin ${a1}° = ${s1})`,
          right: { value: a2, why: `${n1} × ${s1} = ${n2} × sin θ₂, so sin θ₂ = ${s2}, and the angle is ${num(a2)}°.` },
          wrong: [
            { value: (a1 * n1) / n2, why: "You used the angles themselves. Snell's law is about their sines, and at angles this big that makes a difference.", mistake: "even-growth", work: [`${a1} × ${n1} / ${n2} = ${num((a1 * n1) / n2)}°`] },
            { value: s2, why: `${s2} is the sine of the angle. There's one step left: which angle has that sine?`, mistake: "stopped-early", work: [`${n1} × ${s1} / ${n2} = ${s2}`] },
            ...(swapped < 1 ? [{ value: angleOf(swapped), why: `The two indices traded places. Light is ${n2 > n1 ? "slower" : "faster"} in the ${into}, so the angle there has to be the ${n2 > n1 ? "smaller" : "bigger"} one.`, mistake: "wrong-way-around", work: [`${s1} × ${n2} / ${n1} = ${num(swapped)}`, `That is ${num(angleOf(swapped))}°.`] }] : []),
            ...(n1 > 1 ? [{ value: angleOf(s1 / n2), why: `You left out the ${n1} of the ${from}, as if the beam came from air.`, mistake: "one-part-only", work: [`${s1} / ${n2} = ${num(s1 / n2)}`, `That is ${num(angleOf(s1 / n2))}°.`] }] : []),
            { value: a1, why: "That would be a beam that goes straight on. This one bends, because its speed changes at the surface.", mistake: "one-part-only", work: [`${a1}° on both sides`] },
          ],
          typed: { unit: "°", hint: `The index times the sine is the same on both sides. At the end you need the angle that has the sine you found, and the sin⁻¹ key on a calculator gives you that.` },
          solution: ["The index times the sine is the same on both sides of the surface.", `In the ${from}: ${n1} × sin ${a1}° = ${n1} × ${s1} = ${num(both, 5)}.`, `In the ${into}: ${n2} × sin θ₂ = ${num(both, 5)}, so sin θ₂ = ${num(both, 5)} / ${n2} = ${s2}.`, `The angle with that sine is ${num(a2)}°.`],
          sense: `Light is ${n2 > n1 ? "slower" : "faster"} in the ${into}, so the beam should go on ${n2 > n1 ? "more steeply" : "at more of a slant"}, and it does.`,
          proof: () => quickestAngle(n1, n2, a1),
        };
      }
      if (r.chance(0.55)) {
        const [liquid, n] = r.pick([["water", 1.33], ["water", 1.33], ["alcohol", 1.36], ["clear oil", 1.47], ["glycerin", 1.47], ["syrup", 1.5]] as const), looking = liquid === "water" && r.chance(0.6), h = looking ? r.pick([2, 3, 4, 5, 6, 8, 10]) : r.pick([10, 15, 20, 30, 40, 60]), unit = looking ? "m" : "cm";
        const last = round(1 / n), edge = round(angleOf(last)), radius = round(h * fine(Math.tan(edge * D))), who = r.pick(PEOPLE);
        return {
          question: looking
            ? `${who} dives ${h} m deep in a calm lake and looks up. All the light from above the water comes in through a bright round window in the surface, and around it the surface is a dark mirror. What is the radius of this window, in m? (n = 1.33)`
            : `A tiny lamp lies at the bottom of a wide tank, ${h} cm below the calm surface of ${liquid} with n = ${n}. Its light gets out only through a circle right above it. What is the radius of this circle, in cm?`,
          right: { value: radius, why: `At the edge the light skims along the surface, so sin θ = 1/${n} = ${last}, and θ = ${edge}°. Then ${h} × tan ${edge}° = ${num(radius)} ${unit}.` },
          wrong: [
            { value: h / n, why: `${last} is the sine, so it goes with the slanted side of the triangle. The ${h} ${unit} are the vertical side, so you need the tangent.`, mistake: "stopped-early", work: [`${h} / ${n} = ${num(h / n)} ${unit}`] },
            { value: h * Math.tan((90 / n) * D), why: `You divided the 90° by ${n}. Snell's law divides the sine of the angle, not the angle.`, mistake: "even-growth", work: [`90 / ${n} = ${num(90 / n)}°`, `${h} × tan ${num(90 / n)}° = ${num(h * Math.tan(round(90 / n) * D))} ${unit}`] },
            { value: h * n, why: `You multiplied the depth by the index. The index goes with the sines, not with a length.`, mistake: "wrong-way-around", work: [`${h} × ${n} = ${num(h * n)} ${unit}`] },
          ],
          typed: { unit, hint: "At the edge of the circle, the light in the air just skims along the surface, at 90°. What is its angle in the liquid?" },
          solution: [`At the edge of the circle, the light outside runs along the surface at 90°, and the sine of that is 1.`, `So ${n} × sin θ = 1 × 1, and sin θ = 1/${n} = ${last}. That makes θ = ${edge}°, the critical angle.`, `Beyond this angle the sine outside would have to be more than 1, so no light gets out.`, `The depth of ${h} ${unit} is the vertical side of the triangle, and the radius is ${h} × tan ${edge}° = ${h} × ${num(Math.tan(edge * D), 4)} = ${num(radius)} ${unit}.`],
          sense: looking ? "The radius of the window is a little more than your depth. A fish sees the whole sky and the trees on the shore squeezed into it." : "The bigger the index, the smaller the circle. That's why so much light stays trapped in a diamond.",
          proof: () => h * Math.tan(quickestAngle(1, n, 89.98) * D),
        };
      }
      const [middle, n2] = r.pick([["water", 1.33], ["oil", 1.47], ["alcohol", 1.36]] as const), [floor, n3] = r.pick([["glass", 1.5], ["heavy glass", 1.7], ["sapphire", 1.77], ["plexiglass", 1.49]] as const), a1 = r.pick([45, 50, 55, 60, 65, 70, 75]), s1 = round(sine(a1)), s3 = round(s1 / n3), a3 = angleOf(s3);
      return {
        question: `Light goes from air into a layer of ${middle} (n = ${n2}), and from there into the flat ${floor} floor of the tank (n = ${n3}). In the air it makes an angle of ${a1}° with the normal. What is its angle in the ${floor}, in degrees? (sin ${a1}° = ${s1})`,
        right: { value: a3, why: `The index times the sine is the same in every layer: ${s1} = ${n3} × sin θ₃. So sin θ₃ = ${s3} and θ₃ = ${num(a3)}°.` },
        wrong: [
          { value: angleOf(s1 / n2 / n3), why: `You divided by ${n2} and then by ${n3}. But at the second surface the light comes from ${middle}, not from air, so there you divide by ${n3} / ${n2}.`, mistake: "one-part-only", work: [`${s1} / ${n2} / ${n3} = ${num(s1 / n2 / n3)}`, `That is ${num(angleOf(s1 / n2 / n3))}°.`] },
          { value: angleOf(s1 / n2), why: `That's the angle in the ${middle}. The light still has one more surface to cross.`, mistake: "stopped-early", work: [`${s1} / ${n2} = ${num(s1 / n2)}`, `That is ${num(angleOf(s1 / n2))}°.`] },
          { value: a1 / n3, why: "You divided the angle by the index. Snell's law divides the sine.", mistake: "even-growth", work: [`${a1} / ${n3} = ${num(a1 / n3)}°`] },
        ],
        typed: { unit: "°", hint: `The index times the sine is the same in the air, in the ${middle} and in the ${floor}.` },
        solution: ["The surfaces are parallel, so light reaches the bottom of each layer at the same angle it had when it came in at the top.", `So the index times the sine is the same number everywhere, and in the air it's 1 × ${s1} = ${s1}.`, `In the ${floor}: ${n3} × sin θ₃ = ${s1}, so sin θ₃ = ${s1} / ${n3} = ${s3}.`, `That makes θ₃ = ${num(a3)}°. The ${middle} in between has dropped out.`],
        sense: `You get the same thing step by step: ${num(angleOf(s1 / n2))}° in the ${middle}, then ${num(a3)}° in the ${floor}.`,
        proof: () => quickestAngle(n2, n3, quickestAngle(1, n2, a1)),
      };
    },
  },
  {
    id: "mirror", name: "The image behind the glass",
    spot: "A mirror, an echo or a ball that bounces: where it hits, how long the path is, how big the mirror must be, or where the image seems to be.",
    teach: [
      "Hold a phone in front of the bathroom mirror and take a picture of yourself. The camera has to focus at the right distance, and if the mirror is 1 m away, it doesn't focus at 1 m but at 2. The light arrives just as if you were standing behind the glass, as far back as you are in front.",
      "So think of a mirror as a window into a second room where everything is flipped. Any path from a lamp to the mirror and on to your eye is exactly as long as a path from the lamp's copy to your eye. The shortest of those is a straight line, and the light bounces where that line goes through the window.",
      "Let's try some numbers. A lamp is 1 m from a mirrored wall and your eye is 2 m from it, and along the wall you're 6 m apart. The copy is 1 m behind the wall, so on its way to your eye the line covers 1 m to reach the wall and then 2 m more. It's a third of the way along when it goes through, so the light bounces after 2 of the 6 m. That's closer to the lamp, because the lamp is closer to the wall, and it makes both angles the same.",
    ],
    see: {
      demo: { plot: "mirrorpath" },
      guess: "Set the lamp to 3 m and the eye to 1 m. The two are 4 m apart. Where will the shortest path touch the mirror: in the middle at 2 m, closer to the lamp, or closer to the eye? Move the bounce point and watch the length and the two angles.",
      saw: "The lowest point is at 3 m, closer to the eye, because the eye is lower. There the path is 5.657 m long and both angles are 45°. At 2 m the angles are 34° and 63°, and the path is longer. The middle is right only when both are at the same height.",
    },
    plan: [
      "Draw the mirror as a line, and put a copy of one end behind it, just as far back.",
      "Draw a straight line from the other end to the copy.",
      "That line is as long as the whole path, and the light bounces where it crosses the mirror.",
      "The line has the same slant all the way, so twice as far from the mirror also means twice as far along it.",
      "Test it: at the bounce point the two angles have to match.",
    ],
    say: {
      ask: "Why can a mirror half as tall as you show you from head to shoes, no matter how far away you stand?",
      points: ["Your image stands as far behind the glass as you stand in front", "So the glass is halfway between your eyes and the image", "A window halfway there only has to be half as tall", "If you step back, the image steps back too, so the glass stays halfway"],
      model: "My image is behind the glass, as far back as I am in front. So the glass is like a window exactly halfway between my eyes and the image, and halfway there, the lines to its top and bottom are only half as far apart. If I step back, my image steps back too. The glass is still halfway, so half my height is still enough.",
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
            question: `${person} is ${H} cm tall and stands ${d} m in front of a wall. How tall does a mirror on this wall have to be, at least, to show ${person === who ? who : `the ${person.split(" ").slice(1).join(" ")}`} from hair to shoes?`,
            right: { text: `${H / 2} cm`, value: H / 2, why: "The image is as far behind the glass as the person is in front. So the glass is halfway to it, and a window there only has to be half as tall." },
            wrong: [
              { text: `${H} cm`, value: H, why: "The image is as tall as the person, but it's behind the glass, twice as far from the eyes. A window halfway there only has to be half as tall.", mistake: "picture-on-glass", work: [`${H} cm of person needs ${H} cm of mirror.`] },
              { text: "It depends, because from farther back a smaller mirror would do", value: "distance", why: "From farther back, the image is farther away too. The glass is always halfway between eyes and image, so the distance doesn't matter.", mistake: "step-back" },
            ],
            solution: [`The image seems to be ${d} m behind the glass, so it's ${2 * d} m from the eyes.`, `The glass is at ${d} m, exactly halfway.`, `The lines from the eyes to the top and bottom of the image are ${H} cm apart at the image, and half of that at the glass: ${H / 2} cm.`],
            sense: `Its lower edge has to hang halfway between the eyes and the floor. Any mirror below that would only show the floor.`,
            proof: half,
          };
        }
        const a = r.pick([0.5, 0.8, 1, 1.2, 1.5]), b = r.pick([1.5, 2, 2.4, 2.5, 3, 3.6, 4]), thing = r.pick(["a clock", "a lamp", "a picture", "a door handle"]);
        if (b < 1.4 * a) return null;
        const made = {
          question: `${who} stands ${a} m in front of a mirror. ${capital(thing)} is straight behind ${who}, ${b} m from the mirror. How far from ${who}'s eyes does the image of ${thing.replace(/^a /, "the ")} seem to be?`,
          right: { value: a + b, why: `The image is ${b} m behind the glass, and the glass is ${a} m away, so it's ${b} + ${a} = ${num(a + b)} m.` },
          wrong: [
            { value: b, why: `The image is ${b} m behind the glass, but from ${who}'s eyes to the glass it's another ${a} m.`, mistake: "one-part-only", work: [`Behind the glass: ${b} m`] },
            { value: a, why: "The image isn't on the glass. It's as far behind it as the real thing is in front.", mistake: "picture-on-glass", work: [`The glass is ${a} m away.`] },
            { value: b - a, why: `That's how far ${thing.replace(/^a /, "the ")} itself is from ${who}. But its light goes to the mirror first and then comes back.`, mistake: "one-part-only", work: [`${b} − ${a} = ${num(b - a)} m`] },
          ],
          typed: { unit: "m", hint: "How far behind the glass is the image? And how far is it from the eyes to the glass?" },
          solution: [`The image is as far behind the glass as ${thing.replace(/^a /, "the ")} is in front: ${b} m.`, `From the eyes to the glass it's ${a} m.`, `Altogether that's ${a} + ${b} = ${num(a + b)} m.`],
          sense: `That's also how far the light really travels: ${b} m to the mirror and ${a} m back.`,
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
            question: `${capital(one)} is ${A} m above ${wall}, and ${other} is ${B} m above it. Along the surface they're ${G} m apart. How far from the point straight below ${the(one)} does the light bounce?`,
            right: { value: x * small, why: `The straight line to the image goes down ${num(A + B)} m and reaches the surface after ${A} m. That's ${A}/${num(A + B)} of the way along: ${G} × ${A} / ${num(A + B)} = ${num(x * small)} m.` },
            wrong: [
              { value: (G * B) / (A + B), why: `That's the distance from the point below ${the(other)}. The light bounces closer to whichever one is lower.`, mistake: "wrong-way-around", work: [`${G} × ${B} / ${num(A + B)} = ${num((G * B) / (A + B))} m`] },
              { value: G / 2, why: "The middle is right only when both are at the same height. Here the two angles wouldn't match.", mistake: "one-part-only", work: [`${G} / 2 = ${num(G / 2)} m`] },
              { value: (G * A) / B, why: `You compared ${A} with ${B}. But the ${G} m along go with the whole distance down, ${A} + ${B} = ${num(A + B)} m.`, mistake: "one-part-only", work: [`${G} × ${A} / ${B} = ${num((G * A) / B)} m`] },
            ],
            typed: { unit: "m", hint: "Put a copy of one of them just as far below the surface, and draw a straight line to it. What fraction of the way along is it when it crosses the surface?" },
            solution: [
              `Imagine a copy of ${the(other)} ${B} m below the surface. The shortest path to it is a straight line.`,
              `On this line the light goes ${A} m down to the surface and then ${B} m more, ${num(A + B)} m in all.`,
              `The line has the same slant all the way. When it crosses the surface it has done ${A} of the ${num(A + B)} m down, so it has also done ${A}/${num(A + B)} of the ${G} m along.`,
              `${G} × ${A} / ${num(A + B)} = ${num(x * small)} m.`,
            ],
            sense: `That leaves ${num(G - x * small)} m on the other side, and the two slopes match: ${num(x * small)} / ${A} = ${num(k)} and ${num(G - x * small)} / ${B} = ${num(k)}.`,
            proof: () => lowest((q) => Math.hypot(q, A) + Math.hypot(G - q, B), 0, G),
          };
        }
        const [up, along, way] = r.pick([[3, 4, 5], [5, 12, 13], [8, 6, 10], [6, 8, 10], [8, 15, 17], [9, 12, 15], [12, 9, 15], [12, 16, 20], [15, 8, 17], [15, 20, 25], [7, 24, 25]] as const), a = r.int(1, up - 1), b = up - a, [A, B, G, L] = [a, b, along, way].map((v) => round(v * small));
        if (!real(A, B)) return null;
        const under = A + Math.hypot(G, B), direct = Math.hypot(G, A - B);
        return {
          question: `${capital(one)} is ${A} m above ${wall}, and ${other} is ${B} m above it. Along the surface they're ${G} m apart. Light goes from ${the(one)} down to the surface and bounces up to ${the(other)}. How long is its path?`,
          right: { value: L, why: `The path is as long as a straight line to the image: ${G} m along and ${A} + ${B} = ${num(A + B)} m down. √(${G}² + ${num(A + B)}²) = ${L} m.` },
          wrong: [
            { value: direct, why: "That's the straight path through the air. The light that bounces has to go down and come up again.", mistake: "only-the-least", work: [A === B ? `Straight across: ${G} m` : `√(${G}² + ${num(Math.abs(A - B))}²) = ${num(direct)} m`] },
            { value: under, why: `That path goes straight down first and then to ${the(other)}. It's open, but a tiny shift there already changes its length, so its neighbors cancel the light.`, mistake: "all-alike", work: [`${A} + √(${G}² + ${B}²) = ${num(under)} m`] },
          ],
          typed: { unit: "m", hint: "Fold the second half of the path down below the surface, so the whole path becomes one straight line." },
          solution: [`Imagine a copy of ${the(other)} ${B} m below the surface. Every path that bounces off the surface is as long as a path to this copy.`, `Light takes the straight one. It goes ${G} m along and ${A} + ${B} = ${num(A + B)} m down.`, `Pythagoras: ${G}² + ${num(A + B)}² = ${num(G * G + (A + B) ** 2, 5)}, and the square root is ${L} m.`],
          sense: `It's longer than the straight path through the air, ${num(direct)} m, as it has to be.`,
          proof: () => { const f = (q: number) => Math.hypot(q, A) + Math.hypot(G - q, B); return f(lowest(f, 0, G)); },
        };
      }
      if (r.chance(0.5)) {
        const [place, hs, ds, Ws, behind] = r.pick([["The rearview mirror of a car", [15, 20, 25], [50, 60, 80], [20, 25, 30, 40], "a long building"], ["A shaving mirror on the wall", [15, 20, 25], [40, 50, 60], [2, 2.5, 3], "the wall behind"], ["A mirror in a shop", [40, 50, 60], [100, 150, 200], [6, 8, 9, 12], "the wall behind"]] as const);
        const h = r.pick(hs), d = r.pick(ds), W = r.pick(Ws), D1 = d / 100, all = W + D1, times = fine(all / D1), seen = (h / 100) * times, back = behind === "the wall behind" ? `the wall behind ${who}` : behind;
        return {
          question: `${place} is flat and ${h} cm wide, and it's ${d} cm from ${who}, who looks into it with one eye. It shows ${back}, which is ${W} m from the mirror. How wide a piece of ${behind === "a long building" ? "the building" : "that wall"} can ${who} see in it, in m?`,
          right: { value: seen, why: `The image is ${W} m behind the glass, so ${num(all)} m from the eye. That's ${num(times, 4)} times as far as the glass, so the piece is ${num(times, 4)} times ${h} cm wide: ${num(seen)} m.` },
          wrong: [
            { value: h / 100, why: "That would be a picture painted on the glass. But a mirror works like a window, and the farther away things are, the more of them you see through it.", mistake: "picture-on-glass", work: [`${h} cm = ${num(h / 100)} m`] },
            { value: (2 * h) / 100, why: "Twice the size of the mirror is right only for yourself, because your image is as far behind the glass as your eyes are in front. This is much farther away.", mistake: "one-part-only", work: [`2 × ${h} = ${2 * h} cm`] },
            { value: ((h / 100) * W) / D1, why: `You compared ${W} m with the ${d} cm. But the distance from the eye to the image is the two together.`, mistake: "one-part-only", work: [`${W} / ${num(D1)} = ${num(W / D1, 4)}`, `${num(W / D1, 4)} × ${num(h / 100)} = ${num((h / 100) * fine(W / D1))} m`] },
          ],
          typed: { unit: "m", hint: "Think of the mirror as a window. How many times farther from the eye is the image than the glass?" },
          solution: [
            `The image is as far behind the glass as the real thing is in front: ${W} m.`,
            `From the eye it's ${num(D1)} m to the glass and ${W} m more to the image, ${num(all)} m in all.`,
            `That's ${num(all)} / ${num(D1)} = ${num(times, 4)} times as far. So lines from the eye through the left and right edges of the glass are ${num(times, 4)} times as far apart there as they are at the glass.`,
            `${num(h / 100)} × ${num(times, 4)} = ${num(seen)} m.`,
          ],
          sense: "If you come closer to the mirror, you see more of what's behind you, just as at a real window. Only for your own image does the distance make no difference.",
          // How high up may a point be, so that its shortest way still touches the glass at the upper edge?
          proof: () => 2 * solve((y) => lowest((q) => Math.hypot(D1, q) + Math.hypot(W, y - q), 0, y) - h / 200, h / 200, 100),
        };
      }
      const [sum, along, way] = r.pick([[30, 40, 50], [50, 120, 130], [60, 80, 100], [40, 30, 50], [60, 45, 75], [80, 60, 100], [80, 150, 170], [90, 120, 150], [50, 100, Math.hypot(50, 100)], [60, 100, Math.hypot(60, 100)]] as const), a = 5 * r.int(1, sum / 5 - 1), b = sum - a, k = r.pick([1, 2, 5]), middle = Math.hypot(along / 2, a) * k + Math.hypot(along / 2, b) * k;
      const [story, place, second] = r.pick([
        [`${who} walks from a tent to a straight river, gets water anywhere along the bank, and brings it to a campfire`, "The tent", "campfire"],
        ["A horse goes from its stable to a straight river, drinks anywhere along the bank, and goes on to a gate", "The stable", "gate"],
        [`${who} runs from a hut to the straight shore of a lake, rinses a pot anywhere along it, and runs on to a boathouse`, "The hut", "boathouse"],
        ["A robot rolls from its charger to a long straight wall, touches it anywhere, and rolls on to a door", "The charger", "door"],
      ] as const), bank = story.includes("wall") ? "wall" : story.includes("shore") ? "shore" : "bank";
      const first = a * k + Math.hypot(along, b) * k;
      if (bank === "wall" && (sum > 60 || k > 1)) return null;
      return {
        question: `${story}. ${place} is ${a * k} m from the ${bank} and the ${second} is ${b * k} m from it, both on the same side. Along the ${bank} they're ${along * k} m apart. How long is the shortest possible path, in m?`,
        right: { value: way * k, why: `Put a copy of the ${second} ${b * k} m behind the ${bank}. The straight line to it goes ${along * k} m along and ${a * k} + ${b * k} = ${sum * k} m across, so it's ${num(way * k, 4)} m long.` },
        wrong: [
          { value: Math.hypot(along, a - b) * k, why: `That's the straight path between the two, and it never touches the ${bank}.`, mistake: "one-part-only", work: [a === b ? `Straight there: ${along * k} m` : `√(${along * k}² + ${Math.abs(a - b) * k}²) = ${num(Math.hypot(along, a - b) * k, 4)} m`] },
          { value: first, why: `You went straight to the nearest point of the ${bank}. That's a short start, but it makes the second part too long.`, mistake: "one-part-only", work: [`${a * k} + √(${along * k}² + ${b * k}²) = ${num(first, 4)} m`] },
          { value: middle, why: `You went to the middle of the ${bank}. That's best only when both ends are equally far from it.`, mistake: "one-part-only", work: [`√(${num((along * k) / 2)}² + ${a * k}²) + √(${num((along * k) / 2)}² + ${b * k}²) = ${num(middle, 4)} m`] },
        ],
        typed: { unit: "m", hint: "This is a mirror problem in disguise. Which line is the mirror?" },
        solution: [
          "There's no light here, but it's the same question as with a mirror: what's the shortest path from one point to a line and on to a second point?",
          `Put a copy of the ${second} ${b * k} m behind the ${bank}. From any point of the ${bank}, the copy is just as far away as the real ${second}.`,
          `The shortest path to the copy is a straight line, ${along * k} m along and ${a * k} + ${b * k} = ${sum * k} m across.`,
          `√(${along * k}² + ${sum * k}²) = ${num(way * k, 4)} m.`,
        ],
        sense: "At the best point the path comes in and goes out at the same angle, just as light does at a mirror.",
        proof: () => { const f = (q: number) => Math.hypot(q, a * k) + Math.hypot(along * k - q, b * k); return f(lowest(f, 0, along * k)); },
      };
    },
  },
  {
    id: "curved-paths", name: "Curved paths through the air", concept: true,
    spot: "The speed changes little by little: hot and cold air, thin and dense air, or layers in a liquid or a glass fiber. Something seems to be where it isn't.",
    teach: [
      "Two people walk side by side, carrying a long pole across between them. One is on a path and the other is in deep sand. The one in the sand is slower, so the pole swings around, and step by step the two of them turn toward the sand, though nobody meant to turn.",
      "A beam of light is like that pole, only much smaller. If its lower side goes through slower air, the whole beam swings downward, and if its lower side goes through faster air, it swings upward. So light always curves toward the slower side. Light is slower in cold, dense air and faster in hot, thin air.",
      "Is that still the quickest path? Yes. Seen as a whole, the path bulges out into the fast air, spends more of the trip there, and comes back. That's why it curves toward the slow side.",
      "Then there's your eye. All it gets is the last bit of the light's path, and it looks straight back along that. So a thing seems to be wherever the last stretch points. If the light comes in from above, the thing looks higher than it is.",
    ],
    see: {
      demo: { module: "refraction", params: { angle: 80, index1: 1.01, index2: 1 }, sliders: ["angle", "index1"] },
      guess: "Over a hot road, slightly slower air lies on top of slightly faster air. Here the two differ by only 1 part in 100. Can such a small difference turn a beam back up? Start at 80° and go up one degree at a time.",
      saw: "At 81° the beam still gets through, and at 82° all of it goes back up, as if from a mirror. A tiny difference is enough when the light comes in nearly flat. In real air the difference is a few hundred times smaller still, so only light within a fraction of a degree of the road gets turned. That's why the wet patch is always far ahead of you and never at your feet.",
    },
    plan: [
      "Find the slow side: colder, denser, or with the bigger index.",
      "The light curves toward the slow side.",
      "Draw the whole path from the thing to the eye.",
      "Extend the last stretch straight back. That's where the thing seems to be.",
    ],
    say: {
      ask: "Why is there never any water when you get to the wet patch on a hot road?",
      points: ["The patch is light from the sky", "Near the road the air is hot, and light is faster there", "Light that comes in nearly flat curves back up to the eye", "The eye looks straight back along the last stretch and sees sky on the road", "Closer to you, the light would have to turn too sharply, so the patch moves away"],
      model: "The patch is a piece of sky. Near the road the air is very hot, and light is a little faster there, so light that comes down nearly flat curves back up and into my eye. My eye looks straight back along the last stretch and sees sky where the road is. It works only for light that comes in nearly flat, so the patch always stays far ahead of me.",
    },
    step: "When the speed changes little by little",
    make: fromCases({
      1: [
        (r) => {
          const [thing, piece] = r.pick([["the Sun", "first bright edge"], ["the full Moon", "first edge"], ["the planet Venus", "first bit of light"]] as const), sea = r.pick(["the sea", "a flat plain", "a wide lake"]);
          return {
            question: `You stand by ${sea} and wait for ${thing} to rise. Now you see its ${piece} above the horizon. Where is ${thing} really at this moment?`,
            right: ["Still below the horizon", "The air near the ground is denser and slower, so the light curves around the Earth a little. Your eye looks straight back along the last stretch, and that points too high."],
            wrong: [["Exactly where you see it", "That would be true without air. But the light came along a curve, and your eye has no way of knowing that.", "eye-trusts"], ["A little higher than it looks", "It's the other way around. The light comes in through the dense air more steeply than it would on a straight line, so things look too high.", "wrong-way-around"]],
            solution: ["The slow side is the dense air near the ground.", "Light curves toward the slow side, so its path bends downward, around the Earth.", "The last stretch comes in from a little above the true direction, and the eye looks straight back along it.", `So ${thing} looks higher than it is. At the horizon the difference is about half a degree, so it's really still below.`],
            sense: "Half a degree is about as wide as the Sun or the Moon looks. So when you see the whole disk sitting on the horizon, all of it is still below.",
            because: "Cut the air into level layers and use Snell's law at each border. On the way down the index grows, so the light gets steeper from layer to layer. It arrives more steeply than it set out, and the eye looks back along that steeper line.",
          };
        },
        (r) => {
          const [place, walker] = r.pick([["a desert plain in the afternoon", "a traveler"], ["an airport runway in summer", "a worker"], ["a wide salt flat at noon", "a cyclist"], ["a long black parking lot in the sun", "a driver"]] as const);
          return {
            question: `On ${place}, ${walker} sees a shining patch of blue water far ahead. It keeps moving away and can never be reached. What is it?`,
            right: ["Light from the sky, curved back up by hot air near the ground", "Light is faster close to the hot ground, so light that comes in nearly flat curves back up, toward the cooler air and into the eye."],
            wrong: [["A thin layer of water vapor floating just above the hot ground", "Water vapor is as clear as air. It doesn't shine any more than the air in your room does.", "heat-is-seen"], ["Real water that dries up just before anyone can get to it", "That's what the eye says, but it only looks straight back along the last stretch of the light. There's nothing there.", "eye-trusts"]],
            solution: ["The ground heats the air just above it. Hot air is thin, and light is a little faster in it.", "Light curves toward the slow side, and here that's up. So light from the sky dips down and comes back up again.", "The eye looks straight back along the last stretch and sees the blue of the sky on the ground."],
            sense: "Take a photo, and the patch is in it too. So it isn't just in your head, but it is in the wrong place.",
            because: "The patch is the color of the sky, and trees or cars in it are upside down. Vapor or heat couldn't do that.",
          };
        },
        (r) => {
          const [source, behind] = r.pick([["a campfire", "the trees behind it seem"], ["a hot barbecue", "the fence behind it seems"], ["a burning candle", "the print on the page behind it seems"], ["the engine of a parked airplane", "the houses behind it seem"], ["a hot radiator", "the flowers on the curtain behind it seem"]] as const);
          return {
            question: `You look across the top of ${source}, and ${behind} to dance and wobble. What are you seeing?`,
            right: ["Light from behind, bent back and forth by hot and cold air", "Streams of hot and cold air keep passing by. Each one bends the light a little differently, so the place it seems to come from keeps shifting."],
            wrong: [["The heat itself, which you can see as it rises through the air", "You can't see heat itself. With nothing behind it, you'd see nothing there at all.", "heat-is-seen"], ["Things that really shake a little as they get warm", "They aren't moving. Look past the hot air from the side, and everything holds still.", "eye-trusts"]],
            solution: ["The light comes from the things behind, and on its way to you it crosses warm and cool streams of air.", "It's faster in the warm ones, so each stream bends it a little.", "The streams move on, so the bends keep changing. The eye looks straight back along the last stretch, which points somewhere new at every moment."],
            sense: "Stars twinkle for the same reason, because their light crosses many kilometers of moving air.",
            because: "Hold a plain white sheet behind the hot air, and the dancing is gone, though the heat is still there.",
          };
        },
        (r) => {
          const [low, high, slow] = r.pick([["hot", "cool", "up"], ["cold", "warm", "down"]] as const), where = r.pick(["over a plain", "over a lake", "over a field", "over a long road"]);
          return {
            question: `On a still day the air ${where} is ${low} close to the surface and ${high} a few meters up. A beam of light starts out exactly level. Which way does it curve?`,
            right: [slow === "up" ? "Upward, toward the cool air" : "Downward, toward the cold air", "The side of the beam in the cooler air is slower. It falls behind, so the beam swings toward it."],
            wrong: [[slow === "up" ? "Downward, toward the hot air" : "Upward, toward the warm air", "That's the fast side. It runs ahead, so the beam swings away from it.", "wrong-way-around"], ["Not at all, because light travels in straight lines", "It does when the air is the same everywhere. Here the speed changes from layer to layer, and the straight line isn't the quickest path.", "shortest-is-quickest"]],
            solution: [`Light is faster in ${slow === "up" ? "hot" : "warm"} air and slower in ${slow === "up" ? "cool" : "cold"} air.`, `So the slow side is ${slow === "up" ? "above" : "below"} the beam.`, `The beam swings toward its slow side: ${slow === "up" ? "upward" : "downward"}.`],
            sense: slow === "up" ? "This is what happens over a hot road, where light from the sky is turned back up." : "This happens over cold water and snow, and then distant shores seem to float in the air.",
            because: `Think of a stack of thin layers and use Snell's law at each border. Toward the ${slow === "up" ? "cool layers above" : "cold layers below"} the index grows, so the beam turns more and more steeply in that direction.`,
          };
        },
      ],
      2: [
        (r) => {
          const [thing, sea] = r.pick([["a ship", "a cold sea in spring"], ["an island", "an icy fjord"], ["a lighthouse", "a cold lake on a warm day"], ["an iceberg", "the polar sea"]] as const);
          return {
            question: `Over ${sea} the air is coldest just above the water and gets warmer higher up. Far out there is ${thing}. How does it look from the shore?`,
            right: ["Lifted up, higher than it is", "The slow side is below, so the light curves downward and reaches the eye from a little above. The eye looks straight back along it and puts the thing too high."],
            wrong: [["Sunk down, lower than it is", "That's what happens over hot ground, where the light curves upward and reaches the eye from below.", "wrong-way-around"], ["Exactly where it is, only paler", "The layers of air bend its light. The eye can't know that, so it treats the light as if it came straight.", "eye-trusts"]],
            solution: ["Cold air is denser, and light is slower in it. So the slow side is down by the water.", "Light curves toward the slow side, so its path is an arch that bulges upward.", "It reaches the eye from slightly above, and the eye looks straight back along that last stretch.", `So ${thing.replace(/^an? /, "the ")} looks lifted. Sometimes you can even see things that are really behind the horizon.`],
            sense: "Sailors have told stories of ships sailing through the sky. In the cold air of the polar seas it's quite common.",
            because: "It's the hot road turned upside down. There the slow air is above and you see sky down on the road. Here the slow air is below, and you see the thing up in the air.",
          };
        },
        (r) => {
          const place = r.pick(["In Singapore", "In Nairobi", "In Quito", "On a ship off the coast of Gabon"]);
          return {
            question: `${place}, close to the equator, day and night should each last 12 hours in late March. The air bends sunlight around the Earth a little. What does that do to the time between sunrise and sunset?`,
            right: ["It gets a few minutes longer", "In the morning you see the Sun before it's really up, and in the evening you still see it after it's gone down. Both add to the day."],
            wrong: [["It gets a few minutes shorter", "For that, the Sun would have to look lower than it is. But the light curves toward the dense air below, so the Sun looks too high.", "wrong-way-around"], ["Nothing, because sunrise and sunset both shift equally", "They do shift by the same amount, but in opposite directions. Sunrise comes earlier and sunset comes later.", "one-part-only"]],
            solution: ["Near the horizon the Sun looks about half a degree higher than it is.", "It takes the Sun about two minutes to move half a degree across the sky.", "So in the morning it shows up about two minutes early, and in the evening it stays about two minutes longer.", "That makes the day about four minutes longer than it would be without air."],
            sense: "Tables of sunrise and sunset take this into account, with a little over half a degree.",
            because: "Seen from space, light that grazes the Earth is bent around it. So at any moment slightly more than half of the ground is in the light, and every place spends more than half of its time there.",
          };
        },
        (r) => {
          const [who, what] = r.pick([["people talking in a boat", "every word"], ["a radio on the far shore", "the music"], ["a dog on the other side", "the barking"]] as const);
          return {
            question: `On a calm evening the air just above a lake is cool, and the air higher up is still warm. From far across the water you hear ${who} surprisingly well. Sound is slower in cool air, and it takes the quickest path too. What happens?`,
            right: ["The sound curves back down toward the cool air by the water", "Sound that would have been lost in the sky swings toward its slow side, which is below. So more of it reaches you."],
            wrong: [["The water makes the sound stronger as it passes over the lake", "Water has no sound of its own to add. More of the sound that's already there comes your way.", "surface-adds"], ["The sound curves up into the warm air, where it can go faster", "The fast side of a wave runs ahead, so the wave swings away from it, toward the slow side below.", "wrong-way-around"]],
            solution: ["Sound takes the quickest path, just as light does.", "Sound is slower in cool air, so the slow side is down by the lake.", "The waves swing toward the slow side, so sound that started out slightly upward comes back down.", `So ${what} that would have gone up and away is bent back to your ear.`],
            sense: "At noon it's the other way around, with hot ground and cool air above, and voices don't carry well.",
            because: "The upper part of the wave runs ahead in the warm air, so the front of the wave tips forward and heads down toward the water.",
          };
        },
        (r) => {
          const [thing, top] = r.pick([["a white van", "roof"], ["a truck", "roof"], ["a palm tree", "crown"], ["a camel", "head"]] as const);
          return {
            question: `Far away on a hot flat road you see ${thing}, and below it a second one, upside down on its ${top}. Where does the upside-down one come from?`,
            right: ["From light that dips toward the hot road and curves back up", `Two paths lead to your eye. On the lower one, light from the ${top} comes in from farther below, so the ${top} seems to be at the bottom.`],
            wrong: [["From a film of water on the road that acts as a mirror", "The road is dry. Hot air does the same job as a mirror when light comes in nearly flat.", "heat-is-seen"], ["From your imagination, because only one path can be the quickest", "Both paths are real, and a camera shows both pictures. Each path is flat among its own neighbors.", "only-the-least"]],
            solution: ["Light reaches your eye by two paths, one nearly straight through the air and one that dips down near the hot road.", "On the second one the light curves back up, toward the cooler, slower air.", "It reaches your eye from below, and your eye looks straight back along it. So you see a second picture under the first.", "It's like a mirror on the floor: what's high up shows up low down in the picture."],
            sense: "A calm lake does the same thing, and the trees on the shore are upside down in the water.",
            because: `Follow one ray from the ${top} and one from the bottom. As with a mirror, the one from higher up reaches the eye at the steeper angle from below.`,
          };
        },
      ],
      3: [
        (r) => {
          const [thing, shape] = r.pick([["the Sun", "a round disk"], ["the full Moon", "a round disk"]] as const), place = r.pick(["over the sea", "over a wide plain", "seen from an airplane"]);
          return {
            question: `Near the horizon the air lifts what you see, and the lower it is, the more it's lifted: about 0.55° right at the horizon and about 0.45° half a degree higher up. What does ${thing}, ${shape}, look like ${place} just before it sets?`,
            right: ["Flattened, wider than it is tall", "Its lower edge is lifted more than its upper edge. So the two get closer together, while the width stays the same."],
            wrong: [["Stretched, taller than it is wide", "For that, the upper edge would have to be lifted more. But light from the upper edge comes through less of the dense air.", "wrong-way-around"], ["As round as ever, only higher up", "That would be true if the whole disk were lifted equally. But the lower edge is lifted more.", "one-part-only"]],
            solution: ["Light from the lower edge comes through more dense air than light from the upper edge.", "So the lower edge is lifted by about 0.55° and the upper edge by about 0.45°.", "The disk is about 0.5° tall. It loses 0.1° of that, so it looks only about 0.4° tall.", "Nothing squeezes it from left to right, so it stays 0.5° wide."],
            sense: "Look at photos of sunsets over the sea. The Sun really is an oval in them, about a fifth less tall than it is wide.",
            because: "Imagine rows of lights at equal steps in height. Once the air has lifted them, the low rows are crowded together. A disk painted on those rows is squashed from below.",
          };
        },
        (r) => {
          const [from, to] = r.pick([["Japan", "Hawaii"], ["Turkey", "Canada"], ["Alaska", "Spain"], ["Indonesia", "Kenya"]] as const);
          return {
            question: `The waves of an earthquake in ${from} are picked up in ${to}. In the rock below us, the waves go faster the deeper they are. Which path did the first waves to arrive take?`,
            right: ["A curve that dips deeper than the straight line does", "Down there the waves are faster. A detour through fast rock costs distance but saves time, just like the dog's longer run on the sand."],
            wrong: [["The straight line through the Earth, since it's the shortest", "It's the shortest, but not the quickest. A little deeper the waves go faster, and that's worth a detour.", "shortest-is-quickest"], ["A curve that stays closer to the surface, where the rock is under less pressure", "The waves are slower there, so that path would be longer and slower too.", "wrong-way-around"]],
            solution: ["The first waves to arrive took the quickest path, and the quickest path spends more of the trip where the waves are fast.", "The fast rock is deep down. So the path starts out more steeply than the straight line and dips below it.", "All the way along, the waves curve toward their slow side, which is up toward the surface."],
            sense: "The arrival times at many stations tell us how fast the waves go at each depth, and that's how we know what the inside of the Earth is like.",
            because: "Cut the Earth into shells and use Snell's law at each border. On the way down, the waves enter faster shells and lean over more and more, until they run level. Then they come up again in the same way.",
          };
        },
        (r) => {
          const [setting, slow, thing] = r.pick([["In some glass fibers light is slowest along the middle and gets faster, little by little, toward the outside", "middle", "ray of light"], ["In the ocean, sound is slowest about 1 km down. Above and below that layer it's faster", "slow layer", "call of a whale"], ["In a tank with carefully stacked liquids light is slowest halfway up, and it's faster above and below", "slow layer", "beam of light"]] as const);
          return {
            question: `${setting}. A ${thing} starts out along the ${slow}, but at a slight slant. What happens to it?`,
            right: [`It bends back to the ${slow} again and again`, "Wherever it strays, the slow side is the one it came from, so it always swings back."],
            wrong: [["It gets drawn out into the faster part and is lost there", "A wave doesn't turn to where it could go faster. It swings toward its slow side.", "wrong-way-around"], ["It keeps going straight until something gets in the way", "That would be true if the speed were the same everywhere. Here one side of it is always slower than the other.", "shortest-is-quickest"]],
            solution: [`It starts at a slant, so it soon leaves the ${slow}.`, `Now the side toward the ${slow} is slower than the other side.`, "So it swings toward the slow side, comes back, and crosses over, and then the same thing happens on the other side.", `That way it weaves along the ${slow} for the whole trip.`],
            sense: "The calls of large whales have been heard more than a thousand kilometers away, carried by the slow layer of the ocean.",
            because: "Use Snell's law. Moving outward the index falls, so the sine has to grow. When it reaches 1, the path runs along the layers, and from there it can only turn back.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE);
          return {
            question: `${who} imagines a planet whose air gets thinner so quickly with height that light sent off level curves down more sharply than the ground does. What would you see if you stood on that planet?`,
            right: ["No horizon, just ground rising on all sides like the inside of a bowl", "Light from places far around the curve still reaches the eye, and it comes in from above. So the eye puts those places higher and higher."],
            wrong: [["A closer horizon than on Earth, with the ground falling away around you", "For that, light would have to curve upward, away from the ground, as it does over a hot road.", "wrong-way-around"], ["The same as on any planet of that size, because the ground is where it is", "The ground is where it is, but you see it by light that came along curves, and your eye treats them as straight lines.", "eye-trusts"]],
            solution: ["The slow side is the dense air at the ground, so light curves downward.", "Here it curves even more than the ground does. So light from beyond the usual horizon is led around to you.", "It comes in from above the horizontal line, and your eye looks straight back along it.", "The farther away a place is, the higher it looks. So the ground looks like a bowl, with you at the bottom."],
            sense: "On Earth light curves only about a sixth as sharply as the ground, so we do have a horizon. It's just a little farther away than it would be without air.",
            because: "Measure everything against rays of light instead of rulers. The rays bend down more than the ground does, so compared with them the ground bends up.",
          };
        },
      ],
    }),
  },
  {
    id: "equal-times", name: "To focus, make every path take the same time",
    spot: "Light or sound from one point comes together at another, with a dish, a ceiling shaped like an ellipse, or a lens. Or you have to find how much glass makes two paths equal.",
    teach: [
      "Some friends want to get from the same house to a restaurant at the same moment, but each one takes a different road. Whoever has the longest road takes a car, and the others walk or make a detour. It works only if every road takes equally long. A focus is a meeting like that, with thousands of paths and one arrival time.",
      "If the material is the same everywhere, equal times mean equal lengths. Mark two points on paper, 8 cm apart, and find all the places where the two distances add up to 10 cm: 5 and 5, 4 and 6, 3 and 7. They lie on an ellipse, and the two points are its focuses. Bend a mirror into that shape, and every path from one focus to the mirror and on to the other is 10 cm long.",
      "Glass gives you a second way to do it. The straight path through the middle of a lens is too short, so that's where you put glass. A piece with n = 1.5 that's 2 cm thick counts as 3 cm of air, so it makes the path count 1 cm longer. Every centimeter of glass adds the part of n above 1, which is half a centimeter here.",
    ],
    see: {
      demo: { plot: "lensdelay" },
      guess: "Light starts 30 cm in front of a lens. Set the focal length to 12 cm. One curve shows how much longer the path is toward the edge, and the other shows how much time is saved there because the glass is thinner. How far away does the screen have to be for the two to cancel? Start at 30 cm and move it.",
      saw: "At 20 cm the sum lies flat on zero across the whole lens. All the paths take the same time, and the image there is sharp. At 25 cm the light by way of the edge is already 0.7 trillionths of a second early, and that's more than 350 waves of green light.",
    },
    plan: [
      "Pick two paths from the start to the focus. The middle and the edge are usually the easiest.",
      "Write down the length of each one, stretch by stretch.",
      "Glass counts n times. When it replaces air, each centimeter of it adds n − 1 centimeters.",
      "Set the two totals equal and solve for what the question asks.",
    ],
    say: {
      ask: "Why is a satellite dish curved exactly the way it is, and not flat like a mirror on the wall?",
      points: ["The waves come from far away, as one flat front", "They should all meet at the receiver in step", "So every path, by way of the middle or the rim, has to be equally long", "A flat plate would send the waves back side by side, and they'd never meet"],
      model: "The waves from the satellite arrive as one flat front. To give a strong signal, everything that hits the dish has to reach the receiver at the same moment, so the path by way of the middle and the path by way of the rim must be equally long. A wave that hits the rim gets there sooner, so it needs a longer path from there. The curve of the dish makes that work out at every point. A flat plate would just send the waves straight back.",
    },
    step: "Make every path equally quick",
    make: (r, level): Made | null => {
      const who = r.pick(PEOPLE);
      if (level === 1) {
        if (r.chance(0.55)) {
          const [room, sound] = r.pick([["A hall has a ceiling shaped like an ellipse", "a whisper"], ["An old chapel has a stone ceiling shaped like an ellipse", "a whisper"], ["An old subway station has a vault shaped like an ellipse", "a quiet voice"], ["A museum has a hall with a ceiling shaped like an ellipse", "the ticking of a watch"]] as const);
          const a = r.int(4, 14), b = r.int(8, 24), c = r.not(4, 22, [a, b]), d = a + b - c;
          if (d < 3) return null;
          const made = {
            question: `${room}. Sound that starts at one focus, such as ${sound}, comes together again at the other. One path goes ${a} m to the ceiling and then ${b} m on to the second focus. Another path goes ${c} m to the ceiling. How many meters does it still have to go?`,
            right: { value: d, why: `All the paths are equally long: ${a} + ${b} = ${a + b} m. So there are ${a + b} − ${c} = ${d} m to go.` },
            wrong: [
              { value: b, why: "The second parts don't have to match. It's the whole path that's always the same, both parts together.", mistake: "one-part-only", work: [`${b} m, as on the first path`] },
              { value: c, why: `That's right only for a path by way of the very middle. The whole path has to be ${a + b} m, and ${c} + ${c} isn't.`, mistake: "one-part-only", work: [`${c} m to the ceiling and ${c} m from it`] },
              { value: b + c - a, why: "You kept the difference the same. What stays the same is the sum of the two parts.", mistake: "wrong-way-around", work: [`${b} − ${a} = ${num(b - a)}`, `${c} ${b - a < 0 ? "−" : "+"} ${Math.abs(b - a)} = ${num(b + c - a)}`] },
            ].filter((w) => w.value > 0),
            typed: { unit: "m", hint: "If everything arrives together, what has to be the same for all the paths?" },
            solution: ["The sound comes together because it all arrives at the same moment. So all the paths are equally long.", `The first path is ${a} + ${b} = ${a + b} m long.`, `The second one has to be ${a + b} m too. After ${c} m there are ${a + b} − ${c} = ${d} m to go.`],
            sense: `It's like the string and the pencil: one part gets ${c > a ? "longer" : "shorter"}, and the other gets ${c > a ? "shorter" : "longer"} by the same amount.`,
            // Lay the oval out on the ground and measure the second distance on it.
            proof: () => { const long = (a + b) / 2, e = (Math.max(Math.abs(a - long), Math.abs(c - long)) + long) / 2, x = ((c - long) * long) / e, y = Math.sqrt((long * long - e * e) * (1 - (x / long) ** 2)); return Math.hypot(e - x, y); },
          };
          return r.chance(0.4) ? withChoices(made) : made;
        }
        const deep = r.pick([5, 8, 10, 12, 15, 20, 25]), f = deep + r.pick([20, 25, 30, 35, 40, 45, 55, 60]), [dish, wave] = r.pick([["A satellite dish", "radio waves from the satellite"], ["The mirror of a solar cooker", "sunlight"], ["A round dish for listening to birds", "the song of a bird far away"], ["A model of a radio telescope dish", "radio waves from space"]] as const);
        return {
          question: `${dish} is ${deep} cm deep. The focus, where ${wave} come${/waves/.test(wave) ? "" : "s"} together, is ${f} cm above the bottom of the dish, higher than its rim. How far is it from the rim to the focus?`,
          right: { value: f + deep, why: `A wave that hits the bottom goes ${deep} cm farther down and then ${f} cm up. One that hits the rim must have an equally long path from there, so ${f + deep} cm.` },
          wrong: [
            { value: f, why: `That's the distance from the bottom. But to get to the bottom, a wave first has to go ${deep} cm deeper, and the wave at the rim has to make up for that.`, mistake: "one-part-only", work: [`${f} cm from every point of the dish`] },
            { value: f - deep, why: "That's only how much higher the focus is than the rim. The path from the rim goes at a slant, so it's longer.", mistake: "wrong-way-around", work: [`${f} − ${deep} = ${f - deep} cm`] },
          ],
          typed: { unit: "cm", hint: "Start counting when the wave is level with the rim. How far does it still have to go by way of the bottom? And by way of the rim?" },
          solution: ["The wave comes straight down from far away, as one level front. We start counting when it's level with the rim.", `By way of the bottom it goes ${deep} cm down and ${f} cm up to the focus. That's ${f + deep} cm.`, `At the rim it's reflected right away. All the paths have to be equally long, so from there it's also ${f + deep} cm.`],
          sense: "It's farther than from the bottom. The rim gets the wave first, so the path from there has to be the longer one.",
          // The rim lies on the curve h² = 4 f x, which is the shape a dish must have.
          proof: () => { const h = Math.sqrt(4 * f * deep); return Math.hypot(h, f - deep); },
        };
      }
      if (level === 2) {
        if (r.chance(0.5)) {
          const [name, n] = r.pick([["window glass", 1.5], ["plexiglass", 1.49], ["heavy glass", 1.7], ["heavy glass", 1.8], ["a clear gel", 1.33], ["sapphire", 1.77], ["a clear plastic", 1.6], ["diamond", 2.42]] as const), extra = r.pick(name === "diamond" ? [0.5, 1, 1.42] : [1, 1.5, 2, 2.4, 3, 4, 4.5, 6]), t = extra / (n - 1);
          return {
            question: `Light can go from one point to another by two paths through the air. One of them is ${extra} mm longer. How thick a plate of ${name} (n = ${n}) do you have to put in the shorter one, so that both take the same time?`,
            right: { value: t, why: `Each millimeter of it counts as ${n} mm of air, so it adds ${num(n - 1)} mm. To add ${extra} mm you need ${extra} / ${num(n - 1)} = ${num(t)} mm.` },
            wrong: [
              { value: extra / n, why: `A plate that thick does count as ${extra} mm of air. But it also replaces ${num(extra / n)} mm of air that was there before.`, mistake: "one-part-only", work: [`${extra} / ${n} = ${num(extra / n)} mm`] },
              { value: extra * (n - 1), why: `You multiplied by the part above 1. If you check it, ${num(extra * (n - 1))} mm of the plate would add only ${num(round(extra * (n - 1) ** 2))} mm.`, mistake: "wrong-way-around", work: [`${extra} × ${num(n - 1)} = ${num(extra * (n - 1))} mm`] },
              { value: extra, why: `A plate ${extra} mm thick doesn't make the path count ${extra} mm longer. It replaces air, so it adds only the part of n above 1.`, mistake: "shortest-is-quickest", work: [`The path is ${extra} mm short, so ${extra} mm of plate`] },
            ],
            typed: { unit: "mm", hint: "The plate goes where there was air before. How much does one millimeter of it add?" },
            solution: ["We count everything in millimeters of air.", `One millimeter of the plate counts as ${n}, but it replaces one millimeter of air. So it adds ${n} − 1 = ${num(n - 1)}.`, `The shorter path needs ${extra} mm more: t × ${num(n - 1)} = ${extra}.`, `t = ${extra} / ${num(n - 1)} = ${num(t)} mm.`],
            sense: n < 2 ? "The plate is thicker than the difference between the paths, because each millimeter of it adds less than a millimeter." : "Light is so slow in this material that a thinner plate is enough.",
            proof: () => solve((q) => clock([[0, 0], [0, q], [0, 100]], (y) => (y < q ? 1 / n : 1)) - (100 + extra), 0.001, 99),
          };
        }
        const [gap, L] = r.pick([[6, 10], [8, 10], [24, 26], [12, 20], [16, 20], [30, 34], [16, 34], [24, 30], [18, 30], [40, 50], [10, 26], [14, 50], [40, 58], [42, 58]] as const), outside = r.chance(0.5), top = Math.sqrt(L * L - gap * gap) / 2;
        if (outside) return {
          question: `${who} draws an ellipse with two pins ${gap} cm apart and a string of ${L} cm, tied to both pins and pulled tight by a pencil. How far is the pencil from the nearer pin when it's in line with both pins, out beyond one of them?`,
          right: { value: (L - gap) / 2, why: `The string goes from the far pin past the near one to the pencil, and back. It covers the ${gap} cm between the pins once, and the other ${L - gap} cm go out and back.` },
          wrong: [
            { value: L - gap, why: "That's what's left of the string. But it goes out to the pencil and back again.", mistake: "stopped-early", work: [`${L} − ${gap} = ${L - gap} cm`] },
            { value: L / 2, why: "That's how far the pencil is from each pin when it's equally far from both.", mistake: "one-part-only", work: [`${L} / 2 = ${num(L / 2)} cm`] },
            { value: (L + gap) / 2, why: "That's the distance from the farther pin. The question asks for the nearer one.", mistake: "stopped-early", work: [`(${L} + ${gap}) / 2 = ${num((L + gap) / 2)} cm`] },
          ],
          typed: { unit: "cm", hint: "Follow the string from one pin to the pencil and on to the other pin. Which stretch does it cover twice?" },
          solution: [`The string is always ${L} cm long, and that's the distance to one pin plus the distance to the other.`, `In line with the pins, the pencil is x from the near pin and x + ${gap} from the far one.`, `x + x + ${gap} = ${L}, so 2 x = ${L - gap} and x = ${num((L - gap) / 2)} cm.`],
          sense: `Check: ${num((L - gap) / 2)} + ${num((L + gap) / 2)} = ${L} cm.`,
          proof: () => solve((x) => x + Math.abs(x + gap) - L, 0, L),
        };
        return {
          question: `A hall has a ceiling shaped like an ellipse, with its two focuses ${gap} m apart. Every path from one focus to the ceiling and on to the other is ${L} m long. How high is the ceiling above the line between the focuses, right over the middle?`,
          right: { value: top, why: `By way of the middle, both halves of the path are ${num(L / 2)} m long. Each is the long side of a right triangle with ${num(gap / 2)} m along the floor, so the height is ${num(top)} m.` },
          wrong: [
            { value: L / 2, why: "That's the slanted path from one focus up to the ceiling. The height is the vertical side of the triangle.", mistake: "stopped-early", work: [`${L} / 2 = ${num(L / 2)} m`] },
            { value: (L - gap) / 2, why: "That's how far the ellipse reaches past each focus along the floor, not how high it is.", mistake: "one-part-only", work: [`(${L} − ${gap}) / 2 = ${num((L - gap) / 2)} m`] },
            { value: Math.sqrt(L * L - gap * gap), why: "You used the whole path and the whole distance. The triangle over the middle has only half of each.", mistake: "one-part-only", work: [`√(${L}² − ${gap}²) = ${num(2 * top)} m`] },
          ],
          typed: { unit: "m", hint: "Over the middle the two halves of the path are equally long. Draw the right triangle under one of them." },
          solution: [`All the paths are ${L} m long. By way of the middle both halves are the same, ${num(L / 2)} m each.`, `Along the floor each half covers ${num(gap / 2)} m.`, `Pythagoras: the height is √(${num(L / 2)}² − ${num(gap / 2)}²) = √${num((L * L - gap * gap) / 4, 4)} = ${num(top)} m.`],
          sense: `The straight path between the focuses is ${gap} m, so the path by way of the ceiling is ${L - gap} m longer.`,
          proof: () => solve((h) => 2 * Math.hypot(gap / 2, h) - L, 0, L),
        };
      }
      if (r.chance(0.5)) {
        const s = r.pick([10, 12, 15, 20, 24, 30, 40]), h = r.pick([2, 3, 4, 5]), same = r.chance(0.5), s2 = same ? s : r.pick([10, 12, 15, 20, 24, 30, 40]), n = r.pick([1.5, 1.6, 1.7, 1.8]);
        if (h > s / 3 || h > s2 / 3) return null;
        const w1 = round(Math.hypot(s, h), 5), w2 = round(Math.hypot(s2, h), 5), extra = Number((w1 + w2 - s - s2).toFixed(4)), t = extra / (n - 1);
        if (extra < 0.15 || t > 2) return null;
        return {
          question: `${who} wants all the light from a small lamp to meet at one point ${s + s2} cm away. A thin lens stands between them, ${s} cm from the lamp${same ? ", exactly halfway" : ` and ${s2} cm from the point`}. It's ${h} cm from its middle to its edge, where the glass (n = ${n}) thins out to nothing. How thick does the glass have to be in the middle, in cm?`,
          right: { value: t, why: `By way of the edge the path is ${num(w1, 5)} + ${num(w2, 5)} − ${s + s2} = ${num(extra)} cm longer. Each centimeter of glass adds ${num(n - 1)}, so ${num(extra)} / ${num(n - 1)} = ${num(t)} cm.` },
          wrong: [
            { value: extra, why: "That's how much longer the path by way of the edge is. But the glass replaces air, so each centimeter of it makes up for only part of a centimeter.", mistake: "stopped-early", work: [`${num(w1, 5)} + ${num(w2, 5)} − ${s + s2} = ${num(extra)} cm`] },
            { value: extra / n, why: `Glass counts ${n} times, but the air it replaces counts once. So you gain only ${num(n - 1)} for each centimeter.`, mistake: "one-part-only", work: [`${num(extra)} / ${n} = ${num(extra / n)} cm`] },
            { value: (w1 - s) / (n - 1), why: "You looked only at the path from the lamp to the lens. The second part, from the lens to the point, is longer by way of the edge too.", mistake: "one-part-only", work: [`${num(w1, 5)} − ${s} = ${num(w1 - s)}`, `${num(w1 - s)} / ${num(n - 1)} = ${num((w1 - s) / (n - 1))} cm`] },
          ],
          typed: { unit: "cm", hint: "Use Pythagoras to find the path by way of the edge, once on each side. How much longer is it than the path through the middle?" },
          solution: [
            "All the paths have to take the same time, so we compare the one through the middle with the one by way of the edge.",
            `By way of the edge: √(${s}² + ${h}²) + √(${s2}² + ${h}²) = ${num(w1, 5)} + ${num(w2, 5)} = ${num(w1 + w2, 5)} cm.`,
            `Straight through the middle it's ${s + s2} cm, so that path is ${num(extra)} cm short.`,
            `The glass replaces air, so each centimeter of it adds ${n} − 1 = ${num(n - 1)}.`,
            `So the thickness is ${num(extra)} / ${num(n - 1)} = ${num(t)} cm.`,
          ],
          sense: "A magnifying glass is also a few millimeters to a few centimeters thick. A wider lens would have to be much thicker.",
          proof: () => solve((q) => clock([[0, 0], [0, s - q / 2], [0, s + q / 2], [0, s + s2]], (y) => (Math.abs(y - s) < q / 2 ? 1 / n : 1)) - clock([[0, 0], [h, s], [0, s + s2]], () => 1), 0.01, 9.9),
        };
      }
      const [half, deep, thing] = r.pick([[40, 10, "A satellite dish"], [60, 15, "A satellite dish"], [30, 5, "A solar cooker"], [50, 12.5, "A solar cooker"], [60, 20, "A solar cooker"], [20, 4, "A dish for recording birds"], [30, 10, "A dish for recording birds"], [100, 20, "A radio dish"], [120, 30, "A radio dish"], [150, 25, "A radio dish"], [200, 40, "A radio dish"], [90, 27, "A satellite dish"], [45, 9, "A satellite dish"], [6, 2.5, "The mirror of a headlight"], [8, 3.2, "The mirror of a headlight"], [5, 2, "The mirror of a flashlight"], [3, 1.2, "The mirror of a flashlight"]] as const), k = r.pick([1, 1, 1.2, 1.5, 0.8]), H = round(half * k), X = round(deep * k), f = (H * H) / (4 * X);
      const lamp = thing.startsWith("The mirror");
      return {
        question: `${thing} is ${num(2 * H)} cm across and ${num(X)} cm deep, and curved so that all the paths are equally long. How far from the bottom of the curve ${lamp ? "does the tiny lamp have to be, so that the light leaves as one straight beam" : thing === "A solar cooker" ? "does the sunlight come together" : "do the waves from far away meet"}? Give the answer in cm.`,
        right: { value: f, why: `By way of the bottom: ${num(X)} + f. By way of the rim: √(${num(H)}² + (f − ${num(X)})²). If those are equal, ${num(H)}² = 4 × ${num(X)} × f, so f = ${num(f)} cm.` },
        wrong: [
          { value: ((2 * H) ** 2) / (4 * X), why: `You used the full width. The triangle at the rim has the distance from the middle to the rim in it, and that's ${num(H)} cm.`, mistake: "one-part-only", work: [`${num(2 * H)}² / (4 × ${num(X)}) = ${num(((2 * H) ** 2) / (4 * X))} cm`] },
          { value: (H * H) / (2 * X), why: "Both sides of the equation have a term with f in it, 2 f x on one side and −2 f x on the other, where x is the depth. Together they make 4 f x.", mistake: "one-part-only", work: [`${num(H)}² / (2 × ${num(X)}) = ${num((H * H) / (2 * X))} cm`] },
          { value: (X * X) / (4 * H), why: "The two lengths traded places. A flat dish, with a small depth, has to have its focus far away.", mistake: "wrong-way-around", work: [`${num(X)}² / (4 × ${num(H)}) = ${num((X * X) / (4 * H))} cm`] },
        ],
        typed: { unit: "cm", hint: "Call the distance f. Start when the wave is level with the rim, and write down the path by way of the bottom and the path by way of the rim." },
        solution: [
          `${lamp ? "Light can retrace its path, so we can ask where a straight beam from far away would meet. " : ""}Call the distance f, and start counting when the wave is level with the rim.`,
          `By way of the bottom: ${num(X)} cm down and f back up, so f + ${num(X)}.`,
          `By way of the rim: a slanted path, ${num(H)} cm to the side and f − ${num(X)} up. That's √(${num(H)}² + (f − ${num(X)})²).`,
          `The two have to be equal. If we square both sides, the root is gone: f² + 2 × ${num(X)} × f + ${num(X)}² = ${num(H)}² + f² − 2 × ${num(X)} × f + ${num(X)}².`,
          `f² and ${num(X)}² are on both sides, so they cancel. Move the 2 × ${num(X)} × f from the right over to the left, and you have it twice: 4 × ${num(X)} × f = ${num(H)}².`,
          `f = ${num(H * H, 6)} / ${num(4 * X)} = ${num(f)} cm.`,
        ],
        sense: `Check it: by way of the bottom it's ${num(f + X, 4)} cm, and by way of the rim √(${num(H)}² + ${num(Math.abs(f - X), 4)}²) = ${num(Math.hypot(H, f - X), 4)} cm.`,
        proof: () => solve((q) => q + X - Math.hypot(H, q - X), 0.01, 5000),
      };
    },
  },
  {
    id: "flat-among-neighbors", name: "Not the least, but flat", concept: true,
    spot: "Light takes a path that isn't the quickest of all, or several paths at once. Or you have to decide whether light takes a certain path.",
    teach: [
      "Imagine hiking over hills in thick fog. You can't see anything, but your feet can tell you something. On a slope, a step to the side takes you up or down. At the very bottom of a valley a small step changes nothing you could feel, and on the very top of a hill it's just the same. So your feet can't tell the lowest place from the highest one, but they can tell flat ground from a slope.",
      "You can test a path of light the same way. Shift it a little. If the time changes right away, longer on one side and shorter on the other, the path is on a slope, and light doesn't arrive that way. If the time stays almost the same whichever way you shift it, the path is flat, and light uses it.",
      "How flat is flat? If you go one step away from the best place, the time grows by some tiny amount. Two steps away it's four times that, and ten steps away it's a hundred times. So right next to the best place you lose practically nothing, and that's true for a whole little bundle of neighbors.",
      "There can be more than one flat place. A lamp across a lake has two, the straight path and the path by way of the water. Light takes both, even though one of them is longer.",
    ],
    see: {
      demo: { plot: "mirrorpath" },
      guess: "Set the lamp and the eye to 1 m. The best bounce point is then in the middle, at 2 m. Read off the length there. How much longer is the path at 2.1 m, and how much longer at 3 m, which is ten times as far off? Will it be ten times as much?",
      saw: "In the middle the path is 4.472 m long. At 2.1 m it's 4.473, only 1 mm more. At 3 m it's 4.576, about 104 mm more. So being ten times as far off costs about a hundred times as much, and that's what flat means.",
    },
    plan: [
      "Pick the path you want to test.",
      "Shift it a little to one side, and then to the other. How does the time change?",
      "If it's longer on one side and shorter on the other, that's a slope, and light doesn't take the path.",
      "If it hardly changes on either side, it's flat, and light takes it even if other paths are quicker.",
      "Near a flat place, twice the shift costs four times the time.",
    ],
    say: {
      ask: "If light always takes the quickest path, why can I see a lamp in a mirror at all? The straight path is quicker.",
      points: ["\"Least time\" isn't quite the right name", "What counts is that close neighbors take almost the same time", "The straight path is flat among its neighbors", "The path by way of the one right spot on the mirror is flat among its own neighbors too"],
      model: "Because it doesn't have to be the quickest of all. Light takes every path whose close neighbors take almost the same time. The straight path is like that, but so is the path by way of one certain spot on the mirror: if you move the spot a little, the length hardly changes. So light takes both, and I see the lamp twice.",
    },
    step: "Least time, or just flat?",
    make: fromCases({
      1: [
        (r) => {
          const [lamp, mirror] = r.pick([["a lighthouse", "the calm water of the bay"], ["a street lamp", "a big puddle"], ["the evening star", "a still pond"], ["a candle", "a polished table"], ["the headlights of a car", "a wet road without wind"]] as const);
          return {
            question: `You see ${lamp} directly, and once more in ${mirror}. The path by way of the surface is longer. Why does light take it anyway?`,
            right: ["Because its close neighbors take almost the same time", "A path doesn't have to be the quickest of all. It only has to be flat among its own neighbors, and this one is."],
            wrong: [["Because the two paths take exactly the same time", "They don't. The path by way of the surface is a detour, so it takes longer.", "only-the-least"], ["Because light arrives from every spot of the surface equally", "Then the whole surface would glow. You see the light in one place only, so one path must be special.", "all-alike"]],
            solution: ["Compare the path by way of the surface with its neighbors, not with the straight path.", "Shift the bounce point a little. One half of the path gets longer, and the other half gets shorter by the same amount.", "So the time hardly changes. The path is flat, and light takes it."],
            sense: "The picture in the surface is paler, because much of the light is lost there, but it's just as sharp as the lamp itself.",
            because: "The straight path and the path by way of the surface aren't next to each other, so neither one can spoil the other. In the same way, two valleys in different places both have a flat bottom.",
          };
        },
        (r) => {
          const [off1, cost] = r.pick([[1, 0.01], [2, 0.04], [1, 0.02], [3, 0.1]] as const), k = r.pick([2, 3, 4, 5, 10].filter((q) => q * off1 <= 10)), who = r.pick(["A dog", "A lifeguard", "A runner"]);
          return {
            question: `${who} takes the quickest path over sand and water to a goal. Entering the water ${off1} m from the best place costs ${cost} seconds. About how much does it cost to enter ${k * off1} m from it?`,
            right: [`About ${many(cost * k * k, "second")}`, `Near the lowest point the loss grows with the square of the distance. Being ${k} times as far off costs ${k} × ${k} = ${k * k} times as much.`],
            wrong: [[`About ${many(cost * k, "second")}`, `That would be a steady slope. But at the best place the curve is flat, and it gets steeper the farther you go.`, "even-growth", [`${cost} × ${k} = ${num(cost * k)}`]], [`Still about ${cost} seconds, because near the best place nothing changes`, "That's true for very small shifts. Farther out the curve rises, and faster and faster.", "one-part-only"]],
            solution: ["At the best place the curve of the time is flat, like the bottom of a bowl.", `From there it rises with the square of the distance, so twice as far off means four times the loss.`, `${k * off1} m is ${k} times as far as ${off1} m, so the loss is ${k} × ${k} = ${k * k} times as large.`, `${k * k} × ${cost} = ${many(cost * k * k, "second")}.`],
            sense: "So a tiny mistake costs practically nothing, and a big one costs a lot.",
            because: "The slope itself grows steadily from zero as you move away. So equal steps outward add more and more each time, like 1, 3, 5, 7, and those add up to the squares 1, 4, 9, 16.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE);
          return {
            question: `${who} is walking over hills in thick fog. At one spot, a small step in any direction hardly changes the height at all. What can ${who} be sure of?`,
            right: ["The spot is flat, and it could be a bottom or a top", "Your feet notice only whether the ground slopes. A bottom and a top feel the same."],
            wrong: [["It's the lowest spot in the whole country", "There may be deeper valleys somewhere else, and on a hilltop it would feel just the same.", "only-the-least"], ["It's on a steady slope, where a small step changes the height only a little", "On a steady slope, half the step gives half the height, however small the step is. On flat ground the change shrinks much faster: half the step gives only a quarter of the height.", "even-growth"]],
            solution: ["On a slope, a step to one side takes you up and a step to the other side takes you down.", "Only where the ground is flat does a small step change nothing.", "That happens at the bottom of a valley, on top of a hill, and on a pass between two hills.", "It's the same for the paths of light. What matters is that the time is flat, not that it's the lowest."],
            sense: "That's why the exact rule for light says flat, even though its name says least.",
            because: "If the ground sloped at all, a small step in the right direction would take you down by some fraction of the step. All it takes to rule that out is a slope of zero, and you have that on a top as well as at the bottom of a valley.",
          };
        },
      ],
      2: [
        (r) => {
          const who = r.pick(PEOPLE), mirror = r.pick(["A small, sharply curved mirror is built into a room shaped like an ellipse, so that it touches the wall at one point", "In a room shaped like an ellipse, a sharply curved hollow mirror just touches the wall at one point"]);
          return {
            question: `${mirror} and lies inside the ellipse everywhere else. A lamp stands at one focus, and ${who} at the other. The path by way of the touching point is longer than all its neighbors on this mirror. Does ${who} see the lamp there?`,
            right: ["Yes, because around that point the length is flat", "A shift to either side makes the path a little shorter, but at first by hardly anything. That's all light needs."],
            wrong: [["No, because light never takes the longest path", "Light doesn't compare long and short. All that matters is that close neighbors take almost the same time.", "only-the-least"], ["Yes, but only because light takes every path by way of a mirror", "Then you'd see the lamp at every spot on it. You see it at this one, because only here do the neighbors agree.", "all-alike"]],
            solution: ["By way of the elliptical wall, all the paths are equally long.", "The mirror touches the ellipse at one point and is inside it everywhere else. So its other paths are shorter, and a string along them would hang loose.", "That makes the path by way of the touching point the longest, like the top of a hill. And the top of a hill is flat.", "Flat is what counts, so light bounces there, and the two angles match."],
            sense: "For the two angles it makes no difference how sharply the mirror curves. Only its direction at that point matters.",
            because: "Right at the touching point the mirror and the wall have the same direction, and we know that the wall sends light from one focus to the other.",
          };
        },
        (r) => {
          const thing = r.pick(["a crinkled sheet of foil", "a wavy old shop window", "a dented car door", "a pond with gentle waves"]);
          return {
            question: `At night you see the same street lamp at three different spots on ${thing}. What does that tell you about the paths of the light?`,
            right: ["On this surface there are three paths that are flat among their neighbors", "Light takes every path like that, and each one shows the lamp in its own direction."],
            wrong: [["Only one of them is the quickest, so the other two can't be real", "A camera shows all three. A path doesn't have to be the quickest, only flat among its neighbors.", "only-the-least"], ["Light arrives from every spot, and three of them just happen to be a little brighter", "In between you see no lamp at all, not even a faint one. The neighboring paths there differ too much.", "all-alike"]],
            solution: ["A curved surface can have several spots where the two angles match.", "At each of them a small shift hardly changes the length of the path.", "So there are three flat paths, and light takes all of them. Each one shows the lamp where its last stretch points."],
            sense: "On moving water the spots wander, melt together and split again. That's why lamps glitter on a pond.",
            because: "Over such a surface the length goes up and down like a landscape. A landscape can have several valleys and hilltops, and each of them is flat.",
          };
        },
        (r) => {
          const off = r.pick(["20 cm", "a hand's width", "half a step"]), who = r.pick(PEOPLE);
          return {
            question: `${who} sees a lamp in a mirror. The path by way of a spot ${off} from the right one is only 1 cm longer, which would cost light only about 30 trillionths of a second. Why don't you see a lamp there too?`,
            right: ["Because a tiny shift there already puts the neighbors out of step", "That path is on a slope. What counts isn't the extra time itself, but how quickly it changes from one neighbor to the next."],
            wrong: [["Because it takes longer, and light always takes the quickest path", "Every path by way of the mirror takes longer than the straight one, and you still see the lamp in it. So being longer isn't the reason.", "only-the-least"], ["It is there, only a little paler than at the right spot", "If you look closely, there's nothing. On a slope the neighbors cancel each other completely.", "all-alike"]],
            solution: ["Test the path by way of that spot by shifting it a little.", "The two angles don't match there, so one half gets longer faster than the other half gets shorter.", "The path changes by many waves within a millimeter or two, so the neighbors arrive out of step and cancel.", "At the right spot the change is zero, and a whole patch of neighbors arrives together."],
            sense: "One centimeter is about 20,000 waves of light, so for light it's a lot.",
            because: "Cover the right spot with a coin. The lamp is gone, though all the other spots are as open as before. So none of the light you saw came from them.",
          };
        },
        (r) => {
          const [d, best] = r.pick([["0.4 seconds", "37"], ["half a second", "42"], ["0.3 seconds", "31"]] as const);
          return {
            question: `A dog's best time to the ball is ${best} seconds, and entering the water 1 m from the best place costs it 0.01 seconds. You film it, and it arrives only ${d} later than its best time. Can you conclude that it entered within a few centimeters of the best place?`,
            right: ["No, it could easily have been several meters off", "Near the best place the time hardly changes. So even a nearly perfect time leaves a wide range of places."],
            wrong: [["Yes, because a time so close to the best means a place so close to the best", "That would be true on a steady slope. Here the curve is flat, and meters cost only fractions of a second.", "even-growth"], ["Yes, because from any other place it wouldn't be the quickest path", "It wasn't the quickest path. It was a little slower, and near a flat place many paths are only a little slower.", "only-the-least"]],
            solution: ["Near its lowest point the time grows with the square of the distance.", "One meter off costs a hundredth of a second, so ten meters cost about a whole second.", `A loss of ${d} means it was some 5 to 7 m off.`, "The time tells you little about the place, because the curve is so flat there."],
            sense: "That's good news for the dog, because it doesn't need to find the best place exactly.",
            because: "You can read it off the graph in the lesson. Draw a horizontal line a little above the lowest point, and it cuts the curve in two places that are many meters apart.",
          };
        },
      ],
      3: [
        (r) => {
          const n = r.pick([1.5, 1.33]), below = n === 1.5 ? "glass" : "water", air = r.pick([0.6, 0.75, 0.8, 0.9]), flat = r.chance(0.3), off = [0.3, 0.35, 0.4, 0.45, 0.5, 0.55, 0.6, 0.65, 0.7].filter((s) => s < air && Math.abs(air - n * s) >= 0.06);
          const inside = flat ? round(air / n, 2) : r.pick(off), gain = round(n * inside, 4), diff = air - gain, near = Math.abs(diff) < 0.02;
          const verdict = near ? "Where it crossed at first" : diff > 0 ? "Farther to the left" : "Farther to the right";
          const others = ["Where it crossed at first", "Farther to the left", "Farther to the right"].filter((v) => v !== verdict);
          const why = (v: string): [string, string, string] => v === "Where it crossed at first"
            ? [v, `One stretch grows and the other one shrinks, but the times don't balance. Each centimeter leaves a difference of ${num(Math.abs(diff))} cm of air.`, "one-part-only"]
            : v === "Farther to the left"
              ? [v, `You compared the centimeters, ${air} and ${inside}. But each one in the ${below} counts ${n} times.`, "shortest-is-quickest"]
              : [v, near ? "Gain and loss are equal, so there's nothing to win on either side." : `That would make the path even slower. Each centimeter costs ${air} and saves only ${num(gain)}.`, "wrong-way-around"];
          return {
            question: `A beam goes from air into ${below} with n = ${n}. You try shifting its crossing point 1 cm to the right. The stretch in air gets ${air} cm longer, and the stretch in the ${below} gets ${inside} cm shorter. Where does the light really cross?`,
            right: [verdict, near ? `In time, ${inside} cm of ${below} counts as ${n} × ${inside} = ${num(gain)} cm of air, about as much as the ${air} cm you lose. Nothing changes, so the place is flat.` : `In time, ${inside} cm of ${below} counts as ${n} × ${inside} = ${num(gain)} cm of air. The shift costs ${air}, so in all it ${diff > 0 ? "loses" : "gains"} ${num(Math.abs(diff))} cm.`],
            wrong: others.map(why),
            solution: [
              "We have to compare times, not centimeters, so we count everything in centimeters of air.",
              `The stretch in air grows by ${air}. The stretch in the ${below} shrinks by ${inside}, and that counts ${n} times: ${n} × ${inside} = ${num(gain)}.`,
              near ? `We lose ${air} and gain ${num(gain)}, so there's practically no change. The path is flat among its neighbors, and light takes it.` : diff > 0 ? `We lose ${air} and gain only ${num(gain)}. Moving right makes the path slower, so the better place is to the left.` : `We lose only ${air} and gain ${num(gain)}. Moving right makes the path quicker, so the better place is farther right.`,
            ],
            sense: `These numbers are the sines of the two angles. Flat means 1 × ${air} = ${n} × sin θ₂, and that's Snell's law.`,
            because: `By Snell's law, light with a sine of ${air} in the air must have a sine of ${air} / ${n} = ${num(air / n)} in the ${below}. Here the path has ${inside}${near ? ", and that agrees" : diff > 0 ? ", so it doesn't lean over enough in there" : ", so it leans over too much in there"}.`,
          };
        },
        (r) => {
          const [mirror, who] = [r.pick(["A mirror on the wall ends 30 cm before the spot where the two angles would match", "A mirror was cut off a hand's width before the spot where the two angles would match", "The part of a mirror with the matching bounce point is covered with black tape"]), r.pick(PEOPLE)];
          return {
            question: `${mirror}. Of all the paths by way of what's left of it, the one by way of its edge is the quickest. Does ${who} see the lamp at the edge?`,
            right: ["No, because the time isn't flat at the edge", "Move the spot inward, and the time grows right away. The edge is only the end of a slope, not the bottom of a bowl."],
            wrong: [["Yes, because it's the quickest path that's left", "Being the quickest isn't what counts. A path has to be flat among its neighbors, and this one isn't.", "only-the-least"], ["Yes, because every bit of the mirror sends some of the lamp's light", "Every bit does, but neighbors on a slope arrive out of step and cancel.", "all-alike"]],
            solution: ["The curve of times for the whole mirror is like a bowl, with its bottom at the matching spot. But that spot is gone.", "What's left of the mirror is on the side of the bowl, and the edge is the lowest place there.", "But the bowl still slopes there. Shift the spot inward a little, and the time changes right away.", "So no bundle of neighbors arrives together, and you don't see a lamp."],
            sense: "You know this from everyday life: step to the side, and the lamp slides past the edge of the mirror and is gone.",
            because: "At the edge the angles don't match, so by the old rule of equal angles no ray goes that way. All you can find there, with good instruments, is an extremely faint glow.",
          };
        },
        (r) => {
          const k = r.pick([2, 3, 4, 10]);
          return {
            question: `A lamp and your eye are both 1 m from a mirror, and you see the lamp almost straight ahead in it. If the bounce point is 1 mm off, the path gets longer by a millionth of a meter, or about 2 waves of light. How many waves is it if the point is ${k} mm off?`,
            right: [`About ${2 * k * k} waves`, `The extra length grows with the square of the shift: ${k} × ${k} = ${k * k} times 2 waves.`],
            wrong: [[`About ${2 * k} waves`, "That would be a steady slope. Around the best point the extra length grows with the square.", "even-growth", [`2 × ${k} = ${2 * k}`]], ["Still about 2 waves, because all paths near the best one are equally long", "That's nearly true only for the very closest neighbors. A few millimeters already make many waves.", "all-alike"]],
            solution: ["At the best point the length is flat, so the extra length starts from nothing.", "It grows with the square of the shift, so twice as far off means four times as much.", `For ${k} mm it's ${k} × ${k} = ${k * k} times as much as for 1 mm: ${k * k} × 2 = ${2 * k * k} waves.`],
            sense: "The difference is less than half a wave only within about half a millimeter. So only a tiny patch of the mirror really shows you the lamp.",
            because: `By Pythagoras each half of the path is √(1² + x²) m long. For a small x that's 1 + x²/2, so both halves together are longer by x². With x = ${k} thousandths of a meter that gives ${k * k} millionths of a meter.`,
          };
        },
        (r) => {
          const name = r.pick(["a mirror shaped like an ellipse", "a dish pointed at a star"]);
          return {
            question: `With ${name}, light comes together at a focus. All the paths there by way of the mirror take exactly the same time. Which of these paths does the light use?`,
            right: ["All of them, because each one is flat among its neighbors", "If all the times are equal, shifting a path changes nothing at all. So no path is left out."],
            wrong: [["Only the one by way of the middle, because one path has to be the quickest", "None of them is quicker than the others, so there's no reason to prefer one.", "only-the-least"], ["None, because light needs one quickest path to follow", "Light doesn't need a single quickest path. It needs neighbors that agree, and here all of them do.", "only-the-least"]],
            solution: ["Test any path by way of the mirror by shifting its bounce point a little.", "The new path takes the same time as the old one, because all of them take the same time.", "So every path is flat, and light takes all of them.", "That's why a focus is so bright: light from the whole mirror arrives at one point, in step."],
            sense: "On a flat mirror only a patch about a millimeter wide brings the light. Here the whole mirror does.",
            because: "Cover any part of such a mirror, and the focus gets a little darker, no matter which part it is. So every part must have been bringing light.",
          };
        },
      ],
    }),
  },
  {
    id: "neighbors-in-step", name: "Why it works: neighbors in step", concept: true,
    spot: "You're asked why light keeps to one path, what a hole or a cover changes, or why sound goes around corners and light doesn't.",
    teach: [
      "Think of a crowd clapping. If everybody claps at the same moment, you hear a bang. If each person claps a little later than the one beside them, you hear a steady rustle, and nothing stands out. Light on its many paths is like that crowd. Every path brings its wave to your eye, and what counts is whether the waves arrive at the same moment.",
      "Near the flat place the paths take almost the same time, so their waves arrive in step and add up to something strong. On a slope each path is a bit slower than the one beside it. So for every wave that's going up when it arrives, there's another one a little to the side that's going down, and the two cancel. Nothing is left of those paths, and it looks as if light had never tried them.",
      "So a ray isn't a thing that flies along a line. It's what remains when all the other paths have canceled each other. If you use a tiny hole to block the paths that do the canceling, light shows up where there was none before.",
      "How wide is the bundle of paths that counts? It reaches out to where a path is half a wave longer. For light in a room it's about a millimeter wide. For longer waves it's wider, and for sound it's as wide as a door.",
    ],
    see: {
      demo: { plot: "patharrows" },
      guess: "The first curve shows the wave of each path, and the second one adds them up from the left. Set the shortness of the waves to 0.5 and see where the total climbs. Then set it to 2, so that the waves are four times as short. Will the part that matters get four times as narrow?",
      saw: "It gets only half as wide. The paths that are less than half a wave late reach out to 1 at first, and then to 0.5. That's because the extra length grows with the square of the distance. Outside that part the curve flips up and down, and the total hardly moves.",
    },
    plan: [
      "Find the flat place. Around it is the bundle of paths whose waves arrive in step.",
      "Ask what's open and what's blocked. Does the whole bundle get through?",
      "If the opening is many waves wide, neighbors cancel everything off to the side, and you get a sharp ray.",
      "If it's only about one wave wide, nothing cancels, and the light spreads out.",
    ],
    say: {
      ask: "How can light find the quickest path without trying the others first?",
      points: ["In a sense light does take every path", "Each path brings a wave to the end", "Near the flat place the waves arrive in step and add up", "Everywhere else the neighbors arrive out of step and cancel", "So what's left looks like one chosen path"],
      model: "It doesn't choose at all. In a sense a wave takes every possible path. Near the quickest one, the neighbors take almost the same time, so their waves arrive in step and add up. Everywhere else a path has a neighbor whose wave arrives half a wave later, and the two cancel. What's left looks as if the light had picked one path in advance.",
    },
    step: "But how does it know?",
    make: fromCases({
      1: [
        (r) => {
          const [source, from, to] = r.pick([["a laser pointer", "0.05 mm", "0.01 mm"], ["a laser pointer", "0.02 mm", "0.005 mm"], ["a green laser", "0.04 mm", "0.01 mm"]] as const);
          return {
            question: `You shine ${source} through a very fine slit onto a wall. Then you narrow the slit from ${from} to ${to}. What happens to the stripe of light on the wall?`,
            right: ["It gets wider and paler", "The slit is now only ten or twenty waves wide. Fewer neighbors are left to cancel the light that goes off to the sides."],
            wrong: [["It gets thinner, just as the slit does", "That's true for wide openings. A slit this narrow doesn't cut out a ray anymore. It lets the light spread.", "narrow-is-sharp"], ["It disappears, because light no longer fits through", "Less light gets through, but some always does. The wavelength isn't a thickness that has to fit.", "light-as-ball"]],
            solution: ["A wave of visible light is about 0.0005 mm long. Even at first the slit is no more than about a hundred waves wide.", "A beam stays narrow because the paths off to the side cancel each other.", "The narrower the slit, the fewer paths are left to do the canceling, so light gets farther out to the sides."],
            sense: "The stripe also gets paler, because less light comes through and it's spread over more of the wall.",
            because: "For a spot off to the side, the paths from the two edges of the slit differ in length. The light cancels only once they differ by about a whole wave, and with a narrower slit that takes a bigger angle.",
          };
        },
        (r) => {
          const [sound, place] = r.pick([["a friend talking", "the next room"], ["a radio", "the kitchen"], ["someone humming", "the bathroom"], ["a guitar", "the hall"]] as const);
          return {
            question: `The door to ${place} is open, and you're standing beside it, not in front of it. You can hear ${sound} in there, but you can't see where the sound comes from. Sound waves here are about 1 m long, and light waves half a thousandth of a millimeter. What makes the difference?`,
            right: ["The door is one wave wide for sound, but millions of waves wide for light", "Paths off to the side cancel only when the opening is many waves wide. For light it is, and for sound it isn't."],
            wrong: [["Sound can take every path, but light is only allowed to take the quickest one", "Both follow the same rule. In both cases neighbors that arrive out of step cancel. Only the wavelengths are different.", "only-the-least"], ["Light is too fast to turn the corner, like a ball that's thrown hard", "Speed isn't the reason. Radio waves are just as fast as light, and long ones go around houses and hills.", "light-as-ball"]],
            solution: ["Compare the opening with the wavelength.", "Sound: a 1 m door for waves of 1 m. That's one wave, so nothing cancels off to the side.", "Light: a door about 1 m wide for waves of 0.0005 mm. That's two million waves, so everything off to the side cancels.", "So sound comes around the corner, and light goes straight."],
            sense: "Low notes have even longer waves, so they get around corners better still. That's why you hear mostly the bass from a party far away.",
            because: "If a slit is as fine as the waves of light, light spreads out just like the sound at the door. And very high notes, with waves a few centimeters long, are already much weaker beside the door.",
          };
        },
        (r) => {
          const [from, to] = r.pick([["a lamp", "your eye"], ["a star", "a telescope"], ["a candle", "a camera"]] as const);
          return {
            question: `In a sense, waves go from ${from} to ${to} by every possible path, even the most crooked ones. So why does the light seem to come along one straight line?`,
            right: ["Only near it do the waves of neighboring paths arrive in step", "There they add up. On all the crooked paths, each wave has a neighbor that cancels it."],
            wrong: [["The waves on the crooked paths arrive too late to be seen", "They'd arrive only a tiny bit later, and the light keeps shining the whole time. Being late isn't the problem, but being out of step is.", "only-the-least"], ["All the paths count, and the straight one is the average of them", "It isn't an average. The crooked paths cancel each other and leave nothing behind.", "all-alike"]],
            solution: ["The straight line is the quickest path, and the time is flat there.", "So a small bundle of paths around it takes almost the same time, and their waves arrive in step and add up.", "Now take a crooked path. The paths beside it are quicker on one side and slower on the other, so their waves are out of step.", "Those waves cancel, so all that's left is the bundle around the straight line."],
            sense: "If you block just this bundle, with a hand or a board, the light is gone, though all the crooked paths are still open.",
            because: "If the crooked paths did count, light would come around the edge of every wall, and there wouldn't be any shadows.",
          };
        },
        (r) => {
          const n = r.pick(["half", "a third", "three quarters"]), who = r.pick(PEOPLE);
          return {
            question: `${who} sees a small lamp in a wide mirror, and then covers ${n} of the mirror with cardboard. The spot where the two angles match stays free, along with a hand's width around it. How does the lamp look now?`,
            right: ["Exactly the same as before", "The bundle of paths that arrive in step is only about a millimeter wide, and it's still open. The covered paths were canceling each other anyway."],
            wrong: [["Paler, because the light from so many spots is missing", "Those spots did send waves. But the waves from neighboring spots canceled, so nothing you saw is missing.", "all-alike"], ["You can see only part of the lamp", "The image isn't spread over the glass. It's behind the mirror, and you see it through the part that's free.", "picture-on-glass"]],
            solution: ["The light you see comes from a tiny patch around the matching spot.", "All the other spots are on a slope, where the waves of neighbors cancel.", "The cardboard covers only spots like that, so nothing changes."],
            sense: "The opposite is dramatic: put a coin on the matching spot, and the lamp is gone.",
            because: "If all you see is a lamp somewhere in a mirror, you can't tell from it how big the mirror is. If the far parts added light, big mirrors would show brighter lamps than small ones.",
          };
        },
      ],
      2: [
        (r) => {
          const [long, short, much] = r.pick([["red light to blue light", "blue light", "a bit"], ["radio waves to light", "light", "far"], ["a low hum to a high whistle", "the whistle", "much"]] as const);
          return {
            question: `Around the quickest path is a bundle of paths whose waves arrive in step. Now you go from ${long}. What happens to the width of this bundle?`,
            right: [`It gets ${much} narrower`, "With shorter waves, a smaller extra length is already half a wave. So the paths get out of step sooner."],
            wrong: [[`It gets ${much} wider`, "It's the long waves that forgive a detour. For short ones even a tiny detour is half a wave.", "wrong-way-around"], ["It stays the same, because the quickest path is the same", "The path in the middle is the same. But how far out its neighbors stay in step depends on the wavelength.", "one-part-only"]],
            solution: ["The bundle reaches out to where a path is half a wave longer than the quickest one.", `${capital(short)} has the shorter waves, so half a wave is a smaller detour.`, "So the bundle ends closer to the middle.", "It doesn't shrink in proportion, though. Waves four times as short make it half as wide."],
            sense: "That's why light, with its tiny waves, seems to run along thin lines, and why sound seems to be everywhere in a room.",
            because: "Take the extreme case of waves with no length at all. Then only the one exact path would be left, and that's a ray in geometry.",
          };
        },
        (r) => {
          const hours = r.pick(["an hour", "a whole night", "a week"]);
          return {
            question: `Light so faint that only one photon at a time crosses the room falls on a hole hardly wider than a wave. Behind it is a photographic plate. What's on the plate after ${hours}?`,
            right: ["Single dots, spread over a wide area just as bright light would be", "Each photon arrives at one place. But how likely each place is depends on all the paths through the hole, and they lead off in all directions."],
            wrong: [["Dots only straight behind the hole, because a single photon flies straight on", "A ball would do that. But for a photon every path through the hole counts, and here nothing cancels the sideways ones.", "light-as-ball"], ["A thin sharp line, because each photon has only one path", "A sharp line needs many neighbors to cancel everything beside it. Here they've been blocked.", "narrow-is-sharp"]],
            solution: ["Every photon arrives whole, as a single dot.", "Where it's likely to arrive depends on the arrows of all the paths through the hole.", "Behind such a tiny hole no direction cancels, so all of them are possible.", "Dot after dot, the photons build up the same wide spread that bright light makes all at once."],
            sense: "If you dim the light, the dots come less often, but they don't get weaker, and the pattern stays the same.",
            because: "Bright light is just a lot of photons. If each of them went straight on, bright light couldn't spread out either, and we can see that it does.",
          };
        },
        (r) => {
          const [what, wave] = r.pick([["A radio link", "waves of 10 cm"], ["A radio link", "waves of 3 cm"], ["A link between two mountain huts", "radio waves of 5 cm"]] as const);
          return {
            question: `${what} uses ${wave} over 20 km. A new house doesn't touch the straight line, but it comes within 2 m of it, and the signal gets weaker. A beam of light along the same line wouldn't be affected. Why?`,
            right: ["The bundle in step is many meters wide, and the house cuts into it", "The whole bundle brings the signal, not just the line in the middle. For light the bundle is only about 10 cm wide here."],
            wrong: [["The waves are so thick that they brush against the house as they go past", "Wavelength is measured along the path, and it isn't a thickness. What's wide is the bundle of paths that count.", "light-as-ball"], ["The house makes the straight path longer, so it isn't the quickest anymore", "The straight line is still free, and it's still the quickest. But it doesn't bring the signal alone.", "only-the-least"]],
            solution: ["The waves arrive in step on all the paths that are less than half a wave longer than the straight one.", "For waves a few centimeters long over 20 km, those paths reach many meters to the side in the middle.", "The house blocks some of them, so their share of the signal is missing.", "Light waves are about 100,000 times as short, so their bundle is a few hundred times as narrow."],
            sense: "People who build radio links keep a wide tube clear around the line, not just the line itself.",
            because: "Take a detour of 10 m to the side in the middle of 20 km. By Pythagoras each half gets longer by 10² / 20,000 m, which is half a centimeter, so both together get longer by 1 cm. For waves of 3 to 10 cm that's less than half a wave, so this path still helps.",
          };
        },
        (r) => {
          const [who, tool] = [r.pick(PEOPLE), r.pick(["a needle hole in foil", "the gap between two razor blades", "a fine scratch in a blackened glass"])];
          return {
            question: `${who} wants to make the thinnest possible ray of light in a dark room, and uses ${tool}, making it narrower and narrower. What will ${who} find?`,
            right: ["The spot on the wall shrinks at first, and then it starts to grow again", "A wide opening cuts out a ray. A very narrow one blocks the neighbors that keep the ray together."],
            wrong: [["The spot shrinks with the opening, down to a ray as thin as you like", "That's how it looks with doors and windows. But near the size of a wave, the light opens up like a fan.", "narrow-is-sharp"], ["The spot shrinks until all the light is stopped, at the width of one wave", "Even an opening that fine lets some light through. It's faint, and it goes out in all directions.", "light-as-ball"]],
            solution: ["Two things make the spot wide: the width of the opening and the spreading of the waves.", "If you make the opening narrower, the first gets smaller and the second gets bigger.", "So somewhere in between the spot is as thin as it can be. For a wall a few meters away that's about a millimeter.", "There's no such thing as an infinitely thin ray, because it takes a whole bundle of paths to make one."],
            sense: "A pinhole camera has a tiny hole instead of a lens. If you build one, you'll find that there's a best size for the hole. Make it any smaller, and the picture gets blurry again.",
            because: "In a room, the bundle that arrives in step is itself about a millimeter wide. An opening smaller than that cuts into the bundle, and what's left doesn't behave like a ray anymore.",
          };
        },
      ],
      3: [
        (r) => {
          const who = r.pick(PEOPLE);
          return {
            question: `On one part of a mirror, far from the matching spot, the waves from neighboring strips arrive up, down, up, down, and so on. ${who} scratches the silver off every second strip, exactly the ones that arrive "down". What happens?`,
            right: ["Light from the lamp now reaches the eye from this part of the mirror too", "The strips that are left all arrive in step, so they add up. Before, the scratched ones were canceling them."],
            wrong: [["Nothing, because light doesn't use this part of the mirror", "It was arriving from there all along, but it canceled itself. Now the waves that did the canceling are gone.", "only-the-least"], ["It stays dark, and the matching spot gets darker too, because there's less mirror", "The matching spot hasn't been touched. And here less mirror gives more light, because the missing strips were working against the rest.", "all-alike"]],
            solution: ["Waves arrive from this part too, but every strip has a neighbor that arrives half a wave later.", "Together they cancel, and that's why this part looks dark.", "Take away all the ones that arrive \"down\", and what's left arrives \"up\" every time.", "Now the waves add up, and light comes from a place where the two angles don't match at all."],
            sense: "A music CD does this for you. Its fine rows send light to your eye from places where a plain mirror would be dark, and each color comes from its own place.",
            because: "Count with +1 and −1. Ten strips give +1 −1 +1 −1 and so on, which adds up to 0. Without the minus strips you get 5. Scratching off silver took away only minus signs.",
          };
        },
        (r) => {
          const what = r.pick(["Light goes from a small lamp to a point on a wall", "Sound goes from a small loudspeaker to a microphone", "Radio waves go from a transmitter to a receiver"]);
          return {
            question: `${what}. In between you put up a screen with rings cut out of it. Its solid rings block exactly the paths whose waves would arrive about half a wave late, and the rest is open. How strong is what arrives, compared with no screen at all?`,
            right: ["Stronger than without the screen", "The blocked paths were working against the others. Without them, everything that arrives is in step."],
            wrong: [["Weaker, because half of the paths are blocked", "Less of the wave gets through in all. But what counts at this point is whether the parts help each other, and now they do.", "all-alike"], ["Exactly the same, because the straight path is still open", "The straight path doesn't work alone. All the open paths add up.", "only-the-least"]],
            solution: ["Without the screen, waves arrive by all the paths, some up and some down, and most of them cancel.", "The rings take away the ones that arrive down.", "Everything that's left arrives up, so the total is bigger than before.", "The screen brings the waves together at this point, like a lens without any glass."],
            sense: "Ring screens like this are really used, for example to focus X-rays, because it's very hard to make lenses for those.",
            because: "In numbers, the rings give +1 −1 +1 −1 and so on, and that adds up to about ½. The plus signs alone add up to several.",
          };
        },
        (r) => {
          const spot = r.pick(["a dark place on the wall", "a place on the wall where no light arrives"]), who = r.pick(PEOPLE);
          return {
            question: `Light falls through two very fine slits side by side onto a wall. ${who} finds ${spot} and then closes one of the slits. What happens at that place?`,
            right: ["It gets brighter", "The two waves were canceling each other there. Now one of them arrives alone, and nothing cancels it."],
            wrong: [["It stays dark, because now even less light comes through", "Less light comes through in all, but at this place the second slit was working against the first.", "all-alike"], ["It stays dark, because no straight path leads there from the open slit", "Behind a very fine slit light spreads out to all sides, so it does get there.", "only-the-least"]],
            solution: ["Each slit alone sends light to that place, because fine slits spread it everywhere.", "With both open, the two paths there differ by half a wave. One wave goes up while the other goes down, and they add up to nothing.", "If you close one slit, the other wave arrives alone, and the place isn't dark anymore."],
            sense: "So two open slits can give less light than one. You can't explain that if you picture light as little balls.",
            because: "Two arrows of length 1 that point in opposite directions give a total of 0. Take one of them away, and a total of 1 is left.",
          };
        },
        (r) => {
          const [small, big] = r.pick([["10 cm", "20 cm"], ["20 cm", "2 m"], ["15 cm", "60 cm"], ["1 m", "5 m"]] as const);
          return {
            question: `At the focus of a telescope, all the paths by way of its mirror arrive in step. A tiny step to the side of the focus, the paths from the left and right edges start to differ. How does the bright spot of a mirror ${big} wide compare with that of a mirror ${small} wide?`,
            right: ["It's smaller", "When the edges are farther apart, their paths get out of step sooner as you go to the side. So the light cancels closer to the focus."],
            wrong: [["It's bigger, because the mirror is bigger", "The spot isn't a small copy of the mirror. It ends where the paths from the two edges cancel.", "wrong-way-around"], ["It's the same size, only brighter", "It would be if every focus were an exact point. But waves have a length, so the spot has a size, and that depends on the width of the mirror.", "one-part-only"]],
            solution: ["At the focus itself all the paths take the same time.", "A little to the side, the path from one edge gets longer and the path from the other edge gets shorter.", "When the edges are far apart, this difference grows quickly and soon reaches a whole wave. That's where the light cancels.", "So a wide mirror makes a small spot, and that's why wide telescopes see finer detail."],
            sense: "It's the fine slit all over again: the narrower the opening, the wider the light spreads.",
            because: "Take a mirror hardly wider than a wave. To any place you choose, all the paths by way of it are almost equally long, so its light goes everywhere. That means wider mirrors have to give smaller spots.",
          };
        },
      ],
    }),
  },
  {
    id: "adding-arrows", name: "Add the arrows, then square",
    spot: "Several paths each give an arrow, or a wave, and you're asked for the chance, or how bright it gets.",
    teach: [
      "Go for a walk and take one step for every path, always one meter long, but in the direction that path's arrow points. At the end nobody asks how many steps you took. All that counts is how far you are from where you started, and the chance goes with the square of that distance.",
      "Take ten steps straight ahead, and you're 10 m away, and 10 × 10 is 100. Take five steps ahead and five back, and you're where you started, so the chance is 0, even though you took ten steps again. Three steps east and four steps north put you 5 m away, and that gives 25.",
      "Which way does an arrow point? Think of the hand of a clock that goes around once for every wave. A path that's a whole wave longer points the same way again. If it's half a wave longer, it points the opposite way, and a quarter of a wave makes a quarter turn.",
      "So don't square the single arrows and add the squares. That would be like counting your steps. Add first, and square last.",
    ],
    see: {
      demo: { widget: "arrowrow" },
      guess: "Take 10 arrows and set the angle between neighbors to 0°. How strong is the total, if one arrow alone counts as 1? Then turn the angle up. At how many degrees will the total first be nothing?",
      saw: "In step they reach 10 far, and the strength is 100. At 36° the chain closes and the total is nothing, because 10 × 36° is one full turn. With only 5 arrows it takes 72°. So the more paths there are, the smaller the difference that makes them cancel.",
    },
    plan: [
      "Give every path an arrow. How far has it turned? It goes around once for each whole wave of extra length.",
      "Lay the arrows head to tail. Opposite ones cancel, and for arrows at a right angle you need Pythagoras.",
      "Measure from the start of the first arrow to the tip of the last. That's the total arrow.",
      "Square it once, at the very end.",
    ],
    say: {
      ask: "Two paths lead to a detector. Each one alone gives 100 clicks an hour, but with both open there are none at all. How can two hundred turn into nothing?",
      points: ["Clicks don't add up, but arrows do", "Each path gives an arrow of the same length", "Here the paths differ by half a wave, so the arrows point in opposite directions", "Their total is zero, and zero squared is zero", "At other places the arrows agree, and there you get 400"],
      model: "The clicks don't add up, but the arrows do. Each path gives an arrow, and here one path is half a wave longer, so its arrow points the opposite way. Head to tail they lead back to the start, so the total is zero, and so is its square. Nothing has been lost, though. At other places the two arrows agree, and there you get 400 clicks instead of 200.",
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
        const n = r.int(2, 20), what = r.pick(["Neighboring paths", "Paths by way of the middle of a mirror", "Paths through a lens"]);
        if (r.chance(0.5)) {
          const p = r.pick([0.0001, 0.0002, 0.0005, 0.001, 0.002]), all = p * n * n;
          if (all > 0.5 || n < 3) return null;
          return {
            question: `${what} lead a photon to a detector. There are ${n} of them, and all their arrows point the same way. If only one of them is open, the photon has a chance of ${num(p)} of arriving. What's the chance with all ${n} open?`,
            right: { value: all, why: `The total arrow is ${n} times as long, so its square is ${n} × ${n} = ${n * n} times as big. ${n * n} × ${num(p)} = ${num(all)}.` },
            wrong: [
              { value: p * n, why: `You added the chances. It's the arrows that add up, and the chance goes with the square of their total.`, mistake: "added-chances", work: [`${n} × ${num(p)} = ${num(p * n)}`] },
              { value: p, why: "That's one path alone. The others bring their arrows too.", mistake: "one-part-only", work: [`Still ${num(p)}`] },
              { value: n * n, why: `${n * n} is how many times more likely it gets. There's one step left: multiply the ${num(p)} by it.`, mistake: "stopped-early", work: [`${n} × ${n} = ${n * n}`] },
            ],
            typed: { unit: "", hint: "How many times as long is the total arrow? And what happens to its square?" },
            solution: [`All the arrows point the same way, so head to tail they're ${n} times as long as one of them.`, `The chance goes with the square, so it's ${n} × ${n} = ${n * n} times as big.`, `${n * n} × ${num(p)} = ${num(all)}.`],
            sense: "It's still below 1, as every chance has to be.",
            proof: () => (p * watched(Array.from({ length: n }, () => [1, 0.3] as const))) / watched([[1, 0.3]]),
          };
        }
        const len = r.pick([1, 1, 2, 3, 0.5]), square = (n * len) ** 2, one = len === 1;
        const made = {
          question: one
            ? `${what} lead a photon to a detector. There are ${n} of them. Each gives an arrow of length 1, and they all point the same way. How many times more likely is the photon to arrive than with only one path open?`
            : `${what} lead a photon to a detector. There are ${n} of them. Each gives an arrow of length ${len}, and they all point the same way. What is the square of the total arrow?`,
          right: { value: square, why: `Head to tail the arrows reach ${n} × ${len} = ${num(n * len)}, and ${num(n * len)}² = ${num(square)}.` },
          wrong: [
            { value: n * len * len, why: one ? "You added the chances, one for each path. But arrows in step reach far, and it's the square of the whole length that counts." : "You squared each arrow first and then added. The arrows are added first, and only the total is squared.", mistake: "added-chances", work: [one ? `${n} paths, ${n} times the chance` : `${n} × ${len}² = ${num(n * len * len)}`] },
            ...(one ? [] : [{ value: n * len, why: "That's the total arrow. The question asks for its square.", mistake: "stopped-early", work: [`${n} × ${len} = ${num(n * len)}`] }]),
            { value: 2 * n * len, why: "Squaring means multiplying by itself, not by two.", mistake: "even-growth", work: [`2 × ${num(n * len)} = ${num(2 * n * len)}`] },
          ],
          typed: { unit: "", hint: "Lay the arrows head to tail first. Then square the whole length." },
          solution: [`They all point the same way, so the total arrow is ${n} × ${len} = ${num(n * len)} long.`, `The chance goes with its square: ${num(n * len)} × ${num(n * len)} = ${num(square)}.`],
          sense: `${one ? `That's more than ${n} times.` : `${n} separate squares would give only ${num(n * len * len)}.`} You get the extra because the paths agree.`,
          proof: () => (one ? 1 : len * len) * (watched(Array.from({ length: n }, () => [1, 0.1] as const)) / watched([[1, 0.1]])),
        };
        return r.chance(0.35) ? withChoices(made) : made;
      }
      if (level === 2) {
        if (r.chance(0.5)) {
          const [a, b] = r.pick([[3, 4], [4, 3], [6, 8], [5, 12], [2, 3], [4, 6], [7, 3], [2, 5], [3, 6], [8, 6], [4, 7], [2, 4]] as const), turn = r.pick(["a quarter of a wave later", "a quarter of a wave earlier"]);
          return {
            question: `Some paths give an arrow of length 1 each. ${a} of them arrive in step. ${b} others arrive in step with each other, but ${turn} than the first group. How many times as likely is the photon to arrive as it is with one path alone?`,
            right: { value: a * a + b * b, why: `A quarter of a wave is a quarter turn, so the two groups are at a right angle: ${a}² + ${b}² = ${a * a + b * b}.` },
            wrong: [
              { value: (a + b) ** 2, why: "That would be right if all the arrows pointed the same way. The second group is turned by a right angle.", mistake: "one-part-only", work: [`(${a} + ${b})² = ${(a + b) ** 2}`] },
              { value: a + b, why: "You added the chances of the single paths. Within each group the arrows add up first, and that's what makes them strong.", mistake: "added-chances", work: [`${a} + ${b} = ${a + b}`] },
              { value: Math.hypot(a, b), why: "That's the length of the total arrow. The chance goes with its square.", mistake: "stopped-early", work: [`√(${a}² + ${b}²) = ${num(Math.hypot(a, b))}`] },
              { value: (a - b) ** 2, why: "You let the two groups work against each other. That takes half a wave, not a quarter.", mistake: "wrong-way-around", work: [`(${a} − ${b})² = ${(a - b) ** 2}`] },
            ],
            typed: { unit: "", hint: "A whole wave is a full turn. How much is a quarter of a wave? Draw the two long arrows." },
            solution: [`The first group makes one arrow of length ${a}, and the second makes one of length ${b}.`, "A whole wave is a full turn, so a quarter of a wave is a quarter turn. The two arrows are at a right angle.", `Pythagoras gives us the square of the total right away: ${a}² + ${b}² = ${a * a + b * b}.`],
            sense: `It's between the two extremes, ${(a - b) ** 2} if the groups worked against each other and ${(a + b) ** 2} if they all agreed.`,
            proof: () => watched([[a, 0], [b, 0.25]]) / watched([[1, 0]]),
          };
        }
        const a = r.int(3, 12), b = r.int(1, a - 1), net = a - b;
        return {
          question: `At a detector ${a} paths arrive in step, and ${b === 1 ? "one more path arrives" : `${b} more paths arrive`} exactly half a wave later. Each path alone gives an arrow of length 1. How many times as likely is the photon to arrive as it is with one path alone?`,
          right: { value: net * net, why: `Half a wave later means the opposite direction, so ${a} − ${b} = ${net}, and ${net}² = ${net * net}.` },
          wrong: [
            { value: (a + b) ** 2, why: "You let all the arrows point the same way. The ones that arrive half a wave later point backward.", mistake: "one-part-only", work: [`(${a} + ${b})² = ${(a + b) ** 2}`] },
            { value: a * a + b * b, why: "You squared the two groups separately. Add the arrows first, with their directions, and then square once.", mistake: "added-chances", work: [`${a}² + ${b}² = ${a * a + b * b}`] },
            { value: a * a - b * b, why: "You squared first and then subtracted. The arrows cancel before anything is squared.", mistake: "added-chances", work: [`${a}² − ${b}² = ${a * a - b * b}`] },
            { value: net, why: `${net} is the length of the total arrow. The chance goes with its square.`, mistake: "stopped-early", work: [`${a} − ${b} = ${net}`] },
          ],
          typed: { unit: "", hint: "Which way does an arrow point if it arrives half a wave later?" },
          solution: [`${a} arrows in the same direction reach ${a} far.`, `Half a wave is half a turn, so the other ${b === 1 ? "arrow points" : `${b} arrows point`} straight back.`, `The total arrow is ${a} − ${b} = ${net} long.`, `The chance goes with the square: ${net}² = ${net * net}.`],
          sense: `If you close the ${b === 1 ? "one that works" : `${b} that work`} against the others, it goes up to ${a * a}. So fewer open paths can mean more light.`,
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
        const left = side === 0 || up === 0 ? `One direction is left, with a length of ${Math.abs(side + up)}, and its square is ${square}.` : `What's left is at a right angle, ${Math.abs(side)} and ${Math.abs(up)}. The square of the total is ${Math.abs(side)}² + ${Math.abs(up)}² = ${square}.`;
        return {
          question: `Microwaves with a wavelength of ${wave} cm reach ${who}'s receiver by ${count} paths, which are ${list(ways.map((w) => `${num(w, 5)}`))} cm long. Each path alone gives an equally strong signal. With all ${count} open, how many times as strong is the signal as it is with one path alone?`,
          right: { value: square, why: `Counted in quarter turns, the arrows point ${list(names)}. The square of their total is ${square}.` },
          wrong: [
            { value: count, why: "You added the strengths. Waves add up as arrows, and only the square of the total gives you the strength.", mistake: "added-chances", work: [`${count} paths, ${count} times as strong`] },
            { value: count * count, why: "That would be right if they all arrived in step. But the extra lengths turn their arrows away from each other.", mistake: "one-part-only", work: [`${count}² = ${count * count}`] },
            { value: total, why: "That's the length of the total arrow. The strength goes with its square.", mistake: "stopped-early", work: [`Total arrow: ${num(total)}`] },
          ],
          typed: { unit: "", hint: "Take the first path as 0 and count the extra length of the others in waves. Whole waves don't matter, and what's left turns the arrow." },
          solution: [
            `Say the arrow of the first path points up. The others are longer by ${list(ways.slice(1).map((w) => `${num(w - base)}`))} cm, which is ${list(quarters.slice(1).map((q) => num(q / 4)))} waves.`,
            "Whole waves are full turns, so they change nothing. A quarter of a wave turns the arrow by a quarter turn.",
            `So the arrows point ${list(names)}. Opposite ones cancel.`,
            left,
          ],
          sense: `If they were all in step, it would be ${count * count} times as strong as one path alone.`,
          proof: () => watched(ways.map((w) => [1, w / wave] as const)) / watched([[1, 0]]),
        };
      }
      const [n, step] = r.pick([[4, 90], [6, 60], [8, 45], [12, 30]] as const), k = r.pick(n === 4 ? [1, 2] : n === 6 ? [1, 2, 3] : [2, 3]), size = r.pick([1, 2, 3, 5]), cards = r.pick(["a card", "a strip of tape", "a small screen"]);
      const total = fine(size * (k === 1 ? 1 : k === 2 ? 2 * Math.cos((step / 2) * D) : 1 + 2 * Math.cos(step * D))), square = total * total;
      return {
        question: `${n} paths give arrows of length ${size}, spread evenly around a circle, ${step}° from one to the next. Together they add up to nothing, and the place is dark. Now ${cards} blocks ${k === 1 ? "one path" : `${k} paths whose arrows are next to each other`}. What is the square of the total arrow now?`,
        right: { value: square, why: `All ${n} together are zero. So what's left is exactly as long as the blocked part, only turned around. Its length is ${num(total, 4)}, and the square of that is ${num(square)}.` },
        wrong: [
          { value: (n - k) * size * size, why: `You added the squares of the ${n - k} arrows that are left. Add them as arrows first.`, mistake: "added-chances", work: [`${n - k} × ${size}² = ${num((n - k) * size * size)}`] },
          { value: ((n - k) * size) ** 2, why: `You laid the ${n - k} open arrows in one straight line. But they still point in different directions, so they partly cancel.`, mistake: "all-alike", work: [`(${n - k} × ${size})² = ${num(((n - k) * size) ** 2)}`] },
          { value: total, why: "That's the length of the total arrow. The question asks for its square.", mistake: "stopped-early", work: [`Total arrow: ${num(total, 4)}`] },
        ],
        typed: { unit: "", hint: "Before, all the arrows added up to zero. If you take some away, how does the rest compare with what you took?" },
        solution: [
          `The open arrows plus the blocked arrows make zero. So the open ones together are the opposite of the blocked ones, and exactly as long.`,
          k === 1 ? `The blocked part is one arrow of length ${size}.` : k === 2 ? `The blocked part is two arrows of length ${size}, ${step}° apart. Along the line halfway between them each reaches ${size} × cos ${num(step / 2)}°, so together that's ${num(total, 4)}.` : `The blocked part is three arrows. Along the middle one they reach ${size} + 2 × ${size} × cos ${step}° = ${num(total, 4)}. To the sides the outer two cancel.`,
          `So the total of the open ones is ${num(total, 4)} long, and its square is ${num(square)}.`,
        ],
        sense: "If you block some paths, a dark place can light up. That's how a small hole or a scratched mirror sends light where there was none.",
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
        { value: 0.5, why: "0.5 is the sine of the angle. There's one step left: which angle has the sine 0.5?", mistake: "stopped-early", work: ["0.75 / 1.5 = 0.5"] },
        { value: 32.7, why: "You divided the angle by 1.5, but Snell's law divides the sine. The two results are close here, but at bigger angles they drift far apart.", mistake: "even-growth", work: ["49° / 1.5 = 32.7°"] },
        { value: 49, why: "That would be a beam that goes straight on. This one bends, because light is slower in glass.", mistake: "one-part-only", work: ["49° on both sides"] },
        { value: 73.5, why: "You multiplied the angle by 1.5. Light is slower in glass, so it goes on more steeply, at a smaller angle.", mistake: "wrong-way-around", work: ["49° × 1.5 = 73.5°"] },
      ],
      solution: ["The index times the sine is the same on both sides of the surface. For air the index is 1, so 1 × 0.75 = 1.5 × sin θ₂.", "sin θ₂ = 0.75 / 1.5 = 0.5.", "Now we go from the sine back to the angle. If half of the beam's length goes sideways, it's slanted at 30°.", "So the beam continues at 30° to the normal."],
      sense: "It goes from 49° to 30°, so it's steeper and closer to the normal, as it should be in the slower material.",
    },
    // You are 170 cm tall and want to see yourself from shoes to hair.
    "1cenvpd": {
      idea: "mirror", level: 2, options: [{ mistake: "picture-on-glass", work: ["170 cm of person needs 170 cm of mirror."] }, null, { mistake: "step-back" }],
      solution: ["Your image is as far behind the glass as you are in front of it, and it's 170 cm tall.", "So the glass is like a window exactly halfway between your eyes and the image.", "The lines from your eyes to the hair and shoes of the image are 170 cm apart at the image. Halfway there they're only half as far apart, so 85 cm.", "If you step back, the image steps back too. The glass is still halfway, so your distance doesn't matter."],
      sense: "The mirror has to hang at the right height, with its lower edge halfway between your eyes and the floor. That's exactly where the light from your shoes bounces.",
    },
    // Light goes 300,000 km/s in empty space and 1.5 times slower in glass.
    "1svsutm": {
      idea: "slower-by-n", level: 1,
      typed: [
        { value: 450000, why: "You multiplied. That would make light faster than it is in empty space, and nothing is.", mistake: "dense-is-fast", work: ["300,000 × 1.5 = 450,000 km/s"] },
        { value: 300000, why: "That's the speed in empty space. Glass slows light down, and n tells you by how much.", mistake: "one-part-only", work: ["The speed stays 300,000 km/s."] },
        { value: 150000, why: "You used only the .5 of the 1.5 and took half away. But 1.5 times slower means that 300,000 is one and a half times the new speed, so you have to divide by the whole 1.5.", mistake: "one-part-only", work: ["300,000 × 0.5 = 150,000 km/s"] },
      ],
      solution: ["1.5 times slower means that what light covers in 1 second in empty space takes it 1.5 seconds in glass.", "So in 1 second it gets 1.5 times less far: 300,000 / 1.5 = 200,000 km.", "Its speed in glass is 200,000 km/s."],
      sense: "Check it the other way: 1.5 × 200,000 = 300,000. That's still fast enough to go around the Earth five times in one second.",
    },
    // In water, with n = 4/3, a beam meets a glass surface at an angle whose sine is 0.9.
    "83yw6t": {
      idea: "bending", level: 2,
      typed: [
        { value: 0.6, why: "You left out the index of the water, as if the beam came from air. Here both sides have an index.", mistake: "one-part-only", work: ["0.9 / 1.5 = 0.6"] },
        { value: 1.2, why: "1.2 is the index times the sine, which is the same on both sides. Now divide it by the index of the glass. A sine can't be more than 1.", mistake: "stopped-early", work: ["4/3 × 0.9 = 1.2"] },
        { value: 1.0125, why: "The two indices traded places. That gives a sine above 1, and there's no such angle.", mistake: "wrong-way-around", work: ["1.5 × 0.9 / (4/3) = 1.0125"] },
        { value: 0.9, why: "That would be a beam that goes straight on. Light is a little slower in glass than in water, so it bends a little.", mistake: "one-part-only", work: ["sin θ₂ = 0.9 as before"] },
      ],
      solution: ["The index times the sine is the same on both sides of the surface.", "In the water: 4/3 × 0.9 = 1.2.", "In the glass: 1.5 × sin θ₂ = 1.2.", "So sin θ₂ = 1.2 / 1.5 = 0.8."],
      sense: "It's a little smaller than 0.9. Light is only slightly slower in glass than in water, so the bend has to be small.",
    },
    // The Sun seems to touch the horizon. Where is it really?
    "1t74c3n": {
      idea: "curved-paths", level: 2, options: [{ mistake: "eye-trusts" }, { mistake: "wrong-way-around" }, null],
      solution: ["The air near the ground is denser, and light is a little slower there. So the slow side is below.", "Light curves toward the slow side, so its path bends downward, along with the curve of the Earth.", "That means the last stretch reaches your eye from a little above the true direction.", "Your eye looks straight back along it and puts the Sun too high, by about half a degree. That's as much as the Sun is wide, so it's really already below the horizon."],
      sense: "It gives you about two extra minutes of evening sun every day.",
    },
    // A hot road shimmers as if it were wet.
    "107u0mh": {
      idea: "curved-paths", level: 2, options: [null, { mistake: "heat-is-seen" }, { mistake: "heat-is-seen" }],
      solution: ["Ask where the light comes from. It's bright and bluish like the sky, so it's light from the sky.", "Just above the road the air is hot and thin, and light is a little faster there. So the slow side is above.", "Light that comes down nearly flat curves toward the slow side, so it turns back up and into your eye.", "Your eye looks straight back along the last stretch and sees sky on the road. The only other time you see bright sky on the ground is in puddles, so it looks wet."],
      sense: "The wet patch moves away as you drive toward it, because only light that comes in nearly flat gets turned.",
    },
    // A hall has a ceiling shaped like an ellipse.
    "1jb35oe": {
      idea: "equal-times", level: 2, options: [{ mistake: "only-the-least" }, { mistake: "surface-adds" }, null],
      solution: ["The whisper goes out in all directions. Most of it hits the ceiling, at lots of different spots.", "With an ellipse, the path from one focus to the ceiling and on to the other focus is always equally long.", "So all these parts of the whisper reach your friend at the same moment and add up.", "A few steps to the side the paths have different lengths. The parts arrive one after the other there, and the whisper is lost."],
      sense: "It's like the pencil and the string: wherever the pencil is, the string keeps its length.",
    },
    // A lamp hangs above a mirror.
    "1lf41ii": {
      idea: "flat-among-neighbors", level: 3, options: [null, { mistake: "all-alike" }, { mistake: "only-the-least" }],
      solution: ["Don't compare the path by way of the mirror with the straight path. Compare it with its own neighbors.", "Move the bounce point a little. One part of the path gets longer and the other gets shorter by the same amount, so the time hardly changes.", "That makes this path flat among its neighbors, and that's all light needs.", "The straight path is flat too. So there are two paths like that, and you see the lamp twice."],
      sense: "With two mirrors you can see it three times or more, and each picture belongs to one flat path.",
    },
    // You block everything except a tiny hole on the quickest path.
    ck5uyo: {
      idea: "neighbors-in-step", level: 2, options: [{ mistake: "narrow-is-sharp" }, null, { mistake: "light-as-ball" }],
      solution: ["A ray is sharp because off to the side every path has a neighbor that arrives half a wave later and cancels it.", "The hole is hardly wider than one wave. So whichever direction you pick, all the paths through it are almost equally long.", "That means nothing is left to cancel the light off to the side.", "So it goes out from the hole in all directions, like ripples from a stone in a pond."],
      sense: "Sound does this at every door, because a door is about as wide as sound waves are long.",
    },
    // Ten neighboring paths each give an arrow of length 1.
    "1vuajdp": {
      idea: "adding-arrows", level: 1,
      typed: [
        { value: 10, why: "10 is the length of the total arrow, and it's also what you get if you add ten chances. But the chance goes with the square of the total.", mistake: "added-chances", work: ["10 paths, 10 times the chance"] },
        { value: 20, why: "You doubled the 10. Squaring means multiplying it by itself.", mistake: "even-growth", work: ["2 × 10 = 20"] },
        { value: 1, why: "That's one path alone. All ten bring an arrow, and they all point the same way.", mistake: "one-part-only", work: ["1² = 1"] },
      ],
      solution: ["All ten arrows point the same way, so head to tail they make one arrow of length 10.", "The chance goes with the square of the total length: 10 × 10 = 100.", "One path alone gives 1 × 1 = 1. So the photon is 100 times more likely to arrive."],
      sense: "Ten paths that agree do far more than ten times as much. To make up for it, there are other places where they cancel, and the photon arrives there less often.",
    },
  },
};
