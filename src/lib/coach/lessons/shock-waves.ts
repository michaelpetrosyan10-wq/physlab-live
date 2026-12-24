/** Shock waves and water waves: what the coach knows about the lesson. See README.md in the folder above. */
import { usable } from "../build";
import type { Random } from "../random";
import { fromCases, slope, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake, Value } from "../types";
import { capital, G_EARTH as g, num, PEOPLE, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "boom-at-barrier", habit: "everyday", name: "Took the boom for one moment",
    thinking: "A bang is over in an instant. So it seems to belong to one instant of the flight: the moment of passing the speed of sound, of braking, or of being right overhead. Many people tell it that way.",
    why: [
      "Watch a fast motorboat from the shore. The boat is long past when its wave reaches your feet, just once, with a slap. A friend farther along the shore gets the slap later. The boat has not done anything special at either moment. It has been dragging its wave along the whole time.",
      "A supersonic plane drags a cone of sound in the same way. Each person hears one bang, when the cone sweeps by. The plane makes sound all along its path.",
    ],
    fix: "Think of the cone as a thing that flies along behind the plane. Ask when it reaches you, not when the plane made it.",
    always: "The boom travels with the plane. You hear it when the cone reaches you.",
  },
  {
    id: "wrong-angle", habit: "names", name: "Used the wrong angle",
    thinking: "There are several angles at the tip of a cone: from the path to one side, from one side to the other, and the one that is left up to 90°. Each has a sine and a tangent, and those are not degrees. One of all these slipped into the place of another.",
    why: [
      "Test it with the slowest case. At exactly the speed of sound the front is flat like a wall. Then the angle between path and front must be 90°, and its sine is 1, as c/v says. No other angle at the tip does that.",
      "Degrees and sines do not grow together. The sine of 30° is one half. If you took 30 out of 90, you would get one third.",
    ],
    fix: "Draw the path as an arrow and one side of the cone. The angle θ lies between these two. Then use its sine.",
    always: "From the path to one side of the cone, and then the sine of it.",
  },
  {
    id: "upside-down", habit: "sums", name: "Went the opposite way",
    thinking: "You had the right pieces and knew that they belong together. Then something went the wrong way around: multiplied instead of divided, added instead of taken away, faster instead of slower.",
    why: [
      "A question in words finds it. A faster bullet must have a narrower cone, so a smaller sine must give a larger speed. If your way gives less speed, something is turned over.",
      "The same test works for a quake. If the second wave comes later, the quake must be farther away. And air that has been squeezed must come out denser, never thinner.",
    ],
    fix: "Before you calculate, say which way the answer has to go when one number grows. Then see whether your formula does that.",
    always: "Say \"more\" or \"less\" first, then calculate.",
  },
  {
    id: "sides-mixed", habit: "viewpoint", name: "Mixed up the two sides of the front",
    thinking: "A front has two sides and two speeds. The front itself runs at V, and the stuff behind it follows at u. Ahead everything is still and thin or shallow, behind it is squeezed or deep. With so many partners one easily takes the place of another.",
    why: [
      "Think of cars that wait in a line at a red light. Every car that arrives adds itself to the line. So the end of the line runs backward along the street, though no car does. The end of the line is the front. The cars are the stuff.",
      "In the lesson the front runs 540 m in a second, and the air behind it moves only 270 m. If the two were equal, there would be no room at all for the air that was swept up.",
    ],
    fix: "Draw the front as a line. Write on the one side what lies ahead, still, and on the other side what follows. Then fill in the formula from the sketch.",
    always: "Ahead: still. Behind: moving, and more of it. The front is faster than both.",
  },
  {
    id: "outside-cause", habit: "cause", name: "Looked for a cause outside the wave",
    thinking: "Something so sudden as a bang or a breaking wave seems to need a reason from outside: something that pushes back, a wind, a loss of energy. In daily life most sudden things do have one.",
    why: [
      "Let ten people start to walk behind each other, the slowest in front and the fastest at the back. After a while they are crowded together. Nobody blocked the way and nobody pushed. They only had different speeds from the start.",
      "A wave is like that. Its high parts are faster than its low parts, so it changes its own shape while it runs. It would do so without wind, without loss and with nothing in its way.",
    ],
    fix: "Compare the speed of the high parts with the speed of the low parts. If they differ, the shape must change.",
    always: "Ask first: which part of the wave is faster?",
  },
  {
    id: "one-speed", habit: "limits", name: "Let everything go at one speed",
    thinking: "Sound goes at 340 m/s, that is what one learns. So it seems that the stuff alone fixes the speed, the same for every wave in it and for every part of a wave. Then nothing about the wave could change on the way. For quiet sounds in air that is even right.",
    why: [
      "That number is measured with sounds in which the air is hardly squeezed and hardly moves. In a strong wave the crest is warmer, and its air is already running forward. It is like walking on a moving belt.",
      "People have put gauges around explosions. Close by, the front runs much faster than 340 m/s. Farther out it has become weak, and from there on it goes like any other sound.",
    ],
    fix: "Ask what the speed depends on here: the warmth, the depth, the kind of stiffness, and how strong the wave is. If one of them differs from place to place, the speed does too.",
    always: "Ask what sets the speed here, and whether it is the same everywhere in the wave.",
  },
  {
    id: "one-part-only", habit: "part", name: "Left out a part of the account",
    thinking: "There are several things to take into account, and one of them was so plain that you worked with that alone. The others are quiet: a pressure that was there before, the energy of motion, a second speed, the pull g, or a second fact that has to fit as well.",
    why: [
      "In the lesson the piston does 114,000 joules of work on every kilogram. If all of it became heat, the air would get 159 degrees hotter. It gets 110. The rest has become motion, and a gauge that shows only the temperature says nothing about it.",
      "It is like money. If you know what came in and only one of the things it was spent on, you do not know what is left.",
    ],
    fix: "Write down everything that comes in and everything that goes out, before you calculate. Then point at each item once more at the end.",
    always: "List all the items first: what was there, what came in, what went out.",
  },
  {
    id: "square-or-root", habit: "scaling", name: "Lost a square, a root or a power",
    thinking: "These rules have a square, a root or a power in them. It is easy to forget one, to put in one too many, or to let one thing grow and shrink evenly with the other.",
    why: [
      "Try it at a pond. A wave ten times as long does not run ten times as fast, only about three times. The root tones everything down.",
      "The units tell too. A pull in m/s² times a depth in m gives m²/s². That is the square of a speed. Only its root is a speed.",
    ],
    fix: "Write v² at the start of the line and keep it until the end. Then take the root, once.",
    always: "The rule gives v². Take the root last.",
  },
  {
    id: "gap-is-not-travel", habit: "change", name: "Mixed up the gap and the trip",
    thinking: "Several times belong to such a question: how long each wave was on its way, and how much later the second one came. A clock at the station shows only the gap, for nobody there knows when it all began. So gap and trip easily change places, and a difference of speeds looks like a difference of times.",
    why: [
      "Two friends start together, one by car and one by bicycle. The car is there first, and the bicycle comes 20 minutes later. The bicycle was on the road for much longer than 20 minutes.",
      "If the town is twice as far away, the gap is twice as long. So the gap does tell the distance, but only when you know how much gap each kilometer adds.",
    ],
    fix: "Work out how much later the slow wave is after one kilometer: 1/slow − 1/fast. Then see how many kilometers fill the gap.",
    always: "The gap is a difference of two times. How much does each kilometer add?",
  },
  {
    id: "shape-or-size", habit: "names", name: "Mixed up squeezing and bending",
    thinking: "A thing can push back when it is squeezed, and it can push back when it is bent or twisted. In everything we call solid the two come together, so there was never a reason to tell them apart.",
    why: [
      "Fill a syringe with water, close it with your finger and press. It is as hard as stone. Now stir a glass of water with a spoon. The water lets you do it, and it does not swing back when you stop.",
      "So water resists being squeezed very strongly, and it does not mind a new shape at all. A wave that squeezes finds a spring there. A wave that shears finds nothing that would pull the water back.",
    ],
    fix: "Ask which kind of wave it is, and then whether the stuff pushes back against just that.",
    always: "Liquids and gases push back only when they are squeezed. Solids do both.",
  },
  {
    id: "gone-means-empty", habit: "limits", name: "Took silence for emptiness or weakness",
    thinking: "Nothing arrives, so it seems that nothing is there, or that the wave has died on the way. When you shout and nobody answers, those are the first two guesses as well.",
    why: [
      "Look at what does arrive. Squeeze waves cross the middle of the Earth, so there must be something in there that carries them. A hollow would stop both kinds.",
      "And shear waves that miss the core are recorded on the far side of the Earth after a much longer trip. So they do not die so quickly. Only those with the core in their way are gone.",
    ],
    fix: "Compare with a wave that did get through, and ask what is different about the one that did not.",
    always: "Before you say \"nothing there\", look at what did get through.",
  },
  {
    id: "crest-is-energy", habit: "names", name: "Mixed up the crests and the group",
    thinking: "There are two speeds here, one of the crests and one of the group with its energy. The crests are what you see moving, so it is natural to follow them. And it is just as easy to take a wrong step from the one speed to the other, or to take it twice.",
    why: [
      "Throw a stone into a calm pond and keep your eye on one crest. It is born at the back of the group, walks forward through it and dies at the front. The group goes on, only half as fast. No crest from the start is still there at the end.",
      "What arrives at a far coast is the group. There is nothing ahead of it that a crest could live on.",
    ],
    fix: "Ask whether the question is about a crest or about an arrival, a message or energy. The second kind goes with the group. Then write next to every speed whose it is.",
    always: "Arrivals and energy go with the group. In deep water that is half the crest speed.",
  },
  {
    id: "bottom-or-not", habit: "limits", name: "Used the bottom at the wrong time",
    thinking: "There is one rule for waves that feel the bottom and one for waves that do not, and each is right in its own place. You let the depth decide where the wave does not feel it, or left it out where it does.",
    why: [
      "The water under a wave moves in circles that shrink on the way down. Half a wavelength deeper only 4 percent is left. A wave of 10 m does not notice whether the lake is 8 m or 800 m deep.",
      "A tsunami is more than 100 km long. For it an ocean 4 km deep is like a puddle. So \"deep\" and \"shallow\" are not about the water alone.",
    ],
    fix: "Compare the depth with half a wavelength first. Deeper: the wavelength decides. Much less deep: the depth decides. In between: use the full rule with tanh.",
    always: "First compare the depth with half the wavelength. Then choose the rule.",
  },
  {
    id: "two-pi", habit: "units", name: "Lost the 2π in k",
    thinking: "k and the wavelength both say how closely the crests stand, and 1/k is a length. So the wavelength seems to fit straight into its place.",
    why: [
      "k counts radians for each meter, and one wave has 2π of them. So a wave of 6.28 m has k = 1, and 1/k is 1 m, not 6.28 m.",
      "It shows in the result. A wave of 100 m would run at 31 m/s without the 2π. Real ones do 12.5 m/s, as any sailor with a watch can check.",
    ],
    fix: "Before you use k, write k = 2π/λ and work it out. Where the formula has 1/k, put λ divided by 6.28.",
    always: "1/k is the wavelength divided by 6.28.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you found is true, and you needed it on the way. It took some work, so it feels like the answer. But the question asks for something one step further, or for its neighbor.",
    why: [
      "340/994 = 0.342 is a sine. It has no unit and is not yet an angle. And an angle is not yet a speed. Each of these is a stop on the way.",
      "Read the unit in the question. If it asks for hours and you have seconds, or asks for an angle and you have a sine, you are nearly there.",
    ],
    fix: "Say what your number is, with its unit. Then read the last sentence of the question again.",
    always: "Name your number and its unit, then look at the question.",
  },
  {
    id: "units-lost", habit: "units", name: "Lost a unit on the way",
    thinking: "The numbers fitted together so well that you put them in as they were. But one of them was in kilometers and another in meters, or one in hours and another in seconds.",
    why: [
      "A swell that goes at 10 m/s needs 100 seconds for 1 km. For 1,000 km it needs a thousand times as long, more than a day. If you get 100 of anything, the kilometers are still in there.",
      "Check it with something you know. A bicycle does about 5 m/s, and it needs more than three minutes for a kilometer.",
    ],
    fix: "Turn everything into meters and seconds before the first step, and turn the result into the unit that is asked for at the end.",
    always: "Meters and seconds first. The wished unit last.",
  },
];

const PI = Math.PI, sin = Math.sin, cos = Math.cos, tan = Math.tan, sqrt = Math.sqrt, deg = PI / 180;
const label = (value: number, unit: string) => (unit === "%" || unit === "°" ? num(value) + unit : `${num(value)} ${num(value) === "1" ? unit.replace(/(?<=[a-z]{3})s$/, "") : unit}`);
const hours = (x: number) => label(x, "hours");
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
/** Keeps four or five digits, for numbers that go on into the next line. */
const long = (x: number, digits = 4) => num(round(x, digits), digits);
/** Three digits, also when the number happens to end by itself after four or five. */
const three = (x: number) => num(round(x, 3));
/** A distance that goes on into the next line: 76.4 and 197.5. */
const way = (x: number) => num(round(x, x < 100 ? 3 : 4));

/** Still air as in the lesson: its density in kg/m³, its pressure in N/m². */
const AIR = 1.2, STILL = 100_000;
/** The speed of a front in air when the piston moves at u, from V² = c² + 1.2 u V. */
const front = (u: number, c = 340) => 0.6 * u + Math.hypot(0.6 * u, c);
/** The step in shallow water, seen by someone who runs along with it: what flows in and out must balance. Zero when it does. */
const stepBalance = (V: number, h: number, H: number) => { const out = (V * h) / H; return 1000 * V * h * V + 500 * g * h * h - (1000 * out * H * out + 500 * g * H * H); };

