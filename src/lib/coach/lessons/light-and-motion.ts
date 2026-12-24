/** The coach for "Light from moving things". See README.md in the folder above. */
import { fromCases, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { capital, many, num, PEOPLE, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "seen-when-sent", habit: "viewpoint", name: "Forgot that light takes time",
    thinking: "In a room light arrives within a few billionths of a second, so nobody ever has to think about its trip. You left the trip out, or you gave every signal the same one.",
    why: [
      "Watch someone far away hammer a post. You see the hammer fall, and the knock comes later, because sound needs time. Walk toward the post, and this gap shrinks with every step. Light does the same, only faster. From the Sun it takes eight minutes.",
      "Now let the thing come closer while it sends. Its last signal has less far to go than its first one, so the signals reach you more tightly packed than they set out. At half the speed of light, clicks sent 10 seconds apart arrive 5 seconds apart.",
    ],
    fix: "Write two times for every event: when it happens, and when its light reaches you. The second is later by the distance divided by c.",
    always: "Time seen = time sent + distance / c, for each event by itself.",
  },
  {
    id: "toward-and-away", habit: "direction", name: "Turned toward and away around",
    thinking: "You had the right pieces, and one sign went the other way. The same formula serves for coming and for going, so a sign turns over easily.",
    why: [
      "Stand beside a road. A siren sounds higher while it comes and lower once it has passed. Coming means a high frequency, short waves and short times. Going means a low frequency, long waves and long times.",
      "Here is a test for your head. Let the thing come almost as fast as light. It nearly keeps up with its own signals, so a whole hour of them must arrive in almost one moment. A sign that makes the hour last two hours belongs to a thing that goes away.",
    ],
    fix: "Say first, in words, whether the answer must come out larger or smaller. Then choose the sign that does this.",
    always: "Coming: times shrink, frequency grows. Check the sign against that.",
  },
  {
    id: "one-effect-only", habit: "part", name: "Counted one effect of two",
    thinking: "Two things happen when something moves fast: crests are crowded or thinned out, and a moving clock runs slow. Either one alone makes a good story, so it is easy to be content with one.",
    why: [
      "Look at a lamp that flies past you sideways at half the speed of light. It gets neither nearer nor farther, so nothing crowds its crests. Still its light has only 0.866 of its frequency. That is the slow clock, all by itself.",
      "Now one that comes straight at you at that speed. Crowding alone would make the frequency 2 times as high. The slow clock alone would make it 0.866 times. What is measured fits 2 × 0.866 = 1.73. Both are there, every time.",
    ],
    fix: "Write down both factors at the start: one for how the crests are met, and one root for the slow clock.",
    always: "Two factors every time: crowded crests, slow clock.",
  },
  {
    id: "wave-or-frequency", habit: "names", name: "Mixed up wavelength and frequency",
    thinking: "Both numbers describe the same light, and people say of both that they shift. So it is easy to put one where the other belongs. But when one goes up, the other goes down.",
    why: [
      "Shake the end of a long rope, first slowly, then fast. Slow shaking makes long waves and fast shaking makes short ones. Twice the frequency is always half the wavelength, because the two multiplied give the speed.",
      "So light that arrives with twice its wavelength has half its frequency. It is redder, and each of its photons carries half the energy. Read it the other way, and a source that flees from you would seem to rush at you.",
    ],
    fix: "Decide which of the two you have. To go over to the other, or to the energy, turn the ratio upside down.",
    always: "Longer wave, lower frequency, less energy. Turn the ratio over when you change.",
  },
  {
    id: "power-left-out", habit: "scaling", name: "Left out a power",
    thinking: "You saw which quantity matters, and you let the answer go along with it in step, or with the wrong power of it. In daily life most things do go in step: twice the bread, twice the price.",
    why: [
      "An electron with γ = 1,000 falls half a millimeter behind light on every kilometer. With γ = 2,000 you might expect a quarter of a millimeter. It is an eighth, because the rule is 1/(2γ²), and twice the γ makes that four times smaller.",
      "Distance does it too. Twice as far from the Sun there is a quarter of the light, not half of it, for the same light is spread over a sphere with four times the area.",
    ],
    fix: "Write the rule with its powers first. Then use the factor as many times as the power says.",
    always: "Read the power first, then use the factor that many times.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is right, and you need it. But it lies on the way, before what was asked. After some work any number begins to feel like the end.",
    why: [
      "Take the traveler's sky. At half the speed of light a star at your side gets cos θ′ = 0.5. That is not an angle yet. The angle is 60°, and one step lies between the two.",
      "Or a lamp that sends for 60 seconds while it comes at 0.95 of light speed. Its light saves 57 seconds on the way. That is true, and it is not how long the message lasts for you. That is the 3 seconds that are left over.",
    ],
    fix: "Say in words what your number is. Then hold it against the last sentence of the question.",
    always: "Name your number, then read the last sentence once more.",
  },
  {
    id: "upside-down", habit: "sums", name: "Divided the wrong way around",
    thinking: "You had the right numbers and turned the fraction over, or multiplied where you should divide. Nothing in a formula warns you when that happens.",
    why: [
      "A large number at the right place warns you. The speed of light is 300 million meters a second. Multiply by it instead of dividing, and a 1 watt flashlight would push your hand with the weight of a loaded cargo ship.",
      "Or ask what more of something should do. More energy in the light must mean more push. A heavier sail must speed up less. If your formula says the opposite, it stands on its head.",
    ],
    fix: "Ask in words before you trust a fraction: more of this gives more or less of that?",
    always: "Make one number huge, and see if the answer goes the right way.",
  },
  {
    id: "looks-decide", habit: "everyday", name: "Went by the first impression",
    thinking: "You went by what strikes you first: how bright something is, what color it has, what it reminds you of, or a cause that sounds familiar, such as heat. Every day we tell things apart in this way, and it nearly always works.",
    why: [
      "A candle on your desk is brighter to you than any star, and a far weaker lamp. How bright something looks mixes up how strong it is, how large and how near. And a white wall looks red in the evening sun, though nobody has painted it.",
      "What stays with the light on its way is the pattern: which sharp colors it has or that it has none, and along which line it shakes. Shift the whole pattern, and you still know it, like a tune played on higher keys.",
    ],
    fix: "Ask for the pattern. Sharp colors or a smooth spread? Fingerprints in their places, or all shifted? Polarized or not?",
    always: "Not how bright or how red. Look for the pattern.",
  },
  {
    id: "light-cannot-push", habit: "everyday", name: "Thought that light has no push",
    thinking: "Light has no mass, and momentum is mass times velocity. So it seems that light has none to give. And nobody has ever felt a lamp pushing.",
    why: [
      "Look at photographs of comets. The dust tail always bends away from the Sun, even when the comet is flying out again and has to go tail first. Something comes from the Sun and pushes.",
      "You do not feel it because it is so weak. Full sunlight presses on your whole body with about two millionths of a newton, like a small grain of sand. And m v is only the rule for slow things that have a mass. The rule that holds for everything gives light p = E/c.",
    ],
    fix: "Give every beam and every photon the momentum energy divided by c. Whatever takes the light in, or turns it aside, takes over some of it.",
    always: "Light carries momentum too: energy divided by c.",
  },
  {
    id: "way-back", habit: "part", name: "Miscounted the way back",
    thinking: "Light that hits something may stay there, or it may be sent back. The beam that arrives is the same in both cases, so the difference is easy to miss.",
    why: [
      "Stand on ice and catch a heavy ball. You slide back a little. Now throw the ball back where it came from, and you slide back once more, just as much. A mirror does both to light. Black cloth only catches.",
      "A radar wave that meets a car is shifted twice in the same way. First the car runs into the waves. Then it sends them back while it moves, like a moving lamp.",
    ],
    fix: "Follow the light until it is gone for good, and count what happens at the arrival and at the departure.",
    always: "Does the light come back? Then the hit counts twice.",
  },
  {
    id: "fixed-not-share", habit: "scaling", name: "Took an amount for a share",
    thinking: "Some changes come as a fixed amount and others as a percentage, and here you took one for the other. Taxes and discounts come in percent, so that is what one expects.",
    why: [
      "Think of a fee of 2 dollars on every ticket. A ticket for 10 dollars gets 20 percent dearer. One for 1,000 dollars hardly changes. The Compton growth is such a fee: 0.0049 nm for every wave that is thrown straight back, large or small. For an X-ray of 0.05 nm that is 10 percent. For green light it is nothing.",
      "The Doppler shift is a tax. Every wave grows by the same share, so a long wave gains more nanometers than a short one.",
    ],
    fix: "Ask which of the two is the same for all waves: the nanometers or the percent. Then work out the other one.",
    always: "Fee or tax? Same amount for all, or same percent for all.",
  },
  {
    id: "angle-turned", habit: "direction", name: "Took the wrong part of a slant",
    thinking: "These formulas want one certain part of a slanted motion or of a turn: a cosine, a sine or 1 − cos θ, counted from one certain side. It is easy to take its neighbor, or the whole.",
    why: [
      "Test it where you know the answer. Light that was not turned aside at all has hit nothing, so its wave must not grow. There θ = 0 and cos θ = 1, and of all the candidates only 1 − cos θ gives zero.",
      "Or a ship that crosses your view at a right angle. It gets no nearer, so no part of its speed may crowd the crests. The cosine of 90° is 0, and that is why the cosine stands beside v.",
    ],
    fix: "Draw the slant, mark where the angle starts, and test your formula at 0°, 90° or 180°, where you know what must come out.",
    always: "Try 0° and 90° first. There you know what must come out.",
  },
  {
    id: "lost-units", habit: "units", name: "Lost a unit or a power of ten",
    thinking: "The numbers here run from billionths of a meter to hundreds of millions of meters a second. One step between two units slips away easily, and the digits still look right.",
    why: [
      "The Earth's speed tilts starlight by v/c = 0.0001. If that were degrees, it would be about a third of an arcsecond, and nobody in the 1720s could have seen it. It is in radians. One radian is 57 degrees, so it comes to about 20 arcseconds.",
      "The same digits with another unit are another thing. A wave of 2.5 nanometers is an X-ray, and one of 2.5 millimeters is a radio wave.",
    ],
    fix: "Turn everything into one set of units before the first sum, and write the unit behind every number on the way.",
    always: "One set of units first. Then the sum, with units on every line.",
  },
  {
    id: "own-numbers", habit: "viewpoint", name: "Gave everyone the same numbers",
    thinking: "The lamp was built for one color, and the star stands where it stands. So it seems that frequency, wavelength and direction belong to the light itself, and that everyone who meets it must find the same.",
    why: [
      "Sit still in a boat on evenly spaced waves and count the bumps in a minute. Now drive against the waves: more bumps. Drive along with them, just as fast as they run: no bumps at all. The waves were the same each time. How many you meet in a minute depends on you.",
      "A direction depends on you as well. In rain that falls straight down, a friend who stands still gets it from above. You run, and it hits you in the face.",
      "What does not depend on you is a count between two events. From the moment the boat leaves the pier until it touches the buoy, everyone who watches counts the same crests passing under it.",
    ],
    fix: "Ask who measured a number, and how this person moves. Counts are the same for all. Frequencies, wavelengths and directions are not.",
    always: "Whose clock, whose ruler? Only counts are the same for everyone.",
  },
  {
    id: "slow-rule-fast", habit: "limits", name: "Used the slow rule at high speed",
    thinking: "For cars, planets and most stars the shift is v/c and nothing more, and it works very well. So it is tempting to use it for everything.",
    why: [
      "Try it on a wave that arrives with 3 times its length. It has grown by 2 of its own lengths, so the slow rule says that the source flees at 2 times the speed of light. Nothing does that. The full rule says 80 percent of light speed.",
      "The slow rule leaves out the square of v/c. For the Earth on its way around the Sun that square is one part in a hundred million. At 0.6 of light speed it is 0.36, and you cannot leave that out.",
    ],
    fix: "Use v/c by itself only far below the speed of light. Above about a tenth of it, take the full formula with the root.",
    always: "Is v near c? Then the full formula, with its root.",
  },
  {
    id: "energy-is-momentum", habit: "names", name: "Mixed up energy and momentum",
    thinking: "Both say how much a beam or a photon brings, and for light they always grow together. With c = 1 they are even the same number. So one slips in for the other, or the c² of the famous E = m c² gets in between.",
    why: [
      "The units decide it. A joule is a newton times a meter. Momentum is a newton times a second. To come from joules to momentum you divide by meters per second, a speed, and that once. Divide by c², and you have kilograms: a mass.",
      "And one can be large while the other is tiny. Sunlight brings a black square meter 1,000 joules every second, enough to feel its warmth at once, and pushes it with three millionths of a newton.",
    ],
    fix: "For light: momentum = energy / c, and force = power / c. One c, not two.",
    always: "Joules divided by c, once. That gives the push.",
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
      [`A ship flies straight ${way} you at ${v} of light speed. By your clocks its captain talks to you by radio for ${T} ${unit}.`, `How many ${unit} does the talk last for you?`],
      [`A probe flies straight ${way} you at ${v} of light speed. By your clocks it switches its lamp on, and off again ${T} ${unit} later.`, `For how many ${unit} do you see the lamp shine?`],
      [`A star throws out a cloud of hot gas straight ${way} us, at ${v} of light speed. By our clocks it glows for ${T} ${unit}.`, `For how many ${unit} do we see it glow?`],
      [`A rocket flies straight ${way} you at ${v} of light speed. By your clocks it sends two short flashes, ${T} ${unit} apart.`, `How many ${unit} apart do they reach you?`],
    ] as const);
    return {
      question: `${story} ${ask}`,
      right: { value: t, why: `In ${T} ${unit} it gets ${v} × ${T} = ${num(T * v)} light-${unit} ${near ? "nearer" : "farther away"}. So the end arrives that much ${near ? "sooner, and the whole is squeezed" : "later, and the whole is stretched"}: ${T} ${near ? "−" : "+"} ${num(T * v)} = ${num(t)}.` },
      wrong: [
        { value: T, why: `That is how long it lasts out there. But its end sets out from a place that is ${near ? "nearer to" : "farther from"} you than the place where the beginning set out, so the two do not have the same trip.`, mistake: "seen-when-sent", work: [`Sent for ${T} ${unit}, seen for ${T} ${unit}`] },
        { value: T * (near ? 1 + v : 1 - v), why: `The size of the change is right, but it goes the other way. The thing ${near ? "comes nearer, so the end has less far to go" : "goes away, so the end has farther to go"}.`, mistake: "toward-and-away", work: [`${T} ${near ? "+" : "−"} ${num(T * v)} = ${num(T * (near ? 1 + v : 1 - v))}`] },
        { value: T * v, why: `${num(T * v)} ${unit} is by how much the end arrives ${near ? "sooner" : "later"} than you would expect from a thing at rest. It is not how long the whole lasts.`, mistake: "stopped-early", work: [`${v} × ${T} = ${num(T * v)}`] },
        { value: T / (near ? 1 - v : 1 + v), why: "You divided by the factor. That works for a frequency, and a time does the opposite.", mistake: "upside-down", work: [`${T} / ${by(near ? 1 - v : 1 + v)} = ${num(T / (near ? 1 - v : 1 + v))}`] },
      ],
      typed: { unit, hint: `How far does it move in ${T} ${unit}, counted in light-${unit}? That is how much ${near ? "less" : "more"} time the last light needs.` },
      solution: [`A light-${one} is the way light goes in one ${one}. At ${v} of light speed the thing moves ${v} × ${T} = ${num(T * v)} light-${unit} while it sends.`, `So its last light has ${num(T * v)} light-${unit} ${near ? "less" : "more"} to go than its first light, and arrives ${num(T * v)} ${unit} ${near ? "sooner" : "later"} than it would from the old place.`, `For you it lasts ${T} ${near ? "−" : "+"} ${num(T * v)} = ${many(t, one)}.`],
      sense: near ? `It must be shorter than ${T}, and it would shrink to nothing if the thing were as fast as its own light.` : `It must be longer than ${T}, but never more than twice as long, because nothing flees faster than light.`,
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
        question: `By your clocks a ${thing} ${does} for ${T} ${unit} while it flies straight ${near ? "toward" : "away from"} you. What reaches you lasts ${many(t, single(unit))}. How fast does it fly, in percent of light speed?`,
        right: { value: v, why: `Its last light arrives ${num(Math.abs(T - t))} ${unit} ${near ? "sooner" : "later"} than it would from the place where it started. So it moved ${num(Math.abs(T - t))} light-${unit} in ${T} ${unit}, and that is ${v}% of light speed.` },
        wrong: [
          { value: (100 * t) / T, why: `That compares how long it lasts for you with how long it was sent. It is the factor 1 ${near ? "−" : "+"} v/c, and v is one step farther.`, mistake: "stopped-early", work: [`${num(t)} / ${T} = ${num(t / T)}`] },
          { value: (100 * Math.abs(T - t)) / t, why: `The ${num(Math.abs(T - t))} light-${unit} were covered while it was sending, and that took ${T} ${unit}, not ${num(t)}.`, mistake: "upside-down", work: [`${num(Math.abs(T - t))} / ${num(t)} = ${num(Math.abs(T - t) / t)}`] },
        ],
        typed: { unit: "%", hint: `By how much was the time ${near ? "squeezed" : "stretched"}? In that much time light covers the distance the thing has moved.` },
        solution: [`Sent: ${T} ${unit}. Received: ${many(t, single(unit))}. The difference is ${num(Math.abs(T - t))} ${unit}.`, `The difference comes from the way. The last light had ${num(Math.abs(T - t))} light-${unit} ${near ? "less" : "more"} to go than the first.`, `So in ${T} ${unit} the thing moved ${num(Math.abs(T - t))} light-${unit}. That is ${num(Math.abs(T - t))} / ${T} = ${num(v / 100)} of light speed, or ${v}%.`],
        sense: near ? "The stronger the squeeze, the closer to light speed." : "Going away it can stretch things to twice their length at most.",
        proof: () => solve((s) => { const at = (when: number) => when + Math.abs(500 + (near ? -1 : 1) * (s / 100) * when); return at(T) - at(0) - t; }, 0, 99.99),
      };
    }
    if (kind === 1) {
      const v = r.pick([0.5, 0.6, 0.7, 0.75, 0.8, 0.9, 0.95, 0.96, 0.98, 0.99]), k = 1 / (1 - v), field = r.chance(0.5), who = r.pick(["electron", "proton", "positron"]);
      return {
        question: field
          ? `Two ${who}s have the same sideways acceleration. One is slow. The other rushes straight at you at ${v} of light speed. How many times stronger is the field you feel from the fast one? The field follows the acceleration that you see.`
          : `A fast ${who} rushes straight at you at ${v} of light speed and is pushed aside. How many times larger is the sideways acceleration you see than the one it really has?`,
        right: { value: k * k, why: `You see the motion squeezed in time ${num(k)} times. It gets just as far aside, and ½ a t² has the time in it squared, so the acceleration is ${num(k)}² = ${num(k * k)} times larger.` },
        wrong: [
          { value: k, why: `${num(k)} is how much the time is squeezed. In x = ½ a t² the time comes in twice, so the factor does too.`, mistake: "power-left-out", work: [`1 / (1 − ${v}) = ${num(k)}`] },
          { value: 1, why: "The light of each later moment has less far to go, so the news of the motion arrives squeezed. A film that is played faster shows larger accelerations.", mistake: "seen-when-sent", work: ["Same acceleration, same field"] },
          { value: 1 / (1 + v) ** 2, why: "That is for something that flies away from you. Its motion looks slowed down.", mistake: "toward-and-away", work: [`1 / (1 + ${v})² = ${num(1 / (1 + v) ** 2)}`] },
        ],
        typed: { unit: "times", hint: "First, how many times is the time squeezed? Then, how does the time come into x = ½ a t²?" },
        solution: [`While it rushes at you, t seconds of its motion reach you in t (1 − ${v}) = ${num(1 - v)} t seconds. The film runs ${num(k)} times faster.`, "The way to the side is the same, x = ½ a t², whoever looks.", `With a time ${num(k)} times shorter, the acceleration you see must be ${num(k)} × ${num(k)} = ${num(k * k)} times larger${field ? ", and the field with it" : ""}.`],
        sense: "This is why a charge that comes straight at you sends such a strong flash.",
        // Another way: watch the film. Take three moments of the motion, note when each is seen, and read the bend of the curve.
        proof: () => { const seen = (t: number) => 50 - v * t + t, h = 0.01, x = (t: number) => t * t / 2, [a, b, c] = [seen(1 - h), seen(1), seen(1 + h)]; return ((x(1 + h) - x(1)) / (c - b) - (x(1) - x(1 - h)) / (b - a)) / ((c - a) / 2); },
      };
    }
    const D = r.pick([20, 30, 40, 50, 60]), v = r.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.75, 0.8]), T = r.pick([10, 15, 20, 25, 30, 40]), left = D - v * T, seen = T + left;
    if (left < 2) return null;
    return {
      question: `A ship is ${D} light-minutes away and flies straight at you at ${v} of light speed. It sends a flash now and a second one ${T} minutes from now, by your clocks. How many minutes from now do you see the second flash?`,
      right: { value: seen, why: `It is sent at ${T} minutes, from ${D} − ${num(v * T)} = ${num(left)} light-minutes away. So it arrives at ${T} + ${num(left)} = ${num(seen)} minutes.` },
      wrong: [
        { value: T + D, why: `You gave the second flash the same trip as the first. By then the ship is ${num(v * T)} light-minutes nearer.`, mistake: "seen-when-sent", work: [`${T} + ${D} = ${T + D}`] },
        { value: left, why: `${num(left)} minutes is how long the second flash is on its way. It sets out only ${T} minutes from now.`, mistake: "stopped-early", work: [`${D} − ${v} × ${T} = ${num(left)}`] },
        { value: T, why: "At that moment the second flash is sent. You see it when it has crossed the space in between.", mistake: "seen-when-sent", work: [`Sent at ${T}, so seen at ${T}`] },
        { value: T + D + v * T, why: "The ship comes nearer, so its way to you gets shorter, not longer.", mistake: "toward-and-away", work: [`${T} + ${D} + ${num(v * T)} = ${num(T + D + v * T)}`] },
      ],
      typed: { unit: "minutes", hint: "Two questions for the second flash: when does it set out, and from how far away?" },
      solution: [`The second flash sets out ${T} minutes from now.`, `Until then the ship has flown ${v} × ${T} = ${num(v * T)} light-minutes, so it is ${D} − ${num(v * T)} = ${num(left)} light-minutes away.`, `Light needs ${num(left)} minutes for that. You see the flash at ${T} + ${num(left)} = ${num(seen)} minutes.`],
      sense: `The first flash reaches you at ${D} minutes. The second comes ${num(seen - D)} minutes after it, though the two were sent ${T} minutes apart.`,
      proof: () => { let light = D - v * T, t = T; const dt = 0.001; while (light > 0) { light -= dt; t += dt; } return t; },
    };
  }
  const kind = r.int(0, 3);
  if (kind <= 1) {
    const [near, side, whole] = r.pick([[24, 7, 25], [12, 5, 13], [15, 8, 17], [40, 9, 41], [4, 3, 5]] as const), v = r.pick([0.9, 0.95, 0.98, 0.99]), T = r.pick([10, 20, 50, 100]), closer = (v * T * near) / whole, aside = (v * T * side) / whole, wait = T - closer, look = aside / wait;
    const thing = r.pick(["A galaxy throws out a glowing cloud", "A black hole shoots out a blob of hot gas", "The core of a quasar flings out a bright knot of gas"]);
    return {
      question: `${thing} at ${v} of light speed, toward us but at a slant. For every ${whole} light-years it flies, it gets ${near} nearer to us and ${side} to the side. How fast does it seem to move to the side, counted in light speeds?`,
      right: { value: look, why: `In ${T} years it moves ${num(aside, 5)} light-years to the side and ${num(closer, 5)} nearer. So we see all of it within ${T} − ${num(closer, 5)} = ${num(wait, 5)} years, and ${num(aside, 5)} / ${num(wait, 5)} = ${num(look)}.` },
      wrong: [
        { value: (v * side) / whole, why: "That is how fast it really moves to the side. But it follows its own light closely, so we see years of its trip within a short time.", mistake: "seen-when-sent", work: [`${v} × ${side} / ${whole} = ${num((v * side) / whole, 4)}`] },
        { value: (v * side) / whole / (1 - v), why: `You let the whole speed bring it nearer. Of every ${whole} light-years only ${near} do that.`, mistake: "angle-turned", work: [`${num((v * side) / whole, 4)} / (1 − ${v}) = ${num((v * side) / whole / (1 - v))}`] },
        { value: T / wait, why: "That is how much the time is squeezed. It still has to be combined with the way to the side.", mistake: "stopped-early", work: [`${T} / ${num(wait, 5)} = ${num(T / wait)}`] },
        { value: (v * side) / whole / (1 + (v * near) / whole), why: "The cloud comes nearer, so the time is squeezed and not stretched.", mistake: "toward-and-away", work: [`${num((v * side) / whole, 4)} / (1 + ${num((v * near) / whole, 4)}) = ${num((v * side) / whole / (1 + (v * near) / whole))}`] },
      ],
      typed: { unit: "× light speed", hint: `Follow it for ${T} years. How far does it get to the side, how much nearer does it come, and within how many years do we see all that?` },
      solution: [`Follow it for ${T} years. It flies ${v} × ${T} = ${num(v * T)} light-years: ${num(v * T)} × ${near} / ${whole} = ${num(closer, 5)} nearer, and ${num(v * T)} × ${side} / ${whole} = ${num(aside, 5)} to the side.`, `The light from the end has ${num(closer, 5)} light-years less to go. So it arrives only ${T} − ${num(closer, 5)} = ${num(wait, 5)} years after the light from the start.`, `We see ${num(aside, 5)} light-years of sideways motion in ${num(wait, 5)} years: ${num(aside, 5)} / ${num(wait, 5)} = ${num(look)} times the speed of light.`],
      sense: "It seems faster than light, and nothing is. Astronomers have watched such clouds since the 1970s. The cloud is slower than light, and only the news of it is squeezed.",
      proof: () => { const far = 1e7, seen = (t: number) => t + Math.hypot(far - (v * near * t) / whole, (v * side * t) / whole); return aside / (seen(T) - seen(0)); },
    };
  }
  if (kind === 2) {
    const v = r.pick([0.2, 0.25, 0.4, 0.6, 0.75, 0.8, 0.9]), T = r.pick([2, 3, 4, 5, 6, 8, 10, 12]), one = r.pick(["year", "day"]), unit = `${one}s`, back = round(T * (1 - v), 10), away = many(round(v * T, 10), one), who = r.pick(PEOPLE);
    return {
      question: `${who} flies away from the Earth at ${v} of light speed. After ${T} ${unit} by our clocks the ship turns around and flies back at the same speed. We watch through a telescope. For how many ${unit} do we see ${who} on the way back?`,
      right: { value: back, why: `The light of the turn reaches us only after ${T} + ${num(v * T)} = ${num(T + v * T)} ${unit}, and the ship itself is here after ${2 * T}. So the trip back is seen within ${many(back, one)}.` },
      wrong: [
        { value: T, why: `The way back does take ${T} ${unit}. But the light of the turn needs another ${away} to reach us, and the ship is following close behind it.`, mistake: "seen-when-sent", work: [`Out ${T}, back ${T}`] },
        { value: T * (1 + v), why: "That is how long we see the ship flying away. Coming back it follows its own light, so that part is squeezed.", mistake: "toward-and-away", work: [`${T} + ${num(v * T)} = ${num(T * (1 + v))}`] },
        { value: T * v, why: `${away} is how long the light of the turn is on its way. In that time the ship has already covered a part of the trip.`, mistake: "stopped-early", work: [`${v} × ${T} = ${num(T * v)}`] },
      ],
      typed: { unit, hint: "When does the light of the turn reach us? And when does the ship itself arrive?" },
      solution: [`After ${T} ${unit} the ship is ${v} × ${T} = ${many(v * T, `light-${one}`)} away. There it turns.`, `The light of the turn needs ${away} to get here, so we see the turn at ${T} + ${num(v * T)} = ${num(T + v * T)} ${unit}.`, `The ship itself lands after ${T} + ${T} = ${2 * T} ${unit}.`, `So we see the whole way back between ${num(T + v * T)} and ${2 * T}: that is ${many(back, one)}.`],
      sense: `We see it going away for ${num(T + v * T)} ${unit} and coming back for ${num(back)}. Together that is ${2 * T}, as it must be.`,
      proof: () => { const seen = (t: number) => t + (t < T ? v * t : v * (2 * T - t)); let last = 0, sum = 0; for (let i = 0; i <= 2000; i++) { const t = (2 * T * i) / 2000, s = seen(t); if (t > T) sum += s - last; last = s; } return sum; },
    };
  }
  const v = r.pick([0.4, 0.5, 0.6, 0.75, 0.8, 0.9, 0.95]), D = r.pick([12, 18, 24, 30, 36, 40, 60, 90]), wait = (D * (1 - v)) / v;
  return {
    question: `Through a telescope you see a rocket ${D} light-minutes away. It is flying straight at you at ${v} of light speed. How many minutes after you see it there does it arrive?`,
    right: { value: wait, why: `For ${D} light-minutes it needs ${D} / ${v} = ${num(D / v, 5)} minutes. But the picture you see is already ${D} minutes old, so ${num(wait)} are left.` },
    wrong: [
      { value: D / v, why: `That would be right if you saw it where it is. The light needed ${D} minutes to reach you, and the rocket has been flying all that time.`, mistake: "seen-when-sent", work: [`${D} / ${v} = ${num(D / v)}`] },
      { value: D * (1 - v), why: `${num(D * (1 - v))} light-minutes is how far away it really is at this moment. It still has to fly that way.`, mistake: "stopped-early", work: [`${D} − ${v} × ${D} = ${num(D * (1 - v))}`] },
      { value: D, why: `${D} minutes is what the light needed. It says how old your picture is.`, mistake: "stopped-early", work: [`${D} light-minutes, ${D} minutes`] },
      { value: (D * (1 + v)) / v, why: "You added the age of the picture. It has to be taken away, because the rocket used that time to come nearer.", mistake: "toward-and-away", work: [`${num(D / v, 5)} + ${D} = ${num(D / v + D, 4)}`] },
    ],
    typed: { unit: "minutes", hint: "How long does it need from the place where you see it? And how old is what you see?" },
    solution: [`You see it at ${D} light-minutes. That light set out ${D} minutes ago.`, `From that place the rocket needs ${D} / ${v} = ${num(D / v, 5)} minutes to reach you.`, `Of these, ${D} minutes are over already. What is left is ${num(D / v, 5)} − ${D} = ${num(wait)} minutes.`],
    sense: "Something that follows closely behind its own light gives you very little warning.",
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
        question: `An electron with γ = ${num(gamma)} and a flash of light race over ${way}. How many ${unit} is the electron behind at the finish?`,
        right: { value: lag, why: `The electron is slower by the share 1/(2γ²), which is one part in ${num(2 * square)}. That share of ${way} is ${num(lag)} ${unit}.` },
        wrong: [
          { value: 2 * lag, why: "That is 1/γ² of the way. But 1/γ² is (1 − v/c)(1 + v/c), and the second bracket is nearly 2. So half of it is 1 − v/c.", mistake: "stopped-early", work: [`1/γ² is one part in ${num(square)}`, `${num(2 * lag)} ${unit}`] },
          { value: (D / (2 * gamma)) * k, why: "The γ comes in squared. Relativity gives 1/γ² = 1 − v²/c².", mistake: "power-left-out", work: [`1/(2γ) is one part in ${num(2 * gamma)}`, `${num((D / (2 * gamma)) * k)} ${unit}`] },
          { value: lag * 1000, why: "The digits are right, and the unit is a factor of a thousand off.", mistake: "lost-units", work: [`1/(2γ²) is one part in ${num(2 * square)}`, `${num(lag * 1000)} ${unit}`] },
        ],
        typed: { unit, hint: "The electron is slower than light by the share 1 − v/c = 1/(2γ²). Take that share of the way." },
        solution: [`γ² = ${num(square)}, so 1 − v/c = 1/(2γ²) is one part in ${num(2 * square)}.`, "In the time in which light covers the whole way, the electron covers this share less.", `${num(D)} meters / ${by(2 * square)} = ${num(D / (2 * square))} meters, and that is ${num(lag)} ${unit}.`],
        sense: "So the electron stays right behind its own light. That is why all it sends forward arrives in one short burst.",
        // Another way: the speed from the root in relativity, and then two clocks at the finish.
        proof: () => { const v = Math.sqrt(1 - 1 / square); return D * (1 / v - 1) * v * k; },
      };
    }
    const g = r.pick([1000, 3000, 4000, 5000, 6000, 8000, 10000, 12000]), B = r.pick([0.5, 0.8, 1, 1.2, 1.5, 2]), R = (3.41 * g) / 2000 / B;
    return {
      question: `In a field of 1 tesla an electron with γ = 2,000 goes around in a circle 3.41 meters in radius. How many meters is the radius for an electron with γ = ${num(g)} in a field of ${num(B)} tesla? This fast, momentum grows in step with γ.`,
      right: { value: R, why: `From p = q B r, the radius is p/(q B). The momentum is ${num(g / 2000)} times as large${B === 1 ? " and the field is the same" : ` and the field ${num(B)} times`}, so r = 3.41 × ${num(g / 2000)}${B === 1 ? "" : ` / ${by(B)}`} = ${num(R)} m.` },
      wrong: [
        { value: R * B * B, why: "You multiplied by the field. A stronger field bends the path more, so the circle gets smaller.", mistake: "upside-down", work: [`3.41 × ${num(g / 2000)} × ${num(B)} = ${num(R * B * B)}`] },
        { value: R * B, why: `That is the radius at 1 tesla. The field of ${num(B)} tesla still has to come in.`, mistake: "stopped-early", work: [`3.41 × ${num(g / 2000)} = ${num(R * B)}`] },
        { value: (3.41 * 2000) / g / B, why: "You divided by the momentum. A particle with more momentum is harder to bend, so its circle is larger.", mistake: "upside-down", work: [`3.41 / ${by(g / 2000)}${B === 1 ? "" : ` / ${by(B)}`} = ${num((3.41 * 2000) / g / B)}`] },
        { value: R * (g / 2000), why: "The radius goes with the momentum itself, not with its square.", mistake: "power-left-out", work: [`3.41 × ${num(g / 2000)}²${B === 1 ? "" : ` / ${by(B)}`} = ${num(R * (g / 2000))}`] },
      ],
      typed: { unit: "meters", hint: "p = q B r. How many times larger is p, and how many times larger is B?" },
      solution: ["Momentum, field and radius belong together by p = q B r, so r = p/(q B).", `The momentum is ${num(g)} / 2,000 = ${num(g / 2000)} times as large, which makes the circle ${num(g / 2000)} times as wide: ${num(R * B)} m.`, B === 1 ? "The field is the same, so nothing else changes." : `The field is ${num(B)} tesla and not 1, so divide by ${num(B)}: ${num(R)} m.`],
      sense: "Big energies need big rings. The largest one ever built for electrons was 27 km around.",
      // Another way: let it fly in small straight steps and turn it by q B / p per meter, until it has turned halfway. The width is the diameter.
      proof: () => { const turn = B / ((3.41 * g) / 2000), step = R / 5000; let way = 0, x = 0, y = 0; for (; way * turn < Math.PI; way += step) { x += step * Math.cos((way + step / 2) * turn); y += step * Math.sin((way + step / 2) * turn); } return Math.hypot(x, y) / 2; },
    };
  }
  if (level === 2) {
    if (r.chance(0.6)) {
      const L = r.pick([1, 1.5, 1.8, 2, 2.5, 3, 4, 5, 6, 10]), gamma = r.pick([500, 1000, 1500, 2000, 3000, 4000, 5000, 6000, 8000]), nm = L * 1e7, wave = nm / (2 * gamma ** 2);
      const kind = wave > 400 ? "light you could see, or a little beyond the red" : wave > 10 ? "ultraviolet" : "an X-ray";
      if (wave > 1000) return null;
      return {
        question: `Electrons with γ = ${num(gamma)} weave through a row of weak magnets whose pattern repeats every ${num(L)} cm. How long is the light wave straight ahead, in nanometers? One centimeter is 10 million nanometers.`,
        right: { value: wave, why: `The wave is L/(2γ²) long: ${num(nm)} nm divided by 2 × ${num(gamma)}² = ${num(2 * gamma ** 2)} is ${num(wave)} nm.` },
        wrong: [
          { value: 2 * wave, why: "The 2 below is missing. The light gains only 1 − v/c on the electron, and that is half of 1/γ².", mistake: "stopped-early", work: [`${num(nm)} / ${by(gamma ** 2)} = ${num(2 * wave)}`] },
          { value: nm / (2 * gamma), why: "The γ belongs there squared. Light gets ahead by 1/(2γ²) of the way.", mistake: "power-left-out", work: [`${num(nm)} / (2 × ${num(gamma)}) = ${num(nm / (2 * gamma))}`] },
          { value: wave / 10, why: "A centimeter is 10 million nanometers, not 1 million. That one is a millimeter.", mistake: "lost-units", work: [`${num(nm / 10)} / ${by(2 * gamma ** 2)} = ${num(wave / 10)}`] },
          { value: nm, why: "That is the period of the magnets. The electron follows its own light so closely that only a tiny part of this length is left between two crests.", mistake: "seen-when-sent", work: [`${num(L)} cm = ${num(nm)} nm`] },
        ],
        typed: { unit: "nm", hint: "In one period of the magnets the light gets ahead of the electron by the share 1/(2γ²). That lead is one wave." },
        solution: [`One weave takes the electron ${num(L)} cm = ${num(nm)} nm forward.`, "Its light goes the same way a bit faster. The lead it gains is 1 − v/c = 1/(2γ²) of the way.", `2γ² = 2 × ${num(gamma)}² = ${num(2 * gamma ** 2)}.`, `When the next crest sets out, the last one is ${num(nm)} / ${by(2 * gamma ** 2)} = ${num(wave)} nm ahead. That is the wavelength.`],
        sense: `This is ${kind}. Atoms are a few tenths of a nanometer wide.`,
        proof: () => { const v = Math.sqrt(1 - 1 / gamma ** 2); return (nm / v) * (1 - v); },
      };
    }
    const k = r.pick([1.5, 2, 2.5, 3, 4, 5, 10]), kind = r.int(0, 2), g = r.pick([1000, 2000, 4000]), up = k ** (3 - kind);
    const [story, reason, turns] = ([
      [`A ring for electrons gets magnets that are ${k} times as strong, and electrons with ${k} times the γ, so that the circle stays the same`, `γ³ grows ${k} × ${k} × ${k} = ${num(k ** 3)} times. The circle is the same, so the turns per second are too.`, "The circle is just as wide and the speed is still nearly that of light, so there are as many turns a second as before."],
      [`In a ring the γ of the electrons is raised from ${num(g)} to ${num(g * k)}. The magnets stay as strong as they were, so the circle must grow`, `γ³ grows ${num(k ** 3)} times, and the turns per second fall to 1/${k}. That leaves ${num(k ** 3)} / ${k} = ${num(k * k)}.`, `With ${k} times the momentum in the same field the circle is ${k} times as wide, so there are ${k} times fewer turns a second.`],
      [`Electrons go around in a ring with γ = ${num(g)}. In one place the ring gets magnets that are ${k} times as strong. The γ stays the same`, `γ³ has not changed. But the path is bent ${k} times as sharply there, as in a circle with ${k} times as many turns a second.`, `A field ${k} times as strong bends the path into a part of a circle ${k} times smaller. Going around that one would take ${k} times less time.`],
    ] as const)[kind];
    return {
      question: `${story}. How many times higher do the frequencies in ${kind === 2 ? "the light from that place" : "the light"} reach?`,
      right: { value: up, why: reason },
      wrong: [
        { value: k ** 3 === up ? k * k : k ** 3, why: kind === 0 ? `You took ${k} only twice. The cone gives one factor, and the squeezing gives two more.` : kind === 1 ? `γ³ does grow that much. But the circle is wider now, and the electron comes around less often.` : "That would be right for a higher γ on the same circle. Here the γ is the same, and only the magnets have changed.", mistake: kind === 0 ? "power-left-out" : "stopped-early", work: [kind === 0 ? `${k}² = ${num(k * k)}` : `${k}³ = ${num(k ** 3)}`] },
        { value: kind === 2 ? 1 / k : k, why: kind === 2 ? "You divided. A sharper bend makes a shorter flash, and a shorter flash reaches to higher frequencies." : `You let the frequency grow in step with γ. The flash gets shorter with γ³.`, mistake: kind === 2 ? "upside-down" : "power-left-out", work: [kind === 2 ? `1 / ${k} = ${num(1 / k)}` : `${k} times γ, ${k} times the frequency`] },
        { value: kind === 0 ? k ** 4 : kind === 1 ? k ** 4 : k * k, why: kind === 2 ? "The field comes in once, through the size of the circle. The γ, which comes in with its power, is the same." : kind === 1 ? `You multiplied by ${k} for the wider circle. A wider circle means fewer turns a second.` : `You counted the stronger magnets as an extra factor. Together with the larger γ they only keep the circle as it was.`, mistake: kind === 1 ? "upside-down" : "power-left-out", work: [kind === 2 ? `${k}² = ${num(k * k)}` : `${num(k ** 3)} × ${k} = ${num(k ** 4)}`] },
      ],
      typed: { unit: "times", hint: "The top frequency is about γ³ × the turns per second. What happens to each of the two?" },
      solution: [`The highest frequencies go with γ³ × the turns per second. One factor γ comes from the narrow cone and two from the squeezed time.`, kind === 2 ? "The γ is the same, so γ³ is too." : `γ³ grows ${k}³ = ${num(k ** 3)} times.`, turns, `Together: ${kind === 0 ? `${num(k ** 3)} × 1` : kind === 1 ? `${num(k ** 3)} / ${k}` : `1 × ${k}`} = ${num(up)} times.`],
      sense: `Shorter flashes reach higher. Here the flash is ${num(up)} times shorter.`,
      // Another way: let the electron go around by the angle 1/γ, and work out how long you see that take. The size of the circle is γ / B.
      proof: () => { const g2 = kind === 2 ? g : g * k, B = kind === 1 ? 1 : k; return (flash(g) * g) / ((flash(g2) * g2) / B); },
    };
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const L = r.pick([1.5, 2, 2.5, 3, 4, 5]), [who, what, waves] = r.pick([["A chemist", "to see where the atoms sit in a protein", [0.1, 0.15, 0.2]], ["A museum", "to find out which metals are in an old paint", [0.05, 0.1, 0.2, 0.5]], ["A biologist", "to look into a whole cell", [1, 2, 2.5, 4]], ["An engineer", "to print very fine computer chips", [7, 10, 13.5]]] as const), wave = r.pick(waves), nm = L * 1e7, square = nm / (2 * wave), gamma = Math.sqrt(square), volts = r.chance(0.5), key = volts ? gamma * 0.511e-3 : gamma;
    return {
      question: `${who} wants light of ${wave} nm ${what}. The magnets at hand are weak ones that repeat every ${num(L)} cm, which is ${num(nm)} nm. ${volts ? "How many billion volts must the electrons have? Each γ of 1 costs 0.511 million volts." : "Which γ must the electrons have?"}`,
      right: { value: key, why: `From wavelength = L/(2γ²) follows γ² = L/(2 × wavelength) = ${num(square)}, so γ = ${num(gamma)}.${volts ? ` Times 0.511 million volts that is ${num(key)} billion.` : ""}` },
      wrong: [
        { value: key * Math.SQRT2, why: "The 2 got lost. Light gains only half of 1/γ² on the electron.", mistake: "stopped-early", work: [`γ² = ${num(nm)} / ${wave} = ${num(2 * square)}`, `γ = ${num(gamma * Math.SQRT2)}${volts ? `, or ${num(key * Math.SQRT2)} billion volts` : ""}`] },
        volts ? { value: gamma, why: "That is γ. The question asks for the volts that it takes.", mistake: "stopped-early", work: [`γ = √(${num(square)}) = ${num(gamma)}`] } : { value: square, why: "That is γ². The root is still missing.", mistake: "stopped-early", work: [`${num(nm)} / (2 × ${wave}) = ${num(square)}`] },
        volts ? { value: key * 1000, why: "That is the number of million volts. A thousand million make a billion.", mistake: "lost-units", work: [`${num(gamma)} × 0.511 = ${num(key * 1000)}`] } : { value: gamma / Math.SQRT2, why: "The 2 stands under the root, together with the wavelength. You divided by it after taking the root.", mistake: "power-left-out", work: [`√(${num(nm)} / ${wave}) = ${num(gamma * Math.SQRT2)}`, `${num(gamma * Math.SQRT2)} / 2 = ${num(gamma / Math.SQRT2)}`] },
      ],
      typed: { unit: volts ? "billion volts" : "", hint: "Start from wavelength = L/(2γ²) and set γ² free. Then take the root." },
      solution: ["The wave ahead is L/(2γ²) long. Set γ free: γ² = L/(2 × wavelength).", `γ² = ${num(nm)} / (2 × ${wave}) = ${num(square)}.`, `The root is γ = ${num(gamma)}.`, ...(volts ? [`At 0.511 million volts for each 1 of γ, that is ${num(gamma)} × 0.511 = ${num(key * 1000)} million volts, or ${num(key)} billion.`] : [])],
      sense: wave < 1 ? "Rings for hard X-rays work with a few billion volts, so with γ of a few thousand up to about 16,000." : "The longer the wave you want, the less energy the electrons need. The largest rings, for the shortest waves, go up to a γ of about 16,000.",
      proof: () => { const g = solve((q) => { const v = Math.sqrt(1 - 1 / (q * q)); return wave - (nm / v) * (1 - v); }, 100, 40000); return volts ? g * 0.511e-3 : g; },
    };
  }
  if (kind === 1) {
    const laser = r.pick([1064, 1000, 800, 532, 500, 10600]), gamma = r.pick([50, 60, 80, 100, 120, 150, 200, 250, 300, 500]), pm = (laser * 1000) / (4 * gamma ** 2);
    if (pm > 200) return null;
    return {
      question: `Here is a row of magnets that costs nothing: laser light of ${num(laser)} nm, which runs straight against a beam of electrons with γ = ${gamma}. The electrons shake once for each wave they meet. How long is the light they send straight ahead, in thousandths of a nanometer?`,
      right: { value: pm, why: `Electron and light run at each other, so a whole wave has passed after half a wavelength of way. That is like magnets that repeat every ${num(laser / 2)} nm: ${num(laser / 2)} / (2 × ${gamma}²) = ${num(pm / 1000)} nm.` },
      wrong: [
        { value: 2 * pm, why: "That would be right for magnets that stand still. These waves come to meet the electron, so it passes twice as many of them.", mistake: "own-numbers", work: [`${num(laser)} / (2 × ${gamma}²) = ${num((2 * pm) / 1000)} nm`] },
        { value: (laser * 1000) / (4 * gamma), why: "The γ comes in squared, as for magnets.", mistake: "power-left-out", work: [`${num(laser)} / (4 × ${gamma}) = ${num(laser / (4 * gamma))} nm`] },
        { value: pm / 1000, why: "That is in whole nanometers. The question asks for thousandths of a nanometer.", mistake: "lost-units", work: [`${num(laser)} / (4 × ${gamma}²) = ${num(pm / 1000)}`] },
      ],
      typed: { unit: "thousandths of a nm", hint: "How far does the electron fly from one crest to the next, when the crests run toward it at the same speed? That length takes the place of L." },
      solution: ["For magnets at rest the wave ahead is L/(2γ²), where L is how far the electron flies from one shake to the next.", `Here the crests run toward it, at the speed that it has itself, as good as c. They meet halfway, so L is half a wave: ${num(laser)} / 2 = ${num(laser / 2)} nm.`, `2γ² = 2 × ${gamma}² = ${num(2 * gamma ** 2)}, and ${num(laser / 2)} / ${by(2 * gamma ** 2)} = ${num(pm / 1000)} nm.`, `In thousandths of a nanometer that is ${num(pm)}.`],
      sense: "Ordinary laser light has turned into X-rays or gamma rays. This is really done, with a machine that fits into a large room instead of a big ring.",
      proof: () => { const v = Math.sqrt(1 - 1 / gamma ** 2), time = (laser * 1000) / (1 + v); return time * (1 - v); },
    };
  }
  const g = r.pick([1000, 3000, 4000, 5000, 6000, 8000, 10000, 12000, 16000]), R = r.pick([2, 3, 5, 8, 10, 12, 15, 20, 25, 40]), wave = (2 * Math.PI * R * 1e9) / g ** 3;
  if (wave > 200 || wave < 0.01) return null;
  return {
    question: `In the magnets of a ring the path of the electrons is a part of a circle ${R} meters in radius. They have γ = ${num(g)}. Take the flash to last 1/γ³ of a full turn, and the shortest wave in it to be as long as the way light goes in that time. How long is this wave, in nanometers?`,
    right: { value: wave, why: `A full turn is 2π × ${R} = ${num(2 * Math.PI * R)} m long, and light covers as much in that time. The flash is γ³ times shorter: ${num(wave)} nm.` },
    wrong: [
      { value: wave * g, why: "You divided by γ². There is one more factor: the narrow cone points at you for only 1/γ of the turn.", mistake: "power-left-out", work: [`${num(2 * Math.PI * R)} m / ${by(g ** 2)} = ${num(wave * g)} nm`] },
      { value: wave / (2 * Math.PI), why: `You took the radius for the way around. A full turn is 2π × ${R} m long.`, mistake: "stopped-early", work: [`${R} m / ${by(g ** 3)} = ${num(wave / (2 * Math.PI))} nm`] },
      { value: wave * 1000, why: "Three powers of ten got lost. One meter is a billion nanometers.", mistake: "lost-units", work: [`${num(2 * Math.PI * R)} × 10⁶ / ${by(g ** 3)} = ${num(wave * 1000)}`] },
    ],
    typed: { unit: "nm", hint: "How long is the way around once? Light covers that in one turn. The flash is γ³ times shorter." },
    solution: [`One full turn would be 2π × ${R} = ${num(2 * Math.PI * R)} m, and the electron is practically as fast as light. So a light wave as long as one turn is ${num(2 * Math.PI * R)} m long.`, "The cone is 1/γ wide, and what is sent in it arrives squeezed by about γ². So the flash is γ³ times shorter than a turn.", `γ³ = ${num(g ** 3)}. A flash holds waves down to about its own length: ${num(2 * Math.PI * R)} / ${by(g ** 3)} = ${num(wave * 1e-9)} m, or ${num(wave)} nm.`],
    sense: wave < 0.3 ? "Atoms are a few tenths of a nanometer wide, so such light can show where they sit." : wave < 10 ? "That is a soft X-ray." : "That is ultraviolet.",
    // Another way: compare the time of the flash with the one of the lesson, 3.41 m and γ = 2,000, whose light has 14 million turns a second times 8 billion.
    proof: () => ((RING * 1e9) / 8e9) * ((flash(g) * R) / (flash(2000) * 3.41)),
  };
};

