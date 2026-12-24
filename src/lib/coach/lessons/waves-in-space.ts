/** The coach for "Waves in empty space". */
import type { Random } from "../random";
import { area, fromCases, slope, solve } from "../tools";
import type { Idea, LessonCoach, Level, Made, Mistake } from "../types";
import { capital, num, PEOPLE, plus, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "needs-help", habit: "everyday", name: "Something must push or carry it",
    thinking: "The waves you know need something. Water waves need water, sound needs air, and a rope lies still as soon as the hand stops shaking it. So a wave of light should need a source that keeps on sending, or some stuff that carries it.",
    why: [
      "Clap your hands once in front of a far wall. The clap is over, your hands are at rest, and only then does the echo come back. Even a sound does not need its source once it has set out.",
      "Light goes one step further. Lasers have been fired at mirrors on the Moon in flashes far shorter than a billionth of a second. For more than two seconds the flash is on its way through empty space, long after the laser has gone dark, and it comes back.",
    ],
    fix: "Ask what is there at this place, now. If E or B is uneven there, the two laws of change do the rest, with no source and no stuff.",
    always: "Once it has set out, a wave needs only its own two fields.",
  },
  {
    id: "along-the-way", habit: "everyday", name: "Light shakes along its way, like sound",
    thinking: "Sound pushes the air forward and back, along the way it goes. A push that moves on seems to be what a wave is, so the field should point along the way too.",
    why: [
      "Put a box of nothing in the way of the wave. Say that the field along the way is 5 V/m on its near side and 8 V/m on its far side. Then 3 more go out than come in. Field lines begin only on charges, and the box is empty.",
      "So the part along the way must be the same on both sides, here and everywhere. An even field is no wave. Polarizing sunglasses show it too: turn them, and the glare on a road comes and goes. If light shook along its way, turning them could make no difference.",
    ],
    fix: "Draw the way of the wave first. Then E, B and the way are three arrows, each at a right angle to the other two, like three edges at the corner of a room.",
    always: "E, B and the way: three edges at the corner of a room.",
  },
  {
    id: "take-turns", habit: "picture", name: "E and B take turns",
    thinking: "On a swing, height and speed take turns: one is large when the other is zero. Since E makes B and B makes E, it sounds as if they hand something back and forth in the same way.",
    why: [
      "Look at the rule. What makes B change is how uneven E is from place to place, not how large it is. In a rolling wave the field is most uneven where it crosses zero. So both cross zero at the same place and go on to their crests together.",
      "Then ask what would become of the energy. It flows by the product of E and B. If one were zero whenever the other is at its crest, the product would turn its sign four times in each cycle. What flowed to you would flow back again, and no sunlight could ever warm your hand.",
    ],
    fix: "For a wave that goes one way, draw one curve for E and the same curve for B, only divided by c. Same crests, same zeros.",
    always: "One way, one shape: B is E over c at each place and moment.",
  },
  {
    id: "size-for-change", habit: "change", name: "Took the size for the change",
    thinking: "Where a field is large, much seems to be going on, and where it is zero there seems to be nothing that could do anything. That is how it is with most things: a large pile matters, no pile does not.",
    why: [
      "Stand in the sea and let a wave roll past. On top of the crest the water is highest, and for a moment it hardly rises or falls. On the steep front, at middle height, it climbs your chest fastest.",
      "The laws ask in the same way. B changes where E is different here and a step farther on. An E of 1,000 V/m that is the same everywhere changes nothing. An E that is zero here, but −50 on one side and +50 on the other, changes B quickly.",
    ],
    fix: "Never look at one value alone. Look at the value a small step farther on, and take the difference.",
    always: "Ask how uneven it is, not how large it is.",
  },
  {
    id: "bounce-off", habit: "everyday", name: "Waves knock into each other",
    thinking: "Two balls that roll toward each other bounce or stick together. Two waves that meet should do something to each other as well, and when they come out again it looks just as if they had bounced.",
    why: [
      "Look through a room from corner to corner while a friend looks across your line of sight. The two streams of light cross in the middle, and neither picture gets blurred.",
      "Give the two pulses different sizes, and you can tell. A large one comes from the left and a small one from the right. Afterwards the large one is on the right. It went through. In empty space the fields only add, so neither one is changed.",
    ],
    fix: "Follow each wave as if the other were not there. Where they overlap, add their fields. Afterwards each goes on as before.",
    always: "In empty space waves add while they overlap, and nothing more.",
  },
  {
    id: "every-field-fades", habit: "limits", name: "Every field fades with distance",
    thinking: "Lamps look dimmer from afar, and the field of a charge gets weak quickly. So fading seems to be something that any field does on its way.",
    why: [
      "Fading comes from spreading out. The light of a lamp has to cover a larger and larger ball. But a flat wave goes straight on and covers the same area as before. Nothing gets thinner, so nothing gets weaker.",
      "A laser beam shows it nearly perfectly. It hits the wall at 10 m as brightly as at 1 m. Only when the beam gets wider does it get weaker.",
    ],
    fix: "Ask how the wave spreads. A flat wave keeps its field. A round wave gets weaker, because its ball grows.",
    always: "Fading comes from spreading. A flat wave does not spread.",
  },
  {
    id: "field-or-energy", habit: "scaling", name: "Took field and energy for one",
    thinking: "A stronger field brings more energy, so the two seem to go together step by step. And that the light of a lamp gets weaker with the square of the distance is a rule you have heard often.",
    why: [
      "That rule is about energy: 4 times the area at twice the distance, so a quarter of the energy on each square meter. But energy goes with the square of the field. A field half as strong brings half times half, a quarter. So the field itself is halved, not quartered.",
      "Money helps. If the price of a square plot goes with the square of its side, a plot at a quarter of the price has half the side, and not a quarter of it.",
    ],
    fix: "Write down first which of the two is meant. Field in V/m: one over the distance. Energy on a square meter: one over the square of the distance.",
    always: "Field halves, energy quarters. Say which one you mean.",
  },
  {
    id: "snapshot-is-a-clock", habit: "reading", name: "Read a snapshot like a clock",
    thinking: "We read from left to right, and in most graphs time runs to the right. So the left end of the slab looks like its beginning. For a graph with time along the bottom that is quite right.",
    why: [
      "Think of a train leaving a tunnel. The engine came out first, and it is farthest away from the tunnel. The last car, which came out last, is nearest. In a photo you see the latest news next to the tunnel.",
      "A snapshot of a wave has places along the bottom, not times. Every meter farther from the source is news that left about 3.3 billionths of a second earlier.",
    ],
    fix: "Look at what is written along the bottom. If it is a place, ask of each place: when did this piece leave the source? That is the distance divided by c, back from now.",
    always: "In a snapshot, farther from the source means sent earlier.",
  },
  {
    id: "push-is-not-motion", habit: "change", name: "Pushed up means going up",
    thinking: "If something is pushed upward, you expect to see it go up. With things that start from rest, that is just what happens.",
    why: [
      "Throw a ball upward. From the moment it leaves your hand it is pulled down, and still it goes up for a while. The pull does not say which way it moves. It says which way its speed is changing.",
      "The wave equation is such a law. The neighbors decide the second rate of change of the field, how its rise or fall is changing. A field can be falling fast and still be pushed up. Then it falls more slowly, and only later does it rise.",
    ],
    fix: "Keep three things apart: how large the field is, how fast it changes now, and which way that is being pushed. The equation speaks only about the last one.",
    always: "The neighbors push the rate, not the field itself.",
  },
  {
    id: "own-speed", habit: "names", name: "Let the source or tone set the speed",
    thinking: "Something that shakes faster looks as if it should run faster, and something thrown forward from a moving car goes faster. So a quick wave, or one from a quick source, should get there sooner.",
    why: [
      "Listen to a band from the far end of a field. The high flute and the low drum play the same beat, and they reach you together. If high tones ran faster, music would fall apart with distance.",
      "In the wave equation there is only one speed, c. Neither the frequency nor the size of the field nor the speed of the source appears next to it. More shakes in each second only put the crests closer together.",
    ],
    fix: "Take c for every wave in empty space. A higher frequency makes the wave shorter. It does not make it faster.",
    always: "Faster shaking makes shorter waves, never faster ones.",
  },
  {
    id: "upside-down", habit: "sums", name: "Turned a rule upside down",
    thinking: "You had the right numbers and knew that they belong together, and then multiplied where the rule divides, or the other way around. With unfamiliar units nothing warns you.",
    why: [
      "Try it with an extreme case. Light goes 300 million meters in a second, so in a longer time it must get farther. And crests that follow each other more quickly must lie closer together. If your way says the opposite, it is upside down.",
      "For the fields, remember one real pair: 300 V/m goes with one millionth of a tesla. The number for B is always tiny, so E must be divided by c.",
    ],
    fix: "Say the rule in words before you use it: more of this gives more, or less, of that. Then look at whether your answer obeys.",
    always: "Make one number huge and see if the answer moves the right way.",
  },
  {
    id: "lost-sign", habit: "direction", name: "Lost which way it points",
    thinking: "The sizes are right. What went missing is a direction: a minus sign, or the fact that the magnetic field of a wave is turned around when the wave runs the other way.",
    why: [
      "Hold your right hand so that the fingers point up and can curl toward your left. The thumb shows where the wave goes. Now make the thumb point the other way while the fingers still point up. You have to turn the hand over, and the fingers curl to the other side.",
      "So two waves with the same E that go opposite ways have opposite B. If you give them the same sign, you count a cancellation as a sum.",
    ],
    fix: "Write B = +E/c for the wave that goes forward and B = −E/c for the one that goes back, before you put in any number.",
    always: "Turn the wave around, and B turns around with it.",
  },
  {
    id: "plain-adding", habit: "adding", name: "Added arrows like plain numbers",
    thinking: "Two parts of one field, so you added or subtracted them as you would with prices. For arrows along one line that is right.",
    why: [
      "Go 3 steps east and 4 steps north. You have taken 7 steps, but a straight line back is only 5 steps long. The two parts of a field at a right angle are put together in the same way.",
      "Two waves that shake at a right angle never cancel, however you time them. An upward arrow cannot be undone by one that points sideways.",
    ],
    fix: "Along one line, add with signs. At a right angle, square both, add, and take the root.",
    always: "Right angle: square, add, take the root.",
  },
  {
    id: "forbidden-by-law", habit: "cause", name: "Not seen, so not allowed",
    thinking: "What never happens looks as if it were forbidden. And we throw the incoming wave away ourselves, so it is natural to look for the law that it breaks.",
    why: [
      "You want a square garden of 25 square meters and solve x² = 25. The answers are 5 and −5. Both are right as numbers. You drop −5 because no garden has such a side, not because the equation says no.",
      "With waves it is the same. Put f(r + c t)/r into the wave equation and it fits as well as the other one. It even runs at the same speed. What it lacks is a cause that came before it.",
    ],
    fix: "Ask two separate questions. Does it obey the equation? Does it fit what happened before? Only the second one throws the incoming wave out.",
    always: "The equation offers solutions. What happened before chooses among them.",
  },
  {
    id: "picture-as-thing", habit: "picture", name: "Took the drawing for the thing",
    thinking: "A clear drawing, or what our own eyes show us, is easy to trust. So it is natural to believe that everything in it is there, just so and for everybody, and that nothing else is. And once one sees that no arrows stand in space, it is just as natural to throw the field out with them.",
    why: [
      "On a weather map arrows show the wind. Nobody expects to find arrows hanging over the town. Still, the wind is real enough to take your hat.",
      "And the arrow is not even the same for everybody. In still air a cyclist feels wind in the face, and someone on a bench feels none. With E and B it goes deeper: they turn into each other when you move, and there is no air behind them that could be at rest.",
    ],
    fix: "Ask what you could measure: which way a charge is pushed, and how hard. Keep that, also where you see nothing. Everything else in the drawing is an aid.",
    always: "Keep what can be measured. The drawing is only an aid.",
  },
  {
    id: "one-part-only", habit: "part", name: "Left one piece out",
    thinking: "What you used is right, and you need it. But one more piece belongs to the answer: a second wave, the other neighbors, a time on the way, or a last step. It is easy to pass over, because what you have already looks like a result.",
    why: [
      "Say that a parcel is on its way for 3 days and was sent 2 days late. If you count only the way, you wait at the door on the wrong day. Both numbers were in front of you, and only together do they give the answer.",
      "It is the same with fields. Everything that is there adds up, and a number in the middle of a calculation often has a different unit from the one the question asks for.",
    ],
    fix: "Before you answer, go through the question once more and point at each number in it. Is there one that you have not used?",
    always: "Point at each number in the question. Did you use it?",
  },
];

/** Light goes this many meters in a billionth of a second. */
const C = 0.3;
const teslas = (n: number, small = "millionth") => `${num(n)} ${small}${Math.abs(n) === 1 ? "" : "s"} of a tesla`;
const times = (k: number) => (k === 2 ? "twice" : `${num(k)} times`);
/** "half as strong", "4 times weaker". */
const weaker = (k: number) => (k === 2 ? "half as strong" : `${num(k)} times weaker`);
const SHARE: Record<number, string> = { 2: "half", 3: "a third", 4: "a quarter", 5: "a fifth", 6: "a sixth" };
const TRIPLES = [[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13], [9, 12, 15], [12, 9, 15], [8, 15, 17], [15, 8, 17], [7, 24, 25], [20, 21, 29]] as const;
type Arrow = [east: number, north: number, up: number];
const WAYS = ["north", "south", "east", "west", "straight up", "straight down"] as const;
type Way = (typeof WAYS)[number];
const ARROWS: Record<Way, Arrow> = { north: [0, 1, 0], south: [0, -1, 0], east: [1, 0, 0], west: [-1, 0, 0], "straight up": [0, 0, 1], "straight down": [0, 0, -1] };
const cross = (a: Arrow, b: Arrow): Arrow => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const dot = (a: Arrow, b: Arrow) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const nameOf = (a: Arrow): Way => WAYS.find((w) => ARROWS[w].every((q, i) => q === Math.round(a[i])))!;
const against = (w: Way): Way => nameOf(ARROWS[w].map((q) => -q) as Arrow);
const acrossTo = (w: Way) => WAYS.filter((q) => dot(ARROWS[q], ARROWS[w]) === 0);
/**
 * Where B points in a wave that goes along `way` with E along `e`, straight from the second law. The field is taken as a rolling
 * curve, its circulation is worked out from small steps, and B is what this circulation makes grow.
 */
function magnetWay(way: Way, e: Way): Way {
  const k = ARROWS[way], up = ARROWS[e], h = 1e-4, E = (p: Arrow, part: number) => up[part] * Math.sin(dot(p, k));
  const along = (step: number, part: number) => { const a: Arrow = [0, 0, 0], b: Arrow = [0, 0, 0]; a[step] = h; b[step] = -h; return (E(a, part) - E(b, part)) / (2 * h); };
  return nameOf([along(1, 2) - along(2, 1), along(2, 0) - along(0, 2), along(0, 1) - along(1, 0)]);
}

const SENDERS = ["The wave of a radio mast", "A laser beam", "The light of a street lamp", "A radar pulse", "The signal of a satellite", "The light of a star", "The beam of a projector", "The signal of a phone"] as const;
/** Sources whose waves do reach some V/m up to a few hundred. */
const STRONG = ["A radar pulse", "A laser beam", "The beam of a projector", "The beam of a searchlight", "The wave near a strong transmitter", "The beam of a large radio dish"] as const;

