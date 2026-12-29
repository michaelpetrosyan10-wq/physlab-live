/** The coach for "Light from moving things". See README.md in the folder above. */
import { fromCases, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { capital, many, num, PEOPLE, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "seen-when-sent", habit: "viewpoint", name: "Forgot that light takes time",
    thinking: "Light crosses a room in a few billionths of a second, so nobody ever has to think about its trip. You left the trip out, or you gave every signal the same one.",
    why: [
      "Watch someone far away hammer a post. You see the hammer come down, and you hear the knock later, because sound needs time to reach you. If you walk toward the post, the gap shrinks with every step. Light does the same, only faster. From the Sun it takes eight minutes.",
      "Now suppose the thing comes closer while it's sending. Its last signal has less far to go than its first one, so the signals arrive bunched up. At half the speed of light, clicks sent 10 seconds apart reach you 5 seconds apart.",
    ],
    fix: "For every event, write down two times: when it happens, and when its light reaches you. The second one is later by the distance divided by c.",
    always: "Time seen = time sent + distance / c, for each event separately.",
  },
  {
    id: "toward-and-away", habit: "direction", name: "Mixed up toward and away",
    thinking: "You had the right pieces, but one sign went the other way. The same formula works for coming and for going, so it's easy to flip a sign.",
    why: [
      "Think of a siren on the road. It sounds higher while it's coming and lower once it has passed. Coming means a higher frequency, shorter waves and shorter times, and going away means the opposite of all three.",
      "You can also test a sign in your head. Suppose the thing comes at you almost as fast as light. It nearly keeps up with its own signals, so an hour's worth of them has to arrive almost all at once. If your sign turns that hour into two hours, it belongs to something that's moving away.",
    ],
    fix: "Before you calculate, say whether the answer should come out larger or smaller. Then choose the sign that does that.",
    always: "Coming: times shrink, frequency goes up. Check your sign against that.",
  },
  {
    id: "one-effect-only", habit: "part", name: "Counted only one of two effects",
    thinking: "Two things happen when something moves fast. Its crests get crowded or spread out, and its clock runs slow. Either one makes a good explanation by itself, so it's easy to stop after one.",
    why: [
      "Take a lamp flying past you sideways at half the speed of light. It isn't getting closer or farther away, so nothing crowds its crests, and yet its light arrives with only 0.866 of its frequency. That's the slow clock, all by itself.",
      "Now take one that comes straight at you at that speed. Crowding alone would double the frequency, and the slow clock alone would multiply it by 0.866. What people actually measure is 2 × 0.866 = 1.73, so both effects are there.",
    ],
    fix: "Write down both factors before you start: one for the crowding of the crests, and the root for the slow clock.",
    always: "Always two factors: crowded crests and a slow clock.",
  },
  {
    id: "wave-or-frequency", habit: "names", name: "Mixed up wavelength and frequency",
    thinking: "Both numbers describe the same light, and people say that both of them shift, so it's easy to use one where the other belongs. But when one goes up, the other goes down.",
    why: [
      "Shake the end of a long rope, slowly at first and then fast. Slow shaking makes long waves, and fast shaking makes short ones. If you double the frequency you get half the wavelength, because the two multiplied give the speed, and that stays the same.",
      "So light that arrives with twice its wavelength has half its frequency. It's redder, and each photon carries half the energy. If you mix the two up, a source that's running away from you will seem to be rushing at you.",
    ],
    fix: "Check which of the two you have. To get to the other one, or from a wavelength to the energy, flip the ratio.",
    always: "Longer wave, lower frequency, less energy.",
  },
  {
    id: "power-left-out", habit: "scaling", name: "Left out a power",
    thinking: "You saw which quantity matters, but you let the answer grow in step with it, or used the wrong power. Most things in daily life do go in step. Twice the bread costs twice as much.",
    why: [
      "An electron with γ = 1,000 falls half a millimeter behind light on every kilometer. With γ = 2,000 you might expect a quarter of a millimeter, but it's an eighth. The rule is 1/(2γ²), so doubling γ makes the lag four times smaller.",
      "Distance works like that too. If you go twice as far from the Sun, you get a quarter of the light and not half of it, because the same light is spread over a sphere with four times the area.",
    ],
    fix: "Write down the rule with its powers first. Then use the factor as many times as the power says.",
    always: "Look at the power first, then use the factor that many times.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is right, and you need it. It's just a step on the way to what the question asked. After that much work, any number starts to feel like the end.",
    why: [
      "Take the sky of a fast traveler. At half the speed of light, a star straight to your side gets cos θ′ = 0.5. That isn't an angle yet. You still have to find the angle with that cosine, which is 60°.",
      "Or take a lamp that shines for 60 seconds while it comes at you at 0.95 of light speed. Its light saves 57 seconds on the way. That's true, but it isn't how long you see the lamp shine. You see it for the 3 seconds that are left.",
    ],
    fix: "Say in words what your number is. Then compare that with the last sentence of the question.",
    always: "Say what your number is, then reread the question.",
  },
  {
    id: "upside-down", habit: "sums", name: "Turned the fraction over",
    thinking: "You had the right numbers but turned the fraction over, or multiplied where you should have divided. That happens to everyone, because nothing in a formula warns you.",
    why: [
      "A huge number in the wrong place can warn you. The speed of light is 300 million meters per second. If you multiply by it instead of dividing, a 1 watt flashlight would push your hand with the weight of a loaded cargo ship.",
      "You can also ask what should happen if you had more of something. Light with more energy has to push harder, and a heavier sail has to speed up less. If your formula says the opposite, it's upside down.",
    ],
    fix: "Before you trust a fraction, ask yourself: if this gets larger, should the answer get larger or smaller?",
    always: "Make one number huge and see if the answer goes the right way.",
  },
  {
    id: "looks-decide", habit: "everyday", name: "Went by the first impression",
    thinking: "You went by what stands out first, like how bright something is, what color it has, or a cause that sounds familiar, such as heat. That's how we tell things apart every day, and it nearly always works.",
    why: [
      "A candle on your desk looks brighter than any star, though it's a far weaker lamp. How bright something looks depends on how strong it is and also on how close. Color can fool you too. A white wall looks red at sunset, and nobody has painted it.",
      "What the light keeps on its way to you is its pattern: whether it has sharp colors and which ones, and whether it shakes along one line. Even if the whole pattern is shifted, you still recognize it, like a tune played in a higher key.",
    ],
    fix: "Look for the pattern. Sharp colors or a smooth spread? Known lines in their usual places, or all shifted? Polarized or not?",
    always: "Don't go by how bright or how red. Look for the pattern.",
  },
  {
    id: "light-cannot-push", habit: "everyday", name: "Thought light can't push",
    thinking: "Light has no mass, and you learned that momentum is mass times velocity, so it seems light has none to give. And nobody has ever felt a lamp push them.",
    why: [
      "Look at photographs of comets. The dust tail always points away from the Sun, even when the comet is on its way out again and has to fly tail first. Something coming from the Sun must be pushing it.",
      "You don't feel it because it's so weak. Full sunlight pushes on your whole body with about two millionths of a newton, the weight of a small grain of sand. And m v is only the rule for slow things that have mass. The rule that works for everything gives light p = E/c.",
    ],
    fix: "Every beam and every photon has momentum, its energy divided by c. Whatever absorbs the light or turns it aside gets some of it.",
    always: "Light carries momentum too: its energy divided by c.",
  },
  {
    id: "way-back", habit: "part", name: "Miscounted the trip back",
    thinking: "When light hits something, it may stay there or it may be sent back. The beam that arrives looks the same either way, so the difference is easy to miss.",
    why: [
      "Stand on ice and catch a heavy ball, and you slide back a little. Then throw the ball back where it came from, and you get the same push again. A mirror does both of those to light, while black cloth only catches it.",
      "A radar wave that hits a car gets shifted twice for the same reason. First the car runs into the waves, and then it sends them back while it's moving, like a moving lamp.",
    ],
    fix: "Follow the light until it's gone for good. Count what happens when it arrives, and again when it leaves.",
    always: "Does the light come back? Then it counts twice.",
  },
  {
    id: "fixed-not-share", habit: "scaling", name: "Mixed up amount and percent",
    thinking: "Some changes are a fixed amount and others are a percentage, and you used one where the other belongs. Sales tax and discounts come in percent, so it's natural to expect that everywhere.",
    why: [
      "Think of a 2 dollar fee on every ticket. It makes a 10 dollar ticket 20 percent more expensive, but you'd hardly notice it on a 1,000 dollar ticket. The Compton change is a fee like that. Every wave that bounces straight back grows by 0.0049 nm, long or short. For an X-ray of 0.05 nm that's 10 percent, and for green light it's practically nothing.",
      "The Doppler shift is more like a tax. Every wave grows by the same percentage, so a long wave gains more nanometers than a short one.",
    ],
    fix: "Ask what's the same for every wave, the nanometers or the percent. Then work out the other one.",
    always: "Fee or tax? Same amount for all, or same percent for all?",
  },
  {
    id: "angle-turned", habit: "direction", name: "Used the wrong part of an angle",
    thinking: "These formulas need one particular piece of a slanted motion or a turn: a cosine, a sine or 1 − cos θ, measured from one particular direction. It's easy to grab the one next to it, or to use the whole thing.",
    why: [
      "Test it where you already know the answer. Light that wasn't turned at all hasn't hit anything, so its wave can't have grown. There θ = 0 and cos θ = 1, and 1 − cos θ gives zero, as it should. 1 + cos θ doesn't.",
      "Or take a ship that crosses your view at a right angle. It isn't getting any closer, so none of its speed should crowd the crests. The cosine of 90° is 0, and that's why the formula has v cos θ in it.",
    ],
    fix: "Draw the angle and mark where it starts. Then test your formula at 0°, 90° or 180°, where you know what has to come out.",
    always: "Try 0° and 90° first, where you know the answer.",
  },
  {
    id: "lost-units", habit: "units", name: "Lost a unit or a power of ten",
    thinking: "The numbers here run from billionths of a meter up to hundreds of millions of meters per second. It's easy to lose a step between two units, and the digits still look right.",
    why: [
      "The Earth's motion tilts starlight by v/c = 0.0001. If that were in degrees, it would be about a third of an arcsecond, and nobody in the 1720s could have seen it. But it's in radians. One radian is about 57 degrees, so it comes to about 20 arcseconds.",
      "The same digits with a different unit mean something completely different. A wave of 2.5 nanometers is an X-ray, and a wave of 2.5 millimeters is a radio wave.",
    ],
    fix: "Get everything into one set of units before you calculate, and write the unit next to every number along the way.",
    always: "Units first, then the calculation, with units on every line.",
  },
  {
    id: "own-numbers", habit: "viewpoint", name: "Gave everyone the same numbers",
    thinking: "The lamp was built for one color, and the star is where it is. So it seems that frequency, wavelength and direction belong to the light itself, and that everyone who measures them should get the same.",
    why: [
      "Sit still in a boat on evenly spaced waves and count the bumps in a minute. If you drive against the waves, you get more bumps. If you drive along with them, exactly as fast as they move, you get none at all. The waves were the same every time, so how many you meet depends on you.",
      "Direction depends on you as well. If rain is falling straight down, a friend who stands still gets it from above, but when you run, it hits you in the face.",
      "What doesn't depend on you is a count between two events. From the moment the boat leaves the pier until it touches the buoy, everyone who watches counts the same crests passing under it.",
    ],
    fix: "Ask who measured a number, and how that person is moving. Counts are the same for everyone, but frequencies, wavelengths and directions aren't.",
    always: "Whose clock, whose ruler? Counts are the same for everyone.",
  },
  {
    id: "slow-rule-fast", habit: "limits", name: "Used the slow rule at high speed",
    thinking: "For cars, planets and most stars the shift is just v/c, and that works very well. So it's tempting to use it for everything.",
    why: [
      "Try it on a wave that arrives 3 times as long as it was sent. It has grown by 2 of its own lengths, so the slow rule says the source is moving away at 2 times the speed of light. Nothing can do that. The full rule says 80 percent of light speed.",
      "The slow rule leaves out the square of v/c. For the Earth going around the Sun, that square is one part in a hundred million, so you'd never miss it. At 0.6 of light speed it's 0.36, and then you can't ignore it.",
    ],
    fix: "Use v/c by itself only far below the speed of light. Above about a tenth of light speed, use the full formula with the root.",
    always: "Is v close to c? Then use the full formula, root and all.",
  },
  {
    id: "energy-is-momentum", habit: "names", name: "Mixed up energy and momentum",
    thinking: "Both tell you how much a beam or a photon brings, and for light they always grow together. With c = 1 they're even the same number. So it's easy to use one for the other, or to let the c² from the famous E = m c² slip in.",
    why: [
      "The units settle it. A joule is a newton times a meter, and momentum is a newton times a second. So to get from joules to momentum you divide by a speed, once. If you divide by c², you get kilograms, which is a mass.",
      "And one can be large while the other is tiny. Sunlight brings 1,000 joules every second to a black square meter, which is enough to feel warm right away, but it pushes that square meter with only three millionths of a newton.",
    ],
    fix: "For light: momentum = energy / c, and force = power / c. One c, not two.",
    always: "To get the push, divide by c once.",
  },
];

const C = 3e8;
/** The growth of a wave thrown aside by an electron at 90°, in picometers. */
const STEP = 2.43;
/** Cosine of an angle in degrees, with a true zero at 90. */
const cos = (degrees: number) => Math.round(Math.cos((degrees * Math.PI) / 180) * 1e12) / 1e12;
const angle = (cosine: number) => (Math.acos(cosine) * 180) / Math.PI;
/** A number inside a product: (−0.5). */
const inside = (n: number, digits = 3) => (n < 0 ? `(${num(n, digits)})` : num(n, digits));
/** A number to divide by: (2.5 × 10⁷). */
const by = (n: number) => { const text = num(n); return text.includes("×") ? `(${text})` : text; };
/** "+ 0.5" or "− 0.5". */
const sign = (n: number, digits = 3) => `${n < 0 ? "−" : "+"} ${num(Math.abs(n), digits)}`;
/** Follows two crests of a lamp that moves in a plane, light speed 1, and counts how many arrive in a second. You sit at 0, 0. `ahead` is the cosine between its motion and the way to you. */
const counted = (v: number, ahead = 1, slowClock = true) => {
  const far = 1e7, side = Math.sqrt(1 - ahead * ahead), crests = 1000, between = slowClock ? 1 / Math.sqrt(1 - v * v) : 1;
  const arrives = (n: number) => { const t = n * between; return t + Math.hypot(far - v * ahead * t, v * side * t); };
  return crests / (arrives(crests) - arrives(0));
};
/** The angle at which a fast traveler sees a star, from the half-angle rule and not from the rule of the lesson. */
const tilted = (theta: number, v: number) => (2 * Math.atan(Math.sqrt((1 - v) / (1 + v)) * Math.tan((theta * Math.PI) / 360)) * 180) / Math.PI;
/** How much sooner you see an electron come around by 1/γ than it really took, in radii / c. The flash lasts this long. */
const flash = (gamma: number) => { const v = Math.sqrt(1 - 1 / gamma ** 2), a = 1 / gamma; return a / v - Math.sin(a); };

const SPANS = [[30, "seconds"], [40, "seconds"], [50, "seconds"], [80, "seconds"], [10, "minutes"], [15, "minutes"], [20, "minutes"], [45, "minutes"], [8, "hours"], [12, "hours"], [24, "hours"], [20, "days"], [60, "days"], [100, "days"]] as const;
const single = (unit: string) => unit.slice(0, -1);

const squeezedTime = (r: Parameters<Idea["make"]>[0], level: number): Made | null => {
  if (level === 1) {
    const v = r.pick([0.2, 0.25, 0.4, 0.5, 0.6, 0.7, 0.75, 0.8, 0.9, 0.95, 0.98]), [T, unit] = r.pick(SPANS), near = r.chance(0.65), t = round(T * (near ? 1 - v : 1 + v), 10), way = near ? "toward" : "away from", one = single(unit);
    const [story, ask] = r.pick([
      [`A ship is flying straight ${way} you at ${v} of light speed. By your clocks, its captain talks to you by radio for ${T} ${unit}.`, `How many ${unit} does the talk last when you hear it?`],
      [`A probe is flying straight ${way} you at ${v} of light speed. By your clocks, it switches its lamp on, and ${T} ${unit} later it switches it off again.`, `For how many ${unit} do you see the lamp shining?`],
      [`A star throws out a cloud of hot gas straight ${way} us at ${v} of light speed. By our clocks, the cloud glows for ${T} ${unit}.`, `For how many ${unit} do we see it glowing?`],
      [`A rocket is flying straight ${way} you at ${v} of light speed. By your clocks, it sends two short flashes ${T} ${unit} apart.`, `How many ${unit} apart do they reach you?`],
    ] as const);
    return {
      question: `${story} ${ask}`,
      right: { value: t, why: `In ${T} ${unit} it gets ${v} × ${T} = ${num(T * v)} light-${unit} ${near ? "closer" : "farther away"}. So the end arrives that much ${near ? "sooner, and everything is squeezed" : "later, and everything is stretched"}: ${T} ${near ? "−" : "+"} ${num(T * v)} = ${num(t)}.` },
      wrong: [
        { value: T, why: `That's how long it lasts out there. But by the end the thing is ${near ? "closer to" : "farther from"} you than it was at the beginning, so the light from the end has a ${near ? "shorter" : "longer"} trip.`, mistake: "seen-when-sent", work: [`Sent for ${T} ${unit}, seen for ${T} ${unit}`] },
        { value: T * (near ? 1 + v : 1 - v), why: `The size of the change is right, but it goes the other way. The thing is ${near ? "coming closer, so the end has less far to go" : "moving away, so the end has farther to go"}.`, mistake: "toward-and-away", work: [`${T} ${near ? "+" : "−"} ${num(T * v)} = ${num(T * (near ? 1 + v : 1 - v))}`] },
        { value: T * v, why: `${num(T * v)} ${unit} is how much ${near ? "sooner" : "later"} the end arrives than it would from something at rest. It isn't how long the whole thing lasts.`, mistake: "stopped-early", work: [`${v} × ${T} = ${num(T * v)}`] },
        { value: T / (near ? 1 - v : 1 + v), why: "You divided by the factor. That's right for a frequency, but a time goes the opposite way.", mistake: "upside-down", work: [`${T} / ${by(near ? 1 - v : 1 + v)} = ${num(T / (near ? 1 - v : 1 + v))}`] },
      ],
      typed: { unit, hint: `How far does it move in ${T} ${unit}, in light-${unit}? That's how much ${near ? "less" : "more"} time the last light needs.` },
      solution: [`A light-${one} is how far light goes in one ${one}. At ${v} of light speed, the thing moves ${v} × ${T} = ${num(T * v)} light-${unit} while it's sending.`, `So its last light has ${num(T * v)} light-${unit} ${near ? "less" : "more"} to go than its first light, and arrives ${num(T * v)} ${unit} ${near ? "sooner" : "later"} than it would have from the old place.`, `For you it lasts ${T} ${near ? "−" : "+"} ${num(T * v)} = ${many(t, one)}.`],
      sense: near ? `It has to be shorter than ${T}, and it would shrink to nothing if the thing were as fast as its own light.` : `It has to be longer than ${T}, but never more than twice as long, because nothing moves away faster than light.`,
      // Another way: a snapshot at the moment when the sending ends. The beginning has gone T light-units ahead, the end is at the sender. The length of this train of light passes you at light speed.
      proof: () => { const front = near ? T : -T, sender = v * T; return Math.abs(front - sender); },
    };
  }
  if (level === 2) {
    const kind = r.int(0, 2);
    if (kind === 0) {
      const v = r.pick([10, 20, 25, 30, 40, 50, 60, 70, 75, 80, 90, 95]), near = r.chance(0.6), [T, unit] = r.pick([[40, "seconds"], [60, "seconds"], [80, "seconds"], [20, "minutes"], [60, "minutes"], [40, "hours"], [100, "days"]] as const), t = (T * (near ? 100 - v : 100 + v)) / 100;
      const thing = r.pick(["probe", "spaceship", "rocket stage", "cloud of hot gas"]), does = thing === "cloud of hot gas" ? "glows" : "signals";
      return {
        question: `By your clocks, a ${thing} ${does} for ${T} ${unit} while it flies straight ${near ? "toward" : "away from"} you. What reaches you lasts ${many(t, single(unit))}. How fast is it flying, in percent of light speed?`,
        right: { value: v, why: `Its last light arrives ${num(Math.abs(T - t))} ${unit} ${near ? "sooner" : "later"} than it would have from the starting place. So it moved ${num(Math.abs(T - t))} light-${unit} in ${T} ${unit}, and that's ${v}% of light speed.` },
        wrong: [
          { value: (100 * t) / T, why: `That compares how long you saw it with how long it was sent. It's the factor 1 ${near ? "−" : "+"} v/c, and you still have to get v out of it.`, mistake: "stopped-early", work: [`${num(t)} / ${T} = ${num(t / T)}`] },
          { value: (100 * Math.abs(T - t)) / t, why: `It moved those ${num(Math.abs(T - t))} light-${unit} while it was sending, and that took ${T} ${unit}, not ${num(t)}.`, mistake: "upside-down", work: [`${num(Math.abs(T - t))} / ${num(t)} = ${num(Math.abs(T - t) / t)}`] },
        ],
        typed: { unit: "%", hint: `How much ${near ? "shorter" : "longer"} did the time get? The distance it moved is how far light goes in that much time.` },
        solution: [`Sent: ${T} ${unit}. Received: ${many(t, single(unit))}. The difference is ${num(Math.abs(T - t))} ${unit}.`, `The difference comes from the distance. The last light had ${num(Math.abs(T - t))} light-${unit} ${near ? "less" : "more"} to go than the first.`, `So in ${T} ${unit} the thing moved ${num(Math.abs(T - t))} light-${unit}. That's ${num(Math.abs(T - t))} / ${T} = ${num(v / 100)} of light speed, or ${v}%.`],
        sense: near ? "The more the time is squeezed, the closer it is to light speed." : "Moving away can stretch a time to twice its length at most.",
        proof: () => solve((s) => { const at = (when: number) => when + Math.abs(500 + (near ? -1 : 1) * (s / 100) * when); return at(T) - at(0) - t; }, 0, 99.99),
      };
    }
    if (kind === 1) {
      const v = r.pick([0.5, 0.6, 0.7, 0.75, 0.8, 0.9, 0.95, 0.96, 0.98, 0.99]), k = 1 / (1 - v), field = r.chance(0.5), who = r.pick(["electron", "proton", "positron"]);
      return {
        question: field
          ? `Two ${who}s have the same sideways acceleration. One is slow, and the other is rushing straight at you at ${v} of light speed. How many times stronger is the field you get from the fast one? The field follows the acceleration that you see.`
          : `A fast ${who} is rushing straight at you at ${v} of light speed when it gets a push to the side. How many times larger does its sideways acceleration look to you than it really is?`,
        right: { value: k * k, why: `You see the time squeezed ${num(k)} times, but the ${who} still gets just as far to the side. The time is squared in ½ a t², so the acceleration looks ${num(k)}² = ${num(k * k)} times larger.` },
        wrong: [
          { value: k, why: `${num(k)} is how much the time is squeezed. The time comes into x = ½ a t² twice, so this factor does too.`, mistake: "power-left-out", work: [`1 / (1 − ${v}) = ${num(k)}`] },
          { value: 1, why: "The light from each later moment has less far to go, so you see the motion sped up, and that makes the acceleration look larger.", mistake: "seen-when-sent", work: ["Same acceleration, same field"] },
          { value: 1 / (1 + v) ** 2, why: "That's for something moving away from you, where the motion looks slowed down.", mistake: "toward-and-away", work: [`1 / (1 + ${v})² = ${num(1 / (1 + v) ** 2)}`] },
        ],
        typed: { unit: "times", hint: "First, how many times is the time squeezed? Then look at how the time comes into x = ½ a t²." },
        solution: [`While it rushes at you, t seconds of its motion reach you in t (1 − ${v}) = ${num(1 - v)} t seconds. It's like a movie running ${num(k)} times as fast.`, "The distance to the side, x = ½ a t², is the same for everyone.", `To get that far in a time ${num(k)} times shorter, the acceleration you see must be ${num(k)} × ${num(k)} = ${num(k * k)} times larger${field ? ", and the field with it" : ""}.`],
        sense: "That's why a charge coming straight at you sends such a strong flash.",
        // Another way: watch the film. Take three moments of the motion, note when each is seen, and read the bend of the curve.
        proof: () => { const seen = (t: number) => 50 - v * t + t, h = 0.01, x = (t: number) => t * t / 2, [a, b, c] = [seen(1 - h), seen(1), seen(1 + h)]; return ((x(1 + h) - x(1)) / (c - b) - (x(1) - x(1 - h)) / (b - a)) / ((c - a) / 2); },
      };
    }
    const D = r.pick([20, 30, 40, 50, 60]), v = r.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.75, 0.8]), T = r.pick([10, 15, 20, 25, 30, 40]), left = D - v * T, seen = T + left;
    if (left < 2) return null;
    return {
      question: `A ship is ${D} light-minutes away and flying straight at you at ${v} of light speed. By your clocks, it sends one flash now and a second one ${T} minutes from now. How many minutes from now do you see the second flash?`,
      right: { value: seen, why: `It's sent at ${T} minutes, from ${D} − ${num(v * T)} = ${num(left)} light-minutes away. So it arrives at ${T} + ${num(left)} = ${num(seen)} minutes.` },
      wrong: [
        { value: T + D, why: `You gave the second flash the same trip as the first. By then the ship is ${num(v * T)} light-minutes closer.`, mistake: "seen-when-sent", work: [`${T} + ${D} = ${T + D}`] },
        { value: left, why: `${num(left)} minutes is how long the second flash travels, but it doesn't leave until ${T} minutes from now.`, mistake: "stopped-early", work: [`${D} − ${v} × ${T} = ${num(left)}`] },
        { value: T, why: "That's when the second flash is sent. You don't see it until it has crossed the distance to you.", mistake: "seen-when-sent", work: [`Sent at ${T}, so seen at ${T}`] },
        { value: T + D + v * T, why: "The ship is getting closer, so the trip gets shorter, not longer.", mistake: "toward-and-away", work: [`${T} + ${D} + ${num(v * T)} = ${num(T + D + v * T)}`] },
      ],
      typed: { unit: "minutes", hint: "For the second flash, ask two things: when does it leave, and from how far away?" },
      solution: [`The second flash leaves ${T} minutes from now.`, `By then the ship has flown ${v} × ${T} = ${num(v * T)} light-minutes, so it's ${D} − ${num(v * T)} = ${num(left)} light-minutes away.`, `Light needs ${num(left)} minutes for that, so you see the flash at ${T} + ${num(left)} = ${num(seen)} minutes.`],
      sense: `The first flash reaches you at ${D} minutes. The second comes only ${num(seen - D)} minutes after it, though they were sent ${T} minutes apart.`,
      proof: () => { let light = D - v * T, t = T; const dt = 0.001; while (light > 0) { light -= dt; t += dt; } return t; },
    };
  }
  const kind = r.int(0, 3);
  if (kind <= 1) {
    const [near, side, whole] = r.pick([[24, 7, 25], [12, 5, 13], [15, 8, 17], [40, 9, 41], [4, 3, 5]] as const), v = r.pick([0.9, 0.95, 0.98, 0.99]), T = r.pick([10, 20, 50, 100]), closer = (v * T * near) / whole, aside = (v * T * side) / whole, wait = T - closer, look = aside / wait;
    const thing = r.pick(["A galaxy throws out a glowing cloud", "A black hole shoots out a blob of hot gas", "The core of a quasar flings out a bright knot of gas"]);
    return {
      question: `${thing} at ${v} of light speed, toward us but at an angle. For every ${whole} light-years it flies, it gets ${near} closer to us and moves ${side} to the side. How fast does it seem to move sideways, compared with the speed of light?`,
      right: { value: look, why: `In ${T} years it moves ${num(aside, 5)} light-years to the side and gets ${num(closer, 5)} closer. So we see all of it within ${T} − ${num(closer, 5)} = ${num(wait, 5)} years, and ${num(aside, 5)} / ${num(wait, 5)} = ${num(look)}.` },
      wrong: [
        { value: (v * side) / whole, why: "That's how fast it really moves to the side. But it runs close behind its own light, so we see years of its trip in a short time.", mistake: "seen-when-sent", work: [`${v} × ${side} / ${whole} = ${num((v * side) / whole, 4)}`] },
        { value: (v * side) / whole / (1 - v), why: `You let its whole speed bring it closer. Out of every ${whole} light-years, only ${near} do that.`, mistake: "angle-turned", work: [`${num((v * side) / whole, 4)} / (1 − ${v}) = ${num((v * side) / whole / (1 - v))}`] },
        { value: T / wait, why: "That's how much the time is squeezed. You still have to combine it with the distance to the side.", mistake: "stopped-early", work: [`${T} / ${num(wait, 5)} = ${num(T / wait)}`] },
        { value: (v * side) / whole / (1 + (v * near) / whole), why: "The cloud is getting closer, so the time is squeezed, not stretched.", mistake: "toward-and-away", work: [`${num((v * side) / whole, 4)} / (1 + ${num((v * near) / whole, 4)}) = ${num((v * side) / whole / (1 + (v * near) / whole))}`] },
      ],
      typed: { unit: "× light speed", hint: `Follow it for ${T} years. How far does it get to the side, how much closer does it come, and how many years does it take us to see all that?` },
      solution: [`Follow it for ${T} years. It flies ${v} × ${T} = ${num(v * T)} light-years: ${num(v * T)} × ${near} / ${whole} = ${num(closer, 5)} closer, and ${num(v * T)} × ${side} / ${whole} = ${num(aside, 5)} to the side.`, `The light from the end has ${num(closer, 5)} light-years less to go, so it arrives only ${T} − ${num(closer, 5)} = ${num(wait, 5)} years after the light from the start.`, `So we see ${num(aside, 5)} light-years of sideways motion in ${num(wait, 5)} years: ${num(aside, 5)} / ${num(wait, 5)} = ${num(look)} times the speed of light.`],
      sense: "It only looks faster than light, because the news of it reaches us squeezed. The cloud itself is slower. Astronomers have been watching clouds like this since the 1970s.",
      proof: () => { const far = 1e7, seen = (t: number) => t + Math.hypot(far - (v * near * t) / whole, (v * side * t) / whole); return aside / (seen(T) - seen(0)); },
    };
  }
  if (kind === 2) {
    const v = r.pick([0.2, 0.25, 0.4, 0.6, 0.75, 0.8, 0.9]), T = r.pick([2, 3, 4, 5, 6, 8, 10, 12]), one = r.pick(["year", "day"]), unit = `${one}s`, back = round(T * (1 - v), 10), away = many(round(v * T, 10), one), who = r.pick(PEOPLE);
    return {
      question: `${who} flies away from the Earth at ${v} of light speed. After ${T} ${unit} by our clocks, the ship turns around and flies back at the same speed. We watch through a telescope. For how many ${unit} do we see ${who} on the way back?`,
      right: { value: back, why: `The light from the turn doesn't reach us until ${T} + ${num(v * T)} = ${num(T + v * T)} ${unit}, and the ship itself is here after ${2 * T}. So we see the whole trip back within ${many(back, one)}.` },
      wrong: [
        { value: T, why: `The trip back does take ${T} ${unit}. But the light from the turn needs another ${away} to reach us, and the ship is following close behind it.`, mistake: "seen-when-sent", work: [`Out ${T}, back ${T}`] },
        { value: T * (1 + v), why: "That's how long we see the ship flying away. On the way back it's following its own light, so that part is squeezed.", mistake: "toward-and-away", work: [`${T} + ${num(v * T)} = ${num(T * (1 + v))}`] },
        { value: T * v, why: `${away} is how long the light from the turn takes to reach us. In that time the ship has already covered part of its trip back.`, mistake: "stopped-early", work: [`${v} × ${T} = ${num(T * v)}`] },
      ],
      typed: { unit, hint: "When does the light from the turn reach us? And when does the ship itself arrive?" },
      solution: [`After ${T} ${unit} the ship is ${v} × ${T} = ${many(v * T, `light-${one}`)} away, and there it turns.`, `The light from the turn needs ${away} to get here, so we see the turn at ${T} + ${num(v * T)} = ${num(T + v * T)} ${unit}.`, `The ship itself lands after ${T} + ${T} = ${2 * T} ${unit}.`, `So we see the whole trip back between ${num(T + v * T)} and ${2 * T}, which is ${many(back, one)}.`],
      sense: `We see it flying away for ${num(T + v * T)} ${unit} and coming back for ${num(back)}. Together that's ${2 * T}, as it has to be.`,
      proof: () => { const seen = (t: number) => t + (t < T ? v * t : v * (2 * T - t)); let last = 0, sum = 0; for (let i = 0; i <= 2000; i++) { const t = (2 * T * i) / 2000, s = seen(t); if (t > T) sum += s - last; last = s; } return sum; },
    };
  }
  const v = r.pick([0.4, 0.5, 0.6, 0.75, 0.8, 0.9, 0.95]), D = r.pick([12, 18, 24, 30, 36, 40, 60, 90]), wait = (D * (1 - v)) / v;
  return {
    question: `Through a telescope you see a rocket ${D} light-minutes away, flying straight at you at ${v} of light speed. How many minutes after you see it there does it arrive?`,
    right: { value: wait, why: `It needs ${D} / ${v} = ${num(D / v, 5)} minutes to fly ${D} light-minutes. But what you see is already ${D} minutes old, so only ${num(wait)} are left.` },
    wrong: [
      { value: D / v, why: `That would be right if you saw it where it is now. The light took ${D} minutes to reach you, and the rocket has been flying all that time.`, mistake: "seen-when-sent", work: [`${D} / ${v} = ${num(D / v)}`] },
      { value: D * (1 - v), why: `${num(D * (1 - v))} light-minutes is how far away it really is right now. It still has to fly that distance.`, mistake: "stopped-early", work: [`${D} − ${v} × ${D} = ${num(D * (1 - v))}`] },
      { value: D, why: `${D} minutes is how long the light took, so it tells you how old your picture is.`, mistake: "stopped-early", work: [`${D} light-minutes, ${D} minutes`] },
      { value: (D * (1 + v)) / v, why: "You added the age of the picture. You have to subtract it, because the rocket used that time to get closer.", mistake: "toward-and-away", work: [`${num(D / v, 5)} + ${D} = ${num(D / v + D, 4)}`] },
    ],
    typed: { unit: "minutes", hint: "How long does it need from the place where you see it? And how old is what you see?" },
    solution: [`You see it at ${D} light-minutes, so that light left ${D} minutes ago.`, `From there, the rocket needs ${D} / ${v} = ${num(D / v, 5)} minutes to reach you.`, `But ${D} of those minutes are already over. What's left is ${num(D / v, 5)} − ${D} = ${num(wait)} minutes.`],
    sense: "When something follows close behind its own light, you get very little warning.",
    proof: () => { let x = D, t = 0; const dt = D / 20000; for (; t < D; t += dt) x -= v * dt; let left = 0; while (x > 0) { x -= v * dt; left += dt; } return left; },
  };
};

