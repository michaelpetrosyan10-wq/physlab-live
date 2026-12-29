/** The coach for "Waves in empty space". */
import type { Random } from "../random";
import { area, fromCases, slope, solve } from "../tools";
import type { Idea, LessonCoach, Level, Made, Mistake } from "../types";
import { capital, num, PEOPLE, plus, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "needs-help", habit: "everyday", name: "Something must push or carry it",
    thinking: "Every wave you've ever met needed something. Water waves need water, sound needs air, and a rope goes still as soon as your hand stops shaking it. So it makes sense that light should need a source that keeps sending, or some stuff to carry it.",
    why: [
      "Clap your hands once in front of a big wall far away. By the time the echo comes back, your hands have long been still. So even sound doesn't need its source once it's on its way.",
      "Light goes one step further, because it doesn't need any stuff either. People fire laser flashes far shorter than a billionth of a second at mirrors on the Moon. For more than two seconds the flash is traveling through empty space, long after the laser has gone dark, and it comes back.",
    ],
    fix: "Ask what's there at this spot right now. If E or B is uneven there, Maxwell's two circling laws do the rest, with no source and no stuff.",
    always: "Once it's on its way, a wave needs only its own two fields.",
  },
  {
    id: "along-the-way", habit: "everyday", name: "Light shakes back and forth, like sound",
    thinking: "Sound pushes the air back and forth along its direction of travel. If you think of a wave as a push moving forward, then the field should point forward too.",
    why: [
      "Imagine an empty box in the path of the wave. Say the part of the field along the direction of travel is 5 V/m where it enters and 8 V/m where it leaves. Then 3 more come out than went in, so some of the field must have started inside. But field lines only start on charges, and the box is empty.",
      "So that part of the field has to be the same on both sides, and everywhere else too, and a perfectly even field isn't a wave. Polarized sunglasses show you the same thing: turn them, and the glare off a road gets brighter and dimmer. If light shook along its direction of travel, turning them couldn't make a difference.",
    ],
    fix: "Draw the direction of travel first. Then E, B and that direction are three arrows at right angles to each other, like the three edges that meet in the corner of a room.",
    always: "E, B and the direction of travel are like three edges in the corner of a room.",
  },
  {
    id: "take-turns", habit: "picture", name: "E and B take turns",
    thinking: "On a swing, height and speed take turns: one is biggest when the other is zero. Since E makes B and B makes E, it sounds like they should pass something back and forth in the same way.",
    why: [
      "Look at the rule. What makes B change is how uneven E is from place to place, not how big it is. A smooth wave is most uneven where it crosses zero, so that's where both fields change fastest. That's why they cross zero together and reach their crests together.",
      "Then think about the energy. Its flow goes as E times B. If one were zero whenever the other was at its crest, that product would switch sign four times in every cycle, and whatever flowed to you would flow right back. Sunlight could never warm your hand.",
    ],
    fix: "For a wave traveling one way, draw one curve for E and then the same curve for B, just divided by c. The crests line up, and so do the zeros.",
    always: "One direction, one shape: B is E/c at every place and moment.",
  },
  {
    id: "size-for-change", habit: "change", name: "Looked at the size, not the change",
    thinking: "Where a field is big, a lot seems to be going on, and where it's zero there seems to be nothing that could do anything. Most things in life work like that, so it's natural to go by how big the field is.",
    why: [
      "Stand in the ocean and let a wave roll past you. When the crest reaches you the water is at its highest, but for a moment it's hardly rising or falling. It climbs fastest on the steep front, halfway up.",
      "The laws work the same way. B changes where E here is different from E a step farther on. An E of 1,000 V/m that's the same everywhere changes nothing. An E that's zero here, but −50 on one side and +50 on the other, changes B quickly.",
    ],
    fix: "Never look at just one value. Look at the value a small step farther on too, and take the difference.",
    always: "Ask how uneven it is, not how big it is.",
  },
  {
    id: "bounce-off", habit: "everyday", name: "Waves bounce off each other",
    thinking: "When two balls roll into each other, they bounce or stick together. So two waves that meet should do something to each other too, and when they come out again, it looks exactly as if they had bounced.",
    why: [
      "Look across a room from corner to corner while a friend looks across between the other two corners. The two streams of light cross in the middle, and neither of you sees a blur.",
      "You can tell if the two pulses have different sizes. Send a big one from the left and a small one from the right. Afterward the big one is on the right, so it went straight through. In empty space fields only add, so neither pulse changes the other.",
    ],
    fix: "Follow each wave as if the other one weren't there. Where they overlap, add their fields. After that, each one goes on as before.",
    always: "In empty space, waves add while they overlap, and that's all they do.",
  },
  {
    id: "every-field-fades", habit: "limits", name: "Every field fades with distance",
    thinking: "Lamps look dimmer from far away, and the field of a charge gets weak quickly. So it seems like fading is just something every field does as it travels.",
    why: [
      "Fading comes from spreading out. The light of a lamp has to cover a bigger and bigger sphere. A plane wave goes straight ahead and covers the same area as before, so nothing gets thinner and nothing gets weaker.",
      "A laser beam comes very close to that. It's as bright on a wall 10 m away as on one 1 m away, and it only gets weaker when the beam itself gets wider.",
    ],
    fix: "Ask how the wave spreads. A plane wave keeps its field. A round wave gets weaker, because its sphere grows.",
    always: "Fading comes from spreading, and a plane wave doesn't spread.",
  },
  {
    id: "field-or-energy", habit: "scaling", name: "Mixed up field and energy",
    thinking: "A stronger field brings more energy, so the two seem to go up and down together. And you've probably heard many times that the light of a lamp falls off as the square of the distance.",
    why: [
      "That rule is about energy. At twice the distance the light covers 4 times the area, so each square meter gets a quarter of the energy. But energy goes as the square of the field, and half times half is a quarter. So the field itself is halved, not quartered.",
      "Think of square plots of land that all cost the same for each square meter. A plot at a quarter of the price has sides half as long, not a quarter as long.",
    ],
    fix: "First write down which one the question is about. The field, in V/m, falls as one over the distance. The energy on each square meter falls as one over the square of the distance.",
    always: "Twice as far: half the field, a quarter of the energy.",
  },
  {
    id: "snapshot-is-a-clock", habit: "reading", name: "Read a snapshot as if it showed time",
    thinking: "We read from left to right, and in most graphs time runs to the right. So the left end of the slab looks like its beginning, and in a graph with time along the bottom it would be.",
    why: [
      "Think of a train coming out of a tunnel. The engine came out first, so it's the farthest away, and the last car is right by the tunnel. In a photo, whatever came out most recently is closest to the tunnel.",
      "A snapshot of a wave shows places along the bottom, not times. For every meter farther from the source, you're looking at news that left about 3.3 billionths of a second earlier.",
    ],
    fix: "Check what's written along the bottom. If it's a place, ask when the piece of wave there left the source. To find out, divide its distance by c and go back that far from now.",
    always: "In a snapshot, farther from the source means sent earlier.",
  },
  {
    id: "push-is-not-motion", habit: "change", name: "Pushed up means going up",
    thinking: "When you push something upward, you expect it to go up. And if it starts from rest, that's exactly what happens.",
    why: [
      "Throw a ball up in the air. Gravity pulls it down from the moment it leaves your hand, and it still goes up for a while. The pull doesn't tell you which way the ball is moving, only which way its velocity is changing.",
      "The wave equation works like that. The neighbors decide how the field's rate of change is changing, not which way the field is going. A field that's falling fast can still be pushed up. Then it falls more slowly, and only later does it start to rise.",
    ],
    fix: "Keep three things apart: how big the field is, how fast it's changing right now, and which way that rate is being pushed. The equation only tells you about the last one.",
    always: "The neighbors push on the rate, not on the field itself.",
  },
  {
    id: "own-speed", habit: "names", name: "Let the source or frequency set the speed",
    thinking: "Something that shakes faster looks like it should travel faster, and a ball thrown forward from a moving car really does go faster. So a high-frequency wave, or one from a fast source, seems like it should get there sooner.",
    why: [
      "Listen to a band from the far side of a field. The high flute and the low drum play on the same beat, and you hear them together. If high notes traveled faster, music would fall apart with distance.",
      "There's only one speed in the wave equation, and that's c. The frequency isn't in there, and neither is the strength of the field or the speed of the source. Shaking faster only puts the crests closer together.",
    ],
    fix: "Use c for every wave in empty space. A higher frequency makes the wave shorter, not faster.",
    always: "Faster shaking makes shorter waves, never faster ones.",
  },
  {
    id: "upside-down", habit: "sums", name: "Used a rule upside down",
    thinking: "You had the right numbers and knew they belong together, but somewhere you multiplied instead of dividing, or the other way around. With unfamiliar units, nothing warns you when that happens.",
    why: [
      "Try an extreme case. Light covers 300 million meters in a second, so in more time it has to get farther. And crests that leave more often have to be closer together. If your calculation says the opposite, it's upside down.",
      "For the fields, remember one real pair: 300 V/m goes with one millionth of a tesla. The number for B is always the tiny one, so to get it you divide E by c.",
    ],
    fix: "Before you calculate, say the rule in words: more of this gives more, or less, of that. Then check that your answer does the same.",
    always: "Make one number huge and see if the answer moves the right way.",
  },
  {
    id: "lost-sign", habit: "direction", name: "Lost track of a direction",
    thinking: "You know how to get the sizes. What got lost is a direction: a minus sign, or the fact that the magnetic field flips when a wave travels the other way.",
    why: [
      "Hold your right hand with the fingers pointing up, so that they can curl to your left. Your thumb shows where the wave goes. Now point the thumb the opposite way while the fingers still point up. You have to turn your hand over, and now the fingers curl to your right.",
      "So two waves with the same E that travel in opposite directions have opposite B. If you give them both the same sign, you add up fields that really work against each other.",
    ],
    fix: "Before you put in any numbers, write B = +E/c for the wave going forward and B = −E/c for the one going back.",
    always: "Turn the wave around, and B flips with it.",
  },
  {
    id: "plain-adding", habit: "adding", name: "Added arrows like plain numbers",
    thinking: "You had two parts of one field, so you added or subtracted them the way you would with prices. For arrows along the same line, that works.",
    why: [
      "Walk 3 steps east and 4 steps north. You've taken 7 steps, but you're only 5 steps from where you started. Two parts of a field at a right angle combine the same way.",
      "And two waves that shake at a right angle can never cancel, no matter how you time them, because an arrow pointing sideways can't undo one pointing up.",
    ],
    fix: "Along the same line, add with signs. At a right angle, square both, add them and take the square root.",
    always: "At a right angle: square, add, take the root.",
  },
  {
    id: "forbidden-by-law", habit: "cause", name: "Never seen, so it must be forbidden",
    thinking: "If something never happens, it looks like there must be a law against it. And since we throw the incoming wave away ourselves, it's natural to look for the law it breaks.",
    why: [
      "Say you want a square garden of 25 square meters, so you solve x² = 25. You get 5 and −5, and both are correct solutions. You drop −5 because no garden has a side like that, not because the equation says no.",
      "It's the same with waves. Put f(r + c t)/r into the wave equation and it works just as well as the other one. It even travels at the same speed. The only thing it's missing is a cause that came before it.",
    ],
    fix: "Ask two separate questions. Does it obey the equation? And does it fit with what happened before? Only the second one rules out the incoming wave.",
    always: "The equation offers solutions, and what happened before chooses among them.",
  },
  {
    id: "picture-as-thing", habit: "picture", name: "Mistook the drawing for the real thing",
    thinking: "A clear drawing, or what your own eyes show you, is easy to trust. So it's natural to think that everything in it is really out there, the same for everybody, and that there's nothing else. And once you see that no arrows stick out of space, it's just as natural to throw out the field along with them.",
    why: [
      "Weather maps show the wind with arrows. Nobody expects to find arrows hanging over the town, but the wind is real enough to take your hat.",
      "And the arrow isn't even the same for everybody. On a calm day a cyclist feels wind in the face, while someone on a bench feels none. With E and B it goes deeper: they turn into each other when you move, and there's no air behind them that could be at rest.",
    ],
    fix: "Ask what you could measure: which way a charge gets pushed, and how hard. Hold on to that, even where you can't see anything. The rest of the drawing is just there to help you think.",
    always: "Trust what you can measure. The drawing only helps you think.",
  },
  {
    id: "one-part-only", habit: "part", name: "Left one piece out",
    thinking: "What you used is right, and you do need it. But the answer needs one more piece, like a second wave, the other neighbors, a travel time or a last step. It's easy to miss, because what you have already looks like an answer.",
    why: [
      "Say a package takes 3 days to arrive and was sent 2 days late. If you only count the 3 days, you'll be waiting at the door on the wrong day. You had both numbers, but you need them together.",
      "It's the same with fields. Everything that's there adds up, and a number you get halfway through often isn't the one the question asks for.",
    ],
    fix: "Before you answer, read the question once more and point at each number in it. Is there one you haven't used?",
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

const SENDERS = ["The wave from a radio tower", "A laser beam", "The light from a streetlight", "A radar pulse", "The signal from a satellite", "The light from a star", "The beam of a projector", "The signal from a phone"] as const;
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
        question: `${what}, the electric field at one moment climbs evenly from ${a} V/m to ${b} V/m over ${d} m along the direction of travel. How fast is the magnetic field changing there, in teslas per second? Just give the size. (A slope of one V/m for each meter goes with one tesla per second.)`,
        right: { value: rate, why: `The field climbs by ${gain} V/m over ${d} m. That's a slope of ${num(gain)} / ${d} = ${num(rate)} V/m for each meter, and B changes at exactly that rate.` },
        wrong: [
          { value: b / d, why: `You used the ${b} V/m at the far end. It doesn't matter how big E is, only how much it changes from place to place.`, mistake: "size-for-change", work: [`${b} / ${d} = ${num(b / d)}`] },
          { value: gain, why: `${gain} V/m is the whole climb, but it's spread over ${d} m, and the rule wants the climb for each meter.`, mistake: "one-part-only", work: [`${b} − ${a} = ${gain}`] },
          { value: gain * d, why: "You multiplied by the distance. But if you spread the same climb over a longer distance, the slope is gentler, so B should change more slowly.", mistake: "upside-down", work: [`${gain} × ${d} = ${num(gain * d)}`] },
        ],
        typed: { unit: "T/s", hint: "B changes as fast as E is steep. How much does E grow for each meter?" },
        solution: ["Where E is uneven, B has to change. Its rate of change is minus the slope of E along the direction of travel.", `E climbs by ${b} − ${a} = ${gain} V/m, over ${d} m.`, `So the slope is ${gain} / ${d} = ${num(rate)} V/m for each meter, and B changes by ${num(rate)} T each second.`],
        sense: `That sounds huge, but at the speed of light this slope rushes past you in ${num(d / C)} billionths of a second. In one billionth of a second B changes by only ${num(rate / 1000)} millionths of a tesla.`,
        // Another way: let the whole climb slide past at 3 × 10⁸ m/s and see how much B = E/c has changed by then.
        proof: () => gain / 3e8 / (d / 3e8),
      };
    }
    if (kind < 9) {
      const at = r.int(1, 2), start = 5 * r.int(0, 8), steps = [r.pick([5, 10]), r.pick([5, 10, 15]), r.pick([5, 10, 15]), r.pick([5, 10])], big = r.pick([35, 40, 45, 50, 60, 70]);
      steps[at] = big;
      const E = steps.reduce((list, s) => [...list, list.at(-1)! + s], [start]), gap = (i: number) => `Between ${i} m and ${i + 1} m`;
      return {
        question: `At one moment we measure the electric field of a wave at every meter along its direction of travel. At 0, 1, 2, 3 and 4 m it's ${E.slice(0, 4).join(", ")} and ${E[4]} V/m. Between which two places is the magnetic field changing fastest?`,
        right: { text: gap(at), value: gap(at), why: `There E goes from ${E[at]} to ${E[at + 1]} V/m, a step of ${big}. That's the steepest place, so B changes fastest there.` },
        wrong: [
          { text: gap(3), value: gap(3), why: `E is biggest there. But it's nearly the same on both sides, ${E[3]} and ${E[4]} V/m, so it only makes B change slowly.`, mistake: "size-for-change", work: [`${E[4]} V/m is the biggest value.`] },
          { text: gap(0), value: gap(0), why: "E is smallest there. But B doesn't wait for E to get small. It changes where E is steep.", mistake: "take-turns", work: ["Where E is small, it's B's turn."] },
        ],
        solution: ["The rate of change of B is minus the slope of E, so we're looking for the steepest place, not the biggest field.", `From meter to meter, E grows by ${steps.slice(0, 3).join(", ")} and ${steps[3]} V/m.`, `The biggest step is ${big}, between ${at} m and ${at + 1} m, so B changes fastest there.`],
        sense: "A water wave rolling past you does the same thing: the water climbs fastest on the steep front, not at the crest.",
        // Another way: let the pattern slide on by 1 cm at speed c, with B = E/c, and see where B has changed most.
        proof: () => {
          const field = (x: number) => { const i = Math.min(3, Math.max(0, Math.floor(x))); return E[i] + steps[i] * (x - i); };
          const change = [0, 1, 2, 3].map((i) => Math.abs(field(i + 0.5 - 0.01) - field(i + 0.5)) / 3e8);
          return gap(change.indexOf(Math.max(...change)));
        },
      };
    }
    const E = 10 * r.int(5, 60), room = r.pick(["for several meters around", "far to the left and to the right", "everywhere nearby"]);
    return {
      question: `Right now the electric field here is ${E} V/m, and it's exactly the same ${room}. What is it doing to the magnetic field here at this moment?`,
      right: { text: "Nothing, B stays as it is", value: 0, why: "An even E has no slope, and only a slope makes B change." },
      wrong: [
        { text: "It makes B grow, because E is strong", value: 1, why: `The ${E} V/m doesn't matter. What counts is the difference between E here and E a step farther on, and that's zero.`, mistake: "size-for-change" },
        { text: "It makes B shrink, because now it's E's turn", value: -1, why: "The two don't take turns. B changes where E is uneven, and here E is even.", mistake: "take-turns" },
      ],
      solution: ["The rate of change of B is minus the slope of E along the direction of travel.", "The field here is the same as it is right next to here, so its slope is zero.", "So E leaves B alone here, no matter how strong it is."],
      sense: "In the middle of a wide, level slab nothing changes. Everything happens at its two edges.",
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
        question: `Let x run along the direction of travel, E point along y and B along z. At one moment B is ${teslas(b1)} here and ${num(b2)} millionths at a place ${d} m farther on, changing evenly in between. How much does E change here in the next billionth of a second? (Because c² is so big, a slope of one millionth of a tesla for each meter changes E by 90 V/m in a billionth of a second.)`,
        right: { text: say(rate), value: rate, why: `The slope of B is ${num(step)} / ${d} = ${num(step / d)} for each meter. The rule has a minus sign, so E changes by −90 ${step < 0 ? `× (${num(step / d)})` : `× ${num(step / d)}`} = ${num(rate)} V/m.` },
        wrong: [
          { text: say(-rate), value: -rate, why: "The size is right. But the rule says slope of B = −(1/c²) × (rate of change of E), and the minus sign got lost.", mistake: "lost-sign", work: [`90 × ${step < 0 ? `(${num(step / d)})` : num(step / d)} = ${num(-rate)}`] },
          { text: say(-90 * b1), value: -90 * b1, why: `You used the size of B here, ${num(b1)}. But an even B leaves E alone, no matter how big it is. Only the difference counts.`, mistake: "size-for-change", work: [`−90 × ${num(b1)} = ${num(-90 * b1)}`] },
          { text: say(-90 * step), value: -90 * step, why: `You used the whole step of ${num(Math.abs(step))}, but it's spread over ${d} m.`, mistake: "one-part-only", work: [`−90 × ${step < 0 ? `(${num(step)})` : num(step)} = ${num(-90 * step)}`] },
        ],
        solution: ["It doesn't matter how big B is, only how it changes from place to place.", `Over ${d} m it goes from ${num(b1)} to ${num(b2)}, so its slope is ${num(step)} / ${d} = ${teslas(round(step / d, 6))} for each meter.`, "The law says: rate of change of E = −c² × slope of B.", `That gives −90 × ${step < 0 ? `(${num(step / d)})` : num(step / d)} = ${num(rate)} V/m in a billionth of a second.`],
        sense: `B gets ${step > 0 ? "bigger" : "smaller"} farther on, so E here goes ${step > 0 ? "down" : "up"}. For a wave moving forward that fits, because the ${step > 0 ? "smaller" : "bigger"} fields behind are about to arrive.`,
        // Another way: a wave going forward has E = c B. In a billionth of a second it moves on by 0.3 m, and what was behind is now here.
        proof: () => { const E = (x: number) => 300 * (b1 + (step / d) * x); return E(-C) - E(0); },
      };
    }
    const a = 10 * r.int(3, 30), slopeE = r.pick([20, 30, 40, 50, 60, 80, 100, 120]) * r.sign(), t = r.pick([0.5, 2, 3, 4, 5]), b = round(a + slopeE * d, 5), gain = (-slopeE * t) / 1000;
    if (b <= 0) return null;
    const say = (n: number) => teslas(n);
    return {
      question: `Let x run along the direction of travel, E point along y and B along z. For several meters around, E changes evenly along x: it's ${a} V/m here and ${num(b)} V/m at a place ${d} m farther on. How much does B change here in ${t === 1 ? "one billionth" : `${t} billionths`} of a second?`,
      right: { text: say(gain), value: gain, why: `The slope of E is ${num(slopeE)} V/m for each meter, so B changes by ${num(-slopeE)} T each second. In ${t} × 10⁻⁹ s that makes ${num(gain)} × 10⁻⁶ T.` },
      wrong: [
        { text: say(-gain), value: -gain, why: "The rule has a minus sign in it: where E climbs along the direction of travel, B goes down.", mistake: "lost-sign", work: [`${num(slopeE)} × ${t} × 10⁻⁹ = ${num(-gain)} × 10⁻⁶`] },
        { text: say((-a * t) / 1000), value: (-a * t) / 1000, why: `You worked with the ${a} V/m that E has here. But only its slope makes B change.`, mistake: "size-for-change", work: [`−${a} × ${t} × 10⁻⁹ = ${num((-a * t) / 1000)} × 10⁻⁶`] },
        { text: say((-slopeE * d * t) / 1000), value: (-slopeE * d * t) / 1000, why: `You used the whole difference of ${num(Math.abs(b - a))} V/m, but it's spread over ${d} m.`, mistake: "one-part-only", work: [`${num(b)} − ${a} = ${num(b - a)}`, `${num(a - b)} × ${t} × 10⁻⁹ = ${num(((a - b) * t) / 1000)} × 10⁻⁶`] },
      ],
      solution: [`E goes from ${a} to ${num(b)} V/m over ${d} m, so its slope is ${num(b - a)} / ${d} = ${num(slopeE)} V/m for each meter.`, "The rate of change of B is minus the slope of E.", `So B changes at ${num(-slopeE)} teslas per second.`, `In ${t} billionths of a second that gives ${num(-slopeE)} × ${t} × 10⁻⁹ = ${num(gain)} × 10⁻⁶ T.`],
      sense: `${Math.abs(slopeE)} teslas per second sounds enormous. But a billionth of a second is very short, and the change comes out far smaller than the Earth's field, which is about 50 millionths of a tesla.`,
      // Another way: the flux rule on a small upright rectangle, 1 m high and d wide. E added up around it is what the flux loses.
      proof: () => { const around = 1 * b - 1 * a, flux = -around * t * 1e-9; return (flux / (1 * d)) * 1e6; },
    };
  }
  if (r.chance(0.6)) {
    const f = r.pick([50, 60, 80, 90, 100, 120, 150, 200, 300]), E0 = r.pick([3, 6, 12, 15, 30, 45, 60, 90, 150, 300]), long = 300 / f, rate = (2 * Math.PI * E0) / long;
    return {
      question: `The electric field of a radio wave at ${f} MHz is a sine curve that reaches ${E0} V/m. At this moment E and B are both zero right where you're standing. How fast is B changing there, in teslas per second? (A sine curve crosses zero with a slope of 2π × height / wavelength.)`,
      right: { value: rate, why: `The wavelength is ${num(long)} m, so at zero the slope of E is 2π × ${E0} / ${num(long)} = ${num(rate)} V/m for each meter. B changes by that many teslas each second.` },
      wrong: [
        { value: 0, why: "Both fields are zero, but they're not standing still. A sine curve is steepest where it crosses zero, and a steep E makes B change fastest.", mistake: "size-for-change", work: ["E = 0, so there's nothing to change B."] },
        { value: E0 / long, why: "The 2π is missing. What you have is the height divided by the wavelength, and at zero the curve is over six times as steep as that.", mistake: "one-part-only", work: [`${E0} / ${num(long)} = ${num(E0 / long)}`] },
        { value: E0, why: `${E0} V/m is how big E gets at its crest. What counts here is how steep E is where it crosses zero, and for that you need the wavelength.`, mistake: "size-for-change", work: [`E reaches ${E0} V/m, so B changes by ${E0} T each second.`] },
      ],
      typed: { unit: "T/s", hint: "Find the wavelength first, then the slope of E where it crosses zero. B changes at that same rate." },
      solution: ["What makes B change is the slope of E, and a sine curve is steepest right where it crosses zero.", `The wavelength is 300 / ${f} = ${num(long)} m.`, `So the slope there is 2π × ${E0} / ${num(long)} = ${num(rate)} V/m for each meter.`, `B changes at the same rate: ${num(rate)} teslas per second.`],
      sense: `Even at its crest, B is only ${num(E0 / 0.3)} billionths of a tesla. At this rate it would get there in ${num(E0 / 0.3 / rate, 2)} billionths of a second, so the zero doesn't stop anything.`,
      // Another way: follow B itself, a sine curve in time, across its zero.
      proof: () => Math.abs(slope((t) => (E0 / 3e8) * Math.sin(2 * Math.PI * f * 1e6 * t), 0, 1e-13)),
    };
  }
  const s = r.pick([20, 30, 40, 50, 60, 80, 90, 120, 150]), t = r.pick([2, 3, 4, 5, 6, 8]), gain = (s * t) / 1000, say = (b: string, e: string) => `B is ${b}, and E is ${e}`;
  return {
    question: `Let x run along a line in empty space. Someone sets up an electric field that points along y, at a right angle to this line, and grows evenly by ${s} V/m for each meter along x, over a very long stretch. There's no magnetic field at all. Then everything is left alone. What do you find in the middle of the stretch ${t} billionths of a second later?`,
    right: { text: say(`${num(gain)} millionths of a tesla`, "unchanged"), value: say(`${num(gain)}`, "as it was"), why: `The slope of E makes B grow by ${s} T each second, equally everywhere. And since this B is the same everywhere, it has no slope, so it leaves E alone.` },
    wrong: [
      { text: "There's still no B, and E is unchanged", value: "still", why: "It's true that there was no B to begin with. But an uneven E makes B change right away, so B starts to grow from zero.", mistake: "size-for-change", work: ["B = 0, so nothing happens."] },
      { text: say(`${num(gain)} millionths of a tesla`, "smaller, because it gave some to B"), value: "gave", why: "It sounds fair, but E changes only where B is uneven. Here B grows equally everywhere.", mistake: "take-turns", work: ["What B gains, E has to lose."] },
      { text: say("E/c", "unchanged"), value: "one-way", why: "B = E/c belongs to a wave traveling one way. This setup started with no B at all, so it isn't that kind of wave.", mistake: "one-part-only", work: ["In a wave B = E/c."] },
    ],
    solution: ["Use the two rules one after the other.", `First, B changes at minus the slope of E. That's ${s} teslas per second in size, everywhere along the stretch.`, `After ${t} billionths of a second B is ${s} × ${t} × 10⁻⁹ = ${num(gain)} × 10⁻⁶ T, and equally big everywhere.`, "Second, E changes where B is uneven. This B is perfectly even, so E stays as it was until news arrives from the ends."],
    sense: "Sooner or later the ends of the stretch matter. From there, edges run inward at speed c, and behind them everything is different.",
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
      question: `${who} travels ${way} past you. Right now its electric field points ${e}. Which way does its magnetic field point?`,
      right: { text: capital(b), value: b, why: `Point the fingers of your right hand ${e} and curl them ${b}. Your thumb then points ${way}, the direction of travel.` },
      wrong: [
        { text: capital(against(b)), value: against(b), why: `Try it with your right hand: fingers ${e}, curled ${against(b)}. Your thumb points ${against(way)}, so that wave would be going the opposite way.`, mistake: "lost-sign" },
        { text: capital(way), value: way, why: `${capital(way)} is the direction of travel. Neither field can point along that line, because field lines would have to start in empty space.`, mistake: "along-the-way" },
        { text: capital(e), value: e, why: "That's where E points. The graph draws both fields on one page, but in space they're at a right angle.", mistake: "picture-as-thing" },
      ],
      solution: [`B is at a right angle to the direction of travel, so it can't point ${way} or ${against(way)}. It's also at a right angle to E, which rules out ${e} and ${against(e)}.`, `That leaves ${b} and ${against(b)}, and your right hand decides. Curl your fingers from E to B, and your thumb has to show the direction of travel.`, `With your fingers ${e}, curled ${b}, your thumb points ${way}. So B points ${b}.`],
      sense: "E, B and the direction of travel are like three edges in the corner of a room. If you know two of them, your hand gives you the third.",
      proof: () => magnetWay(way, e),
    };
    return {
      question: `You measure the fields of a wave as it passes. At one moment E points ${e} and B points ${b}. Which way is the wave going?`,
      right: { text: capital(way), value: way, why: `Point the fingers of your right hand ${e}, then curl them ${b}. Your thumb points ${way}.` },
      wrong: [
        { text: capital(against(way)), value: against(way), why: `You get that if you curl from B to E, or use your left hand. The rule goes from E to B with the right hand.`, mistake: "lost-sign" },
        { text: capital(e), value: e, why: "That's where E points. Light doesn't shake along its direction of travel. It shakes across it.", mistake: "along-the-way" },
        { text: capital(b), value: b, why: "That's where B points. Both fields are at right angles to the direction of travel, so the wave can't go along either one.", mistake: "along-the-way" },
      ],
      solution: [`Both fields are at right angles to the direction of travel, so the wave can't be moving along the line of E or the line of B.`, `Now use your right hand: point your fingers ${e}, then curl them ${b}.`, `Your thumb points ${way}, and that's where the wave is going.`],
      sense: "Half a cycle later, E and B both point the opposite way. Turn both around, and your thumb still shows the same direction.",
      proof: () => WAYS.find((w) => dot(ARROWS[w], ARROWS[e]) === 0 && magnetWay(w, e) === b)!,
    };
  }
  if (level === 2) {
    const [p, q, s] = r.pick(TRIPLES), k = r.pick([1, 2, 3, 5, 10]), a = p * k, b = q * k, all = s * k, way = r.pick(["north", "south", "east", "west"] as const), side = r.pick(acrossTo(way).filter((w) => !w.startsWith("straight"))), kind = r.int(0, 2), who = r.pick(STRONG);
    if (all > 300) return null;
    if (kind === 0) return {
      question: `${who} travels ${way}. At one moment its electric field has a part of ${a} V/m pointing ${side} and a part of ${b} V/m pointing straight up. How strong is the whole field at that moment?`,
      right: { value: all, why: `The two parts are at a right angle, so together they make √(${a}² + ${b}²) = ${all} V/m.` },
      wrong: [
        { value: a + b, why: "You added them as if they pointed the same way, but they're at a right angle.", mistake: "plain-adding", work: [`${a} + ${b} = ${a + b} V/m`] },
        { value: Math.max(a, b), why: "That's only the stronger of the two parts. The other one is there too.", mistake: "one-part-only", work: [`The stronger part: ${Math.max(a, b)} V/m`] },
        { value: Math.abs(a - b), why: "You subtracted one from the other. But an arrow pointing sideways can't cancel any of one pointing up.", mistake: "plain-adding", work: [`The difference is ${Math.abs(a - b)} V/m`] },
      ],
      typed: { unit: "V/m", hint: "Two arrows at a right angle are the short sides of a right triangle." },
      solution: [`Both directions, ${side} and straight up, are at right angles to the direction of travel, so both are allowed. This wave is a mixture of two polarizations.`, "The two parts are at a right angle, so we use the Pythagorean theorem.", `${a}² + ${b}² = ${num(all * all)}, and the square root is ${all} V/m.`],
      sense: `It should be more than ${Math.max(a, b)}, the bigger part, and less than ${a + b}, their plain sum.`,
      proof: () => { const t = Math.atan2(b, a); return a * Math.cos(t) + b * Math.sin(t); },
    };
    if (kind === 1) return {
      question: `${who} travels ${way}. At one moment its electric field is ${all} V/m strong and slanted between ${side} and straight up. The part pointing ${side} is ${a} V/m. How big is the part pointing straight up?`,
      right: { value: b, why: `The parts combine at a right angle: ${all}² − ${a}² = ${num(b * b)}, and the square root is ${b} V/m.` },
      wrong: [
        { value: all - a, why: "You subtracted the part from the whole, as you would with plain numbers. For arrows at a right angle you subtract the squares.", mistake: "plain-adding", work: [`${all} − ${a} = ${all - a} V/m`] },
        { value: b * b, why: `That's the square of the part you want. You still have to take the square root.`, mistake: "one-part-only", work: [`${all}² − ${a}² = ${num(b * b)}`] },
        { value: all, why: "That's the whole field along the slant. Only part of it points straight up.", mistake: "one-part-only", work: [`All ${all} V/m points up.`] },
      ],
      typed: { unit: "V/m", hint: "The whole field is the long side of a right triangle." },
      solution: [`There's no third part to look for, because the wave has no field along its direction of travel, ${way}.`, `So the two parts make up all of it: ${a}² + (upward part)² = ${all}².`, `The upward part squared is ${num(all * all)} − ${num(a * a)} = ${num(b * b)}, so it's ${b} V/m.`],
      sense: `A charge that can only move up and down would feel just these ${b} V/m. One that can only move ${side} and back would feel the ${a} V/m.`,
      proof: () => all * Math.sin(Math.acos(a / all)),
    };
    const upB = nameOf(cross(ARROWS[way], ARROWS["straight up"])), size = b / 300, say = (n: number, w: string) => `${teslas(n)}, ${w}`;
    return {
      question: `${who} travels ${way}. At one moment E has a part of ${a} V/m pointing ${side} and a part of ${b} V/m pointing straight up. Which magnetic field goes with the upward part alone? Use c = 300 million m/s.`,
      right: { text: say(size, upB), value: say(size, upB), why: `Its size is ${b} / 300 millionths of a tesla. Point the fingers of your right hand straight up, curl them ${upB}, and your thumb points ${way}.` },
      wrong: [
        { text: say(size, against(upB)), value: say(size, against(upB)), why: `The size is right. But if your fingers point straight up and curl ${against(upB)}, your thumb points ${against(way)}. That wave would be going the opposite way.`, mistake: "lost-sign" },
        { text: say(size, "straight up"), value: say(size, "straight up"), why: "The graph draws E and B on one page. In space, each polarization has its B at a right angle to its E.", mistake: "picture-as-thing" },
        { text: say(all / 300, upB), value: say(all / 300, upB), why: "You used the whole field. But each of the two parts is a wave of its own, with its own B.", mistake: "one-part-only", work: [`${all} / 300 = ${num(all / 300)}`] },
      ],
      solution: ["The two polarizations don't affect each other, so we can take the upward part as if it were a wave by itself.", `Size: B = E/c = ${b} / (300 × 10⁶) = ${teslas(size)}.`, `Direction: B is at a right angle to E and to the direction of travel, so it points ${side} or ${against(side)}. Your right hand picks ${upB}.`],
      sense: `The other part, ${a} V/m pointing ${side}, has its own B, which points straight up or straight down.`,
      proof: () => { const E = solve((x) => x - b, 0, 1000); return say(E / 3e8 * 1e6, magnetWay(way, "straight up")); },
    };
  }
  const a = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 20]), b = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 20]), who = r.pick(["Two light waves of exactly the same color", "Two radio waves of the same frequency", "Two waves of the same frequency"]);
  if (r.chance(0.55)) {
    const d = r.pick([30, 45, 60, 120, 135, 150]), second = b * Math.cos((d * Math.PI) / 180), all = Math.hypot(a, second);
    return {
      question: `${who} travel in the same direction. One shakes up and down and reaches ${a} V/m. The other shakes left and right, reaches ${b} V/m, and runs ${d}° late, where 360° is a full cycle. How strong is the whole electric field when the first one is at its crest?`,
      right: { value: all, why: `The first one has ${a} V/m. At that moment the second has ${b} × cos ${d}° = ${num(second)} V/m. At a right angle they combine to ${num(all)} V/m.` },
      wrong: [
        { value: Math.hypot(a, b), why: `That would be right if both reached their crests together. But the second one is ${d}° late, so it isn't at its crest now.`, mistake: "one-part-only", work: [`√(${a}² + ${b}²) = ${num(Math.hypot(a, b))} V/m`] },
        { value: a + Math.abs(second), why: "You added the two sizes. But the waves shake at a right angle, so you need the Pythagorean theorem.", mistake: "plain-adding", work: [`${a} + ${num(Math.abs(second))} = ${num(a + Math.abs(second))} V/m`] },
        { value: a, why: "That's the first wave alone. The second one isn't zero at this moment.", mistake: "one-part-only", work: [`At its crest: ${a} V/m`] },
      ],
      typed: { unit: "V/m", hint: "When a wave is some number of degrees from its crest, the cosine of that angle tells you what fraction of the crest it has. Then combine the two parts at a right angle." },
      solution: [`At this moment the up-and-down part is at its crest, ${a} V/m.`, `The other part is ${d}° from its own crest, so it has ${b} × cos ${d}° = ${num(second)} V/m.${second < 0 ? " The minus sign means it points to the other side." : ""}`, "The two are at a right angle, and neither one affects the other.", `√(${a}² + ${num(Math.abs(second))}²) = ${num(all)} V/m.`],
      sense: `It's between ${a} V/m, the first part alone, and ${num(Math.hypot(a, b))} V/m, which you'd get if the two were in step.`,
      // Another way: run a clock through the cycle and read the tip of the arrow when the first part is largest.
      proof: () => { let best = [-1, 0]; for (let i = 0; i < 3600; i++) { const t = (i * Math.PI) / 1800, up = a * Math.sin(t), side = b * Math.sin(t - (d * Math.PI) / 180); if (up > best[0]) best = [up, side]; } return Math.hypot(best[0], best[1]); },
    };
  }
  if (Math.abs(a - b) < 1 || a > 4 * b || b > 4 * a) return null;
  const least = r.chance(0.5), value = least ? Math.min(a, b) : Math.max(a, b);
  return {
    question: `${who} travel in the same direction. One shakes up and down and reaches ${a} V/m, the other shakes left and right and reaches ${b} V/m. The second one runs exactly a quarter of a cycle late. What's the ${least ? "smallest" : "largest"} strength the whole electric field ever has?`,
    right: { value, why: `When they're a quarter of a cycle apart, one part is zero just as the other is at its crest. The tip of the arrow traces an ellipse, and its ${least ? "nearest" : "farthest"} point is ${value} V/m from the center.` },
    wrong: [
      ...(least ? [{ value: 0, why: "Each part does pass through zero, but never both at once. When one is zero, the other is at its crest.", mistake: "one-part-only", work: ["Every wave passes through zero."] }] : [{ value: a + b, why: "They never reach their crests together, and even if they did, two arrows at a right angle don't add like plain numbers.", mistake: "plain-adding", work: [`${a} + ${b} = ${a + b} V/m`] }]),
      { value: Math.hypot(a, b), why: "For that, both crests would have to come at the same moment. A quarter of a cycle apart, one is zero when the other is at its crest.", mistake: "one-part-only", work: [`√(${a}² + ${b}²) = ${num(Math.hypot(a, b))} V/m`] },
      { value: Math.abs(a - b), why: "You subtracted them. But arrows at a right angle can't cancel each other, not even partly.", mistake: "plain-adding", work: [`The difference is ${Math.abs(a - b)} V/m`] },
    ],
    typed: { unit: "V/m", hint: "When one part is at its crest, how big is the other one? Follow the tip of the arrow through a full cycle." },
    solution: ["Follow the tip of the arrow. A quarter of a cycle late means that when the first part is at its crest, the second is zero, and the other way around.", `So at one moment the field is ${a} V/m, straight up, and a quarter of a cycle later it's ${b} V/m, to the side.`, "In between, the tip runs along an ellipse. It's never closer to the center than the smaller of the two, and never farther out than the larger.", `So the ${least ? "smallest" : "largest"} strength is ${value} V/m.`],
    sense: least ? "The arrow never disappears. It turns around like the hand of a clock that gets longer and shorter." : "If the two parts were equal, the ellipse would be a circle, and the strength would never change.",
    proof: () => { const all = Array.from({ length: 4000 }, (_, i) => { const t = (i * Math.PI) / 2000; return Math.hypot(a * Math.cos(t), b * Math.sin(t)); }); return least ? Math.min(...all) : Math.max(...all); },
  };
}