/** Where one field is uneven, the other one changes. */
function uneven(r: Random, level: Level): Made | null {
  if (level === 1) {
    const kind = r.int(0, 9);
    if (kind < 5) {
      const a = 10 * r.int(1, 9), gain = r.pick([20, 30, 40, 60, 80, 90, 120, 150]), d = r.pick([0.5, 1.5, 2, 3, 4, 5]), b = a + gain, rate = gain / d;
      const what = r.pick(["In a radio wave", "In a radar pulse", "At the front of a pulse", "In a wave from a transmitter"]);
      return {
        question: `${what} the electric field at one moment climbs evenly from ${a} V/m to ${b} V/m over ${d} m along the way. How fast does the magnetic field change there, in teslas per second? Give only the size. (One V/m more for each meter goes with one tesla per second.)`,
        right: { value: rate, why: `The field climbs by ${gain} V/m over ${d} m. That is ${num(gain)} / ${d} = ${num(rate)} V/m for each meter, and B changes just that fast.` },
        wrong: [
          { value: b / d, why: `You used the ${b} V/m at the far end. How large E is does not matter, only how much it differs from place to place.`, mistake: "size-for-change", work: [`${b} / ${d} = ${num(b / d)}`] },
          { value: gain, why: `${gain} V/m is the whole climb. It is spread over ${d} m, and the rule wants the climb for each meter.`, mistake: "one-part-only", work: [`${b} − ${a} = ${gain}`] },
          { value: gain * d, why: "You multiplied by the distance. But the same climb over a longer way is a gentler slope, so it must do less.", mistake: "upside-down", work: [`${gain} × ${d} = ${num(gain * d)}`] },
        ],
        typed: { unit: "T/s", hint: "The rate of change of B is as large as the slope of E: how much more field for each meter?" },
        solution: ["Where E is uneven, B must change: its rate of change is minus the slope of E along the way.", `The climb is ${b} − ${a} = ${gain} V/m, over ${d} m.`, `The slope is ${gain} / ${d} = ${num(rate)} V/m for each meter, so B changes by ${num(rate)} T in each second.`],
        sense: `It sounds huge, but at light speed this slope has rushed past you within ${num(d / C)} billionths of a second. In one billionth of a second B changes by only ${num(rate / 1000)} millionths of a tesla.`,
        // Another way: let the whole climb slide past at 3 × 10⁸ m/s and see how much B = E/c has changed by then.
        proof: () => gain / 3e8 / (d / 3e8),
      };
    }
    if (kind < 9) {
      const at = r.int(1, 2), start = 5 * r.int(0, 8), steps = [r.pick([5, 10]), r.pick([5, 10, 15]), r.pick([5, 10, 15]), r.pick([5, 10])], big = r.pick([35, 40, 45, 50, 60, 70]);
      steps[at] = big;
      const E = steps.reduce((list, s) => [...list, list.at(-1)! + s], [start]), gap = (i: number) => `Between ${i} m and ${i + 1} m`;
      return {
        question: `At one moment the electric field of a wave is measured at every meter along the way. At 0, 1, 2, 3 and 4 m it is ${E.slice(0, 4).join(", ")} and ${E[4]} V/m. Between which two places does the magnetic field change fastest?`,
        right: { text: gap(at), value: gap(at), why: `There E goes from ${E[at]} to ${E[at + 1]} V/m, a step of ${big}. It is the steepest place, so B changes fastest there.` },
        wrong: [
          { text: gap(3), value: gap(3), why: `E is largest there. But it is nearly the same on both sides, ${E[3]} and ${E[4]} V/m, so it makes B change only slowly.`, mistake: "size-for-change", work: [`${E[4]} V/m is the largest value.`] },
          { text: gap(0), value: gap(0), why: "E is smallest there. But B does not wait for E to be small. It changes where E is steep.", mistake: "take-turns", work: ["Where E is small, it is the turn of B."] },
        ],
        solution: ["The rate of change of B is minus the slope of E. So look for the steepest place, not for the largest field.", `The steps from meter to meter are ${steps.slice(0, 3).join(", ")} and ${steps[3]} V/m.`, `The largest step is ${big}, between ${at} m and ${at + 1} m. There B changes fastest.`],
        sense: "It is the same with a water wave that passes you: the water climbs fastest on its steep front, not at its top.",
        // Another way: let the pattern slide on by 1 cm at speed c, with B = E/c, and see where B has changed most.
        proof: () => {
          const field = (x: number) => { const i = Math.min(3, Math.max(0, Math.floor(x))); return E[i] + steps[i] * (x - i); };
          const change = [0, 1, 2, 3].map((i) => Math.abs(field(i + 0.5 - 0.01) - field(i + 0.5)) / 3e8);
          return gap(change.indexOf(Math.max(...change)));
        },
      };
    }
    const E = 10 * r.int(5, 60), room = r.pick(["for some meters around", "far to the left and to the right", "wherever you measure nearby"]);
    return {
      question: `At one moment the electric field here is ${E} V/m, and it is just the same ${room}. What does it do to the magnetic field here at this moment?`,
      right: { text: "Nothing, B stays as it is", value: 0, why: "An even E has no slope, and only a slope makes B change." },
      wrong: [
        { text: "It makes B grow, because E is strong", value: 1, why: `The ${E} V/m do not matter. What counts is the difference from here to a step farther on, and that is zero.`, mistake: "size-for-change" },
        { text: "It makes B shrink, because now it is the turn of E", value: -1, why: "The two do not take turns. B changes where E is uneven, and here E is even.", mistake: "take-turns" },
      ],
      solution: ["The rate of change of B is minus the slope of E along the way.", "The field is the same here and next to here, so its slope is zero.", "So E leaves B alone here, however strong it is."],
      sense: "In the middle of a wide level slab nothing changes. All the news is at its two edges.",
      // Another way: go around a flat loop 1 m high. Up on one side, down on the other, and what is left makes B change.
      proof: () => { let around = 0; for (const side of [1, -1]) around += side * E; return around; },
    };
  }
  if (level === 2) {
    const d = r.pick([0.2, 0.3, 0.5, 0.6, 1, 1.5, 2]);
    if (r.chance(0.55)) {
      const b1 = r.int(2, 12) / 10, step = r.pick([0.1, 0.2, 0.3, 0.4, 0.5, 0.6]) * r.sign(), b2 = round(b1 + step, 3), rate = (-90 * step) / d;
      if (b2 <= 0 || Math.abs(rate) > 200 || Math.abs(rate) < 5) return null;
      const say = (n: number) => `${num(n)} V/m`;
      return {
        question: `Let x run along the way, E point along y and B along z. At one moment B is ${teslas(b1)} here and ${num(b2)} millionths a distance of ${d} m farther on, changing evenly in between. How much does E change here in the next billionth of a second? (In the numbers of c²: a slope of one millionth of a tesla in each meter changes E by 90 V/m in a billionth of a second.)`,
        right: { text: say(rate), value: rate, why: `The slope of B is ${num(step)} / ${d} = ${num(step / d)} for each meter. The rule has a minus sign: −90 ${step < 0 ? `× (${num(step / d)})` : `× ${num(step / d)}`} = ${num(rate)} V/m.` },
        wrong: [
          { text: say(-rate), value: -rate, why: "The size is right. But the law reads: slope of B = −(1/c²) × (rate of change of E). The minus sign went missing.", mistake: "lost-sign", work: [`90 × ${step < 0 ? `(${num(step / d)})` : num(step / d)} = ${num(-rate)}`] },
          { text: say(-90 * b1), value: -90 * b1, why: `You used the size of B here, ${num(b1)}. An even B of any size would leave E alone. Only the difference counts.`, mistake: "size-for-change", work: [`−90 × ${num(b1)} = ${num(-90 * b1)}`] },
          { text: say(-90 * step), value: -90 * step, why: `You used the whole step of ${num(Math.abs(step))} but not the ${d} m over which it is spread.`, mistake: "one-part-only", work: [`−90 × ${step < 0 ? `(${num(step)})` : num(step)} = ${num(-90 * step)}`] },
        ],
        solution: ["The size of B does not matter, only how it differs from place to place.", `From here to ${d} m farther on it goes from ${num(b1)} to ${num(b2)}, so its slope is ${num(step)} / ${d} = ${teslas(round(step / d, 6))} for each meter.`, "The law says: rate of change of E = −c² × slope of B.", `−90 × ${step < 0 ? `(${num(step / d)})` : num(step / d)} = ${num(rate)} V/m in a billionth of a second.`],
        sense: `B gets ${step > 0 ? "larger" : "smaller"} farther on, so E here goes ${step > 0 ? "down" : "up"}. For a wave going forward that fits: the ${step > 0 ? "smaller" : "larger"} fields behind are about to arrive.`,
        // Another way: a wave going forward has E = c B. In a billionth of a second it moves on by 0.3 m, and what was behind is now here.
        proof: () => { const E = (x: number) => 300 * (b1 + (step / d) * x); return E(-C) - E(0); },
      };
    }
    const a = 10 * r.int(3, 30), slopeE = r.pick([20, 30, 40, 50, 60, 80, 100, 120]) * r.sign(), t = r.pick([0.5, 2, 3, 4, 5]), b = round(a + slopeE * d, 5), gain = (-slopeE * t) / 1000;
    if (b <= 0) return null;
    const say = (n: number) => teslas(n);
    return {
      question: `Let x run along the way, E point along y and B along z. For some meters around E changes evenly along x: ${a} V/m here and ${num(b)} V/m a distance of ${d} m farther on. By how much does B change here in ${t === 1 ? "one billionth" : `${t} billionths`} of a second?`,
      right: { text: say(gain), value: gain, why: `The slope of E is ${num(slopeE)} V/m for each meter, so B changes by ${num(-slopeE)} T in each second. In ${t} × 10⁻⁹ s that makes ${num(gain)} × 10⁻⁶ T.` },
      wrong: [
        { text: say(-gain), value: -gain, why: "The law has a minus sign in it: where E climbs along the way, B goes down.", mistake: "lost-sign", work: [`${num(slopeE)} × ${t} × 10⁻⁹ = ${num(-gain)} × 10⁻⁶`] },
        { text: say((-a * t) / 1000), value: (-a * t) / 1000, why: `You worked with the ${a} V/m that E has here. Only its slope makes B change.`, mistake: "size-for-change", work: [`−${a} × ${t} × 10⁻⁹ = ${num((-a * t) / 1000)} × 10⁻⁶`] },
        { text: say((-slopeE * d * t) / 1000), value: (-slopeE * d * t) / 1000, why: `You used the whole difference of ${num(Math.abs(b - a))} V/m, but it is spread over ${d} m.`, mistake: "one-part-only", work: [`${num(b)} − ${a} = ${num(b - a)}`, `${num(a - b)} × ${t} × 10⁻⁹ = ${num(((a - b) * t) / 1000)} × 10⁻⁶`] },
      ],
      solution: [`E goes from ${a} to ${num(b)} V/m within ${d} m. Its slope is ${num(b - a)} / ${d} = ${num(slopeE)} V/m for each meter.`, "The rate of change of B is minus the slope of E.", `So B changes at ${num(-slopeE)} teslas per second.`, `In ${t} billionths of a second that is ${num(-slopeE)} × ${t} × 10⁻⁹ = ${num(gain)} × 10⁻⁶ T.`],
      sense: `${Math.abs(slopeE)} teslas per second sounds enormous. But a billionth of a second is short, and what comes out is far below the field of the Earth, about 50 millionths of a tesla.`,
      // Another way: the flux rule on a small upright rectangle, 1 m high and d wide. E added up around it is what the flux loses.
      proof: () => { const around = 1 * b - 1 * a, flux = -around * t * 1e-9; return (flux / (1 * d)) * 1e6; },
    };
  }
  if (r.chance(0.6)) {
    const f = r.pick([50, 60, 80, 90, 100, 120, 150, 200, 300]), E0 = r.pick([3, 6, 12, 15, 30, 45, 60, 90, 150, 300]), long = 300 / f, rate = (2 * Math.PI * E0) / long;
    return {
      question: `The electric field of a radio wave of ${f} MHz is a sine curve that reaches ${E0} V/m. At this moment E and B are both zero where you stand. How fast is B changing there, in teslas per second? (A sine curve crosses zero with the slope 2π × height / length of one wave.)`,
      right: { value: rate, why: `The wave is ${num(long)} m long, so at zero the slope of E is 2π × ${E0} / ${num(long)} = ${num(rate)} V/m for each meter. B changes by just as many teslas in each second.` },
      wrong: [
        { value: 0, why: "Both fields are zero, but they are not standing still. At zero a sine curve is at its steepest, and a steep E makes B change fastest.", mistake: "size-for-change", work: ["E = 0, so there is nothing that could change B."] },
        { value: E0 / long, why: "The 2π is missing. Without it you have the height divided by the length of the wave, and at zero the curve is over six times as steep.", mistake: "one-part-only", work: [`${E0} / ${num(long)} = ${num(E0 / long)}`] },
        { value: E0, why: `${E0} V/m is how large E gets at its crest. What counts here is how steep E is where it crosses zero, and for that you need the length of the wave.`, mistake: "size-for-change", work: [`E reaches ${E0} V/m, so B changes by ${E0} T each second.`] },
      ],
      typed: { unit: "T/s", hint: "Find the length of the wave, then the slope of E where it crosses zero. The rate of change of B is as large as that slope." },
      solution: ["What makes B change is the slope of E, and a sine curve is steepest just where it crosses zero.", `The wave is 300 / ${f} = ${num(long)} m long.`, `The slope there is 2π × ${E0} / ${num(long)} = ${num(rate)} V/m for each meter.`, `The rate of change of B is as large as that: ${num(rate)} teslas per second.`],
      sense: `At its crest B is only ${num(E0 / 0.3)} billionths of a tesla. At this rate it would be there after ${num(E0 / 0.3 / rate, 2)} billionths of a second. The zero does not stop anything.`,
      // Another way: follow B itself, a sine curve in time, across its zero.
      proof: () => Math.abs(slope((t) => (E0 / 3e8) * Math.sin(2 * Math.PI * f * 1e6 * t), 0, 1e-13)),
    };
  }
  const s = r.pick([20, 30, 40, 50, 60, 80, 90, 120, 150]), t = r.pick([2, 3, 4, 5, 6, 8]), gain = (s * t) / 1000, say = (b: string, e: string) => `B is ${b}, and E is ${e}`;
  return {
    question: `Let x run along a line in empty space. Someone sets up an electric field that points along y, across this line, and climbs evenly by ${s} V/m with each meter along x, over a very long stretch. There is no magnetic field at all. Then everything is left alone. What do you find in the middle of the stretch ${t} billionths of a second later?`,
    right: { text: say(`${num(gain)} millionths of a tesla`, "as it was"), value: say(`${num(gain)}`, "as it was"), why: `The slope of E makes B grow by ${s} T in each second, everywhere alike. And because this B is the same everywhere, it has no slope, so it leaves E alone.` },
    wrong: [
      { text: "No B, and E is as it was", value: "still", why: "There was no B to begin with, that is true. But an uneven E makes B change at once, and here it starts to grow from zero.", mistake: "size-for-change", work: ["B = 0, so nothing happens."] },
      { text: say(`${num(gain)} millionths of a tesla`, "smaller, as it has given to B"), value: "gave", why: "It sounds fair, but E changes only where B is uneven. Here B grows alike at every place.", mistake: "take-turns", work: ["What B gains, E must lose."] },
      { text: say("E/c", "as it was"), value: "one-way", why: "B = E/c belongs to a wave that runs one way. This arrangement began with no B, so it is not such a wave.", mistake: "one-part-only", work: ["In a wave B = E/c."] },
    ],
    solution: ["Use the two rules one after the other.", `First: B changes at minus the slope of E. That is ${s} teslas per second in size, at every place of the stretch.`, `After ${t} billionths of a second B is ${s} × ${t} × 10⁻⁹ = ${num(gain)} × 10⁻⁶ T, and just as large everywhere.`, "Second: E changes where B is uneven. This B is perfectly even, so E stays as it was, until news from the ends arrives."],
    sense: "In the end the ends of the stretch decide. From there edges run inward at speed c, and behind them everything is different.",
    // Another way: march both fields forward in tiny steps on a line of places, with the two rules, and read the middle.
    proof: () => {
      const n = 81, dx = 0.1, dt = 0.1, E = Array.from({ length: n }, (_, i) => s * i * dx), B = Array<number>(n - 1).fill(0), from = E[40];
      for (let i = 0; i < Math.round(t / dt); i++) { for (let j = 0; j < n - 1; j++) B[j] -= ((E[j + 1] - E[j]) / dx) * dt * 1e-3; for (let j = 1; j < n - 1; j++) E[j] -= 90 * ((B[j] - B[j - 1]) / dx) * dt * 1; }
      return say(`${num(round(Math.abs(B[40]), 6))}`, Math.abs(E[40] - from) < 1e-6 * from ? "as it was" : "different");
    },
  };
}

/** Three right angles, and two ways to shake. */
function sideways(r: Random, level: Level): Made | null {
  if (level === 1) {
    const way = r.pick(WAYS), e = r.pick(acrossTo(way)), b = nameOf(cross(ARROWS[way], ARROWS[e])), who = r.pick(SENDERS);
    if (r.chance(0.5)) return {
      question: `${who} travels ${way} past you. At this moment its electric field points ${e}. Which way does its magnetic field point?`,
      right: { text: capital(b), value: b, why: `Point the fingers of your right hand ${e} and curl them ${b}. The thumb then points ${way}, the way the wave goes.` },
      wrong: [
        { text: capital(against(b)), value: against(b), why: `Try it with your right hand: fingers ${e}, curled ${against(b)}. The thumb points ${against(way)}. That would be a wave going the other way.`, mistake: "lost-sign" },
        { text: capital(way), value: way, why: `${capital(way)} is the way the wave goes. Neither field can point along that line, because field lines would have to begin in empty space.`, mistake: "along-the-way" },
        { text: capital(e), value: e, why: "The graph draws both fields on one page, one on top of the other. In space they are at a right angle.", mistake: "picture-as-thing" },
      ],
      solution: [`B is across the way, so it cannot point ${way} or ${against(way)}. It is also at a right angle to E, so ${e} and ${against(e)} are out as well.`, `That leaves ${b} and ${against(b)}. The right hand decides: from E to B with the fingers, and the thumb must show the way.`, `Fingers ${e}, curled ${b}: the thumb points ${way}. So B points ${b}.`],
      sense: "E, B and the way are like the three edges at a corner of a room. Know two of them, and the hand gives the third.",
      proof: () => magnetWay(way, e),
    };
    return {
      question: `You measure the fields of a wave as it passes. At one moment E points ${e} and B points ${b}. Which way does the wave travel?`,
      right: { text: capital(way), value: way, why: `Fingers of the right hand ${e}, then curl them ${b}. The thumb points ${way}.` },
      wrong: [
        { text: capital(against(way)), value: against(way), why: `That comes out if you turn from B to E, or use the left hand. The rule goes from E to B with the right hand.`, mistake: "lost-sign" },
        { text: capital(e), value: e, why: "That is where E points. A wave of light does not shake along its way. It shakes across it.", mistake: "along-the-way" },
        { text: capital(b), value: b, why: "That is where B points. Both fields lie across the way, so the wave goes along neither of them.", mistake: "along-the-way" },
      ],
      solution: [`Both fields are across the way. So the line on which E lies is out, and the line of B as well.`, `Use the right hand: fingers ${e}, then curl them ${b}.`, `The thumb points ${way}, and that is the way the wave goes.`],
      sense: "Half a cycle later both E and B point the opposite way. Turn both around, and the thumb still shows the same direction.",
      proof: () => WAYS.find((w) => dot(ARROWS[w], ARROWS[e]) === 0 && magnetWay(w, e) === b)!,
    };
  }
  if (level === 2) {
    const [p, q, s] = r.pick(TRIPLES), k = r.pick([1, 2, 3, 5, 10]), a = p * k, b = q * k, all = s * k, way = r.pick(["north", "south", "east", "west"] as const), side = r.pick(acrossTo(way).filter((w) => !w.startsWith("straight"))), kind = r.int(0, 2), who = r.pick(STRONG);
    if (all > 300) return null;
    if (kind === 0) return {
      question: `${who} travels ${way}. At one moment its electric field has a part of ${a} V/m pointing ${side} and a part of ${b} V/m pointing straight up. How strong is the whole field at that moment?`,
      right: { value: all, why: `The two parts are at a right angle: √(${a}² + ${b}²) = ${all} V/m.` },
      wrong: [
        { value: a + b, why: "You added them as if they pointed the same way. They stand at a right angle.", mistake: "plain-adding", work: [`${a} + ${b} = ${a + b} V/m`] },
        { value: Math.max(a, b), why: "That is only the stronger of the two parts. The other one is there as well.", mistake: "one-part-only", work: [`The stronger part: ${Math.max(a, b)} V/m`] },
        { value: Math.abs(a - b), why: "You took one from the other. A sideways arrow cannot cancel any of an upward one.", mistake: "plain-adding", work: [`The difference is ${Math.abs(a - b)} V/m`] },
      ],
      typed: { unit: "V/m", hint: "Two arrows at a right angle: they are the short sides of a triangle." },
      solution: [`Both directions, ${side} and straight up, are across the way, so both are allowed. The wave is a mixture of two polarizations.`, "The two parts stand at a right angle, so use Pythagoras.", `${a}² + ${b}² = ${num(all * all)}, and the root is ${all} V/m.`],
      sense: `More than ${Math.max(a, b)}, the larger part, and less than ${a + b}, their sum.`,
      proof: () => { const t = Math.atan2(b, a); return a * Math.cos(t) + b * Math.sin(t); },
    };
    if (kind === 1) return {
      question: `${who} travels ${way}. Its electric field at one moment is ${all} V/m strong, slanted between ${side} and straight up. The part that points ${side} is ${a} V/m. How large is the part that points straight up?`,
      right: { value: b, why: `The parts fit together at a right angle: ${all}² − ${a}² = ${num(b * b)}, and the root is ${b} V/m.` },
      wrong: [
        { value: all - a, why: "You took the part from the whole as with plain numbers. For arrows at a right angle the squares are subtracted.", mistake: "plain-adding", work: [`${all} − ${a} = ${all - a} V/m`] },
        { value: b * b, why: `That is the square of the part you want. The root is still missing.`, mistake: "one-part-only", work: [`${all}² − ${a}² = ${num(b * b)}`] },
        { value: all, why: "That is the whole field along the slant. Straight up points only a part of it.", mistake: "one-part-only", work: [`All ${all} V/m point up.`] },
      ],
      typed: { unit: "V/m", hint: "The whole field is the long side of a triangle with a right angle." },
      solution: [`There is no third part to look for: along the way, ${way}, the field of the wave has nothing.`, `So the two parts across make up all of it: ${a}² + (upward part)² = ${all}².`, `The upward part squared is ${num(all * all)} − ${num(a * a)} = ${num(b * b)}, so it is ${b} V/m.`],
      sense: `A charge that can move only up and down would feel just these ${b} V/m. One that can move only toward the ${side} and back would feel the ${a} V/m.`,
      proof: () => all * Math.sin(Math.acos(a / all)),
    };
    const upB = nameOf(cross(ARROWS[way], ARROWS["straight up"])), size = b / 300, say = (n: number, w: string) => `${teslas(n)}, ${w}`;
    return {
      question: `${who} travels ${way}. At one moment E has a part of ${a} V/m pointing ${side} and a part of ${b} V/m pointing straight up. Which magnetic field belongs to the upward part alone? Take c = 300 million m/s.`,
      right: { text: say(size, upB), value: say(size, upB), why: `Its size is ${b} / 300 millionths of a tesla. Right hand: fingers straight up, curled ${upB}, and the thumb shows ${way}.` },
      wrong: [
        { text: say(size, against(upB)), value: say(size, against(upB)), why: `The size is right. But fingers straight up, curled ${against(upB)}, make the thumb point ${against(way)}. That wave would go the other way.`, mistake: "lost-sign" },
        { text: say(size, "straight up"), value: say(size, "straight up"), why: "The graph draws E and B on one page. In space each polarization has its B at a right angle to its E.", mistake: "picture-as-thing" },
        { text: say(all / 300, upB), value: say(all / 300, upB), why: "You used the whole field. Each of the two parts is a wave by itself, with a B of its own.", mistake: "one-part-only", work: [`${all} / 300 = ${num(all / 300)}`] },
      ],
      solution: ["The two polarizations do not know about each other. So take the upward part alone, as if it were a wave by itself.", `Size: B = E/c = ${b} / (300 × 10⁶) = ${teslas(size)}.`, `Direction: at a right angle to E and to the way, so ${side} or ${against(side)}. The right hand gives ${upB}.`],
      sense: `The other part, ${a} V/m pointing ${side}, brings its own B, which points straight up or straight down.`,
      proof: () => { const E = solve((x) => x - b, 0, 1000); return say(E / 3e8 * 1e6, magnetWay(way, "straight up")); },
    };
  }
  const a = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 20]), b = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 20]), who = r.pick(["Two waves of light of exactly the same color", "Two radio waves of the same frequency", "Two waves of the same frequency"]);
  if (r.chance(0.55)) {
    const d = r.pick([30, 45, 60, 120, 135, 150]), second = b * Math.cos((d * Math.PI) / 180), all = Math.hypot(a, second);
    return {
      question: `${who} go the same way. One shakes up and down and reaches ${a} V/m. The other shakes left and right, reaches ${b} V/m, and runs ${d}° late, where 360° is a whole cycle. How strong is the whole electric field at the moment when the first one is at its crest?`,
      right: { value: all, why: `The first has ${a} V/m. The second has ${b} × cos ${d}° = ${num(second)} V/m at that moment. At a right angle they make ${num(all)} V/m.` },
      wrong: [
        { value: Math.hypot(a, b), why: `That would be right if both were at their crests together. The second one is ${d}° behind, so it is not at its crest now.`, mistake: "one-part-only", work: [`√(${a}² + ${b}²) = ${num(Math.hypot(a, b))} V/m`] },
        { value: a + Math.abs(second), why: "You added the two sizes. The two shake at a right angle, so they go together by Pythagoras.", mistake: "plain-adding", work: [`${a} + ${num(Math.abs(second))} = ${num(a + Math.abs(second))} V/m`] },
        { value: a, why: "That is the first wave alone. The second is not zero at this moment.", mistake: "one-part-only", work: [`At its crest: ${a} V/m`] },
      ],
      typed: { unit: "V/m", hint: "How far is a wave from its crest value when it is that many degrees away from it? The cosine tells. Then put the two parts together at a right angle." },
      solution: [`At this moment the up-and-down part is at its crest, ${a} V/m.`, `The other part is ${d}° away from its own crest, so it has ${b} × cos ${d}° = ${num(second)} V/m.${second < 0 ? " The minus sign means that it points to the other side." : ""}`, "The two are at a right angle, and neither disturbs the other.", `√(${a}² + ${num(Math.abs(second))}²) = ${num(all)} V/m.`],
      sense: `It lies between ${a} V/m, the first part alone, and ${num(Math.hypot(a, b))} V/m, which both would make if they were in step.`,
      // Another way: run a clock through the cycle and read the tip of the arrow when the first part is largest.
      proof: () => { let best = [-1, 0]; for (let i = 0; i < 3600; i++) { const t = (i * Math.PI) / 1800, up = a * Math.sin(t), side = b * Math.sin(t - (d * Math.PI) / 180); if (up > best[0]) best = [up, side]; } return Math.hypot(best[0], best[1]); },
    };
  }
  if (Math.abs(a - b) < 1 || a > 4 * b || b > 4 * a) return null;
  const least = r.chance(0.5), value = least ? Math.min(a, b) : Math.max(a, b);
  return {
    question: `${who} go the same way. One shakes up and down and reaches ${a} V/m, the other shakes left and right and reaches ${b} V/m. The second runs exactly a quarter of a cycle late. What is the ${least ? "smallest" : "largest"} strength that the whole electric field ever has?`,
    right: { value, why: `A quarter of a cycle apart, one part is zero just when the other is at its crest. The tip of the arrow goes around an ellipse, and its ${least ? "short" : "long"} half is ${value} V/m.` },
    wrong: [
      ...(least ? [{ value: 0, why: "Each part does pass through zero, but never both at the same moment. When one is zero, the other is at its crest.", mistake: "one-part-only", work: ["Every wave passes through zero."] }] : [{ value: a + b, why: "They are never at their crests together, and even then two arrows at a right angle would not add up plainly.", mistake: "plain-adding", work: [`${a} + ${b} = ${a + b} V/m`] }]),
      { value: Math.hypot(a, b), why: "That needs both crests at the same moment. A quarter of a cycle apart, one is zero when the other is at its crest.", mistake: "one-part-only", work: [`√(${a}² + ${b}²) = ${num(Math.hypot(a, b))} V/m`] },
      { value: Math.abs(a - b), why: "You subtracted them. Arrows at a right angle cannot cancel each other, not even partly.", mistake: "plain-adding", work: [`The difference is ${Math.abs(a - b)} V/m`] },
    ],
    typed: { unit: "V/m", hint: "When one part is at its crest, what does the other one have? Follow the tip of the arrow through a whole cycle." },
    solution: ["Follow the tip of the arrow. A quarter of a cycle late means: when the first part is at its crest, the second is zero, and the other way around.", `So at one moment the field is ${a} V/m, straight up, and a quarter of a cycle later ${b} V/m, to the side.`, "In between the tip runs along an ellipse, never closer to the middle than the smaller of the two and never farther than the larger.", `So the ${least ? "smallest" : "largest"} strength is ${value} V/m.`],
    sense: least ? "The arrow never vanishes. It turns around, like the hand of a clock that gets longer and shorter." : "With equal parts the ellipse is a circle, and the strength would be the same all the time.",
    proof: () => { const all = Array.from({ length: 4000 }, (_, i) => { const t = (i * Math.PI) / 2000; return Math.hypot(a * Math.cos(t), b * Math.sin(t)); }); return least ? Math.min(...all) : Math.max(...all); },
  };
}