const ideas: Idea[] = [
  {
    id: "cone", name: "The cone behind something fast",
    spot: "Something moves faster than the waves it makes: a plane, a bullet, a particle in water. An angle, a speed or the time of the boom is asked.",
    teach: [
      "Drag a stick through water faster than the ripples can run. At every moment the stick sends out a ring. The older rings are larger, but the stick has left their centers behind. All the rings together have two straight edges that meet at the stick. Every ring just touches the edge.",
      "Look at one second. The stick has gone v meters, and the ring it made at the start has grown to c meters. Draw the way v and, at a right angle to the edge, the radius c. You have a triangle with v as its longest side. So the sine of the angle at the tip is c divided by v. Three times as fast as the ripples gives a sine of one third, or 19.5°.",
      "The edge moves along with the stick as if it were tied to it. So there is no special moment when the wave \"happens\". It passes one person now and the next one later. That is the boom.",
      "The rule does not ask what kind of wave it is. For sound c is about 340 m/s. For light in water it is 225,000 km/s, and a fast electron can beat that.",
    ],
    see: {
      demo: { plot: "mach" },
      guess: "At twice the speed of sound the half-angle is 30°. What will it be at four times the speed: just half of that, a little more or a little less? And where on the curve does the angle change fastest?",
      saw: "At 4 it is 14°, a little less than half. But look near 1: from 1.1 to 1.5 the angle falls from 65° to 42°. A plane just above the speed of sound drags an almost flat wall, and a little more speed folds it back.",
    },
    plan: [
      "Find the speed c of the waves in this stuff, and the speed v of the thing.",
      "Draw the path and one side of the cone. The angle between them is θ, and sin θ = c/v.",
      "Solve for what is asked. A faster thing must have a smaller angle.",
      "For a question about time: the cone is dragged along. Ask how far the plane has gone when the cone reaches you.",
    ],
    say: {
      ask: "A jet flew over us, and only half a minute later we heard the boom. Did it pass the speed of sound just then?",
      points: ["It was faster than sound the whole time", "It drags a cone of sound along behind it", "You hear a bang when the cone sweeps over you", "People farther along the path hear it later"],
      model: "No, it was faster than sound all along. The sound it makes piles up on a cone that it drags behind itself. The cone slants back, so when the jet was right above us, the edge of the cone had not reached the ground here yet. Half a minute later it swept over us, and that was the bang. In the next town they hear it later still.",
    },
    step: "Outrunning your own noise",
    before: { lesson: "sound", what: "how fast sound goes, and on what that depends" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const [thing, speeds] = r.pick([["A rifle bullet", [600, 680, 750, 800, 850, 900, 950]], ["A supersonic jet close to the ground", [390, 400, 410, 425, 440, 450]], ["A cannon shell", [700, 800, 900, 1000]], ["A pistol bullet", [380, 400, 420, 450]], ["A meteor deep in the air", [1500, 2000, 3000, 5000]]] as const), v = r.pick(speeds), c = r.pick([330, 340, 343]), s = c / v, angle = Math.asin(s) / deg;
        if (r.chance(0.5)) return either(r, "°", "First find the sine: the speed of sound divided by the speed of the thing.", {
          question: `${thing} flies at ${num(v)} m/s, and sound goes at ${c} m/s. What angle does its shock cone make with the path?`,
          right: { value: angle, why: `sin θ = ${c}/${num(v)} = ${num(s)}, and that is the sine of ${num(angle)}°.` },
          wrong: wrongs(
            [90 * s, "You took the share of 90°. A sine does not grow evenly with the angle. To go back from the sine to the angle, use the sin⁻¹ key of a calculator.", "wrong-angle", [`${c}/${num(v)} = ${num(s)}`, `${num(s)} × 90° = ${num(90 * s)}°`]],
            [2 * angle, "That is the whole opening, from one side of the cone to the other. The angle with the path is half of it.", "wrong-angle", [`2 × ${num(angle)}° = ${num(2 * angle)}°`]],
            [90 - angle, "That is the angle between the shock line and a line straight across the path. It is what is left up to 90°.", "wrong-angle", [`90° − ${num(angle)}° = ${num(90 - angle)}°`]],
          ),
          solution: [`In one second it goes ${num(v)} m, while the sound it made spreads ${c} m.`, `The way is the long side of a right triangle, the radius of the sound is the side across from θ. So sin θ = ${c}/${num(v)} = ${num(s)}.`, `The angle with this sine is ${num(angle)}°.`],
          sense: `It goes at ${num(v / c)} times the speed of sound. At exactly the speed of sound the angle would be 90°, and it shrinks as the speed grows.`,
          // Walk around the ring of sound made one second ago. Under what angle does the tip see its outermost point?
          proof: () => { let widest = 0; for (let q = 0; q < PI; q += 0.0005) widest = Math.max(widest, Math.atan2(c * sin(q), v - c * cos(q))); return widest / deg; },
        });
        const a = Math.round(angle), sine = round(sin(a * deg), 3), speed = c / sine;
        return either(r, "m/s", "In sin θ = c/v the speed you look for stands below the line.", {
          question: `On a photograph the shock lines from ${thing.charAt(0).toLowerCase()}${thing.slice(1)} make an angle of ${a}° with its path. The sine of ${a}° is ${num(sine)}, and sound goes at ${c} m/s. How fast is it?`,
          right: { value: speed, why: `sin θ = c/v, so v = ${c}/${num(sine)} = ${num(speed)} m/s.` },
          wrong: wrongs(
            [c * sine, `You multiplied. That gives less than the speed of sound, and then there would be no cone at all.`, "upside-down", [`${c} × ${num(sine)} = ${num(c * sine)}`]],
            [c / a, `You divided by the degrees. The rule wants the sine of the angle.`, "wrong-angle", [`${c} / ${a} = ${num(c / a)}`]],
            [1 / sine, "That is how many times faster than sound it is, the Mach number. The speed in m/s was asked.", "stopped-early", [`1 / ${num(sine)} = ${num(1 / sine)}`]],
          ),
          solution: ["The rule for the cone is sin θ = c/v.", `Turn it around: v = c / sin θ = ${c} / ${num(sine)}.`, `That is ${num(speed)} m/s, or ${num(1 / sine)} times the speed of sound.`],
          sense: "It must come out faster than sound, or there would be no cone in the picture.",
          proof: () => solve((x) => Math.asin(c / x) / deg - a, c * 1.0001, 60 * c),
        });
      }
      if (level === 2) {
        const c = r.pick([300, 310, 320, 330]), M = r.pick([1.2, 1.3, 1.4, 1.5, 1.6, 1.8, 2, 2.2, 2.5, 3]), H = r.pick([6000, 8000, 9000, 10000, 12000, 15000, 18000]), v = M * c, th = Math.asin(1 / M), x = H / tan(th), t = x / v, tangent = num(tan(th), 4);
        const arrival = () => { let first = Infinity; for (let s = -4 * x / v; s < 0; s += x / v / 4000) first = Math.min(first, s + Math.hypot(H, v * s) / c); return first; };
        if (r.chance(0.3)) return either(r, "km", "When the cone reaches you, you are on its edge. Draw the triangle: the height, the way of the plane, the angle at the tip.", {
          question: `A jet flies level at ${num(M)} times the speed of sound, ${num(H / 1000)} km above you. How far past you is it, measured along the ground, when you hear its boom? The sound goes at the same speed all the way down.`,
          right: { value: x / 1000, why: `The cone has the angle θ with sin θ = 1/${num(M)}, so θ = ${num(th / deg)}° and tan θ = ${tangent}. The edge reaches the ground ${num(H / 1000)} / ${tangent} = ${num(x / 1000)} km behind the jet.` },
          wrong: wrongs(
            [(H * M) / 1000, "That is the slanted line from the jet to you, along the edge of the cone. The question is about the way along the ground.", "wrong-angle", [`${num(H / 1000)} / sin θ = ${num((H * M) / 1000)}`]],
            [(H * tan(th)) / 1000, "The triangle is turned over. A narrower cone, so a smaller angle, must reach the ground farther behind.", "upside-down", [`${num(H / 1000)} × ${tangent} = ${num((H * tan(th)) / 1000)}`]],
            [H / 1000, "That would be a cone of 45°. The angle depends on the speed.", "wrong-angle", [`As far as it is high: ${num(H / 1000)} km`]],
          ),
          solution: [`sin θ = c/v = 1/${num(M)} = ${num(1 / M)}, so θ = ${num(th / deg)}°.`, "The edge of the cone runs from the jet down to you. The height is the side across from θ, the way along the ground is the side beside it.", `tan θ = height / way, and tan θ is ${tangent}. So the way is ${num(H / 1000)} / ${tangent} = ${num(x / 1000)} km.`],
          sense: "All this time the jet has already been flying away from you, faster than its own noise.",
          proof: () => (v * arrival()) / 1000,
        });
        return either(r, "s", "First find how far the jet has gone past you when its cone touches you. Then divide by its speed.", {
          question: `A jet flies level at ${num(M)} times the speed of sound, ${num(H / 1000)} km up. Take sound as ${c} m/s all the way down. How many seconds after it was right above you do you hear the boom?`,
          right: { value: t, why: `The angle of the cone is ${num(th / deg)}°, and its tangent is ${tangent}. So the jet is ${num(H / 1000)} / ${tangent} = ${num(x / 1000)} km past you by then, and at ${num(v)} m/s that takes ${num(t)} s.` },
          wrong: wrongs(
            [H / c, "You let the sound start down at the moment when the jet was overhead. The sound that reaches you first set out earlier and came down along a slanted line.", "boom-at-barrier", [`${num(H)} / ${c} = ${num(H / c)} s`]],
            [H / v, "You divided the height by the speed of the jet. The jet does not fly down to you.", "one-part-only", [`${num(H)} / ${num(v)} = ${num(H / v)} s`]],
            [(H * tan(th)) / v, "The triangle is turned over. A smaller angle must reach the ground farther behind the jet.", "upside-down", [`${num(H)} × ${tangent} / ${num(v)} = ${num((H * tan(th)) / v)} s`]],
          ),
          solution: [`sin θ = 1/${num(M)}, so the cone makes an angle of ${num(th / deg)}° with the path, and tan θ = ${tangent}.`, `Its edge reaches the ground at the distance ${num(H)} / ${tangent} = ${long(x)} m behind the jet.`, `So the jet must first get ${long(x)} m past you. At ${num(M)} × ${c} = ${num(v)} m/s that takes ${num(t)} s.`],
          sense: `Straight down the sound would need ${num(H / c)} s. The boom comes sooner than that, because it set out before the jet was above you.`,
          proof: arrival,
        });
      }
      const kind = r.int(0, 2), [stuff, n] = r.pick([["water", 1.33], ["ice", 1.31], ["clear plastic", 1.49], ["glass", 1.5], ["heavy glass", 1.65], ["a feather-light glass foam", 1.05]] as const);
      if (kind === 0) {
        const v = r.pick([0.8, 0.85, 0.9, 0.95, 0.98, 0.99]), s = 1 / (n * v), angle = Math.asin(s) / deg;
        if (s >= 0.985) return null;
        return either(r, "°", `How fast does light go in ${stuff}? It is the wave here, so it takes the place of c.`, {
          question: `In ${stuff} light goes at 1/${n} of its speed in empty space. A charged particle flies through it at ${num(v)} times the speed of light in empty space. What angle does its cone of light make with the path?`,
          right: { value: angle, why: `Light has the speed ${num(1 / n)} there, and the particle ${num(v)}. So sin θ = ${num(1 / n)}/${num(v)} = ${num(s)}, and θ = ${num(angle)}°.` },
          wrong: wrongs(
            [90 - angle, "That is the direction in which the light itself leaves, seen from the path. The edge of the cone stands at a right angle to it.", "wrong-angle", [`90° − ${num(angle)}° = ${num(90 - angle)}°`]],
            [Math.asin(1 / n) / deg, "You let the particle go at the full speed of light. It is a bit slower, and then the cone is wider.", "one-part-only", [`sin θ = 1/${n} = ${num(1 / n)}`, `θ = ${num(Math.asin(1 / n) / deg)}°`]],
            [90 * s, "You took the share of 90° in place of the angle with this sine.", "wrong-angle", [`${num(s)} × 90° = ${num(90 * s)}°`]],
          ),
          solution: [`The waves are light in ${stuff}. They go at 1/${n} = ${num(1 / n)} of the speed in empty space.`, `The particle has ${num(v)}, which is more. So it outruns them and makes a cone.`, `sin θ = ${num(1 / n)} / ${num(v)} = ${num(s)}, and that belongs to ${num(angle)}°.`],
          sense: `If the particle slowed down to ${num(1 / n)}, the angle would open to 90° and the light would go out.`,
          proof: () => solve((q) => v * n * sin(q * deg) - 1, 0, 90),
        });
      }
      if (kind === 1) {
        const [name, mass] = r.pick([["electron", 0.511], ["muon", 105.7], ["pion", 139.6], ["proton", 938.3]] as const), b = 1 / n, gamma = 1 / sqrt(1 - b * b), T = (gamma - 1) * mass;
        return either(r, "MeV", "First the speed it must have at least, compared with light in empty space. Then the energy of motion from the lesson on relativity.", {
          question: `In ${stuff} light goes at 1/${n} of its speed in empty space. How much energy of motion does ${name === "electron" ? "an electron" : `a ${name}`} need at least, so that it makes a cone of light there? Its rest energy is ${num(mass, 4)} MeV.`,
          right: { value: T, why: `It must reach 1/${n} = ${num(b)} of the speed of light. Then γ = ${long(gamma)}, and the energy of motion is (γ − 1) × ${num(mass, 4)} = ${num(T)} MeV.` },
          wrong: wrongs(
            [(mass * b * b) / 2, "You used ½ m v². At this speed, not far from that of light, it gives too little.", "square-or-root", [`½ × ${num(mass, 4)} × ${num(b)}² = ${num((mass * b * b) / 2)}`]],
            [gamma * mass, "That is the whole energy, with the rest energy in it. The particle has that part even when it stands still.", "stopped-early", [`${long(gamma)} × ${num(mass, 4)} = ${num(gamma * mass)}`]],
            [b * mass, "You multiplied the rest energy by the speed. The energy grows with γ, not with the speed itself.", "square-or-root", [`${num(b)} × ${num(mass, 4)} = ${num(b * mass)}`]],
          ),
          solution: [`A cone needs a particle faster than the light in ${stuff}. So it must reach at least 1/${n} = ${num(b)} of the speed of light in empty space.`, `At this speed γ = 1/√(1 − ${num(b)}²) = ${long(gamma)}.`, `The energy of motion is (γ − 1) times the rest energy: ${long(gamma - 1)} × ${num(mass, 4)} = ${num(T)} MeV.`],
          sense: name === "electron" ? "Many radioactive atoms throw out electrons with more than that. So the water around used fuel glows blue." : "A heavy particle needs much more energy for the same speed. So a cone also tells light particles from heavy ones.",
          // Push it up to speed bit by bit: the energy is the force times the way, and the momentum is γ m v.
          proof: () => { let e = 0; const p = (x: number) => (mass * x) / sqrt(1 - x * x), steps = 4000; for (let i = 0; i < steps; i++) { const x0 = (b * i) / steps, x1 = (b * (i + 1)) / steps; e += ((x0 + x1) / 2) * (p(x1) - p(x0)); } return e; },
        });
      }
      const c = 340, M = r.pick([1.25, 1.5, 1.6, 2, 2.5]), v = M * c, d = r.pick([5, 8, 10, 12, 15, 20, 30, 40]) * 1000, apart = d / v, [a, b] = r.pick([["village", "town"], ["lighthouse", "harbor"], ["farm", "school"], ["bridge", "station"]] as const);
      return either(r, "s", "The cone is dragged along by the plane. How fast does its edge run over the ground?", {
        question: `Sound goes at ${c} m/s, and a jet flies level and straight at ${num(M)} times that speed. It passes over a ${a} and then over a ${b}, ${num(d / 1000)} km farther on. How long after the ${a} does the ${b} hear the boom?`,
        right: { value: apart, why: `The cone keeps its shape and moves with the jet, at ${num(M)} × ${c} = ${num(v)} m/s. So its edge needs ${num(d)} / ${num(v)} = ${num(apart)} s from one place to the other.` },
        wrong: wrongs(
          [d / c, `You let the boom run from the ${a} to the ${b} as sound. But each place gets its own piece of the cone, and that is dragged along by the jet.`, "boom-at-barrier", [`${num(d)} / ${c} = ${num(d / c)} s`]],
          [d / c - d / v, `You took the difference between sound and jet, as if one single boom ran after the jet from the ${a}. But the cone comes along with the jet and reaches each place by itself.`, "boom-at-barrier", [`${long(d / c)} − ${long(d / v)} = ${num(d / c - d / v)} s`]],
          [(d / c) * M, "You multiplied by the Mach number. A faster jet must bring the boom sooner, not later.", "upside-down", [`${num(d / c)} × ${num(M)} = ${num((d / c) * M)} s`]],
        ),
        solution: ["Think of the cone as a stiff thing that is tied to the jet.", `Its edge on the ground then moves exactly as fast as the jet, ${num(M)} × ${c} = ${num(v)} m/s.`, `For ${num(d)} m it needs ${num(d)} / ${num(v)} = ${num(apart)} s. The height does not matter, for it delays both booms alike.`],
        sense: "The boom sweeps over the land like the shadow of a fast cloud. Nobody hears it twice.",
        // The first sound to arrive at each of two places on the ground, from anywhere on the path.
        proof: () => { const H = 9000, first = (at: number) => { let t = Infinity; for (let s = -200; s < 200; s += 0.01) t = Math.min(t, s + Math.hypot(H, at - v * s) / c); return t; }; return first(d) - first(0); },
      });
    },
  },
  {
    id: "steepening", name: "The crests catch up", concept: true,
    spot: "A wave changes its shape while it runs: a loud sound becomes a bang, a step of water stays steep, a wave breaks on a beach. The question is why.",
    teach: [
      "Imagine a long line of runners. Those at the back are fast, those in front are slow. Nobody pushes and nobody stops, and yet after a while the back has run into the front, and there is a dense crowd with a sharp edge. The line made the crowd by itself, out of its own different speeds.",
      "A strong sound is such a line. Where the air is squeezed it is warmer, and it is already moving forward, so that part of the wave runs faster. Where the air is thin it runs slower. The crest gains on the hollow ahead of it until the front is as steep as a wall.",
      "Waves near a beach do it for a similar reason. There the depth sets the speed. The back of the wave is over deeper water than its foot, and the crest itself stands in deeper water than the hollow. So the back comes closer, the wave gets short and high, and at last the crest runs over its own foot.",
      "The other way around works as well. If the fast part is in front, the wave stretches and gets gentler. That is why air can be squeezed with a bang, but it never thins with one.",
    ],
    see: {
      demo: { plot: "steepen" },
      guess: "Let the time run to 1, when the front becomes a wall. The jump is not complete then. When will it be highest, and what happens to the whole wave after that?",
      saw: "The jump grows until about 1.6, when it takes in the full first height. By then the crest itself has run into the wall. After that the jump shrinks, to 76% at 3 and 62% at 4. The wave eats itself up and turns into heat.",
    },
    plan: [
      "Find two parts of the wave, one ahead and one behind, such as the crest and the hollow in front of it.",
      "Ask what sets the speed here: warmth and moving air, the depth, or something else. Which part is faster?",
      "If the back part is faster, the front gets steeper. If the front part is faster, the wave stretches out.",
      "Ask what stops it at the end: friction and heat in a thin front, or the crest that falls over.",
    ],
    say: {
      ask: "Why does an explosion far away arrive as a sharp bang and not as a long soft push of air?",
      points: ["The strongly squeezed air is hot and is moving outward", "So the strongest part of the wave runs faster than the weak part ahead of it", "It catches up, and the front becomes a sudden jump", "No outside cause is needed"],
      model: "The air near the explosion is squeezed hard, so it is hot, and it is already rushing outward. Both make that part of the wave faster than the weaker part ahead of it. It catches up on the way, so all of the rise in pressure comes together in one sudden jump at the front. Nothing has to push back from ahead. The wave does it by itself.",
    },
    step: "Why a big wave turns into a wall",
    before: { lesson: "sound", what: "what sets the speed of sound, and why it is higher in warm air" },
    make: fromCases({
      1: [
        (r) => {
          const src = r.pick(["the horn of a big ship, close by", "a trombone played as loudly as possible", "a jet engine", "a siren at full power", "an explosion"]);
          return {
            question: `Think of the strong sound of ${src}. Which part of the wave runs fastest?`,
            right: ["The part where the air is squeezed most", "There the air is warmer, and it is moving forward itself. Both add to the speed."],
            wrong: [["All parts equally fast, because sound has one speed", "That holds for weak sound. In a strong one the crests have warmer air that is already on the move.", "one-speed"], ["The part where the air is thinnest, because less is in its way", "Thin air there is cooler, and it moves backward. So this part is the slowest.", "upside-down"]],
            solution: ["Compare the crest, where the air is squeezed, with the hollow, where it is thin.", "Squeezing warms the air, and sound is faster in warm air.", "In the crest the air also moves forward and carries the wave along. In the hollow it moves backward.", "So the crest is the fastest part."],
            sense: "For ordinary speech the difference is far too small to notice.",
            because: "Shout with the wind, and the sound comes sooner to the one who listens. Inside a crest there is always a small wind in the right direction, and in a hollow one against it.",
          };
        },
        (r) => {
          const [ahead, behind] = r.pick([[1, 2], [1, 1.5], [2, 3], [0.5, 1], [3, 5]] as const);
          return {
            question: `A long wave runs toward a beach. Under its front the water is ${num(ahead)} m deep, under its back ${num(behind)} m. What happens to the wave?`,
            right: ["The back comes closer to the front, so the wave gets shorter and higher", "In shallow water waves are faster where it is deeper, and here that is at the back."],
            wrong: [["The front runs away from the back, so the wave gets longer and flatter", "That would need deeper water under the front. Toward a beach it is the other way around.", "upside-down"], ["Nothing, front and back go equally fast", "The speed is √(g h), and the two depths are different.", "one-speed"], ["It gets higher only if there is wind from the sea", "Waves grow and break at the beach on calm days as well. The wind is not needed for it.", "outside-cause"]],
            solution: [`The speed of a long wave is √(g h): about ${num(sqrt(g * ahead), 2)} m/s under the front and ${num(sqrt(g * behind), 2)} m/s under the back.`, "The back is faster, so it closes up on the front.", "The same energy is now in a shorter wave, so the wave must be higher."],
            sense: "You can see it from a hill: far out the swell is long and low, close in the crests stand close together and high.",
            because: `Follow two swimmers, one on the front and one on the back. The one at the back covers ${num(sqrt(g * behind), 2)} m in a second and the other only ${num(sqrt(g * ahead), 2)} m, so the distance between them must shrink.`,
          };
        },
        {
          question: "Two things make the crest of a strong sound wave faster than the rest. Which two?",
          right: ["Its air is warmer, and that air is itself moving forward", "Squeezing warms the air, and the moving air carries the wave along like a moving belt."],
          wrong: [["Its air is denser, and dense stuff always carries sound faster", "Density alone slows sound down, for there is more to get moving. In air it is the warmth that counts.", "one-part-only"], ["It has more energy, and the air behind it pushes it", "Nothing pushes from behind. The crest runs faster because of the state of the air in it.", "outside-cause"]],
          solution: ["The speed of sound in air depends on how warm it is. Squeezed air is warmer.", "And the squeezed air is moving forward at some speed u. A wave on moving air is carried along.", "Riding along gives u, the warmth another 0.2 u. Together the crest goes at c + 1.2 u."],
          sense: "Most of it comes from riding along. The warmth adds only a sixth of the gain.",
          because: "Take away one of the two in your mind. In air that stays equally warm the crest would still be carried along, and in air at rest the warm part would still be faster. So both count.",
        },
        (r) => {
          const what = r.pick(["speech", "a flute", "a clock that ticks", "birds that sing"]);
          return {
            question: `The sound of ${what} should also get steeper as it travels. Why does nobody hear it turn into a bang?`,
            right: ["It fades long before that could happen", "That would take many kilometers. The gain of the crest is 1.2 u, and in ordinary sound u is a millimeter per second or less."],
            wrong: [["Soft sounds have only one speed, exactly", "Even here the crests are a tiny bit faster. The difference is just far too small to matter on the way.", "one-speed"], ["There is no wind to steepen it", "No wind is needed. Strong waves steepen in perfectly still air.", "outside-cause"]],
            solution: ["The crest gains on the hollow by about 1.2 u in each second, where u is the speed of the air in the crest.", "In ordinary sound u is a millimeter per second or less.", "To gain half a wavelength such a crest would have to travel many kilometers. Spreading and friction make an end of it much earlier."],
            sense: "Next to a gun or in a trombone u is thousands of times larger, and the way is thousands of times shorter.",
            because: "Two runners whose speeds differ by a hair stay side by side for a whole lap. To see one of them pull ahead you would need a very long track.",
          };
        },
      ],
      2: [
        (r) => {
          const u = r.pick([10, 20, 30, 50]), c = 340, back = r.chance(0.4), v = back ? c - 1.2 * u : c + 1.2 * u;
          return {
            question: `In a very strong sound the air moves forward at ${u} m/s in the crests and backward at ${u} m/s in the hollows. Sound in still air goes at ${c} m/s. Roughly how fast does ${back ? "a hollow" : "a crest"} travel?`,
            right: [`${num(v)} m/s`, `A part where the air moves at u travels at c + 1.2 u. ${back ? "In a hollow u is below zero" : "In a crest u is above zero"}, so ${c} ${back ? "−" : "+"} 1.2 × ${u} = ${num(v)}.`],
            wrong: [[`${c} m/s, like every sound`, "That is the speed of a weak sound. Here the air itself moves and has another temperature.", "one-speed"], [`${num(back ? c - u : c + u)} m/s`, "That counts only the ride on the moving air. The warmth of the squeezed parts adds another fifth of u.", "one-part-only"], [`${num(back ? c + 1.2 * u : c - 1.2 * u)} m/s`, back ? "In a hollow the air moves backward and is cooler, so this part is slower." : "In a crest the air moves forward and is warmer, so this part is faster.", "upside-down"]],
            solution: [`The air of ${back ? "a hollow moves backward" : "a crest moves forward"} at ${u} m/s and takes the wave along.`, `It is also ${back ? "cooler" : "warmer"} than the still air, and that changes the speed by another 0.2 × ${u} = ${num(0.2 * u)} m/s.`, `Together: ${c} ${back ? "−" : "+"} ${num(1.2 * u)} = ${num(v)} m/s.`],
            sense: `Crest and hollow differ by ${num(2.4 * u)} m/s. In a wave of 1 m the crest needs only about ${num(0.5 / (2.4 * u), 1)} s to gain half a wavelength.`,
            because: "The two effects always point the same way: squeezed air is warm and runs forward, thin air is cool and runs backward. So the change must be more than u alone.",
          };
        },
        (r) => {
          const [soft, loud] = r.pick([["A trombone played softly sounds round", "played very loudly it sounds sharp and brassy"], ["A trumpet played softly sounds round", "at full strength it sounds sharp and metallic"]] as const);
          return {
            question: `${soft}, ${loud}. What happens in the long tube?`,
            right: ["The wave gets steeper on its way, which adds high tones", "The crests catch up a little on the way. A sudden rise needs high harmonics."],
            wrong: [["The metal gets hot and vibrates faster", "The metal has little to do with it. The air wave itself changes its shape.", "outside-cause"], ["All sounds keep their shape, only the ear is overloaded", "A microphone shows the steep fronts too. In a strong wave the parts go at different speeds.", "one-speed"]],
            solution: ["Played loudly, the air in the tube moves back and forth at many meters per second.", "The crests are then faster than the hollows, and within a few meters of tube they gain noticeably.", "The front gets steep. A steep front is made of many high harmonics, and those sound sharp."],
            sense: "In a flute the tube is short and the wave much weaker. It hardly gets brassy.",
            because: "Take off the bell and listen to a trombone through a longer and longer tube at the same strength. It gets sharper with the length, as it must if the change happens on the way.",
          };
        },
        {
          question: "A crest of water can shoot out over the hollow ahead of it. In a sound wave the crest can never pass over the front. Why not?",
          right: ["One place cannot have several pressures", "Water can hang over water, with air in between. A sound wave that folded over would need two or three pressures at the same place."],
          wrong: [["The still air ahead pushes back too hard", "The air ahead has not yet noticed the wave. What stops the crest happens inside the thin front.", "outside-cause"], ["The crest is not faster than the front", "It is faster, and that is why the front gets steep. The question is only what happens then.", "one-speed"]],
          solution: ["In water the surface can fold over: high water, air and low water lie above the same place.", "In a sound wave the height of the curve is a pressure. At one place and one moment there is only one pressure.", "When the front gets very thin, friction and the flow of heat become so strong that they hold it there. The energy of the crest goes into heat."],
          sense: "The front of a strong shock is only some free flights of a molecule thick.",
          because: "Think of the molecules. Fast ones that run ahead into the still air hit others within one free flight and share their motion with them. So they cannot get far ahead.",
        },
        (r) => {
          const cm = r.pick([1, 2, 3]), what = r.pick(["a board", "a ruler", "the flat of a hand"]);
          return {
            question: `You push ${what} steadily through ${cm} cm of water in a long tray. A steep step runs ahead of it. Why does the step stay steep and not spread out?`,
            right: ["The water behind the step is deeper, so waves are faster there", "So every part from behind catches up with the front, and the step sharpens itself."],
            wrong: [["The still water ahead holds it back", "Still water does not push against the step beyond its normal pressure. The step is steep because of what comes from behind.", "outside-cause"], ["In water every wave has the same speed, so nothing can change", "In shallow water the speed is √(g h). Behind the step h is larger.", "one-speed"]],
            solution: ["Compare small waves behind and ahead of the step.", `Ahead they go at √(g h) with h = ${cm} cm. Behind, the water is deeper, and it is also moving forward.`, "So whatever is a little behind the front runs into it. The step sharpens itself again and again."],
            sense: "Run a finger through the water behind the step, and you can see the small ripples catch up with the step.",
            because: "Suppose the step were spread out over some length. Its upper part would be in deeper water than its lower part, so it would close the gap. Only a steep step can last.",
          };
        },
        (r) => {
          const thing = r.pick(["a spacecraft that comes home", "a meteor", "a space capsule"]);
          return {
            question: `What makes the bright glow in front of ${thing}?`,
            right: ["The air in front, which a shock squeezes and heats", "In the thin front neat motion turns into random motion of the molecules, and that is heat."],
            wrong: [["Mostly the rubbing of the air along its sides", "Rubbing adds some, but most of the heat is made in the squeezed air ahead of it, before it touches anything.", "outside-cause"], ["The sound barrier, which burns when it is broken", "There is no wall in the air. The shock is there during the whole fast flight, not at one moment.", "boom-at-barrier"]],
            solution: ["It flies many times faster than sound, so the air ahead gets no warning.", "It is squeezed within a few collisions of its molecules, in a shock that stands in front of the nose.", "That sudden squeeze makes it many thousands of degrees hot, and such hot gas glows."],
            sense: "A blunt nose is chosen on purpose. It keeps the shock, and the hottest air, a little away from the skin.",
            because: "Photographs of models in a wind tunnel show the front standing free ahead of the nose, with a gap between. Rubbing could not heat air that touches nothing.",
          };
        },
      ],
      3: [
        (r) => {
          const what = r.pick([["You suddenly pull a piston back in a long tube of air", "air"], ["A sluice gate opens, and the still water of a long channel begins to run out", "water"]] as const);
          return {
            question: `${what[0]}. A wave of ${what[1] === "air" ? "thinner air" : "lower water"} runs into the still ${what[1]}. Does its front become a sudden jump too?`,
            right: ["No, it spreads out more and more", `The part that has hardly changed is in front, and it is the fastest. The ${what[1] === "air" ? "thin, cool air" : "low water"} behind it is slower and falls back.`],
            wrong: [["Yes, every strong wave turns into a wall", "Only if the faster part is behind. Here it is in front.", "upside-down"], ["Yes, but it becomes a wall only when it hits something", "Nothing in its way is needed for a wall, and nothing in its way would make one here.", "outside-cause"], ["No, it keeps exactly the shape with which it started", "Its parts have different speeds, so it cannot keep its shape.", "one-speed"]],
            solution: [`Compare two parts of the wave: the front, where the ${what[1]} is still as before, and a part farther back.`, what[1] === "air" ? "Farther back the air is thinner, so it is cooler, and it moves toward the piston, away from the still air." : "Farther back the water is less deep, and it moves toward the gate, away from the still water.", "So that part travels more slowly than the front. The distance between them grows, and the wave gets longer and gentler."],
            sense: "The books of the lesson say the same: a sudden drop would have to gain energy out of nowhere.",
            because: "Run the film of a shock backward and you see a sudden thinning. In that film heat turns back into neat motion by itself, and that never happens.",
          };
        },
        (r) => {
          const k = r.pick([2, 3, 4, 5]), second = r.chance(0.5);
          return {
            question: second ? `Two strong tones have equal strength, but the waves of the second are ${k} times shorter. Compared with the first, after which distance does the second become a shock?` : `Two strong tones have the same wavelength, but in the second the air moves ${k} times as fast as in the first. After which distance does the second become a shock, compared with the first?`,
            right: [`After 1/${k} of the distance`, second ? `The crest has to gain only 1/${k} of the way to reach the front, and it gains as quickly as before.` : `The crest gains ${k} times as quickly, and the way it has to gain is the same.`],
            wrong: [["After the same distance", second ? "The crest gains equally fast in both, but in the short wave it has less to catch up." : "The gain of the crest is 1.2 u. It grows with the strength of the wave.", "one-speed"], [`After ${k} times the distance`, second ? "A shorter way to catch up takes less time, not more." : "A faster crest needs less time to catch up, not more.", "upside-down"], [`After 1/${k * k} of the distance`, `Only one thing has changed by a factor of ${k}, and it counts once.`, "square-or-root"]],
            solution: ["The crest gains on the part ahead of it by about 1.2 u in each second.", "It has become a wall when it has gained a certain share of the wavelength.", `So the time goes as the wavelength divided by u. ${second ? "The wavelength" : "The speed u"} has changed by a factor of ${k}, and the time and the distance shrink to 1/${k}.`],
            sense: "So high and loud tones become shocks first, and low and soft ones hardly ever.",
            because: second ? `Lay ${k} of the short waves beside one long wave. Each short one has to do the same thing on a smaller scale, at the same speeds.` : `Film the first wave and run the film ${k} times as fast, but only for the gain. The same picture appears after 1/${k} of the time.`,
          };
        },
        {
          question: "In quartz glass something odd happens: up to a very high pressure it gets softer when it is squeezed, so squeezed parts of a wave run more slowly. A strong pulse of pressure runs through it. What becomes of its shape?",
          right: ["Its front gets gentle and its back steep", "The top of the pulse is the slowest part. It falls back toward its own tail."],
          wrong: [["Its front becomes a wall, as in air", "For that the top would have to be faster than the foot. Here it is slower.", "upside-down"], ["It keeps its shape, because glass is solid", "Solid or not, the parts have different speeds, so the shape changes.", "one-speed"]],
          solution: ["Ask which part is faster. Here the weakly squeezed parts are faster than the top.", "So the foot in front runs away from the top, and the front stretches out.", "Behind the top the pressure falls again. There the weak part is behind and faster, so it catches up with the top, and the back becomes steep."],
          sense: "In nearly all other stuff squeezing makes things stiffer. This glass is a rare exception, and it has been measured.",
          because: "Turn the picture of a pulse in air around, front for back. All speeds are then in the opposite order, and the wall is at the back.",
        },
        (r) => {
          const k = r.pick([2, 3, 5, 10]);
          return {
            question: `The front of a shock settles at the thickness δ = D/(1.2 u). Here D says how quickly molecules wander, and u is the speed of the air behind. You take a gas with ${k} times the D and make a shock with the same speeds and the same density. What changes?`,
            right: [`The front is ${k} times as thick, but just as much energy turns into heat`, "The three accounts of matter, momentum and energy fix the heat. The wandering decides only over which distance it happens."],
            wrong: [[`${capital(["", "", "twice", "three times", "", "five times"][k] ?? "ten times")} as much energy turns into heat, because there is more friction`, "It sounds natural. But the heat is what is left over when the other accounts are settled, and those do not ask about D.", "one-part-only"], ["Nothing at all, because all the speeds are the same", "The speeds are only one side of the race. The other side is how quickly the molecules wander, and that has changed.", "one-part-only"]],
            solution: [`The formula says that the thickness grows with D: ${k} times as thick.`, "Now the heat. Count matter, momentum and energy far ahead of the front and far behind it. Nothing inside the front appears in these accounts.", "They give the same pressure, the same density and the same heat as before."],
            sense: "It is like stairs and a ramp between two floors. The ramp is longer, but you end up equally high.",
            because: "If more wandering made more heat, the air behind would be hotter and its pressure higher. Then the momentum account would no longer balance, though all the speeds are the same.",
          };
        },
        (r) => {
          const place = r.pick(["a reef", "a sandbank", "a flat beach"]);
          return {
            question: `On a day without wind a long swell from a far storm arrives at ${place}. Out at sea it is hardly visible. Close in it stands up, curls over and breaks. Put the reasons in the right order.`,
            right: ["The water gets shallow, the front slows down, the wave grows, the crest outruns the hollow", "Between the second and the third step the back closes up on the front. Each step follows from the one before, and the first is only that the wave begins to feel the ground."],
            wrong: [["The land heats the air, the wind lifts the wave, and the wave falls over", "There is no wind on this day, and the swell breaks all the same.", "outside-cause"], ["The ground brakes the lower half of the water, and the upper half falls forward over it", "Many people say so. But rubbing at the ground is weak. What counts is that depth sets the speed of every part of the wave.", "outside-cause"], ["The wave runs faster and faster toward the land and piles up", "It runs more slowly the shallower the water gets.", "upside-down"]],
            solution: ["In shallow water the speed is √(g h). The front comes first into shallow water and slows down.", "The back is still faster and closes up. The same energy is now in a shorter wave, so it gets higher.", "At last the crest stands in noticeably deeper water than the hollow ahead of it. It runs faster and shoots out over it."],
            sense: "Surfers look for places where the ground rises quickly. There the crest gains suddenly, and the wave curls.",
            because: "The same swell passes a steep cliff in deep water without breaking at all. So neither the wind nor the land decides, but the ground under the water.",
          };
        },
      ],
    }),
  },
  {
    id: "piston-front", name: "Count what the front swallows",
    spot: "A shock front runs through air and something pushes behind it. Density, pressure, the speed of the front or the heat is asked.",
    teach: [
      "Cars wait at a red light in one lane. Before, they came along 20 m apart. In the line they stand 5 m apart. Each new car makes the line a bit longer, so the end of the line moves backward. You can work out how fast without knowing anything about engines or drivers. You only count cars: as many as leave the road must appear in the line.",
      "A shock front is such an end of a line. In one second it runs over V meters of still air. All that air is afterward in the room between front and piston, V − u meters. So the density has grown V/(V − u) times. That is the account of matter.",
      "Momentum is the second account. Each square meter of the front takes in ρ V kilograms a second, and each kilogram gets the speed u. Momentum per second is force, so the extra pressure is ρ V u.",
      "Energy is the third. The piston does work, a part of it becomes motion, and what is left over is heat. The three accounts together fix everything, also the speed of the front itself: V² = c² + 1.2 u V. Nobody has to look inside the front.",
    ],
    see: {
      demo: { plot: "shockfront" },
      guess: "At 270 m/s the air is packed to twice its density. If the piston goes 1,500 m/s, more than five times as fast, will it be packed ten times? Guess first, then slide.",
      saw: "It is only 5.1 times as dense. The front runs away faster too, 1,862 m/s, so there is always some room left. Even an endless push packs this gas no more than six times.",
    },
    plan: [
      "Sketch it: still air ahead, the front at V, squeezed air behind that moves at u.",
      "Take one second. The front swallows V meters of still air. It is packed into V − u meters.",
      "Matter: density ratio V/(V − u). Momentum: extra pressure ρ V u.",
      "Energy: work of the whole pressure P u, less ½ u² for each kilogram. The rest is heat.",
      "Check: denser, higher pressure, hotter, and V larger than both u and c.",
    ],
    say: {
      ask: "How can you know how fast a shock runs, if nobody understands exactly what happens inside its thin front?",
      points: ["You compare what goes into the front with what comes out", "Matter, momentum and energy cannot get lost", "These three accounts give enough equations for density, pressure and speed", "The inside only decides how thick the front is"],
      model: "I do not have to look inside. I only count what goes in on one side and what comes out on the other. No air gets lost, the push gives momentum, and the work of the push turns up as motion and as heat. These three accounts are enough to find the density, the pressure and the speed of the front. What happens inside only decides how thick it is.",
    },
    step: "A piston and a front",
    before: { lesson: "momentum", what: "why force is momentum per second, and why momentum never gets lost" },
    make: (r, level): Made | null => {
      const [who, what] = r.pick([["A piston is pushed suddenly into a long tube of still air", "piston"], ["In a laboratory tube the gas from a burst sheet pushes like a piston into still air", "driving gas"], ["The gas of an explosion in a long tunnel pushes like a piston into the still air", "hot gas"], ["In a test tube for engines a plunger is shot into still air", "plunger"]] as const);
      if (level === 1) {
        const u = 10 * r.int(6, 80), V = Math.round(front(u)), dense = V / (V - u);
        if (r.chance(0.4)) return either(r, "m", "After one second, where is the front, and where is the thing that pushes?", {
          question: `${who} and moves at ${u} m/s. A shock front runs ahead at ${num(V)} m/s. Into how many meters is the air packed that the front has swept up in one second?`,
          right: { value: V - u, why: `The front is at ${num(V)} m and the ${what} at ${u} m. Between them there are ${num(V - u)} m.` },
          wrong: wrongs(
            [V, `That is the room the air had before. Now the ${what} has moved ${u} m into it.`, "sides-mixed", [`The front has gone ${num(V)} m.`]],
            [u, `That is how far the ${what} has come. The air is ahead of it, not behind.`, "sides-mixed", [`The ${what} has gone ${u} m.`]],
            [V + u, `You added. But the ${what} runs after the front and takes room away.`, "upside-down", [`${num(V)} + ${u} = ${num(V + u)}`]],
          ),
          solution: [`In one second the front runs over ${num(V)} m of still air.`, `In the same second the ${what} moves up ${u} m.`, `All that air is now between the two: ${num(V)} − ${u} = ${num(V - u)} m.`],
          sense: `It had ${num(V)} m before, so it is now ${num(dense)} times as dense.`,
          proof: () => { let f = 0, p = 0; for (let i = 0; i < 1000; i++) { f += V / 1000; p += u / 1000; } return f - p; },
        });
        return either(r, "times", "All the air that filled V meters is packed into V − u meters.", {
          question: `${who} and moves at ${u} m/s. The shock front ahead of it runs at ${num(V)} m/s. How many times denser is the air behind the front than the still air?`,
          right: { value: dense, why: `In one second ${num(V)} m of air are packed into ${num(V)} − ${u} = ${num(V - u)} m. That is ${num(dense)} times as dense.` },
          wrong: wrongs(
            [V / u, `You divided by the ${u} m behind the air. The air is in the room between the ${what} and the front.`, "sides-mixed", [`${num(V)} / ${u} = ${num(V / u)}`]],
            [(V - u) / V, "The fraction is upside down. Squeezed air must come out denser than before.", "upside-down", [`${num(V - u)} / ${num(V)} = ${num((V - u) / V)}`]],
            [u / (V - u), `${u} is the way of the ${what}. The air that was swept up came from all of the ${num(V)} m.`, "sides-mixed", [`${u} / ${num(V - u)} = ${num(u / (V - u))}`]],
            [V / 340, "That is how many times faster than sound the front runs. It is not the density.", "stopped-early", [`${num(V)} / 340 = ${num(V / 340)}`]],
          ),
          solution: ["Follow one second. No air gets lost.", `The front has swept up all the air of ${num(V)} m.`, `This air is now between the ${what}, at ${u} m, and the front, at ${num(V)} m. That is ${num(V - u)} m.`, `The density has grown by ${num(V)} / ${num(V - u)} = ${num(dense)}.`],
          sense: "In this simple gas it can never get above 6, however hard the push is.",
          // Markers every meter in the still air. Each one is caught by the front and then rides along at u.
          proof: () => { let n = 0; const T = 20, from = u * T, to = V * T; for (let x = 0.5; x < to; x += 1) if (x + u * (T - x / V) >= from) n++; return n / (to - from); },
        });
      }
      if (level === 2) {
        const u = 10 * r.int(4, 90), exact = front(u), V = Math.round(exact);
        if (r.chance(0.45)) {
          const extra = (AIR * V * u) / 1000;
          return either(r, "kPa", "How many kilograms does each square meter of the front take in every second? And which speed do they get?", {
            question: `${who} at ${u} m/s, and the front runs ahead at ${num(V)} m/s. A cubic meter of the still air has ${AIR} kg. How much is the pressure behind the front above that of the still air, in thousands of N/m² (kPa)?`,
            right: { value: extra, why: `Each second ${AIR} × ${num(V)} = ${num(AIR * V, 4)} kg on every square meter get the speed ${u} m/s. That is ${num(AIR * V, 4)} × ${u} = ${long(extra * 1000)} N, or ${num(round(extra, 3))} kPa.` },
            wrong: wrongs(
              [(AIR * u * u) / 1000, `You let the ${what} sweep up only the ${u} m it moves itself. But the front runs ahead and takes in ${num(V)} m of air every second.`, "sides-mixed", [`${AIR} × ${u}² = ${long(AIR * u * u)} N`, `${num(round((AIR * u * u) / 1000, 3))} kPa`]],
              [(AIR * V * V) / 1000, `You gave the air the speed of the front. The air itself moves only at ${u} m/s.`, "sides-mixed", [`${AIR} × ${num(V)}² = ${long(AIR * V * V)} N`, `${num((AIR * V * V) / 1000)} kPa`]],
              [extra + 100, "You added the pressure that was there before. The question asks only for the extra part.", "stopped-early", [`${long(extra)} + 100 = ${long(extra + 100)} kPa`]],
            ),
            solution: ["Pressure is force on each square meter, and force is momentum given per second.", `In one second the front runs over ${num(V)} m. On a square meter that is ${AIR} × ${num(V)} = ${num(AIR * V, 4)} kg.`, `All of it is brought from rest to ${u} m/s, so it gets ${num(AIR * V, 4)} × ${u} = ${long(extra * 1000)} kg·m/s in that second.`, `The extra pressure is ${long(extra * 1000)} N/m², or ${num(round(extra, 3))} kPa.`],
            sense: `The still air has about 100 kPa. So the pressure behind is ${num(round(1 + extra / 100, 3))} times as high as before.`,
            // From the energy account alone: P u = ½ ρ V u² + 2.5 P (V − u) − 2.5 p V.
            proof: () => { const p = (AIR * 340 * 340) / 1.4, P = (0.5 * AIR * exact * u * u - 2.5 * p * exact) / (u - 2.5 * (exact - u)); return (P - p) / 1000; },
          });
        }
        return either(r, "m/s", "The three accounts give V² = c² + 1.2 u V. V stands on both sides, so it is a quadratic equation.", {
          question: `${who} at ${u} m/s. Sound in the still air goes at 340 m/s. How fast does the shock front run ahead?`,
          right: { value: V, why: `V² = c² + 1.2 u V with c = 340 and u = ${u}. So V = 0.6 × ${u} + √((0.6 × ${u})² + 340²) = ${num(V)} m/s.` },
          wrong: wrongs(
            [340 + 1.2 * u, `That is how fast a part of a wave runs behind the front, where the air already moves at ${u} m/s. The front runs into still air and is slower than that.`, "sides-mixed", [`340 + 1.2 × ${u} = ${num(340 + 1.2 * u)}`]],
            [340, "That is the speed of a weak sound. A strong push makes a front that outruns it.", "one-speed", ["Sound goes at 340 m/s."]],
            [Math.sqrt(340 ** 2 + 1.2 * u * u), `You put ${u} in the place of V on the right side. V is the speed of the front, and it is still unknown there.`, "sides-mixed", [`√(340² + 1.2 × ${u}²) = ${num(Math.sqrt(340 ** 2 + 1.2 * u * u))}`]],
            [340 + 0.6 * u, `You left out the square of 0.6 × ${u} under the root.`, "one-part-only", [`0.6 × ${u} + 340 = ${num(340 + 0.6 * u)}`]],
          ),
          solution: [`The rule is V² = c² + 1.2 u V. With the numbers: V² − ${num(1.2 * u)} V − 340² = 0.`, `Half of ${num(1.2 * u)} is ${num(0.6 * u)}. So V = ${num(0.6 * u)} + √(${num(0.6 * u)}² + 340²).`, `The root is ${long(Math.hypot(0.6 * u, 340))}, and V = ${num(0.6 * u)} + ${long(Math.hypot(0.6 * u, 340))} = ${num(V)} m/s.`],
          sense: "Faster than sound and faster than what pushes it, as it must be.",
          // Back to the energy account, with the pressure from the momentum account.
          proof: () => { const p = (AIR * 340 * 340) / 1.4; return solve((x) => { const P = p + AIR * x * u; return P * u - (0.5 * AIR * x * u * u + 2.5 * P * (x - u) - 2.5 * p * x); }, u + 1, 5000); },
        });
      }
      if (r.chance(0.6)) {
        const u = 10 * r.int(12, 80), V = Math.round(front(u, sqrt((1.4 * STILL) / AIR))), P = STILL + AIR * V * u, work = (P * u) / (AIR * V), motion = 0.5 * u * u, warm = (work - motion) / 718;
        return either(r, "degrees", "Take one second and one square meter: the work of the whole pressure, less the energy of motion, is heat.", {
          question: `${who} at ${u} m/s, and the front runs at ${num(V)} m/s. The still air has 100,000 N/m² and ${AIR} kg in each cubic meter. It takes 718 J to warm a kilogram of air by one degree at a fixed volume. How many degrees hotter is the air behind the front?`,
          right: { value: warm, why: `Every kilogram gets ${long(work)} J of work. Its motion takes ½ × ${u}² = ${num(motion)} J, and the other ${long(work - motion)} J warm it by ${num(warm)} degrees.` },
          wrong: wrongs(
            [work / 718, "You let all of the work become heat. A part of it is in the motion of the air.", "one-part-only", [`${long(work)} / 718 = ${num(work / 718)}`]],
            [motion / 718, `You left out the pressure that was there before. The ${what} has to push against that as well, and its work counts too.`, "one-part-only", [`${long(AIR * V * u)} × ${u} / ${num(AIR * V, 4)} = ${num(u * u)} J, less ${num(motion)} J`, `${num(motion)} / 718 = ${num(motion / 718)}`]],
            [(work + motion) / 718, "You added the energy of motion. It is paid out of the work, so it has to be taken away.", "upside-down", [`(${long(work)} + ${num(motion)}) / 718 = ${num((work + motion) / 718)}`]],
          ),
          solution: [
            `Momentum: the extra pressure is ${AIR} × ${num(V)} × ${u} = ${long(P - STILL)} N/m². With the 100,000 from before the ${what} pushes with ${long(P)} N on each square meter.`,
            `Energy: in one second it moves ${u} m, which is ${long(P)} × ${u} = ${long(P * u)} J of work.`,
            `That work goes into the ${AIR} × ${num(V)} = ${num(AIR * V, 4)} kg that were swept up: ${long(work)} J for each kilogram.`,
            `Motion takes ½ × ${u}² = ${num(motion)} J of it. What is left is ${long(work - motion)} J of heat.`,
            `${long(work - motion)} / 718 = ${num(warm)} degrees.`,
          ],
          sense: `Squeezed gently to the same density, the air would warm by only ${num(290.4 * ((V / (V - u)) ** 0.4 - 1))} degrees. The rest is the price of the sudden jump.`,
          // The gas law: temperature goes as pressure divided by density.
          proof: () => { const before = STILL / (AIR * 287), after = (P / (AIR * 287)) * ((V - u) / V); return after - before; },
        });
      }
      const u = r.pick([0.5, 1, 2, 4, 5, 10, 20, 25, 40, 50]), [gas, D] = r.pick([["air", 2e-5], ["air", 2e-5], ["helium", 1.2e-4], ["thin air high up", 1e-4], ["carbon dioxide", 1.1e-5]] as const), thick = D / (1.2 * u) * 1e6;
      return either(r, "µm", "The crest gains on the foot by 1.2 u. Wandering molecules need the time δ²/D. The front settles where the two times are equal.", {
        question: `In ${gas} the wandering of the molecules has D = ${num(D * 1e6)} × 10⁻⁶ m²/s. A weak shock runs through it, and behind it the gas moves at ${num(u)} m/s. How thick does the front become, roughly, in millionths of a meter (µm)?`,
        right: { value: thick, why: `The two times are equal when δ = D/(1.2 u) = ${num(D * 1e6)} × 10⁻⁶ / ${num(1.2 * u)}. That is ${num(thick)} µm.` },
        wrong: wrongs(
          [D * 1.2 * u * 1e6, "You multiplied by the speed. A stronger wave steepens faster, so its front must get thinner.", "upside-down", [`${num(D * 1e6)} × ${num(1.2 * u)} = ${num(D * 1.2 * u * 1e6)}`]],
          [sqrt(D / (1.2 * u)) * 1e6, "You took a root as well. But δ² on one side and δ on the other leave a single δ, so there is no root to take.", "square-or-root", [`√(${num(D * 1e6)} × 10⁻⁶ / ${num(1.2 * u)}) = ${num(sqrt(D / (1.2 * u)))} m`, `${num(sqrt(D / (1.2 * u)) * 1e6)} µm`]],
          [(D / (1.2 * (340 + u))) * 1e6, "You used the speed of the wave as a whole. What closes the front is only how much faster its back is than its foot.", "one-speed", [`${num(D * 1e6)} / (1.2 × ${num(340 + u)}) = ${num((D / (1.2 * (340 + u))) * 1e6)}`]],
        ),
        solution: ["Let δ be the thickness. The back of the front runs 1.2 u faster than its foot, so it would close the gap in the time δ/(1.2 u).", "Molecules that wander smear it out again. To get over a distance δ they need about δ²/D.", "It settles where the two are equal: δ²/D = δ/(1.2 u), so δ = D/(1.2 u).", `${num(D * 1e6)} × 10⁻⁶ / (1.2 × ${num(u)}) = ${num(thick)} × 10⁻⁶ m.`],
        sense: "Twice as strong a shock has a front half as thick. For a very strong one it shrinks to a few free flights of a molecule, and then it can get no thinner.",
        // Start with a thick front. As long as the crest closes it faster than wandering spreads it, let it shrink.
        proof: () => { let d = 1; while (d / (1.2 * u) < (d * d) / D) d *= 0.9999; return d * 1e6; },
      });
    },
  },
  {
    id: "water-step", name: "A step that runs through water",
    spot: "The water is shallow on one side and deep on the other, with a steep step between: a bore in a river, a surge in a channel, the ring in a sink.",
    teach: [
      "Push snow with a wide shovel. A pile grows in front of the shovel, and the edge of the pile runs ahead of it, because new snow keeps joining at the front. The step in water is the edge of such a pile. The water behind it follows more slowly than the step itself.",
      "Count the water in one second. The step runs over a strip of length V with still water of depth h. Afterward the same water stands at depth H, so it needs less length. If the water is three times as deep behind, it needs only a third of the length. The other two thirds have been given up, and that is how far the water has moved: u = V (1 − h/H).",
      "What drives it? Deep water presses harder than shallow water, and on a larger wall. So its push grows with the square of the depth. The difference of the two pushes brings the strip of water up to speed. That gives V² = g H (H + h)/(2h).",
      "Look at the two ends of the rule. A tiny step has H nearly equal to h and goes at √(g h), like any long wave. A high step goes faster than that, and energy is left over. It goes into foam.",
    ],
    plan: [
      "Name the two depths: h is the still water ahead, H the deeper water behind the step.",
      "The speed of the step: V² = g H (H + h)/(2h). Work out the right side, then take the root.",
      "The speed of the water behind it: u = V (1 − h/H). It is always less than V.",
      "If the step stands still and the water streams through it, run along with it in your mind: V is then the speed of the thin stream that comes in.",
      "Check: V must be larger than √(g h), and u smaller than V.",
    ],
    say: {
      ask: "A tidal bore runs up a river faster than people can run. Does the water itself come up the river as fast as that?",
      points: ["The step and the water have different speeds", "The step moves on because new water joins it all the time", "The same water is only lifted to a larger depth, so it moves a shorter way", "The deeper it is behind, compared with ahead, the closer the two speeds are"],
      model: "No. What runs so fast is the step, the place where shallow water turns into deep water. It moves on because new water joins it all the time, like the end of a line of cars. Each piece of water is only lifted to the larger depth and carried along a shorter way. With twice the depth behind it follows at half the speed of the step, and with three times the depth at two thirds. So the deeper it is behind, the closer the two speeds come.",
    },
    see: {
      demo: { plot: "waterdepth" },
      guess: "Look at the curve of the shallow water rule, √(g h), and read off the speed of small waves over 10 m of water and over 20 m. Now think of a step ten times as high as the one in the lesson, with 10 m of still water ahead and 20 m behind. It runs at 17 m/s, and the water behind it follows at 8.6. Can a small wave ahead run away from the step? Can one behind it catch up?",
      saw: "Ahead a small wave does 9.9 m/s, so the step runs over it. Behind it does 14, and it rides on water that moves forward at 8.6. That makes 22.6 m/s, so it catches up. Whatever is near the step runs into it, from both sides. That is why it stays steep.",
    },
    step: "Count the water in the step",
    before: { lesson: "momentum", what: "why force is momentum per second" },
    make: (r, level): Made | null => {
      const [where, depths, widths] = r.pick([["A bore runs up a river", [0.8, 1, 1.2, 1.5, 2], [20, 40, 50, 80, 100]], ["A gate is opened, and a step of water runs along a channel", [0.2, 0.3, 0.4, 0.5, 0.6], [2, 3, 4, 5]], ["After heavy rain a step of water runs through a storm drain", [0.1, 0.2, 0.25, 0.3], [1, 2, 3]], ["A step of water runs through a long tank in a laboratory", [0.05, 0.1, 0.15, 0.2], [0.5, 1, 1.5, 2]]] as const), h = r.pick(depths), k = r.pick([1.5, 2, 2.5, 3, 4]), H = round(h * k, 4), V = sqrt((g * H * (H + h)) / (2 * h)), u = V * (1 - h / H);
      if (level === 1) {
        const shown = round(V, 3), water = shown * (1 - h / H);
        if (r.chance(0.35)) {
          const w = r.pick(widths), kilo = 1000 * shown * h * w;
          return either(r, "kg", "How long is the strip of still water that the step runs over in one second?", {
            question: `${where} at ${num(shown)} m/s. Ahead of it the water is ${num(h)} m deep and still, behind it ${num(H)} m. The step is ${w} m wide. How many kilograms of water does it swallow each second? A cubic meter has 1,000 kg.`,
            right: { value: kilo, why: `In one second it runs over ${num(shown)} m of still water, ${num(h)} m deep and ${w} m wide: ${long(shown * h * w)} m³, or ${num(kilo)} kg.` },
            wrong: wrongs(
              [1000 * shown * H * w, `You used the depth behind the step. What it swallows is the still water ahead, and that is ${num(h)} m deep.`, "sides-mixed", [`${num(shown)} × ${num(H)} × ${w} = ${long(shown * H * w)} m³, or ${num(1000 * shown * H * w)} kg`]],
              [1000 * shown * (H - h) * w, "You used the height of the step. The whole depth of the still water goes through it.", "sides-mixed", [`${num(shown)} × ${num(round(H - h, 4))} × ${w} = ${long(shown * (H - h) * w)} m³, or ${num(1000 * shown * (H - h) * w)} kg`]],
              w !== 1 && [1000 * shown * h, `That is for each meter of width. The step is ${w} m wide.`, "one-part-only", [`${num(shown)} × ${num(h)} = ${long(shown * h)} m³, or ${num(1000 * shown * h)} kg`]],
              w === 1 && [1000 * h, `You left out the speed. A faster step runs over more water in a second.`, "one-part-only", [`1,000 × ${num(h)} = ${num(1000 * h)} kg`]],
            ),
            solution: [`In one second the step runs over a strip ${num(shown)} m long.`, `There the water was ${num(h)} m deep and ${w} m wide, so ${num(shown)} × ${num(h)} × ${w} = ${long(shown * h * w)} m³.`, `A cubic meter has 1,000 kg: ${num(kilo)} kg in every second.`],
            sense: "Behind the step the same water stands deeper and takes up less length.",
            proof: () => 1000 * (shown - water) * H * w,
          });
        }
        return either(r, "m/s", "The same water, before and after: V h = (V − u) H.", {
          question: `${where} at ${num(shown)} m/s. Ahead of it the water is ${num(h)} m deep and still, behind it ${num(H)} m deep. How fast does the water behind the step move?`,
          right: { value: water, why: `The strip of ${num(shown)} m is packed into ${num(h)}/${num(H)} of its length. So the water has moved ${num(shown)} × (1 − ${num(h)}/${num(H)}) = ${num(water)} m in one second.` },
          wrong: wrongs(
            [shown, "That is the speed of the step. The water in it is only lifted and carried along more slowly.", "sides-mixed", ["The water moves with the step."]],
            [(shown * h) / H, `That is how long the strip is afterward, or how much the water falls behind the step in each second. The rest of the ${num(shown)} m is the way it has moved.`, "stopped-early", [`${num(shown)} × ${num(h)} / ${num(H)} = ${num((shown * h) / H)}`]],
            [(shown * H) / h, "The fraction is upside down. The water cannot be faster than the step.", "upside-down", [`${num(shown)} × ${num(H)} / ${num(h)} = ${num((shown * H) / h)}`]],
          ),
          solution: [`In one second the step runs over ${num(shown)} m of still water, ${num(h)} m deep.`, `Afterward this water is ${num(H)} m deep. So it needs only ${num(h)}/${num(H)} of the length, ${num((shown * h) / H)} m.`, `Its front end is at the step, ${num(shown)} m from the start. So its back end has moved ${num(shown)} − ${num((shown * h) / H)} = ${num(water)} m in that second.`],
          sense: "Less than the speed of the step, as it always is.",
          // Count the water: what is there after one second must be what was there before.
          proof: () => solve((x) => (shown - x) * H - shown * h, 0, shown),
        });
      }
      if (level === 2) {
        const water = r.chance(0.35);
        return either(r, "m/s", water ? "First the speed of the step from V² = g H (H + h)/(2h), then u = V (1 − h/H)." : "V² = g H (H + h)/(2h). The small h is the still water ahead.", {
          question: `${where}. Ahead of the step the water is ${num(h)} m deep and still, behind it ${num(H)} m deep. How fast ${water ? "does the water behind the step move" : "does the step run"}? Use g = 9.8.`,
          right: { value: water ? u : V, why: `V² = 9.8 × ${num(H)} × ${num(round(H + h, 4))} / ${num(2 * h)} = ${num(V * V)}, so V = ${water ? long(V) : num(V)} m/s.${water ? ` The water follows at ${long(V)} × (1 − ${num(h)}/${num(H)}) = ${num(u)} m/s.` : ""}` },
          wrong: wrongs(
            water ? [V, "That is the speed of the step. The water behind it is slower.", "sides-mixed", [`√${num(V * V)} = ${num(V)}`]] : [u, "That is the speed of the water behind the step. The step itself is faster.", "sides-mixed", [`${long(V)} × (1 − ${num(h)}/${num(H)}) = ${num(u)}`]],
            !water && [sqrt((g * h * (H + h)) / (2 * H)), "The two depths changed places. The deep water behind belongs above the line, and the shallow water ahead below it.", "sides-mixed", [`√(9.8 × ${num(h)} × ${num(round(H + h, 4))} / ${num(2 * H)}) = ${num(sqrt((g * h * (H + h)) / (2 * H)))}`]],
            !water && [V * V, "That is V². The root is still missing.", "square-or-root", [`9.8 × ${num(H)} × ${num(round(H + h, 4))} / ${num(2 * h)} = ${num(V * V)}`]],
            [sqrt(g * h), "That is how fast a small wave runs in the still water. A high step is faster.", "one-speed", [`√(9.8 × ${num(h)}) = ${num(sqrt(g * h))}`]],
            water && [(V * h) / H, "That is how far the water falls behind the step in each second. Take it away from V.", "stopped-early", [`${long(V)} × ${num(h)} / ${num(H)} = ${num((V * h) / H)}`]],
          ),
          solution: ["Matter and momentum together give V² = g H (H + h)/(2h).", `Behind the step H = ${num(H)} m, ahead h = ${num(h)} m: V² = 9.8 × ${num(H)} × ${num(round(H + h, 4))} / ${num(2 * h)} = ${num(V * V)}.`, `The root is ${water ? long(V) : num(V)} m/s. That is the step.`, ...(water ? [`The water keeps only h/H of its length, so it follows at ${long(V)} × (1 − ${num(h)}/${num(H)}) = ${num(u)} m/s.`] : [])],
          sense: `A small wave would run at √(g h) = ${num(sqrt(g * h))} m/s in the still water. The step is faster, so no ripple can run ahead and warn anybody.`,
          // Ride along with the step: the momentum that streams in and the push of the water must balance.
          proof: () => { const x = solve((q) => stepBalance(q, h, H), 0.01, 60); return water ? x - (x * h) / H : x; },
        });
      }
      const inflow = r.pick([2, 2.5, 3, 4, 5, 6, 8, 10]), thin = r.pick([0.05, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6]), after = -thin / 2 + sqrt(thin * thin / 4 + (2 * thin * inflow * inflow) / g);
      if (inflow < 1.6 * sqrt(g * thin) || after / thin > 12) return null;
      const place = r.pick(["Below a dam water shoots", "Under a sluice gate water shoots", "At the foot of a spillway water shoots"]), out = (inflow * thin) / after;
      if (r.chance(0.55)) return either(r, "m", "Run along with the step in your mind. Then V in the rule is the speed of the stream that comes in, and H is what you look for.", {
        question: `${place} along the ground as a thin sheet, ${num(thin)} m deep, at ${num(inflow)} m/s. A little farther on it jumps up into a deep, slow stream, and this step stands still. How deep is the water behind it? Use g = 9.8.`,
        right: { value: after, why: `Seen from the stream the step runs at V = ${num(inflow)} m/s. So ${num(inflow)}² = 9.8 × H (H + ${num(thin)}) / ${num(2 * thin)}, and that gives H = ${num(after)} m.` },
        wrong: wrongs(
          [sqrt((2 * thin * inflow * inflow) / g), `You dropped the ${num(thin)} in the bracket H + h. For a high step that is nearly right, but it does count here.`, "one-part-only", [`√(2 × ${num(thin)} × ${num(inflow)}² / 9.8) = ${num(sqrt((2 * thin * inflow * inflow) / g))}`]],
          [after - thin, "That is how high the step is. The question asks for the whole depth behind it.", "stopped-early", [`${long(after)} − ${num(thin)} = ${num(after - thin)}`]],
          [thin + (inflow * inflow) / (2 * g), "You let all of the motion turn into height. A part of the energy is lost in the foam of the step, and the water still flows on.", "one-part-only", [`${num(thin)} + ${num(inflow)}² / 19.6 = ${num(thin + (inflow * inflow) / (2 * g))}`]],
          [(inflow * inflow) / g, "You used v² = g h, the rule for small waves. Over this depth they would be just as fast as the sheet. A high step is no small wave.", "one-speed", [`${num(inflow)}² / 9.8 = ${num((inflow * inflow) / g)}`]],
        ),
        solution: [
          "Whether the step runs through still water or the water runs through a still step is only a matter of the point of view. So the rule for V holds, with the speed of the incoming sheet.",
          `V² = g H (H + h)/(2h): ${num(inflow * inflow)} = 9.8 × H (H + ${num(thin)}) / ${num(2 * thin)}.`,
          `So H² + ${num(thin)} H = ${num(2 * thin)} × ${num(inflow * inflow)} / 9.8 = ${long((2 * thin * inflow * inflow) / g)}.`,
          `This is a quadratic equation: H = −${num(thin / 2)} + √(${num(thin / 2)}² + ${long((2 * thin * inflow * inflow) / g)}) = ${num(after)} m.`,
        ],
        sense: `Behind the step the water flows at only ${num(out)} m/s. Engineers build such steps on purpose, so that the water loses its force before it reaches the river bed.`,
        proof: () => solve((q) => stepBalance(inflow, thin, q), thin * 1.02, 30),
      });
      const HH = round(after, 2), lost = (g * (HH - thin) ** 3) / (4 * thin * HH), vin = sqrt((g * HH * (HH + thin)) / (2 * thin));
      return either(r, "J", "The lesson gives the loss of each kilogram: g (H − h)³/(4 h H).", {
        question: `${place} along the ground as a sheet ${num(thin)} m deep, and jumps up in a standing step to a depth of ${num(HH)} m. How many joules does each kilogram of water lose in the foam of the step? Use g = 9.8.`,
        right: { value: lost, why: `The step is ${num(round(HH - thin, 4))} m high, and 9.8 × ${num(round(HH - thin, 4))}³ / (4 × ${num(thin)} × ${num(HH)}) = ${num(lost)} J.` },
        wrong: wrongs(
          [g * (HH - thin), "You counted only what it takes to lift a kilogram by the height of the step. That energy is not lost, it is stored in the height.", "one-part-only", [`9.8 × ${num(round(HH - thin, 4))} = ${num(g * (HH - thin))}`]],
          [(g * (HH - thin) ** 2) / (4 * thin * HH), "The height of the step stands there with its cube. That is why a low step loses next to nothing and a high one so much.", "square-or-root", [`9.8 × ${num(round(HH - thin, 4))}² / (4 × ${num(thin)} × ${num(HH)}) = ${num((g * (HH - thin) ** 2) / (4 * thin * HH))}`]],
          [(vin * vin) / 2, `That is all the energy of motion that comes in, at ${long(vin)} m/s. A part of it goes into height, and a part flows on.`, "one-part-only", [`½ × ${long(vin)}² = ${num(round((vin * vin) / 2, 3))}`]],
        ),
        solution: [`The step is ${num(HH)} − ${num(thin)} = ${num(round(HH - thin, 4))} m high.`, `Its cube is ${long((HH - thin) ** 3)}, times 9.8 that is ${long(g * (HH - thin) ** 3)}.`, `Below stands 4 × ${num(thin)} × ${num(HH)} = ${long(4 * thin * HH)}.`, `${long(g * (HH - thin) ** 3)} / ${long(4 * thin * HH)} = ${num(lost)} J for each kilogram.`],
        sense: `The water comes in with ${num(round((vin * vin) / 2, 3))} J of motion for each kilogram, so ${num((200 * lost) / (vin * vin), 2)} percent of that is lost.`,
        // Follow one kilogram at the surface: motion and height before, less motion and height after.
        proof: () => { const x = solve((q) => stepBalance(q, thin, HH), 0.01, 90), y = (x * thin) / HH; return (x * x) / 2 + g * thin - ((y * y) / 2 + g * HH); },
      });
    },
  },
  {
    id: "quake-delay", name: "How far away was the quake?",
    spot: "Two waves start together and run at different speeds. You know the gap between them, or are asked for it.",
    teach: [
      "You see a flash of lightning and count until the thunder comes. Three seconds for each kilometer. You do not know when the lightning struck, but light is there at once, so the gap tells you the distance.",
      "An earthquake works in the same way, only both messengers take their time. The squeeze wave P does 6 km in a second, the shear wave S only 3.5. So for the first kilometer P needs 0.167 seconds and S needs 0.286. After one kilometer S is 0.119 seconds late. After two kilometers it is twice that, and so on. Each kilometer adds the same bit.",
      "So measure the gap and ask how many such bits fit into it. A gap of 12 seconds holds about 100 of them, and the quake was 100 km away.",
      "One station gives a distance but no direction. Draw a circle around it. With three stations you have three circles, and they meet at one place.",
    ],
    see: {
      demo: { plot: "quakeclock" },
      guess: "Read off how much later the shake comes at 200 km, and then guess it for 400 km. Will it be twice as much? After that, raise the Poisson's ratio of the rock. That is rock that gives way more easily when its shape is changed. Which of the two waves does it slow down?",
      saw: "At 200 km the shake is 24 seconds late, at 400 km 49. The gap grows evenly with the distance. With a higher ratio the shake alone gets slower, so the gap grows. A liquid would be the end of that road, and there the shake would not come at all.",
    },
    plan: [
      "Work out how long each wave needs for one kilometer: 1 divided by its speed.",
      "Take the difference. So much gap comes from every kilometer.",
      "Divide the measured gap by it. That is the distance in kilometers.",
      "If a time is asked, use the distance once more: time = distance / speed.",
      "Check: put the distance back in and see whether the two travel times differ by the gap.",
    ],
    say: {
      ask: "How can a station know how far away an earthquake was, if nobody told it when the earth began to shake?",
      points: ["Two kinds of wave start at the same moment", "One is faster, so it arrives first", "The farther they run, the more the slow one falls behind", "So the gap between the two tells the distance"],
      model: "The quake sends out two waves at the same moment, a fast one and a slow one. It is like two runners who start together. The longer the track, the more the slow one falls behind. I know both speeds, so I know how much gap every kilometer adds, about an eighth of a second. The station measures the gap and divides. It does not need to know when they started.",
    },
    step: "X-rays of the Earth",
    before: { lesson: "describing-motion", what: "distance, speed and time, and how to get one of them from the other two" },
    make: (r, level): Made | null => {
      const [rock, p, s] = r.pick([["rock near the surface", 6, 3.5], ["hard granite", 5.8, 3.3], ["old, hard rock", 6.2, 3.6], ["loose sandstone", 4, 2.2], ["deep rock", 8, 4.5], ["limestone", 5, 2.8], ["basalt", 6.4, 3.6]] as const), each = 1 / s - 1 / p;
      /** Lets both waves run in small steps until the slow one has covered the distance, and gives the two arrivals. */
      const race = (d: number) => { let tp = 0, ts = 0, a = 0, b = 0; const dt = d / s / 20000; for (let i = 0; b < d; i++) { a += p * dt; b += s * dt; if (a < d) tp = i * dt; ts = i * dt; } return [tp, ts]; };
      if (level === 1) {
        const d = r.pick([20, 30, 40, 50, 60, 80, 90, 100, 120, 150, 180, 200, 250, 300]), gap = d * each;
        return either(r, "seconds", "Work out both travel times and take the difference.", {
          question: `In ${rock} squeeze waves go at ${p} km/s and shear waves at ${s} km/s. A quake happens ${d} km away. How long after the first wave does the second one arrive?`,
          right: { value: gap, why: `The squeeze wave takes ${d}/${p} = ${three(d / p)} s and the shear wave ${d}/${s} = ${three(d / s)} s. The gap is ${num(gap)} s.` },
          wrong: wrongs(
            [d / s, "That is the whole trip of the shear wave. When it arrives, the first wave has been there for a while.", "stopped-early", [`${d} / ${s} = ${three(d / s)}`]],
            [d / (p - s), "You took the speeds from each other and then divided. It is the travel times that have to be taken from each other.", "gap-is-not-travel", [`${d} / (${p} − ${s}) = ${num(d / (p - s))}`]],
            [each, `That is the gap after one kilometer. The waves have run ${d} of them.`, "stopped-early", [`1/${s} − 1/${p} = ${long(each)}`]],
            [d / p, "That is when the first wave arrives, counted from the quake.", "stopped-early", [`${d} / ${p} = ${three(d / p)}`]],
          ),
          solution: ["Both waves start at the same moment and run the same way.", `Squeeze wave: ${d} / ${p} = ${num(d / p, 4)} s. Shear wave: ${d} / ${s} = ${num(d / s, 4)} s.`, `The second one comes ${num(d / s, 4)} − ${num(d / p, 4)} = ${three(gap)} s after the first.`],
          sense: `That is ${long(each)} s for each kilometer. Twice as far away it would be twice as long.`,
          proof: () => { const [a, b] = race(d); return b - a; },
        });
      }
      if (level === 2) {
        const gap = r.pick([4, 5, 6, 8, 9, 10, 12, 14, 15, 18, 20, 25, 30, 35, 40]), d = gap / each;
        if (d > 700) return null;
        return either(r, "km", "How much later is the slow wave after one kilometer? How often does that fit into the gap?", {
          question: `At a station in ${rock} the shear wave of a quake comes ${gap} seconds after the squeeze wave. Squeeze waves go at ${p} km/s there and shear waves at ${s} km/s. How far away was the quake?`,
          right: { value: d, why: `Each kilometer adds 1/${s} − 1/${p} = ${long(each)} s of gap, and ${gap} / ${long(each)} = ${way(d)} km.` },
          wrong: wrongs(
            [gap * s, `You let the shear wave travel for ${gap} s. But it was on its way much longer: the ${gap} s began only when the first wave arrived.`, "gap-is-not-travel", [`${gap} × ${s} = ${num(gap * s)}`]],
            [gap * p, `You let the squeeze wave travel for ${gap} s. The clock did not start at the quake. It started when this wave arrived.`, "gap-is-not-travel", [`${gap} × ${p} = ${num(gap * p)}`]],
            [gap * (p - s), "You multiplied the gap by the difference of the speeds. That would be how far apart two waves are after that time, not how far away the quake was.", "gap-is-not-travel", [`${gap} × (${p} − ${s}) = ${num(gap * (p - s))}`]],
            [gap * each, "You multiplied. A longer gap means that more kilometers fit into it, so divide.", "upside-down", [`${gap} × ${long(each)} = ${three(gap * each)}`]],
          ),
          solution: [`For one kilometer the squeeze wave needs 1/${p} = ${long(1 / p)} s and the shear wave 1/${s} = ${long(1 / s)} s.`, `So with every kilometer the shear wave falls ${long(each)} s farther behind.`, `A gap of ${gap} s needs ${gap} / ${long(each)} = ${way(d)} km.`],
          sense: `Put it back in: ${num(d / s)} s for the slow wave, ${num(d / p)} s for the fast one, and the difference is ${gap} s.`,
          proof: () => solve((x) => { const [a, b] = [x / p, x / s]; return b - a - gap; }, 0, 5000),
        });
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const gap = r.pick([5, 6, 8, 10, 12, 15, 18, 20, 24, 30]), d = gap / each, tp = d / p;
        return either(r, "seconds", "First the distance from the gap. Then how long the squeeze wave took for it.", {
          question: `In ${rock} squeeze waves go at ${p} km/s and shear waves at ${s} km/s. A station feels the first wave, and ${gap} seconds later the second. How many seconds before the first wave arrived did the quake happen?`,
          right: { value: tp, why: `The gap means ${gap} / ${long(each)} = ${way(d)} km. The squeeze wave needs ${way(d)} / ${p} = ${three(tp)} s for that.` },
          wrong: wrongs(
            [d / s, "That is how long the second wave took. The question counts from the first one.", "stopped-early", [`${way(d)} / ${s} = ${three(d / s)}`]],
            [gap, "The gap is the difference of the two trips. It is neither the one nor the other.", "gap-is-not-travel", [`${gap} s earlier`]],
            [d, "That is the distance in kilometers. One step is left: how long does the first wave need for it?", "stopped-early", [`${gap} / ${long(each)} = ${way(d)}`]],
          ),
          solution: [`Each kilometer puts the shear wave ${long(each)} s farther behind.`, `So the quake was ${gap} / ${long(each)} = ${way(d)} km away.`, `The squeeze wave ran that far at ${p} km/s: ${way(d)} / ${p} = ${three(tp)} s.`, "The quake happened that long before this wave arrived."],
          sense: "So a single station can find out how far away the quake was and when it began. Only the direction is still missing.",
          proof: () => solve((t) => (p * t) / s - t - gap, 0, 2000),
        });
      }
      if (kind === 1) {
        const near = r.pick([10, 15, 20, 30, 40]), city = r.pick([90, 100, 120, 150, 180, 200, 250]), wait = r.pick([3, 4, 5]), warn = city / s - near / p - wait;
        if (warn < 6) return null;
        return either(r, "seconds", "When does the warning go out, counted from the quake? And when does the shear wave reach the city?", {
          question: `A quake happens in ${rock}, where squeeze waves go at ${p} km/s and shear waves at ${s} km/s. A station ${near} km away feels the squeeze wave, computes for ${wait} seconds and then warns a city by radio, at once. The city is ${city} km from the quake. How long before the strong shear wave does the warning reach it?`,
          right: { value: warn, why: `The shear wave needs ${city}/${s} = ${num(city / s)} s to the city. The warning goes out after ${near}/${p} + ${wait} = ${num(near / p + wait)} s. That leaves ${num(warn)} s.` },
          wrong: wrongs(
            [city / s, "That is how long the shear wave runs. The station notices the quake only after a while, and that time is lost.", "one-part-only", [`${city} / ${s} = ${num(city / s)}`]],
            [city * each, "That is the gap between the two waves in the city. The warning comes by radio, and it is faster than both.", "gap-is-not-travel", [`${city} / ${s} − ${city} / ${p} = ${num(city * each)}`]],
            [(city - near) / s - wait, "You let the shear wave start at the station. It starts at the quake, at the same moment as the squeeze wave.", "gap-is-not-travel", [`(${city} − ${near}) / ${s} − ${wait} = ${num((city - near) / s - wait)}`]],
          ),
          solution: ["Count all times from the moment of the quake.", `The squeeze wave reaches the station after ${near} / ${p} = ${long(near / p)} s. With ${wait} s of computing the warning goes out after ${long(near / p + wait)} s. Radio takes no time worth counting.`, `The shear wave reaches the city after ${city} / ${s} = ${long(city / s)} s.`, `The warning is ahead by ${num(city / s, 4)} − ${num(near / p + wait, 4)} = ${num(warn)} s.`],
          sense: "Not much, but enough to stop trains, open the doors of fire stations and crawl under a table. Japan and Mexico do this.",
          proof: () => { const dt = 0.001; let t = 0, a = 0, b = 0, sent = -1, came = -1; while (came < 0) { t += dt; a += p * dt; b += s * dt; if (sent < 0 && a >= near) sent = t + wait; if (b >= city) came = t; } return came - sent; },
        });
      }
      const [t1, t2] = r.pick([[18, 15], [18, 14], [20, 16], [16, 13], [17, 14], [15, 12], [20, 15]] as const), v1 = (g * t1) / (4 * PI), v2 = (g * t2) / (4 * PI), late = r.pick([6, 9, 12, 15, 18, 20, 24]), km = (late * 3.6) / (1 / v2 - 1 / v1);
      if (km > 12000 || km < 500) return null;
      return either(r, "km", "It is the same puzzle as with the quake: a fast and a slow messenger start together. Keep to meters and seconds.", {
        question: `A storm far out at sea makes long and short waves at the same time. On your beach a long swell arrives first. Its energy travels at ${num(v1)} m/s. ${late} hours later shorter waves arrive, whose energy travels at ${num(v2)} m/s. How far away was the storm?`,
        right: { value: (late * 3.6) / (1 / round(v2, 3) - 1 / round(v1, 3)), why: `Each kilometer adds 1,000/${num(v2)} − 1,000/${num(v1)} = ${long(1000 / round(v2, 3) - 1000 / round(v1, 3))} s of gap. ${late} hours are ${num(late * 3600)} s, and that makes ${three((late * 3.6) / (1 / round(v2, 3) - 1 / round(v1, 3)))} km.` },
        wrong: wrongs(
          [late * 3.6 * v2, `You let the shorter waves travel for only ${late} hours. They had already been on their way for a long time when the first swell arrived.`, "gap-is-not-travel", [`${num(late * 3600)} s × ${num(v2)} m/s = ${num(late * 3.6 * v2)} km`]],
          [late * 3.6 * v1, `You let the first swell travel for ${late} hours. But that time began only when it arrived.`, "gap-is-not-travel", [`${num(late * 3600)} s × ${num(v1)} m/s = ${num(late * 3.6 * v1)} km`]],
          [late / (1 / round(v2, 3) - 1 / round(v1, 3)), "The hours went in without being turned into seconds.", "units-lost", [`${late} / (1/${num(v2)} − 1/${num(v1)}) = ${num(late / (1 / round(v2, 3) - 1 / round(v1, 3)))}`]],
        ),
        solution: [`For one kilometer the long swell needs 1,000 / ${num(v1)} = ${long(1000 / round(v1, 3))} s, the shorter waves ${long(1000 / round(v2, 3))} s.`, `So with each kilometer they fall ${long(1000 / round(v2, 3) - 1000 / round(v1, 3))} s behind.`, `The gap is ${late} × 3,600 = ${num(late * 3600)} s.`, `${num(late * 3600)} / ${long(1000 / round(v2, 3) - 1000 / round(v1, 3))} = ${three((late * 3.6) / (1 / round(v2, 3) - 1 / round(v1, 3)))} km.`],
        sense: "In this way swell on the coast of California has been traced back to storms near Antarctica.",
        proof: () => { const a = round(v1, 3), b = round(v2, 3); return solve((x) => (1000 * x) / b - (1000 * x) / a - late * 3600, 0, 50000); },
      });
    },
  },
  {
    id: "shear-needs-shape", name: "What a wave tells about the stuff", concept: true,
    spot: "Squeeze waves and shear waves are compared: which stuff carries which, how each one shakes, and what it means when one of them does not arrive.",
    teach: [
      "Put a block of jelly on a plate and one hand flat on top. Push the hand a little sideways. The block leans over, and when you let go it swings back. It has pulled itself back into shape. Now do the same with the water in a bowl. The water at the top slides along, and it does not come back.",
      "A wave needs exactly this coming back. In a squeeze wave the stuff is pressed together and springs apart again, and everything does that: rock, water, air. In a shear wave it is bent sideways and springs back. Only something that keeps its shape can do that, so only a solid.",
      "That makes the shear wave a test. Send both kinds through something you cannot look into. If both come out on the other side, it is solid all the way. If only the squeeze wave comes through, there is something liquid in between. In this way we know what is 2,900 km under our feet, and nobody has been there.",
      "One more difference. The squeeze wave shakes along its path, and there is only one way to do that. The shear wave shakes sideways, and there are two: up and down, or left and right. So it can be polarized, like light.",
    ],
    see: {
      demo: { plot: "quakeclock" },
      guess: "Raise the Poisson's ratio from 0.25 to 0.35. The rock then pushes back less against a change of shape, but just as much against being squeezed at speed 6. What becomes of the speed of the shake?",
      saw: "It falls from 3.46 to 2.88 km/s, while the squeeze stays at 6. The less a thing minds its shape, the slower the shear wave. At a ratio of 0.5, which is a liquid, it would stand still: no such wave at all.",
    },
    plan: [
      "Ask which kind of wave it is: does the stuff move along the path or across it?",
      "Ask what brings it back. Squeezing: everything pushes back. Bending: only a solid does.",
      "If a wave is missing, compare it with the kind that did arrive. What stops the one and not the other?",
      "For arrival times: the squeeze wave is always the faster of the two.",
    ],
    say: {
      ask: "How can anybody claim that the Earth has a liquid core, if the deepest hole ever drilled is only 12 km deep?",
      points: ["Earthquakes send two kinds of wave through the whole Earth", "Shear waves need something that springs back into its shape, and liquids do not", "Squeeze waves cross the middle, shear waves do not", "So there is something in the middle that is there, but liquid"],
      model: "Every strong earthquake lights up the whole Earth with two kinds of wave. The squeeze waves come out on the other side, so there is something in the middle that carries them. The shear waves that would have to cross the middle never arrive. A shear wave bends the stuff sideways and needs it to spring back, and a liquid does not do that. So the middle is not hollow, and it is not solid. It is liquid.",
    },
    step: "Two kinds of wave in a solid",
    make: fromCases({
      1: [
        (r) => {
          const [no, kind] = r.pick([["The water of a lake", "a liquid"], ["A tank full of oil", "a liquid"], ["The air in a tunnel", "a gas"], ["Molten iron in a pot", "a liquid"]] as const), [a, b] = r.some(["A big block of granite", "A thick sheet of ice", "A long steel rail", "A thick block of rubber", "A tall concrete wall", "A block of stiff jelly"], 2);
          return {
            question: "Shear waves cannot run through one of these. Through which one?",
            right: [no, `This is ${kind}. Bend it out of shape, and nothing pulls it back.`],
            wrong: [[a, `It keeps its shape, so it springs back when it is bent. That is all a shear wave needs.${/rubber|jelly/.test(a) ? " Soft only means that the wave is slow." : ""}`, "shape-or-size"], [b, `This is a solid as well.${/rubber|jelly/.test(b) ? " It is soft, so the wave is slow in it, but it runs." : " It pushes back against being bent, so it carries both kinds of wave."}`, "shape-or-size"]],
            solution: ["A shear wave moves the stuff sideways and bends it.", "For the wave to run on, the stuff must pull itself back into shape.", "Solids do that, soft ones too. Liquids and gases do not. So look for the one that takes any shape you give it."],
            sense: "Try it with a finger: what lets your finger draw through it without swinging back does not carry shear.",
            because: "You can pour it into another container. What can be poured does not care about its shape, and without that there is no force to drive this wave.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), [thing, how] = r.pick([["a long steel rod", "steel"], ["a long railway rail", "steel"], ["a long glass rod", "glass"], ["a long aluminum bar", "aluminum"]] as const);
          return {
            question: `${who} hits the end of ${thing} so that one blow both pushes it lengthwise and twists it. A friend at the far end feels both. What arrives first?`,
            right: ["The push along the length", `${capital(how)} resists being pressed together more strongly than being twisted, and a stiffer spring makes a faster wave.`],
            wrong: [["The twist, because it goes around and gets a grip", "The twist is a shear wave. It pulls the stuff sideways against a weaker spring, so it is slower.", "upside-down"], ["Both together, since it is the same stuff", "The density is the same, but there are two kinds of stiffness, and each wave has its own.", "one-speed"]],
            solution: ["The speed of a wave is √(stiffness/density).", "The density is the same for both. What differs is the stiffness against pressing and against twisting.", "Every solid is stiffer against pressing. So the push arrives first and the twist after it."],
            sense: "It is just like the P and the S wave of an earthquake.",
            because: "Both start with the same blow, so the order at the far end is the order of the speeds. With a longer bar the gap between them only gets longer, and that has been measured.",
          };
        },
        {
          question: "Light can be polarized, sound in air cannot. Which wave in the ground can be polarized?",
          right: ["The shear wave, because it shakes sideways", "There are two ways to be sideways. Up and down is one, left and right is the other."],
          wrong: [["The squeeze wave, because it is the first and strongest", "It shakes along its own path. There is only one way to do that, so there is nothing to choose.", "shape-or-size"], ["Both of them, because the ground is solid", "The ground can carry both waves, but only the one that shakes sideways has a choice of direction.", "shape-or-size"]],
          solution: ["Polarized means: of several possible directions of shaking, one is chosen.", "The squeeze wave moves the ground back and forth along the path. There is only this one line.", "The shear wave moves it across the path. In a plane across the path there are two independent directions."],
          sense: "A rope is the same. You can shake it up and down or left and right.",
          because: "Turn the ground around the direction in which the wave runs. A squeeze wave looks just as before. A shear wave that shook up and down now shakes left and right, so there was something to turn.",
        },
        (r) => {
          const what = r.pick(["the glasses in a cupboard jump up and down", "a lamp hops on the table", "the house gives a short jolt from below"]), who = r.pick(PEOPLE);
          return {
            question: `A quake happened deep under a town. In ${who}'s house ${what}. Some seconds later everything sways strongly from side to side. Which wave was the first jolt?`,
            right: ["The squeeze wave, which shakes along its path", "It is the faster one. Here its path comes up from below, so it moves the ground up and down."],
            wrong: [["The shear wave, which shakes the ground up and down", "It comes second. And coming from below it shakes across its path, so sideways.", "upside-down"], ["A slow wave along the surface", "Those come last of all. The first jolt is always the squeeze wave.", "upside-down"]],
            solution: ["Of the two waves the squeeze wave is faster, so it arrives first.", "It comes from below, and it moves the ground along its path. So the ground goes up and down.", "The shear wave comes later and shakes across the path. For a wave from below that means from side to side."],
            sense: "The first jolt is a warning. The strong swaying comes after it, and that is what brings houses down.",
            because: "The order is the same at every station on Earth, however far away the quake was. That could not be if the first jolt were sometimes the one and sometimes the other wave.",
          };
        },
      ],
      2: [
        (r) => {
          const [where, hidden] = r.pick([["Through a hill with old mines", "a mine that has filled with water"], ["Under a volcano", "a chamber with melted rock"], ["Under a big glacier", "a lake between ice and rock"], ["Deep below a plain", "a pocket of salt water in the rock"]] as const);
          return {
            question: `${where} scientists send waves from one side to the other. Squeeze waves arrive, a little late. Shear waves do not arrive at all, though they do beside this place. What is probably there?`,
            right: [capital(hidden), "Something in the way carries squeezing, but does not spring back when it is bent. That is a liquid."],
            wrong: [["An empty cave", "Then the squeeze waves could not cross either. But they do arrive.", "gone-means-empty"], ["Especially hard rock that swallows the shear waves", "Hard rock springs back very well. It carries shear waves fast and far.", "shape-or-size"], ["Nothing special, the shear waves were only too weak", "Beside this place they arrive after an equally long way. So the way is not the reason.", "gone-means-empty"]],
            solution: ["The squeeze waves come through. So there is stuff on the whole way.", "The shear waves are stopped. So somewhere the stuff does not push back against a change of shape.", `That is a liquid: ${hidden}.`],
            sense: "The squeeze waves are late as well, because they run more slowly in the liquid than in the solid around it.",
            because: "At the edge of the liquid the shear wave is thrown back. Instruments on the near side do record this echo, and it tells how deep the edge lies.",
          };
        },
        {
          question: "Someone objects: \"Shear waves just get too weak on the long way through the Earth. That is why they are missing on the far side.\" What speaks against it?",
          right: ["On longer ways beside the core they do arrive", "So the length of the way is not what stops the others."],
          wrong: [["Shear waves do not get weaker, however far they go", "They do get weaker, like all waves that spread. But not so much that they vanish.", "one-part-only"], ["Nothing, for every wave gets weaker on a long way", "It would have to hold for all long ways. But only the ways through the core are silent.", "gone-means-empty"]],
          solution: ["Test the claim: if the length of the way were the reason, all distant stations would have to miss these waves.", "They do not. Waves on paths that miss the core arrive clearly, some even after a trip around it.", "Only the paths through the core are cut off. So the reason lies in the core."],
          sense: "A good test changes only one thing. Here the length of the way is the same or greater, and only the core is missing.",
          because: "If they faded, stations farther and farther out would record them weaker and weaker. In truth they end at a sharp edge, like the edge of a shadow.",
        },
        (r) => {
          const deg1 = r.pick([110, 120, 130, 135]);
          return {
            question: `Squeeze waves are slower in the liquid core than in the rock around it. At stations about ${deg1} degrees around the globe from a quake the ordinary P waves are missing. Why?`,
            right: ["The core bends them inward like a lens", "So they come out farther around. A slower inside bends waves toward the middle. Between those that miss the core and those that cross it a ring stays empty."],
            wrong: [["The core is hollow and swallows them", "They do come out again, on the far side of the globe.", "gone-means-empty"], ["Liquids do not carry squeeze waves", "Liquids carry them well. It is the shear waves that they do not carry.", "shape-or-size"], ["They have become too weak by then", "Still farther around, near the opposite side, they are strong again. So the length of the way is not the reason.", "gone-means-empty"]],
            solution: ["Some P waves pass just outside the core. They come up at about 100 degrees around the globe.", "Those that hit the core enter a slower stuff and are bent inward, as light is in a glass ball. They come up at more than 140 degrees.", "In the ring between them no ordinary P wave arrives. It is a shadow."],
            sense: "Hold a round glass of water in the sunlight. Behind it there is a bright patch in the middle of its shadow, and on both sides of the patch it stays dark.",
            because: "On a globe with the same speed everywhere all paths would be straight lines, and every station would get its wave. A gap can come only from bending.",
          };
        },
        (r) => {
          const what = r.pick(["the sand under a harbor town", "the filled ground under an airport", "the wet sand on a river bank"]);
          return {
            question: `During a strong quake ${what} turns soft like a thick soup: the grains lose touch and float in the water between them. What happens to shear waves from below at that moment?`,
            right: ["They hardly get through the soup any more", "The ground no longer springs back when it is bent, so it does not hand on this wave."],
            wrong: [["They get through faster, because water is in the ground", "Water adds nothing that would pull the ground back into shape. The speed of shear waves drops toward zero.", "shape-or-size"], ["Nothing changes, since it is still the same sand", "The same grains, but they no longer hold each other. It is this hold that carries the wave.", "one-speed"]],
            solution: ["Firm sand keeps its shape, because the grains press on each other and rub.", "When they float, nothing pulls the sand back after a push from the side. It behaves like a liquid.", "A shear wave needs just that pull, so it is stopped."],
            sense: "Houses then sink or tip over as if they stood in mud. Engineers test sandy ground by sending shear waves through it: the faster they run, the safer it is.",
            because: "Lay a brick on the soup, and it goes down. What cannot hold a brick from the side cannot hold back a layer that is pushed sideways either.",
          };
        },
      ],
      3: [
        {
          question: "A faint shaking arrives on the far side of the Earth. It started as a shear wave and arrives as a shear wave, but its timing does not fit a shear wave for the whole trip. What happened?",
          right: ["It crossed the liquid as a squeeze wave and changed back", "At an edge each kind of wave can make the other. In the liquid only the squeeze wave can go on."],
          wrong: [["The core is solid in one place, and it went through there", "Then its timing would fit a shear wave all the way. The timing is the second clue, and it does not fit.", "one-part-only"], ["Shear waves can cross a liquid slowly after all", "Nothing in a liquid pulls it back into shape, so there is no slow shear wave either.", "shape-or-size"]],
          solution: ["When a wave hits an edge at a slant, it pushes the stuff there both along and across. So both kinds can start from the edge.", "The liquid can carry on only the squeeze part. At the far edge it hits rock again, and there a shear wave can start once more.", "The time in the core is that of a squeeze wave, and this is how the trick was found out."],
          sense: "It is like a letter that crosses a border as a phone call and is written down again on the other side.",
          because: "Try each explanation against the clock. Only with the squeeze speed for the stretch in the core do the seconds come out right.",
        },
        {
          question: "In 1936 Inge Lehmann found faint P waves inside the ring where the liquid core should let none arrive. What did she conclude?",
          right: ["Inside the liquid lies something that throws waves back", "A liquid ball alone leaves the ring empty. A second edge deeper down can throw waves there."],
          wrong: [["The core is not liquid after all", "Then shear waves would cross it, and they do not. A conclusion has to fit both facts.", "one-part-only"], ["The waves had gone around the Earth along its surface", "Those come much later and are of another kind. Their arrival time gives them away.", "one-part-only"], ["The instruments had recorded wind and traffic", "The faint waves came at the same time after every strong quake. Noise does not keep a timetable.", "outside-cause"]],
          solution: ["A liquid ball in rock bends all waves away from the ring. So something must send a few of them there.", "A sudden change of speed deeper inside does that: it throws a part of the waves back at new angles.", "From the times she worked out where this edge lies. Inside it is the inner core."],
          sense: "Much later the ringing of the whole Earth showed that this inner core is solid.",
          because: "Suppose there were nothing more inside. Then every path can be worked out from the speeds, and none ends in the ring. The waves are there, so the picture was missing something.",
        },
        (r) => {
          const ball = r.pick(["a raw egg and a hard-boiled egg", "a ball filled with water and a ball of solid rubber, equally heavy"]);
          return {
            question: `How can the slow ringing of the whole Earth after a giant quake tell whether its innermost core is solid? Think of ${ball}, which also behave differently when you shake them.`,
            right: ["Some modes bend the inner core, and a solid one pushes back", "That makes these modes faster. A mode is a tug between stiffness and mass. Stiffness against bending exists only if the core is solid."],
            wrong: [["It cannot, because nothing from so deep down reaches the instruments", "The whole ball swings, not only its skin. A few of its modes go all the way down to the center.", "gone-means-empty"], ["A solid core is heavier, and only the weight counts", "The mass counts too, but it was known from the pull of the Earth. What the modes add is how stiff the core is against bending.", "one-part-only"]],
            solution: ["Each mode has its own rhythm, which depends on the masses that move and on the forces that bring them back.", "A few modes reach down to the center and change the shape of the inner core.", "If it were liquid, it would not resist, and these modes would be slower. The measured rhythms fit only a solid."],
            sense: "These few frequencies were found around 1970, after two very strong quakes had been recorded well.",
            because: "Work out the frequencies for both models and compare them with the records. For most modes the two agree. For the ones that reach the center only the solid model fits.",
          };
        },
        (r) => {
          const what = r.pick(["quartz", "a salt crystal", "a silicon crystal"]);
          return {
            question: `You send a short pulse through ${what} in some direction, and it arrives as three pulses, one after the other. In glass there would be only two. Why three?`,
            right: ["In a crystal the two sideways shakings have different speeds", "A crystal is not equally stiff in all directions. In glass the two directions across the path are alike and arrive together. In a crystal they are not."],
            wrong: [["The third is an echo from the far end", "An echo would need the way three times. These three arrive close together, and the gaps between them depend on how the crystal is turned.", "outside-cause"], ["A crystal also carries a wave that is neither squeeze nor shear", "There are only three directions in which things can move, so there are three waves. Glass has them too, but there two of them are equally fast.", "shape-or-size"]],
            solution: ["In any solid a wave can shake in three independent directions: one more or less along the path, two more or less across.", "In glass every direction is as good as the other, so the two across are equally fast and arrive as one.", "In a crystal the rows of atoms make some directions stiffer than others. All three speeds are different."],
            sense: "Turn the crystal, and the three pulses move closer together or farther apart. That is how its stiffness is measured.",
            because: "Along certain special directions of a crystal the two sideways ones do fall together again, and then only two pulses arrive, as in glass.",
          };
        },
        {
          question: "The slowest tone of the ringing Earth is not one tone. It is several tones close together, with periods from about 52 to 56 minutes. What splits it?",
          right: ["The Earth turns, so waves with the spin and against it differ", "Around a turning ball the two ways around are no longer alike."],
          wrong: [["The liquid core carries only a part of the ringing", "That has an effect on the rhythm as a whole, but it does not make the two ways around the Earth different.", "one-part-only"], ["Different quakes make different tones, and they get mixed", "One quake alone gives all of them. The tones belong to the Earth, not to the quake.", "outside-cause"]],
          solution: ["A mode of a ball at rest can be put together from waves that run around in opposite directions. For a ball at rest they take equally long.", "If the ball turns, a wave that runs with the spin does not keep the same time as one that runs against it.", "So one rhythm becomes several, close together. You could find out in a closed room that the Earth turns."],
          sense: "The splitting is a few percent, because an hour of ringing is not so short compared with a day of turning.",
          because: "On a ball that does not turn, east and west cannot be told apart, so a split between them would have no reason. Turning is what makes them different.",
        },
      ],
    }),
  },
  {
    id: "lump-and-crest", name: "The crest and the group",
    spot: "Water waves in deep water arrive somewhere, carry energy, stand in a stream or trail behind a boat. The question is whether the crests or the group counts.",
    teach: [
      "Look at a caterpillar. Little humps run along its back from tail to head, quite fast. The caterpillar itself creeps slowly. Ask when it reaches the leaf, and the speed of the humps is of no use to you. A group of waves is like that. The crests are the humps, the group is the animal.",
      "On deep water the crests are twice as fast as the group. A crest is born at the back of the group, runs through it and dies at the front. The energy is where the group is. So a swell whose crests do 20 m/s comes nearer at only 10 m/s.",
      "Why just half? A group is a mixture of waves that differ a little in length. It sits where they agree. If long waves run faster than short ones, the place of agreement falls back behind the crests. In deep water ω goes as √k, so a slope of ω against k is half of ω/k.",
      "In tiny ripples it is the other way around. There the short ones are faster, and the group runs ahead of its crests, one and a half times as fast.",
    ],
    see: {
      demo: { plot: "wavegroup" },
      guess: "The ripples go 2 m/s and the lump 1 m/s. Choose one crest near the middle of the lump and follow it while you raise the time to 4 seconds. Where in the lump will it be?",
      saw: "It is 4 m ahead of the middle and only about a third as high as at the start. New ripples come up at the back all the time, and the old ones go under at the front. The lump itself has moved 4 m, while the crest has gone 8 m.",
    },
    plan: [
      "Ask what is meant: a crest that you can see, or the energy, a message, an arrival.",
      "Find the speed of the crests, from v = √(g λ/(2π)) if you have the wavelength.",
      "Deep water: the group has half of it. Tiny ripples: one and a half times. Long waves in shallow water: the same.",
      "Use this speed for the time, the distance or the wake.",
      "Keep the units together: meters and seconds first, hours at the end.",
    ],
    say: {
      ask: "The crests of a storm swell run at 20 m/s. Why does the swell need twice as long to reach the coast as that speed says?",
      points: ["The swell travels as a group of waves", "In deep water the group has half the speed of the crests", "Crests are born at the back and die at the front", "The energy stays with the group"],
      model: "What comes to the coast is the whole group of waves with its energy, not a single crest. A crest runs forward through the group, and at the front it dies out, because there is no energy ahead. New ones grow at the back. In deep water the group goes just half as fast as the crests. So the swell comes nearer at 10 m/s, and it needs twice as long.",
    },
    step: "The crest and the lump",
    before: { lesson: "beats", what: "why a lump of waves can have another speed than the ripples in it" },
    make: (r, level): Made | null => {
      /** How fast the place moves at which two waves of nearly the same length agree. `rate` gives ω for k. */
      const groupOf = (rate: (k: number) => number, k: number) => slope(rate, k, k * 1e-4);
      if (level === 1) {
        if (r.chance(0.5)) {
          const v = r.pick([8, 10, 12, 14, 15, 16, 18, 20, 22, 24, 25]), km = r.pick([18, 27, 36, 45, 54, 72, 90, 108, 144, 180, 270, 360]), value = km / 3.6 / (v / 2);
          return either(r, "hours", "Does the swell arrive with its crests or with its group?", {
            question: `Behind a storm in the open sea long waves run toward an island, ${km} km away. In the deep water their crests move at ${v} m/s. After how many hours does the swell arrive?`,
            right: { value, why: `The group goes at ${v} / 2 = ${num(v / 2)} m/s. ${num(km * 1000)} / ${num(v / 2)} = ${num((km * 1000) / (v / 2))} s, and that is ${hours(value)}.` },
            wrong: wrongs(
              [value / 2, "You followed the crests. But a crest dies at the front of the group, and the group is only half as fast.", "crest-is-energy", [`${num(km * 1000)} / ${v} = ${num((km * 1000) / v)} s`, `${hours(value / 2)}`]],
              [km / (v / 2), "You divided kilometers by meters per second. The result is in thousands of seconds, not in hours.", "units-lost", [`${km} / ${num(v / 2)} = ${num(km / (v / 2))}`]],
              [value * 2, "You halved the speed twice.", "crest-is-energy", [`${num(km * 1000)} / ${num(v / 4)} = ${num((km * 1000) / (v / 4))} s`, `${hours(value * 2)}`]],
            ),
            solution: ["The swell comes as a group of waves, and in deep water a group has half the speed of its crests.", `So it moves at ${v} / 2 = ${num(v / 2)} m/s.`, `${km} km are ${num(km * 1000)} m: ${num(km * 1000)} / ${num(v / 2)} = ${num((km * 1000) / (v / 2))} s.`, `Divided by 3,600 that is ${hours(value)}.`],
            sense: "The longest waves come first, for they are the fastest.",
            proof: () => { const k = g / (v * v), speed = groupOf((q) => sqrt(g * q), k); let x = 0, t = 0; while (x < km * 1000) { x += speed * 10; t += 10; } return (t - (x - km * 1000) / speed) / 3600; },
          });
        }
        const a = r.pick([4, 6, 8, 9, 10, 12, 14, 16, 18, 20, 24, 25]), t = r.pick([5, 8, 10, 12, 15, 20, 30]);
        // Crests at 8 m/s are 40 m apart. Longer waves than that need the sea.
        const where = r.pick(["the open sea", ...(a <= 8 ? ["a wide, deep lake", "a deep fjord"] : [])]);
        const value = (a * t) / 2;
        return either(r, "m", "Follow both for the given time: the crest and the middle of the group.", {
          question: `On ${where} a group of waves runs along. A crest that is just in the middle of the group moves at ${a} m/s. How far ahead of the middle is it ${t} seconds later, if it has not died out by then?`,
          right: { value, why: `The crest goes ${a} × ${t} = ${a * t} m. The middle of the group goes half as far, ${num((a * t) / 2)} m. The crest is ${num(value)} m ahead.` },
          wrong: wrongs(
            [a * t, "That is how far the crest goes over the water. The group has moved too, half as far.", "stopped-early", [`${a} × ${t} = ${a * t}`]],
            [(a * t) / 4, "In deep water the group has half the speed of the crests, not a quarter or three quarters.", "crest-is-energy", [`${a * t} / 4 = ${num((a * t) / 4)}`]],
            [a / 2, "That is by how much the crest is faster than the group. Multiply by the time.", "stopped-early", [`${a} − ${num(a / 2)} = ${num(a / 2)}`]],
          ),
          solution: [`In deep water the group goes half as fast as its crests: ${num(a / 2)} m/s.`, `In ${t} s the crest goes ${a * t} m and the group ${num((a * t) / 2)} m.`, `So the crest is ${a * t} − ${num((a * t) / 2)} = ${num(value)} m ahead of the middle.`],
          sense: "Soon it reaches the front of the group, where the waves are low, and there it fades away.",
          proof: () => { const k = g / (a * a); return a * t - groupOf((q) => sqrt(g * q), k) * t; },
        });
      }
      if (level === 2) {
        const kind = r.int(0, 1);
        if (kind === 0) {
          const L = r.pick([20, 25, 40, 50, 60, 80, 100, 120, 150, 200, 250, 300]), km = L < 60 ? r.pick([10, 20, 30, 50]) : r.pick([200, 300, 500, 800, 1000, 1500, 2000, 3000]), v = sqrt((g * L) / (2 * PI)), value = km / 3.6 / (v / 2);
          return either(r, "hours", "First the speed of the crests from the wavelength. Then the speed of the group.", {
            question: `Waves with a wavelength of ${L} m run over deep water toward a coast ${num(km)} km away. After how many hours does their energy arrive? Use g = 9.8.`,
            right: { value, why: `The crests run at √(9.8 × ${L} / 6.283) = ${long(v)} m/s, the group at half of that, ${long(v / 2)} m/s. ${num(km * 1000)} m take ${three((km * 1000) / (v / 2))} s, or ${hours(value)}.` },
            wrong: wrongs(
              [value / 2, "You used the speed of the crests. The energy goes with the group, and in deep water that is half as fast.", "crest-is-energy", [`${num(km * 1000)} / ${long(v)} = ${three((km * 1000) / v)} s`, `${hours(value / 2)}`]],
              [km / 3.6 / (sqrt(g * L) / 2), `The 2π is missing. In v² = g/k the k is 2π divided by the wavelength.`, "two-pi", [`√(9.8 × ${L}) = ${num(sqrt(g * L))} m/s`, `half of it gives ${hours(km / 3.6 / (sqrt(g * L) / 2))}`]],
              [km / 3.6 / ((v * v) / 2), "You forgot the root. What you used is v².", "square-or-root", [`9.8 × ${L} / 6.283 = ${num(v * v)}`, `half of it gives ${hours(km / 3.6 / ((v * v) / 2))}`]],
            ),
            solution: [`Crests in deep water: v = √(g λ/(2π)) = √(9.8 × ${L} / 6.283) = ${long(v)} m/s.`, `The energy goes with the group, at half of that: ${long(v / 2)} m/s.`, `${num(km * 1000)} / ${long(v / 2)} is about ${three((km * 1000) / (v / 2))} s.`, `Divided by 3,600 that makes ${hours(value)}.`],
            sense: km >= 200 ? "Swell can be on its way for days. It arrives in fine weather, long after the storm is over." : "Even over such a short way the difference between crests and group is easy to measure.",
            proof: () => { const k = (2 * PI) / L; return (km * 1000) / groupOf((q) => sqrt(g * q), k) / 3600; },
          });
        }
        const back = r.pick([5, 8, 10, 12, 15, 20, 25, 30, 40, 50, 60, 80, 100, 150, 200]), who = r.pick([["A duck swims", back <= 15], ["A rowing boat glides", back <= 60], ["A sailing boat moves", back <= 100], ["A ferry runs", back >= 40]] as const), wide = 2 * back * tan(Math.asin(1 / 3)), whole = r.chance(0.6), value = whole ? wide : wide / 2;
        if (!who[1]) return null;
        return either(r, "m", "The angle θ from the path to one side has the sine 1/3, whatever the speed. The triangle gives the width.", {
          question: `${who[0]} straight across a deep, calm lake. How ${whole ? "wide is the whole wake" : `far to the side of the path does the wake reach`} ${back} m behind ${who[0].startsWith("A duck") ? "the duck" : "it"}? The sine of the angle to each side is 1/3.`,
          right: { value, why: `The angle is 19.5°, and its tangent is 0.354. So the wake reaches ${back} × 0.354 = ${num(wide / 2)} m to each side${whole ? `, and it is ${num(wide)} m wide` : ""}.` },
          wrong: wrongs(
            [whole ? wide / 2 : wide, whole ? "That is one side only. The wake opens to both sides of the path." : "That is the whole width, from one side to the other.", "wrong-angle", [`${whole ? "" : "2 × "}${back} × 0.354 = ${num(whole ? wide / 2 : wide)}`]],
            [(whole ? 2 : 1) * back / 3, `The sine compares with the slanted edge of the wake, and the ${back} m lie along the path. For that you need the tangent.`, "wrong-angle", [`${whole ? "2 × " : ""}${back} / 3 = ${num(((whole ? 2 : 1) * back) / 3)}`]],
            [(whole ? 2 : 1) * back * tan(30 * deg), "You took a third of a right angle, 30°. But a sine of 1/3 belongs to 19.5°.", "wrong-angle", ["90° / 3 = 30°", `${whole ? "2 × " : ""}${back} × tan 30° = ${num((whole ? 2 : 1) * back * tan(30 * deg))}`]],
            [(whole ? 2 : 1) * back * tan(Math.asin(1 / 3) / 2), "You took the 19.5° for the whole opening of the wake. They count from the path to one side.", "wrong-angle", ["19.5° / 2 = 9.74°", `${whole ? "2 × " : ""}${back} × 0.1716 = ${num((whole ? 2 : 1) * back * tan(Math.asin(1 / 3) / 2))}`]],
          ),
          solution: ["In deep water the energy of the waves goes only half as far as their crests would. From this comes sin θ = 1/3 for the wake of every boat.", "So θ is 19.5°, and tan θ = 0.354.", `At ${back} m behind, each side is ${back} × 0.354 = ${num(wide / 2)} m from the path.${whole ? ` Both sides together make ${num(wide)} m.` : ""}`],
          sense: "The speed was not needed. A duck and a ferry draw the same angle.",
          // Kelvin's circles: energy made at each past moment has gone half way. How far out do these circles reach at this place?
          proof: () => { let out = 0; for (let past = back / 2; past < 4 * back; past += back / 4000) { const middle = (3 * past) / 4, rad = past / 4, off = rad * rad - (back - middle) ** 2; if (off > 0) out = Math.max(out, sqrt(off)); } return whole ? 2 * out : out; },
        });
      }
      const [liquid, tension, density] = r.pick([["water", 0.073, 1000], ["water", 0.073, 1000], ["alcohol", 0.022, 790], ["mercury", 0.486, 13600], ["soapy water", 0.03, 1000]] as const), rate = (k: number) => sqrt(g * k + (tension * k ** 3) / density);
      const kind = r.int(0, 2);
      if (kind === 2) {
        const cm = r.int(26, 60), v = cm / 100, root = sqrt(v ** 4 - (4 * g * 0.073) / 1000), kLong = ((v * v - root) * 1000) / (2 * 0.073), kShort = ((v * v + root) * 1000) / (2 * 0.073), behind = r.chance(0.6), long1 = num((200 * PI) / kLong), short1 = num((200 * PI) / kShort);
        const longOne = `The long ones, of ${long1} cm`, shortOne = `The short ones, of ${short1} cm`, answer = behind ? longOne : shortOne, other = behind ? shortOne : longOne, side = behind ? "behind the twig, downstream" : "in front of the twig, upstream", both = "Both of them, mixed", none = "Neither, for the stream carries all waves away";
        return {
          question: `A thin twig stands in a deep stream that flows at ${cm} cm/s. Crests follow v² = g/k + T k/ρ, with T/ρ = 7.3 × 10⁻⁵ m³/s² and g = 9.8. For waves of ${long1} cm and for waves of ${short1} cm this gives just ${cm} cm/s, so both can stand still in the stream. Which of them do you find ${side}?`,
          right: { text: answer, value: answer, why: behind ? "In the longer waves gravity does the pulling, and their group is slower than their crests. So their energy is carried downstream, behind the twig." : "In the short waves the skin does the pulling, and their group is faster than their crests. So their energy gets ahead of the twig, against the stream." },
          wrong: [
            { text: other, value: other, why: behind ? "In these ripples the energy is faster than the crests, so it runs upstream and gathers in front of the twig." : "In these waves the energy is slower than the crests, so the stream carries it down behind the twig.", mistake: "crest-is-energy", work: [`Crests of ${behind ? short1 : long1} cm stand still too.`] },
            { text: both, value: both, why: "The crests of both could stand on either side. But waves are only where their energy goes, and the two energies go to opposite sides.", mistake: "crest-is-energy", work: [`Both kinds of crest run at ${cm} cm/s, as fast as the stream.`] },
            { text: none, value: none, why: "You counted only the stream. The waves run against it, and for these two lengths the crests are just as fast as the water.", mistake: "one-part-only", work: [`The stream flows at ${cm} cm/s, so all is swept away.`] },
          ],
          solution: ["A wave stands still when its crests run upstream just as fast as the water carries them down. Both lengths do that.", "The energy moves with the group. For the long wave the group is slower than the crests, for the short one it is faster.", `Slower than the stream means: carried down. So the waves of ${long1} cm stand behind the twig.`, `Faster than the stream means: it gets ahead. So the ripples of ${short1} cm stand in front.`],
          sense: "You can see this at every fishing line in a quick brook: fine wrinkles in front, broader waves behind.",
          // Compare the speed of the group with the stream for both, and choose by the side.
          proof: () => { const fast = groupOf((x) => sqrt(g * x + 7.3e-5 * x ** 3), kLong) > v; return fast === behind ? shortOne : longOne; },
        };
      }
      if (kind === 0) {
        const mm = r.pick([2, 2.5, 3, 4, 5]), k = (2 * PI) / (mm / 1000), only = sqrt((tension * k) / density), v = rate(k) / k;
        if ((g / k) / (v * v) > 0.06) return null;
        return either(r, "cm/s", "For such short ripples only the skin counts: v² = T k/ρ. And their group is not slower than the crests.", {
          question: `Fine ripples, ${num(mm)} mm long, run over ${liquid}. Only the skin counts for them, with T = ${tension} N/m and a density of ${num(density)} kg/m³. So v² = T k/ρ for the crests. How fast does their energy travel, in cm/s?`,
          right: { value: 150 * only, why: `k = 2π/${num(mm / 1000)} = ${num(k)} per meter, and the crests go √(${tension} × ${num(k)} / ${num(density)}) = ${num(only)} m/s. The group is 1½ times as fast: ${num(150 * only)} cm/s.` },
          wrong: wrongs(
            [100 * only, "That is the speed of the crests. The energy of ripples runs ahead of them.", "crest-is-energy", [`√(${tension} × ${num(k)} / ${num(density)}) = ${num(only)} m/s = ${num(100 * only)} cm/s`]],
            [50 * only, "Half the crest speed is the rule for long waves in deep water, where gravity does the pulling. In ripples the skin does it, and there it is 1½ times.", "crest-is-energy", [`½ × ${num(100 * only)} = ${num(50 * only)}`]],
            [150 * sqrt(tension / (density * (mm / 1000))), "The 2π is missing. k is 2π divided by the wavelength.", "two-pi", [`√(${tension} / (${num(density)} × ${num(mm / 1000)})) = ${num(sqrt(tension / (density * (mm / 1000))))} m/s`, `times 1½: ${num(150 * sqrt(tension / (density * (mm / 1000))))} cm/s`]],
          ),
          solution: [`k = 2π divided by the wavelength: 6.283 / ${num(mm / 1000)} = ${num(k)} per meter.`, `Crests: v² = ${tension} × ${num(k)} / ${num(density)} = ${num(only * only)}, so v = ${num(only)} m/s = ${num(100 * only)} cm/s.`, "For these ripples ω² = T k³/ρ. One percent more k means 1½ percent more ω, so the group goes 1½ times as fast as the crests.", `1.5 × ${num(100 * only)} = ${num(150 * only)} cm/s.`],
          sense: "So ripples stand in front of a twig in a stream: their energy gets ahead of it.",
          // Without gravity, and with the speed of the place where neighbors agree.
          proof: () => 100 * groupOf((q) => sqrt((tension * q ** 3) / density), k),
        });
      }
      const late = r.pick([6, 8, 10, 12, 18, 24, 30, 36]), km = r.pick([300, 400, 450, 500, 600, 700, 800, 900, 1000, 1200]), group = (km * 1000) / (late * 3600), L = (2 * PI * (2 * group) ** 2) / g;
      if (L < 20 || L > 500) return null;
      return either(r, "m", "The time gives the speed of the group. From there go to the crests, and from the crests to the wavelength.", {
        question: `A weather ship reports a sudden storm at sea. ${late} hours later the first waves from it reach a harbor, ${num(km)} km away over deep water. How long, from crest to crest, are these waves? Use g = 9.8.`,
        right: { value: L, why: `The group went ${num(km * 1000)} m in ${num(late * 3600)} s, so ${long(group)} m/s. The crests go twice as fast, ${long(2 * group)} m/s, and λ = 2π v²/g = ${num(L)} m.` },
        wrong: wrongs(
          [L / 4, "You took the speed of arrival for the speed of the crests. In deep water the crests are twice as fast, and that comes in with its square.", "crest-is-energy", [`6.283 × ${long(group)}² / 9.8 = ${num(L / 4)}`]],
          [L / (2 * PI), "The 2π is missing. v²/g is 1/k, and the wavelength is 2π times that.", "two-pi", [`${long(2 * group)}² / 9.8 = ${num(L / (2 * PI))}`]],
          [(2 * PI * 2 * group) / g, "You left out the square of the speed.", "square-or-root", [`6.283 × ${long(2 * group)} / 9.8 = ${num((2 * PI * 2 * group) / g)}`]],
        ),
        solution: [`What arrives is the group. It went ${num(km * 1000)} / ${num(late * 3600)} = ${long(group)} m/s.`, `In deep water the crests are twice as fast: ${long(2 * group)} m/s.`, `v² = g λ/(2π), so λ = 6.283 × ${long(2 * group)}² / 9.8.`, `That is ${num(L)} m.`],
        sense: L > 200 ? "Such long waves need a very strong storm over a wide stretch of sea." : "That is a usual length for waves from a storm.",
        proof: () => solve((x) => groupOf((q) => sqrt(g * q), (2 * PI) / x) * late * 3600 - km * 1000, 1, 5000),
      });
    },
  },
  {
    id: "water-speed", name: "What sets the speed of a water wave",
    spot: "A wavelength, a depth or both are given, and the speed of a wave is asked, or the other way around. Tsunamis, swell, waves between two layers, the slowest ripple.",
    teach: [
      "Under every wave the water swings, near the surface most and less on the way down. Half a wavelength deep almost nothing is left. So a wave has a reach. Imagine that it feels its way down with an arm as long as half of its wavelength.",
      "If the arm does not touch the bottom, the wave knows nothing about the depth. Then only its own length counts: v² = g λ/(2π). A wave of 100 m runs at 12.5 m/s over 60 m of water and over 6,000.",
      "If the arm is much longer than the depth, the wave feels the bottom all along, and the length no longer counts: v² = g h. A tsunami 200 km long over 4 km of ocean is such a wave.",
      "In between both count, and tanh(k h) does the bridging. It is a number between 0 and 1. It says how far the wave has come from \"feels the bottom fully\" to \"does not feel it\". And whenever the pull is weaker, as between fresh and salty water, or stronger, as with the skin on tiny ripples, only the g in the rule has to be changed.",
    ],
    see: {
      demo: { plot: "waterdepth" },
      guess: "Compare waves of 20 m with waves of 400 m. Which are faster over 5 m of water, and by how much? And over 100 m of water?",
      saw: "Over 5 m the two run at about 5 and 7 m/s, not very different, since both feel the bottom. Over 100 m it is 5.6 and nearly 24. The short ones had stopped feeling the bottom at 10 m, the long ones would need 200 m for that.",
    },
    plan: [
      "Compare the depth h with half the wavelength.",
      "Deeper than that: v² = g λ/(2π). Much less deep, say a twentieth of the wavelength: v² = g h.",
      "In between: v² = (g/k) tanh(k h), with k = 2π/λ.",
      "Take the root. Then check: the true speed is never above either of the two simple rules.",
    ],
    say: {
      ask: "How can the ocean, 4 km deep, be shallow for a tsunami and deep for the waves of a storm?",
      points: ["A wave moves the water down to about half its wavelength", "Storm waves are a few hundred meters long, so they never reach the bottom", "A tsunami is more than a hundred kilometers long, so all the water moves, down to the bottom", "Deep and shallow only make sense in comparison with the wavelength"],
      model: "Deep or shallow is a comparison with the wave. A wave moves the water below it down to about half its length. Storm waves are perhaps 200 m long, so 100 m down it is quiet, and the bottom 4 km below does not matter. A tsunami is more than 100 km long. Its reach is far more than the 4 km, so all the water moves down to the ground, and the depth sets its speed.",
    },
    step: "When the bottom matters",
    make: (r, level): Made | null => {
      /** The two rules without any formula for the speed: the angle of the water's path at the surface, from bottom to top in small steps. */
      const speedOf = (L: number, h: number, pull = g) => { const k = (2 * PI) / L, n = 2000, d = Math.min(h, 1.5 * L) / n; let U = 1, W = 0; for (let i = 0; i < n; i++) { const u1 = U + (k * W * d) / 2, w1 = W + (k * U * d) / 2; U += k * w1 * d; W += k * u1 * d; } return sqrt(((pull / k) * W) / U); };
      if (level === 1) {
        const deepOne = r.chance(0.5), L = deepOne ? r.pick([4, 6, 8, 10, 20, 30, 40, 50, 60, 80, 100, 150, 200, 250]) : r.pick([200, 400, 500, 1000, 20000, 100000, 200000]), h = deepOne ? round(L * r.pick([0.6, 1, 2, 5, 10]), 2) : r.pick([1, 2, 2.5, 4, 5, 10, 20, 50, 200, 1000, 2500, 4000, 5000].filter((x) => x <= L / 40 && (L < 2000 || x >= 50)));
        if (!h || (deepOne && h > 5000)) return null;
        const deepV = sqrt((g * L) / (2 * PI)), flatV = sqrt(g * h), value = deepOne ? deepV : flatV, far = L >= 1000 ? `${num(L / 1000)} km` : `${num(L)} m`, what = L > 10000 ? "A tsunami" : deepOne ? "A wave on the open water" : "A long, low wave";
        return either(r, "m/s", `Compare the depth with half of the wavelength. Which of the two rules holds here?`, {
          question: `${what} is ${far} long from crest to crest. The water is ${num(h)} m deep. How fast does it run? Use g = 9.8.`,
          right: { value, why: deepOne ? `The water is deeper than half a wavelength, so only the wavelength counts: √(9.8 × ${num(L)} / 6.283) = ${num(value)} m/s.` : `The wave is very long compared with the depth, so only the depth counts: √(9.8 × ${num(h)}) = ${num(value)} m/s.` },
          wrong: wrongs(
            [deepOne ? flatV : deepV, deepOne ? "You used the rule for shallow water. This wave does not reach the bottom, so it cannot know the depth." : "You used the rule for deep water. But this wave is far longer than the water is deep. It feels the bottom all along.", "bottom-or-not", [deepOne ? `√(9.8 × ${num(h)}) = ${num(flatV)}` : `√(9.8 × ${num(L)} / 6.283) = ${num(deepV)}`]],
            [value * value, "That is v². The root is still missing.", "square-or-root", [deepOne ? `9.8 × ${num(L)} / 6.283 = ${num(value * value)}` : `9.8 × ${num(h)} = ${num(value * value)}`]],
            deepOne && [sqrt(g * L), "The 2π is missing. Under the root stands the wavelength divided by 6.28.", "two-pi", [`√(9.8 × ${num(L)}) = ${num(sqrt(g * L))}`]],
            deepOne && [sqrt(L / (2 * PI)), "You left out g, the pull that drives the wave.", "one-part-only", [`√(${num(L)} / 6.283) = ${num(sqrt(L / (2 * PI)))}`]],
            !deepOne && [sqrt(h), "You left out g, the pull that drives the wave.", "one-part-only", [`√${num(h)} = ${num(sqrt(h))}`]],
          ),
          solution: deepOne ? [`Half of the wavelength is ${num(L / 2)} m, and the water is ${num(h)} m deep. So the wave does not feel the bottom.`, `Then v² = g λ/(2π) = 9.8 × ${num(L)} / 6.283 = ${num(value * value)}.`, `The root is ${num(value)} m/s.`] : [`Half of the wavelength is ${num(L / 2)} m, and the water is only ${num(h)} m deep. So the wave feels the bottom fully.`, `Then v² = g h = 9.8 × ${num(h)} = ${num(value * value)}.`, `The root is ${num(value)} m/s.`],
          sense: deepOne ? "Make the water ten times as deep, and this speed stays the same." : L > 10000 ? `That is ${num(value * 3.6)} km/h. In the open ocean a tsunami keeps up with a jet, and near the shore it slows down.` : "Every long wave runs equally fast here, whatever its length.",
          proof: () => speedOf(L, h),
        });
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const L = r.pick([20, 30, 40, 50, 60, 80, 100, 120, 150, 200, 300]), h = round(L * r.pick([0.08, 0.1, 0.12, 0.15, 0.2, 0.25]), 2), k = (2 * PI) / L, x = k * h, th = round(Math.tanh(x), 3), v = sqrt((g / k) * th);
          return either(r, "m/s", "v² = (g/k) tanh(k h), and 1/k is the wavelength divided by 2π.", {
            question: `A wave ${L} m long runs over water ${num(h)} m deep. Here k h is ${num(x)}, and tanh(${num(x)}) is ${num(th)}. How fast does the wave run? Use g = 9.8.`,
            right: { value: v, why: `g/k = 9.8 × ${L} / 6.283 = ${long(g / k)}, times ${num(th)} is ${num(v * v)}, and the root is ${num(v)} m/s.` },
            wrong: wrongs(
              [sqrt(g / k), "You left out the tanh. That is the speed over deep water, but this wave feels the bottom.", "bottom-or-not", [`√${long(g / k)} = ${num(sqrt(g / k))}`]],
              [sqrt(g * h), "That is the rule for very long waves. For that this wave is too short compared with the depth.", "bottom-or-not", [`√(9.8 × ${num(h)}) = ${num(sqrt(g * h))}`]],
              [sqrt(g * L * th), "You put the wavelength in the place of 1/k. It has to be divided by 2π.", "two-pi", [`√(9.8 × ${L} × ${num(th)}) = ${num(sqrt(g * L * th))}`]],
              [sqrt(g / k) * th, "You took the root first and multiplied by the tanh after that. The tanh belongs under the root.", "square-or-root", [`√${long(g / k)} × ${num(th)} = ${num(sqrt(g / k) * th)}`]],
              [v * v, "That is v². The root is still missing.", "square-or-root", [`${long(g / k)} × ${num(th)} = ${num(v * v)}`]],
            ),
            solution: [`1/k is the wavelength divided by 2π: ${L} / 6.283 = ${long(1 / k)} m.`, `g/k = 9.8 × ${long(1 / k)} = ${long(g / k)}. That would be v² in deep water.`, `The bottom makes it smaller: ${long(g / k)} × ${num(th)} = ${num(v * v)}.`, `The root is ${num(v)} m/s.`],
            sense: `Deep water would give ${num(sqrt(g / k))} m/s and the rule for shallow water ${num(sqrt(g * h))}. The true speed is below both, as always.`,
            proof: () => speedOf(L, h),
          });
        }
        if (kind === 1) {
          const h = r.pick([2000, 3000, 3500, 4000, 4500, 5000]), km = r.pick([500, 800, 1000, 1500, 2000, 3000, 4000, 6000, 8000]), v = sqrt(g * h), value = km / 3.6 / v;
          return either(r, "hours", "A tsunami is far longer than the ocean is deep. Which rule holds?", {
            question: `A quake under the sea starts a tsunami more than 100 km long. The ocean is ${num(h)} m deep on average. After how many hours does it reach an island ${num(km)} km away? Use g = 9.8.`,
            right: { value, why: `For so long a wave the ocean is shallow: √(9.8 × ${num(h)}) = ${long(v)} m/s. ${num(km * 1000)} m take ${three((km * 1000) / v)} s, or ${hours(value)}.` },
            wrong: wrongs(
              [2 * value, "You used half the speed for the group. That is right in deep water. In shallow water all long waves have one speed, and the group goes along with its crests.", "bottom-or-not", [`${num(km * 1000)} / ${long(v / 2)} = ${three((2 * km * 1000) / v)} s`, `${hours(2 * value)}`]],
              [km / v, "The kilometers went in without being turned into meters.", "units-lost", [`${num(km)} / ${long(v)} = ${num(km / v)}`]],
              [km / 3.6 / sqrt((g * 100000) / (2 * PI)), "You used the rule for deep water with the wavelength. But a wave of 100 km feels the bottom of every ocean.", "bottom-or-not", [`√(9.8 × 100,000 / 6.283) = ${num(sqrt((g * 100000) / (2 * PI)))} m/s`, `${hours(km / 3.6 / sqrt((g * 100000) / (2 * PI)))}`]],
            ),
            solution: ["Half of the wavelength is more than 50 km, far more than the ocean is deep. So v = √(g h).", `v = √(9.8 × ${num(h)}) = ${long(v)} m/s, or ${num(v * 3.6)} km/h.`, `${num(km * 1000)} / ${long(v)} is about ${three((km * 1000) / v)} s, and that is ${hours(value)}.`],
            sense: "Often there is time enough to warn a far coast. Near the quake there are only minutes.",
            proof: () => (km * 1000) / speedOf(1e7, h) / 3600,
          });
        }
        const L = r.pick([20, 30, 40, 50, 60, 80, 100, 120, 150, 200]), share = r.pick([[8, "an eighth"], [6, "a sixth"], [5, "a fifth"], [4, "a quarter"], [3, "a third"], [2, "half"]] as const), y = L / share[0], a = r.pick([0.5, 1, 1.5, 2, 3]), value = 100 * a * Math.exp((-2 * PI * y) / L), what = r.pick(["A submarine", "A diver", "A big fish", "A measuring buoy"]);
        if (a > L / 25) return null;
        return either(r, "cm", "Going down, the circles shrink as e^(−k y). First work out k y.", {
          question: `Waves ${L} m long run over deep water. At the surface the water goes around in circles with a radius of ${num(a)} m. ${what} floats ${num(y)} m below, ${share[1]} of a wavelength. How large is the radius of the circles there, in cm?`,
          right: { value, why: `k y = 6.283 × ${num(y)} / ${L} = ${num((2 * PI * y) / L)}, and e to the power −${num((2 * PI * y) / L)} is ${num(value / (100 * a))}. So ${num(value)} cm are left of the ${num(a * 100)} cm.` },
          wrong: wrongs(
            [100 * a * (1 - y / (L / 2)), "You let the circles shrink evenly, down to nothing at half a wavelength. They shrink by the same factor with each step down, quickly at first.", "square-or-root", [`${num(100 * a)} × (1 − ${long(y)} / ${num(L / 2)}) = ${num(100 * a * (1 - y / (L / 2)))}`]],
            [100 * a * Math.exp(-y / L), "The 2π is missing. k is 2π divided by the wavelength.", "two-pi", [`${num(y)} / ${L} = ${num(y / L)}`, `${num(100 * a)} × ${num(Math.exp(-y / L))} = ${num(100 * a * Math.exp(-y / L))}`]],
            share[0] !== 2 && [100 * a * Math.exp(-PI), "You took the 4 percent. That much is left half a wavelength down, and this place is not so deep.", "stopped-early", [`${num(100 * a)} × 0.0432 = ${num(100 * a * Math.exp(-PI))}`]],
            [100 * a, "That is the circle at the surface. Water farther down moves less.", "stopped-early", [`${num(100 * a)} cm, as at the surface`]],
          ).filter((w) => (w.value as number) > 0.01),
          solution: ["In deep water the circles shrink with the depth y as e^(−k y).", `k = 2π/λ = 6.283 / ${L} = ${num((2 * PI) / L)} per meter, so k y = ${num((2 * PI * y) / L)}.`, `e to the power −${num((2 * PI * y) / L)} is ${num(value / (100 * a))}.`, `${num(100 * a)} × ${num(value / (100 * a))} = ${num(value)} cm.`],
          sense: "Half a wavelength down only 4 percent is left. A little deeper it is calm in the worst storm.",
          proof: () => { let left = 100 * a; const steps = 20000; for (let i = 0; i < steps; i++) left -= (left * ((2 * PI) / L) * y) / steps; return left; },
        });
      }
      const kind = r.int(0, 3);
      if (kind === 0) {
        const T = r.pick([5, 6, 7, 8, 9, 10, 12]), x = r.pick([0.4, 0.5, 0.6, 0.7, 0.8, 1, 1.2]), kDeep = (2 * PI / T) ** 2 / g, L = round((2 * PI * Math.tanh(x)) / kDeep, 2), v = L / T, k = (2 * PI) / L, th = (v * v * k) / g;
        if (th >= 0.9 || th < 0.3) return null;
        const kh = Math.atanh(th), h = kh / k;
        return either(r, "m", "The picture and the watch give the speed. Then v² = (g/k) tanh(k h) gives tanh(k h), and from that k h.", {
          question: `From an airplane somebody photographs waves off an unknown coast. The crests are ${num(L)} m apart. A watch shows that one crest passes a rock every ${T} seconds. How deep is the water there? Use g = 9.8. (If tanh(x) = ${num(round(th, 4), 4)}, then x = ${num(round(kh, 4), 4)}.)`,
          right: { value: h, why: `The waves run at ${num(L)} / ${T} = ${num(v)} m/s. So tanh(k h) = v² k/g = ${num(th)}, k h = ${long(kh)}, and h = ${long(kh)} × ${num(L)} / 6.283 = ${num(h)} m.` },
          wrong: wrongs(
            [(v * v) / g, "You used v² = g h, the rule for very long waves. These are too short for it, and the depth comes out too small.", "bottom-or-not", [`${num(v)}² / 9.8 = ${num((v * v) / g)}`]],
            [kh * L, "The 2π is missing. h is k h divided by k, and 1/k is the wavelength divided by 6.28.", "two-pi", [`${long(kh)} × ${num(L)} = ${num(kh * L)}`]],
            [L / 2, "Half a wavelength is only the border where waves begin to feel the bottom. The watch shows that these feel it strongly: over deep water they would run faster.", "one-part-only", [`${num(L)} / 2 = ${num(L / 2)}`]],
          ),
          solution: [`Speed: one wavelength in ${T} s, so ${num(L)} / ${T} = ${num(v)} m/s.`, `1/k = ${num(L)} / 6.283 = ${long(1 / k)} m. In v² = (g/k) tanh(k h) put in what you know: ${num(v * v)} = ${num(g / k)} × tanh(k h).`, `So tanh(k h) = ${long(th)}, and the hint gives k h = ${long(kh)}.`, `h = ${long(kh)} × ${long(1 / k)} = ${num(h)} m.`],
          sense: "In the Second World War the depth in front of enemy beaches was measured in this way, from photographs.",
          proof: () => solve((q) => speedOf(L, q) - v, 0.05, L),
        });
      }
      if (kind === 1) {
        const [upper, share, depth] = r.pick([["Fresh water from melting ice lies", 2, [1, 1.5, 2, 3, 4]], ["The water of a river spreads in a thin layer", 2.5, [1, 2, 3, 5]], ["Warm water lies in a thin layer", 0.2, [10, 15, 20, 30]]] as const), h = r.pick(depth), pull = (g * share) / 100, v = sqrt(pull * h);
        return either(r, "m/s", "What pulls a lifted piece of the lower water back down? Nearly all of its weight is carried by the water around it.", {
          question: `${upper} ${num(h)} m deep on ${share === 0.2 ? "the colder water of a deep lake or sea" : "the salty sea"}. The water below is ${num(share)} percent heavier. Long waves can run along the surface between the two. How fast are they, roughly? Use g = 9.8.`,
          right: { value: v, why: `Only ${num(share)} percent of gravity is left to pull such a wave down: ${num(pull)} m/s². So v = √(${num(pull)} × ${num(h)}) = ${num(v)} m/s.` },
          wrong: wrongs(
            [sqrt(g * h), "That is a wave on the surface, between water and air. Down there the water above carries nearly all the weight.", "one-part-only", [`√(9.8 × ${num(h)}) = ${num(sqrt(g * h))}`]],
            [(sqrt(g * h) * share) / 100, `You took ${num(share)} percent of the speed. It is the pull that is so much weaker, and the speed goes as its root.`, "square-or-root", [`${num(sqrt(g * h))} × ${num(share / 100)} = ${num((sqrt(g * h) * share) / 100)}`]],
            [pull * h, "That is v². The root is still missing.", "square-or-root", [`${num(pull)} × ${num(h)} = ${num(pull * h)}`]],
          ),
          solution: ["Lift a liter of the lower water into the upper one. Its weight is almost carried by the water around it.", `What is left is ${num(share)} percent of its weight. It is as if g were only ${num(share / 100)} × 9.8 = ${num(pull)} m/s².`, `The layer is thin compared with a long wave, so v = √(g h) with this weak pull: √(${num(pull)} × ${num(h)}) = ${num(v)} m/s.`],
          sense: v < 1.4 ? "Slower than a walk. A slow ship can spend its whole power on such waves, and from the deck you see nothing." : "Still far slower than a wave on the surface would be.",
          // The energy account of the sled, with the weak pull: for a crest a, the water slows by v a/h, and v × v a/h = pull × a.
          proof: () => { const a = h / 1e6; return solve((q) => (q * q - (q * (1 - a / h)) ** 2) / 2 - pull * a, 0.001, 50); },
        });
      }
      if (kind === 2) {
        const [liquid, T, density] = r.pick([["water", 0.073, 1000], ["alcohol", 0.022, 790], ["mercury", 0.486, 13600], ["soapy water", 0.03, 1000], ["olive oil", 0.032, 920], ["glycerin", 0.063, 1260], ["sea water", 0.074, 1025], ["warm water", 0.066, 988]] as const), k = sqrt((g * density) / T), ask = r.pick(["speed", "length"] as const), slow = sqrt((2 * g) / k), L = (2 * PI) / k;
        const planet = r.pick([["", 9.8], ["", 9.8], [" in a tank on the Moon, where g is 1.62 m/s²", 1.62], [" in a tank on Mars, where g is 3.71 m/s²", 3.71]] as const), G = planet[1], kk = sqrt((G * density) / T), vv = sqrt((2 * G) / kk), LL = (2 * PI) / kk;
        if (G === 9.8 && (Math.abs(slow - vv) > 1e-9 || Math.abs(L - LL) > 1e-9)) return null;
        return either(r, ask === "speed" ? "cm/s" : "cm", "The slowest wave is the one for which gravity and the skin do equally much: g/k = T k/ρ.", {
          question: `In deep ${liquid}${planet[0]}, waves follow v² = g/k + T k/ρ, with T = ${T} N/m and ρ = ${num(density)} kg/m³. ${ask === "speed" ? "How fast is the slowest wave, in cm/s?" : "How long is the slowest wave, from crest to crest, in cm?"}${G === 9.8 ? " Use g = 9.8." : ""}`,
          right: { value: ask === "speed" ? 100 * vv : 100 * LL, why: ask === "speed" ? `The two parts are equal at k = √(g ρ/T) = ${num(kk)} per meter. Each is ${num(G)}/${num(kk)} = ${num(G / kk)}, so v² = ${num((2 * G) / kk)} and v = ${num(100 * vv)} cm/s.` : `The two parts are equal at k = √(g ρ/T) = √(${num(G)} × ${num(density)} / ${T}) = ${num(kk)} per meter. The wavelength is 6.283 / ${num(kk)} = ${num(LL)} m, or ${num(100 * LL)} cm.` },
          wrong: ask === "speed" ? wrongs(
            [100 * sqrt(G / kk), "You counted only gravity. For this wave the skin adds just as much.", "one-part-only", [`√(${num(G)} / ${num(kk)}) = ${num(sqrt(G / kk))} m/s`, `${num(100 * sqrt(G / kk))} cm/s`]],
            [(200 * G) / kk, "That is v², in units that no longer fit. The root is missing.", "square-or-root", [`2 × ${num(G)} / ${num(kk)} = ${num((2 * G) / kk)}`, `times 100: ${num((200 * G) / kk)}`]],
            [100 * 2 * sqrt(G / kk), "You added the two speeds. It is the two parts of v² that add up.", "square-or-root", [`2 × √(${num(G)} / ${num(kk)}) = ${num(2 * sqrt(G / kk))} m/s`, `${num(200 * sqrt(G / kk))} cm/s`]],
          ) : wrongs(
            [100 / kk, "That is 1/k. The wavelength is 2π times as long.", "two-pi", [`1 / ${num(kk)} = ${num(1 / kk)} m`, `${num(100 / kk)} cm`]],
            [(200 * PI * T) / (G * density), "The root is missing: k² is g ρ/T, not k.", "square-or-root", [`6.283 × ${T} / (${num(G)} × ${num(density)}) = ${num((2 * PI * T) / (G * density))} m`, `${num((200 * PI * T) / (G * density))} cm`]],
            [100 * sqrt(T / density), "You left gravity out. Without it there would be no slowest wave: the longer, the slower, without end.", "one-part-only", [`√(${T} / ${num(density)}) = ${num(sqrt(T / density))} m`, `${num(100 * sqrt(T / density))} cm`]],
          ),
          solution: ["Multiply the two parts, g/k and T k/ρ. The k drops out, so their product is always the same.", "Two numbers with a fixed product have the smallest sum when they are equal. So g/k = T k/ρ.", `That gives k² = g ρ/T = ${num(G)} × ${num(density)} / ${T} = ${num(kk * kk)}, and k = ${num(kk)} per meter.`, ask === "speed" ? `Each part is then ${num(G)} / ${num(kk)} = ${num(G / kk)}. Together v² = ${num((2 * G) / kk)}, and v = ${num(vv)} m/s, or ${num(100 * vv)} cm/s.` : `The wavelength is 2π/k = 6.283 / ${num(kk)} = ${num(LL)} m, or ${num(100 * LL)} cm.`],
          sense: G < 9 ? "Where gravity is weak the skin rules up to longer waves, and the slowest wave is longer and slower than here." : "For clean water the lesson gives 1.7 cm and 23 cm a second.",
          // Try all wavelengths and keep the slowest.
          proof: () => { let best = Infinity, at = 0; for (let q = kk / 4; q < 4 * kk; q *= 1.0005) { const s = G / q + (T * q) / density; if (s < best) { best = s; at = q; } } return ask === "speed" ? 100 * sqrt(best) : (200 * PI) / at; },
        });
      }
      const from = r.pick([1000, 2000, 2500, 3000, 4000, 5000]), to = r.pick([4, 5, 8, 10, 15, 20, 25]), high = r.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.8]), grow = (from / to) ** 0.25, value = high * grow;
      if (value > 0.6 * to) return null;
      return either(r, "m", "The same energy passes each place in each second. The energy over one square meter goes with the square of the height, and it moves at √(g h).", {
        question: `In the open ocean, ${num(from)} m deep, a tsunami is ${num(high)} m high. It runs straight toward a coast without losing energy. How high is it where the water is ${to} m deep? The energy over each square meter goes with the square of the height, and it travels at √(g h).`,
        right: { value, why: `height² × √depth stays the same. The depth is ${num(from / to)} times smaller, so the height grows by the fourth root of that, ${long(grow)}: ${num(value)} m.` },
        wrong: wrongs(
          [high * sqrt(from / to), "You used the square root of the depths. But the height comes in with its square, so there is one more root to take.", "square-or-root", [`√(${num(from)}/${to}) = ${long(sqrt(from / to))}`, `${num(high)} × ${long(sqrt(from / to))} = ${num(high * sqrt(from / to))}`]],
          [(high * from) / to, "You let the height grow as the depth shrinks. The water would have to pile up without moving on.", "square-or-root", [`${num(high)} × ${num(from)} / ${to} = ${num((high * from) / to)}`]],
          [high, "The wave slows down, so its energy is squeezed together, and it has to grow.", "one-speed", [`${num(high)} m, as before`]],
        ),
        solution: ["The same energy has to pass every place in each second. That is energy over a square meter times the speed.", "So height² × √(g h) is the same everywhere. The g drops out.", `The speed falls by √(${num(from)}/${to}) = ${long(sqrt(from / to))} times, so height² grows ${long(sqrt(from / to))} times.`, `The height grows by the root of that, ${long(grow)} times: ${num(high)} × ${long(grow)} = ${num(value)} m.`],
        sense: "It also gets shorter by as much as it slows down. So a hardly visible swelling of the sea becomes a wall of water.",
        // March toward the coast in small steps and keep the flow of energy the same in each.
        proof: () => { let a = high, h = from; const step = (from / to) ** (1 / 5000); for (let i = 0; i < 5000; i++) { const flow = a * a * sqrt(g * h); h /= step; a = sqrt(flow / sqrt(g * h)); } return a; },
      });
    },
  },
];