/** B goes along with E, also where two waves cross. */
function inStep(r: Random, level: Level): Made | null {
  if (level === 1) {
    const [story, list] = r.pick([["Bright sunlight", [600, 700, 800, 900]], ["The light of a strong flashlight nearby", [60, 90, 120, 150]], ["The wave from a phone half a meter away", [3, 4.5, 6, 9]], ["The wave from a radio tower a few hundred meters away", [0.5, 1, 1.5, 2, 3]], ["A laser pointer", [450, 500, 750]], ["A radar beam at an airport", [200, 250, 300, 400]], ["The wave a few meters from a small transmitter", [6, 9, 12, 15]], ["A strong laser in a workshop", [30000, 45000, 60000, 90000]]] as const);
    const E = r.pick(list), small = E < 60, unit = small ? "billionths of a tesla" : "millionths of a tesla", per = small ? C : 300, B = E / per;
    if (r.chance(0.6)) return {
      question: `${story} has an electric field that reaches ${num(E)} V/m. How big is its magnetic field at the same place and moment, in ${unit}? Use c = 3 × 10⁸ m/s.`,
      right: { value: B, why: `B = E/c = ${num(E)} / (3 × 10⁸) = ${num(E / 3e8)} T, which is ${teslas(B, small ? "billionth" : "millionth")}.` },
      wrong: [
        { value: E * per, why: "You multiplied by c. But the number for B is always the tiny one, so you have to divide E.", mistake: "upside-down", work: [`${num(E)} × ${per} = ${num(E * per)}`] },
        { value: 0, why: "In a wave traveling one way, E and B don't take turns. When E is at its crest, so is B.", mistake: "take-turns", work: ["E is at its biggest, so B must be zero."] },
        { value: per / E, why: "The fraction is upside down. A stronger E has to go with a stronger B.", mistake: "upside-down", work: [`${per} / ${num(E)} = ${num(per / E)}`] },
      ],
      typed: { unit, hint: "B is E divided by c. Then count how many " + unit + " that is." },
      solution: ["In a wave traveling one way, B has the same shape as E and is E/c everywhere.", `${num(E)} / (3 × 10⁸) = ${num(E / 3e8)} T.`, `That's ${teslas(B, small ? "billionth" : "millionth")}.`],
      sense: `The Earth's field is about 50 millionths of a tesla. ${(E / 300) < 50 ? "So this is far too weak to move a compass, and a compass couldn't follow such a fast wiggle anyway." : "This one is stronger, but no compass could follow such a fast wiggle."}`,
      // Another way: let the front of the wave cross a loop 1 m high. E around the loop is what its flux gains in a second.
      proof: () => { const areaInOneSecond = 1 * 3e8; return ((E * 1) / areaInOneSecond) * (small ? 1e9 : 1e6); },
    };
    const b = small ? r.pick([2, 5, 10, 20, 30, 50, 80]) : r.pick([0.2, 0.4, 0.5, 0.8, 1.5, 2, 3, 4]), e = b * per;
    return {
      question: `A coil picks up ${r.pick(small ? ["a radio wave", "the wave from a nearby transmitter", "a passing wave"] : ["the pulse of a strong radar", "a strong pulse of radio waves", "the beam of a large radio dish"])} and shows that its magnetic field reaches ${b} ${unit}. How strong is its electric field at the same moment, in volts per meter? Use c = 3 × 10⁸ m/s.`,
      right: { value: e, why: `E = c B = 3 × 10⁸ × ${num(b * (small ? 1e-9 : 1e-6))} = ${num(e)} V/m.` },
      wrong: [
        { value: b / per, why: "You divided by c, which takes you from E to B. To get from B to E you multiply.", mistake: "upside-down", work: [`${b} / ${per} = ${num(b / per)}`] },
        { value: 0, why: "In a wave traveling one way, E and B reach their crests together.", mistake: "take-turns", work: ["B is at its biggest, so E must be zero."] },
        { value: per / b, why: "The fraction is upside down. A stronger B has to go with a stronger E.", mistake: "upside-down", work: [`${per} / ${b} = ${num(per / b)}`] },
      ],
      typed: { unit: "V/m", hint: "E is c times B. Write B in teslas first." },
      solution: [`${teslas(b, small ? "billionth" : "millionth")} is ${num(b * (small ? 1e-9 : 1e-6))} T.`, `In a wave traveling one way, E = c B = 3 × 10⁸ × ${num(b * (small ? 1e-9 : 1e-6))} = ${num(e)} V/m.`],
      sense: `Here's a pair worth remembering: 300 V/m goes with one millionth of a tesla.`,
      proof: () => solve((x) => x / 3e8 - b * (small ? 1e-9 : 1e-6), 0, 1e6),
    };
  }
  const e1 = 30 * r.int(1, 10), e2 = 30 * r.int(1, 10), same = r.chance(0.5), E = e1 + (same ? e2 : -e2), cB = e1 - (same ? e2 : -e2), what = r.pick(["Two radar pulses", "Two pulses of radio waves", "Two short flashes", "Two pulses from two antennas"]);
  if (level === 2) {
    if (e1 === e2) return null;
    if (r.chance(0.25)) return {
      question: `${what} run toward each other in empty space. The one from the left has ${e1} V/m and the one from the right has ${e2} V/m. They meet and overlap for a moment. What do you find a little later?`,
      right: { text: `${e1} V/m moving on to the right, and ${e2} V/m to the left`, value: `${e1}>`, why: "In empty space the fields only add. Once the overlap is over, each pulse is exactly what it was and keeps going." },
      wrong: [
        { text: `${e2} V/m moving to the right, and ${e1} V/m to the left`, value: "bounced", why: "That would be bouncing, with each pulse sent back where it came from. But fields pass through each other, and with different sizes you can see it.", mistake: "bounce-off", work: ["They hit each other and turn back."] },
        { text: `Two pulses of ${(e1 + e2) / 2} V/m, because they shared their fields`, value: "shared", why: "They added up while they overlapped, but nothing was handed over. Each one travels on as if it were alone.", mistake: "bounce-off", work: [`(${e1} + ${e2}) / 2 = ${(e1 + e2) / 2}`] },
        { text: `The same two pulses, but both weaker`, value: "weaker", why: "Plane waves don't get weaker as they travel, and passing through each other doesn't cost them anything.", mistake: "every-field-fades" },
      ],
      solution: ["Fields only add, so if each pulse alone is a solution, both together are one too.", "While they overlap, you measure the sum. It's one field at each place, but it's still made of the two pulses.", `Once the overlap is over, the pulse with ${e1} V/m goes on to the right as before, and the one with ${e2} V/m to the left.`],
      sense: "Two conversations can cross in the same room, and every voice still arrives as it was.",
      // Another way: march both fields forward with the two rules on a line of places, then look where the large pulse is.
      proof: () => { const [left, right] = march(e1, e2); return Math.abs(right - e1) < 0.05 * e1 && Math.abs(left - e2) < 0.05 * e2 ? `${e1}>` : "bounced"; },
    };
    const value = Math.abs(cB) / 300;
    return {
      question: `${what} meet head-on. The one moving right has an electric field of ${e1} V/m pointing up, and the one moving left has ${e2} V/m pointing ${same ? "up as well" : "down"}. How big is the magnetic field when they're exactly on top of each other, in millionths of a tesla?`,
      right: { value, why: same ? `The two electric fields point the same way, but the pulses travel in opposite directions, so their magnetic fields are opposite: (${e1} − ${e2}) / 300, which is ${num(value)} in size.` : `The electric fields are opposite, and so are the directions of travel. That flips B twice, so the magnetic fields point the same way: (${e1} + ${e2}) / 300 = ${num(value)}.` },
      wrong: [
        { value: Math.abs(E) / 300, why: `You divided the total electric field, ${Math.abs(E)} V/m, by c. That works for a wave traveling one way. But here the pulse moving left has its B flipped.`, mistake: "lost-sign", work: [`${e1} ${same ? "+" : "−"} ${e2} = ${E < 0 ? num(E) : E}`, `${Math.abs(E)} / 300 = ${num(Math.abs(E) / 300)}`] },
        { value: e1 / 300, why: "That's the magnetic field of the pulse moving right. The other one is there too.", mistake: "one-part-only", work: [`${e1} / 300 = ${num(e1 / 300)}`] },
        { value: e2 / 300, why: "That's the magnetic field of the pulse moving left. The other one is there too.", mistake: "one-part-only", work: [`${e2} / 300 = ${num(e2 / 300)}`] },
      ],
      typed: { unit: "millionths of a tesla", hint: "Work out B for each pulse by itself, with a sign. For a pulse going the other way, B = −E/c." },
      solution: ["Take each pulse by itself, and count an upward E as plus.", `The one moving right: B = +E/c = ${e1} / 300 = ${teslas(e1 / 300)}.`, `The one moving left: B = −E/c, and its E is ${same ? "" : "−"}${e2} V/m. That gives ${same ? "−" : "+"}${num(e2 / 300)}.`, `Add them with their signs, and the size is ${teslas(value)}.`],
      sense: `The total E is ${Math.abs(E)} V/m, ${same ? "more" : "less"} than the bigger pulse has alone, while B is ${same ? "less" : "more"}. What one field loses in the overlap, the other gains.`,
      proof: () => march(e1, same ? e2 : -e2, true)[0],
    };
  }
  if (r.chance(0.55)) {
    const askLeft = r.chance(0.5), value = askLeft ? e2 : e1, B = (e1 - e2) / 300, sum = e1 + e2;
    if (e1 === e2) return null;
    return {
      question: `Two waves run along a line at once, one to the right and one to the left. At one place and moment you measure a total of E = ${sum} V/m, pointing up, and B = ${teslas(round(B, 5))}, where plus is the way B points in a wave to the right when its E points up. How big is the electric field of the wave going ${askLeft ? "left" : "right"}?`,
      right: { value, why: `c B = 300 × ${B < 0 ? `(${num(B, 4)})` : num(B, 4)} = ${num(e1 - e2)} V/m is the difference of the two waves, and ${sum} V/m is their sum. So we want (${sum} ${askLeft ? "−" : "+"} ${e1 - e2 < 0 ? `(${num(e1 - e2)})` : e1 - e2}) / 2 = ${value} V/m.` },
      wrong: [
        { value: askLeft ? e1 : e2, why: `That's the wave going ${askLeft ? "right" : "left"}. The one going left has B = −E/c, so its field is half of E − c B.`, mistake: "lost-sign", work: [`(${sum} ${askLeft ? "+" : "−"} ${e1 - e2 < 0 ? `(${num(e1 - e2)})` : e1 - e2}) / 2 = ${askLeft ? e1 : e2}`] },
        { value: sum / 2, why: `You split E evenly between the two. But if they were equal, their magnetic fields would cancel, and here B isn't zero.`, mistake: "one-part-only", work: [`${sum} / 2 = ${sum / 2}`] },
        { value: 2 * value, why: "That's twice the field you want. You still have to take half.", mistake: "one-part-only", work: [`${sum} ${askLeft ? "−" : "+"} ${e1 - e2 < 0 ? `(${num(e1 - e2)})` : e1 - e2} = ${2 * value}`] },
      ],
      typed: { unit: "V/m", hint: "Call the two fields R and L. Then E = R + L. And what is c B, if B is flipped for the wave going left?" },
      solution: ["Call the electric field of the wave going right R, and that of the wave going left L.", `The electric fields add, so R + L = ${sum}.`, `The magnetic fields are R/c and −L/c, so c B = R − L = 300 × ${B < 0 ? `(${num(B, 4)})` : num(B, 4)} = ${num(e1 - e2)}.`, `${askLeft ? "Subtract" : "Add"} the two equations: 2 ${askLeft ? "L" : "R"} = ${2 * value}, so ${askLeft ? "L" : "R"} = ${value} V/m.`],
      sense: `Check: ${e1} + ${e2} = ${sum}, and (${e1} − ${e2}) / 300 = ${num(B, 4)}. If you know E and B at a place, you can always tell how much is going each way.`,
      proof: () => solve((x) => { const L = askLeft ? x : sum - x, R = sum - L; return (R - L) / 300 - B; }, -1000, 1000),
    };
  }
  const s = r.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8]), a = 30 * r.int(2, 10), b = round(a * s, 4), total = same ? a + b : a - b, other = same ? a - b : a + b, inE = r.chance(0.5), top = inE ? total : other, share = (100 * top * top) / (total * total + other * other);
  if (Math.abs(share - 50) < 4) return null;
  return {
    question: `A pulse with ${a} V/m travels to the right and one with ${num(b)} V/m to the left, ${same ? "both with E pointing up" : "one with E pointing up, the other with E pointing down"}. In one pulse alone, the two fields carry equal energy. When the pulses are exactly on top of each other, what percent of the energy is in the ${inE ? "electric" : "magnetic"} field? The energy of each field goes as its square.`,
    right: { value: share, why: `There E is ${num(total)} V/m and c B is ${num(other)} V/m. The squares are ${num(total ** 2, 4)} and ${num(other ** 2, 4)}, and the ${inE ? "first" : "second"} is ${num(share)}% of the total.` },
    wrong: [
      { value: 50, why: "Half and half is right for a wave traveling one way. Where two waves cross, one field gets stronger and the other weaker.", mistake: "one-part-only", work: ["In a wave both fields carry the same energy."] },
      { value: (100 * top) / (total + other), why: "You compared the fields themselves. But the energy goes as their squares.", mistake: "field-or-energy", work: [`${num(top)} / (${num(total)} + ${num(other)}) = ${num(top / (total + other))}, or ${num((100 * top) / (total + other))}%`] },
      { value: 100 - share, why: `That's the share of the other field. ${same ? "With both E pointing up, the electric fields add and the magnetic ones partly cancel" : "With opposite E, the electric fields partly cancel and the magnetic ones add"}.`, mistake: "lost-sign", work: [`${num(inE ? other : total)}² / (${num(total)}² + ${num(other)}²) = ${num(1 - share / 100)}, or ${num(100 - share)}%`] },
    ],
    typed: { unit: "%", hint: "Add the two electric fields with their signs, then the two magnetic ones. Which pair partly cancels? Then compare the squares." },
    solution: [`Electric: ${a} ${same ? "+" : "−"} ${num(b)} = ${num(total)} V/m.`, `Magnetic: the pulse going left has its B flipped, so c B = ${a} ${same ? "−" : "+"} ${num(b)} = ${num(other)} V/m.`, `Energy goes as the square, and E and c B count equally: ${num(total ** 2, 4)} and ${num(other ** 2, 4)}.`, `The ${inE ? "electric" : "magnetic"} share is ${num(top ** 2, 4)} / ${num(total ** 2 + other ** 2, 4)} = ${num(share)}%.`],
    sense: `Nothing got lost: ${num(total ** 2, 4)} + ${num(other ** 2, 4)} is exactly what the two pulses have on their own, 2 × ${a}² + 2 × ${num(b)}².`,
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
      const T = r.pick([2, 4, 5, 8, 10, 15, 20, 25, 40, 50, 60, 80]), long = C * T, what = r.pick(["A transmitter is switched on", "A radar sends", "A strong laser is on", "The current in a flat sheet runs", "A spark gives off waves"]);
      return {
        question: `${what} for just ${T} billionths of a second. How long is the piece of wave that travels off in one direction, in meters? Light travels 0.3 m in a billionth of a second.`,
        right: { value: long, why: `When the last bit leaves, the first bit is already ${T} × 0.3 = ${num(long)} m away. That's the length of the piece.` },
        wrong: [
          { value: T / C, why: "You divided. But light gets farther in more time, so you multiply the time by the speed.", mistake: "upside-down", work: [`${T} / 0.3 = ${num(T / C)}`] },
          { value: 2 * long, why: "That counts both directions. The question is about the piece going one way, and it has just one front and one end.", mistake: "one-part-only", work: [`2 × ${num(long)} = ${num(2 * long)} m`] },
          { value: T, why: `${T} is the time. In each billionth of a second the front only gets 0.3 m farther.`, mistake: "one-part-only", work: [`${T} billionths of a second, ${T} m`] },
        ],
        typed: { unit: "m", hint: "How far has the front traveled by the time the end leaves?" },
        solution: ["The front leaves when the source is switched on, and the end leaves when it's switched off.", `In between, the front travels ${T} × 0.3 = ${num(long)} m.`, "After that both move at the same speed, so the length never changes."],
        sense: `So a piece of light ${num(long)} m long, with a sharp beginning and a sharp end, is flying off on its own.`,
        proof: () => { let front = 0; for (let i = 0; i < T * 100; i++) front += C / 100; return front; },
      };
    }
    if (kind === 1) {
      const f = r.pick([50, 60, 75, 90, 100, 120, 150, 200, 250, 400, 500, 600, 900, 1500, 2400, 3000]), long = 300 / f, cm = long < 1, value = cm ? long * 100 : long, unit = cm ? "cm" : "m";
      return {
        question: `${r.pick(["An antenna", "A transmitter", "A radio tower", "A small radio"])} shakes its charges at ${num(f)} MHz, which is ${num(f)} million times a second. How far apart are two crests of the wave, in ${cm ? "centimeters" : "meters"}? Use c = 300 million m/s.`,
        right: { value, why: `By the time the next crest leaves, the first one has traveled 300 / ${num(f)} = ${num(long)} m${cm ? `, or ${num(value)} cm` : ""}.` },
        wrong: [
          { value: (f / 300) * (cm ? 100 : 1), why: "The fraction is upside down. If more crests leave each second, they have to be closer together, not farther apart.", mistake: "upside-down", work: [`${num(f)} / 300 = ${num(f / 300)} m`, ...(cm ? [`That is ${num((f / 300) * 100)} cm.`] : [])] },
          { value: 300 * (cm ? 100 : 1), why: "That's how far a crest travels in a millionth of a second. Many crests leave in that time.", mistake: "one-part-only", work: ["300 million m/s / 1 million = 300 m", ...(cm ? ["That is 30,000 cm."] : [])] },
          { value: value / 2, why: "That's from a crest to the next trough. From crest to crest is a full cycle.", mistake: "one-part-only", work: [`${num(value)} / 2 = ${num(value / 2)} ${unit}`] },
        ],
        typed: { unit, hint: "How far does a crest travel before the next one leaves?" },
        solution: [`In one second ${num(f)} million crests leave, and the first of them gets 300 million meters away.`, `They're spread evenly over that distance: 300 / ${num(f)} = ${num(long)} m from crest to crest${cm ? `, or ${num(value)} cm` : ""}.`],
        sense: f < 400 ? "Radio waves in this range are somewhere between a step and a whole room long." : f < 1000 ? "TV broadcasts and phones use waves of this length." : "Phones, Wi-Fi and microwave ovens use waves this short.",
        proof: () => { const period = 1 / (f * 1e6); let x = 0; for (let i = 0; i < 1000; i++) x += (3e8 * period) / 1000; return x * (cm ? 100 : 1); },
      };
    }
    if (kind === 2) {
      const km = r.pick([15, 24, 30, 36, 45, 60, 75, 90, 120]), f1 = r.pick([50, 60, 80, 100, 150]), k = r.pick([2, 3, 4, 5, 6]), t = km / C;
      return {
        question: `A radio tower sends out two signals at the same moment, one at ${f1} MHz and one at ${num(f1 * k)} MHz. The first reaches a village ${km} km away after ${num(t)} millionths of a second. How many millionths of a second does the second one take?`,
        right: { value: t, why: "In empty space every wave travels at c, whatever its frequency, so both arrive together." },
        wrong: [
          { value: t / k, why: `You let the higher frequency travel ${times(k)} as fast. It has ${times(k)} as many crests, but each crest moves at the same speed c.`, mistake: "own-speed", work: [`${num(t)} / ${k} = ${num(t / k)}`] },
          { value: t * k, why: `You let the higher frequency take ${times(k)} as long. The frequency only changes how close together the crests are.`, mistake: "own-speed", work: [`${num(t)} × ${k} = ${num(t * k)}`] },
        ],
        typed: { unit: "millionths of a second", hint: "Is there a frequency anywhere in the wave equation, next to c?" },
        solution: ["There's only one speed in the wave equation, c, and the frequency doesn't appear.", `So the second signal also needs ${km} km / (0.3 km in a millionth of a second) = ${num(t)} millionths of a second.`, `Its waves are ${SHARE[k]} as long, and that's the only difference.`],
        sense: "Otherwise the picture and the sound of a TV broadcast, sent at different frequencies, would drift apart with distance.",
        proof: () => { const f = f1 * k, crests = (km * 1000) / (300 / f); return crests / f; },
      };
    }
    const f = r.pick([50, 60, 75, 100, 120, 150, 200, 300]), long = 300 / f, crest = r.int(1, 9), t = r.pick([5, 10, 15, 20, 30]), at = round(crest + C * t, 4);
    return {
      question: `A snapshot of a radio wave moving to the right shows a crest ${crest} m to the right of a wall. The wavelength is ${num(long)} m. How far from the wall is that same crest ${t} billionths of a second later, in meters?`,
      right: { value: at, why: `The whole shape slides along by 0.3 × ${t} = ${num(C * t)} m, and so does the crest: ${crest} + ${num(C * t)} = ${num(at)} m.` },
      wrong: [
        { value: C * t, why: `That's how far it has moved. But it started out ${crest} m from the wall.`, mistake: "one-part-only", work: [`0.3 × ${t} = ${num(C * t)} m`] },
        { value: crest + long, why: `That's where the next crest is in the snapshot. The question is about this one, and it has had ${t} billionths of a second to travel.`, mistake: "one-part-only", work: [`${crest} + ${num(long)} = ${num(crest + long)} m`] },
        { value: crest, why: "The wave doesn't stay in place and just go up and down. Its shape slides along at speed c.", mistake: "one-part-only", work: [`The crest stays at ${crest} m.`] },
      ],
      typed: { unit: "m", hint: "The shape slides along unchanged, 0.3 m every billionth of a second." },
      solution: ["A shape f(x − c t) slides along without changing.", `In ${t} billionths of a second it slides 0.3 × ${t} = ${num(C * t)} m.`, `So the crest is now at ${crest} + ${num(C * t)} = ${num(at)} m.`],
      sense: `You didn't need the wavelength of ${num(long)} m. A shorter wave would slide just as fast.`,
      proof: () => { const g = (x: number) => -Math.abs(x - C * t - crest); let best = 0; for (let x = 0; x < 30; x += 0.01) if (g(x) > g(best)) best = x; return best; },
    };
  }
  if (level === 2) {
    const T1 = 10 * r.int(1, 3), T2 = 10 * r.int(1, 3), strong = r.pick([24, 30, 48, 60, 90, 120]), first = r.chance(0.5) ? strong : strong / 2, second = strong * 1.5 - first, now = T1 + T2 + 10 * r.int(1, 4), kind = r.int(0, 9);
    const source = (t: number) => (t < 0 || t > T1 + T2 ? 0 : t < T1 ? first : second), sheet = r.pick(["The current in a large flat sheet", "The current in a wide metal sheet", "The current in an endless flat sheet"]);
    const story = `${sheet} is switched on at time 0. It makes a field of ${first} V/m beside the sheet for ${T1} billionths of a second, then ${second} V/m for ${T2} more, and then it's switched off.`;
    if (kind < 5) {
      const left = 10 * r.int(0, (T1 + T2) / 10 - 1) + 5, x = round(C * (now - left), 4), right = source(left), read = source(T1 + T2 - left);
      const say = (n: number) => `${num(n)} V/m`;
      return {
        question: `${story} What's the field ${num(x)} m from the sheet at time ${now} billionths of a second? Light travels 0.3 m in a billionth of a second.`,
        right: { text: say(right), value: right, why: `What's there now left the sheet ${num(x)} / 0.3 = ${num(now - left)} billionths of a second earlier, at time ${left}. Back then the sheet was making ${right} V/m.` },
        wrong: [
          { text: say(0), value: 0, why: `It's true that the current is off now. But the field out there left at time ${left}, while the current was still running, and it doesn't need the sheet anymore.`, mistake: "needs-help", work: [`At time ${now} the current is off, so there's no field.`] },
          { text: say(read), value: read, why: "You took the near end of the slab for its beginning. But what's near the sheet left last, and the beginning is far out.", mistake: "snapshot-is-a-clock", work: ["The slab begins next to the sheet, so the first part is there."] },
          { text: say(right / x), value: right / x, why: "The field of a large flat sheet doesn't get weaker as it travels, because it doesn't spread out.", mistake: "every-field-fades", work: [`${right} / ${num(x)} = ${num(right / x)}`] },
        ],
        solution: ["Every place shows what the sheet was doing when its news set out.", `To get from the sheet to ${num(x)} m, the news needs ${num(x)} / 0.3 = ${num(now - left)} billionths of a second.`, `So it left at time ${now} − ${num(now - left)} = ${left}.`, `At time ${left} the sheet was in its ${left < T1 ? "first" : "second"} part and made ${right} V/m. The plane wave carries that along unchanged.`],
        sense: `The whole slab reaches from ${num(C * (now - T1 - T2))} m to ${num(C * now)} m, with the first part on the outside.`,
        // Another way: put the record on a belt in small pieces, move the belt 0.3 m each billionth of a second, and look.
        proof: () => { const belt: { x: number; e: number }[] = []; for (let t = 0; t < now * 10; t++) { belt.push({ x: 0, e: source(t / 10 + 0.05) }); for (const p of belt) p.x += C / 10; } return belt.reduce((a, b) => (Math.abs(b.x - x) < Math.abs(a.x - x) ? b : a)).e; },
      };
    }
    if (kind < 7) return {
      question: `${story} In a snapshot at time ${now} billionths of a second, how far from the sheet does the field change from ${first} to ${second} V/m, in meters? Light travels 0.3 m in a billionth of a second.`,
      right: { value: C * (now - T1), why: `This change left the sheet at time ${T1}, so it has been traveling for ${now} − ${T1} = ${now - T1} billionths of a second: 0.3 × ${now - T1} = ${num(C * (now - T1))} m.` },
      wrong: [
        { value: C * T1, why: `You measured the ${T1} billionths of a second outward from the sheet. But the first part is the farthest out, so its end is measured back from the front.`, mistake: "snapshot-is-a-clock", work: [`0.3 × ${T1} = ${num(C * T1)} m`] },
        { value: C * now, why: "That's where the very front of the field is. The change left later.", mistake: "one-part-only", work: [`0.3 × ${now} = ${num(C * now)} m`] },
        { value: C * (now - T1 - T2), why: `That's the end of the whole slab, which left at time ${T1 + T2}.`, mistake: "one-part-only", work: [`0.3 × (${now} − ${T1 + T2}) = ${num(C * (now - T1 - T2))} m`] },
      ],
      typed: { unit: "m", hint: "When did this change leave the sheet? How long has it been traveling since then?" },
      solution: [`The change happened at the sheet at time ${T1}.`, `By the time of the snapshot at ${now}, it has been traveling for ${now - T1} billionths of a second.`, `So it's 0.3 × ${now - T1} = ${num(C * (now - T1))} m away.`],
      sense: `It should be between the end of the slab at ${num(C * (now - T1 - T2))} m and its front at ${num(C * now)} m, and it is.`,
      proof: () => solve((x) => (now - x / C) - T1, 0, C * now),
    };
    const away = 3 * r.int(1, 8), t = T1 + away / C;
    return {
      question: `${story} You're standing ${away} m from the sheet with an instrument. At what time, in billionths of a second, does it jump from ${first} to ${second} V/m? Light travels 0.3 m in a billionth of a second.`,
      right: { value: t, why: `The sheet changes at time ${T1}, and the news takes ${away} / 0.3 = ${num(away / C)} to reach you. Together that's ${num(t)}.` },
      wrong: [
        { value: T1, why: `That's when the sheet changes. The news still has ${away} m to go.`, mistake: "one-part-only", work: [`The change is at time ${T1}.`] },
        { value: away / C, why: "That's how long the news travels, and also when the very first field reaches you. But the change left later.", mistake: "one-part-only", work: [`${away} / 0.3 = ${num(away / C)}`] },
        { value: T1 + away * C, why: "You multiplied the distance by the speed. To get a time, you divide the distance by the speed.", mistake: "upside-down", work: [`${away} × 0.3 = ${num(away * C)}`, `${T1} + ${num(away * C)} = ${num(T1 + away * C)}`] },
      ],
      typed: { unit: "billionths of a second", hint: "Add two times: when the change happens at the sheet, and how long the news takes to reach you." },
      solution: [`At the sheet the change happens at time ${T1}.`, `The news travels ${away} m at 0.3 m every billionth of a second, which takes ${away} / 0.3 = ${num(away / C)}.`, `So it reaches you at ${T1} + ${num(away / C)} = ${num(t)} billionths of a second.`],
      sense: `Your instrument shows the same record the sheet made, just ${num(away / C)} billionths of a second later.`,
      proof: () => { let x = 0, now = T1; while (x < away - 1e-9) { x += C / 10; now += 0.1; } return now; },
    };
  }
  const kind = r.int(0, 9);
  if (kind < 2) {
    const slow = r.pick([20, 30, 40, 60, 80, 90]), E0 = r.pick([20, 30, 50, 60, 80, 90]), gentleFirst = r.chance(0.5), toRight = r.chance(0.5), near = toRight ? "left" : "right", far = toRight ? "right" : "left", answer = gentleFirst ? near : far;
    const record = (t: number) => (t < 0 || t > slow ? 0 : gentleFirst ? (E0 * t) / slow : E0 * (1 - t / slow)), say = (side: string) => `At its ${side} end`;
    return {
      question: `A plane wave moves to the ${toRight ? "right" : "left"} past your instrument. The field there ${gentleFirst ? `climbs evenly from zero to ${E0} V/m in ${slow} billionths of a second, and then drops to zero all at once` : `jumps to ${E0} V/m all at once, and then falls evenly to zero in ${slow} billionths of a second`}. Now someone takes a snapshot of the whole wave in space. Where in it is the sharp edge?`,
      right: { text: say(answer), value: say(answer), why: `The sharp edge passed you ${gentleFirst ? "last" : "first"}. Whatever passes ${gentleFirst ? "last is at the back" : "first is at the front"}, and for a wave moving to the ${toRight ? "right" : "left"} that's its ${answer} end.` },
      wrong: [
        { text: say(answer === "left" ? "right" : "left"), value: say(answer === "left" ? "right" : "left"), why: toRight ? "You drew the instrument's record as it looks on paper, with time running to the right. In space it's flipped: whatever came first is farthest to the right." : "That would be right for a wave moving to the right. This one moves to the left, so whatever came first is farthest to the left.", mistake: toRight ? "snapshot-is-a-clock" : "lost-sign" },
        { text: "Nowhere, because the edge gets smoothed out on the way", value: "smooth", why: "In empty space any shape f(x − c t) slides along unchanged, sharp edges and all.", mistake: "every-field-fades" },
      ],
      solution: [`Follow the order in time: the ${gentleFirst ? "gentle climb passes first and the sharp edge last" : "sharp edge passes first and the gentle part last"}.`, `The wave moves to the ${toRight ? "right" : "left"}, so whatever passed first is now farthest to the ${far}.`, `So the sharp edge is at the ${answer} end. The whole piece is 0.3 × ${slow} = ${num(C * slow)} m long.`],
      sense: "It's like a train passing you. The engine comes first, and in a photo it's at the end the train is heading toward.",
      // Another way: build the snapshot from the record and look where neighbors differ most.
      proof: () => { const t0 = slow + 10, dir = toRight ? 1 : -1; let best = 0, where = 0; for (let x = -40; x < 40; x += 0.05) { const shot = (q: number) => record(t0 - (dir * q) / C); const d = Math.abs(shot(x + 0.05) - shot(x)); if (d > best) { best = d; where = x; } } const middle = (dir * C * (t0 - slow / 2)); return say(where < middle ? "left" : "right"); },
    };
  }
  const A = r.pick([20, 30, 40, 50, 60, 80, 100, 120]), shapes = [[`${A}/(1 + x²)`, (u: number) => A / (1 + u * u)], [`${A}/(1 + x⁴)`, (u: number) => A / (1 + u ** 4)], [`${A}/(2 + x²)`, (u: number) => A / (2 + u * u)], [`${A} x²/(1 + x⁴)`, (u: number) => (A * u * u) / (1 + u ** 4)]] as const;
  const [formula, f] = r.pick(shapes), t = 10 * r.int(1, 4), way = C * t, toRight = r.chance(0.6), u = r.pick([-3, -2, -1, 1, 2, 3]), x = toRight ? u + way : u - way, value = f(u), who = r.pick(["A pulse", "A flash", "A short radio pulse", "A radar pulse"]);
  if (x === 0 || Math.abs(x) > 14) return null;
  if (kind < 7) return {
    question: `${who} travels to the ${toRight ? "right" : "left"} through empty space. At time 0 its field at each place x is E = ${formula} volts per meter, with x in meters. How strong is the field at x = ${num(x)} m, ${t} billionths of a second later? Light travels 0.3 m in a billionth of a second.`,
    right: { value, why: `The shape has moved ${num(way)} m to the ${toRight ? "right" : "left"}. So what's at x = ${num(x)} now was at ${num(x)} ${toRight ? "−" : "+"} ${num(way)} = ${num(u)} before, and that's ${num(value)} V/m.` },
    wrong: [
      { value: f(toRight ? x + way : x - way), why: `You looked for the old value on the wrong side. The shape moves to the ${toRight ? "right" : "left"}, so what's at ${num(x)} now came from farther ${toRight ? "left" : "right"}.`, mistake: "lost-sign", work: [`${num(x)} ${toRight ? "+" : "−"} ${num(way)} = ${num(toRight ? x + way : x - way)}`, `E = ${num(f(toRight ? x + way : x - way))} V/m`] },
      { value: f(x), why: `That was the field at x = ${num(x)} at time 0. Since then the whole shape has moved ${num(way)} m.`, mistake: "one-part-only", work: [`x = ${num(x)} put in: ${num(f(x))} V/m`] },
      { value: f(way), why: `You put in the ${num(way)} m that light has traveled, but not the place the question is about. You need to know where the piece that's there now was at time 0.`, mistake: "one-part-only", work: [`x = ${num(way)} put in: ${num(f(way))} V/m`] },
      { value: value / way, why: "You let it get weaker on the way. But a plane wave slides along unchanged.", mistake: "every-field-fades", work: [`${num(value)} / ${num(way)} = ${num(value / way)} V/m`] },
    ],
    typed: { unit: "V/m", hint: `Where was the piece that's at x = ${num(x)} now, ${t} billionths of a second ago? Put that place into the formula.` },
    solution: [`In ${t} billionths of a second the shape slides 0.3 × ${t} = ${num(way)} m to the ${toRight ? "right" : "left"}, unchanged.`, `So E = f(x ${toRight ? "−" : "+"} c t). What's at ${num(x)} now was at ${num(x)} ${toRight ? "−" : "+"} ${num(way)} = ${num(u)} at time 0.`, `Put in ${num(u)} for x in ${formula}. Its square is ${num(u * u)}${formula.includes("⁴") ? `, and its fourth power is ${num(u ** 4)}` : ""}.`, `That gives ${num(value)} V/m.`],
    sense: toRight ? "The minus in f(x − c t) means moving to the right. That feels odd at first, but it just tells you to look back to where the shape came from." : "The plus in f(x + c t) means moving to the left. That feels odd at first, but it just tells you to look to the right, where the shape came from.",
    // Another way: a graph on squared paper, moved over cell by cell, 1 cm at a time.
    proof: () => { let paper = Array.from({ length: 6001 }, (_, i) => f((i - 3000) / 100)); const cells = Math.round(way * 100); for (let i = 0; i < cells; i += 100) paper = paper.map((_, j) => paper[toRight ? j - 100 : j + 100] ?? 0); return paper[Math.round(x * 100) + 3000]; },
  };
  const A2 = r.pick([10, 20, 30, 40, 50]), g = (v: number) => A2 / (1 + v * v), X = r.pick([-2, -1, 1, 2]), T = 10 * r.int(1, 2), W = C * T, one = A / (1 + (X - W) ** 2), two = g(X + W);
  if (Math.abs(two) < 0.08 * one || Math.abs(one) < 0.08 * two) return null;
  return {
    question: `In empty space the electric field along a line is E = ${A}/(1 + (x − c t)²) + ${A2}/(1 + (x + c t)²) volts per meter, with x in meters. How strong is it at x = ${num(X)} m and t = ${T} billionths of a second? Light travels 0.3 m in a billionth of a second.`,
    right: { value: one + two, why: `c t = ${num(W)} m. Measured from the crest of the first pulse we're at ${num(X - W)}, which gives ${num(one)}. Measured from the second we're at ${num(X + W)}, which gives ${num(two)}. Together that's ${num(one + two)} V/m.` },
    wrong: [
      { value: one, why: "That's only the pulse moving to the right. The one moving to the left is there too, and the fields add.", mistake: "one-part-only", work: [`${A}/(1 + ${num((X - W) ** 2)}) = ${num(one)} V/m`] },
      { value: two, why: "That's only the pulse moving to the left. The one moving to the right is there too, and the fields add.", mistake: "one-part-only", work: [`${A2}/(1 + ${num((X + W) ** 2)}) = ${num(two)} V/m`] },
      { value: A / (1 + (X + W) ** 2) + g(X - W), why: "The signs of c t got swapped. The minus belongs to the pulse moving to the right.", mistake: "lost-sign", work: [`${A}/(1 + ${num((X + W) ** 2)}) + ${A2}/(1 + ${num((X - W) ** 2)}) = ${num(A / (1 + (X + W) ** 2) + g(X - W))}`] },
      { value: (A + A2) / (1 + X * X), why: "That was the field at time 0. Both pulses have moved since then.", mistake: "one-part-only", work: [`${A + A2}/(1 + ${num(X * X)}) = ${num((A + A2) / (1 + X * X))}`] },
    ],
    typed: { unit: "V/m", hint: "There are two pulses, one for each direction. Work out each one at this place and time, then add." },
    solution: [`First, c t = 0.3 × ${T} = ${num(W)} m.`, `The pulse moving right: x − c t = ${num(X)} − ${num(W)} = ${num(X - W)}. That gives ${A}/(1 + ${num((X - W) ** 2)}) = ${num(one)} V/m.`, `The pulse moving left: x + c t = ${num(X)} + ${num(W)} = ${num(X + W)}. That gives ${A2}/(1 + ${num((X + W) ** 2)}) = ${num(two)} V/m.`, `The fields add: ${num(one)} + ${num(two)} = ${num(one + two)} V/m.`],
    sense: `At time 0 both crests were on top of each other at x = 0. Now one is at ${num(W)} m and the other at −${num(W)} m, and ${num(X)} m is somewhere between them.`,
    proof: () => { const crestR = 0 + W, crestL = 0 - W, lens = (h: number, d: number) => h * Math.cos(Math.atan(d)) ** 2; return lens(A, X - crestR) + lens(A2, X - crestL); },
  };
}