/** B goes along with E, also where two waves cross. */
function inStep(r: Random, level: Level): Made | null {
  if (level === 1) {
    const [story, list] = r.pick([["Bright sunlight", [600, 700, 800, 900]], ["The light of a strong flashlight nearby", [60, 90, 120, 150]], ["The wave of a phone, half a meter away,", [3, 4.5, 6, 9]], ["The wave of a radio mast, a few hundred meters away,", [0.5, 1, 1.5, 2, 3]], ["A laser pointer", [450, 500, 750]], ["A radar beam at an airport", [200, 250, 300, 400]], ["The wave a few meters from a small transmitter", [6, 9, 12, 15]], ["A strong work laser", [30000, 45000, 60000, 90000]]] as const);
    const E = r.pick(list), small = E < 60, unit = small ? "billionths of a tesla" : "millionths of a tesla", per = small ? C : 300, B = E / per;
    if (r.chance(0.6)) return {
      question: `${story} has an electric field that reaches ${num(E)} V/m. How large is its magnetic field at the same place and moment, in ${unit}? Take c = 3 × 10⁸ m/s.`,
      right: { value: B, why: `B = E/c = ${num(E)} / (3 × 10⁸) = ${num(E / 3e8)} T, and that is ${teslas(B, small ? "billionth" : "millionth")}.` },
      wrong: [
        { value: E * per, why: "You multiplied by c. The magnetic number is always the tiny one, so E has to be divided.", mistake: "upside-down", work: [`${num(E)} × ${per} = ${num(E * per)}`] },
        { value: 0, why: "In a wave that goes one way, E and B do not take turns. When E is at its crest, B is at its crest too.", mistake: "take-turns", work: ["E is largest, so B must be zero."] },
        { value: per / E, why: "The two numbers are the wrong way around. A stronger E must go with a stronger B.", mistake: "upside-down", work: [`${per} / ${num(E)} = ${num(per / E)}`] },
      ],
      typed: { unit, hint: "B is E divided by c. Then count how many " + unit + " that is." },
      solution: ["In a wave that goes one way, B has the same shape as E and is E/c everywhere.", `${num(E)} / (3 × 10⁸) = ${num(E / 3e8)} T.`, `That is ${teslas(B, small ? "billionth" : "millionth")}.`],
      sense: `The Earth's field is about 50 millionths of a tesla. ${(E / 300) < 50 ? "So this is far too little to move a compass, which could not follow so fast a wiggle anyway." : "This one is stronger, yet no compass could follow so fast a wiggle."}`,
      // Another way: let the front of the wave cross a loop 1 m high. E around the loop is what its flux gains in a second.
      proof: () => { const areaInOneSecond = 1 * 3e8; return ((E * 1) / areaInOneSecond) * (small ? 1e9 : 1e6); },
    };
    const b = small ? r.pick([2, 5, 10, 20, 30, 50, 80]) : r.pick([0.2, 0.4, 0.5, 0.8, 1.5, 2, 3, 4]), e = b * per;
    return {
      question: `A coil picks up ${r.pick(small ? ["a radio wave", "the wave of a transmitter nearby", "a passing wave"] : ["the pulse of a strong radar", "a strong pulse of radio waves", "the beam of a large radio dish"])} and shows that its magnetic field reaches ${b} ${unit}. How strong is its electric field at the same moment, in volts per meter? Take c = 3 × 10⁸ m/s.`,
      right: { value: e, why: `E = c B = 3 × 10⁸ × ${num(b * (small ? 1e-9 : 1e-6))} = ${num(e)} V/m.` },
      wrong: [
        { value: b / per, why: "You divided by c. That goes from E to B. From B to E you have to multiply.", mistake: "upside-down", work: [`${b} / ${per} = ${num(b / per)}`] },
        { value: 0, why: "In a wave that goes one way, E and B reach their crests together.", mistake: "take-turns", work: ["B is largest, so E must be zero."] },
        { value: per / b, why: "The two numbers are the wrong way around. A stronger B must go with a stronger E.", mistake: "upside-down", work: [`${per} / ${b} = ${num(per / b)}`] },
      ],
      typed: { unit: "V/m", hint: "E is c times B. Write B in teslas first." },
      solution: [`${teslas(b, small ? "billionth" : "millionth")} is ${num(b * (small ? 1e-9 : 1e-6))} T.`, `In a wave that goes one way E = c B = 3 × 10⁸ × ${num(b * (small ? 1e-9 : 1e-6))} = ${num(e)} V/m.`],
      sense: `Handy to remember: 300 V/m goes with one millionth of a tesla.`,
      proof: () => solve((x) => x / 3e8 - b * (small ? 1e-9 : 1e-6), 0, 1e6),
    };
  }
  const e1 = 30 * r.int(1, 10), e2 = 30 * r.int(1, 10), same = r.chance(0.5), E = e1 + (same ? e2 : -e2), cB = e1 - (same ? e2 : -e2), what = r.pick(["Two radar pulses", "Two pulses of radio waves", "Two short flashes", "Two pulses from two aerials"]);
  if (level === 2) {
    if (e1 === e2) return null;
    if (r.chance(0.25)) return {
      question: `${what} run toward each other in empty space, the one from the left with ${e1} V/m and the one from the right with ${e2} V/m. They meet and overlap for a moment. What do you find a little later?`,
      right: { text: `${e1} V/m moving on to the right, and ${e2} V/m to the left`, value: `${e1}>`, why: "In empty space the fields only add. When the overlap is over, each pulse is just what it was and goes on its way." },
      wrong: [
        { text: `${e2} V/m moving to the right, and ${e1} V/m to the left`, value: "bounced", why: "That would be bouncing, each one sent back where it came from. Fields go through each other. With different sizes you can see it.", mistake: "bounce-off", work: ["They hit each other and turn back."] },
        { text: `Two pulses of ${(e1 + e2) / 2} V/m, since they have shared their fields`, value: "shared", why: "They added up while they overlapped, but nothing was handed over. Each solution runs on as if it were alone.", mistake: "bounce-off", work: [`(${e1} + ${e2}) / 2 = ${(e1 + e2) / 2}`] },
        { text: `The same two pulses, but both weaker`, value: "weaker", why: "Flat waves do not get weaker on their way, and passing through each other costs them nothing.", mistake: "every-field-fades" },
      ],
      solution: ["The laws only add. If each pulse alone is a solution, both together are one too.", "While they overlap you measure the sum. It is one field at each place, but still made of the two.", `Then the overlap is over, and the pulse with ${e1} V/m goes on to the right as before, the one with ${e2} V/m to the left.`],
      sense: "Two people can talk across each other in a room, and each voice arrives as it was.",
      // Another way: march both fields forward with the two rules on a line of places, then look where the large pulse is.
      proof: () => { const [left, right] = march(e1, e2); return Math.abs(right - e1) < 0.05 * e1 && Math.abs(left - e2) < 0.05 * e2 ? `${e1}>` : "bounced"; },
    };
    const value = Math.abs(cB) / 300;
    return {
      question: `${what} meet head-on. The one going right has an electric field of ${e1} V/m pointing up, the one going left ${e2} V/m pointing ${same ? "up as well" : "down"}. How large is the magnetic field at the moment when they lie exactly on top of each other, in millionths of a tesla?`,
      right: { value, why: same ? `The two electric fields point the same way, but the pulses run opposite ways, so their magnetic fields are opposite: (${e1} − ${e2}) / 300, that is ${num(value)} in size.` : `The electric fields are opposite and so are the ways of running. Turned around twice, the magnetic fields point the same way: (${e1} + ${e2}) / 300 = ${num(value)}.` },
      wrong: [
        { value: Math.abs(E) / 300, why: `You divided the total electric field, ${Math.abs(E)} V/m, by c. That holds for a wave that goes one way. Here the left-going pulse has its B turned around.`, mistake: "lost-sign", work: [`${e1} ${same ? "+" : "−"} ${e2} = ${E < 0 ? num(E) : E}`, `${Math.abs(E)} / 300 = ${num(Math.abs(E) / 300)}`] },
        { value: e1 / 300, why: "That is the magnetic field of the right-going pulse alone. The other one is there too.", mistake: "one-part-only", work: [`${e1} / 300 = ${num(e1 / 300)}`] },
        { value: e2 / 300, why: "That is the magnetic field of the left-going pulse alone. The other one is there too.", mistake: "one-part-only", work: [`${e2} / 300 = ${num(e2 / 300)}`] },
      ],
      typed: { unit: "millionths of a tesla", hint: "Work out the B of each pulse by itself, with a sign. For a pulse that goes the other way, B = −E/c." },
      solution: ["Take each pulse by itself, and count up as plus.", `The one going right: B = +E/c = ${e1} / 300 = ${teslas(e1 / 300)}.`, `The one going left: B = −E/c, and its E is ${same ? "" : "−"}${e2} V/m. That gives ${same ? "−" : "+"}${num(e2 / 300)}.`, `Added up with their signs, the size is ${teslas(value)}.`],
      sense: `The total E is ${Math.abs(E)} V/m, ${same ? "more" : "less"} than that of the larger pulse alone, while B is ${same ? "less" : "more"}. What one field loses in the overlap, the other gains.`,
      proof: () => march(e1, same ? e2 : -e2, true)[0],
    };
  }
  if (r.chance(0.55)) {
    const askLeft = r.chance(0.5), value = askLeft ? e2 : e1, B = (e1 - e2) / 300, sum = e1 + e2;
    if (e1 === e2) return null;
    return {
      question: `Along a line there run two waves at once, one to the right and one to the left. At one place and moment you measure in all E = ${sum} V/m, pointing up, and B = ${teslas(round(B, 5))}, where plus is the direction that goes with an upward E in a wave to the right. How large is the electric field of the wave that goes to the ${askLeft ? "left" : "right"}?`,
      right: { value, why: `c B = 300 × ${B < 0 ? `(${num(B, 4)})` : num(B, 4)} = ${num(e1 - e2)} V/m is the difference of the two waves, and ${sum} V/m is their sum. Half of ${sum} ${askLeft ? "−" : "+"} ${e1 - e2 < 0 ? `(${num(e1 - e2)})` : e1 - e2} is ${value}.` },
      wrong: [
        { value: askLeft ? e1 : e2, why: `That is the wave to the ${askLeft ? "right" : "left"}. For the one to the left B = −E/c, so its field is half of E − c B.`, mistake: "lost-sign", work: [`(${sum} ${askLeft ? "+" : "−"} ${e1 - e2 < 0 ? `(${num(e1 - e2)})` : e1 - e2}) / 2 = ${askLeft ? e1 : e2}`] },
        { value: sum / 2, why: `You shared E evenly between the two. If they were equal, their magnetic fields would cancel, but B is not zero here.`, mistake: "one-part-only", work: [`${sum} / 2 = ${sum / 2}`] },
        { value: 2 * value, why: "That is twice the field you want. The last step, taking half, is missing.", mistake: "one-part-only", work: [`${sum} ${askLeft ? "−" : "+"} ${e1 - e2 < 0 ? `(${num(e1 - e2)})` : e1 - e2} = ${2 * value}`] },
      ],
      typed: { unit: "V/m", hint: "Call the two fields R and L. Then E = R + L. And what is c B, if B is turned around for the wave to the left?" },
      solution: ["Call the electric field of the wave to the right R, and that of the wave to the left L.", `The electric fields add: R + L = ${sum}.`, `The magnetic ones are R/c and −L/c, so c B = R − L = 300 × ${B < 0 ? `(${num(B, 4)})` : num(B, 4)} = ${num(e1 - e2)}.`, `${askLeft ? "Subtract" : "Add"} the two lines: 2 ${askLeft ? "L" : "R"} = ${2 * value}, so ${askLeft ? "L" : "R"} = ${value} V/m.`],
      sense: `Check: ${e1} + ${e2} = ${sum}, and (${e1} − ${e2}) / 300 = ${num(B, 4)}. With E and B at a place you can always tell what runs which way.`,
      proof: () => solve((x) => { const L = askLeft ? x : sum - x, R = sum - L; return (R - L) / 300 - B; }, -1000, 1000),
    };
  }
  const s = r.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8]), a = 30 * r.int(2, 10), b = round(a * s, 4), total = same ? a + b : a - b, other = same ? a - b : a + b, inE = r.chance(0.5), top = inE ? total : other, share = (100 * top * top) / (total * total + other * other);
  if (Math.abs(share - 50) < 4) return null;
  return {
    question: `A pulse with ${a} V/m runs to the right and one with ${num(b)} V/m to the left, ${same ? "both with E pointing up" : "one with E pointing up, the other down"}. In one pulse alone the two fields carry equal energy. What share of the energy is in the ${inE ? "electric" : "magnetic"} field where the two pulses lie exactly on top of each other, in percent? The energy of each field goes with its square.`,
    right: { value: share, why: `There E is ${num(total)} V/m and c B is ${num(other)} V/m. The squares are ${num(total ** 2, 4)} and ${num(other ** 2, 4)}, and the ${inE ? "first" : "second"} is ${num(share)}% of both together.` },
    wrong: [
      { value: 50, why: "Half and half holds for a wave that goes one way. Where two waves cross, one field is strengthened and the other weakened.", mistake: "one-part-only", work: ["In a wave both fields carry the same energy."] },
      { value: (100 * top) / (total + other), why: "You compared the fields themselves. The energy goes with their squares.", mistake: "field-or-energy", work: [`${num(top)} / (${num(total)} + ${num(other)}) = ${num(top / (total + other))}, or ${num((100 * top) / (total + other))}%`] },
      { value: 100 - share, why: `That is the share of the other field. ${same ? "With both E pointing up, the electric fields help each other, and the magnetic ones work against each other" : "With opposite E, the electric fields work against each other, and the magnetic ones help each other"}.`, mistake: "lost-sign", work: [`${num(inE ? other : total)}² / (${num(total)}² + ${num(other)}²) = ${num(1 - share / 100)}, or ${num(100 - share)}%`] },
    ],
    typed: { unit: "%", hint: "Add the two electric fields with their signs, then the two magnetic ones. Which of them cancel in part? Then compare the squares." },
    solution: [`Electric: ${a} ${same ? "+" : "−"} ${num(b)} = ${num(total)} V/m.`, `Magnetic: the pulse to the left has its B turned around, so c B = ${a} ${same ? "−" : "+"} ${num(b)} = ${num(other)} V/m.`, `Energy goes with the square, and E and c B count alike: ${num(total ** 2, 4)} and ${num(other ** 2, 4)}.`, `The ${inE ? "electric" : "magnetic"} share is ${num(top ** 2, 4)} / ${num(total ** 2 + other ** 2, 4)} = ${num(share)}%.`],
    sense: `Nothing got lost: ${num(total ** 2, 4)} + ${num(other ** 2, 4)} is just what the two pulses have alone, 2 × ${a}² + 2 × ${num(b)}².`,
    // Another way: real energies in joules for each cubic meter, electric ½ ε₀ E² and magnetic ½ ε₀ c² B².
    proof: () => { const eps = 8.854e-12, B = a / 3e8 - ((same ? 1 : -1) * b) / 3e8, el = 0.5 * eps * total ** 2, mag = 0.5 * eps * 9e16 * B * B; return (100 * (inE ? el : mag)) / (el + mag); },
  };
}

/**
 * Two smooth pulses run toward each other on a line, moved in tiny steps with the two rules of change only. Gives the heights that
 * have come out on the left and on the right, or, if `meeting`, the size of B at the middle when they lie on top of each other.
 */
function march(right: number, left: number, meeting = false): [number, number] {
  const n = 401, dx = 0.1, half = dx / 2, hump = (x: number) => Math.exp(-(x * x) / 2), at = (i: number) => (i - (n - 1) / 2) * dx;
  const E = Array.from({ length: n }, (_, i) => right * hump(at(i) + 8) + left * hump(at(i) - 8)), dt = dx / C;
  // With c dt = dx the steps are exact. B sits half a step on in place and in time, in millionths of a tesla.
  const B = Array.from({ length: n - 1 }, (_, i) => (right * hump(at(i) + half - half + 8) - left * hump(at(i) + half + half - 8)) / 300);
  const steps = meeting ? Math.round(8 / dx) : Math.round(16 / dx);
  for (let i = 0; i < steps; i++) {
    for (let j = 1; j < n - 1; j++) E[j] -= 90 * ((B[j] - B[j - 1]) / dx) * dt;
    for (let j = 0; j < n - 1; j++) B[j] -= ((E[j + 1] - E[j]) / dx) * dt * 1e-3;
  }
  if (meeting) { const middle = (n - 1) / 2; return [Math.abs(B[middle - 1] + B[middle]) / 2, 0]; }
  const top = (list: number[]) => list.reduce((a, b) => (Math.abs(b) > Math.abs(a) ? b : a), 0);
  return [top(E.slice(0, (n - 1) / 2)), top(E.slice((n - 1) / 2))];
}