/** Length that light gets ahead, in words that fit its size. */
const small = (m: number): [number, string] => (m >= 1e-3 ? [m * 1e3, "millimeters"] : m >= 1e-6 ? [m * 1e6, "thousandths of a millimeter"] : [m * 1e9, "nanometers"]);
const RING = 2 * Math.PI * 3.41;

const electronFlash = (r: Parameters<Idea["make"]>[0], level: number): Made | null => {
  if (level === 1) {
    if (r.chance(0.6)) {
      const gamma = r.pick([100, 200, 500, 1000, 2000, 3000, 4000, 5000, 6000, 10000, 12000, 16000]), [D, way] = r.pick([[10, "10 meters"], [100, "100 meters"], [200, "200 meters"], [1000, "1 kilometer"], [3000, "3 kilometers"]] as const), [lag, unit] = small(D / (2 * gamma ** 2)), k = lag / (D / (2 * gamma ** 2));
      const square = gamma * gamma;
      return {
        question: `An electron with γ = ${num(gamma)} races a flash of light over ${way}. How many ${unit} behind is the electron at the finish?`,
        right: { value: lag, why: `The electron is slower than light by the fraction 1/(2γ²), which is one part in ${num(2 * square)}. That fraction of ${way} is ${num(lag)} ${unit}.` },
        wrong: [
          { value: 2 * lag, why: "That's 1/γ² of the distance. But 1/γ² is (1 − v/c)(1 + v/c), and the second bracket is nearly 2, so 1 − v/c is only half of it.", mistake: "stopped-early", work: [`1/γ² is one part in ${num(square)}`, `${num(2 * lag)} ${unit}`] },
          { value: (D / (2 * gamma)) * k, why: "The γ is squared here, because relativity gives 1/γ² = 1 − v²/c².", mistake: "power-left-out", work: [`1/(2γ) is one part in ${num(2 * gamma)}`, `${num((D / (2 * gamma)) * k)} ${unit}`] },
          { value: lag * 1000, why: "The digits are right, but the unit is off by a factor of a thousand.", mistake: "lost-units", work: [`1/(2γ²) is one part in ${num(2 * square)}`, `${num(lag * 1000)} ${unit}`] },
        ],
        typed: { unit, hint: "The electron is slower than light by the fraction 1 − v/c = 1/(2γ²). Take that fraction of the distance." },
        solution: [`γ² = ${num(square)}, so 1 − v/c = 1/(2γ²) is one part in ${num(2 * square)}.`, "While light covers the whole distance, the electron falls short by this fraction of it.", `${num(D)} meters / ${by(2 * square)} = ${num(D / (2 * square))} meters, which is ${num(lag)} ${unit}.`],
        sense: "So the electron stays right behind its own light. That's why everything it sends forward arrives in one short burst.",
        // Another way: the speed from the root in relativity, and then two clocks at the finish.
        proof: () => { const v = Math.sqrt(1 - 1 / square); return D * (1 / v - 1) * v * k; },
      };
    }
    const g = r.pick([1000, 3000, 4000, 5000, 6000, 8000, 10000, 12000]), B = r.pick([0.5, 0.8, 1, 1.2, 1.5, 2]), R = (3.41 * g) / 2000 / B;
    return {
      question: `In a field of 1 tesla, an electron with γ = 2,000 moves in a circle with a radius of 3.41 meters. How many meters is the radius for an electron with γ = ${num(g)} in a field of ${num(B)} tesla? At these speeds, momentum grows in step with γ.`,
      right: { value: R, why: `Since p = q B r, the radius is p/(q B). The momentum is ${num(g / 2000)} times as large${B === 1 ? " and the field is the same" : ` and the field is ${num(B)} times as strong`}, so r = 3.41 × ${num(g / 2000)}${B === 1 ? "" : ` / ${by(B)}`} = ${num(R)} m.` },
      wrong: [
        { value: R * B * B, why: "You multiplied by the field. But a stronger field bends the path more, so the circle gets smaller.", mistake: "upside-down", work: [`3.41 × ${num(g / 2000)} × ${num(B)} = ${num(R * B * B)}`] },
        { value: R * B, why: `That's the radius at 1 tesla. You still have to bring in the field of ${num(B)} tesla.`, mistake: "stopped-early", work: [`3.41 × ${num(g / 2000)} = ${num(R * B)}`] },
        { value: (3.41 * 2000) / g / B, why: "You divided by the momentum. But a particle with more momentum is harder to turn, so its circle is larger.", mistake: "upside-down", work: [`3.41 / ${by(g / 2000)}${B === 1 ? "" : ` / ${by(B)}`} = ${num((3.41 * 2000) / g / B)}`] },
        { value: R * (g / 2000), why: "The radius grows with the momentum itself, not with its square.", mistake: "power-left-out", work: [`3.41 × ${num(g / 2000)}²${B === 1 ? "" : ` / ${by(B)}`} = ${num(R * (g / 2000))}`] },
      ],
      typed: { unit: "meters", hint: "p = q B r. How many times larger does p get, and how many times larger does B get?" },
      solution: ["Momentum, field and radius are connected by p = q B r, so r = p/(q B).", `The momentum is ${num(g)} / 2,000 = ${num(g / 2000)} times as large, and that makes the circle ${num(g / 2000)} times as wide: ${num(R * B)} m.`, B === 1 ? "The field is the same, so nothing else changes." : `The field is ${num(B)} tesla instead of 1, so we divide by ${num(B)}: ${num(R)} m.`],
      sense: "High energies need big rings. The largest one ever built for electrons was 27 km around.",
      // Another way: let it fly in small straight steps and turn it by q B / p per meter, until it has turned halfway. The width is the diameter.
      proof: () => { const turn = B / ((3.41 * g) / 2000), step = R / 5000; let way = 0, x = 0, y = 0; for (; way * turn < Math.PI; way += step) { x += step * Math.cos((way + step / 2) * turn); y += step * Math.sin((way + step / 2) * turn); } return Math.hypot(x, y) / 2; },
    };
  }
  if (level === 2) {
    if (r.chance(0.6)) {
      const L = r.pick([1, 1.5, 1.8, 2, 2.5, 3, 4, 5, 6, 10]), gamma = r.pick([500, 1000, 1500, 2000, 3000, 4000, 5000, 6000, 8000]), nm = L * 1e7, wave = nm / (2 * gamma ** 2);
      const kind = wave > 400 ? "light you could see, or just past the red" : wave > 10 ? "ultraviolet" : "an X-ray";
      if (wave > 1000) return null;
      return {
        question: `Electrons with γ = ${num(gamma)} weave through a row of weak magnets whose pattern repeats every ${num(L)} cm. How long is the light wave straight ahead, in nanometers? One centimeter is 10 million nanometers.`,
        right: { value: wave, why: `The wave is L/(2γ²) long, so that's ${num(nm)} nm divided by 2 × ${num(gamma)}² = ${num(2 * gamma ** 2)}, which is ${num(wave)} nm.` },
        wrong: [
          { value: 2 * wave, why: "The 2 at the bottom is missing. The light gets ahead of the electron by only 1 − v/c, and that's half of 1/γ².", mistake: "stopped-early", work: [`${num(nm)} / ${by(gamma ** 2)} = ${num(2 * wave)}`] },
          { value: nm / (2 * gamma), why: "The γ has to be squared, because the light gets ahead by 1/(2γ²) of the distance.", mistake: "power-left-out", work: [`${num(nm)} / (2 × ${num(gamma)}) = ${num(nm / (2 * gamma))}`] },
          { value: wave / 10, why: "A centimeter is 10 million nanometers. A million nanometers is only a millimeter.", mistake: "lost-units", work: [`${num(nm / 10)} / ${by(2 * gamma ** 2)} = ${num(wave / 10)}`] },
          { value: nm, why: "That's the length of one repeat of the magnets. The electron follows its own light so closely that the gap between two crests is only a tiny part of that.", mistake: "seen-when-sent", work: [`${num(L)} cm = ${num(nm)} nm`] },
        ],
        typed: { unit: "nm", hint: "For each repeat of the magnets, the light gets ahead by the fraction 1/(2γ²) of that length. That lead is one wave." },
        solution: [`One weave takes the electron forward by ${num(L)} cm = ${num(nm)} nm.`, "Its light goes the same way, just slightly faster, and gets ahead by 1 − v/c = 1/(2γ²) of the distance.", `2γ² = 2 × ${num(gamma)}² = ${num(2 * gamma ** 2)}.`, `When the next crest leaves, the last one is ${num(nm)} / ${by(2 * gamma ** 2)} = ${num(wave)} nm ahead. That's the wavelength.`],
        sense: `This is ${kind}. For comparison, atoms are a few tenths of a nanometer wide.`,
        proof: () => { const v = Math.sqrt(1 - 1 / gamma ** 2); return (nm / v) * (1 - v); },
      };
    }
    const k = r.pick([1.5, 2, 2.5, 3, 4, 5, 10]), kind = r.int(0, 2), g = r.pick([1000, 2000, 4000]), up = k ** (3 - kind);
    const [story, reason, turns] = ([
      [`A ring gets magnets that are ${k} times as strong and electrons with ${k} times the γ, so the circle stays the same size`, `γ³ grows ${k} × ${k} × ${k} = ${num(k ** 3)} times. The circle is the same, so the number of turns per second is too.`, "The circle is just as wide and the speed is still nearly that of light, so there are as many turns per second as before."],
      [`In a ring, the γ of the electrons is raised from ${num(g)} to ${num(g * k)}. The magnets stay as strong as they were, so the circle gets wider`, `γ³ grows ${num(k ** 3)} times, but the turns per second drop to 1/${k}. That leaves ${num(k ** 3)} / ${k} = ${num(k * k)}.`, `${k} times the momentum in the same field makes the circle ${k} times as wide, so the turns per second are divided by ${k}.`],
      [`Electrons with γ = ${num(g)} go around in a ring. In one place the ring gets magnets that are ${k} times as strong. The γ stays the same`, `γ³ hasn't changed. But at that place the path bends ${k} times as sharply, like a circle with ${k} times as many turns per second.`, `A field ${k} times as strong bends the path like a circle ${k} times smaller. A full trip around that circle would take only 1/${k} of the time.`],
    ] as const)[kind];
    return {
      question: `${story}. How many times higher do the frequencies in ${kind === 2 ? "the light from that place" : "the light"} reach?`,
      right: { value: up, why: reason },
      wrong: [
        { value: k ** 3 === up ? k * k : k ** 3, why: kind === 0 ? `You used the ${k} only twice. The cone gives one factor, and the squeezing gives two more.` : kind === 1 ? `γ³ does grow that much. But the circle is wider now, so the electron comes around less often.` : "That would be right for a higher γ on the same circle. Here the γ is the same, and only the magnets have changed.", mistake: kind === 0 ? "power-left-out" : "stopped-early", work: [kind === 0 ? `${k}² = ${num(k * k)}` : `${k}³ = ${num(k ** 3)}`] },
        { value: kind === 2 ? 1 / k : k, why: kind === 2 ? "You divided. But a sharper bend makes a shorter flash, and a shorter flash reaches higher frequencies." : `You let the frequency grow in step with γ. But the flash gets shorter with γ³.`, mistake: kind === 2 ? "upside-down" : "power-left-out", work: [kind === 2 ? `1 / ${k} = ${num(1 / k)}` : `${k} times γ, ${k} times the frequency`] },
        { value: kind === 0 ? k ** 4 : kind === 1 ? k ** 4 : k * k, why: kind === 2 ? "The field comes in only once, through the size of the circle. What comes in with a power is γ, and that hasn't changed." : kind === 1 ? `You multiplied by ${k} for the wider circle. But a wider circle means fewer turns per second.` : `You counted the stronger magnets as an extra factor. Together with the larger γ, all they do is keep the circle the same.`, mistake: kind === 1 ? "upside-down" : "power-left-out", work: [kind === 2 ? `${k}² = ${num(k * k)}` : `${num(k ** 3)} × ${k} = ${num(k ** 4)}`] },
      ],
      typed: { unit: "times", hint: "The top frequency is about γ³ × the turns per second. What happens to each of them?" },
      solution: [`The highest frequency goes with γ³ × the turns per second. One factor of γ comes from the narrow cone, and two come from the squeezed time.`, kind === 2 ? "γ is the same, so γ³ is too." : `γ³ grows ${k}³ = ${num(k ** 3)} times.`, turns, `Together: ${kind === 0 ? `${num(k ** 3)} × 1` : kind === 1 ? `${num(k ** 3)} / ${k}` : `1 × ${k}`} = ${num(up)} times.`],
      sense: `Shorter flashes reach higher frequencies. Here the flash is ${num(up)} times shorter.`,
      // Another way: let the electron go around by the angle 1/γ, and work out how long you see that take. The size of the circle is γ / B.
      proof: () => { const g2 = kind === 2 ? g : g * k, B = kind === 1 ? 1 : k; return (flash(g) * g) / ((flash(g2) * g2) / B); },
    };
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const L = r.pick([1.5, 2, 2.5, 3, 4, 5]), [who, what, waves] = r.pick([["A chemist", "to see where the atoms sit in a protein", [0.1, 0.15, 0.2]], ["A museum", "to find out which metals are in an old paint", [0.05, 0.1, 0.2, 0.5]], ["A biologist", "to look inside a whole cell", [1, 2, 2.5, 4]], ["An engineer", "to print very fine computer chips", [7, 10, 13.5]]] as const), wave = r.pick(waves), nm = L * 1e7, square = nm / (2 * wave), gamma = Math.sqrt(square), volts = r.chance(0.5), key = volts ? gamma * 0.511e-3 : gamma;
    return {
      question: `${who} wants light of ${wave} nm ${what}. The magnets are weak ones that repeat every ${num(L)} cm, which is ${num(nm)} nm. ${volts ? "How many billion volts do the electrons need? Each unit of γ takes 0.511 million volts." : "What γ do the electrons need?"}`,
      right: { value: key, why: `If wavelength = L/(2γ²), then γ² = L/(2 × wavelength) = ${num(square)}, so γ = ${num(gamma)}.${volts ? ` Times 0.511 million volts, that's ${num(key)} billion.` : ""}` },
      wrong: [
        { value: key * Math.SQRT2, why: "The 2 got lost. The light gets ahead of the electron by only half of 1/γ².", mistake: "stopped-early", work: [`γ² = ${num(nm)} / ${wave} = ${num(2 * square)}`, `γ = ${num(gamma * Math.SQRT2)}${volts ? `, or ${num(key * Math.SQRT2)} billion volts` : ""}`] },
        volts ? { value: gamma, why: "That's γ. The question asks how many volts it takes.", mistake: "stopped-early", work: [`γ = √(${num(square)}) = ${num(gamma)}`] } : { value: square, why: "That's γ². You still have to take the root.", mistake: "stopped-early", work: [`${num(nm)} / (2 × ${wave}) = ${num(square)}`] },
        volts ? { value: key * 1000, why: "That's in millions of volts. A thousand million make a billion.", mistake: "lost-units", work: [`${num(gamma)} × 0.511 = ${num(key * 1000)}`] } : { value: gamma / Math.SQRT2, why: "The 2 belongs under the root along with the wavelength. You divided by it after taking the root.", mistake: "power-left-out", work: [`√(${num(nm)} / ${wave}) = ${num(gamma * Math.SQRT2)}`, `${num(gamma * Math.SQRT2)} / 2 = ${num(gamma / Math.SQRT2)}`] },
      ],
      typed: { unit: volts ? "billion volts" : "", hint: "Start from wavelength = L/(2γ²) and solve for γ². Then take the root." },
      solution: ["The wave ahead is L/(2γ²) long. Solve that for γ²: γ² = L/(2 × wavelength).", `γ² = ${num(nm)} / (2 × ${wave}) = ${num(square)}.`, `Taking the root gives γ = ${num(gamma)}.`, ...(volts ? [`At 0.511 million volts for each unit of γ, that's ${num(gamma)} × 0.511 = ${num(key * 1000)} million volts, or ${num(key)} billion.`] : [])],
      sense: wave < 1 ? "Rings for X-rays this short run at a few billion volts, so γ goes from a few thousand up to about 16,000." : "The longer the wave you want, the less energy the electrons need. The largest rings, for the shortest waves, go up to a γ of about 16,000.",
      proof: () => { const g = solve((q) => { const v = Math.sqrt(1 - 1 / (q * q)); return wave - (nm / v) * (1 - v); }, 100, 40000); return volts ? g * 0.511e-3 : g; },
    };
  }
  if (kind === 1) {
    const laser = r.pick([1064, 1000, 800, 532, 500, 10600]), gamma = r.pick([50, 60, 80, 100, 120, 150, 200, 250, 300, 500]), pm = (laser * 1000) / (4 * gamma ** 2);
    if (pm > 200) return null;
    return {
      question: `You can get a row of “magnets” for free: laser light of ${num(laser)} nm, aimed head-on at a beam of electrons with γ = ${gamma}. The electrons shake once for each wave they meet. How long is the light they send straight ahead, in thousandths of a nanometer?`,
      right: { value: pm, why: `The electron and the light run toward each other, so the electron flies only half a wavelength before a whole wave has gone by. That's like magnets that repeat every ${num(laser / 2)} nm: ${num(laser / 2)} / (2 × ${gamma}²) = ${num(pm / 1000)} nm.` },
      wrong: [
        { value: 2 * pm, why: "That would be right for magnets that stand still. These waves are coming toward the electron, so it meets twice as many of them.", mistake: "own-numbers", work: [`${num(laser)} / (2 × ${gamma}²) = ${num((2 * pm) / 1000)} nm`] },
        { value: (laser * 1000) / (4 * gamma), why: "The γ has to be squared, just as it is with magnets.", mistake: "power-left-out", work: [`${num(laser)} / (4 × ${gamma}) = ${num(laser / (4 * gamma))} nm`] },
        { value: pm / 1000, why: "That's in whole nanometers. The question asks for thousandths of a nanometer.", mistake: "lost-units", work: [`${num(laser)} / (4 × ${gamma}²) = ${num(pm / 1000)}`] },
      ],
      typed: { unit: "thousandths of a nm", hint: "How far does the electron fly between two crests, if the crests run toward it at the same speed? Use that length for L." },
      solution: ["For magnets at rest the wave ahead is L/(2γ²), where L is how far the electron flies between one shake and the next.", `Here the crests run toward it, and both move at practically the speed of light. They meet halfway, so L is half a wave: ${num(laser)} / 2 = ${num(laser / 2)} nm.`, `2γ² = 2 × ${gamma}² = ${num(2 * gamma ** 2)}, and ${num(laser / 2)} / ${by(2 * gamma ** 2)} = ${num(pm / 1000)} nm.`, `In thousandths of a nanometer, that's ${num(pm)}.`],
      sense: "So ordinary laser light turns into X-rays or gamma rays. People really do this, with a machine that fits in a large room instead of a big ring.",
      proof: () => { const v = Math.sqrt(1 - 1 / gamma ** 2), time = (laser * 1000) / (1 + v); return time * (1 - v); },
    };
  }
  const g = r.pick([1000, 3000, 4000, 5000, 6000, 8000, 10000, 12000, 16000]), R = r.pick([2, 3, 5, 8, 10, 12, 15, 20, 25, 40]), wave = (2 * Math.PI * R * 1e9) / g ** 3;
  if (wave > 200 || wave < 0.01) return null;
  return {
    question: `In the magnets of a ring, the electrons follow part of a circle with a radius of ${R} meters. They have γ = ${num(g)}. Suppose the flash lasts 1/γ³ of a full turn, and the shortest wave in it is as long as the distance light goes in that time. How long is this wave, in nanometers?`,
    right: { value: wave, why: `A full turn is 2π × ${R} = ${num(2 * Math.PI * R)} m, and light goes just as far in that time. The flash is γ³ times shorter: ${num(wave)} nm.` },
    wrong: [
      { value: wave * g, why: "You divided by γ². There's one more factor of γ, because the narrow cone points at you for only 1/γ of the turn.", mistake: "power-left-out", work: [`${num(2 * Math.PI * R)} m / ${by(g ** 2)} = ${num(wave * g)} nm`] },
      { value: wave / (2 * Math.PI), why: `You used the radius as the distance around the circle. A full turn is 2π × ${R} m.`, mistake: "stopped-early", work: [`${R} m / ${by(g ** 3)} = ${num(wave / (2 * Math.PI))} nm`] },
      { value: wave * 1000, why: "You're off by a factor of a thousand. One meter is a billion nanometers.", mistake: "lost-units", work: [`${num(2 * Math.PI * R)} × 10⁶ / ${by(g ** 3)} = ${num(wave * 1000)}`] },
    ],
    typed: { unit: "nm", hint: "How far is it around the whole circle? Light goes that far in one turn, and the flash is γ³ times shorter." },
    solution: [`One full turn would be 2π × ${R} = ${num(2 * Math.PI * R)} m. The electron is practically as fast as light, so in that time light also goes ${num(2 * Math.PI * R)} m.`, "The cone is about 1/γ wide, and what's sent in it arrives squeezed by about γ². So the flash is γ³ times shorter than a turn.", `γ³ = ${num(g ** 3)}. A flash contains waves down to about its own length: ${num(2 * Math.PI * R)} / ${by(g ** 3)} = ${num(wave * 1e-9)} m, or ${num(wave)} nm.`],
    sense: wave < 0.3 ? "Atoms are a few tenths of a nanometer wide, so light like this can show where they are." : wave < 10 ? "That's a soft X-ray." : "That's ultraviolet.",
    // Another way: compare the time of the flash with the one of the lesson, 3.41 m and γ = 2,000, whose light has 14 million turns a second times 8 billion.
    proof: () => ((RING * 1e9) / 8e9) * ((flash(g) * R) / (flash(2000) * 3.41)),
  };
};

const tellingLight = fromCases({
  1: [
    (r) => {
      const thing = r.pick(["The cloud left over from an exploded star", "A long thin jet shooting out of a distant galaxy", "The glow around the heart of a galaxy", "A bright ring around a spinning neutron star"]);
      return {
        question: `${thing} gives off a smooth spread of colors, with no sharp ones. If you turn a polarizing filter in front of the camera, the picture gets brighter and darker. What makes this light?`,
        right: ["Fast electrons in a magnetic field", "The field bends them all in one plane, so the light is polarized. And each short flash contains a smooth spread of colors."],
        wrong: [["The atoms of a very hot gas", "Atoms in a hot gas have sharp colors of their own, and they shake in every direction. This light shows neither of those.", "looks-decide"], ["A very bright star behind it", "Brightness doesn't make light polarized, and a star's light has dark lines in it.", "looks-decide"]],
        solution: ["The first clue is that there are no sharp colors. So the light doesn't come from atoms, which each have their own.", "The second clue is that it shakes mostly along one line. So something must be making the charges shake in one direction.", "Electrons circling in a magnetic field do both. They're always pushed in the plane of their circle, and they send short flashes that contain every color."],
        sense: "That's how people worked out what makes the Crab Nebula glow, back in the 1950s.",
        because: "We can watch electrons do this in rings on the Earth, and their light has the same two marks: it's smooth in color, and it's polarized.",
      };
    },
    (r) => {
      const [thing, wave] = r.pick([["A pink cloud between the stars", "656.3"], ["An old yellow street lamp", "589.3"], ["A thin blue flame", "431"], ["A glass tube in a shop sign", "640.2"]] as const);
      return {
        question: `${thing} gives off a few sharp colors, one of them at ${wave} nm, with dark gaps in between. A polarizing filter lets the same amount through, however you turn it. What makes this light?`,
        right: ["The atoms or molecules of a hot gas", "Each kind of atom has its own sharp colors, and all those atoms together shake in every direction."],
        wrong: [["Electrons circling in a magnetic field", "They'd give off a smooth spread of colors, and their light would be polarized.", "looks-decide"], ["Electrons crashing into a block of metal", "That kind of light contains all colors up to a limit, so there wouldn't be any dark gaps.", "looks-decide"]],
        solution: ["Sharp colors with gaps in between are the fingerprint of atoms or molecules.", "If turning the filter changes nothing, the light must shake equally in all directions.", "That fits a hot gas, where lots of atoms each shake in their own direction and at their own sharp frequencies."],
        sense: "Every element has its own set of colors, so this light even tells you what the gas is made of.",
        because: "If you heat the same gas in a glass tube in the lab, you get exactly the same colors.",
      };
    },
    (r) => {
      const place = r.pick(["A dentist takes an X-ray picture", "An airport scans a suitcase", "A hospital takes a picture of a broken arm", "A workshop checks a weld for cracks"]);
      return {
        question: `${place}. The X-rays come from a small tube where electrons are fired into a block of tungsten. What makes the X-rays?`,
        right: ["The electrons are yanked aside and stopped", "Light comes from charges whose motion changes suddenly, so every jolt sends some out. It's called braking light."],
        wrong: [["The metal gets so hot that it glows in X-rays", "It does get hot, but metal at 3,000 degrees glows with visible light. To glow in X-rays it would have to be at millions of degrees.", "looks-decide"], ["The metal is radioactive and gives off X-rays by itself", "Then it would do that all the time. But the X-rays stop as soon as you switch off the voltage.", "looks-decide"]],
        solution: ["A charge sends out light when its motion changes.", "When the fast electrons pass close to the heavy nuclei in the metal, they get yanked aside and slowed down very suddenly.", "Each jolt makes a short flash, and flashes that short contain X-rays. The German name for this, bremsstrahlung, means braking radiation."],
        sense: "If you switch off the voltage, the X-rays stop at once. Something hot would keep glowing for a while.",
        because: "No X-ray ever has more energy than a single electron brought in. That makes sense if electrons are giving up their motion, but not if something hot is glowing.",
      };
    },
  ],
  2: [
    (r) => {
      const [thing, lines] = r.pick([["A galaxy", "the lines of hydrogen and calcium"], ["A quasar", "the lines of hydrogen"], ["A small faint galaxy", "the lines of hydrogen, sodium and calcium"]] as const), factor = r.pick(["1.05", "1.1", "1.2", "1.5"]);
      return {
        question: `In the light of ${thing.toLowerCase()} you find ${lines}. Each of them has ${factor} times the wavelength it has in the lab. What does that tell you?`,
        right: ["It is moving away from us", "Motion stretches every line by the same factor. The pattern is all there, just shifted."],
        wrong: [["It's cooler than others of its kind", "A cooler source is redder overall, but the lines of hydrogen stay where they are.", "looks-decide"], ["It's made of elements we don't know", "Once you undo the shift, the pattern fits known elements perfectly.", "looks-decide"], ["It is coming toward us", "Then the waves would be shorter, not longer.", "toward-and-away"]],
        solution: ["The lines are fingerprints, so the pattern tells you which elements are there.", `All of them are stretched by the same factor, ${factor}. A change of temperature can't do that.`, "Longer waves mean a lower frequency, like a siren driving away. So the source is moving away."],
        sense: "Nearly every distant galaxy shows this. For the farthest ones it's better to say that space itself stretched while the light was on its way.",
        because: "The ratios between the lines are the same as in the lab. Only one common factor has come in, and that's exactly what a single speed gives you.",
      };
    },
    (r) => {
      const [color, cause] = r.pick([["much redder", "cooler"], ["much bluer", "hotter"]] as const);
      return {
        question: `A star looks ${color} than the Sun, and there's no dust in between. All its dark lines are at exactly the wavelengths we know from the lab. What does that tell you?`,
        right: [`It's ${cause} than the Sun`, "The color of the glow tells you the temperature, and the places of the lines tell you the motion. They haven't shifted, so it isn't moving toward us or away."],
        wrong: [[`It's ${color === "much redder" ? "flying away from us" : "coming toward us"}`, "Then every line would be shifted along with the color, but they're in their usual places.", "looks-decide"], [`It's made of ${color === "much redder" ? "red" : "blue"} material`, "Stars glow because they're hot, and the color of the glow depends on the temperature.", "looks-decide"]],
        solution: ["If there's no dust in the way, two things can change the color of a star: its temperature and its motion.", "Motion shifts the whole pattern, lines included. Here the lines are in their usual places, so the star isn't moving toward us or away.", `So the color comes from the glow itself, and the star is ${cause} than the Sun.`],
        sense: "For real stars near us the shift is less than one part in a thousand. You could never see that as a change of color.",
        because: "To make the Sun look like that by motion, it would have to move at a good fraction of the speed of light, and then the lines would be far from their usual places.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE);
      return {
        question: `Electrons go around in a ring that lies flat, like a carousel. ${who} looks at the light from the side, level with the ring, through a polarizing filter. When is it brightest?`,
        right: ["When the filter passes light that shakes horizontally", "The electrons are pushed toward the middle of the ring, so sideways, and the light shakes along that push."],
        wrong: [["When the filter passes light that shakes up and down", "Nothing pushes the electrons up or down. The magnets only bend them in the plane of the ring.", "angle-turned"], ["It makes no difference how the filter is turned", "That's true for a hot gas, where the atoms shake in every direction. But these electrons are all pushed in one plane.", "looks-decide"]],
        solution: ["The field of the light follows the sideways acceleration of the charge that you see.", "In a flat ring the acceleration always points toward the middle, so it's horizontal.", "So the light shakes horizontally, and a filter that passes horizontal shaking looks brightest."],
        sense: "Polarizing sunglasses are made to block light that shakes horizontally. Through them the ring would look nearly dark, until you tipped your head onto your shoulder.",
        because: "From the edge of the ring, you see the electron move only from side to side, never up or down. So there's no field up or down either.",
      };
    },
    (r) => {
      const [half, name] = r.pick([["the Crab Nebula", "a cloud"], ["a jet from a galaxy", "a jet"], ["the remains of an exploded star", "a cloud"]] as const);
      return {
        question: `You photograph ${half} through a polarizing filter, then turn the filter by 90° and take another picture. Some bright patches have turned dark, and some dark ones have turned bright. What does that tell you?`,
        right: ["The magnetic field points in different directions in different patches", "The light shakes at right angles to the field. Each patch is polarized along its own line, and the filter picks out one line at a time."],
        wrong: [["The patches changed their brightness while you were turning the filter", `Light takes years to cross ${name} this big, so it can't all change within minutes. And if you turn the filter back, the old picture returns.`, "looks-decide"], ["The patches are at different temperatures", "Temperature changes the colors, but it doesn't make light shake along one line.", "looks-decide"]],
        solution: ["A filter lets through only what shakes along its own line.", "If a patch is bright with one setting and dark with the other, its light shakes mostly along one line.", "The electrons bend at right angles to the magnetic field, and their light shakes that way too. So the picture is a map of the field, patch by patch."],
        sense: "This is how people map magnetic fields in places where no compass will ever go.",
        because: "If the field were the same everywhere, all the patches would go dark together. They don't, so the field must be different from patch to patch.",
      };
    },
    (r) => {
      const [volts, g] = r.pick([["3 billion", "nearly 6,000"], ["6 billion", "nearly 12,000"]] as const);
      return {
        question: `Electrons with an energy of ${volts} electronvolts make brilliant X-rays in a ring. Protons with the same energy in the same ring make almost no light. Why?`,
        right: ["A proton is about 1,840 times as heavy, so its γ is far smaller", `You need a large γ to make this kind of light. The electrons have ${g}, but the protons have only a few.`],
        wrong: [["Protons are positive, and only negative charges give off light", "Any charge gives off light when its motion changes, positive or negative.", "looks-decide"], ["Protons aren't bent by magnets, so they fly straight ahead", "They are bent, just the other way. The field they need is about as strong, because their momentum is about the same.", "looks-decide"]],
        solution: ["γ is the energy in units of the rest energy. That's 0.511 million electronvolts for an electron, and 938 million for a proton.", `So ${volts} electronvolts means a γ of ${g} for the electron, but only about ${volts.startsWith("3") ? "4" : "7"} for the proton.`, "The flash is about γ³ times shorter than a turn. If γ is small, there's hardly any squeezing, no narrow beam and no X-rays."],
        sense: "That's why proton rings can reach trillions of electronvolts, while electrons would lose far too much energy there.",
        because: "The speeds tell the same story. This proton is one to three percent slower than light, and this electron only some billionths.",
      };
    },
  ],
  3: [
    (r) => {
      const [years, name] = r.pick([["nearly a thousand years", "The Crab Nebula"], ["thousands of years", "A cloud around another neutron star"]] as const);
      return {
        question: `${name} glows with the light of fast electrons circling in a magnetic field. The fastest ones lose their energy within a few years. The star blew up ${years} ago, and the cloud is still glowing. What does that tell you?`,
        right: ["Something in the cloud keeps supplying new fast electrons", "Without new ones, the glow would have died out long ago. They come from the spinning neutron star in the middle."],
        wrong: [["Nothing. In empty space electrons can circle forever, just as planets do", "A planet doesn't give off light as it goes around, but a circling charge does, and the light carries energy away. In rings on the Earth, electrons need a push on every turn.", "looks-decide"], ["We're only seeing light that was sent soon after the explosion", "That light went past us long ago. What arrives now left the cloud much later.", "seen-when-sent"]],
        solution: ["The light carries energy, and that energy has to come from the motion of the electrons.", "The more energy an electron has, the faster it loses it. The fastest ones are used up after a few years.", "The cloud is much older than that, so something must still be making fast electrons. It's the neutron star, which is slowing down and losing about as much energy as the cloud gives off."],
        sense: "The Crab's neutron star spins 30 times a second and gets a tiny bit slower every day. That's what pays for the light.",
        because: "You can check the energy budget. What the cloud gives off each second is about what the star loses each second as it slows down.",
      };
    },
    (r) => {
      const kv = r.pick([30, 60, 100, 120]);
      return {
        question: `Electrons accelerated by ${kv} thousand volts hit a block of metal. The X-rays have a smooth spread that ends suddenly, with two sharp peaks standing on it. When you raise the voltage a little, the end moves but the peaks stay where they are. Why?`,
        right: ["The end belongs to the electrons, the peaks to the metal", "No jolt can give off more energy than the electron has. The peaks are sharp colors from the atoms of the metal."],
        wrong: [["The end belongs to the metal, the peaks to the electrons", "Then the peaks would move with the voltage. But it's the end that moves.", "looks-decide"], ["Both belong to the electrons, but the peaks react more slowly", "They don't move, however long you wait. But if you change the metal, they do.", "looks-decide"]],
        solution: ["The smooth spread comes from jolted electrons, because every jolt is different.", `The hardest jolt puts all the energy of one electron into a single photon. That's ${kv} thousand electronvolts, and it goes up with the voltage.`, "The sharp colors come from atoms. An electron gets knocked out of an atom of the metal, and another one drops into its place. The voltage has to be high enough for that, but it doesn't affect where the peaks are."],
        sense: "It's the same two marks again, this time in X-rays: smooth from free charges, sharp from atoms.",
        because: "If you put in a different metal and leave the voltage alone, the peaks jump to new places and the end stays where it was.",
      };
    },
    {
      question: "The same electrons go through a single bending magnet, and then through a row of 100 weak magnets that point up and down in turn. The first gives a smooth spread of colors, and the second gives nearly one pure color. How can the same electrons do both?",
      right: ["One jerk makes a short flash, 100 equal jerks make a wave", "A single flash contains all colors, but something that repeats evenly has one frequency. Between one magnet and the next, the light always gets ahead by the same small amount."],
      wrong: [["The weak magnets slow the electrons down until only one color is left", "Their speed hardly changes. What changes is how often, and how evenly, they're shaken.", "looks-decide"], ["The row of magnets filters out all the other colors", "Magnets don't absorb light. The other colors never build up, because there the light from the equal shakes cancels.", "looks-decide"]],
      solution: ["In a single bend, the light points at you for just an instant, and a short flash contains a wide spread of colors.", "In the row the electron weaves gently, so its light keeps pointing at you while it gets shaken over and over, at equal distances.", "Each time the pattern repeats, after a length L, the light gets ahead of the electron by L/(2γ²). So the crests follow each other at that distance, and many in a row make a long pure wave."],
      sense: "The more times the pattern repeats, the purer the color. With 100 repeats it would be sharp to about one part in a hundred.",
      because: "It's like a grating. There, lots of equal copies side by side make a color pure, and here it's lots of equal copies one after another.",
    },
    (r) => {
      const slow = r.pick(["violet light", "green light", "red light"]);
      return {
        question: `Level with an electron ring, you measure hard X-rays and also ${slow}. Now you raise your detector a little above the plane of the ring. What happens?`,
        right: [`The X-rays fade first, the ${slow} only later`, "The fastest waves come from the moment when the electron comes almost exactly at you, and above the plane it never does."],
        wrong: [["Both fade alike, because they come from the same electrons", "They do come from the same electrons, but from different parts of the flash. The sharpest part is lost first.", "looks-decide"], [`The ${slow} fades first, because it's weaker`, "It doesn't matter how weak it is. What matters is how thin its beam is, and slower waves have a thicker beam.", "looks-decide"]],
        solution: ["Fast waves need a very sharp jerk, and that comes only from the tip of the curve you see, where the electron runs straight at you.", "From a little above, the electron never comes exactly at you, so the tip is rounded off.", "The slow waves don't need the tip, so their beam is thicker. The X-rays stay in a thin sheet, level with the ring."],
        sense: "At eight times the frequency, the beam is about half as thick.",
        because: "If you look from an angle θ above the plane, in radians, the flash lasts at least about θ³ of a turn. Waves much faster than that don't fit into it. So the faster the wave, the smaller the angle where you lose it.",
      };
    },
    {
      question: "A gas in the lab gives off a sharp yellow line. In the light of a star you find the same line, but it's split in two. Each part swings back and forth around the old place once every 4 days, always opposite to the other. What's going on?",
      right: ["It's two stars in orbit around each other, each with its own line", "While one star comes toward us, the other moves away, so one line is shifted to the blue and the other to the red. Half an orbit later it's the other way around."],
      wrong: [["The gas in the star changes its temperature every 4 days", "Temperature changes how strong a line is, not where it is.", "looks-decide"], ["The star contains two elements that take turns giving off light", "The line belongs to one element. Two elements would have two different patterns, and those wouldn't move back and forth.", "looks-decide"], ["Nothing is moving, or the light would also get brighter and darker", "Motion shows up in the places of the lines, whether or not the brightness changes.", "looks-decide"]],
      solution: ["Atoms at rest have their line in a fixed place. If it has moved, the atoms are moving toward us or away.", "Two parts mean two groups of atoms with different speeds, one for each star.", "Each part takes 4 days to swing back and forth, so that's the time for one orbit. When both stars are moving across our line of sight, neither is getting closer, and the two parts meet."],
      sense: "We know thousands of double stars only from this. In a telescope each pair is a single point.",
      because: "When the two parts are farthest apart, one has moved as far to the red as the other has to the blue. That's what you'd expect from two equal stars on one circle.",
    },
    (r) => {
      const thing = r.pick(["the Sun", "Jupiter", "a distant galaxy"]);
      return {
        question: `You look at the light from the middle of ${thing} and from its two edges. Compared with the middle, all the lines from the left edge are shifted a little to the blue, and those from the right edge just as much to the red. What does that tell you?`,
        right: ["It's spinning, with the left edge coming toward us", "In the middle, the surface moves across our line of sight, so its crests aren't crowded. At one edge they are, and at the other they're spread out."],
        wrong: [["The left edge is hotter than the right edge", "Heat changes the glow, not the places of the lines.", "looks-decide"], ["All of it is moving to the left at the same speed", "Sideways motion doesn't bring it closer or take it farther away. And every part of it would show the same shift.", "angle-turned"], ["It's spinning, with the left edge moving away from us", "What moves away is shifted to the red, and the left edge is shifted to the blue.", "toward-and-away"]],
        solution: ["If a line is shifted to the blue, that part of the surface is coming toward us. If it's shifted to the red, it's moving away.", "One edge is coming and the other is going, with the middle in between. That's what a spinning thing does.", "In the middle the motion is across our line of sight, and cos 90° = 0, so nothing crowds the crests there."],
        sense: "The edges of the Sun move at only 2 km/s. That shifts a line by less than one part in a hundred thousand, and people still managed to measure it long ago.",
        because: "If it were just moving along, both edges would shift the same way. Here the shift changes sign from one edge to the other, just as the speed does on a spinning wheel.",
      };
    },
  ],
});

const doppler = (r: Parameters<Idea["make"]>[0], level: number): Made | null => {
  if (level === 1) {
    const v = r.pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.7, 0.75, 0.8, 0.9]), near = r.chance(0.55), wave = r.chance(0.35), up = Math.sqrt(near ? (1 + v) / (1 - v) : (1 - v) / (1 + v)), root = Math.sqrt(1 - v * v), bracket = near ? 1 - v : 1 + v;
    const [first, unit, start] = wave
      ? r.pick([[600, "nm", "Its lamp has a wavelength of 600 nm"], [500, "nm", "Its lamp has a wavelength of 500 nm"], [1000, "nm", "Its laser has a wavelength of 1,000 nm"], [21, "cm", "Its hydrogen sends radio waves of 21 cm"], [656, "nm", "Its hydrogen glows at 656 nm"]] as const)
      : r.pick([[100, "MHz", "It sends radio at 100 MHz"], [150, "MHz", "It sends radio at 150 MHz"], [400, "MHz", "It sends radio at 400 MHz"], [2, "GHz", "It sends radio at 2 GHz"], [8, "GHz", "It sends radio at 8 GHz"], [500, "THz", "It sends orange light of 500 THz"]] as const);
    const thing = first === 21 || first === 656 ? "A cloud of gas" : r.pick(["A spaceship", "A probe", "A rocket"]), cloud = thing === "A cloud of gas", change = wave ? 1 / up : up, value = first * change, way = near ? "toward" : "away from";
    return {
      question: `${thing} is flying straight ${way} you at ${v} of light speed. ${start}, measured ${cloud ? "by someone flying along with it" : "on board"}. What ${wave ? "wavelength" : "frequency"} do you receive, in ${unit}?`,
      right: { value, why: `The frequency changes by √(1 − ${v}²) / (1 ${near ? "−" : "+"} ${v}) = ${num(root, 5)} / ${num(bracket)} = ${num(up, 5)}. ${wave ? `The wavelength goes the opposite way: ${num(first)} / ${num(up, 5)}` : `${first} × ${num(up, 5)}`} = ${num(value)} ${unit}.` },
      wrong: [
        { value: first / change, why: wave ? `You used the frequency factor for the wavelength. ${near ? "When the source comes toward you, the waves get shorter" : "When the source moves away, the waves get longer"}.` : `That factor is for a source that ${near ? "moves away" : "comes toward you"}. ${near ? "This one is coming, so its crests are crowded and more arrive each second" : "This one is moving away, so fewer crests arrive each second"}.`, mistake: wave ? "wave-or-frequency" : "toward-and-away", work: [`${num(first)} ${wave ? "×" : "/"} ${num(up, 5)} = ${num(first / change)} ${unit}`] },
        { value: wave ? first * bracket : first / bracket, why: "That takes care of the crests, and for sound you'd be done. But the source is also a moving clock, and it runs slow.", mistake: "one-effect-only", work: [`${num(first)} ${wave ? "×" : "/"} ${num(bracket)} = ${num(wave ? first * bracket : first / bracket)} ${unit}`] },
        { value: wave ? first / root : first * root, why: `That's only the slow clock. The crests are also ${near ? "crowded" : "spread out"}, because the source is moving.`, mistake: "one-effect-only", work: [`√(1 − ${v}²) = ${num(root, 5)}`, `${num(first)} ${wave ? "/" : "×"} ${num(root, 5)} = ${num(wave ? first / root : first * root)} ${unit}`] },
        { value: first * (1 + (near === wave ? -v : v)), why: "A shift by the fraction v/c is right only for slow things.", mistake: "slow-rule-fast", work: [`${num(first)} × (1 ${near === wave ? "−" : "+"} ${v}) = ${num(first * (1 + (near === wave ? -v : v)))} ${unit}`] },
      ],
      typed: { unit, hint: `Two factors: the slow clock √(1 − v²/c²), and the ${near ? "crowded" : "spread-out"} crests, 1/(1 ${near ? "−" : "+"} v/c).${wave ? " A higher frequency means a shorter wave." : ""}` },
      solution: [`First the crests. Each one starts ${near ? "closer to you" : "farther away"} than the last, so they arrive ${num(bracket)} times as far apart as they were sent.`, `Then the clock. ${cloud ? "The atoms in the cloud are clocks, and they run" : "Whatever makes the waves on board is a clock too, and it runs"} slow by √(1 − ${v}²) = ${num(root, 5)}.`, `Together they change the frequency by ${num(root, 5)} / ${num(bracket)} = ${num(up, 5)}.`, wave ? `The wavelength goes the opposite way: ${num(first)} / ${num(up, 5)} = ${num(value)} ${unit}.` : `${num(first)} × ${num(up, 5)} = ${num(value)} ${unit}.`],
      sense: near ? `Coming toward you means ${wave ? "a shorter wave, and this one is shorter" : "a higher frequency, and this one is higher"}.` : `Moving away means ${wave ? "a longer wave, and this one is longer" : "a lower frequency, and this one is lower"}.`,
      proof: () => (wave ? first / counted(near ? v : -v) : first * counted(near ? v : -v)),
    };
  }
  if (level === 2) {
    if (r.chance(0.65)) {
      const near = r.chance(0.3), v0 = near ? r.pick([0.15, 0.2, 0.25, 0.3, 0.4, 0.5]) : r.pick([0.15, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.75, 0.8, 0.9]);
      const [lamp, sent] = r.pick([["the red line of hydrogen", 656], ["the yellow line of sodium", 589], ["the blue-green line of hydrogen", 486], ["a violet line of calcium", 393]] as const), got = Math.round(sent * Math.sqrt(near ? (1 - v0) / (1 + v0) : (1 + v0) / (1 - v0)));
      const R = round(near ? sent / got : got / sent, 4), sq = round(R * R, 4), v = (sq - 1) / (sq + 1), thing = near ? r.pick(["A jet of gas from a double star", "A cloud thrown out by an exploding star"]) : r.pick(["A distant galaxy", "A quasar", "A jet of gas from a double star"]);
      return {
        question: `In the light of ${thing.toLowerCase()} you find ${lamp} at ${num(got)} nm. In the lab it's at ${sent} nm. How fast is ${thing.includes("jet") ? "the jet" : thing.includes("cloud") ? "the cloud" : `the ${thing.split(" ").at(-1)}`} ${near ? "coming toward us" : "moving away"}, in percent of light speed? Treat it as plain motion, straight ${near ? "at" : "away from"} us.`,
        right: { value: 100 * v, why: `${near ? `The wave in the lab is ${num(R, 4)} times as long as the one you receive` : `The wave has become ${num(R, 4)} times as long`}. Squared, that's ${num(sq, 4)}, so v/c = (${num(sq, 4)} − 1) / (${num(sq, 4)} + 1) = ${num(v)}.` },
        wrong: [
          { value: 100 * Math.abs(got - sent) / sent, why: "You used the change in wavelength as v/c. That rule is for slow things.", mistake: "slow-rule-fast", work: [`${num(Math.abs(got - sent))} / ${sent} = ${num(Math.abs(got - sent) / sent)}`] },
          { value: (100 * (R - 1)) / (R + 1), why: "The square is missing. In the formula, (1 + v/c)/(1 − v/c) is under a root, so you have to square the ratio first.", mistake: "power-left-out", work: [`(${num(R, 4)} − 1) / (${num(R, 4)} + 1) = ${num((R - 1) / (R + 1))}`] },
          { value: 100 * (1 - 1 / R), why: "You compared the change with the longer wave. That would be enough if only the crests counted, but light has the slow clock on top of that.", mistake: "one-effect-only", work: [`1 − 1/${num(R, 4)} = ${num(1 - 1 / R)}`] },
        ],
        typed: { unit: "%", hint: "Take the ratio of the two wavelengths and square it. That's (1 + v/c)/(1 − v/c)." },
        solution: [`The waves are ${near ? "shorter" : "longer"} by a factor of ${near ? `${sent} / ${num(got)}` : `${num(got)} / ${sent}`} = ${num(R, 4)}.`, `That factor is the root of (1 + v/c)/(1 − v/c), so we square both sides: (1 + v/c)/(1 − v/c) = ${num(R, 4)}² = ${num(sq, 4)}.`, `Multiply by the bottom: 1 + v/c = ${num(sq, 4)} − ${num(sq, 4)} v/c. Then collect the v/c: ${num(sq + 1, 5)} v/c = ${num(sq - 1, 4)}.`, `So v/c = ${num(v)}, which is ${num(100 * v)}% of light speed.`],
        sense: near ? "The waves are shorter, so it really is coming toward us. There are jets that move at a quarter of light speed." : "However long the waves get, this formula never gives more than 100%.",
        proof: () => 100 * solve((s) => counted(near ? s : -s) - sent / got, 0.001, 0.995),
      };
    }
    const lines = [["the red line of hydrogen", 656.3], ["the yellow line of sodium", 589.3], ["a line of iron", 527], ["a violet line of calcium", 393.4]] as const, [lamp, wave] = r.pick(lines), shift = r.pick([0.02, 0.03, 0.04, 0.05, 0.06, 0.08, 0.1, 0.12, 0.15, 0.2, 0.25, 0.3]), red = r.chance(0.5), v = (3e5 * shift) / wave;
    return {
      question: `In the lab, ${lamp} is at ${wave} nm. In the light of a star near us, it's shifted by ${shift} nm to the ${red ? "red" : "blue"}. How fast is the star ${red ? "moving away from" : "coming toward"} us, in km/s? The speed of light is 300,000 km/s.`,
      right: { value: v, why: `The shift is ${shift} / ${wave} = ${num(shift / wave, 4)} of the wavelength. A fraction that small is just v/c: ${num(shift / wave, 4)} × 300,000 = ${num(v)} km/s.` },
      wrong: [
        { value: 3e5 * shift, why: `You used the ${shift} nanometers directly. What counts is what fraction of the whole wave that is.`, mistake: "fixed-not-share", work: [`${shift} × 300,000 = ${num(3e5 * shift)}`] },
        { value: shift / wave, why: "That's the speed as a fraction of light speed. The question asks for km/s.", mistake: "stopped-early", work: [`${shift} / ${wave} = ${num(shift / wave, 4)}`] },
        { value: v * 1000, why: "That's the speed in meters per second.", mistake: "lost-units", work: [`${num(shift / wave, 4)} × 300,000,000 = ${num(v * 1000)}`] },
      ],
      typed: { unit: "km/s", hint: "This is slow compared with light, so the fraction by which the wave changes is v/c." },
      solution: [`Write the shift as a fraction of the wave: ${shift} / ${wave} = ${num(shift / wave, 4)}.`, "The star is far slower than light, so the slow clock doesn't matter here, and that fraction is v/c.", `v = ${num(shift / wave, 4)} × 300,000 = ${num(v)} km/s.`],
      sense: "Stars near us typically move at some tens of km/s compared with the Sun, and a few at more than a hundred. No eye could see such a small change of color.",
      proof: () => 3e5 * solve((s) => 1 / counted(-s) - 1 - shift / wave, 1e-7, 0.01),
    };
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const [d, name] = r.pick([[60, "60°"], [90, "90°"], [120, "120°"], [45, "45°"], [30, "30°"], [135, "135°"], [150, "150°"]] as const), v = r.pick([0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9]), c0 = cos(d), root = Math.sqrt(1 - v * v), bracket = 1 - v * c0, f = root / bracket, first = r.pick([100, 200, 400, 500]);
    return {
      question: `A probe flies past you at ${v} of light speed, some distance away, and sends radio at ${first} MHz, measured on board. When the waves you're receiving now were sent, the angle between its motion and the direction to you was ${name}, and cos ${name} = ${num(c0, 4)}. What frequency do you receive, in MHz?`,
      right: { value: first * f, why: `The slow clock gives ${num(root, 4)}, and the gaps between the crests change by 1 − v cos θ = ${num(bracket, 4)}. So ${first} × ${num(root, 4)} / ${num(bracket, 4)} = ${num(first * f)} MHz.` },
      wrong: [
        { value: first / bracket, why: d === 90 ? "You're right that at 90° the crests aren't crowded. But the clock on board still runs slow." : "You got the crests right, but the slow clock is missing.", mistake: "one-effect-only", work: [d === 90 ? "Not getting closer or farther, so no change" : `${first} / ${num(bracket, 4)} = ${num(first / bracket)}`] },
        { value: (first * root) / (1 - v), why: "You let the whole speed crowd the crests. Only the part toward you does that, v cos θ.", mistake: "angle-turned", work: [`${first} × ${num(root, 4)} / (1 − ${v}) = ${num((first * root) / (1 - v))}`] },
        { value: (first * root) / (1 + v * c0), why: `Check the sign. ${c0 < 0 ? "Beyond 90° the probe is moving away from you, and the cosine is negative" : "Below 90° the probe is still getting closer"}.`, mistake: "toward-and-away", work: [`${first} × ${num(root, 4)} / (1 + ${v} × ${inside(c0, 4)}) = ${num((first * root) / (1 + v * c0))}`] },
        { value: first * root, why: "That's the slow clock alone. The crests are also crowded or spread out.", mistake: "one-effect-only", work: [`${first} × ${num(root, 4)} = ${num(first * root)}`] },
      ],
      typed: { unit: "MHz", hint: "f = f₀ √(1 − v²)/(1 − v cos θ). What part of the speed points toward you?" },
      solution: [`The part of its speed that points toward you is v cos θ = ${v} × ${inside(c0, 4)} = ${num(v * c0, 4)}.${c0 < 0 ? " The minus says that it's moving away." : ""}`, d === 90 ? "So the crests are neither crowded nor spread out." : `So the crests arrive 1 − ${inside(v * c0, 4)} = ${num(bracket, 4)} times as far apart as they were sent.`, `The clock on board runs slow by √(1 − ${v}²) = ${num(root, 4)}, no matter which way it's going.`, `Together: ${first} × ${num(root, 4)} / ${num(bracket, 4)} = ${num(first * f)} MHz.`],
      sense: d === 90 ? "With a siren you'd hear no shift at all from the side. This one comes from the slow clock alone." : c0 < 0 ? "It's moving away and its clock is slow, so both effects lower the frequency." : f > 1 ? "The probe is still getting closer, and that wins over the slow clock." : "The probe is still getting closer, but here the slow clock wins, so the frequency is lower.",
      proof: () => first * counted(v, c0),
    };
  }
  if (kind === 1) {
    const v = r.pick([15, 20, 25, 30, 35, 40, 50, 60, 80]), GHz = r.pick([10.5, 24, 24.15, 34, 35, 77]), beat = (2 * v * GHz * 1e9) / C, near = r.chance(0.7), what = v > 45 ? r.pick(["a train", "a race car"]) : r.pick(["a car", "a truck", "a motorcycle"]);
    return {
      question: `A police radar sends waves of ${GHz} GHz (that's ${GHz} billion a second) straight at ${what} that's ${near ? "coming closer" : "driving away"} at ${v} m/s. By how many hertz does the frequency of the echo differ from the one that was sent? Take c = 300 million m/s.`,
      right: { value: beat, why: `The wave is shifted by the fraction v/c when it reaches the vehicle, and again when it leaves. 2 × ${v} / (3 × 10⁸) of ${GHz} GHz is ${num(beat)} Hz.` },
      wrong: [
        { value: beat / 2, why: "That's the shift when it arrives. But then the echo comes from a moving source, and that shifts it by the same amount again.", mistake: "way-back", work: [`${v} / (3 × 10⁸) × ${GHz} × 10⁹ = ${num(beat / 2)}`] },
        { value: beat / 1000, why: "You're off by a factor of a thousand. One gigahertz is a billion hertz, 10⁹.", mistake: "lost-units", work: [`2 × ${v} / (3 × 10⁸) × ${GHz} × 10⁶ = ${num(beat / 1000)}`] },
        { value: beat * 3.6, why: "You changed the speed to km/h first. But c is in meters per second here, so the speed has to be in meters per second too.", mistake: "lost-units", work: [`${v} m/s = ${num(v * 3.6)} km/h`, `2 × ${num(v * 3.6)} / (3 × 10⁸) × ${GHz} × 10⁹ = ${num(beat * 3.6)}`] },
      ],
      typed: { unit: "Hz", hint: "How many times is the wave shifted on its trip out and back? At this speed, each shift is the fraction v/c." },
      solution: [`Compared with light, ${v} m/s is slow, so each shift is the fraction v/c = ${v} / (3 × 10⁸) = ${num(v / C, 4)}.`, "The wave shifts once because the vehicle is moving when it arrives, and again because the vehicle is moving when it sends the wave back.", `Together 2 × ${num(v / C, 4)} × (${GHz} × 10⁹) = ${num(beat)} Hz.`],
      sense: `Out of ${GHz} billion, that's nothing. But if you add the echo to the wave that was sent, the two beat ${num(beat)} times a second, and that's easy to count.`,
      // Another way: in one second the way out and back changes by 2 v. That many waves more or fewer fit into it.
      proof: () => { const wave = C / (GHz * 1e9), before = (2 * 100) / wave, after = (2 * (100 - v)) / wave; return before - after; },
    };
  }
  const v = r.pick([0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 0.95, 0.96]), root = Math.sqrt(1 - v * v), c0 = (1 - root) / v, theta = angle(c0), thing = r.pick(["A lamp", "A radio probe", "A glowing cloud", "A fast atom that shines"]);
  return {
    question: `${thing} flies past you at ${v} of light speed. Its light is shifted to the blue while it's coming, and to the red once it has gone by. In between, light that left at one particular angle has no shift at all. What is this angle between its motion and the direction to you, in degrees?`,
    right: { value: theta, why: `If there's no shift, √(1 − v²) = 1 − v cos θ. So cos θ = (1 − ${num(root, 5)}) / ${v} = ${num(c0)}, and θ = ${num(theta)}°.` },
    wrong: [
      { value: 90, why: "At 90° the crests aren't crowded, but the clock is still slow, so the light is already too red.", mistake: "one-effect-only", work: ["Not getting closer or farther, so no shift"] },
      { value: angle(root), why: "That's the angle whose cosine is the root. For the crowding to balance the slow clock, you need 1 − v cos θ = √(1 − v²).", mistake: "stopped-early", work: [`cos θ = ${num(root, 5)}`, `θ = ${num(angle(root))}°`] },
      { value: 180 - theta, why: "At that angle it's already moving away, and both effects make the light redder.", mistake: "toward-and-away", work: [`cos θ = −${num(c0)}`, `θ = ${num(180 - theta)}°`] },
    ],
    typed: { unit: "°", hint: "The crowding has to make up for the slow clock exactly, so set √(1 − v²)/(1 − v cos θ) equal to 1." },
    solution: ["The frequency you see is f₀ √(1 − v²)/(1 − v cos θ). If there's no shift, the fraction is 1.", `So 1 − v cos θ = √(1 − ${v}²) = ${num(root, 5)}.`, `Then v cos θ = 1 − ${num(root, 5)} = ${num(1 - round(root, 5), 5)}, and cos θ = ${num(1 - round(root, 5), 5)} / ${v} = ${num(c0)}.`, `The angle with this cosine is ${num(theta)}°.`],
    sense: "It has to be less than 90°, because the lamp must still be getting a little closer to make up for its slow clock.",
    proof: () => angle(solve((a) => counted(v, a) - 1, 0, 0.999)),
  };
};