/** The neighbors decide how the rate changes. */
function neighbors(r: Random, level: Level): Made | null {
  if (level === 1) {
    if (r.chance(0.65)) {
      const m = r.int(-9, 9), left = m + r.int(-9, 9), right = m + r.int(-9, 9), average = (left + right) / 2, up = average > m, rising = r.chance(0.5);
      if (Math.abs(average - m) < 1 || (left - m) * (right - m) < 0 && Math.abs(average - m) < 2) return null;
      const word = rising ? "rise" : "fall", faster = up === rising, say = (more: boolean) => `Its ${word} ${more ? "speeds up" : "slows down"}`;
      const now = rising ? "rising" : "falling";
      return {
        question: `At one moment the field at a point in empty space is ${num(m)} V/m, and it's ${now}. A small step to the left it's ${num(left)} V/m, and the same step to the right it's ${num(right)} V/m. In the other directions the field is even. What happens at the point?`,
        right: { text: say(faster), value: say(faster), why: `The neighbors average ${num(average)} V/m, ${up ? "more" : "less"} than the point. So the point is pushed ${up ? "up" : "down"}, and since it's ${now}, its ${word} ${faster ? "speeds up" : "slows down"}.` },
        wrong: [
          faster
            ? { text: `Its ${word} continues at the same rate`, value: "same", why: "That would be right if the neighbors averaged the same as the point itself. They don't, so they pull on the point.", mistake: "one-part-only" }
            : { text: `It's ${rising ? "falling" : "rising"}, because it's pushed ${up ? "up" : "down"}`, value: "turned", why: `You're right that it's pushed ${up ? "up" : "down"}. But a push changes the rate little by little, so right now it's still ${now}.`, mistake: "push-is-not-motion" },
          { text: say(!faster), value: say(!faster), why: `The push goes toward the average of the neighbors, ${num(average)} V/m. That's ${up ? "above" : "below"} ${num(m)} V/m, not ${up ? "below" : "above"} it.`, mistake: "lost-sign" },
        ],
        solution: [`Take the average of the neighbors: (${num(left)} ${plus(right)}) / 2 = ${num(average)} V/m.`, `That's ${up ? "above" : "below"} the ${num(m)} V/m at the point, so the point is pushed ${up ? "up" : "down"}.`, `The push changes the rate. The field is ${now}, so its ${word} ${faster ? "speeds up" : "slows down"}.`],
        sense: `It doesn't matter whether the field itself is above or below zero. What counts is how it compares with its neighbors.`,
        // Another way: move a value with a steady push for a short time and compare its rate before and after.
        proof: () => { let rate = rising ? 1 : -1; const before = Math.abs(rate); for (let i = 0; i < 10; i++) rate += Math.sign(left - m + (right - m)) * 0.01; return say(Math.abs(rate) > before); },
      };
    }
    const m = r.int(1, 12), six = Array.from({ length: 6 }, () => m + r.int(-3, 9)), sum = six.reduce((a, b) => a + b, 0), average = sum / 6, above = average - m;
    if (!Number.isInteger(average) || above < 1 || six.some((q) => q < 0)) return null;
    return {
      question: `The field at a point is ${m} V/m. A small step away it's ${six[0]} to the left, ${six[1]} to the right, ${six[2]} in front, ${six[3]} behind, ${six[4]} above and ${six[5]} below, all in V/m. How far is the average of the neighbors above the value at the point?`,
      right: { value: above, why: `The six neighbors add up to ${sum}, so their average is ${average}. That's ${above} V/m more than ${m}.` },
      wrong: [
        { value: average, why: `${average} V/m is the average itself. What pushes the point is how far that is above its own ${m} V/m.`, mistake: "one-part-only", work: [`${sum} / 6 = ${average}`] },
        { value: (six[0] + six[1]) / 2 - m, why: "You only used the neighbors to the left and right. All three directions count, so you need all six.", mistake: "one-part-only", work: [`(${six[0]} + ${six[1]}) / 2 − ${m} = ${num((six[0] + six[1]) / 2 - m)}`] },
        { value: Math.max(...six) - m, why: "That's only the biggest neighbor. The other five count just as much.", mistake: "one-part-only", work: [`${Math.max(...six)} − ${m} = ${Math.max(...six) - m}`] },
      ],
      typed: { unit: "V/m", hint: "There are six neighbors, two for each direction. Take their average first." },
      solution: [`Add the six neighbors: ${six.join(" + ")} = ${sum}.`, `Their average is ${sum} / 6 = ${average} V/m.`, `The point has ${m} V/m, so the average is ${average} − ${m} = ${above} V/m higher. The field at the point is pushed up.`],
      sense: "Twice this difference would push twice as hard. With no difference, the rate would stay as it is.",
      proof: () => six.reduce((a, b) => a + (b - m), 0) / 6,
    };
  }
  if (level === 2) {
    const h = r.pick([0.1, 0.15, 0.3, 0.6]), k = round((C * C) / (h * h), 4), m = r.int(-8, 12), left = m + r.int(-8, 10), right = m + r.int(-8, 10), bend = left + right - 2 * m, push = k * bend;
    if (Math.abs(bend) < 2 || Math.abs(push) > 150) return null;
    const s1 = (m - left) / h, s2 = (right - m) / h, say = (n: number) => `${num(n)} V/m`, sq = (n: number) => (n < 0 ? `(${num(n)})` : num(n));
    return {
      question: `Along a line in empty space the field is ${num(left)} V/m, then ${num(m)} V/m, then ${num(right)} V/m, at three places ${h} m apart. In the other directions it's even. We'll measure the rate of change of the field in V/m for each billionth of a second. How much does this rate change at the middle place in one billionth of a second? Use ∂²E/∂t² = c² ∂²E/∂x². Light travels 0.3 m in a billionth of a second, so c² is 0.09 in these units.`,
      right: { text: say(push), value: push, why: `The slope goes from ${num(s1, 4)} to ${num(s2, 4)} V/m for each meter over ${h} m, so the bend is ${num(bend / (h * h))}. Multiply that by 0.09 and you get ${num(push)}.` },
      wrong: [
        { text: say(-push), value: -push, why: `The sign is flipped. The neighbors are ${bend > 0 ? "higher" : "lower"} on average, so the middle is pushed ${bend > 0 ? "up" : "down"}.`, mistake: "lost-sign", work: [`0.09 × (2 × ${sq(m)} − ${sq(left)} − ${sq(right)}) / ${h}² = ${num(-push)}`] },
        { text: say((0.09 * (right - left)) / (2 * h)), value: (0.09 * (right - left)) / (2 * h), why: "You used the slope through the middle. But a steady slope doesn't push anything. You still need how the slope changes from the left side to the right side.", mistake: "one-part-only", work: [`(${num(right)} − ${sq(left)}) / ${num(2 * h)} = ${num((right - left) / (2 * h))}`, `Times 0.09: ${num((0.09 * (right - left)) / (2 * h))}`] },
        { text: say(k * m), value: k * m, why: `You used the field in the middle, ${num(m)} V/m. But its size doesn't push. Only the difference from the neighbors does.`, mistake: "size-for-change", work: [`0.09 × ${sq(m)} / ${h}² = ${num(k * m)}`] },
        { text: say(push / 2), value: push / 2, why: "You compared the middle with the average of its neighbors. That's half of what you need, because there are two neighbors, and each one pulls.", mistake: "one-part-only", work: [`Average − middle = ${num(bend / 2)}`, `0.09 × ${sq(bend / 2)} / ${h}² = ${num(push / 2)}`] },
      ],
      solution: [`The slope on the left side is (${num(m)} − ${sq(left)}) / ${h} = ${num(s1, 4)}, and on the right side it's (${num(right)} − ${sq(m)}) / ${h} = ${num(s2, 4)} V/m for each meter.`, `The slope of the slope is (${num(s2, 4)} − ${s1 < 0 ? `(${num(s1, 4)})` : num(s1, 4)}) / ${h} = ${num(bend / (h * h))}.`, `Times c²: 0.09 × ${sq(round(bend / (h * h), 4))} = ${num(push)}.`, `So in a billionth of a second the rate of change goes ${push > 0 ? "up" : "down"} by ${num(Math.abs(push))}, measured in V/m for each billionth of a second.`],
      sense: `The neighbors average ${num((left + right) / 2)} V/m, ${bend > 0 ? "above" : "below"} the ${num(m)} V/m in the middle, so the sign has to be ${bend > 0 ? "plus" : "minus"}.`,
      // Another way: a smooth curve through the three points, taken as two equal halves that slide apart. Then only time is watched.
      proof: () => { const curve = (x: number) => m + ((right - left) / (2 * h)) * x + (bend / (2 * h * h)) * x * x, E = (t: number) => (curve(-C * t) + curve(C * t)) / 2, dt = 0.01; return (E(dt) - 2 * E(0) + E(-dt)) / (dt * dt); },
    };
  }
  if (r.chance(0.6)) {
    const m = r.int(-6, 9), before = m + r.not(-4, 4, [0]), left = m + r.int(-6, 9), right = m + r.int(-6, 9), next = left + right - before, average = (left + right) / 2, push = left + right - 2 * m, sq = (n: number) => (n < 0 ? `(${num(n)})` : num(n));
    if (Math.abs(push) < 2 || Math.abs(next) < 1) return null;
    const say = (n: number) => `${num(n)} V/m`;
    return {
      question: `A computer follows a plane wave in empty space. It looks at places 0.3 m apart, once every billionth of a second, which is the time light needs from one place to the next. At one place the field was ${num(before)} V/m a moment ago and is ${num(m)} V/m now. Its neighbors are now at ${num(left)} and ${num(right)} V/m. What will the field at this place be one moment later?`,
      right: { text: say(next), value: next, why: `It was changing by ${num(m - before)} each moment. The neighbors change that rate by ${num(left)} ${plus(right)} − 2 × ${sq(m)} = ${num(push)}. So the field now changes by ${num(m - before + push)} and ends up at ${num(next)} V/m.` },
      wrong: [
        { text: say(average), value: average, why: "You set the field to the average of its neighbors. But the neighbors only change how fast it's changing, so it can shoot right past them.", mistake: "push-is-not-motion", work: [`(${num(left)} ${plus(right)}) / 2 = ${num(average)}`] },
        { text: say(2 * m - before), value: 2 * m - before, why: "That's where it would go if it kept the same rate. But the neighbors have changed the rate.", mistake: "one-part-only", work: [`${num(m)} ${plus(m - before)} = ${num(2 * m - before)}`] },
        { text: say(m + push), value: m + push, why: `You added the push as if the field had been at rest. But it was already changing, by ${num(m - before)} in the last moment.`, mistake: "push-is-not-motion", work: [`${num(m)} ${plus(push)} = ${num(m + push)}`] },
      ],
      solution: [`The rate so far: from ${num(before)} to ${num(m)} V/m, so ${num(m - before)} each moment.`, `The push is the slope on the right minus the slope on the left. In these steps c² × (moment)² / (distance)² = 1, so the rate changes by ${num(left)} ${plus(right)} − 2 × ${sq(m)} = ${num(push)}.`, `New rate: ${num(m - before)} ${plus(push)} = ${num(m - before + push)}.`, `New field: ${num(m)} ${plus(m - before + push)} = ${num(next)} V/m.`],
      sense: "Programs work out light in antennas and lenses this way, place by place and moment by moment. With exactly this step size, the result is even exact.",
      // Another way: take the field apart into a wave to the right and one to the left, and let each move on by one place.
      proof: () => { const f1 = 2.5, g0 = before - f1, f0 = left - g0, g2 = right - f1; return f0 + g2; },
    };
  }
  const m = r.int(1, 12), before = m + r.not(-4, 4, [0]), six = Array.from({ length: 6 }, () => m + r.int(-4, 8)), sum = six.reduce((a, b) => a + b, 0), push = (sum - 6 * m) / 4, next = 2 * m - before + push;
  if (Math.abs(push) < 1 || !Number.isInteger(push * 2) || next < 1 || before < 0 || six.some((q) => q < 0)) return null;
  return {
    question: `A computer follows light in empty space on a grid of points 0.6 m apart, once every billionth of a second. At one point the field was ${before} V/m a moment ago and is ${m} V/m now. Its six neighbors are now at ${six.slice(0, 5).join(", ")} and ${six[5]} V/m. What will the field at the point be one moment later, in V/m? In one moment light travels half the distance between points, so c² × (moment)² / (distance)² = 1/4.`,
    right: { value: next, why: `The rate so far is ${num(m - before)}. The neighbors change it by (${sum} − 6 × ${m}) / 4 = ${num(push)}. So the field now changes by ${num(m - before + push)} and ends up at ${num(next)} V/m.` },
    wrong: [
      { value: sum / 6, why: "You set the field to the average of its neighbors. But the neighbors only change its rate.", mistake: "push-is-not-motion", work: [`${sum} / 6 = ${num(sum / 6)}`] },
      { value: m + push, why: `You left out that the field was already changing, by ${num(m - before)} in the last moment.`, mistake: "push-is-not-motion", work: [`${m} ${plus(push)} = ${num(m + push)}`] },
      { value: 2 * m - before, why: "That's where it would go at its old rate. But the neighbors have changed the rate.", mistake: "one-part-only", work: [`${m} ${plus(m - before)} = ${num(2 * m - before)}`] },
      { value: next + 3 * push, why: "The factor 1/4 is missing. In one moment light only gets halfway to the neighbors, so their push is smaller.", mistake: "one-part-only", work: [`${sum} − 6 × ${m} = ${num(4 * push)}`, `${m} ${plus(m - before)} ${plus(4 * push)} = ${num(next + 3 * push)}`] },
    ],
    typed: { unit: "V/m", hint: "New field = field now + old rate + change of the rate. The change of the rate is a quarter of (sum of the six neighbors − 6 × the point)." },
    solution: [`The rate so far: ${m} − ${before} = ${num(m - before)} V/m each moment.`, `The six neighbors add up to ${sum}. Compared with 6 × ${m} = ${6 * m}, that's a difference of ${num(sum - 6 * m)}.`, `A quarter of that changes the rate: ${num(sum - 6 * m)} / 4 = ${num(push)}. The new rate is ${num(m - before)} ${plus(push)} = ${num(m - before + push)}.`, `New field: ${m} ${plus(m - before + push)} = ${num(next)} V/m.`],
    sense: `The neighbors average ${num(sum / 6)} V/m. ${push > 0 ? "That's above the point, so the push is up." : "That's below the point, so the push is down."} Where the field ends up also depends on how it was already changing.`,
    // Another way: which new value makes (new − 2 × now + before) equal to the sum of the three bends?
    proof: () => solve((e) => { const bends = [0, 2, 4].reduce((a, i) => a + (six[i + 1] - m - (m - six[i])) / 0.36, 0); return e - 2 * m + before - 0.09 * bends; }, -500, 500),
  };
}