/** A shape that slides along, and keeps a record of its source. */
function sliding(r: Random, level: Level): Made | null {
  if (level === 1) {
    const kind = r.int(0, 3);
    if (kind === 0) {
      const T = r.pick([2, 4, 5, 8, 10, 15, 20, 25, 40, 50, 60, 80]), long = C * T, what = r.pick(["A transmitter is switched on", "A radar sends", "A strong laser is on", "The current in a flat sheet runs", "A spark sends out waves"]);
      return {
        question: `${what} for just ${T} billionths of a second. How long is the piece of wave that runs off in one direction, in meters? Light goes 0.3 m in a billionth of a second.`,
        right: { value: long, why: `When the last bit sets out, the first is already ${T} × 0.3 = ${num(long)} m away. That is the length of the piece.` },
        wrong: [
          { value: T / C, why: "You divided. But light gets farther in a longer time, so the time has to be multiplied by the speed.", mistake: "upside-down", work: [`${T} / 0.3 = ${num(T / C)}`] },
          { value: 2 * long, why: "That counts both directions. The piece that runs one way is asked, and it has only one front and one end.", mistake: "one-part-only", work: [`2 × ${num(long)} = ${num(2 * long)} m`] },
          { value: T, why: `${T} is the time. In each billionth of a second the front gets only 0.3 m farther.`, mistake: "one-part-only", work: [`${T} billionths of a second, ${T} m`] },
        ],
        typed: { unit: "m", hint: "How far has the front run when the end sets out?" },
        solution: ["The front sets out when the source is switched on. The end sets out when it is switched off.", `In between the front runs ${T} × 0.3 = ${num(long)} m.`, "Both run at the same speed from then on, so the length never changes."],
        sense: `A piece of light ${num(long)} m long, with a sharp beginning and a sharp end, flying through the room by itself.`,
        proof: () => { let front = 0; for (let i = 0; i < T * 100; i++) front += C / 100; return front; },
      };
    }
    if (kind === 1) {
      const f = r.pick([50, 60, 75, 90, 100, 120, 150, 200, 250, 400, 500, 600, 900, 1500, 2400, 3000]), long = 300 / f, cm = long < 1, value = cm ? long * 100 : long, unit = cm ? "cm" : "m";
      return {
        question: `${r.pick(["An aerial", "A transmitter", "A mast", "A small radio"])} shakes its charges at ${num(f)} MHz, which is ${num(f)} million times a second. How far apart are two crests of the wave, in ${cm ? "centimeters" : "meters"}? Take c = 300 million m/s.`,
        right: { value, why: `When the next crest sets out, the first has run 300 / ${num(f)} = ${num(long)} m${cm ? `, or ${num(value)} cm` : ""}.` },
        wrong: [
          { value: (f / 300) * (cm ? 100 : 1), why: "The fraction is upside down. More crests in each second must lie closer together, not farther apart.", mistake: "upside-down", work: [`${num(f)} / 300 = ${num(f / 300)} m`, ...(cm ? [`That is ${num((f / 300) * 100)} cm.`] : [])] },
          { value: 300 * (cm ? 100 : 1), why: "That is how far a crest runs in a millionth of a second. In that time many crests have set out.", mistake: "one-part-only", work: ["300 million m/s / 1 million = 300 m", ...(cm ? ["That is 30,000 cm."] : [])] },
          { value: value / 2, why: "That is from a crest to the next trough. From crest to crest it is a whole cycle.", mistake: "one-part-only", work: [`${num(value)} / 2 = ${num(value / 2)} ${unit}`] },
        ],
        typed: { unit, hint: "How far does a crest run before the next one sets out?" },
        solution: [`In one second ${num(f)} million crests set out, and the first of them gets 300 million meters far.`, `They share this distance evenly: 300 / ${num(f)} = ${num(long)} m from crest to crest${cm ? `, or ${num(value)} cm` : ""}.`],
        sense: f < 400 ? "Radio waves in this range are between a step and a whole room long." : f < 1000 ? "Television and phones use waves of this length." : "Such short waves are used by phones, Wi-Fi and microwave ovens.",
        proof: () => { const period = 1 / (f * 1e6); let x = 0; for (let i = 0; i < 1000; i++) x += (3e8 * period) / 1000; return x * (cm ? 100 : 1); },
      };
    }
    if (kind === 2) {
      const km = r.pick([15, 24, 30, 36, 45, 60, 75, 90, 120]), f1 = r.pick([50, 60, 80, 100, 150]), k = r.pick([2, 3, 4, 5, 6]), t = km / C;
      return {
        question: `A mast sends two signals at the same moment, one at ${f1} MHz and one at ${num(f1 * k)} MHz. The first reaches a village ${km} km away after ${num(t)} millionths of a second. After how many millionths of a second does the second one get there?`,
        right: { value: t, why: "In empty space every wave runs at c, whatever its frequency. Both arrive together." },
        wrong: [
          { value: t / k, why: `You let the higher frequency run ${times(k)} as fast. It has ${times(k)} as many crests, but each crest runs at the same speed c.`, mistake: "own-speed", work: [`${num(t)} / ${k} = ${num(t / k)}`] },
          { value: t * k, why: `You let the wave of higher frequency take ${times(k)} as long. The frequency changes only how close the crests lie together.`, mistake: "own-speed", work: [`${num(t)} × ${k} = ${num(t * k)}`] },
        ],
        typed: { unit: "millionths of a second", hint: "Is there a frequency in the wave equation, next to c?" },
        solution: ["The wave equation has only one speed in it, c. The frequency does not appear.", `So the second signal needs ${km} km / (0.3 km in a millionth of a second) = ${num(t)} millionths of a second as well.`, `Its waves are only ${SHARE[k]} as long, that is all.`],
        sense: "Otherwise the picture and the sound of a broadcast, sent at different frequencies, would drift apart with distance.",
        proof: () => { const f = f1 * k, crests = (km * 1000) / (300 / f); return crests / f; },
      };
    }
    const f = r.pick([50, 60, 75, 100, 120, 150, 200, 300]), long = 300 / f, crest = r.int(1, 9), t = r.pick([5, 10, 15, 20, 30]), at = round(crest + C * t, 4);
    return {
      question: `A snapshot of a radio wave that runs to the right shows a crest ${crest} m from the wall. The waves are ${num(long)} m long. How far from the wall is this same crest ${t} billionths of a second later, in meters?`,
      right: { value: at, why: `The whole shape slides on by 0.3 × ${t} = ${num(C * t)} m, and so does the crest: ${crest} + ${num(C * t)} = ${num(at)} m.` },
      wrong: [
        { value: C * t, why: `That is how far it has moved. It was ${crest} m from the wall to begin with.`, mistake: "one-part-only", work: [`0.3 × ${t} = ${num(C * t)} m`] },
        { value: crest + long, why: `That is where the next crest is in the snapshot. You are asked for this one, and it has had ${t} billionths of a second to run.`, mistake: "one-part-only", work: [`${crest} + ${num(long)} = ${num(crest + long)} m`] },
        { value: crest, why: "The wave does not stay where it is and only go up and down. Its shape slides along at speed c.", mistake: "one-part-only", work: [`The crest stays at ${crest} m.`] },
      ],
      typed: { unit: "m", hint: "The shape slides along unchanged, 0.3 m in each billionth of a second." },
      solution: ["A solution of the form f(x − c t) keeps its shape and slides along.", `In ${t} billionths of a second it slides 0.3 × ${t} = ${num(C * t)} m.`, `So the crest is now at ${crest} + ${num(C * t)} = ${num(at)} m.`],
      sense: `The length of the wave, ${num(long)} m, was not needed. A shorter wave would slide just as fast.`,
      proof: () => { const g = (x: number) => -Math.abs(x - C * t - crest); let best = 0; for (let x = 0; x < 30; x += 0.01) if (g(x) > g(best)) best = x; return best; },
    };
  }
  if (level === 2) {
    const T1 = 10 * r.int(1, 3), T2 = 10 * r.int(1, 3), strong = r.pick([24, 30, 48, 60, 90, 120]), first = r.chance(0.5) ? strong : strong / 2, second = strong * 1.5 - first, now = T1 + T2 + 10 * r.int(1, 4), kind = r.int(0, 9);
    const source = (t: number) => (t < 0 || t > T1 + T2 ? 0 : t < T1 ? first : second), sheet = r.pick(["The current in a large flat sheet", "The current in a wide metal sheet", "The current in an endless flat sheet"]);
    const story = `${sheet} is switched on at time 0. It makes a field of ${first} V/m beside it for ${T1} billionths of a second, then of ${second} V/m for ${T2} more, and then it is off.`;
    if (kind < 5) {
      const left = 10 * r.int(0, (T1 + T2) / 10 - 1) + 5, x = round(C * (now - left), 4), right = source(left), read = source(T1 + T2 - left);
      const say = (n: number) => `${num(n)} V/m`;
      return {
        question: `${story} What is the field ${num(x)} m from the sheet at time ${now} billionths of a second? Light goes 0.3 m in a billionth of a second.`,
        right: { text: say(right), value: right, why: `What is there now left the sheet ${num(x)} / 0.3 = ${num(now - left)} billionths of a second earlier, at time ${left}. Then the sheet was making ${right} V/m.` },
        wrong: [
          { text: say(0), value: 0, why: `The sheet is off now, that is true. But the field out there set out at time ${left}, when it was running, and it does not need the sheet any more.`, mistake: "needs-help", work: [`At time ${now} the sheet is off, so there is no field.`] },
          { text: say(read), value: read, why: "You took the near end of the slab for its beginning. What is near the sheet left last. The beginning is far out.", mistake: "snapshot-is-a-clock", work: ["The slab begins next to the sheet, so the first part is there."] },
          { text: say(right / x), value: right / x, why: "The field of a large flat sheet does not get weaker on its way. It spreads into nothing larger.", mistake: "every-field-fades", work: [`${right} / ${num(x)} = ${num(right / x)}`] },
        ],
        solution: ["Every place shows what the sheet was doing when its news set out.", `From the sheet to ${num(x)} m the news needs ${num(x)} / 0.3 = ${num(now - left)} billionths of a second.`, `So it left at time ${now} − ${num(now - left)} = ${left}.`, `At time ${left} the sheet was in its ${left < T1 ? "first" : "second"} part and made ${right} V/m. The flat wave carries this along unchanged.`],
        sense: `All in all the slab reaches from ${num(C * (now - T1 - T2))} m to ${num(C * now)} m, with the first part outside.`,
        // Another way: put the record on a belt in small pieces, move the belt 0.3 m each billionth of a second, and look.
        proof: () => { const belt: { x: number; e: number }[] = []; for (let t = 0; t < now * 10; t++) { belt.push({ x: 0, e: source(t / 10 + 0.05) }); for (const p of belt) p.x += C / 10; } return belt.reduce((a, b) => (Math.abs(b.x - x) < Math.abs(a.x - x) ? b : a)).e; },
      };
    }
    if (kind < 7) return {
      question: `${story} In a snapshot at time ${now} billionths of a second, how far from the sheet is the place where the field changes from ${first} to ${second} V/m, in meters? Light goes 0.3 m in a billionth of a second.`,
      right: { value: C * (now - T1), why: `This change left the sheet at time ${T1}, so it has been running for ${now} − ${T1} = ${now - T1} billionths of a second: 0.3 × ${now - T1} = ${num(C * (now - T1))} m.` },
      wrong: [
        { value: C * T1, why: `You measured the ${T1} billionths of a second from the sheet outward. But the first part is the farthest out. Its end is measured back from the front.`, mistake: "snapshot-is-a-clock", work: [`0.3 × ${T1} = ${num(C * T1)} m`] },
        { value: C * now, why: "That is where the very front of the field is. The change set out later.", mistake: "one-part-only", work: [`0.3 × ${now} = ${num(C * now)} m`] },
        { value: C * (now - T1 - T2), why: `That is the end of the whole slab, which left at time ${T1 + T2}.`, mistake: "one-part-only", work: [`0.3 × (${now} − ${T1 + T2}) = ${num(C * (now - T1 - T2))} m`] },
      ],
      typed: { unit: "m", hint: "When did this change leave the sheet? How long has it been running since?" },
      solution: [`The change happened at the sheet at time ${T1}.`, `Until the snapshot at ${now} it has been running for ${now - T1} billionths of a second.`, `So it is 0.3 × ${now - T1} = ${num(C * (now - T1))} m away.`],
      sense: `It must lie between the end of the slab at ${num(C * (now - T1 - T2))} m and its front at ${num(C * now)} m. It does.`,
      proof: () => solve((x) => (now - x / C) - T1, 0, C * now),
    };
    const away = 3 * r.int(1, 8), t = T1 + away / C;
    return {
      question: `${story} You stand ${away} m from it with an instrument. At what time, in billionths of a second, does your instrument jump from ${first} to ${second} V/m? Light goes 0.3 m in a billionth of a second.`,
      right: { value: t, why: `The sheet changes at time ${T1}, and the news needs ${away} / 0.3 = ${num(away / C)} to reach you. Together that is ${num(t)}.` },
      wrong: [
        { value: T1, why: `That is when the sheet changes. The news then still has ${away} m to go.`, mistake: "one-part-only", work: [`The change is at time ${T1}.`] },
        { value: away / C, why: "That is how long the news travels, and also when the very first field reaches you. The change set out later.", mistake: "one-part-only", work: [`${away} / 0.3 = ${num(away / C)}`] },
        { value: T1 + away * C, why: "You multiplied the distance by the speed. To get a time, the distance has to be divided by it.", mistake: "upside-down", work: [`${away} × 0.3 = ${num(away * C)}`, `${T1} + ${num(away * C)} = ${num(T1 + away * C)}`] },
      ],
      typed: { unit: "billionths of a second", hint: "Two times add up: when the change happens at the sheet, and how long the news is on its way." },
      solution: [`At the sheet the change happens at time ${T1}.`, `The news of it runs ${away} m at 0.3 m in each billionth of a second: ${away} / 0.3 = ${num(away / C)}.`, `So it reaches you at ${T1} + ${num(away / C)} = ${num(t)} billionths of a second.`],
      sense: `Your instrument shows the same record as the sheet made, only ${num(away / C)} billionths of a second later.`,
      proof: () => { let x = 0, now = T1; while (x < away - 1e-9) { x += C / 10; now += 0.1; } return now; },
    };
  }
  const kind = r.int(0, 9);
  if (kind < 2) {
    const slow = r.pick([20, 30, 40, 60, 80, 90]), E0 = r.pick([20, 30, 50, 60, 80, 90]), gentleFirst = r.chance(0.5), toRight = r.chance(0.5), near = toRight ? "left" : "right", far = toRight ? "right" : "left", answer = gentleFirst ? near : far;
    const record = (t: number) => (t < 0 || t > slow ? 0 : gentleFirst ? (E0 * t) / slow : E0 * (1 - t / slow)), say = (side: string) => `At its ${side} end`;
    return {
      question: `A flat wave runs to the ${toRight ? "right" : "left"} past your instrument. The field there ${gentleFirst ? `climbs evenly from zero to ${E0} V/m within ${slow} billionths of a second, and then drops to zero at once` : `jumps to ${E0} V/m at once, and then sinks evenly to zero within ${slow} billionths of a second`}. Now someone takes a snapshot of the whole wave in space. Where in it is the sharp edge?`,
      right: { text: say(answer), value: say(answer), why: `The sharp edge passed you ${gentleFirst ? "last" : "first"}. What passes ${gentleFirst ? "last is at the back" : "first is at the front"}, and for a wave that runs to the ${toRight ? "right" : "left"} that is its ${answer} end.` },
      wrong: [
        { text: say(answer === "left" ? "right" : "left"), value: say(answer === "left" ? "right" : "left"), why: toRight ? "You drew the record of the instrument as it stands on paper, with time to the right. In space it is turned around: what came first is farthest to the right." : "That would be right for a wave that runs to the right. This one runs to the left, so what came first is farthest to the left.", mistake: toRight ? "snapshot-is-a-clock" : "lost-sign" },
        { text: "Nowhere, because on its way the edge gets smooth", value: "smooth", why: "In empty space any shape f(x − c t) slides along unchanged, sharp edges as well.", mistake: "every-field-fades" },
      ],
      solution: [`Follow the order in time: the ${gentleFirst ? "gentle climb passes first, the sharp edge last" : "sharp edge passes first, the gentle part last"}.`, `The wave runs to the ${toRight ? "right" : "left"}, so what passed first is now farthest to the ${far}.`, `So the sharp edge is at the ${answer} end. The whole piece is 0.3 × ${slow} = ${num(C * slow)} m long.`],
      sense: "It is like a train that passes you. The engine comes first, and in a photo it is at the end toward which the train runs.",
      // Another way: build the snapshot from the record and look where neighbors differ most.
      proof: () => { const t0 = slow + 10, dir = toRight ? 1 : -1; let best = 0, where = 0; for (let x = -40; x < 40; x += 0.05) { const shot = (q: number) => record(t0 - (dir * q) / C); const d = Math.abs(shot(x + 0.05) - shot(x)); if (d > best) { best = d; where = x; } } const middle = (dir * C * (t0 - slow / 2)); return say(where < middle ? "left" : "right"); },
    };
  }
  const A = r.pick([20, 30, 40, 50, 60, 80, 100, 120]), shapes = [[`${A}/(1 + x²)`, (u: number) => A / (1 + u * u)], [`${A}/(1 + x⁴)`, (u: number) => A / (1 + u ** 4)], [`${A}/(2 + x²)`, (u: number) => A / (2 + u * u)], [`${A} x²/(1 + x⁴)`, (u: number) => (A * u * u) / (1 + u ** 4)]] as const;
  const [formula, f] = r.pick(shapes), t = 10 * r.int(1, 4), way = C * t, toRight = r.chance(0.6), u = r.pick([-3, -2, -1, 1, 2, 3]), x = toRight ? u + way : u - way, value = f(u), who = r.pick(["A pulse", "A flash", "A short radio pulse", "A radar pulse"]);
  if (x === 0 || Math.abs(x) > 14) return null;
  if (kind < 7) return {
    question: `${who} runs to the ${toRight ? "right" : "left"} through empty space. At time 0 the strength of its field at each place x along the way is E = ${formula} volts per meter, with x in meters. How large is the field at x = ${num(x)} m, ${t} billionths of a second later? Light goes 0.3 m in a billionth of a second.`,
    right: { value, why: `The shape has moved ${num(way)} m to the ${toRight ? "right" : "left"}. So at x = ${num(x)} there is now what was at ${num(x)} ${toRight ? "−" : "+"} ${num(way)} = ${num(u)} before: ${num(value)} V/m.` },
    wrong: [
      { value: f(toRight ? x + way : x - way), why: `You looked for the old value on the wrong side. The shape runs to the ${toRight ? "right" : "left"}, so what is at ${num(x)} now came from farther ${toRight ? "left" : "right"}.`, mistake: "lost-sign", work: [`${num(x)} ${toRight ? "+" : "−"} ${num(way)} = ${num(toRight ? x + way : x - way)}`, `E = ${num(f(toRight ? x + way : x - way))} V/m`] },
      { value: f(x), why: `That was the field at x = ${num(x)} at time 0. In the meantime the whole shape has moved on by ${num(way)} m.`, mistake: "one-part-only", work: [`x = ${num(x)} put in: ${num(f(x))} V/m`] },
      { value: f(way), why: `You put in the ${num(way)} m that light has gone, but not the place you are asked about. What counts is the place minus the way.`, mistake: "one-part-only", work: [`x = ${num(way)} put in: ${num(f(way))} V/m`] },
      { value: value / way, why: "You let it get weaker on the way. A flat wave slides along unchanged.", mistake: "every-field-fades", work: [`${num(value)} / ${num(way)} = ${num(value / way)} V/m`] },
    ],
    typed: { unit: "V/m", hint: `Where was the piece that is at x = ${num(x)} now, ${t} billionths of a second ago? Put that place into the formula.` },
    solution: [`In ${t} billionths of a second the shape slides 0.3 × ${t} = ${num(way)} m to the ${toRight ? "right" : "left"}, unchanged.`, `So E = f(x ${toRight ? "−" : "+"} c t). What is at ${num(x)} now was at ${num(x)} ${toRight ? "−" : "+"} ${num(way)} = ${num(u)} at time 0.`, `Put ${num(u)} in place of x in ${formula}. Its square is ${num(u * u)}${formula.includes("⁴") ? `, and its fourth power ${num(u ** 4)}` : ""}.`, `That gives ${num(value)} V/m.`],
    sense: toRight ? "A minus in f(x − c t) means running to the right. It feels odd at first, but it only says: look back to where it came from." : "A plus in f(x + c t) means running to the left. It feels odd at first, but it only says: look to the right, where it came from.",
    // Another way: a graph on squared paper, moved over cell by cell, 1 cm at a time.
    proof: () => { let paper = Array.from({ length: 6001 }, (_, i) => f((i - 3000) / 100)); const cells = Math.round(way * 100); for (let i = 0; i < cells; i += 100) paper = paper.map((_, j) => paper[toRight ? j - 100 : j + 100] ?? 0); return paper[Math.round(x * 100) + 3000]; },
  };
  const A2 = r.pick([10, 20, 30, 40, 50]), g = (v: number) => A2 / (1 + v * v), X = r.pick([-2, -1, 1, 2]), T = 10 * r.int(1, 2), W = C * T, one = A / (1 + (X - W) ** 2), two = g(X + W);
  if (Math.abs(two) < 0.08 * one || Math.abs(one) < 0.08 * two) return null;
  return {
    question: `In empty space the electric field along a line is E = ${A}/(1 + (x − c t)²) + ${A2}/(1 + (x + c t)²) volts per meter, with x in meters. How large is it at x = ${num(X)} m and t = ${T} billionths of a second? Light goes 0.3 m in a billionth of a second.`,
    right: { value: one + two, why: `c t = ${num(W)} m. The first part is at ${num(X - W)} from its crest and gives ${num(one)}, the second at ${num(X + W)} and gives ${num(two)}. They add up to ${num(one + two)} V/m.` },
    wrong: [
      { value: one, why: "That is only the pulse that runs to the right. The one running to the left is there too, and the fields add.", mistake: "one-part-only", work: [`${A}/(1 + ${num((X - W) ** 2)}) = ${num(one)} V/m`] },
      { value: two, why: "That is only the pulse that runs to the left. The one running to the right is there too, and the fields add.", mistake: "one-part-only", work: [`${A2}/(1 + ${num((X + W) ** 2)}) = ${num(two)} V/m`] },
      { value: A / (1 + (X + W) ** 2) + g(X - W), why: "The signs of c t went to the wrong pulses. A minus belongs to the one that runs to the right.", mistake: "lost-sign", work: [`${A}/(1 + ${num((X + W) ** 2)}) + ${A2}/(1 + ${num((X - W) ** 2)}) = ${num(A / (1 + (X + W) ** 2) + g(X - W))}`] },
      { value: (A + A2) / (1 + X * X), why: "That was the field at time 0. Since then both pulses have moved.", mistake: "one-part-only", work: [`${A + A2}/(1 + ${num(X * X)}) = ${num((A + A2) / (1 + X * X))}`] },
    ],
    typed: { unit: "V/m", hint: "Two pulses, one for each direction. Work out each one alone at this place and time, then add." },
    solution: [`First c t = 0.3 × ${T} = ${num(W)} m.`, `The pulse to the right: x − c t = ${num(X)} − ${num(W)} = ${num(X - W)}. That gives ${A}/(1 + ${num((X - W) ** 2)}) = ${num(one)} V/m.`, `The pulse to the left: x + c t = ${num(X)} + ${num(W)} = ${num(X + W)}. That gives ${A2}/(1 + ${num((X + W) ** 2)}) = ${num(two)} V/m.`, `The fields add: ${num(one)} + ${num(two)} = ${num(one + two)} V/m.`],
    sense: `At time 0 both crests lay on top of each other at x = 0. Now one is at ${num(W)} m and the other at −${num(W)} m, and at ${num(X)} m you are between them.`,
    proof: () => { const crestR = 0 + W, crestL = 0 - W, lens = (h: number, d: number) => h * Math.cos(Math.atan(d)) ** 2; return lens(A, X - crestR) + lens(A2, X - crestL); },
  };
}