/** Counts how many crests of a wave pass someone who starts at 0 and moves steadily, by looking many times. */
const passing = (time: number, place: number, phase: (t: number, x: number) => number) => {
  let last = 0.5, count = 0;
  for (let i = 1; i <= 20000; i++) {
    const now = phase((time * i) / 20000, (place * i) / 20000) + 0.5;
    count += Math.floor(now) - Math.floor(last);
    last = now;
  }
  return count;
};

const countingCrests = (r: Parameters<Idea["make"]>[0], level: number): Made | null => {
  if (level === 1) {
    if (r.chance(0.7)) {
      const T = r.pick([2, 4, 6, 8]), wave = 1.5 * T * T, run = 1.5 * T, along = r.chance(0.6), [who, speeds] = r.pick([["You swim", [1]], ["A rowboat goes", [1, 1.5, 2]], ["A sailboat goes", [2, 3, 4, 5]], ["A small ferry goes", [3, 4, 5, 6]], ["A motorboat goes", [5, 6, 7.5, 8, 9]]] as const), u = r.pick(speeds), t = r.pick([24, 30, 48, 60, 72, 90, 120, 180, 240]);
      const still = t / T, moved = (u * t) / wave, N = along ? still - moved : still + moved, you = who === "You swim", waves = many(moved, "wavelength");
      if (u >= run || !Number.isInteger(N) || !Number.isInteger(moved) || moved < 1) return null;
      return {
        question: `Evenly spaced waves run past a pier. A crest arrives every ${T} seconds, and the crests are ${num(wave)} meters apart. ${who} ${along ? "with" : "against"} the waves at ${u} m/s for ${t} seconds, starting at the pier. How many crests go by on the way?`,
        right: { value: N, why: `${num(still)} crests pass the pier in ${t} seconds. ${you ? "You cover" : "The boat covers"} ${num(u * t)} m, which is ${waves}, so ${you ? "you meet" : "it meets"} that many ${along ? "fewer" : "more"}: ${num(N)}.` },
        wrong: [
          { value: still, why: "That's what someone standing on the pier counts. If you're moving, you meet the crests at a different rate.", mistake: "own-numbers", work: [`${t} / ${T} = ${num(still)}`] },
          { value: along ? still + moved : still - moved, why: `${along ? "Going with the waves, you meet fewer of them" : "Going against the waves, you meet more of them"}, not ${along ? "more" : "fewer"}.`, mistake: "toward-and-away", work: [`${num(still)} ${along ? "+" : "−"} ${num(moved)} = ${num(along ? still + moved : still - moved)}`] },
          { value: moved, why: "That's how many wavelengths fit into the distance covered. But the waves are moving too.", mistake: "one-effect-only", work: [`${u} × ${t} / ${num(wave)} = ${num(moved)}`] },
        ].filter((w) => w.value > 0),
        typed: { unit: "crests", hint: "First, how many crests would pass if nobody moved? Then, how many wavelengths fit between the start and the end?" },
        solution: [`At the pier, ${t} / ${T} = ${num(still)} crests pass in ${t} seconds.`, `But ${you ? "you don't stay" : "the boat doesn't stay"} at the pier. The distance covered is ${u} × ${t} = ${num(u * t)} m, and ${num(u * t)} / ${num(wave)} makes ${waves}.`, `${along ? `That many crests haven't caught up with ${you ? "you" : "the boat"} yet` : `${you ? "You have" : "The boat has"} met that many on top of the others`}: ${num(still)} ${along ? "−" : "+"} ${num(moved)} = ${num(N)}.`],
        sense: along ? `The waves move at ${num(run)} m/s. If you went that fast, you'd stay on one crest and the count would be zero.` : "Going into the waves is always bumpier, as anyone with a boat knows.",
        proof: () => passing(t, along ? u * t : -u * t, (s, x) => s / T - x / wave),
      };
    }
    const MHz = r.pick([50, 100, 150, 200, 300]), wave = 300 / MHz, t = r.pick([0.2, 0.4, 0.5, 1, 2]), x = r.pick([30, 60, 90, 120, 150, 180, 240, 300]), still = MHz * t, moved = x / wave, N = still - moved;
    if (N < 1 || x >= 300 * t) return null;
    return {
      question: `A radio wave of ${MHz} MHz has a wavelength of ${num(wave)} m. It runs past buoy A and then past buoy B, ${x} m farther along. A very fast spaceship going the same way passes A, and ${t} ${t === 1 ? "millionth" : "millionths"} of a second later, by the clocks on the buoys, it passes B. How many crests go by the ship in between?`,
      right: { value: N, why: `In ${t} ${t === 1 ? "millionth" : "millionths"} of a second, ${num(still)} crests pass buoy A. The ship ends up ${x} m farther along, which is ${many(moved, "wavelength")}, so ${num(still)} − ${num(moved)} = ${num(N)}.` },
      wrong: [
        { value: still, why: "That many pass someone who stays at A. But the ship has been moving along with the wave.", mistake: "own-numbers", work: [`${MHz} × ${t} = ${num(still)}`] },
        { value: still + moved, why: "The ship is going the same way as the wave, so fewer crests overtake it, not more.", mistake: "toward-and-away", work: [`${num(still)} + ${num(moved)} = ${num(still + moved)}`] },
        { value: moved, why: "That's how many wavelengths fit between the buoys. But the wave has been moving too.", mistake: "one-effect-only", work: [`${x} / ${num(wave)} = ${num(moved)}`] },
      ],
      typed: { unit: "crests", hint: "The count is frequency × time − distance / wavelength. One MHz is one crest every millionth of a second." },
      solution: [`${MHz} MHz means ${MHz} crests in each millionth of a second. In ${t} ${t === 1 ? "millionth" : "millionths"} that makes ${num(still)} at buoy A.`, `Buoy B is ${x} m farther along, and ${x} / ${num(wave)} makes ${many(moved, "wavelength")}. That many crests haven't reached the ship yet.`, `So ${num(still)} − ${num(moved)} = ${many(N, "crest")} went by the ship.`],
      sense: "You need relativity to say what the ship's own clock shows, but not for the count. The people on the ship count the same crests.",
      proof: () => passing(t, x, (s, y) => MHz * s - y / wave),
    };
  }
  if (level === 2) {
    const light = r.chance(0.4), [w, k] = light ? r.pick([[5, 5], [8, 8], [10, 10], [12, 12], [20, 20]] as const) : r.pick([[5, 3], [10, 6], [10, 8], [13, 5], [13, 12], [15, 9], [17, 8], [20, 12], [25, 7], [3, 5], [4, 6], [6, 9]] as const);
    const [v, root] = r.pick([[0.6, 0.8], [0.8, 0.6], [0.28, 0.96], [0.96, 0.28]] as const), along = r.chance(0.6), s = along ? v : -v, wantK = !light && r.chance(0.5), value = wantK ? (k - s * w) / root : (w - s * k) / root;
    const [own, other, what, sym] = wantK ? [k, w, "new k", "k"] : [w, k, "new ω", "ω"];
    if (Math.abs(value) < 0.2) return null;
    const top = own - s * other;
    return {
      question: `In units where c = 1, ${light ? `a light wave has ω = ${w} and k = ${k}` : `a wave has ω = ${w} and k = ${k}`}. ${r.pick(PEOPLE)} flies ${along ? "along with" : "against"} the wave at ${v} of light speed, and the root √(1 − v²) is ${root}. What is the ${what} on board?`,
      right: { text: num(value), value, why: `The ${what} = (${sym} ${along ? "−" : "+"} v ${sym === "ω" ? "k" : "ω"})/√(1 − v²) = (${own} ${along ? "−" : "+"} ${num(v * other)}) / ${root} = ${num(value)}.` },
      wrong: [
        { text: num((own + s * other) / root), value: (own + s * other) / root, why: `That sign is for someone who flies ${along ? "against" : "along with"} the wave.`, mistake: "toward-and-away", work: [`(${own} ${along ? "+" : "−"} ${num(v * other)}) / ${root} = ${num((own + s * other) / root)}`] },
        { text: num(top), value: top, why: "You've got what motion does to the crests, but still in terms of your own clock and ruler. The ones on board are different, and that's what the root is for.", mistake: "one-effect-only", work: [`${own} ${along ? "−" : "+"} ${v} × ${other} = ${num(top)}`] },
        { text: num(own), value: own, why: `The number ${sym} isn't a label that sticks to the wave. How many crests you meet, and how far apart you find them, depends on how you move.`, mistake: "own-numbers", work: ["Same wave, same number"] },
      ],
      solution: [`${sym === "ω" ? "ω mixes with k just as time mixes with place" : "k mixes with ω just as place mixes with time"}: ${what} = (${sym} − v ${sym === "ω" ? "k" : "ω"})/√(1 − v²).`, ...(along ? [] : ["That's for someone who moves along with the wave. If you fly against it, v is negative, and the minus becomes a plus."]), `The top is ${own} ${along ? "−" : "+"} ${v} × ${other} = ${num(top)}.`, `Divide by the root: ${num(top)} / ${root} = ${num(value)}.${value < 0 ? " It's negative, which means that on board the crests run the other way." : ""}`],
      sense: light ? "For light, the new k comes out equal to the new ω, so the wave still moves at speed 1 for everyone." : `You can check it with ω² − k². It was ${num(w * w - k * k)} before, and the new pair gives ${num(w * w - k * k)} again.`,
      // Another way: take the snap of a finger on board, and another one second later or one meter farther along on board. Find both on your clocks and rulers, and count the wave between them.
      proof: () => { const [t1, x1] = wantK ? [0, 1] : [1, 0], g = 1 / Math.sqrt(1 - v * v), t = g * (t1 + s * x1), x = g * (x1 + s * t1); return (w * t - k * x) * (wantK ? -1 : 1); },
    };
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const [m, pairs] = r.pick([[12, [[13, 5], [15, 9], [20, 16], [37, 35]]], [24, [[25, 7], [26, 10], [30, 18], [40, 32], [51, 45]]], [15, [[17, 8], [25, 20], [39, 36]]], [8, [[10, 6], [17, 15]]], [20, [[25, 15], [29, 21], [52, 48], [101, 99]]], [9, [[15, 12], [41, 40]]], [40, [[41, 9], [50, 30], [58, 42], [85, 75]]], [60, [[61, 11], [65, 25], [68, 32], [75, 45], [87, 63], [100, 80]]]] as const), [a, b] = r.some<readonly [number, number]>(pairs, 2), who = r.pick(PEOPLE);
    return {
      question: `In units where c = 1, you find ω = ${a[0]} and k = ${a[1]} for a certain wave. ${who} flies past and finds k = ${b[1]} for the same wave. What ω does ${who} find?`,
      right: { value: b[0], why: `ω and k mix like t and x, so ω² − k² is the same for everyone, just as t² − x² is. Here it's ${a[0]}² − ${a[1]}² = ${num(m * m)}, so ω² = ${num(m * m)} + ${num(b[1] ** 2)} = ${num(b[0] ** 2)} and ω = ${b[0]}.` },
      wrong: [
        { value: a[0], why: "The frequency doesn't belong to the wave alone. Someone who measures a different k also measures a different ω.", mistake: "own-numbers", work: ["Same wave, same ω"] },
        { value: a[0] - a[1] + b[1], why: "You kept the difference between ω and k. What stays the same is the difference of their squares.", mistake: "power-left-out", work: [`${a[0]} − ${a[1]} = ${a[0] - a[1]}`, `${b[1]} + ${a[0] - a[1]} = ${a[0] - a[1] + b[1]}`] },
        { value: b[0] ** 2, why: "That's ω². You still have to take the root.", mistake: "stopped-early", work: [`${num(m * m)} + ${num(b[1] ** 2)} = ${num(b[0] ** 2)}`] },
      ],
      typed: { unit: "", hint: "ω and k mix just as time and place do. What combination of time and place is the same for everyone?" },
      solution: ["For any two events, everyone agrees on t² − x² (with c = 1). ω and k mix the same way, so everyone agrees on ω² − k² too.", `Your numbers: ${a[0]}² − ${a[1]}² = ${num(a[0] ** 2)} − ${num(a[1] ** 2)} = ${num(m * m)}.`, `For ${who} it has to be the same: ω² − ${b[1]}² = ${num(m * m)}, so ω² = ${num(m * m + b[1] ** 2)}.`, `Taking the root gives ω = ${b[0]}.`],
      sense: "For light this combination is zero, which is why ω = k for everyone. For the wave of an electron it's the square of the electron's mass, in these units.",
      // Another way: find the speed at which k comes out right, and then use the rule for ω.
      proof: () => { const g = (v: number) => 1 / Math.sqrt(1 - v * v), v = solve((s) => g(s) * (a[1] - s * a[0]) - b[1], -0.99999, 0.99999); return g(v) * (a[0] - v * a[1]); },
    };
  }
  if (kind === 1) {
    const [v, root] = r.pick([[0.6, 0.8], [0.8, 0.6], [0.28, 0.96], [0.96, 0.28]] as const), MHz = r.pick([100, 150, 200, 300, 400, 500]), t = r.pick([0.5, 1, 2, 5]), x = 300 * v * t, along = r.chance(0.6), N = MHz * t * (along ? 1 - v : 1 + v), own = t * root, f = N / own;
    const wave = 300 / MHz;
    return {
      question: `A radio wave of ${MHz} MHz, with a wavelength of ${num(wave)} m, runs along a row of buoys. A ship flies ${along ? "the same way as" : "against"} the wave and passes two buoys that are ${num(x)} m apart. By the clocks on the buoys, that takes ${t} ${t === 1 ? "millionth" : "millionths"} of a second. Count the crests, and then find the frequency in MHz that the ship measures with its own clock. Its speed is ${v} of light speed, and √(1 − ${v}²) = ${root}.`,
      right: { value: f, why: `Between the two buoys, ${num(MHz * t)} ${along ? "−" : "+"} ${num(x / wave)} = ${num(N)} crests pass the ship, and everyone agrees on that. But the ship's clock shows only ${t} × ${root} = ${num(own)} millionths of a second, so ${num(N)} / ${num(own)} = ${num(f)} MHz.` },
      wrong: [
        { value: N / t, why: "You counted right, but then divided by the time on the buoys. The ship's own clock runs slow, so less time has gone by on the ship.", mistake: "one-effect-only", work: [`${num(N)} / ${t} = ${num(N / t)} MHz`] },
        { value: MHz, why: "That's what someone at a buoy measures. The ship meets the crests at a different rate, and its clock runs at a different rate too.", mistake: "own-numbers", work: ["Same wave, same frequency"] },
        { value: (N * root) / t, why: "The slow clock shows less time. So you divide by a smaller number and get more crests per second, not fewer.", mistake: "upside-down", work: [`${num(N / t)} × ${root} = ${num((N * root) / t)} MHz`] },
        { value: (MHz * (along ? 1 + v : 1 - v)) / root, why: `The ship flies ${along ? "with" : "against"} the wave, so it meets ${along ? "fewer" : "more"} crests.`, mistake: "toward-and-away", work: [`${num(MHz * t)} ${along ? "+" : "−"} ${num(x / wave)} = ${num(MHz * t * (along ? 1 + v : 1 - v))} crests`, `${num(MHz * t * (along ? 1 + v : 1 - v))} / ${num(own)} = ${num((MHz * (along ? 1 + v : 1 - v)) / root)} MHz`] },
      ],
      typed: { unit: "MHz", hint: "Crests = frequency × time, minus the wavelengths between the buoys if you fly with the wave, or plus them if you fly against it. How much time does the ship's clock show?" },
      solution: [`At one buoy, ${MHz} × ${t} = ${num(MHz * t)} crests pass in that time.`, `Between the buoys there are ${num(x)} / ${num(wave)} = ${num(x / wave)} wavelengths. The ship flies ${along ? "along with the wave, so it meets that many fewer" : "against the wave, so it meets that many more"}: ${num(N)} crests.`, "A count is a count, so on board they get the same number.", `But on board only ${t} × ${root} = ${num(own)} millionths of a second go by. So the ship measures ${num(N)} / ${num(own)} = ${num(f)} MHz.`],
      sense: "You've just worked out the Doppler shift with nothing but counting and one slow clock.",
      proof: () => MHz * (along ? 1 / counted(v) : counted(v)),
    };
  }
  const slow = r.chance(0.5), [w, k] = slow ? r.pick([[2, 3], [3, 4], [3, 5], [4, 5], [2, 5], [5, 8], [7, 10], [5, 7], [9, 20]] as const) : r.pick([[5, 3], [5, 4], [4, 3], [3, 2], [8, 5], [10, 7], [4, 1], [5, 1], [20, 9]] as const), v = slow ? w / k : k / w;
  return {
    question: slow
      ? `In a clear material, a light wave has ω = ${w} and k = ${k}, in units where c = 1. How fast would you have to move along with it, in percent of c, for the wave to stand still, so that no crest ever passes you?`
      : `A wave has ω = ${w} and k = ${k}, in units where c = 1. Its crests move at ω/k, faster than light, so nobody can keep up with them. But if you move along at the right speed, you find k = 0, and the wave goes up and down everywhere at the same time. What speed is that, in percent of c?`,
    right: { value: 100 * v, why: slow ? `The new ω is (ω − v k)/√(1 − v²), and that's zero when v = ω/k = ${w}/${k} = ${num(v)}.` : `The new k is (k − v ω)/√(1 − v²), and that's zero when v = k/ω = ${k}/${w} = ${num(v)}.` },
    wrong: [
      { value: 100 / v, why: "That's faster than light, and nobody can move that fast. The fraction is upside down.", mistake: "upside-down", work: [`${slow ? `${k} / ${w}` : `${w} / ${k}`} = ${num(1 / v)}`] },
      { value: 100 * Math.sqrt(1 - v * v), why: "That's the root in the rule, the rate of your slow clock. The question asks for the speed itself.", mistake: "stopped-early", work: [`√(1 − ${num(v)}²) = ${num(Math.sqrt(1 - v * v))}`] },
    ],
    typed: { unit: "%", hint: slow ? "You want the new ω to be zero, so look at the top of its fraction." : "You want the new k to be zero, so look at the top of its fraction." },
    solution: slow
      ? ["If the wave stands still, no crests pass you, so the new ω has to be zero.", "The new ω is (ω − v k)/√(1 − v²). A fraction is zero when its top is zero, so ω − v k = 0.", `v = ω/k = ${w} / ${k} = ${num(v)}, so ${num(100 * v)}% of c. That's just the speed of the crests.`]
      : ["k tells you how fast the wave goes through its cycle with distance. If the wave is the same everywhere at one moment, k is zero.", "The new k is (k − v ω)/√(1 − v²), and that's zero when k − v ω = 0.", `v = k/ω = ${k} / ${w} = ${num(v)}, so ${num(100 * v)}% of c.`],
    sense: slow ? "In glass, light moves slower than c, so a fast electron really can keep up with it, and even overtake it." : "For the wave of an electron, this is the speed of the electron itself. If you ride along with it, the electron is at rest.",
    proof: () => 100 * solve((s) => { const g = 1 / Math.sqrt(1 - s * s), t = slow ? g : g * s, x = slow ? g * s : g; return w * t - k * x; }, 0, 0.9999),
  };
};

const ARC = 206265;
const tiltedStarlight = (r: Parameters<Idea["make"]>[0], level: number): Made | null => {
  if (level === 1) {
    const [who, v] = r.pick([["Mercury", 47.4], ["Venus", 35], ["Mars", 24.1], ["Jupiter", 13.1], ["Saturn", 9.7], ["Uranus", 6.8], ["a comet near the Sun", 100], ["a comet very close to the Sun", 200], ["a space probe", 17], ["a space probe", 12], ["a planet of another star", 150], ["a planet of another star", 60], ["a comet far from the Sun", 5]] as const), kind = r.int(0, 2), share = v / 3e5, tilt = share * ARC;
    if (kind === 0) return {
      question: `${capital(who)} moves at ${v} km/s. Someone there looks at a star at a right angle to this motion. By how many arcseconds is the starlight tilted? The speed of light is 300,000 km/s, and one radian is 206,265 arcseconds.`,
      right: { value: tilt, why: `The tilt is v/c = ${v} / 300,000 = ${num(share, 4)} radians. Times 206,265, that's ${num(tilt)} arcseconds.` },
      wrong: [
        { value: share * 3600, why: "You treated v/c as degrees. When you get a small angle by dividing two speeds or two lengths, it's in radians.", mistake: "lost-units", work: [`${num(share, 4)} × 3,600 = ${num(share * 3600)}`] },
        { value: (share * 180) / Math.PI, why: "That's the tilt in degrees. There are 3,600 arcseconds in a degree.", mistake: "stopped-early", work: [`${num(share, 4)} × 57.3 = ${num((share * 180) / Math.PI)}°`] },
        { value: (share * share * ARC) / 2, why: "You used half the square of v/c, which is the rule for slow clocks. The tilt goes with v/c itself.", mistake: "power-left-out", work: [`½ × (${num(share, 5)})² × 206,265 = ${num((share * share * ARC) / 2)}`] },
      ],
      typed: { unit: "arcseconds", hint: "While the light moves down one meter, the telescope moves v/c meters sideways. That ratio is the angle in radians." },
      solution: [`While the light goes down the telescope, the telescope moves sideways. It covers ${v} / 300,000 = ${num(share, 4)} of the distance the light does.`, "For an angle this small, the sine and the angle in radians are the same number.", `${num(share, 4)} × 206,265 = ${num(tilt)} arcseconds.`],
      sense: `The Earth's 30 km/s gives 20.6 arcseconds, so ${v} km/s has to give ${v > 30 ? "more" : "less"}.`,
      // Another way: follow light and telescope down a tube of 1 m, in small steps.
      proof: () => { let down = 0, side = 0; const dt = 1 / 3e5 / 1000; while (down < 1) { down += 3e5 * dt; side += v * dt; } return ((Math.atan2(side, down) * 180) / Math.PI) * 3600; },
    };
    if (kind === 1) return {
      question: `From ${who}, stars at a right angle to the motion are tilted by ${num(tilt)} arcseconds. How fast is that motion, in km/s? One radian is 206,265 arcseconds, and the speed of light is 300,000 km/s.`,
      right: { value: v, why: `${num(tilt)} / 206,265 = ${num(share, 4)} radians. That's v/c, so v = ${num(share, 4)} × 300,000 = ${num(v)} km/s.` },
      wrong: [
        { value: (tilt / 3600) * 3e5, why: "You changed the arcseconds to degrees and used those as v/c. But v/c is the angle in radians.", mistake: "lost-units", work: [`${num(tilt)} / 3,600 = ${num(tilt / 3600, 4)}`, `${num(tilt / 3600, 4)} × 300,000 = ${num((tilt / 3600) * 3e5)}`] },
        { value: share, why: "That's v/c, the speed as a fraction of light speed. The question asks for km/s.", mistake: "stopped-early", work: [`${num(tilt)} / 206,265 = ${num(share, 4)}`] },
      ],
      typed: { unit: "km/s", hint: "Change the tilt to radians. That number is v/c." },
      solution: ["For a small tilt, the angle in radians is v/c.", `${num(tilt)} arcseconds is ${num(tilt)} / 206,265 = ${num(share, 4)} radians.`, `v = ${num(share, 4)} × 300,000 = ${num(v)} km/s.`],
      sense: "Bradley did this the other way around. He had a good idea of the Earth's speed and used it to find the speed of light.",
      proof: () => solve((s) => ((Math.atan(s / 3e5) * 180) / Math.PI) * 3600 - tilt, 0, 1000),
    };
    const L = r.pick([0.5, 1, 2, 4, 6, 10, 12, 20]), mm = share * L * 1000;
    return {
      question: `A telescope on ${who} is ${num(L)} m long and moves sideways at ${v} km/s along with everything around it. How many millimeters does it move while the light goes down the tube? The speed of light is 300,000 km/s.`,
      right: { value: mm, why: `It moves v/c = ${v} / 300,000 = ${num(share, 4)} of the distance the light does. Out of ${num(L * 1000)} mm, that's ${num(mm)} mm.` },
      wrong: [
        { value: mm / 1000, why: "That's in meters, not millimeters.", mistake: "lost-units", work: [`${num(share, 4)} × ${num(L)} = ${num(mm / 1000)}`] },
        { value: L * 1000 * share * share, why: "The shift goes with v/c once, not with its square.", mistake: "power-left-out", work: [`(${num(share, 5)})² × ${num(L * 1000)} = ${num(L * 1000 * share * share)}`] },
        { value: share * ARC, why: "That's the tilt in arcseconds. The question asks how far the tube has moved.", mistake: "stopped-early", work: [`${num(share, 4)} × 206,265 = ${num(share * ARC)}`] },
      ],
      typed: { unit: "mm", hint: "While light goes the whole length, how far does something moving at v get?" },
      solution: [`The light and the tube move for the same time, so their distances are in the ratio of their speeds: ${v} / 300,000 = ${num(share, 4)}.`, `The light goes ${num(L * 1000)} mm, so the tube goes ${num(share, 4)} × ${num(L * 1000)} = ${num(mm)} mm.`, "The bottom end has to trail behind the top end by that much, or the light would hit the side."],
      sense: `That speed ${v > 40 ? "is high" : "sounds high"}, but light is ${num(1 / share)} times faster.`,
      proof: () => { const seconds = L / 3e8; let side = 0; for (let i = 0; i < 1000; i++) side += (v * 1e6 * seconds) / 1000; return side; },
    };
  }
  if (level === 2) {
    const v = r.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 0.95]), d = r.pick([30, 45, 60, 75, 90, 105, 120, 135, 150]), c0 = cos(d), top = c0 + v, below = 1 + v * c0, c1 = top / below, seen = angle(c1), who = r.pick(PEOPLE);
    // With these two the top is almost zero, and then the rounded cosine is not good enough.
    if (d === 135 && v === 0.7) return null;
    return {
      question: `${who} flies at ${v} of light speed. For someone at rest, a certain star is at ${d}° from straight ahead, and cos ${d}° = ${num(c0, 4)}. At what angle from straight ahead does ${who} see it?`,
      right: { value: seen, why: `cos θ′ = (${num(c0, 4)} + ${v}) / (1 + ${v} × ${inside(c0, 4)}) = ${num(top, 4)} / ${num(below, 5)} = ${num(c1, 5)}, and the angle with this cosine is ${num(seen)}°.` },
      wrong: [
        { value: angle((c0 - v) / (1 - v * c0)), why: "That's for someone flying the other way. All stars have to move toward the front, just as the rain does when you run.", mistake: "toward-and-away", work: [`(${num(c0, 4)} − ${v}) / (1 − ${v} × ${inside(c0, 4)}) = ${num((c0 - v) / (1 - v * c0), 4)}`, `θ′ = ${num(angle((c0 - v) / (1 - v * c0)))}°`] },
        ...(Math.abs(top) <= 1 ? [{ value: angle(top), why: `You left out the bottom of the fraction, 1 + v cos θ. It's there because the frequency on board is different too.`, mistake: "one-effect-only", work: [`cos θ′ = ${num(c0, 4)} + ${v} = ${num(top, 4)}`, `θ′ = ${num(angle(top))}°`] }] : []),
        { value: d - angle(Math.sqrt(1 - v * v)), why: "You used the tilt of a star straight to the side for this star too. That tilt is right only at 90°.", mistake: "angle-turned", work: [`The tilt at 90° is ${num(angle(Math.sqrt(1 - v * v)), 4)}°`, `${d} − ${num(angle(Math.sqrt(1 - v * v)), 4)} = ${num(d - angle(Math.sqrt(1 - v * v)))}`] },
        { value: d, why: "Light has the speed c for everyone, but not the same direction. Your motion tilts it.", mistake: "own-numbers", work: ["The star is where it is."] },
      ].filter((w) => w.value > 2),
      typed: { unit: "°", hint: "cos θ′ = (cos θ + v)/(1 + v cos θ). At the end, find the angle that has this cosine." },
      solution: [`Top: cos θ + v = ${num(c0, 4)} + ${v} = ${num(top, 4)}.`, `Bottom: 1 + v cos θ = 1 + ${v} × ${inside(c0, 4)} = ${num(below, 5)}.`, `cos θ′ = ${num(top, 4)} / ${num(below, 5)} = ${num(c1, 5)}.`, `The angle with this cosine is ${num(seen)}°.${c1 < 0 ? " The cosine is negative, so the star still appears in the back half of the view." : ""}`],
      sense: `It has moved from ${d}° to ${num(seen)}°, toward the front, as every star has to.`,
      proof: () => tilted(d, v),
    };
  }
  if (r.chance(0.5)) {
    const [d, e] = r.pick([[90, 60], [90, 45], [90, 30], [120, 90], [120, 60], [60, 30], [135, 90], [150, 90], [150, 60], [60, 45], [120, 45], [135, 45], [135, 60], [150, 120], [45, 30], [90, 75], [105, 60]] as const), [a, b] = [cos(d), cos(e)], v = (b - a) / (1 - a * b), who = r.pick(PEOPLE);
    return {
      question: `At rest, ${who} sees a star at ${d}° from straight ahead. How fast must ${who} fly toward that point ahead, in percent of light speed, to see the star at ${e}°? The cosines are ${num(a, 4)} and ${num(b, 4)}.`,
      right: { value: 100 * v, why: `Solving cos θ′ (1 + v cos θ) = cos θ + v for v gives v = (cos θ′ − cos θ)/(1 − cos θ cos θ′) = ${num(b - a, 4)} / ${num(1 - a * b, 4)} = ${num(v)}.` },
      wrong: [
        { value: 100 * (b - a), why: a === 0 ? "" : "You used the difference of the cosines as v. But the bottom of the fraction has v in it too, and that changes the answer.", mistake: "one-effect-only", work: [`${num(b, 4)} − ${inside(a, 4)} = ${num(b - a, 4)}`] },
        { value: 100 * Math.sin(((d - e) * Math.PI) / 180), why: "You used the umbrella rule, sin of the tilt = v/c. It works only for a star that's really at a right angle to your motion.", mistake: "angle-turned", work: [`sin(${d}° − ${e}°) = ${num(Math.sin(((d - e) * Math.PI) / 180))}`] },
        { value: (100 * (d - e)) / 90, why: "Angles don't change in step with the speed. The rule works with the cosines, not with the angles themselves.", mistake: "power-left-out", work: [`(${d} − ${e}) / 90 = ${num((d - e) / 90)}`] },
      ].filter((w) => w.value < 100 || w.mistake === "one-effect-only").filter((w) => w.why),
      typed: { unit: "%", hint: "Write down cos θ′ = (cos θ + v)/(1 + v cos θ), multiply it out, and collect everything that has v in it." },
      solution: ["Start with cos θ′ = (cos θ + v)/(1 + v cos θ) and multiply by the bottom.", `${num(b, 4)} × (1 + v × ${inside(a, 4)}) = ${num(a, 4)} + v.`, `Collect: ${num(b, 4)} − ${inside(a, 4)} = v × (1 − ${inside(a, 4)} × ${inside(b, 4)}), so ${num(b - a, 4)} = ${num(1 - a * b, 4)} v.`, `So v = ${num(b - a, 4)} / ${num(1 - a * b, 4)} = ${num(v)}, or ${num(100 * v)}% of light speed.`],
      sense: "It has to be a good fraction of light speed. The Earth's motion moves the stars by only 20 arcseconds.",
      proof: () => 100 * solve((s) => tilted(d, s) - e, 0, 0.99999),
    };
  }
  const v = r.pick([0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 0.95, 0.99]), e = r.pick([90, 60, 45, 30, 20, 10]), c1 = cos(e), c0 = (c1 - v) / (1 - v * c1), share = (100 * (1 - c0)) / 2, plain = (100 * (1 - c1)) / 2;
  return {
    question: `Imagine stars spread evenly in every direction. You fly at ${v} of light speed and look at everything within ${e}° of straight ahead${e === 90 ? ", which is the front half of your view" : `, and cos ${e}° = ${num(c1, 4)}`}. What percent of all the stars do you see there? For someone at rest, the fraction within an angle θ of straight ahead is (1 − cos θ)/2.`,
    right: { value: share, why: `A star that you see at ${e}° is really at ${num(angle(c0))}°, because cos θ = (cos θ′ − v)/(1 − v cos θ′) = ${num(c0, 4)}. All the stars within that angle show up in this part of your view: (1 − ${inside(c0, 4)}) / 2 = ${num(share / 100)}, or ${num(share)}%.` },
    wrong: [
      { value: plain, why: "That's right for someone at rest. When you fly, the stars crowd toward the front, so there are more of them there.", mistake: "own-numbers", work: [`(1 − ${num(c1, 4)}) / 2 = ${num(plain / 100)}`] },
      { value: (100 * (1 - (c1 + v) / (1 + v * c1))) / 2, why: "You moved the edge the wrong way. You know where you see the edge, and you need the place where a star there really is, which is farther back.", mistake: "toward-and-away", work: [`(${num(c1, 4)} + ${v}) / (1 + ${v} × ${num(c1, 4)}) = ${num((c1 + v) / (1 + v * c1), 5)}`, `(1 − ${num((c1 + v) / (1 + v * c1), 5)}) / 2 = ${num((1 - round((c1 + v) / (1 + v * c1), 5)) / 2)}`] },
      { value: (100 * angle(c0)) / 180, why: "The stars are spread evenly over a sphere, not over the angle. There's little room near the point straight ahead and a lot around the middle.", mistake: "angle-turned", work: [`${num(angle(c0))}° / 180° = ${num(angle(c0) / 180)}`] },
    ],
    typed: { unit: "%", hint: "Use the rule backward: if you see a star right at the edge, where is it really? Then use the fraction for someone at rest." },
    solution: [`First find the star you see right at the edge, at ${e}°. To go backward, change the sign of v: cos θ = (cos θ′ − v)/(1 − v cos θ′).`, `cos θ = (${num(c1, 4)} − ${v}) / (1 − ${v} × ${num(c1, 4)}) = ${num(c0, 4)}, so it's really at ${num(angle(c0))}°.`, "Every star closer to the front than this one appears inside your edge.", `Their fraction is (1 − ${inside(c0, 4)}) / 2 = ${num(share / 100)}, or ${num(share)}%.`],
    sense: `At rest it would be ${num(plain)}%. Flying crowds the stars toward the front, so it has to be more.`,
    proof: () => { let all = 0, inView = 0; for (let i = 0; i < 9000; i++) { const t = (i + 0.5) / 50, weight = Math.sin((t * Math.PI) / 180); all += weight; if (tilted(t, v) <= e) inView += weight; } return (100 * inView) / all; },
  };
};