export const coach: LessonCoach = {
  lesson: "shock-waves", mistakes, ideas,
  questions: {
    // In a photograph, the shock lines from a bullet make an angle of 20° with its path.
    "10sncy1": {
      idea: "cone", level: 1,
      typed: [
        { value: 116.3, why: "You multiplied. That is slower than sound, and then there would be no shock lines at all.", mistake: "upside-down", work: ["340 × 0.342 = 116"] },
        { value: 17, why: "You divided by the degrees. The rule wants the sine of the angle, 0.342.", mistake: "wrong-angle", work: ["340 / 20 = 17"] },
        { value: 2.924, why: "That is how many times faster than sound the bullet is, its Mach number. The question asks for m/s.", mistake: "stopped-early", work: ["1 / 0.342 = 2.92"] },
        { value: 1530, why: "You took 20° as a share of 90°. A sine does not grow evenly with the angle.", mistake: "wrong-angle", work: ["20 / 90 = 0.222", "340 / 0.222 = 1,530"] },
      ],
      solution: ["In one second the bullet goes v meters, and the sound it made at the start spreads 340 m.", "The way of the bullet is the long side of a right triangle, and the 340 m are the side across from the angle. So sin θ = 340 / v.", "Turn it around: v = 340 / sin θ = 340 / 0.342 = 994 m/s."],
      sense: "Nearly three times the speed of sound. That is right for a rifle bullet, and it must be more than 340, or there would be no cone.",
    },
    // When does a supersonic plane make its boom?
    qnc9uk: {
      idea: "cone", level: 1, options: [{ mistake: "boom-at-barrier" }, null, { mistake: "boom-at-barrier" }],
      solution: ["As long as the plane is faster than sound, its noise piles up on a cone that it drags behind itself.", "The cone sweeps over the land like the wave of a boat along a shore.", "Each person hears one bang, when the cone passes. People farther along the path hear it later."],
      sense: "If the boom belonged to one moment, only one town would ever hear it. In truth a long strip of land under the path hears it.",
    },
    // A stronger push: the piston moves at 400 m/s and the front at 660 m/s.
    y4j5h9: {
      idea: "piston-front", level: 1,
      typed: [
        { value: 1.65, why: "You divided by the 400 m behind the air. The air is in the room between the piston and the front.", mistake: "sides-mixed", work: ["660 / 400 = 1.65"] },
        { value: 0.394, why: "The fraction is upside down. Squeezed air must come out denser, not thinner.", mistake: "upside-down", work: ["260 / 660 = 0.394"] },
        { value: 1.538, why: "400 m is the way of the piston. The air that was swept up came from all of the 660 m.", mistake: "sides-mixed", work: ["400 / 260 = 1.54"] },
        { value: 1.941, why: "That is how many times faster than sound the front runs. It is not the density.", mistake: "stopped-early", work: ["660 / 340 = 1.94"] },
      ],
      solution: ["Follow one second. The front runs over 660 m of still air and sweeps all of it up.", "In the same second the piston comes 400 m after it.", "So this air is now packed into 660 − 400 = 260 m.", "It is 660 / 260 = 2.54 times as dense."],
      sense: "More than the 2 times of the weaker push, and less than 6, the most that any shock can do in this gas.",
    },
    // A bore runs up a river that is 1 m deep. Behind the bore the water is 3 m deep.
    "1ap2bhw": {
      idea: "water-step", level: 2,
      typed: [
        { value: 58.8, why: "That is V². The root is still missing.", mistake: "square-or-root", work: ["9.8 × 3 × 4 / 2 = 58.8"] },
        { value: 5.11, why: "That is the speed of the water behind the bore. The bore itself is faster.", mistake: "sides-mixed", work: ["7.67 × (1 − 1/3) = 5.11"] },
        { value: 2.56, why: "The two depths changed places. The 3 m behind belong above the line, and the 1 m ahead below it.", mistake: "sides-mixed", work: ["9.8 × 1 × 4 / 6 = 6.53", "√6.53 = 2.56"] },
        { value: 3.13, why: "That is how fast a small wave runs in the still water ahead. A high step is faster.", mistake: "one-speed", work: ["√(9.8 × 1) = 3.13"] },
      ],
      solution: ["Ahead of the bore h = 1 m, behind it H = 3 m.", "Matter and momentum together give V² = g H (H + h)/(2h).", "V² = 9.8 × 3 × (3 + 1) / (2 × 1) = 58.8.", "V = √58.8 = 7.67 m/s."],
      sense: "It is faster than a small wave in the still water ahead, 3.1 m/s. So nothing can run ahead and announce it, and that is what makes it a shock.",
    },
    // Why does a strong sound wave get steeper as it travels?
    "5picnn": {
      idea: "steepening", level: 1, options: [{ mistake: "outside-cause" }, { mistake: "outside-cause" }, null],
      solution: ["Compare the crest, where the air is squeezed, with the hollow ahead of it.", "In the crest the air is warmer, and it moves forward itself. Both make this part of the wave faster.", "So the crest gains on the hollow, and the front between them gets steeper and steeper."],
      sense: "Nothing outside the wave is needed. It would steepen in perfectly still air and without any loss.",
    },
    // P waves go at 6 km/s and S waves at 3.5 km/s.
    "35sxq4": {
      idea: "quake-delay", level: 2,
      typed: [
        { value: 70, why: "You let the S wave travel for 20 seconds. But it was on its way much longer: the 20 seconds began only when the P wave arrived.", mistake: "gap-is-not-travel", work: ["20 × 3.5 = 70"] },
        { value: 120, why: "You let the P wave travel for 20 seconds. The clock did not start at the quake. It started when this wave arrived.", mistake: "gap-is-not-travel", work: ["20 × 6 = 120"] },
        { value: 50, why: "You multiplied the gap by the difference of the speeds. That says how far apart two waves are after 20 seconds, not how far away the quake was.", mistake: "gap-is-not-travel", work: ["20 × (6 − 3.5) = 50"] },
        { value: 2.38, why: "You multiplied by the gap of one kilometer. Ask how often it fits into the 20 seconds, and divide.", mistake: "upside-down", work: ["20 × 0.119 = 2.38"] },
      ],
      solution: ["For one kilometer the P wave needs 1/6 = 0.167 s and the S wave 1/3.5 = 0.286 s.", "So with every kilometer the S wave falls 0.119 s farther behind.", "How many kilometers make 20 seconds? 20 / 0.119 = 168 km."],
      sense: "Put it back in: 168 / 3.5 = 48 s and 168 / 6 = 28 s. The difference is 20 s, as measured.",
    },
    // No shear wave can cross the middle of the Earth. What does that show?
    tkzejg: {
      idea: "shear-needs-shape", level: 1, options: [null, { mistake: "gone-means-empty" }, { mistake: "gone-means-empty" }],
      solution: ["A shear wave bends the stuff sideways, and the stuff has to spring back into shape.", "Solids do that. A liquid does not, for it takes any shape without resisting.", "Squeeze waves do cross the middle, so there is something in there. It is there, and it does not spring back: it is liquid."],
      sense: "Shear waves that miss the core are recorded even farther away. So neither the distance nor a hollow can be the reason.",
    },
    // A thin twig stands in a stream that flows at 30 cm a second.
    "1gez5du": {
      idea: "lump-and-crest", level: 3, options: [{ mistake: "bottom-or-not" }, null, { mistake: "crest-is-energy" }],
      solution: ["Both kinds of wave stand still beside the twig. So the crests of both move upstream at just 30 cm/s, as fast as the water carries them down.", "But the energy does not go with the crests. In ripples, where the skin pulls, the group is faster than the crests. In longer waves, where gravity pulls, it is slower.", "So the energy of the ripples gets ahead of the twig against the stream, and that of the longer waves is carried down behind it."],
      sense: "In the graph at 30 cm a second there are two waves with this speed, one of about 5 cm and one of about 0.6 cm. The short one stands in front, the long one behind.",
    },
    // A storm far out at sea makes long waves whose crests move at 20 m/s in deep water.
    c2dndy: {
      idea: "lump-and-crest", level: 1,
      typed: [
        { value: 13.89, why: "You followed the crests. What arrives is the group, and in deep water it is only half as fast.", mistake: "crest-is-energy", work: ["1,000,000 / 20 = 50,000 s", "50,000 / 3,600 = 13.9 hours"] },
        { value: 100, why: "You divided kilometers by meters per second. The result is in thousands of seconds, not in hours.", mistake: "units-lost", work: ["1,000 / 10 = 100"] },
        { value: 100000, why: "That is the time in seconds. The question asks for hours.", mistake: "stopped-early", work: ["1,000,000 / 10 = 100,000"] },
        { value: 55.6, why: "You halved the speed twice. The 20 m/s are the crests, and the group has half of that, 10 m/s.", mistake: "crest-is-energy", work: ["1,000,000 / 5 = 200,000 s", "200,000 / 3,600 = 55.6 hours"] },
      ],
      solution: ["What arrives is the group of waves with its energy. In deep water it goes at half the speed of the crests: 10 m/s.", "1,000 km are 1,000,000 m.", "1,000,000 / 10 = 100,000 s, and divided by 3,600 that is 27.8 hours."],
      sense: "More than a day. Surfers look at a storm on the weather map and know when to go to the beach.",
    },
    // A wave 100 m long runs over water 25 m deep.
    "11sjfn0": {
      idea: "water-speed", level: 2,
      typed: [
        { value: 12.49, why: "You left out the tanh. That is the speed over deep water, but this wave feels the bottom a little.", mistake: "bottom-or-not", work: ["9.8 × 15.9 = 156", "√156 = 12.5"] },
        { value: 15.65, why: "That is the rule for very long waves. This one is too short for it compared with the depth.", mistake: "bottom-or-not", work: ["√(9.8 × 25) = 15.7"] },
        { value: 29.98, why: "You put the wavelength in the place of 1/k. It has to be divided by 2π.", mistake: "two-pi", work: ["9.8 × 100 × 0.917 = 899", "√899 = 30.0"] },
        { value: 143, why: "That is v². The root is still missing.", mistake: "square-or-root", work: ["15.9 × 9.8 × 0.917 = 143"] },
      ],
      solution: ["1/k is the wavelength divided by 2π: 100 / 6.283 = 15.9 m.", "In deep water v² would be 9.8 × 15.9 = 156.", "The bottom makes it smaller by the factor tanh(k h) = 0.917: 156 × 0.917 = 143.", "The root is 12.0 m/s."],
      sense: "It is a bit less than the 12.5 m/s of deep water. The water is a quarter of a wavelength deep, so the wave just begins to feel the ground.",
    },
    // In shallow water, wave speed is √(g × depth). How fast is a tsunami?
    "10q90d8": {
      idea: "water-speed", level: 1,
      typed: [
        { value: 40000, why: "That is v². The root is still missing.", mistake: "square-or-root", work: ["10 × 4,000 = 40,000"] },
        { value: 63.25, why: "You left out g, the pull that drives the wave.", mistake: "one-part-only", work: ["√4,000 = 63.2"] },
        { value: 12649, why: "You took the root of g alone. The depth belongs under the root as well.", mistake: "square-or-root", work: ["√10 × 4,000 = 12,649"] },
        { value: 6.325, why: "The depth went in as 4 kilometers. With g in meters it has to be 4,000 m.", mistake: "units-lost", work: ["√(10 × 4) = 6.32"] },
      ],
      solution: ["A tsunami is more than 100 km long, so for it even 4 km of water are shallow.", "v² = g h = 10 × 4,000 = 40,000.", "v = √40,000 = 200 m/s."],
      sense: "That is 720 km/h. It crosses an ocean in less than a day.",
    },
    // Why does a wave steepen and break near the shore?
    "1gsd6cn": {
      idea: "steepening", level: 1, options: [null, { mistake: "outside-cause" }, { mistake: "outside-cause" }],
      solution: ["In shallow water the speed is √(g h). The front of the wave comes into shallow water first and slows down.", "The back is still over deeper water, faster, and closes up. The same energy is in a shorter wave, so the wave gets higher.", "In the end the crest itself is in noticeably deeper water than the hollow ahead of it. It outruns the hollow and topples over."],
      sense: "It happens on calm days and in fresh water too, in any lake with a flat shore.",
    },
  },
};