/** The neighbors decide how the rate changes. */
function neighbors(r: Random, level: Level): Made | null {
  if (level === 1) {
    if (r.chance(0.65)) {
      const m = r.int(-9, 9), left = m + r.int(-9, 9), right = m + r.int(-9, 9), average = (left + right) / 2, up = average > m, rising = r.chance(0.5);
      if (Math.abs(average - m) < 1 || (left - m) * (right - m) < 0 && Math.abs(average - m) < 2) return null;
      const word = rising ? "rise" : "fall", faster = up === rising, say = (more: boolean) => `Its ${word} gets ${more ? "faster" : "slower"}`;
      const now = rising ? "rising" : "falling";
      return {
        question: `At one moment the field at a point in empty space is ${num(m)} V/m, and it is ${now}. A small step to the left it is ${num(left)} V/m, and the same step to the right ${num(right)} V/m. In the other directions it is even. What happens at the point?`,
        right: { text: say(faster), value: say(faster), why: `The neighbors have ${num(average)} V/m on average, ${up ? "more" : "less"} than the point. So it is pushed ${up ? "up" : "down"}, and as it is ${now}, that makes the ${word} ${faster ? "faster" : "slower"}.` },
        wrong: [
          faster
            ? { text: `Its ${word} goes on at the same rate`, value: "same", why: "That would be so if the neighbors had the same value on average. They do not, so they pull at the point.", mistake: "one-part-only" }
            : { text: `It is ${rising ? "falling" : "rising"}, because it is pushed ${up ? "up" : "down"}`, value: "turned", why: `It is pushed ${up ? "up" : "down"}, that is right. But a push changes the rate little by little. For now it is still ${now}.`, mistake: "push-is-not-motion" },
          { text: say(!faster), value: say(!faster), why: `The push goes toward the average of the neighbors, ${num(average)} V/m. That lies ${up ? "above" : "below"} ${num(m)} V/m, not ${up ? "below" : "above"} it.`, mistake: "lost-sign" },
        ],
        solution: [`Take the average of the neighbors: (${num(left)} ${plus(right)}) / 2 = ${num(average)} V/m.`, `That is ${up ? "above" : "below"} the ${num(m)} V/m of the point, so the point is pushed ${up ? "up" : "down"}.`, `The push changes the rate. The field is ${now}, so its ${word} gets ${faster ? "faster" : "slower"}.`],
        sense: `Whether the field itself is above or below zero does not matter. Only the neighbors count.`,
        // Another way: move a value with a steady push for a short time and compare its rate before and after.
        proof: () => { let rate = rising ? 1 : -1; const before = Math.abs(rate); for (let i = 0; i < 10; i++) rate += Math.sign(left - m + (right - m)) * 0.01; return say(Math.abs(rate) > before); },
      };
    }
    const m = r.int(1, 12), six = Array.from({ length: 6 }, () => m + r.int(-3, 9)), sum = six.reduce((a, b) => a + b, 0), average = sum / 6, above = average - m;
    if (!Number.isInteger(average) || above < 1 || six.some((q) => q < 0)) return null;
    return {
      question: `The field at a point is ${m} V/m. A small step away it is ${six[0]} to the left, ${six[1]} to the right, ${six[2]} in front, ${six[3]} behind, ${six[4]} above and ${six[5]} below, all in V/m. By how much does the average of the neighbors lie above the point?`,
      right: { value: above, why: `The six neighbors add up to ${sum}, so their average is ${average}. That is ${above} V/m above ${m}.` },
      wrong: [
        { value: average, why: `${average} V/m is the average itself. What pushes the point is how far it lies above the ${m} V/m of the point.`, mistake: "one-part-only", work: [`${sum} / 6 = ${average}`] },
        { value: (six[0] + six[1]) / 2 - m, why: "You used only the neighbors to the left and right. All three directions count, so all six neighbors do.", mistake: "one-part-only", work: [`(${six[0]} + ${six[1]}) / 2 − ${m} = ${num((six[0] + six[1]) / 2 - m)}`] },
        { value: Math.max(...six) - m, why: "That is only the largest neighbor. The others hold back.", mistake: "one-part-only", work: [`${Math.max(...six)} − ${m} = ${Math.max(...six) - m}`] },
      ],
      typed: { unit: "V/m", hint: "Six neighbors, two for each direction. Take their average first." },
      solution: [`Add the six neighbors: ${six.join(" + ")} = ${sum}.`, `Their average is ${sum} / 6 = ${average} V/m.`, `The point has ${m} V/m, so the average is ${average} − ${m} = ${above} V/m higher. The field at the point is pushed up.`],
      sense: "Twice this difference would push twice as hard. With no difference the rate would stay as it is.",
      proof: () => six.reduce((a, b) => a + (b - m), 0) / 6,
    };
  }
  if (level === 2) {
    const h = r.pick([0.1, 0.15, 0.3, 0.6]), k = round((C * C) / (h * h), 4), m = r.int(-8, 12), left = m + r.int(-8, 10), right = m + r.int(-8, 10), bend = left + right - 2 * m, push = k * bend;
    if (Math.abs(bend) < 2 || Math.abs(push) > 150) return null;
    const s1 = (m - left) / h, s2 = (right - m) / h, say = (n: number) => `${num(n)} V/m`, sq = (n: number) => (n < 0 ? `(${num(n)})` : num(n));
    return {
      question: `Along a line in empty space the field is ${num(left)} V/m, then ${num(m)} V/m, then ${num(right)} V/m, at three places ${h} m apart. In the other directions it is even. Count the rate of change of the field in V/m for each billionth of a second. By how much does this rate change at the middle place within one billionth of a second? Use ∂²E/∂t² = c² ∂²E/∂x². Light goes 0.3 m in a billionth of a second, so c² is 0.09 in these units.`,
      right: { text: say(push), value: push, why: `The slope goes from ${num(s1, 4)} to ${num(s2, 4)} V/m for each meter within ${h} m, so the bend is ${num(bend / (h * h))}. Times 0.09 that is ${num(push)}.` },
      wrong: [
        { text: say(-push), value: -push, why: `The sign is turned around. The neighbors are ${bend > 0 ? "higher" : "lower"} on average, so the middle is pushed ${bend > 0 ? "up" : "down"}.`, mistake: "lost-sign", work: [`0.09 × (2 × ${sq(m)} − ${sq(left)} − ${sq(right)}) / ${h}² = ${num(-push)}`] },
        { text: say((0.09 * (right - left)) / (2 * h)), value: (0.09 * (right - left)) / (2 * h), why: "You used the slope through the middle. A steady slope pushes nothing. One step is left: how does the slope change from the left side to the right side?", mistake: "one-part-only", work: [`(${num(right)} − ${sq(left)}) / ${num(2 * h)} = ${num((right - left) / (2 * h))}`, `Times 0.09: ${num((0.09 * (right - left)) / (2 * h))}`] },
        { text: say(k * m), value: k * m, why: `You used the size of the field in the middle, ${num(m)} V/m. The size does not push. Only the difference from the neighbors does.`, mistake: "size-for-change", work: [`0.09 × ${sq(m)} / ${h}² = ${num(k * m)}`] },
        { text: say(push / 2), value: push / 2, why: "You compared the middle with one average. But there are two neighbors, and each of them pulls.", mistake: "one-part-only", work: [`Average − middle = ${num(bend / 2)}`, `0.09 × ${sq(bend / 2)} / ${h}² = ${num(push / 2)}`] },
      ],
      solution: [`The slope on the left side is (${num(m)} − ${sq(left)}) / ${h} = ${num(s1, 4)}, and on the right side (${num(right)} − ${sq(m)}) / ${h} = ${num(s2, 4)} V/m for each meter.`, `The slope of the slope: (${num(s2, 4)} − ${s1 < 0 ? `(${num(s1, 4)})` : num(s1, 4)}) / ${h} = ${num(bend / (h * h))}.`, `Times c²: 0.09 × ${sq(round(bend / (h * h), 4))} = ${num(push)}.`, `So within a billionth of a second the rate of change goes ${push > 0 ? "up" : "down"} by ${num(Math.abs(push))}, counted in V/m for each billionth of a second.`],
      sense: `The average of the neighbors is ${num((left + right) / 2)} V/m, ${bend > 0 ? "above" : "below"} the ${num(m)} V/m in the middle. So the sign must be ${bend > 0 ? "plus" : "minus"}.`,
      // Another way: a smooth curve through the three points, taken as two equal halves that slide apart. Then only time is watched.
      proof: () => { const curve = (x: number) => m + ((right - left) / (2 * h)) * x + (bend / (2 * h * h)) * x * x, E = (t: number) => (curve(-C * t) + curve(C * t)) / 2, dt = 0.01; return (E(dt) - 2 * E(0) + E(-dt)) / (dt * dt); },
    };
  }
  if (r.chance(0.6)) {
    const m = r.int(-6, 9), before = m + r.not(-4, 4, [0]), left = m + r.int(-6, 9), right = m + r.int(-6, 9), next = left + right - before, average = (left + right) / 2, push = left + right - 2 * m, sq = (n: number) => (n < 0 ? `(${num(n)})` : num(n));
    if (Math.abs(push) < 2 || Math.abs(next) < 1) return null;
    const say = (n: number) => `${num(n)} V/m`;
    return {
      question: `A computer follows a flat wave in empty space, at places 0.3 m apart, once in every billionth of a second, the time light needs from place to place. At one place the field was ${num(before)} V/m a moment ago and is ${num(m)} V/m now. Its neighbors are now at ${num(left)} and ${num(right)} V/m. What will the field at this place be one moment later?`,
      right: { text: say(next), value: next, why: `Its rate was ${num(m - before)} for each moment. The neighbors change that by ${num(left)} ${plus(right)} − 2 × ${sq(m)} = ${num(push)}. So it goes on by ${num(m - before + push)} to ${num(next)} V/m.` },
      wrong: [
        { text: say(average), value: average, why: "You set the field to the average of its neighbors. The neighbors do not set it. They change how fast it moves, and it can shoot past them.", mistake: "push-is-not-motion", work: [`(${num(left)} ${plus(right)}) / 2 = ${num(average)}`] },
        { text: say(2 * m - before), value: 2 * m - before, why: "That is where it would go if it went on at the same rate. But the neighbors have changed the rate.", mistake: "one-part-only", work: [`${num(m)} ${plus(m - before)} = ${num(2 * m - before)}`] },
        { text: say(m + push), value: m + push, why: `You added the push as if the field had been at rest. It was already moving, by ${num(m - before)} in the last moment.`, mistake: "push-is-not-motion", work: [`${num(m)} ${plus(push)} = ${num(m + push)}`] },
      ],
      solution: [`Rate so far: from ${num(before)} to ${num(m)} V/m, so ${num(m - before)} in a moment.`, `The push: slope on the right minus slope on the left. In these steps c² × (moment)² / (distance)² = 1, so the rate changes by ${num(left)} ${plus(right)} − 2 × ${sq(m)} = ${num(push)}.`, `New rate: ${num(m - before)} ${plus(push)} = ${num(m - before + push)}.`, `New field: ${num(m)} ${plus(m - before + push)} = ${num(next)} V/m.`],
      sense: "This is how programs work out light in aerials and lenses, place by place and moment by moment. With just this step the result is even exact.",
      // Another way: take the field apart into a wave to the right and one to the left, and let each move on by one place.
      proof: () => { const f1 = 2.5, g0 = before - f1, f0 = left - g0, g2 = right - f1; return f0 + g2; },
    };
  }
  const m = r.int(1, 12), before = m + r.not(-4, 4, [0]), six = Array.from({ length: 6 }, () => m + r.int(-4, 8)), sum = six.reduce((a, b) => a + b, 0), push = (sum - 6 * m) / 4, next = 2 * m - before + push;
  if (Math.abs(push) < 1 || !Number.isInteger(push * 2) || next < 1 || before < 0 || six.some((q) => q < 0)) return null;
  return {
    question: `A computer follows light in empty space on a lattice of points 0.6 m apart, once in every billionth of a second. At one point the field was ${before} V/m a moment ago and is ${m} V/m now. Its six neighbors are now at ${six.slice(0, 5).join(", ")} and ${six[5]} V/m. What will the field at the point be one moment later, in V/m? In one moment light goes half the distance between points, so c² × (moment)² / (distance)² = 1/4.`,
    right: { value: next, why: `The rate so far is ${num(m - before)}. The neighbors change it by (${sum} − 6 × ${m}) / 4 = ${num(push)}. So the field goes on by ${num(m - before + push)} to ${num(next)} V/m.` },
    wrong: [
      { value: sum / 6, why: "You set the field to the average of its neighbors. They do not set it. They only change its rate.", mistake: "push-is-not-motion", work: [`${sum} / 6 = ${num(sum / 6)}`] },
      { value: m + push, why: `You left out that the field was already moving, by ${num(m - before)} in the last moment.`, mistake: "push-is-not-motion", work: [`${m} ${plus(push)} = ${num(m + push)}`] },
      { value: 2 * m - before, why: "That is where it would go at its old rate. The neighbors have changed the rate.", mistake: "one-part-only", work: [`${m} ${plus(m - before)} = ${num(2 * m - before)}`] },
      { value: next + 3 * push, why: "The factor 1/4 is missing. In one moment light gets only halfway to the neighbors, so they act less.", mistake: "one-part-only", work: [`${sum} − 6 × ${m} = ${num(4 * push)}`, `${m} ${plus(m - before)} ${plus(4 * push)} = ${num(next + 3 * push)}`] },
    ],
    typed: { unit: "V/m", hint: "New = now + old rate + change of the rate. The change of the rate is a quarter of (sum of the six neighbors − 6 × the point)." },
    solution: [`Rate so far: ${m} − ${before} = ${num(m - before)} V/m in a moment.`, `The six neighbors add up to ${sum}. Compared with 6 × ${m} = ${6 * m} that is ${num(sum - 6 * m)}.`, `A quarter of it changes the rate: ${num(sum - 6 * m)} / 4 = ${num(push)}. The new rate is ${num(m - before)} ${plus(push)} = ${num(m - before + push)}.`, `New field: ${m} ${plus(m - before + push)} = ${num(next)} V/m.`],
    sense: `The average of the neighbors is ${num(sum / 6)} V/m. ${push > 0 ? "It lies above the point, so the push is upward." : "It lies below the point, so the push is downward."} Where the field ends up also depends on how it was moving.`,
    // Another way: which new value makes (new − 2 × now + before) equal to the sum of the three bends?
    proof: () => solve((e) => { const bends = [0, 2, 4].reduce((a, i) => a + (six[i + 1] - m - (m - six[i])) / 0.36, 0); return e - 2 * m + before - 0.09 * bends; }, -500, 500),
  };
}

/** Round waves: field as 1/r, energy as 1/r². */
function roundWave(r: Random, level: Level): Made | null {
  if (level === 1) {
    const r1 = r.pick([20, 30, 40, 50, 100, 150, 200, 300, 500]), E1 = r.pick([0.2, 0.3, 0.5, 0.6, 0.8, 1, 1.2, 1.5, 2, 2.4, 3]), k = r.pick([1.5, 2, 2.5, 3, 4, 5, 6, 8, 10, 15, 20]), r2 = r1 * k, E2 = E1 / k, who = r.pick(["a radio transmitter", "a phone mast", "a radar", "a television mast", "an aerial on a roof"]);
    if (E1 * r1 > 400 || E1 * r1 < 8 || Math.abs(round(E2, 3) - E2) > 1e-9) return null;
    if (r.chance(0.5)) return {
      question: `${num(r1)} m from ${who} its wave has a field of ${num(E1)} V/m. The wave spreads out in all directions. How strong is the field at ${num(r2)} m?`,
      right: { value: E2, why: `${num(r2)} m is ${times(k)} as far, so the field is weaker by a factor of ${num(k)}: ${num(E1)} / ${num(k)} = ${num(E2)} V/m.` },
      wrong: [
        { value: E1 / (k * k), why: `You used the square of the distance. That is right for the energy on a square meter. The field itself falls as one over the distance.`, mistake: "field-or-energy", work: [`${num(E1)} / ${num(k)}² = ${num(E1 / (k * k))} V/m`] },
        { value: E1, why: "Only a flat wave keeps its field. This one has to fill a larger and larger ball.", mistake: "one-part-only", work: [`The field stays ${num(E1)} V/m.`] },
        { value: E1 * k, why: "You multiplied. Farther away the field must be weaker.", mistake: "upside-down", work: [`${num(E1)} × ${num(k)} = ${num(E1 * k)} V/m`] },
      ],
      typed: { unit: "V/m", hint: "The field of a round wave goes as 1/r. How many times farther is it?" },
      solution: [`How many times farther? ${num(r2)} / ${num(r1)} = ${num(k)}.`, `A round wave is f(r − c t)/r, so its field is weaker there by a factor of ${num(k)}.`, `${num(E1)} / ${num(k)} = ${num(E2)} V/m.`],
      sense: `Field times distance is the same at both places: ${num(E1)} × ${num(r1)} = ${num(E1 * r1)}, and ${num(E2)} × ${num(r2)} gives the same.`,
      // Another way: the same energy passes through every ball around the source.
      proof: () => { const all = E1 * E1 * 4 * Math.PI * r1 * r1; return Math.sqrt(all / (4 * Math.PI * r2 * r2)); },
    };
    return {
      question: `${num(r1)} m from ${who} its wave has a field of ${num(E1)} V/m. A receiver still works with ${num(E2)} V/m. How far from the transmitter may it be, in meters?`,
      right: { value: r2, why: `The field may get weaker by a factor of ${num(E1)} / ${num(E2)} = ${num(k)}, so you may go ${times(k)} as far: ${num(r2)} m.` },
      wrong: [
        { value: r1 * Math.sqrt(k), why: "You let the field fall with the square of the distance. That is the rule for the energy on a square meter.", mistake: "field-or-energy", work: [`√${num(k)} = ${num(Math.sqrt(k))}`, `${num(r1)} × ${num(Math.sqrt(k))} = ${num(r1 * Math.sqrt(k))} m`] },
        { value: r1 / k, why: "You divided. For a weaker field you have to go farther away, not closer.", mistake: "upside-down", work: [`${num(r1)} / ${num(k)} = ${num(r1 / k)} m`] },
        { value: r1 * k * k, why: "You squared the factor. Field and distance go one to one here: so many times farther, so many times weaker.", mistake: "field-or-energy", work: [`${num(r1)} × ${num(k)}² = ${num(r1 * k * k)} m`] },
      ],
      typed: { unit: "m", hint: "How many times weaker may the field get? In a round wave it falls as 1/r." },
      solution: [`How many times weaker? ${num(E1)} / ${num(E2)} = ${num(k)}.`, "In a round wave the field falls as one over the distance.", `So go ${times(k)} as far: ${num(k)} × ${num(r1)} = ${num(r2)} m.`],
      sense: "On the ground it is often less, because houses and hills take away a part of the wave.",
      proof: () => solve((x) => (E1 * r1) / x - E2, 0.1, 1e5),
    };
  }
  if (level === 2) {
    const kind = r.int(0, 2), k = r.pick([2, 3, 4, 5, 6, 8, 10]);
    if (kind === 0) {
      const [who, places, amounts, unit] = r.pick([["a bright lamp", [1, 2, 3], [0.2, 0.4, 0.5, 1], "W/m²"], ["a bonfire", [2, 3, 5], [100, 200, 400, 600], "W/m²"], ["a radio mast", [100, 200, 500], [0.2, 0.5, 0.9, 1.8], "mW/m²"], ["a camera flash", [1, 2], [0.4, 0.5, 0.8, 1.2], "J/m²"]] as const), r1 = r.pick(places), I = r.pick(amounts);
      return {
        question: `The waves of ${who} bring ${I} ${unit} at a distance of ${num(r1)} m. They spread evenly. How much do they bring on each square meter at ${num(r1 * k)} m?`,
        right: { value: I / (k * k), why: `At ${times(k)} the distance the same energy covers ${k}² = ${k * k} times the area: ${I} / ${k * k} = ${num(I / (k * k))} ${unit}.` },
        wrong: [
          { value: I / k, why: `That is how the field falls. Energy goes with the square of the field, so it falls with the square of the distance.`, mistake: "field-or-energy", work: [`${I} / ${k} = ${num(I / k)} ${unit}`] },
          { value: I, why: "The energy as a whole stays the same, but it is spread over a larger ball. Each square meter gets less.", mistake: "one-part-only", work: [`No energy is lost, so it stays ${I} ${unit}.`] },
          { value: I / k ** 4, why: "You squared twice. The square of the field already gives the square of the distance.", mistake: "field-or-energy", work: [`${I} / ${k * k}² = ${num(I / k ** 4)} ${unit}`] },
        ],
        typed: { unit, hint: "This is about energy, not about the field. How many times larger is the ball over which it is spread?" },
        solution: [`${num(r1 * k)} m is ${times(k)} as far.`, `The field is weaker there by a factor of ${k}. Energy goes with its square, so it is less by a factor of ${k}² = ${k * k}.`, `${I} / ${k * k} = ${num(I / (k * k))} ${unit}.`],
        sense: `The ball at ${num(r1 * k)} m has ${k * k} times the area of the ball at ${num(r1)} m. So the total is the same, as it must be.`,
        proof: () => { const ball = (q: number) => area((a) => 2 * Math.PI * q * q * Math.sin(a), 0, Math.PI, 400); return (I * ball(r1)) / ball(r1 * k); },
      };
    }
    if (kind === 1) {
      const r1 = r.pick([50, 100, 200, 300, 500]), E1 = r.pick([0.3, 0.5, 0.6, 1, 1.2, 1.5, 2]);
      if (E1 * r1 > 400) return null;
      return {
        question: `${num(r1)} m from a transmitter the field of its wave is ${E1} V/m. You move away until each square meter gets ${k * k} times less energy. How strong is the field there?`,
        right: { value: E1 / k, why: `Energy goes with the square of the field. ${k * k} times less energy means a field weaker by a factor of √${k * k} = ${k}: ${num(E1 / k)} V/m.` },
        wrong: [
          { value: E1 / (k * k), why: `You took the field ${k * k} times weaker, like the energy. But energy goes with the square of the field.`, mistake: "field-or-energy", work: [`${E1} / ${k * k} = ${num(E1 / (k * k))} V/m`] },
          { value: E1 * k, why: "You multiplied. With less energy the field must be weaker.", mistake: "upside-down", work: [`${E1} × ${k} = ${num(E1 * k)} V/m`] },
          { value: E1 / k ** 4, why: "You squared, where the root is needed. From the energy to the field you go by the square root.", mistake: "field-or-energy", work: [`${E1} / ${k * k}² = ${num(E1 / k ** 4)} V/m`] },
        ],
        typed: { unit: "V/m", hint: "Energy goes with the square of the field. So what does the field go with, seen from the energy?" },
        solution: ["The energy on a square meter goes with the square of the field.", `${k * k} times less energy: the field is weaker by a factor of √${k * k} = ${k}.`, `${E1} / ${k} = ${num(E1 / k)} V/m. You are then ${times(k)} as far away, at ${num(r1 * k)} m.`],
        sense: `Check it the other way: a field weaker by a factor of ${k} means energy less by a factor of ${k} × ${k} = ${k * k}.`,
        proof: () => solve((e) => 0.5 * 8.854e-12 * (E1 * E1 - k * k * e * e) * 1e12, 0, E1),
      };
    }
    const far = r.pick([2, 3, 4, 5, 6, 8, 12, 15, 20]), n = k * k;
    if (far * k > 80) return null;
    return {
      question: `A small transmitter can be received up to ${far} km away. Then it is replaced by one with ${n} times the power. How far does it reach now, in kilometers? The receiver needs the same field as before, and nothing stands in the way.`,
      right: { value: far * k, why: `${n} times the energy means √${n} = ${k}, so ${times(k)} the field at every place. The field falls as 1/r, so the same field is found ${times(k)} as far out.` },
      wrong: [
        { value: far * n, why: `You let the reach grow like the power. But ${n} times the energy is only ${times(k)} the field, because energy goes with the square.`, mistake: "field-or-energy", work: [`${far} × ${n} = ${num(far * n)} km`] },
        { value: far, why: "The field is stronger everywhere now, so the place where it is just enough lies farther out.", mistake: "one-part-only", work: ["The receiver is the same, so the reach is the same."] },
        { value: far * Math.sqrt(k), why: "You took the root twice. Once is for going from energy to field. From field to distance it goes one to one.", mistake: "field-or-energy", work: [`√${k} = ${num(Math.sqrt(k))}`, `${far} × ${num(Math.sqrt(k))} = ${num(far * Math.sqrt(k))} km`] },
      ],
      typed: { unit: "km", hint: "First find how many times stronger the field is at each place. Then use that the field falls as 1/r." },
      solution: [`The energy at each place is ${n} times as large.`, `Energy goes with the square of the field, so the field is √${n} = ${k} times as strong.`, `It falls as 1/r. So it is down to the old limit at ${times(k)} the old distance: ${k} × ${far} = ${far * k} km.`],
      sense: `That is a poor bargain: ${n} times the power for ${times(k)} the reach. A better aerial or a better receiver is often cheaper.`,
      proof: () => solve((x) => n / (4 * Math.PI * x * x) - 1 / (4 * Math.PI * far * far), 0.1, 1e5),
    };
  }
  if (r.chance(0.5)) {
    const r1 = r.pick([2, 3, 4, 5, 6, 10]), E1 = r.pick([1.2, 2, 3, 4, 5, 6, 8, 9]), t = 10 * r.int(1, 10), r2 = r1 + C * t, E2 = (E1 * r1) / r2, who = r.pick(["a small lamp that flashes", "a spark", "a tiny aerial", "a small radar"]);
    return {
      question: `A round pulse of light runs outward from ${who}. As its crest passes ${r1} m, its field is ${E1} V/m. How strong is the crest ${t} billionths of a second later? Light goes 0.3 m in a billionth of a second.`,
      right: { value: E2, why: `By then the crest is at ${r1} + ${num(C * t)} = ${num(r2)} m. Its field has fallen as 1/r: ${E1} × ${r1} / ${num(r2)} = ${num(E2)} V/m.` },
      wrong: [
        { value: (E1 * r1) / (C * t), why: `You used ${num(C * t)} m, the way since then. The crest was already ${r1} m out, so it is now at ${num(r2)} m.`, mistake: "one-part-only", work: [`${E1} × ${r1} / ${num(C * t)} = ${num((E1 * r1) / (C * t))} V/m`] },
        { value: E1 * (r1 / r2) ** 2, why: "You let the field fall with the square of the distance. That is the rule for the energy.", mistake: "field-or-energy", work: [`${E1} × (${r1} / ${num(r2)})² = ${num(E1 * (r1 / r2) ** 2)} V/m`] },
        { value: E1, why: "The shape slides on unchanged, that is right for r times the field. The field itself gets divided by r.", mistake: "one-part-only", work: [`f stays, so the field stays ${E1} V/m.`] },
      ],
      typed: { unit: "V/m", hint: "Where is the crest by then, counted from the source? Then use that the field times r stays the same." },
      solution: ["A round wave is f(r − c t)/r. The crest runs outward at speed c, and its field times r stays the same.", `In ${t} billionths of a second it runs 0.3 × ${t} = ${num(C * t)} m, from ${r1} m to ${num(r2)} m.`, `Field times r is ${E1} × ${r1} = ${num(E1 * r1)}.`, `So the field is now ${num(E1 * r1)} / ${num(r2)} = ${num(E2)} V/m.`],
      sense: `The pulse as a whole still carries all its energy. It only covers a ball with ${num(round((r2 / r1) ** 2))} times the area.`,
      // Another way: u = r ψ obeys the plain equation along a line. Let the crest run in small steps and thin it out as the ball grows.
      proof: () => { let at = r1, e = E1; const n = 20000, dr = (C * t) / n; for (let i = 0; i < n; i++) { const next = at + dr; e -= (e * dr) / (at + dr / 2); at = next; } return e; },
    };
  }
  const r1 = r.pick([4, 5, 6, 8, 10, 12]), gap = 3 * r.int(1, 4), r2 = r1 + gap, late = gap / C, E = r.some([1, 2, 3, 4, 5, 6, 7, 8, 9], 6), i = r.int(1, 3), start = 10 * r.int(2, 9), clock = E.map((_, j) => start + 10 * j), when = clock[i] + late, value = (E[i] * r1) / r2;
  const shown = i + late / 10 < 6 ? E[i + late / 10] : E[5];
  return {
    question: `${r1} m from a small source of round waves an instrument writes down the field every 10 billionths of a second. At times ${clock.slice(0, 5).join(", ")} and ${clock[5]} it shows ${E.slice(0, 5).join(", ")} and ${E[5]} V/m. What does a second instrument, ${r2} m from the source, show at time ${num(when)}? Light goes 0.3 m in a billionth of a second.`,
    right: { value, why: `The news needs ${gap} / 0.3 = ${num(late)} for the ${gap} m between them. So it is what the first one showed at time ${clock[i]}, ${E[i]} V/m, weaker by ${r1}/${r2}: ${num(value)} V/m.` },
    wrong: [
      { value: E[i], why: `The time is right: this passed the first instrument at ${clock[i]}. But a round wave gets weaker on the way, by ${r1}/${r2}.`, mistake: "one-part-only", work: [`At time ${clock[i]}: ${E[i]} V/m`] },
      { value: E[i] * (r1 / r2) ** 2, why: "You let the field fall with the square of the distance. That is the rule for the energy.", mistake: "field-or-energy", work: [`${E[i]} × (${r1}/${r2})² = ${num(E[i] * (r1 / r2) ** 2)} V/m`] },
      { value: (shown * r1) / r2, why: `You used a value that the first instrument showed later. The news needs ${num(late)} billionths of a second from one to the other, so look back by that much.`, mistake: "one-part-only", work: [`${shown} × ${r1}/${r2} = ${num((shown * r1) / r2)} V/m`] },
      { value: (E[i] * r2) / r1, why: "The fraction is upside down. Farther out the field must be weaker.", mistake: "upside-down", work: [`${E[i]} × ${r2}/${r1} = ${num((E[i] * r2) / r1)} V/m`] },
    ],
    typed: { unit: "V/m", hint: "Two steps. When did this piece of the wave pass the first instrument? And how much weaker is it at the second?" },
    solution: [`The second instrument is ${gap} m farther out. The wave needs ${gap} / 0.3 = ${num(late)} billionths of a second for that.`, `So what it shows at time ${num(when)} passed the first one at ${num(when)} − ${num(late)} = ${clock[i]}. There it was ${E[i]} V/m.`, `The field of a round wave falls as 1/r, so it is multiplied by ${r1}/${r2}.`, `${E[i]} × ${r1}/${r2} = ${num(value)} V/m.`],
    sense: "The second instrument draws the same curve as the first, only later and flatter.",
    // Another way: find the curve f from the first instrument, f(r − c t) = r × field, and put in the second place and time.
    proof: () => { const f = new Map(clock.map((t, j) => [Math.round((r1 - C * t) * 1000), r1 * E[j]])); return f.get(Math.round((r2 - C * when) * 1000))! / r2; },
  };
}