/** Round waves: field as 1/r, energy as 1/r². */
function roundWave(r: Random, level: Level): Made | null {
  if (level === 1) {
    const r1 = r.pick([20, 30, 40, 50, 100, 150, 200, 300, 500]), E1 = r.pick([0.2, 0.3, 0.5, 0.6, 0.8, 1, 1.2, 1.5, 2, 2.4, 3]), k = r.pick([1.5, 2, 2.5, 3, 4, 5, 6, 8, 10, 15, 20]), r2 = r1 * k, E2 = E1 / k, who = r.pick(["a radio transmitter", "a cell tower", "a radar", "a TV tower", "an antenna on a roof"]);
    if (E1 * r1 > 400 || E1 * r1 < 8 || Math.abs(round(E2, 3) - E2) > 1e-9) return null;
    if (r.chance(0.5)) return {
      question: `${num(r1)} m from ${who}, the wave has a field of ${num(E1)} V/m. It spreads out in all directions. How strong is the field at ${num(r2)} m?`,
      right: { value: E2, why: `${num(r2)} m is ${times(k)} as far, so the field is weaker by a factor of ${num(k)}: ${num(E1)} / ${num(k)} = ${num(E2)} V/m.` },
      wrong: [
        { value: E1 / (k * k), why: `You used the square of the distance. That's right for the energy on each square meter, but the field itself falls as one over the distance.`, mistake: "field-or-energy", work: [`${num(E1)} / ${num(k)}² = ${num(E1 / (k * k))} V/m`] },
        { value: E1, why: "Only a plane wave keeps its field. This one has to cover a bigger and bigger sphere.", mistake: "one-part-only", work: [`The field stays ${num(E1)} V/m.`] },
        { value: E1 * k, why: "You multiplied. But farther away the field has to be weaker.", mistake: "upside-down", work: [`${num(E1)} × ${num(k)} = ${num(E1 * k)} V/m`] },
      ],
      typed: { unit: "V/m", hint: "The field of a round wave falls as 1/r. How many times farther away is it?" },
      solution: [`How many times farther away is it? ${num(r2)} / ${num(r1)} = ${num(k)}.`, `A round wave is f(r − c t)/r, so the field there is weaker by a factor of ${num(k)}.`, `${num(E1)} / ${num(k)} = ${num(E2)} V/m.`],
      sense: `Field times distance should be the same at both places, and it is: ${num(E1)} × ${num(r1)} = ${num(E1 * r1)}, and ${num(E2)} × ${num(r2)} gives the same.`,
      // Another way: the same energy passes through every ball around the source.
      proof: () => { const all = E1 * E1 * 4 * Math.PI * r1 * r1; return Math.sqrt(all / (4 * Math.PI * r2 * r2)); },
    };
    return {
      question: `${num(r1)} m from ${who}, the wave has a field of ${num(E1)} V/m. A receiver still works with ${num(E2)} V/m. How far from the transmitter can it be, in meters?`,
      right: { value: r2, why: `The field can get weaker by a factor of ${num(E1)} / ${num(E2)} = ${num(k)}, so you can go ${times(k)} as far: ${num(r2)} m.` },
      wrong: [
        { value: r1 * Math.sqrt(k), why: "You let the field fall as the square of the distance. That's the rule for the energy on each square meter.", mistake: "field-or-energy", work: [`√${num(k)} = ${num(Math.sqrt(k))}`, `${num(r1)} × ${num(Math.sqrt(k))} = ${num(r1 * Math.sqrt(k))} m`] },
        { value: r1 / k, why: "You divided. But to get a weaker field you have to go farther away, not closer.", mistake: "upside-down", work: [`${num(r1)} / ${num(k)} = ${num(r1 / k)} m`] },
        { value: r1 * k * k, why: "You squared the factor. But in a round wave twice as far just means half the field, so there's nothing to square.", mistake: "field-or-energy", work: [`${num(r1)} × ${num(k)}² = ${num(r1 * k * k)} m`] },
      ],
      typed: { unit: "m", hint: "How many times weaker can the field get? In a round wave it falls as 1/r." },
      solution: [`How many times weaker can it get? ${num(E1)} / ${num(E2)} = ${num(k)}.`, "In a round wave the field falls as one over the distance.", `So you can go ${times(k)} as far: ${num(k)} × ${num(r1)} = ${num(r2)} m.`],
      sense: "On the ground it's often less, because houses and hills block part of the wave.",
      proof: () => solve((x) => (E1 * r1) / x - E2, 0.1, 1e5),
    };
  }
  if (level === 2) {
    const kind = r.int(0, 2), k = r.pick([2, 3, 4, 5, 6, 8, 10]);
    if (kind === 0) {
      const [who, places, amounts, unit] = r.pick([["a bright lamp", [1, 2, 3], [0.2, 0.4, 0.5, 1], "W/m²"], ["a bonfire", [2, 3, 5], [100, 200, 400, 600], "W/m²"], ["a radio tower", [100, 200, 500], [0.2, 0.5, 0.9, 1.8], "mW/m²"], ["a camera flash", [1, 2], [0.4, 0.5, 0.8, 1.2], "J/m²"]] as const), r1 = r.pick(places), I = r.pick(amounts);
      return {
        question: `The waves from ${who} bring ${I} ${unit} at a distance of ${num(r1)} m, and they spread out evenly. How much do they bring to each square meter at ${num(r1 * k)} m?`,
        right: { value: I / (k * k), why: `At ${times(k)} the distance the same energy covers ${k}² = ${k * k} times the area: ${I} / ${k * k} = ${num(I / (k * k))} ${unit}.` },
        wrong: [
          { value: I / k, why: `That's how the field falls. Energy goes as the square of the field, so it falls as the square of the distance.`, mistake: "field-or-energy", work: [`${I} / ${k} = ${num(I / k)} ${unit}`] },
          { value: I, why: "The total energy stays the same, but it's spread over a bigger sphere, so each square meter gets less.", mistake: "one-part-only", work: [`No energy is lost, so it stays ${I} ${unit}.`] },
          { value: I / k ** 4, why: "You squared twice. The energy falls as the square of the distance, so squaring once is enough.", mistake: "field-or-energy", work: [`${I} / ${k * k}² = ${num(I / k ** 4)} ${unit}`] },
        ],
        typed: { unit, hint: "This is about energy, not the field. How many times the area does it have to cover now?" },
        solution: [`${num(r1 * k)} m is ${times(k)} as far.`, `The field there is weaker by a factor of ${k}. Energy goes as its square, so it's less by a factor of ${k}² = ${k * k}.`, `${I} / ${k * k} = ${num(I / (k * k))} ${unit}.`],
        sense: `The sphere at ${num(r1 * k)} m has ${k * k} times the area of the one at ${num(r1)} m, so the total energy is the same, as it has to be.`,
        proof: () => { const ball = (q: number) => area((a) => 2 * Math.PI * q * q * Math.sin(a), 0, Math.PI, 400); return (I * ball(r1)) / ball(r1 * k); },
      };
    }
    if (kind === 1) {
      const r1 = r.pick([50, 100, 200, 300, 500]), E1 = r.pick([0.3, 0.5, 0.6, 1, 1.2, 1.5, 2]);
      if (E1 * r1 > 400) return null;
      return {
        question: `${num(r1)} m from a transmitter, its wave has a field of ${E1} V/m. You move away until each square meter gets ${k * k} times less energy. How strong is the field there?`,
        right: { value: E1 / k, why: `Energy goes as the square of the field, so ${k * k} times less energy means a field weaker by a factor of √${k * k} = ${k}: ${num(E1 / k)} V/m.` },
        wrong: [
          { value: E1 / (k * k), why: `You made the field ${k * k} times weaker, like the energy. But energy goes as the square of the field.`, mistake: "field-or-energy", work: [`${E1} / ${k * k} = ${num(E1 / (k * k))} V/m`] },
          { value: E1 * k, why: "You multiplied. With less energy, the field has to be weaker.", mistake: "upside-down", work: [`${E1} × ${k} = ${num(E1 * k)} V/m`] },
          { value: E1 / k ** 4, why: "You squared where you needed the root. To get from energy to field, you take the square root.", mistake: "field-or-energy", work: [`${E1} / ${k * k}² = ${num(E1 / k ** 4)} V/m`] },
        ],
        typed: { unit: "V/m", hint: "Energy goes as the square of the field. So how do you get back from energy to field?" },
        solution: ["The energy on each square meter goes as the square of the field.", `With ${k * k} times less energy, the field is weaker by a factor of √${k * k} = ${k}.`, `${E1} / ${k} = ${num(E1 / k)} V/m. You're then ${times(k)} as far away, at ${num(r1 * k)} m.`],
        sense: `Check it the other way: if the field is weaker by a factor of ${k}, the energy is less by a factor of ${k} × ${k} = ${k * k}.`,
        proof: () => solve((e) => 0.5 * 8.854e-12 * (E1 * E1 - k * k * e * e) * 1e12, 0, E1),
      };
    }
    const far = r.pick([2, 3, 4, 5, 6, 8, 12, 15, 20]), n = k * k;
    if (far * k > 80) return null;
    return {
      question: `A small transmitter can be received up to ${far} km away. Then it's replaced by one with ${n} times the power. How far does it reach now, in kilometers? The receiver needs the same field as before, and nothing is in the way.`,
      right: { value: far * k, why: `${n} times the energy means √${n} = ${k}, so ${times(k)} the field at every place. The field falls as 1/r, so you find the same field ${times(k)} as far out.` },
      wrong: [
        { value: far * n, why: `You let the range grow like the power. But ${n} times the energy is only ${times(k)} the field, because energy goes as the square.`, mistake: "field-or-energy", work: [`${far} × ${n} = ${num(far * n)} km`] },
        { value: far, why: "The field is stronger everywhere now, so the place where it's just strong enough is farther out.", mistake: "one-part-only", work: ["The receiver is the same, so the range is the same."] },
        { value: far * Math.sqrt(k), why: "You took the root twice. You need it once, to go from energy to field. From field to distance it's one to one.", mistake: "field-or-energy", work: [`√${k} = ${num(Math.sqrt(k))}`, `${far} × ${num(Math.sqrt(k))} = ${num(far * Math.sqrt(k))} km`] },
      ],
      typed: { unit: "km", hint: "First find how many times stronger the field is everywhere. Then use that it falls as 1/r." },
      solution: [`The energy at every place is ${n} times as large.`, `Energy goes as the square of the field, so the field is √${n} = ${k} times as strong.`, `It falls as 1/r, so it drops to the old limit at ${times(k)} the old distance: ${k} × ${far} = ${far * k} km.`],
      sense: `That's a poor bargain: ${n} times the power for ${times(k)} the range. A better antenna or a better receiver is often cheaper.`,
      proof: () => solve((x) => n / (4 * Math.PI * x * x) - 1 / (4 * Math.PI * far * far), 0.1, 1e5),
    };
  }
  if (r.chance(0.5)) {
    const r1 = r.pick([2, 3, 4, 5, 6, 10]), E1 = r.pick([1.2, 2, 3, 4, 5, 6, 8, 9]), t = 10 * r.int(1, 10), r2 = r1 + C * t, E2 = (E1 * r1) / r2, who = r.pick(["a small lamp that flashes", "a spark", "a tiny antenna", "a small radar"]);
    return {
      question: `A round pulse of light travels outward from ${who}. When its crest is ${r1} m out, its field is ${E1} V/m. How strong is the crest ${t} billionths of a second later? Light travels 0.3 m in a billionth of a second.`,
      right: { value: E2, why: `By then the crest is at ${r1} + ${num(C * t)} = ${num(r2)} m. Its field falls as 1/r: ${E1} × ${r1} / ${num(r2)} = ${num(E2)} V/m.` },
      wrong: [
        { value: (E1 * r1) / (C * t), why: `You used ${num(C * t)} m, which is only how far it went since then. The crest was already ${r1} m out, so now it's at ${num(r2)} m.`, mistake: "one-part-only", work: [`${E1} × ${r1} / ${num(C * t)} = ${num((E1 * r1) / (C * t))} V/m`] },
        { value: E1 * (r1 / r2) ** 2, why: "You let the field fall as the square of the distance. That's the rule for the energy.", mistake: "field-or-energy", work: [`${E1} × (${r1} / ${num(r2)})² = ${num(E1 * (r1 / r2) ** 2)} V/m`] },
        { value: E1, why: "It's true that the shape slides on unchanged, but that shape is r times the field. The field itself is divided by r.", mistake: "one-part-only", work: [`f stays the same, so the field stays ${E1} V/m.`] },
      ],
      typed: { unit: "V/m", hint: "How far from the source is the crest by then? Field times r stays the same." },
      solution: ["A round wave is f(r − c t)/r. The crest moves outward at speed c, and its field times r stays the same.", `In ${t} billionths of a second it travels 0.3 × ${t} = ${num(C * t)} m, from ${r1} m to ${num(r2)} m.`, `Field times r is ${E1} × ${r1} = ${num(E1 * r1)}.`, `So the field is now ${num(E1 * r1)} / ${num(r2)} = ${num(E2)} V/m.`],
      sense: `The pulse as a whole still has all its energy. It's just spread over a sphere with ${num(round((r2 / r1) ** 2))} times the area.`,
      // Another way: u = r ψ obeys the plain equation along a line. Let the crest run in small steps and thin it out as the ball grows.
      proof: () => { let at = r1, e = E1; const n = 20000, dr = (C * t) / n; for (let i = 0; i < n; i++) { const next = at + dr; e -= (e * dr) / (at + dr / 2); at = next; } return e; },
    };
  }
  const r1 = r.pick([4, 5, 6, 8, 10, 12]), gap = 3 * r.int(1, 4), r2 = r1 + gap, late = gap / C, E = r.some([1, 2, 3, 4, 5, 6, 7, 8, 9], 6), i = r.int(1, 3), start = 10 * r.int(2, 9), clock = E.map((_, j) => start + 10 * j), when = clock[i] + late, value = (E[i] * r1) / r2;
  const shown = i + late / 10 < 6 ? E[i + late / 10] : E[5];
  return {
    question: `${r1} m from a small source of round waves, an instrument writes down the field every 10 billionths of a second. At times ${clock.slice(0, 5).join(", ")} and ${clock[5]} it shows ${E.slice(0, 5).join(", ")} and ${E[5]} V/m. What does a second instrument, ${r2} m from the source, show at time ${num(when)}? Light travels 0.3 m in a billionth of a second.`,
    right: { value, why: `The news needs ${gap} / 0.3 = ${num(late)} billionths of a second for the extra ${gap} m. So it's what the first one showed at time ${clock[i]}, ${E[i]} V/m, multiplied by ${r1}/${r2}: ${num(value)} V/m.` },
    wrong: [
      { value: E[i], why: `You've got the right time: this piece passed the first instrument at ${clock[i]}. But a round wave gets weaker on the way, so you have to multiply by ${r1}/${r2}.`, mistake: "one-part-only", work: [`At time ${clock[i]}: ${E[i]} V/m`] },
      { value: E[i] * (r1 / r2) ** 2, why: "You let the field fall as the square of the distance. That's the rule for the energy.", mistake: "field-or-energy", work: [`${E[i]} × (${r1}/${r2})² = ${num(E[i] * (r1 / r2) ** 2)} V/m`] },
      { value: (shown * r1) / r2, why: `You used a value the first instrument showed later. The news takes ${num(late)} billionths of a second to get from one to the other, so look back by that much.`, mistake: "one-part-only", work: [`${shown} × ${r1}/${r2} = ${num((shown * r1) / r2)} V/m`] },
      { value: (E[i] * r2) / r1, why: "The fraction is upside down. Farther out, the field has to be weaker.", mistake: "upside-down", work: [`${E[i]} × ${r2}/${r1} = ${num((E[i] * r2) / r1)} V/m`] },
    ],
    typed: { unit: "V/m", hint: "There are two steps. When did this piece of the wave pass the first instrument? And how much weaker is it at the second?" },
    solution: [`The second instrument is ${gap} m farther out, and the wave needs ${gap} / 0.3 = ${num(late)} billionths of a second for that.`, `So what it shows at time ${num(when)} passed the first one at ${num(when)} − ${num(late)} = ${clock[i]}. There it was ${E[i]} V/m.`, `The field of a round wave falls as 1/r, so we multiply by ${r1}/${r2}.`, `${E[i]} × ${r1}/${r2} = ${num(value)} V/m.`],
    sense: "The second instrument draws the same curve as the first, just later and flatter.",
    // Another way: find the curve f from the first instrument, f(r − c t) = r × field, and put in the second place and time.
    proof: () => { const f = new Map(clock.map((t, j) => [Math.round((r1 - C * t) * 1000), r1 * E[j]])); return f.get(Math.round((r2 - C * when) * 1000))! / r2; },
  };
}