const tellingLight = fromCases({
  1: [
    (r) => {
      const thing = r.pick(["The cloud left over from an exploded star", "A long thin jet that shoots out of a distant galaxy", "The glow around the heart of a galaxy", "A bright ring around a spinning neutron star"]);
      return {
        question: `${thing} sends light with a smooth spread of colors and no sharp ones. Turn a polarizing filter in front of the camera, and the picture gets brighter and darker. What makes this light?`,
        right: ["Fast electrons in a magnetic field", "The field bends them all in one plane, so the light is polarized. And each short flash holds a smooth spread of colors."],
        wrong: [["Atoms of a very hot gas", "Atoms in a hot gas have sharp colors of their own, and they shake in every direction. Here there is neither.", "looks-decide"], ["A very bright star that lies behind it", "Brightness does not make light polarized, and a star's light has dark lines in it.", "looks-decide"]],
        solution: ["First clue: no sharp colors. So the light does not come from atoms that each have their own.", "Second clue: it shakes mostly along one line. So whatever shakes there is guided along one direction.", "Electrons that circle in a magnetic field do both. They are pushed level with their circle, and they send short flashes with all colors in them."],
        sense: "The Crab Nebula was recognized in just this way in the 1950s.",
        because: "Electrons in a ring on the Earth can be watched while they do it, and their light has the same two marks: smooth in color and polarized.",
      };
    },
    (r) => {
      const [thing, wave] = r.pick([["A pink cloud between the stars", "656.3"], ["An old yellow street lamp", "589.3"], ["A thin blue flame", "431"], ["A glass tube in a shop sign", "640.2"]] as const);
      return {
        question: `${thing} sends light with a few sharp colors, one of them at ${wave} nm, and dark gaps between. A polarizing filter in any position lets the same amount through. What makes this light?`,
        right: ["Atoms or molecules of a hot gas", "Each kind of atom has its own sharp colors, and the many atoms shake in every direction."],
        wrong: [["Electrons that circle in a magnetic field", "They would send a smooth spread of colors, and their light would be polarized.", "looks-decide"], ["Electrons that crash into metal", "Such light has all colors up to a limit. It would not leave dark gaps.", "looks-decide"]],
        solution: ["Sharp colors with gaps between are the fingerprint of atoms or molecules.", "No change with the filter means that the light shakes in all directions alike.", "Many atoms, each shaking in its own direction and at its own sharp frequencies: that is a hot gas."],
        sense: "Every element has its own set of colors. So such light even tells what the gas is made of.",
        because: "Heat the same gas in a glass tube in the laboratory, and exactly the same colors appear.",
      };
    },
    (r) => {
      const place = r.pick(["A dentist takes an X-ray picture", "An airport scans a suitcase", "A hospital takes a picture of a broken arm", "A workshop checks a weld for cracks"]);
      return {
        question: `${place}. The X-rays come from a small tube in which electrons are fired into a block of tungsten. How does the light arise?`,
        right: ["The electrons are jerked aside and stopped", "Every jolt sends out light. Light comes from charges whose motion changes suddenly. This is braking light."],
        wrong: [["The metal gets so hot that it glows in X-rays", "It does get hot, but a metal that glows at 3,000 degrees sends visible light. X-rays would take millions of degrees.", "looks-decide"], ["The metal is radioactive and shines by itself", "Then it would shine all the time. Switch off the voltage, and the X-rays are gone.", "looks-decide"]],
        solution: ["Light is sent out when the motion of a charge changes.", "Close to the heavy nuclei in the metal the fast electrons are thrown aside and slowed down very suddenly.", "Each sudden jolt is a short flash, and short flashes contain X-rays. Its German name, bremsstrahlung, means braking radiation."],
        sense: "Switch off the voltage, and the X-rays end at once. Nothing in the tube glows on.",
        because: "The most energetic X-ray never has more energy than one electron brought along. That fits electrons giving up their motion, and not a hot glow.",
      };
    },
  ],
  2: [
    (r) => {
      const [thing, lines] = r.pick([["A galaxy", "the lines of hydrogen and calcium"], ["A quasar", "the lines of hydrogen"], ["A small faint galaxy", "the lines of hydrogen, sodium and calcium"]] as const), factor = r.pick(["1.05", "1.1", "1.2", "1.5"]);
      return {
        question: `In the light of ${thing.toLowerCase()} you find ${lines}. Each of them has ${factor} times the wavelength it has in the laboratory. What does this tell?`,
        right: ["It is moving away from us", "One and the same factor for every line is what motion does. The pattern is whole, only shifted."],
        wrong: [["It is cooler than others of its kind", "A cooler body is redder on the whole, but the lines of hydrogen stay where they are.", "looks-decide"], ["It is made of other elements than we know", "The pattern fits known elements perfectly, once it is shifted.", "looks-decide"], ["It is coming toward us", "Then the waves would be shorter, not longer.", "toward-and-away"]],
        solution: ["The lines are fingerprints: the pattern tells which elements are there.", `All of them are stretched by the same factor, ${factor}. No change of temperature does that.`, "Longer waves mean a lower frequency, as with a siren that drives away. So the source is moving away."],
        sense: "Nearly every distant galaxy shows this. For the farthest ones it is better to say that space itself has stretched on the way.",
        because: "The ratios between the lines are the same as in the laboratory. Only one common factor has come in, and one speed gives just one factor.",
      };
    },
    (r) => {
      const [color, cause] = r.pick([["much redder", "cooler"], ["much bluer", "hotter"]] as const);
      return {
        question: `One star looks ${color} than the Sun, and no dust lies in between. All its dark lines sit exactly at the wavelengths from the laboratory. What follows?`,
        right: [`It is ${cause} than the Sun`, "The glow tells the temperature. The place of the lines tells the motion, and they have not moved. So it is moving neither toward us nor away."],
        wrong: [[`It is ${color === "much redder" ? "flying away from us" : "coming toward us"}`, "Then every line would be shifted along with the color. They are in their places.", "looks-decide"], [`It is made of ${color === "much redder" ? "red" : "blue"} material`, "Stars glow because they are hot. The color of the glow goes with the temperature.", "looks-decide"]],
        solution: ["Where no dust is in the way, two things can change the color of a star: its temperature and its motion.", "Motion shifts the whole pattern, lines included. Here the lines are in their places, so there is no motion toward us or away.", `So the color comes from the glow itself. The star is ${cause} than the Sun.`],
        sense: "The shift of real stars nearby is less than one part in a thousand. You could never see it as a change of color.",
        because: "Imagine giving the Sun such a color by motion. It would take a good part of the speed of light, and the lines would sit far from their places.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE);
      return {
        question: `Electrons go around in a ring that lies flat, like a carousel. ${who} looks at the light level with the ring, through a polarizing filter. When is it brightest?`,
        right: ["When the filter lets light through that shakes level", "The electrons are pushed toward the middle of the ring, so level. The light shakes along that push."],
        wrong: [["When it lets light through that shakes up and down", "Nothing pushes the electrons up or down. The magnets bend them level with the ring.", "angle-turned"], ["It makes no difference", "That would be so for a hot gas, where the atoms shake in every direction. These electrons are all pushed in one plane.", "looks-decide"]],
        solution: ["The field of the light follows the sideways acceleration of the charge that you see.", "In a flat ring the acceleration always points toward the middle, so it lies level.", "So the light shakes level, and a filter that lets level shaking through shows the most."],
        sense: "Polarizing sunglasses are made to stop light that shakes level. With them on, the ring would look nearly dark, until you lay your head on your shoulder.",
        because: "Seen from the edge of the ring, the electron only moves from side to side and never up or down. No motion upward, no field upward.",
      };
    },
    (r) => {
      const [half, name] = r.pick([["the Crab Nebula", "a cloud"], ["a jet from a galaxy", "a jet"], ["the remains of an exploded star", "a cloud"]] as const);
      return {
        question: `You photograph ${half} through a polarizing filter, then turn the filter by 90° and take another picture. Some patches that were bright are dark now, and dark ones have become bright. What do you learn?`,
        right: ["The magnetic field points in different directions in different patches", "The light shakes across the field. Each patch is polarized along its own line, and the filter picks out one line at a time."],
        wrong: [["The patches changed their brightness while you turned the filter", `Such ${name} is light-years wide and does not change within minutes. And turn the filter back, and the old picture returns.`, "looks-decide"], ["The patches are at different temperatures", "Temperature changes the colors. It does not make the light shake along one line.", "looks-decide"]],
        solution: ["A filter lets through only what shakes along its own line.", "A patch that is bright with one setting and dark with the other sends light that shakes mostly along one line.", "Fast electrons are bent across the magnetic field, and their light shakes that way. So the picture is a map of the field, patch by patch."],
        sense: "This is how magnetic fields are mapped in places where no compass will ever be.",
        because: "If the field were the same everywhere, all patches would get dark together. They take turns, so the field must differ from patch to patch.",
      };
    },
    (r) => {
      const [volts, g] = r.pick([["3 billion", "nearly 6,000"], ["6 billion", "nearly 12,000"]] as const);
      return {
        question: `Electrons with ${volts} volts give brilliant X-rays in a ring. Protons with the same energy in the same ring give next to no light. Why?`,
        right: ["A proton is about 1,840 times as heavy, so its γ is far smaller", `Light of this kind needs a large γ. The electrons have ${g}, the protons only a few units.`],
        wrong: [["Protons are positive, and only negative charges send light", "Any charge whose motion changes sends light, whatever its sign.", "looks-decide"], ["Protons are not bent by magnets", "They are, only to the other side. And it takes a field of about the same strength, because the momentum is about the same.", "looks-decide"]],
        solution: ["γ is the energy counted in rest energies. An electron has 0.511 million volts of rest energy, a proton 938 million.", `So ${volts} volts mean a γ of ${g} for the electron, and only about ${volts.startsWith("3") ? "4" : "7"} for the proton.`, "The flash is about γ³ times shorter than a turn. With a small γ there is hardly any squeezing, no narrow beam and no X-rays."],
        sense: "That is why proton machines can go to thousands of billions of volts in a ring, while electrons lose too much energy there.",
        because: "Speed tells the same story. This proton lags behind light by one to three percent, and this electron only by some billionths.",
      };
    },
  ],
  3: [
    (r) => {
      const [years, name] = r.pick([["nearly a thousand years", "The Crab Nebula"], ["thousands of years", "A cloud around another neutron star"]] as const);
      return {
        question: `${name} shines with the light of fast electrons that circle in a magnetic field. The fastest ones send away their energy within a few years. The star blew up ${years} ago, and the cloud still shines. What follows?`,
        right: ["Something in the cloud keeps supplying new fast electrons", "Without a supply the glow would have died out long ago. The spinning neutron star in the middle is that supply."],
        wrong: [["Nothing. In empty space electrons can circle for ever, as planets do", "A planet sends no light. A charge that is bent does, and the light takes energy along. In rings on the Earth electrons need a push on every turn.", "looks-decide"], ["We only see light that was sent soon after the explosion", "That light has long passed us by. What arrives now set out later, just as long ago as it needed for the trip.", "seen-when-sent"]],
        solution: ["The light carries energy, and it must come from somewhere: from the motion of the electrons.", "The more energy an electron has, the faster it loses it. The fastest are done after a few years.", "The cloud is much older than that. So new fast electrons must still be made. The neutron star turns more and more slowly, and the energy it loses matches the glow."],
        sense: "The Crab's star turns 30 times a second and gets a little slower each day. That pays the bill.",
        because: "Do the accounts: what the cloud shines away each second is about what the slowing star loses each second.",
      };
    },
    (r) => {
      const kv = r.pick([30, 60, 100, 120]);
      return {
        question: `Electrons pushed by ${kv} thousand volts hit a block of metal. The X-rays have a smooth spread with a sudden end, and two sharp peaks stand on it. You raise the voltage a little. The end moves, the peaks stay in place. Why?`,
        right: ["The end belongs to the electrons, the peaks to the metal", "No jolt can give more energy than the electron has. The peaks are sharp colors of the atoms of the metal."],
        wrong: [["The end belongs to the metal, the peaks to the electrons", "Then the peaks would move with the voltage, and it is the end that moves.", "looks-decide"], ["Both belong to the electrons, but the peaks react more slowly", "They do not move however long you wait. Change the metal, and they do.", "looks-decide"]],
        solution: ["A smooth spread is the mark of jolted electrons: every jolt is different.", `The hardest jolt takes all the energy of one electron in a single photon. That is ${kv} thousand electronvolts, and it goes up with the voltage.`, "Sharp colors are the mark of atoms. An electron of the metal is knocked out, and another falls into its place. Once the voltage is high enough for that, it has no more say in where the peaks are."],
        sense: "The same two marks again, now in X-rays: smooth from free charges, sharp from atoms.",
        because: "Put in another metal and leave the voltage alone. Now the peaks jump to new places, and the end stays where it was.",
      };
    },
    {
      question: "The same electrons first run through one single bending magnet, then through a row of 100 weak magnets that point up and down in turn. The first gives a smooth spread of colors, the second nearly one pure color. How can the same electrons do both?",
      right: ["One jerk makes a short flash, 100 equal jerks make a wave", "A single flash holds all colors. What repeats evenly has one frequency. The light runs ahead of the electron by the same small bit in every period."],
      wrong: [["The weak magnets slow the electrons down until only one color is left", "Their speed hardly changes. What changes is how often, and how evenly, they are shaken.", "looks-decide"], ["The row of magnets filters out all the other colors", "Magnets do not swallow light. The other colors are never made, because the equal flashes cancel there.", "looks-decide"]],
      solution: ["In one bend the light points at you for an instant. A short flash contains a wide spread of colors.", "In the row the electron weaves gently, so its light keeps pointing at you, and it is shaken 100 times at equal distances.", "In each period L the light gains L/(2γ²) on the electron. So the crests follow each other at this distance, 100 of them in a row: a long pure wave."],
      sense: "The more periods, the purer the color. With 100 of them it is sharp to about one part in a hundred.",
      because: "It is the grating the other way around. There many equal copies side by side make a color pure, and here many equal copies one after another.",
    },
    (r) => {
      const slow = r.pick(["violet light", "green light", "red light"]);
      return {
        question: `Level with an electron ring you measure hard X-rays and also ${slow}. Now you raise your detector a small step above the plane of the ring. What happens?`,
        right: [`The X-rays fade first, the ${slow} only later`, "The fastest waves come from the moment when the electron comes almost exactly at you, and above the plane it never does."],
        wrong: [["Both fade alike, because they come from the same electrons", "They come from the same electrons but from different parts of the flash. The sharpest part is lost first.", "looks-decide"], [`The ${slow} fades first, because it is weaker`, "How weak it is does not matter. What matters is how flat its beam is, and slower waves have the thicker beam.", "looks-decide"]],
        solution: ["Fast waves need a very sharp jerk. That comes only from the tip of the curve you see, where the electron runs straight at you.", "From a little above, the electron never runs exactly at you, and the tip is rounded off.", "The slow waves do not need the tip. So their beam is thicker, and the X-rays stay in a thin sheet level with the ring."],
        sense: "Eight times the frequency has a beam about half as thick.",
        because: "Seen from an angle θ above the plane, in radians, the flash lasts at least about θ³ of a turn. Waves that are much faster than that do not fit into it. So the faster the wave, the smaller the angle at which it is lost.",
      };
    },
    {
      question: "A gas in the lab sends a sharp yellow line. A double star sends the same line, but in its light it is split in two. Each part swings to and fro around the old place once in 4 days, always opposite to the other. What is going on?",
      right: ["Two stars go around each other, each with its own line", "While one star comes toward us, the other goes away. So one line is shifted to the blue and the other to the red. Half a turn later they have changed places."],
      wrong: [["The gas in the star changes its temperature every 4 days", "Temperature changes how strong a line is, not where it is.", "looks-decide"], ["The star has two elements that take turns", "The line belongs to one element. Two elements would have two different patterns, and those would not drift.", "looks-decide"], ["Nothing moves, or the light would also get brighter and darker", "Motion shows in the place of the lines, whether or not the brightness changes.", "looks-decide"]],
      solution: ["A line has its fixed place for atoms at rest. If it has moved, the atoms are moving toward us or away.", "Two parts mean two groups of atoms with different speeds, one star each.", "Each part needs 4 days to swing to and fro, so that is the time for one trip around. When both cross our line of sight, neither one comes nearer, and the two parts meet."],
      sense: "Thousands of double stars are known only from this. In the telescope they are one single point.",
      because: "When the two parts are farthest apart, one has gone to the red as far as the other to the blue. That is just what two equal stars on one circle would give.",
    },
    (r) => {
      const thing = r.pick(["the Sun", "Jupiter", "a distant galaxy"]);
      return {
        question: `You look at the light from the middle of ${thing} and from its two edges. Compared with the middle, all lines from the left edge sit a little to the blue. Those from the right edge sit just as much to the red. What does this show?`,
        right: ["It turns around itself, with the left edge coming toward us", "In the middle the surface moves across our line of sight, so the crests there are not crowded. At the edges they are, one way and the other."],
        wrong: [["The left edge is hotter than the right one", "Heat changes the glow, not the place of the lines.", "looks-decide"], ["All of it is moving to the left", "Moving to the side brings it neither nearer nor farther. And then every part of it would show the same shift.", "angle-turned"], ["It turns around itself, with the left edge going away from us", "What goes away is shifted to the red, and the left edge is shifted to the blue.", "toward-and-away"]],
        solution: ["A line shifted to the blue means that this part of the surface comes toward us, and to the red that it goes away.", "One edge comes and the other goes, with the middle in between: that is something that turns.", "In the middle the motion is across our line of sight, and cos 90° = 0. So nothing crowds the crests there."],
        sense: "The edges of the Sun move at only 2 km/s. That shifts a line by less than one part in a hundred thousand, and still it was measured long ago.",
        because: "If all of it only moved along, both edges would shift alike. Here the shift changes its sign from edge to edge, as the speed does on a turning wheel.",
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
      question: `${thing} flies straight ${way} you at ${v} of light speed. ${start}, measured ${cloud ? "by someone who flies along with it" : "on board"}. What ${wave ? "wavelength" : "frequency"} do you receive, in ${unit}?`,
      right: { value, why: `The frequency changes by √(1 − ${v}²) / (1 ${near ? "−" : "+"} ${v}) = ${num(root, 5)} / ${num(bracket)} = ${num(up, 5)}. ${wave ? `The wavelength changes the other way around: ${num(first)} / ${num(up, 5)}` : `${first} × ${num(up, 5)}`} = ${num(value)} ${unit}.` },
      wrong: [
        { value: first / change, why: wave ? `You used the factor of the frequency for the wavelength. ${near ? "Coming toward you the waves get shorter" : "Going away the waves get longer"}.` : `The factor belongs to a source that ${near ? "goes away" : "comes toward you"}. ${near ? "Coming, the crests are crowded and more arrive each second" : "Going away, fewer crests arrive each second"}.`, mistake: wave ? "wave-or-frequency" : "toward-and-away", work: [`${num(first)} ${wave ? "×" : "/"} ${num(up, 5)} = ${num(first / change)} ${unit}`] },
        { value: wave ? first * bracket : first / bracket, why: "That is right for the crests, as it would be for sound. The source is also a moving clock, and it runs slow.", mistake: "one-effect-only", work: [`${num(first)} ${wave ? "×" : "/"} ${num(bracket)} = ${num(wave ? first * bracket : first / bracket)} ${unit}`] },
        { value: wave ? first / root : first * root, why: `That is only the slow clock. The crests are also ${near ? "crowded" : "drawn apart"}, because the source moves.`, mistake: "one-effect-only", work: [`√(1 − ${v}²) = ${num(root, 5)}`, `${num(first)} ${wave ? "/" : "×"} ${num(root, 5)} = ${num(wave ? first / root : first * root)} ${unit}`] },
        { value: first * (1 + (near === wave ? -v : v)), why: "A shift by the share v/c is right only for slow things.", mistake: "slow-rule-fast", work: [`${num(first)} × (1 ${near === wave ? "−" : "+"} ${v}) = ${num(first * (1 + (near === wave ? -v : v)))} ${unit}`] },
      ],
      typed: { unit, hint: `Two factors: the slow clock √(1 − v²/c²), and the ${near ? "crowded" : "thinned out"} crests, 1/(1 ${near ? "−" : "+"} v/c).${wave ? " A higher frequency means a shorter wave." : ""}` },
      solution: [`First the crests. Each one starts ${near ? "nearer" : "farther away"} than the last, so they arrive ${num(bracket)} times as far apart as they were sent.`, `Then the clock. ${cloud ? "The shaking charges in the cloud are clocks that run" : "The lamp on board is a clock that runs"} slow by √(1 − ${v}²) = ${num(root, 5)}.`, `Together the frequency changes by ${num(root, 5)} / ${num(bracket)} = ${num(up, 5)}.`, wave ? `The wavelength goes the other way: ${num(first)} / ${num(up, 5)} = ${num(value)} ${unit}.` : `${num(first)} × ${num(up, 5)} = ${num(value)} ${unit}.`],
      sense: near ? `Coming toward you means a higher frequency and ${wave ? "a shorter wave. It is shorter" : "shorter waves. It is higher"}.` : `Going away means a lower frequency and ${wave ? "a longer wave. It is longer" : "longer waves. It is lower"}.`,
      proof: () => (wave ? first / counted(near ? v : -v) : first * counted(near ? v : -v)),
    };
  }
  if (level === 2) {
    if (r.chance(0.65)) {
      const near = r.chance(0.3), v0 = near ? r.pick([0.15, 0.2, 0.25, 0.3, 0.4, 0.5]) : r.pick([0.15, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.75, 0.8, 0.9]);
      const [lamp, sent] = r.pick([["the red line of hydrogen", 656], ["the yellow line of sodium", 589], ["the blue-green line of hydrogen", 486], ["a violet line of calcium", 393]] as const), got = Math.round(sent * Math.sqrt(near ? (1 - v0) / (1 + v0) : (1 + v0) / (1 - v0)));
      const R = round(near ? sent / got : got / sent, 4), sq = round(R * R, 4), v = (sq - 1) / (sq + 1), thing = near ? r.pick(["A jet of gas from a double star", "A cloud thrown out by an exploding star"]) : r.pick(["A distant galaxy", "A quasar", "A jet of gas from a double star"]);
      return {
        question: `In the light of ${thing.toLowerCase()} you find ${lamp} at ${num(got)} nm. In the laboratory it is at ${sent} nm. How fast does ${thing.includes("jet") ? "the jet" : thing.includes("cloud") ? "the cloud" : `the ${thing.split(" ").at(-1)}`} ${near ? "come toward us" : "move away"}, in percent of light speed? Take it as plain motion, straight ${near ? "at" : "away from"} us.`,
        right: { value: 100 * v, why: `${near ? `The laboratory wave is ${num(R, 4)} times as long as the one you receive` : `The wave has become ${num(R, 4)} times as long`}. The square of this is ${num(sq, 4)}, and v/c = (${num(sq, 4)} − 1) / (${num(sq, 4)} + 1) = ${num(v)}.` },
        wrong: [
          { value: 100 * Math.abs(got - sent) / sent, why: "You took the change of the wavelength as v/c. That is the rule for slow things.", mistake: "slow-rule-fast", work: [`${num(Math.abs(got - sent))} / ${sent} = ${num(Math.abs(got - sent) / sent)}`] },
          { value: (100 * (R - 1)) / (R + 1), why: "The square is missing. In the formula (1 + v/c)/(1 − v/c) stands under a root, so the ratio has to be squared first.", mistake: "power-left-out", work: [`(${num(R, 4)} − 1) / (${num(R, 4)} + 1) = ${num((R - 1) / (R + 1))}`] },
          { value: 100 * (1 - 1 / R), why: "You compared the change with the longer wave. For sound such a rule would do, because there only the crests count. Light has the slow clock on top of that.", mistake: "one-effect-only", work: [`1 − 1/${num(R, 4)} = ${num(1 - 1 / R)}`] },
        ],
        typed: { unit: "%", hint: "Ratio of the two wavelengths, then square it. That is (1 + v/c)/(1 − v/c)." },
        solution: [`The waves are ${near ? "shorter" : "longer"} by the factor ${near ? `${sent} / ${num(got)}` : `${num(got)} / ${sent}`} = ${num(R, 4)}.`, `That factor is the root of (1 + v/c)/(1 − v/c). Square both sides: (1 + v/c)/(1 − v/c) = ${num(R, 4)}² = ${num(sq, 4)}.`, `Multiply by the bottom: 1 + v/c = ${num(sq, 4)} − ${num(sq, 4)} v/c. Collect: ${num(sq + 1, 5)} v/c = ${num(sq - 1, 4)}.`, `v/c = ${num(v)}, so ${num(100 * v)}% of light speed.`],
        sense: near ? "The waves are shorter, so it does come toward us. Real jets with a quarter of light speed are known." : "However long the waves get, this formula never gives more than 100%.",
        proof: () => 100 * solve((s) => counted(near ? s : -s) - sent / got, 0.001, 0.995),
      };
    }
    const lines = [["the red line of hydrogen", 656.3], ["the yellow line of sodium", 589.3], ["a line of iron", 527], ["a violet line of calcium", 393.4]] as const, [lamp, wave] = r.pick(lines), shift = r.pick([0.02, 0.03, 0.04, 0.05, 0.06, 0.08, 0.1, 0.12, 0.15, 0.2, 0.25, 0.3]), red = r.chance(0.5), v = (3e5 * shift) / wave;
    return {
      question: `In the light of a star near us ${lamp}, ${wave} nm in the laboratory, is shifted by ${shift} nm to the ${red ? "red" : "blue"}. How fast does the star ${red ? "move away from" : "come toward"} us, in km/s? Light goes 300,000 km/s.`,
      right: { value: v, why: `The shift is ${shift} / ${wave} = ${num(shift / wave, 4)} of the wavelength. So small a share is v/c itself: ${num(shift / wave, 4)} × 300,000 = ${num(v)} km/s.` },
      wrong: [
        { value: 3e5 * shift, why: `You used the ${shift} nanometers themselves. What counts is the share of the whole wave.`, mistake: "fixed-not-share", work: [`${shift} × 300,000 = ${num(3e5 * shift)}`] },
        { value: shift / wave, why: "That is the speed as a share of light speed. The question asks for km/s.", mistake: "stopped-early", work: [`${shift} / ${wave} = ${num(shift / wave, 4)}`] },
        { value: v * 1000, why: "That is the speed in meters per second.", mistake: "lost-units", work: [`${num(shift / wave, 4)} × 300,000,000 = ${num(v * 1000)}`] },
      ],
      typed: { unit: "km/s", hint: "This is slow next to light. Then the share by which the wave changes is v/c." },
      solution: [`Take the shift as a share of the wave: ${shift} / ${wave} = ${num(shift / wave, 4)}.`, "The star is far slower than light. Then the roots are as good as 1, and the share is v/c.", `v = ${num(shift / wave, 4)} × 300,000 = ${num(v)} km/s.`],
      sense: "Stars near us move at some tens of km/s compared with the Sun, a few of them at more than a hundred. No eye could see so small a change of color.",
      proof: () => 3e5 * solve((s) => 1 / counted(-s) - 1 - shift / wave, 1e-7, 0.01),
    };
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const [d, name] = r.pick([[60, "60°"], [90, "90°"], [120, "120°"], [45, "45°"], [30, "30°"], [135, "135°"], [150, "150°"]] as const), v = r.pick([0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9]), c0 = cos(d), root = Math.sqrt(1 - v * v), bracket = 1 - v * c0, f = root / bracket, first = r.pick([100, 200, 400, 500]);
    return {
      question: `A probe passes at some distance at ${v} of light speed and sends radio at ${first} MHz, measured on board. When the waves that you now receive set out, its motion made an angle of ${name} with the direction to you, and cos ${name} = ${num(c0, 4)}. What frequency do you receive, in MHz?`,
      right: { value: first * f, why: `The slow clock gives ${num(root, 4)}. The crests are met with 1 − v cos θ = ${num(bracket, 4)}. So ${first} × ${num(root, 4)} / ${num(bracket, 4)} = ${num(first * f)} MHz.` },
      wrong: [
        { value: first / bracket, why: d === 90 ? "At 90° the crests are not crowded, that is right. But the clock on board still runs slow." : "The crests are right, but the slow clock is missing.", mistake: "one-effect-only", work: [d === 90 ? "Neither nearer nor farther, so no change" : `${first} / ${num(bracket, 4)} = ${num(first / bracket)}`] },
        { value: (first * root) / (1 - v), why: "You let the whole speed crowd the crests. Only the part that points toward you does, v cos θ.", mistake: "angle-turned", work: [`${first} × ${num(root, 4)} / (1 − ${v}) = ${num((first * root) / (1 - v))}`] },
        { value: (first * root) / (1 + v * c0), why: `Check the sign. ${c0 < 0 ? "Beyond 90° the probe goes away from you, and the cosine is below zero" : "Below 90° the probe still comes nearer"}.`, mistake: "toward-and-away", work: [`${first} × ${num(root, 4)} / (1 + ${v} × ${inside(c0, 4)}) = ${num((first * root) / (1 + v * c0))}`] },
        { value: first * root, why: "That is the slow clock alone. The crests are crowded or thinned out as well.", mistake: "one-effect-only", work: [`${first} × ${num(root, 4)} = ${num(first * root)}`] },
      ],
      typed: { unit: "MHz", hint: "f = f₀ √(1 − v²)/(1 − v cos θ). Which part of the speed points toward you?" },
      solution: [`Which part of the motion points toward you? v cos θ = ${v} × ${inside(c0, 4)} = ${num(v * c0, 4)}.${c0 < 0 ? " The minus says that it goes away." : ""}`, d === 90 ? "So the crests are neither crowded nor drawn apart." : `So the crests arrive 1 − ${inside(v * c0, 4)} = ${num(bracket, 4)} times as far apart as they were sent.`, `The clock on board runs slow by √(1 − ${v}²) = ${num(root, 4)}, whatever the direction.`, `Together: ${first} × ${num(root, 4)} / ${num(bracket, 4)} = ${num(first * f)} MHz.`],
      sense: d === 90 ? "Sound from the side has no shift at all. This one comes from the slow clock alone." : c0 < 0 ? "It is on its way out and its clock is slow, so both effects lower the frequency." : f > 1 ? "The probe still comes nearer, and this wins over the slow clock." : "The probe still comes nearer, and yet the frequency is lower: here the slow clock wins.",
      proof: () => first * counted(v, c0),
    };
  }
  if (kind === 1) {
    const v = r.pick([15, 20, 25, 30, 35, 40, 50, 60, 80]), GHz = r.pick([10.5, 24, 24.15, 34, 35, 77]), beat = (2 * v * GHz * 1e9) / C, near = r.chance(0.7), what = v > 45 ? r.pick(["a train", "a race car"]) : r.pick(["a car", "a truck", "a motorcycle"]);
    return {
      question: `A police radar sends waves of ${GHz} GHz (that is ${GHz} billion a second) straight at ${what} that ${near ? "comes nearer" : "drives away"} at ${v} m/s. By how many hertz does the frequency of the echo differ from the one sent? Take c = 300 million m/s.`,
      right: { value: beat, why: `The wave is shifted by the share v/c when it meets the vehicle, and once more when it leaves it. 2 × ${v} / (3 × 10⁸) of ${GHz} GHz is ${num(beat)} Hz.` },
      wrong: [
        { value: beat / 2, why: "That is the shift on arrival. The echo then comes from a moving source, and that shifts it again by as much.", mistake: "way-back", work: [`${v} / (3 × 10⁸) × ${GHz} × 10⁹ = ${num(beat / 2)}`] },
        { value: beat / 1000, why: "Three powers of ten got lost. One gigahertz is a billion hertz, 10⁹.", mistake: "lost-units", work: [`2 × ${v} / (3 × 10⁸) × ${GHz} × 10⁶ = ${num(beat / 1000)}`] },
        { value: beat * 3.6, why: "You turned the speed into km/h first. With c in meters per second, the speed must be in meters per second too.", mistake: "lost-units", work: [`${v} m/s = ${num(v * 3.6)} km/h`, `2 × ${num(v * 3.6)} / (3 × 10⁸) × ${GHz} × 10⁹ = ${num(beat * 3.6)}`] },
      ],
      typed: { unit: "Hz", hint: "How often is the wave shifted on its trip out and back? At this speed each shift is the share v/c." },
      solution: [`Compared with light ${v} m/s is slow, so each shift is the share v/c = ${v} / (3 × 10⁸) = ${num(v / C, 4)}.`, "The vehicle runs into the waves, or away from them: first shift. It sends them back while it moves: second shift.", `Together 2 × ${num(v / C, 4)} × (${GHz} × 10⁹) = ${num(beat)} Hz.`],
      sense: `Out of ${GHz} billion that is nothing. But add the echo to the wave that was sent, and the two beat ${num(beat)} times a second, which is easy to count.`,
      // Another way: in one second the way out and back changes by 2 v. That many waves more or fewer fit into it.
      proof: () => { const wave = C / (GHz * 1e9), before = (2 * 100) / wave, after = (2 * (100 - v)) / wave; return before - after; },
    };
  }
  const v = r.pick([0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 0.95, 0.96]), root = Math.sqrt(1 - v * v), c0 = (1 - root) / v, theta = angle(c0), thing = r.pick(["A lamp", "A radio probe", "A glowing cloud", "A fast atom that shines"]);
  return {
    question: `${thing} flies past you at ${v} of light speed. While it comes its light is shifted to the blue, and when it has gone it is shifted to the red. For light that set out at one certain angle there is no shift at all. How large is this angle between its motion and the direction to you, in degrees?`,
    right: { value: theta, why: `No shift means √(1 − v²) = 1 − v cos θ. So cos θ = (1 − ${num(root, 5)}) / ${v} = ${num(c0)}, and θ = ${num(theta)}°.` },
    wrong: [
      { value: 90, why: "At 90° the crests are not crowded, but the slow clock is still there. The light is already too red.", mistake: "one-effect-only", work: ["Neither nearer nor farther, so no shift"] },
      { value: angle(root), why: "That is the angle whose cosine is the root. The balance between crowding and slow clock is 1 − v cos θ = √(1 − v²).", mistake: "stopped-early", work: [`cos θ = ${num(root, 5)}`, `θ = ${num(angle(root))}°`] },
      { value: 180 - theta, why: "There the lamp is on its way out, and both effects make the light redder.", mistake: "toward-and-away", work: [`cos θ = −${num(c0)}`, `θ = ${num(180 - theta)}°`] },
    ],
    typed: { unit: "°", hint: "The crowding must make up for the slow clock exactly: set √(1 − v²)/(1 − v cos θ) equal to 1." },
    solution: ["The frequency you see is f₀ √(1 − v²)/(1 − v cos θ). No shift means that the fraction is 1.", `So 1 − v cos θ = √(1 − ${v}²) = ${num(root, 5)}.`, `Then v cos θ = 1 − ${num(root, 5)} = ${num(1 - round(root, 5), 5)}, and cos θ = ${num(1 - round(root, 5), 5)} / ${v} = ${num(c0)}.`, `The angle with this cosine is ${num(theta)}°.`],
    sense: "It has to be less than 90°: the lamp must still come a little nearer to make up for its slow clock.",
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
      const T = r.pick([2, 4, 6, 8]), wave = 1.5 * T * T, run = 1.5 * T, along = r.chance(0.6), [who, speeds] = r.pick([["You swim", [1]], ["A rowing boat goes", [1, 1.5, 2]], ["A sailing boat goes", [2, 3, 4, 5]], ["A small ferry goes", [3, 4, 5, 6]], ["A motorboat goes", [5, 6, 7.5, 8, 9]]] as const), u = r.pick(speeds), t = r.pick([24, 30, 48, 60, 72, 90, 120, 180, 240]);
      const still = t / T, moved = (u * t) / wave, N = along ? still - moved : still + moved, you = who === "You swim", waves = many(moved, "wavelength");
      if (u >= run || !Number.isInteger(N) || !Number.isInteger(moved) || moved < 1) return null;
      return {
        question: `Even waves run past a pier. A crest arrives every ${T} seconds, and from crest to crest it is ${num(wave)} meters. ${who} ${along ? "with" : "against"} the waves at ${u} m/s for ${t} seconds. How many crests pass?`,
        right: { value: N, why: `${num(still)} crests pass the pier in ${t} seconds. ${you ? "You cover" : "The boat covers"} ${num(u * t)} m on the way, ${waves}, so it is that many ${along ? "fewer" : "more"}: ${num(N)}.` },
        wrong: [
          { value: still, why: "That is what someone on the pier counts. Whoever moves meets the crests at another rate.", mistake: "own-numbers", work: [`${t} / ${T} = ${num(still)}`] },
          { value: along ? still + moved : still - moved, why: `${along ? "Going along with the waves you meet fewer of them" : "Going against the waves you meet more of them"}, not ${along ? "more" : "fewer"}.`, mistake: "toward-and-away", work: [`${num(still)} ${along ? "+" : "−"} ${num(moved)} = ${num(along ? still + moved : still - moved)}`] },
          { value: moved, why: "That is how many wavelengths lie on the way. The waves run as well while you move.", mistake: "one-effect-only", work: [`${u} × ${t} / ${num(wave)} = ${num(moved)}`] },
        ].filter((w) => w.value > 0),
        typed: { unit: "crests", hint: "First, how many would pass if nobody moved? Then, how many wavelengths lie between the start and the end?" },
        solution: [`At the pier ${t} / ${T} = ${num(still)} crests pass in ${t} seconds.`, `But ${you ? "you are" : "the boat is"} not at the pier any more. The way covered is ${u} × ${t} = ${num(u * t)} m, and ${num(u * t)} / ${num(wave)} makes ${waves}.`, `${along ? `Those crests have not caught up with ${you ? "you" : "the boat"} yet` : `${you ? "You have" : "The boat has"} met those on top of the others`}: ${num(still)} ${along ? "−" : "+"} ${num(moved)} = ${num(N)}.`],
        sense: along ? `The waves run at ${num(run)} m/s. At that speed you would stay on one crest, and the count would be zero.` : "Driving into the waves is bumpier. Every boat owner knows it.",
        proof: () => passing(t, along ? u * t : -u * t, (s, x) => s / T - x / wave),
      };
    }
    const MHz = r.pick([50, 100, 150, 200, 300]), wave = 300 / MHz, t = r.pick([0.2, 0.4, 0.5, 1, 2]), x = r.pick([30, 60, 90, 120, 150, 180, 240, 300]), still = MHz * t, moved = x / wave, N = still - moved;
    if (N < 1 || x >= 300 * t) return null;
    return {
      question: `A radio wave of ${MHz} MHz has a wavelength of ${num(wave)} m. It runs past buoy A, and on past buoy B, ${x} m farther along. A very fast spaceship passes A, and ${t} ${t === 1 ? "millionth" : "millionths"} of a second later, by the clocks on the buoys, it passes B. How many crests go through the ship in between?`,
      right: { value: N, why: `In ${t} ${t === 1 ? "millionth" : "millionths"} of a second ${num(still)} crests pass buoy A. The ship ends ${x} m farther on, which is ${many(moved, "wavelength")}, so ${num(still)} − ${num(moved)} = ${num(N)}.` },
      wrong: [
        { value: still, why: "That many pass someone who stays at A. The ship has moved on with the wave.", mistake: "own-numbers", work: [`${MHz} × ${t} = ${num(still)}`] },
        { value: still + moved, why: "The ship runs along with the wave, so fewer crests overtake it, not more.", mistake: "toward-and-away", work: [`${num(still)} + ${num(moved)} = ${num(still + moved)}`] },
        { value: moved, why: "That is how many wavelengths lie between the buoys. The wave has run on during that time.", mistake: "one-effect-only", work: [`${x} / ${num(wave)} = ${num(moved)}`] },
      ],
      typed: { unit: "crests", hint: "The count is frequency × time − distance / wavelength. One MHz is one crest in a millionth of a second." },
      solution: [`${MHz} MHz means ${MHz} crests in each millionth of a second. In ${t} ${t === 1 ? "millionth" : "millionths"} that makes ${num(still)} at buoy A.`, `Buoy B lies ${x} m farther on, and ${x} / ${num(wave)} makes ${many(moved, "wavelength")}. So many crests have not reached the ship yet.`, `The ship meets ${num(still)} − ${num(moved)} = ${many(N, "crest")}.`],
      sense: "A fast ship needs relativity for its own clock. The count needs none: people in the ship count the same crests.",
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
      question: `Measured so that c = 1, ${light ? `a light wave has ω = ${w} and k = ${k}` : `a wave has ω = ${w} and k = ${k}`}. ${r.pick(PEOPLE)} flies ${along ? "along with" : "against"} the wave at ${v} of light speed. The root √(1 − v²) is ${root}. What is the ${what} on board?`,
      right: { text: num(value), value, why: `The ${what} = (${sym} ${along ? "−" : "+"} v ${sym === "ω" ? "k" : "ω"})/√(1 − v²) = (${own} ${along ? "−" : "+"} ${num(v * other)}) / ${root} = ${num(value)}.` },
      wrong: [
        { text: num((own + s * other) / root), value: (own + s * other) / root, why: `The sign belongs to someone who flies ${along ? "against" : "along with"} the wave.`, mistake: "toward-and-away", work: [`(${own} ${along ? "+" : "−"} ${num(v * other)}) / ${root} = ${num((own + s * other) / root)}`] },
        { text: num(top), value: top, why: "That counts the crests met on the way, but by your clock and your ruler. On board both are different, and that is what the root is for.", mistake: "one-effect-only", work: [`${own} ${along ? "−" : "+"} ${v} × ${other} = ${num(top)}`] },
        { text: num(own), value: own, why: `The number ${sym} is not a label that sticks to the wave. How many crests you meet, and how far apart you find them, depends on how you move.`, mistake: "own-numbers", work: ["Same wave, same number"] },
      ],
      solution: [`${sym === "ω" ? "Just as time mixes with place, ω mixes with k" : "Just as place mixes with time, k mixes with ω"}: ${what} = (${sym} − v ${sym === "ω" ? "k" : "ω"})/√(1 − v²).`, ...(along ? [] : ["This holds for someone who moves along with the wave. Flying against it, v is negative, and the minus becomes a plus."]), `The top is ${own} ${along ? "−" : "+"} ${v} × ${other} = ${num(top)}.`, `Divide by the root: ${num(top)} / ${root} = ${num(value)}.${value < 0 ? " Below zero means that on board the crests run the other way." : ""}`],
      sense: light ? "For light the new k comes out equal to the new ω. So the wave still runs at speed 1 for everyone." : `Check with ω² − k², which is ${num(w * w - k * k)} before. The new pair gives ${num(w * w - k * k)} again.`,
      // Another way: take the snap of a finger on board, and another one second later or one meter farther along on board. Find both on your clocks and rulers, and count the wave between them.
      proof: () => { const [t1, x1] = wantK ? [0, 1] : [1, 0], g = 1 / Math.sqrt(1 - v * v), t = g * (t1 + s * x1), x = g * (x1 + s * t1); return (w * t - k * x) * (wantK ? -1 : 1); },
    };
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const [m, pairs] = r.pick([[12, [[13, 5], [15, 9], [20, 16], [37, 35]]], [24, [[25, 7], [26, 10], [30, 18], [40, 32], [51, 45]]], [15, [[17, 8], [25, 20], [39, 36]]], [8, [[10, 6], [17, 15]]], [20, [[25, 15], [29, 21], [52, 48], [101, 99]]], [9, [[15, 12], [41, 40]]], [40, [[41, 9], [50, 30], [58, 42], [85, 75]]], [60, [[61, 11], [65, 25], [68, 32], [75, 45], [87, 63], [100, 80]]]] as const), [a, b] = r.some<readonly [number, number]>(pairs, 2), who = r.pick(PEOPLE);
    return {
      question: `Measured so that c = 1, you find ω = ${a[0]} and k = ${a[1]} for a certain wave. ${who} flies past, and finds k = ${b[1]} for the same wave. Which ω does ${who} find?`,
      right: { value: b[0], why: `ω and k mix like t and x, so ω² − k² is the same for everyone, as t² − x² is. Here it is ${a[0]}² − ${a[1]}² = ${num(m * m)}, so ω² = ${num(m * m)} + ${num(b[1] ** 2)} = ${num(b[0] ** 2)} and ω = ${b[0]}.` },
      wrong: [
        { value: a[0], why: "The frequency is not a property of the wave alone. Someone who measures another k also measures another ω.", mistake: "own-numbers", work: ["Same wave, same ω"] },
        { value: a[0] - a[1] + b[1], why: "You kept the difference of ω and k. What stays is the difference of their squares.", mistake: "power-left-out", work: [`${a[0]} − ${a[1]} = ${a[0] - a[1]}`, `${b[1]} + ${a[0] - a[1]} = ${a[0] - a[1] + b[1]}`] },
        { value: b[0] ** 2, why: "That is ω². The root is still missing.", mistake: "stopped-early", work: [`${num(m * m)} + ${num(b[1] ** 2)} = ${num(b[0] ** 2)}`] },
      ],
      typed: { unit: "", hint: "ω and k mix as time and place do. Which combination of time and place is the same for everyone?" },
      solution: ["For two events everyone agrees on t² − x², measured with c = 1. ω and k mix in the same way, so everyone agrees on ω² − k².", `Your numbers: ${a[0]}² − ${a[1]}² = ${num(a[0] ** 2)} − ${num(a[1] ** 2)} = ${num(m * m)}.`, `For ${who} it must be the same: ω² − ${b[1]}² = ${num(m * m)}, so ω² = ${num(m * m + b[1] ** 2)}.`, `The root is ${b[0]}.`],
      sense: "For light the combination is zero, and that is why ω = k holds for everyone. For the wave of an electron it is the square of its mass, in these units.",
      // Another way: find the speed at which k comes out right, and then use the rule for ω.
      proof: () => { const g = (v: number) => 1 / Math.sqrt(1 - v * v), v = solve((s) => g(s) * (a[1] - s * a[0]) - b[1], -0.99999, 0.99999); return g(v) * (a[0] - v * a[1]); },
    };
  }
  if (kind === 1) {
    const [v, root] = r.pick([[0.6, 0.8], [0.8, 0.6], [0.28, 0.96], [0.96, 0.28]] as const), MHz = r.pick([100, 150, 200, 300, 400, 500]), t = r.pick([0.5, 1, 2, 5]), x = 300 * v * t, along = r.chance(0.6), N = MHz * t * (along ? 1 - v : 1 + v), own = t * root, f = N / own;
    const wave = 300 / MHz;
    return {
      question: `A radio wave of ${MHz} MHz, ${num(wave)} m long, runs along a row of buoys. A ship flies ${along ? "the same way as" : "against"} the wave and passes two buoys that are ${num(x)} m apart. By the clocks on the buoys this takes ${t} ${t === 1 ? "millionth" : "millionths"} of a second. Count the crests, then find the frequency in MHz that the ship measures with its own clock. Its speed is ${v} of light speed, and √(1 − ${v}²) = ${root}.`,
      right: { value: f, why: `Between the two buoys ${num(MHz * t)} ${along ? "−" : "+"} ${num(x / wave)} = ${num(N)} crests pass the ship, and everyone agrees on that. The ship's clock shows only ${t} × ${root} = ${num(own)} millionths of a second, so ${num(N)} / ${num(own)} = ${num(f)} MHz.` },
      wrong: [
        { value: N / t, why: "You counted right, and then divided by the time of the buoys. The ship's own clock runs slow, so for the ship less time has gone by.", mistake: "one-effect-only", work: [`${num(N)} / ${t} = ${num(N / t)} MHz`] },
        { value: MHz, why: "That is what a buoy measures. The ship meets the crests at another rate, and its clock runs at another rate too.", mistake: "own-numbers", work: ["Same wave, same frequency"] },
        { value: (N * root) / t, why: "The slow clock shows less time, so you divide by less and get more crests in each second, not fewer.", mistake: "upside-down", work: [`${num(N / t)} × ${root} = ${num((N * root) / t)} MHz`] },
        { value: (MHz * (along ? 1 + v : 1 - v)) / root, why: `The ship flies ${along ? "with" : "against"} the wave, so it meets ${along ? "fewer" : "more"} crests.`, mistake: "toward-and-away", work: [`${num(MHz * t)} ${along ? "+" : "−"} ${num(x / wave)} = ${num(MHz * t * (along ? 1 + v : 1 - v))} crests`, `${num(MHz * t * (along ? 1 + v : 1 - v))} / ${num(own)} = ${num((MHz * (along ? 1 + v : 1 - v)) / root)} MHz`] },
      ],
      typed: { unit: "MHz", hint: "Crests = frequency × time, less or more the wavelengths between the buoys. Then ask how much time the ship's clock shows." },
      solution: [`At one buoy ${MHz} × ${t} = ${num(MHz * t)} crests pass in that time.`, `Between the buoys lie ${num(x)} / ${num(wave)} = ${num(x / wave)} wavelengths. The ship flies ${along ? "along with the wave, so it meets that many fewer" : "against the wave, so it meets that many more"}: ${num(N)} crests.`, "A count is a count: on board they find the same number.", `But on board only ${t} × ${root} = ${num(own)} millionths of a second go by. So the ship measures ${num(N)} / ${num(own)} = ${num(f)} MHz.`],
      sense: "You have just worked out the Doppler shift from nothing but counting and one slow clock.",
      proof: () => MHz * (along ? 1 / counted(v) : counted(v)),
    };
  }
  const slow = r.chance(0.5), [w, k] = slow ? r.pick([[2, 3], [3, 4], [3, 5], [4, 5], [2, 5], [5, 8], [7, 10], [5, 7], [9, 20]] as const) : r.pick([[5, 3], [5, 4], [4, 3], [3, 2], [8, 5], [10, 7], [4, 1], [5, 1], [20, 9]] as const), v = slow ? w / k : k / w;
  return {
    question: slow
      ? `In a clear material a light wave has ω = ${w} and k = ${k}, measured so that c = 1. How fast must you move along with it, in percent of c, to see its pattern stand still, so that no crest ever passes you?`
      : `A wave has ω = ${w} and k = ${k}, measured so that c = 1. Its crests run at ω/k, faster than light, so nobody can keep up with them. But someone who moves along at the right speed finds k = 0: everywhere the wave goes up and down in step. What speed is that, in percent of c?`,
    right: { value: 100 * v, why: slow ? `The new ω is (ω − v k)/√(1 − v²). It is zero when v = ω/k = ${w}/${k} = ${num(v)}.` : `The new k is (k − v ω)/√(1 − v²). It is zero when v = k/ω = ${k}/${w} = ${num(v)}.` },
    wrong: [
      { value: 100 / v, why: "That is faster than light, and nobody can move like that. The fraction is upside down.", mistake: "upside-down", work: [`${slow ? `${k} / ${w}` : `${w} / ${k}`} = ${num(1 / v)}`] },
      { value: 100 * Math.sqrt(1 - v * v), why: "That is the root in the rule, the rate of your slow clock. Asked for is the speed itself.", mistake: "stopped-early", work: [`√(1 − ${num(v)}²) = ${num(Math.sqrt(1 - v * v))}`] },
    ],
    typed: { unit: "%", hint: slow ? "You want the new ω to be zero. Look at the top of its fraction." : "You want the new k to be zero. Look at the top of its fraction." },
    solution: slow
      ? ["A pattern that stands still has no crests passing you, so the new ω must be zero.", "The new ω is (ω − v k)/√(1 − v²). A fraction is zero when its top is zero: ω − v k = 0.", `v = ω/k = ${w} / ${k} = ${num(v)}, so ${num(100 * v)}% of c. That is just the speed of the crests.`]
      : ["k tells how fast the wave turns with distance. If the wave is the same everywhere at one moment, k is zero.", "The new k is (k − v ω)/√(1 − v²). It is zero when k − v ω = 0.", `v = k/ω = ${k} / ${w} = ${num(v)}, so ${num(100 * v)}% of c.`],
    sense: slow ? "In glass light runs slower than c, so a fast electron can really keep up with it, and even overtake it." : "For the wave of an electron this is the speed of the electron itself. Riding along with it, you see it at rest.",
    proof: () => 100 * solve((s) => { const g = 1 / Math.sqrt(1 - s * s), t = slow ? g : g * s, x = slow ? g * s : g; return w * t - k * x; }, 0, 0.9999),
  };
};

const ARC = 206265;
const tiltedStarlight = (r: Parameters<Idea["make"]>[0], level: number): Made | null => {
  if (level === 1) {
    const [who, v] = r.pick([["Mercury", 47.4], ["Venus", 35], ["Mars", 24.1], ["Jupiter", 13.1], ["Saturn", 9.7], ["Uranus", 6.8], ["a comet near the Sun", 100], ["a comet close to the Sun", 200], ["a space probe", 17], ["a space probe", 12], ["a planet of another star", 150], ["a planet of another star", 60], ["a comet far from the Sun", 5]] as const), kind = r.int(0, 2), share = v / 3e5, tilt = share * ARC;
    if (kind === 0) return {
      question: `${capital(who)} moves at ${v} km/s. Someone there looks at a star at a right angle to this motion. By how many arcseconds is its light tilted? Light goes 300,000 km/s, and one radian is 206,265 arcseconds.`,
      right: { value: tilt, why: `The tilt is v/c = ${v} / 300,000 = ${num(share, 4)} radians, and times 206,265 that is ${num(tilt)} arcseconds.` },
      wrong: [
        { value: share * 3600, why: "You took v/c for degrees. An angle that comes from a ratio of two lengths or speeds is in radians.", mistake: "lost-units", work: [`${num(share, 4)} × 3,600 = ${num(share * 3600)}`] },
        { value: (share * 180) / Math.PI, why: "That is the tilt in degrees. A degree has 3,600 arcseconds.", mistake: "stopped-early", work: [`${num(share, 4)} × 57.3 = ${num((share * 180) / Math.PI)}°`] },
        { value: (share * share * ARC) / 2, why: "You used half the square of v/c, which belongs to slow clocks. The tilt goes with v/c itself.", mistake: "power-left-out", work: [`½ × (${num(share, 5)})² × 206,265 = ${num((share * share * ARC) / 2)}`] },
      ],
      typed: { unit: "arcseconds", hint: "While light covers one meter downward, the telescope moves v/c meters sideways. That ratio is the angle in radians." },
      solution: [`While the light falls through the telescope, the telescope moves on. The sideways part is ${v} / 300,000 = ${num(share, 4)} of the way of the light.`, "For so small an angle the sine and the angle in radians are the same number.", `${num(share, 4)} × 206,265 = ${num(tilt)} arcseconds.`],
      sense: `The Earth's 30 km/s give 20.6 arcseconds, so ${v} km/s must give ${v > 30 ? "more" : "less"}.`,
      // Another way: follow light and telescope down a tube of 1 m, in small steps.
      proof: () => { let down = 0, side = 0; const dt = 1 / 3e5 / 1000; while (down < 1) { down += 3e5 * dt; side += v * dt; } return ((Math.atan2(side, down) * 180) / Math.PI) * 3600; },
    };
    if (kind === 1) return {
      question: `From ${who} the stars at a right angle to the motion are seen tilted by ${num(tilt)} arcseconds. How fast is this motion, in km/s? One radian is 206,265 arcseconds, and light goes 300,000 km/s.`,
      right: { value: v, why: `${num(tilt)} / 206,265 = ${num(share, 4)} radians. That is v/c, so v = ${num(share, 4)} × 300,000 = ${num(v)} km/s.` },
      wrong: [
        { value: (tilt / 3600) * 3e5, why: "You turned the arcseconds into degrees and put those in for v/c. The ratio v/c is the angle in radians.", mistake: "lost-units", work: [`${num(tilt)} / 3,600 = ${num(tilt / 3600, 4)}`, `${num(tilt / 3600, 4)} × 300,000 = ${num((tilt / 3600) * 3e5)}`] },
        { value: share, why: "That is v/c, the speed as a share of light speed. The question asks for km/s.", mistake: "stopped-early", work: [`${num(tilt)} / 206,265 = ${num(share, 4)}`] },
      ],
      typed: { unit: "km/s", hint: "Turn the tilt into radians. That number is v/c." },
      solution: ["For a small tilt, the angle in radians is v/c.", `${num(tilt)} arcseconds are ${num(tilt)} / 206,265 = ${num(share, 4)} radians.`, `v = ${num(share, 4)} × 300,000 = ${num(v)} km/s.`],
      sense: "Bradley used it the other way around. He knew the Earth's speed well enough and found the speed of light.",
      proof: () => solve((s) => ((Math.atan(s / 3e5) * 180) / Math.PI) * 3600 - tilt, 0, 1000),
    };
    const L = r.pick([0.5, 1, 2, 4, 6, 10, 12, 20]), mm = share * L * 1000;
    return {
      question: `A telescope on ${who} is ${num(L)} m long and moves sideways at ${v} km/s, together with everything around it. How many millimeters does it move while the light runs down its length? Light goes 300,000 km/s.`,
      right: { value: mm, why: `It moves v/c = ${v} / 300,000 = ${num(share, 4)} of the way of the light. Of ${num(L * 1000)} mm that is ${num(mm)} mm.` },
      wrong: [
        { value: mm / 1000, why: "That is in meters.", mistake: "lost-units", work: [`${num(share, 4)} × ${num(L)} = ${num(mm / 1000)}`] },
        { value: L * 1000 * share * share, why: "The shift goes with v/c once, not with its square.", mistake: "power-left-out", work: [`(${num(share, 5)})² × ${num(L * 1000)} = ${num(L * 1000 * share * share)}`] },
        { value: share * ARC, why: "That is the tilt in arcseconds. Asked for is the way that the tube has moved.", mistake: "stopped-early", work: [`${num(share, 4)} × 206,265 = ${num(share * ARC)}`] },
      ],
      typed: { unit: "mm", hint: "In the time in which light goes the whole length, how far does something go that moves at v?" },
      solution: [`Light and tube move for the same time. So their ways are as their speeds: ${v} / 300,000 = ${num(share, 4)}.`, `The light goes ${num(L * 1000)} mm, so the tube goes ${num(share, 4)} × ${num(L * 1000)} = ${num(mm)} mm.`, "By that much the lower end must lag behind the upper one, or the light would hit the side."],
      sense: `The speed ${v > 40 ? "is high" : "seems high"}, but light is ${num(1 / share)} times faster.`,
      proof: () => { const seconds = L / 3e8; let side = 0; for (let i = 0; i < 1000; i++) side += (v * 1e6 * seconds) / 1000; return side; },
    };
  }
  if (level === 2) {
    const v = r.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 0.95]), d = r.pick([30, 45, 60, 75, 90, 105, 120, 135, 150]), c0 = cos(d), top = c0 + v, below = 1 + v * c0, c1 = top / below, seen = angle(c1), who = r.pick(PEOPLE);
    // With these two the top is almost zero, and then the rounded cosine is not good enough.
    if (d === 135 && v === 0.7) return null;
    return {
      question: `${who} flies at ${v} of light speed. For someone at rest, a star stands at ${d}° from straight ahead, and cos ${d}° = ${num(c0, 4)}. At what angle from straight ahead does ${who} see it?`,
      right: { value: seen, why: `cos θ′ = (${num(c0, 4)} + ${v}) / (1 + ${v} × ${inside(c0, 4)}) = ${num(top, 4)} / ${num(below, 5)} = ${num(c1, 5)}, and the angle with this cosine is ${num(seen)}°.` },
      wrong: [
        { value: angle((c0 - v) / (1 - v * c0)), why: "That is the star of someone who flies the other way. All stars must move toward the front, as the rain does when you run.", mistake: "toward-and-away", work: [`(${num(c0, 4)} − ${v}) / (1 − ${v} × ${inside(c0, 4)}) = ${num((c0 - v) / (1 - v * c0), 4)}`, `θ′ = ${num(angle((c0 - v) / (1 - v * c0)))}°`] },
        ...(Math.abs(top) <= 1 ? [{ value: angle(top), why: `You left out the lower part, 1 + v cos θ. It comes in because the frequency on board is different too.`, mistake: "one-effect-only", work: [`cos θ′ = ${num(c0, 4)} + ${v} = ${num(top, 4)}`, `θ′ = ${num(angle(top))}°`] }] : []),
        { value: d - angle(Math.sqrt(1 - v * v)), why: "You took the tilt of a star straight to the side for every star. That tilt is right at 90° only.", mistake: "angle-turned", work: [`The tilt at 90° is ${num(angle(Math.sqrt(1 - v * v)), 4)}°`, `${d} − ${num(angle(Math.sqrt(1 - v * v)), 4)} = ${num(d - angle(Math.sqrt(1 - v * v)))}`] },
        { value: d, why: "Light runs at c for everyone, but not in the same direction. Motion tilts it.", mistake: "own-numbers", work: ["The star is where it is."] },
      ].filter((w) => w.value > 2),
      typed: { unit: "°", hint: "cos θ′ = (cos θ + v)/(1 + v cos θ). At the end you need the angle that has this cosine." },
      solution: [`Top: cos θ + v = ${num(c0, 4)} + ${v} = ${num(top, 4)}.`, `Below: 1 + v cos θ = 1 + ${v} × ${inside(c0, 4)} = ${num(below, 5)}.`, `cos θ′ = ${num(top, 4)} / ${num(below, 5)} = ${num(c1, 5)}.`, `The angle with this cosine is ${num(seen)}°.${c1 < 0 ? " The cosine is below zero, so it is still behind the middle of the view." : ""}`],
      sense: `It has moved from ${d}° to ${num(seen)}°, toward the front, as every star must.`,
      proof: () => tilted(d, v),
    };
  }
  if (r.chance(0.5)) {
    const [d, e] = r.pick([[90, 60], [90, 45], [90, 30], [120, 90], [120, 60], [60, 30], [135, 90], [150, 90], [150, 60], [60, 45], [120, 45], [135, 45], [135, 60], [150, 120], [45, 30], [90, 75], [105, 60]] as const), [a, b] = [cos(d), cos(e)], v = (b - a) / (1 - a * b), who = r.pick(PEOPLE);
    return {
      question: `At rest ${who} sees a star at ${d}° from the way ahead. How fast must ${who} fly, in percent of light speed, to see it at ${e}°? The cosines are ${num(a, 4)} and ${num(b, 4)}.`,
      right: { value: 100 * v, why: `From cos θ′ (1 + v cos θ) = cos θ + v follows v = (cos θ′ − cos θ)/(1 − cos θ cos θ′) = ${num(b - a, 4)} / ${num(1 - a * b, 4)} = ${num(v)}.` },
      wrong: [
        { value: 100 * (b - a), why: a === 0 ? "" : "You took v as the difference of the cosines. The lower part of the rule has v in it too, and changes the answer.", mistake: "one-effect-only", work: [`${num(b, 4)} − ${inside(a, 4)} = ${num(b - a, 4)}`] },
        { value: 100 * Math.sin(((d - e) * Math.PI) / 180), why: "You took the umbrella rule, sin of the tilt = v/c. It holds for a star at a right angle, and only when the angle is measured from there.", mistake: "angle-turned", work: [`sin(${d}° − ${e}°) = ${num(Math.sin(((d - e) * Math.PI) / 180))}`] },
        { value: (100 * (d - e)) / 90, why: "Angles do not grow in step with the speed. The cosines go into the rule, not the angles.", mistake: "power-left-out", work: [`(${d} − ${e}) / 90 = ${num((d - e) / 90)}`] },
      ].filter((w) => w.value < 100 || w.mistake === "one-effect-only").filter((w) => w.why),
      typed: { unit: "%", hint: "Write down cos θ′ = (cos θ + v)/(1 + v cos θ), multiply out, and collect everything with v." },
      solution: ["Start from cos θ′ = (cos θ + v)/(1 + v cos θ) and multiply by the bottom.", `${num(b, 4)} × (1 + v × ${inside(a, 4)}) = ${num(a, 4)} + v.`, `Collect: ${num(b, 4)} − ${inside(a, 4)} = v × (1 − ${inside(a, 4)} × ${inside(b, 4)}), so ${num(b - a, 4)} = ${num(1 - a * b, 4)} v.`, `v = ${num(b - a, 4)} / ${num(1 - a * b, 4)} = ${num(v)}, or ${num(100 * v)}% of light speed.`],
      sense: "It must be a good part of light speed. The Earth's motion moves the stars by only 20 arcseconds.",
      proof: () => 100 * solve((s) => tilted(d, s) - e, 0, 0.99999),
    };
  }
  const v = r.pick([0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 0.95, 0.99]), e = r.pick([90, 60, 45, 30, 20, 10]), c1 = cos(e), c0 = (c1 - v) / (1 - v * c1), share = (100 * (1 - c0)) / 2, plain = (100 * (1 - c1)) / 2;
  return {
    question: `Stars are spread evenly all around. You fly at ${v} of light speed and look at the part of your view that lies within ${e}° of straight ahead${e === 90 ? ", so at the front half" : `, and cos ${e}° = ${num(c1, 4)}`}. What percent of all stars do you see there? At rest, the share within an angle θ of straight ahead is (1 − cos θ)/2.`,
    right: { value: share, why: `A star that you see at ${e}° really stands at ${num(angle(c0))}°, for cos θ = (cos θ′ − v)/(1 − v cos θ′) = ${num(c0, 4)}. All stars within that angle are in this part of your view: (1 − ${inside(c0, 4)}) / 2 = ${num(share / 100)}, or ${num(share)}%.` },
    wrong: [
      { value: plain, why: "That is right for someone at rest. In flight the stars crowd toward the front, so more of them are there.", mistake: "own-numbers", work: [`(1 − ${num(c1, 4)}) / 2 = ${num(plain / 100)}`] },
      { value: (100 * (1 - (c1 + v) / (1 + v * c1))) / 2, why: "You moved the edge the wrong way. You know where you see the edge, and you need where such a star really stands, which is farther back.", mistake: "toward-and-away", work: [`(${num(c1, 4)} + ${v}) / (1 + ${v} × ${num(c1, 4)}) = ${num((c1 + v) / (1 + v * c1), 5)}`, `(1 − ${num((c1 + v) / (1 + v * c1), 5)}) / 2 = ${num((1 - round((c1 + v) / (1 + v * c1), 5)) / 2)}`] },
      { value: (100 * angle(c0)) / 180, why: "Stars are spread evenly over a sphere, not over the angle. There is little room near the point straight ahead and much around the middle.", mistake: "angle-turned", work: [`${num(angle(c0))}° / 180° = ${num(angle(c0) / 180)}`] },
    ],
    typed: { unit: "%", hint: "Turn the rule around: where does a star really stand that you see at the edge? Then use the share for someone at rest." },
    solution: [`Which star do you see just at the edge, at ${e}°? Turn the rule around by changing the sign of v: cos θ = (cos θ′ − v)/(1 − v cos θ′).`, `cos θ = (${num(c1, 4)} − ${v}) / (1 − ${v} × ${num(c1, 4)}) = ${num(c0, 4)}, so it really stands at ${num(angle(c0))}°.`, "Every star that is nearer to the front than this one is seen within your edge.", `Their share is (1 − ${inside(c0, 4)}) / 2 = ${num(share / 100)}, so ${num(share)}%.`],
    sense: `At rest it would be ${num(plain)}%. Flying crowds the stars toward the front, so it must be more.`,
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
        question: `${story} ${num(W)} joules of light. All of it falls on ${back ? "a mirror, which sends it straight back" : "something black, which takes it in"}. How much momentum does the ${back ? "mirror" : "black thing"} get, in ${unit} of a kg·m/s? Take c = 3 × 10⁸ m/s.`,
        right: { value, why: `Light of ${num(W)} J carries ${num(W)} / (3 × 10⁸) = ${num(W / C)} kg·m/s.${back ? ` It arrives with that and leaves with as much the other way, so the mirror gets twice as much.` : " Black takes all of it in, once."}` },
        wrong: [
          back ? { value: value / 2, why: "That is what the light brings. It also leaves again, the other way, and that kicks the mirror once more.", mistake: "way-back", work: [`${num(W)} / (3 × 10⁸) = ${num(W / C)}`] } : { value: 2 * value, why: "You counted a way back. Black keeps the light, so there is only the arrival.", mistake: "way-back", work: [`2 × ${num(W)} / (3 × 10⁸) = ${num((2 * W) / C)}`] },
          { value: value * 1000, why: "The powers of ten slipped. Write the result as a power of ten first, and then turn it into the unit.", mistake: "lost-units", work: [`${num(p)} kg·m/s, read as ${num(value * 1000)} ${unit}`] },
          { value: ((back ? 2 : 1) * W * k) / (C * C), why: "You divided by c². That gives the mass that belongs to the energy, not the momentum.", mistake: "energy-is-momentum", work: [`${num(W)} / (3 × 10⁸)² = ${num(W / (C * C))}`] },
        ],
        typed: { unit, hint: `Momentum of light = energy / c. ${back ? "Does the light stay, or does it leave again?" : "Then look at the power of ten."}` },
        solution: [`The light brings the momentum W/c = ${num(W)} / (3 × 10⁸) = ${num(W / C)} kg·m/s.`, back ? "The mirror first stops this momentum, and then sends as much the other way. So it gets twice as much." : "Black takes the light in, and all of its momentum with it. Nothing is sent back.", `That is ${num(p)} kg·m/s, or ${num(value)} ${unit}.`],
        sense: `A mosquito of 2 milligrams that flies at half a meter a second has a momentum of one millionth of a kg·m/s. This is ${p > 3e-6 ? "more than that" : p < 3e-7 ? "far less" : "about as little"}.`,
        proof: () => { let sum = 0; const photon = W / 1e4 / C; for (let i = 0; i < 1e4; i++) sum += back ? photon - -photon : photon; return sum * k; },
      };
    }
    const [lamp, watts] = r.pick([["A laser pointer", [0.001, 0.003, 0.005]], ["A laser for light shows", [2, 5, 10, 20]], ["A searchlight", [500, 800, 1500, 3000]], ["A laser for cutting steel", [2000, 4000, 6000, 12000]], ["The bright beam of a car", [15, 20, 30]]] as const), P = r.pick(watts), back = r.chance(0.5), F = ((back ? 2 : 1) * P) / C, [value, unit] = tiny(F), k = value / F;
    return {
      question: `${lamp} sends out ${num(P)} watts of light, straight ${back ? "at a mirror that sends it all straight back" : "at a black plate that takes it all in"}. How hard does it push on the ${back ? "mirror" : "plate"}, in ${unit}? Take c = 3 × 10⁸ m/s.`,
      right: { value, why: `Each second ${num(P)} J of light bring ${num(P)} / (3 × 10⁸) = ${num(P / C)} of momentum${back ? ", and the mirror sends as much back the other way, which doubles the push" : ", and the plate keeps it"}. That is ${num(F)} N.` },
      wrong: [
        back ? { value: value / 2, why: "That is the push of the arriving light. Sending it back pushes once more, just as hard.", mistake: "way-back", work: [`${num(P)} / (3 × 10⁸) = ${num(P / C)} N`] } : { value: 2 * value, why: "Twice the push belongs to a mirror. The black plate sends nothing back.", mistake: "way-back", work: [`2 × ${num(P)} / (3 × 10⁸) = ${num((2 * P) / C)} N`] },
        { value: value * 1000, why: "The digits are right, and the power of ten slipped.", mistake: "lost-units", work: [`${num(F)} N, read as ${num(value * 1000)} ${unit}`] },
        { value: (P * k * (back ? 2 : 1)) / (C * C), why: "You divided by c². Watts divided by c, once, are newtons.", mistake: "energy-is-momentum", work: [`${num(P)} / (3 × 10⁸)² = ${num(P / (C * C))}`] },
      ],
      typed: { unit, hint: `Force is momentum per second, and light brings the power divided by c each second.${back ? " What does the mirror do after that?" : ""}` },
      solution: [`In one second ${num(P)} J of light arrive. They bring the momentum ${num(P)} / (3 × 10⁸) = ${num(P / C)} kg·m/s.`, back ? "The mirror turns this momentum around. It changes from forward to backward, so by twice its size." : "The plate takes it all in, and nothing goes back.", `Momentum per second is force: ${num(F)} N, which is ${num(value)} ${unit}.`],
      sense: `A grain of sand of one milligram weighs about 10 millionths of a newton. ${F > 2e-5 ? "This is more than that" : F < 5e-6 ? "This is less" : "This is about the same"}.`,
      proof: () => { let sum = 0; for (let i = 0; i < 1000; i++) { const one = P / 1000 / C; sum += back ? 2 * one : one; } return sum * k; },
    };
  }
  if (level === 2) {
    if (r.chance(0.65)) {
      const [thing, area, back] = r.pick([["a black solar panel of a satellite", [8, 12, 16, 20, 30, 45, 60], false], ["the black solar panels of a space station", [500, 1200, 1500, 2500], false], ["a mirror in orbit", [2, 5, 10, 25, 50], true], ["a shiny solar sail", [32, 100, 200, 400, 600, 1200], true], ["a black sheet that hangs in space", [1, 3, 9, 25, 80], false], ["a huge mirror in orbit", [10000, 40000, 90000, 250000], true]] as const), A = r.pick(area), S = 1360, F = ((back ? 2 : 1) * S * A) / C, [value, unit] = tiny(F), k = value / F;
      return {
        question: `Sunlight brings 1,360 joules every second to each square meter near the Earth. It falls straight on ${thing} with an area of ${many(A, "square meter")}. How hard does it push, in ${unit}? Take c = 3 × 10⁸ m/s.`,
        right: { value, why: `The power is 1,360 × ${num(A)} = ${num(S * A)} W. Divided by c that is ${num((S * A) / C)} N${back ? ", and the shiny surface doubles it" : ""}: ${num(value)} ${unit}.` },
        wrong: [
          back ? { value: value / 2, why: "The surface is shiny. It sends the light back, and this pushes as hard again as the arrival.", mistake: "way-back", work: [`1,360 × ${num(A)} / (3 × 10⁸) = ${num((S * A) / C)} N`] } : { value: 2 * value, why: "Black takes the light in and sends none back. Only a mirror gets the push twice.", mistake: "way-back", work: [`2 × 1,360 × ${num(A)} / (3 × 10⁸) = ${num((2 * S * A) / C)} N`] },
          ...((A as number) > 1 ? [{ value: value / A, why: "That is the push on one square meter.", mistake: "stopped-early", work: [`${back ? "2 × " : ""}1,360 / (3 × 10⁸) = ${num(F / A)} N`] }] : []),
          { value: value * 1000, why: "The digits are right, and three powers of ten got lost on the way.", mistake: "lost-units", work: [`${num(F)} N, read as ${num(value * 1000)} ${unit}`] },
        ],
        typed: { unit, hint: "First the power that falls on the whole area. Force is power divided by c. Then: black or shiny?" },
        solution: [`Power on the whole area: 1,360 × ${num(A)} = ${num(S * A)} W.`, `Its momentum each second is ${num(S * A)} / (3 × 10⁸) = ${num((S * A) / C)} kg·m/s, and that is a force in newtons.`, back ? `The light is sent back, so the push counts twice: ${num(F)} N.` : "The surface is black, so it counts once.", `In the unit asked for: ${num(value)} ${unit}.`],
        sense: `That is the weight of ${F > 9.8 ? `${num(F / 9.8, 2)} kg` : F > 0.0098 ? `${num((F / 9.8) * 1000, 2)} grams` : `${num((F / 9.8) * 1e6, 2)} milligrams`} on the Earth. Small, but in space nothing holds against it.`,
        // Another way: the energy that sits in the beam. A column of light as long as light goes in a second holds one second of energy; pressure is energy per cubic meter.
        proof: () => { let sum = 0; for (let i = 0; i < 100; i++) sum += (S / C) * (A / 100); return sum * (back ? 2 : 1) * k; },
      };
    }
    const g = 9.8, [thing, mg] = r.pick([["a tiny dark ball", [0.00001, 0.00002, 0.00003, 0.00005]], ["a grain of dust", [0.0001, 0.0002, 0.0005, 0.001, 0.002]], ["a small scrap of foil", [0.5, 1, 1.5, 2, 3]], ["a flake of ash", [0.1, 0.15, 0.2, 0.3]]] as const), m = r.pick(mg), shiny = thing.includes("foil"), kg = m * 1e-6, P = (kg * g * C) / (shiny ? 2 : 1), kilo = P >= 1000, [value, unit] = kilo ? [P / 1000, "kilowatts"] : [P, "watts"], k = value / P;
    return {
      question: `A laser shines straight up and holds ${thing} in the air. Its mass is ${num(m)} milligrams, and it ${shiny ? "sends all the light straight back" : "takes in all the light"}. How much power does the light need, in ${unit}? Leave the warm air out. One milligram is a millionth of a kilogram, and c = 3 × 10⁸ m/s.`,
      right: { value, why: `The weight is ${num(kg)} × 9.8 = ${num(kg * g)} N. ${shiny ? "Light that is sent back pushes with 2 P/c, so P is half of" : "Light that is taken in pushes with P/c, so P is"} ${num(kg * g)} × 3 × 10⁸${shiny ? "" : ` = ${num(P)} W`}.${shiny ? ` That is ${num(P)} W.` : ""}` },
      wrong: [
        { value: shiny ? 2 * value : value / 2, why: shiny ? "The foil sends the light back, so each watt pushes twice. Half the power is enough." : "You counted a way back. This thing keeps the light, so each watt pushes only once.", mistake: "way-back", work: [`P = ${shiny ? "" : "½ × "}${num(kg * g)} × 3 × 10⁸ = ${num(shiny ? 2 * P : P / 2)} W`] },
        { value: value / g, why: "You used the kilograms for the force. The weight is the mass times 9.8.", mistake: "lost-units", work: [`${num(kg)} × 3 × 10⁸${shiny ? " / 2" : ""} = ${num(P / g)} W`] },
        { value: value * 1000, why: "Watch the powers of ten. A milligram is a millionth of a kilogram, because a gram is a thousandth of one.", mistake: "lost-units", work: [`${num(m)} mg taken as ${num(m / 1000)} kg`] },
      ],
      typed: { unit, hint: `The push of the light must equal the weight. The push is ${shiny ? "2 P/c" : "P/c"}.` },
      solution: [`The light has to carry the weight: ${num(m)} mg are ${num(kg)} kg, and ${num(kg)} × 9.8 = ${num(kg * g)} N.`, shiny ? "Light with power P that is sent back pushes with 2 P/c." : "Light with power P that is taken in pushes with P/c.", `So P = ${num(kg * g)} × 3 × 10⁸${shiny ? " / 2" : ""} = ${num(P)} W${kilo ? `, or ${num(value)} kilowatts` : ""}.`],
      sense: P < 10 ? "Weak lasers really do hold tiny balls of glass in the air. It has been done since about 1970." : "It takes a huge light for a tiny weight. That is why a lamp never blows your papers off the desk.",
      proof: () => solve((p) => { let push = 0; for (let i = 0; i < 100; i++) push += ((p / 100) * (shiny ? 2 : 1)) / C; return push - kg * g; }, 0, 1e7) * k,
    };
  }
  if (r.chance(0.6)) {
    const [A, m] = r.pick([[32, 5], [80, 9], [200, 50], [200, 300], [1200, 40], [1600, 80], [2500, 150], [400, 16]] as const), far = r.pick([0.5, 0.7, 1, 1.5, 2, 3, 5]), S = 1360 / far ** 2, F = (2 * S * A) / C, a = F / m, gain = r.chance(0.5), day = 86400, value = gain ? a * day : a * 1000;
    /** What a wrong force would lead to. */
    const then = (force: number) => (gain ? `${num(force, 4)} / ${m} × 86,400 = ${num((force / m) * day)} m/s` : `${num(force, 4)} / ${m} = ${num(force / m, 4)} m/s², or ${num((force / m) * 1000)} mm/s²`);
    return {
      question: `A spacecraft of ${m} kg sails on sunlight with a shiny sail of ${num(A)} square meters, turned straight to the Sun. It is ${far === 1 ? "as far from the Sun as the Earth is" : `${far} times as far from the Sun as the Earth`}. At the Earth's distance sunlight brings 1,360 W to a square meter. ${gain ? "How much speed does the light give it in one day (86,400 seconds), in m/s?" : "What acceleration does the light give it, in mm/s²?"} Take c = 3 × 10⁸ m/s.`,
      right: { value, why: `${far === 1 ? "The light brings 1,360" : `At this distance there are 1,360 / ${far}² = ${num(S, 4)}`} W on each square meter. The push is 2 × ${num(S, 4)} × ${num(A)} / (3 × 10⁸) = ${num(F, 4)} N, and ${num(F, 4)} / ${m} = ${num(a, 4)} m/s²${gain ? `. In 86,400 seconds that makes ${num(value)} m/s` : ""}.` },
      wrong: [
        { value: value / 2, why: "The sail is shiny. Sending the light back pushes as hard as catching it, so the push is twice as large.", mistake: "way-back", work: [`${num(S, 4)} × ${num(A)} / (3 × 10⁸) = ${num(F / 2, 4)} N`, then(F / 2)] },
        ...(far === 1 ? [] : [{ value: value * far, why: "You let the sunlight thin out in step with the distance. It spreads over an area, so it goes with the square.", mistake: "power-left-out", work: [`1,360 / ${far} = ${num(1360 / far, 4)} W`, `2 × ${num(1360 / far, 4)} × ${num(A)} / (3 × 10⁸) = ${num(F * far, 4)} N`, then(F * far)] }, { value: value * far * far, why: `You used the sunlight at the Earth. ${far > 1 ? "Farther out there is less" : "Closer in there is more"} of it.`, mistake: "stopped-early", work: [`2 × 1,360 × ${num(A)} / (3 × 10⁸) = ${num((2 * 1360 * A) / C, 4)} N`, then(F * far * far)] }]),
        { value: value * m, why: `That is the push${gain ? ", times the seconds of a day" : " in thousandths of a newton"}. It still has to get ${m} kg moving.`, mistake: "stopped-early", work: [gain ? `${num(F, 4)} × 86,400 = ${num(F * day)}` : `${num(F, 4)} N, or ${num(F * 1000)} thousandths of a newton`] },
      ],
      typed: { unit: gain ? "m/s" : "mm/s²", hint: "How much sunlight is there at this distance? Then the push 2 P/c, and then a = F/m." },
      solution: [far === 1 ? "At the Earth's distance each square meter gets 1,360 W." : `The light spreads over a sphere, so it goes with 1 over the square of the distance: 1,360 / ${far}² = ${num(S, 4)} W for each square meter.`, `On the whole sail that is ${num(S, 4)} × ${num(A)} = ${num(S * A, 4)} W.`, `Shiny means twice: F = 2 × ${num(S * A, 4)} / (3 × 10⁸) = ${num(F, 4)} N.`, `a = F/m = ${num(F, 4)} / ${m} = ${num(a, 4)} m/s²${gain ? "." : `, or ${num(value)} mm/s².`}`, ...(gain ? [`In a day it gains ${num(a, 4)} × 86,400 = ${num(value)} m/s.`] : [])],
      sense: gain ? "That sounds like little. But it goes on day after day and costs no fuel." : "A falling stone gets 9,800 mm/s². But this push never ends and costs no fuel.",
      // Another way: energy per day and momentum per day, with no force anywhere.
      proof: () => { const joules = (1360 * A * day) / (far * far), speed = (2 * joules) / C / m; return gain ? speed : (speed / day) * 1000; },
    };
  }
  const tilt = r.pick([20, 30, 40, 45, 50, 60, 70]), A = r.pick([32, 100, 200, 600, 1200]), S = 1360, c0 = cos(tilt), F = (2 * S * A * c0 * c0) / C, [value, unit] = tiny(F), k = value / F;
  return {
    question: `To steer, a solar sail is turned. Now the sunlight, 1,360 W for each square meter across the beam, no longer comes in square on, but at an angle of ${tilt}° to the line that stands straight up from the mirror. The sail has ${num(A)} square meters, and cos ${tilt}° = ${num(c0, 4)}. The light bounces off as from any mirror. How large is the push, in ${unit}? Take c = 3 × 10⁸ m/s.`,
    right: { value, why: `The tilted sail catches only cos ${tilt}° as much light, and each bit of light is turned around only in the part of its momentum that points into the mirror, which is cos ${tilt}° again. So F = 2 × 1,360 × ${num(A)} × ${num(c0, 4)}² / (3 × 10⁸) = ${num(F)} N.` },
    wrong: [
      { value: value / c0, why: "You put the cosine in once. It comes twice: less light is caught, and each bit pushes less hard straight into the mirror.", mistake: "power-left-out", work: [`2 × ${num(S * A)} × ${num(c0, 4)} / (3 × 10⁸) = ${num(F / c0)} N`] },
      { value: value / (c0 * c0), why: "That is the push when the Sun stands straight in front of the mirror.", mistake: "angle-turned", work: [`2 × ${num(S * A)} / (3 × 10⁸) = ${num(F / c0 / c0)} N`] },
      { value: value / 2, why: "The light bounces off. It has to be stopped and then sent away, so the push counts twice.", mistake: "way-back", work: [`${num(S * A)} × ${num(c0, 4)}² / (3 × 10⁸) = ${num(F / 2)} N`] },
    ],
    typed: { unit, hint: "Two questions: how much light does the tilted sail catch? And which part of its momentum is turned around?" },
    solution: [`Seen from the Sun the tilted sail looks smaller by cos ${tilt}°. It catches 1,360 × ${num(A)} × ${num(c0, 4)} = ${num(S * A * c0, 4)} W.`, `That light brings ${num(S * A * c0, 4)} / (3 × 10⁸) = ${num((S * A * c0) / C, 4)} kg·m/s of momentum each second, along the sunbeam.`, `Only its part straight into the mirror is turned around, and that is cos ${tilt}° of it. The part along the mirror goes on as before.`, `So the push is 2 × ${num((S * A * c0) / C, 4)} × ${num(c0, 4)} = ${num(F)} N, straight out of the back of the mirror, or ${num(value)} ${unit}.`],
    sense: "The push is weaker than with the sail square to the light, but now it points to the side. That is how one steers by sunlight.",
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
        question: `${hits} with a wavelength of ${wave} pm (a picometer is a thousandth of a nanometer) hits ${from} and is ${turn === 180 ? "thrown straight back, so it turns through 180°" : `turned aside through ${turn}°`}. How long is its wave afterwards, in pm? The number h/(m c) is ${STEP} pm, and cos ${turn}° = ${num(c0)}.`,
        right: { value: wave + grow, why: `The wave grows by ${STEP} × (1 − ${inside(c0)}) = ${num(grow)} pm, whatever its length was. So ${wave} + ${num(grow)} = ${num(wave + grow)} pm.` },
        wrong: [
          { value: grow, why: "That is by how much the wave grows. It was already there before the hit.", mistake: "stopped-early", work: [`${STEP} × (1 − ${inside(c0)}) = ${num(grow)}`] },
          { value: wave, why: "You left it as it was. But the electron is kicked away and takes some of the energy, and less energy means a longer wave.", mistake: "light-cannot-push", work: ["Same photon, same wavelength"] },
          { value: wave - grow, why: "The photon loses energy to the electron. Less energy means a longer wave, not a shorter one.", mistake: "wave-or-frequency", work: [`${wave} − ${num(grow)} = ${num(wave - grow)}`] },
          { value: wave + STEP * (c0 === 0 ? 2 : 1 + c0), why: "The part with the angle is 1 − cos θ. A photon that goes straight on has hit nothing, so there the growth must be zero.", mistake: "angle-turned", work: [`${STEP} × ${c0 === 0 ? "2" : `(1 + ${inside(c0)})`} = ${num(STEP * (c0 === 0 ? 2 : 1 + c0), 4)}`, `${wave} + ${num(STEP * (c0 === 0 ? 2 : 1 + c0), 4)} = ${num(wave + STEP * (c0 === 0 ? 2 : 1 + c0))} pm`] },
        ].filter((w) => w.value > 0),
        typed: { unit: "pm", hint: "The wave grows by h/(m c) × (1 − cos θ). The growth does not depend on the wavelength." },
        solution: [`The photon turns through ${turn}°, so 1 − cos θ = 1 − ${inside(c0)} = ${num(1 - c0)}.`, `The wave grows by ${STEP} × ${num(1 - c0)} = ${num(grow)} pm.`, `Afterwards it is ${wave} + ${num(grow)} = ${num(wave + grow)} pm long.`],
        sense: "Longer, so with less energy. The electron flies off with the difference.",
        // Another way: energy and momentum, tried out. In rest energies a photon has 2.43 / wavelength.
        proof: () => STEP / afterHit(STEP / wave, turn),
      };
    }
    const [a, first] = r.pick([["green light", 500], ["red light", 650], ["violet light", 400], ["infrared light", 1000], ["microwaves", 3e7], ["radio waves", 1e9]] as const), [b, second] = r.pick([["X-rays", 0.1], ["hard X-rays", 0.05], ["soft X-rays", 2], ["gamma rays", 0.002], ["ultraviolet light", 100]] as const), k = first / second, soft = r.chance(0.5), factor = (way: string, by: number) => { const text = `${way} by a factor of ${num(by)}`; return { text, value: text }; };
    return {
      question: `A photon of ${a} has a wavelength of ${num(first)} nm, and a photon of ${b} one of ${second} nm. How does the ${soft ? "momentum" : "energy"} of the second photon compare with that of the first?`,
      right: { ...factor("Larger", k), why: `${soft ? "Momentum is h divided by the wavelength" : "Energy goes with the frequency, so with 1 over the wavelength"}. A wave ${num(k)} times shorter means ${num(k)} times as much.` },
      wrong: [
        { ...factor("Smaller", k), why: "You let it go with the wavelength. Short waves shake fast, and that is where the energy and the momentum are.", mistake: "wave-or-frequency", work: [`${second} / ${num(first)}`] },
        { ...factor("Larger", k * k), why: "Neither energy nor momentum of a photon goes with a square. Both go with 1 over the wavelength.", mistake: "power-left-out", work: [`${num(k)}² = ${num(k * k)}`] },
        { text: "It is the same", value: "same", why: "All photons have the same speed, but not the same momentum. For light it does not come from mass and speed. It is energy divided by c.", mistake: "light-cannot-push" },
      ],
      solution: [`A photon has the energy ħω and the momentum ħk.`, "Both go with 1 over the wavelength, because ω and k do.", `${num(first)} / ${second} = ${num(k)}, so the second photon has ${num(k)} times as much.`],
      sense: k > 1e4 ? "Many weak photons do not make one strong one. That is why a single X-ray can knock an electron out of an atom, and a whole room full of red light cannot." : "Ultraviolet light gives you a sunburn, and red light does not, however long you sit in it.",
      proof: () => { const speed = 2.998e8, turns = (nm: number) => speed / (nm * 1e-9); return factor("Larger", turns(second) / turns(first)).value; },
    };
  }
  if (level === 2) {
    const wave = r.pick([1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30]), turn = r.pick([60, 90, 120, 180, 45, 135, 150]), c0 = cos(turn), grow = STEP * (1 - c0), after = wave + grow;
    if (r.chance(0.55)) {
      const lost = (100 * grow) / after;
      if (lost < 4) return null;
      return {
        question: `A photon with a wavelength of ${wave} pm (thousandths of a nanometer) hits an electron and turns through ${turn}°. What percent of its energy does it hand to the electron? The number h/(m c) is ${STEP} pm, and cos ${turn}° = ${num(c0)}.`,
        right: { value: lost, why: `The wave grows from ${wave} to ${num(after, 5)} pm. Energy goes with 1 over the wavelength, so ${wave} / ${num(after, 5)} = ${num(wave / after)} of it is left, and ${num(lost)}% has gone.` },
        wrong: [
          { value: (100 * grow) / wave, why: "That is by what percent the wave has grown. The energy goes the other way, with 1 over the wavelength, and its percent is another one.", mistake: "wave-or-frequency", work: [`${num(grow, 4)} / ${wave} = ${num(grow / wave)}`] },
          { value: (100 * wave) / after, why: "That is what the photon keeps. The electron gets the rest.", mistake: "stopped-early", work: [`${wave} / ${num(after, 5)} = ${num(wave / after)}`] },
          { value: (100 * STEP) / (wave + STEP), why: `You left the angle out. The growth is ${STEP} × (1 − cos θ).`, mistake: "angle-turned", work: [`${STEP} / (${wave} + ${STEP}) = ${num(STEP / (wave + STEP))}`] },
        ],
        typed: { unit: "%", hint: "Find the new wavelength first. The energy goes with 1 over the wavelength." },
        solution: [`Growth: ${STEP} × (1 − ${inside(c0)}) = ${num(grow)} pm, so the new wave is ${num(after, 5)} pm long.`, `Energy goes with 1 over the wavelength. What is left is ${wave} / ${num(after, 5)} = ${num(wave / after, 4)} of the old energy.`, `The electron gets 1 − ${num(wave / after, 4)} = ${num(1 - round(wave / after, 4))}, or ${num(lost)}%.`],
        sense: "The shorter the wave, the larger the share. For visible light it is next to nothing.",
        proof: () => 100 * (1 - afterHit(STEP / wave, turn) / (STEP / wave)),
      };
    }
    // What is written down is rounded to a hundredth of a picometer, and the sums go on from there.
    const end = Math.round(after * 100) / 100, grew = round(end - wave, 6), part = grew / STEP;
    return {
      question: `${wave < 6 ? "Gamma rays" : "X-rays"} of ${wave} pm fall on ${r.pick(["a block of carbon", "a plastic plate", "a tank of water"])}. In one direction you find some of them with ${num(end)} pm. Through what angle were they turned? The number h/(m c) is ${STEP} pm. A pm is a thousandth of a nanometer.`,
      right: { value: turn, why: `The growth is ${num(end)} − ${wave} = ${num(grew)} pm, so 1 − cos θ = ${num(grew)} / ${STEP} = ${num(part, 4)}, and cos θ = ${num(turn === 90 ? 0 : 1 - part)}. That is ${turn}°.` },
      wrong: [
        ...(1 - c0 <= 1 && turn !== 90 ? [{ value: angle(1 - c0), why: `You took ${num(part)} for the cosine. It is 1 − cos θ.`, mistake: "angle-turned", work: [`cos θ = ${num(part)}`, `θ = ${num(angle(1 - c0))}°`] }] : []),
        ...(turn === 180 ? [] : turn !== 90 ? [{ value: 180 - turn, why: "You measured from straight back. The angle counts from the direction in which the photon was going.", mistake: "angle-turned", work: [`180° − ${turn}° = ${180 - turn}°`] }] : [{ value: 180, why: "Straight back the growth is twice h/(m c). Here it is just once.", mistake: "angle-turned", work: ["Largest growth, so straight back"] }]),
        { value: (180 * (1 - c0)) / 2, why: "You let the angle grow in step with the shift. The shift goes with 1 − cos θ, and that does not grow evenly with the angle.", mistake: "power-left-out", work: [`${num(grew)} / ${num(2 * STEP)} = ${num(part / 2)}`, `${num(part / 2)} × 180° = ${num((180 * (1 - c0)) / 2)}°`] },
        { value: angle((wave / after)), why: "You took the ratio of the wavelengths for the cosine. The angle comes in through 1 − cos θ and the growth in picometers.", mistake: "fixed-not-share", work: [`${wave} / ${num(end)} = ${num(wave / end)}`, `θ = ${num(angle(wave / after))}°`] },
      ].filter((w) => w.value > 1),
      typed: { unit: "°", hint: "By how much has the wave grown? Divide by 2.43 pm. That is 1 − cos θ." },
      solution: [`The wave has grown by ${num(end)} − ${wave} = ${num(grew)} pm.`, `The growth is ${STEP} × (1 − cos θ), so 1 − cos θ = ${num(grew)} / ${STEP} = ${num(part, 4)}.`, `cos θ = 1 − ${num(part, 4)} = ${num(turn === 90 ? 0 : 1 - part)}, and the angle is ${turn}°.`],
      sense: `${turn > 90 ? "The growth is more than 2.43 pm, so the photon has been thrown back, beyond 90°." : turn === 90 ? "Exactly 2.43 pm of growth always means a right angle." : "The growth is less than 2.43 pm, so the photon still goes forward, at less than 90°."}`,
      // Another way: turn the angle until energy and momentum both come out right.
      proof: () => solve((t) => afterHit(STEP / wave, t) - (STEP / after) * (1 + 1e-9), 0, 180),
    };
  }
  const kind = r.int(0, 2), p = r.pick([0.2, 0.25, 0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 8, 10, 20]), turn = r.pick([60, 90, 120, 180]), c0 = cos(turn), below = 1 + p * (1 - c0), after = p / below, rest = 0.511;
  if (kind === 0) {
    const mev = p * rest, value = after * rest;
    return {
      question: `A gamma ray has an energy of ${num(mev)} million electronvolts, ${p === 1 ? "just" : `${num(p)} times`} the rest energy of an electron. It hits an electron at rest and turns through ${turn}°, and cos ${turn}° = ${num(c0)}. How much energy does it have afterwards, in rest energies of the electron? In the units with c = 1 and m = 1, 1/p′ − 1/p = 1 − cos θ.`,
      right: { value: after, why: `1/p′ = 1/${num(p)} + ${num(1 - c0)} = ${num(1 / p + 1 - c0, 4)}, so p′ = ${num(after, 4)} rest energies. That is ${num(value)} million electronvolts.` },
      wrong: [
        { value: p - after, why: "That is what the electron gets.", mistake: "stopped-early", work: [`${num(p)} − ${num(after, 4)} = ${num(p - after)}`] },
        { value: 1 / p + 1 - c0, why: "That is 1/p′. It still has to be turned over.", mistake: "upside-down", work: [`1/${num(p)} + ${num(1 - c0)} = ${num(1 / p + 1 - c0, 4)}`] },
        { value: p, why: "The electron flies off with energy, and it can come from nowhere but the photon.", mistake: "light-cannot-push", work: ["Same photon, same energy"] },
        { value: p / (1 + p * (1 + c0)), why: "The part with the angle is 1 − cos θ, not 1 + cos θ. Straight on it must be zero.", mistake: "angle-turned", work: [`1/p′ = 1/${num(p)} + ${num(1 + c0)} = ${num(1 / p + 1 + c0, 4)}`, `p′ = ${num(p / (1 + p * (1 + c0)))}`] },
      ],
      typed: { unit: "rest energies", hint: "Work with 1/p. It grows by 1 − cos θ." },
      solution: ["In these units the energy of a photon is p, and 1/p is its wavelength counted in h/(m c).", `Before, 1/p = 1/${num(p)} = ${num(1 / p, 4)}. The hit adds 1 − cos θ = ${num(1 - c0)}.`, `1/p′ = ${num(1 / p + 1 - c0, 4)}, so p′ = ${num(after, 4)}.`],
      sense: `The photon keeps ${num((100 * after) / p)}% of its energy.${turn === 180 && p > 2 ? " However strong it was before, straight back it never keeps more than half a rest energy." : ""}`,
      proof: () => afterHit(p, turn),
    };
  }
  if (kind === 1) {
    const kick = Math.sqrt(p * p + after * after - 2 * p * after * c0);
    return {
      question: `Measure so that c = 1, and count energies and momenta in rest energies of the electron. A photon of momentum ${num(p)} hits an electron at rest and turns through ${turn}°, with cos ${turn}° = ${num(c0)}. Afterwards it has the momentum ${num(after, 4)}. How large is the momentum of the electron?`,
      right: { value: kick, why: `It is the difference of the two photon arrows: P² = ${num(p)}² + ${num(after, 4)}² − 2 × ${num(p)} × ${num(after, 4)} × ${inside(c0)} = ${num(kick * kick, 4)}, so P = ${num(kick)}.` },
      wrong: [
        { value: p - after, why: `That is the energy that the electron gained. Momentum has a direction, and the two photon arrows point different ways.`, mistake: "energy-is-momentum", work: [`${num(p)} − ${num(after, 4)} = ${num(p - after)}`] },
        { value: Math.sqrt(p * p + after * after + 2 * p * after * c0), why: "You added the two arrows. What the electron gets is the difference: before minus after.", mistake: "angle-turned", work: [`√(${num(p)}² + ${num(after, 4)}² + 2 × ${num(p)} × ${num(after, 4)} × ${inside(c0)}) = ${num(Math.sqrt(p * p + after * after + 2 * p * after * c0))}`] },
        { value: p, why: "That is all the momentum that the photon brought. But it leaves with some, in another direction, and the electron gets the difference of the two arrows.", mistake: "way-back", work: ["The photon hands over its momentum"] },
        { value: kick * kick, why: "That is P². The root is still missing.", mistake: "stopped-early", work: [`P² = ${num(kick * kick, 4)}`] },
      ].filter((w) => w.value > 0.01),
      typed: { unit: "", hint: "Draw the arrow of the photon before and after. The electron gets the difference of the two." },
      solution: ["Momentum is kept, as an arrow. What the electron gets is the photon's arrow before minus the arrow after.", `For the difference of two arrows: P² = p² + p′² − 2 p p′ cos θ${turn === 90 ? ", and here cos θ = 0" : ""}.`, `P² = ${num(p * p, 4)} + ${num(after * after, 4)} ${sign(-2 * p * after * c0, 4)} = ${num(kick * kick, 4)}.`.replace("+ 0 =", "="), `P = √${num(kick * kick, 4)} = ${num(kick)}.`],
      sense: turn === 180 ? "Straight back is the simplest case: the photon's momentum turns around, and the electron gets both parts, one after the other." : `Check with energy. The electron has E = 1 + ${num(p)} − ${num(after, 4)} = ${num(1 + p - after, 4)}. E² is ${num((1 + p - after) ** 2, 4)}, and P² + 1 must be the same.`,
      // Another way: only energy. The electron has 1 + p − p′, and E² = P² + 1.
      proof: () => { const E = 1 + p - after; return Math.sqrt(E * E - 1); },
    };
  }
  const pm = r.pick([0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10]), keV = 1240 / pm, given = keV * (1 - pm / (pm + STEP * (1 - c0)));
  return {
    question: `A photon with a wavelength of ${num(pm, 4)} pm hits an electron at rest and turns through ${turn}°, and cos ${turn}° = ${num(c0)}. How much energy does the electron get, in thousand electronvolts? A photon of wavelength λ has 1,240/λ of them if λ is in pm (thousandths of a nanometer), and h/(m c) is ${STEP} pm.`,
    right: { value: given, why: `Before: 1,240 / ${num(pm, 4)} = ${num(keV, 5)}. The wave grows by ${num(STEP * (1 - c0), 4)} pm, so after: 1,240 / ${num(pm + STEP * (1 - c0), 4)} = ${num(keV - given, 5)}. The electron gets the difference, ${num(given, 4)}.` },
    wrong: [
      { value: keV - given, why: "That is what the photon has left.", mistake: "stopped-early", work: [`1,240 / ${num(pm + STEP * (1 - c0), 4)} = ${num(keV - given, 5)}`] },
      { value: 1240 / (STEP * (1 - c0)), why: "You put the growth of the wave into the energy formula. But energy goes with 1 over the wavelength, so work out both energies first, and then take the difference.", mistake: "wave-or-frequency", work: [`1,240 / ${num(STEP * (1 - c0), 4)} = ${num(1240 / (STEP * (1 - c0)))}`] },
      { value: keV, why: "A photon that is thrown aside keeps a part of its energy. It would have to vanish to give all of it.", mistake: "way-back", work: [`1,240 / ${num(pm, 4)} = ${num(keV, 5)}`] },
    ],
    typed: { unit: "thousand eV", hint: "Energy of the photon before, energy after. The electron gets the difference." },
    solution: [`Before the hit the photon has 1,240 / ${num(pm, 4)} = ${num(keV, 5)} thousand electronvolts.`, `Its wave grows by ${STEP} × ${num(1 - c0)} = ${num(STEP * (1 - c0), 4)} pm, to ${num(pm + STEP * (1 - c0), 4)} pm.`, `After the hit it has 1,240 / ${num(pm + STEP * (1 - c0), 4)} = ${num(keV - given, 5)}.`, `The electron gets ${num(keV, 5)} − ${num(keV - given, 5)} = ${num(given, 4)} thousand electronvolts.`],
    sense: "Energy is kept: what the photon lost, the electron has. A counter for gamma rays works in just this way.",
    proof: () => keV * (1 - (afterHit(STEP / pm, turn) * pm) / STEP),
  };
};