const ideas: Idea[] = [
  {
    id: "uneven-changes", name: "Uneven here, changing there",
    spot: "The question asks what keeps a wave going, why it does not die out where both fields are zero, or how fast one field changes because of the other.",
    teach: [
      "Stand in the sea up to your chest and let a wave roll by. When does the water climb fastest? Not when the crest is at your place. There it is highest, but for a moment it goes neither up nor down. It climbs fastest on the steep front, at middle height. How steep it is decides how fast it changes.",
      "The two fields do this to each other. Say that E is 100 V/m here and 130 V/m one meter farther on. That slope of 30 makes B change by 30 teslas in each second, so by a small 0.03 millionths of a tesla in a billionth of a second. If E were 1,000 V/m here and there, B would not change at all.",
      "The other way around it is the same: where B is steep, E changes. That is all a wave needs. Each field is steep somewhere, so the other one changes there, becomes steep in turn, and so on. No source and no stuff has a part in it.",
      "Mind the sign. Both rules have a minus: where E climbs along the way, B goes down. That is what makes the pattern run on instead of growing without end.",
    ],
    see: {
      demo: { plot: "emwave" },
      guess: "At time 0 both fields are zero at 3 m, and at 0.75 m both are at a crest. Pick these two places. Which of them will have changed more after half a billionth of a second? Guess, then move the time to 0.5 ns, and on to 2.5 ns.",
      saw: "After 0.5 ns the place that was at zero has already gone down to −0.31, while the crest has only sunk from 1 to 0.95. After 2.5 ns they have changed parts: at 3 m the field is at its lowest, and where the crest was it is zero. Zero was the liveliest place of all.",
    },
    plan: [
      "Write down the field that is known at two places, here and a step farther on.",
      "Slope: the difference divided by the distance. The size alone does nothing.",
      "Rate of change of B = −(slope of E). Rate of change of E = −c² × (slope of B).",
      "If the slope is zero, the other field stays as it is, however large this one may be.",
    ],
    say: {
      ask: "In a light wave there are places where neither field is there at all. Why does the wave not stop at those places?",
      points: ["It is not the size of a field that acts, but its slope", "At zero a wave crosses from one side to the other, so it is steepest there", "A steep E changes B, and a steep B changes E", "So a moment later both are there again"],
      model: "Because the laws do not ask how large a field is. They ask how uneven it is. Where the wave crosses zero, each field goes from one side to the other, and there it is steepest. A steep E makes B change, and a steep B makes E change, so that is the place where both change fastest. A moment later neither is zero any more, and the zero has moved on.",
    },
    step: "Each one feeds the other",
    before: { lesson: "maxwells-equations", what: "the four laws, and how a changing field makes the other one circle" },
    make: uneven,
  },
  {
    id: "across-the-way", name: "Only across, and in two ways",
    spot: "Which way do E, B and the wave point? What can two polarizations do together, in step or one of them late?",
    teach: [
      "Tie a rope to a tree and hold the other end. You can shake it up and down, or left and right, or along any slant. Every slant is only a bit of the first and a bit of the second. So there are two ways to shake, not three. Pushing along the rope sends nothing you could see.",
      "For light the third way is closed for a deeper reason. If the field along the way were 5 V/m here and 8 V/m a step farther on, more would flow out of the box in between than into it. That takes a charge in the box, and there is none. So the part along the way is even, and an even field is no wave.",
      "B has to be across as well, and at a right angle to E. The right hand tells to which side: fingers along E, curl them toward B, and the thumb shows where the wave goes. A wave to the north with E up has its B to the east.",
      "The two ways do not disturb each other. Treat each as a wave of its own, and put the two arrows together at the end, by Pythagoras. If one of them runs late, the two crests come at different moments, and the tip of the arrow goes around an ellipse or a circle.",
    ],
    see: {
      demo: { plot: "tippath" },
      guess: "At 0° the tip runs along a slanted line, at 90° it goes around in a circle, anticlockwise. Find another delay that gives a circle. Which way around will it go? And when is it a line again?",
      saw: "At 270° there is a circle too, but it goes around clockwise. At 180° and at 360° it is a line, slanted the other way at 180°. In between there are only ellipses. Two equal waves and one delay give all of this.",
    },
    plan: [
      "Mark the way of the wave. E and B have nothing along it.",
      "For directions use the right hand: fingers along E, curl toward B, thumb along the way.",
      "Split E into its two parts across the way, and treat each as a wave of its own.",
      "Is one of them late? Then work out both at the same moment.",
      "Put the two parts together at a right angle: square, add, take the root.",
    ],
    say: {
      ask: "Why are there just two kinds of polarization, when space has three directions?",
      points: ["A field along the way would have to be stronger here and weaker there", "Then field lines would begin or end in empty space, and that needs charges", "So only the two directions across the way are left", "Every slant is a mixture of these two"],
      model: "A light wave cannot shake along the way it goes. For that the field would have to be stronger at one place on the way than at the next, and field lines would begin in empty space, where no charge is. So only directions across the way are left, and that is a flat plane with two directions, say up and sideways. Any slant in it is a mixture of those two.",
    },
    step: "Never along the way",
    before: { lesson: "polarization", what: "what it means that light shakes one way or another, and how sunglasses use it" },
    make: sideways,
  },
  {
    id: "in-step", name: "B goes along with E",
    spot: "One field is known and the other is asked, or two waves run into each other and you want E, B or the energy where they overlap.",
    teach: [
      "Keep one pair in your head: 300 V/m goes with one millionth of a tesla. Half the E, half the B. In a wave that goes one way this holds at every place and at every moment, so the two curves have the same shape, the same crests and the same zeros.",
      "Now let a wave come from the other side. Its E may look just the same, but its B is turned around. So for the wave to the right write B = +E/c, and for the one to the left B = −E/c. It is a little like a sign on each wave that tells which way it runs.",
      "Let both meet, each with 60 V/m pointing up. E gives 60 + 60 = 120 V/m. B gives 0.2 − 0.2 = 0. Where did the energy go? It grows with the square. E is twice as large, so its energy is 4 times that of one wave's E. That is just what the four fields of the two waves had before. Nothing is missing, it has only moved into E for a moment.",
      "So B = E/c is a rule for one wave alone. As soon as two are there, work out each by itself and add at the end.",
    ],
    see: {
      demo: { plot: "twopulses" },
      guess: "Set the second pulse to half its size, 0.5. Stop the time at 13.5 ns, when both lie on top of each other. What will the electric field be there, and what the magnetic? Then let the time run on. Which pulse comes out on the right?",
      saw: "Electric 1.5, magnetic 0.5: the electric fields add, the magnetic ones subtract. Afterwards the large pulse is on the right and the small one on the left. If they had bounced, it would be the other way around.",
    },
    plan: [
      "How many waves are there, and which way does each one run?",
      "For each one: B = E/c. Give it a minus sign if it runs the other way.",
      "Add the electric fields with their signs, and the magnetic fields with theirs.",
      "For energy, square the sums. E and c B count alike.",
    ],
    say: {
      ask: "Two flashes meet, and for a moment there is no electric field at all. How do they know how to go on?",
      points: ["E is zero, but B is twice as large as in one flash", "All the energy is in B at that moment", "This B is uneven, so it makes E change at once", "The two waves only passed through each other"],
      model: "Only the electric field has cancelled. Their magnetic fields point the same way at that moment, so B is twice as strong, and all the energy sits there. And since that B is large in one place and small beside it, it makes E change at once. A moment later E is there again, and each flash goes on as if it had met nobody.",
    },
    step: "How big is B?",
    make: inStep,
  },
  {
    id: "sliding-shape", name: "A shape that slides, a record of the past",
    spot: "A source is switched, shaken or modulated, and you are asked what is where and when: the length of a wave, a snapshot, or the field at one place.",
    teach: [
      "Watch the belt at an airport on which the bags come out. It runs at one speed, whatever is on it. The bag that was put on first is farthest away. If the bags are put on more quickly, the belt does not go faster. The bags only lie closer together.",
      "Empty space is such a belt, and its speed is c: 0.3 m in a billionth of a second. The source puts its field on the belt, moment by moment. A source that runs for 10 billionths of a second makes a piece 3 m long. One that shakes 100 million times a second puts down crests that are 3 m apart.",
      "To know the field at a place, look back. Distance divided by c tells how old the news is. Then ask what the source was doing at that earlier moment. Or, if you know the field along the whole way at time 0, ask where the piece in front of you was at that time. That is what f(x − c t) means.",
      "And do not mix up two pictures. A snapshot shows places at one moment, and the newest is next to the source. A record shows one place over time, and the oldest comes first.",
    ],
    see: {
      demo: { plot: "sheetpulse" },
      guess: "Let the sheet run for 5 ns and set the time to 20 ns. Where will the slab be, and how thick? And which of its two edges was made when the sheet was switched on?",
      saw: "The slab on the right lies between 4.5 m and 6.0 m, so it is 1.5 m thick. Its outer edge, at 6 m, is the switching on. The inner edge is the switching off, which set out 5 ns later. The sheet has long been still, and nothing is left beside it.",
    },
    plan: [
      "Is it a snapshot, with places along the bottom, or a record at one place, with times?",
      "Work out how old the news is: distance divided by c.",
      "Go back by that time. What was the source doing then?",
      "A flat wave brings it unchanged. The frequency plays no part in the speed.",
    ],
    say: {
      ask: "Radio waves of 100 MHz and light have the same speed. How can that be, when light shakes millions of times faster?",
      points: ["The wave equation has only one speed in it, c", "Any shape slides along at that speed", "Shaking faster puts the crests closer together", "So light has much shorter waves, not faster ones"],
      model: "The speed is in the law, and nothing about the source is. Any shape at all slides along at c. If the source shakes faster, the next crest sets out sooner, when the last one has not got far yet. So the crests lie closer together. Light has crests less than a thousandth of a millimeter apart, and radio waves of 100 MHz three meters, but both run at the same speed.",
    },
    step: "Who draws the shape?",
    make: sliding,
  },
  {
    id: "neighbors-decide", name: "The neighbors push the rate",
    spot: "The field at a point and just around it is known, and the question is what the wave equation says will happen there.",
    teach: [
      "Imagine people standing in rows, each one tied to all neighbors by rubber bands, and able to move only up and down. If you stand lower than your neighbors do on average, the bands pull you up. If they are higher and lower by equal amounts, the pulls cancel. It does not matter how high you all stand above the ground.",
      "The field at a point feels its neighbors like that. Say it has 5 V/m, with 8 on the left and 6 on the right. Their average is 7, so it is pushed up. With 7 and 3 the average is 5, and there is no push.",
      "Now the step that is easily missed. A push does not move you at once. If you were on your way down, the bands first slow you, then stop you, and only then lift you. So keep three numbers apart: the value, the rate at which it changes now, and the push that changes this rate.",
      "The full rule for one line: the push is c² × (left + right − 2 × middle) / (step)². In space there are six neighbors in place of two. If you know the field and its rate everywhere, this rule gives you the next moment, and the next. That is how computers follow light.",
    ],
    see: {
      demo: { plot: "emwave" },
      guess: "At time 0 there is a crest at 0.75 m, and at 1.5 m the field is zero. Go forward to 0.5 ns and then to 1 ns, and write down the electric field at both places each time. Where does the rate of change grow, and where does it stay nearly the same?",
      saw: "At the crest: 1, then 0.95, then 0.81. It lost 0.05 in the first step and 0.14 in the second, so its rate grows quickly. The neighbors of a crest are both lower. At 1.5 m: 0, then 0.31, then 0.59. Nearly the same step each time, because there one neighbor is higher and the other lower.",
    },
    plan: [
      "Take the average of the neighbors, in every direction.",
      "Higher than the point: pushed up. Lower: pushed down. Equal: no push.",
      "Ask which way the field is moving now, and at what rate.",
      "The push changes this rate. It does not set the field, and it does not turn it around at once.",
    ],
    say: {
      ask: "If every point is pulled toward the average of its neighbors, why does the field not soon become even and lie still?",
      points: ["The pull changes the rate, not the field itself", "When the point reaches the average, the pull is gone but it is still moving", "So it shoots past, and is then pulled back", "That overshooting is the wave"],
      model: "It would if the neighbors set the field. But they only change how fast it moves. By the time a point has reached the average of its neighbors, the pull is zero, but the point is moving at full rate. So it shoots past them, and only then is it pulled back. This goes on without end, and the overshooting runs on from place to place. That is the wave.",
    },
    step: "In all directions",
    make: neighbors,
  },
  {
    id: "round-waves", name: "Round waves thin out as 1/r",
    spot: "A small source sends in all directions, and you are asked for the field, the energy or the reach at another distance.",
    teach: [
      "Paint a balloon with one can of paint, then blow it up to twice its width. The same paint has to cover 4 times the area, so it is a quarter as thick. The energy in a flash of light is like the paint. Its ball grows, and nothing is added.",
      "Now the step from energy to field. Energy goes with the field squared. A quarter of the energy means half the field, because half times half is a quarter. So at twice the distance the field is halved, and at ten times the distance it is a tenth. In a formula: f(r − c t)/r.",
      "This makes light reach so far. The field of a charge at rest falls as 1/r², and at 1,000 times the distance only a millionth is left. A wave still has a thousandth.",
      "A handy way to work: field times distance stays the same all along the way. A crest with 6 V/m at 10 m has 60 for this product, so at 30 m it has 2 V/m. When it gets there is a question of its own: 20 m farther at 0.3 m in a billionth of a second.",
    ],
    see: {
      demo: { plot: "roundwave" },
      guess: "At time 0 there is a crest at 3 m, where the outline is at 0.33. Move the time to 20 ns and follow this crest. Where will it be, and how high?",
      saw: "It is at 9 m, because it ran 6 m in 20 ns, and it touches the outline at 0.11. Three times as far out, a third of the height. The distance from crest to crest is still 3 m. Change the frequency, and the crests move together or apart, but the outline stays.",
    },
    plan: [
      "Is the field asked, or the energy on a square meter?",
      "How many times farther is it, counted from the source?",
      "Field: divide by that number. Energy: divide by its square.",
      "From energy to field take the root, from field to energy the square.",
      "If a time is given, first find where the crest is by then: distance at the start + c × time.",
    ],
    say: {
      ask: "Space probes far out beyond the planets can still be heard with big dishes on the Earth. Why does their wave get through, when the field of a charge would be lost?",
      points: ["The field of a wave falls as one over the distance", "The field of a charge at rest falls with the square of the distance", "Far away that makes an enormous difference", "The energy still falls with the square, so large dishes are needed"],
      model: "The field of a wave falls only as one over the distance. A thousand times as far, a thousandth of the field. The field of a charge at rest falls with the square, so there only a millionth would be left. The energy of the wave on each square meter does fall with the square, and that is why the dishes must be so large. But it never falls faster than that.",
    },
    step: "Round waves",
    before: { lesson: "electromagnetic-radiation", what: "why the field of light falls as one over the distance, and the field of a charge at rest faster" },
    make: roundWave,
  },
  {
    id: "outward-only", name: "The equation offers two, we take one", concept: true,
    spot: "The question is about waves that run inward, about film shown backward, or about why we leave a solution out.",
    teach: [
      "You want to fence a square garden of 25 square meters. The equation x² = 25 has two answers, 5 and −5. Both are right. You take 5, because you know something that the equation does not: a side of a garden is not less than zero. The equation offers, and you choose.",
      "The equation for round waves offers two as well. One runs outward and thins out, f(r − c t)/r. The other runs inward and grows, f(r + c t)/r. Both run at c, and both obey the law exactly. That must be so, for the law contains only a rate of a rate, and that stays the same if time runs backward. Minus times minus is plus.",
      "What we know, and the equation does not, is the story. First the lamp is switched on, then the light is there. A wave that comes in from all sides, before the lamp has done anything, would need a cause of its own: every bit of the walls shaking in just the right way.",
      "Such waves can really be made, if you go to the trouble. A curved mirror does it, or a ring of loudspeakers. So the incoming wave is not forbidden. It is only never there by itself.",
    ],
    see: {
      demo: { plot: "roundwave" },
      guess: "Set the time to 40 ns, and then pull it slowly back to 0. You are running the film backward. What do the crests do? Do you find a place where the graph shows something that a wave could not do?",
      saw: "The crests run inward, from 12 m to the source, and grow as they come closer. Nothing about it looks wrong: the same speed, the same outline 1/r. The curve alone cannot tell you which way the film should run. For that you must know what happened first.",
    },
    plan: [
      "Ask first: does it obey the wave equation? For f(r + c t)/r the answer is yes.",
      "Ask separately: what was there before? Did something make this wave?",
      "If the source is to be the cause, take the wave that leaves after it: t − r/c.",
      "If a wave does run inward, look for what arranged it, such as a mirror.",
    ],
    say: {
      ask: "You leave out a solution just because you do not like it. Is that not cheating?",
      points: ["Both solutions obey the equation", "An equation gives everything that is possible, not what has happened", "We know that nothing came in from outside before the lamp was on", "That is a fact from experience, and we say openly that we put it in"],
      model: "It would be cheating to say that the equation forbids it. It does not. The equation gives all waves that are possible in empty space. Which of them is there depends on what happened before. If I know that nothing came in from the walls and the lamp was the only cause, then only the outgoing wave fits. I put that in from experience, and I say so.",
    },
    step: "The one that never comes",
    make: fromCases({
      1: [
        (r) => {
          const [scene, back] = r.pick([["A camera flash goes off in a dark room", "Light comes from all the walls, shrinks to the flash and vanishes in it"], ["A pebble falls into a still pond", "Rings run inward, meet at one place, and a pebble jumps out"], ["A spark jumps in a dark hall", "Light runs inward from everywhere and ends in the spark"], ["A radio mast sends one short pulse", "A round wave comes in from far away and disappears into the mast"]] as const);
          return {
            question: `${scene}, and someone films it. The film is shown backward. ${back}. Which law of waves is broken in this film?`,
            right: ["None, because waves may run inward as well", "The laws of waves run equally well in both directions of time. The film shows something that is possible but never happens by itself."],
            wrong: [["The wave equation, because it allows only waves that run outward", "Put in f(r + c t)/r and see: it fits as well as the other one. The equation has both.", "forbidden-by-law"], ["The rule that nothing is faster than light", "In the film the wave runs inward at the same speed at which it ran outward before.", "forbidden-by-law"]],
            solution: ["Turn time around in the wave equation. A rate of change gets a minus sign.", "But in it stands the rate of the rate. It gets two minus signs, and they cancel.", "So with every wave its film shown backward is a solution too. No law of waves is broken."],
            sense: "Still, everyone in the room would laugh. We know from experience which of the two things happens.",
            because: "The backward film shows a wave of the form f(r + c t)/r, and its two sides of the wave equation come out equal, just as for the forward film.",
          };
        },
        (r) => {
          const who = r.pick(["a lamp", "a small aerial", "the middle of a room", "a small grain of dust", "a glowing bead"]), out = r.chance(0.6);
          return {
            question: `Which of these is a round wave that runs ${out ? "outward from" : "inward to"} ${who}?`,
            right: out ? ["f(r − c t)/r", "As t grows, r must grow too if r − c t is to stay the same. So the shape moves outward."] : ["f(r + c t)/r", "As t grows, r must shrink if r + c t is to stay the same. So the shape moves inward."],
            wrong: out ? [["f(r + c t)/r", "Follow a crest: r + c t stays the same, so while t grows, r shrinks. This one runs inward.", "lost-sign"], ["f(r − c t), without the 1/r", "That would be a flat wave with r in place of x. A round wave gets thinner as its ball grows.", "one-part-only"]] : [["f(r − c t)/r", "Follow a crest: r − c t stays the same, so while t grows, r grows. This one runs outward.", "lost-sign"], ["Neither, because an incoming wave is no solution", "It is one, and as good as the other. We leave it out only when nothing has sent such a wave.", "forbidden-by-law"]],
            solution: ["Follow one crest. It is where the thing in the brackets has a certain value.", out ? "Time goes on, so c t grows. For the difference r − c t to stay the same, r has to grow just as fast." : "Time goes on, so c t grows. For the sum r + c t to stay the same, r has to shrink just as fast.", `So the crest runs ${out ? "outward" : "inward"} at speed c.`, "The 1/r is there because the same energy covers a ball of another size."],
            sense: out ? "The minus sign feels like going back, but it says: farther out is earlier news." : "Near the center such a wave gets very strong, because its ball gets small.",
            because: out ? "Test it with numbers: a crest at r = 1 m at time 0 has the value 1 in the brackets, and when c t is 5 m it takes r = 6 m to give 1 again." : "Test it with numbers: a crest at r = 6 m at time 0 has the value 6 in the brackets, and when c t is 5 m it takes r = 1 m to give 6 again.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), what = r.pick(["a lamp that is switched on at noon", "an aerial that starts to send at noon", "a flash that goes off at noon"]);
          return {
            question: `${who} works out the waves of ${what}. The equation also gives ${who} a wave that is on its way to the center before noon. What should ${who} do with it?`,
            right: ["Leave it out, because nothing was there to send it", "The equation cannot know what was there before noon. So this choice comes from experience and not from the equation."],
            wrong: [["Look for the mistake, because a right equation cannot give a wrong wave", "There is no mistake. The equation gives every wave that is possible, and this one is possible.", "forbidden-by-law"], ["Keep half of each, because both are solutions", "Any mixture obeys the equation, that is true. But half of each would still have light arriving before noon.", "one-part-only"]],
            solution: ["The equation tells how waves run in empty space. It does not tell which waves are there.", "That is fixed by what happened before. Here, before noon, there was nothing.", "An incoming wave would have been there before noon, so it does not fit. Only the outgoing one is left."],
            sense: "It is like dropping the answer −5 for the side of a garden.",
            because: "If the room was dark all morning, the field and its rate of change were zero everywhere, and from zero the equation makes no incoming wave.",
          };
        },
        (r) => {
          const what = r.pick(["the wave equation", "the equation for light in empty space", "the equation for round waves"]);
          return {
            question: `Suppose that time ran backward. How would ${what} have to be changed?`,
            right: ["Not at all, because two minus signs cancel", "It contains the rate of the rate of change. Turning time around puts in one minus sign for each of the two rates."],
            wrong: [["The c would have to become −c", "Only c² stands in the equation, and (−c)² is the same as c². Nothing would change.", "lost-sign"], ["It would be wrong altogether, because waves only run outward", "That waves run outward is not in the equation. We put it in ourselves.", "forbidden-by-law"]],
            solution: ["Look at how time comes in: only as the second rate of change.", "A film run backward turns every rate around: what rose now falls.", "The rate of the rate turns around twice, and is as it was. So the equation stays the same."],
            sense: "The path of a thrown ball has this property too. Filmed backward it looks just as possible.",
            because: "Take any solution, say f(x − c t), and put −t in place of t. You get f(x + c t), which is a solution of the very same equation.",
          };
        },
      ],
      2: [
        (r) => {
          const [thing, how] = r.pick([["A curved mirror", "takes the light of the Sun and sends it to one point"], ["A ring of loudspeakers", "is timed so that all their sounds meet in the middle"], ["A satellite dish", "gathers a flat radio wave and sends it to the receiver in front of it"], ["The curved reflector of a solar cooker", "sends sunlight together at the pot"]] as const);
          return {
            question: `${thing} ${how}. So here is a wave that runs inward and gets stronger. Does that show that we were wrong to leave out the incoming wave of a lamp?`,
            right: ["No, because this wave has a cause that came before it", "In the case of the lamp there is none. We never said that such waves are impossible. We leave them out only when nothing has made them."],
            wrong: [["Yes, incoming waves should always be counted in", "Only if something has sent them. In a dark room with one lamp nothing has.", "one-part-only"], ["No, because this is not really a wave that runs inward", "It is one. It runs toward a point and gets stronger, just as the second solution says.", "forbidden-by-law"]],
            solution: ["Incoming waves obey the equation, so they can exist.", "Here something has arranged them: the shape or the timing makes all parts arrive together.", "Around a lamp in a dark room nothing does that. So there we leave the incoming wave out."],
            sense: "You need a carefully shaped mirror to do it. Bare walls never do it by chance.",
            because: "Cover the device with a cloth, and the incoming wave is gone, so it was made by the device and was not there by itself.",
          };
        },
        (r) => {
          const pool = r.pick(["the round basin of a fountain", "a round pan of water", "a round children's pool"]), thing = r.pick(["a drop falls", "a pea falls", "a marble drops"]);
          return {
            question: `In ${pool} ${thing} exactly into the middle. A ring runs outward, bounces off the rim and runs back to the middle. What does the ring on its way back show?`,
            right: ["That an inward wave obeys the laws, once something has made it", "Here the rim has made it. The rim was hit everywhere at the same moment, so it sends back a ring that is perfectly timed."],
            wrong: [["That the middle draws the ring back, because that is where it began", "The middle has no part in it any more. The rim turned the ring around, and then it ran by itself.", "needs-help"], ["That the laws of water are different from those of light, where no wave can run inward", "The simple wave equation is much the same for both, and it has incoming waves in both cases.", "forbidden-by-law"]],
            solution: ["The ring reaches the rim everywhere at once, because the drop fell in the middle.", "Each piece of the rim sends the water back. All pieces do so at the same moment.", "So a ring runs inward, just like the second solution, and gets higher as it shrinks."],
            sense: "Let the drop fall off to one side, and the ring comes back as a tangle. The timing is what matters.",
            because: "In a film shown backward the returning ring would look like the ring on its way out, which everybody accepts as a proper wave.",
          };
        },
        (r) => {
          const r1 = r.pick([10, 12, 20, 30]), k = r.pick([2, 4, 5]), who = r.pick(["A mirror sends", "A ring of aerials sends", "Someone manages to send"]);
          return {
            question: `${who} a round wave inward. At ${r1} m from the center its field has a certain strength. What about the field when the wave has shrunk to ${num(r1 / k)} m?`,
            right: [`It is ${times(k)} as strong`, "The 1/r works in this direction too. The same energy sits on a smaller and smaller ball."],
            wrong: [[`It is ${weaker(k)}, because waves get weaker on their way`, "They get weaker when they spread out. This one is drawing together.", "every-field-fades"], [`It is ${k * k} times as strong`, "That is how much more energy lands on each square meter. The field goes with the root of that.", "field-or-energy"]],
            solution: ["The incoming solution is f(r + c t)/r. It has the same 1/r.", `The distance has gone from ${r1} m to ${num(r1 / k)} m, ${SHARE[k]} of what it was.`, `So the field is ${times(k)} as strong, and the energy on each square meter ${k * k} times as large.`],
            sense: "That is how a burning glass works: harmless sunlight becomes hot at a point.",
            because: `The ball has ${k * k} times less area and must carry the same energy, so each square meter carries ${k * k} times as much, and the root of ${k * k} is ${k}.`,
          };
        },
        (r) => {
          const who = r.pick(PEOPLE);
          return {
            question: `${who} asks: "Where in Maxwell's equations does it say that light comes after the lamp is switched on?" What is the honest answer?`,
            right: ["Nowhere. We put it in ourselves, from experience", "We choose the waves that leave after their source has moved. The equations for fields run equally well both ways in time."],
            wrong: [["In the minus sign of ∇ × E = −(rate of change of B)", "Turn time around, and B turns around with it. Then the sign comes out right again, so it does not mark a direction of time.", "lost-sign"], ["In the wave equation, because c is positive", "Only c² stands in it. And both the wave outward and the wave inward fit.", "forbidden-by-law"]],
            solution: ["Look for something in the four laws that is different when time runs backward.", "There is nothing. Turn time and B around together, and all four are as before.", "So the rule that causes come first is something we add from what we see every day."],
            sense: "It is good to know which part of a result comes from the law and which part from us.",
            because: "Every solution has a twin that runs backward, so no line of the equations can prefer one of the two.",
          };
        },
      ],
      3: [
        (r) => {
          const who = r.pick(["A doctor", "A team of researchers", "An engineer"]), [target, there] = r.pick([["A kidney stone", "the kidney stone"], ["A small crack in a block of steel", "the crack"], ["A small glass bead", "the bead"]] as const);
          return {
            question: `${who} sends sound into a tangle of obstacles. ${target} in it sends back an echo. Hundreds of small devices all around, each a microphone and a loudspeaker in one, record it. Then each of them plays its record backward, last part first. What will happen?`,
            right: [`A wave runs inward and gathers at ${there}`, "The film run backward is a solution too. The devices around supply the exact timing that such a wave needs."],
            wrong: [["Nothing special, because a wave that runs inward is not a true solution", "It is a true solution. Usually nobody supplies the timing, but here the records do.", "forbidden-by-law"], ["The sound spreads out as before and gets weaker", "Each device alone would do that. All together, with the right timing, they add up to the old wave run backward.", "every-field-fades"]],
            solution: ["Sound obeys a wave equation like the one for light. With every solution its backward film is a solution as well.", "To start the backward film you need the right shaking all around at the right moments. The records are just that.", `So the wave retraces its way through the tangle and comes together at ${there}.`],
            sense: "This is really done with sound. It is called a time-reversal mirror, and it has been tried out for breaking kidney stones without a cut.",
            because: "At every device the sound and its changes are the same as in the backward film, and the equation then settles everything inside.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE);
          return {
            question: `${who} adds the two round solutions with opposite signs: [f(c t − r) − f(c t + r)]/r, with a smooth f. Close to the center the two nearly cancel, so the field stays finite there. What must sit at the center?`,
            right: ["Nothing. This wave only passes through the center", "It comes in through empty space and goes out again on the other side. Where the field is finite and smooth, the wave equation for empty space holds everywhere, also at the center."],
            wrong: [["A charge, because every round wave needs a source in the middle", "A wave that only runs outward does, because 1/r becomes endless there. In this mixture the endless parts cancel.", "needs-help"], ["This cannot exist, because of the incoming part", "The incoming part obeys the equation too. It only has to be sent from somewhere far away.", "forbidden-by-law"]],
            solution: ["Each part alone becomes endless at r = 0, and there something other than empty space would have to be.", "Take the difference and go close to the center. The two values of f become nearly equal, and their difference shrinks just as r does.", "Divided by r it stays finite. So the center is ordinary empty space.", "The story: a round wave comes in, crosses at the center, and what crossed goes out as the outgoing part."],
            sense: "The same happens on a round pool: a ring that runs inward piles up in the middle and then runs outward again, without anything in the middle.",
            because: "Try f(s) = s: the bracket is −2r, and divided by r it is −2 everywhere, a perfectly harmless value at the center too.",
          };
        },
        (r) => {
          const [thing, mess] = r.pick([["A cup falls and breaks", "the pieces fly together again"], ["A drop of ink spreads in water", "the ink gathers into a drop again"], ["A lamp sends light to the walls and warms them", "the walls cool down and send light into the lamp"], ["A stone splashes into a lake", "the waves come together and throw the stone out"]] as const);
          return {
            question: `${thing}. That ${mess} is never seen, although the basic laws of motion and of fields would allow it. What is the reason?`,
            right: ["It would need an exact start that nothing arranges", "A huge number of parts would have to move just right. Of all the ways in which the parts can be moving, hardly any one leads there. It is a matter of order and disorder."],
            wrong: [["A law that we have not found yet must forbid it", "The laws we know explain it well enough. It is not forbidden, only hopelessly unlikely.", "forbidden-by-law"], ["Energy would be created in it", "Count it up: in the backward film there is exactly as much energy at each moment as in the forward one.", "forbidden-by-law"]],
            solution: ["The basic laws run in both directions of time, so the backward film breaks none of them.", "But it needs a start in which every part moves in exactly the right way.", "By chance that does not happen. There are vastly more ways for things to be moving that lead to nothing of the kind.", "This is why we choose the outgoing wave: the incoming one needs just such a start."],
            sense: "You can see it with a pack of cards. Shuffling mixes a sorted pack, and never sorts a mixed one, though each single step could be undone.",
            because: "With only two or three parts the backward film does look normal. The one-way character appears only when there are very many.",
          };
        },
        (r) => {
          const km = r.pick([300, 600, 1500, 3000]), ms = km / 300;
          return {
            question: `An aerial changes its current at time 0. The equation also offers a wave that reaches the aerial exactly at time 0. Where was that wave ${num(ms)} ${ms === 1 ? "thousandth" : "thousandths"} of a second before?`,
            right: [`${num(km)} km away, all around the aerial`, "It runs at c, so it was that far out. It was running inward everywhere on a ball with this radius. Something at every point of the ball would have had to send it in time."],
            wrong: [["Nowhere, it begins at the aerial at time 0", "That describes the outgoing wave. The incoming one ends there at time 0.", "lost-sign"], ["Still inside the aerial", "Before time 0 the aerial has done nothing. What comes in comes from outside.", "needs-help"]],
            solution: ["The incoming wave is f(r + c t)/r. Its crest arrives at r = 0 when t = 0.", `Before that t is less than zero, so r = −c t is above zero: at ${num(ms)} ${ms === 1 ? "thousandth" : "thousandths"} of a second before, r is ${num(km)} km.`, "It must have been there on all sides at once, in perfect timing with an aerial that had not done anything yet.", "That is why we leave it out: it would know in advance what the aerial is going to do."],
            sense: "For the outgoing wave the story is natural. It is at the aerial first and on the large ball later.",
            because: "Run the outgoing wave backward in your mind: at the same time after the change it is on that very ball, moving outward.",
          };
        },
      ],
    }),
  },
  {
    id: "understood-not-pictured", name: "Understood, but not pictured", concept: true,
    spot: "The question is what a field really is, whether the arrows are there, or how one arrow can hold all the waves in a room.",
    teach: [
      "Look at a weather map with arrows for the wind. The arrows are ink. The wind is real, it takes your hat. An arrow is only a way to write down two facts at once, how strong and which way. With E and B it is the same: an arrow at a point says which way a charge there would be pushed, and how hard.",
      "But now two things are different. Behind the wind there is air. Behind the field there is nothing we could name, and nobody has ever found anything that is at rest when the field is zero.",
      "And ask a cyclist and a person on a bench about the wind at the same corner. In still air the one feels wind in the face, and the other none. So even the arrow for the wind depends on who asks. For the fields it goes further: walk past a charge at rest, and besides its E you find a B that was not there before.",
      "What stays the same for everybody? The equations, and what happens: whether a charge hits the screen, whether the lamp warms your hand. Hold on to that. It is enough to build phones and to predict what no one has seen yet.",
    ],
    plan: [
      "Ask what could be measured here: which way is a charge pushed, and how hard?",
      "Ask whether someone who moves past would find the same.",
      "At each point there is one E and one B. Many waves are in the way these two shake.",
      "The drawing may be wrong and the field still real: it carries energy.",
    ],
    say: {
      ask: "If nobody can picture an electric field, how can physicists say that they understand it?",
      points: ["To understand means to know what it does", "The equations give the right answer for each experiment", "Pictures help, but each of them fails somewhere", "The field is still real, because it carries energy and pushes charges"],
      model: "Understanding a thing does not mean having a photo of it in your head. It means knowing what it will do. For fields we know that exactly: tell me the charges and how they move, and I can work out what your phone receives. Arrows and lines help me to think, but each picture is wrong somewhere, for example for someone who moves past. The field itself is real. It warms my hand.",
    },
    step: "What do you picture?",
    make: fromCases({
      1: [
        (r) => {
          const n = r.pick([40, 60, 100, 200, 300]), place = r.pick(["your kitchen", "a classroom", "a railroad car", "an elevator with a glass wall"]);
          return {
            question: `The waves of ${n} radio stations, a lamp and several phones all pass through one point in ${place}. How many electric fields are there at this point?`,
            right: ["One, and all the waves are in its shaking", "It shakes in a complicated way. Fields add up. At each point and moment there is one arrow E, the sum of all."],
            wrong: [[`More than ${n}, one for each wave, side by side`, "For the calculation you may think of each wave by itself. But a charge at that point is pushed only one way at a time.", "picture-as-thing"], ["None, because so many waves cancel each other", "They have different directions, sizes and frequencies. The sum changes all the time and is hardly ever zero.", "bounce-off"]],
            solution: ["Put a single charge at the point. At each moment it is pushed in one direction with one strength.", "So there is one E, the sum of what all the waves bring.", "How this one arrow shakes in time holds all the stations at once."],
            sense: "Your eardrum does the same. It has one position at each moment, and in its shaking there is a whole orchestra.",
            because: "The laws only add, so the sum of many solutions is one solution, one field and not a crowd of them.",
          };
        },
        (r) => {
          const arrow = r.pick(["3 cm", "5 cm", "8 cm", "10 cm"]), E = r.pick([100, 200, 400, 500]);
          return {
            question: `In a drawing the electric field at a point is shown by an arrow ${arrow} long, with "${E} V/m" beside it. What is it in space that is really ${arrow} long there?`,
            right: ["Nothing. The length only stands for the strength", `The drawing says that a charge at the foot of the arrow is pushed with ${E} N for each coulomb. The arrow does not reach anywhere.`],
            wrong: [["The field, which reaches that far from the point", "The field at the other end of the arrow is another matter. It has an arrow of its own.", "picture-as-thing"], ["The part of a field line that lies at this point", "Field lines are an aid too. They show directions, and have no pieces with a length.", "picture-as-thing"]],
            solution: ["An arrow is a way to write down two facts: a direction and a strength.", `The strength is ${E} V/m, and the person who drew it chose how many centimeters should stand for that.`, "In space there is nothing of that length."],
            sense: "On a weather map an arrow of 1 cm may stand for a storm. Nobody would look for it in the sky.",
            because: "Draw the same field in another scale, and the arrow becomes twice as long, though nothing has changed in space.",
          };
        },
        (r) => {
          const [from, to] = r.pick([["the Sun", "your face"], ["a lamp", "your hand"], ["a stove across the room", "your cheek"], ["a far star", "the back of your eye"]] as const);
          return {
            question: `Someone says: "The electric field is only a trick for calculating. In truth there is nothing between ${from} and ${to}." What speaks most clearly against that?`,
            right: ["Energy is on its way between them for some time", "It has left the one and has not yet reached the other. In between it must be somewhere, and that is in the fields."],
            wrong: [["One can see the field lines with iron filings", "Filings show where a magnet pushes them. The lines themselves are only a drawing.", "picture-as-thing"], ["Space is filled with a fine substance that carries it", "People looked hard for such a substance and found none. The field does not need one.", "needs-help"]],
            solution: [`Light needs time from ${from} to ${to}.`, "During that time the source has already lost the energy, and at the other end nothing has arrived yet.", "If energy is never lost, it must be on the way in the fields. So the field is something real, even if no picture fits it."],
            sense: "Catch the light with a solar panel anywhere on its way, and you get the energy there.",
            because: `Switch the source off and ${to} is still warmed for a moment, by something that no longer has anything to do with the source.`,
          };
        },
        (r) => {
          const way = r.pick(["runs past it", "drives past it", "flies past it in a glider"]), who = r.pick(PEOPLE);
          return {
            question: `A charged ball lies still beside you, and you find an electric field and no magnetic one. ${who} ${way}. What does ${who} find at the same place and moment?`,
            right: ["An electric field and a weak magnetic one too", `For ${who} the ball is moving. A moving charge is a current, and around a current there is a magnetic field.`],
            wrong: [["Just the same as you, because the field is really there", "The field is real, but how it splits into E and B depends on who measures.", "picture-as-thing"], ["No field at all, because of the motion", "The ball still has its charge, and it still pushes on other charges.", "one-part-only"]],
            solution: ["For you the ball is at rest, so there is only E.", `For ${who} it moves the other way. That is a current, and it makes a B.`, "Same place, same moment, other arrows. So the arrows cannot be things that stand in space."],
            sense: "At such speeds the magnetic part is far too weak to notice. But in principle it is there.",
            because: "Both of you must use the same laws, and the law about currents gives a magnetic field to the one who sees the charge move.",
          };
        },
      ],
      2: [
        (r) => {
          const station = r.pick(["news", "music", "a football game"]), n = r.pick([30, 80, 150]);
          return {
            question: `At your aerial there is only one electric field, the sum of ${n} stations. How can your radio pick out the one with ${station}?`,
            right: ["Its circuit answers strongly to one frequency and hardly to the others", "Each station shakes the one field at its own frequency. A tuned circuit swings along with only one of them."],
            wrong: [["The arrows of the stations lie side by side, and the radio looks at one of them", "There are no separate arrows. There is one field, with all the frequencies in its shaking.", "picture-as-thing"], ["Only the strongest wave survives, and the others are lost", "Waves do not push each other away. All of them pass through at once, the weak ones too.", "bounce-off"]],
            solution: ["The field at the aerial is one arrow that shakes in a complicated way.", "This shaking is a sum of many simple ones, each with its own frequency.", "A circuit that is tuned to one frequency builds up its swing only for that part. That is the station you hear."],
            sense: "Sing one note into an open piano, and only the strings of that note answer.",
            because: "Turn the knob and another station comes, at the same place and with the same aerial, so all of them must have been in that one field.",
          };
        },
        (r) => {
          const jelly = r.pick(["a very stiff jelly", "a perfectly clear jelly", "a net of fine springs"]);
          return {
            question: `A friend pictures empty space as ${jelly} that shakes when light goes through. Where does this picture lead astray?`,
            right: ["A jelly has a state of rest, and space has none", "You could tell whether you move through a jelly. For space no one ever could. Light has the same speed for everyone who measures it. With a jelly it would depend on how you move through it."],
            wrong: [["Nowhere, light has to have something that shakes", "What shakes are the fields themselves. The equations need nothing beneath them.", "needs-help"], ["Only in that the jelly would have to be harder than steel", "If that were all, one could live with it. The trouble is deeper: a jelly rests somewhere, and space does not.", "picture-as-thing"]],
            solution: ["A picture is good as long as its consequences are true. So look for a consequence.", "If space were a jelly, you could be at rest in it or move through it.", "Light would then be faster for one who moves toward it through the jelly. This was looked for with great care, and it is not so."],
            sense: "The picture still helps to see why a shape slides along. You only have to know where to stop.",
            because: "Two friends who fly past each other both find the same speed for the same flash, and in a jelly at most one of them could be the one at rest.",
          };
        },
        (r) => {
          const [thing, wave] = r.pick([["A warm teapot", "waves some fifteen times longer than those of green light"], ["A sleeping cat", "waves some eighteen times longer than those of green light"], ["A warm blanket", "waves some eighteen times longer than those of green light"], ["A person in the dark", "waves some eighteen times longer than those of green light"]] as const);
          return {
            question: `${thing} is in a completely dark room. Your eyes see nothing. Is there electromagnetic radiation in the room?`,
            right: ["Yes, plenty, in waves that we cannot see", `Everything warm glows, here in ${wave}. Dark only means that nothing lies in the narrow band our eyes can take in.`],
            wrong: [["No, dark means that there are no waves", "Dark is a word about our eyes. A heat camera would show the thing glowing.", "picture-as-thing"], ["Only when a lamp shines on it", "Everything warm shakes its own charges. It needs no lamp for that.", "needs-help"]],
            solution: ["Our eyes answer to waves between about 0.4 and 0.7 thousandths of a millimeter.", "Anything warm sends waves, and at such temperatures they are much longer.", "They obey the same equation as visible light. Only the eye makes a difference."],
            sense: "Hold your palm close to something warm: you can feel the light that you cannot see.",
            because: "Cameras that take in these longer waves show such things brightly in complete darkness, without any lamp.",
          };
        },
        (r) => {
          const a = r.pick(PEOPLE.slice(0, 12)), b = r.pick(PEOPLE.slice(12));
          return {
            question: `${a} stands still and ${b} rushes past. They measure at the same place and moment. ${a} finds E and no B, ${b} finds a different E and also a B. Who is right?`,
            right: ["Both. Each has the right fields for a person who moves that way", "The equations hold for each of them, and both predict the same for what the charges do."],
            wrong: [[`${a}, because only someone at rest sees what is really there`, `At rest compared with what? ${b} can say just as well that ${a} is the one who moves.`, "picture-as-thing"], ["Neither, because one of the instruments must be broken", "Different readings are just what the laws demand here, because a charge at rest for one is a current for the other.", "picture-as-thing"]],
            solution: ["How the field splits into E and B depends on the motion of the one who measures.", "Both use the same four laws, and in both cases these fit their own readings.", "What both agree on are the events: where a charge flies, whether a lamp lights up."],
            sense: "Two people on opposite sides of a statue draw it differently, and both drawings are right.",
            because: "Work out the force on some charge from each set of fields, and both find that it flies to the same spot on the screen.",
          };
        },
      ],
      3: [
        (r) => {
          const who = r.pick(PEOPLE), far = r.pick(["4 years", "100 years", "2,000 years"]);
          return {
            question: `${who} wants to do without fields: "Charges push each other directly, only a bit later. An electron in the star shakes, and after ${far} an electron in my eye shakes. In between there is nothing." What problem does this idea run into first?`,
            right: ["For all that time the energy would be nowhere", "The star has lost it and the eye has not got it. Unless it sits in a field on the way, energy would vanish and come back."],
            wrong: [["One would then have to see the arrows on the way", "Nobody sees arrows in any case. The question is not what one sees but where the energy is.", "picture-as-thing"], ["Without a substance in between nothing can take time", "A delay needs no substance. Light takes time in perfectly empty space.", "needs-help"]],
            solution: [`The delay itself is right, light does need ${far}.`, "But follow the energy. It leaves the star at one moment and arrives much later.", "In between it must be stored somewhere, and something must also decide what arrives if a dust grain is on the way.", "The field does both. It has energy at each place, and it follows its own equation."],
            sense: "People have worked out theories without fields, and they can be made to agree in many cases. They become very complicated.",
            because: "Hold a mirror anywhere on the line halfway, long after the light left the star, and the light goes elsewhere, so something real was passing there.",
          };
        },
        (r) => {
          const frame = r.pick(["a fast train", "a spaceship", "an airplane"]), what = r.pick(["a compass needle beside a wire", "an electron near a magnet", "a small charge near a coil"]);
          return {
            question: `You and someone in ${frame} both describe ${what}. You disagree about E and about B. On which of these must you agree?`,
            right: ["On what happens, such as where a thing ends up and what it hits", "An event either takes place or it does not. No way of moving can change that."],
            wrong: [["On the size of E at least, because electricity comes first", "Neither field comes first. Both change when you change how you move.", "picture-as-thing"], ["On nothing at all, everything depends on the one who looks", "Then physics would be empty. The laws are the same for both of you, and so are the events.", "picture-as-thing"]],
            solution: ["The fields are two sides of one thing. How it splits depends on how you move.", "But the forces they give, together with the rest of the laws, lead both of you to the same events.", "So use the fields as tools, and trust what happens."],
            sense: "Two people may quarrel about left and right across a table. About whether the glass fell they will not.",
            because: "If the needle or the charge hits something and leaves a mark, the mark is there for everybody, whoever flies past.",
          };
        },
        (r) => {
          const name = r.pick(["fog", "a set of field lines", "a crowd of arrows", "a shaking jelly"]), who = r.pick(PEOPLE);
          return {
            question: `${who} says: "I picture the field as ${name}. I know it is not really like that. Should I give it up?"`,
            right: ["No, use it where it agrees with the equations", "Drop it where it does not. Every picture is right in some respects and wrong in others. The equations decide."],
            wrong: [["Yes, a wrong picture is worse than none", "Even experts use pictures to find their way. They only do not trust them beyond where they were tested.", "picture-as-thing"], ["No, if it helps then it must be how nature is", "Many pictures help, and they contradict each other. They cannot all be how nature is.", "picture-as-thing"]],
            solution: ["Ask what a picture is for. It should help you guess what will happen.", "Then check the guess with the equations or with an experiment.", "Where the two part, the picture has reached its end. It still served you up to there."],
            sense: "A flat map of the Earth is wrong too, and still it gets you across town.",
            because: "Physicists with quite different pictures in their heads get the same numbers, so the numbers cannot depend on the picture.",
          };
        },
        (r) => {
          const n = r.pick([2, 3, 5]);
          return {
            question: `Someone asks: "A light wave with ${times(n)} the field has arrows ${times(n)} as long. So does it need ${times(n)} as much room?" What is right?`,
            right: ["No, only the push on a charge gets stronger", `The wave takes up no more room to the sides. The arrow is ${times(n)} as long only on paper. In space a charge is pushed ${times(n)} as hard, at the same places as before.`],
            wrong: [[`Yes, its shaking reaches ${times(n)} as far to the side`, "Nothing moves to the side in the wave. What shakes is the strength of the push, not the place of something.", "picture-as-thing"], ["No, the arrows get closer together instead", "The distance from crest to crest depends on the frequency and not on the strength.", "picture-as-thing"]],
            solution: ["In a wave on a rope the rope itself moves to the side, and a stronger wave needs more room.", "In light nothing moves to the side. At each point only the field changes, in strength and in direction.", `So ${times(n)} the field means ${times(n)} the push on a charge at the same point, and ${n * n} times the energy.`],
            sense: "A strong laser beam goes through the same pinhole as a weak one of the same width.",
            because: "The wave equation contains E and its slopes only, and multiplying every value by the same number changes nothing about the places.",
          };
        },
      ],
    }),
  },
];

export const coach: LessonCoach = {
  lesson: "waves-in-space", mistakes, ideas,
  questions: {
    // After the source is switched off, what keeps the wave going?
    ogjbjy: {
      idea: "uneven-changes", level: 1, options: [{ mistake: "needs-help" }, null, { mistake: "needs-help" }],
      solution: ["Look at a place in the middle of the traveling slab. There is no charge there, no current and no stuff. There are only E and B.", "At the edges of the slab E is uneven. That makes B change there.", "B is uneven at the same edges, and that makes E change there.", "So each field builds up the other one, a little farther on each time. The source has no part in it any more."],
      sense: "Telescopes show explosions of stars that took place millions of years ago. The light needed nobody's help on the way.",
    },
    // In a light wave going north, which way can the electric field point?
    i2phrq: {
      idea: "across-the-way", level: 1, options: [null, { mistake: "along-the-way" }, { mistake: "along-the-way" }],
      solution: ["The wave goes north. Suppose that E had a part pointing north, stronger here and weaker a step farther on.", "Then more field would flow into the box between the two places than out of it. Field lines would end in the box, and that takes a charge.", "In empty space there is none. So the part along the way can only be even, and that is no wave.", "What is left are all directions across: east, west, up, down, and every slant between them."],
      sense: "Its magnetic field also lies across, at a right angle to E. If E points up, B points east.",
    },
    // Bright sunlight has an electric field that reaches about 870 volts per meter.
    zhgx8y: {
      idea: "in-step", level: 1,
      typed: [
        { value: 261000, why: "You multiplied by 300. From E to B you divide by c, because the magnetic number is always the tiny one.", mistake: "upside-down", work: ["870 × 300 = 261,000"] },
        { value: 0.345, why: "The numbers are the wrong way around. It is E divided by c, so 870 stands on top.", mistake: "upside-down", work: ["300 / 870 = 0.345"] },
        { value: 0, why: "E and B do not take turns in a wave that goes one way. When E is at its largest, B is too.", mistake: "take-turns", work: ["E is at its crest, so B is zero."] },
      ],
      solution: ["In a wave that goes one way, B has the same shape as E, and B = E/c.", "870 / (3 × 10⁸) = 2.9 × 10⁻⁶ T.", "A millionth of a tesla is 10⁻⁶ T, so that is 2.9 millionths of a tesla."],
      sense: "Remember the pair 300 V/m and one millionth of a tesla. 870 is almost three times 300, so almost 3 is right.",
    },
    // The current in a flat sheet is switched on at full strength, later turned down to half, and then off.
    "11qii6h": {
      idea: "sliding-shape", level: 2, options: [{ mistake: "every-field-fades" }, { mistake: "one-part-only", work: ["The current was on, so the slab is there, and all of it is alike."] }, null],
      solution: ["In a snapshot each place shows older news the farther it is from the sheet.", "The strong current came first, so its field set out first and has got farthest.", "The half-strong part set out later and lies closer to the sheet. A flat wave does not fade, so each part keeps its strength.", "The field is strongest on the right, in the outer part of the slab."],
      sense: "It is like a train that has left a station: the engine was first out, and it is farthest away.",
    },
    // In the graph there are places where E and B are both zero at the same moment.
    "19zs8k0": {
      idea: "uneven-changes", level: 2, options: [{ mistake: "needs-help" }, null, { mistake: "take-turns" }],
      solution: ["Look at one of these places. To the left the field points up, say, and to the right it points down.", "So the field is zero there, but it is as steep as it ever gets.", "The laws ask for the slope and not for the size. A steep E makes B change fast, and a steep B makes E change fast.", "A moment later both fields are there, and the zero has moved a little way on."],
      sense: "Follow a zero in the graph while time runs. It travels at c like everything else in the wave.",
    },
    // An aerial shakes charges at 150 MHz.
    "1w9mnih": {
      idea: "sliding-shape", level: 1,
      typed: [
        { value: 0.5, why: "The fraction is upside down. With more crests in each second they must lie closer together. If you divide by 300, a higher frequency puts them farther apart.", mistake: "upside-down", work: ["150 / 300 = 0.5"] },
        { value: 45000, why: "You multiplied. In one cycle the wave goes only a small part of what it covers in a second, so you have to divide by the frequency.", mistake: "upside-down", work: ["300 × 150 = 45,000"] },
        { value: 1, why: "That is the distance from a crest to the next trough. The next crest is another meter on.", mistake: "one-part-only", work: ["2 / 2 = 1 m"] },
      ],
      solution: ["In one second 150 million crests set out, and the first of them runs 300 million meters in that time.", "They share this distance evenly: 300 million / 150 million = 2 m.", "Or follow one cycle. It lasts 1/150 of a millionth of a second, and in that time a crest runs 2 m before the next one sets out."],
      sense: "Radio waves in this range are about as long as a person is tall. That is why aerials for them are a meter or so long.",
    },
    // Two equal pulses, one the upside-down copy of the other, meet head-on.
    "1uln8pp": {
      idea: "in-step", level: 2, options: [{ mistake: "bounce-off" }, { mistake: "size-for-change", work: ["E is zero, so there is nothing left."] }, null],
      solution: ["Write down both fields of each pulse. Going right: E up, B = +E/c. Going left: E down, and because it runs the other way, its B is turned around twice and points the same way as the first.", "At the moment of overlap the two E cancel. The two B add up to twice the size.", "All the energy is in B now: twice the field means four times the energy that one pulse had in its B, and that is all four parts together.", "This B is large in the middle and small beside it. Where B is uneven, E changes. So E grows again at once, and the two pulses come out."],
      sense: "On a swing at its lowest point there is no height left, but plenty of speed. In the same way nothing has been lost here.",
    },
    // At some moment the electric field at a point in empty space is zero, and the average of the field just around it is above zero.
    s3c0gl: {
      idea: "neighbors-decide", level: 2, options: [null, { mistake: "push-is-not-motion" }, { mistake: "size-for-change" }],
      solution: ["Read ∇²E as: average of the field all around, compared with the field at the point. Here the neighbors are higher, so it is above zero.", "The equation says that the second rate of change of E is c² times that. So the rate of change of E is growing.", "That is a push upward. It does not say whether the field is rising or falling at this moment.", "If it was falling, it now falls more slowly. If it was at rest or rising, it rises faster and faster."],
      sense: "It is the same with a ball that you throw up. The pull is downward all the time, on the way up as well as on the way down.",
    },
    // A friend says: "I see it now. At each point two real arrows stick out of space, E and B, like grass in a field."
    n7jxps: {
      idea: "understood-not-pictured", level: 2, options: [{ mistake: "picture-as-thing" }, { mistake: "picture-as-thing" }, null],
      solution: ["If the arrows were things like blades of grass, everybody would find the same ones at the same place.", "But put a charge at rest beside you. You find only E. Someone who runs past sees the charge moving, and finds a B too.", "So the arrows belong partly to the one who measures. They are a way to write down which way and how hard a charge is pushed.", "Still, something real is there, because it carries energy from the lamp to your skin. What all agree on are the equations and what happens."],
      sense: "With the wind it is similar. The cyclist and the person on the bench disagree about it, and both are right.",
    },
    // Close to a transmitter, at 100 m, the wave has a field of 0.6 V/m.
    "1gztb6a": {
      idea: "round-waves", level: 1,
      typed: [
        { value: 547.7, why: "You let the field fall with the square of the distance. That is the rule for the energy on a square meter. The field itself falls as 1/r.", mistake: "field-or-energy", work: ["0.6 / 0.02 = 30, and √30 = 5.48", "5.48 × 100 = 548 m"] },
        { value: 90000, why: "You squared the 30. Field and distance go one to one in a round wave: 30 times farther, 30 times weaker.", mistake: "field-or-energy", work: ["30² = 900", "900 × 100 = 90,000 m"] },
        { value: 30, why: "30 is how many times farther you may go. You started from 100 m, so multiply by that.", mistake: "one-part-only", work: ["0.6 / 0.02 = 30"] },
        { value: 3.33, why: "You divided the distance by 30. But the field gets weaker farther out, not closer in.", mistake: "upside-down", work: ["100 / 30 = 3.33 m"] },
      ],
      solution: ["The field may get 0.6 / 0.02 = 30 times weaker.", "A round wave is f(r − c t)/r, so its field falls as one over the distance.", "30 times weaker is 30 times farther: 30 × 100 = 3,000 m."],
      sense: "Check with the product of field and distance: 0.6 × 100 = 60, and 0.02 × 3,000 = 60 as well.",
    },
    // Why do we throw away the solution f(r + c t)/r when we work out the waves of a lamp?
    xb15x8: {
      idea: "outward-only", level: 2, options: [{ mistake: "forbidden-by-law" }, null, { mistake: "forbidden-by-law" }],
      solution: ["Test it. In the wave equation time comes in as a rate of a rate, so it makes no difference whether c t stands there with a plus or a minus. The solution is a good one.", "Follow a crest: r + c t stays the same, so as time goes on, r shrinks. The wave runs inward, at speed c.", "Then it was on its way to the lamp before the lamp did anything. Nothing in the room could have sent it with such perfect timing.", "So we leave it out because of what we know about the lamp, and not because of the equation."],
      sense: "With a curved mirror around the lamp there would be such a wave, and then we would have to keep it.",
    },
  },
};