const ideas: Idea[] = [
  {
    id: "uneven-changes", name: "Uneven here, changing there",
    spot: "The question asks what keeps a wave going, why it doesn't die out where both fields are zero, or how fast one field changes because of the other.",
    teach: [
      "Stand chest-deep in the ocean and let a wave roll by. When does the water climb fastest? Not when the crest reaches you, because there it's at its highest and for a moment goes neither up nor down. It climbs fastest on the steep front, halfway up. The steeper the front, the faster the water rises.",
      "The two fields do this to each other. Say E is 100 V/m here and 130 V/m one meter farther on. That slope of 30 makes B change by 30 teslas each second, which is only 0.03 millionths of a tesla in a billionth of a second. If E were 1,000 V/m in both places, B wouldn't change at all.",
      "It works the other way around too: where B is steep, E changes. And that's all a wave needs. Each field is steep somewhere, so the other one changes there and becomes steep itself, and so on. It doesn't take a source, or any stuff to travel through.",
      "Watch the signs. Both rules have a minus, so where E climbs along the direction of travel, B goes down. That's what makes the pattern move along instead of growing without end.",
    ],
    see: {
      demo: { plot: "emwave" },
      guess: "At time 0 both fields are zero at 3 m, and at 0.75 m both are at a crest. Pick those two places. Which one will have changed more after half a billionth of a second? Guess, then move the time to 0.5 ns, and on to 2.5 ns.",
      saw: "After 0.5 ns the place that was at zero is already down to −0.31, while the crest has only dropped from 1 to 0.95. After 2.5 ns they've traded places: at 3 m the field is at its lowest, and where the crest was it's zero. The zero was the busiest place of all.",
    },
    plan: [
      "Write down the field you know at two places, here and a step farther on.",
      "Slope: the difference divided by the distance. The size by itself does nothing.",
      "Rate of change of B = −(slope of E). Rate of change of E = −c² × (slope of B).",
      "If the slope is zero, the other field stays as it is, no matter how big this one is.",
    ],
    say: {
      ask: "A light wave has places where both fields are zero. Why doesn't the wave stop there?",
      points: ["What acts is the slope of a field, not its size", "At a zero the wave crosses from one side to the other, so it's steepest there", "A steep E changes B, and a steep B changes E", "So a moment later both are there again"],
      model: "Because the laws don't ask how big a field is. They ask how uneven it is. Where the wave crosses zero, each field goes from one side to the other, and that's where it's steepest. A steep E makes B change, and a steep B makes E change, so both change fastest right there. A moment later neither one is zero, and the zero has moved on.",
    },
    step: "Each one feeds the other",
    before: { lesson: "maxwells-equations", what: "the four laws, and how each field, when it changes, makes the other one circle around it" },
    make: uneven,
  },
  {
    id: "across-the-way", name: "Only sideways, and in two ways",
    spot: "The question is which way E, B and the wave point, or what two polarizations do together, in step or with one of them late.",
    teach: [
      "Tie a rope to a tree and hold the other end. You can shake it up and down, left and right, or along any slant, and every slant is just some of the first plus some of the second. So there are two ways to shake it, not three. Pushing along the rope doesn't send anything you could see.",
      "For light the third way is ruled out for a deeper reason. Suppose the part of the field along the direction of travel were 5 V/m here and 8 V/m a step farther on. Then more would flow out of the box in between than into it, and that takes a charge in the box. There isn't one. So that part of the field is the same everywhere, and an even field isn't a wave.",
      "B has to point sideways too, at a right angle to E. Your right hand tells you to which side: point your fingers along E, curl them toward B, and your thumb shows where the wave goes. A wave going north with E pointing up has its B pointing east.",
      "The two ways don't affect each other. Treat each one as its own wave, and combine the two arrows at the end with the Pythagorean theorem. If one of them runs late, the two crests come at different moments, and the tip of the arrow traces an ellipse or a circle.",
    ],
    see: {
      demo: { plot: "tippath" },
      guess: "At 0° the tip runs along a slanted line, and at 90° it goes counterclockwise around a circle. Find another delay that gives a circle. Which way will it go around? And when do you get a line again?",
      saw: "At 270° there's a circle too, but it goes clockwise. At 180° and 360° it's a line, slanted the other way at 180°. In between you only get ellipses. All of that comes from two equal waves and one delay.",
    },
    plan: [
      "Mark the direction of travel. E and B have no part along it.",
      "For directions use your right hand: fingers along E, curl them toward B, thumb along the direction of travel.",
      "Split E into its two sideways parts, and treat each one as its own wave.",
      "Is one of them late? Then work out both at the same moment.",
      "Combine the two parts at a right angle: square, add, take the root.",
    ],
    say: {
      ask: "Why are there only two kinds of polarization, when space has three directions?",
      points: ["A field that waved along the direction of travel would be stronger here and weaker there", "Then field lines would start or end in empty space, and that takes charges", "So only the two sideways directions are left", "Every slant is a mixture of those two"],
      model: "A light wave can't shake along its direction of travel. For that, the field would have to be stronger at one place on its path than at the next, and then field lines would start in empty space, where there are no charges. So only the sideways directions are left. They make up a flat plane, and a plane has two directions, say up and to the left. Any slant is a mixture of those two.",
    },
    step: "Never along the way",
    before: { lesson: "polarization", what: "what it means that light shakes one way or another, and how sunglasses use that" },
    make: sideways,
  },
  {
    id: "in-step", name: "B stays in step with E",
    spot: "You know one field and want the other, or two waves run into each other and you want E, B or the energy where they overlap.",
    teach: [
      "Remember one pair: 300 V/m goes with one millionth of a tesla. Half the E, half the B. In a wave traveling one way that's true at every place and every moment, so the two curves have the same shape, the same crests and the same zeros.",
      "Now let a wave come from the other side. Its E may look exactly the same, but its B is flipped. So for the wave going right we write B = +E/c, and for the one going left B = −E/c. The sign tells you which way each wave is going.",
      "Let the two meet, each with 60 V/m pointing up. For E that's 60 + 60 = 120 V/m. For B it's 0.2 − 0.2 = 0. So where did the energy go? Energy goes as the square of the field, so twice the E means 4 times the energy that one wave had in its E. That's exactly what the four fields of the two waves had before. Nothing is missing. For a moment, it's all in E.",
      "So B = E/c is a rule for one wave alone. As soon as there are two, work out each one by itself and add at the end.",
    ],
    see: {
      demo: { plot: "twopulses" },
      guess: "Set the second pulse to half its size, 0.5. Stop the time at 13.5 ns, when the two are right on top of each other. How big will the electric field be there, and how big the magnetic one? Then let time run on. Which pulse comes out on the right?",
      saw: "The electric field is 1.5 and the magnetic one 0.5, because the electric fields add and the magnetic ones subtract. Afterward the big pulse is on the right and the small one on the left. If they had bounced, it would be the other way around.",
    },
    plan: [
      "How many waves are there, and which way is each one going?",
      "For each one, B = E/c, with a minus sign if it's going the other way.",
      "Add the electric fields with their signs, and the magnetic fields with theirs.",
      "For the energy, square the sums. E and c B count equally.",
    ],
    say: {
      ask: "Two flashes meet, and for a moment there's no electric field at all. How do they know how to go on?",
      points: ["E is zero, but B is twice as big as in one flash", "At that moment all the energy is in B", "This B is uneven, so it makes E change right away", "The two waves just passed through each other"],
      model: "Only the electric fields have canceled. The magnetic fields point the same way at that moment, so B is twice as strong, and all the energy is in it. And since B is big in one place and small right beside it, it makes E change right away. A moment later E is back, and each flash goes on as if it had never met the other.",
    },
    step: "How big is B?",
    make: inStep,
  },
  {
    id: "sliding-shape", name: "A shape that slides, a record of the past",
    spot: "A source is switched on and off, or shaken, and you're asked what is where and when: the length of a wave, a snapshot, or the field at one place.",
    teach: [
      "Think of the belt at an airport that brings out the bags. It moves at one speed, whatever is on it, and the bag that went on first has gone the farthest. If the bags go on faster, the belt doesn't speed up. The bags just end up closer together.",
      "Empty space works like that belt, and its speed is c: 0.3 m in a billionth of a second. The source puts its field on the belt, moment by moment. A source that runs for 10 billionths of a second makes a piece 3 m long. One that shakes 100 million times a second puts down crests 3 m apart.",
      "To find the field at some place, look back. The distance divided by c tells you how old the news is, so ask what the source was doing that long ago. Or, if you know the field everywhere at time 0, ask where the piece in front of you was back then. That's what f(x − c t) means.",
      "And don't mix up two kinds of picture. A snapshot shows many places at one moment, with the newest part next to the source. A record shows one place over time, with the oldest part first.",
    ],
    see: {
      demo: { plot: "sheetpulse" },
      guess: "Let the sheet run for 5 ns and set the time to 20 ns. Where will the slab be, and how thick will it be? And which of its two edges was made when the sheet was switched on?",
      saw: "The slab on the right reaches from 4.5 m to 6.0 m, so it's 1.5 m thick. Its outer edge, at 6 m, was made when the sheet was switched on. The inner edge was made when it was switched off, 5 ns later. The sheet has been still for a long time now, and there's no field left beside it.",
    },
    plan: [
      "Is it a snapshot, with places along the bottom, or a record at one place, with times?",
      "Work out how old the news is: the distance divided by c.",
      "Go back that far in time. What was the source doing then?",
      "A plane wave brings it to you unchanged, and at speed c whatever the frequency.",
    ],
    say: {
      ask: "Radio waves at 100 MHz and light have the same speed. How can that be, when light shakes millions of times faster?",
      points: ["There's only one speed in the wave equation, c", "Any shape slides along at that speed", "Shaking faster puts the crests closer together", "So light has much shorter waves, not faster ones"],
      model: "The speed is in the law, and the law doesn't mention the source. Any shape at all slides along at c. If the source shakes faster, the next crest leaves sooner, before the last one has gotten far, so the crests end up closer together. In light they're less than a thousandth of a millimeter apart, and in a 100 MHz radio wave they're three meters apart, but both travel at the same speed.",
    },
    step: "Who draws the shape?",
    make: sliding,
  },
  {
    id: "neighbors-decide", name: "The neighbors push on the rate",
    spot: "You know the field at a point and right around it, and you want to know what the wave equation says will happen there.",
    teach: [
      "Imagine people standing in rows, each tied to all their neighbors by rubber bands and able to move only up and down. If you're lower than your neighbors are on average, the bands pull you up. If some are higher and some lower by equal amounts, the pulls cancel. It doesn't matter how high off the ground you all are.",
      "The field at a point feels its neighbors like that. Say it's 5 V/m, with 8 on the left and 6 on the right. The neighbors average 7, so the point is pushed up. With 7 and 3 they average 5, and there's no push.",
      "Here's the part that's easy to miss. A push doesn't move you right away. If you were on your way down, the bands first slow you down, then stop you, and only then lift you. So keep three numbers apart: the value, the rate at which it's changing now, and the push that changes this rate.",
      "The full rule along a line is: push = c² × (left + right − 2 × middle) / (step)². In space there are six neighbors instead of two. If you know the field and its rate everywhere, this rule gives you the next moment, and then the one after that. That's how computers follow light.",
    ],
    see: {
      demo: { plot: "emwave" },
      guess: "At time 0 there's a crest at 0.75 m, and at 1.5 m the field is zero. Go to 0.5 ns and then to 1 ns, and write down the electric field at both places each time. Where does the rate of change grow, and where does it stay nearly the same?",
      saw: "At the crest you get 1, then 0.95, then 0.81. It lost 0.05 in the first step and 0.14 in the second, so its rate is growing quickly, because both neighbors of a crest are lower. At 1.5 m you get 0, then 0.31, then 0.59. Those steps are nearly the same, because there one neighbor is higher and the other is lower.",
    },
    plan: [
      "Take the average of the neighbors in every direction.",
      "If it's higher than the point, the push is up. If it's lower, the push is down. If it's equal, there's no push.",
      "Ask which way the field is changing now, and how fast.",
      "The push changes that rate. It doesn't set the field, and it doesn't turn it around right away.",
    ],
    say: {
      ask: "If every point is pulled toward the average of its neighbors, why doesn't the field soon even out and go still?",
      points: ["The pull changes the rate, not the field itself", "When the point reaches the average, the pull is gone but it's still moving", "So it shoots past and then gets pulled back", "That overshooting is the wave"],
      model: "It would if the neighbors set the field directly. But they only change how fast it's changing. By the time a point reaches the average of its neighbors, the pull is zero, but the point is moving at full speed. So it shoots right past, and only then gets pulled back. That never stops, and the overshooting travels from place to place. That's the wave.",
    },
    step: "In all directions",
    make: neighbors,
  },
  {
    id: "round-waves", name: "Round waves thin out as 1/r",
    spot: "A small source sends waves in all directions, and you want the field, the energy or the range at another distance.",
    teach: [
      "Imagine the paint on a balloon when you blow it up to twice its width. The same paint now has to cover 4 times the area, so it's only a quarter as thick. The energy in a flash of light is like that paint. Its sphere keeps growing, and nothing gets added.",
      "Now we go from energy to field. Energy goes as the square of the field, so a quarter of the energy means half the field, because half times half is a quarter. At twice the distance the field is halved, and at ten times the distance it's a tenth. As a formula, that's f(r − c t)/r.",
      "That's why light gets so far. The field of a charge at rest falls as 1/r², so at 1,000 times the distance only a millionth is left. A wave still has a thousandth.",
      "Here's a handy way to work: field times distance stays the same all the way out. A crest with 6 V/m at 10 m has 60 for this product, so at 30 m it has 2 V/m. When it gets there is a separate question: 20 m farther, at 0.3 m in a billionth of a second.",
    ],
    see: {
      demo: { plot: "roundwave" },
      guess: "At time 0 there's a crest at 3 m, where the outline is at 0.33. Move the time to 20 ns and follow this crest. Where will it be, and how high?",
      saw: "It's at 9 m, because it traveled 6 m in 20 ns, and it touches the outline at 0.11. That's three times as far out and a third as high. The distance from crest to crest is still 3 m. Change the frequency, and the crests move closer together or farther apart, but the outline stays the same.",
    },
    plan: [
      "Does the question want the field, or the energy on each square meter?",
      "How many times farther is it, measured from the source?",
      "Field: divide by that number. Energy: divide by its square.",
      "To get from energy to field take the root, and from field to energy the square.",
      "If there's a time, first find where the crest is by then: starting distance + c × time.",
    ],
    say: {
      ask: "Space probes far beyond the planets can still be heard with big dishes on Earth. Why does their signal get through, when the field of a charge would be lost?",
      points: ["The field of a wave falls as one over the distance", "The field of a charge at rest falls as the square of the distance", "Far away, that makes an enormous difference", "The energy still falls as the square, so the dishes have to be big"],
      model: "The field of a wave falls only as one over the distance, so a thousand times as far away there's still a thousandth of it. The field of a charge at rest falls as the square of the distance, so only a millionth would be left. The energy of the wave on each square meter does fall as the square, and that's why the dishes have to be so big. But it never falls faster than that.",
    },
    step: "Round waves",
    before: { lesson: "electromagnetic-radiation", what: "why the field of light falls as one over the distance, while the field of a charge at rest falls faster" },
    make: roundWave,
  },
  {
    id: "outward-only", name: "The equation offers two, we take one", concept: true,
    spot: "The question is about waves that travel inward, film run backward, or why we leave out a solution.",
    teach: [
      "Say you want to fence in a square garden of 25 square meters. The equation x² = 25 has two solutions, 5 and −5, and both are correct. You take 5, because you know something the equation doesn't: a garden can't have a side less than zero. The equation offers, and you choose.",
      "The equation for round waves offers two as well. One travels outward and gets weaker, f(r − c t)/r. The other travels inward and gets stronger, f(r + c t)/r. Both move at c, and both obey the law exactly. They have to, because time only comes into the law as the rate of a rate. Run time backward and you get two minus signs, which make a plus.",
      "What we know, and the equation doesn't, is the story. First the lamp is switched on, and then there's light. A wave coming in from all sides before the lamp has done anything would need its own cause, with every bit of the walls shaking in exactly the right way.",
      "You can really make waves like that if you go to the trouble, with a curved mirror or a ring of loudspeakers. So the incoming wave isn't forbidden. It just never shows up on its own.",
    ],
    see: {
      demo: { plot: "roundwave" },
      guess: "Set the time to 40 ns and then slowly pull it back to 0, so that you're running the film backward. What do the crests do? Can you find a place where the graph shows something a wave couldn't do?",
      saw: "The crests run inward, from 12 m to the source, and grow as they get closer. Nothing about it looks wrong, with the same speed and the same 1/r outline. The curve alone can't tell you which way the film should run. For that you have to know what happened first.",
    },
    plan: [
      "First ask whether it obeys the wave equation. For f(r + c t)/r the answer is yes.",
      "Then ask what was there before. Did something make this wave?",
      "If the source is the cause, take the wave that leaves after the source acts: t − r/c.",
      "If a wave does run inward, look for what arranged it, like a mirror.",
    ],
    say: {
      ask: "You leave out a solution just because you don't like it. Isn't that cheating?",
      points: ["Both solutions obey the equation", "An equation gives everything that's possible, not what actually happened", "We know nothing came in from outside before the lamp was on", "That's a fact from experience, and we say openly that we're adding it"],
      model: "It would be cheating to say that the equation forbids it, because it doesn't. The equation gives every wave that's possible in empty space. Which of them is really there depends on what happened before. If I know that nothing came in from the walls and the lamp was the only cause, then only the outgoing wave fits. I'm adding that from experience, and I say so.",
    },
    step: "The one that never comes",
    make: fromCases({
      1: [
        (r) => {
          const [scene, back] = r.pick([["A camera flash goes off in a dark room", "Light comes from all the walls, shrinks toward the flash and disappears into it"], ["A pebble drops into a still pond", "Rings run inward, meet at one spot, and a pebble jumps out"], ["A spark jumps in a dark hall", "Light runs inward from everywhere and ends in the spark"], ["A radio tower sends out one short pulse", "A round wave comes in from far away and disappears into the tower"]] as const);
          return {
            question: `${scene}, and someone films it. Then the film is run backward. ${back}. Which law of waves does this film break?`,
            right: ["None, because waves can travel inward too", "The laws of waves work equally well both ways in time. The film shows something that's possible but never happens on its own."],
            wrong: [["The wave equation, because it only allows waves that travel outward", "Put in f(r + c t)/r and you'll see that it works just as well as the other one. The equation allows both.", "forbidden-by-law"], ["The rule that nothing is faster than light", "In the film the wave runs inward at the same speed it ran outward before.", "forbidden-by-law"]],
            solution: ["Turn time around in the wave equation, and every rate of change gets a minus sign.", "But the equation has the rate of a rate. That gets two minus signs, and they cancel.", "So for every wave, the film run backward is a solution too, and no law of waves is broken."],
            sense: "Everyone watching would still laugh, because we know from experience which of the two really happens.",
            because: "The backward film shows a wave of the form f(r + c t)/r. Put it into the wave equation, and the two sides come out equal, just as they do for the forward film.",
          };
        },
        (r) => {
          const who = r.pick(["a lamp", "a small antenna", "the middle of a room", "a small grain of dust", "a glowing bead"]), out = r.chance(0.6);
          return {
            question: `Which of these is a round wave traveling ${out ? "outward from" : "inward toward"} ${who}?`,
            right: out ? ["f(r − c t)/r", "As t grows, r has to grow too, so that r − c t stays the same. So the shape moves outward."] : ["f(r + c t)/r", "As t grows, r has to shrink, so that r + c t stays the same. So the shape moves inward."],
            wrong: out ? [["f(r + c t)/r", "Follow a crest: r + c t stays the same, so r shrinks as t grows. This one travels inward.", "lost-sign"], ["f(r − c t), without the 1/r", "That would be a plane wave with r in place of x. A round wave gets weaker as its sphere grows.", "one-part-only"]] : [["f(r − c t)/r", "Follow a crest: r − c t stays the same, so r grows as t grows. This one travels outward.", "lost-sign"], ["Neither, because an incoming wave isn't a solution", "It is a solution, just as good as the other. We only leave it out when nothing has sent such a wave.", "forbidden-by-law"]],
            solution: ["Follow one crest. It's wherever the expression in the brackets has a certain value.", out ? "As time goes on, c t grows. For r − c t to stay the same, r has to grow just as fast." : "As time goes on, c t grows. For r + c t to stay the same, r has to shrink just as fast.", `So the crest moves ${out ? "outward" : "inward"} at speed c.`, "The 1/r is there because the same energy covers a sphere whose size keeps changing."],
            sense: out ? "The minus sign feels like going backward, but it just says that farther out you see older news." : "Near the center a wave like this gets very strong, because its sphere gets small.",
            because: out ? "Test it with numbers. A crest at r = 1 m at time 0 has the value 1 in the brackets. When c t is 5 m, you need r = 6 m to get 1 again." : "Test it with numbers. A crest at r = 6 m at time 0 has the value 6 in the brackets. When c t is 5 m, you need r = 1 m to get 6 again.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), what = r.pick(["a lamp that's switched on at noon", "an antenna that starts sending at noon", "a flash that goes off at noon"]);
          return {
            question: `${who} is working out the waves from ${what}. The equation also gives ${who} a wave that's heading for the center before noon. What should ${who} do with it?`,
            right: ["Leave it out, because nothing was there to send it", "The equation can't know what was there before noon, so this choice comes from experience, not from the equation."],
            wrong: [["Look for a mistake, because a correct equation can't give a wrong wave", "There's no mistake. The equation gives every possible wave, and this one is possible.", "forbidden-by-law"], ["Keep half of each, because both are solutions", "It's true that any mixture obeys the equation. But with half of each, there would still be a wave before noon.", "one-part-only"]],
            solution: ["The equation tells you how waves travel in empty space. It doesn't tell you which waves are there.", "That depends on what happened before. Here, there was nothing before noon.", "An incoming wave would have been there before noon, so it doesn't fit, and only the outgoing one is left."],
            sense: "It's like dropping the answer −5 when you solve for the side of a garden.",
            because: "If the room was dark all morning, the field and its rate of change were zero everywhere, and from zero the equation can't make an incoming wave.",
          };
        },
        (r) => {
          const what = r.pick(["the wave equation", "the equation for light in empty space", "the equation for round waves"]);
          return {
            question: `Suppose time ran backward. How would you have to change ${what}?`,
            right: ["Not at all, because two minus signs cancel", "It contains the rate of a rate. Turning time around puts in one minus sign for each of the two rates."],
            wrong: [["The c would have to become −c", "The equation only has c² in it, and (−c)² is the same as c², so nothing would change.", "lost-sign"], ["It would be completely wrong, because waves only travel outward", "The equation doesn't say that waves travel outward. We add that ourselves.", "forbidden-by-law"]],
            solution: ["Look at how time comes in: only as the second rate of change.", "When a film runs backward, every rate flips, so what was rising now falls.", "The rate of a rate flips twice, which brings it back to what it was. So the equation stays the same."],
            sense: "The path of a thrown ball is like that too. Run the film backward, and it looks just as possible.",
            because: "Take any solution, say f(x − c t), and put −t in place of t. You get f(x + c t), which solves the very same equation.",
          };
        },
      ],
      2: [
        (r) => {
          const [thing, how] = r.pick([["A curved mirror", "takes sunlight and sends it to one point"], ["A ring of loudspeakers", "is timed so that all the sounds meet in the middle"], ["A satellite dish", "gathers a plane radio wave and sends it to the receiver in front of it"], ["The curved reflector of a solar cooker", "sends all its sunlight to the pot"]] as const);
          return {
            question: `${thing} ${how}. So here's a wave that travels inward and gets stronger. Does that mean we were wrong to leave out the incoming wave of a lamp?`,
            right: ["No, because this wave has a cause that came before it", "For the lamp there isn't one. We never said that such waves are impossible. We only leave them out when nothing has made them."],
            wrong: [["Yes, incoming waves should always be included", "Only if something has sent them. In a dark room with one lamp, nothing has.", "one-part-only"], ["No, because this isn't really a wave that travels inward", "It is. It runs toward a point and gets stronger, exactly as the second solution says.", "forbidden-by-law"]],
            solution: ["Incoming waves obey the equation, so they can exist.", "Here something has arranged them: the shape or the timing makes all the parts arrive together.", "Around a lamp in a dark room nothing does that, so there we leave the incoming wave out."],
            sense: "It takes a carefully made shape or careful timing. Bare walls never do it by chance.",
            because: "Cover the device with a cloth, and the incoming wave is gone. So the device made it, and it wasn't there on its own.",
          };
        },
        (r) => {
          const pool = r.pick(["the round basin of a fountain", "a round pan of water", "a round kiddie pool"]), thing = r.pick(["a drop falls", "a pea falls", "a marble drops"]);
          return {
            question: `In ${pool}, ${thing} exactly in the middle. A ring runs outward, bounces off the rim and comes back to the middle. What does the returning ring show?`,
            right: ["That an inward wave obeys the laws, once something has made it", "Here the rim made it. The outgoing ring hit the rim everywhere at the same moment, so what comes back is a ring with perfect timing."],
            wrong: [["That the middle pulls the ring back, because that's where it started", "The middle doesn't do anything anymore. The rim turned the ring around, and after that it traveled by itself.", "needs-help"], ["That water follows different laws from light, where no wave can travel inward", "The simple wave equation is much the same for both, and it has incoming waves in both cases.", "forbidden-by-law"]],
            solution: ["The ring reaches the rim everywhere at once, because it started in the middle.", "Every piece of the rim sends the water back, all at the same moment.", "So a ring travels inward, just like the second solution, and gets higher as it shrinks."],
            sense: "If it starts off to one side, the ring comes back as a tangle. The timing is what matters.",
            because: "Run the film backward, and the returning ring looks like the ring on its way out, which everybody accepts as a proper wave.",
          };
        },
        (r) => {
          const r1 = r.pick([10, 12, 20, 30]), k = r.pick([2, 4, 5]), who = r.pick(["A mirror sends", "A ring of antennas sends", "Someone manages to send"]);
          return {
            question: `${who} a round wave inward. At ${r1} m from the center its field has a certain strength. What has happened to the field by the time the wave has shrunk to ${num(r1 / k)} m?`,
            right: [`It's ${times(k)} as strong`, "The 1/r works in this direction too, because the same energy sits on a smaller and smaller sphere."],
            wrong: [[`It's ${weaker(k)}, because waves get weaker as they travel`, "They get weaker when they spread out. This one is closing in.", "every-field-fades"], [`It's ${k * k} times as strong`, "That's how much more energy lands on each square meter. The field goes as the root of that.", "field-or-energy"]],
            solution: ["The incoming solution is f(r + c t)/r, with the same 1/r.", `The distance has gone from ${r1} m to ${num(r1 / k)} m, ${SHARE[k]} of what it was.`, `So the field is ${times(k)} as strong, and each square meter gets ${k * k} times the energy.`],
            sense: "That's how a magnifying glass can burn paper: harmless sunlight gets hot where it comes together.",
            because: `The sphere has ${k * k} times less area and carries the same energy, so each square meter carries ${k * k} times as much, and the root of ${k * k} is ${k}.`,
          };
        },
        (r) => {
          const who = r.pick(PEOPLE);
          return {
            question: `${who} asks: "Where do Maxwell's equations say that light comes after the lamp is switched on?" What's the honest answer?`,
            right: ["Nowhere. We add it ourselves, from experience", "We choose the waves that leave after their source has moved. The equations for fields work equally well both ways in time."],
            wrong: [["In the minus sign of ∇ × E = −(rate of change of B)", "Turn time around, and B flips with it. Then the sign comes out right again, so it doesn't pick a direction of time.", "lost-sign"], ["In the wave equation, because c is positive", "It only has c² in it, and both the outgoing and the incoming wave fit.", "forbidden-by-law"]],
            solution: ["Look for something in the four laws that's different when time runs backward.", "There isn't anything. Flip time and B together, and all four are the same as before.", "So the rule that causes come first is something we add from what we see every day."],
            sense: "It's good to know which part of a result comes from the law and which part comes from us.",
            because: "Every solution has a twin that runs backward, so nothing in the equations can prefer one of the two.",
          };
        },
      ],
      3: [
        (r) => {
          const who = r.pick(["A doctor", "A team of researchers", "An engineer"]), [target, there] = r.pick([["A kidney stone", "the kidney stone"], ["A small crack in a block of steel", "the crack"], ["A small glass bead", "the bead"]] as const);
          return {
            question: `${who} sends sound into a jumble of obstacles. ${target} among them sends back an echo. Hundreds of small devices all around, each one both a microphone and a loudspeaker, record it. Then each one plays its recording backward, last part first. What happens?`,
            right: [`A wave runs inward and comes together at ${there}`, "The film run backward is a solution too, and the devices all around supply the exact timing it needs."],
            wrong: [["Nothing special, because a wave traveling inward isn't a real solution", "It is a real solution. Usually nobody supplies the timing, but here the recordings do.", "forbidden-by-law"], ["The sound spreads out as before and gets weaker", "Each device alone would do that. Together, with the right timing, they add up to the old wave run backward.", "every-field-fades"]],
            solution: ["Sound obeys a wave equation like the one for light, so for every solution the film run backward is a solution too.", "To start that backward film you need the right shaking all around at the right moments, and that's exactly what the recordings are.", `So the wave retraces its path through the jumble and comes together at ${there}.`],
            sense: "People really do this with sound. It's called a time-reversal mirror, and it has been tested for breaking up kidney stones without surgery.",
            because: "At every device, the sound and its changes are the same as in the backward film, and from there the equation settles everything inside.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE);
          return {
            question: `${who} adds the two round solutions with opposite signs: [f(c t − r) − f(c t + r)]/r, with a smooth f. Close to the center the two nearly cancel, so the field stays finite there. What has to sit at the center?`,
            right: ["Nothing. This wave only passes through the center", "It comes in through empty space and goes out again on the other side. The field is finite and smooth, so the wave equation for empty space holds everywhere, even at the center."],
            wrong: [["A charge, because every round wave needs a source in the middle", "A wave that only travels outward does, because 1/r becomes infinite there. In this mixture the infinite parts cancel.", "needs-help"], ["This can't exist, because of the incoming part", "The incoming part obeys the equation too. It just has to be sent from somewhere far away.", "forbidden-by-law"]],
            solution: ["Each part alone becomes infinite at r = 0, so something other than empty space would have to be there.", "Now take the difference and go close to the center. The two values of f become nearly equal, and their difference shrinks just as r does.", "Divided by r, it stays finite. So the center is ordinary empty space.", "In other words, a round wave comes in, crosses at the center and goes out again as the outgoing part."],
            sense: "A round pool does the same: a ring traveling inward piles up in the middle and then runs outward again, with nothing sitting in the middle.",
            because: "Try f(s) = s. The bracket is then −2r, and divided by r it's −2 everywhere, a perfectly harmless value at the center too.",
          };
        },
        (r) => {
          const [thing, mess] = r.pick([["A cup falls and breaks", "the pieces fly back together"], ["A drop of ink spreads out in water", "the ink gathers into a drop again"], ["A lamp sends light to the walls and warms them", "the walls cool down and send light into the lamp"], ["A stone splashes into a lake", "the waves come together and throw the stone out"]] as const);
          return {
            question: `${thing}. It never happens that ${mess}, although the basic laws of motion and of fields would allow it. Why not?`,
            right: ["It would take a perfectly arranged start", "A huge number of parts would have to move in just the right way. Of all the ways they could be moving, hardly any lead there. It's a matter of order and disorder."],
            wrong: [["A law we haven't found yet must forbid it", "The laws we know explain it well enough. It isn't forbidden, just hopelessly unlikely.", "forbidden-by-law"], ["It would create energy out of nothing", "Count it up: at every moment the backward film has exactly as much energy as the forward one.", "forbidden-by-law"]],
            solution: ["The basic laws work both ways in time, so the backward film breaks none of them.", "But it needs a start where every part moves in exactly the right way.", "That doesn't happen by chance, because vastly more ways of moving lead to nothing of the kind.", "That's also why we choose the outgoing wave: the incoming one needs exactly that kind of start."],
            sense: "You can see it with a deck of cards. Shuffling mixes a sorted deck and never sorts a mixed one, though you could undo every single step.",
            because: "With only two or three parts, the backward film looks perfectly normal. It only starts to look impossible when there are very many.",
          };
        },
        (r) => {
          const km = r.pick([300, 600, 1500, 3000]), ms = km / 300;
          return {
            question: `An antenna changes its current at time 0. The equation also offers a wave that reaches the antenna exactly at time 0. Where was that wave ${num(ms)} ${ms === 1 ? "thousandth" : "thousandths"} of a second earlier?`,
            right: [`${num(km)} km away, all around the antenna`, "It travels at c, so it was that far out, running inward from every point of a sphere with that radius. Something at every one of those points would have had to send it at the right time."],
            wrong: [["Nowhere, it starts at the antenna at time 0", "That's the outgoing wave. The incoming one ends there at time 0.", "lost-sign"], ["Still inside the antenna", "Before time 0 the antenna hasn't done anything. An incoming wave comes from outside.", "needs-help"]],
            solution: ["The incoming wave is f(r + c t)/r. Its crest arrives at r = 0 when t = 0.", `Before that, t is negative, so r = −c t is positive: ${num(ms)} ${ms === 1 ? "thousandth" : "thousandths"} of a second earlier, r is ${num(km)} km.`, "It must have been there on all sides at once, in perfect timing with an antenna that hadn't done anything yet.", "That's why we leave it out. It would have to know in advance what the antenna was going to do."],
            sense: "For the outgoing wave the story is natural: it's at the antenna first and on the big sphere later.",
            because: "Picture the outgoing wave just as long after the change. It's on that very sphere, moving outward, and the incoming wave is just its film run backward.",
          };
        },
      ],
    }),
  },
  {
    id: "understood-not-pictured", name: "Understood, but not pictured", concept: true,
    spot: "The question is what a field really is, whether the arrows are really there, or how one arrow can hold all the waves in a room.",
    teach: [
      "Look at a weather map with arrows for the wind. The arrows are only ink, but the wind is real and takes your hat. An arrow is just a way to write down two facts at once, how strong and which way. It's the same with fields: the arrow E at a point says which way a charge there would be pushed, and how hard.",
      "But fields are stranger than wind. Behind the wind there's air. Behind the field there's nothing we can name, and nobody has ever found anything that's sitting at rest when the field is zero.",
      "Now ask a cyclist and a person on a bench about the wind at the same corner. On a calm day one feels wind in the face and the other feels none, so even the wind's arrow depends on who you ask. With fields it goes further: walk past a charge at rest, and besides its E you find a B that wasn't there before.",
      "So what's the same for everybody? The equations, and what happens: whether a charge hits the screen, whether the lamp warms your hand. Hold on to that. It's enough to build phones and to predict things nobody has seen yet.",
    ],
    plan: [
      "Ask what you could measure here: which way is a charge pushed, and how hard?",
      "Ask whether someone moving past would measure the same.",
      "At each point there's one E and one B. All the waves are contained in how those two shake.",
      "The drawing can be wrong and the field still real, because the field carries energy.",
    ],
    say: {
      ask: "If nobody can picture an electric field, how can physicists say they understand it?",
      points: ["To understand something is to know what it does", "The equations give the right answer for every experiment", "Pictures help, but every one of them fails somewhere", "The field is still real, because it carries energy and pushes charges"],
      model: "Understanding something doesn't mean having a photo of it in your head. It means knowing what it will do. For fields we know that exactly: tell me the charges and how they move, and I can work out what your phone receives. Arrows and lines help me think, but every picture is wrong somewhere, for example for someone moving past. The field itself is real. It warms my hand.",
    },
    step: "What do you picture?",
    make: fromCases({
      1: [
        (r) => {
          const n = r.pick([40, 60, 100, 200, 300]), place = r.pick(["your kitchen", "a classroom", "a train car", "an elevator with a glass wall"]);
          return {
            question: `The waves of ${n} radio stations, a lamp and several phones all pass through one point in ${place}. How many electric fields are there at that point?`,
            right: ["One, and all the waves are in its shaking", "Fields add up. So at each point and moment there's one arrow E, the sum of them all, and it shakes in a complicated way."],
            wrong: [[`More than ${n}, one for each wave, side by side`, "You can think of each wave by itself when you calculate. But a charge at that point only gets pushed one way at a time.", "picture-as-thing"], ["None, because so many waves cancel each other", "They have different directions, sizes and frequencies, so the sum changes all the time and is hardly ever zero.", "bounce-off"]],
            solution: ["Put a single charge at the point. At each moment it's pushed in one direction with one strength.", "So there's one E, the sum of what all the waves bring.", "All the stations are contained in how that one arrow shakes."],
            sense: "Your eardrum does the same thing. It has one position at each moment, and yet a whole orchestra is in its shaking.",
            because: "The laws only add, so the sum of many solutions is one solution. That's one field, not a crowd of them.",
          };
        },
        (r) => {
          const arrow = r.pick(["3 cm", "5 cm", "8 cm", "10 cm"]), E = r.pick([100, 200, 400, 500]);
          return {
            question: `In a drawing, the electric field at a point is shown by an arrow ${arrow} long, with "${E} V/m" next to it. What in space is really ${arrow} long there?`,
            right: ["Nothing. The length only stands for the strength", `The drawing says that a charge at the foot of the arrow is pushed with ${E} N for each coulomb. The arrow itself doesn't reach anywhere.`],
            wrong: [["The field, which reaches that far from the point", "The arrow is only about the point at its foot. Where its tip is drawn, the field has another arrow of its own.", "picture-as-thing"], ["The part of a field line that lies at this point", "Field lines only help us draw. They show directions, and they aren't made of pieces with a length.", "picture-as-thing"]],
            solution: ["An arrow is a way to write down two facts, a direction and a strength.", `The strength is ${E} V/m, and whoever drew it decided how many centimeters should stand for that.`, "In space, nothing has that length."],
            sense: "On a weather map a 1 cm arrow can stand for a storm, and nobody looks for it in the sky.",
            because: "Draw the same field at twice the scale, and the arrow is twice as long, though nothing has changed in space.",
          };
        },
        (r) => {
          const [from, to] = r.pick([["the Sun", "your face"], ["a lamp", "your hand"], ["a stove across the room", "your cheek"], ["a distant star", "the back of your eye"]] as const);
          return {
            question: `Someone says: "The electric field is just a trick for calculating. There's really nothing between ${from} and ${to}." What's the best argument against that?`,
            right: ["Energy is on its way between them for some time", "It has left one and hasn't reached the other yet. In between it has to be somewhere, and that's in the fields."],
            wrong: [["You can see the field lines with iron filings", "Filings show where a magnet pushes them. The lines themselves are only a drawing.", "picture-as-thing"], ["Space is filled with a fine substance that carries it", "People looked hard for a substance like that and found none. The field doesn't need one.", "needs-help"]],
            solution: [`Light takes time to get from ${from} to ${to}.`, "During that time the source has already lost the energy, and nothing has arrived at the other end yet.", "If energy is never lost, it has to be on its way in the fields. So the field is something real, even if no picture of it fits."],
            sense: "Put a solar panel anywhere along the way, and you catch the energy right there.",
            because: `If the source went dark, light would still reach ${to} for a while, and that light no longer has anything to do with the source.`,
          };
        },
        (r) => {
          const way = r.pick(["runs past it", "drives past it", "flies past it in a glider"]), who = r.pick(PEOPLE);
          return {
            question: `A charged ball sits still next to you, and you measure an electric field and no magnetic one. ${who} ${way}. What does ${who} measure at the same place and moment?`,
            right: ["An electric field and a weak magnetic one too", `For ${who} the ball is moving. A moving charge is a current, and there's a magnetic field around a current.`],
            wrong: [["Just the same as you, because the field is really there", "The field is real, but how it splits into E and B depends on who's measuring.", "picture-as-thing"], ["No field at all, because of the motion", "The ball still has its charge, and it still pushes on other charges.", "one-part-only"]],
            solution: ["For you the ball is at rest, so there's only E.", `For ${who} it's moving the other way. That's a current, and it makes a B.`, "It's the same place and the same moment, but the arrows are different. So they can't be things sitting in space."],
            sense: "At speeds like these the magnetic part is far too weak to notice, but in principle it's there.",
            because: "You both have to use the same laws, and the law about currents gives a magnetic field to whoever sees the charge move.",
          };
        },
      ],
      2: [
        (r) => {
          const station = r.pick(["news", "music", "a football game"]), n = r.pick([30, 80, 150]);
          return {
            question: `At your antenna there's only one electric field, the sum of ${n} stations. How can your radio pick out the one with ${station}?`,
            right: ["Its circuit responds strongly to one frequency and hardly to the others", "Each station shakes the one field at its own frequency, and a tuned circuit swings along with only one of them."],
            wrong: [["The arrows of the stations sit side by side, and the radio looks at one of them", "There are no separate arrows. There's one field, with all the frequencies in its shaking.", "picture-as-thing"], ["Only the strongest wave survives, and the others are lost", "Waves don't push each other out. They all pass through at once, the weak ones too.", "bounce-off"]],
            solution: ["The field at the antenna is one arrow that shakes in a complicated way.", "That shaking is a sum of many simple ones, each with its own frequency.", "A circuit tuned to one frequency builds up its swing only for that part, and that's the station you hear."],
            sense: "Hold down the pedal of a piano and sing one note into it, and it's mostly the strings for that note that answer.",
            because: "Turn the knob and you get another station, at the same place and with the same antenna. So all of them must have been in that one field.",
          };
        },
        (r) => {
          const jelly = r.pick(["a very stiff jelly", "a perfectly clear jelly", "a web of fine springs"]);
          return {
            question: `A friend pictures empty space as ${jelly} that shakes when light goes through. Where does this picture go wrong?`,
            right: ["Stuff like that has a state of rest, and space has none", "You could tell whether you were moving through it. With space, nobody ever could. Light has the same speed for everyone who measures it, and in that stuff it would depend on how you move through it."],
            wrong: [["Nowhere, because light has to have something that shakes", "What shakes is the fields themselves. The equations don't need anything underneath.", "needs-help"], ["Only in its stiffness, because the stuff would have to be harder than steel", "If that were all, we could live with it. The trouble goes deeper: stuff like that is at rest somewhere, and space isn't.", "picture-as-thing"]],
            solution: ["A picture is good as long as what follows from it is true. So let's see what follows from this one.", "If space were filled with that stuff, you could be at rest in it or moving through it.", "Then light would be faster for someone moving toward it through the stuff. People looked for that very carefully, and it isn't so."],
            sense: "The picture still helps you see why a shape slides along. You just have to know where to stop.",
            because: "Two friends flying past each other both find the same speed for the same flash, but at most one of them could be at rest in that stuff.",
          };
        },
        (r) => {
          const [thing, wave] = r.pick([["A warm teapot", "waves about fifteen times as long as those of green light"], ["A sleeping cat", "waves about eighteen times as long as those of green light"], ["A warm blanket", "waves about eighteen times as long as those of green light"], ["A person in the dark", "waves about eighteen times as long as those of green light"]] as const);
          return {
            question: `${thing} is in a completely dark room. Your eyes see nothing. Is there any electromagnetic radiation in the room?`,
            right: ["Yes, plenty, but we can't see it", `Everything warm glows, here in ${wave}. Dark only means there's nothing in the narrow band our eyes pick up.`],
            wrong: [["No, dark means there are no waves", "Dark only says something about our eyes. A heat camera would show a bright glow.", "picture-as-thing"], ["Only when a lamp is shining", "Everything warm shakes its own charges, and it doesn't need a lamp for that.", "needs-help"]],
            solution: ["Our eyes pick up waves between about 0.4 and 0.7 thousandths of a millimeter long.", "Anything warm gives off waves, and at these temperatures they're much longer.", "They obey the same equation as visible light. The only difference is that our eyes don't pick them up."],
            sense: "Hold your palm close to something warm, and you can feel the light you can't see.",
            because: "Cameras that pick up these longer waves show warm things glowing brightly in complete darkness, without any lamp.",
          };
        },
        (r) => {
          const a = r.pick(PEOPLE.slice(0, 12)), b = r.pick(PEOPLE.slice(12));
          return {
            question: `${a} stands still and ${b} rushes past. They measure at the same place and moment. ${a} finds E and no B, while ${b} finds a different E and also a B. Who's right?`,
            right: ["Both. Each has the right fields for someone moving that way", "The equations hold for both of them, and both predict the same thing for what the charges do."],
            wrong: [[`${a}, because only someone at rest sees what's really there`, `At rest compared with what? ${b} can just as well say that ${a} is the one moving.`, "picture-as-thing"], ["Neither, because one of the instruments must be broken", "The laws demand different readings here, because a charge at rest for one of them is a current for the other.", "picture-as-thing"]],
            solution: ["How the field splits into E and B depends on how the person measuring is moving.", "Both use the same four laws, and the laws fit both sets of readings.", "What they agree on is what happens: where a charge flies, whether a lamp lights up."],
            sense: "Two people on opposite sides of a statue draw it differently, and both drawings are right.",
            because: "Work out the force on some charge from either set of fields, and you find that it flies to the same spot on the screen.",
          };
        },
      ],
      3: [
        (r) => {
          const who = r.pick(PEOPLE), far = r.pick(["4 years", "100 years", "2,000 years"]);
          return {
            question: `${who} wants to do without fields: "Charges push each other directly, just a bit later. An electron in a star shakes, and after ${far} an electron in my eye shakes. There's nothing in between." What's the first problem with this idea?`,
            right: ["For all that time the energy would be nowhere", "The star has lost it and the eye doesn't have it yet. Unless it's in a field on the way, energy would disappear and come back."],
            wrong: [["You'd then have to see the arrows on the way", "Nobody sees arrows either way. The question isn't what we see but where the energy is.", "picture-as-thing"], ["Without a substance in between, nothing can take time", "A delay doesn't need a substance. Light takes time in perfectly empty space.", "needs-help"]],
            solution: [`The delay itself is right, because light does need ${far}.`, "But follow the energy. It leaves the star at one moment and arrives much later.", "In between it has to be stored somewhere, and something also has to decide what arrives if a grain of dust is in the way.", "The field does both. It has energy at every place, and it follows its own equation."],
            sense: "People have worked out theories without fields, and in many cases they can be made to agree. But they get very complicated.",
            because: "Long after the light left the star, you can hold a mirror anywhere along its path and send it somewhere else. So something real was passing there.",
          };
        },
        (r) => {
          const frame = r.pick(["a fast train", "a spaceship", "an airplane"]), what = r.pick(["a compass needle beside a wire", "an electron near a magnet", "a small charge near a coil"]);
          return {
            question: `You and someone aboard ${frame} both describe ${what}. You disagree about E and about B. What do you have to agree on?`,
            right: ["On what happens, like where a thing ends up", "An event either happens or it doesn't, and no way of moving can change that."],
            wrong: [["On the size of E at least, because electricity comes first", "Neither field comes first. Both change when you change how you move.", "picture-as-thing"], ["On nothing at all, because everything depends on who's looking", "Then there would be no physics left. The laws are the same for both of you, and so are the events.", "picture-as-thing"]],
            solution: ["The two fields are two sides of one thing, and how it splits depends on how you move.", "But the forces they give, together with the other laws, lead both of you to the same events.", "So use the fields as tools, and trust what happens."],
            sense: "Across a table, two people can argue about left and right, but not about whether the glass fell.",
            because: "If the needle or the charge hits something and leaves a mark, the mark is there for everybody, no matter who flies past.",
          };
        },
        (r) => {
          const name = r.pick(["fog", "a set of field lines", "a crowd of arrows", "a shaking jelly"]), who = r.pick(PEOPLE);
          return {
            question: `${who} says: "I picture the field as ${name}. I know it isn't really like that. Should I give it up?"`,
            right: ["No, use it where it agrees with the equations", "Drop it where it doesn't. Every picture is right in some ways and wrong in others, and the equations decide."],
            wrong: [["Yes, because a wrong picture is worse than none", "Even experts use pictures to find their way. They just don't trust them beyond where they've been tested.", "picture-as-thing"], ["No, because if it helps, that must be how nature is", "Many pictures help, and they contradict each other. They can't all be how nature is.", "picture-as-thing"]],
            solution: ["Ask what a picture is for. It should help you guess what will happen.", "Then check the guess with the equations or an experiment.", "Where the two disagree, you've reached the limit of the picture. It still helped you get that far."],
            sense: "A flat map of the Earth is wrong too, and it still gets you across town.",
            because: "Physicists with very different pictures in their heads get the same numbers, so the numbers can't depend on the picture.",
          };
        },
        (r) => {
          const n = r.pick([2, 3, 5]);
          return {
            question: `Someone asks: "A light wave with ${times(n)} the field has arrows ${times(n)} as long. So does it need ${times(n)} as much room?" What's right?`,
            right: ["No, only the push on a charge gets stronger", `The wave doesn't take up any more room sideways. The arrow is ${times(n)} as long only on paper. In space, a charge is pushed ${times(n)} as hard, at the same places as before.`],
            wrong: [[`Yes, its shaking reaches ${times(n)} as far to the side`, "Nothing in the wave moves sideways. What shakes is the strength of the push, not the position of something.", "picture-as-thing"], ["No, the arrows get closer together instead", "The distance from crest to crest depends on the frequency, not on the strength.", "picture-as-thing"]],
            solution: ["In a wave on a rope, the rope itself moves sideways, so a stronger wave needs more room.", "In light, nothing moves sideways. At each point only the field changes, in strength and direction.", `So ${times(n)} the field means ${times(n)} the push on a charge at the same point, and ${n * n} times the energy.`],
            sense: "A strong laser beam goes through the same pinhole as a weak one of the same width.",
            because: "Multiply every value of E by the same number, and you still have a solution of the wave equation, at exactly the same places as before.",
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
      solution: ["Look at a place in the middle of the traveling slab. There's no charge there, no current and no stuff, only E and B.", "At the edges of the slab E is uneven, and that makes B change there.", "B is uneven at the same edges, and that makes E change there.", "So each field builds up the other, always a little farther on. The source has no part in it anymore."],
      sense: "Telescopes show us explosions of stars that happened millions of years ago, and their light needed no help on the way.",
    },
    // In a light wave going north, which way can the electric field point?
    i2phrq: {
      idea: "across-the-way", level: 1, options: [null, { mistake: "along-the-way" }, { mistake: "along-the-way" }],
      solution: ["The wave goes north. Suppose E had a part pointing north, stronger here and weaker a step farther on.", "Then more field would flow into the box between the two places than out of it. Field lines would end in the box, and that takes a charge.", "In empty space there aren't any. So the part along the direction of travel can only be even, and that isn't a wave.", "What's left are all the sideways directions: east, west, up, down, and every slant between them."],
      sense: "Its magnetic field also points sideways, at a right angle to E. If E points up, B points east.",
    },
    // Bright sunlight has an electric field that reaches about 870 volts per meter.
    zhgx8y: {
      idea: "in-step", level: 1,
      typed: [
        { value: 261000, why: "You multiplied by 300. To get from E to B you divide by c, because the number for B is always the tiny one.", mistake: "upside-down", work: ["870 × 300 = 261,000"] },
        { value: 0.345, why: "The fraction is upside down. It's E divided by c, so 870 goes on top.", mistake: "upside-down", work: ["300 / 870 = 0.345"] },
        { value: 0, why: "In a wave traveling one way, E and B don't take turns. When E is at its crest, so is B.", mistake: "take-turns", work: ["E is at its crest, so B is zero."] },
      ],
      solution: ["In a wave traveling one way, B has the same shape as E, and B = E/c.", "870 / (3 × 10⁸) = 2.9 × 10⁻⁶ T.", "A millionth of a tesla is 10⁻⁶ T, so that's 2.9 millionths of a tesla."],
      sense: "Remember the pair 300 V/m and one millionth of a tesla. 870 is almost three times 300, so almost 3 makes sense.",
    },
    // The current in a flat sheet is switched on at full strength, later turned down to half, and then off.
    "11qii6h": {
      idea: "sliding-shape", level: 2, options: [{ mistake: "every-field-fades" }, { mistake: "one-part-only", work: ["The current was on, so the slab is there, and it's the same all the way through."] }, null],
      solution: ["In a snapshot, the farther a place is from the sheet, the older the news it shows.", "The strong current came first, so its field left first and has gotten farthest.", "The half-strength part left later and is closer to the sheet. A plane wave doesn't fade, so each part keeps its strength.", "So the field is strongest on the right, in the outer part of the slab."],
      sense: "It's like a train that has left a station: the engine went out first, so it's the farthest away.",
    },
    // In the graph there are places where E and B are both zero at the same moment.
    "19zs8k0": {
      idea: "uneven-changes", level: 2, options: [{ mistake: "needs-help" }, null, { mistake: "take-turns" }],
      solution: ["Look at one of these places. Say the field points up on its left and down on its right.", "So the field is zero there, but it's as steep as it ever gets.", "The laws care about the slope, not the size. A steep E makes B change fast, and a steep B makes E change fast.", "A moment later both fields are there, and the zero has moved a little farther along."],
      sense: "Follow a zero in the graph while time runs. It travels at c, like everything else in the wave.",
    },
    // An antenna shakes charges at 150 MHz.
    "9evutw": {
      idea: "sliding-shape", level: 1,
      typed: [
        { value: 0.5, why: "The fraction is upside down. If more crests leave each second, they have to be closer together. But if you divide by 300, a higher frequency puts them farther apart.", mistake: "upside-down", work: ["150 / 300 = 0.5"] },
        { value: 45000, why: "You multiplied. In one cycle the wave covers only a small part of what it covers in a second, so you have to divide by the frequency.", mistake: "upside-down", work: ["300 × 150 = 45,000"] },
        { value: 1, why: "That's the distance from a crest to the next trough. The next crest is another meter farther on.", mistake: "one-part-only", work: ["2 / 2 = 1 m"] },
      ],
      solution: ["In one second 150 million crests leave, and the first of them travels 300 million meters in that time.", "They're spread evenly over that distance: 300 million / 150 million = 2 m.", "Or follow one cycle. It lasts 1/150 of a millionth of a second, and in that time a crest travels 2 m before the next one leaves."],
      sense: "Radio waves in this range are about as long as a person is tall, and that's why antennas for them are around a meter long.",
    },
    // Two equal pulses, one the upside-down copy of the other, meet head-on.
    "1uln8pp": {
      idea: "in-step", level: 2, options: [{ mistake: "bounce-off" }, { mistake: "size-for-change", work: ["E is zero, so there's nothing left."] }, null],
      solution: ["Write down both fields of each pulse. The one going right has E up and B = +E/c. The one going left has E down and also travels the other way, so its B is flipped twice and points the same way as the first one's.", "When they overlap, the two E cancel, and the two B add up to twice the size.", "All the energy is in B now. Twice the field means four times the energy one pulse had in its B, and that's all four parts together.", "This B is big in the middle and small beside it. Where B is uneven, E changes. So E starts growing again right away, and the two pulses come out."],
      sense: "A swing at its lowest point has no height left, but plenty of speed. Nothing is lost there either.",
    },
    // At some moment the electric field at a point in empty space is zero, and the average of the field just around it is above zero.
    s3c0gl: {
      idea: "neighbors-decide", level: 2, options: [null, { mistake: "push-is-not-motion" }, { mistake: "size-for-change" }],
      solution: ["Read ∇²E as the average of the field all around, compared with the field at the point. Here the neighbors are higher, so it's above zero.", "The equation says that the second rate of change of E is c² times that. So the rate of change of E is increasing.", "That's a push upward. It doesn't tell you whether the field is rising or falling at this moment.", "If it was falling, it now falls more slowly. If it was at rest or rising, it rises faster and faster."],
      sense: "It's the same with a ball you throw up. Gravity pulls it down the whole time, on the way up and on the way down.",
    },
    // A friend says: "I see it now. At each point two real arrows stick out of space, E and B, like grass in a field."
    n7jxps: {
      idea: "understood-not-pictured", level: 2, options: [{ mistake: "picture-as-thing" }, { mistake: "picture-as-thing" }, null],
      solution: ["If the arrows were things like blades of grass, everybody would find the same ones in the same place.", "But put a charge at rest next to you, and you find only E. Someone running past sees the charge moving, and finds a B too.", "So the arrows depend partly on who's measuring. They're a way to write down which way a charge is pushed, and how hard.", "Something real is still there, because it carries energy from the lamp to your skin. What everyone agrees on is the equations and what happens."],
      sense: "It's similar with the wind. A cyclist and a person on a bench disagree about it, and both are right.",
    },
    // Close to a transmitter, at 100 m, the wave has a field of 0.6 V/m.
    "xfc38g": {
      idea: "round-waves", level: 1,
      typed: [
        { value: 547.7, why: "You let the field fall as the square of the distance. That's the rule for the energy on each square meter. The field itself falls as 1/r.", mistake: "field-or-energy", work: ["0.6 / 0.02 = 30, and √30 = 5.48", "5.48 × 100 = 548 m"] },
        { value: 90000, why: "You squared the 30. But field and distance go one to one in a round wave: 30 times weaker means 30 times farther.", mistake: "field-or-energy", work: ["30² = 900", "900 × 100 = 90,000 m"] },
        { value: 30, why: "30 is how many times farther you can go. You started from 100 m, so multiply by that.", mistake: "one-part-only", work: ["0.6 / 0.02 = 30"] },
        { value: 3.33, why: "You divided the distance by 30. But the field gets weaker farther out, not closer in.", mistake: "upside-down", work: ["100 / 30 = 3.33 m"] },
      ],
      solution: ["The field can get 0.6 / 0.02 = 30 times weaker.", "A round wave is f(r − c t)/r, so its field falls as one over the distance.", "30 times weaker means 30 times farther: 30 × 100 = 3,000 m."],
      sense: "Check it with field times distance: 0.6 × 100 = 60, and 0.02 × 3,000 = 60 too.",
    },
    // Why do we throw away the solution f(r + c t)/r when we work out the waves of a lamp?
    xb15x8: {
      idea: "outward-only", level: 2, options: [{ mistake: "forbidden-by-law" }, null, { mistake: "forbidden-by-law" }],
      solution: ["Test it. Time comes into the wave equation only as the rate of a rate, so it makes no difference whether c t has a plus or a minus. It's a perfectly good solution.", "Follow a crest. r + c t stays the same, so r shrinks as time goes on. The wave travels inward, at speed c.", "So it was on its way to the lamp before the lamp had done anything, and nothing in the room could have sent it with such perfect timing.", "We leave it out because of what we know about the lamp, not because of the equation."],
      sense: "If there were a curved mirror around the lamp, there would be such a wave, and then we'd have to keep it.",
    },
  },
};