const ideas: Idea[] = [
  {
    id: "squeezed-time", name: "Old news, tightly packed",
    spot: "Something fast sends flashes, talks or moves, and you are asked how long it lasts for you, when you see it, or how quick it looks.",
    teach: [
      "A friend drives home to you across the country, 500 km a day, and mails a postcard every evening. The mail truck does 1,000 km a day. Each card starts 500 km nearer than the one before, so it saves half a day on the way. Written one day apart, the cards reach you half a day apart. Nobody hurried, and the news is packed twice as tightly.",
      "Light is the mail truck. A thing that comes at a speed v has moved v T nearer after a time T, so its last light saves v T/c. What took the time T out there reaches you in T (1 − v/c). Drive away instead, and every card has farther to go: T (1 + v/c).",
      "All that happens on board reaches you like a film played too fast. At 0.9 of light speed it runs 10 times too fast. A jump to the side covers the same distance in a tenth of the time, so it looks 10 times as quick. And how much its speed changes in each second looks 10 × 10 = 100 times larger, because the time comes in twice.",
    ],
    see: {
      demo: { plot: "cusps" },
      guess: "Set the speed to 0.8 and read off how much the time is squeezed and how much stronger the field is. Then guess both numbers for 0.9. Will they be a little larger, or twice as large?",
      saw: "At 0.8 the time is squeezed 5 times and the field is 25 times stronger. At 0.9 it is 10 and 100. What counts is how much is missing to light speed. Halve that, and the squeeze doubles.",
    },
    plan: [
      "Pick the events: the first flash and the last, or the start and the end of a motion.",
      "For each one write down when it happens and how far away it is at that moment.",
      "Time seen = time sent + distance / c. In light-minutes and minutes this is one plain sum.",
      "Take the difference of the times seen. That is how long it lasts for you.",
      "Check the direction: coming squeezes, going away stretches.",
    ],
    say: {
      ask: "In a telescope a cloud of gas seems to move at three times the speed of light. Has relativity failed?",
      points: ["The cloud flies almost straight at us, close to light speed", "Its later light has much less far to go than its earlier light", "So we see years of its trip within a short time", "The cloud itself is slower than light"],
      model: "No. The cloud flies almost straight at us, nearly as fast as its own light. The light from the end of its trip had much less far to go than the light from the start, so the two arrive close together. We see perhaps ten years of travel within one or two years. The motion looks too fast because the news is squeezed. The cloud itself stays below the speed of light.",
    },
    step: "What reaches you is old news",
    before: { lesson: "electromagnetic-radiation", what: "why news about a charge travels at the speed of light, and how a field follows the acceleration of the charge" },
    make: squeezedTime,
  },
  {
    id: "electron-flash", name: "How fast electrons make X-rays",
    spot: "There is a γ in the thousands, a ring, or a row of magnets, and you are asked for a wavelength, a frequency or how far the electron lags behind its light.",
    teach: [
      "Let an electron race a flash of light over one kilometer. With γ = 1,000 it loses by half a millimeter. That tiny lag is the key to everything here. Whatever the electron sends forward on this whole kilometer lies in front of it within half a millimeter.",
      "Where does the half millimeter come from? Relativity says 1/γ² = 1 − v²/c², and that is (1 − v/c)(1 + v/c). The second bracket is as good as 2. So 1 − v/c = 1/(2γ²), here one part in two million. Twice the γ makes the lag four times smaller.",
      "Shake the electron evenly with magnets that repeat every L. Per period the light gains L/(2γ²), and the next crest starts that far behind the last. So centimeters of magnet become nanometers of light.",
      "In a ring there is only one shake for each pass. The beam is a narrow cone, about 1/γ wide, so it points at you for only 1/γ of a turn. Squeezed by γ² more, the flash lasts about 1/γ³ of a turn, and the light reaches up to about γ³ times the turns per second.",
    ],
    see: {
      demo: { plot: "cusps" },
      guess: "Look at the peak in the middle, where the charge comes straight at you. At a speed of 0.3 the upper half of the curve takes 0.4 of a turn and the dip beside it 0.6. How will peak and dips look at 0.95?",
      saw: "The peak has shrunk to a narrow point, and the dips fill four fifths of the turn. The charge spends half of its time in the upper half of its circle, as before. But you see that half go by in a fifth of the turn, and the tip in an instant. This instant is the flash.",
    },
    plan: [
      "Ask what the light gains on the electron: 1 − v/c = 1/(2γ²) of the way.",
      "Magnets in a row: one period L gives one wave, L/(2γ²) long.",
      "One bend or a ring: the highest frequency is about γ³ times the turns per second.",
      "If γ or the magnets change, ask what happens to the circle: p = q B r.",
      "Put in the powers last, and check: a larger γ must mean shorter waves.",
    ],
    say: {
      ask: "Magnets that repeat every two centimeters give X-rays of a few nanometers. Where does the factor of ten million come from?",
      points: ["The electron is shaken once in each period of the magnets", "Its light goes ahead, but only a tiny bit faster than the electron", "The lead per period is L/(2γ²)", "That lead is the distance between two crests"],
      model: "The electron is shaken once every two centimeters, and with each shake it sends out a crest. But it runs right behind its own light. In those two centimeters the light gets ahead by only 1/(2γ²) of the way, about one part in eight million when γ is 2,000. So the next crest starts just a few nanometers behind the last one. This small lead is the wavelength.",
    },
    step: "Electrons in a ring",
    before: { lesson: "relativistic-energy", what: "what γ is, and how energy and momentum grow near the speed of light" },
    make: electronFlash,
  },
  {
    id: "telling-light", name: "What light tells about its source", concept: true,
    spot: "You are given what the light is like, its colors, lines, polarization or shift, and asked what makes it or how the source moves.",
    teach: [
      "Be a detective with four clues, and check them one by one. First: sharp colors, or a smooth spread? Sharp ones are fingerprints of atoms. A smooth spread comes from hot dense matter or from free charges that are jerked about.",
      "Second: does it change when you turn a polarizing filter? Atoms in a gas shake in every direction. Electrons bent by one magnetic field shake along one line. Third: do the fingerprints sit in their places? If all of them are shifted by one common factor, the source moves, toward you or away.",
      "Fourth: how bright and what color is it, on the whole? That comes last, because it can mislead. It mixes up strength, size, distance and temperature. A clue is good if only one thing can cause it.",
    ],
    see: {
      demo: { plot: "starlight" },
      guess: "The upper curve is a star with dark lines, the lower one a lamp in the laboratory. Which lamps fit the star: 1 hydrogen, 2 helium, 3 sodium, 4 calcium? Go through them and compare the places of the lines.",
      saw: "All lines of hydrogen, sodium and calcium are found in the star, and none of the helium lines. Now imagine that every dark line sat one percent farther to the right. You would still know the pattern, and you would know that the star is moving away.",
    },
    plan: [
      "Sharp colors or a smooth spread?",
      "Polarized or not?",
      "Are known lines in their places, or all shifted by the same factor?",
      "Only then ask about brightness and color, and what else could cause them.",
    ],
    say: {
      ask: "How can anybody know that a red galaxy is moving away, and is not made of red stars?",
      points: ["Atoms have sharp lines at known wavelengths", "In the galaxy's light the whole pattern of lines is shifted", "All lines are stretched by the same factor", "Red or cool stars would leave the lines in their places"],
      model: "We do not go by the color. Atoms such as hydrogen have sharp lines at wavelengths we know from the laboratory. In the light of the galaxy we find the same pattern, but every line has a longer wave, all by the same factor. Cool or red stars would look redder with their lines still in place. Only motion away from us stretches everything alike.",
    },
    step: "The same light in the sky",
    before: { lesson: "polarization", what: "what polarized light is, and what a filter does to it" },
    make: tellingLight,
  },
  {
    id: "doppler", name: "The shift of a moving lamp",
    spot: "A source moves toward you, away or past you, and you need the frequency or wavelength you receive, or its speed from the shift.",
    teach: [
      "Take a lamp that sends one crest every second by its own clock, and let it come at you at 0.6 of light speed. Ask two questions, always the same two.",
      "First the clock. The lamp is a moving clock, and it runs slow by √(1 − 0.36) = 0.8. So by your clock it sends a crest every 1.25 seconds. Second the way. Between two crests it comes 0.6 × 1.25 light-seconds nearer, so they arrive only 1.25 × 0.4 = 0.5 seconds apart. You receive 2 crests a second. Going away it would be 1.25 × 1.6 = 2 seconds, so half a crest each second. The two answers, 2 and ½, are each other's inverse.",
      "If the lamp moves at an angle, only the part of its motion toward you changes the way, and that part is v cos θ. The clock does not ask where the lamp is going. So at 90°, where the way does not change at all, 0.8 of the frequency is left.",
    ],
    see: {
      demo: { plot: "dopplerangle" },
      guess: "Leave the speed at 0.5 and the angle at 90°. The lamp gets neither nearer nor farther. Is there a shift? Then look for the angle at which the frequency comes out unchanged.",
      saw: "At 90° the frequency is 0.87 times what was sent: the slow clock alone. At 75° it is 0.99 times, nearly unchanged. There the lamp still comes a little nearer, and this just makes up for its slow clock.",
    },
    plan: [
      "Coming or going? Say first whether the frequency goes up or down.",
      "Straight at you: factor √((1 + v/c)/(1 − v/c)). Away from you it is the inverse. At an angle: √(1 − v²)/(1 − v cos θ), with c = 1.",
      "For a wavelength, turn the factor over.",
      "If the speed is asked, square the ratio first. Then (ratio² − 1)/(ratio² + 1) is v/c.",
      "Far below light speed the share v/c alone will do.",
    ],
    say: {
      ask: "With sound it matters whether the siren moves or you do. Why does it not matter with light?",
      points: ["Sound has the air, and one can tell who moves through it", "Light needs nothing to travel in", "If the lamp moves, its clock runs slow. If you move, yours does", "With the slow clock put in, both ways of telling it give the same formula"],
      model: "Sound travels in air, so one can say who is moving through the air, and the two cases really differ. Light has nothing like that. If I say the lamp moves, its crests are crowded and its clock is slow. If I say that I move, I run into the crests and my own clock is slow. Work both out, and the same formula comes out. If it did not, light would tell us who is truly at rest.",
    },
    step: "The lamp is moving",
    before: { lesson: "special-relativity", what: "why a moving clock runs slow, and by how much" },
    make: doppler,
  },
  {
    id: "counting-crests", name: "Everyone counts the same crests",
    spot: "Two people who move differently look at the same wave, or you are given ω and k and asked for the new ones.",
    teach: [
      "Two people watch a boat go from a pier to a buoy. They may quarrel about how long it took and how far it was, because their clocks and rulers differ. But if 40 crests passed under the boat, then 40 it is. Someone in the boat could have dropped a pebble into a jar at each one, and the jar holds 40 pebbles for everybody.",
      "How many is it? If the boat stayed at the pier, frequency × time crests would pass. It moves along with the waves, so as many as there are wavelengths on its way have not caught up with it. Crests = f t − x/λ. Written with angles this is ωt − kx, divided by 2π.",
      "So ωt − kx has the same value for everyone, though t and x are different for everyone. Then ω and k have to change in just such a way that they make up for it. They mix as t and x do: new ω = (ω − v k)/√(1 − v²), and new k = (k − v ω)/√(1 − v²).",
      "And as t² − x² is the same for everyone, so is ω² − k². For light it is zero. For the wave of an electron it is the square of its mass, in units where c and ħ are 1.",
    ],
    see: {
      demo: { plot: "emwave" },
      guess: "This is a radio wave of 100 MHz, so 3 m long. Put your finger on a crest at time 0. At which place is the same crest after 20 billionths of a second? How many crests pass someone who sits still at that place in the meantime?",
      saw: "The crest has moved 6 m, two wavelengths. Someone who sits still sees 2 crests go by in this time, and someone who runs with the crest sees none. Crests = frequency × time − distance / wavelength: 2 − 2 = 0.",
    },
    plan: [
      "Name the two events between which you count, and write down t and x between them.",
      "Crests = f t − x/λ if you go along with the wave, and f t + x/λ if you go against it.",
      "For someone who moves, use new ω = (ω − v k)/√(1 − v²), or the same with ω and k exchanged for the new k.",
      "Check with something that must stay the same: the count, or ω² − k².",
    ],
    say: {
      ask: "Two people disagree about the frequency of a wave and about its length. Is one of them wrong?",
      points: ["No, both are right about what they measure", "Their clocks and rulers differ, and they meet the crests at different rates", "The number of crests between two events is the same for both", "From that number it follows how their frequencies and wavelengths belong together"],
      model: "Neither of them is wrong. They move differently, so they meet the crests at different rates, and their clocks and rulers do not agree either. But let them pick two events, like two snaps of a finger, and count the crests between them. They get the same number, for a count does not depend on who counts. That one fact fixes how their frequencies and wavelengths belong together.",
    },
    step: "How ω and k mix",
    before: { lesson: "space-time", what: "how time and place mix for someone who moves, and what stays the same" },
    make: countingCrests,
  },
  {
    id: "tilted-starlight", name: "The sky of a moving observer",
    spot: "Someone moves and looks at stars: by how much is their light tilted, where are they seen, how many of them are in front?",
    teach: [
      "Hold a long straw upright in falling rain and stand still. A drop falls through without touching the side. Now walk. While the drop falls, the straw moves on, and the drop hits the wall behind. To let it through, you must lean the top of the straw forward. So the rain seems to come from a place farther ahead.",
      "A telescope is such a straw. In the time in which light goes 10,000 parts down, the Earth goes 1 part sideways. The tilt is 1/10,000 in radians, about 20 arcseconds. For planets this v/c is the whole story.",
      "Near light speed you need the full rule, cos θ′ = (cos θ + v)/(1 + v cos θ), with all angles counted from straight ahead. The cosine is 1 in front and −1 behind. Speed pushes every cosine toward 1, so it pushes every star toward the front. What was beside you, with cosine 0, now has the cosine v.",
      "Read the other way around, the rule tells what a fast lamp does. Whatever it sends out evenly on all sides is, for us, crowded into a cone around its motion.",
    ],
    see: {
      demo: { plot: "skycrowd" },
      guess: "At half the speed of light three quarters of all stars are in the front half of your view. What speed is needed for nine tenths? Guess, then slide until the reading says 90%.",
      saw: "It takes 0.8 of light speed. The share in the front half is (1 + v)/2. At this speed a star straight to the side is seen at 37°, for cos 37° is 0.8.",
    },
    plan: [
      "Slow, like a planet? Then the tilt is v/c in radians. Times 206,265 it is in arcseconds.",
      "Fast? Count every angle from straight ahead and write down its cosine. Behind you it is below zero.",
      "Put it into cos θ′ = (cos θ + v)/(1 + v cos θ). From the seen angle back to the real one, turn the sign of v.",
      "Go from the cosine back to the angle, and check: every star must have moved toward the front.",
    ],
    say: {
      ask: "Why does flying fast crowd the stars in front of you, when nobody has moved the stars?",
      points: ["What you see is the direction from which light arrives", "You move while the light comes in, as in rain", "So all light seems to come from farther ahead", "The faster you go, the stronger the tilt"],
      model: "I do not see where the stars are, I see from where their light arrives. When I run through rain that falls straight down, it hits me from the front. With starlight it is the same. My own motion tilts the direction of all the light, always toward the front. At everyday speeds this is a few arcseconds. Near light speed even stars that are really behind me are seen ahead.",
    },
    step: "The tilt for every star",
    before: { lesson: "space-time", what: "how measurements change for someone who moves" },
    make: tiltedStarlight,
  },
  {
    id: "light-push", name: "The push of light",
    spot: "Light falls on something, and you need its momentum or force: a sail, a mirror, a black plate, a grain of dust.",
    teach: [
      "Think of rain on a large umbrella. Each drop brings a little momentum, and many drops a second make a steady push. Light is a rain of energy, and each joule of it brings 1/c of momentum. That is 3 billionths of a kg·m/s for one joule. It is little because c is so large.",
      "Where does the 1/c come from? The electric field shakes a charge sideways, and the magnetic field, which is c times weaker, pushes the moving charge forward. The work done each second is the force times v, and the forward push is the same thing divided by c. So the push is always the power taken in, divided by c.",
      "Now ask what becomes of the light. Black keeps it: once the momentum. A mirror throws it back: first it has to stop the light, then to send it off the other way, twice the momentum. For a mixture, add the parts. If light comes in at a slant, less of it is caught, and only the part of its momentum that points into the mirror is turned around.",
    ],
    plan: [
      "How much light arrives? Watts per square meter × area gives watts. For a single flash take the joules.",
      "Divide by c, once: watts give newtons, joules give kg·m/s.",
      "Does the light stay or go back? What stays counts once, what goes straight back counts twice.",
      "If the motion is asked, divide the force by the mass. Farther from the Sun there is less light, with 1/r².",
      "Check the power of ten. The push of light is nearly always tiny.",
    ],
    say: {
      ask: "Light has no mass. How can it push a sail?",
      points: ["Momentum does not need mass. Light has p = E/c", "The fields of the light push the charges in the sail, sideways and also forward", "When light is stopped or turned around, its momentum changes, and the sail takes the difference", "The push is small because c is large"],
      model: "Mass times velocity is only the rule for slow things that have mass. Light has energy, and with it the momentum energy divided by c. The electric field shakes the charges in the sail sideways, and the magnetic field pushes these moving charges forward. Each bit of light that is stopped hands over its momentum, and each bit that is sent back hands over twice as much. It is tiny, because c is so large, but in empty space it adds up.",
    },
    see: {
      demo: { plot: "massshell" },
      guess: "Set the mass to 2 and the momentum to 3, and read off the energy. Then take the mass away step by step, down to 0. Does the momentum have to disappear along with the mass?",
      saw: "The energy falls from 3.61 to 3 and stops there, on the line for light. The momentum is still 3, with no mass at all, and the speed is that of light. In the units of this graph energy and momentum are then the same number. In ordinary units that is E = p c, or p = E/c.",
    },
    step: "Light pushes",
    before: { lesson: "momentum", what: "what momentum is, and that force is momentum per second" },
    make: lightPush,
  },
  {
    id: "photon-kick", name: "One photon hits one electron",
    spot: "Single photons are in play: their energy or momentum, or an X-ray that bounces off an electron and comes away with a longer wave.",
    teach: [
      "Roll a marble at another marble that lies still. The first one is turned aside and is slower afterwards, because the second one has rolled away with some of the energy. A sharp turn costs more than a slight one. With a photon it is the same, except that a photon cannot get slower. It pays in another way: with a lower frequency, so with a longer wave.",
      "How much longer? The bill is written in wavelength, and it is always 0.00243 nm × (1 − cos θ). Straight on, θ = 0, there was no hit and nothing to pay. At a right angle it is just 0.00243 nm, and straight back twice that, the most there is.",
      "It is a fixed fee, not a percentage. That is why it goes unnoticed with visible light, whose waves are 200,000 times as long, and takes half the energy of a gamma ray.",
      "The fee comes from two accounts that must both balance: energy, and momentum as an arrow. In units with c = 1 and the electron's mass 1, a photon has energy p and momentum p, and the two accounts together say 1/p′ − 1/p = 1 − cos θ.",
    ],
    plan: [
      "Write down 1 − cos θ. It must be 0 for straight on and 2 for straight back.",
      "Growth of the wave = 0.00243 nm × (1 − cos θ), or 2.43 pm × (1 − cos θ).",
      "New wavelength = old one + growth.",
      "For energies and momenta go through 1 over the wavelength. A longer wave has less.",
      "The electron gets what is missing: the difference of the energies, and the difference of the two arrows.",
    ],
    say: {
      ask: "What did Compton's X-rays show that a plain wave could not explain?",
      points: ["A wave would shake the electron at its own frequency, and the light sent out would have that frequency", "Compton found a longer wave after the hit", "The growth depends only on the angle", "It fits a single packet that bounces off the electron and loses energy to it"],
      model: "If light were only a wave, it would shake the electron at its own frequency, and the electron would send out light of that same frequency. Compton found X-rays that came away with a longer wave, and the change depended only on the angle. That is what you get if one packet with energy and momentum hits one electron like a ball, and the electron flies off with a part of the energy.",
    },
    step: "Work one through: the kick",
    before: { lesson: "relativistic-energy", what: "the energy of a particle at rest, and how energy and momentum belong together" },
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
        { value: 60, why: "That is how long the ship was sending. But the end of the message set out from much nearer than its beginning, so it has less far to go.", mistake: "seen-when-sent", work: ["Sent for 60 s, received for 60 s"] },
        { value: 117, why: "That is for a ship that flies away. This one comes nearer, so its message is squeezed.", mistake: "toward-and-away", work: ["60 × (1 + 0.95) = 117"] },
        { value: 18.7, why: "That is 60 × √(1 − 0.95²), the slow clock. But the 60 seconds are already by your clocks. What is left to do is the way of the light.", mistake: "one-effect-only", work: ["√(1 − 0.9025) = 0.312", "60 × 0.312 = 18.7"] },
      ],
      solution: ["In 60 seconds the ship flies 0.95 × 60 = 57 light-seconds toward you.", "So the end of the message has 57 light-seconds less to go than the beginning, and saves 57 seconds.", "The whole message reaches you in 60 − 57 = 3 seconds. In one line: 60 × (1 − 0.95) = 3."],
      sense: "At exactly light speed the ship would arrive together with its whole message. At 0.95 it nearly does.",
    },
    // You double γ from 2000 to 4000 and keep the same magnets. How many times higher do the frequencies reach?
    um265x: {
      idea: "electron-flash", level: 2,
      typed: [
        { value: 8, why: "γ³ does grow 8 times. But the circle is twice as wide now, so there are only half as many turns a second.", mistake: "stopped-early", work: ["2 × 2 × 2 = 8"] },
        { value: 2, why: "You let the frequency grow in step with γ. The flash gets shorter with γ³.", mistake: "power-left-out", work: ["2 times γ, 2 times the frequency"] },
        { value: 16, why: "You multiplied by the 2 for the wider circle. A wider circle means fewer turns a second, so you have to divide.", mistake: "upside-down", work: ["8 × 2 = 16"] },
      ],
      solution: ["The highest frequency is about γ³ × the turns per second.", "γ doubles, so γ³ grows 2 × 2 × 2 = 8 times.", "The electron runs at practically the same speed on a circle twice as wide, so it makes half as many turns a second.", "Together 8 × ½ = 4 times."],
      sense: "It has to be more than 2, since the flash gets so much shorter, and less than 8, since the ring got larger.",
    },
    // What shows that part of the Crab Nebula's light comes from electrons circling in magnetic fields?
    "1b1yc03": {
      idea: "telling-light", level: 1, options: [{ mistake: "looks-decide" }, { mistake: "looks-decide" }, null],
      solution: ["Ask what each of the two sources would send. Hot gas: sharp colors of its atoms, shaking in every direction.", "Electrons bent by a magnetic field: short flashes with all colors in them, shaking level with the circle.", "The light of the Crab has a smooth spread and is strongly polarized. That fits the electrons and not the gas."],
      sense: "Other parts of the same cloud do shine with sharp colors. Those are threads of hot gas.",
    },
    // Electrons with γ = 2000 pass weak magnets that repeat every 2 cm. How long is the light wave?
    "1n6t6ob": {
      idea: "electron-flash", level: 2,
      typed: [
        { value: 5, why: "You divided by γ² and left out the 2. 1/γ² is (1 − v/c)(1 + v/c), and the second bracket is nearly 2.", mistake: "stopped-early", work: ["20 million / 4 million = 5"] },
        { value: 5000, why: "The γ comes in squared. The lag behind light is 1/(2γ²) of the way.", mistake: "power-left-out", work: ["20 million / (2 × 2,000) = 5,000"] },
        { value: 0.25, why: "A power of ten slipped. 2 cm are 20 million nanometers, not 2 million.", mistake: "lost-units", work: ["2 million / 8 million = 0.25"] },
        { value: 0.4, why: "The fraction is upside down. Longer magnets must give longer waves.", mistake: "upside-down", work: ["8 million / 20 million = 0.4"] },
      ],
      solution: ["In one period of the magnets the electron flies 2 cm, or 20 million nm, and is shaken once.", "Its light gets ahead by 1 − v/c = 1/(2γ²) of this way. 2 × 2,000² = 8 million.", "The lead is 20 million / 8 million = 2.5 nm. The next crest starts that far behind the last one, so this is the wavelength."],
      sense: "Visible light has 400 to 700 nm, so this is far beyond it, among the X-rays.",
    },
    // A ship flies away. Its lamp shines at 500 nm, but you receive 1000 nm. How fast is it going, in percent of light speed?
    bijbp9: {
      idea: "doppler", level: 2,
      typed: [
        { value: 100, why: "The wave has grown by 100 percent, and you took that for v/c. That rule is only for slow things. A lamp can never quite reach the speed of light, and close to it the full rule stretches the waves without end.", mistake: "slow-rule-fast", work: ["(1,000 − 500) / 500 = 1"] },
        { value: 50, why: "The frequency has dropped by half, and you took that for v/c. With light the slow clock comes in too, and with it the root.", mistake: "one-effect-only", work: ["1 − 500 / 1,000 = 0.5"] },
        { value: 33.3, why: "You did not square the ratio. In the formula the fraction stands under a root.", mistake: "power-left-out", work: ["(1 − v/c)/(1 + v/c) = ½", "1 = 3 v/c, so v/c = 0.333"] },
        { value: 25, why: "¼ is the square of the ratio. It equals (1 − v/c)/(1 + v/c), and from there v/c still has to be set free.", mistake: "stopped-early", work: ["½ × ½ = ¼"] },
      ],
      solution: ["The wave is twice as long, so the frequency is half.", "For a source that goes away the factor is √((1 − v/c)/(1 + v/c)). Square both sides: (1 − v/c)/(1 + v/c) = ¼.", "Multiply out: 4 − 4 v/c = 1 + v/c.", "Collect: 3 = 5 v/c, so v/c = 0.6, or 60%."],
      sense: "Test it: (1 − 0.6)/(1 + 0.6) = 0.4/1.6 = ¼, and its root is ½. Right.",
    },
    // Light from nearly every distant galaxy is shifted to the red. What does that suggest?
    "6rtstx": {
      idea: "telling-light", level: 1, options: [null, { mistake: "looks-decide" }, { mistake: "looks-decide" }],
      solution: ["What is shifted is the whole pattern of lines, the fingerprints of hydrogen, calcium and others.", "Every line has a longer wave by the same factor. Red or cool stars would look redder with the lines in their old places.", "Longer waves mean a lower frequency, as from a siren that drives away. So the galaxies are moving away from us."],
      sense: "It is not that we sit in the middle. In a rising cake every raisin sees all the others move away.",
    },
    // Two people moving differently watch the same wave go by. Which of these must they agree on?
    kmvca8: {
      idea: "counting-crests", level: 1, options: [{ mistake: "own-numbers" }, null, { mistake: "own-numbers" }],
      solution: ["Frequency is crests per second, and the two meet the crests at different rates, with clocks that do not agree.", "Wavelength is meters from crest to crest at one moment, and they do not agree on meters or on what one moment is.", "But the crests between two given events can be numbered, one, two, three. That number is the same for all."],
      sense: "It is like the pages between two bookmarks. However fast you read, there are equally many.",
    },
    // The Earth moves at 30 km/s and light at 300,000 km/s. How large is the tilt in arcseconds?
    cj2p0b: {
      idea: "tilted-starlight", level: 1,
      typed: [
        { value: 0.36, why: "You took 0.0001 for degrees and multiplied by 3,600. The ratio v/c gives the angle in radians.", mistake: "lost-units", work: ["0.0001 × 3,600 = 0.36"] },
        { value: 0.0001, why: "That is the tilt in radians. The question asks for arcseconds.", mistake: "stopped-early", work: ["30 / 300,000 = 0.0001"] },
        { value: 0.00573, why: "That is the tilt in degrees. A degree has 3,600 arcseconds.", mistake: "stopped-early", work: ["0.0001 × 57.3 = 0.00573"] },
        { value: 2.06e9, why: "The fraction is upside down. The tilt must be small, because the Earth is slow next to light.", mistake: "upside-down", work: ["300,000 / 30 = 10,000", "10,000 × 206,265 = 2.06 × 10⁹"] },
      ],
      solution: ["While light falls down the telescope, the telescope moves sideways. It covers 30 / 300,000 = 0.0001 of the way of the light.", "So the light seems tilted by an angle whose sine is 0.0001. For so small an angle that is the angle itself, in radians.", "0.0001 × 206,265 = 20.6 arcseconds."],
      sense: "A good telescope can see this with ease. For a naked eye it is three times too small.",
    },
    // You fly at half the speed of light. A star is really at 120° from straight ahead. At what angle do you see it?
    "145cpz9": {
      idea: "tilted-starlight", level: 2,
      typed: [
        { value: 143, why: "The star has moved toward the back. You used the rule with −v, for someone who flies the other way.", mistake: "toward-and-away", work: ["(−0.5 − 0.5) / (1 + 0.25) = −0.8", "The angle with this cosine is 143°"] },
        { value: 36.9, why: "You lost the minus of cos 120°. With +0.5 you worked out a star at 60°, which stands ahead of you.", mistake: "angle-turned", work: ["(0.5 + 0.5) / (1 + 0.25) = 0.8", "The angle with this cosine is 36.9°"] },
        { value: 120, why: "That is where the star is for someone at rest. Your motion tilts its light toward the front.", mistake: "own-numbers", work: ["The star is where it is"] },
        { value: 0, why: "0 is the cosine of the angle. Straight ahead, at 0°, the cosine is 1. The angle whose cosine is 0 is 90°.", mistake: "stopped-early", work: ["(−0.5 + 0.5) / 0.75 = 0"] },
      ],
      solution: ["Use cos θ′ = (cos θ + v)/(1 + v cos θ), with v = 0.5 and cos θ = −0.5.", "Top: −0.5 + 0.5 = 0. Below: 1 + 0.5 × (−0.5) = 0.75.", "0 / 0.75 = 0, and the angle whose cosine is 0 is 90°."],
      sense: "From behind you to beside you: it moved toward the front, as every star must.",
    },
    // Light carrying 600 joules is absorbed. Its momentum is energy ÷ c. Give the answer in millionths of kg·m/s.
    "5dfqbk": {
      idea: "light-push", level: 1,
      typed: [
        { value: 4, why: "You counted a way back. This light is absorbed, so it hands over its momentum once.", mistake: "way-back", work: ["2 × 600 / 300,000,000 = 0.000004"] },
        { value: 0.000002, why: "That is the momentum in kg·m/s. The box asks for millionths of that unit.", mistake: "lost-units", work: ["600 / 300,000,000 = 0.000002"] },
        { value: 500000, why: "The fraction is upside down. Light with more energy must have more momentum, not less.", mistake: "upside-down", work: ["300,000,000 / 600 = 500,000"] },
        { value: 200, why: "The power of ten slipped by two places. Write 600 as 6 × 10² and divide by 3 × 10⁸.", mistake: "lost-units", work: ["600 / 3 = 200"] },
      ],
      solution: ["Light carries momentum p = W/c.", "600 / (3 × 10⁸) = 200 × 10⁻⁸ = 2 × 10⁻⁶ kg·m/s.", "10⁻⁶ is a millionth, so this is 2 millionths."],
      sense: "600 joules could lift you by almost a meter. As a push of light they do next to nothing.",
    },
    // Which pushes a solar sail harder?
    "1t74aze": {
      idea: "light-push", level: 1, options: [{ mistake: "way-back" }, null, { mistake: "way-back" }],
      solution: ["The light arrives with a certain momentum. Both sails have to stop it, and get a push from that.", "On black cloth it ends there. The mirror also sends the light off in the other direction, and gets the same push once more.", "So the mirror is pushed twice as hard."],
      sense: "On ice you slide faster if you throw the ball back than if you hold on to it.",
    },
    // Compton saw the wavelength change with X-rays of about 0.07 nm. Why don't you notice it with visible light?
    "1jyva8a": {
      idea: "photon-kick", level: 2, options: [null, { mistake: "light-cannot-push" }, { mistake: "looks-decide" }],
      solution: ["The growth is h/(m c) × (1 − cos θ), at most 2 × 0.00243 = 0.00486 nm. The wavelength is not in this formula.", "For X-rays of 0.07 nm that is 0.00486 / 0.07 = 7 percent. It is easy to see.", "For light of 500 nm it is 0.00486 / 500, one part in a hundred thousand. Nothing in daily life shows it."],
      sense: "Like a fee of 2 dollars: large on a bus ticket, invisible on the price of a house.",
    },
  },
};
