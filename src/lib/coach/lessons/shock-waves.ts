/** Shock waves and water waves: what the coach knows about the lesson. See README.md in the folder above. */
import { usable } from "../build";
import type { Random } from "../random";
import { fromCases, slope, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake, Value } from "../types";
import { capital, G_EARTH as g, num, PEOPLE, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "boom-at-barrier", habit: "everyday", name: "Took the boom for a single moment",
    thinking: "A bang is over in an instant, so it seems to belong to one instant of the flight: breaking the sound barrier, slowing down, or passing right overhead. A lot of people tell it that way.",
    why: [
      "Watch a fast motorboat from the shore. By the time its wave slaps against your feet, the boat is long gone. A friend farther along the shore gets the same slap a little later. The boat didn't do anything special at either moment, because it's been dragging that wave along the whole time.",
      "A supersonic plane drags a cone of sound in the same way. The plane makes it all along its path, but each person hears just one bang, when the cone sweeps by.",
    ],
    fix: "Think of the cone as something that flies along behind the plane. Ask when it reaches you, not when the plane made it.",
    always: "The boom travels with the plane, and you hear it when the cone reaches you.",
  },
  {
    id: "wrong-angle", habit: "names", name: "Used the wrong angle",
    thinking: "A cone has several angles you could mean: from the path to one side, from one side to the other, or from one side to a line straight across the path. Each has a sine and a tangent too, and those aren't degrees. It's easy for one of these to end up in another one's place.",
    why: [
      "Test it with the slowest case. At exactly the speed of sound the cone has opened into a flat wall, so the angle between the path and the front is 90°. Its sine is 1, which is just what c/v gives. No other angle at the tip fits.",
      "And a sine doesn't grow in step with the degrees. The sine of 30° is one half, but 30 out of 90 is only one third.",
    ],
    fix: "Draw the path as an arrow and add one side of the cone. The angle θ is between those two, and it's the sine of θ that goes into the rule.",
    always: "Measure from the path to one side of the cone, then take the sine.",
  },
  {
    id: "upside-down", habit: "sums", name: "Went the opposite way",
    thinking: "You had the right pieces and knew they belonged together. Then one of them got turned around, so you multiplied where you should divide, or added where you should subtract, or made something faster that should be slower.",
    why: [
      "You can catch this without calculating. A faster bullet has a narrower cone, so a smaller sine has to give a larger speed. If your version gives a smaller speed, something is upside down.",
      "The same check works for an earthquake. If the second wave comes later, the earthquake has to be farther away. And squeezed air has to come out denser, never thinner.",
    ],
    fix: "Before you calculate, say which way the answer should go when one of the numbers gets bigger. Then check that your formula does that.",
    always: "Say \"more\" or \"less\" first, then calculate.",
  },
  {
    id: "sides-mixed", habit: "viewpoint", name: "Mixed up the two sides of the front",
    thinking: "There's a lot to keep apart here. The front runs at V, and the material behind it follows at u. Ahead everything is still, and thin or shallow. Behind, it's squeezed or deep. With that many numbers, one easily ends up in another one's place.",
    why: [
      "Think of cars pulling up at a red light. Every car that arrives joins the line, so the end of the line moves backward along the street, even though no car does. The end of the line is the front, and the cars are the air or the water.",
      "In the lesson the front covers 540 m in a second, but the air behind it moves only 270 m. If the two were equal, there would be no room at all for the air the front has swept up.",
    ],
    fix: "Draw the front as a line. On one side write what's ahead and still, and on the other side what follows behind. Then fill in the formula from your sketch.",
    always: "Ahead it's still, behind it's moving and packed, and the front is faster than what follows it.",
  },
  {
    id: "outside-cause", habit: "cause", name: "Looked for a cause outside the wave",
    thinking: "When something as sudden as a bang or a breaking wave happens, it feels like something must have caused it from outside, like an obstacle, a wind or a loss of energy. Most sudden things in daily life do have a cause like that.",
    why: [
      "Let ten people walk in a line, with the slowest in front and the fastest at the back. After a while they're all bunched up. Nobody blocked the way and nobody pushed. They just had different speeds from the start.",
      "A wave is like that. Its high parts travel faster than its low parts, so it changes its own shape as it goes. It would do that with no wind, no losses and nothing in its way.",
    ],
    fix: "Compare the speed of the high parts with the speed of the low parts. If they're different, the shape has to change.",
    always: "Ask first which part of the wave is faster.",
  },
  {
    id: "one-speed", habit: "limits", name: "Let everything go at one speed",
    thinking: "We all learn that sound goes at 340 m/s. So it seems that the material alone sets the speed, for every wave in it and for every part of a wave. For quiet sounds in air that's even true.",
    why: [
      "That number was measured with sounds that hardly squeeze or move the air. In a strong wave the crest is warmer, and its air is already moving forward, so it's like walking on a moving walkway.",
      "People have measured this around explosions. Close in, the front moves much faster than 340 m/s. Farther out it has gotten weak, and from there on it travels like any other sound.",
    ],
    fix: "Ask what the speed depends on here. It could be the temperature, the depth, the kind of stiffness or how strong the wave is. If that changes from place to place, so does the speed.",
    always: "Ask what sets the speed here, and whether it's the same everywhere in the wave.",
  },
  {
    id: "one-part-only", habit: "part", name: "Left something out of the count",
    thinking: "There were several things to keep track of, and one of them stood out so much that you worked with that one alone. The others are easy to miss: a pressure that was already there, the kinetic energy, a second speed, the pull of gravity, or a second fact that also has to fit.",
    why: [
      "In the lesson the piston does 114,000 joules of work on every kilogram. If all of that became heat, the air would get 159 degrees hotter, but it only gets 109. The rest went into motion, and a thermometer can't show you that.",
      "It's like money. If you know what came in but only one of the things it was spent on, you can't say what's left.",
    ],
    fix: "Before you calculate, write down everything that comes in and everything that goes out. At the end, check that you've used each item.",
    always: "List everything first: what was there, what came in, what went out.",
  },
  {
    id: "square-or-root", habit: "scaling", name: "Lost a square, a root or a power",
    thinking: "These rules have squares, roots and other powers in them. It's easy to drop one, to put in one too many, or to treat two things as if they grew in step.",
    why: [
      "Try it on deep water. A wave that's ten times as long doesn't travel ten times as fast, only about three times, because of the root.",
      "The units give it away too. Multiply a pull in m/s² by a depth in m and you get m²/s², the square of a speed. You only have a speed once you take the root.",
    ],
    fix: "Write v² at the start of the line and keep it there until the end. Then take the root, once.",
    always: "The rule gives v², so the root comes last.",
  },
  {
    id: "gap-is-not-travel", habit: "change", name: "Mixed up the gap and the trip",
    thinking: "There are several times in a question like this: how long each wave traveled, and how much later the second one came in. The station only sees the gap, because nobody there knows when it all started. So it's easy to take the gap for a trip, or to subtract speeds where you need to subtract times.",
    why: [
      "Two friends set out together, one by car and one by bike. The car gets there first, and the bike 20 minutes later. But the bike was on the road for much longer than 20 minutes.",
      "If the town were twice as far away, the gap would be twice as long. So the gap does tell you the distance, but only once you know how much each kilometer adds to it.",
    ],
    fix: "Work out how much the slow wave falls behind in one kilometer: 1/slow − 1/fast. Then see how many kilometers it takes to fill the gap.",
    always: "The gap is a difference between two times, and each kilometer adds the same bit to it.",
  },
  {
    id: "shape-or-size", habit: "names", name: "Mixed up squeezing and shear",
    thinking: "Something can push back when you squeeze it, and it can push back when you bend or twist it. In the solid things we handle every day the two always come together, so there was never a reason to tell them apart.",
    why: [
      "Fill a syringe with water, close it with your finger and press. It's as hard as stone. Now stir a glass of water with a spoon. The water lets you, and it doesn't swing back when you stop.",
      "So water strongly resists being squeezed, but it doesn't mind a new shape at all. A squeeze wave finds a spring there to push against. A shear wave finds nothing that would pull the water back.",
    ],
    fix: "Ask which kind of wave it is, and then whether the material pushes back against exactly that.",
    always: "Liquids and gases only push back when you squeeze them. Solids also push back against shear.",
  },
  {
    id: "gone-means-empty", habit: "limits", name: "Took silence for emptiness or weakness",
    thinking: "Nothing arrives, so it seems that nothing is there, or that the wave died out on the way. If you shout and nobody answers, those are the first two guesses too.",
    why: [
      "Look at what does arrive. Squeeze waves cross the middle of the Earth, so something in there has to be carrying them. A hollow would stop both kinds.",
      "And shear waves that miss the core are recorded very far away, even after a longer trip. So they don't die out that easily. Only the ones with the core in their way are missing.",
    ],
    fix: "Compare it with a wave that did get through, and ask what's different about the one that didn't.",
    always: "Before you say \"nothing there\", look at what did get through.",
  },
  {
    id: "crest-is-energy", habit: "names", name: "Mixed up the crests and the group",
    thinking: "There are two speeds here, one for the crests and one for the group with its energy. The crests are what you see moving, so it's natural to follow them. It's also easy to go from one speed to the other in the wrong direction, or to do it twice.",
    why: [
      "Throw a stone into a calm pond and keep your eye on one crest. It appears at the back of the group, walks forward through it and disappears at the front. The group moves on at half that speed, and in the end none of its first crests are left.",
      "What arrives at a distant coast is the group. A crest can't get there ahead of it, because the water in front of the group is flat and has no wave energy.",
    ],
    fix: "Ask whether the question is about a crest you can see, or about an arrival, a signal or energy. The second kind goes with the group. Then label every speed with whose it is.",
    always: "Arrivals and energy go with the group. In deep water that's half the crest speed.",
  },
  {
    id: "bottom-or-not", habit: "limits", name: "Used the bottom at the wrong time",
    thinking: "There's one rule for waves that feel the bottom and another for waves that don't, and each is right in its own place. Here the depth got used for a wave that doesn't feel it, or left out for one that does.",
    why: [
      "The water under a wave moves in circles that shrink as you go down. Half a wavelength down, only 4 percent of the motion is left. So a 10 m wave can't tell whether the lake is 8 m or 800 m deep.",
      "A tsunami is more than 100 km long, so for a wave like that, an ocean 4 km deep is a puddle. \"Deep\" and \"shallow\" depend on the wave as much as on the water.",
    ],
    fix: "First compare the depth with half a wavelength. If the water is deeper than that, the wavelength sets the speed. If it's much shallower, the depth does. In between, use the full rule with tanh.",
    always: "Compare the depth with half a wavelength, then choose the rule.",
  },
  {
    id: "two-pi", habit: "units", name: "Lost the 2π in k",
    thinking: "Both k and the wavelength tell you how close together the crests are, and 1/k is a length. So it looks as if the wavelength could go straight into its place.",
    why: [
      "But k counts radians per meter, and one full wave is 2π radians. So a wave 6.28 m long has k = 1, and 1/k is 1 m, not 6.28 m.",
      "You can see it in the result. Without the 2π, a 100 m wave in deep water would run at 31 m/s. Real ones do 12.5 m/s, as any sailor with a watch can check.",
    ],
    fix: "Before you use k, write k = 2π/λ and work it out. Where the formula has 1/k, put in λ divided by 6.28.",
    always: "1/k is the wavelength divided by 6.28.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you found is right, and you needed it along the way. It took some work, so it feels like the answer. But the question asks for something one step further on, or right next to it.",
    why: [
      "340/994 = 0.342 is a sine. It has no unit, and it isn't an angle yet. And an angle isn't a speed yet. Each of these is a stop along the way.",
      "Look at the unit in the question. If it asks for hours and you have seconds, or it asks for an angle and you have a sine, you're nearly there.",
    ],
    fix: "Say what your number is, with its unit. Then read the last sentence of the question again.",
    always: "Name your number and its unit, then look back at the question.",
  },
  {
    id: "units-lost", habit: "units", name: "Lost a unit on the way",
    thinking: "The numbers fit together so nicely that you put them in as they were. But one was in kilometers and another in meters, or one in hours and another in seconds.",
    why: [
      "A swell that moves at 10 m/s takes 100 seconds for 1 km. For 1,000 km it takes a thousand times as long, which is more than a day. If you get 100 of anything, the kilometers are still in there.",
      "Check it against something you know. A bike does about 5 m/s, and it takes more than three minutes to go a kilometer.",
    ],
    fix: "Turn everything into meters and seconds before you start. At the end, turn the result into the unit the question asks for.",
    always: "Meters and seconds first, the unit they asked for last.",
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
    spot: "Something moves faster than the waves it makes, like a plane, a bullet or a particle in water, and you're asked for an angle, a speed or the time of the boom.",
    teach: [
      "Drag a stick through water faster than the ripples can spread. At every moment the stick sends out a ring. The older rings are larger, but the stick has left their centers behind. Each ring just touches two straight edges, and those edges meet at the stick.",
      "Look at one second. The stick has gone v meters, and the ring it made at the start has grown to a radius of c meters. Draw the distance v, and draw the radius c to the point where the ring touches the edge, at a right angle. That's a right triangle with v as its longest side, so the sine of the angle at the tip is c divided by v. If the stick is three times as fast as the ripples, the sine is one third, and the angle is 19.5°.",
      "The edge moves along with the stick as if it were tied to it. So there's no special moment when the wave \"happens\". It passes one person now and the next one later, and that's how the boom works.",
      "The rule works for any kind of wave. For sound, c is about 340 m/s. For light in water it's 225,000 km/s, and a fast electron can beat that.",
    ],
    see: {
      demo: { plot: "mach" },
      guess: "At twice the speed of sound the half-angle is 30°. What will it be at four times the speed: exactly half, a little more or a little less? And where on the curve does the angle change fastest?",
      saw: "At 4 it's 14°, a little less than half. But look near 1, where the angle falls from 65° at 1.1 to 42° at 1.5. A plane just above the speed of sound drags an almost flat wall, and a little more speed folds it back.",
    },
    plan: [
      "Find the speed c of the waves in this material and the speed v of the thing that makes them.",
      "Draw the path and one side of the cone. The angle between them is θ, and sin θ = c/v.",
      "Solve for what they ask. Something faster has to come out with a smaller angle.",
      "If the question is about time, remember that the plane drags the cone along. How far has the plane gone when the cone reaches you?",
    ],
    say: {
      ask: "A jet flew over us, and we only heard the boom half a minute later. Did it break the sound barrier just then?",
      points: ["It was faster than sound the whole time", "It drags a cone of sound along behind it", "You hear a bang when the cone sweeps over you", "People farther along the path hear it later"],
      model: "No, it was faster than sound the whole time. The noise it makes piles up on a cone that it drags along behind it. The cone slants back, so when the jet was right above us, the edge of the cone hadn't reached us on the ground yet. Half a minute later it swept over us, and that was the bang. In the next town they hear it even later.",
    },
    step: "Outrunning your own noise",
    before: { lesson: "sound", what: "how fast sound travels and what that depends on" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const [thing, speeds] = r.pick([["A rifle bullet", [600, 680, 750, 800, 850, 900, 950]], ["A supersonic jet close to the ground", [390, 400, 410, 425, 440, 450]], ["A cannon shell", [700, 800, 900, 1000]], ["A pistol bullet", [380, 400, 420, 450]], ["A meteor low in the atmosphere", [1500, 2000, 3000, 5000]]] as const), v = r.pick(speeds), c = r.pick([330, 340, 343]), s = c / v, angle = Math.asin(s) / deg;
        if (r.chance(0.5)) return either(r, "°", "First find the sine, which is the speed of sound divided by the speed of the thing.", {
          question: `${thing} flies at ${num(v)} m/s, and sound goes at ${c} m/s. What angle does its shock cone make with its path?`,
          right: { value: angle, why: `sin θ = ${c}/${num(v)} = ${num(s)}, which is the sine of ${num(angle)}°.` },
          wrong: wrongs(
            [90 * s, "You took that fraction of 90°, but a sine doesn't grow in step with the angle. To get from the sine back to the angle, use the sin⁻¹ key on a calculator.", "wrong-angle", [`${c}/${num(v)} = ${num(s)}`, `${num(s)} × 90° = ${num(90 * s)}°`]],
            [2 * angle, "That's the full opening, from one side of the cone to the other. The angle with the path is half of it.", "wrong-angle", [`2 × ${num(angle)}° = ${num(2 * angle)}°`]],
            [90 - angle, "That's the angle between the shock line and a line straight across the path. We want the one with the path itself.", "wrong-angle", [`90° − ${num(angle)}° = ${num(90 - angle)}°`]],
          ),
          solution: [`In one second it goes ${num(v)} m, while the sound it made spreads ${c} m.`, `The distance it covers is the longest side of a right triangle, and the radius of the sound is the side opposite θ. So sin θ = ${c}/${num(v)} = ${num(s)}.`, `The angle with this sine is ${num(angle)}°.`],
          sense: `It moves at ${num(v / c)} times the speed of sound. At exactly the speed of sound the angle would be 90°, and it shrinks as the speed goes up.`,
          // Walk around the ring of sound made one second ago. Under what angle does the tip see its outermost point?
          proof: () => { let widest = 0; for (let q = 0; q < PI; q += 0.0005) widest = Math.max(widest, Math.atan2(c * sin(q), v - c * cos(q))); return widest / deg; },
        });
        const a = Math.round(angle), sine = round(sin(a * deg), 3), speed = c / sine;
        return either(r, "m/s", "In sin θ = c/v, the speed you want is on the bottom.", {
          question: `In a photograph, the shock lines from ${thing.charAt(0).toLowerCase()}${thing.slice(1)} make an angle of ${a}° with its path. The sine of ${a}° is ${num(sine)}, and sound goes at ${c} m/s. How fast is it flying?`,
          right: { value: speed, why: `sin θ = c/v, so v = ${c}/${num(sine)} = ${num(speed)} m/s.` },
          wrong: wrongs(
            [c * sine, "You multiplied. That comes out slower than sound, and then there would be no cone at all.", "upside-down", [`${c} × ${num(sine)} = ${num(c * sine)}`]],
            [c / a, "You divided by the degrees, but the rule needs the sine of the angle.", "wrong-angle", [`${c} / ${a} = ${num(c / a)}`]],
            [1 / sine, "That's how many times faster than sound it is, its Mach number. The question asks for the speed in m/s.", "stopped-early", [`1 / ${num(sine)} = ${num(1 / sine)}`]],
          ),
          solution: ["The rule for the cone is sin θ = c/v.", `Solve it for the speed: v = c / sin θ = ${c} / ${num(sine)}.`, `That's ${num(speed)} m/s, or ${num(1 / sine)} times the speed of sound.`],
          sense: "It has to come out faster than sound, or there would be no cone in the picture.",
          proof: () => solve((x) => Math.asin(c / x) / deg - a, c * 1.0001, 60 * c),
        });
      }
      if (level === 2) {
        const c = r.pick([300, 310, 320, 330]), M = r.pick([1.2, 1.3, 1.4, 1.5, 1.6, 1.8, 2, 2.2, 2.5, 3]), H = r.pick([6000, 8000, 9000, 10000, 12000, 15000, 18000]), v = M * c, th = Math.asin(1 / M), x = H / tan(th), t = x / v, tangent = num(tan(th), 4);
        const arrival = () => { let first = Infinity; for (let s = -4 * x / v; s < 0; s += x / v / 4000) first = Math.min(first, s + Math.hypot(H, v * s) / c); return first; };
        if (r.chance(0.3)) return either(r, "km", "When the cone reaches you, you're right on its edge. Draw the triangle with the height, the distance along the ground and the angle at the tip.", {
          question: `A jet flies level at ${num(M)} times the speed of sound, ${num(H / 1000)} km above you. How far past you is it, measured along the ground, when you hear its boom? Take the speed of sound to be the same all the way down.`,
          right: { value: x / 1000, why: `The cone has the angle θ with sin θ = 1/${num(M)}, so θ = ${num(th / deg)}° and tan θ = ${tangent}. Its edge reaches the ground ${num(H / 1000)} / ${tangent} = ${num(x / 1000)} km behind the jet.` },
          wrong: wrongs(
            [(H * M) / 1000, "That's the slanted line from the jet to you, along the edge of the cone. The question asks for the distance along the ground.", "wrong-angle", [`${num(H / 1000)} / sin θ = ${num((H * M) / 1000)}`]],
            [(H * tan(th)) / 1000, "The triangle is upside down. A narrower cone has a smaller angle, so it has to reach the ground farther behind.", "upside-down", [`${num(H / 1000)} × ${tangent} = ${num((H * tan(th)) / 1000)}`]],
            [H / 1000, "That would only be right for a 45° cone, but the angle depends on the speed.", "wrong-angle", [`The same as its height: ${num(H / 1000)} km`]],
          ),
          solution: [`sin θ = c/v = 1/${num(M)} = ${num(1 / M)}, so θ = ${num(th / deg)}°.`, "The edge of the cone runs from the jet down to you. The height is the side opposite θ, and the distance along the ground is the side next to it.", `tan θ = height / distance, and tan θ is ${tangent}. So the distance is ${num(H / 1000)} / ${tangent} = ${num(x / 1000)} km.`],
          sense: "So when the boom makes you look up, the jet is long past you.",
          proof: () => (v * arrival()) / 1000,
        });
        return either(r, "s", "First find how far past you the jet is when its cone reaches you. Then divide by its speed.", {
          question: `A jet flies level at ${num(M)} times the speed of sound, ${num(H / 1000)} km up. Take sound as ${c} m/s all the way down. How many seconds after it was right above you do you hear the boom?`,
          right: { value: t, why: `The cone has an angle of ${num(th / deg)}°, and its tangent is ${tangent}. So the jet is ${num(H / 1000)} / ${tangent} = ${num(x / 1000)} km past you by then, and at ${num(v)} m/s that takes ${num(t)} s.` },
          wrong: wrongs(
            [H / c, "You let the sound start down when the jet was right overhead. But the boom set out before that and came down along a slanted line.", "boom-at-barrier", [`${num(H)} / ${c} = ${num(H / c)} s`]],
            [H / v, "You divided the height by the speed of the jet, but the jet doesn't fly down to you.", "one-part-only", [`${num(H)} / ${num(v)} = ${num(H / v)} s`]],
            [(H * tan(th)) / v, "The triangle is upside down. A smaller angle has to reach the ground farther behind the jet.", "upside-down", [`${num(H)} × ${tangent} / ${num(v)} = ${num((H * tan(th)) / v)} s`]],
          ),
          solution: [`sin θ = 1/${num(M)}, so the cone makes an angle of ${num(th / deg)}° with the path, and tan θ = ${tangent}.`, `Its edge reaches the ground ${num(H)} / ${tangent} = ${long(x)} m behind the jet.`, `So the jet first has to get ${long(x)} m past you. At ${num(M)} × ${c} = ${num(v)} m/s that takes ${num(t)} s.`],
          sense: `Straight down, the sound would need ${num(H / c)} s. The boom comes sooner than that because it set out before the jet was above you.`,
          proof: arrival,
        });
      }
      const kind = r.int(0, 2), [stuff, n] = r.pick([["water", 1.33], ["ice", 1.31], ["clear plastic", 1.49], ["glass", 1.5], ["heavy glass", 1.65], ["a feather-light glass foam", 1.05]] as const);
      if (kind === 0) {
        const v = r.pick([0.8, 0.85, 0.9, 0.95, 0.98, 0.99]), s = 1 / (n * v), angle = Math.asin(s) / deg;
        if (s >= 0.985) return null;
        return either(r, "°", `How fast does light travel in ${stuff}? Light is the wave here, so its speed takes the place of c.`, {
          question: `In ${stuff}, light travels at 1/${n} of its speed in empty space. A charged particle flies through it at ${num(v)} times the speed of light in empty space. What angle does its cone of light make with its path?`,
          right: { value: angle, why: `Call the speed of light in empty space 1. Then light in this material goes at ${num(1 / n)} and the particle at ${num(v)}. So sin θ = ${num(1 / n)}/${num(v)} = ${num(s)}, and θ = ${num(angle)}°.` },
          wrong: wrongs(
            [90 - angle, "That's the direction the light itself heads off in, measured from the path. The edge of the cone is perpendicular to it.", "wrong-angle", [`90° − ${num(angle)}° = ${num(90 - angle)}°`]],
            [Math.asin(1 / n) / deg, "You let the particle go at the full speed of light. It's a bit slower than that, which makes the cone wider.", "one-part-only", [`sin θ = 1/${n} = ${num(1 / n)}`, `θ = ${num(Math.asin(1 / n) / deg)}°`]],
            [90 * s, "You took that fraction of 90° instead of the angle with this sine.", "wrong-angle", [`${num(s)} × 90° = ${num(90 * s)}°`]],
          ),
          solution: [`The waves are light in ${stuff}, and they travel at 1/${n} = ${num(1 / n)} of the speed in empty space.`, `The particle's speed is ${num(v)}, which is more. So it outruns them and makes a cone.`, `sin θ = ${num(1 / n)} / ${num(v)} = ${num(s)}, which is the sine of ${num(angle)}°.`],
          sense: `If the particle slowed down to ${num(1 / n)}, the angle would open up to 90° and the light would go out.`,
          proof: () => solve((q) => v * n * sin(q * deg) - 1, 0, 90),
        });
      }
      if (kind === 1) {
        const [name, mass] = r.pick([["electron", 0.511], ["muon", 105.7], ["pion", 139.6], ["proton", 938.3]] as const), b = 1 / n, gamma = 1 / sqrt(1 - b * b), T = (gamma - 1) * mass;
        return either(r, "MeV", "First find the lowest speed that works, compared with light in empty space. Then get the kinetic energy as in the lesson on relativity.", {
          question: `In ${stuff}, light travels at 1/${n} of its speed in empty space. How much kinetic energy does ${name === "electron" ? "an electron" : `a ${name}`} need, at the very least, to make a cone of light there? Its rest energy is ${num(mass, 4)} MeV.`,
          right: { value: T, why: `It has to reach 1/${n} = ${num(b)} of the speed of light. Then γ = ${long(gamma)}, and the kinetic energy is (γ − 1) × ${num(mass, 4)} = ${num(T)} MeV.` },
          wrong: wrongs(
            [(mass * b * b) / 2, "You used ½ m v². This close to the speed of light, that gives too little.", "square-or-root", [`½ × ${num(mass, 4)} × ${num(b)}² = ${num((mass * b * b) / 2)}`]],
            [gamma * mass, "That's the total energy, with the rest energy included. The particle has that part even when it's standing still.", "stopped-early", [`${long(gamma)} × ${num(mass, 4)} = ${num(gamma * mass)}`]],
            [b * mass, "You multiplied the rest energy by the speed, but the energy goes with γ, not with the speed itself.", "square-or-root", [`${num(b)} × ${num(mass, 4)} = ${num(b * mass)}`]],
          ),
          solution: [`To make a cone, the particle has to be faster than the light in ${stuff}. So it needs at least 1/${n} = ${num(b)} of the speed of light in empty space.`, `At that speed, γ = 1/√(1 − ${num(b)}²) = ${long(gamma)}.`, `The kinetic energy is (γ − 1) times the rest energy: ${long(gamma - 1)} × ${num(mass, 4)} = ${num(T)} MeV.`],
          sense: name === "electron" ? "Many radioactive atoms shoot out electrons with more energy than that, which is why the water around used nuclear fuel glows blue." : "A heavy particle needs much more energy to reach the same speed, so these cones also help tell light particles from heavy ones.",
          // Push it up to speed bit by bit: the energy is the force times the way, and the momentum is γ m v.
          proof: () => { let e = 0; const p = (x: number) => (mass * x) / sqrt(1 - x * x), steps = 4000; for (let i = 0; i < steps; i++) { const x0 = (b * i) / steps, x1 = (b * (i + 1)) / steps; e += ((x0 + x1) / 2) * (p(x1) - p(x0)); } return e; },
        });
      }
      const c = 340, M = r.pick([1.25, 1.5, 1.6, 2, 2.5]), v = M * c, d = r.pick([5, 8, 10, 12, 15, 20, 30, 40]) * 1000, apart = d / v, [a, b] = r.pick([["village", "town"], ["lighthouse", "harbor"], ["farm", "school"], ["bridge", "station"]] as const);
      return either(r, "s", "The plane drags the cone along. So how fast does its edge move over the ground?", {
        question: `Sound goes at ${c} m/s, and a jet flies level and straight at ${num(M)} times that speed. It passes over a ${a} and then over a ${b}, ${num(d / 1000)} km farther on. How long after the ${a} does the ${b} hear the boom?`,
        right: { value: apart, why: `The cone keeps its shape and moves with the jet, at ${num(M)} × ${c} = ${num(v)} m/s. So its edge takes ${num(d)} / ${num(v)} = ${num(apart)} s to get from one place to the other.` },
        wrong: wrongs(
          [d / c, `You let the boom travel from the ${a} to the ${b} as sound. But each place gets its own piece of the cone, and the jet drags that along.`, "boom-at-barrier", [`${num(d)} / ${c} = ${num(d / c)} s`]],
          [d / c - d / v, `You took the difference between sound and jet, as if a single boom chased the jet from the ${a}. But the cone moves along with the jet and reaches each place by itself.`, "boom-at-barrier", [`${long(d / c)} − ${long(d / v)} = ${num(d / c - d / v)} s`]],
          [(d / c) * M, "You multiplied by the Mach number, but a faster jet has to bring the boom sooner, not later.", "upside-down", [`${num(d / c)} × ${num(M)} = ${num((d / c) * M)} s`]],
        ),
        solution: ["Think of the cone as something stiff that's tied to the jet.", `Then its edge moves over the ground exactly as fast as the jet, at ${num(M)} × ${c} = ${num(v)} m/s.`, `For ${num(d)} m it takes ${num(d)} / ${num(v)} = ${num(apart)} s. The height doesn't matter, because it delays both booms equally.`],
        sense: "The boom sweeps over the land like the shadow of a fast cloud, and each place hears it once.",
        // The first sound to arrive at each of two places on the ground, from anywhere on the path.
        proof: () => { const H = 9000, first = (at: number) => { let t = Infinity; for (let s = -200; s < 200; s += 0.01) t = Math.min(t, s + Math.hypot(H, at - v * s) / c); return t; }; return first(d) - first(0); },
      });
    },
  },
  {
    id: "steepening", name: "The crests catch up", concept: true,
    spot: "A wave changes its shape as it travels, and the question is why. A loud sound turns into a bang, a step of water stays steep, or a wave breaks on a beach.",
    teach: [
      "Picture cars on a long single-lane road, slow ones in front and fast ones behind, where nobody can pass. Nobody has an accident and nobody stops, but after a while the fast ones have closed up on the slow ones, and there's a tight pack. The cars did that by themselves, only because their speeds were different.",
      "A strong sound works the same way. Where the air is squeezed, it's warmer and it's already moving forward, so that part of the wave travels faster. Where the air is thin, the wave is slower. The crest gains on the trough ahead of it until the front is as steep as a wall.",
      "Waves near a beach do it for a similar reason, because there the depth sets the speed. The back of the wave is over deeper water than the front, so it closes in, and the wave gets short and high. The crest is also in deeper water than the trough ahead of it, so in the end it topples over into it.",
      "It works the other way too. If the fast part is in front, the wave stretches out and gets gentler. That's why air can be squeezed with a bang, but never thinned with one.",
    ],
    see: {
      demo: { plot: "steepen" },
      guess: "Let the time run to 1, when the front becomes a wall. The jump isn't complete yet. When will it be highest, and what happens to the whole wave after that?",
      saw: "The jump grows until about 1.6, when it reaches the full height the wave had at the start. By then the crest itself has run into the wall. After that the jump shrinks, to 76% at 3 and 62% at 4. The wave is using itself up and turning into heat.",
    },
    plan: [
      "Pick two parts of the wave, one ahead and one behind, such as the crest and the trough in front of it.",
      "Ask what sets the speed here. It could be warm, moving air, or the depth, or something else. Which part is faster?",
      "If the back part is faster, the front gets steeper. If the front part is faster, the wave stretches out.",
      "Ask what stops it in the end: friction and heat flow in a thin front, or a crest that topples over.",
    ],
    say: {
      ask: "Why does a distant explosion arrive as a sharp bang and not as one long, soft push of air?",
      points: ["The strongly squeezed air is hot and moving outward", "So the strongest part of the wave is faster than the weak part ahead of it", "It catches up, and the front becomes a sudden jump", "Nothing outside the wave is needed"],
      model: "The air near the explosion is squeezed hard, so it's hot, and it's already rushing outward. Both make that part of the wave faster than the weaker part ahead of it. It catches up on the way, so the whole rise in pressure ends up in one sudden jump at the front. Nothing has to push back from ahead, because the wave does it all by itself.",
    },
    step: "Why a big wave turns into a wall",
    before: { lesson: "sound", what: "what sets the speed of sound, and why it's higher in warm air" },
    make: fromCases({
      1: [
        (r) => {
          const src = r.pick(["a big ship's horn, close by", "a trombone played as loudly as possible", "a jet engine", "a siren at full power", "an explosion"]);
          return {
            question: `Think of the powerful sound of ${src}. Which part of the wave travels fastest?`,
            right: ["The part where the air is squeezed most", "The air there is warmer, and it's moving forward itself. Both add to the speed."],
            wrong: [["All parts equally fast, because sound has one speed", "That's true for weak sounds. In a strong one, the air in the crests is warmer and already on the move.", "one-speed"], ["The part where the air is thinnest, because less is in its way", "The thin air is cooler, and it's moving backward, so this part is the slowest.", "upside-down"]],
            solution: ["Compare the crest, where the air is squeezed, with the trough, where it's thinned out.", "Squeezing warms the air, and sound travels faster in warm air.", "In the crest the air also moves forward and carries the wave along. In the trough it moves backward.", "So the crest is the fastest part."],
            sense: "In ordinary speech the difference is far too small to notice.",
            because: "If you shout with the wind, the sound reaches the listener sooner. Inside a crest there's always a small wind in the right direction, and inside a trough there's one against it.",
          };
        },
        (r) => {
          const [ahead, behind] = r.pick([[1, 2], [1, 1.5], [2, 3], [0.5, 1], [3, 5]] as const);
          return {
            question: `A long wave runs toward a beach. The water is ${num(ahead)} m deep under its front and ${num(behind)} m under its back. What happens to the wave?`,
            right: ["The back catches up with the front, so the wave gets shorter and higher", "In shallow water, waves are faster where it's deeper, and here that's at the back."],
            wrong: [["The front runs away from the back, so the wave gets longer and flatter", "That would need deeper water under the front. Near a beach it's the other way around.", "upside-down"], ["Nothing, because the front and the back are equally fast", "The speed is √(g h), and the two depths are different.", "one-speed"], ["It only gets higher if there's a wind blowing in from the sea", "Waves grow and break on calm days too, so the wind isn't what does it.", "outside-cause"]],
            solution: [`The speed of a long wave is √(g h), about ${num(sqrt(g * ahead), 2)} m/s under the front and ${num(sqrt(g * behind), 2)} m/s under the back.`, "The back is faster, so it catches up with the front.", "The same energy is now in a shorter wave, so the wave has to be higher."],
            sense: "You can see it from a hill. Far out the swell is long and low, and close in the crests are high and close together.",
            because: `Imagine one buoy riding along on the front and one on the back. In a second the one at the back covers ${num(sqrt(g * behind), 2)} m and the other only ${num(sqrt(g * ahead), 2)} m, so the distance between them has to shrink.`,
          };
        },
        {
          question: "Two things make the crest of a strong sound wave faster than the rest. Which two?",
          right: ["Its air is warmer, and that air is itself moving forward", "Squeezing warms the air, and the moving air carries the wave along like a moving walkway."],
          wrong: [["Its air is denser, and denser material always carries sound faster", "Density alone slows sound down, because there's more to get moving. In air it's the warmth that counts.", "one-part-only"], ["It has more energy, and the air behind it pushes it along", "Nothing has to push from behind. The crest is faster because its own air is warm and moving.", "outside-cause"]],
          solution: ["The speed of sound in air depends on its temperature, and squeezed air is warmer.", "The squeezed air is also moving forward at some speed u, and it carries the wave along.", "The ride adds u and the warmth adds another 0.2 u, so the crest travels at c + 1.2 u."],
          sense: "Most of it comes from the ride. The warmth is only a sixth of the gain.",
          because: "Take away one of the two in your mind. If the crest weren't any warmer, it would still be carried along. If its air stood still, the warmth would still make it faster. So both count.",
        },
        (r) => {
          const what = r.pick(["speech", "a flute", "a ticking clock", "singing birds"]);
          return {
            question: `The sound of ${what} should get steeper as it travels too. Why does nobody ever hear it turn into a bang?`,
            right: ["It fades long before that could happen", "It would take many kilometers. The crest is only faster by 1.2 u, and in ordinary sound u is a millimeter per second or less."],
            wrong: [["Soft sounds have exactly one speed", "Even here the crests are a tiny bit faster. It's just far too little to matter before the sound is gone.", "one-speed"], ["There's no wind to steepen it", "It doesn't take any wind. Strong waves steepen in perfectly still air.", "outside-cause"]],
            solution: ["The crest gains on the trough by about 2.4 u, where u is the speed of the air in the crest.", "In ordinary sound, u is a millimeter per second or less.", "To gain half a wavelength, a crest like that would have to travel many kilometers. The sound spreads out and fades away long before that."],
            sense: "Next to a gun or inside a trombone, u is thousands of times larger, so the distance is thousands of times shorter.",
            because: "Two runners whose speeds differ by a hair stay side by side for a whole lap. You'd need a very long track to see one of them pull ahead.",
          };
        },
      ],
      2: [
        (r) => {
          const u = r.pick([10, 20, 30, 50]), c = 340, back = r.chance(0.4), v = back ? c - 1.2 * u : c + 1.2 * u;
          return {
            question: `In a very strong sound, the air moves forward at ${u} m/s in the crests and backward at ${u} m/s in the troughs. Sound in still air goes at ${c} m/s. Roughly how fast does ${back ? "a trough" : "a crest"} travel?`,
            right: [`${num(v)} m/s`, `Where the air moves at u, the wave travels at c + 1.2 u. ${back ? "In a trough u is negative" : "In a crest u is positive"}, so ${c} ${back ? "−" : "+"} 1.2 × ${u} = ${num(v)}.`],
            wrong: [[`${c} m/s, like every sound`, "That's the speed of a weak sound. Here the air itself is moving, and its temperature is different too.", "one-speed"], [`${num(back ? c - u : c + u)} m/s`, "That only counts the ride on the moving air. The change in temperature adds another fifth of u.", "one-part-only"], [`${num(back ? c + 1.2 * u : c - 1.2 * u)} m/s`, back ? "In a trough the air moves backward and is cooler, so this part is slower." : "In a crest the air moves forward and is warmer, so this part is faster.", "upside-down"]],
            solution: [`The air in ${back ? "a trough moves backward" : "a crest moves forward"} at ${u} m/s and takes the wave with it.`, `It's also ${back ? "cooler" : "warmer"} than the still air, and that changes the speed by another 0.2 × ${u} = ${num(0.2 * u)} m/s.`, `Together: ${c} ${back ? "−" : "+"} ${num(1.2 * u)} = ${num(v)} m/s.`],
            sense: `A crest and a trough differ by ${num(2.4 * u)} m/s. In a wave 1 m long, the crest needs only about ${num(0.5 / (2.4 * u), 1)} s to gain half a wavelength.`,
            because: "The two effects always point the same way, because squeezed air is warm and moves forward, and thin air is cool and moves backward. So the change has to be more than u alone.",
          };
        },
        (r) => {
          const [soft, loud] = r.pick([["A trombone sounds round when it's played softly", "but sharp and brassy when it's played very loudly"], ["A trumpet sounds round when it's played softly", "but sharp and metallic at full strength"]] as const);
          return {
            question: `${soft}, ${loud}. What happens in the long tube?`,
            right: ["The wave gets steeper on its way, which adds high tones", "The crests catch up a little on the way, and a sudden rise contains high harmonics."],
            wrong: [["The metal gets hot, which makes it vibrate much faster", "The metal has little to do with it. It's the wave in the air that changes its shape.", "outside-cause"], ["The sound keeps its shape, and only your ear is overloaded", "A microphone picks up the steep fronts too. In a strong wave the parts travel at different speeds.", "one-speed"]],
            solution: ["When it's played loudly, the air in the tube moves back and forth at many meters per second.", "That makes the crests faster than the troughs, and within a few meters of tube they gain noticeably.", "So the front gets steep. A steep front is made of many high harmonics, and those sound sharp."],
            sense: "A flute has a short tube and a much weaker wave, so it hardly ever sounds brassy.",
            because: "Send the same strong note through a longer and longer tube. It gets sharper with the length, as it should if the change happens on the way.",
          };
        },
        {
          question: "A crest of water can shoot out over the trough ahead of it. In a sound wave, the crest can never pass over the front. Why not?",
          right: ["One place can't have several pressures", "Water can hang over with air underneath. A sound wave that folded over would need two or three pressures at the same place."],
          wrong: [["The still air ahead pushes back too hard", "The air ahead doesn't know about the wave yet. What stops the crest happens inside the thin front.", "outside-cause"], ["The crest isn't faster than the front", "It is faster, and that's why the front gets steep. The question is what happens then.", "one-speed"]],
          solution: ["A water surface can fold over, so that above one spot there's water, then air, then water again.", "In a sound wave, the height of the curve stands for the pressure, and at one place and one moment there's only one pressure.", "When the front gets very thin, friction and heat flow become so strong that they hold it there. The energy of the crest turns into heat."],
          sense: "The front of a strong shock is only a few times as thick as the distance a molecule flies between collisions.",
          because: "Think of the molecules. Fast ones that run ahead into the still air soon hit others and share their motion with them, so they can't get far ahead.",
        },
        (r) => {
          const cm = r.pick([1, 2, 3]), what = r.pick(["a board", "a ruler", "the flat of your hand"]);
          return {
            question: `You push ${what} steadily through ${cm} cm of water in a long tray, and a steep step runs ahead of it. Why does the step stay steep instead of spreading out?`,
            right: ["The water behind the step is deeper, so waves are faster there", "So everything that lags behind catches up with the front, and the step keeps sharpening itself."],
            wrong: [["The still water ahead of the step pushes back and holds it upright", "Still water only pushes with its normal pressure. The step is steep because of what comes up from behind.", "outside-cause"], ["All waves in water have the same speed, so nothing can change", "In shallow water the speed is √(g h), and h is larger behind the step.", "one-speed"]],
            solution: ["Compare small waves behind the step with small waves ahead of it.", `Ahead they travel at √(g h) with h = ${cm} cm. Behind, the water is deeper, and it's also moving forward.`, "So whatever is a little behind the front runs into it, and the step sharpens itself again and again."],
            sense: "Run a finger through the water behind the step, and you can watch the small ripples catch up with it.",
            because: "Suppose the step got spread out. Its upper part would be in deeper water than its lower part, so it would close the gap again. Only a steep step can last.",
          };
        },
        (r) => {
          const thing = r.pick(["a spacecraft coming home", "a meteor", "a space capsule"]);
          return {
            question: `What makes the bright glow in front of ${thing}?`,
            right: ["The air in front, which a shock squeezes and heats", "In the thin front, neat forward motion turns into random motion of the molecules, and that's heat."],
            wrong: [["Mostly the friction of the air rubbing along its sides", "Rubbing adds some, but most of the heat is made in the squeezed air ahead, before that air touches anything.", "outside-cause"], ["The sound barrier, which burns when it's broken", "There's no wall in the air. The shock is there during the whole fast flight, not just at one moment.", "boom-at-barrier"]],
            solution: ["It flies many times faster than sound, so the air ahead gets no warning.", "That air is squeezed within a few collisions of its molecules, in a shock that stands in front of the nose.", "The sudden squeeze makes it thousands of degrees hot, and gas that hot glows."],
            sense: "Spacecraft are built blunt on purpose, because a blunt nose keeps the shock and the hottest air a little away from the skin.",
            because: "Photographs of blunt models in a wind tunnel show the front standing ahead of the nose, with a gap in between. Rubbing can't heat air that hasn't touched anything yet.",
          };
        },
      ],
      3: [
        (r) => {
          const what = r.pick([["You suddenly pull a piston back in a long tube of air", "air"], ["A sluice gate opens, and the still water of a long channel starts to run out", "water"]] as const);
          return {
            question: `${what[0]}. A wave of ${what[1] === "air" ? "thinner air" : "lower water"} runs into the still ${what[1]}. Does its front become a sudden jump too?`,
            right: ["No, it spreads out more and more", `The part that has hardly changed is in front, and it's the fastest. The ${what[1] === "air" ? "thin, cool air" : "low water"} behind it is slower and falls back.`],
            wrong: [["Yes, every strong wave turns into a wall", "Only if the faster part is behind. Here it's in front.", "upside-down"], ["Yes, but it only becomes a wall when it hits something", "A wall doesn't need anything in its way to form, and here an obstacle wouldn't make one either.", "outside-cause"], ["No, it keeps exactly the shape it started with", "Its parts have different speeds, so it can't keep its shape.", "one-speed"]],
            solution: [`Compare two parts of the wave: the front, where the ${what[1]} is still as it was, and a part farther back.`, what[1] === "air" ? "Farther back the air is thinner, so it's cooler, and it's moving toward the piston, away from the still air." : "Farther back the water is shallower, and it's moving toward the gate, away from the still water.", "So that part travels more slowly than the front. The distance between them grows, and the wave gets longer and gentler."],
            sense: "Counting energy says the same: a sudden drop would have to get energy out of nowhere.",
            because: "Run the film of a shock backward and you see a sudden thinning. In that film heat turns back into neat motion all by itself, and that never happens.",
          };
        },
        (r) => {
          const k = r.pick([2, 3, 4, 5]), second = r.chance(0.5);
          return {
            question: second ? `Two strong tones are equally strong, but the waves of the second are ${k} times shorter. Compared with the first, how far does the second travel before it becomes a shock?` : `Two strong tones have the same wavelength, but in the second the air moves ${k} times as fast. Compared with the first, how far does the second travel before it becomes a shock?`,
            right: [`1/${k} of the distance`, second ? `The crest only has 1/${k} of the gap to close, and it gains just as quickly as before.` : `The crest gains ${k} times as quickly, and it has the same gap to close.`],
            wrong: [["The same distance", second ? "The crest gains equally fast in both, but in the short wave it has less to make up." : "The crest gains 1.2 u, and that grows with the strength of the wave.", "one-speed"], [`${k} times the distance`, second ? "A shorter gap takes less time to close, not more." : "A faster crest needs less time to catch up, not more.", "upside-down"], [`1/${k * k} of the distance`, `Only one thing has changed by a factor of ${k}, so it only counts once.`, "square-or-root"]],
            solution: ["The crest gains on the part ahead of it by about 1.2 u.", "The front is a wall once the crest has gained a certain fraction of the wavelength.", `So the time goes as the wavelength divided by u. ${second ? "The wavelength" : "The speed u"} has changed by a factor of ${k}, and that cuts the time and the distance to 1/${k}.`],
            sense: "So high, loud tones become shocks first, and low, soft ones hardly ever do.",
            because: second ? `Lay ${k} of the short waves next to one long wave. Each short one does the same thing on a smaller scale, at the same speeds.` : `In your mind, ride along with each wave and film it. The second film looks like the first one played ${k} times as fast, so the wall is there after 1/${k} of the time.`,
          };
        },
        {
          question: "Quartz glass does something odd. Up to a very high pressure it gets softer when you squeeze it, so the squeezed parts of a wave travel more slowly. A strong pulse of pressure runs through it. What happens to its shape?",
          right: ["Its front gets gentle and its back steep", "The top of the pulse is the slowest part, so it falls back toward its own tail."],
          wrong: [["Its front becomes a wall, as in air", "For that, the top would have to be faster than the foot. Here it's slower.", "upside-down"], ["It keeps its shape, because glass is solid", "Solid or not, its parts have different speeds, so the shape changes.", "one-speed"]],
          solution: ["Ask which part is faster. Here the weakly squeezed parts are faster than the top.", "So the foot in front runs away from the top, and the front stretches out.", "Behind the top the pressure falls again. There the weak part is behind and faster, so it catches up with the top, and the back gets steep."],
          sense: "Nearly every other material gets stiffer when you squeeze it. This glass is a rare exception, and it has been measured.",
          because: "Take the picture of a pulse in air and swap front and back. The speeds are then in the opposite order, and the wall is at the back.",
        },
        (r) => {
          const k = r.pick([2, 3, 5, 10]);
          return {
            question: `The front of a shock settles at a thickness δ = D/(1.2 u), where D tells how quickly the molecules wander and u is the speed of the air behind. You take a gas with ${k} times the D and make a shock with the same speeds and the same density. What changes?`,
            right: [`The front is ${k} times as thick, but just as much energy turns into heat`, "Counting matter, momentum and energy already fixes the heat. The wandering only decides how much room it takes."],
            wrong: [[`${capital(["", "", "twice", "three times", "", "five times"][k] ?? "ten times")} as much energy turns into heat, because more wandering means more friction`, "It sounds natural. But the heat is what's left over once matter, momentum and energy are counted, and D never comes up there.", "one-part-only"], ["Nothing at all, because all the speeds are the same", "The speeds are only one side of the contest. The other side is how quickly the molecules wander, and that has changed.", "one-part-only"]],
            solution: [`The formula says that the thickness grows with D, so the front is ${k} times as thick.`, "For the heat, count matter, momentum and energy far ahead of the front and far behind it. Nothing that goes on inside the front comes into that.", "So you get the same pressure, the same density and the same heat as before."],
            sense: "It's like stairs and a ramp between two floors. The ramp is longer, but you end up at the same height.",
            because: "If more wandering made more heat, the air behind would be hotter and its pressure higher. Then the momentum count wouldn't work out anymore, even though the speeds are the same.",
          };
        },
        (r) => {
          const place = r.pick(["a reef", "a sandbank", "a flat beach"]);
          return {
            question: `On a day without wind, a long swell from a distant storm arrives at ${place}. Out at sea you hardly notice it, but close in it stands up, curls over and breaks. Which list has the steps in the right order?`,
            right: ["The water gets shallow, the front slows down, the wave grows, the crest outruns the trough", "Each step leads to the next. The wave grows because its back catches up with the slower front."],
            wrong: [["The land heats the air, the wind lifts the wave, and the wave falls over", "There's no wind on this day, and the swell breaks anyway.", "outside-cause"], ["The bottom holds back the lower half of the water, and the upper half falls forward over it", "Many people say this, but friction with the bottom is weak. What counts is that the depth sets the speed of every part of the wave.", "outside-cause"], ["The wave runs faster and faster toward the land and piles up", "It gets slower as the water gets shallower.", "upside-down"]],
            solution: ["In shallow water the speed is √(g h). The front gets into shallow water first and slows down.", "The back is still faster and catches up. The same energy is now in a shorter wave, so it gets higher.", "In the end the crest is in noticeably deeper water than the trough ahead of it, so it travels faster and shoots out over it."],
            sense: "Surfers look for places where the bottom rises quickly. There the crest gains suddenly, and the wave curls.",
            because: "The same swell passes a steep cliff in deep water without breaking. So it's not the wind or the land that decides, but the bottom under the water.",
          };
        },
      ],
    }),
  },
  {
    id: "piston-front", name: "Count what the front swallows",
    spot: "A shock front runs through air while something pushes behind it, and you're asked for the density, the pressure, the heat or the speed of the front.",
    teach: [
      "Cars drive up to a red light in one lane, 20 m apart. In the line they stand 5 m apart. Every new car makes the line a bit longer, so its end moves backward. You can work out how fast it moves without knowing anything about engines or drivers. You only have to count cars, because every car that leaves the open road has to show up in the line.",
      "A shock front is the end of a line like that. In one second it runs over V meters of still air, and afterward all of that air is in the V − u meters between the front and the piston. So the density has gone up by a factor of V/(V − u). That's counting matter.",
      "Next we count momentum. Each second, every square meter of the front takes in ρ V kilograms of air, and each kilogram gets the speed u. Momentum given each second is force, so the extra pressure is ρ V u.",
      "The third count is energy. The piston does work, part of it becomes motion, and what's left over is heat. The three counts together settle everything, even the speed of the front itself: V² = c² + 1.2 u V. And nobody has to look inside the front.",
    ],
    see: {
      demo: { plot: "shockfront" },
      guess: "At 270 m/s the air is packed to twice its density. If the piston goes at 1,500 m/s, more than five times as fast, will the air be packed ten times as dense? Guess first, then slide.",
      saw: "It's only 5.1 times as dense. The front gets faster too, 1,862 m/s, so there's always some room left. However hard you push, this gas never gets more than six times as dense.",
    },
    plan: [
      "Sketch it: still air ahead, the front moving at V, and squeezed air behind it moving at u.",
      "Take one second. The front sweeps up V meters of still air, which gets packed into V − u meters.",
      "Matter gives the density ratio V/(V − u). Momentum gives the extra pressure ρ V u.",
      "For the energy, take the work P u of the whole pressure and subtract ½ u² for each kilogram. The rest is heat.",
      "Check it: the air has to be denser, hotter and at a higher pressure, and V has to be larger than both u and c.",
    ],
    say: {
      ask: "How can you know how fast a shock moves if you don't know exactly what goes on inside its thin front?",
      points: ["You compare what goes into the front with what comes out", "Matter, momentum and energy can't get lost", "Counting those three is enough to get the density, the pressure and the speed", "What happens inside only decides how thick the front is"],
      model: "I don't have to look inside. I just count what goes in on one side and what comes out on the other. No air gets lost, the push shows up as momentum, and the work of the push turns into motion and heat. Those three counts are enough to find the density, the pressure and the speed of the front. What goes on inside only decides how thick it is.",
    },
    step: "A piston and a front",
    before: { lesson: "momentum", what: "why force is the momentum given each second, and why momentum never gets lost" },
    make: (r, level): Made | null => {
      const [who, what] = r.pick([["A piston is suddenly pushed into a long tube of still air", "piston"], ["In a laboratory tube, the gas from a burst sheet pushes into still air like a piston", "driving gas"], ["In a long tunnel, the gas of an explosion pushes into the still air like a piston", "hot gas"], ["In a test rig, a plunger is shot into a tube of still air", "plunger"]] as const);
      if (level === 1) {
        const u = 10 * r.int(6, 80), V = Math.round(front(u)), dense = V / (V - u);
        if (r.chance(0.4)) return either(r, "m", "Where is the front after one second, and where is the thing that pushes?", {
          question: `${who} and moves at ${u} m/s. A shock front runs ahead of it at ${num(V)} m/s. The front sweeps up a length of still air in one second. Into how many meters does that air get packed?`,
          right: { value: V - u, why: `The front is at ${num(V)} m and the ${what} at ${u} m, so there are ${num(V - u)} m between them.` },
          wrong: wrongs(
            [V, `That's the room the air had before. By now the ${what} has moved ${u} m into it.`, "sides-mixed", [`The front has gone ${num(V)} m.`]],
            [u, `That's how far the ${what} has come. The air is ahead of it, not behind it.`, "sides-mixed", [`The ${what} has gone ${u} m.`]],
            [V + u, `You added. But the ${what} follows the front and takes room away.`, "upside-down", [`${num(V)} + ${u} = ${num(V + u)}`]],
          ),
          solution: [`In one second the front runs over ${num(V)} m of still air.`, `In the same second the ${what} moves ${u} m.`, `All that air is now between the two, in ${num(V)} − ${u} = ${num(V - u)} m.`],
          sense: `It had ${num(V)} m before, so now it's ${num(dense)} times as dense.`,
          proof: () => { let f = 0, p = 0; for (let i = 0; i < 1000; i++) { f += V / 1000; p += u / 1000; } return f - p; },
        });
        return either(r, "times", "All the air that filled V meters gets packed into V − u meters.", {
          question: `${who} and moves at ${u} m/s. The shock front ahead of it runs at ${num(V)} m/s. How many times denser is the air behind the front than the still air?`,
          right: { value: dense, why: `In one second, ${num(V)} m of air gets packed into ${num(V)} − ${u} = ${num(V - u)} m, so it's ${num(dense)} times as dense.` },
          wrong: wrongs(
            [V / u, `You divided by the ${u} m behind the air. The air is in the space between the ${what} and the front.`, "sides-mixed", [`${num(V)} / ${u} = ${num(V / u)}`]],
            [(V - u) / V, "The fraction is upside down. Squeezed air has to come out denser than before.", "upside-down", [`${num(V - u)} / ${num(V)} = ${num((V - u) / V)}`]],
            [u / (V - u), `${u} m is how far the ${what} moves, but the air that was swept up came from the whole ${num(V)} m.`, "sides-mixed", [`${u} / ${num(V - u)} = ${num(u / (V - u))}`]],
            [V / 340, "That's how many times faster than sound the front runs, not how dense the air is.", "stopped-early", [`${num(V)} / 340 = ${num(V / 340)}`]],
          ),
          solution: ["Follow it for one second. No air gets lost.", `The front has swept up all the air in ${num(V)} m.`, `That air is now between the ${what}, at ${u} m, and the front, at ${num(V)} m. That's a space of ${num(V - u)} m.`, `So the density has gone up by a factor of ${num(V)} / ${num(V - u)} = ${num(dense)}.`],
          sense: "In this simple gas a single shock can never get it above 6, however hard you push.",
          // Markers every meter in the still air. Each one is caught by the front and then rides along at u.
          proof: () => { let n = 0; const T = 20, from = u * T, to = V * T; for (let x = 0.5; x < to; x += 1) if (x + u * (T - x / V) >= from) n++; return n / (to - from); },
        });
      }
      if (level === 2) {
        const u = 10 * r.int(4, 90), exact = front(u), V = Math.round(exact);
        if (r.chance(0.45)) {
          const extra = (AIR * V * u) / 1000;
          return either(r, "kPa", "How many kilograms does each square meter of the front take in every second, and what speed do they get?", {
            question: `${who} at ${u} m/s, and the front runs ahead at ${num(V)} m/s. A cubic meter of the still air has a mass of ${AIR} kg. How far above the pressure of the still air is the pressure behind the front, in thousands of N/m² (kPa)?`,
            right: { value: extra, why: `Each second, ${AIR} × ${num(V)} = ${num(AIR * V, 4)} kg of air per square meter is brought up to ${u} m/s. That takes ${num(AIR * V, 4)} × ${u} = ${long(extra * 1000)} N, or ${num(round(extra, 3))} kPa.` },
            wrong: wrongs(
              [(AIR * u * u) / 1000, `You let the ${what} sweep up only the ${u} m it moves itself. But the front runs ahead and takes in ${num(V)} m of air every second.`, "sides-mixed", [`${AIR} × ${u}² = ${long(AIR * u * u)} N`, `${num(round((AIR * u * u) / 1000, 3))} kPa`]],
              [(AIR * V * V) / 1000, `You gave the air the speed of the front, but the air itself only moves at ${u} m/s.`, "sides-mixed", [`${AIR} × ${num(V)}² = ${long(AIR * V * V)} N`, `${num((AIR * V * V) / 1000)} kPa`]],
              [extra + 100, "You added the pressure that was there before, but the question only asks for the extra part.", "stopped-early", [`${long(extra)} + 100 = ${long(extra + 100)} kPa`]],
            ),
            solution: ["Pressure is the force on each square meter, and force is the momentum given each second.", `In one second the front runs over ${num(V)} m. For each square meter that's ${AIR} × ${num(V)} = ${num(AIR * V, 4)} kg of air.`, `All of it goes from rest to ${u} m/s, so in that second it gets ${num(AIR * V, 4)} × ${u} = ${long(extra * 1000)} kg·m/s of momentum.`, `So the extra pressure is ${long(extra * 1000)} N/m², or ${num(round(extra, 3))} kPa.`],
            sense: `The still air is at about 100 kPa, so the pressure behind the front is ${num(round(1 + extra / 100, 3))} times as high as before.`,
            // From the energy account alone: P u = ½ ρ V u² + 2.5 P (V − u) − 2.5 p V.
            proof: () => { const p = (AIR * 340 * 340) / 1.4, P = (0.5 * AIR * exact * u * u - 2.5 * p * exact) / (u - 2.5 * (exact - u)); return (P - p) / 1000; },
          });
        }
        return either(r, "m/s", "The three counts give V² = c² + 1.2 u V. V is on both sides, so this is a quadratic equation.", {
          question: `${who} at ${u} m/s. Sound in the still air goes at 340 m/s. How fast does the shock front run ahead?`,
          right: { value: V, why: `V² = c² + 1.2 u V with c = 340 and u = ${u}. So V = 0.6 × ${u} + √((0.6 × ${u})² + 340²) = ${num(V)} m/s.` },
          wrong: wrongs(
            [340 + 1.2 * u, `That's how fast a wave crest travels where the air already moves at ${u} m/s. The front runs into still air, so it's slower than that.`, "sides-mixed", [`340 + 1.2 × ${u} = ${num(340 + 1.2 * u)}`]],
            [340, "That's the speed of a weak sound. A strong push makes a front that outruns it.", "one-speed", ["Sound goes at 340 m/s."]],
            [Math.sqrt(340 ** 2 + 1.2 * u * u), `On the right side you put in ${u} for V. But V is the speed of the front, and we don't know it yet.`, "sides-mixed", [`√(340² + 1.2 × ${u}²) = ${num(Math.sqrt(340 ** 2 + 1.2 * u * u))}`]],
            [340 + 0.6 * u, `You left out the square of 0.6 × ${u} under the root.`, "one-part-only", [`0.6 × ${u} + 340 = ${num(340 + 0.6 * u)}`]],
          ),
          solution: [`The rule is V² = c² + 1.2 u V. With our numbers that's V² − ${num(1.2 * u)} V − 340² = 0.`, `Half of ${num(1.2 * u)} is ${num(0.6 * u)}. So V = ${num(0.6 * u)} + √(${num(0.6 * u)}² + 340²).`, `The root is ${long(Math.hypot(0.6 * u, 340))}, and V = ${num(0.6 * u)} + ${long(Math.hypot(0.6 * u, 340))} = ${num(V)} m/s.`],
          sense: "It's faster than sound and faster than what pushes it, as it has to be.",
          // Back to the energy account, with the pressure from the momentum account.
          proof: () => { const p = (AIR * 340 * 340) / 1.4; return solve((x) => { const P = p + AIR * x * u; return P * u - (0.5 * AIR * x * u * u + 2.5 * P * (x - u) - 2.5 * p * x); }, u + 1, 5000); },
        });
      }
      if (r.chance(0.6)) {
        const u = 10 * r.int(12, 80), V = Math.round(front(u, sqrt((1.4 * STILL) / AIR))), P = STILL + AIR * V * u, work = (P * u) / (AIR * V), motion = 0.5 * u * u, warm = (work - motion) / 718;
        return either(r, "degrees", "Take one second and one square meter. The work done by the whole pressure, minus the kinetic energy, is heat.", {
          question: `${who} at ${u} m/s, and the front runs at ${num(V)} m/s. The still air is at 100,000 N/m² and has ${AIR} kg in each cubic meter. It takes 718 J to warm a kilogram of air by one degree when it can't expand. How many degrees hotter is the air behind the front?`,
          right: { value: warm, why: `Every kilogram gets ${long(work)} J of work. Its motion takes ½ × ${u}² = ${num(motion)} J, and the other ${long(work - motion)} J warm it by ${num(warm)} degrees.` },
          wrong: wrongs(
            [work / 718, "You let all the work become heat, but part of it went into the motion of the air.", "one-part-only", [`${long(work)} / 718 = ${num(work / 718)}`]],
            [motion / 718, `You left out the pressure that was there before. The ${what} has to push against that as well, and that work counts too.`, "one-part-only", [`${long(AIR * V * u)} × ${u} / ${num(AIR * V, 4)} = ${num(u * u)} J, minus ${num(motion)} J`, `${num(motion)} / 718 = ${num(motion / 718)}`]],
            [(work + motion) / 718, "You added the kinetic energy. It comes out of the work, so it has to be subtracted.", "upside-down", [`(${long(work)} + ${num(motion)}) / 718 = ${num((work + motion) / 718)}`]],
          ),
          solution: [
            `Momentum: the extra pressure is ${AIR} × ${num(V)} × ${u} = ${long(P - STILL)} N/m². With the 100,000 that was already there, the ${what} pushes with ${long(P)} N on each square meter.`,
            `Energy: it moves ${u} m in one second, so it does ${long(P)} × ${u} = ${long(P * u)} J of work.`,
            `That work goes into the ${AIR} × ${num(V)} = ${num(AIR * V, 4)} kg of air that got swept up, which makes ${long(work)} J for each kilogram.`,
            `Motion takes ½ × ${u}² = ${num(motion)} J of that, and the ${long(work - motion)} J left over are heat.`,
            `${long(work - motion)} / 718 = ${num(warm)} degrees.`,
          ],
          sense: `Squeezed gently to the same density, the air would only warm by ${num(290.4 * ((V / (V - u)) ** 0.4 - 1))} degrees. The rest is the price of the sudden jump.`,
          // The gas law: temperature goes as pressure divided by density.
          proof: () => { const before = STILL / (AIR * 287), after = (P / (AIR * 287)) * ((V - u) / V); return after - before; },
        });
      }
      const u = r.pick([0.5, 1, 2, 4, 5, 10, 20, 25, 40, 50]), [gas, D] = r.pick([["air", 2e-5], ["air", 2e-5], ["helium", 1.2e-4], ["thin air high up", 1e-4], ["carbon dioxide", 1.1e-5]] as const), thick = D / (1.2 * u) * 1e6;
      return either(r, "µm", "The back of the front gains on its foot by 1.2 u, and wandering molecules need a time δ²/D. The front settles where the two times are equal.", {
        question: `In ${gas}, the wandering of the molecules has D = ${num(D * 1e6)} × 10⁻⁶ m²/s. A weak shock runs through it, and the gas behind it moves at ${num(u)} m/s. Roughly how thick does the front get, in millionths of a meter (µm)?`,
        right: { value: thick, why: `The two times are equal when δ = D/(1.2 u) = ${num(D * 1e6)} × 10⁻⁶ / ${num(1.2 * u)}, which is ${num(thick)} µm.` },
        wrong: wrongs(
          [D * 1.2 * u * 1e6, "You multiplied by the speed. A stronger wave steepens faster, so its front has to get thinner.", "upside-down", [`${num(D * 1e6)} × ${num(1.2 * u)} = ${num(D * 1.2 * u * 1e6)}`]],
          [sqrt(D / (1.2 * u)) * 1e6, "You took a root as well. But with δ² on one side and δ on the other, a single δ is left, so there's no root to take.", "square-or-root", [`√(${num(D * 1e6)} × 10⁻⁶ / ${num(1.2 * u)}) = ${num(sqrt(D / (1.2 * u)))} m`, `${num(sqrt(D / (1.2 * u)) * 1e6)} µm`]],
          [(D / (1.2 * (340 + u))) * 1e6, "You used the speed of the whole wave. What makes the front thinner is only how much faster its back is than its foot.", "one-speed", [`${num(D * 1e6)} / (1.2 × ${num(340 + u)}) = ${num((D / (1.2 * (340 + u))) * 1e6)}`]],
        ),
        solution: ["Call the thickness δ. The back of the front is 1.2 u faster than its foot, so it would close the gap in a time δ/(1.2 u).", "Wandering molecules blur it again. To get across a distance δ they need about δ²/D.", "The front settles where the two are equal: δ²/D = δ/(1.2 u), so δ = D/(1.2 u).", `${num(D * 1e6)} × 10⁻⁶ / (1.2 × ${num(u)}) = ${num(thick)} × 10⁻⁶ m.`],
        sense: "Push the gas twice as fast and the front is half as thick. In a very strong shock it shrinks to a few times the distance a molecule flies between collisions, and it can't get thinner than that.",
        // Start with a thick front. As long as the crest closes it faster than wandering spreads it, let it shrink.
        proof: () => { let d = 1; while (d / (1.2 * u) < (d * d) / D) d *= 0.9999; return d * 1e6; },
      });
    },
  },
  {
    id: "water-step", name: "A step that runs through water",
    spot: "The water is shallow on one side and deep on the other, with a steep step in between, like a bore in a river, a surge in a channel or the ring in a sink.",
    teach: [
      "Push a big broom through a layer of dry leaves. A pile builds up in front of the broom, and the edge of the pile runs ahead of it, because new leaves keep joining at the front. The step in water is the edge of a pile like that. The water behind it follows more slowly than the step itself.",
      "Count the water in one second. The step runs over a strip of still water with length V and depth h. Afterward the same water is H deep, so it takes up less length. If it's three times as deep, it only needs a third of the length. The other two thirds are how far the back end of the strip has moved, so u = V (1 − h/H).",
      "What drives it? Deep water presses harder than shallow water, and it presses on a taller wall, so its push grows with the square of the depth. The difference between the two pushes brings the swept-up water up to speed. That gives V² = g H (H + h)/(2h).",
      "Look at the two ends of the rule. For a tiny step H is nearly equal to h, and it moves at √(g h), like any long wave in shallow water. A high step moves faster than that, and some energy is left over, which goes into foam.",
    ],
    plan: [
      "Name the two depths: h is the still water ahead, and H is the deeper water behind the step.",
      "For the speed of the step, use V² = g H (H + h)/(2h). Work out the right side, then take the root.",
      "For the speed of the water behind it, use u = V (1 − h/H). That's always less than V.",
      "If the step stands still and the water streams through it, imagine floating along with the thin stream. Then V is the speed at which that stream comes in.",
      "Check that V is larger than √(g h) and u is smaller than V.",
    ],
    say: {
      ask: "A tidal bore can run up a river faster than people can run. Does the water itself come up the river that fast?",
      points: ["The step and the water have different speeds", "The step moves on because new water keeps joining it", "The water just gets deeper and moves a shorter distance", "The deeper it is behind, compared with ahead, the closer the two speeds are"],
      model: "No. What moves that fast is the step, the place where shallow water turns into deep water. It moves on because new water keeps joining it, like the end of a line of cars. The water itself gets lifted and is carried along more slowly. If it's twice as deep behind, it follows at half the speed of the step, and if it's three times as deep, at two thirds. So the deeper it is behind, the closer the two speeds get.",
    },
    see: {
      demo: { plot: "waterdepth" },
      guess: "On the curve for shallow water, √(g h), read off the speed of small waves over 10 m of water and over 20 m. Now think of a step ten times as high as the one in the lesson, with 10 m of still water ahead and 20 m behind. It runs at 17 m/s, and the water behind it follows at 8.6. Can a small wave ahead get away from the step? Can one behind it catch up?",
      saw: "Ahead, a small wave does 9.9 m/s, so the step runs over it. Behind, it does 14, and it rides on water that's moving forward at 8.6, which makes 22.6 m/s, so it catches up. Whatever is near the step ends up in it, from both sides, and that's why it stays steep.",
    },
    step: "Count the water in the step",
    before: { lesson: "momentum", what: "why force is the momentum given each second" },
    make: (r, level): Made | null => {
      const [where, depths, widths] = r.pick([["A bore runs up a river", [0.8, 1, 1.2, 1.5, 2], [20, 40, 50, 80, 100]], ["A gate opens, and a step of water runs along a channel", [0.2, 0.3, 0.4, 0.5, 0.6], [2, 3, 4, 5]], ["After heavy rain, a step of water runs through a storm drain", [0.1, 0.2, 0.25, 0.3], [1, 2, 3]], ["In a laboratory, a step of water runs through a long tank", [0.05, 0.1, 0.15, 0.2], [0.5, 1, 1.5, 2]]] as const), h = r.pick(depths), k = r.pick([1.5, 2, 2.5, 3, 4]), H = round(h * k, 4), V = sqrt((g * H * (H + h)) / (2 * h)), u = V * (1 - h / H);
      if (level === 1) {
        const shown = round(V, 3), water = shown * (1 - h / H);
        if (r.chance(0.35)) {
          const w = r.pick(widths), kilo = 1000 * shown * h * w;
          return either(r, "kg", "How long is the strip of still water that the step runs over in one second?", {
            question: `${where} at ${num(shown)} m/s. Ahead of it the water is still and ${num(h)} m deep, and behind it the water is ${num(H)} m deep. The step is ${w} m wide. How many kilograms of water does it swallow each second? A cubic meter has a mass of 1,000 kg.`,
            right: { value: kilo, why: `In one second it runs over ${num(shown)} m of still water that's ${num(h)} m deep and ${w} m wide. That's ${long(shown * h * w)} m³, or ${num(kilo)} kg.` },
            wrong: wrongs(
              [1000 * shown * H * w, `You used the depth behind the step. But what it swallows is the still water ahead, which is ${num(h)} m deep.`, "sides-mixed", [`${num(shown)} × ${num(H)} × ${w} = ${long(shown * H * w)} m³, or ${num(1000 * shown * H * w)} kg`]],
              [1000 * shown * (H - h) * w, "You used the height of the step, but it swallows the still water over its whole depth.", "sides-mixed", [`${num(shown)} × ${num(round(H - h, 4))} × ${w} = ${long(shown * (H - h) * w)} m³, or ${num(1000 * shown * (H - h) * w)} kg`]],
              w !== 1 && [1000 * shown * h, `That's for each meter of width, and the step is ${w} m wide.`, "one-part-only", [`${num(shown)} × ${num(h)} = ${long(shown * h)} m³, or ${num(1000 * shown * h)} kg`]],
              w === 1 && [1000 * h, "You left out the speed. A faster step runs over more water in a second.", "one-part-only", [`1,000 × ${num(h)} = ${num(1000 * h)} kg`]],
            ),
            solution: [`In one second the step runs over a strip ${num(shown)} m long.`, `The water there was ${num(h)} m deep and ${w} m wide, so that's ${num(shown)} × ${num(h)} × ${w} = ${long(shown * h * w)} m³.`, `At 1,000 kg for each cubic meter, that's ${num(kilo)} kg every second.`],
            sense: "Behind the step, the same water is deeper and takes up less length.",
            proof: () => 1000 * (shown - water) * H * w,
          });
        }
        return either(r, "m/s", "It's the same water before and after, so V h = (V − u) H.", {
          question: `${where} at ${num(shown)} m/s. Ahead of it the water is still and ${num(h)} m deep, and behind it the water is ${num(H)} m deep. How fast does the water behind the step move?`,
          right: { value: water, why: `The strip of ${num(shown)} m gets packed into ${num(h)}/${num(H)} of its length. So the water moves ${num(shown)} × (1 − ${num(h)}/${num(H)}) = ${num(water)} m in one second.` },
          wrong: wrongs(
            [shown, "That's the speed of the step. The water gets lifted and is carried along more slowly.", "sides-mixed", ["The water moves with the step."]],
            [(shown * h) / H, `That's the length of the strip afterward, or how far the water falls behind the step each second. The rest of the ${num(shown)} m is how far it has moved.`, "stopped-early", [`${num(shown)} × ${num(h)} / ${num(H)} = ${num((shown * h) / H)}`]],
            [(shown * H) / h, "The fraction is upside down. The water can't be faster than the step.", "upside-down", [`${num(shown)} × ${num(H)} / ${num(h)} = ${num((shown * H) / h)}`]],
          ),
          solution: [`In one second the step runs over ${num(shown)} m of still water, ${num(h)} m deep.`, `Afterward this water is ${num(H)} m deep, so it only needs ${num(h)}/${num(H)} of the length, which is ${num((shown * h) / H)} m.`, `The front end of that water is at the step, ${num(shown)} m from the start. So its back end has moved ${num(shown)} − ${num((shown * h) / H)} = ${num(water)} m in that second.`],
          sense: "It's slower than the step, as it always is.",
          // Count the water: what is there after one second must be what was there before.
          proof: () => solve((x) => (shown - x) * H - shown * h, 0, shown),
        });
      }
      if (level === 2) {
        const water = r.chance(0.35);
        return either(r, "m/s", water ? "First get the speed of the step from V² = g H (H + h)/(2h), then use u = V (1 − h/H)." : "V² = g H (H + h)/(2h). The small h is the still water ahead.", {
          question: `${where}. Ahead of the step the water is still and ${num(h)} m deep, and behind it the water is ${num(H)} m deep. How fast ${water ? "does the water behind the step move" : "does the step run"}? Use g = 9.8.`,
          right: { value: water ? u : V, why: `V² = 9.8 × ${num(H)} × ${num(round(H + h, 4))} / ${num(2 * h)} = ${num(V * V)}, so V = ${water ? long(V) : num(V)} m/s.${water ? ` The water follows at ${long(V)} × (1 − ${num(h)}/${num(H)}) = ${num(u)} m/s.` : ""}` },
          wrong: wrongs(
            water ? [V, "That's the speed of the step. The water behind it is slower.", "sides-mixed", [`√${num(V * V)} = ${num(V)}`]] : [u, "That's the speed of the water behind the step. The step itself is faster.", "sides-mixed", [`${long(V)} × (1 − ${num(h)}/${num(H)}) = ${num(u)}`]],
            !water && [sqrt((g * h * (H + h)) / (2 * H)), "You swapped the two depths. The deep water behind goes on top, and the shallow water ahead goes on the bottom.", "sides-mixed", [`√(9.8 × ${num(h)} × ${num(round(H + h, 4))} / ${num(2 * H)}) = ${num(sqrt((g * h * (H + h)) / (2 * H)))}`]],
            !water && [V * V, "That's V², so you still have to take the root.", "square-or-root", [`9.8 × ${num(H)} × ${num(round(H + h, 4))} / ${num(2 * h)} = ${num(V * V)}`]],
            [sqrt(g * h), "That's how fast a small wave runs in the still water. A high step is faster.", "one-speed", [`√(9.8 × ${num(h)}) = ${num(sqrt(g * h))}`]],
            water && [(V * h) / H, "That's how far the water falls behind the step each second. Subtract it from V.", "stopped-early", [`${long(V)} × ${num(h)} / ${num(H)} = ${num((V * h) / H)}`]],
          ),
          solution: ["Counting matter and momentum gives V² = g H (H + h)/(2h).", `Behind the step H = ${num(H)} m, and ahead h = ${num(h)} m, so V² = 9.8 × ${num(H)} × ${num(round(H + h, 4))} / ${num(2 * h)} = ${num(V * V)}.`, `The root is ${water ? long(V) : num(V)} m/s, and that's the speed of the step.`, ...(water ? [`The water only keeps h/H of its length, so it follows at ${long(V)} × (1 − ${num(h)}/${num(H)}) = ${num(u)} m/s.`] : [])],
          sense: `A small wave in the still water would run at √(g h) = ${num(sqrt(g * h))} m/s. The step is faster, so no ripple can run ahead to announce it.`,
          // Ride along with the step: the momentum that streams in and the push of the water must balance.
          proof: () => { const x = solve((q) => stepBalance(q, h, H), 0.01, 60); return water ? x - (x * h) / H : x; },
        });
      }
      const inflow = r.pick([2, 2.5, 3, 4, 5, 6, 8, 10]), thin = r.pick([0.05, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6]), after = -thin / 2 + sqrt(thin * thin / 4 + (2 * thin * inflow * inflow) / g);
      if (inflow < 1.6 * sqrt(g * thin) || after / thin > 12) return null;
      const place = r.pick(["Below a dam, water shoots", "Under a sluice gate, water shoots", "At the foot of a spillway, water shoots"]), out = (inflow * thin) / after;
      if (r.chance(0.55)) return either(r, "m", "Imagine floating along with the incoming stream. Then V in the rule is the speed of that stream, and H is what you're looking for.", {
        question: `${place} along the ground in a thin sheet, ${num(thin)} m deep, at ${num(inflow)} m/s. A little farther on it jumps up into a deep, slow stream, and this step stands still. How deep is the water behind it? Use g = 9.8.`,
        right: { value: after, why: `Seen from the stream, the step runs at V = ${num(inflow)} m/s. So ${num(inflow)}² = 9.8 × H (H + ${num(thin)}) / ${num(2 * thin)}, and that gives H = ${num(after)} m.` },
        wrong: wrongs(
          [sqrt((2 * thin * inflow * inflow) / g), `You dropped the ${num(thin)} in H + h. For a very high step that's nearly right, but here it does count.`, "one-part-only", [`√(2 × ${num(thin)} × ${num(inflow)}² / 9.8) = ${num(sqrt((2 * thin * inflow * inflow) / g))}`]],
          [after - thin, "That's how high the step is. The question asks for the whole depth behind it.", "stopped-early", [`${long(after)} − ${num(thin)} = ${num(after - thin)}`]],
          [thin + (inflow * inflow) / (2 * g), "You let all of the motion turn into height. But some of the energy is lost in the foam, and the water is still moving afterward.", "one-part-only", [`${num(thin)} + ${num(inflow)}² / 19.6 = ${num(thin + (inflow * inflow) / (2 * g))}`]],
          [(inflow * inflow) / g, "You used v² = g h, the rule for small waves. That's the depth where they'd be just as fast as the sheet. A high step isn't a small wave.", "one-speed", [`${num(inflow)}² / 9.8 = ${num((inflow * inflow) / g)}`]],
        ),
        solution: [
          "A step running through still water and water running through a step that stands still are the same thing, seen from two sides. So the rule for V holds, with the speed of the incoming sheet.",
          `V² = g H (H + h)/(2h): ${num(inflow * inflow)} = 9.8 × H (H + ${num(thin)}) / ${num(2 * thin)}.`,
          `So H² + ${num(thin)} H = ${num(2 * thin)} × ${num(inflow * inflow)} / 9.8 = ${long((2 * thin * inflow * inflow) / g)}.`,
          `That's a quadratic equation, and H = −${num(thin / 2)} + √(${num(thin / 2)}² + ${long((2 * thin * inflow * inflow) / g)}) = ${num(after)} m.`,
        ],
        sense: `Behind the step the water moves at only ${num(out)} m/s. Engineers build steps like this on purpose, so that the water loses its force before it reaches the riverbed.`,
        proof: () => solve((q) => stepBalance(inflow, thin, q), thin * 1.02, 30),
      });
      const HH = round(after, 2), lost = (g * (HH - thin) ** 3) / (4 * thin * HH), vin = sqrt((g * HH * (HH + thin)) / (2 * thin));
      return either(r, "J", "From the lesson, each kilogram loses g (H − h)³/(4 h H).", {
        question: `${place} along the ground in a sheet ${num(thin)} m deep, and jumps up in a standing step to a depth of ${num(HH)} m. How many joules does each kilogram of water lose in the foam of the step? Use g = 9.8.`,
        right: { value: lost, why: `The step is ${num(round(HH - thin, 4))} m high, so the loss is 9.8 × ${num(round(HH - thin, 4))}³ / (4 × ${num(thin)} × ${num(HH)}) = ${num(lost)} J.` },
        wrong: wrongs(
          [g * (HH - thin), "That's what it takes to lift a kilogram by the height of the step. But that energy isn't lost, because it's stored in the height.", "one-part-only", [`9.8 × ${num(round(HH - thin, 4))} = ${num(g * (HH - thin))}`]],
          [(g * (HH - thin) ** 2) / (4 * thin * HH), "You squared the height of the step, but the rule has its cube. That's why a low step loses almost nothing and a high one so much.", "square-or-root", [`9.8 × ${num(round(HH - thin, 4))}² / (4 × ${num(thin)} × ${num(HH)}) = ${num((g * (HH - thin) ** 2) / (4 * thin * HH))}`]],
          [(vin * vin) / 2, `That's all the kinetic energy that comes in, at ${long(vin)} m/s. Part of it goes into height, and part of it stays in the moving water.`, "one-part-only", [`½ × ${long(vin)}² = ${num(round((vin * vin) / 2, 3))}`]],
        ),
        solution: [`The step is ${num(HH)} − ${num(thin)} = ${num(round(HH - thin, 4))} m high.`, `Its cube is ${long((HH - thin) ** 3)}, and 9.8 times that is ${long(g * (HH - thin) ** 3)}.`, `On the bottom we have 4 × ${num(thin)} × ${num(HH)} = ${long(4 * thin * HH)}.`, `So each kilogram loses ${long(g * (HH - thin) ** 3)} / ${long(4 * thin * HH)} = ${num(lost)} J.`],
        sense: `Each kilogram comes in with ${num(round((vin * vin) / 2, 3))} J of kinetic energy, so ${num((200 * lost) / (vin * vin), 2)} percent of that is lost.`,
        // Follow one kilogram at the surface: motion and height before, less motion and height after.
        proof: () => { const x = solve((q) => stepBalance(q, thin, HH), 0.01, 90), y = (x * thin) / HH; return (x * x) / 2 + g * thin - ((y * y) / 2 + g * HH); },
      });
    },
  },
  {
    id: "quake-delay", name: "How far away was the earthquake?",
    spot: "Two waves start together and travel at different speeds. You know the gap between them, or you're asked for it.",
    teach: [
      "When lightning strikes, you count the seconds until the thunder, and every three seconds mean one kilometer. You don't need to know when the lightning struck. The light gets to you practically at once, so the gap tells you the distance.",
      "An earthquake works the same way, except that both messengers take their time. The squeeze wave P does 6 km a second and the shear wave S only 3.5. So for the first kilometer, P needs 0.167 seconds and S needs 0.286. That puts S 0.119 seconds behind. After two kilometers it's twice that, and so on, because every kilometer adds the same bit.",
      "So measure the gap and ask how many of those bits fit into it. A gap of 12 seconds holds about 100 of them, so the earthquake was 100 km away.",
      "One station gives you a distance but no direction, so all you can do is draw a circle around it. With three stations you have three circles, and they meet in one place.",
    ],
    see: {
      demo: { plot: "quakeclock" },
      guess: "Read off how much later the shake comes at 200 km, and then guess it for 400 km. Will it be twice as much? After that, raise the Poisson's ratio of the rock, which means the rock gives way more easily when you change its shape. Which of the two waves does that slow down?",
      saw: "At 200 km the shake is 24 seconds late, and at 400 km it's 49. The gap grows in step with the distance. With a higher ratio only the shake gets slower, so the gap grows. If you could go all the way to a liquid, the shake wouldn't arrive at all.",
    },
    plan: [
      "Work out how long each wave needs for one kilometer, which is 1 divided by its speed.",
      "Subtract the two. That's how much each kilometer adds to the gap.",
      "Divide the measured gap by it, and you have the distance in kilometers.",
      "If the question asks for a time, use the distance once more: time = distance / speed.",
      "To check, put the distance back in and see whether the two travel times differ by the gap.",
    ],
    say: {
      ask: "How can a station know how far away an earthquake was if nobody told it when the ground began to shake?",
      points: ["Two kinds of wave start at the same moment", "One is faster, so it arrives first", "The farther they travel, the more the slow one falls behind", "So the gap between them tells you the distance"],
      model: "The earthquake sends out two waves at the same moment, a fast one and a slow one. It's like two runners who start together. The longer the track, the farther the slow one falls behind. I know both speeds, so I know how much each kilometer adds to the gap, about an eighth of a second. The station measures the gap and divides. It doesn't need to know when the waves started.",
    },
    step: "X-rays of the Earth",
    before: { lesson: "describing-motion", what: "distance, speed and time, and how to get one of them from the other two" },
    make: (r, level): Made | null => {
      const [rock, p, s] = r.pick([["rock near the surface", 6, 3.5], ["hard granite", 5.8, 3.3], ["old, hard rock", 6.2, 3.6], ["loose sandstone", 4, 2.2], ["deep rock", 8, 4.5], ["limestone", 5, 2.8], ["basalt", 6.4, 3.6]] as const), each = 1 / s - 1 / p;
      /** Lets both waves run in small steps until the slow one has covered the distance, and gives the two arrivals. */
      const race = (d: number) => { let tp = 0, ts = 0, a = 0, b = 0; const dt = d / s / 20000; for (let i = 0; b < d; i++) { a += p * dt; b += s * dt; if (a < d) tp = i * dt; ts = i * dt; } return [tp, ts]; };
      if (level === 1) {
        const d = r.pick([20, 30, 40, 50, 60, 80, 90, 100, 120, 150, 180, 200, 250, 300]), gap = d * each;
        return either(r, "seconds", "Work out both travel times and subtract.", {
          question: `In ${rock}, squeeze waves go at ${p} km/s and shear waves at ${s} km/s. An earthquake happens ${d} km away. How long after the first wave does the second one arrive?`,
          right: { value: gap, why: `The squeeze wave takes ${d}/${p} = ${three(d / p)} s and the shear wave ${d}/${s} = ${three(d / s)} s. The gap is ${num(gap)} s.` },
          wrong: wrongs(
            [d / s, "That's the whole trip of the shear wave. By the time it arrives, the first wave has been there for a while.", "stopped-early", [`${d} / ${s} = ${three(d / s)}`]],
            [d / (p - s), "You subtracted the speeds and then divided. It's the travel times that you have to subtract.", "gap-is-not-travel", [`${d} / (${p} − ${s}) = ${num(d / (p - s))}`]],
            [each, `That's the gap after one kilometer, but the waves have traveled ${d} km.`, "stopped-early", [`1/${s} − 1/${p} = ${long(each)}`]],
            [d / p, "That's when the first wave arrives, counted from the earthquake.", "stopped-early", [`${d} / ${p} = ${three(d / p)}`]],
          ),
          solution: ["Both waves start at the same moment and travel the same distance.", `The squeeze wave takes ${d} / ${p} = ${num(d / p, 4)} s, and the shear wave takes ${d} / ${s} = ${num(d / s, 4)} s.`, `So the second one comes ${num(d / s, 4)} − ${num(d / p, 4)} = ${three(gap)} s after the first.`],
          sense: `That's ${long(each)} s for each kilometer, so from twice as far away the gap would be twice as long.`,
          proof: () => { const [a, b] = race(d); return b - a; },
        });
      }
      if (level === 2) {
        const gap = r.pick([4, 5, 6, 8, 9, 10, 12, 14, 15, 18, 20, 25, 30, 35, 40]), d = gap / each;
        if (d > 700) return null;
        return either(r, "km", "How far behind is the slow wave after one kilometer? How many times does that fit into the gap?", {
          question: `At a station in ${rock}, the shear wave of an earthquake comes ${gap} seconds after the squeeze wave. Squeeze waves go at ${p} km/s there and shear waves at ${s} km/s. How far away was the earthquake?`,
          right: { value: d, why: `Each kilometer adds 1/${s} − 1/${p} = ${long(each)} s to the gap, so the distance is ${gap} / ${long(each)} = ${way(d)} km.` },
          wrong: wrongs(
            [gap * s, `You let the shear wave travel for ${gap} s, but it traveled for much longer. The ${gap} s only began when the first wave arrived.`, "gap-is-not-travel", [`${gap} × ${s} = ${num(gap * s)}`]],
            [gap * p, `You let the squeeze wave travel for ${gap} s. But the clock didn't start at the earthquake. It started when this wave arrived.`, "gap-is-not-travel", [`${gap} × ${p} = ${num(gap * p)}`]],
            [gap * (p - s), "You multiplied the gap by the difference of the speeds. That's how far apart two waves are after that time, not how far away the earthquake was.", "gap-is-not-travel", [`${gap} × (${p} − ${s}) = ${num(gap * (p - s))}`]],
            [gap * each, "You multiplied. We want to know how many kilometers fit into the gap, so divide.", "upside-down", [`${gap} × ${long(each)} = ${three(gap * each)}`]],
          ),
          solution: [`For one kilometer, the squeeze wave needs 1/${p} = ${long(1 / p)} s and the shear wave 1/${s} = ${long(1 / s)} s.`, `So with every kilometer the shear wave falls ${long(each)} s farther behind.`, `To fill a gap of ${gap} s it takes ${gap} / ${long(each)} = ${way(d)} km.`],
          sense: `Put it back in. The slow wave takes ${num(d / s)} s and the fast one ${num(d / p)} s, and the difference is ${gap} s.`,
          proof: () => solve((x) => { const [a, b] = [x / p, x / s]; return b - a - gap; }, 0, 5000),
        });
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const gap = r.pick([5, 6, 8, 10, 12, 15, 18, 20, 24, 30]), d = gap / each, tp = d / p;
        return either(r, "seconds", "First get the distance from the gap. Then work out how long the squeeze wave took to cover it.", {
          question: `In ${rock}, squeeze waves go at ${p} km/s and shear waves at ${s} km/s. A station feels the first wave, and ${gap} seconds later the second. How many seconds before the first wave arrived did the earthquake happen?`,
          right: { value: tp, why: `The gap means a distance of ${gap} / ${long(each)} = ${way(d)} km. The squeeze wave needs ${way(d)} / ${p} = ${three(tp)} s for that.` },
          wrong: wrongs(
            [d / s, "That's how long the second wave took, but the question counts from the first one.", "stopped-early", [`${way(d)} / ${s} = ${three(d / s)}`]],
            [gap, "The gap is the difference between the two trips. It isn't the length of either one.", "gap-is-not-travel", [`${gap} s earlier`]],
            [d, "That's the distance in kilometers. There's one step left: how long does the first wave need for it?", "stopped-early", [`${gap} / ${long(each)} = ${way(d)}`]],
          ),
          solution: [`Each kilometer puts the shear wave ${long(each)} s farther behind.`, `So the earthquake was ${gap} / ${long(each)} = ${way(d)} km away.`, `The squeeze wave covered that at ${p} km/s, which took ${way(d)} / ${p} = ${three(tp)} s.`, "So the earthquake happened that long before this wave arrived."],
          sense: "That means a single station can find out how far away the earthquake was and when it began. Only the direction is missing.",
          proof: () => solve((t) => (p * t) / s - t - gap, 0, 2000),
        });
      }
      if (kind === 1) {
        const near = r.pick([10, 15, 20, 30, 40]), city = r.pick([90, 100, 120, 150, 180, 200, 250]), wait = r.pick([3, 4, 5]), warn = city / s - near / p - wait;
        if (warn < 6) return null;
        return either(r, "seconds", "Count from the moment of the earthquake. When does the warning go out, and when does the shear wave reach the city?", {
          question: `An earthquake happens in ${rock}, where squeeze waves go at ${p} km/s and shear waves at ${s} km/s. A station ${near} km away feels the squeeze wave, computes for ${wait} seconds and then instantly warns a city by radio. The city is ${city} km from the earthquake. How long before the strong shear wave does the warning get there?`,
          right: { value: warn, why: `The shear wave takes ${city}/${s} = ${num(city / s)} s to reach the city. The warning goes out after ${near}/${p} + ${wait} = ${num(near / p + wait)} s. That leaves ${num(warn)} s.` },
          wrong: wrongs(
            [city / s, "That's how long the shear wave travels. But the station only notices the earthquake after a while, and that time is lost.", "one-part-only", [`${city} / ${s} = ${num(city / s)}`]],
            [city * each, "That's the gap between the two waves in the city. The warning comes by radio, which is faster than both.", "gap-is-not-travel", [`${city} / ${s} − ${city} / ${p} = ${num(city * each)}`]],
            [(city - near) / s - wait, "You let the shear wave start at the station, but it starts at the earthquake, at the same moment as the squeeze wave.", "gap-is-not-travel", [`(${city} − ${near}) / ${s} − ${wait} = ${num((city - near) / s - wait)}`]],
          ),
          solution: ["Count every time from the moment of the earthquake.", `The squeeze wave reaches the station after ${near} / ${p} = ${long(near / p)} s. With ${wait} s of computing, the warning goes out after ${long(near / p + wait)} s. The radio signal itself takes practically no time.`, `The shear wave reaches the city after ${city} / ${s} = ${long(city / s)} s.`, `So the warning is ahead by ${num(city / s, 4)} − ${num(near / p + wait, 4)} = ${num(warn)} s.`],
          sense: "That's not much, but it's enough to stop trains, open the doors of fire stations and get under a table. Japan and Mexico have systems like this.",
          proof: () => { const dt = 0.001; let t = 0, a = 0, b = 0, sent = -1, came = -1; while (came < 0) { t += dt; a += p * dt; b += s * dt; if (sent < 0 && a >= near) sent = t + wait; if (b >= city) came = t; } return came - sent; },
        });
      }
      const [t1, t2] = r.pick([[18, 15], [18, 14], [20, 16], [16, 13], [17, 14], [15, 12], [20, 15]] as const), v1 = (g * t1) / (4 * PI), v2 = (g * t2) / (4 * PI), late = r.pick([6, 9, 12, 15, 18, 20, 24]), km = (late * 3.6) / (1 / v2 - 1 / v1);
      if (km > 12000 || km < 500) return null;
      return either(r, "km", "It's the same puzzle as with the earthquake, with a fast and a slow messenger that start together. Stick to meters and seconds.", {
        question: `A storm far out at sea makes long and short waves at the same time. A long swell reaches your beach first. Its energy travels at ${num(v1)} m/s. After ${late} more hours, shorter waves arrive, and their energy travels at ${num(v2)} m/s. How far away was the storm?`,
        right: { value: (late * 3.6) / (1 / round(v2, 3) - 1 / round(v1, 3)), why: `Each kilometer adds 1,000/${num(v2)} − 1,000/${num(v1)} = ${long(1000 / round(v2, 3) - 1000 / round(v1, 3))} s to the gap. ${late} hours is ${num(late * 3600)} s, and that makes ${three((late * 3.6) / (1 / round(v2, 3) - 1 / round(v1, 3)))} km.` },
        wrong: wrongs(
          [late * 3.6 * v2, `You let the shorter waves travel for only ${late} hours. But they had already been traveling for a long time when the first swell arrived.`, "gap-is-not-travel", [`${num(late * 3600)} s × ${num(v2)} m/s = ${num(late * 3.6 * v2)} km`]],
          [late * 3.6 * v1, `You let the first swell travel for ${late} hours, but that time only began when it arrived.`, "gap-is-not-travel", [`${num(late * 3600)} s × ${num(v1)} m/s = ${num(late * 3.6 * v1)} km`]],
          [late / (1 / round(v2, 3) - 1 / round(v1, 3)), "You put in the hours without turning them into seconds.", "units-lost", [`${late} / (1/${num(v2)} − 1/${num(v1)}) = ${num(late / (1 / round(v2, 3) - 1 / round(v1, 3)))}`]],
        ),
        solution: [`For one kilometer the long swell needs 1,000 / ${num(v1)} = ${long(1000 / round(v1, 3))} s and the shorter waves ${long(1000 / round(v2, 3))} s.`, `So with each kilometer the shorter waves fall ${long(1000 / round(v2, 3) - 1000 / round(v1, 3))} s farther behind.`, `The gap is ${late} × 3,600 = ${num(late * 3600)} s.`, `${num(late * 3600)} / ${long(1000 / round(v2, 3) - 1000 / round(v1, 3))} = ${three((late * 3.6) / (1 / round(v2, 3) - 1 / round(v1, 3)))} km.`],
        sense: "People have used this to trace swell on the coast of California back to storms near Antarctica.",
        proof: () => { const a = round(v1, 3), b = round(v2, 3); return solve((x) => (1000 * x) / b - (1000 * x) / a - late * 3600, 0, 50000); },
      });
    },
  },
  {
    id: "shear-needs-shape", name: "What a wave tells you about the material", concept: true,
    spot: "You compare squeeze waves and shear waves: which material carries which, how each one shakes, and what it means when one of them doesn't arrive.",
    teach: [
      "Put a block of jelly on a plate, lay your hand flat on top and push it a little sideways. The block leans over, and when you let go, it swings back into shape. Now try the same with the water in a bowl. The water at the top slides along, and it doesn't come back.",
      "That springing back is exactly what a wave needs. In a squeeze wave the material is pressed together and springs apart again, and everything does that, whether it's rock, water or air. In a shear wave the material is bent sideways and has to spring back. Only something that keeps its shape can do that, so it takes a solid.",
      "That makes the shear wave a test. Send both kinds through something you can't look into. If both come out the other side, it's solid all the way. If only the squeeze wave gets through, there's something liquid in between. That's how we know what's 2,900 km under our feet, where nobody has ever been.",
      "There's one more difference. A squeeze wave shakes along its path, and there's only one way to do that. A shear wave shakes sideways, and there are two ways to do that, up and down or left and right. So it can be polarized, like light.",
    ],
    see: {
      demo: { plot: "quakeclock" },
      guess: "Raise the Poisson's ratio from 0.25 to 0.35, with the squeeze speed left at 6. The rock then pushes back less against a change of shape, but the squeeze wave is as fast as before. What happens to the speed of the shake?",
      saw: "It drops from 3.46 to 2.88 km/s, while the squeeze stays at 6. The less a material minds a change of shape, the slower the shear wave. At a ratio of 0.5, which is a liquid, its speed would be zero, so there's no such wave at all.",
    },
    plan: [
      "Ask which kind of wave it is. Does the material move along the path or across it?",
      "Ask what brings it back. Everything pushes back against squeezing, but only a solid pushes back against shear.",
      "If a wave is missing, compare it with the kind that did arrive. What stops one but not the other?",
      "For arrival times, remember that the squeeze wave is always the faster of the two.",
    ],
    say: {
      ask: "How can anybody claim that the Earth has a liquid core, if the deepest hole ever drilled only goes down 12 km?",
      points: ["Earthquakes send two kinds of wave through the Earth", "Shear waves need a material that springs back into shape, and liquids don't", "Squeeze waves cross the middle, but shear waves don't", "So the middle isn't empty, and part of it is liquid"],
      model: "Every strong earthquake sends two kinds of wave through the Earth. The squeeze waves come out on the other side, so there's something in the middle that carries them. The shear waves that would have to cross the middle don't get through. A shear wave bends the material sideways and needs it to spring back, and a liquid doesn't do that. So the middle isn't hollow, and it isn't solid all the way through. There's a liquid core in there.",
    },
    step: "Two kinds of wave in a solid",
    make: fromCases({
      1: [
        (r) => {
          const [no, kind] = r.pick([["The water in a lake", "a liquid"], ["A tank full of oil", "a liquid"], ["The air in a tunnel", "a gas"], ["Molten iron in a pot", "a liquid"]] as const), [a, b] = r.some(["A big block of granite", "A thick sheet of ice", "A long steel rail", "A thick block of rubber", "A tall concrete wall", "A block of stiff jelly"], 2);
          return {
            question: "Shear waves can't travel through one of these. Which one?",
            right: [no, `This is ${kind}. Change its shape, and nothing pulls it back.`],
            wrong: [[a, `It keeps its shape, so it springs back when it's bent. That's all a shear wave needs.${/rubber|jelly/.test(a) ? " Being soft only makes the wave slow." : ""}`, "shape-or-size"], [b, `This is a solid too.${/rubber|jelly/.test(b) ? " It's soft, so the wave is slow in it, but it does get through." : " It pushes back when it's bent, so it carries both kinds of wave."}`, "shape-or-size"]],
            solution: ["A shear wave moves the material sideways and bends it out of shape.", "For the wave to keep going, the material has to pull itself back into shape.", "Solids do that, even soft ones, but liquids and gases don't. So look for the one that takes on any shape you give it."],
            sense: "Try it with your finger. If you can stir it and it doesn't swing back, it doesn't carry shear waves.",
            because: "This one flows into whatever container you put it in. Something that flows doesn't care about its shape, so there's no force to drive this wave.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), [thing, how] = r.pick([["a long steel rod", "steel"], ["a long railway rail", "steel"], ["a long glass rod", "glass"], ["a long aluminum bar", "aluminum"]] as const);
          return {
            question: `${who} hits the end of ${thing} so that one blow both pushes it lengthwise and twists it. A friend at the far end feels both. What arrives first?`,
            right: ["The push along the length", `${capital(how)} resists being squeezed lengthwise more strongly than being twisted, and stiffer means faster.`],
            wrong: [["The twist, because it goes around and gets a better grip", "The twist is a shear wave. The stiffness against shear is lower, so it's slower.", "upside-down"], ["Both together, since it's the same material", "The density is the same, but there are two kinds of stiffness, and each wave has its own.", "one-speed"]],
            solution: ["The speed of a wave is √(stiffness/density).", "The density is the same for both. What differs is the stiffness against squeezing and against twisting.", "Solids like this are stiffer against squeezing, so the push arrives first and the twist comes after it."],
            sense: "It's just like the P wave and the S wave of an earthquake.",
            because: "Both start with the same blow, so they arrive in the order of their speeds. Make the bar longer and the gap between them grows, but the order stays the same.",
          };
        },
        {
          question: "Light can be polarized, but sound in air can't. Which wave in the ground can be polarized?",
          right: ["The shear wave, because it shakes sideways", "There are two sideways directions, up and down or left and right, and the wave can stick to one of them."],
          wrong: [["The squeeze wave, because it's the first to arrive", "It shakes along its own path. There's only one way to do that, so there's nothing to choose.", "shape-or-size"], ["Both of them, because the ground is solid", "The ground can carry both waves, but only the one that shakes sideways has a choice of direction.", "shape-or-size"]],
          solution: ["Polarized means that out of several possible directions of shaking, the wave sticks to one.", "The squeeze wave moves the ground back and forth along its path, and there's only that one line.", "The shear wave moves the ground across its path, and there are two independent directions for that."],
          sense: "A rope is the same. You can shake it up and down or left and right.",
          because: "Take the path as an axis and turn everything around it by a quarter turn. A squeeze wave looks the same as before. A shear wave that shook up and down now shakes left and right, so it had a direction you could turn.",
        },
        (r) => {
          const what = r.pick(["the glasses in a cupboard jump up and down", "a lamp hops on the table", "there's a short jolt from below"]), who = r.pick(PEOPLE);
          return {
            question: `An earthquake happens deep under a town. In ${who}'s house ${what}. Some seconds later everything sways strongly from side to side. Which wave was the first jolt?`,
            right: ["The squeeze wave, which shakes along its path", "It's the faster one. Here its path comes up from below, so it moves the ground up and down."],
            wrong: [["The shear wave, which shakes the ground up and down", "It comes second. And since it's coming from below and shakes across its path, it shakes sideways.", "upside-down"], ["A slow wave along the surface", "Those come last. The first jolt is always the squeeze wave.", "upside-down"]],
            solution: ["The squeeze wave is the faster of the two, so it arrives first.", "It comes from below and shakes the ground along its path, so the ground goes up and down.", "The shear wave comes later and shakes across its path. For a wave from below, that means from side to side."],
            sense: "The first jolt is a warning. The strong swaying comes after it, and that does much more damage to houses.",
            because: "The order is the same at every station on Earth, however far away the earthquake was. That's because the squeeze wave is always the faster one.",
          };
        },
      ],
      2: [
        (r) => {
          const [where, hidden] = r.pick([["Through a hill with old mines,", "a mine that has filled with water"], ["Under a volcano,", "a chamber of melted rock"], ["Under a big glacier,", "a lake between ice and rock"], ["Deep below a plain,", "a pocket of salt water in the rock"]] as const);
          return {
            question: `${where} scientists send waves from one side to the other. Squeeze waves arrive, a little late. Shear waves don't arrive at all, though they do if they pass beside this place. What is probably there?`,
            right: [capital(hidden), "Something in the way can be squeezed but doesn't spring back when it's bent out of shape. That's a liquid."],
            wrong: [["An empty cave", "Then the squeeze waves couldn't get across either, but they do.", "gone-means-empty"], ["Especially hard rock that swallows the shear waves", "Hard rock springs back very well, so it carries shear waves fast and far.", "shape-or-size"], ["Nothing special, because the shear waves were just too weak", "Beside this place they arrive after traveling just as far, so the distance isn't the reason.", "gone-means-empty"]],
            solution: ["The squeeze waves come through, so there's material along the whole path.", "The shear waves are stopped, so somewhere the material doesn't push back against a change of shape.", `That's a liquid, so it's probably ${hidden}.`],
            sense: "It also explains why the squeeze waves are late. They're slower in the liquid than in the solid around it.",
            because: "When a shear wave hits the edge of the liquid, it's reflected. Instruments on the near side record that echo, and it tells them how deep the edge is.",
          };
        },
        {
          question: "Someone objects: \"Shear waves just get too weak on the long trip through the Earth. That's why they're missing on the far side.\" What speaks against that?",
          right: ["On longer trips that miss the core, they do arrive", "So the distance isn't what stops the others."],
          wrong: [["Shear waves don't get weaker, however far they go", "They do get weaker, like all waves that spread out, but not so much that they vanish.", "one-part-only"], ["Nothing, because every wave gets weaker on a long trip", "Then they'd be missing on every long path, but it's only the paths through the core that are silent.", "gone-means-empty"]],
          solution: ["Test the claim. If distance were the reason, all distant stations would have to miss these waves.", "But they don't. Waves on paths that miss the core arrive clearly, some of them after even longer trips.", "Only the paths through the core are cut off, so the reason has to be in the core."],
          sense: "A good test changes only one thing. Here the distance is the same or greater, and only the core is missing from the path.",
          because: "If they just faded, stations farther and farther out would record them weaker and weaker. Instead they end at a sharp edge, like the edge of a shadow.",
        },
        (r) => {
          const deg1 = r.pick([110, 120, 130, 135]);
          return {
            question: `Squeeze waves are slower in the liquid core than in the rock around it. At stations about ${deg1} degrees around the globe from an earthquake, the ordinary P waves are missing. Why?`,
            right: ["The core bends them inward like a lens", "So they come out farther around. That leaves an empty ring between the waves that miss the core and the ones that cross it."],
            wrong: [["The core is hollow and swallows them", "They do come out again, on the far side of the globe.", "gone-means-empty"], ["Liquids don't carry squeeze waves", "Liquids carry them well. It's shear waves that they don't carry.", "shape-or-size"], ["They've become too weak by then", "Even farther around, near the opposite side, they're strong again. So distance isn't the reason.", "gone-means-empty"]],
            solution: ["Some P waves pass just outside the core. They come up about 100 degrees around the globe.", "The ones that hit the core slow down and are bent inward, like light in a glass ball. They come up more than 140 degrees around.", "In the ring between them no ordinary P wave arrives. It's in the shadow of the core."],
            sense: "Hold a round glass of water in the sunlight. In the middle of its shadow there's a bright patch, and on both sides of the patch it stays dark.",
            because: "If the speed were the same everywhere in the globe, all paths would be straight lines, and every station would get its wave. Only bending can leave a gap.",
          };
        },
        (r) => {
          const what = r.pick(["the sand under a harbor town", "the landfill under an airport", "the wet sand on a river bank"]);
          return {
            question: `During a strong earthquake, ${what} turns soft like a thick soup. The grains lose touch and float in the water between them. What happens to shear waves from below at that moment?`,
            right: ["They hardly get through the soup anymore", "The ground no longer springs back when it's bent, so it can't pass this wave on."],
            wrong: [["They get through faster, because there's water in the ground", "Water does nothing to pull the ground back into shape. The speed of shear waves drops toward zero.", "shape-or-size"], ["Nothing changes, since it's still the same sand", "It's the same grains, but they no longer hold on to each other, and that hold is what carries the wave.", "one-speed"]],
            solution: ["Firm sand keeps its shape because the grains press on each other and rub.", "Once they float, nothing pulls the sand back after a sideways push. It behaves like a liquid.", "A shear wave needs exactly that pull, so it's stopped."],
            sense: "Houses can then sink or tip over as if they stood in mud. Engineers test sandy ground by sending shear waves through it, because the faster they travel, the firmer the ground is.",
            because: "Put a brick on the soup and it sinks. Ground that has gotten too weak to hold up a brick can't spring back from a sideways push either.",
          };
        },
      ],
      3: [
        {
          question: "A faint shaking arrives on the far side of the Earth. It started as a shear wave and arrives as a shear wave, but its timing doesn't fit a shear wave for the whole trip. What happened?",
          right: ["It crossed the liquid as a squeeze wave and changed back", "At an edge, each kind of wave can make the other. In the liquid only the squeeze wave can go on."],
          wrong: [["The core is solid in one place, and it went through there", "Then its timing would fit a shear wave all the way, and it doesn't.", "one-part-only"], ["Shear waves can cross a liquid after all, only very slowly", "Nothing in a liquid pulls it back into shape, so it doesn't carry slow shear waves either.", "shape-or-size"]],
          solution: ["When a wave hits an edge at a slant, it pushes the material there partly straight on and partly sideways. So both kinds of wave can start from the edge.", "The liquid can only carry the squeeze wave. At the far edge that hits rock again, and there it can start a new shear wave.", "In the core it moves at the speed of a squeeze wave, and the timing gives that away."],
          sense: "It's like a letter that's read out over the phone and written down again at the other end.",
          because: "Test each explanation against the clock. The seconds only come out right if you use the squeeze speed for the stretch through the core.",
        },
        {
          question: "The liquid core should leave a ring where no P waves arrive. In 1936 Inge Lehmann studied faint P waves that showed up there anyway. What did she conclude?",
          right: ["Something inside the liquid reflects waves", "A liquid ball alone would leave the ring empty, but a second edge deeper down can send waves there."],
          wrong: [["The core isn't liquid after all", "Then shear waves would cross it, and they don't. A conclusion has to fit both facts.", "one-part-only"], ["The waves had gone around the Earth along its surface", "Those come much later and are a different kind of wave. Their arrival time gives them away.", "one-part-only"], ["The instruments had recorded wind and traffic", "The faint waves came at the same time after every strong earthquake, and noise doesn't keep a timetable.", "outside-cause"]],
          solution: ["A liquid ball inside rock bends all the waves away from the ring, so something has to be sending a few of them there.", "A sudden change of speed deeper inside can do that, because it reflects some of the waves at new angles.", "From the arrival times you can work out where this edge is. Inside it is the inner core."],
          sense: "Much later, the ringing of the whole Earth showed that this inner core is solid.",
          because: "Suppose there were nothing else inside the liquid. Then you can work out every path from the speeds, and none of them ends in the ring. But the waves are there, so something was missing from the picture.",
        },
        (r) => {
          const ball = r.pick(["a raw egg and a hard-boiled egg", "a ball filled with water and a ball of solid rubber, equally heavy"]);
          return {
            question: `The Earth rings slowly after a giant earthquake. How can that tell us whether its inner core is solid? Think of ${ball}, which also behave differently when you shake them.`,
            right: ["Some modes bend the inner core, and a solid one pushes back", "That gives these modes a higher frequency. A liquid core wouldn't push back when it's bent out of shape."],
            wrong: [["It can't, because nothing from that deep reaches the instruments", "The whole ball swings, not only its skin. A few of its modes go all the way down to the center.", "gone-means-empty"], ["A solid core is heavier, and only the weight counts", "The mass counts too, but we get that in other ways, such as from the Earth's gravity. What the modes add is how stiff the core is against shear.", "one-part-only"]],
            solution: ["Each mode has its own frequency, which depends on the mass that moves and on the forces that bring it back.", "A few modes reach down to the center and bend the inner core out of shape.", "If it were liquid, it wouldn't resist, and these modes would have a lower frequency. What we measure only fits a solid."],
            sense: "These few frequencies were picked out around 1970, after two very strong earthquakes had been recorded well.",
            because: "Work out the frequencies for both models and compare them with the records. For most modes the two models agree, but for the ones that reach the center, only the solid one fits.",
          };
        },
        (r) => {
          const what = r.pick(["quartz", "a salt crystal", "a silicon crystal"]);
          return {
            question: `You send a short pulse through ${what} in some direction, and it arrives as three pulses, one after the other. In glass there would only be two. Why three?`,
            right: ["In a crystal the two sideways waves have different speeds", "A crystal isn't equally stiff in all directions. In glass the two sideways waves are equally fast, so they arrive together."],
            wrong: [["The third is an echo from the far end of the crystal", "An echo would have to travel three times as far. These three arrive close together, and the gaps between them depend on how the crystal is turned.", "outside-cause"], ["A crystal also carries a wave that's neither squeeze nor shear", "Things can only move in three directions, so there are three waves. Glass has them too, but there two of them are equally fast.", "shape-or-size"]],
            solution: ["In any solid, a wave can shake in three independent directions, one more or less along its path and two more or less across it.", "In glass every direction is like any other, so the two sideways waves are equally fast and arrive as one.", "In a crystal, the rows of atoms make some directions stiffer than others, so all three speeds are different."],
            sense: "Turn the crystal, and the three pulses move closer together or farther apart. That's how people measure its stiffness.",
            because: "Along certain special directions of a crystal, the two sideways waves do have the same speed. Then only two pulses arrive, just as in glass.",
          };
        },
        {
          question: "The slowest tone of the ringing Earth is really several tones close together, with periods from about 52 to 56 minutes. What splits it?",
          right: ["The Earth turns, so waves with the spin and against it differ", "On a turning ball, going around one way is no longer the same as going around the other way."],
          wrong: [["The liquid core, because it carries only a part of the ringing", "That changes the frequency as a whole, but it doesn't make the two ways around the Earth different.", "one-part-only"], ["Different earthquakes make different tones, and those get mixed up", "A single earthquake gives all of them. The tones belong to the Earth, not to the earthquake.", "outside-cause"]],
          solution: ["You can put together a mode from waves that run around the ball in opposite directions. If the ball isn't turning, both take equally long.", "If the ball turns, a wave that runs with the spin no longer keeps the same time as one that runs against it.", "So one frequency becomes several, close together. You could find out in a closed room that the Earth is turning."],
          sense: "The splitting is a few percent, because an hour of ringing isn't that short compared with a day of turning.",
          because: "On a ball that doesn't turn, nothing sets east apart from west, so there would be no reason for a split. It takes the turning to make them different.",
        },
      ],
    }),
  },
  {
    id: "lump-and-crest", name: "The crest and the group",
    spot: "Waves on deep water arrive somewhere, carry energy, stand still in a stream or trail behind a boat. You have to decide whether the crests count or the group.",
    teach: [
      "Look at a caterpillar. Little humps run quickly along its back from tail to head, while the caterpillar itself creeps along slowly. If you want to know when it reaches the leaf, the speed of the humps is no use to you. A group of waves is like that. The crests are the humps, and the group is the animal.",
      "On deep water the crests are twice as fast as the group. A crest appears at the back of the group, runs through it and dies out at the front. The energy stays with the group, so a swell whose crests do 20 m/s only comes closer at 10 m/s.",
      "Why exactly half? A group is a mixture of waves with slightly different lengths, and it sits where their crests line up. If long waves are faster than short ones, the place where they line up falls behind the crests. In deep water ω goes as √k, and for a square root the slope dω/dk is half of ω/k.",
      "For tiny ripples it's the other way around. There the short ones are faster, and the group runs ahead of its crests, one and a half times as fast.",
    ],
    see: {
      demo: { plot: "wavegroup" },
      guess: "The ripples go at 2 m/s and the lump at 1 m/s. Choose one crest near the middle of the lump and follow it while you raise the time to 4 seconds. Where in the lump will it be?",
      saw: "It's 4 m ahead of the middle and only about a third as high as at the start. The lump has moved 4 m while the crest has gone 8 m. New ripples keep coming up at the back, and the old ones die out at the front.",
    },
    plan: [
      "Ask what the question is about. Is it a crest that you can see, or is it energy, a signal or an arrival?",
      "Find the speed of the crests. If you have the wavelength, use v = √(g λ/(2π)).",
      "Get the group from that: half the speed in deep water, one and a half times for tiny ripples, and the same speed for long waves in shallow water.",
      "Use that speed for the time, the distance or the wake.",
      "Watch the units. Work in meters and seconds first, and turn them into hours at the end.",
    ],
    say: {
      ask: "The crests of a storm swell run at 20 m/s. Why does the swell take twice as long to reach the coast as you'd expect from that speed?",
      points: ["The swell travels as a group of waves", "In deep water the group has half the speed of the crests", "Crests appear at the back and die out at the front", "The energy stays with the group"],
      model: "What reaches the coast is the whole group of waves with its energy, not a single crest. A crest runs forward through the group and dies out at the front, because there's no wave energy ahead of it, while new ones grow at the back. In deep water the group goes exactly half as fast as its crests. So the swell only comes closer at 10 m/s, and it takes twice as long.",
    },
    step: "The crest and the lump",
    before: { lesson: "beats", what: "why a lump of waves can move at a different speed than the ripples in it" },
    make: (r, level): Made | null => {
      /** How fast the place moves at which two waves of nearly the same length agree. `rate` gives ω for k. */
      const groupOf = (rate: (k: number) => number, k: number) => slope(rate, k, k * 1e-4);
      if (level === 1) {
        if (r.chance(0.5)) {
          const v = r.pick([8, 10, 12, 14, 15, 16, 18, 20, 22, 24, 25]), km = r.pick([18, 27, 36, 45, 54, 72, 90, 108, 144, 180, 270, 360]), value = km / 3.6 / (v / 2);
          return either(r, "hours", "Does the swell arrive at the speed of its crests or of its group?", {
            question: `From a storm in the open sea, long waves run toward an island ${km} km away. In the deep water their crests move at ${v} m/s. After how many hours does the swell arrive?`,
            right: { value, why: `The group moves at ${v} / 2 = ${num(v / 2)} m/s. ${num(km * 1000)} / ${num(v / 2)} = ${num((km * 1000) / (v / 2))} s, which is ${hours(value)}.` },
            wrong: wrongs(
              [value / 2, "You followed the crests. But a crest dies out at the front of the group, and the group is only half as fast.", "crest-is-energy", [`${num(km * 1000)} / ${v} = ${num((km * 1000) / v)} s`, `${hours(value / 2)}`]],
              [km / (v / 2), "You divided kilometers by meters per second. That gives thousands of seconds, not hours.", "units-lost", [`${km} / ${num(v / 2)} = ${num(km / (v / 2))}`]],
              [value * 2, "You cut the speed in half twice.", "crest-is-energy", [`${num(km * 1000)} / ${num(v / 4)} = ${num((km * 1000) / (v / 4))} s`, `${hours(value * 2)}`]],
            ),
            solution: ["The swell arrives as a group of waves, and in deep water a group has half the speed of its crests.", `So it moves at ${v} / 2 = ${num(v / 2)} m/s.`, `${km} km is ${num(km * 1000)} m, so it takes ${num(km * 1000)} / ${num(v / 2)} = ${num((km * 1000) / (v / 2))} s.`, `Divide by 3,600, and that's ${hours(value)}.`],
            sense: "The longest waves arrive first, because they're the fastest.",
            proof: () => { const k = g / (v * v), speed = groupOf((q) => sqrt(g * q), k); let x = 0, t = 0; while (x < km * 1000) { x += speed * 10; t += 10; } return (t - (x - km * 1000) / speed) / 3600; },
          });
        }
        const a = r.pick([4, 6, 8, 9, 10, 12, 14, 16, 18, 20, 24, 25]), t = r.pick([5, 8, 10, 12, 15, 20, 30]);
        // Crests at 8 m/s are 40 m apart. Longer waves than that need the sea.
        const where = r.pick(["the open sea", ...(a <= 8 ? ["a wide, deep lake", "a deep fjord"] : [])]);
        const value = (a * t) / 2;
        return either(r, "m", "Follow both for the given time, the crest and the middle of the group.", {
          question: `A group of waves runs along on ${where}. One crest is right in the middle of the group and moves at ${a} m/s. How far ahead of the middle is it ${t} seconds later, if it hasn't died out by then?`,
          right: { value, why: `The crest goes ${a} × ${t} = ${a * t} m. The middle of the group goes half as far, ${num((a * t) / 2)} m, so the crest is ${num(value)} m ahead.` },
          wrong: wrongs(
            [a * t, "That's how far the crest moves over the water. But the group has moved too, half as far.", "stopped-early", [`${a} × ${t} = ${a * t}`]],
            [(a * t) / 4, "In deep water the group has half the speed of the crests, not a quarter or three quarters.", "crest-is-energy", [`${a * t} / 4 = ${num((a * t) / 4)}`]],
            [a / 2, "That's how much faster the crest is than the group. Multiply it by the time.", "stopped-early", [`${a} − ${num(a / 2)} = ${num(a / 2)}`]],
          ),
          solution: [`In deep water the group goes half as fast as its crests, so it does ${num(a / 2)} m/s.`, `In ${t} s the crest goes ${a * t} m and the group goes ${num((a * t) / 2)} m.`, `So the crest is ${a * t} − ${num((a * t) / 2)} = ${num(value)} m ahead of the middle.`],
          sense: "Soon it will reach the front of the group, where the waves are low, and fade away there.",
          proof: () => { const k = g / (a * a); return a * t - groupOf((q) => sqrt(g * q), k) * t; },
        });
      }
      if (level === 2) {
        const kind = r.int(0, 1);
        if (kind === 0) {
          const L = r.pick([20, 25, 40, 50, 60, 80, 100, 120, 150, 200, 250, 300]), km = L < 60 ? r.pick([10, 20, 30, 50]) : r.pick([200, 300, 500, 800, 1000, 1500, 2000, 3000]), v = sqrt((g * L) / (2 * PI)), value = km / 3.6 / (v / 2);
          return either(r, "hours", "First get the speed of the crests from the wavelength, then the speed of the group.", {
            question: `Waves with a wavelength of ${L} m run over deep water toward a coast ${num(km)} km away. After how many hours does their energy arrive? Use g = 9.8.`,
            right: { value, why: `The crests run at √(9.8 × ${L} / 6.283) = ${long(v)} m/s and the group at half of that, ${long(v / 2)} m/s. So ${num(km * 1000)} m takes ${three((km * 1000) / (v / 2))} s, or ${hours(value)}.` },
            wrong: wrongs(
              [value / 2, "You used the speed of the crests. The energy goes with the group, and in deep water that's half as fast.", "crest-is-energy", [`${num(km * 1000)} / ${long(v)} = ${three((km * 1000) / v)} s`, `${hours(value / 2)}`]],
              [km / 3.6 / (sqrt(g * L) / 2), "The 2π is missing. In v² = g/k, k is 2π divided by the wavelength.", "two-pi", [`√(9.8 × ${L}) = ${num(sqrt(g * L))} m/s`, `half of that gives ${hours(km / 3.6 / (sqrt(g * L) / 2))}`]],
              [km / 3.6 / ((v * v) / 2), "You forgot the root, so the number you used is v².", "square-or-root", [`9.8 × ${L} / 6.283 = ${num(v * v)}`, `half of that gives ${hours(km / 3.6 / ((v * v) / 2))}`]],
            ),
            solution: [`In deep water the crests move at v = √(g λ/(2π)) = √(9.8 × ${L} / 6.283) = ${long(v)} m/s.`, `The energy goes with the group at half of that, ${long(v / 2)} m/s.`, `So it takes ${num(km * 1000)} / ${long(v / 2)}, or about ${three((km * 1000) / (v / 2))} s.`, `Divide by 3,600, and that's ${hours(value)}.`],
            sense: km >= 200 ? "Swell can travel for days. It often arrives in fine weather, long after the storm is over." : "Even over a short distance like this, the difference between crests and group is easy to measure.",
            proof: () => { const k = (2 * PI) / L; return (km * 1000) / groupOf((q) => sqrt(g * q), k) / 3600; },
          });
        }
        const back = r.pick([5, 8, 10, 12, 15, 20, 25, 30, 40, 50, 60, 80, 100, 150, 200]), who = r.pick([["A duck swims", back <= 15], ["A rowboat glides", back <= 60], ["A sailboat moves", back <= 100], ["A ferry runs", back >= 40]] as const), wide = 2 * back * tan(Math.asin(1 / 3)), whole = r.chance(0.6), value = whole ? wide : wide / 2;
        if (!who[1]) return null;
        return either(r, "m", "The angle θ from the path to one side has a sine of 1/3, whatever the speed. The triangle gives you the width.", {
          question: `${who[0]} straight across a deep, calm lake. How ${whole ? "wide is the whole wake" : `far to the side of the path does the wake reach`} ${back} m behind ${who[0].startsWith("A duck") ? "the duck" : "it"}? The sine of the angle to each side is 1/3.`,
          right: { value, why: `The angle is 19.5°, and its tangent is 0.354. So the wake reaches ${back} × 0.354 = ${num(wide / 2)} m to each side${whole ? `, which makes it ${num(wide)} m wide` : ""}.` },
          wrong: wrongs(
            [whole ? wide / 2 : wide, whole ? "That's one side only, and the wake opens to both sides of the path." : "That's the whole width, from one side to the other.", "wrong-angle", [`${whole ? "" : "2 × "}${back} × 0.354 = ${num(whole ? wide / 2 : wide)}`]],
            [(whole ? 2 : 1) * back / 3, `The sine goes with the slanted edge of the wake, but the ${back} m are along the path. For that you need the tangent.`, "wrong-angle", [`${whole ? "2 × " : ""}${back} / 3 = ${num(((whole ? 2 : 1) * back) / 3)}`]],
            [(whole ? 2 : 1) * back * tan(30 * deg), "You took a third of a right angle, which is 30°. But the angle whose sine is 1/3 is 19.5°.", "wrong-angle", ["90° / 3 = 30°", `${whole ? "2 × " : ""}${back} × tan 30° = ${num((whole ? 2 : 1) * back * tan(30 * deg))}`]],
            [(whole ? 2 : 1) * back * tan(Math.asin(1 / 3) / 2), "You took the 19.5° for the full opening of the wake, but it's measured from the path to one side.", "wrong-angle", ["19.5° / 2 = 9.74°", `${whole ? "2 × " : ""}${back} × 0.1716 = ${num((whole ? 2 : 1) * back * tan(Math.asin(1 / 3) / 2))}`]],
          ),
          solution: ["In deep water the energy of the waves only goes half as far as their crests. That's what gives sin θ = 1/3 for the wake of every boat.", "So θ is 19.5°, and tan θ = 0.354.", `At a distance of ${back} m behind, each side is ${back} × 0.354 = ${num(wide / 2)} m from the path.${whole ? ` Both sides together make ${num(wide)} m.` : ""}`],
          sense: "We never needed the speed. A duck and a ferry make wakes with the same angle.",
          // Kelvin's circles: energy made at each past moment has gone half way. How far out do these circles reach at this place?
          proof: () => { let out = 0; for (let past = back / 2; past < 4 * back; past += back / 4000) { const middle = (3 * past) / 4, rad = past / 4, off = rad * rad - (back - middle) ** 2; if (off > 0) out = Math.max(out, sqrt(off)); } return whole ? 2 * out : out; },
        });
      }
      const [liquid, tension, density] = r.pick([["water", 0.073, 1000], ["water", 0.073, 1000], ["alcohol", 0.022, 790], ["mercury", 0.486, 13600], ["soapy water", 0.03, 1000]] as const), rate = (k: number) => sqrt(g * k + (tension * k ** 3) / density);
      const kind = r.int(0, 2);
      if (kind === 2) {
        const cm = r.int(26, 60), v = cm / 100, root = sqrt(v ** 4 - (4 * g * 0.073) / 1000), kLong = ((v * v - root) * 1000) / (2 * 0.073), kShort = ((v * v + root) * 1000) / (2 * 0.073), behind = r.chance(0.6), long1 = num((200 * PI) / kLong), short1 = num((200 * PI) / kShort);
        const longOne = `The long ones, ${long1} cm`, shortOne = `The short ones, ${short1} cm`, answer = behind ? longOne : shortOne, other = behind ? shortOne : longOne, side = behind ? "behind the twig, downstream" : "in front of the twig, upstream", both = "Both kinds, mixed together", none = "Neither, because the stream carries them all away";
        return {
          question: `A thin twig stands in a deep stream that flows at ${cm} cm/s. Crests follow v² = g/k + T k/ρ, with T/ρ = 7.3 × 10⁻⁵ m³/s² and g = 9.8. For waves of ${long1} cm and waves of ${short1} cm that gives exactly ${cm} cm/s, so both can stand still in the stream. Which of them do you find ${side}?`,
          right: { text: answer, value: answer, why: behind ? "In the longer waves gravity does the pulling, and their group is slower than their crests. So the stream carries their energy down behind the twig." : "In the short waves surface tension does the pulling, and their group is faster than their crests. So their energy gets ahead of the twig, against the stream." },
          wrong: [
            { text: other, value: other, why: behind ? "The energy of these ripples is faster than their crests, so it runs upstream and gets in front of the twig." : "The energy of these waves is slower than their crests, so the stream carries it down behind the twig.", mistake: "crest-is-energy", work: [`Crests of ${behind ? short1 : long1} cm waves stand still too.`] },
            { text: both, value: both, why: "The crests of both could stand on either side. But you only see waves where their energy goes, and the two energies go to opposite sides.", mistake: "crest-is-energy", work: [`Both kinds of crest run at ${cm} cm/s, as fast as the stream.`] },
            { text: none, value: none, why: "You only counted the stream. But the waves run against it, and for these two lengths the crests are exactly as fast as the water.", mistake: "one-part-only", work: [`The stream flows at ${cm} cm/s, so everything is swept away.`] },
          ],
          solution: ["A wave stands still when its crests run upstream exactly as fast as the water carries them down. Waves of both lengths do that.", "The energy moves with the group. For the long wave the group is slower than the crests, and for the short one it's faster.", `If the group is slower than the stream, it gets carried down. So the waves of ${long1} cm stand behind the twig.`, `If it's faster than the stream, it gets ahead. So the ripples of ${short1} cm stand in front.`],
          sense: "You can see this around a fishing line in a quick stream, with fine ripples in front and broader waves behind.",
          // Compare the speed of the group with the stream for both, and choose by the side.
          proof: () => { const fast = groupOf((x) => sqrt(g * x + 7.3e-5 * x ** 3), kLong) > v; return fast === behind ? shortOne : longOne; },
        };
      }
      if (kind === 0) {
        const mm = r.pick([2, 2.5, 3, 4, 5]), k = (2 * PI) / (mm / 1000), only = sqrt((tension * k) / density), v = rate(k) / k;
        if ((g / k) / (v * v) > 0.06) return null;
        return either(r, "cm/s", "For ripples this short only surface tension counts, so v² = T k/ρ. And their group isn't slower than the crests.", {
          question: `Fine ripples, ${num(mm)} mm long, run over ${liquid}. Only surface tension counts for them, with T = ${tension} N/m and a density of ${num(density)} kg/m³, so the crests follow v² = T k/ρ. How fast does their energy travel, in cm/s?`,
          right: { value: 150 * only, why: `k = 2π/${num(mm / 1000)} = ${num(k)} per meter, and the crests go at √(${tension} × ${num(k)} / ${num(density)}) = ${num(only)} m/s. The group is 1½ times as fast, which is ${num(150 * only)} cm/s.` },
          wrong: wrongs(
            [100 * only, "That's the speed of the crests, but the energy of ripples runs ahead of them.", "crest-is-energy", [`√(${tension} × ${num(k)} / ${num(density)}) = ${num(only)} m/s = ${num(100 * only)} cm/s`]],
            [50 * only, "Half the crest speed is the rule for long waves in deep water, where gravity does the pulling. For ripples surface tension does it, and then it's 1½ times.", "crest-is-energy", [`½ × ${num(100 * only)} = ${num(50 * only)}`]],
            [150 * sqrt(tension / (density * (mm / 1000))), "The 2π is missing. k is 2π divided by the wavelength.", "two-pi", [`√(${tension} / (${num(density)} × ${num(mm / 1000)})) = ${num(sqrt(tension / (density * (mm / 1000))))} m/s`, `times 1½: ${num(150 * sqrt(tension / (density * (mm / 1000))))} cm/s`]],
          ),
          solution: [`k is 2π divided by the wavelength: 6.283 / ${num(mm / 1000)} = ${num(k)} per meter.`, `For the crests, v² = ${tension} × ${num(k)} / ${num(density)} = ${num(only * only)}, so v = ${num(only)} m/s = ${num(100 * only)} cm/s.`, "For these ripples ω² = T k³/ρ. If k grows by 1 percent, ω grows by 1½ percent, so the group goes 1½ times as fast as the crests.", `1.5 × ${num(100 * only)} = ${num(150 * only)} cm/s.`],
          sense: "That's why ripples stand in front of a twig in a stream. Their energy gets ahead of it.",
          // Without gravity, and with the speed of the place where neighbors agree.
          proof: () => 100 * groupOf((q) => sqrt((tension * q ** 3) / density), k),
        });
      }
      const late = r.pick([6, 8, 10, 12, 18, 24, 30, 36]), km = r.pick([300, 400, 450, 500, 600, 700, 800, 900, 1000, 1200]), group = (km * 1000) / (late * 3600), L = (2 * PI * (2 * group) ** 2) / g;
      if (L < 20 || L > 500) return null;
      return either(r, "m", "The time gives you the speed of the group. From that get the speed of the crests, and then the wavelength.", {
        question: `A weather ship reports a sudden storm at sea. After ${late} hours the first waves from it reach a harbor ${num(km)} km away over deep water. How long are these waves, from crest to crest? Use g = 9.8.`,
        right: { value: L, why: `The group went ${num(km * 1000)} m in ${num(late * 3600)} s, which is ${long(group)} m/s. The crests go twice as fast, ${long(2 * group)} m/s, and λ = 2π v²/g = ${num(L)} m.` },
        wrong: wrongs(
          [L / 4, "You used the speed of arrival as the speed of the crests. In deep water the crests are twice as fast, and that speed gets squared.", "crest-is-energy", [`6.283 × ${long(group)}² / 9.8 = ${num(L / 4)}`]],
          [L / (2 * PI), "The 2π is missing. v²/g is 1/k, and the wavelength is 2π times that.", "two-pi", [`${long(2 * group)}² / 9.8 = ${num(L / (2 * PI))}`]],
          [(2 * PI * 2 * group) / g, "You forgot to square the speed.", "square-or-root", [`6.283 × ${long(2 * group)} / 9.8 = ${num((2 * PI * 2 * group) / g)}`]],
        ),
        solution: [`What arrives is the group, and it went at ${num(km * 1000)} / ${num(late * 3600)} = ${long(group)} m/s.`, `In deep water the crests are twice as fast, so they go at ${long(2 * group)} m/s.`, `v² = g λ/(2π), so λ = 6.283 × ${long(2 * group)}² / 9.8.`, `That's ${num(L)} m.`],
        sense: L > 200 ? "It takes a very strong storm over a wide stretch of sea to make waves this long." : "That's a normal length for waves from a storm.",
        proof: () => solve((x) => groupOf((q) => sqrt(g * q), (2 * PI) / x) * late * 3600 - km * 1000, 1, 5000),
      });
    },
  },
  {
    id: "water-speed", name: "What sets the speed of a water wave",
    spot: "You know a wavelength, a depth or both, and you're asked for the speed of a wave, or the other way around. It could be a tsunami, swell, waves between two layers or the slowest ripple.",
    teach: [
      "Under a wave the water moves most near the surface and less and less as you go down. Half a wavelength down, almost nothing is left. So a wave has a certain reach. Imagine it feeling its way down with an arm that's half a wavelength long.",
      "If the arm doesn't touch the bottom, the wave can't know how deep the water is. Then only its own length counts, and v² = g λ/(2π). A 100 m wave runs at 12.5 m/s, whether the water is 60 m deep or 6,000.",
      "If the arm is much longer than the water is deep, the wave feels the bottom all the way. Then its length no longer counts, and v² = g h. A tsunami 200 km long on an ocean 4 km deep is a wave like that.",
      "In between, both count, and tanh(k h) connects the two rules. It's a number between 0 and 1 that gets close to 1 when the wave no longer feels the bottom. And if the pull is different, you only have to change the g. It's weaker between fresh and salty water, and stronger when surface tension helps on tiny ripples.",
    ],
    see: {
      demo: { plot: "waterdepth" },
      guess: "Compare 20 m waves with 400 m waves. Which are faster over 5 m of water, and by how much? And over 100 m of water?",
      saw: "Over 5 m of water the two run at about 5 and 7 m/s, which isn't very different, because both feel the bottom. Over 100 m it's 5.6 and nearly 24. The short waves stopped feeling the bottom at a depth of 10 m, but the long ones would need 200 m for that.",
    },
    plan: [
      "Compare the depth h with half the wavelength.",
      "If the water is deeper than that, use v² = g λ/(2π). If it's much shallower, say a twentieth of the wavelength, use v² = g h.",
      "In between, use v² = (g/k) tanh(k h), with k = 2π/λ.",
      "Take the root. Then check that your speed isn't above what either of the two simple rules gives.",
    ],
    say: {
      ask: "How can an ocean 4 km deep be shallow for a tsunami but deep for storm waves?",
      points: ["A wave moves the water down to about half its wavelength", "Storm waves are a few hundred meters long, so they never reach the bottom", "A tsunami is more than a hundred kilometers long, so it moves all the water, right down to the bottom", "Deep and shallow only make sense compared with the wavelength"],
      model: "Whether water is deep or shallow depends on the wave. A wave moves the water below it down to about half its wavelength. Storm waves are maybe 200 m long, so 100 m down it's quiet, and the bottom 4 km below doesn't matter. A tsunami is more than 100 km long. It reaches much farther than 4 km, so all the water moves, right down to the bottom, and the depth sets its speed.",
    },
    step: "When the bottom matters",
    make: (r, level): Made | null => {
      /** The two rules without any formula for the speed: the angle of the water's path at the surface, from bottom to top in small steps. */
      const speedOf = (L: number, h: number, pull = g) => { const k = (2 * PI) / L, n = 2000, d = Math.min(h, 1.5 * L) / n; let U = 1, W = 0; for (let i = 0; i < n; i++) { const u1 = U + (k * W * d) / 2, w1 = W + (k * U * d) / 2; U += k * w1 * d; W += k * u1 * d; } return sqrt(((pull / k) * W) / U); };
      if (level === 1) {
        const deepOne = r.chance(0.5), L = deepOne ? r.pick([4, 6, 8, 10, 20, 30, 40, 50, 60, 80, 100, 150, 200, 250]) : r.pick([200, 400, 500, 1000, 20000, 100000, 200000]), h = deepOne ? round(L * r.pick([0.6, 1, 2, 5, 10]), 2) : r.pick([1, 2, 2.5, 4, 5, 10, 20, 50, 200, 1000, 2500, 4000, 5000].filter((x) => x <= L / 40 && (L < 2000 || x >= 50)));
        if (!h || (deepOne && h > 5000)) return null;
        const deepV = sqrt((g * L) / (2 * PI)), flatV = sqrt(g * h), value = deepOne ? deepV : flatV, far = L >= 1000 ? `${num(L / 1000)} km` : `${num(L)} m`, what = L > 10000 ? "A tsunami" : deepOne ? "A wave on the open water" : "A long, low wave";
        return either(r, "m/s", "Compare the depth with half the wavelength. Which of the two rules holds here?", {
          question: `${what} is ${far} long from crest to crest, and the water is ${num(h)} m deep. How fast does the wave run? Use g = 9.8.`,
          right: { value, why: deepOne ? `The water is deeper than half a wavelength, so only the wavelength counts: √(9.8 × ${num(L)} / 6.283) = ${num(value)} m/s.` : `The wave is very long compared with the depth, so only the depth counts: √(9.8 × ${num(h)}) = ${num(value)} m/s.` },
          wrong: wrongs(
            [deepOne ? flatV : deepV, deepOne ? "You used the rule for shallow water. This wave doesn't reach the bottom, so the depth can't affect it." : "You used the rule for deep water. But this wave is far longer than the water is deep, so it feels the bottom all the way.", "bottom-or-not", [deepOne ? `√(9.8 × ${num(h)}) = ${num(flatV)}` : `√(9.8 × ${num(L)} / 6.283) = ${num(deepV)}`]],
            [value * value, "That's v², so you still have to take the root.", "square-or-root", [deepOne ? `9.8 × ${num(L)} / 6.283 = ${num(value * value)}` : `9.8 × ${num(h)} = ${num(value * value)}`]],
            deepOne && [sqrt(g * L), "The 2π is missing. Under the root you need the wavelength divided by 6.28.", "two-pi", [`√(9.8 × ${num(L)}) = ${num(sqrt(g * L))}`]],
            deepOne && [sqrt(L / (2 * PI)), "You left out g, the pull that drives the wave.", "one-part-only", [`√(${num(L)} / 6.283) = ${num(sqrt(L / (2 * PI)))}`]],
            !deepOne && [sqrt(h), "You left out g, the pull that drives the wave.", "one-part-only", [`√${num(h)} = ${num(sqrt(h))}`]],
          ),
          solution: deepOne ? [`Half the wavelength is ${num(L / 2)} m, and the water is ${num(h)} m deep, so the wave doesn't feel the bottom.`, `Then v² = g λ/(2π) = 9.8 × ${num(L)} / 6.283 = ${num(value * value)}.`, `The root is ${num(value)} m/s.`] : [`Half the wavelength is ${num(L / 2)} m, and the water is only ${num(h)} m deep, so the wave feels the bottom all the way.`, `Then v² = g h = 9.8 × ${num(h)} = ${num(value * value)}.`, `The root is ${num(value)} m/s.`],
          sense: deepOne ? "Make the water ten times as deep, and this speed stays the same." : L > 10000 ? `That's ${num(value * 3.6)} km/h. Over the deep ocean a tsunami is nearly as fast as a jet, and near the shore it slows down.` : "Any long wave runs at this speed here, whatever its length.",
          proof: () => speedOf(L, h),
        });
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const L = r.pick([20, 30, 40, 50, 60, 80, 100, 120, 150, 200, 300]), h = round(L * r.pick([0.08, 0.1, 0.12, 0.15, 0.2, 0.25]), 2), k = (2 * PI) / L, x = k * h, th = round(Math.tanh(x), 3), v = sqrt((g / k) * th);
          return either(r, "m/s", "v² = (g/k) tanh(k h), and 1/k is the wavelength divided by 2π.", {
            question: `A wave ${L} m long runs over water ${num(h)} m deep. So k h is ${num(x)}, and tanh(${num(x)}) is ${num(th)}. How fast does the wave run? Use g = 9.8.`,
            right: { value: v, why: `g/k = 9.8 × ${L} / 6.283 = ${long(g / k)}. Times ${num(th)}, that's ${num(v * v)}, and the root is ${num(v)} m/s.` },
            wrong: wrongs(
              [sqrt(g / k), "You left out the tanh. That's the speed on deep water, but this wave feels the bottom.", "bottom-or-not", [`√${long(g / k)} = ${num(sqrt(g / k))}`]],
              [sqrt(g * h), "That's the rule for very long waves. This wave is too short for it, compared with the depth.", "bottom-or-not", [`√(9.8 × ${num(h)}) = ${num(sqrt(g * h))}`]],
              [sqrt(g * L * th), "You used the wavelength for 1/k. It has to be divided by 2π.", "two-pi", [`√(9.8 × ${L} × ${num(th)}) = ${num(sqrt(g * L * th))}`]],
              [sqrt(g / k) * th, "You took the root first and then multiplied by the tanh, but the tanh belongs under the root.", "square-or-root", [`√${long(g / k)} × ${num(th)} = ${num(sqrt(g / k) * th)}`]],
              [v * v, "That's v², so you still have to take the root.", "square-or-root", [`${long(g / k)} × ${num(th)} = ${num(v * v)}`]],
            ),
            solution: [`1/k is the wavelength divided by 2π: ${L} / 6.283 = ${long(1 / k)} m.`, `g/k = 9.8 × ${long(1 / k)} = ${long(g / k)}, which would be v² in deep water.`, `The bottom makes it smaller: ${long(g / k)} × ${num(th)} = ${num(v * v)}.`, `The root is ${num(v)} m/s.`],
            sense: `The deep-water rule would give ${num(sqrt(g / k))} m/s and the shallow-water rule ${num(sqrt(g * h))} m/s. The true speed is below both, as always.`,
            proof: () => speedOf(L, h),
          });
        }
        if (kind === 1) {
          const h = r.pick([2000, 3000, 3500, 4000, 4500, 5000]), km = r.pick([500, 800, 1000, 1500, 2000, 3000, 4000, 6000, 8000]), v = sqrt(g * h), value = km / 3.6 / v;
          return either(r, "hours", "A tsunami is far longer than the ocean is deep. Which rule holds?", {
            question: `An earthquake under the sea starts a tsunami more than 100 km long. The ocean is ${num(h)} m deep on average. After how many hours does the tsunami reach an island ${num(km)} km away? Use g = 9.8.`,
            right: { value, why: `For a wave this long the ocean is shallow, so it runs at √(9.8 × ${num(h)}) = ${long(v)} m/s. ${num(km * 1000)} m takes ${three((km * 1000) / v)} s, or ${hours(value)}.` },
            wrong: wrongs(
              [2 * value, "You used half the speed for the group, and that's right in deep water. But in shallow water all long waves have the same speed, so the group keeps up with its crests.", "bottom-or-not", [`${num(km * 1000)} / ${long(v / 2)} = ${three((2 * km * 1000) / v)} s`, `${hours(2 * value)}`]],
              [km / v, "You put in the kilometers without turning them into meters.", "units-lost", [`${num(km)} / ${long(v)} = ${num(km / v)}`]],
              [km / 3.6 / sqrt((g * 100000) / (2 * PI)), "You used the rule for deep water. But a wave 100 km long feels the bottom of every ocean.", "bottom-or-not", [`√(9.8 × 100,000 / 6.283) = ${num(sqrt((g * 100000) / (2 * PI)))} m/s`, `${hours(km / 3.6 / sqrt((g * 100000) / (2 * PI)))}`]],
            ),
            solution: ["Half the wavelength is more than 50 km, far more than the ocean is deep. So v = √(g h).", `v = √(9.8 × ${num(h)}) = ${long(v)} m/s, or ${num(v * 3.6)} km/h.`, `So it takes ${num(km * 1000)} / ${long(v)}, or about ${three((km * 1000) / v)} s, which is ${hours(value)}.`],
            sense: "That's often enough time to warn a distant coast. Near the earthquake there are only minutes.",
            proof: () => (km * 1000) / speedOf(1e7, h) / 3600,
          });
        }
        const L = r.pick([20, 30, 40, 50, 60, 80, 100, 120, 150, 200]), share = r.pick([[8, "an eighth"], [6, "a sixth"], [5, "a fifth"], [4, "a quarter"], [3, "a third"], [2, "half"]] as const), y = L / share[0], a = r.pick([0.5, 1, 1.5, 2, 3]), value = 100 * a * Math.exp((-2 * PI * y) / L), what = r.pick(["A submarine", "A diver", "A big fish", "A measuring instrument"]);
        if (a > L / 25) return null;
        return either(r, "cm", "As you go down, the circles shrink as e^(−k y). First work out k y.", {
          question: `Waves ${L} m long run over deep water. At the surface the water moves in circles with a radius of ${num(a)} m. ${what} floats ${num(y)} m below, which is ${share[1]} of a wavelength. What's the radius of the circles down there, in cm?`,
          right: { value, why: `k y = 6.283 × ${num(y)} / ${L} = ${num((2 * PI * y) / L)}, and e to the power −${num((2 * PI * y) / L)} is ${num(value / (100 * a))}. So ${num(value)} cm is left of the ${num(a * 100)} cm.` },
          wrong: wrongs(
            [100 * a * (1 - y / (L / 2)), "You let the circles shrink evenly, down to nothing at half a wavelength. Really they shrink by the same factor with every step down, so they shrink fastest near the surface.", "square-or-root", [`${num(100 * a)} × (1 − ${long(y)} / ${num(L / 2)}) = ${num(100 * a * (1 - y / (L / 2)))}`]],
            [100 * a * Math.exp(-y / L), "The 2π is missing. k is 2π divided by the wavelength.", "two-pi", [`${num(y)} / ${L} = ${num(y / L)}`, `${num(100 * a)} × ${num(Math.exp(-y / L))} = ${num(100 * a * Math.exp(-y / L))}`]],
            share[0] !== 2 && [100 * a * Math.exp(-PI), "You used the 4 percent. That's what is left half a wavelength down, and this place isn't that deep.", "stopped-early", [`${num(100 * a)} × 0.0432 = ${num(100 * a * Math.exp(-PI))}`]],
            [100 * a, "That's the circle at the surface, but the water farther down moves less.", "stopped-early", [`${num(100 * a)} cm, as at the surface`]],
          ).filter((w) => (w.value as number) > 0.01),
          solution: ["In deep water the circles shrink with the depth y as e^(−k y).", `k = 2π/λ = 6.283 / ${L} = ${num((2 * PI) / L)} per meter, so k y = ${num((2 * PI * y) / L)}.`, `e to the power −${num((2 * PI * y) / L)} is ${num(value / (100 * a))}.`, `${num(100 * a)} × ${num(value / (100 * a))} = ${num(value)} cm.`],
          sense: "Half a wavelength down only 4 percent is left. That's why a submarine can lie still under a storm.",
          proof: () => { let left = 100 * a; const steps = 20000; for (let i = 0; i < steps; i++) left -= (left * ((2 * PI) / L) * y) / steps; return left; },
        });
      }
      const kind = r.int(0, 3);
      if (kind === 0) {
        const T = r.pick([5, 6, 7, 8, 9, 10, 12]), x = r.pick([0.4, 0.5, 0.6, 0.7, 0.8, 1, 1.2]), kDeep = (2 * PI / T) ** 2 / g, L = round((2 * PI * Math.tanh(x)) / kDeep, 2), v = L / T, k = (2 * PI) / L, th = (v * v * k) / g;
        if (th >= 0.9 || th < 0.3) return null;
        const kh = Math.atanh(th), h = kh / k;
        return either(r, "m", "The photograph and the watch give you the speed. Then v² = (g/k) tanh(k h) gives you tanh(k h), and that gives you k h.", {
          question: `From an airplane, somebody photographs waves off an unknown coast. The crests are ${num(L)} m apart. A watch shows that a crest passes a certain rock every ${T} seconds. How deep is the water there? Use g = 9.8. (If tanh(x) = ${num(round(th, 4), 4)}, then x = ${num(round(kh, 4), 4)}.)`,
          right: { value: h, why: `The waves run at ${num(L)} / ${T} = ${num(v)} m/s. So tanh(k h) = v² k/g = ${num(th)}, k h = ${long(kh)}, and h = ${long(kh)} × ${num(L)} / 6.283 = ${num(h)} m.` },
          wrong: wrongs(
            [(v * v) / g, "You used v² = g h, the rule for very long waves. These are too short for it, so the depth comes out too small.", "bottom-or-not", [`${num(v)}² / 9.8 = ${num((v * v) / g)}`]],
            [kh * L, "The 2π is missing. h is k h divided by k, and 1/k is the wavelength divided by 6.28.", "two-pi", [`${long(kh)} × ${num(L)} = ${num(kh * L)}`]],
            [L / 2, "Half a wavelength is only the depth where waves begin to feel the bottom. These clearly feel it already, because on deep water they would run faster.", "one-part-only", [`${num(L)} / 2 = ${num(L / 2)}`]],
          ),
          solution: [`The waves move one wavelength in ${T} s, so their speed is ${num(L)} / ${T} = ${num(v)} m/s.`, `1/k = ${num(L)} / 6.283 = ${long(1 / k)} m. Put what you know into v² = (g/k) tanh(k h), and you get ${num(v * v)} = ${num(g / k)} × tanh(k h).`, `So tanh(k h) = ${long(th)}, and the question tells us that k h = ${long(kh)}.`, `h = ${long(kh)} × ${long(1 / k)} = ${num(h)} m.`],
          sense: "In the Second World War, people used photographs like this to measure how deep the water was off enemy beaches.",
          proof: () => solve((q) => speedOf(L, q) - v, 0.05, L),
        });
      }
      if (kind === 1) {
        const [upper, share, depth] = r.pick([["Fresh water from melting ice lies", 2, [1, 1.5, 2, 3, 4]], ["Water from a river spreads out in a thin layer", 2.5, [1, 2, 3, 5]], ["Warm water lies in a thin layer", 0.2, [10, 15, 20, 30]]] as const), h = r.pick(depth), pull = (g * share) / 100, v = sqrt(pull * h);
        return either(r, "m/s", "If you lift some of the lower water, what pulls it back down? The water around it carries nearly all of its weight.", {
          question: `${upper} ${num(h)} m deep on ${share === 0.2 ? "the colder water of a deep lake or sea" : "the salty sea"}. The water below is ${num(share)} percent heavier. Long waves can run along the surface between the two. Roughly how fast are they? Use g = 9.8.`,
          right: { value: v, why: `Only ${num(share)} percent of gravity is left to pull a wave like this down, which is ${num(pull)} m/s². So v = √(${num(pull)} × ${num(h)}) = ${num(v)} m/s.` },
          wrong: wrongs(
            [sqrt(g * h), "That's a wave on the upper surface, between water and air. Down there the water above carries nearly all the weight.", "one-part-only", [`√(9.8 × ${num(h)}) = ${num(sqrt(g * h))}`]],
            [(sqrt(g * h) * share) / 100, `You took ${num(share)} percent of the speed. But it's the pull that drops to that, and the speed goes as its square root.`, "square-or-root", [`${num(sqrt(g * h))} × ${num(share / 100)} = ${num((sqrt(g * h) * share) / 100)}`]],
            [pull * h, "That's v², so you still have to take the root.", "square-or-root", [`${num(pull)} × ${num(h)} = ${num(pull * h)}`]],
          ),
          solution: ["Lift a liter of the lower water into the upper layer, and the water around it carries almost all of its weight.", `Only ${num(share)} percent of the weight is left, as if g were just ${num(share / 100)} × 9.8 = ${num(pull)} m/s².`, `The layer is thin compared with a long wave, so we can use v = √(g h) with this weak pull: √(${num(pull)} × ${num(h)}) = ${num(v)} m/s.`],
          sense: v < 1.4 ? "That's slower than a walk. A slow ship can waste its whole engine power on waves like these, and from the deck you see almost nothing." : "That's still far slower than a wave on the upper surface would be.",
          // The energy account of the sled, with the weak pull: for a crest a, the water slows by v a/h, and v × v a/h = pull × a.
          proof: () => { const a = h / 1e6; return solve((q) => (q * q - (q * (1 - a / h)) ** 2) / 2 - pull * a, 0.001, 50); },
        });
      }
      if (kind === 2) {
        const [liquid, T, density] = r.pick([["water", 0.073, 1000], ["alcohol", 0.022, 790], ["mercury", 0.486, 13600], ["soapy water", 0.03, 1000], ["olive oil", 0.032, 920], ["glycerin", 0.063, 1260], ["seawater", 0.074, 1025], ["warm water", 0.066, 988]] as const), k = sqrt((g * density) / T), ask = r.pick(["speed", "length"] as const), slow = sqrt((2 * g) / k), L = (2 * PI) / k;
        const planet = r.pick([["", 9.8], ["", 9.8], [" in a tank on the Moon, where g is 1.62 m/s²", 1.62], [" in a tank on Mars, where g is 3.71 m/s²", 3.71]] as const), G = planet[1], kk = sqrt((G * density) / T), vv = sqrt((2 * G) / kk), LL = (2 * PI) / kk;
        if (G === 9.8 && (Math.abs(slow - vv) > 1e-9 || Math.abs(L - LL) > 1e-9)) return null;
        return either(r, ask === "speed" ? "cm/s" : "cm", "In the slowest wave, gravity and surface tension contribute equally: g/k = T k/ρ.", {
          question: `In deep ${liquid}${planet[0]}, waves follow v² = g/k + T k/ρ, with T = ${T} N/m and ρ = ${num(density)} kg/m³. ${ask === "speed" ? "How fast is the slowest wave, in cm/s?" : "How long is the slowest wave, from crest to crest, in cm?"}${G === 9.8 ? " Use g = 9.8." : ""}`,
          right: { value: ask === "speed" ? 100 * vv : 100 * LL, why: ask === "speed" ? `The two parts are equal at k = √(g ρ/T) = ${num(kk)} per meter. Each is ${num(G)}/${num(kk)} = ${num(G / kk)}, so v² = ${num((2 * G) / kk)} and v = ${num(100 * vv)} cm/s.` : `The two parts are equal at k = √(g ρ/T) = √(${num(G)} × ${num(density)} / ${T}) = ${num(kk)} per meter. The wavelength is 6.283 / ${num(kk)} = ${num(LL)} m, or ${num(100 * LL)} cm.` },
          wrong: ask === "speed" ? wrongs(
            [100 * sqrt(G / kk), "You only counted gravity. In this wave, surface tension adds just as much.", "one-part-only", [`√(${num(G)} / ${num(kk)}) = ${num(sqrt(G / kk))} m/s`, `${num(100 * sqrt(G / kk))} cm/s`]],
            [(200 * G) / kk, "That's v², and in units that no longer fit. You still have to take the root.", "square-or-root", [`2 × ${num(G)} / ${num(kk)} = ${num((2 * G) / kk)}`, `times 100: ${num((200 * G) / kk)}`]],
            [100 * 2 * sqrt(G / kk), "You added the two speeds, but it's the two parts of v² that add up.", "square-or-root", [`2 × √(${num(G)} / ${num(kk)}) = ${num(2 * sqrt(G / kk))} m/s`, `${num(200 * sqrt(G / kk))} cm/s`]],
          ) : wrongs(
            [100 / kk, "That's 1/k. The wavelength is 2π times as long.", "two-pi", [`1 / ${num(kk)} = ${num(1 / kk)} m`, `${num(100 / kk)} cm`]],
            [(200 * PI * T) / (G * density), "The root is missing, because g ρ/T is k², not k.", "square-or-root", [`6.283 × ${T} / (${num(G)} × ${num(density)}) = ${num((2 * PI * T) / (G * density))} m`, `${num((200 * PI * T) / (G * density))} cm`]],
            [100 * sqrt(T / density), "You left out gravity. Without it there would be no slowest wave, because longer waves would just get slower and slower.", "one-part-only", [`√(${T} / ${num(density)}) = ${num(sqrt(T / density))} m`, `${num(100 * sqrt(T / density))} cm`]],
          ),
          solution: ["Multiply the two parts, g/k and T k/ρ. The k cancels, so their product is the same for every wave.", "Two numbers with a fixed product have the smallest sum when they're equal. So g/k = T k/ρ.", `That gives k² = g ρ/T = ${num(G)} × ${num(density)} / ${T} = ${num(kk * kk)}, so k = ${num(kk)} per meter.`, ask === "speed" ? `Each part is then ${num(G)} / ${num(kk)} = ${num(G / kk)}. Together they make v² = ${num((2 * G) / kk)}, so v = ${num(vv)} m/s, or ${num(100 * vv)} cm/s.` : `The wavelength is 2π/k = 6.283 / ${num(kk)} = ${num(LL)} m, or ${num(100 * LL)} cm.`],
          sense: G < 9 ? "Where gravity is weak, surface tension matters even for longer waves, so the slowest wave is longer and slower than on Earth." : "For clean water the lesson got 1.7 cm and 23 cm a second.",
          // Try all wavelengths and keep the slowest.
          proof: () => { let best = Infinity, at = 0; for (let q = kk / 4; q < 4 * kk; q *= 1.0005) { const s = G / q + (T * q) / density; if (s < best) { best = s; at = q; } } return ask === "speed" ? 100 * sqrt(best) : (200 * PI) / at; },
        });
      }
      const from = r.pick([1000, 2000, 2500, 3000, 4000, 5000]), to = r.pick([4, 5, 8, 10, 15, 20, 25]), high = r.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.8]), grow = (from / to) ** 0.25, value = high * grow;
      if (value > 0.6 * to) return null;
      return either(r, "m", "The same energy has to pass every place each second. The energy over each square meter goes as the square of the height, and it moves at √(g h).", {
        question: `In the open ocean, where it's ${num(from)} m deep, a tsunami is ${num(high)} m high. It runs straight toward a coast without losing energy. How high is it where the water is ${to} m deep? The energy over each square meter goes as the square of the height, and it travels at √(g h).`,
        right: { value, why: `height² × √depth stays the same. The depth is ${num(from / to)} times smaller, so the height grows by the fourth root of that, which is ${long(grow)}. That makes it ${num(value)} m high.` },
        wrong: wrongs(
          [high * sqrt(from / to), "You used the square root of the depths. But it's the square of the height that grows by that, so there's one more root to take.", "square-or-root", [`√(${num(from)}/${to}) = ${long(sqrt(from / to))}`, `${num(high)} × ${long(sqrt(from / to))} = ${num(high * sqrt(from / to))}`]],
          [(high * from) / to, "You let the height grow in step as the depth shrinks. But it's the energy flow that stays the same, and that gives the fourth root.", "square-or-root", [`${num(high)} × ${num(from)} / ${to} = ${num((high * from) / to)}`]],
          [high, "The wave slows down, so its energy gets squeezed together, and the wave has to grow.", "one-speed", [`${num(high)} m, as before`]],
        ),
        solution: ["The same energy has to pass every place each second, and that's the energy over a square meter times the speed.", "So height² × √(g h) is the same everywhere, and the g drops out.", `The speed drops by a factor of √(${num(from)}/${to}) = ${long(sqrt(from / to))}, so height² grows by a factor of ${long(sqrt(from / to))}.`, `The height grows by the root of that, ${long(grow)}. So it's ${num(high)} × ${long(grow)} = ${num(value)} m.`],
        sense: "The wave also gets shorter as it slows down. That's how a swell you'd hardly notice at sea becomes a wall of water.",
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
        { value: 116.3, why: "You multiplied. That comes out slower than sound, and then there would be no shock lines at all.", mistake: "upside-down", work: ["340 × 0.342 = 116"] },
        { value: 17, why: "You divided by the degrees, but the rule needs the sine of the angle, 0.342.", mistake: "wrong-angle", work: ["340 / 20 = 17"] },
        { value: 2.924, why: "That's how many times faster than sound the bullet is, its Mach number. The question asks for m/s.", mistake: "stopped-early", work: ["1 / 0.342 = 2.92"] },
        { value: 1530, why: "You took 20° as a fraction of 90°, but a sine doesn't grow in step with the angle.", mistake: "wrong-angle", work: ["20 / 90 = 0.222", "340 / 0.222 = 1,530"] },
      ],
      solution: ["In one second the bullet goes v meters, and the sound it made at the start spreads 340 m.", "The bullet's distance is the longest side of a right triangle, and the 340 m is the side opposite the angle. So sin θ = 340 / v.", "Solve it for the speed: v = 340 / sin θ = 340 / 0.342 = 994 m/s."],
      sense: "That's nearly three times the speed of sound, which is about right for a rifle bullet. It has to be more than 340 m/s, or there would be no cone.",
    },
    // When does a supersonic plane make its boom?
    qnc9uk: {
      idea: "cone", level: 1, options: [{ mistake: "boom-at-barrier" }, null, { mistake: "boom-at-barrier" }],
      solution: ["As long as the plane is faster than sound, its noise piles up on a cone that it drags along behind it.", "The cone sweeps over the land the way a boat's wave runs along a shore.", "Each person hears one bang, when the cone passes. People farther along the path hear it later."],
      sense: "If the boom belonged to a single moment, only one town would ever hear it. Really it's heard on a long strip of land under the path.",
    },
    // A stronger push: the piston moves at 400 m/s and the front at 660 m/s.
    y4j5h9: {
      idea: "piston-front", level: 1,
      typed: [
        { value: 1.65, why: "You divided by the 400 m behind the air. The air is in the space between the piston and the front.", mistake: "sides-mixed", work: ["660 / 400 = 1.65"] },
        { value: 0.394, why: "The fraction is upside down. Squeezed air has to come out denser, not thinner.", mistake: "upside-down", work: ["260 / 660 = 0.394"] },
        { value: 1.538, why: "400 m is how far the piston moves, but the air that was swept up came from the whole 660 m.", mistake: "sides-mixed", work: ["400 / 260 = 1.54"] },
        { value: 1.941, why: "That's how many times faster than sound the front runs, not how dense the air is.", mistake: "stopped-early", work: ["660 / 340 = 1.94"] },
      ],
      solution: ["Follow it for one second. The front runs over 660 m of still air and sweeps all of it up.", "In the same second the piston moves 400 m.", "So all that air is now packed into 660 − 400 = 260 m.", "That makes it 660 / 260 = 2.54 times as dense."],
      sense: "That's more than the 2 times of the weaker push, and less than 6, the most any single shock can do in this gas.",
    },
    // A bore runs up a river that is 1 m deep. Behind the bore the water is 3 m deep.
    "1ap2bhw": {
      idea: "water-step", level: 2,
      typed: [
        { value: 58.8, why: "That's V², so you still have to take the root.", mistake: "square-or-root", work: ["9.8 × 3 × 4 / 2 = 58.8"] },
        { value: 5.11, why: "That's the speed of the water behind the bore. The bore itself is faster.", mistake: "sides-mixed", work: ["7.67 × (1 − 1/3) = 5.11"] },
        { value: 2.56, why: "You swapped the two depths. The 3 m behind go on top, and the 1 m ahead goes on the bottom.", mistake: "sides-mixed", work: ["9.8 × 1 × 4 / 6 = 6.53", "√6.53 = 2.56"] },
        { value: 3.13, why: "That's how fast a small wave runs in the still water ahead. A high step is faster.", mistake: "one-speed", work: ["√(9.8 × 1) = 3.13"] },
      ],
      solution: ["Ahead of the bore h = 1 m, and behind it H = 3 m.", "Counting matter and momentum gives V² = g H (H + h)/(2h).", "V² = 9.8 × 3 × (3 + 1) / (2 × 1) = 58.8.", "V = √58.8 = 7.67 m/s."],
      sense: "It's faster than a small wave in the still water ahead, which does 3.1 m/s. So nothing can run ahead and announce it, and that's what makes it a shock.",
    },
    // Why does a strong sound wave get steeper as it travels?
    "5picnn": {
      idea: "steepening", level: 1, options: [{ mistake: "outside-cause" }, { mistake: "outside-cause" }, null],
      solution: ["Compare the crest, where the air is squeezed, with the trough ahead of it.", "In the crest the air is warmer, and it's moving forward itself. Both make this part of the wave faster.", "So the crest gains on the trough, and the front between them gets steeper and steeper."],
      sense: "Nothing outside the wave is needed. It would steepen in perfectly still air, even with no losses at all.",
    },
    // P waves go at 6 km/s and S waves at 3.5 km/s.
    "35sxq4": {
      idea: "quake-delay", level: 2,
      typed: [
        { value: 70, why: "You let the S wave travel for 20 seconds, but it traveled for much longer. The 20 seconds only began when the P wave arrived.", mistake: "gap-is-not-travel", work: ["20 × 3.5 = 70"] },
        { value: 120, why: "You let the P wave travel for 20 seconds. But the clock didn't start at the earthquake. It started when this wave arrived.", mistake: "gap-is-not-travel", work: ["20 × 6 = 120"] },
        { value: 50, why: "You multiplied the gap by the difference of the speeds. That's how far apart two waves are after 20 seconds, not how far away the earthquake was.", mistake: "gap-is-not-travel", work: ["20 × (6 − 3.5) = 50"] },
        { value: 2.38, why: "You multiplied by the gap for one kilometer. We want to know how many of those fit into the 20 seconds, so divide.", mistake: "upside-down", work: ["20 × 0.119 = 2.38"] },
      ],
      solution: ["For one kilometer, the P wave needs 1/6 = 0.167 s and the S wave 1/3.5 = 0.286 s.", "So with every kilometer the S wave falls 0.119 s farther behind.", "How many kilometers does it take to make 20 seconds? 20 / 0.119 = 168 km."],
      sense: "Put it back in: 168 / 3.5 = 48 s and 168 / 6 = 28 s. The difference is 20 s, just as measured.",
    },
    // No shear wave can cross the middle of the Earth. What does that show?
    tkzejg: {
      idea: "shear-needs-shape", level: 1, options: [null, { mistake: "gone-means-empty" }, { mistake: "gone-means-empty" }],
      solution: ["A shear wave bends the material sideways, and the material has to spring back into shape.", "Solids do that, but a liquid doesn't, because it takes on any shape without resisting.", "Squeeze waves do cross the middle, so there's something in there. It just doesn't spring back, so it's liquid."],
      sense: "Shear waves that miss the core are recorded very far away, so distance isn't the reason. And a hollow would stop the squeeze waves too.",
    },
    // A thin twig stands in a stream that flows at 30 cm a second.
    "1gez5du": {
      idea: "lump-and-crest", level: 3, options: [{ mistake: "bottom-or-not" }, null, { mistake: "crest-is-energy" }],
      solution: ["Both kinds of wave stand still beside the twig. So the crests of both move upstream at 30 cm/s, exactly as fast as the water carries them down.", "But the energy doesn't go with the crests. For ripples, where surface tension pulls, the group is faster than the crests. For longer waves, where gravity pulls, it's slower.", "So the energy of the ripples gets ahead of the twig against the stream, and the energy of the longer waves is carried down behind it."],
      sense: "The lesson's graph shows two waves that run at 30 cm a second, one about 5 cm long and one about 0.6 cm. The short one stands in front and the long one behind.",
    },
    // A storm far out at sea makes long waves whose crests move at 20 m/s in deep water.
    c2dndy: {
      idea: "lump-and-crest", level: 1,
      typed: [
        { value: 13.89, why: "You followed the crests. What arrives is the group, and in deep water it's only half as fast.", mistake: "crest-is-energy", work: ["1,000,000 / 20 = 50,000 s", "50,000 / 3,600 = 13.9 hours"] },
        { value: 100, why: "You divided kilometers by meters per second. That gives thousands of seconds, not hours.", mistake: "units-lost", work: ["1,000 / 10 = 100"] },
        { value: 100000, why: "That's the time in seconds, but the question asks for hours.", mistake: "stopped-early", work: ["1,000,000 / 10 = 100,000"] },
        { value: 55.6, why: "You cut the speed in half twice. The crests do 20 m/s, so the group does half of that, 10 m/s.", mistake: "crest-is-energy", work: ["1,000,000 / 5 = 200,000 s", "200,000 / 3,600 = 55.6 hours"] },
      ],
      solution: ["What arrives is the group of waves with its energy. In deep water it goes at half the speed of the crests, 10 m/s.", "1,000 km is 1,000,000 m.", "That takes 1,000,000 / 10 = 100,000 s. Divide by 3,600, and it's 27.8 hours."],
      sense: "That's more than a day. Surfers see a storm on the weather map and know when to go to the beach.",
    },
    // A wave 100 m long runs over water 25 m deep.
    "11sjfn0": {
      idea: "water-speed", level: 2,
      typed: [
        { value: 12.49, why: "You left out the tanh. That's the speed on deep water, but this wave feels the bottom a little.", mistake: "bottom-or-not", work: ["9.8 × 15.9 = 156", "√156 = 12.5"] },
        { value: 15.65, why: "That's the rule for very long waves. This one is too short for it, compared with the depth.", mistake: "bottom-or-not", work: ["√(9.8 × 25) = 15.7"] },
        { value: 29.98, why: "You used the wavelength for 1/k. It has to be divided by 2π.", mistake: "two-pi", work: ["9.8 × 100 × 0.917 = 899", "√899 = 30.0"] },
        { value: 143, why: "That's v², so you still have to take the root.", mistake: "square-or-root", work: ["15.9 × 9.8 × 0.917 = 143"] },
      ],
      solution: ["1/k is the wavelength divided by 2π: 100 / 6.283 = 15.9 m.", "In deep water v² would be 9.8 × 15.9 = 156.", "The bottom makes it smaller by the factor tanh(k h) = 0.917, so v² is 156 × 0.917 = 143.", "The root is 12.0 m/s."],
      sense: "That's a bit less than the 12.5 m/s of deep water. The water is a quarter of a wavelength deep, so the wave is just beginning to feel the bottom.",
    },
    // In shallow water, wave speed is √(g × depth). How fast is a tsunami?
    "10q90d8": {
      idea: "water-speed", level: 1,
      typed: [
        { value: 40000, why: "That's v², so you still have to take the root.", mistake: "square-or-root", work: ["10 × 4,000 = 40,000"] },
        { value: 63.25, why: "You left out g, the pull that drives the wave.", mistake: "one-part-only", work: ["√4,000 = 63.2"] },
        { value: 12649, why: "You only took the root of g. The depth belongs under the root too.", mistake: "square-or-root", work: ["√10 × 4,000 = 12,649"] },
        { value: 6.325, why: "You put in the depth as 4 kilometers. With g in m/s², it has to be 4,000 m.", mistake: "units-lost", work: ["√(10 × 4) = 6.32"] },
      ],
      solution: ["A tsunami is more than 100 km long, so for a wave like that even 4 km of water is shallow.", "v² = g h = 10 × 4,000 = 40,000.", "v = √40,000 = 200 m/s."],
      sense: "That's 720 km/h, so it crosses an ocean in less than a day.",
    },
    // Why does a wave steepen and break near the shore?
    "1gsd6cn": {
      idea: "steepening", level: 1, options: [null, { mistake: "outside-cause" }, { mistake: "outside-cause" }],
      solution: ["In shallow water the speed is √(g h). The front of the wave gets into shallow water first and slows down.", "The back is still over deeper water, so it's faster and catches up. The same energy is now in a shorter wave, so the wave gets higher.", "In the end the crest is in noticeably deeper water than the trough ahead of it, so it outruns the trough and topples over."],
      sense: "It happens on calm days, and in fresh water too, on the shore of any lake with a gently sloping bottom.",
    },
  },
};