/** A small force in words that fit its size. */
const tiny = (newtons: number): [number, string] => (newtons >= 0.1 ? [newtons, "newtons"] : newtons >= 1e-4 ? [newtons * 1e3, "thousandths of a newton"] : newtons >= 1e-7 ? [newtons * 1e6, "millionths of a newton"] : newtons >= 1e-10 ? [newtons * 1e9, "billionths of a newton"] : [newtons * 1e12, "trillionths of a newton"]);

const lightPush = (r: Parameters<Idea["make"]>[0], level: number): Made | null => {
  if (level === 1) {
    if (r.chance(0.4)) {
      const [story, W] = r.pick([["A camera flash sends out", 6], ["A camera flash sends out", 15], ["A laser pulse for cutting steel carries", 30], ["A laser pulse for cutting steel carries", 90], ["The pulse of a very large laser carries", 1500], ["The pulse of a very large laser carries", 24000], ["The pulse of a very large laser carries", 300000], ["In a minute a lamp sends out", 450], ["In a minute a lamp sends out", 900], ["In an hour a sunny window lets in", 3600000], ["In an hour a sunny window lets in", 2400000]] as const), back = r.chance(0.5), p = ((back ? 2 : 1) * W) / C;
      const [value, unit] = p >= 1e-4 ? [p * 1e3, "thousandths"] : p >= 1e-7 ? [p * 1e6, "millionths"] : [p * 1e9, "billionths"], k = value / p;
      return {
        question: `${story} ${num(W)} joules of light. All of it falls on ${back ? "a mirror, which sends it straight back" : "something black, which absorbs it"}. How much momentum does the ${back ? "mirror" : "black thing"} get, in ${unit} of a kg·m/s? Take c = 3 × 10⁸ m/s.`,
        right: { value, why: `Light of ${num(W)} J carries ${num(W)} / (3 × 10⁸) = ${num(W / C)} kg·m/s.${back ? ` It arrives with that much and leaves with just as much the other way, so the mirror gets twice as much.` : " Something black absorbs all of it, once."}` },
        wrong: [
          back ? { value: value / 2, why: "That's what the light brings. But it also leaves again, the other way, and that pushes the mirror a second time.", mistake: "way-back", work: [`${num(W)} / (3 × 10⁸) = ${num(W / C)}`] } : { value: 2 * value, why: "You counted a trip back. But something black keeps the light, so only the arrival counts.", mistake: "way-back", work: [`2 × ${num(W)} / (3 × 10⁸) = ${num((2 * W) / C)}`] },
          { value: value * 1000, why: "The powers of ten slipped. Write the result as a power of ten first, and then change it to the unit in the question.", mistake: "lost-units", work: [`${num(p)} kg·m/s, read as ${num(value * 1000)} ${unit}`] },
          { value: ((back ? 2 : 1) * W * k) / (C * C), why: "You divided by c². That gives you the mass that goes with this energy, not the momentum.", mistake: "energy-is-momentum", work: [`${num(W)} / (3 × 10⁸)² = ${num(W / (C * C))}`] },
        ],
        typed: { unit, hint: `Momentum of light = energy / c. ${back ? "Does the light stay, or does it leave again?" : "Then watch the power of ten."}` },
        solution: [`The light brings a momentum of W/c = ${num(W)} / (3 × 10⁸) = ${num(W / C)} kg·m/s.`, back ? "The mirror stops the light and then sends it back with just as much momentum the other way, so it gets twice as much." : "Something black absorbs the light and all of its momentum. Nothing goes back.", `That's ${num(p)} kg·m/s, or ${num(value)} ${unit}.`],
        sense: `A 2 milligram mosquito flying at half a meter per second has a momentum of one millionth of a kg·m/s. This is ${p > 3e-6 ? "more than that" : p < 3e-7 ? "far less than that" : "about that much"}.`,
        proof: () => { let sum = 0; const photon = W / 1e4 / C; for (let i = 0; i < 1e4; i++) sum += back ? photon - -photon : photon; return sum * k; },
      };
    }
    const [lamp, watts] = r.pick([["A laser pointer", [0.001, 0.003, 0.005]], ["A laser for light shows", [2, 5, 10, 20]], ["A searchlight", [500, 800, 1500, 3000]], ["A laser for cutting steel", [2000, 4000, 6000, 12000]], ["The high beam of a car", [15, 20, 30]]] as const), P = r.pick(watts), back = r.chance(0.5), F = ((back ? 2 : 1) * P) / C, [value, unit] = tiny(F), k = value / F;
    return {
      question: `${lamp} sends out ${num(P)} watts of light, straight ${back ? "at a mirror that reflects it all straight back" : "at a black plate that absorbs it all"}. How hard does it push on the ${back ? "mirror" : "plate"}, in ${unit}? Take c = 3 × 10⁸ m/s.`,
      right: { value, why: `Each second, ${num(P)} J of light brings ${num(P)} / (3 × 10⁸) = ${num(P / C)} kg·m/s of momentum${back ? ". The mirror sends just as much back the other way, which doubles the push" : ", and the plate keeps it"}. That's ${num(F)} N.` },
      wrong: [
        back ? { value: value / 2, why: "That's the push of the arriving light. Sending it back pushes the mirror again, just as hard.", mistake: "way-back", work: [`${num(P)} / (3 × 10⁸) = ${num(P / C)} N`] } : { value: 2 * value, why: "Only a mirror gets twice the push. The black plate sends nothing back.", mistake: "way-back", work: [`2 × ${num(P)} / (3 × 10⁸) = ${num((2 * P) / C)} N`] },
        { value: value * 1000, why: "The digits are right, but the power of ten slipped.", mistake: "lost-units", work: [`${num(F)} N, read as ${num(value * 1000)} ${unit}`] },
        { value: (P * k * (back ? 2 : 1)) / (C * C), why: "You divided by c². To get newtons from watts, divide by c just once.", mistake: "energy-is-momentum", work: [`${num(P)} / (3 × 10⁸)² = ${num(P / (C * C))}`] },
      ],
      typed: { unit, hint: `Force is momentum per second, and each second light brings its power divided by c.${back ? " What does the mirror do after that?" : ""}` },
      solution: [`In one second, ${num(P)} J of light arrives. It brings a momentum of ${num(P)} / (3 × 10⁸) = ${num(P / C)} kg·m/s.`, back ? "The mirror turns this momentum around, from forward to backward. That's a change of twice its size." : "The plate absorbs it all, and nothing goes back.", `Momentum per second is force: ${num(F)} N, which is ${num(value)} ${unit}.`],
      sense: `A 1 milligram grain of sand weighs about 10 millionths of a newton. ${F > 2e-5 ? "This push is more than that" : F < 5e-6 ? "This push is less" : "This push is about the same"}.`,
      proof: () => { let sum = 0; for (let i = 0; i < 1000; i++) { const one = P / 1000 / C; sum += back ? 2 * one : one; } return sum * k; },
    };
  }
  if (level === 2) {
    if (r.chance(0.65)) {
      const [thing, area, back] = r.pick([["a black solar panel of a satellite", [8, 12, 16, 20, 30, 45, 60], false], ["the black solar panels of a space station", [500, 1200, 1500, 2500], false], ["a mirror in orbit", [2, 5, 10, 25, 50], true], ["a shiny solar sail", [32, 100, 200, 400, 600, 1200], true], ["a black sheet floating in space", [1, 3, 9, 25, 80], false], ["a huge mirror in orbit", [10000, 40000, 90000, 250000], true]] as const), A = r.pick(area), S = 1360, F = ((back ? 2 : 1) * S * A) / C, [value, unit] = tiny(F), k = value / F;
      return {
        question: `Near the Earth, sunlight brings 1,360 joules every second to each square meter. It falls straight on ${thing} with an area of ${many(A, "square meter")}. How hard does it push, in ${unit}? Take c = 3 × 10⁸ m/s.`,
        right: { value, why: `The power is 1,360 × ${num(A)} = ${num(S * A)} W. Divided by c, that's ${num((S * A) / C)} N${back ? ", and the shiny surface doubles it" : ""}: ${num(value)} ${unit}.` },
        wrong: [
          back ? { value: value / 2, why: "The surface is shiny. It sends the light back, and that pushes just as hard again as the arrival did.", mistake: "way-back", work: [`1,360 × ${num(A)} / (3 × 10⁸) = ${num((S * A) / C)} N`] } : { value: 2 * value, why: "Something black absorbs the light and sends none back. Only a mirror gets the push twice.", mistake: "way-back", work: [`2 × 1,360 × ${num(A)} / (3 × 10⁸) = ${num((2 * S * A) / C)} N`] },
          ...((A as number) > 1 ? [{ value: value / A, why: "That's the push on one square meter.", mistake: "stopped-early", work: [`${back ? "2 × " : ""}1,360 / (3 × 10⁸) = ${num(F / A)} N`] }] : []),
          { value: value * 1000, why: "The digits are right, but you're off by a factor of a thousand.", mistake: "lost-units", work: [`${num(F)} N, read as ${num(value * 1000)} ${unit}`] },
        ],
        typed: { unit, hint: "First find the power on the whole area, then divide it by c to get the force. Is it black or shiny?" },
        solution: [`Power on the whole area: 1,360 × ${num(A)} = ${num(S * A)} W.`, `It brings ${num(S * A)} / (3 × 10⁸) = ${num((S * A) / C)} kg·m/s of momentum each second, and momentum per second is a force in newtons.`, back ? `The light is sent back, so the push counts twice: ${num(F)} N.` : "The surface is black, so the push counts once.", `In the unit of the question, that's ${num(value)} ${unit}.`],
        sense: `That's what ${F > 9.8 ? `${num(F / 9.8, 2)} kg` : F > 0.0098 ? `${num((F / 9.8) * 1000, 2)} grams` : `${num((F / 9.8) * 1e6, 2)} milligrams`} would weigh on the Earth. It's not much, but in space there's no friction to stop it.`,
        // Another way: the energy that sits in the beam. A column of light as long as light goes in a second holds one second of energy; pressure is energy per cubic meter.
        proof: () => { let sum = 0; for (let i = 0; i < 100; i++) sum += (S / C) * (A / 100); return sum * (back ? 2 : 1) * k; },
      };
    }
    const g = 9.8, [thing, mg] = r.pick([["a tiny dark ball", [0.00001, 0.00002, 0.00003, 0.00005]], ["a grain of dust", [0.0001, 0.0002, 0.0005, 0.001, 0.002]], ["a small scrap of foil", [0.5, 1, 1.5, 2, 3]], ["a flake of ash", [0.1, 0.15, 0.2, 0.3]]] as const), m = r.pick(mg), shiny = thing.includes("foil"), kg = m * 1e-6, P = (kg * g * C) / (shiny ? 2 : 1), kilo = P >= 1000, [value, unit] = kilo ? [P / 1000, "kilowatts"] : [P, "watts"], k = value / P;
    return {
      question: `A laser shines straight up and holds ${thing} in the air. It has a mass of ${num(m)} mg and ${shiny ? "reflects all the light straight back" : "absorbs all the light"}. How much power does the light need, in ${unit}? Ignore the warm air. One milligram (mg) is a millionth of a kilogram, and c = 3 × 10⁸ m/s.`,
      right: { value, why: `The weight is ${num(kg)} × 9.8 = ${num(kg * g)} N. ${shiny ? "Reflected light pushes with 2 P/c, so P is half of" : "Absorbed light pushes with P/c, so P is"} ${num(kg * g)} × 3 × 10⁸${shiny ? "" : ` = ${num(P)} W`}.${shiny ? ` That's ${num(P)} W.` : ""}` },
      wrong: [
        { value: shiny ? 2 * value : value / 2, why: shiny ? "The foil sends the light back, so each watt pushes twice, and half the power is enough." : "You counted a trip back. But this thing absorbs the light, so each watt pushes only once.", mistake: "way-back", work: [`P = ${shiny ? "" : "½ × "}${num(kg * g)} × 3 × 10⁸ = ${num(shiny ? 2 * P : P / 2)} W`] },
        { value: value / g, why: "You used the kilograms as the force. The weight is the mass times 9.8.", mistake: "lost-units", work: [`${num(kg)} × 3 × 10⁸${shiny ? " / 2" : ""} = ${num(P / g)} W`] },
        { value: value * 1000, why: "Watch the powers of ten. A milligram is a thousandth of a gram, and that makes it a millionth of a kilogram.", mistake: "lost-units", work: [`${num(m)} mg taken as ${num(m / 1000)} kg`] },
      ],
      typed: { unit, hint: `The push of the light has to equal the weight. The push is ${shiny ? "2 P/c" : "P/c"}.` },
      solution: [`The light has to hold up the weight. ${num(m)} mg is ${num(kg)} kg, and ${num(kg)} × 9.8 = ${num(kg * g)} N.`, shiny ? "When light with power P is reflected, it pushes with 2 P/c." : "When light with power P is absorbed, it pushes with P/c.", `So P = ${num(kg * g)} × 3 × 10⁸${shiny ? " / 2" : ""} = ${num(P)} W${kilo ? `, or ${num(value)} kilowatts` : ""}.`],
      sense: P < 10 ? "Weak lasers really can hold tiny glass balls in the air. People have been doing it since about 1970." : "It takes a huge amount of light to hold up a tiny weight. That's why a lamp never blows the papers off your desk.",
      proof: () => solve((p) => { let push = 0; for (let i = 0; i < 100; i++) push += ((p / 100) * (shiny ? 2 : 1)) / C; return push - kg * g; }, 0, 1e7) * k,
    };
  }
  if (r.chance(0.6)) {
    const [A, m] = r.pick([[32, 5], [80, 9], [200, 50], [200, 300], [1200, 40], [1600, 80], [2500, 150], [400, 16]] as const), far = r.pick([0.5, 0.7, 1, 1.5, 2, 3, 5]), S = 1360 / far ** 2, F = (2 * S * A) / C, a = F / m, gain = r.chance(0.5), day = 86400, value = gain ? a * day : a * 1000;
    /** What a wrong force would lead to. */
    const then = (force: number) => (gain ? `${num(force, 4)} / ${m} × 86,400 = ${num((force / m) * day)} m/s` : `${num(force, 4)} / ${m} = ${num(force / m, 4)} m/s², or ${num((force / m) * 1000)} mm/s²`);
    return {
      question: `A spacecraft of ${m} kg sails on sunlight with a shiny sail of ${num(A)} square meters, turned straight toward the Sun. It's ${far === 1 ? "as far from the Sun as the Earth is" : `${far} times as far from the Sun as the Earth is`}. At the Earth's distance, sunlight brings 1,360 W to each square meter. ${gain ? "How much speed does the light give it in one day (86,400 seconds), in m/s?" : "What acceleration does the light give it, in mm/s²?"} Take c = 3 × 10⁸ m/s.`,
      right: { value, why: `${far === 1 ? "The light brings 1,360" : `At this distance the light brings 1,360 / ${far}² = ${num(S, 4)}`} W to each square meter. The push is 2 × ${num(S, 4)} × ${num(A)} / (3 × 10⁸) = ${num(F, 4)} N, and ${num(F, 4)} / ${m} = ${num(a, 4)} m/s²${gain ? `. In 86,400 seconds that adds up to ${num(value)} m/s` : ""}.` },
      wrong: [
        { value: value / 2, why: "The sail is shiny. Sending the light back pushes as hard as catching it, so the push is twice as large.", mistake: "way-back", work: [`${num(S, 4)} × ${num(A)} / (3 × 10⁸) = ${num(F / 2, 4)} N`, then(F / 2)] },
        ...(far === 1 ? [] : [{ value: value * far, why: "You let the sunlight get weaker in step with the distance. But it spreads out over an area, so it goes with the square.", mistake: "power-left-out", work: [`1,360 / ${far} = ${num(1360 / far, 4)} W`, `2 × ${num(1360 / far, 4)} × ${num(A)} / (3 × 10⁸) = ${num(F * far, 4)} N`, then(F * far)] }, { value: value * far * far, why: `You used the sunlight at the Earth's distance. ${far > 1 ? "Farther out there's less" : "Closer in there's more"} of it.`, mistake: "stopped-early", work: [`2 × 1,360 × ${num(A)} / (3 × 10⁸) = ${num((2 * 1360 * A) / C, 4)} N`, then(F * far * far)] }]),
        { value: value * m, why: `That's the push${gain ? " times the seconds in a day" : " in thousandths of a newton"}. It still has to get ${m} kg moving, so divide by the mass.`, mistake: "stopped-early", work: [gain ? `${num(F, 4)} × 86,400 = ${num(F * day)}` : `${num(F, 4)} N, or ${num(F * 1000)} thousandths of a newton`] },
      ],
      typed: { unit: gain ? "m/s" : "mm/s²", hint: "How much sunlight is there at this distance? Then find the push, 2 P/c, and use a = F/m." },
      solution: [far === 1 ? "At the Earth's distance each square meter gets 1,360 W." : `The light spreads over a sphere, so it goes with 1 over the square of the distance: 1,360 / ${far}² = ${num(S, 4)} W on each square meter.`, `On the whole sail, that's ${num(S, 4)} × ${num(A)} = ${num(S * A, 4)} W.`, `The sail is shiny, so the push counts twice: F = 2 × ${num(S * A, 4)} / (3 × 10⁸) = ${num(F, 4)} N.`, `a = F/m = ${num(F, 4)} / ${m} = ${num(a, 4)} m/s²${gain ? "." : `, or ${num(value)} mm/s².`}`, ...(gain ? [`In a day it gains ${num(a, 4)} × 86,400 = ${num(value)} m/s.`] : [])],
      sense: gain ? "It doesn't sound like much, but it goes on day after day and uses no fuel." : "A falling stone gets 9,800 mm/s². But this push never stops, and it uses no fuel.",
      // Another way: energy per day and momentum per day, with no force anywhere.
      proof: () => { const joules = (1360 * A * day) / (far * far), speed = (2 * joules) / C / m; return gain ? speed : (speed / day) * 1000; },
    };
  }
  const tilt = r.pick([20, 30, 40, 45, 50, 60, 70]), A = r.pick([32, 100, 200, 600, 1200]), S = 1360, c0 = cos(tilt), F = (2 * S * A * c0 * c0) / C, [value, unit] = tiny(F), k = value / F;
  return {
    question: `To steer a solar sail, you tilt it. Now the sunlight comes in at an angle of ${tilt}° from the line that points straight out of the mirror. Facing the Sun, each square meter would get 1,360 W. The sail has ${num(A)} square meters, cos ${tilt}° = ${num(c0, 4)}, and the light bounces off as it would from any mirror. How large is the push, in ${unit}? Take c = 3 × 10⁸ m/s.`,
    right: { value, why: `The tilted sail catches less light, by a factor of cos ${tilt}°. And only the part of the momentum that points into the mirror is turned around, which gives you cos ${tilt}° again. So F = 2 × 1,360 × ${num(A)} × ${num(c0, 4)}² / (3 × 10⁸) = ${num(F)} N.` },
    wrong: [
      { value: value / c0, why: "You used the cosine once, but it comes in twice. The sail catches less light, and each bit of that light pushes less hard into the mirror.", mistake: "power-left-out", work: [`2 × ${num(S * A)} × ${num(c0, 4)} / (3 × 10⁸) = ${num(F / c0)} N`] },
      { value: value / (c0 * c0), why: "That's the push when the mirror faces the Sun directly.", mistake: "angle-turned", work: [`2 × ${num(S * A)} / (3 × 10⁸) = ${num(F / c0 / c0)} N`] },
      { value: value / 2, why: "The light bounces off. It has to be stopped and then sent away, so the push counts twice.", mistake: "way-back", work: [`${num(S * A)} × ${num(c0, 4)}² / (3 × 10⁸) = ${num(F / 2)} N`] },
    ],
    typed: { unit, hint: "Ask two things: how much light does the tilted sail catch, and what part of its momentum gets turned around?" },
    solution: [`From the Sun, the tilted sail looks smaller by cos ${tilt}°, so it catches 1,360 × ${num(A)} × ${num(c0, 4)} = ${num(S * A * c0, 4)} W.`, `That light brings ${num(S * A * c0, 4)} / (3 × 10⁸) = ${num((S * A * c0) / C, 4)} kg·m/s of momentum each second, along the sunbeam.`, `Only the part that points straight into the mirror is turned around, and that's cos ${tilt}° of it. The part along the mirror stays as it was.`, `So the push is 2 × ${num((S * A * c0) / C, 4)} × ${num(c0, 4)} = ${num(F)} N, or ${num(value)} ${unit}. It points straight out of the back of the mirror.`],
    sense: "The push is weaker than with the sail facing the Sun, but now it points partly to the side. That's how you steer with sunlight.",
    // Another way: write the momentum of the light before and after as two arrows, and take the length of the difference.
    proof: () => { const t = (tilt * Math.PI) / 180, p = (S * A * Math.cos(t)) / C, before = [p * Math.cos(t), p * Math.sin(t)], after = [-before[0], before[1]]; return Math.hypot(before[0] - after[0], before[1] - after[1]) * k; },
  };
};

/** Energy left to a photon that hits an electron at rest, both in rest energies of the electron: found by trying until energy and momentum both come out right. */
const afterHit = (p: number, turn: number) => solve((q) => { const c0 = cos(turn), electron = Math.sqrt(1 + p * p + q * q - 2 * p * q * c0); return p + 1 - q - electron; }, 1e-9 * p, p);

const photonKick = (r: Parameters<Idea["make"]>[0], level: number): Made | null => {
  if (level === 1) {
    if (r.chance(0.75)) {
      const wave = r.pick([1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), turn = r.pick([60, 90, 120, 180, 45, 135, 150]), c0 = cos(turn), grow = STEP * (1 - c0), hits = wave < 6 ? "A gamma ray" : r.pick(["An X-ray", "A photon"]), from = r.pick(["an electron in a block of carbon", "an electron in a plastic plate", "an electron in a drop of water"]);
      return {
        question: `${hits} with a wavelength of ${wave} pm (a picometer is a thousandth of a nanometer) hits ${from} and ${turn === 180 ? "bounces straight back, so it turns through 180°" : `is turned aside through ${turn}°`}. What is its wavelength afterward, in pm? The number h/(m c) is ${STEP} pm, and cos ${turn}° = ${num(c0)}.`,
        right: { value: wave + grow, why: `The wave grows by ${STEP} × (1 − ${inside(c0)}) = ${num(grow)} pm, no matter how long it was. So ${wave} + ${num(grow)} = ${num(wave + grow)} pm.` },
        wrong: [
          { value: grow, why: "That's how much the wave grows. You still have to add the length it had before the hit.", mistake: "stopped-early", work: [`${STEP} × (1 − ${inside(c0)}) = ${num(grow)}`] },
          { value: wave, why: "You left it as it was. But the electron gets kicked and takes some of the energy, and less energy means a longer wave.", mistake: "light-cannot-push", work: ["Same photon, same wavelength"] },
          { value: wave - grow, why: "The photon loses energy to the electron, and less energy means a longer wave, not a shorter one.", mistake: "wave-or-frequency", work: [`${wave} − ${num(grow)} = ${num(wave - grow)}`] },
          { value: wave + STEP * (c0 === 0 ? 2 : 1 + c0), why: "The part with the angle is 1 − cos θ. A photon that goes straight on hasn't hit anything, so its growth has to be zero.", mistake: "angle-turned", work: [`${STEP} × ${c0 === 0 ? "2" : `(1 + ${inside(c0)})`} = ${num(STEP * (c0 === 0 ? 2 : 1 + c0), 4)}`, `${wave} + ${num(STEP * (c0 === 0 ? 2 : 1 + c0), 4)} = ${num(wave + STEP * (c0 === 0 ? 2 : 1 + c0))} pm`] },
        ].filter((w) => w.value > 0),
        typed: { unit: "pm", hint: "The wave grows by h/(m c) × (1 − cos θ), no matter how long it was before." },
        solution: [`The photon turns through ${turn}°, so 1 − cos θ = 1 − ${inside(c0)} = ${num(1 - c0)}.`, `The wave grows by ${STEP} × ${num(1 - c0)} = ${num(grow)} pm.`, `So afterward it's ${wave} + ${num(grow)} = ${num(wave + grow)} pm long.`],
        sense: "A longer wave means less energy. The electron flies off with the difference.",
        // Another way: energy and momentum, tried out. In rest energies a photon has 2.43 / wavelength.
        proof: () => STEP / afterHit(STEP / wave, turn),
      };
    }
    const [a, first] = r.pick([["green light", 500], ["red light", 650], ["violet light", 400], ["infrared light", 1000], ["microwaves", 3e7], ["radio waves", 1e9]] as const), [b, second] = r.pick([["X-rays", 0.1], ["hard X-rays", 0.05], ["soft X-rays", 2], ["gamma rays", 0.002], ["ultraviolet light", 100]] as const), k = first / second, soft = r.chance(0.5), factor = (way: string, by: number) => { const text = `${way} by a factor of ${num(by)}`; return { text, value: text }; };
    return {
      question: `A photon of ${a} has a wavelength of ${num(first)} nm, and a photon of ${b} one of ${second} nm. How does the ${soft ? "momentum" : "energy"} of the second photon compare with that of the first?`,
      right: { ...factor("Larger", k), why: `${soft ? "Momentum is h divided by the wavelength" : "Energy goes with the frequency, so with 1 over the wavelength"}. If the wave is ${num(k)} times shorter, you get ${num(k)} times as much.` },
      wrong: [
        { ...factor("Smaller", k), why: "You let it go with the wavelength. But short waves have a high frequency, and that means more energy and more momentum.", mistake: "wave-or-frequency", work: [`${second} / ${by(first)}`] },
        { ...factor("Larger", k * k), why: "A photon's energy and momentum don't go with a square. Both go with 1 over the wavelength.", mistake: "power-left-out", work: [`${by(k)}² = ${num(k * k)}`] },
        { text: "It is the same", value: "same", why: "All photons have the same speed, but not the same momentum. For light, momentum doesn't come from mass and speed. It's the energy divided by c.", mistake: "light-cannot-push" },
      ],
      solution: [`A photon has energy ħω and momentum ħk.`, "Both go with 1 over the wavelength, because ω and k do.", `${num(first)} / ${second} = ${num(k)}, so the second photon has ${num(k)} times as much.`],
      sense: k > 1e4 ? "Lots of weak photons don't add up to a strong one. That's why a single X-ray can knock an electron out of an atom, and a whole room full of red light can't." : "Ultraviolet light gives you a sunburn, but red light doesn't, no matter how long you sit in it.",
      proof: () => { const speed = 2.998e8, turns = (nm: number) => speed / (nm * 1e-9); return factor("Larger", turns(second) / turns(first)).value; },
    };
  }
  if (level === 2) {
    const wave = r.pick([1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30]), turn = r.pick([60, 90, 120, 180, 45, 135, 150]), c0 = cos(turn), grow = STEP * (1 - c0), after = wave + grow;
    if (r.chance(0.55)) {
      const lost = (100 * grow) / after;
      if (lost < 4) return null;
      return {
        question: `A photon with a wavelength of ${wave} pm (thousandths of a nanometer) hits an electron and turns through ${turn}°. What percent of its energy does the electron get? The number h/(m c) is ${STEP} pm, and cos ${turn}° = ${num(c0)}.`,
        right: { value: lost, why: `The wave grows from ${wave} to ${num(after, 5)} pm. Energy goes with 1 over the wavelength, so ${wave} / ${num(after, 5)} = ${num(wave / after)} of it is left, and ${num(lost)}% is gone.` },
        wrong: [
          { value: (100 * grow) / wave, why: "That's the percent by which the wave has grown. Energy goes with 1 over the wavelength, so its percent comes out different.", mistake: "wave-or-frequency", work: [`${num(grow, 4)} / ${wave} = ${num(grow / wave)}`] },
          { value: (100 * wave) / after, why: "That's what the photon keeps. The electron gets the rest.", mistake: "stopped-early", work: [`${wave} / ${num(after, 5)} = ${num(wave / after)}`] },
          { value: (100 * STEP) / (wave + STEP), why: `You left out the angle. The growth is ${STEP} × (1 − cos θ).`, mistake: "angle-turned", work: [`${STEP} / (${wave} + ${STEP}) = ${num(STEP / (wave + STEP))}`] },
        ],
        typed: { unit: "%", hint: "Find the new wavelength first. The energy goes with 1 over the wavelength." },
        solution: [`The wave grows by ${STEP} × (1 − ${inside(c0)}) = ${num(grow)} pm, so the new wave is ${num(after, 5)} pm long.`, `Energy goes with 1 over the wavelength, so ${wave} / ${num(after, 5)} = ${num(wave / after, 4)} of the old energy is left.`, `The electron gets 1 − ${num(wave / after, 4)} = ${num(1 - round(wave / after, 4))}, or ${num(lost)}%.`],
        sense: "The shorter the wave, the larger the fraction it loses. For visible light it's next to nothing.",
        proof: () => 100 * (1 - afterHit(STEP / wave, turn) / (STEP / wave)),
      };
    }
    // What is written down is rounded to a hundredth of a picometer, and the sums go on from there.
    const end = Math.round(after * 100) / 100, grew = round(end - wave, 6), part = grew / STEP;
    return {
      question: `${wave < 6 ? "Gamma rays" : "X-rays"} of ${wave} pm hit ${r.pick(["a block of carbon", "a plastic plate", "a tank of water"])}. In one direction, you find some of them with ${num(end)} pm. Through what angle were they turned? The number h/(m c) is ${STEP} pm, and a pm is a thousandth of a nanometer.`,
      right: { value: turn, why: `The wave grew by ${num(end)} − ${wave} = ${num(grew)} pm, so 1 − cos θ = ${num(grew)} / ${STEP} = ${num(part, 4)}, and cos θ = ${num(turn === 90 ? 0 : 1 - part)}. That's ${turn}°.` },
      wrong: [
        ...(1 - c0 <= 1 && turn !== 90 ? [{ value: angle(1 - c0), why: `You used ${num(part)} as the cosine. But it's 1 − cos θ.`, mistake: "angle-turned", work: [`cos θ = ${num(part)}`, `θ = ${num(angle(1 - c0))}°`] }] : []),
        ...(turn === 180 ? [] : turn !== 90 ? [{ value: 180 - turn, why: "You measured from straight back. The angle is measured from the direction the photon was going.", mistake: "angle-turned", work: [`180° − ${turn}° = ${180 - turn}°`] }] : [{ value: 180, why: "Straight back, the growth is twice h/(m c). Here it's that amount just once.", mistake: "angle-turned", work: ["Largest growth, so straight back"] }]),
        { value: (180 * (1 - c0)) / 2, why: "You let the angle grow in step with the change in wavelength. But the change goes with 1 − cos θ, which doesn't grow evenly with the angle.", mistake: "power-left-out", work: [`${num(grew)} / ${num(2 * STEP)} = ${num(part / 2)}`, `${num(part / 2)} × 180° = ${num((180 * (1 - c0)) / 2)}°`] },
        { value: angle((wave / after)), why: "You used the ratio of the wavelengths as the cosine. The angle comes in through 1 − cos θ, and that goes with the growth in picometers.", mistake: "fixed-not-share", work: [`${wave} / ${num(end)} = ${num(wave / end)}`, `θ = ${num(angle(wave / after))}°`] },
      ].filter((w) => w.value > 1),
      typed: { unit: "°", hint: "How much did the wave grow? Divide that by 2.43 pm, and you get 1 − cos θ." },
      solution: [`The wave grew by ${num(end)} − ${wave} = ${num(grew)} pm.`, `The growth is ${STEP} × (1 − cos θ), so 1 − cos θ = ${num(grew)} / ${STEP} = ${num(part, 4)}.`, `cos θ = 1 − ${num(part, 4)} = ${num(turn === 90 ? 0 : 1 - part)}, and the angle is ${turn}°.`],
      sense: `${turn > 90 ? "The wave grew by more than 2.43 pm, so the photon was thrown backward, past 90°." : turn === 90 ? "If the wave grows by exactly 2.43 pm, it's always a right angle." : "The wave grew by less than 2.43 pm, so the photon is still going forward, at less than 90°."}`,
      // Another way: turn the angle until energy and momentum both come out right.
      proof: () => solve((t) => afterHit(STEP / wave, t) - (STEP / after) * (1 + 1e-9), 0, 180),
    };
  }
  const kind = r.int(0, 2), p = r.pick([0.2, 0.25, 0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 8, 10, 20]), turn = r.pick([60, 90, 120, 180]), c0 = cos(turn), below = 1 + p * (1 - c0), after = p / below, rest = 0.511;
  if (kind === 0) {
    const mev = p * rest, value = after * rest;
    return {
      question: `A gamma ray has an energy of ${num(mev)} million electronvolts, ${p === 1 ? "exactly" : `${num(p)} times`} the rest energy of an electron. It hits an electron at rest and turns through ${turn}°, and cos ${turn}° = ${num(c0)}. How much energy does it have afterward, in rest energies of the electron? In units where c = 1 and m = 1, 1/p′ − 1/p = 1 − cos θ.`,
      right: { value: after, why: `1/p′ = 1/${num(p)} + ${num(1 - c0)} = ${num(1 / p + 1 - c0, 4)}, so p′ = ${num(after, 4)} rest energies. That's ${num(value)} million electronvolts.` },
      wrong: [
        { value: p - after, why: "That's what the electron gets.", mistake: "stopped-early", work: [`${num(p)} − ${num(after, 4)} = ${num(p - after)}`] },
        { value: 1 / p + 1 - c0, why: "That's 1/p′. You still have to flip it over.", mistake: "upside-down", work: [`1/${num(p)} + ${num(1 - c0)} = ${num(1 / p + 1 - c0, 4)}`] },
        { value: p, why: "The electron flies off with some energy, and that can only come from the photon.", mistake: "light-cannot-push", work: ["Same photon, same energy"] },
        { value: p / (1 + p * (1 + c0)), why: "The part with the angle is 1 − cos θ, not 1 + cos θ. If the photon goes straight on, it has to be zero.", mistake: "angle-turned", work: [`1/p′ = 1/${num(p)} + ${num(1 + c0)} = ${num(1 / p + 1 + c0, 4)}`, `p′ = ${num(p / (1 + p * (1 + c0)))}`] },
      ],
      typed: { unit: "rest energies", hint: "Work with 1/p. It grows by 1 − cos θ." },
      solution: ["In these units, the energy of a photon is p, and 1/p is its wavelength measured in h/(m c).", `Before, 1/p = 1/${num(p)} = ${num(1 / p, 4)}. The hit adds 1 − cos θ = ${num(1 - c0)}.`, `1/p′ = ${num(1 / p + 1 - c0, 4)}, so p′ = ${num(after, 4)}.`],
      sense: `The photon keeps ${num((100 * after) / p)}% of its energy.${turn === 180 && p > 2 ? " Straight back, it can never keep more than half a rest energy, however much it had before." : ""}`,
      proof: () => afterHit(p, turn),
    };
  }
  if (kind === 1) {
    const kick = Math.sqrt(p * p + after * after - 2 * p * after * c0);
    return {
      question: `Use units where c = 1, and count energies and momenta in rest energies of the electron. A photon with momentum ${num(p)} hits an electron at rest and turns through ${turn}°, with cos ${turn}° = ${num(c0)}. Afterward it has a momentum of ${num(after, 4)}. How large is the momentum of the electron?`,
      right: { value: kick, why: `It's the difference of the two photon arrows: P² = ${num(p)}² + ${num(after, 4)}² − 2 × ${num(p)} × ${num(after, 4)} × ${inside(c0)} = ${num(kick * kick, 4)}, so P = ${num(kick)}.` },
      wrong: [
        { value: p - after, why: `That's the energy the electron gained. But momentum has a direction, and the two photon arrows point different ways.`, mistake: "energy-is-momentum", work: [`${num(p)} − ${num(after, 4)} = ${num(p - after)}`] },
        { value: Math.sqrt(p * p + after * after + 2 * p * after * c0), why: "You added the two arrows. But the electron gets the difference, before minus after.", mistake: "angle-turned", work: [`√(${num(p)}² + ${num(after, 4)}² + 2 × ${num(p)} × ${num(after, 4)} × ${inside(c0)}) = ${num(Math.sqrt(p * p + after * after + 2 * p * after * c0))}`] },
        { value: p, why: "That's all the momentum the photon brought. But the photon leaves with some, in another direction, so the electron gets the difference of the two arrows.", mistake: "way-back", work: ["The photon hands over its momentum"] },
        { value: kick * kick, why: "That's P². You still have to take the root.", mistake: "stopped-early", work: [`P² = ${num(kick * kick, 4)}`] },
      ].filter((w) => w.value > 0.01),
      typed: { unit: "", hint: "Draw the photon's arrow before and after the hit. The electron gets the difference of the two." },
      solution: ["Momentum is conserved, as an arrow. So the electron gets the photon's arrow before minus the arrow after.", `The difference of two arrows follows P² = p² + p′² − 2 p p′ cos θ${turn === 90 ? ", and here cos θ = 0" : ""}.`, `P² = ${num(p * p, 4)} + ${num(after * after, 4)} ${sign(-2 * p * after * c0, 4)} = ${num(kick * kick, 4)}.`.replace("+ 0 =", "="), `P = √${num(kick * kick, 4)} = ${num(kick)}.`],
      sense: turn === 180 ? "Straight back is the simplest case. The momentum of the photon turns around, so the electron gets the two momenta added together." : `Check it with the energy. The electron has E = 1 + ${num(p)} − ${num(after, 4)} = ${num(1 + p - after, 4)}. Then E² is ${num((1 + p - after) ** 2, 4)}, and P² + 1 has to be the same.`,
      // Another way: only energy. The electron has 1 + p − p′, and E² = P² + 1.
      proof: () => { const E = 1 + p - after; return Math.sqrt(E * E - 1); },
    };
  }
  const pm = r.pick([0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10]), keV = 1240 / pm, given = keV * (1 - pm / (pm + STEP * (1 - c0)));
  return {
    question: `A photon with a wavelength of ${num(pm, 4)} pm hits an electron at rest and turns through ${turn}°, and cos ${turn}° = ${num(c0)}. How much energy does the electron get, in thousand electronvolts? A photon has 1,240/λ thousand electronvolts if its wavelength λ is in pm (thousandths of a nanometer), and h/(m c) is ${STEP} pm.`,
    right: { value: given, why: `Before the hit it's 1,240 / ${num(pm, 4)} = ${num(keV, 5)}. The wave grows by ${num(STEP * (1 - c0), 4)} pm, so after the hit it's 1,240 / ${num(pm + STEP * (1 - c0), 4)} = ${num(keV - given, 5)}. The electron gets the difference, ${num(given, 4)}.` },
    wrong: [
      { value: keV - given, why: "That's what the photon has left.", mistake: "stopped-early", work: [`1,240 / ${num(pm + STEP * (1 - c0), 4)} = ${num(keV - given, 5)}`] },
      { value: 1240 / (STEP * (1 - c0)), why: "You put the growth of the wave into the energy formula. But energy goes with 1 over the wavelength, so you have to work out both energies first and then subtract.", mistake: "wave-or-frequency", work: [`1,240 / ${num(STEP * (1 - c0), 4)} = ${num(1240 / (STEP * (1 - c0)))}`] },
      { value: keV, why: "A photon that bounces off keeps part of its energy. It would have to vanish to give all of it away.", mistake: "way-back", work: [`1,240 / ${num(pm, 4)} = ${num(keV, 5)}`] },
    ],
    typed: { unit: "thousand eV", hint: "Find the photon's energy before and after the hit. The electron gets the difference." },
    solution: [`Before the hit the photon has 1,240 / ${num(pm, 4)} = ${num(keV, 5)} thousand electronvolts.`, `Its wavelength grows by ${STEP} × ${num(1 - c0)} = ${num(STEP * (1 - c0), 4)} pm, to ${num(pm + STEP * (1 - c0), 4)} pm.`, `After the hit it has 1,240 / ${num(pm + STEP * (1 - c0), 4)} = ${num(keV - given, 5)}.`, `The electron gets ${num(keV, 5)} − ${num(keV - given, 5)} = ${num(given, 4)} thousand electronvolts.`],
    sense: "Energy is conserved, so whatever the photon lost, the electron has. One kind of gamma ray detector works just this way.",
    proof: () => keV * (1 - (afterHit(STEP / pm, turn) * pm) / STEP),
  };
};

const ideas: Idea[] = [
  {
    id: "squeezed-time", name: "Old news, squeezed together",
    spot: "Something fast sends flashes, talks or moves, and the question is how long it lasts for you, when you see it, or how fast it looks.",
    teach: [
      "A friend is driving across the country to visit you, 500 km a day, and mails you a postcard every evening. The mail truck goes 1,000 km a day. Each card starts 500 km closer to you than the one before, so it gets there half a day faster. The cards were written a day apart, but they reach you half a day apart. Nobody hurried, and still the news comes in twice as fast.",
      "Light is the mail truck. If something comes at you with speed v, then after a time T it's closer by v T, and its last light saves the time v T/c. So what took a time T out there reaches you in T (1 − v/c). If your friend drives away instead, every card has farther to go, and you get T (1 + v/c).",
      "Everything that happens on board reaches you like a movie played too fast. At 0.9 of light speed, it runs 10 times too fast. If something in it jumps to the side, it covers the same distance in a tenth of the time, so it looks 10 times as fast. And its acceleration looks 10 × 10 = 100 times larger, because the time comes in twice.",
    ],
    see: {
      demo: { plot: "cusps" },
      guess: "Set the speed to 0.8 and read off how much the time is squeezed and how much stronger the field is. Now guess both numbers for 0.9. Will they be a little larger, or about twice as large?",
      saw: "At 0.8 the time is squeezed 5 times, and the field is 25 times stronger. At 0.9 it's 10 times and 100 times. What matters is how far you are from light speed. Cut that in half, and you get twice the squeezing.",
    },
    plan: [
      "Pick the events, like the first flash and the last one, or the start and the end of a motion.",
      "For each one, write down when it happens and how far away it is at that moment.",
      "Time seen = time sent + distance / c. If you use minutes and light-minutes, you just add the two.",
      "Subtract one time seen from the other. That's how long it lasts for you.",
      "Check the direction: coming toward you squeezes the time, moving away stretches it.",
    ],
    say: {
      ask: "Through a telescope, a cloud of gas seems to move at three times the speed of light. Is relativity wrong?",
      points: ["The cloud is flying almost straight at us, close to light speed", "Its later light has much less far to go than its earlier light", "So we see years of its trip in a short time", "The cloud itself is slower than light"],
      model: "No. The cloud is flying almost straight at us, nearly as fast as its own light. The light from the end of its trip had much less far to go than the light from the start, so the two arrive close together. We might see ten years of travel in just one or two years. It looks too fast because the news is squeezed, but the cloud itself is always slower than light.",
    },
    step: "What reaches you is old news",
    before: { lesson: "electromagnetic-radiation", what: "why news of a charge travels at the speed of light, and how the field follows the acceleration of the charge" },
    make: squeezedTime,
  },
  {
    id: "electron-flash", name: "How fast electrons make X-rays",
    spot: "There's a γ in the thousands, a ring, or a row of magnets, and the question is about a wavelength, a frequency, or how far the electron falls behind its light.",
    teach: [
      "Imagine an electron racing a flash of light over one kilometer. With γ = 1,000 it loses by half a millimeter, and that tiny gap is the key to everything here. Whatever light the electron sent forward during that whole kilometer is now packed into the half millimeter in front of it.",
      "Where does the half millimeter come from? Relativity says 1/γ² = 1 − v²/c², which is (1 − v/c)(1 + v/c). The second bracket is practically 2, so 1 − v/c = 1/(2γ²), or one part in two million here. If you double γ, the electron falls behind only a quarter as far.",
      "Now shake the electron evenly, with magnets that repeat after every distance L. Each time, the light gets ahead by L/(2γ²), and that's how far behind the last crest the next one starts. So centimeters of magnet turn into nanometers of light.",
      "In a ring, you get only one flash per turn. The light goes out in a narrow cone, about 1/γ wide, so it points at you for only 1/γ of a turn. Then it gets squeezed by about γ² more. So the flash lasts about 1/γ³ of a turn, and the light reaches frequencies up to about γ³ times the turns per second.",
    ],
    see: {
      demo: { plot: "cusps" },
      guess: "Look at the peak in the middle, where the charge is coming straight at you. At a speed of 0.3, the upper half of the curve takes 0.4 of a turn and the dip next to it takes 0.6. What will the peak and the dips look like at 0.95?",
      saw: "The peak has shrunk to a sharp point, and the dips take up four fifths of the turn. The charge still spends half its time in the upper half of its circle, but you see that half go by in a fifth of the turn, and the tip in just an instant. That instant is the flash.",
    },
    plan: [
      "Ask how far the light gets ahead of the electron: 1 − v/c = 1/(2γ²) of the distance.",
      "For a row of magnets, each repeat L gives one wave, and it's L/(2γ²) long.",
      "For a ring or a single bend, the highest frequency is about γ³ times the turns per second.",
      "If γ or the magnets change, ask what happens to the circle: p = q B r.",
      "Put in the powers last, and check that a larger γ gives you shorter waves.",
    ],
    say: {
      ask: "Magnets that repeat every two centimeters give X-rays of a few nanometers. How can the wave be ten million times shorter than the magnets?",
      points: ["The electron is shaken once each time the magnets repeat", "Its light goes ahead, but only slightly faster than the electron", "So the light gets ahead by only L/(2γ²) each time", "That lead is the distance between two crests"],
      model: "The electron gets shaken once every two centimeters, and each time it sends out a crest. But then it runs right behind its own light. Over those two centimeters, the light gets ahead by only 1/(2γ²) of the distance, which is one part in eight million when γ is 2,000. So the next crest starts just a few nanometers behind the last one, and that small lead is the wavelength.",
    },
    step: "Electrons in a ring",
    before: { lesson: "relativistic-energy", what: "what γ is, and how energy and momentum grow near the speed of light" },
    make: electronFlash,
  },
  {
    id: "telling-light", name: "What light tells you about its source", concept: true,
    spot: "You're told what the light is like, its colors, lines, polarization or shift, and the question is what makes it or how the source is moving.",
    teach: [
      "Think like a detective with four clues, and check them one at a time. First, are there sharp colors or a smooth spread? Sharp ones are the fingerprints of atoms. A smooth spread comes from something hot and dense, or from free charges that are being jerked around.",
      "Second, does it change when you turn a polarizing filter? Atoms in a gas shake in every direction, but electrons bent by one magnetic field shake along one line. Third, are the fingerprints in their usual places? If they're all shifted by the same factor, the source is moving toward you or away from you.",
      "Fourth, how bright is it, and what color is it overall? Save that for last, because it can fool you. Strength, size, distance and temperature are all mixed up in it. A clue is most useful when only one thing could have caused it.",
    ],
    see: {
      demo: { plot: "starlight" },
      guess: "The upper curve is a star with dark lines, and the lower one is a lamp in the lab. Which lamps match the star: 1 hydrogen, 2 helium, 3 sodium or 4 calcium? Go through them and compare the places of the lines.",
      saw: "You can find all the lines of hydrogen, sodium and calcium in the star, but none of the helium lines. Now imagine that every dark line were one percent farther to the right. You'd still recognize the pattern, and you'd know that the star is moving away.",
    },
    plan: [
      "Are there sharp colors or a smooth spread?",
      "Is the light polarized or not?",
      "Are the known lines in their usual places, or all shifted by the same factor?",
      "Only then look at the brightness and the color, and ask what else could cause them.",
    ],
    say: {
      ask: "How can anybody know that a red galaxy is moving away, and isn't just made of red stars?",
      points: ["Atoms have sharp lines at known wavelengths", "In the galaxy's light, the whole pattern of lines is shifted", "All the lines are stretched by the same factor", "Red or cool stars would leave the lines in their usual places"],
      model: "We don't go by the color. Atoms like hydrogen have sharp lines at wavelengths we know from the lab. In the light of the galaxy we find the same pattern, but every line has a longer wavelength, all by the same factor. Cool, red stars would look redder with their lines still in place. Stretching everything by the same factor is what motion away from us does.",
    },
    step: "The same light in the sky",
    before: { lesson: "polarization", what: "what polarized light is, and what a filter does to it" },
    make: tellingLight,
  },
  {
    id: "doppler", name: "The shift of a moving lamp",
    spot: "A source moves toward you, away from you or past you, and you need the frequency or wavelength you receive, or the speed that caused the shift.",
    teach: [
      "Take a lamp that sends one crest every second by its own clock, and let it come at you at 0.6 of light speed. You always have to ask the same two questions.",
      "First, what does its clock do? A moving clock runs slow, here by √(1 − 0.36) = 0.8. So by your clock, it sends a crest every 1.25 seconds. Second, how does the distance change? Between two crests the lamp comes 0.6 × 1.25 light-seconds closer, so they arrive only 1.25 × 0.4 = 0.5 seconds apart, and you get 2 crests a second. If it were moving away, they'd arrive 1.25 × 1.6 = 2 seconds apart, and you'd get half a crest a second. Multiply those two answers, 2 and ½, and you get 1.",
      "If the lamp moves at an angle, only the part of its speed that points toward you changes the distance, and that part is v cos θ. The clock doesn't care which way the lamp is going. So at 90°, where the distance isn't changing at all, you still get only 0.8 of the frequency.",
    ],
    see: {
      demo: { plot: "dopplerangle" },
      guess: "Leave the speed at 0.5 and the angle at 90°. The lamp isn't getting closer or farther away. Is there a shift? Then look for the angle where the frequency comes out unchanged.",
      saw: "At 90° you get 0.87 of the frequency that was sent, and that's the slow clock alone. At 75° it's 0.99, so nearly unchanged. There the lamp is still getting a little closer, and that almost exactly makes up for its slow clock.",
    },
    plan: [
      "Is it coming or going? Say first whether the frequency goes up or down.",
      "Straight at you, the factor is √((1 + v/c)/(1 − v/c)), and for moving away you flip it over. At an angle it's √(1 − v²)/(1 − v cos θ), with c = 1.",
      "For a wavelength, flip the factor over.",
      "If you need the speed, square the ratio first. Then v/c is (ratio² − 1)/(ratio² + 1).",
      "Far below light speed, the fraction v/c is all you need.",
    ],
    say: {
      ask: "With sound, it matters whether the siren is moving or you are. Why doesn't it matter with light?",
      points: ["Sound travels in air, so you can tell who's moving through it", "Light doesn't need anything to travel in", "If the lamp moves, its clock runs slow. If you move, yours does", "Once you include the slow clock, both stories give the same formula"],
      model: "Sound travels in air, so you can say who's moving through the air, and the two cases really are different. Light has nothing like that. If I say the lamp is moving, its crests are crowded and its clock runs slow. If I say I'm moving, I run into the crests and my own clock runs slow. When you work out both, you get the same formula. If you didn't, light could tell us who's truly at rest.",
    },
    step: "The lamp is moving",
    before: { lesson: "special-relativity", what: "why a moving clock runs slow, and by how much" },
    make: doppler,
  },
  {
    id: "counting-crests", name: "Everyone counts the same crests",
    spot: "Two people who move differently look at the same wave, or you're given ω and k and need the new ones.",
    teach: [
      "Two people watch a boat go from a pier to a buoy. They may argue about how long it took and how far it was, because their clocks and rulers don't agree. But if 40 crests passed under the boat, it's 40 for both of them. Someone in the boat could have dropped a pebble into a jar for each crest, and nobody can argue with 40 pebbles in a jar.",
      "So how many crests is it? If the boat stayed at the pier, it would be frequency × time. But the boat moves along with the waves, so some crests haven't caught up with it yet, one for each wavelength it has covered. That gives crests = f t − x/λ. If you multiply by 2π, you get ωt − kx.",
      "So ωt − kx is the same for everyone, even though t and x aren't. Then ω and k have to change in just the way that makes up for it, and that means they mix the way t and x do: new ω = (ω − v k)/√(1 − v²), and new k = (k − v ω)/√(1 − v²).",
      "And since t² − x² is the same for everyone, so is ω² − k². For light it's zero. For the wave of an electron it's the square of its mass, in units where c and ħ are 1.",
    ],
    see: {
      demo: { plot: "emwave" },
      guess: "This is a radio wave of 100 MHz, so it's 3 m long. Put your finger on a crest at time 0. Where is that crest after 20 billionths of a second? And how many crests go past someone who sits still during that time?",
      saw: "The crest has moved 6 m, which is two wavelengths. Someone who sits still sees 2 crests go by in that time, but if you ran along with the crest, you'd see none. That fits crests = frequency × time − distance / wavelength, because 2 − 2 = 0.",
    },
    plan: [
      "Name the two events you're counting between, and write down t and x between them.",
      "Crests = f t − x/λ if you go with the wave, and f t + x/λ if you go against it.",
      "For someone who's moving, new ω = (ω − v k)/√(1 − v²). For the new k, trade ω and k.",
      "Check with something that has to stay the same: the count, or ω² − k².",
    ],
    say: {
      ask: "Two people disagree about the frequency of a wave and about its wavelength. Is one of them wrong?",
      points: ["No, both are right about what they measure", "Their clocks and rulers differ, and they meet the crests at different rates", "The number of crests between two events is the same for both", "That number tells you how their frequencies and wavelengths are related"],
      model: "Neither of them is wrong. They're moving differently, so they meet the crests at different rates, and their clocks and rulers don't agree either. But suppose they pick two events, like two snaps of a finger, and count the crests that one person meets going from the first to the second. They'll get the same number, because a count doesn't depend on who's counting. From that one fact you can work out how their frequencies and wavelengths are related.",
    },
    step: "How ω and k mix",
    before: { lesson: "space-time", what: "how time and place mix for someone who moves, and what stays the same" },
    make: countingCrests,
  },
  {
    id: "tilted-starlight", name: "The sky of a moving observer",
    spot: "Someone is moving and looks at the stars. How much is the starlight tilted, where do the stars appear, or how many of them are in front?",
    teach: [
      "Hold a long straw upright in falling rain and stand still. A drop can fall straight through without touching the side. Now start walking. While the drop is falling, the straw moves on, and the drop hits the back wall. To let it through, you have to lean the top of the straw forward. So to you, the rain seems to come from somewhere ahead.",
      "A telescope is a straw like that. While the light goes 10,000 meters, the Earth goes 1 meter sideways. So the tilt is 1/10,000 in radians, or about 20 arcseconds. For anything as slow as a planet, v/c is the whole story.",
      "Near light speed you need the full rule, cos θ′ = (cos θ + v)/(1 + v cos θ), with all angles measured from straight ahead. The cosine is 1 straight ahead and −1 straight behind. Your speed pushes every cosine toward 1, so it moves every star toward the front. A star straight to your side has cosine 0, and now it gets cosine v.",
      "You can also read the rule the other way around, for a fast lamp. If it sends out light evenly in all directions, we see that light crowded into a cone around its motion.",
    ],
    see: {
      demo: { plot: "skycrowd" },
      guess: "At half the speed of light, three quarters of all the stars are in the front half of your view. How fast would you have to go to get nine tenths of them there? Guess, and then slide until it says 90%.",
      saw: "It takes 0.8 of light speed, because the fraction in the front half is (1 + v)/2. At this speed, a star that's really straight to your side appears at 37°, since cos 37° is 0.8.",
    },
    plan: [
      "Is it slow, like a planet? Then the tilt is v/c in radians. Multiply by 206,265 to get arcseconds.",
      "Is it fast? Then measure every angle from straight ahead and write down its cosine. Behind you, the cosine is negative.",
      "Put it into cos θ′ = (cos θ + v)/(1 + v cos θ). To go from the angle you see back to the real one, change the sign of v.",
      "Find the angle that has this cosine, and check that the star has moved toward the front.",
    ],
    say: {
      ask: "Why do the stars crowd together in front of you when you fly fast? Nobody has moved them.",
      points: ["What you see is the direction the light comes from", "You're moving while the light comes in, as in rain", "So all the light seems to come from farther ahead", "The faster you go, the more it tilts"],
      model: "I don't see where the stars are. I only see which direction their light comes from. When I run through rain that's falling straight down, it hits me from the front, and it's the same with starlight. My own motion tilts all the light, always toward the front. At the speed of the Earth, that's only about 20 arcseconds. Near light speed, even stars that are really behind me appear ahead of me.",
    },
    step: "The tilt for every star",
    before: { lesson: "space-time", what: "how measurements change for someone who moves" },
    make: tiltedStarlight,
  },
  {
    id: "light-push", name: "The push of light",
    spot: "Light falls on something, like a sail, a mirror, a black plate or a grain of dust, and you need its momentum or its force.",
    teach: [
      "Think of rain falling on a large umbrella. Each drop brings a little momentum, and lots of drops every second add up to a steady push. Light is like a rain of energy, and you get its momentum by dividing the energy by c. One joule brings only 3 billionths of a kg·m/s, because c is so large.",
      "Why divide by c? The electric field shakes a charge sideways, and the magnetic field, which is smaller by a factor of c, pushes the moving charge forward. The work done each second is the electric force times v, and the forward push is that same thing divided by c. So the push is always the power taken in, divided by c.",
      "Now ask what happens to the light. Something black absorbs it and gets its momentum once. A mirror first has to stop the light and then send it off the other way, so it gets twice the momentum. If some is absorbed and some reflected, add the parts. And if the light comes in at an angle, less of it is caught, and only the part of its momentum that points into the mirror is turned around.",
    ],
    plan: [
      "How much light arrives? Watts per square meter × area gives you watts. For a single flash, use the joules.",
      "Divide by c, once. Watts become newtons, and joules become kg·m/s.",
      "Does the light stay or go back? Absorbed light counts once, and light that goes straight back counts twice.",
      "If you need the motion, divide the force by the mass. Farther from the Sun there's less light, by 1/r².",
      "Check the power of ten. The push of light is nearly always tiny.",
    ],
    say: {
      ask: "Light has no mass. How can it push a sail?",
      points: ["You can have momentum without mass. Light has p = E/c", "The fields of the light push the charges in the sail, sideways and also forward", "When light is stopped or turned around, its momentum changes, and the sail gets the difference", "The push is small because c is large"],
      model: "Mass times velocity is only the rule for slow things that have mass. Light has energy, and along with it a momentum, the energy divided by c. In the sail, the electric field shakes the charges sideways, and the magnetic field pushes those moving charges forward. All the light that's absorbed hands over its momentum, and light that's sent straight back hands over twice as much. It's tiny, because c is so large, but in empty space it adds up.",
    },
    see: {
      demo: { plot: "massshell" },
      guess: "Set the mass to 2 and the momentum to 3, and read off the energy. Then lower the mass step by step, down to 0. Does the momentum have to disappear along with the mass?",
      saw: "The energy drops from 3.61 to 3 and stops there, on the line for light. The momentum is still 3 with no mass at all, and the speed is the speed of light. In the units of this graph, energy and momentum are now the same number. In ordinary units that's E = p c, or p = E/c.",
    },
    step: "Light pushes",
    before: { lesson: "momentum", what: "what momentum is, and that force is momentum per second" },
    make: lightPush,
  },
  {
    id: "photon-kick", name: "One photon hits one electron",
    spot: "The question is about single photons: their energy or momentum, or an X-ray that bounces off an electron and leaves with a longer wave.",
    teach: [
      "Roll a marble into another one that's sitting still. The first one gets turned aside and slows down, because the second one rolls off with some of the energy. A sharp turn costs it more than a slight one. A photon does the same thing, except that it can't slow down. It pays with its frequency instead, so its wave gets longer.",
      "How much longer? It's always 0.00243 nm × (1 − cos θ). If the photon goes straight on, θ = 0, there was no hit and nothing to pay. At a right angle it's exactly 0.00243 nm, and straight back it's twice that, the most it can ever be.",
      "It's a fixed fee, not a percentage. That's why you never notice it with visible light, whose waves are 200,000 times longer than that, while it can cost a gamma ray half its energy or more.",
      "The rule comes from two totals that stay the same in the hit: the energy, and the momentum added up as arrows. In units where c = 1 and the electron's mass is 1, a photon's energy and momentum are both p. Put those rules together and you get 1/p′ − 1/p = 1 − cos θ.",
    ],
    plan: [
      "Write down 1 − cos θ. It has to be 0 for straight on and 2 for straight back.",
      "The wave grows by 0.00243 nm × (1 − cos θ), or 2.43 pm × (1 − cos θ).",
      "Add that to the old wavelength to get the new one.",
      "For energy or momentum, use 1 over the wavelength. A longer wave has less of both.",
      "The electron gets what's missing: the difference of the energies, and the difference of the two arrows.",
    ],
    say: {
      ask: "What did Compton's X-rays show that an ordinary wave couldn't explain?",
      points: ["A wave would shake the electron at its own frequency, and the light sent out would have that frequency too", "Compton found a longer wave after the hit", "How much longer depends only on the angle", "It fits a single packet that bounces off the electron and loses energy to it"],
      model: "If light were only a wave, it would shake the electron at its own frequency, and the electron would send out light of that same frequency. But Compton found X-rays that came off with a longer wave, and how much longer depended only on the angle. That's what you'd expect if one packet with energy and momentum hits one electron like a ball, and the electron flies off with some of the energy.",
    },
    step: "Work one through: the kick",
    before: { lesson: "relativistic-energy", what: "the energy of a particle at rest, and how energy and momentum are related" },
    make: photonKick,
  },
];

export const coach: LessonCoach = {
  lesson: "light-and-motion", mistakes, ideas,
  questions: {
    // A ship flies straight at you at 0.95 of light speed. It signals for 60 seconds. In how many seconds does it reach you?
    dp89xp: {
      idea: "squeezed-time", level: 2,
      typed: [
        { value: 60, why: "That's how long the ship was sending. But it sent the end of the message from much closer, so the end has less far to go.", mistake: "seen-when-sent", work: ["Sent for 60 s, received for 60 s"] },
        { value: 117, why: "That's for a ship that's flying away. This one is coming closer, so its message is squeezed.", mistake: "toward-and-away", work: ["60 × (1 + 0.95) = 117"] },
        { value: 18.7, why: "That's 60 × √(1 − 0.95²), the slow clock. But the 60 seconds are already by your clocks, so all that's left to work out is the light's trip.", mistake: "one-effect-only", work: ["√(1 − 0.9025) = 0.312", "60 × 0.312 = 18.7"] },
      ],
      solution: ["In 60 seconds the ship flies 0.95 × 60 = 57 light-seconds toward you.", "So the end of the message has 57 light-seconds less to go than the beginning, and it saves 57 seconds.", "The whole message reaches you in 60 − 57 = 3 seconds. You can also do it in one line: 60 × (1 − 0.95) = 3."],
      sense: "At exactly light speed, the ship would arrive together with its whole message. At 0.95 it nearly does.",
    },
    // You double γ from 2000 to 4000 and keep the same magnets. How many times higher do the frequencies reach?
    um265x: {
      idea: "electron-flash", level: 2,
      typed: [
        { value: 8, why: "γ³ does grow 8 times. But the circle is twice as wide now, so there are only half as many turns per second.", mistake: "stopped-early", work: ["2 × 2 × 2 = 8"] },
        { value: 2, why: "You let the frequency grow in step with γ. But the flash gets shorter with γ³.", mistake: "power-left-out", work: ["2 times γ, 2 times the frequency"] },
        { value: 16, why: "You multiplied by 2 for the wider circle. But a wider circle means fewer turns per second, so you have to divide.", mistake: "upside-down", work: ["8 × 2 = 16"] },
      ],
      solution: ["The highest frequency is about γ³ × the turns per second.", "γ doubles, so γ³ grows 2 × 2 × 2 = 8 times.", "The electron goes at practically the same speed around a circle that's twice as wide, so it makes half as many turns per second.", "Together, that's 8 × ½ = 4 times."],
      sense: "It has to be more than 2, because the flash gets so much shorter, and less than 8, because the ring got larger.",
    },
    // What shows that part of the Crab Nebula's light comes from electrons circling in magnetic fields?
    "1b1yc03": {
      idea: "telling-light", level: 1, options: [{ mistake: "looks-decide" }, { mistake: "looks-decide" }, null],
      solution: ["Ask what each source would send. Hot gas gives off the sharp colors of its atoms, and they shake in every direction.", "Electrons bent by a magnetic field send short flashes that contain every color, and they shake in the plane of their circle.", "The Crab's light has a smooth spread and is strongly polarized. That fits the electrons, not the gas."],
      sense: "Other parts of the same cloud do shine in sharp colors. Those are threads of hot gas.",
    },
    // Electrons with γ = 2000 pass weak magnets that repeat every 2 cm. How long is the light wave?
    "1n6t6ob": {
      idea: "electron-flash", level: 2,
      typed: [
        { value: 5, why: "You divided by γ² and left out the 2. 1/γ² is (1 − v/c)(1 + v/c), and the second bracket is nearly 2.", mistake: "stopped-early", work: ["20 million / 4 million = 5"] },
        { value: 5000, why: "The γ has to be squared. The electron falls behind its light by 1/(2γ²) of the distance.", mistake: "power-left-out", work: ["20 million / (2 × 2,000) = 5,000"] },
        { value: 0.25, why: "A power of ten slipped. 2 cm is 20 million nanometers, not 2 million.", mistake: "lost-units", work: ["2 million / 8 million = 0.25"] },
        { value: 0.4, why: "The fraction is upside down. If the magnets are farther apart, the waves have to get longer.", mistake: "upside-down", work: ["8 million / 20 million = 0.4"] },
      ],
      solution: ["Each time the magnets repeat, the electron flies 2 cm, or 20 million nm, and gets shaken once.", "Its light gets ahead by 1 − v/c = 1/(2γ²) of that distance, and 2 × 2,000² = 8 million.", "So the lead is 20 million / 8 million = 2.5 nm. The next crest starts that far behind the last one, and that's the wavelength."],
      sense: "Visible light has wavelengths of 400 to 700 nm, so this is far shorter. It's an X-ray.",
    },
    // A ship flies away. Its lamp shines at 500 nm, but you receive 1000 nm. How fast is it going, in percent of light speed?
    bijbp9: {
      idea: "doppler", level: 2,
      typed: [
        { value: 100, why: "The wave has grown by 100 percent, and you used that as v/c. That rule is only for slow things. A lamp can never quite reach the speed of light, and as it gets close, the full rule stretches the waves without limit.", mistake: "slow-rule-fast", work: ["(1,000 − 500) / 500 = 1"] },
        { value: 50, why: "The frequency dropped by half, and you used that as v/c. But light also has the slow clock, and that brings in the root.", mistake: "one-effect-only", work: ["1 − 500 / 1,000 = 0.5"] },
        { value: 33.3, why: "You didn't square the ratio. In the formula, the fraction is under a root.", mistake: "power-left-out", work: ["(1 − v/c)/(1 + v/c) = ½", "1 = 3 v/c, so v/c = 0.333"] },
        { value: 25, why: "¼ is the square of the ratio, so it equals (1 − v/c)/(1 + v/c). You still have to solve that for v/c.", mistake: "stopped-early", work: ["½ × ½ = ¼"] },
      ],
      solution: ["The wave is twice as long, so the frequency is half.", "For a source that's moving away, the factor is √((1 − v/c)/(1 + v/c)). Square both sides: (1 − v/c)/(1 + v/c) = ¼.", "Multiply out: 4 − 4 v/c = 1 + v/c.", "Collect the v/c: 3 = 5 v/c, so v/c = 0.6, or 60%."],
      sense: "Check it: (1 − 0.6)/(1 + 0.6) = 0.4/1.6 = ¼, and the root of that is ½, as it should be.",
    },
    // Light from nearly every distant galaxy is shifted to the red. What does that suggest?
    "6rtstx": {
      idea: "telling-light", level: 1, options: [null, { mistake: "looks-decide" }, { mistake: "looks-decide" }],
      solution: ["What's shifted is the whole pattern of lines, the fingerprints of hydrogen, calcium and others.", "Every line has a longer wavelength, by the same factor. Red or cool stars would look redder with the lines still in their usual places.", "Longer waves mean a lower frequency, like a siren that's driving away. So the galaxies are moving away from us."],
      sense: "That doesn't put us in the middle. When raisin bread rises, every raisin sees all the others move away.",
    },
    // Two people moving differently watch the same wave go by. Which of these must they agree on?
    kmvca8: {
      idea: "counting-crests", level: 1, options: [{ mistake: "own-numbers" }, null, { mistake: "own-numbers" }],
      solution: ["Frequency is crests per second. The two people meet the crests at different rates, and their clocks don't agree.", "Wavelength is the distance from crest to crest at one moment. They don't agree on distances, or on which things happen at the same moment.", "But you can number the crests between two given events, one, two, three. That number is the same for everyone."],
      sense: "It's like the pages between two bookmarks. However fast you read, there are just as many.",
    },
    // The Earth moves at 30 km/s and light at 300,000 km/s. How large is the tilt in arcseconds?
    cj2p0b: {
      idea: "tilted-starlight", level: 1,
      typed: [
        { value: 0.36, why: "You treated 0.0001 as degrees and multiplied by 3,600. But v/c gives you the angle in radians.", mistake: "lost-units", work: ["0.0001 × 3,600 = 0.36"] },
        { value: 0.0001, why: "That's the tilt in radians. The question asks for arcseconds.", mistake: "stopped-early", work: ["30 / 300,000 = 0.0001"] },
        { value: 0.00573, why: "That's the tilt in degrees. There are 3,600 arcseconds in a degree.", mistake: "stopped-early", work: ["0.0001 × 57.3 = 0.00573"] },
        { value: 2.06e9, why: "The fraction is upside down. The Earth is slow compared with light, so the tilt has to be small.", mistake: "upside-down", work: ["300,000 / 30 = 10,000", "10,000 × 206,265 = 2.06 × 10⁹"] },
      ],
      solution: ["While light goes down the telescope, the telescope moves sideways. It covers 30 / 300,000 = 0.0001 of the distance the light does.", "So the light seems tilted by an angle whose sine is 0.0001. For an angle that small, that's also the angle in radians.", "0.0001 × 206,265 = 20.6 arcseconds."],
      sense: "That's easy to see in a good telescope. For the naked eye it's three times too small.",
    },
    // You fly at half the speed of light. A star is really at 120° from straight ahead. At what angle do you see it?
    "145cpz9": {
      idea: "tilted-starlight", level: 2,
      typed: [
        { value: 143, why: "Your star has moved toward the back. You used the rule with −v, which is for someone flying the other way.", mistake: "toward-and-away", work: ["(−0.5 − 0.5) / (1 + 0.25) = −0.8", "The angle with this cosine is 143°"] },
        { value: 36.9, why: "You lost the minus sign of cos 120°. With +0.5 you worked out a star at 60°, which is ahead of you.", mistake: "angle-turned", work: ["(0.5 + 0.5) / (1 + 0.25) = 0.8", "The angle with this cosine is 36.9°"] },
        { value: 120, why: "That's where the star is for someone at rest. Your motion tilts its light toward the front.", mistake: "own-numbers", work: ["The star is where it is"] },
        { value: 0, why: "0 is the cosine of the angle, not the angle itself. The angle whose cosine is 0 is 90°.", mistake: "stopped-early", work: ["(−0.5 + 0.5) / 0.75 = 0"] },
      ],
      solution: ["Use cos θ′ = (cos θ + v)/(1 + v cos θ), with v = 0.5 and cos θ = −0.5.", "Top: −0.5 + 0.5 = 0. Bottom: 1 + 0.5 × (−0.5) = 0.75.", "0 / 0.75 = 0, and the angle whose cosine is 0 is 90°."],
      sense: "The star was behind you and now appears beside you. It moved toward the front, as every star has to.",
    },
    // Light carrying 600 joules is absorbed. Its momentum is energy ÷ c. Give the answer in millionths of kg·m/s.
    "5dfqbk": {
      idea: "light-push", level: 1,
      typed: [
        { value: 4, why: "You counted a trip back. This light is absorbed, so it hands over its momentum only once.", mistake: "way-back", work: ["2 × 600 / 300,000,000 = 0.000004"] },
        { value: 0.000002, why: "That's the momentum in kg·m/s. The question asks for millionths of that.", mistake: "lost-units", work: ["600 / 300,000,000 = 0.000002"] },
        { value: 500000, why: "The fraction is upside down. Light with more energy has to have more momentum, not less.", mistake: "upside-down", work: ["300,000,000 / 600 = 500,000"] },
        { value: 200, why: "The power of ten is off by two places. Write 600 as 6 × 10² and divide by 3 × 10⁸.", mistake: "lost-units", work: ["600 / 3 = 200"] },
      ],
      solution: ["Light carries momentum p = W/c.", "600 / (3 × 10⁸) = 200 × 10⁻⁸ = 2 × 10⁻⁶ kg·m/s.", "10⁻⁶ is a millionth, so that's 2 millionths."],
      sense: "600 joules is enough energy to lift you almost a meter. As a push of light, it does next to nothing.",
    },
    // Which pushes a solar sail harder?
    "1t74aze": {
      idea: "light-push", level: 1, options: [{ mistake: "way-back" }, null, { mistake: "way-back" }],
      solution: ["The light arrives with some momentum. Both sails have to stop it, and both get a push from that.", "With black cloth, that's all. The mirror also sends the light off the other way, and gets the same push again.", "So the mirror is pushed twice as hard."],
      sense: "If you catch a heavy ball on ice, you'll slide faster if you throw it back than if you hold on to it.",
    },
    // Compton saw the wavelength change with X-rays of about 0.07 nm. Why don't you notice it with visible light?
    "1jyva8a": {
      idea: "photon-kick", level: 2, options: [null, { mistake: "light-cannot-push" }, { mistake: "looks-decide" }],
      solution: ["The wave grows by h/(m c) × (1 − cos θ), at most 2 × 0.00243 = 0.00486 nm. The wavelength isn't in this formula at all.", "For X-rays of 0.07 nm, that's 0.00486 / 0.07 = 7 percent, which is easy to measure.", "For light of 500 nm it's 0.00486 / 500, about one part in a hundred thousand. You'd never notice that in daily life."],
      sense: "It's like a fee of 2 dollars. On a bus ticket it's a lot, but nobody sees it in the price of a house.",
    },
  },
};
